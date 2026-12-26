// 游戏模拟核心：玩家、武器、僵尸 AI、子弹、道具、金币、波次、商店、存档。
// 不依赖 three.js / DOM，可在 Node 中无头运行（见 tests/）。
import {
  CELL, GW, GH, T_FREE, LIMITS, PLAYER, WEAPONS, MAX_LEVEL, PASSIVES, ZTYPES,
  Z_WALKER, Z_RUNNER, Z_DEVIL, Z_BRUTE, Z_BOSS, DIFFICULTY, WAVES, isDifficulty,
} from '../config.js';
import { World } from './world.js';
import { FlowField, FLOW_INF } from './flowfield.js';
import { SpatialGrid } from './spatial.js';
import { RNG } from './rng.js';

// 僵尸状态
export const Z = { SPAWN: 0, CHASE: 1, ATTACK: 2, WALL: 3, CAST: 4, CHARGE: 5, DYING: 6 };
// 子弹/投射物种类
export const B = { BULLET: 0, ROCKET: 1, GRENADE: 2, BOMBLET: 3, FIREBALL: 4 };
// 可放置道具
export const P = { BARREL: 0, MINE: 1, CHARGE: 2 };

export const SAVE_VERSION = 1;
const TAU = Math.PI * 2;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const DEATH_TIME = 0.9;
const TMP = { x: 0, z: 0 };

export function makeInput() {
  return {
    mx: 0, mz: 0, sprint: false,
    fire: false, firePressed: false, fireReleased: false, detonate: false,
    ax: 0, ay: 0, az: 0, adx: 0, ady: 0, adz: 1,   // 瞄准射线：起点 + 单位方向
    switchTo: -1, cycle: 0,
  };
}
// 暂时没有输入时使用的空输入（保持朝向不变：方向必须为零，否则会被当成瞄准输入）
const IDLE = Object.freeze({ ...makeInput(), adx: 0, adz: 0 });

// 射线与竖直圆柱（僵尸）求交。返回命中距离，未命中返回 -1。
export function rayCyl(ox, oy, oz, dx, dy, dz, cx, cz, r, h) {
  const fx = ox - cx, fz = oz - cz;
  const a = dx * dx + dz * dz;
  if (a < 1e-10) return -1;
  const b = fx * dx + fz * dz;
  const c = fx * fx + fz * fz - r * r;
  const disc = b * b - a * c;
  if (disc < 0) return -1;
  const sq = Math.sqrt(disc);
  let t0 = (-b - sq) / a;
  const t1 = (-b + sq) / a;
  if (t1 < 0) return -1;
  if (t0 < 0) t0 = 0;
  const y0 = oy + dy * t0;
  if (y0 >= 0 && y0 <= h) return t0;
  if (y0 > h) return (dy < 0 && oy + dy * t1 <= h) ? (h - oy) / dy : -1;   // 从头顶上方斜着射入
  return -1;
}

function makeZombie() {
  return {
    id: 0, type: 0, x: 0, z: 0, yaw: 0, hp: 1, maxHp: 1, radius: 0.4, speed: 1, heavy: false,
    state: 0, t: 0, cd: 0, rcd: 0, scd: 0, flash: 0, slow: 0, kx: 0, kz: 0, phase: 0,
    dirx: 0, dirz: 1, cdx: 0, cdz: 1, los: false, losT: 0, best: FLOW_INF, stuck: 0,
    wallId: 0, wallT: 0, noPath: false, hit: false, moving: false, tgt: 0, px: 0, pz: 0, tx: 0, tz: 0,
  };
}
function makeBullet() {
  return {
    kind: 0, owner: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, left: 0, damage: 0, radius: 0, knock: 0, pierce: 0,
    cluster: false, fuse: -1, gravity: 0, age: 0, hitA: -1, hitB: -1, weapon: 0,
  };
}
function makeCoin() { return { x: 0, z: 0, y: 0, vx: 0, vy: 0, vz: 0, ox: 0, oz: 0, value: 0, age: 0, seed: 0, gravity: 0 }; }
function makeProp() {
  return { id: 0, kind: 0, x: 0, z: 0, age: 0, fuse: -1, hp: 1, damage: 0, radius: 0, knock: 0, cluster: false, solid: false, trigger: 0, delay: 0 };
}
function makePlayer() {
  return {
    x: 0, z: 0, yaw: 0, vx: 0, vz: 0,
    hp: PLAYER.hp, maxHp: PLAYER.hp, stamina: PLAYER.stamina,
    money: 0, earned: 0, kills: 0,
    owned: WEAPONS.map((_, i) => i === 0), level: WEAPONS.map(() => 1),
    ammo: WEAPONS.map(w => w.stats(1).ammoMax),
    weapon: 0, cool: 0, fireBuf: 0, charge: -1, recoil: 0,
    speedMul: 1, magnet: PLAYER.magnet, killHeal: 0,
    passive: { hp: 0, speed: 0, magnet: 0, killheal: 0 },
    invuln: 0, sprinting: false, moving: false, walk: 0, dead: false,
    who: 0, wstats: [], skin: 0, gun: 0, respawnT: 0,
  };
}

export class Game {
  constructor(opts = {}) {
    this.rng = new RNG(opts.seed ?? ((Math.random() * 0x7fffffff) | 0));
    this.difficulty = isDifficulty(opts.difficulty) ? opts.difficulty : 1;
    this.diff = DIFFICULTY[this.difficulty];
    this.world = new World();
    this.flow = new FlowField(this.world);
    this.grid = new SpatialGrid(LIMITS.zombies);
    this.events = [];
    this.time = 0;
    this.phase = 'intermission';       // intermission | wave | cleared | over
    this.phaseT = WAVES.firstDelay;
    this.wave = 0; this.waveT = 0;
    this.queue = []; this.qi = 0; this.spawnT = 0; this.bossMul = 1;
    this.shopReady = false;            // 供 UI 读取：是否该弹出商店
    this.god = false;                  // 调试/演示用：玩家无敌
    // 对象池：数组前 count 个元素是活跃实体
    this.zombies = Array.from({ length: LIMITS.zombies }, makeZombie); this.zcount = 0; this.alive = 0; this.zid = 0;
    this.bullets = Array.from({ length: LIMITS.bullets }, makeBullet); this.bcount = 0;
    this.coins = Array.from({ length: LIMITS.coins }, makeCoin); this.ccount = 0;
    this.props = Array.from({ length: LIMITS.props }, makeProp); this.pcount = 0; this.pid = 0;
    this.walls = []; this.nextWallId = 1;
    this.boss = null;
    this.player = makePlayer();
    this.player.x = this.world.start.x; this.player.z = this.world.start.z;
    this.player.wstats = WEAPONS.map((w, i) => w.stats(this.player.level[i]));
    this.p2 = null; this.ps = [this.player];      // 合作模式下的第二位玩家
    this.flow2 = new FlowField(this.world);
    this._hitT = new Float32Array(48); this._hitI = new Int32Array(48);
    this._dx = 0; this._dy = 0; this._dz = 1;
    if (opts.coop) this.enableCoop();
    if (opts.save) this.applySave(opts.save);
    if (opts.god) this.god = true;
    this.flow.ver = this.flow.cell = -1; this.flow.t = 0;
    this.flow.compute(this.player.x, this.player.z);
    this.flow.ver = this.world.version; this.flow.cell = this.world.cellOf(this.player.x, this.player.z);
  }

  get wstats() { return this.player.wstats; }
  emit(e) { this.events.push(e); }

  // 开启合作模式：加入第二位玩家
  enableCoop() {
    if (this.p2) return this.p2;
    const q = makePlayer();
    q.who = 1; q.x = this.world.start.x + 1.4; q.z = this.world.start.z + 0.8;
    q.wstats = WEAPONS.map((w, i) => w.stats(q.level[i]));
    this.p2 = q; this.ps.push(q);
    return q;
  }

  // 剩余敌人 = 场上的 + 还没出场的；客人镜像直接用房主快照里的值，避免为凑 remaining 造一个假队列
  get remaining() { return this.remoteRemaining !== undefined ? this.remoteRemaining : this.alive + (this.queue.length - this.qi); }

  // ------------------------------------------------------------------ 主循环
  step(dt, inp, inp2) {
    if (!(dt > 0) || this.phase === 'over') return;
    if (dt > 0.05) dt = 0.05;          // 兜底：任何情况下单步不超过 50ms
    this.time += dt;
    for (const q of this.ps) if (q.dead && q.respawnT > 0) { q.respawnT -= dt; if (q.respawnT <= 0) this.revive(q); }
    if (this.phase === 'intermission') {
      this.phaseT -= dt;
      if (this.phaseT <= 0) this.startWave();
    } else if (this.phase === 'cleared') {
      this.phaseT -= dt;
      if (this.phaseT <= 0) {
        this.phase = 'intermission'; this.phaseT = WAVES.breakTime;
        if (this.wave > 0) this.shopReady = true;
      }
    } else {
      this.waveT += dt;
    }
    if (!this.player.dead) this.updatePlayer(this.player, dt, inp);
    if (this.p2 && !this.p2.dead) this.updatePlayer(this.p2, dt, inp2 || IDLE);
    this.updateFlow(this.player, this.flow, dt);
    if (this.p2) this.updateFlow(this.p2, this.flow2, dt);
    this.updateSpawner(dt);
    this.grid.build(this.zombies, this.zcount);
    this.updateZombies(dt);
    this.updateBullets(dt);
    this.updateProps(dt);
    this.updateCoins(dt);
    this.cleanup();
    if (this.phase === 'wave') this.checkWaveEnd();
    // 兜底：玩家坐标必须有限且不在墙里
    for (const q of this.ps) {
      if (!Number.isFinite(q.x) || !Number.isFinite(q.z)) { q.x = this.world.start.x; q.z = this.world.start.z; }
      if (this.world.solidAt(q.x, q.z)) { const f = this.world.nearestFree(q.x, q.z); q.x = f.x; q.z = f.z; }
    }
  }

  updateFlow(p, F, dt) {
    const W = this.world;
    F.t -= dt;
    const c = W.cellOf(p.x, p.z);
    if (W.version !== F.ver || (c !== F.cell && F.t <= 0)) {
      F.compute(p.x, p.z);
      F.ver = W.version; F.cell = c; F.t = 0.12;
    }
  }

  // ------------------------------------------------------------------ 玩家
  updatePlayer(p, dt, inp) {
    const W = this.world;
    if (p.invuln > 0) p.invuln -= dt;
    if (p.cool > 0) p.cool -= dt;
    if (p.recoil > 0) p.recoil = Math.max(0, p.recoil - dt * 7);
    if (Math.hypot(inp.adx, inp.adz) > 1e-4) p.yaw = Math.atan2(inp.adx, inp.adz);

    let mx = inp.mx, mz = inp.mz;
    const ml = Math.hypot(mx, mz);
    if (ml > 1) { mx /= ml; mz /= ml; }
    const moving = ml > 0.05;
    // 冲刺：不能倒退着冲
    p.sprinting = !!inp.sprint && moving && p.stamina > 1 && (mx * Math.sin(p.yaw) + mz * Math.cos(p.yaw)) > -0.3;
    if (p.sprinting) p.stamina = Math.max(0, p.stamina - PLAYER.staminaDrain * dt);
    else p.stamina = Math.min(PLAYER.stamina, p.stamina + PLAYER.staminaRegen * dt);
    const sp = PLAYER.speed * p.speedMul * (p.sprinting ? PLAYER.sprintMul : 1);
    p.vx = mx * sp; p.vz = mz * sp;
    p.x += p.vx * dt; p.z += p.vz * dt;
    p.moving = moving;
    if (moving) p.walk += dt * sp * 1.5;

    // 僵尸挡路：玩家让位（重型僵尸完全不让）
    for (let i = 0; i < this.zcount; i++) {
      const z = this.zombies[i];
      if (z.state === Z.DYING || z.state === Z.SPAWN) continue;
      const dx = p.x - z.x, dz = p.z - z.z, rr = PLAYER.radius + z.radius, d2 = dx * dx + dz * dz;
      if (d2 < rr * rr && d2 > 1e-8) {
        const d = Math.sqrt(d2), k = (rr - d) / d * (ZTYPES[z.type].heavy ? 1 : 0.6);
        p.x += dx * k; p.z += dz * k;
      }
    }
    // 油桶挡路
    for (let i = 0; i < this.pcount; i++) {
      const pr = this.props[i];
      if (!pr.solid) continue;
      const dx = p.x - pr.x, dz = p.z - pr.z, rr = PLAYER.radius + 0.45, d2 = dx * dx + dz * dz;
      if (d2 < rr * rr && d2 > 1e-8) { const d = Math.sqrt(d2), k = (rr - d) / d; p.x += dx * k; p.z += dz * k; }
    }
    W.resolveCircle(p, PLAYER.radius);
    this.updateWeapon(p, dt, inp);
  }

  updateWeapon(p, dt, inp) {
    const wi = p.weapon, w = WEAPONS[wi], st = p.wstats[wi];
    if (inp.switchTo >= 0) this.switchWeapon(p, inp.switchTo);
    else if (inp.cycle) this.cycleWeapon(p, inp.cycle);
    if (inp.firePressed) p.fireBuf = 0.15; else if (p.fireBuf > 0) p.fireBuf -= dt;

    // 遥控炸弹：单独的引爆键（R），这样开火键可以继续布置第二枚、第三枚
    if (inp.detonate && this.chargeCount() > 0) { p.fireBuf = 0; this.detonateCharges(p); return; }

    if (w.kind === 'grenade') {
      if (p.charge < 0) {
        if (p.fireBuf > 0 && p.cool <= 0) {
          p.fireBuf = 0;
          if (p.ammo[wi] > 0) p.charge = 0; else this.empty(p);
        }
      } else {
        p.charge = Math.min(1, p.charge + dt / 0.9);
        if (!inp.fire) { this.throwGrenade(p, inp, p.charge); p.charge = -1; }
      }
      return;
    }
    const trigger = st.auto ? inp.fire : p.fireBuf > 0;
    if (!trigger) return;
    if (p.cool > 0) return;
    if (p.ammo[wi] <= 0) { p.fireBuf = 0; this.empty(p); return; }
    p.fireBuf = 0;
    this.fire(p, inp);
  }

  switchWeapon(p, i) {
    if (i < 0 || i >= WEAPONS.length || !p.owned[i] || i === p.weapon) return;
    p.weapon = i; p.charge = -1;
    if (p.cool < 0.22) p.cool = 0.22;
    this.emit({ type: 'switch', weapon: i, who: p.who });
  }
  cycleWeapon(p, dir) {
    const n = WEAPONS.length;
    let i = p.weapon;
    for (let k = 0; k < n; k++) { i = (i + (dir > 0 ? 1 : -1) + n) % n; if (p.owned[i]) { this.switchWeapon(p, i); return; } }
  }
  useAmmo(p, i) { if (p.ammo[i] !== Infinity) p.ammo[i]--; }
  empty(p) {
    p.cool = 0.3; p.charge = -1;
    this.emit({ type: 'empty', who: p.who });
    if (p.weapon !== 0) this.switchWeapon(p, 0);
  }

  // 准星射线 → 实际瞄准点（最近的墙体/地面/僵尸）
  computeAim(p, inp) {
    const W = this.world;
    let ox = inp.ax, oy = inp.ay, oz = inp.az, dx = inp.adx, dy = inp.ady, dz = inp.adz;
    const l = Math.hypot(dx, dy, dz) || 1;
    dx /= l; dy /= l; dz /= l;
    // 第三人称时相机在玩家身后：把射线起点推进到玩家所在平面，避免瞄到身后的僵尸
    const t0 = (p.x - ox) * dx + (1.4 - oy) * dy + (p.z - oz) * dz;
    if (t0 > 0) { const tt = t0 + 0.35; ox += dx * tt; oy += dy * tt; oz += dz * tt; }
    let best = 140;
    const hw = W.raycast(ox, oy, oz, dx, dy, dz, best);
    if (hw >= 0 && hw < best) best = hw;
    if (dy < -1e-6) { const tg = -oy / dy; if (tg >= 0 && tg < best) best = tg; }
    for (let i = 0; i < this.zcount; i++) {
      const z = this.zombies[i];
      if (z.state === Z.DYING || z.state === Z.SPAWN) continue;
      const t = rayCyl(ox, oy, oz, dx, dy, dz, z.x, z.z, z.radius, ZTYPES[z.type].height);
      if (t >= 0 && t < best) best = t;
    }
    this.aimX = ox + dx * best; this.aimY = oy + dy * best; this.aimZ = oz + dz * best;
  }

  // 在方向 d 上加一个圆盘内的随机偏移，结果写入 _dx/_dy/_dz
  spreadDir(dx, dy, dz, s) {
    let rx = -dz, rz = dx;
    const rl = Math.hypot(rx, rz);
    if (rl < 1e-6) { rx = 1; rz = 0; } else { rx /= rl; rz /= rl; }
    const ux = -rz * dy, uy = rz * dx - rx * dz, uz = rx * dy;
    const ang = this.rng.next() * TAU, rad = s * Math.sqrt(this.rng.next());
    const a = Math.cos(ang) * rad, b = Math.sin(ang) * rad;
    const x = dx + rx * a + ux * b, y = dy + uy * b, z = dz + rz * a + uz * b;
    const l = Math.hypot(x, y, z) || 1;
    this._dx = x / l; this._dy = y / l; this._dz = z / l;
  }

  fire(p, inp) {
    const wi = p.weapon, w = WEAPONS[wi], st = p.wstats[wi];
    this.computeAim(p, inp);
    // 枪口位置：身体右前方
    const sy = Math.sin(p.yaw), cy = Math.cos(p.yaw);
    let mx = p.x + sy * 0.5 - cy * 0.2, mz = p.z + cy * 0.5 + sy * 0.2;
    const my = 1.35;
    if (this.world.solidAt(mx, mz)) { mx = p.x; mz = p.z; }
    let dx = this.aimX - mx, dy = this.aimY - my, dz = this.aimZ - mz, dl = Math.hypot(dx, dy, dz);
    if (dl < 0.8) { dx = inp.adx; dy = inp.ady; dz = inp.adz; dl = Math.hypot(dx, dy, dz) || 1; }
    dx /= dl; dy /= dl; dz /= dl;
    const hl = Math.hypot(dx, dz) || 1, hx = dx / hl, hz = dz / hl;

    switch (w.kind) {
      case 'bullet': {
        for (let k = 0; k < st.pellets; k++) {
          this.spreadDir(dx, dy, dz, st.spread);
          this.addBullet({
            kind: B.BULLET, owner: p.who, x: mx, y: my, z: mz,
            vx: this._dx * st.speed, vy: this._dy * st.speed, vz: this._dz * st.speed,
            left: st.range, damage: st.damage, knock: st.knock, pierce: st.pierce, weapon: wi,
          });
        }
        this.useAmmo(p, wi);
        p.cool = 1 / st.rate; p.recoil = 1;
        this.emit({ type: 'shot', weapon: wi, who: p.who, x: mx, y: my, z: mz });
        break;
      }
      case 'rocket': {
        this.addBullet({
          kind: B.ROCKET, owner: p.who, x: mx, y: my, z: mz, vx: dx * st.speed, vy: dy * st.speed, vz: dz * st.speed,
          left: 90, damage: st.damage, radius: st.radius, knock: st.knock, weapon: wi,
        });
        this.useAmmo(p, wi);
        p.cool = 1 / st.rate; p.recoil = 1;
        this.emit({ type: 'shot', weapon: wi, who: p.who, x: mx, y: my, z: mz });
        break;
      }
      case 'rail': {
        let wd = st.range;
        const tw = this.world.raycast(mx, my, mz, dx, dy, dz, st.range);
        if (tw >= 0) wd = tw;
        if (dy < 0) { const tg = -my / dy; if (tg >= 0 && tg < wd) wd = tg; }
        for (let i = 0; i < this.zcount; i++) {
          const z = this.zombies[i];
          if (z.state === Z.DYING || z.state === Z.SPAWN) continue;
          const h = ZTYPES[z.type].height;
          const t = rayCyl(mx, my, mz, dx, dy, dz, z.x, z.z, z.radius, h);
          if (t >= 0 && t < wd) {
            const head = my + dy * t > 0.75 * h;
            this.damageZombie(i, st.damage * (head ? 2 : 1), hx, hz, st.knock, head, my + dy * t);
          }
        }
        for (let i = 0; i < this.pcount; i++) {   // 磁轨炮也是枪，应该能引爆油桶
          const pr = this.props[i];
          if (!pr.solid) continue;
          const t = rayCyl(mx, my, mz, dx, dy, dz, pr.x, pr.z, 0.45, 1.2);
          if (t >= 0 && t < wd) {
            pr.hp -= st.damage;
            if (pr.hp <= 0 && pr.fuse < 0) pr.fuse = 0.05;
          }
        }
        this.useAmmo(p, wi);
        p.cool = 1 / st.rate; p.recoil = 1;
        this.emit({ type: 'shot', weapon: wi, who: p.who, x: mx, y: my, z: mz });
        this.emit({ type: 'rail', x: mx, y: my, z: mz, ex: mx + dx * wd, ey: my + dy * wd, ez: mz + dz * wd });
        break;
      }
      case 'barrel': this.placeProp(p, P.BARREL, wi, st, 1.4); break;
      case 'mine': this.placeProp(p, P.MINE, wi, st, 1.0); break;
      case 'charge': this.placeProp(p, P.CHARGE, wi, st, 1.0); break;
      case 'wall': this.placeWall(p, wi, st); break;
      default: break;
    }
  }

  throwGrenade(p, inp, charge) {
    const wi = p.weapon, st = p.wstats[wi];
    const sy = Math.sin(p.yaw), cy = Math.cos(p.yaw);
    const sp = 7 + 13 * charge;
    const up = 0.5 + 0.5 * clamp(inp.ady, -0.3, 0.8);
    this.addBullet({
      kind: B.GRENADE, owner: p.who, x: p.x + sy * 0.4, y: 1.5, z: p.z + cy * 0.4,
      vx: sy * sp, vy: sp * up, vz: cy * sp, left: 200, fuse: 1.8, gravity: 18,
      damage: st.damage, radius: st.radius, knock: st.knock, cluster: !!st.cluster, weapon: wi,
    });
    this.useAmmo(p, wi);
    p.cool = 0.35; p.recoil = 0.6;
    this.emit({ type: 'throw', who: p.who });
  }

  chargeCount() {
    let n = 0;
    for (let i = 0; i < this.pcount; i++) if (this.props[i].kind === P.CHARGE && this.props[i].fuse < 0) n++;
    return n;
  }
  detonateCharges(p) {
    let n = 0;
    for (let i = 0; i < this.pcount; i++) {
      const pr = this.props[i];
      if (pr.kind === P.CHARGE && pr.fuse < 0) { pr.fuse = 0.18 + n * 0.06; n++; }
    }
    p.cool = 0.5;
    this.emit({ type: 'detonate', who: p.who });
  }

  placeProp(p, kind, wi, st, dist) {
    const W = this.world;
    const sy = Math.sin(p.yaw), cy = Math.cos(p.yaw);
    TMP.x = p.x + sy * dist; TMP.z = p.z + cy * dist;
    W.resolveCircle(TMP, 0.5);
    if (W.solidAt(TMP.x, TMP.z)) { TMP.x = p.x; TMP.z = p.z; }
    if (this.pcount >= LIMITS.props) this.removeOldestProp(kind);
    const pr = this.props[this.pcount++];
    pr.id = ++this.pid; pr.kind = kind; pr.x = TMP.x; pr.z = TMP.z; pr.age = 0; pr.fuse = -1;
    pr.hp = kind === P.BARREL ? 15 : 1;
    pr.damage = st.damage; pr.radius = st.radius; pr.knock = st.knock; pr.cluster = !!st.cluster;
    pr.solid = kind === P.BARREL; pr.trigger = st.trigger || 0; pr.delay = st.delay || 0;
    this.useAmmo(p, wi);
    p.cool = 0.3;
    this.emit({ type: 'place', kind, x: pr.x, z: pr.z });
  }
  removeOldestProp(kind) {
    for (let i = 0; i < this.pcount; i++) {
      if (this.props[i].kind === kind) { this.removeProp(i); return; }
    }
    this.removeProp(0);
  }
  removeProp(i) {
    const last = --this.pcount;
    if (i !== last) { const a = this.props[i], b = this.props[last]; a.id = b.id; a.kind = b.kind; a.x = b.x; a.z = b.z; a.age = b.age; a.fuse = b.fuse; a.hp = b.hp; a.damage = b.damage; a.radius = b.radius; a.knock = b.knock; a.cluster = b.cluster; a.solid = b.solid; a.trigger = b.trigger; a.delay = b.delay; }
  }

  placeWall(p, wi, st) {
    const W = this.world;
    const sy = Math.sin(p.yaw), cy = Math.cos(p.yaw);
    const pc = W.cellOf(p.x, p.z);
    for (const dist of [1.0, 2.6, 4.2]) {
      const cx = clamp(Math.floor((p.x + sy * dist) / CELL), 0, GW - 1), cz = clamp(Math.floor((p.z + cy * dist) / CELL), 0, GH - 1);
      if (cz * GW + cx === pc) continue;
      if (!W.canPlaceWall(cx, cz)) continue;
      const minx = cx * CELL, minz = cz * CELL, maxx = minx + CELL, maxz = minz + CELL;
      if (p.x > minx - PLAYER.radius && p.x < maxx + PLAYER.radius && p.z > minz - PLAYER.radius && p.z < maxz + PLAYER.radius) continue;
      let blocked = false;
      for (let i = 0; i < this.zcount && !blocked; i++) {
        const z = this.zombies[i];
        const qx = clamp(z.x, minx, maxx), qz = clamp(z.z, minz, maxz);
        if ((z.x - qx) ** 2 + (z.z - qz) ** 2 < (z.radius + 0.05) ** 2) blocked = true;
      }
      for (let i = 0; i < this.pcount && !blocked; i++) {
        const pr = this.props[i];
        if (pr.x > minx - 0.4 && pr.x < maxx + 0.4 && pr.z > minz - 0.4 && pr.z < maxz + 0.4) blocked = true;
      }
      if (blocked) continue;
      if (this.walls.length >= LIMITS.walls) this.removeWall(this.walls[0], false);
      const id = this.nextWallId++;
      W.setWall(cx, cz, id);
      this.walls.push({ id, cx, cz, hp: st.hp, maxHp: st.hp });
      this.useAmmo(p, wi);
      p.cool = 0.3;
      this.emit({ type: 'place', kind: 3, x: (cx + 0.5) * CELL, z: (cz + 0.5) * CELL });
      return;
    }
    p.cool = 0.25;
    this.emit({ type: 'denied', msg: '这里放不了围墙', who: p.who });
  }
  findWall(id) {
    for (let i = 0; i < this.walls.length; i++) if (this.walls[i].id === id) return this.walls[i];
    return null;
  }
  damageWall(w, dmg) {
    w.hp -= dmg;
    this.emit({ type: 'wallHit', x: (w.cx + 0.5) * CELL, z: (w.cz + 0.5) * CELL });
    if (w.hp <= 0) this.removeWall(w, true);
  }
  removeWall(w, broken) {
    const i = this.walls.indexOf(w);
    if (i < 0) return;
    this.walls.splice(i, 1);
    this.world.clearWall(w.cx, w.cz);
    this.emit({ type: 'wallBreak', x: (w.cx + 0.5) * CELL, z: (w.cz + 0.5) * CELL, broken });
  }

  damagePlayer(p, dmg, sx, sz, isExplosion) {
    if (p.dead || this.phase === 'over' || this.god) return;
    if (!isExplosion) {
      if (p.invuln > 0) return;
      p.invuln = PLAYER.iframes;
    }
    dmg *= this.diff.dmg;
    p.hp -= dmg;
    this.emit({ type: 'hurt', dmg, sx, sz, who: p.who });
    if (p.hp <= 0) {
      p.hp = 0; p.dead = true;
      const mate = p.who === 0 ? this.p2 : this.player;
      this.emit({ type: 'dead', who: p.who });
      // 合作模式：队友还活着就 5 秒后复活（武器全丢）；两人都倒下才结束
      if (mate && !mate.dead) { p.respawnT = 5; this.emit({ type: 'down', who: p.who }); }
      else this.phase = 'over';
    }
  }
  revive(q) {
    q.dead = false; q.hp = q.maxHp; q.stamina = PLAYER.stamina; q.invuln = 2; q.respawnT = 0;
    q.fireBuf = 0; q.moving = false; q.sprinting = false;
    q.x = this.world.start.x + (q.who ? 1.4 : 0); q.z = this.world.start.z + (q.who ? 0.8 : 0);
    q.owned = WEAPONS.map((_, i) => i === 0); q.level = WEAPONS.map(() => 1); q.weapon = 0; q.charge = -1; q.cool = 0;
    this.refreshStats(q);
    for (let i = 0; i < WEAPONS.length; i++) q.ammo[i] = q.wstats[i].ammoMax;
    this.emit({ type: 'revive', who: q.who });
  }

  // ------------------------------------------------------------------ 僵尸
  spawnZombie(type, x, z) {
    if (this.zcount >= LIMITS.zombies) return null;
    const zb = this.zombies[this.zcount++], T = ZTYPES[type], p = this.player;
    const hpMul = (1 + WAVES.hpGrowth * Math.max(0, this.wave - 1)) * this.diff.hp * (T.boss ? this.bossMul : 1);
    zb.id = ++this.zid; zb.type = type; zb.x = x; zb.z = z; zb.yaw = Math.atan2(p.x - x, p.z - z);
    zb.hp = zb.maxHp = Math.round(T.hp * hpMul);
    zb.radius = T.radius; zb.heavy = !!T.heavy;
    zb.speed = T.speed * Math.min(1.3, 1 + WAVES.speedGrowth * Math.max(0, this.wave - 1)) * this.rng.range(0.92, 1.08);
    zb.state = Z.SPAWN; zb.t = 0; zb.cd = 0; zb.rcd = T.ranged ? this.rng.range(1.5, 3.5) : 0; zb.scd = 3;
    zb.flash = 0; zb.slow = 0; zb.kx = 0; zb.kz = 0; zb.phase = this.rng.next() * TAU;
    zb.dirx = 0; zb.dirz = 1; zb.cdx = 0; zb.cdz = 1; zb.los = false; zb.losT = this.rng.next() * 0.3;
    zb.best = FLOW_INF; zb.stuck = 0; zb.wallId = 0; zb.wallT = 0; zb.noPath = false; zb.hit = false;
    zb.tgt = 0;                     // 对象池复用：不能继承上一只僵尸的仇恨目标
    this.alive++;
    return zb;
  }
  removeZombie(i) {
    const last = --this.zcount;
    if (i !== last) { const t = this.zombies[i]; this.zombies[i] = this.zombies[last]; this.zombies[last] = t; }
  }

  damageZombie(i, dmg, dx, dz, knock, head, y) {
    const z = this.zombies[i];
    if (z.state === Z.DYING) return false;
    const T = ZTYPES[z.type];
    z.hp -= dmg; z.flash = 0.09;
    const killed = z.hp <= 0;
    if (knock > 0 && !killed) {   // 尸体不再被击退，否则会滑进墙里
      const m = knock / (T.heavy ? 4 : 1);
      z.kx = clamp(z.kx + dx * m, -14, 14); z.kz = clamp(z.kz + dz * m, -14, 14);
    }
    this.emit({ type: 'hit', x: z.x, y: y === undefined ? T.height * 0.6 : y, z: z.z, dx, dz, head: !!head, kill: killed, ztype: z.type });
    if (killed) this.killZombie(z);
    return killed;
  }
  killZombie(z) {
    const T = ZTYPES[z.type];
    z.state = Z.DYING; z.t = 0; z.hp = 0;
    this.alive--; this.player.kills++;
    for (const q of this.ps) if (q.killHeal > 0 && !q.dead) q.hp = Math.min(q.maxHp, q.hp + q.killHeal);
    const value = Math.round(T.coins * this.diff.coin * (1 + 0.05 * Math.max(0, this.wave - 1)));
    this.dropCoins(z.x, z.z, value * T.ncoins, T.ncoins);
    this.emit({ type: 'zdie', x: z.x, z: z.z, ztype: z.type });
    if (z === this.boss) { this.boss = null; this.emit({ type: 'bossDead', x: z.x, z: z.z }); }
  }

  // 长时间无法接近玩家的僵尸：传送到离玩家最近的出怪口重新钻出来
  relocate(z) {
    const p = z.tgt === 1 && this.p2 ? this.p2 : this.player;
    let best = null, bd = Infinity;
    for (const g of this.world.gates) {
      const d = Math.hypot(g.x - p.x, g.z - p.z);
      if (d >= 10 && d < bd) { bd = d; best = g; }
    }
    if (!best) return;
    const c = best.cells[this.rng.int(best.cells.length)];
    z.x = c.x + this.rng.range(-0.5, 0.5); z.z = c.z + this.rng.range(-0.5, 0.5);
    z.state = Z.SPAWN; z.t = 0; z.stuck = 0; z.best = FLOW_INF; z.kx = 0; z.kz = 0; z.wallT = 0;
  }

  updateZombies(dt) {
    const zs = this.zombies, n = this.zcount, W = this.world, p1 = this.player, p2 = this.p2;
    for (let i = 0; i < n; i++) {
      const z = zs[i], T = ZTYPES[z.type];
      if (z.flash > 0) z.flash -= dt;
      if (z.slow > 0) z.slow -= dt;
      z.moving = false;
      if (z.kx !== 0 || z.kz !== 0) {
        if (z.state !== Z.DYING) { z.x += z.kx * dt; z.z += z.kz * dt; }
        const k = Math.exp(-7 * dt);
        z.kx *= k; z.kz *= k;
        if (Math.abs(z.kx) + Math.abs(z.kz) < 0.05) { z.kx = 0; z.kz = 0; }
      }
      if (z.state === Z.DYING) { z.t += dt; continue; }
      if (z.state === Z.SPAWN) { z.t += dt; if (z.t >= T.spawnTime) z.state = Z.CHASE; continue; }

      // 目标玩家：合作模式下追更近的那个（带 2 米滞回，避免来回切换）
      let p = p1;
      if (p2) {
        const d1 = p1.dead ? 1e9 : (z.x - p1.x) ** 2 + (z.z - p1.z) ** 2, d2 = p2.dead ? 1e9 : (z.x - p2.x) ** 2 + (z.z - p2.z) ** 2;
        // 目标玩家倒下时必须立刻改追另一人；只在两人都活着时做 2 米滞回
        if (p1.dead && !p2.dead) z.tgt = 1;
        else if (p2.dead && !p1.dead) z.tgt = 0;
        else if (z.tgt === 0 ? d2 + 4 < d1 : d1 + 4 < d2) z.tgt = d2 < d1 ? 1 : 0;
        if (z.tgt === 1) p = p2;
      } else z.tgt = 0;             // 队友掉线后不能继续使用 flow2（旧的二号玩家流场）
      const F = p2 && z.tgt === 1 ? this.flow2 : this.flow;
      const dx = p.x - z.x, dz = p.z - z.z, d = Math.hypot(dx, dz) || 1e-6;
      z.losT -= dt;
      if (z.losT <= 0) { z.losT = 0.2 + (i % 7) * 0.02; z.los = d < 32 && W.losClear(z.x, z.z, p.x, p.z); }
      const reach = z.radius + PLAYER.radius + T.reach;

      switch (z.state) {
        case Z.CHASE: {
          if (z.cd > 0) z.cd -= dt;
          if (z.rcd > 0) z.rcd -= dt;
          if (z.scd > 0) z.scd -= dt;
          if (d <= reach) {
            z.yaw = Math.atan2(dx, dz);
            if (z.cd <= 0 && !p.dead) { z.state = Z.ATTACK; z.t = 0; z.hit = false; }
            break;
          }
          if (T.ranged && z.rcd <= 0 && z.los && d > 4 && d < 20) { z.state = Z.CAST; z.t = 0; break; }
          if (T.boss && z.scd <= 0 && z.cd <= 0 && z.los && d > 5 && d < 18) {
            z.state = Z.CHARGE; z.t = 0; z.hit = false;
            this.emit({ type: 'bossCharge', x: z.x, z: z.z });
            break;
          }
          // 寻路：看得见玩家就直冲，否则沿流场走
          let tx = p.x, tz = p.z;
          const c = W.cellOf(z.x, z.z);
          let fd = F.dist[c], nx = -1;
          if (fd < FLOW_INF) {
            z.noPath = false;
            if (!z.los && fd >= 1.5) nx = F.next[c];
          } else {
            // 被玩家围墙堵死：改走"可拆墙"的流场，走到墙跟前就拆
            z.noPath = true;
            fd = F.distW[c];
            nx = F.nextW[c];
          }
          if (nx >= 0 && nx !== F.target) { tx = (nx % GW + 0.5) * CELL; tz = (((nx / GW) | 0) + 0.5) * CELL; }
          if (fd < z.best - 0.5) { z.best = fd; z.stuck = 0; } else z.stuck += dt;
          if (z.stuck > 10 && d > 7 && !T.boss) { this.relocate(z); break; }
          let sx = tx - z.x, sz = tz - z.z;
          const sl = Math.hypot(sx, sz);
          if (sl > 1e-4) { sx /= sl; sz /= sl; z.dirx = sx; z.dirz = sz; z.yaw = Math.atan2(sx, sz); }
          const sp = z.speed * (z.slow > 0 ? 0.55 : 1);
          z.x += z.dirx * sp * dt; z.z += z.dirz * sp * dt;
          z.phase += sp * dt * 2.4; z.moving = true;
          const wid = W.resolveCircle(z, z.radius);
          if (wid > 0) {
            z.wallId = wid; z.wallT = 0.4;
            if (z.noPath) { z.state = Z.WALL; z.t = 0; z.hit = false; }   // 被玩家围墙堵死：拆墙
          } else if (z.wallT > 0) z.wallT -= dt;
          break;
        }
        case Z.ATTACK: {
          z.t += dt; z.yaw = Math.atan2(dx, dz);
          if (!z.hit && z.t >= T.windup) {
            z.hit = true;
            if (d <= reach + 0.4 && !p.dead) this.damagePlayer(p, T.dmg, -dx / d, -dz / d, false);
          }
          if (z.t >= T.windup + T.recover) { z.state = Z.CHASE; z.cd = 0.25; }
          break;
        }
        case Z.WALL: {
          z.t += dt;
          const w = this.findWall(z.wallId);
          if (!w) { z.state = Z.CHASE; z.wallT = 0; break; }
          if (!z.hit && z.t >= T.windup) { z.hit = true; this.damageWall(w, T.dmg * 1.6); }
          if (z.t >= T.windup + T.recover) { z.state = Z.CHASE; z.cd = 0.2; z.wallT = 0.4; }
          break;
        }
        case Z.CAST: {   // 红魔鬼：火球
          z.t += dt; z.yaw = Math.atan2(dx, dz);
          if (z.t >= 0.55) {
            const hx = z.x + Math.sin(z.yaw) * (z.radius + 0.3), hz = z.z + Math.cos(z.yaw) * (z.radius + 0.3);
            const ddx = p.x - hx, ddz = p.z - hz, dl = Math.hypot(ddx, ddz) || 1;
            this.addBullet({
              kind: B.FIREBALL, owner: 2, x: hx, y: 1.1, z: hz,
              vx: ddx / dl * T.fireSpeed, vy: 0, vz: ddz / dl * T.fireSpeed, left: 26, damage: T.fireDmg,
            });
            this.emit({ type: 'fireball', x: hx, y: 1.1, z: hz });
            z.state = Z.CHASE; z.rcd = T.rangedCd * this.rng.range(0.85, 1.2); z.cd = 0.3;
          }
          break;
        }
        case Z.CHARGE: {   // 僵尸王：蓄力冲锋，撞碎围墙
          z.t += dt;
          if (z.t < 0.8) { z.yaw = Math.atan2(dx, dz); z.cdx = dx / d; z.cdz = dz / d; break; }
          if (z.t >= 2.3) { z.state = Z.CHASE; z.cd = 0.8; z.scd = 5; break; }
          const sp = 11;
          z.x += z.cdx * sp * dt; z.z += z.cdz * sp * dt; z.phase += sp * dt * 2; z.moving = true;
          const wid = W.resolveCircle(z, z.radius);
          if (wid > 0) { const w = this.findWall(wid); if (w) this.removeWall(w, true); }
          if (W.solidAt(z.x, z.z)) {
            const f = W.nearestFree(z.x, z.z);
            z.x = f.x; z.z = f.z; z.state = Z.CHASE; z.cd = 1; z.scd = 4;
            break;
          }
          if (!z.hit && d <= z.radius + PLAYER.radius + 0.5) { z.hit = true; this.damagePlayer(p, T.dmg, -z.cdx, -z.cdz, false); }
          break;
        }
        default: z.state = Z.CHASE; break;
      }
    }

    // 互相挤开（空间哈希，只查相邻 3×3 格）
    const G = this.grid;
    for (let i = 0; i < n; i++) {
      const z = zs[i];
      if (z.state === Z.DYING || z.state === Z.SPAWN || z.state === Z.CHARGE) continue;
      const cx = clamp(Math.floor(z.x / CELL), 0, GW - 1), cz = clamp(Math.floor(z.z / CELL), 0, GH - 1);
      for (let bz = cz - 1; bz <= cz + 1; bz++) {
        if (bz < 0 || bz >= GH) continue;
        for (let bx = cx - 1; bx <= cx + 1; bx++) {
          if (bx < 0 || bx >= GW) continue;
          const c = bz * GW + bx;
          for (let k = G.start[c], e = G.start[c + 1]; k < e; k++) {
            const j = G.items[k];
            if (j <= i) continue;
            const o = zs[j];
            if (o.state === Z.DYING || o.state === Z.SPAWN || o.state === Z.CHARGE) continue;
            const ddx = o.x - z.x, ddz = o.z - z.z, rr = z.radius + o.radius, d2 = ddx * ddx + ddz * ddz;
            if (d2 >= rr * rr) continue;
            if (d2 < 1e-8) { z.x += 0.02; o.z += 0.02; continue; }
            const dd = Math.sqrt(d2), push = (rr - dd) / dd;
            const wz = z.heavy === o.heavy ? 0.5 : (z.heavy ? 0.15 : 0.85);
            z.x -= ddx * push * wz; z.z -= ddz * push * wz;
            o.x += ddx * push * (1 - wz); o.z += ddz * push * (1 - wz);
          }
        }
      }
    }
    // 与玩家、道具、墙体的最终碰撞
    for (let i = 0; i < n; i++) {
      const z = zs[i];
      if (z.state === Z.DYING || z.state === Z.SPAWN) continue;
      if (z.state !== Z.CHARGE) {
        const rr = z.radius + PLAYER.radius;
        for (const q of this.ps) {
          if (q.dead) continue;
          const dx = z.x - q.x, dz = z.z - q.z, d2 = dx * dx + dz * dz;
          if (d2 < rr * rr && d2 > 1e-8) { const d = Math.sqrt(d2), k = (rr - d) / d; z.x += dx * k; z.z += dz * k; }
        }
      }
      for (let k = 0; k < this.pcount; k++) {
        const pr = this.props[k];
        if (!pr.solid) continue;
        const dx = z.x - pr.x, dz = z.z - pr.z, rr = z.radius + 0.45, d2 = dx * dx + dz * dz;
        if (d2 < rr * rr && d2 > 1e-8) { const d = Math.sqrt(d2), q = (rr - d) / d; z.x += dx * q; z.z += dz * q; }
      }
      const wid = W.resolveCircle(z, z.radius);
      if (wid > 0) z.wallId = wid;
      if (W.solidAt(z.x, z.z)) { const f = W.nearestFree(z.x, z.z); z.x = f.x; z.z = f.z; }
    }
  }

  // 死亡动画播完后移除（放在每步最后，保证本步内索引稳定）
  cleanup() {
    for (let i = 0; i < this.zcount; i++) {
      const z = this.zombies[i];
      if (z.state === Z.DYING && z.t >= DEATH_TIME) { this.removeZombie(i); i--; }
    }
  }

  // ------------------------------------------------------------------ 子弹与爆炸
  addBullet(o) {
    if (this.bcount >= LIMITS.bullets) return null;
    const b = this.bullets[this.bcount++];
    b.kind = o.kind; b.owner = o.owner; b.x = o.x; b.y = o.y; b.z = o.z; b.vx = o.vx; b.vy = o.vy; b.vz = o.vz;
    b.left = o.left; b.damage = o.damage; b.radius = o.radius || 0; b.knock = o.knock || 0; b.pierce = o.pierce || 0;
    b.cluster = !!o.cluster; b.fuse = o.fuse === undefined ? -1 : o.fuse; b.gravity = o.gravity || 0;
    b.age = 0; b.hitA = -1; b.hitB = -1; b.weapon = o.weapon || 0;
    return b;
  }
  removeBullet(i) {
    const last = --this.bcount;
    if (i !== last) { const t = this.bullets[i]; this.bullets[i] = this.bullets[last]; this.bullets[last] = t; }
  }

  updateBullets(dt) {
    const W = this.world, zs = this.zombies, G = this.grid, hitT = this._hitT, hitI = this._hitI;
    for (let i = 0; i < this.bcount; i++) {
      const b = this.bullets[i];
      b.age += dt;
      if (b.fuse >= 0) {
        b.fuse -= dt;
        if (b.fuse <= 0) { this.explode(b.x, Math.max(0.1, b.y), b.z, b.radius, b.damage, b.knock, b.cluster); this.removeBullet(i); i--; continue; }
      }
      if (b.gravity > 0) b.vy -= b.gravity * dt;
      const sp = Math.hypot(b.vx, b.vy, b.vz);
      if (sp < 1e-6) { if (b.fuse < 0) { this.removeBullet(i); i--; } continue; }
      const ux = b.vx / sp, uy = b.vy / sp, uz = b.vz / sp;
      const stepLen = Math.min(sp * dt, b.left);

      // 这一小段路上最早的碰撞：1 墙 / 2 僵尸 / 3 玩家 / 4 地面
      let tHit = stepLen, kind = 0;
      const tw = W.raycast(b.x, b.y, b.z, ux, uy, uz, stepLen);
      const nx = W.hitNx, ny = W.hitNy, nz = W.hitNz;
      if (tw >= 0) { tHit = tw; kind = 1; }
      if (uy < -1e-6) { const tg = -b.y / uy; if (tg >= 0 && tg < tHit) { tHit = tg; kind = 4; } }
      let nh = 0, propI = -1, hitP = null;
      if (b.owner < 2) {   // 玩家子弹：0 = 一号玩家，1 = 二号玩家
        const ex = b.x + ux * stepLen, ez = b.z + uz * stepLen;
        const x0 = Math.max(0, Math.floor((Math.min(b.x, ex) - 1) / CELL)), x1 = Math.min(GW - 1, Math.floor((Math.max(b.x, ex) + 1) / CELL));
        const z0 = Math.max(0, Math.floor((Math.min(b.z, ez) - 1) / CELL)), z1 = Math.min(GH - 1, Math.floor((Math.max(b.z, ez) + 1) / CELL));
        for (let cz = z0; cz <= z1; cz++) {
          for (let cx = x0; cx <= x1; cx++) {
            const c = cz * GW + cx;
            for (let k = G.start[c], e = G.start[c + 1]; k < e; k++) {
              const j = G.items[k], z = zs[j];
              if (z.state === Z.DYING || z.state === Z.SPAWN || z.id === b.hitA || z.id === b.hitB) continue;
              const t = rayCyl(b.x, b.y, b.z, ux, uy, uz, z.x, z.z, z.radius, ZTYPES[z.type].height);
              if (t >= 0 && t <= tHit && nh < 48) {
                let q = nh++;
                while (q > 0 && hitT[q - 1] > t) { hitT[q] = hitT[q - 1]; hitI[q] = hitI[q - 1]; q--; }
                hitT[q] = t; hitI[q] = j;
              }
            }
          }
        }
        if (nh > 0 && hitT[0] < tHit) { tHit = hitT[0]; kind = 2; }
        if (b.kind === B.BULLET) {   // 子弹可以打爆油桶
          for (let k = 0; k < this.pcount; k++) {
            const pr = this.props[k];
            if (!pr.solid) continue;
            const t = rayCyl(b.x, b.y, b.z, ux, uy, uz, pr.x, pr.z, 0.45, 1.2);
            if (t >= 0 && t < tHit) { tHit = t; kind = 5; propI = k; }
          }
        }
      } else {
        for (const q of this.ps) {   // 敌方火球：打中路径上最近的玩家
          if (q.dead) continue;
          const t = clamp((q.x - b.x) * ux + (q.z - b.z) * uz, 0, tHit);
          const qx = b.x + ux * t - q.x, qz = b.z + uz * t - q.z, qy = b.y + uy * t;
          if (qx * qx + qz * qz < (PLAYER.radius + 0.3) ** 2 && qy >= 0 && qy <= PLAYER.height + 0.2) { tHit = t; kind = 3; hitP = q; }
        }
      }
      const hx = b.x + ux * tHit, hy = b.y + uy * tHit, hz = b.z + uz * tHit;
      const hl = Math.hypot(ux, uz) || 1;

      if (b.kind === B.BULLET) {
        let stopped = false;
        for (let k = 0; k < nh; k++) {
          if (hitT[k] > tHit + 1e-4) break;
          const z = zs[hitI[k]], y = b.y + uy * hitT[k];
          const head = y > 0.75 * ZTYPES[z.type].height;
          this.damageZombie(hitI[k], b.damage * (head ? 2 : 1), ux / hl, uz / hl, b.knock, head, y);
          if (b.pierce > 0) { b.pierce--; if (b.hitA < 0) b.hitA = z.id; else b.hitB = z.id; }
          else { stopped = true; break; }
        }
        if (stopped || kind === 1 || kind === 4 || kind === 5) {
          if (!stopped) {
            if (kind === 5 && propI >= 0) {
              const pr = this.props[propI];
              pr.hp -= b.damage;
              if (pr.hp <= 0 && pr.fuse < 0) pr.fuse = 0.05;
            }
            this.emit({ type: 'spark', x: hx, y: hy, z: hz });
          }
          this.removeBullet(i); i--; continue;
        }
      } else if (b.kind === B.ROCKET) {
        if (kind !== 0) { this.explode(hx, hy, hz, b.radius, b.damage, b.knock, false); this.removeBullet(i); i--; continue; }
      } else if (b.kind === B.GRENADE || b.kind === B.BOMBLET) {
        if (kind === 2) { this.explode(hx, hy, hz, b.radius, b.damage, b.knock, b.cluster); this.removeBullet(i); i--; continue; }
        if (kind === 4) {   // 落地弹跳
          b.x = hx; b.z = hz; b.y = 0.02;
          if (b.vy < -2.5) { b.vy = -b.vy * 0.38; b.vx *= 0.62; b.vz *= 0.62; this.emit({ type: 'bounce', x: hx, z: hz }); }
          else { b.vy = 0; b.vx = 0; b.vz = 0; b.gravity = 0; }
          continue;
        }
        if (kind === 1) {   // 撞墙反弹
          const dot = b.vx * nx + b.vy * ny + b.vz * nz;
          b.x = hx + nx * 0.05; b.y = Math.max(0.02, hy); b.z = hz + nz * 0.05;
          b.vx = (b.vx - 2 * dot * nx) * 0.55; b.vy = (b.vy - 2 * dot * ny) * 0.55; b.vz = (b.vz - 2 * dot * nz) * 0.55;
          this.emit({ type: 'bounce', x: hx, z: hz });
          continue;
        }
      } else if (b.kind === B.FIREBALL) {
        if (kind === 3) { this.damagePlayer(hitP, b.damage, -ux, -uz, false); this.fireImpact(hx, hz, false); this.removeBullet(i); i--; continue; }
        if (kind === 1 || kind === 4) { this.fireImpact(hx, hz, true); this.removeBullet(i); i--; continue; }
      }

      b.x += ux * stepLen; b.y += uy * stepLen; b.z += uz * stepLen;
      b.left -= stepLen;
      if (b.left <= 1e-6) {
        if (b.kind === B.FIREBALL) this.fireImpact(b.x, b.z, true);
        this.removeBullet(i); i--;
      }
    }
  }

  explode(x, y, z, radius, damage, knock, cluster) {
    this.emit({ type: 'explosion', x, y, z, r: radius });
    for (let i = 0; i < this.zcount; i++) {
      const zb = this.zombies[i];
      if (zb.state === Z.DYING) continue;
      const dx = zb.x - x, dz = zb.z - z, d = Math.hypot(dx, dz);
      if (d > radius + zb.radius) continue;
      const f = Math.max(0.3, 1 - Math.max(0, d - zb.radius) / radius);
      this.damageZombie(i, damage * f, d > 1e-3 ? dx / d : 0, d > 1e-3 ? dz / d : 1, knock * f, false, Math.min(y, ZTYPES[zb.type].height * 0.6));
    }
    for (const q of this.ps) {   // 自己的爆炸也会误伤
      const pd = Math.hypot(q.x - x, q.z - z);
      if (pd < radius + PLAYER.radius && !q.dead) this.damagePlayer(q, damage * Math.max(0.3, 1 - pd / radius) * 0.2, x - q.x, z - q.z, true);
    }
    for (let i = 0; i < this.pcount; i++) {   // 油桶连锁
      const pr = this.props[i];
      if (pr.kind !== P.BARREL || pr.fuse >= 0) continue;
      if (Math.hypot(pr.x - x, pr.z - z) < radius + 0.4) { pr.hp = 0; pr.fuse = 0.1 + this.rng.next() * 0.12; }
    }
    for (let i = this.walls.length - 1; i >= 0; i--) {
      const w = this.walls[i];
      const qx = clamp(x, w.cx * CELL, w.cx * CELL + CELL), qz = clamp(z, w.cz * CELL, w.cz * CELL + CELL);
      if (Math.hypot(x - qx, z - qz) < radius * 0.7) this.damageWall(w, damage * 0.5);
    }
    if (cluster) {   // 满级：分裂成四份再次爆炸
      for (let k = 0; k < 4; k++) {
        const a = this.rng.next() * TAU;
        this.addBullet({
          kind: B.BOMBLET, owner: 0, x, y: Math.max(0.3, y), z, vx: Math.cos(a) * 5, vy: 6, vz: Math.sin(a) * 5,
          left: 50, fuse: 0.6, gravity: 18, damage: damage * 0.45, radius: radius * 0.6, knock: knock * 0.6,
        });
      }
    }
  }

  // 火球落地/命中：摧毁围墙、引爆油桶
  fireImpact(x, z, splash) {
    this.emit({ type: 'fireImpact', x, z });
    for (let i = this.walls.length - 1; i >= 0; i--) {
      const w = this.walls[i];
      if (Math.hypot((w.cx + 0.5) * CELL - x, (w.cz + 0.5) * CELL - z) < 2.0) this.damageWall(w, 220);
    }
    for (let i = 0; i < this.pcount; i++) {
      const pr = this.props[i];
      if (pr.kind === P.BARREL && pr.fuse < 0 && Math.hypot(pr.x - x, pr.z - z) < 1.8) { pr.hp = 0; pr.fuse = 0.15; }
    }
    if (splash) {
      for (const q of this.ps) {
        const d = Math.hypot(q.x - x, q.z - z);
        if (d < 1.6 && !q.dead) this.damagePlayer(q, 1 + 7 * (1 - d / 1.6), x - q.x, z - q.z, false);
      }
    }
  }

  // ------------------------------------------------------------------ 道具
  updateProps(dt) {
    const zs = this.zombies, G = this.grid;
    for (let i = 0; i < this.pcount; i++) {
      const pr = this.props[i];
      pr.age += dt;
      if (pr.kind === P.MINE && pr.fuse < 0 && pr.age > 0.6) {
        const r = pr.trigger;
        const x0 = Math.max(0, Math.floor((pr.x - r) / CELL)), x1 = Math.min(GW - 1, Math.floor((pr.x + r) / CELL));
        const z0 = Math.max(0, Math.floor((pr.z - r) / CELL)), z1 = Math.min(GH - 1, Math.floor((pr.z + r) / CELL));
        let trig = false;
        for (let cz = z0; cz <= z1 && !trig; cz++) {
          for (let cx = x0; cx <= x1 && !trig; cx++) {
            const c = cz * GW + cx;
            for (let k = G.start[c], e = G.start[c + 1]; k < e; k++) {
              const z = zs[G.items[k]];
              if (z.state === Z.DYING || z.state === Z.SPAWN) continue;
              const dx = z.x - pr.x, dz = z.z - pr.z, rr = r + z.radius;
              if (dx * dx + dz * dz < rr * rr) { trig = true; break; }
            }
          }
        }
        if (trig) { pr.fuse = pr.delay; this.emit({ type: 'beep', x: pr.x, z: pr.z }); }
      }
      if (pr.fuse >= 0) {
        pr.fuse -= dt;
        if (pr.fuse <= 0) {
          const x = pr.x, z = pr.z, dmg = pr.damage, rad = pr.radius, kn = pr.knock, cl = pr.cluster;
          this.removeProp(i); i--;
          this.explode(x, 0.5, z, rad, dmg, kn, cl);
        }
      }
    }
  }

  // ------------------------------------------------------------------ 金币
  dropCoins(x, z, total, n) {
    for (let k = 0; k < n; k++) {
      const v = Math.max(1, Math.round(total / n));
      if (this.ccount >= LIMITS.coins) { this.coins[this.rng.int(this.ccount)].value += v; continue; }
      const c = this.coins[this.ccount++];
      const a = this.rng.next() * TAU, s = this.rng.range(1, 3.2);
      c.x = c.ox = x; c.z = c.oz = z; c.y = 0.6;
      c.vx = Math.cos(a) * s; c.vz = Math.sin(a) * s; c.vy = this.rng.range(3, 6);
      c.value = v; c.age = 0; c.seed = this.rng.next(); c.gravity = 18;
    }
  }
  updateCoins(dt) {
    const W = this.world, ps = this.ps;
    const inWave = this.phase === 'wave';
    for (let i = 0; i < this.ccount; i++) {
      const c = this.coins[i];
      c.age += dt;
      if (c.gravity !== 0) {
        c.vy -= 18 * dt;
        c.x += c.vx * dt; c.z += c.vz * dt; c.y += c.vy * dt;
        if (W.solidAt(c.x, c.z)) { c.x = c.ox; c.z = c.oz; c.vx = 0; c.vz = 0; }
        if (c.y <= 0) {
          c.y = 0;
          if (c.vy < -2) { c.vy = -c.vy * 0.4; c.vx *= 0.5; c.vz *= 0.5; }
          else { c.vy = 0; c.vx = 0; c.vz = 0; c.gravity = 0; }
        }
      }
      let p = null, d2 = Infinity;   // 离得最近的存活玩家
      for (const q of ps) {
        if (q.dead) continue;
        const dd = (q.x - c.x) ** 2 + (q.z - c.z) ** 2;
        if (dd < d2) { d2 = dd; p = q; }
      }
      const dx = p ? p.x - c.x : 0, dz = p ? p.z - c.z : 0;
      if (p && (!inWave || d2 < p.magnet * p.magnet) && c.age > 0.25) {   // 磁吸；清场后全部自动飞向玩家
        const d = Math.sqrt(d2) || 1e-6, sp = (inWave ? 11 : 18) * dt;
        if (sp >= d) {
          this.player.money += c.value; this.player.earned += c.value;   // 金币全队共用
          this.emit({ type: 'coin', value: c.value });
          const last = --this.ccount;
          if (i !== last) { const t = this.coins[i]; this.coins[i] = this.coins[last]; this.coins[last] = t; }
          i--;
          continue;
        }
        c.x += dx / d * sp; c.z += dz / d * sp;
      } else if (c.age > 45) {
        const last = --this.ccount;
        if (i !== last) { const t = this.coins[i]; this.coins[i] = this.coins[last]; this.coins[last] = t; }
        i--;
      }
    }
  }

  // ------------------------------------------------------------------ 波次
  startWave() {
    const n = ++this.wave;
    const cnt = v => Math.max(0, Math.round(v * this.diff.count));
    const q = [];
    const walkers = cnt(8 + 4 * n), runners = n >= 3 ? cnt(2 + (n - 2) * 1.5) : 0;
    const devils = n >= 4 ? cnt(1 + (n - 4) / 2) : 0, brutes = n >= 6 ? cnt(1 + (n - 6) / 3) : 0;
    for (let i = 0; i < walkers; i++) q.push(Z_WALKER);
    for (let i = 0; i < runners; i++) q.push(Z_RUNNER);
    for (let i = 0; i < devils; i++) q.push(Z_DEVIL);
    for (let i = 0; i < brutes; i++) q.push(Z_BRUTE);
    for (let i = q.length - 1; i > 0; i--) { const j = this.rng.int(i + 1); const t = q[i]; q[i] = q[j]; q[j] = t; }
    const boss = n % WAVES.bossEvery === 0;
    this.bossMul = boss ? 1 + 0.8 * (n / WAVES.bossEvery - 1) : 1;
    if (boss) q.unshift(Z_BOSS);
    this.queue = q; this.qi = 0; this.spawnT = 1.0;
    this.phase = 'wave'; this.waveT = 0; this.shopReady = false;
    for (const q of this.ps) for (let i = 0; i < WEAPONS.length; i++) if (q.owned[i]) q.ammo[i] = q.wstats[i].ammoMax;   // 每波自动补满弹药
    this.emit({ type: 'waveStart', wave: n, boss });
  }

  // 出怪口到最近存活玩家的距离
  gateDist(g) {
    let d = Infinity;
    for (const q of this.ps) if (!q.dead) d = Math.min(d, Math.hypot(g.x - q.x, g.z - q.z));
    return d;
  }
  pickGate(far) {
    const gs = this.world.gates;
    let best = null, bd = -1;
    const ok = [];
    for (const g of gs) {
      const d = this.gateDist(g);
      if (far) { if (d > bd) { bd = d; best = g; } }
      else if (d >= 14) ok.push(g);
    }
    if (far) return best;
    if (ok.length) return ok[this.rng.int(ok.length)];
    for (const g of gs) { const d = this.gateDist(g); if (d > bd) { bd = d; best = g; } }
    return best;
  }

  updateSpawner(dt) {
    if (this.phase !== 'wave' || this.qi >= this.queue.length) return;
    this.spawnT -= dt;
    if (this.spawnT > 0) return;
    const maxAlive = Math.min(LIMITS.zombies - 8, WAVES.maxAliveBase + WAVES.maxAlivePerWave * this.wave);
    if (this.alive >= maxAlive) { this.spawnT = 0.2; return; }
    const first = this.queue[this.qi];
    const gate = this.pickGate(first === Z_BOSS);
    if (gate) {
      const batch = first === Z_BOSS ? 1 : 1 + this.rng.int(3);
      for (let k = 0; k < batch && this.qi < this.queue.length && this.alive < maxAlive; k++) {
        const t = this.queue[this.qi];
        if (t === Z_BOSS && k > 0) break;
        const c = gate.cells[this.rng.int(gate.cells.length)];
        const z = this.spawnZombie(t, c.x + this.rng.range(-0.5, 0.5), c.z + this.rng.range(-0.5, 0.5));
        if (!z) break;
        this.qi++;
        if (t === Z_BOSS) { this.boss = z; this.emit({ type: 'bossSpawn' }); }
      }
    }
    this.spawnT = Math.max(0.25, 0.95 - 0.03 * this.wave);
  }

  checkWaveEnd() {
    if (this.qi < this.queue.length || this.alive > 0) {
      // 兜底：极少数僵尸长时间清不掉时强制结束，避免卡关
      if ((this.waveT > 300 && this.alive <= 12) || this.waveT > 900) {
        for (let i = 0; i < this.zcount; i++) if (this.zombies[i].state !== Z.DYING) this.killZombie(this.zombies[i]);
      }
      return;
    }
    const p = this.player;
    const bonus = Math.round((WAVES.clearBonus + WAVES.clearBonusPerWave * this.wave) * this.diff.coin);
    p.money += bonus; p.earned += bonus;
    this.phase = 'cleared'; this.phaseT = WAVES.clearTime;
    this.emit({ type: 'waveClear', wave: this.wave, bonus });
  }

  // ------------------------------------------------------------------ 商店与成长
  refreshStats(p = this.player) {
    for (let i = 0; i < WEAPONS.length; i++) {
      p.wstats[i] = WEAPONS[i].stats(p.level[i]);
      if (p.ammo[i] !== Infinity && p.ammo[i] > p.wstats[i].ammoMax) p.ammo[i] = p.wstats[i].ammoMax;
    }
  }
  applyPassives() {
    const v = this.player.passive;
    for (const q of this.ps) {
      q.passive = { ...v };                 // 被动升级全队共享
      q.maxHp = PLAYER.hp + 25 * v.hp;
      q.speedMul = 1 + 0.05 * v.speed;
      q.magnet = PLAYER.magnet + 1.2 * v.magnet;
      q.killHeal = v.killheal;
    }
  }
  getShop(who = 0) {
    const p = who === 1 && this.p2 ? this.p2 : this.player;
    const weapons = WEAPONS.map((w, i) => {
      const owned = p.owned[i], level = p.level[i];
      const cost = !owned ? w.price : (level < MAX_LEVEL ? w.upg * level : 0);
      return {
        index: i, id: w.id, name: w.name, icon: w.icon, desc: w.desc, kind: w.kind, owned, level, maxLevel: MAX_LEVEL,
        cost, affordable: cost > 0 && this.player.money >= cost, stats: p.wstats[i], ammo: p.ammo[i],
      };
    });
    const passives = PASSIVES.map(d => {
      const level = this.player.passive[d.id], cost = level < d.max ? d.base * (level + 1) : 0;
      return { id: d.id, name: d.name, desc: d.desc, level, maxLevel: d.max, cost, affordable: cost > 0 && this.player.money >= cost };
    });
    const medCost = 60 + 15 * this.wave;
    return { money: this.player.money, hp: p.hp, maxHp: p.maxHp, weapons, passives, medkit: { cost: medCost, affordable: this.player.money >= medCost && p.hp < p.maxHp } };
  }
  buy(kind, id, who = 0) {
    const p = who === 1 && this.p2 ? this.p2 : this.player, team = this.player;   // 金币共用，武器各自持有
    if (this.phase !== 'intermission') return { ok: false, msg: '只能在两波之间购物' };
    if (p.dead) return { ok: false, msg: '倒下时不能购物' };
    let cost = 0;
    if (kind === 'weapon') {
      const i = id, w = WEAPONS[i];
      if (!Number.isInteger(i) || !w) return { ok: false, msg: '无效商品' };
      cost = !p.owned[i] ? w.price : (p.level[i] < MAX_LEVEL ? w.upg * p.level[i] : 0);
      if (cost <= 0) return { ok: false, msg: '已满级' };
      if (team.money < cost) return { ok: false, msg: '金币不足' };
      team.money -= cost;
      if (!p.owned[i]) { p.owned[i] = true; p.level[i] = 1; this.refreshStats(p); p.ammo[i] = p.wstats[i].ammoMax; this.switchWeapon(p, i); }
      else { p.level[i]++; this.refreshStats(p); p.ammo[i] = p.wstats[i].ammoMax; }
    } else if (kind === 'passive') {
      const d = PASSIVES.find(x => x.id === id);
      if (!d) return { ok: false, msg: '无效商品' };
      cost = p.passive[id] < d.max ? d.base * (p.passive[id] + 1) : 0;
      if (cost <= 0) return { ok: false, msg: '已满级' };
      if (team.money < cost) return { ok: false, msg: '金币不足' };
      team.money -= cost;
      const before = team.maxHp;
      team.passive[id]++;
      this.applyPassives();
      for (const q of this.ps) if (q.maxHp > before) q.hp += q.maxHp - before;
    } else if (kind === 'medkit') {
      cost = 60 + 15 * this.wave;
      if (p.hp >= p.maxHp) return { ok: false, msg: '生命已满' };
      if (team.money < cost) return { ok: false, msg: '金币不足' };
      team.money -= cost; p.hp = p.maxHp;
    } else {
      return { ok: false, msg: '无效商品' };
    }
    this.emit({ type: 'buy', who: p.who });
    return { ok: true, msg: '购买成功' };
  }

  // ------------------------------------------------------------------ 存档
  serialize() {
    const p = this.player;
    return {
      v: SAVE_VERSION, wave: this.wave, money: p.money, hp: p.hp, kills: p.kills, earned: p.earned, time: this.time,
      difficulty: this.difficulty, owned: p.owned.slice(), level: p.level.slice(), passive: { ...p.passive },
      p2: this.p2 ? { hp: this.p2.hp, owned: this.p2.owned.slice(), level: this.p2.level.slice() } : null,
    };
  }
  // 读档时逐项校验，损坏或版本不符的数据直接忽略
  applySave(s) {
    if (!s || typeof s !== 'object' || s.v !== SAVE_VERSION) return false;
    const p = this.player;
    const num = (v, d, lo, hi) => (typeof v === 'number' && Number.isFinite(v) ? clamp(v, lo, hi) : d);
    this.wave = Math.floor(num(s.wave, 0, 0, 9999));
    p.money = Math.floor(num(s.money, 0, 0, 1e9));
    p.kills = Math.floor(num(s.kills, 0, 0, 1e9));
    p.earned = num(s.earned, 0, 0, 1e9);
    this.time = num(s.time, 0, 0, 1e9);
    if (Array.isArray(s.owned) && Array.isArray(s.level)) {
      for (let i = 0; i < WEAPONS.length; i++) {
        p.owned[i] = i === 0 || !!s.owned[i];
        p.level[i] = Math.floor(num(s.level[i], 1, 1, MAX_LEVEL));
      }
    }
    const ps = s.passive && typeof s.passive === 'object' ? s.passive : {};
    for (const d of PASSIVES) p.passive[d.id] = Math.floor(num(ps[d.id], 0, 0, d.max));
    this.applyPassives();
    if (this.p2 && s.p2 && typeof s.p2 === 'object') {
      const q = this.p2;
      if (Array.isArray(s.p2.owned) && Array.isArray(s.p2.level)) {
        for (let i = 0; i < WEAPONS.length; i++) { q.owned[i] = i === 0 || !!s.p2.owned[i]; q.level[i] = Math.floor(num(s.p2.level[i], 1, 1, MAX_LEVEL)); }
      }
      q.hp = num(s.p2.hp, q.maxHp, 1, q.maxHp);
    }
    for (const q of this.ps) {
      this.refreshStats(q);
      for (let i = 0; i < WEAPONS.length; i++) q.ammo[i] = q.wstats[i].ammoMax;
    }
    p.hp = num(s.hp, p.maxHp, 1, p.maxHp);
    p.weapon = 0;
    if (isDifficulty(s.difficulty)) { this.difficulty = s.difficulty; this.diff = DIFFICULTY[s.difficulty]; }
    this.phase = 'intermission'; this.phaseT = WAVES.breakTime; this.shopReady = this.wave > 0;
    return true;
  }
}

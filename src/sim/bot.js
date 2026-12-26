// 自动玩家：用于无头测试（验证能通关、不卡关）和游戏里的"自动演示"模式。
// 只通过公开的输入接口和状态读取来操作，和真人玩家受同样的规则约束。
import { WEAPONS, ZTYPES, PLAYER, CELL } from '../config.js';
import { Z, makeInput } from './game.js';

const DIRS = [];
for (let k = 0; k < 16; k++) DIRS.push([Math.cos(k / 16 * Math.PI * 2), Math.sin(k / 16 * Math.PI * 2)]);
const PRIORITY = ['railgun', 'rocket', 'shotgun', 'uzi', 'pistol'];
const SHOP_ORDER = ['uzi', 'shotgun', 'hp', 'grenade', 'barrel', 'speed', 'mine', 'rocket', 'railgun', 'magnet', 'charge', 'wall', 'killheal'];

export class Bot {
  constructor() {
    this.tick = 0;
    this.inp = makeInput();
    this.ax = 0; this.ay = 0; this.az = 0; this.adx = 0; this.ady = 0; this.adz = 1;
  }

  update(g) {
    const inp = this.inp, p = g.player, W = g.world, zs = g.zombies;
    this.tick++;
    inp.fire = false; inp.firePressed = false; inp.sprint = false; inp.switchTo = -1; inp.cycle = 0; inp.mx = 0; inp.mz = 0;
    if (p.dead) return inp;

    // 选目标：最近的、看得见的僵尸；同时统计威胁
    let best = null, bd = Infinity, near = 0;
    for (let i = 0; i < g.zcount; i++) {
      const z = zs[i];
      if (z.state === Z.DYING || z.state === Z.SPAWN) continue;
      const d = Math.hypot(z.x - p.x, z.z - p.z);
      if (d < 11) near++;
      if (d < bd && d < 45 && W.losClear(p.x, p.z, z.x, z.z)) { bd = d; best = z; }
    }
    if (best) {
      const ox = p.x, oy = PLAYER.eye, oz = p.z;
      const dx = best.x - ox, dy = ZTYPES[best.type].height * 0.6 - oy, dz = best.z - oz, l = Math.hypot(dx, dy, dz) || 1;
      this.ax = ox; this.ay = oy; this.az = oz; this.adx = dx / l; this.ady = dy / l; this.adz = dz / l;
      const canHit = bd < (g.wstats[p.weapon].range || 26) * 0.85;     // 超出射程不开火，免得浪费弹药
      inp.fire = canHit;
      if (canHit && !g.wstats[p.weapon].auto) inp.firePressed = this.tick % 4 === 0;
    }
    inp.ax = this.ax; inp.ay = this.ay; inp.az = this.az; inp.adx = this.adx; inp.ady = this.ady; inp.adz = this.adz;
    if (this.tick % 30 === 1) inp.switchTo = this.chooseWeapon(g, bd);

    // 走位：在 16 个方向里挑"离僵尸最远且不被墙挡住"的那个
    let gx = 40 - p.x, gz = 40 - p.z;      // 没有金币时的目标：场地中央
    let coin = null, cd = 25;
    for (let i = 0; i < g.ccount; i++) {
      const c = g.coins[i], d = Math.hypot(c.x - p.x, c.z - p.z);
      if (d < cd) { cd = d; coin = c; }
    }
    if (coin) { gx = coin.x - p.x; gz = coin.z - p.z; }
    const gl = Math.hypot(gx, gz) || 1;
    gx /= gl; gz /= gl;
    let bestScore = -Infinity, bx = 0, bz = 0;
    for (let k = -1; k < 16; k++) {
      const dx = k < 0 ? 0 : DIRS[k][0], dz = k < 0 ? 0 : DIRS[k][1];
      const qx = p.x + dx * 1.6, qz = p.z + dz * 1.6;
      if (k >= 0 && W.solidAt(qx, qz)) continue;
      let danger = 0;
      for (let i = 0; i < g.zcount; i++) {
        const z = zs[i];
        if (z.state === Z.DYING || z.state === Z.SPAWN) continue;
        const d2 = (z.x - qx) ** 2 + (z.z - qz) ** 2;
        if (d2 < 196) danger += 1 / (d2 + 0.5);
      }
      // 被围时避开墙角：数一数目标位置周围有几面墙
      const qcx = Math.floor(qx / CELL), qcz = Math.floor(qz / CELL);
      let wall = 0;
      for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) if ((a || c) && W.isSolid(qcx + a, qcz + c)) wall++;
      let score = -danger * 10 - wall * (near > 0 ? 0.35 : 0.03) + (dx * gx + dz * gz) * (near > 0 ? 0.15 : 1.2);
      if (k < 0 && near > 0) score -= 0.6;
      if (score > bestScore) { bestScore = score; bx = dx; bz = dz; }
    }
    inp.mx = bx; inp.mz = bz;
    inp.sprint = near >= 3 && p.stamina > 30;
    return inp;
  }

  chooseWeapon(g, dist) {
    const p = g.player;
    for (const id of PRIORITY) {
      const i = WEAPONS.findIndex(w => w.id === id);
      if (!p.owned[i] || p.ammo[i] <= 0) continue;
      if (id === 'rocket' && dist < 8) continue;
      if (id === 'shotgun' && dist > 10) continue;
      return i;
    }
    return 0;
  }

  // 商店策略：按优先级买新东西，再买最便宜的武器升级，最后血少时买急救包
  shop(g) {
    const p = g.player;
    for (let guard = 0; guard < 60; guard++) {
      const s = g.getShop();
      let done = false;
      for (const id of SHOP_ORDER) {
        const w = s.weapons.find(x => x.id === id && !x.owned);
        if (w && w.affordable) { g.buy('weapon', w.index); done = true; break; }
        const ps = s.passives.find(x => x.id === id);
        if (ps && ps.affordable && (id !== 'hp' || p.hp < p.maxHp * 0.9 || p.maxHp < 150)) { g.buy('passive', id); done = true; break; }
      }
      if (done) continue;
      let up = null;
      for (const w of s.weapons) if (w.owned && w.affordable && (!up || w.cost < up.cost)) up = w;
      if (up) { g.buy('weapon', up.index); continue; }
      break;
    }
    if (p.hp < p.maxHp * 0.5) g.buy('medkit');
  }
}

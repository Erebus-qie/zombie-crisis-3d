// 联机用的状态快照：房主把模拟状态打包发给客人；客人把快照写进自己的 Game 实例（只渲染，不模拟）。
// 全部是纯数据处理，不依赖 WebRTC / DOM，可以在 Node 里测试。
import { ZTYPES, WEAPONS, DIFFICULTY, PASSIVES, WORLD_W, WORLD_H, GW, GH, LIMITS, MAX_LEVEL, SKINS, GUN_SKINS, isDifficulty } from '../config.js';
import { Z } from './game.js';

const r2 = v => Math.round(v * 100) / 100;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const isNum = v => typeof v === 'number' && Number.isFinite(v);
const nums = (a, n) => { if (!Array.isArray(a) || a.length < n) return false; for (let i = 0; i < n; i++) if (!isNum(a[i])) return false; return true; };
const validZType = v => Number.isInteger(v) && v >= 0 && v < ZTYPES.length;
const validBKind = v => Number.isInteger(v) && v >= 0 && v <= 4;
const PHASES = new Set(['intermission', 'wave', 'cleared', 'over']);

export function snapshot(g) {
  const zs = new Array(g.zcount);
  for (let i = 0; i < g.zcount; i++) {
    const z = g.zombies[i];
    zs[i] = [z.id, r2(z.x), r2(z.z), r2(z.yaw), z.type, z.state, r2(z.t), r2(z.phase), z.moving ? 1 : 0];
  }
  const bs = new Array(g.bcount);
  for (let i = 0; i < g.bcount; i++) {
    const b = g.bullets[i];
    bs[i] = [b.kind, r2(b.x), r2(b.y), r2(b.z), r2(b.vx), r2(b.vy), r2(b.vz), r2(b.age)];
  }
  const cs = new Array(g.ccount);
  for (let i = 0; i < g.ccount; i++) {
    const c = g.coins[i];
    cs[i] = [r2(c.x), r2(c.y), r2(c.z), c.value, r2(c.age), c.seed];
  }
  const ps = new Array(g.pcount);
  for (let i = 0; i < g.pcount; i++) {
    const pr = g.props[i];
    ps[i] = [pr.id, pr.kind, r2(pr.x), r2(pr.z), r2(pr.fuse), r2(pr.age)];
  }
  const ws = g.walls.map(w => [w.cx, w.cz, Math.round(w.hp), w.maxHp]);
  const pl = g.ps.map(q => ({
    x: r2(q.x), z: r2(q.z), yaw: r2(q.yaw), hp: r2(q.hp), maxHp: q.maxHp, st: Math.round(q.stamina), w: q.weapon, rec: r2(q.recoil),
    ch: r2(q.charge), spr: q.sprinting ? 1 : 0, mov: q.moving ? 1 : 0, walk: r2(q.walk), dead: q.dead ? 1 : 0, inv: r2(q.invuln),
    rt: r2(q.respawnT), owned: q.owned, level: q.level, ammo: q.ammo.map(a => (a === Infinity ? -1 : a)), skin: q.skin, gun: q.gun,
  }));
  const b = g.boss;
  return {
    v: 1, t: r2(g.time), wave: g.wave, phase: g.phase, phaseT: r2(g.phaseT), waveT: r2(g.waveT), alive: g.alive, rem: g.remaining, ready: g.shopReady ? 1 : 0,
    money: g.player.money, earned: g.player.earned, kills: g.player.kills, diff: g.difficulty, pas: { ...g.player.passive },
    boss: b && b.state !== Z.DYING ? [b.id, r2(b.hp), b.maxHp] : null, zs, bs, cs, ps, ws, pl,
  };
}

// 把快照写进镜像实例。返回 false 表示快照格式不对（直接丢弃）。
export function applySnapshot(m, s) {
  // 先把整份快照校验完再写入，避免半更新的镜像；也避免格式错误的数据在渲染路径里抛异常。
  if (!s || s.v !== 1 || !Array.isArray(s.zs) || !Array.isArray(s.pl) || s.pl.length < 1 || s.pl.length > 2) return false;
  if (!Array.isArray(s.bs) || !Array.isArray(s.cs) || !Array.isArray(s.ps) || !Array.isArray(s.ws)) return false;
  if (s.zs.length > m.zombies.length || s.bs.length > m.bullets.length || s.cs.length > m.coins.length || s.ps.length > m.props.length || s.ws.length > LIMITS.walls) return false;
  if (!s.zs.every(a => Array.isArray(a) && a.length >= 9 && isNum(a[1]) && isNum(a[2]) && validZType(a[4]))) return false;
  if (!s.bs.every(a => nums(a, 8) && validBKind(a[0]))) return false;
  if (!s.cs.every(a => nums(a, 6))) return false;
  if (!s.ps.every(a => nums(a, 6) && Number.isInteger(a[1]) && a[1] >= 0 && a[1] <= 2)) return false;
  if (!s.ws.every(a => nums(a, 4) && Number.isInteger(a[0]) && Number.isInteger(a[1]) && a[0] >= 0 && a[0] < GW && a[1] >= 0 && a[1] < GH)) return false;
  if (!s.pl.every(a => a && typeof a === 'object' &&
    isNum(a.x) && isNum(a.z) && isNum(a.yaw) && isNum(a.hp) && isNum(a.maxHp) && isNum(a.st) && isNum(a.rec) && isNum(a.ch) &&
    isNum(a.walk) && isNum(a.inv) && (a.rt === undefined || isNum(a.rt)) && (a.rt === undefined || a.rt >= 0) &&
    Number.isInteger(a.w) && a.w >= 0 && a.w < WEAPONS.length &&
    Array.isArray(a.owned) && a.owned.length === WEAPONS.length && a.owned.every(v => typeof v === 'boolean') &&
    Array.isArray(a.level) && a.level.length === WEAPONS.length && a.level.every(v => Number.isInteger(v) && v >= 1 && v <= MAX_LEVEL) &&
    Array.isArray(a.ammo) && a.ammo.length === WEAPONS.length && a.ammo.every(v => v === -1 || (Number.isInteger(v) && v >= 0)) &&
    Number.isInteger(a.skin) && a.skin >= 0 && a.skin < SKINS.length &&
    Number.isInteger(a.gun) && a.gun >= 0 && a.gun < GUN_SKINS.length)) return false;
  if (!isNum(s.t) || !isNum(s.phaseT) || !isNum(s.waveT) || !isNum(s.money) || !isNum(s.earned) || !isNum(s.kills)) return false;
  if (!Number.isInteger(s.wave) || s.wave < 0 || !isDifficulty(s.diff) || !PHASES.has(s.phase)) return false;
  if (!Number.isInteger(s.alive) || s.alive < 0 || s.alive > m.zombies.length || !Number.isInteger(s.rem) || s.rem < s.alive || s.rem > 100000) return false;
  if (s.boss !== null && s.boss !== undefined && !nums(s.boss, 3)) return false;
  // 状态通道是无序不可靠的：迟到的旧快照不能让客人倒退回上一帧
  if (s.t < m.time - 1e-6) return false;
  const old = new Map();
  for (let i = 0; i < m.zcount; i++) { const z = m.zombies[i]; old.set(z.id, z); }
  let n = 0, boss = null;
  for (const a of s.zs) {
    if (n >= m.zombies.length || !Array.isArray(a) || !ZTYPES[a[4]]) break;
    const z = m.zombies[n++], o = old.get(a[0]), T = ZTYPES[a[4]];
    // 按 id 找上一帧的位置，用于插值；新出现的僵尸直接跳到位
    z.id = a[0]; z.px = o ? o.tx : a[1]; z.pz = o ? o.tz : a[2]; z.tx = a[1]; z.tz = a[2]; z.x = z.px; z.z = z.pz;
    z.yaw = a[3]; z.type = a[4]; z.state = a[5]; z.t = a[6]; z.phase = a[7]; z.moving = !!a[8];
    z.flash = 0; z.hp = 1; z.maxHp = 1; z.radius = T.radius; z.heavy = !!T.heavy;
    if (s.boss && s.boss[0] === a[0]) { boss = z; z.hp = s.boss[1]; z.maxHp = s.boss[2]; }
  }
  m.zcount = n; m.alive = s.alive; m.boss = boss; m.remoteRemaining = s.rem;
  m.queue = []; m.qi = 0;
  let k = 0;
  for (const a of s.bs) {
    if (k >= m.bullets.length) break;
    const b = m.bullets[k++];
    b.kind = a[0]; b.x = a[1]; b.y = a[2]; b.z = a[3]; b.vx = a[4]; b.vy = a[5]; b.vz = a[6]; b.age = a[7];
  }
  m.bcount = k; k = 0;
  for (const a of s.cs) {
    if (k >= m.coins.length) break;
    const c = m.coins[k++];
    c.x = a[0]; c.y = a[1]; c.z = a[2]; c.value = a[3]; c.age = a[4]; c.seed = a[5]; c.gravity = 0; c.vx = 0; c.vy = 0; c.vz = 0;
  }
  m.ccount = k; k = 0;
  for (const a of s.ps) {
    if (k >= m.props.length) break;
    const pr = m.props[k++];
    pr.id = a[0]; pr.kind = a[1]; pr.x = a[2]; pr.z = a[3]; pr.fuse = a[4]; pr.age = a[5]; pr.solid = a[1] === 0;
  }
  m.pcount = k;
  for (const w of m.walls) m.world.clearWall(w.cx, w.cz);
  m.walls = s.ws.map(w => ({ cx: w[0], cz: w[1], hp: w[2], maxHp: w[3] }));
  for (const w of m.walls) m.world.setWall(w.cx, w.cz, 1);
  for (let i = 0; i < s.pl.length; i++) {
    const a = s.pl[i], q = i === 0 ? m.player : (m.p2 || m.enableCoop());
    q.px = q.tx === undefined ? a.x : q.tx; q.pz = q.tz === undefined ? a.z : q.tz; q.tx = a.x; q.tz = a.z; q.x = q.px; q.z = q.pz;
    q.yaw = a.yaw; q.hp = a.hp; q.maxHp = a.maxHp; q.stamina = a.st; q.weapon = a.w; q.recoil = a.rec; q.charge = a.ch;
    q.sprinting = !!a.spr; q.moving = !!a.mov; q.walk = a.walk; q.dead = !!a.dead; q.invuln = a.inv;
    q.respawnT = Number.isFinite(a.rt) ? Math.max(0, a.rt) : 0;
    q.owned = a.owned.slice(); q.level = a.level.slice(); q.ammo = a.ammo.map(v => (v < 0 ? Infinity : v));
    q.wstats = WEAPONS.map((w, j) => w.stats(q.level[j]));
    q.skin = a.skin | 0; q.gun = a.gun | 0;
  }
  if (s.pl.length < 2 && m.p2) { m.p2 = null; m.ps = [m.player]; }
  m.time = s.t; m.wave = s.wave; m.phase = s.phase; m.phaseT = s.phaseT; m.waveT = s.waveT; m.shopReady = !!s.ready;
  m.player.money = s.money; m.player.earned = s.earned; m.player.kills = s.kills;
  // 被动升级是全队共享的；客人开商店时也要看到正确的等级和价格
  if (s.pas && typeof s.pas === 'object') {
    for (const q of m.ps) {
      for (const d of PASSIVES) {
        const v = s.pas[d.id];
        q.passive[d.id] = typeof v === 'number' && Number.isFinite(v) ? Math.floor(clamp(v, 0, d.max)) : 0;
      }
    }
  }
  if (isDifficulty(s.diff)) { m.difficulty = s.diff; m.diff = DIFFICULTY[s.diff]; }
  return true;
}

// 客人发来的输入同属网络数据：先归一化并限制范围，避免有限的超大坐标把射线的距离算成 Infinity/NaN。
export function applyGuestInput(g, i) {
  if (!Array.isArray(i) || i.length < 13) return false;
  for (let k = 0; k < 13; k++) if (!Number.isFinite(i[k])) return false;
  const dx = clamp(i[8], -1, 1), dy = clamp(i[9], -1, 1), dz = clamp(i[10], -1, 1);
  const dl = Math.hypot(dx, dy, dz);
  if (!(dl > 1e-6)) return false;
  g.mx = clamp(i[0], -1, 1); g.mz = clamp(i[1], -1, 1);
  g.sprint = !!i[2]; g.fire = !!i[3];
  g.firePressed = g.firePressed || !!i[4];
  g.ax = clamp(i[5], -2, WORLD_W + 2); g.ay = clamp(i[6], -2, 12); g.az = clamp(i[7], -2, WORLD_H + 2);
  g.adx = dx / dl; g.ady = dy / dl; g.adz = dz / dl;
  if (i[11] >= 0) g.switchTo = i[11] | 0;
  if (i[12]) g.cycle = i[12] > 0 ? 1 : -1;
  g.detonate = g.detonate || !!(i.length > 13 && i[13]);
  return true;
}

// 两个快照之间的插值（a 从 0 到 1），让 20Hz 的快照在画面上看起来是连续运动
export function interpolate(m, a) {
  for (let i = 0; i < m.zcount; i++) {
    const z = m.zombies[i];
    z.x = z.px + (z.tx - z.px) * a; z.z = z.pz + (z.tz - z.pz) * a;
  }
  for (const q of m.ps) { q.x = q.px + (q.tx - q.px) * a; q.z = q.pz + (q.tz - q.pz) * a; }
}

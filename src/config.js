// 全部可调数值集中在这里。模拟层（src/sim）只依赖本文件，不依赖 three.js / DOM，
// 因此可以在 Node 里无头运行测试。

// ---------- 世界网格 ----------
export const CELL = 2;            // 每格 2 米
export const GW = 40, GH = 40;    // 40×40 格 = 80×80 米
export const WORLD_W = GW * CELL, WORLD_H = GH * CELL;

// 格子类型
export const T_FREE = 0, T_BOUND = 1, T_BUILDING = 2, T_CRATE = 3, T_PWALL = 4;
export const H_BOUND = 6, H_CRATE = 1.3, H_PWALL = 2.2;

// ---------- 实体上限（对象池大小） ----------
export const LIMITS = { zombies: 150, bullets: 192, coins: 180, props: 40, walls: 14, particles: 700, decals: 90 };

// ---------- 玩家 ----------
export const PLAYER = {
  radius: 0.4, height: 1.8, eye: 1.62,
  speed: 6.0, sprintMul: 1.42,
  hp: 100,
  stamina: 100, staminaDrain: 24, staminaRegen: 18,
  iframes: 0.45,       // 受击后的无敌时间，防止被尸群瞬间秒杀
  magnet: 2.4, pickup: 0.8,
};

// ---------- 武器 ----------
// stats(L) 中 L 为等级 1..5。kind 决定开火行为：
// bullet 直射弹 / rail 贯穿射线 / rocket 火箭 / grenade 蓄力投掷 / barrel 油桶 / mine 地雷 / charge 遥控炸弹 / wall 围墙
export const MAX_LEVEL = 5;
export const WEAPONS = [
  {
    id: 'pistol', name: '手枪', icon: '🔫', kind: 'bullet', price: 0, upg: 180,
    desc: '无限弹药，射程有限。3 级可连发，5 级穿透一只僵尸。',
    stats: L => ({
      damage: 18 + 5 * L, rate: L >= 3 ? 5.5 + 0.4 * L : 3.2 + 0.4 * L, auto: L >= 3,
      spread: 0.014 - 0.002 * L, pellets: 1, range: 22 + 2 * L, speed: 75,
      pierce: L >= 5 ? 1 : 0, knock: 2.2, ammoMax: Infinity,
    }),
  },
  {
    id: 'uzi', name: '冲锋枪', icon: '💥', kind: 'bullet', price: 500, upg: 260,
    desc: '高射速连射。5 级弹药无限。',
    stats: L => ({
      damage: 10 + 2 * L, rate: 10 + L, auto: true, spread: 0.045 - 0.005 * L,
      pellets: 1, range: 21 + L, speed: 75, pierce: 0, knock: 1.2,
      ammoMax: L >= 5 ? Infinity : 100 + 40 * L,
    }),
  },
  {
    id: 'shotgun', name: '霰弹枪', icon: '🔥', kind: 'bullet', price: 800, upg: 340,
    desc: '近距离扇形杀伤。3 级可连发。',
    stats: L => ({
      damage: 10 + 2 * L, rate: L >= 3 ? 2.0 : 1.25, auto: L >= 3, spread: 0.13,
      pellets: 5 + L, range: 12 + L, speed: 70, pierce: 0, knock: 3, ammoMax: 20 + 6 * L,
    }),
  },
  {
    id: 'grenade', name: '手雷', icon: '🧨', kind: 'grenade', price: 600, upg: 300,
    desc: '按住蓄力扔得更远，落地弹跳后爆炸。5 级分裂成四份再次爆炸。',
    stats: L => ({ damage: 130 + 30 * L, radius: 3.8 + 0.3 * L, ammoMax: 20 + 4 * L, cluster: L >= 5, knock: 9 }),
  },
  {
    id: 'barrel', name: '油桶', icon: '🛢️', kind: 'barrel', price: 500, upg: 280,
    desc: '放置后需用子弹或爆炸引爆，可连锁。5 级分裂爆炸。',
    stats: L => ({ damage: 120 + 35 * L, radius: 3.6 + 0.3 * L, ammoMax: 10 + 2 * L, cluster: L >= 5, knock: 9 }),
  },
  {
    id: 'wall', name: '围墙', icon: '🧱', kind: 'wall', price: 350, upg: 220,
    desc: '放置路障阻挡僵尸，可被僵尸和火球摧毁。',
    stats: L => ({ hp: 260 + 120 * L, ammoMax: 5 + L }),
  },
  {
    id: 'mine', name: '地雷', icon: '💣', kind: 'mine', price: 900, upg: 360,
    desc: '僵尸踩到后延迟引爆。5 级分裂爆炸。',
    stats: L => ({ damage: 150 + 40 * L, radius: 3.4 + 0.3 * L, ammoMax: 10 + 2 * L, cluster: L >= 5, knock: 8, trigger: 1.5, delay: 0.7 }),
  },
  {
    id: 'charge', name: '遥控炸弹', icon: '📟', kind: 'charge', price: 1400, upg: 420,
    desc: '先放置多枚，再按 R 引爆全部。5 级分裂爆炸。',
    stats: L => ({ damage: 200 + 50 * L, radius: 4.4 + 0.3 * L, ammoMax: 10 + 2 * L, cluster: L >= 5, knock: 10 }),
  },
  {
    id: 'rocket', name: '火箭筒', icon: '🚀', kind: 'rocket', price: 2200, upg: 480,
    desc: '远程范围爆炸，注意别炸到自己。',
    stats: L => ({ damage: 170 + 45 * L, radius: 3.4 + 0.3 * L, ammoMax: 20 + 5 * L, speed: 36, rate: 0.9 + 0.1 * L, auto: false, knock: 10 }),
  },
  {
    id: 'railgun', name: '磁轨炮', icon: '⚡', kind: 'rail', price: 2600, upg: 520,
    desc: '贯穿一条直线上的所有僵尸。3 级可连发。',
    stats: L => ({ damage: 90 + 30 * L, range: 70, rate: L >= 3 ? 1.8 : 1.0, auto: L >= 3, ammoMax: 15 + 4 * L, knock: 5 }),
  },
];

// ---------- 商店被动升级 ----------
export const PASSIVES = [
  { id: 'hp', name: '生命上限', desc: '+25 最大生命', max: 8, base: 200 },
  { id: 'speed', name: '移动速度', desc: '+5% 移动速度', max: 5, base: 250 },
  { id: 'magnet', name: '磁铁范围', desc: '+1.2 米拾取范围', max: 5, base: 150 },
  { id: 'killheal', name: '击杀回复', desc: '每次击杀回复 1 点生命', max: 5, base: 300 },
];

// ---------- 僵尸 ----------
// sh / sw：模型高度 / 宽度缩放；tint：实例颜色；reach：攻击距离余量
export const ZTYPES = [
  { id: 'walker', name: '灰白僵尸', hp: 60, speed: 2.6, radius: 0.42, height: 1.78, dmg: 9, reach: 0.45, windup: 0.32, recover: 0.45,
    coins: 10, ncoins: 1, sh: 1.0, sw: 1.0, tint: [1, 1, 1], eye: 0xffe066, cost: 1, spawnTime: 0.7 },
  { id: 'runner', name: '疾行者', hp: 34, speed: 5.2, radius: 0.36, height: 1.6, dmg: 6, reach: 0.4, windup: 0.2, recover: 0.3,
    coins: 12, ncoins: 1, sh: 0.9, sw: 0.86, tint: [0.8, 1.05, 0.7], eye: 0x9dff6a, cost: 1.3, spawnTime: 0.5 },
  { id: 'devil', name: '红魔鬼', hp: 170, speed: 2.8, radius: 0.48, height: 2.0, dmg: 12, reach: 0.5, windup: 0.35, recover: 0.5,
    coins: 40, ncoins: 2, sh: 1.14, sw: 1.12, tint: [1.7, 0.42, 0.36], eye: 0xff3b1f, cost: 3, spawnTime: 0.8,
    ranged: true, rangedCd: 3.6, fireDmg: 14, fireSpeed: 15, horns: true },
  { id: 'brute', name: '巨型僵尸', hp: 460, speed: 2.0, radius: 0.78, height: 2.55, dmg: 24, reach: 0.6, windup: 0.55, recover: 0.6,
    coins: 90, ncoins: 3, sh: 1.45, sw: 1.55, tint: [0.62, 0.72, 0.62], eye: 0xff8a00, cost: 6, heavy: true, spawnTime: 0.9 },
  { id: 'boss', name: '僵尸王', hp: 1700, speed: 2.5, radius: 0.95, height: 3.5, dmg: 34, reach: 0.9, windup: 0.6, recover: 0.7,
    coins: 600, ncoins: 10, sh: 2.0, sw: 2.0, tint: [1.5, 0.25, 0.3], eye: 0xff00ff, cost: 30, heavy: true, boss: true, horns: true, spawnTime: 1.6 },
];
export const Z_WALKER = 0, Z_RUNNER = 1, Z_DEVIL = 2, Z_BRUTE = 3, Z_BOSS = 4;

// ---------- 难度 ----------
export const DIFFICULTY = [
  { id: 'easy', name: '简单', hp: 0.8, dmg: 0.6, count: 0.8, coin: 1.3 },
  { id: 'normal', name: '普通', hp: 1, dmg: 1, count: 1, coin: 1 },
  { id: 'hard', name: '困难', hp: 1.25, dmg: 1.4, count: 1.25, coin: 0.85 },
];
// 不能用 DIFFICULTY[v] 直接做真值判断：字符串 "constructor" 会命中原型链上的属性。
export const isDifficulty = v => Number.isInteger(v) && v >= 0 && v < DIFFICULTY.length;

// ---------- 局外：皮肤商店 ----------
// 用每局结算获得的"勋章"购买，永久保存，与单局内的金币无关。
export const SKINS = [
  { id: 'olive', name: '经典橄榄', price: 0, shirt: 0x4a5a3a, vest: 0x39452d, helm: 0x2f3b2f, pants: 0x33383f, skin: 0xd9b08c },
  { id: 'desert', name: '沙漠迷彩', price: 300, shirt: 0xb59a6a, vest: 0x8d7448, helm: 0x9c8356, pants: 0x7a6746, skin: 0xc99a74 },
  { id: 'night', name: '夜行者', price: 500, shirt: 0x2a2e38, vest: 0x17191f, helm: 0x1c1f27, pants: 0x1b1d24, skin: 0xd9b08c },
  { id: 'neon', name: '霓虹', price: 800, shirt: 0x1fd6c1, vest: 0x7a2cff, helm: 0xff3fa4, pants: 0x2a2f45, skin: 0xe6c3a5 },
  { id: 'crimson', name: '赤红', price: 1000, shirt: 0xa3261f, vest: 0x5e1512, helm: 0x2b1414, pants: 0x2a2224, skin: 0xd9b08c },
  { id: 'gold', name: '黄金', price: 2500, shirt: 0xd4a82a, vest: 0x9c7412, helm: 0xf0c94a, pants: 0x4a3a12, skin: 0xe6c3a5 },
];
export const GUN_SKINS = [
  { id: 'steel', name: '制式', price: 0, body: 0x434950, dark: 0x1d2024, accent: 0x5a3e24 },
  { id: 'black', name: '黑曜', price: 400, body: 0x1c1e22, dark: 0x0e0f11, accent: 0x8a1a14 },
  { id: 'arctic', name: '极地', price: 600, body: 0xc9d3dc, dark: 0x5b6570, accent: 0x2f6fb0 },
  { id: 'toxic', name: '剧毒', price: 900, body: 0x4f8a2b, dark: 0x1d2b12, accent: 0xc8f03c },
];
// 每局结算：勋章 = 局内金币的 10% + 波数 × 20
export const META = { coinRate: 0.1, perWave: 20 };

export const WAVES = {
  firstDelay: 5,        // 开局准备时间
  breakTime: 8,         // 每波之间的休息（可进商店）
  clearTime: 2.5,       // 清场后的收尾时间
  bossEvery: 5,
  hpGrowth: 0.07,       // 每波生命 +7%
  speedGrowth: 0.012,   // 每波速度 +1.2%（上限 1.3 倍）
  maxAliveBase: 40, maxAlivePerWave: 6,
  clearBonus: 120, clearBonusPerWave: 30,
};

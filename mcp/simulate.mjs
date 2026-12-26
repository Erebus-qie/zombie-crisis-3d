// 无头模拟：让机器人打一局，输出每波统计。调完数值后用它看平衡变化。
// 用法：node mcp/simulate.mjs --seed 1 --difficulty 1 --maxWaves 8 --coop 0
import { Game } from '../src/sim/game.js';
import { Bot } from '../src/sim/bot.js';
import { WEAPONS } from '../src/config.js';

const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const seed = Number(arg('seed', 1)), difficulty = Number(arg('difficulty', 1)), maxWaves = Number(arg('maxWaves', 8)), coop = arg('coop', '0') === '1';

const g = new Game({ seed, difficulty, coop }), a = new Bot(), b = new Bot();
const waves = [];
let t = 0, w0 = 0, t0 = 0;
while (t < 3600 && g.phase !== 'over' && g.wave < maxWaves) {
  if (g.phase === 'intermission' && g.shopReady) { g.shopReady = false; a.shop(g); }
  if (g.wave !== w0) {
    if (w0 > 0) waves.push({ wave: w0, seconds: Math.round(t - t0), hpAtEnd: Math.round(g.player.hp), kills: g.player.kills });
    w0 = g.wave; t0 = t;
  }
  g.step(1 / 60, a.update(g), coop ? b.update(g) : undefined);
  g.events.length = 0;
  t += 1 / 60;
}
waves.push({ wave: g.wave, seconds: Math.round(t - t0), hpAtEnd: Math.round(g.player.hp), kills: g.player.kills, ended: g.phase === 'over' ? '阵亡' : '未结束' });
const p = g.player;
console.log(JSON.stringify({
  seed, difficulty, coop, reachedWave: g.wave, minutes: +(t / 60).toFixed(1), kills: p.kills, money: p.money, hp: Math.round(p.hp) + '/' + p.maxHp,
  weapons: WEAPONS.map((w, i) => (p.owned[i] ? `${w.id} Lv.${p.level[i]}` : '')).filter(Boolean).join(', '),
  passives: p.passive, waves,
}));

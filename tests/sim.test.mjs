// 无头测试：不依赖浏览器，直接在 Node 里跑模拟层。
// 运行：npm test   （或 node tests/sim.test.mjs）
import assert from 'node:assert/strict';
import { performance } from 'node:perf_hooks';
import { Game, makeInput, Z, B, P } from '../src/sim/game.js';
import { snapshot, applySnapshot, interpolate, applyGuestInput } from '../src/sim/netcode.js';
import { World } from '../src/sim/world.js';
import { FlowField, FLOW_INF } from '../src/sim/flowfield.js';
import { Bot } from '../src/sim/bot.js';
import { RNG } from '../src/sim/rng.js';
import { CELL, GW, GH, T_FREE, LIMITS, WEAPONS, ZTYPES, PLAYER, MAX_LEVEL, PASSIVES } from '../src/config.js';

const TAU = Math.PI * 2;
let failed = 0, passed = 0;
function test(name, fn) {
  const t0 = performance.now();
  try {
    const info = fn();
    passed++;
    console.log(`✔ ${name} (${(performance.now() - t0).toFixed(0)} ms)${info ? '\n    ' + info : ''}`);
  } catch (e) {
    failed++;
    console.log(`✘ ${name}\n    ${String(e.stack || e).split('\n').slice(0, 6).join('\n    ')}`);
  }
}
const near = (a, b, eps = 1e-6) => Math.abs(a - b) <= eps;

function aimAt(inp, p, tx, ty, tz) {
  const ox = p.x, oy = PLAYER.eye, oz = p.z;
  const dx = tx - ox, dy = ty - oy, dz = tz - oz, l = Math.hypot(dx, dy, dz) || 1;
  inp.ax = ox; inp.ay = oy; inp.az = oz; inp.adx = dx / l; inp.ady = dy / l; inp.adz = dz / l;
}

// 每一步之后都必须成立的不变量
function check(g, label) {
  const p = g.player, W = g.world;
  assert.ok(Number.isFinite(p.x) && Number.isFinite(p.z), `${label}: 玩家坐标不是有限数`);
  assert.ok(!W.solidAt(p.x, p.z), `${label}: 玩家卡进墙里 (${p.x.toFixed(2)}, ${p.z.toFixed(2)})`);
  assert.ok(p.hp >= 0 && p.hp <= p.maxHp, `${label}: 生命越界 ${p.hp}/${p.maxHp}`);
  assert.ok(p.money >= 0 && Number.isFinite(p.money), `${label}: 金币异常 ${p.money}`);
  assert.ok(p.stamina >= 0 && p.stamina <= PLAYER.stamina, `${label}: 体力越界 ${p.stamina}`);
  assert.ok(p.weapon >= 0 && p.weapon < WEAPONS.length && p.owned[p.weapon], `${label}: 当前武器无效`);
  for (let i = 0; i < WEAPONS.length; i++) assert.ok(p.ammo[i] >= 0, `${label}: ${WEAPONS[i].name} 弹药为负`);
  assert.ok(g.zcount <= LIMITS.zombies && g.bcount <= LIMITS.bullets && g.ccount <= LIMITS.coins && g.pcount <= LIMITS.props, `${label}: 实体数量超过上限`);
  assert.ok(g.walls.length <= LIMITS.walls, `${label}: 围墙超过上限`);
  assert.ok(g.alive >= 0 && g.alive <= g.zcount, `${label}: 存活计数异常 ${g.alive}/${g.zcount}`);
  for (let i = 0; i < g.zcount; i++) {
    const z = g.zombies[i];
    assert.ok(Number.isFinite(z.x) && Number.isFinite(z.z) && Number.isFinite(z.hp), `${label}: 僵尸 #${i} 数值异常`);
    assert.ok(!W.solidAt(z.x, z.z), `${label}: 僵尸 #${i} (${z.x.toFixed(2)}, ${z.z.toFixed(2)}) 卡进墙里`);
  }
  for (let i = 0; i < g.bcount; i++) {
    const b = g.bullets[i];
    assert.ok(Number.isFinite(b.x + b.y + b.z + b.vx + b.vy + b.vz), `${label}: 子弹 #${i} 数值异常`);
  }
  for (let i = 0; i < g.walls.length; i++) {
    const w = g.walls[i];
    assert.equal(W.type[w.cz * GW + w.cx], 4, `${label}: 围墙列表与地图不一致`);
  }
  assert.ok(g.events.length < 4000, `${label}: 事件堆积 ${g.events.length}`);
}

// ---------------------------------------------------------------- 地图与几何
test('地图：连通性、出怪口、起点', () => {
  const w = new World();
  const seen = new Uint8Array(GW * GH), q = [w.cellOf(w.start.x, w.start.z)];
  seen[q[0]] = 1;
  while (q.length) {
    const c = q.pop(), cx = c % GW, cz = (c / GW) | 0;
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const x = cx + dx, z = cz + dz;
      if (!w.inBounds(x, z)) continue;
      const i = z * GW + x;
      if (seen[i] || w.type[i] !== T_FREE) continue;
      seen[i] = 1; q.push(i);
    }
  }
  let free = 0, unreachable = 0;
  for (let i = 0; i < GW * GH; i++) if (w.type[i] === T_FREE) { free++; if (!seen[i]) unreachable++; }
  assert.equal(unreachable, 0, '存在走不到的区域');
  assert.equal(w.gates.length, 8);
  for (const g of w.gates) for (const c of g.cells) {
    assert.ok(!w.solidAt(c.x, c.z), '出怪口被堵');
    assert.ok(!w.canPlaceWall(Math.floor(c.x / CELL), Math.floor(c.z / CELL)), '出怪口允许放墙');
  }
  assert.ok(!w.solidAt(w.start.x, w.start.z));
  console.log(w.ascii().split('\n').map(s => '    ' + s).join('\n'));
  return `${free} 个可走格，8 个出怪口`;
});

test('射线：命中墙面、越过木箱、视线判定', () => {
  const w = new World();
  const d = w.raycast(41, 1.5, 45, 0, 0, -1, 50);          // 正北是中心纪念碑（z∈[38,42]）
  assert.ok(near(d, 3), `应在 3 米处命中纪念碑，实际 ${d}`);
  assert.equal(w.hitNz, 1, '命中面法线应朝南(+z)');
  assert.equal(w.raycast(33, 1.5, 40, 0, 0, -1, 5), -1, '1.5 米高度应越过木箱');
  assert.ok(near(w.raycast(33, 0.8, 40, 0, 0, -1, 5), 4), '0.8 米高度应命中木箱');
  const a = 20 * Math.PI / 180;                                // 抬头 20°：3 米后高 2.59 米，仍低于纪念碑顶 3.2 米
  const up = w.raycast(41, 1.5, 45, 0, Math.sin(a), -Math.cos(a), 50);
  assert.ok(near(up, 3 / Math.cos(a)), `应打到纪念碑南面，实际 ${up}`);
  const top = w.raycast(41, 6, 41, 0, -Math.SQRT1_2, -Math.SQRT1_2, 50);   // 从正上方斜射：应从顶面穿入
  assert.ok(near(top, (6 - 3.2) / Math.SQRT1_2), `应从顶面命中，实际 ${top}`);
  assert.equal(w.hitNy, 1, '顶面法线应朝上');
  assert.equal(w.losClear(33, 40, 33, 30), true, '木箱不应挡视线');
  assert.equal(w.losClear(41, 45, 41, 30), false, '纪念碑应挡视线');
  assert.ok(near(w.raycast(41, 1.5, 45, 0, 0, 1, 200), 19), '朝南 19 米处是南侧建筑');
  assert.equal(w.hitNz, -1, '命中面法线应朝北(-z)');
});

test('圆形碰撞：任意位置都能被推出墙外', () => {
  const w = new World(), rng = new RNG(5);
  let worst = 0;
  for (let k = 0; k < 30000; k++) {
    const p = { x: rng.range(0.05, 79.95), z: rng.range(0.05, 79.95) }, r = rng.range(0.2, 1.0);
    w.resolveCircle(p, r);
    assert.ok(!w.solidAt(p.x, p.z), `圆心仍在墙内 (${p.x}, ${p.z})`);
    for (let cz = Math.floor((p.z - r) / CELL); cz <= Math.floor((p.z + r) / CELL); cz++) {
      for (let cx = Math.floor((p.x - r) / CELL); cx <= Math.floor((p.x + r) / CELL); cx++) {
        if (!w.isSolid(cx, cz)) continue;
        const qx = Math.min(Math.max(p.x, cx * CELL), cx * CELL + CELL), qz = Math.min(Math.max(p.z, cz * CELL), cz * CELL + CELL);
        const pen = r - Math.hypot(p.x - qx, p.z - qz);
        if (pen > worst) worst = pen;
      }
    }
  }
  assert.ok(worst < 0.02, `推出后仍有 ${worst.toFixed(4)} 米的嵌入`);
  return `最大残留嵌入 ${worst.toFixed(5)} 米`;
});

test('流场：每格都能走到玩家，距离严格递减', () => {
  const w = new World(), f = new FlowField(w);
  const t0 = performance.now();
  for (let i = 0; i < 300; i++) f.compute(41, 45);
  const ms = (performance.now() - t0) / 300;
  let n = 0;
  for (let c = 0; c < GW * GH; c++) {
    if (w.type[c] !== T_FREE) continue;
    n++;
    assert.ok(f.dist[c] < FLOW_INF, '存在不可达格');
    let cur = c, guard = 0;
    while (cur !== f.target) {
      const nx = f.next[cur];
      assert.ok(nx >= 0 && f.dist[nx] < f.dist[cur], '流场出现环路或断链');
      cur = nx;
      assert.ok(++guard < 400, '流场路径过长');
    }
  }
  return `${n} 格，单次计算 ${ms.toFixed(3)} ms`;
});

// ---------------------------------------------------------------- 玩法
test('十种武器：开火、耗弹、放置、引爆都生效', () => {
  const g = new Game({ seed: 3 });
  const p = g.player, inp = makeInput();
  p.maxHp = p.hp = 1e6;
  g.phase = 'wave'; g.wave = 1;
  g.queue = [0]; g.qi = 0; g.spawnT = 1e9;      // 保持"战斗中"且不再出怪，避免中途清场触发下一波补弹
  const notes = [];
  for (let i = 0; i < WEAPONS.length; i++) {
    const w = WEAPONS[i];
    p.owned[i] = true; p.level[i] = MAX_LEVEL; g.refreshStats();
    p.ammo[i] = g.wstats[i].ammoMax; p.weapon = i; p.cool = 0; p.fireBuf = 0;
    const before = p.ammo[i];
    const seen = new Set();
    const run = (steps, fire, press = fire) => {
      for (let k = 0; k < steps; k++) {
        inp.fire = fire; inp.firePressed = press && k === 0;
        g.step(1 / 60, inp);
        for (const e of g.events) seen.add(e.type);
        g.events.length = 0;
      }
    };
    // 目标放在正南 6 米（朝向 yaw=0）
    aimAt(inp, p, p.x, 1.0, p.z + 6);
    const dummy = g.spawnZombie(0, p.x, p.z + 6);
    dummy.state = Z.CHASE;
    if (w.kind === 'grenade') { run(60, true); run(150, false); assert.ok(seen.has('explosion'), '手雷没有爆炸'); }
    else if (w.kind === 'barrel') {
      run(1, true);
      assert.equal(g.pcount, 1, '油桶没有放下去');
      p.weapon = 0; p.cool = 0;
      aimAt(inp, p, g.props[0].x, 0.8, g.props[0].z);
      run(60, true);
      assert.ok(seen.has('explosion'), '油桶没有被子弹引爆');
      p.weapon = i;
    } else if (w.kind === 'mine') {
      run(1, true);
      assert.equal(g.pcount, 1, '地雷没有放下去');
      g.spawnZombie(0, g.props[0].x + 0.3, g.props[0].z);
      run(150, false);
      assert.ok(seen.has('explosion'), '地雷没有爆炸');
    } else if (w.kind === 'charge') {
      run(1, true);
      assert.equal(g.pcount, 1, '遥控炸弹没有放下去');
      run(25, false);         // 等放置冷却
      run(1, true);
      assert.equal(g.pcount, 2, '遥控炸弹应该能连续布置多枚');
      inp.fire = false; inp.firePressed = false; inp.detonate = true;
      g.step(1 / 60, inp); inp.detonate = false;
      for (const e of g.events) seen.add(e.type);
      g.events.length = 0;
      run(80, false);
      assert.ok(seen.has('explosion'), '按 R 后遥控炸弹没有爆炸');
    } else if (w.kind === 'wall') {
      run(1, true);
      assert.equal(g.walls.length, 1, '围墙没有放下去');
      assert.ok(g.world.solidAt(p.x, p.z + 1.5), '围墙没有变成实心格');
    } else {
      run(45, true);
      assert.ok(seen.has('shot'), `${w.name} 没有开火事件`);
      if (w.kind === 'rail') assert.ok(seen.has('rail'), '磁轨炮没有射线');
      if (w.kind === 'rocket') assert.ok(seen.has('explosion'), '火箭没有爆炸');
      assert.ok(dummy.hp < dummy.maxHp, `${w.name} 没有伤害目标`);
    }
    assert.ok(before === Infinity || p.ammo[i] < before, `${w.name} 没有消耗弹药`);
    notes.push(w.name);
    // 清理：清掉残余僵尸、道具、围墙
    for (let k = g.zcount - 1; k >= 0; k--) if (g.zombies[k].state !== Z.DYING) g.killZombie(g.zombies[k]);
    g.cleanup(); g.pcount = 0;
    while (g.walls.length) g.removeWall(g.walls[0], false);
    g.bcount = 0; g.ccount = 0;
    run(2, false);
  }
  check(g, '武器测试结束');
  return notes.join('、');
});

test('金币：击杀掉落、磁吸拾取、清场后自动回收', () => {
  const g = new Game({ seed: 9 });
  const p = g.player;
  g.phase = 'wave'; g.wave = 1;
  const z = g.spawnZombie(2, p.x + 8, p.z);
  z.state = Z.CHASE;
  const m0 = p.money;
  g.damageZombie(g.zcount - 1, 1e6, 1, 0, 0, false);
  assert.equal(g.ccount, 2, '红魔鬼应掉落 2 枚金币');
  for (let k = 0; k < 240; k++) { g.step(1 / 60, makeInput()); g.events.length = 0; }
  assert.ok(p.money > m0, '站着不动也应被磁吸拾取');
  const z2 = g.spawnZombie(0, p.x + 30, p.z);
  g.damageZombie(g.zcount - 1, 1e6, 1, 0, 0, false);
  const m1 = p.money;
  g.phase = 'cleared'; g.phaseT = 99;
  for (let k = 0; k < 300; k++) { g.step(1 / 60, makeInput()); g.events.length = 0; }
  assert.equal(g.ccount, 0, '清场后金币应全部飞向玩家');
  assert.ok(p.money > m1, '清场后金币应自动入账');
  assert.ok(z2.state === Z.DYING);
});

test('商店：购买、升级、满级、余额不足、非休息时间', () => {
  const g = new Game({ seed: 4 });
  const p = g.player;
  assert.equal(g.buy('weapon', 1).ok, false, '开局不该能买冲锋枪');
  p.money = 100;
  assert.equal(g.buy('weapon', 1).ok, false, '余额不足时不应买到');
  g.phase = 'intermission'; g.wave = 3; p.money = 600;
  assert.equal(g.buy('weapon', 1).ok, true);
  assert.equal(p.owned[1], true); assert.equal(p.money, 600 - WEAPONS[1].price); assert.equal(p.weapon, 1, '新武器应自动装备');
  p.money = 1e6;
  for (let k = 0; k < MAX_LEVEL - 1; k++) assert.equal(g.buy('weapon', 1).ok, true);
  assert.equal(p.level[1], MAX_LEVEL);
  assert.equal(g.buy('weapon', 1).ok, false, '满级后不应能再升级');
  assert.equal(g.wstats[1].ammoMax, Infinity, '冲锋枪满级应无限弹药');
  const hp0 = p.maxHp;
  assert.equal(g.buy('passive', 'hp').ok, true);
  assert.equal(p.maxHp, hp0 + 25);
  p.hp = 10;
  assert.equal(g.buy('medkit').ok, true); assert.equal(p.hp, p.maxHp);
  assert.equal(g.buy('medkit').ok, false, '满血不应买急救包');
  assert.equal(g.buy('weapon', 99).ok, false);
  assert.equal(g.buy('nope', 1).ok, false);
  g.phase = 'wave';
  assert.equal(g.buy('passive', 'speed').ok, false, '战斗中不应能购物');
});

test('死亡：生命归零后模拟停止', () => {
  const g = new Game({ seed: 6 });
  const p = g.player;
  g.phase = 'wave'; g.wave = 1;
  p.hp = 1;
  for (let i = 0; i < 4; i++) { const z = g.spawnZombie(0, p.x + 0.9 + i * 0.3, p.z + 0.5 * i); z.state = Z.CHASE; }
  const inp = makeInput();
  for (let k = 0; k < 300 && g.phase !== 'over'; k++) { g.step(1 / 60, inp); g.events.length = 0; }
  assert.equal(g.phase, 'over'); assert.equal(p.hp, 0); assert.equal(p.dead, true);
  const t = g.time;
  g.step(1 / 60, inp);
  assert.equal(g.time, t, '结束后模拟不应继续推进');
});

// ---------------------------------------------------------------- 健壮性
test('模糊测试：随机输入 + 随机帧时间（含卡顿尖峰），不变量始终成立', () => {
  let steps = 0;
  for (const seed of [11, 22, 33, 44]) {
    const g = new Game({ seed }), rng = new RNG(seed * 7), inp = makeInput();
    const p = g.player;
    for (let i = 0; i < WEAPONS.length; i++) { p.owned[i] = true; p.level[i] = 1 + rng.int(MAX_LEVEL); }
    g.refreshStats();
    for (let i = 0; i < WEAPONS.length; i++) p.ammo[i] = g.wstats[i].ammoMax;
    if (seed === 33) g.god = true;              // 一局不死，覆盖更长的战斗
    let t = 0, hold = 0, yaw = 0, pitch = 0;
    while (t < 240 && g.phase !== 'over') {
      if (hold <= 0) {
        hold = rng.range(0.05, 0.8);
        const a = rng.next() * TAU, m = rng.next() < 0.85 ? 1 : 0;
        inp.mx = Math.cos(a) * m; inp.mz = Math.sin(a) * m; inp.sprint = rng.next() < 0.5;
        inp.fire = rng.next() < 0.65; inp.firePressed = inp.fire && rng.next() < 0.5;
        yaw = rng.next() * TAU; pitch = rng.range(-1.2, 1.2);
        inp.ax = p.x; inp.ay = PLAYER.eye; inp.az = p.z;
        inp.adx = Math.sin(yaw) * Math.cos(pitch); inp.ady = Math.sin(pitch); inp.adz = Math.cos(yaw) * Math.cos(pitch);
        inp.switchTo = rng.next() < 0.25 ? rng.int(WEAPONS.length) : -1;
        inp.cycle = rng.next() < 0.05 ? (rng.next() < 0.5 ? 1 : -1) : 0;
        if (rng.next() < 0.02) p.money += 5000;
        if (g.phase === 'intermission') { g.buy('weapon', rng.int(WEAPONS.length)); g.buy('passive', PASSIVES[rng.int(PASSIVES.length)].id); g.buy('medkit'); }
      }
      const dt = rng.next() < 0.02 ? 0.5 : rng.range(1 / 240, 1 / 20);
      hold -= dt;
      g.step(dt, inp);
      inp.firePressed = false;
      check(g, `seed ${seed} t=${t.toFixed(2)}`);
      g.events.length = 0;
      t += dt; steps++;
    }
  }
  return `共 ${steps} 步`;
});

test('软锁：玩家用围墙把自己围死，僵尸会拆墙，波次不会卡死', () => {
  const g = new Game({ seed: 8 });
  const p = g.player, W = g.world;
  g.startWave();
  const pc = W.cellOf(p.x, p.z), pcx = pc % GW, pcz = (pc / GW) | 0;
  let id = 100;
  for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
    if (!dx && !dz) continue;
    W.setWall(pcx + dx, pcz + dz, id); g.walls.push({ id, cx: pcx + dx, cz: pcz + dz, hp: 100, maxHp: 100 }); id++;
  }
  const inp = makeInput();
  let t = 0, brokenAt = -1, enclosed = 0;
  while (t < 200 && g.phase === 'wave') {
    g.step(1 / 60, inp); g.events.length = 0; t += 1 / 60;
    if (brokenAt < 0 && g.walls.length < 8) brokenAt = t;
    for (let i = 0; i < g.zcount; i++) {
      const z = g.zombies[i];
      if (z.state !== Z.DYING && z.state !== Z.SPAWN && g.flow.dist[W.cellOf(z.x, z.z)] >= FLOW_INF) enclosed++;
    }
  }
  assert.notEqual(g.phase, 'wave', '波次卡死');
  assert.ok(enclosed > 0, '被围死时场外僵尸应处于不可达状态');
  assert.ok(brokenAt > 0 && brokenAt < 120, `僵尸应在 120 秒内拆墙，实际 ${brokenAt.toFixed(1)} 秒`);
  return `第 ${brokenAt.toFixed(1)} 秒第一面墙被拆，${t.toFixed(0)} 秒后波次结束`;
});

test('存档：往返一致，损坏数据被拒绝或钳制', () => {
  const g = new Game({ seed: 1 });
  const p = g.player;
  g.wave = 7; p.money = 1234; p.kills = 321; p.owned[1] = true; p.level[1] = 3; p.passive.hp = 2; p.passive.magnet = 1;
  g.applyPassives(); g.refreshStats(); p.hp = 77;
  const s = JSON.parse(JSON.stringify(g.serialize()));
  const g2 = new Game({ seed: 2, save: s });
  assert.equal(g2.wave, 7); assert.equal(g2.player.money, 1234); assert.equal(g2.player.kills, 321);
  assert.equal(g2.player.level[1], 3); assert.equal(g2.player.maxHp, 150); assert.equal(g2.player.hp, 77);
  assert.equal(g2.player.magnet, PLAYER.magnet + 1.2); assert.equal(g2.phase, 'intermission'); assert.equal(g2.shopReady, true);
  for (const bad of [null, 42, 'x', {}, { v: 999 }, { v: 1, wave: -5, money: NaN, hp: 'a', owned: 'no', level: [99, -3], passive: { hp: 1e9, speed: -4 } }]) {
    const g3 = new Game({ save: bad });
    check(g3, '损坏存档');
    assert.ok(g3.wave >= 0 && g3.player.money >= 0 && g3.player.hp >= 1 && g3.player.hp <= g3.player.maxHp);
    assert.ok(g3.player.level.every(l => l >= 1 && l <= MAX_LEVEL));
  }
  const g4 = new Game({ save: { v: 1, wave: 1e12, money: 1e12, hp: 1e12, owned: [], level: [], passive: {} } });
  check(g4, '越界存档');
});

test('确定性：同种子同输入，结果完全一致', () => {
  const run = () => {
    const g = new Game({ seed: 77 }), bot = new Bot();
    for (let k = 0; k < 60 * 90; k++) { g.step(1 / 60, bot.update(g)); g.events.length = 0; }
    return [g.wave, g.player.kills, g.player.money, g.player.hp.toFixed(3), g.player.x.toFixed(4), g.zcount].join('|');
  };
  const a = run(), b = run();
  assert.equal(a, b);
  return a;
});

// ---------------------------------------------------------------- 整局与性能
test('机器人通关：打过 Boss 波，全程无卡关', () => {
  const g = new Game({ seed: 2024 }), bot = new Bot();
  let t = 0, maxAlive = 0;
  const dt = 1 / 60, waveStart = [];
  while (t < 60 * 45 && g.phase !== 'over' && g.wave < 11) {
    if (g.phase === 'intermission' && g.shopReady) { g.shopReady = false; bot.shop(g); }
    const w0 = g.wave;
    g.step(dt, bot.update(g)); g.events.length = 0; t += dt;
    if (g.wave !== w0) waveStart.push(t);
    maxAlive = Math.max(maxAlive, g.alive);
    if (g.phase === 'wave' && Math.floor(t * 60) % 30 === 0) check(g, `机器人 t=${t.toFixed(1)}`);
  }
  check(g, '机器人结束');
  assert.ok(g.wave >= 6, `机器人只打到第 ${g.wave} 波`);
  return `到达第 ${g.wave} 波，用时 ${(t / 60).toFixed(1)} 分钟，击杀 ${g.player.kills}，金币 ${g.player.money}，同屏最多 ${maxAlive}，生命 ${g.player.hp.toFixed(0)}/${g.player.maxHp}`;
});

test('性能：150 只僵尸同屏 + 持续扫射，单步模拟耗时', () => {
  const g = new Game({ seed: 7 }), bot = new Bot();
  const p = g.player;
  g.startWave(); g.queue.length = 0; g.qi = 0;
  p.maxHp = p.hp = 1e9; p.owned[1] = true; p.level[1] = MAX_LEVEL; g.refreshStats(); p.ammo[1] = Infinity; p.weapon = 1;
  const fill = () => {
    while (g.zcount < LIMITS.zombies) {
      const a = g.rng.next() * TAU, r = 5 + g.rng.next() * 22;
      const z = g.spawnZombie(g.rng.int(9) === 0 ? 3 : g.rng.int(5) === 0 ? 2 : 0, p.x + Math.cos(a) * r, p.z + Math.sin(a) * r);
      if (!z) break;
    }
  };
  fill();
  const times = [];
  let peakBullets = 0, peakAlive = 0;
  for (let s = 0; s < 1200; s++) {
    fill();
    const inp = bot.update(g);
    inp.switchTo = -1; inp.mx = 0; inp.mz = 0; inp.fire = true;
    const t0 = performance.now();
    g.step(1 / 60, inp);
    times.push(performance.now() - t0);
    g.events.length = 0;
    peakBullets = Math.max(peakBullets, g.bcount); peakAlive = Math.max(peakAlive, g.alive);
  }
  times.sort((a, b) => a - b);
  const avg = times.reduce((a, b) => a + b, 0) / times.length, p95 = times[Math.floor(times.length * 0.95)], max = times[times.length - 1];
  assert.ok(peakAlive >= 140, `同屏僵尸只有 ${peakAlive}`);
  assert.ok(avg < 2.5, `平均单步 ${avg.toFixed(2)} ms，超过 2.5 ms`);
  assert.ok(p95 < 8, `P95 单步 ${p95.toFixed(2)} ms，超过 8 ms`);
  return `平均 ${avg.toFixed(3)} ms，P95 ${p95.toFixed(3)} ms，最大 ${max.toFixed(2)} ms；同屏 ${peakAlive} 只僵尸、${peakBullets} 发子弹（60Hz 下每帧预算 16.7 ms）`;
});

test('合作模式：两人各自开火、金币共用、倒下后复活、两人全倒才结束', () => {
  const g = new Game({ seed: 21, coop: true }), a = new Bot(), b = new Bot();
  const p1 = g.player, p2 = g.p2;
  assert.equal(g.ps.length, 2); assert.equal(p2.who, 1);
  // 二号玩家开火：子弹归属为 1
  p2.owned[1] = true; g.refreshStats(p2); p2.ammo[1] = 100; p2.weapon = 1;
  const inp = makeInput(); inp.fire = true; inp.ax = p2.x; inp.ay = PLAYER.eye; inp.az = p2.z; inp.adx = 0; inp.ady = 0; inp.adz = 1;
  g.step(1 / 60, makeInput(), inp);
  let mine = 0;
  for (let i = 0; i < g.bcount; i++) if (g.bullets[i].owner === 1) mine++;
  assert.ok(mine > 0, '二号玩家的子弹应归属 1');
  // 两个机器人一起打 90 秒
  let t = 0;
  while (t < 90 && g.phase !== 'over') {
    if (g.phase === 'intermission' && g.shopReady) { g.shopReady = false; a.shop(g); }
    g.step(1 / 60, a.update(g), b.update(g)); g.events.length = 0; t += 1 / 60;
    if (Math.floor(t * 60) % 30 === 0) check(g, `合作 t=${t.toFixed(1)}`);
  }
  check(g, '合作结束');
  assert.equal(g.getShop(0).money, g.getShop(1).money, '两人看到的金币应相同');
  // 复活与结束条件
  const g2 = new Game({ seed: 5, coop: true }), q1 = g2.player, q2 = g2.p2, idle = makeInput();
  g2.phase = 'wave'; g2.wave = 1; g2.queue = [0]; g2.qi = 0; g2.spawnT = 1e9;
  q2.owned[1] = true; g2.refreshStats(q2);
  q2.hp = 1;
  const z = g2.spawnZombie(0, q2.x + 0.8, q2.z); z.state = Z.CHASE;
  for (let k = 0; k < 120 && !q2.dead; k++) { g2.step(1 / 60, idle, idle); g2.events.length = 0; }
  assert.equal(q2.dead, true, '二号玩家应被咬死');
  assert.notEqual(g2.phase, 'over', '队友还活着时游戏不应结束');
  for (let k = 0; k < 330; k++) { g2.step(1 / 60, idle, idle); g2.events.length = 0; }
  assert.equal(q2.dead, false, '5 秒后应复活'); assert.equal(q2.hp, q2.maxHp); assert.equal(q2.owned[1], false, '复活后武器全丢');
  q1.hp = 1; q2.hp = 1;
  for (const q of [q1, q2]) { const zz = g2.spawnZombie(0, q.x + 0.8, q.z); zz.state = Z.CHASE; }
  for (let k = 0; k < 600 && g2.phase !== 'over'; k++) { g2.step(1 / 60, idle, idle); g2.events.length = 0; }
  assert.equal(g2.phase, 'over', '两人全倒才结束');
  return `机器人双人 90 秒：第 ${g.wave} 波，击杀 ${p1.kills}`;
});

test('联机快照：客人镜像与房主状态一致', () => {
  const host = new Game({ seed: 33, coop: true }), a = new Bot(), b = new Bot(), mirror = new Game({ seed: 1 });
  let snaps = 0, maxBytes = 0;
  for (let k = 0; k < 2400 && host.phase !== 'over'; k++) {
    if (host.phase === 'intermission' && host.shopReady) { host.shopReady = false; a.shop(host); }
    host.step(1 / 60, a.update(host), b.update(host));
    if (k % 3 === 0) {
      const json = JSON.stringify(snapshot(host));
      maxBytes = Math.max(maxBytes, json.length);
      assert.equal(applySnapshot(mirror, JSON.parse(json)), true);
      interpolate(mirror, 1);
      assert.equal(mirror.zcount, host.zcount); assert.equal(mirror.bcount, host.bcount); assert.equal(mirror.ccount, host.ccount);
      assert.equal(mirror.walls.length, host.walls.length); assert.equal(mirror.ps.length, 2);
      assert.equal(mirror.wave, host.wave); assert.equal(mirror.phase, host.phase); assert.equal(mirror.remaining, host.remaining);
      assert.equal(mirror.alive, host.alive);
      for (let i = 0; i < host.zcount; i++) {
        const z = host.zombies[i], mz = mirror.zombies[i];
        assert.equal(mz.id, z.id); assert.equal(mz.type, z.type); assert.equal(mz.state, z.state);
        assert.ok(Math.abs(mz.x - z.x) < 0.02 && Math.abs(mz.z - z.z) < 0.02, '僵尸位置不一致');
      }
      for (let i = 0; i < 2; i++) {
        const q = host.ps[i], mq = mirror.ps[i];
        assert.ok(Math.abs(mq.x - q.x) < 0.02 && Math.abs(mq.z - q.z) < 0.02, '玩家位置不一致');
        assert.equal(mq.hp, Math.round(q.hp * 100) / 100); assert.equal(mq.ammo[0], Infinity); assert.equal(mq.weapon, q.weapon);
      }
      snaps++;
    }
    host.events.length = 0;
  }
  check(mirror, '镜像');
  assert.equal(applySnapshot(mirror, null), false); assert.equal(applySnapshot(mirror, { v: 2 }), false);
  assert.ok(snaps > 100);
  return `${snaps} 个快照，单个最大 ${(maxBytes / 1024).toFixed(1)} KB`;
});

test('合作模式：倒下的队友不再是追击目标；掉线后不沿用旧流场；对象池复用清空目标', () => {
  const g = new Game({ seed: 7, coop: true }), p1 = g.player, p2 = g.p2;
  g.phase = 'wave'; g.wave = 1; g.queue = []; g.qi = 0; g.spawnT = 1e9;
  // 先生成一只、标成追二号，杀死并回收，再用同一个池对象生成新僵尸：新僵尸不能继承 tgt
  const old = g.spawnZombie(0, p1.x + 6, p1.z); old.tgt = 1;
  g.killZombie(old); old.t = 99; g.cleanup();
  const z = g.spawnZombie(0, p2.x, p2.z);
  assert.equal(z.tgt, 0, '对象池复用后应重置 tgt');
  p2.x = p1.x + 20; p2.z = p1.z;
  g.damagePlayer(p2, 999, 0, 0, false);
  assert.equal(p2.dead, true); assert.notEqual(g.phase, 'over');
  z.x = p2.x + 3; z.z = p2.z; z.state = Z.CHASE; z.tgt = 1;
  g.step(1 / 60, makeInput(), makeInput());
  assert.equal(z.tgt, 0, '二号玩家倒下后，僵尸应改追一号玩家');
  // 队友掉线：p2 被移除后，tgt 不能继续指向 flow2
  g.p2 = null; g.ps = [p1]; z.tgt = 1;
  g.step(1 / 60, makeInput(), makeInput());
  assert.equal(z.tgt, 0, 'p2 移除后应回到一号玩家的流场');
});

test('联机快照：被动等级与复活倒计时同步，迟到的旧快照被丢弃', () => {
  const host = new Game({ seed: 9, coop: true }), mirror = new Game({ seed: 1 });
  host.phase = 'intermission'; host.wave = 1; host.player.money = 1000;
  assert.equal(host.buy('passive', 'hp', 0).ok, true);
  let s = JSON.parse(JSON.stringify(snapshot(host)));
  assert.equal(applySnapshot(mirror, s), true);
  assert.equal(mirror.player.passive.hp, host.player.passive.hp);
  assert.equal(mirror.getShop(1).passives.find(x => x.id === 'hp').level, host.getShop(1).passives.find(x => x.id === 'hp').level);
  // 二号玩家倒下：复活倒计时要能同步给客人
  host.phase = 'wave'; host.queue = []; host.qi = 0;
  host.damagePlayer(host.p2, 999, 0, 0, false);
  s = JSON.parse(JSON.stringify(snapshot(host)));
  assert.equal(applySnapshot(mirror, s), true);
  assert.equal(mirror.p2.dead, true); assert.equal(mirror.p2.respawnT, host.p2.respawnT);
  // 无序状态通道可能让旧快照迟到：按游戏时间丢弃
  const stale = { ...s, t: s.t - 0.5 };
  assert.equal(applySnapshot(mirror, stale), false, '迟到的旧快照不应覆盖新状态');
});

test('联机快照：皮肤、武器等级、弹药字段越界时整份拒绝', () => {
  const host = new Game({ seed: 11, coop: true }), mirror = new Game({ seed: 1 });
  const base = JSON.stringify(snapshot(host));
  assert.equal(applySnapshot(mirror, JSON.parse(base)), true);
  const bad = [
    s => { s.pl[0].skin = 999; }, s => { s.pl[0].skin = -1; }, s => { s.pl[1].gun = 99; },
    s => { s.pl[0].level[1] = 99; }, s => { s.pl[0].level[1] = 0; }, s => { s.pl[0].level[1] = 2.5; },
    s => { s.pl[0].owned[1] = 'yes'; }, s => { s.pl[0].ammo[1] = -5; }, s => { s.pl[0].ammo[1] = 1.5; },
  ];
  for (const mut of bad) {
    const s = JSON.parse(base); mut(s);
    assert.equal(applySnapshot(mirror, s), false, '越界字段应拒绝整份快照');
  }
  // 合法的皮肤 / 枪皮肤下标应被接受并写入镜像
  const ok = JSON.parse(base); ok.pl[0].skin = 5; ok.pl[0].gun = 3; ok.pl[1].skin = 2;
  assert.equal(applySnapshot(mirror, ok), true);
  assert.equal(mirror.player.skin, 5); assert.equal(mirror.player.gun, 3); assert.equal(mirror.p2.skin, 2);
});

test('联机输入：限幅与畸形数据校验，超大坐标不会产生 NaN 子弹', () => {
  const guest = makeInput();
  const huge = [0, 0, 0, 1, 1, 1e308, 1e308, 1e308, 1e308, 1e308, 1e308, -1, 0];
  assert.equal(applyGuestInput(guest, huge), true);
  assert.ok(guest.ax <= 82 && guest.ay <= 12 && guest.az <= 82, '瞄准起点应被限制在地图附近');
  assert.ok(Math.abs(Math.hypot(guest.adx, guest.ady, guest.adz) - 1) < 1e-9, '方向应被归一化');
  assert.equal(applyGuestInput(guest, [0, 0, 0, 1, 0]), false, '长度不足应拒绝');
  assert.equal(applyGuestInput(guest, [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, -1, 0]), false, '零方向应拒绝');
  assert.equal(applyGuestInput(guest, [0, 0, 0, 1, 0, NaN, 0, 0, 0, 0, 1, -1, 0]), false, 'NaN 应拒绝');
  // 经过人口校验后，同样的输入不能再把房主模拟污染成 NaN 子弹
  const g = new Game({ seed: 11, coop: true }), inp = makeInput();
  applyGuestInput(inp, huge);
  g.step(1 / 60, makeInput(), inp);
  for (let i = 0; i < g.bcount; i++) {
    const b = g.bullets[i];
    assert.ok(Number.isFinite(b.x + b.y + b.z + b.vx + b.vy + b.vz), '不应生成 NaN 子弹');
  }
  check(g, '校验后的客人输入');
});

test('磁轨炮也能引爆油桶', () => {
  const g = new Game({ seed: 13 }), p = g.player, inp = makeInput();
  g.phase = 'wave'; g.wave = 1; g.queue = [0]; g.qi = 0; g.spawnT = 1e9;
  const barrel = WEAPONS.findIndex(w => w.id === 'barrel'), rail = WEAPONS.findIndex(w => w.id === 'railgun');
  p.owned[barrel] = true; p.owned[rail] = true; g.refreshStats(p);
  p.ammo[barrel] = 5; p.ammo[rail] = 5;
  p.weapon = barrel; p.cool = 0;
  aimAt(inp, p, p.x, 1.0, p.z + 1.4);
  inp.fire = true; inp.firePressed = true; g.step(1 / 60, inp);
  assert.equal(g.pcount, 1, '油桶没有放下去');
  const pr = g.props[0];
  p.weapon = rail; p.cool = 0; p.fireBuf = 0;
  inp.fire = false; inp.firePressed = false;
  aimAt(inp, p, pr.x, 0.8, pr.z);
  inp.fire = true; inp.firePressed = true; g.step(1 / 60, inp);
  assert.ok(pr.hp < 15 || pr.fuse >= 0, '磁轨炮没有引爆油桶');
  check(g, '磁轨炮打油桶');
});

test('状态清理：倒地不能购物、IDLE 不改变朝向、复活后没有残留的射击缓冲', () => {
  const g = new Game({ seed: 17, coop: true }), p2 = g.p2;
  g.phase = 'intermission'; g.wave = 1; g.phaseT = 1e9; g.player.money = 5000;
  g.damagePlayer(p2, 999, 0, 0, false);
  const before = g.player.money;
  const r = g.buy('weapon', 1, 1);
  assert.equal(r.ok, false, '倒地的玩家不应能购买');
  assert.equal(p2.owned[1], false); assert.equal(g.player.money, before);
  // IDLE：没有输入时不能用默认的 (0,1) 方向把 yaw 重置成正南
  const g2 = new Game({ seed: 19, coop: true });
  g2.phaseT = 1e9; g2.p2.yaw = 2;
  g2.step(1 / 60, makeInput());
  assert.ok(Math.abs(g2.p2.yaw - 2) < 1e-9, `IDLE 不应改变朝向，实际 ${g2.p2.yaw}`);
  // 复活时清除 fireBuf，不应自动打出一枪
  const g3 = new Game({ seed: 23, coop: true }), q = g3.p2;
  g3.phaseT = 1e9; q.dead = true; q.respawnT = 5; q.fireBuf = 0.1;
  g3.revive(q);
  assert.equal(q.fireBuf, 0);
  g3.step(1 / 60, makeInput(), makeInput());
  assert.equal(g3.bcount, 0, '复活后不应自动开火');
});

test('难度字段拒绝原型链键，损坏存档不会把模拟数值变成 NaN', () => {
  const g = new Game({ seed: 1, difficulty: 'constructor' });
  assert.equal(g.difficulty, 1); assert.equal(g.diff.dmg, 1);
  const g2 = new Game({ seed: 1, save: { v: 1, difficulty: 'constructor', wave: 1, money: 10 } });
  assert.equal(g2.difficulty, 1); assert.equal(g2.diff.dmg, 1);
  g2.player.hp = 100;
  g2.damagePlayer(g2.player, 10, 0, 0, false);
  assert.ok(Number.isFinite(g2.player.hp), '伤害不应变成 NaN');
});

console.log(`\n${passed} 通过，${failed} 失败`);
process.exit(failed ? 1 : 0);

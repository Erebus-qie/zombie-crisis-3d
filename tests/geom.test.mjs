// 几何体小工具的测试：圆润盒子的顶点/三角形数量、朝向（必须全部朝外，否则会被背面剔除而看不见）、
// 封闭性（每条边正反各走一次）、包围盒。
// 运行：node tests/geom.test.mjs
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { BoxBuilder } from '../src/render/geom.js';

let failed = 0, passed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log(`✔ ${name}`); }
  catch (e) { failed++; console.log(`✘ ${name}\n    ${String(e.stack || e).split('\n').slice(0, 6).join('\n    ')}`); }
}

const col = new THREE.Color(0x336699);

function analyse(geo, cx, cy, cz) {
  const P = geo.attributes.position.array, I = geo.index.array;
  const v = i => new THREE.Vector3(P[i * 3] - cx, P[i * 3 + 1] - cy, P[i * 3 + 2] - cz);
  let outward = 0, inward = 0, degenerate = 0;
  const edges = new Map();
  for (let t = 0; t < I.length; t += 3) {
    const i = I[t], j = I[t + 1], k = I[t + 2];
    const a = v(i), n = v(j).sub(a).cross(v(k).sub(a));
    if (n.length() < 1e-9) { degenerate++; continue; }
    if (n.dot(a.add(v(j)).add(v(k))) > 0) outward++; else inward++;
    for (const [p, q] of [[i, j], [j, k], [k, i]]) {
      const key = p < q ? `${p}_${q}` : `${q}_${p}`;
      edges.set(key, (edges.get(key) || 0) + (p < q ? 1 : -1));
    }
  }
  geo.computeBoundingBox();
  return { verts: P.length / 3, tris: I.length / 3, outward, inward, degenerate, edges, box: geo.boundingBox };
}
const closed = edges => [...edges.values()].every(s => s === 0);

test('直角盒子：24 个顶点、12 个三角形，全部朝外', () => {
  const g = new BoxBuilder(0).box(1, 2, 3, 0.5, 0.62, 0.28, col).build();
  const a = analyse(g, 1, 2, 3);
  assert.equal(a.verts, 24); assert.equal(a.tris, 12);
  assert.equal(a.inward, 0); assert.equal(a.outward, 12);
  assert.ok(Math.abs(a.box.min.x - 0.75) < 1e-6 && Math.abs(a.box.max.x - 1.25) < 1e-6);
  assert.ok(Math.abs(a.box.min.y - 1.69) < 1e-6 && Math.abs(a.box.max.y - 2.31) < 1e-6);
  assert.ok(Math.abs(a.box.min.z - 2.86) < 1e-6 && Math.abs(a.box.max.z - 3.14) < 1e-6);
});

test('圆润盒子（系数 0.3）：24 个顶点、44 个三角形，全部朝外且封闭', () => {
  const g = new BoxBuilder(0.3).box(1, 2, 3, 0.5, 0.62, 0.28, col).build();
  const a = analyse(g, 1, 2, 3);
  assert.equal(a.verts, 24); assert.equal(a.tris, 44);
  assert.equal(a.degenerate, 0); assert.equal(a.inward, 0); assert.equal(a.outward, 44);
  assert.ok(closed(a.edges), '存在没有配对的边（网格不封闭或朝向不一致）');
  // 平面还在，所以外接包围盒与原盒子相同
  assert.ok(Math.abs(a.box.min.x - 0.75) < 1e-6 && Math.abs(a.box.max.x - 1.25) < 1e-6);
  assert.ok(Math.abs(a.box.min.z - 2.86) < 1e-6 && Math.abs(a.box.max.z - 3.14) < 1e-6);
  // 法线为单位向量，颜色与 uv 数量对得上
  const N = g.attributes.normal.array, C = g.attributes.color.array;
  for (let i = 0; i < 24; i++) {
    assert.ok(Math.abs(Math.hypot(N[i * 3], N[i * 3 + 1], N[i * 3 + 2]) - 1) < 1e-6);
    assert.ok(Math.abs(C[i * 3] - col.r) < 1e-6 && Math.abs(C[i * 3 + 1] - col.g) < 1e-6 && Math.abs(C[i * 3 + 2] - col.b) < 1e-6);
  }
  assert.equal(g.attributes.uv.count, 24);
  // 顶点在盒子表面附近：到中心的"切比雪夫距离"不超过半边长
  const P = g.attributes.position.array;
  for (let i = 0; i < 24; i++) {
    const dx = Math.abs(P[i * 3] - 1) / 0.25, dy = Math.abs(P[i * 3 + 1] - 2) / 0.31, dz = Math.abs(P[i * 3 + 2] - 3) / 0.14;
    assert.ok(Math.max(dx, dy, dz) <= 1 + 1e-6);
  }
});

test('圆润盒子（系数 0.5，最薄方向完全倒圆）：没有朝内的三角形，包围盒不变', () => {
  const g = new BoxBuilder(0.5).box(0, 0, 0, 0.17, 0.62, 0.17, col).build();
  const a = analyse(g, 0, 0, 0);
  assert.equal(a.verts, 24); assert.equal(a.tris, 44);
  assert.equal(a.inward, 0);
  assert.ok(a.outward > 0);
  assert.ok(Math.abs(a.box.max.y - 0.31) < 1e-6 && Math.abs(a.box.max.x - 0.085) < 1e-6);
});

test('圆角系数过大时按最短边的一半封顶，不会出现 NaN', () => {
  const g = new BoxBuilder(9).box(0, 0, 0, 0.2, 0.04, 0.3, col).build();
  const P = g.attributes.position.array;
  assert.ok(P.every(Number.isFinite));
  assert.equal(analyse(g, 0, 0, 0).inward, 0);
});

test('同一个 builder 里方块与圆润盒子混用；带 uvScale 时生成 uv', () => {
  const b = new BoxBuilder(0.3).box(0, 0, 0, 1, 1, 1, col, 0.5);
  b.round = 0;                                   // 之后添加的盒子是直角盒子
  const g = b.box(2, 0, 0, 1, 1, 1, col).build();
  assert.equal(g.attributes.position.count, 48);
  assert.equal(g.index.count, 44 * 3 + 12 * 3);
  const uv = g.attributes.uv.array;
  assert.ok(uv.some(v => v !== 0));
  // 朝向要按各自的中心判断：前 44 个三角形属于第一个盒子（中心 0,0,0），后 12 个属于第二个（中心 2,0,0）
  const P = g.attributes.position.array, I = g.index.array;
  for (let t = 0; t < I.length; t += 3) {
    const cx = t < 44 * 3 ? 0 : 2;
    const a = new THREE.Vector3(P[I[t] * 3] - cx, P[I[t] * 3 + 1], P[I[t] * 3 + 2]);
    const n = new THREE.Vector3(P[I[t + 1] * 3] - cx, P[I[t + 1] * 3 + 1], P[I[t + 1] * 3 + 2]).sub(a)
      .cross(new THREE.Vector3(P[I[t + 2] * 3] - cx, P[I[t + 2] * 3 + 1], P[I[t + 2] * 3 + 2]).sub(a));
    assert.ok(n.dot(a) > 0, `第 ${t / 3} 个三角形朝内`);
  }
});

console.log(`\n${passed} 通过，${failed} 失败`);
process.exit(failed ? 1 : 0);

// 纯视觉特效：粒子、血迹贴花、爆炸闪光、磁轨炮光束。全部走对象池，运行时零分配。
import * as THREE from 'three';
import { LIMITS } from '../config.js';
import { instanced, writeYaw } from './geom.js';

const MAXP = LIMITS.particles;
const MAXD = LIMITS.decals;

export class Fx {
  constructor(scene) {
    this.scene = scene;
    this.budget = 1;                      // 画质档位决定的粒子预算比例
    this.flashK = 1;                      // 闪烁强度（防眩晕设置会调低）
    this.cx = 0; this.cy = 0; this.cz = 0; // 相机位置：贴脸的粒子不画

    // ---- 粒子（SoA 类型数组）----
    this.px = new Float32Array(MAXP); this.py = new Float32Array(MAXP); this.pz = new Float32Array(MAXP);
    this.vx = new Float32Array(MAXP); this.vy = new Float32Array(MAXP); this.vz = new Float32Array(MAXP);
    this.life = new Float32Array(MAXP); this.max = new Float32Array(MAXP); this.size = new Float32Array(MAXP);
    this.grav = new Float32Array(MAXP); this.drag = new Float32Array(MAXP);
    this.cr = new Float32Array(MAXP); this.cg = new Float32Array(MAXP); this.cb = new Float32Array(MAXP);
    this.head = 0; this.alive = 0;
    this.pMesh = instanced(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0xffffff }), MAXP);
    scene.add(this.pMesh);

    // ---- 地面血迹（环形缓冲，旧的被新的覆盖）----
    const dg = new THREE.CircleGeometry(1, 9);
    dg.rotateX(-Math.PI / 2);
    this.dMesh = instanced(dg, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8, depthWrite: false }), MAXD);
    this.dMesh.renderOrder = 1;
    this.dCount = 0; this.dHead = 0;
    scene.add(this.dMesh);

    // ---- 爆炸闪光球 ----
    this.flashes = [];
    const fg = new THREE.IcosahedronGeometry(1, 1);
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(fg, new THREE.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
      m.visible = false; m.frustumCulled = false;
      scene.add(m);
      this.flashes.push({ m, t: 1, r: 1 });
    }
    this.flashI = 0;

    // ---- 磁轨炮光束 ----
    this.beams = [];
    const bg = new THREE.BoxGeometry(1, 1, 1);
    for (let i = 0; i < 4; i++) {
      const m = new THREE.Mesh(bg, new THREE.MeshBasicMaterial({ color: 0x8fe9ff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
      m.visible = false; m.frustumCulled = false;
      scene.add(m);
      this.beams.push({ m, t: 1 });
    }
    this.beamI = 0;
    this._v = new THREE.Vector3(); this._v2 = new THREE.Vector3();
  }

  particle(x, y, z, vx, vy, vz, life, size, r, g, b, grav, drag) {
    const i = this.head;
    this.head = (this.head + 1) % MAXP;
    this.px[i] = x; this.py[i] = y; this.pz[i] = z; this.vx[i] = vx; this.vy[i] = vy; this.vz[i] = vz;
    this.life[i] = life; this.max[i] = life; this.size[i] = size; this.grav[i] = grav; this.drag[i] = drag;
    this.cr[i] = r; this.cg[i] = g; this.cb[i] = b;
  }

  // n 个粒子，方向 (dx,dz) 为零时向四周散开
  burst(n, x, y, z, dx, dz, speed, up, life, size, r, g, b, grav, drag, spread = 1) {
    n = Math.max(1, Math.round(n * this.budget));
    for (let k = 0; k < n; k++) {
      const a = Math.random() * Math.PI * 2, s = speed * (0.35 + Math.random() * 0.65);
      const ox = Math.cos(a) * spread, oz = Math.sin(a) * spread;
      const vx = dx * speed * 0.6 + ox * s, vz = dz * speed * 0.6 + oz * s;
      this.particle(x, y, z, vx, up * (0.4 + Math.random() * 0.8), vz, life * (0.6 + Math.random() * 0.6), size * (0.6 + Math.random() * 0.7), r, g, b, grav, drag);
    }
  }

  blood(x, y, z, dx, dz, kill, boss) {
    const c = boss ? 0.5 : 0.22;
    this.burst(kill ? 10 : 4, x, y, z, dx, dz, kill ? 4.5 : 3, 2.2, 0.55, 0.09, c, 0.02, 0.02, 12, 1.5);
  }
  bloodPool(x, z, r) {
    this.burst(6, x, 0.15, z, 0, 0, 2.5, 3, 0.7, 0.12, 0.2, 0.02, 0.02, 12, 1.5);
    const n = 2 + ((Math.random() * 2) | 0);
    for (let i = 0; i < n; i++) {
      this.decal(x + (Math.random() - 0.5) * r * 2.6, z + (Math.random() - 0.5) * r * 2.6, r * (0.5 + Math.random() * 0.7), 0.05 + Math.random() * 0.04);
    }
  }
  decal(x, z, size, shade) {
    const i = this.dHead;
    this.dHead = (this.dHead + 1) % MAXD;
    if (this.dCount < MAXD) this.dCount++;
    const a = this.dMesh.instanceMatrix.array, o = i * 16;
    writeYaw(a, o, x, 0.025 + (i % 7) * 0.0015, z, Math.random() * 6.28, size, 1, size * (0.7 + Math.random() * 0.6));
    const c = this.dMesh.instanceColor.array, q = i * 3;
    c[q] = shade; c[q + 1] = 0.012; c[q + 2] = 0.012;
    this.dMesh.count = this.dCount;
    this.dMesh.instanceMatrix.needsUpdate = true;
    this.dMesh.instanceColor.needsUpdate = true;
  }
  sparks(x, y, z) {
    this.burst(5, x, y, z, 0, 0, 5, 2.5, 0.22, 0.05, 1.0, 0.85, 0.4, 9, 1, 1);
    this.particle(x, y, z, 0, 0.5, 0, 0.25, 0.22, 0.35, 0.35, 0.35, -1, 2);
  }
  explosion(x, y, z, r) {
    const n = 26 + r * 5;
    this.burst(n, x, y, z, 0, 0, r * 2.6, r * 1.6, 0.45, 0.34, 1.0, 0.55, 0.12, 2, 2.2);
    this.burst(n * 0.5, x, y + 0.2, z, 0, 0, r * 1.4, r * 1.8, 0.9, 0.5, 0.22, 0.2, 0.2, -1.5, 1.6);
    this.burst(n * 0.6, x, y, z, 0, 0, r * 4, r * 3, 0.5, 0.1, 1.0, 0.9, 0.5, 14, 0.6);
    const f = this.flashes[this.flashI];
    this.flashI = (this.flashI + 1) % this.flashes.length;
    f.t = 0; f.r = r; f.m.position.set(x, y + 0.3, z); f.m.visible = true;
    this.decal(x, z, r * 0.75, 0.05);
  }
  fireImpact(x, z) {
    this.burst(12, x, 0.4, z, 0, 0, 3.5, 3.5, 0.4, 0.26, 1.0, 0.45, 0.1, 3, 2);
  }
  trail(x, y, z, r, g, b, size) {
    this.particle(x + (Math.random() - 0.5) * 0.1, y + (Math.random() - 0.5) * 0.1, z + (Math.random() - 0.5) * 0.1, 0, 0.3, 0, 0.35, size, r, g, b, -1, 1);
  }
  debris(x, z, r, g, b) {
    this.burst(14, x, 1.1, z, 0, 0, 4.5, 4, 0.7, 0.2, r, g, b, 14, 0.8);
  }
  beam(x, y, z, ex, ey, ez) {
    const b = this.beams[this.beamI];
    this.beamI = (this.beamI + 1) % this.beams.length;
    const len = Math.hypot(ex - x, ey - y, ez - z);
    b.m.position.set((x + ex) / 2, (y + ey) / 2, (z + ez) / 2);
    b.m.scale.set(0.09, 0.09, len);
    this._v.set(ex, ey, ez);
    b.m.lookAt(this._v);
    b.t = 0; b.m.visible = true;
  }

  setCam(p) { this.cx = p.x; this.cy = p.y; this.cz = p.z; }

  update(dt) {
    // 粒子
    const a = this.pMesh.instanceMatrix.array, c = this.pMesh.instanceColor.array;
    let n = 0;
    for (let i = 0; i < MAXP; i++) {
      if (this.life[i] <= 0) continue;
      this.life[i] -= dt;
      if (this.life[i] <= 0) continue;
      const d = Math.max(0, 1 - this.drag[i] * dt);
      this.vx[i] *= d; this.vz[i] *= d; this.vy[i] = this.vy[i] * d - this.grav[i] * dt;
      this.px[i] += this.vx[i] * dt; this.py[i] += this.vy[i] * dt; this.pz[i] += this.vz[i] * dt;
      if (this.py[i] < 0.04) { this.py[i] = 0.04; this.vy[i] *= -0.3; this.vx[i] *= 0.55; this.vz[i] *= 0.55; }
      const ex = this.px[i] - this.cx, ey = this.py[i] - this.cy, ez = this.pz[i] - this.cz;
      if (ex * ex + ey * ey + ez * ez < 2.2) continue;      // 离相机 1.5 米内的粒子不画，否则会糊满屏幕（第一人称尤其明显）
      const k = this.life[i] / this.max[i], s = this.size[i] * (k < 0.5 ? k * 2 : 1);
      const o = n * 16;
      a[o] = s; a[o + 1] = 0; a[o + 2] = 0; a[o + 3] = 0;
      a[o + 4] = 0; a[o + 5] = s; a[o + 6] = 0; a[o + 7] = 0;
      a[o + 8] = 0; a[o + 9] = 0; a[o + 10] = s; a[o + 11] = 0;
      a[o + 12] = this.px[i]; a[o + 13] = this.py[i]; a[o + 14] = this.pz[i]; a[o + 15] = 1;
      c[n * 3] = this.cr[i]; c[n * 3 + 1] = this.cg[i]; c[n * 3 + 2] = this.cb[i];
      n++;
    }
    this.alive = n;
    this.pMesh.count = n;
    this.pMesh.instanceMatrix.needsUpdate = true;
    this.pMesh.instanceColor.needsUpdate = true;

    for (const f of this.flashes) {
      if (!f.m.visible) continue;
      f.t += dt / 0.24;
      if (f.t >= 1) { f.m.visible = false; continue; }
      const s = f.r * (0.35 + 0.75 * f.t);
      f.m.scale.set(s, s, s);
      f.m.material.opacity = 0.85 * (1 - f.t) * this.flashK;
    }
    for (const b of this.beams) {
      if (!b.m.visible) continue;
      b.t += dt / 0.28;
      if (b.t >= 1) { b.m.visible = false; continue; }
      const w = 0.1 * (1 - b.t) + 0.01;
      b.m.scale.x = w; b.m.scale.y = w;
      b.m.material.opacity = 0.95 * (1 - b.t);
    }
  }

  clear() {
    this.life.fill(0);
    this.dCount = 0; this.dHead = 0; this.dMesh.count = 0;
    for (const f of this.flashes) f.m.visible = false;
    for (const b of this.beams) b.m.visible = false;
  }
}

// 几何体小工具：把很多带颜色的盒子合并成一个 BufferGeometry（一次绘制调用）。
import * as THREE from 'three';

export class BoxBuilder {
  // round：圆角系数。0 = 直角盒子；越大棱角越圆（0.3 左右是"圆角盒子"，0.5 时最薄的方向完全倒圆）。
  constructor(round = 0) {
    this.pos = []; this.nor = []; this.col = []; this.uv = []; this.idx = [];
    this.round = round;
  }

  // 轴对齐盒子：中心 (cx,cy,cz)，尺寸 (w,h,d)，颜色为 THREE.Color（线性空间）
  box(cx, cy, cz, w, h, d, col, uvScale = 0) {
    const r = Math.min(this.round * Math.min(w, h, d), w / 2, h / 2, d / 2);
    if (r > 1e-4) return this.rbox(cx, cy, cz, w, h, d, r, col, uvScale);
    const x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - h / 2, y1 = cy + h / 2, z0 = cz - d / 2, z1 = cz + d / 2;
    const faces = [
      [[1, 0, 0], [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]],
      [[-1, 0, 0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]],
      [[0, 1, 0], [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]],
      [[0, -1, 0], [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]],
      [[0, 0, 1], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]],
      [[0, 0, -1], [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]],
    ];
    for (const [n, a, b, c, e] of faces) {
      const base = this.pos.length / 3;
      for (const v of [a, b, c, e]) {
        this.pos.push(v[0], v[1], v[2]);
        this.nor.push(n[0], n[1], n[2]);
        this.col.push(col.r, col.g, col.b);
        if (uvScale > 0) {
          if (n[1] !== 0) this.uv.push(v[0] * uvScale, v[2] * uvScale);
          else if (n[0] !== 0) this.uv.push(v[2] * uvScale, v[1] * uvScale);
          else this.uv.push(v[0] * uvScale, v[1] * uvScale);
        } else this.uv.push(0, 0);
      }
      this.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
    return this;
  }

  // 倒角 + 平滑法线的盒子：棱和角用窄面过渡，法线在过渡面上插值，看起来是圆的。
  // 24 个顶点、44 个三角形（直角盒子是 24 个顶点、12 个三角形），比细分球便宜得多。
  rbox(cx, cy, cz, w, h, d, r, col, uvScale) {
    const H = [w / 2, h / 2, d / 2];
    // fv[(轴 * 2 + 正负面) * 4 + (另两轴的符号位)] = 该面 4 个角点之一的顶点下标
    const fv = [];
    for (let a = 0; a < 3; a++) for (const s of [-1, 1]) {
      const b = (a + 1) % 3, c = (a + 2) % 3;
      for (const sb of [-1, 1]) for (const sc of [-1, 1]) {
        const p = [0, 0, 0], n = [0, 0, 0];
        p[a] = s * H[a]; p[b] = sb * (H[b] - r); p[c] = sc * (H[c] - r); n[a] = s;
        const x = cx + p[0], y = cy + p[1], z = cz + p[2];
        fv[(a * 2 + (s > 0 ? 1 : 0)) * 4 + (sb > 0 ? 1 : 0) + (sc > 0 ? 2 : 0)] = this.pos.length / 3;
        this.pos.push(x, y, z);
        this.nor.push(n[0], n[1], n[2]);
        this.col.push(col.r, col.g, col.b);
        if (uvScale > 0) {
          if (a === 1) this.uv.push(x * uvScale, z * uvScale);
          else if (a === 0) this.uv.push(z * uvScale, y * uvScale);
          else this.uv.push(x * uvScale, y * uvScale);
        } else this.uv.push(0, 0);
      }
    }
    const V = (a, s, sg) => fv[(a * 2 + (s > 0 ? 1 : 0)) * 4 + (sg[(a + 1) % 3] > 0 ? 1 : 0) + (sg[(a + 2) % 3] > 0 ? 2 : 0)];
    const P = this.pos;
    // 三角形一律朝外：几何法线与"重心 - 中心"同向，否则交换两个顶点
    const tri = (i, j, k) => {
      const ax = P[i * 3] - cx, ay = P[i * 3 + 1] - cy, az = P[i * 3 + 2] - cz;
      const ux = P[j * 3] - P[i * 3], uy = P[j * 3 + 1] - P[i * 3 + 1], uz = P[j * 3 + 2] - P[i * 3 + 2];
      const vx = P[k * 3] - P[i * 3], vy = P[k * 3 + 1] - P[i * 3 + 1], vz = P[k * 3 + 2] - P[i * 3 + 2];
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const mx = ax + (ux + vx) / 3, my = ay + (uy + vy) / 3, mz = az + (uz + vz) / 3;
      if (nx * mx + ny * my + nz * mz >= 0) this.idx.push(i, j, k); else this.idx.push(i, k, j);
    };
    const quad = (i, j, k, l) => { tri(i, j, k); tri(i, k, l); };
    // 6 个面
    for (let a = 0; a < 3; a++) for (const s of [-1, 1]) {
      const b = (a + 1) % 3, c = (a + 2) % 3, sg = [0, 0, 0];
      sg[a] = s;
      sg[b] = -1; sg[c] = -1; const v00 = V(a, s, sg);
      sg[b] = 1; const v10 = V(a, s, sg);
      sg[c] = 1; const v11 = V(a, s, sg);
      sg[b] = -1; const v01 = V(a, s, sg);
      quad(v00, v10, v11, v01);
    }
    // 12 条棱
    for (let a = 0; a < 3; a++) for (let b = a + 1; b < 3; b++) {
      const c = 3 - a - b;
      for (const sa of [-1, 1]) for (const sb of [-1, 1]) {
        const sg = [0, 0, 0];
        sg[a] = sa; sg[b] = sb;
        sg[c] = -1; const a1 = V(a, sa, sg), b1 = V(b, sb, sg);
        sg[c] = 1; const a2 = V(a, sa, sg), b2 = V(b, sb, sg);
        quad(a1, a2, b2, b1);
      }
    }
    // 8 个角
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) {
      const sg = [sx, sy, sz];
      tri(V(0, sx, sg), V(1, sy, sg), V(2, sz, sg));
    }
    return this;
  }

  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setIndex(this.idx);
    g.computeBoundingSphere();
    return g;
  }
}

// 创建一个实例化网格：动态矩阵 + 每实例颜色，关闭视锥剔除（实例遍布全场）
export function instanced(geo, mat, cap, { shadow = false, colors = true } = {}) {
  const m = new THREE.InstancedMesh(geo, mat, cap);
  m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  if (colors) {
    m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3).fill(1), 3);
    m.instanceColor.setUsage(THREE.DynamicDrawUsage);
  }
  m.frustumCulled = false;
  m.castShadow = shadow;
  m.count = 0;
  return m;
}

// 写实例矩阵：M = T(x,y,z) · Ry(yaw) · Rx(tilt+ang) · S(sxz,sy,sxz)
// 其中部件的枢轴 (px,py,pz) 先按缩放、再随 tilt 旋转，然后随 yaw 转到世界方向。
// 僵尸模型只用绕 Y 的朝向和绕 X 的摆动，直接手写矩阵比 Matrix4 相乘快得多，且零分配。
export function writePart(arr, o, x, y, z, yaw, tilt, ang, sxz, sy, px, py, pz) {
  const ct = Math.cos(tilt), st = Math.sin(tilt);
  const lx = px * sxz, ly = py * sy, lz = pz * sxz;
  const qx = lx, qy = ct * ly - st * lz, qz = st * ly + ct * lz;
  const cy = Math.cos(yaw), syw = Math.sin(yaw);
  const th = tilt + ang, cx = Math.cos(th), sx = Math.sin(th);
  arr[o] = cy * sxz; arr[o + 1] = 0; arr[o + 2] = -syw * sxz; arr[o + 3] = 0;
  arr[o + 4] = syw * sx * sy; arr[o + 5] = cx * sy; arr[o + 6] = cy * sx * sy; arr[o + 7] = 0;
  arr[o + 8] = syw * cx * sxz; arr[o + 9] = -sx * sxz; arr[o + 10] = cy * cx * sxz; arr[o + 11] = 0;
  arr[o + 12] = x + cy * qx + syw * qz; arr[o + 13] = y + qy; arr[o + 14] = z - syw * qx + cy * qz; arr[o + 15] = 1;
}

// 写实例矩阵：平移 + 绕 Y 旋转 + 缩放
export function writeYaw(arr, o, x, y, z, yaw, sx, sy, sz) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  arr[o] = c * sx; arr[o + 1] = 0; arr[o + 2] = -s * sx; arr[o + 3] = 0;
  arr[o + 4] = 0; arr[o + 5] = sy; arr[o + 6] = 0; arr[o + 7] = 0;
  arr[o + 8] = s * sz; arr[o + 9] = 0; arr[o + 10] = c * sz; arr[o + 11] = 0;
  arr[o + 12] = x; arr[o + 13] = y; arr[o + 14] = z; arr[o + 15] = 1;
}

// 写实例矩阵：沿方向 (dx,dy,dz) 拉伸的细长盒子（子弹、拖尾用）
export function writeBeam(arr, o, x, y, z, dx, dy, dz, len, thick) {
  // z 轴 = 方向；x 轴 = up × dir；y 轴 = dir × x
  let xx = dz, xz = -dx;
  let xl = Math.hypot(xx, xz);
  if (xl < 1e-5) { xx = 1; xz = 0; xl = 1; }
  xx /= xl; xz /= xl;
  const yx = dy * xz, yy = dz * xx - dx * xz, yz = -dy * xx;
  arr[o] = xx * thick; arr[o + 1] = 0; arr[o + 2] = xz * thick; arr[o + 3] = 0;
  arr[o + 4] = yx * thick; arr[o + 5] = yy * thick; arr[o + 6] = yz * thick; arr[o + 7] = 0;
  arr[o + 8] = dx * len; arr[o + 9] = dy * len; arr[o + 10] = dz * len; arr[o + 11] = 0;
  arr[o + 12] = x; arr[o + 13] = y; arr[o + 14] = z; arr[o + 15] = 1;
}

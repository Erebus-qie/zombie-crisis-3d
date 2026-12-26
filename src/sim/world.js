// 世界：40×40 网格地图 + 圆与格子的碰撞 + 三维射线检测。
// 纯数据与数学，不依赖任何渲染库。
import {
  CELL, GW, GH, T_FREE, T_BOUND, T_BUILDING, T_CRATE, T_PWALL, H_BOUND, H_CRATE, H_PWALL,
} from '../config.js';

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

export class World {
  constructor() {
    const n = GW * GH;
    this.type = new Uint8Array(n);      // 格子类型
    this.height = new Float32Array(n);  // 格子高度（子弹/视线按高度判断能否越过）
    this.wallId = new Int16Array(n);    // 玩家围墙的 id（0 表示没有）
    this.noBuild = new Uint8Array(n);   // 出怪口附近禁止放墙
    this.gates = [];                    // 出怪口
    this.start = { x: 41, z: 45 };
    this.version = 0;                   // 围墙变化时递增
    // 最近一次射线命中的法线与类型（供调用方读取，避免分配对象）
    this.hitNx = 0; this.hitNy = 0; this.hitNz = 0; this.hitType = 0;
    this.build();
  }

  build() {
    const set = (cx, cz, t, h) => { const i = cz * GW + cx; this.type[i] = t; this.height[i] = h; };
    const rect = (t, x0, z0, x1, z1, h) => {
      for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) set(x, z, t, h);
    };
    // 外墙
    for (let x = 0; x < GW; x++) { set(x, 0, T_BOUND, H_BOUND); set(x, GH - 1, T_BOUND, H_BOUND); }
    for (let z = 0; z < GH; z++) { set(0, z, T_BOUND, H_BOUND); set(GW - 1, z, T_BOUND, H_BOUND); }
    // 建筑（掩体）
    rect(T_BUILDING, 6, 6, 9, 9, 5);
    rect(T_BUILDING, 30, 6, 33, 9, 6);
    rect(T_BUILDING, 6, 30, 9, 33, 6);
    rect(T_BUILDING, 30, 30, 33, 33, 5);
    rect(T_BUILDING, 19, 19, 20, 20, 3.2);   // 中心纪念碑
    rect(T_BUILDING, 14, 13, 16, 13, 4);
    rect(T_BUILDING, 23, 13, 25, 13, 4);
    rect(T_BUILDING, 14, 26, 16, 26, 4);
    rect(T_BUILDING, 23, 26, 25, 26, 4);
    rect(T_BUILDING, 13, 16, 13, 18, 4);
    rect(T_BUILDING, 13, 21, 13, 23, 4);
    rect(T_BUILDING, 26, 16, 26, 18, 4);
    rect(T_BUILDING, 26, 21, 26, 23, 4);
    rect(T_BUILDING, 18, 7, 21, 7, 4);
    rect(T_BUILDING, 18, 32, 21, 32, 4);
    rect(T_BUILDING, 7, 18, 7, 21, 4);
    rect(T_BUILDING, 32, 18, 32, 21, 4);
    // 木箱（矮，可以越过去射击）
    const crates = [
      [11, 11], [12, 11], [11, 12], [27, 11], [28, 11], [28, 12],
      [11, 27], [11, 28], [12, 28], [27, 28], [28, 28], [28, 27],
      [16, 17], [23, 22], [17, 22], [22, 17], [16, 23], [23, 16],
      [4, 15], [35, 24], [15, 4], [24, 35], [3, 25], [36, 14],
    ];
    for (const [x, z] of crates) set(x, z, T_CRATE, H_CRATE);
    // 出怪口（洞穴）：僵尸从这里钻出来
    const gate = (cells, nx, nz) => {
      let sx = 0, sz = 0;
      const list = cells.map(([cx, cz]) => {
        sx += (cx + 0.5) * CELL; sz += (cz + 0.5) * CELL;
        for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
          const x = cx + dx, z = cz + dz;
          if (x >= 0 && z >= 0 && x < GW && z < GH) this.noBuild[z * GW + x] = 1;
        }
        return { x: (cx + 0.5) * CELL, z: (cz + 0.5) * CELL };
      });
      this.gates.push({ x: sx / cells.length, z: sz / cells.length, cells: list, nx, nz });
    };
    gate([[19, 1], [20, 1]], 0, -1);
    gate([[19, 38], [20, 38]], 0, 1);
    gate([[1, 19], [1, 20]], -1, 0);
    gate([[38, 19], [38, 20]], 1, 0);
    gate([[2, 2]], -1, -1);
    gate([[37, 2]], 1, -1);
    gate([[2, 37]], -1, 1);
    gate([[37, 37]], 1, 1);
  }

  idx(cx, cz) { return cz * GW + cx; }
  inBounds(cx, cz) { return cx >= 0 && cz >= 0 && cx < GW && cz < GH; }
  typeAt(cx, cz) { return this.inBounds(cx, cz) ? this.type[cz * GW + cx] : T_BOUND; }
  isSolid(cx, cz) { return this.typeAt(cx, cz) !== T_FREE; }
  solidAt(x, z) {
    const cx = Math.floor(x / CELL), cz = Math.floor(z / CELL);
    return cx < 0 || cz < 0 || cx >= GW || cz >= GH || this.type[cz * GW + cx] !== T_FREE;
  }
  cellOf(x, z) {
    const cx = clamp(Math.floor(x / CELL), 0, GW - 1), cz = clamp(Math.floor(z / CELL), 0, GH - 1);
    return cz * GW + cx;
  }

  canPlaceWall(cx, cz) {
    return this.inBounds(cx, cz) && this.type[cz * GW + cx] === T_FREE && !this.noBuild[cz * GW + cx];
  }
  setWall(cx, cz, id) {
    const i = cz * GW + cx;
    this.type[i] = T_PWALL; this.height[i] = H_PWALL; this.wallId[i] = id; this.version++;
  }
  clearWall(cx, cz) {
    const i = cz * GW + cx;
    this.type[i] = T_FREE; this.height[i] = 0; this.wallId[i] = 0; this.version++;
  }

  // 把圆推出所有实心格。返回碰到的玩家围墙 id（0 表示没碰到）。
  resolveCircle(p, r) {
    let touched = 0;
    for (let iter = 0; iter < 3; iter++) {
      const x0 = Math.max(0, Math.floor((p.x - r) / CELL)), x1 = Math.min(GW - 1, Math.floor((p.x + r) / CELL));
      const z0 = Math.max(0, Math.floor((p.z - r) / CELL)), z1 = Math.min(GH - 1, Math.floor((p.z + r) / CELL));
      for (let cz = z0; cz <= z1; cz++) {
        for (let cx = x0; cx <= x1; cx++) {
          const i = cz * GW + cx, ty = this.type[i];
          if (ty === T_FREE) continue;
          const minx = cx * CELL, maxx = minx + CELL, minz = cz * CELL, maxz = minz + CELL;
          const qx = clamp(p.x, minx, maxx), qz = clamp(p.z, minz, maxz);
          const dx = p.x - qx, dz = p.z - qz, d2 = dx * dx + dz * dz;
          if (d2 >= r * r) continue;
          if (ty === T_PWALL) touched = this.wallId[i];
          if (d2 > 1e-10) {
            const d = Math.sqrt(d2), k = (r - d) / d;
            p.x += dx * k; p.z += dz * k;
          } else {
            // 圆心在格子内部：沿最近的边推出去
            const l = p.x - minx, rr = maxx - p.x, u = p.z - minz, dn = maxz - p.z;
            const m = Math.min(l, rr, u, dn);
            if (m === l) p.x = minx - r; else if (m === rr) p.x = maxx + r; else if (m === u) p.z = minz - r; else p.z = maxz + r;
          }
        }
      }
    }
    if (this.solidAt(p.x, p.z)) {   // 圆心陷在墙体深处：直接挪到最近的可走格中心
      const f = this.nearestFree(p.x, p.z);
      p.x = f.x; p.z = f.z;
    }
    return touched;
  }

  // 三维射线（方向需为单位向量）。返回命中距离，未命中返回 -1。
  // 逐格 DDA，命中时把法线写入 hitNx/hitNy/hitNz。
  raycast(ox, oy, oz, dx, dy, dz, maxDist) {
    let cx = Math.floor(ox / CELL), cz = Math.floor(oz / CELL);
    const stepX = dx > 0 ? 1 : -1, stepZ = dz > 0 ? 1 : -1;
    const adx = Math.abs(dx), adz = Math.abs(dz);
    const tDX = adx > 1e-9 ? CELL / adx : Infinity;
    const tDZ = adz > 1e-9 ? CELL / adz : Infinity;
    let tMX = adx > 1e-9 ? (dx > 0 ? (cx + 1) * CELL - ox : ox - cx * CELL) / adx : Infinity;
    let tMZ = adz > 1e-9 ? (dz > 0 ? (cz + 1) * CELL - oz : oz - cz * CELL) / adz : Infinity;
    let t = 0;
    for (let guard = 0; guard < 256; guard++) {
      if (cx < 0 || cz < 0 || cx >= GW || cz >= GH) return -1;
      const tNext = Math.min(tMX, tMZ, maxDist);
      const i = cz * GW + cx, ty = this.type[i];
      if (ty !== T_FREE) {
        const h = this.height[i];
        const y0 = oy + dy * t;
        if (y0 <= h) {
          if (t >= maxDist) return -1;
          if (tMX < tMZ) { this.hitNx = -stepX; this.hitNy = 0; this.hitNz = 0; }
          else { this.hitNx = 0; this.hitNy = 0; this.hitNz = -stepZ; }
          this.hitType = ty;
          return t;
        }
        if (oy + dy * tNext < h && dy < 0) {
          const tt = (h - oy) / dy;       // 从顶面穿入
          if (tt < maxDist) { this.hitNx = 0; this.hitNy = 1; this.hitNz = 0; this.hitType = ty; return tt; }
          return -1;
        }
      }
      if (tNext >= maxDist) return -1;
      if (tMX < tMZ) { cx += stepX; t = tMX; tMX += tDX; }
      else { cz += stepZ; t = tMZ; tMZ += tDZ; }
    }
    return -1;
  }

  // 僵尸能否"看见"玩家（1.5 米高度上的遮挡物才算）
  losClear(x0, z0, x1, z1) {
    const dx = x1 - x0, dz = z1 - z0, d = Math.hypot(dx, dz);
    if (d < 1e-6) return true;
    return this.raycast(x0, 1.5, z0, dx / d, 0, dz / d, d) < 0;
  }

  // 离 (x,z) 最近的可走格中心（兜底用，防止实体卡进墙里）
  nearestFree(x, z) {
    const cx0 = clamp(Math.floor(x / CELL), 0, GW - 1), cz0 = clamp(Math.floor(z / CELL), 0, GH - 1);
    let best = null, bd = Infinity;
    for (let r = 0; r < GW; r++) {
      for (let cz = cz0 - r; cz <= cz0 + r; cz++) {
        for (let cx = cx0 - r; cx <= cx0 + r; cx++) {
          if (Math.max(Math.abs(cx - cx0), Math.abs(cz - cz0)) !== r) continue;
          if (!this.inBounds(cx, cz) || this.type[cz * GW + cx] !== T_FREE) continue;
          const px = (cx + 0.5) * CELL, pz = (cz + 0.5) * CELL, d = (px - x) ** 2 + (pz - z) ** 2;
          if (d < bd) { bd = d; best = { x: px, z: pz }; }
        }
      }
      if (best && r >= 1) break;
    }
    return best || { x: this.start.x, z: this.start.z };
  }

  // 调试/测试用：打印 ASCII 地图
  ascii() {
    const ch = { [T_FREE]: '.', [T_BOUND]: '#', [T_BUILDING]: 'B', [T_CRATE]: 'c', [T_PWALL]: 'W' };
    const rows = [];
    for (let z = 0; z < GH; z++) {
      let s = '';
      for (let x = 0; x < GW; x++) s += ch[this.type[z * GW + x]] || '?';
      rows.push(s);
    }
    return rows.join('\n');
  }
}

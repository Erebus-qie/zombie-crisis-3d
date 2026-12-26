// 均匀网格空间哈希（计数排序）。每步重建一次，把"查附近的僵尸"从 O(N) 降到 O(1) 量级。
import { CELL, GW, GH } from '../config.js';

export class SpatialGrid {
  constructor(cap) {
    const n = GW * GH;
    this.start = new Int32Array(n + 1);   // 每格在 items 中的起始下标
    this.cur = new Int32Array(n);
    this.items = new Int32Array(cap);     // 实体下标
    this.cells = new Int32Array(cap);
    this.count = 0;
  }

  build(objs, n) {
    const start = this.start, cur = this.cur, items = this.items, cells = this.cells;
    start.fill(0);
    for (let i = 0; i < n; i++) {
      let cx = Math.floor(objs[i].x / CELL), cz = Math.floor(objs[i].z / CELL);
      if (cx < 0) cx = 0; else if (cx >= GW) cx = GW - 1;
      if (cz < 0) cz = 0; else if (cz >= GH) cz = GH - 1;
      const c = cz * GW + cx;
      cells[i] = c;
      start[c + 1]++;
    }
    const total = GW * GH;
    for (let c = 0; c < total; c++) { start[c + 1] += start[c]; cur[c] = start[c]; }
    for (let i = 0; i < n; i++) items[cur[cells[i]]++] = i;
    this.count = n;
  }
}

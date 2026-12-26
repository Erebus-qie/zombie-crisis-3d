// 流场寻路：从玩家所在格出发做一次 Dijkstra，得到每格到玩家的最短路距离和下一格。
// 所有僵尸共用同一张场，所以 N 只僵尸的寻路开销与 N 无关（玩家换格或围墙变化时重算）。
// 同时计算第二张场 distW/nextW：把玩家围墙当作"可以拆掉"的格子（代价很高），
// 僵尸被彻底堵死时沿它走到墙跟前去拆墙，而不是傻站着。
import { GW, GH, T_PWALL } from '../config.js';

export const FLOW_INF = 1e9;
const WALL_COST = 14;   // 拆一面墙折算成多少格路程
const NX = [1, -1, 0, 0, 1, 1, -1, -1];
const NZ = [0, 0, 1, -1, 1, -1, 1, -1];
const COST = [1, 1, 1, 1, Math.SQRT2, Math.SQRT2, Math.SQRT2, Math.SQRT2];

export class FlowField {
  constructor(world) {
    this.world = world;
    const n = GW * GH;
    this.dist = new Float32Array(n);    // 到玩家的路程（格），不可达为 FLOW_INF
    this.next = new Int32Array(n);     // 最短路上的下一格，-1 表示没有
    this.distW = new Float32Array(n);   // 同上，但允许穿过玩家围墙
    this.nextW = new Int32Array(n);
    this.target = -1;                  // 玩家所在格
    this.cap = n * 8 + 16;
    this.hk = new Float32Array(this.cap);
    this.hv = new Int32Array(this.cap);
    this.hn = 0;
  }

  push(k, v) {
    const hk = this.hk, hv = this.hv;
    let i = this.hn++;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (hk[p] <= k) break;
      hk[i] = hk[p]; hv[i] = hv[p]; i = p;
    }
    hk[i] = k; hv[i] = v;
  }
  pop() {
    const hk = this.hk, hv = this.hv;
    const top = hv[0];
    this.popKey = hk[0];
    const n = --this.hn;
    if (n > 0) {
      const k = hk[n], v = hv[n];
      let i = 0;
      for (;;) {
        let c = 2 * i + 1;
        if (c >= n) break;
        if (c + 1 < n && hk[c + 1] < hk[c]) c++;
        if (hk[c] >= k) break;
        hk[i] = hk[c]; hv[i] = hv[c]; i = c;
      }
      hk[i] = k; hv[i] = v;
    }
    return top;
  }

  compute(px, pz) {
    const W = this.world;
    let t = W.cellOf(px, pz);
    if (W.type[t] !== 0) { const f = W.nearestFree(px, pz); t = W.cellOf(f.x, f.z); }
    this.target = t;
    this._run(this.dist, this.next, false);
    this._run(this.distW, this.nextW, true);
  }

  _run(dist, next, throughWalls) {
    const W = this.world, t = this.target;
    dist.fill(FLOW_INF); next.fill(-1);
    this.hn = 0;
    dist[t] = 0;
    this.push(0, t);
    while (this.hn > 0) {
      const u = this.pop(), du = this.popKey;
      if (du > dist[u]) continue;
      const ux = u % GW, uz = (u / GW) | 0;
      for (let k = 0; k < 8; k++) {
        const vx = ux + NX[k], vz = uz + NZ[k];
        if (vx < 0 || vz < 0 || vx >= GW || vz >= GH) continue;
        const v = vz * GW + vx, ty = W.type[v];
        let extra = 0;
        if (ty !== 0) {
          if (!throughWalls || ty !== T_PWALL) continue;
          extra = WALL_COST;
        }
        // 斜走时两个正交邻格都必须空着，否则会卡墙角
        if (k >= 4 && (W.type[uz * GW + vx] !== 0 || W.type[vz * GW + ux] !== 0)) continue;
        const nd = du + COST[k] + extra;
        if (nd < dist[v] && this.hn < this.cap) { dist[v] = nd; next[v] = u; this.push(nd, v); }
      }
    }
  }
}

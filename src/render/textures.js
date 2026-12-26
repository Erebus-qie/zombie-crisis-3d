// 程序生成的像素风贴图（不依赖任何外部图片）。
import * as THREE from 'three';

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function canvasTex(size, draw, repeat = true) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  draw(g, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;           // 放大时线性插值：近看是柔和的色块而不是硬边像素（硬边更容易产生视觉疲劳）
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  return t;
}

function speckle(g, size, r, palette, count) {
  for (let i = 0; i < count; i++) {
    g.fillStyle = palette[Math.floor(r() * palette.length)];
    const s = r() < 0.15 ? 2 : 1;
    g.fillRect(Math.floor(r() * size), Math.floor(r() * size), s, s);
  }
}

export function makeTextures() {
  // 地面：暗色泥土/草地。故意不画格线：规则的高对比线条在移动时会形成强烈的条纹刺激，
  // 容易造成视觉不适并加重眩晕；只用几块低对比度的大色斑提供空间参照。
  const ground = canvasTex(128, (g, n) => {
    const r = rng(11);
    g.fillStyle = '#3b4734'; g.fillRect(0, 0, n, n);
    for (let i = 0; i < 16; i++) {
      const x = r() * n, y = r() * n, rad = 12 + r() * 22, dark = r() < 0.55;
      for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n]) {      // 画 9 份，保证贴图四方连续
        const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, rad);
        gr.addColorStop(0, dark ? 'rgba(20,26,18,0.16)' : 'rgba(110,120,86,0.10)');
        gr.addColorStop(1, dark ? 'rgba(20,26,18,0)' : 'rgba(110,120,86,0)');
        g.fillStyle = gr; g.fillRect(x + ox - rad, y + oy - rad, rad * 2, rad * 2);
      }
    }
    speckle(g, n, r, ['#45533c', '#333e2d', '#4d5039', '#404d38', '#2c3527'], 2600);
  });

  // 砖墙（砖缝与砖面的明暗差调低，避免大面积高对比条纹）
  const brick = canvasTex(64, (g, n) => {
    const r = rng(23);
    g.fillStyle = '#3b322e'; g.fillRect(0, 0, n, n);
    const cols = ['#6b4a3c', '#624335', '#73503f', '#5a3d31', '#684838'];
    for (let row = 0; row < 8; row++) {
      const off = row % 2 ? 8 : 0;
      for (let x = -16; x < n; x += 16) {
        g.fillStyle = cols[Math.floor(r() * cols.length)];
        g.fillRect(x + off + 1, row * 8 + 1, 15, 7);
        if (r() < 0.3) { g.fillStyle = 'rgba(0,0,0,0.12)'; g.fillRect(x + off + 1, row * 8 + 5, 15, 3); }
      }
    }
    speckle(g, n, r, ['rgba(0,0,0,0.2)', 'rgba(255,255,255,0.05)'], 500);
  });

  // 木箱
  const crate = canvasTex(64, (g, n) => {
    const r = rng(37);
    g.fillStyle = '#6a4b2a'; g.fillRect(0, 0, n, n);
    for (let y = 0; y < n; y += 8) {
      g.fillStyle = ['#7a5630', '#6f4e2b', '#80603a'][Math.floor(r() * 3)];
      g.fillRect(0, y, n, 7);
      g.fillStyle = 'rgba(0,0,0,0.3)'; g.fillRect(0, y + 7, n, 1);
    }
    g.fillStyle = '#4d351c';
    g.fillRect(0, 0, n, 5); g.fillRect(0, n - 5, n, 5); g.fillRect(0, 0, 5, n); g.fillRect(n - 5, 0, 5, n);
    g.fillStyle = '#3c2915';
    for (const [x, y] of [[2, 2], [n - 4, 2], [2, n - 4], [n - 4, n - 4]]) g.fillRect(x, y, 2, 2);
    speckle(g, n, r, ['rgba(0,0,0,0.2)', 'rgba(255,230,180,0.07)'], 400);
  });

  // 外墙混凝土
  const concrete = canvasTex(64, (g, n) => {
    const r = rng(41);
    g.fillStyle = '#3a3f47'; g.fillRect(0, 0, n, n);
    speckle(g, n, r, ['#41464f', '#33383f', '#484d56', '#2e3238'], 900);
    g.fillStyle = 'rgba(0,0,0,0.2)';
    g.fillRect(0, 0, n, 1); g.fillRect(0, 32, n, 1); g.fillRect(0, 0, 1, n); g.fillRect(32, 0, 1, n);
    g.fillStyle = 'rgba(0,0,0,0.12)';
    for (let k = 0; k < 6; k++) g.fillRect(Math.floor(r() * n), Math.floor(r() * n), 1, 6 + Math.floor(r() * 10));
  });

  // 玩家围墙：钢板 + 警示条（黄黑条纹的对比度调低：成排的强对比条纹是典型的视觉不适来源）
  const plate = canvasTex(64, (g, n) => {
    const r = rng(53);
    g.fillStyle = '#56606b'; g.fillRect(0, 0, n, n);
    speckle(g, n, r, ['#5f6a76', '#4c5560', '#687380'], 500);
    g.fillStyle = '#39414a';
    g.fillRect(0, 0, n, 2); g.fillRect(0, n - 2, n, 2); g.fillRect(0, 0, 2, n); g.fillRect(n - 2, 0, 2, n);
    for (let x = -64; x < n; x += 12) {
      g.fillStyle = '#a98a34'; g.fillRect(x, n - 12, 6, 8);
      g.fillStyle = '#3d444c'; g.fillRect(x + 6, n - 12, 6, 8);
    }
    g.fillStyle = '#8b97a5';
    for (const [x, y] of [[5, 5], [n - 8, 5], [5, n - 20], [n - 8, n - 20]]) g.fillRect(x, y, 3, 3);
  });

  return { ground, brick, crate, concrete, plate };
}

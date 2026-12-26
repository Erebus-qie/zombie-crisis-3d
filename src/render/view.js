// 渲染层：three.js 场景、实例化僵尸/子弹/道具/金币、相机（FPS/TPS）。
// 只读取模拟层状态，不修改它。
import * as THREE from 'three';
import { CELL, GW, GH, WORLD_W, WORLD_H, T_BOUND, T_BUILDING, T_CRATE, LIMITS, PLAYER, ZTYPES, WEAPONS, H_PWALL, SKINS, GUN_SKINS } from '../config.js';
import { Z, B, P } from '../sim/game.js';
import { BoxBuilder, instanced, writePart, writeYaw, writeBeam } from './geom.js';
import { makeTextures } from './textures.js';
import { Fx } from './fx.js';

const MAXZ = LIMITS.zombies;
const C = hex => new THREE.Color(hex);
const hash2 = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };

// 圆润模型的圆角系数：棱角倒圆并平滑法线，角色和枪械看起来不再是硬邦邦的方块
const ROUND = 0.3;

// 每种武器一把方块枪（沿 -Z 方向）
function gunGeometry(id, pal = GUN_SKINS[0], round = 0) {
  const b = new BoxBuilder(round);
  const dark = C(pal.dark), steel = C(pal.body), wood = C(pal.accent), olive = C(pal.body), red = C(0xa33429), yellow = C(0xc2931c), cyan = C(0x45c4e0);
  switch (id) {
    case 'pistol': b.box(0, -0.05, 0.04, 0.045, 0.11, 0.055, dark).box(0, 0.02, -0.07, 0.045, 0.055, 0.22, steel); break;
    case 'uzi': b.box(0, 0, -0.06, 0.06, 0.09, 0.3, steel).box(0, -0.11, 0, 0.04, 0.16, 0.055, dark).box(0, 0.01, -0.27, 0.03, 0.03, 0.14, dark); break;
    case 'shotgun': b.box(0, 0, 0.12, 0.05, 0.08, 0.24, wood).box(0, 0.02, -0.3, 0.05, 0.05, 0.7, steel).box(0, -0.03, -0.25, 0.07, 0.05, 0.2, wood); break;
    case 'grenade': b.box(0, 0, -0.12, 0.1, 0.13, 0.1, olive).box(0, 0.08, -0.12, 0.04, 0.04, 0.04, steel); break;
    case 'barrel': b.box(0, 0, -0.16, 0.2, 0.26, 0.2, red).box(0, 0.05, -0.16, 0.21, 0.04, 0.21, yellow); break;
    case 'wall': b.box(0, 0, -0.2, 0.32, 0.22, 0.05, C(0x7a5630)).box(0, 0, -0.228, 0.32, 0.04, 0.01, dark); break;
    case 'mine': b.box(0, -0.03, -0.15, 0.22, 0.06, 0.22, olive).box(0, 0.01, -0.15, 0.05, 0.03, 0.05, red); break;
    case 'charge': b.box(0, 0, -0.15, 0.2, 0.14, 0.16, dark).box(0, 0.09, -0.15, 0.02, 0.1, 0.02, steel).box(0, 0, -0.235, 0.1, 0.06, 0.01, yellow); break;
    case 'rocket': b.box(0, 0.03, -0.15, 0.11, 0.11, 0.8, olive).box(0, -0.06, -0.02, 0.04, 0.1, 0.05, dark).box(0, 0.03, 0.28, 0.14, 0.14, 0.08, dark); break;
    case 'railgun': b.box(0, 0.02, -0.35, 0.07, 0.09, 0.9, steel).box(0, 0.02, -0.35, 0.075, 0.02, 0.7, cyan).box(0, -0.07, 0.02, 0.045, 0.11, 0.06, dark); break;
    default: b.box(0, 0, 0, 0.05, 0.05, 0.2, steel);
  }
  return b.build();
}
const MUZZLE_Z = { pistol: -0.2, uzi: -0.36, shotgun: -0.66, rocket: -0.56, railgun: -0.82 };

// 给几何体按高度上色（顶点色）
function paintByY(geo, fn) {
  const p = geo.attributes.position, n = p.count, col = new Float32Array(n * 3), c = new THREE.Color();
  for (let i = 0; i < n; i++) { fn(p.getY(i), c); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return geo;
}

export class View {
  constructor(canvas) {
    this.canvas = canvas;
    const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    r.setClearColor(0x101823);
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x101823, 0.021);
    this.camera = new THREE.PerspectiveCamera(75, 1, 0.08, 260);
    this.camera.rotation.order = 'YXZ';
    this.scene.add(this.camera);
    this.quality = { pr: 1, shadows: false, blob: true, particles: 1 };
    this.tex = makeTextures();
    this.fx = new Fx(this.scene);
    this.col = new THREE.Color();
    this.camDist = 4.4; this.shake = 0; this.muzzleT = 0; this.boomT = 0; this.orbit = 0; this.time = 0;
    this.worldBuilt = false; this.weaponIndex = -1;
    // 防眩晕：bob 行走起伏、shake 镜头震动（0–1）；flash 闪烁强度（1 = 原样，<1 减弱）；round 圆润模型
    this.comfort = { bob: 0, shake: 0, flash: 1, round: true };
    this.motion = 0; this.deadY = 0; this.hasPrev = false; this.prevX = 0; this.prevZ = 0; this.prevYaw = 0;
    this.guns = WEAPONS.map(w => gunGeometry(w.id, GUN_SKINS[0], ROUND));
    this.buildLights();
    this.buildSky();
    this.buildZombies();
    this.buildDynamic();
    this.buildPlayer();
  }

  // ---------------------------------------------------------------- 场景搭建
  buildLights() {
    const s = this.scene;
    this.hemi = new THREE.HemisphereLight(0x9fb4dc, 0x3a352c, 2.0); s.add(this.hemi);
    this.moon = new THREE.DirectionalLight(0xbfd0ff, 2.2);
    this.moon.position.set(30, 50, 20); s.add(this.moon); s.add(this.moon.target);
    const sc = this.moon.shadow.camera;
    sc.left = -40; sc.right = 40; sc.top = 40; sc.bottom = -40; sc.near = 1; sc.far = 150;
    this.moon.shadow.mapSize.set(2048, 2048);
    this.moon.shadow.bias = -0.0006; this.moon.shadow.normalBias = 0.04;
    // 灯光数量固定（强度为 0 而不是移除），避免运行中重新编译着色器造成卡顿。
    // 玩家灯挂在头顶上方而不是相机上：离得最近的是地面，不会把贴脸的东西照成一片白。
    this.torch = new THREE.PointLight(0xffe2b0, 30, 38, 1.2); s.add(this.torch);
    this.muzzleLight = new THREE.PointLight(0xffc060, 0, 16, 1.6); this.camera.add(this.muzzleLight); this.muzzleLight.position.set(0.2, -0.1, -0.9);
    this.boomLight = new THREE.PointLight(0xff9040, 0, 45, 1.5); s.add(this.boomLight);
  }

  buildSky() {
    const n = 320, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const a = hash2(i, 1) * Math.PI * 2, e = 0.12 + hash2(i, 2) * 1.35, r = 230;
      pos[i * 3] = 40 + Math.cos(a) * Math.cos(e) * r; pos[i * 3 + 1] = Math.sin(e) * r; pos[i * 3 + 2] = 40 + Math.sin(a) * Math.cos(e) * r;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const stars = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xcfd8ff, size: 1.6, sizeAttenuation: false, fog: false }));
    stars.frustumCulled = false;
    this.scene.add(stars);
    const moon = new THREE.Mesh(new THREE.CircleGeometry(10, 24), new THREE.MeshBasicMaterial({ color: 0xdfe8ff, fog: false }));
    moon.position.set(-70, 130, -120); moon.lookAt(40, 0, 40);
    this.scene.add(moon);
  }

  buildZombies() {
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
    const mk = (build, m = mat, cap = MAXZ, shadow = true) => {
      const box = build(0), round = build(ROUND);
      const o = instanced(this.comfort.round ? round : box, m, cap, { shadow });
      o.userData.box = box; o.userData.round = round;
      this.scene.add(o); return o;
    };
    const skin = C(0x9fb08f), shirt = C(0x5d6b7a), pants = C(0x3b3f4a), shoe = C(0x23252b), hair = C(0x2b2f2a), mouth = C(0x4a1512);
    const one = (w, h, d, ox, oy, oz, c) => r => new BoxBuilder(r).box(ox, oy, oz, w, h, d, c).build();
    const head = r => new BoxBuilder(r).box(0, 0, 0, 0.4, 0.4, 0.4, skin).box(0, 0.2, -0.01, 0.42, 0.1, 0.42, hair).box(0, -0.1, r ? 0.185 : 0.2, 0.16, 0.05, 0.02, mouth).build();
    const leg = r => new BoxBuilder(r).box(0, -0.3, 0, 0.22, 0.6, 0.22, pants).box(0, -0.675, 0.02, 0.23, 0.15, 0.27, shoe).build();
    const ez = r => (r ? 0.172 : 0.2);      // 头变圆后，眼睛和嘴往里收一点，免得悬在棱角外面
    this.zTorso = mk(one(0.5, 0.62, 0.28, 0, 0, 0, shirt));
    this.zHead = mk(head);
    this.zArmL = mk(one(0.17, 0.62, 0.17, 0, -0.31, 0, skin));
    this.zArmR = mk(one(0.17, 0.62, 0.17, 0, -0.31, 0, skin));
    this.zLegL = mk(leg);
    this.zLegR = mk(leg);
    this.zParts = [this.zTorso, this.zHead, this.zArmL, this.zArmR, this.zLegL, this.zLegR];
    this.zEyes = mk(r => new BoxBuilder(r).box(-0.1, 0.04, ez(r), 0.08, 0.06, 0.03, C(0xffffff)).box(0.1, 0.04, ez(r), 0.08, 0.06, 0.03, C(0xffffff)).build(), new THREE.MeshBasicMaterial({ color: 0xffffff }), MAXZ, false);
    this.zHorns = mk(r => new BoxBuilder(r).box(-0.14, 0.28, 0.02, 0.07, 0.2, 0.07, C(0x2a1a1a)).box(0.14, 0.28, 0.02, 0.07, 0.2, 0.07, C(0x2a1a1a)).build(), new THREE.MeshLambertMaterial({ vertexColors: true }), 64, false);
    const sg = new THREE.CircleGeometry(1, 12); sg.rotateX(-Math.PI / 2);
    this.zShadow = instanced(sg, new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.34, depthWrite: false }), MAXZ + 2, { colors: false });
    this.zShadow.renderOrder = 2;
    this.scene.add(this.zShadow);
  }

  buildDynamic() {
    const add = m => { this.scene.add(m); return m; };
    const basic = new THREE.MeshBasicMaterial({ color: 0xffffff });
    this.bullets = add(instanced(new THREE.BoxGeometry(1, 1, 1), basic, LIMITS.bullets));

    const cg = new THREE.CylinderGeometry(0.17, 0.17, 0.045, 10); cg.rotateZ(Math.PI / 2);
    this.coins = add(instanced(cg, new THREE.MeshLambertMaterial({ color: 0xffd24a, emissive: 0x8a6a10 }), LIMITS.coins));

    const lam = new THREE.MeshLambertMaterial({ vertexColors: true });
    const red = C(0xb33a2e), yel = C(0xd6a520), olive = C(0x4a5a3a), dark = C(0x26292e);
    const bg = new THREE.CylinderGeometry(0.42, 0.42, 1.15, 12); bg.translate(0, 0.575, 0);
    this.barrels = add(instanced(paintByY(bg, (y, c) => (y > 0.45 && y < 0.7 ? c.copy(yel) : c.copy(red))), lam, LIMITS.props, { shadow: true }));
    const mg = new THREE.CylinderGeometry(0.3, 0.36, 0.1, 10); mg.translate(0, 0.05, 0);
    this.mines = add(instanced(paintByY(mg, (y, c) => (y > 0.09 ? c.copy(red) : c.copy(olive))), lam, LIMITS.props));
    const qg = new THREE.BoxGeometry(0.32, 0.2, 0.32); qg.translate(0, 0.1, 0);
    this.charges = add(instanced(paintByY(qg, (y, c) => (y > 0.19 ? c.copy(yel) : c.copy(dark))), lam, LIMITS.props));

    const wg = new THREE.BoxGeometry(CELL, H_PWALL, CELL); wg.translate(0, H_PWALL / 2, 0);
    this.walls = add(instanced(wg, new THREE.MeshLambertMaterial({ map: this.tex.plate }), LIMITS.walls, { shadow: true }));
  }

  buildPlayer() {
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.avatars = [this.makeAvatar(mat), this.makeAvatar(mat)];
    // 第一人称的枪：挂在相机上
    this.vm = new THREE.Group(); this.vm.position.set(0.27, -0.24, -0.5); this.vm.scale.setScalar(0.8);
    this.vmGun = new THREE.Mesh(this.guns[0], mat); this.vmGun.frustumCulled = false;
    this.vmFlash = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.16), new THREE.MeshBasicMaterial({ color: 0xffd070, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.vmFlash.visible = false; this.vmFlash.frustumCulled = false;
    this.vm.add(this.vmGun, this.vmFlash); this.vm.visible = false;
    this.camera.add(this.vm);
    this.legAmp = 0;
    this.vmGuns = null; this.vmGunSkin = -1;
  }

  // 一个玩家模型（第三人称用）
  makeAvatar(mat) {
    const part = () => { const m = new THREE.Mesh(new THREE.BufferGeometry(), mat); m.matrixAutoUpdate = false; m.frustumCulled = false; m.castShadow = true; return m; };
    const root = new THREE.Group();
    const a = { root, torso: part(), head: part(), armL: part(), armR: part(), legL: part(), legR: part(), holder: new THREE.Group(), gun: part(), skin: -1, gunSkin: -1, weapon: -1, guns: [] };
    a.holder.position.set(0.17, 1.27, 0.42);
    a.gun.rotation.y = Math.PI;
    a.holder.add(a.gun);
    root.add(a.torso, a.head, a.armL, a.armR, a.legL, a.legR, a.holder);
    root.visible = false;
    this.scene.add(root);
    return a;
  }

  // 按皮肤 / 枪皮肤重建模型颜色（只在变化时重建）
  paintAvatar(a, skin, gunSkin) {
    if (a.skin !== skin) {
      a.skin = skin;
      const k = SKINS[skin] || SKINS[0];
      const shirt = C(k.shirt), vest = C(k.vest), helm = C(k.helm), pants = C(k.pants), tone = C(k.skin), boot = C(0x1e2024);
      const rd = this.comfort.round ? ROUND : 0;
      const set = (m, b) => { m.geometry.dispose(); m.geometry = b.build(); };
      set(a.torso, new BoxBuilder(rd).box(0, 0, 0, 0.5, 0.62, 0.28, shirt).box(0, 0.02, 0.15, 0.34, 0.3, 0.04, vest));
      set(a.head, new BoxBuilder(rd).box(0, 0, 0, 0.38, 0.38, 0.38, tone).box(0, 0.17, -0.01, 0.44, 0.14, 0.44, helm).box(0, 0.06, rd ? 0.185 : 0.2, 0.3, 0.1, 0.03, C(0x111418)));
      for (const m of [a.armL, a.armR]) set(m, new BoxBuilder(rd).box(0, -0.31, 0, 0.17, 0.62, 0.17, shirt).box(0, -0.56, 0, 0.18, 0.12, 0.18, tone));
      for (const m of [a.legL, a.legR]) set(m, new BoxBuilder(rd).box(0, -0.3, 0, 0.22, 0.6, 0.22, pants).box(0, -0.675, 0.02, 0.23, 0.15, 0.27, boot));
    }
    if (a.gunSkin !== gunSkin) {
      a.gunSkin = gunSkin; a.weapon = -1;
      for (const g of a.guns) g.dispose();
      a.guns = WEAPONS.map(w => gunGeometry(w.id, GUN_SKINS[gunSkin] || GUN_SKINS[0], this.comfort.round ? ROUND : 0));
    }
  }

  setWorld(world) {
    if (this.worldBuilt) return;
    this.worldBuilt = true;
    const tex = this.tex, col = this.col;
    const gg = new THREE.PlaneGeometry(WORLD_W, WORLD_H); gg.rotateX(-Math.PI / 2);
    tex.ground.repeat.set(20, 20);
    const ground = new THREE.Mesh(gg, new THREE.MeshLambertMaterial({ map: tex.ground }));
    ground.position.set(WORLD_W / 2, 0, WORLD_H / 2); ground.receiveShadow = true;
    this.scene.add(ground);
    const og = new THREE.PlaneGeometry(500, 500); og.rotateX(-Math.PI / 2);
    const outer = new THREE.Mesh(og, new THREE.MeshBasicMaterial({ color: 0x05070a }));
    outer.position.set(WORLD_W / 2, -0.06, WORLD_H / 2);
    this.scene.add(outer);

    // 墙体按类型合并成 3 个网格
    const builders = { [T_BOUND]: new BoxBuilder(), [T_BUILDING]: new BoxBuilder(), [T_CRATE]: new BoxBuilder() };
    for (let cz = 0; cz < GH; cz++) for (let cx = 0; cx < GW; cx++) {
      const i = cz * GW + cx, t = world.type[i];
      if (t === 0 || t > T_CRATE) continue;
      const h = world.height[i];
      const shade = t === T_BUILDING ? 0.8 + 0.35 * hash2(cx >> 2, cz >> 2) : t === T_CRATE ? 1.05 : 0.9;
      builders[t].box((cx + 0.5) * CELL, h / 2, (cz + 0.5) * CELL, CELL, h, CELL, col.setScalar(shade), 0.5);
    }
    const mats = {
      [T_BOUND]: new THREE.MeshLambertMaterial({ map: tex.concrete, vertexColors: true }),
      [T_BUILDING]: new THREE.MeshLambertMaterial({ map: tex.brick, vertexColors: true }),
      [T_CRATE]: new THREE.MeshLambertMaterial({ map: tex.crate, vertexColors: true }),
    };
    this.worldMeshes = [];
    for (const t of [T_BOUND, T_BUILDING, T_CRATE]) {
      const m = new THREE.Mesh(builders[t].build(), mats[t]);
      m.castShadow = true; m.receiveShadow = true;
      this.scene.add(m); this.worldMeshes.push(m);
    }

    // 出怪口：墙上的黑洞 + 地上的坑
    const gb = new BoxBuilder(), black = C(0x030303), glow = C(0x8a1a14);
    for (const g of world.gates) {
      const cardinal = Math.abs(g.nx) > 0.5 || Math.abs(g.nz) > 0.5;
      if (cardinal) {
        const fx = g.x + g.nx * 1.04, fz = g.z + g.nz * 1.04, alongX = Math.abs(g.nz) > 0.5, w = g.cells.length > 1 ? 3.7 : 1.9;
        gb.box(fx, 1.4, fz, alongX ? w : 0.1, 2.8, alongX ? 0.1 : w, black);
        gb.box(fx, 2.9, fz, alongX ? w + 0.4 : 0.16, 0.2, alongX ? 0.16 : w + 0.4, glow);
        gb.box(fx - (alongX ? w / 2 + 0.1 : 0), 1.4, fz - (alongX ? 0 : w / 2 + 0.1), alongX ? 0.2 : 0.16, 2.8, alongX ? 0.16 : 0.2, glow);
        gb.box(fx + (alongX ? w / 2 + 0.1 : 0), 1.4, fz + (alongX ? 0 : w / 2 + 0.1), alongX ? 0.2 : 0.16, 2.8, alongX ? 0.16 : 0.2, glow);
      }
      gb.box(g.x, 0.012, g.z, 1.7, 0.02, 1.7, black);
      gb.box(g.x, 0.016, g.z, 1.9, 0.012, 0.08, glow).box(g.x, 0.016, g.z, 0.08, 0.012, 1.9, glow);
    }
    this.scene.add(new THREE.Mesh(gb.build(), new THREE.MeshBasicMaterial({ vertexColors: true })));
  }

  // ---------------------------------------------------------------- 画质与尺寸
  setQuality(q) {
    const prevShadows = this.quality.shadows;
    this.quality = { ...q };
    this.fx.budget = q.particles;
    this.zShadow.visible = q.blob;
    this.renderer.shadowMap.enabled = q.shadows;
    this.moon.castShadow = q.shadows;
    this.zParts.forEach(m => { m.castShadow = q.shadows; });
    if (prevShadows !== q.shadows) this.scene.traverse(o => { if (o.material) o.material.needsUpdate = true; });
    this.resize();
  }
  resize() {
    const w = Math.max(1, window.innerWidth), h = Math.max(1, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.quality.pr));   // pr 是像素比上限：高分屏降档时真的降分辨率
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }
  setFov(fov) { if (this.camera.fov !== fov) { this.camera.fov = fov; this.camera.updateProjectionMatrix(); } }
  // 防眩晕设置：bob / shake ∈ [0,1]，flash ∈ (0,1]，round 开关。切换圆润模型时只换几何体，不重建网格。
  setComfort(c) {
    const prev = this.comfort.round;
    Object.assign(this.comfort, c);
    if (this.comfort.round !== prev) {
      const pick = m => { m.geometry = this.comfort.round ? m.userData.round : m.userData.box; };
      this.zParts.forEach(pick); pick(this.zEyes); pick(this.zHorns);
      for (const a of this.avatars) { a.skin = -1; a.gunSkin = -1; }
    }
    this.fx.flashK = this.comfort.flash;
    this.vmFlash.material.opacity = 0.95 * (0.4 + 0.6 * this.comfort.flash);
  }

  // ---------------------------------------------------------------- 每帧更新
  // 第一人称的枪：随武器和枪皮肤换模型
  setWeapon(i, gunSkin) {
    const k = this.comfort.round ? ROUND : 0;
    if (this.weaponIndex === i && this.vmGunSkin === gunSkin && this.vmRound === k) return;
    this.weaponIndex = i; this.vmGunSkin = gunSkin;
    if (!this.vmGuns || this.vmGunsSkin !== gunSkin || this.vmRound !== k) {
      if (this.vmGuns) for (const g of this.vmGuns) g.dispose();
      this.vmGunsSkin = gunSkin; this.vmRound = k;
      this.vmGuns = WEAPONS.map(w => gunGeometry(w.id, GUN_SKINS[gunSkin] || GUN_SKINS[0], k));
    }
    this.vmGun.geometry = this.vmGuns[i];
    const mz = MUZZLE_Z[WEAPONS[i].id];
    this.vmFlash.position.set(0, 0.02, mz === undefined ? -0.3 : mz);
  }
  shot() { this.muzzleT = 0.06; }
  boom(x, y, z, r) { this.boomLight.position.set(x, y + 1, z); this.boomT = 0.3; this.shake = Math.min(1.6, this.shake + 0.9); }

  updateZombies(g, cull) {
    const zs = g.zombies, n = g.zcount, col = this.col, ce = this.camera.position, cull2 = cull * cull;
    const aT = this.zTorso.instanceMatrix.array, aH = this.zHead.instanceMatrix.array, aAL = this.zArmL.instanceMatrix.array, aAR = this.zArmR.instanceMatrix.array;
    const aLL = this.zLegL.instanceMatrix.array, aLR = this.zLegR.instanceMatrix.array, aE = this.zEyes.instanceMatrix.array, aS = this.zShadow.instanceMatrix.array;
    const cE = this.zEyes.instanceColor.array, aHn = this.zHorns.instanceMatrix.array;
    let nh = 0, k = 0;
    for (let i = 0; i < n; i++) {
      const z = zs[i], T = ZTYPES[z.type];
      const cdx = z.x - ce.x, cdz = z.z - ce.z;
      if (cdx * cdx + cdz * cdz < cull2) continue;      // 贴脸的僵尸不画，否则会糊满整个屏幕
      let y = 0, tilt = 0.12, sc = 1, leg = 0, armL = -1.3, armR = -1.3, sw = z.phase;
      switch (z.state) {
        case Z.SPAWN: { const k = Math.min(1, z.t / T.spawnTime); y = -(1 - k) * T.height * 0.92; tilt = 0; armL = armR = -0.4; break; }
        case Z.ATTACK: case Z.WALL: {
          const k = z.t / T.windup;
          if (k < 1) { armL = armR = -1.3 - 1.3 * k; tilt = 0.12 - 0.3 * k; }
          else { const s = Math.min(1, (z.t - T.windup) / 0.12); armL = armR = -2.6 + 2.0 * s; tilt = -0.18 + 0.55 * s; }
          break;
        }
        case Z.CAST: armL = armR = -2.7; tilt = -0.1; break;
        case Z.CHARGE:
          if (z.t < 0.8) { armL = armR = -2.3; tilt = -0.3; } else { armL = armR = -1.5; tilt = 0.5; leg = Math.sin(sw) * 0.85; }
          break;
        case Z.DYING: {
          const k = Math.min(1, z.t / 0.4), e = 1 - (1 - k) * (1 - k);
          tilt = -1.5 * e; y = 0.17 * e; armL = armR = -0.5;
          if (z.t > 0.6) { const q = (z.t - 0.6) / 0.3; y -= q * 0.7; sc = 1 - q * 0.5; }
          break;
        }
        default:
          leg = z.moving ? Math.sin(sw) * 0.6 : 0;
          armL = -1.3 + Math.sin(sw) * 0.12; armR = -1.3 - Math.sin(sw) * 0.12;
      }
      const sh = T.sh * sc, swd = T.sw * sc, o = k * 16, q = k * 3;
      writePart(aT, o, z.x, y, z.z, z.yaw, tilt, 0, swd, sh, 0, 1.06, 0);
      writePart(aH, o, z.x, y, z.z, z.yaw, tilt, 0, swd, sh, 0, 1.58, 0);
      writePart(aAL, o, z.x, y, z.z, z.yaw, tilt, armL, swd, sh, -0.335, 1.33, 0);
      writePart(aAR, o, z.x, y, z.z, z.yaw, tilt, armR, swd, sh, 0.335, 1.33, 0);
      writePart(aLL, o, z.x, y, z.z, z.yaw, tilt, leg, swd, sh, -0.13, 0.75, 0);
      writePart(aLR, o, z.x, y, z.z, z.yaw, tilt, -leg, swd, sh, 0.13, 0.75, 0);
      writePart(aE, o, z.x, y, z.z, z.yaw, tilt, 0, swd, sh, 0, 1.58, 0);
      if (T.horns && nh < 64) { writePart(aHn, nh * 16, z.x, y, z.z, z.yaw, tilt, 0, swd, sh, 0, 1.58, 0); nh++; }
      const f = z.flash > 0 ? 1 + 1.8 * this.comfort.flash : 1, tr = T.tint[0] * f, tg = T.tint[1] * f, tb = T.tint[2] * f;
      for (let j = 0; j < 6; j++) { const c = this.zParts[j].instanceColor.array; c[q] = tr; c[q + 1] = tg; c[q + 2] = tb; }
      col.setHex(T.eye); cE[q] = col.r; cE[q + 1] = col.g; cE[q + 2] = col.b;
      const ss = z.radius * 1.3 * (z.state === Z.SPAWN ? Math.min(1, z.t / T.spawnTime) : 1);
      writeYaw(aS, o, z.x, 0.035, z.z, 0, ss, 1, ss);
      k++;
    }
    for (const m of this.zParts) { m.count = k; m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; }
    this.zEyes.count = k; this.zEyes.instanceMatrix.needsUpdate = true; this.zEyes.instanceColor.needsUpdate = true;
    this.zHorns.count = nh; this.zHorns.instanceMatrix.needsUpdate = true;
    return k;
  }

  updateBullets(g, dt) {
    const bs = g.bullets, n = g.bcount, a = this.bullets.instanceMatrix.array, c = this.bullets.instanceColor.array;
    for (let i = 0; i < n; i++) {
      const b = bs[i], o = i * 16, q = i * 3;
      const sp = Math.hypot(b.vx, b.vy, b.vz) || 1;
      switch (b.kind) {
        case B.BULLET:
          writeBeam(a, o, b.x, b.y, b.z, b.vx / sp, b.vy / sp, b.vz / sp, Math.min(1.5, sp * dt * 1.2), 0.045);
          c[q] = 1; c[q + 1] = 0.9; c[q + 2] = 0.5; break;
        case B.ROCKET:
          writeBeam(a, o, b.x, b.y, b.z, b.vx / sp, b.vy / sp, b.vz / sp, 0.7, 0.14);
          c[q] = 1; c[q + 1] = 0.55; c[q + 2] = 0.2;
          this.fx.trail(b.x, b.y, b.z, 0.9, 0.5, 0.15, 0.16); break;
        case B.GRENADE:
          writeYaw(a, o, b.x, b.y, b.z, b.age * 9, 0.16, 0.16, 0.16); c[q] = 0.3; c[q + 1] = 0.42; c[q + 2] = 0.22; break;
        case B.BOMBLET:
          writeYaw(a, o, b.x, b.y, b.z, b.age * 12, 0.12, 0.12, 0.12); c[q] = 1; c[q + 1] = 0.5; c[q + 2] = 0.15; break;
        default:   // 火球
          writeYaw(a, o, b.x, b.y, b.z, b.age * 14, 0.36, 0.36, 0.36); c[q] = 1; c[q + 1] = 0.42; c[q + 2] = 0.08;
          this.fx.trail(b.x, b.y, b.z, 1, 0.4, 0.08, 0.2);
      }
    }
    this.bullets.count = n; this.bullets.instanceMatrix.needsUpdate = true; this.bullets.instanceColor.needsUpdate = true;
  }

  updateProps(g) {
    const ps = g.props, n = g.pcount;
    let nb = 0, nm = 0, nq = 0;
    const soft = this.comfort.flash < 1;                 // 减弱闪烁：引信闪烁更慢、更暗
    const blink = Math.sin(this.time * (soft ? 7 : 18)) > 0, hot = soft ? 1.6 : 3, warm = soft ? 1.5 : 2;
    for (let i = 0; i < n; i++) {
      const pr = ps[i];
      if (pr.kind === P.BARREL) {
        const o = nb * 16;
        writeYaw(this.barrels.instanceMatrix.array, o, pr.x, 0, pr.z, pr.id * 1.7, 1, 1, 1);
        this.barrels.instanceColor.array.set([1, pr.fuse >= 0 && blink ? warm : 1, pr.fuse >= 0 && blink ? warm : 1], nb * 3);
        nb++;
      } else if (pr.kind === P.MINE) {
        writeYaw(this.mines.instanceMatrix.array, nm * 16, pr.x, 0, pr.z, 0, 1, 1, 1);
        const h = pr.fuse >= 0 ? (blink ? hot : 0.6) : 1;
        this.mines.instanceColor.array.set([h, pr.fuse >= 0 && blink ? 0.4 : 1, pr.fuse >= 0 && blink ? 0.4 : 1], nm * 3);
        nm++;
      } else {
        writeYaw(this.charges.instanceMatrix.array, nq * 16, pr.x, 0, pr.z, pr.id * 0.9, 1, 1, 1);
        const h = pr.fuse >= 0 ? (blink ? hot : 0.6) : 1;
        this.charges.instanceColor.array.set([h, pr.fuse >= 0 && blink ? 0.4 : 1, pr.fuse >= 0 && blink ? 0.4 : 1], nq * 3);
        nq++;
      }
    }
    for (const [m, k] of [[this.barrels, nb], [this.mines, nm], [this.charges, nq]]) {
      m.count = k; m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true;
    }
    // 玩家围墙：血量越低越红
    const ws = g.walls, a = this.walls.instanceMatrix.array, c = this.walls.instanceColor.array;
    for (let i = 0; i < ws.length; i++) {
      writeYaw(a, i * 16, (ws[i].cx + 0.5) * CELL, 0, (ws[i].cz + 0.5) * CELL, 0, 1, 1, 1);
      const k = Math.max(0, ws[i].hp / ws[i].maxHp);
      c[i * 3] = 0.45 + 0.55 * k; c[i * 3 + 1] = 0.3 + 0.7 * k; c[i * 3 + 2] = 0.3 + 0.7 * k;
    }
    this.walls.count = ws.length; this.walls.instanceMatrix.needsUpdate = true; this.walls.instanceColor.needsUpdate = true;
  }

  updateCoins(g) {
    const cs = g.coins, n = g.ccount, a = this.coins.instanceMatrix.array;
    let k = 0;
    for (let i = 0; i < n; i++) {
      const c = cs[i];
      if (c.age > 40 && Math.sin(c.age * 14) > 0) continue;   // 快消失时闪烁
      writeYaw(a, k * 16, c.x, 0.24 + c.y + Math.sin(this.time * 4 + c.seed * 6.28) * 0.05, c.z, this.time * 5 + c.seed * 6.28, 1, 1, 1);
      k++;
    }
    this.coins.count = k; this.coins.instanceMatrix.needsUpdate = true;
  }

  // my：本机玩家在 g.ps 里的下标（合作模式下另一位的模型始终显示）
  updatePlayer(g, mode, pitch, dt, my) {
    const p = g.ps[my] || g.player;
    const fps = mode === 'fps';
    // 第三人称相机被墙挤到贴脸时，改用第一人称的枪，避免看到角色模型内部
    const first = fps || this.camDist < 0.9;
    this.legAmp += ((p.moving && !p.dead ? 1 : 0) - this.legAmp) * Math.min(1, dt * 10);
    for (let i = 0; i < this.avatars.length; i++) {
      const a = this.avatars[i], q = g.ps[i], mine = i === my;
      a.root.visible = !!q && !(mine && first) && !q.dead;
      if (!a.root.visible) continue;
      this.paintAvatar(a, q.skin | 0, q.gun | 0);
      if (a.weapon !== q.weapon) { a.weapon = q.weapon; a.gun.geometry = a.guns[q.weapon]; }
      const leg = Math.sin(q.walk) * 0.75 * (q.moving ? 1 : 0), arm = -1.42 - (mine ? pitch : 0) * 0.9;
      a.root.position.set(q.x, 0, q.z);
      a.root.rotation.y = q.yaw;
      const set = (m, ang, px, py) => { writePart(m.matrix.elements, 0, 0, 0, 0, 0, 0.06, ang, 1, 1, px, py, 0); m.matrixWorldNeedsUpdate = true; };
      set(a.torso, 0, 0, 1.06); set(a.head, mine ? -pitch * 0.5 : 0, 0, 1.58);
      set(a.armL, arm, -0.335, 1.33); set(a.armR, arm, 0.335, 1.33);
      set(a.legL, leg, -0.13, 0.75); set(a.legR, -leg, 0.13, 0.75);
      a.holder.rotation.x = mine ? -pitch : 0;
      a.holder.position.z = 0.42 - q.recoil * 0.05;
    }
    this.vm.visible = first && !p.dead;
    if (!p.dead) this.setWeapon(p.weapon, p.gun | 0);
    if (first) {
      const w = this.world, hit = w ? w.raycast(p.x, PLAYER.eye, p.z, Math.sin(p.yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(p.yaw) * Math.cos(pitch), 0.9) : -1;
      const pull = hit >= 0 ? Math.max(0, hit - 0.3) : 1;     // 贴墙时把枪收回来，避免穿进墙里
      const bobK = this.legAmp * this.comfort.bob;         // 防眩晕：行走时镜头和枪不再上下晃
      this.vm.position.set(0.27 + Math.cos(p.walk) * 0.006 * bobK, -0.24 + Math.sin(p.walk * 2) * 0.008 * bobK - (1 - pull) * 0.12, -0.5 * pull + p.recoil * 0.06);
      this.vm.rotation.x = p.recoil * 0.13 - (1 - pull) * 0.5;
    }
    this.vmFlash.visible = this.muzzleT > 0;
    if (this.muzzleT > 0) this.vmFlash.rotation.z = Math.random() * 3;
    this.muzzleLight.intensity = this.muzzleT > 0 ? 28 * this.comfort.flash : 0;
    this.muzzleT -= dt;
  }

  // 相机：mode = 'fps' | 'tps' | 'menu'
  updateCamera(mode, yaw, pitch, g, dt, my) {
    const cam = this.camera;
    if (mode === 'menu') {
      this.orbit += dt * 0.07;
      cam.position.set(40 + Math.cos(this.orbit) * 36, 21, 40 + Math.sin(this.orbit) * 36);
      cam.rotation.set(0, 0, 0);
      cam.lookAt(40, 1, 40);
      this.camDist = 4.5;
      this.torch.position.set(40, 16, 40); this.torch.intensity = 120;
      this.motion = 0; this.hasPrev = false; this.deadY = 0;
    } else {
      // 相机跟随本机玩家；本机玩家倒下而队友还活着时，临时观战队友
      let p = g.ps[my] || g.player;
      if (p.dead && g.p2) { const mate = my === 0 ? g.p2 : g.player; if (!mate.dead) p = mate; }
      const sy = Math.sin(yaw), cy = Math.cos(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const fx = sy * cp, fy = sp, fz = cy * cp;
      if (mode === 'fps') {
        const bob = Math.sin(p.walk * 2) * 0.03 * this.legAmp * this.comfort.bob;
        this.deadY += ((p.dead ? 1.1 : 0) - this.deadY) * Math.min(1, dt * 3);      // 倒地时镜头缓缓下沉，而不是瞬间掉下去
        cam.position.set(p.x, PLAYER.eye + bob - this.deadY, p.z);
      } else {
        // 第三人称：右肩后上方，相机被墙挡住时拉近
        const W = g.world, rx = -cy, rz = sy;
        let side = 0.6;
        const hs = W.raycast(p.x, 1.75, p.z, rx, 0, rz, side + 0.3);
        if (hs >= 0) side = Math.max(0, hs - 0.3);
        const tx = p.x + rx * side, ty = 1.95, tz = p.z + rz * side;
        let want = p.dead ? 6 : 4.5;
        const hb = W.raycast(tx, ty, tz, -fx, -fy, -fz, want + 0.35);
        if (hb >= 0) want = Math.max(0.4, hb - 0.35);
        if (fy > 1e-3) want = Math.min(want, (ty - 0.3) / fy);     // 不钻到地面以下
        this.camDist = want < this.camDist ? want : this.camDist + (want - this.camDist) * Math.min(1, dt * 5);
        const d = this.camDist;
        cam.position.set(tx - fx * d, ty - fy * d + 0.3, tz - fz * d);
      }
      let rx2 = pitch, ry2 = yaw + Math.PI, rz2 = 0;
      if (this.shake > 0.001) {
        const s = this.shake * 0.03 * this.comfort.shake;      // 防眩晕：爆炸 / 受击时镜头不抖
        rx2 += (Math.random() - 0.5) * s; ry2 += (Math.random() - 0.5) * s; rz2 = (Math.random() - 0.5) * s * 0.6;
        this.shake *= Math.exp(-7 * dt);
      }
      cam.rotation.set(rx2, ry2, rz2);
      // 画面运动量（0–1），给"移动时收窄边缘视野"用。开局、切换观战这类瞬移不算。
      if (dt > 0) {
        const dx = cam.position.x - this.prevX, dz = cam.position.z - this.prevZ;
        let dyaw = yaw - this.prevYaw; dyaw -= Math.round(dyaw / (Math.PI * 2)) * Math.PI * 2;
        if (this.hasPrev && dx * dx + dz * dz < 1) {
          const m = Math.min(1, Math.max(Math.hypot(dx, dz) / dt / 7, Math.abs(dyaw) / dt / 4.5));
          this.motion += (m - this.motion) * Math.min(1, dt * (m > this.motion ? 10 : 3));
        } else this.motion = 0;
        this.prevX = cam.position.x; this.prevZ = cam.position.z; this.prevYaw = yaw; this.hasPrev = true;
      }
      this.torch.position.set(p.x, 3.2, p.z); this.torch.intensity = 30;
      this.moon.position.set(p.x + 30, 50, p.z + 20);
      this.moon.target.position.set(p.x, 0, p.z);
      this.moon.target.updateMatrixWorld();
    }
    cam.updateMatrixWorld();
  }

  // 相机位置与前向（给模拟层做瞄准射线）
  aim(out) {
    const e = this.camera.matrixWorld.elements;
    out.ax = e[12]; out.ay = e[13]; out.az = e[14];
    out.adx = -e[8]; out.ady = -e[9]; out.adz = -e[10];
  }

  render(g, mode, yaw, pitch, dt, my = 0) {
    this.time += dt;
    this.world = g.world;
    const n = this.updateZombies(g, mode === 'fps' ? 0.5 : 1.4);
    this.updateBullets(g, dt);
    this.updateProps(g);
    this.updateCoins(g);
    this.updatePlayer(g, mode === 'menu' ? 'tps' : mode, pitch, dt, my);
    this.updateCamera(mode, yaw, pitch, g, dt, my);
    // 玩家脚下的影子（接在僵尸影子实例后面）
    if (this.quality.blob) {
      let k = n;
      for (const q of g.ps) if (!q.dead) { writeYaw(this.zShadow.instanceMatrix.array, k * 16, q.x, 0.035, q.z, 0, 0.55, 1, 0.55); k++; }
      this.zShadow.count = k; this.zShadow.instanceMatrix.needsUpdate = true;
    } else this.zShadow.count = 0;
    this.fx.setCam(this.camera.position);
    this.fx.update(dt);
    if (this.boomT > 0) { this.boomT -= dt; this.boomLight.intensity = Math.max(0, this.boomT / 0.3) * 260 * this.comfort.flash; } else this.boomLight.intensity = 0;
    this.renderer.render(this.scene, this.camera);
  }
}

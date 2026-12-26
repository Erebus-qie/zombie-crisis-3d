// HUD、菜单、商店等 DOM 界面。所有文本只在变化时才写入 DOM，避免每帧触发布局。
import { WEAPONS, PLAYER, CELL, GW, GH, T_BOUND, T_BUILDING, T_CRATE, ZTYPES, SKINS, GUN_SKINS } from './config.js';
import { Z } from './sim/game.js';

const $ = id => document.getElementById(id);
const fmt = n => (n === Infinity ? '∞' : String(Math.round(n)));
const MAP = 168;
// innerHTML 里只有配置常量是安全的；来自联机消息/存档的文本必须转义
const esc = v => String(v).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

export function statsLine(w) {
  const s = w.stats, ammo = fmt(s.ammoMax);
  switch (w.kind) {
    case 'bullet': return `伤害 ${s.damage}${s.pellets > 1 ? '×' + s.pellets : ''} · 射速 ${s.rate.toFixed(1)}/s · 射程 ${s.range}m · 弹药 ${ammo}`;
    case 'rail': return `伤害 ${s.damage} · 贯穿直线 · 射速 ${s.rate.toFixed(1)}/s · 弹药 ${ammo}`;
    case 'rocket': return `伤害 ${s.damage} · 半径 ${s.radius.toFixed(1)}m · 弹药 ${ammo}`;
    case 'wall': return `耐久 ${s.hp} · 数量 ${ammo}`;
    default: return `伤害 ${s.damage} · 半径 ${s.radius.toFixed(1)}m · 弹药 ${ammo}${s.cluster ? ' · 分裂' : ''}`;
  }
}

export class UI {
  constructor() {
    this.hud = $('hud');
    this.e = {};
    for (const id of ['hp-bar', 'hp-fill', 'hp-text', 'st-fill', 'money-text', 'wave-text', 'left-text', 'minimap', 'boss', 'boss-fill',
      'crosshair', 'hitmarker', 'banner', 'banner-big', 'banner-small', 'toast', 'hint', 'weapon-bar', 'ammo-name', 'ammo-num',
      'vignette', 'tunnel', 'dmg', 'perf', 'lockhint']) this.e[id] = $(id);
    this.c = {};
    this.t = { banner: 0, toast: 0, hit: 0, vig: 0, map: 0 };
    this.flashK = 1;                   // 受伤红屏的强度（防眩晕设置会调低）
    this.slots = WEAPONS.map((w, i) => {
      const d = document.createElement('div');
      d.className = 'slot';
      d.innerHTML = `<b>${(i + 1) % 10}</b><span class="ic">${w.icon}</span><i></i>`;
      this.e['weapon-bar'].appendChild(d);
      return { el: d, am: d.querySelector('i'), key: '' };
    });
    this.mapCtx = this.e.minimap.getContext('2d');
    this.mapBase = null; this.mapS = MAP / GW;
    this.screens = ['menu', 'lobby', 'skins', 'pause', 'shop', 'over', 'settings', 'help'];
    this.shopPanel = $('shop-panel'); this.overPanel = $('over-panel'); this.skinsPanel = $('skins-panel');
    this.bindSkins();
    this.onBuy = null; this.onShopClose = null; this.onAgain = null; this.onMenu = null;
    this.shopPanel.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.id === 'shop-close') { if (this.onShopClose) this.onShopClose(); return; }
      if (b.dataset.kind && this.onBuy) this.onBuy(b.dataset.kind, b.dataset.kind === 'weapon' ? +b.dataset.id : b.dataset.id);
    });
    this.overPanel.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.id === 'btn-again' && this.onAgain) this.onAgain();
      else if (b.id === 'btn-over-menu' && this.onMenu) this.onMenu();
    });
  }

  show(name) { for (const s of this.screens) $(s).classList.toggle('hidden', s !== name); }
  // HUD 整体按窗口大小缩放（以 1280×720 为基准），小窗口下不会互相重叠
  setScale(s) { this.hud.style.setProperty('--s', s.toFixed(3)); }
  setHud(on) { this.hud.classList.toggle('hidden', !on); }
  text(key, el, v) { if (this.c[key] !== v) { this.c[key] = v; el.textContent = v; } }
  css(key, el, prop, v) { if (this.c[key] !== v) { this.c[key] = v; el.style[prop] = v; } }
  cls(key, el, name, on) { if (this.c[key] !== on) { this.c[key] = on; el.classList.toggle(name, on); } }

  banner(big, small = '', ms = 2200) {
    this.e['banner-big'].textContent = big; this.e['banner-small'].textContent = small;
    this.e.banner.classList.add('show'); this.t.banner = ms / 1000;
  }
  toast(msg, ms = 1600) { this.e.toast.textContent = msg; this.e.toast.classList.add('show'); this.t.toast = ms / 1000; }
  hint(msg) { this.e.hint.textContent = msg; this.e.hint.style.opacity = msg ? 1 : 0; }
  // 防眩晕：移动 / 转身时把画面边缘压暗（v ∈ [0,1]）。只改 opacity，由合成器处理，不触发重排。
  setTunnel(v) {
    const s = (Math.max(0, Math.min(1, v)) * 0.85).toFixed(2);
    if (this.c.tunnel !== s) { this.c.tunnel = s; this.e.tunnel.style.opacity = s; }
  }
  hit(kill) {
    this.e.hitmarker.classList.toggle('kill', kill);
    this.e.hitmarker.style.opacity = 1; this.t.hit = 0.14;
  }
  // sx,sz：从玩家指向攻击来源的方向
  hurt(dmg, sx, sz, yaw) {
    this.t.vig = Math.min(1, 0.35 + dmg / 40);
    const f = sx * Math.sin(yaw) + sz * Math.cos(yaw), r = -sx * Math.cos(yaw) + sz * Math.sin(yaw);
    const d = document.createElement('div');
    d.className = 'dmg-arc'; d.style.transform = `rotate(${Math.atan2(r, f)}rad)`;
    this.e.dmg.appendChild(d);
    setTimeout(() => d.remove(), 1200);
    while (this.e.dmg.children.length > 8) this.e.dmg.firstChild.remove();
  }
  clearTransient() {
    this.t.banner = this.t.toast = this.t.hit = this.t.vig = 0;
    this.e.banner.classList.remove('show'); this.e.toast.classList.remove('show');
    this.e.dmg.textContent = ''; this.e.vignette.style.opacity = 0; this.e.hitmarker.style.opacity = 0;
    this.setTunnel(0);
  }

  buildMap(world) {
    const s = MAP / GW, c = document.createElement('canvas');
    c.width = c.height = MAP;
    const x = c.getContext('2d');
    x.fillStyle = '#1c231a'; x.fillRect(0, 0, MAP, MAP);
    const col = { [T_BOUND]: '#4d545e', [T_BUILDING]: '#80604c', [T_CRATE]: '#8c6d3c' };
    for (let cz = 0; cz < GH; cz++) for (let cx = 0; cx < GW; cx++) {
      const t = world.type[cz * GW + cx];
      if (!col[t]) continue;
      x.fillStyle = col[t]; x.fillRect(cx * s, cz * s, s + 0.5, s + 0.5);
    }
    this.mapBase = c; this.mapS = s;
  }
  drawMap(g, yaw, my = 0) {
    const x = this.mapCtx, s = this.mapS, k = s / CELL;
    if (this.mapBase) x.drawImage(this.mapBase, 0, 0);
    x.fillStyle = '#d9a520';
    for (const w of g.walls) x.fillRect(w.cx * s, w.cz * s, s, s);
    x.fillStyle = '#f2d24a';
    for (let i = 0; i < g.ccount; i++) x.fillRect(g.coins[i].x * k - 1, g.coins[i].z * k - 1, 2, 2);
    for (let i = 0; i < g.zcount; i++) {
      const z = g.zombies[i];
      if (z.state === Z.DYING) continue;
      const d = ZTYPES[z.type].boss ? 7 : z.type === 3 ? 5 : 3;
      x.fillStyle = ZTYPES[z.type].boss ? '#ff3df0' : z.type === 2 ? '#ff7a2a' : '#e23b2e';
      x.fillRect(z.x * k - d / 2, z.z * k - d / 2, d, d);
    }
    // 联机时客人的“自己”是 ps[1]：准星/小地图必须以本机玩家为准，不能总用 g.player
    for (let i = 0; i < g.ps.length; i++) {
      const q = g.ps[i];
      if (q.dead) continue;
      x.save(); x.translate(q.x * k, q.z * k); x.rotate(Math.PI - (i === my ? yaw : q.yaw));
      x.fillStyle = i === my ? '#fff' : '#67b7ff'; x.beginPath(); x.moveTo(0, -6); x.lineTo(4.5, 5); x.lineTo(0, 2.5); x.lineTo(-4.5, 5); x.closePath(); x.fill();
      x.restore();
    }
  }

  // opts: { yaw, playing, needLock, showPerf, perf }
  update(g, dt, opts) {
    const p = opts.me || g.player, e = this.e, t = this.t;
    this.text('hp', e['hp-text'], String(Math.ceil(p.hp)));
    this.css('hpw', e['hp-fill'], 'width', (100 * p.hp / p.maxHp).toFixed(1) + '%');
    this.cls('hplow', e['hp-bar'], 'low', p.hp / p.maxHp < 0.3 && p.hp > 0);
    this.css('stw', e['st-fill'], 'width', (100 * p.stamina / PLAYER.stamina).toFixed(0) + '%');
    this.text('money', e['money-text'], String(g.player.money));   // 金币是全队共用的，存在 g.player 上
    let wt = '', lt = '';
    if (g.phase === 'intermission') {
      wt = g.wave === 0 ? '准备战斗' : `第 ${g.wave} 波完成`;
      lt = `下一波 ${Math.max(1, Math.ceil(g.phaseT))} 秒 · B 商店 · Enter 立即开始`;
    } else if (g.phase === 'wave') { wt = `第 ${g.wave} 波`; lt = `剩余 ${g.remaining}`; }
    else if (g.phase === 'cleared') { wt = '清场！'; lt = ''; }
    this.text('wave', e['wave-text'], wt); this.text('left', e['left-text'], lt);

    const wi = p.weapon, w = WEAPONS[wi];
    this.text('wname', e['ammo-name'], `${w.name}  Lv.${p.level[wi]}`);
    this.text('ammo', e['ammo-num'], fmt(p.ammo[wi]));
    for (let i = 0; i < this.slots.length; i++) {
      const s = this.slots[i], key = (p.owned[i] ? 'o' : '') + (i === wi ? 'a' : '') + (p.ammo[i] <= 0 ? 'e' : '') + p.level[i] + '|' + p.ammo[i];
      if (key !== s.key) {
        s.key = key;
        s.el.className = 'slot' + (p.owned[i] ? ' owned' : '') + (i === wi ? ' active' : '') + (p.ammo[i] <= 0 ? ' empty' : '');
        s.am.textContent = p.owned[i] ? fmt(p.ammo[i]) : '';
      }
    }
    const st = p.wstats[wi];   // 客人是自己的武器等级，不是房主的
    const gap = (5 + (st.spread || 0.03) * 380 + p.recoil * 7).toFixed(0) + 'px';
    if (this.c.gapv !== gap) { this.c.gapv = gap; e.crosshair.style.setProperty('--gap', gap); }

    const b = g.boss;
    const bossOn = !!b && b.state !== Z.DYING;
    this.cls('boss', e.boss, 'hidden', !bossOn);
    if (bossOn) this.css('bossw', e['boss-fill'], 'width', (100 * Math.max(0, b.hp) / b.maxHp).toFixed(1) + '%');

    if (t.banner > 0) { t.banner -= dt; if (t.banner <= 0) e.banner.classList.remove('show'); }
    if (t.toast > 0) { t.toast -= dt; if (t.toast <= 0) e.toast.classList.remove('show'); }
    if (t.hit > 0) { t.hit -= dt; if (t.hit <= 0) e.hitmarker.style.opacity = 0; }
    if (t.vig > 0 || p.hp / p.maxHp < 0.3) {
      t.vig = Math.max(0, t.vig - dt * 1.6);
      const low = p.hp > 0 && p.hp / p.maxHp < 0.3 ? 0.25 + 0.12 * Math.sin(g.time * 6) : 0;
      this.css('vig', e.vignette, 'opacity', (Math.max(t.vig, low) * this.flashK).toFixed(2));
    } else this.css('vig', e.vignette, 'opacity', '0');
    this.cls('lock', e.lockhint, 'hidden', !(opts.playing && opts.needLock));

    t.map -= dt;
    if (t.map <= 0) { t.map = 0.12; this.drawMap(g, opts.yaw, opts.my | 0); }   // 小地图每秒刷新约 8 次
    this.cls('perf', e.perf, 'hidden', !opts.showPerf);
    if (opts.showPerf && opts.perf) this.text('perft', e.perf, opts.perf);
  }

  // 皮肤商店的点击事件
  bindSkins() {
    this.skinsPanel.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.id === 'skins-close') { if (this.onSkinsClose) this.onSkinsClose(); return; }
      if (b.dataset.kind && this.onSkin) this.onSkin(b.dataset.kind, b.dataset.id);
    });
    this.onSkin = null; this.onSkinsClose = null;
  }

  // 局外皮肤商店。meta: { wallet, owned, guns, skin, gun }
  renderSkins(meta, msg = '') {
    const hex = v => '#' + v.toString(16).padStart(6, '0');
    const card = (kind, s, owned, on) => {
      const cols = kind === 'skin' ? [s.shirt, s.vest, s.helm, s.pants] : [s.body, s.dark, s.accent];
      const sw = cols.map(c => `<i style="background:${hex(c)}"></i>`).join('');
      const btn = on ? '<button class="buy" disabled>使用中</button>'
        : owned ? `<button class="buy" data-kind="${kind}" data-id="${s.id}">装备</button>`
        : `<button class="buy" data-kind="${kind}" data-id="${s.id}" ${meta.wallet >= s.price ? '' : 'disabled'}>购买 ${s.price} 勋章</button>`;
      return `<div class="card ${owned ? 'owned' : ''}"><div class="card-top"><span class="name">${s.name}</span><span class="sw">${sw}</span></div>${btn}</div>`;
    };
    const h = [`<div class="shop-head"><h2>皮肤商店</h2><div class="shop-info"><span class="money">🎖 ${meta.wallet} 勋章</span></div></div>`,
      '<p class="sub" style="margin:0 0 10px;text-align:left">每局结算时按"局内金币的 10% + 波数 × 20"发放勋章。皮肤和枪皮肤永久保留。</p>',
      '<div class="shop-grid">'];
    for (const s of SKINS) h.push(card('skin', s, meta.owned.includes(s.id), meta.skin === s.id));
    h.push('</div><div class="shop-grid" style="margin-top:9px">');
    for (const s of GUN_SKINS) h.push(card('gun', s, meta.guns.includes(s.id), meta.gun === s.id));
    h.push(`</div><div class="shop-foot"><span id="shop-msg">${esc(msg)}</span><button id="skins-close" class="primary">返回</button></div>`);
    this.skinsPanel.innerHTML = h.join('');
  }
  lobbyStatus(text, canStart) {
    $('lobby-status').textContent = text;
    $('btn-lobby-start').classList.toggle('hidden', !canStart);
  }
  pauseNote(text) {
    $('pause-note').textContent = text;
    $('btn-resume').classList.toggle('hidden', text === '房主已暂停');
  }

  renderShop(g, msg = '', who = 0) {
    const s = g.getShop(who), h = [];
    h.push(`<div class="shop-head"><h2>补给商店</h2><div class="shop-info"><span class="money">💰 ${s.money}</span><span class="hp">❤ ${Math.ceil(s.hp)}/${s.maxHp}</span></div></div>`);
    h.push('<div class="shop-grid">');
    for (const w of s.weapons) {
      const pips = Array.from({ length: w.maxLevel }, (_, k) => `<i class="${k < w.level ? 'on' : ''}"></i>`).join('');
      const btn = w.cost <= 0
        ? '<button class="buy" disabled>已满级</button>'
        : `<button class="buy" data-kind="weapon" data-id="${w.index}" ${w.affordable ? '' : 'disabled'}>${w.owned ? '升级' : '购买'} $${w.cost}</button>`;
      h.push(`<div class="card ${w.owned ? 'owned' : ''}"><div class="card-top"><span class="icon">${w.icon}</span><span class="name">${w.name}</span><span class="pips">${pips}</span></div><div class="desc">${w.desc}</div><div class="stats">${statsLine(w)}</div>${btn}</div>`);
    }
    h.push('</div><div class="shop-passives">');
    for (const p of s.passives) {
      const pips = Array.from({ length: p.maxLevel }, (_, k) => `<i class="${k < p.level ? 'on' : ''}"></i>`).join('');
      const btn = p.cost <= 0
        ? '<button class="buy" disabled>已满级</button>'
        : `<button class="buy" data-kind="passive" data-id="${p.id}" ${p.affordable ? '' : 'disabled'}>升级 $${p.cost}</button>`;
      h.push(`<div class="card ${p.level > 0 ? 'owned' : ''}"><div class="card-top"><span class="name">${p.name}</span><span class="pips">${pips}</span></div><div class="desc">${p.desc}</div>${btn}</div>`);
    }
    const m = s.medkit;
    h.push(`<div class="card"><div class="card-top"><span class="icon">🩹</span><span class="name">急救包</span></div><div class="desc">立即回满生命</div><button class="buy" data-kind="medkit" ${m.affordable ? '' : 'disabled'}>购买 $${m.cost}</button></div>`);
    h.push(`</div><div class="shop-foot"><span id="shop-msg">${esc(msg)}</span><button id="shop-close" class="primary">继续战斗 (Enter)</button></div>`);
    this.shopPanel.innerHTML = h.join('');
  }

  renderOver(g, best, isBest, gain = 0) {
    const p = g.player, mm = Math.floor(g.time / 60), ss = String(Math.floor(g.time % 60)).padStart(2, '0');
    this.overPanel.innerHTML = `<h2>你倒下了</h2>
      <div class="over-stats"><div><b>${Math.max(1, g.wave)}</b><span>坚持到第几波</span></div><div><b>${p.kills}</b><span>击杀</span></div>
      <div><b>${mm}:${ss}</b><span>存活时间</span></div><div><b>${p.earned}</b><span>累计金币</span></div></div>
      ${isBest ? '<p class="newbest">新纪录！</p>' : `<p class="bestline">最佳纪录：第 ${best.wave} 波 · ${best.kills} 击杀</p>`}
      <p class="bestline">本局获得 🎖 ${gain} 勋章</p>
      <button id="btn-again" class="primary">再来一局</button><button id="btn-over-menu">返回主菜单</button>`;
  }
}

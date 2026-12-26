// 入口：状态机（菜单/大厅/游戏/暂停/商店/结算）、输入、主循环、画质自适应、联机、局外皮肤。
import { Game, makeInput, Z } from './sim/game.js';
import { Bot } from './sim/bot.js';
import { snapshot, applySnapshot, interpolate, applyGuestInput } from './sim/netcode.js';
import { Net } from './net.js';
import { View } from './render/view.js';
import { Sfx } from './audio.js';
import { UI } from './ui.js';
import { WEAPONS, DIFFICULTY, ZTYPES, SKINS, GUN_SKINS, META, isDifficulty } from './config.js';

const $ = id => document.getElementById(id);
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

// ---------- 本地存储：任何异常都吞掉，存档不可用也不影响游戏 ----------
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 无痕模式等 */ } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } },
};
const K_SET = 'zc3d.settings.v1', K_BEST = 'zc3d.best.v1', K_RUN = 'zc3d.run.v1', K_META = 'zc3d.meta.v1';

function loadSettings() {
  const d = { sens: 1, fov: 75, volume: 0.6, quality: 'auto', camera: 'tps', difficulty: 1, showFps: false, invertY: false,
    bob: 0, shake: 0, tunnel: true, softFlash: true, round: true };
  const s = store.get(K_SET, null);
  if (!s || typeof s !== 'object') return d;
  const num = (v, lo, hi, def) => (typeof v === 'number' && Number.isFinite(v) ? clamp(v, lo, hi) : def);
  d.sens = num(s.sens, 0.2, 3, d.sens); d.fov = num(s.fov, 60, 100, d.fov); d.volume = num(s.volume, 0, 1, d.volume);
  if (['auto', 'low', 'medium', 'high'].includes(s.quality)) d.quality = s.quality;
  if (s.camera === 'fps' || s.camera === 'tps') d.camera = s.camera;
  if (isDifficulty(s.difficulty)) d.difficulty = s.difficulty;
  d.showFps = !!s.showFps; d.invertY = !!s.invertY;
  // 防眩晕：旧存档里没有这几项，按最舒适的值生效（镜头不晃、不震、减弱闪烁、收窄边缘视野、圆润模型）
  d.bob = num(s.bob, 0, 1, d.bob); d.shake = num(s.shake, 0, 1, d.shake);
  d.tunnel = s.tunnel === undefined ? d.tunnel : !!s.tunnel;
  d.softFlash = s.softFlash === undefined ? d.softFlash : !!s.softFlash;
  d.round = s.round === undefined ? d.round : !!s.round;
  return d;
}

// 局外数据：勋章钱包、已拥有的皮肤。逐项校验，损坏就回退到默认值。
function loadMeta() {
  const d = { wallet: 0, owned: [SKINS[0].id], guns: [GUN_SKINS[0].id], skin: SKINS[0].id, gun: GUN_SKINS[0].id };
  const m = store.get(K_META, null);
  if (!m || typeof m !== 'object') return d;
  if (Number.isFinite(m.wallet) && m.wallet >= 0) d.wallet = Math.floor(m.wallet);
  if (Array.isArray(m.owned)) d.owned = SKINS.filter(s => s.price === 0 || m.owned.includes(s.id)).map(s => s.id);
  if (Array.isArray(m.guns)) d.guns = GUN_SKINS.filter(s => s.price === 0 || m.guns.includes(s.id)).map(s => s.id);
  if (d.owned.includes(m.skin)) d.skin = m.skin;
  if (d.guns.includes(m.gun)) d.gun = m.gun;
  return d;
}

function showError(msg) {
  const el = $('error');
  el.textContent = '出错了：' + msg;
  el.classList.remove('hidden');
}
window.addEventListener('error', e => showError(`${e.message} (${e.filename ? e.filename.split('/').pop() : ''}:${e.lineno})`));
window.addEventListener('unhandledrejection', e => showError(String((e.reason && e.reason.message) || e.reason)));

// ---------- 初始化 ----------
const canvas = $('c');
let view;
try { view = new View(canvas); } catch (e) {
  showError('无法初始化 WebGL：' + e.message + '。请使用新版 Chrome / Edge，并确认浏览器已开启硬件加速。');
  throw e;
}
const ui = new UI();
const sfx = new Sfx();
// 联机时客人由网络消息触发开局，那一下不算用户手势，AudioContext 会一直处于 suspended。
// 任何一次真实点击/按键都补一次 unlock，否则客人可能整局都没有声音。
window.addEventListener('pointerdown', () => sfx.unlock(), { capture: true, passive: true });
window.addEventListener('keydown', () => sfx.unlock(), { capture: true });
let settings = loadSettings();
const meta = loadMeta();
const saveSettings = () => store.set(K_SET, settings);
const saveMeta = () => store.set(K_META, meta);
const skinIndex = () => Math.max(0, SKINS.findIndex(s => s.id === meta.skin));
const gunIndex = () => Math.max(0, GUN_SKINS.findIndex(s => s.id === meta.gun));

let state = 'menu';                 // menu | lobby | playing | paused | shop | dead
let game = new Game({ difficulty: settings.difficulty });
let bot = null;                     // 自动演示（调试/测试用）
let yaw = Math.PI, pitch = -0.12, camMode = settings.camera;
let locked = false, lockFails = 0, lockFailT = 0, noLock = false;
const keys = new Set();
let mouseDown = false, firePressed = false, detonatePressed = false, pendingSwitch = -1, cycle = 0;
const input = makeInput();
// 联机
let net = null, myIndex = 0, guestIn = null, guestSkin = 0, guestGun = 0, guestInT = 0;
let snapT = 0, snapInterval = 50, snapAcc = 0, inAcc = 0, pendFp = false, pendSw = -1, pendCy = 0, pendDet = false, remotePause = false;
let runSaved = false;               // K_RUN 是否属于当前这一局（中途退出结算时要删掉，避免同一局重复发勋章）
let iceOverride = null;            // 测试用：{ servers, policy }
const me = () => game.ps[myIndex] || game.player;

// 画质档位：自动模式从"高"起步，帧率持续偏低时逐级下调
const Q = {
  low: { pr: 0.75, shadows: false, blob: true, particles: 0.5 },
  medium: { pr: 1, shadows: false, blob: true, particles: 0.8 },
  high: { pr: 2, shadows: true, blob: false, particles: 1 },      // pr 是像素比上限：高画质在高分屏上按原生分辨率渲染
};
let autoLevel = 2;
function applyQuality() {
  const q = settings.quality === 'auto' ? [Q.low, Q.medium, Q.high][autoLevel] : (Q[settings.quality] || Q.medium);
  view.setQuality(q);
}
function applySettings() {
  view.setFov(settings.fov);
  sfx.setVolume(settings.volume);
  applyQuality();
  view.setComfort({ bob: settings.bob, shake: settings.shake, flash: settings.softFlash ? 0.3 : 1, round: settings.round });
  ui.flashK = settings.softFlash ? 0.45 : 1;
}

view.setWorld(game.world);
ui.buildMap(game.world);

// ---------- 流程 ----------
function refreshMenu() {
  const run = store.get(K_RUN, null);
  const ok = !!run && typeof run === 'object' && run.v === 1 && run.wave > 0;
  const btn = $('btn-continue');
  btn.classList.toggle('hidden', !ok);
  if (ok) btn.textContent = `继续游戏（第 ${run.wave} 波后）`;
  const best = store.get(K_BEST, null);
  $('best').textContent = best && best.wave ? `最佳纪录：第 ${best.wave} 波 · ${best.kills} 击杀 · 🎖 ${meta.wallet} 勋章` : `🎖 ${meta.wallet} 勋章`;
  document.querySelectorAll('.diff button').forEach(b => b.classList.toggle('on', +b.dataset.diff === settings.difficulty));
}
function saveRun() {
  // 只在波次边界存档。波次中途存档会丢掉当前波次所有僵尸，继续游戏时等于直接跳过这一波。
  if (!net && game.wave > 0 && (game.phase === 'intermission' || game.phase === 'cleared')) {
    store.set(K_RUN, game.serialize());
    runSaved = true;
  }
}
// 局外结算：每局只发一次勋章（阵亡或中途退出时结算）
function settle() {
  if (game.settled || game.wave < 1) return 0;
  game.settled = true;
  const gain = Math.floor(game.player.earned * META.coinRate) + game.wave * META.perWave;
  meta.wallet += gain; saveMeta();
  return gain;
}
function begin(g, role = 0) {
  game = g; myIndex = role; bot = null;
  yaw = Math.PI; pitch = -0.12; camMode = settings.camera;
  const who = me();
  who.skin = skinIndex(); who.gun = gunIndex();
  snapT = 0; snapAcc = 0; inAcc = 0; pendFp = false; pendSw = -1; pendCy = 0; pendDet = false; guestIn = null; guestInT = 0; remotePause = false;
  resetLockState();
  runSaved = false; shopSig = '';
  view.fx.clear(); view.shake = 0; view.muzzleT = 0; view.boomT = 0;
  ui.clearTransient(); ui.show(null); ui.setHud(true);
  ui.hint('WASD 移动 · 鼠标瞄准 · 左键射击 · Q/E 或滚轮换枪 · V 切换视角 · Shift 冲刺');
  hintT = 14;
  state = 'playing';
  sfx.unlock();
  requestLock();
  govWarm = 4; govT = 0; govFrames = 0; govBad = 0;
}
function startNew() {
  sfx.unlock();
  settle();                         // 从暂停菜单点“重新开始”也算中途退出，照样结算
  // 联机局的“再来一局”开的是单人新局：K_RUN 里是玩家之前的单机进度，不属于本局，不能删
  const keepOldSave = !!net && !runSaved;
  netLeave();
  if (!keepOldSave) store.del(K_RUN);
  runSaved = false;
  begin(new Game({ difficulty: settings.difficulty }), 0);
}
function continueRun() {
  const s = store.get(K_RUN, null);
  if (!s || typeof s !== 'object' || s.v !== 1) return startNew();
  const g = new Game({ difficulty: settings.difficulty, save: s });
  if (g.wave <= 0) return startNew();
  netLeave();
  begin(g, 0);
  runSaved = true;                  // 当前这局就是从 K_RUN 恢复出来的
}
function pause() {
  if (state !== 'playing') return;
  // 联机时暂停由房主统一控制并广播给客人；客人本地暂停会让房主继续模拟，双方状态和计时都会错位。
  if (net && net.role === 'guest') { ui.toast('联机中由房主暂停', 1800); return; }
  state = 'paused';
  clearInput(); exitLock();
  saveRun();
  ui.pauseNote(net && net.role === 'host' ? '已暂停，队友也会暂停' : '');
  ui.show('pause');
  if (net && net.role === 'host') net.sendCtrl({ t: 'pause', on: true });
}
function resume() {
  if (state !== 'paused' || remotePause) return;
  state = 'playing';
  ui.show(null);
  sfx.unlock();
  requestLock();
  if (net && net.role === 'host') net.sendCtrl({ t: 'pause', on: false });
}
function openShop() {
  if (state !== 'playing') return;
  if (game.phase !== 'intermission') { ui.toast('只能在两波之间购物'); sfx.deny(); return; }
  if (net && net.role === 'guest') { net.sendCtrl({ t: 'shopReq', on: true }); return; }   // 客人请求房主一起打开商店
  state = 'shop';
  clearInput(); exitLock();
  game.shopReady = false;
  saveRun();
  ui.renderShop(game, '', myIndex);
  ui.show('shop');
  if (net && net.role === 'host') net.sendCtrl({ t: 'shop', on: true });
}
function closeShop() {
  if (state !== 'shop') return;
  if (net && net.role === 'guest') { net.sendCtrl({ t: 'shopReq', on: false }); return; }
  state = 'playing';
  ui.show(null);
  saveRun();
  requestLock();
  if (net && net.role === 'host') net.sendCtrl({ t: 'shop', on: false });
}
function gameOver() {
  if (state === 'dead') return;
  state = 'dead';
  clearInput(); exitLock();
  // 只删除属于本局的存档：联机局不写 K_RUN，里面可能是玩家之前的单机进度
  if (runSaved) { store.del(K_RUN); runSaved = false; }
  const p = game.player, best = store.get(K_BEST, null) || { wave: 0, kills: 0 };
  const isBest = game.wave > (best.wave || 0);
  if (isBest) store.set(K_BEST, { wave: game.wave, kills: p.kills, time: Math.round(game.time) });
  const gain = settle();
  ui.hint('');
  ui.renderOver(game, best, isBest, gain);
  ui.show('over');
  if (net && net.role === 'host') net.sendCtrl({ t: 'over' });
}
function toMenu() {
  const hadRunSave = runSaved;
  settle();
  // 已经结算的存档必须删掉：否则“返回主菜单 → 继续游戏 → 再返回主菜单”会反复发放同一局的勋章。
  // 联机局不会写 K_RUN，保留玩家之前的单机存档（hadRunSave=false）。
  if (hadRunSave) store.del(K_RUN);
  runSaved = false;
  netLeave();
  state = 'menu';
  clearInput(); exitLock();
  game = new Game({ difficulty: settings.difficulty });
  view.fx.clear(); view.shake = 0;
  ui.hint(''); ui.setHud(false);
  refreshMenu();
  ui.show('menu');
}
let settingsReturn = 'menu', helpReturn = 'menu';
function openSettings(from) { settingsReturn = from; syncSettingsUI(); ui.show('settings'); }
function openHelp(from) { helpReturn = from; ui.show('help'); }
function openSkins() { ui.renderSkins(meta, ''); ui.show('skins'); }

// ---------- 联机 ----------
function openLobby() {
  if (!Net.supported()) {
    ui.toast('联机需要先运行 node server.mjs，再从它给出的网址打开页面', 4500);
    sfx.deny();
    return;
  }
  netLeave();
  state = 'lobby';
  ui.lobbyStatus('');
  ui.show('lobby');
}
function netLeave() {
  if (net) { net.close(); net = null; }
  remotePause = false; guestIn = null;
}
function netStart(role, room) {
  netLeave();
  net = new Net({
    onStatus: t => ui.lobbyStatus(t, false),
    onOpen: () => {
      const base = role === 'host' ? '队友已连接，可以开始了' : '已连接，等待房主开始…';
      ui.lobbyStatus(base, role === 'host');
      if (role !== 'host') net.sendCtrl({ t: 'hello', skin: skinIndex(), gun: gunIndex() });
      // 连接建立后告诉玩家走的是哪条路：直连、STUN 穿透还是 TURN 中继
      setTimeout(async () => { const p = net && await net.path(); if (p) ui.lobbyStatus(`${base}（${pathName(p)}）`, role === 'host'); }, 1500);
    },
    onCtrl: m => onCtrl(m),
    onState: raw => onState(raw),
    onClose: reason => onPeerClose(reason),
    ice: iceOverride,
  });
  net.connect(role, room);
}
const pathName = p => {
  const t = [p.local, p.remote];
  const via = t.includes('relay') ? '经 TURN 中继' : (t.includes('srflx') || t.includes('prflx')) ? 'STUN 穿透' : '局域网直连';
  return via + (p.rtt ? `，延迟 ${Math.round(p.rtt * 1000)} ms` : '');
};
function hostStart() {
  if (!net || net.role !== 'host' || !net.open) return;
  net.sendCtrl({ t: 'start', difficulty: settings.difficulty });
  const g = new Game({ difficulty: settings.difficulty, coop: true });
  begin(g, 0);
  g.p2.skin = guestSkin; g.p2.gun = guestGun;
}
function onPeerClose(reason) {
  const wasHost = net && net.role === 'host';
  net = null; remotePause = false; guestIn = null;
  if (state === 'lobby') ui.lobbyStatus(reason + '，请重试', false);
  else if (wasHost && (state === 'playing' || state === 'shop' || state === 'paused')) {
    // 队友掉线：房主把二号玩家移出战场，继续独自战斗，而不是把整局丢掉
    if (game.p2) { game.p2 = null; game.ps = [game.player]; ui.toast('队友已断开连接，你继续独自战斗', 3500); }
  } else if (state === 'dead') {
    // 结算界面的“再来一局”只能开局单人对局并会关闭联机；至少让另一侧知道队友已经离开
    ui.toast(reason, 3500);
  } else if (state !== 'menu') { ui.toast(reason, 3500); toMenu(); }
}
// 客人发来的输入是网络数据：在 sim/netcode.js 里统一归一化、限幅和校验
function setGuestInput(i) {
  if (guestIn && applyGuestInput(guestIn, i)) guestInT = performance.now();
}
function packInput(inp, fp, sw, cy, det = false) {
  const r = (v, k) => Math.round(v * k) / k;
  return [r(inp.mx, 100), r(inp.mz, 100), inp.sprint ? 1 : 0, inp.fire ? 1 : 0, fp ? 1 : 0,
    r(inp.ax, 100), r(inp.ay, 100), r(inp.az, 100), r(inp.adx, 1000), r(inp.ady, 1000), r(inp.adz, 1000), sw, cy, det ? 1 : 0];
}
function guestShop(on) {
  if (on && state !== 'shop') {
    state = 'shop';
    clearInput(); exitLock();
    ui.renderShop(game, '', myIndex);
    ui.show('shop');
  } else if (!on && state === 'shop') {
    state = 'playing';
    ui.show(null);
    requestLock();
  }
}
function guestPause(on) {
  remotePause = on;
  if (on && (state === 'playing' || state === 'shop')) {
    state = 'paused';
    clearInput(); exitLock();
    ui.pauseNote('房主已暂停');
    ui.show('pause');
  } else if (!on && state === 'paused') {
    state = 'playing';
    ui.show(null);
    requestLock();
  }
}
function onCtrl(m) {
  if (!m || typeof m !== 'object' || !net) return;
  const host = net.role === 'host';
  switch (m.t) {
    case 'hello':
      // 房主已在局中（队友刷新页面后重加房间等）：无法中途加入，明确告知，避免客人卡在“等待房主开始”
      if (host && state !== 'lobby') { net.sendCtrl({ t: 'busy' }); break; }
      guestSkin = clamp(m.skin | 0, 0, SKINS.length - 1); guestGun = clamp(m.gun | 0, 0, GUN_SKINS.length - 1); break;
    case 'busy': if (!host) { netLeave(); state = 'lobby'; clearInput(); exitLock(); ui.setHud(false); ui.show('lobby'); ui.lobbyStatus('房主正在游戏中，无法加入', false); } break;
    case 'in': if (host) { if (!guestIn) guestIn = makeInput(); setGuestInput(m.i); } break;
    case 'buy':
      if (host) {
        const r = game.buy(m.kind, m.id, 1);
        if (state === 'shop') ui.renderShop(game, r.ok ? '' : r.msg, myIndex);
        if (net) net.sendCtrl({ t: 'buyResult', ok: r.ok, msg: r.msg });
      }
      break;
    case 'buyResult': {
      if (host || state !== 'shop') break;
      const known = ['金币不足', '已满级', '倒下时不能购物', '只能在两波之间购物', '无效商品'];
      ui.renderShop(game, m.ok ? '' : (known.includes(m.msg) ? m.msg : '购买失败'), myIndex);
      break;
    }
    case 'shopReq': if (host) { if (m.on) openShop(); else closeShop(); } break;
    case 'shop': if (!host) guestShop(!!m.on); break;
    case 'start':
      if (!host && (state === 'lobby' || state === 'menu')) { const g = new Game({ difficulty: m.difficulty }); g.enableCoop(); begin(g, 1); }
      break;
    case 'ev':
      // 暂停/阵亡/菜单时不要把事件塞进队列；否则客人本地暂停期间房主继续打，事件会越积越多，恢复时一次性回放。
      if (!host && Array.isArray(m.e) && (state === 'playing' || state === 'shop')) {
        for (const e of m.e) if (e && typeof e.type === 'string') game.events.push(e);
      }
      break;
    case 'pause': if (!host) guestPause(!!m.on); break;
    case 'over': if (!host && state !== 'dead') gameOver(); break;
    default: break;
  }
}
function onState(raw) {
  if (!net || net.role !== 'guest' || (state !== 'playing' && state !== 'shop')) return;
  let s;
  try { s = JSON.parse(raw); } catch (e) { return; }
  if (!applySnapshot(game, s)) return;
  const now = performance.now();
  if (snapT) snapInterval = clamp(now - snapT, 16, 200);
  snapT = now;
}

// ---------- 输入 ----------
const GAME_KEYS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space', 'ShiftLeft', 'ShiftRight',
  'KeyQ', 'KeyE', 'KeyV', 'KeyB', 'KeyP', 'KeyR', 'Tab', 'Enter']);
function clearInput() { keys.clear(); mouseDown = false; firePressed = false; detonatePressed = false; pendingSwitch = -1; cycle = 0; }
function resetLockState() { lockFails = 0; lockFailT = 0; }

function requestLock() {
  if (noLock) return;
  if (!canvas.requestPointerLock) { noLock = true; return; }
  // 房主开始、客人收到 start/shop/pause 消息等网络回调里调用没有用户手势，浏览器必然拒绝；
  // 这种失败不能算进降级次数，等用户点一下画面再锁即可。
  if (navigator.userActivation && !navigator.userActivation.isActive) return;
  try {
    const r = canvas.requestPointerLock();
    if (r && typeof r.catch === 'function') r.catch(lockFailed);
  } catch (e) { lockFailed(); }
}
function lockFailed() {
  if (locked || noLock) return;
  // 浏览器在按 Esc 退出后约 1 秒内会拒绝再次锁定；只统计短时间内的连续失败，避免跨局累计
  const now = performance.now();
  if (now - lockFailT > 2000) lockFails = 0;
  lockFailT = now;
  if (++lockFails >= 3) { noLock = true; ui.toast('鼠标锁定不可用，已改用普通鼠标模式', 3200); }
}
function exitLock() {
  try { if (document.pointerLockElement === canvas && document.exitPointerLock) document.exitPointerLock(); } catch (e) { /* ignore */ }
}
document.addEventListener('pointerlockchange', () => {
  locked = document.pointerLockElement === canvas;
  if (locked) lockFails = 0;
  else if (state === 'playing' && !noLock && !bot) pause();
});

window.addEventListener('keydown', e => {
  // 自动重复只对“按住移动/开火”有意义，而这两个读的是 keys/mouseDown；其余的重复事件
  // 会让刚打开的商店被 B 立刻关掉、刚暂停的游戏被 P 立刻恢复。
  if (e.repeat) return;
  if (e.code === 'F3') { e.preventDefault(); settings.showFps = !settings.showFps; saveSettings(); return; }
  if (state === 'playing') {
    if (GAME_KEYS.has(e.code) || /^Digit\d$/.test(e.code)) e.preventDefault();
    keys.add(e.code);
    if (e.code === 'KeyV') { camMode = camMode === 'fps' ? 'tps' : 'fps'; ui.toast(camMode === 'fps' ? '第一人称' : '第三人称', 900); }
    else if (e.code === 'KeyB') openShop();
    else if (e.code === 'KeyP' || e.code === 'Escape') pause();
    else if (e.code === 'Enter') { if (game.phase === 'intermission') game.phaseT = Math.min(game.phaseT, 0.3); }
    else if (e.code === 'KeyR') detonatePressed = true;
    else if (e.code === 'KeyQ') cycle = -1;
    else if (e.code === 'KeyE') cycle = 1;
    else if (/^Digit\d$/.test(e.code)) { const n = +e.code.slice(5); pendingSwitch = n === 0 ? 9 : n - 1; }
  } else if (state === 'shop') {
    if (e.code === 'Enter' || e.code === 'KeyB' || e.code === 'Escape') { e.preventDefault(); closeShop(); }
  } else if (state === 'paused') {
    if (e.code === 'KeyP') resume();
  }
});
window.addEventListener('keyup', e => keys.delete(e.code));
window.addEventListener('blur', () => { clearInput(); if (state === 'playing' && !bot) pause(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) { clearInput(); if (state === 'playing' && !bot) pause(); } });

canvas.addEventListener('mousedown', e => {
  if (state !== 'playing') return;
  e.preventDefault();
  if (!locked && !noLock) { requestLock(); return; }
  if (e.button === 0) { mouseDown = true; firePressed = true; }
});
window.addEventListener('mouseup', e => { if (e.button === 0) mouseDown = false; });
document.addEventListener('mousemove', e => {
  if (state !== 'playing' || (!locked && !noLock)) return;
  const mx = clamp(e.movementX || 0, -250, 250), my = clamp(e.movementY || 0, -250, 250);   // 个别浏览器会冒出巨大的跳变
  yaw -= mx * 0.0022 * settings.sens;
  pitch = clamp(pitch - my * 0.0022 * settings.sens * (settings.invertY ? -1 : 1), -1.3, 1.3);
});
window.addEventListener('wheel', e => {
  if (state !== 'playing') return;
  e.preventDefault();
  if (e.deltaY !== 0) cycle = e.deltaY > 0 ? 1 : -1;
}, { passive: false });
window.addEventListener('contextmenu', e => { if (state === 'playing') e.preventDefault(); });
function onResize() {
  view.resize();
  ui.setScale(clamp(Math.min(window.innerWidth / 1280, window.innerHeight / 720), 0.5, 1.15));
}
window.addEventListener('resize', onResize);
onResize();
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); if (state === 'playing') pause(); ui.toast('图形上下文丢失，正在恢复…', 3000); });

function sampleInput() {
  const f = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0);
  const r = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0);
  const sy = Math.sin(yaw), cy = Math.cos(yaw);
  input.mx = sy * f - cy * r; input.mz = cy * f + sy * r;     // 前向 (sin,cos)，右向 (-cos,sin)
  input.sprint = keys.has('ShiftLeft') || keys.has('ShiftRight');
  input.fire = mouseDown; input.firePressed = firePressed; input.detonate = detonatePressed;
  view.aim(input);
  input.switchTo = pendingSwitch; input.cycle = cycle;
  firePressed = false; detonatePressed = false; pendingSwitch = -1; cycle = 0;
  return input;
}

// ---------- 模拟层事件 → 画面特效 / 音效 / HUD ----------
function handleEvents() {
  const evs = game.events;
  if (!evs.length) return;
  const mine = e => e.who === undefined || e.who === myIndex;   // 只对自己角色的提示生效
  for (let i = 0; i < evs.length; i++) {
    const e = evs[i];
    try {
      switch (e.type) {
        case 'shot': { const w = WEAPONS[e.weapon]; if (w) sfx.shot(w.id); if (mine(e)) view.shot(); break; }
        case 'throw': sfx.throwSfx(); break;
        case 'hit': { const T = ZTYPES[e.ztype]; if (!T) break; view.fx.blood(e.x, e.y, e.z, e.dx, e.dz, e.kill, T.boss); sfx.hit(e.kill, e.head); if (mine(e)) ui.hit(e.kill); break; }
        case 'zdie': { const T = ZTYPES[e.ztype]; if (!T) break; view.fx.bloodPool(e.x, e.z, T.radius); sfx.zdie(e.x, e.z, T.boss); break; }
        case 'explosion': view.fx.explosion(e.x, e.y, e.z, e.r); sfx.explosion(e.x, e.z, e.r); view.boom(e.x, e.y, e.z, e.r); break;
        case 'rail': view.fx.beam(e.x, e.y, e.z, e.ex, e.ey, e.ez); break;
        case 'spark': view.fx.sparks(e.x, e.y, e.z); break;
        case 'coin': sfx.coin(); break;
        case 'hurt': if (mine(e)) { sfx.hurt(); ui.hurt(e.dmg, e.sx, e.sz, yaw); view.shake = Math.min(1.5, view.shake + 0.5); } break;
        case 'empty': sfx.empty(); if (mine(e)) ui.toast('弹药耗尽，已切换到手枪'); break;
        case 'switch': sfx.swap(); break;
        case 'place': sfx.place(); break;
        case 'denied': if (mine(e)) { sfx.deny(); ui.toast(e.msg); } break;
        case 'detonate': sfx.ui(); break;
        case 'waveStart': ui.banner(`第 ${e.wave} 波`, e.boss ? '僵尸王来袭！' : ''); sfx.horn(); break;
        case 'waveClear': ui.banner('清场！', `奖励 $${e.bonus}`); sfx.clear(); break;
        case 'bossSpawn': case 'bossCharge': sfx.roar(); break;
        case 'bossDead': ui.banner('僵尸王倒下了', '', 2600); break;
        case 'fireball': sfx.fireball(e.x, e.z); break;
        case 'fireImpact': view.fx.fireImpact(e.x, e.z); sfx.fireImpact(e.x, e.z); break;
        case 'beep': sfx.beep(e.x, e.z); break;
        case 'bounce': sfx.bounce(e.x, e.z); break;
        case 'wallHit': view.fx.debris(e.x, e.z, 0.35, 0.38, 0.42); sfx.thud(e.x, e.z); break;
        case 'wallBreak': view.fx.debris(e.x, e.z, 0.35, 0.38, 0.42); sfx.crash(e.x, e.z); break;
        case 'buy': sfx.buy(); break;
        case 'dead': if (mine(e)) sfx.dead(); break;
        case 'down': if (mine(e)) ui.banner('你倒下了', `${Math.ceil(me().respawnT)} 秒后复活（武器全丢）`, 2600); break;
        case 'revive': if (mine(e)) ui.banner('复活', '只剩手枪，队友还在战斗', 2000); break;
        default: break;
      }
    } catch (err) { /* 对面发来的畸形事件不能冻结本机 */ }
  }
  evs.length = 0;
}

// ---------- 画质自适应 ----------
let govT = 0, govFrames = 0, govBad = 0, govWarm = 4;
function governor(dt) {
  if (settings.quality !== 'auto' || autoLevel === 0) return;
  if (govWarm > 0) { govWarm -= dt; return; }
  govT += dt; govFrames++;
  if (govT < 2.5) return;
  const f = govFrames / govT;
  govT = 0; govFrames = 0;
  if (f < 42) {
    if (++govBad >= 2) {     // 连续两个统计窗口（约 5 秒）都低于 42 帧才降档
      autoLevel--; govBad = 0; govWarm = 3;
      applyQuality();
      ui.toast('帧率偏低，已自动降低画质', 2600);
    }
  } else govBad = 0;
}

// ---------- 主循环 ----------
let last = performance.now(), fps = 60, simMs = 0, hintT = 0, groanT = 1, shopSig = '';
function frame(now) {
  requestAnimationFrame(frame);
  let dt = (now - last) / 1000;
  last = now;
  if (!(dt > 0)) dt = 1 / 60;
  if (dt > 0.25) dt = 0.25;                 // 切回标签页等长停顿：丢弃多余时间，避免"瞬移"
  const t0 = performance.now();
  if (window.__hold) {
    // 流量测试：模拟和网络发送由 __zc.simNet 接管，这里只渲染
  } else if (state === 'playing') {
    if (net && net.role === 'guest') {
      // 客人：不模拟，只发送输入，按快照插值显示
      const inp = sampleInput();
      if (inp.firePressed) pendFp = true;
      if (inp.detonate) pendDet = true;
      if (inp.switchTo >= 0) pendSw = inp.switchTo;
      if (inp.cycle) pendCy = inp.cycle;
      inAcc += dt;
      if (inAcc >= 1 / 65) { inAcc = 0; net.sendCtrl({ t: 'in', i: packInput(inp, pendFp, pendSw, pendCy, pendDet) }); pendFp = false; pendDet = false; pendSw = -1; pendCy = 0; }
      if (snapT) interpolate(game, Math.min(1, (now - snapT) / snapInterval));
      game.shopReady = false;
    } else {
      const inp = bot ? bot.update(game) : sampleInput();
      if (bot) { yaw = Math.atan2(inp.adx, inp.adz); pitch = Math.asin(clamp(inp.ady, -1, 1)); }
      const inp2 = guestIn;
      // 客人停止发包（本地暂停、切后台、网络抖动）后不能一直沿用最后一份输入：否则二号玩家会一直按住开火/移动
      if (inp2 && performance.now() - guestInT > 300) {
        inp2.mx = 0; inp2.mz = 0; inp2.sprint = false; inp2.fire = false; inp2.firePressed = false; inp2.switchTo = -1; inp2.cycle = 0;
      }
      // 帧时间过长时拆成多个子步（每步 ≤ 1/30 秒），最多 3 步；再多就丢弃，宁可慢动作也不穿墙
      let remain = dt, n = 0;
      while (remain > 1e-5 && n < 3) {
        const h = Math.min(remain, 1 / 30);
        game.step(h, inp, inp2);
        inp.firePressed = false; inp.detonate = false; inp.switchTo = -1; inp.cycle = 0;
        if (inp2) { inp2.firePressed = false; inp2.detonate = false; inp2.switchTo = -1; inp2.cycle = 0; }
        remain -= h; n++;
      }
      if (net) {
        if (game.events.length) net.sendCtrl({ t: 'ev', e: game.events });
        snapAcc += dt;
        if (snapAcc >= 0.05) { snapAcc = 0; net.sendState(snapshot(game)); }
      }
      if (game.shopReady) {
        if (bot) { bot.shop(game); game.shopReady = false; }      // 自动演示：机器人自己购物
        else { saveRun(); openShop(); }
      }
    }
    handleEvents();
    const p = me();
    sfx.setListener(p.x, p.z, yaw);
    groanT -= dt;
    if (groanT <= 0 && game.zcount > 0) {
      groanT = 0.5 + Math.random();
      const z = game.zombies[(Math.random() * game.zcount) | 0];
      if (z.state !== Z.DYING) sfx.groan(z.x, z.z);
    }
    if (hintT > 0) { hintT -= dt; if (hintT <= 0) ui.hint(''); }
    if (game.phase === 'over') gameOver();
    governor(dt);
  } else if (net && net.role === 'host' && (state === 'shop' || state === 'paused')) {
    // 房主在商店 / 暂停时也继续同步状态和事件，队友的界面才能跟着刷新
    if (game.events.length) net.sendCtrl({ t: 'ev', e: game.events });
    handleEvents();
    snapAcc += dt;
    if (snapAcc >= 0.1) { snapAcc = 0; net.sendState(snapshot(game)); }
  } else if (state === 'shop' && net && net.role === 'guest') {
    // 客人的商店：房主那边买完东西后跟着刷新；商店里收到的购买/清场事件也要消费掉，不能一直堆着
    handleEvents();
    const p = me(), sig = `${game.player.money}|${p.owned.join()}|${p.level.join()}|${JSON.stringify(p.passive)}|${Math.ceil(p.hp)}`;
    if (sig !== shopSig) { shopSig = sig; ui.renderShop(game, '', myIndex); }
  }
  simMs += (performance.now() - t0 - simMs) * 0.1;
  const frozen = state === 'paused' || state === 'shop';
  view.render(game, state === 'menu' ? 'menu' : camMode, yaw, pitch, frozen ? 0 : dt, myIndex);
  ui.setTunnel(settings.tunnel && state === 'playing' ? view.motion : 0);     // 防眩晕：移动 / 转身时收窄边缘视野
  if (state !== 'menu' && state !== 'lobby') {
    const info = view.renderer.info.render;
    const qn = settings.quality === 'auto' ? `自动(${['', '低', '中', '高'][autoLevel]})` : { low: '低', medium: '中', high: '高' }[settings.quality];
    ui.update(game, dt, {
      yaw, me: me(), my: myIndex, playing: state === 'playing', needLock: !locked && !noLock && !bot, showPerf: settings.showFps,
      perf: `FPS ${fps.toFixed(0)}   模拟 ${simMs.toFixed(2)} ms\n绘制调用 ${info.calls}   三角形 ${info.triangles}\n僵尸 ${game.alive}   子弹 ${game.bcount}   粒子 ${view.fx.alive}\n画质 ${qn}   像素比 ${view.renderer.getPixelRatio().toFixed(2)}${net ? `\n联机 ${net.role === 'host' ? '房主' : '客人'}   房间 ${net.room}` : ''}`,
    });
  }
  fps += (1 / dt - fps) * 0.05;
}

// ---------- 界面事件绑定 ----------
// 视野是"垂直视角"；换算成玩家更熟悉的 16:9 水平视角一起显示
const fovLabel = f => `${f}° ≈ 水平${Math.round(2 * Math.atan(Math.tan(f * Math.PI / 360) * 16 / 9) * 180 / Math.PI)}°`;
function syncSettingsUI() {
  $('set-sens').value = settings.sens; $('out-sens').textContent = settings.sens.toFixed(2);
  $('set-fov').value = settings.fov; $('out-fov').textContent = fovLabel(settings.fov);
  $('set-vol').value = settings.volume; $('out-vol').textContent = Math.round(settings.volume * 100) + '%';
  $('set-quality').value = settings.quality; $('set-camera').value = settings.camera;
  $('set-fps').checked = settings.showFps; $('set-invert').checked = settings.invertY;
  $('set-bob').value = Math.round(settings.bob * 100); $('out-bob').textContent = Math.round(settings.bob * 100) + '%';
  $('set-shake').value = Math.round(settings.shake * 100); $('out-shake').textContent = Math.round(settings.shake * 100) + '%';
  $('set-tunnel').checked = settings.tunnel; $('set-flash').checked = settings.softFlash; $('set-round').checked = settings.round;
}
const click = (id, fn) => { $(id).addEventListener('click', () => { sfx.unlock(); sfx.ui(); fn(); }); };
click('btn-new', startNew);
click('btn-continue', continueRun);
click('btn-settings', () => openSettings('menu'));
click('btn-help', () => openHelp('menu'));
click('btn-help2', () => openHelp('pause'));
click('btn-skins', openSkins);
click('btn-online', openLobby);
click('btn-resume', resume);
click('btn-pause-settings', () => openSettings('pause'));
click('btn-restart', startNew);
click('btn-quit', toMenu);
click('btn-settings-back', () => { saveSettings(); ui.show(settingsReturn); });
click('btn-help-back', () => ui.show(helpReturn));
click('btn-host', () => netStart('host', ''));
click('btn-join', () => {
  const code = $('join-code').value.trim().toUpperCase();
  if (code.length < 3) { ui.lobbyStatus('请输入房主给你的 4 位房间号', false); return; }
  netStart('guest', code);
});
click('btn-lobby-start', hostStart);
click('btn-lobby-back', () => { netLeave(); state = 'menu'; refreshMenu(); ui.show('menu'); });
document.querySelectorAll('.diff button').forEach(b => b.addEventListener('click', () => {
  settings.difficulty = +b.dataset.diff; saveSettings(); sfx.ui(); refreshMenu();
}));
$('set-sens').addEventListener('input', e => { settings.sens = +e.target.value; $('out-sens').textContent = settings.sens.toFixed(2); });
$('set-fov').addEventListener('input', e => { settings.fov = +e.target.value; $('out-fov').textContent = fovLabel(settings.fov); view.setFov(settings.fov); });
$('set-bob').addEventListener('input', e => { settings.bob = +e.target.value / 100; $('out-bob').textContent = Math.round(settings.bob * 100) + '%'; view.setComfort({ bob: settings.bob }); });
$('set-shake').addEventListener('input', e => { settings.shake = +e.target.value / 100; $('out-shake').textContent = Math.round(settings.shake * 100) + '%'; view.setComfort({ shake: settings.shake }); });
$('set-tunnel').addEventListener('change', e => { settings.tunnel = e.target.checked; });
$('set-flash').addEventListener('change', e => { settings.softFlash = e.target.checked; view.setComfort({ flash: settings.softFlash ? 0.3 : 1 }); ui.flashK = settings.softFlash ? 0.45 : 1; });
$('set-round').addEventListener('change', e => { settings.round = e.target.checked; view.setComfort({ round: settings.round }); });
$('set-vol').addEventListener('input', e => { settings.volume = +e.target.value; $('out-vol').textContent = Math.round(settings.volume * 100) + '%'; sfx.setVolume(settings.volume); });
$('set-quality').addEventListener('change', e => { settings.quality = e.target.value; autoLevel = 2; applyQuality(); });
$('set-camera').addEventListener('change', e => { settings.camera = e.target.value; camMode = settings.camera; });
$('set-fps').addEventListener('change', e => { settings.showFps = e.target.checked; });
$('set-invert').addEventListener('change', e => { settings.invertY = e.target.checked; });
ui.onBuy = (kind, id) => {
  if (net && net.role === 'guest') { net.sendCtrl({ t: 'buy', kind, id }); ui.renderShop(game, '已发送，等待房主确认…', myIndex); return; }
  const r = game.buy(kind, id, myIndex);
  if (r.ok) saveRun();
  ui.renderShop(game, r.ok ? '' : r.msg, myIndex);
  handleEvents();
};
ui.onShopClose = closeShop;
ui.onAgain = startNew;
ui.onMenu = toMenu;
ui.onSkin = (kind, id) => {
  const list = kind === 'skin' ? SKINS : GUN_SKINS, owned = kind === 'skin' ? meta.owned : meta.guns, key = kind === 'skin' ? 'skin' : 'gun';
  const item = list.find(s => s.id === id);
  if (!item) return;
  if (!owned.includes(id)) {
    if (meta.wallet < item.price) { sfx.deny(); ui.renderSkins(meta, '勋章不足'); return; }
    meta.wallet -= item.price; owned.push(id);
    sfx.buy();
  } else sfx.ui();
  meta[key] = id;
  saveMeta();
  ui.renderSkins(meta, '');
  refreshMenu();
};
ui.onSkinsClose = () => ui.show('menu');

// 调试/自动化测试入口
window.__zc = {
  get game() { return game; }, get state() { return state; }, view, ui, settings, meta, me,
  start: startNew, toMenu, pause, resume, openShop, closeShop, applyQuality,
  setBot(on) { bot = on ? new Bot() : null; },
  setNoLock(v) { noLock = !!v; },
  setIce(servers, policy) { iceOverride = servers ? { servers, policy: policy || 'all' } : null; },
  setCamera(m) { camMode = m; },
  look(y, p) { yaw = y; pitch = p; },
  // 不渲染、直接快进若干秒游戏时间（需要先 setBot(true)；客人无法快进）
  fastForward(sec) {
    const dt = 1 / 60;
    for (let t = 0; t < sec && game.phase !== 'over'; t += dt) {
      if (game.shopReady) { bot.shop(game); game.shopReady = false; }
      game.step(dt, bot.update(game));
      if (game.events.length > 2000) game.events.length = 0;
    }
    handleEvents();
    return this.info();
  },
  // 流量测试：不渲染，按真实时间推进模拟（机器人操作），照常向队友发快照和事件。
  // 用法：房主联机并开始游戏后，__zc.setBot(true); await __zc.simNet(180)
  // 返回这段时间里发出的快照数量；服务器上用 tcpdump 统计中继端口的字节数就能算出每局流量。
  async simNet(sec) {
    if (!net || net.role !== 'host' || !bot || state !== 'playing') return { error: '需要房主联机、已开始游戏且 setBot(true)' };
    window.__hold = true;
    const t0 = performance.now();
    let n = 0;
    while (performance.now() - t0 < sec * 1000 && game.phase !== 'over') {
      const s0 = performance.now();
      for (let k = 0; k < 3; k++) {
        if (game.shopReady) { bot.shop(game); game.shopReady = false; }
        game.step(1 / 60, bot.update(game));
        if (game.events.length) net.sendCtrl({ t: 'ev', e: game.events });
        handleEvents();
      }
      net.sendState(snapshot(game)); n++;
      await new Promise(r => setTimeout(r, Math.max(0, 50 - (performance.now() - s0))));
    }
    window.__hold = false;
    return { snapshots: n, seconds: Math.round((performance.now() - t0) / 100) / 10, wave: game.wave, zombies: game.alive, kills: game.player.kills };
  },
  lobby: openLobby, host: () => { openLobby(); netStart('host', ''); }, join: code => { openLobby(); netStart('guest', code); }, hostStart,
  net: () => net,
  info() {
    const i = view.renderer.info.render;
    return { fps, simMs, calls: i.calls, tris: i.triangles, zombies: game.alive, particles: view.fx.alive, pr: view.renderer.getPixelRatio(), autoLevel, state, phase: game.phase, wave: game.wave, hp: me().hp, money: game.player.money, kills: game.player.kills, role: net ? net.role : null, myIndex, connected: !!(net && net.open), room: net ? net.room : '' };
  },
};

applySettings();
refreshMenu();
ui.show('menu');
requestAnimationFrame(frame);

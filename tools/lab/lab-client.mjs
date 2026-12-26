// 实验用 WebRTC 客户端（werift，纯 JS）。行为和 tools/bench.html 一样：房主逐次发起连接，对端应答，两边各记一次结果。
// 用途：放在服务器的网络命名空间里（躲在模拟的对称型 NAT 后面），和另一个命名空间里的客户端或这台电脑的浏览器对连。
// 用法：
//   node lab-client.mjs --role host  --sig http://10.200.2.2:8080 --turn "turn:10.200.2.2:13479?transport=udp" --stun stun:10.200.2.2:13479 --mode relay --n 10 --out /tmp/lab-a.json --codefile /tmp/lab-room.txt
//   node lab-client.mjs --role guest --room ABCD --sig http://10.200.2.2:8080 --turn ... --stun ... --n 10 --out /tmp/lab-b.json
//   不给 --turn / --stun 时使用服务器 /ice 返回的地址（正式的中继）。
// 流程：房主发 ping，对端回 pong，房主收到 pong 后回 bye 并关闭，对端收到 bye 后关闭——避免"回包还没到就拆连接"的假失败。
import fs from 'node:fs';

const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const role = arg('role', 'host'), sig = arg('sig', 'http://127.0.0.1:8080');
let room = arg('room', '');
const turnUrl = arg('turn', ''), stunUrl = arg('stun', ''), mode = arg('mode', 'turn'), N = Number(arg('n', '10'));
const out = arg('out', ''), codefile = arg('codefile', '');
const sleep = ms => new Promise(r => setTimeout(r, ms));

let ws = null, ice = null, cur = -1, current = null, pending = [], lastMode = mode;
const results = [];
const send = o => { if (ws && ws.readyState === 1) ws.send(JSON.stringify(o)); };
let done = false;
const finishAll = () => {
  if (done) return; done = true;
  const ok = results.filter(r => r.ok);
  const ms = ok.map(r => r.ms).sort((a, b) => a - b);
  const summary = { role, mode: role === 'guest' ? lastMode : mode, n: results.length, ok: ok.length, medianMs: ms.length ? ms[Math.floor(ms.length / 2)] : null, results };
  if (out) fs.writeFileSync(out, JSON.stringify(summary, null, 1));
  console.log(JSON.stringify({ role, mode: summary.mode, n: summary.n, ok: summary.ok, medianMs: summary.medianMs, paths: results.map(r => `${r.local}>${r.remote}/${r.protocol}${r.ok ? '' : '(fail)'}`).join(' ') }));
  try { ws && ws.close(); } catch (e) { /* ignore */ }
  setTimeout(() => process.exit(0), 200);
};

async function loadIce() {
  const j = await (await fetch(`${sig}/ice?room=${room}`, { cache: 'no-store' })).json();
  ice = j.iceServers;
}
function iceFor(m) {
  const stun = stunUrl ? { urls: [stunUrl] } : ice[0];
  const t = ice[1];
  const turn = turnUrl ? { urls: [turnUrl], username: t.username, credential: t.credential } : t;
  const servers = m === 'stun' ? [stun] : [stun, turn];
  return { iceServers: servers, iceTransportPolicy: m === 'relay' && turn ? 'relay' : 'all', iceUseDefaultStunServer: false };
}
async function pathInfo(pc) {
  // 首选：ICE 传输层选中的候选对；备选：getStats 里的 candidate-pair
  try {
    const t = pc.iceTransports && pc.iceTransports[0];
    const pair = t && t.getSelectedCandidatePair ? t.getSelectedCandidatePair() : null;
    if (pair && pair.local) return { local: pair.local.type || '?', remote: pair.remote ? pair.remote.type : '?', protocol: pair.local.protocol || '?' };
  } catch (e) { /* 换备选 */ }
  try {
    const st = await pc.getStats(), c = new Map();
    let pair = null;
    for (const r of st.values()) {
      if (r.type === 'local-candidate' || r.type === 'remote-candidate') c.set(r.id, r);
      if (r.type === 'candidate-pair' && (r.state === 'succeeded' || r.nominated) && (!pair || r.nominated)) pair = r;
    }
    if (!pair) return null;
    const l = c.get(pair.localCandidateId), r = c.get(pair.remoteCandidateId);
    return { local: l ? l.candidateType : '?', remote: r ? r.candidateType : '?', protocol: l ? l.protocol : '?' };
  } catch (e) { return null; }
}
const desc = pc => ({ type: pc.localDescription.type, sdp: pc.localDescription.sdp });

// 房主：发起第 i 次连接
function attempt(i, m) {
  return new Promise(res => {
    const t0 = performance.now(), cfg = iceFor(m);
    let finished = false, pc = null;
    const timer = setTimeout(() => finish(false), 10000);
    async function finish(ok) {
      if (finished) return; finished = true; clearTimeout(timer);
      const ms = Math.round(performance.now() - t0);
      await sleep(300);                                  // 让 bye 发出去再拆
      const p = pc ? await pathInfo(pc).catch(() => null) : null;
      try { if (pc) await pc.close(); } catch (e) { /* ignore */ }
      if (current === pc) { current = null; cur = -1; }
      res({ i, ok, ms, ...(p || { local: '-', remote: '-', protocol: '-' }) });
    }
    try { pc = new RTCPeerConnection(cfg); } catch (e) { finish(false); return; }
    current = pc; cur = i; pending = [];
    const ch = pc.createDataChannel('bench');
    ch.stateChanged.subscribe(st => { if (st === 'open') { try { ch.send('ping'); } catch (e) { /* ignore */ } } });
    ch.onMessage.subscribe(data => { if (String(data) === 'pong') { try { ch.send('bye'); } catch (e) { /* ignore */ } finish(true); } });
    pc.onIceCandidate.subscribe(c => { if (c) send({ cand: c.toJSON(), n: i }); });
    pc.connectionStateChange.subscribe(s => { if (['failed', 'closed', 'disconnected'].includes(s)) finish(false); });
    pc.createOffer().then(o => pc.setLocalDescription(o)).then(() => send({ sdp: desc(pc), n: i, mode: m })).catch(() => finish(false));
  });
}
// 对端：处理房主的提议
async function onOffer(m) {
  const t0 = performance.now(), cfg = iceFor(m.mode || 'turn'); lastMode = m.mode || 'turn';
  let finished = false, pc = null, byeTimer = null;
  const timer = setTimeout(() => finish(false), 10000);
  async function finish(ok) {
    if (finished) return; finished = true; clearTimeout(timer); clearTimeout(byeTimer);
    const ms = Math.round(performance.now() - t0);
    const p = pc ? await pathInfo(pc).catch(() => null) : null;
    try { if (pc) await pc.close(); } catch (e) { /* ignore */ }
    if (current === pc) { current = null; cur = -1; }
    results.push({ i: m.n, ok, ms, ...(p || { local: '-', remote: '-', protocol: '-' }) });
  }
  try { pc = new RTCPeerConnection(cfg); } catch (e) { results.push({ i: m.n, ok: false, ms: 0, local: '-', remote: '-', protocol: '-' }); return; }
  current = pc; cur = m.n; pending = [];
  pc.onDataChannel.subscribe(ch => {
    ch.onMessage.subscribe(data => {
      const s = String(data);
      if (s === 'ping') { try { ch.send('pong'); } catch (e) { /* ignore */ } byeTimer = setTimeout(() => finish(true), 1500); }
      else if (s === 'bye') finish(true);
    });
  });
  pc.onIceCandidate.subscribe(c => { if (c) send({ cand: c.toJSON(), n: m.n }); });
  pc.connectionStateChange.subscribe(s => { if (['failed', 'closed', 'disconnected'].includes(s)) finish(false); });
  try {
    await pc.setRemoteDescription(m.sdp);
    for (const c of pending) await pc.addIceCandidate(c);
    pending = [];
    const ans = await pc.createAnswer();
    await pc.setLocalDescription(ans);
    send({ sdp: desc(pc), n: m.n });
  } catch (e) { finish(false); }
}

const { RTCPeerConnection } = await import('werift');
ws = new WebSocket(`${sig.replace(/^http/, 'ws')}/ws?role=${role}&room=${encodeURIComponent(room)}`);
let idle = null;
const armIdle = () => { clearTimeout(idle); idle = setTimeout(finishAll, 25000); };   // 对端：25 秒没有新提议就收工
ws.onmessage = async ev => {
  let m;
  try { m = JSON.parse(ev.data); } catch (e) { return; }
  if (m.sys === 'room') {
    room = m.code;
    if (codefile) fs.writeFileSync(codefile, room);
    if (role === 'guest') await loadIce();
    return;
  }
  if (m.sys === 'joined') { await loadIce(); await run(); return; }
  if (m.sys === 'gone') { if (results.length) finishAll(); else { console.error('信令：对方已离开'); process.exit(1); } return; }
  if (m.sys === 'error' || m.sys === 'full') { console.error('信令：', m.msg || m.sys); process.exit(1); }
  if (m.sdp && m.n !== undefined) {
    if (m.sdp.type === 'answer') { if (current && m.n === cur) { try { await current.setRemoteDescription(m.sdp); for (const c of pending) await current.addIceCandidate(c); pending = []; } catch (e) { /* 过期的应答 */ } } }
    else { armIdle(); await onOffer(m); if (results.length >= N) finishAll(); }
  } else if (m.cand && m.n === cur) {
    if (current && current.remoteDescription) { try { await current.addIceCandidate(m.cand); } catch (e) { /* 过期候选 */ } }
    else pending.push(m.cand);
  }
};
ws.onerror = () => { console.error('无法连接信令服务器'); process.exit(1); };
ws.onclose = () => { if (role === 'host' || results.length < N) finishAll(); };

async function run() {
  for (let i = 0; i < N; i++) { results.push(await attempt(i, mode)); await sleep(1500); }
  finishAll();
}
if (role === 'guest') armIdle();
else setTimeout(() => { if (!results.length && !current) { console.error('等待队友加入超时'); process.exit(2); } }, 30000);   // 房主：30 秒没人加入就退出

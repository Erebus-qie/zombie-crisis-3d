// 联机服务器：游戏页面 + WebSocket 信令 + STUN/TURN 中继 + /ice 凭证接口 + 连通性测试页。
// 游戏数据本身走 WebRTC 点对点；只有点对点打不通时才经 TURN 中继。
// 用法：node server.mjs      （可用环境变量配置，见 README「公网部署」）
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';

const root = path.dirname(fileURLToPath(import.meta.url));
// PORT 可以写成多个端口，用逗号分隔（例如 8080,18080）：每个端口都能访问同一套服务，
// 某个端口被运营商或云网关拦掉时，可以换另一个端口打开（安全组里也要放行那个端口）。
const ports = [...new Set(String(process.env.PORT || 8080).split(',').map(s => Number(s.trim())).filter(n => Number.isInteger(n) && n > 0 && n < 65536))];
if (!ports.length) ports.push(8080);
const htmlPath = path.join(root, 'dist', 'zombie-crisis-3d.html');
const benchPath = path.join(root, 'tools', 'bench.html');

// ---------- 配置 ----------
const PUBLIC_HOST = process.env.PUBLIC_HOST || '';        // 公网域名或 IP（生成 ICE 地址用；默认取请求的 Host）
const ACCESS_KEY = process.env.ACCESS_KEY || '';          // 可选访问口令：设置后 /ice 需要 key=…
const TURN_MODE = (process.env.TURN_MODE || 'builtin').toLowerCase();   // builtin（内置 node-turn，仅 UDP）| external（外部 coturn）| off
const TURN_PORT = Number(process.env.TURN_PORT) || 3478;
const TURN_SECRET = process.env.TURN_SECRET || crypto.randomBytes(16).toString('hex');   // external 模式：与 coturn 的 static-auth-secret 一致
const TURN_USER = process.env.TURN_USER || 'zc3d';
const TURN_PASS = process.env.TURN_PASS || crypto.randomBytes(12).toString('base64url');  // builtin 模式：长时凭证
const TURN_REALM = process.env.TURN_REALM || 'zc3d';
const RELAY_IP = process.env.RELAY_IP || '';              // builtin 模式且服务器在 NAT 后：公网 IP
const RELAY_MIN = Number(process.env.RELAY_MIN_PORT) || 49152;
const RELAY_MAX = Number(process.env.RELAY_MAX_PORT) || 49300;
const ICE_TTL = Number(process.env.ICE_TTL) || 600;       // 中继凭证有效期（秒）
const TURNS_URL = process.env.TURNS_URL || '';            // 可选：turns:域名:5349?transport=tcp

// 访问口令：设置 ACCESS_KEY 后，页面、测试页、中继凭证、信令全部都要带 ?key=… 才放行。
// 按固定时间比较，避免被逐字节试探。
const keyOk = given => {
  if (!ACCESS_KEY) return true;
  const a = Buffer.from(String(given || '')), b = Buffer.from(ACCESS_KEY);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
};

const SEC_HEADERS = { 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer', 'x-frame-options': 'DENY' };
const json = (res, code, obj) => { res.writeHead(code, { ...SEC_HEADERS, 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }); res.end(JSON.stringify(obj)); };
const page = async (res, file) => {
  try { const html = await readFile(file); res.writeHead(200, { ...SEC_HEADERS, 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' }); res.end(html); }
  catch (e) { res.writeHead(500, { 'content-type': 'text/plain; charset=utf-8' }); res.end('页面文件不存在，请先运行 npm run build'); }
};

// 房间：房间号 → { host, guest }。信令服务器不保存任何游戏状态。
const rooms = new Map();
const CODE = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function newCode() {
  for (;;) {
    let c = '';
    for (let i = 0; i < 4; i++) c += CODE[crypto.randomInt(CODE.length)];
    if (!rooms.has(c)) return c;
  }
}

const handleRequest = async (req, res, url) => {
  const ok = keyOk(url.searchParams.get('key'));
  // 健康检查不带口令时只回 ok，不泄露中继模式和房间数
  if (url.pathname === '/health') return json(res, 200, ok ? { ok: true, turn: TURN_MODE, rooms: rooms.size } : { ok: true });
  if (!ok) {
    res.writeHead(403, { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' });
    res.end('需要访问口令：请在地址后面加 ?key=你的口令');
    return;
  }
  if (url.pathname === '/' || url.pathname === '/index.html') return page(res, htmlPath);
  if (url.pathname === '/bench') return page(res, benchPath);
  if (url.pathname === '/ice') {
    // 只有已经在房间里的玩家才能拿到中继凭证：房间号本身不是凭证，必须同时带信令连接下发的随机 token
    const code = (url.searchParams.get('room') || '').toUpperCase();
    const token = url.searchParams.get('token') || '';
    const room = rooms.get(code);
    if (!room || !room.host || !room.tokens.has(token)) return json(res, 404, { error: 'room not found or token invalid' });
    // 没配置 PUBLIC_HOST 时用请求的 Host 头（不能再用 new URL(req.url,...) 解析出的固定 localhost）
    let reqHost = '';
    try { reqHost = new URL('http://' + (req.headers.host || '')).hostname; } catch (e) { /* ignore */ }
    const host = PUBLIC_HOST || reqHost || req.socket.localAddress || 'localhost';
    const iceServers = [{ urls: [`stun:${host}:${TURN_PORT}`] }];
    if (TURN_MODE === 'builtin') {
      iceServers.push({ urls: [`turn:${host}:${TURN_PORT}?transport=udp`], username: TURN_USER, credential: TURN_PASS });
    } else if (TURN_MODE === 'external') {
      // coturn 的 REST 凭证：用户名是"过期时间:用户"，密码是 HMAC-SHA1(密钥, 用户名)。
      // 用户名里带上房间号：coturn 的 user-quota 按用户名计数，这样配额是"每个房间"的，日志里也能看出是哪个房间。
      const tag = code.replace(/[^A-Z0-9]/g, '').slice(0, 8) || 'room';
      const u = `${Math.floor(Date.now() / 1000) + ICE_TTL}:zc3d-${tag}`;
      const urls = [`turn:${host}:${TURN_PORT}?transport=udp`, `turn:${host}:${TURN_PORT}?transport=tcp`];
      if (TURNS_URL) urls.push(TURNS_URL);
      iceServers.push({ urls, username: u, credential: crypto.createHmac('sha1', TURN_SECRET).update(u).digest('base64') });
    }
    return json(res, 200, { iceServers, ttl: ICE_TTL, mode: TURN_MODE });
  }
  res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
  res.end('not found');
};

const onRequest = (req, res) => {
  let url;
  try { url = new URL(req.url, 'http://localhost'); }
  catch (e) {
    res.writeHead(400, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('bad request');
    return;
  }
  handleRequest(req, res, url).catch(() => {
    try {
      if (!res.headersSent) res.writeHead(500, { 'content-type': 'text/plain; charset=utf-8' });
      res.end('internal error');
    } catch (e) { /* ignore */ }
  });
};

const created = new Map();   // IP → 最近一分钟创建的房间数
const onWs = (ws, req) => {
  // ws 在协议错误/超过 maxPayload 时会在连接对象上 emit('error')；没有监听器会直接杀掉整个进程。
  ws.on('error', () => { try { ws.terminate(); } catch (e) { /* ignore */ } });
  ws.isAlive = true;
  ws.on('pong', () => { ws.isAlive = true; });
  let url;
  try { url = new URL(req.url || '/ws', 'http://localhost'); }
  catch (e) { try { ws.close(); } catch (err) { /* ignore */ } return; }
  const role = url.searchParams.get('role') === 'host' ? 'host' : 'guest';
  if (!keyOk(url.searchParams.get('key'))) { ws.send(JSON.stringify({ sys: 'error', msg: '访问口令不正确' })); ws.close(); return; }
  const want = (url.searchParams.get('room') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
  const ip = req.socket.remoteAddress || '?';
  const token = crypto.randomBytes(16).toString('hex');
  let code = want, room;
  if (role === 'host') {
    const now = Date.now();
    // 限流表只保留最近一分钟的记录，公网长期运行时不会无限增长
    if (created.size > 256) for (const [k, v] of created) if (now - v.t >= 60000) created.delete(k);
    const rec = created.get(ip);
    const count = rec && now - rec.t < 60000 ? rec.n : 0;
    if (count >= 20) { ws.send(JSON.stringify({ sys: 'error', msg: '创建房间太频繁，请稍后再试' })); ws.close(); return; }
    created.set(ip, { t: rec && now - rec.t < 60000 ? rec.t : now, n: count + 1 });
    if (!code) code = newCode();
    if (rooms.has(code)) { ws.send(JSON.stringify({ sys: 'error', msg: '房间号已被占用，请重试' })); ws.close(); return; }
    room = { host: ws, guest: null, tokens: new Set([token]) };
    rooms.set(code, room);
  } else {
    room = rooms.get(code);
    if (!room) { ws.send(JSON.stringify({ sys: 'error', msg: '房间不存在或房主已离开' })); ws.close(); return; }
    if (room.guest) { ws.send(JSON.stringify({ sys: 'full', msg: '房间已满' })); ws.close(); return; }
    room.guest = ws;
    room.tokens.add(token);
  }
  ws.send(JSON.stringify({ sys: 'room', code, token }));
  if (role === 'guest') room.host.send(JSON.stringify({ sys: 'joined' }));

  let bucketT = 0, bucketN = 0;
  ws.on('message', data => {
    // 简单令牌桶：信令消息本来很少，不允许单连接持续灌包
    const now = Date.now();
    if (now - bucketT > 1000) { bucketT = now; bucketN = 0; }
    if (++bucketN > 300) { try { ws.close(1008, 'too many messages'); } catch (e) { /* ignore */ } return; }
    const other = role === 'host' ? room.guest : room.host;
    if (!other || other.readyState !== 1) return;
    // 对端接收太慢时直接断开发送方，避免缓冲无限增长（内存耗尽）
    if (other.bufferedAmount > (1 << 20)) { try { ws.close(1008, 'peer too slow'); } catch (e) { /* ignore */ } return; }
    // 只转发连接信息（SDP / ICE），其余字段统一丢弃；并发消息按连接串行，防止 offer 与 candidate 竞态
    let m;
    try { m = JSON.parse(data.toString()); } catch (e) { return; }
    if (!m) return;
    const out = {};
    if (m.sdp && typeof m.sdp === 'object') out.sdp = m.sdp;
    else if (m.cand && typeof m.cand === 'object') out.cand = m.cand;
    else return;
    if (Number.isInteger(m.n) && m.n >= 0 && m.n < 10000) out.n = m.n;
    if (m.mode === 'turn' || m.mode === 'stun' || m.mode === 'relay') out.mode = m.mode;
    try { other.send(JSON.stringify(out)); } catch (e) { /* ignore */ }
  });
  ws.on('close', () => {
    const other = role === 'host' ? room.guest : room.host;
    room.tokens.delete(token);
    if (role === 'host') rooms.delete(code);
    else if (room.host) room.guest = null;     // 房主可以继续等下一位队友
    if (other && other.readyState === 1) { try { other.send(JSON.stringify({ sys: 'gone' })); } catch (e) { /* ignore */ } }
  });
};

// ---------- 内置 TURN（node-turn，仅 UDP；需要 TCP/TLS 中继或高并发时请用 external + coturn）----------
let turn = null;
if (TURN_MODE === 'builtin') {
  const { default: Turn } = await import('node-turn');
  turn = new Turn({
    listeningPort: TURN_PORT, authMech: 'long-term', credentials: { [TURN_USER]: TURN_PASS }, realm: TURN_REALM,
    minPort: RELAY_MIN, maxPort: RELAY_MAX, debugLevel: 'ERROR', ...(RELAY_IP ? { externalIps: RELAY_IP } : {}),
  });
  turn.start();
}

function printStartup() {
  console.log('僵尸危机 3D 联机服务器已启动');
  for (const p of ports) console.log(`  本机：    http://localhost:${p}/`);
  for (const list of Object.values(os.networkInterfaces())) {
    for (const ni of list || []) {
      if (ni.family === 'IPv4' && !ni.internal) console.log(`  局域网：  http://${ni.address}:${ports[0]}/`);
    }
  }
  console.log(`  中继：    ${TURN_MODE === 'off' ? '已关闭' : `${TURN_MODE}，端口 ${TURN_PORT}，中继端口 ${RELAY_MIN}-${RELAY_MAX}`}`);
  console.log(`  测试页：  http://localhost:${ports[0]}/bench`);
  console.log(`  访问口令：${ACCESS_KEY ? '已启用（地址要带 ?key=…）' : '未启用'}`);
  console.log('把上面的地址发给队友；房主创建房间后，把 4 位房间号告诉队友。');
}

// 每个端口一个 HTTP 服务器，共用同一套请求和信令处理逻辑
let listening = 0;
for (const p of ports) {
  const s = http.createServer(onRequest);
  const wss = new WebSocketServer({ server: s, path: '/ws', maxPayload: 256 * 1024 });
  wss.on('connection', onWs);
  wss.on('error', err => console.error(`WebSocket 服务出错（端口 ${p}）：${err.message}`));
  // 心跳：清理半开连接，避免房间被已死连接永久占住
  const hb = setInterval(() => {
    for (const client of wss.clients) {
      if (client.isAlive === false) { try { client.terminate(); } catch (e) { /* ignore */ } continue; }
      client.isAlive = false;
      try { client.ping(); } catch (e) { /* ignore */ }
    }
  }, 30000);
  if (hb.unref) hb.unref();
  s.on('close', () => clearInterval(hb));
  s.on('error', err => { console.error(`端口 ${p} 监听失败：${err.message}`); process.exit(1); });
  s.listen(p, () => { if (++listening === ports.length) printStartup(); });
}

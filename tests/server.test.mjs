// 联机服务器的端到端测试：真的启动 server.mjs，检查页面、/ice 凭证接口、信令房间、内置 TURN 的中继分配。
// 运行：node tests/server.test.mjs
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import dgram from 'node:dgram';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import WebSocket from 'ws';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = 18000 + Math.floor(Math.random() * 500), TURN_PORT = 34780 + Math.floor(Math.random() * 100);
const base = `http://127.0.0.1:${PORT}`;
const proc = spawn(process.execPath, ['server.mjs'], {
  cwd: root, env: { ...process.env, PORT: String(PORT), TURN_PORT: String(TURN_PORT), TURN_USER: 'testuser', TURN_PASS: 'testpass', RELAY_MIN_PORT: '55000', RELAY_MAX_PORT: '55020' }, stdio: ['ignore', 'pipe', 'inherit'],
});
let out = '';
proc.stdout.on('data', d => { out += d; });
const sleep = ms => new Promise(r => setTimeout(r, ms));
// 第二个实例：external 模式（coturn 的 REST 凭证），只用来检查凭证格式
const PORT2 = PORT + 1, SECRET = 'test-secret-0123456789';
const proc2 = spawn(process.execPath, ['server.mjs'], {
  cwd: root, env: { ...process.env, PORT: String(PORT2), TURN_MODE: 'external', TURN_PORT: '3478', TURN_SECRET: SECRET, PUBLIC_HOST: 'turn.example.com' }, stdio: ['ignore', 'pipe', 'inherit'],
});
let out2 = '';
proc2.stdout.on('data', d => { out2 += d; });
// 第三个实例：启用访问口令，检查没有口令时什么都访问不到
const PORT3 = PORT + 2, KEY = 'test-access-key-0123456789';
const proc3 = spawn(process.execPath, ['server.mjs'], {
  cwd: root, env: { ...process.env, PORT: `${PORT3},${PORT3 + 5}`, TURN_MODE: 'off', ACCESS_KEY: KEY }, stdio: ['ignore', 'pipe', 'inherit'],
});
let out3 = '';
proc3.stdout.on('data', d => { out3 += d; });
const done = code => { proc.kill(); proc2.kill(); proc3.kill(); process.exit(code); };

// ---- STUN/TURN 报文 ----
const A = (type, value) => { const b = Buffer.alloc(4 + value.length + ((4 - value.length % 4) % 4)); b.writeUInt16BE(type, 0); b.writeUInt16BE(value.length, 2); value.copy(b, 4); return b; };
const attrs = buf => { const o = {}; let p = 20; while (p + 4 <= buf.length) { const t = buf.readUInt16BE(p), l = buf.readUInt16BE(p + 2); o[t] = buf.subarray(p + 4, p + 4 + l); p += 4 + l + ((4 - l % 4) % 4); } return o; };
function allocate(user, realm, pass, nonce) {
  const list = [A(0x0019, Buffer.from([17, 0, 0, 0]))];     // REQUESTED-TRANSPORT: UDP
  if (user) list.push(A(0x0006, Buffer.from(user)), A(0x0014, Buffer.from(realm)), A(0x0015, nonce), A(0x0008, Buffer.alloc(20)));
  const body = Buffer.concat(list), msg = Buffer.alloc(20 + body.length);
  msg.writeUInt16BE(0x0003, 0); msg.writeUInt16BE(body.length, 2); msg.writeUInt32BE(0x2112a442, 4); crypto.randomBytes(12).copy(msg, 8); body.copy(msg, 20);
  // MESSAGE-INTEGRITY：HMAC 的输入是"到 MI 属性之前"的消息（长度字段已包含 MI 属性），结果写进 MI 的值里
  if (user) crypto.createHmac('sha1', crypto.createHash('md5').update(`${user}:${realm}:${pass}`).digest()).update(msg.subarray(0, msg.length - 24)).digest().copy(msg, msg.length - 20);
  return msg;
}
const turnRound = msg => new Promise(res => {
  const s = dgram.createSocket('udp4'), timer = setTimeout(() => { s.close(); res(null); }, 3000);
  s.on('message', b => { clearTimeout(timer); s.close(); res({ type: b.readUInt16BE(0), a: attrs(b) }); });
  s.send(msg, TURN_PORT, '127.0.0.1');
});
// 连上信令并收集消息
function peer(role, room = '') {
  const ws = new WebSocket(`ws://127.0.0.1:${PORT}/ws?role=${role}&room=${room}`), msgs = [];
  ws.on('message', d => msgs.push(JSON.parse(d.toString())));
  return { ws, msgs, open: new Promise(r => ws.on('open', r)) };
}

try {
  for (let i = 0; i < 100 && !out.includes('已启动'); i++) await sleep(100);
  assert.ok(out.includes('已启动'), '服务器没有启动');

  const health = await (await fetch(`${base}/health`)).json();
  assert.equal(health.ok, true); assert.equal(health.turn, 'builtin');
  assert.equal((await fetch(`${base}/`)).status, 200);
  assert.ok((await (await fetch(`${base}/bench`)).text()).includes('联机连通性测试'));
  assert.equal((await fetch(`${base}/ice`)).status, 404, '没有房间时不应发放中继凭证');

  // 信令：建房、加入、满员
  const host = peer('host'); await host.open;
  await sleep(150);
  const roomMsg = host.msgs.find(m => m.sys === 'room'), room = roomMsg.code, hostToken = roomMsg.token;
  assert.match(room, /^[A-Z0-9]{4}$/);
  assert.match(hostToken, /^[a-f0-9]{32}$/, '房间消息应携带随机凭证');
  assert.equal((await fetch(`${base}/ice?room=${room}`)).status, 404, '/ice 没有凭证时不能发放中继');
  assert.equal((await fetch(`${base}/ice?room=${room}&token=wrong`)).status, 404);
  const ice = await (await fetch(`${base}/ice?room=${room}&token=${hostToken}`)).json();
  assert.equal(ice.mode, 'builtin'); assert.equal(ice.iceServers.length, 2);
  assert.ok(ice.iceServers[0].urls[0].startsWith('stun:')); assert.equal(ice.iceServers[1].username, 'testuser'); assert.equal(ice.iceServers[1].credential, 'testpass');
  const guest = peer('guest', room); await guest.open;
  await sleep(200);
  assert.ok(host.msgs.some(m => m.sys === 'joined')); assert.ok(guest.msgs.some(m => m.sys === 'room' && m.code === room));
  const guestToken = guest.msgs.find(m => m.sys === 'room').token;
  assert.notEqual(guestToken, hostToken, '每个连接应有自己的凭证');
  assert.equal((await fetch(`${base}/ice?room=${room}&token=${guestToken}`)).status, 200);
  const third = peer('guest', room); await third.open;
  await sleep(200);
  assert.ok(third.msgs.some(m => m.sys === 'full'));
  assert.equal((await fetch(`${base}/ice?room=ZZZZ`)).status, 404);

  // 内置 TURN：未认证 → 401；带长时凭证 → 分配到中继地址
  const r1 = await turnRound(allocate(null));
  assert.ok(r1 && r1.type === 0x0113, '未认证的分配请求应被拒绝');
  assert.equal(r1.a[0x0009][2] * 100 + r1.a[0x0009][3], 401);
  const r2 = await turnRound(allocate('testuser', r1.a[0x0014].toString(), 'testpass', r1.a[0x0015]));
  assert.ok(r2 && r2.type === 0x0103, '带凭证的分配请求应成功');
  assert.ok(r2.a[0x0016] && r2.a[0x0016].length >= 8, '应返回 XOR-RELAYED-ADDRESS');
  const r3 = await turnRound(allocate('testuser', r1.a[0x0014].toString(), 'wrong', r1.a[0x0015]));
  assert.ok(r3 && r3.type === 0x0113, '密码错误应被拒绝');

  host.ws.close(); guest.ws.close(); third.ws.close();
  await sleep(150);
  assert.equal((await fetch(`${base}/ice?room=${room}&token=${hostToken}`)).status, 404, '连接关闭后凭证应失效');

  // external 模式：凭证是"过期时间:zc3d-房间号"，密码是 HMAC-SHA1(密钥, 用户名)；地址用 PUBLIC_HOST
  for (let i = 0; i < 100 && !out2.includes('已启动'); i++) await sleep(100);
  assert.ok(out2.includes('已启动'), 'external 模式的服务器没有启动');
  const host2 = new WebSocket(`ws://127.0.0.1:${PORT2}/ws?role=host&room=`), msgs2 = [];
  host2.on('message', d => msgs2.push(JSON.parse(d.toString())));
  await new Promise(r => host2.on('open', r));
  await sleep(150);
  const roomMsg2 = msgs2.find(m => m.sys === 'room'), room2 = roomMsg2.code, token2 = roomMsg2.token;
  const ice2 = await (await fetch(`http://127.0.0.1:${PORT2}/ice?room=${room2}&token=${token2}`)).json();
  assert.equal(ice2.mode, 'external');
  const t = ice2.iceServers[1];
  assert.match(t.username, /^\d+:zc3d-[A-Z0-9]{4}$/, '用户名应为"过期时间:zc3d-房间号"');
  assert.ok(t.username.endsWith(`:zc3d-${room2}`), '用户名里应包含房间号');
  const exp = Number(t.username.split(':')[0]), now = Math.floor(Date.now() / 1000);
  assert.ok(exp > now + 500 && exp <= now + 601, '凭证有效期应约为 600 秒');
  assert.equal(t.credential, crypto.createHmac('sha1', SECRET).update(t.username).digest('base64'), '密码应为 HMAC-SHA1(密钥, 用户名)');
  assert.deepEqual(t.urls, ['turn:turn.example.com:3478?transport=udp', 'turn:turn.example.com:3478?transport=tcp']);
  assert.equal((await fetch(`http://127.0.0.1:${PORT2}/ice?room=${room2.toLowerCase()}&token=${token2}`)).status, 200, '房间号不区分大小写');
  host2.close();

  // 访问口令：没有口令时页面、测试页、中继凭证、信令全部拒绝；带口令才放行
  for (let i = 0; i < 100 && !out3.includes('已启动'); i++) await sleep(100);
  assert.ok(out3.includes('已启动') && out3.includes('已启用'), '启用口令的服务器没有启动');
  const b3 = `http://127.0.0.1:${PORT3}`;
  for (const p of ['/', '/index.html', '/bench', '/ice?room=ABCD', '/?key=', '/?key=wrong', `/?key=${KEY}x`, `/?key=${KEY.slice(0, -1)}`]) {
    assert.equal((await fetch(b3 + p)).status, 403, `没有口令时 ${p} 应返回 403`);
  }
  assert.deepEqual(await (await fetch(`${b3}/health`)).json(), { ok: true }, '不带口令的健康检查不应泄露信息');
  assert.equal((await fetch(`${b3}/?key=${KEY}`)).status, 200);
  assert.equal((await fetch(`${b3}/bench?key=${KEY}`)).status, 200);
  // PORT 写成两个端口时，两个端口都生效，口令要求也一样
  const b3b = `http://127.0.0.1:${PORT3 + 5}`;
  assert.equal((await fetch(`${b3b}/`)).status, 403);
  assert.equal((await fetch(`${b3b}/?key=${KEY}`)).status, 200);
  const wsOpen = (u, msgs) => { const w = new WebSocket(u); w.on('message', d => msgs.push(JSON.parse(d.toString()))); return new Promise(r => w.on('open', r)).then(() => w); };
  const badMsgs = [], bad = await wsOpen(`ws://127.0.0.1:${PORT3}/ws?role=host&room=`, badMsgs);
  await sleep(150);
  assert.ok(badMsgs.some(m => m.sys === 'error'), '没有口令时信令应被拒绝');
  assert.ok(!badMsgs.some(m => m.sys === 'room'), '没有口令时不应创建房间');
  bad.close();
  // 第二个端口上的信令同样要求口令
  const altMsgs = [], alt = await wsOpen(`ws://127.0.0.1:${PORT3 + 5}/ws?role=host&room=&key=${KEY}`, altMsgs);
  await sleep(150);
  assert.match(altMsgs.find(m => m.sys === 'room').code, /^[A-Z0-9]{4}$/);
  alt.close();
  const goodMsgs = [], good = await wsOpen(`ws://127.0.0.1:${PORT3}/ws?role=host&room=&key=${KEY}`, goodMsgs);
  await sleep(150);
  const roomMsg3 = goodMsgs.find(m => m.sys === 'room'), room3 = roomMsg3.code;
  const ice3 = await (await fetch(`${b3}/ice?room=${room3}&token=${roomMsg3.token}&key=${KEY}`)).json();
  assert.equal(ice3.mode, 'off');
  assert.equal((await fetch(`${b3}/ice?room=${room3}`)).status, 403);
  assert.equal((await fetch(`${b3}/ice?room=${room3}&key=${KEY}`)).status, 404, '有口令但没有房间凭证也不能领中继');
  good.close();

  // 回归：畸形 HTTP 请求和超限 WebSocket 消息都不能再让整个进程退出
  const rawReply = await new Promise(resolve => {
    const s = net.connect(PORT, '127.0.0.1');
    let buf = '';
    s.on('connect', () => s.write('GET //[ HTTP/1.1\r\nHost: 127.0.0.1\r\nConnection: close\r\n\r\n'));
    s.on('data', d => { buf += d.toString('latin1'); });
    s.on('close', () => resolve(buf));
    s.on('error', () => resolve(buf));
    setTimeout(() => { try { s.destroy(); } catch (e) { /* ignore */ } resolve(buf); }, 2000);
  });
  assert.match(rawReply.split('\r\n')[0] || '', /^HTTP\/1\.1 400 /, '畸形 URL 应返回 400');
  const flood = new WebSocket(`ws://127.0.0.1:${PORT}/ws?role=host&room=`);
  flood.on('error', () => {});
  await new Promise(r => flood.on('open', r));
  flood.send('A'.repeat(300 * 1024), () => {});
  await sleep(300);
  try { flood.terminate(); } catch (e) { /* ignore */ }
  assert.equal(proc.exitCode, null, '超限 WS 消息不应让服务器崩溃');
  assert.equal((await fetch(`${base}/health`)).status, 200, '攻击后服务器仍应存活');
  console.log('✔ 联机服务器：页面、测试页、/ice 凭证（内置 + coturn 两种格式）、信令房间、内置 TURN 中继分配与鉴权、访问口令、畸形请求与超限消息健壮性');
  done(0);
} catch (e) {
  console.log('✘ 联机服务器测试失败\n  ' + String(e.stack || e).split('\n').slice(0, 6).join('\n  '));
  done(1);
}

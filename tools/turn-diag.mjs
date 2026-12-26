// TURN 中继诊断：检查服务器是否强制认证、连续申请多次中继分配、配额是否够用、中继端口是否都能从公网访问。
// 用法：node tools/turn-diag.mjs [服务器地址，默认 http://localhost:8080] [次数，默认 8]
//   例：node tools/turn-diag.mjs http://127.0.0.1:8765
// 自己创建一个房间来取凭证（/ice 只给房间成员发凭证），测完退出房间。
// 每次都换一个本地端口（新的五元组），和真实浏览器每条连接用新端口一样：
// 同一个五元组上释放后立刻再分配，服务器会按 RFC 5766 返回 437，那是诊断脚本的问题，不是服务器的问题。
// 每次：分配 → 为本机公网 IP 建权限 → 向中继地址发探测并等回声（收到回声 = 中继端口双向可达）→ 释放。
import crypto from 'node:crypto';
import dgram from 'node:dgram';
import WebSocket from 'ws';

const base = process.argv[2] || 'http://localhost:8080';
const N = Number(process.argv[3]) || 8;

const ws = new WebSocket(`${base.replace(/^http/, 'ws')}/ws?role=host&room=`);
const room = await new Promise((res, rej) => {
  ws.on('message', d => { const m = JSON.parse(d.toString()); if (m.sys === 'room') res(m.code); else if (m.sys === 'error') rej(new Error(m.msg)); });
  ws.on('error', () => rej(new Error('无法连接信令服务器')));
  setTimeout(() => rej(new Error('连接超时')), 8000);
});
const ice = await (await fetch(`${base}/ice?room=${room}`, { cache: 'no-store' })).json();
const turn = ice.iceServers.find(s => String(s.urls).includes('turn:'));
if (!turn) { console.log('服务器没有提供 TURN 中继'); process.exit(1); }
// 注意：new URL('turn:host:port') 的 hostname 是空的（非特殊协议走不透明路径），必须自己解析
const tm = /^turns?:(?:\/\/)?(\[[^\]]+\]|[^:/?]+)(?::(\d+))?/i.exec(String(turn.urls[0]));
const host = tm ? tm[1] : '', port = tm && tm[2] ? Number(tm[2]) : 3478;
if (!host) { console.log('TURN 地址格式不对：', turn.urls[0]); process.exit(1); }
const MAGIC = 0x2112a442;

const A = (type, value) => { const b = Buffer.alloc(4 + value.length + ((4 - value.length % 4) % 4)); b.writeUInt16BE(type, 0); b.writeUInt16BE(value.length, 2); value.copy(b, 4); return b; };
const attrs = buf => { const o = {}; let p = 20; while (p + 4 <= buf.length) { const t = buf.readUInt16BE(p), l = buf.readUInt16BE(p + 2); o[t] = buf.subarray(p + 4, p + 4 + l); p += 4 + l + ((4 - l % 4) % 4); } return o; };
const xorAddr = (ip, p) => { const b = Buffer.alloc(8); b[1] = 1; b.writeUInt16BE(p ^ (MAGIC >>> 16), 2); ip.split('.').forEach((o, i) => { b[4 + i] = Number(o) ^ ((MAGIC >>> (24 - 8 * i)) & 255); }); return b; };
const unxor = v => ({ ip: [0, 1, 2, 3].map(i => v[4 + i] ^ ((MAGIC >>> (24 - 8 * i)) & 255)).join('.'), port: v.readUInt16BE(2) ^ (MAGIC >>> 16) });
const errCode = a => (a[0x0009] ? a[0x0009][2] * 100 + a[0x0009][3] : 0);
const hmac = (msg, realm, pass) => crypto.createHmac('sha1', crypto.createHash('md5').update(`${turn.username}:${realm}:${pass}`).digest()).update(msg.subarray(0, msg.length - 24)).digest();
function build(method, list, auth) {
  if (auth) list.push(A(0x0006, Buffer.from(turn.username)), A(0x0014, Buffer.from(auth.realm)), A(0x0015, auth.nonce), A(0x0008, Buffer.alloc(20)));
  const body = Buffer.concat(list), msg = Buffer.alloc(20 + body.length);
  msg.writeUInt16BE(method, 0); msg.writeUInt16BE(body.length, 2); msg.writeUInt32BE(MAGIC, 4); crypto.randomBytes(12).copy(msg, 8); body.copy(msg, 20);
  if (auth) hmac(msg, auth.realm, turn.credential).copy(msg, msg.length - 20);
  return msg;
}
// 发一条请求并等应答；每 0.6 秒重传一次（有些网络会丢掉一条新流的第一包）
const round = (sock, msg, timeout = 5000) => new Promise(res => {
  const tx = msg.subarray(8, 20);
  let iv;
  const done = v => { clearTimeout(timer); clearInterval(iv); sock.off('message', onMsg); res(v); };
  function onMsg(b) { if (b.length >= 20 && b.subarray(8, 20).equals(tx)) done({ type: b.readUInt16BE(0), a: attrs(b) }); }
  sock.on('message', onMsg);
  const timer = setTimeout(() => done(null), timeout);
  sock.send(msg, port, host);
  iv = setInterval(() => sock.send(msg, port, host), 600);
});
// 中继回声测试：向中继地址发 STUN Binding 请求 → 服务器把它作为 Data Indication 转给本脚本 →
// 本脚本用 Send Indication 把 Binding 应答原路送回 → 探测端口收到来自中继地址的应答，说明中继端口双向可达。
// （服务器自己不会应答中继地址上的 Binding 请求，它只负责转发，所以不能直接拿"有没有应答"判断端口通不通。）
const relayEcho = (sock, auth, rel, timeout = 5000) => new Promise(res => {
  const ps = dgram.createSocket('udp4'), req = Buffer.alloc(20), tx = crypto.randomBytes(12);
  req.writeUInt16BE(0x0001, 0); req.writeUInt32BE(MAGIC, 4); tx.copy(req, 8);
  let iv, done = false;
  const finish = v => { if (done) return; done = true; clearTimeout(timer); clearInterval(iv); sock.off('message', onTurn); ps.close(); res(v); };
  function onTurn(b) {
    if (b.length < 20 || b.readUInt16BE(0) !== 0x0017) return;                 // 只处理 Data Indication
    const a = attrs(b), data = a[0x0013], peer = a[0x0012];
    if (!data || !peer || data.length < 20 || !data.subarray(8, 20).equals(tx)) return;
    const xm = Buffer.alloc(8);                                                // 应答里的 XOR-MAPPED-ADDRESS：探测端口的地址
    xm[1] = 1; xm.writeUInt16BE(peer.readUInt16BE(2) ^ (MAGIC >>> 16), 2);
    for (let i = 0; i < 4; i++) xm[4 + i] = peer[4 + i];
    const body = Buffer.concat([A(0x0020, xm)]), resp = Buffer.alloc(20 + body.length);
    resp.writeUInt16BE(0x0101, 0); resp.writeUInt16BE(body.length, 2); resp.writeUInt32BE(MAGIC, 4); tx.copy(resp, 8); body.copy(resp, 20);
    sock.send(build(0x0016, [A(0x0012, peer), A(0x0013, resp)], auth), port, host);
  }
  sock.on('message', onTurn);
  const timer = setTimeout(() => finish(false), timeout);
  ps.on('message', (b, rinfo) => { if (b.length >= 20 && b.readUInt16BE(0) === 0x0101 && b.subarray(8, 20).equals(tx) && rinfo.address === rel.ip && rinfo.port === rel.port) finish(true); });
  ps.send(req, rel.port, rel.ip);
  iv = setInterval(() => ps.send(req, rel.port, rel.ip), 400);
});

const RT = A(0x0019, Buffer.from([17, 0, 0, 0]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ok = 0, allocFail = 0, portFail = 0, open = 0, me = null;
for (let i = 1; i <= N; i++) {
  const t0 = Date.now();
  const sock = dgram.createSocket('udp4');
  const r0 = await round(sock, build(0x0003, [RT], null));
  if (!r0) { console.log(`#${i}  UDP 不通`); sock.close(); allocFail++; continue; }
  if (r0.type === 0x0103) {
    console.log('#' + i + '  ✘ 服务器接受了不带凭证的分配请求 —— 这是一台开放中继，谁都能借它转发流量，必须修（检查 coturn 是否读到了配置文件、是否启用了 use-auth-secret）');
    sock.close(); open++; continue;
  }
  if (r0.type !== 0x0113 || !r0.a[0x0014] || !r0.a[0x0015]) { console.log(`#${i}  不带凭证的请求得到意外结果：0x${r0.type.toString(16)} ${errCode(r0.a)}`); sock.close(); allocFail++; continue; }
  const auth = { realm: r0.a[0x0014].toString(), nonce: r0.a[0x0015] };
  const r = await round(sock, build(0x0003, [RT], auth));
  if (!r) { console.log(`#${i}  分配无响应`); sock.close(); allocFail++; continue; }
  if (r.type !== 0x0103) { const c = errCode(r.a); console.log(`#${i}  分配失败，错误码 ${c}${c === 437 || c === 486 ? '（配额用尽）' : ''}`); sock.close(); allocFail++; continue; }
  me = unxor(r.a[0x0020]);
  const rel = unxor(r.a[0x0016]);
  const perm = await round(sock, build(0x0008, [A(0x0012, xorAddr(me.ip, 9))], auth));
  const reach = perm && perm.type === 0x0108 ? await relayEcho(sock, auth, rel) : false;
  const rel2 = await round(sock, build(0x0004, [A(0x000d, Buffer.from([0, 0, 0, 0]))], auth));
  sock.close();
  if (reach) ok++; else portFail++;
  console.log(`#${i}  要求认证(${errCode(r0.a)})  分配成功 ${rel.ip}:${rel.port}  权限${perm && perm.type === 0x0108 ? '成功' : '失败 ' + (perm ? errCode(perm.a) : '无响应')}  中继端口${reach ? '可达' : '不可达'}  释放${rel2 && rel2.type === 0x0104 ? '成功' : '失败'}  ${Date.now() - t0} ms`);
  await sleep(300);
}
ws.close();
console.log(`\n共 ${N} 次：分配成功且中继端口可达 ${ok}，分配失败 ${allocFail}，端口不可达 ${portFail}${open ? `，开放中继 ${open} 次` : ''}`);
process.exit(ok === N ? 0 : 2);

// TURN 中继自检：从本机向联机服务器申请一次中继分配，确认 UDP 3478 和中继端口都能通。
// 用法：node tools/turn-check.mjs [服务器地址，默认 http://localhost:8080]
import crypto from 'node:crypto';
import dgram from 'node:dgram';
import WebSocket from 'ws';

const base = process.argv[2] || 'http://localhost:8080';
const ws = new WebSocket(`${base.replace(/^http/, 'ws')}/ws?role=host&room=`);
const room = await new Promise((res, rej) => {
  ws.on('message', d => { const m = JSON.parse(d.toString()); if (m.sys === 'room') res(m.code); else if (m.sys === 'error') rej(new Error(m.msg)); });
  ws.on('error', () => rej(new Error('无法连接信令服务器')));
  setTimeout(() => rej(new Error('连接超时')), 8000);
});
const ice = await (await fetch(`${base}/ice?room=${room}`, { cache: 'no-store' })).json();
ws.close();
console.log('ICE 配置：', JSON.stringify(ice.iceServers.map(s => ({ urls: s.urls, username: s.username, credential: s.credential ? '（已隐藏）' : undefined }))));
const turn = ice.iceServers.find(s => String(s.urls).includes('turn:'));
if (!turn) { console.log('服务器没有提供 TURN 中继'); process.exit(1); }
// 注意：new URL('turn:host:port') 的 hostname 是空的（非特殊协议走不透明路径），必须自己解析
const tm = /^turns?:(?:\/\/)?(\[[^\]]+\]|[^:/?]+)(?::(\d+))?/i.exec(String(turn.urls[0]));
const host = process.argv[3] || (tm ? tm[1] : ''), port = tm && tm[2] ? Number(tm[2]) : 3478;   // 第三个参数可指定 TURN 地址（如 127.0.0.1）
if (!host) { console.log('TURN 地址格式不对：', turn.urls[0]); process.exit(1); }

const A = (type, value) => { const b = Buffer.alloc(4 + value.length + ((4 - value.length % 4) % 4)); b.writeUInt16BE(type, 0); b.writeUInt16BE(value.length, 2); value.copy(b, 4); return b; };
const attrs = buf => { const o = {}; let p = 20; while (p + 4 <= buf.length) { const t = buf.readUInt16BE(p), l = buf.readUInt16BE(p + 2); o[t] = buf.subarray(p + 4, p + 4 + l); p += 4 + l + ((4 - l % 4) % 4); } return o; };
// method 默认是分配（0x0003）；传 0x0004 + LIFETIME=0 就是释放
function allocate(user, realm, pass, nonce, method = 0x0003, extra = null) {
  const list = method === 0x0003 ? [A(0x0019, Buffer.from([17, 0, 0, 0]))] : [];
  if (extra) list.push(...extra);
  if (user) list.push(A(0x0006, Buffer.from(user)), A(0x0014, Buffer.from(realm)), A(0x0015, nonce), A(0x0008, Buffer.alloc(20)));
  const body = Buffer.concat(list), msg = Buffer.alloc(20 + body.length);
  msg.writeUInt16BE(method, 0); msg.writeUInt16BE(body.length, 2); msg.writeUInt32BE(0x2112a442, 4); crypto.randomBytes(12).copy(msg, 8); body.copy(msg, 20);
  if (user) crypto.createHmac('sha1', crypto.createHash('md5').update(`${user}:${realm}:${pass}`).digest()).update(msg.subarray(0, msg.length - 24)).digest().copy(msg, msg.length - 20);
  return msg;
}
// 整个过程用同一个 socket：coturn 的 nonce 绑定在来源地址上，换端口会被判为 438 Stale Nonce。
// 每 0.6 秒重传一次：有些网络（云 NAT 网关、家用路由器）会丢掉一条新流的第一包。
const sock = dgram.createSocket('udp4');
const round = msg => new Promise(res => {
  let timer, iv;
  const done = v => { clearTimeout(timer); clearInterval(iv); sock.off('message', onMsg); res(v); };
  function onMsg(b) { if (b.length >= 20 && b.subarray(8, 20).equals(msg.subarray(8, 20))) done({ type: b.readUInt16BE(0), a: attrs(b) }); }
  sock.on('message', onMsg);
  timer = setTimeout(() => done(null), 5000);
  sock.send(msg, port, host);
  iv = setInterval(() => sock.send(msg, port, host), 600);
});
const xor = v => ({ ip: [0, 1, 2, 3].map(i => v[4 + i] ^ ((0x2112a442 >>> (24 - 8 * i)) & 255)).join('.'), port: v.readUInt16BE(2) ^ (0x2112a442 >>> 16) });

const r1 = await round(allocate(null));
if (!r1) { console.log(`✘ ${host}:${port} 的 UDP 不通（安全组或防火墙没放行 UDP ${port}）`); process.exit(1); }
if (r1.type !== 0x0113) { console.log('✘ 服务器返回了意外的结果'); process.exit(1); }
const code = r1.a[0x0009] ? r1.a[0x0009][2] * 100 + r1.a[0x0009][3] : 0;
console.log(`服务器可达，要求认证（${code}）`);
const r2 = await round(allocate(turn.username, r1.a[0x0014].toString(), turn.credential, r1.a[0x0015]));
if (!r2 || r2.type !== 0x0103) { console.log('✘ 中继分配失败：', r2 && r2.a[0x0009] ? r2.a[0x0009][2] * 100 + r2.a[0x0009][3] : '无响应'); process.exit(1); }
// 用完就释放这次分配，并关闭 socket（否则 Node 不会退出）
await round(allocate(turn.username, r1.a[0x0014].toString(), turn.credential, r1.a[0x0015], 0x0004, [A(0x000d, Buffer.from([0, 0, 0, 0]))]));
sock.close();
console.log('✔ 中继分配成功，分配到的中继地址：', xor(r2.a[0x0016]));
process.exit(0);

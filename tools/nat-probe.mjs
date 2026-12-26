// NAT 类型探测：看同一个本地端口访问两个不同目标时，公网映射端口是否变化（RFC 5780 的思路）。
// 用法：node tools/nat-probe.mjs [stun主机[:端口]] [第二个stun主机[:端口]]
//   只给一个服务器时，用它返回的 OTHER-ADDRESS 作为第二个目标（coturn 支持）。
import dgram from 'node:dgram';
import crypto from 'node:crypto';

const MAGIC = 0x2112a442;
const parse = s => { const [h, p] = s.split(':'); return { host: h, port: Number(p) || 3478 }; };
const targets = process.argv.slice(2).map(parse);
if (!targets.length) targets.push(parse('stun.l.google.com:19302'));

function parseResponse(buf, txid) {
  if (buf.length < 20 || buf.readUInt16BE(0) !== 0x0101 || !buf.subarray(8, 20).equals(txid)) return null;
  const out = {};
  let o = 20;
  while (o + 4 <= buf.length) {
    const type = buf.readUInt16BE(o), len = buf.readUInt16BE(o + 2), v = buf.subarray(o + 4, o + 4 + len);
    // XOR-MAPPED-ADDRESS / RESPONSE-ORIGIN / OTHER-ADDRESS
    if ((type === 0x0020 || type === 0x802b || type === 0x802c) && v.length >= 8 && v[1] === 1) {
      const name = type === 0x0020 ? 'mapped' : type === 0x802b ? 'origin' : 'other';
      out[name] = { ip: [0, 1, 2, 3].map(i => v[4 + i] ^ ((MAGIC >>> (24 - 8 * i)) & 255)).join('.'), port: v.readUInt16BE(2) ^ (MAGIC >>> 16) };
    }
    o += 4 + len + ((4 - len % 4) % 4);
  }
  return out;
}
function query(sock, t, timeout = 3000) {
  return new Promise(res => {
    const msg = Buffer.alloc(20), tx = crypto.randomBytes(12);
    msg.writeUInt16BE(0x0001, 0); msg.writeUInt32BE(MAGIC, 4); tx.copy(msg, 8);
    const timer = setTimeout(() => { sock.off('message', onMsg); res(null); }, timeout);
    function onMsg(buf) {
      const r = parseResponse(buf, tx);
      if (r) { clearTimeout(timer); sock.off('message', onMsg); res(r); }
    }
    sock.on('message', onMsg);
    sock.send(msg, t.port, t.host, () => {});
  });
}

const sock = dgram.createSocket('udp4');
const r1 = await query(sock, targets[0]);
if (!r1) {
  console.log(JSON.stringify({ reachable: false, note: 'UDP 不通，或 STUN 服务器没有响应' }, null, 2));
  process.exit(0);
}
const second = targets[1] || r1.other || null;
const r2 = second ? await query(sock, second) : null;
// 过滤行为：换一个本地端口，先问主地址（打开"防火墙"），再直接问另一个地址
let filtering = '未知（服务器未返回 OTHER-ADDRESS）';
if (r1.other) {
  const s2 = dgram.createSocket('udp4');
  await query(s2, targets[0]);
  const r3 = await query(s2, r1.other);
  s2.close();
  filtering = r3 ? '端点无关过滤（全锥形）' : '地址或端口相关过滤（受限锥形）';
}
sock.close();
const same = !!r2 && r1.mapped.ip === r2.mapped.ip && r1.mapped.port === r2.mapped.port;
console.log(JSON.stringify({
  reachable: true, target: targets[0], mapped: r1.mapped, secondTarget: second, mappedSecond: r2 ? r2.mapped : null,
  mapping: !r2 ? '无法判断（只有一个目标）' : same ? '端点无关映射（锥形 NAT 或公网直连）' : '地址相关映射（对称型 NAT）',
  filtering,
}, null, 2));

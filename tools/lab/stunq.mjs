// 实验用：同一个本地端口依次问三个 STUN 服务器，打印各自看到的映射地址。
// 映射端口随目标变化 = 对称型 NAT；不变 = 锥形 NAT。
// 用法：node stunq.mjs [host:port ...]（不传时用下面的默认地址）
import crypto from 'node:crypto';
import dgram from 'node:dgram';

const MAGIC = 0x2112a442;
const sock = dgram.createSocket('udp4');
const query = (host, port) => new Promise(res => {
  const msg = Buffer.alloc(20), tx = crypto.randomBytes(12);
  msg.writeUInt16BE(0x0001, 0); msg.writeUInt32BE(MAGIC, 4); tx.copy(msg, 8);
  const iv = setInterval(() => sock.send(msg, port, host), 500);
  const timer = setTimeout(() => { clearInterval(iv); res(`${host}:${port} -> 无响应`); }, 4000);
  sock.on('message', b => {
    if (b.length < 20 || b.readUInt16BE(0) !== 0x0101 || !b.subarray(8, 20).equals(tx)) return;
    let p = 20, mapped = '?';
    while (p + 4 <= b.length) {
      const t = b.readUInt16BE(p), l = b.readUInt16BE(p + 2);
      if (t === 0x0020 && l >= 8) {
        const v = b.subarray(p + 4, p + 12);
        mapped = [0, 1, 2, 3].map(i => v[4 + i] ^ ((MAGIC >>> (24 - 8 * i)) & 255)).join('.') + ':' + (v.readUInt16BE(2) ^ (MAGIC >>> 16));
      }
      p += 4 + l + ((4 - l % 4) % 4);
    }
    clearTimeout(timer); clearInterval(iv); sock.off('message', onMsg); res(`${host}:${port} -> 映射 ${mapped}`);
  });
  const onMsg = () => {};
  sock.send(msg, port, host);
});

const targets = process.argv.slice(2).length
  ? process.argv.slice(2).map(s => s.split(':'))
  : [['10.200.2.2', 3479], ['192.168.0.64', 3478]];
for (const [h, p] of targets) console.log(await query(h, Number(p)));
sock.close();

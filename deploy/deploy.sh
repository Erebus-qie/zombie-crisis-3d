#!/usr/bin/env bash
# 公网部署脚本（Ubuntu / Debian，root 运行）。把本目录的 server.mjs、dist、tools 装到 /opt/zc3d，
# 安装 Node 和 coturn，写好配置并启动服务，最后自检。
# 用法：PUBLIC_IP=<公网IP> PRIVATE_IP=<内网IP> ./deploy/deploy.sh
# 先在云控制台的安全组放行：TCP 8080、UDP 3478、TCP 3478、UDP 49152-49300
# 可选：TURN_CAP=0 不装中继流量上限；ZC3D_CAP_BYTES=字节数 改每日额度（默认 3 GiB）
set -euo pipefail
DIR="$(cd "$(dirname "$0")/.." && pwd)"
PUBLIC_IP="${PUBLIC_IP:?请设置公网 IP}"; PRIVATE_IP="${PRIVATE_IP:?请设置服务器内网 IP}"
PORT="${PORT:-8080}"; TURN_PORT=3478; RELAY_MIN=49152; RELAY_MAX=49300
TURN_CAP="${TURN_CAP:-1}"
NODE_VER="${NODE_VER:-v24.15.0}"

if ! command -v node >/dev/null; then
  mkdir -p /opt/node
  curl -fsSL -o /tmp/node.tar.xz "https://registry.npmmirror.com/-/binary/node/${NODE_VER}/node-${NODE_VER}-linux-x64.tar.xz"
  tar -xJf /tmp/node.tar.xz -C /opt/node --strip-components=1
  ln -sf /opt/node/bin/node /usr/local/bin/node; ln -sf /opt/node/bin/npm /usr/local/bin/npm
fi
if ! command -v turnserver >/dev/null; then
  apt-get update -qq
  DEBIAN_FRONTEND=noninteractive apt-get install -y -qq coturn
fi

mkdir -p /opt/zc3d
cp -r "$DIR/server.mjs" "$DIR/package.json" "$DIR/dist" "$DIR/tools" "$DIR/deploy" /opt/zc3d/
(cd /opt/zc3d && npm install --omit=dev)

# 游戏服务器配置：TURN_MODE=external 表示中继由 coturn 提供，凭证用共享密钥签发
if [ ! -f /etc/zc3d.env ]; then
  SECRET=$(head -c 16 /dev/urandom | od -An -tx1 | tr -d ' \n')
  printf 'PORT=%s\nTURN_MODE=external\nTURN_PORT=%s\nTURN_SECRET=%s\nPUBLIC_HOST=%s\nICE_TTL=600\n# 访问口令：去掉注释并填上口令后，页面、测试页、中继凭证、信令都要带 ?key=… 才放行\n# ACCESS_KEY=\n' "$PORT" "$TURN_PORT" "$SECRET" "$PUBLIC_IP" > /etc/zc3d.env
  chmod 600 /etc/zc3d.env
fi
{
  echo "listening-port=$TURN_PORT"
  echo "relay-ip=$PRIVATE_IP"
  echo "external-ip=$PUBLIC_IP/$PRIVATE_IP"
  echo "min-port=$RELAY_MIN"
  echo "max-port=$RELAY_MAX"
  echo fingerprint
  echo use-auth-secret
  echo "static-auth-secret=$(grep '^TURN_SECRET=' /etc/zc3d.env | cut -d= -f2)"
  echo realm=zc3d
  # 配额按"房间"计（凭证用户名里带房间号）。每条连接会同时申请 UDP 和 TCP 两种中继，
  # 重连时旧分配可能还没释放，所以每个房间留 24 个、总量 120 个（约 30 局同时中继）。
  echo total-quota=120
  echo user-quota=24
  echo no-multicast-peers
  # 拒绝把 TURN 当内网 UDP 代理使用：私网、回环、链路本地、ULA 一律不可作为中继对端
  echo denied-peer-ip=0.0.0.0-0.255.255.255
  echo denied-peer-ip=10.0.0.0-10.255.255.255
  echo denied-peer-ip=100.64.0.0-100.127.255.255
  echo denied-peer-ip=127.0.0.0-127.255.255.255
  echo denied-peer-ip=169.254.0.0-169.254.255.255
  echo denied-peer-ip=172.16.0.0-172.31.255.255
  echo denied-peer-ip=192.168.0.0-192.168.255.255
  echo denied-peer-ip=::1
  echo denied-peer-ip=fc00::-fdff:ffff:ffff:ffff:ffff:ffff:ffff:ffff
  echo denied-peer-ip=fe80::-febf:ffff:ffff:ffff:ffff:ffff:ffff:ffff
  # 注意：不要写 no-loopback-peers —— coturn 4.5.2 不认这个选项（会报 Bad configuration format），
  # 而且 4.5.2 起默认就拒绝回环地址的对端。
  echo no-cli
  echo log-file=/var/log/turnserver.log
  echo simple-log
} > /etc/turnserver.conf
# 关键：coturn 以 turnserver 用户运行，配置文件必须让它读得到。
# 600 root:root 会让它读不到配置而退回默认设置（无认证、默认端口范围、只报内网地址）——那等于一台开放中继。
chown root:turnserver /etc/turnserver.conf
chmod 640 /etc/turnserver.conf
touch /var/log/turnserver.log
chown turnserver:turnserver /var/log/turnserver.log
chmod 640 /var/log/turnserver.log
sed -i 's/^#*TURNSERVER_ENABLED=.*/TURNSERVER_ENABLED=1/' /etc/default/coturn

cp "$DIR/deploy/zc3d.service" /etc/systemd/system/zc3d.service
systemctl daemon-reload
systemctl enable --now zc3d
: > /var/log/turnserver.log
systemctl restart coturn
sleep 2

# 中继流量每日上限（防止被人借道刷流量）：开机后 2 分钟应用一次，每天 0:05 复位
if [ "$TURN_CAP" = "1" ]; then
  install -m 755 "$DIR/deploy/turn-cap.sh" /usr/local/sbin/zc3d-turn-cap.sh
  cp "$DIR/deploy/turn-cap.service" /etc/systemd/system/zc3d-turn-cap.service
  cp "$DIR/deploy/turn-cap.timer" /etc/systemd/system/zc3d-turn-cap.timer
  systemctl daemon-reload
  systemctl enable --now zc3d-turn-cap.timer
  /usr/local/sbin/zc3d-turn-cap.sh
fi

echo "zc3d: $(systemctl is-active zc3d)  coturn: $(systemctl is-active coturn)"
curl -s "http://localhost:$PORT/health"; echo

# 自检：coturn 必须读到了配置；不带凭证的分配必须被拒绝，带凭证的分配必须成功。
# （TURN 地址用 127.0.0.1，避免依赖云厂商是否支持"自己访问自己的公网 IP"）
if grep -q 'Cannot find config file' /var/log/turnserver.log; then echo "✘ coturn 没读到配置文件"; exit 1; fi
if grep -q 'Bad configuration format' /var/log/turnserver.log; then echo "✘ coturn 配置里有它不认识的选项："; grep 'Bad configuration format' /var/log/turnserver.log; exit 1; fi
node /opt/zc3d/tools/turn-check.mjs "http://localhost:$PORT" 127.0.0.1

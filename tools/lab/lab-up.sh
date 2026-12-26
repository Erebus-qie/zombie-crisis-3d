#!/usr/bin/env bash
# 对称型 NAT 实验环境（只在服务器上、只在测试期间存在）。
# 两个客户端各自躲在一条"对称型 NAT"后面（网络命名空间 + iptables MASQUERADE --random-fully：
# 每访问一个新目标就换一个源端口，且只放行自己发过包的对端），接到主机的实验网段 10.200.2.0/24。
# 主机在这个网段上提供：游戏服务器（10.200.2.2:8080，实验客户端经它交换连接信息）和一个只供实验用的 coturn（10.200.2.2:13479）。
# 用法：lab-up.sh      建立；lab-down.sh 拆除。
set -euo pipefail
SECRET=$(grep '^TURN_SECRET=' /etc/zc3d.env | cut -d= -f2)
[ -n "$SECRET" ] || { echo '读不到 TURN_SECRET'; exit 1; }

# ---- 命名空间与网桥 ----
ip link del zl-br 2>/dev/null || true
for l in zl-ha zl-hb zl-h- zl-ao zl-ai zl-bo zl-bi zl-ca zl-cb; do ip link del "$l" 2>/dev/null || true; done
for n in zc-cli-a zc-nat-a zc-cli-b zc-nat-b; do ip netns del "$n" 2>/dev/null || true; done

ip netns add zc-nat-a; ip netns add zc-cli-a; ip netns add zc-nat-b; ip netns add zc-cli-b
ip link add zl-br type bridge
ip addr add 10.200.2.2/24 dev zl-br
ip link set zl-br up

# nat：外侧网卡（接网桥）、内侧网卡（接客户端）、内侧网段
make_nat() {   # $1=nat 命名空间  $2=外侧网卡  $3=外侧地址  $4=内侧网卡  $5=内侧网段  $6=客户端命名空间  $7=客户端网卡  $8=客户端地址
  ip link add "zl-h${4:3:1}" type veth peer name "$2" 2>/dev/null || true
  ip link set "zl-h${4:3:1}" master zl-br; ip link set "zl-h${4:3:1}" up; ip link set "$2" netns "$1"
  ip link add "$4" type veth peer name "$7"; ip link set "$4" netns "$1"; ip link set "$7" netns "$6"
  ip -n "$1" link set lo up
  ip -n "$1" addr add "$3/24" dev "$2"; ip -n "$1" link set "$2" up
  ip -n "$1" addr add "$5.1/24" dev "$4"; ip -n "$1" link set "$4" up
  ip -n "$1" route add default via 10.200.2.2          # NAT 自己到"外网"（主机）的默认路由
  ip netns exec "$1" sysctl -qw net.ipv4.ip_forward=1
  # 对称型 NAT：MASQUERADE + --random-fully（每个目标一个不同的源端口），conntrack 默认只放行发过包的对端
  ip netns exec "$1" iptables -t nat -A POSTROUTING -s "$5.0/24" -o "$2" -j MASQUERADE --random-fully
  # 外侧不能主动连进内侧网段（真实 NAT 的内侧从外面是路由不到的）：只放行内侧自己发起的连接的回包
  ip netns exec "$1" iptables -A FORWARD -i "$2" -o "$4" -m conntrack --ctstate ESTABLISHED,RELATED -j ACCEPT
  ip netns exec "$1" iptables -A FORWARD -i "$2" -o "$4" -j DROP
  ip -n "$6" link set lo up
  ip -n "$6" addr add "$8/24" dev "$7"; ip -n "$6" link set "$7" up
  ip -n "$6" route add default via "$5.1"
}
make_nat zc-nat-a zl-ao 10.200.2.1 zl-ai 10.200.1 zc-cli-a zl-ca 10.200.1.2
make_nat zc-nat-b zl-bo 10.200.2.3 zl-bi 10.200.3 zc-cli-b zl-cb 10.200.3.2

# 主机在两个 NAT 之间转发（实验网段内部互通）
sysctl -qw net.ipv4.ip_forward=1

# ---- 实验用 coturn：只监听实验网段，不暴露到公网；与正式服务共用密钥和 realm ----
if [ -f /run/turnserver-lab.pid ] && kill -0 "$(cat /run/turnserver-lab.pid)" 2>/dev/null; then kill "$(cat /run/turnserver-lab.pid)" || true; sleep 1; fi
cat > /etc/turnserver-lab.conf <<EOF
listening-port=13479
listening-ip=10.200.2.2
relay-ip=10.200.2.2
min-port=49400
max-port=49449
fingerprint
use-auth-secret
static-auth-secret=$SECRET
realm=zc3d
total-quota=48
user-quota=40
no-multicast-peers
no-cli
log-file=/var/log/turnserver-lab.log
simple-log
EOF
chown root:turnserver /etc/turnserver-lab.conf; chmod 640 /etc/turnserver-lab.conf
touch /var/log/turnserver-lab.log; chown turnserver:turnserver /var/log/turnserver-lab.log
turnserver -c /etc/turnserver-lab.conf --pidfile=/run/turnserver-lab.pid --daemon
sleep 1
kill -0 "$(cat /run/turnserver-lab.pid)" 2>/dev/null && echo "lab coturn 已启动 (pid $(cat /run/turnserver-lab.pid))"
ss -lunp | grep -E '10\.200\.2\.2:3479' | head -2

# ---- 连通性自检 ----
for c in a b; do
  ip netns exec "zc-cli-$c" ping -c1 -W2 10.200.2.2 >/dev/null && echo "client $c -> 10.200.2.2 可达"
done
ip netns exec zc-cli-a ping -c1 -W2 10.200.1.2 >/dev/null && echo "client a -> 自己的 NAT 可达"
echo "实验环境已就绪"

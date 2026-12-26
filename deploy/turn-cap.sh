#!/usr/bin/env bash
# 中继流量每日上限。TURN 的收发流量（3478 端口和中继端口 49152-49300，UDP + TCP，两个方向合计）
# 超过 CAP_BYTES 后直接丢弃：游戏会退回点对点直连或断开，信令（8080）和其他服务不受影响。
# 用法：zc3d-turn-cap.sh          重新应用规则并把额度复位（开机时和每天 0 点由 systemd 定时器调用）
#       zc3d-turn-cap.sh status   查看剩余额度和已丢弃的包数
# 额度：环境变量 ZC3D_CAP_BYTES，默认 3 GiB/天（约 1.08 元/天，按 0.36 元/GB）。
set -euo pipefail
CHAIN=ZC3D_CAP
CAP_BYTES="${ZC3D_CAP_BYTES:-3221225472}"
RELAY="49152:49300"

if [ "${1:-}" = "status" ]; then
  iptables -L "$CHAIN" -v -n | sed -n '1,6p'
  exit 0
fi

# 清掉旧规则（不存在也没关系）
for c in INPUT OUTPUT; do
  for spec in "-p udp --dport 3478" "-p tcp --dport 3478" "-p udp --dport $RELAY" "-p udp --sport 3478" "-p tcp --sport 3478" "-p udp --sport $RELAY"; do
    # shellcheck disable=SC2086
    iptables -D "$c" $spec -j "$CHAIN" 2>/dev/null || true
  done
done
iptables -F "$CHAIN" 2>/dev/null || true
iptables -X "$CHAIN" 2>/dev/null || true

# 所有中继流量先跳到这条链：额度内放行（RETURN 回原链继续），超额丢弃。两条规则共用一个计数器。
iptables -N "$CHAIN"
iptables -A "$CHAIN" -m quota --quota "$CAP_BYTES" -j RETURN
iptables -A "$CHAIN" -j DROP
for c in INPUT OUTPUT; do
  for spec in "-p udp --dport 3478" "-p tcp --dport 3478" "-p udp --dport $RELAY" "-p udp --sport 3478" "-p tcp --sport 3478" "-p udp --sport $RELAY"; do
    # shellcheck disable=SC2086
    iptables -A "$c" $spec -j "$CHAIN"
  done
done
logger -t zc3d-turn-cap "中继流量上限已复位为 $CAP_BYTES 字节" 2>/dev/null || true

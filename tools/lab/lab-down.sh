#!/usr/bin/env bash
# 拆除对称型 NAT 实验环境：停掉实验用 coturn，删掉命名空间、网桥和临时配置。
# 正式服务（zc3d、coturn、流量上限）不受影响。
set -uo pipefail
if [ -f /run/turnserver-lab.pid ]; then kill "$(cat /run/turnserver-lab.pid)" 2>/dev/null || true; rm -f /run/turnserver-lab.pid; fi
# 主机上为"实验客户端访问公网"临时加的源地址转换规则（如果加过）
iptables -t nat -D POSTROUTING -s 10.200.2.0/24 -o eth0 -j MASQUERADE 2>/dev/null || true
for n in zc-cli-a zc-nat-a zc-cli-b zc-nat-b; do ip netns del "$n" 2>/dev/null || true; done
ip link del zl-br 2>/dev/null || true
for l in zl-ha zl-hb zl-h- zl-ao zl-ai zl-bo zl-bi zl-ca zl-cb; do ip link del "$l" 2>/dev/null || true; done
rm -f /etc/turnserver-lab.conf /var/log/turnserver-lab.log
echo "实验环境已拆除"

#!/usr/bin/env bash
# 实验：命名空间 a 当房主、b 当客人，两边都躲在模拟的对称型 NAT 后面，经实验网段上的 coturn（10.200.2.2:13479）通信。
# 用法（在服务器上）：MODE=relay|stun|turn N=10 bash labrun.sh
cd /opt/zc3d-lab
MODE="${MODE:-relay}"; N="${N:-3}"
rm -f /tmp/lab-room.txt /tmp/lab-a.json /tmp/lab-b.json /tmp/lab-a.log /tmp/lab-b.log
COMMON="--sig http://10.200.2.2:8080 --turn turn:10.200.2.2:13479?transport=udp --stun stun:10.200.2.2:13479 --n $N"
timeout 220 ip netns exec zc-cli-a node lab-client.mjs --role host $COMMON --mode "$MODE" --out /tmp/lab-a.json --codefile /tmp/lab-room.txt < /dev/null > /tmp/lab-a.log 2>&1 &
HOSTPID=$!
for i in $(seq 1 100); do [ -s /tmp/lab-room.txt ] && break; sleep 0.1; done
ROOM=$(cat /tmp/lab-room.txt 2>/dev/null)
echo "room=$ROOM mode=$MODE n=$N"
timeout 220 ip netns exec zc-cli-b node lab-client.mjs --role guest --room "$ROOM" $COMMON --out /tmp/lab-b.json < /dev/null > /tmp/lab-b.log 2>&1 &
GUESTPID=$!
wait $HOSTPID
sleep 3
kill $GUESTPID 2>/dev/null || true
echo "--- host (client a)"; head -20 /tmp/lab-a.log
echo "--- guest (client b)"; head -20 /tmp/lab-b.log

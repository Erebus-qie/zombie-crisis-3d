// 联机会话：WebSocket 信令（只交换连接信息）+ WebRTC 数据通道（之后的游戏数据点对点传输）。
// 房主负责模拟并广播状态快照；客人只发送输入、接收快照（见 sim/netcode.js）。
const ICE = [{ urls: 'stun:stun.l.google.com:19302' }];

export class Net {
  // h: { onStatus(text), onOpen(), onCtrl(msg), onState(rawJson), onClose(reason) }
  constructor(h) {
    this.h = h;
    this.role = null; this.room = '';
    this.ws = null; this.pc = null; this.ctrl = null; this.state = null;
    this.open = false; this.closed = false; this.pending = [];
    this.iceOverride = h.ice || null;      // 测试用：直接指定 { servers, policy }
    this.key = ''; this.token = '';
    this.tries = 0; this.watch = null; this.blip = null; this.refresh = null;
    this.sigQ = Promise.resolve();         // 信令消息必须串行处理：offer 与紧随其后的 ICE 候选不能并发创建 RTCPeerConnection
    try { this.key = new URLSearchParams(location.search).get('key') || ''; } catch (e) { /* 非浏览器环境 */ }
  }

  // 联机必须通过 http(s) 打开页面（需要同源的 WebSocket 信令）；直接双击文件时不可用
  static supported() {
    return typeof WebSocket !== 'undefined' && typeof RTCPeerConnection !== 'undefined' && /^https?:$/.test(location.protocol);
  }

  connect(role, room) {
    this.role = role; this.room = room || ''; this.token = '';
    const proto = location.protocol === 'https:' ? 'wss' : 'ws';
    let ws;
    try { ws = new WebSocket(`${proto}://${location.host}/ws?role=${role}&room=${encodeURIComponent(this.room)}${this.key ? '&key=' + encodeURIComponent(this.key) : ''}`); }
    catch (e) { this.fail('无法连接信令服务器'); return; }
    this.ws = ws;
    ws.onopen = () => this.h.onStatus('正在连接服务器…');
    ws.onerror = () => { if (!this.open) this.fail('信令服务器连接失败'); };
    ws.onclose = () => { if (!this.open) this.fail('与信令服务器的连接已断开'); };
    ws.onmessage = e => {
      this.sigQ = this.sigQ.then(() => this.onSignal(e.data)).catch(err => {
        this.fail('建立连接失败：' + (err && err.message ? err.message : err));
      });
    };
  }

  send(obj) {
    if (this.ws && this.ws.readyState === 1) this.ws.send(JSON.stringify(obj));
  }

  async onSignal(raw) {
    if (this.closed) return;
    let m;
    try { m = JSON.parse(raw); } catch (e) { return; }
    if (m.sys === 'room') {
      this.room = m.code;
      this.token = typeof m.token === 'string' ? m.token : '';
      this.h.onStatus(this.role === 'host' ? `房间号：${m.code}　等待队友加入…` : `已加入房间 ${m.code}，正在连接房主…`);
      return;
    }
    if (m.sys === 'joined') { this.h.onStatus(`队友已加入（房间 ${this.room}），正在建立点对点连接…`); await this.startOffer(); return; }
    // 数据通道已经建立后，信令连接断开不代表游戏连接断开（P2P 仍可直接通信）
    if (m.sys === 'gone') { if (!this.open) this.fail('对方已离开'); return; }
    if (m.sys === 'error' || m.sys === 'full') { this.fail(m.msg || '无法加入房间'); return; }
    if (!m.sdp && !m.cand) return;
    // 房主没有连接时收到的候选 / 应答都是上一轮重试留下的，直接忽略（不要为它们新建连接）
    if (this.role === 'host' && !this.pc) return;
    // 房主重新发起了连接（自动重试）：先丢掉旧连接，再用新的中继凭证建一条
    if (m.sdp && m.sdp.type === 'offer' && this.pc) this.dropPc();
    await this.ensurePc();
    if (m.sdp) {
      try { await this.pc.setRemoteDescription(m.sdp); }
      catch (e) { return; }                       // 过期的提议 / 应答（重试时可能遇到），忽略
      for (const c of this.pending) { try { await this.pc.addIceCandidate(c); } catch (e) { /* 过期候选 */ } }
      this.pending.length = 0;
      if (m.sdp.type === 'offer') {
        const ans = await this.pc.createAnswer();
        await this.pc.setLocalDescription(ans);
        this.send({ sdp: this.pc.localDescription });
        this.armWatch();
      }
    } else if (m.cand) {
      // 候选可能先于对方描述到达，先存着
      if (this.pc.remoteDescription) { try { await this.pc.addIceCandidate(m.cand); } catch (e) { /* 过期候选 */ } }
      else if (this.pending.length < 100) this.pending.push(m.cand);
    }
  }

  // 握手看门狗：12 秒内数据通道没打开就重试（最多 3 次）
  armWatch() {
    clearTimeout(this.watch);
    this.watch = setTimeout(() => { this.watch = null; if (!this.open && !this.closed) this.retry('连接超时'); }, 12000);
  }

  // 连接没建立起来时自动重试：丢掉旧连接，房主重新发提议。
  // 故意等 1.5 秒再重连：浏览器会复用刚用过的本地端口，立刻重连会撞上服务器上还没释放的旧中继会话。
  retry(reason) {
    if (this.closed || this.open) return;
    if (this.tries >= 3 || !this.ws || this.ws.readyState !== 1) { this.fail(reason); return; }
    this.tries++;
    this.h.onStatus(`${reason}，正在重试（第 ${this.tries} 次）…`);
    this.dropPc();
    if (this.role === 'host') {
      setTimeout(() => { if (!this.closed && !this.open && !this.pc) this.startOffer().catch(e => this.fail('建立连接失败：' + e.message)); }, 1500);
    } else {
      // 客人：旧连接已丢弃，等房主重新发提议；20 秒还没等到就再记一次重试（次数用完会断开）
      this.watch = setTimeout(() => { this.watch = null; if (!this.open && !this.closed && !this.pc) this.retry('等待房主重连超时'); }, 20000);
    }
  }

  dropPc() {
    clearTimeout(this.watch); this.watch = null;
    try { if (this.pc) this.pc.close(); } catch (e) { /* ignore */ }
    this.pc = this.ctrl = this.state = null;
    this.pending.length = 0;
  }

  async ensurePc() {
    if (!this.pc) {
      const ice = await this.fetchIce();
      this.pc = new RTCPeerConnection({ iceServers: ice.servers, iceTransportPolicy: ice.policy || 'all' });
      this.bind(this.pc);
    }
    return this.pc;
  }

  // 向服务器要 STUN/TURN 配置。拿不到就退回公共 STUN（没有中继）。
  async fetchIce() {
    if (this.iceOverride) return this.iceOverride;
    try {
      const r = await fetch(`/ice?room=${encodeURIComponent(this.room)}${this.token ? '&token=' + encodeURIComponent(this.token) : ''}${this.key ? '&key=' + encodeURIComponent(this.key) : ''}`, { cache: 'no-store' });
      if (r.ok) {
        const j = await r.json();
        if (j && Array.isArray(j.iceServers) && j.iceServers.length) return { servers: j.iceServers, policy: 'all' };
      }
    } catch (e) { /* 用默认值 */ }
    return { servers: ICE, policy: 'all' };
  }

  // 当前连接走的是哪条路：host 局域网直连 / srflx、prflx 经 STUN 穿透 / relay 经 TURN 中继
  async path() {
    if (!this.pc || !this.pc.getStats) return null;
    try {
      const st = await this.pc.getStats(), cands = new Map();
      let pair = null;
      st.forEach(r => {
        if (r.type === 'local-candidate' || r.type === 'remote-candidate') cands.set(r.id, r);
        if (r.type === 'candidate-pair' && (r.state === 'succeeded' || r.nominated) && (!pair || r.nominated)) pair = r;
      });
      if (!pair) return null;
      const l = cands.get(pair.localCandidateId), r = cands.get(pair.remoteCandidateId);
      return { local: l ? l.candidateType : '?', remote: r ? r.candidateType : '?', protocol: l ? l.protocol : '?', rtt: pair.currentRoundTripTime };
    } catch (e) { return null; }
  }

  async startOffer() {
    const pc = await this.ensurePc();
    this.ctrl = pc.createDataChannel('ctrl', { ordered: true });                         // 可靠通道：输入、事件、控制
    this.state = pc.createDataChannel('state', { ordered: false, maxRetransmits: 0 });   // 不可靠通道：状态快照（丢了就用下一个）
    this.bind(pc);
    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    this.send({ sdp: pc.localDescription });
    this.armWatch();
  }

  bind(pc) {
    pc.onicecandidate = e => { if (e.candidate) this.send({ cand: e.candidate }); };
    pc.onconnectionstatechange = () => {
      if (pc !== this.pc) return;                 // 旧连接的事件
      const s = pc.connectionState;
      if (s === 'connected') { clearTimeout(this.blip); this.blip = null; return; }
      if (s === 'failed' || s === 'closed') {
        if (!this.open && s === 'failed') this.retry('与队友的连接中断');
        else this.fail('与队友的连接已断开');
      } else if (s === 'disconnected') {
        if (!this.open) { this.retry('与队友的连接中断'); return; }
        // 游戏中途短暂断线：先等 8 秒看能不能自己恢复，恢复不了再断开
        clearTimeout(this.blip);
        this.blip = setTimeout(() => { this.blip = null; if (this.pc === pc && pc.connectionState !== 'connected') this.fail('与队友的连接已断开'); }, 8000);
      }
    };
    pc.ondatachannel = e => {
      if (e.channel.label === 'ctrl') this.ctrl = e.channel; else this.state = e.channel;
      this.bindChannel(e.channel);
    };
    for (const ch of [this.ctrl, this.state]) if (ch) this.bindChannel(ch);
  }

  bindChannel(ch) {
    ch.onopen = () => {
      if (ch !== this.ctrl) return;
      this.open = true; this.tries = 0;
      clearTimeout(this.watch); this.watch = null;
      this.h.onOpen();
      // 中继凭证 10 分钟过期：每 5 分钟换一次，连接中途需要重建中继时不会用到过期的凭证
      clearInterval(this.refresh);
      this.refresh = setInterval(() => { this.refreshIce(); }, 300000);
    };
    ch.onclose = () => { if (ch === this.ctrl) this.fail('与队友的连接已断开'); };
    ch.onmessage = e => {
      if (ch === this.state) { this.h.onState(e.data); return; }
      let m;
      try { m = JSON.parse(e.data); } catch (err) { return; }
      this.h.onCtrl(m);
    };
  }

  async refreshIce() {
    if (this.closed || !this.pc) return;
    const ice = await this.fetchIce();
    if (this.closed || !this.pc) return;
    try { this.pc.setConfiguration({ iceServers: ice.servers, iceTransportPolicy: ice.policy || 'all' }); } catch (e) { /* 旧浏览器不支持就算了 */ }
  }

  sendCtrl(obj) {
    if (this.ctrl && this.ctrl.readyState === 'open') this.ctrl.send(JSON.stringify(obj));
  }
  sendState(obj) {
    // 发送缓冲积压时直接丢弃这一帧，等下一个快照
    if (this.state && this.state.readyState === 'open' && this.state.bufferedAmount < 65536) this.state.send(JSON.stringify(obj));
  }

  fail(reason) {
    if (this.closed) return;
    this.closed = true;
    this.cleanup();
    this.h.onClose(reason);
  }
  close() {
    if (this.closed) return;
    this.closed = true;
    this.cleanup();
  }
  cleanup() {
    this.open = false;
    clearTimeout(this.watch); clearTimeout(this.blip); clearInterval(this.refresh);
    this.watch = this.blip = this.refresh = null;
    try { if (this.pc) this.pc.close(); } catch (e) { /* ignore */ }
    try { if (this.ws) this.ws.close(); } catch (e) { /* ignore */ }
    this.pc = this.ws = this.ctrl = this.state = null;
  }
}

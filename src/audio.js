// 音效：全部用 WebAudio 实时合成，不依赖任何音频文件。
// 设计要点：AudioContext 只在用户手势里创建；所有调用都有 try/catch 兜底；
// 同时发声数有上限，避免尸潮时把音频线程压垮。
export class Sfx {
  constructor() {
    this.ctx = null; this.master = null; this.noiseBuf = null;
    this.volume = 0.6; this.voices = 0;
    this.lx = 0; this.lz = 0; this.lyaw = 0;     // 听者位置与朝向
    this.last = {};
  }

  unlock() {
    try {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        this.ctx = new AC();
        this.master = this.ctx.createGain();
        this.master.gain.value = this.volume;
        const comp = this.ctx.createDynamicsCompressor();
        this.master.connect(comp); comp.connect(this.ctx.destination);
        const len = Math.floor(this.ctx.sampleRate * 1.5), buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate), d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
        this.noiseBuf = buf;
        this.ambience();
      }
      if (this.ctx.state === 'suspended') this.ctx.resume();
    } catch (e) { this.ctx = null; }
  }
  setVolume(v) { this.volume = v; if (this.master) this.master.gain.value = v; }
  setListener(x, z, yaw) { this.lx = x; this.lz = z; this.lyaw = yaw; }
  ok() { return !!this.ctx && this.ctx.state === 'running' && this.voices < 26; }
  // 同一种声音的最小间隔（秒），防止一帧内叠加几十次
  gate(key, gap) {
    const t = this.ctx.currentTime;
    if (this.last[key] !== undefined && t - this.last[key] < gap) return false;
    this.last[key] = t;
    return true;
  }
  out(node, pan) {
    if (pan && this.ctx.createStereoPanner) { const p = this.ctx.createStereoPanner(); p.pan.value = pan; node.connect(p); p.connect(this.master); }
    else node.connect(this.master);
  }
  // 根据声源位置算音量衰减和左右声像
  at(x, z) {
    const dx = x - this.lx, dz = z - this.lz, d = Math.hypot(dx, dz);
    if (d > 48) return null;
    const v = 1 / (1 + (d / 7) * (d / 7));
    const pan = d < 0.5 ? 0 : Math.max(-0.85, Math.min(0.85, (dx * -Math.cos(this.lyaw) + dz * Math.sin(this.lyaw)) / d));
    return [v, pan];
  }

  tone(type, f0, f1, dur, vol, pan = 0, delay = 0, lp = 0) {
    if (!this.ok() || vol <= 0.002) return;
    try {
      const c = this.ctx, t = c.currentTime + delay;
      const o = c.createOscillator(); o.type = type;
      o.frequency.setValueAtTime(f0, t);
      if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur);
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      let node = o;
      if (lp > 0) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; o.connect(f); node = f; }
      node.connect(g); this.out(g, pan);
      o.start(t); o.stop(t + dur + 0.03);
      this.voices++; o.onended = () => { this.voices--; };
    } catch (e) { /* 音频出错不影响游戏 */ }
  }
  noise(dur, vol, ftype, f0, f1, pan = 0, delay = 0, q = 0.8) {
    if (!this.ok() || vol <= 0.002) return;
    try {
      const c = this.ctx, t = c.currentTime + delay;
      const s = c.createBufferSource(); s.buffer = this.noiseBuf; s.loop = true;
      const f = c.createBiquadFilter(); f.type = ftype; f.Q.value = q;
      f.frequency.setValueAtTime(f0, t);
      if (f1 !== f0) f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
      const g = c.createGain();
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(f); f.connect(g); this.out(g, pan);
      s.start(t, Math.random()); s.stop(t + dur + 0.03);
      this.voices++; s.onended = () => { this.voices--; };
    } catch (e) { /* ignore */ }
  }
  ambience() {
    try {
      const c = this.ctx;
      const s = c.createBufferSource(); s.buffer = this.noiseBuf; s.loop = true;
      const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 240;
      const g = c.createGain(); g.gain.value = 0.045;
      const lfo = c.createOscillator(); lfo.frequency.value = 0.13;
      const lg = c.createGain(); lg.gain.value = 0.025;
      lfo.connect(lg); lg.connect(g.gain);
      s.connect(f); f.connect(g); g.connect(this.master);
      s.start(); lfo.start();
    } catch (e) { /* ignore */ }
  }

  // ---- 具体音效 ----
  shot(id) {
    if (!this.ok()) return;
    switch (id) {
      case 'pistol': this.noise(0.12, 0.5, 'bandpass', 1900, 500); this.tone('square', 190, 55, 0.08, 0.28); break;
      case 'uzi': if (this.gate('uzi', 0.04)) { this.noise(0.07, 0.34, 'bandpass', 2600, 900); this.tone('square', 230, 90, 0.05, 0.2); } break;
      case 'shotgun': this.noise(0.26, 0.75, 'lowpass', 2600, 280); this.tone('sine', 130, 38, 0.22, 0.55); break;
      case 'rocket': this.noise(0.5, 0.4, 'bandpass', 420, 1700); this.tone('sawtooth', 110, 60, 0.3, 0.2, 0, 0, 500); break;
      case 'railgun': this.tone('sawtooth', 1900, 180, 0.36, 0.3); this.noise(0.22, 0.3, 'highpass', 2500, 1200); break;
      default: this.noise(0.05, 0.2, 'bandpass', 2200, 1200);
    }
  }
  throwSfx() { this.noise(0.18, 0.2, 'bandpass', 500, 1400); }
  explosion(x, z, r) {
    if (!this.ok()) return;
    const a = this.at(x, z); if (!a) return;
    const v = a[0] * Math.min(1.3, 0.6 + r * 0.12);
    this.noise(0.9, 0.9 * v, 'lowpass', 950, 60, a[1]); this.tone('sine', 95, 26, 0.7, 0.8 * v, a[1]);
  }
  hit(kill, head) {
    if (!this.ok() || !this.gate('hit', 0.03)) return;
    this.noise(0.05, 0.2, 'lowpass', 1000, 400);
    if (head) this.tone('sine', 1250, 900, 0.05, 0.12);
    if (kill) this.tone('triangle', 320, 120, 0.09, 0.14);
  }
  zdie(x, z, boss) {
    if (!this.ok() || !this.gate('zdie', 0.05)) return;
    const a = this.at(x, z); if (!a) return;
    if (boss) { this.tone('sawtooth', 90, 28, 1.4, 0.7, a[1], 0, 700); this.noise(1.2, 0.5, 'lowpass', 500, 80, a[1]); return; }
    const f = 120 + Math.random() * 70;
    this.tone('sawtooth', f, f * 0.35, 0.42, 0.22 * a[0], a[1], 0, 650);
  }
  groan(x, z) {
    if (!this.ok() || !this.gate('groan', 0.35)) return;
    const a = this.at(x, z); if (!a) return;
    const f = 70 + Math.random() * 45;
    this.tone('sawtooth', f, f * 0.8, 0.75, 0.1 * a[0], a[1], 0, 420);
  }
  coin() { if (this.ok() && this.gate('coin', 0.045)) { this.tone('sine', 1320, 1320, 0.06, 0.16); this.tone('sine', 1760, 1760, 0.1, 0.16, 0, 0.05); } }
  hurt() { this.tone('square', 170, 65, 0.2, 0.38, 0, 0, 900); this.noise(0.12, 0.25, 'lowpass', 700, 200); }
  empty() { if (this.ok() && this.gate('empty', 0.15)) this.tone('square', 950, 700, 0.03, 0.14); }
  swap() { this.noise(0.035, 0.2, 'bandpass', 2600, 1800); }
  place() { this.tone('sine', 210, 85, 0.11, 0.4); this.noise(0.04, 0.2, 'bandpass', 1500, 800); }
  deny() { if (this.ok() && this.gate('deny', 0.2)) { this.tone('square', 150, 140, 0.09, 0.2); this.tone('square', 120, 110, 0.12, 0.2, 0, 0.1); } }
  horn() { this.tone('sawtooth', 196, 196, 0.75, 0.2, 0, 0, 950); this.tone('sawtooth', 294, 294, 0.75, 0.16, 0, 0.02, 950); }
  clear() { [523, 659, 784, 1047].forEach((f, i) => this.tone('sine', f, f, 0.14, 0.2, 0, i * 0.09)); }
  roar() { this.tone('sawtooth', 75, 42, 1.3, 0.6, 0, 0, 600); this.noise(1.2, 0.45, 'lowpass', 420, 90); }
  fireball(x, z) { const a = this.at(x, z); if (a) this.noise(0.32, 0.3 * a[0], 'bandpass', 700, 1900, a[1]); }
  fireImpact(x, z) { const a = this.at(x, z); if (a) this.noise(0.35, 0.45 * a[0], 'lowpass', 1400, 200, a[1]); }
  beep(x, z) { const a = this.at(x, z); if (a) this.tone('sine', 1500, 1500, 0.06, 0.2 * a[0], a[1]); }
  bounce(x, z) { const a = this.at(x, z); if (a && this.gate('bounce', 0.05)) this.tone('sine', 520, 300, 0.05, 0.16 * a[0], a[1]); }
  thud(x, z) { const a = this.at(x, z); if (a && this.gate('thud', 0.08)) this.tone('sine', 115, 55, 0.09, 0.35 * a[0], a[1]); }
  crash(x, z) { const a = this.at(x, z); if (a) this.noise(0.45, 0.6 * a[0], 'lowpass', 1300, 180, a[1]); }
  buy() { this.tone('sine', 880, 880, 0.07, 0.2); this.tone('sine', 1320, 1320, 0.12, 0.2, 0, 0.07); }
  ui() { this.tone('sine', 660, 660, 0.04, 0.14); }
  dead() { this.tone('sawtooth', 220, 36, 1.3, 0.45, 0, 0, 900); }
}

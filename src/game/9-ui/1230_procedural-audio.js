/* ===== 1230_procedural-audio.js · 9 UI, Screens & Sound ===== */ 'use strict';
/* ===== Procedural audio (no files) ===== */
const SFX_PRI = new Set(['pick', 'denied', 'victory', 'defeat', 'kill', 'elim', 'shieldBreak', 'discover', 'upgrade', 'heal', 'ward', 'ult', 'chargeFull', 'spellPage']);
const SFX = {
  ctx: null, master: null, out: null, on: true, vol: 1, ambVol: 1, voices: 0, maxVoices: 36, _pri: false, _pos: null, _pool: [], nb: null, wind: null, storm: null, last: {}, miss: new Set(), vm: 1, /* vm: volume multiplier (the Forge's live example plays quieter) */
  rand: mulberry32(9001), /* sound has its own dice: how many sounds play depends on real time, and that must never shift gameplay randomness */
  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended' || this.ctx.state === 'interrupted') { const r = this.ctx.resume(); if (r && r.catch) r.catch(() => {}); } return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain(); this.master.gain.value = this.on ? 0.55 : 0;
      this.out = this.ctx.createGain(); this.out.gain.value = this.vol; this.out.connect(this.master);
      const comp = this.ctx.createDynamicsCompressor(); this.master.connect(comp); comp.connect(this.ctx.destination);
      const n = this.ctx.sampleRate * 2, b = this.ctx.createBuffer(1, n, this.ctx.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = this.rand() * 2 - 1;
      this.nb = b; this.amb = this.ctx.createGain(); this.amb.gain.value = 0; this.amb.connect(this.master); this.ambK = -1; this.wind = this.loop(700, 'bandpass', 0.7); this.storm = this.loop(160, 'lowpass', 1);
    } catch (e) { this.ctx = null; }
  },
  loop(f, type, q) { const c = this.ctx, s = c.createBufferSource(); s.buffer = this.nb; s.loop = true; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(this.amb || this.master || this.out); s.start(); return { g, fl }; },   /* (the loops play through the ambience bus, which follows the scene: SOUND83) */
  setOn(on) { this.on = on; if (this.master && this.ctx) this.master.gain.setTargetAtTime(on ? 0.55 : 0, this.ctx.currentTime, 0.015); },
  setVol(v) { this.vol = clamp(Number.isFinite(v) ? v : 1, 0, 1); if (this.out && this.ctx) this.out.gain.setTargetAtTime(this.vol, this.ctx.currentTime, 0.015); },
  setAmbVol(v) { this.ambVol = clamp(Number.isFinite(v) ? v : 1, 0, 1); this.ambK = -1; },
  syncListener() {
    if (!this.ctx || !this.ctx.listener) return;
    if (!Number.isFinite(cam.x) || !Number.isFinite(cam.y) || !Number.isFinite(cam.z) || !Number.isFinite(cam.fx) || !Number.isFinite(cam.fy) || !Number.isFinite(cam.fz)) return;
    const L = this.ctx.listener, t = this.ctx.currentTime;
    if (L.positionX) {
      L.positionX.setValueAtTime(cam.x, t); L.positionY.setValueAtTime(cam.y, t); L.positionZ.setValueAtTime(cam.z, t);
      L.forwardX.setValueAtTime(cam.fx, t); L.forwardY.setValueAtTime(cam.fy, t); L.forwardZ.setValueAtTime(cam.fz, t);
      L.upX.setValueAtTime(0, t); L.upY.setValueAtTime(1, t); L.upZ.setValueAtTime(0, t);
    } else if (L.setPosition) { L.setPosition(cam.x, cam.y, cam.z); if (L.setOrientation) L.setOrientation(cam.fx, cam.fy, cam.fz, 0, 1, 0); }
  },
  route(node, pan, pos) {
    if (pos && Number.isFinite(pos.x) && Number.isFinite(pos.y) && Number.isFinite(pos.z) && this.ctx.createPanner) {
      const p = this.ctx.createPanner(); p.panningModel = 'HRTF'; p.distanceModel = 'linear'; p.refDistance = 4; p.maxDistance = 120; p.rolloffFactor = 1;
      if (p.positionX) { const t = this.ctx.currentTime; p.positionX.setValueAtTime(pos.x, t); p.positionY.setValueAtTime(pos.y, t); p.positionZ.setValueAtTime(pos.z, t); }
      else if (p.setPosition) p.setPosition(pos.x, pos.y, pos.z);
      node.connect(p); p.connect(this.out); return p;
    }
    if (pan && this.ctx.createStereoPanner) { const p = this.ctx.createStereoPanner(); p.pan.value = clamp(pan, -1, 1); node.connect(p); p.connect(this.out); return p; }
    node.connect(this.out); return null;
  },
  _steal() {
    if (this._pri || this._pool.length < this.maxVoices) return true;
    const i = this._pool.findIndex(v => !v.pri);
    if (i < 0) return false;
    const old = this._pool.splice(i, 1)[0];
    try { old.src.onended = null; old.src.stop(); } catch (e) { /* already ended */ }
    for (const n of old.nodes) if (n && n.disconnect) try { n.disconnect(); } catch (e) { /* detached */ }
    this.voices = this._pool.length; return true;
  },
  _track(src, nodes, pri) {
    const rec = { src, nodes, pri };
    this._pool.push(rec); this.voices = this._pool.length;
    src.onended = () => {
      const k = this._pool.indexOf(rec); if (k >= 0) this._pool.splice(k, 1);
      for (const n of nodes) if (n && n.disconnect) try { n.disconnect(); } catch (e) { /* detached */ }
      this.voices = this._pool.length;
    };
  },
  tone(f0, f1, dur, type, vol, pan, delay) {
    if (!this._steal() || !Number.isFinite(f0) || !Number.isFinite(vol) || vol <= 0) return;
    const dl = Number.isFinite(delay) && delay > 0 ? delay : 0;
    const c = this.ctx, t = c.currentTime + dl, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(Math.max(1, f0), t); if (f1 && Number.isFinite(f1)) o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, Math.min(2, vol)), t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); const p = this.route(g, Number.isFinite(pan) ? pan : 0, this._pos);
    this._track(o, p ? [o, g, p] : [o, g], this._pri); o.start(t); o.stop(t + dur + 0.03);
  },
  noise(dur, vol, f0, f1, type, pan, delay, q) {
    if (!this._steal() || !Number.isFinite(f0) || !Number.isFinite(vol) || vol <= 0) return;
    const dl = Number.isFinite(delay) && delay > 0 ? delay : 0;
    const c = this.ctx, t = c.currentTime + dl, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.nb; fl.type = type || 'lowpass'; fl.Q.value = Number.isFinite(q) ? q : 1; fl.frequency.setValueAtTime(Math.max(20, f0), t); if (f1 && Number.isFinite(f1)) fl.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, Math.min(2, vol)), t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(fl); fl.connect(g); const p = this.route(g, Number.isFinite(pan) ? pan : 0, this._pos);
    this._track(s, p ? [s, fl, g, p] : [s, fl, g], this._pri); s.start(t, this.rand() * 1.5); s.stop(t + dur + 0.05);
  },
  play(name, pos) {
    if (!this.ctx || !this.on || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime; if (this.last[name] && now - this.last[name] < 0.03) return; this.last[name] = now;
    let v = this.vm, pan = 0, sPos = null;
    if (pos) {
      if (!Number.isFinite(pos.x) || !Number.isFinite(pos.y) || !Number.isFinite(pos.z)) return;
      const dx = pos.x - cam.x, dy = pos.y - cam.y, dz = pos.z - cam.z, d = hyp3(dx, dy, dz);
      if (!Number.isFinite(d)) return;
      v = clamp(1 - d / 120, 0, 1); v *= v * this.vm; if (v < 0.015) return;
      pan = d > 1 ? clamp((dx * CR[0] + dz * CR[2]) / d, -1, 1) * 0.8 : 0;
      if (this.ctx.createPanner) v = this.vm;   /* HRTF panner handles distance attenuation */
      sPos = pos;
    }
    const T = (a, b, d, t, vol, dl) => this.tone(a, b, d, t, vol * v, pan, dl), N = (d, vol, a, b, t, dl, q) => this.noise(d, vol * v, a, b, t, pan, dl, q);
    this._pri = SFX_PRI.has(name); this._pos = sPos;
    try { switch (name) {
      case 'bolt': T(950, 420, 0.13, 'triangle', 0.12); T(1900, 900, 0.07, 'sine', 0.04); break;
      case 'fireball': N(0.35, 0.22, 1800, 400, 'lowpass'); T(230, 110, 0.3, 'sawtooth', 0.04); break;
      case 'firebolt': N(0.18, 0.12, 2200, 600, 'lowpass'); T(520, 260, 0.12, 'triangle', 0.05); break;
      case 'spark': N(0.09, 0.14, 4200, 1800, 'bandpass', 0, 1.2); T(1400, 700, 0.06, 'square', 0.03); break;
      case 'missiles': [0, 0.05, 0.1].forEach(d => T(700, 1500, 0.14, 'triangle', 0.06, d)); break;
      case 'comet': N(0.6, 0.2, 600, 2400, 'bandpass', 0, 0.8); T(330, 660, 0.4, 'triangle', 0.07); T(990, 1320, 0.3, 'sine', 0.04, 0.08); break;
      case 'orb': T(140, 160, 0.7, 'sawtooth', 0.05); N(0.5, 0.12, 2500, 1200, 'bandpass', 0, 0.9); break;
      case 'zap': N(0.07, 0.07, 3500, 1500, 'bandpass', 0, 1.5); break;
      case 'steam': T(300, 520, 0.3, 'triangle', 0.05); N(0.3, 0.1, 3000, 5000, 'highpass'); break;
      case 'steamBurst': N(1.2, 0.3, 6000, 1500, 'highpass'); N(0.5, 0.25, 900, 200, 'lowpass'); break;
      case 'blizzard': N(1.4, 0.22, 400, 1600, 'bandpass', 0, 0.7); T(1200, 1800, 0.3, 'sine', 0.05); break;
      case 'blink': T(300, 1500, 0.22, 'sine', 0.13); N(0.2, 0.08, 2000, 6000, 'bandpass'); break;
      case 'leap': T(380, 920, 0.2, 'sine', 0.09); N(0.18, 0.06, 1500, 5000, 'bandpass'); break;
      case 'ray': T(2600, 1500, 0.12, 'sawtooth', 0.035); T(1250, 1900, 0.12, 'sine', 0.08); break;
      case 'ward': T(660, 1320, 0.16, 'sine', 0.08); T(990, 1980, 0.22, 'triangle', 0.05, 0.03); N(0.25, 0.05, 4000, 9000, 'highpass', 0.02); break;
      case 'absorb99': T(430, 250, 0.24, 'sine', 0.085); T(860, 520, 0.16, 'triangle', 0.028); N(0.2, 0.05, 1300, 380, 'lowpass'); break;   /* the bubble soaks a spell — a soft thrum (it pinged as it deflected) */
      case 'deflect': T(2100, 1700, 0.14, 'sine', 0.09); T(3150, 2900, 0.1, 'sine', 0.05); break;
      case 'hitShield': this.tone(1700, 1500, 0.06, 'sine', 0.06, 0); break;
      case 'shieldBreak': N(0.5, 0.35, 7000, 2000, 'highpass'); [1800, 1350, 900].forEach((f, i) => T(f, f * 0.7, 0.25, 'triangle', 0.08, i * 0.04)); break;
      case 'rune': [659, 988, 1319].forEach((f, i) => T(f, f, 0.45, 'triangle', 0.09, i * 0.07)); break;
      case 'upgrade': [523, 659, 784, 1047, 1319].forEach((f, i) => T(f, f * 1.01, 0.5, 'triangle', 0.1, i * 0.06)); N(0.6, 0.08, 3000, 8000, 'highpass', 0, 0.25); break;
      case 'boom': N(0.7, 0.5, 1300, 60, 'lowpass'); T(95, 35, 0.5, 'sine', 0.45); break;
      case 'bigboom': N(1.4, 0.75, 1600, 40, 'lowpass'); T(70, 24, 1.1, 'sine', 0.6); break;
      case 'frost': T(1600, 2600, 0.18, 'triangle', 0.07); T(2400, 3300, 0.22, 'sine', 0.05, 0.03); N(0.15, 0.08, 6000, 3000, 'highpass'); break;
      case 'lightning': N(0.38, 0.38, 3200, 700, 'bandpass', 0, 0.6); T(115, 55, 0.3, 'sawtooth', 0.12); break;
      case 'shield': T(440, 660, 0.42, 'sine', 0.12); T(660, 990, 0.45, 'sine', 0.08, 0.05); break;
      case 'shadow': T(420, 160, 0.18, 'sawtooth', 0.05); N(0.16, 0.06, 900, 300, 'lowpass'); break;
      case 'drain': T(180, 420, 0.25, 'sine', 0.08); N(0.22, 0.05, 600, 1800, 'bandpass', 0, 1.2); break;
      case 'cloak': N(0.5, 0.18, 2400, 300, 'lowpass'); T(500, 120, 0.45, 'sine', 0.06); break;
      case 'summon': T(110, 70, 0.8, 'sawtooth', 0.08); N(0.7, 0.12, 500, 150, 'lowpass'); T(660, 330, 0.5, 'triangle', 0.03, 0.15); break;
      case 'ult': N(1.2, 0.4, 3000, 200, 'lowpass'); T(110, 440, 0.9, 'sawtooth', 0.08); [523, 659, 784, 1047].forEach((f, i) => T(f, f, 0.6, 'triangle', 0.06, i * 0.08)); break;
      case 'holy': [784, 988, 1175].forEach((f, i) => T(f, f, 0.5, 'sine', 0.045, i * 0.04)); N(0.3, 0.025, 4000, 6000, 'highpass'); break;
      case 'wind': N(0.45, 0.13, 300, 2200, 'bandpass', 0, 0.8); N(0.35, 0.07, 1800, 500, 'bandpass', 0.1, 1.2); break;
      case 'swing': N(0.16, 0.12, 900, 3800, 'bandpass', 0, 1.4); break;
      case 'bash': N(0.14, 0.2, 500, 180, 'lowpass'); T(180, 90, 0.12, 'square', 0.05); T(1250, 1100, 0.08, 'triangle', 0.03); break;
      case 'thud': N(0.22, 0.24, 300, 90, 'lowpass'); T(90, 45, 0.25, 'sine', 0.12); break;
      case 'bowHeavy': T(180, 80, 0.16, 'triangle', 0.1); N(0.25, 0.12, 2400, 6000, 'highpass', 0.02); T(900, 500, 0.1, 'sine', 0.03, 0.02); break;
      case 'chargeUp': T(260, 620, 0.5, 'sine', 0.05); T(520, 1240, 0.5, 'triangle', 0.025); break;
      case 'chargeFull': T(1250, 1250, 0.16, 'sine', 0.08); T(1870, 1870, 0.22, 'sine', 0.05, 0.05); break;
      case 'roar': N(1.4, 0.4, 220, 70, 'lowpass'); T(90, 48, 1.3, 'sawtooth', 0.16); T(140, 70, 1.1, 'sawtooth', 0.08, 0.1); break;
      case 'imp': T(900, 1600, 0.12, 'square', 0.03); N(0.12, 0.05, 2500, 1200, 'bandpass'); break;
      case 'force': N(0.45, 0.35, 900, 120, 'lowpass'); T(180, 70, 0.35, 'sine', 0.25); N(0.3, 0.12, 2400, 600, 'bandpass', 0, 0.8); break;
      case 'charge': T(220, 1400, 0.55, 'sawtooth', 0.05); T(440, 2200, 0.55, 'sine', 0.06); break;
      case 'cannon': N(0.8, 0.45, 3000, 300, 'lowpass'); T(900, 120, 0.6, 'sawtooth', 0.09); T(1800, 600, 0.4, 'sine', 0.08); break;
      case 'thorn': T(1400, 2200, 0.08, 'triangle', 0.06); N(0.07, 0.05, 3000, 6000, 'highpass'); break;
      case 'ping': T(2600, 2400, 0.06, 'sine', 0.05); break;
      case 'jingle': for (let i = 0; i < 7; i++) { const f = [2637, 3136, 2794, 3520][i % 4] * (1 + (this.rand() - 0.5) * 0.02), d = i * 0.055 + this.rand() * 0.02; T(f, f * 0.995, 0.32, 'triangle', 0.03, d); T(f * 2.76, f * 2.7, 0.16, 'sine', 0.012, d); } N(0.5, 0.03, 6000, 9000, 'highpass'); break;   /* sleigh bells (0795) */
      case 'cackle': for (let i = 0; i < 4; i++) { T(560 - i * 45, 390 - i * 40, 0.09, 'square', 0.045, i * 0.13); N(0.08, 0.035, 1900, 900, 'bandpass', i * 0.13, 2); } break;   /* the Yule Thief laughs */
      case 'giftpop': N(0.28, 0.24, 2600, 380, 'bandpass'); T(1100, 260, 0.2, 'triangle', 0.06); [1568, 2093, 2637].forEach((f, i) => T(f, f, 0.25, 'sine', 0.03, 0.06 + i * 0.05)); break;   /* a gift bomb bursts */
      case 'wall': N(0.6, 0.3, 300, 80, 'lowpass'); T(70, 45, 0.5, 'sawtooth', 0.12); N(0.25, 0.1, 1800, 600, 'bandpass', 0.25); break;
      case 'gravity': T(90, 55, 0.9, 'sine', 0.22); T(180, 140, 0.8, 'triangle', 0.06); N(0.7, 0.08, 400, 1200, 'bandpass', 0, 0.7); break;
      case 'avalanche': N(1.1, 0.25, 600, 120, 'lowpass'); T(110, 60, 0.9, 'sawtooth', 0.06); break;
      case 'quake': N(0.9, 0.45, 260, 40, 'lowpass'); T(55, 30, 0.8, 'sine', 0.5); break;
      case 'heal': [523, 659, 784].forEach((f, i) => T(f, f * 1.01, 0.4, 'sine', 0.09, i * 0.08)); break;
      case 'meteorCast': T(170, 60, 1.1, 'sawtooth', 0.05); N(1.1, 0.16, 200, 1200, 'lowpass'); break;
      case 'hit': this.tone(1300, 900, 0.05, 'square', 0.04, 0); break;
      case 'hurt': this.tone(190, 90, 0.16, 'square', 0.07, 0); this.noise(0.12, 0.12, 900, 200, 'lowpass', 0); break;
      case 'spellPage': [523, 659, 784, 1047].forEach((f, i) => T(f, f, 0.32, 'sine', 0.1, i * 0.065)); break;
      case 'elim': T(220, 200, 1.0, 'sine', 0.16); T(330, 300, 1.0, 'sine', 0.1, 0.04); break;
      case 'kill': [523, 784, 1047].forEach((f, i) => this.tone(f, f, 0.5, 'triangle', 0.1, 0, i * 0.07)); break;
      case 'updraft': N(0.9, 0.22, 300, 2600, 'bandpass', 0, 0.8); break;
      case 'land': N(0.15, 0.12, 500, 100, 'lowpass'); break;
      case 'step60': N(0.06, 0.035, 650 + this.rand() * 300, 180, 'lowpass'); break;
      case 'splash60': N(0.22, 0.07, 2600, 700, 'bandpass', 0, 0.9); break;
      case 'fizz': N(0.08, 0.05, 3000, 1000, 'highpass'); break;
      case 'pick': T(620, 940, 0.08, 'triangle', 0.07); T(1240, 1560, 0.06, 'sine', 0.035, 0.025); break;
      case 'denied': this.tone(220, 160, 0.09, 'square', 0.05, 0); break;
      case 'storm': this.tone(110, 55, 1.6, 'sawtooth', 0.07, 0); this.noise(1.6, 0.18, 120, 400, 'lowpass', 0); break;
      case 'discover': [392, 523, 659].forEach((f, i) => this.tone(f, f, 0.6, 'sine', 0.08, 0, i * 0.12)); break;
      case 'victory': [523, 659, 784, 1047, 1319].forEach((f, i) => this.tone(f, f, 0.9, 'triangle', 0.12, 0, i * 0.12)); break;
      case 'defeat': [392, 330, 262].forEach((f, i) => this.tone(f, f * 0.98, 0.8, 'sine', 0.12, 0, i * 0.2)); break;
      default: if (!this.miss.has(name)) { this.miss.add(name); console.warn('unknown sfx:', name); } break;
    } } finally { this._pri = false; this._pos = null; }
  },
  ambience(dt) {
    if (!this.ctx || !this.wind) return;
    this.syncListener();
    const p = G.player, t = this.ctx.currentTime;
    let w = 0, s = 0;
    if (p && G.state === 'play') {
      if (p.state === 'drop' || p.gliding) w = 0.12 + Math.min(0.25, hyp(p.vel.x, p.vel.z) / 80);
      if (p.state === 'alive' && outsideZone(p)) s = 0.35;
    }
    this.wind.g.gain.setTargetAtTime(w, t, 0.25); this.storm.g.gain.setTargetAtTime(s, t, 0.3);
  }
};
function sfx(name, pos) { SFX.play(name, pos); }
//# sourceURL=game/9-ui/1230_procedural-audio.js

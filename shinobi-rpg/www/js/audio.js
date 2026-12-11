'use strict';
/* ===== Audio engine: physically-modelled instruments, adaptive music, ambience, positional SFX =====
   Koto / shamisen use Karplus-Strong plucked-string synthesis, the shakuhachi is a breathy
   sine with vibrato and pitch scoop, taiko are pitched membranes with a noise body.
   Everything is synthesized at runtime; there are no audio files. */

const Snd = {
  ac: null, on: true, revLevel: 0.08,
  unlock() {
    if (!this.ac) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext; const ac = this.ac = new AC();
        this.master = ac.createGain(); this.master.gain.value = this.on ? 0.8 : 0;
        const comp = ac.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 4; comp.attack.value = 0.004; comp.release.value = 0.2;
        this.master.connect(comp); comp.connect(ac.destination);
        this.rev = ac.createConvolver(); this.rev.buffer = this.impulse(2.2, 2.6);
        this.revIn = ac.createGain(); this.revIn.gain.value = this.revLevel; this.revIn.connect(this.rev);
        const revOut = ac.createGain(); revOut.gain.value = 0.9; this.rev.connect(revOut); revOut.connect(this.master);
        this.fx = ac.createGain(); this.fx.gain.value = 0.75; this.fx.connect(this.master); this.fx.connect(this.revIn);
        this.mus = ac.createGain(); this.mus.gain.value = 0.36; this.mus.connect(this.master);
        const ms = ac.createGain(); ms.gain.value = 0.25; this.mus.connect(ms); ms.connect(this.rev);
        this.amb = ac.createGain(); this.amb.gain.value = 0.6; this.amb.connect(this.master); this.amb.connect(this.revIn);
        const n = ac.sampleRate * 2, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
        for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
        this.nb = b;
        Amb.start();
      } catch (e) { this.ac = null; }
    }
    if (this.ac && this.ac.state === 'suspended') this.ac.resume();
  },
  impulse(sec, decay) {
    const ac = this.ac, n = Math.floor(ac.sampleRate * sec), b = ac.createBuffer(2, n, ac.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, decay) * (i < 200 ? i / 200 : 1); }
    return b;
  },
  vol: (() => { const d = { master: 0.8, music: 0.8, sfx: 0.8 }; try { return Object.assign(d, JSON.parse(localStorage.getItem('kagenuma_audio') || '{}')); } catch (e) { return d; } })(),
  setVol(k, v) { this.vol[k] = v; try { localStorage.setItem('kagenuma_audio', JSON.stringify(this.vol)); } catch (e) {} if (k === 'master') this.on = v > 0; this.applyVol(); },
  applyVol() {
    if (!this.master) return; const t = this.ac.currentTime, V = this.vol;
    this.master.gain.setTargetAtTime(this.on ? V.master : 0, t, 0.05);
    this.mus.gain.setTargetAtTime(0.45 * V.music, t, 0.05); this.fx.gain.setTargetAtTime(0.94 * V.sfx, t, 0.05); this.amb.gain.setTargetAtTime(0.75 * V.sfx, t, 0.05);
  },
  setOn(v) { this.on = v; this.applyVol(); },
  setReverb(v) { this.revLevel = v; if (this.revIn) this.revIn.gain.setTargetAtTime(v, this.ac.currentTime, 0.3); },
  // positional output: stereo pan + distance attenuation relative to the camera centre
  out(o) {
    if (!o || o.x == null || typeof G === 'undefined' || !G.cam) return o && o.dest || this.fx;
    const cx = G.cam.x + VW / 2, cy = G.cam.y + VH / 2, dx = o.x - cx, dy = o.y - cy, d = Math.hypot(dx, dy);
    const g = this.ac.createGain(); g.gain.value = clamp(1.25 - d / 320, 0.08, 1);
    if (this.ac.createStereoPanner) { const p = this.ac.createStereoPanner(); p.pan.value = clamp(dx / 260, -0.9, 0.9); g.connect(p); p.connect(this.fx); } else g.connect(this.fx);
    return g;
  },
  tone(f, d, o = {}) {
    if (!this.ac) return;
    const ac = this.ac, t = o.t || ac.currentTime, os = ac.createOscillator(), g = ac.createGain();
    os.type = o.type || 'sine'; os.frequency.setValueAtTime(f, t);
    if (o.slide) os.frequency.exponentialRampToValueAtTime(Math.max(20, f * o.slide), t + (o.slideT || d));
    const v = o.v || 0.15;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + (o.a || 0.005)); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    let node = os;
    if (o.lp || o.bp) { const fl = ac.createBiquadFilter(); fl.type = o.bp ? 'bandpass' : 'lowpass'; fl.frequency.value = o.bp || o.lp; if (o.q) fl.Q.value = o.q; os.connect(fl); node = fl; }
    node.connect(g); g.connect(o.dest || this.out(o));
    if (o.vib) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = o.vibF || 5.3; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * (o.vib === true ? 0.012 : o.vib), t + d * 0.6); l.connect(lg); lg.connect(os.frequency); l.start(t); l.stop(t + d); }
    os.start(t); os.stop(t + d + 0.05);
    return os;
  },
  noise(d, o = {}) {
    if (!this.ac) return;
    const ac = this.ac, t = o.t || ac.currentTime, s = ac.createBufferSource(); s.buffer = this.nb;
    const f = ac.createBiquadFilter(); f.type = o.ft || 'lowpass'; f.frequency.setValueAtTime(o.f || 2000, t); if (o.q) f.Q.value = o.q;
    if (o.fTo) f.frequency.exponentialRampToValueAtTime(o.fTo, t + d);
    const g = ac.createGain(); const v = o.v || 0.3;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + (o.a || 0.003)); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    s.connect(f); f.connect(g); g.connect(o.dest || this.out(o));
    s.start(t, Math.random() * 1.5); s.stop(t + d + 0.05);
  },
  /* --- Karplus-Strong plucked string --- */
  ksCache: {},
  ks(freq, decay, bright, dur) {
    const key = Math.round(freq) + '_' + decay + '_' + bright;
    if (this.ksCache[key]) return this.ksCache[key];
    const sr = this.ac.sampleRate, n = Math.floor(sr * dur), b = this.ac.createBuffer(1, n, sr), d = b.getChannelData(0);
    const p = Math.max(2, Math.round(sr / freq)), buf = new Float32Array(p);
    let prev = 0; for (let i = 0; i < p; i++) { const r = Math.random() * 2 - 1; prev = prev + (r - prev) * bright; buf[i] = prev; }
    let idx = 0, peak = 0;
    for (let i = 0; i < n; i++) { const a = buf[idx], c = buf[(idx + 1) % p]; d[i] = a; buf[idx] = (a + c) * 0.5 * decay; idx = (idx + 1) % p; peak = Math.max(peak, Math.abs(a)); }
    for (let i = 0; i < n; i++) d[i] /= (peak || 1);
    return (this.ksCache[key] = b);
  },
  pluck(f, t, dest, vol, kind) {
    if (!this.ac) return;
    const shami = kind === 'shami';
    const s = this.ac.createBufferSource(); s.buffer = this.ks(f, shami ? 0.993 : 0.9968, shami ? 0.92 : 0.55, shami ? 1.2 : 2.6);
    const g = this.ac.createGain(); g.gain.value = vol;
    if (shami) { const ws = this.ac.createBiquadFilter(); ws.type = 'peaking'; ws.frequency.value = 2400; ws.gain.value = 8; s.connect(ws); ws.connect(g); } else s.connect(g);
    g.connect(dest); s.start(t);
  },
  shaku(f, dur, t, dest, vol) {
    if (!this.ac) return;
    const ac = this.ac, os = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain(), g2 = ac.createGain();
    os.type = 'sine'; o2.type = 'triangle';
    os.frequency.setValueAtTime(f * 0.94, t); os.frequency.exponentialRampToValueAtTime(f, t + 0.12);
    o2.frequency.setValueAtTime(f * 0.94, t); o2.frequency.exponentialRampToValueAtTime(f, t + 0.12);
    const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 5; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * 0.014, t + Math.min(dur, 1.2)); l.connect(lg); lg.connect(os.frequency); lg.connect(o2.frequency);
    g2.gain.value = 0.25; o2.connect(g2); g2.connect(g); os.connect(g);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.09); g.gain.setValueAtTime(vol, t + Math.max(0.1, dur - 0.12)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.1);
    g.connect(dest);
    const nb = ac.createBufferSource(); nb.buffer = this.nb; const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f * 2; bp.Q.value = 5;
    const ng = ac.createGain(); ng.gain.setValueAtTime(0.0001, t); ng.gain.exponentialRampToValueAtTime(vol * 0.35, t + 0.05); ng.gain.exponentialRampToValueAtTime(vol * 0.08, t + 0.25); ng.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.1);
    nb.connect(bp); bp.connect(ng); ng.connect(dest);
    [os, o2, l].forEach(x => { x.start(t); x.stop(t + dur + 0.2); }); nb.start(t, Math.random()); nb.stop(t + dur + 0.2);
  },
  taiko(t, dest, vol, small) {
    if (!this.ac) return;
    if (small) { this.tone(230, 0.14, { slide: 0.7, v: 0.35 * vol, t, dest }); this.noise(0.05, { f: 1600, ft: 'bandpass', q: 1.5, v: 0.25 * vol, t, dest }); return; }
    this.tone(72, 0.65, { slide: 0.62, slideT: 0.4, v: 0.85 * vol, t, dest });
    this.tone(130, 0.18, { slide: 0.6, v: 0.25 * vol, t, dest });
    this.noise(0.12, { f: 420, v: 0.45 * vol, t, dest }); this.noise(0.015, { f: 2500, ft: 'highpass', v: 0.2 * vol, t, dest });
  },
  kane(f, t, dest, vol, len = 2.4) {
    [[1, 1], [2.76, 0.5], [5.4, 0.25], [8.93, 0.12]].forEach(([m, a]) => this.tone(f * m, len / Math.sqrt(m), { v: vol * a, t, dest, a: 0.002 }));
  },
  voice(f0, f1, dur, o = {}) {
    if (!this.ac) return;
    const ac = this.ac, t = o.t || ac.currentTime, os = ac.createOscillator(); os.type = 'sawtooth';
    os.frequency.setValueAtTime(f0, t); os.frequency.exponentialRampToValueAtTime(f1, t + dur);
    const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(o.v || 0.12, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const out = this.out(o);
    for (const [fr, q] of (o.formants || [[700, 6], [1150, 8]])) { const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = fr; bp.Q.value = q; os.connect(bp); bp.connect(g); }
    g.connect(out); os.start(t); os.stop(t + dur + 0.05);
  },
  step(surface, o) {
    switch (surface) {
      case 'grass': this.noise(0.06, Object.assign({ f: 3200, ft: 'highpass', v: 0.05 }, o)); break;
      case 'stone': this.noise(0.03, Object.assign({ f: 2600, ft: 'bandpass', q: 3, v: 0.1 }, o)); break;
      case 'wood': this.tone(240, 0.06, Object.assign({ v: 0.06, slide: 0.8 }, o)); this.noise(0.04, Object.assign({ f: 700, ft: 'bandpass', v: 0.06 }, o)); break;
      case 'water': this.noise(0.14, Object.assign({ f: 1400, ft: 'bandpass', q: 2, v: 0.12, fTo: 600 }, o)); break;
      default: this.noise(0.05, Object.assign({ f: 900, ft: 'bandpass', q: 1.2, v: 0.08 }, o));
    }
  },
  sfx(n, o = {}) {
    if (!this.ac) return;
    const T = this.ac.currentTime, P = (x) => Object.assign({}, o, x);
    switch (n) {
      case 'cursor': this.tone(1200, 0.035, { type: 'triangle', v: 0.04 }); break;
      case 'ok': this.pluck(784, T, this.fx, 0.18); this.pluck(1175, T + 0.05, this.fx, 0.12); break;
      case 'cancel': this.pluck(523, T, this.fx, 0.14); this.pluck(392, T + 0.05, this.fx, 0.1); break;
      case 'buzz': this.tone(140, 0.14, { type: 'square', v: 0.05, lp: 900 }); break;
      case 'swing': case 'slash': this.noise(0.16, P({ f: 900, fTo: 3800, ft: 'bandpass', q: 1.3, v: 0.3 })); break;
      case 'swingHeavy': this.noise(0.3, P({ f: 500, fTo: 2400, ft: 'bandpass', q: 1, v: 0.38 })); break;
      case 'hit': this.noise(0.12, P({ f: 1100, v: 0.45 })); this.tone(150, 0.13, P({ slide: 0.45, v: 0.28 })); break;
      case 'crit': this.sfx('hit', o); this.tone(1800, 0.3, P({ type: 'triangle', v: 0.06, slide: 0.6 })); this.taiko(T, this.out(o), 0.5); break;
      case 'clash': [1, 2.43, 3.91, 5.26].forEach((m, i) => this.tone(1150 * m, 0.5 / (i + 1), P({ v: 0.12 / (i + 1), a: 0.001 }))); this.noise(0.08, P({ f: 4000, ft: 'highpass', v: 0.3 })); break;
      case 'block': [1, 2.6, 4.1].forEach((m, i) => this.tone(900 * m, 0.25 / (i + 1), P({ v: 0.09 / (i + 1), a: 0.001 }))); this.noise(0.06, P({ f: 3000, ft: 'highpass', v: 0.2 })); break;
      case 'parry': [1, 2.43, 3.91, 5.26, 7.1].forEach((m, i) => this.tone(1650 * m, 1.1 / (i + 1), P({ v: 0.14 / (i + 1), a: 0.001 }))); this.noise(0.25, P({ f: 6000, ft: 'highpass', v: 0.2 })); this.tone(400, 0.4, P({ type: 'triangle', v: 0.06, slide: 3 })); break;
      case 'deathblow': this.noise(0.4, P({ f: 400, fTo: 3000, ft: 'bandpass', v: 0.5 })); this.taiko(T, this.out(o), 1); this.taiko(T + 0.18, this.out(o), 0.7); this.kane(220, T + 0.05, this.out(o), 0.08, 2.5); break;
      case 'hurt': this.noise(0.2, { f: 700, v: 0.5 }); this.tone(110, 0.25, { type: 'sawtooth', v: 0.08, slide: 0.5, lp: 600 }); this.voice(190, 140, 0.18, { v: 0.08, formants: [[600, 5], [1000, 7]] }); break;
      case 'grunt': this.voice(R.f(150, 210), R.f(100, 130), 0.2, P({ v: 0.09 })); break;
      case 'die': this.voice(R.f(170, 200), 70, 0.6, P({ v: 0.1 })); this.noise(0.25, P({ f: 300, v: 0.3, t: T + 0.35 })); break;
      case 'thud': this.noise(0.22, P({ f: 260, v: 0.4 })); this.tone(60, 0.25, P({ v: 0.25, slide: 0.6 })); break;
      case 'alert': this.voice(220, 280, 0.22, P({ v: 0.12, formants: [[800, 5], [1300, 7]] })); break;
      case 'whistle': this.tone(1900, 0.18, P({ v: 0.08, slide: 1.3 })); this.tone(2400, 0.25, P({ v: 0.08, slide: 0.8, t: T + 0.2 })); break;
      case 'bark': [0, 0.17].forEach(dt => this.voice(420, 300, 0.11, P({ t: T + dt, v: 0.14, formants: [[900, 4], [1600, 6]] }))); break;
      case 'growl': this.voice(95, 80, 0.5, P({ v: 0.08, formants: [[400, 3], [800, 4]] })); break;
      case 'whimper': this.tone(900, 0.4, P({ v: 0.05, slide: 1.5 })); break;
      case 'miss': this.noise(0.12, P({ f: 5000, ft: 'highpass', v: 0.12 })); break;
      case 'throw': this.noise(0.14, P({ f: 2500, fTo: 6000, ft: 'bandpass', q: 2, v: 0.15 })); break;
      case 'roll': this.noise(0.22, { f: 600, fTo: 300, v: 0.18 }); break;
      case 'smoke': this.noise(0.8, P({ f: 1500, fTo: 300, v: 0.3 })); break;
      case 'gun': this.noise(0.08, P({ f: 5000, ft: 'highpass', v: 0.6 })); this.noise(0.8, P({ f: 900, fTo: 200, v: 0.9 })); this.tone(55, 0.6, P({ v: 0.4, slide: 0.4 })); break;
      case 'boom': this.noise(1.2, P({ f: 900, fTo: 120, v: 1 })); this.tone(48, 0.9, P({ v: 0.5, slide: 0.4 })); break;
      case 'heal': [523, 659, 784, 1046].forEach((f, i) => this.pluck(f, T + i * 0.07, this.fx, 0.16)); break;
      case 'level': [392, 523, 659, 784, 1046].forEach((f, i) => this.pluck(f, T + i * 0.09, this.fx, 0.22)); this.kane(523, T + 0.5, this.fx, 0.06); break;
      case 'item': this.pluck(1046, T, this.fx, 0.2); this.pluck(1568, T + 0.08, this.fx, 0.16); break;
      case 'pickup': this.tone(1700, 0.06, { type: 'triangle', v: 0.05 }); break;
      case 'coin': this.kane(1400, T, this.fx, 0.04, 0.4); break;
      case 'fanfare': [523, 659, 784, 1046, 784, 1046].forEach((f, i) => this.pluck(f, T + i * 0.12, this.fx, 0.24)); this.shaku(1046, 0.8, T + 0.6, this.fx, 0.08); this.kane(523, T + 0.6, this.fx, 0.06); break;
      case 'chime': [784, 988, 1175, 1568].forEach((f, i) => this.kane(f, T + i * 0.11, this.fx, 0.05, 1.4)); break;
      case 'bell': this.kane(196, T, this.fx, 0.18, 4); break;
      case 'taiko': this.taiko(T, this.out(o), 1); break;
      case 'enc': this.taiko(T, this.fx, 0.8); this.taiko(T + 0.14, this.fx, 0.6); break;
      case 'door': this.noise(0.25, { f: 400, v: 0.2 }); this.tone(180, 0.2, { type: 'triangle', v: 0.06, slide: 0.7 }); break;
      case 'gate': this.noise(0.8, { f: 350, v: 0.35 }); this.tone(95, 0.8, { type: 'sawtooth', v: 0.05, lp: 500 }); break;
      case 'push': this.noise(0.35, P({ f: 280, v: 0.35 })); break;
      case 'break': this.noise(0.2, P({ f: 3000, ft: 'highpass', v: 0.32 })); this.tone(900, 0.06, P({ type: 'triangle', v: 0.06, slide: 0.5 })); this.tone(1400, 0.05, P({ type: 'triangle', v: 0.05, t: T + 0.05 })); break;
      case 'cut': this.noise(0.12, P({ f: 2600, ft: 'bandpass', v: 0.22 })); break;
      case 'lantern': this.noise(0.5, P({ f: 700, v: 0.2 })); this.tone(330, 0.5, P({ type: 'triangle', v: 0.05, slide: 1.4 })); break;
      case 'wheel': this.pluck(659, T, this.fx, 0.14); break;
      case 'charge': this.tone(500, 0.3, { type: 'triangle', v: 0.05, slide: 2 }); break;
      case 'spin': this.noise(0.35, P({ f: 600, fTo: 3500, ft: 'bandpass', v: 0.35 })); break;
      case 'poison': this.tone(300, 0.25, { v: 0.07, slide: 0.5 }); break;
      case 'step': this.step('dirt', o); break;
      case 'thunder': this.noise(2.5, { f: 300, fTo: 60, v: 0.6, a: 0.3, dest: this.amb }); this.noise(0.4, { f: 1200, v: 0.3, dest: this.amb }); break;
    }
  },
};

/* ----- adaptive music ----- */
const SCALES = { in: [0, 1, 5, 7, 8], yo: [0, 2, 5, 7, 9], min: [0, 3, 5, 7, 10], hira: [0, 2, 3, 7, 8] };
const Music = {
  cur: null, step: 0, next: 0, timer: null, intensity: 0, layers: [],
  play(n) {
    if (this.cur === n) return;
    this.cur = n; this.step = 0; this.next = 0;
    if (Snd.ac) this.buildLayers();
    if (!this.timer) this.timer = setInterval(() => this.tick(), 30);
  },
  stop() { this.cur = null; },
  setIntensity(v) { this.target = v; },
  buildLayers() {
    for (const l of this.layers) { try { l.g.gain.setTargetAtTime(0, Snd.ac.currentTime, 0.4); setTimeout(() => l.g.disconnect(), 2000); } catch (e) {} }
    this.layers = [];
    const T = TRACKS[this.cur]; if (!T) return;
    for (const v of T.voices) { const g = Snd.ac.createGain(); g.gain.value = v.combat ? 0 : (v.calm && this.intensity > 0.5 ? 0 : 1); g.connect(Snd.mus); this.layers.push({ v, g, seq: v.seq ? v.seq.trim().split(/\s+/) : null }); }
  },
  tick() {
    const ac = Snd.ac; if (!ac || !this.cur || !Snd.on) return;
    const T = TRACKS[this.cur]; if (!T) return;
    if (!this.layers.length || this.layers[0].track !== T) { this.buildLayers(); this.layers.forEach(l => (l.track = T)); }
    this.intensity += ((this.target || 0) - this.intensity) * 0.04;
    for (const l of this.layers) { const tg = l.v.combat ? this.intensity : l.v.calm ? 1 - this.intensity : 1; l.g.gain.setTargetAtTime(tg * (l.v.vol || 1), ac.currentTime, 0.3); }
    const sp = 60 / T.bpm / 2;
    if (this.next < ac.currentTime) this.next = ac.currentTime + 0.05;
    while (this.next < ac.currentTime + 0.25) { this.note(T, this.step, this.next, sp); this.step++; this.next += sp; }
  },
  freq(T, d, oct) { const sc = SCALES[T.scale], o = Math.floor(d / 5); return 440 * Math.pow(2, (T.root + sc[((d % 5) + 5) % 5] + 12 * o + 12 * (oct || 0) - 69) / 12); },
  note(T, i, t, sp) {
    const bar = Math.floor(i / 8), root = T.prog ? T.prog[bar % T.prog.length] : 0, inBar = i % 8;
    for (const L of this.layers) {
      const v = L.v, dest = L.g;
      if (v.arp) { const off = v.arp[inBar % v.arp.length]; if (off === null) continue; Snd.pluck(this.freq(T, root + off, v.oct), t, dest, 0.22, v.inst); continue; }
      if (v.bass) { if (inBar === 0 || (v.bass === 2 && inBar === 4)) Snd.pluck(this.freq(T, root, v.oct), t, dest, 0.3, 'koto'); continue; }
      if (v.drone) { if (i % (8 * v.drone) === 0) { const f = this.freq(T, root, v.oct); Snd.tone(f, sp * 8 * v.drone, { v: 0.05, a: 0.8, t, dest }); Snd.tone(f * 1.5, sp * 8 * v.drone, { v: 0.025, a: 0.8, t, dest }); } continue; }
      const seq = L.seq, tok = seq[i % seq.length];
      if (tok === '.' || tok === '-' || tok === undefined) continue;
      if (v.inst === 'drum') {
        if (tok === 'K') Snd.taiko(t, dest, 0.9); else if (tok === 'k') Snd.taiko(t, dest, 0.55, true);
        else if (tok === 'h') Snd.noise(0.03, { f: 3500, ft: 'bandpass', q: 3, v: 0.12, t, dest });
        else if (tok === 'c') Snd.kane(880, t, dest, 0.03, 0.5);
        continue;
      }
      const d = parseInt(tok, 36);
      let len = 1; for (let j = 1; j < 16; j++) { if (seq[(i + j) % seq.length] === '-') len++; else break; }
      const f = this.freq(T, d, v.oct);
      if (v.inst === 'shaku') Snd.shaku(f, sp * len * 0.95, t, dest, 0.12);
      else Snd.pluck(f, t, dest, 0.24, v.inst);
    }
  },
};
const TRACKS = {
  title: { bpm: 60, scale: 'in', root: 50, prog: [0, 0, 3, 2], voices: [
    { arp: [0, null, 4, null, 5, null, 4, null], oct: 0, inst: 'koto' },
    { drone: 2, oct: -1 },
    { inst: 'shaku', oct: 1, seq: '7 - - 6 5 - 4 - 5 - - - - - . . 7 - 8 - 9 - 8 - 7 - - - - - . . 9 - 8 7 6 - 5 - 4 - 5 - 3 - - - 2 - - - - - - - . . . . . . . .' } ] },
  sorrow: { bpm: 54, scale: 'in', root: 48, prog: [0, 0, 3, 2], voices: [
    { arp: [0, null, null, 2, null, null, 4, null], oct: 0, inst: 'koto', vol: 0.8 },
    { drone: 4, oct: -1 },
    { inst: 'shaku', oct: 1, seq: '5 - - - 4 - 3 - 4 - - - - - . . 3 - 4 - 5 - 7 - 5 - - - - - . . 4 - 3 - 2 - 1 - 2 - - - 0 - - - - - - - . . . . . . . .' },
    { inst: 'drum', seq: 'K . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .', vol: 0.5 } ] },
  field: { bpm: 88, scale: 'in', root: 52, prog: [0, 0, 3, 2, 0, 0, 4, 2], voices: [
    { arp: [0, 2, 4, 5, 4, 2, 0, 2], oct: 0, inst: 'koto', vol: 0.75 },
    { bass: 1, oct: -1 },
    { inst: 'shaku', oct: 1, calm: true, seq: '5 - - - 4 - 3 - 4 - - - 2 - - - 3 - 4 - 5 - 7 - 5 - - - - - . . 4 - 3 - 2 - 0 - 2 - - - 3 - 2 - 0 - - - - - - - . . . . . . . .' },
    { inst: 'shami', oct: 1, combat: true, seq: '0 0 2 0 3 . 2 0 4 3 2 0 2 . 0 . 0 0 2 0 3 0 4 0 5 4 3 2 3 . 4 .' },
    { inst: 'drum', combat: true, seq: 'K . k . K k k . K . k . K k K k' },
    { inst: 'drum', calm: true, seq: 'K . . . h . . . k . . . h . . .', vol: 0.5 } ] },
  town: { bpm: 100, scale: 'yo', root: 55, prog: [0, 0, 3, 0, 2, 2, 4, 0], voices: [
    { arp: [0, 2, 4, 2, 5, 4, 2, 4], oct: 0, inst: 'shami', vol: 0.6 },
    { bass: 2, oct: -1 },
    { inst: 'shaku', oct: 1, seq: '2 - 3 - 4 - 3 2 0 - 2 - 3 - - - 4 - 5 - 6 - 5 4 3 - 2 - 3 - - - 2 - 3 - 4 - 3 2 0 - 1 - 0 - - - 2 - 3 2 0 - -1 - 0 - - - - - - -' },
    { inst: 'drum', seq: 'K . h . k . h . K . h . k . h h', vol: 0.45 } ] },
  falls: { bpm: 76, scale: 'yo', root: 50, prog: [0, 0, 2, 3, 0, 0, 4, 3], voices: [
    { arp: [0, 4, 7, 4, 9, 4, 7, 4], oct: -1, inst: 'koto', vol: 0.7 },
    { inst: 'shaku', oct: 1, calm: true, seq: '4 - - - 3 - 2 - 3 - - - - - . . 2 - 3 - 4 - 5 - 4 - - - - - . . 5 - 4 - 3 - 2 - 0 - - - 2 - - - 1 - - - - - - - . . . . . . . .' },
    { inst: 'shami', oct: 1, combat: true, seq: '0 . 2 0 4 . 2 . 5 4 2 0 2 . 4 .' },
    { inst: 'drum', combat: true, seq: 'K . k k K . k . K k k . K . K k' } ] },
  dungeon: { bpm: 66, scale: 'hira', root: 45, prog: [0, 0, -1, 0, 3, 2, 1, 0], voices: [
    { arp: [0, null, null, 3, null, null, 1, null], oct: 0, inst: 'koto', vol: 0.8 },
    { drone: 2, oct: -1 },
    { inst: 'drum', calm: true, seq: 'K . . . . . . . k . . . . . . . . . . . . . . . k . . . . . . .', vol: 0.6 },
    { inst: 'shami', oct: 1, combat: true, seq: '0 0 1 0 3 . 2 1 0 . 0 1 -1 . 0 .' },
    { inst: 'drum', combat: true, seq: 'K . K k K . k k K . K k K c k k' } ] },
  battle: { bpm: 146, scale: 'in', root: 50, prog: [0, 0, 3, 2], voices: [
    { arp: [0, 0, 2, 0, 4, 0, 2, 0], oct: 0, inst: 'shami', vol: 0.8 },
    { bass: 2, oct: -1 },
    { inst: 'shaku', oct: 1, seq: '7 - 5 - 4 3 4 5 7 - 5 - 4 - 3 - 2 3 4 - 3 2 0 - 2 - 1 - 0 - - -' },
    { inst: 'drum', seq: 'K . k . K K k . K . k . K k K k' } ] },
  boss: { bpm: 156, scale: 'hira', root: 47, prog: [0, 0, 1, 0, 3, 2, 1, -1], voices: [
    { arp: [0, 0, 1, 0, 3, 0, 2, 1], oct: 0, inst: 'shami', vol: 0.85 },
    { bass: 2, oct: -1 },
    { inst: 'shaku', oct: 1, seq: '4 - - 3 2 - 3 - 4 - 7 - 5 - - - 7 - 5 4 3 - 4 - 5 - 4 3 2 - 1 -' },
    { inst: 'drum', seq: 'K . K k K . k k K . K k K c k k' } ] },
  reunion: { bpm: 58, scale: 'yo', root: 53, prog: [0, 0, 3, 3, 2, 2, 0, 0], voices: [
    { arp: [0, null, 4, null, 7, null, 4, null], oct: 0, inst: 'koto', vol: 0.7 },
    { drone: 2, oct: -1 },
    { inst: 'shaku', oct: 1, seq: '2 - - - 4 - 3 - 2 - 0 - 2 - - - 4 - - - 5 - 7 - 5 - 4 - 5 - - - 4 - - - 3 - 2 - 0 - - - -1 - 0 - - - - - - - - - - - . . . .' } ] },
  camp: { bpm: 52, scale: 'yo', root: 50, prog: [0, 3, 2, 0], voices: [
    { arp: [0, null, 2, null, 4, null, 2, null], oct: 0, inst: 'koto', vol: 0.6 },
    { inst: 'shaku', oct: 1, seq: '4 - - - - - 3 - 2 - - - - - . . 0 - 2 - 3 - - - 2 - - - - - . .' } ] },
  ending: { bpm: 70, scale: 'yo', root: 55, prog: [0, 0, 3, 3, 2, 2, 4, 0], voices: [
    { arp: [0, 4, 7, 4, 9, 7, 4, 2], oct: 0, inst: 'koto', vol: 0.6 },
    { bass: 1, oct: -1 },
    { inst: 'shaku', oct: 1, seq: '0 - 2 - 3 - 4 - 3 - - - 2 - 0 - 2 - 3 - 4 - 6 - 5 - - - - - . . 7 - 6 - 5 - 4 - 3 - 4 - 2 - - - 0 - 2 - 3 - 2 - 0 - - - - - - - . .' } ] },
};

/* ----- ambient soundscapes ----- */
const AMB_DEFS = {
  village: { wind: 0.04, fire: 1, crows: 1, rev: 0.1 }, forest: { wind: 0.05, birds: 1, rev: 0.08 }, town: { wind: 0.025, birds: 0.5, bell: 1, rev: 0.06 },
  pass: { wind: 0.05, river: 0.07, birds: 0.3, rain: 1, rev: 0.12 }, grove: { wind: 0.02, insects: 1, chimes: 1, rev: 0.22 }, cave: { rumble: 0.06, drips: 1, river: 0.02, rev: 0.55 },
  fortress: { wind: 0.05, fire: 0.4, crows: 0.6, rev: 0.25 }, castle: { rumble: 0.05, fire: 0.3, wind: 0.015, rev: 0.4 }, spring: { wind: 0.02, birds: 1.2, river: 0.02, rev: 0.08 },
};
const Amb = {
  cur: null, nodes: {}, timers: {},
  start() { if (this.pending) this.set(this.pending); setInterval(() => this.tick(), 100); },
  set(name) {
    if (!Snd.ac) { this.pending = name; return; }
    if (this.cur === name) return; this.cur = name;
    const D = AMB_DEFS[name] || {};
    Snd.setReverb(D.rev || 0.08);
    for (const k of ['wind', 'river', 'rumble', 'rain']) this.bed(k, k === 'rain' ? (D.rain && G.flags && !G.flags.noRain ? 0.035 : 0) : (D[k] || 0));
  },
  bed(k, vol) {
    const ac = Snd.ac;
    if (!this.nodes[k]) {
      const s = ac.createBufferSource(); s.buffer = Snd.nb; s.loop = true;
      const f = ac.createBiquadFilter(), g = ac.createGain(); g.gain.value = 0;
      if (k === 'wind') { f.type = 'bandpass'; f.frequency.value = 500; f.Q.value = 0.7; const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 0.09; lg.gain.value = 260; l.connect(lg); lg.connect(f.frequency); l.start(); }
      else if (k === 'river') { f.type = 'bandpass'; f.frequency.value = 1100; f.Q.value = 0.4; }
      else if (k === 'rumble') { f.type = 'lowpass'; f.frequency.value = 110; }
      else { f.type = 'highpass'; f.frequency.value = 1800; }
      s.connect(f); f.connect(g); g.connect(Snd.amb); s.start();
      this.nodes[k] = g;
    }
    this.nodes[k].gain.setTargetAtTime(vol, ac.currentTime, 1.0);
  },
  tick() {
    const ac = Snd.ac; if (!ac || !this.cur || !Snd.on) return;
    const D = AMB_DEFS[this.cur] || {}, T = ac.currentTime, A = Snd.amb, rnd = Math.random;
    if (D.birds && rnd() < 0.035 * D.birds) { const f = R.f(2200, 4200), n = R.i(2, 5); for (let i = 0; i < n; i++) Snd.tone(f * R.f(0.9, 1.15), 0.07, { v: 0.025, slide: R.f(0.7, 1.4), t: T + i * 0.09, dest: A }); }
    if (D.fire && rnd() < 0.5 * D.fire) Snd.noise(0.02, { f: 3500, ft: 'highpass', v: R.f(0.02, 0.07), t: T + rnd() * 0.1, dest: A });
    if (D.crows && rnd() < 0.008 * D.crows) { const n = R.i(2, 3); for (let i = 0; i < n; i++) Snd.voice(520, 420, 0.22, { t: T + i * 0.32, v: 0.05, dest: A, formants: [[1100, 4], [1700, 5]] }); }
    if (D.insects && rnd() < 0.3) Snd.tone(R.f(4000, 4800), 0.08, { v: 0.006, t: T, dest: A });
    if (D.chimes && rnd() < 0.012) { const base = R.pick([1046, 1175, 1318, 1568]); for (let i = 0; i < 3; i++) Snd.kane(base * R.pick([1, 1.25, 1.5]), T + i * R.f(0.15, 0.4), A, 0.012, 2); }
    if (D.drips && rnd() < 0.05) Snd.tone(R.f(700, 1500), 0.12, { v: 0.05, slide: 1.6, t: T, dest: Snd.revIn });
    if (D.bell && rnd() < 0.002) Snd.kane(146, T, A, 0.05, 6);
    if (D.rain && !(G.flags && G.flags.noRain) && rnd() < 0.0025) { Snd.sfx('thunder'); if (typeof Flash !== 'undefined' && G.mode === 'map') Flash.go('#dfe8ff', 0.45); }
  },
};

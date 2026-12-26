'use strict';
/* ===== Audio v5 =====
   · Spatial sound: every positional effect goes through a PannerNode (HRTF on Medium/High quality,
     equal-power on Low) relative to a listener that follows the camera; distant sounds get more reverb.
   · Reverb zones: each area has its own procedurally generated impulse response (canyon echoes at the
     pass, a long dark tail in the cave, stone slap in the fortress), cross-faded on map change.
   · Mix: music / effects / ambience buses with volume sliders, side-chain style ducking on big
     moments, a low-pass "muffle" on the score while paused or near death, and a heartbeat at low HP.
   · Adaptive score: calm / tension / combat layers per track, alert and resolve stingers,
     string and choir pads alongside koto, shamisen, shakuhachi and taiko.
   · Ambience: stereo beds (wind, rain, river, rumble) plus positioned emitters — waterfalls, water,
     torches and fires — and birds, crows and insects calling from around the listener.
   Everything is synthesized at runtime; there are no audio files. */

const M_PER_PX = 1 / 16;
const REVERB_ENV = {
  default: { sec: 2.4, decay: 2.6, damp: 0.5, wet: 0.16 },
  title: { sec: 3.4, decay: 2.1, damp: 0.45, wet: 0.24 },
  village: { sec: 1.5, decay: 3.4, damp: 0.5, wet: 0.1, er: [[0.021, 0.3], [0.047, 0.2]] },
  forest: { sec: 1.9, decay: 3.0, damp: 0.72, wet: 0.13, er: [[0.013, 0.25], [0.029, 0.2], [0.041, 0.18], [0.067, 0.12]] },
  town: { sec: 1.1, decay: 4.2, damp: 0.35, wet: 0.1, er: [[0.018, 0.4], [0.034, 0.3], [0.061, 0.22]] },
  pass: { sec: 3.0, decay: 2.0, damp: 0.55, wet: 0.15, er: [[0.24, 0.32], [0.47, 0.16], [0.71, 0.07]] },
  grove: { sec: 2.5, decay: 2.4, damp: 0.6, wet: 0.2 },
  cave: { sec: 4.4, decay: 1.5, damp: 0.5, wet: 0.46, pre: 0.025, er: [[0.031, 0.5], [0.058, 0.35], [0.093, 0.3]] },
  fortress: { sec: 2.2, decay: 2.6, damp: 0.3, wet: 0.24, er: [[0.026, 0.4], [0.052, 0.3]] },
  castle: { sec: 2.7, decay: 2.3, damp: 0.42, wet: 0.34, er: [[0.017, 0.35], [0.039, 0.3], [0.072, 0.2]] },
  spring: { sec: 1.3, decay: 4.0, damp: 0.5, wet: 0.06 },
};

const Snd = {
  ac: null, on: true, lx: 240, ly: 135, hrtf: true, irCache: {}, envName: null, revSlot: 0, hbT: 0,
  vol: (() => { const d = { master: 0.8, music: 0.8, sfx: 0.8 }; try { return Object.assign(d, JSON.parse(localStorage.getItem('kagenuma_audio') || '{}')); } catch (e) { return d; } })(),
  unlock() {
    if (!this.ac) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext; const ac = this.ac = new AC({ latencyHint: 'interactive' });
        // master chain: buses → glue compressor → master volume → brickwall limiter → out
        this.pre = ac.createGain();
        const glue = ac.createDynamicsCompressor(); glue.threshold.value = -18; glue.knee.value = 10; glue.ratio.value = 3; glue.attack.value = 0.006; glue.release.value = 0.25;
        this.master = ac.createGain();
        const lim = ac.createDynamicsCompressor(); lim.threshold.value = -2; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.002; lim.release.value = 0.12;
        this.pre.connect(glue); glue.connect(this.master); this.master.connect(lim); lim.connect(ac.destination);
        // reverb: two convolvers for cross-fading between zones
        this.revIn = ac.createGain(); this.revOut = ac.createGain(); this.revOut.gain.value = 1; this.revOut.connect(this.pre);
        this.revs = [0, 1].map(() => { const c = ac.createConvolver(), g = ac.createGain(); g.gain.value = 0; this.revIn.connect(c); c.connect(g); g.connect(this.revOut); return { c, g }; });
        // effects bus
        this.fx = ac.createGain(); this.fx.connect(this.pre); this.fxSend = ac.createGain(); this.fxSend.gain.value = 0.16; this.fx.connect(this.fxSend); this.fxSend.connect(this.revIn);
        // ducking stage shared by music + ambience
        this.duckG = ac.createGain(); this.duckG.connect(this.pre);
        // music bus with a muffle filter
        this.mus = ac.createGain();
        this.musLP = ac.createBiquadFilter(); this.musLP.type = 'lowpass'; this.musLP.frequency.value = 20000; this.musLP.Q.value = 0.5;
        this.mus.connect(this.musLP); this.musLP.connect(this.duckG);
        const ms = ac.createGain(); ms.gain.value = 0.35; this.musLP.connect(ms); ms.connect(this.revIn);
        // ambience bus
        this.amb = ac.createGain(); this.amb.connect(this.duckG); this.ambSend = ac.createGain(); this.ambSend.gain.value = 0.3; this.amb.connect(this.ambSend); this.ambSend.connect(this.revIn);
        const n = ac.sampleRate * 2, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
        for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
        this.nb = b;
        const L = ac.listener;
        if (L.forwardX) { L.forwardX.value = 0; L.forwardY.value = 0; L.forwardZ.value = -1; L.upX.value = 0; L.upY.value = 1; L.upZ.value = 0; } else if (L.setOrientation) L.setOrientation(0, 0, -1, 0, 1, 0);
        this.applyVol(); this.setEnv(this.pendingEnv || 'title');
        Amb.start();
      } catch (e) { console.warn('audio init failed', e); this.ac = null; }
    }
    if (this.ac && this.ac.state === 'suspended') this.ac.resume();
  },
  setVol(k, v) { this.vol[k] = v; try { localStorage.setItem('kagenuma_audio', JSON.stringify(this.vol)); } catch (e) {} if (k === 'master') this.on = v > 0; this.applyVol(); },
  applyVol() {
    if (!this.master) return; const t = this.ac.currentTime, V = this.vol;
    this.master.gain.setTargetAtTime(this.on ? V.master * 1.05 : 0, t, 0.05);
    this.mus.gain.setTargetAtTime(0.5 * V.music, t, 0.05); this.fx.gain.setTargetAtTime(0.95 * V.sfx, t, 0.05); this.amb.gain.setTargetAtTime(0.8 * V.sfx, t, 0.05);
  },
  setOn(v) { this.on = v; if (v && this.vol.master <= 0) this.vol.master = 0.8; this.applyVol(); },
  /* ----- reverb zones ----- */
  makeIR(e) {
    const ac = this.ac, sr = ac.sampleRate, n = Math.floor(sr * e.sec), pre = Math.floor(sr * (e.pre || 0.008)), b = ac.createBuffer(2, n + pre, sr);
    for (let c = 0; c < 2; c++) {
      const d = b.getChannelData(c); let lp = 0;
      for (let i = 0; i < n; i++) {
        const t = i / sr, env = Math.pow(1 - i / n, e.decay);
        const a = Math.max(0.03, (1 - e.damp * 0.85) * Math.exp(-t * (1.2 + e.damp * 3.5)) + 0.04);
        lp += (Math.random() * 2 - 1 - lp) * a;
        d[pre + i] = lp * env * (i < 96 ? i / 96 : 1) * (1 + (1 - a));
      }
      for (const [tt, g] of (e.er || [])) { const k = pre + Math.floor((tt + (c ? 0.0041 : 0)) * sr); for (let j = 0; j < 60 && k + j < d.length; j++) d[k + j] += (Math.random() * 2 - 1) * g * (1 - j / 60) * 2.2; }
    }
    return b;
  },
  setEnv(name) {
    if (!this.ac) { this.pendingEnv = name; return; }
    const key = REVERB_ENV[name] ? name : 'default'; if (this.envName === key) return; this.envName = key;
    const e = REVERB_ENV[key], t = this.ac.currentTime;
    const ir = this.irCache[key] || (this.irCache[key] = this.makeIR(e));
    const next = this.revs[this.revSlot ^= 1], prev = this.revs[this.revSlot ^ 1];
    next.c.buffer = ir; next.g.gain.cancelScheduledValues(t); next.g.gain.setTargetAtTime(1, t, 0.4);
    prev.g.gain.cancelScheduledValues(t); prev.g.gain.setTargetAtTime(0, t, 0.4);
    this.fxSend.gain.setTargetAtTime(e.wet, t, 0.3); this.ambSend.gain.setTargetAtTime(Math.min(0.5, e.wet * 1.6), t, 0.3);
  },
  setReverb(v) { /* legacy: wet amount only */ if (this.fxSend) this.fxSend.gain.setTargetAtTime(v, this.ac.currentTime, 0.3); },
  /* ----- mix automation ----- */
  duck(amt = 0.5, hold = 0.35, rel = 0.9) {
    if (!this.ac) return; const t = this.ac.currentTime, g = this.duckG.gain;
    g.cancelScheduledValues(t); g.setTargetAtTime(1 - amt, t, 0.025); g.setTargetAtTime(1, t + hold, rel / 3);
  },
  update(dt) {
    if (!this.ac || this.ac.state !== 'running') return;
    const t = this.ac.currentTime, L = this.ac.listener;
    if (typeof G !== 'undefined' && G.cam && G.mode === 'map') { this.lx = G.cam.x + VW / 2; this.ly = G.cam.y + VH / 2; }
    const X = this.lx * M_PER_PX, Z = this.ly * M_PER_PX;
    if (L.positionX) { L.positionX.setTargetAtTime(X, t, 0.04); L.positionY.value = 3; L.positionZ.setTargetAtTime(Z, t, 0.04); } else if (L.setPosition) L.setPosition(X, 3, Z);
    this.hrtf = typeof R3 === 'undefined' || !R3.ok || R3.q > 0;
    // score muffle: paused menus, death's door
    const paused = typeof PauseScreen !== 'undefined' && UI.stack.some(w => w instanceof PauseScreen && !w.closing);
    const low = typeof G !== 'undefined' && G.mode === 'map' && P.hp > 0 && P.hp < maxHP() * 0.25;
    const lp = paused ? 750 : low ? 2600 : 20000;
    if (lp !== this.lastLP) { this.musLP.frequency.setTargetAtTime(lp, t, paused ? 0.08 : 0.4); this.lastLP = lp; }
    if (low && !paused && !G.busy) { this.hbT -= dt; if (this.hbT <= 0) { this.hbT = 0.86; this.heartbeat(); } } else this.hbT = 0.3;
  },
  heartbeat() {
    const t = this.ac.currentTime;
    [0, 0.17].forEach((d, i) => { this.tone(i ? 48 : 56, 0.2, { v: i ? 0.16 : 0.22, slide: 0.7, t: t + d, dest: this.pre }); });
  },
  /* ----- routing ----- */
  pan(x, y, o) {
    const ac = this.ac, p = ac.createPanner();
    p.panningModel = this.hrtf && !o.cheap ? 'HRTF' : 'equalpower';
    p.distanceModel = 'inverse'; p.refDistance = o.ref || 7; p.rolloffFactor = o.roll || 1; p.maxDistance = 100;
    const X = x * M_PER_PX, Z = y * M_PER_PX, Y = o.h || 0;
    if (p.positionX) { p.positionX.value = X; p.positionY.value = Y; p.positionZ.value = Z; } else p.setPosition(X, Y, Z);
    return p;
  },
  out(o) {
    if (!o) return this.fx;
    const dest = o.dest || this.fx;
    if (o.x == null || !this.ac) return dest;
    const g = this.ac.createGain(), p = this.pan(o.x, o.y, o);
    g.connect(p); p.connect(dest);
    const d = Math.hypot(o.x - this.lx, o.y - this.ly) * M_PER_PX;
    if (d > 7 && !o.cheap) { const s = this.ac.createGain(); s.gain.value = Math.min(0.6, (d - 7) / 30); g.connect(s); s.connect(this.revIn); }
    return g;
  },
  /* ----- synthesis primitives ----- */
  tone(f, d, o = {}) {
    if (!this.ac) return;
    const ac = this.ac, t = o.t || ac.currentTime, os = ac.createOscillator(), g = ac.createGain();
    os.type = o.type || 'sine'; os.frequency.setValueAtTime(f, t);
    if (o.detune) os.detune.value = o.detune;
    if (o.slide) os.frequency.exponentialRampToValueAtTime(Math.max(20, f * o.slide), t + (o.slideT || d));
    const v = o.v || 0.15;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + (o.a || 0.005)); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    let node = os;
    if (o.lp || o.bp) { const fl = ac.createBiquadFilter(); fl.type = o.bp ? 'bandpass' : 'lowpass'; fl.frequency.value = o.bp || o.lp; if (o.q) fl.Q.value = o.q; os.connect(fl); node = fl; }
    node.connect(g); g.connect(this.out(o));
    if (o.vib) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = o.vibF || 5.3; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * (o.vib || 0.01), t + d * 0.6); l.connect(lg); lg.connect(os.frequency); l.start(t); l.stop(t + d + 0.05); }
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
    s.connect(f); f.connect(g); g.connect(this.out(o));
    s.start(t, Math.random() * 1.5); s.stop(t + d + 0.05);
  },
  /* Karplus-Strong plucked string */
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
    const ac = this.ac, shami = kind === 'shami';
    const s = ac.createBufferSource(); s.buffer = this.ks(f, shami ? 0.993 : 0.9968, shami ? 0.92 : 0.55, shami ? 1.2 : 2.6);
    s.playbackRate.value = 1 + (Math.random() - 0.5) * 0.004;
    const g = ac.createGain(); g.gain.value = vol;
    const body = ac.createBiquadFilter(); body.type = 'peaking';
    if (shami) { body.frequency.value = 2400; body.gain.value = 8; body.Q.value = 1.2; } else { body.frequency.value = 320; body.gain.value = 4; body.Q.value = 1.6; }
    s.connect(body); body.connect(g);
    if (ac.createStereoPanner) { const pn = ac.createStereoPanner(); pn.pan.value = (Math.random() - 0.5) * 0.5; g.connect(pn); pn.connect(dest); } else g.connect(dest);
    s.start(t);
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
  /* string-section pad: detuned saws through a slowly opening low-pass */
  strings(f, dur, t, dest, vol, dark) {
    if (!this.ac) return;
    const ac = this.ac, g = ac.createGain(), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.7;
    const c0 = dark ? 500 : 900; lp.frequency.setValueAtTime(c0, t); lp.frequency.linearRampToValueAtTime(c0 * 1.9, t + dur * 0.5); lp.frequency.linearRampToValueAtTime(c0, t + dur);
    const att = Math.min(0.9, dur * 0.3);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + att); g.gain.setValueAtTime(vol, t + dur - 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 1.1);
    for (const dt of [-8, 0, 7]) {
      const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = dt + (Math.random() - 0.5) * 4;
      const pn = ac.createStereoPanner ? ac.createStereoPanner() : null;
      if (pn) { pn.pan.value = dt / 12; o.connect(pn); pn.connect(lp); } else o.connect(lp);
      o.start(t); o.stop(t + dur + 1.2);
    }
    lp.connect(g); g.connect(dest);
  },
  /* wordless choir: formant-filtered saws with vibrato */
  choir(f, dur, t, dest, vol) {
    if (!this.ac) return;
    const ac = this.ac, g = ac.createGain(), sum = ac.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.min(1.2, dur * 0.35)); g.gain.setValueAtTime(vol, t + dur - 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 1.4);
    const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 4.8; lg.gain.value = f * 0.008; l.connect(lg);
    for (const dt of [-6, 5]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = dt; lg.connect(o.frequency); o.connect(sum); o.start(t); o.stop(t + dur + 1.5); }
    for (const [fr, q, a] of [[650, 7, 1], [1080, 9, 0.6], [2650, 12, 0.25]]) { const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = fr; bp.Q.value = q; const ag = ac.createGain(); ag.gain.value = a; sum.connect(bp); bp.connect(ag); ag.connect(g); }
    l.start(t); l.stop(t + dur + 1.5);
    g.connect(dest);
  },
  taiko(t, dest, vol, small) {
    if (!this.ac) return;
    if (small) { this.tone(230, 0.14, { slide: 0.7, v: 0.35 * vol, t, dest }); this.noise(0.05, { f: 1600, ft: 'bandpass', q: 1.5, v: 0.25 * vol, t, dest }); return; }
    this.tone(72, 0.7, { slide: 0.6, slideT: 0.4, v: 0.85 * vol, t, dest });
    this.tone(118, 0.22, { slide: 0.6, v: 0.28 * vol, t, dest });
    this.tone(176, 0.1, { slide: 0.7, v: 0.12 * vol, t, dest });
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
    o = Object.assign({ cheap: true, ref: 5 }, o); const r = R.f(0.9, 1.12), v = o.v || 0.07;
    switch (surface) {
      case 'grass': this.noise(0.07, Object.assign({}, o, { f: 3000 * r, ft: 'highpass', v: v * 0.75 })); this.noise(0.04, Object.assign({}, o, { f: 500 * r, v: v * 0.4 })); break;
      case 'stone': this.noise(0.03, Object.assign({}, o, { f: 2600 * r, ft: 'bandpass', q: 3, v: v * 1.3 })); this.tone(180 * r, 0.03, Object.assign({}, o, { v: v * 0.3 })); break;
      case 'wood': this.tone(230 * r, 0.07, Object.assign({}, o, { v: v * 0.9, slide: 0.8 })); this.noise(0.04, Object.assign({}, o, { f: 700 * r, ft: 'bandpass', v: v * 0.8 })); break;
      case 'water': this.noise(0.16, Object.assign({}, o, { f: 1500 * r, ft: 'bandpass', q: 2, v: v * 1.6, fTo: 500 })); this.tone(600 * r, 0.06, Object.assign({}, o, { v: v * 0.25, slide: 1.8 })); break;
      default: this.noise(0.05, Object.assign({}, o, { f: 900 * r, ft: 'bandpass', q: 1.2, v: v * 1.1 })); this.noise(0.03, Object.assign({}, o, { f: 250, v: v * 0.5 }));
    }
  },
  sfx(n, o = {}) {
    if (!this.ac) return;
    const T = this.ac.currentTime, P = (x) => Object.assign({}, o, x), r = R.f(0.93, 1.07), F = this.fx;
    switch (n) {
      /* --- interface --- */
      case 'cursor': this.tone(1250, 0.03, { type: 'triangle', v: 0.035 }); this.tone(2500, 0.02, { v: 0.01 }); break;
      case 'ok': this.pluck(784, T, F, 0.18); this.pluck(1175, T + 0.05, F, 0.12); break;
      case 'cancel': this.pluck(523, T, F, 0.14); this.pluck(392, T + 0.05, F, 0.1); break;
      case 'buzz': this.tone(140, 0.14, { type: 'square', v: 0.045, lp: 900 }); break;
      case 'menuOpen': this.noise(0.05, { f: 1800, ft: 'bandpass', q: 2, v: 0.12 }); [392, 523, 659, 784].forEach((f, i) => this.pluck(f, T + 0.03 + i * 0.035, F, 0.1)); break;
      case 'menuClose': this.noise(0.05, { f: 1400, ft: 'bandpass', q: 2, v: 0.1 }); [784, 523].forEach((f, i) => this.pluck(f, T + i * 0.04, F, 0.09)); break;
      case 'page': this.noise(0.16, { f: 2200, fTo: 5200, ft: 'bandpass', q: .8, v: 0.10 }); this.noise(0.10, { f: 4200, fTo: 1800, ft: 'bandpass', q: 1, v: 0.07, t: T + 0.13 }); break;
      case 'tab': this.noise(0.09, { f: 2500, fTo: 5000, ft: 'bandpass', q: 1.5, v: 0.07 }); this.tone(880, 0.04, { type: 'triangle', v: 0.03 }); break;
      case 'equip': this.noise(0.12, { f: 3500, fTo: 1500, ft: 'bandpass', q: 3, v: 0.12 }); this.tone(2400, 0.08, { type: 'triangle', v: 0.05, t: T + 0.1 }); this.tone(170, 0.08, { v: 0.12, t: T + 0.1, slide: 0.7 }); break;
      case 'train': this.taiko(T, F, 0.6, true); [523, 784].forEach((f, i) => this.pluck(f, T + 0.06 + i * 0.06, F, 0.16)); break;
      case 'save': this.kane(392, T, F, 0.07, 3); this.pluck(784, T + 0.12, F, 0.14); break;
      /* --- blades & bodies --- */
      case 'swing': case 'slash': this.noise(0.16, P({ f: 900 * r, fTo: 3800 * r, ft: 'bandpass', q: 1.3, v: 0.3 })); this.noise(0.08, P({ f: 6000, ft: 'highpass', v: 0.05, t: T + 0.04 })); break;
      case 'swingHeavy': this.noise(0.3, P({ f: 450 * r, fTo: 2400, ft: 'bandpass', q: 1, v: 0.38 })); this.tone(90, 0.25, P({ v: 0.08, slide: 0.6 })); break;
      case 'hit': this.noise(0.1, P({ f: 1300 * r, v: 0.42 })); this.tone(150 * r, 0.13, P({ slide: 0.45, v: 0.3 })); this.noise(0.03, P({ f: 4500, ft: 'highpass', v: 0.12 })); break;
      case 'crit': this.sfx('hit', o); this.tone(1800, 0.3, P({ type: 'triangle', v: 0.06, slide: 0.6 })); this.taiko(T, this.out(o), 0.5); this.duck(0.25, 0.1, 0.4); break;
      case 'clash': [1, 2.43, 3.91, 5.26].forEach((m, i) => this.tone(1150 * m * r, 0.5 / (i + 1), P({ v: 0.12 / (i + 1), a: 0.001 }))); this.noise(0.08, P({ f: 4000, ft: 'highpass', v: 0.3 })); break;
      case 'block': [1, 2.6, 4.1].forEach((m, i) => this.tone(900 * m * r, 0.25 / (i + 1), P({ v: 0.09 / (i + 1), a: 0.001 }))); this.noise(0.06, P({ f: 3000, ft: 'highpass', v: 0.2 })); break;
      case 'parry': [1, 2.43, 3.91, 5.26, 7.1].forEach((m, i) => this.tone(1650 * m, 1.1 / (i + 1), P({ v: 0.14 / (i + 1), a: 0.001 }))); this.noise(0.25, P({ f: 6000, ft: 'highpass', v: 0.2 })); this.tone(400, 0.4, P({ type: 'triangle', v: 0.06, slide: 3 })); this.duck(0.3, 0.12, 0.5); break;
      case 'deathblow': this.noise(0.4, P({ f: 400, fTo: 3000, ft: 'bandpass', v: 0.5 })); this.taiko(T, this.out(o), 1); this.taiko(T + 0.18, this.out(o), 0.7); this.kane(220, T + 0.05, this.out(o), 0.08, 2.5); this.duck(0.6, 0.5, 1.2); break;
      case 'hurt': this.noise(0.2, { f: 700, v: 0.5 }); this.tone(110, 0.25, { type: 'sawtooth', v: 0.08, slide: 0.5, lp: 600 }); this.voice(190 * r, 140, 0.18, { v: 0.08, formants: [[600, 5], [1000, 7]] }); this.duck(0.2, 0.1, 0.3); break;
      case 'grunt': this.voice(R.f(150, 210), R.f(100, 130), 0.2, P({ v: 0.09 })); break;
      case 'die': this.voice(R.f(170, 200), 70, 0.6, P({ v: 0.1 })); this.noise(0.25, P({ f: 300, v: 0.3, t: T + 0.35 })); break;
      case 'thud': this.noise(0.22, P({ f: 260, v: 0.4 })); this.tone(60, 0.25, P({ v: 0.25, slide: 0.6 })); break;
      case 'alert': this.voice(220, 280, 0.22, P({ v: 0.12, formants: [[800, 5], [1300, 7]] })); break;
      case 'huh': this.voice(150, 205, 0.2, P({ v: 0.06, formants: [[520, 5], [950, 6]] })); break;
      case 'whistle': this.tone(1900, 0.18, P({ v: 0.08, slide: 1.3 })); this.tone(2400, 0.25, P({ v: 0.08, slide: 0.8, t: T + 0.2 })); break;
      case 'bark': [0, 0.17].forEach(dt => this.voice(420 * r, 300, 0.11, P({ t: T + dt, v: 0.14, formants: [[900, 4], [1600, 6]] }))); break;
      case 'growl': this.voice(95, 80, 0.5, P({ v: 0.08, formants: [[400, 3], [800, 4]] })); break;
      case 'sniff': [0, .16, .30, .62, .76].forEach((d, i) => this.noise(.07, P({ f: 1500 + 300 * (i % 2), fTo: 2600, ft: 'bandpass', v: .09, a: .02, t: T + d }))); break;
      case 'fire': this.noise(.9, P({ f: 300, fTo: 1400, ft: 'bandpass', v: .22, a: .25 })); for (let i = 0; i < 14; i++) this.noise(.02, P({ f: R.f(1800, 5200), ft: 'highpass', v: R.f(.05, .2), t: T + .2 + Math.random() * 1.3 })); break;
      case 'whimper': this.tone(900, 0.4, P({ v: 0.05, slide: 1.5 })); break;
      case 'miss': this.noise(0.12, P({ f: 5000, ft: 'highpass', v: 0.12 })); break;
      case 'throw': this.noise(0.14, P({ f: 2500 * r, fTo: 6000, ft: 'bandpass', q: 2, v: 0.15 })); break;
      case 'roll': this.noise(0.22, P({ f: 600, fTo: 300, v: 0.18 })); this.noise(0.08, P({ f: 200, v: 0.15, t: T + 0.18 })); break;
      case 'smoke': this.noise(0.8, P({ f: 1500, fTo: 300, v: 0.3 })); this.noise(0.05, P({ f: 900, v: 0.3 })); break;
      case 'gun': this.noise(0.08, P({ f: 5000, ft: 'highpass', v: 0.6 })); this.noise(0.8, P({ f: 900, fTo: 200, v: 0.9 })); this.tone(55, 0.6, P({ v: 0.4, slide: 0.4 })); this.duck(0.35, 0.15, 0.6); break;
      case 'boom': this.noise(1.3, P({ f: 900, fTo: 120, v: 1 })); this.tone(48, 0.9, P({ v: 0.5, slide: 0.4 })); this.noise(2.2, P({ f: 300, fTo: 80, v: 0.25, a: 0.2, t: T + 0.1 })); this.duck(0.55, 0.4, 1.2); break;
      /* --- rewards --- */
      case 'heal': [523, 659, 784, 1046].forEach((f, i) => this.pluck(f, T + i * 0.07, F, 0.16)); this.tone(2093, 0.6, { v: 0.015, a: 0.1, t: T + 0.2 }); break;
      case 'level': [392, 523, 659, 784, 1046].forEach((f, i) => this.pluck(f, T + i * 0.09, F, 0.22)); this.kane(523, T + 0.5, F, 0.06); this.strings(523, 1.2, T + 0.4, F, 0.03); this.duck(0.5, 1.2, 1.2); break;
      case 'item': this.pluck(1046, T, F, 0.2); this.pluck(1568, T + 0.08, F, 0.16); break;
      case 'pickup': this.tone(1700, 0.06, { type: 'triangle', v: 0.05 }); this.tone(2550, 0.05, { type: 'triangle', v: 0.03, t: T + 0.04 }); break;
      case 'coin': this.kane(1400 * r, T, F, 0.04, 0.4); break;
      case 'fanfare': [523, 659, 784, 1046, 784, 1046].forEach((f, i) => this.pluck(f, T + i * 0.12, F, 0.24)); this.shaku(1046, 0.8, T + 0.6, F, 0.08); this.kane(523, T + 0.6, F, 0.06); this.strings(523, 1.4, T + 0.55, F, 0.035); this.duck(0.7, 1.6, 1.4); break;
      case 'chime': [784, 988, 1175, 1568].forEach((f, i) => this.kane(f, T + i * 0.11, F, 0.05, 1.4)); this.duck(0.4, 0.8, 1); break;
      case 'bell': this.kane(196, T, F, 0.18, 4); break;
      case 'taiko': this.taiko(T, this.out(o), 1); break;
      case 'enc': this.taiko(T, F, 0.8); this.taiko(T + 0.14, F, 0.6); this.noise(0.4, { f: 2000, fTo: 6000, ft: 'bandpass', v: 0.08 }); break;
      case 'stinger': this.taiko(T, F, 0.7); this.pluck(Music.freq(TRACKS.battle, 7, 1), T, F, 0.18, 'shami'); this.pluck(Music.freq(TRACKS.battle, 8, 1), T + 0.08, F, 0.16, 'shami'); this.noise(0.35, { f: 1500, fTo: 6000, ft: 'bandpass', q: 1, v: 0.06 }); break;
      case 'resolve': this.kane(392, T, F, 0.035, 3); this.kane(587, T + 0.15, F, 0.025, 3); break;
      /* --- world --- */
      case 'door': this.noise(0.25, P({ f: 400, v: 0.2 })); this.tone(180, 0.2, P({ type: 'triangle', v: 0.06, slide: 0.7 })); break;
      case 'gate': this.noise(0.8, P({ f: 350, v: 0.35 })); this.tone(95, 0.8, P({ type: 'sawtooth', v: 0.05, lp: 500 })); break;
      case 'push': this.noise(0.35, P({ f: 280, v: 0.35 })); this.noise(0.3, P({ f: 1200, ft: 'bandpass', q: 3, v: 0.05 })); break;
      case 'break': this.noise(0.2, P({ f: 3000, ft: 'highpass', v: 0.32 })); this.tone(900 * r, 0.06, P({ type: 'triangle', v: 0.06, slide: 0.5 })); this.tone(1400 * r, 0.05, P({ type: 'triangle', v: 0.05, t: T + 0.05 })); break;
      case 'cut': this.noise(0.12, P({ f: 2600 * r, ft: 'bandpass', v: 0.22 })); break;
      case 'lantern': this.noise(0.5, P({ f: 700, v: 0.2 })); this.tone(330, 0.5, P({ type: 'triangle', v: 0.05, slide: 1.4 })); break;
      case 'wheel': this.pluck(659, T, F, 0.14); this.noise(0.06, { f: 2000, ft: 'bandpass', v: 0.05 }); break;
      case 'charge': this.tone(500, 0.3, { type: 'triangle', v: 0.05, slide: 2 }); break;
      case 'spin': this.noise(0.35, P({ f: 600, fTo: 3500, ft: 'bandpass', v: 0.35 })); break;
      case 'poison': this.tone(300, 0.25, { v: 0.07, slide: 0.5 }); break;
      case 'step': this.step('dirt', o); break;
      case 'thunder': {
        const x = this.lx + R.f(-500, 500), y = this.ly + R.f(-400, 200), A = this.amb;
        this.noise(0.25, { f: 2500, ft: 'highpass', v: 0.25, x, y, dest: A, ref: 30 });
        this.noise(3.2, { f: 320, fTo: 50, v: 0.7, a: 0.25, x, y, dest: A, ref: 30, t: T + 0.12 });
        this.noise(1.2, { f: 900, fTo: 200, v: 0.25, a: 0.05, x, y, dest: A, ref: 30, t: T + 0.05 });
        break;
      }
    }
  },
};

/* ----- adaptive music ----- */
const SCALES = { in: [0, 1, 5, 7, 8], yo: [0, 2, 5, 7, 9], min: [0, 3, 5, 7, 10], hira: [0, 2, 3, 7, 8] };
const FIGHT_TRACKS = { battle: 1, boss: 1 };
const Music = {
  cur: null, step: 0, next: 0, timer: null, intensity: 0, tension: 0, target: 0, tTarget: 0, layers: [], hiT: 0,
  play(n) {
    if (this.cur === n) return;
    this.cur = n; this.step = 0; this.next = 0;
    if (Snd.ac) this.buildLayers();
    if (!this.timer) this.timer = setInterval(() => this.tick(), 30);
  },
  stop() { this.cur = null; if (Snd.ac) this.fadeLayers(); },
  setIntensity(v) {
    if (v >= 1 && this.target < 1 && this.cur && !FIGHT_TRACKS[this.cur] && Snd.ac) { Snd.sfx('stinger'); Snd.duck(0.3, 0.2, 0.6); }
    if (v < 1 && this.target >= 1 && this.hiT > 3 && this.cur && !FIGHT_TRACKS[this.cur]) Snd.sfx('resolve');
    if (v >= 1 && this.target < 1) this.hiT = 0;
    this.target = v;
  },
  setTension(v) { this.tTarget = v; },
  fadeLayers() {
    for (const l of this.layers) { try { l.g.gain.cancelScheduledValues(Snd.ac.currentTime); l.g.gain.setTargetAtTime(0, Snd.ac.currentTime, 0.5); const g = l.g; setTimeout(() => g.disconnect(), 3000); } catch (e) {} }
    this.layers = [];
  },
  buildLayers() {
    this.fadeLayers();
    const T = TRACKS[this.cur]; if (!T) return;
    const voices = T.voices.slice();
    if (!FIGHT_TRACKS[this.cur] && T.voices.some(v => v.combat)) voices.push({ tension: true, vol: 0.9 });
    for (const v of voices) {
      const g = Snd.ac.createGain(); g.gain.value = 0; g.connect(Snd.mus);
      this.layers.push({ v, g, seq: v.seq ? v.seq.trim().split(/\s+/) : null, track: T });
    }
  },
  tick() {
    const ac = Snd.ac; if (!ac || !this.cur || !Snd.on || ac.state !== 'running') return;
    const T = TRACKS[this.cur]; if (!T) return;
    if (!this.layers.length || this.layers[0].track !== T) this.buildLayers();
    this.intensity += (this.target - this.intensity) * 0.04;
    this.tension += (Math.max(0, this.tTarget - this.intensity) - this.tension) * 0.03;
    if (this.target >= 1) this.hiT += 0.03;
    const I = this.intensity, Tn = this.tension;
    for (const l of this.layers) {
      const v = l.v, tg = v.combat ? I : v.tension ? Tn * (1 - I) : v.calm ? (1 - I) * (1 - Tn * 0.7) : 1;
      l.g.gain.setTargetAtTime(tg * (v.vol || 1), ac.currentTime, 0.35);
    }
    const sp = 60 / T.bpm / 2;
    if (this.next < ac.currentTime) this.next = ac.currentTime + 0.05;
    while (this.next < ac.currentTime + 0.25) { this.note(T, this.step, this.next, sp); this.step++; this.next += sp; }
  },
  freq(T, d, oct) { const sc = SCALES[T.scale], o = Math.floor(d / 5); return 440 * Math.pow(2, (T.root + sc[((d % 5) + 5) % 5] + 12 * o + 12 * (oct || 0) - 69) / 12); },
  note(T, i, t, sp) {
    const bar = Math.floor(i / 8), root = T.prog ? T.prog[bar % T.prog.length] : 0, inBar = i % 8;
    for (const L of this.layers) {
      const v = L.v, dest = L.g;
      if (v.tension) {
        if (this.tension < 0.03) continue;
        if (i % 16 === 0) { Snd.strings(this.freq(T, root, -2), sp * 16, t, dest, 0.03, true); Snd.strings(this.freq(T, root + 1, -1), sp * 16, t, dest, 0.012, true); }
        if (inBar === 0 || inBar === 3) Snd.tone(inBar ? 50 : 58, 0.22, { v: inBar ? 0.14 : 0.2, slide: 0.7, t, dest });
        if (inBar % 2 === 1 && Math.random() < 0.35) Snd.tone(this.freq(T, root + 10 + R.i(0, 4), 1), 0.4, { v: 0.008, a: 0.05, t, dest, vib: 0.01 });
        continue;
      }
      if ((v.combat && this.intensity < 0.02) || (v.calm && this.intensity > 0.98)) continue;
      if (v.arp) { const off = v.arp[inBar % v.arp.length]; if (off === null) continue; Snd.pluck(this.freq(T, root + off, v.oct), t, dest, 0.22, v.inst); continue; }
      if (v.bass) { if (inBar === 0 || (v.bass === 2 && inBar === 4)) Snd.pluck(this.freq(T, root, v.oct), t, dest, 0.3, 'koto'); continue; }
      if (v.drone) { if (i % (8 * v.drone) === 0) { const f = this.freq(T, root, v.oct); Snd.tone(f, sp * 8 * v.drone, { v: 0.05, a: 0.8, t, dest }); Snd.tone(f * 1.5, sp * 8 * v.drone, { v: 0.025, a: 0.8, t, dest }); } continue; }
      if (v.pad) { if (i % (8 * v.pad) === 0) for (const c of (v.chord || [0, 2, 4])) Snd.strings(this.freq(T, root + c, v.oct), sp * 8 * v.pad, t, dest, (v.pv || 0.022), v.dark); continue; }
      if (v.choir) { if (i % (8 * v.choir) === 0) for (const c of (v.chord || [0, 2])) Snd.choir(this.freq(T, root + c, v.oct), sp * 8 * v.choir, t, dest, (v.pv || 0.03)); continue; }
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
    { choir: 4, oct: 0, chord: [0, 2], pv: 0.022 },
    { inst: 'shaku', oct: 1, seq: '7 - - 6 5 - 4 - 5 - - - - - . . 7 - 8 - 9 - 8 - 7 - - - - - . . 9 - 8 7 6 - 5 - 4 - 5 - 3 - - - 2 - - - - - - - . . . . . . . .' } ] },
  sorrow: { bpm: 54, scale: 'in', root: 48, prog: [0, 0, 3, 2], voices: [
    { arp: [0, null, null, 2, null, null, 4, null], oct: 0, inst: 'koto', vol: 0.8 },
    { drone: 4, oct: -1 },
    { pad: 2, oct: -1, chord: [0, 2, 4], pv: 0.018, dark: true },
    { inst: 'shaku', oct: 1, seq: '5 - - - 4 - 3 - 4 - - - - - . . 3 - 4 - 5 - 7 - 5 - - - - - . . 4 - 3 - 2 - 1 - 2 - - - 0 - - - - - - - . . . . . . . .' },
    { inst: 'drum', seq: 'K . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .', vol: 0.5 } ] },
  field: { bpm: 88, scale: 'in', root: 52, prog: [0, 0, 3, 2, 0, 0, 4, 2], voices: [
    { arp: [0, 2, 4, 5, 4, 2, 0, 2], oct: 0, inst: 'koto', vol: 0.75 },
    { bass: 1, oct: -1 },
    { pad: 2, oct: -1, chord: [0, 4], pv: 0.012, calm: true },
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
    { pad: 2, oct: -1, chord: [0, 2, 4], pv: 0.012, calm: true },
    { inst: 'shaku', oct: 1, calm: true, seq: '4 - - - 3 - 2 - 3 - - - - - . . 2 - 3 - 4 - 5 - 4 - - - - - . . 5 - 4 - 3 - 2 - 0 - - - 2 - - - 1 - - - - - - - . . . . . . . .' },
    { inst: 'shami', oct: 1, combat: true, seq: '0 . 2 0 4 . 2 . 5 4 2 0 2 . 4 .' },
    { inst: 'drum', combat: true, seq: 'K . k k K . k . K k k . K . K k' } ] },
  dungeon: { bpm: 66, scale: 'hira', root: 45, prog: [0, 0, -1, 0, 3, 2, 1, 0], voices: [
    { arp: [0, null, null, 3, null, null, 1, null], oct: 0, inst: 'koto', vol: 0.8 },
    { drone: 2, oct: -1 },
    { pad: 4, oct: -1, chord: [0, 3], pv: 0.014, dark: true, calm: true },
    { inst: 'drum', calm: true, seq: 'K . . . . . . . k . . . . . . . . . . . . . . . k . . . . . . .', vol: 0.6 },
    { inst: 'shami', oct: 1, combat: true, seq: '0 0 1 0 3 . 2 1 0 . 0 1 -1 . 0 .' },
    { inst: 'drum', combat: true, seq: 'K . K k K . k k K . K k K c k k' } ] },
  battle: { bpm: 146, scale: 'in', root: 50, prog: [0, 0, 3, 2], voices: [
    { arp: [0, 0, 2, 0, 4, 0, 2, 0], oct: 0, inst: 'shami', vol: 0.8 },
    { bass: 2, oct: -1 },
    { pad: 2, oct: -1, chord: [0, 2], pv: 0.016, dark: true },
    { inst: 'shaku', oct: 1, seq: '7 - 5 - 4 3 4 5 7 - 5 - 4 - 3 - 2 3 4 - 3 2 0 - 2 - 1 - 0 - - -' },
    { inst: 'drum', seq: 'K . k . K K k . K . k . K k K k' } ] },
  boss: { bpm: 156, scale: 'hira', root: 47, prog: [0, 0, 1, 0, 3, 2, 1, -1], voices: [
    { arp: [0, 0, 1, 0, 3, 0, 2, 1], oct: 0, inst: 'shami', vol: 0.85 },
    { bass: 2, oct: -1 },
    { choir: 2, oct: -1, chord: [0, 2], pv: 0.03 },
    { pad: 2, oct: -2, chord: [0], pv: 0.03, dark: true },
    { inst: 'shaku', oct: 1, seq: '4 - - 3 2 - 3 - 4 - 7 - 5 - - - 7 - 5 4 3 - 4 - 5 - 4 3 2 - 1 -' },
    { inst: 'drum', seq: 'K . K k K . k k K . K k K c k k' } ] },
  reunion: { bpm: 58, scale: 'yo', root: 53, prog: [0, 0, 3, 3, 2, 2, 0, 0], voices: [
    { arp: [0, null, 4, null, 7, null, 4, null], oct: 0, inst: 'koto', vol: 0.7 },
    { drone: 2, oct: -1 },
    { pad: 2, oct: -1, chord: [0, 2, 4], pv: 0.02 },
    { inst: 'shaku', oct: 1, seq: '2 - - - 4 - 3 - 2 - 0 - 2 - - - 4 - - - 5 - 7 - 5 - 4 - 5 - - - 4 - - - 3 - 2 - 0 - - - -1 - 0 - - - - - - - - - - - . . . .' } ] },
  camp: { bpm: 52, scale: 'yo', root: 50, prog: [0, 3, 2, 0], voices: [
    { arp: [0, null, 2, null, 4, null, 2, null], oct: 0, inst: 'koto', vol: 0.6 },
    { pad: 1, oct: -1, chord: [0, 4], pv: 0.012 },
    { inst: 'shaku', oct: 1, seq: '4 - - - - - 3 - 2 - - - - - . . 0 - 2 - 3 - - - 2 - - - - - . .' } ] },
  ending: { bpm: 70, scale: 'yo', root: 55, prog: [0, 0, 3, 3, 2, 2, 4, 0], voices: [
    { arp: [0, 4, 7, 4, 9, 7, 4, 2], oct: 0, inst: 'koto', vol: 0.6 },
    { bass: 1, oct: -1 },
    { pad: 2, oct: -1, chord: [0, 2, 4], pv: 0.018 },
    { choir: 4, oct: 0, chord: [0, 4], pv: 0.016 },
    { inst: 'shaku', oct: 1, seq: '0 - 2 - 3 - 4 - 3 - - - 2 - 0 - 2 - 3 - 4 - 6 - 5 - - - - - . . 7 - 6 - 5 - 4 - 3 - 4 - 2 - - - 0 - 2 - 3 - 2 - 0 - - - - - - - . .' } ] },
};

/* ----- ambience: stereo beds, positioned emitters, creatures around the listener ----- */
const AMB_DEFS = {
  village: { wind: 0.05, fire: 1, crows: 1 }, forest: { wind: 0.06, birds: 1 }, town: { wind: 0.03, birds: 0.5, bell: 1, crowd: 0.012 },
  pass: { wind: 0.06, river: 0.03, birds: 0.3, rain: 1 }, grove: { wind: 0.025, insects: 1, chimes: 1 }, cave: { rumble: 0.07, drips: 1 },
  otogi: { wind: 0.09, birds: 0.4, crows: 0.25 }, fortress: { wind: 0.06, fire: 0.4, crows: 0.6 }, castle: { rumble: 0.05, fire: 0.3, wind: 0.02 }, spring: { wind: 0.025, birds: 1.3, river: 0.02 },
};
const Amb = {
  cur: null, beds: {}, emitters: [], bufs: {},
  start() { if (this.pending) { const p = this.pending; this.pending = null; this.set(p); } setInterval(() => this.tick(), 100); },
  set(name) {
    if (!Snd.ac) { this.pending = name; Snd.pendingEnv = name; return; }
    if (this.cur === name && this.mapRef === (typeof G !== 'undefined' ? G.map : null)) return;
    this.cur = name; this.mapRef = typeof G !== 'undefined' ? G.map : null;
    const D = AMB_DEFS[name] || {};
    Snd.setEnv(name);
    for (const k of ['wind', 'river', 'rumble', 'rain', 'crowd']) this.bed(k, k === 'rain' ? (D.rain && G.flags && !G.flags.noRain ? 0.05 : 0) : (D[k] || 0));
    this.buildEmitters();
  },
  /* looped buffers rendered once */
  buf(kind) {
    if (this.bufs[kind]) return this.bufs[kind];
    const ac = Snd.ac, sr = ac.sampleRate, n = Math.floor(sr * 4), b = ac.createBuffer(2, n, sr);
    for (let c = 0; c < 2; c++) {
      const d = b.getChannelData(c); let lp = 0, lp2 = 0;
      if (kind === 'fire') {
        for (let i = 0; i < n; i++) { lp += ((Math.random() * 2 - 1) - lp) * 0.03; d[i] = lp * 0.9; }
        for (let k = 0; k < 260; k++) { const at = Math.floor(Math.random() * (n - 900)), a = Math.random() ** 2 * 0.9, len = 60 + Math.random() * 500; for (let j = 0; j < len; j++) d[at + j] += (Math.random() * 2 - 1) * a * Math.exp(-j / (len * 0.25)); }
      } else if (kind === 'water') {
        for (let i = 0; i < n; i++) { const t = i / sr; lp += ((Math.random() * 2 - 1) - lp) * 0.06; lp2 += (lp - lp2) * 0.2; d[i] = lp2 * (0.6 + 0.4 * Math.sin(t * 2 * Math.PI * 0.5 + c) * Math.sin(t * 2 * Math.PI * 0.27)); }
        for (let k = 0; k < 40; k++) { const at = Math.floor(Math.random() * (n - 3000)), f = 500 + Math.random() * 900; for (let j = 0; j < 2400; j++) d[at + j] += Math.sin(j / sr * 2 * Math.PI * f * (1 + j / 2400)) * 0.12 * Math.exp(-j / 500); }
      } else { // fall: dense broadband roar
        for (let i = 0; i < n; i++) { lp += ((Math.random() * 2 - 1) - lp) * 0.35; d[i] = lp; }
      }
      const xf = 2000; for (let i = 0; i < xf; i++) { const a = i / xf; d[i] = d[i] * a + d[n - xf + i] * (1 - a); } // seamless loop
    }
    return (this.bufs[kind] = b);
  },
  buildEmitters() {
    const ac = Snd.ac, t = ac.currentTime;
    for (const e of this.emitters) { try { e.g.gain.setTargetAtTime(0, t, 0.3); const s = e.s; setTimeout(() => { try { s.stop(); } catch (_) {} }, 1500); } catch (_) {} }
    this.emitters = [];
    if (typeof G === 'undefined' || !G.map || !G.map.grid || G.mapId !== this.cur) return;
    const m = G.map, cells = {};
    for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) {
      const ch = m.grid[y][x], kind = ch === 'W' ? 'fall' : ch === '~' ? 'water' : ch === 't' || ch === 'x' ? 'fire' : null;
      if (!kind) continue;
      const cs = kind === 'fire' ? 5 : kind === 'fall' ? 4 : 7, key = kind + ':' + Math.floor(x / cs) + ',' + Math.floor(y / cs);
      const c = cells[key] || (cells[key] = { kind, n: 0, sx: 0, sy: 0 }); c.n++; c.sx += x; c.sy += y;
    }
    const lim = { fall: 3, water: 4, fire: 6 };
    const list = Object.values(cells).sort((a, b) => (b.kind === 'fall') - (a.kind === 'fall') || b.n - a.n);
    for (const c of list) {
      if (lim[c.kind]-- <= 0) continue;
      const x = (c.sx / c.n) * 16 + 8, y = (c.sy / c.n) * 16 + 8;
      const s = ac.createBufferSource(); s.buffer = this.buf(c.kind); s.loop = true; s.playbackRate.value = R.f(0.92, 1.08);
      const f = ac.createBiquadFilter(), g = ac.createGain(); g.gain.value = 0;
      let v, ref, roll;
      if (c.kind === 'fall') { f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 0.3; v = 0.22 + Math.min(0.2, c.n * 0.01); ref = 4; roll = 1.1; }
      else if (c.kind === 'water') { f.type = 'lowpass'; f.frequency.value = 1400; v = 0.06 + Math.min(0.08, c.n * 0.002); ref = 3; roll = 1.4; }
      else { f.type = 'highpass'; f.frequency.value = 350; v = 0.07 + Math.min(0.14, c.n * 0.02); ref = 2.5; roll = 1.6; }
      const p = Snd.pan(x, y, { cheap: true, ref, roll });
      s.connect(f); f.connect(g); g.connect(p); p.connect(Snd.amb);
      s.start(t, Math.random() * 3); g.gain.setTargetAtTime(v, t + 0.2, 0.6);
      this.emitters.push({ s, g, kind: c.kind, x, y });
    }
  },
  bed(k, vol) {
    const ac = Snd.ac;
    if (!this.beds[k]) {
      const g = ac.createGain(); g.gain.value = 0; g.connect(Snd.amb);
      for (const side of [-1, 1]) {
        const s = ac.createBufferSource(); s.buffer = Snd.nb; s.loop = true; s.playbackRate.value = side < 0 ? 1 : 0.97;
        const f = ac.createBiquadFilter();
        if (k === 'wind') { f.type = 'bandpass'; f.frequency.value = 480; f.Q.value = 0.8; const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = side < 0 ? 0.07 : 0.11; lg.gain.value = 280; l.connect(lg); lg.connect(f.frequency); l.start(); }
        else if (k === 'river') { f.type = 'bandpass'; f.frequency.value = 1100; f.Q.value = 0.4; }
        else if (k === 'rumble') { f.type = 'lowpass'; f.frequency.value = 110; }
        else if (k === 'crowd') { f.type = 'bandpass'; f.frequency.value = 650; f.Q.value = 2; const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 0.4 + side * 0.13; lg.gain.value = 180; l.connect(lg); lg.connect(f.frequency); l.start(); }
        else { f.type = 'highpass'; f.frequency.value = 1700; }
        let node = f;
        if (ac.createStereoPanner) { const pn = ac.createStereoPanner(); pn.pan.value = side * 0.75; f.connect(pn); node = pn; }
        s.connect(f); node.connect(g); s.start(0, side < 0 ? 0 : 0.9);
      }
      this.beds[k] = g;
    }
    this.beds[k].gain.setTargetAtTime(vol, ac.currentTime, 1.0);
  },
  /* the wind turning toward something */
  gust() { const ac = Snd.ac; if (!ac || !this.beds.wind || !Snd.on) return; const g = this.beds.wind.gain, v = (AMB_DEFS[this.cur] || {}).wind || .04, t = ac.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(v * 3.2 + .05, t, .5); g.setTargetAtTime(v, t + 2.4, 1.3); for (let i = 0; i < 9; i++) Snd.noise(.10, { f: R.f(2400, 4600), ft: 'highpass', v: R.f(.012, .035), a: .03, t: t + .25 + i * R.f(.12, .26), dest: Snd.amb }); },
  tick() {
    const ac = Snd.ac; if (!ac || !this.cur || !Snd.on || ac.state !== 'running') return;
    if (typeof G !== 'undefined' && G.mode === 'map' && G.map !== this.mapRef && G.mapId === this.cur) { this.mapRef = G.map; this.buildEmitters(); }
    const D0 = AMB_DEFS[this.cur] || {}, T = ac.currentTime, A = Snd.amb, rnd = Math.random; const part = typeof skyNow === 'function' && G.mode === 'map' ? skyNow(this.cur) : null, night = part === 'night';
    const D = !part || part === 'day' ? D0 : Object.assign({}, D0, night ? { birds: 0, crows: 0, crowd: 0, bell: 0, insects: .25, owl: 1 } : part === 'dusk' ? { birds: (D0.birds || 0) * .4, crows: (D0.crows || 0) + .5, bell: (D0.bell || 0) * 1.6 } : { birds: (D0.birds || 0) * 1.8, cock: this.cur === 'town' || this.cur === 'village' ? 1 : 0 });
    if (this.part !== part) { this.part = part; this.bed('crowd', D.crowd && !night ? D.crowd : 0); this.bed('wind', (D.wind || 0) * (night ? 1.25 : 1)); }
    const around = (rmin, rmax) => { const a = rnd() * Math.PI * 2, d = R.f(rmin, rmax); return { x: Snd.lx + Math.cos(a) * d, y: Snd.ly + Math.sin(a) * d * 0.8, dest: A, cheap: true, ref: 6 }; };
    if (D.birds && rnd() < 0.035 * D.birds) { const f = R.f(2200, 4200), n = R.i(2, 5), o = around(100, 320); for (let i = 0; i < n; i++) Snd.tone(f * R.f(0.9, 1.15), 0.07, Object.assign({}, o, { v: 0.03, slide: R.f(0.7, 1.4), t: T + i * 0.09 })); }
    if (D.crows && rnd() < 0.008 * D.crows) { const n = R.i(2, 3), o = around(150, 380); for (let i = 0; i < n; i++) Snd.voice(520, 420, 0.22, Object.assign({}, o, { t: T + i * 0.32, v: 0.06, formants: [[1100, 4], [1700, 5]] })); }
    if (D.owl && rnd() < 0.0035) { const o = around(180, 420); [[0, .16], [.34, .12], [.52, .55]].forEach(([d, l]) => Snd.tone(R.f(345, 360), l, Object.assign({}, o, { v: 0.045, a: .05, slide: .92, t: T + d }))); }
    if (D.cock && rnd() < 0.0022) { const o = around(200, 420); [[0, .13, 620, 700], [.17, .13, 700, 760], [.34, .22, 860, 900], [.6, .75, 960, 640]].forEach(([d, l, a, b]) => Snd.voice(a, b, l, Object.assign({}, o, { t: T + d, v: .055, formants: [[1300, 4], [2300, 5]] }))); }
    if (D.insects && rnd() < 0.3 * D.insects) Snd.tone(R.f(4000, 4800), 0.08, Object.assign(around(40, 260), { v: 0.008, t: T }));
    if (D.chimes && rnd() < 0.012) { const base = R.pick([1046, 1175, 1318, 1568]), o = around(60, 200); for (let i = 0; i < 3; i++) Snd.kane(base * R.pick([1, 1.25, 1.5]), T + i * R.f(0.15, 0.4), Snd.out(o), 0.014, 2); }
    if (D.drips && rnd() < 0.06) Snd.tone(R.f(700, 1500), 0.12, Object.assign(around(30, 240), { v: 0.06, slide: 1.6, t: T }));
    if (D.bell && rnd() < 0.002) Snd.kane(146, T, Snd.out(around(300, 500)), 0.06, 6);
    if (D.rain && !(G.flags && G.flags.noRain) && rnd() < 0.0025) { Snd.sfx('thunder'); if (typeof Flash !== 'undefined' && G.mode === 'map') Flash.go('#dfe8ff', 0.45); }
  },
};

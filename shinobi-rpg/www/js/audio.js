'use strict';
/* ===== Sound =====
   Everything heard is a recording: snd/sfx.bin holds the short sounds (several takes of each, mono), snd/*.bin the long ones
   (music stems and ambience loops, cut into pieces of about eight seconds that overlap by 40 ms and add up to the original).
   tools/snd builds both and writes snd/index.json; CREDITS.md names the people who made the recordings.
   · Snd   buses, room echo, ducking, single sounds placed in the world, footsteps
   · Strip one long sound, decoded and scheduled a few seconds ahead, so a two-minute piece costs as much memory as a short one
   · Music pieces that begin, end and leave the world alone for a while; drums and biwa that come when somebody has seen you
   · Amb   the air of a place, fire and water where they stand on the map, and single voices around the listener
   Levels: a sword on a sword is the reference (0 dB, -18 LUFS); every number below is in dB against it or against the stored level. */
const dB = x => Math.pow(10, x / 20);

/* echo of a place: seconds to fade by 60 dB (all, treble), delay before it, first reflections, share for near and for far sounds */
const ROOMS_ = {
  none: { rt: .3, hf: .2, wet: 0, far: 0 },
  village: { rt: .7, hf: .45, pre: .018, n: 9, sp: .11, wet: .10, far: .22 }, forest: { rt: .9, hf: .35, pre: .012, n: 26, sp: .24, wet: .12, far: .34 },
  town: { rt: .6, hf: .4, pre: .014, n: 10, sp: .09, wet: .11, far: .24 }, pass: { rt: 1.9, hf: .8, pre: .05, n: 7, sp: .42, wet: .14, far: .40 },
  otogi: { rt: 1.7, hf: .8, pre: .06, n: 6, sp: .45, wet: .11, far: .36 }, grove: { rt: 1.2, hf: .5, pre: .02, n: 24, sp: .3, wet: .14, far: .36 },
  cave: { rt: 2.9, hf: 1.1, pre: .02, n: 14, sp: .16, wet: .34, far: .60 }, fortress: { rt: 1.0, hf: .6, pre: .022, n: 9, sp: .14, wet: .16, far: .34 },
  castle: { rt: 1.5, hf: .7, pre: .014, n: 14, sp: .10, wet: .22, far: .42 }, spring: { rt: .6, hf: .35, pre: .02, n: 14, sp: .2, wet: .07, far: .24 },
  room: { rt: .34, hf: .2, pre: .003, n: 14, sp: .03, wet: .12, far: .2 },
};
/* what each sound may do: u = belongs to the interface (no place, no echo), p = importance (1 never dropped), j = play each take a little higher or lower (share) */
const KIND = {};
for (const n of 'cursor ok cancel buzz menuOpen menuClose page tab wheel equip equipCloth equipArmor equipCharm item pickup coin buy cantbuy train pointadd save inspect ask brush level fanfare chime stinger resolve heartbeat starDraw heal biwa biwa2'.split(' ')) KIND[n] = { u: 1, p: 1, j: .01 };
for (const n of 'parry peril hurt deathblow boom gun die gate door slide thunder bell'.split(' ')) KIND[n] = { p: 1, j: .02 };
for (const n of 'swing swingHeavy slash clash block hit hitArmor crit snap thud throw starHit roll spin break breakWood cut effort effortF'.split(' ')) KIND[n] = { p: 2, j: .045 };
Object.assign(KIND.swing, { max: 3 }); KIND.brush.j = .06; KIND.brush.p = 3; KIND.brush.max = 1; KIND.snap.max = 2; KIND.coin.j = .03;
const FAR = { gun: 900, boom: 900, bell: 1100, whistle: 700, gate: 700, thunder: 9999, bark: 500, stinger: 9999, dogfar: 9999 };   // how far it carries, px
const CARRY = { gun: 90, boom: 110, bell: 120, whistle: 90, gate: 80, bark: 60 };                                                     // full level up to here, px (else 40)

const Snd = {
  ac: null, on: true, lx: 240, ly: 135, hx: 240, hy: 135, voices: [], bufs: new Map(), last: {}, prev: {}, hbT: 0, q: 2, files: new Map(), idx: null, bank: null,
  vol: (() => { const d = { master: .8, music: .8, sfx: .8 }; try { return Object.assign(d, JSON.parse(localStorage.getItem('kagenuma_audio') || '{}')); } catch (e) { return d; } })(),

  /* ----- files ----- */
  load() {
    if (this.loading) return this.loading; const get = (f, k) => fetch('snd/' + f).then(r => { if (!r.ok) throw new Error(f + ' ' + r.status); return r[k](); });
    return this.loading = Promise.all([get('index.json', 'json'), get('sfx.bin', 'arrayBuffer')]).then(([i, b]) => { this.idx = i; this.bank = b; if (this.ac) this.warm(); }).catch(e => { console.warn('sound files', e); this.loading = null; });
  },
  /* the long files stay in memory, encoded, while something may need them again */
  file(key) {
    const m = this.idx.long[key]; let f = this.files.get(m.f); if (!f) { f = { t: 0, p: fetch('snd/' + m.f).then(r => r.arrayBuffer()).catch(() => null) }; this.files.set(m.f, f); if (this.files.size > 18) { let o = null; for (const [k, v] of this.files) if (k !== m.f && (!o || v.t < o[1])) o = [k, v.t]; this.files.delete(o[0]); } }
    f.t = performance.now(); return f.p;
  },
  decode(ab, ch, sr) { const c = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(ch || 1, 1, sr || 48000); return new Promise((ok, no) => { const p = c.decodeAudioData(ab, ok, no); if (p && p.catch) p.catch(no); }); },
  buf(n, i) {
    const k = n + i, h = this.bufs.get(k); if (h) { h.t = performance.now(); return h; }
    const s = this.idx.sfx[n], v = s.v[i], e = { b: null, t: performance.now(), n: v[3] }; this.bufs.set(k, e);
    e.p = this.decode(this.bank.slice(v[0], v[0] + v[1]), 1, s.s ? s.s * 1000 : 48000).then(b => { e.b = b; return b; }, () => { this.bufs.delete(k); return null; });
    if (this.bufs.size > 420) this.sweep(); return e;
  },
  sweep() { const now = performance.now(), L = [...this.bufs].filter(([, e]) => e.b && now - e.t > 90000).sort((a, b) => a[1].t - b[1].t); for (const [k] of L.slice(0, 140)) this.bufs.delete(k); },
  /* what a fight or a finger must not wait for is decoded beforehand, a few at a time */
  async warm() {
    if (this.warming || !this.idx) return; this.warming = 1; const L = 'cursor ok cancel buzz page brush menuOpen menuClose tab wheel swing swingHeavy hit hitArmor clash parry block peril alert huh grunt hurt effort roll throw thud crit slash die deathblow whistle stinger resolve bark growl slide door coin item pickup break breakWood cut starHit gun gunMatch smoke boom'.split(' ');
    for (const s of ['dirt', 'leaves', 'grass', 'stone', 'wood', 'tatami']) L.push(s + 'S', s + 'H');
    for (const n of L) { const s = this.idx.sfx[n]; if (s) await Promise.all(s.v.map((_, i) => this.buf(n, i).p)); }
    this.warmed = 1;
  },
  ready(names) { if (this.idx) for (const n of names) if (this.idx.sfx[n]) this.idx.sfx[n].v.forEach((_, i) => this.buf(n, i)); },

  /* ----- the desk ----- */
  unlock() {
    if (!this.ac) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext, ac = this.ac = new AC({ latencyHint: 'interactive' }), G_ = (v, to) => { const g = ac.createGain(); g.gain.value = v; if (to) g.connect(to); return g; };
        this.outN = G_(.877, ac.destination);                                   // takes back what the limiter adds by itself
        const lim = ac.createDynamicsCompressor(); lim.threshold.value = -2; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = .002; lim.release.value = .12; lim.connect(this.outN);
        this.master = G_(0, lim);
        this.ui = G_(1, this.master); this.sfxB = G_(1, this.master); this.sfxF = G_(1, this.sfxB);                    // near and far effects
        this.ambD = G_(1, this.master); this.ambS = G_(1, this.ambD); this.amb = G_(1, this.ambS);                       // beds and voices of the place: hits duck D, talk and menus lower S
        this.musD = G_(1, this.master); this.musS = G_(1, this.musD); this.musLP = ac.createBiquadFilter(); this.musLP.type = 'lowpass'; this.musLP.frequency.value = 20000; this.musLP.Q.value = .4; this.musLP.connect(this.musS); this.mus = G_(1, this.musLP);
        this.revIn = G_(1); this.revs = [0, 1].map(() => { const c = ac.createConvolver(), g = G_(0, this.master); c.connect(g); return { c, g, on: 0 }; }); this.slot = 0;
        this.sendN = G_(0, this.revIn); this.sendF = G_(0, this.revIn); this.sfxB.connect(this.sendN); this.sfxF.connect(this.sendF); this.ambF = G_(1, this.amb); this.ambF.connect(this.sendF);
        this.applyVol(0); if (this.env_) { const e = this.env_; this.env_ = null; this.setEnv(e); }
        if (this.idx) this.warm(); Amb.start(); Music.start();
      } catch (e) { console.warn('audio init failed', e); this.ac = null; }
    }
    if (this.ac && this.ac.state === 'suspended') this.ac.resume();
  },
  setVol(k, v) { this.vol[k] = v; try { localStorage.setItem('kagenuma_audio', JSON.stringify(this.vol)); } catch (e) {} if (k === 'master') this.on = v > 0; this.applyVol(); },
  applyVol(tc = .05) {
    if (!this.master) return; const t = this.ac.currentTime, V = this.vol, c = v => Math.pow(v / .8, 1.7), s = (g, v) => tc ? g.gain.setTargetAtTime(v, t, tc) : g.gain.setValueAtTime(v, t);
    s(this.master, this.on ? c(V.master) : 0); s(this.mus, c(V.music)); for (const b of [this.sfxB, this.amb, this.ui]) s(b, c(V.sfx));
  },
  setOn(v) { this.on = v; if (v && this.vol.master <= 0) this.vol.master = .8; this.applyVol(); },

  /* ----- echo ----- */
  makeIR(e) {
    const ac = this.ac, sr = ac.sampleRate, pre = Math.floor(sr * (e.pre || .005)), n = Math.floor(sr * e.rt * 1.05), b = ac.createBuffer(2, n + pre, sr); let seed = 77; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647 * 2 - 1;
    for (let c = 0; c < 2; c++) {
      const d = b.getChannelData(c), ka = Math.exp(-6.9 / (e.rt * sr)), kh = Math.exp(-6.9 / (e.hf * sr)); let lp = 0, ea = 1, eh = 1, hp = 0; const a = 1 - Math.exp(-2 * Math.PI * 1500 / sr), up = .012 * sr;
      for (let i = 0; i < n; i++) { const w = rnd(); lp += (w - lp) * a; const v = lp * 1.9 * ea + (w - lp) * .5 * eh; hp += (v - hp) * .012; d[pre + i] = (v - hp) * Math.min(1, i / up); ea *= ka; eh *= kh; }
      for (let k = 0; k < (e.n || 0); k++) { const t = Math.pow((k + .5 + .4 * rnd()) / e.n, 1.3) * e.sp, i0 = Math.floor((e.pre || .005) * .6 * sr + t * sr), g = 7 * Math.exp(-3.2 * t / e.sp) * (.6 + .4 * Math.abs(rnd())) * (rnd() > 0 ? 1 : -1) * (k % 2 === c ? 1 : .45); for (let j = 0; j < 40 && i0 + j < d.length; j++) d[i0 + j] += g * Math.exp(-j / (6 + 10 * t / e.sp)); }
    }
    return b;
  },
  setEnv(n) {
    if (!ROOMS_[n]) n = 'none'; if (!this.ac) { this.env_ = n; return; } if (this.env_ === n) return; this.env_ = n; const e = ROOMS_[n], t = this.ac.currentTime;
    const off = this.q === 0 && n !== 'cave' || !e.wet, old = this.revs[this.slot], nw = this.revs[this.slot ^= 1];
    old.g.gain.setTargetAtTime(0, t, .35); const o = old; setTimeout(() => { if (this.revs[this.slot] !== o) { try { this.revIn.disconnect(o.c); } catch (e) {} } }, 2600);    // a second echo costs only while one gives way to the other
    if (!off) { nw.c.buffer = this.makeIR(e); try { this.revIn.disconnect(nw.c); } catch (_) {} this.revIn.connect(nw.c); nw.g.gain.setTargetAtTime(1, t, .3); }
    this.sendN.gain.setTargetAtTime(off ? 0 : e.wet * 1.6, t, .3); this.sendF.gain.setTargetAtTime(off ? 0 : e.far * 1.6, t, .3);
  },

  /* ----- who gives way to whom ----- */
  duck(m = -6, a = -6, hold = .2, rel = .35) { if (!this.ac) return; const t = this.ac.currentTime; for (const [g, v] of [[this.musD.gain, m], [this.ambD.gain, a]]) { g.cancelScheduledValues(t); g.setTargetAtTime(dB(v), t, .012); g.setTargetAtTime(1, t + hold, rel / 2.5); } },
  state(m, a, lp, at) { const k = m + '/' + a + '/' + lp; if (k === this.st) return; this.st = k; const t = this.ac.currentTime; this.musS.gain.setTargetAtTime(dB(m), t, at); this.ambS.gain.setTargetAtTime(dB(a), t, at); this.musLP.frequency.setTargetAtTime(lp, t, at); },
  update(dt) {
    if (!this.ac || this.ac.state !== 'running') return; const map = typeof G !== 'undefined' && G.mode === 'map' && G.cam;
    if (map) { this.lx = G.cam.x + VW / 2; this.ly = G.cam.y + VH / 2; const f = !G.busy && Math.hypot(G.pl.x - this.lx, G.pl.y - this.ly) < 260; this.hx = f ? G.pl.x : this.lx; this.hy = f ? G.pl.y : this.ly; } else { this.lx = this.hx = VW / 2; this.ly = this.hy = VH / 2; }
    if (typeof R3 !== 'undefined' && R3.ok) this.q = R3.q;
    const top = UI.stack, menu = map && typeof PauseScreen !== 'undefined' && top.some(w => w instanceof PauseScreen && !w.closing), talk = map && !G.inFight && top.some(w => w instanceof Dialog), room = map && G.map && G.map.room, low = map && P.hp > 0 && P.hp < maxHP() * .25;
    this.state(menu ? -8 : talk ? -5 : 0, menu ? -8 : talk ? -3 : 0, menu ? 900 : low || room && !Amb.song ? 2600 : 20000, menu ? .1 : talk ? .2 : .4);
    if (low && !menu && !G.busy) { this.hbT -= dt; if (this.hbT <= 0) { this.hbT = .95; this.sfx('heartbeat', { v: .8 }); } } else this.hbT = .3;
  },

  /* ----- one sound ----- */
  take(n) { const s = this.idx.sfx[n], c = s.v.length; if (c < 2) return 0; const p = this.prev[n] || (this.prev[n] = []); let i; do i = Math.floor(Math.random() * c); while (p.includes(i)); p.push(i); if (p.length > Math.min(3, c - 1)) p.shift(); return i; },
  /* o: x,y place in the world · v share of the level · r pitch · t delay in seconds · far: already distant, keep its level · bus */
  sfx(n, o = {}) {
    if (!this.ac || !this.idx || !this.on || this.ac.state !== 'running') return null;
    if (n === 'step') return this.step(typeof surfaceAt === 'function' ? surfaceAt(G.pl.x, G.pl.y) : 'dirt', { x: o.x || G.pl.x, y: o.y || G.pl.y, v: .07 });
    const s = this.idx.sfx[n]; if (!s) { if (!this.miss) this.miss = new Set(); if (!this.miss.has(n)) { this.miss.add(n); console.warn('no sound: ' + n); } return null; }
    const K = KIND[n] || { p: 3, j: .03 }, now = this.ac.currentTime, u = K.u || o.x == null && !o.pan; if (!o.t && now - (this.last[n] || -9) < (K.u ? .03 : .022)) return null; if (!o.t) this.last[n] = now;
    let g = o.v == null ? 1 : o.v, pan = o.pan || 0, lp = 0, far = !!o.far;
    if (o.x != null) { const d = Math.hypot(o.x - this.hx, (o.y - this.hy) * 1.15), max = FAR[n] || 300, ref = CARRY[n] || 40; if (d > max && !far) return null; pan = Math.max(-.75, Math.min(.75, (o.x - this.lx) / (VW * .5) * .7)); if (!far) { if (d > ref) g *= ref / d * Math.min(1, (max - d) / (max * .25)); if (d > 90) { lp = Math.max(1800, 17000 * Math.pow(90 / d, 1.5)); far = d > 130; } } }
    if (g < .004) return null; if (!this.room(n, K, g)) return null;
    const i = o.i != null ? o.i % s.v.length : this.take(n), e = this.buf(n, i), at = now + (o.t || 0), V = { n, p: K.p, g, s: null, end: at + e.n + .05 }; this.voices.push(V);
    const go = b => {
      if (!b || V.dead) { V.end = 0; return; } const ac = this.ac, t = Math.max(at, ac.currentTime); if (t - at > .16 && !o.late) { V.end = 0; return; }   // too late to belong to what is seen
      const src = ac.createBufferSource(), gn = ac.createGain(); src.buffer = b; src.playbackRate.value = (o.r || 1) * (1 + (Math.random() * 2 - 1) * K.j); gn.gain.value = g * dB(s.v[i][2]) * 1.4142; let nd = src;
      if (lp || o.lp) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = .3; f.frequency.value = o.lp || lp; nd.connect(f); nd = f; }
      nd.connect(gn); nd = gn; const p = ac.createStereoPanner(); p.pan.value = pan; nd.connect(p); p.connect(o.bus || (K.u && u ? this.ui : far ? this.sfxF : this.sfxB)); if (o.skip) { gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(g * dB(s.v[i][2]) * 1.4142, t + .004); } src.start(t, o.skip || 0); V.s = src; V.gn = gn; V.end = t + b.duration / src.playbackRate.value; src.onended = () => { V.end = 0; p.disconnect(); };
    };
    if (e.b) go(e.b); else e.p.then(go);
    if (n === 'parry' || n === 'deathblow') this.duck(-6, -6, .28, .4); else if (n === 'peril') this.duck(-4, -4, .3, .4); else if ((n === 'boom' || n === 'gun') && g > .3) this.duck(-8, -8, .12, .8); else if (n === 'level' || n === 'fanfare') this.duck(-9, -4, 2.2, 1.6);
    return V;
  },
  stop(V, t = .05) { if (!V || V.dead) return; V.dead = 1; if (V.s) { const n = this.ac.currentTime; V.gn.gain.setTargetAtTime(0, n, t / 3); V.s.stop(n + t); } V.end = 0; },
  /* is there room for one more voice? the quietest and least important one leaves first */
  room(n, K, g) {
    const now = this.ac.currentTime; this.voices = this.voices.filter(v => v.end > now); const L = this.voices, same = L.filter(v => v.n === n), max = K.max || (K.p < 3 ? 4 : 3);
    if (same.length >= max) { const q = same.reduce((a, b) => a.end < b.end ? a : b); this.stop(q, .04); }
    const cap = this.q > 1 ? 24 : this.q > 0 ? 16 : 12; if (L.length < cap) return true; const w = L.reduce((a, b) => b.p > a.p || b.p === a.p && b.g < a.g ? b : a); if (w.p < K.p || w.p === K.p && w.g > g) return false; this.stop(w, .03); return true;
  },
  /* feet: what they step on decides the sound, how they go decides how hard */
  step(surface, o = {}) {
    if (!this.ac || !this.idx) return; const m = typeof G !== 'undefined' ? G.map : null, id = m && typeof G !== 'undefined' ? G.mapId : '', wet = m && m.weather === 'rain' && !G.flags.noRain; let s = surface || 'dirt';
    if (s === 'grass' && (id === 'forest' || id === 'pass' || id === 'otogi' || id === 'grove') && Math.random() < .55) s = 'leaves'; if (wet && s === 'dirt') s = 'mud'; if (!this.idx.sfx[s + 'S']) s = 'dirt';
    const v = o.v || .07, soft = v < .03 || o.paw, g = o.paw ? .32 : v < .03 ? 1 : v < .05 ? .45 : v < .1 ? .71 : 1; this.sfx(s + (soft ? 'S' : 'H'), { x: o.x, y: o.y, v: g, r: o.paw ? 1.3 : 1 });
  },
};

/* ===== one long sound, a few seconds ahead of the ear ===== */
class Strip {
  constructor(key, dest) { this.key = key; this.m = Snd.idx.long[key]; this.g = Snd.ac.createGain(); this.g.gain.value = 0; this.g.connect(dest); this.lv = 0; this.live = []; this.T = 0; this.i = -1; this.n = 0; this.quiet = .001; }
  /* the place `pos` (seconds) of the recording is heard at time `at` */
  start(at, pos = 0) { this.T = at - pos; this.i = -1; this.run = 1; if (!this.ab) Snd.file(this.key).then(b => { this.ab = b; this.pump(); }); return this; }
  level(v, tc = .5) { if (Math.abs(v - this.lv) < .0005) return; this.lv = v; this.g.gain.setTargetAtTime(v, Snd.ac.currentTime, tc); if (v > 0) this.quiet = 0; else this.quiet = Snd.ac.currentTime + tc * 5; }
  pos() { return Snd.ac.currentTime - this.T; }
  over() { return !this.m.loop && this.pos() > this.m.d; }
  pump() {
    if (!this.run || !this.ab) return; const ac = Snd.ac, now = ac.currentTime, m = this.m, h = Snd.idx.xf / 2;
    if (this.quiet && now > this.quiet) { this.i = -1; return; }                     // nobody hears it: keep counting, do no work
    if (this.i < 0) { const p = Math.max(0, now - this.T); this.n = m.loop ? Math.floor(p / m.d) : 0; const q = p - this.n * m.d; if (!m.loop && q >= m.d) return; this.i = Math.max(0, m.c.findIndex(c => c[2] + c[3] > q)); }
    for (let k = 0; k < 4; k++) {
      if (this.i >= m.c.length) { if (!m.loop) return; this.i = 0; this.n++; } const c = m.c[this.i], at = this.T + this.n * m.d + c[2] - h; if (at > now + 3.2) return; this.i++;
      if (!c[1] || at + c[3] + 2 * h < now + .03) continue;
      Snd.decode(this.ab.slice(c[0], c[0] + c[1]), m.ch).then(b => { if (!this.run) return; const t0 = ac.currentTime + .005, late = Math.max(0, t0 - at); if (late > b.duration - .03) return; const s = ac.createBufferSource(), L = this.live; s.buffer = b; s.connect(this.g); s.start(at + late, late); L.push(s); s.onended = () => { const j = L.indexOf(s); if (j >= 0) L.splice(j, 1); s.disconnect(); }; }, () => 0);
    }
  }
  end(tc = .5) { if (!this.run) return; const t = Snd.ac.currentTime; this.level(0, tc); this.run = 0; const L = this.live.slice(), g = this.g; for (const s of L) try { s.stop(t + tc * 5); } catch (e) {} setTimeout(() => g.disconnect(), tc * 5000 + 300); }
}

/* ===== the score =====
   a: the piece · b: suspicion (or the biwa of a fight) · c: they have seen you · e: evening · f s g: flute, Sota's broken tune, Gensai's one note · k: when the enemy stops holding back */
const SCORE = {
  title: { a: 'title.a', now: 1 }, sorrow: { a: 'sorrow.a', c: 'falls.c' }, field: { a: 'field.a', b: 'field.b', c: 'field.c' }, town: { a: 'town.a', e: 'town.e', c: 'town.c' }, falls: { a: 'falls.a', c: 'falls.c' },
  dungeon: { b: 'dungeon.b', c: 'dungeon.c' }, battle: { fight: ['battle.a', 'battle.b', 'battle.f'] }, boss: { fight: ['boss.a', 'boss.f', 'boss.s', 'boss.g', 'boss.k'] },
  reunion: { a: 'reunion.a', now: 1 }, camp: { a: 'camp.a', now: 1 }, ending: { a: 'ending.a', now: 1, c: 'field.c' }, quiet: { c: 'field.c' }, koto: { a: 'koto.a' },
};
const FIGHT_TRACKS = { battle: 1, boss: 1 };
const Music = {
  cur: null, S: {}, gone: [], target: 0, tens: 0, tTarget: 0, hiT: 0, lowT: 0, next: 0, one: null, heard: {},
  start() { if (!this.timer) this.timer = setInterval(() => this.tick(), 120); },
  play(n) {
    if (this.cur === n) return; const was = this.cur; this.cur = n; if (!Snd.ac || !Snd.idx) { this.fresh = 1; return; } this.enter(n, was);
  },
  enter(n, was) {
    const now = Snd.ac.currentTime, C = SCORE[n]; this.fresh = 0; if (!C) return; const fightOver = FIGHT_TRACKS[was] && !C.fight, won = fightOver && typeof P !== 'undefined' && P.hp > 0;
    this.drop(FIGHT_TRACKS[was] ? .5 : C.fight ? .35 : 1.1); this.target = 0; this.tens = 0; if (this.one) { this.one.end(.4); this.one = null; } const free = this.heard[n] ? now - this.heard[n] : 1e9;
    if (C.fight) { const t = now + .3; for (const k of C.fight) this.strip(k).start(t); this.T0 = t; this.k = 0; this.S[C.fight[0]].level(this.fg = n === 'battle' ? .82 : .78, .01); return; }
    if (won) {   // the fight is over: one phrase, then the wind
      const k = was === 'boss' && n === 'reunion' ? 's_whole.a' : was === 'boss' ? 's_wholeB.a' : 's_victory.a'; this.one = new Strip(k, Snd.mus).start(now + .9); this.one.level(1, .02); this.next = now + (n === 'reunion' ? 17 : 40 + Math.random() * 25); return;
    }
    this.next = C.now ? now + (n === 'title' ? .4 : .8) : free < 150 ? now + 35 + Math.random() * 30 : now + 2.5 + Math.random() * 2;
  },
  strip(k) { return this.S[k] || (this.S[k] = new Strip(k, Snd.mus)); },
  drop(tc) { for (const k in this.S) this.S[k].end(tc); this.S = {}; },
  stop() { this.cur = null; if (Snd.ac) { this.drop(.6); if (this.one) { this.one.end(.6); this.one = null; } } },
  setIntensity(v) {
    if (v === this.target) return; const live = this.cur && !FIGHT_TRACKS[this.cur] && Snd.ac && Snd.idx && !(typeof G !== 'undefined' && G.inFight);
    if (v >= 1) { this.hiT = 0; if (live) { Snd.sfx('stinger'); Snd.duck(-7, -5, .25, .6); } } else if (live && this.hiT > 3) { Snd.sfx('resolve', { t: .5 }); this.next = Math.max(this.next, Snd.ac.currentTime + 30 + Math.random() * 25); }
    this.target = v;
  },
  setTension(v) { this.tTarget = v; },
  /* which calm piece fits the hour; null means: only the place itself */
  calm(C) { const part = typeof skyNow === 'function' && typeof G !== 'undefined' && G.mode === 'map' && G.mapId ? skyNow(G.mapId) : null; return C.e && (part === 'night' || part === 'dusk') ? C.e : C.a; },
  tick() {
    const ac = Snd.ac; if (!ac || !Snd.idx || ac.state !== 'running') return; const now = ac.currentTime; if (this.fresh && this.cur) this.enter(this.cur, null);
    if (this.one) { this.one.pump(); if (this.one.over()) { this.one.end(.1); this.one = null; } }
    const C = SCORE[this.cur]; if (!C) return; const S = this.S;
    if (C.fight) {
      const L = S[C.fight[0]], bar = Math.max(0, (now - this.T0) / L.m.bar);
      if (this.cur === 'battle') { S['battle.b'].level(this.fg, .02); S['battle.f'].level(Math.floor(bar / 32) % 2 ? this.fg : 0, .25); }
      else {
        const bb = G.bossBar, id = bb && bb.id, solo = id === 'sota' ? 'boss.s' : id === 'gensai' ? 'boss.g' : 'boss.f', K = S['boss.k'];
        if (bb && bb.enraged && !this.k) { this.k = 1; const d = L.m.bar, t = this.T0 + Math.ceil((now + .3 - this.T0) / d) * d; K.start(t); K.quiet = 0; this.kAt = t; }
        if (!bb) this.k = 0; const k = this.k && now > this.kAt - .1;
        L.level(k ? 0 : this.fg, .08); K.level(k ? this.fg : 0, .02); for (const s of ['boss.f', 'boss.s', 'boss.g']) S[s].level(!k && s === solo && (s !== 'boss.f' || bar > 4) ? this.fg : 0, .15);
      }
    } else {
      const hot = this.target >= 1; if (hot) this.hiT += .12;
      if (C.c) { let s = S[C.c]; if (hot && !s) { s = this.strip(C.c).start(now + .3); s.level(1, .05); } else if (s) { s.level(hot ? 1 : 0, hot ? .15 : .9); if (!hot && s.quiet && now > s.quiet) { s.end(.1); delete S[C.c]; } } }
      if (C.b) { const w = hot ? 0 : this.tTarget; if (w > .25) this.lowT = now + 4; const on = !hot && now < this.lowT, s = S[C.b]; if (on && !s) this.strip(C.b).start(now + .15).level(1, .8); else if (s) { s.level(on ? Math.min(1, .55 + .6 * this.tTarget) : 0, hot ? .2 : 1.4); if (!on && s.quiet && now > s.quiet || s.over()) { s.end(.1); delete S[C.b]; } } }
      const k = this.calm(C); if (k) {
        for (const o of [C.a, C.e]) if (o && o !== k && S[o]) { S[o].end(2); delete S[o]; this.next = now + 8; }
        const s = S[k]; if (s && (hot || s.over())) { const ended = s.over(); s.end(hot ? .35 : .1); delete S[k]; this.next = Math.max(this.next, now + (ended ? s.m.rest * (.8 + Math.random() * .5) : 30)); }
        else if (!s && !hot && now > this.next && !this.one && (!Amb.room || C.now)) { this.strip(k).start(now + .1).level(1, .02); this.heard[this.cur] = now; }
        else if (s) s.level((now < this.lowT ? .5 : 1) * (Amb.room && !C.now ? .4 : 1), .6);
      }
    }
    for (const k in S) S[k].pump();
  },
};

/* ===== the air of a place =====
   beds: [recording, dB, low-pass, only at (d day, n night)] · water: what the ~ tiles sound like, dB · shots: name: [share, dB, only at] */
const PLACES = {
  title: { beds: [['wind', -17], ['cedar', -20]], shots: { crow: [.3, -8], owl: [.4, -6] }, slow: 2.4 },
  village: { beds: [['wind', -12], ['cave', -20]], water: ['brook', -16], shots: { crow: [1, -3, 'd'], creak: [1.3, -4], shutter: [.7, -5], dogfar: [.4, -3], rocks: [.35, -9], rooster: [.25, -4, 'm'], owl: [.8, -3, 'n'] }, slow: 1.4 },
  forest: { beds: [['cedar', -13], ['leaves', -18]], water: ['brook', -13], shots: { birds: [2.2, 0, 'd'], crow: [.25, -5, 'd'], creak: [.3, -8], owl: [1, 0, 'n'], cricket: [.9, -5, 'n'] }, night: [['night', -17]] },
  town: { beds: [['crowd', -14, 0, 'd'], ['cedar', -20]], water: ['brook', -14], shots: { hen: [1.2, 0, 'd'], birds: [.5, -4, 'd'], horse: [.4, -3, 'd'], dogfar: [.5, 0], bell: [.22, -13], shutter: [.5, -4], cough: [.4, -9], rooster: [.5, 0, 'm'], clappers: [.7, -2, 'n'], chuckle: [.3, -12, 'n'], cricket: [.6, -6, 'n'] }, night: [['night', -20]] },
  pass: { beds: [['cedar', -20]], rain: [['rain', -13]], water: ['river', -13], shots: { birds: [.7, -4, 'd'], rocks: [.4, -4], drip: [1.2, -2], crow: [.2, -6, 'd'] }, slow: 1.3 },
  otogi: { beds: [['wind', -10], ['cedar', -20]], water: ['brook', -14], shots: { crow: [.7, -4, 'd'], rocks: [.8, -4], creak: [.5, -5], owl: [.4, -4, 'n'] }, slow: 1.4 },
  grove: { beds: [['cedar', -17]], water: ['brook', -15], shots: { drip: [.8, -4], birds: [.35, -6, 'd'], cricket: [1, -3], suzu: [.18, -16], owl: [.3, -6, 'n'] }, slow: 2 },
  cave: { beds: [['cave', -10]], water: ['brook', -12], fallsAt: 1, shots: { drip: [4, 2], rocks: [.4, -4] } },
  fortress: { beds: [['wind', -13], ['crowd', -27, 500]], shots: { armour: [.8, -5], cough: [.6, -7], horse: [.4, -5], creak: [.6, -5], owl: [.4, -5], shutter: [.3, -7] } },
  castle: { beds: [['cave', -12], ['wind', -17, 1400]], shots: { creak: [1.6, -4], crow: [.35, -11], upstairs: [.35, -5], shutter: [.25, -9] }, slow: 1.6 },
  spring: { beds: [['spring', -11], ['cedar', -20]], water: ['brook', -12], shots: { uguisu: [2, 0], birds: [1, -3], hen: [.4, -4], chop: [.2, -10] } },
  /* rooms: what is in them; the street or the valley stays audible through the wall */
  r_inn: { beds: [['crowd', -20, 900], ['hearth', -15]], shots: { cup: [2, -2], pour: [.7, -2], upstairs: [.8, 0], chuckle: [.6, -7], cough: [.4, -8], creak: [.5, -6] }, song: ['town.e', -9, 1100, 'n'] },
  r_shop: { beds: [['hearth', -24]], shots: { straw: [1, -2], page: [.7, -9], cup: [.4, -5], creak: [.5, -8] } },
  r_tea: { beds: [['kettle', -17], ['hearth', -22]], shots: { cup: [2, 0], pour: [1.2, 0], straw: [.4, -6], birds: [.4, -14, 'd'] } },
  r_smith: { beds: [['fire', -13, 5000]], shots: { bellows: [5, 1], quench: [.35, -6], rocks: [.4, -8] }, fast: 1 },
  r_mag: { beds: [['cave', -21]], shots: { page: [1.2, -7], creak: [.6, -7], armour: [.4, -11], cough: [.3, -11] }, song: ['koto.a', 2, 1500], slow: 1.4 },
  r_home: { beds: [['hearth', -14]], shots: { straw: [.8, -3], giggle: [.4, -9, 'd'], cough: [.5, -8], creak: [.6, -6], pestle: [.6, -2] } },
  r_drug: { beds: [['cave', -22]], shots: { creak: [1, -5], straw: [.3, -8] }, slow: 2 },
  r_mask: { beds: [['hearth', -20]], shots: { grindstone: [1, -7], creak: [.8, -5], straw: [.5, -5] }, slow: 1.3 },
  r_store: { beds: [['wind', -16, 1500]], shots: { creak: [1.2, -3], straw: [1.2, -3], shutter: [.4, -7] } },
};
const Amb = {
  cur: null, B: {}, E: {}, em: [], hist: {}, lastN: -9, nextN: 4, calmT: 0, song: null,
  start() { if (!this.timer) this.timer = setInterval(() => this.tick(), 100); },
  set(id) { this.want = id; if (Snd.ac && Snd.idx) this.enter(id); else Snd.setEnv(ROOMS_[id] ? id : 'room'); },
  place() { const m = typeof G !== 'undefined' && G.mode === 'map' ? G.map : null; return { m, room: m && m.room, out: m && m.room ? m.of : this.cur }; },
  enter(id) {
    this.cur = id; this.want = null; const m = typeof G !== 'undefined' ? G.map : null, room = m && m.room && G.mapId === id; Snd.setEnv(room ? 'room' : ROOMS_[id] ? id : 'none'); this.ref = m; this.room = room; this.collect(); this.nextN = Snd.ac.currentTime + 2 + Math.random() * 3; this.hist = {}; this.fresh = Snd.ac.currentTime;
    Snd.ready(Object.keys((PLACES[id] || {}).shots || {})); if (m && !room) for (const k of ['battle.a', 'battle.b', (SCORE[m.music] || {}).c]) if (k) Snd.file(k);
  },
  part() { return typeof skyNow === 'function' && typeof G !== 'undefined' && G.mode === 'map' && G.mapId ? skyNow(G.mapId) : null; },
  /* the levels every loop should have now: { recording: [dB, low-pass] } */
  wish() {
    const id = this.cur, out = this.room ? G.map.of : id, W = {}, part = this.part(), night = part === 'night', dark = this.dark = night || part === 'dusk', add = (n, d, lp) => { const w = W[n]; if (!w || w[0] < d) W[n] = [d, lp || 0]; }, ok = w => !w || w === 'd' && !night || w === 'n' && night;
    const om = MAPS[out], wet = om && om.weather === 'rain' && !(G.flags && G.flags.noRain); this.wet = wet;
    const lay = (D, off, lp) => { if (!D) return; for (const [n, d, l, w] of D.beds) if (ok(w)) add(n, d + off + (n === 'crowd' && part === 'dawn' ? -8 : 0) + (n === 'wind' && night ? 1.5 : 0), Math.min(l || 2e4, lp || 2e4)); if (night) for (const [n, d] of D.night || []) add(n, d + off, lp); if (wet) for (const [n, d] of D.rain || []) add(n, d + off, lp); };
    if (this.room) { lay(PLACES[out], -11, 700); if (wet) add('rainroof', -14); } lay(PLACES[id], 0, 0); return W;
  },
  /* fire and water stand somewhere: gather their tiles into a few groups */
  collect() {
    this.em = []; const m = this.ref; if (!m || !m.grid || typeof G === 'undefined' || this.room) return; const cells = {}, D = PLACES[this.cur] || {};
    for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) { const ch = m.grid[y][x], k = ch === 'W' ? 'fall' : ch === '~' ? 'water' : ch === 't' || ch === 'x' ? 'fire' : null; if (!k || k === 'water' && !D.water) continue; const cs = k === 'fire' ? 3 : 4, q = cells[k + (x / cs | 0) + ',' + (y / cs | 0)] || (cells[k + (x / cs | 0) + ',' + (y / cs | 0)] = { k, n: 0, x: 0, y: 0 }); q.n++; q.x += x; q.y += y; }
    for (const q of Object.values(cells)) this.em.push({ k: q.k, x: q.x / q.n * 16 + 8, y: q.y / q.n * 16 + 8, w: Math.min(1, .5 + q.n / 10) });
    if (D.fallsAt && m.exits) { const e = m.exits.find(e => e.to === 'pass') || m.exits[0]; if (e) this.em.push({ k: 'dull', x: (e.x + (e.w || 1) / 2) * 16, y: e.y * 16, w: 1 }); }
  },
  /* everything of one kind is one recording: its level and side are the sum over the places it comes from */
  sources() {
    const O = {}, A = { fire: [26, 260, -11], fall: [70, 900, -4], water: [34, 330, 0], dull: [120, 2200, -10] }, D = PLACES[this.cur] || {};
    for (const e of this.em) { const [ref, max, lv] = A[e.k], d = Math.hypot(e.x - Snd.hx, e.y - Snd.hy); if (d > max) continue; const g = (d < ref ? 1 : ref / d) * Math.min(1, (max - d) / (max * .3)) * e.w, o = O[e.k] || (O[e.k] = { p: 0, x: 0, d: 1e9, lv }); o.p += g * g; o.x += g * g * Math.max(-1, Math.min(1, (e.x - Snd.lx) / (VW * .6))); o.d = Math.min(o.d, d); }
    const L = {}, put = (n, k, off, lp) => { const o = O[k]; if (o) L[n] = [Math.min(1.25, Math.sqrt(o.p)) * dB(o.lv + off), .8 * o.x / o.p, lp]; };
    put('fire', 'fire', 0, 9000); if (O.fall) { const d = O.fall.d; put('fall', 'fall', 0, Math.max(500, 16000 * Math.pow(60 / Math.max(60, d), 1.15))); put('rumble', 'fall', -3, 400); } if (O.water) put(D.water[0], 'water', D.water[1], 7000 * Math.min(1, 80 / Math.max(40, O.water.d)) + 900);
    if (O.dull) { put('fall', 'dull', -2, 430); put('rumble', 'dull', 0, 300); } return L;
  },
  bed(n, pre) { const T = pre ? this.E : this.B; if (T[n]) return T[n]; const ac = Snd.ac, f = ac.createBiquadFilter(), p = ac.createStereoPanner(); f.type = 'lowpass'; f.Q.value = .3; f.frequency.value = 20000; f.connect(p); p.connect(Snd.amb); const s = new Strip('bed.' + n, f); s.start(ac.currentTime, Math.random() * s.m.d * .9); return T[n] = { s, f, p, lp: 20000, pan: 0 }; },
  drive(T, W, tc) {
    const t = Snd.ac.currentTime;
    for (const n in T) if (!W[n]) { const b = T[n]; b.s.level(0, tc); if (b.s.quiet && t > b.s.quiet + 1) { b.s.end(.1); b.f.disconnect(); setTimeout(() => b.p.disconnect(), 900); delete T[n]; } }
    for (const n in W) { if (W[n][0] < .0015 && !T[n]) continue; const b = this.bed(n, T === this.E), [g, pan, lp] = W[n]; b.s.level(g, tc); const l = lp || 20000; if (Math.abs(l - b.lp) > b.lp * .04) { b.lp = l; b.f.frequency.setTargetAtTime(l, t, tc); } if (Math.abs(pan - b.pan) > .02) { b.pan = pan; b.p.pan.setTargetAtTime(pan, t, tc); } b.s.pump(); }
  },
  /* the wind turning toward something */
  gust() { if (!Snd.ac || !Snd.idx || !Snd.on) return; this.gustT = Snd.ac.currentTime; const w = this.room ? 700 : 0; Snd.sfx('gust', { pan: -.3, v: w ? .35 : 1, lp: w, bus: Snd.ambF, late: 1 }); if (this.cur === 'village' || this.cur === 'fortress') Snd.sfx('creak', { t: .9, pan: .4, v: .7, bus: Snd.ambF }); },
  tick() {
    const ac = Snd.ac; if (!ac || !Snd.idx || ac.state !== 'running') return; if (this.want) this.enter(this.want); if (!this.cur) return; const now = ac.currentTime;
    if (typeof G !== 'undefined' && G.mode === 'map' && G.map !== this.ref && G.mapId === this.cur) { this.ref = G.map; this.room = G.map.room; this.collect(); }
    const W = this.wish(), D = PLACES[this.cur] || {}, first = now - this.fresh < 1.5, L = {}, gu = this.gustT ? Math.max(0, 1 - Math.abs(now - this.gustT - 1.3) / 1.5) : 0; let i = 0;
    for (const n in W) { const slow = 2 * Math.sin(now / (23 + 7 * i) + i * 2) * (this.room ? .4 : 1), up = n === 'wind' || n === 'cedar' || n === 'leaves' ? 7 * gu : 0; L[n] = [dB(W[n][0] + slow + up), 0, W[n][1]]; i++; }
    this.drive(this.B, L, first ? .4 : 1.2); this.drive(this.E, this.room ? {} : this.sources(), first || this.cur === 'cave' ? .5 : .12); this.sing(D, now);
    if (typeof G !== 'undefined' && G.mode === 'map' && !(typeof PauseScreen !== 'undefined' && UI.stack.some(w => w instanceof PauseScreen))) this.voices(D, now);
  },
  /* somebody plays in the house itself: then the score is silent */
  sing(D, now) {
    const s = D.song, want = s && !(s[3] === 'n' && !this.dark) && (s[0] !== 'koto.a' || !(G.ents || []).some(e => !e.dead)); Music.next = want ? Math.max(Music.next, now + 20) : Music.next;
    if (want && !this.song) { const f = ac_(s[2] || 2000); this.song = new Strip(s[0], f).start(now + 1.5); this.song.level(dB(s[1]), .3); this.song.f = f; this.song.id = this.cur; const k = Music.calm(SCORE[Music.cur] || {}); if (k && Music.S[k]) { Music.S[k].end(.8); delete Music.S[k]; } }
    if (this.song) { if (!want || this.song.id !== this.cur) { this.song.end(.5); this.song = null; } else { this.song.pump(); if (this.song.pos() > this.song.m.d + 25) { this.song.end(.1); this.song = null; } } }
  },
  /* single voices: never two at once, never the same one twice in a minute and a half, and some minutes with none */
  voices(D, now) {
    if (now < this.nextN) return; const sp = (D.slow || 1) * (D.fast ? .45 : 1), fight = G.inFight || Music.target >= 1; this.nextN = now + (2.4 + Math.random() * 7.5) * sp * (fight ? 2 : 1); if (!D.shots) return;
    if (now > this.calmT + 300) this.calmT = now - Math.random() * 60; if (now - this.calmT > 230 && !D.fast && Math.random() < .85) return;
    const part = this.part(), night = part === 'night', rep = { drip: 2.5, bellows: 3, cricket: 14, birds: 16, creak: 30, cup: 12, uguisu: 22, hen: 30 };
    const L = Object.entries(D.shots).filter(([n, [, , w]]) => (!w || w === 'd' && !night || w === 'n' && night || w === 'm' && (part === 'dawn' || !part && Math.random() < .1)) && now - (this.hist[n] || -999) > (rep[n] || 80)); if (!L.length) return;
    let r = Math.random() * L.reduce((s, [, a]) => s + a[0], 0); const [n, [, d]] = L.find(([, a]) => (r -= a[0]) <= 0) || L[0]; this.hist[n] = now; if (n === 'chop') { for (let k = 0; k < 3; k++) Snd.sfx('wood', { t: k * 1.5, pan: .5, v: dB(d), lp: 1800, bus: Snd.ambF, late: 1 }); return; }
    const at = R.f(-.75, .75), V = Snd.sfx(n, { pan: at || .1, v: dB(d) * R.f(.55, 1), far: 1, lp: this.room ? 0 : R.f(3200, 9000), bus: Snd.ambF, late: 1 });
    if (n === 'crow' && Math.random() < .6) Snd.sfx('crow', { t: R.f(1.1, 1.7), pan: at, v: dB(d) * .5, lp: 3500, bus: Snd.ambF, late: 1 }); if (n === 'hammer' && V) V.p = 3;
    if (this.wet && !this.room && this.cur === 'pass' && Math.random() < .12) this.flash();
  },
  /* lightning first; the sound needs its time */
  flash() { if (typeof Flash !== 'undefined') Flash.go('#dfe8ff', .45); Snd.sfx('thunder', { t: R.f(.9, 2.6), v: R.f(.5, 1), pan: R.f(-.5, .5), bus: Snd.ambF, late: 1 }); },
};
function ac_(lp) { const f = Snd.ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; f.Q.value = .3; f.connect(Snd.mus); return f; }
Snd.load();

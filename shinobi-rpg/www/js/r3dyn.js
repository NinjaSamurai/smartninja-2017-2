'use strict';
/* ===== HD-2D renderer, part 3: per-frame scene — sprites as lit 3D billboards with real
   shadows, GPU particles (weather, fire, smoke, blood, sparks), dynamic lights, overlay ===== */
(() => {
  const S = R3; if (!S.T) return;
  const T = S.T, COS = S.COS;
  const LC = {};
  const lc = h => LC[h] || (LC[h] = (() => { const c = new T.Color(); try { c.setStyle(h, T.SRGBColorSpace); } catch (e) { c.set('#ffffff'); } return [c.r, c.g, c.b]; })());

  /* ---------- billboards ---------- */
  let geoBB = null, placeholder = null;
  const BB = {
    lit: [], fx: [], li: 0, fi: 0, sil: null,
    init() {
      geoBB = new T.PlaneGeometry(1, 1); geoBB.translate(0.5, 0.5, 0);
      const n = geoBB.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, 1, 0.3);
      placeholder = S.tex(mkCanvas(2, 2));
    },
    begin() { this.li = 0; this.fi = 0; },
    // lit, shadow-casting sprite standing on the ground at map (x, y); image top-left at screen (x-ax, y-ay)
    sprite(img, x, y, ax, ay, o = {}) {
      let m = this.lit[this.li++];
      if (!m) {
        m = new T.Mesh(geoBB, new T.MeshLambertMaterial({ map: placeholder, emissiveMap: placeholder, alphaTest: 0.5, side: T.DoubleSide }));
        m.customDepthMaterial = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, map: placeholder, alphaTest: 0.5, side: T.DoubleSide });
        m.castShadow = true; m.receiveShadow = false; m.frustumCulled = false; S.root.add(m); this.lit.push(m);
      }
      const t = S.tex(img), sc = o.scale || 1, w = img.width * sc, hh = img.height * sc, mat = m.material;
      mat.map = t; mat.emissiveMap = t; m.customDepthMaterial.map = t;
      const zo = o.zoff || 0;
      if (o.flip) { m.position.set(x - ax + w, ay - hh, y + zo); m.scale.set(-w, hh, hh); } else { m.position.set(x - ax, ay - hh, y + zo); m.scale.set(w, hh, hh); }
      if (o.emis) { const c = lc(o.emis); mat.emissive.setRGB(c[0], c[1], c[2]).multiplyScalar(o.emisK || 1); } else mat.emissive.setRGB(0, 0, 0);
      const a = o.alpha == null ? 1 : o.alpha;
      mat.opacity = a; mat.transparent = a < 0.999;
      m.castShadow = o.shadow !== false;
      m.visible = true;
      return m;
    },
    // unlit effect sprite centred at screen-equivalent (x, y) lifted toward the camera
    fxs(img, x, y, o = {}) {
      let m = this.fx[this.fi++];
      if (!m) {
        m = new T.Mesh(geoBB, new T.MeshBasicMaterial({ map: placeholder, transparent: true, depthWrite: false, side: T.DoubleSide }));
        m.frustumCulled = false; m.renderOrder = 5; S.root.add(m); this.fx.push(m);
      }
      const t = S.tex(img), sc = o.scale || 1, w = img.width * sc, hh = img.height * sc, mat = m.material;
      mat.map = t; mat.opacity = o.alpha == null ? 1 : o.alpha;
      mat.blending = o.add ? T.AdditiveBlending : T.NormalBlending;
      const k = o.bright || 1; mat.color.setRGB(k, k, k);
      if (o.tint) { const c = lc(o.tint); mat.color.setRGB(c[0] * k, c[1] * k, c[2] * k); }
      const lift = o.lift == null ? 12 : o.lift;
      // centre of the image appears at screen (x, y): plane at z = y + lift, centre height = lift
      const cx = x - (o.ax == null ? w / 2 : o.ax), top = lift + (o.ay == null ? hh / 2 : o.ay);
      if (o.flip) { m.position.set(cx + w, top - hh, y + lift); m.scale.set(-w, hh, 1); } else { m.position.set(cx, top - hh, y + lift); m.scale.set(w, hh, 1); }
      m.visible = true;
      return m;
    },
    end() {
      for (let i = this.li; i < this.lit.length; i++) this.lit[i].visible = false;
      for (let i = this.fi; i < this.fx.length; i++) this.fx[i].visible = false;
    },
  };

  /* ---------- instanced quad batches ---------- */
  class QB {
    constructor(max, additive, horiz, order) {
      const g = new T.InstancedBufferGeometry(), base = new T.PlaneGeometry(1, 1);
      g.index = base.index; g.setAttribute('position', base.attributes.position);
      this.pos = new Float32Array(max * 3); this.size = new Float32Array(max * 2); this.col = new Float32Array(max * 4); this.misc = new Float32Array(max * 2);
      this.attrs = [['iPos', this.pos, 3], ['iSize', this.size, 2], ['iCol', this.col, 4], ['iMisc', this.misc, 2]].map(([n, a, k]) => { const at = new T.InstancedBufferAttribute(a, k); at.setUsage(T.DynamicDrawUsage); g.setAttribute(n, at); return at; });
      g.instanceCount = 0;
      this.g = g; this.max = max; this.n = 0;
      this.mesh = new T.Mesh(g, S.quadMaterial(additive, horiz)); this.mesh.frustumCulled = false; this.mesh.renderOrder = order || 3;
      S.root.add(this.mesh);
    }
    begin() { this.n = 0; }
    add(x, h, z, w, hh, c, a, rot = 0, shape = 1) {
      if (this.n >= this.max || a <= 0.003) return;
      const i = this.n++;
      this.pos[i * 3] = x; this.pos[i * 3 + 1] = h; this.pos[i * 3 + 2] = z;
      this.size[i * 2] = w; this.size[i * 2 + 1] = hh;
      this.col[i * 4] = c[0]; this.col[i * 4 + 1] = c[1]; this.col[i * 4 + 2] = c[2]; this.col[i * 4 + 3] = a;
      this.misc[i * 2] = rot; this.misc[i * 2 + 1] = shape;
    }
    end() { this.g.instanceCount = this.n; for (const a of this.attrs) { a.needsUpdate = true; a.clearUpdateRanges && a.clearUpdateRanges(); a.addUpdateRange && a.addUpdateRange(0, this.n * a.itemSize); } }
  }
  let QN, QA, QG, QGA; // normal, additive, ground (normal), ground additive

  /* ---------- 3D particle simulation (weather, fire, smoke, foam) ---------- */
  const PS = {
    list: [],
    reset() { this.list.length = 0; },
    add(p) { if (this.list.length < 1600) this.list.push(p); },
    update(dt) {
      for (const p of this.list) {
        p.t += dt; p.x += p.vx * dt; p.h += p.vh * dt; p.z += p.vz * dt;
        if (p.g) p.vh -= p.g * dt;
        if (p.drag) { const k = Math.exp(-p.drag * dt); p.vx *= k; p.vz *= k; p.vh *= k; }
        if (p.flut) { p.x += Math.sin(p.t * p.flut + p.ph) * 0.35; p.rot += dt * 3; }
        if (p.h <= 0 && p.vh < 0 && !p.landed) {
          if (p.kind === 'rain') { p.t = p.life; splash(p.x, p.z); }
          else if (p.kind === 'leaf') { p.landed = true; p.h = 0.4; p.vh = p.vx = p.vz = 0; p.flut = 0; p.life = p.t + R.f(3, 6); }
          else if (p.kind === 'blood') { p.t = p.life; }
          else { p.h = 0; p.vh = 0; }
        }
      }
      this.list = this.list.filter(p => p.t < p.life);
    },
    draw() {
      for (const p of this.list) {
        const k = p.t / p.life, fade = Math.min(1, p.t / (p.fin || 0.15), (p.life - p.t) / (p.fout || 0.3));
        switch (p.kind) {
          case 'rain': QN.add(p.x, p.h, p.z, 0.55, 9, RAIN, 0.38, 0.12, 0); break;
          case 'leaf': QN.add(p.x, p.h, p.z, 2.2, 1.3, p.c, 0.95 * fade, p.rot, 0); break;
          case 'ember': QA.add(p.x, p.h, p.z, 1.1, 1.1, EMBER, 1.0 * fade * (0.6 + 0.4 * Math.sin(p.t * 20 + p.ph)), 0, 3); break;
          case 'fly': { const a = (0.5 + 0.5 * Math.sin(p.t * 3 + p.ph)) * fade; QA.add(p.x, p.h, p.z, 6, 6, FLY_G, 0.35 * a, 0, 1); QA.add(p.x, p.h, p.z + 0.1, 1.4, 1.4, FLY, a, 0, 3); break; }
          case 'dust': QN.add(p.x, p.h, p.z, 1, 1, DUST, 0.4 * fade, 0, 3); break;
          case 'mist': QN.add(p.x, p.h, p.z, p.s, p.s * 0.55, MIST, p.a * fade, 0, 1); break;
          case 'flame': { const c = k < 0.3 ? FL0 : k < 0.6 ? FL1 : FL2, s = p.s * (1 - k * 0.6); QA.add(p.x, p.h, p.z, s, s * 1.3, c, (1 - k) * 0.9, 0, 1); break; }
          case 'smoke': QN.add(p.x, p.h, p.z, p.s * (1 + k * 1.5), p.s * (1 + k * 1.5), p.c || SMOKE, p.a * fade * (1 - k), p.rot, 1); break;
          case 'puff': QN.add(p.x, p.h, p.z, p.s * (1 + k), p.s * (1 + k), p.c, p.a * (1 - k), 0, 1); break;
          case 'spark': QA.add(p.x, p.h, p.z, 0.9, 0.9, p.c || SPARK, (1 - k) * 1.2, 0, 3); break;
          case 'ring': QG.add(p.x, 0.5, p.z, 1 + k * 7, 1 + k * 7, RING, 0.55 * (1 - k), 0, 2); break;
        }
      }
    },
  };
  const RAIN = lc('#c4d6ee'), EMBER = [1.6, 0.55, 0.12], FLY = [1.4, 1.8, 0.5], FLY_G = [0.7, 1.0, 0.3], DUST = lc('#d8c8a8'), MIST = lc('#e6ecf0');
  const FL0 = [2.4, 2.0, 1.1], FL1 = [2.0, 0.9, 0.2], FL2 = [1.0, 0.25, 0.05], SMOKE = lc('#5a5550'), SPARK = [2, 1.7, 1.0], RING = lc('#d0e2f4');
  function splash(x, z) {
    if (Math.random() < 0.5) PS.add({ kind: 'ring', x, h: 0, z, vx: 0, vh: 0, vz: 0, t: 0, life: 0.28 });
    if (Math.random() < 0.25) for (let i = 0; i < 2; i++) PS.add({ kind: 'spark', c: RAIN, x, h: 0.5, z, vx: R.f(-12, 12), vh: R.f(15, 30), vz: R.f(-6, 6), g: 160, t: 0, life: 0.25 });
  }
  S.particles = PS;

  function weather(dt) {
    const kind = Parts.kind, q = S.QUAL[S.q].parts, fx = S.fx2, fy = S.fy2;
    const xr = () => fx + R.f(-VW / 2 - 40, VW / 2 + 40), zr = (a = 0, b = 0) => fy + R.f(-VH / 2 - 30 + a, VH / 2 + 30 + b);
    const spawn = (rate, fn) => { let n = rate * q * dt; while (n > 0) { if (Math.random() < n) fn(); n -= 1; } };
    switch (kind) {
      case 'rain': spawn(520, () => { const h = R.f(50, 150); PS.add({ kind: 'rain', x: xr() + 20, h, z: zr(0, h), vx: -26, vh: -380, vz: 22, t: 0, life: 2 }); }); break;
      case 'leaves': spawn(9, () => PS.add({ kind: 'leaf', c: lc(R.pick(['#b8401c', '#d07020', '#a02a18', '#c89030', '#7a8a2a'])), x: xr() - 40, h: R.f(60, 130), z: zr(0, 100), vx: R.f(8, 22), vh: R.f(-16, -9), vz: R.f(-2, 6), flut: R.f(2, 4), ph: R.f(0, 6), rot: R.f(0, 6), t: 0, life: 40, fin: 0.6 })); break;
      case 'petals': spawn(14, () => PS.add({ kind: 'leaf', c: lc(R.pick(['#f4c8d4', '#e8a8bc', '#fff0f4', '#f0b4c8'])), x: xr() - 40, h: R.f(60, 130), z: zr(0, 100), vx: R.f(10, 26), vh: R.f(-13, -7), vz: R.f(-2, 6), flut: R.f(2.5, 4.5), ph: R.f(0, 6), rot: R.f(0, 6), t: 0, life: 40, fin: 0.6 })); break;
      case 'embers': spawn(24, () => PS.add({ kind: 'ember', x: xr(), h: R.f(0, 30), z: zr(0, 30), vx: R.f(-6, 10), vh: R.f(14, 34), vz: R.f(-4, 4), flut: 2, ph: R.f(0, 6), rot: 0, t: 0, life: R.f(2.5, 6), fin: 0.4, fout: 1 })); break;
      case 'fireflies': spawn(3, () => PS.add({ kind: 'fly', x: xr(), h: R.f(4, 28), z: zr(), vx: R.f(-5, 5), vh: R.f(-2, 2), vz: R.f(-5, 5), flut: 1.2, ph: R.f(0, 6), rot: 0, t: 0, life: R.f(4, 8), fin: 1, fout: 1.5 })); break;
      case 'dust': spawn(10, () => PS.add({ kind: 'dust', x: xr(), h: R.f(2, 50), z: zr(0, 40), vx: R.f(-3, 3), vh: R.f(-1.5, 1.5), vz: R.f(-3, 3), t: 0, life: R.f(4, 9), fin: 1.5, fout: 1.5 })); break;
      case 'mist': spawn(1.6, () => PS.add({ kind: 'mist', x: fx - VW / 2 - 80, h: R.f(2, 14), z: zr(), s: R.f(80, 150), a: R.f(0.05, 0.1), vx: R.f(6, 12), vh: 0, vz: R.f(-1, 1), t: 0, life: 70, fin: 6, fout: 6 })); break;
    }
  }
  function emitters(dt) {
    const W = S.world(), q = S.QUAL[S.q].parts;
    for (const e of W.emit) {
      if (Math.abs(e.x - S.fx2) > VW / 2 + 60 || Math.abs(e.y - S.fy2) > VH / 2 + 80) continue;
      const spawn = (rate, fn) => { let n = rate * q * dt; while (n > 0) { if (Math.random() < n) fn(); n -= 1; } };
      if (e.kind === 'fire') {
        spawn(30, () => PS.add({ kind: 'flame', x: e.x + R.f(-2, 2), h: e.h, z: e.y + R.f(-1, 1), s: R.f(3.5, 5.5), vx: R.f(-3, 3), vh: R.f(16, 30), vz: 0, t: 0, life: R.f(0.35, 0.65) }));
        spawn(3, () => PS.add({ kind: 'ember', x: e.x, h: e.h + 3, z: e.y, vx: R.f(-6, 6), vh: R.f(20, 40), vz: R.f(-3, 3), flut: 3, ph: R.f(0, 6), t: 0, life: R.f(0.8, 1.6), fin: 0.05, fout: 0.5 }));
        spawn(1.5, () => PS.add({ kind: 'smoke', x: e.x, h: e.h + 8, z: e.y, s: R.f(4, 7), a: 0.18, vx: R.f(-2, 4), vh: R.f(8, 14), vz: 0, rot: R.f(0, 6), t: 0, life: R.f(2, 3.5), fin: 0.5 }));
      } else if (e.kind === 'ruin') {
        spawn(9, () => PS.add({ kind: 'flame', x: e.x + R.f(-6, 6), h: e.h, z: e.y + R.f(-4, 4), s: R.f(3, 6), vx: R.f(-2, 2), vh: R.f(10, 22), vz: 0, t: 0, life: R.f(0.4, 0.8) }));
        spawn(2.2, () => PS.add({ kind: 'smoke', x: e.x + R.f(-6, 6), h: e.h + 6, z: e.y, s: R.f(8, 14), a: 0.16, vx: R.f(2, 8), vh: R.f(6, 12), vz: 0, rot: R.f(0, 6), t: 0, life: R.f(3, 5), fin: 0.8 }));
        spawn(4, () => PS.add({ kind: 'ember', x: e.x + R.f(-6, 6), h: e.h + 2, z: e.y, vx: R.f(-6, 10), vh: R.f(18, 40), vz: R.f(-3, 3), flut: 3, ph: R.f(0, 6), t: 0, life: R.f(1.2, 2.6), fin: 0.05, fout: 0.8 }));
      } else if (e.kind === 'foam') {
        spawn(10, () => PS.add({ kind: 'smoke', c: lc('#e8f2fa'), x: e.x + R.f(-8, 8), h: R.f(0, 4), z: e.y + R.f(0, 6), s: R.f(5, 9), a: 0.3, vx: R.f(-4, 4), vh: R.f(4, 10), vz: R.f(2, 6), rot: R.f(0, 6), t: 0, life: R.f(1, 2), fin: 0.2 }));
      }
    }
    // halos around light fixtures
    for (const L of W.lights) {
      if (L.lantern && !(G.map.lit && G.map.lit[L.lantern])) continue;
      if (Math.abs(L.x - S.fx2) > VW / 2 + 40 || Math.abs(L.y - S.fy2) > VH / 2 + 60) continue;
      const fl = L.flick ? 0.85 + 0.15 * Math.sin(S.time * 11 + L.x) : 1, c = L.flick ? [1.2, 0.55, 0.18] : [1.1, 0.75, 0.4];
      QA.add(L.x, L.h, L.y + 1, 26 * fl, 26 * fl, c, 0.22 + G.map.dark * 0.2, 0, 1);
    }
  }

  /* ---------- lights ---------- */
  const LIGHT_SCALE = 240;
  function updateLights() {
    const m = G.map, W = S.world(), Lp = S.plights, dark = m.dark || 0, k = 0.35 + dark * 1.15;
    const cand = [];
    for (const L of W.lights) {
      if (L.lantern && !(m.lit && m.lit[L.lantern])) continue;
      const d = Math.hypot(L.x - S.fx2, (L.y - S.fy2) * 1.3);
      if (d < 460) cand.push({ L, d });
    }
    for (const f of G.fx) if (f.type === 'boom') cand.push({ L: { x: f.x, y: f.y, h: 12, col: '#ffb060', I: 6 * (1 - f.t / f.life), r: 170 }, d: -1 });
    for (const b of G.bombs || []) cand.push({ L: { x: b.x, y: b.y, h: 10, col: '#ffa040', I: 0.6, r: 50, flick: 1 }, d: 50 });
    if (dark > 0.3 && G.pl) cand.push({ L: { x: G.pl.x, y: G.pl.y + 6, h: 30, col: m.id === 'cave' ? '#a8c0ff' : '#c4d0f0', I: 0.25 + dark * 0.4, r: 150 }, d: -2 });
    cand.sort((a, b) => a.d - b.d);
    for (let i = 0; i < Lp.length; i++) {
      const c = cand[i], pl = Lp[i];
      if (!c) { pl.intensity = 0; continue; }
      const L = c.L; let I = L.I * k * LIGHT_SCALE;
      if (L.flick) I *= 0.82 + 0.18 * Math.sin(S.time * 13 + L.x) * Math.sin(S.time * 7.3 + L.y * 0.7);
      pl.position.set(L.x, L.h, L.y); pl.color.set(L.col); pl.intensity = I; pl.distance = L.r * 1.8; pl.decay = 1.1;
    }
  }

  /* ---------- actors & effects ---------- */
  const SHADOW_C = [0, 0, 0];
  function blob(x, y, w, a) { QG.add(x, 0.45, y + 0.5, w, w * 0.42, SHADOW_C, a, 0, 1); }
  function actor(key, anim, dir, f, x, y, o = {}) {
    const sc = o.scale || 1, img = sprFrame(key, anim, dir, f);
    const m = BB.sprite(img, x, y, ANCHOR_X * sc, ANCHOR_Y * sc + (o.z || 0), { scale: sc, alpha: o.alpha, emis: o.tint, emisK: o.tint === '#ffffff' ? 0.9 : 0.75 });
    if (anim !== 'dead') blob(x, y, 13 * sc * (1 - Math.min(0.5, (o.z || 0) / 40)), (G.map.dark > 0.4 ? 0.3 : 0.38) * (o.alpha == null ? 1 : o.alpha));
    return m;
  }
  function actors() {
    const p = G.pl, m = G.map;
    // NPCs
    for (const n of m.npcs) {
      if (!visibleNpc(n)) continue;
      actor(n.spr, n.mv ? 'walk' : 'idle', n.dir || 'down', n.mv ? Math.floor(n.af) % 4 : (Math.floor(G.time / 0.9 + n.x0 * 0.37) % 2), n.px, n.py);
    }
    // player
    let pt = null; if (p.flash > 0 && Math.floor(p.flash * 20) % 2 === 0) pt = '#ffffff';
    const pf = (p.anim === 'walk' || p.anim === 'run' || p.anim === 'crouch') ? Math.floor(p.af) % 4 : p.af | 0;
    const pm = actor(renKey(), p.anim, p.dir, pf, p.x, p.y, { tint: pt, alpha: p.smokeT > 0 ? 0.45 : 1 });
    silhouette(pm);
    if (p.liftItem) { BB.fxs(itemIcon(p.liftItem), p.x, p.y - 38, { lift: 2 }); if (Math.floor(G.time * 10) % 3 === 0) BB.fxs(sparkSprite(1), p.x + 11, p.y - 43, { add: true, bright: 1.6, lift: 3 }); }
    if (p.charged && Math.floor(G.time * 12) % 2 === 0) { const [dx, dy] = DV[p.dir]; BB.fxs(sparkSprite(1), p.x + dx * 10, p.y - 12 + dy * 8, { add: true, bright: 1.8 }); }
    // party
    for (const c of G.party || []) {
      const ct = c.flash > 0 && Math.floor(c.flash * 20) % 2 === 0 ? '#ffffff' : null;
      const dir = c.kind === 'kuro' ? (c.vx < -5 ? 'left' : c.vx > 5 ? 'right' : (c.lastH || 'right')) : c.dir; if (c.kind === 'kuro') c.lastH = dir;
      actor(c.spr, c.anim, dir, (c.anim === 'walk' || c.anim === 'run') ? Math.floor(c.af) % 4 : c.anim === 'atk' ? 1 : 0, c.x, c.y, { tint: ct });
    }
    // enemies
    for (const e of G.ents) {
      let tint = null;
      if (e.flash > 0) tint = '#ffffff';
      else if (e.state === 'wind' && Math.floor(e.t * 16) % 2 === 0 && e.move !== 'shoot') tint = e.perilous ? '#ff2020' : '#ff6040';
      const f = (e.anim === 'walk' || e.anim === 'run') ? Math.floor(e.af) % 4 : e.af | 0;
      const dir = SPR_ANIMAL(e) ? ((G.pl.x < e.x) ? 'left' : 'right') : e.dir;
      actor(e.spr, e.anim, dir, e.dead ? 0 : f, e.x, e.y, { tint, alpha: e.alpha * (e.st.stun > 0 ? 0.85 : 1), z: e.z, scale: e.scale });
      if (!e.dead && (e.state === 'guard' || e.st.guard > 0)) { const [fx, fy] = DV[e.dir]; QA.add(e.x + fx * 8, 10 - fy * 6, e.y + 8, 20, 20, [0.4, 0.6, 1.2], 0.5, 0, 2); }
    }
    // pickups
    for (const k of G.picks) { blob(k.x, k.y, 7, 0.3); if (k.t > 17 && Math.floor(k.t * 8) % 2) continue; BB.sprite(pickupSprite(k.kind), k.x, k.y, 5, 9 + k.z, { shadow: false, emis: '#ffffff', emisK: 0.25 }); }
    if (G.digFound) { const d = G.digFound; if (Math.floor(G.time * 4) % 2) BB.fxs(sparkSprite(2), d[0] * 16 + 8, d[1] * 16 + 7, { add: true, bright: 1.8, lift: 2 }); }
    // bombs, caltrops, projectiles
    for (const b of G.bombs || []) {
      const ic = (b.t > 1 && Math.floor(b.t * 12) % 2) ? whiteOf(itemIcon('horoku'), '#ff6040') : itemIcon('horoku');
      BB.sprite(ic, b.x, b.y, 8, 14, { shadow: true }); blob(b.x, b.y, 9, 0.35);
      if (Math.random() < 0.7) PS.add({ kind: 'spark', c: [2.2, 1.6, 0.4], x: b.x + 2, h: 13, z: b.y + 1, vx: R.f(-8, 8), vh: R.f(10, 30), vz: 0, g: 60, t: 0, life: 0.3 });
    }
    for (const h of G.hazards || []) for (const [ox, oy] of [[-6, -2], [0, 2], [5, -3], [-2, -6], [7, 3], [-7, 4]]) { QG.add(h.x + ox, 0.6, h.y + oy, 3, 1, [0.12, 0.12, 0.15], 0.9, 0.7, 0); QG.add(h.x + ox, 0.6, h.y + oy, 3, 1, [0.12, 0.12, 0.15], 0.9, -0.7, 0); }
    for (const e of G.ents) if (e.aim && !e.dead && e.state === 'wind') {
      const lock = e.t > e.windT - 0.28, dx = e.aim.x - e.x, dy = e.aim.y - e.y, L = Math.hypot(dx, dy) || 1;
      QGA.add((e.x + e.aim.x) / 2, 1, (e.y + e.aim.y) / 2, L, lock ? 1.6 : 1, lock ? [2, 0.15, 0.1] : [1, 0.2, 0.15], lock ? 0.6 + 0.4 * Math.sin(G.time * 40) : 0.35, -Math.atan2(dy, dx), 0);
      if (Math.random() < 0.5) PS.add({ kind: 'smoke', c: lc('#ff9040'), x: e.x, h: 12, z: e.y + 1, s: 2, a: 0.5, vx: 0, vh: 10, vz: 0, rot: 0, t: 0, life: 0.3 });
    }
    for (const pr of G.proj) {
      blob(pr.x, pr.y + 8, 5, 0.25);
      if (pr.kind === 'star') BB.fxs(starSprite(Math.floor(pr.t * 20) % 2), pr.x, pr.y, { lift: 8 });
      else if (pr.kind === 'bullet') { QA.add(pr.x, 8, pr.y + 8, 2.2, 2.2, [2.4, 2.2, 1.4], 1, 0, 3); QA.add(pr.x - pr.vx * 0.02, 8, pr.y + 8 - pr.vy * 0.02, 5, 1.2, [1.2, 0.8, 0.4], 0.5, -Math.atan2(pr.vy, pr.vx), 1); }
      else if (pr.kind === 'dart') QN.add(pr.x, 8, pr.y + 8, 3, 3, [0.5, 0.05, 0.08], 1, G.time * 9, 0);
      else QN.add(pr.x, 8, pr.y + 8, 5, 1, pr.kind === 'needle' ? lc('#a0f070') : lc('#d8dce4'), 1, -Math.atan2(pr.vy, pr.vx), 0);
    }
    // ground telegraphs
    for (const e of G.ents) if (!e.dead && e.move === 'leap' && (e.state === 'wind' || e.state === 'act') && e.leapTo) QGA.add(e.leapTo.x, 0.8, e.leapTo.y, 60, 24, [1.6, 0.15, 0.1], 0.5 + 0.3 * Math.sin(G.time * 20), 0, 2);
    // decals
    for (const d of G.decals) {
      const a = clamp(Math.min(1, (d.life - d.t) / 3), 0, 1) * (d.a || 1);
      if (Math.abs(d.x - S.fx2) > VW / 2 + 30 || Math.abs(d.y - S.fy2) > VH / 2 + 30) continue;
      if (d.kind === 'foot') { const c = [0.08, 0.05, 0.03]; QG.add(d.x + 1, 0.4, d.y, 2, 1, c, a * 0.4, 0, 0); QG.add(d.x + (d.side ? 4 : -2), 0.4, d.y - 2, 2, 1, c, a * 0.4, 0, 0); }
      else if (d.kind === 'blood') { const s = d.s || 1; QG.add(d.x + s / 2, 0.42, d.y, s * 1.3, Math.max(1, s - 1) * 1.2, BLOOD_D, a * 0.95, 0, 3); }
      else if (d.kind === 'scorch') QG.add(d.x, 0.4, d.y, 38, 19, [0.02, 0.015, 0.01], a * 0.6, 0, 1);
      else if (d.kind === 'splash') { const k = d.t / d.life; QG.add(d.x, 0.5, d.y, 2 + k * 8, 1 + k * 3, RING, 0.6 * (1 - k), 0, 2); }
    }
  }
  const BLOOD_D = lc('#5a0c0c'), BLOOD = lc('#8a1010');
  function effects() {
    for (const f of G.fx) {
      const k = f.t / f.life, x = f.x, y = f.y;
      switch (f.type) {
        case 'slash': { const ph = Math.min(2, Math.floor(k * 3)); const s = slashSprite(f.dir, ph, f.big, f.enemy ? ['#a03030', '#f08060', '#fff0e0'] : f.trail, f.wide); BB.fxs(s, x, y, { flip: !!f.alt, alpha: f.enemy ? 0.9 : 1, bright: f.enemy ? 1.2 : 1.7, add: !f.enemy, lift: 14 }); break; }
        case 'spin': for (const d of ['down', 'left', 'up', 'right']) BB.fxs(slashSprite(d, 1, f.big), x, y, { alpha: 1 - k, add: true, bright: 1.7, lift: 14 }); break;
        case 'mist': QN.add(x, 10, y + 10, (20 + 30 * k) * 2, (20 + 30 * k) * 2, lc('#c8dcff'), 0.45 * (1 - k), 0, 1); break;
        case 'thrust': { const [dx, dy] = DV[f.dir]; for (let i = 8; i < 40; i += 3) QA.add(x + dx * i, 10 - dy * i, y + 10, 2, 2, [1.6, 1.7, 1.9], 1 - k, 0, 3); break; }
        case 'spark': BB.fxs(sparkSprite(Math.min(3, Math.floor(k * 4))), x, y, { add: true, bright: 2.2, lift: 14 }); break;
        case 'blood': QN.add(x, Math.max(0.5, f.z), y + 8, 1.2, 2, BLOOD, 1, 0, 0); break;
        case 'parry': { const r = 4 + k * 22; QA.add(x, 10, y + 12, r * 2.6, r * 2.6, [2.2, 2.1, 1.6], 1 - k, 0, 2); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28 + k; QA.add(x + Math.cos(a) * r * 1.3, 10 - Math.sin(a) * r * 1.3, y + 12, 2, 2, [2.2, 2, 1], 1 - k, 0, 3); } break; }
        case 'puff': { const c = lc(f.col || '#c8c8d0'), r = f.r * (1 + k) * 2.4; QN.add(x, 6, y + 6, r, r, c, 0.75 * (1 - k), 0, 1); break; }
        case 'heal': for (let i = 0; i < 6; i++) QA.add(x + Math.cos(i * 1.05 + k * 4) * 10, 6 + k * 22 + i * 2, y + 6, 2.2, 2.2, [0.6, 1.8, 0.6], 1 - k, 0, 3); break;
        case 'ghost': BB.fxs(sprTint(renKey(), 'atk', f.dir, 1, '#80b0ff'), x, y, { ax: ANCHOR_X, ay: ANCHOR_Y - 40, alpha: 0.45 * (1 - k), add: true, bright: 1.3, lift: 2 }); break;
        case 'petal': QN.add(x + Math.sin(f.t * 5) * 3, 6, y + 6, 2, 2, lc(k < 0.8 ? '#e8708a' : '#f4b0c0'), 1, f.t * 3, 0); break;
        case 'boom': {
          const r = 6 + k * 30;
          QA.add(x, 8, y + 8, r * 3, r * 2.4, [2.6, 1.6 - k, 0.5], (1 - k) * 0.9, 0, 4);
          if (f.t < 0.03 && !f.p3) { f.p3 = 1; for (let i = 0; i < 26; i++) PS.add({ kind: i % 3 ? 'spark' : 'smoke', c: i % 3 ? [2.4, 1.4, 0.4] : lc('#3a3430'), x, h: 6, z: y + 4, s: R.f(8, 14), a: 0.5, vx: R.f(-70, 70), vh: R.f(20, 90), vz: R.f(-30, 30), g: i % 3 ? 140 : 0, drag: i % 3 ? 0 : 2.5, rot: R.f(0, 6), t: 0, life: i % 3 ? R.f(0.4, 0.8) : R.f(1, 2) }); }
          break;
        }
      }
    }
  }
  function silhouette(pm) {
    if (!BB.sil) {
      BB.sil = new T.Mesh(geoBB, new T.MeshBasicMaterial({ map: placeholder, color: new T.Color(0.55, 0.75, 1.3), transparent: true, opacity: 0.42, depthWrite: false, depthFunc: T.GreaterDepth, alphaTest: 0.5, side: T.DoubleSide }));
      BB.sil.material.clippingPlanes = [new T.Plane(new T.Vector3(0, 1, 0), -3.5 / COS)];
      BB.sil.renderOrder = 9; BB.sil.frustumCulled = false; S.root.add(BB.sil);
    }
    const s = BB.sil; s.material.map = pm.material.map; s.position.copy(pm.position); s.scale.copy(pm.scale); s.visible = G.pl.state !== 'dead';
  }

  /* ---------- overlay (text, markers) drawn on the 2D canvas ---------- */
  S.drawOverlay = function () {
    const sp = (x, y, h) => S.toScreen(x, y, h);
    drawLastKnown((x, y) => sp(x, y, 0));
    for (const e of G.ents) {
      if (e.dead) continue;
      const [ex, top] = sp(e.x, e.y, 26 * e.scale + (e.z || 0)), [bx, by] = sp(e.x, e.y, 0);
      if (e.state === 'alert') text('!', ex, top - 6, { size: 13, bold: true, align: 'center', color: '#ff4030' });
      else if (e.state === 'suspicious' || (e.aware > 0.05 && !inCombat(e))) { const a = clamp(e.aware, 0, 1); ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(Math.round(ex - 5), Math.round(top - 4), 10, 2); ctx.fillStyle = a > 0.6 ? '#ff8040' : '#f0d070'; ctx.fillRect(Math.round(ex - 5), Math.round(top - 4), Math.round(10 * a), 2); text('?', ex, top - 15, { size: 11, bold: true, align: 'center', color: a > 0.6 ? '#ff9050' : '#e0d090' }); }
      else if (e.state === 'search') text('?', ex, top - 6, { size: 11, bold: true, align: 'center', color: '#a0a0b0' });
      else if (e.st.blind > 0 || e.st.stun > 0) text('✶', ex + Math.sin(G.time * 6) * 4, top - 4, { size: 9, align: 'center', color: '#f0e080' });
      if (e.state === 'wind' && e.perilous) text('危', ex, top - 16, { size: 13, bold: true, align: 'center', color: Math.floor(G.time * 10) % 2 ? '#ff3030' : '#ffd0d0' });
      if (e.marked > 0 && !inCombat(e)) { ctx.globalAlpha = Math.min(1, e.marked); text('▼', ex, top - 24, { size: 8, align: 'center', color: '#d8c890' }); ctx.globalAlpha = 1; }
      if (!e.boss) {
        if (e.hp < e.maxhp) bar(Math.round(bx - 8), Math.round(by + 3), 16, 2, e.hp, e.maxhp, '#e05030', 'rgba(0,0,0,.6)');
        if (e.posture > 1) bar(Math.round(bx - 8), Math.round(by + 6), 16, 1, e.posture, e.postureMax, e.state === 'broken' ? '#ff4040' : '#f0b040', 'rgba(0,0,0,.5)');
      }
      if (G.dbTarget === e) { const k = 0.5 + 0.5 * Math.sin(G.time * 8), [cx, cy] = sp(e.x, e.y, 10 * e.scale); ctx.strokeStyle = 'rgba(255,60,40,' + (0.5 + k * 0.5) + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, 9 + k * 2, 0, Math.PI * 2); ctx.stroke(); text(e.dbKind === 'assassinate' ? 'A: Assassinate' : 'A: Deathblow', ex, top - 26, { size: 9, bold: true, align: 'center', color: '#ff9080' }); }
    }
    for (const f of G.fx) if (f.type === 'num') {
      const k = f.t / f.life, [x, y] = sp(f.x, f.y, 0), yy = y - k * 18 - (k < 0.15 ? 0 : 3);
      ctx.globalAlpha = clamp(1.6 - k * 1.6, 0, 1); text(f.s, Math.round(x), Math.round(yy), { size: f.big ? 13 : 10, bold: true, align: 'center', color: f.col }); ctx.globalAlpha = 1;
    }
  };

  /* ---------- frame ---------- */
  let frameN = 0, sneakV = 0, pauseV = 0;
  S.enterMap = function (m) {
    S.applyEnv(m.id);
    S.buildWorld(m);
    PS.reset();
    S.zoom = S.zoomT = 1;
  };
  S.render = function (dt) {
    if (!geoBB) { BB.init(); QN = new QB(3000, false, false, 4); QA = new QB(2500, true, false, 6); QG = new QB(1500, false, true, 1); QGA = new QB(200, true, true, 1); }
    S.time += dt; S.U.uTime.value = S.time;
    const W = S.world(); if (!W || W.m !== G.map) S.enterMap(G.map);
    S.zoomT = G.inFight ? 1.07 : 1;
    S.updateCamera(dt); S.updateSun();
    if (frameN++ % 2 === 0) S.syncProps(false);
    S.updateProps(dt);
    updateLights();
    BB.begin(); QN.begin(); QA.begin(); QG.begin(); QGA.begin();
    actors(); effects();
    if (!UI.stack.length || G.inFight) { weather(dt); PS.update(dt); }
    emitters(UI.stack.length && !G.inFight ? 0 : dt);
    PS.draw();
    for (const f of G.fx) if (f.type === 'ring') { const k = f.t / f.life; QG.add(f.x, 0.6, f.y, f.r * k * 2, f.r * k * 0.8, lc('#dcc8a0'), 1 - k, 0, 2); }
    BB.end(); QN.end(); QA.end(); QG.end(); QGA.end();
    // live uniforms
    const Wd = S.world();
    Wd.waterMat.uniforms.uRain.value = Parts.kind === 'rain' ? 1 : 0;
    const e = S.env; S.hemi.intensity = e.hemiI * (1 + (Flash.a > 0 && Parts.kind === 'rain' ? Flash.a * 3 : 0));
    const u = S.final();
    if (u) {
      sneakV += ((G.pl && G.pl.sneak ? 1 : 0) - sneakV) * Math.min(1, dt * 5);
      u.uSneak.value = sneakV;
      const low = P.hp < maxHP() * 0.25 ? 0.35 + 0.25 * Math.sin(G.time * 5) : 0;
      u.uHurt.value = Math.max(low, G.pl && G.pl.flash > 0 ? G.pl.flash * 0.8 : 0);
      const pz = typeof PauseScreen !== 'undefined' && UI.stack.some(w => w instanceof PauseScreen && !w.closing) ? 1 : 0;
      pauseV += (pz - pauseV) * Math.min(1, dt * 12); u.uPause.value = pauseV < 0.01 ? 0 : pauseV;
    }
    updateCut();
    S.renderFrame();
  };
  const _p = new T.Vector3(), _bs = new T.Vector2();
  function updateCut() {
    const cut = S.U.uCut.value, list = [G.pl, ...(G.party || []).filter(c => !c.down)];
    S.renderer.getDrawingBufferSize(_bs);
    for (let i = 0; i < 3; i++) {
      const a = list[i];
      if (!a || (i === 0 && a.state === 'dead')) { cut[i].set(0, 0, 0, 0); continue; }
      _p.set(a.x, 13 / COS, (a.y + 1) / S.SIN).project(S.camera);
      cut[i].set((_p.x + 1) / 2 * _bs.x, (_p.y + 1) / 2 * _bs.y, (i === 0 ? 26 : 18) * _bs.y / VH, _p.z * 0.5 + 0.5);
    }
  }
  S.BB = BB;
})();

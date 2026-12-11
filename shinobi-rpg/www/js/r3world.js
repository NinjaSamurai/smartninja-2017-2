'use strict';
/* ===== HD-2D renderer, part 2: builds the 3D world for a tile map =====
   Ground = height-field textured with the painted 2D map; cliffs, walls and houses are real
   extruded geometry whose surfaces are UV-projected from the same painting (so the pixel art
   lines up exactly), lit and shadowed in 3D.  Trees and props are low-poly vertex-coloured
   meshes batched per chunk; interactive props (pots, boulders, chests, bars...) are live meshes. */
(() => {
  const S = R3; if (!S.T) return;
  const T = S.T, X = S.X, SIN = S.SIN, COS = S.COS, MARGIN = S.MARGIN, WATER_H = S.WATER_H;
  const CLIFF = 'mWQ', WALLS = 'c#w', WATERY = '~=';
  const blockClass = ch => CLIFF.indexOf(ch) >= 0 ? 1 : WALLS.indexOf(ch) >= 0 ? 2 : ch === 'x' ? 3 : 0;
  const BLOCK_H = [0, 16, 14, 3];
  const DYN = '"UXOVKCL_';
  const TREES = 'TPhbv';
  S.DYN = DYN;

  /* ---------- tiny geometry builder (map-unit space, universal projected UVs) ---------- */
  class GB {
    constructor() { this.p = []; this.n = []; this.u = []; this.c = []; }
    poly(V, uvf, ao) {
      const a = V[0], b = V[1], c = V[2];
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
      let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
      const idx = V.length === 4 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2];
      for (const i of idx) {
        const v = V[i]; this.p.push(v[0], v[1], v[2]); this.n.push(nx, ny, nz);
        const uv = uvf(v[0], v[1], v[2], i); this.u.push(uv[0], uv[1]);
        const k = Array.isArray(ao) ? ao[i] : (ao == null ? 1 : ao); this.c.push(k, k, k);
      }
    }
    get empty() { return this.p.length === 0; }
    build() {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3));
      g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(this.u, 2));
      g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3));
      g.computeBoundingSphere();
      return g;
    }
  }

  /* ---------- low-poly prop library ---------- */
  const _c = new T.Color(), _c2 = new T.Color();
  const h3 = (x, y, z) => hash2(Math.round(x * 4) * 73 + Math.round(z * 4) * 19, Math.round(y * 4) * 37 + 11);
  function prep(g, col, o = {}) {
    g = g.index ? g.toNonIndexed() : g;
    if (g.attributes.uv) g.deleteAttribute('uv');
    if (g.attributes.uv1) g.deleteAttribute('uv1');
    if (o.s) g.scale(o.s[0], o.s[1], o.s[2]);
    if (o.rx) g.rotateX(o.rx); if (o.rz) g.rotateZ(o.rz); if (o.ry) g.rotateY(o.ry);
    if (o.at) g.translate(o.at[0], o.at[1], o.at[2]);
    const p = g.attributes.position, n = p.count;
    if (o.jit) for (let i = 0; i < n; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      p.setXYZ(i, x + (h3(x, y, z) - 0.5) * o.jit, y + (h3(y, z, x) - 0.5) * o.jit, z + (h3(z, x, y) - 0.5) * o.jit);
    }
    g.computeVertexNormals();
    const nr = g.attributes.normal, cols = new Float32Array(n * 3), wind = new Float32Array(n);
    _c.set(col); if (o.top) _c2.set(o.top);
    const seed = o.seed || 0;
    for (let i = 0; i < n; i++) {
      const f = (i / 3) | 0, y = p.getY(i);
      let k = o.flat ? 1 : 0.88 + hash2(f * 7 + seed * 131, 13 + seed) * 0.24;
      if (o.grad) k *= o.grad[0] + (o.grad[1] - o.grad[0]) * clamp((y - o.grad[2]) / (o.grad[3] - o.grad[2]), 0, 1);
      let r = _c.r, gg = _c.g, b = _c.b;
      if (o.top) { const t = clamp((nr.getY(i) - (o.topT || 0.5)) * 3, 0, 1); r += (_c2.r - r) * t; gg += (_c2.g - gg) * t; b += (_c2.b - b) * t; }
      if (o.glow) k *= o.glow;
      cols[i * 3] = r * k; cols[i * 3 + 1] = gg * k; cols[i * 3 + 2] = b * k;
      wind[i] = o.wind ? clamp((y - o.wind[0]) / (o.wind[1] - o.wind[0]), 0, 1) * o.wind[2] : 0;
    }
    g.setAttribute('color', new T.BufferAttribute(cols, 3));
    g.setAttribute('aWind', new T.BufferAttribute(wind, 1));
    return g;
  }
  const merge = parts => parts.length ? X.mergeGeometries(parts, false) : null;
  const LIB = {};
  const lib = (k, fn) => LIB[k] || (LIB[k] = fn());
  S.clearLib = () => { for (const k in LIB) { const v = LIB[k]; if (v && v.geo) { v.geo.dispose(); v.emi && v.emi.dispose(); } delete LIB[k]; } };
  const Cyl = (rt, rb, h, s = 6, open) => new T.CylinderGeometry(rt, rb, h, s, 1, !!open);
  const Box = (w, h, d) => new T.BoxGeometry(w, h, d);
  const Ico = (r, d = 0) => new T.IcosahedronGeometry(r, d);

  // returns { geo, emi } in tile-local space (origin: tile centre-x, ground, tile z + 11)
  function propGeo(ch, v, opened) {
    const key = ch + v + (opened ? 'o' : '') + '_' + S.QUAL[S.q].detail;
    return lib(key, () => {
      const r = seeded(v * 131 + ch.charCodeAt(0) * 7 + 11), det = S.QUAL[S.q].detail, P = [], E = [];
      switch (ch) {
        case 'T': case 'h': {
          P.push(prep(Cyl(1.3, 2.3, 16), ch === 'h' ? '#4a2e22' : '#5a3c26', { at: [0, 8, 0], wind: [8, 16, 0.25] }));
          const lv = ch === 'T' ? ['#3a7a36', '#4a9040', '#5aa24a'] : ['#e08aa8', '#f2b2c8', '#fad0dc'];
          [[0, 19, 0, 10.5], [-6.5, 21.5, -2, 7.6], [6.6, 21, 1.2, 7.3], [0.5, 27.5, -1.5, 6.8], [-1.5, 16.5, 4.5, 6.2]].forEach(([x, y, z, rad], i) =>
            P.push(prep(Ico(rad * (0.88 + r() * 0.24), 0), lv[i % 3], { at: [x + (r() - 0.5) * 2.4, y + (r() - 0.5) * 2, z], jit: 1.7, grad: [0.7, 1.2, y - rad, y + rad], wind: [10, 34, 1], seed: v * 17 + i })));
          break;
        }
        case 'P': {
          P.push(prep(Cyl(1, 1.7, 8, 5), '#4a3020', { at: [0, 4, 0] }));
          for (let i = 0; i < 4; i++) { const y = 6 + i * 6.2, rad = 10.5 - i * 2.4; P.push(prep(new T.ConeGeometry(rad, 11, 7), i % 2 ? '#3a7450' : '#2e6646', { at: [0, y + 5.5, 0], ry: r() * 6, jit: 1.1, grad: [0.72, 1.16, y, y + 11], wind: [6, 38, 0.55], seed: v * 7 + i })); }
          break;
        }
        case 'b': {
          for (let i = 0; i < 4; i++) {
            const x = (r() - 0.5) * 10, z = (r() - 0.5) * 8, hg = 24 + r() * 11;
            P.push(prep(Cyl(0.75, 0.95, hg, 5), i % 2 ? '#7aa64e' : '#8cb85a', { at: [x, hg / 2, z], wind: [0, hg, 1.7], flat: 1 }));
            for (let k = 0; k < 3; k++) P.push(prep(Ico(2.6, 0), '#4c8a36', { s: [1.7, 0.55, 1.1], at: [x + (r() - 0.5) * 6, hg - k * 5 - 1, z + (r() - 0.5) * 4], jit: 0.6, wind: [0, 40, 1.7], seed: i * 5 + k }));
          }
          break;
        }
        case 'v': {
          P.push(prep(Cyl(0.9, 1.9, 24, 5), '#2a2420', { at: [0, 12, 0] }));
          [[-4.5, 17, 0.75], [4.5, 20, -0.8], [3, 11, -1.1], [-2.5, 22, 0.35]].forEach(([x, y, a], i) => P.push(prep(Cyl(0.35, 0.8, 10, 4), '#221c18', { rz: a, at: [x, y, (i % 2 - 0.5) * 2] })));
          break;
        }
        case 'r': P.push(prep(Ico(6.5, 1), '#7c7a74', { s: [1, 0.62, 0.9], at: [0, 3, 0], jit: 1.4, top: '#5e7c3e', topT: 0.7 })); break;
        case 'O': P.push(prep(Ico(7.4, 1), '#8a8884', { s: [1, 0.92, 0.95], at: [0, 6.8, 0], jit: 1.6, top: '#a4a29c', topT: 0.6 })); P.push(prep(Ico(2.4, 0), '#5a7a3a', { s: [1.4, 0.5, 1], at: [-3, 2, 4] })); break;
        case '"': {
          const lv = ['#2f6a34', '#3f8440', '#4b9446'];
          [[0, 4.5, 0, 5.4], [-4, 4, 1.5, 4], [4, 4.2, 1, 4.1], [0, 7, -1, 3.6]].forEach(([x, y, z, rad], i) => P.push(prep(Ico(rad, 0), lv[i % 3], { at: [x + (r() - 0.5), y, z], jit: 1, wind: [1, 10, 0.5], seed: i + v })));
          if (r() < 0.5) P.push(prep(Ico(0.9, 0), r() < 0.5 ? '#e8e4d8' : '#e04060', { at: [2, 8, 3] }));
          break;
        }
        case 'g': P.push(prep(Box(10, 3, 5), '#6e6c6a', { at: [0, 1.5, 0] })); P.push(prep(Box(6, 12, 3), '#8e8c88', { at: [0, 9, -0.5] })); P.push(prep(Box(2, 1.5, 1.5), '#c03a2c', { at: [3, 3.6, 2] })); break;
        case 'j': {
          P.push(prep(Box(10, 3, 8), '#6e6c6a', { at: [0, 1.5, 0] }));
          P.push(prep(new T.CapsuleGeometry(3.6, 4.5, 3, 7), '#9a9890', { at: [0, 9, 0] }));
          P.push(prep(Ico(3.1, 1), '#a4a29a', { at: [0, 16.5, 0] }));
          P.push(prep(new T.ConeGeometry(4.6, 3.6, 7, 1, true), '#c8302a', { at: [0, 11.4, 0.4], flat: 1 }));
          break;
        }
        case 'l': case 'L': {
          P.push(prep(Box(8, 2, 7), '#6a6864', { at: [0, 1, 0] }));
          P.push(prep(Cyl(1.4, 1.7, 6, 6), '#8a8884', { at: [0, 5, 0] }));
          P.push(prep(Box(7.4, 1.2, 6.6), '#8a8884', { at: [0, 8.4, 0] }));
          for (const [x, z] of [[-3.1, -2.7], [3.1, -2.7], [-3.1, 2.7], [3.1, 2.7]]) P.push(prep(Box(1.2, 4, 1.2), '#8e8c88', { at: [x, 11, z] }));
          P.push(prep(new T.ConeGeometry(6.8, 3.4, 4), '#7a7874', { ry: Math.PI / 4, at: [0, 14.7, 0] }));
          P.push(prep(Ico(1.3, 0), '#8a8884', { at: [0, 17, 0] }));
          const lit = ch === 'l' || opened;
          (lit ? E : P).push(prep(Box(5.2, 3.6, 4.8), lit ? '#ffb860' : '#1a1410', { at: [0, 11, 0], flat: 1, glow: lit ? 2.6 : 1 }));
          break;
        }
        case 't': {
          for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; P.push(prep(Cyl(0.4, 0.4, 15, 4), '#2a2a30', { rx: Math.sin(a) * 0.22, rz: Math.cos(a) * 0.22, at: [Math.cos(a) * 1.8, 7.2, Math.sin(a) * 1.8], flat: 1 })); }
          P.push(prep(Cyl(3.4, 2, 2.6, 8), '#34343c', { at: [0, 14.6, 0] }));
          E.push(prep(Cyl(2.9, 2.9, 0.6, 8), '#ff7a20', { at: [0, 15.9, 0], flat: 1, glow: 3 }));
          break;
        }
        case 'o': {
          for (const x of [-6, 0, 6]) P.push(prep(Box(1.6, 12, 1.6), '#8a6a42', { at: [x, 6, 0] }));
          for (const y of [5, 9.5]) P.push(prep(Box(16, 1.1, 1), '#b8a060', { at: [0, y, 0.6] }));
          break;
        }
        case 'C': {
          P.push(prep(Box(12, 7, 8), '#7a5232', { at: [0, 3.5, 0] }));
          P.push(prep(Box(12.4, 1, 8.4), '#d0a844', { at: [0, 6.6, 0] }));
          const lid = prep(Box(12.2, 3, 8.2), '#94683e', { at: [0, 1.5, 4.1] });
          if (opened) { lid.rotateX(-1.9); lid.translate(0, 7, -4.1); } else lid.translate(0, 7, -4.1);
          P.push(lid);
          P.push(prep(Box(2, 3, 1), '#d0a844', { at: [0, 6, opened ? -6 : 4.4] }));
          if (opened) E.push(prep(Box(9, 0.5, 5.5), '#ffd860', { at: [0, 6.8, 0], glow: 0.6 }));
          break;
        }
        case 'k': {
          P.push(prep(Cyl(0.5, 0.6, 27, 4), '#6a4a2a', { at: [0, 13.5, 0] }));
          P.push(prep(Ico(3.4, 1), '#18141a', { s: [1, 1.1, 1], at: [0, 28, 0] }));
          P.push(prep(Box(0.6, 7, 3), '#3a2020', { at: [0, 21, 0.8], rz: 0.2, wind: [14, 25, 0.8] }));
          break;
        }
        case 'I': {
          P.push(prep(Cyl(2, 2.3, 40, 10), '#c03428', { at: [0, 20, 0], flat: 1 }));
          P.push(prep(Cyl(2.7, 2.7, 4, 10), '#1c1a1a', { at: [0, 2, 0] }));
          break;
        }
        case 'u': {
          P.push(prep(Cyl(6.4, 6.8, 6, 10, true), '#8e8c88', { at: [0, 3, 0] }));
          P.push(prep(new T.TorusGeometry(6.2, 1, 4, 10), '#a09e98', { rx: Math.PI / 2, at: [0, 6, 0] }));
          P.push(prep(Cyl(5.4, 5.4, 0.4, 10), '#12263a', { at: [0, 4, 0], flat: 1 }));
          for (const x of [-6.5, 6.5]) P.push(prep(Box(1.4, 17, 1.4), '#6a4a2a', { at: [x, 8.5, 0] }));
          P.push(prep(Box(17, 1, 7), '#5a3a22', { at: [0, 17.5, 0] }));
          P.push(prep(Cyl(0.6, 0.6, 13, 5), '#7a5a3a', { rz: Math.PI / 2, at: [0, 13, 0] }));
          break;
        }
        case 'U': {
          const pts = [[0, 0], [3.4, 0.2], [5.2, 2.8], [5.5, 6], [4.4, 9], [3, 10.4], [3.5, 11.4], [2.7, 12.2]].map(([x, y]) => new T.Vector2(x, y));
          P.push(prep(new T.LatheGeometry(pts, 8), '#a86a3e', { grad: [0.8, 1.1, 0, 12], seed: v }));
          P.push(prep(Cyl(2.5, 2.5, 0.3, 8), '#2a1a10', { at: [0, 12.1, 0], flat: 1 }));
          break;
        }
        case 'X': {
          P.push(prep(Box(13, 11, 12), '#8a6038', { at: [0, 5.5, 0] }));
          for (const [x, z] of [[-6.2, 5.7], [6.2, 5.7], [-6.2, -5.7], [6.2, -5.7]]) P.push(prep(Box(1.4, 11.2, 1.4), '#5e3e22', { at: [x, 5.6, z] }));
          for (const a of [0.68, -0.68]) P.push(prep(Box(15, 1.2, 0.6), '#a07448', { rz: a, at: [0, 5.5, 6.1] }));
          P.push(prep(Box(13.4, 1.2, 12.4), '#a07448', { at: [0, 10.7, 0] }));
          break;
        }
        case 'V': {
          for (const y of [2, 19]) P.push(prep(Box(16, 1.6, 2.2), '#6a4a2a', { at: [0, y, 0] }));
          for (const x of [-6, -2, 2, 6]) { P.push(prep(Cyl(0.75, 0.75, 22, 5), '#3a3a44', { at: [x, 11, 0] })); P.push(prep(Ico(0.9, 0), '#d0a844', { at: [x, 22.4, 0] })); }
          break;
        }
        case '_': {
          const y0 = opened ? -0.8 : 0;
          P.push(prep(Box(13, 1.6, 11), '#6e6c6a', { at: [0, 0.8 + y0, -1] }));
          P.push(prep(Box(10, 0.4, 8), opened ? '#3a3a42' : '#8e8c88', { at: [0, 1.8 + y0, -1] }));
          if (!opened) E.push(prep(Box(2.2, 0.3, 2.2), '#ff4030', { at: [0, 2.1, -1], glow: 1.6 }));
          break;
        }
        case 'x': {
          for (let i = 0; i < 2 + (r() * 2 | 0); i++) P.push(prep(Box(12 + r() * 6, 1.5, 1.8), r() < 0.5 ? '#1c1612' : '#2a1e16', { ry: r() * 3, rz: (r() - 0.5) * 0.4, at: [(r() - 0.5) * 8, 3.5 + i * 1.4, (r() - 0.5) * 8] }));
          if (r() < 0.35) P.push(prep(Box(2, 7 + r() * 9, 2), '#14100e', { rz: (r() - 0.5) * 0.3, at: [(r() - 0.5) * 8, 5, (r() - 0.5) * 6] }));
          for (let i = 0; i < 3; i++) E.push(prep(Box(0.9, 0.5, 0.9), '#ff6a20', { at: [(r() - 0.5) * 12, 3.4, (r() - 0.5) * 10], glow: 1.5 + r() * 2 }));
          break;
        }
      }
      return { geo: merge(P), emi: merge(E) };
    });
  }
  S.propGeo = propGeo;

  /* ---------- world build ---------- */
  let Wd = null;
  S.world = () => Wd;
  function disposeWorld() {
    if (!Wd) return;
    S.root.remove(Wd.group);
    Wd.group.traverse(o => { if (o.geometry && !o.userData.shared) o.geometry.dispose(); });
    for (const m of Wd.mats) m.dispose();
    Wd.groundTex.dispose();
    Wd = null;
  }
  S.buildWorld = function (m) {
    disposeWorld();
    const MW = m.w * 16, MH = m.h * 16;
    const TC = (x, y) => m.grid[clamp(y, 0, m.h - 1)][clamp(x, 0, m.w - 1)];
    const inMap = (x, y) => x >= 0 && y >= 0 && x < m.w && y < m.h;
    const UV = (x, h, z) => [x / MW, 1 - (z - h) / MH];
    const group = new T.Group(); group.name = 'world:' + m.id;
    const canvas = m.canvas3d || (m.canvas3d = buildMapCanvas(m, true));
    const groundTex = new T.CanvasTexture(canvas);
    groundTex.magFilter = T.NearestFilter; groundTex.minFilter = T.NearestFilter; groundTex.generateMipmaps = false; groundTex.colorSpace = T.SRGBColorSpace;
    groundTex.wrapS = groundTex.wrapT = T.ClampToEdgeWrapping;
    const env = S.env || S.ENV_DEF;
    const mats = [];
    const mk = mat => (mats.push(mat), mat);
    const terrainMat = mk(new T.MeshLambertMaterial({ map: groundTex, vertexColors: true }));
    const propMat = mk(S.propMaterial(false)), emiMat = mk(S.propMaterial(true));
    const waterMat = mk(S.waterMaterial()), fallMat = mk(S.fallMaterial());
    const wu = waterMat.uniforms; wu.uShallow.value.set(env.water[0]); wu.uDeep.value.set(env.water[1]); wu.uSky.value.set(env.water[2]);
    wu.uLight.value = env.light; wu.uNight.value = m.dark > 0.45 ? 1 : 0; wu.uSun.value.set(env.sun); wu.uSunDir.value.copy(S.sunDirW || new T.Vector3(0, 1, 0));
    fallMat.uniforms.uLight.value = Math.max(0.55, env.light);
    const isWater = (x, y) => WATERY.indexOf(TC(x, y)) >= 0;

    /* --- ground height-field --- */
    const step = 8, gx0 = -MARGIN * 16, gz0 = -MARGIN * 16, gx1 = (m.w + MARGIN) * 16, gz1 = (m.h + MARGIN) * 16;
    const nx = (gx1 - gx0) / step + 1, nz = (gz1 - gz0) / step + 1;
    const depthAt = (vx, vz) => {
      let d = 24;
      const tx0 = Math.floor((vx - 24) / 16), tx1 = Math.floor((vx + 24) / 16), ty0 = Math.floor((vz - 24) / 16), ty1 = Math.floor((vz + 24) / 16);
      for (let ty = ty0; ty <= ty1; ty++) for (let tx = tx0; tx <= tx1; tx++) if (!isWater(tx, ty)) {
        const dx = Math.max(tx * 16 - vx, 0, vx - tx * 16 - 16), dz = Math.max(ty * 16 - vz, 0, vz - ty * 16 - 16);
        d = Math.min(d, Math.hypot(dx, dz));
      }
      return d;
    };
    const solidish = (x, y) => blockClass(TC(x, y)) === 1 || blockClass(TC(x, y)) === 2 || 'RHD'.indexOf(TC(x, y)) >= 0;
    const gpos = new Float32Array(nx * nz * 3), guv = new Float32Array(nx * nz * 2), gcol = new Float32Array(nx * nz * 3), depth = new Float32Array(nx * nz);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const k = j * nx + i, vx = gx0 + i * step, vz = gz0 + j * step;
      const d = depthAt(vx, vz), h = d > 0 ? -Math.min(6.5, d * 0.62) : 0;
      depth[k] = -h;
      gpos[k * 3] = vx; gpos[k * 3 + 1] = h; gpos[k * 3 + 2] = vz;
      guv[k * 2] = vx / MW; guv[k * 2 + 1] = 1 - vz / MH;
      let ao = 1;
      if (solidish(Math.floor(vx / 16), Math.floor((vz - 3) / 16))) ao = 0.6;
      else if (solidish(Math.floor((vx - 3) / 16), Math.floor(vz / 16)) || solidish(Math.floor((vx + 3) / 16), Math.floor(vz / 16))) ao = 0.82;
      if (h < 0) ao *= 0.85;
      gcol[k * 3] = gcol[k * 3 + 1] = gcol[k * 3 + 2] = ao;
    }
    const gidx = [];
    for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1; gidx.push(a, c, b, b, c, d); }
    const gg = new T.BufferGeometry();
    gg.setAttribute('position', new T.BufferAttribute(gpos, 3)); gg.setAttribute('uv', new T.BufferAttribute(guv, 2)); gg.setAttribute('color', new T.BufferAttribute(gcol, 3));
    gg.setIndex(gidx); gg.computeVertexNormals();
    const ground = new T.Mesh(gg, terrainMat); ground.receiveShadow = true; ground.name = 'ground';
    group.add(ground);

    /* --- water surface --- */
    const wp = [], wd = [];
    for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const cx = gx0 + i * step + 4, cz = gz0 + j * step + 4;
      const tx = Math.floor(cx / 16), ty = Math.floor(cz / 16);
      if (!isWater(tx, ty)) continue;
      const k = j * nx + i, ks = [k, k + 1, k + nx + 1, k + nx];
      const q = [[gx0 + i * step, gz0 + j * step], [gx0 + (i + 1) * step, gz0 + j * step], [gx0 + (i + 1) * step, gz0 + (j + 1) * step], [gx0 + i * step, gz0 + (j + 1) * step]];
      for (const t of [0, 3, 1, 1, 3, 2]) { wp.push(q[t][0], WATER_H, q[t][1]); wd.push(depth[ks[t]]); }
    }
    if (wp.length) {
      const wg = new T.BufferGeometry(); wg.setAttribute('position', new T.Float32BufferAttribute(wp, 3)); wg.setAttribute('aDepth', new T.Float32BufferAttribute(wd, 1));
      wg.computeBoundingSphere();
      const water = new T.Mesh(wg, waterMat); water.renderOrder = 2; water.name = 'water'; group.add(water);
    }

    /* --- cliffs, walls, ruins (column runs, north-shifted so they read exactly like the 2D art) --- */
    const gbCliff = new GB(), gbWall = new GB(), gbFall = new GB(), gbDark = new GB();
    const X0 = -MARGIN, X1 = m.w + MARGIN, Y0 = -MARGIN, Y1 = m.h + MARGIN;
    const runEnd = (x, y) => { const cl = blockClass(TC(x, y)); let y1 = y; while (y1 + 1 < Y1 && blockClass(TC(x, y1 + 1)) === cl) y1++; return y1; };
    const J = (x, h, seed) => (vnoise(x * 0.31 + seed * 1.7, h * 0.27 + seed * 0.37) - 0.5) * 3.2;
    for (let x = X0; x < X1; x++) {
      let y = Y0;
      while (y < Y1) {
        const cl = blockClass(TC(x, y));
        if (!cl) { y++; continue; }
        const y1 = runEnd(x, y), L = y1 - y + 1, H = BLOCK_H[cl], hs = Math.min(H, L * 16 - 2);
        const xa = x * 16, xb = xa + 16, zt = y * 16 + hs, zs = (y1 + 1) * 16;
        const bottom = TC(x, y1);
        const uvOff = bottom === 'Q' ? -16 : 0;
        const UVb = (vx, h, z) => UV(vx + uvOff, h, z);
        const gbFace = cl === 1 ? (bottom === 'W' ? gbFall : gbCliff) : cl === 2 ? gbWall : gbCliff;
        // does the neighbouring column share this face line? (for continuous rock jitter)
        const same = dx => blockClass(TC(x + dx, y1)) === cl && blockClass(TC(x + dx, y1 + 1)) !== cl;
        const jit = cl === 1 && bottom !== 'W';
        const jx = (vx, h) => {
          if (!jit || h <= 0.01) return 0;
          let t = 1; if (vx <= xa + 0.01 && !same(-1)) t = 0; if (vx >= xb - 0.01 && !same(1)) t = 0;
          return J(vx, h, y1) * t;
        };
        const xs = [xa, xa + 4, xa + 8, xa + 12, xb], hs3 = cl === 1 ? [0, H * 0.5, H] : [0, H];
        // south face
        for (let a = 0; a < 4; a++) for (let b = 0; b < hs3.length - 1; b++) {
          const x0 = xs[a], x1 = xs[a + 1], h0 = hs3[b], h1 = hs3[b + 1];
          const ao0 = 0.55 + 0.45 * h0 / H, ao1 = 0.55 + 0.45 * h1 / H;
          gbFace.poly([[x0, h0, zs + jx(x0, h0)], [x1, h0, zs + jx(x1, h0)], [x1, h1, zs + jx(x1, h1)], [x0, h1, zs + jx(x0, h1)]], UVb, [ao0, ao0, ao1, ao1]);
        }
        // top, split per painted row so waterfall rows get the waterfall material
        for (let rr = y - 1; rr <= y1; rr++) {
          const za = Math.max(zt, rr * 16 + H), zb = Math.min(zs, (rr + 1) * 16 + H);
          if (zb <= za + 0.01) continue;
          const g = TC(x, clamp(rr, y, y1)) === 'W' ? gbFall : (cl === 2 ? gbWall : gbCliff);
          for (let a = 0; a < 4; a++) {
            const x0 = xs[a], x1 = xs[a + 1], e0 = zb >= zs - 0.01 ? jx(x0, H) : 0, e1 = zb >= zs - 0.01 ? jx(x1, H) : 0;
            g.poly([[x0, H, zb + e0], [x1, H, zb + e1], [x1, H, za], [x0, H, za]], UVb, 1);
          }
        }
        // sides
        for (let rr = y; rr <= y1; rr++) {
          const za = Math.max(rr * 16, zt), zb = Math.min((rr + 1) * 16, zs);
          if (zb <= za) continue;
          const sideUV = (dx) => (vx, h, z) => UV(vx + uvOff - dx * 2, h * 0.3, z);
          if (blockClass(TC(x - 1, rr)) !== cl) (gbFace === gbFall ? gbCliff : gbFace).poly([[xa, 0, za], [xa, 0, zb], [xa, H, zb], [xa, H, za]], sideUV(-1), [0.5, 0.5, 0.8, 0.8]);
          if (blockClass(TC(x + 1, rr)) !== cl) (gbFace === gbFall ? gbCliff : gbFace).poly([[xb, 0, zb], [xb, 0, za], [xb, H, za], [xb, H, zb]], sideUV(1), [0.5, 0.5, 0.8, 0.8]);
        }
        // cave mouth
        if (bottom === 'Q') {
          const cx = xa + 8, pts = [];
          for (let i = 0; i <= 8; i++) { const a = Math.PI * i / 8; pts.push([cx + Math.cos(a) * 6, 6 + Math.sin(a) * 7.5]); }
          const zf = zs + 0.6, D = () => [0, 0];
          gbDark.poly([[cx - 6, 0, zf], [cx + 6, 0, zf], [cx + 6, 6, zf], [cx - 6, 6, zf]], D, 0);
          for (let i = 0; i < 8; i++) gbDark.poly([[cx, 6, zf], [pts[i][0], pts[i][1], zf], [pts[i + 1][0], pts[i + 1][1], zf]], D, 0);
        }
        // castle wall merlons
        if (cl === 2 && TC(x, y) === 'c' && L === 1) for (let k = 0; k < 2; k++) {
          const mx = xa + 2 + k * 8, U2 = (vx, h, z) => UV(vx, h - 3, z);
          gbWall.poly([[mx, H, zs], [mx + 4, H, zs], [mx + 4, H + 3, zs], [mx, H + 3, zs]], U2, 0.9);
          gbWall.poly([[mx, H + 3, zs], [mx + 4, H + 3, zs], [mx + 4, H + 3, zs - 2], [mx, H + 3, zs - 2]], U2, 1);
        }
        y = y1 + 1;
      }
    }
    const blockMat = mk(S.patchCutout(new T.MeshLambertMaterial({ map: groundTex, vertexColors: true })));
    for (const [gb, mat] of [[gbCliff, blockMat], [gbWall, blockMat], [gbFall, fallMat], [gbDark, mk(new T.MeshBasicMaterial({ color: '#030204' }))]]) {
      if (gb.empty) continue;
      const mesh = new T.Mesh(gb.build(), mat); mesh.castShadow = mat !== fallMat; mesh.receiveShadow = true; group.add(mesh);
    }

    /* --- houses: walls + gabled roofs, painted from the 2D art --- */
    const gbHouse = new GB(), seen = new Set();
    for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) {
      if ('RHD'.indexOf(m.grid[y][x]) < 0 || seen.has(x + ',' + y)) continue;
      const st = [[x, y]]; let x0 = x, x1 = x, y0 = y, y1 = y; seen.add(x + ',' + y);
      while (st.length) {
        const [cx, cy] = st.pop(); x0 = Math.min(x0, cx); x1 = Math.max(x1, cx); y0 = Math.min(y0, cy); y1 = Math.max(y1, cy);
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx2 = cx + dx, ny2 = cy + dy, k = nx2 + ',' + ny2; if (inMap(nx2, ny2) && !seen.has(k) && 'RHD'.indexOf(m.grid[ny2][nx2]) >= 0) { seen.add(k); st.push([nx2, ny2]); } }
      }
      const xa = x0 * 16, xb = (x1 + 1) * 16, zF = (y1 + 1) * 16, HW = 16, HE = 19, OV = 3;
      const avail = zF + OV - (y0 * 16 + 1 + HE), rise = clamp(avail * 0.42, 4, 13);
      const zR = y0 * 16 + 1 + HE + rise, zB = zR - rise, zBW = Math.min(zB + OV, zF - 4);
      const plaster = () => [(xa + 2.5) / MW, 1 - (zF - 6.5) / MH];
      gbHouse.poly([[xa, 0, zF], [xb, 0, zF], [xb, HW, zF], [xa, HW, zF]], UV, [0.72, 0.72, 1, 1]);
      gbHouse.poly([[xb, 0, zF], [xb, 0, zBW], [xb, HW, zBW], [xb, HW, zF]], plaster, [0.6, 0.6, 0.85, 0.85]);
      gbHouse.poly([[xa, 0, zBW], [xa, 0, zF], [xa, HW, zF], [xa, HW, zBW]], plaster, [0.6, 0.6, 0.85, 0.85]);
      gbHouse.poly([[xb, HW, zF], [xb, HW, zBW], [xb, HE + rise - 1, zR]], plaster, 0.8);
      gbHouse.poly([[xa, HW, zBW], [xa, HW, zF], [xa, HE + rise - 1, zR]], plaster, 0.8);
      const ra = xa - 2, rb = xb + 2;
      gbHouse.poly([[ra, HE, zF + OV], [rb, HE, zF + OV], [rb, HE + rise, zR], [ra, HE + rise, zR]], UV, [0.85, 0.85, 1.05, 1.05]);
      gbHouse.poly([[rb, HE, zB], [ra, HE, zB], [ra, HE + rise, zR], [rb, HE + rise, zR]], UV, [0.8, 0.8, 1, 1]);
      // eave edge + ridge cap
      const dk = () => [(xa + 1) / MW, 1 - (zF - 1) / MH];
      gbHouse.poly([[ra, HE - 1.2, zF + OV], [rb, HE - 1.2, zF + OV], [rb, HE, zF + OV], [ra, HE, zF + OV]], dk, 0.5);
      gbHouse.poly([[ra, HE + rise + 1, zR + 1.2], [rb, HE + rise + 1, zR + 1.2], [rb, HE + rise + 1, zR - 1.2], [ra, HE + rise + 1, zR - 1.2]], UV, 0.75);
      gbHouse.poly([[ra, HE + rise - 0.4, zR + 1.6], [rb, HE + rise - 0.4, zR + 1.6], [rb, HE + rise + 1, zR + 1.2], [ra, HE + rise + 1, zR + 1.2]], UV, 0.6);
    }
    if (!gbHouse.empty) { const hm = new T.Mesh(gbHouse.build(), blockMat); hm.castShadow = hm.receiveShadow = true; group.add(hm); }

    /* --- static props, merged per chunk --- */
    const CH = 12, chunks = {};
    const addTo = (cx, cy, pg, mx) => {
      const k = Math.floor(cx / CH) + ',' + Math.floor(cy / CH), c = chunks[k] || (chunks[k] = { P: [], E: [] });
      if (pg.geo) { const g = pg.geo.clone(); g.applyMatrix4(mx); c.P.push(g); }
      if (pg.emi) { const g = pg.emi.clone(); g.applyMatrix4(mx); c.E.push(g); }
    };
    const M4 = new T.Matrix4(), Q = new T.Quaternion(), V3 = new T.Vector3(), SC = new T.Vector3(1, 1, 1), YAX = new T.Vector3(0, 1, 0);
    const placeM = (x, h, z, rot, s = 1) => { Q.setFromAxisAngle(YAX, rot); V3.set(x, h, z); SC.set(s, s, s); return M4.clone().compose(V3, Q, SC); };
    for (let ty = Y0; ty < Y1; ty++) for (let tx = X0; tx < X1; tx++) {
      const inside = inMap(tx, ty), ch = inside ? m.grid[ty][tx] : TC(tx, ty);
      const hh = hash2(tx * 7 + 3, ty * 13 + 5);
      if (TREES.indexOf(ch) >= 0 || (inside && 'rgjltoIukx'.indexOf(ch) >= 0)) {
        const v = (hh * 4) | 0, rot = (ch === 'T' || ch === 'h' || ch === 'P' || ch === 'b' || ch === 'r') ? hash2(tx, ty + 99) * 6.28 : 0;
        const s = TREES.indexOf(ch) >= 0 ? 0.92 + hash2(ty, tx + 7) * 0.18 : 1;
        addTo(tx, ty, propGeo(ch, v), placeM(tx * 16 + 8 + (ch === 'x' ? 0 : (hash2(tx + 1, ty) - 0.5) * 2), ch === 'x' ? 0 : 0, ty * 16 + (ch === 'x' ? 8 : 11), rot, s));
      }
      // pines and boulders on mountain tops
      if (TC(tx, ty) === 'm' && hh < 0.3) {
        let deep = true; for (let k = 0; k <= 3 && deep; k++) for (const dx of [-1, 0, 1]) if (TC(tx + dx, ty - k) !== 'm') { deep = false; break; }
        const bel = runEnd(tx, ty);
        if (deep && bel - ty >= 1 && !(m.dark > 0.8)) addTo(tx, ty, propGeo(hh < 0.2 ? 'P' : 'r', (hh * 40) | 0), placeM(tx * 16 + 8, 16, ty * 16 + 16 + 4, hh * 30, 0.85 + hh));
      }
    }
    // torii beams over I i i i I
    for (let ty = 0; ty < m.h; ty++) for (let tx = 0; tx < m.w; tx++) if (m.grid[ty][tx] === 'I' && m.grid[ty][tx + 1] === 'i') {
      let e = tx + 1; while (m.grid[ty][e] === 'i') e++;
      if (m.grid[ty][e] !== 'I') continue;
      const xa = tx * 16 + 8, xb = e * 16 + 8, L = xb - xa, cx = (xa + xb) / 2;
      const pg = { geo: merge([
        prep(Box(L + 16, 3, 4.5), '#1c1a1a', { at: [0, 41.5, 0], flat: 1 }),
        prep(Box(L + 10, 2.6, 3.6), '#c03428', { at: [0, 38.8, 0], flat: 1 }),
        prep(Box(L + 6, 2.2, 2.6), '#b0302a', { at: [0, 31, 0], flat: 1 }),
        prep(Box(2.2, 7, 2.2), '#b0302a', { at: [0, 34, 0], flat: 1 }),
      ]) };
      addTo(tx, ty, pg, placeM(cx, 0, ty * 16 + 11, 0));
    }
    // gate lintels over openings in walls
    for (let ty = 0; ty < m.h; ty++) for (let tx = 0; tx < m.w; tx++) if (m.grid[ty][tx] === 'G' && m.grid[ty][tx - 1] !== 'G') {
      let e = tx; while (m.grid[ty][e + 1] === 'G') e++;
      if (blockClass(TC(tx - 1, ty)) !== 2 || blockClass(TC(e + 1, ty)) !== 2) continue;
      const L = (e - tx + 1) * 16, cx = tx * 16 + L / 2;
      const pg = { geo: merge([
        prep(Box(L + 8, 3, 5), '#2a1a12', { at: [0, 19.5, 0], flat: 1 }), prep(Box(L + 12, 2, 7), '#1a1416', { at: [0, 22, 0], flat: 1 }),
        prep(Box(3, 19, 3), '#3a2416', { at: [-L / 2 - 1.5, 9.5, 0], flat: 1 }), prep(Box(3, 19, 3), '#3a2416', { at: [L / 2 + 1.5, 9.5, 0], flat: 1 }),
      ]) };
      addTo(tx, ty, pg, placeM(cx, 0, ty * 16 + 14, 0));
    }
    // bridges
    for (let ty = 0; ty < m.h; ty++) for (let tx = 0; tx < m.w; tx++) if (m.grid[ty][tx] === '=') {
      const ns = !isWater(tx, ty - 1) || !isWater(tx, ty + 1) ? false : true; // water above & below -> deck runs east-west
      const P = [];
      for (let k = 0; k < 4; k++) P.push(prep(ns ? Box(3.6, 1.4, 16) : Box(16, 1.4, 3.6), k % 2 ? '#8c6438' : '#9a7044', { at: ns ? [-6 + k * 4, 1.2, 0] : [0, 1.2, -6 + k * 4], seed: k }));
      if (ns) { for (const z of [-7.5, 7.5]) { P.push(prep(Box(16, 1, 1), '#5a3a22', { at: [0, 5, z] })); P.push(prep(Box(1.4, 5, 1.4), '#5a3a22', { at: [-7, 2.5, z] })); } }
      else { for (const x of [-7.5, 7.5]) { P.push(prep(Box(1, 1, 16), '#5a3a22', { at: [x, 5, 0] })); P.push(prep(Box(1.4, 5, 1.4), '#5a3a22', { at: [x, 2.5, -7] })); } }
      addTo(tx, ty, { geo: merge(P) }, placeM(tx * 16 + 8, 0, ty * 16 + 8, 0));
    }
    for (const k in chunks) {
      const c = chunks[k];
      if (c.P.length) { const g = merge(c.P); c.P.forEach(x => x.dispose()); const me = new T.Mesh(g, propMat); me.castShadow = me.receiveShadow = true; group.add(me); }
      if (c.E.length) { const g = merge(c.E); c.E.forEach(x => x.dispose()); group.add(new T.Mesh(g, emiMat)); }
    }

    /* --- light sources & emitters --- */
    const lights = [], emit = [];
    for (const s of m.lightSrc || []) {
      const tx = Math.floor(s.x / 16), ty = Math.floor(s.y / 16), ch = m.grid[ty][tx];
      if (ch === 't') { lights.push({ x: s.x, y: ty * 16 + 11, h: 18, col: '#ff9440', I: 1.0, r: 130, flick: 1 }); emit.push({ kind: 'fire', x: s.x, y: ty * 16 + 11, h: 16.5 }); }
      else if (ch === 'l') lights.push({ x: s.x, y: ty * 16 + 11, h: 11, col: '#ffbe70', I: 0.55, r: 90 });
      else if (ch === 'L') lights.push({ x: s.x, y: ty * 16 + 11, h: 11, col: '#ffbe70', I: 0.7, r: 100, lantern: tx + ',' + ty });
      else if (ch === 'x') { lights.push({ x: s.x, y: s.y, h: 6, col: '#ff6a24', I: 0.8, r: 90, flick: 2 }); emit.push({ kind: 'ruin', x: s.x, y: s.y, h: 4 }); }
    }
    for (let ty = 0; ty < m.h; ty++) for (let tx = 0; tx < m.w; tx++) if (m.grid[ty][tx] === 'W' && TC(tx, ty + 1) === '~') emit.push({ kind: 'foam', x: tx * 16 + 8, y: ty * 16 + 17, h: 0 });

    /* --- dynamic props --- */
    const dynGroup = new T.Group(); group.add(dynGroup);
    S.root.add(group);
    Wd = { m, group, dynGroup, groundTex, canvas, mats, propMat, emiMat, waterMat, fallMat, lights, emit, dyn: new Map(), dying: [], kMat: null, MW, MH };
    S.syncProps(true);
    return Wd;
  };

  /* ---------- dynamic props (breakables, boulders, chests, bars, plates, lanterns) ---------- */
  function propState(m, x, y, ch) {
    if (ch === 'C') return G.flags['chest_' + m.id + '_' + x + '_' + y] ? 1 : 0;
    if (ch === 'L') return m.lit && m.lit[x + ',' + y] ? 1 : 0;
    return 0;
  }
  function makeDyn(ch, x, y, st) {
    const g = new T.Group();
    if (ch === 'K') {
      if (!Wd.kMat) { Wd.kMat = S.patchCutout(new T.MeshLambertMaterial({ map: S.tex(objSprite('K', 0, 0).img) })); Wd.mats.push(Wd.kMat); }
      const me = new T.Mesh(Box(16, 18, 13), Wd.kMat); me.position.set(0, 9, -1.5); me.castShadow = me.receiveShadow = true; g.add(me);
    } else {
      const pg = propGeo(ch, ch === '"' || ch === 'U' ? (hash2(x, y) * 3) | 0 : 0, !!st);
      if (pg.geo) { const me = new T.Mesh(pg.geo, Wd.propMat); me.userData.shared = true; me.castShadow = ch !== '_'; me.receiveShadow = true; g.add(me); }
      if (pg.emi) { const me = new T.Mesh(pg.emi, Wd.emiMat); me.userData.shared = true; g.add(me); }
    }
    g.position.set(x * 16 + 8, 0, y * 16 + (ch === 'K' ? 8 : 11));
    if (ch === '"' || ch === 'U') g.rotation.y = hash2(y, x) * 6.28;
    Wd.dynGroup.add(g);
    return g;
  }
  S.syncProps = function (full) {
    if (!Wd) return;
    const m = Wd.m;
    if (full) {
      for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (DYN.indexOf(m.grid[y][x]) >= 0) Wd.dyn.set(x + ',' + y, null);
    }
    if (m.dyn) for (const k in m.dyn) if (!Wd.dyn.has(k)) Wd.dyn.set(k, null);
    for (const [k, rec] of Wd.dyn) {
      const [x, y] = k.split(',').map(Number), ch = tileAt(x, y), want = DYN.indexOf(ch) >= 0 ? ch : (m.grid[y][x] === '_' ? '_' : null);
      const st = want === '_' ? ((ch === 'O' || (G.pl && Math.floor(G.pl.x / 16) === x && Math.floor((G.pl.y - 2) / 16) === y)) ? 1 : 0) : want ? propState(m, x, y, want) : 0;
      if (rec && rec.ch === want && rec.st === st) continue;
      if (rec && rec.obj) {
        if (rec.ch === 'V' && !want) Wd.dying.push({ obj: rec.obj, t: 0 });
        else Wd.dynGroup.remove(rec.obj);
      }
      // a plate under a boulder: show both
      let obj = want ? makeDyn(want, x, y, st) : null;
      if (ch === 'O' && m.grid[y][x] === '_') { const pl = makeDyn('_', x, y, 1); if (obj) obj.add(pl), pl.position.set(0, 0, 0); else obj = pl; }
      Wd.dyn.set(k, { ch: want, st, obj, x, y });
    }
  };
  S.updateProps = function (dt) {
    if (!Wd) return;
    // boulder slides
    for (const [k, rec] of Wd.dyn) if (rec && rec.ch === 'O' && rec.obj) { rec.obj.position.set(rec.x * 16 + 8, 0, rec.y * 16 + 11); rec.obj.rotation.set(0, 0, 0); }
    for (const sl of G.slides || []) {
      const rec = Wd.dyn.get(sl.tx + ',' + sl.ty); if (!rec || !rec.obj) continue;
      const k = Math.min(1, sl.t / 0.22);
      rec.obj.position.set(lerp(sl.fx, sl.tx, k) * 16 + 8, 0, lerp(sl.fy, sl.ty, k) * 16 + 11);
      const w = Math.sin(k * Math.PI) * 0.35; rec.obj.rotation.x = (sl.ty - sl.fy) * w; rec.obj.rotation.z = -(sl.tx - sl.fx) * w;
    }
    for (const d of Wd.dying) { d.t += dt; d.obj.position.y = d.t * 50; d.obj.scale.y = Math.max(0.01, 1 - d.t * 1.4); if (d.t > 0.6) Wd.dynGroup.remove(d.obj); }
    Wd.dying = Wd.dying.filter(d => d.t <= 0.6);
  };
  S.disposeWorld = disposeWorld;
})();

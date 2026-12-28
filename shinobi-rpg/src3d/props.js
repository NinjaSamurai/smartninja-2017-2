// instanced interactive props (chests, pots, crates, gates...) and the dynamic light manager
import * as THREE from 'three';
import { mat, depthMat, U, NPL } from './glsl.js';
import { WU, archV, archF, TILE } from './world.js';
const MAX = 160, M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3(), EU = new THREE.Euler();
export class Props {
  constructor(eng) { this.e = eng; this.k = {}; const q = eng.Q.shq, d = '#define INST\n'; this.m = mat({ v: d + archV, f: d + archF, u: WU, shq: q, side: THREE.DoubleSide }); this.md = depthMat({ v: d + archV, u: WU, side: THREE.DoubleSide }); }
  set(n) { let o = this.k[n]; if (o) return o; const g = this.e.props.geo(n); if (!g) { return this.k[n] = { n: 0, none: 1 }; } const ig = new THREE.InstancedBufferGeometry(); for (const x in g.attributes) ig.setAttribute(x, g.attributes[x]); ig.setIndex(g.index); const X = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 16), 16), T = new THREE.InstancedBufferAttribute(new Float32Array(MAX * 4), 4); X.setUsage(THREE.DynamicDrawUsage); T.setUsage(THREE.DynamicDrawUsage); ig.setAttribute('aX', X); ig.setAttribute('aT', T); const a = new THREE.Mesh(ig, this.m), b = new THREE.Mesh(ig, this.md); for (const m of [a, b]) { m.frustumCulled = false; m.matrixAutoUpdate = false; } this.e.extra.add(a); this.e.extraSh.add(b); return this.k[n] = { ig, X, T, a, b, n: 0 }; }
  begin() { for (const k in this.k) this.k[k].n = 0; }
  add(n, x, y, z, o = {}) { const s = this.set(n); if (s.none || s.n >= MAX) return; const i = s.n++; EU.set(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ'); M4.compose(P.set(x, y, z), Q.setFromEuler(EU), S.setScalar(o.s || 1)); M4.toArray(s.X.array, i * 16); const t = s.T.array, c = o.c; t[i * 4] = c ? c[0] : 1; t[i * 4 + 1] = c ? c[1] : 1; t[i * 4 + 2] = c ? c[2] : 1; t[i * 4 + 3] = o.e || 0; }
  end() { for (const k in this.k) { const s = this.k[k]; if (s.none) continue; s.ig.instanceCount = s.n; s.a.visible = s.b.visible = s.n > 0; if (s.n) { for (const a of [s.X, s.T]) { a.clearUpdateRanges(); a.addUpdateRange(0, s.n * a.itemSize); a.needsUpdate = true; } } } }
  dispose() { for (const k in this.k) { const s = this.k[k]; if (s.none) continue; this.e.extra.remove(s.a); this.e.extraSh.remove(s.b); } this.k = {}; this.m.dispose(); this.md.dispose(); }
}
/* nearest-N point lights with smooth hand-over so nothing pops */
export class Lights {
  constructor() { this.s = Array.from({ length: NPL }, () => ({ id: null, k: 0, L: null })); this.tr = []; }
  flash(x, y, z, c, r, life, I = 1) { this.tr.push({ x, y, z, c, r, life, t: 0, I }); }
  reset() { for (const s of this.s) { s.id = null; s.k = 0; s.L = null; } this.tr = []; }
  update(dt, list, f, t) { // list: {id,x,y,z,c:[r,g,b],r,f(flicker)}
    for (const L of list) { L.d = Math.hypot(L.x - f.x, (L.z - f.z) * .85) - L.r * .5 + (L.pri || 0); } list.sort((a, b) => a.d - b.d); this.tr = this.tr.filter(o => (o.t += dt) < o.life); const nT = Math.min(3, this.tr.length); const want = new Map(); for (const L of list.slice(0, NPL - nT)) want.set(L.id, L);
    for (const s of this.s) { if (s.id != null && want.has(s.id)) { s.L = want.get(s.id); want.delete(s.id); s.k = Math.min(1, s.k + dt * 3); } else if (s.id != null) { s.k -= dt * 5; if (s.k <= 0) { s.id = null; s.k = 0; } } }
    for (const [id, L] of want) { const s = this.s.find(o => o.id == null); if (!s) break; s.id = id; s.L = L; s.k = L.d < -2 && this.warm ? .02 : this.warm ? .02 : 1; } this.warm = 1; let n = 0; const PL = U.uPL.value, PC = U.uPC.value;
    for (const o of this.tr.slice(-nT)) { const k = 1 - o.t / o.life; PL[n].set(o.x, o.y, o.z, o.r); PC[n].set(o.c[0], o.c[1], o.c[2]).multiplyScalar(k * k * o.I); n++; }
    for (const s of this.s) { if (s.id == null || n >= NPL) continue; const L = s.L, fl = L.f ? 1 - L.f * (.5 + .5 * Math.sin(t * 11.3 + L.x * 5.1) * Math.sin(t * 7.1 + L.z * 3.7)) * .55 - L.f * .12 * Math.sin(t * 23.7 + L.x) : 1; const j = L.f ? .035 : 0; PL[n].set(L.x + Math.sin(t * 9 + L.z) * j, L.y + Math.sin(t * 13 + L.x) * j, L.z + Math.cos(t * 8 + L.x) * j, L.r); PC[n].set(L.c[0], L.c[1], L.c[2]).multiplyScalar(fl * s.k * s.k); n++; } U.uPN.value = n;
  }
}

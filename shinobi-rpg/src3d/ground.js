// The ground is painted once, not every frame: eight blended layers go into a scrolling cache around the camera,
// a wall of blocks that wraps around, and the terrain shader only reads two textures back.
import * as THREE from 'three';
import { mat } from './glsl.js';
import { WU } from './world.js';
export const GB = 1.28, NX = 32, NZ = 20; // block size in metres, blocks across and down: 41 x 25.6 m
export const GU = { uC0: { value: null }, uC1: { value: null }, uCs: { value: new THREE.Vector4(1 / (GB * NX), 1 / (GB * NZ), 0, 0) } };
export class Ground {
  constructor(e, bakeF) {
    this.e = e; this.tag = new Float64Array(NX * NZ).fill(NaN); const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 0], 3)); g.setIndex([0, 1, 2, 1, 3, 2]); this.at = new THREE.InstancedBufferAttribute(new Float32Array(NX * NZ * 4), 4); this.at.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aB', this.at); g.instanceCount = 0;
    this.m = mat({ v: `in vec3 position; in vec4 aB; out vec2 vX; void main(){ vX=(aB.zw+position.xy)*${GB.toFixed(2)}; vec2 u=(aB.xy+position.xy)/vec2(${NX}.,${NZ}.); gl_Position=vec4(u*2.-1.,0.,1.); }`, f: bakeF, u: WU, defs: '#define TQ ' + (e.q > 0 ? 1 : 0) + '\n#define GK .8\n', shq: 0, depthTest: false, depthWrite: false, side: THREE.DoubleSide });
    this.me = new THREE.Mesh(g, this.m); this.me.frustumCulled = false; this.sc = new THREE.Scene(); this.sc.add(this.me); this.cam = new THREE.Camera(); this.v = new THREE.Vector3(); this.n = 0;
  }
  // texels per block follow the size of the picture
  size(px) { px = Math.min(this.e.Q.gpx, Math.max(32, Math.round(px / 8) * 8)); if (this.px === px) return; this.px = px; if (this.rt) this.rt.dispose(); this.rt = new THREE.WebGLRenderTarget(px * NX, px * NZ, { count: 2, type: THREE.UnsignedByteType, format: THREE.RGBAFormat, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, depthBuffer: false, generateMipmaps: false }); GU.uC0.value = this.rt.textures[0]; GU.uC1.value = this.rt.textures[1]; this.clear(); }
  clear() { this.tag.fill(NaN); }
  update(cam, y) {
    const c = cam.position, v = this.v; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { v.set(a, b, .5).unproject(cam).sub(c).normalize(); const t = (y - 1.2 - c.y) / Math.min(-.08, v.y); const X = c.x + v.x * t, Z = c.z + v.z * t; x0 = Math.min(x0, X); x1 = Math.max(x1, X); z0 = Math.min(z0, Z); z1 = Math.max(z1, Z); }
    let i0 = Math.floor(x0 / GB), i1 = Math.floor(x1 / GB), j0 = Math.floor(z0 / GB), j1 = Math.floor(z1 / GB); if (i1 - i0 >= NX) { const q = (i0 + i1 - NX + 1) >> 1; i0 = q; i1 = q + NX - 1; } if (j1 - j0 >= NZ) j0 = j1 - NZ + 1; // the near edge matters more than the far one
    const need = [], soon = [], look = (i, j, L) => { const si = ((i % NX) + NX) % NX, sj = ((j % NZ) + NZ) % NZ, k = sj * NX + si, id = i * 4096 + j; if (this.tag[k] !== id) L.push([si, sj, i, j, k, id]); };
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) look(i, j, need);
    if (!need.length) { const mx = i1 - i0 + 3 <= NX, mz = j1 - j0 + 3 <= NZ; if (mx) for (const i of [i0 - 1, i1 + 1]) for (let j = j0; j <= j1; j++) look(i, j, soon); if (mz) for (const j of [j0 - 1, j1 + 1]) for (let i = i0; i <= i1; i++) look(i, j, soon); } // one block ahead of the walk, a few at a time
    const L = need.length ? need : soon.slice(0, 6); if (!L.length) return; const r = this.e.r, a = this.at.array; const groups = new Map(); if (L.length > 90) groups.set(-1, L); else for (const b of L) { if (!groups.has(b[0])) groups.set(b[0], []); groups.get(b[0]).push(b); }
    this.rt.scissorTest = true; for (const [col, G] of groups) { let lo = NZ, hi = 0; G.forEach((b, i) => { a.set([b[0], b[1], b[2], b[3]], i * 4); lo = Math.min(lo, b[1]); hi = Math.max(hi, b[1]); this.tag[b[4]] = b[5]; }); if (col < 0) this.rt.scissor.set(0, 0, this.px * NX, this.px * NZ); else this.rt.scissor.set(col * this.px, lo * this.px, this.px, (hi - lo + 1) * this.px); this.at.needsUpdate = true; this.g.instanceCount = G.length; r.setRenderTarget(this.rt); r.render(this.sc, this.cam); this.n += G.length; }
  }
  dispose() { if (this.rt) this.rt.dispose(); this.m.dispose(); this.g.dispose(); this.rt = null; this.px = 0; }
}

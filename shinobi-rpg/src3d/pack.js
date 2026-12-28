// loader for the KGP1 container (see tools/assets/pack.py)
import * as THREE from 'three';
const TA = { f4: Float32Array, i2: Int16Array, u2: Uint16Array, i1: Int8Array, u1: Uint8Array, u4: Uint32Array };
export async function loadPack(url) {
  const r = await fetch(url); if (!r.ok) throw new Error('load ' + url + ' ' + r.status); return parsePack(await r.arrayBuffer());
}
export function parsePack(buf) {
  const dv = new DataView(buf); if (dv.getUint32(0, false) !== 0x4b475031) throw new Error('bad pack');
  const n = dv.getUint32(4, true), meta = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, n))), base = 8 + n;
  const arr = i => { const [t, off, len] = meta.arrays[i]; return new TA[t](buf, base + off, len); };
  const attr = i => { const [, , , k, norm] = meta.arrays[i]; return new THREE.BufferAttribute(arr(i), k, !!norm); };
  const geo = name => {
    const m = meta.meshes[name]; if (!m) return null; if (m._g) return m._g;
    const g = new THREE.BufferGeometry(), qp = arr(m.p), fp = new Float32Array(m.n * 3); for (let i = 0; i < m.n; i++) for (let k = 0; k < 3; k++) fp[i * 3 + k] = m.c[k] + qp[i * 4 + k] / 32767 * m.e; g.setAttribute('position', new THREE.BufferAttribute(fp, 3));
    if (m.no != null) g.setAttribute('normal', attr(m.no)); if (m.uv != null) g.setAttribute('uv', attr(m.uv)); if (m.co != null) g.setAttribute('color', attr(m.co));
    if (m.w != null) { g.setAttribute('aW', attr(m.w)); const j = attr(m.j); j.normalized = false; g.setAttribute('aJ', j); } if (m.m != null) { const q = attr(m.m); q.normalized = false; g.setAttribute('aM', q); }
    g.setIndex(new THREE.BufferAttribute(arr(m.i), 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(...m.c), m.e * 1.8); g.userData = m; m._g = g;
    const lod = i => { if (i == null) return null; const q = new THREE.BufferGeometry(); for (const k in g.attributes) q.setAttribute(k, g.attributes[k]); q.setIndex(new THREE.BufferAttribute(arr(i), 1)); q.boundingSphere = g.boundingSphere; q.userData = m; return q; }; g.l1 = lod(m.i1); g.l2 = lod(m.i2); return g;
  };
  return { meta, arr, attr, geo };
}

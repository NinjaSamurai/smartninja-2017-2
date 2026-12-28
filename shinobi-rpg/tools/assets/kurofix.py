"""Kuro's curled tail showed its pale underside to the sky and read as a tan block from above: darken it, slim it. Patches beasts.kgp in place (once)."""
import json, struct, sys, numpy as np
f = sys.argv[1]; b = bytearray(open(f, 'rb').read()); n = struct.unpack('<I', b[4:8])[0]; m = json.loads(b[8:8 + n]); base = 8 + n; T = {'f4': np.float32, 'i2': np.int16, 'u2': np.uint16, 'i1': np.int8, 'u1': np.uint8, 'u4': np.uint32}
def A(i): t, o, k, c, _ = m['arrays'][i]; return np.frombuffer(b, T[t], k, base + o).reshape(-1, c)
if m.get('kurofix'): sys.exit('already done')
for name, q in m['meshes'].items():
    if not name.startswith('kuro'): continue
    print(name, [k for k in q]); 
q = m['meshes']['kuro']; rg = q['rig']; ti = [i for i, r in enumerate(rg) if r['r'].startswith('ta')]; todo = [q] + [l for l in (q.get('lod') or q.get('lods') or []) if isinstance(l, dict)]
for l in todo:
    P = A(l.get('p', q['p'])); J = A(l.get('j', q['j'])); W = A(l.get('w', q['w'])); M = A(l.get('m', q['m'])); C = A(l.get('co', q['co'])); w = (W * np.isin(J, ti)).sum(1) / 255.; t = w > .45; r = np.random.RandomState(3); c = np.array(l.get('c', q['c'])); e = l.get('e', q['e'])
    X = P[:, :3] / 32767. * e + c; best = np.full(len(X), 9.); near = np.zeros_like(X)
    for i in ti:
        a, z = np.array(rg[i]['h']), np.array(rg[i]['t']); d = z - a; u = np.clip(((X - a) @ d) / (d @ d), 0, 1); p = a + u[:, None] * d; k = np.linalg.norm(X - p, axis=1); s = k < best; best[s] = k[s]; near[s] = p[s]
    X2 = np.where(t[:, None], near + (X - near) * (1 - .26 * np.clip((w[:, None] - .45) / .4, 0, 1)), X); P[:, :3] = np.round(np.clip((X2 - c) / e, -1, 1) * 32767); pale = t & (M[:, 1] == 2); keep = pale & (r.rand(len(P)) < .10); M[pale & ~keep, 1] = 0; print('tail', t.sum(), 'pale', pale.sum(), 'kept', keep.sum())
m['kurofix'] = 1; j = json.dumps(m, separators=(',', ':')).encode(); j += b' ' * ((-len(j)) % 4); open(f, 'wb').write(b'KGP1' + struct.pack('<I', len(j)) + j + bytes(b[base:]))

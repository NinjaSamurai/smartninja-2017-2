"""Tiny binary container: u32 'KGP1', u32 jsonLen, json, padded typed blobs. Quantised by us, zip-compressed by the APK."""
import json, struct, numpy as np
T = {'f4': np.float32, 'i2': np.int16, 'u2': np.uint16, 'i1': np.int8, 'u1': np.uint8, 'u4': np.uint32}
class Pack:
    def __init__(s): s.meta = {'arrays': []}; s.blobs = []; s.off = 0
    def arr(s, a, t, n=1, norm=False):
        a = np.ascontiguousarray(np.asarray(a).astype(T[t])); b = a.tobytes(); pad = (-len(b)) % 4
        s.meta['arrays'].append([t, s.off, int(a.size), n, int(norm)]); s.blobs.append(b + b'\0' * pad); s.off += len(b) + pad
        return len(s.meta['arrays']) - 1
    def mesh(s, name, P, I, N=None, UV=None, C=None, W=None, J=None, M=None, extra=None):
        """P float (n,3); quantised to i16 inside bbox"""
        P = np.asarray(P, float); lo, hi = P.min(0), P.max(0); c = (lo + hi) / 2; e = np.maximum((hi - lo) / 2, 1e-5).max()
        m = {'c': c.round(6).tolist(), 'e': float(e), 'p': s.arr(np.c_[np.round((P - c) / e * 32767), np.zeros(len(P))], 'i2', 4, True), 'n': len(P)}
        if N is not None: m['no'] = s.arr(np.c_[np.round(np.asarray(N) * 127), np.zeros(len(P))], 'i1', 4, True)
        if UV is not None: m['uv'] = s.arr(np.asarray(UV, np.float32), 'f4', 2)
        if C is not None: C = np.asarray(C); C = np.c_[C, np.ones(len(C))] if C.shape[1] == 3 else C; m['co'] = s.arr(np.round(np.clip(C, 0, 1) * 255), 'u1', 4, True)
        if W is not None:      # exact sums: 1/255 missing means 13 cm of tear at the far end of a map
            q = np.round(np.asarray(W) * 255); q[np.arange(len(q)), q.argmax(1)] += 255 - q.sum(1); m['w'] = s.arr(q, 'u1', 4, True); m['j'] = s.arr(J, 'u1', 4)
        if M is not None: m['m'] = s.arr(np.asarray(M).reshape(-1), 'u1', np.asarray(M).reshape(len(P), -1).shape[1])
        I = np.asarray(I).reshape(-1); m['i'] = s.arr(I, 'u2' if len(P) < 65536 else 'u4')
        if extra: m.update(extra)
        s.meta.setdefault('meshes', {})[name] = m
    def write(s, path):
        j = json.dumps(s.meta, separators=(',', ':')).encode(); j += b' ' * ((-len(j)) % 4)
        open(path, 'wb').write(b'KGP1' + struct.pack('<I', len(j)) + j + b''.join(s.blobs))

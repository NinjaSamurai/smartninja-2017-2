"""Character kit: body regions, draped shells, belts, armour lames, hair clumps -> one skinned low-poly mesh with baked AO + hi-res normals."""
import sys, time, math, numpy as np, bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from garment import *
import skel, mhlib as mh
BN = skel.BN; bi = {b: i for i, b in enumerate(BN)}
MAT = dict(skin=0, linen=1, silk=2, leather=3, lacquer=4, metal=5, straw=6, hair=7, wood=8, eye=9, cord=10, fur=11)

def vnormals(V, F):
    T = tri(F); a, b, c = V[T[:, 0]], V[T[:, 1]], V[T[:, 2]]; n = np.cross(b - a, c - a); N = np.zeros_like(V)
    for k in range(3): np.add.at(N, T[:, k], n)
    return N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-12)
def tri(F):
    o = []
    for f in F:
        for k in range(1, len(f) - 1): o.append((f[0], f[k], f[k + 1]))
    return np.array(o, int).reshape(-1, 3)
def edges(F):
    e = set()
    for f in F:
        for a, b in zip(f, list(f[1:]) + [f[0]]): e.add((min(a, b), max(a, b)))
    return np.array(sorted(e), int)
def laplace(X, E, it=10, lam=0.5, fixed=None):
    X = X.copy(); n = len(X); d = np.zeros(n); np.add.at(d, E[:, 0], 1); np.add.at(d, E[:, 1], 1); d = np.maximum(d, 1)[:, None] if X.ndim > 1 else np.maximum(d, 1)
    for _ in range(it):
        s = np.zeros_like(X); np.add.at(s, E[:, 0], X[E[:, 1]]); np.add.at(s, E[:, 1], X[E[:, 0]]); Y = X + lam * (s / d - X)
        if fixed is not None: Y[fixed] = X[fixed]
        X = Y
    return X
def subdivide(V, F, n=1):
    if n <= 0: return V, F
    o = mkobj('sd', V, F); m = o.modifiers.new('s', 'SUBSURF'); m.levels = n; m.render_levels = n; r = verts(o, True); r = (r[0].copy(), r[1]); bpy.data.objects.remove(o); return r
def decimate(V, F, target):
    T = tri(F)
    if len(T) <= target: return V, T
    o = mkobj('dc', V, T); m = o.modifiers.new('d', 'DECIMATE'); m.ratio = target / len(T); r = verts(o, True); r = (r[0].copy(), tri(r[1])); bpy.data.objects.remove(o); return r
def bvh_of(V, F): return BVHTree.FromPolygons([Vector(v) for v in V], [tuple(int(i) for i in f) for f in F])

class Part:
    def __init__(s, V, F, mat, slot, budget=None, tint=None, W=None, two=False, ao=1.0, name='', hard=False, sway=None):
        s.V, s.F, s.mat, s.slot, s.budget, s.tint, s.W, s.two, s.ao, s.name, s.hard, s.sway = np.asarray(V, float), [tuple(f) for f in F], mat, slot, budget, tint, W, two, ao, name, hard, sway

class Char:
    def __init__(s, seed=1, flat=0, **kw):
        s.B = Body(**kw)
        if flat:       # a kosode is worn bound and flat: the front falls straight from the collarbone to the waist
            V = s.B.V; yt, yw = s.B.j('neck_01')[1] - .075, s.B.j('spine_01')[1] + .03; f = (np.abs(V[:, 0]) < .19) & (V[:, 1] < yt + .02) & (V[:, 1] > yw - .17) & (V[:, 2] > 0); k = np.abs(V[:, 0]) < .025
            zt, zw = V[f & k & (np.abs(V[:, 1] - yt) < .02), 2].max(), V[f & k & (np.abs(V[:, 1] - yw) < .02), 2].max(); zl = zt + (zw - zt) * np.clip((yt - V[:, 1]) / (yt - yw), 0, 1) + .012 - V[:, 0] ** 2 * 1.4 - .022 * smoothstep(yw + .06, yw - .02, V[:, 1]) + .5 * smoothstep(yw - .10, yw - .17, V[:, 1]); fill = flat * smoothstep(.150, .095, np.abs(V[:, 0])) * smoothstep(yw - .03, yw + .04, V[:, 1]) * smoothstep(yt + .01, yt - .05, V[:, 1]) * (V[:, 2] > .02); V[f, 2] = np.where(V[f, 2] > zl[f], V[f, 2] + (zl[f] - V[f, 2]) * flat, V[f, 2] + (zl[f] - V[f, 2]) * fill[f]); s.B.bvh = bvh_of(V, s.B.F)
        s.A = skel.weights(); s.parts = []; s.rs = np.random.RandomState(seed); s.bind = skel.bind(s.B)
        s.N = vnormals(s.B.V, s.B.F); s.body_o = mkobj('body', s.B.V, s.B.F); s.body_bvh = s.B.bvh; s.colliders = [s.body_o]
        B = s.B; A = s.A
        g = lambda *n: sum(A[:, bi[x]] for x in n)
        s.wArm = {q: g(*[f'{b}_{q}' for b in ('upperarm', 'lowerarm', 'hand', 'thumb_01', 'thumb_02', 'middle_01', 'middle_02', 'middle_03')]) for q in 'lr'}
        s.wLeg = {q: g(*[f'{b}_{q}' for b in ('thigh', 'calf', 'foot', 'ball')]) for q in 'lr'}
        s.wHead = g('Head'); s.wNeck = g('neck_01')
        P = B.V
        def param(p0, p1, p2):   # 0..1 along two segments
            d1, d2 = p1 - p0, p2 - p1; l1, l2 = np.linalg.norm(d1), np.linalg.norm(d2)
            t1 = np.dot(P - p0, d1) / l1; t2 = np.dot(P - p1, d2) / l2
            return np.where(t2 > 0, l1 + t2, np.minimum(t1, l1)) / (l1 + l2)
        s.tArm = np.where(P[:, 0] > 0, param(B.j('upperarm_l'), B.j('lowerarm_l'), B.j('hand_l')), param(B.j('upperarm_r'), B.j('lowerarm_r'), B.j('hand_r')))
        s.La = np.linalg.norm(B.j('lowerarm_l') - B.j('upperarm_l')) + np.linalg.norm(B.j('hand_l') - B.j('lowerarm_l')); s.Ll = np.linalg.norm(B.j('calf_l') - B.j('thigh_l')) + np.linalg.norm(B.j('foot_l') - B.j('calf_l'))
        s.tLeg = np.where(P[:, 0] > 0, param(B.j('thigh_l'), B.j('calf_l'), B.j('foot_l')), param(B.j('thigh_r'), B.j('calf_r'), B.j('foot_r')))
        s.arm = s.wArm['l'] + s.wArm['r']; s.leg = s.wLeg['l'] + s.wLeg['r']
        s.yW = B.j('spine_01')[1] + 0.02           # waist (obi) height
        s.yC = B.j('spine_03')[1]; s.yN = B.j('neck_01')[1]; s.yH = B.j('head')[1]

    # ---- body-region shells
    def region(s, keep):
        """keep: bool per vertex -> submesh (V idx, faces). Float fields (>0 inside, metres) are trimmed exactly on the zero line."""
        if keep.dtype != bool:
            f = keep; P = s.B.V; Fk = [q for q in s.B.F if any(f[i] > 0 for i in q)]; u = sorted({i for q in Fk for i in q}); m = {a: k for k, a in enumerate(u)}
            V = P[u].copy(); acc = {}
            for q in Fk:
                n = len(q)
                for a in range(n):
                    i, j = q[a], q[(a + 1) % n]
                    for x, y in ((i, j), (j, i)):
                        if f[x] <= 0 < f[y]: t = -f[x] / (f[y] - f[x]); acc.setdefault(x, []).append((t, P[x] + (P[y] - P[x]) * t))
            for x, l in acc.items(): V[m[x]] = np.mean([p for _, p in l], 0)
            bad = {x for x in u if f[x] <= 0 and x not in acc}      # corners reached only diagonally
            for x in bad:
                nb = [V[m[y]] for q in Fk if x in q for y in q if y != x and y not in bad]; V[m[x]] = np.mean(nb, 0)
            s._trim = V; return np.array(u, int), [tuple(m[i] for i in q) for q in Fk]
        s._trim = None
        F = [f for f in s.B.F if all(keep[i] for i in f)]; u = sorted({i for f in F for i in f}); m = {a: k for k, a in enumerate(u)}
        return np.array(u, int), [tuple(m[i] for i in f) for f in F]
    def shell(s, keep, off, mat, slot, budget, sub=1, smooth=6, sim=None, pin=None, name='', tint=None, minoff=0.006, wsmooth=8, collide=True, two=True, thick=0):
        """off(idx)->offset metres; pin(V, tl)->0..1 weights; sim: dict(frames, bending, ...)"""
        u, F = s.region(keep); V = s.B.V[u] if s._trim is None else s._trim; N = s.N[u]; o = off(u); W = s.A[u]
        E = edges(F); d = laplace(o, E, 4); N2 = laplace(N, E, 6); N2 /= np.linalg.norm(N2, axis=1, keepdims=True)
        V = V + N2 * d[:, None]; bd = boundary(F, len(V)); V = laplace(V, E, smooth, 0.5, fixed=bd)
        ex = [V, F]; pw = pin(u) if pin is not None else None
        V2, F2 = subdivide(V, F, sub); s.pushout(V2, minoff)
        src = bvh_of(V, F)
        def carry(X):    # interpolate per-vertex data of the coarse shell to the subdivided one
            return interp(src, V, F, X, V2)
        if sim is not None:
            ob = mkobj('g_' + name, V2, F2); p = carry(pw) if pw is not None else None
            V2 = cloth(ob, s.colliders, None if p is None else np.where(p > 0.05, np.clip(p, 0, 1), 0), **sim); s.pushout(V2, minoff)
            if collide: s.colliders.append(ob)
        W2 = carry(W); E2 = edges(F2); W2 = laplace(W2, E2, wsmooth)
        p = Part(V2, F2, mat, slot, budget, tint, W2, two, name=name); s.parts.append(p); return p
    def pushout(s, V, d, bvh=None):
        b = bvh or s.body_bvh
        for i, v in enumerate(V):
            h = b.find_nearest(Vector(v), 0.12)
            if h[0] is None: continue
            n = h[1]; e = (Vector(v) - h[0]).dot(n)
            if e < d: V[i] = v + np.array(n) * (d - e)
    def bodyW(s, V, smooth=0, F=None):
        W = interp(s.body_bvh, s.B.V, s.B.F, s.A, V)
        if smooth and F is not None: W = laplace(W, edges(F), smooth)
        return W
    def outer_bvh(s, names=None):
        V, F, k = [s.B.V], [tuple(f) for f in s.B.F], len(s.B.V)
        for p in s.parts:
            if names is None or p.name in names: V.append(p.V); F += [tuple(i + k for i in f) for f in p.F]; k += len(p.V)
        return bvh_of(np.concatenate(V), F)
    def rad(s, c, u, bvh, rmax=0.5, first=True):
        c = Vector(c); d = Vector(u).normalized(); t = 0; o = c; last = 0.0
        for _ in range(12):
            h = bvh.ray_cast(o, d, rmax - t)
            if h[0] is None: break
            t += h[3]; last = t; o = h[0] + d * 1e-4; t += 1e-4
        return last
    def rings(s, cs, prof, n=48, bvh=None, up=None, rmax=0.26, smooth=6, tilt=None, clamp=0):
        """horizontal-ish rings about centres cs (m,3), radii = outer skin + prof(i, th). returns V,F"""
        m = len(cs); R = np.zeros((m, n)); bvh = bvh or s.outer_bvh(); up = np.array([0, 1., 0]) if up is None else up
        fz = np.array([0, 0, 1.]); fx = np.cross(up, fz); fx /= np.linalg.norm(fx); fz = np.cross(fx, up)
        D = [(fz * math.cos(k / n * TAU) + fx * math.sin(k / n * TAU)) for k in range(n)]
        for i in range(m):
            for k in range(n): R[i, k] = s.rad(cs[i], D[k], bvh, rmax)
        if clamp: lim = np.median([np.roll(R, q, 1) for q in range(-clamp, clamp + 1)], 0); R = np.where(R > lim * 1.10, lim, R); R = np.minimum(R, np.median(R, 0, keepdims=True) * 1.12)      # a sleeve that hangs past is not the waist
        for _ in range(smooth): R = np.maximum(R, (np.roll(R, 1, 1) + np.roll(R, -1, 1)) / 2 * 0.5 + R * 0.5) if _ < 2 else (np.roll(R, 1, 1) + np.roll(R, -1, 1) + 2 * R) / 4
        V = np.array([cs[i] + D[k] * (R[i, k] + prof(i, k / n * TAU)) + (up * tilt(i, k / n * TAU) if tilt else 0) for i in range(m) for k in range(n)])
        F = [(i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k) for i in range(m - 1) for k in range(n)]
        return V, F
    def add(s, V, F, mat, slot, bone=None, W=None, **k):
        V = np.asarray(V, float)
        if bone is not None: W = np.zeros((len(V), len(BN))); W[:, bi[bone]] = 1
        p = Part(V, F, mat, slot, W=W, **k); s.parts.append(p); return p

    # ---- final assembly
    def finish(s, aorays=40, aodist=0.35, body_ao_only=False):
        out = dict(P=[], N=[], C=[], L=[], M=[], W=[], J=[], I=[]); k = 0; lo = []
        for p in s.parts:
            V, T = decimate(p.V, p.F, p.budget) if p.budget else (p.V, tri(p.F))
            hb = bvh_of(p.V, p.F); HN = vnormals(p.V, p.F)
            N = vnormals(V, T) if getattr(p, 'N', None) is None else p.N
            if not p.hard and p.budget:
                N2 = interp(hb, p.V, p.F, HN, V); N2 /= np.linalg.norm(N2, axis=1, keepdims=True) + 1e-9; N = np.where((N2 * N).sum(1, keepdims=True) > 0.2, N2, N)
            W = interp(hb, p.V, p.F, p.W, V) if p.W is not None else s.bodyW(V)
            sw = interp(hb, p.V, p.F, p.sway[:, None] if p.sway.ndim == 1 else p.sway, V)[:, 0] if p.sway is not None else np.zeros(len(V))
            lo.append([V, T, N, W, p, sw])
        allV = np.concatenate([l[0] for l in lo]); off = np.cumsum([0] + [len(l[0]) for l in lo]); allT = np.concatenate([l[1] + off[i] for i, l in enumerate(lo)])
        b = bvh_of(allV, allT); rs = np.random.RandomState(7); D = rs.normal(size=(aorays, 3)); D /= np.linalg.norm(D, axis=1, keepdims=True)
        for l in lo:
            V, T, N, W, p, sw = l; ao = np.ones(len(V))
            for i in range(len(V)):
                n = N[i]; d = D * np.sign(D @ n)[:, None]; w = d @ n; o = Vector(V[i] + n * 0.004); h = 0; tw = 0
                for q in range(aorays):
                    r = b.ray_cast(o, Vector(d[q]), aodist); tw += w[q]
                    if r[0] is not None: h += w[q] * (1 - (r[3] / aodist) ** 1.0)
                ao[i] = 1 - h / tw
            ao = np.clip(ao * p.ao, 0, 1) ** 1.15
            if len(V) > 30: ao = laplace(ao, edges([tuple(t) for t in T]), 1)
            c = p.tint(V, N) if callable(p.tint) else np.tile(np.array(p.tint if p.tint is not None else (1, 1, 1), float), (len(V), 1))
            Q, J = skel.top4(W)
            mm = np.c_[np.full(len(V), MAT[p.mat]), np.full(len(V), p.slot), np.clip(sw * 255, 0, 255), np.full(len(V), 255 if p.two else 0)]
            nT = T; uv = getattr(p, 'UV', None); fc = uv is not None; hr = getattr(p, 'hair', False)
            if fc: uv = uv(V) if callable(uv) else uv; mm[:, 3] = (131 if getattr(p, 'hang', False) else 130) if hr else 128
            if p.name == 'eye': mm[:, 3] = 129
            if hr and getattr(p, 'edge', None) is not None: mm[:, 3] = 132; mm[:, 2] = np.clip(p.edge(V), 0, 1) * 255      # how far inside the hairline: the shader frays the border with it
            out['P'].append(V); out['N'].append(N); out['L'].append((uv[:, [0, 0, 0]] * 0 + .5 if hr else np.c_[uv, uv[:, :1] * 0 + .5]) if fc else np.clip(c * .5, 0, 1)); out['C'].append(np.c_[pack_uv(uv) if fc else c * 0.5, ao]); out['M'].append(mm); out['W'].append(Q); out['J'].append(J); out['I'].append(nT + k); k += len(V)
        return {a: np.concatenate(b) for a, b in out.items()}
    def write(s, pk, name, **kw):
        d = s.finish(**kw); inv = np.linalg.inv(s.bind)
        pk.mesh(name, d['P'], d['I'], N=d['N'], C=d['C'], W=d['W'], J=d['J'], M=d['M'], extra={'inv': [round(float(x), 6) for x in inv.transpose(0, 2, 1).reshape(-1)], 'height': float(s.B.H), 'leg': float(s.B.j('pelvis')[1])})
        print(name, 'verts', len(d['P']), 'tris', len(d['I'])); return d

def pack_uv(U):
    """two 12-bit texture coordinates in the three colour bytes"""
    q = np.clip(np.round(U * 4095), 0, 4095).astype(int); return np.stack([q[:, 0] >> 4, (q[:, 0] & 15) << 4 | q[:, 1] >> 8, q[:, 1] & 255], 1) / 255.
def boundary(F, n):
    from collections import Counter
    c = Counter()
    for f in F:
        for a, b in zip(f, list(f[1:]) + [f[0]]): c[(min(a, b), max(a, b))] += 1
    m = np.zeros(n, bool)
    for (a, b), k in c.items():
        if k == 1: m[a] = m[b] = True
    return m
def interp(bvh, V, F, X, Q):
    """interpolate vertex data X (n,...) at nearest surface points for queries Q (inverse-distance inside the hit face)"""
    X = np.asarray(X, float); one = X.ndim == 1; X = X[:, None] if one else X; out = np.zeros((len(Q), X.shape[1]))
    for i, q in enumerate(Q):
        h = bvh.find_nearest(Vector(q))
        f = F[h[2]]; p = np.array(h[0]); d = np.linalg.norm(V[list(f)] - p, axis=1); w = 1 / (d ** 2 + 1e-8); w /= w.sum(); out[i] = w @ X[list(f)]
    return out[:, 0] if one else out

# ---- small solid builders
def sweep(path_, rad, n=8, up=None, cap=True, flat=1.0, twist=0):
    P = np.asarray(path_, float); m = len(P); V = []; F = []
    ref = np.array(up if up is not None else [0, 0, 1.0]); 
    for i in range(m):
        t = P[min(i + 1, m - 1)] - P[max(i - 1, 0)]; t /= np.linalg.norm(t) + 1e-9; u = ref - t * np.dot(ref, t)
        if np.linalg.norm(u) < 1e-3: u = np.array([1., 0, 0]) - t * t[0]
        u /= np.linalg.norm(u); w = np.cross(t, u); r = rad[i] if hasattr(rad, '__len__') else rad
        for k in range(n):
            a = k / n * TAU + twist * i; V.append(P[i] + u * math.cos(a) * r * flat + w * math.sin(a) * r)
    for i in range(m - 1):
        for k in range(n): F.append((i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k))
    if cap: F.append(tuple(range(n))[::-1]); F.append(tuple((m - 1) * n + k for k in range(n)))
    return np.array(V), F
def grid(fn, nu, nv, thick=0.0, closed=False):
    """fn(u,v)->pos; double-sided plate with thickness along its normal"""
    V = np.array([fn(i / (nu - 1), j / (nv - 1)) for i in range(nu) for j in range(nv)], float)
    F = [(i * nv + j, (i + 1) * nv + j, (i + 1) * nv + j + 1, i * nv + j + 1) for i in range(nu - 1) for j in range(nv - 1)]
    if thick:
        N = vnormals(V, F); n = len(V); V = np.concatenate([V + N * thick / 2, V - N * thick / 2]); F2 = F + [tuple(i + n for i in f[::-1]) for f in F]
        rim = [i * nv for i in range(nu)] + [(nu - 1) * nv + j for j in range(1, nv)] + [i * nv + nv - 1 for i in range(nu - 2, -1, -1)] + list(range(nv - 2, 0, -1))
        for a, b in zip(rim, rim[1:] + rim[:1]): F2.append((a, b, b + n, a + n))
        F = F2
    return V, F
def merge(*vf):
    V, F, k = [], [], 0
    for v, f in vf: V.append(np.asarray(v)); F += [tuple(int(i) + k for i in q) for q in f]; k += len(v)
    return np.concatenate(V), F

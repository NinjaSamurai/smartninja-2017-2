"""A roadside Jizō: a shaved head, long ears, a robe worn soft by rain, two hands held together, standing on a lotus block. One mesh for the bake and the props."""
import math, numpy as np
def nets(f, lo, hi, h):
    lo, hi = np.array(lo, float), np.array(hi, float); n = np.ceil((hi - lo) / h).astype(int) + 1; ax = [lo[i] + h * np.arange(n[i]) for i in range(3)]; X = np.stack(np.meshgrid(*ax, indexing='ij'), -1); D = f(X); S = D < 0
    c = np.array([[i, j, k] for i in (0, 1) for j in (0, 1) for k in (0, 1)]); W = np.stack([D[i:n[0] - 1 + i, j:n[1] - 1 + j, k:n[2] - 1 + k] for i, j, k in c], -1); m = (W < 0).any(-1) & (W >= 0).any(-1); idx = -np.ones(m.shape, int); idx[m] = np.arange(m.sum()); w = W[m]; sm = np.zeros((len(w), 3)); ct = np.zeros(len(w))
    for a in range(8):
        for b in range(a + 1, 8):
            if np.abs(c[a] - c[b]).sum() != 1: continue
            q = (w[:, a] < 0) != (w[:, b] < 0); t = np.where(q, w[:, a] / np.where(q, w[:, a] - w[:, b], 1), 0); sm += q[:, None] * (c[a] + t[:, None] * (c[b] - c[a])); ct += q
    P = lo + h * (np.argwhere(m) + sm / ct[:, None]); F = []
    for a in range(3):
        u, v = (a + 1) % 3, (a + 2) % 3; s0 = np.take(S, range(0, n[a] - 1), a); s1 = np.take(S, range(1, n[a]), a); e = np.argwhere(s0 != s1); e = e[(e[:, u] > 0) & (e[:, v] > 0) & (e[:, u] < n[u] - 1) & (e[:, v] < n[v] - 1)]; ins = s0[tuple(e.T)]; du, dv = np.eye(3, dtype=int)[u], np.eye(3, dtype=int)[v]; g_ = lambda q: idx[tuple(q.T)]; A, B, C, E = g_(e - du - dv), g_(e - dv), g_(e), g_(e - du); f0 = np.r_[np.c_[A, B, C], np.c_[A, C, E]]; ii = np.r_[ins, ins]; F.append(np.where(ii[:, None], f0, f0[:, ::-1]))
    F = np.concatenate(F); e = 1e-3; N = np.stack([f(P + e * np.eye(3)[i]) - f(P - e * np.eye(3)[i]) for i in range(3)], -1); return P, N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-9), F
ell = lambda X, c, r: (lambda q, r: (lambda k0, k1: k0 * (k0 - 1) / np.maximum(k1, 1e-9))(np.linalg.norm(q / r, axis=-1), np.linalg.norm(q / r ** 2, axis=-1)))(X - np.array(c), np.array(r))
def cap(X, a, b, ra, rb): a, b = np.array(a, float), np.array(b, float); t = np.clip(((X - a) @ (b - a)) / ((b - a) @ (b - a)), 0, 1); return np.linalg.norm(X - a - t[..., None] * (b - a), axis=-1) - (ra + (rb - ra) * t)
def smin(a, b, k): h = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b * (1 - h) + a * h - k * h * (1 - h)
smax = lambda a, b, k: -smin(-a, -b, k)
def body(X, slim=1.):
    x, y, z = X[..., 0], X[..., 1], X[..., 2]; Y = np.stack([np.abs(x), y, z], -1); an = np.arctan2(x, z)
    # robe: a slightly flattened bell, folds falling from the arms
    t = np.clip((y - .16) / .58, 0, 1); rb = (.168 - .055 * t + .050 * np.sin(np.pi * np.clip((y - .42) / .40, 0, 1)) ** 1.5) * slim; fold = .0075 * np.cos(an * 9 + 1.2 * np.sin(y * 9)) * (1 - t) * (z > -.03); d = np.sqrt((x) ** 2 + (z / .82) ** 2) - rb - fold; d = np.maximum(d, np.maximum(.10 - y, y - .74)) * .8; d = smin(d, ell(X, (0, .70, -.005), (.165 * slim, .085, .118)), .05)
    d = smin(d, cap(Y, (.150 * slim, .665, .0), (.165 * slim, .52, .045), .052, .060), .03); d = smin(d, cap(Y, (.165 * slim, .52, .045), (.035, .545, .140), .056, .032), .025); d = smin(d, cap(Y, (.120, .50, .075), (.105, .30, .085), .040, .020), .03)      # upper arm, forearm, hanging sleeve
    d = smin(d, cap(Y, (.017, .555, .150), (.013, .625, .152), .020, .012), .008)      # hands, palm to palm
    d = smax(d, -(np.abs(np.sqrt(x ** 2 + ((z - .02) / .9) ** 2) - .11) * .0 + np.abs(y - .70 + np.abs(x) * 1.15) - .006) - (z < .05) * 9, .006)      # the crossed collar is a groove
    d = smin(d, cap(X, (0, .74, 0), (0, .82, .006), .062, .056), .025); d = smin(d, ell(X, (0, .915, .004), (.103, .128, .108)), .02); d = smin(d, ell(X, (0, .865, .040), (.078, .060, .062)), .03)      # neck, skull, soft jaw
    d = smin(d, ell(Y, (.104, .895, -.004), (.013, .050, .022)), .008)      # long ears
    d = smin(d, cap(X, (0, .925, .108), (0, .890, .120), .008, .013), .012); d = smin(d, cap(Y, (.018, .932, .104), (.052, .934, .090), .007, .005), .012)      # nose and brow
    d = smax(d, -cap(Y, (.022, .913, .115), (.052, .910, .099), .0058, .0045), .006); d = smax(d, -cap(Y, (.0, .8635, .1165), (.021, .866, .110), .0050, .0036), .006)      # lowered eyes, a small mouth
    pet = .020 * np.abs(np.cos(an * 5)); L = np.maximum(np.sqrt(x ** 2 + (z / .92) ** 2) - .175 - pet - .030 * np.sin(np.clip((y - .03) / .12, 0, 1) * np.pi), np.maximum(.005 - y, y - .145)) * .8; return smin(d, L, .012)
_c = {}
def mesh(slim=1., tris=3400):
    """sculpted at 9 mm, then thinned: the face keeps its triangles, the back gives them up"""
    if slim in _c: return _c[slim]
    from lod import simplify; P, N, F = nets(lambda X: body(X, slim), (-.27, -.01, -.24), (.27, 1.08, .24), .0085); V = np.ascontiguousarray(P, np.float32); w = np.where((P[:, 1] > .82) & (P[:, 2] > .04), 2.2, 1.)[:, None]; A = np.ascontiguousarray(N * w, np.float32)
    D = simplify(np.ascontiguousarray(F.reshape(-1), np.uint32), V, A, np.full(3, .05, np.float32), tris, .05); u, k = np.unique(D, return_inverse=True); _c[slim] = P[u], N[u], k.reshape(-1, 3); print('jizo', len(u), len(D) // 3); return _c[slim]
def jizo(g, x=0., z=0., y=0., k=1., yaw=0., lean=0., bib=1, seed=0, base=True, offer=True):
    """bib: 0 none, 1 small cloth bib, 2 bib and knitted cap"""
    r = np.random.RandomState(seed); cy, sy, cl, sl = math.cos(yaw), math.sin(yaw), math.cos(lean), math.sin(lean); R = np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]]) @ np.array([[cl, -sl, 0], [sl, cl, 0], [0, 0, 1]]); O = np.array((x, y, z), float); T = lambda P: P @ R.T * k + O + (0, .13 * k if base else 0, 0)
    if base: g.box((x, y + .06 * k, z), (.52 * k, .15 * k, .46 * k), 'rock', .03, ry=yaw + r.uniform(-.06, .06), tint=(.92, .94, .88))
    P, N, F = mesh([1., .93, 1.05][seed % 3]); ny = N[:, 1]; n1 = np.sin(P[:, 0] * 23 + seed) * np.sin(P[:, 1] * 17 + seed * 2) * np.sin(P[:, 2] * 21 + 1); moss = np.clip(ny * 1.3 - .35 + n1 * .5, 0, 1) * np.clip(1.1 - P[:, 1] * .55, 0, 1) + np.clip(.20 - P[:, 1], 0, .2) * 3.; moss = np.clip(moss, 0, 1)[:, None] * (.55 + .4 * r.rand()); cav = np.clip(1 + n1 * .10, .8, 1.15)[:, None]
    lich = (np.clip(np.sin(P[:, 0] * 41 + 3 * seed) * np.sin(P[:, 1] * 37) * np.sin(P[:, 2] * 43 + 2) - .45, 0, .3) / .3)[:, None]; tint = np.array((1.28, 1.26, 1.18)) * cav * (1 - moss) + np.array((.42, .52, .22)) * moss; tint = tint * (1 - .5 * lich) + np.array((1.5, 1.5, 1.25)) * .5 * lich
    g.add(T(P), N @ R.T, np.c_[P[:, 0] + P[:, 2], P[:, 1]] * 1.4, F, 'rock', tint=tint, rough=.95)
    if bib:      # two winters old, madder gone to brick, tied round the neck; it covers the chest and nothing else
        c0 = np.array([(.36, .085, .055), (.42, .12, .075), (.30, .065, .05)][seed % 3]); nu, nv = 13, 7; u, v = np.meshgrid(np.linspace(0, 1, nu), np.linspace(0, 1, nv), indexing='ij'); a = (u - .5) * 2.15; ln = .20 * (1 - .32 * (2 * u - 1) ** 2); yy = .800 - v * ln; rr = np.interp(v, [0, .3, .65, 1], [.076, .135, .165, .178]) + .006 * np.sin(u * 19 + seed) * v; B = np.stack([np.sin(a) * rr * (1.02 - .1 * v), yy, np.cos(a) * rr * .96 + .012 * v], -1).reshape(-1, 3); I = np.arange(nu * nv).reshape(nu, nv); Q = np.stack([I[:-1, :-1], I[1:, :-1], I[1:, 1:], I[:-1, 1:]], -1).reshape(-1, 4); f = np.r_[Q[:, [0, 2, 1]], Q[:, [0, 3, 2]]]; fn = np.cross(B[f[:, 1]] - B[f[:, 0]], B[f[:, 2]] - B[f[:, 0]]); f = f if (fn * (B[f].mean(1) * (1, 0, 1))).sum() > 0 else f[:, ::-1]; n = B * (1, 0, 1) + (0, .03, 0); n /= np.linalg.norm(n, axis=1, keepdims=True); fade = (.85 + .3 * v.reshape(-1) + .12 * r.normal(size=nu * nv))[:, None]
        g.add(T(B), n @ R.T, np.c_[u.reshape(-1), v.reshape(-1)] * .3, f, 'linen', tint=c0 * fade, rough=1.); g.add(T(B * (.985, 1, .985)), -n @ R.T, np.c_[u.reshape(-1), v.reshape(-1)] * .3, f[:, ::-1], 'linen', tint=c0 * .4, rough=1.)
        nk = [T(np.array([[math.sin(q) * .082, .802 + .012 * math.cos(q), math.cos(q) * .080]]))[0] for q in np.linspace(0, math.tau, 13)]; [g.cyl(tuple(nk[i]), tuple(nk[i + 1]), .0085 * k, .0085 * k, 5, 'linen', tint=c0 * 1.1, caps=False) for i in range(12)]
    if offer: Z = lambda a, b, c: tuple(T(np.array([[a, b, c]]))[0]); g.lathe([(.030, 0), (.048, .032), (.043, .034), (.02, .012), (0, .010)], Z(.17, -.052, .16), 8, 'flat', tint=(.34, .30, .24), rough=.5); r.rand() < .6 and g.stone(Z(-.17, -.03, .15), .032 * k, (.9, .92, .85), 'rock', .7, 6, 4)

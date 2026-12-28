"""Architecture mesher: chamfered timber, tiled/thatched roofs, plaster, cloth. Vertex channels: tint*.5 + AO, (layer, rough, metal, flag)."""
import numpy as np, math
L = dict(plankdark=0, hinoki=1, plaster=2, thatch=3, reed=4, tile=5, tatami=6, mosswall=7, castle=8, bark=9, sakura=10, bamboo=11, rock=12, boards=13, linen=14, cedar=15, sign=32, flat=255)
SC = dict(plankdark=.55, hinoki=.5, plaster=.42, thatch=.55, reed=.4, tile=.36, tatami=.55, mosswall=.42, castle=.34, bark=.5, sakura=.5, bamboo=.8, rock=.5, boards=.6, linen=1.1, cedar=.55, flat=1)
PL = dict(plankdark=9, cedar=12, boards=12, bamboo=42)      # planks per texture width (v runs along the grain)
SPAN = dict(plankdark=[(.0664, .1611), (.1748, .2725), (.2871, .3867), (.4004, .4971), (.5098, .6104), (.6221, .7236), (.7344, .835), (.8467, .9453)],     # measured plank extents (between the gaps)
 boards=[(.0566, .1152), (.1367, .1973), (.2207, .2812), (.3037, .3643), (.3887, .4502), (.4727, .5322), (.5566, .6152), (.6377, .6992), (.7246, .7832), (.8066, .8652), (.8906, .9492)],
 cedar=[(.0098, .0674), (.0811, .1396), (.1523, .2109), (.2236, .2822), (.2949, .3516), (.3643, .4248), (.4375, .4961), (.5088, .5684), (.5801, .6387), (.6514, .7139), (.7266, .7861), (.7988, .8564), (.8691, .9248), (.9365, .9951)])
nz = lambda v: np.asarray(v, float) / (np.linalg.norm(v, axis=-1, keepdims=True) + 1e-9)
def rotY(a): c, s = math.cos(a), math.sin(a); return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])
def rotz(a): c, s = math.cos(a), math.sin(a); return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1.]])
class B3:
    def __init__(s, seed=1): s.V = []; s.I = []; s.n = 0; s.r = np.random.RandomState(seed); s.X = [np.eye(4)]
    def push(s, x=0, y=0, z=0, ry=0): m = np.eye(4); m[:3, :3] = rotY(ry); m[:3, 3] = (x, y, z); s.X.append(s.X[-1] @ m); return s
    def pushm(s, R, t): m = np.eye(4); m[:3, :3] = R; m[:3, 3] = t; s.X.append(s.X[-1] @ m); return s
    def pop(s): s.X.pop()
    def add(s, P, N, UV, I, lay='flat', tint=(1, 1, 1), rough=1., metal=0., flag=0):
        P = np.asarray(P, float); N = np.asarray(N, float); X = s.X[-1]; k = len(P); P = P @ X[:3, :3].T + X[:3, 3]; N = nz(N @ X[:3, :3].T); t = np.asarray(tint, float); t = np.tile(t, (k, 1)) if t.ndim == 1 else t; ro = rough * (255 if lay in ('flat', 'sign') else 128); fl = np.full(k, flag, float) if np.isscalar(flag) else np.asarray(flag, float)
        M = np.c_[np.full(k, L[lay] if isinstance(lay, str) else lay), np.full(k, min(ro, 255)), np.full(k, metal * 255), fl]; s.V.append(np.c_[P, N, UV, np.clip(t * .5, 0, 1), np.ones(k), M]); s.I.append(np.asarray(I).reshape(-1, 3) + s.n); s.n += k
    def grid(s, F, nu, nv, lay='flat', uv=None, flip=False, **kw):
        """parametric sheet F(u,v)->(...,3), analytic-ish normals"""
        u, v = np.meshgrid(np.linspace(0, 1, nu + 1), np.linspace(0, 1, nv + 1)); P = F(u, v); du = np.gradient(P, axis=1); dv = np.gradient(P, axis=0); N = nz(np.cross(du, dv)); N = -N if flip else N
        if uv is None: lu = np.linalg.norm(np.diff(P, axis=1), axis=-1).sum(1).max(); lv = np.linalg.norm(np.diff(P, axis=0), axis=-1).sum(0).max(); sc = SC.get(lay, 1); UV = np.stack([u * lu * sc, v * lv * sc], -1) + s.r.rand(2)
        else: UV = np.stack(uv(u, v), -1)
        i = np.arange((nu + 1) * (nv + 1)).reshape(nv + 1, nu + 1); a, b, c, d = i[:-1, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, :-1].ravel(), i[1:, 1:].ravel(); I = np.r_[np.c_[a, b, c], np.c_[b, d, c]]; I = I[:, ::-1] if flip else I; kw = {k: (np.asarray(x(u, v)).reshape(-1, *np.asarray(x(u, v)).shape[2:]) if callable(x) else x) for k, x in kw.items()}; s.add(P.reshape(-1, 3), N.reshape(-1, 3), UV.reshape(-1, 2), I, lay, **kw)
    def quad(s, a, b, c, d, lay='flat', sub=.8, uv=None, **kw):
        """a b (bottom, left->right as seen from the front) d c (top)"""
        a, b, c, d = map(lambda q: np.asarray(q, float), (a, b, c, d)); nu = max(1, int(np.linalg.norm(b - a) / sub)); nv = max(1, int(np.linalg.norm(d - a) / sub)); F = lambda u, v: (a * (1 - u[..., None]) + b * u[..., None]) * (1 - v[..., None]) + (d * (1 - u[..., None]) + c * u[..., None]) * v[..., None]
        if uv is not None: x0, y0, x1, y1 = uv; s.grid(F, nu, nv, lay, uv=lambda u, v: (x0 + (x1 - x0) * u, y1 + (y0 - y1) * v), **kw)
        else: s.grid(F, nu, nv, lay, **kw)
    def box(s, c, size, lay='cedar', ch=.012, ry=0, R=None, grain=None, sub=9, skip='', **kw):
        """chamfered block; wood grain follows the longest axis unless grain given; planked textures map one plank per face"""
        c = np.asarray(c, float); h = np.asarray(size, float) / 2; ch = min(ch, h.min() * .45); Rm = rotY(ry) if R is None else R; g = int(np.argmax(h)) if grain is None else grain; sc = SC.get(lay, 1); npl = PL.get(lay)
        P, N, U, I = [], [], [], []; n = 0
        for ax in range(3):
            for sg in (-1, 1):
                if ('xyz'[ax] + '-+'[sg > 0]) in skip: continue
                u, v = (ax + 1) % 3, (ax + 2) % 3
                if v != g and u == g: u, v = v, u
                hu, hv = h[u] - ch, h[v] - ch; nv = max(1, int(2 * hv / sub)); q = []
                for k in range(nv + 1):
                    for a in (-1, 1): p = np.zeros(3); p[ax] = sg * h[ax]; p[u] = a * hu; p[v] = -hv + 2 * hv * k / nv; q.append(p)
                q = np.array(q); no = np.zeros(3); no[ax] = sg; P += list(q); N += [no] * len(q); o = s.r.rand(2)
                if npl and 2 * hu * sc < 1.6 / npl: sp = SPAN.get(lay) or [(k / npl, (k + .9) / npl) for k in range(npl)]; k0 = sp[s.r.randint(len(sp))]; us = sum(k0) / 2 + q[:, u] / (2 * hu + 1e-9) * min((k0[1] - k0[0]) * .92, 2 * hu * sc)
                else: us = q[:, u] * sc + o[0]
                U += list(np.c_[us, q[:, v] * sc + o[1]]); e = np.eye(3); fl = np.dot(np.cross(e[u], e[v]), no) < 0
                for k in range(nv): t = [n + 2 * k, n + 2 * k + 1, n + 2 * k + 2, n + 2 * k + 1, n + 2 * k + 3, n + 2 * k + 2]; I += [t[i] for i in ((0, 2, 1, 3, 5, 4) if fl else range(6))]
                n += len(q)
        if ch > .004:          # edge chamfers
            for ax in range(3):
                u, v = (ax + 1) % 3, (ax + 2) % 3
                for a in (-1, 1):
                    for b in (-1, 1):
                        q = []
                        for z in (-1, 1): p = np.zeros(3); p[ax] = z * (h[ax] - ch); p[u] = a * h[u]; p[v] = b * (h[v] - ch); q.append(p); p = p.copy(); p[u] = a * (h[u] - ch); p[v] = b * h[v]; q.append(p)
                        no = np.zeros(3); no[u] = a * .707; no[v] = b * .707; P += q; N += [no] * 4; ea = .22 if lay in ('rock', 'castle', 'mosswall', 'plaster') else 1; U += [[0.06 + .05 * (i % 2) * (ea < 1), p[ax] * sc * ea] for i, p in enumerate(q)]; f = np.dot(np.cross(q[1] - q[0], q[2] - q[0]), no) > 0; t = (0, 1, 2, 1, 3, 2); I += [n + t[i] for i in (range(6) if f else (0, 2, 1, 3, 5, 4))]; n += 4
        s.add(np.array(P) @ Rm.T + c, np.array(N) @ Rm.T, np.array(U), I, lay, **kw)
    def beam(s, p, q, w=.14, h=None, lay='cedar', roll=0, ch=.012, **kw):
        p, q = np.asarray(p, float), np.asarray(q, float); d = q - p; Ln = np.linalg.norm(d); d /= Ln; up = np.array([0, 1., 0]) if abs(d[1]) < .95 else np.array([0, 0, 1.]); x = nz(np.cross(up, d)); y = np.cross(d, x); c, sn = math.cos(roll), math.sin(roll); x, y = x * c + y * sn, y * c - x * sn; s.box((p + q) / 2, (w, h or w, Ln), lay, ch, R=np.stack([x, y, d], 1), grain=2, **kw)
    def cyl(s, p, q, r0, r1=None, n=10, lay='cedar', caps=True, seg=1, bulge=0, **kw):
        p, q = np.asarray(p, float), np.asarray(q, float); r1 = r0 if r1 is None else r1; d = q - p; Ln = np.linalg.norm(d); d /= Ln; a = nz(np.cross(d, [0, 0, 1.] if abs(d[2]) < .9 else [1., 0, 0])); b = np.cross(d, a); R = lambda v: r0 + (r1 - r0) * v + bulge * np.sin(np.pi * v)
        s.grid(lambda u, v: p + d * (v * Ln)[..., None] + (a * np.cos(-u * math.tau)[..., None] + b * np.sin(-u * math.tau)[..., None]) * R(v)[..., None], n, seg, lay, uv=lambda u, v: (u * max(1, round(math.tau * r0 * SC.get(lay, 1))) if lay not in ('cedar', 'plankdark') else u * .9 + .05, v * Ln * SC.get(lay, 1)), flip=True, **kw)
        if caps:
            for e, rr, no in ((p, r0, -d), (q, r1, d)):
                t = np.arange(n) / n * math.tau; P = np.r_[[e], e + (a * np.cos(t)[:, None] + b * np.sin(t)[:, None]) * rr]; I = [(0, 1 + i, 1 + (i + 1) % n) for i in range(n)]; I = [x[::-1] for x in I] if np.dot(no, d) < 0 else I; s.add(P, np.tile(no, (n + 1, 1)), np.r_[[[.5, .5]], np.c_[np.cos(t), np.sin(t)] * .04 + .5], I, lay, **kw)
    def lathe(s, prof, c=(0, 0, 0), n=16, lay='flat', wob=0, sq=0, **kw):
        """prof: list of (radius, y); smooth shaded, optional squareness"""
        pr = np.array(prof, float); c = np.asarray(c, float); sc = SC.get(lay, 1)
        for k, up in ((-1, 1), (0, -1)):      # flat ends become discs with a planar texture
            if len(pr) > 2 and pr[k][0] == 0 and pr[k + (-1 if k else 1)][0] > .02 and abs(pr[k][1] - pr[k + (-1 if k else 1)][1]) < .30 * pr[k + (-1 if k else 1)][0]:
                r1, y1 = pr[k + (-1 if k else 1)]; y0 = pr[k][1]; a = np.arange(n) / n * math.tau; q = r1 / np.maximum(np.abs(np.cos(a)), np.abs(np.sin(a))) ** sq if sq else np.full(n, r1); P = np.r_[[[0, y0, 0]], np.c_[np.cos(a) * q, np.full(n, y1), np.sin(a) * q]]; o = s.r.rand(2); I = [(0, 1 + (i + 1) % n, 1 + i) for i in range(n)]; I = I if up > 0 else [x[::-1] for x in I]; s.add(P + c, np.tile([0, up, 0], (n + 1, 1)), P[:, [0, 2]] * sc + o, I, lay, **{k_: v_ for k_, v_ in kw.items() if not callable(v_)}); pr = pr[:-1] if k else pr[1:]
        if len(pr) < 2: return
        t = np.r_[0, np.cumsum(np.linalg.norm(np.diff(pr, axis=0), axis=1))]; m = len(pr) - 1
        def F(u, v):
            r = np.interp(v, np.linspace(0, 1, m + 1), pr[:, 0]); y = np.interp(v, np.linspace(0, 1, m + 1), pr[:, 1]); a = u * math.tau
            if sq: r = r / np.maximum(np.abs(np.cos(a)), np.abs(np.sin(a))) ** sq
            if wob: r = r * (1 + wob * np.sin(a * 3 + y * 7) * np.sin(y * 9 + 1))
            return np.stack([c[0] + np.cos(a) * r, c[1] + y, c[2] + np.sin(a) * r], -1)
        s.grid(F, n, m, lay, uv=lambda u, v: (u * max(1, round(math.tau * pr[:, 0].max() * sc)), np.interp(v, np.linspace(0, 1, m + 1), t) * sc), flip=True, **kw)
    # ------------------------------------------------------------ roofs (local: ridge along x, centre 0,0)
    def slope(s, w, run, ye, yr, sg, curve=.22, up=.16, hip=0, lift=0.):
        """returns F(u in [-1,1] across, t 0 ridge..1 eave)"""
        def F(x, t): y = yr + (ye - yr) * ((1 + curve) * t - curve * t * t) + up * np.abs(x) ** 5 * t * t + lift; hw = w / 2 - hip * (1 - t); return np.stack([x * hw, y, sg * run * t], -1)
        return F
    def tileroof(s, w, d, ye, yr, tint=(.115, .125, .145), sp=.30, moss=.25, ridge=True, sides=(-1, 1), curve=.25, up=.14, ends=True):
        r = s.r
        for sg in sides:
            F = s.slope(w, d / 2, ye, yr, sg, curve, up); n = max(2, int(round(w / sp))); ru = math.hypot(d / 2, yr - ye); rows = max(3, int(ru / .27)); tn = np.array(tint)
            ph = r.rand(2) * 9
            def tc(u, v, k=1.): j = .86 + .22 * np.sin(np.floor(u * n) * 12.9 + np.floor(v * rows) * 78.2 + ph[0]) ** 2; m = np.clip(moss * (1.6 * np.sin(u * 7 + ph[0]) * np.sin(v * 5 + u * 3 + ph[1]) + .5 * v), 0, .7)[..., None]; return (tn * j[..., None] * (1 - m) + np.array([.10, .125, .045]) * m) * k
            def pan(u, v):   # stepped courses
                x = u * 2 - 1; row = v * rows; f = row - np.floor(np.clip(row, 0, rows - 1e-4)); P = F(x, v); P[..., 1] += .035 * (1 - f) - .01; return P
            vs = np.sort(np.r_[np.arange(rows) / rows + 1e-3, np.arange(1, rows + 1) / rows - 1e-3]); uu, vv = np.meshgrid(np.linspace(0, 1, 9 if w > 4 else 5), vs); P = pan(uu, vv); du = np.gradient(P, axis=1); dv = np.gradient(F(uu * 2 - 1, vv), axis=0); N = nz(np.cross(du, dv)); N = N * np.sign(N[..., 1:2]); q = np.arange(uu.size).reshape(uu.shape); a, b, c, dd = q[:-1, :-1].ravel(), q[:-1, 1:].ravel(), q[1:, :-1].ravel(), q[1:, 1:].ravel(); I = np.r_[np.c_[a, c, b], np.c_[b, c, dd]]; I = I if sg > 0 else I[:, ::-1]; s.add(P.reshape(-1, 3), N.reshape(-1, 3), np.stack([uu * 0 + .06, vv * ru * .36], -1).reshape(-1, 2), I, 'flat', tint=tc(uu, vv, .62).reshape(-1, 3), rough=.62)
            for i in range(n + 1):     # round cover tiles
                x = -1 + 2 * i / n; m = 5
                def G(u, v, x=x): a = np.pi * u; row = v * rows * .5; f = row - np.floor(row); P = F(np.full_like(v, x), v); rr = .072 + .008 * f; P[..., 0] += -np.cos(a) * rr; P[..., 1] += np.sin(a) * rr * .95 + .012; return P
                s.grid(G, 5, m, 'flat', flip=sg > 0, tint=lambda u, v, x=x: tc(np.full_like(u, (x + 1) / 2), v, 1.05), rough=.55, uv=lambda u, v: (u * .1, v))
                e = F(np.array(x), np.array(1.)); s.cyl(e + [0, .02, -.02 * sg], e + [0, .02, .03 * sg], .078, n=9, lay='flat', tint=tn * .95, rough=.6)      # eave disc
            def under(u, v): P = F(u * 2 - 1, np.full_like(u, 1.) - v * .25); P[..., 1] -= .10 + .0 * v; return P
            s.grid(lambda u, v: F(u * 2 - 1, np.ones_like(u)) - np.stack([0 * u, .13 * v, 0 * u], -1), 8, 1, 'cedar', flip=sg > 0, tint=(.8, .75, .7))
            s.grid(lambda u, v: F(u * 2 - 1, 1 - v * .999) - np.array([0, .13, 0]), 6, 3, 'boards', flip=sg > 0, tint=(1.2, 1.1, 1))
        if ends:
            for sx in (-1, 1):       # barge boards and gable tiles
                for sg in sides:
                    F = s.slope(w, d / 2, ye, yr, sg, curve, up); s.grid(lambda u, v: F(np.full_like(u, sx), u) + np.stack([0 * u + sx * .03, -.24 * v + .02, 0 * u], -1), 6, 1, 'cedar', flip=(sx * sg) < 0, tint=(.75, .7, .65), uv=lambda u, v: (v * .07 + .3, u * 2))
        if ridge:
            hw = w / 2 + .06; tt = tn * .95
            for k, (hh, ww) in enumerate(((.09, .30), (.08, .25), (.08, .21))): s.box((0, yr + .06 + k * .085, 0), (2 * hw, hh, ww), 'flat', .02, tint=tt * (.8 + .1 * k), rough=.6, grain=0)
            s.cyl((-hw, yr + .335, 0), (hw, yr + .335, 0), .085, n=8, lay='flat', tint=tt, rough=.55, seg=max(1, int(w / 1.2)))
            for sx in (-1, 1): s.box((sx * (hw + .05), yr + .24, 0), (.14, .46, .40), 'flat', .05, tint=tt * .9, rough=.6); s.cyl((sx * (hw + .05), yr + .42, 0), (sx * (hw + .05), yr + .62, 0), .09, .03, n=7, lay='flat', tint=tt * .9, rough=.6)
    def gable(s, w, d, ye, yr, lay='plaster', tint=(1, 1, 1), curve=.25, ov=.7, inset=.55):
        for sx in (-1, 1):
            x = sx * (w / 2 - inset); D = d / 2 - ov; f = 1 - ov / (d / 2)
            def G(u, v, x=x): z = (u * 2 - 1) * D; t = np.abs(z) / (d / 2); top = yr + (ye - yr) * ((1 + curve) * t - curve * t * t) - .12; b = yr + (ye - yr) * ((1 + curve) * f - curve * f * f) - .14; return np.stack([np.full_like(u, x), b + (top - b) * v, z], -1)
            s.grid(G, 8, 3, lay, flip=sx > 0, tint=tint)
            s.beam((x + sx * .03, ye + .30, -D * .8), (x + sx * .03, ye + .30, D * .8), .1, .13); s.beam((x + sx * .03, ye + .2, 0), (x + sx * .03, yr - .2, 0), .11, .11)
    def thatch(s, w, d, ye, yr, tint=(.62, .54, .42), moss=.35, th=.42, lay='thatch', hip=1.5, ridge='bamboo'):
        """thick hipped thatch with soft, slightly sagging planes"""
        r = s.r; ph = r.rand(6) * 9; hw = w / 2; hd = d / 2; hr = max(.35, hw - hip * hd / 1.2)
        def F(u, v):      # u around the perimeter, v 0 ridge .. .86 eave edge .. 1 underside
            a = u * 4; k = np.floor(np.clip(a, 0, 3.999)).astype(int); f = a - k; e = np.array([[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd], [-hw, -hd]]); rd = np.array([[-hr, 0], [hr, 0], [hr, 0], [-hr, 0], [-hr, 0]]); f2 = f + .0
            E_ = e[k] * (1 - f2[..., None]) + e[k + 1] * f2[..., None]; R_ = rd[k] * (1 - f2[..., None]) + rd[k + 1] * f2[..., None]
            cr = np.minimum(f, 1 - f) * np.array([w, d, w, d])[k]; rnd = np.exp(-(cr / .5) ** 2) * .20     # rounded corners
            t = np.clip(v / .80, 0, 1); lip = np.clip((v - .80) / .20, 0, 1); q = R_ + (E_ - R_) * (t * (1 - rnd * t * .32))[..., None]; y = yr + (ye - yr) * (t ** .92) + .10 * np.sin(np.pi * t) ; wv = .035 * np.sin(q[..., 0] * 2.3 + ph[0]) * np.sin(q[..., 1] * 2.9 + ph[1]) + .02 * np.sin(q[..., 0] * 7 + q[..., 1] * 5 + ph[2]); y = y + wv * np.minimum(t * 3, 1); inn = 1 - lip * .16; q = q * inn[..., None] if False else q - (E_ - R_) * (lip * .10)[..., None]; y = y - lip * th * (1 - .15 * lip); return np.stack([q[..., 0], y, q[..., 1]], -1)
        def tc(u, v): p = F(u, v); m = np.clip(moss * (.6 + np.sin(p[..., 0] * 1.9 + ph[3]) * np.sin(p[..., 2] * 2.3 + ph[4]) + .6 * np.sin(p[..., 0] * .7 + ph[5])) * np.clip(1.3 - v, 0, 1), 0, .75)[..., None]; dk = (np.where(v > .81, .55, 1.) * (.82 + .24 * np.sin(p[..., 0] * 11 + p[..., 2] * 7) ** 2))[..., None]; return np.array(tint) * dk * (1 - m) + np.array([.34, .42, .17]) * m
        s.grid(F, 48, 14, lay, flip=True, tint=tc, uv=lambda u, v: (u * (2 * w + 2 * d) * .5, v * hd * 1.4 * .55))
        if ridge == 'bamboo':
            s.cyl((-hr - .25, yr + .02, 0), (hr + .25, yr + .02, 0), .19, n=10, lay='thatch', tint=np.array(tint) * .8, seg=4)
            for z in (-.16, .16): s.cyl((-hr - .3, yr + .13, z), (hr + .3, yr + .13, z), .035, n=7, lay='bamboo', tint=(1, .95, .7))
            for i in range(max(3, int(hr * 2 / .7))): x = -hr + (i + .5) * 2 * hr / max(3, int(hr * 2 / .7)); [s.beam((x + m * .02, yr - .32, -m * .42), (x + m * .02, yr + .42, m * .14), .07, .07, 'cedar', tint=(.9, .8, .7)) for m in (-1, 1)]
    def boardroof(s, w, d, ye, yr, tint=(.95, .92, .9)):
        """rough planks held down by battens and river stones"""
        r = s.r
        for sg in (-1, 1):
            F = s.slope(w, d / 2, ye, yr, sg, 0, 0); n = int(w / .24)
            for i in range(n):
                x0 = -1 + 2 * i / n; x = x0 + 1 / n; a, b = F(np.array(x), np.array(-.02)), F(np.array(x), np.array(1 + r.uniform(-.02, .03))); o = r.uniform(0, .025); s.beam(a + [0, o, 0], b + [0, o, 0], w / n * .97, .03, 'plankdark' if r.rand() < .7 else 'cedar', tint=np.array(tint) * r.uniform(.75, 1.25), ch=.006)
            for t in (.22, .52, .84):
                a, b = F(np.array(-1.), np.array(t)), F(np.array(1.), np.array(t)); s.beam(a + [0, .06, 0], b + [0, .06, 0], .06, .05, 'cedar')
                for i in range(int(w / .7)): p = F(np.array(r.uniform(-.95, .95)), np.array(t)); s.stone(p + [0, .11, .04 * sg], r.uniform(.07, .13))
        s.beam((-w / 2 - .05, yr + .05, 0), (w / 2 + .05, yr + .05, 0), .22, .06, 'cedar', tint=(.8, .75, .7))
    def rock(s, c, R, sub=3, seed=None, tint=(1, 1, 1), lay='rock', rough=.16, cuts=9, ry=None, uvs=1., tintf=None):
        """a natural stone: icosphere, layered noise, then planes that shear the surface into worn facets; box-projected uv. R = scalar or 3 half-axes"""
        import trimesh
        r = np.random.RandomState(s.r.randint(1 << 30) if seed is None else seed); m = trimesh.creation.icosphere(subdivisions=sub); D = np.array(m.vertices); F = np.array(m.faces); q = np.ones(len(D))
        for o, (am, fr) in enumerate(((1, 1.4), (.55, 2.7), (.30, 5.2), (.14, 9.5))[:sub + 1]):
            for _ in range(4): k = nz(r.normal(0, 1, 3)) * fr; q += rough * am * .5 * np.sin(D @ k * 2 + r.rand() * 6.28)
        P = D * q[:, None]
        for _ in range(cuts): n = nz(r.normal(0, 1, 3)); h = r.uniform(.74, .95); e = P @ n - h; P -= np.clip(e, 0, None)[:, None] * n * .86
        P *= np.broadcast_to(np.asarray(R, float), 3); a = r.rand() * 6.28 if ry is None else ry; P = P @ rotY(a).T; N = np.array(trimesh.Trimesh(P, F, process=False).vertex_normals); fn = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]); ax = np.abs(fn).argmax(1); sc = SC.get(lay, 1) * uvs; off = r.rand(2)
        V = P[F].reshape(-1, 3); ns = N[F].reshape(-1, 3); ax = np.repeat(ax, 3); uv = np.where((ax == 0)[:, None], V[:, [2, 1]], np.where((ax == 1)[:, None], V[:, [0, 2]], V[:, [0, 1]])) * sc + off
        key = np.c_[F.reshape(-1), ax]; _, i0, inv = np.unique(key, axis=0, return_index=True, return_inverse=True); V, ns, uv = V[i0], ns[i0], uv[i0]; t = np.tile(np.asarray(tint, float), (len(V), 1)) if tintf is None else tintf(V, ns); s.add(V + np.asarray(c, float), ns, uv, inv.reshape(-1, 3), lay, tint=t)
    def stone(s, c, R, tint=(1, 1, 1), lay='rock', fl=.65, n=9, m=5, seed=None):
        r = s.r; s.rock(c, (R * r.uniform(.85, 1.25), R * fl, R * r.uniform(.85, 1.25)), 2 if R > .16 else 1, seed, np.array(tint) * r.uniform(.75, 1.2), lay, cuts=7)
    # ------------------------------------------------------------ parts
    def cloth(s, x0, x1, y1, y0, z, cell, splits=1, uv=None, sway=90, nz_=1, wave=.03):
        """hanging cloth (noren, banner): faces +z, sways more towards the bottom"""
        W = (x1 - x0) / splits; cx, cy = cell % 4 * .25, cell // 4 * .25; e = .004
        for k in range(splits):
            a, b = x0 + k * W + (.012 if splits > 1 else 0), x0 + (k + 1) * W - (.012 if splits > 1 else 0); u0, u1 = (a - x0) / (x1 - x0), (b - x0) / (x1 - x0); ph = s.r.rand() * 6
            for sd in (1, -1): s.grid(lambda u, v: np.stack([a + (b - a) * u, y1 + (y0 - y1) * v, z + sd * .004 + wave * v * np.sin(u * 7 + ph) + .02 * np.sin(v * 4 + ph)], -1), 5, 6, 'sign', flip=sd > 0, uv=lambda u, v: (cx + e + (.25 - 2 * e) * (u0 + (u1 - u0) * u), cy + e + (.25 - 2 * e) * v), rough=.9, flag=lambda u, v: v * sway)
    def sign(s, x, y, z, w, h, cell, ry=0, fr=True):
        s.push(x, y, z, ry); cx, cy = cell % 4 * .25, cell // 4 * .25; s.quad((-w / 2, -h / 2, .035), (w / 2, -h / 2, .035), (w / 2, h / 2, .035), (-w / 2, h / 2, .035), 'sign', uv=(cx + .004, cy + .004, cx + .246, cy + .246), rough=.7); s.quad((w / 2, -h / 2, -.035), (-w / 2, -h / 2, -.035), (-w / 2, h / 2, -.035), (w / 2, h / 2, -.035), 'sign', uv=(cx + .004, cy + .004, cx + .246, cy + .246), rough=.7)
        if fr: [s.box((0, m * h / 2, 0), (w + .08, .05, .09), 'cedar') for m in (-1, 1)]; [s.box((m * w / 2, 0, 0), (.05, h + .05, .09), 'cedar') for m in (-1, 1)]
        s.pop()
    def lantern(s, x, y, z, r=.15, h=.42, lit=230, cell=13):
        cx, cy = cell % 4 * .25, cell // 4 * .25; s.grid(lambda u, v: np.stack([x + np.cos(u * math.tau) * r * (.72 + .30 * np.sin(np.pi * np.clip(v, .02, .98)) ** .6 + .018 * np.sin(v * 50)), y - h / 2 + h * v, z + np.sin(u * math.tau) * r * (.72 + .30 * np.sin(np.pi * np.clip(v, .02, .98)) ** .6 + .018 * np.sin(v * 50))], -1), 14, 12, 'sign', flip=True, uv=lambda u, v: (cx + .004 + (.242) * ((u * 2 + .25) % 1.0 if False else np.abs(((u * 2 + .5) % 2) - 1)), cy + .246 - .242 * v), rough=.8, flag=lit); [s.cyl((x, y + m * h / 2 - .02, z), (x, y + m * h / 2 + .02, z), r * .72, n=12, lay='flat', tint=(.05, .04, .04), rough=.4) for m in (-1, 1)]
    def barrel(s, x, z, r=.30, h=.62, y=0, straw=False):
        if straw: s.lathe([(r * .82, 0), (r * .98, .06), (r * 1.04, h * .5), (r * .98, h - .05), (r * .84, h), (0, h - .02)], (x, y, z), 14, 'reed', tint=(1.05, 1, .85)); [s.lathe([(r * 1.0, k - .015), (r * 1.08, k), (r * 1.0, k + .015)], (x, y, z), 14, 'thatch', tint=(.7, .6, .4)) for k in (h * .22, h * .5, h * .78)]; s.sign(x, y + h * .52, z + r * 1.02, r * .9, r * .9, 5, fr=False)
        else: s.lathe([(r * .86, 0), (r * .97, h * .3), (r, h * .55), (r * .94, h - .01), (r * .94, h), (r * .86, h), (r * .86, h - .05), (0, h - .05)], (x, y, z), 16, 'cedar', tint=(1.3, 1.2, 1.1)); [s.lathe([(r * f, k - .025), (r * f + .012, k - .02), (r * f + .012, k + .02), (r * f, k + .025)], (x, y, z), 16, 'bamboo', tint=(.8, .8, .5)) for k, f in ((h * .16, .925), (h * .80, .975))]
    def pot(s, x, z, h=.5, r=.24, tint=(.42, .26, .18), y=0): s.lathe([(r * .55, 0), (r * .86, h * .22), (r, h * .5), (r * .93, h * .72), (r * .62, h * .88), (r * .60, h * .95), (r * .72, h), (r * .60, h), (r * .52, h * .9), (0, h * .7)], (x, y, z), 18, 'flat', tint=tint, rough=.42, wob=.008)
    def firewood(s, x, z, w=1.2, h=.8, ry=0):
        s.push(x, 0, z, ry); r = s.r
        for j in range(int(h / .12)):
            for i in range(int(w / .13)):
                X = -w / 2 + (i + .5 + .5 * (j % 2)) * .13; ra = r.uniform(.05, .068); ra *= r.uniform(.72, 1.08); X += r.normal(0, .010); Y = .07 + j * .112 + r.normal(0, .008); zf = .24 + r.normal(0, .025); half = r.rand() < .38; wd = np.array((.40, .27, .155)) * r.uniform(.62, 1.15); s.push(X, Y, 0, 0); s.pushm(rotz(r.uniform(0, 6.28)), (0, 0, 0)); P = [(math.cos(a) * ra, math.sin(a) * ra) for a in (np.linspace(0, math.pi, 7) if half else np.linspace(0, 2 * math.pi, 10)[:-1])]; m_ = len(P)
                for q in range(m_): (a0, b0), (a1, b1) = P[q], P[(q + 1) % m_]; split = half and q == m_ - 1; s.quad((a0, b0, -.24), (a0, b0, zf), (a1, b1, zf), (a1, b1, -.24), 'cedar' if split else 'bark', tint=wd * 2.4 if split else (.9, .8, .7))
                c0 = (0, ra * .4 if half else 0); [s.quad((c0[0], c0[1], zf + .001), (P[q][0], P[q][1], zf), (P[(q + 1) % m_][0], P[(q + 1) % m_][1], zf), (c0[0], c0[1], zf + .001), 'flat', tint=wd * (1. if q % 3 else .86), rough=.95) for q in range(m_)]; s.pop(); s.pop()
        [s.box((m * (w / 2 + .06), h / 2, 0), (.06, h + .1, .3), 'cedar') for m in (-1, 1)]; s.pop()
    def basket(s, x, z, r=.26, h=.3, y=0, fill=None):
        s.lathe([(r * .75, 0), (r, h), (r * 1.04, h), (r * .92, h - .02), (r * .7, .05)], (x, y, z), 14, 'bamboo', tint=(1.05, .95, .65))
        if fill: [s.stone((x + s.r.normal(0, r * .35), y + h - .03 + s.r.uniform(0, .05), z + s.r.normal(0, r * .35)), r * .27, fill, 'flat', .9, 7, 4) for _ in range(9)]
    def toro(s, x, z, sc=1., lit=0, ry=0):
        """stone lantern (kasuga style)"""
        s.push(x, 0, z, ry); T = dict(lay='rock'); q = lambda *p: [(a * sc, b * sc) for a, b in p]; g = (.95, .98, .9); s.lathe(q((.34, 0), (.34, .10), (.24, .16), (.15, .20), (.13, .5), (.155, .56), (.155, .60), (.13, .66), (.13, .95), (.16, 1.0), (.33, 1.10), (.34, 1.17), (.22, 1.17)), n=12, tint=g, **T)
        for i in range(4): a = i * math.pi / 2 + math.pi / 4; s.box((math.cos(a) * .19 * sc, 1.34 * sc, math.sin(a) * .19 * sc), (.075 * sc, .34 * sc, .075 * sc), 'rock', ry=-a, tint=g)
        if lit: s.box((0, 1.34 * sc, 0), (.22 * sc, .30 * sc, .22 * sc), 'flat', tint=(1, .62, .26), rough=.9, flag=lit)
        else: s.box((0, 1.34 * sc, 0), (.20 * sc, .32 * sc, .20 * sc), 'flat', tint=(.05, .05, .05), rough=.9)
        s.lathe(q((.20, 1.50), (.44, 1.50), (.47, 1.56), (.40, 1.63), (.20, 1.76), (.10, 1.80), (.08, 1.83), (.12, 1.90), (.10, 1.98), (.02, 2.06), (0, 2.07)), n=6, tint=g, **T); s.pop()
    def torii(s, x0, x1, z, H=4.4, r=.17, tint=(.66, .13, .06)):
        c = (x0 + x1) / 2; w = x1 - x0; V = dict(lay='flat', tint=tint, rough=.55)
        for x, m in ((x0, 1), (x1, -1)): s.cyl((x, .0, z), (x + m * .10, H * .93, z), r, r * .86, 16, seg=6, **V); s.cyl((x, 0, z), (x + m * .01, .34, z), r + .035, n=16, lay='flat', tint=(.06, .06, .07), rough=.5); s.lathe([(r * 1.7, 0), (r * 1.7, .1), (r * 1.3, .14)], (x, 0, z), 14, 'rock')
        s.box((c, H * .70, z), (w + 1.0, .26, .15), 'flat', .02, tint=tint, rough=.55, grain=0); s.box((c, H * .82, z), (.26, .5, .12), 'flat', .02, tint=tint, rough=.55)
        n = 12
        for (yy, hh, dd, ex, ti) in ((H * .955, .22, .24, .85, tint), (H * 1.02, .17, .34, 1.0, (.07, .07, .08))):
            for i in range(n): a, b = -1 + 2 * i / n, -1 + 2 * (i + 1) / n; f = lambda t: (c + t * (w / 2 + ex), yy + .26 * abs(t) ** 3, z); s.beam(f(a), f(b), dd, hh, 'flat', tint=ti, rough=.55, ch=.015 if i in (0, n - 1) else .004)
        s.sign(c, H * .82, z + .09, .5, .62, 7)
        rp = [(x0 + .1 + (w - .2) * t, H * .66 - .28 * math.sin(math.pi * t), z + .05) for t in np.linspace(0, 1, 13)]      # shimenawa rope with paper streamers
        for i in range(12): s.cyl(rp[i], rp[i + 1], .055 + .03 * math.sin(math.pi * (i + .5) / 12), n=8, lay='thatch', tint=(1.1, 1., .72), caps=False)
        for i in (2, 5, 7, 10):
            X, Y, Z = rp[i]
            for k in range(3): s.grid(lambda u, v, k=k: np.stack([X - .06 + .12 * u + .06 * (k % 2) - .03, Y - .06 - .17 * k - .17 * v, Z + .02 + .015 * k + 0 * u], -1), 1, 2, 'flat', flip=True, tint=(1.5, 1.5, 1.45), rough=.9, flag=60)
    def fence(s, x0, x1, z, h=.95):
        n = max(1, int((x1 - x0) / .8))
        for i in range(n + 1): x = x0 + (x1 - x0) * i / n; s.cyl((x, 0, z), (x, h * s.r.uniform(.95, 1.08), z), .05, .045, 7, 'cedar', tint=(.9, .85, .8))
        for y in (h * .38, h * .8): s.cyl((x0, y, z + .04), (x1, y + .02, z + .04), .032, n=7, lay='bamboo', tint=(.9, .9, .6))
    # final: ambient occlusion by ray casting against everything
    def data(s): return np.concatenate(s.V), np.concatenate(s.I)
def bake_ao(V, isect, rays=40, off=.02):
    P, N = V[:, :3], V[:, 3:6]; u = (np.arange(rays) + .5) / rays; ph = np.arange(rays) * 2.39996; el = np.sqrt(u); up = np.where(np.abs(N[:, 1:2]) < .9, [[0, 1., 0]], [[1., 0, 0]]); A = nz(np.cross(up, N)); B = np.cross(N, A); acc = np.zeros(len(P))
    for k in range(rays): d = A * (math.cos(ph[k]) * el[k]) + B * (math.sin(ph[k]) * el[k]) + N * math.sqrt(max(1 - u[k], .02)); acc += ~isect.intersects_any(P + N * off, d)
    return acc / rays

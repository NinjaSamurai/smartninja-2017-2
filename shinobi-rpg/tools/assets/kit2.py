"""Armour, robes, hats, masks: second half of the wardrobe."""
from kit import *
def lathe(prof, n=24, c=(0, 0, 0), wob=None, tilt=0.0, sx=1.0, sz=1.0):
    c = V3(*c); V = []; m = len(prof)
    for r, y in prof:
        for k in range(n):
            a = k / n * TAU; q = r * (1 + (wob(a, y) if wob else 0)); x, z = math.sin(a) * q * sx, math.cos(a) * q * sz; yy = y + tilt * z; V.append(c + V3(x, yy, z))
    F = [(i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k) for i in range(m - 1) for k in range(n)]
    return np.array(V), F
class Kit2(Kit):
    def torso_bvh(s, extra=True):
        """body without arms (rays from the spine must not hit the A-posed arms), plus worn jackets"""
        k = s.arm < .35; F = [f for f in s.B.F if all(k[i] for i in f)]; V = [s.B.V]; n = len(s.B.V); F = [tuple(f) for f in F]
        if extra:
            for p in s.parts:
                if p.name in ('jacket', 'robe', 'pants', 'hakama', 'belt') and p.W is not None:
                    a = p.W[:, [bi[f'{b}_{q}'] for q in 'lr' for b in ('upperarm', 'lowerarm', 'hand')]].sum(1); V.append(p.V); F += [tuple(i + n for i in f) for f in p.F if all(a[i] < .3 for i in f)]; n += len(p.V)
        return bvh_of(np.concatenate(V), F)
    # ------------------------------------------------ armour
    def cuirass(s, slot, lace=None, y0=None, y1=None, off=.014, lames=6, ridge=.006, budget=None, mat='lacquer', n=44, bulge=.018, lslot=None):
        """dou: horizontal lames with a stepped profile, armholes cut by the ring limits"""
        B = s.B; y0 = y0 or s.yW - .035; y1 = y1 or s.yN - .075 * B.H / 1.74; ob = s.torso_bvh(); rows = []; 
        for i in range(lames):
            a, b = lerp(y0, y1, i / lames), lerp(y0, y1, (i + 1) / lames); rows += [(a, 0.0), (a + (b - a) * .08, ridge), (a + (b - a) * .88, ridge * .72), (b, .0)]
        cz = B.j('spine_03')[2] + .012; cs = np.array([[0, y, cz] for y, _ in rows]); yarm = y1 - .115 * B.H / 1.74
        V, F = s.rings(cs, lambda i, a: off + rows[i][1] + bulge * max(0, math.cos(a)) * math.sin(math.pi * i / len(rows)), n, ob, rmax=.24, smooth=9)
        G = V.reshape(len(rows), n, 3); keep = lambda i, k: not (rows[i][0] > yarm and abs(math.sin(k / n * TAU)) > .70 + .25 * (1 - smoothstep(yarm, y1, rows[i][0])))
        F = [f for j, f in enumerate(F) if keep(j // n, j % n) and keep(j // n + 1, j % n) and keep(j // n, (j + 1) % n) and keep(j // n + 1, (j + 1) % n)]
        W = s.bodyW(V, 5, F); arm = [bi[f'{b}_{q}'] for q in 'lr' for b in ('upperarm', 'clavicle')]; t = W[:, arm].sum(1); W[:, arm] = 0; W[:, bi['spine_03']] += t; W = laplace(W, edges(F), 6); W /= W.sum(1, keepdims=True); s.add(V, F, mat, slot, W=W, two=True, name='dou')
        s.dou = G; vf = []      # shoulder straps
        for q in (-1, 1):
            f = G[-1, int(round((.085 if q > 0 else 1 - .085) * n)) % n]; b = G[-1, int(round((.5 - .085 * q) * n)) % n]; top = V3(q * .085, s.yN + .005, cz + .005); r_ = s.rad(top - V3(0, .10, 0), V3(0, 1, 0), ob, .2); pk_ = V3(q * .088, top[1] - .10 + r_ + .012, cz); c, _ = path([f + V3(0, -.02, .004), lerp(f, pk_, .6) + V3(0, .02, .012), pk_, lerp(b, pk_, .6) + V3(0, .02, -.012), b + V3(0, -.02, -.004)], 11); vf.append(sweep(c, .030, 8, up=[q, .2, 0], flat=.24))
        V2, F2 = merge(*vf); s.add(V2, F2, mat, slot, W=s.bodyW(V2, 3, F2), name='strap', hard=False)
        if lace is not None:    # rows of odoshi lacing between lames
            vf = []
            for i in range(1, lames):
                r0, r1 = i * 4 - 2, i * 4 + 1
                for k in range(0, n):
                    if k % 2 == 0 and keep(r0, k) and keep(r1, k): p, q_ = G[r0, k], G[r1, k]; d = p - V3(0, p[1], cz); d /= np.linalg.norm(d); t = np.cross(V3(0, 1, 0), d) * .0075; e = d * .003; vf.append((np.array([p - t + e, p + t + e, q_ + t + e, q_ - t + e]), [(0, 1, 2, 3)]))
            V3_, F3 = merge(*vf); s.add(V3_, F3, 'cord', lace, W=s.bodyW(V3_), two=True, name='lace', hard=True)
    def lamepanel(s, fn, slot, lace, rows=4, nu=7, W=None, mat='lacquer', name='panel', lw=.010, nl=5, step=.006):
        """fn(u 0..1, v 0..1)->(pos, outward normal). Overlapping lames with vertical lacing."""
        P, L = [], []
        for r in range(rows):
            a, b = r / rows, (r + 1.12) / rows; pr = [(a, .000), (a + (b - a) * .06, step * 1.1), (a + (b - a) * .9, step * 1.5), (b, step * 1.2), (b - .01 / rows, -.001)]; V = []; 
            for v, o in pr:
                for i in range(nu): p, n = fn(i / (nu - 1), v); V.append(p + n * o)
            F = [(i * nu + k, (i + 1) * nu + k, (i + 1) * nu + k + 1, i * nu + k + 1) for i in range(len(pr) - 1) for k in range(nu - 1)]; P.append((np.array(V), F))
            if lace is not None:
                for j in range(nl):
                    u = (j + .5) / nl; q = []
                    for v, o in ((a + (b - a) * .10, step * 1.4), (a + (b - a) * .52, step * 1.75)): p, n = fn(u, v); p2, _ = fn(min(1, u + .01), v); t = p2 - p; t /= np.linalg.norm(t) + 1e-9; q += [p + n * o - t * lw / 2, p + n * o + t * lw / 2]
                    L.append((np.array([q[0], q[1], q[3], q[2]]), [(0, 1, 2, 3)]))
        V, F = merge(*P); s.add(V, F, mat, slot, W=W(V), two=True, name=name)
        if L: V, F = merge(*L); s.add(V, F, 'cord', lace, W=W(V), two=True, name=name + 'l', hard=True)
    def kusazuri(s, slot, lace, panels=7, length=.26, rows=4, flare=.10, y=None):
        """hanging skirt plates round the hips"""
        B = s.B; y = y or s.yW - .02; ob = s.outer_bvh(); c = V3(0, 0, B.j('pelvis')[2] + .005); yh = B.j('thigh_l')[1]
        def W(V):
            A = np.zeros((len(V), len(BN))); x = smoothstep(-.09, .09, V[:, 0]); t = smoothstep(y - .03, y - length * 1.05, V[:, 1]) if False else 1 - smoothstep(y - length, y - .03, V[:, 1]); t = t * .72; A[:, bi['thigh_l']] = x * t; A[:, bi['thigh_r']] = (1 - x) * t; A[:, bi['pelvis']] = 1 - t; return A
        for i in range(panels):
            a0, a1 = (i + .06) / panels * TAU + math.pi / panels * (panels % 2 == 0), (i + .94) / panels * TAU + math.pi / panels * (panels % 2 == 0); am = (a0 + a1) / 2; d = V3(math.sin(am), 0, math.cos(am)); R0 = max(s.rad(c + V3(0, y - q, 0), d, ob, .3) for q in (0, .06, .12)) + .016; hw = (a1 - a0) / 2 * R0 * 1.02; t = np.cross(V3(0, 1, 0), d)
            def fn(u, v, d=d, t=t, R0=R0, hw=hw): x = (u * 2 - 1) * hw * (1 + .22 * v); r = R0 + flare * v * (1 - .3 * v) - .30 * x * x / max(R0, .1); return c + V3(0, y - length * v, 0) + d * r + t * x, d
            s.lamepanel(fn, slot, lace, rows, 6, W, name='kusazuri', nl=5)
    def sode(s, slot, lace, w=.17, h=.20, rows=5, off=.045):
        """shoulder guards strapped to the upper arm"""
        for q, sg in (('l', 1), ('r', -1)):
            a, b = s.B.j('upperarm_' + q), s.B.j('lowerarm_' + q); ax = b - a; ax /= np.linalg.norm(ax); up = V3(0, 1, 0); n = up - ax * np.dot(up, ax); n += V3(sg * .25, 0, 0); n -= ax * np.dot(n, ax); n /= np.linalg.norm(n); t = np.cross(ax, n)
            def fn(u, v, a=a, ax=ax, n=n, t=t): x = (u * 2 - 1) * w / 2; return a + ax * (h * v - .025) + n * (off + .020 * v - 2.6 * x * x) + t * x, n
            def W(V, q=q): A = np.zeros((len(V), len(BN))); A[:, bi['upperarm_' + q]] = .72; A[:, bi['clavicle_' + q]] = .28; return A
            s.lamepanel(fn, slot, lace, rows, 7, W, name='sode', nl=6)
    def plates(s, slot, a, b, limb='leg', off=.012, n=5, front=True, mat='lacquer', budget=600, name='splint'):
        """suneate / kote: vertical splints over shin or forearm"""
        t = s.tLeg if limb == 'leg' else s.tArm; g = s.leg if limb == 'leg' else s.arm; L = s.Ll if limb == 'leg' else s.La; P = s.B.V; N = s.N; k = np.minimum(t - a, b - t) * L; face = N[:, 2] + .35 if limb == 'leg' else N[:, 1] + .30; k = np.where(g > .4, np.minimum(k, face * .05) if front else k, -1)
        ang = np.arctan2(N[:, 0], N[:, 2]) if limb == 'leg' else np.arctan2(N[:, 2], N[:, 1]); return s.shell(k, lambda u: off + .004 * (np.abs(np.sin(ang[u] * n)) ** .4), mat, slot, budget, 1, 1, None, None, name, None, .005, 2, False)
    def kabuto(s, slot, crest=None, lace=None, trim=None, style='kuwagata', shikoro=4, w=.118):
        B = s.B; c = s.hc() + V3(0, -.012, .004); r = w; pr = [(r * 1.02, -.012), (r * 1.03, .01), (r * 1.0, .04), (r * .92, .072), (r * .74, .102), (r * .46, .122), (r * .16, .131), (0.004, .133)]
        V, F = lathe(pr, 40, c, lambda a, y: .022 * abs(math.sin(a * 8)) ** .35 - .014, sz=1.10); s.add(V, F, 'lacquer', slot, 'Head', name='bowl')
        V, F = lathe([(.022, .127), (.024, .134), (.016, .140), (.010, .143), (0.002, .143)], 12, c); s.add(V, F, 'metal', trim or slot, 'Head', name='tehen')
        V, F = grid(lambda u, v: c + V3(math.sin((u - .5) * 2.5) * (r * 1.0 + .040 * v), .004 - .016 * v - .012 * math.cos((u - .5) * 2.5) * v, math.cos((u - .5) * 2.5) * (r * 1.12 + .055 * v)), 16, 3, .005); s.add(V, F, 'lacquer', slot, 'Head', name='visor')
        for i in range(shikoro):          # neck guard lames, rear 230 degrees
            v0, v1 = i / shikoro, (i + 1.1) / shikoro
            def fn(u, v, v0=v0, v1=v1): a = lerp(1.18, TAU - 1.18, u); q = lerp(v0, v1, v); return c + V3(math.sin(a) * (r * 1.04 + .075 * q + .004 * i), -.008 - .115 * q, math.cos(a) * (r * 1.12 + .062 * q + .004 * i))
            V, F = grid(fn, 22, 3, .004); W = np.zeros((len(V), len(BN))); W[:, bi['Head']] = 1; s.add(V, F, 'lacquer', slot, W=W, name='shikoro')
            if lace is not None: vf = [(np.array([fn(u - .008, .35), fn(u + .008, .35), fn(u + .008, 1.02), fn(u - .008, 1.02)]) * 1.0 + np.array([[0, 0, 0]] * 4), [(0, 1, 2, 3)]) for u in np.linspace(.04, .96, 13)]; V, F = merge(*vf); d = V - c; d[:, 1] = 0; V = V + d / np.linalg.norm(d, axis=1, keepdims=True) * .0045; s.add(V, F, 'cord', lace, 'Head', two=True, name='lace', hard=True)
        if crest is not None:
            z = r * 1.16; vf = []
            if style == 'kuwagata':
                for q in (-1, 1): vf.append(sweep([c + V3(q * .008, .022, z), c + V3(q * .035, .055, z + .012), c + V3(q * .062, .105, z + .012), c + V3(q * .070, .165, z), c + V3(q * .060, .200, z - .006)], [.010, .015, .015, .016, .004], 6, up=[0, 0, 1], flat=.18))
                vf.append(lathe([(.0, -.004), (.018, -.004), (.020, .0), (.018, .004), (0, .005)], 14)); V_, F_ = vf[-1]; V_ = np.c_[V_[:, 0], V_[:, 2], V_[:, 1]] + (c + V3(0, .030, z + .006)); vf[-1] = (V_, F_)
            elif style == 'moon':
                P = [(math.sin(a), math.cos(a)) for a in np.linspace(-2.2, 2.2, 21)]; vf.append(sweep([c + V3(x * .095, .125 - .095 * y_, z + .004) for x, y_ in P], [.003 + .017 * math.cos((i - 10) / 10 * 1.45) for i in range(21)], 6, up=[0, 0, 1], flat=.16))
            elif style == 'horns':
                for q in (-1, 1): vf.append(sweep([c + V3(q * .08, .055, .05), c + V3(q * .125, .09, .06), c + V3(q * .150, .15, .05), c + V3(q * .140, .215, .02), c + V3(q * .115, .26, -.005)], [.019, .018, .014, .009, .001], 9))
            V, F = merge(*vf); s.add(V, F, 'metal', crest, 'Head', name='crest')
    def menpo(s, slot, top=.40, off=.008, mouth=None, mat='lacquer', budget=700, nose=True, stache=None):
        """half mask from under the eyes to the throat"""
        B = s.B; ch = B.H - .232 * B.H / 1.74; P = B.V; h = (P[:, 1] - ch) / (B.H - ch); th = np.abs(np.arctan2(P[:, 0], P[:, 2] - B.j('head')[2] + .01)); lim = top + .055 * (np.exp(-(P[:, 0] / .020) ** 2) if nose else -np.exp(-(P[:, 0] / .020) ** 2)) - .02 * smoothstep(.5, 1.3, th)
        k = np.minimum.reduce([(lim - h) * .232, (h + .22) * .232, (1.42 - th) * .08]); k = np.where(s.wHead + s.wNeck > .5, k, -1)
        def tint(V, N): hh = (V[:, 1] - ch) / (B.H - ch); w = np.exp(-(V[:, 0] / .024) ** 2 - ((hh - .185) / .018) ** 2); c = np.ones((len(V), 3)); c *= 1 - .9 * w[:, None]; g = np.abs(np.sin(hh * 38 + np.abs(V[:, 0]) * 40)) ** 8 * (np.abs(V[:, 0]) > .02) * (hh > .05); return c * (1 - .35 * g[:, None])
        s.shell(k, lambda u: off + .006 * np.exp(-((h[u] - .10) / .05) ** 2) * np.exp(-(P[u, 0] / .03) ** 2), mat, slot, budget, 1, 3, None, None, 'menpo', tint, .004, 2, False)
        if stache is not None: s.stache(stache, .0050, 11, .030, .046, .245, off=off + .004)
    def face(s, x, h):
        B = s.B; ch = B.H - .232 * B.H / 1.74; q = s.body_bvh.ray_cast(Vector((x, lerp(ch, B.H, h), .5)), Vector((0, 0, -1)), 1); return np.array(q[0])
    def beard(s, slot, length=.09, n=26, w=.007, full=True, seed=4, stache=True):
        """fine tufts rooted along the jaw; they follow the jaw bone"""
        r = np.random.RandomState(seed); L = []; n = int(n * 3.2); w = w * .52; K = s.B.H / 1.74
        for i in range(n):
            a = r.uniform(-1, 1); x = a * .044 * K; h = lerp(.085, .265, abs(a) ** 1.5) + r.normal(0, .020) if full else .07 + r.uniform(0, .05); p = s.face(x * (1 if full else .5), h); l = length * r.uniform(.55, 1.15) * (1 - .50 * abs(a)); L.append((p - V3(0, 0, .002), [(x * .10, -l * .35, .010 + .006 * (1 - abs(a))), (x * .06 + r.normal(0, .003), -l * .7, .010), (-x * .12 + r.normal(0, .005), -l, .003)], w * r.uniform(.7, 1.3)))
        if L: s.clumps(slot, L, 'beard', n=3, W=s.jawW(.85))
        if stache: s.stache(slot, w * 1.5)
    def jawW(s, k): W = np.zeros(faces.NBF); W[5] = 1 - k; W[faces.FB['jaw']] = k; return W
    def stache(s, slot, w=.0045, n=15, drop=.034, reach=.032, h=.262, seed=2, off=0):
        r = np.random.RandomState(seed); L = []
        for q in (-1, 1):
            for i in range(n): t = (i + .5) / n; x = .002 + .021 * t; k = .55 + .45 * math.sin(math.pi * min(1, t + .25)); L.append((s.face(q * x, h + r.normal(0, .006)) + V3(0, 0, off - .001), [(q * reach * .32 * k, -.005 + r.normal(0, .0012), .0050), (q * reach * .72 * k, -drop * .38 * (1 - .4 * t) + r.normal(0, .0015), .0025), (q * reach * (.95 + .2 * r.rand()) * k, -drop * (1 - .55 * t) * r.uniform(.75, 1.15), -.004)], w * r.uniform(.6, 1.0)))
        W = np.zeros(faces.NBF); W[5] = .75; W[faces.FB['mouth']] = .25; s.clumps(slot, L, 'stache', n=3, W=W)
    # ------------------------------------------------ scarf wound twice around the neck; its free ends are simulated in the game (Ribbon in actors.js) and hang from s.knot
    def scarf(s, slot, seed=5, high=1.0):
        B = s.B; K = B.H / 1.74; ob = s.outer_bvh(); cz = B.j('neck_01')[2] + .012; r = np.random.RandomState(seed); nu, nv = 60, 22; A = np.arange(nu) / nu * TAU; ch = B.H - .232 * K
        def loop(yf, ys, yb, h, th, gap, folds, tw, ph, squash):
            # yf, ys, yb: height in front, at the sides and at the back; h half height, th half thickness of the roll
            y = np.array([ys + (yf - ys) * max(0, math.cos(a)) ** 1.6 + (yb - ys) * max(0, -math.cos(a)) ** 1.6 for a in A]); R = np.zeros(nu)
            for i, a in enumerate(A):
                d = V3(math.sin(a), 0, math.cos(a)); R[i] = max(s.rad(V3(0, y[i] + e * h, cz), d, ob, .150 * K) * (1 if e > -.5 else .97) for e in (-.8, -.3, .2, .7))
            for _ in range(5): R = np.maximum(R, (np.roll(R, 1) + np.roll(R, -1)) / 2) * .5 + (np.roll(R, 1) + np.roll(R, -1)) * .25
            V = []
            for i, a in enumerate(A):
                d = V3(math.sin(a), 0, math.cos(a)); c = V3(0, y[i], cz) + d * (R[i] + th * .62 + gap); w = 1 + .16 * math.sin(a * 2 + ph) + .10 * math.sin(a * 5 + ph * 2)
                for j in range(nv):
                    f = j / nv * TAU; o = math.cos(f); u = math.sin(f); q = f + a * tw + ph + .5 * math.sin(a * 3 + ph)
                    fo = (abs(math.sin(q * folds / 2)) ** .7 - .55) * .0085 * K + .003 * K * math.sin(q * (folds + 2) + a * 2); k = max(0, o) ** .5 if o > 0 else 0
                    hh = h * w * (1 + squash * math.sin(a * 1 + ph) * .15); V.append(c + d * (o * th * w + fo * (.25 + .75 * k)) + V3(0, u * hh - o * .006 * K + fo * .5 * u, 0))
            F = [(i * nv + j, i * nv + (j + 1) % nv, ((i + 1) % nu) * nv + (j + 1) % nv, ((i + 1) % nu) * nv + j) for i in range(nu) for j in range(nv)]; return np.array(V), [f[::-1] for f in F]
        yN = s.yN; lo = loop(yN - .040 * K, yN + .012 * K, yN - .006 * K, .034 * K, .019 * K, .004, 5, .8, 1.1, 1); hi = loop(yN + .010 * K * high, yN + .040 * K, yN + .038 * K, .029 * K, .017 * K, .007, 4, -1.1, 3.4, -1)
        back = max(lo[0][(np.abs(lo[0][:, 0]) < .03) & (lo[0][:, 2] < cz)][:, 2].min(), -9); kn = V3(.014 * K, yN + .004 * K, back + .004 * K); s.knot = kn
        k, kf = lathe([(0, -.024), (.017, -.021), (.026, -.010), (.027, .004), (.022, .016), (.012, .022), (0, .023)], 14); a = np.arctan2(k[:, 2], k[:, 0]); k = k * (1 + .10 * np.sin(a * 4 + k[:, 1] * 90))[:, None] * [1.25, 1, .85] @ np.array([[.94, .34, 0], [-.34, .94, 0], [0, 0, 1]]) * K + kn
        for V, F, nm in ((*lo, 'scarf1'), (*hi, 'scarf2'), (k, kf, 'scarfk')):
            W = np.zeros((len(V), len(BN))); t = smoothstep(yN - .055 * K, yN + .070 * K, V[:, 1]); fr = smoothstep(-.02, .10, V[:, 2] - cz); hd = np.clip(t - .45, 0, 1) * .62 * (1 - .35 * fr); lowr = (1 - t) * .72; W[:, bi['Head']] = hd; W[:, bi['spine_03']] = lowr; W[:, bi['neck_01']] = 1 - hd - lowr
            s.add(V, F, 'linen', slot, W=W, name=nm)
    # ------------------------------------------------ hats and hoods
    def jingasa(s, slot, crest=None, R=.215, h=.085):
        c = s.hc() + V3(0, .052, .004); V, F = lathe([(.0, h), (.02, h - .003), (R * .45, h * .62), (R * .8, h * .18), (R, -.012), (R * 1.005, -.018), (R * .98, -.016), (R * .5, h * .5), (.05, h * .8)], 36, c, tilt=-.10); s.add(V, F, 'lacquer', slot, 'Head', name='hat', two=True)
        if crest is not None: a = .0; V, F = lathe([(0, .0035), (.030, .003), (.032, 0)], 18); q = .56; V = np.c_[V[:, 0], V[:, 1] * math.cos(q) - V[:, 2] * math.sin(q), V[:, 1] * math.sin(q) + V[:, 2] * math.cos(q)]; s.add(V + c + V3(0, h * .43 - .008, R * .60), F, 'metal', crest, 'Head', name='mon')
        for q in (-1, 1): V, F = sweep([c + V3(q * .085, .0, .0), c + V3(q * .080, -.08, .02), c + V3(q * .045, -.155, .045), c + V3(0, -.172, .058)], .004, 5); s.add(V, F, 'cord', crest if crest is not None else slot, 'Head', name='chin')
    def kasa(s, slot, R=.27, h=.135, tilt=-.16, band=None):
        """woven sedge hat"""
        c = s.hc() + V3(0, .055, .0); pr = [(0.0, h), (.015, h - .002)] + [(R * t, h * (1 - t ** 1.12) + .004 * math.sin(t * 60)) for t in np.linspace(.12, 1, 15)] + [(R * .985, -.010), (R * .6, h * .32), (.07, h * .72)]
        V, F = lathe(pr, 44, c, lambda a, y: .008 * math.sin(a * 22), tilt=tilt)
        def tint(V, N): a = np.arctan2(V[:, 0] - c[0], V[:, 2] - c[2]); r = np.hypot(V[:, 0], V[:, 2] - c[2]); return np.repeat((.78 + .30 * np.abs(np.sin(a * 22)) * np.abs(np.sin(r * 105)) + .10 * np.sin(a * 5))[:, None], 3, 1)
        s.add(V, F, 'straw', slot, 'Head', name='hat', two=True, tint=tint)
        for q in (-1, 1): V, F = sweep([c + V3(q * .09, .02, .0), c + V3(q * .082, -.08, .015), c + V3(q * .045, -.16, .045), c + V3(0, -.178, .058)], .005, 5); s.add(V, F, 'cord', band if band is not None else slot, 'Head', name='chin')
    def hood(s, slot, off=.017, open_=(.38, .66), wide=1.05, mat='linen', budget=1300, drape=.035, crown=.0, name='hood', tint=None, wrinkle=.004, face=True):
        """shinobi zukin: covers everything but the eye slit; `open_` = slit heights 0..1 of the face"""
        B = s.B; ch = B.H - .232 * B.H / 1.74; P = B.V; h = (P[:, 1] - ch) / (B.H - ch); th = np.abs(np.arctan2(P[:, 0], P[:, 2] - B.j('head')[2] + .02)); lo, hi = open_; e = np.maximum(np.abs(h - (lo + hi) / 2) / ((hi - lo) / 2), th / wide); slit = (np.maximum(np.abs(h - (lo + hi) / 2) - (hi - lo) / 2, 0) ** 2 * .054 + np.maximum(th - wide * (1 - .25 * np.abs(h - (lo + hi) / 2) / ((hi - lo) / 2) ** 1), 0) ** 2 * .0081) ** .5; k = np.where(e < 1, -(1 - e) * .03, slit + 1e-4) if face else np.where((th < wide) & (h < hi), -np.minimum((wide - th) * .09, (hi - h) * .23), np.maximum((th - wide) * .09, (h - hi) * .23) + 1e-4)
        low = (P[:, 1] - (s.yN - .075)); k = np.minimum(k, low); k = np.where((s.wHead + s.wNeck > .25) | ((s.arm < .25) & (P[:, 1] > s.yN - .075) & (np.hypot(P[:, 0], P[:, 2] - B.j('neck_01')[2]) < .155)), k, -1)
        def o(u): return off + drape * np.exp(-((h[u] + .12) / .13) ** 2) + wrinkle * (np.sin(P[u, 1] * 210 + np.sin(th[u] * 5) * 2.2) + .7 * np.sin(th[u] * 13 + P[u, 1] * 60)) * (h[u] < .42) + .010 * np.exp(-((th[u] - math.pi) / .6) ** 2 - ((h[u] - .55) / .25) ** 2) + crown * smoothstep(.6, 1, h[u])
        return s.shell(k, o, mat, slot, budget, 1, 4, None, None, name, tint, .007, 3, False)
    def eboshi(s, slot, h=.19):
        c = s.hc() + V3(0, .040, -.012); V, F = lathe([(.088, 0), (.092, .012), (.088, .05), (.078, h * .6), (.062, h * .9), (.040, h), (0, h * 1.01)], 24, c, tilt=-.12, sx=.86); V[:, 2] -= (V[:, 1] - c[1]) ** 2 * 1.2; s.add(V, F, 'silk', slot, 'Head', name='hat'); [s.add(*sweep([c + V3(q * .085, .01, .0), c + V3(q * .078, -.09, .025), c + V3(0, -.155, .062)], .003, 5), 'cord', slot, 'Head', name='chin') for q in (-1, 1)]
    def fox(s, slot, mark):
        """kitsune mask: smooth white shell with muzzle, ears and red paint"""
        B = s.B; ch = B.H - .232 * B.H / 1.74; P = B.V; h = (P[:, 1] - ch) / (B.H - ch); th = np.abs(np.arctan2(P[:, 0], P[:, 2] - B.j('head')[2] + .01)); k = np.minimum.reduce([(1.12 - th) * .08, (h - .02) * .23, (.86 - h) * .23]); k = np.where(s.wHead > .5, k, -1)
        def tint(V, N):
            hh = (V[:, 1] - ch) / (B.H - ch); x = np.abs(V[:, 0]); c = np.ones((len(V), 3)); eye = ((x - .031) / .017) ** 2 + ((hh - .485 - (x - .03) * 3.) / .030) ** 2 < 1; rim = ((x - .032) / .025) ** 2 + ((hh - .490 - (x - .03) * 3.) / .055) ** 2 < 1; wh = (np.abs(hh - (.30 - (x - .02) * 1.2)) < .012) & (x > .022) & (x < .05); fore = (np.hypot(x / .010, (hh - .70) / .05) < 1); c[rim] = (.75, .05, .04); c[wh] = (.75, .06, .05); c[fore] = (.80, .08, .06); c[eye] = .015; ns = np.hypot(x / .011, (hh - .335) / .022) < 1; c[ns] = (.12, .03, .03); return c
        p = s.shell(k, lambda u: .024 + .036 * np.exp(-(P[u, 0] / .020) ** 2 - ((h[u] - .33) / .085) ** 2) + .004 * np.exp(-((h[u] - .1) / .06) ** 2), 'lacquer', slot, 4200, 2, 14, None, None, 'mask', tint, .006, 2, False)
        for q in (-1, 1): a = s.face(q * .045, .80) + V3(0, 0, .024); V, F = sweep([a + V3(0, -.012, 0), a + V3(q * .010, .025, -.002), a + V3(q * .018, .062, -.012)], [.021, .015, .001], 8, up=[0, 0, 1], flat=.45); s.add(V, F, 'lacquer', slot, 'Head', name='ear', tint=lambda V, N, a=a: np.where((N[:, 2:3] > .4) & (np.abs(V[:, 0:1] - a[0] - q * .010) < .008), (.8, .07, .05), (1., 1., 1.)))
    # ------------------------------------------------ robes
    def robe(s, slot, end=.95, flare=.03, mat='linen', budget=2400, name='robe', tint=None, wrap=True, wear=.02, sim=True):
        """kimono skirt from the obi to the ankles with the front overlap"""
        B = s.B; yT = s.yW + .05; yB = lerp(B.j('thigh_l')[1], B.j('foot_l')[1], end); m = 28; n = 80; V = []; cz = B.j('pelvis')[2]; tw = (s.arm < .3) & (np.abs(B.V[:, 1] - s.yW) < .03); w0 = np.abs(B.V[tw, 0]).max() + .010; d0 = np.abs(B.V[tw, 2] - cz - .012).max() + .008      # cinched to the waist it hangs from
        for i in range(m):
            t = i / (m - 1); y = lerp(yT, yB, t)
            for k in range(n): a = k / n * TAU; dx, dz = math.sin(a), math.cos(a); w = lerp(min(w0, .155), .185 + flare, smoothstep(.10, .55, t)); d = lerp(min(d0, .125), .145 + flare, smoothstep(.10, .55, t)); f = .012 * t * math.sin(a * 9 + 1.3) + .010 * t * math.sin(a * 5); ov = .020 * smoothstep(.55, .75, a / TAU * 2 if a < math.pi else 0) * 0; V.append((dx * (w + f), y, cz + .012 + dz * (d + f)))
        V = np.array(V); F = [(i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k) for i in range(m - 1) for k in range(n)]; s.pushout(V, .014)
        if sim: o = mkobj('rb', V, F); pin = np.zeros(m * n); pin[:n * 4] = 1; V = cloth(o, s.colliders, pin, frames=20, bending=1.0, tension=18); s.pushout(V, .008); s.colliders.append(o)
        tt = np.repeat(np.linspace(0, 1, m), n); W = s.skirtW(V, F, tt, 60); s.parts.append(Part(V, F, mat, slot, budget, tint or dirt(.7, .02, .3), W, True, name=name, sway=tt ** 2 * .45))
        if wrap:     # the overlapping front edge
            G = V.reshape(m, n, 3); pts = []; 
            for i in range(1, m): t = i / (m - 1); x = lerp(-.020, -.075, t); r = G[i]; j = int(np.argmin(np.where(r[:, 2] > cz, np.abs(r[:, 0] - x), 9))); pts.append(r[j] + V3(0, 0, .004))
            pts = laplace(np.array(pts), np.array([(i, i + 1) for i in range(len(pts) - 1)]), 2); V2, F2 = sweep(pts, .011, 6, up=[0, 0, 1], flat=.35); s.add(V2, F2, mat, slot, W=interp(bvh_of(V, F), V, F, W, V2), name='edge', tint=(.72, .72, .72), sway=np.linspace(0, 1, len(V2)) ** 2 * .45)
    def coat(s, slot, sleeve=.10, hem=.52, open_=.10, loose=.034, mat='silk', budget=2600, lining=None, trim=None, name='coat', sim=True, wide=0, tint=None, sl_loose=.05):
        """haori / jinbaori worn over everything, open at the front"""
        B = s.B; y = B.V[:, 1]; front = B.V[:, 2] > B.j('neck_01')[2] - .01; yB = s.yW - hem; k = np.minimum.reduce([y - yB, s.yN + .012 - y + .10 * smoothstep(.0, .09, np.abs(B.V[:, 0]) - .06), (sleeve - s.tArm) * s.La]); vl = np.where(front & (s.arm < .4), np.abs(B.V[:, 0]) - open_, 1); k = np.minimum(k, vl); k = np.where(s.wHead > .4, -1, k)
        if hem > .2:
            # build as torso shell + lofted skirt so the coat never follows the legs
            k = np.minimum(k, y - (s.yW - .05))
        def off(u): a = smoothstep(.3, .9, s.arm[u]); return loose + .012 * (1 - a) + a * sl_loose * smoothstep(.1, .5, s.tArm[u]) + wide * a * smoothstep(.2, 1, -s.N[u, 1]) * smoothstep(.25, .7, s.tArm[u])
        p = s.shell(k, off, mat, slot, budget, 1, 8, dict(frames=16, bending=1.2, tension=14) if sim else None, (lambda u: np.maximum(smoothstep(s.yN - .06, s.yN - .02, y[u]), .0)) if sim else None, name, tint, .02)
        if hem > .2:
            ob = s.torso_bvh(); n = 60; m = 16; cz = B.j('pelvis')[2]; a0 = math.atan2(open_ * 1.05, .16); V = []
            for i in range(m):
                t = i / (m - 1); yy = lerp(s.yW + .02, yB, t)
                for q in range(n): a = lerp(a0 * (1 - .25 * t), TAU - a0 * (1 - .25 * t), q / (n - 1)); d = V3(math.sin(a), 0, math.cos(a)); r = s.rad(V3(0, max(yy, s.yW - .16), cz), d, ob, .34); V.append(V3(0, yy, cz) + d * (max(r, .13) + .020 + .055 * t + .010 * t * math.sin(a * 8)))
            V = np.array(V); F = [(i * n + q, i * n + q + 1, (i + 1) * n + q + 1, (i + 1) * n + q) for i in range(m - 1) for q in range(n - 1)]; V = laplace(V, edges(F), 6, .5, boundary(F, len(V))); tt = np.repeat(np.linspace(0, 1, m), n); W = s.skirtW(V, F, tt, 40); W2 = np.zeros_like(W); W2[:, bi['pelvis']] = 1; W = W * .45 + W2 * .55; s.parts.append(Part(V, F, mat, slot, 1300, tint, W, True, name=name + 's', sway=tt ** 1.5 * .9))
            if trim is not None:
                for q in (0, n - 1): L = V.reshape(m, n, 3)[:, q]; V2, F2 = sweep(L + V3(0, 0, .003), .014, 6, up=[0, 0, 1], flat=.3); s.add(V2, F2, mat, trim, W=interp(bvh_of(V, F), V, F, W, V2), name='trim', sway=np.linspace(0, 1, len(V2)) ** 1.5 * .9)
    def wings(s, slot, w=.15):
        """kataginu: stiff winged shoulders"""
        for q, b in ((1, 'l'), (-1, 'r')):
            y = s.yN + .005; V, F = grid(lambda u, v: V3(q * (.055 + (.12 + w) * u), y - .010 - .055 * u ** 1.6 + .028 * math.sin(u * 2.2) - .02 * abs(v - .5) * 2, s.B.j('neck_01')[2] + lerp(-.115, .125, v) * (1 - .35 * u)), 9, 9, .006); W = np.zeros((len(V), len(BN))); t = smoothstep(.10, .25, np.abs(V[:, 0])) * .45; W[:, bi['clavicle_' + b]] = t; W[:, bi['spine_03']] = 1 - t; s.add(V, F, 'silk', slot, W=W, name='wing')
        V, F = [], []
    def tuck(s, name, to=.5):
        """take away what an outer sleeve covers, so the inner one cannot work its way through"""
        ax = abs(s.B.j('upperarm_l')[0]); hx = abs(s.B.j('hand_l')[0])
        for p in s.parts:
            if p.name == name: x = (np.abs(np.asarray(p.V)[:, 0]) - ax) / (hx - ax); m = (x > .03) & (x < to); p.F = [f for f in p.F if not all(m[i] for i in f)]
    def intohakama(s):
        """the jacket is tucked into the hakama: what lies below the sash cannot be seen and must not come through"""
        for p in s.parts:
            if p.name == 'jacket': V = np.asarray(p.V); m = (V[:, 1] < s.yW - .028) & (np.abs(V[:, 0]) < abs(s.B.j('upperarm_l')[0]) + .06); p.F = [f for f in p.F if not any(m[i] for i in f)]
    def throat(s, slot, mat='linen', off=.007):
        """a cloth closed up to the jaw, under the armour"""
        P = s.B.V; k = np.minimum.reduce([s.yN + .055 - P[:, 1], P[:, 1] - (s.yC - .06), .13 - np.abs(P[:, 0])]); k = np.where(s.wHead + (s.tArm * (s.arm > .4) > .02) < .85, k, -1)
        s.shell(k, lambda u: np.full(len(u), off), mat, slot, 500, 1, 2, None, None, 'throat', None, .004, 3, False)
    def fur(s, slot, y0=None, y1=None, n=170, L=.075, w=.017, seed=6, budget=None, arms=.22):
        """fur mantle over the shoulders: overlapping tapered tufts"""
        B = s.B; r = np.random.RandomState(seed); ob = s.outer_bvh({'jacket'}); y0 = y0 or s.yC + .02; k = (B.V[:, 1] > y0) & (B.V[:, 1] < s.yN + .03) & (s.tArm * (s.arm > .4) < arms) & (s.wHead < .2) & ~((np.abs(B.V[:, 0]) < .05) & (B.V[:, 2] > B.j('neck_01')[2] + .02)) & ~((s.N[:, 1] < .30) & (np.abs(B.V[:, 0]) > abs(B.j('upperarm_l')[0]) - .09) & (np.abs(s.N[:, 2]) < .93)); I = np.flatnonzero(k); P = []; vf = []; wt = []
        for i in r.permutation(I):
            p = B.V[i]
            if all(np.linalg.norm(p - q) > .024 for q in P): P.append(p); nn = s.N[i]; ax = abs(B.j('upperarm_l')[0]); q_ = float(smoothstep(ax - .05, ax + .05, abs(p[0]))); d0 = V3(0, -1, 0) * (1 - q_) + V3(np.sign(p[0]), -.15, 0) * q_; d = d0 - nn * np.dot(d0, nn); d /= np.linalg.norm(d) + 1e-6; h = ob.ray_cast(Vector(p + nn * .16), Vector(-nn), .2); a = (np.array(h[0]) if h[0] is not None else p) + nn * .004; l = L * r.uniform(.7, 1.3); j = r.normal(0, .012, 3); vf.append(sweep([a, a + nn * .024 + d * l * .35 + j * .4, a + nn * .020 + d * l * .75 + j, a + nn * .004 + d * l * 1.1 + j * 1.6], [w, w * 1.05, w * .6, w * .05], 5, up=nn, flat=.55, cap=False)); wt += [s.A[i]] * len(vf[-1][0])
        V, F = merge(*vf); s.add(V, F, 'fur', slot, W=np.array(wt), two=True, name='fur', tint=lambda V, N: np.repeat(r.uniform(.65, 1.25, len(V))[:, None], 3, 1))
    def crownlocks(s, slot, h=.33, n=64, w=.0095, off=.0165, seed=9, part=.012, name='lock', **hl):
        """locks combed from the brow over the crown down to a low tie, parted in the middle"""
        r = np.random.RandomState(seed); L = []; T = s.onscalp(math.pi, h, off); c = s.hc(); dT = (T - c) / np.linalg.norm(T - c); pT = -math.atan2(-dT[2], dT[1])
        for i in range(n):
            q = (i + .5 + r.uniform(-.4, .4)) / n * 2 - 1; th = q * 1.32; h0 = float(s.hairline(np.abs(th), **hl)) + r.uniform(0, .03) + (.10 * r.rand() if i % 3 == 0 else 0); A = s.onscalp(th, h0, .0015); d = (A - c) / np.linalg.norm(A - c); pA = math.atan2(d[2], d[1]); xA = d[0]; pts = [A]
            for t in np.linspace(.09, .95, 9):
                f = lerp(pA, pT, t); x = np.interp(t, [0, .25, .5, .8, 1], [xA, xA * 1.10 + part * np.sign(xA), xA * 1.02, xA * .55, dT[0] + xA * .10]); k = math.sqrt(max(.05, 1 - x * x)); dd = V3(x, math.cos(f) * k, math.sin(f) * k); rr = s.rad(c, dd, s.body_bvh, .2); pts.append(c + dd * (rr + off * (.94 + .30 * r.rand()) * min(1, .55 + t * 3)))
            pts.append(T); cc, _ = path(pts, 14); g_ = r.choice([.6, .9, 1.25, 1.8], p=[.28, .30, .27, .15]); L.append(strand(cc, [w * g_ * f * (.8 + .4 * r.rand()) for f in (.12, .42, .78, .98, 1.05, 1.05, 1, .98, .95, .88, .78, .66, .52, .4)], 4, A - c, .26, r))
        return s.addhair(L, slot, name)
    def sagegami(s, slot, tie, h=.33, L=.46, w=.030, n=30, seed=4, tie2=True):
        """the way a woman wore her hair in 1580: gathered low at the nape and left to fall down the back (piled up hair is a century younger)"""
        r = np.random.RandomState(seed); p = s.onscalp(math.pi, h, .010); ob = s.torso_bvh(); ys = np.linspace(p[1], p[1] - L, 12); zs = []; zm = p[2] - .004
        for y in ys:      # it hangs from whatever sticks out furthest, and does not go back in quickly
            q = ob.ray_cast(Vector((0, y, -.8)), Vector((0, 0, 1)), 1.2); z = q[0][2] - .012 if q[0] is not None else zm; zm = min(z, zm + .010); zs.append(zm)
        zs = np.array(zs); L_ = []; ws = []; J = {b: s.B.j(b)[1] for b in ('spine_01', 'spine_02', 'spine_03')}
        for i in range(n):
            q = math.sqrt((i + .5) / n); a = i * 2.4; o = V3(math.cos(a) * q, 0, math.sin(a) * q * .42) * w * .62; ln = r.uniform(.80, 1.06); pts = []
            for k, (y, z) in enumerate(zip(ys, zs)): t = k / 11; f = np.interp(t, [0, .06, .22, .5, .8, 1], [.62, .60, 1.0, 1.15, 1.0, .72]); pts.append(V3(o[0] * f + r.normal(0, .0012) * t, p[1] + (y - p[1]) * ln, z - .010 * min(1, t * 6) + o[2] * f - abs(o[0]) * .05))
            c, _ = path(pts, 12); L_.append(strand(c, [w * (.30 if i % 4 else .18) * f for f in (.72, .86, 1, 1.05, 1.05, 1.05, 1, .95, .85, .66, .40, .04)], 4, [0, 0, 1], .55, r))
        Y = np.concatenate([v[:, 1] for v, _, _ in L_]); W = np.zeros((len(Y), len(BN))); K = [('Head', p[1] - .015), ('neck_01', p[1] - .07), ('spine_03', J['spine_03'] + .02), ('spine_02', J['spine_02']), ('spine_01', J['spine_01'] - .1)]
        yy = [k[1] for k in K][::-1]; pos = np.interp(Y, yy, np.arange(len(K))[::-1])
        for i, (b, _) in enumerate(K): W[:, bi[b]] = np.clip(1 - np.abs(pos - i), 0, 1)
        s.addhair(L_, slot, 'tail', W=W, sway=np.clip((p[1] - .05 - Y) / L, 0, 1) * .45)
        V, F = sweep([p + V3(0, .010, .002), p + V3(0, -.004, -.010), V3(p[0], p[1] - .024, zs[1] - .010)], [w * .60, w * .66, w * .58], 10, flat=.72); s.add(V, F, 'cord', tie, 'Head', name='tie')
        if tie2: k = 6; V, F = sweep([V3(0, ys[k] + e, zs[k] - .012) for e in (.011, .004, -.004, -.011)], [w * .70, w * .78, w * .78, w * .70], 10, flat=.50); q = s.add(V, F, 'cord', tie, 'spine_03', name='tie')
    def bun(s, slot, pin=None, style='shimada'):
        """nihongami: swept volume with a folded topknot and combs"""
        p = s.onscalp(math.pi, .86, .006); vf = [lathe([(0, -.03), (.022, -.028), (.034, -.012), (.036, .004), (.028, .020), (.012, .028), (0, .030)], 14)]; V, F = vf[0]; V = V * [1.15, 1, 1.35] + p + V3(0, .022, -.012); q = s.add(V, F, 'hair', slot, 'Head', name='bun'); q.UV = (lambda P, o=p: np.c_[np.abs(np.arctan2(P[:, 0] - o[0], P[:, 2] - o[2])) / math.pi * .45, np.abs(P[:, 1] - o[1]) / 1.4]); q.hair = True
        c, _ = path([p + V3(0, .02, -.03), p + V3(0, .055, -.025), p + V3(0, .062, .015), p + V3(0, .040, .045)], 8); V, F = sweep(c, [.018, .021, .022, .021, .020, .019, .017, .012], 8, flat=1.3); s.addhair([strand(c + V3(x, 0, 0), [.62 * f for f in (.018, .021, .022, .021, .020, .019, .017, .012)], 6, None, 1.2, s.rs, cap=True) for x in (-.012, 0, .012)], slot, 'bun2')
        s.addhair([strand(path([s.onscalp(q * 1.15, .56 + e * .4, .006), s.onscalp(q * 1.55, .58 + e, .026), s.onscalp(q * 2.0, .52 + e, .028), s.onscalp(q * 2.6, .42 + e * .6, .014)], 8)[0], [.7 * f for f in (.006, .013, .018, .020, .020, .018, .014, .008)], 6, None, 1.3, s.rs, cap=True) for q in (-1, 1) for e in (-.055, 0, .055)], slot, 'wing')
        if pin is not None: V, F = sweep([p + V3(-.075, .040, .01), p + V3(.075, .040, .01)], .0035, 6); s.add(V, F, 'metal', pin, 'Head', name='pin'); V, F = sweep([s.onscalp(a, .90, .014) for a in np.linspace(-.7, .7, 7)], [.006, .010, .012, .012, .012, .010, .006], 6, flat=.4); s.add(V, F, 'lacquer', pin, 'Head', name='comb')
    def shorthair(s, slot, n=46, L=.055, w=.012, seed=9, messy=1.0, **hl):
        """tousled short cut: tapered tufts following the scalp"""
        r = np.random.RandomState(seed); R = []; n = int(n * 2.0)
        for i in range(n):
            th = r.uniform(-math.pi, math.pi); h0 = float(s.hairline(np.abs(th), **hl)); h = lerp(h0 + .02, 1.0, r.rand() ** .8); p = s.onscalp(th, h, .004); N = p - s.hc()
            if i % 5 < 2: e = r.uniform(.70, 1.5); h = 1.; N = V3(math.sin(th) * math.cos(e), math.sin(e), math.cos(th) * math.cos(e)); p = s.hc() + N * (s.rad(s.hc(), N, s.body_bvh, .2) + .006)
            N = N / np.linalg.norm(N); l = L * r.uniform(.7, 1.25)
            g = p - s.onscalp(math.pi, .97, .004); g = g / (np.linalg.norm(g) + 1e-6) * .5 + V3(math.sin(th) * .2, -1.1 * (1 - .75 * h), math.cos(th) * .2) + r.normal(0, .20 * messy, 3); g -= N * np.dot(g, N); g /= np.linalg.norm(g); k = r.uniform(.6, 1.4) * messy
            up = .010 + .010 * h; q = [p + g * l * f for f in (.35, .72, 1)]; q = [s.hc() + (x - s.hc()) / np.linalg.norm(x - s.hc()) * (s.rad(s.hc(), x - s.hc(), s.body_bvh, .2) + o) for x, o in zip(q, (up + .003 * k, up + .004 * k, up * .6 + .007 * max(0, r.normal(0, 1)) * messy))]; R.append((p, [q[0] - p, q[1] - p, q[2] - p - V3(0, l * .16 * (1 - h), 0)], w * .78 * r.uniform(.8, 1.3)))
        s.clumps(slot, R, 'tufts', split=2)
    def bangs(s, slot, seed=2, L=.075, n=11, w=.0085, spread=.75):
        """fringe: rooted well behind the hairline, falling in loose groups over the forehead"""
        r = np.random.RandomState(seed); R = []; K = s.B.H / 1.74
        for a in np.linspace(-spread, spread, n) + r.normal(0, .05, n):
            h = .915 + r.uniform(-.025, .025); p = s.onscalp(a * .86, h, .004); q = s.onscalp(a, .850, .0125); l = L * r.uniform(.72, 1.22); o = V3(math.sin(a), 0, math.cos(a)); g = r.normal(0, .010); R.append((p, [(q - p) * .55 + o * .004 + V3(0, .004, 0), q - p + o * .002, q - p + o * .003 + V3(g, -l * .5, 0) , q - p + o * (-.004 - .010 * abs(a)) + V3(g * 2.1, -l - .015 * abs(a), 0)], w * .82))
        s.clumps(slot, R, 'bangs', split=3)
    def pouch(s, slot, th=-.9, y=None, size=.045):
        y = y or s.yW - .035; ob = s.outer_bvh(); d = V3(math.sin(th), 0, math.cos(th)); c = V3(0, y, s.B.j('spine_01')[2]); r = s.rad(c, d, ob, .3); p = c + d * (r + size * .42); V, F = lathe([(0, -size), (size * .75, -size * .85), (size, -size * .2), (size * .9, size * .5), (size * .55, size * .8), (0, size * .85)], 12, sx=1, sz=.62); a = th; V = np.c_[V[:, 0] * math.cos(a) + V[:, 2] * math.sin(a), V[:, 1], -V[:, 0] * math.sin(a) + V[:, 2] * math.cos(a)] + p; s.add(V, F, 'leather', slot, 'pelvis', name='pouch')
    def apron(s, slot, y0=.30, length=.42, w=.30, bib=False, mat='linen'):
        ob = s.outer_bvh(); top = s.yW + (.27 if bib else .02); V = []; nu, nv = 13, 16
        for j in range(nv):
            y = lerp(top, s.yW - length, j / (nv - 1))
            for i in range(nu): a = lerp(-1, 1, i / (nu - 1)) * (w * (.55 if y > s.yW + .05 else 1.0)) / .30; d = V3(math.sin(a), 0, math.cos(a)); r = s.rad(V3(0, max(y, s.yW - .12), s.B.j('pelvis')[2]), d, ob, .34); V.append(V3(0, y, s.B.j('pelvis')[2]) + d * (r + .012 + .02 * smoothstep(s.yW, s.yW - length, y) * 0 + .03 * j / nv))
        F = [(j * nu + i, j * nu + i + 1, (j + 1) * nu + i + 1, (j + 1) * nu + i) for j in range(nv - 1) for i in range(nu - 1)]; V = laplace(np.array(V), edges(F), 5); W = s.skirtW(V, F, None, 20); up_ = V[:, 1] > s.yW; W[up_] = s.bodyW(V[up_]); W = laplace(W, edges(F), 8); s.add(V, F, mat, slot, W=W, two=True, name='apron', sway=np.repeat(np.linspace(0, 1, nv) ** 2, nu) * .4)

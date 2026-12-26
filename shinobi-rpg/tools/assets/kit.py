"""Wardrobe pieces for Sengoku-era characters."""
from tailor import *
V3 = lambda *a: np.array(a, float)
def lerp(a, b, t): return a + (b - a) * t
def dirt(lo=0.62, y0=0.0, y1=0.5, base=1.0):
    """earth-stained hem -> clean"""
    def f(V, N): 
        t = smoothstep(y0, y1, V[:, 1] + 0.05 * np.sin(V[:, 0] * 31) * np.sin(V[:, 2] * 27)); k = (lo + (1 - lo) * t)[:, None] * base; return np.repeat(k, 3, 1) * np.where(t[:, None] < 1, 1 + (1 - t[:, None]) * np.array([[.10, .02, -.08]]), 1)
    return f

class Kit(Char):
    # ------------------------------------------------ skin
    def skin(s, hands=True, head=True, forearm=False, feet=False, shins=False, torso=False, arms=False, chest=True, slot=0, budget=2600, cap=None):
        B = s.B; y = B.V[:, 1]; k = np.zeros(len(B.V), bool); ch = B.H - 0.232 * B.H / 1.74
        if head: k |= (s.wHead + s.wNeck > 0.45) | ((y > s.yN - 0.05) & (s.arm < 0.4) & (np.hypot(B.V[:, 0], B.V[:, 2]) < 0.13))
        if hands: k |= (s.tArm > 0.90) & (s.arm > .5)
        if forearm: k |= (s.tArm > 0.5) & (s.arm > .5)
        if arms: k |= s.arm > 0.5
        if torso: k |= (y > s.yW - 0.08) & (s.leg < 0.5)
        if chest: k |= (y > s.yN - .27) & (s.arm < .3) & (np.abs(B.V[:, 0]) < .125) & (B.V[:, 2] > B.j('neck_01')[2])
        if feet: k |= s.tLeg > 0.93
        if shins: k |= s.tLeg > 0.48
        if cap: thc = np.abs(np.arctan2(B.V[:, 0], B.V[:, 2] - B.j('head')[2] - .012)); k &= ~((y - ch) / (B.H - ch) > cap - .30 * smoothstep(.9, 1.9, thc))      # the helmet hides the crown: leave it out, so nothing can poke through
        u, F = s.region(k); V = B.V[u]
        def tint(V, N):
            c = np.ones((len(V), 3)); h = (V[:, 1] - ch) / (B.H - ch); fr = V[:, 2] > B.j('head')[2] + 0.05
            lw = np.exp(-(V[:, 0] / .021) ** 2 * 1.2 - ((h - .197) / .026) ** 2) * fr; c *= 1 - lw[:, None] * np.array([[.10, .30, .30]])
            cheek = np.exp(-((np.abs(V[:, 0]) - 0.042) ** 2 + (V[:, 1] - lerp(ch, B.H, .36)) ** 2) / 0.0007) * fr; c *= 1 - cheek[:, None] * np.array([[0.0, .10, .12]])
            kn = (s.B.H * 0.3 < V[:, 1]) & (np.abs(V[:, 0]) > 0.4); c[kn] *= (1, .95, .92); return c
        W = laplace(s.A[u], edges(F), 0)
        p = Part(V, F, 'skin', slot, budget, tint, W, name='skin'); s.parts.append(p)
        if head: s.eyes()
        return p
    def eyes(s, iris=(.12, .07, .045)):
        _, _, F, _, G = mh.base()
        for q in 'lr':
            fs = [f for f, g in zip(F, G) if g == f'helper-{q}-eye']; u = sorted({i for f in fs for i in f}); m = {a: k for k, a in enumerate(u)}; V = s.B.Vall[u]; c = (V.max(0) + V.min(0)) / 2; r = (V[:, 0].max() - V[:, 0].min()) / 2
            V, F2 = subdivide(V, [tuple(m[i] for i in f) for f in fs], 1); V = c + (V - c) * 1.035 + V3(0, 0, .0016)
            def tint(P, N, c=c, r=r):
                d = np.hypot(P[:, 0] - c[0], P[:, 1] - c[1]) / r; o = np.tile([1.5, 1.45, 1.4], (len(P), 1)); f = P[:, 2] > c[2]; o[f & (d < .62)] = np.array(iris) * 1.6; o[f & (d < .28)] = .02; return o
            s.add(V, F2, 'eye', 0, 'Head', tint=tint, name='eye'); sg = 1 if c[0] > 0 else -1       # lash line on the upper lid
            pts = []
            for a in np.linspace(-1.05, 1.12, 9): x = c[0] + sg * math.sin(a) * r * 1.04; h = s.body_bvh.ray_cast(Vector((x, c[1] + r * (.40 * math.cos(a * 1.25) + .02 + .05 * a), .4)), Vector((0, 0, -1)), .6); pts.append(np.array(h[0]) + V3(0, 0, .0008) if h[0] is not None else c + V3(x - c[0], r * .4, r))
            LV, LF = sweep(pts, [.0004, .0011, .0016, .0018, .0019, .0019, .0018, .0014, .0005], 5, up=[0, 0, 1], flat=.6); s.add(LV, LF, 'eye', 10, 'Head', tint=(.10, .08, .08), name='lash')
    def brows(s, slot, w=0.0065, angle=0.15, y=0.605, thick=1.0, length=.034):
        B = s.B; ch = B.H - 0.232 * B.H / 1.74
        for q in (1, -1):
            pts = []
            for i in range(7):
                t = i / 6; x = q * (0.013 + length * t); yy = lerp(ch, B.H, y) + 0.006 * math.sin(t * 2.4) + angle * 0.02 * (t - .5); h = s.body_bvh.ray_cast(Vector((x, yy, 0.4)), Vector((0, 0, -1)), 0.6); pts.append(np.array(h[0]) + V3(0, 0, 0.0012))
            V, F = sweep(pts, [w * thick * f for f in (.55, .9, 1, .95, .8, .55, .2)], 6, flat=0.35, up=[0, 0, 1]); s.add(V, F, 'hair', slot, 'Head', name='brow')
    # ------------------------------------------------ cloth
    def pants(s, slot, knee=0.065, cuff=0.66, mat='linen', budget=2400, thigh=0.03, sim=True, name='pants', bend=0.35, tint=None, top=None):
        """tattsuke-hakama: full at the knee, gathered into the cuff at `cuff` (0 hip .. 1 ankle)"""
        B = s.B; top = top or s.yW + 0.05; k = np.minimum(top - B.V[:, 1], (cuff - s.tLeg) * s.Ll); k = np.where(s.arm > .5, -1, k)
        def off(u):
            t = s.tLeg[u] * (s.leg[u] > 0.3); o = 0.012 + .8 * thigh * smoothstep(0.02, 0.2, t) + .66 * knee * smoothstep(0.12, 0.42, t) * (1 - smoothstep(cuff - 0.14, cuff - 0.01, t) * 0.88)
            inner = np.sign(B.V[u, 0]) * s.N[u, 0]; return o * (1 - 0.72 * smoothstep(0.1, 0.8, -inner) * (1 - smoothstep(0.15, 0.4, t)))
        pin = lambda u: np.maximum(smoothstep(s.yW - 0.01, s.yW + 0.03, B.V[u, 1]), smoothstep(cuff - 0.05, cuff - 0.015, s.tLeg[u]))
        return s.shell(k, off, mat, slot, budget, 1, 8, dict(frames=26, bending=bend, tension=12) if sim else None, pin, name, tint or dirt(.7, .3, .75))
    def hakama(s, slot, flare=0.13, end=0.93, mat='silk', budget=2800, pleats=7, name='hakama', tint=None):
        """wide pleated hakama: one lofted skirt-like tube per leg, joined at the seat"""
        B = s.B; ob = s.outer_bvh()
        yT = s.yW + 0.04; yB = lerp(B.j('thigh_l')[1], B.j('foot_l')[1], end); m = 30; n = 84
        V = []; cz = B.j('pelvis')[2]
        for i in range(m):
            t = i / (m - 1); y = lerp(yT, yB, t)
            for k in range(n):
                a = k / n * TAU; dx, dz = math.sin(a), math.cos(a)
                w = lerp(0.155, 0.235 + flare, smoothstep(0, 1, t) ** .9); d = lerp(0.12, 0.14 + flare * .85, t ** .8)
                pl = 0.013 * smoothstep(0.02, .3, t) * abs(((a * pleats * 2 / TAU * 2) % 1) - .5) * 2 * (0.6 + .4 * abs(dz))
                split = 0.055 * smoothstep(.35, 1, t) * math.exp(-(dx / .20) ** 2)     # the leg division front/back
                V.append((dx * (w + pl), y, cz + 0.01 + dz * (d + pl - split)))
        V = np.array(V); F = [(i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k) for i in range(m - 1) for k in range(n)]
        s.pushout(V, 0.014)
        o = mkobj('hk', V, F); pin = np.zeros(m * n); pin[:n * 4] = 1
        V2 = cloth(o, s.colliders, pin, frames=22, bending=1.2, tension=20); s.pushout(V2, .008); s.colliders.append(o)
        W = s.bodyW(V2); tt = np.repeat(np.linspace(0, 1, m), n); W = s.skirtW(V2, F, tt, 34)
        p = Part(V2, F, mat, slot, budget, tint or dirt(.66, .02, .4), W, True, name=name, sway=tt ** 2 * .7); s.parts.append(p); return p
    def skirtW(s, V, F, t, it=20, keep=0.0):
        """weights for a skirt: legs blended across the middle, pelvis near the waist, calves only lower down"""
        B = s.B; W = np.zeros((len(V), len(BN))); x = V[:, 0]; w = 0.10
        L = smoothstep(-w, w, x); yk = B.j('calf_l')[1]; ya = B.j('foot_l')[1]; yh = B.j('thigh_l')[1]
        hip = smoothstep(yh - .22, yh + .03, V[:, 1]); cf = smoothstep(yk + .06, yk - .16, V[:, 1]) * .92
        cf = np.where(yk + .06 > yk - .16, 1 - smoothstep(yk - .16, yk + .06, V[:, 1]), 0) * .9
        for q, l in (('l', L), ('r', 1 - L)): W[:, bi[f'thigh_{q}']] += l * (1 - hip) * (1 - cf); W[:, bi[f'calf_{q}']] += l * (1 - hip) * cf
        W[:, bi['pelvis']] += hip; return laplace(W, edges(F), it)
    def jacket(s, slot, sleeve=0.9, loose=0.045, hem=0.16, mat='linen', budget=2800, open_=0.055, body=0.012, name='jacket', bend=.35, tint=None, wide=0.0, vdepth=.20, cuffpin=True, sim=True, collar=None, collar_mat='linen', cw=.034):
        """kosode top: torso + sleeves to `sleeve` (0 shoulder .. 1 wrist), V neck, skirt to waist-hem"""
        B = s.B; y = B.V[:, 1]; yV = s.yN - vdepth * B.H / 1.74; nk = s.yN + 0.028
        front = B.V[:, 2] > B.j('neck_01')[2] - 0.01
        vline = np.where(front, open_ * smoothstep(yV, s.yN + .01, y), 0)
        k = np.minimum.reduce([y - (s.yW - hem), nk - .012 - y + .10 * smoothstep(.0, .09, np.abs(B.V[:, 0]) - .06), (sleeve - s.tArm) * s.La])
        vl = np.where(front & (y > yV - .03) & (s.arm < .4), np.abs(B.V[:, 0]) - open_ * np.clip((y - yV) / (s.yN + .01 - yV), -1, 1.3), 1); k = np.minimum(k, vl); k = np.where(s.wHead > .4, -1, k)
        def off(u):
            a = s.arm[u]; t = s.tArm[u]; ar = smoothstep(.3, .9, a); o = body + 0.006 * smoothstep(s.yW + .05, s.yC, y[u])
            under = smoothstep(.2, 1, -s.N[u, 1]) * ar; o = o + ar * (loose * (.62 if cuffpin else .85) * smoothstep(.12, .5, t) * (1 - (smoothstep(sleeve - .16, sleeve - .02, t) * .8 if cuffpin else 0)) + 0.008) + under * wide * smoothstep(.25, .7, t)
            return o + 0.05 * (1 - smoothstep(s.yW - hem, s.yW - .02, y[u])) * (a < .3)
        def pin(u):
            c = smoothstep(sleeve - .07, sleeve - .03, s.tArm[u]) * (s.arm[u] > .5) if cuffpin else 0
            return np.maximum.reduce([c * np.ones(len(u)), np.exp(-((y[u] - s.yW) / .035) ** 2) * (s.arm[u] < .3), smoothstep(s.yN - .045, s.yN - .01, y[u]) * (s.arm[u] < .3), (np.abs(np.abs(B.V[u, 0]) - vline[u]) < .02) * front[u] * (y[u] > yV) * 1.0])
        p = s.shell(k, off, mat, slot, budget, 1, 7, dict(frames=24, bending=bend, tension=12) if sim else None, pin, name, tint)
        if collar is not None: s.collar(collar, yV, nk, open_, collar_mat, cw)
        s.neck_y = nk; return p
    def collar(s, slot, yV, nk, open_, mat='linen', w=.034, lift=.012, over=1):
        """eri: the folded band from the left waist, round the neck, to the right waist"""
        B = s.B; ob = s.outer_bvh(); cz = B.j('neck_01')[2]; c = V3(0, 0, cz)
        def pt(x, y, z, front):
            o = Vector((x, y, .5 if front else -.5)); h = ob.ray_cast(o, Vector((0, 0, -1 if front else 1)), 1.0); return np.array(h[0]) if h[0] is not None else V3(x, y, z)
        for q, zz in ((1, .004), (-1, .010)):
            pts = []
            for t in np.linspace(0, 1, 13):        # front diagonal from the opposite waist
                y = lerp(s.yW + .03, s.yN - .015, t); x = q * lerp(-.045, open_ * 1.05, t ** .85); p = pt(x, y, 0, True); pts.append(p + V3(0, 0, zz))
            a0 = pts[-1]; R = .068 * B.H / 1.74
            for t in np.linspace(.12, 1, 9):       # round the side of the neck to the nape
                a = lerp(.75, math.pi, t); pts.append(V3(q * math.sin(a) * R, lerp(a0[1] + .012, nk + .012, t ** .7), cz + math.cos(a) * R - .012 * t))
            pts = laplace(np.array(pts), np.array([(i, i + 1) for i in range(len(pts) - 1)]), 2, .5, fixed=np.array([i in (0, len(pts) - 1) for i in range(len(pts))]))
            V = []; m = len(pts); F = []
            for i in range(m):
                t = pts[min(i + 1, m - 1)] - pts[max(i - 1, 0)]; t /= np.linalg.norm(t); nrm = pts[i] - V3(0, pts[i][1], cz - .02); nrm = nrm - t * np.dot(nrm, t); nrm /= np.linalg.norm(nrm); sd = np.cross(t, nrm) * q
                ww = w * (1 if i < 13 else 1.05)
                for e, f in ((-.5, 0.0), (-.42, .009), (0, .012), (.42, .009), (.5, 0)): V.append(pts[i] + sd * ww * e + nrm * f)
            for i in range(m - 1):
                for k in range(4): F.append((i * 5 + k, i * 5 + k + 1, (i + 1) * 5 + k + 1, (i + 1) * 5 + k))
            W = s.bodyW(np.array(V), 2, F); s.add(V, F, mat, slot, W=W, two=True, name='collar')
    def belt(s, slot, y=None, h=.075, th=.012, mat='linen', knot=None, tilt=.0, budget=None, name='belt', n=36, tint=None):
        B = s.B; y = y or s.yW; ob = s.outer_bvh(); prof = [(-.5, 0), (-.46, .8), (-.2, 1), (.2, 1), (.46, .8), (.5, 0)]; m = len(prof)
        cs = np.array([[0, y + e * h, B.j('spine_01')[2] + .012] for e, _ in prof])
        V, F = s.rings(cs, lambda i, a: prof[i][1] * th + .001, n, ob, tilt=lambda i, a: tilt * math.cos(a), smooth=8)
        W = s.bodyW(V, 3, F); s.add(V, F, mat, slot, W=W, name=name, two=True, tint=tint)
        if knot:   # hanging tails + bow
            c = V.reshape(m, n, 3); kx = {'back': n // 2, 'front': 0, 'left': n // 6}[knot]; p = c[2:4, kx].mean(0); d = p - V3(0, p[1], cs[0][2]); d /= np.linalg.norm(d); sd = np.cross(V3(0, 1, 0), d)
            ks, kf = sweep([p + sd * -.03 + d * .012, p + d * .024, p + sd * .03 + d * .012], [.012, .022, .012], 7); parts = [(ks, kf)]
            for q in (-1, 1):
                pts = [p + d * .018, p + sd * q * .03 + d * .03 - V3(0, .05, 0), p + sd * q * .045 + d * .022 - V3(0, .13, 0), p + sd * q * .055 + d * .03 - V3(0, .22, 0)]; parts.append(sweep(pts, [.014, .02, .022, .024], 6, up=d, flat=.18))
            V2, F2 = merge(*parts); W2 = np.zeros((len(V2), len(BN))); W2[:, bi['pelvis']] = 1; s.add(V2, F2, mat, slot, W=W2, name='knot', tint=tint, sway=np.clip((p[1] - V2[:, 1]) / .22, 0, 1) * .5)
    def rope(s, slot, y, r=.007, mat='cord', turns=1, tilt=0): 
        ob = s.outer_bvh(); 
        for t in range(turns):
            cs = np.array([[0, y + t * r * 2.1, s.B.j('spine_01')[2] + .01]]); V, _ = s.rings(cs, lambda i, a: r * .7, 28, ob, tilt=lambda i, a: tilt * math.cos(a)); pts = np.r_[V, V[:1]]; V, F = sweep(pts, r, 6, cap=False, up=[0, 1, 0]); s.add(V, F, mat, slot, W=s.bodyW(V, 0), name='rope')
    def wraps(s, slot, a=.52, b=.96, limb='leg', off=.007, turns=7, mat='linen', budget=700, relief=.0035, name='wraps', tint=None):
        """kyahan / tekko: shell with spiral wrap relief"""
        t = s.tLeg if limb == 'leg' else s.tArm; g = s.leg if limb == 'leg' else s.arm; L = s.Ll if limb == 'leg' else s.La; k = np.minimum(t - a, b - t) * L; k = np.where(g > .4, k, -1); P = s.B.V
        ang = np.arctan2(P[:, 2], P[:, 0]) / TAU
        return s.shell(k, lambda u: off + relief * (((t[u] - a) / (b - a) * turns + ang[u]) % 1), mat, slot, budget, 1, 1, None, None, name, tint, .003, 2, False)
    def tabi(s, slot, sole=None, budget=500, straps=None):
        B = s.B; k = np.where(s.leg > .5, (s.tLeg - .90) * s.Ll, -1)
        p = s.shell(k, lambda u: .007 + .005 * (B.V[u, 1] < .03), 'linen', slot, budget, 1, 26, None, None, 'tabi', dirt(.6, -.02, .1), .003, 2, False)
        if sole is not None:
            for q in 'lr':
                f, b = B.j('ball_' + q), B.j('foot_' + q); ax = V3(f[0] - b[0], 0, f[2] - b[2]); ax /= np.linalg.norm(ax); sd = np.cross(V3(0, 1, 0), ax); c = (f + b) / 2; c[1] = 0
                L = .152 * B.H / 1.74; V, F = [], []; n = 22
                for yy, sc in ((-.001, .96), (.004, 1.03), (.010, 1.0)):
                    for i in range(n): a = i / n * TAU; x = math.cos(a); z = math.sin(a); w = .047 * (1 + .12 * x - .05 * abs(x)); V.append(c + ax * (x * L * sc + .012) + sd * z * w * sc + V3(0, yy, 0))
                for r in range(2):
                    for i in range(n): F.append((r * n + i, (r + 1) * n + i, (r + 1) * n + (i + 1) % n, r * n + (i + 1) % n))
                F.append(tuple(range(n))); F.append(tuple(range(2 * n, 3 * n))[::-1]); s.add(V, F, 'straw', sole, W=s.bodyW(np.array(V)), name='sole')
                if straps is not None:
                    ob = s.outer_bvh({'tabi'})
                    for tz, h in ((.055, .3), (-.035, .3)):
                        pts = []
                        for i in range(11):
                            a = lerp(-1.45, 1.45, i / 10); o = c + ax * (tz + .02); d = sd * math.sin(a) + V3(0, math.cos(a), 0); r = s.rad(o + V3(0, .012, 0), d, ob, .16); pts.append(o + V3(0, .012, 0) + d * (r + .003))
                        V, F = sweep(pts, .0045, 5, up=ax); s.add(V, F, 'cord', straps, W=s.bodyW(V), name='strap')
    # ------------------------------------------------ hair
    def scalp(s, u):
        B = s.B; P = B.V[u] - V3(0, 0, B.j('head')[2] + .012); th = np.abs(np.arctan2(P[:, 0], P[:, 2])); ch = B.H - .232 * B.H / 1.74; return (P[:, 1] - ch) / (B.H - ch), th
    def hairline(s, th, front=.845, temple=.70, ear=.60, nape=.18):
        return np.interp(th, [0, .35, .7, .95, 1.12, 1.30, 1.42, 1.62, 1.85, 2.4, math.pi], [front - .008, front, front - .02, temple + .02, temple - .06, .47, .43, ear - .02, ear - .12, nape + .06, nape])
    def hair(s, slot, off=.012, budget=1000, swept='back', groove=.0035, seed=3, shave=False, **hl):
        """scalp mass with combed grooves; swept back into a tie by default"""
        B = s.B; al = np.arange(len(B.V)); h, th = s.scalp(al); hl_ = s.hairline(th, **hl); hl_ = hl_ + .010 * np.sin(th * 21 + 1.3) * np.sin(th * 34) + .006 * np.sin(th * 57)      # no ruler-straight edge
        for q in s.parts:      # a shadow of fine hair on the skin, so that the edge is not a cap
            if q.name == 'skin':
                t0 = q.tint
                def soft(V, N, t0=t0):
                    P = V - V3(0, 0, B.j('head')[2] + .012); tq = np.abs(np.arctan2(P[:, 0], P[:, 2])); ch = B.H - .232 * B.H / 1.74; hq = (V[:, 1] - ch) / (B.H - ch); e = smoothstep(-.075, .015, hq - s.hairline(tq, **hl)) * (hq > .1) * (np.hypot(P[:, 0], P[:, 2]) < .2); return t0(V, N) * (1 - e[:, None] * np.array([[.62, .66, .68]]))
                q.tint = soft
        k = np.where(s.wHead > .3, (h - hl_) * .232, -1)
        if shave: k = np.where((np.abs(B.V[:, 0]) < .052) & (B.V[:, 2] > B.j('head')[2] - .045) & (h > .72), -.004, k)
        r = np.random.RandomState(seed); ph = r.rand(5) * TAU
        def o(u):
            h1, t1 = h[u], th[u] * np.sign(B.V[u, 0]); g = sum(np.sin(t1 * f + ph[i]) for i, f in enumerate((17, 29, 41))) / 3; e = smoothstep(0, .13, h1 - hl_[u]); return (.0012 + off * e) + groove * g * e
        p = s.shell(k, o, 'hair', slot, budget, 1, 2, None, None, 'hair', None, .002, 0, False); W = np.zeros_like(p.W); W[:, bi['Head']] = 1; p.W = W; return p
    def clumps(s, slot, roots, name='clump', n=5, sway=.0):
        """roots: list of (pos, [(dx,dy,dz)...] control offsets, width)"""
        vf = []
        for p, ctl, w in roots:
            c, _ = path([p] + [np.asarray(p) + np.asarray(d) for d in ctl], 7); vf.append(sweep(c, [w * f for f in (.7, 1, 1, .85, .62, .35, .04)], n, up=np.asarray(p) - s.hc(), flat=.42, cap=False))
        V, F = merge(*vf); s.add(V, F, 'hair', slot, 'Head', two=True, name=name)
    def locks(s, slot, tie_th=math.pi, tie_h=.80, n=30, w=.015, off=.014, seed=5, spread=1.0, name='lock', **hl):
        """combed locks lying on the scalp, from the hairline to the tie"""
        r = np.random.RandomState(seed); vf = []; T = s.onscalp(tie_th, tie_h, off); c = s.hc()
        for i in range(n):
            th = lerp(-2.5, 2.5, (i + .5 + r.uniform(-.35, .35)) / n) * spread; h0 = float(s.hairline(np.abs(th), **hl)) + .02; A = s.onscalp(th, h0, .004); pts = [A]
            for t in (.2, .42, .65, .86):
                d = (A - c) * (1 - t) + (T - c) * t; d = d / np.linalg.norm(d); d = d + V3(0, .55 * math.sin(math.pi * t) * (1 if h0 > .5 else .15), 0); d /= np.linalg.norm(d); rr = s.rad(c, d, s.body_bvh, .2); pts.append(c + d * (rr + off * (.75 + .5 * r.rand())))
            pts.append(T); cc, _ = path(pts, 10); vf.append(sweep(cc, [w * f * (.8 + .4 * r.rand()) for f in (.35, .8, 1, 1, 1, .95, .85, .7, .55, .4)], 5, up=A - c, flat=.36, cap=False))
        V, F = merge(*vf); W = np.zeros((len(V), len(BN))); W[:, bi['Head']] = 1; s.add(V, F, 'hair', slot, W=W, two=True, name=name)
    def hc(s): return s.B.j('head') + V3(0, .075, .012)
    def onscalp(s, th, h, off=.012):
        c = s.hc(); y = lerp(s.B.H - .232 * s.B.H / 1.74, s.B.H, h); o = V3(c[0], min(y, c[1] + .02), c[2]); d = V3(math.sin(th), 0, math.cos(th)); up = max(0, (y - o[1])); d = d * .10 + V3(0, up, 0); d /= np.linalg.norm(d); r = s.rad(o, d, s.body_bvh, .2); return o + d * (r + off)
    def ponytail(s, slot, tie, h=.80, length=.26, w=.026, high=True, n=9, seed=1, up=.045):
        """bundle of tapered locks from a tied knot at the crown/back"""
        r = np.random.RandomState(seed); p = s.onscalp(math.pi, h, .008); vf = []
        for i in range(n):
            j = r.normal(0, 1, 3) * .35; a = i / n * TAU; o = V3(math.cos(a), math.sin(a) * .6, 0) * w * .45; L = length * (.75 + .4 * r.rand())
            pts = [p + o * .6, p + o + V3(0, up, -.03), p + o * 1.7 + V3(j[0] * .02, up * .55, -.085), p + o * 1.9 + V3(j[0] * .035, -L * .42, -.105 + j[2] * .02), p + o * 1.1 + V3(j[0] * .05, -L, -.085 + j[2] * .03)]
            c, _ = path(pts, 9); vf.append(sweep(c, [w * .55 * f for f in (.55, .8, 1, 1, .95, .85, .65, .4, .05)], 6, up=[0, 0, 1], flat=.7, cap=False))
        V, F = merge(*vf); s.add(V, F, 'hair', slot, 'Head', name='tail', two=True, sway=np.clip((p[1] - V[:, 1]) / length, 0, 1) * .8)
        V, F = sweep([p + V3(0, 0, .004), p + V3(0, up * .5, -.016), p + V3(0, up * 1.05, -.032)], w * .62, 8); s.add(V, F, 'cord', tie, 'Head', name='tie')
    def topknot(s, slot, tie):
        p = s.onscalp(math.pi, .93, .01); c, _ = path([p, p + V3(0, .028, .0), p + V3(0, .042, .035), p + V3(0, .032, .085)], 8); V, F = sweep(c, [.012, .014, .013, .013, .014, .016, .017, .014], 8, flat=.8); s.add(V, F, 'hair', slot, 'Head', name='tail'); V, F = sweep([p + V3(0, .012, 0), p + V3(0, .03, .002)], .0165, 8); s.add(V, F, 'cord', tie, 'Head', name='tie')
    def band(s, slot, h=.80, w=.03, mat='linen', tails=True, off=.016):
        """hachimaki"""
        ob = s.outer_bvh(); c = s.hc(); ch = s.B.H - .232 * s.B.H / 1.74; y = lerp(ch, s.B.H, h); cs = np.array([[0, y + e * w, c[2]] for e in (-.5, -.4, .4, .5)]); V, F = s.rings(cs, lambda i, a: .003 + (.004 if i in (1, 2) else 0), 28, ob, tilt=lambda i, a: .012 * math.cos(a), rmax=.16, smooth=6); s.add(V, F, mat, slot, 'Head', two=True, name='band')
        if tails:
            p = V.reshape(4, 28, 3)[1:3, 14].mean(0); vf = [sweep([p + V3(0, 0, -.004), p + V3(q * .03, -.02, -.05), p + V3(q * .05, -.09, -.075), p + V3(q * .045, -.17, -.07)], [.012, .016, .018, .02], 6, up=[0, 0, 1], flat=.15) for q in (-1, .6)]; V, F = merge(*vf); s.add(V, F, mat, slot, 'Head', name='tails', sway=np.clip((p[1] - V[:, 1]) / .17, 0, 1))

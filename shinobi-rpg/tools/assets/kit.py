"""Wardrobe pieces for Sengoku-era characters."""
from tailor import *
import faces
V3 = lambda *a: np.array(a, float)
def lerp(a, b, t): return a + (b - a) * t
def dirt(lo=0.62, y0=0.0, y1=0.5, base=1.0):
    """earth-stained hem -> clean"""
    def f(V, N): 
        t = smoothstep(y0, y1, V[:, 1] + 0.05 * np.sin(V[:, 0] * 31) * np.sin(V[:, 2] * 27)); k = (lo + (1 - lo) * t)[:, None] * base; return np.repeat(k, 3, 1) * np.where(t[:, None] < 1, 1 + (1 - t[:, None]) * np.array([[.10, .02, -.08]]), 1)
    return f

HU, HV = .28, 1.4        # metres covered by the packed hair coordinates (across, along)
def strand(c, rad, n, up, flat, rs, cap=False):
    """one tapered lock along c: vertices, faces and hair coordinates (u across the lock in metres, v along it)"""
    c = np.asarray(c, float); V, F = sweep(c, rad, n, up=up, flat=flat, cap=cap); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(c, axis=0), axis=1))]; tri_ = np.abs(2 * np.arange(n) / n - 1); r = np.max(rad); o = rs.uniform(0, .9 - 2 * r / HU); v0 = rs.uniform(0, .5)
    return V, F, np.array([(o + 2 * r * tri_[k] / HU, v0 + L[i] / HV) for i in range(len(c)) for k in range(n)])
class Kit(Char):
    def addhair(s, L, slot, name, bone='Head', W=None, sway=None):
        V, F = merge(*[(v, f) for v, f, _ in L]); p = Part(V, F, 'hair', slot, W=W, two=True, name=name, sway=sway); p.UV = np.concatenate([u for _, _, u in L]); p.hair = True; p.hang = name not in ('lock', 'bun2', 'wing')
        if W is None: p.W = np.zeros((len(V), len(BN))); p.W[:, bi[bone]] = 1
        s.parts.append(p); return p
    def polar(s, th=math.pi, h=.80):
        """hair coordinates of a scalp combed towards the point (th, h)"""
        c = s.hc(); t = s.onscalp(th, h, 0) - c; t /= np.linalg.norm(t); e1 = np.cross(t, [1., 0, 0]); e1 /= np.linalg.norm(e1); e2 = np.cross(t, e1)
        def f(V): d = V - c; d = d / np.linalg.norm(d, axis=1, keepdims=True); a = np.abs(np.arctan2(d @ e2, d @ e1)) / math.pi; return np.c_[np.clip(a * .98, 0, .99), np.arccos(np.clip(d @ t, -1, 1)) * .10 / HV]
        return f
    # ------------------------------------------------ skin
    def skin(s, hands=True, head=True, forearm=False, feet=False, shins=False, torso=False, arms=False, chest=True, slot=0, budget=2600, cap=None, fbudget=6400):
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
        hd, mb, sk = faces.topo(); on = lambda ids: [q for q in ids if all(k[i] for i in B.F[q])]; face = on(hd) if head else []; out = set(hd) | set(mb) | set(sk) if head else set()
        Fk = [f for q, f in enumerate(B.F) if q not in out and all(k[i] for i in f)]; u = np.array(sorted({i for f in Fk for i in f}), int); m = {a: j for j, a in enumerate(u)}; F = [tuple(m[i] for i in f) for f in Fk]; V = B.V[u]
        def tint(V, N):
            c = np.ones((len(V), 3)); kn = (s.B.H * 0.3 < V[:, 1]) & (np.abs(V[:, 0]) > 0.4); c[kn] *= (1, .95, .92); return c
        p = Part(V, F, 'skin', slot, budget - (900 if head else 0), tint, s.A[u], name='skin'); s.parts.append(p); s.shaved = getattr(s, 'shaved', False)
        if head:
            FW, _ = faces.fbones(s); V, U, src, T = faces.welded(s, face); N = s.N[src]; V, U, src, T, N = faces.reduce(V, U, src, T, N, FW[src], fbudget)
            q = Part(V, T, 'skin', slot, None, None, FW[src], name='face'); q.UV, q.N = U, N; s.parts.append(q)
            for ids, nm, c in ((on(mb), 'mouth', (.34, .10, .09)), (on(sk), 'socket', (.96, .74, .68))):
                fs = [B.F[i] for i in ids]
                if fs: u = sorted({i for f in fs for i in f}); m = {a: j for j, a in enumerate(u)}; s.parts.append(Part(B.V[u], [tuple(m[i] for i in f) for f in fs], 'skin', slot, None, c, FW[u], name=nm))
            s.eyes()
        return p
    def eyes(s):
        """eyeballs (the colour carries the position on the ball, the shader paints white, iris and pupil), lashes and teeth"""
        FW, _ = faces.fbones(s); male = s.male; k = s.B.k
        for q in 'lr':
            c, r = s.EC[q], s.EC['r' + q] * 1.05; an = np.radians([0, 7, 14, 21, 27, 33, 42, 54, 68, 84, 100]); n = 18; V, C, F = [], [], []
            for a in an:
                bulge = 1 + .055 * max(0, 1 - (a / math.radians(31)) ** 2)
                for j in range(n): t = j / n * TAU; d = V3(math.sin(a) * math.cos(t), math.sin(a) * math.sin(t), math.cos(a)); V.append(c + V3(0, 0, -.05 * r) + d * r * bulge); C.append([1 + d[0], 1 + d[1], 1 + d[2] * .999])
            for i in range(len(an) - 1):
                for j in range(n): F.append((i * n + j, (i + 1) * n + j, (i + 1) * n + (j + 1) % n, i * n + (j + 1) % n))
            W = np.zeros((len(V), faces.NBF)); W[:, faces.FB['eyeL' if q == 'l' else 'eyeR']] = 1; C = np.array(C); p = Part(np.array(V), F, 'eye', 0, None, lambda P, N, C=C: C, W, name='eye'); s.parts.append(p); vf = []; ws = []
            for up, num, ln, wd in ((True, 17, 1.0 if not male else .62, .00062 if not male else .0005), (False, 9, .62 if not male else .0, .0004)):
                if not ln: continue
                L = faces.lidline(s, up, q); t = np.linspace(.02, .98, num) * (len(L) - 1); ip = lambda j: np.stack([np.interp(t, np.arange(len(L)), [l[j][e] for l in L]) for e in range(3)], 1); A, Z = ip(1), ip(2); idx = [L[int(round(x))][0] for x in t]; tan = np.gradient(A, axis=0); tan /= np.linalg.norm(tan, axis=1, keepdims=True)
                for i in range(num):
                    d = (Z[i] - A[i]); d = d / (np.linalg.norm(d) + 1e-9) * k * 10 * .0085 * ln * (.75 + .35 * i / num) * (.9 + .2 * ((i * 7) % 5) / 4); sp = tan[i] * (i / (num - 1) - .45) * .0022; a = A[i] + d * .04; m = a + d * .55 + V3(0, -.0004 if up else .0004, 0); z = a + d + sp + V3(0, .0008 if up else -.0004, 0); w = tan[i] * wd * k * 10
                    vf.append((np.array([a - w, a + w, m + w * .6, m - w * .6, z]), [(0, 1, 2, 3), (3, 2, 4)])); ws += [FW[idx[i]]] * 5
            V, F = merge(*vf); p = Part(V, F, 'cord', 7, None, (.55, .5, .5), np.array(ws), True, name='lash', hard=True); s.parts.append(p)
        _, _, F, _, G = mh.base(); iv = np.clip(np.array([.62, .55, .42]) / np.array(s.pal[0]), 0, 2)
        for g in ('helper-upper-teeth', 'helper-lower-teeth'): fs = [f for f, x in zip(F, G) if x == g]; u = sorted({i for f in fs for i in f}); m = {a: j for j, a in enumerate(u)}; s.parts.append(Part(s.B.Vall[u], [tuple(m[i] for i in f) for f in fs], 'lacquer', 0, None, iv, FW[u], name='teeth'))
    def brows(s, *a, **k): pass      # painted hair by hair in faces.bake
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
        V = []; cz = B.j('pelvis')[2]; tw = (s.arm < .3) & (np.abs(B.V[:, 1] - s.yW) < .03); w0 = np.abs(B.V[tw, 0]).max() + .012; d0 = np.abs(B.V[tw, 2] - cz - .01).max() + .010      # tied at the waist it hangs from
        for i in range(m):
            t = i / (m - 1); y = lerp(yT, yB, t)
            for k in range(n):
                a = k / n * TAU; dx, dz = math.sin(a), math.cos(a)
                q = max(0, (t - .10) / .90); w = lerp(min(.155, w0), 0.235 + flare, smoothstep(0, 1, q) ** .9); d = lerp(min(.12, d0), 0.14 + flare * .85, q ** .8)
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
        W[:, bi['pelvis']] += hip; W = laplace(W, edges(F), it); u = smoothstep(s.yW - .11, s.yW - .035, V[:, 1])[:, None]; return W * (1 - u) + np.asarray(s.bodyW(V)) * u      # under the sash it moves with the sash
    def jacket(s, slot, sleeve=0.9, loose=0.045, hem=0.16, mat='linen', budget=2800, open_=0.055, body=0.012, name='jacket', bend=.35, tint=None, wide=0.0, vdepth=.20, cuffpin=True, sim=True, collar=None, collar_mat='linen', cw=.034, skirt=.05):
        """kosode top: torso + sleeves to `sleeve` (0 shoulder .. 1 wrist), V neck, skirt to waist-hem"""
        B = s.B; y = B.V[:, 1]; yV = s.yN - vdepth * B.H / 1.74; nk = s.yN + 0.028
        front = B.V[:, 2] > B.j('neck_01')[2] - 0.01
        vline = np.where(front, open_ * smoothstep(yV, s.yN + .01, y), 0)
        k = np.minimum.reduce([y - (s.yW - hem), nk - .012 - y + .10 * smoothstep(.0, .09, np.abs(B.V[:, 0]) - .06), (sleeve - s.tArm) * s.La])
        vl = np.where(front & (y > yV - .03) & (s.arm < .4), np.abs(B.V[:, 0]) - open_ * np.clip((y - yV) / (s.yN + .01 - yV), -1, 1.3), 1); k = np.minimum(k, vl); k = np.where(s.wHead > .4, -1, k)
        def off(u):
            a = s.arm[u]; t = s.tArm[u]; ar = smoothstep(.3, .9, a); o = body + 0.006 * smoothstep(s.yW + .05, s.yC, y[u])
            under = smoothstep(.2, 1, -s.N[u, 1]) * ar; o = o + ar * (loose * (.62 if cuffpin else .85) * smoothstep(.12, .5, t) * (1 - (smoothstep(sleeve - .16, sleeve - .02, t) * .8 if cuffpin else 0)) + 0.008) + under * wide * smoothstep(.25, .7, t)
            return o + skirt * (1 - smoothstep(s.yW - hem, s.yW - .02, y[u])) * (a < .3)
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
                for e, f in ((-.5, -.002), (-.475, .0050), (-.16, .0062), (.16, .0062), (.475, .0050), (.5, -.002)): V.append(pts[i] + sd * ww * e + nrm * f)      # a flat folded band, not a rope
            for i in range(m - 1):
                for k in range(5): F.append((i * 6 + k, i * 6 + k + 1, (i + 1) * 6 + k + 1, (i + 1) * 6 + k))
            W = s.bodyW(np.array(V), 2, F); s.add(V, F, mat, slot, W=W, two=True, name='collar')
    def belt(s, slot, y=None, h=.075, th=.012, mat='linen', knot=None, tilt=.0, budget=None, name='belt', n=36, tint=None):
        B = s.B; y = y or s.yW; ob = s.torso_bvh(); prof = [(-.5, .35), (-.47, .95), (-.2, 1), (.2, 1), (.47, .9), (.5, .2)]; m = len(prof)
        cs = np.array([[0, y + e * h, B.j('spine_01')[2] + .012] for e, _ in prof])
        V, F = s.rings(cs, lambda i, a: prof[i][1] * th + .001, n, ob, tilt=lambda i, a: tilt * math.cos(a), smooth=8, clamp=5)
        W = s.bodyW(V, 3, F); s.add(V, F, mat, slot, W=W, name=name, two=True, tint=tint)
        if knot:   # hanging tails + bow
            c = V.reshape(m, n, 3); kx = {'back': n // 2, 'front': 0, 'left': n // 6}[knot]; p = c[2:4, kx].mean(0); d = p - V3(0, p[1], cs[0][2]); d /= np.linalg.norm(d); sd = np.cross(V3(0, 1, 0), d)
            ks, kf = sweep([p + sd * -.03 + d * .012, p + d * .024, p + sd * .03 + d * .012], [.012, .022, .012], 7); parts = [(ks, kf)]
            for q in (-1, 1):
                pts = [p + d * .018, p + sd * q * .03 + d * .03 - V3(0, .05, 0), p + sd * q * .045 + d * .022 - V3(0, .13, 0), p + sd * q * .055 + d * .03 - V3(0, .22, 0)]; parts.append(sweep(pts, [.014, .02, .022, .024], 6, up=d, flat=.18))
            V2, F2 = merge(*parts); W2 = np.tile(np.asarray(W).reshape(m, n, -1)[2:4, kx].mean(0), (len(V2), 1)); s.add(V2, F2, mat, slot, W=W2, name='knot', tint=tint, sway=np.clip((p[1] - V2[:, 1]) / .22, 0, 1) * .5)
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
    def hair(s, slot, off=.012, budget=1300, swept='back', groove=.0022, seed=3, shave=False, tie=(math.pi, .80), **hl):
        """scalp mass with combed grooves; swept back into a tie by default"""
        B = s.B; al = np.arange(len(B.V)); h, th = s.scalp(al); hl_ = s.hairline(th, **hl); hl_ = hl_ + .010 * np.sin(th * 21 + 1.3) * np.sin(th * 34) + .006 * np.sin(th * 57)      # no ruler-straight edge
        s.hl = hl; s.shaved = shave
        k = np.where(s.wHead > .3, (h - hl_) * .232, -1)
        if shave: k = np.where((np.abs(B.V[:, 0]) < .052) & (B.V[:, 2] > B.j('head')[2] - .045) & (h > .72), -.004, k)
        r = np.random.RandomState(seed); ph = r.rand(5) * TAU
        def o(u):
            h1, t1 = h[u], th[u] * np.sign(B.V[u, 0]); g = sum(np.sin(t1 * f + ph[i]) for i, f in enumerate((17, 29, 41))) / 3; e = smoothstep(0, .13, h1 - hl_[u]); return (.0012 + off * e) + groove * g * e
        p = s.shell(k, o, 'hair', slot, budget, 1, 2, None, None, 'hair', None, .002, 0, False); W = np.zeros_like(p.W); W[:, bi['Head']] = 1; p.W = W; p.UV = s.polar(*((math.pi, .93) if shave else tie)); p.hair = True; p.edge = lambda V: interp(s.body_bvh, B.V, B.F, np.clip(k, -.02, .06), V) / .020; return p
    def clumps(s, slot, roots, name='clump', n=4, sway=.0, split=1, fine=1.0, W=None):
        """roots: list of (pos, [(dx,dy,dz)...] control offsets, width); split: every clump becomes a few finer ones that part towards the tip"""
        L = []; r = np.random.RandomState(len(roots) + len(name)); ws = []
        for p, ctl, w in roots:
            p = np.asarray(p, float); D = [np.asarray(d, float) for d in ctl]; l = np.linalg.norm(D[-1]); up = p - s.hc(); sd = np.cross(D[-1], up); sd /= np.linalg.norm(sd) + 1e-9
            for k in range(split):
                q = (k - (split - 1) / 2) / max(1, split - 1) * 2 if split > 1 else 0; j = r.normal(0, 1, 3) * l * .035; ln = r.uniform(.78, 1.12) if split > 1 else 1; ww = w * (1 if split == 1 else 1.25 / split) * fine
                c, _ = path([p + sd * q * w * .8] + [p + d * (1 if i < len(D) - 1 else ln) + sd * q * w * (.9 + .5 * i) + j * (i + 1) / len(D) for i, d in enumerate(D)], 8); L.append(strand(c, [ww * f for f in (.30, .85, 1, .95, .80, .58, .32, .03)], n, up, .42, r))
                if W is not None: ws += [W] * len(L[-1][0])
        return s.addhair(L, slot, name, W=np.array(ws) if ws else None)
    def locks(s, slot, tie_th=math.pi, tie_h=.80, n=84, w=.0072, off=.0125, seed=5, spread=1.0, name='lock', **hl):
        """combed locks lying on the scalp, from the hairline to the tie"""
        r = np.random.RandomState(seed); L = []; T = s.onscalp(tie_th, tie_h, off); c = s.hc()
        for i in range(n):
            th = lerp(-2.6, 2.6, (i + .5 + r.uniform(-.45, .45)) / n) * spread; h0 = float(s.hairline(np.abs(th), **hl)) + r.uniform(-.004, .045); A = s.onscalp(th, h0, .0015); pts = [A]
            for t in (.2, .42, .65, .86):
                d = (A - c) * (1 - t) + (T - c) * t; d = d / np.linalg.norm(d); d = d + V3(0, .55 * math.sin(math.pi * t) * (1 if h0 > .5 else .15), 0); d /= np.linalg.norm(d); rr = s.rad(c, d, s.body_bvh, .2); pts.append(c + d * (rr + off * (.92 + .42 * r.rand())))
            pts.append(T); cc, _ = path(pts, 10); g_ = r.choice([.55, .85, 1.25, 1.9], p=[.28, .30, .27, .15]); L.append(strand(cc, [w * g_ * f * (.8 + .4 * r.rand()) for f in (.10, .38, .72, .95, 1, .95, .85, .7, .55, .4)], 4, A - c, .30, r))
        return s.addhair(L, slot, name)
    def hc(s): return s.B.j('head') + V3(0, .075, .012)
    def onscalp(s, th, h, off=.012):
        c = s.hc(); y = lerp(s.B.H - .232 * s.B.H / 1.74, s.B.H, h); o = V3(c[0], min(y, c[1] + .02), c[2]); d = V3(math.sin(th), 0, math.cos(th)); up = max(0, (y - o[1])); d = d * .10 + V3(0, up, 0); d /= np.linalg.norm(d); r = s.rad(o, d, s.body_bvh, .2); return o + d * (r + off)
    def ponytail(s, slot, tie, h=.80, length=.26, w=.026, high=True, n=9, seed=1, up=.045):
        """bundle of tapered locks from a tied knot at the crown/back"""
        r = np.random.RandomState(seed); p = s.onscalp(math.pi, h, .008); L_ = []; n = int(n * 2.4)
        for i in range(n):
            j = r.normal(0, 1, 3) * .35; q = math.sqrt((i + .5) / n); a = i * 2.4; o = V3(math.cos(a) * q, math.sin(a) * .6 * q, 0) * w * .50; L = length * (.70 + .42 * r.rand())
            pts = [p + o * .6, p + o + V3(0, up, -.03), p + o * 1.7 + V3(j[0] * .02, up * .55, -.085), p + o * 1.9 + V3(j[0] * .035, -L * .42, -.105 + j[2] * .02), p + o * (1.1 + .5 * r.rand()) + V3(j[0] * .05, -L, -.085 + j[2] * .03)]
            c, _ = path(pts, 11); L_.append(strand(c, [w * (.34 if i % 4 else .20) * f for f in (.55, .8, 1, 1, 1, .95, .88, .76, .58, .34, .03)], 4, [0, 0, 1], .62, r))
        y = np.concatenate([v[:, 1] for v, _, _ in L_]); s.addhair(L_, slot, 'tail', sway=np.clip((p[1] - y) / length, 0, 1) * .8)
        V, F = sweep([p + V3(0, 0, .004), p + V3(0, up * .5, -.016), p + V3(0, up * 1.05, -.032)], w * .62, 10); s.add(V, F, 'cord', tie, 'Head', name='tie')
    def topknot(s, slot, tie):
        """chonmage: the oiled queue folded forward over the pate"""
        r = np.random.RandomState(8); p = s.onscalp(math.pi, .93, -.002); f0 = s.onscalp(math.pi, .97, .008); c, _ = path([p + V3(0, -.004, -.004), p + V3(0, .014, -.014), p + V3(0, .030, -.006), f0 + V3(0, .020, .012), f0 + V3(0, .012, .050), f0 + V3(0, .009, .078)], 12); L = []
        for i in range(9):
            a = i / 8 * TAU; o = V3(math.cos(a), math.sin(a) * .55, 0) * (.0075 if i < 8 else 0); cc = c + o * np.interp(np.arange(12), [0, 3, 4, 8, 11], [1.1, .8, .62, 1.15, 1.35])[:, None]; L.append(strand(cc, [.0062 * f for f in (1.1, 1, .95, .85, .8, .9, 1, 1.05, 1.05, 1, .95, .8)], 5, [0, 1, 0], .85, r, cap=True))
        s.addhair(L, slot, 'tail'); V, F = sweep(c[3:6], .0125, 10); s.add(V, F, 'cord', tie, 'Head', name='tie')
    def band(s, slot, h=.80, w=.03, mat='linen', tails=True, off=.016):
        """hachimaki"""
        ob = s.outer_bvh(); c = s.hc(); ch = s.B.H - .232 * s.B.H / 1.74; y = lerp(ch, s.B.H, h); cs = np.array([[0, y + e * w, c[2]] for e in (-.5, -.4, .4, .5)]); V, F = s.rings(cs, lambda i, a: .003 + (.004 if i in (1, 2) else 0), 28, ob, tilt=lambda i, a: .012 * math.cos(a), rmax=.16, smooth=6); s.add(V, F, mat, slot, 'Head', two=True, name='band')
        if tails:
            p = V.reshape(4, 28, 3)[1:3, 14].mean(0); vf = [sweep([p + V3(0, 0, -.004), p + V3(q * .03, -.02, -.05), p + V3(q * .05, -.09, -.075), p + V3(q * .045, -.17, -.07)], [.012, .016, .018, .02], 6, up=[0, 0, 1], flat=.15) for q in (-1, .6)]; V, F = merge(*vf); s.add(V, F, mat, slot, 'Head', name='tails', sway=np.clip((p[1] - V[:, 1]) / .17, 0, 1))

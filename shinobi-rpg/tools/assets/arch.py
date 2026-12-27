"""Dresses a tile map with buildings, walls, floors, bridges and props. dress(b) returns (V,F) occluders for the ground AO."""
import numpy as np, math
from build3 import B3, bake_ao, nz, SPAN, rotz
T = 1.6
WARM = (1.0, .55, .22)
def regions(t, chars, x0, y0):
    """connected rectangles of tiles (axis-aligned bounding boxes)"""
    m = np.isin(t, list(chars)); seen = np.zeros_like(m); out = []
    for y in range(m.shape[0]):
        for x in range(m.shape[1]):
            if m[y, x] and not seen[y, x]:
                st = [(y, x)]; seen[y, x] = 1; pts = []
                while st:
                    a, b = st.pop(); pts.append((a, b))
                    for c, d in ((a + 1, b), (a - 1, b), (a, b + 1), (a, b - 1)):
                        if 0 <= c < m.shape[0] and 0 <= d < m.shape[1] and m[c, d] and not seen[c, d]: seen[c, d] = 1; st.append((c, d))
                ys, xs = zip(*pts); out.append((min(xs) + x0, min(ys) + y0, max(xs) + x0 + 1, max(ys) + y0 + 1))
    return out
class Dress:
    def __init__(s, b): s.b = b; s.g = B3(b.th['seed']); s.r = np.random.RandomState(b.th['seed'] + 5); s.rows = b.rows; s.id = b.id; s.light = b.lights; s.t = np.array([list(q) for q in b.rows])
    def at(s, x, y): return s.rows[y][x] if 0 <= y < len(s.rows) and 0 <= x < len(s.rows[0]) else None
    def lamp(s, x, y, z, R=7, c=WARM, k=5., fl=1): s.light.append([round(x, 2), round(y, 2), round(z, 2), R, *[round(q * k, 3) for q in c], fl])
    # ------------------------------------------------ houses
    def house(s, x0, y0, x1, yH, kind, door):
        """tiles x0..x1, roof rows y0.., wall row yH (front faces south)"""
        rf = {'hut': 'thatch', 'house': 'thatch', 'barrack': 'board', 'smith': 'board', 'shop': 'board', 'inn': 'shingle', 'shrine': 'bark'}[kind]; rf = 'tile' if s.id == 'town' and (x0, y0) == (26, 8) else rf      # in 1580 fired tiles are for castles, temples and the magistrate; a shop has boards and river stones, a farmer thatch
        g, r = s.g, s.r; w = (x1 - x0) * T; X0, X1 = x0 * T, x1 * T; zb, zf = y0 * T + .25, (yH + 1) * T - .12; d = zf - zb; cx, cz = (X0 + X1) / 2, (zb + zf) / 2; tall = {'hut': 2.1, 'shrine': 2.9, 'barrack': 2.6}.get(kind, 2.85); wd = (1.05, .98, .92) if kind != 'shrine' else (1.15, .95, .8); wt = {'shop': 'plaster', 'inn': 'plaster', 'house': 'plaster', 'shrine': 'plaster', 'hut': 'plaster', 'barrack': 'plankdark', 'smith': 'plankdark'}[kind]; pt = {'hut': (.95, .82, .62), 'house': (1.0, .92, .78), 'inn': (1.05, 1.0, .92)}.get(kind, (1.1, 1.07, 1.0)); fl = .34 if kind in ('shrine', 'inn', 'house') else .16
        ins = .12; L_, R_ = X0 + ins, X1 - ins
        # plinth: dressed stones along the front and sides
        for a, b_, q in ((L_ - .1, R_ + .1, 'f'),):
            x = a
            while x < b_: l = min(r.uniform(.5, .95), b_ - x); g.box((x + l / 2, fl / 2 - .06, zf + .02), (l - .02, fl + .10, .34), 'rock', .03, tint=(.95, .95, .92), grain=0); x += l
        for X in (L_, R_):
            z = zb
            while z < zf: l = min(r.uniform(.5, .95), zf - z + .01); g.box((X, fl / 2 - .06, z + l / 2), (.34, fl + .10, l - .02), 'rock', .03, tint=(.92, .93, .9), grain=2); z += l
        g.quad((L_, fl - .02, zf - .2), (R_, fl - .02, zf - .2), (R_, fl - .02, zb), (L_, fl - .02, zb), 'boards' if kind in ('hut', 'barrack', 'smith', 'shop') else 'cedar', sub=.9, tint=(.62, .54, .46))      # a floor, seen through the door
        n = x1 - x0; H = fl + tall; s.inside(kind, L_, R_, zb, zf, fl, wd)
        # side and back walls
        for X, sg in ((L_, -1), (R_, 1)):
            f = (lambda a, b_, y, yy: ((X, y, b_), (X, y, a), (X, yy, a), (X, yy, b_))) if sg < 0 else (lambda a, b_, y, yy: ((X, y, a), (X, y, b_), (X, yy, b_), (X, yy, a))); f2 = (lambda a, b_, y, yy: f(a, b_, y, yy)[1::-1] + f(a, b_, y, yy)[:1:-1]); q = f2(zb, zf, fl, H + .1); g.quad(q[0], q[1], q[2], q[3], wt, sub=.6, tint=pt if wt == 'plaster' else (1.1, 1.05, 1))
            m = max(2, int(round(d / T)))
            for i in range(m + 1): z = zb + d * i / m; g.box((X, (fl + H) / 2, z), (.15, tall + .1, .15), 'cedar', tint=wd)
            for y in (fl + .05, fl + 1.05, H - .05): g.box((X, y, cz), (.13, .11, d), 'cedar', tint=wd, grain=2)
            if wt == 'plaster': g.box((X, fl + .55, cz), (.07, .95, d - .05), 'boards', tint=(1.6, 1.4, 1.25), grain=1)
        g.quad((R_, fl, zb), (L_, fl, zb), (L_, H, zb), (R_, H, zb), wt, tint=pt)
        # front bays
        for i in range(n):
            a, c = L_ + (R_ - L_) * i / n, L_ + (R_ - L_) * (i + 1) / n; m = (a + c) / 2; wdt = c - a; isd = (x0 + i) == door; g.box((a, (fl + H) / 2 - .14, zf - .02), (.16, tall - .18, .16), 'cedar', tint=wd)
            z = zf - .06; top = fl + 1.95
            def panel(y0_, y1_, lay, **k): g.quad((a, y0_, z), (c, y0_, z), (c, y1_, z), (a, y1_, z), lay, sub=.6, **k)
            def lattice(xa, xb, ya, yb, sp=.085, back=None, lit=0):
                g.quad((xa, ya, z - .10), (xb, ya, z - .10), (xb, yb, z - .10), (xa, yb, z - .10), 'flat', tint=(1.55, 1.25, .8) if lit else (.10, .08, .07), rough=.95, flag=lit)
                for k in range(int((xb - xa) / sp)): g.box((xa + (k + .5) * sp, (ya + yb) / 2, z), (.034, yb - ya, .04), 'cedar', .004, tint=(.85, .8, .75), skip='z-')
                [g.box(((xa + xb) / 2, y, z + .01), (xb - xa, .07, .07), 'cedar', tint=wd) for y in (ya, (ya + yb) / 2, yb)]
            def shoji(xa, xb, ya, yb, nx=6, ny=5, on=1):
                g.quad((xa, ya, z + .005), (xb, ya, z + .005), (xb, yb, z + .005), (xa, yb, z + .005), 'flat', tint=(1.12, 1.02, .82), rough=.95, flag=200 if on else 0); [g.box((xa + (xb - xa) * k / nx, (ya + yb) / 2, z + .02), (.026 if 0 < k < nx else .06, yb - ya, .035), 'cedar', .004, tint=wd) for k in range(nx + 1)]; [g.box(((xa + xb) / 2, ya + (yb - ya) * k / ny, z + .02), (xb - xa, .026 if 0 < k < ny else .06, .035), 'cedar', .004, tint=wd) for k in range(ny + 1)]
            panel(top, H - .15, 'plaster', tint=pt)
            if isd:
                g.quad((a, fl - .1, z - .35), (c, fl - .1, z - .35), (c, top, z - .35), (a, top, z - .35), 'flat', tint=(.07, .055, .05), rough=.95); hw = wdt / 2
                def door_(xa, xb, zz):
                    g.box(((xa + xb) / 2, fl + .92, zz), (xb - xa, 1.80, .04), 'boards' if kind in ('hut', 'barrack', 'smith') else 'cedar', tint=(1.5, 1.35, 1.2), grain=1); [g.box(((xa + xb) / 2, fl + y, zz + .01), (xb - xa, .06, .055), 'cedar', tint=wd) for y in (.05, .62, 1.2, 1.78)]
                door_(a + .05, a + wdt * .56, z - .05)
                if kind in ('shop', 'inn', 'smith'): cell = NOREN.get((x0, y0), 14); g.cyl((a - .05, top - .02, z + .16), (c + .05, top - .02, z + .16), .022, n=6, lay='bamboo'); g.cloth(a + .02, c - .02, top - .04, top - .82, z + .16, cell, splits=2 if cell in (0, 1, 2, 3) else 3); s.cells = cell
                g.box((m, fl * .45 - .05, zf + .42), (wdt * .8, fl * .9, .42), 'rock', .04, tint=(1, 1, .96), grain=0)
            elif kind == 'shrine':
                g.quad((a, fl, z), (c, fl, z), (c, top, z), (a, top, z), 'flat', tint=(1.3, 1.2, 1.0), rough=.95, flag=205); [g.box((a + wdt * k / 6, (fl + top) / 2, z + .03), (.03, top - fl, .04), 'cedar', .004, tint=wd) for k in range(1, 6)]; [g.box((m, fl + .02 + 1.93 * k / 7, z + .03), (wdt, .03, .04), 'cedar', .004, tint=wd) for k in range(8)]; g.box((m, fl + .28, z + .035), (wdt - .1, .5, .03), 'cedar', tint=(1.2, 1.05, .9))
            elif kind == 'barrack': panel(fl, top, 'plankdark', tint=(1.05, 1, .95)); (i % 2 == 1) and lattice(a + .35, c - .35, fl + 1.05, fl + 1.6, .11, lit=200)
            elif kind == 'shop' and (i % 2 == 0): lattice(a + .08, c - .08, fl + .55, top - .05, .075, lit=0); panel(fl, fl + .55, 'boards', tint=(1.6, 1.45, 1.3))
            elif kind == 'inn' and i % 3 != 2: lattice(a + .08, c - .08, fl + .1, top - .05, .06, lit=200)
            elif kind == 'house' and i in (1, 3): panel(fl, fl + .9, 'boards', tint=(1.6, 1.45, 1.3)); shoji(a + .22, c - .22, fl + .98, top - .08, on=(x0 + i) % 4 != 0)
            elif kind in ('shop', 'house', 'hut', 'smith') and (x0 * 3 + i * 5) % 4 == 1: panel(fl, fl + .95, 'boards', tint=(1.6, 1.4, 1.25)); shoji(a + .16, c - .16, fl + 1.0, top - .08, on=1)
            else: panel(fl, fl + .95, 'boards', tint=(1.6, 1.4, 1.25)); panel(fl + .95, top, 'plaster', tint=pt); g.box((m, fl + .97, z + .03), (wdt, .07, .06), 'cedar', tint=wd, grain=0)
        g.box((R_, (fl + H) / 2 - .14, zf - .02), (.16, tall - .18, .16), 'cedar', tint=wd)
        for y in (fl + .04, fl + 1.98, H - .30): g.box((cx, y, zf), (w - .1, .13, .13), 'cedar', tint=wd, grain=0)
        # roof
        ov = .55; rd = d + 2 * ov; rw = w + (1.1 if rf != 'thatch' else .5); ye = H - .28; ris = {'hut': 2.7, 'house': 2.5, 'shrine': 2.5, 'barrack': 1.05, 'smith': 1.15, 'shop': 1.20, 'inn': 1.55}[kind] if rf != 'tile' else 1.75; s.b.roofs.append([round(q, 2) for q in (cx - rw / 2 - .45, cz - rd / 2 - .45, cx + rw / 2 + .45, cz + rd / 2 + .45, fl + 1.13, ye + ris + 1.3)]); g.push(cx, 0, cz)
        if rf == 'thatch': g.thatch(rw + .4, rd + .1, ye + .55, ye + ris + .35, tint=(.62, .54, .42) if kind == 'hut' else (.47, .435, .385), moss=.35 if kind == 'hut' else .55)
        elif rf == 'board': bt = {'shop': (1.02, 1.0, .98)}.get(kind, (.95, .92, .9)); g.boardroof(rw - .3, rd, ye, ye + ris, tint=bt); g.gable(rw - .3, rd - .3, ye, ye + ris, 'plankdark' if wt != 'plaster' else 'plaster', curve=0, tint=(1, .95, .9) if wt != 'plaster' else pt)
        elif rf == 'shingle':
            for sg in (-1, 1):
                F = g.slope(rw, rd / 2, ye, ye + ris, sg, .10, .04); cr = 26      # split shingles, each course a hand's width of silver wood
                for q_ in range(cr):
                    v0, v1 = q_ / cr, (q_ + 1.12) / cr; j_ = g.r.uniform(.86, 1.12); ph = g.r.uniform(0, 9)
                    def G(u, v, v0=v0, v1=v1, ph=ph): P = F(u * 2 - 1, np.clip(v0 + (v1 - v0) * v + .005 * np.sin(np.floor(u * 70) * 2.3 + ph) * v, 0, 1)); P[..., 1] += .040 * v + .004; return P
                    def tn(u, v, v0=v0, j_=j_, ph=ph): m_ = np.clip(1.1 * np.sin(u * 7 + 2) * np.sin(v0 * 5 + u * 4) + .3 * v0 - .45, 0, .6)[..., None]; k_ = (.72 + .34 * v)[..., None] * (1 + .16 * np.sin(np.floor(u * 70) * 5.1 + ph)[..., None]); return (np.array([1.0, .95, .90]) * (1 - m_) + np.array([.34, .46, .24]) * m_) * k_ * j_
                    g.grid(G, 70, 1, 'plankdark', flip=sg > 0, tint=tn, uv=lambda u, v, v0=v0, ph=ph: (v0 * rd * .35 + v * .10 + ph, u * rw * .5))
                    g.grid(lambda u, v, v1=v1, ph=ph: F(u * 2 - 1, np.clip(np.full_like(u, v1), 0, 1)) + np.stack([0 * u, .044 - .045 * v, 0 * u], -1), 22, 1, 'plankdark', flip=sg > 0, tint=(.30, .28, .26), uv=lambda u, v: (v * .05, u * rw * .5))
                g.beam(F(np.array(-1.), np.array(1.)) - [0, .07, 0], F(np.array(1.), np.array(1.)) - [0, .07, 0], .07, .10, 'cedar', tint=(.8, .72, .62))
            yr = ye + ris; g.box((0, yr + .10, 0), (rw + .15, .16, .40), 'cedar', tint=(.75, .68, .6), grain=0); [g.cyl((q, yr + .12, -.34), (q, yr + .12, .34), .05, n=8, lay='cedar', tint=(.9, .8, .7)) for q in np.arange(-rw / 2 + .5, rw / 2, 1.3)]; g.gable(rw, rd, ye, ye + ris, 'plaster', tint=pt, curve=.10)
        elif kind == 'shrine':
            n_ = 10
            for sg in (-1, 1):
                F = g.slope(rw, rd / 2, ye, ye + ris, sg, .55, .30); cr = 34      # hiwada: thin courses of cypress bark, each lifting a little, greened by moss
                for q_ in range(cr):
                    v0, v1 = q_ / cr, (q_ + 1.12) / cr; j_ = g.r.uniform(.84, 1.12); ph = g.r.uniform(0, 9)
                    def G(u, v, v0=v0, v1=v1, ph=ph): P = F(u * 2 - 1, np.clip(v0 + (v1 - v0) * v + .0035 * np.sin(u * 60 + ph) * v, 0, 1)); P[..., 1] += .034 * v + .004; return P
                    def tn(u, v, v0=v0, j_=j_, ph=ph): m_ = np.clip(1.25 * np.sin(u * 8 + 1 + v0 * 2) * np.sin(v0 * 6 + u * 5) + .35 * v0 + .22 * np.sin(u * 31 + ph) - .12, 0, .8)[..., None]; k_ = (.80 + .26 * v)[..., None] * (1 + .10 * np.sin(u * 47 + ph)[..., None]); return (np.array([.40, .47, .50]) * (1 - m_) + np.array([.20, .34, .15]) * m_) * k_ * j_
                    g.grid(G, 22, 1, 'bark', flip=sg > 0, tint=tn, uv=lambda u, v, v0=v0, ph=ph: (u * rw * .42 + ph, v0 * rd * .35 + v * .06))
                    g.grid(lambda u, v, v1=v1, ph=ph: F(u * 2 - 1, np.clip(np.full_like(u, v1) + .0035 * np.sin(u * 60 + ph), 0, 1)) + np.stack([0 * u, .038 - .04 * v, 0 * u], -1), 22, 1, 'bark', flip=sg > 0, tint=(.16, .18, .19), uv=lambda u, v: (u * rw * .42, v * .03))
                for k in range(4): g.grid(lambda u, v, k=k: F(u * 2 - 1, np.ones_like(u) * (1 - k * .008)) - np.stack([0 * u, .055 * k + .05 * v, 0 * u], -1), 16, 1, 'cedar', flip=sg > 0, tint=np.array((.85, .7, .55)) * (1 - .08 * k))
                for sx in (-1, 1): g.grid(lambda u, v: F(np.full_like(u, sx), u) + np.stack([0 * u + sx * .02, -.26 * v, 0 * u], -1), 10, 1, 'cedar', flip=(sx * sg) < 0, tint=(.8, .65, .5))
            yr = ye + ris; g.box((0, yr + .10, 0), (rw + .2, .22, .44), 'cedar', tint=(.8, .7, .6), grain=0); g.box((0, yr + .24, 0), (rw + .5, .07, .56), 'flat', tint=(.055, .085, .072), rough=.62, grain=0); [g.cyl((-(rw + .5) / 2, yr + .275, m * .20), ((rw + .5) / 2, yr + .275, m * .20), .028, n=6, lay='flat', tint=(.06, .09, .078), rough=.6) for m in (-1, 1)]
            for i in range(5): X = (-.5 + (i + .5) / 5) * rw * .82; g.cyl((X, yr + .40, -.42), (X, yr + .40, .42), .12, .10, 10, 'cedar', tint=(1, .85, .7)); [g.cyl((X, yr + .40, m * .42), (X, yr + .40, m * .455), .105, n=10, lay='flat', tint=(1.1, .72, .22), rough=.3, metal=.9) for m in (-1, 1)]
            for sx in (-1, 1): [g.beam((sx * (rw / 2 - .05), yr - .3, -m * .5), (sx * (rw / 2 + .12), yr + 1.05, m * .62), .16, .09, 'cedar', tint=(.95, .8, .65)) for m in (-1, 1)]
            g.gable(rw, rd, ye, ye + ris, 'plaster', curve=.55)
        else: g.tileroof(rw, rd, ye, ye + ris, tint=(.10, .112, .135), moss=.22); g.gable(rw, rd, ye, ye + ris, 'plaster', tint=pt)
        g.pop(); s.b.occ.append((cx, H + .3, cz, min(w, d) * .3))
        # life around the walls
        if kind in ('shop', 'inn', 'smith') and door is not None:
            dx = (door + .5) * T; cell = getattr(s, 'cells', 0); g.sign(dx + 1.3, H - .62, zf + .74, .66, .66, {0: 0, 1: 1, 2: 2, 3: 3, 4: 4}.get(cell, 5), ry=.0); g.beam((dx + 1.3, H - .24, zf - .1), (dx + 1.3, H - .24, zf + .95), .07, .07); [g.cyl((dx + 1.3 + m * .25, H - .26, zf + .74), (dx + 1.3 + m * .25, H - .3, zf + .74), .012, n=5) for m in (-1, 1)]
            if kind == 'inn': [(g.lantern(dx + m * 1.0, fl + 1.75, zf + .62, .19, .5, lit=240), s.lamp(dx + m * 1.05, fl + 1.6, zf + .8, 4.5, k=2.2)) for m in (-1, 1)]
        return fl, H, zf
    def inside(s, kind, L_, R_, zb, zf, fl, wd):
        """what is under the roof when it lifts: low walls with a clean top, mats, a hearth, a chest, somebody's bedding"""
        g, r = s.g, s.r; w, d, cx, cz = R_ - L_, zf - zb, (L_ + R_) / 2, (zb + zf) / 2; y = fl + .004; lamp, s.lamp = s.lamp, lambda *a, **k: None; lay = 'boards'; ti = (1.35, 1.2, 1.05)
        g.quad((L_, fl, zb + .05), (R_, fl, zb + .05), (R_, fl + 1.08, zb + .05), (L_, fl + 1.08, zb + .05), lay, tint=ti); g.quad((L_ + .05, fl, zf), (L_ + .05, fl, zb), (L_ + .05, fl + 1.08, zb), (L_ + .05, fl + 1.08, zf), lay, tint=ti); g.quad((R_ - .05, fl, zb), (R_ - .05, fl, zf), (R_ - .05, fl + 1.08, zf), (R_ - .05, fl + 1.08, zb), lay, tint=ti)
        g.box((cx, fl + 1.05, zb), (w, .13, .15), 'cedar', tint=wd, grain=0); g.box((cx, fl + 1.05, zf - .05), (w, .13, .13), 'cedar', tint=wd, grain=0)
        if kind in ('shrine', 'barrack'): s.lamp = lamp; kind == 'barrack' and s.irori(cx, cz, y, .9, False); s.lamp = lamp; return
        nx = max(1, int((w - 1.7) / 1.62)); nz_ = max(1, int((d - .9) / .82))      # mats in the back room, bare boards in front
        for i in range(nx):
            for j in range(nz_):
                X, Z = L_ + .2 + (i + .5) * 1.62, zb + .22 + (j + .5) * .82
                if Z < zf - 1.0: g.quad((X - .80, y, Z + .40), (X + .80, y, Z + .40), (X + .80, y, Z - .40), (X - .80, y, Z - .40), 'tatami', uv=(0, 0, 1, .5), tint=np.array((.92, .88, .70)) * r.uniform(.85, 1.08)); [g.box((X, y + .003, Z + m * .39), (1.60, .008, .03), 'linen', .002, tint=(.06, .08, .06)) for m in (-1, 1)]
        s.irori(R_ - 1.05, cz + .25, y, .92, False); s.tansu(L_ + .85, zb + .36, y, 1.05, .8); g.push(L_ + 2.3, y, zb + .62, .2); [g.box((0, .06 + .10 * k, 0), (.92 - .05 * k, .11, .60 - .04 * k), 'linen', .045, tint=[(.55, .58, .66), (.80, .76, .66), (.34, .20, .20)][k]) for k in range(3)]; g.pop()      # folded bedding
        for k in range(3): g.pot(R_ - .42 - .42 * (k % 2), zb + .42 + .40 * k, r.uniform(.34, .52), r.uniform(.17, .23), [(.42, .26, .18), (.30, .22, .18), (.24, .28, .26)][k], y=y)
        if kind in ('shop', 'smith'):
            for k in range(3): g.push(cx - .7 + k * .72, y, zb + .5, 1.57); s.bale(); g.pop()
        g.box((cx + .1, y + .16, cz + .55), (.42, .30, .30), 'cedar', tint=(.8, .5, .35)); g.lathe([(0, 0), (.05, .004), (.075, .05), (.07, .05), (.04, .012), (0, .01)], (cx + .1, y + .31, cz + .55), 10, 'flat', tint=(.09, .02, .02), rough=.3)
        s.lamp = lamp
    def life(s, x0, x1, zf, door, kind):
        g, r = s.g, s.r; dx = (door + .5) * T if door is not None else -99; X = x0 * T + .5; k = 0
        while X < x1 * T - .4:
            if abs(X - dx) > 1.15 and r.rand() < .75:
                q = r.randint(6) if kind != 'smith' else r.choice([0, 2, 5]); z = zf + .42
                if q == 0: g.barrel(X, z, r.uniform(.25, .3), r.uniform(.5, .62))
                elif q == 1 and kind in ('shop', 'inn'): g.barrel(X, z, .3, .6, straw=True)
                elif q == 2: g.firewood(X + .25, zf + .30, 1.1, r.uniform(.5, .85)); X += .7
                elif q == 3: g.basket(X, z, fill=[(.75, .30, .08), (.55, .10, .06), (.35, .45, .12)][r.randint(3)])
                elif q == 4: g.pot(X, z, r.uniform(.42, .6), r.uniform(.2, .26), [(.42, .26, .18), (.30, .22, .18), (.24, .28, .26)][r.randint(3)])
                else: g.box((X, .2, z), (.55, .40, .40), 'cedar', ry=r.normal(0, .12), tint=(1.25, 1.1, 1)); g.box((X, .41, z), (.60, .03, .45), 'cedar', ry=.02, tint=(1.1, 1, .9))
            X += r.uniform(.85, 1.5)
    # ------------------------------------------------ walls
    def coping(s, a, b, y, w=.62, ax='x', z=0., tint=(.10, .112, .135)):
        """tiled wall top along x or z"""
        g = s.g; Ln = b - a; c = (a + b) / 2; g.push(c if ax == 'x' else z, 0, z if ax == 'x' else c, 0 if ax == 'x' else math.pi / 2); g.tileroof(Ln, w * 2, y, y + .34, tint, .27, .25, True, curve=.1, up=0, ends=True); g.pop()
    def walls_interior(s):
        """castle/fortress rooms: timber frame + plaster, cut away where they would hide the floor to the north"""
        g, r = s.g, s.r; t = s.t; H_, W_ = t.shape; walk = ~np.isin(t, list('cm#THRP')); lv = s.b.lvl; gold = s.id == 'castle'
        w_ = lambda x, y: 0 <= y < H_ and 0 <= x < W_ and walk[y, x]; clear = lambda x, y: 0 <= x < W_ and t[y, x] == 'c' and not w_(x, y - 1) and not w_(x, y - 2); back = lambda x, y: clear(x, y) and w_(x, y + 1); high = lambda x, y: back(x, y) or (clear(x, y) and (back(x - 1, y) or back(x + 1, y)))      # only back walls stand full height, every other wall is cut at one level
        # the part of the cut walls that is only shown in low story shots: single faces that look into the room, with posts, rails, lit paper windows and a ceiling
        g2 = s.g2 = B3(77)
        def upper(a, b, nx_, nz_, base, k):       # a -> b: left to right as seen from inside the room
            A, B = np.array([a[0], 0, a[1]]), np.array([b[0], 0, b[1]]); n = np.array([nx_, 0, nz_]); e = lambda u, y, o=0.: tuple(A + (B - A) * u + n * o + [0, base + y, 0]); q = lambda u0, u1, y0, y1, o, lay, **kw: g2.quad(e(u0, y0, o), e(u1, y0, o), e(u1, y1, o), e(u0, y1, o), lay, **kw); dk = (.80, .68, .62)
            q(0, 1, .84, 3.5, .0, 'plaster', sub=.55, tint=(1.0, .97, .90) if not gold else (.95, .82, .62)); [q(max(0, u - .055), min(1, u + .055), .84, 3.5, .03, 'cedar', tint=dk) for u in (0, 1)]; [q(0, 1, yy, yy + hh, .035, 'cedar', tint=dk) for yy, hh in ((.92, .12), (2.32, .14), (3.36, .16))]
            if k % 3 == 1: q(.14, .86, 1.12, 2.26, .02, 'flat', tint=(1.2, 1.05, .8), rough=.95, flag=206); [q(.14 + .72 * i / 5 - .01, .14 + .72 * i / 5 + .01, 1.12, 2.26, .03, 'cedar') for i in range(6)]; [q(.14, .86, 1.12 + 1.14 * i / 4 - .015, 1.12 + 1.14 * i / 4 + .015, .03, 'cedar') for i in range(5)]
        for y in range(H_):
            for x in range(W_):
                if walk[y, x] and not s.outer(x, y) and (s.id == 'castle' or y < 14): b_ = lv(y) + 3.55; g2.quad((x * T, b_, y * T), ((x + 1) * T, b_, y * T), ((x + 1) * T, b_, (y + 1) * T), (x * T, b_, (y + 1) * T), 'boards', sub=1.7, tint=(.55, .42, .36)); (x % 2 == 0) and g2.box(((x + .5) * T, b_ - .10, (y + .5) * T), (.20, .20, T), 'cedar', tint=(.5, .4, .35), grain=2); (y % 3 == 0) and g2.box(((x + .5) * T, b_ - .16, y * T), (T, .28, .24), 'cedar', tint=(.5, .4, .35), grain=0)
        for y in range(H_):
            for x in range(W_):
                if t[y, x] != 'c' or s.outer(x, y): continue
                N = y > 0 and walk[y - 1, x]; S = y < H_ - 1 and walk[y + 1, x]; E = x < W_ - 1 and walk[y, x + 1]; We = x > 0 and walk[y, x - 1]; base = min(lv(y), lv(y + 1)) if S else lv(y); n2 = y > 1 and walk[y - 2, x]; h = 3.5 if high(x, y) else .95
                near = any(0 <= y + b < H_ and 0 <= x + a < W_ and walk[y + b, x + a] for a in (-1, 0, 1) for b in (-1, 0, 1))
                X, Z = x * T, y * T; tp = base + h
                if not near: continue
                if h < 3:
                    if S: upper((X, Z + T - .10), (X + T, Z + T - .10), 0, 1, base, x)
                    if N: upper((X + T, Z + .10), (X, Z + .10), 0, -1, lv(y - 1), x)
                    if E: upper((X + T - .10, Z + T), (X + T - .10, Z), 1, 0, base, y)
                    if We: upper((X + .10, Z), (X + .10, Z + T), -1, 0, base, y)
                dk = (.80, .68, .62); g.quad((X, tp, Z + T), (X + T, tp, Z + T), (X + T, tp, Z), (X, tp, Z), 'plaster', tint=(.30, .27, .235) if gold else (.36, .33, .29), rough=1.); [g.box(c_, d_, 'cedar', .012, tint=(1.0, .82, .70), grain=k_) for f_, c_, d_, k_ in ((S, (X + T / 2, tp - .02, Z + T - .09), (T, .11, .21), 0), (N, (X + T / 2, tp - .02, Z + .09), (T, .11, .21), 0), (E, (X + T - .09, tp - .02, Z + T / 2), (.21, .11, T), 2), (We, (X + .09, tp - .02, Z + T / 2), (.21, .11, T), 2)) if f_]
                if S:      # face towards the camera
                    z = Z + T - .10; g.quad((X, base, z), (X + T, base, z), (X + T, tp - .1, z), (X, tp - .1, z), 'plaster' if not gold or h < 1 else 'plaster', sub=.55, tint=(1.0, .97, .90) if not gold else (.95, .82, .62)); g.box((X, base + h / 2, z + .02), (.17, h, .17), 'cedar', tint=dk); (not (x < W_ - 1 and t[y, x + 1] == 'c')) and g.box((X + T, base + h / 2, z + .02), (.17, h, .17), 'cedar', tint=dk)
                    for yy, hh in ((.08, .16), (h - .16, .16)) + (((1.0, .10), (2.35, .14)) if h > 3 else ((1.0, .1),) if h > 1.5 else ()): g.box((X + T / 2, base + yy, z + .03), (T, hh, .11), 'cedar', tint=dk, grain=0)
                    if h > 1.4: g.quad((X + .08, base + .16, z + .02), (X + T - .08, base + .16, z + .02), (X + T - .08, base + .95, z + .02), (X + .08, base + .95, z + .02), 'boards', tint=(1.5, 1.2, 1.05))
                    if h > 3 and gold and (x + y) % 3 != 0: g.quad((X + .1, base + 1.08, z + .02), (X + T - .1, base + 1.08, z + .02), (X + T - .1, base + 2.26, z + .02), (X + .1, base + 2.26, z + .02), 'sign', uv=((x % 6) / 6 + .004, .51, (x % 6 + 1) / 6 - .004, .74), rough=.42, metal=.35)
                    elif h > 3 and x % 4 == 1: g.quad((X + .2, base + 1.15, z + .02), (X + T - .2, base + 1.15, z + .02), (X + T - .2, base + 2.2, z + .02), (X + .2, base + 2.2, z + .02), 'flat', tint=(1.2, 1.05, .8), rough=.95, flag=206); [g.box((X + .2 + 1.2 * k / 5, base + 1.68, z + .04), (.03, 1.05, .04), 'cedar', .004) for k in range(6)]; [g.box((X + T / 2, base + 1.15 + 1.05 * k / 4, z + .04), (1.2, .03, .04), 'cedar', .004) for k in range(5)]
                for ok, xx, sg in ((E, X + T - .10, 1), (We, X + .10, -1)):
                    if ok: q = [(xx, base, Z + T), (xx, base, Z), (xx, tp - .1, Z), (xx, tp - .1, Z + T)]; q = q if sg > 0 else [q[1], q[0], q[3], q[2]]; g.quad(*q, 'plaster', sub=.55, tint=(1.0, .97, .90) if not gold else (.95, .82, .62)); g.box((xx, base + h / 2, Z + .0), (.17, h, .17), 'cedar', tint=dk); [g.box((xx, base + yy, Z + T / 2), (.11, .14, T), 'cedar', tint=dk, grain=2) for yy in ((.08, 1.0, h - .16) if h > 1.4 else (.08, h - .16))]
                if N: z = Z + .1; g.quad((X + T, base, z), (X, base, z), (X, tp - .1, z), (X + T, tp - .1, z), 'plaster', tint=(.95, .85, .7))
    def outer(s, x, y):
        """castle-wall tiles that stand outdoors (white plaster on stone)"""
        if s.id == 'fortress': return y >= 14
        return False
    def walls_outer(s):
        g = s.g; t = s.t; H_, W_ = t.shape; done = set(); isw = lambda x, y: 0 <= y < H_ and 0 <= x < W_ and ((t[y, x] == 'c' and s.outer(x, y)) or t[y, x] == '#')
        def seg(a, b, y, ax):
            h = 2.15 if s.id != 'town' else 2.5; c = (a + b) / 2; Ln = b - a; bx = lambda yy, hh, th, lay, ti, **k: g.box(((c, yy, y) if ax == 'x' else (y, yy, c)), ((Ln, hh, th) if ax == 'x' else (th, hh, Ln)), lay, .02, tint=ti, grain=1, sub=.7, **k)
            bx(.42, 1.0, 1.02, 'castle', (1.35, 1.32, 1.25)); bx(1.35, h - .95, .70, 'plaster', (1.12, 1.10, 1.05)); bx(h + .03, .12, .86, 'cedar', (.7, .66, .62)); s.coping(a - .1, b + .1, h + .08, .62, ax, y)
        for y in range(H_):
            x = 0
            while x < W_:
                if isw(x, y) and not (isw(x, y - 1) and not isw(x + 1, y)) :
                    e = x
                    while isw(e, y): e += 1
                    if e - x >= 2 or not (isw(x, y - 1) or isw(x, y + 1)): seg(x * T + (.3 if not isw(x - 1, y) and (isw(x, y - 1) or isw(x, y + 1)) else 0), e * T - (.3 if (isw(e - 1, y - 1) or isw(e - 1, y + 1)) else 0), (y + .5) * T, 'x')
                    x = e
                x += 1
        for x in range(W_):
            y = 0
            while y < H_:
                if isw(x, y):
                    e = y
                    while isw(x, e): e += 1
                    if e - y >= 2: seg(y * T + (.8 if (isw(x - 1, y) or isw(x + 1, y)) else 0), e * T - (.8 if (isw(x - 1, e - 1) or isw(x + 1, e - 1)) else 0), (x + .5) * T, 'z')
                    y = e
                y += 1
    def gate(s, x0, x1, y, big=1, inner=0):
        g = s.g; a, b = x0 * T, x1 * T; z = (y + .5) * T; h = 3.1 if big else 2.6; base = s.b.lvl(y); ti = (.72, .60, .54); mt = (.10, .10, .11); g.push(0, base, 0)
        for x in (a - .05, b + .05): g.box((x, h / 2, z), (.42, h, .38), 'cedar', .03, tint=ti, grain=1); [g.box((x, yy, z), (.46, .10, .42), 'flat', .01, tint=mt, rough=.45, metal=.7) for yy in (.25, 1.3, h - .45)]
        g.box(((a + b) / 2, h - .10, z), (b - a + 1.4, .38, .36), 'cedar', .03, tint=ti, grain=0); g.box(((a + b) / 2, h - .62, z), (b - a + .1, .16, .2), 'cedar', tint=ti, grain=0)
        for x, m in ((a + .1, 1), (b - .1, -1)):    # leaves swung open to the north
            w = (b - a) / 2 - .15; g.push(x + m * .08, 0, z - .15, m * 1.45); g.box((m * w / 2, 1.18, 0), (w, 2.25, .10), 'boards', tint=(1.7, 1.4, 1.2), grain=1); [g.box((m * w / 2, yy, .06), (w, .10, .03), 'flat', .004, tint=mt, rough=.4, metal=.8) for yy in (.3, 1.2, 2.1)]; [g.lathe([(.05, 0), (.045, .03), (0, .045)], (0, 0, 0), 6) for _ in ()]; g.pop()
        if not inner: g.push((a + b) / 2, 0, z); g.tileroof(b - a + 2.3, 2.7, h + .05, h + 1.0, (.10, .112, .135), .28, .2, curve=.2, up=.1); g.pop(); g.sign((a + b) / 2, h - .10, z + .22, .5, .5, 6, fr=False)
        g.pop()
    # ------------------------------------------------ map scale things
    def floor(s):
        g, r = s.g, s.r; t = s.t; H_, W_ = t.shape; lv = s.b.lvl; inn = np.isin(t, list('FentUCkKX')) | ((t == 't') & True)
        if s.id == 'fortress': inn &= (np.arange(H_)[:, None] < 14)
        if s.id in ('forest', 'cave', 'village', 'town', 'pass', 'grove', 'spring'): return
        for y in range(H_):
            x = 0
            while x < W_:
                if not inn[y, x]: x += 1; continue
                e = x
                while e < W_ and inn[y, e]: e += 1
                y0 = lv(y) + .02; a, b = x * T, e * T; n = 8
                for k in range(n):     # individual boards, staggered joints
                    z = (y + (k + .5) / n) * T; X = a + r.uniform(-1.5, 0) * (1 if r.rand() < .7 else 0)
                    while X < b: l = r.uniform(2.2, 3.8); p, q = max(X, a), min(X + l, b); X += l; k0 = SPAN['cedar'][r.randint(14)]; v = r.rand(); br = r.uniform(.80, 1.12) * (1.0 if s.id == 'castle' else .92); P = [(p + .006, y0, z + .096), (q - .006, y0, z + .096), (q - .006, y0, z - .096), (p + .006, y0, z - .096)]; nn = max(1, int((q - p) / .8)); (q - p > .05) and g.grid(lambda u, w_: np.stack([p + .006 + (q - p - .012) * u, y0 + 0 * u, z + .097 - .194 * w_], -1), nn, 1, 'cedar', uv=lambda u, w_: (k0[0] + .003 + (k0[1] - k0[0] - .006) * w_, v + (q - p) * u * .55), tint=np.array((.98, .80, .68) if s.id == 'castle' else (1.0, .92, .85)) * br, rough=.62 if s.id == 'castle' else .8)
                x = e
            for x in range(W_):
                if t[y, x] == 'n':
                    y0 = lv(y); g.box(((x + .5) * T, y0 + .09, (y + .5) * T), (T, .18, T), 'cedar', tint=(.5, .4, .36)); g.quad((x * T, y0 + .185, (y + 1) * T), ((x + 1) * T, y0 + .185, (y + 1) * T), ((x + 1) * T, y0 + .185, y * T), (x * T, y0 + .185, y * T), 'tatami', uv=(0, 0, 1, 1), tint=(.95, .95, .8))
    def stairs(s):
        for x0, y0, x1, y1 in regions(s.t, 'q', 0, 0):
            g = s.g; n = 8; hi, lo = s.b.lvl(y0 - 1), s.b.lvl(y1); d = (y1 - y0) * T / n
            for k in range(n): y = lo + (hi - lo) * (k + 1) / n; z = y1 * T - (k + .5) * d; g.box(((x0 + x1) / 2 * T, y / 2 - .0 + .01, z), ((x1 - x0) * T, y + .02, d + .02), 'cedar', .015, tint=np.array((.85, .68, .58)) * (.95 + .1 * (k % 2)), grain=0)
            for x in (x0 * T + .1, x1 * T - .1): g.beam((x, lo + .62, y1 * T), (x, hi + .62, y0 * T), .10, .10, tint=(.6, .2, .12)); [g.box((x, (lo + (hi - lo) * q) + .38, y1 * T - q * (y1 - y0) * T), (.11, .78, .11), 'cedar', tint=(.6, .2, .12)) for q in (0, .33, .66, 1)]
    def bridge(s):
        for x0, y0, x1, y1 in regions(s.t, '=', 0, 0):
            g, r = s.g, s.r; hor = s.at(x0 - 1, y0) == ','; L_ = ((x1 - x0) if hor else (y1 - y0)) * T + 1.9; W_ = ((y1 - y0) if hor else (x1 - x0)) * T + .15; g.push((x0 + x1) / 2 * T, 0, (y0 + y1) / 2 * T, 0 if hor else math.pi / 2); f = lambda x: .10 + .26 * (1 - (2 * x / L_) ** 2); n = int(L_ / .21)
            for i in range(n): x = -L_ / 2 + (i + .5) * L_ / n; a = -math.atan(.26 * 8 * x / L_ ** 2); g.pushm(np.array([[math.cos(a), -math.sin(a), 0], [math.sin(a), math.cos(a), 0], [0, 0, 1.]]), (x, f(x), r.normal(0, .02))); g.box((0, 0, 0), (L_ / n * .94, .07, W_ + r.uniform(-.04, .06)), 'cedar', .008, tint=np.array((1.35, 1.22, 1.08)) * r.uniform(.72, 1.12), grain=2); g.pop()
            for m in (-1, 1):
                for i in range(8): xa, xb = -L_ / 2 + L_ * i / 8, -L_ / 2 + L_ * (i + 1) / 8; g.beam((xa, f(xa) - .16, m * W_ * .40), (xb, f(xb) - .16, m * W_ * .40), .2, .24, ch=.004, tint=(1, .95, .9)); g.beam((xa, f(xa) + .62, m * (W_ / 2 - .04)), (xb, f(xb) + .62, m * (W_ / 2 - .04)), .085, .085, ch=.004, tint=(.95, .85, .78)); g.beam((xa, f(xa) + .34, m * (W_ / 2 - .04)), (xb, f(xb) + .34, m * (W_ / 2 - .04)), .05, .07, ch=.004, tint=(.95, .85, .78))
                for i in range(5): x = -L_ / 2 + L_ * i / 4; g.box((x, f(x) + .28, m * (W_ / 2 - .04)), (.12, .95, .12), 'cedar', tint=(.95, .85, .78)); (i in (0, 4)) and g.lathe([(.075, 0), (.08, .05), (.05, .07), (.085, .14), (.06, .20), (0, .27)], (x, f(x) + .75, m * (W_ / 2 - .04)), 10, 'flat', tint=(.24, .30, .26), rough=.45, metal=.6); (0 < i < 4) and g.cyl((x, -1.1, m * W_ * .40), (x, f(x) - .1, m * W_ * .40), .10, n=8, lay='bark', tint=(.8, .75, .7))
            g.pop()
    def ruin(s, x0, y0, x1, y1):
        """a farmhouse the morning after: footings, splintered posts, a fallen roof frame, the clay stove and jars that fire cannot eat"""
        g, r = s.g, s.r; w, d = (x1 - x0) * T, (y1 - y0) * T; X, Z = x0 * T, y0 * T; N = np.array
        ch = lambda: N((.066, .070, .082)) * r.uniform(.75, 1.3); ash = lambda: N((.22, .22, .23)) * r.uniform(.7, 1.1)
        def broken(q, dr, rad, tint):        # the end of a burnt timber: a few uneven splinters
            q = N(q, float); dr = nz(N(dr, float)); a = nz(np.cross(dr, [0, 0, 1.] if abs(dr[2]) < .9 else [1., 0, 0])); b = np.cross(dr, a)
            for k in range(4): t = k * 1.57 + r.uniform(-.4, .4); o = (a * math.cos(t) + b * math.sin(t)) * rad * .48; g.cyl(q + o - dr * .05, q + o * r.uniform(.4, 1.1) + dr * r.uniform(.04, .30), rad * .52, .006, 5, 'bark', caps=False, tint=tint * r.uniform(.6, 1.1))
        def post(x, z, h, rad=.10):
            t = ch(); g.stone((x, .03, z), .24, (.62, .60, .60)); q = N((x + r.normal(0, .06) * h, h, z + r.normal(0, .06) * h)); m = N((x, 0, z)) * .5 + q * .5 + N((r.normal(0, .02), 0, r.normal(0, .02))); g.cyl((x, 0, z), m, rad * 1.02, rad * .97, 8, 'bark', caps=False, tint=t * 1.25); g.cyl(m, q, rad * .97, rad * .82, 8, 'bark', tint=t); broken(q, q - m, rad * .82, t)
        def log(p, q, t, k=1.):
            p, q = N(p, float), N(q, float); dr = q - p; g.beam(p, q, t, t * r.uniform(.8, 1.1), 'bark', roll=r.uniform(0, 1.5), ch=.022, tint=ch() * k); broken(q, dr, t * .55, ch()); r.rand() < .5 and broken(p, -dr, t * .55, ch())
        big = w > 4; E, B = 1.15, .95; A0, A1, C0, C1 = X - E, X + w + E, Z - B, Z + d + B * .9      # the house was larger than what still stands: its footings and sills lie flush in the ash around it
        for p_, q_ in (((A0, C0), (A1, C0)), ((A0, C1), (A1, C1)), ((A0, C0), (A0, C1)), ((A1, C0), (A1, C1))):
            p_, q_ = N((p_[0], 0, p_[1])), N((q_[0], 0, q_[1])); L = np.linalg.norm(q_ - p_); n = max(2, int(round(L / 1.35))); u = (q_ - p_) / L
            for i in range(n + 1): c = p_ + (q_ - p_) * i / n; g.box((c[0], .0, c[2]), (r.uniform(.30, .42), .13, r.uniform(.28, .38)), 'rock', .035, ry=r.uniform(0, 3), tint=N((.46, .45, .45)) * r.uniform(.8, 1.1))
            for i in range(n):
                if r.rand() < .70: a_, b_ = (i + r.uniform(0, .12)) / n, (i + r.uniform(.62, 1.02)) / n; j = r.normal(0, .05, 3) * (1, 0, 1); log(p_ + u * L * a_ + (0, .085, 0) + j, p_ + u * L * b_ + (0, .085, 0) - j, r.uniform(.12, .15), 1.2)
        def slump(cx, cz, W, D, H, ry, seed):      # a piece of the roof where it came down: scorched thatch, heavy and torn at the edges
            ph = np.random.RandomState(seed).rand(8) * 9; g.push(cx, 0, cz, ry)
            def F(u, v): a, b_ = (u - .5) * W, (.5 - v) * D; e = np.clip(np.minimum(np.minimum(u, 1 - u) * 6, np.minimum(v, 1 - v) * 4.5), 0, 1); h = H * e ** .55 * (.74 + .20 * np.sin(a * 1.7 + ph[0]) + .13 * np.sin(a * 4.1 + b_ * 3.3 + ph[1]) + .07 * np.sin(b_ * 9 + a * 6 + ph[2])); return np.stack([a * (1 + .07 * np.sin(b_ * 4 + ph[3])) + .10 * np.sin(b_ * 11 + ph[4]) * (1 - e), h - .05, b_ * (1 + .10 * np.sin(a * 3 + ph[5])) + .12 * np.sin(a * 9 + ph[6]) * (1 - e)], -1)
            def tn(u, v): a, b_ = (u - .5) * W, (.5 - v) * D; k = np.clip(.55 + .55 * np.sin(a * 2.1 + ph[7]) * np.sin(b_ * 2.7 + ph[1]) + .25 * np.sin(a * 7 + b_ * 5), 0, 1)[..., None]; return N((.30, .235, .165)) * k + N((.052, .046, .044)) * (1 - k)
            g.grid(F, int(W * 7), int(D * 7), 'thatch', tint=tn, uv=lambda u, v: (u * W * .5, v * D * .5), rough=1.); g.pop()
        def wall(x, z, L, H, ax='x', seed=0):      # broken earth wall: thick, ragged on top, lath and straw showing
            rr = np.random.RandomState(seed); ph = rr.rand(3) * 9; n = max(6, int(L / .16)); hs = lambda q: H * (1 - .55 * q ** 1.6) + .13 * math.sin(q * 15 + ph[0]) + .08 * math.sin(q * 39 + ph[1]); hv = np.vectorize(hs); P = lambda a_, y, o: N((x + a_, y, z + o)) if ax == 'x' else N((x + o, y, z + a_)); tc = lambda u, v: (N((.40, .315, .235)) * (.55 + .5 * (1 - v)[..., None]) * (1 - .62 * np.clip(np.sin(u * 9 + ph[2]) * .5 + v * .9, 0, 1)[..., None]))
            for m in (-1, 1):
                f_ = lambda u, v, m=m: np.stack([x + u * L, v * hv(np.round(u * n) / n), z + m * .09 + 0 * u], -1) if ax == 'x' else np.stack([x + m * .09 + 0 * u, v * hv(np.round(u * n) / n), z + u * L], -1); g.grid(f_, n, 5, 'plaster', flip=(m < 0) == (ax == 'x'), tint=tc, rough=1.)
            for k in range(n): q = (k + .5) / n; c = P(q * L, hs(q) - .025, 0); g.box(tuple(c), ((L / n + .01, .08, .19) if ax == 'x' else (.19, .08, L / n + .01)), 'plaster', .02, tint=N((.30, .235, .175)) * rr.uniform(.5, 1.1))
            for k in range(int(L / .28)): q = (k + .5) * .28 / L; a0, a1 = P(q * L, hs(q) - .12, 0), P(q * L + rr.normal(0, .04), hs(q) + rr.uniform(.05, .34), rr.normal(0, .03)); g.cyl(tuple(a0), tuple(a1), .013, .009, 5, 'bamboo', tint=(.30, .23, .15))
            for k in range(7): c = P(rr.uniform(0, L), .02, rr.choice([-1, 1]) * rr.uniform(.16, .45)); g.stone(tuple(c), rr.uniform(.05, .13), N((.34, .27, .20)) * rr.uniform(.5, 1), 'plaster' if k % 2 else 'rock', .6, 6, 4)
        def bigpost(x, z, h, lean=(0, 0)): t = ch() * 1.1; g.cyl((x, 0, z), (x + lean[0] * h, h, z + lean[1] * h), .125, .10, 9, 'bark', tint=t); broken((x + lean[0] * h, h, z + lean[1] * h), (lean[0], 1, lean[1]), .10, t)
        sd = int(x0 * 7 + y0 * 13)
        # what stands: two walls meeting at the back, corner posts of unequal height
        wall(X + .05, Z + .05, min(w * .62, 3.4), r.uniform(1.25, 1.75), 'x', sd); wall(X + .05, Z + .15, min(d * .8, 1.7), r.uniform(1.0, 1.4), 'z', sd + 1)
        bigpost(X + .05, Z + .05, r.uniform(2.0, 2.6), (.02, -.03)); bigpost(X + w - .1, Z + .1, r.uniform(1.3, 2.3), (.10, .02)); bigpost(X + w - .15, Z + d - .1, r.uniform(.4, .9), (-.1, .05)); big and bigpost(X + w * .5, Z + .1, 1.9, (-.05, .04))
        # the roof: slabs of thatch, the frame that carried them lying across
        home = s.id == 'village' and big and x1 - x0 == 6; hx, hz = 15.5 * T, 5.72 * T      # the family's: the roof came down round the shrine room and left its south side open
        if home: slump(X + w * .22, Z + d * .56, w * .50, d * 1.0, .60, .10, sd + 2); slump(X + w * .87, Z + d * .52, w * .38, d * 1.02, .56, -.12, sd + 3); slump(X + w * .55, Z + d * .20, w * .62, d * .46, .46, .03, sd + 4)
        else: slump(X + w * .56, Z + d * .58, w * .84, d * .98, .52 if not big else .62, r.uniform(-.08, .08), sd + 2); slump(X + w * .30, Z + d * .86, w * .42, d * .55, .34, r.uniform(-.4, .4), sd + 3)
        for i in range(3 + int(w / 1.3)):
            t = (i + .5) / (3 + int(w / 1.3)); cx_, cz_ = X + w * (.12 + .80 * t), Z + d * r.uniform(.35, .72); an = (.9 if i % 2 else -.75) + r.normal(0, .22); l = r.uniform(1.5, 2.5); dx, dz = math.sin(an) * l / 2, math.cos(an) * l / 2; ya, yb = r.uniform(.05, .20), r.uniform(.72, 1.25); 
            if home and abs(cx_ - hx) < 1.9: cz_ = Z + .9; dx, dz = dx * 1.2, dz * .35
            log((cx_ - dx, yb, cz_ - dz), (cx_ + dx, ya, cz_ + dz), r.uniform(.10, .15), r.uniform(.8, 1.3))
        a, b = N((X + w * .06, .50, Z + d * .60)), N((X + w * .98, .98, Z + d * .42)); b = N((X + w * .80, .92, Z + .75)) if home else b; a = N((X + w * .06, .50, Z + 1.5)) if home else a; log(a, b, .20)
        for m in (0, 1): c = N((X + w * (.30 + .42 * m), 0, Z + d * .5)); top_ = c + (.10 + .1 * m, 1.95 - .5 * m, -.05); log(c + (-.05, .1, .95), top_ + (0, .10, -.12), .12); log(c + (.12, .1, -.80), top_ + (0, .02, .10), .11)      # a pair of rafters that never let go of each other
        for i in range(int(w * d / 3)):
            x, z = X + r.uniform(-.7, w + .7), Z + r.uniform(-.5, d + .7); x += 2.2 * np.sign(x - hx) if home and abs(x - hx) < 1.3 and abs(z - hz) < 1.2 else 0; a = r.rand() * 3.14; l = r.uniform(.4, 1.1); log((x - math.cos(a) * l / 2, .05, z - math.sin(a) * l / 2), (x + math.cos(a) * l / 2, .07, z + math.sin(a) * l / 2), r.uniform(.05, .09), r.uniform(.8, 1.5))
        # and one thing the fire walked around
        k_ = (x0 + y0) % 4; ox, oz = X + w - .35, Z + d + .10
        if k_ == 0: g.lathe([(.20, 0), (.27, .05), (.24, .18), (.21, .30), (.27, .46), (.29, .50), (.24, .50), (.16, .34), (0, .30)], (ox, 0, oz), 18, 'cedar', tint=(1.25, 1.05, .85)); g.beam((ox - .05, .48, oz), (ox + .30, .74, oz - .22), .05, None, 'cedar', tint=(1.2, 1.0, .8)); g.beam((ox + .22, .55, oz - .34), (ox + .38, .93, oz - .10), .10, None, 'cedar', tint=(1.2, 1.0, .8))      # rice mortar and mallet
        elif k_ == 1: s.tansu(ox - .3, oz - .1, 0, .84, .66); g.box((ox - .3, .12, oz + .32), (.40, .12, .30), 'cedar', tint=(.86, .52, .38)); g.box((ox - .3, .17, oz + .32), (.34, .05, .24), 'linen', .02, tint=(.10, .14, .30))      # a chest, one drawer pulled out
        elif k_ == 2: g.lathe([(.16, 0), (.27, .14), (.30, .34), (.24, .52), (.18, .56), (.20, .60), (.17, .60), (.15, .54), (.2, .4), (0, .36)], (ox, 0, oz), 20, 'flat', tint=(.17, .10, .07), rough=.35); g.lathe([(0, .50), (.16, .50)], (ox, 0, oz), 16, 'flat', tint=(.02, .03, .035), rough=.08); g.cyl((ox - .05, .60, oz + .02), (ox + .34, .70, oz + .16), .010, n=5, lay='bamboo'); g.lathe([(.045, 0), (.05, .07), (.045, .07), (.04, .01), (0, .01)], (ox - .09, .55, oz), 10, 'bamboo', tint=(1.1, 1, .7))      # water jar, ladle still across it
        else:      # a hobby horse
            g.beam((ox - .45, .05, oz + .1), (ox + .40, .11, oz - .06), .030, None, 'cedar', tint=(1.2, 1.0, .8)); g.box((ox + .47, .14, oz - .08), (.22, .11, .09), 'cedar', .03, ry=.2, tint=(1.0, .82, .62)); g.box((ox + .38, .20, oz - .06), (.09, .15, .07), 'cedar', .02, ry=.2, tint=(1.0, .82, .62)); [g.beam((ox + .33, .25 - .03 * k, oz - .05), (ox + .24 - .03 * k, .20 - .05 * k, oz - .02 + .03 * k), .02, .006, 'linen', tint=(.55, .10, .08)) for k in range(4)]
        # heaps: ash, clods of burnt wall clay, scorched thatch
        for i in range(max(2, int(w * d / 3.2))):
            x, z = X + r.uniform(.4, w - .4), Z + r.uniform(.4, d - .4); R = r.uniform(.28, .62); q = r.rand(); g.rock((x, -.02, z), (R, R * r.uniform(.14, .26), R * r.uniform(.7, 1)), 2, None, ash() * .8 if q < .35 else N((.10, .088, .075)) if q < .75 else ch(), 'thatch' if q >= .35 else 'rock', rough=.42, cuts=2)
            for k in range(int(7 * R / .4)): a = r.rand() * 6.28; rr = R * r.uniform(.5, 1.25); g.stone((x + math.cos(a) * rr, .03, z + math.sin(a) * rr), r.uniform(.035, .10), N((.20, .145, .11)) * r.uniform(.4, 1.) if r.rand() < .45 else ch(), 'rock', .7, 6, 4)
        for i in range(int(w * d * 1.1)): x, z = X + r.uniform(0, w), Z + r.uniform(0, d); g.stone((x, .02, z), r.uniform(.03, .10), [ch(), ash() * .7, N((.20, .145, .11))][r.randint(3)], 'rock', .6, 6, 4)
        # embers: a few hot cracks among black coals, not lamps
        for i in range(max(2, int(w * d / 5))):
            x, z = X + r.uniform(.5, w - .5), Z + r.uniform(.5, d - .5); g.stone((x, .0, z), .17, ch() * .8, 'bark', .5)
            for k in range(11): a = r.rand() * 6.28; rr = .26 * r.rand() ** .6; hot = r.rand() < .55; c_ = (x + math.cos(a) * rr, .03 + .06 * (1 - rr / .26), z + math.sin(a) * rr); q = r.uniform(.016, .042); g.lathe([(q, 0), (q * .85, q * .55), (0, q * .8)], c_, 5, 'flat', wob=.3, tint=(1.1, .15, .015), rough=1, flag=203 + r.randint(14)) if hot else g.stone(c_, q * 1.3, ch(), 'rock', .6, 6, 4)
            (i == 0) and s.lamp(x, .5, z, 5, (1, .32, .08), 1.8)
        if big:
            # the kamado, its iron pot still on it, and what stood beside
            kx, kz = X + w - 1.35, Z + .95; cl = (.105, .088, .076); g.push(kx, 0, kz, -.12)
            for m in (-1, 1):
                g.lathe([(.44, 0), (.43, .2), (.38, .42), (.30, .50), (.215, .52), (.205, .44), (.2, .3)], (m * .42, 0, 0), 16, 'plaster', wob=.03, tint=cl); g.lathe([(.0, 0), (.205, .0)], (m * .42, .40, 0), 12, 'flat', tint=(.01, .01, .01)); g.quad((m * .42 - .13, .03, .435), (m * .42 + .13, .03, .435), (m * .42 + .10, .25, .425), (m * .42 - .10, .25, .425), 'flat', tint=(.008, .007, .007), rough=1)
            g.lathe([(0, -.16), (.13, -.14), (.20, -.04), (.215, .02), (.28, .03), (.28, .045), (.21, .05), (.20, .13), (.17, .17), (.165, .15), (.18, .06), (0, .02)], (-.42, .52, 0), 18, 'flat', tint=(.028, .028, .030), rough=.5, metal=.7); g.pop()
            jar = lambda c, k, ti: g.lathe([(.14 * k, 0), (.22 * k, .16 * k), (.25 * k, .32 * k), (.20 * k, .46 * k), (.14 * k, .50 * k), (.16 * k, .54 * k), (.135 * k, .535 * k), (.12 * k, .48 * k), (.17 * k, .3 * k), (0, .1 * k)], c, 18, 'flat', tint=ti, rough=.5)
            jar((X + w - .55, 0, Z + 1.75), 1.1, (.045, .031, .026)); jar((X + w - .75, 0, Z + 2.35), .75, (.070, .050, .038))
            for k in range(9): a = r.rand() * 6.28; g.stone((X + w - .55 + math.cos(a) * r.uniform(.3, .7), .03, Z + 2.2 + math.sin(a) * r.uniform(.2, .6)), r.uniform(.04, .09), (.105, .068, .05), 'flat', .25, 6, 4)
        s.b.emit.append([X + w * .3, .6, Z + d / 2, 'smoke', round(min(w, d) / 3, 2)]); big and s.b.emit.append([X + w * .78, .7, Z + d * .4, 'smoke', round(min(w, d) / 3, 2)]); s.b.emit.append([X + w / 2, .2, Z + d / 2, 'ember', round(max(w, d) / 2, 2)])
    def wreck(s):
        """what the raid left between the houses: arrows, broken fences, a cart on its side, belongings dropped on the road"""
        g, r = s.g, s.r; hat = s.b.hat; ch = np.array((.075, .070, .072)); free = lambda x, z: s.at(int(x / T), int(z / T)) in list('.,a') and all(math.hypot(x - px, z - pz) > 1.1 for px, pz in used); used = []
        def arrow(x, z):
            y = hat(x, z); a, t = r.normal(-.9, .35), r.uniform(.25, .62); d = np.array((math.cos(a) * math.sin(t), math.cos(t), math.sin(a) * math.sin(t))); p = np.array((x, y - .05, z)); q = p + d * .62; g.cyl(tuple(p), tuple(q), .0075, n=5, lay='bamboo', tint=(.9, .8, .6)); sd = nz(np.cross(d, (0, 0, 1.)))
            for k in range(3): c, s_ = math.cos(k * 2.09), math.sin(k * 2.09); o = sd * c + np.cross(d, sd) * s_; a0, a1 = q - d * .16, q - d * .03; L = [tuple(u) for u in (a0, a0 + o * .026, a1 + o * .030, a1)]; ti = (.55, .52, .47) if k else (.10, .09, .09); g.quad(*L, 'flat', tint=ti, rough=.9); g.quad(*L[::-1], 'flat', tint=ti, rough=.9)
        for cx, cz, n in ((11.6, 7.4, 7), (15.5, 7.2, 6), (6.6, 13.6, 5), (13.8, 11.5, 6), (20.5, 7.6, 5), (13.4, 16.6, 5), (17.2, 13.6, 4)):
            for _ in range(n):
                x, z = (cx + r.normal(0, .8)) * T, (cz + r.normal(0, .55)) * T
                if free(x, z): arrow(x, z)
        # garden fences: some bays stand, some lie down, one end burnt
        for x0, x1, z in ((10.1, 18.7, 6.35), (7.3, 12.0, 11.6), (15.4, 20.0, 11.6), (6.2, 11.0, 18.6), (20.6, 25.6, 9.2)):
            X = x0 * T; Z = z * T
            while X < x1 * T:
                w = 1.25; st = r.rand(); ok = all(s.at(int((X + q) / T), int(Z / T)) in list('.a') for q in (0, w))
                if ok and st < .72:
                    y = hat(X, Z); fall = st < .30; burnt = r.rand() < .5; ti = (ch * r.uniform(.8, 1.4)) if burnt else np.array((.62, .55, .46)) * r.uniform(.7, 1.); g.push(X, y, Z, r.normal(0, .06)); a = r.uniform(1.25, 1.45) * (1 if r.rand() < .7 else -1) if fall else r.normal(0, .07); c_, s_ = math.cos(a), math.sin(a); g.pushm(np.array([[1, 0, 0], [0, c_, -s_], [0, s_, c_]]), (0, .04 if fall else 0, 0))
                    for q in range(7):
                        hh = r.uniform(.62, .80) * (r.uniform(.35, .8) if burnt and r.rand() < .5 else 1)
                        if r.rand() < .88: g.cyl((q * w / 6 + r.normal(0, .012), 0, 0), (q * w / 6 + r.normal(0, .02), hh, 0), .021, .018, 6, 'bamboo', tint=ti)
                    [g.cyl((-.04, q, .025), (w + .04, q + r.normal(0, .02), .025), .017, n=6, lay='bamboo', tint=ti) for q in (.20, .52)]; g.pop(); g.pop()
                X += w + .12
        # the cart that never left: on its side, load spilled
        X, Z = 11.4 * T, 13.1 * T; y = hat(X, Z); wd = np.array((.85, .72, .60)); g.push(X, y, Z, .5); a = 1.12; c_, s_ = math.cos(a), math.sin(a); g.pushm(np.array([[1, 0, 0], [0, c_, -s_], [0, s_, c_]]), (0, .52, 0))
        for k in range(6): g.box((0, .32, -.42 + k * .17), (1.7, .035, .155), 'boards', .005, tint=wd * r.uniform(.8, 1.1), grain=0)
        for m in (-1, 1): g.beam((-1.0, .27, m * .46), (2.0, .27, m * .40), .075, .075, tint=wd); g.box((0, .44, m * .52), (1.7, .20, .035), 'boards', tint=wd * .9, grain=0)
        def wheel(m, Q=None):
            R = .47; n = 18
            for k in range(n): a0, a1 = k / n * math.tau, (k + 1.06) / n * math.tau; g.beam((R * math.cos(a0), .12 + R * math.sin(a0), m), (R * math.cos(a1), .12 + R * math.sin(a1), m), .07, .065, tint=wd * .8)
            for k in range(8): a0 = k / 8 * math.tau + .2; g.beam((.06 * math.cos(a0), .12 + .06 * math.sin(a0), m), ((R - .02) * math.cos(a0), .12 + (R - .02) * math.sin(a0), m), .038, .038, tint=wd * .9)
            g.cyl((0, .12, m - .09), (0, .12, m + .09), .085, n=10, lay='cedar', tint=wd * .7)
        wheel(-.62); wheel(.62); g.cyl((0, .12, -.6), (0, .12, .6), .035, n=8, lay='cedar', tint=wd * .7); g.pop(); g.pop(); used.append((X, Z))
        for k in range(5): a = r.uniform(0, 6.28); q = r.uniform(.9, 1.6); x, z = X + math.cos(a) * q, Z + .5 + abs(math.sin(a)) * q * .7; x, z, ry = ((X - .95, Z + 1.0, .35), (X - .10, Z + 1.35, 1.35), (X + 1.05, Z + .95, 2.6), (X - 1.6, Z + .55, 0), (X + .45, Z + .85, 1))[k]; g.push(x, hat(x, z), z, ry); (s.bale() if k < 3 else g.basket(0, 0, .20, .20, fill=[(.34, .17, .05), (.17, .22, .045)][k - 3])); g.pop()
        # small things on the road
        for cx, cz in ((12.6, 7.7), (16.6, 14.6), (5.6, 13.0), (14.3, 9.3)):
            x, z = cx * T, cz * T; y = hat(x, z)
            for m in (0, .22): g.push(x + m, y, z + m * .5, r.uniform(-.6, .6)); g.box((0, .045, 0), (.095, .02, .22), 'cedar', .006, tint=(1.2, 1.05, .9)); [g.box((0, .02, q), (.095, .04, .022), 'cedar', tint=(1.1, .95, .8)) for q in (-.05, .06)]; g.pop()
            for k in range(6): a = r.rand() * 6.28; g.stone((x + .7 + math.cos(a) * r.uniform(.05, .4), y + .01, z - .2 + math.sin(a) * r.uniform(.05, .3)), r.uniform(.03, .075), (.16, .10, .07), 'flat', .22, 6, 4)
    def bale(s):
        """a straw rice bale (tawara) lying on its side, tied with five ropes"""
        g = s.g; r = .235; L = .72; tn = s.r.uniform(.9, 1.1); g.pushm(rotz(-math.pi / 2), (-L / 2, r * .92, 0))
        g.lathe([(0, .03), (r * .55, .035), (r * .80, 0), (r * .93, .05), (r, L * .3), (r * 1.02, L * .5), (r, L * .7), (r * .93, L - .05), (r * .80, L), (r * .55, L - .035), (0, L - .03)], (0, 0, 0), 18, 'thatch', tint=(1.15 * tn, 1.0 * tn, .66 * tn), wob=.012)
        for k in (.09, .25, L / 2, L - .25, L - .09): R = r * (.955 if k in (.09, L - .09) else 1.0); g.lathe([(R * .98, k - .022), (R * 1.07, k - .010), (R * 1.07, k + .010), (R * .98, k + .022)], (0, 0, 0), 18, 'thatch', tint=(.62, .48, .28))
        g.pop()
    def small(s):
        g, r = s.g, s.r; H_, W_ = s.t.shape; lv = s.b.lvl
        for y in range(H_):
            for x in range(W_):
                c = s.t[y, x]; X, Z = (x + .5) * T, (y + .5) * T; h0 = s.b.hat(X, Z) if s.id not in ('castle', 'fortress') else lv(y); g.push(0, h0, 0)
                if c == 'g' and s.id == 'otogi':      # the border stone: ten notches on the side of Iga, twelve on the side of Koka
                    g.rock((X, .72, Z), (.40, .95, .30), 3, 11, (1.04, 1.04, 1.0), 'rock', rough=.10, cuts=8); [g.box((X - .335 + .01 * abs(k - 4.5), .52 + k * .085, Z + .14), (.10, .016, .10), 'flat', .002, tint=(.05, .05, .05), rough=1.) for k in range(10)]; [g.box((X + .335 - .008 * abs(k - 5.5), .46 + k * .078, Z + .14), (.10, .015, .10), 'flat', .002, tint=(.05, .05, .05), rough=1.) for k in range(12)]
                    g.lathe([(.345, -.045), (.40, -.02), (.40, .02), (.345, .045)], (X, 1.18, Z), 20, 'thatch', tint=(1.05, .92, .6), sq=0); [g.stone((X + math.cos(a) * .62, .05, Z + math.sin(a) * .52), .13, (1, 1, .95)) for a in np.linspace(0, 6.28, 9)[:-1]]; g.pop(); continue
                if c == 'g':
                    big = s.id == 'grove'; k = 1.35 if big else 1.
                    for i, (ww, hh) in enumerate(((.95, .16), (.72, .16), (.52, .18))): g.box((X, (.08 + .16 * i) * k, Z), (ww * k, hh * k, ww * .85 * k), 'rock', .025, tint=(1, 1.02, .95), ry=r.normal(0, .01))
                    g.box((X, .92 * k, Z), (.34 * k, .84 * k, .28 * k), 'rock', .035, tint=(1.05, 1.05, 1), grain=1); g.quad((X - .15 * k, .55 * k, Z + .145 * k), (X + .15 * k, .55 * k, Z + .145 * k), (X + .15 * k, 1.3 * k, Z + .145 * k), (X - .15 * k, 1.3 * k, Z + .145 * k), 'sign', uv=(.004, .754, .121, .996), tint=(1.1, 1.1, 1.05), rough=.9)
                    [g.lathe([(.04, 0), (.05, .1), (.035, .18), (0, .18)], (X + m * .32, .16, Z + .36), 8, 'bamboo') for m in (-1, 1)]; [[g.beam((X + m * .32, .3, Z + .36), (X + m * .32 + r.normal(0, .08), .62 + r.uniform(0, .1), Z + .36 + r.normal(0, .06)), .012, None, 'flat', tint=(.2, .34, .1), rough=.8, ch=.002) for _ in range(4)] for m in (-1, 1)]
                    for m in (-1, 1): [g.stone((X + m * .32 + r.normal(0, .06), .62 + r.uniform(-.04, .08), Z + .36 + r.normal(0, .05)), .035, [(1.2, 1.15, 1.0), (.8, .1, .08)][r.randint(2)], 'flat', .7, 6, 4) for _ in range(5)]
                    if not big: g.cyl((X + .3, .1, Z - .3), (X + .33, 1.75, Z - .32), .025, .02, 5, 'cedar', tint=(1.3, 1.2, 1.05))
                    if big: [g.stone((X + math.cos(a) * 1.0, .05, Z + math.sin(a) * .9), .16, (.95, 1, .9)) for a in np.linspace(0, 6.28, 11)[:-1]]
                elif c == 'j':
                    from jizo import jizo; q = int(X * 7 + Z * 13) % 97; row = s.at(x - 1, y) == 'j' or s.at(x + 1, y) == 'j'; e = np.random.RandomState(q).rand(5); jizo(g, X + (e[0] - .5) * .16, Z + (e[1] - .5) * .14, 0, .80 + .30 * e[2] if row else 1.12, (e[3] - .5) * .24, (.075 if q % 5 == 1 else (e[4] - .5) * .05), 0 if row and q % 3 == 2 else 1, q)
                elif c == 'l': g.toro(X, Z, 1.0, 238 if s.id in ('castle', 'grove') else 0); (s.id in ('castle', 'grove')) and s.lamp(X, 1.5, Z + .3, 6.5, k=3.)
                elif c == 'u':
                    for k in range(3): [g.box((X, .13 + k * .22, Z + m * .52), (1.3, .20, .13), 'cedar', tint=(1.1, 1.05, .95), grain=0) for m in (-1, 1)]; [g.box((X + m * .52, .13 + k * .22, Z), (.13, .20, 1.3), 'cedar', tint=(1.05, 1, .9), grain=2) for m in (-1, 1)]
                    g.quad((X - .5, .2, Z + .5), (X + .5, .2, Z + .5), (X + .5, .2, Z - .5), (X - .5, .2, Z - .5), 'flat', tint=(.01, .015, .02), rough=.1); [g.box((X + m * .62, 1.05, Z), (.12, 2.1, .12), 'cedar') for m in (-1, 1)]; g.box((X, 2.05, Z), (1.7, .13, .13), 'cedar', grain=0); g.lathe([(.12, -.05), (.17, -.05), (.12, 0), (.17, .05), (.12, .05)], (0, 0, 0), 10, 'cedar') if False else None; g.cyl((X, 1.98, Z), (X, .95, Z), .014, n=5, lay='thatch', tint=(1, .9, .6)); g.lathe([(.12, 0), (.15, .24), (.16, .24), (.13, .02)], (X, .72, Z), 10, 'cedar', tint=(1.3, 1.2, 1)); g.push(X, 2.12, Z); g.boardroof(1.9, 1.5, .02, .42); g.pop()
                    [g.stone((X + math.cos(a) * 1.0, .02, Z + math.sin(a) * .95), .2, (1, 1, .97)) for a in np.linspace(0, 6.28, 13)[:-1]]
                elif c == 'k':      # the pike, a small board with a straw rest and the name tag; the head itself is drawn by the game
                    small = x == 13; hh = 1.75 if small else 2.05; k = .82 if small else 1; g.cyl((X, 0, Z), (X + .03, hh, Z - .02), .032, .026, 7, 'cedar', tint=(.8, .72, .66))
                    g.box((X + .03, hh, Z), (.34, .035, .20), 'cedar', tint=(1, .9, .8), grain=0); g.lathe([(.10 * k, 0), (.108 * k, .02), (.09 * k, .045)], (X + .03, hh + .02, Z), 10, 'thatch', tint=(.8, .62, .4))
                    g.quad((X - .02, hh - .42, Z + .105), (X + .08, hh - .42, Z + .105), (X + .08, hh - .02, Z + .105), (X - .02, hh - .02, Z + .105), 'flat', tint=(1.5, 1.38, 1.12), rough=.9, flag=[70, 70, 1, 1])
                elif c == 'p':      # ripe rice in dense rows, heads bowed by the grain
                    lean = np.array((.6, 0, .25))
                    for i in range(6):
                        for j in range(6):
                            a, b = X + (i - 2.5) * .267 + r.normal(0, .025), Z + (j - 2.5) * .267 + r.normal(0, .025); q = r.uniform(.88, 1.12); ti = np.array([(.30, .27, .07), (.26, .27, .07), (.36, .28, .08)][r.randint(3)]) * r.uniform(.8, 1.1)
                            for k in range(7):
                                an = r.uniform(0, math.tau); L = .10 + .12 * r.rand(); hh = r.uniform(.58, .78) * q; d = np.array((math.cos(an), 0, math.sin(an))) + lean * .5; sd = np.array((-math.sin(an), 0, math.cos(an))) * r.uniform(.008, .013); p0 = np.array((a, -.30, b)) + d * .02; p1 = p0 + d * L * .45 + (0, hh * .72, 0); p2 = p0 + d * L * 1.1 + (0, hh, 0); gr = k % 3 != 0; p3 = p2 + d * (.10 if gr else .07) + (0, -.13 if gr else -.01, 0); up = np.array((0, 1, 0)) * .8 + d * .35; ws = .9 if gr else .2
                                g.add([p0 - sd, p0 + sd, p1 - sd * 1.2, p1 + sd * 1.2, p2 - sd, p2 + sd, p3 - sd * ws, p3 + sd * ws], [up] * 8, np.zeros((8, 2)), [0, 1, 2, 1, 3, 2, 2, 3, 4, 3, 5, 4, 4, 5, 6, 5, 7, 6], 'flat', tint=np.array([ti * .22, ti * .22, ti * .75, ti * .75, ti * 1.25, ti * 1.25] + [np.array((.50, .31, .07) if gr else ti * 1.2) * r.uniform(.85, 1.15)] * 2), rough=.75, flag=[.01, .01, 12, 12, 26, 26, 30, 30])
                elif c == 'f':      # red spider lilies: bare stems, a whorl of curled petals and long stamens
                    for _ in range(7):
                        a, b = X + r.uniform(-.75, .75), Z + r.uniform(-.75, .75); hh = r.uniform(.34, .52); tp = np.array((a + r.normal(0, .05), hh, b + r.normal(0, .05))); g.cyl((a, 0, b), tuple(tp), .008, .007, 4, 'flat', tint=(.10, .17, .05), rough=.7, caps=False, flag=14); red = np.array((.62, .035, .03) if s.id != 'spring' else (.20, .10, .56)) * r.uniform(.8, 1.2)      # autumn brings spider lilies, spring brings irises
                        for f in range(6):
                            a0 = f / 6 * math.tau + r.rand() * .4; fd = np.array((math.cos(a0), .35, math.sin(a0))); fc = tp + fd * .035
                            for e in range(3):
                                a1 = a0 + (e - 1) * .75; o = np.array((math.cos(a1), 0, math.sin(a1))); sd = np.array((-o[2], 0, o[0])) * .009; q0, q1, q2, q3 = fc, fc + o * .05 + (0, .035, 0), fc + o * .10 + (0, .03, 0), fc + o * .105 + (0, -.02, 0); n = np.array((0, 1, 0)) * .8 + o * .4
                                g.add([q0 - sd * .5, q0 + sd * .5, q1 - sd, q1 + sd, q2 - sd * .9, q2 + sd * .9, q3], [n] * 7, np.zeros((7, 2)), [0, 1, 2, 1, 3, 2, 2, 3, 4, 3, 5, 4, 4, 5, 6], 'flat', tint=np.array([red * .7, red * .7, red, red, red * 1.25, red * 1.25, red * 1.4]), rough=.55, flag=20)
                            st = fc + fd * (.17, .30, .17); sd = np.array((-fd[2], 0, fd[0])) * .0022; g.add([fc - sd, fc + sd, st - sd, st + sd], [(0, 1, 0)] * 4, np.zeros((4, 2)), [0, 1, 2, 1, 3, 2], 'flat', tint=red * 1.3, rough=.6, flag=22)
                elif c == 'Q':      # cave mouth under a boulder lintel
                    w = T; z0 = Z - T / 2; g.quad((X - 1.1, -.2, z0 + .1), (X + 1.1, -.2, z0 + .1), (X + 1.1, 3.0, z0 + .1), (X - 1.1, 3.0, z0 + .1), 'flat', tint=(.004, .005, .006), rough=1.); g.quad((X - 1.0, .02, z0 + .95), (X + 1.0, .02, z0 + .95), (X + 1.0, .025, z0 + .05), (X - 1.0, .025, z0 + .05), 'flat', tint=(.006, .007, .008), rough=1.)
                    g.box((X, 2.55, z0 + .55), (2.6, .5, 1.2), 'rock', .12, tint=(.55, .58, .56)); [g.stone((X + dx, yy, z0 + zz), rr, (.80, .85, .80), n=12, m=7) for dx, yy, zz, rr in ((-1.42, .55, .85, 1.02), (-1.45, 1.75, .55, 1.05), (.05, 2.95, .55, 1.25), (-1.0, 2.9, .3, 1.0), (1.35, 1.7, .55, .98), (1.38, .45, .9, .92), (1.2, 2.9, .2, 1.1))]
                elif c == 'r' and s.id == 'town': g.stone((X, .25, Z), .6)
                g.pop()
        # torii
        for y in range(H_):
            I = [x for x in range(W_) if s.t[y, x] == 'I']; (len(I) == 2) and g.torii((I[0] + .5) * T, (I[1] + .5) * T, (y + .5) * T)
    def lanterns_town(s):
        g = s.g; t = s.t
        for y in (7, 12, 19):    # posts with paper lanterns along the avenue
            for x in (18.6, 23.4): X, Z = x * T, (y + .4) * T; g.box((X, 1.25, Z), (.10, 2.5, .10), 'cedar'); g.beam((X, 2.4, Z), (X + (.5 if x < 20 else -.5), 2.4, Z), .06, .06); g.lantern(X + (.42 if x < 20 else -.42), 2.02, Z, .17, .52, lit=222); g.stone((X, .02, Z), .18)
        s.market()
    def stall(s, X, Z, aw, goods):
        """four poles, a table, and whatever keeps the sun off: 'reed' screens or a dyed cloth (sign cell)"""
        g, r = s.g, s.r; w = 2.6; [g.cyl((X + a * w / 2, 0, Z + b * .7), (X + a * w / 2 + r.normal(0, .02), 2.1 + (.35 if b < 0 else 0), Z + b * .7), .042, n=7, lay='bamboo') for a in (-1, 1) for b in (-1, 1)]; [g.cyl((X - w / 2 - .15, y, Z + z), (X + w / 2 + .15, y, Z + z), .03, n=6, lay='bamboo') for y, z in ((2.42, -.7), (2.08, .7))]
        for sd in (1, -1):
            S_ = lambda u, v: np.stack([X + (u - .5) * (w + .5), 2.48 - .42 * v - (.10 if aw != 'reed' else .03) * np.sin(np.pi * v) - .05 * np.sin(np.pi * u) + sd * .006, Z - .85 + 1.9 * v], -1)
            if aw == 'reed': g.grid(S_, 10, 6, 'reed', flip=sd < 0, tint=np.array((1.05, .98, .78)) * r.uniform(.8, 1.1), uv=lambda u, v: (v * 1.6, u * 2.2), rough=.95)
            else: cx, cy = aw % 4 * .25, aw // 4 * .25; g.grid(S_, 8, 6, 'sign', flip=sd < 0, tint=np.array((.74, .60, .50)), uv=lambda u, v: (cx + .004 + .242 * u, cy + .004 + .242 * v), rough=.95, flag=lambda u, v: 26 * np.sin(np.pi * v))
        g.box((X, .72, Z + .1), (w - .2, .06, 1.0), 'cedar', tint=(1.3, 1.2, 1.1), grain=0); [g.box((X + a * (w / 2 - .2), .36, Z + .1), (.08, .7, .9), 'cedar') for a in (-1, 1)]
        if goods == 'food':
            for i in range(5): g.basket(X - w / 2 + .45 + i * .43, Z + .1 + .12 * (i % 2), .17, .13, .75, fill=[(.75, .30, .08), (.5, .10, .06), (.36, .46, .12), (.85, .8, .62), (.45, .28, .16)][i])
            for i in range(7): x = X - 1.0 + i * .33; g.cyl((x, .80, Z + .52), (x + r.normal(0, .03), .81, Z + .28), .032, .018, 8, 'flat', tint=(.86, .84, .76), rough=.6); [g.beam((x, .81, Z + .27), (x + r.normal(0, .06), .85, Z + .10), .03, .006, 'flat', tint=(.18, .30, .08), rough=.8) for _ in range(3)]      # radishes
        elif goods == 'cloth':
            for i in range(9): c = [(.07, .10, .22), (.36, .06, .05), (.60, .54, .40), (.16, .22, .14), (.24, .12, .26), (.46, .30, .10)][i % 6]; g.cyl((X - 1.0 + (i % 5) * .46, .80 + .115 * (i // 5), Z + .42), (X - 1.0 + (i % 5) * .46, .80 + .115 * (i // 5), Z - .28), .058, n=9, lay='linen', tint=np.array(c) * 1.6)
            for i in range(3): c = [(.10, .14, .30), (.42, .09, .07), (.62, .56, .42)][i]; g.grid(lambda u, v, i=i: np.stack([X - .85 + i * .62 + u * .5, 2.02 - 1.0 * v, Z + .66 + .03 * np.sin(u * 9 + i) * v], -1), 6, 6, 'linen', flip=True, tint=np.array(c) * 1.5, flag=lambda u, v: 40 * v)
        else:
            for i in range(8): x = X - 1.0 + (i % 4) * .62 + r.normal(0, .04); g.push(x, .765, Z - .05 + .34 * (i // 4), r.uniform(-.2, .2)); [g.grid(lambda u, v, m=m: np.stack([m * .055 + (u - .5) * .09 * (1 - .3 * (2 * v - 1) ** 4), .012 + 0 * u, (.5 - v) * .24], -1), 3, 5, 'thatch', tint=(1.05, .9, .6)) for m in (-1, 1)]; g.pop()      # straw sandals
            for i in range(4): x = X - 1.05 + i * .7; g.lathe([(.30, 0), (.29, .02), (.16, .11), (.03, .20), (0, .205)], (x, 1.62 + .03 * (i % 2), Z + .70), 14, 'reed', tint=(1.1, 1.0, .72)); g.cyl((x, 1.82, Z + .70), (x, 2.08, Z + .70), .006, n=4, lay='thatch')
    def cart(s, X, Z, ry, load=5):
        """a two-wheeled handcart, shafts down on a trestle"""
        g, r = s.g, s.r; wd = np.array((.85, .72, .60)); g.push(X, 0, Z, ry); [g.box((0, .66, -.42 + k * .17), (1.7, .035, .155), 'boards', .005, tint=wd * r.uniform(.8, 1.1), grain=0) for k in range(6)]
        for m in (-1, 1): g.beam((-1.0, .61, m * .46), (2.0, .52, m * .40), .075, .075, tint=wd); g.box((0, .78, m * .52), (1.7, .20, .035), 'boards', tint=wd * .9, grain=0); g.beam((1.85, 0, m * .38), (1.85, .55, m * .38), .05, .05, tint=wd)
        for m in (-.62, .62):
            R = .47; n = 18
            for k in range(n): a0, a1 = k / n * math.tau, (k + 1.06) / n * math.tau; g.beam((R * math.cos(a0), .47 + R * math.sin(a0), m), (R * math.cos(a1), .47 + R * math.sin(a1), m), .07, .065, tint=wd * .8)
            for k in range(8): a0 = k / 8 * math.tau + .2; g.beam((.06 * math.cos(a0), .47 + .06 * math.sin(a0), m), ((R - .02) * math.cos(a0), .47 + (R - .02) * math.sin(a0), m), .038, .038, tint=wd * .9)
            g.cyl((0, .47, m - .09), (0, .47, m + .09), .085, n=10, lay='cedar', tint=wd * .7)
        for k in range(load): g.push(-.42 + .84 * (k % 2) if k < 4 else 0, .68 + (.40 if k > 3 else 0), (-.24 if k < 2 else .24) if k < 4 else 0, 0); s.bale(); g.pop()
        g.pop()
    def bamboofence(s, x0, x1, z, h=1.15):
        """takegaki: split bamboo tied to three rails with black cord"""
        g, r = s.g, s.r; n = int((x1 - x0) / .085)
        for i in range(n): x = x0 + (i + .5) * (x1 - x0) / n; g.cyl((x + r.normal(0, .006), 0, z), (x + r.normal(0, .010), h + r.normal(0, .035), z), .024, .021, 6, 'bamboo', tint=np.array((.92, .86, .66)) * r.uniform(.72, 1.1))
        for y in (.25, .65, h - .14): [g.cyl((x0 - .05, y, z + m * .035), (x1 + .05, y, z + m * .035), .020, n=6, lay='bamboo', tint=(.85, .78, .58)) for m in (-1, 1)]; [g.box((x0 + .2 + k * .5, y, z), (.03, .06, .13), 'flat', .004, tint=(.03, .03, .03), rough=.9) for k in range(int((x1 - x0) / .5))]
        for x in (x0, x1): g.cyl((x, 0, z), (x, h + .12, z), .06, n=8, lay='cedar', tint=(.7, .62, .55))
    def market(s):
        g, r = s.g, s.r
        for X, Z, aw, goods in ((11.0, 12.15, 'reed', 'food'), (15.0, 12.15, 14, 'cloth'), (27.0, 19.25, 'reed', 'straw')): s.stall(X * T, Z * T, aw, goods)
        # the potter's mat
        X, Z = 17.0 * T, 10.5 * T; g.grid(lambda u, v: np.stack([X + (u - .5) * 2.7, .022 + .012 * np.sin(u * 19) * np.sin(v * 7), Z + (.5 - v) * 1.25], -1), 12, 6, 'reed', tint=(.95, .86, .62), uv=lambda u, v: (u * 2.4, v * 1.2))
        for i in range(15): c = [(.42, .24, .15), (.26, .20, .17), (.20, .25, .23), (.50, .38, .24), (.12, .10, .10)][r.randint(5)]; k = i % 5; h = [.42, .20, .30, .14, .24][k] * r.uniform(.85, 1.15); g.pot(X - 1.12 + .56 * (i % 5) + r.normal(0, .03), Z - .38 + .38 * (i // 5), h, h * [.48, .62, .5, .85, .55][k], c, y=.03)
        s.cart(11.9 * T, 8.55 * T, .12)
        # rice bales, stacked three, two, one, by the roadside
        for row, n in enumerate((3, 2, 1)):
            for k in range(n): g.push(24.5 * T - .38, .43 * row, 5.45 * T + (k - (n - 1) / 2) * .49, 0); s.bale(); g.pop()
        # rice sheaves hung to dry beside the field
        X = 24.55 * T; z0, z1 = 20.9 * T, 23.0 * T
        for z in (z0, (z0 + z1) / 2, z1): [g.beam((X + m * .42, 0, z), (X - m * .05, 1.62, z), .055, .055, 'bamboo', tint=(.9, .85, .65)) for m in (-1, 1)]
        g.cyl((X, 1.50, z0 - .2), (X, 1.50, z1 + .2), .035, n=7, lay='bamboo')
        for k in range(int((z1 - z0) / .17)):
            z = z0 + .08 + k * .17
            for m in (-1, 1): g.lathe([(.035, 0), (.055, -.10), (.085, -.45), (.11, -.72), (.02, -.80)][::-1], (X + m * .06, 1.55, z), 7, 'thatch', wob=.03, tint=np.array((1.10, .92, .52)) * r.uniform(.8, 1.12))
        s.bamboofence(9.05 * T, 10.95 * T, 15.5 * T)
        # persimmons and radishes drying under the eaves
        for xa, xb, z, kind in ((4.2, 8.0, 17 * T + .34, 0), (27.0, 30.6, 17 * T + .34, 1), (6.0, 8.8, 11 * T + .30, 1)):
            y = 2.05; g.cyl((xa * T, y, z), (xb * T, y, z), .022, n=6, lay='bamboo'); X = xa * T + .2
            while X < xb * T - .1:
                if kind == 0: g.cyl((X, y, z), (X, y - .85, z), .004, n=3, lay='thatch', caps=False); [g.stone((X + r.normal(0, .01), y - .14 - .14 * k, z), .045, np.array((.80, .26, .05)) * r.uniform(.7, 1.1), 'flat', .85, 7, 5) for k in range(5)]
                else: L = r.uniform(.42, .58); g.cyl((X, y - .06, z), (X + r.normal(0, .02), y - .06 - L, z), .036, .014, 7, 'flat', tint=np.array((.84, .80, .68)) * r.uniform(.85, 1.05), rough=.7); [g.beam((X, y - .05, z), (X + r.normal(0, .05), y + .10, z + .02), .03, .006, 'flat', tint=(.30, .32, .12), rough=.9) for _ in range(2)]
                X += .20 if kind == 0 else .15
        # the smith's woodpile: a chopping block, what is still to split and what has been
        X, Z = 12.88, 20.52; g.lathe([(.27, 0), (.24, .12), (.235, .40), (.225, .42)], (X, 0, Z), 14, 'cedar', wob=.05, tint=(.62, .50, .38)); g.lathe([(.225, .42), (0, .425)], (X, 0, Z), 14, 'flat', tint=(.50, .36, .20), rough=.9)
        for k in range(26):
            a, q = r.rand() * 6.28, .42 + .75 * r.rand(); x, z, t = X + math.cos(a) * q * 1.1, Z + math.sin(a) * q * .62 + .1, r.rand() * 3.14
            if x < 12.57 and abs(z - 20.5) < .4: continue
            L = r.uniform(.17, .21); y = .05 + (.09 if q < .6 and k % 3 == 0 else 0); g.beam((x - math.cos(t) * L, y, z - math.sin(t) * L), (x + math.cos(t) * L, y + r.normal(0, .015), z + math.sin(t) * L), .085, .075, 'cedar', tint=np.array((1.15, .92, .62)) * r.uniform(.8, 1.12), ch=.02)
        # straw and sweepings where people work and carts stand
        for cx, cz, n in ((11.0, 13.1, 26), (15.0, 13.1, 20), (12.5, 9.5, 40), (24.6, 6.4, 40), (24.2, 19.6, 34), (5.4, 11.7, 22), (14.4, 5.6, 22), (17, 11.4, 14)):
            for _ in range(n): a = r.uniform(0, 3.14); L = r.uniform(.10, .26); x, z = cx * T + r.normal(0, .75), cz * T + r.normal(0, .38); dx, dz = math.cos(a) * L, math.sin(a) * L; w = .0055; g.quad((x - dz / L * w, .014, z + dx / L * w), (x + dx - dz / L * w, .016, z + dz + dx / L * w), (x + dx + dz / L * w, .016, z + dz - dx / L * w), (x + dz / L * w, .014, z - dx / L * w), 'flat', tint=np.array((.50, .39, .20)) * r.uniform(.55, 1.1), rough=.95)
    # ------------------------------------------------------------ furniture (y = floor height)
    def andon(s, X, Z, y, h=.78, lit=236, R=6.2, k=3.4):
        g = s.g; a = .15; g.box((X, y + .03, Z), (.40, .06, .40), 'flat', .012, tint=(.05, .025, .02), rough=.3); [g.box((X + i * a, y + h / 2 + .03, Z + j * a), (.026, h, .026), 'flat', .004, tint=(.05, .025, .02), rough=.3) for i in (-1, 1) for j in (-1, 1)]; [g.box((X, y + q, Z), (.33, .024, .33), 'flat', .004, tint=(.05, .025, .02), rough=.3) for q in (.20, h + .04)]
        for i, (dx, dz) in enumerate(((0, a), (a, 0), (0, -a), (-a, 0))): ux, uz = (a, 0) if dx == 0 else (0, a); sg = 1 if i in (0, 3) else -1; g.quad((X + dx - sg * ux, y + .21, Z + dz - sg * uz), (X + dx + sg * ux, y + .21, Z + dz + sg * uz), (X + dx + sg * ux, y + h + .03, Z + dz + sg * uz), (X + dx - sg * ux, y + h + .03, Z + dz - sg * uz), 'flat', tint=(1.25, 1.02, .70), rough=.9, flag=lit)
        s.lamp(X, y + .75, Z + .12, R, (1, .58, .24), k)
    def irori(s, X, Z, y, w=1.15, mats=True):
        """sunken hearth: wooden rim, grey ash, a few live coals, an iron kettle on its trivet"""
        g, r = s.g, s.r; h = w / 2; [g.box((X + a * h, y + .012, Z + b * h), (w + .14 if b else .14, .05, .14 if b else w + .14), 'cedar', .01, tint=(.55, .42, .36), grain=0 if b else 2) for a, b in ((0, 1), (0, -1), (1, 0), (-1, 0))]
        g.grid(lambda u, v: np.stack([X + (u - .5) * w, y + .012 + .035 * np.sin(u * 9 + v * 3) * np.sin(v * 11) * np.sin(np.pi * u) * np.sin(np.pi * v), Z + (.5 - v) * w], -1), 10, 10, 'flat', tint=(.20, .19, .185), rough=1.)
        for k in range(16): a = r.rand() * 6.28; q = .20 * r.rand() ** .5; hot = r.rand() < .6; c = (X + math.cos(a) * q, y + .03, Z + math.sin(a) * q); g.lathe([(.034, 0), (.028, .022), (0, .034)], c, 5, 'flat', wob=.3, tint=(1.2, .20, .02), rough=1, flag=205 + r.randint(14)) if hot else g.stone(c, .045, (.03, .028, .028), 'rock', .6, 6, 4)
        for k in range(3): a = k * 2.09; g.cyl((X + math.cos(a) * .25, y + .02, Z + math.sin(a) * .25), (X + math.cos(a) * .16, y + .22, Z + math.sin(a) * .16), .012, n=5, lay='flat', tint=(.03, .03, .032), rough=.5, metal=.7)
        g.lathe([(0, .0), (.13, .01), (.185, .08), (.18, .16), (.12, .20), (.08, .205), (.075, .225), (.02, .235), (.02, .26), (0, .265)], (X, y + .21, Z), 16, 'flat', tint=(.028, .028, .030), rough=.5, metal=.7); s.lamp(X, y + .55, Z + .15, 5.6, (1, .42, .13), 2.6)
        if mats:
            for a, b, rot in ((0, 1.18, 0), (0, -1.18, 0), (1.18, 0, 1), (-1.18, 0, 1)):
                w_, d_ = (1.5, .82) if not rot else (.82, 1.5); X1, Z1 = X + a + r.normal(0, .04), Z + b + r.normal(0, .04); g.quad((X1 - w_ / 2, y + .014, Z1 + d_ / 2), (X1 + w_ / 2, y + .014, Z1 + d_ / 2), (X1 + w_ / 2, y + .014, Z1 - d_ / 2), (X1 - w_ / 2, y + .014, Z1 - d_ / 2), 'tatami', uv=(0, 0, 1, 1) if not rot else None, tint=np.array((.72, .66, .46)) * r.uniform(.85, 1.1), rough=1)
    def byobu(s, X, Z, y, n=6, w=.60, h=1.55, u0=0., gold=True):
        g = s.g
        for i in range(n):
            a = (.30 if i % 2 else -.30); x0, x1 = X + i * w * .955, X + (i + 1) * w * .955; z0, z1 = Z + (.10 if i % 2 else -.08), Z + (-.08 if i % 2 else .10); P = lambda t, q, o=0.: (x0 + (x1 - x0) * t, y + q, z0 + (z1 - z0) * t + o)
            u = (u0 + i / 6) % 1; g.quad(P(.03, .10, .012), P(.97, .10, .012), P(.97, h - .04, .012), P(.03, h - .04, .012), 'sign', uv=(u + .004, .51, u + 1 / 6 - .004, .74), rough=.36, metal=.45, tint=(1, 1, 1) if gold else (.75, .72, .68)); g.quad(P(.99, .06, -.012), P(.01, .06, -.012), P(.01, h, -.012), P(.99, h, -.012), 'linen', tint=(.16, .05, .05))
            [g.beam(P(t, .02), P(t, h), .032, .032, 'flat', ch=.004, tint=(.04, .02, .02), rough=.25) for t in (0, 1)]; [g.beam(P(0, q), P(1, q), .032, .032, 'flat', ch=.004, tint=(.04, .02, .02), rough=.25) for q in (.06, h)]
    def katana(s, X, Z, y, tint=(.06, .02, .02), dz=0., L=.98):
        g = s.g; n = 6; q = lambda t: (X - L / 2 + L * t, y + .045 * (1 - (2 * t - 1) ** 2), Z + dz); [g.beam(q(i / n), q((i + 1) / n), .022, .036, 'flat', ch=.005, tint=tint if i < 4 else (.10, .09, .08), rough=.25 if i < 4 else .9) for i in range(n)]; g.cyl(tuple(np.add(q(4 / n), (-.008, 0, 0))), tuple(np.add(q(4 / n), (.008, 0, 0))), .042, n=10, lay='flat', tint=(.10, .08, .05), rough=.4, metal=.8)
    def katanakake(s, X, Z, y):
        g = s.g; lq = dict(tint=(.05, .02, .02), rough=.25); g.box((X, y + .05, Z), (.86, .08, .30), 'flat', .012, **lq); [g.box((X + m * .30, y + .34, Z), (.045, .56, .10), 'flat', .008, **lq) for m in (-1, 1)]; [g.box((X + m * .30, y + q, Z + .07), (.05, .05, .10), 'flat', .008, **lq) for m in (-1, 1) for q in (.30, .52)]; s.katana(X + .04, Z + .10, y + .35, (.34, .03, .03)); s.katana(X - .02, Z + .10, y + .57)
    def armour(s, X, Z, y, col=(.30, .03, .03), gold=(.75, .50, .16)):
        """o-yoroi on its box: chest, skirt plates, shoulder guards, mask and horned helmet"""
        g = s.g; bk = dict(lay='flat', rough=.32); g.box((X, y + .20, Z), (.56, .40, .46), 'flat', .015, tint=(.05, .03, .03), rough=.3); [g.box((X + m * .24, y + .20, Z + .232), (.05, .41, .012), 'flat', .003, tint=gold, rough=.35, metal=.8) for m in (-1, 1)]
        for i in range(5): g.lathe([(.225 - .012 * i, .0), (.232 - .012 * i, .055), (.205 - .012 * i, .065)], (X, y + .66 + i * .075, Z), 16, sq=.0, tint=col if i % 2 else (.05, .03, .035), **bk)
        g.lathe([(.18, 0), (.15, .10), (.07, .14), (.06, .20)], (X, y + 1.03, Z), 14, tint=(.05, .03, .035), **bk)
        for a in np.linspace(0, math.tau, 8)[:-1]:
            for q in range(3): rr = .25 + q * .045; g.box((X + math.sin(a) * rr, y + .62 - q * .095, Z + math.cos(a) * rr * .9), (.19 + q * .02, .10, .02), 'flat', .004, ry=a, tint=col if q % 2 == 0 else (.05, .03, .035), rough=.35)
        for m in (-1, 1): [g.box((X + m * (.31 + .015 * q), y + 1.05 - q * .075, Z), (.03, .085, .30), 'flat', .006, R=None, tint=col if q % 2 else (.05, .03, .035), rough=.35) for q in range(5)]; [g.cyl((X + m * .25, y + .98 - .2 * q, Z + .03), (X + m * (.27 + .02 * q), y + .78 - .2 * q, Z + .06 + .05 * q), .05, .04, 8, 'linen', tint=(.05, .05, .07)) for q in range(2)]
        g.lathe([(.085, 0), (.10, .06), (.10, .13), (.06, .17)], (X, y + 1.20, Z + .01), 12, tint=(.10, .02, .02), **bk); g.lathe([(.20, -.03), (.215, -.01), (.155, .035), (.15, .09), (.105, .17), (.03, .205), (0, .21)], (X, y + 1.35, Z), 18, tint=(.05, .035, .04), lay='flat', rough=.28, metal=.3); [g.lathe([(.155 + .035 * q, 0), (.18 + .035 * q, -.045)], (X, y + 1.36 - q * .04, Z - .02), 14, tint=col, **bk) for q in range(3)]
        for m in (-1, 1): pts = [(X + m * .03, y + 1.43, Z + .16), (X + m * .13, y + 1.50, Z + .17), (X + m * .19, y + 1.63, Z + .15), (X + m * .17, y + 1.78, Z + .11)]; [g.beam(pts[i], pts[i + 1], .045 - .010 * i, .012, 'flat', ch=.003, tint=gold, rough=.3, metal=.9) for i in range(3)]
        g.cyl((X, y + 1.44, Z + .165), (X, y + 1.44, Z + .18), .045, n=12, lay='flat', tint=gold, rough=.3, metal=.9)
    def spears(s, X, Z, y, n=5):
        g, r = s.g, s.r; [g.box((X + m * .62, y + .55, Z), (.07, 1.1, .07), 'cedar') for m in (-1, 1)]; [g.box((X, y + q, Z + .03), (1.36, .07, .06), 'cedar', grain=0) for q in (.35, 1.0)]
        for i in range(n): x = X - .5 + i / (n - 1) + r.normal(0, .015); a = (x, y, Z + .16); b = (x + r.normal(0, .03), y + 2.2, Z - .02); g.cyl(a, b, .017, .015, 6, 'cedar', tint=(.35, .10, .07) if i % 2 else (.7, .6, .5)); g.lathe([(.018, 0), (.030, .05), (.022, .20), (0, .30)], b, 6, 'flat', sq=.0, tint=(.62, .63, .66), rough=.25, metal=.95)
    def tansu(s, X, Z, y, w=1.1, h=.86):
        g = s.g; g.box((X, y + h / 2, Z), (w, h, .46), 'cedar', .015, tint=(.62, .36, .26), grain=0); fe = dict(lay='flat', tint=(.05, .045, .045), rough=.45, metal=.7)
        for i in range(3):
            for m in (-1, 1): cx, cy = X + m * w * .245, y + h * (.18 + .31 * i); g.box((cx, cy, Z + .235), (w * .46, h * .28, .02), 'cedar', .006, tint=(.86, .52, .38), grain=0); g.box((cx, cy, Z + .25), (.12, .03, .015), ch=.003, **fe); [g.box((cx + q * w * .215, cy, Z + .247), (.03, h * .28, .008), ch=.002, **fe) for q in (-1, 1)]
    def zabuton(s, X, Z, y, tint=None):
        """enza: a round seat of coiled rice straw"""
        g = s.g; k = s.r.uniform(.85, 1.1); g.lathe([(.27, 0), (.285, .015), (.27, .035), (.20, .042), (.10, .040), (0, .038)], (X, y + .002, Z), 22, 'thatch', tint=np.array((1.0, .84, .52)) * k); [g.lathe([(q - .006, .041), (q, .046), (q + .006, .041)], (X, y + .002, Z), 22, 'thatch', tint=np.array((.66, .52, .30)) * k) for q in (.07, .13, .19, .245)]
    def vase(s, X, Z, y, kind=0):
        g, r = s.g, s.r; g.lathe([(.07, 0), (.13, .08), (.15, .20), (.10, .32), (.05, .38), (.065, .42), (.04, .42)], (X, y, Z), 16, 'flat', tint=[(.10, .16, .20), (.62, .60, .52), (.22, .06, .04)][kind % 3], rough=.22)
        for i in range(5): b = (X + r.normal(0, .17), y + r.uniform(.75, 1.15), Z + r.normal(0, .10)); m = (X + (b[0] - X) * .3, y + .62, Z + (b[2] - Z) * .3); g.beam((X, y + .38, Z), m, .012, None, 'flat', ch=.002, tint=(.10, .07, .04), rough=.9); g.beam(m, b, .009, None, 'flat', ch=.002, tint=(.10, .07, .04), rough=.9); [g.stone(tuple(np.array(m) + (np.array(b) - m) * q + r.normal(0, .035, 3)), r.uniform(.022, .038), (1.0, .55, .62) if kind % 2 == 0 else (.9, .22, .08), 'flat', .7, 6, 4) for q in r.uniform(.2, 1.05, 7)]
    def scrolltable(s, X, Z, y):
        g = s.g; g.box((X, y + .30, Z), (.95, .045, .42), 'flat', .012, tint=(.06, .03, .025), rough=.25); [g.box((X + m * .40, y + .14, Z), (.05, .28, .34), 'flat', .008, tint=(.06, .03, .025), rough=.25) for m in (-1, 1)]; g.quad((X - .30, y + .328, Z + .14), (X + .22, y + .328, Z + .14), (X + .22, y + .328, Z - .12), (X - .30, y + .328, Z - .12), 'flat', tint=(.82, .74, .56), rough=.95); [g.cyl((X + q, y + .345, Z + .15), (X + q, y + .345, Z - .13), .022, n=8, lay='flat', tint=(.75, .66, .48)) for q in (-.31, .23)]; g.box((X + .36, y + .345, Z), (.10, .03, .15), 'flat', .006, tint=(.02, .02, .02), rough=.35); g.cyl((X + .34, y + .37, Z + .08), (X + .40, y + .37, Z - .10), .009, n=6, lay='bamboo'); [g.quad((X - .26 + k * .10, y + .331, Z + .11), (X - .235 + k * .10, y + .331, Z + .11), (X - .235 + k * .10, y + .331, Z - .06 - .03 * (k % 2)), (X - .26 + k * .10, y + .331, Z - .06 - .03 * (k % 2)), 'flat', tint=(.05, .045, .04), rough=.9) for k in range(4)]
    def mats(s, x0, y0, x1, y1):
        """tatami area in tiles; mats of 0.8 x 1.6 m in a staggered layout with dark cloth borders"""
        g, r = s.g, s.r; T_ = T
        for y in range(y0, y1):
            for x in range(x0, x1):
                yb = s.b.lvl(y) + .034; X, Z = x * T_, y * T_; hor = (x + y) % 2 == 0
                for k in (0, 1):
                    a, b, c, d = (X, X + T_, Z + k * T_ / 2, Z + (k + 1) * T_ / 2) if hor else (X + k * T_ / 2, X + (k + 1) * T_ / 2, Z, Z + T_); t = np.array((1.0, .98, .82)) * r.uniform(.86, 1.10); c0, d0, a0, b0 = c + .004, d - .004, a + .004, b - .004
                    if hor: g.quad((a0, yb, d0), (b0, yb, d0), (b0, yb, c0), (a0, yb, c0), 'tatami', uv=(0, 0, 1, .5), tint=t); [g.quad((a0, yb + .003, q + .022), (b0, yb + .003, q + .022), (b0, yb + .003, q - .022), (a0, yb + .003, q - .022), 'linen', tint=(.05, .08, .06)) for q in (c0 + .024, d0 - .024)]
                    else: g.quad((b0, yb, d0), (b0, yb, c0), (a0, yb, c0), (a0, yb, d0), 'tatami', uv=(0, 0, 1, .5), tint=t); [g.quad((q - .022, yb + .003, d0), (q + .022, yb + .003, d0), (q + .022, yb + .003, c0), (q - .022, yb + .003, c0), 'linen', tint=(.05, .08, .06)) for q in (a0 + .024, b0 - .024)]
    def paving(s, x0, x1, y0, y1, seed=3):
        """dressed granite slabs laid in courses; coordinates in metres"""
        g = s.g; r = np.random.RandomState(seed); z = y0
        while z < y1 - .1:
            d = r.uniform(.42, .66); d = min(d, y1 - z); x = x0 + r.uniform(-.25, .1)
            while x < x1 - .1: w = r.uniform(.5, 1.15); w = min(w, x1 + r.uniform(-.1, .25) - x); (w > .2) and g.box((x + w / 2, .0 + r.uniform(0, .014), z + d / 2), (w - .025, .09, d - .025), 'rock', .018, ry=r.normal(0, .006), tint=np.array((.90, .91, .92)) * r.uniform(.78, 1.14), skip='y-'); x += w
            z += d
    def stalagmite(s, X, Z, h, R, y=0., n=9):
        g, r = s.g, s.r; ph = r.uniform(0, 6, 3); lx, lz = r.normal(0, .06, 2)
        def F(u, v): a = u * math.tau; q = R * ((1 - v) ** 1.35 * .92 + .075) * (1 + .14 * np.sin(3 * a + ph[0]) + .10 * np.sin(v * 17 + ph[1]) * (1 - v) + .08 * np.sin(5 * a + v * 9 + ph[2])); q = np.where(v > .985, .001, q); return np.stack([X + np.cos(a) * q + lx * v * h, y - .15 + (h + .15) * v, Z + np.sin(a) * q + lz * v * h], -1)
        g.grid(F, n, 9, 'rock', flip=True, tint=(.92, .95, .97), rough=.62)
    def furnish(s):
        g, r, t = s.g, s.r, s.t; id_ = s.id; H_, W_ = t.shape; lv = s.b.lvl; F = lambda x, y: s.at(x, y) == 'F'
        if id_ == 'castle':
            # great hall (y 2-9)
            y = lv(5) + .02; s.mats(8, 5, 13, 9); s.mats(17, 5, 22, 9)
            for x in (12.35, 17.65): [s.andon(x * T, (q + .5) * T, lv(q) + .02, k=2.6) for q in (4, 7)]
            s.byobu(8.35 * T, 2.42 * T, y, 6, .60, 1.5, 0.); s.byobu(18.0 * T, 2.42 * T, y, 6, .60, 1.5, .5); s.armour(12.75 * T, 2.42 * T, y); s.armour(17.25 * T, 2.42 * T, y, (.05, .09, .22))
            for x in (9.5, 10.6, 11.7, 18.3, 19.4, 20.5): [s.zabuton(x * T, q * T, lv(q) + .036) for q in (6.0, 7.6)]
            s.katanakake(8.55 * T, 9.2 * T, y); s.vase(21.55 * T, 9.2 * T, y, 0)
            # antechamber
            for q in (11.6, 13.4): [s.andon(x * T, q * T, lv(12) + .02, k=2.4, R=5) for x in (12.35, 17.65)]
            # lower audience hall (16-21)
            y = lv(18) + .02; s.mats(6, 17, 12, 21); s.mats(18, 17, 23, 21)
            for x in (13.3, 16.7): [s.andon(x * T, q * T, y, k=2.8) for q in (17.4, 20.6)]
            s.byobu(7.0 * T, 16.4 * T, y, 6, .60, 1.5, .33); s.armour(9.6 * T, 16.42 * T, y, (.20, .16, .05)); s.armour(20.6 * T, 16.42 * T, y); s.tansu(11.6 * T, 16.42 * T, y); s.vase(12.5 * T, 16.4 * T, y, 0); s.katanakake(19.2 * T, 16.42 * T, y); s.scrolltable(8.6 * T, 19.2 * T, y + .015); s.zabuton(8.6 * T, 19.75 * T, y + .016); s.scrolltable(20.6 * T, 19.2 * T, y + .015); s.zabuton(20.6 * T, 19.75 * T, y + .016, (.05, .07, .16)); s.andon(7.6 * T, 19.1 * T, y, .7, k=1.6, R=4)
            # entrance hall (25-32)
            y = lv(28) + .02
            for x in (13.25, 16.75): [s.andon(x * T, q * T, y, k=2.8) for q in (25.5, 28.5, 31.6)]
            s.mats(9, 27, 13, 29); s.mats(17, 27, 21, 29); s.spears(6.6 * T, 25.35 * T, y); s.spears(22.8 * T, 25.35 * T, y); s.armour(9.0 * T, 25.4 * T, y); s.armour(20.9 * T, 25.4 * T, y, (.06, .10, .07)); s.tansu(11.2 * T, 25.4 * T, y); s.vase(18.6 * T, 25.4 * T, y, 1); s.byobu(9.3 * T, 30.4 * T, y, 4, .6, 1.4, .1); s.byobu(18.4 * T, 30.4 * T, y, 4, .6, 1.4, .6)
        if id_ == 'fortress':
            y = .02; s.mats(7, 8, 11, 11); s.mats(23, 8, 27, 11)
            for x in (15.3, 18.7): [s.andon(x * T, q * T, y, k=2.8) for q in (3.4, 7.6, 11.6)]
            s.spears(3 * T, 1.36 * T, y); s.spears(5 * T, 1.36 * T, y); s.spears(29 * T, 1.36 * T, y); s.armour(8.2 * T, 1.42 * T, y, (.08, .10, .14)); s.armour(25.8 * T, 1.42 * T, y, (.08, .10, .14)); s.tansu(11 * T, 1.4 * T, y); s.katanakake(13 * T, 1.42 * T, y); s.katanakake(21 * T, 1.42 * T, y); s.tansu(23 * T, 1.4 * T, y); s.spears(27.2 * T, 1.36 * T, y)
            for x, z in ((9.6, 3.9), (24.4, 3.9)): s.irori(x * T, z * T, y)
            for x in (7.0, 12.0, 22.0, 27.0): g.cloth(x * T - .5, x * T + .5, 2.95, .85, 1.10 * T, 6, sway=10)
            for x, q in ((1.45, 1.6), (1.45, 2.2), (30.55, 1.6)): g.barrel(x * T, q * T, .32, .7, y, straw=True)
            for x, z, n in ((1.5, 9.6, 3), (30.4, 9.4, 3)):      # rice bales stacked against the walls
                for k in range(n): g.barrel(x * T, (z + k * .42) * T, .30, .62, y, straw=True)
            s.tansu(1.55 * T, 7.4 * T, y); s.scrolltable(12.6 * T, 12.4 * T, y + .015); s.zabuton(12.6 * T, 12.9 * T, y + .016, (.10, .12, .16)); s.scrolltable(21.4 * T, 12.4 * T, y + .015); s.zabuton(21.4 * T, 12.9 * T, y + .016, (.10, .12, .16)); s.andon(11.7 * T, 12.5 * T, y, .7, k=1.8, R=4.5); s.andon(22.4 * T, 12.5 * T, y, .7, k=1.8, R=4.5)
            for x in (2.0, 3.0): g.barrel(x * T, 13.6 * T, .32, .7, y, straw=True)
            g.barrel(31.6 * T, 13.6 * T, .32, .7, y, straw=True); s.scrolltable(8.9 * T, 8.6 * T, y + .015); s.zabuton(8.9 * T, 9.0 * T, y + .016); s.andon(7.3 * T, 8.35 * T, y, .7, k=2.); s.andon(26.7 * T, 8.35 * T, y, .7, k=2.)
            s.paving(15.6 * T, 18.4 * T, 15 * T, 22 * T); s.paving(6.0 * T, 15.5 * T, 20.1 * T, 21.0 * T, 5); s.paving(18.5 * T, 28.0 * T, 20.1 * T, 21.0 * T, 6); s.paving(15.7 * T, 18.3 * T, 23 * T, 27.4 * T, 9)
            for X, Z in ((8.6, 15.4), (20.6, 15.4), (9.8, 15.4)): s.spears(X * T, Z * T, 0.)
            for X, Z in ((12.4, 15.45), (24.3, 15.45)): g.firewood(X * T, Z * T, 1.4, .7)
        if id_ == 'cave':
            w = [(x, y) for y in range(H_) for x in range(W_) if t[y, x] in ',C_U' ]; ok = lambda x, y: 0 <= y < H_ and 0 <= x < W_ and t[y, x] != 'm'
            for x, y in w:
                if t[y, x] != ',': continue
                for dx, dy in ((-1, 0), (1, 0), (0, -1)):
                    if not ok(x + dx, y + dy) and r.rand() < .55:
                        for k in range(r.randint(1, 4)): X, Z = (x + .5 + dx * r.uniform(.42, .75) + (0 if dx else r.uniform(-.45, .45))) * T, (y + .5 + dy * r.uniform(.42, .75) + (0 if dy else r.uniform(-.45, .45))) * T; s.stalagmite(X, Z, r.uniform(.35, 1.5) * (1 if k == 0 else .5), r.uniform(.14, .30), s.b.hat(X, Z))
            # luminous moss and mushrooms (hikarigoke), offering candles at the inner gate
            for x, y, c in ((5.0, 13.2, 0), (17.6, 17.8, 0), (7.0, 5.2, 1), (17.4, 4.6, 0), (23.0, 17.6, 1), (11.0, 18.3, 1), (4.6, 17.0, 1)):
                X0, Z0 = x * T, y * T; col = (.10, 1.0, .72) if c == 0 else (.30, .80, 1.0)
                for k in range(9): X, Z = X0 + r.normal(0, .42), Z0 + r.normal(0, .30); hh = r.uniform(.06, .24); q = r.uniform(.04, .10); yy = s.b.hat(X, Z); g.cyl((X, yy - .02, Z), (X + r.normal(0, .02), yy + hh, Z), .012, .010, 6, 'flat', tint=(.55, .62, .55), rough=.8); g.lathe([(.0, -.012), (q, -.01), (q * .92, .02), (q * .5, .05), (0, .058)], (X, yy + hh, Z), 10, 'flat', tint=col, rough=.6, flag=212 + r.randint(14))
                s.light.append([round(X0, 2), round(s.b.hat(X0, Z0) + .5, 2), round(Z0, 2), 4.6, *[round(q * 1.5, 3) for q in col], 0])
            for x in (9.7, 10.2, 14.7, 15.2):
                X, Z = x * T, 4.12 * T; yy = s.b.hat(X, Z)
                for k in range(4): a, b = X + r.normal(0, .10), Z + r.normal(0, .07); hh = r.uniform(.06, .20); g.cyl((a, yy, b), (a, yy + hh, b), .026, .024, 8, 'flat', tint=(.85, .78, .62), rough=.7); g.lathe([(.008, 0), (.014, .02), (0, .06)], (a, yy + hh, b), 6, 'flat', tint=(1.6, 1.0, .4), flag=250)
                s.lamp(X, yy + .45, Z + .1, 4.4, (1, .55, .2), 2.0)
    def waterfall(s): pass
    def run(s):
        g, r = s.g, s.r; id_ = s.id; t = s.t; H_, W_ = t.shape
        if id_.startswith('r_'): import rooms; rooms.build(s); return g
        rg = regions(t, 'RHD', 0, 0); s.reg = rg
        for i, (x0, y0, x1, y1) in enumerate(rg):
            yH = y1 - 1; door = [x for x in range(x0, x1) if t[yH, x] == 'D']; door = door[0] if door else None
            if id_ == 'grove': k = 'shrine'
            elif id_ in ('village', 'spring', 'otogi'): k = 'hut'
            elif id_ == 'fortress': k = 'barrack'
            else: k = TOWN.get((x0, y0), 'house')
            fl, H, zf = s.house(x0, y0, x1, yH, k, door); (k != 'shrine') and s.life(x0, x1, zf, door, k)
        for x0, y0, x1, y1 in regions(t, 'x', 0, 0): s.ruin(x0, y0, x1, y1)
        if id_ in ('fortress', 'castle'): s.walls_interior(); s.floor(); s.stairs()
        s.walls_outer() if id_ in ('fortress', 'town') else None
        for x0, y0, x1, y1 in regions(t, 'G', 0, 0): s.gate(x0, x1, y0, 1, inner=id_ == 'fortress' and y0 == 0)
        s.bridge(); s.small()
        if id_ == 'town': s.lanterns_town()
        if id_ == 'village': s.wreck()
        if id_ == 'grove':
            r = np.random.RandomState(12)      # stepping stones wander over the moss: gate, stele, shrine, and out to each lantern
            def steps(P, sz=.36):
                P = np.array(P, float) * T; q = np.linspace(0, 1, 60); C = np.stack([(1 - a) ** 2 * P[0] + 2 * a * (1 - a) * P[1] + a * a * P[2] for a in q]); L = np.r_[0, np.cumsum(np.hypot(*np.diff(C, axis=0).T))]; a, k = .15, 0
                while a < L[-1]:
                    x, z = [np.interp(a, L, C[:, i]) for i in (0, 1)]; i = min(58, int(np.searchsorted(L, a))); d = C[i + 1] - C[i]; d /= np.hypot(*d) + 1e-6; o = (.10 if k % 2 else -.10) + r.normal(0, .04); x += -d[1] * o; z += d[0] * o; R = sz * r.uniform(.78, 1.22)
                    g.rock((x, s.b.hat(x, z) + .005, z), (R * r.uniform(.95, 1.25), .075, R * r.uniform(.72, .95)), 2, None, np.array((.80, .86, .80)) * r.uniform(.72, 1.12), 'rock', cuts=9); a += R + r.uniform(.36, .50); k += 1
            steps([(13.5, 14.9), (12.7, 13.4), (13.45, 12.1)], .40); steps([(13.3, 9.2), (14.2, 8.0), (13.4, 6.5)], .38); steps([(12.6, 20.4), (14.0, 18.0), (13.5, 15.6)], .40)
            for x, y, cx, cy in ((9.9, 8.9, 11.0, 10.3), (9.9, 12.2, 10.6, 10.6), (17.1, 8.9, 16.0, 10.3), (17.1, 12.2, 16.5, 10.6)): steps([(x, y), (cx, cy), (12.15 if x < 13 else 14.85, 10.4 if y < 10 else 11.0)], .29)
        if id_ == 'fortress':
            for x in (14.2, 19.9): X, Z = x * T, 23.6 * T; g.cyl((X, 0, Z), (X + .05, 3.3, Z - .04), .035, .026, 7, 'bamboo'); g.cyl((X - .02, 3.12, Z), (X + .74, 3.14, Z), .018, n=5, lay='bamboo'); g.cloth(X + .06, X + .70, 3.1, 1.3, Z, 6, sway=120, wave=.05)
        if id_ == 'otogi':      # a straw rope with folded paper hangs across the road into Koka: not a wall, only a question
            xa, xb, Z = 15.55 * T, 18.45 * T, 2.05 * T
            for X in (xa, xb): g.cyl((X, -.1, Z), (X + .02, 2.35, Z), .062, .05, 9, 'cedar', tint=(.95, .85, .74)); [g.stone((X + math.cos(a) * .22, .04, Z + math.sin(a) * .2), .10, (1, 1, .97)) for a in (.4, 1.9, 3.3, 4.9)]
            f = lambda t: np.array((xa + (xb - xa) * t, 2.15 - .52 * (1 - (2 * t - 1) ** 2), Z + .02)); [g.beam(tuple(f(k / 22)), tuple(f((k + 1) / 22)), .075 + .03 * math.sin(math.pi * k / 21), None, 'thatch', roll=k * .7, tint=(1.12, .98, .62), ch=.012) for k in range(22)]
            for u_ in (.18, .39, .61, .82):
                q = f(u_); [g.quad((q[0] - .06 + .045 * (k % 2), q[1] - .12 - .13 * k - .13, q[2] + .03 + .002 * k), (q[0] + .06 + .045 * (k % 2), q[1] - .12 - .13 * k - .13, q[2] + .03 + .002 * k), (q[0] + .06 + .045 * (k % 2), q[1] - .12 - .13 * k, q[2] + .03 + .002 * k), (q[0] - .06 + .045 * (k % 2), q[1] - .12 - .13 * k, q[2] + .03 + .002 * k), 'linen', tint=(1.5, 1.46, 1.34), rough=1., flag=[30 + 18 * k, 30 + 18 * k, 12 + 18 * k, 12 + 18 * k]) for k in range(3)]; [g.beam((q[0] + d_, q[1] - .02, q[2]), (q[0] + d_ * 2.4, q[1] - .34, q[2] + .02), .012, None, 'thatch', tint=(1.1, .96, .6), ch=.002) for d_ in (-.10, -.07, .13)]
        if id_ == 'castle':     # banners and candle glow in the great halls
            for y, xs in ((16, (6, 9, 20, 23)), (2, (8.5, 11, 18, 20.5))): [(g.cloth(x * T - .45, x * T + .45, s.b.lvl(y) + 2.9, s.b.lvl(y) + .9, y * T + .10, 6, sway=14)) for x in xs]
        s.furnish()
        for x, y in np.argwhere(t.T == 'o'): X, Z = x * T, (y + .5) * T; g.fence(X, X + T, Z)
        # soften the cut: finish
        return g
TOWN = {(3, 2): 'inn', (12, 2): 'shop', (26, 2): 'shop', (3, 8): 'smith', (26, 8): 'shop', (3, 15): 'house', (11, 15): 'shop', (26, 15): 'house', (33, 15): 'hut', (3, 24): 'shrine'}
NOREN = {(3, 2): 1, (12, 2): 5, (26, 2): 2, (3, 8): 4, (26, 8): 0, (11, 15): 3}      # inn, provisions, teahouse, smith, magistrate, medicine
def dress(b):
    s = Dress(b); g = s.run()
    if not g.V: b.static = None; return None
    V, F = g.data(); import trimesh; from trimesh.ray.ray_pyembree import RayMeshIntersector
    st = 4; hg = b.hgt[::st, ::st]; ny, nx = hg.shape; M = 8; C = .2; gx, gz = np.meshgrid((np.arange(nx) * st + .5) * C - M * T, (np.arange(ny) * st + .5) * C - M * T); P = np.stack([gx, hg - .03, gz], -1).reshape(-1, 3); q = np.arange(nx * ny).reshape(ny, nx); a, c, d, e = q[:-1, :-1].ravel(), q[:-1, 1:].ravel(), q[1:, :-1].ravel(), q[1:, 1:].ravel(); GF = np.r_[np.c_[a, d, c], np.c_[c, d, e]]
    isx = RayMeshIntersector(trimesh.Trimesh(np.r_[V[:, :3], P], np.r_[F, GF + len(V)], process=False)); em = V[:, 15] >= 200; ao = bake_ao(V, isx, 40); V[:, 11] = np.where(em, 1, np.clip(.16 + .98 * ao, 0, 1))
    def static(pk):
        cen = V[F].mean(1)[:, [0, 2]]; key = np.floor(cen / 14.4).astype(int); u, inv = np.unique(key, axis=0, return_inverse=True); inv = inv.reshape(-1); pk.meta['static'] = []
        for k in range(len(u)): f = F[inv == k]; ids, fi = np.unique(f, return_inverse=True); v = V[ids]; pk.mesh(f's{k}', v[:, :3], fi.reshape(-1, 3), v[:, 3:6], v[:, 6:8], v[:, 8:12], M=np.round(v[:, 12:16])); pk.meta['static'].append(f's{k}')
        g2 = getattr(s, 'g2', None)
        if g2 is not None and g2.V: U, UF = g2.data(); U[:, 11] = np.where(U[:, 15] >= 200, 1, .72); pk.mesh('hi', U[:, :3], UF, U[:, 3:6], U[:, 6:8], U[:, 8:12], M=np.round(U[:, 12:16])); pk.meta['hi'] = 1; print('hi', len(UF))
        for nm in ('sh', 'lit'):      # rooms: a roof that only the sun can see, and the daylight behind the bars that the sun cannot
            q = getattr(s, nm, None)
            if q is not None and q.V: U, UF = q.data(); pk.mesh(nm, U[:, :3], UF, U[:, 3:6], U[:, 6:8], U[:, 8:12], M=np.round(U[:, 12:16])); pk.meta[nm] = 1
        print('static', len(V), 'verts', len(F), 'tris', len(u), 'chunks', len(b.lights), 'lights')
    b.static = static; return V[:, :3], F

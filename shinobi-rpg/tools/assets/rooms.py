"""Rooms one can walk into: the inn, the shop, the teahouse, the forge, the magistrate's hall, a barred home, an empty apothecary, a mask carver's
workshop and the storehouse of Kagenuma. The south wall and the roof are only there for the light (sh) and for low story shots (g2)."""
import numpy as np, math
from build3 import B3, nz
T = 1.6; FL = .40; WARM = (1.0, .55, .22); LAC = dict(lay='flat', tint=(.055, .024, .020), rough=.28); IRON = dict(lay='flat', tint=(.030, .030, .032), rough=.5, metal=.7); DAY = 199
WOOD = dict(inn=(1.0, .80, .66), shop=(1.0, .84, .70), tea=(.92, .74, .60), smith=(.52, .44, .40), mag=(1.10, .92, .78), home=(.80, .68, .58), drug=(.86, .72, .60), mask=(1.0, .82, .66), store=(.78, .66, .56))
CLAY = dict(inn=(.80, .60, .38), shop=(.74, .58, .40), tea=(.52, .50, .36), smith=(.40, .34, .29), mag=(1.02, .98, .88), home=(.66, .51, .35), drug=(.60, .55, .45), mask=(.78, .66, .48), store=(.62, .50, .37))
class Room:
    def __init__(s, d):
        s.d = d; s.g = d.g; s.r = d.r; s.id = d.id[2:]; s.W, s.H = len(d.rows[0]), len(d.rows); s.rows = d.rows; s.g2 = d.g2 = B3(77); s.sh = d.sh = B3(78); s.x0, s.x1, s.z0, s.z1 = T - .10, (s.W - 1) * T + .10, T - .10, (s.H - 1) * T + .10; s.wd = np.array(WOOD[s.id]); s.top = FL + 2.78
        s.door = [x for x in range(s.W) if s.rows[-1][x] != 'c']; s.dx0, s.dx1 = s.door[0] * T, (s.door[-1] + 1) * T
    def lamp(s, *a, **k): s.d.lamp(*a, **k)
    # ------------------------------------------------------------ the shell
    def wall(s, side, wins=(), boards=.95, clay=None):
        """one wall as seen from inside. wins: (from, to, sill, head, kind) in metres along the wall, heights over the raised floor"""
        g, r = s.g, s.r; cl = np.array(CLAY[s.id]) if clay is None else np.array(clay); wd = s.wd; base = 0.; H = s.top
        a0, a1 = (s.x0, s.x1) if side in 'NS' else (s.z0, s.z1); L = a1 - a0
        def P(a, y, o=0.): return {'N': (a, y, s.z0 + o), 'W': (s.x0 + o, y, a), 'E': (s.x1 - o, y, a)}[side]
        flip = side == 'W'      # quads run left to right as seen from inside
        def Q(a, b, y0, y1, lay, o=0., **k):
            if b - a < .02 or y1 - y0 < .02: return
            q = (P(b, y0, o), P(a, y0, o), P(a, y1, o), P(b, y1, o)) if flip else (P(a, y0, o), P(b, y0, o), P(b, y1, o), P(a, y1, o)); g.quad(*q, lay, sub=k.pop('sub', .6), **k)
        def B(a, b, y0, y1, th, lay='cedar', o=0., **k): c = P((a + b) / 2, (y0 + y1) / 2, o); sz = (b - a, y1 - y0, th) if side == 'N' else (th, y1 - y0, b - a); g.box(c, sz, lay, k.pop('ch', .008), **k)
        cuts = sorted(wins); edges = [a0]
        for w in cuts: edges += [a0 + w[0], a0 + w[1]]
        edges.append(a1)
        for i in range(0, len(edges), 2): Q(edges[i], edges[i + 1], FL + boards, H, 'plaster', tint=cl); Q(edges[i], edges[i + 1], base, FL + boards, 'boards', tint=wd * 1.35)
        for f, t_, y0, y1, kind in cuts:
            a, b = a0 + f, a0 + t_; sill, head = FL + y0, FL + y1
            Q(a, b, base, min(sill, FL + boards), 'boards', tint=wd * 1.35); Q(a, b, FL + boards, sill, 'plaster', tint=cl); Q(a, b, head, H, 'plaster', tint=cl)
            for y in (sill, head): B(a - .06, b + .06, y - .045, y + .045, .20, tint=wd * .8, grain=0 if side == 'N' else 2)
            for x in (a, b): B(x - .045, x + .045, sill, head, .20, tint=wd * .8, grain=1)
            m_ = P((a + b) / 2, sill + (head - sill) * .8, 1.5); s.d.light.append([round(m_[0], 2), round(m_[1], 2), round(m_[2], 2), 8.6, *[round(q * (b - a) ** .5 * (1.25 if kind == 'shoji' else .75), 3) for q in (1.0, 1.0, 1.0)], 0, 1])      # what the paper lets through
            if kind == 'shoji':
                n = max(2, int(round((b - a) / .30))); Q(a, b, sill, head, 'flat', -.02, tint=(1.0, .97, .88), rough=.95, flag=DAY); [B(a + (b - a) * k / n - .011, a + (b - a) * k / n + .011, sill, head, .026, o=.0, tint=wd * 1.05, grain=1, ch=.003) for k in range(1, n)]; [B(a, b, sill + (head - sill) * k / 4 - .011, sill + (head - sill) * k / 4 + .011, .026, o=.0, tint=wd * 1.05, ch=.003) for k in range(1, 4)]; B((a + b) / 2 - .035, (a + b) / 2 + .035, sill, head, .05, tint=wd * .85, grain=1, ch=.004)
            else:      # open bars: the day itself stands behind them and falls through on the floor
                n = int((b - a) / .115); [B(a + (k + .5) * (b - a) / n - .020, a + (k + .5) * (b - a) / n + .020, sill, head, .05, o=0., tint=wd * .72, grain=1, ch=.004) for k in range(n)]; s.sky.append((side, a, b, sill, head))
        # the frame: posts at every bay, rails, the wall plate
        n = int(round(L / T)); [B(a0 + L * i / n - .085, a0 + L * i / n + .085, 0, H, .17, o=.03, tint=wd * r.uniform(.82, .98), grain=1) for i in range(n + 1) if not any(a0 + w[0] + .1 < a0 + L * i / n < a0 + w[1] - .1 for w in cuts)]
        for y, h in ((FL + .05, .10), (FL + 1.98, .11), (H - .10, .20)):
            segs = [(a0, a1)]
            for w in cuts:
                if w[2] < y - FL < w[3]: segs = [z for u, v in segs for z in ((u, a0 + w[0]), (a0 + w[1], v)) if z[1] - z[0] > .05]
            [B(u, v, y - h / 2, y + h / 2, .13, o=.03, tint=wd * .84, grain=0 if side == 'N' else 2) for u, v in segs]
        c = P((a0 + a1) / 2, H + .01, -.12); g.box(c, (L + .5, .14, .36) if side == 'N' else (.36, .14, L + .5), 'cedar', .015, tint=wd * .42, grain=0 if side == 'N' else 2)
    def shell(s, N=(), W=(), E=(), S=(), boards=.95, ceil=True):
        g, g2, sh, r = s.g, s.g2, s.sh, s.r; s.sky = []; s.wall('N', N, boards); s.wall('W', W, boards); s.wall('E', E, boards); wd = s.wd; H = s.top; x0, x1, z0, z1 = s.x0, s.x1, s.z0, s.z1
        for side, a, b, y0, y1 in s.sky:      # what is seen through the bars
            q = {'N': ((a, y0, z0 - .30), (b, y0, z0 - .30), (b, y1 + .2, z0 - .30), (a, y1 + .2, z0 - .30)), 'W': ((x0 - .30, y0, b), (x0 - .30, y0, a), (x0 - .30, y1 + .2, a), (x0 - .30, y1 + .2, b)), 'E': ((x1 + .30, y0, a), (x1 + .30, y0, b), (x1 + .30, y1 + .2, b), (x1 + .30, y1 + .2, a))}[side]; s.lit.quad(*q, 'flat', tint=(1.15, 1.2, 1.25), rough=1., flag=DAY)
        # the front: a sill and the feet of the posts, cut off below the knee
        for a, b in ((x0, s.dx0), (s.dx1, x1)):
            g.box(((a + b) / 2, .20, z1), (b - a, .40, .16), 'boards', .01, tint=wd * .62, grain=0); g.box(((a + b) / 2, .42, z1), (b - a + .04, .07, .22), 'cedar', .01, tint=wd * .44, grain=0)
        n = int(round((x1 - x0) / T))
        for i in range(n + 1): x = x0 + (x1 - x0) * i / n; (s.dx0 + .1 < x < s.dx1 - .1) or g.box((x, .27, z1), (.19, .54, .21), 'cedar', .012, tint=wd * .48, grain=1)
        [g.box((x, .30, z1), (.20, .60, .24), 'cedar', .012, tint=wd * .44, grain=1) for x in (s.dx0, s.dx1)]; g.box(((s.dx0 + s.dx1) / 2, .03, z1 + .02), (s.dx1 - s.dx0, .10, .30), 'cedar', .012, tint=wd * .66, grain=0)
        # the light: roof, front wall with its openings
        sh.quad((x0 - .6, H + .1, z1 + .6), (x1 + .6, H + .1, z1 + .6), (x1 + .6, H + .1, z0 - .6), (x0 - .6, H + .1, z0 - .6), 'flat', sub=4)
        [sh.box(c, z_, 'flat', 0) for c, z_ in (((x0 - .22, .1, (z0 + z1) / 2), (.36, 1.1, z1 - z0 + .4)), ((x1 + .22, .1, (z0 + z1) / 2), (.36, 1.1, z1 - z0 + .4)), (((x0 + x1) / 2, .1, z0 - .22), (x1 - x0 + .4, 1.1, .36)))]; [sh.box((a, H / 2, b), (.5, H, .5), 'flat', 0) for a in (x0 - .2, x1 + .2) for b in (z0 - .2, z1 + .1)]
        op = sorted([(s.dx0 - x0, s.dx1 - x0, -FL, 1.92, 'door')] + list(S)); e = [x0]
        for w in op: e += [x0 + w[0], x0 + w[1]]
        e.append(x1); face = lambda a, b, y0, y1: (b - a > .02 and y1 - y0 > .02) and (sh.quad((a, y0, z1), (b, y0, z1), (b, y1, z1), (a, y1, z1), 'flat', sub=4), g2.quad((b, y0, z1 - .10), (a, y0, z1 - .10), (a, y1, z1 - .10), (b, y1, z1 - .10), 'plaster' if y0 > FL + .5 else 'boards', sub=.6, tint=np.array(CLAY[s.id]) if y0 > FL + .5 else wd * 1.35))
        for i in range(0, len(e), 2): face(e[i], e[i + 1], .4, FL + boards); face(e[i], e[i + 1], FL + boards, H)
        for f, t_, y0, y1, kind in op:
            a, b = x0 + f, x0 + t_; face(a, b, FL + y1, H)
            if kind == 'door':
                g2.quad((b, .1, z1 + .25), (a, .1, z1 + .25), (a, FL + y1, z1 + .25), (b, FL + y1, z1 + .25), 'flat', tint=(1.1, 1.15, 1.2), rough=1., flag=DAY); g2.box(((a + b) / 2 - (b - a) * .24, .1 + (FL + y1) / 2, z1 - .02), ((b - a) * .50, FL + y1 - .1, .05), 'cedar', tint=wd * 1.2, grain=1); sh.quad((a, 0, z1), ((a * .54 + b * .46), 0, z1), ((a * .54 + b * .46), FL + y1, z1), (a, FL + y1, z1), 'flat', sub=4)
            else:
                face(a, b, .4, FL + y0); m = int((b - a) / .125); g2.quad((b, FL + y0, z1 + .1), (a, FL + y0, z1 + .1), (a, FL + y1, z1 + .1), (b, FL + y1, z1 + .1), 'flat', tint=(1.1, 1.15, 1.2), rough=1., flag=DAY)
                for k in range(m): x = a + (k + .5) * (b - a) / m; sh.box((x, FL + (y0 + y1) / 2, z1), (.050, y1 - y0, .05), 'flat', 0); g2.box((x, FL + (y0 + y1) / 2, z1 - .06), (.045, y1 - y0, .05), 'cedar', .004, tint=wd * .72, grain=1)
        # ceiling and beams for the low shots
        g2.quad((x0, H, z0), (x1, H, z0), (x1, H, z1), (x0, H, z1), 'boards', sub=1.6, tint=wd * .62)
        for i in range(n + 1): x = x0 + (x1 - x0) * i / n; g2.box((x, H - .10, (z0 + z1) / 2), (.16, .22, z1 - z0), 'cedar', tint=wd * .55, grain=2)
        g2.box(((x0 + x1) / 2, H - .24, z0 + (z1 - z0) * .45), (x1 - x0, .30, .26), 'cedar', .03, tint=wd * .48, grain=0)
        # beyond the walls there is nothing to see
        for a, b, c, d in ((-14, x0 - .1, -14, 40), (x1 + .1, s.W * T + 14, -14, 40), (x0 - .1, x1 + .1, -14, z0 - .30), (x0 - .1, x1 + .1, z1 + .12, 40)): g.quad((a, .03, d), (b, .03, d), (b, .03, c), (a, .03, c), 'flat', sub=8, tint=(.0, .0, .0), rough=1.)
        s.floors()
    def floors(s):
        g, r = s.g, s.r; t = s.rows; R = lambda x, y: 0 <= y < s.H and 0 <= x < s.W and t[y][x] in 'FNZ'
        for y in range(s.H):      # boards run the length of the room, their ends fall where the carpenter's timber ran out
            x = 0
            while x < s.W:
                if not (R(x, y) and t[y][x] == 'F'): x += 1; continue
                e = x
                while e < s.W and R(e, y) and t[y][e] == 'F': e += 1
                for k in range(5):
                    a, end = x * T, e * T; b = a + r.uniform(.9, 3.6)
                    while a < end - .01:
                        b = end if end - b < .7 else b; g.box(((a + b) / 2, FL - .03, y * T + (k + .5) * T / 5), (b - a - .004, .06, T / 5 - .005), 'cedar', .004, tint=s.wd * r.uniform(1.0, 1.35), grain=0, rough=.85, skip='y-'); a = b; b = a + r.uniform(2.2, 4.0)
                x = e
        for y in range(s.H):
            for x in range(s.W):
                if not R(x, y): continue
                c = t[y][x]; tat = c == 'N' or (c == 'Z' and any(0 <= x + a < s.W and 0 <= y + b < s.H and t[y + b][x + a] == 'N' for a, b in ((-1, 0), (1, 0), (0, 1), (0, -1)))); X, Z = x * T, y * T
                if tat:
                    hor = (x + y) % 2 == 0; yb = FL + .022
                    for k in (0, 1):
                        a, b, c0, d0 = (X, X + T, Z + k * T / 2, Z + (k + 1) * T / 2) if hor else (X + k * T / 2, X + (k + 1) * T / 2, Z, Z + T); tn = np.array((1.0, .96, .74)) * r.uniform(.84, 1.06) * (.86 if s.id in ('home', 'tea') else 1)
                        if hor: g.quad((a, yb, d0), (b, yb, d0), (b, yb, c0), (a, yb, c0), 'tatami', uv=(0, 0, 1, .5), tint=tn); [g.quad((a, yb + .003, q + .013), (b, yb + .003, q + .013), (b, yb + .003, q - .013), (a, yb + .003, q - .013), 'linen', tint=(.13, .15, .10)) for q in (c0 + .014, d0 - .014)]
                        else: g.quad((b, yb, d0), (b, yb, c0), (a, yb, c0), (a, yb, d0), 'tatami', uv=(0, 0, 1, .5), tint=tn); [g.quad((q - .013, yb + .003, d0), (q + .013, yb + .003, d0), (q + .013, yb + .003, c0), (q - .013, yb + .003, c0), 'linen', tint=(.13, .15, .10)) for q in (a + .014, b - .014)]
                # the edge of the raised floor: a polished board to sit on, dark below
                if not R(x, y + 1) and y + 1 < s.H - 1: g.box((X + T / 2, FL - .035, Z + T - .06), (T + .01, .15, .18), 'cedar', .02, tint=s.wd * .95, grain=0, rough=.35); g.quad((X, .0, Z + T - .13), (X + T, .0, Z + T - .13), (X + T, FL - .1, Z + T - .13), (X, FL - .1, Z + T - .13), 'boards', tint=s.wd * .55)
                for dx in (-1, 1):
                    if not R(x + dx, y) and 0 < x + dx < s.W - 1: xx = X + (T if dx > 0 else 0); g.box((xx - dx * .06, FL - .035, Z + T / 2), (.18, .15, T + .01), 'cedar', .02, tint=s.wd * .95, grain=2, rough=.35); q = [(xx - dx * .13, 0, Z + T), (xx - dx * .13, 0, Z), (xx - dx * .13, FL - .1, Z), (xx - dx * .13, FL - .1, Z + T)]; g.quad(*(q if dx > 0 else [q[1], q[0], q[3], q[2]]), 'boards', tint=s.wd * .55)
    # ------------------------------------------------------------ things
    def step(s, X, Z, n=3): s.g.rock((X, .06, Z), (.62, .16, .26), 2, None, (.95, .96, .94), 'rock', cuts=9, ry=.05); [s.zori(X - .34 + .30 * k + s.r.normal(0, .03), Z + .52 + s.r.normal(0, .04), s.r.normal(3.14, .25)) for k in range(n)]
    def zori(s, X, Z, ry=0):
        s.g.push(X, .015, Z, ry); [s.g.grid(lambda u, v, m=m: np.stack([m * .058 + np.cos(u * math.tau) * .042 * v, .016 + .004 * np.sin(v * 3), np.sin(u * math.tau) * .120 * v], -1), 12, 3, 'thatch', tint=(1.05, .9, .56)) for m in (-1, 1)]; [s.g.beam((m * .058 + q * .036, .020, .02), (m * .058, .034, -.075), .010, .012, 'linen', tint=(.10, .05, .05), ch=.002) for m in (-1, 1) for q in (-1, 1)]; s.g.pop()
    def goods(s, X, y, Z, k=None):
        """one thing that stands on a shelf"""
        g, r = s.g, s.r; k = r.randint(8) if k is None else k; c = [(.42, .26, .18), (.24, .28, .26), (.12, .10, .10), (.50, .40, .26), (.16, .22, .30)][r.randint(5)]; h = r.uniform(.16, .27)
        if k in (0, 1): g.lathe([(.05, 0), (.085, h * .3), (.09, h * .6), (.05, h * .88), (.055, h), (0, h - .01)], (X, y, Z), 12, 'flat', tint=c, rough=.35)
        elif k == 2: [g.box((X, y + .035 + .062 * i, Z), (.26 - .01 * i, .058, .20), 'linen', .02, tint=[(.10, .14, .28), (.55, .10, .08), (.80, .74, .60), (.22, .28, .16), (.40, .32, .22)][(i * 2 + r.randint(2)) % 5]) for i in range(3)]
        elif k == 3: g.box((X, y + .09, Z), (.24, .18, .19), 'cedar', .008, tint=(1.05, .84, .62)); g.box((X, y + .185, Z), (.26, .022, .21), 'cedar', .006, tint=(.85, .66, .48))
        elif k == 4: [g.cyl((X + q, y + .035 + (.06 if q == 0 else 0), Z + .11), (X + q, y + .035 + (.06 if q == 0 else 0), Z - .11), .033, n=8, lay='flat', tint=(.80, .72, .54)) for q in (-.04, .04, 0)]
        elif k == 5: g.lathe([(.075, 0), (.12, .03), (.125, .10), (.11, .10), (.10, .04), (0, .03)], (X, y, Z), 14, 'flat', tint=c, rough=.3); [g.stone((X + r.normal(0, .045), y + .10, Z + r.normal(0, .045)), .035, (.75, .30, .08), 'flat', .8, 6, 4) for _ in range(6)]
        elif k == 6: g.lathe([(.045, 0), (.075, .04), (.08, .10), (.045, .14), (.03, .19), (.045, .24), (.05, .245), (0, .25)], (X, y, Z), 12, 'flat', tint=(.55, .34, .12), rough=.45); g.beam((X - .04, y + .145, Z), (X + .04, y + .145, Z), .10, .012, 'linen', tint=(.5, .06, .05), ch=.002)
        else: g.lathe([(.10, 0), (.105, .16), (.10, .17), (.095, .17), (.09, .03), (0, .03)], (X, y, Z), 14, 'cedar', tint=(1.3, 1.1, .85)); [g.lathe([(.103, q - .008), (.110, q), (.103, q + .008)], (X, y, Z), 14, 'bamboo', tint=(.8, .75, .45)) for q in (.04, .13)]
    def shelf(s, xa, xb, y, Z, rows=2, dy=.42, D=.30, side=None, kinds=None, fill=.85):
        """shelves on the north wall (or turned for the sides with g.push)"""
        g, r = s.g, s.r; n = max(2, int(round((xb - xa) / 1.1)) + 1)
        for i in range(n): x = xa + (xb - xa) * i / (n - 1); g.box((x, y + dy * rows / 2 - .05, Z), (.05, dy * rows + .02, D), 'cedar', .006, tint=s.wd * .8, grain=1)
        for j in range(rows + 1): g.box(((xa + xb) / 2, y + j * dy - .02, Z), (xb - xa + .10, .035, D + .02), 'cedar', .005, tint=s.wd * 1.05, grain=0)
        for j in range(rows):
            x = xa + .20
            while x < xb - .14: (r.rand() < fill) and s.goods(x, y + j * dy, Z + r.uniform(-.02, .04), None if kinds is None else kinds[r.randint(len(kinds))]); x += r.uniform(.27, .36)
    def hung(s, xa, xb, y, Z, kind):
        """a rope under the beam with things drying on it"""
        g, r = s.g, s.r; f = lambda t: (xa + (xb - xa) * t, y - .10 * math.sin(math.pi * t), Z); [g.cyl(f(i / 8), f((i + 1) / 8), .010, n=5, lay='thatch', caps=False, tint=(.9, .76, .48)) for i in range(8)]; n = int((xb - xa) / (.13 if kind == 'daikon' else .17))
        for i in range(n):
            x, yy, z = f((i + .5) / n)
            if kind == 'daikon': L = r.uniform(.34, .46); q = r.normal(0, .02); g.lathe([(0, -L), (.018, -L + .06), (.036, -.12), (.034, -.03), (0, .0)], (x + q, yy - .03, z), 8, 'flat', tint=np.array((.86, .80, .62)) * r.uniform(.85, 1.05), rough=.7); [g.beam((x + q, yy - .03, z), (x + q + r.normal(0, .05), yy - .16, z + r.normal(.03, .03)), .018, .006, 'flat', tint=(.14, .20, .06), rough=.9, ch=.001) for _ in range(3)]
            elif kind == 'kaki':
                g.cyl((x, yy, z), (x, yy - .62, z), .006, n=4, lay='thatch', caps=False, tint=(.8, .7, .5)); [g.lathe([(0, -.045), (.034, -.030), (.040, 0), (.028, .028), (0, .034)], (x, yy - .10 - .115 * k, z), 9, 'flat', tint=np.array((.86, .24, .035)) * r.uniform(.6, 1.05), rough=.5) for k in range(5)]
            else: g.push(x, yy - .20, z, r.normal(0, .3)); [g.box((m * .05, 0, .012 * m), (.085, .24, .018), 'thatch', .008, tint=(1.1, .92, .56), grain=1) for m in (-1, 1)]; g.pop()
    def hook(s, X, Z, y0=FL):
        """jizaikagi: the hook that comes down over a hearth, a wooden fish for the lever, an iron kettle"""
        g = s.g; g.cyl((X, y0 + 2.7, Z), (X, y0 + 1.02, Z), .030, n=8, lay='bamboo', tint=(.40, .28, .14)); g.cyl((X + .012, y0 + 1.10, Z), (X + .012, y0 + .56, Z), .010, n=6, lay='flat', tint=(.03, .03, .032), rough=.5, metal=.7); q = [(-.20, .0), (-.10, .055), (.05, .06), (.14, .02), (.21, .07)]; [g.beam((X + a[0], y0 + 1.06 + a[1], Z), (X + b[0], y0 + 1.06 + b[1], Z), .055, .11 - .02 * i, 'cedar', ch=.02, tint=(.42, .28, .19)) for i, (a, b) in enumerate(zip(q[:-1], q[1:]))]
        g.lathe([(0, 0), (.11, .008), (.165, .06), (.17, .13), (.12, .175), (.075, .18), (.07, .20), (.02, .21), (.018, .235), (0, .24)], (X, y0 + .26, Z), 18, 'flat', tint=(.028, .028, .030), rough=.5, metal=.7); g.grid(lambda u, v: np.stack([X + np.cos(u * math.pi) * .13, y0 + .40 + np.sin(u * math.pi) * .16, Z + (v - .5) * .018], -1), 12, 1, 'flat', tint=(.03, .03, .03), rough=.5)
    def hearth(s, X, Z, w=1.05, kettle=True, k=3.4, R=7.0):
        """irori: a frame level with the floor, ash combed into waves, a real fire"""
        g, r = s.g, s.r; y = FL + .004; h = w / 2; [g.box((X + a * h, y + .016, Z + b * h), (w + .16 if b else .16, .055, .16 if b else w + .16), 'cedar', .012, tint=(.34, .24, .19), grain=0 if b else 2, rough=.35) for a, b in ((0, 1), (0, -1), (1, 0), (-1, 0))]
        g.grid(lambda u, v: np.stack([X + (u - .5) * w, y + .008 + .010 * np.sin(np.hypot(u - .5, v - .5) * 70) + .03 * np.exp(-((u - .5) ** 2 + (v - .5) ** 2) * 18), Z + (.5 - v) * w], -1), 24, 24, 'flat', tint=(.155, .148, .142), rough=1.)
        for i in range(4): a = i * 1.571 + .5; g.cyl((X + math.cos(a) * .32, y + .05, Z + math.sin(a) * .32), (X + math.cos(a) * .05, y + .085, Z + math.sin(a) * .05), .036, .030, 8, 'bark', tint=(.6, .5, .42)); g.lathe([(.032, -.02), (.034, .0), (.026, .02), (0, .03)], (X + math.cos(a) * .06, y + .085, Z + math.sin(a) * .06), 7, 'flat', tint=(1.2, .24, .03), rough=.9, flag=226)
        for _ in range(14): a, q = r.rand() * 6.28, .17 * r.rand() ** .5; g.stone((X + math.cos(a) * q, y + .035, Z + math.sin(a) * q), .032, (1.0, .18, .02) if r.rand() < .6 else (.04, .035, .035), 'flat', .7, 6, 4)
        s.d.b.emit.append([round(X, 2), round(y + .07, 2), round(Z, 2), 'hearth', .42]); s.lamp(X, y + .62, Z + .10, R, (1, .46, .16), k); kettle and s.hook(X, Z, y); [g.cyl((X + .40 + .02 * q, y + .02, Z + .28 + .05 * q), (X + .34 + .03 * q, y + .34, Z + .25), .006, n=5, lay='flat', tint=(.04, .04, .04), rough=.5, metal=.7) for q in (0, 1)]
    def kamado(s, X, Z, n=2, ry=0):
        """a clay stove with two mouths"""
        g, r = s.g, s.r; g.push(X, 0, Z, ry); w = .62 * n + .16; cl = np.array((.52, .40, .27)); g.box((0, .30, 0), (w, .60, .72), 'plaster', .07, tint=cl)
        for i in range(n):
            x = (i - (n - 1) / 2) * .62; g.lathe([(.25, 0), (.27, .03), (.21, .05), (.20, .0)], (x, .59, -.02), 18, 'plaster', tint=cl * .8); g.lathe([(.18, 0), (.20, .05), (.205, .13), (.235, .14), (.235, .155), (.20, .155), (0, .15)] if i else [(.20, 0), (.21, .10), (.215, .16), (.20, .165), (.19, .10), (0, .09)], (x, .62, -.02), 18, 'flat', tint=(.030, .029, .030), rough=.55, metal=.5); g.lathe([(0, .055), (.05, .05), (.21, .012), (.212, 0), (0, 0)], (x, .775, -.02), 18, 'cedar', tint=(.80, .62, .46)) if i else None
            g.box((x, .18, .33), (.30, .24, .10), 'flat', .03, tint=(.012, .008, .006), rough=1.); g.grid(lambda u, v: np.stack([x + (u - .5) * .24, .10 + .10 * v * np.sin(np.pi * u), np.full_like(u, .384)], -1), 6, 3, 'flat', tint=(1.3, .32, .05), rough=1., flag=232 if i == 0 else 214)
        p = g.X[-1] @ np.array((-.31 if n > 1 else 0, .30, .70, 1)); s.lamp(p[0], p[1], p[2], 3.6, (1, .42, .13), 2.0); g.pop()
    def table(s, X, Z, y=FL, w=.95, h=.28, d=.42, ry=0): g = s.g; g.push(X, y, Z, ry); g.box((0, h, 0), (w, .04, d), 'cedar', .008, tint=(.44, .28, .21), rough=.35, grain=0); [g.box((m * (w / 2 - .07), h / 2, 0), (.035, h, d - .06), 'cedar', tint=(.40, .25, .19)) for m in (-1, 1)]; g.pop(); return y + h + .021
    def paper(s, X, y, Z, ry=0, w=.22, d=.30, lines=5): g = s.g; g.push(X, y, Z, ry); g.box((0, .002, 0), (w, .003, d), 'linen', .001, tint=(1.24, 1.16, .96)); [g.box((-w / 2 + .03 + k * (w - .05) / max(1, lines), .0045, -.01 * (k % 2)), (.006, .001, d * (.8 - .12 * (k % 3))), 'flat', .0003, tint=(.03, .025, .03)) for k in range(lines)]; g.pop()
    def ink(s, X, y, Z): g = s.g; g.box((X, y + .018, Z), (.12, .036, .18), 'flat', .008, tint=(.05, .05, .055), rough=.35); g.lathe([(0, 0), (.035, 0), (.035, .002), (0, .002)], (X, y + .037, Z + .02), 10, 'flat', tint=(.006, .006, .008), rough=.1); [g.cyl((X + .11 + .03 * k, y + .014, Z + .10), (X + .10 + .03 * k, y + .018, Z - .10), .006, n=6, lay='bamboo', tint=(.7, .55, .3)) for k in range(2)]
    def tea(s, X, y, Z, n=1): g = s.g; [g.lathe([(.022, 0), (.028, .010), (.042, .045), (.040, .066), (.036, .066), (.030, .02), (0, .016)], (X + .13 * k, y, Z + .05 * (k % 2)), 12, 'flat', tint=[(.10, .12, .11), (.42, .30, .20), (.30, .36, .30)][k % 3], rough=.3) for k in range(n)]
    def tray(s, X, y, Z, ry=0): g = s.g; g.push(X, y, Z, ry); g.box((0, .012, 0), (.36, .012, .28), 'flat', .004, tint=(.30, .03, .025), rough=.28); [g.box((m * .175, .026, 0), (.012, .034, .28), 'flat', .003, tint=(.06, .02, .018), rough=.28) for m in (-1, 1)]; g.lathe([(.03, 0), (.06, .02), (.066, .055), (.060, .055), (.05, .02), (0, .014)], (-.08, .018, .02), 14, 'flat', tint=(.06, .02, .018), rough=.25); g.stone((-.08, .062, .02), .045, (1.1, 1.08, 1.0), 'flat', .55, 8, 5); g.lathe([(.028, 0), (.055, .018), (.060, .045), (.055, .045), (0, .02)], (.08, .018, .05), 14, 'flat', tint=(.30, .03, .025), rough=.25); [g.cyl((.02 + .014 * k, .024, -.09), (.15 + .014 * k, .024, -.10), .004, n=5, lay='flat', tint=(.5, .1, .06)) for k in range(2)]; g.pop()
    def futon(s, X, Z, ry=0, col=(.16, .22, .40), open_=True):
        g = s.g; g.push(X, FL + .02, Z, ry)
        if open_:
            g.box((0, .055, 0), (.95, .10, 1.85), 'linen', .045, tint=(.92, .88, .78)); g.grid(lambda u, v: np.stack([(u - .5) * 1.10 * (1 + .02 * np.sin(v * 9)), .115 + .070 * np.sin(np.pi * np.clip(u, .03, .97)) ** .5 + .018 * np.sin(u * 13 + v * 5) * np.sin(v * 8), .92 - 1.35 * v], -1), 14, 14, 'linen', tint=lambda u, v: np.array(col)[None, None] * (.85 + .3 * ((np.floor(u * 7) + np.floor(v * 9)) % 2))[..., None], rough=1.); g.cyl((-.20, .15, -.72), (.20, .15, -.72), .075, n=10, lay='linen', tint=(.62, .50, .34))
        else: [g.box((s.r.normal(0, .012), .07 + .125 * k, s.r.normal(0, .012)), (.95 - .03 * k, .12, .62), 'linen', .05, tint=[(.92, .88, .78), col, (.78, .72, .58), (.42, .14, .12), (.86, .82, .70)][k % 5]) for k in range(4)]
        g.pop()
    def mushiro(s, X, Z, w=1.7, d=.9, ry=0, tint=(1.05, .90, .58)):
        """a rush mat, rolled out where people sit; tatami to the walls is for lords"""
        g, r = s.g, s.r; g.push(X, FL + .006, Z, ry); ph = r.rand(4) * 6; t = np.array(tint) * r.uniform(.82, 1.08); g.grid(lambda u, v: np.stack([(u - .5) * w, .006 + .006 * np.sin(u * 9 + ph[0]) * np.sin(v * 5 + ph[1]) + .010 * np.clip(np.abs(u - .5) * 2 - .93, 0, 1) * 14 * (np.sin(v * 7 + ph[2]) * .5 + .5), (.5 - v) * d], -1), 14, 8, 'reed', tint=t, uv=lambda u, v: (v * d * 1.9, u * w * 1.9)); [g.quad((-w / 2, .014, q + .012), (w / 2, .014, q + .012), (w / 2, .014, q - .012), (-w / 2, .014, q - .012), 'linen', tint=(.20, .19, .12)) for q in (d / 2 - .012, -d / 2 + .012)]
        for m in (-1, 1): [g.beam((m * w / 2, .008, -d / 2 + (k + .5) * d / 26), (m * (w / 2 + r.uniform(.015, .05)), .004, -d / 2 + (k + .5) * d / 26 + r.normal(0, .008)), .010, .003, 'thatch', tint=t, ch=.0005) for k in range(26)]
        g.pop()
    def scroll(s, X, y, Z, w=.52, h=1.25, art='brush'):
        """a hanging scroll: cloth mount, paper, a few strokes that know when to stop"""
        g = s.g; g.quad((X - w / 2, y - h, Z), (X + w / 2, y - h, Z), (X + w / 2, y, Z), (X - w / 2, y, Z), 'linen', tint=(.30, .30, .22), rough=1.); g.quad((X - w * .38, y - h * .86, Z + .004), (X + w * .38, y - h * .86, Z + .004), (X + w * .38, y - h * .16, Z + .004), (X - w * .38, y - h * .16, Z + .004), 'linen', tint=(1.12, 1.06, .90)); [g.cyl((X - w / 2 - .035, yy, Z + .01), (X + w / 2 + .035, yy, Z + .01), .017, n=8, lay='flat', tint=(.08, .03, .025), rough=.3) for yy in (y, y - h)]; [g.beam((X + m * w * .3, y, Z), (X, y + .20, Z - .01), .008, None, 'linen', tint=(.6, .5, .35), ch=.001) for m in (-1, 1)]
        ink = dict(lay='flat', tint=(.025, .022, .026), rough=.95, ch=.001); f = lambda a, b: (X + a * w * .36, y - h * (.16 + .70 * b), Z + .009)
        if art == 'bamboo': [g.beam(f(-.2 + .1 * k, .98 - .24 * k), f(-.12 + .1 * k, .76 - .24 * k), .024, .003, **ink) for k in range(4)]; [g.beam(f(.1 + .1 * k, .3 + .1 * k), f(.62 - .1 * k, .42 + .13 * k), .026, .002, **ink) for k in range(4)]; [g.beam(f(-.1, .2 + .16 * k), f(-.7 + .1 * k, .34 + .16 * k), .022, .002, **ink) for k in range(3)]
        elif art == 'sun': g.lathe([(0, 0), (.075, 0), (.075, .003), (0, .003)], (0, 0, 0), 20, 'flat', tint=(.001, .001, .001)) if 0 else None; g.pushm(np.array([[1, 0, 0], [0, 0, -1], [0, 1, 0.]]), f(.15, .28)); g.lathe([(.078, 0), (.078, .003), (0, .003)], (0, 0, 0), 20, 'flat', tint=(.55, .06, .035), rough=.9); g.pop(); [g.beam(f(-1, .72 + .03 * k), f(-.1 + .5 * k, .64 + .05 * k), .018 - .004 * k, .002, **ink) for k in range(3)]
        else: [g.beam(f(a, b), f(c, d), q, .003, **ink) for a, b, c, d, q in ((-.45, .10, .50, .06, .034), (.02, .02, -.06, .36, .030), (-.30, .22, .34, .20, .024), (-.5, .52, .05, .46, .034), (.05, .46, -.45, .84, .028), (.0, .56, .55, .86, .036), (.28, .44, .40, .54, .028))]
    def kasa(s, X, y, Z): s.g.pushm(np.array([[1, 0, 0], [0, .25, -.97], [0, .97, .25]]), (X, y, Z)); s.g.lathe([(.27, 0), (.28, .008), (.16, .075), (.05, .135), (0, .145)], (0, 0, 0), 20, 'thatch', tint=(1.15, .95, .58)); s.g.pop()
    def cape(s, X, y, Z): g = s.g; [g.beam((X - .24 + .04 * k, y, Z + .02), (X - .34 + .057 * k + s.r.normal(0, .02), y - .85 + s.r.uniform(-.06, .06), Z + .05 + .03 * math.sin(k)), .05, .018, 'thatch', tint=np.array((.98, .80, .46)) * s.r.uniform(.7, 1.1), ch=.004) for k in range(13)]
    def bales(s, X, Z, y=0, rows=(3, 2, 1), ry=0):
        g = s.g; g.push(X, y, Z, ry)
        for q, n in enumerate(rows): [(g.push(-.36, .43 * q, (k - (n - 1) / 2) * .49, 0), s.d.bale(), g.pop()) for k in range(n)]
        g.pop()
    def bench(s, X, Z, w=1.5, ry=0, felt=True):
        g = s.g; g.push(X, 0, Z, ry); g.box((0, .40, 0), (w, .045, .46), 'cedar', tint=(1.05, .88, .72), grain=0); [g.box((m * (w / 2 - .16), .19, 0), (.06, .38, .38), 'cedar', tint=(.9, .74, .6)) for m in (-1, 1)]; felt and g.box((0, .428, 0), (w * .74, .012, .48), 'linen', .004, tint=(.50, .035, .035)); g.pop()
    def counter(s, X, Z, w):
        """the merchant's desk: a low lattice, a ledger, a balance, a string of coins"""
        g = s.g; y = s.table(X, Z, FL, w, .34, .46); g.box((X - w * .28, y + .012, Z), (.24, .024, .32), 'linen', .006, tint=(.22, .26, .36)); s.paper(X - w * .04, y, Z + .02, .12); s.ink(X + w * .12, y, Z)
        g.cyl((X + w * .33, y, Z), (X + w * .33, y + .30, Z), .008, n=6, lay='flat', tint=(.40, .28, .10), rough=.35, metal=1); g.beam((X + w * .33 - .15, y + .29, Z), (X + w * .33 + .15, y + .30, Z), .010, None, 'flat', ch=.002, tint=(.40, .28, .10), rough=.35, metal=1); [g.lathe([(0, 0), (.045, .006), (.055, .018), (.050, .018), (0, .008)], (X + w * .33 + m * .14, y + .08, Z), 12, 'flat', tint=(.40, .28, .10), rough=.35, metal=1) for m in (-1, 1)]; [g.beam((X + w * .33 + m * .14, y + .295, Z), (X + w * .33 + m * .14 + q * .045, y + .10, Z), .003, None, 'flat', ch=.0005, tint=(.3, .25, .15)) for m in (-1, 1) for q in (-1, 1)]
        [g.cyl((X + .02 + .022 * k, y + .024, Z - .15), (X + .036 + .022 * k, y + .024, Z - .15), .022, n=10, lay='flat', tint=(.26, .17, .07), rough=.45, metal=.9) for k in range(9)]
    def drawers(s, X, Z, y, w=1.9, h=1.5, nx=8, ny=6, open_=()):
        """hyakumi-dansu, the cabinet of a hundred medicines"""
        g, r = s.g, s.r; g.box((X, y + h / 2, Z), (w, h, .40), 'cedar', .015, tint=(.40, .25, .18), grain=0); cw, ch = (w - .10) / nx, (h - .12) / ny
        for j in range(ny):
            for i in range(nx): o = .16 if (i, j) in open_ else 0; x, yy = X - w / 2 + .05 + (i + .5) * cw, y + .06 + (j + .5) * ch; g.box((x, yy, Z + .205 + o / 2), (cw - .014, ch - .014, .02 + o), 'cedar', .004, tint=np.array((.80, .52, .36)) * r.uniform(.85, 1.12), grain=0); g.box((x, yy + ch * .16, Z + .218 + o), (cw * .5, ch * .26, .003), 'linen', .0005, tint=(1.1, 1.0, .78)); g.lathe([(.012, -.006), (.018, 0), (.012, .006)], (x, yy - ch * .18, Z + .226 + o), 8, 'flat', tint=(.05, .045, .045), rough=.4, metal=.8)
    def mask(s, X, y, Z, kind, sc=1.25, tilt=.0):
        """a Noh mask on the wall. Faces of the same wood that have decided to be different people"""
        g = s.g; col = dict(onna=(.96, .86, .70), okina=(.72, .50, .30), hannya=(.78, .56, .28), oni=(.52, .10, .05), kitsune=(.94, .90, .80), blank=(1.05, .82, .56), half=(1.0, .84, .62))[kind]; G = lambda a, b, u, v, su, sv: np.exp(-((u - a) / su) ** 2 - ((v - b) / sv) ** 2)
        def F(u, v):
            a = (u - .5) * 2; b = (v - .5) * 2; w = np.sqrt(np.clip(1 - b * b * .96, 0, 1)) * (1 - .10 * np.clip(-b, 0, 1)); x = a * w * .098; yy = b * .140; q = np.abs(a)
            z = .070 * np.sqrt(np.clip(1 - .92 * a * a, 0, 1)) * np.sqrt(np.clip(1 - .90 * b * b, 0, 1)); z = z + .026 * G(0, -.02, a, b, .13, .30) - .012 * (G(.36, .16, q, b, .20, .10)) + .010 * G(.40, .34, q, b, .24, .09) + .010 * G(0, -.46, a, b, .26, .09) - .010 * G(0, -.46, a, b, .20, .022) + .007 * G(.45, -.10, q, b, .2, .2) + .008 * G(0, -.82, a, b, .28, .12)
            if kind in ('hannya', 'oni'): z = z + .016 * G(.42, .34, q, b, .22, .08) + .012 * G(0, -.46, a, b, .42, .14) - .016 * G(0, -.47, a, b, .34, .06) + .010 * G(.5, -.16, q, b, .16, .14)
            if kind == 'kitsune': z = z + .060 * G(0, -.30, a, b, .20, .34)
            return np.stack([x, yy, z], -1)
        def tn(u, v):
            a = (u - .5) * 2; b = (v - .5) * 2; q = np.abs(a); c = np.tile(np.array(col), u.shape + (1,)); e = np.clip(G(.36, .155, q, b, .15, .036) * 2.2, 0, 1); l = np.clip(G(0, -.46, a, b, .22, .055) * 2.0, 0, 1); hair = ss_(b, .74, .84) if kind in ('onna', 'half') else 0 * b; br = np.clip(G(.36, .50, q, b, .14, .060) * 1.5, 0, 1) * (kind in ('onna', 'half', 'okina'))
            red = np.array((.50, .05, .04)); dk = np.array((.015, .012, .014)); c = c * (1 - l[..., None]) + red * l[..., None]; c = c * (1 - e[..., None]) + dk * e[..., None]; c = c * (1 - .8 * br[..., None]) + dk * .8 * br[..., None]; c = c * (1 - hair[..., None]) + dk * hair[..., None]
            if kind in ('blank',): c = np.tile(np.array(col), u.shape + (1,)) * (1 - .55 * e[..., None])
            if kind == 'half': c = np.where((a > .02)[..., None], np.array((1.02, .80, .54)) * (1 - .4 * e[..., None]), c)
            if kind == 'kitsune': m = np.clip(G(.62, -.02, q, b, .07, .16) * 1.6 + G(0, .62, a, b, .10, .14) * 1.4, 0, 1)[..., None]; c = c * (1 - m) + np.array((.60, .06, .04)) * m
            return c
        g.push(X, y, Z, 0); g.pushm(np.eye(3) * sc, (0, 0, 0)); g.grid(F, 34, 40, 'flat', tint=tn, rough=.38 if kind != 'blank' else .85)
        if kind in ('hannya', 'oni'):
            for m in (-1, 1): q = [(m * .045, .118, .045), (m * .062, .165, .060), (m * .080, .205, .052), (m * .088, .235, .030)]; [g.cyl(a, b, .012 - .003 * i, .009 - .003 * i, 8, 'flat', tint=(.62, .44, .14), rough=.35, metal=.6) for i, (a, b) in enumerate(zip(q[:-1], q[1:]))]; [g.lathe([(.006, 0), (0, .020)], (m * .022, -.060, .066), 6, 'flat', tint=(1.0, .82, .4), rough=.3)]
        if kind == 'okina': [g.beam((x, -.115, .035), (x * 1.3 + .004, -.115 - L, .030), .012, .006, 'linen', tint=(1.05, 1.02, .95), ch=.001) for x, L in ((-.03, .13), (-.01, .17), (.01, .18), (.03, .12))]; [g.stone((m * .040, .088, .058), .016, (1.05, 1.02, .95), 'flat', .8, 6, 4) for m in (-1, 1)]
        if kind == 'kitsune': [g.cyl((m * .058, .100, .02), (m * .076, .190, .015), .028, .003, 8, 'flat', tint=(.94, .90, .80), rough=.4) for m in (-1, 1)]
        for m in (-1, 1): g.beam((m * .094, .02, .012), (m * .108, -.17, .006), .007, None, 'linen', tint=(.42, .05, .05), ch=.001)
        g.pop(); g.pop()
    def forge(s, X, Z):
        """hodo: a trough of clay and charcoal, a wall that keeps the wind, a box bellows with a long handle"""
        g, r = s.g, s.r; cl = np.array((.30, .235, .185)); g.box((X, .16, Z), (1.55, .32, .95), 'plaster', .06, tint=cl); g.box((X - .30, .55, Z - .36), (.95, .85, .20), 'plaster', .05, tint=cl * .75); g.box((X - .66, .45, Z), (.18, .55, .75), 'plaster', .05, tint=cl * .85)
        g.grid(lambda u, v: np.stack([X - .14 + (u - .5) * 1.0, .335 + .075 * np.sin(np.pi * u) * np.sin(np.pi * v) + .014 * np.sin(u * 40) * np.sin(v * 33), Z + .05 + (.5 - v) * .56], -1), 20, 14, 'flat', tint=(.025, .022, .022), rough=1.)
        for _ in range(46): a, q = r.rand() * 6.28, r.rand() ** .5; hot = q < .62; x, z = X - .14 + math.cos(a) * q * .40, Z + .05 + math.sin(a) * q * .22; g.stone((x, .40, z), r.uniform(.026, .046), (1.3, .34, .045) if hot else (.05, .042, .04), 'flat', .8, 6, 4)
        g.grid(lambda u, v: np.stack([X - .14 + np.cos(u * math.tau) * .30 * v, .415 - .02 * v, Z + .05 - np.sin(u * math.tau) * .16 * v], -1), 20, 4, 'flat', flip=False, tint=(1.4, .42, .07), rough=1., flag=248); g.beam((X + .10, .43, Z + .06), (X + .98, .52, Z + .30), .030, .022, 'flat', tint=(.06, .055, .06), rough=.5, metal=.8, ch=.004); g.beam((X - .10, .425, Z + .04), (X + .10, .435, Z + .06), .034, .024, 'flat', tint=(1.5, .52, .10), rough=.9, ch=.004, flag=250)
        s.d.b.emit.append([round(X - .14, 2), .44, round(Z + .05, 2), 'forge', .60]); s.lamp(X - .1, .95, Z + .22, 7.6, (1, .40, .11), 6.2)
        g.box((X - 1.42, .30, Z - .02), (1.05, .60, .42), 'cedar', .012, tint=(.62, .46, .34), grain=0); [g.box((X - 1.42 + m * .46, .30, Z - .02), (.05, .62, .44), 'cedar', .008, tint=(.42, .30, .22), grain=1) for m in (-1, 0, 1)]; g.cyl((X - 1.94, .34, Z - .02), (X - 2.30, .34, Z - .02), .022, n=8, lay='cedar', tint=(.9, .72, .5)); g.cyl((X - 2.30, .34, Z - .17), (X - 2.30, .34, Z + .13), .024, n=8, lay='cedar', tint=(.8, .62, .42)); g.cyl((X - .90, .20, Z - .02), (X - .62, .22, Z - .02), .055, n=10, lay='plaster', tint=cl * .8)
    def anvil(s, X, Z): g = s.g; g.lathe([(.24, 0), (.25, .10), (.23, .26), (0, .26)], (X, 0, Z), 14, 'bark', tint=(.7, .6, .5)); g.box((X, .33, Z), (.36, .15, .17), 'flat', .012, tint=(.10, .10, .11), rough=.35, metal=.9); g.beam((X - .30, .418, Z + .02), (X + .16, .418, Z - .01), .030, .016, 'flat', tint=(1.4, .40, .06), rough=.9, ch=.003, flag=236)
    def trough(s, X, Z, ry=0): g = s.g; g.push(X, 0, Z, ry); g.box((0, .22, 0), (1.05, .44, .40), 'cedar', .015, tint=(.52, .42, .34), grain=0); g.quad((-.47, .425, .15), (.47, .425, .15), (.47, .425, -.15), (-.47, .425, -.15), 'flat', tint=(.02, .035, .04), rough=.05); [g.box((m * .50, .23, 0), (.05, .48, .44), 'cedar', tint=(.42, .34, .28), grain=1) for m in (-1, 1)]; g.pop()
    def blades(s, X, y, Z, n=5):
        g = s.g; [g.box((X + m * .62, y, Z + .05), (.06, .16 * n, .10), 'cedar', .008, tint=s.wd * .8, grain=1) for m in (-1, 1)]
        for k in range(n): s.d.katana(X + .02 * (k % 2), Z + .12, y - .07 * n + .155 * k, [(.06, .02, .02), (.05, .05, .06), (.24, .04, .03), (.05, .07, .10), (.10, .08, .05)][k % 5], L=[1.0, .98, .72, 1.02, .9][k % 5])
    def tools(s, X, y, Z):      # hammers and tongs on pegs
        g = s.g; g.box((X, y, Z), (1.3, .07, .05), 'cedar', tint=s.wd * .8, grain=0)
        for k in range(6):
            x = X - .54 + .21 * k
            if k % 2: g.cyl((x, y + .02, Z + .06), (x, y - .42, Z + .05), .014, n=6, lay='cedar', tint=(.9, .7, .5)); g.box((x, y + .03, Z + .06), (.13, .065, .065), 'flat', .008, tint=(.07, .07, .075), rough=.45, metal=.8)
            else: [g.beam((x + m * .012, y + .02, Z + .05), (x + m * .040, y - .50, Z + .05), .012, None, 'flat', tint=(.05, .05, .055), rough=.5, metal=.8, ch=.002) for m in (-1, 1)]
    def stairs(s, X, Z, n=7, w=.42):
        """hako-kaidan: a chest of drawers that is also the way up"""
        g, r = s.g, s.r
        for i in range(n): h = .30 * (i + 1); x = X + i * w; g.box((x, FL + h / 2, Z), (w - .006, h, .72), 'cedar', .008, tint=np.array((.62, .38, .27)) * r.uniform(.92, 1.08), grain=0); g.box((x, FL + h - .015, Z + .01), (w + .02, .035, .76), 'cedar', .006, tint=(.80, .54, .38), grain=2, rough=.35); [(g.box((x, FL + .15 + .30 * k, Z + .365), (w - .05, .26, .012), 'cedar', .004, tint=np.array((.78, .50, .36)) * r.uniform(.9, 1.1), grain=0), g.box((x, FL + .16 + .30 * k, Z + .376), (.09, .02, .010), ch=.003, **IRON)) for k in range(i + 1) if (i + k) % 2 == 0]
    def ladder(s, X, Z0, Z1, y1): g = s.g; [g.beam((X + m * .24, FL, Z1), (X + m * .22, y1, Z0), .06, .08, 'cedar', tint=(.9, .72, .56)) for m in (-1, 1)]; [g.cyl((X - .24, FL + (y1 - FL) * q, Z1 + (Z0 - Z1) * q), (X + .24, FL + (y1 - FL) * q, Z1 + (Z0 - Z1) * q), .024, n=7, lay='cedar', tint=(1.05, .86, .68)) for q in np.linspace(.12, .92, 6)]
def ss_(x, a, b): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
# ==================================================================== who lives where
def inn(s):
    d, g = s.d, s.g; z = s.z0
    s.shell(N=[(6.4, 9.6, .95, 1.86, 'shoji')], W=[(1.2, 3.4, 1.0, 1.85, 'koshi'), (5.4, 7.2, 1.0, 1.85, 'koshi')], E=[(1.4, 4.4, .95, 1.86, 'shoji')], S=[(.8, 6.3, .3, 1.85, 'koshi'), (11.6, 15.4, .3, 1.85, 'koshi')])
    s.stairs(1.35 * T, 1.32 * T); s.futon(8.75 * T, 1.40 * T, 0, (.42, .14, .12), False); s.futon(9.55 * T, 1.40 * T, 0, (.16, .22, .40), False); d.tansu(10.45 * T, 1.32 * T, FL + .02, 1.1, .9); d.vase(10.45 * T, 1.30 * T, FL + .92, 1); s.scroll(5.0 * T, FL + 1.80, z + .06, .52, 1.2, 'bamboo')
    s.hearth(5.0 * T, 3.5 * T, 1.15, True, 4.0, 7.5); [s.tray(a * T, FL + .024, b * T, c) for a, b, c in ((3.75, 3.1, 1.5), (6.35, 3.2, -1.5), (4.3, 4.55, .1))]; [d.zabuton(a * T, b * T, FL + .022) for a, b in ((3.4, 3.45), (6.6, 3.45), (5.0, 2.45), (5.6, 4.6))]
    d.byobu(8.0 * T, 2.55 * T, FL + .02, 4, .56, 1.35, .15, False); s.futon(9.7 * T, 3.75 * T, 0.03, (.42, .14, .12)); s.futon(8.75 * T, 3.75 * T, -.02, (.16, .22, .40)); d.andon(8.15 * T, 4.75 * T, FL + .02, .62, k=2.4, R=5)
    s.counter(8.85 * T, 5.45 * T, 1.30); d.andon(9.75 * T, 5.35 * T, FL, .70, k=2.6, R=5); d.zabuton(8.85 * T, 5.05 * T, FL + .004)
    s.step(5.95 * T, 6.22 * T, 5); s.kamado(10.3 * T, 7.25 * T, 2, -1.571); g.barrel(10.45 * T, 6.35 * T, .30, .62); g.basket(1.45 * T, 6.4 * T, .28, .34, fill=(.86, .82, .70)); g.firewood(1.62 * T, 7.45 * T, .9, .6, 1.571); g.pot(1.5 * T, 6.95 * T, .5, .24); s.hung(1.5 * T, 4.6 * T, FL + 2.45, z + .55, 'kaki'); [s.kasa(a * T, FL + 1.55, z + .10) for a in (6.05,)]; d.andon(1.55 * T, 5.35 * T, FL, .74, k=2.8, R=6); [s.mushiro(a * T, b * T, w, d_, q) for a, b, w, d_, q in ((5.0, 2.45, 1.8, .9, .02), (3.40, 3.5, 1.7, .9, 1.55), (6.6, 3.5, 1.7, .9, 1.59), (5.0, 4.6, 1.8, .9, -.03), (9.22, 3.75, 2.05, 2.2, .01))]
def shop(s):
    d, g = s.d, s.g; z = s.z0; r = s.r
    s.shell(N=[(6.4, 8.0, 1.25, 1.86, 'koshi')], W=[(4.6, 7.4, .95, 1.85, 'koshi')], E=[(1.2, 3.8, 1.0, 1.85, 'shoji')], S=[(.6, 4.6, .2, 1.85, 'koshi'), (9.0, 13.4, .2, 1.85, 'koshi')])
    s.shelf(1.15 * T, 4.75 * T, FL + .05, 1.18 * T, 4, .46); s.shelf(6.35 * T, 9.8 * T, FL + .05, 1.18 * T, 4, .46, kinds=[0, 2, 3, 5, 7]); d.tansu(5.55 * T, 1.30 * T, FL, 1.05, .92); d.vase(5.55 * T, 1.28 * T, FL + .92, 0); s.hung(1.4 * T, 4.4 * T, FL + 2.52, z + .75, 'daikon'); s.hung(6.8 * T, 9.6 * T, FL + 2.52, z + .75, 'waraji')
    s.counter(5.0 * T, 4.42 * T, 2.1); d.zabuton(5.0 * T, 3.75 * T, FL + .004); [g.box((a * T, FL + .20, 4.45 * T), (.62, .40, .50), 'cedar', .012, tint=(1.05, .84, .64), grain=0) for a in (3.55, 6.45)]; [s.goods(a * T + q, FL + .40, 4.45 * T, k) for a, q, k in ((3.55, -.16, 5), (3.55, .15, 0), (6.45, -.14, 6), (6.45, .15, 5))]
    s.bales(1.75 * T, 6.0 * T, 0, (3, 2), 0); [g.barrel(a * T, b * T, .30, .64, straw=st) for a, b, st in ((2.75, 5.45, True), (9.45, 5.40, True), (9.45, 5.95, False), (9.45, 6.55, False), (8.85, 6.62, True))]; [g.basket(a * T, b * T, .27, .30, fill=c) for a, b, c in ((8.95, 5.35, (.75, .30, .08)), (8.4, 5.35, (.35, .45, .12)), (7.85, 5.35, (.80, .74, .52)))]; s.step(5.0 * T, 5.24 * T, 2); d.andon(7.35 * T, 3.4 * T, FL, .74, k=2.8, R=5.4); d.andon(2.2 * T, 3.2 * T, FL, .74, k=2.8, R=5.4); s.kasa(9.95 * T - .1, FL + 1.5, z + .10); s.mushiro(5.0 * T, 3.75 * T, 1.9, .9)
def tea(s):
    d, g = s.d, s.g; z = s.z0
    s.shell(N=[(1.0, 3.4, .95, 1.86, 'shoji')], W=[(1.2, 4.0, .95, 1.86, 'shoji'), (6.0, 8.8, .9, 1.85, 'koshi')], E=[(5.6, 8.6, .9, 1.85, 'koshi')], S=[(.6, 8.6, .1, 1.85, 'koshi'), (13.4, 14.3, .1, 1.85, 'koshi')], boards=.7)
    # the alcove: one scroll, one branch, and a great deal of nothing
    xa, xb = 5.1 * T, 6.9 * T; g.box(((xa + xb) / 2, FL + .09, z + .45), (xb - xa, .14, .80), 'cedar', .01, tint=(.70, .46, .32), grain=0, rough=.3); [g.cyl((x, FL, z + .82), (x + .02, FL + 2.74, z + .80), .065, .058, 10, 'bark', tint=(1.0, .82, .62)) for x in (xa, xb)]; g.box(((xa + xb) / 2, FL + 2.15, z + .82), (xb - xa, .12, .10), 'cedar', tint=(.7, .5, .36), grain=0); s.scroll((xa + xb) / 2, FL + 1.98, z + .05, .60, 1.38, 'sun'); d.vase(xb - .42, z + .42, FL + .16, 0); g.lathe([(.05, 0), (.075, .02), (.08, .05), (.06, .052), (0, .03)], (xa + .5, FL + .16, z + .45), 14, 'flat', tint=(.10, .14, .12), rough=.3)
    s.shelf(7.3 * T, 9.7 * T, FL + .55, 1.17 * T, 3, .40, kinds=[0, 0, 5, 3, 7]); g.box((8.5 * T, FL + .27, 1.30 * T), (2.5 * T, .54, .56), 'cedar', .012, tint=(.52, .36, .27), grain=0); s.tea(7.6 * T, FL + .54, 1.36 * T, 4); [g.pot(a * T, 1.34 * T, .28, .15, c, y=FL + .54) for a, c in ((8.7, (.30, .22, .18)), (9.1, (.16, .20, .20)), (9.5, (.44, .30, .20)))]
    d.byobu(1.3 * T, 1.45 * T, FL + .02, 5, .56, 1.35, .5); s.hearth(3.5 * T, 3.5 * T, .92, True, 3.4, 6.5); [d.zabuton(a * T, b * T, FL + .022) for a, b in ((2.35, 3.5), (3.5, 2.4), (5.5, 2.55), (4.7, 3.6))]
    y = s.table(5.5 * T, 3.35 * T, FL + .02, .80, .26, .46); s.tea(5.35 * T, y, 3.3 * T, 2); g.lathe([(.04, 0), (.06, .03), (.055, .075), (.03, .095), (.010, .10), (.012, .115), (0, .12)], (5.75 * T, y, 3.36 * T), 14, 'flat', tint=(.10, .09, .085), rough=.4)
    for a in (7.6, 9.1): y = s.table(a * T, 3.4 * T, FL + .02, .72, .26, .46); s.tea(a * T - .12, y, 3.38 * T, 2); [d.zabuton(a * T, q * T, FL + .022) for q in (2.8, 4.05)]
    d.andon(1.5 * T, 5.2 * T, FL + .02, .70, k=2.8, R=6); d.andon(6.55 * T, 2.2 * T, FL + .02, .62, k=2.2, R=5); [s.mushiro(a * T, 3.42 * T, 1.9, 1.9, .02) for a in (7.6, 9.1)]; s.step(6.9 * T, 6.22 * T, 4); s.bench(2.3 * T, 6.55 * T, 1.7); s.bench(4.6 * T, 6.6 * T, 1.5, .04); y = .434; s.tea(2.6 * T, y, 6.55 * T, 1); s.kamado(9.6 * T, 6.5 * T, 1, -1.571); d.andon(9.65 * T, 5.1 * T, FL, .66, k=2.2, R=4.6)
def smith(s):
    d, g = s.d, s.g; z = s.z0; r = s.r
    s.shell(N=[(8.6, 10.8, 1.3, 1.95, 'koshi')], W=[(5.4, 8.0, 1.0, 1.9, 'koshi')], E=[(4.8, 8.2, 1.0, 1.9, 'koshi')], S=[(.6, 4.4, .2, 1.9, 'koshi'), (9.4, 13.8, .2, 1.9, 'koshi')], boards=.6)
    s.forge(3.75 * T, 1.55 * T); s.anvil(4.95 * T, 3.5 * T); s.trough(2.0 * T, 3.55 * T, 1.571); s.tools(6.45 * T, FL + 1.55, z + .10); s.blades(8.9 * T, FL + 1.35, z + .06, 6)
    g.box((8.6 * T, .40, 1.45 * T), (2.6 * T, .80, .60), 'cedar', .015, tint=(.60, .46, .36), grain=0); [d.katana(a * T, 1.5 * T + q, .84, c, L=l) for a, q, c, l in ((8.0, .0, (.10, .10, .11), .95), (8.1, .13, (.24, .04, .03), .7), (9.2, .05, (.05, .05, .06), 1.0))]; [g.lathe([(.075, 0), (.08, .008), (.075, .014), (.02, .014), (0, .013)], (a * T, .80, 1.36 * T), 16, 'flat', tint=(.09, .07, .045), rough=.4, metal=.8) for a in (7.4, 7.55, 9.75)]
    # charcoal in straw sacks, oak for the fire, scale and cinder on the floor
    [g.stone((1.45 * T + r.normal(0, .25), .06 + .16 * r.rand(), 5.6 * T + r.normal(0, .34)), r.uniform(.05, .10), (.055, .05, .052), 'flat', .8, 6, 4) for _ in range(60)]; [g.barrel(a * T, b * T, .29, .66, straw=True) for a, b in ((1.45, 6.5), (2.05, 6.55))]; g.firewood(9.5 * T, 6.45 * T, 1.2, .85, -1.571); [g.stone((4.9 * T + r.normal(0, .75), .012, 3.4 * T + r.normal(0, .6)), r.uniform(.010, .030), (.07, .06, .058), 'flat', .6, 5, 3) for _ in range(90)]
    g.box((8.55 * T, .25, 3.45 * T), (1.6, .50, .72), 'cedar', .02, tint=(.70, .54, .42), grain=0); g.rock((8.3 * T, .55, 3.42 * T), (.24, .06, .11), 1, 4, (.9, .92, .95), 'rock', cuts=8); d.katana(8.75 * T, 3.5 * T, .53, (.55, .56, .60), L=.9); g.lathe([(.12, 0), (.16, .10), (.15, .10), (.11, .02), (0, .02)], (9.15 * T, .50, 3.5 * T), 14, 'cedar', tint=(1.1, .9, .7)); d.armour(9.45 * T, 5.4 * T, 0, (.08, .10, .14)); s.scroll(5.5 * T, FL + 1.7, z + .06, .42, .9)
    d.andon(9.6 * T, 1.35 * T, .80, .56, k=3.0, R=6.4); d.andon(6.9 * T, 1.45 * T, 0, .80, k=2.4, R=5.4)
def mag(s):
    d, g = s.d, s.g; z = s.z0
    s.shell(N=[(1.4, 4.2, .95, 1.86, 'shoji'), (11.8, 14.6, .95, 1.86, 'shoji')], W=[(1.6, 4.4, .75, 1.86, 'shoji'), (5.8, 8.6, .75, 1.86, 'shoji')], E=[(1.6, 4.4, .75, 1.86, 'shoji'), (5.8, 8.6, .75, 1.86, 'shoji')], S=[(.8, 6.0, .3, 1.85, 'koshi'), (12.0, 15.4, .3, 1.85, 'koshi')], boards=.5)
    d.byobu(4.0 * T, 1.62 * T, FL + .02, 6, .62, 1.5, 0.); xa, xb = 7.2 * T, 8.8 * T; g.box((8.0 * T, FL + .09, z + .42), (xb - xa, .14, .76), 'cedar', .01, tint=(.60, .38, .27), grain=0, rough=.28); [g.box((x, FL + 1.36, z + .80), (.12, 2.74, .12), 'cedar', tint=(.8, .56, .4), grain=1) for x in (xa, xb)]; s.scroll(8.0 * T, FL + 2.02, z + .05, .62, 1.4); d.katanakake(8.0 * T, z + .48, FL + .16)
    d.tansu(1.75 * T, 1.32 * T, FL + .02, 1.2, 1.0); d.tansu(10.3 * T, 1.32 * T, FL + .02, 1.2, 1.0); [g.box((1.55 * T + .16 * k, FL + 1.10, 1.30 * T), (.12, .16, .22), 'linen', .01, tint=[(.22, .26, .36), (.34, .20, .14), (.24, .30, .20), (.80, .74, .58)][k % 4]) for k in range(5)]
    y = s.table(5.5 * T, 3.40 * T, FL + .02, 1.5, .30, .52); s.paper(5.35 * T, y, 3.42 * T, .05, .30, .34, 7); s.paper(5.75 * T, y, 3.38 * T, -.3, .2, .28, 4); s.ink(6.05 * T, y, 3.38 * T); g.box((5.0 * T, y + .035, 3.36 * T), (.07, .07, .07), 'flat', .006, tint=(.40, .05, .04), rough=.4); d.zabuton(5.5 * T, 2.75 * T, FL + .022, None)
    y = s.table(9.4 * T, 3.5 * T, FL + .02, 1.1, .28, .44, 1.571); [s.paper(9.4 * T, y + .002 * k, 3.35 * T + .10 * k, 1.571 + .1 * k, .2, .3, 6) for k in range(3)]; s.ink(9.42 * T, y, 3.85 * T); d.zabuton(9.95 * T, 3.5 * T, FL + .022)
    [d.andon(a * T, b * T, FL + .02, .78, k=2.8, R=5.6) for a, b in ((4.35, 2.9), (6.75, 2.9), (1.6, 5.3), (10.4, 5.3))]; d.spears(1.9 * T, 7.12 * T, 0, 5); s.step(6.0 * T, 7.22 * T, 3); g.barrel(10.35 * T, 7.3 * T, .30, .62)
def home(s):
    d, g = s.d, s.g; z = s.z0
    s.shell(N=[(3.6, 5.2, 1.0, 1.80, 'shoji')], W=[(1.4, 3.4, 1.0, 1.80, 'shoji')], E=[(4.6, 6.6, 1.05, 1.80, 'koshi')], S=[(.6, 4.3, .7, 1.7, 'koshi'), (8.4, 10.6, .7, 1.7, 'koshi')], boards=.95)
    d.tansu(1.75 * T, 1.32 * T, FL + .02, 1.05, .78); g.box((1.55 * T, FL + .86, 1.28 * T), (.34, .14, .24), 'cedar', .01, tint=(.9, .7, .5)); g.box((1.95 * T, FL + 1.0, 1.24 * T), (.30, .42, .20), 'flat', .01, tint=(.05, .025, .02), rough=.3); g.box((1.95 * T, FL + 1.0, 1.24 * T + .102), (.22, .32, .004), 'flat', .002, tint=(.75, .50, .16), rough=.4, metal=.6)      # the household altar
    s.futon(2.75 * T, 1.40 * T, 0, (.24, .30, .20), False); s.shelf(6.1 * T, 7.8 * T, FL + .60, 1.17 * T, 2, .38, kinds=[0, 5, 7, 3]); s.hung(5.7 * T, 7.8 * T, FL + 2.5, z + .60, 'daikon'); s.futon(6.9 * T, 2.6 * T, 1.571, (.20, .26, .44)); s.futon(6.9 * T, 3.25 * T, 1.571, (.44, .20, .14))
    [s.mushiro(a * T, b * T, 1.6, .85, q) for a, b, q in ((3.5, 2.5, .02), (2.42, 3.5, 1.56), (4.6, 3.45, 1.60))]; s.mushiro(6.9 * T, 2.92 * T, 2.1, 1.9, .01); s.hearth(3.5 * T, 3.5 * T, .95, True, 3.8, 7.0); [d.zabuton(a * T, b * T, FL + .022) for a, b in ((2.4, 3.5), (3.5, 2.45), (4.65, 3.4))]; [s.tray(a * T, FL + .024, b * T, c) for a, b, c in ((2.75, 2.85, .7), (4.4, 2.85, -.8))]
    # packed to leave, and still here: three bundles by the edge of the floor
    [g.box((a * T, FL + h / 2, b * T), (w, h, .40), 'linen', .09, tint=c, ry=q) for a, b, w, h, c, q in ((1.5, 4.5, .56, .40, (.16, .22, .36), .2), (1.95, 4.62, .44, .30, (.52, .42, .28), -.3), (1.55, 4.45, .36, .24, (.40, .10, .09), .5))]; g.box((1.55 * T, FL + .52, 4.45 * T), (.36, .24, .32), 'linen', .08, tint=(.40, .10, .09), ry=.5)
    s.step(4.0 * T, 5.22 * T, 4); s.kamado(6.95 * T, 5.55 * T, 2); g.pot(1.45 * T, 5.45 * T, .56, .27); g.lathe([(.27, 0), (.28, .02), (.05, .035), (0, .06)], (1.45 * T, .56, 5.45 * T), 16, 'cedar', tint=(.9, .75, .6)); s.cape(.95 * T + .30, FL + 1.55, z + .08) if 0 else s.kasa(5.35 * T, FL + 1.5, z + .10)
def drug(s):
    d, g = s.d, s.g; z = s.z0; r = s.r
    s.shell(N=[], W=[(1.0, 3.2, 1.05, 1.85, 'koshi')], E=[(1.6, 3.4, 1.05, 1.85, 'koshi')], S=[(1.0, 6.2, .4, 1.8, 'koshi'), (11.6, 12.4, .4, 1.8, 'koshi')])
    s.drawers(2.35 * T, 1.26 * T, FL, 2.0, 1.55, 8, 6, ((2, 3), (5, 1), (6, 4))); s.drawers(3.68 * T, 1.26 * T, FL, 2.0, 1.55, 8, 6, ((1, 2),)); s.shelf(4.95 * T, 8.8 * T, FL + .05, 1.18 * T, 4, .44, kinds=[0, 0, 1, 5, 4], fill=.5); s.hung(1.4 * T, 4.4 * T, FL + 2.5, z + .62, 'daikon') if 0 else None
    for k in range(11): x = 1.5 * T + k * .52; g.cyl((x, FL + 2.52, z + .55), (x, FL + 2.30, z + .55), .004, n=4, lay='thatch', caps=False); [g.beam((x, FL + 2.32, z + .55), (x + r.normal(0, .06), FL + 1.98 + r.uniform(-.05, .05), z + .55 + r.normal(0, .04)), .020, .008, 'thatch', tint=np.array([(.30, .30, .12), (.34, .24, .12), (.26, .20, .24)][k % 3]) * r.uniform(.8, 1.2), ch=.002) for _ in range(9)]
    y = s.table(3.0 * T, 3.5 * T, FL, 2.4, .36, .62); g.box((2.4 * T, y + .05, 3.5 * T), (.52, .10, .15), 'flat', .03, tint=(.06, .055, .055), rough=.5, metal=.7); g.cyl((2.4 * T, y + .19, 3.5 * T - .03), (2.4 * T, y + .19, 3.5 * T + .03), .14, n=18, lay='flat', tint=(.07, .065, .065), rough=.45, metal=.8); g.cyl((2.4 * T, y + .19, 3.5 * T - .24), (2.4 * T, y + .19, 3.5 * T + .24), .016, n=8, lay='cedar', tint=(.9, .7, .5))      # yagen, the rolling mill
    g.lathe([(.10, 0), (.15, .09), (.14, .09), (.10, .02), (0, .02)], (3.05 * T, y, 3.42 * T), 16, 'flat', tint=(.55, .52, .46), rough=.4); s.paper(3.4 * T, y, 3.55 * T, .4, .24, .32, 6); s.paper(3.62 * T, y, 3.40 * T, -.2, .2, .26, 4); [g.lathe([(.03, 0), (.04, .05), (.02, .07), (.022, .09), (0, .09)], (a * T, y, 3.30 * T), 10, 'flat', tint=c, rough=.3) for a, c in ((3.72, (.10, .14, .16)), (3.80, (.40, .10, .06)))]
    # nobody has swept here for a month: a stool on its side, a jar in pieces
    g.push(6.3 * T, FL + .16, 3.6 * T, .7); g.pushm(np.array([[1, 0, 0], [0, 0, -1], [0, 1, 0.]]), (0, 0, 0)); g.box((0, .14, 0), (.42, .035, .30), 'cedar', tint=(.9, .7, .55)); [g.box((m * .17, 0, 0), (.035, .28, .26), 'cedar', tint=(.8, .62, .48)) for m in (-1, 1)]; g.pop(); g.pop(); [g.stone((7.3 * T + r.normal(0, .26), FL + .02, 2.9 * T + r.normal(0, .2)), r.uniform(.03, .07), (.42, .26, .18), 'flat', .35, 6, 4) for _ in range(16)]
    [g.box((a * T, .21, b * T), (.62, .42, .48), 'cedar', .015, tint=(1.0, .82, .64), ry=q, grain=0) for a, b, q in ((1.5, 5.45, .1), (8.4, 5.5, -.12))]; g.box((8.4 * T, .60, 5.48 * T), (.50, .34, .40), 'cedar', .012, tint=(.9, .72, .55), ry=.2, grain=0); s.step(5.9 * T, 5.22 * T, 0); g.barrel(1.4 * T, 4.9 * T, .26, .5) if 0 else None
def mask(s):
    d, g = s.d, s.g; z = s.z0; r = s.r
    s.shell(N=[], W=[(1.0, 4.0, .60, 1.86, 'shoji')], E=[(1.2, 3.6, 1.0, 1.86, 'koshi')], S=[(.8, 4.6, .3, 1.85, 'koshi'), (8.6, 12.2, .3, 1.85, 'koshi')])
    # twelve faces and one empty nail
    K = [('okina', 1.6, 1.62), ('onna', 2.25, 1.66), ('hannya', 2.95, 1.60), ('onna', 3.65, 1.66), ('kitsune', 4.35, 1.64), ('oni', 5.75, 1.60), ('onna', 6.45, 1.66), ('blank', 7.15, 1.62), ('okina', 7.85, 1.64), ('blank', 8.5, 1.60), ('oni', 1.95, 1.18), ('kitsune', 2.62, 1.16), ('hannya', 6.9, 1.16), ('onna', 7.55, 1.18)]
    g.box((3.0 * T, FL + 2.02, z + .09), (3.6 * T, .05, .06), 'cedar', tint=s.wd * .7, grain=0); g.box((7.1 * T, FL + 2.02, z + .09), (3.4 * T, .05, .06), 'cedar', tint=s.wd * .7, grain=0); [s.mask(a * T, FL + b, z + .07, k, 1.42) for k, a, b in K]; g.cyl((5.05 * T, FL + 1.76, z + .02), (5.05 * T, FL + 1.77, z + .11), .008, n=6, lay='flat', tint=(.05, .05, .05), metal=.7); g.quad((4.92 * T, FL + 1.38, z + .012), (5.18 * T, FL + 1.38, z + .012), (5.18 * T, FL + 1.80, z + .012), (4.92 * T, FL + 1.80, z + .012), 'plaster', tint=np.array(CLAY['mask']) * 1.22)      # where one used to hang the wall has kept its colour
    d.tansu(1.75 * T, 1.32 * T, FL + .02, 1.1, .62); g.box((4.9 * T, FL + .30, 1.33 * T), (3.0 * T, .60, .56), 'cedar', .012, tint=(.62, .44, .32), grain=0); [g.lathe([(.05, 0), (.065, .02), (.06, .05), (.05, .05), (0, .02)], (4.0 * T + .16 * k, FL + .60, 1.36 * T), 12, 'flat', tint=c, rough=.35) for k, c in enumerate(((.95, .92, .85), (.50, .05, .04), (.02, .02, .02), (.62, .44, .10), (.10, .20, .16)))]; [g.box((5.6 * T + .22 * k, FL + .68, 1.34 * T), (.18, .16 + .03 * (k % 2), .22), 'cedar', .015, tint=(1.5, 1.18, .82), grain=1) for k in range(4)]; d.andon(8.45 * T, 1.75 * T, FL + .02, .74, k=2.8, R=5.4)
    # the block, chisels in a roll, a face that is half awake; shavings to the ankle
    X, Z = 3.5 * T, 3.42 * T; g.box((X, FL + .13, Z), (.86, .22, .50), 'cedar', .02, tint=(.80, .60, .44), grain=0); g.push(X - .06, FL + .25, Z, 0); g.pushm(np.array([[1, 0, 0], [0, .17, .985], [0, -.985, .17]]).T, (0, 0, 0)); s.mask(0, 0, 0, 'half', 1.30); g.pop(); g.pop(); g.box((X + .82, FL + .03, Z + .05), (.52, .012, .34), 'linen', .004, tint=(.16, .20, .32)); [g.cyl((X + .62 + .07 * k, FL + .05, Z + .18), (X + .62 + .07 * k, FL + .05, Z + .02), .012, n=6, lay='cedar', tint=(1.1, .8, .5)) for k in range(7)]; [g.beam((X + .62 + .07 * k, FL + .05, Z + .02), (X + .62 + .07 * k, FL + .05, Z - .09), .014 + .004 * (k % 3), .004, 'flat', tint=(.55, .56, .60), rough=.25, metal=.9, ch=.001) for k in range(7)]
    for _ in range(130): a, q = r.rand() * 6.28, .28 + .75 * r.rand(); x, zz = X + math.cos(a) * q * 1.15, Z + math.sin(a) * q * .8; ry = r.rand() * 6.28; L = r.uniform(.03, .085); (abs(x - X) < .44 and abs(zz - Z) < .26) or g.grid(lambda u, v: np.stack([x + math.cos(ry) * (u - .5) * L - math.sin(ry) * (v - .5) * .018, FL + .030 + .016 * np.sin(np.pi * u) * r.uniform(.4, 1), zz + math.sin(ry) * (u - .5) * L + math.cos(ry) * (v - .5) * .018], -1), 4, 1, 'flat', tint=np.array((1.35, 1.05, .70)) * r.uniform(.75, 1.05), rough=.9)
    s.mushiro(3.6 * T, 3.15 * T, 2.7, 1.9, .01); s.mushiro(7.8 * T, 3.42 * T, 2.2, 1.2, -.01); s.mushiro(5.62 * T, 2.6 * T, 1.5, .85, .04); d.zabuton(3.5 * T, 2.62 * T, FL + .022); s.futon(7.8 * T, 3.4 * T, 1.571, (.22, .28, .22)); g.lathe([(.16, 0), (.21, .05), (.22, .18), (.20, .20), (.19, .17), (.17, .13), (0, .13)], (5.6 * T, FL + .02, 3.4 * T), 18, 'flat', tint=(.20, .24, .26), rough=.35); g.lathe([(.16, 0), (.05, .02), (0, .02)], (5.6 * T, FL + .15, 3.4 * T), 14, 'flat', tint=(.34, .32, .30), rough=1.); [g.stone((5.6 * T + r.normal(0, .05), FL + .18, 3.4 * T + r.normal(0, .05)), .035, (1.2, .28, .04), 'flat', .7, 6, 4) for _ in range(6)]; s.lamp(5.6 * T, FL + .5, 3.45 * T, 4.2, (1, .42, .14), 1.6)
    s.step(5.0 * T, 5.22 * T, 1); g.firewood(8.4 * T, 5.42 * T, .95, .55); g.basket(1.5 * T, 5.45 * T, .30, .34, fill=(1.2, .95, .62))
def store(s):
    d, g = s.d, s.g; z = s.z0; r = s.r
    s.shell(N=[(6.6, 7.6, 1.35, 1.85, 'koshi')], W=[(1.6, 2.8, 1.25, 1.85, 'koshi')], E=[(1.4, 3.0, 1.2, 1.85, 'koshi')], S=[(1.0, 2.2, 1.0, 1.7, 'koshi'), (9.6, 12.0, 1.0, 1.7, 'koshi')], boards=2.0)
    s.bales(1.62 * T, 1.75 * T, FL, (2, 1)); g.barrel(2.55 * T, 1.32 * T, .32, .70, y=FL); g.barrel(2.95 * T, 1.40 * T, .26, .52, y=FL); [g.pot(a * T, b * T, h, q, c, y=FL) for a, b, h, q, c in ((3.45, 1.30, .60, .27, (.30, .22, .18)), (3.40, 1.72, .36, .18, (.42, .26, .18)))]
    # a loft one can reach by ladder, and what a house keeps when it means to stay
    y = FL + 1.72; [g.box(((7.75) * T, y, z + .12 + .16 * k), (3.5, .05, .15), 'cedar', .006, tint=s.wd * r.uniform(.9, 1.2), grain=0) for k in range(6)]; [g.box((x * T, y / 2 + .2, z + 1.02), (.12, y - .4 + FL, .12), 'cedar', tint=s.wd * .8, grain=1) for x in (6.72, 8.85)]; [(g.push(a * T - .36, y + .03, z + .48, 0), d.bale(), g.pop()) for a in (7.6,)]; g.box((8.5 * T, y + .20, z + .42), (.62, .36, .42), 'cedar', .012, tint=(.86, .60, .44), grain=0); s.ladder(6.98 * T, z + .95, 2.62 * T, y + .1); s.shelf(7.35 * T, 8.7 * T, FL + .45, 1.17 * T, 2, .44, kinds=[0, 7, 3, 1])
    [g.beam((4.55 * T + .22 * k, FL + .02, z + .30), (4.50 * T + .24 * k, FL + 1.62, z + .10), .032, None, 'cedar', tint=(1.0, .8, .58)) for k in range(4)]; g.box((4.55 * T, FL + .10, z + .33), (.16, .26, .02), 'flat', .006, tint=(.09, .085, .085), rough=.5, metal=.7); [g.beam((4.68 * T + .05 * k, FL + .02, z + .36), (4.68 * T + .05 * k, FL + .22, z + .30), .012, None, 'flat', tint=(.09, .085, .085), rough=.5, metal=.7, ch=.002) for k in range(4)]; g.lathe([(.18, 0), (.19, .02), (.17, .02), (0, .01)], (5.05 * T, FL + .02, z + .5), 16, 'bamboo', tint=(1.05, .95, .65)); s.cape(5.72 * T, FL + 1.66, z + .08); s.kasa(5.72 * T, FL + 1.78, z + .16)
    # the post beside the step: hundreds of blows from the left, one over the other, and over it the lantern somebody hung up for her
    X, Z = 6.35 * T, 4.86 * T; g.box((X, FL + 1.35, Z), (.20, 2.7, .20), 'cedar', .02, tint=s.wd * .92, grain=1)
    for k in range(84):
        h = np.clip(r.normal(1.02, .20), .52, 1.42); L = r.uniform(.035, .10); a = r.normal(-.42, .16); f = k % 3; t = np.array((.34, .225, .135)) * r.uniform(.6, 1.2) if r.rand() < .55 else np.array((.05, .032, .022)); g.push(X, FL + h, Z, 0 if f else -1.571); g.beam((-.02 + r.normal(0, .035) - L / 2, -math.tan(a) * L / 2, .1005), (-.02 + r.normal(0, .035) + L / 2, math.tan(a) * L / 2, .1025), .007 + .012 * r.rand(), .003, 'flat', tint=t, ch=.001, rough=.9); g.pop()
    g.beam((X + .02, FL + 1.92, Z + .10), (X + .02, FL + 1.95, Z + .30), .014, None, 'flat', tint=(.10, .095, .09), rough=.5, metal=.7, ch=.002); g.cyl((X + .02, FL + 1.78, Z + .28), (X + .02, FL + 1.94, Z + .28), .005, n=5, lay='thatch', caps=False, tint=(.8, .6, .35)); g.lathe([(.03, .02), (.066, .03), (.098, .07), (.108, .14), (.098, .21), (.066, .25), (.03, .26)], (X + .02, FL + 1.49, Z + .28), 14, 'flat', tint=(.80, .70, .50)); [g.cyl((X + .02, FL + 1.49 + a, Z + .28), (X + .02, FL + 1.49 + b, Z + .28), .068, n=12, lay='flat', tint=(.05, .045, .04)) for a, b in ((.005, .03), (.25, .278))]
    [s.mushiro(a * T, b * T, 1.6, .85, q, (.86, .74, .50)) for a, b, q in ((4.5, 2.5, .03), (3.35, 3.5, 1.55), (1.9, 3.5, 1.60))]; s.hearth(4.5 * T, 3.5 * T, .95, True, 3.8, 7.0); [d.zabuton(a * T, b * T, FL + .022) for a, b in ((3.35, 3.5), (5.6, 3.4), (4.5, 2.5))]; s.futon(1.9 * T, 3.5 * T, 0.05, (.30, .32, .34)); s.tray(3.7 * T, FL + .004, 2.85 * T, .8); g.box((7.55 * T, FL + .025, 3.7 * T), (1.0, .05, .72), 'thatch', .02, tint=(1.0, .82, .5)); g.box((7.55 * T, FL + .065, 3.7 * T), (.86, .05, .58), 'linen', .02, tint=(.34, .16, .12), ry=.1); g.lathe([(.08, 0), (.12, .05), (.11, .05), (.075, .012), (0, .012)], (8.35 * T, FL, 3.45 * T), 14, 'flat', tint=(.44, .30, .20), rough=.4)
    s.step(5.0 * T, 5.22 * T, 1); g.firewood(1.75 * T, 5.45 * T, 1.1, .5); g.pot(8.45 * T, 5.45 * T, .58, .28); g.basket(7.85 * T, 5.5 * T, .26, .30, fill=(.80, .74, .52)); d.andon(2.75 * T, 2.45 * T, FL, .62, k=2.0, R=4.6)
def build(d):
    s = Room(d); s.lit = d.lit = B3(79); globals()[s.id](s)

"""Bakes one tile map into a real landscape: heightfield, splat weights, vegetation, props, buildings, sky-visibility.
usage: mapbake.py maps.json outDir id..."""
import re, numpy as np, json, sys, math, os, time
from scipy import ndimage as nd
from scipy.spatial import cKDTree
from pack import Pack
T = 1.6; SUB = 8; M = 8; CELL = T / SUB            # metres per tile, samples per tile, margin tiles, splat cell (0.2 m)
GL = {n: i for i, n in enumerate(('moss', 'dirt', 'litter', 'leaves', 'mud', 'gravel', 'burn', 'flag', 'river', 'rock', 'cobble', 'tan'))}
# per-map theme: base ground mix, path layer, forest floor, species mix, undergrowth
TH = {
 'forest': dict(base=('moss', 'litter', 'leaves'), path='dirt', path2='leaves', wood=('litter', 'leaves'), trees=(('cedar', .34), ('momiji', .30), ('oak', .24), ('pine', .12)), grass=.75, seed=11),
 'grove': dict(base=('moss', 'litter', 'mud'), path='dirt', path2='litter', wood=('litter', 'moss'), trees=(('cedar', .86), ('momiji', .08), ('green', .06)), grass=.45, seed=5),
 'village': dict(base=('mud', 'moss', 'dirt'), path='dirt', path2='burn', wood=('litter', 'moss'), trees=(('cedar', .5), ('oak', .3), ('pine', .2)), grass=.5, seed=23),
 'town': dict(base=('moss', 'mud', 'litter'), path='dirt', path2='tan', wood=('litter', 'moss'), trees=(('cedar', .3), ('pine', .34), ('momiji', .2), ('green', .16)), grass=.6, seed=31),
 'pass': dict(base=('moss', 'mud', 'gravel'), path='dirt', path2='gravel', wood=('litter', 'moss'), trees=(('pine', .7), ('momiji', .2), ('cedar', .1)), grass=.6, seed=41),
 'otogi': dict(base=('moss', 'dirt', 'gravel'), path='dirt', path2='gravel', wood=('litter', 'moss'), trees=(('pine', .62), ('momiji', .22), ('cedar', .16)), grass=.8, seed=97),
 'fortress': dict(base=('moss', 'dirt', 'litter'), path='dirt', path2='gravel', wood=('litter', 'moss'), trees=(('pine', .7), ('cedar', .3)), grass=.5, seed=53),
 'castle': dict(base=('moss', 'gravel', 'litter'), path='dirt', path2='gravel', wood=('litter', 'moss'), trees=(('pine', 1.0),), grass=.4, seed=61),
 'cave': dict(base=('dirt', 'gravel', 'river'), path='gravel', wood=('litter',), trees=(), grass=0, seed=71),
 'spring': dict(base=('moss', 'mud', 'dirt'), path='dirt', path2='mud', wood=('litter', 'moss'), trees=(('cedar', .4), ('sakura', .28), ('green', .32)), grass=.95, seed=23),
}
ROOMS = ('inn', 'shop', 'tea', 'smith', 'mag', 'home', 'drug', 'mask', 'store')      # interiors: built by rooms.py, the ground is only the beaten earth of the entrance
TH.update({'r_' + k: dict(base=('tan', 'dirt', 'tan'), path='tan', path2='dirt', wood=('litter',), trees=(), grass=0, seed=300 + 7 * i) for i, k in enumerate(ROOMS)})
NV = {'cedar': 4, 'pine': 3, 'momiji': 2, 'oak': 2, 'green': 1, 'sakura': 2, 'bamboo': 3, 'dead': 2}
def ss(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
class Baker:
    def __init__(s, mid, rows):
        s.id = mid; s.rows = rows; s.th = TH[mid]; s.r = np.random.RandomState(s.th['seed']); s.h, s.w = len(rows), len(rows[0]); s.W, s.H = (s.w + 2 * M) * SUB, (s.h + 2 * M) * SUB
        s.t = np.array([[rows[min(max(y, 0), s.h - 1)][min(max(x, 0), s.w - 1)] for x in range(-M, s.w + M)] for y in range(-M, s.h + M)])
        if mid == 'town':      # beyond the north gate: the road bends away between trees instead of ending on a lawn
            for y in range(M):
                k = M - 1 - y; c = M + 20 + (0 if k < 2 else int(round((k - 1) * .8))); s.t[y, M + 16:M + 40] = 'T'; s.t[y, max(c - 1, 0):c + 3] = '.'; s.t[y, c:c + 2] = ','
        # ground under objects: take the most common floor type around them
        tg = s.t.copy(); fl = '.,aSFz"fe' if mid != 'cave' else ','
        for _ in range(3):
            for y, x in np.argwhere(~np.isin(tg, list(fl + '~=pxTPbmWcC#HRDGqn'.replace('C', '')))):
                nb = [tg[b, a] for a in (x - 1, x, x + 1) for b in (y - 1, y, y + 1) if 0 <= b < tg.shape[0] and 0 <= a < tg.shape[1] and tg[b, a] in fl]
                if nb: s_ = max(set(nb), key=nb.count); tg[y, x] = '.' if s_ in 'f"' else s_
        s.tg = tg
        s.up = lambda m: np.kron(m, np.ones((SUB, SUB)))
        s.lvl = (lambda y: 1.2 if y < 14 else 0. if y >= 16 else 1.2 * (16 - y) / 2) if mid == 'castle' else (lambda y: 0.)
        s.fall = []; s.inst = {}; s.props = []; s.lights = []; s.emit = []; s.occ = []; s.roofs = []   # occ: spheres approximating crowns for AO
    def noise(s, scale, seed=0, oct=3):
        """fbm in ~[-1,1]; scale in metres"""
        o = np.zeros((s.H, s.W)); a = 1; r = np.random.RandomState(s.th['seed'] * 100 + seed); t = 0
        for k in range(oct): sg = scale / CELL / 2 ** k / 2; n = nd.gaussian_filter(r.randn(s.H, s.W), sg, mode='wrap'); o += a * n / n.std(); t += a; a *= .5
        return np.clip(o / t / 1.6, -1.5, 1.5)
    def mask(s, chars): return np.isin(s.t, list(chars)).astype(float)
    def warp(s, m, amp=.35, blur=.28, seed=1):
        """organic edges: sample the tile mask through a noise-warped lookup, then soften (metres)"""
        f = s.up(m); yy, xx = np.mgrid[0:s.H, 0:s.W].astype(float); dx = s.noise(1.7, seed) * amp / CELL; dy = s.noise(1.7, seed + 50) * amp / CELL; g = nd.map_coordinates(f, [yy + dy, xx + dx], order=0, mode='nearest'); return nd.gaussian_filter(g, blur / CELL)
    def trail(s, chars, keep=.46, seed=1):
        """paths: rounded, wandering, varying width"""
        free = nd.gaussian_filter(1 - ss(0, 1, nd.gaussian_filter(s.up(nd.binary_dilation(np.isin(s.t, list('=GDHRc#iIVQSxC')), iterations=1) * 1.), .8 / CELL)), .5 / CELL)      # wander freely in the open, line up at doors, gates and bridges
        f = s.up(s.mask(chars)); yy, xx = np.mgrid[0:s.H, 0:s.W].astype(float); a = (.35 + .95 * free) / CELL; f = nd.map_coordinates(f, [yy + a * s.noise(4.2, seed + 60), xx + a * s.noise(4.2, seed + 61)], order=1, mode='nearest'); f = nd.gaussian_filter(f, .80 / CELL); f = f + .20 * s.noise(2.2, seed) + .13 * s.noise(.8, seed + 3) + .06 * s.noise(.35, seed + 4, 2); return ss(keep - .24, keep + .20, f)
    def ruts(s, path_):
        """cart tracks: two worn lines that keep their distance from the edges of the road"""
        if s.id in ('cave', 'castle', 'grove'): return 0 * path_
        d = nd.distance_transform_edt(path_ > .5) * CELL; wide = nd.gaussian_filter(nd.grey_dilation(d, size=(2 * SUB + 1, 2 * SUB + 1)), 1.0 / CELL); o = np.where(wide > 1.9, 1.35, wide * .52) + .10 * s.noise(2.6, 71); k = np.exp(-((d - o) / .115) ** 2) * ss(.55, .85, wide); return k * (.55 + .45 * ss(-.6, .3, s.noise(1.9, 72)))
    # ---------------------------------------------------------------- terrain
    def terrain(s):
        if s.id.startswith('r_'): return s.roomfloor()
        S = s; up = s.up; n1, n2, n3 = s.noise(6, 1), s.noise(1.6, 2), s.noise(.55, 3, 2); solid = s.mask('TPm'); wat = s.mask('~='); cl = s.mask('mW'); tr = s.mask('TPb')
        walk = 1 - np.clip(solid + s.mask('cC#HR'), 0, 1)
        h = .10 * n1 * (1 - up(s.mask('SFeqnc#HR'))) ; din = nd.distance_transform_edt(up(tr) > .5) * CELL; h += ss(0, 3.2, din + .4 * n2) * .75 + ss(2.5, 9, din) * .9
        path_ = s.trail(',='); h -= .08 * path_; h -= .035 * s.ruts(path_)
        # visibility cap: things south of walkable ground may not rise above the camera ray
        th_ = np.isin(s.t, list('mWK')); th_[:, 1:-1] &= ~th_[:, :-2] & ~th_[:, 2:]; th_[:, [0, -1]] = 0; f = up(np.maximum(walk, th_)) > .5; dz = np.full((s.H, s.W), 1e3); cur = np.full(s.W, 1e3)
        for y in range(s.H): cur = np.where(f[y], 0, cur + CELL); dz[y] = cur      # distance to walkable ground to the north
        s.dz = dz; cap = .35 + dz * .62; cap = nd.gaussian_filter(np.minimum(cap, 60), 2)
        if cl.any():
            d = nd.distance_transform_edt(up(cl) > .5) * CELL + .45 * n2; k = .55 + .45 * ss(-1, 1, n1); wall = ss(0.05, 1.25, d) * 3.2 * (.8 + .35 * k) + ss(1.2, 3.0, d) * 1.7 * k + ss(3, 9, d) * 3.0; led = np.round((wall + .5 * n2) / 1.15) * 1.15; wall = wall * .62 + led * .38 * (wall > .3); mt = np.isin(s.t, list('mWK')); lr = np.zeros_like(mt); lr[:, 1:-1] = mt[:, 1:-1] & ~mt[:, :-2] & ~mt[:, 2:]; ud = np.zeros_like(mt); ud[1:-1] = mt[1:-1] & ~mt[:-2] & ~mt[2:]; s.thint = lr | ud; thin = np.clip(nd.gaussian_filter(up(s.thint * 1.), 1.6) * 1.6, 0, 1); wall = wall * (1 - thin) + (ss(.0, .7, d) * .5 + .08 * n2) * thin; s.thin = thin; h = np.where(up(cl) > .5, np.minimum(wall, cap) + .10 * n3 * ss(.2, 1, d), h)
        h = np.minimum(h, np.maximum(cap, .5))
        if (s.t == 'W').any():      # a channel for the waterfall, in two steps
            ys, xs = np.nonzero(s.t == 'W'); x0, x1, z0, z1 = (xs.min() - M) * T, (xs.max() + 1 - M) * T, (ys.min() - M) * T, (ys.max() + 1 - M) * T; X, Z = np.meshgrid((np.arange(s.W) + .5) * CELL - M * T, (np.arange(s.H) + .5) * CELL - M * T); prof = np.interp(Z, [z0 - 9, z0 - 1.2, z0 - .5, z0 - .1, z0 + .9, z0 + 1.4, z1 - .35, z1 + .4], [6.2, 5.6, 5.3, 4.6, 2.75, 2.45, .2, -.9]); xc = (x0 + x1) / 2 + .35 * np.sin(Z * .9); hw = (x1 - x0) / 2 * (.72 + .10 * ss(z0, z1, Z)); k = ss(1.0, .0, np.abs(X - xc) - hw + .25 * n3) * ss(z0 - 9, z0 - 6, Z) * ss(z1 + .5, z1 - .2, Z); h = h * (1 - k) + (prof - .10 + .10 * n3) * k; bank = np.exp(-((np.abs(X - xc) - hw - 1.0) / .55) ** 2) * ss(z0 - 8, z0 - 5, Z) * ss(z1 + .4, z1 - .6, Z); h += bank * (np.maximum(prof + .55 - h, 0)); s.fallr = [round(float(q), 3) for q in (x0, z0, x1, z1)]
        if wat.any():
            ws = s.warp(wat, .30, .34, 7); dw = nd.distance_transform_edt(ws > .5) * CELL; bed = -.42 - .55 * ss(.1, 1.8, dw) - .12 * n2; b = ss(.12, .78, ws); h = h * (1 - b) + bed * b + .05 * n3 * b; s.ws = ws
        else: s.ws = np.zeros((s.H, s.W))
        if (s.t == 'p').any(): b = nd.gaussian_filter(up(s.mask('p')), .12 / CELL); s.pad = b; h = h * (1 - b) + (-.33 + .03 * n3) * b; h += .13 * np.clip(1 - np.abs(b - .5) * 2.4, 0, 1)
        ins = np.isin(s.t, list('tUCKX')) * (s.id == 'castle'); fl = nd.gaussian_filter(np.maximum(up(s.mask('SFeqnDcG#')), up(ins * 1.)), 1.0); h = h * (1 - np.clip(fl * 1.4, 0, 1)); h += .012 * n3 * (1 - np.clip(fl * 2, 0, 1)); 
        lv = np.array([s.lvl((i + .5) / SUB - M) if 0 <= i / SUB - M < s.h else s.lvl(-1 if i / SUB < M else 99) for i in range(s.H)])[:, None]; inside = nd.gaussian_filter(up(s.mask('cFeqntUCKX')), 2) if s.id == 'castle' else 1; h = h + lv * inside; s.hgt = nd.gaussian_filter(h, .7) if not cl.any() else h; s.walkh()
        if s.id in ('castle', 'fortress'):      # under wooden floors the ground stays well below the boards, so that no moss shows at the foot of a wall
            rm = np.isin(s.t, list('cFeqntUCKX')) if s.id == 'castle' else np.isin(s.t, list('cFentUCkKX')) & ((np.arange(s.t.shape[0]) - M)[:, None] < 14); rm = nd.maximum_filter(up(rm * 1.), 5) > .5; low = nd.minimum_filter1d(np.repeat(lv, s.W, 1), 7, axis=0) - .14; s.hgt = np.where(rm, np.minimum(s.hgt, low), s.hgt)
    def roomfloor(s):
        import rooms; up = s.up; n2, n3 = s.noise(1.6, 2), s.noise(.45, 3, 2); r = np.zeros(s.t.shape); r[M:M + s.h, M:M + s.w] = [[c in 'FN' for c in q] for q in s.rows]; ra = up(r); d = up(np.pad(np.array([[c == ',' for c in q] for q in s.rows]) * 1., M)); e = nd.gaussian_filter(d, 2.)
        s.dz = np.zeros((s.H, s.W)); s.ws = np.zeros((s.H, s.W)); s.hgt = np.where(ra > .5, -.10, 0.) + .012 * n3 * e + .010 * n2 * e; s.hgt = np.minimum(s.hgt, .024); s.wlk = np.maximum(s.hgt, 0) + nd.gaussian_filter(nd.maximum_filter(ra, 3) * (rooms.FL + .02), 1.1)
    def walkh(s):
        w = s.hgt.copy(); xs = (np.arange(s.W) + .5) * CELL - M * T; zs = (np.arange(s.H) + .5) * CELL - M * T
        import arch
        for x0, y0, x1, y1 in arch.regions(np.array([list(q) for q in s.rows]), '=', 0, 0):
            hor = s.rows[y0][x0 - 1] == ','; L = ((x1 - x0) if hor else (y1 - y0)) * T + 1.9; W = ((y1 - y0) if hor else (x1 - x0)) * T + .3; cx, cz = (x0 + x1) / 2 * T, (y0 + y1) / 2 * T; X, Z = np.meshgrid(xs - cx, zs - cz); a, c = (X, Z) if hor else (Z, X); f = .14 + .26 * (1 - (2 * a / L) ** 2); on = (np.abs(a) < L / 2) & (np.abs(c) < W / 2); w = np.where(on, np.maximum(w, f), w)
        if s.id in ('castle', 'fortress'): w = np.where(s.up(np.isin(s.t, list('n'))) > .5, w + .18, w)
        s.wlk = w
    def splat(s):
        th = s.th; up = s.up; W = {}; n1, n2, n3 = s.noise(4.5, 11), s.noise(1.3, 12), s.noise(9, 13); add = lambda n, w: W.__setitem__(n, W.get(n, 0) + np.clip(w, 0, None))
        path_ = s.trail(',=') if s.id != 'cave' else s.up(s.mask('0')); burn = s.warp((np.isin(s.tg, ['a']) | (s.t == 'x')) * 1., .8, .7, 3); grav = s.warp((np.isin(s.tg, ['z']) | np.isin(s.t, list('Ii'))) * 1., .16, .10, 4)
        if s.id == 'grove':      # raked gravel round the stele and before the shrine, everything else is moss
            X, Z = np.meshgrid((np.arange(n1.shape[1]) + .5) * CELL - M * T, (np.arange(n1.shape[0]) + .5) * CELL - M * T); d = np.hypot((X - 13.5 * T) / 1.12, Z - 10.62 * T); yd = np.maximum(np.abs(X - 13.5 * T) - 4.9, np.abs(Z - 5.75 * T) - .8); grav = np.maximum(ss(2.35, 1.95, d + .22 * n2 + .10 * s.noise(.5, 77)), ss(.4, 0., yd + .3 * n2))
        stone = nd.gaussian_filter(up((np.isin(s.tg, ['S']) | (np.isin(s.t, list('cRHG')) & (s.id == 'fortress'))) * 1.), 1); rock = np.zeros_like(n1); wood = s.warp(s.mask('TPb'), .7, .8, 5); wet = ss(.02, .5, s.ws); pad = getattr(s, 'pad', 0)
        gy, gx = np.gradient(s.hgt, CELL); sl = np.hypot(gx, gy); rock = ss(.75, 1.35, sl) * (up(s.mask('mW')) > 0) if (s.t == 'm').any() else 0 * n1; rock = nd.gaussian_filter(rock, 1.2)
        cover = np.clip(path_ + burn + grav + stone + pad, 0, 1); base = (1 - cover) * (1 - wood); b0, b1, b2 = th['base']; a1 = ss(-.1, .75, n1 + .3 * n2); a2 = ss(.25, .9, n3 * .7 + .5 * n2) * (1 - a1 * .5); add(b0, base * (1 - np.clip(a1 + a2, 0, 1))); add(b1, base * a1 * (1 - a2 * .5)); add(b2, base * a2)
        wl = th['wood']; k = ss(-.2, .8, n1 - .3 * n2); add(wl[0], wood * (1 - cover) * (1 - k * .75)); add(wl[-1], wood * (1 - cover) * k * .75)
        edge = np.clip(1 - np.abs(path_ - .5) * 2, 0, 1); p2 = th.get('path2', 'mud'); v = ss(-.15, .8, n2 * .8 + n1 * .5) * .75; add(th['path'], path_ * (1 - .35 * edge) * (1 - v) + edge * .15); add(p2, path_ * (1 - .35 * edge) * v + edge * .10); 
        if s.id in ('town', 'village', 'pass', 'fortress', 'otogi'):      # bare earth where feet pass every day: doorsteps, the well, between the houses
            near = nd.gaussian_filter(s.up((np.isin(s.t, list('HRDuKt')) | (nd.binary_dilation(np.isin(s.t, list('D')), iterations=2))) * 1.), 1.5 / CELL); yard = ss(.10, .42, near + .16 * s.noise(1.5, 73) + .05 * s.noise(.5, 74)) * (1 - path_) * (.85 if s.id == 'town' else .5); yard = s.trodden(yard, path_) if s.id == 'town' else yard; base = base * (1 - yard); [W.__setitem__(k_, W[k_] * (1 - yard)) for k_ in (b0, b1, b2) if k_ in W]; add(th['path'], yard * .62); add('mud', yard * .38); s.yard = yard
        rt = s.ruts(path_); add('mud', path_ * rt * 1.6)
        if 'leaves' in W: add('leaves', path_ * ss(.35, 1.0, n1 + .4 * n2) * .8)
        if burn.max() > 0: add('burn', burn)
        s.grav_ = grav
        if grav.max() > 0: add('gravel', grav)
        if stone.max() > 0 and s.id == 'fortress': v = ss(-.35, .7, n1 + .5 * n2); add('mud', stone * (1 - v)); add('dirt', stone * v * .8); add('gravel', stone * v * ss(-.1, .9, s.noise(.9, 31)) * .55)
        elif stone.max() > 0: add('cobble', stone)
        if np.max(pad) > 0: add('mud', pad * .3); add('litter', pad * .7)
        if s.id == 'cave': add('dirt', up(s.mask(',')) * .4 * (1 + n1))
        tot = sum(W.values()) + 1e-6; W = {k: v / tot * (1 - rock) for k, v in W.items()}
        if np.max(rock) > 0: W['rock'] = rock
        if wet.max() > 0: W = {k: v * (1 - wet) for k, v in W.items()}; W['river'] = wet
        order = sorted(W, key=lambda k: -W[k].sum())[:8]; tot = sum(W[k] for k in order) + 1e-6; s.layers = order; s.wt = np.stack([W[k] / tot for k in order] + [np.zeros_like(n1)] * (8 - len(order)), -1); s.path_ = path_
        # grass density: off paths, off stone, thinner under trees and near water edge
        g = th['grass'] * (1 - ss(.22, .80, path_ + .22 * s.noise(.5, 15, 2))) * (1 - np.clip(burn * 1.3 + grav + stone * (2 if s.id != 'fortress' else .72) + pad * 3 + rock * 2 + wet * 3, 0, 1)) * (.35 + .65 * ss(-.5, .7, n1 + .35 * n2)) * (1 - .45 * wood); vg = ss(.05, .3, path_) * (1 - ss(.75, 1.0, path_)); weed = ss(.35, 1.0, s.noise(.8, 16, 2)); g = np.maximum(g, th['grass'] * weed * (vg * .75 + .16 * path_) * (1 - np.clip(burn * 1.3 + grav + stone * 2 + pad * 3 + rock * 2 + wet * 3, 0, 1))); g = g * (1 - .92 * ss(.15, .75, getattr(s, 'yard', 0) * np.ones_like(g))); tall = s.warp(s.mask('"'), .5, .4, 9); block = nd.gaussian_filter(up((ins_ := np.isin(s.t, list('tUCKX')) & (s.id == 'castle')) * 1.) + up(s.mask('FeqncDG#HRC' + ('' if s.id == 'fortress' else 'S'))), 1); s.gr = np.clip(np.maximum(g, tall * .95) * (1 - np.clip(block * 1.6, 0, 1)), 0, 1); s.tall = tall; s.wood = wood
    def trodden(s, yard, path_):
        """a market town in the dry weeks: earth from wall to wall, grass only where nobody has a reason to walk"""
        X, Z = np.meshgrid((np.arange(s.W) + .5) * CELL / T - M, (np.arange(s.H) + .5) * CELL / T - M); n = .9 * s.noise(2.6, 75) + .45 * s.noise(.8, 76); box = lambda x0, z0, x1, z1: np.minimum.reduce([X - x0, x1 - X, Z - z0, z1 - Z])
        k = ss(-.4, 1.3, np.maximum(box(3.2, 4.2, 36.6, 19.2), box(18.0, .6, 24.4, 27)) - .55 + n); k *= 1 - ss(-.2, .7, np.maximum(box(3.2, 18.8, 9.8, 24.2), box(25.2, 19.8, 36.4, 24.2)) + .3 * n)
        return np.maximum(yard, k * (1 - path_) * .96)
    # ---------------------------------------------------------------- vegetation
    def hat(s, x, z): return float(nd.map_coordinates(s.hgt, [[(z / T + M) * SUB - .5], [(x / T + M) * SUB - .5]], order=1, mode='nearest')[0])
    def smp(s, a, x, z): return a[min(max(int((z / T + M) * SUB), 0), s.H - 1), min(max(int((x / T + M) * SUB), 0), s.W - 1)]
    def put(s, kind, x, z, y=None, rot=None, sc=1.0, tint=None, tilt=(0, 0)):
        r = s.r; y = s.hat(x, z) if y is None else y; rot = r.uniform(0, math.tau) if rot is None else rot; tint = r.uniform(0, 1) if tint is None else tint; s.inst.setdefault(kind, []).append((x, y, z, rot, sc, tint, tilt[0], tilt[1]))
    def poisson(s, chars, rad, k=14, inset=.0, allow=None):
        """jittered blue-noise points inside tiles of `chars`"""
        ys, xs = np.nonzero(np.isin(s.t, list(chars))); r = s.r; P = []; g = {}
        cand = [(xs[i], ys[i]) for i in range(len(xs)) for _ in range(k)]; r.shuffle(cand)
        for cx, cy in cand:
            x, z = (cx - M + r.rand()) * T, (cy - M + r.rand()) * T; q = (int(x // rad), int(z // rad))
            if any((x - a) ** 2 + (z - b) ** 2 < rad * rad for i in (-2, -1, 0, 1, 2) for j in (-2, -1, 0, 1, 2) for a, b in g.get((q[0] + i, q[1] + j), ())): continue
            if allow and not allow(x, z): continue
            g.setdefault(q, []).append((x, z)); P.append((x, z))
        return P
    def pick(s, mix): return mix[np.searchsorted(np.cumsum([m[1] for m in mix]) / sum(m[1] for m in mix), s.r.rand())][0]
    def vegetation(s):
        r = s.r; th = s.th; tn = lambda x, z: s.t[min(max(int(math.floor(z / T)) + M, 0), s.t.shape[0] - 1), min(max(int(math.floor(x / T)) + M, 0), s.t.shape[1] - 1)]
        def southgap(x, z): return float(s.smp(s.dz, x, z))
        def tree(kind, x, z, sc=1.0):
            g = southgap(x, z); v = r.randint(NV[kind]); hmax = 3.3 + g * 1.25       # keep crowns south of the play area low
            H = {'cedar': (10.5, 9.2, 12, 6.2), 'pine': (6.5, 5.4, 7.6), 'momiji': (5.6, 4.8), 'oak': (6.4, 5.4), 'green': (5.6,), 'sakura': (5.4, 4.8), 'bamboo': (7.5, 6.6, 8.2), 'dead': (5.2, 4.4)}[kind]
            if kind == 'cedar' and hmax < 6.4: v = 3
            k = min(sc * r.uniform(.82, 1.12), max(.5, hmax / H[v])); 
            if k < .52 and kind != 'cedar': return s.put('shrub%d' % r.randint(2), x, z, sc=r.uniform(.8, 1.3))
            s.put(f'{kind}{v}', x, z, sc=k, tilt=(r.normal(0, .02), r.normal(0, .02))); R = {'cedar': 1.5, 'pine': 1.6}.get(kind, 1.9) * k; kind in ('momiji', 'oak', 'sakura', 'green') and s.fall.append((x, z, R * (.5 if kind == 'green' else 1.))); s.occ.append((x, s.hat(x, z) + H[v] * k * .62, z, R))
        if th['trees']:
            for x, z in s.poisson('T', 1.75): tree(s.pick(th['trees']), x, z)
            for x, z in s.poisson('P', 1.9): tree('pine', x, z)
        for x, z in s.poisson('b', .95): tree('bamboo', x, z)
        for ch, kd in (('h', 'sakura' if s.id == 'spring' else 'momiji'), ('v', 'dead')):
            for y, x in zip(*np.nonzero(s.t == ch)):
                X, Z = (x - M + .5) * T, (y - M + .5) * T; v = r.randint(NV[kd]); s.put(f'{kd}{v}', X, Z, sc=1.32 if kd == 'momiji' else 1.12); kd == 'sakura' and s.fall.append((X, Z, 2.6)); s.occ.append((X, 3.4, Z, 2.0 if ch == 'h' else .5))
        # cliff tops: pines and shrubs clinging to ledges
        if (s.t == 'm').any() and s.id not in ('cave',):
            gy, gx = np.gradient(s.hgt, CELL); sl = np.hypot(gx, gy); s.sl = sl
            far = nd.distance_transform_edt(~np.isin(s.t, list('cFe'))) if s.id == 'castle' else np.full(s.t.shape, 99.); tf = lambda x, z: far[min(max(int(math.floor(z / T)) + M, 0), s.t.shape[0] - 1), min(max(int(math.floor(x / T)) + M, 0), s.t.shape[1] - 1)]
            for x, z in s.poisson('m', 1.7, 8, allow=lambda x, z: s.smp(sl, x, z) < .9 and s.hat(x, z) > 1.0 and tf(x, z) > 2.5): (tree('pine', x, z, .85) if r.rand() < .62 else tree('momiji', x, z, .8) if s.id in ('pass', 'otogi') and r.rand() < .5 else s.put('shrub%d' % r.randint(2), x, z, sc=r.uniform(.9, 1.5)))
        # undergrowth on the forest edge and inside
        if th['grass'] > 0:
            ed = np.clip(1 - np.abs(s.wood - .5) * 2, 0, 1); fe = s.noise(3.1, 89, 2)
            lone = .035 if s.id in ('town', 'village', 'spring') else .07      # clearings stay mostly open; stones gather along the wood's edge in families
            for x, z in s.poisson('TPb.f"', .85, 10, allow=lambda x, z: r.rand() < lone + .78 * s.smp(ed, x, z) and s.smp(s.path_, x, z) < .15 and (s.id != 'town' or s.smp(s.yard, x, z) < .45) and s.smp(s.ws, x, z) < .1):
                q = r.rand(); ek = s.smp(ed, x, z)
                if q >= .80 and ek > .3:
                    k_ = r.uniform(.4, .8); s.put('rs%d' % r.randint(7), x, z, y=s.hat(x, z) - .08, sc=k_)
                    for _ in range(r.randint(1, 4)): a_ = r.uniform(0, math.tau); s.put('rs%d' % r.randint(7), x + math.cos(a_) * k_ * r.uniform(.55, .95), z + math.sin(a_) * k_ * r.uniform(.5, .8), y=s.hat(x, z) - .04, sc=k_ * r.uniform(.22, .5))
                elif q >= .5: s.put('shrub%d' % r.randint(2), x, z, sc=r.uniform(.55, 1.25))
                elif s.smp(fe, x, z) > .15:
                    for j_ in range(r.randint(2, 6)): s.put('fern%d' % r.randint(2), x + r.normal(0, .55) * (j_ > 0), z + r.normal(0, .40) * (j_ > 0), sc=r.uniform(.35, .75) if j_ else r.uniform(.8, 1.25), tilt=(r.normal(0, .2), r.normal(0, .2)))
            fd = s.noise(2.6, 88, 2)      # ferns keep company: drifts of them, and then none
            for x, z in s.poisson('TPb', .95, 9, allow=lambda x, z: s.smp(fd, x, z) > .10): s.put('fern%d' % r.randint(2), x, z, sc=r.uniform(.45, 1.35), tilt=(r.normal(0, .16), r.normal(0, .16)))
        if s.id != 'cave' and not s.id.startswith('r_'):      # gravel and stones kicked to the side of the road
            for x, z in s.poisson(',.az', .42, 12, allow=lambda x, z: r.rand() < .55 * math.exp(-((s.smp(s.path_, x, z) - .45) / .22) ** 2) + .03): s.put('rs%d' % r.randint(7), x, z, sc=float(np.clip(r.lognormal(-2.3, .45), .05, .3)), tint=r.uniform(.2, .8))
        if (s.t == 'z').any() and s.id == 'grove':
            for x, z in s.poisson('z.,g', .24, 60, allow=lambda x, z: abs(s.smp(s.grav_, x, z) - .42) < .16): s.put('rs%d' % r.randint(7), x, z, y=s.hat(x, z) - .03, sc=r.uniform(.13, .21), tint=r.uniform(.3, .8))
        for x, z in s.poisson('"', .62, 24): s.put('susuki0', x, z, sc=r.uniform(.75, 1.15))
        if s.id == 'otogi':      # the pass is silver with pampas in autumn: drifts of it, open lanes between
            f = s.noise(3.6, 61, 3); keep = lambda x, z: s.smp(f, x, z) > .30 and s.smp(s.path_, x, z) < .12 and tn(x, z) in '."' and tn(x, z - .9) in '."TPm,' and tn(x, z + 1.0) not in 'HRDjgCl'
            for x, z in s.poisson('.', .80, 14, allow=keep): s.put('susuki0', x, z, sc=r.uniform(.55, .60 + .55 * min(1, max(0, (s.smp(f, x, z) - .30) * 2.2))))
        if s.ws.max() > 0:       # stones in and along the water
            e = np.clip(1 - np.abs(s.ws - .45) * 3.2, 0, 1)
            gy, gx = np.gradient(s.ws, CELL); wsm = nd.gaussian_filter(s.ws, 5); gy, gx = np.gradient(wsm, CELL); ok = lambda x, z: tn(x, z) != '=' and tn(x, z + 1.6) != '=' and tn(x, z - 1.6) != '=' and s.smp(s.path_, x, z) < .2; rs = lambda x, z, k, sink: ok(x, z) and s.put('rs%d' % r.randint(7), x, z, y=s.hat(x, z) - sink * k, sc=k, tint=float(np.clip(.25 + r.normal(0, .12), 0, .6)), tilt=(r.normal(0, .12), r.normal(0, .12)))
            for x, z in s.poisson('~.",f', 4.4, 60, allow=lambda x, z: s.smp(e, x, z) > .45 and r.rand() < .85):      # a boulder the flood could not move, what it stopped, and what that stopped in turn
                n_ = math.hypot(s.smp(gx, x, z), s.smp(gy, x, z)) + 1e-6; tx, tz = -s.smp(gy, x, z) / n_, s.smp(gx, x, z) / n_; K = r.uniform(.95, 1.45); rs(x, z, K, .38); sd = r.choice((-1, 1))
                for _ in range(r.randint(2, 5)): u, v = sd * abs(r.normal(.75, .45)) * K, r.normal(0, .42); rs(x + tx * u - tz * v, z + tz * u + tx * v, K * r.uniform(.32, .58), .30)
                for _ in range(r.randint(10, 22)): u, v = sd * r.normal(.9, 1.0) * K, r.normal(0, .55); rs(x + tx * u - tz * v, z + tz * u + tx * v, float(np.clip(r.lognormal(-1.75, .45), .08, .40)), .25)
            dr = s.noise(3.4, 92, 2)
            for x, z in s.poisson('~.",f', .34, 40, allow=lambda x, z: r.rand() < 1.3 * s.smp(e, x, z) * ss(.05, .75, s.smp(dr, x, z))): rs(x, z, float(np.clip(r.lognormal(-1.95, .42), .07, .32)), .25)      # shingle, in bars and not all along
            for x, z in s.poisson('.",f' if s.id != 'cave' else '?', .55, 30, allow=lambda x, z: .06 < s.smp(s.ws, x, z) < .42 and s.smp(dr, x, z) < -.15 and s.smp(s.path_, x, z) < .1 and ok(x, z)): s.put('susuki0', x, z, sc=r.uniform(.42, .72))      # reeds where the bank is soft
            for x, z in s.poisson('~', 5.5, 10, allow=lambda x, z: s.smp(s.ws, x, z) > .8 and r.rand() < .5): rs(x, z, r.uniform(.7, 1.1), .22); rs(x + r.normal(0, .8), z + r.normal(0, .5), r.uniform(.3, .5), .2)
        for y, x in zip(*np.nonzero(s.t == 'r')): X, Z = (x - M + .5) * T, (y - M + .5) * T; s.put('rk%d' % r.randint(6), X, Z, y=s.hat(X, Z) - .22, sc=r.uniform(.66, .8)); [s.put('rs%d' % r.randint(7), X + r.normal(0, .7), Z + r.normal(0, .5), sc=r.uniform(.25, .5)) for _ in range(2)]
        if (s.t == 'm').any():   # scanned rock dressing at the foot and on the face of the cliffs
            e = nd.distance_transform_edt(s.up(s.mask('mW')) > .5) * CELL; key = nd.distance_transform_edt(~(s.up(np.isin(s.t, list('CDQKV_UlLti'))) > .5)) * CELL; big = [f'rk{i}' for i in range(6)] + ['bo0']
            for x, z in s.poisson('m', 1.25, 16, allow=lambda x, z: .15 < s.smp(e, x, z) < 1.6 and s.smp(s.dz, x, z) > .1 and (s.id != 'castle' or tf(x, z) > 1.5) and tn(x, z) != 'W' and tn(x, z + 1.0) not in 'WQ'): d = s.smp(e, x, z); q = min(1, (d + .5) / 1.15) * min(1, max(.3, (s.smp(key, x, z) - .15) / 1.7)); s.put(str(r.choice(big)), x, z, y=s.hat(x, z) - .75 * q, sc=r.uniform(.75, 1.25) * q * (1 if southgap(x, z) > 2.5 else .55), tilt=(r.normal(0, .25), r.normal(0, .25)))
            if s.id == 'cave':       # one-tile walls are piled boulders, not a terrain fold
                for y, x in zip(*np.nonzero(s.thint & (s.t == 'm'))):
                    X, Z = (x - M + .5) * T, (y - M + .5) * T
                    [s.put('rk%d' % r.randint(6), X + r.normal(0, .12), Z + dz, y=s.hat(X, Z) - .45, sc=r.uniform(.72, .9), tilt=(r.normal(0, .15), r.normal(0, .15))) for dz in (-.4, .4)]; s.put('rs%d' % r.randint(7), X + r.choice((-.75, .75)), Z + r.uniform(-.6, .6), sc=r.uniform(.3, .55))
    # ---------------------------------------------------------------- sky visibility
    def ao(s, extra=None, rays=48):
        """embree hemisphere occlusion on a 0.4 m grid (terrain + crowns + buildings)"""
        import trimesh; from trimesh.ray.ray_pyembree import RayMeshIntersector
        st = 2; hg = s.hgt[::st, ::st]; ny, nx = hg.shape; gx, gz = np.meshgrid((np.arange(nx) * st + .5) * CELL - M * T, (np.arange(ny) * st + .5) * CELL - M * T); P = np.stack([gx, hg, gz], -1).reshape(-1, 3); idx = np.arange(nx * ny).reshape(ny, nx); a, b, c, d = idx[:-1, :-1].ravel(), idx[:-1, 1:].ravel(), idx[1:, :-1].ravel(), idx[1:, 1:].ravel(); F = np.r_[np.c_[a, c, b], np.c_[b, c, d]]; ms = [trimesh.Trimesh(P, F, process=False)]
        ico = trimesh.creation.icosphere(1); crowns = [trimesh.Trimesh(ico.vertices * [R, R * .8, R] + [x, y, z], ico.faces, process=False) for x, y, z, R in s.occ]
        if extra is not None and len(extra[1]): ms.append(trimesh.Trimesh(extra[0], extra[1], process=False))
        hard = RayMeshIntersector(trimesh.util.concatenate(ms)); soft = RayMeshIntersector(trimesh.util.concatenate(crowns)) if crowns else None
        r = np.random.RandomState(1); u = (np.arange(rays) + .5) / rays; ph = np.arange(rays) * 2.39996; el = np.arcsin(np.sqrt(u)); D = np.c_[np.cos(ph) * np.cos(el), np.sin(el), np.sin(ph) * np.cos(el)]; acc = np.zeros(len(P))
        for k in range(rays): dd = np.tile(D[k], (len(P), 1)); hh = hard.intersects_any(P + [0, .06, 0], dd); v = 1.0 * ~hh; v = v * np.where(soft.intersects_any(P + [0, .06, 0], dd), .42, 1) if soft else v; acc += v
        s.sky = nd.gaussian_filter((acc / rays).reshape(ny, nx), .6); s.hard = hard; return s.sky
    def write(s, out):
        pk = Pack(); e = pk.meta; ny, nx = s.hgt[::2, ::2].shape; e['map'] = dict(id=s.id, w=s.w, h=s.h, tile=T, margin=M, layers=[GL[n] for n in s.layers], grid=[nx, ny], fine=[s.W, s.H]); lo, hi = float(s.hgt.min()), float(s.hgt.max()); e['map']['hr'] = [lo, hi]
        lo2, hi2 = float(s.wlk.min()), float(s.wlk.max()) + 1e-3; e['map']['wr'] = [lo2, hi2]; e['wlk'] = pk.arr(np.round((s.wlk[::2, ::2] - lo2) / (hi2 - lo2) * 65535), 'u2'); e['hgt'] = pk.arr(np.round((s.hgt[::2, ::2] - lo) / (hi - lo) * 65535), 'u2'); wt = np.round(s.wt * 255); e['w0'] = pk.arr(wt[..., :4], 'u1', 4); e['w1'] = pk.arr(wt[..., 4:], 'u1', 4)
        sky = s.sky * (1 - .55 * np.clip(getattr(s, 'pad', 0 * s.ws)[::2, ::2], 0, 1)); misc = np.stack([np.clip(sky, 0, 1) * 255, s.gr[::2, ::2] * 255, np.clip(s.tall[::2, ::2], 0, 1) * 255, np.clip(s.ws[::2, ::2], 0, 1) * 255], -1); e['misc'] = pk.arr(np.round(misc), 'u1', 4)
        
        lf = np.zeros((s.H, s.W)); zz, xx = (np.arange(s.H) + .5) * CELL - M * T, (np.arange(s.W) + .5) * CELL - M * T
        for x, z, R in s.fall: lf += R / 1.9 * np.outer(np.exp(-((zz - z - .5) / (R * 1.15)) ** 2), np.exp(-((xx - x - .8) / (R * 1.35)) ** 2))
        lf = np.clip(lf, 0, 1.2) * (.45 + .9 * ss(-.4, .9, s.noise(1.1, 21))) + (.10 * ss(.2, 1, s.noise(2.5, 22)) if s.fall else 0); lf *= 1 - np.clip(nd.gaussian_filter(s.up(s.mask('HR#cFenDG=')), 1) * 1.5 + s.ws * 3, 0, 1); e['leaf'] = pk.arr(np.round(np.clip(lf, 0, 1)[::2, ::2] * 255), 'u1')
        e['inst'] = {k: [pk.arr(np.array(v, np.float32), 'f4', 8), len(v)] for k, v in s.inst.items()}; e['lights'] = s.lights; e['fall'] = getattr(s, 'fallr', None); e['emit'] = s.emit; e['props'] = s.props; e['roofs'] = s.roofs
        if getattr(s, 'static', None): s.static(pk)
        os.makedirs(out, exist_ok=True); pk.write(f'{out}/{s.id}.kgp'); print(s.id, 'layers', s.layers, 'inst', {k: len(v) for k, v in s.inst.items()}, os.path.getsize(f'{out}/{s.id}.kgp') // 1024, 'KB')
def bake(mid, rows, out):
    t = time.time(); b = Baker(mid, rows); b.terrain(); b.splat(); b.vegetation(); ex = None
    import arch; ex = arch.dress(b)
    b.ao(ex); b.write(out); print(round(time.time() - t, 1), 's'); return b
if __name__ == '__main__':
    M_ = json.load(open(sys.argv[1])); [bake(i, [re.sub(r'(.)(%+)', lambda q: q[1] * (1 + len(q[2])), r) for r in M_[i]['rows']], sys.argv[2]) for i in (sys.argv[3:] or TH)]

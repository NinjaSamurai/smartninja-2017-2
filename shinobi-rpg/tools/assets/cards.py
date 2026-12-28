"""Paints foliage 'bough cards' (albedo+alpha, tangent normal + occlusion) from scanned twigs (Poly Haven, CC0) and procedural leaves."""
import numpy as np, cv2, math, os, sys
PH = os.environ.get('KG_EXT', '/home/user/ext') + '/ph'
cv2.setNumThreads(1)
SS = 1024; OUT = 512; TAU = math.tau
def lin(h): c = np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)]) / 255.0; return c
class Card:
    def __init__(s): s.c = np.zeros((SS, SS, 3), np.float32); s.a = np.zeros((SS, SS), np.float32); s.n = np.zeros((SS, SS, 3), np.float32); s.n[..., 2] = 1; s.o = np.ones((SS, SS), np.float32)
    def shade(s, m, k=.35, r=9, dx=5, dy=9):
        """soft contact shadow of mask m on everything already painted"""
        b = cv2.GaussianBlur(m, (0, 0), r); b = np.roll(b, (dy, dx), (0, 1)); s.c *= (1 - k * b)[..., None]; s.o *= 1 - k * .8 * b
    def poly(s, pts, col, nrm, k=0, vein=None, col2=None):
        x0, y0 = np.floor(pts.min(0)).astype(int) - 2; x1, y1 = np.ceil(pts.max(0)).astype(int) + 3; x0, y0 = max(x0, 0), max(y0, 0); x1, y1 = min(x1, SS), min(y1, SS)
        if x1 - x0 < 2 or y1 - y0 < 2: return
        m = np.zeros((y1 - y0, x1 - x0), np.uint8); cv2.fillPoly(m, [np.round((pts - [x0, y0]) * 16).astype(np.int32)], 255, cv2.LINE_AA, 4); m = m.astype(np.float32) / 255; M = m[..., None]
        C = np.broadcast_to(np.asarray(col, np.float32), M.shape[:2] + (3,)).copy()
        if vein is not None:
            a, b = vein; yy, xx = np.mgrid[y0:y1, x0:x1].astype(np.float32); d = b - a; L = np.hypot(*d) + 1e-6; sd = ((xx - a[0]) * d[1] - (yy - a[1]) * d[0]) / L; t = ((xx - a[0]) * d[0] + (yy - a[1]) * d[1]) / L ** 2
            C *= (1 + .16 * np.exp(-(sd / 1.6) ** 2) + .10 * np.sign(sd))[..., None]
            if col2 is not None: w = np.clip(t, 0, 1)[..., None]; C = C * (1 - w * .6) + np.asarray(col2, np.float32) * w * .6
        sl = np.s_[y0:y1, x0:x1]; s.c[sl] = s.c[sl] * (1 - M) + C * M; s.n[sl] = s.n[sl] * (1 - M) + np.asarray(nrm, np.float32) * M; s.a[sl] = np.maximum(s.a[sl], m); s.o[sl] = s.o[sl] * (1 - m) + m
    def line(s, p, q, w0, w1, col, nz=.8):
        p, q = np.asarray(p, float), np.asarray(q, float); d = q - p; d /= np.hypot(*d) + 1e-6; n = np.array([-d[1], d[0]]); s.poly(np.array([p + n * w0 / 2, q + n * w1 / 2, q, p]), col, (n[0] * .6, -n[1] * .6, nz)); s.poly(np.array([p - n * w0 / 2, q - n * w1 / 2, q, p]), np.asarray(col) * .72, (-n[0] * .6, n[1] * .6, nz))
    def stamp(s, sp, x, y, rot, sc, tint=1.0, k=.4):
        """paste a sprite (rgb, a, n) with its stem base at (x, y); rot radians, 0 = up"""
        rgb, al, nr, bx, by = sp; h, w = al.shape; c, sn = math.cos(rot) * sc, math.sin(rot) * sc; cor = [(c * (u - bx) - sn * (v - by) + x, sn * (u - bx) + c * (v - by) + y) for u in (0, w) for v in (0, h)]
        x0 = max(0, int(min(q[0] for q in cor)) - 30); x1 = min(SS, int(max(q[0] for q in cor)) + 30); y0 = max(0, int(min(q[1] for q in cor)) - 30); y1 = min(SS, int(max(q[1] for q in cor)) + 30)
        if x1 - x0 < 4 or y1 - y0 < 4: return
        M = np.array([[c, -sn, x - x0 - c * bx + sn * by], [sn, c, y - y0 - sn * bx - c * by]], np.float32); sz = (x1 - x0, y1 - y0); W = lambda im: cv2.warpAffine(im, M, sz, flags=cv2.INTER_LINEAR)
        a, r, n = W(al), W(rgb), W(nr); cr, sr = math.cos(rot), math.sin(rot); n = np.stack([n[..., 0] * cr + n[..., 1] * sr, -n[..., 0] * sr + n[..., 1] * cr, n[..., 2]], -1); A = a[..., None]; q = np.s_[y0:y1, x0:x1]
        if k: b = np.roll(cv2.GaussianBlur(a, (0, 0), 8), (9, 5), (0, 1)); s.c[q] *= (1 - k * b)[..., None]; s.o[q] *= 1 - k * .8 * b
        s.c[q] = s.c[q] * (1 - A) + r * np.asarray(tint, np.float32) * A; s.n[q] = s.n[q] * (1 - A) + n * A; s.a[q] = np.maximum(s.a[q], a); s.o[q] = s.o[q] * (1 - a) + a
    def out(s):
        a = cv2.resize(s.a, (OUT, OUT), interpolation=cv2.INTER_AREA); f = lambda im: cv2.resize(im * s.a[..., None], (OUT, OUT), interpolation=cv2.INTER_AREA) / np.maximum(a, 1e-3)[..., None]
        c, n = f(s.c), f(s.n); o = cv2.resize(s.o, (OUT, OUT), interpolation=cv2.INTER_AREA)
        # bleed colours outward so mips stay clean
        m = (a > .05).astype(np.float32); C, N, M = c * m[..., None], n * m[..., None], m.copy()
        for r in (2, 5, 12, 30, 80): b = cv2.GaussianBlur(M, (0, 0), r); cc = cv2.GaussianBlur(C, (0, 0), r) / np.maximum(b, 1e-4)[..., None]; nn = cv2.GaussianBlur(N, (0, 0), r) / np.maximum(b, 1e-4)[..., None]; h = (M < .5) & (b > 1e-3); C[h] = cc[h]; N[h] = nn[h]; M[h] = 1
        N /= np.linalg.norm(N, axis=2, keepdims=True) + 1e-6; return np.clip(C, 0, 1), a, N, o

def twigs(asset, tex, region, thr=26, minarea=1500):
    import glob
    b = glob.glob(f'{PH}/*/{asset}/1k/textures/{tex}_diff_1k.jpg')[0]; im = cv2.imread(b)[..., ::-1].astype(np.float32) / 255; nr = cv2.imread(b.replace('diff', 'nor_gl'))[..., ::-1].astype(np.float32) / 127.5 - 1
    m = (im.max(2) * 255 > thr).astype(np.uint8); x0, y0, x1, y1 = region; mm = np.zeros_like(m); mm[y0:y1, x0:x1] = m[y0:y1, x0:x1]; mm = cv2.morphologyEx(mm, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)); k, lab, st, _ = cv2.connectedComponentsWithStats(mm); o = []
    for i in range(1, k):
        x, y, w, h, ar = st[i]
        if ar < minarea: continue
        sel = (lab[y:y + h, x:x + w] == i); a = cv2.GaussianBlur((sel & (m[y:y + h, x:x + w] > 0)).astype(np.float32), (0, 0), .7); ys, xs = np.nonzero(sel); by = ys.max(); bx = xs[ys > by - 6].mean(); o.append((im[y:y + h, x:x + w], a, nr[y:y + h, x:x + w], float(bx), float(by)))
    return o
def leaf(kind, L, W=None):
    """unit leaf outline, base at (0,0), growing to -y"""
    if kind == 'momiji':
        pts = []; lob = [(-2.25, .42), (-1.62, .72), (-.85, .95), (0, 1.08), (.85, .95), (1.62, .72), (2.25, .42)]
        for i, (a, r) in enumerate(lob):
            if i: b = (lob[i - 1][0] + a) / 2; pts.append((math.sin(b) * .30, -math.cos(b) * .30 - .18))
            for da, rr in ((-.13, .62), (0, 1), (.13, .62)): pts.append((math.sin(a + da) * r * rr, -math.cos(a + da) * r * rr - .18))
        pts.append((.03, .10)); pts.append((-.03, .10)); return np.array(pts) * L
    if kind == 'lance': t = np.linspace(0, 1, 9); w = np.sin(np.pi * t ** .6) * (W or .11); return np.concatenate([np.c_[w, -t], np.c_[-w, -t][::-1]]) * L
    if kind == 'ovate': t = np.linspace(0, 1, 10); w = np.sin(np.pi * t ** .72) ** .9 * (W or .30); return np.concatenate([np.c_[w, -t], np.c_[-w, -t][::-1]]) * L
    if kind == 'petal': t = np.linspace(0, 1, 8); w = np.sin(np.pi * t ** 1.2 * .93) * .36; w[-1] = .12; p = np.concatenate([np.c_[w, -t], np.array([[0, -.88]]), np.c_[-w, -t][::-1]]); return p * L
def put(cd, kind, x, y, rot, L, col, r, tilt=.5, col2=None, W=None, vein=True):
    p = leaf(kind, L, W); fs = .55 + .45 * abs(math.cos(r.uniform(-1.1, 1.1))); p = p * [fs, 1]; c, s = math.cos(rot), math.sin(rot); p = p @ np.array([[c, s], [-s, c]]) + [x, y]; a = r.uniform(0, TAU); t = r.uniform(0, tilt); n = (math.cos(a) * t, math.sin(a) * t, math.sqrt(1 - t * t)); tip = np.array([x, y]) + np.array([s, -c]) * L; cd.poly(p, col, n, vein=(np.array([x, y], float), tip) if vein else None, col2=col2)
def branchy(r, x, y, ang, L, depth, spread, out, w=7, curve=.25, jit=.25):
    """recursive 2D stem; out receives (x0,y0,x1,y1,w0,w1,depth)"""
    n = max(3, int(L / 40)); st = L / n; px, py = x, y
    for i in range(n):
        ang += r.normal(0, jit) * .35 - curve * .05 * math.sin(ang) * 0; nx, ny = px + math.sin(ang) * st, py - math.cos(ang) * st; k0, k1 = 1 - i / n, 1 - (i + 1) / n; out.append((px, py, nx, ny, w * (.25 + .75 * k0), w * (.25 + .75 * k1), depth, ang, i / n)); px, py = nx, ny
        if depth > 0 and i >= 1:
            for q in ((-1, 1) if r.rand() < .55 else (r.choice([-1, 1]),)): branchy(r, px, py, ang + q * spread * r.uniform(.75, 1.2), L * (.52 - .22 * i / n) * r.uniform(.8, 1.15), depth - 1, spread, out, w * .55, curve, jit)
def conifer(seed, sprites, tint, droop=.0, n=5, base=(512, 1010), L=800, width=.46, sc=1.0):
    r = np.random.RandomState(seed); cd = Card(); wood = np.array([.20, .14, .10])
    for layer in range(2):
        dk = (.62, 1.0)[layer]; m = 15
        for i in range(m):
            t = (i + .5) / m; y = base[1] - L * t; x = base[0] + 26 * math.sin(t * 3 + seed) ; 
            if layer == 0 and i < m - 1: cd.line((x, y + L / m * .55), (base[0] + 26 * math.sin((t + 1 / m) * 3 + seed), y - L / m * .55), 15 * (1 - t) + 4, 15 * (1 - t) + 3, wood)
            for q in (-1, 1):
                ln = L * width * (1 - t ** 1.6) * r.uniform(.72, 1.05) * (.35 + min(1, t * 4) * .65); a = q * lerp(1.25, .5, t) * r.uniform(.85, 1.12); k = max(1, int(ln / 92))
                for j in range(k):
                    u = (j + .25) / k; px, py = x + math.sin(a) * ln * u, y - math.cos(a) * ln * u + droop * ln * u * u * .3; sp = sprites[r.randint(len(sprites))]; g = 1 + r.uniform(-.14, .14); cd.stamp(sp, px, py, a * (1 - .25 * u) + r.uniform(-.35, .35), sc * r.uniform(.62, .95), np.array(tint) * dk * g * (1, 1 + r.uniform(-.05, .05), 1 - .1 * r.rand()), .34)
    cd.stamp(sprites[0], base[0] + 26 * math.sin(3 + seed), base[1] - L + 60, 0, sc * .95, tint, .3); return cd
def lerp(a, b, t): return a + (b - a) * t
def spray(seed, kind, pal, L=(44, 66), stems=2, spread=.75, dens=1.0, base=(512, 1000), len_=520, depth=2, wood=(.22, .15, .12), tilt=.55, W=None, layers=3, pal2=None, off=16, start=.12, thin=6):
    """leafy spray: branch skeleton + leaves in layers with contact shadows"""
    r = np.random.RandomState(seed); cd = Card(); segs = []
    for i in range(stems): branchy(r, base[0], base[1], (i - (stems - 1) / 2) * .55 + r.uniform(-.1, .1), len_ * r.uniform(.9, 1.1), depth, spread, segs, w=11)
    for s_ in segs: cd.line(s_[:2], s_[2:4], s_[4], s_[5], np.array(wood) * r.uniform(.85, 1.15))
    for ly in range(layers):
        dk = lerp(.58, 1.08, ly / max(1, layers - 1)); m0 = cd.a.copy(); cd.shade(np.clip(cv2.GaussianBlur(cd.a, (0, 0), 14) * 1.2, 0, 1), .16, 10)
        for x0, y0, x1, y1, w0, w1, d, a, t in segs:
            if d == depth and t < start + .25: continue
            nl = dens * (1.5 if d == 0 else .8); nl = int(nl) + (r.rand() < nl % 1)
            for _ in range(nl):
                u = r.rand(); px, py = lerp(x0, x1, u) + r.normal(0, off), lerp(y0, y1, u) + r.normal(0, off); c = np.array(pal[r.randint(len(pal))]) * dk * r.uniform(.86, 1.14); c2 = np.array(pal2[r.randint(len(pal2))]) * dk if pal2 else None
                put(cd, kind, px, py, a + r.normal(0, .8), r.uniform(*L), np.clip(c, 0, 1), r, tilt, c2, W)
    return cd
def blossoms(seed, base=(512, 1000)):
    r = np.random.RandomState(seed); cd = Card(); segs = []
    for i in range(2): branchy(r, base[0], base[1], (i - .5) * .5, 540, 2, .7, segs, w=12)
    for s_ in segs: cd.line(s_[:2], s_[2:4], s_[4], s_[5], np.array((.19, .13, .13)) * r.uniform(.8, 1.2))
    P = [lin(h) for h in ('#f6dbe2', '#f3cdd8', '#fbeaee', '#eebfce', '#f8e2e8')]
    for ly in range(3):
        dk = (.72, .9, 1.02)[ly]; cd.shade(np.clip(cv2.GaussianBlur(cd.a, (0, 0), 12) * 1.2, 0, 1), .13, 10)
        for x0, y0, x1, y1, w0, w1, d, a, t in segs:
            if d == 2 and t < .3: continue
            for _ in range((r.rand() < .85) + (r.rand() < .3) if d == 0 else int(r.rand() < .35)):
                u = r.rand(); px, py = lerp(x0, x1, u) + r.normal(0, 17), lerp(y0, y1, u) + r.normal(0, 17); R = r.uniform(19, 27); ro = r.uniform(0, TAU); sq = r.uniform(.6, 1); c = P[r.randint(5)] * dk; tx, ty = r.normal(0, .3, 2)
                for k in range(5):
                    p = leaf('petal', R); an = ro + k * TAU / 5; cc, ss = math.cos(an), math.sin(an); p = (p @ np.array([[cc, ss], [-ss, cc]])) * [1, sq] + [px, py]; cd.poly(p, np.clip(c * r.uniform(.95, 1.05), 0, 1), (tx + ss * .3, ty + cc * .3, .85))
                cd.poly(np.array([[px + math.cos(q) * 4, py + math.sin(q) * 4 * sq] for q in np.linspace(0, TAU, 7)]), lin('#c86a80') * dk, (tx, ty, .9))
    return cd
def pinepad(seed, base=(512, 980)):
    """top view of a Japanese-pine 'cloud': radial needle tufts on short shoots"""
    r = np.random.RandomState(seed); cd = Card(); segs = []
    for i in range(3): branchy(r, base[0], base[1], (i - 1) * .62 + r.uniform(-.1, .1), 560, 2, .68, segs, w=14, jit=.4)
    for s_ in segs: cd.line(s_[:2], s_[2:4], s_[4], s_[5], np.array((.25, .16, .12)) * r.uniform(.8, 1.15))
    P = [np.array(c) for c in ((.17, .24, .11), (.22, .29, .13), (.15, .21, .11), (.27, .32, .15))]
    for ly in range(3):
        dk = (.55, .85, 1.15)[ly]; cd.shade(np.clip(cv2.GaussianBlur(cd.a, (0, 0), 12) * 1.2, 0, 1), .22, 9)
        for x0, y0, x1, y1, w0, w1, d, a, t in segs:
            if d == 2 and t < .35: continue
            if r.rand() < (.40 if d == 0 else .22):
                cx, cy = x1 + r.normal(0, 8), y1 + r.normal(0, 8); R = r.uniform(48, 74); c = P[r.randint(4)] * dk * r.uniform(.85, 1.15)
                for k in range(46):
                    an = a + r.normal(0, 1.25); l = R * r.uniform(.7, 1.08); sx, cy2 = math.sin(an), -math.cos(an); cd.line((cx, cy), (cx + sx * l, cy + cy2 * l), 3.4, 1.0, np.clip(c * r.uniform(.8, 1.25), 0, 1), .75)
    return cd
def pinetuft(seed):
    """a few needle starbursts seen from above, centred: the caps of a pine cloud"""
    r = np.random.RandomState(seed); cd = Card(); P = [np.array(c) for c in ((.25, .32, .16), (.27, .335, .165), (.235, .305, .16), (.285, .345, .17))]
    C = [(512 + math.cos(a) * d, 512 + math.sin(a) * d, z) for a, d, z in [(i * 1.05 + r.normal(0, .2), r.uniform(250, 330), 0) for i in range(6)] + [(i * 2.09 + .5 + r.normal(0, .2), r.uniform(110, 170), 1) for i in range(3)] + [(0, 20, 2)]]
    for cx, cy, z in C:
        dk = (1.02, 1.08, 1.13)[z]; R = r.uniform(170, 215); c0 = P[r.randint(4)] * dk; cd.shade(np.clip(cv2.GaussianBlur(cd.a, (0, 0), 10), 0, 1), .10, 8)
        for ring, (n, l0, l1, k0) in enumerate(((120, .78, 1.05, 1.12), (90, .50, .80, 1.04), (50, .22, .5, .98))):
            for k in range(n):
                an = r.uniform(0, TAU); l = R * r.uniform(l0, l1); sx, sy = math.sin(an), -math.cos(an); w = r.uniform(5.5, 8.5); cv = r.normal(0, .10); o = R * .05; mid = (cx + sx * l * .55, cy + sy * l * .55); e = (cx + math.sin(an + cv) * l, cy - math.cos(an + cv) * l); q = np.clip(c0 * k0 * r.uniform(.8, 1.25), 0, 1); cd.line((cx + sx * o, cy + sy * o), mid, w, w * .85, q, .8); cd.line(mid, e, w * .85, 1.5, np.clip(q * 1.18, 0, 1), .8)
        for k in range(9): an = r.uniform(0, TAU); cd.poly(np.array([[cx + math.cos(t) * 9 + math.cos(an) * 7, cy + math.sin(t) * 9 + math.sin(an) * 7] for t in np.linspace(0, TAU, 7)]), (.38, .27, .15), (0, 0, 1))
    return cd
def fern(sp, seed):
    r = np.random.RandomState(seed); cd = Card()
    for i in range(1): cd.stamp(sp, 512, 1005, 0, 1, (1, 1, 1), 0)
    return cd
def susuki(seed):
    """silver-grass plumes"""
    r = np.random.RandomState(seed); cd = Card(); C = [lin(h) for h in ('#d9c9a4', '#e8dcc0', '#c9b489', '#f0e6d0')]
    for i in range(3):
        x = 512 + (i - 1) * 190; lean = (i - 1) * .16 + r.uniform(-.05, .05); px, py, a = x, 1010, lean * .4; cv = r.uniform(.5, .8) * (1 if i > 0 else -1)
        for j in range(30):
            t = j / 30; a += cv * .05 * t; nx, ny = px + math.sin(a) * 31, py - math.cos(a) * 31; cd.line((px, py), (nx, ny), 5 - 3 * t, 5 - 3 * (t + .03), lin('#b09a62'))
            if t > .45:
                for q in range(9): b = a + r.normal(0, .42) + r.choice([-1, 1]) * .25; l = r.uniform(60, 120) * math.sin(math.pi * min(1, (t - .4) * 1.5)) ** .6; cd.line((px, py), (px + math.sin(b) * l, py - math.cos(b) * l), 4.5, 1.2, C[r.randint(4)] * r.uniform(.8, 1.08), .7)
            px, py = nx, ny
    return cd
def lily(seed):
    """higanbana: red spider lilies, side view"""
    r = np.random.RandomState(seed); cd = Card()
    for i in range(5):
        x = 150 + i * 180 + r.uniform(-30, 30); top = r.uniform(250, 480); cd.line((x, 1015), (x + r.uniform(-30, 30), top), 12, 9, (.24, .33, .12)); cx, cy = x, top; R = r.uniform(95, 125)
        for k in range(26):
            an = r.uniform(-2.0, 2.0); l = R * r.uniform(.7, 1.25); ex, ey = cx + math.sin(an) * l, cy - math.cos(an) * l * .8; mx, my = (cx + ex) / 2 + math.sin(an) * 10, (cy + ey) / 2 - 22; c = lin(r.choice(['#c8201c', '#e03428', '#a81418'])) * r.uniform(.8, 1.15); w = 13 if k % 2 else 5; cd.line((cx, cy), (mx, my), w, w * .9, c); cd.line((mx, my), (ex, ey), w * .9, 2, c * 1.05)
    return cd
def one(i): cv2.setNumThreads(1); return CELLS[i]().out()
def build(out):
    S = 1 / 1.0; fir = twigs('fir_sapling_medium', 'fir_sapling_medium_twigs', (160, 0, 1000, 820)); fern_s = sorted(twigs('jacaranda_tree', 'jacaranda_tree_leaves', (0, 0, 1024, 1024), 30, 20000), key=lambda s: -s[1].sum()); print('fir twigs', len(fir), 'fronds', len(fern_s))
    fir = sorted(fir, key=lambda s: -s[1].sum())[:5]; P = lambda *h: [lin(x) for x in h]
    def f2(sp):  # jacaranda fronds lie sideways -> stand them up for ferns
        rgb, a, n, _, _ = sp; h, w = a.shape; rgb, a, n = [np.rot90(z, 1).copy() for z in (rgb, a, n)]; n = np.stack([-n[..., 1], n[..., 0], n[..., 2]], -1); ys, xs = np.nonzero(a > .5); return rgb, a, n, float(xs[ys > ys.max() - 8].mean()), float(ys.max())
    fronds = [f2(x) for x in fern_s[:3]]
    def ferncard(seed):
        r = np.random.RandomState(seed); cd = Card(); sp = fronds[seed % len(fronds)]; k = 960 / sp[1].shape[0]; cd.stamp(sp, 512, 1010, 0, k, (.92, 1.02, .75), 0); return cd
    red = P('#8e2618', '#a2331c', '#751c16', '#b0431f', '#942a14'); gold = P('#b8702a', '#a8542a', '#c08a3a', '#9c4a24')
    cells = [
        lambda: conifer(3, fir, (1.0, 1.10, .80)), lambda: conifer(8, fir, (.95, 1.08, .78), .5), lambda: conifer(21, fir, (1.12, 1.15, .78), .2, width=.40), lambda: pinepad(4),
        lambda: pinetuft(11), lambda: spray(5, 'momiji', red, (46, 70), pal2=gold, dens=.42), lambda: spray(9, 'momiji', gold + red[:2], (46, 70), pal2=red, dens=.42), lambda: blossoms(3),
        lambda: blossoms(14), lambda: spray(2, 'ovate', P('#7d6428', '#947434', '#66622c', '#9a663a', '#6f6c34'), (36, 52), pal2=P('#a07c3c', '#7a4a28'), dens=.7), lambda: spray(6, 'ovate', P('#3e5228', '#495f2c', '#566a34', '#354823'), (30, 44), dens=1.0, W=.34), lambda: spray(7, 'lance', P('#5d7434', '#6a803c', '#4f662e', '#83904a'), (95, 150), stems=2, spread=.6, dens=.30, W=.085, tilt=.7, off=8, wood=(.42, .45, .2)),
        lambda: spray(15, 'lance', P('#677d3a', '#566e32', '#87914c', '#4a602c'), (90, 145), stems=3, spread=.5, dens=.26, W=.085, tilt=.7, off=8, wood=(.42, .45, .2)), lambda: ferncard(0), lambda: susuki(4), lambda: lily(2)]
    global CELLS; CELLS = cells
    from multiprocessing import get_context
    with get_context('fork').Pool(4) as pool: res = pool.map(one, range(len(cells)), 1)
    G = 4; A = np.zeros((G * OUT, G * OUT, 4), np.float32); N = np.zeros((G * OUT, G * OUT, 3), np.float32)
    for i, (c, a, n, o) in enumerate(res):
        y, x = i // G * OUT, i % G * OUT; e = np.ones_like(a); e[:2] = 0; e[:, :2] = 0; e[:, -2:] = 0; A[y:y + OUT, x:x + OUT] = np.dstack([c, a * e]); N[y:y + OUT, x:x + OUT] = np.dstack([n[..., 0] * .5 + .5, n[..., 1] * .5 + .5, o])
    cv2.imwrite(out + '/foliage_c.webp', np.round(A[..., [2, 1, 0, 3]] * 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 90]); cv2.imwrite(out + '/foliage_n.webp', np.round(N[..., ::-1] * 255).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 88])
    bg = np.array([.42, .45, .40]); cv2.imwrite(sys.argv[1] if len(sys.argv) > 1 else '/tmp/cards.jpg', np.round((A[..., :3] * A[..., 3:] + bg * (1 - A[..., 3:]))[..., ::-1] * 255).astype(np.uint8))
if __name__ == '__main__': o = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../www/assets3d'); os.makedirs(o, exist_ok=True); build(o)

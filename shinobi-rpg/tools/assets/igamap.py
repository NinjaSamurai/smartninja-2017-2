"""The painted map of Iga and the small pictures of its places, after the province maps of the Edo period:
mountains in mineral green and ink, gold mist over what nobody has walked yet. python -I igamap.py <outdir>"""
import sys, os, math
import numpy as np, cv2
out = sys.argv[1]; os.makedirs(out, exist_ok=True); INK = np.array((.13, .105, .10), np.float32)
def sm(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def noise(h, w, c, rng, oct=4, k=.55, cy=None):
    r = np.zeros((h, w), np.float32); a = 1; t = 0; cy = cy or c
    for _ in range(oct):
        g = rng.random((int(h / cy) + 4, int(w / c) + 4)).astype(np.float32); r += a * cv2.resize(g, (int(g.shape[1] * c) + 2, int(g.shape[0] * cy) + 2), interpolation=cv2.INTER_CUBIC)[:h, :w]; t += a; a *= k; c = max(1.2, c / 2.1); cy = max(1.2, cy / 2.1)
    return r / t
class Sheet:
    """premultiplied-free painting: colour + coverage, every mark is blended over what is there; units are map units, k pixels each"""
    def __init__(s, w, h, k, seed, base=None):
        s.k = k; s.W, s.H = int(w * k), int(h * k); s.rng = np.random.default_rng(seed); s.c = np.zeros((s.H, s.W, 3), np.float32) if base is None else base.copy(); s.a = np.zeros((s.H, s.W), np.float32) if base is None else np.ones((s.H, s.W), np.float32)
        s.gr = noise(s.H, s.W, 2.6 * k / 4, s.rng, 2); s.pig = noise(s.H, s.W, 9 * k, s.rng, 4); s.wx = (noise(s.H, s.W, 3.2 * k, s.rng, 3) - .5) * k * .9; s.wy = (noise(s.H, s.W, 3.2 * k, s.rng, 3) - .5) * k * .9
    def put(s, m, col, box=None):
        """m: coverage 0..1 in a window (x0, y0)"""
        x0, y0 = box or (0, 0); h, w = m.shape; X0, Y0, X1, Y1 = max(0, x0), max(0, y0), min(s.W, x0 + w), min(s.H, y0 + h)
        if X1 <= X0 or Y1 <= Y0: return
        m = m[Y0 - y0:Y1 - y0, X0 - x0:X1 - x0]; col = np.asarray(col, np.float32); col = col[Y0 - y0:Y1 - y0, X0 - x0:X1 - x0] if col.ndim == 3 else col[None, None]
        a0 = s.a[Y0:Y1, X0:X1]; a1 = m + a0 * (1 - m); s.c[Y0:Y1, X0:X1] = (col * m[..., None] + s.c[Y0:Y1, X0:X1] * (a0 * (1 - m))[..., None]) / np.maximum(a1, 1e-5)[..., None]; s.a[Y0:Y1, X0:X1] = a1
    def mask(s, pts, pad=6):
        """anti-aliased, slightly unsteady polygon"""
        P = np.asarray(pts, np.float32) * s.k; lo = np.floor(P.min(0)).astype(int) - pad; hi = np.ceil(P.max(0)).astype(int) + pad; w, h = hi - lo; S = 2; m = np.zeros((h * S, w * S), np.uint8); cv2.fillPoly(m, [np.round((P - lo) * S * 16).astype(np.int32)], 255, cv2.LINE_AA, 4); m = cv2.resize(m, (int(w), int(h)), interpolation=cv2.INTER_AREA).astype(np.float32) / 255; return m, (int(lo[0]), int(lo[1]))
    def loc(s, f, box, sh, fill=0.):
        x0, y0 = box; h, w = sh; X = np.clip(np.arange(x0, x0 + w), 0, s.W - 1); Y = np.clip(np.arange(y0, y0 + h), 0, s.H - 1); return f[np.ix_(Y, X)]
    def poly(s, pts, col, a=1., fade=None, var=.35, edge=0.):
        """wash; fade = (y0, y1): full above y0, gone at y1; edge: pigment gathers at the rim"""
        m, b = s.mask(pts); p = s.loc(s.pig, b, m.shape); g = s.loc(s.gr, b, m.shape); q = m * a * (1 - var + 2 * var * p) * (.90 + .2 * g)
        if edge: q = q + edge * m * (1 - cv2.GaussianBlur(m, (0, 0), max(.8, .9 * s.k / 4))) * 2 * a
        if fade: y = (np.arange(m.shape[0]) + b[1])[:, None] / s.k; q = q * (1 - sm(fade[0], fade[1], y))
        s.put(np.clip(q, 0, 1), col, b)
    def line(s, pts, w=1., col=INK, a=.9, taper=(.25, .45), dry=.35, press=None):
        """one pull of a pointed brush through the points"""
        P = np.asarray(pts, np.float32); n = max(8, int(np.hypot(*np.diff(P, axis=0).T).sum() * s.k / 2.5)); L = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; t = np.linspace(0, 1, n); Q = np.stack([np.interp(t * L[-1], L, P[:, i]) for i in (0, 1)], 1); 
        if len(P) > 2 and n > 12: r = max(1, n // (len(P) * 3)); kk = np.ones(2 * r + 1) / (2 * r + 1); Q2 = np.stack([np.convolve(np.pad(Q[:, i], r, 'edge'), kk, 'valid') for i in (0, 1)], 1); Q = Q2
        d = np.gradient(Q, axis=0); nr = np.stack([-d[:, 1], d[:, 0]], 1) / (np.hypot(*d.T)[:, None] + 1e-6); ww = w * .5 * np.minimum(1, np.minimum(t / max(taper[0], 1e-3), (1 - t) / max(taper[1], 1e-3)) ** .6 * .92 + .08); wob = np.interp(t, np.linspace(0, 1, 9), s.rng.uniform(.8, 1.18, 9)); ww = ww * wob * (press(t) if press else 1)
        m, b = s.mask(np.r_[Q + nr * ww[:, None], (Q - nr * ww[:, None])[::-1]]); g = s.loc(s.gr, b, m.shape); s.put(np.clip(m * a * (1 - dry * .55 * sm(.40, .75, g)), 0, 1), col, b)
    def dab(s, x, y, rx, ry, col, a=.8, rot=0., var=.3):
        t = np.linspace(0, math.tau, 18)[:-1]; r = s.rng.uniform(.82, 1.16, 17); X = np.cos(t) * rx * r; Y = np.sin(t) * ry * r; c, q = math.cos(rot), math.sin(rot); s.poly(np.stack([x + X * c - Y * q, y + X * q + Y * c], 1), col, a, var=var)
    def finish(s, warp=1.):
        yy, xx = np.mgrid[0:s.H, 0:s.W].astype(np.float32); mx, my = xx + s.wx * warp, yy + s.wy * warp; p = np.dstack([s.c * s.a[..., None], s.a]); p = cv2.remap(p, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE); s.a = p[..., 3]; s.c = p[..., :3] / np.maximum(s.a, 1e-5)[..., None]; return s
    def save(s, name, w, h, q=84):
        p = np.dstack([s.c * s.a[..., None], s.a]); p = cv2.resize(p, (w, h), interpolation=cv2.INTER_AREA); a = p[..., 3]; c = p[..., :3] / np.maximum(a, 1e-5)[..., None]; cv2.imwrite(f'{out}/{name}.webp', (np.clip(np.dstack([c[..., ::-1], a]), 0, 1) * 255 + .5).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, q]); print(name, w, h, os.path.getsize(f'{out}/{name}.webp') // 1024, 'KB')
GRN, BLU, OCH, RST = [np.array(c, np.float32) for c in ((.33, .47, .33), (.27, .41, .47), (.66, .50, .28), (.62, .33, .18))]
def mountain(s, x, y, w, h, col, seed, a=.72, snow=0, rows=7):
    """a peak the way a province map draws it: one ink ridge, colour poured from the top, texture strokes down the flank"""
    r = np.random.default_rng(seed); n = 26; u = np.linspace(-1, 1, n); sk = r.uniform(-.22, .22); v = np.clip(1 - np.abs(u - sk * (1 - np.abs(u))) ** r.uniform(1.05, 1.45), 0, 1) + .10 * np.interp(u, np.linspace(-1, 1, 8), r.uniform(-1, 1, 8)) * (1 - np.abs(u)); v = np.clip(v, 0, None); top = np.stack([x + u * w / 2, y - v * h], 1)
    s.poly(np.r_[top, [[x + w * .5, y + h * .12], [x - w * .5, y + h * .12]]], (.88, .82, .68), .96, fade=(y - h * .16, y + h * .10), var=.04); s.poly(np.r_[top, [[x + w * .5, y + h * .1], [x - w * .5, y + h * .1]]], col, a, fade=(y - h * 1.0, y + h * .02), edge=.25)
    pk = int(np.argmax(v)); s.line(top[:pk + 2], .95 * (w / 26) ** .5, a=.86, taper=(.55, .1)); s.line(top[max(0, pk - 1):], 1.25 * (w / 26) ** .5, a=.92, taper=(.08, .6))
    for i in range(rows):
        j = r.uniform(.12, .88); px = np.interp(j * (n - 1), range(n), top[:, 0]); py = np.interp(j * (n - 1), range(n), top[:, 1]); sg = 1 if j * (n - 1) > pk else -1; L = (y - py) * r.uniform(.30, .62); s.line([(px, py + .5), (px + sg * L * .16, py + L * .45), (px + sg * L * .42, py + L)], .55, a=.42, dry=.5)
def pine(s, x, y, h, col=GRN, a=.85):
    s.line([(x, y), (x + h * .05, y - h * .6), (x - h * .02, y - h)], h * .09, a=.85, taper=(.05, .4))
    for k in range(4): yy = y - h * (.36 + .19 * k); w = h * (.34 - .065 * k); s.dab(x + s.rng.uniform(-.06, .06) * h, yy, w, h * .085, col * .86, a); s.line([(x - w, yy + h * .06), (x, yy - h * .05), (x + w, yy + h * .06)], h * .05, a=.55)
def cedar(s, x, y, h, col=GRN, a=.9): 
    w = h * .22; s.poly([(x, y - h), (x + w * .55, y - h * .55), (x + w, y - h * .12), (x, y - h * .06), (x - w, y - h * .12), (x - w * .55, y - h * .55)], col * .82, a, edge=.4); s.line([(x, y), (x, y - h * .14)], h * .07, a=.9, taper=(.05, .1))
    for k in range(5): q = .22 + .15 * k; s.line([(x - w * (1.05 - q) * 1.1, y - h * (q - .05)), (x, y - h * (q + .05)), (x + w * (1.05 - q) * 1.1, y - h * (q - .05))], h * .032, a=.5)
def roof(s, x, y, w, h, col, dep=.32, wall=(.90, .84, .70), wh=None, ink=1.):
    """a gabled house seen a little from above, the way old maps stand them up"""
    wh = wh or h * .62; d = w * dep; s.poly([(x - w * .40, y), (x + w * .40, y), (x + w * .40, y - wh), (x - w * .40, y - wh)], wall, .98, var=.06); [s.line([(x + q * w * .40, y), (x + q * w * .40, y - wh)], .30 * ink, a=.75, taper=(.02, .02)) for q in (-1, -.34, .34, 1)]; s.poly([(x - w * .5, y - wh * .82), (x + w * .5, y - wh * .82), (x + w * .5 - d, y - wh - h * .62), (x - w * .5 + d, y - wh - h * .62)], col, .97, var=.14, edge=.3)
    for q in np.linspace(-.86, .86, 7): s.line([(x + q * w * .5, y - wh * .84), (x + q * (w * .5 - d), y - wh - h * .60)], .26 * ink, a=.35)
    s.line([(x - w * .52, y - wh * .80), (x + w * .52, y - wh * .80)], .62 * ink, a=.9, taper=(.03, .06)); s.line([(x - w * .5 + d - .4, y - wh - h * .64), (x + w * .5 - d + .4, y - wh - h * .64)], .85 * ink, a=.95, taper=(.05, .08)); [s.line([(x + q * w * .52, y - wh * .80), (x + q * (w * .5 - d), y - wh - h * .62)], .45 * ink, a=.85, taper=(.05, .1)) for q in (-1, 1)]
def smoke(s, x, y, h, a=.4):
    r = s.rng
    for k in range(7): t = k / 6; s.dab(x + math.sin(t * 5) * h * .09 + t * h * .22, y - t * h, h * (.05 + .09 * t), h * (.05 + .06 * t), (.34, .32, .33), a * (1 - t * .75))
def mist(s, x0, x1, y, h, a=.94, gold=1.):
    """suyari-gasumi: flat bands of cloud with round ends"""
    for dx0, dx1, dy, hh in ((.20, .12, -.62, .62), (.0, .20, 0, .72), (.12, 0, .62, .62), (.34, .30, 1.16, .5)):
        a0, a1 = x0 + (x1 - x0) * dx0, x1 - (x1 - x0) * dx1; yy = y + dy * h; q = h * hh / 2; t = np.linspace(-math.pi / 2, math.pi / 2, 13); X = np.linspace(a1 - q, a0 + q, 40)[1:-1]; P = [(a1 - q + math.cos(v) * q, yy + math.sin(v) * q) for v in t] + [(x, yy + q) for x in X] + [(a0 + q - math.cos(v) * q, yy - math.sin(v) * q) for v in t] + [(x, yy - q) for x in X[::-1]]
        m, b = s.mask(P, 24); m = cv2.GaussianBlur(m, (0, 0), s.k * .16); g = s.loc(s.gr, b, m.shape); p = s.loc(s.pig, b, m.shape); fl = sm(.60, .70, g) * gold * sm(.35, .6, p); col = np.array((.90, .815, .60), np.float32) * (1.02 - .14 * p[..., None]) * (1 - fl[..., None]) + np.array((.80, .63, .28), np.float32) * fl[..., None]; s.put(np.clip(m * a, 0, 1), col, b); s.line(P[8:13] + [(x, yy + q) for x in X] + P[51:56], .34, (.60, .45, .22), .55, (.06, .06), .1)
# ------------------------------------------------------------------------------------------------ the places
def vig(name, seed, f, k=10):
    s = Sheet(40, 40, k, seed); f(s); s.finish(.55); s.save('v_' + name, 280, 280, 86)
def v_village(s):
    mountain(s, 11, 23, 20, 13, GRN, 3); mountain(s, 29, 22, 17, 10, BLU, 4, .5); s.poly([(5, 27), (14, 25.6), (26, 25.8), (36, 28), (33, 32), (18, 33.5), (7, 31.5)], (.55, .50, .34), .30); roof(s, 27, 28.6, 10, 5.4, (.62, .50, .30)); s.poly([(5, 31.4), (9, 30.2), (15, 30.6), (16, 32.2), (11, 33.6), (6, 33)], (.36, .50, .56), .75, edge=.4)
    for x, h in ((11, 6.6), (14, 8.4), (17.4, 5.2)): s.line([(x, 28.2), (x + .4, 28.2 - h)], 1.0, a=.95, taper=(.02, .2)); 
    s.line([(10.5, 23.2), (18.4, 21.6)], .8, a=.9); smoke(s, 15, 21, 15, .42)
    for x in (22, 24.4, 26.8, 29.2)[:3]: s.line([(x - 1, 32.6), (x - 1, 30.2)], .5, a=.8, taper=(.02, .02))
def v_forest(s):
    s.poly([(4, 30), (14, 28), (28, 28), (37, 30.5), (28, 34), (12, 34)], (.42, .45, .26), .32)
    for x, y, h, c in ((9, 27, 17, BLU), (16, 25.5, 20, GRN), (30, 26, 19, BLU), (23, 26.6, 22, GRN), (12.5, 31, 17, GRN), (34, 30.5, 15, GRN), (27.4, 32, 18, GRN * .9)): cedar(s, x, y, h, c)
    for x, y in ((19.4, 30.5), (21.2, 31.4), (17.8, 31.8)): s.dab(x, y, 2.0, 1.5, RST * 1.25, .85)
    s.line([(4, 33.4), (13, 33), (21, 34), (36, 32.4)], .7, (.45, .34, .24), .6)
def v_grove(s):
    t = np.linspace(0, math.tau, 40); s.poly(np.stack([27 + 6.6 * np.cos(t), 11 + 6.6 * np.sin(t)], 1), (.96, .93, .82), .96, var=.05); s.line(np.stack([27 + 6.6 * np.cos(t), 11 + 6.6 * np.sin(t)], 1), .4, a=.5, taper=(.02, .3)); 
    for x, y, h in ((7, 29, 20), (12, 27.4, 24), (33, 28.6, 19), (36.4, 31, 14)): cedar(s, x, y, h, BLU * .92)
    R = np.array((.72, .17, .10), np.float32); [s.line([(x, 32), (x + .3 * q, 20)], 1.5, R, .97, (.02, .02), .15) for x, q in ((17, 1), (28, -1))]; s.line([(13.6, 18.4), (18, 19.2), (22.5, 19.5), (27, 19.2), (31.4, 18.2)], 1.9, R, .98, (.05, .05), .1); s.line([(14, 17.5), (22.5, 18.6), (31, 17.3)], .8, a=.95, taper=(.05, .05)); s.line([(15.8, 22.6), (29.2, 22.6)], 1.0, R, .97, (.02, .02), .1)
    [s.dab(22.5 + d, 33.4 + e, 1.6, .7, (.5, .5, .48), .8) for d, e in ((-1.6, 0), (1.4, .9), (-.6, 2))]
def v_town(s):
    s.poly([(3, 28), (14, 24), (28, 24), (37.5, 28), (30, 34), (10, 34.4)], (.70, .58, .38), .34); T = (.32, .36, .42)
    for x, y, w, h, c in ((12, 21.6, 10, 4.6, T), (23.4, 20.4, 11, 5, T), (32.4, 23.6, 9, 4.4, (.56, .42, .28)), (8.4, 27.6, 10, 5, (.56, .42, .28)), (19.4, 28.4, 12, 5.8, T), (31, 30.6, 11, 5.4, T)): roof(s, x, y, w, h, np.array(c, np.float32))
    s.line([(3, 32.6), (14, 33.2), (24, 34.6), (36, 33.6)], .9, (.48, .36, .24), .55); [s.line([(x, y), (x, y - 1.8)], .7, a=.8, taper=(.02, .3)) for x, y in ((14, 32.4), (15.4, 32.8), (25, 33.6))]
def v_pass(s):
    mountain(s, 11, 30, 21, 25, GRN, 21, .78, rows=11); mountain(s, 30, 30, 20, 22, BLU, 12, .74, rows=10); W = (.94, .95, .93); s.poly([(18.4, 11.5), (22.2, 11.2), (22.6, 19), (24, 29), (17, 29.4), (18.4, 19)], W, .97, var=.05); [s.line([(19 + .85 * k, 12), (18.9 + .95 * k, 20), (18.0 + 1.35 * k, 28.6)], .42, (.32, .46, .54), .7, (.1, .2)) for k in range(5)]
    s.poly([(10, 30.6), (17, 28.6), (25, 28.6), (33, 31), (28, 34.4), (13, 34.2)], (.34, .50, .56), .82, edge=.4); [s.line([(x, y), (x + 4, y - .5), (x + 8, y)], .4, (.93, .94, .90), .8) for x, y in ((13, 31), (19, 32.6), (22, 30.8))]; pine(s, 7, 21, 7); pine(s, 33, 22, 7.6); [s.dab(20.5 + d, 29 + e, 2.2, 1.0, (.92, .93, .92), .55) for d, e in ((-2.4, 0), (2.3, .1), (0, -.7))]
def v_cave(s):
    mountain(s, 20, 30, 32, 21, OCH * .72, 31, .7, rows=9); t = np.linspace(math.pi, math.tau, 16); s.poly(np.r_[np.stack([21 + 6.4 * np.cos(t), 30 + 9.4 * np.sin(t)], 1), [[27.4, 30.6], [14.6, 30.6]]], (.06, .05, .055), .98, var=.05); s.line(np.stack([21 + 7 * np.cos(t), 30.4 + 10.2 * np.sin(t)], 1), 1.1, a=.9, taper=(.1, .1)); [s.dab(x, 31.6, 2.2, 1.5, (.46, .44, .40), .92) for x in (12.6, 28.8, 30.8)]
def v_fortress(s):
    mountain(s, 9, 30, 20, 20, BLU * .8, 41, .8); mountain(s, 33, 30, 18, 17, GRN * .8, 42, .8); D = np.array((.20, .19, .21), np.float32); s.poly([(5, 31), (35, 31), (35, 23.6), (5, 23.6)], D, .97, var=.12); 
    for x in np.linspace(5.4, 34.6, 21): s.line([(x, 31), (x, 22.6)], .7, D * .7, .95, (.02, .22))
    for x in (12.6, 27.6): s.poly([(x - 2.7, 31), (x + 2.7, 31), (x + 2.2, 14), (x - 2.2, 14)], D * 1.35, .98, var=.08); roof(s, x, 15.4, 9.2, 4.4, D * 1.1, wall=(.34, .30, .27), wh=3.2)
    s.poly([(17.6, 31.2), (22.6, 31.2), (22.6, 24.4), (17.6, 24.4)], (.42, .27, .17), .98); s.line([(16.8, 24), (23.4, 24)], 1.2, a=.98, taper=(.02, .02)); s.line([(20.1, 31), (20.1, 24.6)], .4, a=.9, taper=(.02, .02)); [s.line([(x, 34.2), (x + .1, 28.8)], .42, a=.92, taper=(.02, .1)) or s.dab(x + .1, 28.2, .8, .95, INK, .95) for x in (13.4, 16, 24.4, 27)]
def v_castle(s):
    mountain(s, 20, 34, 38, 21, BLU * .72, 51, .85, rows=12); D = np.array((.13, .12, .14), np.float32); s.poly([(9.6, 26), (30.4, 26), (27.8, 20.2), (12.2, 20.2)], (.50, .48, .45), .98, var=.2, edge=.3)
    for j in range(3): [s.line([(11 + j * .8 + 2.3 * i, 25 - j * 1.8), (12.7 + j * .8 + 2.3 * i, 25.1 - j * 1.8)], .32, a=.5) for i in range(8 - j)]
    for x, y, w, h in ((20, 20.6, 19, 5.0), (20, 15.4, 14.6, 4.6), (20, 10.6, 10, 4.4)): roof(s, x, y, w, h, D, .24, wall=(.27, .24, .23), wh=3.0)
    [s.dab(x, y, .7, .8, (.93, .58, .18), .95, var=.05) for x, y in ((16.6, 19.4), (23.6, 19.4), (18, 14.3), (22, 14.3), (20, 9.6))]
    for x, y, q in ((7, 7, 1), (10.4, 4.6, .8), (32.6, 8.6, 1), (29.6, 4.4, .7)): s.line([(x - 2 * q, y - .9 * q), (x - .9 * q, y - 1.3 * q), (x, y), (x + 1.0 * q, y - 1.4 * q), (x + 2.2 * q, y - .8 * q)], .75 * q, a=.95)
def v_otogi(s):
    mountain(s, 10, 27, 22, 15, OCH * .8, 61, .6); mountain(s, 30, 26, 20, 12, GRN, 62, .62); roof(s, 14, 28.4, 13, 7, np.array((.60, .48, .28), np.float32)); [s.dab(26 + 2.7 * i, 30.6 + .15 * i, .95, 1.5, (.50, .49, .47), .95) or s.dab(26 + 2.7 * i, 28.8 + .15 * i, .72, .72, (.55, .54, .51), .97) or s.dab(26 + 2.7 * i, 30.0 + .15 * i, .8, .62, (.74, .17, .10), .95) for i in range(4)]
    for i in range(26): x = 4 + i * 1.28 + s.rng.uniform(-.5, .5); y = 35.4 + 1.2 * math.sin(i); l = s.rng.uniform(3.4, 6.2); s.line([(x, y), (x + .5, y - l * .6), (x + 1.4, y - l)], .34, (.45, .40, .22), .75); s.line([(x + .9, y - l * .82), (x + 1.7, y - l * 1.04), (x + 2.9, y - l * 1.0)], .8, (.90, .86, .74), .92, (.2, .6))
for n, sd, f in (('village', 1, v_village), ('forest', 2, v_forest), ('grove', 3, v_grove), ('town', 4, v_town), ('pass', 5, v_pass), ('cave', 6, v_cave), ('fortress', 7, v_fortress), ('castle', 8, v_castle), ('otogi', 9, v_otogi)): vig(n, sd, f)
# ------------------------------------------------------------------------------------------------ the province
K = 8; W, H = 300, 170; rng = np.random.default_rng(5); h, w = H * K, W * K; n1, n2, n3 = noise(h, w, 70 * K, rng), noise(h, w, 11 * K, rng), noise(h, w, 4, rng, 2)
pap = np.array((.905, .848, .725), np.float32)[None, None] * (1 + (n1 - .5) * .15 + (n2 - .5) * .05 + (n3 - .5) * .07)[..., None]; s = Sheet(W, H, K, 6, pap); S_ = [(41, 122), (74, 62), (107, 117), (168, 110), (210, 77), (247, 92), (222, 41), (262, 25), (122, 30)]
yy, xx = np.mgrid[0:h, 0:w].astype(np.float32) / K; q = np.hypot((xx - 126) / 108, (yy - 116) / 40) + (n1 - .5) * .7 + (n2 - .5) * .25; s.put((1 - sm(.55, 1.12, q)) * .26 * (.7 + .6 * n2), (.72, .64, .36))      # the basin, warm with stubble fields
riv = [(238, 30), (231, 52), (214, 66), (206, 86), (196, 104), (186, 126), (158, 134), (132, 131), (104, 139), (78, 146), (48, 143), (20, 152), (-6, 150)]; s.line(riv, 5.2, (.40, .53, .58), .80, (.45, .02), .05, lambda t: .45 + .75 * t); [s.line([(x + 1.2 * d, y + 1.5 * d) for x, y in riv], .55, (.20, .32, .40), .55, (.3, .05), .4) for d in (-1, 1)]; [s.line([(riv[i][0] * .5 + riv[i + 1][0] * .5 - 6, riv[i][1] * .5 + riv[i + 1][1] * .5), (riv[i][0] * .5 + riv[i + 1][0] * .5 + 3, riv[i][1] * .5 + riv[i + 1][1] * .5 + .4)], .4, (.93, .93, .88), .7) for i in range(5, 11)]
s.poly([(53, 126), (60, 123.4), (68, 125), (69, 129), (61, 131.6), (54, 130)], (.40, .53, .58), .85, edge=.5)      # the swamp that gave Kagenuma its name
M = []      # ranges round the basin, thinner toward the middle
for i in range(420):
    x, y = rng.uniform(-6, 306), rng.uniform(16, 176); e = min(x, 300 - x) / 66; f = min(max(0, y - 6) / 66, (178 - y) / 26); d = min(e, f); keep = 1 - sm(.42, 1.0, d) if not (x > 190 and y < 100) else 1 - .45 * sm(.9, 1.8, d); keep = max(keep, .8) if x > 206 and y < 146 else keep
    if rng.random() > keep: continue
    if min(math.hypot((x - a) / 1.15, (y - 4 - b) / .8) for a, b in S_) < 19: continue
    if any(math.hypot(x - a, (y - b) * 1.6) < 12.5 for a, b, *_ in M): continue
    if any(math.hypot(x - a, y - 5 - b) < 8 for a, b in riv): continue
    M.append((x, y, rng.uniform(17, 32), rng.uniform(9, 19) * (1.25 if x > 190 and y < 100 else 1), [GRN, GRN * 1.05, BLU, OCH * .95, GRN * .85][rng.integers(5)], int(rng.integers(1e6))))
for x, y, mw, mh, c, sd in sorted(M, key=lambda m: m[1]):
    mountain(s, x, y, mw, mh, c, sd, .66)
    for _ in range(rng.integers(0, 4)): pine(s, x + rng.uniform(-.42, .42) * mw, y + rng.uniform(-1, 2.4), rng.uniform(3.2, 4.8), a=.8)
def scatter(cx, cy, rx, ry, n, f):
    P = []
    for _ in range(n * 6):
        a, q = rng.uniform(0, math.tau), math.sqrt(rng.random()); x, y = cx + math.cos(a) * q * rx, cy + math.sin(a) * q * ry
        if min(math.hypot(x - a_, (y - b_ - 2) * 1.2) for a_, b_ in S_) > 17 and all(math.hypot(x - a_, (y - b_) * 1.5) > 3.2 for a_, b_ in P) and all(math.hypot(x - a_, y - b_) > 6 for a_, b_ in riv): P.append((x, y))
        if len(P) >= n: break
    for x, y in sorted(P, key=lambda q: q[1]): f(x, y)
scatter(104, 104, 38, 30, 74, lambda x, y: cedar(s, x, y, rng.uniform(5.4, 8.6), [GRN, BLU, GRN * .9][rng.integers(3)], .84)); scatter(76, 78, 24, 14, 26, lambda x, y: cedar(s, x, y, rng.uniform(6, 9), BLU, .84)); scatter(216, 122, 26, 13, 16, lambda x, y: pine(s, x, y, rng.uniform(4.2, 6))); scatter(150, 66, 34, 12, 16, lambda x, y: cedar(s, x, y, rng.uniform(5, 7), GRN, .84)); scatter(190, 60, 26, 18, 18, lambda x, y: pine(s, x, y, rng.uniform(4.4, 6.4)))
for cx, cy, a in ((146, 124, -.1), (189, 116, .15), (150, 100, .1), (62, 112, 0), (178, 92, -.05)):      # rice fields, stubble in rows
    for i in range(4):
        for j in range(3): x, y = cx + (i - 1.5) * 5.1 + j * 1.1, cy + (j - 1) * 3.2 + i * a * 3; s.poly([(x - 2.2, y - 1.2), (x + 2.2, y - 1.0), (x + 2.6, y + 1.2), (x - 1.8, y + 1.1)], (.80, .66, .32), .62, edge=.5); [s.line([(x - 1.6 + .9 * q, y - .6), (x - 1.5 + .9 * q, y + .6)], .22, a=.4) for q in range(4)]
for x0, x1, y, hh in ((-14, 58, 12, 6.4), (150, 212, 9, 6), (268, 316, 60, 5.6), (232, 312, 150, 7), (-10, 34, 82, 5.2), (92, 150, 164, 5.4), (196, 230, 160, 4.6)): mist(s, x0, x1, y, hh)
s.finish(.8); yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); e = np.minimum(np.minimum(xx, w - 1 - xx), np.minimum(yy, h - 1 - yy)) / K; rim = sm(1.2, 9, e + (n2 - .5) * 7 + (n1 - .5) * 4); s.c = pap * .95 * (1 - rim[..., None]) + s.c * rim[..., None]; s.c *= (.80 + .20 * sm(0, 26, e + (n1 - .5) * 10))[..., None]      # faded towards the torn edge
for q in (1, 2): fx = np.exp(-((xx / w - q / 3 + (n2 - .5) * .004) / .0011) ** 2) * .17; s.c *= (1 - fx)[..., None]; s.c += (np.exp(-((xx / w - q / 3 - .0032) / .0014) ** 2) * .05)[..., None]      # folded twice, carried in a sleeve
s.a = sm(.35, .75, e + (noise(h, w, 5 * K, rng) - .5) * 3.4 + (n3 - .5) * .9); s.save('iga', 1500, 850, 78)

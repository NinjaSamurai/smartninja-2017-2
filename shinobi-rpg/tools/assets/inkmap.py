"""Painted maps: top-down renders of the 3D areas -> ink and water colour. python -I inkmap.py <dir with NAME.png> <outdir>"""
import sys, os, glob, zlib
import numpy as np, cv2
src, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
def sm(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def noise(h, w, cell, rng, oct=4):
    r = np.zeros((h, w), np.float32); a = 1; t = 0
    for o in range(oct):
        g = rng.random((int(h / cell) + 4, int(w / cell) + 4)).astype(np.float32); r += a * cv2.resize(g, (int(g.shape[1] * cell) + 2, int(g.shape[0] * cell) + 2), interpolation=cv2.INTER_CUBIC)[:h, :w]; t += a; a *= .55; cell = max(1.3, cell / 2.1)
    return r / t
def kuwahara(img, r, n=8):
    y, x = np.mgrid[-r:r + 1, -r:r + 1].astype(np.float32); ang = np.arctan2(y, x); d2 = (x * x + y * y) / (r * r); acc = np.zeros_like(img); wt = np.zeros(img.shape[:2], np.float32)
    for i in range(n):
        da = np.abs((ang - i * 2 * np.pi / n + np.pi) % (2 * np.pi) - np.pi); w = np.exp(-d2 * 2.2) * np.clip(1.25 - da / (np.pi / n) * .72, 0, 1); w[r, r] = 1; w /= w.sum(); m = cv2.filter2D(img, -1, w); s = cv2.filter2D(img * img, -1, w); a = 1 / (1 + (np.maximum(s - m * m, 0).sum(2) * 900) ** 4); acc += m * a[..., None]; wt += a
    return acc / np.maximum(wt, 1e-9)[..., None]
LW = np.array([.3, .59, .11], np.float32)
for f in sorted(glob.glob(src + '/*.png')):
    nm = os.path.basename(f)[:-4]; rng = np.random.default_rng(zlib.crc32(nm.encode())); im = cv2.imread(f)[..., ::-1].astype(np.float32) / 255; W = 1000; s = W / max(im.shape[1], im.shape[0]); im = cv2.resize(im, None, fx=s, fy=s, interpolation=cv2.INTER_AREA); h, w = im.shape[:2]
    L = im @ LW; lo, hi = np.percentile(L, 2), np.percentile(L, 97); im = np.clip((im - lo * .8) / (hi - lo * .8), 0, 1) ** (.62 if np.median(L) < .16 else .9); im = np.clip(im, 0, 1)
    fl = np.clip(kuwahara(np.clip(kuwahara(im, 5), 0, 1), 3), 0, 1); L = fl @ LW; mx, mn = fl.max(2), fl.min(2); hue = fl / np.maximum(mx, .05)[..., None]; sat = (mx - mn) / np.maximum(mx, .05)
    n1, n2, n3 = noise(h, w, 140, rng), noise(h, w, 24, rng), noise(h, w, 3, rng, 2); pap = np.array([228, 214, 186], np.float32)[None, None] / 255 * (1 + (n1 - .5) * .16 + (n3 - .5) * .07)[..., None]; ink = np.array([.10, .09, .10], np.float32)
    wash = 1 - (1 - hue) * (np.clip(sat, 0, 1) * .58)[..., None] * (1 - (n2 - .5) * .5)[..., None]; g = cv2.GaussianBlur(np.power(np.clip(im @ LW, 0, 1), .6), (0, 0), .9); dog = cv2.GaussianBlur(g, (0, 0), 1.0) - cv2.GaussianBlur(g, (0, 0), 2.1); ln = sm(.012, .06, -dog) * sm(.2, .48, n2 * .7 + n3 * .3 + .08) * .75
    l2 = np.power(L, .7) + (n1 - .5) * .08; ton = .16 * (1 - sm(.55, .70, l2)) + .20 * (1 - sm(.34, .44, l2)) + .20 * (1 - sm(.18, .27, l2)); ton = np.clip(ton * (1 - (n3 - .5) * .3), 0, .8)
    o = pap * wash; o = o * (1 - ton[..., None]) + ink * ton[..., None]; o = o * (1 - ln[..., None]) + ink * ln[..., None]
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); e = np.minimum(np.minimum(xx, w - 1 - xx), np.minimum(yy, h - 1 - yy)); fr = sm(6, 58, e + (n2 - .5) * 60 + (n1 - .5) * 30); o = pap * (1 - fr[..., None]) + o * fr[..., None]; ed = sm(1, 3, e + (noise(h, w, 22, rng) - .5) * 14 + (n3 - .5) * 4 - 2)
    cv2.imwrite(f'{out}/{nm}.webp', cv2.cvtColor((np.clip(np.dstack([o, ed]), 0, 1) * 255 + .5).astype(np.uint8), cv2.COLOR_RGBA2BGRA), [cv2.IMWRITE_WEBP_QUALITY, 74]); print(nm, w, h, os.path.getsize(f'{out}/{nm}.webp') // 1024)

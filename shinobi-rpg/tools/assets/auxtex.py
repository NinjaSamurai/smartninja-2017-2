"""Tiling helper textures: noise fields, water normals+foam, character material details."""
import numpy as np, cv2, os, math
from scipy.spatial import cKDTree
O = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../www/assets3d'); r = np.random.RandomState(3)
def fnoise(n, lo, hi, p=1.0, seed=0):
    """spectral tiling noise, band-limited to [lo,hi] cycles, power falloff p; 0..1 by rank-ish normalise"""
    q = np.random.RandomState(seed); f = np.fft.fftfreq(n) * n; k = np.hypot(*np.meshgrid(f, f)); a = np.where((k >= lo) & (k <= hi), 1 / np.maximum(k, 1) ** p, 0); z = np.fft.ifft2(a * np.exp(2j * np.pi * q.rand(n, n))).real; z = (z - z.mean()) / z.std(); return np.clip(z / 5 + .5, 0, 1)
def worley(n, c, seed, k=1):
    q = np.random.RandomState(seed); P = q.rand(c, 2); P9 = np.concatenate([P + [i, j] for i in (-1, 0, 1) for j in (-1, 0, 1)]); g = (np.stack(np.meshgrid(np.arange(n), np.arange(n)), -1) + .5) / n; d = cKDTree(P9).query(g.reshape(-1, 2), k=2)[0].reshape(n, n, 2); return d
def norm_from(h, s): gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * s; gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * s; l = np.sqrt(gx * gx + gy * gy + 1); return -gx / l, gy / l
def save(name, a): cv2.imwrite(f'{O}/{name}', np.round(np.clip(a, 0, 1)[..., [2, 1, 0, 3]] * 255).astype(np.uint8))
n = 512; save('noise.png', np.dstack([fnoise(n, 1, 14, 1.35, 1), fnoise(n, 3, 40, 1.1, 2), fnoise(n, 8, 120, .8, 3), fnoise(n, 1, 6, .5, 4)])[:, :, :])
w = worley(n, 90, 5); w2 = worley(n, 260, 6); crest = 1 - np.clip((w[..., 1] - w[..., 0]) * 16, 0, 1); foam = np.clip(crest ** 1.6 * .8 + (1 - np.clip((w2[..., 1] - w2[..., 0]) * 26, 0, 1)) ** 1.5 * .55, 0, 1) * (.45 + .8 * fnoise(n, 2, 20, 1, 7))
h = fnoise(n, 2, 34, 1.15, 8) * 1.0 + .25 * (1 - np.abs(fnoise(n, 3, 26, 1.0, 9) * 2 - 1)); nx, ny = norm_from(h, 10); caus = worley(n, 60, 11); c = np.clip(1 - (caus[..., 1] - caus[..., 0]) * 13, 0, 1) ** 3; save('water.png', np.dstack([nx * .5 + .5, ny * .5 + .5, foam, c]))
# character detail layers, 256 px each, stacked vertically: normal.xy, albedo mult, roughness mult
m = 256; yy, xx = np.mgrid[0:m, 0:m] / m; L = []
def lay(h, s, alb, ro): a, b = norm_from(h, s); L.append(np.dstack([a * .5 + .5, b * .5 + .5, np.clip(alb, 0, 1), np.clip(ro, 0, 1)]))
N = lambda lo, hi, p, s: fnoise(m, lo, hi, p, s)
lay(N(10, 90, .6, 1) * .5 + worley(m, 900, 2)[..., 0] * 6, 1.2, .5 + (N(2, 20, 1, 3) - .5) * .25, .5 + (N(4, 60, .7, 4) - .5) * .4)                       # skin
def weave(k, seed, fray): 
    u = np.sin(xx * math.tau * k); v = np.sin(yy * math.tau * k); s = np.sign(np.sin(xx * math.tau * k / 2) * np.sin(yy * math.tau * k / 2)); return (np.where(s > 0, np.abs(v), np.abs(u)) * (.75 + .5 * N(3, 80, .3, seed) * fray))
t = weave(32, 5, 1); lay(t, 2.2, .5 + (t - .5) * .28 + (N(2, 30, 1, 6) - .5) * .35 + (N(1, 3, 0, 31) - .5) * .2, .5 + (N(2, 40, .8, 7) - .5) * .2)                         # linen
t = weave(64, 8, .5); lay(t, .8, .5 + (t - .5) * .10 + (N(2, 12, 1, 9) - .5) * .12, .42 + (N(2, 20, 1, 10) - .5) * .15)                                              # silk
w = worley(m, 420, 11); lay(np.clip((w[..., 1] - w[..., 0]) * 14, 0, 1) * .8 + N(4, 60, .8, 12) * .5, 1.8, .5 + (N(2, 30, 1, 13) - .5) * .5, .45 + (N(3, 50, .8, 14) - .5) * .5)   # leather
sc = N(20, 120, .2, 15); lay(N(1, 6, 1, 16) * .4 + sc * .10, 1.2, .5 + (sc > .74) * .12 - (N(2, 24, 1, 17) > .70) * .2, .30 + (N(3, 40, .8, 18) - .5) * .5)                      # lacquer
br = fnoise(m, 30, 128, 0, 19); br = cv2.GaussianBlur(np.tile(br, (3, 3)), (61, 1), 18)[m:2 * m, m:2 * m]; br = (br - br.mean()) / br.std() * .12 + .5; lay(br, 1.0, .5 + (br - .5) * .6 - (N(2, 20, 1, 20) > .72) * .16, .42 + (N(2, 30, 1, 21) - .5) * .5)   # metal
st = np.sin((xx + .02 * N(1, 8, 1, 22)) * math.tau * 26) * .5 + .5; bnd = np.clip(np.sin(yy * math.tau * 8) * 6, 0, 1); lay(st * .7 + bnd * .35, 3, .45 + st * .22 + (N(3, 60, .5, 23) - .5) * .5, .6 + 0 * st)                                  # straw
hs = fnoise(m, 24, 128, .1, 24); hs = cv2.GaussianBlur(np.tile(hs, (3, 3)), (1, 101), sigmaX=.1, sigmaY=26)[m:2 * m, m:2 * m]; hs = (hs - hs.mean()) / hs.std() * .16 + .5; lay(hs, 3.2, .5 + (hs - .5) * 1.0, .42 + (hs - .5) * .5)                       # hair
wd = fnoise(m, 6, 128, .5, 25); wd = cv2.GaussianBlur(np.tile(wd, (3, 3)), (1, 121), sigmaX=.1, sigmaY=36)[m:2 * m, m:2 * m]; wd = (wd - wd.mean()) / wd.std() * .16 + .5; lay(wd, 2.0, .5 + (wd - .5) * .8, .5 + 0 * wd)                                   # wood
lay(0 * xx, 0, .5 + 0 * xx, .12 + 0 * xx)                                                                                                                 # eye
cd = np.sin((xx + yy) * math.tau * 24) * .5 + .5; lay(cd, 2.5, .42 + cd * .2, .6 + 0 * cd)                                                                                    # cord
fr = fnoise(m, 24, 128, .3, 26); fr = cv2.GaussianBlur(np.tile(fr, (3, 3)), (1, 31), sigmaX=.6, sigmaY=8)[m:2 * m, m:2 * m]; fr = (fr - fr.mean()) / fr.std() * .17 + .5; lay(fr, 4, .5 + (fr - .5) * 1.3, .7 + 0 * fr)                                   # fur
save('chardet.png', np.concatenate(L)); print(len(L), [(f, os.path.getsize(f'{O}/{f}') // 1024) for f in ('noise.png', 'water.png', 'chardet.png')])

"""Brush strokes, ink washes and paper for the interface. python -I inkui.py <outdir>"""
import sys, os
import numpy as np, cv2
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
out = sys.argv[1]; os.makedirs(out, exist_ok=True); tot = 0
def noise(h, w, cx, cy, rng, oct=4, k=.55):
    r = np.zeros((h, w), np.float32); a = 1; t = 0
    for o in range(oct):
        gh, gw = int(h / cy) + 4, int(w / cx) + 4; g = rng.random((gh, gw)).astype(np.float32); r += a * cv2.resize(g, (int(gw * cx) + 2, int(gh * cy) + 2), interpolation=cv2.INTER_CUBIC)[:h, :w]; t += a; a *= k; cx = max(1.2, cx / 2.1); cy = max(1.2, cy / 2.1)
    return r / t
def sm(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def save(n, rgb, a, q=82):
    global tot; h, w = a.shape; rgb = np.broadcast_to(np.asarray(rgb, np.float32), (h, w, 3)); o = np.dstack([rgb[..., ::-1], a]); cv2.imwrite(f'{out}/{n}.webp', (np.clip(o, 0, 1) * 255 + .5).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, q]); s = os.path.getsize(f'{out}/{n}.webp'); tot += s; print(n, w, h, s // 1024, 'KB')
def stroke(w, h, seed, dry=.55, taper=.12, wob=.12, body=1.0):
    """one pull of a wide flat brush from left to right: wet start, bristles open towards the end"""
    rng = np.random.default_rng(seed); S = 2; W, H = w * S, h * S; y, x = np.mgrid[0:H, 0:W].astype(np.float32); u = x / W; v = y / H * 2 - 1
    mid = (noise(4, W, W / 3, 4, rng, 3)[1] - .5) * wob; v = v - mid[None]
    hw = .80 * (1 - .10 * u); hw = hw * np.clip(np.sqrt(np.clip(u / .035, 0, 1)), 0, 1) ** .7; hw = hw * (1 - .55 * sm(1 - taper, 1, u)); eb = (noise(H, W, 60 * S, 5 * S, rng, 3) - .5) * .20; e = sm(0, .09, hw - np.abs(v) + eb)
    br = noise(H, W, W * .55, 2.3 * S, rng, 3, .7); br = (br - br.min()) / (br.max() - br.min()); th = (1 - dry) + 0 * u; op = sm(.0, .20, br - sm(.30, 1.08, u + (noise(H, W, 90 * S, 7 * S, rng, 2) - .5) * .5) * dry * 1.05)
    end = 1 - sm(.90, 1.0, u + (br - .5) * .20); pool = .84 + .16 * noise(H, W, 120 * S, 30 * S, rng, 3) + .12 * np.exp(-((np.abs(v) - hw + .08) / .06) ** 2); a = e * op * end * pool * body
    return np.clip(cv2.resize(a, (w, h), interpolation=cv2.INTER_AREA), 0, 1)
save('stroke', (1, 1, 1), stroke(1024, 150, 3)); save('stroke2', (1, 1, 1), stroke(900, 56, 11, .5, .2, .2)); save('line', (1, 1, 1), stroke(1200, 20, 21, .42, .3, .35))
# dialogue ground: solid below, brushed upper edge
def ground(w, h, seed):
    rng = np.random.default_rng(seed); y, x = np.mgrid[0:h, 0:w].astype(np.float32); u = x / w; t = y / h; top = .30 + (noise(4, w, w / 2.4, 4, rng, 3)[1][None] - .5) * .16; br = noise(h, w, w * .30, 3.2, rng, 3, .7); br = (br - br.min()) / (br.max() - br.min()); eb = noise(h, w, 240, 9, rng, 3)
    d = t - top; a = sm(-.02, .16, d + (br - .55) * .24 * (1 - sm(.0, .45, d)) + (eb - .5) * .10); return a * (.88 + .08 * eb) * sm(.10, .20, t + .04)
save('ground', (1, 1, 1), ground(1600, 420, 5), 74)
def wash(n, seed):
    rng = np.random.default_rng(seed); y, x = np.mgrid[0:n, 0:n].astype(np.float32) / n * 2 - 1; d = np.hypot(x, y) + (noise(n, n, n * .5, n * .5, rng, 5) - .5) * .9; a = 1 - sm(.40, .92, d); r = np.exp(-((d - .76) / .05) ** 2) * .35 * (1 - sm(.92, 1.0, np.hypot(x, y))); g = noise(n, n, 60, 60, rng, 4); return np.clip(a * (.70 + .35 * g) + r * .5 * g, 0, 1) * (1 - sm(.90, 1.0, np.maximum(np.abs(x), np.abs(y))))
save('wash', (1, 1, 1), wash(512, 8), 70)
def enso(n, seed):
    rng = np.random.default_rng(seed); S = 2; N = n * S; y, x = np.mgrid[0:N, 0:N].astype(np.float32) / N * 2 - 1; r = np.hypot(x, y); a = (np.arctan2(y, x) + 2.35) % (2 * np.pi) / (2 * np.pi); rad = .76 + .02 * np.sin(a * 6.28 + 1) - .035 * a; hw = (.115 - .055 * a) * (.55 + .45 * np.clip(a / .04, 0, 1) ** .5); v = (r - rad) / hw
    # bristles run along the ring
    g = rng.random(64).astype(np.float32); g = cv2.GaussianBlur(cv2.resize(g[None], (512, 1), interpolation=cv2.INTER_CUBIC), (0, 0), 1)[0]; br = np.interp(np.clip(v * .5 + .5, 0, 1), np.linspace(0, 1, 512), g) * .8 + .2 * noise(N, N, 40, 40, rng, 3); op = sm(.02, .28, br - sm(.42, .98, a) * .72); e = sm(1.05, .78, np.abs(v) + (noise(N, N, 26, 26, rng, 3) - .5) * .35); en = 1 - sm(.93, .985, a + (br - .5) * .05)
    return cv2.resize(np.clip(e * op * en * (.82 + .18 * noise(N, N, 90, 90, rng, 3)), 0, 1), (n, n), interpolation=cv2.INTER_AREA)
save('enso', (1, 1, 1), enso(384, 4), 80)
def seal(n, seed):
    rng = np.random.default_rng(seed); y, x = np.mgrid[0:n, 0:n].astype(np.float32) / n * 2 - 1; q = (np.abs(x) ** 7 + np.abs(y) ** 7) ** (1 / 7) + (noise(n, n, 16, 16, rng, 3) - .5) * .09; a = sm(.93, .87, q); g = noise(n, n, 5, 5, rng, 3); h = noise(n, n, 44, 44, rng, 2); return a * (1 - sm(.60, .74, g * .6 + h * .5) * .8)
save('seal', (1, 1, 1), seal(160, 12), 80)
def paper(w, h, seed, deck=3.2, tone=(228, 214, 186), vig=.22, stain=.16):
    rng = np.random.default_rng(seed); base = np.array(tone, np.float32) / 255; f = noise(h, w, w * .22, w * .22, rng) - .5; g = noise(h, w, 3, 3, rng, 2) - .5; im = base[None, None] * (1 + f * stain + g * .07)[..., None]; fib = np.zeros((h, w), np.float32)
    for _ in range(int(w * h / 1500)):
        x, y, a, L = rng.random() * w, rng.random() * h, rng.random() * 6.28, 8 + rng.random() * 30; pts = [(x, y)]
        for _ in range(6): a += (rng.random() - .5) * .9; x += np.cos(a) * L / 6; y += np.sin(a) * L / 6; pts.append((x, y))
        cv2.polylines(fib, [np.array(pts, np.float32).round().astype(np.int32)], False, float(rng.random() * .8 + .2), 1, cv2.LINE_AA)
    im = im * (1 - cv2.GaussianBlur(fib, (0, 0), .7)[..., None] * np.array([.09, .12, .17], np.float32)); yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); e = np.minimum(np.minimum(xx, w - 1 - xx), np.minimum(yy, h - 1 - yy)); ed = sm(1.0, 3.2, e + (noise(h, w, 22, 22, rng, 3) - .5) * deck * 4 + (noise(h, w, 4, 4, rng, 2) - .5) * deck - deck * .55); im = im * (1 - vig * (1 - sm(0, min(w, h) * .20, e)))[..., None]; return np.clip(im, 0, 1), ed
im, a = paper(192, 192, 31); save('tile', im, a, 84); im, a = paper(1200, 720, 33, 4.5); save('sheet', im, a, 72)
print('total', tot // 1024, 'KB')

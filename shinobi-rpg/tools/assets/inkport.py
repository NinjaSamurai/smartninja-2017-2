"""Paint portraits: studio renders of the game's own 3D characters -> ink and colour wash on washi paper.
   python -I inkport.py <dir with NAME_w.png / NAME_b.png> <outdir> [names...]"""
import sys, os, glob, zlib
import numpy as np, cv2
src, out = sys.argv[1], sys.argv[2]; names = sys.argv[3:] or sorted(os.path.basename(f)[:-6] for f in glob.glob(src + '/*_w.png'))
OW, OH = 480, 560
HAT = dict(hanzaki=.72, monk_npc=.80, gate_guard=.74, ashigaru=.74, ronin=.80, priest=.68)
def noise(h, w, cell, rng, oct=4):
    r = np.zeros((h, w), np.float32); a = 1; t = 0
    for o in range(oct):
        gh, gw = max(2, int(h / cell) + 3), max(2, int(w / cell) + 3); g = rng.random((gh, gw)).astype(np.float32)
        r += a * cv2.resize(g, (int(gw * cell) + 1, int(gh * cell) + 1), interpolation=cv2.INTER_CUBIC)[:h, :w]; t += a; a *= .55; cell = max(1.5, cell / 2.1)
    return r / t
def kuwahara(img, r, n=8):
    """generalised Kuwahara: flat strokes that follow the forms, no photographic texture"""
    k = 2 * r + 1; y, x = np.mgrid[-r:r + 1, -r:r + 1].astype(np.float32); ang = np.arctan2(y, x); d2 = (x * x + y * y) / (r * r); acc = np.zeros_like(img); wt = np.zeros(img.shape[:2], np.float32)
    for i in range(n):
        da = np.abs((ang - i * 2 * np.pi / n + np.pi) % (2 * np.pi) - np.pi); w = np.exp(-d2 * 2.2) * np.clip(1.25 - da / (np.pi / n) * .72, 0, 1); w[r, r] = 1; w /= w.sum()
        m = cv2.filter2D(img, -1, w); s = cv2.filter2D(img * img, -1, w); v = np.maximum(s - m * m, 0).sum(2); a = 1 / (1 + (v * 900) ** 4); acc += m * a[..., None]; wt += a
    return acc / np.maximum(wt, 1e-9)[..., None]
AGE = dict( # years, drawn with a fine brush: x, y as parts of the card, quadratic strokes (from, bend, to, width)
    oldwoman=[(.345, .425, .376, .441, .41, .428, 3), (.465, .428, .50, .444, .54, .425, 3), (.355, .445, .38, .459, .415, .448, 2), (.475, .448, .51, .462, .552, .442, 2), (.546, .404, .575, .396, .605, .382, 2.4), (.55, .412, .58, .411, .612, .409, 2.4), (.547, .420, .575, .430, .603, .436, 2), (.418, .485, .396, .515, .404, .546, 3.2), (.474, .486, .516, .507, .520, .552, 3.2), (.358, .297, .44, .280, .53, .290, 2.4), (.372, .274, .45, .258, .535, .268, 2), (.432, .520, .434, .526, .433, .533, 1.6), (.455, .518, .457, .524, .456, .531, 1.6), (.48, .517, .483, .523, .482, .531, 1.6), (.43, .567, .46, .575, .49, .563, 2.2), (.575, .46, .592, .50, .572, .54, 2)],
    gonbei=[(.33, .476, .36, .490, .39, .477, 2.4), (.465, .477, .50, .492, .537, .474, 2.4), (.546, .454, .575, .445, .602, .433, 2.2), (.55, .464, .58, .465, .608, .464, 2.2), (.53, .49, .565, .51, .57, .54, 2.6)],
    gensai=[(.46, .516, .49, .530, .527, .513, 2.4), (.305, .516, .33, .528, .36, .518, 2.2), (.537, .494, .565, .487, .592, .477, 2.2), (.54, .505, .57, .507, .598, .508, 2.2), (.30, .352, .38, .336, .47, .346, 2.2), (.305, .376, .39, .362, .475, .371, 2), (.385, .435, .391, .45, .385, .465, 2.4), (.405, .43, .409, .445, .401, .46, 2), (.55, .56, .577, .59, .565, .625, 2.6)])
def sm(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def paper(h, w, rng):
    base = np.array([226, 212, 184], np.float32) / 255; f = noise(h, w, 90, rng) - .5; g = noise(h, w, 3, rng, 2) - .5; im = base[None, None] * (1 + f * .16 + g * .07)[..., None]
    fib = np.zeros((h, w), np.float32)
    for _ in range(150):
        x, y, a, L = rng.random() * w, rng.random() * h, rng.random() * 6.28, 10 + rng.random() * 34; pts = [(x, y)]
        for _ in range(6): a += (rng.random() - .5) * .9; x += np.cos(a) * L / 6; y += np.sin(a) * L / 6; pts.append((x, y))
        cv2.polylines(fib, [np.array(pts, np.float32).round().astype(np.int32)], False, float(rng.random() * .8 + .2), 1, cv2.LINE_AA)
    fib = cv2.GaussianBlur(fib, (0, 0), .7); return np.clip(im * (1 - fib[..., None] * np.array([.10, .13, .18], np.float32)), 0, 1)
for nm in names:
    rng = np.random.default_rng(zlib.crc32(nm.encode()))
    W = cv2.imread(f'{src}/{nm}_w.png')[..., ::-1].astype(np.float32) / 255; B = cv2.imread(f'{src}/{nm}_b.png')[..., ::-1].astype(np.float32) / 255
    al = 1 - np.clip((W - B).min(2) / max(.2, float((W - B)[5, 5].min())), 0, 1); al = sm(.15, .85, al); col = np.where(al[..., None] > .02, B / np.maximum(al[..., None], .05), 0); col = np.clip(col, 0, 1)
    # frame: head slightly above the middle, face towards the text
    H0, W0 = al.shape; ys, xs = np.where(al > .5); top = ys.min(); band = (ys < top + H0 * .30); 
    if nm == 'kuro': xl = np.percentile(xs[band], 1); cx = xl + H0 * .22; cw = H0 * .66; top -= H0 * .01
    elif nm == 'tozo': cx = W0 * .47; cw = H0 * .72
    elif nm in HAT: cx = W0 * .50; cw = H0 * HAT[nm]
    else: cx = W0 * .485; cw = H0 * .60
    ch = cw * OH / OW; x0 = int(cx - cw / 2); y0 = int(H0 * .355 - ch * .56) if nm in HAT else int(top - ch * .10); x1, y1 = int(x0 + cw), int(y0 + ch)
    P = 400; pad = lambda a, v: cv2.copyMakeBorder(a, P, P, P, P, cv2.BORDER_CONSTANT, value=v); S = 2; w, h = OW * S, OH * S
    cr = lambda a, v: cv2.resize(pad(a, v)[y0 + P:y1 + P, x0 + P:x1 + P], (w, h), interpolation=cv2.INTER_AREA if cw > w else cv2.INTER_CUBIC)
    # continue the body below the render's edge instead of a hard cut
    col, al = np.clip(cr(col, 0), 0, 1), np.clip(cr(al, 0), 0, 1); n1 = noise(h, w, 130, rng); n2 = noise(h, w, 26, rng); n3 = noise(h, w, 5, rng, 2)
    pap = paper(h, w, rng); mixc = col * al[..., None] + (1 - al[..., None]) * .86
    flat = kuwahara(mixc, 9); flat = kuwahara(np.clip(flat, 0, 1), 5); flat = np.clip(flat, 0, 1); lum = flat @ np.array([.3, .59, .11], np.float32)
    # --- line ink: extended difference of gaussians on the smoothed picture, width breathes with the noise
    Lm = cv2.GaussianBlur(mixc @ np.array([.3, .59, .11], np.float32), (0, 0), .8); Lm = np.power(np.clip(Lm, 0, 1), .55)
    def dog(s): g1 = cv2.GaussianBlur(Lm, (0, 0), s); g2 = cv2.GaussianBlur(Lm, (0, 0), s * 1.7); return g1 - g2
    ln = np.maximum(sm(.010, .050, -dog(1.9)) * .9, sm(.016, .06, -dog(4.2)) * .75)
    # contour of the silhouette, brushed: thick below and right, dry on the lit side
    a2 = cv2.GaussianBlur(al, (0, 0), 3.2); con = np.clip(1 - np.abs(a2 - .5) * 2, 0, 1); gx = cv2.Sobel(a2, cv2.CV_32F, 1, 0); gy = cv2.Sobel(a2, cv2.CV_32F, 0, 1); lit = (gx + gy) / (np.hypot(gx, gy) + 1e-4); con = sm(.35, .8, con * (1.0 - .35 * lit)) * sm(.28, .5, n1 * .5 + n2 * .5 + .12); ln = np.maximum(ln, con * .9)
    ln *= sm(.22, .46, n2 * .6 + n3 * .4 + .10)
    for q in AGE.get(nm, []):
        lay = np.zeros((h, w), np.float32); p0, p1, p2 = [np.array(q[i:i + 2]) * [w, h] for i in (0, 2, 4)]; t = np.linspace(0, 1, 26)[:, None]; P_ = (1 - t) ** 2 * p0 + 2 * t * (1 - t) * p1 + t * t * p2
        for i in range(25): cv2.line(lay, tuple(np.round(P_[i] * 16).astype(int)), tuple(np.round(P_[i + 1] * 16).astype(int)), 1.0, max(1, int(round(q[6] * (.35 + .85 * np.sin(np.pi * (i + 1) / 26))))), cv2.LINE_AA, 4)
        ln = np.maximum(ln, cv2.GaussianBlur(lay, (0, 0), .9) * .62 * (.75 + .5 * n2))
    # --- washes: three tones of ink with soft, granulating borders
    l2 = np.power(np.clip(lum, 0, 1), .62) + (n1 - .5) * .10 + (n2 - .5) * .08
    ton = .20 * (1 - sm(.62, .72, l2)) + .26 * (1 - sm(.42, .50, l2)) + .30 * (1 - sm(.22, .30, l2)) + .14 * (1 - sm(.10, .16, l2))
    edge = np.abs(cv2.GaussianBlur(ton, (0, 0), 2) - cv2.GaussianBlur(ton, (0, 0), 6)) * 1.2; ton = np.clip(ton + edge * .6, 0, .95) * (1 - (n3 - .5) * .22)
    # black hair and iron stay black: neutral, naturally dark areas take a second load of ink, combed along the strands
    mx_ = flat.max(2); st_ = (mx_ - flat.min(2)) / np.maximum(mx_, .05); drk = (1 - sm(.16, .34, st_)) * (1 - sm(.20, .40, lum)) * al; drk = cv2.GaussianBlur(drk, (0, 0), 1.5); gl = sm(.10, .30, lum + (n3 - .5) * .10) * .30; ton = np.maximum(ton, drk * (.93 - gl))
    # --- colour wash: the character's own colours, thinned with water
    mx = flat.max(2); mn = flat.min(2); sat = (mx - mn) / np.maximum(mx, .05); hue = flat / np.maximum(mx[..., None], .04); red = sm(.50, .68, (flat[..., 0] - np.maximum(flat[..., 1], flat[..., 2])) / np.maximum(mx, .06)) * sm(.05, .14, mx)
    wash = 1 - (1 - np.power(hue, 1.0)) * (np.clip(sat, 0, 1) * .55 + .22 * red)[..., None]; wash = 1 - (1 - wash) * (1 - (n2 - .5) * .5)[..., None]
    ink = np.array([.085, .080, .095], np.float32); fig = pap * wash
    vr = np.array([.70, .10, .07], np.float32); rk = (red * .82 * (1 - (n2 - .5) * .35))[..., None]; fig = fig * (1 - rk) + fig * vr * 1.25 * rk
    tr = ton * (1 - red * .55); fig = fig * (1 - tr[..., None]) + ink * tr[..., None]
    # paper white in the highlights of face and cloth
    hi = sm(.66, .86, l2) * .35; fig = fig * (1 - hi[..., None]) + pap * 1.03 * hi[..., None]
    # --- background: one wet ink cloud behind the figure
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); n0 = noise(h, w, 420, rng, 3); d = np.hypot((xx - w * .60) / (w * .50), (yy - h * .44) / (h * .46)) + (n0 - .5) * 1.0 + (n2 - .5) * .16
    cl = 1 - sm(.62, .98, d); ce = np.exp(-((d - .80) / .07) ** 2) * .5; bg = np.clip(cl * (.30 + (n0 - .5) * .42) + ce * .10, 0, .6) * (1 - (n3 - .5) * .3); back = pap * (1 - bg[..., None]) + ink * bg[..., None]
    halo = sm(.02, .35, cv2.GaussianBlur(al, (0, 0), 5)) * (1 - al); back = back * (1 - .35 * halo[..., None]) + pap * .35 * halo[..., None]
    # the body dissolves into dry brush at the bottom
    fd = 1 - sm(.80, .99, yy / h + (n2 - .5) * .22 + (cv2.resize(noise(h, 60, 6, rng, 2), (w, h)) - .5) * .10); A = (al * fd)[..., None]; im = back * (1 - A) + fig * A
    im = im * (1 - (ln * (.35 + .65 * fd) * sm(.0, .06, a2))[..., None] * .92) + ink * (ln * (.35 + .65 * fd) * sm(.0, .06, a2))[..., None] * .92
    # deckled card edge
    e = np.minimum(np.minimum(xx, w - xx), np.minimum(yy, h - yy)); ed = sm(3, 7, e + (noise(h, w, 34, rng) - .5) * 26 + (n3 - .5) * 6); im *= (1 - .22 * (1 - sm(0, 90, e)))[..., None]
    o = np.dstack([np.clip(im, 0, 1), ed]); o = cv2.resize(o, (OW, OH), interpolation=cv2.INTER_AREA); u = (np.clip(o, 0, 1) * 255 + .5).astype(np.uint8)
    os.makedirs(out, exist_ok=True); cv2.imwrite(f'{out}/{nm}.webp', cv2.cvtColor(u, cv2.COLOR_RGBA2BGRA), [cv2.IMWRITE_WEBP_QUALITY, 84]); print(nm, os.path.getsize(f'{out}/{nm}.webp') // 1024, 'KB')

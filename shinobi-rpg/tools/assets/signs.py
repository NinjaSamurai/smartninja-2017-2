"""signs.webp: 4x4 cells of 256: shop signs, crests, gold screen painting, grave text, lantern text (fonts: Yuji Boku / Yuji Syuku, SIL OFL)"""
import os, glob, io, math, numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
EXT = os.environ.get('KG_EXT', '/home/user/ext'); O = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../www/assets3d'); F = {}
def font(ch, fam, px):
    k = (ch, fam)
    if k not in F:
        for f in sorted(glob.glob(f'{EXT}/fonts/fontsource-{fam}-*/package/files/*japanese*.woff2')):
            t = TTFont(f, lazy=True)
            if ord(ch) in t.getBestCmap(): t.flavor = None; b = io.BytesIO(); t.save(b); F[k] = b.getvalue(); break
        else: raise SystemExit('no glyph ' + ch)
    return ImageFont.truetype(io.BytesIO(F[k]), px)
def glyph(im, ch, cx, cy, px, col, fam='yuji-boku'): f = font(ch, fam, px); b = f.getbbox(ch); ImageDraw.Draw(im).text((cx - (b[0] + b[2]) / 2, cy - (b[1] + b[3]) / 2), ch, font=f, fill=col)
def noise(h, w, s, seed): r = np.random.RandomState(seed); n = cv2.GaussianBlur(r.randn(h, w).astype(np.float32), (0, 0), s); return (n / n.std())[..., None]
S = 256; A = np.zeros((1024, 1024, 3), np.float32)
def cell(i, im, wear=6, seed=0, s=1.2):
    a = np.asarray(im.convert('RGB'), np.float32); a = a * (1 + .05 * noise(*a.shape[:2], 14, seed)) + wear * noise(*a.shape[:2], s, seed + 1); h, w = a.shape[:2]; y, x = i // 4 * S, i % 4 * S; A[y:y + h, x:x + w] = np.clip(a, 0, 255)
new = lambda c, w=S, h=S: Image.new('RGB', (w, h), c)
for i, ch in enumerate('酒宿茶薬'):        # noren cloth: dyed indigo / rust with resist-white brush characters
    im = new([(28, 40, 74), (96, 34, 26), (52, 66, 40), (34, 42, 60)][i]); glyph(im, ch, 128, 128, 170, (226, 218, 200)); cell(i, im, 5, i)
im = new((224, 216, 198)); [glyph(im, c, 128, 70 + 112 * i, 108, (26, 24, 28)) for i, c in enumerate('奉行')]; cell(0, im, 5, 27)     # the magistrate's office
im = new((92, 62, 38)); glyph(im, '鍛', 128, 72, 104, (22, 16, 12)); glyph(im, '冶', 128, 184, 104, (22, 16, 12)); cell(4, im, 5, 9)
im = new((214, 198, 166)); d = ImageDraw.Draw(im); [d.line([(0, y), (256, y)], fill=(176, 154, 116), width=2) for y in range(8, 256, 13)]; glyph(im, '米', 128, 128, 150, (30, 24, 20)); cell(5, im, 6, 11)
def crow(d, cx, cy, s, col):
    P = lambda pts: d.polygon([(cx + x * s, cy + y * s) for x, y in pts], fill=col)
    for m in (-1, 1): P([(m * .06, -.12), (m * .34, -.42), (m * .78, -.62), (m * .70, -.42), (m * .92, -.36), (m * .74, -.20), (m * .88, -.08), (m * .62, -.02), (m * .66, .14), (m * .40, .10), (m * .16, .26)])
    P([(-.17, -.1), (0, -.34), (.17, -.1), (.15, .28), (0, .5), (-.15, .28)]); P([(-.11, -.30), (-.05, -.52), (.06, -.56), (.14, -.48), (.34, -.40), (.13, -.36), (.08, -.24)]); P([(-.16, .3), (-.24, .74), (-.08, .56), (0, .80), (.08, .56), (.24, .74), (.16, .3)])
im = new((16, 14, 16)); d = ImageDraw.Draw(im); d.ellipse((28, 28, 228, 228), outline=(196, 40, 30), width=10); crow(d, 128, 132, 98, (196, 40, 30)); cell(6, im, 3, 13)
im = new((226, 218, 202)); d = ImageDraw.Draw(im); d.ellipse((30, 30, 226, 226), outline=(30, 30, 44), width=9); glyph(im, '影', 128, 128, 140, (30, 30, 44), 'yuji-syuku'); cell(7, im, 5, 15)
# folding screen: gold leaf squares, ink pine, red sun, crows
W, H = 1024, 256; g = np.zeros((H, W, 3), np.float32); r = np.random.RandomState(4)
for y in range(0, H, 43):
    for x in range(0, W, 43): g[y:y + 43, x:x + 43] = np.array([198, 152, 62]) * r.uniform(.86, 1.1); g[y:y + 1, x:x + 43] *= .82; g[y:y + 43, x:x + 1] *= .82
g *= 1 + .06 * noise(H, W, 30, 5); im = Image.fromarray(np.clip(g, 0, 255).astype(np.uint8)); d = ImageDraw.Draw(im); d.ellipse((716, 34, 800, 118), fill=(168, 44, 26))
def branch(x, y, a, L, w):
    n = 9; P = [(x, y)]
    for i in range(n): a += r.normal(0, .22); x += math.cos(a) * L / n; y += math.sin(a) * L / n; P.append((x, y)); d.line(P[-2:], fill=(38, 28, 20), width=max(1, int(w * (1 - i / n) + 1)))
    if L > 60:
        for k in range(3): i = r.randint(3, n); branch(*P[i], a + r.choice([-1, 1]) * r.uniform(.5, 1.0), L * .5, w * .55)
    else:
        for _ in range(2):
            cx, cy = x + r.normal(0, 14), y + r.normal(0, 7); R = r.uniform(24, 40)
            d.pieslice((cx - R, cy - R * .42, cx + R, cy + R * .58), 180, 360, fill=(30, 58, 42)); [d.line([(cx, cy + 3), (cx + math.cos(t) * R, cy - math.sin(t) * R * .45)], fill=(62, 92, 54), width=1) for t in np.linspace(.1, 3.04, 15)]
branch(40, 262, -.72, 330, 26); branch(150, 262, -.35, 420, 20); branch(1010, 262, -2.3, 260, 18)
for x, y, s in ((560, 80, 26), (610, 118, 19), (880, 70, 22), (640, 60, 14)): crow(d, x, y, s, (18, 16, 18))
for x in range(0, W + 1, 171): d.line([(x, 0), (x, H)], fill=(60, 36, 20), width=5)
cell(8, im, 3, 17)
im = new((128, 128, 122), 128); [glyph(im, c, 64, 26 + 34 * i, 32, (52, 52, 50), 'yuji-syuku') for i, c in enumerate('南無阿弥陀仏')]; cell(12, im, 5, 19)
im2 = new((236, 208, 150)); d = ImageDraw.Draw(im2); [d.line([(0, y), (256, y)], fill=(204, 168, 108), width=2) for y in range(6, 256, 15)]; [glyph(im2, c, 128, 52 + 76 * i, 66, (34, 20, 16)) for i, c in enumerate('御神燈')]; cell(13, im2, 5, 21)
im = new((24, 34, 66)); d = ImageDraw.Draw(im)      # seigaiha wave cloth
for y in range(-1, 9):
    for x in range(-1, 6):
        cx, cy = x * 56 + (y % 2) * 28, y * 30 + 30; [d.ellipse((cx - q, cy - q, cx + q, cy + q), fill=(24, 34, 66), outline=(150, 160, 180), width=2) for q in (28, 20, 12)]
cell(14, im, 4, 23)
im = new((150, 124, 82)); d = ImageDraw.Draw(im); q_ = np.random.RandomState(9); [d.line([(0, y), (256, y + int(q_.randint(-1, 2)))], fill=tuple(int(c * k) for c in (168, 142, 96)), width=3) for y in range(1, 256, 5) for k in [q_.uniform(.62, 1.15)]]; [d.line([(x, 0), (x, 256)], fill=(74, 56, 36), width=2) for x in range(20, 256, 43)]; cell(15, im, 9, 25)      # yoshizu: a reed mat tied over bamboo
Image.fromarray(np.clip(A, 0, 255).astype(np.uint8)).save(f'{O}/signs.webp', quality=88); print(os.path.getsize(f'{O}/signs.webp') // 1024, 'KB')

"""App icon: the brush circle and the character for shadow. Usage: python tools/icon.py (from shinobi-rpg/)"""
import io
import numpy as np
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W = 512; rng = np.random.default_rng(3)
n = sum(a * np.asarray(Image.fromarray((rng.random((s, s)) * 255).astype('uint8')).resize((W, W), 3), float) / 255 for s, a in ((8, .5), (32, .3), (128, .2)))
yy, xx = np.mgrid[0:W, 0:W] / W - .5; k = np.clip(1 - np.hypot(xx, yy + .06) * 1.25, 0, 1)[..., None]
bg = (np.array([14, 13, 18]) * (1 - k) + np.array([62, 52, 58]) * k) * (.78 + .44 * n[..., None])
im = Image.fromarray(np.clip(bg, 0, 255).astype('uint8')).convert('RGBA')
m = Image.open('www/assets3d/ui/enso.webp').convert('RGBA').getchannel('A').resize((420, 420), 1).point(lambda v: min(255, int(v * 1.25)))
red = Image.new('RGBA', (420, 420), (196, 48, 34, 255)); red.putalpha(m); im.alpha_composite(red, (46, 46))
f = TTFont('www/fonts/brush.woff2'); f.flavor = None; b = io.BytesIO(); f.save(b); b.seek(0); ft = ImageFont.truetype(b, 236)
d = ImageDraw.Draw(im); x0, y0, x1, y1 = d.textbbox((0, 0), '影', font=ft); p = ((W - x1 - x0) // 2, (W - y1 - y0) // 2)
sh = Image.new('RGBA', (W, W)); ImageDraw.Draw(sh).text((p[0] + 4, p[1] + 8), '影', font=ft, fill=(0, 0, 0, 200)); im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(7)))
ImageDraw.Draw(im).text(p, '影', font=ft, fill=(242, 232, 208, 255)); im.convert('RGB').save('android/res/drawable/icon.png', optimize=True)

"""Subset the OFL fonts to the glyphs the game really uses.
   python -I tools/fonts.py <dir with unpacked @fontsource packages> www/fonts"""
import sys, glob, re, os, tempfile
from fontTools import subset, merge
from fontTools.ttLib import TTFont
src, out = sys.argv[1], sys.argv[2]; here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
txt = ''
for f in glob.glob(here + '/www/js/*.js') + [here + '/www/index.html']:
    if f.endswith('r3d.js') or '/r3' in f: continue
    txt += open(f, encoding='utf8').read()
used = {ord(c) for c in txt if ord(c) > 127}
used |= {int(x) for x in re.findall(r'&#(\d+);', txt)} | {ord(c) for c in '影沼之忍血涙兄妹弟森村町峠砦城泉洞竹章終死一二三四五六七八九十第序壱弐参危毒煙盲破完道具装備宝物修行日誌地図設定刀鎧守力速耐気縁記国比済読'}
kan = {c for c in used if 0x2e80 <= c <= 0x9fff or 0xff00 <= c <= 0xffef}
print('kanji', len(kan), ''.join(map(chr, sorted(kan))))
lat = set(range(32, 127)) | {c for c in used if c < 0x2e80 and c not in kan} | set(range(0xa0, 0x180))
def sub(path, chars, dst, keep=False):
    f = TTFont(path); have = set(f.getBestCmap()) & chars
    if not have: return set()
    o = subset.Options(); o.layout_features = ['kern', 'liga', 'mark', 'mkmk', 'ccmp', 'locl', 'lnum', 'onum', 'tnum', 'pnum', 'c2sc', 'smcp'] if keep else []; o.hinting = False; o.notdef_outline = True; o.name_IDs = ['*'] if keep else [0, 1, 2, 13, 14]; o.drop_tables += ['vhea', 'vmtx', 'VORG', 'BASE'] if not keep else []
    s = subset.Subsetter(o); s.populate(unicodes=have); s.subset(f); f.flavor = None; f.save(dst); return have
def build(pkgdir, pat, chars, name, keep=False):
    tmp = tempfile.mkdtemp(); parts, left = [], set(chars)
    for p in sorted(glob.glob(f'{src}/{pkgdir}/package/files/{pat}')):
        if not left: break
        d = f'{tmp}/{len(parts)}.ttf'; h = sub(p, left, d, keep)
        if h: parts.append(d); left -= h
    if len(parts) == 1: f = TTFont(parts[0])
    else: f = merge.Merger().merge(parts)
    f.flavor = 'woff2'; os.makedirs(out, exist_ok=True); f.save(f'{out}/{name}.woff2'); print(name, os.path.getsize(f'{out}/{name}.woff2'), 'missing', ''.join(map(chr, sorted(left)))[:80])
L = 'fontsource-'
build('fontsource-yuji-boku-6.0.0', 'yuji-boku-*-400-normal.woff2', kan, 'brush')
build('fontsource-shippori-mincho-b1-6.0.0', 'shippori-mincho-b1-*-600-normal.woff2', kan | {c for c in used if 0x2190 <= c < 0x2e80} | set(range(32, 127)) | set(range(0xa0, 0x180)), 'mincho')
for w, st, n in ((500, 'normal', 'text'), (500, 'italic', 'text-i'), (600, 'normal', 'text-b')):
    build('npm/fontsource-spectral-6.0.0', f'spectral-latin*-{w}-{st}.woff2', lat, n, True)

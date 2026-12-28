"""Faces: features per character, UV-mapped head with fine geometry, baked skin (MakeHuman CC0 textures + painted brows, lids, stubble, hairline), real eyes, lashes, teeth and the weights of the face bones."""
import numpy as np, cv2, os, math, functools
import mhlib as mh
from scipy.optimize import least_squares
from scipy.spatial import cKDTree
SK = mh.EXT + '/mhdeb/x/usr/share/makehuman/data/skins/textures/'
NBF = 42; FB = dict(jaw=34, lidU=35, lidD=36, browI=37, browO=38, mouth=39, eyeL=40, eyeR=41)      # columns of the skinning palette
TS = 1024
lin = lambda c: np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
srgb = lambda c: np.where(c <= .0031308, c * 12.92, 1.055 * np.maximum(c, 1e-6) ** (1 / 2.4) - .055)
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a + 1e-9), 0, 1))
def B2(n, w): return [('l-' + n, w), ('r-' + n, w)]
def ex(*L):
    """flatten + add the folder: ('chin-width-incr', w) -> 'chin/chin-width-incr'"""
    o = []
    for e in L: o += e if isinstance(e, list) else [e]
    def d(n):
        k = n[2:] if n[:2] in ('l-', 'r-') else n; k = k.split('-')[0]; return {'cheek': 'cheek', 'eye': 'eyes', 'ear': 'ears', 'chin': 'chin', 'eyebrows': 'eyebrows', 'forehead': 'forehead', 'head': 'head', 'mouth': 'mouth', 'nose': 'nose', 'neck': 'neck', 'asym': 'asym'}[k]
    return [(d(n) + '/' + n, w) for n, w in o]
eyes_ = lambda sc=.25, up=.0, h=.0, bag=0, fold=0: B2('eye-scale-incr', sc) + (B2('eye-corner2-up', up) if up > 0 else B2('eye-corner2-down', -up) if up < 0 else []) + (B2('eye-height2-incr', h) if h > 0 else B2('eye-height2-decr', -h) if h < 0 else []) + (B2('eye-bag-incr', bag) if bag else []) + (B2('eye-eyefold-down', fold) if fold else [])
KIN = [('nose-width2-decr', .25), ('nose-greek-incr', .25), ('mouth-lowerlip-volume-incr', .25), ('mouth-cupidsbow-incr', .35)]      # what Ren, Yuki and Sota share
# x: MakeHuman targets, brow: (height above the eye, length, arch, angle, thickness, density), stub: beard shadow, lips: how much of the lip colour stays
F = {
 'ren': dict(x=ex(KIN, ('head-oval', .25), ('chin-bones-incr', .45), ('chin-prominent-incr', .30), ('chin-jaw-drop-decr', .15), B2('cheek-bones-incr', .45), B2('cheek-volume-decr', .30), eyes_(.36, .22, .08), ('nose-scale-vert-incr', .10), ('head-scale-horiz-decr', .25), ('eyebrows-trans-forward', .20), ('neck-scale-horiz-incr', .2), ('asym-brown-1-l', .25), ('asym-mouth-1-r', .2)), brow=(.0215, .043, .0040, .10, .95, 1.0), stub=.22, lips=.50, scar=[((.030, .012), (.043, -.010))]),
 'yuki': dict(x=ex(KIN, ('head-oval', .45), ('chin-width-decr', .35), B2('cheek-bones-incr', .30), eyes_(.34, .40, -.34), ('nose-scale-vert-decr', .15), ('nose-scale-horiz-decr', .20), ('mouth-upperlip-volume-incr', .20), ('eyebrows-trans-up', .1), ('asym-mouth-1-l', .15)), brow=(.0215, .040, .0050, .08, .62, .9), lips=.85),
 'sota': dict(x=ex(KIN, ('head-oval', .20), ('chin-bones-incr', .2), B2('cheek-volume-incr', .15), eyes_(.36, .20, .06), ('nose-scale-vert-decr', .10), ('eyebrows-trans-down', .1), ('asym-eye-1-l', .2)), brow=(.0215, .041, .0045, .04, .95, 1.0), stub=.06, lips=.60),
 'gonbei': dict(x=ex(('nose-scale-horiz-incr', .45), ('nose-volume-incr', .40), ('nose-hump-incr', .25), B2('cheek-volume-decr', .55), B2('cheek-bones-incr', .40), eyes_(.25, -.25, -.10, .5, .3), ('mouth-angles-up', .35), ('forehead-temple-decr', .3), B2('ear-scale-incr', .35), B2('ear-lobe-incr', .4), ('asym-mouth-2-l', .35), ('asym-eye-3-r', .3)), brow=(.0235, .044, .0065, -.22, 1.5, .8), stub=.5, lips=.35, long=1.8),
 'man': dict(x=ex(('head-round', .25), ('nose-scale-horiz-incr', .35), ('nose-flaring-incr', .25), B2('cheek-bones-incr', .25), eyes_(.22, .05, -.05, .15), ('chin-prominent-decr', .15), ('mouth-scale-horiz-incr', .15), ('asym-nose-1-l', .25), ('asym-jaw-1-r', .25)), brow=(.0225, .043, .0045, -.04, 1.05, 1.0), stub=.45, lips=.45, age=.58),
 'merchant': dict(x=ex(('head-fat-incr', .55), ('neck-double-incr', .55), B2('cheek-volume-incr', .5), ('nose-volume-incr', .40), eyes_(.15, -.05, -.20, .4), ('mouth-angles-up', .4), ('mouth-scale-horiz-incr', .2), ('asym-brown-1-r', .3)), brow=(.0245, .038, .0075, -.02, .8, .8), stub=.25, lips=.60),
 'woman': dict(x=ex(('head-round', .20), ('chin-width-decr', .25), B2('cheek-volume-incr', .20), eyes_(.30, .22, -.38), ('nose-scale-horiz-decr', .10), ('nose-point-up', .15), ('mouth-scale-horiz-decr', .10), ('mouth-lowerlip-volume-incr', .3), ('asym-mouth-1-r', .15)), brow=(.0220, .038, .0060, .0, .55, .85), lips=.95),
 'haru': dict(x=ex(('head-oval', .45), ('chin-width-decr', .15), ('chin-prominent-incr', .15), B2('cheek-volume-decr', .40), B2('cheek-bones-incr', .45), eyes_(.24, -.08, -.18, .45), ('nose-scale-vert-incr', .20), ('nose-hump-incr', .15), ('mouth-scale-horiz-incr', .12), ('mouth-angles-down', .12), ('asym-brown-1-l', .3), ('asym-mouth-1-r', .25)), brow=(.0225, .040, .0050, -.08, .8, .95), lips=.60, dirt=.35, age=.60),
 'mother': dict(x=ex(('head-round', .10), B2('cheek-volume-decr', .30), B2('cheek-bones-incr', .25), eyes_(.20, -.22, -.14, .55, .3), ('nose-scale-horiz-incr', .20), ('mouth-angles-down', .20), ('mouth-scale-vert-decr', .15), ('chin-width-incr', .15), ('asym-eye-1-l', .25), ('asym-mouth-2-l', .2)), brow=(.0235, .038, .0045, -.16, .75, .8), lips=.50),
 'innkeep': dict(x=ex(('head-fat-incr', .35), ('head-round', .35), B2('cheek-volume-incr', .45), eyes_(.18, .02, -.24, .3), ('nose-scale-horiz-incr', .30), ('nose-point-up', .15), ('mouth-angles-up', .35), ('mouth-scale-horiz-incr', .15), ('neck-double-incr', .25), ('asym-brown-1-r', .25)), brow=(.0240, .037, .0065, -.04, .7, .85), lips=.65),
 'miko': dict(x=ex(('head-oval', .35), ('chin-width-decr', .30), ('chin-jaw-drop-decr', .1), B2('cheek-volume-incr', .10), eyes_(.24, .28, -.44), ('nose-greek-incr', .2), ('nose-scale-horiz-decr', .15), ('nose-scale-vert-incr', .08), ('mouth-scale-horiz-decr', .15), ('mouth-upperlip-volume-incr', .15), ('asym-mouth-1-l', .15)), brow=(.0235, .034, .0050, .05, .6, .9), lips=.85),
 'youth': dict(x=ex(('head-oval', .20), B2('cheek-volume-incr', .10), eyes_(.30, .05, .02, .15), ('nose-point-up', .15), ('chin-prominent-decr', .20), ('mouth-trans-forward', .10), ('mouth-lowerlip-volume-incr', .2), ('asym-brown-1-r', .3), ('asym-nose-1-l', .2)), brow=(.0210, .040, .0045, -.12, .8, .95), stub=.04, lips=.60, dirt=.45),
 'hoshi': dict(x=ex(('head-round', .20), ('forehead-trans-backward', .15), B2('cheek-volume-decr', .30), B2('cheek-bones-incr', .3), eyes_(-.05, -.12, -.30, .5, .4), ('nose-scale-horiz-incr', .25), ('nose-volume-incr', .20), ('mouth-angles-up', .30), B2('ear-scale-incr', .3), B2('ear-lobe-incr', .35), ('asym-eye-2-r', .3), ('asym-mouth-1-l', .25)), brow=(.0245, .041, .0060, -.14, .8, .6), stub=.35, lips=.42),
 'clerk': dict(x=ex(('head-diamond', .20), ('head-scale-horiz-decr', .2), B2('cheek-volume-decr', .25), eyes_(.08, .10, -.28, .25), ('nose-scale-vert-incr', .15), ('nose-point-down', .15), ('mouth-scale-horiz-decr', .20), ('mouth-scale-vert-decr', .2), ('chin-prominent-decr', .15), ('asym-brown-1-l', .3)), brow=(.0230, .037, .0060, .02, .8, .95), stub=.15, lips=.50),
 'oldwoman': dict(x=ex(B2('cheek-volume-decr', .45), eyes_(.20, -.25, -.10, .6, .4), ('nose-point-down', .3), ('chin-prominent-incr', .35), ('mouth-scale-vert-decr', .35), ('mouth-angles-up', .25), ('asym-eye-4-l', .3), ('asym-mouth-1-l', .35)), brow=(.0230, .036, .0055, -.18, .6, .5), lips=.40),
 'child': dict(x=ex(('head-round', .35), B2('cheek-volume-incr', .35), eyes_(.25, .1, .15), ('nose-point-up', .3), ('asym-brown-1-l', .2)), brow=(.0195, .032, .0045, -.06, .60, .8), lips=.70),
 'smith': dict(x=ex(('head-square', .45), ('chin-width-incr', .40), ('chin-bones-incr', .5), ('nose-flaring-incr', .45), ('nose-scale-horiz-incr', .3), B2('cheek-bones-incr', .4), eyes_(.10, .0, -.15, .3), ('eyebrows-trans-forward', .5), ('eyebrows-trans-down', .4), ('asym-nose-2-l', .4)), brow=(.0205, .046, .0035, .04, 1.55, 1.1), stub=.8, lips=.40, soot=.55),
 'priest': dict(x=ex(('head-rectangular', .4), ('nose-scale-vert-incr', .3), B2('cheek-volume-decr', .25), eyes_(.18, -.10, -.10, .3), ('mouth-angles-down', .15), ('asym-mouth-1-r', .2)), brow=(.0245, .040, .0060, -.06, .8, .75), stub=.15, lips=.45),
 'kasaman': dict(x=ex(('head-diamond', .40), B2('cheek-bones-incr', .6), B2('cheek-volume-decr', .4), eyes_(.15, .25, -.20), ('nose-hump-incr', .3), ('chin-prominent-incr', .3), ('mouth-angles-down', .2), ('asym-jaw-2-l', .3)), brow=(.0200, .044, .0030, .18, 1.2, 1.1), stub=.85, lips=.40, scar=[((-.020, -.018), (-.052, -.034))]),
 'pilgrim': dict(x=ex(('head-oval', .35), B2('cheek-volume-decr', .35), eyes_(.18, -.10, -.10, .35), ('nose-scale-vert-incr', .2), ('mouth-angles-up', .2), ('asym-brown-2-l', .3)), brow=(.0235, .042, .0055, -.12, 1.1, .8), stub=.6, lips=.40),
 'magistrate': dict(x=ex(('head-fat-incr', .25), ('neck-double-incr', .25), ('nose-point-down', .45), ('nose-hump-incr', .35), eyes_(.10, .10, -.30, .35), ('mouth-angles-down', .4), ('mouth-scale-vert-decr', .2), ('chin-prominent-incr', .2), ('asym-brown-1-l', .4)), brow=(.0220, .042, .0060, .20, .95, 1.0), stub=.25, lips=.45),
 'ashigaru': dict(x=ex(('head-triangular', .25), ('nose-scale-horiz-incr', .30), ('nose-compression-compress', .2), B2('cheek-bones-incr', .3), eyes_(.20, .10, -.10), ('mouth-trans-forward', .2), ('asym-nose-1-r', .3)), brow=(.0215, .041, .0040, .06, 1.1, 1.0), stub=.5, lips=.40, dirt=.35),
 'bandit': dict(x=ex(('head-square', .35), ('nose-curve-convex', .35), ('nose-scale-horiz-incr', .45), ('nose-flaring-incr', .3), B2('cheek-bones-incr', .5), B2('cheek-volume-decr', .3), eyes_(.10, .15, -.25, .25), ('eyebrows-trans-forward', .4), ('eyebrows-trans-down', .4), ('asym-nose-3-l', .7), ('asym-mouth-2-r', .4)), brow=(.0195, .045, .0030, .20, 1.6, 1.1), stub=.9, lips=.35, dirt=.6, scar=[((.018, .034), (.030, .004)), ((.031, -.004), (.040, -.030))]),
 'tozo': dict(x=ex(('head-square', .6), ('chin-width-incr', .55), ('chin-bones-incr', .7), ('nose-scale-horiz-incr', .5), ('nose-flaring-incr', .6), ('nose-volume-incr', .3), eyes_(.0, .15, -.25, .4), ('eyebrows-trans-forward', .7), ('eyebrows-trans-down', .6), ('forehead-trans-backward', .3), ('mouth-scale-horiz-incr', .3), ('asym-nose-4-r', .5), ('asym-jaw-2-r', .4)), brow=(.0190, .048, .0020, .26, 2.0, 1.2), stub=1., lips=.35, dirt=.5, scar=[((-.030, .040), (-.036, -.034))]),
 'crow': dict(x=ex(('head-oval', .2), B2('cheek-bones-incr', .4), eyes_(.28, .35, -.12), ('eyebrows-trans-down', .3)), brow=(.0200, .043, .0030, .20, 1.1, 1.1), stub=.3, lips=.4),
 'crow2': dict(x=ex(('head-diamond', .3), B2('cheek-bones-incr', .5), eyes_(.25, .40, -.20, .1), ('eyebrows-trans-down', .4), ('eyebrows-trans-forward', .3)), brow=(.0195, .045, .0025, .26, 1.3, 1.1), stub=.4, lips=.4, scar=[((.022, .036), (.036, -.012))]),
 'samurai': dict(x=ex(('head-rectangular', .3), ('chin-bones-incr', .3), B2('cheek-bones-incr', .35), eyes_(.20, .15, -.15, .1), ('nose-scale-vert-incr', .15), ('asym-brown-1-r', .3)), brow=(.0205, .044, .0035, .16, 1.25, 1.1), stub=.5, lips=.40),
 'monk': dict(x=ex(('head-square', .4), ('nose-volume-incr', .3), ('nose-scale-horiz-incr', .3), B2('cheek-volume-decr', .2), eyes_(.12, .0, -.20, .4), ('eyebrows-trans-forward', .5), ('eyebrows-trans-down', .3), ('mouth-angles-down', .3), ('asym-jaw-1-l', .3)), brow=(.0210, .045, .0035, .14, 1.6, 1.0), stub=.7, lips=.38),
 'hanzaki': dict(x=ex(('head-square', .5), B2('cheek-bones-incr', .5), eyes_(.05, .10, -.25, .4), ('eyebrows-trans-forward', .7), ('eyebrows-trans-down', .6)), brow=(.0190, .048, .0025, .30, 1.7, 1.2), stub=.8, lips=.35, age=.62, scar=[((.010, .050), (.044, .014))]),
 'gensai': dict(x=ex(('head-rectangular', .3), ('nose-hump-incr', .55), ('nose-scale-vert-incr', .30), ('nose-point-down', .25), B2('cheek-bones-incr', .75), B2('cheek-volume-decr', .70), ('chin-prominent-incr', .4), ('chin-bones-incr', .3), eyes_(.15, .25, -.20, .35), ('eyebrows-trans-forward', .5), ('mouth-scale-vert-decr', .2), ('mouth-angles-down', .2), ('forehead-temple-decr', .3), ('asym-mouth-1-l', .2)), brow=(.0215, .046, .0060, .26, 1.15, 1.0), stub=.3, lips=.38),
}
F['yuki_mask'] = F['yuki']
def extra(name): return F.get(name, {}).get('x', ())
def spec(name): return F.get(name, {})
# ------------------------------------------------ tile coordinates of the MakeHuman head island (u: down the face, v: across it)
WS = ([.18, .36, .675, .853], [0, .10, .90, 1]); WT = ([.630, .715, .997], [0, .10, 1])
def tile(uv): s = np.interp(1 - uv[..., 1], *WS); t = np.interp(uv[..., 0], *WT); return np.stack([1 - s, t], -1)       # x to the right as seen from the front, y down
def untile(st): v = 1 - np.interp(1 - st[..., 0], WS[1], WS[0]); u = np.interp(st[..., 1], WT[1], WT[0]); return np.stack([u, v], -1)
@functools.lru_cache(None)
def skintex(n): return lin(cv2.imread(SK + n + '.png')[:, :, ::-1].astype(float) / 255)
def basetex(gender, age):
    m = [(.5, 'young_lightskinned_male_diffuse3'), (.68, 'middleage_lightskinned_male_diffuse2'), (.95, 'old_lightskinned_male_diffuse2')] if gender > .5 else [(.5, 'young_lightskinned_female_diffuse3'), (.70, 'middleage_lightskinned_female_diffuse2'), (.95, 'old_lightskinned_female_diffuse2')]
    a = float(np.clip(age, .5, .95)); i = 0 if a < m[1][0] else 1; w = (a - m[i][0]) / (m[i + 1][0] - m[i][0]); g = (np.stack(np.meshgrid(np.arange(TS), np.arange(TS)), -1) + .5) / TS; uv = untile(g); out = 0
    for k, q in ((i, 1 - w), (i + 1, w)):
        if q < .02: continue
        T = skintex(m[k][1]); S = T.shape[0]; t = cv2.remap(T.astype(np.float32), (uv[..., 0] * S - .5).astype(np.float32), ((1 - uv[..., 1]) * S - .5).astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); ref = np.median(t[int(TS * .30):int(TS * .62), int(TS * .28):int(TS * .72)].reshape(-1, 3), 0); out = out + q * np.maximum(t, 0) / ref
    return out
# ------------------------------------------------ topology: which body faces belong to the head island, the mouth bag, the eye sockets
@functools.lru_cache(None)
def topo():
    V, UV, Fa, FT, G = mh.base(); h, m, e = [], [], []; k = 0
    for f, t, g in zip(Fa, FT, G):
        if g != 'body': continue
        c = UV[t].mean(0)
        if .636 < c[0] < .998 and .145 < c[1] < .823 and not (c[0] < .757 and c[1] > .793): h.append(k)
        elif c[0] > .75 and c[1] < .145: m.append(k)
        elif c[0] < .155 and .54 < c[1] < .64: e.append(k)
        k += 1
    return h, m, e
def near(uv):
    """body vertex of a head-island uv"""
    _, UV, Fa, FT, G = mh.base(); h = {i: j for f, t, g in zip(Fa, FT, G) if g == 'body' for i, j in zip(f, t)}; I = np.array(list(h)); U = UV[[h[i] for i in I]]; return int(I[np.hypot(*(U - uv).T).argmin()])
# ------------------------------------------------ face bones
def disp(names, w=1.0):
    D = np.zeros((19158, 3))
    for n in names: i, d = mh.target('expression/units/asian/' + n); D[i] += d * w
    return D
def fbones(s):
    """weights of the face bones (columns 34..41) and the numbers the game needs to move them"""
    if hasattr(s, 'FW'): return s.FW, s.FM
    B = s.B; k = B.k; V = B.Vall; A = np.zeros((len(V), NBF)); A[:13380, :32] = s.A; A[13380:, 5] = 1; J = {}
    _, _, Fa, _, G = mh.base(); ec = {}
    for q in 'lr': u = sorted({i for f, g in zip(Fa, G) if g == f'helper-{q}-eye' for i in f}); E = V[u]; ec[q] = (E.max(0) + E.min(0)) / 2; ec['r' + q] = float((E[:, 0].max() - E[:, 0].min()) / 2); A[u] = 0; A[u, FB['eyeL' if q == 'l' else 'eyeR']] = 1
    L = {}
    def put(b, w): L[b] = np.maximum(L.get(b, 0), np.clip(w, 0, 1))
    D = disp(['mouth-open']) * k; I = np.flatnonzero(np.linalg.norm(D, axis=1) > .25 * k)      # jaw: the rotation about x that fits the open mouth best
    def rot(p, v): c, z = math.cos(p[2]), math.sin(p[2]); y, x = v[:, 1] - p[0], v[:, 2] - p[1]; return np.c_[0 * y, y * c - x * z - y, y * z + x * c - x]
    top = ec['l']; r = least_squares(lambda p: ((rot(p, V[I]) - D[I]) * 100).ravel(), [top[1] - .03, top[2] - .08, .3]).x; M = rot(r, V); put('jaw', (D * M).sum(1) / np.maximum((M * M).sum(1), (.12 * k) ** 2)); J['jaw'] = [r[0], r[1], r[2]]
    D = disp(['eye-left-closure', 'eye-right-closure']) * k; j = np.linalg.norm(D[:, 1:], axis=1).argmax(); J['lidU'] = [D[j, 1], D[j, 2]]; put('lidU', (D * [0, *D[j, 1:]]).sum(1) / (D[j, 1:] ** 2).sum())
    D = disp(['eye-left-slit', 'eye-right-slit']) * k; D[:, 1] = np.maximum(D[:, 1], 0); D[:, 2] = 0; J['lidD'] = [D[:, 1].max(), 0]; put('lidD', D[:, 1] / D[:, 1].max())
    for b, n in (('browI', 'inner-up'), ('browO', 'extern-up')): D = disp([f'eyebrows-left-{n}', f'eyebrows-right-{n}']) * k; J[b] = [D[:, 1].max(), 0]; put(b, D[:, 1] / D[:, 1].max())
    D = disp(['mouth-corner-puller']) * k; n = np.linalg.norm(D, axis=1); j = n.argmax(); J['mouth'] = [abs(D[j, 0] / V[j, 0]), D[j, 1], D[j, 2]]; put('mouth', n / n.max())
    hd = A[:, 5].copy()
    for b, w in L.items(): w = np.where(w < .02, 0, w); A[:, FB[b]] = w * hd
    t = sum(A[:, FB[b]] for b in L); over = np.maximum(t / np.maximum(hd, 1e-6), 1)
    for b in L: A[:, FB[b]] /= over
    A[:, 5] = np.maximum(hd - sum(A[:, FB[b]] for b in L), 0)
    s.FW = A; s.FM = dict(eye=[*ec['l'], *ec['r'], ec['rl']], **J); s.EC = ec; return s.FW, s.FM
def lidline(s, upper=True, q='l'):
    """points along the edge of a lid (roots of the MakeHuman lash strips), inner corner first"""
    _, _, Fa, _, G = mh.base(); u = sorted({i for f, g in zip(Fa, G) if g == f'helper-{q}-eyelashes-{2 if upper else 1}' for i in f}); c = s.EC[q]; P = s.B.Vall[u]; d = np.linalg.norm(P - c, axis=1); sg = 1 if q == 'l' else -1; t = np.arctan2((P[:, 0] - c[0]) * sg, P[:, 2] - c[2]); o = []; n = 11; e = np.linspace(t.min(), t.max(), n + 1)
    for a, b in zip(e, e[1:]):
        m = np.flatnonzero((t >= a - 1e-9) & (t <= b + 1e-9))
        if len(m): j = m[d[m].argmin()]; o.append((u[j], P[j], P[m[d[m].argmax()]]))
    return o
# ------------------------------------------------ geometry
def welded(s, ids):
    """faces of the head island with vertices split along the UV seams"""
    B = s.B; m = {}; V, U, src, Fo = [], [], [], []; UV = tile(B.UV)
    for k in ids:
        f, t = B.F[k], B.FT[k]; r = []
        for i, j in zip(f, t):
            e = m.get((i, j))
            if e is None: e = m[(i, j)] = len(V); V.append(B.V[i]); U.append(UV[j]); src.append(i)
            r.append(e)
        a, b, c, d = r if len(r) == 4 else (*r, None)
        if d is None: Fo.append((a, b, c)); continue
        P = [V[x] for x in r]; Fo += [(a, b, c), (a, c, d)] if np.linalg.norm(P[0] - P[2]) <= np.linalg.norm(P[1] - P[3]) else [(b, c, d), (b, d, a)]
    return np.array(V), np.array(U), np.array(src), np.array(Fo)
def reduce(V, U, src, T, N, W, target):
    if len(T) <= target: return V, U, src, T, N
    from lod import simplify
    A = np.ascontiguousarray(np.c_[N, U * 4, W[:, 34:42] * 1.5], np.float32); D = simplify(np.ascontiguousarray(T.reshape(-1), np.uint32), np.ascontiguousarray(V, np.float32), A, np.array([.25] * 3 + [.5] * 2 + [.4] * 8, np.float32), target, .02)
    u, I = np.unique(D, return_inverse=True); return V[u], U[u], src[u], I.reshape(-1, 3), N[u]
def raster(U, T, X):
    """interpolate per-vertex data X into the tile. returns (TS,TS,n), mask"""
    O = np.zeros((TS, TS, X.shape[1]), np.float32); Mk = np.zeros((TS, TS), bool); P = U * TS - .5
    for t in T:
        a, b, c = P[t]; x0, y0 = np.floor(np.minimum(np.minimum(a, b), c)).astype(int); x1, y1 = np.ceil(np.maximum(np.maximum(a, b), c)).astype(int); x0, y0, x1, y1 = max(x0, 0), max(y0, 0), min(x1, TS - 1), min(y1, TS - 1)
        if x1 < x0 or y1 < y0: continue
        den = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1])
        if abs(den) < 1e-9: continue
        gx, gy = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1)); l0 = ((b[1] - c[1]) * (gx - c[0]) + (c[0] - b[0]) * (gy - c[1])) / den; l1 = ((c[1] - a[1]) * (gx - c[0]) + (a[0] - c[0]) * (gy - c[1])) / den; l2 = 1 - l0 - l1; m = (l0 > -.02) & (l1 > -.02) & (l2 > -.02)
        O[gy[m], gx[m]] = l0[m, None] * X[t[0]] + l1[m, None] * X[t[1]] + l2[m, None] * X[t[2]]; Mk[gy[m], gx[m]] = True
    return O, Mk
def noise(seed, lo, hi, p=1.):
    q = np.random.RandomState(seed); n = TS; f = np.fft.fftfreq(n) * n; k = np.hypot(*np.meshgrid(f, f)); a = np.where((k >= lo) & (k <= hi), 1 / np.maximum(k, 1) ** p, 0); z = np.fft.ifft2(a * np.exp(2j * np.pi * q.rand(n, n))).real; return (z - z.mean()) / z.std()
# ------------------------------------------------ skin baking
def bake(s, name, pal, age, gender):
    """albedo tile (1024, sRGB): skin relative to the character's skin colour / 2"""
    sp = spec(name); B = s.B; ids, _, _ = topo(); V, U, src, T = welded(s, ids); A, M = fbones(s); N = s.N[src]; X, Mk = raster(U, T, np.c_[V, N, A[src][:, [4, 3]].sum(1, keepdims=True)]); P, Nn, nk = X[..., :3], X[..., 3:6], X[..., 6]; r = np.random.RandomState(sum(map(ord, name)))
    R = basetex(gender, sp.get('age', age)); low = cv2.GaussianBlur(R, (0, 0), 46); lum = low.mean(-1, keepdims=True); R = R / low * (low ** .90)      # softer broad shifts, all the fine detail
    el, er, re = s.EC['l'], s.EC['r'], s.EC['rl']; mid = (el + er) / 2; mo = B.V[near((.909, .4834))]; no = B.V[near((.878, .4834))]; ch = B.H - .232 * B.H / 1.74; K = B.H / 1.74 if name != 'child' else (el[0] - er[0]) / .0605
    x, y, z = P[..., 0], P[..., 1], P[..., 2]; fr = ss(.0, .5, Nn[..., 2]) * (z > mid[2] - .02)
    g = lambda cx, cy, sx, sy: np.exp(-((x - cx) / (sx * K)) ** 2 - ((y - cy) / (sy * K)) ** 2) * fr
    # lips: keep only a share of the texture's rouge
    lipm = np.clip((R[..., 0] / np.maximum(R[..., 1], .05) - 1.22) / .5, 0, 1) * np.exp(-((x) / (.036 * K)) ** 4 - ((y - mo[1]) / (.020 * K)) ** 4) * fr; lipm = cv2.GaussianBlur(lipm, (0, 0), 2.0); q = 1 - sp.get('lips', .5); gray = R.mean(-1, keepdims=True); tgt = gray * np.array([1.10, .93, .90]) * .98; R = R + (tgt - R) * (lipm * q)[..., None]
    # blood under the skin: cheeks, nose, ears a little warmer; around the eyes a little cooler
    warm = .5 * (g(.040 * K, mid[1] - .030 * K, .020, .016) + g(-.040 * K, mid[1] - .030 * K, .020, .016)) + .55 * g(0, no[1] + .003, .012, .012) + .25 * g(0, mo[1] - .034 * K, .016, .010); R = R * (1 - warm[..., None] * np.array([-.02, .11, .10]) * (1.2 if gender < .5 or age < .4 else .9))
    cool = g(el[0], el[1] - .006 * K, .022, .013) + g(er[0], er[1] - .006 * K, .022, .013); R = R * (1 - .10 * np.clip(cool, 0, 1)[..., None] * np.array([1., .95, .72]))
    # sun: brow, nose and cheekbones of people who live outdoors
    fine = noise(5, 60, 420, .5); R = R * (1 + .022 * fine[..., None]); blot = noise(11, 4, 30, 1.1); R = R * (1 + .022 * blot[..., None] * np.array([.6, 1.1, 1.0]))
    hair = np.array(pal[7]) / np.array(pal[0]); hr = np.clip(hair, .02, 1.6)
    # pate and scalp: blue-grey stubble where the head is shaved, hair shadow under the hair
    hq = (y - ch) / (B.H - ch); tq = np.abs(np.arctan2(x, z - B.j('head')[2] - .012)); scalp = 0
    if hasattr(s, 'hl'):
        hl = s.hairline(tq.ravel(), **s.hl).reshape(tq.shape); d = hq - hl; streak = noise(21, 20, 300, .6) * .012; shade = ss(-.045, .020, d + streak) * (hq > .08); sh = np.zeros_like(x)
        if s.shaved: sh = ss(.060 * K, .046 * K, np.abs(x)) * ss(.70, .75, hq); shade = shade * (1 - sh)
        R = R * (1 - shade[..., None] * (1 - np.clip(hr * 1.6 + .10, 0, 1)) * .88); scalp = np.clip(shade + sh, 0, 1)
        if s.shaved: R = R * (1 - sh[..., None] * np.array([.20, .13, .05]))
    # beard shadow
    st = sp.get('stub', 0) if gender > .5 else 0
    if st:
        jawy = mo[1] - .052 * K; ang = np.abs(np.arctan2(x, z - (mid[2] - .085 * K))); cl = np.interp(ang, [0, .22, .36, .55, .85, 1.15, 1.35], [no[1] - .004, no[1] - .005, mo[1] + .006, mo[1] - .004, mo[1] + .004, mid[1] - .028, mid[1] - .01]); m = ss(-.010 * K, .006 * K, cl - y) * ss(-.030 * K, .0, y - (jawy - .012 * K)) * (1 - ss(1.25, 1.5, ang)) * (1 - np.clip(lipm * 2.2, 0, 1)) * (1 - .45 * g(0, mo[1] - .012 * K, .020, .0045)); m = np.clip(m, 0, 1) * (z > mid[2] - .10)
        dots = cv2.GaussianBlur((r.rand(TS, TS) < .11).astype(float), (0, 0), .62); dots = np.clip(dots * 3.0, 0, 1); grey = np.clip(np.array(pal[7]).mean() * 6, 0, .75); R = R * (1 - (m * st)[..., None] * np.array([.30, .23, .17]) * (1 - .4 * grey)) * (1 - (m * st * dots)[..., None] * .42 * (1 - grey)) + (m * st * dots * grey * .35)[..., None]
    # lids: dark lash roots, the crease above, a moist line below
    for q in 'lr':
        up = np.array([p for _, p, _ in lidline(s, True, q)]); lo = np.array([p for _, p, _ in lidline(s, False, q)]); fine_ = lambda L: np.stack([np.interp(np.linspace(0, len(L) - 1, 80), np.arange(len(L)), L[:, i]) for i in range(3)], 1); m = (np.abs(x - s.EC[q][0]) < .032 * K) & (np.abs(y - s.EC[q][1]) < .026 * K) & (z > s.EC[q][2]); ii = np.flatnonzero(m.ravel()); Q = P.reshape(-1, 3)[ii]
        if not len(ii): continue
        du = cKDTree(fine_(up)).query(Q)[0] / K; dl = cKDTree(fine_(lo)).query(Q)[0] / K; lk = 1.0 if gender < .5 else .78; ab = (Q[:, 1] > np.interp(Q[:, 0], *(lambda L: (L[np.argsort(L[:, 0]), 0], L[np.argsort(L[:, 0]), 1]))(up)) - .0004)
        f = 1 - lk * .86 * np.exp(-(du / .0011) ** 2) * 1.0; f *= 1 - .30 * lk * np.exp(-((du - .0052) / .0011) ** 2) * ab; f *= 1 - .20 * np.exp(-(du / .0045) ** 2) * ab; f2 = 1 - .46 * np.exp(-(dl / .0010) ** 2) * (.7 if gender > .5 else .85); c = np.ones((len(ii), 3)) * (f * f2)[:, None]; wet = np.exp(-(dl / .0014) ** 2)[:, None] * np.array([[-.06, .05, .04]]); RR = R.reshape(-1, 3); RR[ii] = RR[ii] * c * (1 - wet); R = RR.reshape(TS, TS, 3)
    # brows and baby hair: strokes drawn in space, looked up in the tile
    front = np.flatnonzero((Mk & (z > mid[2] - .075)).ravel()); kd = cKDTree(P.reshape(-1, 3)[front][::3]); fx = front[::3]; L4 = 4; lay = np.zeros((TS * 2, TS * 2), np.float32)
    def stroke(pts, w, a):
        d, i = kd.query(np.array(pts)); q = fx[i]; c = np.stack([q % TS, q // TS], 1).astype(float) + .5; c[1:-1] = (c[:-2] + 2 * c[1:-1] + c[2:]) / 4; tmp = c * 2
        for j in range(len(tmp) - 1): w_ = max(1, int(round(w * (1 - .55 * j / (len(tmp) - 1))))); cv2.line(lay, tuple(np.round(tmp[j] * 8).astype(int).tolist()), tuple(np.round(tmp[j + 1] * 8).astype(int).tolist()), float(a), w_, cv2.LINE_AA, 3)
    surf = lambda px, py: (lambda h: np.array(h[0]) if h[0] is not None else None)(s.body_bvh.ray_cast(_v((px, py, .6)), _v((0, 0, -1)), 1))
    from mathutils import Vector as _V
    by, bl, ar, an, th, dn = sp.get('brow', (.021, .042, .004, .05, 1, 1)); longh = sp.get('long', 1.); bmask = np.zeros((TS, TS))
    for q in (1, -1):
        y0 = (el if q > 0 else er)[1] + by * K; xin = .0115 * K; asy = r.normal(0, .0007)
        for i in range(int(420 * dn * (.6 + .4 * th))):
            t = r.beta(1.15, 1.25); px = xin + bl * K * t; thick = .0042 * K * th * (1 - .15 * abs(t - .25)) * (1 - max(0, t - .45) * 1.35); off = r.uniform(-1, 1); py = y0 + asy + ar * K * math.sin(min(t, 1) * 2.6 + .1) + an * K * .035 * (t - .35) - .0035 * K * max(0, t - .62) / .38 + off * thick; a0 = (1.25 - 1.15 * ss(0, .35, t) - .35 * t) - off * .45 + r.normal(0, .12); ln = (.0062 + .0030 * math.sin(math.pi * min(1, t + .15))) * K * r.uniform(.7, 1.15) * longh; pts = []
            for e in (0, .5, 1): u = a0 - .25 * e; h = surf(q * (px + math.cos(u) * ln * e), py + math.sin(u) * ln * e); (pts.append(h) if h is not None else None)
            if len(pts) == 3: stroke(pts, 2.6 if th > .8 else 2.0, r.uniform(.55, .95))
        # the soft body of the brow underneath the hairs
        t_ = np.clip((np.abs(x) - xin) / (bl * K), 0, 1); yb = y0 + ar * K * np.sin(np.minimum(t_, 1) * 2.6 + .1) + an * K * .035 * (t_ - .35) - .0035 * K * np.maximum(0, t_ - .62) / .38; thk = .0046 * K * th * (1 - np.maximum(0, t_ - .45) * 1.35); bmask = np.maximum(bmask, np.exp(-((y - yb) / thk) ** 2 * 1.2) * ss(-.002, .008, np.abs(x) / K - .0105) * (1 - ss(.95, 1.10, (np.abs(x) - xin) / (bl * K))) * fr * (x * q > 0))
    if hasattr(s, 'hl') and not s.shaved:
        for i in range(520):
            a = r.uniform(-1.35, 1.35); h0 = float(s.hairline(np.array([abs(a)]), **s.hl)[0]); h1 = h0 - abs(r.normal(0, .022)) - .004; p0 = s.onscalp(a, h1, 0); p1 = s.onscalp(a * 1.03 + r.normal(0, .02), h1 + r.uniform(.03, .07), 0); pm = (p0 + p1) / 2; stroke([p0, pm, p1], 1.8, r.uniform(.25, .7))
    lay = cv2.GaussianBlur(cv2.resize(lay, (TS, TS), interpolation=cv2.INTER_AREA), (0, 0), .45); a = np.clip(lay * 1.05, 0, .94)[..., None]; R = R * (1 - bmask[..., None] * .52 * min(1, dn * th) * (1 - np.clip(hr, 0, 1))); R = R * (1 - a) + np.minimum(hr * 1.35, 1.25) * a
    # old cuts
    for (x0, y0_), (x1, y1_) in sp.get('scar', []):
        d = np.array([x1 - x0, y1_ - y0_]) * K; l = np.hypot(*d); d /= l; rx, ry = x - x0 * K, y - (mid[1] + y0_ * K); t = np.clip((rx * d[0] + ry * d[1]) / l, 0, 1); wob = .0007 * K * np.sin(t * 9 + x0 * 90); e = np.hypot(rx - t * l * d[0], ry - t * l * d[1] - wob) / K; m = fr * np.exp(-(e / .0011) ** 2); m2 = fr * np.exp(-(e / .0030) ** 2); a = np.clip(1.15 * np.sin(np.pi * np.clip(t, .04, .96)) ** .5, 0, 1); R = R * (1 - (m2 * .13 * a)[..., None] * np.array([.2, 1., .9])) + (m * a)[..., None] * np.array([.13, .07, .07])
    for k_, col, sd in (('soot', (.80, .82, .84), 41), ('dirt', (.52, .60, .66), 42)):
        if sp.get(k_): m = ss(.25, 1.5, noise(sd, 2, 26, 1.2) + .35 * noise(sd + 9, 20, 160, .8)) * sp[k_] * (.55 + .45 * ss(.0, .06, np.abs(x) + np.maximum(0, y - mid[1] - .03))); R = R * (1 - m[..., None] * np.array(col) * .75)
    # into the plain skin colour towards the neck, so that both materials meet
    e = 1 - ss(.10, .62, nk); R = 1 + (R - 1) * e[..., None]; bad = ~Mk; R[bad] = np.nan; idx = np.isnan(R[..., 0]); from scipy.ndimage import distance_transform_edt as edt; ii = edt(idx, return_distances=False, return_indices=True); R = R[ii[0], ii[1]]; R = np.where(edt(idx)[..., None] > 40, 1, R)
    return np.clip(srgb(np.clip(R / 2, 0, 1)), 0, 1)
from mathutils import Vector as _v

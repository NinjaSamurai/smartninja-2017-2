"""Weapons. Right-hand grip at the origin, blade along +y, edge towards +z. slots 16 blade 17 fittings 18 wrap 19 wood/scabbard"""
from kit2 import *
W = {}
class Bag:
    def __init__(s): s.o = []
    def add(s, V, F, mat, slot, tint=None, hard=False): s.o.append((np.asarray(V, float), F, mat, slot, tint, hard)); return s
    def build(s, bone=32, aod=.10):
        out = dict(P=[], N=[], C=[], M=[], W=[], J=[], I=[]); k = 0; AV = []; AF = []; q = 0
        for V, F, *_ in s.o: AV.append(V); AF += [tuple(i + q for i in f) for f in F]; q += len(V)
        b = bvh_of(np.concatenate(AV), AF); rs = np.random.RandomState(3); D = rs.normal(size=(24, 3)); D /= np.linalg.norm(D, axis=1, keepdims=True)
        for V, F, mat, slot, tint, hard in s.o:
            T = tri(F)
            if hard: V = V[T.reshape(-1)]; T = np.arange(len(V)).reshape(-1, 3)
            N = np.nan_to_num(vnormals(V, [tuple(t) for t in T])); ao = np.ones(len(V))
            for i in range(len(V)):
                h = 0; w = 0
                for d in D: d = d * np.sign(d @ N[i]); c = d @ N[i]; r = b.ray_cast(Vector(V[i] + N[i] * .002), Vector(d), aod); w += c; h += c * (1 - r[3] / aod) if r[0] is not None else 0
                ao[i] = 1 - h / w if w > 0 else 1
            c = tint(V, N) if callable(tint) else np.tile(np.array(tint if tint is not None else (1, 1, 1), float), (len(V), 1))
            out['P'].append(V); out['N'].append(N); out['C'].append(np.c_[c * .5, ao]); out['M'].append(np.tile([MAT[mat], slot, 0, 255], (len(V), 1))); out['W'].append(np.tile([1., 0, 0, 0], (len(V), 1))); out['J'].append(np.tile([bone, 0, 0, 0], (len(V), 1))); out['I'].append(T + k); k += len(V)
        return {a: np.concatenate(b) for a, b in out.items()}
def blade(L, w0=.030, w1=.022, t=.0075, sori=.018, y0=.055, n=18, kiss=.045, ham=True, double=False):
    """shinogi-zukuri section swept along the curved spine"""
    V = []; 
    for i in range(n + 1):
        u = i / n; y = y0 + (L - (kiss if i == n else 0)) * u if i < n else y0 + L; ub = min(1, (y - y0) / L); w = lerp(w0, w1, ub); z = -sori * 4 * ub * (1 - ub) * -1 - sori * 0; zc = -sori * (1 - (2 * ub - 1) ** 2) * -1 * -1; th = t * lerp(1, .7, ub)
        k = 1 if y < y0 + L - kiss else max(.02, 1 - (y - (y0 + L - kiss)) / kiss) ** .6
        e = w * .5; sec = [(-e * (1 if not double else k), 0), (-e * .86 * (1 if not double else k), th * .42), (-e * .18, th * .5), (e * k * 1.0 - w * (1 - k) * 0, 0)]
        ze = -e + 2 * e * k
        for z_, x_ in ((-e, 0), (-e + .10 * w, th * .42), (-e + .42 * w * k, th * .5 * k), (ze, 0), (-e + .42 * w * k, -th * .5 * k), (-e + .10 * w, -th * .42)): V.append((x_, y, z_ - zc * 0 + sori * (4 * (ub - .5) ** 2 - 1)))
    F = []
    for i in range(n):
        for k in range(6): F.append((i * 6 + k, (i + 1) * 6 + k, (i + 1) * 6 + (k + 1) % 6, i * 6 + (k + 1) % 6))
    V = np.array(V)
    return V, F
def hamon(V, N):
    c = np.ones((len(V), 3)) * .82; c[np.abs(V[:, 0]) < .0006] = 1.5; return c
def tsuka(b, y0=-.20, y1=.045, r=.0155, slot=18, wrapn=9, under=(.9, .85, .7)):
    V, F = sweep([(0, lerp(y0, y1, t), .002 * math.sin(t * 3)) for t in np.linspace(0, 1, 8)], [r * f for f in (1.0, .97, .93, .92, .93, .96, 1, 1.02)], 10, up=[0, 0, 1], flat=1.22); b.add(V, F, 'cord', slot)
    for s in (-1, 1):       # crossing ito
        pts = [(math.sin(a * s) * (r * 1.06), lerp(y0 + .012, y1 - .008, a / (wrapn * math.pi)), math.cos(a * s) * (r * 1.27)) for a in np.linspace(0, wrapn * math.pi, wrapn * 6 + 1)]; V, F = sweep(pts, .0030, 4, up=[0, 1, 0], flat=2.0, cap=False); b.add(V, F, 'cord', slot, (1.35, 1.3, 1.25))
    V, F = lathe([(0, 0), (r * 1.12, .002), (r * 1.15, .012), (r * 1.05, .018)], 12, (0, y0 - .012, 0), sz=1.25); b.add(V, F, 'metal', 17)
def tsuba(b, y=.050, r=.040, sq=False, t=.0055):
    f = (lambda a, y_: .16 * (abs(math.cos(2 * a)) ** 2 * -1 + .5)) if sq else (lambda a, y_: .03 * math.cos(4 * a)); V, F = lathe([(0, -t / 2), (r * .95, -t / 2), (r, 0), (r * .95, t / 2), (0, t / 2)], 20, (0, y, 0), f); b.add(V, F, 'metal', 17); V, F = lathe([(.012, 0), (.016, .002), (.015, .020), (.008, .022)], 10, (0, y, 0), sz=1.35); b.add(V, F, 'metal', 17, (1.1, 1.0, .8))
def scab(b, L, sori, w=.021, y0=.056):
    """scabbard sharing the blade frame"""
    P = []; 
    for u in np.linspace(0, 1.03, 14): P.append((0, y0 + L * u, sori * (4 * (min(u, 1) - .5) ** 2 - 1)))
    V, F = sweep(P, [w * f for f in (1.04, 1.02, 1, 1, 1, 1, .98, .97, .96, .95, .93, .92, .9, .72)], 10, up=[0, 0, 1], flat=1.0); V = V * [.62, 1, 1]; b.add(V, F, 'lacquer', 19); V, F = lathe([(w * 1.02, 0), (w * 1.12, .003), (w * 1.12, .016), (w * 1.0, .019)], 12, (0, y0, -0.0), sx=.68); b.add(V, F, 'metal', 17)
    k = P[3]; V, F = lathe([(w * 1.06, -.012), (w * 1.22, -.010), (w * 1.22, .022), (w * 1.06, .024)], 10, k, sx=.72); b.add(V, F, 'cord', 18)
    for q in (-1, 1): V, F = sweep([(q * .010, k[1], k[2] - .02), (q * .022, k[1] + .06, k[2] - .055), (q * .020, k[1] + .15, k[2] - .05), (q * .026, k[1] + .22, k[2] - .06)], [.005, .005, .0045, .006], 5); b.add(V, F, 'cord', 18)
def nin(): b = Bag(); V, F = blade(.58, .031, .025, .008, .003); b.add(V, F, 'metal', 16, hamon, True); tsuka(b, -.19); tsuba(b, r=.038, sq=True); return b
def nins(): b = Bag(); scab(b, .60, .003); return b
def kat(L=.74, w=.034, r=.041): b = Bag(); V, F = blade(L, w, w * .74, .0085, .022); b.add(V, F, 'metal', 16, hamon, True); tsuka(b, -.23, wrapn=11); tsuba(b, r=r); return b
def kats(L=.74): b = Bag(); scab(b, L + .015, .022); return b
def nodachi(): b = Bag(); V, F = blade(1.22, .050, .036, .012, .055, n=24); b.add(V, F, 'metal', 16, hamon, True); tsuka(b, -.40, r=.019, wrapn=17); tsuba(b, r=.055); return b
def pole(b, y0, y1, r=.0135, slot=19): V, F = sweep([(0, lerp(y0, y1, t), 0) for t in np.linspace(0, 1, 12)], r, 8, up=[0, 0, 1]); b.add(V, F, 'wood', slot, lambda V, N: np.repeat((.85 + .3 * np.sin(V[:, 1] * 9) ** 8)[:, None], 3, 1))
def spear():
    b = Bag(); pole(b, -.85, 1.05); V, F = blade(.24, .034, .026, .012, 0, 1.08, 10, .09, double=True); V[:, 2] += 0; b.add(V, F, 'metal', 16, hamon, True); V, F = lathe([(.0145, .98), (.018, .99), (.017, 1.07), (.011, 1.10)], 10); b.add(V, F, 'metal', 17)
    for y in (.80, .86, .92): V, F = lathe([(.0145, y), (.0175, y + .004), (.0175, y + .032), (.0145, y + .036)], 9); b.add(V, F, 'cord', 18)
    V, F = lathe([(0, -.87), (.013, -.868), (.017, -.84), (.0145, -.80)], 9); b.add(V, F, 'metal', 17); return b
def naginata():
    b = Bag(); pole(b, -.85, .95, .0155); V, F = blade(.46, .040, .046, .011, .050, .98, 16, .10); V[:, 2] += .012; b.add(V, F, 'metal', 16, hamon, True); V, F = lathe([(.017, .84), (.021, .85), (.021, .95), (.026, .965), (.026, .975), (.012, .985)], 10); b.add(V, F, 'metal', 17); V, F = lathe([(0, -.88), (.013, -.875), (.019, -.84), (.016, -.80)], 9); b.add(V, F, 'metal', 17)
    for y in (.62, .70, .78): V, F = lathe([(.0165, y), (.0195, y + .004), (.0195, y + .04), (.0165, y + .044)], 9); b.add(V, F, 'cord', 18)
    return b
def staff():
    b = Bag(); pole(b, -.75, .85, .0145); V, F = sweep([(math.sin(a) * .05, .93 + math.cos(a) * .065 * -1, 0) for a in np.linspace(-2.7, 2.7, 17)], .0055, 6, up=[0, 0, 1]); V[:, 1] = 1.86 - V[:, 1]; b.add(V, F, 'metal', 17); V, F = lathe([(.015, .80), (.02, .82), (.016, .86), (.010, .90), (.006, 1.02), (0, 1.04)], 9); b.add(V, F, 'metal', 17)
    for q in (-1, 1):
        for z in (-.007, .007): V, F = sweep([(q * .052 + math.cos(a) * .020, .925 + math.sin(a) * .020 - .012, z) for a in np.linspace(0, TAU, 11)], .0022, 4, cap=False); b.add(V, F, 'metal', 17)
    return b
def kama():
    b = Bag(); pole(b, -.16, .26, .0135); V, F = [], []; P = []
    for u in np.linspace(0, 1, 14): a = lerp(.05, 1.35, u); P.append((0, .245 + math.sin(a) * .055 - .02 + .02 * u, math.sin(a * .9) * .235))
    m = len(P)
    for i, p in enumerate(P):
        u = i / (m - 1); w = lerp(.036, .003, u ** 1.6); V += [(0, p[1] + w * .5, p[2]), (.0045 * (1 - u * .7), p[1] + w * .25, p[2]), (0, p[1] - w * .5, p[2]), (-.0045 * (1 - u * .7), p[1] + w * .25, p[2])]
    for i in range(m - 1):
        for k in range(4): F.append((i * 4 + k, i * 4 + (k + 1) % 4, (i + 1) * 4 + (k + 1) % 4, (i + 1) * 4 + k))
    b.add(V, F, 'metal', 16, hamon, True); V, F = lathe([(.0145, .20), (.019, .205), (.019, .262), (.010, .272), (0, .274)], 10); b.add(V, F, 'metal', 17); V, F = lathe([(.0135, -.10), (.0165, -.098), (.0165, .06), (.0135, .062)], 10); b.add(V, F, 'cord', 18); V, F = lathe([(0, -.185), (.012, -.18), (.012, -.165), (.0135, -.15)], 8); b.add(V, F, 'metal', 17); return b
def weight(): b = Bag(); V, F = lathe([(0, -.035), (.014, -.03), (.020, -.01), (.020, .012), (.010, .030), (.004, .036), (0, .036)], 10); b.add(V, F, 'metal', 17); return b
def kanabo():
    b = Bag(); V, F = lathe([(0, -.36), (.026, -.355), (.030, -.33), (.019, -.31), (.019, .12), (.026, .30), (.040, .62), (.050, .98), (.047, 1.02), (.030, 1.045), (0, 1.05)], 8); b.add(V, F, 'wood', 19, hard=True)
    for y in np.linspace(.36, .96, 8):
        r = np.interp(y, [.30, .62, .98], [.026, .040, .050])
        for k in range(8): a = (k + .5) / 8 * TAU + (0); d = V3(math.sin(a), 0, math.cos(a)); V, F = sweep([d * r * .9 + V3(0, y, 0), d * (r + .006) + V3(0, y, 0), d * (r + .018) + V3(0, y, 0)], [.012, .010, .001], 5); b.add(V, F, 'metal', 16)
    for y in (.33, .66, 1.0): r = np.interp(y, [.30, .62, .98], [.028, .042, .052]); V, F = lathe([(r, y - .012), (r + .005, y - .010), (r + .005, y + .010), (r, y + .012)], 8); b.add(V, F, 'metal', 17)
    V, F = lathe([(.0195, -.28), (.0225, -.278), (.0225, .10), (.0195, .102)], 10); b.add(V, F, 'cord', 18); return b
def gun():
    """teppo: grip at the wrist of the stock, barrel along +y, top towards -z"""
    b = Bag(); V, F = sweep([(0, -.16, .055), (0, -.10, .040), (0, -.03, .012), (0, .05, -.002), (0, .30, -.004), (0, .72, -.004)], [.026, .024, .020, .021, .020, .016], 8, up=[0, 0, 1], flat=1.15); b.add(V, F, 'wood', 19); V, F = lathe([(0, -.02), (.0145, -.02), (.0145, .60), (.0125, .88), (.0155, .885), (.0155, .905), (.008, .906)], 8, (0, .06, -.026)); b.add(V, F, 'metal', 16, (.45, .45, .48), True)
    V, F = sweep([(.020, .03, -.020), (.026, .055, -.028), (.026, .10, -.030), (.022, .13, -.020)], .0075, 6); b.add(V, F, 'metal', 17); V, F = sweep([(.024, .11, -.030), (.024, .10, -.060), (.022, .07, -.068), (.020, .05, -.060)], [.004, .0045, .0045, .006], 6); b.add(V, F, 'metal', 17); V, F = sweep([(0, .02, .020), (0, .035, .040), (0, .06, .036)], .0035, 5); b.add(V, F, 'metal', 17)
    for y in (.30, .52, .70): V, F = lathe([(.021, y), (.0235, y + .003), (.0235, y + .02), (.021, y + .023)], 8, (0, 0, -.013), sz=1.25); b.add(V, F, 'metal', 17)
    V, F = sweep([(math.sin(a) * .035, -.02 + a * .004, .03 + math.cos(a) * .04) for a in np.linspace(0, 9, 24)], .0045, 5); b.add(V, F, 'cord', 18); return b
def tanto(): b = Bag(); V, F = blade(.26, .026, .020, .007, .004, .050, 10, .04); b.add(V, F, 'metal', 16, hamon, True); tsuka(b, -.09, wrapn=5); tsuba(b, .046, .026); return b
def broom(): b = Bag(); pole(b, -.55, .55, .012); vf = [sweep([(0, -.52, 0), (math.sin(a) * .03, -.66, math.cos(a) * .02), (math.sin(a) * .09 * q, -.92, math.cos(a) * .045 * q)], [.006, .010, .004], 4) for a in np.linspace(0, TAU, 14) for q in (.5, 1)]; V, F = merge(*vf); b.add(V, F, 'straw', 18); return b
def hammer(): b = Bag(); pole(b, -.12, .24, .013); V, F = lathe([(0, -.07), (.026, -.07), (.030, -.062), (.026, -.03), (.026, .03), (.032, .066), (.028, .075), (0, .075)], 8); V = np.c_[V[:, 0], V[:, 2] + .24, V[:, 1]]; b.add(V, F[::1], 'metal', 17, (.5, .5, .5)); return b
def axe():
    b = Bag(); pole(b, -.30, .46, .0135); V, F = sweep([(0, .43, -.040), (0, .43, .02), (0, .428, .075), (0, .425, .135)], [.016, .017, .011, .002], 6, up=[0, 1, 0], flat=1.0); V[:, 1] = .43 + (V[:, 1] - .43) * np.interp(V[:, 2], [-.04, .02, .135], [1.4, 1.5, 9]); b.add(V, F, 'metal', 16, (.9, .9, .9), True); return b
def noh(): return None
ALL = dict(nin=nin, nins=nins, kat=kat, kats=kats, nodachi=nodachi, spear=spear, naginata=naginata, staff=staff, kama=kama, weight=weight, kanabo=kanabo, gun=gun, tanto=tanto, broom=broom, hammer=hammer, axe=axe)
if __name__ == '__main__':
    import sys; reset(); out = {}
    for k, f in ALL.items(): d = f().build(); np.savez_compressed(f'{sys.argv[1]}/w_{k}.npz', **d); out[k] = d; print(k, len(d['P']), len(d['I']), end=' | ')
    x = -1.6; pc = {16: (.55, .57, .6), 17: (.35, .26, .12), 18: (.05, .05, .09), 19: (.16, .07, .03)}
    for k, d in out.items():
        me = mkobj(k, d['P'] + [x, .9, 0], d['I'], smooth=False); x += .235; ca = me.data.color_attributes.new('c', 'FLOAT_COLOR', 'POINT'); C = np.array([pc[int(s)] for s in d['M'][:, 1]]) * d['C'][:, :3] * 2 * (.3 + .7 * d['C'][:, 3:]); ca.data.foreach_set('color', np.c_[C, np.ones(len(C))].astype(np.float32).ravel()); m = mat('m', (1, 1, 1), .4); nt = m.node_tree; a = nt.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'c'; nt.links.new(a.outputs[0], nt.nodes['Principled BSDF'].inputs['Base Color']); me.data.materials.append(m)
    render(sys.argv[1] + '/weap.jpg', (2.2, 1.2, 3.6), (0.02, 1.05, 0), res=(1500, 850), spp=12, fov=26)

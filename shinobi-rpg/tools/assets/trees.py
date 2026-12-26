"""Tree, shrub and rock library: trunks/branches as swept tubes, foliage as bent bough cards (atlas from cards.py). y-up metres."""
import numpy as np, math, os, sys, glob, json
from pack import Pack
from mhlib import glb, acc
TAU = math.tau; PH = os.environ.get('KG_EXT', '/home/user/ext') + '/ph'
V3 = lambda *a: np.array(a, float)
def nz(v): return v / (np.linalg.norm(v) + 1e-9)
class B:
    """wood + leaf buffers"""
    def __init__(s, seed): s.r = np.random.RandomState(seed); s.w = [[], [], [], [], []]; s.nw = 0; s.l = [[], [], [], [], []]; s.nl = 0; s.tips = []
    def tube(s, P, R, n=7, vs=.35, ao=(1, 1), rootflare=0, lobes=0):
        P = np.asarray(P, float); m = len(P); L = np.r_[0, np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))]; ref = V3(1, 0, .3); us = max(1, round(TAU * R[0] / .9)); 
        for i in range(m):
            t = nz(P[min(i + 1, m - 1)] - P[max(i - 1, 0)]); u = nz(ref - t * np.dot(ref, t)); w = np.cross(t, u); ref = u
            for k in range(n + 1):
                a = k / n * TAU; rr = R[i]
                if lobes: rr *= 1 + rootflare * math.exp(-L[i] / .5) * (.55 + .45 * math.cos(a * lobes + 1)) + .05 * math.sin(a * 5 + L[i] * 2)
                d = u * math.cos(a) + w * math.sin(a); s.w[0].append(P[i] + d * rr); s.w[1].append(d); s.w[2].append((k / n * us, L[i] * vs)); s.w[3].append(ao[0] + (ao[1] - ao[0]) * i / (m - 1)); 
        for i in range(m - 1):
            for k in range(n): a = s.nw + i * (n + 1) + k; b = a + n + 1; s.w[4] += [(a, b, a + 1), (a + 1, b, b + 1)]
        s.nw += m * (n + 1)
    def card(s, p, d, up, size, cell, c, bend=.25, asp=1.0, segs=2, ao=(.6, 1.0), sway=(.2, 1.0), flip=None, nmix=.65, wide=1):
        """bough card: base p, growing along d, facing up; c = crown centre for soft normals"""
        d = nz(d); sd = nz(np.cross(d, up)); up = np.cross(sd, d); f = s.r.rand() < .5 if flip is None else flip; cx, cy = cell % 4, cell // 4; e = .004; hc = (s.nl * .61803) % 1
        for i in range(segs + 1):
            t = i / segs; q = p + d * size * t - up * bend * size * t * t
            for k in (0, 1):
                x = (k - .5) * size * asp; v = q + sd * x - up * abs(x) * .18 * wide; u = 1 - k if f else k; s.l[0].append(v); fn = nz(up + d * bend * t); s.l[1].append(nz(fn * (1 - nmix) + nz(v - c) * nmix)); s.l[2].append(((cx + e + u * (1 - 2 * e)) / 4, (cy + 1 - e - t * (1 - 2 * e)) / 4)); s.l[3].append((ao[0] + (ao[1] - ao[0]) * t, sway[0] + (sway[1] - sway[0]) * t, hc))
        for i in range(segs): a = s.nl + i * 2; s.l[4] += [(a, a + 1, a + 2), (a + 1, a + 3, a + 2)]
        s.nl += (segs + 1) * 2
    def out(s, pk, name, bark, tint=(1, 1, 1), **ex):
        if s.nw: P, N, U, A, I = [np.array(x) for x in s.w]; pk.mesh(name + '_w', P, I, N=N, UV=U, C=np.c_[np.tile(np.array(tint) * .5, (len(P), 1)), A], extra={'layer': bark, **ex})
        if s.nl: P, N, U, A, I = [np.array(x) for x in s.l]; cr = s.r; pk.mesh(name + '_l', P, I, N=N, UV=U, C=np.c_[A[:, 0], A[:, 1], A[:, 2], np.ones(len(P))], extra=ex)
        print(name, 'wood', len(s.w[4]), 'leaf tris', len(s.l[4]))
def bez(p0, p1, p2, n): t = np.linspace(0, 1, n)[:, None]; return (1 - t) ** 2 * p0 + 2 * t * (1 - t) * p1 + t * t * p2

def cedar(pk, name, seed, H=10.5, R=.19, crown=.24, W=1.75, dens=1.0):
    """sugi: straight red-brown bole, narrow layered cone"""
    b = B(seed); r = b.r; lean = V3(r.normal(0, .12), 0, r.normal(0, .12)); ax = lambda t: V3(0, H * t, 0) + lean * t * t + V3(math.sin(t * 5 + seed) * .05, 0, math.cos(t * 4) * .05); m = 9
    b.tube([ax(i / (m - 1) * .97) - (V3(0, .25, 0) if i == 0 else 0) for i in range(m)], [R * (1 - .9 * (i / (m - 1)) ** .9) + .012 for i in range(m)], 9, .28, (.75, .5), .9, 5)
    y = crown; lv = 0
    while y < .965:
        k = (y - crown) / (1 - crown); w = W * (1 - k) ** .84 * (.6 + .4 * min(1, k * 7)) + .28 - .16 * k; n = max(4, int((6.6 - 2.6 * k) * dens)); a0 = r.uniform(0, TAU)
        for i in range(n):
            a = a0 + i / n * TAU + r.normal(0, .22); ww = w * r.uniform(.80, 1.18); el = .10 + .62 * k + r.normal(0, .10); o = V3(math.cos(a), 0, math.sin(a)); d = nz(o + V3(0, el, 0)); p = ax(y + r.normal(0, .010)) + o * R * .4 * (1 - y)
            c = ax(y) - V3(0, .9, 0); b.card(p, d, V3(0, 1, 0), ww * 1.12, int(r.choice([0, 1, 2])), c, .34 + r.uniform(-.1, .12), .92, 2, (.38, 1.0), (.08, .8), nmix=.55)
            if r.rand() < .55: b.card(p + o * ww * .15 + V3(0, .1, 0), nz(d + V3(0, .3, 0)), nz(V3(0, .8, 0) - o * .35 + np.cross(o, V3(0, 1, 0)) * r.normal(0, .8)), ww * .85, int(r.choice([0, 1, 2])), c, .3, .8, 2, (.35, .95), (.08, .8), nmix=.55)
        y += (.052 - .014 * k) * (10.5 / H) ** .5; lv += 1
    for i in range(3): a = i / 3 * TAU + .3; b.card(ax(.89), nz(V3(math.cos(a) * .035, 1, math.sin(a) * .035)), V3(math.cos(a), .10, math.sin(a)), H * .150, 2, ax(.8), .0, .24, 2, (.75, 1), (.3, 1), wide=0)      # the leader: a thin green spire
    for i in range(9): a = i * 2.4; t = .90 + .075 * i / 8; b.card(ax(t), nz(V3(math.cos(a), .9 + .5 * i / 8, math.sin(a))), V3(0, 1, 0), (.46 - .030 * i) * H / 10.5, int(r.choice([0, 1, 2])), ax(.86), .3, .7, 1, (.7, 1), (.3, 1))
    b.out(pk, name, 9, (1.0, .82, .72), h=H, r=W)
def pine(pk, name, seed, H=6.5, R=.2, bend=1.1, pads=9):
    """matsu: sinuous trunk, horizontal cloud pads"""
    b = B(seed); r = b.r; n = 9; q = r.uniform(0, TAU); P = [V3(0, -.25, 0)]
    for i in range(1, n): t = i / (n - 1); P.append(V3(math.cos(q) * bend * math.sin(t * 2.6) * t + math.sin(t * 7 + seed) * .16, H * .93 * t ** .95, math.sin(q) * bend * math.sin(t * 2.6) * t + math.cos(t * 6 + seed) * .16))
    P = np.array(P); b.tube(P, [R * (1 - .78 * (i / (n - 1))) for i in range(n)], 8, .5, (.8, .6), .7, 5); at = lambda t: np.array([np.interp(t * (n - 1), range(n), P[:, k]) for k in range(3)])
    for i in range(pads):
        t = .38 + .60 * i / (pads - 1); a = q + i * 2.4 + r.normal(0, .3); o = V3(math.cos(a), 0, math.sin(a)); ln = (1.75 - .95 * (t - .38) / .6) * r.uniform(.8, 1.2) * H / 6.5; p = at(t)
        if i == pads - 1: ln = .1
        e = p + o * ln + V3(0, .12 + .2 * r.rand(), 0); b.tube(bez(p, p + o * ln * .5 + V3(0, -.05, 0), e, 5), np.linspace(R * .34, .02, 5), 5, .5, (.55, .5)); w = (1.15 - .3 * t) * r.uniform(.9, 1.15) * H / 6.5; c = e - V3(0, .55, 0); k = 7; a1 = r.uniform(0, TAU)
        for j in range(6): aa = a1 + j / 6 * TAU + r.normal(0, .15); oo = V3(math.cos(aa), 0, math.sin(aa)); b.card(e - oo * .05, nz(oo + V3(0, .04, 0)), V3(0, 1, 0), w * .92, 3, c, .16, 1.0, 1, (.34, .62), (.1, .5), nmix=.35)
        el = (1., r.uniform(.68, .9)); ro = r.uniform(0, TAU); N_ = int(15 + 5 * w); hgt = .30 * w        # needle tufts over a flattened, irregular dome
        for j in range(N_):
            rr = math.sqrt((j + .5) / N_); aa = j * 2.39996 + r.normal(0, .25); u, v = rr * math.cos(aa) * el[0], rr * math.sin(aa) * el[1]; x, z = u * math.cos(ro) - v * math.sin(ro), u * math.sin(ro) + v * math.cos(ro); lob = 1 + .16 * math.sin(aa * 3 + ro)
            q_ = e + V3(x * w * .92 * lob, hgt * (1 - rr * rr) + r.normal(0, .03), z * w * .92 * lob); nn = nz(V3(x * .85, 1.05, z * .85) + r.normal(0, .16, 3)); d = nz(np.cross(nn, nz(r.normal(0, 1, 3)))); sz = r.uniform(.62, .86) * (.72 + .28 * w); b.card(q_ - d * sz / 2, d, nn, sz, 4, e - V3(0, .8, 0), 0, 1.0, 1, (.80 + .20 * (1 - rr * rr),) * 2, (.35, .35), nmix=.45, wide=.5)
    b.out(pk, name, 10, (.85, .62, .52), h=H, r=2.2 * H / 6.5)
def broad(pk, name, seed, cells, H=5.6, R=.17, spread=2.1, layers=(3, 6), size=1.05, bark=10, tint=(.8, .74, .7), up=.55, flat=.55, leafn=11, trunk=.32, lay='sphere'):
    """forked broadleaf (momiji / sakura / autumn oak): 3 generations of limbs, boughs on the last"""
    b = B(seed); r = b.r; fork = V3(r.normal(0, .15), H * trunk, r.normal(0, .15)); b.tube(bez(V3(0, -.25, 0), V3(r.normal(0, .12), H * trunk * .5, r.normal(0, .12)), fork, 6), np.linspace(R * 1.1, R * .8, 6), 8, .5, (.85, .7), .9, 5); cc = V3(fork[0], H * .62, fork[2]); ends = []
    def limb(p, d, L, rad, g):
        d = nz(d); q = p + d * L; q[1] = min(q[1], H * .97); mid = (p + q) / 2 + V3(*r.normal(0, .07 * L, 3)) - V3(0, .04 * L, 0); b.tube(bez(p, mid, q, 5 if g < 2 else 4), np.linspace(rad, rad * .55, 5 if g < 2 else 4), (7, 5, 4)[g], .5, (.7, .55)); 
        if g == 2: ends.append((q, d, L)); ends.append((mid, d, L)) if r.rand() < .55 else None; return
        k = layers[0] if g == 0 else 3; a0 = r.uniform(0, TAU)
        for i in range(k): a = a0 + i / k * TAU + r.normal(0, .3); o = V3(math.cos(a), 0, math.sin(a)); limb(q, d * .75 + o * (.75 if g == 0 else .9) + V3(0, up * (.6 if g else .35), 0), L * r.uniform(.62, .86), rad * .58, g + 1)
    k = layers[0] + 1; a0 = r.uniform(0, TAU)
    for i in range(k): a = a0 + i / k * TAU + r.normal(0, .25); limb(fork - V3(0, r.uniform(0, .25), 0), V3(math.cos(a), up * r.uniform(.7, 1.7), math.sin(a)), spread * .5 * r.uniform(.8, 1.15), R * .55, 0)
    for e, d, L in ends:
        c = cc - V3(0, .5, 0); out = nz((e - cc) * [1, flat, 1]); a0 = r.uniform(0, TAU); n = max(2, int(leafn * (.7 + .6 * r.rand()) / 2.4))
        for j in range(n): a = a0 + j / n * TAU + r.normal(0, .3); oo = V3(math.cos(a), 0, math.sin(a)); dd = nz(oo + out * .55 + V3(0, r.uniform(-.12, .28), 0)); u = nz(V3(0, 1, 0) + out * .45 + V3(*r.normal(0, .25, 3))); hgt = (e[1] - cc[1]) / (H * .4); a_ = .55 + .3 * np.clip(hgt, -1, 1); b.card(e - dd * .12, dd, u, size * r.uniform(.8, 1.2), int(r.choice(cells)), c, .28, 1.0, 1, (max(.25, a_ - .25), min(1, a_ + .22)), (.25, 1), nmix=.6)
    b.out(pk, name, bark, tint, h=H, r=spread)
def bamboo(pk, name, seed, n=6, H=7.5, spread=.75):
    b = B(seed); r = b.r
    for i in range(n):
        a = r.uniform(0, TAU); p = V3(math.cos(a), 0, math.sin(a)) * spread * math.sqrt(r.rand()); h = H * r.uniform(.72, 1.08); l = nz(V3(r.normal(0, 1), 0, r.normal(0, 1))) * h * r.uniform(.05, .16); P = bez(p - V3(0, .1, 0), p + V3(0, h * .6, 0) + l * .1, p + V3(0, h * .96, 0) + l * 1.5, 9); R0 = r.uniform(.032, .05); b.tube(P, [R0 * (1 - .75 * (k / 8) ** 1.5) for k in range(9)], 6, 1.0, (.6, 1)); 
        for k in range(11):
            t = .36 + .62 * k / 10; q = P[int(t * 8)] + (P[min(8, int(t * 8) + 1)] - P[int(t * 8)]) * (t * 8 % 1); a = r.uniform(0, TAU); o = V3(math.cos(a), 0, math.sin(a)); b.card(q, nz(o + V3(0, .35 - .5 * t, 0)), V3(0, 1, 0) + o * .2, (1.05 - .25 * t) * r.uniform(.8, 1.2), int(r.choice([11, 12])), P[5], .42, .95, 2, (.5 + .3 * t, 1), (.35, 1), nmix=.4)
    b.out(pk, name, 16, (.55, .62, .28), h=H, r=1.1)
def dead(pk, name, seed, H=5.2):
    b = B(seed); r = b.r; fork = V3(.1, H * .4, .05); b.tube(bez(V3(0, -.25, 0), V3(.15, H * .2, -.1), fork, 6), np.linspace(.2, .13, 6), 8, .5, (.8, .8), .9, 5)
    def limb(p, d, L, rad, g):
        q = p + nz(d) * L; mid = (p + q) / 2 + V3(*r.normal(0, .13 * L, 3)); b.tube(bez(p, mid, q, 5), np.linspace(rad, rad * .45, 5), 5 if g < 2 else 3, .5, (.8, .9))
        if g < 3 and rad > .012:
            for i in range(2 + (r.rand() < .5)): limb(q if i else mid, nz(d) + V3(*r.normal(0, .75, 3)) + V3(0, .25, 0), L * r.uniform(.5, .8), rad * .5, g + 1)
    for i in range(4): a = i * 1.57 + r.normal(0, .3); limb(fork, V3(math.cos(a), r.uniform(.6, 1.6), math.sin(a)), H * .27, .085, 0)
    b.out(pk, name, 9, (.22, .20, .20), h=H, r=2)
def shrub(pk, name, seed, cells, R=.62, H=.72, n=34, size=.55):
    b = B(seed); r = b.r; c = V3(0, H * .15, 0)
    for i in range(n): a = r.uniform(0, TAU); e = math.asin(r.uniform(.02, 1)); o = V3(math.cos(a) * math.cos(e), math.sin(e), math.sin(a) * math.cos(e)); p = o * [R * .45, H * .45, R * .45]; u = nz(o + V3(0, .5, 0)); d = nz(np.cross(np.cross(u, V3(*r.normal(0, 1, 3))), u) + V3(0, .3, 0)); b.card(p, d, u, size * r.uniform(.8, 1.2), int(r.choice(cells)), c, .35, 1.0, 1, (.4 + .3 * o[1], .75 + .25 * o[1]), (.1, .5), nmix=.75)
    b.out(pk, name, 0, h=H, r=R)
def fern(pk, name, seed, n=9, L=.62):
    b = B(seed); r = b.r
    for i in range(n): a = i / n * TAU + r.normal(0, .2); o = V3(math.cos(a), 0, math.sin(a)); b.card(V3(0, .02, 0), nz(o + V3(0, r.uniform(.45, 1.0), 0)), V3(0, 1, 0) - o * .3, L * r.uniform(.75, 1.15), 13, V3(0, -.3, 0), .55, .5, 3, (.45, 1), (0, .7), nmix=.3)
    b.out(pk, name, 0, h=.5, r=L)
def tuft(pk, name, seed, cell, n=5, H=1.5, W=1.0, tilt=.22, ao=(.4, 1)):
    b = B(seed); r = b.r
    for i in range(n): a = i / n * math.pi + r.normal(0, .15); o = V3(math.cos(a), 0, math.sin(a)); f = np.cross(o, V3(0, 1, 0)); b.card(V3(0, 0, 0) + f * r.uniform(-.12, .12), nz(V3(0, 1, 0) + f * r.normal(0, tilt)), f, H * r.uniform(.8, 1.1), cell, V3(0, -2, 0), r.uniform(-.1, .1), W, 2, ao, (0, 1), nmix=.8, wide=0)
    b.out(pk, name, 0, h=H, r=.5)
def rocks(pk):
    """decimated Poly Haven scans"""
    import bpy
    from mathutils import Vector
    for asset, pre, tri, size in (('rock_moss_set_01', 'rk', 420, None), ('rock_moss_set_02', 'rs', 260, None), ('namaqualand_cliff_02', 'cl', 2600, 6.0), ('boulder_01', 'bo', 900, 2.6), ('rock_face_01', 'rf', 1500, 5.0)):
        f = glob.glob(f'{PH}/*/{asset}/1k/{asset}_1k.gltf')[0]; bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=f); obs = [o for o in bpy.context.scene.objects if o.type == 'MESH']
        for i, o in enumerate(sorted(obs, key=lambda o: o.name)):
            hi = o.data; bm = o.copy(); bm.data = o.data.copy(); bpy.context.scene.collection.objects.link(bm); bpy.context.view_layer.objects.active = bm; [x.select_set(False) for x in bpy.context.scene.objects]; bm.select_set(True); bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
            w = bm.modifiers.new('w', 'WELD'); w.merge_threshold = .0005; md = bm.modifiers.new('d', 'DECIMATE'); md.ratio = min(1, tri / max(1, sum(len(p.vertices) - 2 for p in bm.data.polygons))); e = bm.evaluated_get(bpy.context.evaluated_depsgraph_get()); me = e.to_mesh(); P = np.array([v.co for v in me.vertices]); N = np.array([v.normal for v in me.vertices]); me.calc_loop_triangles(); T = np.array([t.vertices for t in me.loop_triangles])
            P = P[:, [0, 2, 1]] * [1, 1, -1]; N = N[:, [0, 2, 1]] * [1, 1, -1]; c = (P.max(0) + P.min(0)) / 2; P -= [c[0], P[:, 1].min(), c[2]]; k = 1.0
            if size: k = size / max(np.ptp(P[:, 0]), np.ptp(P[:, 2])); P *= k
            pk.mesh(f'{pre}{i}', P, T, N=N, extra={'h': float(P[:, 1].max()), 'r': float(np.hypot(P[:, 0], P[:, 2]).max())}); print(f'{pre}{i}', len(T), 'size', np.ptp(P, axis=0).round(2))
if __name__ == '__main__':
    pk = Pack(); red = [5, 6]
    cedar(pk, 'cedar0', 1); cedar(pk, 'cedar1', 2, 9.2, .17, .30, 1.55); cedar(pk, 'cedar2', 5, 12.0, .23, .32, 1.95); cedar(pk, 'cedar3', 9, 6.2, .11, .12, 1.4)
    pine(pk, 'pine0', 3); pine(pk, 'pine1', 8, 5.4, .18, 1.5, 8); pine(pk, 'pine2', 14, 7.6, .23, .8, 11)
    broad(pk, 'momiji0', 4, [5, 6, 5], size=1.1); broad(pk, 'momiji1', 11, [6], 4.8, .14, 1.9, size=1.0); broad(pk, 'oak0', 6, [9], 6.4, .2, 2.3, size=1.15, leafn=12); broad(pk, 'oak1', 17, [9, 9, 10], 5.4, .17, 2.0, size=1.1)
    broad(pk, 'sakura0', 7, [7, 8], 5.4, .22, 2.6, size=1.15, tint=(.7, .6, .58), up=.4, leafn=12); broad(pk, 'sakura1', 21, [7, 8], 4.8, .19, 2.3, size=1.1, tint=(.7, .6, .58), up=.4); broad(pk, 'green0', 31, [10], 5.6, .18, 2.1, size=1.1, leafn=12)
    bamboo(pk, 'bamboo0', 1); bamboo(pk, 'bamboo1', 2, 5, 6.6); bamboo(pk, 'bamboo2', 3, 7, 8.2); dead(pk, 'dead0', 2); dead(pk, 'dead1', 7, 4.4)
    shrub(pk, 'shrub0', 1, [10]); shrub(pk, 'shrub1', 2, [10, 10, 9], .5, .6, 26, .48); shrub(pk, 'azalea', 3, [10], .8, .62, 60, .4); fern(pk, 'fern0', 1); fern(pk, 'fern1', 2, 7, .5); tuft(pk, 'susuki0', 1, 14, 4, 1.65, 1.0); tuft(pk, 'lily0', 2, 15, 2, .62, 1.0, .1)
    rocks(pk); o = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../www/assets3d/flora.kgp'); pk.write(o); print(os.path.getsize(o))

"""props.kgp: movable / state-dependent objects, instanced by the engine from the live tile map"""
import numpy as np, math, os, trimesh
from trimesh.ray.ray_pyembree import RayMeshIntersector
from build3 import B3, bake_ao, SPAN
from pack import Pack
O = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../www/assets3d'); pk = Pack()
def out(name, g, ground=True, **ex):
    V, F = g.data(); n = len(V); P = V[:, :3]; T = F
    if ground: P = np.r_[P, [[-4, -.01, -4], [4, -.01, -4], [4, -.01, 4], [-4, -.01, 4]]]; T = np.r_[F, [[n, n + 2, n + 1], [n, n + 3, n + 2]]]
    ao = bake_ao(V, RayMeshIntersector(trimesh.Trimesh(P, T, process=False)), 64); V[:, 11] = np.where(V[:, 15] >= 200, 1, np.clip(.12 + 1.02 * ao, 0, 1)); pk.mesh(name, V[:, :3], F, V[:, 3:6], V[:, 6:8], V[:, 8:12], M=np.round(V[:, 12:16]), extra=ex); print(name, n, len(F), end=' | ')
IR = dict(lay='flat', tint=(.045, .043, .045), rough=.42, metal=.8); G = lambda s=1: B3(s)
# karabitsu: a coffer on six splayed legs with a flat cap lid, lacquered long ago; the lid is a separate mesh hinged at the back edge
g = G(3); w, h, d = .90, .36, .54; y0 = .16; LQ = dict(lay='cedar', rough=.42); wd = np.array((.62, .36, .24)); dk = np.array((.20, .10, .075))
for m in (-1, 1): g.box((0, y0 + h / 2, m * (d / 2 - .015)), (w, h, .03), 'cedar', .004, tint=wd * g.r.uniform(.94, 1.06), grain=0, rough=.5); g.box((m * (w / 2 - .015), y0 + h / 2, 0), (.03, h, d - .05), 'cedar', .004, tint=wd * .92, grain=2, rough=.5)
g.box((0, y0 + .02, 0), (w - .04, .03, d - .04), 'cedar', tint=wd * .5); g.box((0, y0 + .20, 0), (w - .07, .02, d - .07), 'linen', tint=(.34, .28, .19)); g.box((-.18, y0 + .23, .02), (.30, .05, .30), 'linen', .02, tint=(.16, .20, .30), ry=.2); g.box((.17, y0 + .225, -.02), (.26, .04, .32), 'linen', .02, tint=(.42, .12, .07), ry=-.15)
def leg(x, z, dx, dz):      # one board, broad at the lip and curving out at the foot
    t = np.linspace(0, 1, 7); X_ = x + dx * (.016 + .055 * (1 - t) ** 3); Z_ = z + dz * (.016 + .055 * (1 - t) ** 3); Y_ = (y0 + h - .03) * t
    for i in range(6): g.beam((X_[i], Y_[i], Z_[i]), (X_[i + 1], Y_[i + 1], Z_[i + 1]), .075 + .02 * t[i], .032, 'cedar', tint=dk * 1.15, ch=.004) if dz else g.beam((X_[i], Y_[i], Z_[i]), (X_[i + 1], Y_[i + 1], Z_[i + 1]), .032, .075 + .02 * t[i], 'cedar', tint=dk * 1.15, ch=.004)
[leg(m * .28, n * d / 2, 0, n) for m in (-1, 1) for n in (-1, 1)]; [leg(m * w / 2, 0, m, 0) for m in (-1, 1)]
for m in (-1, 1): [g.box((m * (w / 2 - .008), y0 + h / 2, n * (d / 2 - .008)), (.05, h + .004, .05), 'cedar', .004, tint=dk, grain=1, rough=.4) for n in (-1, 1)]
g.box((0, y0 + .28, d / 2 + .004), (.11, .13, .008), 'flat', .003, tint=(.09, .075, .06), rough=.45, metal=.7); g.stone((0, y0 + .28, d / 2 + .010), .016, (.35, .26, .12), 'flat', .8, 8, 6); out('chest', g)
g = G(4); W_, D_ = w + .05, d + .05      # in its own frame: hinge line at the origin, the front towards +z
for k in range(3): g.box((0, .012, D_ * (k + .5) / 3 - .025), (W_, .024, D_ / 3 - .003), 'cedar', .004, tint=wd * (1.08, 1.02, 1.12)[k], grain=0, rough=.5)
for m in (-1, 1): g.box((m * (W_ / 2 - .012), -.022, D_ / 2 - .025), (.026, .062, D_), 'cedar', .004, tint=dk, grain=2, rough=.4); g.box((0, -.022, D_ / 2 - .025 + m * (D_ / 2 - .012)), (W_, .062, .026), 'cedar', .004, tint=dk, grain=0, rough=.4); g.box((m * .24, .028, D_ / 2 - .025), (.05, .014, D_ + .004), 'cedar', .003, tint=dk * 1.2, grain=2)
g.box((0, -.03, D_ - .018), (.07, .09, .008), 'flat', .003, tint=(.09, .075, .06), rough=.45, metal=.7); out('chestlid', g, False)
for i, (t, hh, r) in enumerate((((.18, .075, .035), .62, .27), ((.10, .10, .085), .52, .30), ((.26, .17, .09), .70, .24))): g = G(10 + i); g.pot(0, 0, hh, r, t); g.lathe([(r * .7, 0), (r * .72, .03), (r * .2, .06), (r * .18, .09), (0, .09)], (0, hh, 0), 14, 'cedar', tint=(.9, .8, .7)); (i != 1) and g.lathe([(r * .67, hh * .84), (r * .71, hh * .87), (r * .67, hh * .90)], (0, 0, 0), 16, 'thatch', tint=(.9, .8, .5)); out(f'pot{i}', g)
g = G(20); S = .92
for y in range(4): [g.box((0, .06 + (y + .5) * .20, m * (S / 2 - .02)), (S, .19, .035), 'cedar', tint=np.array((1.2, 1.05, .9)) * g.r.uniform(.8, 1.1), grain=0) for m in (-1, 1)]; [g.box((m * (S / 2 - .02), .06 + (y + .5) * .20, 0), (.035, .19, S - .04), 'cedar', tint=np.array((1.15, 1, .88)) * g.r.uniform(.8, 1.1), grain=2) for m in (-1, 1)]
for a in (-1, 1): [g.box((a * (S / 2 - .01), .46, b * (S / 2 - .01)), (.09, .86, .09), 'cedar', tint=(.9, .8, .7)) for b in (-1, 1)]
for i in range(5): g.box((-S / 2 + (i + .5) * S / 5, .875, 0), (S / 5 - .01, .03, S), 'cedar', tint=np.array((1.25, 1.1, .95)) * g.r.uniform(.8, 1.1), grain=2)
g.beam((-S / 2 + .06, .30, S / 2 + .012), (S / 2 - .06, .66, S / 2 + .012), .08, .03, tint=(.95, .85, .72)); g.quad((-.2, .30, S / 2 + .031), (.2, .30, S / 2 + .031), (.2, .70, S / 2 + .031), (-.2, .70, S / 2 + .031), 'sign', uv=(.504, .254, .746, .496), rough=.8); out('crate', g)
g = G(30)     # barred gate, one tile wide
for i in range(5): x = -.68 + i * .34; g.box((x, 1.02, 0), (.085, 2.0, .085), 'cedar', tint=(.75, .66, .6)); g.lathe([(.05, 0), (.045, .05), (0, .16)], (x, 2.02, 0), 6, **IR)
for y in (.35, 1.05, 1.75): g.box((0, y, .0), (1.6, .11, .12), 'cedar', tint=(.7, .6, .54), grain=0); [g.lathe([(.035, 0), (.03, .02), (0, .03)], (-.68 + i * .34, y, .062), 6, **IR) for i in ()]
for y in (.35, 1.05, 1.75): [g.box((-.68 + i * .34, y, .066), (.05, .05, .02), ch=.008, **IR) for i in range(5)]
g.box((0, 1.05, .10), (.26, .30, .06), ch=.015, **IR); g.cyl((0, 1.0, .14), (0, 1.10, .14), .05, n=10, lay='flat', tint=(.5, .3, .08), rough=.3, metal=1); out('bars', g)
g = G(40)     # cracked wall: dry-stacked rubble with a visible breach
for y in range(5):
    x = -.8 + (y % 2) * -.12
    while x < .78: l = g.r.uniform(.28, .46); cx = min(max(x + l / 2, -.64), .64); g.stone((cx, .2 + y * .37, g.r.normal(0, .05)), l * .62, np.array((1.05, 1.02, .98)) * g.r.uniform(.8, 1.1), fl=.85, n=10, m=6); x += l * .92
g.stone((0, 1.0, -.25), .85, (.25, .24, .24), fl=1.1); [g.stone((g.r.uniform(-.7, .7), .06, g.r.uniform(.4, .7)), g.r.uniform(.07, .15)) for _ in range(9)]
for a in ([(-.1, 1.8), (.06, 1.45), (-.12, 1.15), (.1, .8), (-.02, .45), (.12, .15)],): [g.beam((*a[i], .40), (*a[i + 1], .42), .035, .05, 'flat', tint=(.01, .01, .01), rough=1, ch=.004) for i in range(5)]
out('cracked', g)
g = G(50)     # pressure plate: a stone frame let into the ground, the loose slab inside carved with the clan mark
for a in range(4): g.push(0, 0, 0, a * math.pi / 2); g.box((.075, .035, .60), (1.17, .09, .15), 'castle', .022, tint=np.array((1.05, 1.02, .97)) * g.r.uniform(.85, 1.1), grain=0); g.pop()
g.box((0, .045, 0), (1.02, .10, 1.02), 'rock', .035, tint=(1.35, 1.30, 1.18)); g.quad((-.36, .0965, .36), (.36, .0965, .36), (.36, .0965, -.36), (-.36, .0965, -.36), 'sign', uv=(.754, .254, .996, .496), tint=(.52, .47, .38), rough=.8)
out('plate', g)
g = G(60); g.toro(0, 0, 1.05); out('toro', g)
g = G(61); [g.box((math.cos(a) * .001, 1.41, math.sin(a) * .001), (.235, .33, .235), 'flat', tint=(1.0, .60, .24), rough=.9, flag=250) for a in (0,)]; out('toroglow', g, False)
g = G(70)     # kagaribi: iron fire basket on a tripod
for k in range(3): a = k * math.tau / 3 + .5; g.cyl((math.cos(a) * .42, 0, math.sin(a) * .42), (math.cos(a + math.pi) * .10, 1.28, math.sin(a + math.pi) * .10), .024, .02, 7, **IR)
g.lathe([(.10, .82), (.12, .80), (.14, .82)], (0, 0, 0), 12, **IR)
for k in range(10): a = k * math.tau / 10; q = [(.10, 1.02), (.20, 1.10), (.27, 1.24), (.30, 1.42)]; [g.beam((math.cos(a) * q[i][0], q[i][1], math.sin(a) * q[i][0]), (math.cos(a) * q[i + 1][0], q[i + 1][1], math.sin(a) * q[i + 1][0]), .022, .012, 'flat', tint=(.045, .043, .045), rough=.45, metal=.8, ch=.002) for i in range(3)]
for r_, y in ((.205, 1.10), (.275, 1.25), (.305, 1.42)): g.lathe([(r_ - .012, y - .014), (r_ + .012, y - .012), (r_ + .012, y + .014), (r_ - .012, y + .012)], (0, 0, 0), 18, **IR)
for k in range(9): a = g.r.rand() * 6.3; b = a + 2.6 + g.r.rand(); g.cyl((math.cos(a) * .22, 1.16 + g.r.uniform(0, .08), math.sin(a) * .22), (math.cos(b) * .2, 1.30 + g.r.uniform(0, .16), math.sin(b) * .2), .035, .03, 7, 'bark', tint=(.35, .28, .25))
for k in range(12): g.stone((g.r.normal(0, .08), 1.17 + g.r.uniform(0, .1), g.r.normal(0, .08)), .055, (1.2, .30, .05), 'flat', .8, 6, 4, flag=235) if False else g.lathe([(.055, 0), (.05, .04), (0, .07)], (g.r.normal(0, .09), 1.16 + g.r.uniform(0, .1), g.r.normal(0, .09)), 6, 'flat', tint=(1.2, .30, .05), rough=.9, flag=238)
out('kagari', g)
g = G(80)     # shokudai: tall candle stand for interiors
g.lathe([(.20, 0), (.21, .025), (.12, .05), (.03, .08), (.022, .4), (.04, .43), (.022, .47), (.02, 1.18), (.05, 1.21), (.16, 1.24), (.165, 1.26), (.03, 1.26), (.025, 1.30)], (0, 0, 0), 18, 'flat', tint=(.36, .22, .06), rough=.32, metal=.95); g.lathe([(.035, 0), (.045, .10), (.048, .20), (.03, .215), (0, .21)], (0, 1.28, 0), 12, 'flat', tint=(1.5, 1.38, 1.15), rough=.5, flag=206); out('shokudai', g)
g = G(90); g.barrel(0, 0, .33, .74); out('barrel', g)
# pick-ups
g = G(130); n = 9; q = lambda t: (-.52 + 1.04 * t, .05 * (1 - (2 * t - 1) ** 2), 0); [g.beam(q(k / n), q((k + 1) / n), .026, .042, 'flat', ch=.006, tint=(.045, .02, .025) if k < 6 else (.12, .03, .03), rough=.22 if k < 6 else .85) for k in range(n)]; g.cyl(tuple(np.add(q(6 / n), (-.007, 0, 0))), tuple(np.add(q(6 / n), (.007, 0, 0))), .046, n=14, lay='flat', tint=(.62, .42, .14), rough=.3, metal=1); [g.cyl(tuple(np.add(q(t), (-.012, 0, 0))), tuple(np.add(q(t), (.012, 0, 0))), .026, n=10, lay='flat', tint=(.62, .42, .14), rough=.3, metal=1) for t in (.01, .20, .30, .99)]; [g.cyl(tuple(np.add(q(.22), (0, 0, .02))), tuple(np.add(q(.24 + .02 * k), (.02 * k, -.16 - .03 * k, .03))), .008, n=5, lay='linen', tint=(.5, .05, .05)) for k in range(3)]; out('w_show', g)
g = G(131); g.cyl((-.26, 0, 0), (.22, .02, 0), .017, .016, 8, 'cedar', tint=(.7, .5, .4)); [g.beam((.20 + .02 * k - .012 * k * k * .5, .02 + .075 * k, 0), (.20 + .02 * (k + 1) - .012 * (k + 1) ** 2 * .5, .02 + .075 * (k + 1), 0), .010, .05 - .010 * k, 'flat', ch=.003, tint=(.6, .62, .66), rough=.22, metal=1) for k in range(4)]; g.cyl((.19, .02, -.02), (.19, .02, .02), .03, n=10, lay='flat', tint=(.3, .3, .32), rough=.35, metal=1); out('w_kama', g)
g = G(100); [g.lathe([(.085, 0), (.085, .014), (.03, .014), (.03, 0)], (g.r.normal(0, .05), .012 + k * .016, g.r.normal(0, .05)), 16, 'flat', tint=(.62, .40, .10), rough=.32, metal=1) for k in range(4)]; g.lathe([(.085, 0), (.085, .014), (.03, .014), (.03, 0)], (.12, .01, .06), 16, 'flat', tint=(.62, .40, .10), rough=.32, metal=1); out('p_coin', g)
g = G(101); g.lathe([(.02, 0), (.11, .03), (.125, .10), (.07, .17), (.055, .20), (.075, .25), (.045, .30), (.025, .32), (0, .33)], (0, 0, 0), 16, 'flat', tint=(.42, .16, .04), rough=.35); g.lathe([(.06, .185), (.07, .20), (.06, .215)], (0, 0, 0), 12, 'linen', tint=(.8, .06, .04)); out('p_gourd', g)
g = G(102); g.lathe([(0, 0), (.09, .02), (.125, .10), (.10, .18), (.03, .215), (.03, .23), (0, .23)], (0, 0, 0), 16, 'linen', tint=(.05, .05, .055)); g.lathe([(.122, .085), (.13, .10), (.122, .115)], (0, 0, 0), 16, 'thatch', tint=(.9, .75, .4)); g.cyl((0, .22, 0), (.05, .31, .02), .010, n=6, lay='thatch', tint=(1.1, .9, .5)); out('p_bomb', g)
g = G(103); g.cyl((-.17, .05, 0), (.17, .05, 0), .042, n=14, lay='linen', tint=(1.0, .88, .62)); [g.cyl((m * .17, .05, 0), (m * .215, .05, 0), .026, n=10, lay='flat', tint=(.25, .03, .02), rough=.3) for m in (-1, 1)]; g.cyl((-.02, .05, 0), (.02, .05, 0), .046, n=14, lay='linen', tint=(.6, .04, .04)); out('p_scroll', g)
def kunai(g, x=0, z=0, a=0, y=.02): g.push(x, y, z, a); P = np.array([[0, .010, .19], [.030, 0, .05], [0, .012, .0], [-.030, 0, .05], [0, -.010, .05]]); N = np.array([[0, 1, .2], [.6, .7, 0], [0, 1, -.2], [-.6, .7, 0], [0, -1, 0]]); g.add(P, N, P[:, [0, 2]], [(0, 1, 2), (0, 2, 3), (0, 4, 1), (0, 3, 4)], 'flat', tint=(.09, .095, .11), rough=.3, metal=1); g.cyl((0, 0, .0), (0, 0, -.11), .009, n=7, lay='linen', tint=(.35, .05, .04)); g.lathe([(.024, -.005), (.03, 0), (.024, .005), (.018, 0), (.024, -.005)], (0, 0, -.135), 12, 'flat', tint=(.09, .095, .11), rough=.35, metal=1); g.pop()
g = G(104); [kunai(g, (k - 1) * .06, 0, (k - 1) * .35) for k in range(3)]; out('p_kunai', g)
g = G(105); kunai(g, 0, 0, 0, 0); out('kunai', g, False)
g = G(106); g.lathe([(.09, 0), (.10, .05), (.09, .10), (.06, .13), (0, .135)], (0, 0, 0), 14, 'flat', tint=(.30, .05, .03), rough=.25); g.lathe([(.03, .13), (.03, .15), (0, .155)], (0, 0, 0), 10, 'flat', tint=(.62, .40, .10), rough=.3, metal=1); out('p_med', g)
g = G(107); g.cyl((0, 0, -.42), (0, 0, .36), .008, n=6, lay='bamboo', tint=(1, .9, .6)); g.lathe([(.0, 0)], (0, 0, 0)) if False else None; P = np.array([[0, 0, .46], [.016, 0, .37], [0, .008, .37], [-.016, 0, .37]]); g.add(P, [[0, 1, 0]] * 4, P[:, [0, 2]], [(0, 1, 2), (0, 2, 3)], 'flat', tint=(.3, .3, .32), rough=.3, metal=1); [g.add(np.array([[0, 0, -.40], [math.cos(a) * .035, math.sin(a) * .035, -.42], [math.cos(a) * .03, math.sin(a) * .03, -.27], [0, 0, -.25]]), [[0, 1, 0]] * 4, [[0, 0]] * 4, [(0, 1, 2), (0, 2, 3)], 'flat', tint=(.75, .72, .66), rough=.9) for a in (.5, 2.6, 4.7)]; out('arrow', g, False)
g = G(108); [g.stone((g.r.normal(0, .1), .03, g.r.normal(0, .08)), g.r.uniform(.03, .06), (.7, .55, .42), 'cedar') for _ in range(5)]; g.box((0, .012, 0), (.30, .02, .22), 'linen', tint=(.6, .5, .36)); out('p_misc', g)
# debris shards for breakables
g = G(110); P = np.array([[0, .10, 0], [.09, -.05, .02], [-.08, -.06, .03], [.01, 0, -.03]]); g.add(P, nz_ if False else [[0, .3, 1], [.5, -.2, 1], [-.5, -.2, 1], [0, 0, -1]], P[:, :2], [(0, 2, 1), (0, 1, 3), (0, 3, 2), (1, 2, 3)], 'flat', tint=(1, 1, 1), rough=.6); out('shard', g, False)
g = G(111); g.box((0, 0, 0), (.09, .025, .42), 'cedar', tint=(1.2, 1.05, .9)); out('splinter', g, False)
g = G(109)    # folded clothes under a tied sash
for i, (w_, t_) in enumerate(((.40, (.07, .10, .20)), (.385, (.09, .12, .24)), (.37, (.06, .085, .17)))): g.box((g.r.normal(0, .006), .03 + i * .052, g.r.normal(0, .006)), (w_, .05, .29), 'linen', .02, tint=t_)
g.box((0, .085, 0), (.07, .178, .305), 'linen', .012, tint=(.5, .05, .04)); g.box((0, .18, 0), (.10, .035, .07), 'linen', .014, tint=(.55, .06, .05)); [g.box((m * .055, .176, .03), (.07, .012, .035), 'linen', .005, ry=m * .5, tint=(.5, .05, .04)) for m in (-1, 1)]; out('p_cloth', g)
g = G(110)    # amulet pouch with a knotted cord
g.box((0, .095, 0), (.13, .19, .035), 'linen', .012, tint=(.55, .05, .06)); g.box((0, .10, .0185), (.055, .12, .004), 'flat', .001, tint=(.62, .42, .10), rough=.35, metal=1); g.lathe([(.03, 0), (.036, .012), (.03, .024)], (0, .188, 0), 10, 'linen', tint=(1.1, 1, .8))
for m in (-1, 1): g.cyl((m * .012, .20, 0), (m * .05, .27, 0), .006, n=6, lay='linen', tint=(1.1, 1, .8)); g.cyl((m * .05, .27, 0), (0, .315, 0), .006, n=6, lay='linen', tint=(1.1, 1, .8))
out('p_charm', g)
g = G(111)    # raw iron bloom, bright where it broke
g.rock((0, .10, 0), (.15, .105, .12), 3, 3, (.13, .125, .13), 'flat', rough=.22, cuts=14); g.V[-1][:, 13] = 90; g.V[-1][:, 14] = 200; g.box((0, .008, 0), (.36, .016, .30), 'linen', .006, tint=(.7, .62, .45)); out('p_iron', g)
# push boulder: a weathered river stone with rope burn and a mossy crown
moss = lambda P, N: np.where((np.clip((N[:, 1] - .45) * 2.2 + np.sin(P[:, 0] * 7 + 1) * np.sin(P[:, 2] * 6) * .35, 0, 1) > .5)[:, None], (.78, .92, .52), (1.10, 1.06, 1.0)) * (1 - .25 * np.clip(.35 - P[:, 1:2] * .5, 0, .6))
g = G(120); g.rock((0, .60, 0), (.74, .66, .70), 4, 5, rough=.13, cuts=12, ry=0, tintf=lambda P, N: moss(P, N))
for k in range(2): t = np.linspace(0, math.tau, 25); y = .52 + .06 * k     # straw rope, so that it reads as something you can move
out('boulder', g)
g = G(121)     # caltrop: four forged spikes
for d in ((0, 1, 0), (.94, -.33, 0), (-.47, -.33, .82), (-.47, -.33, -.82)): g.cyl((0, .03, 0), (d[0] * .075, .03 + d[1] * .075, d[2] * .075), .012, .001, 6, 'flat', tint=(.10, .10, .115), rough=.35, metal=1)
out('caltrop', g, False)
g = G(122)     # four-pointed shuriken
def pt(a, r_, y): return [math.cos(a) * r_, y, math.sin(a) * r_]
for m in (1, -1):
    for k in range(4): a = k * math.pi / 2; P = np.array([[0, .006 * m, 0], pt(a - math.pi / 4, .035, .004 * m), pt(a, .105, 0), pt(a + math.pi / 4, .035, .004 * m)]); N = np.array([[0, m, 0], pt(a - .7, .5, m * .8), pt(a, .3, m * .9), pt(a + .7, .5, m * .8)]); I = [(0, 2, 1), (0, 3, 2)]; g.add(P, N, P[:, [0, 2]], I if m > 0 else [i[::-1] for i in I], 'flat', tint=(.16, .17, .19), rough=.25, metal=1)
out('star', g, False)
g = G(123)     # rice seedling clump (instanced over paddies)
for k in range(9): a = k * 2.4 + g.r.rand() * .5; l = g.r.uniform(.24, .40); b = g.r.uniform(.05, .13); p0 = np.array([math.cos(a) * .015, 0, math.sin(a) * .015]); d = np.array([math.cos(a), 0, math.sin(a)]); s_ = np.array([-d[2], 0, d[0]]) * .008; p1 = p0 + d * b * .45 + [0, l * .65, 0]; p2 = p0 + d * b * 1.25 + [0, l, 0]; P = np.array([p0 - s_, p0 + s_, p1 - s_ * .9, p1 + s_ * .9, p2]); n = np.array([d[0] * -.4, .9, d[2] * -.4]); g.add(P, np.tile(n, (5, 1)), np.zeros((5, 2)), [(0, 1, 2), (1, 3, 2), (2, 3, 4)], 'flat', tint=np.array((.11, .20, .035)) * g.r.uniform(.8, 1.25), rough=.6)
out('rice', g, False)
# ---------------------------------------------------------------- things people left behind (drawn from MARKS in places.js)
WOOD = dict(lay='cedar'); PERS = np.array((.74, .235, .045))
g = G(200)     # a burner's stake; the strip of persimmon cloth hangs on its own hinge so that the wind can take it
g.cyl((0, -.1, 0), (.05, 1.62, -.03), .036, .026, 7, 'bark', tint=(.95, .82, .7), seg=3, bulge=.02); g.lathe([(.034, 0), (.02, .03), (0, .034)], (.05, 1.61, -.03), 7, 'flat', tint=(.52, .38, .24)); g.cyl((.044, 1.30, -.023), (.13, 1.42, -.01), .010, .006, 5, 'bark')
for k in range(3): g.lathe([(.034, -.016), (.047, 0), (.034, .016)], (.044 + .001 * k, 1.42 + .03 * k, -.024), 9, 'linen', tint=PERS * (.92 + .1 * k))
g.stone((.098, 1.44, -.004), .036, PERS * 1.05, 'linen', .8, 7, 5); out('rag', g)
g = G(201)     # the strip: hinge at the origin, two tails, frayed ends
for sd, L, ph, w in ((-1, .56, .4, .085), (1, .44, 2.1, .075)):
    for f in (False, True): g.grid(lambda u, v: np.stack([sd * (.02 + .10 * v + .05 * v * v) + (u - .5) * w * (1 - .12 * v) * 1.0, -L * v - .025 * v * np.sin(u * 9 + ph), .012 * np.sin(v * 6 + ph) + .035 * v * np.sin(u * 3.1 + v * 4 + ph) + (.0016 if f else -.0016)], -1), 5, 10, 'linen', flip=not f, tint=lambda u, v: PERS * (1.04 - .34 * v + .1 * np.sin(u * 11 + v * 5 + ph))[..., None], rough=1., flag=lambda u, v: 40 * v)
out('ragc', g, False)
g = G(202)     # a broad magnolia leaf, a little dry at the rim
def leaf(u, v): t = v * 2 - 1; w = .155 * np.sqrt(np.clip(1 - np.abs(t) ** 2.3, 0, 1)) * (1 - .18 * t); x = (u * 2 - 1); return np.stack([x * w, .014 + .030 * np.abs(x) ** 1.6 + .022 * np.abs(t) ** 2.5 + .004 * np.sin(v * 40), t * .27], -1)
g.grid(leaf, 8, 14, 'flat', flip=True, tint=lambda u, v: (np.array((.115, .135, .045)) + (np.abs(u * 2 - 1) ** 3 * .5 + np.abs(v * 2 - 1) ** 6 * .5)[..., None] * np.array((.16, .075, .015))) * (1 - .30 * (np.abs(u - .5) < .07))[..., None] * (1 + .12 * np.sin(v * 44 - np.abs(u - .5) * 22))[..., None], rough=.55)
g.grid(leaf, 8, 14, 'flat', tint=(.13, .12, .05), rough=.8); g.cyl((0, .036, .27), (.03, .02, .37), .006, .004, 5, 'flat', tint=(.16, .10, .04)); out('riceleaf', g)
g = G(203)     # a hand's worth of raw rice, white so that the engine can dye it
g.lathe([(.098, 0), (.090, .014), (.064, .034), (.030, .050), (0, .054)], (0, .018, 0), 16, 'flat', tint=(.82, .82, .82), rough=.55, wob=.007)
for k in range(210):
    a = g.r.uniform(0, math.tau); q = math.sqrt(g.r.rand()) * .128; y = .018 + max(0, .056 * (1 - (q / .102) ** 1.7)) + (.004 if q < .1 else .001); d = g.r.uniform(0, math.tau); b = g.r.normal(0, .25); v = np.array((math.cos(d) * math.cos(b), math.sin(b), math.sin(d) * math.cos(b))) * .0098; c = np.array((math.cos(a) * q, y, math.sin(a) * q * 1.12)); g.cyl(tuple(c - v), tuple(c + v), .0036, .0030, 5, 'flat', tint=np.array((1, 1, 1)) * g.r.uniform(.78, 1.18), rough=.4)
out('riceheap', g)
g = G(204)     # the bar of Kagenuma's gate: oak, iron at both ends, set down whole
g.box((0, .115, 0), (2.9, .19, .21), 'cedar', .022, tint=(.92, .74, .56), grain=0); [g.box((m * 1.22, .115, 0), (.13, .206, .226), ch=.006, **IR) for m in (-1, 1)]; [[g.lathe([(.022, 0), (.018, .014), (0, .02)], (m * 1.22 + n * .035, .218, z), 7, **IR) for n in (-1, 1) for z in (-.06, .06)] for m in (-1, 1)]; g.box((-.3, .211, 0), (.42, .006, .15), 'cedar', .002, tint=(1.4, 1.15, .9), grain=0); out('bar', g)
g = G(205)     # an open grave, squared with care, the spoil on one side
def rim(u, v): a = u * math.tau; sq = 1 / np.maximum(np.abs(np.cos(a)), np.abs(np.sin(a))); r_ = np.minimum(sq, 1.22) * (1 + .22 * v); return np.stack([np.cos(a) * r_ * .46, .05 * np.sin(np.pi * v) + .006, np.sin(a) * r_ * .96], -1)
DIRT = (.155, .105, .070); g.quad((-.47, .012, .97), (.47, .012, .97), (.47, .012, -.97), (-.47, .012, -.97), 'flat', sub=.3, tint=(.010, .007, .006), rough=1.); g.grid(rim, 40, 4, 'flat', flip=False, tint=lambda u, v: np.array(DIRT) * (1 + .3 * np.sin(u * 90) * np.sin(v * 7 + u * 40))[..., None], rough=1.)
for z0, z1, x0, x1 in ((-.90, -.46, -.44, .44),): g.quad((x0, .016, z1), (x1, .016, z1), (x1, .030, z0), (x0, .030, z0), 'flat', sub=.2, tint=np.array(DIRT) * .42, rough=1.)
def heap(cx, cz, rx, rz, h, sd):
    f = lambda u, v: np.stack([cx + np.cos(u * math.tau) * rx * v * (1 + .12 * np.sin(u * 19 + sd)), h * (1 - v ** 1.7) * (1 + .16 * np.sin(u * 25 + v * 9 + sd)) - .02 * v, cz + np.sin(u * math.tau) * rz * v * (1 + .10 * np.cos(u * 13 + sd))], -1); return f
g.grid(heap(.98, .02, .44, .92, .42, 1.), 36, 10, 'flat', flip=False, tint=lambda u, v: np.array(DIRT) * (1.05 + .32 * np.sin(u * 60 + v * 21) * np.sin(v * 33))[..., None], rough=1.)
for _ in range(46): a = g.r.uniform(0, math.tau); q = g.r.uniform(.3, 1.12); g.stone((.98 + math.cos(a) * .44 * q, max(.02, .40 * (1 - q ** 1.7)), .02 + math.sin(a) * .92 * q), g.r.uniform(.022, .062), np.array(DIRT) * 1.15, 'flat', .8, 6, 4)
g.cyl((.80, .40, .48), (.52, .06, -.72), .022, .019, 7, 'cedar', tint=(1.1, .92, .74)); g.box((.485, .05, -.84), (.16, .03, .27), ch=.004, **IR); out('pit', g)
g = G(206)     # a burial mound with a plain marker
g.grid(heap(0, 0, .46, .78, .27, 3.), 36, 10, 'flat', tint=lambda u, v: np.array(DIRT) * (1.0 + .28 * np.sin(u * 55 + v * 17) * np.sin(v * 29))[..., None], rough=1.); [g.stone((math.cos(a) * .47, .035, math.sin(a) * .80), g.r.uniform(.07, .115), (1.1, 1.08, 1)) for a in np.linspace(0, math.tau, 15)[:-1]]; g.box((0, .56, -.62), (.15, .86, .035), 'cedar', .008, tint=(1.45, 1.28, 1.05), grain=1); g.quad((-.045, .34, -.600), (.045, .34, -.600), (.045, .90, -.600), (-.045, .90, -.600), 'sign', uv=(.004, .754, .121, .996), tint=(1.15, 1, .8), rough=.9); out('mound', g)
g = G(207)     # a hearth on the ground: stones, half-burnt logs, ash
g.lathe([(.40, 0), (.30, .018), (.12, .035), (0, .04)], (0, .004, 0), 18, 'flat', tint=(.17, .16, .155), rough=1., wob=.02); [g.stone((math.cos(a) * .42, .055, math.sin(a) * .42), g.r.uniform(.085, .12), (.86, .84, .82)) for a in np.linspace(0, math.tau, 11)[:-1]]
for k in range(5): a = k * math.tau / 5 + .3; g.cyl((math.cos(a) * .36, .05, math.sin(a) * .36), (math.cos(a) * .03, .20, math.sin(a) * .03), .040, .030, 8, 'bark', tint=np.array((.5, .42, .38)) * g.r.uniform(.6, 1.1)); g.lathe([(.032, 0), (.026, .03), (0, .036)], (math.cos(a) * .03, .19, math.sin(a) * .03), 7, 'flat', tint=(1.1, .26, .04), rough=.9, flag=226)
out('hearth', g)
g = G(208)     # washing on a bamboo pole: the opposite of a ruin
for m in (-1, 1): [g.cyl((m * 1.25 + n * .22, -.05, n * .16), (m * 1.25 - n * .05, 1.78, -n * .03), .026, .022, 7, 'bamboo', tint=(1, .92, .66)) for n in (-1, 1)]; g.lathe([(.034, -.03), (.044, 0), (.034, .03)], (m * 1.25, 1.60, 0), 9, 'thatch', tint=(.8, .66, .4))
g.cyl((-1.52, 1.66, 0), (1.55, 1.67, 0), .024, .021, 8, 'bamboo', tint=(1.05, .98, .68), seg=2)
def cl(x0, x1, y0, col, ph):
    for sd in (1, -1): g.grid(lambda u, v: np.stack([x0 + (x1 - x0) * u, 1.69 - np.where(v < .06, 0, 1) * (v - .06) * (1.69 - y0) / .94, sd * .006 + np.where(v < .03, 0, .030) * sd * 0 + .035 * v * np.sin(u * 8 + ph) + .03], -1), 9, 9, 'linen', flip=sd > 0, tint=np.array(col), rough=1., flag=lambda u, v: v * 62)
cl(-1.05, -.42, .72, (.095, .135, .255), .3); cl(-.32, .22, .94, (.80, .74, .62), 1.7); cl(.30, .62, 1.16, (.60, .10, .075), 3.1); cl(.72, 1.02, 1.05, (.70, .60, .42), 4.4)
out('laundry', g)
g = G(209)     # a charcoal kiln: clay over a dome of wood, a mouth at the front, a chimney at the back
CLAY = np.array((.30, .185, .115)); g.grid(lambda u, v: np.stack([np.cos(u * math.tau) * 1.32 * np.sin((.06 + .94 * v) * math.pi / 2) ** .8 * (1 + .03 * np.sin(u * 23 + v * 9)), 1.22 * np.cos(v * math.pi / 2) ** .72 * (1 + .03 * np.sin(u * 17)), np.sin(u * math.tau) * 1.25 * np.sin((.06 + .94 * v) * math.pi / 2) ** .8 * (1 + .03 * np.sin(u * 19 + v * 11))], -1), 40, 14, 'plaster', flip=False, tint=lambda u, v: CLAY * (1 + .22 * np.sin(u * 47 + v * 13) * np.sin(v * 21 + u * 9))[..., None] * np.where((np.abs(u - .25) < .10) & (v > .42), .42, 1.)[..., None] * (1.0 - .25 * (v > .93))[..., None], rough=1.)
g.quad((-.27, .0, 1.262), (.27, .0, 1.262), (.22, .62, 1.18), (-.22, .62, 1.18), 'flat', tint=(.008, .006, .006), rough=1.); [g.stone((math.cos(a) * .37, .05 + math.sin(a) * .66, 1.24 - .09 * math.sin(a)), .12, (.75, .66, .60)) for a in np.linspace(0, math.pi, 9)]; g.lathe([(.12, 0), (.115, .5), (.13, .52), (.10, .52), (.085, .05)], (0, .72, -1.02), 12, 'plaster', tint=CLAY * .8); g.lathe([(.05, 0), (.045, .05), (0, .05)], (.0, .02, 1.42), 6, 'flat', tint=(1.2, .3, .05), flag=230)
[g.stone((g.r.normal(0, .35), .025, 1.55 + g.r.normal(0, .14)), g.r.uniform(.03, .055), (.10, .095, .10), 'flat', .8, 6, 4) for _ in range(22)]; g.firewood(-1.75, .55, 1.1, .7, .35); g.barrel(1.62, .75, .24, .50, straw=True); out('kiln', g)
def bloom(c, R, col, up=(0, 1, 0), open_=1.):      # a camellia: five cupped petals round a crown of stamens
    c = np.asarray(c, float); n = np.asarray(up, float); n /= np.linalg.norm(n); a_ = np.cross(n, (0, 0, 1.)); a_ = np.array((1., 0, 0)) if np.linalg.norm(a_) < .1 else a_ / np.linalg.norm(a_); b_ = np.cross(n, a_)
    for ring, (k0, rr, cup) in enumerate(((0., 1., .34), (.63, .78, .62))):
        for k in range(5):
            th = k0 + k * math.tau / 5
            def pet(u, v, th=th, rr=rr, cup=cup): w = (u - .5) * 1.18 * np.sin(np.pi * np.clip(v * .72 + .16, 0, 1)); r_ = R * rr * v * open_; an = th + w; return c + (np.cos(an) * r_)[..., None] * a_ + (np.sin(an) * r_)[..., None] * b_ + (R * (cup * v ** 1.6 + .10 * (u * 2 - 1) ** 2 * v - .07 * (v > .9)))[..., None] * n
            for f in (0, 1): g.grid(pet, 5, 5, 'flat', flip=bool(f), tint=lambda u, v: np.array(col) * (.74 + .36 * v)[..., None], rough=.55)
    for k in range(12): a = k * math.tau / 12; q = c + (math.cos(a) * a_ + math.sin(a) * b_) * R * .10; g.cyl(tuple(q), tuple(q + n * R * .40 + (math.cos(a) * a_ + math.sin(a) * b_) * R * .05), R * .018, R * .030, 4, 'flat', tint=(.75, .50, .10), rough=.6)
def cleaf(p, d, L, col=(.045, .085, .030)): p = np.asarray(p, float); d = np.asarray(d, float); d /= np.linalg.norm(d); s_ = np.cross((0, 1, 0), d); s_ /= np.linalg.norm(s_); [g.grid(lambda u, v: p + (v * L)[..., None] * d + ((u - .5) * L * .52 * np.sin(np.pi * np.clip(v, 0, 1)) ** .8)[..., None] * s_ + (L * (.12 * np.sin(v * 2.6) + .10 * np.abs(u * 2 - 1)))[..., None] * np.array((0, 1, 0)), 4, 6, 'flat', flip=bool(f), tint=np.array(col), rough=.32) for f in (0, 1)]
RED = (.62, .030, .035)
g = G(210); g.rock((0, .07, 0), (.46, .10, .36), 3, 7, (1.08, 1.06, 1.0), 'rock', cuts=7); bloom((.02, .165, .02), .095, (.26, .055, .035), (.1, 1, .15), .92); cleaf((-.03, .165, 0), (-1, 0, .3), .13, (.10, .085, .03)); g.box((-.17, .176, .10), (.055, .003, .19), 'linen', .001, tint=(1.2, 1.12, .92), ry=.5); out('camstone', g)      # a dead camellia somebody put down
g = G(211)     # shōgi, the folding bench outside a teahouse, under a red felt
g.box((0, .415, 0), (1.62, .045, .56), 'cedar', tint=(1.2, 1.05, .88), grain=0)
for m in (-1, 1): [g.beam((m * .62, 0, n * .22), (m * .62, .40, -n * .20), .05, .06, tint=(1, .86, .7)) for n in (-1, 1)]; g.box((m * .62, .10, 0), (.045, .05, .42), 'cedar', tint=(.95, .82, .68), grain=2)
for sd in (1, -1): g.grid(lambda u, v: np.stack([(u - .5) * 1.30, .444 + sd * .002 - np.clip(np.abs(v - .5) * 2 - .82, 0, 1) * .95 + .003 * np.sin(u * 21), np.clip((v - .5) * .72, -.296, .296) + np.sign(v - .5) * .004 * np.sin(u * 17)], -1), 14, 14, 'linen', flip=sd > 0, tint=(.52, .035, .035), rough=1.)
g.lathe([(.035, 0), (.05, .035), (.052, .07), (.044, .07), (.03, .02), (0, .02)], (.34, .448, .05), 14, 'flat', tint=(.30, .36, .30), rough=.3); g.box((.33, .452, .04), (.30, .012, .22), 'cedar', .004, tint=(.55, .30, .22)); g.lathe([(.040, 0), (.055, .03), (.050, .075), (.03, .095), (.010, .10), (.012, .115), (0, .12)], (.24, .456, .03), 14, 'flat', tint=(.10, .09, .085), rough=.4); out('bench', g)
g = G(212); a_ = (.15, .011, .20); [g.grid(lambda u, v: np.stack([(u - .5) * .21, .008 + .018 * np.abs(v - .52) + .006 * np.sin(u * 5) + f * .001, (v - .5) * .29], -1), 5, 8, 'linen', flip=f == 0, tint=(1.28, 1.20, 1.0), rough=1.) for f in (0, 1)]; [g.box((-.055 + .035 * k, .0225 + .004 * abs(k - 1.5), .0 + .01 * (k % 2)), (.007, .0012, .15 - .03 * (k % 2)), 'flat', .0004, tint=(.03, .025, .03)) for k in range(4)]; out('slip', g)
g = G(213)     # the offering box of the crossroads: slatted lid, two slots, a small beam scale
g.box((0, .30, 0), (.98, .46, .52), 'cedar', .014, tint=(.86, .68, .54), grain=0); [g.box((m * .44, .28, n * .22), (.08, .56, .08), 'cedar', tint=(.72, .56, .45)) for m in (-1, 1) for n in (-1, 1)]; [g.box((0, .555, -.20 + k * .066), (.94, .035, .022), 'cedar', .004, tint=(1.0, .82, .66), grain=0) for k in range(7)]; g.box((0, .528, 0), (.90, .01, .46), 'flat', .001, tint=(.015, .012, .012)); g.box((0, .30, .268), (.34, .26, .012), 'cedar', .004, tint=(1.35, 1.18, .95)); g.quad((-.13, .19, .2755), (.13, .19, .2755), (.13, .41, .2755), (-.13, .41, .2755), 'sign', uv=(.504, .254, .746, .496), rough=.8)
BR = dict(lay='flat', tint=(.17, .25, .19), rough=.45, metal=.75); g.cyl((0, .57, -.17), (0, 1.02, -.17), .014, .011, 8, **BR); g.beam((-.30, 1.03, -.17), (.30, .985, -.17), .016, .022, ch=.003, **BR); [(g.cyl((m * .29, 1.03 - (m + 1) * .022, -.17), (m * .29, .84 - (m + 1) * .022, -.17), .0035, n=4, **BR), g.lathe([(0, 0), (.07, .012), (.092, .034), (.084, .034), (.06, .018), (0, .012)], (m * .29, .82 - (m + 1) * .022, -.17), 14, **BR)) for m in (-1, 1)]; [g.stone((-.29 + g.r.normal(0, .02), .855, -.17 + g.r.normal(0, .02)), .026, (.8, .8, .8)) for _ in range(2)]; out('offer', g)
from jizo import jizo; g = G(214); jizo(g, bib=1, seed=4); out('jizo', g)      # a Jizō of our own, for places the bake does not have one
g = G(215)     # Hanzaki's writing table: receipts, ink, a jar with a seal
g.box((0, .285, 0), (1.0, .035, .44), 'cedar', .006, tint=(.42, .26, .20), rough=.35, grain=0); [g.box((m * .44, .14, 0), (.03, .27, .36), 'cedar', tint=(.40, .25, .19)) for m in (-1, 1)]; [g.box((x, .306 + .003 * k, z), (.17, .003, .25), 'linen', .001, ry=a, tint=(1.22, 1.14, .94)) for k, (x, z, a) in enumerate(((-.22, .02, .1), (-.18, .0, -.16), (-.25, -.02, .3)))]; g.box((.12, .312, -.05), (.10, .022, .15), 'flat', .004, tint=(.04, .04, .045), rough=.4); g.cyl((.21, .315, -.08), (.23, .318, .10), .006, .005, 6, 'bamboo'); g.lathe([(.05, 0), (.062, .03), (.056, .085), (.035, .10), (.045, .115), (0, .12)], (.37, .303, .02), 14, 'flat', tint=(.34, .12, .05), rough=.3); g.lathe([(.043, 0), (.043, .018), (0, .02)], (.37, .413, .02), 10, 'linen', tint=(1, .1, .07)); out('desk', g)
g = G(216); [g.lathe([(.017, 0), (.016, .005), (0, .008)], (m * .15, .002, -.34 + .68 * k), 7, 'flat', tint=(.012, .011, .013), rough=.6) for m in (-1, 1) for k in (0, 1)]; out('nails', g, False)
g = G(217)     # a mended bowl with camellias in it
g.lathe([(.075, 0), (.08, .018), (.145, .07), (.175, .135), (.166, .135), (.135, .08), (.07, .03), (0, .03)], (0, 0, 0), 20, 'flat', tint=(.33, .38, .33), rough=.3); g.beam((.10, .046, .10), (.125, .125, .118), .004, .006, 'flat', tint=(.55, .38, .10), rough=.3, metal=1, ch=.001); g.lathe([(.158, 0), (0, .002)], (0, .108, 0), 18, 'flat', tint=(.02, .03, .03), rough=.06)
for c, R_, u_ in (((-.05, .13, .03), .078, (-.3, 1, .4)), ((.07, .14, .0), .070, (.45, 1, .1)), ((.0, .15, -.07), .066, (0, 1, -.3))): bloom(c, R_, RED, u_)
[cleaf((math.cos(a) * .07, .13, math.sin(a) * .07), (math.cos(a), .15, math.sin(a)), .12) for a in (.6, 1.9, 3.0, 4.2, 5.3)]; out('cbowl', g)
g = G(218); bloom((0, .012, 0), .085, RED, (.12, 1, .2)); cleaf((.02, .02, .0), (1, .1, -.4), .11); out('camellia', g)
g = G(219)     # travel bundle: a straw mat, a pack that has never been rained on
g.box((0, .012, 0), (.95, .022, .70), 'reed', .004, tint=(1, .9, .62)); g.box((-.05, .13, -.03), (.42, .22, .30), 'linen', .07, tint=(.085, .10, .16)); [g.beam((-.05 - .21, .13 + s_ * .0, -.03), (-.05 + .21, .13, -.03), .235, .025, 'linen', tint=(.16, .15, .15), ch=.004) for s_ in (0,)]; g.lathe([(.05, 0), (.07, .04), (.02, .08), (0, .085)], (-.05, .235, -.03), 8, 'linen', tint=(.10, .115, .18))
for m in (-1, 1): g.grid(lambda u, v: np.stack([.27 + m * .062 + np.cos(u * math.tau) * .046 * v, .034 + .008 * np.sin(v * 3), .12 + np.sin(u * math.tau) * .125 * v], -1), 16, 4, 'thatch', tint=(1.05, .9, .56)); g.beam((.27 + m * .062 - .04, .045, .15), (.27 + m * .062, .052, .035), .011, .014, 'linen', tint=(.02, .02, .025), ch=.002); g.beam((.27 + m * .062 + .04, .045, .15), (.27 + m * .062, .052, .035), .011, .014, 'linen', tint=(.02, .02, .025), ch=.002)
out('cache', g)
def nets(f, lo, hi, h):      # naive surface nets: a smooth skin round a distance field
    lo, hi = np.array(lo, float), np.array(hi, float); n = np.ceil((hi - lo) / h).astype(int) + 1; ax = [lo[i] + h * np.arange(n[i]) for i in range(3)]; X = np.stack(np.meshgrid(*ax, indexing='ij'), -1); D = f(X); S = D < 0
    c = np.array([[i, j, k] for i in (0, 1) for j in (0, 1) for k in (0, 1)]); W = np.stack([D[i:n[0] - 1 + i, j:n[1] - 1 + j, k:n[2] - 1 + k] for i, j, k in c], -1); m = (W < 0).any(-1) & (W >= 0).any(-1); idx = -np.ones(m.shape, int); idx[m] = np.arange(m.sum()); w = W[m]; sm = np.zeros((len(w), 3)); ct = np.zeros(len(w))
    for a in range(8):
        for b in range(a + 1, 8):
            if np.abs(c[a] - c[b]).sum() != 1: continue
            q = (w[:, a] < 0) != (w[:, b] < 0); t = np.where(q, w[:, a] / np.where(q, w[:, a] - w[:, b], 1), 0); sm += q[:, None] * (c[a] + t[:, None] * (c[b] - c[a])); ct += q
    P = lo + h * (np.argwhere(m) + sm / ct[:, None]); F = []
    for a in range(3):
        u, v = (a + 1) % 3, (a + 2) % 3; s0 = np.take(S, range(0, n[a] - 1), a); s1 = np.take(S, range(1, n[a]), a); e = np.argwhere(s0 != s1); e = e[(e[:, u] > 0) & (e[:, v] > 0) & (e[:, u] < n[u] - 1) & (e[:, v] < n[v] - 1)]; ins = s0[tuple(e.T)]; du, dv = np.eye(3, dtype=int)[u], np.eye(3, dtype=int)[v]; g_ = lambda q: idx[tuple(q.T)]; A, B, C, E = g_(e - du - dv), g_(e - dv), g_(e), g_(e - du); f0 = np.r_[np.c_[A, B, C], np.c_[A, C, E]]; ii = np.r_[ins, ins]; F.append(np.where(ii[:, None], f0, f0[:, ::-1]))
    F = np.concatenate(F); e = 1e-3; N = np.stack([f(P + e * np.eye(3)[i]) - f(P - e * np.eye(3)[i]) for i in range(3)], -1); return P, N, F
def ell(X, c, r, R=None): q = X - np.array(c); q = q @ R if R is not None else q; r = np.array(r); k0 = np.linalg.norm(q / r, axis=-1); k1 = np.linalg.norm(q / r ** 2, axis=-1); return k0 * (k0 - 1) / np.maximum(k1, 1e-9)
def cap(X, a, b, ra, rb): a, b = np.array(a, float), np.array(b, float); t = np.clip(((X - a) @ (b - a)) / ((b - a) @ (b - a)), 0, 1); return np.linalg.norm(X - a - t[..., None] * (b - a), axis=-1) - (ra + (rb - ra) * t)
def smin(a, b, k): h_ = np.clip(.5 + .5 * (b - a) / k, 0, 1); return b * (1 - h_) + a * h_ - k * h_ * (1 - h_)
def rx_(a): return np.array([[1, 0, 0], [0, math.cos(a), -math.sin(a)], [0, math.sin(a), math.cos(a)]])
def catf(X):
    Y = np.stack([np.abs(X[..., 0]), X[..., 1], X[..., 2]], -1); d = ell(X, (0, .125, -.045), (.078, .125, .092)); d = smin(d, cap(X, (0, .13, -.02), (0, .255, .055), .080, .052), .05); d = smin(d, ell(Y, (.062, .072, -.025), (.042, .076, .085)), .022); d = smin(d, cap(Y, (.036, .165, .062), (.034, .022, .088), .026, .0175), .016); d = smin(d, ell(Y, (.034, .014, .102), (.021, .016, .030)), .010); d = smin(d, ell(Y, (.074, .015, .045), (.021, .017, .042)), .012)
    d = smin(d, ell(X, (0, .315, .078), (.056, .050, .052)), .022); d = smin(d, ell(X, (0, .296, .122), (.026, .019, .022)), .014); d = smin(d, ell(Y, (.030, .298, .100), (.024, .020, .024)), .012); ear = np.maximum(cap(Y, (.034, .345, .066), (.047, .392, .060), .021, .003), -(X[..., 2] - .052)); return smin(d, ear, .008)
def fur(P):
    x, y, z = P.T; b = np.array((.20, .115, .058)); st = np.sin(y * 95 + np.abs(x) * 26 + np.sin(z * 40) * .8); k = np.clip(st * 1.6 - .5, 0, 1) * np.clip((y - .05) * 14, 0, 1); hd = (y > .29) & (z < .10) & (np.abs(x) < .035); k = np.where(hd, np.clip(np.sin(x * 330 + 1.57) * 2 - .6, 0, 1), k); c = b * (1 + .16 * np.sin(x * 210 + y * 170) * np.sin(z * 190))[:, None]; c = c * (1 - .78 * k[:, None]); w = np.clip((z - .085) * 30, 0, 1) * np.clip((.300 - y) * 40, 0, 1) * np.clip((y - .10) * 20, 0, 1) + np.clip((.035 - y) * 60, 0, 1) * (z > .05); return c * (1 - np.clip(w, 0, 1))[:, None] + np.array((.62, .52, .40)) * np.clip(w, 0, 1)[:, None]
g = G(220); P, N, F = nets(catf, (-.13, -.004, -.16), (.13, .41, .17), .0115); P[:, 1] = np.maximum(P[:, 1], 0); g.add(P, N, P[:, :2] * 3, F, 'flat', tint=fur(P), rough=.95)
for m in (-1, 1): Q = nets(lambda X, m=m: ell(X, (m * .0235, .322, .1235), (.0105, .0088, .006)), (m * .0235 - .02, .30, .11), (m * .0235 + .02, .34, .14), .0042); g.add(Q[0], Q[1], Q[0][:, :2], Q[2], 'flat', tint=(.62, .66, .08), rough=.15); g.box((m * .0235, .322, .1302), (.0042, .0145, .003), 'flat', .0008, tint=(.01, .01, .01), rough=.1)
g.stone((0, .3045, .1435), .0062, (.42, .16, .14), 'flat', .7, 6, 4); out('cat', g)
g = G(221); tl = [np.array(q) for q in ((0, .02, 0), (.05, .016, -.045), (.115, .016, -.03), (.150, .017, .035), (.135, .020, .10), (.085, .028, .135))]; tf = lambda X: np.min([cap(X, tl[i], tl[i + 1], .0185 - .0012 * i, .0173 - .0012 * i) for i in range(5)], 0); P, N, F = nets(tf, (-.03, -.004, -.08), (.18, .06, .17), .011); P[:, 1] = np.maximum(P[:, 1], 0); an = np.arctan2(P[:, 2] - .04, P[:, 0] - .06); g.add(P, N, P[:, :2] * 3, F, 'flat', tint=np.array((.20, .115, .058)) * (1 - .8 * (np.sin(an * 11) > .3))[:, None], rough=.95); out('cattail', g, False)
def biwa(g):
    bw = lambda v: .205 * np.sin(np.clip(v, 0, 1) ** .62 * math.pi) ** .72 * (1 - .32 * v) + .022
    for sd in (0, 1): g.grid(lambda u, v, sd=sd: np.stack([(u * 2 - 1) * bw(v), .62 * v, (-.075 * np.sqrt(np.clip(1 - (u * 2 - 1) ** 2, 0, 1)) * np.sin(np.clip(v * 1.04, 0, 1) * math.pi) ** .6 if sd else .012 * (1 - (u * 2 - 1) ** 2))], -1), 14, 16, 'cedar' if not sd else 'flat', flip=bool(sd), tint=(1.5, 1.12, .72) if not sd else (.13, .045, .022), rough=.6 if not sd else .28)
    g.beam((0, .60, -.004), (0, .84, -.004), .040, .026, 'flat', tint=(.10, .035, .02), rough=.3); g.beam((0, .83, .0), (0, .87, -.15), .038, .022, 'flat', tint=(.10, .035, .02), rough=.3); [g.cyl((-.06, .855, -.05 - .025 * k), (.06, .855, -.05 - .025 * k), .006, .004, 6, 'flat', tint=(.55, .42, .25)) for k in range(4)]; [g.box((0, .56 + .06 * k, .016), (.045, .010, .016), 'flat', .002, tint=(.5, .4, .25)) for k in range(4)]; g.box((0, .115, .020), (.15, .022, .014), 'flat', .003, tint=(.12, .05, .03)); g.box((0, .20, .0145), (.30, .075, .003), 'flat', .0008, tint=(.035, .03, .03), rough=.5); [g.beam((x, .115, .029), (x * .55, .84, .020), .0022, .0022, 'flat', tint=(.75, .68, .5), ch=.0004) for x in (-.034, -.011, .011, .034)]; [g.lathe([(.013, 0), (.012, .003), (0, .003)], (0, 0, 0), 8, 'flat', tint=(.02, .02, .02)) for _ in ()];
g = G(222); biwa(g); out('biwa', g)     # in the player's lap: the origin is the foot of the body, the neck runs along +y
g = G(223); g.box((0, .10, 0), (.44, .20, .26), 'linen', .07, tint=(.16, .12, .085)); g.beam((-.22, .205, 0), (.22, .205, 0), .06, .02, 'linen', tint=(.07, .06, .055)); out('bundle', g)
g = G(224)     # a shallow winnowing basket with a cloth over whatever is in it
def bk(u, v): a = u * 2 * math.pi; r = .150 + .055 * v; w = 1 + .012 * np.sin(a * 40) * np.where((v * 7).astype(int) % 2, 1, -1); return np.stack([np.cos(a) * r * 1.25 * w, .13 * v, np.sin(a) * r * w], -1)
g.grid(bk, 96, 9, 'flat', flip=True, tint=(.42, .30, .15), rough=.85); g.grid(lambda u, v: bk(u, v) * np.array((.93, 1, .93)), 96, 9, 'flat', tint=(.30, .21, .10), rough=.9)
g.tube([(math.cos(a) * .205 * 1.25, .13, math.sin(a) * .205) for a in np.linspace(0, 2 * math.pi, 40)], .010, 6, 'flat', tint=(.36, .25, .12)) if hasattr(g, 'tube') else [g.beam((math.cos(a) * .256, .13, math.sin(a) * .205), (math.cos(a + .165) * .256, .13, math.sin(a + .165) * .205), .018, .018, 'flat', tint=(.36, .25, .12)) for a in np.arange(0, 6.283, .1571)]
def cl(u, v): a = u * 2 * math.pi; r = v; h = .135 + .060 * (1 - r ** 2.2) + .012 * np.sin(a * 5 + 1) * r + .010 * np.sin(a * 3) * r; return np.stack([np.cos(a) * r * .262, np.where(r > .93, h - .035, h), np.sin(a) * r * .212], -1)
g.grid(cl, 48, 14, 'linen', flip=True, tint=(.62, .58, .50)); out('basket', g)
g = G(230)     # the face of the shrine: a lattice door between posts, a bell on a plaited cord. Front is +z
WD = (.80, .66, .52); DK = (.44, .33, .25)
for x in (-3.3, -1.25, 1.25, 3.3): g.box((x, 1.28, .06), (.20, 2.56, .20), 'cedar', .018, tint=WD); g.stone((x, .03, .10), .20, (1, .5, 1))
g.box((0, 2.50, .07), (7.1, .22, .17), 'cedar', .018, tint=WD); g.box((0, 2.16, .05), (6.7, .11, .12), 'cedar', .012, tint=WD); g.box((0, .20, .06), (6.7, .16, .16), 'cedar', .014, tint=WD); g.box((0, .06, .24), (2.9, .13, .40), 'rock', .03, tint=(.8, .8, .8))
g.box((0, 1.20, .0), (2.36, 1.90, .02), 'flat', .002, tint=(.018, .015, .013), rough=.9)
for m in (-1, 1):     # two leaves of square lattice
    cx = m * .575; [g.box((cx + q * .545, 1.20, .055), (.06, 1.86, .055), 'cedar', .006, tint=DK) for q in (-1, 1)]; [g.box((cx, yy, .055), (1.13, .07 if yy != .62 else .09, .055), 'cedar', .006, tint=DK) for yy in (.31, .62, 2.09)]; g.box((cx, .465, .045), (1.05, .26, .02), 'cedar', .004, tint=DK)
    for k in range(9): g.box((cx - .436 + k * .109, 1.355, .048), (.024, 1.42, .024), 'cedar', .003, tint=DK)
    for k in range(12): g.box((cx, .72 + k * .115, .058), (1.05, .022, .020), 'cedar', .003, tint=DK)
    g.lathe([(0, 0), (.030, .004), (.034, .012), (.012, .018)], (m * .07, 1.12, .085), 12, 'flat', tint=(.20, .19, .16), rough=.4, metal=.8)
    bx = m * 2.275     # side bays: boards below, slats above
    g.box((bx, .68, -.005), (1.9, .86, .02), 'flat', .002, tint=(.05, .04, .032), rough=.9)
    for k in range(7): g.box((bx - .80 + k * .266, .68, .02), (.255, .82, .03), 'cedar', .005, tint=(.50, .41, .33))
    g.box((bx, 1.13, .05), (1.86, .10, .10), 'cedar', .01, tint=WD); g.box((bx, 1.65, -.01), (1.84, .96, .02), 'flat', .002, tint=(.03, .026, .022), rough=.9)
    for k in range(15): g.box((bx - .84 + k * .12, 1.65, .045), (.045, .94, .035), 'cedar', .004, tint=DK)
rp = [(x, 2.33 - .16 * (1 - (x / 1.3) ** 2) + 0, .20) for x in np.linspace(-1.3, 1.3, 27)]     # the straw rope over the door, thick in the middle
for a, b in zip(rp[:-1], rp[1:]): r = .028 + .030 * (1 - ((a[0] + b[0]) / 2.6) ** 2); g.cyl(a, b, r, r, 8, 'thatch', caps=False, tint=(1.25, 1.1, .75))
for k, x in enumerate((-.72, -.24, .24, .72)):
    y = 2.33 - .16 * (1 - (x / 1.3) ** 2) - .05
    for j, dx in enumerate((0, .045, .0, .045)): g.box((x + dx - .02, y - .065 - j * .085, .215 + .004 * j), (.075, .095, .003), 'flat', .0008, tint=(.86, .84, .78), rough=.9)
BR = dict(lay='flat', tint=(.42, .33, .15), rough=.38, metal=.8); g.lathe([(0, .0), (.05, .004), (.092, .05), (.10, .10), (.085, .155), (.03, .185), (0, .19)], (.0, 2.24, .62), 18, **BR); g.cyl((0, 2.43, .62), (0, 2.62, .62), .012, n=6, **BR); g.beam((0, 2.60, .0), (0, 2.60, .72), .09, .11, 'cedar', tint=WD)
for k in range(46):     # the cord: three strands of undyed and red cloth
    y0 = 2.22 - k * .030
    for j in range(3): a0, a1 = k * .42 + j * 2.094, (k + 1) * .42 + j * 2.094; sw = lambda q: .02 * math.sin(q * .05); g.cyl((math.cos(a0) * .020 + sw(k), y0, .62 + math.sin(a0) * .020), (math.cos(a1) * .020 + sw(k + 1), y0 - .032, .62 + math.sin(a1) * .020), .019, .019, 6, 'flat', caps=False, tint=((.50, .09, .07), (.72, .68, .58), (.72, .68, .58))[j], rough=.95)
g.lathe([(0, 0), (.055, .004), (.050, .10), (.032, .15), (0, .155)], (.02, .72, .62), 10, 'flat', tint=(.50, .09, .07), rough=.95); out('shrine', g, False)
g = G(231)     # tenbinbo: a springy pole over one shoulder, a bucket at each end. The origin is where it rests on the shoulder, the pole runs along z
zs = np.linspace(-.98, .98, 13); py = lambda z: -.075 * (abs(z) / .98) ** 2
for a, b in zip(zs[:-1], zs[1:]): g.beam((0, py(a), a), (0, py(b), b), .052, .026, 'flat', tint=(.40, .27, .13), rough=.5)
for m in (-1, 1):
    z = m * .93; y0 = -1.17; r = .165; H = .30
    for q in (-1, 1): g.cyl((0, py(z) - .01, z), (q * r * .92, y0 + H + .06, z), .007, n=5, lay='flat', tint=(.44, .36, .20), rough=.95)
    g.cyl((-r * .95, y0 + H + .06, z), (r * .95, y0 + H + .06, z), .013, n=6, lay='cedar', tint=(.9, .75, .55)); [g.box((q * r * .94, y0 + H - .01, z), (.022, .16, .05), 'cedar', .003, tint=(1.0, .85, .62), grain=1) for q in (-1, 1)]
    g.lathe([(0, .012), (r * .86, .0), (r, H), (r * .90, H + .002), (r * .84, H - .05), (0, H - .055)], (0, y0, z), 22, 'cedar', tint=(1.15, .98, .74)); [g.cyl((0, y0 + yy, z), (0, y0 + yy + .022, z), r * (.862 + .14 * yy / H) + .006, n=22, lay='flat', tint=(.34, .25, .12), rough=.8) for yy in (.045, .20)]
    g.cyl((0, y0 + H - .052, z), (0, y0 + H - .046, z), r * .85, n=22, lay='flat', tint=(.10, .12, .115), rough=.08)
out('yoke', g, False)
g = G(232)     # komedawara, a rice bale of plaited straw. Its axis runs along x through the origin
g.push(0, 0, 0, 0); L, R_ = .33, .185
sh = lambda t: R_ * (1 - .16 * abs(t) ** 6)
def bl(u, v): a = u * 2 * math.pi; t = v * 2 - 1; q = sh(t) * (1 + .018 * np.sin(a * 34) + .012 * np.sin(t * 60 + a * 3)); return np.stack([t * L, np.cos(a) * q, np.sin(a) * q], -1)
g.grid(bl, 60, 22, 'thatch', flip=True, tint=(1.75, 1.45, .92), uv=lambda u, v: (u * 3, v * 1.2)); 
for m in (-1, 1): g.grid(lambda u, v, m=m: np.stack([m * (L + .018 * np.cos(v * 1.57) + .02 * np.sin(v * 9) * v), np.cos(u * 6.2832 * m) * sh(1) * v, np.sin(u * 6.2832 * m) * sh(1) * v], -1), 40, 8, 'thatch', flip=True, tint=(1.55, 1.28, .80))
for x in (-.24, -.12, 0, .12, .24):
    for j in range(24): a0, a1 = j / 24 * 6.2832, (j + 1) / 24 * 6.2832; q = sh(x / L) + .012; g.cyl((x, math.cos(a0) * q, math.sin(a0) * q), (x, math.cos(a1) * q, math.sin(a1) * q), .0105, n=5, lay='flat', caps=False, tint=(.46, .36, .18), rough=.95)
out('bale', g, False)
g = G(233)     # half a billet of firewood, standing. The split face looks towards -z, the bark towards +z
g.grid(lambda u, v: np.stack([np.cos(u * math.pi) * .088, v * .30, np.sin(u * math.pi) * .088], -1), 12, 3, 'cedar', flip=True, tint=(.46, .32, .22))
g.quad((.088, 0, 0), (-.088, 0, 0), (-.088, .30, 0), (.088, .30, 0), 'cedar', tint=(1.7, 1.35, .90)); g.grid(lambda u, v: np.stack([np.cos(u * math.pi) * .088 * v, np.full_like(u, .30), np.sin(u * math.pi) * .088 * v], -1), 12, 2, 'flat', flip=False, tint=(.60, .44, .25), rough=.9); out('half', g, False)
g = G(240)     # what the fire left of the shrine room: a stone pit under a scorched lintel, the rope still on it
CH = np.array((.085, .066, .058))
for x, z, r_ in [(-.62 + .31 * i, -.46, .17) for i in range(5)] + [(-.62 + .31 * i, .46, .17) for i in range(5)] + [(m * .66, -.23 + .23 * i, .16) for m in (-1, 1) for i in range(3)]: g.stone((x + g.r.normal(0, .015), .075, z + g.r.normal(0, .015)), r_ * g.r.uniform(.92, 1.08), np.array((1.12, 1.08, 1.0)) * g.r.uniform(.85, 1.1), 'rock', .62, 11, 7)
g.quad((-.54, .035, .36), (.54, .035, .36), (.54, .035, -.36), (-.54, .035, -.36), 'flat', sub=.3, tint=(.012, .010, .010), rough=1.)
g.box((.10, .065, -.02), (.46, .07, .30), 'linen', .03, tint=(.34, .27, .15), ry=.18); [g.beam((.10 + .16 * k - .03, .104, -.17 + .02 * k), (.10 + .16 * k + .03, .104, .15 + .02 * k), .022, .010, 'linen', tint=(.62, .54, .36), ch=.002) for k in (-1, 1)]      # oiled cloth, tied twice
g.beam((-.60, .15, .30), (-.02, .23, .42), .34, .045, 'cedar', tint=CH * 1.5, ch=.006)     # the lid, pushed aside
for m, h in ((-1, 1.52), (1, 1.46)):
    g.cyl((m * .82, 0, -.52), (m * .80, h, -.52), .068, .056, 9, 'cedar', tint=CH * (1.2 if m < 0 else 1.0), seg=3); g.stone((m * .82, .03, -.52), .15, (1.0, .98, .92), 'rock', .5, 9, 5)
g.beam((-1.02, 1.42, -.52), (1.02, 1.37, -.52), .13, .10, 'cedar', tint=CH * 1.25, ch=.014); g.beam((-1.10, 1.555, -.52), (.55, 1.515, -.52), .19, .075, 'cedar', tint=CH, ch=.014)
rp = [np.array((-.76 + 1.52 * t, 1.33 - .19 * math.sin(math.pi * t), -.43)) for t in np.linspace(0, 1, 15)]
for i, (a, b) in enumerate(zip(rp[:-1], rp[1:])): r_ = .020 + .026 * math.sin(math.pi * (i + .5) / 14); g.cyl(tuple(a), tuple(b), r_, r_, 8, 'thatch', caps=False, tint=np.array((1.35, 1.12, .70)) * (.55 if i > 10 else 1.) * (1 + .12 * (i % 2)))
for i in (3, 7, 11):      # paper that did not burn, and one that nearly did
    x, y, z = rp[i]; c = (1.35, 1.32, 1.22) if i != 11 else (.62, .50, .36); L = 3 if i != 11 else 2
    for k in range(L): g.box((x + (.030 if k % 2 else -.030), y - .075 - k * .088, z + .03 + .004 * k), (.082, .098, .004), 'linen', .001, tint=np.array(c) * (1 - .05 * k), rough=.95)
[g.stone((g.r.normal(0, .8), .02, g.r.uniform(.5, .85)), g.r.uniform(.03, .07), np.array((.11, .10, .10)) * g.r.uniform(.7, 1.3), 'flat', .8, 6, 4) for _ in range(22)]
g.lathe([(.05, 0), (.062, .02), (.06, .055), (.05, .055), (.045, .02), (0, .018)], (-.30, .19, .40), 14, 'flat', tint=(.55, .56, .52), rough=.35); out('altar', g)
g = G(251); r = g.r; wd = np.array((.85, .72, .60))     # an ox cart standing on its trestle, empty but for a heap of sacking
[g.box((0, .66, -.42 + k * .17), (1.9, .035, .155), 'boards', .005, tint=wd * r.uniform(.8, 1.1), grain=0) for k in range(6)]
for m in (-1, 1):
    g.beam((-1.1, .61, m * .46), (2.1, .52, m * .40), .080, .080, 'cedar', tint=wd); g.box((0, .78, m * .52), (1.9, .20, .035), 'boards', tint=wd * .9, grain=0); g.beam((1.90, 0, m * .38), (1.90, .55, m * .38), .05, .05, 'cedar', tint=wd)
    for q in (-.85, 0, .85): g.beam((q, .60, m * .545), (q, .92, m * .545), .05, .035, 'cedar', tint=wd * .75)
g.beam((2.02, .56, -.50), (2.02, .56, .50), .07, .06, 'cedar', tint=wd * .8); g.box((-.95, .76, 0), (.035, .17, 1.0), 'boards', tint=wd * .8, grain=2)
for m in (-.66, .66):
    R_, n = .52, 20
    for k in range(n): a0, a1 = k / n * math.tau, (k + 1.06) / n * math.tau; g.beam((R_ * math.cos(a0), R_ + R_ * math.sin(a0) * .985, m), (R_ * math.cos(a1), R_ + R_ * math.sin(a1) * .985, m), .08, .070, 'cedar', tint=wd * .72)
    for k in range(9): a0 = k / 9 * math.tau + .2; g.beam((.06 * math.cos(a0), R_ + .06 * math.sin(a0), m), ((R_ - .02) * math.cos(a0), R_ + (R_ - .02) * math.sin(a0), m), .040, .038, 'cedar', tint=wd * .85)
    g.cyl((0, R_, m - .10), (0, R_, m + .10), .095, n=10, lay='cedar', tint=wd * .6)
g.cyl((0, .52, -.6), (0, .52, .6), .04, n=8, lay='cedar', tint=wd * .6)
sk = lambda u, v: np.stack([-.45 + (u - .5) * .92, .69 + .20 * np.sin(u * math.pi) ** .6 * np.sin(v * math.pi) ** .6 * (1 + .18 * np.sin(u * 11) * np.cos(v * 9)), (.5 - v) * .80], -1)
g.grid(sk, 18, 14, 'linen', tint=(.40, .33, .22), uv=lambda u, v: (u * 1.6, v * 1.4)); out('cart', g)
pk.write(f'{O}/props.kgp'); print('\n', os.path.getsize(f'{O}/props.kgp') // 1024, 'KB')

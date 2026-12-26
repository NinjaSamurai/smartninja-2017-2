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
# chest: iron-bound; lid is a separate mesh hinged at the back edge
g = G(3); w, h, d = .92, .46, .58
for k in range(3): [g.box((0, .06 + h * (k + .5) / 3, m * (d / 2 - .02)), (w, h / 3 - .006, .045), 'cedar', tint=(1.05, .85, .7), grain=0) for m in (-1, 1)]; [g.box((m * (w / 2 - .02), .06 + h * (k + .5) / 3, 0), (.045, h / 3 - .006, d - .06), 'cedar', tint=(1, .8, .66), grain=2) for m in (-1, 1)]
g.box((0, .08, 0), (w - .06, .04, d - .06), 'cedar', tint=(.4, .3, .25)); g.box((0, .30, 0), (w - .1, .02, d - .1), 'linen', tint=(.30, .03, .04))
for x in (-.36, 0, .36): [g.box((x, .06 + h / 2, m * (d / 2 + .008)), (.07, h + .01, .014), ch=.003, **IR) for m in (-1, 1)]
for m in (-1, 1): [g.box((m * (w / 2 + .006), .06 + h / 2, z), (.014, h, .06), ch=.003, **IR) for z in (-.2, .2)]; [g.box((m * .42, .03, z), (.09, .06, .09), 'cedar') for z in (-.22, .22)]
g.box((0, .44, d / 2 + .02), (.15, .15, .02), 'flat', .01, tint=(.55, .34, .09), rough=.35, metal=1); out('chest', g)
g = G(4)
for i in range(7): a0, a1 = math.pi * i / 7, math.pi * (i + 1) / 7; f = lambda a: np.array([0, math.sin(a) * .17, d / 2 - math.cos(a) * -d / 2 - 0]) ; p = lambda a: (math.sin(a) * .17, d / 2 + math.cos(a) * d / 2); (y0, z0), (y1, z1) = p(a0), p(a1); a = math.atan2(y1 - y0, z1 - z0); L = math.hypot(y1 - y0, z1 - z0); R = np.array([[1, 0, 0], [0, math.cos(a), math.sin(a)], [0, -math.sin(a), math.cos(a)]]); c = (0, (y0 + y1) / 2, (z0 + z1) / 2); g.box(c, (w + .01, .035, L + .01), 'cedar', .006, R=R, tint=(1.1, .88, .72), grain=0); [g.box((x, c[1] * 1.06, c[2]), (.075, .045, L + .025), ch=.004, R=R, **IR) for x in (-.36, 0, .36)]
for m in (-1, 1): t = np.linspace(0, math.pi, 9); P = np.array([[m * (w / 2 - .01), 0, d / 2]] + [[m * (w / 2 - .01), math.sin(a) * .16, d / 2 + math.cos(a) * d / 2] for a in t]); I = [(0, i + 1, i + 2) for i in range(8)]; g.add(P, np.tile([m, 0, 0], (10, 1)), np.c_[P[:, 2] * .4 + .3, P[:, 1] * .4], I if m < 0 else [x[::-1] for x in I], 'cedar', tint=(.8, .6, .5))
g.box((0, .02, d + .02), (.10, .12, .025), 'flat', .01, tint=(.55, .34, .09), rough=.35, metal=1); out('chestlid', g, False)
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
pk.write(f'{O}/props.kgp'); print('\n', os.path.getsize(f'{O}/props.kgp') // 1024, 'KB')

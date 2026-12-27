"""All human characters. usage: cast.py <outDir> name...   (one process per name is fastest; castpack.py merges)
slots: 0 skin 1 legs 2 jacket 3 collar 4 belt 5 wraps 6 tabi 7 hair 8 accent 9 straw 10 dark cord/leather 11 plate 12 lacing 13 trim 14 hat 15 coat"""
import sys, os, time, json, cv2; from kit2 import *; import faces
def H(h): h = h.lstrip('#'); return tuple(((int(h[i:i + 2], 16) / 255 + .055) / 1.055) ** 2.4 if int(h[i:i + 2], 16) > 10 else int(h[i:i + 2], 16) / 255 / 12.92 for i in (0, 2, 4))
BASE = ['c99a78', '2b2f3a', '333b4c', '5a5e68', '3a3230', '6a665e', '24242a', '1d1713', '7a1c18', 'a8925e', '2c241e', '1c1c20', '6a1a18', 'a8803c', '7a7466', '4a4238']
def pal(**k): p = list(BASE); [p.__setitem__(int(a[1:]), v) for a, v in k.items()]; return p
def feet(c, sole=True, wr=True): wr and c.wraps(5); c.tabi(6, 9 if sole else None, straps=10 if sole else None)
def strands(c, slot):      # Ren's loose fringe: two uneven curtains, open in the middle
    r = np.random.RandomState(12); R = []
    for a, l, w, g in ((-.52, .078, .0060, -.012), (-.40, .062, .0052, -.008), (-.27, .050, .0046, -.010), (.20, .056, .0046, .010), (.31, .072, .0056, .010), (.46, .088, .0062, .014), (.60, .094, .0060, .012), (-.70, .096, .0056, -.012)):
        p = c.onscalp(a * .8, .915 + r.uniform(-.02, .02), .004); q = c.onscalp(a, .850, .0125); o = V3(math.sin(a), 0, math.cos(a)); R.append((p, [(q - p) * .5 + o * .004 + V3(0, .004, 0), q - p + o * .003, q - p + o * .005 + V3(g * .6, -l * .5, 0), q - p + o * -.003 + V3(g * 1.5, -l, 0)], w))
    c.clumps(slot, R, 'fringe', split=3)
def strands_(c, slot, L=((-.60, -.003, .085, .006), (-.42, .003, .065, .0045), (.34, .003, .075, .0055), (.62, .004, .095, .006), (-.78, -.002, .10, .005), (.05, .003, .045, .0035))): c.clumps(slot, [(c.onscalp(a, .86, .002), [(math.sin(a) * .012 + b, .004, .014), (math.sin(a) * .026 + b * 2, -.03, .026), (math.sin(a) * .032 + b * 3, -l, .020)], w) for a, b, l, w in L])
S = dict(frames=16)
def ren(c):
    c.skin(); c.brows(7); c.pants(1); c.jacket(2, collar=3, sleeve=.74, loose=.05); c.belt(4, knot='left'); c.wraps(5, .66, .97, 'arm', turns=6, off=.011); feet(c); c.pouch(10, -1.0); c.plates(11, .70, .95, 'arm', .017, 4); c.hair(7); c.ponytail(7, 8); c.locks(7); strands(c, 7); c.scarf(12)
def yuki(c, mask=False):
    c.skin(); c.brows(7, .0048, .12, .612); c.pants(1, .055, .62, thigh=.022); c.jacket(2, collar=3, sleeve=.56, loose=.035, open_=.045, hem=.20, vdepth=.16); c.belt(4, h=.095, knot='back'); c.wraps(5, .60, .97, 'arm', turns=7, off=.009); c.wraps(5, .54); c.tabi(6, 9, straps=10); c.pouch(10, 1.1, size=.038)
    if mask: c.hood(14, open_=(.36, .68)); c.fox(15, 8); c.scarf(12, 9)
    else: c.hair(7); c.ponytail(7, 8, .84, .42, .028, n=11, up=.055); c.locks(7); c.bangs(7, 3, .07, 9, .0075, .6)
def yuki_mask(c): yuki(c, True)
def sota(c):
    c.skin(); c.brows(7, .0062, .2); c.pants(1, .06); c.jacket(2, collar=3, sleeve=.80, loose=.045); c.belt(4, knot='back'); c.wraps(5, .70, .97, 'arm', turns=5, off=.010); feet(c); c.hair(7, .010); c.shorthair(7, 54, .060, .012, 9); c.bangs(7, 5, .06, 11, .008, .8); c.band(8, .74, .032)
def gonbei(c):
    c.skin(forearm=True); c.brows(7, .0078, -.1, thick=1.3); c.pants(1, .05, .60); c.jacket(2, collar=3, sleeve=.62, loose=.045, hem=.24); c.belt(4, h=.06, knot='front'); c.wraps(5, .50); c.tabi(6, 9, straps=10); c.hair(7, .009, front=.92, temple=.76); c.topknot(7, 8); c.beard(7, .115, 34, .0072); c.band(5, .70, .040, off=.012); c.pouch(10, .9)
def man(c):
    c.skin(forearm=True); c.brows(7); c.pants(1, .05, .72, thigh=.024); c.jacket(2, collar=3, sleeve=.70, loose=.05, hem=.26, cuffpin=False, wide=.03); c.belt(4, h=.055, knot='front'); feet(c); c.hair(7, .009, shave=True); c.topknot(7, 8); c.locks(7, n=24, h=1) if False else None
def merchant(c):
    c.skin(); c.brows(7); c.jacket(2, collar=3, sleeve=.88, loose=.045, cuffpin=False, wide=.05, hem=.032, skirt=.004); c.robe(2, .92); c.belt(4, h=.07, th=.014, knot='back'); c.tabi(6, 9, straps=8); c.hair(7, .009, shave=True); c.topknot(7, 8); c.apron(15, length=.52, w=.23); c.pouch(13, .85, size=.05)
def woman(c):
    c.skin(); c.brows(7, .0042, .08, .615); c.jacket(2, collar=3, sleeve=.84, loose=.055, cuffpin=False, wide=.075, hem=.032, skirt=.004, open_=.045, vdepth=.15); c.robe(2, .97, .02); c.belt(4, h=.064, th=.014, mat='silk', knot='front'); c.tabi(6, 9, straps=8); c.hair(7, .012, front=.86, tie=(math.pi, .33), groove=.0030); c.sagegami(7, 13); c.locks(7, off=.0155, tie_h=.33, n=70, w=.0078); c.crownlocks(7); c.clumps(7, [(c.onscalp(q * 1.05, .74, .006), [(q * .010, -.014, .012), (q * .013, -.045, .010), (q * .013, -.062, .010)], .0078) for q in (-1, 1)], 'side')
def low_hair(c, gap=1.05, l=.062): c.hair(7, .012, front=.86, tie=(math.pi, .33), groove=.0030); c.sagegami(7, 13); c.locks(7, off=.0155, tie_h=.33, n=70, w=.0078); c.crownlocks(7); c.clumps(7, [(c.onscalp(q * gap, .74, .006), [(q * .010, -.014, .012), (q * .013, -.045 * l / .062, .010), (q * .013, -l, .010)], .0078) for q in (-1, 1)], 'side')
def haru(c):      # a refugee: sleeves cut short for work, the skirt kilted up, cloth round the shins, a season of road in the hair
    c.skin(forearm=True, shins=True); c.brows(7, .0045, -.02, .615); c.jacket(2, collar=3, sleeve=.66, loose=.05, cuffpin=False, wide=.045, hem=.032, skirt=.004, open_=.045, vdepth=.15, tint=dirt(.35, .3, 2)); c.robe(2, .80, .024); c.belt(4, h=.054, th=.014, mat='linen', knot='front'); c.wraps(5, .54, .95, tint=dirt(.5, 0, 3)); c.tabi(0, 9, straps=10); low_hair(c, 1.0, .105); c.bangs(7, 6, .045, 5, .006, .6)
def mother(c):      # on the road with a covered basket: a cloth over the hair, a dark padded kosode
    c.skin(); c.brows(7, .0046, -.06, .615); c.jacket(2, collar=3, sleeve=.80, loose=.055, cuffpin=False, wide=.06, hem=.032, skirt=.004, open_=.045, vdepth=.14); c.robe(2, .90, .022); c.belt(4, h=.058, th=.014, mat='linen', knot='front'); c.wraps(5, .56, .95); c.tabi(6, 9, straps=10); c.hair(7, .012); c.hood(14, .020, (.05, .80), 1.10, drape=.010, face=False)
def innkeep(c):      # rounder and older than the others, sleeves tied back, an apron, a cloth round the head
    c.skin(forearm=True); c.brows(7, .0046, .0, .615); c.jacket(2, collar=3, sleeve=.70, loose=.055, cuffpin=False, wide=.055, hem=.032, skirt=.004, open_=.045, vdepth=.14); c.robe(2, .96, .02); c.belt(4, h=.060, th=.014, mat='linen', knot='front'); c.apron(15, length=.44, w=.22); c.tabi(6, 9, straps=8); low_hair(c); c.band(8, .72, .052, off=.016)
def miko(c):      # white kosode, red hakama, the hair down the back
    c.skin(); c.brows(7, .0044, .06, .615); c.hakama(1, .085, .955); c.jacket(2, collar=3, sleeve=.88, loose=.055, cuffpin=False, wide=.075, hem=.030, skirt=.002, open_=.045, vdepth=.14); c.belt(4, h=.05, th=.012, knot='front'); c.intohakama(); c.tabi(6, 9, straps=8); low_hair(c)
def youth(c):      # sixteen, in somebody else's armour
    c.skin(); c.brows(7, .0050, .0); c.pants(1, .062); c.jacket(2, collar=3, sleeve=.88, loose=.060); c.belt(4, h=.05); c.cuirass(11, None, lames=5, off=.024); c.kusazuri(11, 12, 5, .20, 3, .08); c.wraps(5, .52, .95, off=.009); c.wraps(5, .74, .97, 'arm', turns=4, off=.010); c.tabi(6, 9, straps=10); c.hair(7, .010); c.shorthair(7, 40, .050, .011, 6, .8); c.bangs(7, 5, .055, 9, .0075, .8); c.jingasa(11, 13)
def hoshi(c):      # a biwa priest: shaved, blind, a black robe gone brown at the folds
    c.skin(); c.brows(7, .0050, -.10); c.jacket(2, collar=3, sleeve=.94, loose=.065, cuffpin=False, wide=.13, hem=.05); c.robe(2, .92, .03); c.belt(4, h=.05, mat='cord', knot='front'); c.tabi(0, 9, straps=8); beads(c)
def clerk(c):
    c.skin(); c.brows(7, .0056, .06); c.hakama(1, .075, .93); c.jacket(2, collar=3, sleeve=.88, loose=.050, cuffpin=False, wide=.075, hem=.030, skirt=.002); c.belt(4, h=.045, knot='front'); c.intohakama(); c.tabi(6, 9, straps=8); c.hair(7, .009, shave=True); c.topknot(7, 8); c.stache(7, .0026, 9, .008, .018)
def oldwoman(c):
    c.skin(); c.brows(7, .0045, -.05); c.jacket(2, collar=3, sleeve=.80, loose=.05, cuffpin=False, wide=.07, hem=.08); c.robe(2, .92, .01); c.belt(4, h=.11, mat='linen', knot='front'); c.tabi(6, 9, straps=10); c.hair(7, .012); c.hood(14, .022, (.05, .80), 1.18, drape=.012, face=False); c.apron(15, length=.50, w=.22)
def child(c):
    c.skin(forearm=True, shins=True); c.brows(7, .0045, .05); c.jacket(2, collar=3, sleeve=.62, loose=.05, cuffpin=False, wide=.05, hem=.08); c.robe(2, .55, .03); c.belt(4, h=.06, knot='back'); c.tabi(0, 9, straps=8); c.hair(7, .012); c.shorthair(7, 40, .045, .011, 4, .7); c.bangs(7, 4, .055, 11, .008, .85)
def smith(c):
    c.skin(arms=True, torso=True); c.brows(7, .0075, .15, thick=1.2); c.pants(1, .06, .80); c.belt(4, h=.09, knot='back'); feet(c, True, False); c.apron(15, length=.46, w=.24, bib=True); c.wraps(5, .74, .96, 'arm', turns=5, off=.008); c.hair(7, .009, front=.86); c.topknot(7, 8); c.band(3, .76, .036); c.beard(7, .035, 30, .0062)
def priest(c):
    c.skin(); c.brows(7, .006, 0); c.hakama(1, .10, .96); c.jacket(2, collar=3, sleeve=.90, loose=.055, cuffpin=False, wide=.085, hem=.030, skirt=.002, mat='linen'); c.belt(4, h=.05, knot='front'); c.intohakama(); c.tabi(6, 9, straps=3); c.hair(7, .008); c.eboshi(14); c.beard(7, .06, 14, .006, False)
def kasaman(c):
    c.skin(); c.brows(7); c.hakama(1, .09, .92); c.jacket(2, collar=3, sleeve=.80, loose=.06, cuffpin=False, wide=.10, hem=.10); c.belt(4, h=.07, knot='left'); c.intohakama(); feet(c, True, True); c.hair(7, .010); c.ponytail(7, 8, .70, .16, .022, n=7); c.kasa(14, .27, .13, -.10, 10); c.beard(7, .030, 22, .0055)
def pilgrim(c):
    c.skin(); c.brows(7); c.jacket(2, collar=3, sleeve=.90, loose=.065, cuffpin=False, wide=.13, hem=.08); c.robe(2, .88, .03); c.belt(4, h=.05, mat='cord', knot='front'); feet(c, True, True); c.kasa(14, .29, .15, -.08, 10); c.beard(7, .05, 24, .006); beads(c)
def beads(c):
    ob = c.outer_bvh(); vf = []
    for i in range(30):
        a = (i + .5) / 30 * TAU; x = math.sin(a) * .115; y = c.yN - .10 + math.cos(a) * .125 - .03; fr = y < c.yN + .01; p = ob.ray_cast(Vector((x, min(y, c.yN - .02), .5)), Vector((0, 0, -1)), 1); 
        if p[0] is None or not fr: continue
        vf.append(lathe([(0, -.009), (.0075, -.005), (.0095, 0), (.0075, .005), (0, .009)], 7, np.array(p[0]) + V3(0, 0, .010)))
    V, F = merge(*vf); c.add(V, F, 'wood', 8, W=c.bodyW(V), name='beads')
def magistrate(c):
    c.skin(); c.brows(7, .0068, .15); c.hakama(1, .11, .97); c.jacket(2, collar=3, sleeve=.88, loose=.050, cuffpin=False, wide=.085, hem=.030, skirt=.002, mat='silk'); c.belt(4, h=.07, knot='front', mat='silk'); c.intohakama(); c.coat(1, .06, .06, .08, .028, 'silk', sim=False); c.wings(1); c.tabi(6, 9, straps=8); c.hair(7, .009, shave=True); c.topknot(7, 8); c.beard(7, .02, 0, .005, False); c.stache(7, .0036, 12, .012, .026)
def ashigaru(c):
    c.skin(); c.brows(7); c.pants(1, .055); c.jacket(2, collar=3, sleeve=.64, loose=.045); c.belt(4, h=.05); c.cuirass(11, None, lames=5, off=.012); c.kusazuri(11, 12, 5, .20, 3, .07); c.wraps(5, .52, .95, off=.007); c.plates(11, .54, .93, 'leg', .016, 4); c.wraps(5, .60, .97, 'arm', turns=5, off=.009); c.plates(11, .64, .95, 'arm', .015, 4); c.tabi(6, 9, straps=10); c.hair(7, .009); c.jingasa(11, 13); c.band(3, .70, .03, tails=False, off=.010)
def bandit(c):
    c.skin(arms=False, forearm=True, torso=False); c.brows(7, .0085, .3, thick=1.3); c.pants(1, .06, .70); c.jacket(2, collar=3, sleeve=.42, loose=.05, cuffpin=False, open_=.085, vdepth=.27, hem=.20, tint=dirt(.55, .5, 1.3)); c.belt(4, h=.09, knot='front'); c.fur(15, n=120, L=.065, arms=.12); c.wraps(5, .58, .94, 'arm', turns=6, off=.009, tint=dirt(.7, 0, 3)); feet(c); c.hair(7, .013); c.shorthair(7, 50, .075, .013, 12, 1.5); c.bangs(7, 8, .065, 8, .009, .8); c.band(8, .72, .036); c.beard(7, .030, 34, .0062); c.rope(10, c.yW - .035, .008)
def tozo(c):
    c.skin(arms=True, torso=True); c.brows(7, .010, .35, thick=1.5); c.pants(1, .08, .70, thigh=.035); c.jacket(2, collar=3, sleeve=.18, loose=.06, cuffpin=False, open_=.115, vdepth=.30, hem=.20); c.belt(4, h=.13, th=.018, knot='front'); c.fur(15, n=120, L=.115, w=.024, arms=.34); c.wraps(5, .54, .95, 'arm', turns=6, off=.010); c.plates(11, .58, .93, 'arm', .018, 4); feet(c); c.plates(11, .55, .92, 'leg', .017, 4); c.hair(7, .016); c.shorthair(7, 40, .105, .017, 3, 1.8); c.ponytail(7, 8, .82, .20, .030, n=9); c.beard(7, .125, 30, .0095); c.band(8, .74, .04); c.rope(9, c.yW + .02, .014, 'straw', 2); beads(c)
def crow(c, menpo=False):
    c.skin(head=True); c.brows(7); c.pants(1, .05, .64); c.jacket(2, collar=3, sleeve=.72, loose=.036, hem=.18); c.belt(4, h=.08, knot='back'); c.cuirass(11, 12, c.yW + .03, c.yC + .13, .011, 4, .004, bulge=.008); c.wraps(5, .62, .97, 'arm', turns=6, off=.010); c.plates(11, .68, .95, 'arm', .017, 3); feet(c, True, True); c.plates(11, .56, .90, 'leg', .015, 3); c.pouch(10, -1.0); c.hood(14, open_=(.40, .655))
    if menpo: c.menpo(8, .40, .024); c.sode(11, 12, .14, .13, 3, .038)
def crow2(c): crow(c, True)
def samurai(c):
    c.skin(cap=.80); c.brows(7); c.pants(1, .065); c.jacket(2, collar=3, sleeve=.63, loose=.05); c.belt(4, h=.05); c.cuirass(11, 12, lames=7, off=.015); c.kusazuri(11, 12, 7, .27, 4, .10); c.wraps(5, .60, .97, 'arm', turns=5, off=.009); c.plates(11, .60, .95, 'arm', .018, 4); c.sode(11, 12); c.wraps(5, .5, .95); c.plates(11, .50, .93, 'leg', .017, 5); c.tabi(6, 9, straps=10); c.kabuto(11, 13, 12, 13, 'kuwagata'); c.menpo(11, .40, .012, stache=5)
def monk(c):
    c.skin(); c.brows(7, .0075, .25); c.pants(1, .07, .66); c.jacket(2, collar=3, sleeve=.86, loose=.065, cuffpin=False, wide=.14, hem=.06); c.cuirass(11, 12, lames=6, off=.014); c.robe(2, .52, .06); c.kusazuri(11, 12, 5, .20, 3, .09); c.belt(4, h=.06, knot='front'); feet(c); c.plates(11, .55, .92, 'leg', .015, 4); c.hood(14, .030, (.33, .74), 1.10, drape=.062, wrinkle=.007, crown=.012, budget=1700); beads(c)
def hanzaki(c):
    c.skin(cap=.80); c.brows(7); c.pants(1, .08); c.jacket(2, collar=3, sleeve=.58, loose=.06); c.wraps(2, .50, .97, 'arm', turns=5, off=.010); c.belt(4, h=.08, knot='front'); c.cuirass(11, 12, lames=8, off=.022, ridge=.009, bulge=.030); c.kusazuri(11, 12, 7, .33, 5, .13); c.plates(11, .52, .95, 'arm', .022, 4); c.sode(11, 12, .22, .27, 6, .055); c.plates(11, .46, .94, 'leg', .022, 5); c.tabi(6, 9, straps=10); c.kabuto(11, 13, 12, 13, 'horns', 5, .138); c.menpo(8, .41, .014, stache=5); c.fur(15, c.yC + .06, n=170, L=.10, w=.022, arms=.10); c.throat(2)
def gensai(c):
    c.skin(); c.brows(7, .008, .35, thick=1.2); c.hakama(1, .10, .93); c.jacket(2, collar=3, sleeve=.66, loose=.055, mat='silk'); c.wraps(2, .58, .97, 'arm', turns=5, off=.009); c.belt(4, h=.07, knot='front', mat='silk'); c.intohakama(); c.cuirass(11, 12, lames=7, off=.015); c.kusazuri(11, 12, 7, .24, 4, .11); c.sode(11, 12, .17, .20, 5); c.plates(11, .62, .95, 'arm', .017, 4); feet(c, True, True); c.coat(15, .04, .66, .115, .044, 'silk', trim=13, sim=False); c.hair(7, .012, front=.87); c.ponytail(7, 8, .86, .30, .028, n=11); c.locks(7); c.beard(7, .055, 16, .006, False); c.stache(7, .0040, 15, .040, .030)
CAST = {  # mesh: (builder, body, palette)
 'ren': (ren, dict(height=1.74, gender=1, muscle=.62, weight=.42), pal(_1='262b3a', _2='2f3a52', _3='565c6a', _4='4a2420', _5='6e6a62', _6='1d1d22', _8='8c1f1a', _11='22242a')),
 'yuki': (yuki, dict(height=1.63, gender=0, muscle=.55, weight=.38), pal(_0='cfa284', _1='2c2030', _2='4a2a44', _3='b8a8ac', _4='9c2430', _5='5c5058', _6='1f1a22', _8='a82430')),
 'yuki_mask': (yuki_mask, dict(height=1.63, gender=0, muscle=.55, weight=.38), pal(_0='cfa284', _1='241c28', _2='3a2238', _3='6a5a64', _4='8a8a94', _5='4a4048', _6='1a161c', _8='a82430', _14='2a1a2a', _15='e8e0d2')),
 'sota': (sota, dict(height=1.70, gender=1, muscle=.50, weight=.38, age=.42), pal(_1='2c3448', _2='46587c', _3='d8d2c4', _4='2a2a34', _5='8a867c', _8='e6dfd0')),
 'gonbei': (gonbei, dict(height=1.62, gender=1, age=.88, muscle=.38, weight=.45), pal(_0='c08f6c', _1='4c463e', _2='75654e', _3='9c9282', _4='3c342c', _5='c8bfae', _7='aaa49a', _8='5c5448')),
 'man': (man, dict(height=1.66, gender=1, muscle=.50, weight=.46), pal(_0='c08e6a', _1='54503f', _2='84704e', _3='a89c84', _4='3c3226', _5='7a7262')),
 'merchant': (merchant, dict(height=1.66, gender=1, age=.62, muscle=.40, weight=.66), pal(_2='5c6c42', _3='d4ccb8', _4='3a2a1c', _6='d8d0c0', _13='8a6a34', _15='3c4630')),
 'woman': (woman, dict(flat=.85, height=1.57, gender=0, muscle=.42, weight=.44), pal(_0='cfa283', _2='8f5346', _3='e2d8c8', _4='c8b06c', _6='e0d8ca', _8='6a2430', _13='b88a3c')),
 'haru': (haru, dict(flat=.85, height=1.54, gender=0, muscle=.46, weight=.36), pal(_0='c2946f', _2='5f6350', _3='b4a688', _4='6a4a34', _5='8a7e68', _8='6a2430', _13='8a6a4a')),
 'mother': (mother, dict(flat=.85, height=1.53, gender=0, age=.66, muscle=.42, weight=.46), pal(_0='bd8e6c', _2='34405a', _3='a8a08e', _4='6e5638', _5='8f8672', _6='b8ae9a', _7='2a2422', _14='b9b09c')),
 'innkeep': (innkeep, dict(flat=.85, height=1.55, gender=0, age=.60, muscle=.45, weight=.62), pal(_0='cb9e7d', _2='6b4636', _3='d8ccb4', _4='4c5a66', _6='d8d0c0', _7='201a18', _8='3c5474', _13='7a5a34', _15='4c5a66')),
 'miko': (miko, dict(flat=.85, height=1.56, gender=0, muscle=.42, weight=.42), pal(_0='cfa485', _1='a3261c', _2='ebe6da', _3='f2eee4', _4='ece6da', _6='ece6da', _13='e8e2d4')),
 'youth': (youth, dict(height=1.54, gender=1, age=.36, muscle=.42, weight=.36), pal(_0='c99872', _1='3a4560', _2='5a5038', _3='a89c84', _4='3a3028', _5='6a604c', _6='4a4034', _11='34302c', _12='5a4a34', _13='8a6c34')),
 'hoshi': (hoshi, dict(height=1.62, gender=1, age=.74, muscle=.38, weight=.44), pal(_0='bd8e6c', _2='2e2a28', _3='b8ac94', _4='7a6a4c', _7='8a8078', _8='3a2014')),
 'clerk': (clerk, dict(height=1.62, gender=1, age=.54, muscle=.36, weight=.40), pal(_0='c89a78', _1='3e3a48', _2='5b566a', _3='cfc6b2', _4='2a2630', _6='e0d8ca')),
 'oldwoman': (oldwoman, dict(height=1.48, gender=0, age=.92, muscle=.35, weight=.46), pal(_0='c79a7a', _2='655a52', _3='9a9080', _4='4a4038', _6='c8c0b0', _7='b4aea4', _14='8e8a80', _15='4c5660')),
 'child': (child, dict(height=1.18, gender=.7, age=.26, muscle=.45, weight=.48), pal(_0='d4a482', _2='b07238', _3='dccdb0', _4='4a3a6a', _8='8a2a22')),
 'smith': (smith, dict(height=1.74, gender=1, age=.58, muscle=.88, weight=.56), pal(_0='b57f58', _1='3c3a40', _3='e2dac8', _4='4a4038', _5='7a7060', _15='4a3424')),
 'priest': (priest, dict(height=1.68, gender=1, age=.70, muscle=.40, weight=.42), pal(_1='5a7a86', _2='e6e1d6', _3='b84438', _4='c8c0b0', _6='ece6da', _7='6a645e', _14='16161a')),
 'kasaman': (kasaman, dict(height=1.75, gender=1, muscle=.62, weight=.44), pal(_1='3a3a4a', _2='54546c', _3='8a8a94', _4='2a2630', _14='b8a06a')),
 'pilgrim': (pilgrim, dict(height=1.70, gender=1, age=.60, muscle=.45, weight=.46), pal(_2='54483e', _3='c8bca4', _4='8a7a58', _8='3a2014', _14='a89262')),
 'magistrate': (magistrate, dict(height=1.70, gender=1, age=.62, muscle=.45, weight=.52), pal(_1='2a3350', _2='5c5a62', _3='e0d8c8', _4='a88844', _6='e4dccc')),
 'ashigaru': (ashigaru, dict(height=1.68, gender=1, muscle=.55, weight=.44), pal(_1='3a4560', _2='43527a', _3='8a8e98', _5='4a4a52', _11='2a2a32', _12='7c2a22', _13='b08a40')),
 'bandit': (bandit, dict(height=1.71, gender=1, muscle=.66, weight=.48), pal(_0='b57f58', _1='4e4636', _2='6e5a3c', _3='4a3c2a', _5='7a6c54', _7='1e1712', _8='8c2a24', _15='5a4632')),
 'tozo': (tozo, dict(height=2.02, gender=1, age=.60, muscle=.95, weight=.66), pal(_0='ab7650', _1='3a2e26', _2='7a2e1e', _3='4a1c14', _4='8a6a3a', _5='6a5a44', _7='14100d', _8='d8c8a0', _11='4a3a2a', _15='4e3a28')),
 'crow': (crow, dict(height=1.72, gender=1, muscle=.60, weight=.40), pal(_1='1c1d24', _2='23242e', _3='34343e', _4='7a1c1a', _5='2e2e36', _6='141418', _11='18191e', _12='5a1614', _14='1a1b22')),
 'crow2': (crow2, dict(height=1.76, gender=1, muscle=.68, weight=.42), pal(_1='16161c', _2='1b1b23', _3='2a2a32', _4='a01e1c', _5='26262e', _6='101014', _8='8a1a18', _11='121318', _12='8a1a18', _14='15151b')),
 'samurai': (samurai, dict(height=1.76, gender=1, muscle=.68, weight=.50), pal(_1='4a2222', _2='6a2c2a', _3='c8bca8', _5='3a3438', _11='23232a', _12='8a2420', _13='c49a48')),
 'monk': (monk, dict(height=1.80, gender=1, age=.60, muscle=.74, weight=.52), pal(_0='b98a66', _1='4a4a50', _2='d6cebc', _3='8a5a2a', _4='6a5030', _5='8a8478', _8='3a2014', _11='34302c', _12='6a4a28', _14='e4dccb')),
 'hanzaki': (hanzaki, dict(height=2.10, gender=1, muscle=.95, weight=.70), pal(_1='26262c', _2='2e2e36', _3='4a4a52', _4='8a1e1c', _5='b8b4aa', _8='2e2a2c', _11='4a4c54', _12='7a1a1a', _13='a08a5a', _15='38342f')),
 'gensai': (gensai, dict(height=1.82, gender=1, age=.68, muscle=.66, weight=.48), pal(_0='c49878', _1='221a20', _2='1f181d', _3='8a2030', _4='b08c44', _5='3a3036', _7='9a948e', _8='7a1420', _11='3a0f18', _12='1c1418', _13='b8903e', _15='5a121e')),
}
def preview(d, p, path):
    for o in list(bpy.context.scene.objects): bpy.data.objects.remove(o)
    P = np.array([H(x) for x in p]); o = mkobj('x', d['P'], d['I']); ca = o.data.color_attributes.new('c', 'FLOAT_COLOR', 'POINT'); C = np.c_[P[d['M'][:, 1].astype(int)] * d['C'][:, :3] * 2 * (.35 + .65 * d['C'][:, 3:]), np.ones(len(d['P']))]; ca.data.foreach_set('color', C.astype(np.float32).ravel()); m = mat('m', (1, 1, 1), .75); nt = m.node_tree; a = nt.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'c'; nt.links.new(a.outputs[0], nt.nodes['Principled BSDF'].inputs['Base Color']); o.data.materials.append(m); o.data.normals_split_custom_set_from_vertices([tuple(n) for n in d['N']]); h = d['P'][:, 1].max(); k = h / 1.8
    render(path + '_a.jpg', (1.5 * k, 1.5 * k, 3.2 * k), (0, .92 * k, 0), res=(300, 490), spp=10); render(path + '_b.jpg', (-1.3 * k, 1.7 * k, -3.2 * k), (0, .92 * k, 0), res=(300, 490), spp=10); render(path + '_c.jpg', (.30 * k, h - .02, .95 * k), (0, h - .19 * k, 0), res=(360, 360), fov=32, spp=12)
if __name__ == '__main__':
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    for name in sys.argv[2:]:
        t = time.time(); fn, body, p = CAST[name]; reset(); bpy.context.scene.render.threads = 1; c = Kit2(seed=len(name), extra=faces.extra(name), **body); c.pal = [H(x) for x in p]; c.male = body.get('gender', 1) > .5; fn(c); d = c.finish(aorays=32); inv = np.linalg.inv(c.bind); np.savez_compressed(f'{out}/{name}.npz', **d, inv=inv, height=c.B.H, leg=c.B.j('pelvis')[1], fm=json.dumps(dict(c.FM, **({'knot': list(c.knot)} if hasattr(c, 'knot') else {})), default=float)); cv2.imwrite(f'{out}/{name}_face.png', np.round(faces.bake(c, name, c.pal, body.get('age', .5), body.get('gender', 1))[..., ::-1] * 255).astype(np.uint8)); print(name, 'verts', len(d['P']), 'tris', len(d['I']), round(time.time() - t, 1), 's', flush=True); os.environ.get('PV') and preview(d, p, f'{out}/{name}'); print('render', round(time.time() - t, 1))

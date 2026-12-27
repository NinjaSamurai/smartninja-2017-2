"""The score. Every piece returns {stem: stereo signal}; bars of 4/4 unless noted. The family theme falls in one leap; the enemy's goes down by steps."""
from inst import *
import inst
DUR = dict(s=.25, e=.5, q=1., h=2., w=4.)
def parse(txt):
    """'r q, Bb4 q, A4 h | D4 dh' -> [(beat, note or None, beats)]"""
    out = []; b = 0.
    for bar in txt.split('|'):
        s = b
        for tok in bar.split(','):
            tok = tok.split()
            if not tok: continue
            n, d = tok[0], tok[1]; k = DUR[d[-1]] * (1.5 if d[0] == 'd' else 1); out.append((b, None if n == 'r' else n, k)); b += k
        assert abs(b - s - round((b - s) / 4) * 4) < 1e-6, bar
    return out


class Mix:
    def __init__(s, bpm, bars, tail=4., rub=0.):
        s.b = 60 / bpm; s.bars = bars; s.N = int((bars * 4 * s.b + tail) * SR); s.dry = np.zeros((s.N, 2)); s.wet = np.zeros((s.N, 2)); s.rub = rub; s.t = lambda beat: beat * s.b + s.rub * s.b * np.sin(beat / 16 * 2 * np.pi) * .5
    def add(s, x, at, g=0., pan=0., send=-12., late=0.):
        """at in beats; pan -1..1; send = reverb level dB"""
        i = int((s.t(at) + late) * SR); a = np.sqrt(.5) * np.array([np.sqrt(1 - pan), np.sqrt(1 + pan)]); j0 = max(0, -i); i = max(0, i); x = x[j0:j0 + s.N - i]
        if x.ndim == 1: y = np.stack([x * a[0], x * a[1]], 1)
        else: y = x * .7
        s.dry[i:i + len(y)] += y * db(g); s.wet[i:i + len(y)] += y * db(g + send)
    def line(s, f, txt, bar=0, g=0., pan=0., send=-12., v=.6, hum=.012, acc=None, up=0, **k):
        """plucked line; f(note, seconds, velocity)"""
        for i, (b, n, d) in enumerate(parse(txt)):
            if n is None: continue
            vv = np.clip(v * (1 + .1 * inst.rng.standard_normal()) * (1.12 if b % 4 == 0 else .94) * (acc[i % len(acc)] if acc else 1), .08, 1); s.add(f(n, d * s.b, vv, **k), bar * 4 + b, g, pan, send, inst.rng.normal(0, hum))
    def breath(s, txt, bar=0, g=0., pan=0., send=-9., v=.7, opt=None, late=0., **k):
        """flute: rests cut the line into breaths, notes that touch are slurred; '~' after a note = its own tongue stroke"""
        ph = []; opt = opt or {}
        def flush():
            if ph: x, t0 = flute(ph, **k); i = t0 / s.b; s.add(x, 0, g, pan, send, t0 + late - s.t(0)); ph.clear()
        P = parse(txt)
        for i, (b, n, d) in enumerate(P):
            if n is None: flush(); continue
            t0, t1 = s.t(bar * 4 + b), s.t(bar * 4 + b + d); last = i + 1 >= len(P) or P[i + 1][1] is None; o = dict(opt); 
            ph.append((n, t0 + inst.rng.normal(0, .014), (t1 - t0) * (.9 if last else 1.) + (.0 if last else .02), v * (.92 + .08 * np.sin(b)) * (1 if d >= 1 else .85), o))
        flush()
    def drum(s, f, txt, bar=0, g=0., pan=0., send=-16., hum=.006, step=.5, **k):
        """'X.x.' one sign per eighth: X loud, x middle, o soft"""
        i = 0; assert len(re.sub('[ |]', '', txt)) * step <= (s.bars - bar) * 4, (len(txt), bar)
        for ch in txt.replace(' ', '').replace('|', ''):
            v = dict(X=.95, x=.62, o=.36, u=.2).get(ch)
            if v: s.rr = getattr(s, 'rr', 0) + 1 + int(inst.rng.random() < .3); s.add(pitch(f(np.clip(v * db(inst.rng.normal(0, 1.1)), .1, 1), s.rr), inst.rng.normal(0, .16)), bar * 4 + i * step, g, pan, send, inst.rng.normal(0, hum))
            i += 1
    def out(s, room, cut=None):
        y = s.dry + verb(s.wet, room, 0)[:s.N]; y = hp(y, 28); return y[:int(cut * SR)] if cut else y


HALL = ir(2.6, 5200, 700, .022, 3, ((.03, .12), (.05, .1), (.083, .07)), .85); WOODS = ir(1.5, 4200, 600, .03, 4, ((.06, .1), (.11, .07)), .95); ROOM = ir(.7, 5000, 700, .008, 5, ((.012, .2), (.021, .15)), .8); STONE = ir(3.4, 3600, 500, .03, 6, ((.04, .15), (.09, .12)), .9)
T = {}
def track(name, **meta):
    def d(f): T[name] = (f, meta); return f
    return d


@track('title', lufs=-19, rest=14)
def title():
    seed(1); m = Mix(54, 38, 6, .5); A = 'r q, Bb4 q, A4 h | D4 dh, r q'
    m.add(bell(.5, 1), 0, -8, 0, -10); m.add(odaiko(.35), 8, -12, 0, -8); m.add(bowed('bass', 'D2', 9, .5, 2.5, 3), 6, -17, 0, -10)
    m.breath(A, 3, -5, -.12, -7, .62); m.breath('A4 q, G4 q, Eb4 h | D4 w', 6, -5, -.12, -7, .58); m.breath('r q, D5 q, Bb4 h | A4 dh, r q', 9, -5, -.12, -7, .72); m.breath('Bb4 q, A4 q, G4 q, Eb4 q | D4 w', 11, -5, -.12, -7, .64)
    m.line(biwa, 'D3 w | r w | r h, D3 h | r w | D3 h, A2 h | r w | G3 h, D3 h | r w', 5, -10, .2, -10, .55)
    m.add(odaiko(.5), 52, -10, 0, -8); B = 'D3 h, r q, A3 q | Bb3 q, A3 dh | D3 h, G3 q, A3 q | Eb3 h, D3 h | D3 q, A3 q, D4 h | Eb4 q, D4 q, Bb3 h | A3 h, G3 q, A3 q | D3 w'; m.line(biwa, B, 13, -7, .16, -10, .66, .02)
    for b in (15, 18, 20): m.add(odaiko(.32), b * 4, -13, 0, -8)
    m.breath('r w | r q, Bb4 q, A4 h | D4 dh, r q | D5 h, Bb4 h | A4 dh, G4 q | Eb4 h, D4 h', 21, -4, -.12, -7, .78); m.line(biwa, 'D3 h, A3 h | D3 q, G3 q, A3 h | Bb3 q, A3 q, D3 h | G3 h, D4 h | A2 h, A3 h | D3 w', 22, -10, .2, -10, .5, .03)
    m.add(bowed('cello', 'D3', 15, .4, 3, 3, .1), 88, -21, .3, -8); m.add(bowed('bass', 'D2', 17, .5, 3, 4), 88, -16, 0, -10); m.add(bowed('cello', 'A3', 9, .35, 3, 3, .12), 96, -23, -.3, -8); m.add(odaiko(.6), 88, -9, 0, -8)
    m.add(bell(.4, 1), 112, -11, 0, -10)
    m.breath('r q, B4 q, A4 h | D4 dh, r q', 30, -5, -.12, -6, .6); m.breath('D4 q, E4 q, G4 h | A4 dh, r q', 32, -5, -.12, -6, .62); m.breath('r q, B4 q, A4 h | D4 w', 34, -6, -.12, -6, .5); m.line(biwa, 'r w | D3 h, A3 h | r w | D3 q, G3 q, A3 h | r w | D3 w', 30, -12, .2, -9, .45, .03); m.add(bowed('bass', 'D2', 12, .4, 3, 5), 120, -18, 0, -10)
    for b, n, d in ((9, 'D2', 13), (13, 'D2', 14), (17, 'G2', 12), (31, 'D2', 14)): m.add(bowed('cello', n, d, .32, 3, 4, .05), b * 4, -22, .2, -8)
    for i, (b, n) in enumerate(((5, 'D4'), (8, 'A4'), (14, 'D4'), (18, 'G4'), (20, 'A4'), (35, 'D4'))): m.add(rin(n, .36, i), b * 4 + 2, -17, -.25, -8)
    return dict(a=m.out(HALL))


@track('sorrow', lufs=-26, rest=60)
def sorrow():
    seed(2); m = Mix(46, 24, 5, .7); f = lambda t, b, v: m.breath(t, b, -4, -.05, -5, v, breath=1.5)
    f('Bb4 dq, A4 e, A4 h', 1, .5); f('D4 w', 3, .46); f('G4 dq, Eb4 e, D4 h', 5, .44); f('r q, Bb4 q, A4 h | D4 dh, r q', 8, .6); f('D5 h, Bb4 q, A4 q | G4 h, A4 h', 11, .66); f('Bb4 dq, A4 e, G4 q, Eb4 q | D4 w', 14, .52); f('A4 w', 18, .36); f('Bb4 dq, A4 e, A4 h', 20, .42); f('D4 w', 22, .34)
    for b, n, v in ((3, 'D3', .4), (6, 'A2', .4), (10, 'D3', .45), (13, 'G3', .34), (16, 'D3', .42), (19, 'Eb3', .3), (23, 'D3', .35)): m.add(biwa(n, 5, v), b * 4 + .5, -7, .2, -7)
    for i, (b, n, v) in enumerate(((0, 'D4', .4), (4, 'A4', .36), (7, 'D4', .4), (10, 'G4', .34), (13, 'A4', .36), (16, 'D4', .4), (19, 'Eb4', .32), (22, 'D4', .36))): m.add(rin(n, v, i), b * 4 + 2, -15, -.25, -7)
    for b, n, d in ((3, 'D2', 14), (9, 'D2', 12), (13, 'G2', 11), (17, 'D2', 12)): m.add(bowed('cello', n, d, .3, 3.5, 4, .05), b * 4, -23, .15, -7)
    return dict(a=m.out(HALL))


SETOUT = 'D4 q, A4 dq, B4 e, A4 q | G4 q, E4 q, A4 h | r q, B4 q, A4 h | D4 dh, r q'
@track('field', lufs=-25, rest=75, bpm=72)
def field():
    seed(3); m = Mix(72, 52, 0)
    m.line(biwa, 'D3 q, A3 q, D4 h | E3 q, A3 q, B3 h | G3 q, B3 q, A3 h | D3 h, r h', 0, -8, .2, -12, .6)
    W = 'D3 q, r e, A3 e, B3 q, A3 q | G3 q, r e, B3 e, A3 h | D3 q, r e, G3 e, A3 q, B3 q | D3 h, r q, A3 q'
    m.breath(SETOUT, 4, -5, -.12, -9, .66); m.line(biwa, W, 4, -10, .22, -12, .48)
    m.breath('D4 q, A4 dq, B4 e, D5 q | B4 q, A4 q, G4 h | A4 q, B4 q, A4 q, G4 q | E4 dh, r q', 8, -5, -.12, -9, .7); m.line(biwa, 'D3 q, r e, A3 e, B3 q, D4 q | G3 q, D4 q, B3 h | E3 q, r e, B3 e, E4 q, D4 q | E3 h, B3 h', 8, -10, .22, -12, .5)
    m.breath('G4 q, A4 q, B4 h | A4 q, G4 e, E4 e, D4 h | r q, B4 q, A4 h | D4 dh, r q', 12, -5, -.12, -9, .66); m.line(biwa, 'G3 h, D4 h | A3 q, E3 q, D3 h | G3 h, A3 h | D3 h, A2 h', 12, -10, .22, -12, .46)
    m.line(biwa, 'D3 h, r h | r q, A3 q, B3 q, D4 q | E4 h, D4 h | B3 q, A3 dh', 17, -8, .2, -11, .5, .025)
    m.line(koto, 'D4 q, E4 q, G4 h | A4 q, B4 q, A4 h | G4 q, E4 q, D4 h | E4 w', 21, -9, -.28, -11, .5); m.line(biwa, 'D3 h, G3 h | A3 h, E3 h | G3 h, D3 h | A2 w', 21, -11, .22, -12, .42)
    m.breath('D5 h, B4 h | A4 dh, G4 q | E4 q, G4 q, A4 h | B4 dh, r q', 25, -5, -.12, -8, .72); m.line(koto, 'r q, D4 q, G4 q, B4 q | r q, D4 q, E4 q, A4 q | r q, E4 q, G4 q, B4 q | r q, G4 q, B4 h', 25, -13, -.28, -11, .36)
    m.line(biwa, 'G3 w | A3 w | E3 w | G3 h, B3 h', 25, -11, .22, -12, .44); m.breath('D5 q, B4 q, A4 q, G4 q | A4 h, E4 h | G4 q, A4 q, G4 q, E4 q | D4 dh, r q', 29, -5, -.12, -8, .7); m.line(biwa, 'G3 h, D3 h | A3 h, E3 h | G3 q, A3 q, E3 h | D3 w', 29, -11, .22, -12, .44)
    m.line(biwa, 'r w | D3 q, A3 q, B3 q, A3 q | r w | G3 q, E3 q, D3 h', 33, -9, .2, -11, .44, .025)
    m.breath(SETOUT, 38, -5, -.12, -8, .62); m.line(biwa, W, 38, -10, .22, -12, .46); m.line(koto, 'r w | r h, E4 q, A4 q | r w | r q, A4 q, B4 q, D5 q', 38, -13, -.28, -11, .34)
    m.breath('D4 q, E4 q, G4 h | A4 dh, r q | r q, B4 q, A4 h | D4 w', 43, -6, -.12, -7, .56); m.line(biwa, 'G3 h, D4 h | A3 w | G3 h, A3 h | D3 w', 43, -10, .22, -11, .42); m.line(biwa, 'r w | A3 q, B3 q, D4 h | r w | D3 w', 48, -11, .2, -10, .34, .03)
    for b, n, d in ((3, 'D2', 13), (12, 'G2', 12), (17, 'D2', 14), (25, 'G2', 13), (33, 'D2', 15), (43, 'G2', 12)): m.add(bowed('cello', n, d, .32, 2.5, 3.5, .06), b * 4, -22, .12, -9)
    for i, (b, n) in enumerate(((7, 'D4'), (16, 'A4'), (20, 'D4'), (33, 'G4'), (37, 'D4'), (47, 'A4'))): m.add(rin(n, .34, i), b * 4 + 1, -18, -.2, -8)
    p = Mix(72, 16, 0); p.drum(lambda v, i: djima(v), 'x.....o. x...o... x.....o. x..o....' * 4, 0, -10, 0, -14); p.drum(lambda v, i: shime(v * .5, i), '..u...u. ..u..uo. ..u...u. ..uu..o.' * 4, 0, -19, .25, -14); p.drum(lambda v, i: fdrum(v * .6, i), '....o... ....o..u' * 8, 0, -16, -.2, -14)
    c = Mix(72, 16, 0); O = 'D3 e, D3 e, r e, E3 e, D3 q, A2 q | D3 e, D3 e, r e, G3 e, E3 q, D3 q'; c.line(biwa, ' | '.join([O, 'D3 e, D3 e, r e, E3 e, D3 q, A2 q | A3 e, G3 e, E3 e, D3 e, A2 h'] * 4), 0, -8, .18, -14, .72, .006); c.drum(lambda v, i: otsu(v, i), 'X.......X.....x. X.......x..x..X.' * 4, 0, -12, -.22, -12); c.drum(lambda v, i: ko(v, i), '...x..x....x..x. ...x..x...x.x...' * 4, 0, -11, .3, -12); c.drum(lambda v, i: odaiko(v), 'x........... .... X...............' * 4, 0, -11, 0, -12); c.drum(lambda v, i: shime(v, i), 'o.oo.oo.o.oo.oox' * 8, 0, -17, .1, -16)
    return dict(a=m.out(WOODS), b=loopend(p, WOODS), c=loopend(c, WOODS))


def loopend(m, room):
    """a loop: what rings over the end is laid on the start"""
    n = int(m.bars * 4 * m.b * SR); w = np.concatenate([m.wet[:n], m.wet[:n]]); d = np.concatenate([m.dry[:n], m.dry[:n]]); y = d + verb(w, room, 0)[:2 * n]; return hp(y, 28)[n:]


@track('town', lufs=-25, rest=60, bpm=96)
def town():
    seed(4); m = Mix(96, 72, 0); A1 = 'D5 e, E5 e, D5 e, C5 e, A4 q, G4 q | A4 e, C5 e, D5 q, D5 h | E5 e, D5 e, C5 e, A4 e, C5 q, D5 q | A4 q, G4 q, G4 h'; A2 = 'D5 e, E5 e, G5 e, E5 e, D5 q, C5 q | D5 e, C5 e, A4 q, A4 h | G4 e, A4 e, C5 e, D5 e, E5 q, D5 e, C5 e | A4 q, G4 q, G4 h'
    lo = lambda t: re.sub(r'([A-G]b?)(\d)', lambda q: q[1] + str(int(q[2]) - 1), t); L1 = 'G3 q, r e, D4 e, r q, D4 q | A3 q, r e, E4 e, r q, E4 q | C4 q, r e, G3 e, r q, D4 q | G3 q, D3 q, G3 h'
    def band(b, kan=1, small=1):
        for k in range(8): 
            if kan: m.drum(lambda v, i: kane(v, i), '..o...o.' if k % 2 == 0 else '..o.o.o.', b + k, -20, .35, -14)
            if small: m.drum(lambda v, i: fdrum(v * .8, i, False), 'x..o..x.' if k % 4 < 3 else 'x..o.xx.', b + k, -14, -.3, -15); m.drum(lambda v, i: djima(v), 'o.......', b + k, -13, 0, -16)
    for b in (0, 40): m.line(sham, A1 + '|' + A2, b, -7, -.1, -14, .7, .01); m.line(sham, L1 + '|' + L1, b, -14, .12, -14, .5, .012)
    m.line(koto, 'G3 h, D4 h | A3 h, E4 h | C4 h, G4 h | G3 h, D4 h', 0, -12, .3, -12, .42, .02); m.drum(lambda v, i: djima(v), 'o.......o.....o.' * 2, 0, -14, 0, -16); m.drum(lambda v, i: fdrum(v * .6, i, False), '....o... ....o.u.' * 2, 0, -17, -.3, -14)
    band(4, 1, 0); band(8); m.line(sham, A1 + '|' + A2, 8, -8, -.1, -14, .66, .012); m.breath(lo(A1), 8, -9, .22, -11, .62, dict(vib=.4, scoop=.5)); m.breath(lo(A2), 12, -9, .22, -11, .64, dict(vib=.4, scoop=.5)); m.line(sham, L1 + '|' + L1, 8, -14, .12, -14, .5, .012)
    B = 'r q, E5 q, D5 h | G4 dh, r q | C5 q, D5 q, E5 q, G5 q | E5 q, D5 dh | r q, E5 q, D5 h | G4 dh, A4 q | C5 e, D5 e, C5 q, A4 q, C5 q | G4 dh, r q'; m.breath(lo(B), 16, -7, .22, -10, .68, dict(vib=.6)); m.line(sham, B, 24, -9, -.1, -13, .6, .012); band(16); band(24, 0); m.line(sham, ' | '.join(['C4 q, G3 e, C4 e, E4 q, G3 q | G3 q, D4 e, G3 e, A3 q, D4 q', 'A3 q, E4 e, A3 e, C4 q, E4 q | G3 q, D4 q, G3 h'] * 4), 16, -13, .12, -14, .48, .012); m.breath(lo(B), 24, -10, .22, -10, .56, dict(vib=.6))
    C1 = 'G4 q, r e, A4 e, C5 q, D5 q | E5 e, D5 e, C5 e, A4 e, G4 h | A4 q, r e, C5 e, D5 q, E5 q | G5 e, E5 e, D5 h, r q | E5 q, r e, D5 e, C5 q, A4 q | C5 e, A4 e, G4 e, E4 e, G4 h | A4 e, C5 e, D5 e, E5 e, D5 q, C5 q | A4 q, G4 q, G4 h'; m.line(sham, C1, 32, -8, -.1, -14, .7, .012); m.line(sham, ' | '.join(['G3 q, r e, D4 e, r q, G3 q'] * 7 + ['G3 q, D3 q, G3 h']), 32, -15, .12, -14, .46, .012); m.drum(lambda v, i: wood(v, i), 'o..o..o.' * 7 + 'o.oo....', 32, -19, .3, -14); m.drum(lambda v, i: clap(v, i), '....o.......o.o.' * 4, 32, -20, -.4, -12)
    band(40, 1); band(48, 1, 1); m.drum(lambda v, i: clap(v, i), ('..o...o...o.o.o.' * 4), 56, -18, -.4, -13); m.drum(lambda v, i: fdrum(v, i, False), 'x.ox.ox.x.oxx.x.' * 4, 56, -12, -.25, -14); m.drum(lambda v, i: kane(v, i), 'o.uuo.uuo.uuouou' * 4, 56, -20, .35, -14); m.drum(lambda v, i: djima(v), 'x.....o.x...o...' * 4, 56, -11, 0, -15)
    m.line(sham, A1 + '|' + A2, 48, -8, -.1, -14, .66, .012); m.breath(lo(A2), 52, -10, .22, -11, .6, dict(vib=.4)); m.line(sham, L1 + '|' + L1, 48, -14, .12, -14, .5, .012); m.breath(lo(B), 64, -8, .22, -10, .62, dict(vib=.6)); m.line(sham, B, 64, -10, -.1, -13, .55, .016); m.line(sham, 'C4 q, G3 e, C4 e, E4 q, G3 q | G3 q, D4 e, G3 e, A3 q, D4 q | A3 q, E4 q, C4 h | G3 q, D4 q, G3 h | C4 h, E4 h | G3 h, D4 h | A3 h, C4 h | G3 w', 64, -13, .12, -14, .44, .02); band(64, 1, 0)
    e = Mix(66, 24, 4, .4)  # evening: one player, upstairs, slower
    e.line(sham, B, 1, -6, 0, -10, .5, .03); e.line(sham, A1, 11, -6, 0, -10, .44, .035); e.line(sham, 'r q, E5 q, D5 h | G4 dh, r q | r q, E5 q, D5 h | G4 w', 18, -7, 0, -9, .38, .04); e.line(sham, 'G3 h, r h | r w | C4 h, r h | r w | A3 h, r h | r w | C4 h, r h | G3 w | r w | r w | G3 w | r w | A3 w | r w | r w | r w | r w | G3 w | r w | r w | r w | G3 w', 1, -10, 0, -10, .36, .03)
    c = Mix(96, 16, 0); c.drum(lambda v, i: odaiko(v), 'x.....x.........' * 8, 0, -11, 0, -13); c.drum(lambda v, i: ko(v, i), '..x..x..x..x.x..' * 8, 0, -12, .28, -13); c.drum(lambda v, i: otsu(v, i), 'x.......X....... x.......X...x...' * 4, 0, -14, -.25, -13); c.line(biwa, ' | '.join(['D3 e, D3 e, r e, C3 e, D3 q, A2 q | D3 e, D3 e, r e, F3 e, D3 q, C3 q'] * 8), 0, -8, .1, -14, .68, .006)
    return dict(a=m.out(ROOM * .8 if 0 else WOODS), e=e.out(ROOM), c=loopend(c, WOODS))


def sho(ns, dur, v=.4, att=1.6, rel=2.2): x = mix(*[(bowed('reed', n, dur, v, att + .3 * i, rel, 0, [.7, 1, .75]), -4 * (i > 0) - i) for i, n in enumerate(ns)]); return lp(shelf(x, 3500, -8), 6500, 2)
@track('falls', lufs=-25, rest=70, bpm=66)
def falls():
    seed(5); m = Mix(66, 46, 0, .4)
    for b, ns, d in ((0, ('A5', 'D6', 'E6'), 13), (5, ('A5', 'B5', 'E6'), 12), (10, ('G5', 'A5', 'D6'), 13), (18, ('A5', 'D6', 'E6'), 13), (23, ('B5', 'E6'), 12), (28, ('A5', 'B5', 'D6'), 13), (36, ('G5', 'A5', 'D6'), 13), (41, ('A5', 'D6'), 14)): m.add(sho(ns, d), b * 4, -21, .1 * (-1) ** b, -7)
    f = lambda t, b, v: m.breath(t, b, -5, -.1, -5, v, breath=1.2); f('D5 h, A4 h | B4 dh, A4 q', 2, .62); f('E4 w | D4 dh, r q', 5, .56); f('D5 h, E5 q, D5 q | B4 h, A4 h', 9, .68); f('G4 h, A4 h | E4 dh, r q', 12, .56); f('r q, B4 q, A4 h | D4 dh, r q', 19, .6); f('A4 h, B4 h | D5 dh, B4 q', 23, .68); f('A4 w', 26, .56); f('D5 h, A4 h | B4 q, A4 q, G4 h | E4 h, D4 h', 31, .66); f('r q, B4 q, A4 h | D4 w', 38, .54)
    for b, v in ((0, .5), (8, .38), (16, .5), (22, .35), (29, .45), (36, .4), (42, .35)): m.add(odaiko(v, -3), b * 4, -11, 0, -6)
    m.line(koto, 'D5 w | r w | A5 h, B5 h | r w | r w | E5 w | D5 h, A5 h | r w', 15, -13, .3, -7, .42, .03); m.line(koto, 'r w | A5 q, B5 q, D6 h | r w | B5 h, A5 h | r w | D5 w', 33, -14, .3, -7, .38, .03); m.add(suzu(.4), 34 * 4, -17, .3, -8); m.add(bell(.35, 0), 17 * 4, -15, 0, -7)
    c = Mix(66, 16, 0); c.drum(lambda v, i: odaiko(v), 'X.....x.x.......' * 8, 0, -10, 0, -11); c.drum(lambda v, i: ko(v, i), '...x..x.....x.x....x..x...x..x..' * 4, 0, -11, .3, -11); c.drum(lambda v, i: otsu(v, i), 'x.......X.......x.......X.....x.' * 4, 0, -12, -.25, -11); c.line(biwa, ' | '.join(['D3 e, D3 e, r e, E3 e, D3 q, A2 q | D3 e, D3 e, r e, B2 e, A2 h | D3 e, D3 e, r e, E3 e, G3 q, E3 q | D3 e, E3 e, D3 e, B2 e, A2 h'] * 4), 0, -8, .15, -13, .7, .006); c.drum(lambda v, i: shime(v, i), 'o..oo..o' * 16, 0, -18, .1, -15)
    return dict(a=m.out(HALL), c=loopend(c, WOODS))


@track('dungeon', lufs=-27, rest=0, bpm=60, still=1)
def dungeon():
    seed(6); m = Mix(60, 24, 0, .6)   # suspicion: comes only when somebody has noticed something
    m.line(biwa, 'E3 h, D3 q, Bb2 q | A2 w | r w | r w | Bb2 h, A2 h | r w | r q, F3 q, E3 h | A2 w | r w | D3 q, Bb2 q, A2 h | r w | r w | A2 w | r q, Bb2 q, D3 h | E3 h, D3 q, Bb2 q | A2 w', 1, -7, .15, -6, .56, .02, buzz=1.6)
    for b, i in ((2, 0), (8, 2), (13, 4), (18, 1)): m.add(bowmetal(.3, i), b * 4, -20, -.3 + .15 * i, -7)
    m.breath('Bb4 w | A4 dh, r q', 5, -12, -.2, -3, .38, dict(vib=.3), breath=2.4); m.breath('E4 h, D4 h | Bb4 h, A4 h', 11, -12, -.2, -3, .42, dict(vib=.3), breath=2.2); m.breath('A4 dq, G4 e, Eb4 q, D4 q', 19, -11, -.2, -3, .46, breath=1.8)
    for b in (0, 6, 12, 17, 21): m.add(odaiko(.36, -5), b * 4, -10, 0, -5)
    for b, n in ((0, 'A1'), (6, 'Bb1'), (9, 'A1'), (15, 'D2'), (18, 'A1')): m.add(bowed('bass', n, 14, .3, 3.5, 4), b * 4, -20, 0, -8)
    c = Mix(120, 16, 0); c.drum(lambda v, i: shime(v, i), 'o...o...o...o.u.' * 8, 0, -14, .12, -9); c.drum(lambda v, i: odaiko(v), 'x.o.............x.o.........x...' * 4, 0, -10, 0, -8); c.drum(lambda v, i: otsu(v, i), '........x...............x..x....' * 4, 0, -12, -.25, -8); c.drum(lambda v, i: ko(v, i, 'ta'), '......x.......x......x.x........' * 4, 0, -14, .3, -8); c.line(biwa, ' | '.join(['A2 e, A2 e, r q, r e, Bb2 e, A2 q | r w | A2 e, A2 e, r q, r e, D3 e, Bb2 q | A2 h, r h'] * 4), 0, -7, .15, -10, .66, .006, buzz=1.6)
    return dict(b=m.out(STONE), c=loopend(c, STONE))


OST = 'D3 e, D3 e, r e, Eb3 e, D3 q, A2 q'
@track('battle', lufs=-19.5, sum='abf', rest=0, bpm=132, loop=1)
def battle():
    seed(7); d = Mix(132, 64, 0)
    # A: call and answer of the two hand drums over one deep drum; holes stay holes
    A_o = 'X...............x.......X....... X...............X...x...X.......'; A_t = '....X.......X.......X...X....... ....X.......X.....x.X...X...X...'; A_k = '..x...x...x...x...x...x...x.x... ..x...x...x..xx...x...x.....x.x.'; A_s = 'o.uoo.uoo.uoo.xo o.uoo.uoo.uoo.xx' * 2
    B_o = 'X.....x.X.......X.....x.X...x... X.....x.X.......X.X...x.X.......'; B_t = '....X.....x.X.......X.....x.X... ....X.....x.X...X...X...X.X.X...'; B_k = '.xx..xx..xx..xx..xx..xx..x.x.x.x .xx..xx..xx..xx..xx.xx.xx.......'; B_s = 'x.oxo.oxo.oxo.ox' * 4
    A2o = 'X.....X.........x...X...X....... X.....X.........X...X.....X.X...'; A2t = '..........X...X.......X.....X... ..........X...X...X...X...X.....'; A2k = '..x.x...x...x.....x.x...x.x...x. ..x.x...x...x...x.....x.x...x...'; A2s = 'o.oxo.oxo.oxo.ox' * 4
    C_o = 'X.X.....X.X.....X.X.....X...X... X.X.....X.X.....X..X..X.X.X.X...'; C_t = '......X.......X.......X...X...X. ......X.......X...X..X.........X'; C_k = 'x..x.xx.x..x.xx.x..x.xx..x.x.x.. x..x.xx.x..x.xx....x..x.x.x.xxx.'; C_s = 'xoxoXoxoxoxoXoxo' * 4
    for b, (o, t, k, s) in ((0, (A_o, A_t, A_k, A_s)), (8, (A2o, A2t, A2k, A2s)), (16, (B_o, B_t, B_k, B_s)), (24, (C_o, C_t, C_k, C_s)), (40, (A2o, A_t, A2k, A_s)), (48, (B_o, B_t, B_k, B_s)), (56, (C_o, C_t, C_k, C_s))):
        d.drum(lambda v, i: odaiko(v), o, b, -7, 0, -13, .004); d.drum(lambda v, i: otsu(v, i), t, b, -11, -.28, -13, .005); d.drum(lambda v, i: ko(v, i), k, b, -10, .3, -13, .007); d.drum(lambda v, i: shime(v, i), s, b, -17 if b < 16 else -15, .1, -16, .004)
    d.drum(lambda v, i: odaiko(v), 'X...........................x... X...........................x.x. X.......X.......X...X...X.X.X.X.', 32, -7, 0, -12, .004); d.drum(lambda v, i: otsu(v, i), '........X...X.....X.....X....... ........X...X.....X..X..X.......', 32, -9, -.28, -11); d.drum(lambda v, i: ko(v, i), '..x..x........x..x...x.x........ ..x..x........x..x..x.x.x....... ..x...x...x...x...x..xx...x..x.x', 32, -9, .3, -11)
    b = Mix(132, 64, 0); O4 = f'{OST} | {OST} | D3 e, D3 e, r e, Eb3 e, G3 q, Eb3 q | D3 e, Eb3 e, D3 e, Bb2 e, A2 q, r q'; O5 = 'D3 e, A3 e, r e, G3 e, Eb3 q, D3 q | r e, D3 e, Eb3 e, D3 e, Bb2 q, A2 q | D3 e, A3 e, r e, Bb3 e, A3 q, G3 q | Eb3 q, D3 e, Bb2 e, D3 q, r q'; AC = (1.2, .62, 1, .85, 1.12, .7); Bq = 'G3 e, G3 e, r e, A3 e, G3 q, D3 q | Eb3 e, Eb3 e, r e, G3 e, Eb3 q, D3 q | D4 e, Bb3 e, A3 e, G3 e, A3 q, D3 q | Eb3 e, D3 e, r e, D3 e, D3 h'
    for k in (0, 4, 8, 12, 40, 44): b.line(biwa, O5 if k in (8, 44) else O4, k, -6, .16, -15, .8, .006, AC)
    for k in (16, 20, 24, 28, 48, 52, 56, 60): b.line(biwa, Bq if k % 8 == 0 else O5 if k in (28, 52) else O4, k, -6, .16, -15, .84, .006, AC)
    for k in (0, 8, 16, 24, 40, 48, 56): b.add(bowed('bass', 'D2' if k % 16 == 0 else 'D2', 6.6, .8, .12, .8, 0, [1, .7, .4]), k * 4, -15, 0, -14); b.add(bowed('bass', 'Eb2' if 0 else 'D#2', 3., .8, .12, .5, 0, [1, .8, .5]), (k + 6) * 4, -16, 0, -14)
    f = Mix(132, 32, 0); g = lambda t, k, v, **o: f.breath(t, k, -4, -.1, -8, v, dict(scoop=1.8, vib=.8, fall=1.2, **o), breath=1.8, bright=1.5)
    g('r q, Bb4 e, A4 dq, r q | D4 h, r h', 0, .85); g('r q, Bb4 q, A4 h | D4 dh, r q', 4, .9); g('D5 dh, Bb4 q | A4 w | r w | Bb4 q, A4 q, G4 q, Eb4 q | D4 dh, r q', 8, .92); g('r q, Bb4 e, A4 dq, r q | D5 h, r h', 16, .88); g('Eb5 q, D5 dh | Bb4 h, A4 h', 20, .95); g('G4 q, A4 q, Bb4 q, D5 q | A4 dh, r q', 24, .9); g('r q, Bb4 q, A4 h | D4 dh, r q', 28, .85)
    return dict(a=d.out(ROOM * .5 + 0 if 0 else WOODS)[:int(64 * 4 * d.b * SR)], b=loopend(b, WOODS), f=loopend(f, WOODS) * db(-2.5))


@track('boss', lufs=-19, sum='af', rest=0, bpm=100, loop=1)
def boss():
    seed(8); m = Mix(100, 32, 0); O = 'A2 q, r e, A2 e, Bb2 q, A2 q | r w | D3 q, r e, D3 e, Bb2 q, A2 q | r h, E3 e, D3 e, Bb2 q'; P = 'A2 e, E3 e, r q, D3 e, Bb2 e, A2 q | r q, A2 e, Bb2 e, D3 h | E3 e, D3 e, Bb2 e, A2 e, r h | A2 h, r q, G2 q'; AC = (1.15, .7, 1, .85, .75, 1.1)
    for b, t in ((0, O), (4, O), (8, P), (12, P), (16, O), (20, P)): m.line(biwa, t, b, -6, .15, -12, .8, .008, AC, buzz=1.5)
    m.line(biwa, 'A2 w | r w | Bb2 w | r h, A2 h | r w | D3 h, Bb2 h | A2 w | A2 e, A2 e, Bb2 e, A2 e, D3 e, D3 e, E3 q', 24, -6, .15, -9, .74, .02, buzz=1.9)
    P1 = 'X...........x...X.......X....... X...........x...X...x...X.x.X...'; P2 = 'X.......x...X.......X...x....... X...x.......X.......X.x.....X...'; m.drum(lambda v, i: odaiko(v), P1 + P2 + P1, 0, -6, 0, -10)
    m.drum(lambda v, i: otsu(v, i), ('........X.....x.........X....... ....X...X.........X.....X...X...' + '......X.......X.......X......... ..X.......X...x...X.......X...x.' + '..x.....X.....x.........X.....x. ....X...X.........X.....X...X...'), 0, -11, -.28, -11); m.drum(lambda v, i: ko(v, i), ('....x.x.......x.....x.x...x..... ..x...x...x.x.......x...x.x...x.' + '..x...x...x.....x.....x...x.x... ....x.x.......x.x...x.....x..xx.' + '....x.x.......x.....x.x...x..x.. ..x...x...x.x...x...x...x.x..xx.'), 0, -10, .3, -11)
    m.drum(lambda v, i: odaiko(v), 'x...............o............... x...........x.......x...X.x.X.X.', 24, -6, 0, -7); m.drum(lambda v, i: ko(v, i), '......x...............x......... ....x.....x...x...x.x.x.x.x.xxx.', 24, -11, .3, -8)
    for b in (0, 8, 16, 24): m.add(bowed('bass', 'A1', 9, .8, .3, 2, 0, [1, .8, .6]), b * 4, -13, 0, -12); m.add(bowed('bass', 'A#1', 8, .8, .5, 2, 0, [.8, 1, .6]), b * 4 + 16, -14, 0, -12); m.add(bowmetal(.35, b // 4), b * 4 + 12, -19, .3, -7)
    f = Mix(100, 32, 0); g = lambda t, k, v: f.breath(t, k, -5, -.1, -7, v, dict(scoop=2.4, fall=1.4), breath=1.7, bright=1.5); g('E4 dq, D4 e, Bb4 q, A4 q', 4, .85); g('A4 dq, G4 e, Eb4 q, D4 q', 8, .85); g('Bb4 h, A4 h | E4 dq, D4 e, D4 h', 12, .88); g('D5 dh, Bb4 q | A4 w', 18, .92); g('A4 dq, G4 e, Eb4 q, D4 q', 22, .88); g('E5 dq, D5 e, Bb4 q, A4 q | A4 dh, r q', 26, .95)
    so = Mix(100, 32, 0); h = lambda t, k, v: so.breath(t, k, -5, .05, -5, v, dict(scoop=.8), breath=1.3); h('Bb4 q, r q, A4 q, r q', 2, .7); h('Bb4 q, A4 e, r e, r h', 6, .74); h('r q, Bb4 q, A4 h', 12, .8); h('Bb4 q, r q, A4 q, r q | r w | Bb4 q, A4 e, r e, r h', 18, .78); h('r q, Bb4 q, A4 w'.replace('A4 w', 'A4 h'), 26, .82)   # it never falls
    ge = Mix(100, 32, 0); h = lambda t, k, v: ge.breath(t, k, -5, 0, -5, v, dict(scoop=1.4), breath=1.3, bright=1.3); h('D5 w', 2, .8); h('D5 dh, Bb4 q', 6, .84); h('D5 w', 12, .85); h('D5 dh, Bb4 q', 16, .88); h('D5 w | D5 dh, r q', 22, .9); h('D5 h, Bb4 h', 28, .85)
    k = Mix(144, 48, 0); Q = 'A2 e, A2 e, Bb2 e, A2 e, r e, A2 e, D3 q'; Q2 = 'A2 e, A2 e, Bb2 e, D3 e, E3 e, D3 e, Bb2 q'; R1 = 'D3 e, r e, D3 e, Eb3 e, D3 e, Bb2 e, A2 q'; R2 = 'r e, E3 e, D3 e, Bb2 e, A2 e, Bb2 e, A2 q'; AC = (1.15, .62, 1, .7, .9, .75, 1.1)
    for b in range(0, 48, 4):
        if b not in (24, 28, 32): k.line(biwa, f'{R1} | {R1} | {R1} | {R2}' if b in (8, 20, 40) else f'{Q} | {Q2} | {R1} | {Q2}' if b in (16, 44) else f'{Q} | {Q} | {Q} | {Q2}', b, -6, .15, -15, .86, .005, AC, buzz=1.5)
    k.line(biwa, 'A2 w | Bb2 h, A2 h | D3 w | E3 e, D3 e, Bb2 e, A2 e, A2 e, A2 e, A2 q', 32, -6, .15, -10, .85, .012, buzz=2)
    K1 = 'X..x..X.X..x..X.X..x..X.X.X.X.X. X.....X.X..x..X.X.....X.X...X.X.'; K2 = 'X...X..xX...X...X..xX...X.x.X... X...X..xX.x.X...X...X.X.X.X.X.X.'; K3 = 'X...............X.....X......... X...........X...X...X...X.X.X.X.'; k.drum(lambda v, i: odaiko(v), K1 + K2 + K1 + K2 + K3 + K1, 0, -6, 0, -13, .005)
    T1 = '....X.......X.......X.....X.X... ....X...X...X...X...X...X.X.X...'; T2 = '..X.....X.X.......X.....X.X...X. ..X.....X.X.....X.X...X.....X...'; T3 = '................................ ....................X...X...X...'; k.drum(lambda v, i: otsu(v, i), T1 + T2 + T1 + T2 + T3 + T1, 0, -12, -.28, -13)
    J1 = '.x.x.x...x.x.x...x.x.x..x.x.x.x. .x.x.x...x.x.x...x.x..x..x.x.xx.'; J2 = 'x.x..x.x..x.x..x.x.x..x.x..x.x.. x.x..x.x..x.x..x..x.x.x..xx.xx..'; J3 = '........x.......x...x........... ........x...x.......x...x.x.x.x.'; k.drum(lambda v, i: ko(v, i), J1 + J2 + J2 + J1 + J3 + J1, 0, -11, .3, -14)
    k.drum(lambda v, i: shime(v, i), 'xooxooxoxooxooxx' * 8 + 'xoxoxooxxoxoxoox' * 8 + ' ' + 'o...o...o...o...' * 4 + 'xooxooxoxooxooxx' * 4, 0, -14, .1, -16, .004)
    for b in range(0, 48, 8): k.add(bowed('bass', 'A1', 5.5, .9, .1, 1, 0, [1, .8, .7]), b * 4, -13, 0, -14); k.add(bowed('bass', 'A#1', 5.5, .9, .1, 1, 0, [1, .8, .7]), b * 4 + 16, -14, 0, -14)
    kf = lambda t, b, v: k.breath(t, b, -2, -.1, -8, v, dict(scoop=2.6, fall=1.6), breath=1.8, bright=1.6); kf('E5 h, D5 h | Bb4 h, A4 h', 8, .92); kf('A4 q, G4 q, Eb4 q, D4 q', 14, .9); kf('E5 dh, D5 q | A4 dh, r q', 24, .95); kf('A4 q, G4 q, Eb4 q, D4 q', 28, .92); kf('E5 h, D5 h | Bb4 h, A4 h | A4 q, G4 q, Eb4 q, D4 q', 40, .95)
    return dict(a=loopend(m, HALL), f=loopend(f, HALL) * db(-1.5), s=loopend(so, HALL), g=loopend(ge, HALL) * db(-4), k=loopend(k, WOODS) * db(-3))


@track('reunion', lufs=-23, rest=40)
def reunion():
    seed(9); m = Mix(56, 32, 5, .5); f = lambda t, b, v: m.breath(t, b, -5, -.22, -5, v, breath=1.2); h = lambda t, b, v: m.breath(t, b, -9, .28, -5, v, dict(scoop=.4), late=.07, breath=1.)
    f('r q, B4 q, A4 h | D4 dh, r q', 1, .5); f('D4 q, E4 q, G4 h | A4 dh, r q', 4, .56); f('r q, B4 q, A4 h | D4 dh, r q', 8, .62); h('r q, B4 q, A4 h | D4 dh, r q', 8, .5); f('D4 q, E4 q, G4 q, A4 q | B4 h, A4 h', 10, .7); h('D4 h, G4 h | G4 h, E4 h', 10, .54); f('D5 q, B4 q, A4 h | G4 q, A4 q, B4 h | A4 dh, r q', 13, .8); h('B4 q, G4 q, E4 h | D4 h, G4 h | E4 dh, r q', 13, .6)
    f('G4 q, A4 q, D5 h | B4 q, A4 dh | E4 q, G4 q, A4 h | D4 dh, r q', 17, .74); h('D4 h, B4 h | G4 q, E4 dh | D4 h, E4 h | D4 dh, r q', 17, .54); f('r q, B4 q, A4 h | D4 dh, r q', 23, .56); h('r q, B4 q, A4 h | D4 dh, r q', 23, .42); f('D4 q, E4 q, G4 h | A4 w', 26, .5); f('D4 w', 30, .34)
    m.line(koto, 'D3 h, A3 h | r w | G3 h, D4 h | A3 h, E4 h | r w | D3 h, A3 h | G3 q, D4 q, B3 h | E3 h, B3 h | G3 h, D4 h | r w | G3 q, D4 q, A4 h | E3 q, B3 q, G4 h | A3 h, E4 h | r w | G3 q, D4 q, B4 h | E3 q, B3 q, E4 h | A3 q, E4 q, G4 h | D3 h, A3 h | r w | r w | G3 h, D4 h | D3 w | r w | G3 h, B3 h | A3 h, E4 h | r w | D3 q, A3 q, D4 h', 3, -10, .1, -8, .48, .022)
    for b, n, d in ((10, 'G2', 7), (12, 'E2', 6), (13, 'G2', 11), (16, 'A2', 5), (17, 'G2', 7), (19, 'A2', 4), (20, 'D2', 9)): m.add(bowed('cello', n, d, .4, 1.6, 2.2, .1), b * 4, -19, -.1, -8)
    for b, n, d in ((13, 'D4', 11), (17, 'B3', 8), (20, 'A3', 8)): m.add(bowed('cello', n, d, .35, 2, 2.4, .16), b * 4, -23, .3, -7)
    return dict(a=m.out(HALL))


@track('camp', lufs=-28, rest=80)
def camp():
    seed(10); m = Mix(50, 24, 5, .8); m.line(biwa, 'D3 h, A3 h | G3 h, E3 h | r w | G3 h, D3 h | D3 w | r w', 0, -8, .12, -10, .42, .03); m.breath('A4 h, G4 q, E4 q | G4 dh, r q', 2, -7, -.1, -7, .42, breath=1.6); m.breath('r q, B4 q, A4 h | D4 w', 5, -7, -.1, -7, .4, breath=1.6)
    m.line(biwa, 'r q, B3 q, A3 h | D3 dh, r q | D3 q, E3 q, G3 h | A3 w | r w', 8, -7, .12, -10, .46, .035); m.line(koto, 'r w | A3 h, E4 h | G3 h, B3 h | r w | D3 h, A3 h', 12, -11, -.2, -9, .36, .03); m.breath('D4 q, E4 q, G4 h | A4 dh, r q', 14, -7, -.1, -7, .42, breath=1.6); m.breath('A4 h, G4 q, E4 q | G4 dh, r q', 17, -7, -.1, -7, .38, breath=1.6); m.breath('r q, B4 q, A4 h | D4 w', 20, -8, -.1, -6, .34, breath=1.6); m.line(biwa, 'G3 h, D3 h | r w | r w | G3 w | D3 w', 17, -9, .12, -10, .36, .03)
    m.line(koto, 'r w | r w | D4 h, A4 h | r w | E4 h, B4 h | r w | D4 w', 0, -14, -.25, -8, .32, .03); m.line(koto, 'D4 h, G4 h | r w | E4 h, A4 h | r w | r w | D4 h, A4 h | r w', 16, -14, -.25, -8, .3, .03)
    for i, (b, n) in enumerate(((3, 'G4'), (7, 'D4'), (12, 'A4'), (16, 'E4'), (20, 'G4'), (22, 'D4'))): m.add(rin(n, .34, i), b * 4 + 1, -17, .2, -8)
    for b, n, d in ((0, 'D2', 13), (8, 'G2', 12), (15, 'D2', 13)): m.add(bowed('cello', n, d, .3, 3, 4), b * 4, -24, -.1, -8)
    return dict(a=m.out(WOODS))


@track('ending', lufs=-19.5, rest=20)
def ending():
    seed(12); m = Mix(60, 56, 6, .4); f = lambda t, b, v, g=-5: m.breath(t, b, g, -.15, -6, v); h = lambda t, b, v: m.breath(t, b, -9, .28, -6, v, dict(scoop=.4), late=.06)
    f('D5 q, B4 q, A4 h | D4 dh, r q', 1, .5); m.line(koto, 'D3 h, A3 h | r w | G3 h, D4 h | A3 h, E4 h | r w | D3 h, A3 h | G3 h, B3 h | A3 h, E4 h | D3 h, A3 h', 3, -10, .1, -9, .44, .02); f('D4 q, E4 q, G4 q, A4 q | B4 h, A4 h', 4, .56); f('D5 q, B4 q, A4 h | D4 dh, r q', 8, .62)
    m.line(biwa, 'D3 q, A3 q, B3 q, A3 q | G3 q, B3 q, A3 h | D3 q, G3 q, A3 q, B3 q | D3 h, A3 h', 12, -9, .22, -11, .56); f(SETOUT, 12, .7); m.line(biwa, 'D3 q, A3 q, B3 q, D4 q | G3 q, D4 q, B3 h | E3 q, B3 q, E4 q, D4 q | A3 h, E3 h', 16, -9, .22, -11, .58); f('D4 q, A4 dq, B4 e, D5 q | B4 q, A4 q, G4 h | A4 q, B4 q, D5 q, B4 q | A4 dh, r q', 16, .76)
    for b, n, d in ((12, 'D2', 15), (16, 'G2', 7), (18, 'E2', 7), (20, 'G2', 7), (22, 'A2', 7), (24, 'G2', 7), (26, 'E2', 7), (28, 'G2', 7), (30, 'A2', 7), (32, 'D2', 14)): m.add(bowed('cello', n, d, .5, 1.2, 1.8, .1), b * 4, -17 if b >= 20 else -20, -.12, -9); m.add(bowed('bass', n, d, .5, 1.2, 1.8), b * 4, -19 if b >= 20 else -23, 0, -11)
    f('D5 q, B4 q, A4 h | G4 q, A4 q, B4 h | D5 h, E5 h | B4 q, A4 dh', 20, .8); h('B4 q, G4 q, E4 h | D4 q, E4 q, G4 h | B4 h, B4 h | G4 q, E4 dh', 20, .66); f('G4 q, A4 q, B4 q, D5 q | E5 h, D5 q, B4 q | A4 q, G4 q, A4 h | B4 dh, r q', 24, .98, -4); h('D4 h, G4 h | B4 h, A4 q, G4 q | E4 h, D4 h | G4 dh, r q', 24, .7); f('D5 q, B4 q, A4 h | D4 q, E4 q, G4 q, A4 q | B4 h, A4 h | A4 dh, r q', 28, .9); h('B4 q, G4 q, E4 h | D4 h, D4 q, E4 q | G4 h, E4 h | E4 dh, r q', 28, .68)
    for b, n, d in ((20, 'D4', 8), (22, 'E4', 7), (24, 'D4', 7), (26, 'G4', 7), (28, 'D4', 7), (30, 'E4', 7)): m.add(bowed('cello', n, d, .45, 1.2, 2, .18), b * 4, -20, .32, -8)
    m.line(koto, ' | '.join(['G3 q, D4 q, G4 q, B4 q | G3 q, D4 q, A4 h | E3 q, B3 q, G4 q, B4 q | A3 q, E4 q, A4 h'] * 3), 20, -11, .1, -10, .5, .014)
    for b, v in ((12, .4), (16, .4), (20, .62), (22, .4), (24, .66), (26, .4), (28, .7), (30, .45), (32, .5)): m.add(odaiko(v), b * 4, -11, 0, -9)
    f('D5 q, B4 q, A4 h | D4 dh, r q', 33, .74); m.line(biwa, 'D3 w | r w | r q, B3 q, A3 h | D3 w | r w | G3 h, D3 h | r w | D3 w', 34, -9, .2, -10, .46, .03); m.line(koto, 'A3 h, E4 h | G3 h, D4 h | r w | D3 h, A3 h', 38, -12, .1, -9, .38, .03); f('D4 q, E4 q, G4 h | A4 dh, r q', 41, .56); m.add(bell(.45, 1), 44 * 4, -11, 0, -8)
    for b, n, d in ((1, 'D2', 13), (5, 'G2', 12), (9, 'D2', 12), (36, 'G2', 14), (40, 'D2', 14), (46, 'G2', 13), (50, 'D2', 16)): m.add(bowed('cello', n, d, .36, 3, 4, .06), b * 4, -21, .12, -8)
    for i, (b, n) in enumerate(((3, 'D4'), (7, 'A4'), (35, 'D4'), (38, 'G4'), (43, 'D4'), (49, 'A4'), (53, 'D4'))): m.add(rin(n, .36, i), b * 4 + 2, -17, -.25, -8)
    f('D5 q, B4 q, A4 h | D4 w', 47, .5, -5); f('D5 h, B4 h | A4 w | D4 w', 51, .4, -6)
    return dict(a=m.out(HALL))


@track('koto', lufs=-30, rest=70)
def kotop():
    seed(13); m = Mix(60, 16, 4, .5); m.line(koto, 'G4 q, A4 q, C5 h | D5 h, A4 h | G4 w | r w | E4 q, G4 q, A4 h | C5 q, A4 q, G4 h | r w | D4 q, E4 q, G4 h | A4 h, C5 h | D5 q, C5 q, A4 h | G4 w | r w | G3 q, D4 q, G4 h | r w', 0, -6, 0, -10, .5, .03); m.line(koto, 'G3 w | D3 h, r h | G3 w | r w | C4 w | r w | r w | r w | A3 w | r w | G3 h, D4 h', 0, -10, 0, -10, .38, .03); return dict(a=m.out(ROOM))


# ---------- short signals ----------
@track('s_victory', lufs=-22, one=1)
def s1(): seed(20); m = Mix(66, 3, 4); m.breath('r q, B4 q, A4 h | D4 w', 0, -4, 0, -5, .66); m.add(biwa('D3', 4, .5), 4.2, -8, .15, -7); return dict(a=m.out(HALL))
@track('s_whole', lufs=-23, one=1)
def s2(): seed(21); m = Mix(44, 4, 5); m.breath('D5 h, Bb4 h | A4 w | D4 w', 0, -4, 0, -4, .6, breath=1.5); return dict(a=m.out(HALL))
@track('s_wholeB', lufs=-23, one=1)
def s3(): seed(21); m = Mix(44, 4, 5); m.breath('D5 h, B4 h | A4 w | D4 w', 0, -4, 0, -4, .6, breath=1.5); return dict(a=m.out(HALL))
def single(name, rel):
    def d(f): T['j_' + name] = (f, dict(one=1, rel=rel)); return f
    return d
@single('level', -5)
def j1(): seed(30); m = Mix(72, 2, 3.5); m.line(biwa, 'D3 e, A3 e, D4 q, r h', 0, -5, .1, -9, .7, .008); m.breath('r h, B4 e, A4 e, D5 q', 0, -5, -.1, -7, .66, dict(vib=.6)); return dict(a=m.out(WOODS))
@single('fanfare', -5)
def j2(): seed(31); m = Mix(60, 2, 4.5); m.add(odaiko(.8), 0, -6, 0, -8); m.add(otsu(.7), .5, -10, -.2, -9); m.breath('r q, D5 q, B4 e, A4 e, D5 q', 0, -4, 0, -6, .72); m.line(biwa, 'D3 q, A3 q, D4 h', 0, -7, .15, -9, .66); return dict(a=m.out(WOODS))
@single('chime', -9)
def j3(): seed(32); m = Mix(96, 1, 3.); m.line(koto, 'A4 e, B4 e, D5 q, r h', 0, -5, 0, -8, .5, .01); return dict(a=m.out(WOODS))
@single('stinger', -2)
def j4(): seed(33); m = Mix(100, 1, 3.); m.add(otsu(.95), 0, -5, -.1, -8); m.add(odaiko(.9), 0, -5, 0, -9); m.add(biwa('A2', 2, .9, buzz=2), 0, -6, .1, -9); m.add(biwa('Bb2', 2, .8, buzz=2), .1, -8, .1, -9); m.add(ko(.8, 0), .5, -8, .25, -9); return dict(a=m.out(WOODS))
@single('resolve', -7)
def j5(): seed(34); m = Mix(66, 1, 3.5); m.add(biwa('D3', 3, .5), 0, -5, .1, -8); m.add(biwa('A3', 3, .36), .6, -8, .1, -8); return dict(a=m.out(WOODS))
@single('biwa', -4)
def j6(): seed(35); m = Mix(54, 2, 3.5); m.line(biwa, 'A2 e, r e, D3 e, Eb3 e, D3 h | G3 e, Eb3 e, D3 q, A2 h', 0, -4, 0, -12, .78, .02, buzz=1.6); return dict(a=m.out(ROOM))
@single('biwa2', -4)
def j7(): seed(36); m = Mix(50, 2, 3.5); m.line(biwa, 'D4 q, Bb3 e, A3 e, A3 h | r e, G3 e, Eb3 q, D3 h', 0, -4, 0, -12, .74, .02, buzz=1.6); return dict(a=m.out(ROOM))
@single('taiko', 0)
def j8(): m = Mix(60, 1, 1.); m.add(odaiko(.95), 0, -3, 0, -9); return dict(a=m.out(WOODS))
@single('gonbei', -9)
def j9():
    """a man whistling: the tune he never finishes"""
    seed(37); t = 0; out = np.zeros(int(4.2 * SR)); f0 = [hz(n) for n in ('A5', 'B5', 'A5')]; D = [.42, .42, 1.15]; L = int(sum(D) * SR); tt = np.arange(L) / SR; ed = np.cumsum([0] + D); f = np.zeros(L)
    for i, q in enumerate(f0): f[int(ed[i] * SR):int(ed[i + 1] * SR)] = q
    k = int(.05 * SR); f = np.convolve(np.pad(f, k, 'edge'), np.hanning(2 * k + 1) / np.hanning(2 * k + 1).sum(), 'valid')[:L]; f *= 2 ** ((.22 * np.sin(2 * np.pi * 5.6 * tt) * np.clip((tt - 1.1) / .4, 0, 1) + .06 * np.sin(2 * np.pi * 2.2 * tt)) / 12); ph = 2 * np.pi * np.cumsum(f) / SR; e = np.clip(tt / .05, 0, 1) * np.clip((sum(D) - tt) / .25, 0, 1) * (1 - .35 * np.exp(-np.abs(tt - ed[1]) / .02) - .35 * np.exp(-np.abs(tt - ed[2]) / .02))
    n = inst.rng.standard_normal(L); y = (np.sin(ph) + .05 * np.sin(2 * ph)) * e; nb = bp(n, 700, 2600, 1); y += .16 * nb * e + .5 * sg.lfilter([1], [1, -1.96, .97], nb * 0); return dict(a=verb(fade(y, .02, .1), WOODS, -14, 0))

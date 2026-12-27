"""Instruments built on single recorded notes: every sample is measured, tuned and bent to the pitch the score asks for."""
from lib import *
import glob, re
SEMI = dict(C=0, D=2, E=4, F=5, G=7, A=9, B=11)
def hz(n):
    if not isinstance(n, str): return float(n)
    m = re.match(r'([A-G])([#b]?)(-?\d)$', n); return 440 * 2 ** ((SEMI[m[1]] + (m[2] == '#') - (m[2] == 'b') + 12 * (int(m[3]) + 1) - 69) / 12)
_F = os.path.join(CACHE, 'f0.json'); F0 = json.load(open(_F)) if os.path.exists(_F) else {}

def keep():
    q = f'{_F}.{os.getpid()}'; json.dump(F0, open(q, 'w')); os.replace(q, _F)


def measure(x, guess=None, lo=50, hi=1400, a=.1, b=2.5):
    """steady pitch of a recording (normalised autocorrelation, median)"""
    if guess: lo, hi = guess * 2 ** (-1.4 / 12), guess * 2 ** (1.4 / 12)
    w = 4096; out = []; e0 = 0; s0 = onset(x) + int(a * SR)
    for i in range(s0, min(len(x) - 2 * w, s0 + int(b * SR)), 1200):
        s = x[i:i + 2 * w] - x[i:i + 2 * w].mean(); r = np.fft.irfft(np.conj(np.fft.rfft(s[:w], 4 * w)) * np.fft.rfft(s, 4 * w))[:w]; c = np.cumsum(np.concatenate([[0], s ** 2])); nr = 2 * r / (c[w:2 * w] - c[:w] + c[w] + 1e-12); p, q = int(SR / hi), min(w - 2, int(SR / lo) + 1); k = int(nr[p:q].argmax()) + p
        if 1 <= k < w - 1 and nr[k] > .7: d = (nr[k - 1] - nr[k + 1]) / 2 / (nr[k - 1] - 2 * nr[k] + nr[k + 1] - 1e-12); out.append(SR / (k + np.clip(d, -1, 1)))
    return float(np.median(out)) if out else None


class Set:
    """notes: list of (file, nominal Hz or None, velocity 0..1)"""
    def __init__(s, notes, maxst=7):
        s.n = []
        for p, g, v in notes:
            k = f'{p}|{g}'
            if k not in F0:
                x = load(p); F0[k] = measure(x[:SR * 6], g) or g; keep()
            if F0[k]: s.n.append((F0[k], v, p))
        s.last = {}
    def pick(s, f, v, rnd=None):
        d = min(abs(np.log2(f / n[0])) for n in s.n); L = [n for n in s.n if abs(np.log2(f / n[0])) < d + .045]; dv = min(abs(n[1] - v) for n in L); L = [n for n in L if abs(n[1] - v) < dv + .02]
        k = round(12 * np.log2(f / 440)); i = s.last.get(k, -1) + 1; s.last[k] = i; return L[i % len(L)]


def G(pat): return sorted(os.path.relpath(p, SRC) for p in glob.glob(os.path.join(SRC, pat), recursive=True))
def nm(p, rx, up=0):
    m = re.search(rx, os.path.basename(p)); q = m[1][0].upper() + m[1][1:]; return hz(q[:-1] + str(int(q[-1]) + up))
rng = np.random.default_rng(11)
def seed(k): global rng; rng = np.random.default_rng(k)

_S = {}
def S(k):
    if k in _S: return _S[k]
    if k == 'flute': r = Set([(p, nm(p, r'o ([A-G]#?\d)'), .5) for p in G('beixiao/**/*.wav') if ' B4' not in p])
    if k == 'shak': r = Set([(f'seseragi/v2/shakuhachi/shakuhachi-flute-play-486487-{i}.m4a', hz(n), .8) for i, n in ((1, 'D#4'), (3, 'A#4'), (4, 'A#4'), (5, 'C5'), (6, 'D5'), (7, 'F5'))])   # held by a player: his own breath, his own vibrato
    if k == 'horse': r = Set([(p, nm(p, r'([a-g]b?\d)_', -1), .8) for p in G('KHORSE/Samples/nail/*.wav') if re.match(r'(a|bb|b|c|db|d|eb|e)[34]_', os.path.basename(p).replace('b3', 'b3'))])
    if k == 'koto': r = Set([(p, nm(p, r'^([A-G]#?\d)', 1), dict(mf=.35, f=.65, ff=.95)[re.search(r'_(mf|f|ff)_', p)[1]]) for p in G('VCSL/Chordophones/Zithers/Dan Tranh/Normal/*.wav') if re.search(r'^[A-G]#?\d_(mf|f|ff)_', os.path.basename(p))])
    if k == 'strum': r = Set([(p, nm(p, r'Main_([A-G]#?\d)', 1), int(re.search(r'vl(\d)', p)[1]) / 3 - .05) for p in G('VCSL/**/Strumstick_*Main*.wav')])
    if k == 'cith': r = Set([(p, nm(p, r'cithara_([a-g]b?\d)'), .8) for p in G('CITH/Samples/nail/*.wav')])
    if k == 'cithf': r = Set([(p, nm(p, r'cithara_([a-g]b?\d)'), .8) for p in G('CITH/Samples/finger/*.wav')])
    if k == 'banjo': r = Set([(p, None, .7) for p in G('GANJO/Common/*Common - *.wav')])
    if k == 'bass': r = Set([(p, nm(p, r'SusNV_([A-G]#?\d)', 1), .3 if '_v1' in p else .8) for p in G('VSCO2/Strings/Solo Contrabass/SusNV/*.wav')])
    if k == 'cello': r = Set([(p, nm(p, r'^([A-G]b?\d)', 1), dict(p=.2, mp=.4, mf=.6, f=.9)[re.search(r'_(p|mp|mf|f)_', p)[1]]) for p in G('KCELLO/Samples/sus/*_[df]*.wav') if re.search(r'_(p|mp|mf|f)_[dg]', p) and not re.match(r'(A4|C5|Gb4)', os.path.basename(p))])
    if k == 'erhu': r = Set([(p, nm(p, r'erhu_([a-g]b?\d)', -1), .6) for p in G('ERHU/Samples/sus/*.wav')])
    if k == 'reed': r = Set([(p, nm(p, r'_([A-G]\d)', 1), .5) for p in G('VCSL/**/Harmonica*/Sustains/Normal/*.wav')])
    _S[k] = r; return r


# ---------- plucked ----------
def curve(n, pts):
    """pitch curve in semitones from (seconds, semitones) points"""
    t = np.arange(n) / SR; return np.interp(t, [p[0] for p in pts], [p[1] for p in pts])
def play(set_, f, v, n, bend=None, st0=0):
    """n samples of the nearest note, moved to f"""
    f0, _, p = S(set_).pick(f, v); x = load(p); k = onset(x, .12); x = x[max(0, k - 96):]; r = f / f0
    ratio = r * 2 ** (curve(n, bend) / 12) if bend else np.full(n, r)
    if r > 1.05: x = lp(x, min(22000, SR / 2 / r), 4)
    y = warp(x, ratio); return y[:n]


def knock(v, f=900):  # plectrum against the wooden body
    p = 'VCSL/Idiophones/Struck Idiophones/Woodblock/wood_click3_vl1.wav'; x = load(p); x = x[onset(x):][:int(.06 * SR)]; return fade(lp(hp(pitch(x, -14), 180), f * 2.4), .0003, .04) * v


def biwa(n, dur, v=.7, bend=None, buzz=1., damp=None):
    f = hz(n); L = int(min(dur + 1.2, 5) * SR); b0 = [(0, .35 * v), (.05, .08), (.25, 0)]; b = b0 if not bend else bend
    a = play('strum' if f < 400 else 'cith', f, v, L, b); k = play('koto', f, v, L, b); a, k = norm(a), norm(k); m = min(len(a), len(k)); y = a[:m] * .8 + lp(k[:m], 3800, 1) * .5
    if f < 180: y = mix((y, 0), (play('koto', f, .4, m, b)[:m] * 1.1, -4))
    if f < 150: h = norm(play('horse', f, v, m)); h = fade(h, .0005, .1); y[:len(h)] += lp(h, 3200) * .75   # a real low string under the plectrum
    y = decay(y, (3.6 if f < 170 else 2.8 if f < 300 else 2.1) * (1.5 if dur > 1.4 else 1)); z = hp(np.tanh(y * 9), 1500, 2); z = lp(peq(z, 2600, 5, 1.2), 6500); y = y + buzz * .055 * z * np.minimum(1, np.arange(m) / (.02 * SR))
    y = shelf(y, 5200, -7); y = peq(y, 420, 2.5, 1.); kn = knock(.55 * v + .1); y[:len(kn)] += kn
    if damp or dur < 1.2: d = int((damp or dur) * SR); y = fade(y[:d + int(.09 * SR)], .0005, .09)
    return fade(y, .0005, .3) * v


def koto(n, dur, v=.6, bend=None):
    f = hz(n); L = int(min(dur + 2.5, 6) * SR); y = norm(play('koto', f, v, L, bend or [(0, .12 * v), (.04, 0)])); y = shelf(y, 4500, -5 * (1 - v)); return fade(y, .0005, .8) * v


def sham(n, dur, v=.7, bend=None):
    f = hz(n); L = int(min(dur + .35, 1.6) * SR); b = bend or [(0, .25), (.03, 0)]; a = norm(play('banjo', f, v, L, b)); c = norm(play('strum', f, v, L, b)); q = norm(play('cith', f, v, L, b)) if f > 320 else c; m = min(len(a), len(c), len(q)); a = decay(hp(a[:m], 700), .16)   # the skin gives the click, the strings give the note
    y = a * .75 + c[:m] + (.55 * q[:m] if f > 320 else 0); y = decay(y, 1.5 if f < 350 else 1.15); y = peq(hp(y, 120), 1500, 4, .8); z = lp(hp(np.tanh(y * 6), 1800), 7000); y = y + .05 * z; sk = load('VCSL/Membranophones/Struck Membranophones/Frame Drum/HDrumS_HitMuted_v2_rr1_Sum.wav'); sk = fade(hp(pitch(norm(sk[onset(sk):][:int(.07 * SR)]), 5), 300), .0003, .04); y[:len(sk)] += sk * .3 * v; return fade(y, .0005, .12) * v


# ---------- bowed, blown ----------
def bowed(set_, n, dur, v=.5, att=.25, rel=.5, vib=0., sw=None):
    f = hz(n); L = int((dur + rel) * SR); t = np.arange(L) / SR; b = [(0, 0), (9, 0)]; f0, _, p = S(set_).pick(f, v); x = load(p); x = x[max(0, onset(x, .05) - 200):]; r = f / f0; need = int(L * r) + 4
    if need > len(x) - SR // 2:  # long note: overlap the steady middle
        a, c = int(.8 * SR), int(len(x) * .82); seg = x[a:c]; out = x[:c].copy(); xf = int(.35 * SR); w = np.linspace(0, 1, xf)
        while len(out) < need: out[-xf:] = out[-xf:] * np.sqrt(1 - w) + seg[:xf] * np.sqrt(w); out = np.concatenate([out, seg[xf:]])
        x = out
    vb = vib * np.sin(2 * np.pi * np.cumsum(4.6 + .3 * np.sin(t * 1.3)) / SR) * np.clip((t - .7) / .8, 0, 1); y = warp(x, r * 2 ** (vb / 12))[:L]; y = y / (np.percentile(np.abs(y), 99) + 1e-9); e = np.minimum(1, t[:len(y)] / att) ** 1.3 * np.clip((dur + rel - t[:len(y)]) / rel, 0, 1) ** 1.5
    if sw: e = e * np.interp(t[:len(y)] / dur, [0, .5, 1], sw)
    return y * e * v


def flute(notes, breath=1., bright=1., vib=1.):
    """One breath: [(note, start s, length s, level 0..1, {scoop, vib, fall, grace})]. Notes that touch are slurred. Returns (signal, start offset s)"""
    t0 = notes[0][1]; end = max(a + d for _, a, d, *_ in notes); pk = rng.uniform(.45, .68); lo0, lo1 = rng.uniform(5, 8), rng.uniform(8, 12); long_ = end - t0; arch = lambda u: db(-(lo0 * np.clip((pk - u) / pk, 0, 1) ** 1.5 + lo1 * np.clip((u - pk) / (1 - pk), 0, 1) ** 1.6) * min(1, long_ / 4)); N = int((end - t0 + 1.2) * SR); out = np.zeros(N)
    for i, (n, a, d, v, *o) in enumerate(notes):
        o = o[0] if o else {}; f = hz(n); prev = notes[i - 1] if i and notes[i - 1][1] + notes[i - 1][2] > a - .03 else None; nxt = notes[i + 1] if i + 1 < len(notes) and a + d > notes[i + 1][1] - .03 else None
        rel = .07 if nxt else o.get('rel', .22); L = int((d + rel) * SR); t = np.arange(L) / SR; real = d > .85 and not (prev and d < 1.6) and v > .42 and rng.random() < .62 and any(abs(12 * np.log2(f / q[0])) < 2.6 for q in S('shak').n)
        if real: L_ = [q for q in S('shak').n if abs(12 * np.log2(f / q[0])) < 2.6]; f0, _, p = L_[rng.integers(len(L_))]
        else: d0 = min(abs(np.log2(f / q[0])) for q in S('flute').n); L_ = [q for q in S('flute').n if abs(np.log2(f / q[0])) < max(d0 + .01, .19)]; f0, _, p = L_[rng.integers(len(L_))]   # any neighbour of the pitch may answer
        x = load(p); x = shelf(peq(hp(x, 180), 3000, -3, .7), 6000, 4) if real else x; on = 0 if real else onset(x, .1)
        x = x[max(0, on - int(.02 * SR)):] if not prev else x[on + int(rng.uniform(.4, .9) * SR):] if not real else x[int(.12 * SR):]; st = np.zeros(L)
        if prev: g = .055; st += np.clip(12 * np.log2(hz(prev[0]) / f), -5, 5) * np.exp(-t / g * 1.6) * .8
        else: st += -o.get('scoop', .9) * rng.choice([0, .25, .7, 1.1, 1.35]) * np.exp(-t / rng.uniform(.035, .09))
        vd = o.get('vib', 1.) * vib * (0 if real else rng.uniform(.8, 1.5) if rng.random() < .55 else .08); v0 = max(.4, d * rng.uniform(.25, .6)); k = np.clip((t - v0) / rng.uniform(.5, 1.2), 0, 1); rate = rng.uniform(3.4, 4.6) + rng.uniform(-.4, 1.2) * k + .25 * np.sin(t * 1.7 + i); ph = np.cumsum(rate) / SR * 2 * np.pi; st += .2 * vd * k * np.sin(ph) + .035 * np.sin(t * 2.3 + i * 2) ; am = 1 + .16 * vd * k * np.sin(ph - .6)
        fall = o.get('fall', .0 if nxt else .35) * rng.uniform(.1, 1.6); q = np.clip((t - (d - .06)) / (rel + .06), 0, 1); st -= fall * q ** 1.4 * 2
        need = int(np.sum(f / f0 * 2 ** (st / 12))) + 8
        if need > len(x) - int(.5 * SR):
            c = len(x) - int((.25 if real else .7) * SR); s = int((.35 if real else 1.2) * SR); xf = int(.3 * SR); w = np.linspace(0, 1, xf); y = x[:c].copy()
            while len(y) < need: y[-xf:] = y[-xf:] * np.sqrt(1 - w) + x[s:s + xf] * np.sqrt(w); y = np.concatenate([y, x[s + xf:c]])
            x = y
        y = warp(x, f / f0 * 2 ** (st / 12))[:L]; y = np.pad(y, (0, L - len(y))); y = y / (np.percentile(np.abs(y[:max(2000, int(d * SR))]), 97) + 1e-9)
        sw = o.get('sw', [rng.uniform(.5, .85), 1, rng.uniform(.55, .85)] if d > 1.1 else [.85, 1, .8]); e = np.interp(t / d, [0, rng.uniform(.25, .65), 1], sw) * am * arch((a - t0 + t) / long_); e *= np.clip(t / (.06 if prev else o.get('att', .09)), 0, 1) ** 1.2 * np.clip((d + rel - t) / rel, 0, 1) ** 1.4
        lv = v * e; soft = lp(y, 1900, 1); mixb = np.clip(lv * 1.25 * bright, 0, 1); y = (soft * (1 - mixb) + y * mixb) * lv   # louder is also brighter
        br = rng.standard_normal(L); br = bp(br, 1100, 8000, 1) + .9 * bp(br, f * .96, f * 1.06, 1); en = np.clip(t / .05, 0, 1) * np.exp(-t / .12) * (0 if prev else 1.) + .22 + .25 * q; y += br * (.02 if real else .055) * breath * en * lv ** .6 * np.clip((d + rel - t) / rel, 0, 1)
        s = int((a - t0) * SR); out[s:s + L] += y[:max(0, N - s)][:L]
    return hp(shelf(out, 7000, -2), 160), t0


# ---------- struck ----------
def hit(p, v=1., st=0, dec=None, a=0, L=4.): x = load(p); x = norm(x[max(0, onset(x, .15) - 48):][:int(L * SR)]); x = pitch(x, st) if st else x; x = decay(x, dec) if dec else x; return fade(x, .0005, .1) * v
_BD = 'VSCO2/VSCO 1 Percussion/drums/bass/'; _GI = 'VSCO2/VSCO 1 Percussion/drums/other/ethnic/giant/'; _TE = 'VSCO2/VSCO 1 Percussion/drums/tenor/'
def odaiko(v=.8, st=-2):
    f = _BD + ('bdrum_fff_1' if v > .85 else 'bdrum_ff_1' if v > .65 else 'bdrum_f_2' if v > .45 else 'bdrum_mp_1') + '.wav'; a = hit(f, 1, st, 3.2); b = hit(_GI + 'mallet/EthnicLargeMallet_hit_' + ('ff_1' if v > .6 else 'mf_1') + '.wav', 1, -3, 1.6); return shelf(peq(hp(mix((a, 0), (b, -5)), 32), 75, 2, 1), 3000, -3 + 5 * (v - .5)) * v
def djima(v=.6): return hit(_BD + ('bdrum_muted_ff_1' if v > .6 else 'bdrum_muted_mf_1' if v > .4 else 'bdrum_muted_mp_1') + '.wav', v, 0, 1.)   # damped low drum
def shime(v=.6, i=0):
    r = G('VCSL/**/Snare Drum, Rope Tension/Hi/*.wav'); r = [p for p in r if re.search('(?i)hit|center|stick|main', p)] or r; x = hit(r[(i * 3 + int(v * 7)) % len(r)], 1, 4, .28, L=.5); y = hit(_TE + 'x', 1) if 0 else None; return hp(peq(x, 900, 4), 250) * v
def ko(v=.6, i=0, kind='pon'):
    """kotsuzumi: the skin speaks after the stroke and bends up, then settles"""
    x = load(_GI + 'hand/EthnicLargeHand_hit_' + ('ff_1', 'f_1', 'f_2', 'ff_2')[i % 4] + '.wav'); x = norm(x[max(0, onset(x) - 48):][:int(1.4 * SR)]); n = int(.75 * SR); b = [(0, 7.5), (.05, 9.2), (.22, 8.2), (.75, 7.6)] if kind == 'pon' else [(0, 13), (.2, 13)]; y = warp(x, 2 ** (curve(n, b) / 12)); y = decay(y, .85 if kind == 'pon' else .22); return fade(peq(hp(y, 150), 420 if kind == 'pon' else 1100, 5, 1.2), .001, .1) * v
def otsu(v=.8, i=0):
    a = few_(hit('VCSL/Idiophones/Struck Idiophones/Slapstick/slapstick_rr%d.wav' % (1 + i % 2), 1), .1); r = hit(_GI + f'EthnicLargeStick_rimshot_{1 + i // 2 % 2}.wav', 1, 2.4 + .9 * (i % 3), .4, L=.4); b = hit(_GI + 'hand/EthnicLargeHand_hit_' + ('ff_1', 'f_1', 'ff_2', 'f_2')[i % 4] + '.wav', 1, 6.5 + .5 * (i % 2), .4, L=.4)
    return lp(hp(mix((a, -9), (r, 0), (b, -4)), 180), 4200, 1) * v   # dry and hard, but the top belongs to the blades
def few_(x, s): return fade(x[:int(s * SR)], .0005, s * .6)
def rin(n, v=.4, i=0):   # a bowl that is still sounding when the flute has stopped
    p, f0 = (('seseragi/v2/singingBowl/tibetan-singing-bowl-1-707797.m4a', None), ('seseragi/v2/singingBowl/singing-bowl-strike-879800.m4a', None))[i % 2]; x = load(p); k = p + '|low'
    if k not in F0: X = np.abs(np.fft.rfft(x[onset(x) + SR // 2:][:4 * SR], 1 << 19)); fr = np.fft.rfftfreq(1 << 19, 1 / SR); F0[k] = float(fr[X.argmax()]); keep()
    st = 12 * np.log2(hz(n) / F0[k]); st = (st + 6) % 12 - 6; return fade(lp(pitch(norm(x[max(0, onset(x) - 200):]), st), 5000), .004, 2.5) * v
def fdrum(v=.5, i=0, big=True): L = G(f"VCSL/**/Frame Drum/HDrum{'L' if big else 'S'}_Hit_v*.wav"); return hit(L[i % len(L)], v, -1 if big else 0, 1.6)
def kane(v=.4, i=0): L = G('VCSL/**/Finger Cymbals/*.wav') ; return hit(L[i % len(L)], v, -7, .5)
def clap(v=.4, i=0): return hit('VCSL/Idiophones/Struck Idiophones/Slapstick/slapstick_rr%d.wav' % (1 + i % 2), v, -4 + (i % 3) * .5, .25)
def wood(v=.4, i=0): L = G('VCSL/**/Claves/*.wav'); return hit(L[i % len(L)], v, -5, .3)
def bell(v=.5, i=0): return hit(('seseragi/v2/bells/montbell-bonsh-von-japan-397352.m4a', 'seseragi/v2/bells/temple-bell-002-668647.m4a')[i], v, (0, 0)[i], None, L=14)
def suzu(v=.3): return fade(hp(load('seseragi/v2/shrine/japan-kashiwa-shrine-ringing-small-bells-364846-1.m4a'), 900), .1, 1.) * v
def bowmetal(v=.3, i=0): L = G('VCSL/**/Suspended Cymbal 1/susCymb1_bow_*.wav'); x = load(L[i % len(L)]); return fade(lp(norm(pitch(x[:SR * 8], -5)), 3800), .5, 2) * v


# ---------- one scale for all: at level .7 every instrument measures -20 LUFS (400 ms), so gains in the score can be compared ----------
_G = {}
def cal(name, f, ref):
    def g(*a, **k):
        if name not in _G: r = ref(f); r = r[0] if isinstance(r, tuple) else r; _G[name] = db(-20 - loud(r))
        y = f(*a, **k); return (y[0] * _G[name], y[1]) if isinstance(y, tuple) else y * _G[name]
    g.__name__ = name; g.__code_names__ = f.__code__.co_varnames[:f.__code__.co_argcount]; return g
for _n, _r in dict(biwa=lambda f: f('A3', 1.5, .7), koto=lambda f: f('A4', 1.5, .7), sham=lambda f: f('D5', .4, .7), flute=lambda f: f([('A4', 0, 2., .7)]), odaiko=lambda f: f(.7), djima=lambda f: f(.7), shime=lambda f: f(.7), ko=lambda f: f(.7), otsu=lambda f: f(.7), fdrum=lambda f: f(.7), kane=lambda f: f(.7), clap=lambda f: f(.7), wood=lambda f: f(.7), bell=lambda f: f(.7), suzu=lambda f: f(.7), rin=lambda f: f('A4', .7), bowmetal=lambda f: f(.7)).items(): globals()[_n] = cal(_n, globals()[_n], _r)
_bow = bowed; _bg = {}
def bowed(set_, *a, **k):
    if set_ not in _bg: _bg[set_] = db(-20 - loud(_bow(set_, dict(bass='D2', cello='A2', reed='A5', erhu='A4').get(set_), 3., .7)))
    return _bow(set_, *a, **k) * _bg[set_]

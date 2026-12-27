"""Long, unremarkable stereo loops: the air of a place. Anything a listener could recognise belongs to the one-shots in sfx, not here."""
from lib import *
B = {}
def bed(name, ch=2, kbps=64):
    def d(f): B[name] = (f, ch, kbps); return f
    return d
MO = 'MOLEN/content/sounds/audio/'; SE = 'seseragi/v2/'; HU = 'HUSH/audio/'; PK = 'ZUU8/park-ambiences/park_ambience_'
def st(p, a=0, b=None): return load(p, 2, a, b)
def even(x, amt=.7, w=3.):
    """level out slow swells so that the loop has no landmark"""
    e = np.sqrt(np.maximum(1e-12, sg.sosfiltfilt(sg.butter(1, 1 / w / (SR / 2), output='sos'), (x ** 2).mean(1)))); return x * ((np.median(e) / np.maximum(e, np.median(e) * .05)) ** amt)[:, None]
def tame(x, k=3.2):
    """push single clicks and cracks down to the level of their surroundings"""
    w = int(.01 * SR); n = len(x) // w; p = np.abs(x[:n * w]).max(1).reshape(n, w).max(1); from scipy.ndimage import median_filter; m = median_filter(p, 61); g = np.minimum(1, k * m / np.maximum(p, 1e-9)); g = np.interp(np.arange(len(x)), (np.arange(n) + .5) * w, g); return x * g[:, None]
def longer(x, sec, xf=3.):
    """extend with itself, starting elsewhere each time, equal-power seams"""
    r = np.random.default_rng(3); f = int(xf * SR); y = x.copy(); w = np.linspace(0, 1, f)[:, None]
    while len(y) < sec * SR + f:
        s = r.integers(0, max(1, len(x) // 3)); z = x[s:]
        if r.random() < .5: z = z[:, ::-1]
        y[-f:] = y[-f:] * np.cos(w * np.pi / 2) + z[:f] * np.sin(w * np.pi / 2); y = np.concatenate([y, z[f:]])
    return y[:int(sec * SR) + f]
def loop(x, sec, xf=3.):
    f = int(xf * SR); n = int(sec * SR); x = longer(x, sec, xf)[:n + f]; w = np.linspace(0, 1, f)[:, None]; y = x[:n].copy(); y[:f] = x[:f] * np.sin(w * np.pi / 2) + x[n:n + f] * np.cos(w * np.pi / 2); return y
def slow(n, a, per, seed=0): r = np.random.default_rng(seed); t = np.arange(n) / SR; k = np.maximum(1, np.round(n / SR / (per * np.array([1, .61, .37])))); return (1 + a * sum(np.sin(2 * np.pi * q * t / (n / SR) + r.uniform(0, 6)) for q in k) / 3)[:, None]

@bed('cedar')
def _(): x = loop(even(hp(st(MO + 'world/wind-conifer-670307.mp3'), 90)), 45.); y = loop(even(hp(st(SE + 'wind/wind-2-390740.m4a'), 120)), 45.); return (x + .55 * y) * slow(len(x), .5, 15, 1)
@bed('wind')
def _(): x = loop(even(tame(hp(st('ZUU8/storm-arwen-2022/storm_arwen_2022.flac', 20, 110), 70)), .55), 57.); y = loop(even(lp(hp(st(MO + 'world/wind-global-574550.mp3'), 180), 3500)), 57.); return (x + .3 * y) * slow(len(x), .55, 19, 2)
@bed('leaves')
def _(): x = loop(even(tame(hp(st(SE + 'leaves/autumn-wind-and-dry-leaves-457318.m4a'), 500, 3), 5), .6), 39.); y = loop(even(hp(st(MO + 'world/wind-grass-0908.mp3'), 400)), 39.); return (x + .5 * y * np.sqrt((x ** 2).mean() / (y ** 2).mean())) * slow(len(x), .6, 13, 3)
@bed('brook')
def _(): return loop(hp(st(HU + 'stream-brook.mp3'), 150), 37.)
@bed('river')
def _(): return loop(hp(st(PK + 'river.wav', 30, 120), 80), 31.)
@bed('fall', kbps=72)
def _():
    n = 33.; a = loop(warp(st(MO + 'world/river-global-637959.mp3'), .62), n); b = loop(warp(st(PK + 'river.wav', 100, 150), .5), n); c_ = loop(hp(st(HU + 'rain-heavy.mp3'), 1800), n); q = lambda x: x / np.sqrt((x ** 2).mean()); return hp(q(a) + .8 * q(b) + .32 * q(c_), 60) * slow(int(n * SR), .12, 9, 4)
@bed('rumble', 1, 40)
def _(): x = loop(warp(st(PK + 'river.wav', 150, 175), .3), 29.); return lp(hp(x, 38), 190, 3)
@bed('rain')
def _(): n = 43.; a = loop(tame(hp(st(HU + 'rain-light.mp3'), 160)), n); b = loop(hp(st('npm_com.mavrodiev.asset-library/package/Sounds/Soundscape/Mid/Mid-Rain-On-Canopy.ogg'), 160), n); q = lambda x: x / np.sqrt((x ** 2).mean()); return q(a) + .8 * q(b)
@bed('rainroof', 2, 56)
def _(): return lp(loop(hp(st(HU + 'rain-roof-light-2.mp3'), 90), 35.), 3200, 1)
@bed('fire', 1, 56)
def _(): n = 31.; a = loop(hp(st(HU + 'fire-camp-crackle.mp3'), 140), n); b = loop(hp(st(SE + 'fire/campfire-02-729396.m4a'), 90), n); q = lambda x: x / np.sqrt((x ** 2).mean()); return q(a) + .8 * q(b)
@bed('hearth', 1, 48)
def _(): return loop(tame(lp(hp(st(HU + 'fire-hearth.mp3'), 120), 7000), 6), 41.)
@bed('night', 2, 56)
def _():  # late in the year: few insects, slow, and mostly air
    n = 47.; a = loop(warp(hp(st(HU + 'crickets-single.mp3'), 2500, 4), .82), n); b = loop(hp(st(MO + 'world/night-japan-364860.mp3'), 1900, 3), n); w = loop(even(lp(hp(st(MO + 'world/wind-conifer-670307.mp3'), 120), 900)), n); q = lambda x: x / np.sqrt((x ** 2).mean()); return .5 * q(a) + .12 * q(b) + 1.1 * q(w)
@bed('crowd', 2, 56)
def _():  # voices without words: two layers of the same street, slowed differently, with the consonants taken away
    n = 49.; a = loop(even(hp(st(MO + 'world/crowd-global-451600.mp3'), 220)), n); b = loop(even(warp(hp(st(MO + 'world/crowd-global-451600.mp3'), 220)[:, ::-1], .89)), n); g = loop(tame(hp(st(SE + 'footsteps/crowd-walking-on-gravel-towards-temple-473792.m4a'), 300)), n); q = lambda x: x / np.sqrt((x ** 2).mean()); return lp(q(a) + .8 * q(b), 2300, 2) + .3 * q(g)
@bed('cave', 2, 40)
def _(): n = 41.; a = loop(even(st(SE + 'wind/soft-wind-459977.m4a', 6, 30), .9), n); b = loop(even(lp(hp(st('ZUU8/storm-arwen-2022/storm_arwen_2022.flac', 60, 100), 45), 260)), n); q = lambda x: x / np.sqrt((x ** 2).mean()); c_ = loop(even(peq(peq(hp(lp(warp(st(MO + 'world/wind-conifer-670307.mp3'), .7), 3400), 480), 820, 7, 3), 1500, 5, 3), .9), n); return lp(q(a) * .6 + q(b), 420, 2) * slow(int(n * SR), .3, 14, 5) + .5 * q(c_) * slow(int(n * SR), .45, 10, 6)   # the air in the shafts: the part a telephone can play
@bed('spring')
def _(): n = 47.; a = loop(even(hp(st('npm_com.mavrodiev.asset-library/package/Sounds/Soundscape/Bed/Bed-Forest-Birds-Wind.ogg'), 200)), n); b = loop(even(hp(st(PK + 'birds.wav', 40, 130), 900)), n); q = lambda x: x / np.sqrt((x ** 2).mean()); return q(a) + .5 * q(b)
@bed('kettle', 1, 40)
def _(): x = tame(even(lp(hp(st('ZUU6/teapot-sounds/boiling.wav', 60, 120), 180), 5500), .9, 1.2), 2.2); return np.roll(loop(x, 27.), int(9 * SR), 0)

def run(n):
    USED.clear(); f, ch, kb = B[n]; x = f(); x = hp(x, 32); 
    if ch == 1 and x.ndim > 1: x = x.mean(1)
    l = lufs(x); x = x * db(-24 - l); x = limit(x, -1.5); return n, x.astype(np.float32), kb, sorted(USED)
if __name__ == '__main__':
    import sys, pickle; from concurrent.futures import ProcessPoolExecutor; os.makedirs(sys.argv[1], exist_ok=True)
    with ProcessPoolExecutor(4) as ex:
        for n, x, kb, u in ex.map(run, sys.argv[2:] or list(B)):
            pickle.dump((n, x, kb, u), open(f'{sys.argv[1]}/{n}.pkl', 'wb')); m = x if x.ndim == 1 else x.mean(1); w = SR // 2; e = 10 * np.log10((m[:len(m) // w * w].reshape(-1, w) ** 2).mean(1) + 1e-12); s = 10 * np.log10((m[-w // 5:] ** 2).mean() / (m[:w // 5] ** 2).mean()); p = np.abs(m[:len(m) // 480 * 480]).reshape(-1, 480).max(1); print(f'{n:9s} {len(x) / SR:.0f}s spread {e.std():.1f} dB, seam {s:+.1f} dB, crest {20 * np.log10(p.max() / np.median(p)):.0f} dB, LUFS {lufs(x.astype(float)):.1f}')

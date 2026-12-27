"""Small audio toolbox for the sound build: load, cut, filter, bend, layer, measure, encode. Everything is mono or stereo float at 48 kHz."""
import os, subprocess, json, hashlib
import numpy as np
from scipy import signal as sg

SR = 48000
SRC = os.environ.get('SND_SRC', '/tmp/claude-0/s/687890633283/scratchpad/snd/src')
CACHE = os.environ.get('SND_CACHE', '/tmp/claude-0/s/687890633283/scratchpad/snd/cache')
os.makedirs(CACHE, exist_ok=True)
USED = set()


def db(x): return 10 ** (x / 20)


def load(path, ch=1, a=None, b=None):
    """decode any file at 48 kHz; a, b cut in seconds"""
    p = path if path.startswith('/') else os.path.join(SRC, path); USED.add(os.path.relpath(p, SRC))
    key = os.path.join(CACHE, hashlib.md5(f'{p}|{ch}'.encode()).hexdigest() + '.npy')
    if not os.path.exists(key):
        r = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True)
        x = np.frombuffer(r.stdout, np.float32); x = x.reshape(-1, ch) if ch > 1 else x; q = f'{key}.{os.getpid()}.npy'; np.save(q, x); os.replace(q, key)
    x = np.load(key, mmap_mode='r')
    return np.array(x[int((a or 0) * SR): int(b * SR) if b else None], dtype=np.float64)


def filt(x, kind, f, order=2):
    f = np.array(f, float) / (SR / 2); return sg.sosfilt(sg.butter(order, np.clip(f, 1e-4, .999), kind, output='sos'), x, axis=0)


def hp(x, f, o=2): return filt(x, 'highpass', f, o)
def lp(x, f, o=2): return filt(x, 'lowpass', f, o)
def bp(x, a, b, o=2): return hp(lp(x, b, o), a, o)


def peq(x, f, g, q=1.):
    A = 10 ** (g / 40); w = 2 * np.pi * f / SR; al = np.sin(w) / 2 / q; c = np.cos(w)
    b = np.array([1 + al * A, -2 * c, 1 - al * A]); a = np.array([1 + al / A, -2 * c, 1 - al / A]); return sg.lfilter(b / a[0], a / a[0], x, axis=0)


def shelf(x, f, g, high=True):
    A = 10 ** (g / 40); w = 2 * np.pi * f / SR; c = np.cos(w); s = np.sin(w); al = s / 2 * np.sqrt(2); k = 2 * np.sqrt(A) * al; q = 1 if high else -1
    b = np.array([A * ((A + 1) + q * (A - 1) * c + k), -2 * q * A * ((A - 1) + q * (A + 1) * c), A * ((A + 1) + q * (A - 1) * c - k)])
    a = np.array([(A + 1) - q * (A - 1) * c + k, 2 * q * ((A - 1) - q * (A + 1) * c), (A + 1) - q * (A - 1) * c - k]); return sg.lfilter(b / a[0], a / a[0], x, axis=0)


def warp(x, ratio):
    """resample along a time-varying speed; ratio is a number or a curve over the output"""
    n = len(x)
    if np.isscalar(ratio):
        pos = np.arange(0, n - 1, ratio)
    else:
        pos = np.concatenate([[0], np.cumsum(ratio)[:-1]]); pos = pos[pos < n - 2]
    i = pos.astype(int); f = pos - i; g = lambda k: x[np.clip(i + k, 0, n - 1)]
    if x.ndim > 1: f = f[:, None]
    a, b, c, d = g(-1), g(0), g(1), g(2); return b + .5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)))  # Catmull-Rom


def pitch(x, st):
    r = 2 ** (st / 12); return warp(lp(x, SR / 2 / r * .95, 6) if r > 1.02 else x, r)


def fade(x, a=.002, b=.02):
    x = x.copy(); na, nb = min(len(x), int(a * SR)), min(len(x), int(b * SR)); s = (slice(None), None) if x.ndim > 1 else slice(None)
    if na: x[:na] *= (.5 - .5 * np.cos(np.pi * np.arange(na) / na))[s]
    if nb: x[-nb:] *= (.5 + .5 * np.cos(np.pi * np.arange(nb) / nb))[s]
    return x


def decay(x, t, start=0.):
    """extra exponential decay: -60 dB after t seconds"""
    e = np.arange(len(x)) / SR; g = 10 ** (-3 * np.maximum(0, e - start) / t); return x * (g[:, None] if x.ndim > 1 else g)


def env(x): return np.sqrt(sg.sosfiltfilt(sg.butter(2, 60 / (SR / 2), output='sos'), (x if x.ndim == 1 else x.mean(1)) ** 2).clip(1e-14))


def trim(x, thr=-45, pre=.003, post=.03):
    e = np.abs(x) if x.ndim == 1 else np.abs(x).max(1); e = np.maximum.reduceat(e, np.arange(0, len(e), 48)); k = np.nonzero(e > e.max() * db(thr))[0]
    return x[max(0, k[0] * 48 - int(pre * SR)): min(len(x), k[-1] * 48 + int(post * SR))] if len(k) else x


def onset(x, thr=.25):
    """samples until the first strong rise"""
    e = np.abs(x) if x.ndim == 1 else np.abs(x).max(1); e = np.maximum.reduceat(e, np.arange(0, len(e), 24)); return int(np.argmax(e > e.max() * thr)) * 24


def mix(*layers):
    """(signal, gain dB, offset s) ..."""
    L = [(np.asarray(l[0]), db(l[1]), int((l[2] if len(l) > 2 else 0) * SR)) for l in layers]; n = max(len(x) + max(0, o) for x, _, o in L); st = any(x.ndim > 1 for x, *_ in L); y = np.zeros((n, 2) if st else n)
    for x, g, o in L:
        if o < 0: x = x[-o:]; o = 0
        if st and x.ndim == 1: x = np.stack([x, x], 1)
        y[o:o + len(x)] += x * g
    return y


def norm(x, peak=-1.): m = np.abs(x).max(); return x * (db(peak) / m) if m > 0 else x


def kweight(x):
    b1 = [1.53512485958697, -2.69169618940638, 1.19839281085285]; a1 = [1, -1.69065929318241, .73248077421585]; b2 = [1, -2, 1]; a2 = [1, -1.99004745483398, .99007225036621]
    return sg.lfilter(b2, a2, sg.lfilter(b1, a1, x, axis=0), axis=0)


def loud(x, win=.4):
    """loudest 400 ms, LUFS momentary; a mono file is heard from both speakers"""
    k = kweight(np.pad(x, [(0, int(win * SR))] + ([(0, 0)] if x.ndim > 1 else []))) ** 2; k = k.sum(1) if k.ndim > 1 else 2 * k; c = np.cumsum(np.concatenate([[0], k])); w = int(win * SR); m = (c[w:] - c[:-w]).max() / w; return -.691 + 10 * np.log10(max(m, 1e-12))


def lufs(x):
    """integrated loudness with gates"""
    k = kweight(x) ** 2; k = k.sum(1) if k.ndim > 1 else 2 * k; w, h = int(.4 * SR), int(.1 * SR); c = np.cumsum(np.concatenate([[0], k])); i = np.arange(0, max(1, len(k) - w), h); p = (c[np.minimum(i + w, len(k))] - c[i]) / w
    l = -.691 + 10 * np.log10(p + 1e-12); q = p[l > -70]
    if not len(q): return -99
    r = -.691 + 10 * np.log10(q.mean()) - 10; q = p[(l > -70) & (l > r)]; return -.691 + 10 * np.log10(q.mean())


def limit(x, ceil=-1., look=.0015, rel=.05):
    """look-ahead peak limiter"""
    c = db(ceil); a = np.abs(x) if x.ndim == 1 else np.abs(x).max(1); g = np.minimum(1, c / np.maximum(a, 1e-9))
    if g.min() >= 1: return x
    n = int(look * SR); from scipy.ndimage import minimum_filter1d; g = minimum_filter1d(g, 2 * n + 1); k = np.exp(-1 / (rel * SR)); s = np.empty_like(g); v = 1.
    # release: fast fall, slow rise
    gl = g.tolist(); out = [0.] * len(gl)
    for i, q in enumerate(gl):
        v = q if q < v else 1 - (1 - v) * k if 1 - (1 - v) * k < q else q; out[i] = v
    s = np.convolve(np.array(out), np.hanning(2 * n + 1) / np.hanning(2 * n + 1).sum(), 'same'); s = np.minimum(s, 1); return np.clip(x * (s[:, None] if x.ndim > 1 else s), -c, c)


def sat(x, d=1.5): return np.tanh(x * d) / np.tanh(d)


def gate(x, thr=-50, rel=.04):
    """fade the background noise out below the threshold (relative to the peak)"""
    e = env(x); t = e.max() * db(thr); g = np.clip((e / t) ** 2, 0, 1); k = int(rel * SR); g = sg.filtfilt(np.ones(k) / k, 1, g) if len(g) > 3 * k else g; return x * g


def ir(sec, bright=7000, dark=1200, pre=.006, seed=1, er=(), width=1., dens=1.):
    """stereo room: noise whose top fades faster than its bottom, plus early reflections"""
    r = np.random.default_rng(seed); n = int(sec * SR); t = np.arange(n) / SR; y = np.zeros((n + int(pre * SR), 2)); c0 = r.standard_normal(n)
    for c in (0, 1):
        w = c0 * (1 - width) + r.standard_normal(n) * width; lo = lp(w, dark, 1); mid = bp(w, dark, bright, 1); hi = hp(w, bright, 1)
        d = lo * 10 ** (-3 * t / sec) + .8 * mid * 10 ** (-3 * t / (sec * .72)) + .4 * hi * 10 ** (-3 * t / (sec * .4)); at = int(.012 * SR); d[:at] *= np.linspace(0, 1, at) ** 2; y[int(pre * SR):, c] = d
        for tt, g in er: k = int((tt + (.0013 if c else 0) * (1 + tt * 30)) * SR); m = min(180, len(y) - k); y[k:k + m, c] += r.standard_normal(m) * g * 6 * np.exp(-np.arange(m) / 40)
    return hp(y, 60, 1) / np.sqrt((y ** 2).sum() / 2)


def verb(x, h, wet, dry=0.):
    if x.ndim == 1: x = np.stack([x, x], 1)
    w = np.stack([sg.fftconvolve(x[:, c], h[:, c]) for c in (0, 1)], 1); y = w * db(wet); y[:len(x)] += x * db(dry); return y


def opus(x, kbps, sr=None):
    """encode to Ogg Opus bytes"""
    ch = x.shape[1] if x.ndim > 1 else 1
    r = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', str(ch), '-i', '-', '-c:a', 'libopus', '-b:a', f'{kbps}k', '-vbr', 'on', '-compression_level', '10', '-frame_duration', '20', '-map_metadata', '-1', '-f', 'ogg', '-'], input=np.asarray(x, np.float32).tobytes(), capture_output=True, check=True); return r.stdout


def wav(path, x):
    import soundfile as sf; sf.write(path, np.asarray(x, np.float32), SR, subtype='PCM_16')


CAT = None
def takes(path, lo=-24, n=99, pad=(.004, .02)):
    """the separate hits inside a reel, from the catalogue; loudest first"""
    global CAT
    if CAT is None: CAT = {e['path']: e for e in json.load(open(os.path.join(SRC, '..', 'catalog.json')))}
    x = load(path); e = CAT[os.path.realpath(os.path.join(SRC, path))]; T = sorted((t for t in e.get('takes') or [] if t[2] > lo), key=lambda t: -t[2])[:n]
    return [x[max(0, int((a - pad[0]) * SR)): int((b + pad[1]) * SR)] for a, b, _ in T]

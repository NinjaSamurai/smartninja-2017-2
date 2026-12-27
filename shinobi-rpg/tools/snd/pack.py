"""python pack.py sfxdir beddir musdir ../../www/snd : encodes everything to Ogg Opus and writes one bank of short sounds, one file per long sound and the index"""
import sys, pickle, glob
from concurrent.futures import ProcessPoolExecutor
from lib import *
XF = .04; REF = -18
SKIP = {'effortF', 'gasp', 'hammer', 'knockb', 'starDraw', 'woodslide'}  # made, then not needed
MONO = {'field.b', 'dungeon.c', 'battle.f', 'boss.f', 'boss.s', 'boss.g', 'town.e'}
KB = {'title.a': 64, 'ending.a': 64, 'battle.a': 64, 'battle.b': 52, 'boss.a': 64, 'boss.k': 64, 'town.a': 64, 'field.c': 52, 'falls.c': 52, 'town.c': 52, 's_whole.a': 48, 's_wholeB.a': 48, 'koto.a': 48}

def esfx(p):
    n, T, (rel, sr, kb), used = pickle.load(open(p, 'rb')); T = [(opus(x, round(kb * .85)), round(REF + rel - l, 2), round(len(x) / SR, 3)) for x, l in T]; return n, rel, T, used, sr

def elong(a):
    n, x, kb, bar, loop = a; f = int(XF * SR); N = len(x); C = max(1, round(8 / bar)) * bar if bar else 8.; out = []; k = 0; cs = int(round(C * SR)); edges = list(range(0, N, cs))
    if len(edges) > 1 and N - edges[-1] < cs * .4: edges.pop()
    edges.append(N); w = .5 - .5 * np.cos(np.pi * (np.arange(f) + .5) / f); w = w[:, None] if x.ndim > 1 else w; xx = np.concatenate([x[-f:] if loop else np.zeros_like(x[:f]), x, x[:f] if loop else np.zeros_like(x[:f])])
    for a_, b in zip(edges[:-1], edges[1:]):   # chunk k is heard from a - f/2 to b + f/2, its fades add up to one with its neighbours
        y = xx[a_ + f - f // 2: b + f + f // 2].copy(); y[:f] *= w; y[-f:] *= w[::-1]; out.append((round(a_ / SR, 5), round((b - a_) / SR, 5), b'' if np.abs(y).max() < 2e-4 else opus(y, kb)))
    return n, out, round(N / SR, 5), int(x.ndim > 1) + 1

if __name__ == '__main__':
    sd, bd, md, out = sys.argv[1:5]; os.makedirs(out, exist_ok=True); idx = dict(xf=XF, sfx={}, long={}); used = set(); blob = b''; A = []
    for p in sorted(glob.glob(bd + '/*.pkl')): n, x, kb, u = pickle.load(open(p, 'rb')); used |= set(u); A.append(('bed.' + n, x, round(kb * .78), 0, True)); idx['long']['bed.' + n] = {}
    import score
    J = []
    for p in sorted(glob.glob(md + '/*.pkl')):
        n, st, meta, u = pickle.load(open(p, 'rb')); used |= set(u)
        if n.startswith('j_'): J.append((n[2:], st['a'], meta['rel'])); continue
        for k, x in st.items():
            key = f'{n}.{k}'; bpm = {'boss.k': 144, 'dungeon.c': 120}.get(key, meta.get('bpm')); lo = k != 'a' and not (n == 'town' and k == 'e') and n in ('field', 'town', 'falls', 'dungeon') and k == 'c' or key == 'field.b' or meta.get('loop')
            if meta.get('one'): e = np.abs(x).max(1); x = fade(x[:len(e) - int(np.argmax(e[::-1] > 4e-4)) + 2400], 0, .1)
            if key in MONO: x = x.mean(1) * 1.0
            A.append((key, x, KB.get(key, 44 if key in MONO else 56), 240 / bpm if bpm else 0, bool(lo))); idx['long'][key] = dict(bar=round(240 / bpm, 5) if bpm else 0, loop=int(bool(lo)), rest=meta.get('rest', 0), one=meta.get('one', 0))
    with ProcessPoolExecutor(4) as ex:
        for n, rel, T, u, sr in ex.map(esfx, [p for p in sorted(glob.glob(sd + '/*.pkl')) if os.path.basename(p)[:-4] not in SKIP]):
            used |= set(u); v = []
            for b, g, d in T: v.append([len(blob), len(b), g, d]); blob += b
            idx['sfx'][n] = dict(r=rel, v=v, **({'s': sr} if sr < 48 else {}))
        for n, x, rel in J:
            l = loud(x.astype(float)); e = np.abs(x).max(1); end = len(e) - np.argmax(e[::-1] > 4e-4); x = fade(x[:end + 4800], 0, .1); b = opus(x, 64); idx['sfx'][n] = dict(r=rel, v=[[len(blob), len(b), round(REF + rel - l, 2), round(len(x) / SR, 3)]]); blob += b
        tot = {}
        for n, C, d, ch in ex.map(elong, A):
            f = n.replace('.', '_') + '.bin'; o = 0; q = []
            with open(f'{out}/{f}', 'wb') as fh:
                for t, l, b in C: fh.write(b); q.append([o, len(b), t, l]); o += len(b)
            m = idx['long'][n]; m.update(f=f, d=d, ch=ch, c=q); m.setdefault('loop', 1); tot[n.split('.')[0]] = tot.get(n.split('.')[0], 0) + o
    open(out + '/sfx.bin', 'wb').write(blob); json.dump(idx, open(out + '/index.json', 'w'), separators=(',', ':')); open(os.path.dirname(os.path.abspath(__file__)) + '/used.txt', 'w').write('\n'.join(sorted(used)) + '\n')
    print('sfx %.2f MB, %d names, %.0f s' % (len(blob) / 1e6, len(idx['sfx']), sum(v[3] for s in idx['sfx'].values() for v in s['v']))); print(' '.join(f'{k} {v / 1e6:.2f}' for k, v in sorted(tot.items(), key=lambda q: -q[1]))); print('all %.2f MB' % ((len(blob) + sum(tot.values())) / 1e6), len(used), 'recordings')

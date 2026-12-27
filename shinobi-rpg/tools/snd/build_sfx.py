"""python build_sfx.py out.npz-dir [names] : renders the recipes in parallel, prints level, length and centre of energy"""
import sys, pickle, time
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from lib import *
import sfx

def one(n):
    np.random.seed(1); sfx.rnd = np.random.default_rng(abs(hash_(n))); USED.clear()
    try: f, rel, sr, kb = sfx.R[n]; T = [np.asarray(x) for x in f()]
    except Exception as e: import traceback; return n, traceback.format_exc()[-600:], None, None
    out = []
    for x in T:
        if len(x) < 400 or not np.isfinite(x).all() or np.abs(x).max() == 0: return n, 'empty take', None, None
        x = hp(x, 30); L = loud(x); pk = 20 * np.log10(np.abs(x).max()); y = limit(x * db(min(-16 - L, 2.5 - pk)), -1.); out.append((y, loud(y)))   # at most 3.5 dB of limiting; what is missing to the target is made up by the gain stored in the pack
    return n, out, (rel, sr, kb), sorted(USED)
def hash_(s): return int(hashlib.md5(s.encode()).hexdigest()[:8], 16)

if __name__ == '__main__':
    out = sys.argv[1]; os.makedirs(out, exist_ok=True); N = sys.argv[2:] or list(sfx.R); t = time.time()
    with ProcessPoolExecutor(4) as ex:
        for n, T, m, used in ex.map(one, N):
            if m is None: print('!!', n, T); continue
            pickle.dump((n, T, m, used), open(f'{out}/{n}.pkl', 'wb')); print(f"{n:11s} x{len(T)} rel {m[0]:4d}  {' '.join('%.2f' % (len(x) / SR) for x, _ in T)} | LU {' '.join('%.0f' % l for _, l in T)} | c {' '.join('%d' % sfx.centroid(x) for x, _ in T)}")
    print('%.0f s' % (time.time() - t))

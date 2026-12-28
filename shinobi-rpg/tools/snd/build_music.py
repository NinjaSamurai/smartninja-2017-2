"""python build_music.py outdir [names]: renders the pieces, sets their loudness, saves float arrays and prints what was measured"""
import sys, time, pickle
from concurrent.futures import ProcessPoolExecutor
from lib import *
def one(n):
    import score, traceback; USED.clear(); t = time.time()
    try: f, meta = score.T[n]; st = f()
    except Exception: return n, traceback.format_exc()[-900:]
    L = {}; k0 = next(iter(st))
    if 'lufs' in meta:
        g = {}
        for k, x in st.items(): g[k] = lufs(x)
        sm = [k for k in st if k in meta.get('sum', k0)]; mn = min(len(st[k]) for k in sm); full = sum(st[k][:mn] for k in sm); ref = meta['lufs'] - lufs(full)
        for k in st: st[k] = limit(st[k] * db(ref), -1.2)
    else:
        for k in st: x = st[k]; pk = 20 * np.log10(np.abs(x).max()); st[k] = limit(x * db(min(-16 - loud(x), 2 - pk)), -1.)
    for k, x in st.items(): L[k] = (round(len(x) / SR, 2), round(lufs(x), 1), round(loud(x), 1), round(20 * np.log10(np.abs(x).max()), 1))
    pickle.dump((n, {k: x.astype(np.float32) for k, x in st.items()}, meta, sorted(USED)), open(f'{sys.argv[1]}/{n}.pkl', 'wb')); return n, L, round(time.time() - t)
if __name__ == '__main__':
    import score; os.makedirs(sys.argv[1], exist_ok=True); N = sys.argv[2:] or list(score.T)
    with ProcessPoolExecutor(4) as ex:
        for r in ex.map(one, N): print(*r)

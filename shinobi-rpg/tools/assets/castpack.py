"""merge the per-character .npz files from cast.py and weap.py into www/assets3d/chars.kgp"""
import sys, glob, os, json, cv2, numpy as np; from pack import Pack
import ast, re
from lod import lods
def main(d, out):
    os.makedirs(os.path.join(os.path.dirname(out), 'faces'), exist_ok=True); P = Pack(); src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cast.py')).read(); BASE = re.search(r"BASE = (\[.*?\])", src).group(1); BASE = ast.literal_eval(BASE); P.meta['pal'] = {}
    for m in re.finditer(r"^ '(\w+)': \(\w+, dict\(.*?\), pal\((.*?)\)\)", src, re.M): p = list(BASE); [p.__setitem__(int(a), v) for a, v in re.findall(r"_(\d+)='(\w+)'", m.group(2))]; P.meta['pal'][m.group(1)] = p
    for f in sorted(glob.glob(d + '/*.npz')):
        n = os.path.basename(f)[:-4]; z = np.load(f); ex = {} 
        if 'inv' in z: ex = {'inv': [round(float(x), 6) for x in z['inv'].transpose(0, 2, 1).reshape(-1)], 'height': float(z['height']), 'leg': float(z['leg'])}
        if 'fm' in z: ex['fm'] = {k: [round(float(v), 6) for v in q] for k, q in json.loads(str(z['fm'])).items()}; cv2.imwrite(os.path.join(os.path.dirname(out), 'faces', n + '.webp'), cv2.imread(f[:-4] + '_face.png'), [cv2.IMWRITE_WEBP_QUALITY, 88])
        ex.update(lods(P, z['P'], z['I'], z['N'], np.nan_to_num((z['L'] if 'L' in z else z['C'])[:, :3], nan=.5), *((1400, 500) if n.startswith('w_') else (9000, 2600))))
        P.mesh(n, z['P'], z['I'], N=z['N'], C=np.nan_to_num(z['C'], nan=.72), W=z['W'], J=z['J'], M=z['M'], extra=ex); print(n, len(z['P']), len(z['I']), end=' | ')
    P.write(out); print('\n', os.path.getsize(out) // 1024, 'KB', len(P.meta['pal']), 'palettes')
if __name__ == '__main__': main(sys.argv[1], sys.argv[2])

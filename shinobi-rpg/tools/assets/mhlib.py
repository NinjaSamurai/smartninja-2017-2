"""MakeHuman base mesh (CC0) -> posed, weighted numpy body matching the Quaternius UAL skeleton (CC0)."""
import gzip, json, struct, os, functools
import numpy as np
EXT = os.environ.get('KG_EXT', '/home/user/ext')
MP = EXT + '/mpfb2/src/mpfb/data'
UAL = {1: EXT + '/ual2/Universal Animation Library[Standard]/Universal Animation Library[Standard]/Unreal-Godot/UAL1_Standard.glb',
       2: EXT + '/ual2/Universal Animation Library 2[Standard]/Universal Animation Library 2[Standard]/Unreal-Godot/UAL2_Standard.glb'}

@functools.lru_cache(None)
def base():
    V, UV, F, FT, G = [], [], [], [], []
    g = ''
    for l in open(EXT + '/mh/makehuman/data/3dobjs/base.obj'):
        if l.startswith('v '): V.append([float(x) for x in l.split()[1:4]])
        elif l.startswith('vt '): UV.append([float(x) for x in l.split()[1:3]])
        elif l.startswith('g '): g = l[2:].strip()
        elif l.startswith('f '):
            p = [q.split('/') for q in l.split()[1:]]
            F.append([int(q[0]) - 1 for q in p]); FT.append([int(q[1]) - 1 if len(q) > 1 and q[1] else 0 for q in p]); G.append(g)
    return np.array(V), np.array(UV), F, FT, np.array(G)

def target(path):
    p = MP + '/targets/' + path + '.target.gz'
    idx, d = [], []
    for l in gzip.open(p, 'rt'):
        if l.startswith('#') or not l.strip(): continue
        s = l.split(); idx.append(int(s[0])); d.append([float(x) for x in s[1:4]])
    return np.array(idx, int), np.array(d, float).reshape(-1, 3)

def body(gender=1.0, age=.5, muscle=0.6, weight=0.45, race='asian', height=0.5, extra=()):
    """gender 1 male 0 female; age .19 child .5 young 1 old; muscle/weight 0..1 (0.5 average). Returns vertices (MH units: dm, y up)."""
    V = base()[0].copy(); ages = [('child', max(0, min(1, (.5 - age) / .3125))), ('young', max(0, 1 - abs(age - .5) / (.3125 if age < .5 else .5))), ('old', max(0, (age - .5) * 2))]
    def add(p, w):
        if abs(w) < 1e-4: return
        try: i, d = target(p)
        except FileNotFoundError: print('missing target', p); return
        V[i] += d * w
    for gn, gg in (('male', gender), ('female', 1 - gender)):
        for ag, aw in ages:
            gw = gg * aw
            if gw <= 1e-4: continue
            add(f'macrodetails/{race}-{gn}-{ag}', gw)
            ms = [('minmuscle', max(0, 1 - 2 * muscle)), ('averagemuscle', 1 - abs(2 * muscle - 1)), ('maxmuscle', max(0, 2 * muscle - 1))]
            ws = [('minweight', max(0, 1 - 2 * weight)), ('averageweight', 1 - abs(2 * weight - 1)), ('maxweight', max(0, 2 * weight - 1))]
            for m, mw in ms:
                for w, ww in ws: add(f'macrodetails/universal-{gn}-{ag}-{m}-{w}', gw * mw * ww)
                for w, ww in ws:
                    if height != 0.5: add(f'macrodetails/height/{gn}-{ag}-{m}-{w}-{"maxheight" if height > .5 else "minheight"}', gw * mw * ww * abs(height - 0.5) * 2)
    for p, w in extra: add(p, w)
    return V

@functools.lru_cache(None)
def rigdef():
    r = json.load(open(MP + '/rigs/standard/rig.game_engine.json')); r = r.get('bones', r)
    w = json.load(open(MP + '/rigs/standard/weights.game_engine.json'))['weights']
    return r, w

def joints(V):
    """bone head/tail positions from the helper joint cubes"""
    _, _, F, _, G = base()
    cubes = {}
    for f, g in zip(F, G):
        if g.startswith('joint-'): cubes.setdefault(g, set()).update(f)
    c = {k: V[list(v)].mean(0) for k, v in cubes.items()}
    r, _ = rigdef(); out = {}
    for b, d in r.items():
        o = []
        for e in ('head', 'tail'):
            s = d[e]
            if s['strategy'] == 'CUBE': o.append(c[s['cube_name']])
            elif s['strategy'] == 'MEAN': o.append(V[s['vertex_indices']].mean(0))
            elif s['strategy'] == 'VERTEX': o.append(V[s['vertex_index']])
            else: o.append(np.array([s['default_position'][0], s['default_position'][2], -s['default_position'][1]]) * 10)
        out[b] = o
    return out

def glb(path):
    b = open(path, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]
    return json.loads(b[20:20 + n]), b[20 + n + 8:]
CT = {5126: ('<f4', 4), 5123: ('<u2', 2), 5121: ('u1', 1), 5125: ('<u4', 4), 5122: ('<i2', 2), 5120: ('i1', 1)}
NC = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}
def acc(g, bn, i):
    a = g['accessors'][i]; bv = g['bufferViews'][a['bufferView']]; dt, sz = CT[a['componentType']]; nc = NC[a['type']]
    off = bv.get('byteOffset', 0) + a.get('byteOffset', 0); st = bv.get('byteStride', 0)
    if st and st != sz * nc:
        r = np.stack([np.frombuffer(bn, dt, nc, off + k * st) for k in range(a['count'])])
    else: r = np.frombuffer(bn, dt, a['count'] * nc, off).reshape(a['count'], nc)
    r = r.astype(np.float64)
    if a.get('normalized'): r /= {5121: 255, 5123: 65535, 5122: 32767, 5120: 127}[a['componentType']]
    return r
def q2m(q):
    x, y, z, w = [q[..., i] for i in range(4)]
    return np.stack([np.stack([1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], -1), np.stack([2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], -1), np.stack([2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)], -1)], -2)
def m2q(m):
    from scipy.spatial.transform import Rotation as R
    return R.from_matrix(m).as_quat()

BONES = ['pelvis', 'spine_01', 'spine_02', 'spine_03', 'neck_01', 'Head', 'clavicle_l', 'upperarm_l', 'lowerarm_l', 'hand_l', 'clavicle_r', 'upperarm_r', 'lowerarm_r', 'hand_r',
         'thigh_l', 'calf_l', 'foot_l', 'ball_l', 'thigh_r', 'calf_r', 'foot_r', 'ball_r']
@functools.lru_cache(None)
def ual_rest():
    """world rest matrices of the UAL skeleton from the inverse bind matrices"""
    g, bn = glb(UAL[1]); sk = g['skins'][0]; ib = acc(g, bn, sk['inverseBindMatrices']).reshape(-1, 4, 4).transpose(0, 2, 1)
    W = {g['nodes'][j]['name']: np.linalg.inv(ib[k]) for k, j in enumerate(sk['joints'])}
    par = {}
    for i, n in enumerate(g['nodes']):
        for c in n.get('children', []): par[g['nodes'][c]['name']] = n['name']
    return W, par

if __name__ == '__main__':
    W, par = ual_rest()
    for b in BONES: print(b, par.get(b), np.round(W[b][:3, 3], 3), 'x', np.round(W[b][:3, 0], 2), 'y', np.round(W[b][:3, 1], 2))
    V = body(); J = joints(V)
    print('height dm', V[:13380, 1].max() - V[:13380, 1].min())
    for b in ('pelvis', 'head', 'upperarm_l', 'lowerarm_l', 'hand_l', 'thigh_l', 'calf_l', 'foot_l', 'ball_l'): print(b, np.round(J[b][0], 2), np.round(J[b][1], 2))

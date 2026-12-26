"""Bind the MakeHuman body to the UAL skeleton orientation + export the clip library."""
import numpy as np, json
from mhlib import *
from pack import Pack
SIDE = ['clavicle', 'upperarm', 'lowerarm', 'hand', 'thumb_01', 'thumb_02', 'middle_01', 'middle_02', 'middle_03']
LEG = ['thigh', 'calf', 'foot', 'ball']
BN = ['pelvis', 'spine_01', 'spine_02', 'spine_03', 'neck_01', 'Head'] + [f'{b}_{s}' for s in 'lr' for b in SIDE] + [f'{b}_{s}' for s in 'lr' for b in LEG]
PAR = {'pelvis': None, 'spine_01': 'pelvis', 'spine_02': 'spine_01', 'spine_03': 'spine_02', 'neck_01': 'spine_03', 'Head': 'neck_01'}
for s in 'lr':
    PAR.update({f'clavicle_{s}': 'spine_03', f'upperarm_{s}': f'clavicle_{s}', f'lowerarm_{s}': f'upperarm_{s}', f'hand_{s}': f'lowerarm_{s}', f'thumb_01_{s}': f'hand_{s}', f'thumb_02_{s}': f'thumb_01_{s}',
                f'middle_01_{s}': f'hand_{s}', f'middle_02_{s}': f'middle_01_{s}', f'middle_03_{s}': f'middle_02_{s}', f'thigh_{s}': 'pelvis', f'calf_{s}': f'thigh_{s}', f'foot_{s}': f'calf_{s}', f'ball_{s}': f'foot_{s}'})
PI = [-1 if PAR[b] is None else BN.index(PAR[b]) for b in BN]
MERGE = {'head': 'Head', 'Root': 'pelvis'}
for s in 'lr':
    MERGE[f'thumb_03_{s}'] = f'thumb_02_{s}'
    for f in ('index', 'ring', 'pinky'):
        for k in '123': MERGE[f'{f}_0{k}_{s}'] = f'middle_0{k}_{s}'

def frame(p, s):
    p = p / np.linalg.norm(p); s = s - p * np.dot(s, p); s /= np.linalg.norm(s); return np.stack([p, s, np.cross(p, s)], 1)

def dirs(P, up):
    """primary / secondary directions per bone from joint positions P(name)->pos"""
    D = {}; X = np.array([1., 0, 0])
    for a, b in (('pelvis', 'spine_01'), ('spine_01', 'spine_02'), ('spine_02', 'spine_03'), ('spine_03', 'neck_01'), ('neck_01', 'Head')): D[a] = (P(b) - P(a), X)
    D['Head'] = (np.array([0, 1., 0]), X)
    for s in 'lr':
        h = np.cross(P(f'lowerarm_{s}') - P(f'upperarm_{s}'), P(f'hand_{s}') - P(f'lowerarm_{s}'))
        hinge = up if np.linalg.norm(h) < 0.02 * np.linalg.norm(P(f'hand_{s}') - P(f'lowerarm_{s}')) * np.linalg.norm(P(f'lowerarm_{s}') - P(f'upperarm_{s}')) else h * (1 if s == 'r' else -1)
        hinge = hinge * np.sign(np.dot(hinge, up) or 1)
        D[f'clavicle_{s}'] = (P(f'upperarm_{s}') - P(f'clavicle_{s}'), up); D[f'upperarm_{s}'] = (P(f'lowerarm_{s}') - P(f'upperarm_{s}'), hinge); D[f'lowerarm_{s}'] = (P(f'hand_{s}') - P(f'lowerarm_{s}'), hinge)
        ac = P(f'index_01_{s}') - P(f'pinky_01_{s}'); D[f'hand_{s}'] = (P(f'middle_01_{s}') - P(f'hand_{s}'), ac)
        for f, seq in (('middle', ('01', '02', '03')), ('thumb', ('01', '02', '03'))):
            for a, b in zip(seq, seq[1:]): D[f'{f}_{a}_{s}'] = (P(f'{f}_{b}_{s}') - P(f'{f}_{a}_{s}'), ac)
        D[f'middle_03_{s}'] = D[f'middle_02_{s}']
        fw = np.array([0, 0, 1.])
        D[f'thigh_{s}'] = (P(f'calf_{s}') - P(f'thigh_{s}'), X); D[f'calf_{s}'] = (P(f'foot_{s}') - P(f'calf_{s}'), X); D[f'foot_{s}'] = (P(f'ball_{s}') - P(f'foot_{s}'), X); D[f'ball_{s}'] = (fw, X)
    return D

def bind(B):
    """B: garment.Body. returns bind world matrices (32,4,4) in the A-pose with UAL-compatible axes"""
    W, _ = ual_rest(); U = {k: v[:3, 3] for k, v in W.items()}
    J = {MERGE.get(k, k) if k in ('head',) else k: v for k, v in B.J.items()}
    PU = lambda b: U[b]; PM = lambda b: J[b][0]; up = np.array([0, 1., 0])
    DU, DM = dirs(PU, up), dirs(PM, up); out = np.zeros((len(BN), 4, 4))
    for i, b in enumerate(BN):
        R = frame(*DM[b]) @ frame(*DU[b]).T       # UAL rest -> MH A-pose
        out[i, :3, :3] = R @ W[b][:3, :3]; out[i, :3, 3] = PM(b); out[i, 3, 3] = 1
    return out

def weights(nv=13380):
    """dense (nv,32) for the MakeHuman body vertices"""
    _, w = rigdef(); A = np.zeros((19158, len(BN)))
    for b, l in w.items():
        k = BN.index(MERGE.get(b, b)) if MERGE.get(b, b) in BN else None
        if k is None: print('unmapped', b); continue
        for i, x in l: A[int(i), k] += x
    A = A[:nv]; s = A.sum(1, keepdims=True); A[s[:, 0] == 0, 0] = 1; return A / A.sum(1, keepdims=True)

def top4(A):
    J = np.argsort(-A, 1)[:, :4]; W = np.take_along_axis(A, J, 1); W /= W.sum(1, keepdims=True)
    Q = np.round(W * 255); Q[:, 0] += 255 - Q.sum(1); return Q / 255, J

CLIPS = {  # name: (lib, clip, loop)
 'idle': (1, 'Idle_Loop', 1), 'walk': (1, 'Walk_Loop', 1), 'jog': (1, 'Jog_Fwd_Loop', 1), 'sprint': (1, 'Sprint_Loop', 1), 'cridle': (1, 'Crouch_Idle_Loop', 1), 'crwalk': (1, 'Crouch_Fwd_Loop', 1), 'formal': (1, 'Walk_Formal_Loop', 1),
 'roll': (1, 'Roll', 0), 'hit1': (1, 'Hit_Chest', 0), 'hit2': (1, 'Hit_Head', 0), 'death1': (1, 'Death01', 0), 'death2': (2, 'Hit_Knockback', 0), 'getup': (2, 'LayToIdle', 0), 'push': (1, 'Push_Loop', 1),
 'interact': (1, 'Interact', 0), 'pickup': (1, 'PickUp_Table', 0), 'torch': (1, 'Idle_Torch_Loop', 1), 'talk': (1, 'Idle_Talking_Loop', 1), 'atkA': (2, 'Sword_Regular_A', 0), 'atkB': (2, 'Sword_Regular_B', 0), 'atkC': (2, 'Sword_Regular_C', 0),
 'recA': (2, 'Sword_Regular_A_Rec', 0), 'recB': (2, 'Sword_Regular_B_Rec', 0), 'heavy': (2, 'Sword_Heavy_Combo', 0), 'sdash': (2, 'Sword_Dash', 0), 'block': (2, 'Sword_Block', 0), 'atk0': (1, 'Sword_Attack', 0), 'sidle': (1, 'Sword_Idle', 1),
 'njstart': (2, 'NinjaJump_Start', 0), 'njidle': (2, 'NinjaJump_Idle_Loop', 1), 'njland': (2, 'NinjaJump_Land', 0), 'throw': (2, 'OverhandThrow', 0), 'consume': (2, 'Consume', 0), 'arms': (2, 'Idle_FoldArms_Loop', 1), 'no': (2, 'Idle_No_Loop', 0), 'yes': (2, 'Yes', 0),
 'hook': (2, 'Melee_Hook', 0), 'castE': (1, 'Spell_Simple_Enter', 0), 'castI': (1, 'Spell_Simple_Idle_Loop', 1), 'castS': (1, 'Spell_Simple_Shoot', 0), 'kneel': (1, 'Fixing_Kneeling', 1), 'sit': (1, 'Sitting_Idle_Loop', 1), 'aim': (1, 'Pistol_Aim_Neutral', 1), 'shoot': (1, 'Pistol_Shoot', 0), 'reload': (1, 'Pistol_Reload', 0),
 'chest': (2, 'Chest_Open', 0), 'lantern': (2, 'Idle_Lantern_Loop', 1), 'carry': (2, 'Walk_Carry_Loop', 1), 'harvest': (2, 'Farm_Harvest', 0), 'plant': (2, 'Farm_PlantSeed', 0), 'water': (2, 'Farm_Watering', 0), 'chop': (2, 'TreeChopping_Loop', 1),
 'shield': (2, 'Idle_Shield_Loop', 1), 'shbreak': (2, 'Idle_Shield_Break', 0), 'shbash': (2, 'Shield_OneShot', 0), 'slideS': (2, 'Slide_Start', 0), 'slideE': (2, 'Slide_Exit', 0), 'jumpS': (1, 'Jump_Start', 0), 'jumpL': (1, 'Jump_Loop', 1), 'jumpE': (1, 'Jump_Land', 0), 'jab': (1, 'Punch_Jab', 0), 'cross': (1, 'Punch_Cross', 0)}

def sample_clip(g, bn, a, fps=30):
    """local rotations (T,32,4) for our reduced hierarchy + pelvis world translation (T,3)"""
    nodes = g['nodes']; name = {i: n.get('name') for i, n in enumerate(nodes)}; idx = {v: k for k, v in name.items()}
    par = {c: i for i, n in enumerate(nodes) for c in n.get('children', [])}
    ch = {}; dur = 0
    for c in a['channels']:
        s = a['samplers'][c['sampler']]; t = acc(g, bn, s['input'])[:, 0]; v = acc(g, bn, s['output']); dur = max(dur, t[-1])
        if s.get('interpolation') == 'CUBICSPLINE': v = v.reshape(len(t), 3, -1)[:, 1]
        ch[(c['target']['node'], c['target']['path'])] = (t, v)
    T = max(2, int(round(dur * fps)) + 1); ts = np.linspace(0, dur, T)
    def trs(i):
        n = nodes[i]; t = np.tile(np.array(n.get('translation', [0, 0, 0]), float), (T, 1)); q = np.tile(np.array(n.get('rotation', [0, 0, 0, 1]), float), (T, 1))
        if (i, 'translation') in ch: k, v = ch[(i, 'translation')]; t = np.stack([np.interp(ts, k, v[:, d]) for d in range(3)], 1)
        if (i, 'rotation') in ch:
            k, v = ch[(i, 'rotation')]; v = v.copy()
            for z in range(1, len(v)):
                if np.dot(v[z], v[z - 1]) < 0: v[z] *= -1
            q = np.stack([np.interp(ts, k, v[:, d]) for d in range(4)], 1); q /= np.linalg.norm(q, axis=1, keepdims=True)
        return t, q
    memo = {}
    def world(i):
        if i in memo: return memo[i]
        t, q = trs(i); M = np.zeros((T, 4, 4)); M[:, :3, :3] = q2m(q); M[:, :3, 3] = t; M[:, 3, 3] = 1
        if i in par: M = world(par[i]) @ M
        memo[i] = M; return M
    Wd = np.stack([world(idx[b]) for b in BN], 1); R = Wd[:, :, :3, :3]; R = R / np.linalg.norm(R, axis=2, keepdims=True)
    L = np.zeros((T, len(BN), 4))
    for k, p in enumerate(PI):
        r = R[:, k] if p < 0 else np.transpose(R[:, p], (0, 2, 1)) @ R[:, k]; q = m2q(r)
        for z in range(1, T):
            if np.dot(q[z], q[z - 1]) < 0: q[z] *= -1
        L[:, k] = q
    return dur, L, Wd[:, 0, :3, 3], Wd

def export_clips(path):
    P = Pack(); P.meta['bones'] = BN; P.meta['parent'] = PI; P.meta['clips'] = {}
    G = {k: glb(UAL[k]) for k in UAL}; W, _ = ual_rest(); P.meta['hip'] = float(W['pelvis'][1, 3]); tot = 0
    for n, (lib, c, loop) in CLIPS.items():
        g, bn = G[lib]; a = next(x for x in g['animations'] if x['name'] == c); dur, L, tr, Wd = sample_clip(g, bn, a)
        fl = min(Wd[:, BN.index(b), 1, 3].min() for b in ('foot_l', 'foot_r'))
        P.meta['clips'][n] = {'d': round(float(dur), 4), 'n': len(L), 'loop': loop, 'q': P.arr(np.round(L * 32767), 'i2', 4, True), 't': P.arr(np.round((tr - W['pelvis'][:3, 3]) * 10000), 'i2', 3)}; tot += len(L)
        print(n, round(float(dur), 2), len(L), 'pelvis xz range', np.round(np.ptp(tr, axis=0), 2), end=' | ')
    P.write(path); print('\nframes', tot, 'bytes', P.off)
if __name__ == '__main__':
    import os; o = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../www/assets3d'); os.makedirs(o, exist_ok=True); export_clips(o + '/clips.kgp')

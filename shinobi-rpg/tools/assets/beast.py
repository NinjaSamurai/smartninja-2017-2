"""beasts.kgp: wolf, war hound, Kuro (Kai-ken), boar, raven. Sources: CC0 meshes from OpenGameArt (3d-wolf, boar, raven),
re-proportioned, re-coloured through palette slots, with added fur tufts. python -I beast.py <ogaDir> <out.kgp> [preview.npz dir]"""
import sys, os, math, numpy as np; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy, trimesh; from trimesh.ray.ray_pyembree import RayMeshIntersector; from pack import Pack; from lod import lods
OGA, OUT = sys.argv[1:3]; R = np.array([[1, 0, 0], [0, 0, 1], [0, -1, 0]], float) if True else None
def load(path, act=None):
    bpy.ops.wm.open_mainfile(filepath=path, use_scripts=False); me = next(o for o in bpy.data.objects if o.type == 'MESH'); arm = next((o for o in bpy.data.objects if o.type == 'ARMATURE'), None)
    for o in (me, arm):
        if o and o.animation_data: o.animation_data_clear()
    if arm: arm.data.pose_position = 'REST'
    return me, arm
def grab(me, sub=0):
    for m in me.modifiers:
        if m.type in ('EDGE_SPLIT', 'ARMATURE', 'TRIANGULATE'): m.show_viewport = False
    if sub: s = me.modifiers.new('s', 'SUBSURF'); s.levels = sub; s.show_viewport = True
    dg = bpy.context.evaluated_depsgraph_get(); ev = me.evaluated_get(dg); q = ev.to_mesh(); q.calc_loop_triangles(); M = np.array(me.matrix_world); V = np.array([v.co[:] for v in q.vertices]); V = V @ M[:3, :3].T + M[:3, 3]; F = np.array([t.vertices[:] for t in q.loop_triangles]); uv = np.zeros((len(V), 2)); c = np.zeros(len(V)); L = q.uv_layers[0].data
    for l in q.loops: uv[l.vertex_index] = L[l.index].uv[:]; c[l.vertex_index] = 1
    g = [x.name for x in me.vertex_groups]; W = np.zeros((len(V), len(g)))
    for v in q.vertices:
        for e in v.groups: W[v.index, e.group] = e.weight
    return V, F, uv, W, g
def img(name):
    i = next(i for i in bpy.data.images if name in i.name and i.size[0]); w, h = i.size; return np.array(i.pixels[:], np.float32).reshape(h, w, -1)[..., :3]
def samp(I, uv): h, w = I.shape[:2]; return I[np.clip((uv[:, 1] % 1 * h).astype(int), 0, h - 1), np.clip((uv[:, 0] % 1 * w).astype(int), 0, w - 1)]
def normals(V, F): n = np.zeros_like(V); fn = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); [np.add.at(n, F[:, k], fn) for k in range(3)]; return n / (np.linalg.norm(n, axis=1, keepdims=True) + 1e-9)
def ao(V, F, N, n=48):
    r = np.random.RandomState(1); P = np.r_[V, [[-3, 0, -3], [3, 0, -3], [3, 0, 3], [-3, 0, 3]]]; T = np.r_[F, [[len(V), len(V) + 2, len(V) + 1], [len(V), len(V) + 3, len(V) + 2]]]; I = RayMeshIntersector(trimesh.Trimesh(P, T, process=False)); d = r.normal(size=(n, 3)); d /= np.linalg.norm(d, axis=1, keepdims=True); o = np.zeros(len(V)); w = np.zeros(len(V))
    for q in d: k = N @ q; m = k > .05; h = I.intersects_any(V[m] + N[m] * .006, np.repeat(q[None], m.sum(), 0)); o[m] += k[m] * ~h; w[m] += k[m]
    return np.clip(.15 + o / np.maximum(w, 1e-3), 0, 1)
def tufts(V, F, N, W, lenf, n, seed, wd=.014, flow=None, lift=.04):
    r = np.random.RandomState(seed); a = np.linalg.norm(np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]), axis=1); L = lenf((V[F].mean(1)), F); p = a * (L > 0); p /= p.sum(); f = r.choice(len(F), n, p=p); b = r.dirichlet((1, 1, 1), n); P = (V[F[f]] * b[..., None]).sum(1); nn = (N[F[f]] * b[..., None]).sum(1); nn /= np.linalg.norm(nn, axis=1, keepdims=True); L = L[f] * r.uniform(.7, 1.35, n); fl = flow(P) + r.normal(0, .22, (n, 3)); fl -= nn * (fl * nn).sum(1, keepdims=True); fl /= np.linalg.norm(fl, axis=1, keepdims=True) + 1e-9; s = np.cross(nn, fl); w = wd * r.uniform(.7, 1.3, n)[:, None]; L = L[:, None]
    A = P - s * w - nn * .004; B = P + s * w - nn * .004; C = P + fl * L * .5 + nn * L * .16; D = P + fl * L + nn * L * lift; tv = np.stack([A, B, C, D], 1).reshape(-1, 3); tn = np.stack([nn - s * .18, nn + s * .18, nn + fl * .05, nn + fl * .22], 1).reshape(-1, 3); tn /= np.linalg.norm(tn, axis=1, keepdims=True); k = np.arange(n)[:, None] * 4; tf = np.concatenate([k + [0, 1, 2], k + [0, 2, 3], k + [2, 1, 3]], 0)
    return tv, tf, tn, np.repeat(F[f, 0], 4), np.tile([.80, .80, .98, 1.12], n) * np.repeat(r.uniform(.80, 1.2, n), 4)
def top4(W):
    J = np.argsort(-W, 1)[:, :4]; w = np.take_along_axis(W, J, 1); w /= w.sum(1, keepdims=True) + 1e-9; return w, J
P = Pack(); P.meta['pal'] = {}
def emit(name, V, F, N, W, bones, slot, mat, tint, pal, sway=None):
    a = ao(V, F, N); w, J = top4(W); C = np.c_[np.clip(tint[:, None] * [.5, .5, .5], 0, 1), a]; M = np.c_[mat, slot, np.zeros(len(V)) if sway is None else sway * 255, np.zeros(len(V))]; P.mesh(name, V, F, N=N, C=C, W=w, J=J, M=M, extra={'rig': bones, 'height': float(V[:, 1].max()), **lods(P, V, F, N, C, 6500, 1800)}); P.meta['pal'][name] = pal; print(name, len(V), len(F), V.min(0).round(2), V.max(0).round(2)); os.environ.get('KGPREV') and np.savez(os.environ['KGPREV'] + '/' + name + '.npz', V=V, F=F, N=N, slot=slot, ao=a, tint=tint, pal=np.array(pal))
def rig(arm, order, V0, s, off):
    M = np.array(arm.matrix_world); out = []; idx = {}
    for role, bn, par in order:
        b = arm.data.bones[bn]; h, t = [R @ (M[:3, :3] @ np.array(x) + M[:3, 3]) * s + off for x in (b.head_local, b.tail_local)]; idx[role] = len(out); out.append({'r': role, 'p': idx[par] if par else -1, 'h': h.round(5).tolist(), 't': t.round(5).tolist()})
    return out
def wmap(W, g, order, extra):
    names = [b for _, b, _ in order]; o = np.zeros((len(W), len(names))); 
    for i, n in enumerate(g):
        t = extra.get(n, n)
        if t in names: o[:, names.index(t)] += W[:, i]
    k = o.sum(1) < 1e-4; o[k, 1] = 1; return o
LG = lambda S, a, *b: [(f'{a}{S[0].lower()}{i}', f'b_{S}{n}', None) for i, n in b]
def legs(S):
    q = S[0].lower(); return [(f'f{q}0', f'b_{S}Shoulder', 'sp3'), (f'f{q}1', f'b_{S}UpperArm', f'f{q}0'), (f'f{q}2', f'b_{S}ForeArm', f'f{q}1'), (f'f{q}3', f'b_{S}Hand01', f'f{q}2'), (f'f{q}4', f'b_{S}Hand02', f'f{q}3'), (f'h{q}1', f'b_{S}Leg01', 'hip'), (f'h{q}2', f'b_{S}Leg02', f'h{q}1'), (f'h{q}3', f'b_{S}Foot01', f'h{q}2'), (f'h{q}4', f'b_{S}Foot02', f'h{q}3')]
WO = [('hip', 'b_Hip', None), ('sp1', 'b_Spine01', 'hip'), ('sp2', 'b_Spine02', 'sp1'), ('sp3', 'b_Spine03', 'sp2'), ('neck', 'b_Neck', 'sp3'), ('head', 'b_Head', 'neck'), ('jaw', 'b_Jaw', 'head'), ('ta0', 'b_Tail01', 'hip'), ('ta1', 'b_Tail02', 'ta0'), ('ta2', 'b_Tail03', 'ta1'), ('ta3', 'b_Tail04', 'ta2')] + legs('Left') + legs('Right')
WX = {f'b_{S}{a}03': f'b_{S}{a}02' for S in ('Left', 'Right') for a in ('Hand', 'Foot')}; WX.update({'b_LeftEye': 'b_Head', 'b_RightEye': 'b_Head', 'b_Root': 'b_Hip'})
def canine(name, s, pal, fur, ear=1., girth=1., leg=1., collar=False, n=1500, seed=3, marks=False):
    me, arm = load(f'{OGA}/opengameart-3d-art-21/3d-wolf/3dwolf_blend/dog2.blend'); V, F, uv, W, g = grab(me); V = V @ R.T; I = bpy.data.images.load(f'{OGA}/opengameart-3d-art-21/3d-wolf/3dwolf_blend/dog2Color.png'); c = samp(np.array(I.pixels[:], np.float32).reshape(1024, 1024, -1)[..., :3], uv); lum = c.mean(1); sat = c.max(1) - c.min(1)
    white = (c[:, 2] > c[:, 0] - .02) & (lum > .6); cream = (lum > .55) & ~white; dark = lum < .22; H = wmap(W, g, WO, WX); hd = H[:, 5] + H[:, 6]; k = s / .0098; s0 = s; s = s / .0254; off = np.array([0, -V[:, 1].min() * s, 0])
    B = rig(arm, WO, V, s, off); V = V * s + off; s = s0; h = np.array(B[5]['h'])
    # ears: shorter and rounder; body girth
    top = np.array(B[5]['h'])[1]; e = (hd > .6) & (V[:, 1] > top + .055 * s / .0098 * .8) & (V[:, 2] < h[2] + .02); V[e, 1] = (top + .044 * s / .0098) + (V[e, 1] - top - .044 * s / .0098) * ear
    sp = (H[:, 0] + H[:, 1] + H[:, 2] + H[:, 3] + H[:, 4]); V[:, 0] *= 1 + (girth - 1) * sp; N = normals(V, F)
    slot = np.where(cream, 2, np.where(dark, 1, 0)); low = V[:, 1] < .10 * s / .0098; nose = (hd > .5) & (V[:, 2] > V[hd > .5, 2].max() - .035) & dark; slot[nose] = 3;
    if marks:      # black and tan like a Kai-ken: chest, belly, cheeks, brows, legs and the underside of the tail are pale, so that the dog reads from every side
        r_ = np.random.RandomState(seed + 1); jt = r_.normal(0, .10, len(V)); Hh = V[:, 1].max(); lg = H[:, 11:].sum(1); front = V[:, 2] > np.array(B[3]['h'])[2]; hy = h[1]
        pale = (sp > .5) & (N[:, 1] < -.30 + jt); pale |= front & (hd < .5) & (N[:, 2] > .30 + jt) & (V[:, 1] < np.array(B[4]['t'])[1] + .02) & (N[:, 1] < .45); pale |= (lg > .5) & (V[:, 1] < (.40 + jt * .25) * hy); pale |= (lg > .5) & (np.sign(V[:, 0]) * N[:, 0] < -.25 + jt)
        pale |= (hd > .5) & (V[:, 1] < hy + .012 + jt * .03) & (V[:, 2] > h[2] - .02); pale |= (hd > .5) & (np.abs(np.abs(V[:, 0]) - .030) < .013) & (V[:, 1] > hy + .035) & (V[:, 1] < hy + .062) & (N[:, 2] > .15); tl_ = H[:, 7:11].sum(1); pale |= (tl_ > .5) & (N[:, 1] < -.80 + jt); slot = np.where(pale, 2, np.where(slot == 2, 0, slot)); slot[nose] = 3
    mat = np.full(len(V), 11); mat[nose] = 8; eye = white | ((hd > .5) & (lum < .12) & (np.abs(V[:, 0]) > .025) & (V[:, 1] > h[1] - .01) & (V[:, 2] > h[2]) & False); slot[eye] = 4; mat[eye] = 9; r = np.random.RandomState(seed); t = np.clip(1 + r.normal(0, .06, len(V)), .7, 1.3) * np.where(cream, .95, 1)
    k = s / .0098; zt = B[7]['h'][2]
    def lf(c, F_): f0 = F_[:, 0]; H0 = H[f0]; nk = H0[:, 4] + H0[:, 3] * .5; tl = H0[:, 7:11].sum(1); hd0 = H0[:, 5] + H0[:, 6]; lw = H0[:, 13:15].sum(1) + H0[:, 15] + H0[:, 18:20].sum(1) + H0[:, 22:25].sum(1) + H0[:, 27:].sum(1); L = .042 + .050 * nk + .050 * tl; L = L * (1 - np.clip(lw * 1.4, 0, 1)); L[hd0 > .55] = .0; L[eye[f0] | nose[f0]] = 0; return L * k * fur
    fl = lambda p: np.c_[np.sign(p[:, 0]) * .10, np.full(len(p), -.42), np.full(len(p), -1.)]
    tv, tf, tn, src, tt = tufts(V, F, N, H, lf, n, seed, .0085 * k, fl); n0 = len(V); V2 = np.r_[V, tv]; F2 = np.r_[F, tf + n0]; N2 = np.r_[N, tn]; H2 = np.r_[H, H[src]]; sl = np.r_[slot, slot[src]]; m2 = np.r_[mat, np.full(len(tv), 11)]; t2 = np.r_[t * .82, tt * np.where(slot[src] == 1, 1.0, 1.0)]
    if collar:
        a = np.array(B[4]['h']); b = np.array(B[4]['t']); d = (b - a) / np.linalg.norm(b - a); c0 = a + d * .45 * np.linalg.norm(b - a); x = np.array([1., 0, 0]); y = np.cross(d, x); q = []; 
        for i in range(20):
            an = i / 20 * math.tau; dr = x * math.cos(an) + y * math.sin(an); rr = max([np.dot(v - c0, dr) for v in V[np.abs((V - c0) @ d) < .03]] + [.05]) + .022
            for j, u in enumerate((-.026, 0, .026)): q.append(c0 + dr * (rr + (.007 if j == 1 else 0)) + d * u)
        q = np.array(q); f = []; [f.extend([[i * 3 + j, (i + 1) % 20 * 3 + j, i * 3 + j + 1], [(i + 1) % 20 * 3 + j, (i + 1) % 20 * 3 + j + 1, i * 3 + j + 1]]) for i in range(20) for j in range(2)]; f = np.array(f); nn = normals(q, f); 
        if ((q - c0) * nn).sum() < 0: f = f[:, ::-1]; nn = -nn
        w0 = np.zeros((len(q), H.shape[1])); w0[:, 4] = .6; w0[:, 3] = .4; b0 = len(V2); V2 = np.r_[V2, q]; F2 = np.r_[F2, f + b0]; N2 = np.r_[N2, nn]; H2 = np.r_[H2, w0]; sl = np.r_[sl, np.full(len(q), 5)]; m2 = np.r_[m2, np.full(len(q), 2)]; t2 = np.r_[t2, np.ones(len(q))]
    emit(name, V2, F2, N2, H2, B, sl, m2, t2, pal)
canine('wolf', .0098, ['4c4842', '2a2826', '8c867a', '0c0b0b', 'b07a1c', '6a1a18'], 1.15, ear=.72, girth=1.02, n=4200)
canine('dog', .0081, ['5c3c22', '241a14', '94754e', '0c0b0b', '2a1608', '3a1414'], .75, ear=.68, girth=1.12, collar=True, n=3400, seed=5)
canine('kuro', .0073, ['34281f', '1b1512', 'b48a5a', '0a0909', '8a5614', 'a02018'], 1.0, ear=.66, girth=1.10, collar=True, n=4000, seed=7, marks=True)
# ---- boar
me, arm = load(f'{OGA}/opengameart-3d-art-23/boar/boar_0.blend'); V, F, uv, W, g = grab(me, 1); s = .50; V = V @ R.T; V[:, 2] *= -1; V[:, 0] *= -1; R2 = np.diag([-1., 1, -1]) @ R
BO = [('hip', 'Hips', None), ('sp1', 'body', 'hip'), ('sp2', 'body.001', 'sp1'), ('neck', 'body.002', 'sp2'), ('head', 'head', 'neck'), ('nose', 'nose', 'head'), ('ta0', 'tail', 'hip'), ('ta1', 'tail.001', 'ta0'), ('ta2', 'tail.002', 'ta1')]
for S in 'LR': q = S.lower(); BO += [(f'f{q}0', f'body.001_{S}', 'sp2'), (f'f{q}1', f'body.001_{S}.001', f'f{q}0'), (f'f{q}2', f'body.001_{S}.003', f'f{q}1'), (f'f{q}3', f'body.001_{S}.002', f'f{q}2'), (f'h{q}0', f'body_{S}', 'hip'), (f'h{q}1', f'body_{S}.001', f'h{q}0'), (f'h{q}2', f'body_{S}.003', f'h{q}1'), (f'h{q}3', f'body_{S}.002', f'h{q}2')]
BX = {f'body.001_{S}.004': f'body.001_{S}.002' for S in 'LR'}; BX.update({f'body_{S}.004': f'body_{S}.002' for S in 'LR'}); BX.update({'tail.003': 'tail.002', 'tail.004': 'tail.002', 'ROOT': 'Hips'})
H = wmap(W, g, BO, BX); off = np.array([0, -V[:, 1].min() * s, 0]); Rk = R; R = R2; B = rig(arm, BO, V, s, off); R = Rk; zc = .0; V = V * s + off; N = normals(V, F)
try: c = samp(img('boar'), uv); lum = c.mean(1)
except Exception as e: print('no boar texture', e); lum = np.full(len(V), .1)
hd = H[:, 4] + H[:, 5]; tusk = (lum > .45) & (hd > .4); snout = (hd > .5) & (V[:, 2] > V[:, 2].max() - .05); slot = np.where(tusk, 2, np.where(snout, 3, np.where(V[:, 1] < .22, 1, 0))); mat = np.where(tusk, 9, np.where(snout, 0, 11)); r = np.random.RandomState(4); t = np.clip(.75 + lum * 2, .6, 1.4)
def lf(c, F_): f0 = F_[:, 0]; ridge = np.exp(-(c[:, 0] / .07) ** 2) * (N[f0][:, 1] > .5); H0 = H[f0]; lg = H0[:, 10:13].sum(1) + H0[:, 14:17].sum(1) + H0[:, 18:21].sum(1) + H0[:, 22:].sum(1); L = (.050 + .10 * ridge) * (1 - np.clip(lg * 1.2, 0, 1)); L[(H0[:, 5] > .4) | tusk[f0] | snout[f0]] = 0; L[H0[:, 4] > .5] *= .6; return L
tv, tf, tn, src, tt = tufts(V, F, N, H, lf, 3600, 9, .008, lambda p: np.c_[np.zeros(len(p)), np.full(len(p), -.3), np.full(len(p), -1.)]); n0 = len(V)
emit('boar', np.r_[V, tv], np.r_[F, tf + n0], np.r_[N, tn], np.r_[H, H[src]], B, np.r_[slot, slot[src]], np.r_[mat, np.full(len(tv), 11)], np.r_[t * .8, tt], ['33261c', '16110e', 'b8aa88', '4a3432', '1a0c08', '000000'])
# ---- raven: static, the shader beats the wings by |x|
me, arm = load(f'{OGA}/opengameart-3d-art-24/raven-0/raven_0.blend'); V, F, uv, W, g = grab(me, 0); V = V @ R.T; V -= (V.min(0) + V.max(0)) / 2; V *= .30; print('raven', V.min(0), V.max(0), len(V), len(F)); N = normals(V, F); P.mesh('raven', V, F, N=N)
P.write(OUT); print(os.path.getsize(OUT) // 1024, 'KB')

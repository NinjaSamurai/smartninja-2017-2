import os
"""Parametric garments lofted around the body, draped with Blender's cloth solver. y-up metres, +z = front, +x = left."""
import bpy, numpy as np, math
from mathutils.bvhtree import BVHTree
from mathutils import Vector
import mhlib as mh
TAU = math.tau

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene; s.gravity = (0, -9.81, 0); s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.render.threads_mode = 'FIXED'; s.render.threads = 4
    return s

def mkobj(name, V, F, UV=None, smooth=True):
    me = bpy.data.meshes.new(name); me.from_pydata([tuple(map(float, v)) for v in V], [], [tuple(int(i) for i in f) for f in F]); me.validate(); me.update()
    if smooth: me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    if UV is not None:
        l = me.uv_layers.new(name='UVMap')
        for lp in me.loops: l.data[lp.index].uv = UV[lp.vertex_index]
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); return o

def verts(o, evald=False):
    if evald:
        dg = bpy.context.evaluated_depsgraph_get(); e = o.evaluated_get(dg); me = e.to_mesh()
    else: me = o.data
    a = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', a)
    f = [tuple(p.vertices) for p in me.polygons]
    return a.reshape(-1, 3), f

class Body:
    """scaled to metres, feet on y=0; provides ray distances from limb axes to the skin"""
    def __init__(s, height=None, **kw):
        V = mh.body(**kw); J = mh.joints(V)
        y0 = V[:13380, 1].min(); k = 0.1
        if height: k = height / (V[:13380, 1].max() - y0)
        f = lambda p: (p - np.array([0, y0, 0])) * k
        s.k = k; s.Vall = f(V); s.V = s.Vall[:13380]; s.J = {b: (f(h), f(t)) for b, (h, t) in J.items()}
        _, UV, F, FT, G = mh.base()
        s.F = [f for f, g in zip(F, G) if g == 'body']; s.FT = [f for f, g in zip(FT, G) if g == 'body']; s.UV = UV
        s.bvh = BVHTree.FromPolygons([Vector(v) for v in s.V], s.F)
        s.H = s.V[:, 1].max()
    def dist(s, c, d, rmax=0.6):
        """distance from axis point c outward along d to the OUTER skin (last hit)"""
        c = Vector(c); d = Vector(d).normalized(); t = 0; last = 0; o = c
        for _ in range(4):
            h = s.bvh.ray_cast(o, d, rmax - t)
            if h[0] is None: break
            t += h[3]; last = t; o = h[0] + d * 1e-4; t += 1e-4
        return last
    def j(s, b, e=0): return s.J[b][e]

def smoothstep(a, b, x): t = np.clip((x - a) / (b - a + 1e-9), 0, 1); return t * t * (3 - 2 * t)
def noise1(seed):
    r = np.random.RandomState(seed); ph = r.rand(6) * TAU; am = r.rand(6)
    return lambda x: sum(am[i] * np.sin(x * (i + 1) * 1.7 + ph[i]) for i in range(6)) / 3

def tube(body, pts, ups, rf, n=64, name='tube', smooth_r=3, rmax=0.35, close=False):
    """pts: ring centres (m,3); ups: per-ring reference vector (theta=0 dir). rf(i, theta, skin)->radius"""
    m = len(pts); V = np.zeros((m, n, 3)); R = np.zeros((m, n))
    fr = []
    for i in range(m):
        ax = pts[min(i + 1, m - 1)] - pts[max(i - 1, 0)]; ax = ax / np.linalg.norm(ax)
        u = ups[i] - ax * np.dot(ups[i], ax); u /= np.linalg.norm(u); w = np.cross(ax, u); fr.append((u, w))
        for k in range(n):
            th = k / n * TAU; R[i, k] = body.dist(pts[i], u * math.cos(th) + w * math.sin(th), rmax)
    for _ in range(smooth_r):   # relax skin radii so the garment doesn't follow every muscle
        R = np.maximum(R, (np.roll(R, 1, 1) + np.roll(R, -1, 1) + R) / 3); R2 = R.copy(); R2[1:-1] = (R[:-2] + R[2:] + 2 * R[1:-1]) / 4; R = np.maximum(R * 0.985, R2)
    for i in range(m):
        u, w = fr[i]
        for k in range(n):
            th = k / n * TAU; r = rf(i, th, R[i, k]); V[i, k] = pts[i] + (u * math.cos(th) + w * math.sin(th)) * r
    F = [(i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k) for i in range(m - 1) for k in range(n)]
    UV = np.array([[k / n, i / (m - 1)] for i in range(m) for k in range(n)])
    return V.reshape(-1, 3), F, UV, (m, n)

def path(ctrl, m):
    """smooth polyline through control points, resampled to m points"""
    from scipy.interpolate import PchipInterpolator
    c = np.array(ctrl, float); d = np.r_[0, np.cumsum(np.linalg.norm(np.diff(c, axis=0), axis=1))]
    return PchipInterpolator(d, c)(np.linspace(0, d[-1], m)), np.linspace(0, 1, m)

CLOTH_CACHE = os.environ.get('KG_CLOTH')      # folder: reuse a finished drape while body and cut stay the same
def cloth(ob, colliders, pin=None, **kw):
    if not CLOTH_CACHE: return cloth_(ob, colliders, pin, **kw)
    import hashlib; h = hashlib.sha1(repr(sorted(kw.items())).encode()); top = max(v.co.y for v in colliders[0].data.vertices)
    for o in [ob] + list(colliders): P = np.zeros(len(o.data.vertices) * 3, np.float32); o.data.vertices.foreach_get('co', P); P = P.reshape(-1, 3); h.update(np.round(np.where(P[:, 1:2] < top * .865, P, 0), 5).tobytes())
    if pin is not None: h.update(np.round(np.asarray(pin, float), 4).tobytes())
    f = f'{CLOTH_CACHE}/{h.hexdigest()}.npy'
    if os.path.exists(f):
        V = np.load(f); ob.data.vertices.foreach_set('co', V.astype(np.float32).ravel()); ob.data.update(); return V
    V = cloth_(ob, colliders, pin, **kw); os.makedirs(CLOTH_CACHE, exist_ok=True); np.save(f, V); return V
def cloth_(o, colliders, pin=None, frames=40, quality=6, mass=0.25, tension=18, bending=0.6, shrink=0.0, self_col=False, wind=None, dist=0.006):
    for c in colliders:
        if not any(md.type == 'COLLISION' for md in c.modifiers):
            md = c.modifiers.new('col', 'COLLISION'); c.collision.thickness_outer = dist; c.collision.cloth_friction = 12
    md = o.modifiers.new('cloth', 'CLOTH'); st = md.settings
    st.quality = quality; st.mass = mass; st.tension_stiffness = tension; st.compression_stiffness = tension; st.shear_stiffness = tension * 0.5; st.bending_stiffness = bending
    st.air_damping = 2.5; st.shrink_min = shrink
    md.collision_settings.distance_min = dist; md.collision_settings.collision_quality = 3; md.collision_settings.use_self_collision = self_col; md.collision_settings.self_distance_min = 0.004
    if pin is not None:
        vg = o.vertex_groups.new(name='pin')
        for i, w in enumerate(pin):
            if w > 0: vg.add([i], float(w), 'REPLACE')
        st.vertex_group_mass = 'pin'
    s = bpy.context.scene; s.frame_start = 1; s.frame_end = frames; md.point_cache.frame_start = 1; md.point_cache.frame_end = frames
    for f in range(1, frames + 1): s.frame_set(f)
    V, F = verts(o, True); o.modifiers.remove(md)
    o.data.vertices.foreach_set('co', V.reshape(-1)); o.data.update()
    s.frame_set(1)
    return V

def render(path_, cam=(1.6, 1.5, 3.0), look=(0, 0.9, 0), res=(500, 800), spp=16, fov=32):
    s = bpy.context.scene
    for o in [o for o in s.objects if o.type in ('CAMERA', 'LIGHT')]: bpy.data.objects.remove(o)
    cd = bpy.data.cameras.new('c'); cd.angle = math.radians(fov); c = bpy.data.objects.new('c', cd); s.collection.objects.link(c); s.camera = c
    d = Vector(look) - Vector(cam); q = d.to_track_quat('-Z', 'Y'); c.location = cam
    # y-up: build look-at by hand
    z = -d.normalized(); x = Vector((0, 1, 0)).cross(z).normalized(); y = z.cross(x)
    from mathutils import Matrix
    c.matrix_world = Matrix(((x.x, y.x, z.x, cam[0]), (x.y, y.y, z.y, cam[1]), (x.z, y.z, z.z, cam[2]), (0, 0, 0, 1)))
    for loc, e, sz, col in (((2.5, 3.2, 2.6), 160, 1.2, (1, .93, .85)), ((-3, 2, 1), 45, 2.5, (.75, .85, 1)), ((0, 2.5, -3.2), 110, 1.2, (.9, .95, 1))):
        ld = bpy.data.lights.new('l', 'AREA'); ld.energy = e; ld.size = sz; ld.color = col; l = bpy.data.objects.new('l', ld); s.collection.objects.link(l)
        z = (Vector(loc) - Vector((0, 1, 0))).normalized(); x = Vector((0, 1, 0)).cross(z).normalized(); y = z.cross(x)
        l.matrix_world = Matrix(((x.x, y.x, z.x, loc[0]), (x.y, y.y, z.y, loc[1]), (x.z, y.z, z.z, loc[2]), (0, 0, 0, 1)))
    if not s.world: s.world = bpy.data.worlds.new('w')
    s.world.use_nodes = True; s.world.node_tree.nodes['Background'].inputs[0].default_value = (.25, .27, .3, 1)
    s.cycles.samples = spp; s.cycles.use_denoising = True; s.render.resolution_x, s.render.resolution_y = res; s.render.resolution_percentage = 100
    s.view_settings.view_transform = 'AgX' if 'AgX' in [i.identifier for i in type(s.view_settings).bl_rna.properties['view_transform'].enum_items] else 'Standard'
    s.render.filepath = path_; s.render.image_settings.file_format = 'JPEG'; bpy.ops.render.render(write_still=True)

def mat(name, col, rough=0.85, metal=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal; return m

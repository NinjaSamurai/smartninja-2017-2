"""Packs Poly Haven (CC0) scans into two texture-array sets: ground splat layers and architecture/props layers.
 *_c: rgb albedo (gamma) + height   *_n: normal xy, roughness, ao"""
import cv2, numpy as np, glob, os, sys
from concurrent.futures import ThreadPoolExecutor
PH = os.environ.get('KG_EXT', '/home/user/ext') + '/ph'; OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
# name, asset, (saturation, rgb gain), roughness bias
GROUND = [('moss', 'rocky_terrain_02', .62, (.82, .95, .80), 0), ('dirt', 'forest_ground_04', .9, (.92, .90, .88), 0), ('litter', 'forest_leaves_03', .8, (1.1, 1.05, 1.0), 0), ('leaves', 'leaves_forest_ground', .82, (.86, .80, .76), 0),
          ('mud', 'brown_mud_leaves_01', .72, (.80, .84, .82), 0), ('gravel', 'gravel_floor', .35, (1.0, 1.0, 1.02), 0), ('burn', 'burned_ground_01', .55, (.8, .8, .82), 0), ('flag', 'stone_pathway', .45, (.86, .9, .92), 0),
          ('river', 'river_small_rocks', .6, (.8, .84, .84), -.1), ('rock', 'mossy_rock', .55, (.85, .87, .86), 0), ('cobble', 'mossy_cobblestone', .5, (.8, .82, .82), 0), ('tan', 'grass_path_3', .8, (1.05, 1.0, .94), 0)]
ARCH = [('plankdark', 'weathered_planks', .7, (1.0, 1.0, 1.0), 0), ('hinoki', 'hinoki_planks', .72, (.95, .93, .9), 0), ('plaster', 'clay_plaster', .5, (2.1, 2.25, 2.55), 0), ('thatch', 'thatch_roof_angled', .9, (1.5, 1.35, 1.12), 0),
        ('reed', 'reed_roof_03', .7, (1.0, 1.0, 1.0), 0), ('tile', 'grey_roof_tiles', .22, (.72, .74, .78), 0), ('tatami', 'tatami_mat', .8, (1.15, 1.12, 1.05), 0), ('mosswall', 'mossy_stone_wall', .6, (1, 1, 1), 0),
        ('castle', 'castle_wall_varriation', .25, (.62, .64, .66), 0), ('bark', 'japanese_cedar_bark', .8, (1.5, 1.35, 1.25), 0), ('sakura', 'sakura_bark', .6, (.8, .76, .76), 0), ('bamboo', 'bamboo_wall', .8, (1, 1, 1), 0),
        ('rock', 'mossy_rock', .5, (.9, .92, .92), 0), ('boards', 'roof_planks', .55, (.55, .55, .55), 0), ('linen', 'rough_linen', .0, (1.2, 1.2, 1.2), 0), ('cedar', 'japanese_cedar_planks', .5, (.62, .60, .58), 0)]
def rd(a, k):
    f = glob.glob(f'{PH}/*/{a}/1k/{a}_{k}_1k.*'); return cv2.imread(f[0], cv2.IMREAD_UNCHANGED if k == 'disp' else cv2.IMREAD_COLOR) if f else None
def one(j):
    s, i, (n, a, sat, gain, rb) = j; d = rd(a, 'diff').astype(np.float32) / 255; R = 1024
    if d.shape[0] != d.shape[1]: d = cv2.resize(np.concatenate([d, d], 1) if d.shape[0] > d.shape[1] else np.concatenate([d, d]), (R, R), interpolation=cv2.INTER_AREA); sq = True
    else: sq = False
    fix = lambda im: im if im is None else (cv2.resize(np.concatenate([im, im], 1) if im.shape[0] > im.shape[1] else (np.concatenate([im, im]) if im.shape[1] > im.shape[0] else im), (R, R), interpolation=cv2.INTER_AREA))
    d = fix(d); g = d.mean(2, keepdims=True); d = np.clip((g + (d - g) * sat) * np.array(gain[::-1], np.float32), 0, 1)
    h = fix(rd(a, 'disp')); h = h.astype(np.float32) if h is not None else g[..., 0]; h = h[..., 0] if h.ndim == 3 else h; lo, hi = np.percentile(h, (1, 99)); h = np.clip((h - lo) / (hi - lo + 1e-6), 0, 1)
    nr = fix(rd(a, 'nor_gl')); arm = fix(rd(a, 'arm')); ao, ro = arm[..., 2], arm[..., 1]
    cv2.imwrite(f'{OUT}/{s}{i:02d}_{n}_c.png', np.dstack([d * 255, h * 255]).round().astype(np.uint8)); cv2.imwrite(f'{OUT}/{s}{i:02d}_{n}_n.png', np.dstack([np.clip(ro.astype(np.float32) + rb * 255, 0, 255), nr[..., 1], nr[..., 2], ao]).astype(np.uint8))
    m = d.reshape(-1, 3).mean(0)[::-1]; return s, i, n, m.round(3).tolist()
with ThreadPoolExecutor(4) as ex:
    for r in ex.map(one, [('g', i, x) for i, x in enumerate(GROUND)] + [('b', i, x) for i, x in enumerate(ARCH)]): print(*r)

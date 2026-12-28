"""mesh simplification through meshoptimizer (index only: all levels share one vertex buffer)"""
import numpy as np
import ctypes, meshoptimizer as mo
from meshoptimizer.simplifier import lib as ML
FP, UP = ctypes.POINTER(ctypes.c_float), ctypes.POINTER(ctypes.c_uint); ML.meshopt_simplifyWithAttributes.restype = ctypes.c_size_t
ML.meshopt_simplifyWithAttributes.argtypes = [UP, UP, ctypes.c_size_t, FP, ctypes.c_size_t, ctypes.c_size_t, FP, ctypes.c_size_t, FP, ctypes.c_size_t, ctypes.c_void_p, ctypes.c_size_t, ctypes.c_float, ctypes.c_uint, FP]
def simplify(I, V, A, w, n, err):
    D = np.zeros(len(I), np.uint32); fp = lambda a: a.ctypes.data_as(FP); up = lambda a: a.ctypes.data_as(UP)
    k = ML.meshopt_simplifyWithAttributes(up(D), up(I), len(I), fp(V), len(V), 12, fp(A), A.shape[1] * 4, fp(w), len(w), None, n * 3, err, mo.SIMPLIFY_PRUNE, None); return D[:k]
def lods(pk, P, I, N, C, t1, t2):
    """index-only simplifications: i1 = ordinary play distance, i2 = shadow caster"""
    I = np.ascontiguousarray(np.asarray(I).reshape(-1), np.uint32); V = np.ascontiguousarray(P, np.float32); A = np.ascontiguousarray(np.c_[N, np.asarray(C)[:, :3]], np.float32); r = {}
    for k, tgt, err, wt in (('i1', t1, .012, .3), ('i2', t2, .06, .005)):
        if len(I) / 3 < tgt * 1.25: continue
        D = simplify(I, V, A, np.full(6, wt, np.float32), tgt, err); r[k] = pk.arr(D, 'u2'); print(k, len(D) // 3, end=' ')
    return r

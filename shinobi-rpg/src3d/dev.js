// standalone viewer for look development: window.shot({map,x,z,...})
import * as THREE from 'three';
import { Engine } from './engine.js'; import { loadPack } from './pack.js'; import { ENV, applyEnv } from './env.js'; import { U } from './glsl.js';
window.KG_DEV = 1; let e;
window.boot = async (w, h, q) => { const c = document.createElement('canvas'); document.body.appendChild(c); e = window.eng = new Engine(c, q); await e.load(); e.resize(w, h, 1); return e.r.getContext().getParameter(e.r.getContext().VERSION); };
window.map = async id => { e.world.uFlow = e.world.uFlow || { value: new THREE.Vector4(0, 1, .35, 1) }; applyEnv(ENV[id], e); e.world.build(await loadPack(e.base + 'maps/' + id + '.kgp')); applyEnv(ENV[id], e); };
window.shot = (o) => { const x = o.tx * 1.6, z = o.tz * 1.6, f = new THREE.Vector3(x, e.world.hAt(x, z) + (o.fy || .9), z); e.setCam(f, o.d || 25, o.p || 50, o.y || 0, o.fov || 28); if (o.t != null) U.uTime.value = o.t; U.uHero.value.set(x, f.y - .9, z, 1); U.uHeroS.value.set(.5, .5, .16, o.st == null ? 0 : o.st); e.world.cull(e.fr, e.focus, true); const t = performance.now(); e.render(o.dt || 0); const g = e.r.getContext(); const b = new Uint8Array(4); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, b); return { ms: Math.round(performance.now() - t), calls: e.r.info.render.calls, tris: e.r.info.render.triangles }; };
window.ready = 1;

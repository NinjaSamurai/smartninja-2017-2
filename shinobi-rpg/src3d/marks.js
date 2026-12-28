// things people left behind (MARKS in places.js), the wind that turns toward a lead, and where a dog points
import { U } from './glsl.js'; import { SH, LEAF } from './fx.js';
const { sin, cos, abs, min, max, PI, hypot, atan2, exp, floor } = Math; const T = 1.6, K = .1;
const R0 = (a, b) => a + Math.random() * (b - a), hash = (x, y) => { const s = sin(x * 127.1 + y * 311.7) * 43758.5453; return s - floor(s); };
const PERS = [.86, .30, .07];
const DRAW = {
  rag(S, q, X, y, Z, r, dt) { const W = U.uWind.value, g = U.uGust.value, a = atan2(W.x + g.x * 2, W.y + g.y * 2), w = min(1.1, .25 + W.z * .5 + hypot(g.x, g.y) * .5), f = sin(S.time * 2.3 + r * 6) * .5 + sin(S.time * 5.1 + r * 9) * .22; S.pr.add('rag', X, y, Z, { ry: r * 6 }); const c = cos(r * 6), s = sin(r * 6), ox = .098 * c - .004 * s, oz = -.098 * s - .004 * c; S.pr.add('ragc', X + ox, y + 1.43, Z + oz, { ry: a, rx: -w * (.75 + .30 * f), rz: .12 * f }); },
  bar(S, q, X, y, Z) { S.pr.add('bar', X, y, Z, { ry: .16 }); },
  glint(S, q, X, y, Z, r) { const k = (S.time * .55 + r) % 1.4; if (k < .5) { const a = sin(k * 2 * PI); S.ps.Q.add(X, y + .14, Z, .16 * a, .16 * a, [2.2, 1.9, 1.2], a * .9, SH.FLARE, k * 2); S.glow(X, y + .12, Z, .34, [1.2, .95, .5], .28 * a); } },
  cart(S, q, X, y, Z) { S.pr.add('cart', X, y, Z, { ry: q.ry || 0 }); S.blob(X + .3, Z, 1.25, .5); },
  // something small catches the light once, and then it is only ground again
  hintlight(S, q, X, y, Z, r) { const k = (S.time * .17 + r) % 1; if (k > .16) return; const u = k / .16, a = sin(u * PI), b = a * a * (.82 + .18 * sin(u * 15)), n = S.dim ? .62 : 1, C = S.dim ? [.78, .95, 1.15] : [1.25, 1.12, .78], Y = y + (q.wet ? .10 : q.h || .26), w = .15 + .17 * a; S.ps.Q.add(X, Y, Z, .055, .055, C, b * n * .9, SH.GLOW); S.ps.Q.add(X, Y, Z, q.wet ? w * 1.7 : w, q.wet ? w * .6 : w, C, b * n * .55, SH.STAR, q.wet ? 0 : .5 - u * .35); S.glow(X, y + .08, Z, .42, C, .11 * b * n); },
  prints(S, q, X, y, Z) { const D = S.ps.D, c = [.050, .034, .024]; for (let i = 0; i < 30; i++) { const l = hash(i, 3), z = Z + 1.1 - floor(i / 5) * .62 - hash(i, 1) * .3, x = X + (i % 5 - 2) * .46 + (hash(i, 2) - .5) * .3; for (const m of [-1, 1]) D.add(x + m * .085, z - (m > 0 ? .28 : 0) + (l - .5) * .1, .055, .135, c, .62, 3, PI + (l - .5) * .3); }
    for (let i = 0; i < 9; i++) { const k = i / 8, x = X + 2.35 - k * 1.5 + sin(k * 5) * .1, z = Z - 2.6 + k * 1.9; D.add(x, z, .062, i % 2 ? .24 : .14, [.040, .026, .018], .85, 3, .66); if (i > 5) D.add(x + .16, z + .02, .062, .14, [.040, .026, .018], .85, 3, .66); }
    for (let i = 0; i < 7; i++) { const x = X + 2.0 - i * .34, z = Z + .5 - i * .10; D.add(x, z + (i % 2) * .15, .055, .13, [.040, .026, .018], .8, 3, -1.8); D.add(x + .12, z + .06 + (i % 2) * .12, .034, .040, [.036, .024, .018], .9, 1, i, 2); } },
  pit(S, q, X, y, Z) { S.pr.add('pit', X, y, Z, { ry: .08 }); },
  mound(S, q, X, y, Z, r) { S.pr.add('mound', X, y, Z, { ry: (r - .5) * .16, s: q.s || 1 }); },
  hearth(S, q, X, y, Z, r, dt) { S.pr.add('hearth', X, y, Z, { ry: r * 6 }); S.ps.fire('hm' + r, X, y + .14, Z, .55, dt); S.glow(X, y + .45, Z, 1.0, [1.5, .55, .14], .34); S.LL.push({ id: 'hm' + r, x: X, y: y + .85, z: Z + .3, r: 6.5, c: S.dim ? [5.4, 2.5, .85] : [2.6, 1.2, .42], f: .4, pri: -3 }); },
  lamp(S, q, X, y, Z, r) { if (!S.dim) return; const n = S.env.part === 'night' ? 1 : .6, f = .94 + .06 * sin(S.time * 7 + r * 20) * sin(S.time * 3.1 + r * 9), h = y + 2.02; S.ps.Q.add(X, h, Z + .19, .150, .235, [2.3, 1.42, .62], .80 * n * f, SH.GLOW, 1); S.glow(X, h, Z + .1, .95, [1.4, .74, .28], .42 * n * f); S.LL.push({ id: 'lp' + r, x: X, y: h - .25, z: Z + .35, r: 8.5, c: [11 * n, 6.0 * n, 2.3 * n], f: .12, pri: -1 }); },
  cat(S, q, X, y, Z) { const b = sin(S.time * 1.9) * .012, f = sin(S.time * .9) + sin(S.time * 2.3) * .5; S.pr.add('cat', X, y, Z, { ry: .35, s: 1 + b }); S.pr.add('cattail', X - .06, y + .03, Z - .16, { ry: .35 + .28 * f }); S.blob(X, Z, .24, .42); },
  biwa(S, q, X, y, Z) { S.pr.add('bundle', X - .75, y, Z - .1, { ry: -.5 }); },
  cloth(S, q, X, y, Z) { S.pr.add('laundry', X, y, Z, { ry: -.12 }); },
  rice(S, q, X, y, Z, r) { S.pr.add('riceleaf', X, y, Z, { ry: r * 6 }); S.pr.add('riceheap', X, y + .004, Z, { ry: r * 9, c: q.c.map(v => v * 1.22) }); S.blob(X, Z, .26, .30); },
  kiln(S, q, X, y, Z, r, dt) { S.pr.add('kiln', X, y, Z); S.ps.rate('kl' + r, 2.6 * S.e.Q.parts, dt, () => S.ps.add({ k: 'smoke', x: X + R0(-.06, .06), y: y + 1.35, z: Z - 1.02, vx: 0, vy: R0(.7, 1.1), vz: 0, wd: .8, w: R0(.20, .34), gr: 3.4, c: [.42, .42, .44], a: .30, life: R0(3.5, 6), rot: R0(0, 6), rv: R0(-.3, .3), fi: .5 })); S.glow(X, y + .16, Z + 1.4, .42, [1.5, .5, .12], .30 + .06 * sin(S.time * 6)); if (S.dim) S.LL.push({ id: 'kl' + r, x: X, y: y + .5, z: Z + 1.9, r: 4, c: [2.6, 1.0, .3], f: .4, pri: -2 }); },
  bench(S, q, X, y, Z) { S.pr.add('bench', X, y, Z, { ry: .05 }); },
  slip(S, q, X, y, Z, r) { S.pr.add('slip', X, y + (q.h || 0), Z, { ry: .5 + r }); DRAW.glint(S, q, X, y + (q.h || 0), Z, r); },
  offer(S, q, X, y, Z) { S.pr.add('offer', X, y, Z, { ry: PI }); },
  // what is left of the shrine room: a stone pit under a scorched lintel with a rope on it, and thin white smoke that stands up straight
  altar(S, q, X, y, Z, r, dt) { S.pr.add('altar', X, y, Z); if (!q.lit || !q.lit()) return; S.ps.rate('al' + r, 3.2 * S.e.Q.parts, dt, () => S.ps.add({ k: 'smoke', x: X + R0(-.12, .12), y: y + .35, z: Z - .1, vx: 0, vy: R0(.8, 1.15), vz: 0, wd: .35, w: R0(.12, .22), gr: 2.4, c: [.92, .92, .90], a: .34, life: R0(3.2, 5), rot: R0(0, 6), rv: R0(-.3, .3), fi: .4 })); S.glow(X, y + .5, Z + .1, 1.5, [1.35, 1.0, .55], .30 + .08 * sin(S.time * 1.7)); DRAW.glint(S, q, X - .22, y + .2, Z + .22, r); DRAW.glint(S, q, X + .25, y + .25, Z + .1, r + .7); S.LL.push({ id: 'al' + r, x: X, y: y + 1.1, z: Z + .5, r: 5.5, c: [3.2, 2.3, 1.2], f: .05, pri: -3 }); },
  shrine(S, q, X, y, Z) { S.pr.add('shrine', X, y, Z, { ry: PI }); },
  jizo(S, q, X, y, Z) { S.pr.add('jizo', X, y, Z); },
  camstone(S, q, X, y, Z) { S.pr.add('camstone', X, y, Z, { ry: .3 }); },
  desk(S, q, X, y, Z) { S.pr.add('desk', X, y, Z); },
  nails(S, q, X, y, Z, r) { S.pr.add('nails', X, y, Z); const k = (S.time * .4 + r) % 1; if (k < .3) S.ps.Q.add(X + (r > .5 ? .15 : -.15), y + .012, Z + .1, .05, .05, [1.6, 1.5, 1.3], sin(k / .3 * PI) * .5, SH.FLARE, 1); },
  bowl(S, q, X, y, Z) { S.pr.add('cbowl', X, y + (q.h || 0), Z); },
  cache(S, q, X, y, Z) { S.pr.add('cache', X, y, Z, { ry: .3 }); },
  smoke(S, q, X, y, Z, r, dt) { S.ps.rate('sk' + r, 1.8 * S.e.Q.parts, dt, () => S.ps.add({ k: 'smoke', x: X + R0(-.1, .1), y: y + (q.h || 0), z: Z, vx: 0, vy: R0(.6, 1), vz: 0, wd: .9, w: R0(.22, .36), gr: 3.4, c: [.55, .56, .60], a: .24, life: R0(4, 7), rot: R0(0, 6), rv: R0(-.3, .3), fi: .8 })); },
};
export function marks(S, dt) {
  const M = typeof MARKS !== 'undefined' && MARKS[G.map.id]; S.dim = !!(S.env.part && S.env.part !== 'day') || G.map.dark > .3; if (G.campfire) DRAW.hearth(S, null, G.campfire.x * K, S.e.world.hAt(G.campfire.x * K, G.campfire.y * K), G.campfire.y * K, .37, dt); const W = typeof Whisper !== 'undefined' && Whisper.on; if (W) for (const q of W) { const X = q.x * T, Z = q.y * T; if (abs(X - S.f.x) < 25 && abs(Z - S.f.z) < 21) DRAW.hintlight(S, q, X, S.e.world.hAt(X, Z), Z, hash(q.x, q.y)); } if (!M) return;
  for (const q of M) { let x = q.x, y_ = q.y; if (q.pos) { if (q.cond && !q.cond()) continue; [x, y_] = q.pos(); } const X = x * T, Z = y_ * T; if (abs(X - S.f.x) > 25 || abs(Z - S.f.z) > 21) continue; if (q.cond && !q.cond()) continue; const f = DRAW[q.k]; if (f) f(S, q, X, S.e.world.hAt(X, Z), Z, hash(x, y_), dt); }
}
/* the wind: trees and grass lean toward the lead, a skein of leaves goes ahead */
const g0 = { x: 0, y: 0 };
export function guide(S, dt) {
  const L = typeof Lead !== 'undefined' ? Lead : null, d = L && L.d, on = d ? min(1, (5 - L.on) * 1.2) * min(1, L.on * .8) : 0, k = 1 - exp(-2.2 * dt), g = U.uGust.value; g0.x += ((d ? d[0] * on : 0) - g0.x) * k; g0.y += ((d ? d[1] * on : 0) - g0.y) * k; g.x = g0.x * 1.15; g.y = g0.y * 1.15; g.z = (g.z + dt * 5.4) % (Math.PI * 200);
  if (!d || on < .15) return; const x0 = G.pl.x * K, z0 = G.pl.y * K, W = S.e.world, q = S.e.Q.parts, px = -d[1], pz = d[0], kind = Parts.kind === 'petals' ? 'petals' : Parts.kind === 'embers' ? 'ash' : 'leaves', P = LEAF[kind];
  S.ps.rate('gleaf', 44 * q * on, dt, () => { const a = R0(-6, 2.5), b = R0(-1, 1) * 1.9, x = x0 + d[0] * a + px * b, z = z0 + d[1] * a + pz * b; S.ps.add({ k: 'leaf', sh: kind === 'petals' ? SH.PETAL : SH.LEAF, x, y: W.hAt(x, z) + R0(.35, 1.9), z, vx: d[0] * R0(5.5, 8), vy: R0(-.1, .35), vz: d[1] * R0(5.5, 8), fl: 1.6, ph: R0(0, 6), rot: R0(0, 6), rv: R0(2, 5), w: R0(.075, .125), c: P[floor(Math.random() * P.length)].map(v => v * 1.5), life: R0(1.6, 2.6), fi: .25, fo: .7 }); });
  S.ps.rate('gline', 5.6 * on, dt, () => { const a = R0(-3.5, 1), b = R0(-1, 1) * 3.6, x = x0 + d[0] * a + px * b, z = z0 + d[1] * a + pz * b; S.ps.add({ k: 'wind', x, y: W.hAt(x, z) + R0(.6, 2.0), z, ox: x, oz: z, ph: R0(0, 6), dx: d[0], dz: d[1], vx: 0, vy: 0, vz: 0, w: R0(.022, .075), c: S.dim ? [.62, .70, .86] : [1.15, 1.12, 1.02], life: R0(1.0, 1.5) }); });
}

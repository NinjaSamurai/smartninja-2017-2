'use strict';
/* ===== 16-bit style procedural graphics =====
   Sprites are drawn as flat "materials" on a pixel grid, then auto-shaded
   (top/left light rim, bottom/right shadow rim) and outlined, giving the
   3-tone SNES look. Terrain is rendered per pixel with organic blended edges. */

/* ----- noise ----- */
const rgb = h => hexRGB(h);
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

/* ----- pixel grid ----- */

/* ----- character materials ----- */

/* ----- humanoid frames (40x40, feet anchor at 20,36; design coords offset 4,7) ----- */

/* ----- animals (side view) ----- */

const renKey = () => 'ren_' + (P.eq && P.eq.weapon || 'worn_blade');

/* ----- object sprites (y-sorted map props) ----- */

/* ----- tile categories ----- */
const SOLID_TILES = 'TPhvb~#cHRDxgjrmWtloCkIpuw"UXOVKL';
const isSolidTile = ch => SOLID_TILES.indexOf(ch) >= 0;
const SOFT = '.,az~fp';
const OBJS = 'TPhvbrgjltoCkIu"UXOVKLQ';
const BREAKABLE = '"UX';
const BASE_TILES = OBJS + '_';
const OPAQUE = 'TPhbc#HRDmWwK';

/* ----- prerendered map ground + static layer ----- */

/* ----- animated overlays (water, waterfalls, embers) ----- */

/* ----- effect sprites ----- */

/* ----- particles (screen space) ----- */
const Parts = {
  list: [], kind: null,
  set(k) { if (this.kind !== k) { this.kind = k; this.list = []; } },
  update(dt) {
    const k = this.kind;
    if (typeof R3 !== 'undefined' && R3.active && typeof G !== 'undefined' && G.mode === 'map') { this.list.length = 0; return; }
    if (k) { const rate = { embers: 22, leaves: 5, petals: 9, mist: 1.2, dust: 4, fireflies: 1.5, rain: 140 }[k] || 0; let n = rate * dt; while (n > 0) { if (Math.random() < n) this.spawn(k); n -= 1; } }
    for (const p of this.list) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.sway) p.x += Math.sin(p.t * p.sway) * 0.4; }
    if (k === 'rain' && typeof G !== 'undefined' && G.cam) for (const p of this.list) if (p.k === 'rain' && p.t >= p.life && !p.sp) { p.sp = 1; addDecal({ kind: 'splash', x: p.x + G.cam.x, y: p.y + G.cam.y, life: 0.3 }); }
    this.list = this.list.filter(p => p.t < p.life && p.y < VH + 20 && p.y > -30 && p.x > -40 && p.x < VW + 40);
  },
  spawn(k) {
    const p = { t: 0, x: Math.random() * VW, y: 0, vx: 0, vy: 0, life: 6, k };
    if (k === 'embers') { p.y = VH + 4; p.vx = R.f(-8, 8); p.vy = R.f(-30, -12); p.life = R.f(3, 8); p.sway = 2; }
    else if (k === 'leaves') { p.y = -6; p.vx = R.f(8, 20); p.vy = R.f(14, 24); p.life = 20; p.sway = 2.5; p.c = R.pick(['#b8401c', '#d07020', '#a02a18', '#c89030']); }
    else if (k === 'petals') { p.y = -6; p.vx = R.f(10, 24); p.vy = R.f(10, 20); p.life = 25; p.sway = 3; p.c = R.pick(['#f4c8d4', '#e8a8bc', '#fff0f4']); }
    else if (k === 'mist') { p.x = -40; p.y = R.f(0, VH); p.vx = R.f(6, 12); p.life = 60; p.r = R.f(30, 60); }
    else if (k === 'dust') { p.y = R.f(0, VH); p.vx = R.f(-3, 3); p.vy = R.f(-3, 3); p.life = R.f(4, 8); }
    else if (k === 'fireflies') { p.y = R.f(40, VH); p.vx = R.f(-6, 6); p.vy = R.f(-6, 6); p.life = R.f(3, 6); p.sway = 1.5; }
    else if (k === 'rain') { p.x = R.f(0, VW + 60); p.y = -10; p.vx = -70; p.vy = 420; p.life = R.f(0.25, 0.75); }
    this.list.push(p);
  },
  draw(g) {
    for (const p of this.list) {
      const fade = clamp(Math.min(1, p.t, p.life - p.t), 0, 1);
      if (p.k === 'embers') { g.fillStyle = 'rgba(255,' + (120 + Math.floor(Math.random() * 80)) + ',40,' + 0.8 * fade + ')'; g.fillRect(Math.round(p.x), Math.round(p.y), 1, 1); }
      else if (p.k === 'leaves' || p.k === 'petals') { g.fillStyle = p.c; g.globalAlpha = 0.9 * fade; g.fillRect(Math.round(p.x), Math.round(p.y), 2, 1); g.fillRect(Math.round(p.x + Math.sin(p.t * 4)), Math.round(p.y) + 1, 1, 1); g.globalAlpha = 1; }
      else if (p.k === 'mist') { g.fillStyle = 'rgba(230,236,240,' + 0.07 * fade + ')'; g.beginPath(); g.arc(p.x, p.y, p.r, 0, Math.PI * 2); g.fill(); }
      else if (p.k === 'dust') { g.fillStyle = 'rgba(200,180,150,' + 0.35 * fade + ')'; g.fillRect(Math.round(p.x), Math.round(p.y), 1, 1); }
      else if (p.k === 'rain') { g.strokeStyle = 'rgba(190,210,235,.45)'; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - 1.5, p.y + 8); g.stroke(); }
      else if (p.k === 'fireflies') { g.fillStyle = 'rgba(210,255,120,' + (0.5 + 0.5 * Math.sin(p.t * 6)) * fade + ')'; g.fillRect(Math.round(p.x), Math.round(p.y), 1, 1); }
    }
  },
};

/* ----- lighting ----- */

/* ----- text & windows ----- */
function rrect(x, y, w, h, r) {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function wrap(s, maxW, size, bold, italic) {
  ctx.font = font(size || 11, bold, italic);
  const out = [];
  for (const para of String(s).split('\n')) {
    const words = para.split(' '); let line = '';
    for (const w of words) { const t = line ? line + ' ' + w : w; if (ctx.measureText(t).width > maxW && line) { out.push(line); line = w; } else line = t; }
    out.push(line);
  }
  return out;
}

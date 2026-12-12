'use strict';
/* ===== Physics & world sensing =====
   Circle-vs-tile collision with sliding (rounds corners naturally), momentum integration,
   soft actor separation, noise events for stealth AI, light sampling for visibility,
   ground decals (footprints, blood, scorch marks). */

function solidFor(e, tx, ty) {
  const ch = tileAt(tx, ty);
  if (ch === null || isSolidTile(ch)) return true;
  const ex = exitAt(tx, ty);
  if (ex) { if (!e.isPlayer) return true; if ((ex.cond && !ex.cond()) || G.inFight) return true; }
  return false;
}
function resolveTiles(e) {
  const r = e.r || 5; let hit = false;
  for (let pass = 0; pass < 2; pass++) {
    const cy = e.y - 3;
    const x0 = Math.floor((e.x - r) / 16), x1 = Math.floor((e.x + r) / 16), y0 = Math.floor((cy - r) / 16), y1 = Math.floor((cy + r) / 16);
    for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) {
      if (!solidFor(e, tx, ty)) continue;
      const c2 = e.y - 3, px = clamp(e.x, tx * 16, tx * 16 + 16), py = clamp(c2, ty * 16, ty * 16 + 16);
      const dx = e.x - px, dy = c2 - py, d = Math.hypot(dx, dy);
      if (d >= r) continue;
      if (d < 0.001) {
        const l = e.x - tx * 16, rr = tx * 16 + 16 - e.x, u = c2 - ty * 16, b = ty * 16 + 16 - c2, m = Math.min(l, rr, u, b);
        if (m === l) e.x = tx * 16 - r; else if (m === rr) e.x = tx * 16 + 16 + r; else if (m === u) e.y = ty * 16 - r + 3; else e.y = ty * 16 + 16 + r + 3;
      } else { e.x += dx / d * (r - d); e.y += dy / d * (r - d); }
      hit = true;
    }
  }
  return hit;
}
function moveActor(e, dx, dy) {
  const n = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / 3));
  let hit = false;
  for (let i = 0; i < n; i++) { e.x += dx / n; e.y += dy / n; if (resolveTiles(e)) hit = true; }
  for (const nn of G.map.npcs) if (visibleNpc(nn)) {
    const ddx = e.x - nn.px, ddy = e.y - nn.py, d = Math.hypot(ddx, ddy), m = (e.r || 5) + 6;
    if (d < m && d > 0.01) { e.x += ddx / d * (m - d); e.y += ddy / d * (m - d); hit = true; resolveTiles(e); }
  }
  return hit;
}
const approach = (v, target, rate, dt) => v + (target - v) * (1 - Math.exp(-rate * dt));
function physicsStep(e, dt) {
  const ox = e.x, oy = e.y, hit = moveActor(e, e.vx * dt, e.vy * dt);
  if (hit && dt > 0) { e.vx = (e.x - ox) / dt; e.vy = (e.y - oy) / dt; }
  return Math.hypot(e.x - ox, e.y - oy);
}
// legacy helper used by older code paths (pushes, knockback)
function substepMove(e, dx, dy) {
  const ox = e.x, oy = e.y; moveActor(e, dx, dy);
  return [Math.abs((e.x - ox) - dx) > 0.5, Math.abs((e.y - oy) - dy) > 0.5];
}
function boxFreeCircle(x, y, r) {
  const fake = { x, y, r, isPlayer: false };
  for (let ty = Math.floor((y - 3 - r) / 16); ty <= Math.floor((y - 3 + r) / 16); ty++) for (let tx = Math.floor((x - r) / 16); tx <= Math.floor((x + r) / 16); tx++) if (solidFor(fake, tx, ty)) {
    const px = clamp(x, tx * 16, tx * 16 + 16), py = clamp(y - 3, ty * 16, ty * 16 + 16); if (Math.hypot(x - px, y - 3 - py) < r) return false;
  }
  return true;
}
function separateActors(list) {
  for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
    const a = list[i], b = list[j]; if (a.dead || b.dead || a.down || b.down) continue;
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), m = (a.r || 5) + (b.r || 5);
    if (d > 0.01 && d < m) {
      const ma = a.mass || 1, mb = b.mass || 1, push = (m - d), ka = mb / (ma + mb), kb = ma / (ma + mb);
      a.x -= dx / d * push * ka; a.y -= dy / d * push * ka; b.x += dx / d * push * kb; b.y += dy / d * push * kb;
      resolveTiles(a); resolveTiles(b);
    }
  }
}
function losClear(a, b) {
  const d = Math.hypot(b.x - a.x, b.y - a.y), n = Math.ceil(d / 8);
  for (let i = 1; i < n; i++) { const x = a.x + (b.x - a.x) * i / n, y = a.y - 8 + (b.y - a.y) * i / n; const ch = tileAt(Math.floor(x / 16), Math.floor(y / 16)); if (ch && OPAQUE.indexOf(ch) >= 0) return false; }
  return true;
}

/* ----- noise ----- */
function makeNoise(x, y, r, src) { G.noises.push({ x, y, r, src, t: 0 }); }

/* ----- light ----- */
function buildLightSources(m) {
  m.lightSrc = [];
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) {
    const ch = m.grid[y][x];
    if (ch === 't') m.lightSrc.push({ x: x * 16 + 8, y: y * 16 + 8, r: 90 });
    else if (ch === 'l') m.lightSrc.push({ x: x * 16 + 8, y: y * 16 + 8, r: 56 });
    else if (ch === 'x' && (x + y) % 3 === 0) m.lightSrc.push({ x: x * 16 + 8, y: y * 16 + 8, r: 44 });
    else if (ch === 'L') m.lightSrc.push({ x: x * 16 + 8, y: y * 16 + 8, r: 70, lantern: [x, y] });
  }
}
function lightAt(x, y) {
  const m = G.map; if (!m.dark) return 1;
  let v = 1 - m.dark * 0.9;
  for (const s of m.lightSrc || []) { if (s.lantern && !m.lit[s.lantern[0] + ',' + s.lantern[1]]) continue; const d = Math.hypot(s.x - x, s.y - y); if (d < s.r) v += (1 - d / s.r) * 0.9; }
  return clamp(v, 0.12, 1);
}
function nearestLight(x, y) {
  let best = null, bd = 1e9;
  for (const s of G.map.lightSrc || []) { const d = Math.hypot(s.x - x, s.y - y); if (d < bd && d < s.r * 1.4) { bd = d; best = s; } }
  return best;
}

/* ----- ground decals ----- */
function addDecal(d) { G.decals.push(Object.assign({ t: 0, life: 12 }, d)); if (G.decals.length > 220) G.decals.shift(); }
function bloodBurst(x, y, n, dirx, diry) {
  if (G.flags.noBlood) return;
  for (let i = 0; i < n; i++) {
    const a = Math.atan2(diry || 0, dirx || 1) + R.f(-0.9, 0.9), sp = R.f(30, 90);
    G.fx.push({ type: 'blood', x, y: y - 8, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 30, z: 8, vz: R.f(20, 60), t: 0, life: 0.8, gy: y + R.f(-3, 4) });
  }
}
function updateDecals(dt) { for (const d of G.decals) d.t += dt; G.decals = G.decals.filter(d => d.t < d.life); }
function drawDecals(cx, cy) {
  for (const d of G.decals) {
    const a = clamp(Math.min(1, (d.life - d.t) / 3), 0, 1) * (d.a || 1), x = Math.round(d.x - cx), y = Math.round(d.y - cy);
    if (x < -20 || y < -20 || x > VW + 20 || y > VH + 20) continue;
    ctx.globalAlpha = a;
    if (d.kind === 'foot') { ctx.fillStyle = d.col || 'rgba(40,24,12,.35)'; ctx.fillRect(x, y, 2, 1); ctx.fillRect(x + (d.side ? 3 : -3), y - 2, 2, 1); }
    else if (d.kind === 'blood') { ctx.fillStyle = d.col || '#5a0c0c'; ctx.fillRect(x, y, d.s || 1, Math.max(1, (d.s || 1) - 1)); }
    else if (d.kind === 'scorch') { ctx.fillStyle = 'rgba(10,8,6,.55)'; ctx.beginPath(); ctx.ellipse(x, y, 18, 9, 0, 0, Math.PI * 2); ctx.fill(); }
    else if (d.kind === 'splash') { const k = d.t / d.life; ctx.strokeStyle = 'rgba(200,220,240,' + (0.6 * (1 - k)) + ')'; ctx.beginPath(); ctx.ellipse(x, y, 1 + k * 4, 0.5 + k * 1.6, 0, 0, Math.PI * 2); ctx.stroke(); }
    ctx.globalAlpha = 1;
  }
}

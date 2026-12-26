'use strict';
/* ===== Real-time action combat: player controller, enemies, projectiles, companion ===== */
const DV = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const dirOf = (dx, dy) => Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
/* every actor has a free facing angle `ang`; the 4-way `dir` stays for story scripts. Setting only
   `dir` (cutscenes, level data) wins over a stale angle. */
const DA = { right: 0, down: Math.PI / 2, left: Math.PI, up: -Math.PI / 2 };
function angOf(a) { const b = DA[a.dir] || 0; if (a.ang == null || Math.cos(a.ang - b) < 0.47) a.ang = b; return a.ang; }
const fv = a => { const r = angOf(a); return [Math.cos(r), Math.sin(r)]; };
function face(a, dx, dy) { if (!dx && !dy) return; a.ang = Math.atan2(dy, dx); a.dir = dirOf(dx, dy); }
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

/* ---------- small helpers ---------- */
const SHADOW = {};
function shadowImg(w) {
  if (SHADOW[w]) return SHADOW[w];
  const h = Math.max(3, Math.round(w * 0.36)), c = mkCanvas(w, h), g = c.getContext('2d');
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const dx = (x + 0.5 - w / 2) / (w / 2), dy = (y + 0.5 - h / 2) / (h / 2); if (dx * dx + dy * dy <= 1) { g.fillStyle = 'rgba(0,0,0,' + (dx * dx + dy * dy < 0.45 ? 0.32 : 0.2) + ')'; g.fillRect(x, y, 1, 1); } }
  return (SHADOW[w] = c);
}
function drawActor(key, anim, dir, f, sx, sy, o = {}) {
  const sc = o.scale || 1, m = G.map;
  const img = o.tint ? sprTint(key, anim, dir, f, o.tint) : sprFrame(key, anim, dir, f);
  // reflection in water directly below
  if (o.wx != null && m && anim !== 'dead') {
    const tx = Math.floor(o.wx / 16), ty = Math.floor(o.wy / 16);
    if (tileAt(tx, ty + 1) === '~') {
      ctx.save(); ctx.beginPath();
      for (let k = 1; k <= 2; k++) for (let dx = -1; dx <= 1; dx++) if (tileAt(tx + dx, ty + k) === '~') ctx.rect((tx + dx) * 16 - G.cam.x + (sx - (o.wx - G.cam.x)), (ty + k) * 16 - G.cam.y + (sy - (o.wy - G.cam.y)), 16, 16);
      ctx.clip(); ctx.globalAlpha = 0.28 * (o.alpha == null ? 1 : o.alpha);
      ctx.translate(Math.round(sx), Math.round(sy) + 2); ctx.scale(1, -1);
      ctx.drawImage(img, Math.round(-ANCHOR_X * sc), Math.round(-ANCHOR_Y * sc + (o.z || 0)), 40 * sc, 40 * sc);
      ctx.restore(); ctx.globalAlpha = 1;
    }
  }
  // directional shadow: from nearest light at night, from the sun by day
  const sh = shadowImg(Math.round(12 * sc));
  let lx = 0.35, ly = 0.25, len = 1.15;
  if (m && m.dark && o.wx != null) { const L = nearestLight(o.wx, o.wy); if (L) { const dx = o.wx - L.x, dy = o.wy - L.y, d = Math.hypot(dx, dy) || 1; lx = dx / d; ly = dy / d * 0.6; len = 1 + clamp(1 - d / L.r, 0, 1) * 0.3 + d / 120; } else { lx = 0; ly = 0; len = 1; } }
  ctx.save(); ctx.translate(Math.round(sx + lx * 3 * sc), Math.round(sy + ly * 2 * sc)); ctx.rotate(Math.atan2(ly, lx || 0.0001) * (lx || ly ? 1 : 0) * 0.35);
  ctx.scale(len, 1); ctx.drawImage(sh, Math.round(-sh.width / 2), Math.round(-sh.height / 2)); ctx.restore();
  if (o.alpha != null) ctx.globalAlpha = o.alpha;
  const X = Math.round(sx - ANCHOR_X * sc), Y = Math.round(sy - ANCHOR_Y * sc - (o.z || 0));
  if (o.tint && o.tint !== '#ffffff') { ctx.drawImage(sprFrame(key, anim, dir, f), X, Y, 40 * sc, 40 * sc); ctx.globalAlpha = 0.55 * (o.alpha == null ? 1 : o.alpha); }
  ctx.drawImage(img, X, Y, 40 * sc, 40 * sc);
  ctx.globalAlpha = 1;
}
function fxAdd(type, o) { G.fx.push(Object.assign({ type, t: 0, life: 0.3 }, o)); }
function num(x, y, s, col, big) { G.fx.push({ type: 'num', x: x + R.f(-4, 4), y, s: String(s), col, big, t: 0, life: 0.9 }); }
function puff(x, y, n = 8, col) { for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, sp = R.f(10, 40); G.fx.push({ type: 'puff', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 10, r: R.f(2, 5), col: col || '#c8c8d0', t: 0, life: R.f(0.4, 0.8) }); } }
const bannerMsgs = [];
function banner(s, col) { bannerMsgs.push({ s, col, t: 0 }); if (bannerMsgs.length > 3) bannerMsgs.shift(); }

/* ---------- techniques ---------- */
function useTech(p) {
  const id = P.active;
  if (!id) { toast('No technique set — press W to open the technique wheel.'); return; }
  if (TOOLS[id]) { useTool(p, id); return; }
  if (ITEMS[id] && ITEMS[id].type === 'use' && !SKILLS[id]) {
    const [ok, msg] = consumeItem(id, p);
    if (ok) { fxAdd('heal', { x: p.x, y: p.y - 4, life: 0.8 }); num(p.x, p.y - 30, msg, '#a0e8a0'); }
    else { Snd.sfx('buzz'); num(p.x, p.y - 30, msg, '#e0b080'); }
    return;
  }
  const sk = SKILLS[id];
  if (P.ki < sk.ki) { Snd.sfx('buzz'); num(p.x, p.y - 30, 'Not enough Ki', '#8ab0e0'); return; }
  P.ki -= sk.ki;
  const [dx, dy] = fv(p);
  switch (id) {
    case 'breath': p.state = 'cast'; p.t = 0; break;
    case 'smoke':
      Snd.sfx('smoke'); puff(p.x, p.y - 8, 26, '#b4b4bc'); p.smokeT = 4.5;
      for (const e of G.ents) if (!e.dead && e.state !== 'idle' && e.state !== 'broken') { e.state = 'search'; e.t = 0; e.aware = 0.4; e.token = false; e.lastSeen = { x: p.x + R.f(-40, 40), y: p.y + R.f(-40, 40) }; e.move = null; }
      banner('You vanish into the smoke.'); break;
    case 'blind':
      Snd.sfx('smoke'); for (let i = 0; i < 14; i++) { const a = Math.atan2(dy, dx) + R.f(-0.6, 0.6), sp = R.f(40, 110); G.fx.push({ type: 'puff', x: p.x, y: p.y - 9, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: R.f(2, 4), col: '#c8b490', t: 0, life: 0.6 }); }
      for (const e of G.ents) if (!e.dead && inArc(p.x, p.y - 9, [dx, dy], e.x, e.y - 8, 60 + e.rad, 0.7)) { e.st.blind = e.boss ? 2.5 : 5; e.state = 'blind'; e.t = 0; e.move = null; e.token = false; num(e.x, e.y - 30, 'Blinded', '#e0d090'); }
      break;
    case 'iai': p.state = 'dash'; p.t = 0; p.inv = 0.3; p.hits = new Set(); Snd.sfx('slash'); Flash.go('#ffffff', 0.25); break;
    case 'needle': Snd.sfx('throw'); G.proj.push({ x: p.x + dx * 6, y: p.y - 9, vx: dx * 340, vy: dy * 340, owner: 'player', kind: 'needle', mult: 0.6, poison: true, life: 0.8, t: 0 }); break;
    case 'mist': startSpin(p, 1.3); p.inv = 0.4; fxAdd('mist', { x: p.x, y: p.y - 8, life: 0.4 }); break;
    case 'stitch': Snd.sfx('throw'); G.proj.push({ x: p.x + dx * 6, y: p.y - 9, vx: dx * 300, vy: dy * 300, owner: 'player', kind: 'kunai', mult: 1.2, stun: true, life: 0.9, t: 0 }); break;
    case 'camellia': {
      const together = (G.party || []).some(c => c.kind === 'yuki' && !c.down) && F('yukiRevealed');
      Flash.go('#c02030', 0.7); Shake.go(0.4, 3); Snd.sfx('crit'); G.hitstop = 0.2;
      banner(together ? 'Ren and Yuki strike as one — Tsubaki-otoshi!' : 'Tsubaki-otoshi!', '#f0a0b0');
      for (let i = 0; i < 40; i++) G.fx.push({ type: 'petal', x: R.f(0, VW) + G.cam.x, y: R.f(-20, VH) + G.cam.y, vx: R.f(-20, 20), vy: R.f(30, 70), t: 0, life: R.f(1, 2) });
      for (const e of G.ents) if (!e.dead && Math.abs(e.x - p.x) < VW / 2 + 20 && Math.abs(e.y - p.y) < VH / 2 + 20) damageEnemy(e, together ? 3.6 : 3.0, { heavy: true, critBonus: 0.15, noBlock: true });
      break;
    }
  }
}

/* ---------- projectiles & pickups ---------- */
function updateProj(dt) {
  for (const pr of G.proj) {
    if (pr.dead) continue;
    pr.t += dt; pr.x += pr.vx * dt; pr.y += pr.vy * dt;
    if (pr.t > pr.life) { pr.dead = true; continue; }
    const ch = tileAt(Math.floor(pr.x / 16), Math.floor((pr.y + 6) / 16));
    if (ch && isSolidTile(ch) && '~p'.indexOf(ch) < 0) { pr.dead = true; fxAdd('spark', { x: pr.x, y: pr.y, life: 0.2 }); continue; }
    if (pr.owner === 'enemy') {
      const p = G.pl;
      if (Math.hypot(pr.x - p.x, pr.y - (p.y - 8)) < 8 && p.state !== 'roll') { pr.dead = true; hurtPlayer(pr.src || { atk: 20 }, pr.mult, { fromX: pr.x - pr.vx * 0.05, fromY: pr.y - pr.vy * 0.05, unblockable: pr.kind === 'bullet' }); }
      else { for (const c of companions()) if (Math.hypot(pr.x - c.x, pr.y - (c.y - 8)) < 8) { pr.dead = true; hurtCompanion(c, pr.src || { atk: 20 }, pr.mult); break; } }
    } else {
      for (const e of G.ents) if (!e.dead && Math.hypot(pr.x - e.x, pr.y - (e.y - 8 * e.scale)) < e.rad + 4) {
        pr.dead = true;
        damageEnemy(e, pr.mult, { proj: true, fromX: pr.x - pr.vx * 0.1, fromY: pr.y - pr.vy * 0.1, atk: pr.atk, yuki: pr.yuki });
        if (pr.poison && !e.dead) { e.st.poison = 5; num(e.x, e.y - 34, 'Poisoned', '#a0e060'); }
        if (pr.stun && !e.dead) { e.st.stun = e.boss ? 1.2 : 2.5; num(e.x, e.y - 34, 'Pinned', '#e0d090'); }
        break;
      }
    }
  }
  G.proj = G.proj.filter(p => !p.dead);
  const p = G.pl;
  for (const k of G.picks) {
    k.t += dt; k.vz -= 260 * dt; k.z = Math.max(0, k.z + k.vz * dt); if (k.z === 0) k.vz = Math.abs(k.vz) > 30 ? -k.vz * 0.4 : 0;
    const d = Math.hypot(p.x - k.x, p.y - k.y);
    if (k.t > 0.4 && d < 30) { k.x += (p.x - k.x) / (d || 1) * 170 * dt; k.y += (p.y - k.y) / (d || 1) * 170 * dt; }
    if (k.t > 0.4 && d < 8) {
      k.dead = true; Snd.sfx('pickup');
      if (k.kind === 'coin') G.gold += k.val;
      else if (k.kind === 'heal') { const h = Math.round(maxHP() * 0.15) + 8; P.hp = Math.min(maxHP(), P.hp + h); num(p.x, p.y - 28, '+' + h, '#8af08a'); }
      else { P.ki = Math.min(maxKi(), P.ki + 5); num(p.x, p.y - 28, '+5 Ki', '#8ac0f0'); }
    }
    if (k.t > 20) k.dead = true;
  }
  G.picks = G.picks.filter(k => !k.dead);
}

/* ---------- flow-field pathfinding toward the player ---------- */
function updateFlow() {
  const m = G.map, p = G.pl, ptx = Math.floor(p.x / 16), pty = Math.floor((p.y - 3) / 16), key = G.mapId + ptx + ',' + pty;
  if (G.flowKey === key) return;
  G.flowKey = key;
  const W = m.w, H = m.h, d = G.flow && G.flow.length === W * H ? G.flow : new Int16Array(W * H);
  d.fill(-1);
  if (ptx < 0 || pty < 0 || ptx >= W || pty >= H) { G.flow = d; return; }
  const q = [ptx + pty * W]; d[q[0]] = 0;
  for (let qi = 0; qi < q.length; qi++) {
    const i = q[qi], x = i % W, y = (i / W) | 0, nd = d[i] + 1; if (nd > 40) continue;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const j = nx + ny * W; if (d[j] >= 0) continue;
      const ch = m.grid[ny][nx]; if (isSolidTile(ch) || exitAt(nx, ny)) continue;
      d[j] = nd; q.push(j);
    }
  }
  G.flow = d;
}
function flowTarget(e) {
  const m = G.map, W = m.w, tx = Math.floor(e.x / 16), ty = Math.floor((e.y - 3) / 16), f = G.flow;
  if (!f) return null;
  const cur = f[tx + ty * W]; let best = null, bv = cur < 0 ? 9999 : cur;
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    const nx = tx + dx, ny = ty + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= m.h) continue;
    if (dx && dy && (f[nx + ty * W] < 0 || f[tx + ny * W] < 0)) continue;
    const v = f[nx + ny * W]; if (v >= 0 && v < bv) { bv = v; best = { x: nx * 16 + 8, y: ny * 16 + 12 }; }
  }
  return best;
}
/* ---------- world update & drawing ---------- */
function updateCombat(dt) {
  const p = G.pl;
  if (Math.hypot(p.x - (G.trailLast ? G.trailLast.x : 0), p.y - (G.trailLast ? G.trailLast.y : 0)) > 2) { G.trailLast = { x: p.x, y: p.y }; G.trail.push(G.trailLast); if (G.trail.length > 40) G.trail.shift(); }
  updateFlow();
  const vis = visibility();
  for (const e of G.ents) updateEnemy(e, dt, vis);
  G.noises = [];
  if (G.swing) { G.swing.t += dt; if (G.swing.t > 0.3) G.swing = null; }
  G.ents = G.ents.filter(e => !(e.dead && e.alpha <= 0));
  updateProj(dt);
  updateCompanions(dt);
  separateActors([G.pl, ...G.ents.filter(e => !e.dead), ...(G.party || [])]);
  updateGadgets(dt);
  updateDecals(dt);
  const alerted = G.ents.some(e => !e.dead && inCombat(e) && Math.hypot(e.x - p.x, e.y - p.y) < 260);
  Music.setIntensity(alerted || G.inFight ? 1 : 0);
  let tense = 0; for (const e of G.ents) if (!e.dead && !inCombat(e) && e.aware > 0.05 && Math.hypot(e.x - p.x, e.y - p.y) < 320) tense = Math.max(tense, Math.min(1, e.aware * 1.6 + (e.state === 'search' || e.state === 'suspicious' ? 0.4 : 0)));
  Music.setTension(tense);
  if (G.fightRes) {
    const { o, list, r } = G.fightRes;
    if (o.endWhen && o.endWhen({ enemies: list })) { G.fightRes = null; r('special'); }
    else if (list.every(e => e.dead)) { G.fightDone = (G.fightDone || 0) + dt; if (G.fightDone > 1.0) { G.fightDone = 0; G.fightRes = null; r('win'); } }
  }
}
function updateFx(dt) {
  for (const f of G.fx) {
    f.t += dt;
    if (f.type === 'blood') { f.x += f.vx * dt; f.vz -= 300 * dt; f.z += f.vz * dt; f.y += f.vy * dt * 0.3; if (f.z <= 0) { f.t = f.life; addDecal({ kind: 'blood', x: f.x, y: f.gy, s: R.i(1, 2), life: 16, col: R.pick(['#5a0c0c', '#6e1010', '#4a0a0a']) }); } continue; }
    if (f.vx != null) { f.x += f.vx * dt; f.y += f.vy * dt; if (f.type === 'puff') { f.vx *= 0.92; f.vy *= 0.92; } }
  }
  G.fx = G.fx.filter(f => f.t < f.life);
  for (const b of bannerMsgs) b.t += dt;
  while (bannerMsgs.length && bannerMsgs[0].t > 2.4) bannerMsgs.shift();
}
// Mark-of-the-Ninja style "last known position": a pale ghost where searching guards think you are
function drawLastKnown(proj) {
  const seen = [];
  for (const e of G.ents) if (!e.dead && e.state === 'search' && e.lastSeen && !seen.some(s => Math.hypot(s.x - e.lastSeen.x, s.y - e.lastSeen.y) < 24)) seen.push(e.lastSeen);
  if (!seen.length) return;
  const a = 0.2 + 0.08 * Math.sin(G.time * 4);
  for (const s of seen) { if (Math.hypot(s.x - G.pl.x, s.y - G.pl.y) < 24) continue; const [x, y] = proj(s.x, s.y); drawActor(renKey(), 'idle', 'down', 0, x, y, { tint: '#9cb4ff', alpha: a }); }
}
function combatDrawables(list, cx, cy) {
  const p = G.pl;
  list.push({ y: -1e9, draw: () => drawLastKnown((x, y) => [x - cx, y - cy]) });
  let pt = null; if (p.flash > 0 && Math.floor(p.flash * 20) % 2 === 0) pt = '#ffffff';
  const pal = p.smokeT > 0 ? 0.45 : 1;
  list.push({ y: p.y, draw: () => {
    drawActor(renKey(), p.anim, p.dir, (p.anim === 'walk' || p.anim === 'run' || p.anim === 'crouch') ? Math.floor(p.af) % 4 : p.af | 0, p.x - cx, p.y - cy, { tint: pt, alpha: pal, wx: p.x, wy: p.y });
    if (p.liftItem) { const ic = itemIcon(p.liftItem); ctx.drawImage(ic, Math.round(p.x - cx - 8), Math.round(p.y - cy - 46)); if (Math.floor(G.time * 10) % 3 === 0) ctx.drawImage(sparkSprite(1), Math.round(p.x - cx + 4), Math.round(p.y - cy - 50)); }
    if (p.charged && Math.floor(G.time * 12) % 2 === 0) { const [dx, dy] = DV[p.dir]; ctx.drawImage(sparkSprite(1), Math.round(p.x - cx + dx * 10 - 7), Math.round(p.y - cy - 12 + dy * 8 - 7)); }
  } });
  for (const c of G.party || []) {
    const ct = c.flash > 0 && Math.floor(c.flash * 20) % 2 === 0 ? '#ffffff' : null;
    const dir = c.kind === 'kuro' ? (c.vx < -5 ? 'left' : c.vx > 5 ? 'right' : (c.lastH || 'right')) : c.dir; if (c.kind === 'kuro') c.lastH = dir;
    list.push({ y: c.y, draw: () => drawActor(c.spr, c.anim, dir, (c.anim === 'walk' || c.anim === 'run') ? Math.floor(c.af) % 4 : c.anim === 'atk' ? 1 : 0, c.x - cx, c.y - cy, { tint: ct, wx: c.x, wy: c.y }) });
  }
  for (const e of G.ents) {
    list.push({ y: e.y, draw: () => {
      let tint = null;
      if (e.flash > 0) tint = '#ffffff';
      else if (e.state === 'wind' && Math.floor(e.t * 16) % 2 === 0 && e.move !== 'shoot') tint = e.perilous ? '#ff2020' : '#ff6040';
      const f = (e.anim === 'walk' || e.anim === 'run') ? Math.floor(e.af) % 4 : e.af | 0;
      const dir = SPR_ANIMAL(e) ? ((G.pl.x < e.x) ? 'left' : 'right') : e.dir;
      drawActor(e.spr, e.anim, dir, e.dead ? 0 : f, e.x - cx, e.y - cy, { tint, alpha: e.alpha * (e.st.stun > 0 ? 0.85 : 1), z: e.z, scale: e.scale, wx: e.x, wy: e.y });
      if (e.dead) return;
      const top = e.y - cy - 26 * e.scale - (e.z || 0), ex = e.x - cx;
      if (e.state === 'alert') text('!', ex, top - 6, { size: 13, bold: true, align: 'center', color: '#ff4030' });
      else if (e.state === 'suspicious' || (e.aware > 0.05 && !inCombat(e))) { const a = clamp(e.aware, 0, 1); ctx.fillStyle = 'rgba(0,0,0,.6)'; ctx.fillRect(Math.round(ex - 5), Math.round(top - 4), 10, 2); ctx.fillStyle = a > 0.6 ? '#ff8040' : '#f0d070'; ctx.fillRect(Math.round(ex - 5), Math.round(top - 4), Math.round(10 * a), 2); text('?', ex, top - 15, { size: 11, bold: true, align: 'center', color: a > 0.6 ? '#ff9050' : '#e0d090' }); }
      else if (e.state === 'search') text('?', ex, top - 6, { size: 11, bold: true, align: 'center', color: '#a0a0b0' });
      else if (e.st.blind > 0 || e.st.stun > 0) text('✶', ex + Math.sin(G.time * 6) * 4, top - 4, { size: 9, align: 'center', color: '#f0e080' });
      if (e.state === 'wind' && e.perilous) text('危', ex, top - 16, { size: 13, bold: true, align: 'center', color: Math.floor(G.time * 10) % 2 ? '#ff3030' : '#ffd0d0' });
      if (e.marked > 0 && !inCombat(e)) { ctx.globalAlpha = Math.min(1, e.marked); text('▼', ex, top - 24, { size: 8, align: 'center', color: '#d8c890' }); ctx.globalAlpha = 1; }
      if (e.state === 'guard' || e.st.guard > 0) { ctx.strokeStyle = 'rgba(140,190,255,.7)'; ctx.beginPath(); const [fx, fy] = DV[e.dir]; ctx.arc(ex + fx * 8, e.y - cy - 10 + fy * 6, 9, 0, Math.PI * 2); ctx.stroke(); }
      if (!e.boss) {
        if (e.hp < e.maxhp) bar(Math.round(ex - 8), Math.round(e.y - cy + 3), 16, 2, e.hp, e.maxhp, '#e05030', 'rgba(0,0,0,.6)');
        if (e.posture > 1) bar(Math.round(ex - 8), Math.round(e.y - cy + 6), 16, 1, e.posture, e.postureMax, e.state === 'broken' ? '#ff4040' : '#f0b040', 'rgba(0,0,0,.5)');
      }
      if (G.dbTarget === e) { const k = 0.5 + 0.5 * Math.sin(G.time * 8); ctx.strokeStyle = 'rgba(255,60,40,' + (0.5 + k * 0.5) + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(ex, e.y - cy - 10 * e.scale, 9 + k * 2, 0, Math.PI * 2); ctx.stroke(); text(e.dbKind === 'assassinate' ? 'A: Assassinate' : 'A: Deathblow', ex, top - 26, { size: 9, bold: true, align: 'center', color: '#ff9080' }); }
    } });
  }
  for (const k of G.picks) list.push({ y: k.y, draw: () => { const s = shadowImg(6); ctx.drawImage(s, Math.round(k.x - cx - 3), Math.round(k.y - cy - 1)); if (k.t > 17 && Math.floor(k.t * 8) % 2) return; ctx.drawImage(pickupSprite(k.kind), Math.round(k.x - cx - 5), Math.round(k.y - cy - 9 - k.z)); } });
  if (G.digFound) { const d = G.digFound; list.push({ y: d[1] * 16, draw: () => { if (Math.floor(G.time * 4) % 2) ctx.drawImage(sparkSprite(2), Math.round(d[0] * 16 + 1 - cx), Math.round(d[1] * 16 - cy)); } }); }
}
const SPR_ANIMAL = e => !!charDef(e.spr).animal;
function drawGroundFx(cx, cy) {
  for (const e of G.ents) if (!e.dead && e.move === 'leap' && (e.state === 'wind' || e.state === 'act') && e.leapTo) {
    ctx.strokeStyle = 'rgba(255,60,40,' + (0.5 + 0.3 * Math.sin(G.time * 20)) + ')'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.ellipse(e.leapTo.x - cx, e.leapTo.y - cy, 30, 12, 0, 0, Math.PI * 2); ctx.stroke();
  }
  for (const f of G.fx) if (f.type === 'ring') { const k = f.t / f.life; ctx.strokeStyle = 'rgba(220,200,160,' + (1 - k) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(f.x - cx, f.y - cy, f.r * k, f.r * k * 0.4, 0, 0, Math.PI * 2); ctx.stroke(); }
}
function drawCombatOverlay(cx, cy) {
  for (const b of G.bombs) {
    const x = Math.round(b.x - cx), y = Math.round(b.y - cy);
    ctx.drawImage(shadowImg(10), x - 5, y - 2);
    const ic = (b.t > 1 && Math.floor(b.t * 12) % 2) ? whiteOf(itemIcon('horoku'), '#ff6040') : itemIcon('horoku');
    ctx.drawImage(ic, x - 8, y - 14);
    if (Math.random() < 0.7) G.fx.push({ type: 'puff', x: b.x + 2, y: b.y - 14, vx: R.f(-6, 6), vy: -14, r: 1, col: '#ffd060', t: 0, life: 0.25 });
  }
  for (const h of G.hazards) { const x = Math.round(h.x - cx), y = Math.round(h.y - cy); ctx.fillStyle = '#4a4a54'; for (const [ox, oy] of [[-6, -2], [0, 2], [5, -3], [-2, -6], [7, 3], [-7, 4]]) { ctx.fillRect(x + ox - 1, y + oy, 3, 1); ctx.fillRect(x + ox, y + oy - 1, 1, 3); } }
  for (const e of G.ents) if (e.aim && !e.dead && e.state === 'wind') {
    const lock = e.t > e.windT - 0.28; const ex = e.x - cx, ey = e.y - cy - 8;
    ctx.strokeStyle = lock ? 'rgba(255,40,30,' + (0.6 + 0.4 * Math.sin(G.time * 40)) + ')' : 'rgba(255,60,40,.35)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(e.aim.x - cx, e.aim.y - cy); ctx.stroke();
    if (Math.random() < 0.5) G.fx.push({ type: 'puff', x: e.x + R.f(-2, 2), y: e.y - 12, vx: 0, vy: -10, r: 1, col: '#ff9040', t: 0, life: 0.3 });
  }
  for (const pr of G.proj) {
    const x = Math.round(pr.x - cx), y = Math.round(pr.y - cy);
    ctx.drawImage(shadowImg(6), x - 3, y + 8);
    if (pr.kind === 'star') ctx.drawImage(starSprite(Math.floor(pr.t * 20) % 2), x - 4, y - 4);
    else if (pr.kind === 'bullet') { ctx.fillStyle = '#fff2b0'; ctx.fillRect(x - 1, y - 1, 3, 3); ctx.fillStyle = 'rgba(255,200,120,.4)'; ctx.fillRect(Math.round(x - pr.vx * 0.02), Math.round(y - pr.vy * 0.02), 2, 2); }
    else if (pr.kind === 'dart') { ctx.fillStyle = '#1a1a20'; ctx.fillRect(x - 2, y - 2, 4, 4); ctx.fillStyle = '#c02030'; ctx.fillRect(x - 1, y - 1, 2, 2); }
    else { ctx.fillStyle = pr.kind === 'needle' ? '#a0f070' : '#d8dce4'; const [dx, dy] = [Math.sign(pr.vx), Math.sign(pr.vy)]; for (let i = 0; i < 5; i++) ctx.fillRect(x - dx * i, y - dy * i, 1, 1); }
  }
  for (const f of G.fx) {
    const k = f.t / f.life, x = f.x - cx, y = f.y - cy;
    switch (f.type) {
      case 'slash': { const ph = Math.min(2, Math.floor(k * 3)); const s = slashSprite(f.dir, ph, f.big, f.enemy ? ['#a03030', '#f08060', '#fff0e0'] : f.trail, f.wide); if (f.alt) { ctx.save(); ctx.translate(Math.round(x), 0); ctx.scale(-1, 1); ctx.drawImage(s, Math.round(-s.width / 2), Math.round(y - s.height / 2)); ctx.restore(); ctx.globalAlpha = 1; break; } if (f.enemy) ctx.globalAlpha = 0.85; ctx.drawImage(s, Math.round(x - s.width / 2), Math.round(y - s.height / 2)); ctx.globalAlpha = 1; break; }
      case 'spin': { for (const d of ['down', 'left', 'up', 'right']) { const s = slashSprite(d, 1, f.big); ctx.globalAlpha = 1 - k; ctx.drawImage(s, Math.round(x - s.width / 2), Math.round(y - s.height / 2)); } ctx.globalAlpha = 1; break; }
      case 'mist': { ctx.fillStyle = 'rgba(200,220,255,' + 0.4 * (1 - k) + ')'; ctx.beginPath(); ctx.arc(x, y, 20 + 30 * k, 0, Math.PI * 2); ctx.fill(); break; }
      case 'thrust': { const [dx, dy] = DV[f.dir]; ctx.fillStyle = 'rgba(255,255,255,' + (1 - k) + ')'; for (let i = 8; i < 40; i += 2) ctx.fillRect(Math.round(x + dx * i), Math.round(y + dy * i), 2, 2); break; }
      case 'spark': ctx.drawImage(sparkSprite(Math.min(3, Math.floor(k * 4))), Math.round(x - 7), Math.round(y - 7)); break;
      case 'blood': ctx.fillStyle = '#7a1010'; ctx.fillRect(Math.round(x), Math.round(y - f.z + 8), 1, 2); break;
      case 'parry': { const r = 4 + k * 22; ctx.strokeStyle = 'rgba(255,250,220,' + (1 - k) + ')'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke(); ctx.lineWidth = 1; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28 + k; ctx.fillStyle = 'rgba(255,240,160,' + (1 - k) + ')'; ctx.fillRect(Math.round(x + Math.cos(a) * r * 1.3), Math.round(y + Math.sin(a) * r * 1.3), 2, 2); } break; }
      case 'puff': ctx.fillStyle = f.col; ctx.globalAlpha = 0.8 * (1 - k); const r = Math.round(f.r * (1 + k)); ctx.fillRect(Math.round(x - r), Math.round(y - r), r * 2, r * 2); ctx.globalAlpha = 1; break;
      case 'heal': for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(160,255,160,' + (1 - k) + ')'; ctx.fillRect(Math.round(x + Math.cos(i * 1.05 + k * 4) * 10), Math.round(y - 6 - k * 22 - i * 2), 2, 2); } break;
      case 'ghost': ctx.globalAlpha = 0.4 * (1 - k); ctx.drawImage(sprTint(renKey(), 'atk', f.dir, 1, '#80b0ff'), Math.round(x - ANCHOR_X), Math.round(y - ANCHOR_Y)); ctx.globalAlpha = 1; break;
      case 'petal': ctx.fillStyle = k < 0.8 ? '#e8708a' : '#f4b0c0'; ctx.fillRect(Math.round(x + Math.sin(f.t * 5) * 3), Math.round(y), 2, 2); break;
      case 'boom': { const r = 6 + k * 30; ctx.fillStyle = 'rgba(255,' + Math.floor(220 - k * 160) + ',80,' + (1 - k) + ')'; for (let a = 0; a < 12; a++) { const rr = r * (0.7 + 0.3 * Math.sin(a * 2.3 + f.t * 20)); ctx.fillRect(Math.round(x + Math.cos(a / 12 * 6.28) * rr - 3), Math.round(y + Math.sin(a / 12 * 6.28) * rr * 0.7 - 3), 6, 6); } ctx.fillStyle = 'rgba(255,255,220,' + (1 - k * 2) + ')'; ctx.fillRect(Math.round(x - r / 3), Math.round(y - r / 4), Math.round(r / 1.5), Math.round(r / 2)); break; }
      case 'num': { const yy = y - k * 18 - (k < 0.15 ? 0 : 3); ctx.globalAlpha = clamp(1.6 - k * 1.6, 0, 1); text(f.s, Math.round(x), Math.round(yy), { size: f.big ? 13 : 10, bold: true, align: 'center', color: f.col }); ctx.globalAlpha = 1; break; }
    }
  }
}

/* ---------- map population & scripted fights ---------- */
function populateMap(m) {
  G.ents = []; G.proj = []; G.picks = [];
  if (!m.enc) return;
  const tiles = [];
  const p = G.pl;
  for (let y = 1; y < m.h - 1; y++) for (let x = 1; x < m.w - 1; x++) {
    const ch = m.grid[y][x];
    if ((m.encTiles || '.,').indexOf(ch) < 0) continue;
    if (Math.hypot(x * 16 + 8 - p.x, y * 16 + 8 - p.y) < 120) continue;
    if (exitAt(x, y)) continue;
    if ((m.noSpawn || []).some(r => x >= r[0] && x < r[0] + r[2] && y >= r[1] && y < r[1] + r[3])) continue;
    if (m.npcs.some(n => visibleNpc(n) && Math.abs(n.x0 - x) < 4 && Math.abs(n.y0 - y) < 4)) continue;
    tiles.push([x, y]);
  }
  const n = m.spawnN || 8, used = [];
  for (let i = 0; i < n && tiles.length; i++) {
    let pick = null;
    for (let tries = 0; tries < 30; tries++) { const c = R.pick(tiles); if (used.every(u => Math.hypot(u[0] - c[0], u[1] - c[1]) > 6)) { pick = c; break; } }
    if (!pick) break; used.push(pick);
    const grp = R.pick(ENC[m.enc]);
    grp.forEach((id, k) => { const ox = (k % 2) * 18 - 9, oy = Math.floor(k / 2) * 14; const x = pick[0] * 16 + 8 + ox, y = pick[1] * 16 + 13 + oy; const e = spawnEnemy(id, canStandId(x, y) ? x : pick[0] * 16 + 8, canStandId(x, y) ? y : pick[1] * 16 + 13); e.dir = R.pick(['up', 'down', 'left', 'right']); });
  }
}
function canStandId(x, y) { return boxFreeCircle(x, y, 5); }
function spawnSpot(i, n) {
  const p = G.pl, [dx, dy] = fv(p);
  const px = -dy, py = dx;
  for (let r = 56; r > 16; r -= 8) {
    const x = p.x + dx * r + px * (i - (n - 1) / 2) * 28, y = p.y + dy * r + py * (i - (n - 1) / 2) * 28;
    if (canStandId(x, y)) return [x, y];
  }
  return [p.x + R.f(-20, 20), p.y + R.f(-20, 20)];
}
async function battle(ids, o = {}) {
  const spots = [];
  (o.replace || []).forEach(id => { const n = npcById(id); if (n) { spots.push([n.px, n.py, n.dir]); n.hidden = true; } });
  const list = ids.map((id, i) => {
    const s = spots[i] || spawnSpot(i, ids.length);
    const e = spawnEnemy(id, s[0], s[1], { fight: true });
    face(e, G.pl.x - e.x, G.pl.y - e.y); e.state = 'alert'; e.aware = 1; e.t = 0.1; e.cool = 0.6 + i * 0.4;
    return e;
  });
  const prevMusic = Music.cur;
  Music.play(o.music || (o.boss ? 'boss' : 'battle'));
  if (o.intro) banner(o.intro, '#f0c080');
  G.bossBar = o.boss ? (list.find(e => e.boss) || list[0]) : null;
  const prevBusy = G.busy; G.busy = false; G.inFight = true;
  const res = await new Promise(r => { G.fightRes = { r, o, list }; G.fightDone = 0; });
  G.inFight = false; G.bossBar = null; G.busy = prevBusy;
  if (res === 'special') { for (const e of list) { const i = G.ents.indexOf(e); if (i >= 0) G.ents.splice(i, 1); } }
  G.proj = G.proj.filter(p => p.owner !== 'enemy');
  if (o.restore) (o.replace || []).forEach(id => { const n = npcById(id); if (n) n.hidden = false; });
  if (G.pl.state === 'dead') await new Promise(() => {});
  G.pl.state = 'normal'; G.pl.charge = 0;
  if (!o.keepMusic) Music.play(o.afterMusic || prevMusic || G.map.music);
  return res;
}

async function gainXP(xp, sayFn) {
  sayFn = sayFn || (t => say(t));
  P.xp += xp;
  while (P.xp >= xpNext(P.lv)) {
    P.xp -= xpNext(P.lv); P.lv++;
    P.str++; P.agi++; P.end++; P.foc++; P.pts += 2;
    P.hp = maxHP(); P.ki = maxKi();
    Snd.sfx('level');
    await sayFn('Level ' + P.lv + '!  All stats +1, 2 training points');
    for (const c of G.party || []) { c.maxhp = Math.round(maxHP() * (c.kind === 'kuro' ? 0.55 : 0.8)); c.hp = c.maxhp; }
    for (const id in SKILLS) if (SKILLS[id].lv === P.lv && !P.skills.includes(id)) {
      P.skills.push(id); if (!P.active) P.active = id;
      Snd.sfx('item'); await sayFn('Learned ' + SKILLS[id].name + '!');
    }
  }
}

/* ---------- breakables, pushing, bombs, caltrops ---------- */
function breakTile(x, y) {
  const ch = tileAt(x, y); if (BREAKABLE.indexOf(ch) < 0) return;
  clearTile(x, y);
  const cx = x * 16 + 8, cy = y * 16 + 10;
  const col = ch === '"' ? ['#3f8440', '#2f6a34', '#5aa04a'] : ch === 'U' ? ['#a86a3e', '#7a4a2a', '#c88a5a'] : ['#94683e', '#7a5232', '#5a3c26'];
  for (let i = 0; i < 12; i++) { const a = Math.random() * 6.28, sp = R.f(20, 70); G.fx.push({ type: 'puff', x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 20, r: R.f(1, 2.5), col: R.pick(col), t: 0, life: R.f(0.3, 0.6) }); }
  Snd.sfx(ch === '"' ? 'cut' : 'break', { x: cx, y: cy }); if (ch !== '"') makeNoise(cx, cy, 90, 'player');
  const r = Math.random(), chance = ch === '"' ? 0.25 : ch === 'U' ? 0.65 : 0.75;
  if (r < chance) {
    const k = Math.random();
    const kind = k < 0.55 ? 'coin' : k < 0.8 ? 'heal' : 'ki';
    G.picks.push({ kind, val: kind === 'coin' ? R.i(2, ch === 'X' ? 15 : 8) : 0, x: cx, y: cy + 2, z: 4, vz: 60, t: 0 });
  }
  if (ch === 'X' && Math.random() < 0.12) { const it = R.pick(['onigiri', 'hyorogan', 'horoku', 'makibishi']); give(it, 1, true); toast('Found ' + ITEMS[it].name); }
}
function hitTiles(ox, oy, dir, reach, arc) {
  const t0x = Math.floor((ox - reach) / 16), t1x = Math.floor((ox + reach) / 16), t0y = Math.floor((oy - reach) / 16), t1y = Math.floor((oy + reach) / 16);
  for (let ty = t0y; ty <= t1y; ty++) for (let tx = t0x; tx <= t1x; tx++) {
    const ch = tileAt(tx, ty);
    if (ch && (BREAKABLE.indexOf(ch) >= 0 || ch === 'K') && inArc(ox, oy, dir, tx * 16 + 8, ty * 16 + 8, reach + 6, arc + 0.15)) {
      if (ch === 'K') { Snd.sfx('block'); fxAdd('spark', { x: tx * 16 + 8, y: ty * 16 + 10, life: 0.25 }); if (!G.kHint) { G.kHint = 1; banner('The wall is cracked... a bomb could break it.', '#e0d090'); } }
      else breakTile(tx, ty);
    }
  }
}
function hitTilesRadius(ox, oy, r) {
  for (let ty = Math.floor((oy - r) / 16); ty <= Math.floor((oy + r) / 16); ty++) for (let tx = Math.floor((ox - r) / 16); tx <= Math.floor((ox + r) / 16); tx++)
    if (BREAKABLE.indexOf(tileAt(tx, ty)) >= 0 && Math.hypot(tx * 16 + 8 - ox, ty * 16 + 8 - oy) < r + 8) breakTile(tx, ty);
}
function tryPush(tx, ty, dx, dy) {
  const nx = tx + dx, ny = ty + dy, nch = tileAt(nx, ny);
  const blocked = nch === null || isSolidTile(nch) || exitAt(nx, ny) || G.ents.some(e => !e.dead && Math.floor(e.x / 16) === nx && Math.floor((e.y - 2) / 16) === ny) || G.map.npcs.some(n => visibleNpc(n) && Math.floor(n.px / 16) === nx && Math.floor((n.py - 2) / 16) === ny);
  if (blocked) { Snd.sfx('buzz'); return; }
  clearTile(tx, ty); setTile(nx, ny, 'O');
  G.slides.push({ fx: tx, fy: ty, tx: nx, ty: ny, t: 0 });
  Snd.sfx('push'); puff(tx * 16 + 8 + dx * 8, ty * 16 + 14, 5, '#a89878');
}
function useTool(p, id) {
  if (count(id) < 1) { Snd.sfx('buzz'); num(p.x, p.y - 30, 'None left', '#e0b080'); return; }
  const [dx, dy] = fv(p);
  if (id === 'horoku') { takeItem(id); G.bombs.push({ x: p.x + dx * 12, y: p.y + dy * 10 + 2, t: 0 }); Snd.sfx('throw'); }
  else if (id === 'makibishi') { takeItem(id); G.hazards.push({ x: p.x + dx * 20, y: p.y + dy * 18, t: 0, life: 10, hits: 0, hit: new Set() }); Snd.sfx('throw'); }
  else if (id === 'smokeball') { takeItem(id); P.ki += SKILLS.smoke.ki; P.active = 'smoke'; useTech(p); P.active = 'smokeball'; }
}
function explode(x, y) {
  Snd.sfx('boom', { x, y }); makeNoise(x, y, 260, 'gun'); addDecal({ kind: 'scorch', x, y, life: 30 }); Shake.go(0.45, 4); Flash.go('#ffd080', 0.5); G.hitstop = 0.06;
  G.fx.push({ type: 'boom', x, y: y - 6, t: 0, life: 0.45 });
  for (let i = 0; i < 16; i++) { const a = Math.random() * 6.28, sp = R.f(30, 90); G.fx.push({ type: 'puff', x, y: y - 6, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: R.f(2, 5), col: R.pick(['#ffb040', '#e06020', '#5a5050']), t: 0, life: R.f(0.4, 0.8) }); }
  for (const e of G.ents) if (!e.dead && Math.hypot(e.x - x, e.y - y) < 34 + e.rad) damageEnemy(e, 2.2, { heavy: true, noBlock: true, fromX: x, fromY: y });
  const p = G.pl; if (Math.hypot(p.x - x, p.y - y) < 24) hurtPlayer({ atk: 8 + P.lv * 2 }, 1, { fromX: x, fromY: y, unblockable: true });
  for (let ty = Math.floor((y - 36) / 16); ty <= Math.floor((y + 36) / 16); ty++) for (let tx = Math.floor((x - 36) / 16); tx <= Math.floor((x + 36) / 16); tx++) {
    const ch = tileAt(tx, ty); if (!ch || Math.hypot(tx * 16 + 8 - x, ty * 16 + 8 - y) > 30) continue;
    if (BREAKABLE.indexOf(ch) >= 0) breakTile(tx, ty);
    if (ch === 'K') { clearTile(tx, ty); G.flags['k_' + G.mapId + '_' + tx + '_' + ty] = 1; Snd.sfx('chime'); banner('The cracked wall crumbles!', '#a0e0ff'); for (let i = 0; i < 14; i++) G.fx.push({ type: 'puff', x: tx * 16 + 8, y: ty * 16 + 8, vx: R.f(-60, 60), vy: R.f(-70, 10), r: R.f(1.5, 3), col: R.pick(['#8e8c88', '#6e6c6a']), t: 0, life: 0.7 }); }
  }
}
function updateGadgets(dt) {
  for (const b of G.bombs) { b.t += dt; if (b.t >= 1.6 && !b.done) { b.done = true; explode(b.x, b.y); } }
  G.bombs = G.bombs.filter(b => !b.done);
  for (const h of G.hazards) {
    h.t += dt;
    for (const e of G.ents) if (!e.dead && !h.hit.has(e) && Math.hypot(e.x - h.x, e.y - h.y) < 12) { h.hit.add(e); h.hits++; damageEnemy(e, 0.6, { noBlock: true, fromX: h.x, fromY: h.y }); if (!e.dead) { e.st.stun = Math.max(e.st.stun || 0, 0.9); num(e.x, e.y - 30, 'Hobbled', '#e0d090'); } }
  }
  G.hazards = G.hazards.filter(h => h.t < h.life && h.hits < 4);
  for (const sl of G.slides) sl.t += dt;
  G.slides = G.slides.filter(sl => sl.t < 0.22);
}

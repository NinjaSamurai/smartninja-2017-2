'use strict';
/* ===== Game state, map scene, rendering, HUD, save/load, title, main loop ===== */
const G = { mode: 'boot', time: 0, playtime: 0, flags: {}, inv: {}, gold: 0, map: null, mapId: null, pl: null, busy: false, inFight: false,
  ents: [], proj: [], fx: [], picks: [], party: [], noises: [], decals: [], trail: [], cam: { x: 0, y: 0 }, hitstop: 0, slowmo: 1, slowmoT: 0, banner: null, bossBar: null, fightRes: null };
Object.defineProperty(G, 'yuki', { get() { return (G.party || []).find(c => c.kind === 'yuki' && !c.down) || null; } });
Object.defineProperty(G, 'dir', { get() { return G.pl ? G.pl.dir : 'down'; }, set(v) { if (G.pl) G.pl.dir = v; } });

function parseMap(id) {
  const m = MAPS[id];
  if (m.grid) return m;
  const W = m.rows[0].length;
  m.id = id; m.w = W; m.h = m.rows.length;
  m.grid = m.rows.map(r => { r = r.slice(0, W); while (r.length < W) r += 'T'; return r.split(''); });
  m.base = m.grid.map((row, y) => row.map((ch, x) => {
    if (BASE_TILES.indexOf(ch) < 0) return null;
    for (const [dx, dy] of [[0, 1], [-1, 0], [1, 0], [0, -1]]) {
      const n = (m.grid[y + dy] || [])[x + dx];
      if (n && (SOFT.indexOf(n) >= 0 || 'SFe'.indexOf(n) >= 0) && n !== '~' && n !== 'p') return n;
    }
    return '.';
  }));
  m.npcs = m.npcs || []; m.events = m.events || []; m.exits = m.exits || []; m.chests = m.chests || {};
  for (const n of m.npcs) { n.x0 = n.x; n.y0 = n.y; n.dir0 = n.dir || 'down'; }
  return m;
}
function loadMap(id, tx, ty, dir, px, py) {
  const m = parseMap(id);
  if (!m.canvas) m.canvas = buildMapCanvas(m);
  G.mapId = id; G.map = m; G.flags['seen_' + id] = 1;
  G.pl = mkPlayer(px != null ? px : tx * 16 + 8, py != null ? py : ty * 16 + 13, dir || G.dir);
  for (const n of m.npcs) { n.px = n.x0 * 16 + 8; n.py = n.y0 * 16 + 13; n.dir = n.dir0; n.mv = null; n.hidden = false; n.wt = R.f(1, 4); n.af = 0; }
  G.fx = []; G.trail = []; G.trailLast = null; G.hitstop = 0; G.bombs = []; G.hazards = []; G.slides = []; G.gateAnims = []; G.decals = []; G.noises = []; G.swing = null; G.slowmo = 1; G.slowmoT = 0;
  buildLightSources(m);
  m.dyn = {}; m.lit = {}; m.litSeq = 0; applyPersistent(m);
  bannerMsgs.length = 0;
  populateMap(m);
  buildParty();
  Music.play(m.music); Parts.set(m.weather === 'rain' && !G.flags.noRain ? 'rain' : m.parts); Amb.set(id);
  G.mode = 'map';
  G.banner = { s: m.name, t: 0 };
  G.lastTileKey = Math.floor(G.pl.x / 16) + ',' + Math.floor((G.pl.y - 2) / 16);
  snapCamera();
}
async function warp(id, x, y, dir) {
  Snd.sfx('door');
  await fadeOut(0.3);
  loadMap(id, x, y, dir);
  await fadeIn(0.3);
  if (G.map.onEnter) await G.map.onEnter();
}
async function run(fn) {
  if (G.busy || !fn) return;
  G.busy = true;
  try { await fn(); } catch (e) { console.error(e); }
  finally { G.busy = false; Input.clear(); }
}

const visibleNpc = n => !n.hidden && (!n.cond || n.cond());
function tileAt(x, y) { const m = G.map; if (x < 0 || y < 0 || x >= m.w || y >= m.h) return null; const d = m.dyn && m.dyn[x + ',' + y]; return d || m.grid[y][x]; }
function groundAt(m, x, y) { const g = m.grid[y][x]; if (BASE_TILES.indexOf(g) >= 0 && g !== '_') return m.base[y][x] || '.'; return g; }
function setTile(x, y, ch) { G.map.dyn[x + ',' + y] = ch; G.flowKey = null; }
function clearTile(x, y) { setTile(x, y, groundAt(G.map, x, y)); }
/* ----- puzzles ----- */
function applyPersistent(m) {
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.grid[y][x] === 'K' && G.flags['k_' + m.id + '_' + x + '_' + y]) m.dyn[x + ',' + y] = groundAt(m, x, y);
  for (const pz of m.puzzles || []) if (G.flags[pz.flag]) {
    const boulders = [];
    for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.grid[y][x] === 'O') boulders.push([x, y]);
    pz.plates.forEach((pl, i) => { const b = boulders[i]; if (b) m.dyn[b[0] + ',' + b[1]] = groundAt(m, b[0], b[1]); m.dyn[pl[0] + ',' + pl[1]] = 'O'; });
    for (const [x, y] of pz.gates) m.dyn[x + ',' + y] = groundAt(m, x, y);
  }
  const lp = m.lanternPuzzle;
  if (lp && G.flags[lp.flag]) { for (const [x, y] of lp.order) m.lit[x + ',' + y] = 1; for (const [x, y] of lp.gates) m.dyn[x + ',' + y] = groundAt(m, x, y); }
}
function openGates(list) {
  for (const [x, y] of list) { G.gateAnims.push({ x, y, t: 0 }); clearTile(x, y); }
  Snd.sfx('gate'); Shake.go(0.4, 2);
}
function checkPuzzles() {
  const m = G.map;
  for (const pz of m.puzzles || []) {
    if (G.flags[pz.flag]) continue;
    if (pz.plates.every(([x, y]) => tileAt(x, y) === 'O')) {
      setF(pz.flag); Snd.sfx('chime'); openGates(pz.gates); banner(pz.msg || 'Somewhere, a gate grinds open.', '#a0e0ff');
    }
  }
}
function lanternTouch(x, y) {
  const m = G.map, lp = m.lanternPuzzle, k = x + ',' + y;
  if (!lp || G.flags[lp.flag]) { toast('The lantern burns steadily.'); return; }
  if (m.lit[k]) { toast('This lantern is already lit.'); return; }
  const want = lp.order[m.litSeq];
  m.lit[k] = 1; Snd.sfx('lantern'); fxAdd('spark', { x: x * 16 + 8, y: y * 16 + 4, life: 0.3 });
  if (want[0] === x && want[1] === y) {
    m.litSeq++;
    if (m.litSeq >= lp.order.length) { setF(lp.flag); Snd.sfx('chime'); openGates(lp.gates); banner(lp.msg || 'The shrine answers.', '#a0e0ff'); if (lp.onSolve) run(lp.onSolve); }
  } else {
    setTimeout(() => { m.lit = {}; m.litSeq = 0; Snd.sfx('cancel'); banner('The flames gutter out. The order was wrong.', '#c0b0a0'); }, 600);
  }
}
function exitAt(x, y) { return G.map.exits.find(e => x >= e.x && x < e.x + (e.w || 1) && y >= e.y && y < e.y + (e.h || 1)); }
function eventsAt(x, y, type) { return G.map.events.filter(e => e.type === type && x >= e.x && x < e.x + (e.w || 1) && y >= e.y && y < e.y + (e.h || 1) && (!e.cond || e.cond())); }
function boxFree(x, y, hw, top, bot, pl, self) {
  const pts = [[x - hw, y - top], [x + hw, y - top], [x - hw, y + bot], [x + hw, y + bot], [x, y - top], [x, y + bot]];
  for (const [px, py] of pts) {
    const tx = Math.floor(px / 16), ty = Math.floor(py / 16), ch = tileAt(tx, ty);
    if (ch === null || isSolidTile(ch)) return false;
    const ex = exitAt(tx, ty);
    if (ex) { if (!pl) return false; if ((ex.cond && !ex.cond()) || G.inFight) return false; }
  }
  for (const n of G.map.npcs) if (visibleNpc(n) && Math.abs(n.px - x) < (pl ? 10 : 9) && Math.abs(n.py - y) < 7) return false;
  return true;
}

/* ----- NPCs ----- */
function faceTo(n) { n.dir = dirOf(G.pl.x - n.px, G.pl.y - n.py); }
function updateNpcs(dt) {
  for (const n of G.map.npcs) {
    if (!visibleNpc(n)) continue;
    if (n.mv) {
      const dx = n.mv.x - n.px, dy = n.mv.y - n.py, d = Math.hypot(dx, dy), s = (n.mv.speed || 40) * dt;
      n.af += s / 6;
      if (d <= s) { n.px = n.mv.x; n.py = n.mv.y; const r = n.mv.res; n.mv = null; if (r) r(); } else { n.px += dx / d * s; n.py += dy / d * s; n.dir = dirOf(dx, dy); }
      continue;
    }
    if (n.wander && !G.busy && !UI.stack.length) {
      n.wt -= dt;
      if (n.wt <= 0) {
        n.wt = R.f(1.5, 4);
        const d = R.pick(['up', 'down', 'left', 'right']), [dx, dy] = DV[d], nx = n.px + dx * 16, ny = n.py + dy * 16;
        n.dir = d;
        if (Math.abs(nx - (n.x0 * 16 + 8)) <= 32 && Math.abs(ny - (n.y0 * 16 + 13)) <= 32 && Math.hypot(nx - G.pl.x, ny - G.pl.y) > 18) {
          const save = n.hidden; n.hidden = true; const ok = boxFree(nx, ny, 5, 5, 1, false, null); n.hidden = save;
          if (ok) n.mv = { x: nx, y: ny, speed: 30 };
        }
      }
    }
  }
}

/* ----- update ----- */
function checkTileEvents() {
  const p = G.pl, tx = Math.floor(p.x / 16), ty = Math.floor((p.y - 2) / 16), key = tx + ',' + ty;
  if (key === G.lastTileKey) return;
  G.lastTileKey = key;
  const ex = exitAt(tx, ty);
  if (ex && (!ex.cond || ex.cond())) { run(() => warp(ex.to, ex.tx, ex.ty, ex.dir || G.dir)); return; }
  const ev = eventsAt(tx, ty, 'step')[0];
  if (ev) run(ev.run);
}
function mapUpdate(dt) {
  updateNpcs(dt);
  if (UI.stack.length) return;
  updateFx(dt);
  if (G.slowmoT > 0) { G.slowmoT -= dt; if (G.slowmoT <= 0) G.slowmo = 1; }
  if (G.hitstop > 0) { G.hitstop -= dt; return; }
  dt *= G.slowmo;
  if (!G.busy || G.inFight || G.pl.state === 'dead') { updatePlayer(dt); updateCombat(dt); }
  else if (G.pl.state !== 'dead' && G.pl.state !== 'lift') { G.pl.anim = G.pl.anim === 'walk' || G.pl.anim === 'push' ? 'idle' : G.pl.anim === 'atk' ? 'idle' : G.pl.anim; if (G.pl.anim !== 'cast') { G.pl.state = 'normal'; G.pl.af = Math.floor(G.time / 0.7) % 2; } }
  if (!G.busy && !G.inFight && G.pl.state !== 'dead') checkTileEvents();
  checkPuzzles();
  for (const ga of G.gateAnims) ga.t += dt;
  updateCamera(dt);
}
function camTarget() {
  const m = G.map, p = G.pl;
  let cx = p.x + (p.vx || 0) * 0.22 - VW / 2, cy = p.y - 10 + (p.vy || 0) * 0.18 - VH / 2;
  cx = m.w * 16 <= VW ? (m.w * 16 - VW) / 2 : clamp(cx, 0, m.w * 16 - VW);
  cy = m.h * 16 <= VH ? (m.h * 16 - VH) / 2 : clamp(cy, 0, m.h * 16 - VH);
  return [cx, cy];
}
function snapCamera() { const [x, y] = camTarget(); G.cam.x = x; G.cam.y = y; }
function updateCamera(dt) { const [x, y] = camTarget(); const k = 1 - Math.pow(0.0001, dt); G.cam.x += (x - G.cam.x) * k; G.cam.y += (y - G.cam.y) * k; }

/* ----- drawing ----- */
function drawMap() {
  if (R3.active) { R3.drawOverlay(); } else drawMap2D();
  drawMapUI();
}
function drawMap2D() {
  const m = G.map;
  const [sx, sy] = Shake.off();
  const cx = Math.round(G.cam.x - sx), cy = Math.round(G.cam.y - sy);
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH);
  ctx.drawImage(m.canvas, -cx, -cy);
  const x0 = Math.max(0, Math.floor(cx / 16) - 1), y0 = Math.max(0, Math.floor(cy / 16) - 1);
  const x1 = Math.min(m.w - 1, Math.ceil((cx + VW) / 16) + 1), y1 = Math.min(m.h - 1, Math.ceil((cy + VH) / 16) + 2);
  drawMapAnim(m, cx, cy, x0, y0, x1, y1, G.time);
  drawDecals(cx, cy);
  drawGroundFx(cx, cy);
  const list = [], lights = [], fr = Math.floor(G.time * 7);
  for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) if (m.grid[ty][tx] === '_') {
    const pressed = tileAt(tx, ty) === 'O' || (Math.floor(G.pl.x / 16) === tx && Math.floor((G.pl.y - 2) / 16) === ty);
    ctx.drawImage(objSprite('_', 0, 0, pressed).img, tx * 16 - cx, ty * 16 - cy);
  }
  for (const ga of G.gateAnims) { if (ga.t > 0.6) continue; const o = objSprite('V', 0, 0); ctx.globalAlpha = 1 - ga.t / 0.6; ctx.drawImage(o.img, ga.x * 16 + 8 - o.ax - cx, ga.y * 16 + 16 - o.h - cy - ga.t * 30); ctx.globalAlpha = 1; }
  for (const sl of G.slides) { const k = Math.min(1, sl.t / 0.22), o = objSprite('O', 0, 0); const bx = lerp(sl.fx, sl.tx, k) * 16 + 8 - cx, by = lerp(sl.fy, sl.ty, k) * 16 + 16 - cy; list.push({ y: by + cy - 1, draw: () => ctx.drawImage(o.img, Math.round(bx - o.ax), Math.round(by - o.h)) }); }
  for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) {
    const ch = tileAt(tx, ty);
    if (OBJS.indexOf(ch) >= 0) {
      if (G.slides.some(sl => sl.tx === tx && sl.ty === ty)) continue;
      const v = hash2(tx * 7, ty * 13) * 3 | 0;
      const opened = (ch === 'C' && G.flags['chest_' + G.mapId + '_' + tx + '_' + ty]) || (ch === 'L' && m.lit[tx + ',' + ty]);
      const o = objSprite(ch, ch === 'T' || ch === 'h' || ch === 'b' ? v : 0, (ch === 't' || ch === 'L') ? (fr + tx) % 3 : 0, opened);
      const bx = tx * 16 + 8 - cx, by = ty * 16 + 16 - cy;
      list.push({ y: ty * 16 + 15, draw: () => {
        if (ch === 'T' || ch === 'h' || ch === 'P') { const s = shadowImg(20); ctx.drawImage(s, Math.round(bx - 10), Math.round(by - 6)); }
        const ix = Math.round(bx - o.ax), iy = Math.round(by - o.h + (ch === 'T' || ch === 'h' || ch === 'P' ? 1 : 0));
        if (SWAY.indexOf(ch) >= 0) drawSway(o.img, ix, iy, tx * 0.7 + ty * 0.45, ch === '"' ? 0.6 : 1); else ctx.drawImage(o.img, ix, iy);
      } });
    }
    if (m.dark) {
      const fl = 0.92 + Math.sin(G.time * 9 + tx * 3 + ty) * 0.07, lx = tx * 16 + 8 - cx, ly = ty * 16 + 6 - cy;
      if (ch === 't') lights.push({ x: lx, y: ly, r: 82 * fl, a: 1, glow: 'rgba(255,140,50,.24)' });
      else if (ch === 'l' || (ch === 'L' && m.lit[tx + ',' + ty])) lights.push({ x: lx, y: ly, r: ch === 'L' ? 64 : 48, a: 0.8, glow: 'rgba(255,190,100,.22)' });
      else if (ch === 'x' && (tx + ty) % 3 === 0) lights.push({ x: lx, y: ly + 2, r: 42 * fl, a: 0.55, glow: 'rgba(255,80,20,.2)' });
    }
  }
  for (const n of m.npcs) {
    if (!visibleNpc(n)) continue;
    list.push({ y: n.py, draw: () => drawActor(n.spr, n.mv ? 'walk' : 'idle', n.dir || 'down', n.mv ? Math.floor(n.af) % 4 : (Math.floor(G.time / 0.9 + n.x0 * 0.37) % 2), n.px - cx, n.py - cy) });
  }
  combatDrawables(list, cx, cy);
  list.sort((a, b) => a.y - b.y);
  for (const d of list) d.draw();
  drawCombatOverlay(cx, cy);
  const amb = AMBIENCE[G.mapId] || {};
  if (amb.clouds) drawClouds(cx, cy, m);
  Parts.draw(ctx);
  if (amb.rays) drawRays(amb.rays);
  if (m.dark) { lights.push({ x: G.pl.x - cx, y: G.pl.y - cy - 8, r: 78, a: 0.92 }); if (G.yuki) lights.push({ x: G.yuki.x - cx, y: G.yuki.y - cy - 8, r: 40, a: 0.5 }); drawLighting(m.dark, m.darkCol, lights); }
  if (amb.grade) { ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = amb.grade; ctx.fillRect(0, 0, VW, VH); ctx.globalCompositeOperation = 'source-over'; }
  if (amb.tint) { ctx.fillStyle = amb.tint; ctx.fillRect(0, 0, VW, VH); }
  if (G.pl.blindT > 0) {
    const a = Math.min(1, G.pl.blindT) * 0.9, gx = G.pl.x - cx, gy = G.pl.y - cy - 8;
    const gr = ctx.createRadialGradient(gx, gy, 10, gx, gy, 70); gr.addColorStop(0, 'rgba(10,8,4,0)'); gr.addColorStop(1, 'rgba(10,8,4,' + a + ')');
    ctx.fillStyle = gr; ctx.fillRect(0, 0, VW, VH);
  }
  const vg = ctx.createRadialGradient(VW / 2, VH / 2, VH * 0.5, VW / 2, VH / 2, VH * 0.98);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.4)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, VW, VH);
}
function drawMapUI() {
  if (!G.busy || G.inFight) drawHUD();
  if (G.banner && G.banner.t < 3) {
    const a = clamp(Math.min(G.banner.t * 2, (3 - G.banner.t) * 2), 0, 1);
    ctx.globalAlpha = a; ctx.font = font(12, true);
    const w = ctx.measureText(G.banner.s).width + 40;
    ctx.fillStyle = 'rgba(8,8,14,.75)'; ctx.fillRect(VW / 2 - w / 2, 46, w, 24);
    ctx.fillStyle = '#9a2a2a'; ctx.fillRect(VW / 2 - w / 2, 46, w, 1); ctx.fillRect(VW / 2 - w / 2, 69, w, 1);
    text(G.banner.s, VW / 2, 51, { size: 12, bold: true, align: 'center', color: '#efe2c0' });
    ctx.globalAlpha = 1;
  }
  bannerMsgs.forEach((b, i) => {
    const a = clamp(Math.min(b.t * 4, (2.4 - b.t) * 2), 0, 1);
    ctx.globalAlpha = a;
    text(b.s, VW / 2, 80 + i * 16 - Math.min(b.t, 0.25) * 8, { size: 12, bold: true, align: 'center', color: b.col || '#f0e2b0' });
    ctx.globalAlpha = 1;
  });
}
function drawHUD() {
  const p = G.pl;
  drawWin(6, 6, 148, 40, 0.72);
  text('Ren', 13, 10, { size: 10, bold: true, color: '#9fbaf0' });
  text('Lv ' + P.lv + (P.pts ? '  ◆' + P.pts : ''), 40, 10, { size: 9, color: P.pts ? '#f0d070' : '#d8c890' });
  const hpc = P.hp < maxHP() * 0.25 ? (Math.floor(G.time * 4) % 2 ? '#ff5030' : '#c83a2a') : '#d04a36';
  bar(13, 23, 92, 6, P.hp, maxHP(), p.poisonT > 0 ? '#7ab040' : hpc, '#2a1414');
  text(P.hp + '', 108, 20, { size: 9, bold: true });
  bar(13, 32, 92, 4, P.ki, maxKi(), '#4a90e0', '#141c2a');
  const wi = ITEMS[P.eq.weapon]; if (wi) ctx.drawImage(itemIcon(P.eq.weapon), 132, 25);
  text(P.ki + '', 108, 29, { size: 8, color: '#a8c8f0' });
  bar(13, 39, 92, 1, P.xp, xpNext(P.lv), '#d8b050', '#2a2414');
  bar(13, 43, 92, 2, p.st, maxSt(), p.st < 15 ? '#e07030' : '#e8d080', '#2a2414');
  if (p.sneak) { const v = visibility(); text('忍', 116, 8, { size: 10, bold: true, color: v < 0.35 ? '#80c0ff' : v < 0.7 ? '#d0d0a0' : '#ff9060' }); }
  const tags = []; if (p.poisonT > 0) tags.push(['毒 poison', '#a0e060']); if (p.smokeT > 0) tags.push(['煙 hidden', '#c0c0d0']); if (p.blindT > 0) tags.push(['盲 blind', '#e0d090']);
  tags.forEach((t, i) => text(t[0], 12, 50 + i * 11, { size: 9, color: t[1] }));
  (G.party || []).forEach((c, i) => { const yy = 52 + tags.length * 11 + i * 10; text(c.name, 12, yy, { size: 9, bold: true, color: c.kind === 'kuro' ? '#d8c890' : '#f09aaa' }); bar(52, yy + 4, 50, 3, c.hp, c.maxhp, c.down ? '#6a4a4a' : c.kind === 'kuro' ? '#c8a860' : '#e07a90', '#2a1418'); });
  drawWin(VW - 116, 6, 110, 40, 0.72);
  ctx.drawImage(pickupSprite('coin'), VW - 108, 11);
  text(G.gold + ' mon', VW - 94, 10, { size: 10, color: '#f0d070' });
  const tl = isActiveItem(P.active) ? (TOOLS[P.active] || ITEMS[P.active]) : null, sk = P.active && !tl ? SKILLS[P.active] : null;
  text('T', VW - 108, 27, { size: 9, bold: true, color: '#8a7a5a' });
  if (tl) { ctx.drawImage(itemIcon(P.active), VW - 98, 24); text(tl.name, VW - 80, 27, { size: 9, color: count(P.active) ? '#ece4d0' : '#8a8070' }); text('×' + count(P.active), VW - 14, 27, { size: 9, align: 'right', color: '#f0d070' }); }
  else { text(sk ? (GLYPH[P.active] + ' ' + sk.name) : '— (W: wheel)', VW - 97, 27, { size: 9, color: sk && P.ki >= sk.ki ? '#ece4d0' : '#8a8070' }); if (sk) text(sk.ki + '', VW - 14, 27, { size: 9, align: 'right', color: '#8ac0f0' }); }
  if (G.bossBar && !G.bossBar.dead) {
    const b = G.bossBar;
    drawWin(VW / 2 - 130, VH - 32, 260, 26, 0.8);
    text(b.name, VW / 2 - 122, VH - 28, { size: 9, bold: true, color: '#f0c0a0' });
    bar(VW / 2 - 122, VH - 15, 244, 4, b.hp, b.maxhp, b.enraged ? '#ff4020' : '#c83020', '#2a1010');
    bar(VW / 2 - 60, VH - 10, 120, 2, b.posture, b.postureMax, b.state === 'broken' ? '#ff4040' : '#f0b040', '#2a1a10');
  }
}

/* ----- chests, shrines ----- */
async function openChest(x, y, c) {
  const k = 'chest_' + G.mapId + '_' + x + '_' + y;
  if (G.flags[k]) { await say('The chest is empty.'); return; }
  setF(k); Snd.sfx('door');
  if (c.gold) { await say('Inside: a pouch of coins.'); addGold(c.gold); }
  else if (['weapon', 'armor', 'charm', 'key'].includes(ITEMS[c.item].type) || c.n > 1 || ITEMS[c.item].type === 'tool') { await itemGet(c.item, c.n || 1, ['weapon', 'armor', 'charm'].includes(ITEMS[c.item].type) ? 'Equip it from the menu — Equipment.' : c.item === 'iron_sand' ? '(' + Math.min(3, count('iron_sand') + (c.n || 1)) + ' of 3)' : ''); if (c.item === 'iron_sand' && count('iron_sand') >= 3 && qst('moon') === 1) questStage('moon', 2); if (c.item === 'lost_charm' && qst('kota') === 1) questStage('kota', 2); }
  else { give(c.item, c.n || 1); await say('Inside: ' + ITEMS[c.item].name + '.'); }
}
async function shrine() {
  await say('A stone Jizō, guardian of travelers and lost children. Someone has tied a fresh red bib around its neck.');
  await say('You kneel and pray. A calm settles over you.');
  P.hp = maxHP(); P.ki = maxKi(); Snd.sfx('heal'); toast('HP and Ki fully restored', '#a0e0a0');
  await savePrompt();
}

/* ----- save / load ----- */
const SAVE_KEY = 'kagenuma_save_v2';
function saveGame() {
  const d = { v: 2, P: Object.assign({}, P, { eq: Object.assign({}, P.eq), skills: P.skills.slice() }), inv: G.inv, gold: G.gold, flags: G.flags, mapId: G.mapId, x: G.pl.x, y: G.pl.y, dir: G.dir, playtime: G.playtime, sound: Snd.on };
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(d)); } catch (e) { toast('Could not save!', '#f08080'); }
}
function hasSave() { try { return !!localStorage.getItem(SAVE_KEY); } catch (e) { return false; } }
function loadGame() {
  let d; try { d = JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (e) { return false; }
  if (!d) return false;
  newPlayer(); Object.assign(P, d.P);
  G.inv = d.inv || {}; G.gold = d.gold || 0; G.flags = d.flags || {}; G.playtime = d.playtime || 0;
  loadMap(d.mapId, 0, 0, d.dir, d.x, d.y);
  return true;
}
function newGame() { newPlayer(); G.inv = { onigiri: 3 }; G.gold = 30; G.flags = {}; G.playtime = 0; }

/* ----- game over ----- */
async function gameOver() {
  await fadeOut(1.0);
  G.mode = 'black'; Music.play('sorrow'); await fadeIn(0.5);
  await narrate(['Ren has fallen.', 'Somewhere far away, a camellia drops from its branch — whole, and silent.'], {});
  const opts = hasSave() ? ['Load last record', 'Return to title'] : ['Return to title'];
  const c = await ask(null, 'The story is not over yet.', opts);
  try { if (hasSave() && c === 0) sessionStorage.setItem('kagenuma_autoload', '1'); } catch (e) {}
  location.reload();
  await new Promise(() => {});
}

/* ----- title ----- */
const Title = { stars: [] };
for (let i = 0; i < 110; i++) Title.stars.push([Math.random() * 640, Math.random() * 150, Math.random()]);
function drawTitle() {
  const g = ctx.createLinearGradient(0, 0, 0, VH);
  g.addColorStop(0, '#05060e'); g.addColorStop(0.6, '#1c1428'); g.addColorStop(1, '#3e1c20');
  ctx.fillStyle = g; ctx.fillRect(0, 0, VW, VH);
  for (const s of Title.stars) { ctx.fillStyle = 'rgba(255,255,240,' + (0.3 + 0.5 * Math.abs(Math.sin(G.time + s[2] * 9))) + ')'; ctx.fillRect(Math.round(s[0]), Math.round(s[1]), 1, 1); }
  ctx.fillStyle = '#efe6cc'; ctx.beginPath(); ctx.arc(370, 70, 30, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#1c1428'; ctx.beginPath(); ctx.arc(382, 64, 27, 0, Math.PI * 2); ctx.fill();
  const r = seeded(42);
  ctx.fillStyle = '#140e1c'; ctx.beginPath(); ctx.moveTo(0, VH); for (let x = 0; x <= VW; x += 10) ctx.lineTo(x, 170 - Math.sin(x / 60) * 30 - r() * 12); ctx.lineTo(VW, VH); ctx.fill();
  ctx.fillStyle = '#08060a'; ctx.beginPath(); ctx.moveTo(0, VH); for (let x = 0; x <= VW; x += 8) ctx.lineTo(x, 205 - Math.sin(x / 40 + 2) * 14 - r() * 8); ctx.lineTo(VW, VH); ctx.fill();
  ctx.fillStyle = '#08060a'; ctx.fillRect(80, 150, 50, 40); ctx.beginPath(); ctx.moveTo(70, 152); ctx.lineTo(105, 136); ctx.lineTo(140, 152); ctx.fill();
  ctx.fillRect(90, 124, 30, 16); ctx.beginPath(); ctx.moveTo(82, 126); ctx.lineTo(105, 112); ctx.lineTo(128, 126); ctx.fill();
  ctx.drawImage(sprFrame('ren', 'idle', 'right', 0), 290, 146, 80, 80);
  Parts.draw(ctx);
  text('影 沼', VW / 2, 46, { size: 30, align: 'center', color: '#a82828', bold: true });
  text('KAGENUMA', VW / 2, 86, { size: 26, align: 'center', color: '#efe6cc', bold: true });
  text('— Ashes of the Shinobi —', VW / 2, 118, { size: 12, align: 'center', color: '#c8b48a' });
}
class PressStart extends Widget {
  update() { if (Input.take('ok') || Input.take('menu') || Input.take('cancel')) { Snd.unlock(); this.finish(); } }
  draw() { if (Math.floor(G.time * 1.5) % 2 === 0) text('Press A  /  Enter', VW / 2, 200, { size: 12, align: 'center', color: '#e8d8a8' }); }
}
async function titleScreen() {
  G.mode = 'title'; Parts.set('petals'); Fade.a = 1; Fade.to(0, 1.2);
  await UI.push(new PressStart());
  Music.play('title');
  while (true) {
    const save = hasSave();
    const i = await menu([{ label: 'New Journey' }, { label: 'Continue', disabled: !save }, { label: 'Difficulty', right: G.flags.easy ? 'Easy' : 'Normal' }, { label: 'Sound', right: Snd.on ? 'On' : 'Off' }, { label: 'How to Play' }],
      { x: VW / 2 - 75, y: 148, w: 150, cancel: false, index: save ? 1 : 0 });
    if (i === 0) {
      if (save) { const c = await ask(null, 'Start a new journey? Your recorded progress will be overwritten when you next save.', ['Begin', 'Back']); if (c !== 0) continue; }
      const easy = !!G.flags.easy;
      await fadeOut(1.0); Music.stop(); newGame(); G.flags.easy = easy; G.mode = 'black';
      await run(prologue); return;
    }
    if (i === 1) { await fadeOut(0.6); if (loadGame()) { await fadeIn(0.6); toast('Welcome back.'); return; } }
    if (i === 2) G.flags.easy = !G.flags.easy;
    if (i === 3) Snd.setOn(!Snd.on);
    if (i === 4) await howToPlay();
  }
}
async function howToPlay() {
  await say('Move with the arrow keys / WASD, the stick or a gamepad. Hold Shift (or push the stick all the way) to run — running drains stamina and is loud. F / 忍 toggles sneaking: slow, quiet and hard to see.');
  await say('B / X: tap with a direction to dodge-roll. Hold to guard — press it just before a blow lands to PARRY, staggering the attacker. Guarding drains stamina; at zero your guard breaks.');
  await say('Hits and parries fill an enemy\'s posture bar. When it breaks, or when you reach an unaware enemy from behind, press A for a deathblow. Red 危 means an attack cannot be blocked — dodge it.');
  await say('A (Z / Space): strike with your blade, talk, examine. Press repeatedly for a 3-hit combo. Hold, then release for a spinning slash.');
  await say('B (X / Shift): dodge-roll — you cannot be hurt mid-roll. S (C): throw shuriken (1 Ki). T (V): use your chosen technique. ☰ (Esc / Tab): menu.');
  await say('W (Q / E, or a gamepad shoulder button): open the technique wheel. The action pauses; pick a technique or tool — bombs, caltrops, smoke balls — and it goes on your T button.');
  await say('Cut bushes and smash pots and crates for coins and healing. Push heavy stones by walking into them. Bombs break cracked walls. Hidden shrines and caves hide puzzles and treasure.');
  await say('Watch for tells: enemies flash red before they strike, and gunners show a smoking aim line. Roll away, then punish.');
  await say('Enemies that have not noticed you take double damage — triple from behind. Smoke bombs make them lose you.');
  await say('Defeating foes grants experience. Each level raises your stats and gives 2 training points to spend under Training. Pray at Jizō statues or stay at an inn to recover and save.');
}

/* ----- main loop ----- */
function update(dt) {
  G.time += dt; if (G.mode === 'map') G.playtime += dt;
  Timers.update(dt); Fade.update(dt); Flash.update(dt); Shake.update(dt); Toasts.update(dt); Parts.update(dt);
  if (G.banner) G.banner.t += dt;
  const top = UI.top(); if (top) top.update(dt);
  if (G.mode === 'map') mapUpdate(dt);
}
let lastDraw = performance.now();
function draw() {
  const now = performance.now(), rdt = Math.min(0.1, (now - lastDraw) / 1000); lastDraw = now;
  const r3 = R3.active && G.mode === 'map' && G.map;
  if (r3) { try { R3.render(rdt * (G.hitstop > 0 ? 0.15 : 1)); } catch (e) { console.error(e); R3.active = false; } }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (r3) ctx.clearRect(0, 0, cv.width, cv.height);
  else { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, cv.width, cv.height); }
  ctx.setTransform(SCALE, 0, 0, SCALE, OX, OY);
  ctx.imageSmoothingEnabled = false;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, VW, VH); ctx.clip();
  if (G.mode === 'map') drawMap();
  else if (G.mode === 'title') drawTitle();
  else { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH); }
  Flash.draw(); Fade.draw();
  for (const w of UI.stack) w.draw();
  Toasts.draw();
  ctx.restore();
}
let lastT = performance.now();
let simAcc = 0;
const STEP = 1 / 60;
function frame(now) {
  const dt = Math.min(0.1, Math.max(0, (now - lastT) / 1000)); lastT = now;
  simAcc += dt; let steps = 0;
  try {
    while (simAcc >= STEP && steps < 6) { Input.update(STEP); update(STEP); Input.clear(); simAcc -= STEP; steps++; }
    if (steps >= 6) simAcc = 0;
    draw();
  } catch (e) { console.error(e); }
  requestAnimationFrame(frame);
}
function boot() {
  buildSprites();
  try { if (R3.T && R3.init()) R3.active = R3.want3d; } catch (e) { console.error(e); R3.active = false; }
  document.getElementById('world').style.display = R3.active ? 'block' : 'none';
  try { const d = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); if (d && d.sound === false) Snd.setOn(false); if (d && d.flags && d.flags.easy) G.flags.easy = true; } catch (e) {}
  requestAnimationFrame(frame);
  let auto = false; try { auto = sessionStorage.getItem('kagenuma_autoload') === '1'; sessionStorage.removeItem('kagenuma_autoload'); } catch (e) {}
  if (auto && loadGame()) { Fade.a = 1; Fade.to(0, 0.8); toast('Your journey continues.'); return; }
  titleScreen();
}
window.G = G;
boot();

/* ----- ambience: wind sway, cloud shadows, light shafts, colour grading ----- */
const SWAY = 'ThPb"';
const AMBIENCE = {
  forest: { clouds: 1, rays: 'rgba(255,214,150,', grade: 'rgba(255,170,90,0.16)' },
  town: { clouds: 1, grade: 'rgba(255,220,160,0.22)' },
  pass: { clouds: 1, grade: 'rgba(120,170,230,0.30)', tint: 'rgba(200,220,240,0.04)' },
  grove: { rays: 'rgba(170,190,255,', grade: 'rgba(90,110,255,0.30)' },
  spring: { clouds: 1, rays: 'rgba(255,230,240,', grade: 'rgba(255,180,210,0.18)' },
  village: { grade: 'rgba(255,80,30,0.22)' },
  fortress: { grade: 'rgba(160,60,50,0.22)' },
  castle: { grade: 'rgba(150,40,60,0.26)' },
  cave: { grade: 'rgba(60,110,140,0.25)' },
};
function drawSway(img, x, y, phase, amp) {
  const gust = 0.6 + 0.4 * Math.sin(G.time * 0.37 + phase * 0.1);
  const off = Math.round(Math.sin(G.time * 1.7 + phase) * amp * gust * 1.2);
  const w = img.width, h = img.height, top = Math.floor(h * 0.45), mid = Math.floor(h * 0.7);
  ctx.drawImage(img, 0, 0, w, top, x + off, y, w, top);
  ctx.drawImage(img, 0, top, w, mid - top, x + Math.round(off / 2), y + top, w, mid - top);
  ctx.drawImage(img, 0, mid, w, h - mid, x, y + mid, w, h - mid);
}
function drawClouds(cx, cy, m) {
  const W = m.w * 16, H = m.h * 16;
  for (let i = 0; i < 6; i++) {
    const r = 70 + (i * 37) % 60, x = ((i * 211 + G.time * (6 + i % 3 * 2)) % (W + 2 * r)) - r - cx, y = ((i * 149) % H) + Math.sin(G.time * 0.05 + i) * 20 - cy;
    if (x < -r * 1.6 || x > VW + r * 1.6 || y < -r || y > VH + r) continue;
    const gr = ctx.createRadialGradient(x, y, r * 0.2, x, y, r);
    gr.addColorStop(0, 'rgba(10,20,40,0.2)'); gr.addColorStop(1, 'rgba(10,20,40,0)');
    ctx.save(); ctx.translate(x, y); ctx.scale(1.6, 0.8); ctx.translate(-x, -y);
    ctx.fillStyle = gr; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore();
  }
}
function drawRays(col) {
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 4; i++) {
    const x = ((i * 137 + G.time * 3) % (VW + 200)) - 100, w = 26 + (i % 2) * 18, a = 0.05 + 0.035 * Math.sin(G.time * 0.6 + i * 1.7);
    const gr = ctx.createLinearGradient(0, 0, 0, VH); gr.addColorStop(0, col + a + ')'); gr.addColorStop(1, col + '0)');
    ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(x, -10); ctx.lineTo(x + w, -10); ctx.lineTo(x + w - 130, VH); ctx.lineTo(x - 130, VH); ctx.fill();
  }
  ctx.globalCompositeOperation = 'source-over';
}

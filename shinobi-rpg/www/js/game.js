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
  return R3.prepare(id);   // builds the 3D scene; await it while the screen is black
}
async function warp(id, x, y, dir) {
  Snd.sfx('door');
  await fadeOut(0.3);
  await loadMap(id, x, y, dir);
  await fadeIn(0.35);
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
function faceTo(n) { face(n, G.pl.x - n.px, G.pl.y - n.py); }
function updateNpcs(dt) {
  for (const n of G.map.npcs) {
    if (!visibleNpc(n)) continue;
    if (n.mv) {
      const dx = n.mv.x - n.px, dy = n.mv.y - n.py, d = Math.hypot(dx, dy), s = (n.mv.speed || 40) * dt;
      n.af += s / 6;
      if (d <= s) { n.px = n.mv.x; n.py = n.mv.y; const r = n.mv.res; n.mv = null; if (r) r(); } else { n.px += dx / d * s; n.py += dy / d * s; face(n, dx, dy); }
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
function drawMap() { R3.drawOverlay(); drawMapUI(); }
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
  if (m.dark) { lights.push({ x: G.pl.x - cx, y: G.pl.y - cy - 8, r: 78, a: 0.92 }); for (const c of (G.party || [])) lights.push({ x: c.x - cx, y: c.y - cy - 8, r: c.kind === 'kuro' ? 26 : 40, a: 0.5 }); drawLighting(m.dark, m.darkCol, lights); }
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
  if (UI.stack.some(w => w instanceof PauseScreen || w instanceof Letter || w instanceof GoldPanel || w instanceof ChapterCard || w instanceof TechWheel)) return;
  if (!G.busy || G.inFight) drawHUD();
  const B = G.banner; if (B && B.t < 3.4) {
    // the name of a place, written across the top
    const a = clamp(Math.min(B.t * 2, (3.4 - B.t) * 1.8), 0, 1), parts = B.s.split(' — '), main = parts[parts.length - 1], pre = parts.length > 1 ? parts[0] : ''; ctx.save(); ctx.globalAlpha = a;
    ctx.font = font(20, 0, 0, 'm'); const w = ctx.measureText(main).width + main.length * .8; inkStroke('stroke', VW / 2 - w / 2 - 50, 33, w + 130, 44, INK, .80, .1 + B.t * 1.9);
    if (pre) text(pre, VW / 2, 33, { size: 9.5, fam: 'm', align: 'center', color: '#c9b183', ls: 1.5 }); text(main, VW / 2, 43, { size: 20, fam: 'm', align: 'center', color: '#f4ead2', ls: .8 }); ctx.restore();
  }
  bannerMsgs.forEach((b, i) => {
    const a = clamp(Math.min(b.t * 4, (2.4 - b.t) * 2), 0, 1); ctx.save(); ctx.globalAlpha = a; ctx.font = font(12.5, 0, 0, 'm'); const w = ctx.measureText(b.s).width, y = 84 + i * 21;
    inkStroke('stroke', VW / 2 - w / 2 - 24, y - 5, w + 66, 25, INK, .74, .2 + b.t * 5); text(b.s, VW / 2, y, { size: 12.5, fam: 'm', align: 'center', color: b.col || '#f0e2b0' }); ctx.restore();
  });
  drawPrompt();
}
/* what A does right here */
function drawPrompt() {
  let q = UI.prompt3d; UI.prompt3d = null; if (G.busy && !G.inFight || G.pl.state === 'dead') return;
  if (!q && !G.inFight) { const it = G.pl.state === 'normal' && interactTarget(); if (it) { const [sx, sy] = R3.toScreen(it.x, it.y, it.h + .34); q = { x: sx, y: sy, s: it.label }; } }
  if (!q) { HUD.pr = null; return; } if (HUD.pr !== q.s) { HUD.pr = q.s; HUD.pt = G.time; } const w0 = (ctx.font = font(10.5), ctx.measureText(q.s).width), x = clamp(q.x, w0 / 2 + 18, VW - w0 / 2 - 18), y = clamp(q.y, 20, VH - 40); ctx.save(); ctx.globalAlpha = clamp((G.time - HUD.pt) * 7, 0, 1);
  inkStroke('stroke', x - w0 / 2 - 16, y - 9, w0 + 44, 18, INK, .72); ctx.fillStyle = q.c || BONE; ctx.beginPath(); ctx.arc(x - w0 / 2 - 4, y - .2, 5.6, 0, 7); ctx.fill(); text(Input.padOn || Input.touch ? 'A' : 'Z', x - w0 / 2 - 4, y - 5.2, { size: 8.5, bold: true, align: 'center', color: INK, shadow: false }); text(q.s, x + 5, y - 5.8, { size: 10.5, align: 'center', color: q.c || BONE }); ctx.restore();
}
const HUD = { a: 1, hp: null, lag: 0, stA: 0, last: 0, gold: null, gt: 0 };
function drawHUD() {
  const p = G.pl, H = HUD, now = G.time, dt = clamp(now - H.last, 0, .1); H.last = now; const mh = maxHP(), mk = maxKi(), ms = maxSt();
  // quiet when nothing happens, clear as soon as it matters
  const calm = !G.inFight && P.hp >= mh * .98 && P.ki >= mk * .98 && p.st >= ms * .98 && !p.sneak && !P.pts && !G.ents.some(e => !e.dead && inCombat(e)); H.idle = calm ? (H.idle || 0) + dt : 0; H.a += ((H.idle > 3 ? .42 : 1) - H.a) * Math.min(1, dt * 5);
  if (H.hp == null || H.hp < P.hp) H.hp = P.hp; if (P.hp < H.hp) { if (H.seen !== P.hp) { H.seen = P.hp; H.lag = .5; } H.lag -= dt; if (H.lag <= 0) H.hp = Math.max(P.hp, H.hp - mh * dt * .7); }
  ctx.save(); ctx.globalAlpha = H.a; const low = P.hp < mh * .25, x = 34, bw = clamp(74 + mh * .16, 92, 138);
  // level seal
  inkSeal(null, 19, 20, 24, p.poisonT > 0 ? '#5d7a34' : low && Math.floor(now * 4) % 2 ? '#e2492f' : '#8e2b22'); text(String(P.lv), 19, 11.6, { size: P.lv > 9 ? 13 : 14, fam: 'm', align: 'center', color: '#f6ead0', shadow: false });
  ctx.save(); ctx.beginPath(); ctx.arc(19, 20, 13.6, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(P.xp / xpNext(P.lv), 0, 1)); ctx.strokeStyle = GOLDT; ctx.lineWidth = 1.1; ctx.stroke(); ctx.restore(); if (P.pts) { uiDia(29, 9, 3.4, GOLDT); }
  inkStroke('stroke2', x - 2, 9.5, bw + 9, 15, '#0b0a0d', .82); if (H.hp > P.hp) hudFill(x, 12.4, bw, 8.6, H.hp / mh, '#d8b48a'); hudFill(x, 12.4, bw, 8.6, P.hp / mh, p.poisonT > 0 ? '#7f9c3e' : '#c0372a');
  text(String(Math.ceil(P.hp)), x + 5, 11.2, { size: 9, bold: true, color: '#fbeedd' });
  inkStroke('stroke2', x - 2, 22.6, bw * .78 + 8, 9, '#0b0a0d', .78); hudFill(x, 24.4, bw * .78, 4.8, P.ki / mk, '#5f97b4'); text(String(Math.floor(P.ki)), x + bw * .78 + 9, 21.6, { size: 8.5, bold: true, color: KIC });
  H.stA += ((p.st < ms * .985 ? 1 : 0) - H.stA) * Math.min(1, dt * 7); if (H.stA > .02) { ctx.save(); ctx.globalAlpha *= H.stA; ctx.fillStyle = 'rgba(8,7,9,.7)'; ctx.fillRect(x + 1, 33.2, bw * .62 + 1, 2.4); ctx.fillStyle = p.st < 15 ? '#e0703a' : '#dcc98c'; ctx.fillRect(x + 1.5, 33.7, bw * .62 * clamp(p.st / ms, 0, 1), 1.4); ctx.restore(); }
  let ty = 38; if (p.sneak) { const v = visibility(), c = v < .35 ? '#9cc4dc' : v < .7 ? '#dcd2a4' : '#f0906a'; inkImg('wash', 6, ty - 5, 27, 27, INK, .8); text('忍', 19, ty - 1, { size: 17, fam: 'b', align: 'center', color: c }); text(v < .35 ? 'hidden' : v < .7 ? 'half seen' : 'exposed', 35, ty + 3, { size: 9.5, italic: true, color: c }); ty += 23; }
  const tags = []; if (p.poisonT > 0) tags.push(['毒', 'poisoned', '#b4cc6a']); if (p.smokeT > 0) tags.push(['煙', 'in smoke', '#cfccc8']); if (p.blindT > 0) tags.push(['盲', 'blinded', '#e6d28c']);
  for (const t of tags) { text(t[0], 19, ty, { size: 13, fam: 'b', align: 'center', color: t[2] }); text(t[1], 35, ty + 2, { size: 9.5, italic: true, color: t[2] }); ty += 16; }
  for (const c of G.party || []) { const kc = c.kind === 'kuro' ? '#c9a566' : '#c8708a'; text(c.name, 12, ty + 1, { size: 9.5, fam: 'm', color: c.down ? '#8b7f76' : kc }); ctx.font = font(9.5, 0, 0, 'm'); const w = 12 + Math.max(40, ctx.measureText(c.name).width + 7); ctx.fillStyle = 'rgba(8,7,9,.72)'; ctx.fillRect(w - .5, ty + 5.4, 43, 3.6); ctx.fillStyle = c.down ? '#6a4a44' : kc; ctx.fillRect(w, ty + 5.9, 42 * clamp(c.hp / c.maxhp, 0, 1), 2.6); if (c.down) text('down', w + 47, ty + 1.5, { size: 8.5, italic: true, color: '#b09a8c' }); ty += 14; }
  ctx.restore();
  // right side: money, and what T holds
  if (H.gold !== G.gold) { H.gold = G.gold; H.gt = now; } const mr = Input.touch ? 46 : 0, ga = now - H.gt < 4 || !calm || H.idle < 3 ? 1 : .42; ctx.save(); ctx.globalAlpha = Math.max(H.a, ga * (now - H.gt < 4 ? 1 : 0)); const rx = VW - 12 - mr;
  const tl = isActiveItem(P.active) ? (TOOLS[P.active] || ITEMS[P.active]) : null, sk = P.active && !tl ? SKILLS[P.active] : null, can = tl ? count(P.active) > 0 : sk ? P.ki >= sk.ki : false, s = 30;
  if (tl || sk) { ctx.save(); ctx.globalAlpha *= can ? 1 : .55; if (tl) ctx.drawImage(itemIcon(P.active), rx - s, 6, s, s); else techSeal(P.active, rx - s / 2, 21, s, true); ctx.restore(); text(tl ? '×' + count(P.active) : sk.ki + ' Ki', rx - s / 2, 35, { size: 9, bold: true, align: 'center', color: tl ? GOLDT : KIC }); uiBadge('T', rx - s - 1.5, 4.5, '#7a241c'); }
  else { inkImg('tile', rx - s, 6, s, s, null, .25); text('T', rx - s / 2, 14, { size: 11, bold: true, align: 'center', color: '#a89a7c' }); }
  ctx.font = font(11, 1); const gw = ctx.measureText(String(G.gold)).width; text(String(G.gold), rx - s - 10, 9, { size: 11, bold: true, align: 'right', color: '#ecd3a0' }); drawMon(rx - s - 18 - gw, 15.4, 5.2); ctx.restore();
  if (G.bossBar && !G.bossBar.dead) {
    const b = G.bossBar, w = Math.min(280, VW - 180), bx = VW / 2 - w / 2, by = VH - 25; if (b._hs == null || b._hs < b.hp) b._hs = b.hp; if (b.hp < b._hs) b._hs = Math.max(b.hp, b._hs - b.maxhp * dt * .22);
    text(b.name, VW / 2, by - 17, { size: 12.5, fam: 'm', align: 'center', color: '#f2e2c6', ls: 1 }); inkStroke('stroke2', bx - 6, by - 3, w + 18, 14, '#0b0a0d', .85); hudFill(bx, by - .2, w, 7.6, b._hs / b.maxhp, '#d8b48a'); hudFill(bx, by - .2, w, 7.6, b.hp / b.maxhp, b.enraged ? '#e2492f' : '#b3322c');
    const k = clamp(b.posture / b.postureMax, 0, 1); if (k > .01) { const pw = w * .5 * k; ctx.fillStyle = 'rgba(8,7,9,.6)'; ctx.fillRect(VW / 2 - w * .25 - 1, by + 11, w * .5 + 2, 3.4); const g = ctx.createLinearGradient(VW / 2 - pw / 2, 0, VW / 2 + pw / 2, 0), c = b.state === 'broken' ? '#ff5a3c' : k > .75 ? '#f0a040' : '#d8b068'; g.addColorStop(0, c); g.addColorStop(.5, '#fff0c8'); g.addColorStop(1, c); ctx.fillStyle = g; ctx.fillRect(VW / 2 - pw / 2, by + 11.6, pw, 2.2); }
  }
}
function hudFill(x, y, w, h, k, col) { k = clamp(k, 0, 1); if (k <= .003) return; ctx.save(); ctx.beginPath(); const e = x + w * k; ctx.moveTo(x - 3, y - 2); ctx.lineTo(e + 1.4, y - 2); ctx.lineTo(e - 1.4, y + h + 2); ctx.lineTo(x - 3, y + h + 2); ctx.clip(); inkStroke('stroke2', x, y, w * 1.09, h, col); ctx.globalAlpha *= .20; ctx.fillStyle = '#fff2d8'; ctx.fillRect(x + 3, y + h * .20, w, h * .16); ctx.restore(); }

/* ----- chests, shrines ----- */
async function openChest(x, y, c) {
  const k = 'chest_' + G.mapId + '_' + x + '_' + y;
  if (G.flags[k]) { await say('The chest is empty.'); return; }
  setF(k); Snd.sfx('door');
  if (c.gold) { await say('Inside: a pouch of coins.'); addGold(c.gold); }
  else if (['weapon', 'armor', 'charm', 'key'].includes(ITEMS[c.item].type) || c.n > 1 || ITEMS[c.item].type === 'tool') { await itemGet(c.item, c.n || 1, ['weapon', 'armor', 'charm'].includes(ITEMS[c.item].type) ? 'Equip it in the pause menu — Gear tab.' : c.item === 'iron_sand' ? '(' + Math.min(3, count('iron_sand') + (c.n || 1)) + ' of 3)' : ''); if (c.item === 'iron_sand' && count('iron_sand') >= 3 && qst('moon') === 1) questStage('moon', 2); if (c.item === 'lost_charm' && qst('kota') === 1) questStage('kota', 2); }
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
async function loadGame() {
  let d; try { d = JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (e) { return false; }
  if (!d) return false;
  newPlayer(); Object.assign(P, d.P);
  G.inv = d.inv || {}; G.gold = d.gold || 0; G.flags = d.flags || {}; G.playtime = d.playtime || 0;
  await loadMap(d.mapId, 0, 0, d.dir, d.x, d.y);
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

/* ----- title: the logo over the living scene ----- */
const VERSION = '6.0';
function drawTitle() {
  const t = G.time - (Title.t0 || (Title.t0 = G.time)), k = easeOut(t / 1.8), lx = VW * .235; ctx.save();
  const g = ctx.createLinearGradient(0, 0, VW * .62, 0); g.addColorStop(0, 'rgba(8,7,11,.80)'); g.addColorStop(.55, 'rgba(8,7,11,.42)'); g.addColorStop(1, 'rgba(8,7,11,0)'); ctx.fillStyle = g; ctx.fillRect(-OX, -OY, VW + 2 * OX, VH + 2 * OY);
  inkImg('enso', lx - 63, 14, 126, 126, '#a82c22', .95 * k);
  text('影', lx - 27, 40, { size: 60, fam: 'b', align: 'center', color: '#f4ead4' }); text('沼', lx + 28, 48, { size: 60, fam: 'b', align: 'center', color: '#f4ead4' });
  ctx.globalAlpha = clamp((t - .5) * 1.2, 0, 1); text('KAGENUMA', lx, 139, { size: 25, fam: 'm', align: 'center', color: '#f4ead4', ls: 5 }); inkStroke('line', lx - 84, 168, 176, 4, VERM, 1, (t - .7) * 1.1); text('Ashes of the Shinobi', lx, 173, { size: 12.5, italic: true, align: 'center', color: '#d9c597', ls: .3 });
  ctx.globalAlpha = .5; text(VERSION, VW - 8, VH - 15, { size: 8.5, align: 'right', color: BONE }); ctx.restore();
}
const Title = {};
class PressStart extends Widget {
  update() { if (Input.take('ok') || Input.take('menu') || Input.take('cancel')) { Snd.unlock(); this.finish(); } }
  draw() { ctx.save(); ctx.globalAlpha = clamp((G.time - (Title.t0 || 0) - 1.4), 0, 1) * (.55 + .45 * Math.sin(G.time * 2.4)); text(Input.touch ? 'Tap A to begin' : 'Press Enter', VW * .235, 216, { size: 12.5, align: 'center', color: '#ecdcb6', ls: .5 }); ctx.restore(); }
}
// a live scene behind the title: Ren alone on the snowless pass at dusk
async function titleScene() { if (!P.eq) newPlayer(); await loadMap('pass', 14, 12, 'up'); G.ents = []; G.party = []; G.titleScene = 1; for (const n of G.map.npcs) n.hidden = true; G.mode = 'title'; R3.titleCam(); }
async function titleScreen() {
  G.mode = 'title'; Fade.a = 1; Fade.to(0, 1.6);
  await UI.push(new PressStart());
  Music.play('title');
  while (true) {
    const save = hasSave();
    const i = await menu([{ label: 'New Journey' }, { label: 'Continue', disabled: !save }, { label: 'Difficulty', right: DIFF_NAMES[diffLv()] }, { label: 'Sound', right: Snd.on ? 'On' : 'Off' }, { label: 'How to Play' }],
      { x: VW * .235 - 85, y: 190 - (VH < 260 ? 6 : 4), w: 170, lh: 15.2, bare: 1, cancel: false, index: save ? 1 : 0 });
    if (i === 0) {
      if (save) { const c = await ask(null, 'Start a new journey? Your recorded progress will be overwritten when you next save.', ['Begin', 'Back']); if (c !== 0) continue; }
      const dl = diffLv();
      await fadeOut(1.0); Music.stop(); newGame(); setDiff(dl); G.mode = 'black';
      await run(prologue); return;
    }
    if (i === 1) { await fadeOut(0.6); if (await loadGame()) { await fadeIn(0.6); toast('Welcome back.'); return; } }
    if (i === 2) { setDiff(diffLv() + 1); Snd.sfx('cursor'); toast(DIFF_TIPS[diffLv()]); }
    if (i === 3) Snd.setOn(!Snd.on);
    if (i === 4) await howToPlay();
  }
}
async function howToPlay() {
  await say('Move with the arrow keys / WASD, a gamepad, or on a touch screen by putting your thumb anywhere on the left half — the stick appears under it and follows your thumb. Movement snaps to eight clean directions, so lining up a stone to push it is easy. Hold Shift to run — it drains stamina and it is loud. F / 忍 toggles sneaking: slow, quiet and hard to see.');
  await say('A (Z / Space): strike, talk, examine. Tap for a three-cut combo; hold and release for a spinning slash. B (X): tap with a direction to dodge-roll. Hold to guard — guard just before a blow lands to PARRY.');
  await say('Hits and parries fill an enemy\'s posture bar. When it breaks, or when you reach an unaware enemy from behind, press A for a deathblow. A red 危 means the attack cannot be blocked — roll.');
  await say('S (C): throw shuriken (1 Ki). T (V): use the technique or tool on your T slot. ☸ (R, Q / E or a shoulder button): the technique wheel — the action pauses while you choose.');
  await say('☰ (Esc / Tab): the pause menu. Items, Gear, Relics, Training, Journal, Map and Setup — switch tabs with Q / E or the shoulder buttons. Use healing items there, or set them on T for the heat of battle.');
  await say('Cut bushes and smash pots and crates for coins and healing. Push heavy stones by walking straight into them. Bombs break cracked walls. Hidden shrines and caves hold puzzles and treasure.');
  await say('Enemies that have not noticed you take double damage — triple from behind. Watch for tells: a red flash before a strike, a smoking aim line before a shot. Smoke makes them lose you.');
  await say('The Setup tab has four difficulties (Story to Hard), larger dialogue text, reduced flashes, three lens looks, and touch-control size and opacity.');
  await say('Defeating foes grants experience. Each level raises your stats and gives 2 training points to spend in the Training tab. Pray at Jizō statues or stay at an inn to recover and record your journey.');
}

/* ----- main loop ----- */
function update(dt) {
  G.time += dt; if (G.mode === 'map') G.playtime += dt;
  Timers.update(dt); Fade.update(dt); Flash.update(dt); Shake.update(dt); Toasts.update(dt); Parts.update(dt); Snd.update(dt);
  if (G.banner) G.banner.t += dt;
  const top = UI.top(); if (top) top.update(dt);
  if (G.mode === 'map') mapUpdate(dt);
}
let lastDraw = performance.now();
function draw() {
  const now = performance.now(), rdt = Math.min(0.1, (now - lastDraw) / 1000); lastDraw = now;
  const r3 = (G.mode === 'map' || G.mode === 'title') && G.map;
  if (r3 && Fade.a < 1) { try { R3.render(rdt * (G.hitstop > 0 ? 0.12 : 1)); } catch (e) { if (!R3.err) { R3.err = e; console.error(e); } } }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (r3) ctx.clearRect(0, 0, cv.width, cv.height);
  else { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, cv.width, cv.height); }
  if (Fade.a > 0) { ctx.globalAlpha = Fade.a; ctx.fillStyle = Fade.col; ctx.fillRect(0, 0, cv.width, cv.height); ctx.globalAlpha = 1; }
  ctx.setTransform(SCALE, 0, 0, SCALE, OX, OY);
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, VW, VH); ctx.clip();
  if (G.mode === 'map') drawMap();
  else if (G.mode === 'title') drawTitle();
  else { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH); }
  Flash.draw(); if (Fade.a > 0) { ctx.globalAlpha = Fade.a; ctx.fillStyle = Fade.col; ctx.fillRect(-1, -1, VW + 2, VH + 2); ctx.globalAlpha = 1; }
  for (const w of UI.stack) w.draw();
  Toasts.draw();
  ctx.restore();
}
let lastT = performance.now();
let simAcc = 0;
const STEP = 1 / 60;
// previous positions, so the renderer can interpolate between fixed simulation steps
function keepPrev() {
  if (!G.map || !G.pl) return; const k = a => { a._ox = a.x; a._oy = a.y; };
  k(G.pl); for (const e of G.ents) k(e); for (const c of G.party || []) k(c); for (const q of G.proj) k(q); for (const q of G.picks) k(q); for (const n of G.map.npcs) { n._ox = n.px; n._oy = n.py; }
}
function frame(now) {
  const dt = Math.min(0.1, Math.max(0, (now - lastT) / 1000)); lastT = now;
  simAcc += dt; let steps = 0;
  try {
    while (simAcc >= STEP && steps < 6) { Input.update(STEP); keepPrev(); update(STEP); Input.clear(); simAcc -= STEP; steps++; }
    if (steps >= 6) simAcc = 0; G.alpha = simAcc / STEP;
    draw();
  } catch (e) { console.error(e); }
  requestAnimationFrame(frame);
}
const Load = { p: 0, on: true, el: null };
async function boot() {
  const bar = document.getElementById('ldbar'), box = document.getElementById('load');
  try { R3.init(); const q = Skin.load(); await R3.load(p => { bar.style.width = (p * 100).toFixed(1) + '%'; }); await q; }
  catch (e) { console.error(e); document.getElementById('ldmsg').textContent = 'This device could not start the 3D view (WebGL 2 is needed). ' + (e && e.message || e); return; }
  try { const d = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); if (d && d.flags) { if (d.flags.diff != null) setDiff(d.flags.diff); else if (d.flags.easy) setDiff(1); } } catch (e) {}
  lastT = lastDraw = performance.now(); requestAnimationFrame(frame);
  let auto = false; try { auto = sessionStorage.getItem('kagenuma_autoload') === '1'; sessionStorage.removeItem('kagenuma_autoload'); } catch (e) {}
  const hide = () => { box.classList.add('off'); setTimeout(() => box.remove(), 900); };
  Fade.a = 1; Fade.target = 1;
  if (auto && await loadGame()) { hide(); Fade.to(0, 0.8); toast('Your journey continues.'); return; }
  await titleScene(); hide(); titleScreen();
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

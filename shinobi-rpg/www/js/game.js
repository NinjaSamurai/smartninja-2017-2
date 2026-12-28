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
  worldEnter(m);
  for (const n of m.npcs) { n.px = n.x0 * 16 + 8; n.py = n.y0 * 16 + 13; n.dir = n.dirN || n.dir0; n.mv = null; n.hidden = false; n.wt = R.f(1, 4); n.af = 0; if (n.route) { n.ri = 0; n.rd = 1; if (n.load) n.hold = n.load; } }
  G.fx = []; G.trail = []; G.trailLast = null; G.hitstop = 0; G.bombs = []; G.hazards = []; G.slides = []; G.gateAnims = []; G.decals = []; G.noises = []; G.swing = null; G.slowmo = 1; G.slowmoT = 0;
  buildLightSources(m);
  m.dyn = {}; m.lit = {}; m.litSeq = 0; applyPersistent(m); if (typeof placeSolid === 'function') placeSolid(m);
  bannerMsgs.length = 0;
  populateMap(m); G.away = []; G.stepFrom = null; if (G.mode !== 'title' && !G.sameMap) Auto.due = .6;
  buildParty();
  Music.play(m.music); Parts.set(m.weather === 'rain' && !G.flags.noRain ? 'rain' : m.parts); Amb.set(id);
  G.mode = 'map';
  G.banner = { s: (clockOn() && m.sky ? 'Hour of the ' + HOUR_BEAST[hour()] + ' — ' : '') + (id === 'r_drug' && drugBack() ? 'The Apothecary' : m.name), t: 0 };
  G.lastTileKey = Math.floor(G.pl.x / 16) + ',' + Math.floor((G.pl.y - 2) / 16);
  snapCamera();
  return R3.prepare(id);   // builds the 3D scene; await it while the screen is black
}
async function warp(id, x, y, dir) {
  if (G.map && G.map.room) Snd.sfx('slide'); else if (id === 'castle' || G.mapId === 'castle') Snd.sfx('door');   // from valley to valley there is no door
  await fadeOut(0.3);
  await loadMap(id, x, y, dir);
  await fadeIn(0.35);
  if (G.map.onEnter) await G.map.onEnter();
}
async function run(fn) {
  if (G.busy || !fn) return;
  Auto.mark(); G.busy = true;
  try { await fn(); } catch (e) { console.error(e); }
  finally { G.busy = false; G.stepFrom = null; Read.stop(); Read.prev = null; Input.clear(); }
}

const visibleNpc = n => !n.hidden && !n.off && (!n.cond || n.cond());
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
    if (n.mv && (n.mv.res && !n.route || !G.busy && !UI.stack.length || !n.wander && !n.route)) {
      const dx = n.mv.x - n.px, dy = n.mv.y - n.py, d = Math.hypot(dx, dy), s = (n.mv.speed || 40) * dt; if (n.route && d > 0) { const ax = G.pl.x - n.px, ay = G.pl.y - n.py, a = Math.hypot(ax, ay); if (a < 24 && ax * dx + ay * dy > a * d * .5) continue; } // he will not walk through you
      n.af += s / 6;
      if (d <= s) { n.px = n.mv.x; n.py = n.mv.y; const r = n.mv.res; n.mv = null; if (r) r(); } else { n.px += dx / d * s; n.py += dy / d * s; face(n, dx, dy); }
      continue;
    }
    if (n.route && !G.busy && !UI.stack.length) { // carriers: to the end of their road, a breather, and back again
      n.wt = (n.wt || 0) - dt; if (n.wt > 0) continue;
      const r = n.route, i = n.ri || 0, d = n.rd || 1; let j = i + d; if (j < 0 || j >= r.length) { n.rd = -d; n.wt = n.rest || 5; if (n.load) n.hold = d > 0 ? null : n.load; continue; }
      n.ri = j; n.mv = { x: r[j][0] * 16 + 8, y: r[j][1] * 16 + 13, speed: n.pace || 15, res: () => {} }; continue;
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
  const from = G.lastTileKey ? G.lastTileKey.split(',').map(Number) : null; G.lastTileKey = key; worldTile(tx, ty);
  const ex = exitAt(tx, ty);
  if (ex && (!ex.cond || ex.cond())) { run(() => warp(ex.to, ex.tx, ex.ty, ex.dir || G.dir)); return; }
  const ev = eventsAt(tx, ty, 'step')[0];
  if (ev) { G.stepFrom = from && Math.abs(from[0] - tx) + Math.abs(from[1] - ty) <= 2 && !eventsAt(from[0], from[1], 'step').length ? [from[0] * 16 + 8, from[1] * 16 + 10] : null; run(ev.run); }
}
/* while a story scene holds the controls nobody keeps running on the spot or glowing from the last hit */
function calm(dt) {
  const p = G.pl, k = Math.exp(-14 * dt);
  for (const o of [p, ...(G.party || []), ...(G.ents || [])]) { if (!o) continue; if (o.flash > 0) o.flash = Math.max(0, o.flash - dt * 3); if (o.dead) continue; if (o.vx) o.vx = Math.abs(o.vx) < 2 ? 0 : o.vx * k; if (o.vy) o.vy = Math.abs(o.vy) < 2 ? 0 : o.vy * k; }
  if (p.state !== 'normal' && p.state !== 'dead' && p.state !== 'lift' && !p.pose && !p.poseA) { p.calmT = (p.calmT || 0) + dt; if (p.calmT > .3) { p.state = 'normal'; p.t = 0; p.calmT = 0; } } else p.calmT = 0;
}
function mapUpdate(dt) {
  updateNpcs(dt);
  if (G.busy && !G.inFight) calm(dt);
  if (UI.stack.length) { if (!(UI.top() instanceof PauseScreen)) updateFx(dt); return; }
  updateFx(dt);
  if (G.slowmoT > 0) { G.slowmoT -= dt; if (G.slowmoT <= 0) G.slowmo = 1; }
  if (G.hitstop > 0) { G.hitstop -= dt; return; }
  dt *= G.slowmo;
  if (!G.busy || G.inFight || G.pl.state === 'dead') { updatePlayer(dt); updateCombat(dt); }
  else if (G.pl.state !== 'dead' && G.pl.state !== 'lift') { G.pl.anim = G.pl.anim === 'walk' || G.pl.anim === 'push' ? 'idle' : G.pl.anim === 'atk' ? 'idle' : G.pl.anim; if (G.pl.anim !== 'cast') { G.pl.state = 'normal'; G.pl.af = Math.floor(G.time / 0.7) % 2; } }
  if (!G.busy && !G.inFight && G.pl.state !== 'dead') checkTileEvents();
  Auto.tick(dt); Mend.tick(dt);
  worldTick(dt);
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
/* badly hurt and not reaching for a remedy: the first time the fight waits while it is explained, afterwards a line and a glowing button will do */
const Mend = {
  s: null, t: 0, btn: null,
  best() { const b = SKILLS.breath; if (P.skills.includes('breath') && P.ki >= b.ki) return 'breath'; return ['onigiri', 'hyorogan', 'salve', 'medicine'].concat(Object.keys(ITEMS)).find(id => ITEMS[id] && ITEMS[id].type === 'use' && ITEMS[id].heal && has(id)) || null; },
  isHeal(id) { return id === 'breath' ? P.ki >= SKILLS.breath.ki : !!(ITEMS[id] && ITEMS[id].type === 'use' && ITEMS[id].heal && has(id)); },
  glow(id) { if (id === this.btn) return; this.btn = id; for (const b of ['btnT', 'btnW']) { const e = document.getElementById(b); if (e) e.classList.toggle('hint', b === id); } },
  tick(dt) {
    const p = G.pl, low = P.hp > 0 && P.hp < maxHP() * .35 && p.state !== 'dead' && (G.inFight || G.ents.some(e => !e.dead && inCombat(e))), id = low ? this.best() : null;
    if (!id || (G.flags.heals || 0) >= 4) { this.t = 0; this.s = null; this.glow(null); return; }
    const now = this.isHeal(P.active), nm = id === 'breath' ? SKILLS.breath.name : ITEMS[id].name; this.t += dt;
    if (!F('mendTold') && this.t > .35 && (!G.busy || G.inFight) && !UI.stack.length && p.state === 'normal') {
      setF('mendTold'); const f = G.inFight; run(async () => { const c = await ask(null, now ? `You are badly hurt. ${kn('tech')} uses what you keep ready, and that will mend you.` : `You are badly hurt. ${nm} would mend you. Choose it on the wheel, where time stands still, and then use it with ${kn('tech')}.`, [now ? 'Use it now' : 'Open the wheel', 'Fight on']); if (c === 0) { if (now) useTech(p); else { Snd.sfx('wheel'); UI.push(new TechWheel()); } } }); return; }
    this.s = now ? `${kn('tech')} heals you` : `${kn('wheel')}: ready ${nm}`; this.glow(now ? 'btnT' : 'btnW');
  },
  draw() { if (!this.s || this.t < .5) return; ctx.save(); ctx.globalAlpha = clamp((this.t - .5) * 3, 0, 1); ctx.font = font(11.5, 1); const w = ctx.measureText(this.s).width, y = G.bossBar && !G.bossBar.dead ? VH - 66 : VH - 34; inkStroke('stroke', VW / 2 - w / 2 - 26, y - 7, w + 74, 27, '#5a1610', .86); text(this.s, VW / 2, y, { size: 11.5, bold: true, align: 'center', color: '#ffe6c0' }); ctx.restore(); },
};
/* somebody outside the picture is about to shoot or leap: a red point on the edge says from where */
function drawFarDanger() {
  for (const e of G.ents) if (!e.dead && e.state === 'wind' && (THROWN.includes(e.move) || PERILOUS[e.move]) && !onView(e, -4)) { const [sx, sy] = R3.toScreen(e.x, e.y, .7), cx = VW / 2, cy = VH / 2, dx = sx - cx, dy = sy - cy, k = Math.min((onTouch() ? VW / 2 - 164 : VW * .4) / Math.max(1, Math.abs(dx)), (VH / 2 - 24) / Math.max(1, Math.abs(dy))), a = Math.atan2(dy, dx); ctx.save(); ctx.translate(cx + dx * k, cy + dy * k); inkSeal('危', 0, 0, 20 + 2 * Math.sin(G.time * 18), '#c2331f'); ctx.rotate(a); ctx.fillStyle = '#ff6a4a'; ctx.beginPath(); ctx.moveTo(15, 0); ctx.lineTo(9.5, -4.6); ctx.lineTo(9.5, 4.6); ctx.closePath(); ctx.fill(); ctx.restore(); }
}
function drawMapUI() {
  if (UI.stack.some(w => w instanceof PauseScreen || w instanceof Letter || w instanceof GoldPanel || w instanceof ChapterCard || w instanceof TechWheel || w instanceof Puzzle || w instanceof WordCall)) return;
  if (!G.busy || G.inFight) { drawHUD(); if (R3.toScreen) drawFarDanger(); if (!UI.stack.length) Mend.draw(); }
  const B = G.banner; if (G.inFight && B && B.t < 3) B.t = 9; if (B && UI.stack.length && B.t > 1.3 && B.t < 2.8) B.t = 2.8; if (B && B.t < 3.4) {
    // the name of a place, written across the top
    const a = clamp(Math.min(B.t * 2, (3.4 - B.t) * 1.8), 0, 1), parts = B.s.split(' — '), main = parts[parts.length - 1], pre = parts.length > 1 ? parts[0] : ''; ctx.save(); ctx.globalAlpha = a;
    ctx.font = font(20, 0, 0, 'm'); const w = ctx.measureText(main).width + main.length * .8; const by = 62; inkStroke('stroke', VW / 2 - w / 2 - 46, by - (pre ? 23 : 10), w + 120, pre ? 60 : 44, INK, .80, .1 + B.t * 1.9);
    if (pre) text(pre, VW / 2, by - 13, { size: 9.5, fam: 'm', align: 'center', color: '#c9b183', ls: 1.5 }); text(main, VW / 2, by, { size: 20, fam: 'm', align: 'center', color: '#f4ead2', ls: .8 }); ctx.restore();
  }
  bannerMsgs.forEach((b, i) => {
    const a = clamp(Math.min(b.t * 4, (2.4 - b.t) * 2), 0, 1); ctx.save(); ctx.globalAlpha = a; const talk = UI.stack.length > 0 && !G.inFight, sz = talk ? 11 : 12.5; ctx.font = font(sz, 0, 0, 'm'); const w = ctx.measureText(b.s).width, y = (talk ? 9 + Toasts.list.length * 15.5 : G.banner && G.banner.t < 3.4 ? 104 : 50) + i * 21, cx = talk ? 14 + w / 2 : VW / 2;   // beside a conversation, not on somebody's head
    inkStroke('stroke', cx - w / 2 - (talk ? 12 : 24), y - 5, w + (talk ? 44 : 66), talk ? 22 : 25, INK, .74, .2 + b.t * 5); text(b.s, cx, y, { size: sz, fam: 'm', align: 'center', color: b.col || '#f0e2b0' }); ctx.restore();
  });
  drawNudge(); drawKeys(); drawPrompt();
}
/* what A does right here */
function drawPrompt() {
  let q = UI.prompt3d; UI.prompt3d = null; if (G.busy && !G.inFight || G.pl.state === 'dead') return;
  if (!q && !G.inFight) { const it = G.pl.state === 'normal' && interactTarget(); if (it) { const [sx, sy] = R3.toScreen(it.x, it.y, it.h + .34); q = { x: sx, y: sy, s: it.label }; } }
  if (Input.touch) touchAct(q ? q.s.length < 9 ? q.s : q.c ? 'Finish' : 'Act' : null); if (!q) { HUD.pr = null; return; } if (HUD.pr !== q.s) { HUD.pr = q.s; HUD.pt = G.time; } const w0 = (ctx.font = font(10.5), ctx.measureText(q.s).width), x = clamp(q.x, w0 / 2 + 18, VW - w0 / 2 - 18), y = clamp(q.y, 20, VH - 40); ctx.save(); ctx.globalAlpha = clamp((G.time - HUD.pt) * 7, 0, 1);
  inkStroke('stroke', x - w0 / 2 - 16, y - 9, w0 + 44, 18, INK, .72); ctx.fillStyle = q.c || BONE; ctx.beginPath(); ctx.arc(x - w0 / 2 - 4, y - .2, 5.6, 0, 7); ctx.fill(); if (onTouch()) text(q.c ? '斬' : '手', x - w0 / 2 - 4, y - 4.6, { size: 8, fam: 'm', align: 'center', color: INK, shadow: false }); else text(Input.padOn ? 'A' : 'Z', x - w0 / 2 - 4, y - 5.2, { size: 8.5, bold: true, align: 'center', color: INK, shadow: false }); text(q.s, x + 5, y - 5.8, { size: 10.5, align: 'center', color: q.c || BONE }); ctx.restore();
}
let TG = null, TA = null;
/* the big button says what it will do: strike, or whatever lies in front of you */
function touchAct(l) { if (l === TA) return; TA = l; const b = document.getElementById('btnA'); if (b) { b.firstElementChild.textContent = l ? '手' : '斬'; b.lastElementChild.textContent = l || 'Strike'; } }
/* a tap on the line about training points opens the page where they are spent */
let hadUI = 0; window.addEventListener('pointerdown', () => { hadUI = UI.stack.length; }, true);      // a tap that closes a panel is not also a tap on what lies under it
function hudTap(e) {
  if (hadUI || G.mode !== 'map' || UI.stack.length || G.busy && !G.inFight) return false; const h = HUD.pts, q = HUD.art, lx = (e.clientX * UIR - OX) / SCALE, ly = (e.clientY * UIR - OY) / SCALE;
  if (q && lx >= q[0] && lx < q[0] + q[2] && ly < q[3]) { Snd.sfx('wheel'); UI.push(new TechWheel()); return true; }      // the picture of the art in hand opens the wheel
  if (!h || G.busy || G.inFight) return false; if (lx >= (h[0] || -OX) && lx < h[0] + h[2] && ly >= h[1] && ly < h[1] + h[3]) { run(() => openMenu('train')); return true; } return false; }
cv.addEventListener('pointerdown', hudTap);
let TP = -1; let TF = null; function touchPts() { const fr = Fresh.any('gear') || Fresh.any('items') || Fresh.any('treasure') ? 1 : 0, fw = Fresh.any('arts') ? 2 : 0; if (TF !== fr + fw) { TF = fr + fw; document.getElementById('btnM').classList.toggle('new', !!fr); document.getElementById('btnW').classList.toggle('new', !!fw); }
  if (TP === P.pts) return; TP = P.pts; const b = document.getElementById('btnM'); if (b) { b.dataset.n = P.pts > 0 ? P.pts : ''; b.lastElementChild.textContent = P.pts || ''; } }
function touchGlyph() { const a = P.active, g = a ? (GLYPH[a] || (TOOLS[a] && TOOLS[a].glyph) || (ITEMS[a] ? '薬' : '術')) : '術'; if (g !== TG) { TG = g; const e = document.querySelector('#btnT span'); if (e) e.textContent = g; } }
const HUD = { a: 1, hp: null, lag: 0, stA: 0, last: 0, gold: null, gt: 0 };
function drawHUD() {
  const p = G.pl, H = HUD, now = G.time, dt = clamp(now - H.last, 0, .1); H.last = now; const mh = maxHP(), mk = maxKi(), ms = maxSt();
  // quiet when nothing happens, clear as soon as it matters
  const calm = !G.inFight && P.hp >= mh * .98 && P.ki >= mk * .98 && p.st >= ms * .98 && !p.sneak && !P.pts && !G.ents.some(e => !e.dead && inCombat(e)); H.idle = calm ? (H.idle || 0) + dt : 0; H.a += ((H.idle > 3 ? .42 : 1) - H.a) * Math.min(1, dt * 5);
  if (H.hp == null || H.hp < P.hp) H.hp = P.hp; if (P.hp < H.hp) { if (H.seen !== P.hp) { H.seen = P.hp; H.lag = .5; } H.lag -= dt; if (H.lag <= 0) H.hp = Math.max(P.hp, H.hp - mh * dt * .7); }
  hudWash(H.a); ctx.save(); ctx.globalAlpha = H.a; const low = P.hp < mh * .25, x = 34, bw = clamp(74 + mh * .16, 92, 138);
  // level seal
  inkSeal(null, 19, 20, 24, p.poisonT > 0 ? '#5d7a34' : low && Math.floor(now * 4) % 2 ? '#e2492f' : '#8e2b22'); text(String(P.lv), 19, 11.6, { size: P.lv > 9 ? 13 : 14, fam: 'm', align: 'center', color: '#f6ead0', shadow: false });
  ctx.save(); ctx.beginPath(); ctx.arc(19, 20, 13.6, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp(P.xp / xpNext(P.lv), 0, 1)); ctx.strokeStyle = GOLDT; ctx.lineWidth = 1.1; ctx.stroke(); ctx.restore(); if (P.pts) uiDia(29, 9, 3.4, GOLDT);
  inkStroke('stroke2', x - 2, 9.5, bw + 9, 15, '#0b0a0d', .82); if (H.hp > P.hp) hudFill(x, 12.4, bw, 8.6, H.hp / mh, '#d8b48a'); hudFill(x, 12.4, bw, 8.6, P.hp / mh, p.poisonT > 0 ? '#7f9c3e' : '#c0372a');
  text(String(Math.ceil(P.hp)), x + 5, 11.2, { size: 9, bold: true, color: '#fbeedd' });
  inkStroke('stroke2', x - 2, 22.6, bw * .78 + 8, 9, '#0b0a0d', .78); hudFill(x, 24.4, bw * .78, 4.8, P.ki / mk, '#5f97b4'); text(String(Math.floor(P.ki)), x + bw * .78 + 9, 21.6, { size: 8.5, bold: true, color: KIC });
  H.stA += ((p.st < ms * .985 ? 1 : 0) - H.stA) * Math.min(1, dt * 7); if (H.stA > .02) { ctx.save(); ctx.globalAlpha *= H.stA; ctx.fillStyle = 'rgba(8,7,9,.7)'; ctx.fillRect(x + 1, 33.2, bw * .62 + 1, 2.4); ctx.fillStyle = p.st < 15 ? '#e0703a' : '#dcc98c'; ctx.fillRect(x + 1.5, 33.7, bw * .62 * clamp(p.st / ms, 0, 1), 1.4); ctx.restore(); }
  let ty = 38; if (p.sneak) { const v = visibility(), c = v < .35 ? '#9cc4dc' : v < .7 ? '#dcd2a4' : '#f0906a'; inkImg('wash', 6, ty - 5, 27, 27, INK, .8); text('忍', 19, ty - 1, { size: 17, fam: 'b', align: 'center', color: c }); text(v < .35 ? 'hidden' : v < .7 ? 'half seen' : 'exposed', 35, ty + 3, { size: 9.5, italic: true, color: c }); ty += 23; }
  const tags = []; if (p.poisonT > 0) tags.push(['毒', 'poisoned', '#b4cc6a']); if (p.smokeT > 0) tags.push(['煙', 'in smoke', '#cfccc8']); if (p.blindT > 0) tags.push(['盲', 'blinded', '#e6d28c']);
  for (const t of tags) { text(t[0], 19, ty, { size: 13, fam: 'b', align: 'center', color: t[2] }); text(t[1], 35, ty + 2, { size: 9.5, italic: true, color: t[2] }); ty += 16; }
  for (const c of G.party || []) { const kc = c.kind === 'kuro' ? '#d9b36c' : '#dc8198'; ctx.font = font(9.5, 0, 0, 'm'); inkStroke('stroke2', 4, ty - .6, 66 + Math.max(40, ctx.measureText(c.name).width + 7), 14.4, '#0b0a0d', .78); text(c.name, 12, ty + 1, { size: 9.5, fam: 'm', color: c.down ? '#a89c90' : '#f1e4c8' }); ctx.font = font(9.5, 0, 0, 'm'); const w = 12 + Math.max(40, ctx.measureText(c.name).width + 7); ctx.fillStyle = 'rgba(8,7,9,.72)'; ctx.fillRect(w - .5, ty + 5.4, 43, 3.6); ctx.fillStyle = c.down ? '#6a4a44' : kc; ctx.fillRect(w, ty + 5.9, 42 * clamp(c.hp / c.maxhp, 0, 1), 2.6); if (c.down) text('down', w + 47, ty + 1.5, { size: 8.5, italic: true, color: '#b09a8c' }); ty += 14; }
  // points waiting to be spent: one quiet line that can be tapped
  H.pts = null; if (P.pts > 0 && !G.inFight && !G.busy) { const s = P.pts + (P.pts > 1 ? ' training points' : ' training point'), age = H.ptN === P.pts ? now - H.ptT : (H.ptN = P.pts, H.ptT = now, 0), glow = age < 6 ? .5 + .5 * Math.sin(now * 5) : 0; ctx.font = font(10); const w = ctx.measureText(s).width; ty += 3; const X = onTouch() && ty + 20 > VH * (1 - .575 * [.82, 1, 1.2][OPT.tsize]) ? 60 : 0;   // beside the Sneak button, not under it
    inkStroke('stroke', X + 2, ty - 2, w + 62, 19, age < 6 ? '#7c2216' : '#2a1512', .9); ptsSeal(X + 18, ty + 7, 6, now); ctx.globalAlpha *= .86 + .14 * glow; text(s, X + 29, ty + 1.6, { size: 10, color: '#f7dfa8' }); H.pts = [X, ty - 7, w + 54, 30]; ty += 20; } else if (!P.pts) H.ptN = 0;
  H.bot = ty; ctx.restore();
  // right side: money, and what T holds
  if (Input.touch) { touchGlyph(); touchPts(); } if (H.gold !== G.gold) { H.gold = G.gold; H.gt = now; } const mr = Input.touch ? 46 : 0, ga = now - H.gt < 4 || !calm || H.idle < 3 ? 1 : .42; ctx.save(); ctx.globalAlpha = Math.max(H.a, ga * (now - H.gt < 4 ? 1 : 0)); const rx = VW - 12 - mr;
  const tl = isActiveItem(P.active) ? (TOOLS[P.active] || ITEMS[P.active]) : null, sk = P.active && !tl ? SKILLS[P.active] : null, can = tl ? count(P.active) > 0 : sk ? P.ki >= sk.ki : false, s = 30;
  if (tl || sk) { ctx.save(); ctx.globalAlpha *= can ? 1 : .55; if (tl) ctx.drawImage(itemIcon(P.active), rx - s, 6, s, s); else techSeal(P.active, rx - s / 2, 21, s, true); ctx.restore(); text(tl ? '×' + count(P.active) : sk.ki + ' Ki', rx - s / 2, 35, { size: 9, bold: true, align: 'center', color: tl ? GOLDT : KIC }); text(tl ? tl.name : sk.name, rx + (onTouch() ? 8 : 0), 45.5, { size: 9.5, fam: 'm', align: 'right', color: '#f1e4c8' }); if (!onTouch()) uiBadge(kn('tech'), rx - s - 1.5, 4.5, '#7a241c'); }
  else { inkImg('tile', rx - s, 6, s, s, null, .25); text(kb('tech'), rx - s / 2, onTouch() ? 13 : 14, { size: onTouch() ? 13 : 11, bold: !onTouch(), fam: onTouch() ? 'b' : 't', align: 'center', color: '#a89a7c' }); }
  H.art = [rx - s - 6, 0, s + 14, 58]; ctx.font = font(11, 1); const gw = ctx.measureText(String(G.gold)).width; text(String(G.gold), rx - s - 10, 9, { size: 11, bold: true, align: 'right', color: '#ecd3a0' }); drawMon(rx - s - 18 - gw, 15.4, 5.2); ctx.restore();
  if (G.bossBar && !G.bossBar.dead) {
    const b = G.bossBar, w = Math.min(280, VW - 180), bx = VW / 2 - w / 2, by = VH - 25; if (b._hs == null || b._hs < b.hp) b._hs = b.hp; if (b.hp < b._hs) b._hs = Math.max(b.hp, b._hs - b.maxhp * dt * .22);
    text(b.name, VW / 2, by - 17, { size: 12.5, fam: 'm', align: 'center', color: '#f2e2c6', ls: 1 }); inkStroke('stroke2', bx - 6, by - 3, w + 18, 14, '#0b0a0d', .85); hudFill(bx, by - .2, w, 7.6, b._hs / b.maxhp, '#d8b48a'); hudFill(bx, by - .2, w, 7.6, b.hp / b.maxhp, b.enraged ? '#e2492f' : '#b3322c');
    const k = clamp(b.posture / b.postureMax, 0, 1); if (k > .01) { const pw = w * .5 * k; ctx.fillStyle = 'rgba(8,7,9,.6)'; ctx.fillRect(VW / 2 - w * .25 - 1, by + 11, w * .5 + 2, 3.4); const g = ctx.createLinearGradient(VW / 2 - pw / 2, 0, VW / 2 + pw / 2, 0), c = b.state === 'broken' ? '#ff5a3c' : k > .75 ? '#f0a040' : '#d8b068'; g.addColorStop(0, c); g.addColorStop(.5, '#fff0c8'); g.addColorStop(1, c); ctx.fillStyle = g; ctx.fillRect(VW / 2 - pw / 2, by + 11.6, pw, 2.2); }
  }
}
/* a breath of dark behind the bars and the coins, so that they read over straw, blossom and snow */
let WASH = null;
function hudWash(a) {
  if (!WASH) { WASH = document.createElement('canvas'); WASH.width = 128; WASH.height = 64; const g = WASH.getContext('2d'); g.scale(1, .5); const q = g.createRadialGradient(0, 0, 0, 0, 0, 128); for (let i = 0; i <= 8; i++) { const k = i / 8, v = 1 - k; q.addColorStop(k, `rgba(8,7,11,${(.62 * v * v * (3 - 2 * v)).toFixed(3)})`); } g.fillStyle = q; g.fillRect(0, 0, 128, 128); }
  ctx.save(); ctx.globalAlpha = a; ctx.drawImage(WASH, -OX, -OY, 285 + OX, 118 + OY); ctx.translate(VW + OX, -OY); ctx.scale(-1, 1); ctx.drawImage(WASH, 0, 0, 200 + OX + (Input.touch ? 46 : 0), 92 + OY); ctx.restore();
}
function hudFill(x, y, w, h, k, col) { k = clamp(k, 0, 1); if (k <= .003) return; ctx.save(); ctx.beginPath(); const e = x + w * k; ctx.moveTo(x - 3, y - 2); ctx.lineTo(e + 1.4, y - 2); ctx.lineTo(e - 1.4, y + h + 2); ctx.lineTo(x - 3, y + h + 2); ctx.clip(); inkStroke('stroke2', x, y, w * 1.09, h, col); ctx.globalAlpha *= .20; ctx.fillStyle = '#fff2d8'; ctx.fillRect(x + 3, y + h * .20, w, h * .16); ctx.restore(); }

/* ----- chests ----- */
async function openChest(x, y, c) {
  const k = 'chest_' + G.mapId + '_' + x + '_' + y;
  if (G.flags[k]) { await say('The chest is empty.'); return; }
  setF(k); Snd.sfx('door');
  if (c.gold) { await say('Inside: a pouch of coins.'); addGold(c.gold); if (G.mapId === 'forest') await paperFound('tozo', 'Under the coins, folded small, is a sheet of printed paper that smells of clove oil.'); }
  else if (['weapon', 'armor', 'charm', 'key'].includes(ITEMS[c.item].type) || c.n > 1 || ITEMS[c.item].type === 'tool') { await itemGet(c.item, c.n || 1, ['weapon', 'armor', 'charm'].includes(ITEMS[c.item].type) ? 'Equip it in the menu, under Gear.' : c.item === 'iron_sand' ? '(' + Math.min(3, count('iron_sand') + (c.n || 1)) + ' of 3)' : ''); if (c.item === 'iron_sand' && count('iron_sand') >= 3 && qst('moon') === 1) questStage('moon', 2); if (c.item === 'lost_charm' && qst('kota') === 1) questStage('kota', 2); }
  else { give(c.item, c.n || 1); await say('Inside: ' + ITEMS[c.item].name + '.'); }
}

/* ----- save / load ----- */
const SAVE_KEY = 'kagenuma_save_v2', AUTO_KEY = 'kagenuma_auto_v2';
function record(x, y) { return { v: 2, at: Date.now(), P: Object.assign({}, P, { eq: Object.assign({}, P.eq), skills: P.skills.slice() }), inv: G.inv, gold: G.gold, flags: G.flags, mapId: G.mapId, x: x == null ? G.pl.x : x, y: y == null ? G.pl.y : y, dir: G.dir, playtime: G.playtime, sound: Snd.on }; }
function saveGame() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(record())); return true; } catch (e) { toast('Could not save!', '#f08080'); return false; } }
const inDanger = () => !!(G.inFight || (G.map && G.map.noSave) || (G.ents || []).some(e => !e.dead && inCombat(e) && Math.hypot(e.x - G.pl.x, e.y - G.pl.y) < 260));
/* the road records itself: on entering a place, before a fight, and when the game is put away */
const Auto = {
  due: 0, scene: null, last: null,
  can() { return G.mode === 'map' && G.map && G.pl && !G.leaving && !G.busy && !G.inFight && !UI.stack.length && !G.picking && P.hp > 0 && ['normal', 'guard', 'roll'].includes(G.pl.state) && !inDanger(); },
  write(s) { try { localStorage.setItem(AUTO_KEY, s || JSON.stringify(record())); return true; } catch (e) { return false; } },
  tick(dt) { if (this.due > 0 && this.can() && (this.due -= dt) <= 0) this.write(); },
  // the state of things as a scene begins: if the scene turns into a fight, this is where a second try starts
  mark() { this.scene = G.mode === 'map' && G.map && G.pl && P.hp > 0 && !G.inFight && !G.leaving ? JSON.stringify(record(...(G.stepFrom || []))) : null; },
  fight() { if (this.scene) { const d = JSON.parse(this.scene); d.at = Date.now(); d.P.hp = Math.max(d.P.hp, Math.ceil(maxHP() * .6)); this.write(JSON.stringify(d)); } },
};
function readSave(k) { try { const d = JSON.parse(localStorage.getItem(k) || 'null'); return d && d.P && d.mapId ? d : null; } catch (e) { return null; } }
function newestSave() { const a = readSave(SAVE_KEY), b = readSave(AUTO_KEY); return a && b ? ((b.at || 0) > (a.at || 0) ? b : a) : a || b; }
function hasSave() { return !!newestSave(); }
function leaveGame() { G.leaving = 1; Read.write(); location.reload(); }
async function loadGame() {
  const d = newestSave();
  if (!d) return false;
  newPlayer(); Object.assign(P, d.P);
  G.inv = d.inv || {}; G.gold = d.gold || 0; for (const k in G.inv) if (!ITEMS[k]) { G.gold += 18 * G.inv[k]; delete G.inv[k]; } if (P.active && !ITEMS[P.active] && !SKILLS[P.active] && !TOOLS[P.active]) P.active = 'onigiri'; G.flags = d.flags || {}; Fresh.init(); G.playtime = d.playtime || 0;
  await loadMap(d.mapId, 0, 0, d.dir, d.x, d.y); Auto.due = 0;
  { // a record from an older version may stand where a stall or a wall stands now: step to the nearest open ground
    const p = G.pl, tx = Math.floor(p.x / 16), ty = Math.floor((p.y + 2) / 16), free = (x, y) => x > 0 && y > 0 && x < G.map.w - 1 && y < G.map.h - 1 && !isSolidTile(tileAt(x, y));
    if (isSolidTile(tileAt(tx, ty))) { let b = null, bd = 1e9; for (let y = ty - 5; y <= ty + 5; y++) for (let x = tx - 5; x <= tx + 5; x++) if (free(x, y) && (free(x - 1, y) || free(x + 1, y)) && (free(x, y - 1) || free(x, y + 1))) { const q = Math.hypot(x - tx, y - ty); if (q < bd) { bd = q; b = [x, y]; } } if (b) { p.x = b[0] * 16 + 8; p.y = b[1] * 16 + 10; } }
  }
  return true;
}
function newGame() { newPlayer(); P.active = 'onigiri'; G.inv = { onigiri: 3 }; G.gold = 30; G.flags = {}; G.playtime = 0; Fresh.init(); }

/* ----- game over ----- */
async function gameOver() {
  await fadeOut(1.0);
  G.mode = 'black'; Music.play('sorrow'); await fadeIn(0.5);
  await narrate(['Ren has fallen.', 'Somewhere far away, a camellia drops from its branch — whole, and silent.'], {});
  const again = G.inFight && G.fightRes && G.retry, opts = [...(again ? ['Try again'] : []), ...(hasSave() ? ['Load last record'] : []), 'Return to title'];
  const c = opts[await ask(null, again ? 'The story is not over yet. The same fight, from its first blow, with all your strength?' : 'The story is not over yet.', opts)];
  if (c === 'Try again') { await fadeOut(.35); G.retry(); G.mode = 'map'; Snd.sfx('taiko', { v: .6 }); fadeIn(.5); return; }
  try { if (c === 'Load last record') sessionStorage.setItem('kagenuma_autoload', '1'); } catch (e) {}
  leaveGame();
  await new Promise(() => {});
}

/* ----- title: the logo over the living scene ----- */
const VERSION = '9.0';
function drawTitle() {
  const t = G.time - (Title.t0 || (Title.t0 = G.time)), k = easeOut(t / 1.8), lx = VW * .235; ctx.save();
  const g = ctx.createLinearGradient(0, 0, VW * .62, 0); g.addColorStop(0, 'rgba(8,7,11,.80)'); g.addColorStop(.55, 'rgba(8,7,11,.42)'); g.addColorStop(1, 'rgba(8,7,11,0)'); ctx.fillStyle = g; ctx.fillRect(-OX, -OY, VW + 2 * OX, VH + 2 * OY);
  inkImg('enso', lx - 55, 5, 110, 110, '#a82c22', .95 * k);
  text('影', lx - 24, 28, { size: 53, fam: 'b', align: 'center', color: '#f4ead4' }); text('沼', lx + 25, 35, { size: 53, fam: 'b', align: 'center', color: '#f4ead4' });
  ctx.globalAlpha = clamp((t - .5) * 1.2, 0, 1); text('KAGENUMA', lx, 116, { size: 24, fam: 'm', align: 'center', color: '#f4ead4', ls: 5 }); inkStroke('line', lx - 82, 144, 172, 4, VERM, 1, (t - .7) * 1.1); text('Ashes of the Shinobi', lx, 148, { size: 12, italic: true, align: 'center', color: '#d9c597', ls: .3 });
  drawCleared(clamp((t - 1.2) * .9, 0, 1)); ctx.globalAlpha = .5; text(VERSION, VW - 8, VH - 15, { size: 8.5, align: 'right', color: BONE }); ctx.restore();
}
/* the road was walked to its end once: how it ended stays written beside the title */
const Cleared = (() => { try { const s = localStorage.getItem('kagenuma_cleared'); if (!s) return null; const d = JSON.parse(s); return typeof d === 'object' && d ? d : { old: 1 }; } catch (e) { return null; } })();
function recordEnding() {
  const d = { n: (Cleared && Cleared.n || (Cleared ? 1 : 0)) + 1, t: Math.round(G.playtime || 0), g: F('letterRead') ? 2 : F('gensaiHand') ? 1 : 0, o: F('exiled') ? 0 : 1, d: diffLv() };
  try { localStorage.setItem('kagenuma_cleared', JSON.stringify(d)); } catch (e) {}
}
function drawCleared(a) {
  const c = Cleared; if (!c || a <= 0) return; ctx.save(); ctx.globalAlpha = a; const x = VW - 20, y = 20, L = c.old ? [] : [['You turned your back on him.', 'You held your brother\'s hand to the end.', 'You read him his father\'s letter.'][c.g], c.o ? 'Gonbei tends the graves.' : 'Gonbei took the road south.'], h = Math.floor(c.t / 3600), m = Math.floor(c.t / 60) % 60;
  inkSeal('完', x - 13, y + 14, 30, '#a5301f'); const head = 'Journey completed' + (c.n > 1 ? ' ×' + c.n : ''); inkStroke('stroke2', x - 214, y - 3, 184, 20, '#0b0a0d', .55);
  text(head, x - 38, y - 1, { size: 12, fam: 'm', align: 'right', color: '#f2e2c6', ls: .4 }); L.forEach((l, i) => text(l, x - 38, y + 17 + i * 13, { size: 10, italic: true, align: 'right', color: '#d9c597' })); if (c.t) text((h ? h + ' h ' : '') + m + ' min  ·  ' + DIFF_NAMES[c.d], x - 38, y + 19 + L.length * 13, { size: 9, align: 'right', color: '#c2b28e' }); ctx.restore();
}
/* a new road asks how hard it should be, and says in a sentence what each answer means */
class RoadChoice extends ListMenu {
  constructor(i) { const w = Math.min(420, VW - 30); super(DIFF_NAMES.map(n => ({ label: n })), { rows: 4, lh: 43, w, x: (VW - w) / 2, y: 30, title: 'How hard should the road be?', index: i, once: 1, two: 1 }); this.lh = 43; this.rows = 4; this.h = 4 * 43 + 34; this.y = (VH - this.h) / 2 - 6; }
  draw() {
    this.t0 = this.t0 || G.time; const k = easeOut((G.time - this.t0) / .25), { x, y, w, h, lh } = this; ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = 'rgba(6,5,8,.5)'; ctx.fillRect(-OX, -OY, VW + 2 * OX, VH + 2 * OY); const op = ONPAPER; ONPAPER = true; washi(x, y, w, h);
    text(this.o.title, x + 16, y + 6, { size: 13, fam: 'm', color: GOLDT, ls: .5 }); let yy = y + 27;
    this.items.forEach((it, q) => { const on = q === this.i; if (on) { if (this.li !== q) { this.li = q; this.lt = G.time; } const a = clamp((G.time - this.lt) * 7, .3, 1); ctx.save(); ctx.beginPath(); ctx.rect(x - 4, yy - 12, (w + 8) * a, lh + 20); ctx.clip(); inkBar(x + 7, yy - 3, w - 40, lh, '#9c2c1e', .95); inkBar(x + 9, yy - .5, w - 46, lh - 5, '#9c2c1e', .9); ctx.restore(); }
      text(it.label, x + 20, yy + 3, { size: 13, fam: 'm', color: on ? '#fff3d8' : BONE, raw: on }); text(DIFF_SAY[q], x + 20, yy + 20.5, { size: 10.4, color: on ? '#ffe9c4' : UIC.sub, raw: on }); yy += lh; });
    const s = onTouch() ? (this.armed != null ? 'Tap again to begin' : 'It can be changed at any time in Settings') : 'It can be changed at any time in Settings', q = this.armed != null && onTouch(); ONPAPER = false; ctx.font = font(10); const fw = ctx.measureText(s).width; inkStroke('stroke', VW / 2 - fw / 2 - 16, y + h + 5, fw + 48, 19, q ? VERM : INK, .85); text(s, VW / 2, y + h + 8.5, { size: 10, align: 'center', color: q ? '#fff3d8' : GOLDT }); ONPAPER = op; ctx.restore();
  }
}
const Title = {};
class PressStart extends Widget {
  update() { if (Input.take('ok') || Input.take('menu') || Input.take('cancel')) { Snd.unlock(); this.finish(); } }
  draw() { ctx.save(); ctx.globalAlpha = clamp((G.time - (Title.t0 || 0) - 1.4), 0, 1) * (.55 + .45 * Math.sin(G.time * 2.4)); text(Input.touch ? 'Tap to begin' : 'Press Enter', VW * .235, 190, { size: 13, align: 'center', color: '#ecdcb6', ls: .5 }); ctx.restore(); }
}
// a live scene behind the title: Ren before the ruins of his home
async function titleScene() { if (!P.eq) newPlayer(); await loadMap('village', 14, 7, 'up'); G.ents = []; G.party = []; G.titleScene = 1; for (const n of G.map.npcs) n.hidden = true; G.mode = 'title'; R3.titleCam(); }
async function titleScreen() {
  G.mode = 'title'; Fade.a = 1; Fade.to(0, 1.6);
  await UI.push(new PressStart());
  Music.play('title');
  let at = -1; while (true) {
    const save = hasSave();
    const i = await menu([{ label: 'New Journey' }, { label: 'Continue', disabled: !save }, { label: 'Sound', right: Snd.on ? 'On' : 'Off' }, { label: 'How to Play' }],
      { x: VW * .235 - 85, y: 164, w: 170, lh: 19, bare: 1, cancel: false, index: at >= 0 ? at : save ? 1 : 0 }); at = i;
    if (i === 0) {
      if (save) { const c = await ask(null, 'Start a new journey? The one you have recorded will be left behind for good.', ['Begin', 'Back'], { two: 1 }); if (c !== 0) continue; }
      const dl = await UI.push(new RoadChoice(2)); if (dl < 0) continue;
      await fadeOut(1.0); Music.stop(); newGame(); setDiff(dl); G.mode = 'black';
      await run(prologue); return;
    }
    if (i === 1) { await fadeOut(0.6); if (await loadGame()) { await fadeIn(0.6); toast('Welcome back.'); return; } }
    if (i === 2) Snd.setOn(!Snd.on);
    if (i === 3) { Toasts.list.length = 0; await howToPlay(); }
  }
}
/* the scroll of the arts: three illustrated sheets instead of a wall of words */
const HOWTO = [
  ['Hands and feet', '足', [
    ['move', 'Move', 'Eight directions only, so a stone is easy to line up. Walk straight into it to push.'],
    ['run', 'Run', 'Fast, tiring and loud.'],
    ['sneak', 'Sneak', 'Slow and quiet. Darkness hides you, and so does tall grass.'],
    ['ok', 'Strike, talk, search', 'Three taps make a combo. Hold and let go for a spinning cut. Up to Normal, Ren turns to the nearest enemy.'],
    ['cancel', 'Dodge and guard', 'Tap with a direction to roll. Hold to guard.']]],
  ['The blade', '刃', [
    ['seal:弾', 'Parry', 'Raise your guard just before the blow lands. It costs you nothing and breaks their stance.'],
    ['seal:崩', 'Break them', 'Hits and parries fill the gold posture bar. When it is full, strike once for a deathblow.'],
    ['seal:危', 'Danger', 'A red mark means the blow cannot be blocked. Roll.'],
    ['seal:影', 'From the dark', 'An enemy who has not seen you takes double harm, and triple from behind.'],
    ['seal:煙', 'Vanish', 'Smoke makes them lose you. They will search where they last saw you.']]],
  ['Tools and roads', '道', [
    ['shuriken', 'Shuriken', 'One Ki each. Ki comes back with time and with clean hits.'],
    ['tech', 'Chosen art', 'Uses the technique, bomb or medicine you have ready.'],
    ['wheel', 'Wheel of arts', 'Time stands still. The first touch tells you what an art does, the second keeps it ready.'],
    ['menu', 'Menu', 'Items, gear, treasures, training, journal, map and settings.'],
    ['seal:蔵', 'Look closely', 'Cut bushes, smash pots, blast cracked walls. Jizō statues and inns heal you and record your road.']]],
];
const KEYCAPS = { move: ['Arrows'], run: ['Shift'], sneak: ['F'], ok: ['Z'], cancel: ['X'], shuriken: ['C'], tech: ['V'], wheel: ['R'], menu: ['Esc'] }, PADCAPS = { move: ['Stick'], run: ['RT'], sneak: ['LT'], ok: ['A'], cancel: ['B'], shuriken: ['X'], tech: ['Y'], wheel: ['LB'], menu: ['Start'] }, TOUCHCAPS = { move: ['Stick'], run: ['Stick'], sneak: ['忍'], ok: ['斬'], cancel: ['避'], shuriken: ['star'], tech: ['術'], wheel: ['輪'], menu: ['bars'] }, CAPWORD = { ok: 'Strike', cancel: 'Dodge', sneak: 'Sneak', shuriken: 'Throw', tech: 'Art', wheel: 'Wheel', menu: 'Menu' };
class HowTo extends Widget {
  constructor() { super(); this.p = 0; this.t = 0; this.pt = 0; }
  update(dt) {
    this.t += dt; this.pt += dt; const go = d => { const n = this.p + d; if (n < 0) return; if (n >= HOWTO.length) { Snd.sfx('ok'); this.finish(); return; } this.p = n; this.pt = 0; Snd.sfx('page'); };
    if (Input.take('cancel') || Input.take('menu')) { Snd.sfx('cancel'); this.finish(); } else if (Input.take('ok') || Input.take('right')) go(1); else if (Input.take('left')) go(-1);
  }
  draw() {
    const [title, mark, rows] = HOWTO[this.p], k = easeOut(this.t / .3), w = Math.min(430, VW - 24), h = 240, x = (VW - w) / 2, y = (VH - h) / 2 + (1 - k) * 8, caps = Input.touch && !Input.padOn ? TOUCHCAPS : Input.padOn ? PADCAPS : KEYCAPS;
    ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = 'rgba(6,5,8,.5)'; ctx.fillRect(-OX, -OY, VW + 2 * OX, VH + 2 * OY); paperSheet(x, y, w, h);
    ctx.save(); ctx.globalAlpha *= .10; text(mark, x + w - 62, y + h - 128, { size: 112, fam: 'b', align: 'center', color: '#3a1a16', shadow: false }); ctx.restore();
    text(title, x + 26, y + 15, { size: 18, fam: 'm', color: '#2a1c1c', shadow: false, ls: .5 }); inkStroke('line', x + 24, y + 37, w - 48, 3, '#7a2a22', .75);
    rows.forEach((r, i) => { const a = easeOut((this.pt - i * .06) / .25), yy = y + 44 + i * 36.4; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const cx = x + 52;
      if (r[0].startsWith('seal:')) inkSeal(r[0].slice(5), cx, yy + 13, 24, '#a92e24');
      else if (caps === TOUCHCAPS && CAPWORD[r[0]]) { const c = caps[r[0]][0]; ctx.fillStyle = '#241a1c'; ctx.beginPath(); ctx.arc(cx, yy + 10.5, 11.5, 0, 7); ctx.fill(); ctx.save(); ctx.translate(cx, yy + 10.5); ctx.fillStyle = ctx.strokeStyle = '#f1e4c6'; ctx.lineCap = 'round';
        if (c === 'star') { ctx.beginPath(); for (let j = 0; j < 8; j++) { const a = j * Math.PI / 4 - Math.PI / 2, q = j % 2 ? 2.1 : 8; ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q); } ctx.closePath(); ctx.fill(); } else if (c === 'bars') { ctx.lineWidth = 1.5; ctx.beginPath(); for (const q of [-4.4, 0, 4.4]) { ctx.moveTo(-5.6, q); ctx.lineTo(5.6, q); } ctx.stroke(); } else text(c, 0, -8, { size: 15, fam: 'b', align: 'center', color: '#f1e4c6', shadow: false }); ctx.restore();
        text(CAPWORD[r[0]], cx, yy + 22.4, { size: 9, bold: true, align: 'center', color: '#5a3a2a', shadow: false }); }
      else { const c = caps[r[0]][0], kj = /[^\x00-\x7f]/.test(c), sz = kj ? 15 : c.length > 1 ? 9.5 : 12.5; ctx.font = font(sz, !kj, 0, kj ? 'b' : 't'); const bw = Math.max(21, ctx.measureText(c).width + 12); ctx.fillStyle = 'rgba(30,18,16,.28)'; rrect(cx - bw / 2 + .6, yy + 4, bw, 20, bw > 22 ? 5 : 10); ctx.fill(); ctx.fillStyle = '#241a1c'; rrect(cx - bw / 2, yy + 3, bw, 20, bw > 22 ? 5 : 10); ctx.fill(); text(c, cx, yy + 13 - sz * .58, { size: sz, bold: !kj, fam: kj ? 'b' : 't', align: 'center', color: '#f1e4c6', shadow: false }); }
      text(r[1], x + 86, yy, { size: 11.5, bold: true, color: '#8c2a20', shadow: false }); wrap(Input.touch && r[0] === 'run' ? 'Push the stick all the way. Fast, tiring and loud.' : r[2], w - 114, 9.6).forEach((l, n) => text(l, x + 86, yy + 12.6 + n * 10, { size: 9.6, color: '#2e2322', shadow: false })); ctx.restore(); });
    for (let i = 0; i < HOWTO.length; i++) uiDia(x + w / 2 + (i - 1) * 11, y + h - 13, i === this.p ? 3.2 : 1.9, i === this.p ? '#a92e24' : '#8a7458'); if (this.p < HOWTO.length - 1) uiTri(x + w - 24 + Math.sin(this.t * 4), y + h - 14, 4, 'r', '#8e2b22'); if (this.p) uiTri(x + 24 - Math.sin(this.t * 4), y + h - 14, 4, 'l', '#8e2b22'); ctx.restore();
  }
}
const howToPlay = () => { Snd.sfx('page'); return UI.push(new HowTo()); };

/* ----- main loop ----- */
function update(dt) {
  G.time += dt; if (G.mode === 'map') G.playtime += dt;
  Timers.update(dt); Fade.update(dt); Flash.update(dt); Shake.update(dt); Toasts.update(dt); Parts.update(dt); Snd.update(dt);
  if (G.banner) G.banner.t += dt;
  for (const b of bannerMsgs) b.t += dt; while (bannerMsgs.length && bannerMsgs[0].t > 2.4) bannerMsgs.shift();
  const top = UI.top(); if (top) top.update(dt);
  if (G.mode === 'map') mapUpdate(dt);
}
let lastDraw = performance.now();
function draw() {
  const now = performance.now(), rdt = Math.min(0.1, (now - lastDraw) / 1000); lastDraw = now;
  const r3 = (G.mode === 'map' || G.mode === 'title') && G.map;
  if (r3 && Fade.a < 1 && !G.valley) { try { R3.render(rdt * (G.hitstop > 0 ? 0.12 : 1)); } catch (e) { if (!R3.err) { R3.err = e; console.error(e); } } }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (r3) ctx.clearRect(0, 0, cv.width, cv.height);
  else { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, cv.width, cv.height); }
  if (G.valley) { ctx.setTransform(SCALE, 0, 0, SCALE, OX, OY); G.valley.draw(rdt); ctx.setTransform(1, 0, 0, 1, 0, 0); }
  if (Fade.a > 0) { ctx.globalAlpha = Fade.a; ctx.fillStyle = Fade.col; ctx.fillRect(0, 0, cv.width, cv.height); ctx.globalAlpha = 1; }
  ctx.setTransform(SCALE, 0, 0, SCALE, OX, OY);
  ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, VW, VH); ctx.clip();
  if (G.mode === 'map') drawMap();
  else if (G.mode === 'title') drawTitle();
  else { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, VW, VH); }
  Flash.draw(); if (Fade.a > 0) { ctx.globalAlpha = Fade.a; ctx.fillStyle = Fade.col; ctx.fillRect(-1, -1, VW + 2, VH + 2); ctx.globalAlpha = 1; }
  for (const w of UI.stack) { w.draw(); if (w.cross) w.cross(); }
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
  if (R3.tick(now)) { requestAnimationFrame(frame); return; } // every second refresh where the screen is faster than the phone
  const dt = Math.min(0.1, Math.max(0, (now - lastT) / 1000)); lastT = now;
  simAcc += dt; let steps = 0;
  try {
    while (simAcc >= STEP && steps < 6) { Input.update(STEP); keepPrev(); update(STEP); Input.clear(); simAcc -= STEP; steps++; }
    if (steps >= 6) simAcc = 0; G.alpha = simAcc / STEP;
    draw();
  } catch (e) { console.error(e); }
  requestAnimationFrame(frame);
}
async function boot() {
  const bar = document.getElementById('ldbar'), box = document.getElementById('load');
  try { R3.init(); const q = Skin.load(); await R3.load(p => { bar.style.width = (p * 100).toFixed(1) + '%'; }); await q; }
  catch (e) { console.error(e); document.getElementById('ldmsg').textContent = 'This device could not start the 3D view (WebGL 2 is needed). ' + (e && e.message || e); return; }
  try { const d = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); if (d && d.flags) { if (d.flags.diff != null) setDiff(d.flags.diff); else if (d.flags.easy) setDiff(1); } } catch (e) {}
  R3.setFps(OPT.fps || 0); lastT = lastDraw = performance.now(); requestAnimationFrame(frame);
  let auto = false; try { auto = sessionStorage.getItem('kagenuma_autoload') === '1'; sessionStorage.removeItem('kagenuma_autoload'); } catch (e) {}
  const hide = () => { box.classList.add('off'); setTimeout(() => box.remove(), 900); };
  Fade.a = 1; Fade.target = 1;
  if (auto && await loadGame()) { hide(); Fade.to(0, 0.8); toast('Your journey continues.'); return; }
  await titleScene(); hide(); titleScreen();
}
window.G = G;
function appHidden() { Read.write(); if (G.leaving || G.mode !== 'map' || !G.pl) return; if (Auto.can()) Auto.write(); if (!UI.stack.length && (!G.busy || G.inFight) && G.pl.state !== 'dead' && inDanger()) run(openMenu); }
document.addEventListener('visibilitychange', () => { if (document.hidden) appHidden(); });
window.appBack = () => { const t = UI.top(); if (G.mode === 'title' && (!t || t instanceof PressStart || (t.items && t.items[0].label === 'New Journey'))) return false; const a = UI.stack.length ? 'cancel' : 'menu'; Input.press(a); setTimeout(() => Input.release(a), 60); return true; };
boot();

/* ----- ambience: wind sway, cloud shadows, light shafts, colour grading ----- */

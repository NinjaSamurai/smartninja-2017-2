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
function fxAdd(type, o) { G.fx.push(Object.assign({ type, t: 0, life: 0.3 }, o)); }
/* numbers fly off to the side the blow went; those that come at once take turns in lanes, so that they never cover each other or the sign over the head */
function num(x, y, s, col, big) {
  const p = G.pl, lane = new Set(); for (const f of G.fx) if (f.type === 'num' && f.t < .55 && Math.abs(f.x - x) < 30 && Math.abs(f.y - y) < 30) lane.add(f.lane); let l = 0; while (lane.has(l)) l++;
  const side = p && Math.abs(x - p.x) > 3 ? Math.sign(x - p.x) : (G.numSide = -(G.numSide || 1)); G.fx.push({ type: 'num', x, y, s: String(s), col, big, lane: l, side: l % 2 ? -side : side, t: 0, life: 0.9 });
}
function puff(x, y, n = 8, col) { for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, sp = R.f(10, 40); G.fx.push({ type: 'puff', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 10, r: R.f(2, 5), col: col || '#c8c8d0', t: 0, life: R.f(0.4, 0.8) }); } }
const bannerMsgs = [];
function banner(s, col) { bannerMsgs.push({ s, col, t: 0 }); if (bannerMsgs.length > 3) bannerMsgs.shift(); }

/* ---------- techniques ---------- */
function useTech(p) {
  const id = P.active;
  if (!id) { toast('No art is ready. Open the wheel with ' + kn('wheel') + '.'); return; }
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
  if (guided() && { iai: 1, needle: 1, stitch: 1, blind: 1 }[id]) { const e = nearestFoe(p, id === 'blind' ? 80 : 150); if (e) face(p, e.x - p.x, e.y - p.y); }
  const [dx, dy] = fv(p);
  switch (id) {
    case 'breath': p.state = 'cast'; p.t = 0; G.flags.heals = (G.flags.heals || 0) + 1; break;
    case 'smoke':
      Snd.sfx('smoke'); fxAdd('cloud', { x: p.x, y: p.y, life: .3 }); p.smokeT = 4.5;
      for (const e of G.ents) if (!e.dead && e.state !== 'idle' && e.state !== 'broken') { e.state = 'search'; e.t = 0; e.aware = 0.4; e.token = false; e.lastSeen = { x: p.x + R.f(-40, 40), y: p.y + R.f(-40, 40) }; e.move = null; }
      banner('You vanish into the smoke.'); break;
    case 'blind':
      Snd.sfx('smoke'); fxAdd('dust', { x: p.x + dx * 5, y: p.y - 6 + dy * 4, a: Math.atan2(dy, dx), life: .3 });
      for (const e of G.ents) if (!e.dead && inArc(p.x, p.y - 9, [dx, dy], e.x, e.y - 8, 60 + e.rad, 0.7)) { e.st.blind = e.boss ? 2.5 : 5; e.state = 'blind'; e.t = 0; e.move = null; e.token = false; num(e.x, e.y - 30, 'Blinded', '#e0d090'); }
      break;
    case 'iai': p.state = 'dash'; p.t = 0; p.inv = 0.3; p.hits = new Set(); Snd.sfx('slash'); Flash.go('#ffffff', 0.25); break;
    case 'needle': Snd.sfx('throw'); G.proj.push({ x: p.x + dx * 6, y: p.y - 9, vx: dx * 340, vy: dy * 340, owner: 'player', kind: 'needle', mult: 0.6, poison: true, life: 0.8, t: 0 }); break;
    case 'mist': startSpin(p, 1.3); p.inv = 0.4; fxAdd('mist', { x: p.x, y: p.y - 8, life: 0.4 }); break;
    case 'stitch': Snd.sfx('throw'); G.proj.push({ x: p.x + dx * 6, y: p.y - 9, vx: dx * 300, vy: dy * 300, owner: 'player', kind: 'kunai', mult: 1.2, stun: true, life: 0.9, t: 0 }); break;
    case 'camellia': {
      const together = (G.party || []).some(c => c.kind === 'yuki' && !c.down) && F('yukiRevealed');
      Flash.go('#c02030', 0.16); fxAdd('camellia', { x: p.x, y: p.y, life: .5 }); Shake.go(0.4, 3); Snd.sfx('crit'); G.hitstop = 0.2;
      banner(together ? 'Ren and Yuki strike as one — Tsubaki-otoshi!' : 'Tsubaki-otoshi!', '#f0a0b0');
      for (const e of G.ents) if (!e.dead && Math.abs(e.x - p.x) < VW / 2 + 20 && Math.abs(e.y - p.y) < VH / 2 + 20) fxAdd('cut', { x: e.x, y: e.y - 6, a: R.f(-.4, .4), life: .3 }), damageEnemy(e, together ? 3.6 : 3.0, { heavy: true, critBonus: 0.15, noBlock: true });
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
  for (const e of G.ents) updateEnemy(e, dt, vis); if (G.inFight) takeAway();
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
/* a scripted fight belongs to the people in it: whoever else is about slips off, and is back at their post afterwards */
function clearStage() { G.away = G.away || []; for (const e of G.ents) if (!e.dead && !e.fight) { e.token = false; e.move = null; e.aim = null; e.aware = 0; if (onView(e, 10)) { e.leaving = 1; e.state = 'leave'; e.t = 0; } else e.gone = 1; } takeAway(); }
function takeAway() { const g = G.ents.filter(e => e.gone); if (!g.length) return; G.ents = G.ents.filter(e => !e.gone); G.away.push(...g); }
function bringBack() { for (const e of G.ents) if (e.leaving) { e.leaving = 0; e.state = 'search'; e.t = 3; } for (const e of G.away || []) { e.gone = e.leaving = 0; const h = { x: e.home[0], y: e.home[1] }; if (onView(h, 24)) continue; e.x = h.x; e.y = h.y; e._ox = null; e.vx = e.vy = 0; e.state = 'idle'; e.t = 0; e.aware = 0; G.ents.push(e); } G.away = []; }
async function battle(ids, o = {}) {
  Auto.fight(); clearStage(); Read.stop();
  const spots = [], p0 = G.pl, was = { x: p0.x, y: p0.y, dir: p0.dir, ang: p0.ang, inv: Object.assign({}, G.inv), gold: G.gold };
  (o.replace || []).forEach(id => { const n = npcById(id); if (n) { spots.push([n.px, n.py, n.dir]); n.hidden = true; } });
  const raise = () => ids.map((id, i) => {
    const s = spots[i] || spawnSpot(i, ids.length);
    const e = spawnEnemy(id, s[0], s[1], { fight: true }); if (o.as) e.spr = o.as; if (i && o.boss) { e.atk *= .72; e.hp = e.maxhp = Math.round(e.maxhp * .75); } // a boss's helpers press, they do not steal the fight
    face(e, G.pl.x - e.x, G.pl.y - e.y); e.state = 'alert'; e.aware = 1; e.t = 0.1; e.cool = 0.6 + i * 0.4;
    return e;
  }), list = raise();
  const prevMusic = Music.cur;
  const open = () => {
    Music.play(o.music || (o.boss ? 'boss' : 'battle'));
    if (o.intro) banner(o.intro, '#f0c080');
    G.bossBar = o.boss ? (list.find(e => e.boss) || list[0]) : null;
  }; open();
  // whoever falls here may stand up again on the same spot, whole, with what was in the bag when it began
  G.retry = () => {
    const p = G.pl; G.ents = G.ents.filter(e => !list.includes(e) && !e.fight); G.proj.length = 0; G.fx.length = 0; bannerMsgs.length = 0;
    Object.assign(p, mkPlayer(), { x: was.x, y: was.y, dir: was.dir, ang: was.ang, inv: 1.2, goneOver: false }); P.hp = maxHP(); P.ki = maxKi(); G.inv = Object.assign({}, was.inv); G.gold = was.gold; if (isActiveItem(P.active) && !count(P.active)) { const h = ['onigiri', 'salve', 'tonic'].find(k => count(k)); if (h) P.active = h; }
    (G.party || []).forEach((k, i) => { k.down = false; k.hp = k.maxhp; k.state = 'follow'; k.x = p.x + (i ? 12 : -12); k.y = p.y + 8; if (!canStandId(k.x, k.y)) { k.x = p.x; k.y = p.y; } });
    G.hitstop = 0; G.slowmo = 1; G.slowmoT = 0; G.fightDone = 0; list.splice(0, list.length, ...raise()); open(); if (typeof R3 !== 'undefined') R3.snap = true;
  };
  const prevBusy = G.busy; G.busy = false; G.inFight = true;
  const res = await new Promise(r => { G.fightRes = { r, o, list }; G.fightDone = 0; });
  G.inFight = false; G.bossBar = null; G.retry = null; G.busy = prevBusy; bannerMsgs.length = 0;
  if (res === 'special') { for (const e of list) { const i = G.ents.indexOf(e); if (i >= 0) G.ents.splice(i, 1); } }
  G.proj = G.proj.filter(p => p.owner !== 'enemy'); bringBack();
  if (o.restore) (o.replace || []).forEach(id => { const n = npcById(id); if (n) n.hidden = false; });
  if (G.pl.state === 'dead') await new Promise(() => {});
  G.pl.state = 'normal'; G.pl.charge = 0;
  if (!o.keepMusic) Music.play(o.afterMusic || prevMusic || G.map.music);
  return res;
}

async function gainXP(xp, sayFn) {
  sayFn = sayFn || (t => say(t)); const lv0 = P.lv;
  P.xp += xp;
  while (P.xp >= xpNext(P.lv)) {
    P.xp -= xpNext(P.lv); P.lv++;
    P.str++; P.agi++; P.end++; P.foc++; P.pts += 2;
    P.hp = maxHP(); P.ki = maxKi();
    Snd.sfx('level');
    await sayFn('Level ' + P.lv + '!  All stats +1, 2 training points');
    for (const c of G.party || []) { c.maxhp = Math.round(maxHP() * (c.kind === 'kuro' ? 0.55 : 0.8)); c.hp = c.maxhp; }
    for (const id in SKILLS) if (SKILLS[id].lv === P.lv && !P.skills.includes(id)) {
      P.skills.push(id); if (!P.active) P.active = id; Fresh.see(id); (G.flags.artAsk = G.flags.artAsk || []).push(id);
      Snd.sfx('item'); await sayFn('Learned ' + SKILLS[id].name + '!');
    }
  }
  if (P.lv > lv0 && !G.flags.trained) G.flags.trainAsk = 1;      // the first time, somebody has to say that points are spent by hand
}

/* ---------- breakables, pushing, bombs, caltrops ---------- */
function breakTile(x, y) {
  const ch = tileAt(x, y); if (BREAKABLE.indexOf(ch) < 0) return;
  clearTile(x, y);
  const cx = x * 16 + 8, cy = y * 16 + 10;
  const col = ch === '"' ? ['#3f8440', '#2f6a34', '#5aa04a'] : ch === 'U' ? ['#a86a3e', '#7a4a2a', '#c88a5a'] : ['#94683e', '#7a5232', '#5a3c26'];
  for (let i = 0; i < 12; i++) { const a = Math.random() * 6.28, sp = R.f(20, 70); G.fx.push({ type: 'puff', x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 20, r: R.f(1, 2.5), col: R.pick(col), t: 0, life: R.f(0.3, 0.6) }); }
  Snd.sfx(ch === '"' ? 'cut' : ch === 'U' ? 'break' : 'breakWood', { x: cx, y: cy }); if (ch !== '"') makeNoise(cx, cy, 90, 'player');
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
  else if (id === 'makibishi') { takeItem(id); setF('hideMet'); G.hazards.push({ x: p.x + dx * 20, y: p.y + dy * 18, t: 0, life: 10, hits: 0, hit: new Set() }); Snd.sfx('throw'); }
  else if (id === 'smokeball') { takeItem(id); P.ki += SKILLS.smoke.ki; P.active = 'smoke'; useTech(p); P.active = 'smokeball'; }
}
function explode(x, y) {
  Snd.sfx('boom', { x, y }); makeNoise(x, y, 260, 'gun'); addDecal({ kind: 'scorch', x, y, life: 30 }); Shake.go(0.45, 4); Flash.go('#ffd080', 0.16); G.hitstop = 0.06;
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

'use strict';
/* ===== Enemy AI =====
   Senses: vision cone scaled by light & stealth, gradual awareness, hearing via noise events.
   Behaviour: idle/patrol -> suspicious (investigate) -> alert -> combat -> search -> return.
   Combat: squad attack tokens (others circle & flank), guard/dodge reactions, posture & deathblows,
   morale (flee, whistle for help), telegraphed moves, perilous (unblockable) attacks. */

const GUARDERS = { guard: 0.45, ronin: 0.4, monk: 0.3, elite: 0.45, hanzaki: 0.35, sota: 0.35, gensai: 0.5, tozo: 0.25, ashigaru: 0.15, bandit: 0.1 };
const DODGERS = { scout: 0.35, shinobi: 0.4, assassin: 0.45, shadow: 0.5, wolf: 0.25, dog: 0.3, elite: 0.25, sota: 0.3, gensai: 0.3 };
const PERILOUS = { charge: 1, leap: 1, powder: 1, shoot: 1 };
const MOVE_WIND = { slash: 0, heavy: 0.2, thrust: 0.05, pounce: -0.1, charge: 0.15, shoot: 0.65, throw: -0.12, fan: 0, radial: 0.25, vanish: -0.3, leap: 0.05, spin: 0.15, guard: -1, powder: -0.05 };
const MAX_TOKENS = 2;

function spawnEnemy(id, x, y, o = {}) {
  const d = ENEMIES[id];
  const hpS = Math.round(d.hp * (d.boss ? 4 : 2.2) * diffK('ehp'));
  const e = Object.assign({}, d, { id, x, y, vx: 0, vy: 0, maxhp: hpS, hp: hpS, st: {}, dir: 'down', state: 'idle', t: 0, cool: R.f(0.4, 1.2), af: 0, flash: 0, z: 0,
    home: [x, y], wt: R.f(0, 2), alpha: 1, poiseT: 0, fight: !!o.fight, aware: 0, posture: 0, postureT: 0, mass: d.boss ? 4 : 1 });
  e.scale = d.scale ? 1 + (d.scale - 1) * 0.25 : 1; e.rad = 6 * e.scale; e.r = d.scale > 1 ? 7 : 5; e.reach = (d.reach || 20) * 0.9; e.spd = d.spd * (d.beast ? 0.82 : 0.74); e.sight = d.beast ? 150 : 130;
  e.postureMax = (d.boss ? 130 : 46) * (d.tough ? 1.4 : 1);
  e.ranged = d.moves.every(m => ['shoot', 'throw', 'fan', 'radial'].includes(m[0]));
  if (!o.fight && Math.random() < 0.5 && !d.beast) { const a = Math.random() * 6.28, r = R.f(40, 90), px = x + Math.cos(a) * r, py = y + Math.sin(a) * r; if (boxFreeCircle(px, py, 5)) e.patrol = [px, py]; }
  e.slotAng = Math.random() * 6.28; e.orbit = Math.random() < 0.5 ? 1 : -1;
  G.ents.push(e);
  return e;
}
function inCombat(e) { return ['alert', 'combat', 'wind', 'act', 'rec', 'guard', 'dodge', 'hurt', 'stagger', 'flee'].includes(e.state); }
// a soft, positioned "hm?" the moment a guard grows suspicious — the player always knows what tipped them off
function huh(e) { if (e.beast || (e.huhT && G.time - e.huhT < 4)) return; e.huhT = G.time; Snd.sfx('huh', { x: e.x, y: e.y }); }
function alertEnemy(e, spread = true) {
  if (e.dead || e.leaving || e.state === 'blind' || e.state === 'executed' || e.state === 'broken') return;
  if (!inCombat(e)) {
    e.state = 'alert'; e.t = 0; e.aware = 1; Snd.sfx(e.beast ? (e.spr === 'boar' ? 'boar' : 'wolf') : 'alert', { x: e.x, y: e.y });
    if (spread) for (const o of G.ents) if (o !== e && !o.dead && Math.hypot(o.x - e.x, o.y - e.y) < 80 && losClear(o, e)) alertEnemy(o, false);
  }
}
function companions() { return G.party ? G.party.filter(c => !c.down) : []; }
function targetFor(e) {
  const p = G.pl; let best = p, bd = Math.hypot(p.x - e.x, p.y - e.y);
  for (const c of companions()) { const d = Math.hypot(c.x - e.x, c.y - e.y); if (d < bd * 0.7) { best = c; bd = d; } }
  return best;
}
function targetsOf() { return [G.pl, ...companions()]; }
function hurtTarget(e, t, mult, o = {}) {
  if (t === G.pl) return hurtPlayer(e, mult, Object.assign({ unblockable: !!PERILOUS[e.move] || (e.move === 'spin' && e.boss) }, o));
  return hurtCompanion(t, e, mult);
}
function visibility() {
  const p = G.pl;
  if (p.smokeT > 0 || p.state === 'dead') return 0;
  let v = lightAt(p.x, p.y - 6);
  if (p.sneak) v *= tileAt(Math.floor(p.x / 16), Math.floor((p.y - 2) / 16)) === '"' ? 0.18 : 0.55; // tall grass closes over a crouching man
  if (Math.hypot(p.vx, p.vy) < 5) v *= 0.8;
  return v;
}
function sees(e, vis) {
  const p = G.pl, dx = p.x - e.x, dy = p.y - e.y, d = Math.hypot(dx, dy);
  if (vis <= 0) return 0;
  if (d < 20 && !p.sneak) return 1;
  const range = e.sight * vis;
  if (d > range) return 0;
  const [fx, fy] = fv(e);
  if ((dx * fx + dy * fy) / (d || 1) < 0.5) return 0;
  if (!losClear(e, p)) return 0;
  return 1 - d / range * 0.7;
}
function checkPosture(e) {
  if (e.posture >= e.postureMax && e.state !== 'broken' && !e.dead) {
    e.state = 'broken'; e.t = 0; e.move = null; e.aim = null; e.posture = e.postureMax; e.vx *= 0.3; e.vy *= 0.3;
    Snd.sfx('clash', { x: e.x, y: e.y }); fxAdd('parry', { x: e.x, y: e.y - 14, life: 0.4 }); banner(e.boss ? 'Posture broken — strike now!' : 'Posture broken!', '#ffb080');
  }
}
function damageEnemy(e, mult, o = {}) {
  if (e.dead || e.state === 'executed') return false;
  const p = G.pl, fromX = o.fromX != null ? o.fromX : p.x, fromY = o.fromY != null ? o.fromY : p.y;
  const [fx, fy] = fv(e), frontal = ((fromX - e.x) * fx + (fromY - e.y) * fy) > 0;
  if ((e.state === 'guard' || e.st.guard > 0) && frontal && !o.unblockable && !o.noBlock) {
    e.posture += 9 * mult * (o.posture || 1); e.postureT = 0;
    Snd.sfx('clash', { x: e.x, y: e.y }); fxAdd('spark', { x: (e.x + fromX) / 2, y: e.y - 12, life: 0.25 }); makeNoise(e.x, e.y, 140, 'clash');
    if (o.melee && !o.yuki) { useSt(p, 6); checkPosture(e); if (e.state !== 'broken' && Math.random() < 0.55) { e.counter = true; e.cool = 0; e.state = 'combat'; } }
    else checkPosture(e);
    return 'blocked';
  }
  const atk = o.atk || pAtk();
  let m = mult;
  const unaware = !inCombat(e) && !e.boss && e.state !== 'broken';
  let stealth = false;
  if (unaware && (o.melee || o.proj)) { m *= frontal ? 2 : 3; stealth = true; }
  let dmg = Math.max(1 + atk * 0.15, atk * 2 * m - e.def) * R.f(0.9, 1.1);
  let crit = false;
  if (!o.yuki && Math.random() < pCrit() / 100 + (o.critBonus || 0)) { crit = true; dmg *= 1.6; }
  dmg = Math.max(1, Math.round(dmg));
  e.hp -= dmg; e.flash = 0.14;
  e.posture += (o.posture || 1) * (o.heavy ? 12 : 5) * mult; e.postureT = 0;
  num(e.x, e.y - 18 * e.scale - 6, dmg, crit ? '#ffd040' : stealth ? '#c0a0ff' : '#ffffff', crit || stealth);
  fxAdd('spark', { x: e.x + R.f(-3, 3), y: e.y - 8 * e.scale + R.f(-3, 3), life: 0.22 });
  const sx = e.x - fromX, sy = e.y - fromY, sd = Math.hypot(sx, sy) || 1;
  if (!e.beast || e.spr !== 'boar') bloodBurst(e.x, e.y, crit ? 6 : 3, sx, sy);
  Snd.sfx(crit ? 'crit' : ARMOURED[e.id] ? 'hitArmor' : 'hit', { x: e.x, y: e.y }); if (Math.random() < .55 && e.hp > 0) cry(e);
  if (stealth && e.hp <= 0) banner('Silent kill', '#c0a0ff');
  const kb = e.boss ? 24 : o.heavy ? 125 : 90;
  e.vx = sx / sd * kb; e.vy = sy / sd * kb;
  const canStagger = e.boss ? (o.heavy && Math.random() < 0.3) : (e.poiseT <= 0 && (!e.tough || o.heavy) && e.state !== 'act');
  if (canStagger && e.state !== 'blind' && e.state !== 'broken') { e.state = 'hurt'; e.t = 0; e.move = null; e.aim = null; e.poiseT = e.tough ? 1.6 : 1.1; }
  else if (e.state !== 'broken') { e.vx *= 0.25; e.vy *= 0.25; if (!inCombat(e)) alertEnemy(e); }
  if (!inCombat(e) && e.state !== 'hurt' && e.state !== 'broken') alertEnemy(e);
  if (o.melee && !o.yuki) P.ki = Math.min(maxKi(), P.ki + 1);
  if (e.boss) {
    e.hitCount = (e.hitCount || 0) + 1; e.hitDecay = 1.4;
    if (e.hitCount >= 4 && (e.state === 'combat' || e.state === 'rec' || e.state === 'hurt') && e.hp > 0) {
      e.hitCount = 0; const cm = e.moves.some(mv => mv[0] === 'vanish') && Math.random() < 0.5 ? 'vanish' : 'spin';
      beginMove(e, cm, targetFor(e)); if (e.state === 'wind') e.windT = 0.32;
    }
  }
  G.hitstop = Math.max(G.hitstop, crit ? 0.11 : 0.07);
  if (e.hp <= 0) { killEnemy(e); return true; }
  checkPosture(e);
  if (!e.boss && !e.fled && e.hp < e.maxhp * 0.25 && Math.random() < 0.45 && e.state !== 'broken') { e.fled = true; e.state = 'flee'; e.t = 0; e.token = false; }
  return true;
}
/* what a cut finds under the cloth, and who cries out */
const ARMOURED = { ashigaru: 1, guard: 1, hanzaki: 1, elite: 1, tozo: 1 }, WOMEN = {};
function cry(e) { Snd.sfx(e.beast ? (e.spr === 'boar' ? 'boar' : 'whimper') : WOMEN[e.id] ? 'gruntF' : 'grunt', { x: e.x, y: e.y }); }
function killEnemy(e) {
  if (e.dead) return;
  e.dead = true; e.t = 0; e.hp = 0; e.move = null; e.aim = null; e.token = false; e.state = 'dying';
  Snd.sfx(e.beast ? (e.spr === 'boar' ? 'boar' : 'whimper') : WOMEN[e.id] ? 'dieF' : 'die', { x: e.x, y: e.y }); setTimeout(() => Snd.sfx('thud', { x: e.x, y: e.y }), 380);
  for (let i = 0; i < 4; i++) addDecal({ kind: 'blood', x: e.x + R.f(-6, 6), y: e.y + R.f(-3, 4), s: R.i(1, 3), life: 20, col: R.pick(['#5a0c0c', '#6e1010', '#481010']) });
  makeNoise(e.x, e.y, 80, 'death');
  if (e.xp) gainXP(e.xp, async (t) => banner(t, '#f0d070'));
  if (e.id === 'wolf' && G.flags.q_wolves === 1) { G.flags.wolves = (G.flags.wolves || 0) + 1; banner('Wolves: ' + Math.min(6, G.flags.wolves) + '/6', '#d0c0a0'); if (G.flags.wolves >= 6) { G.flags.q_wolves = 2; banner('The forest road is safe. Tell the woodcutter.', '#a0e0a0'); } }
  let mon = e.mon;
  while (mon > 0) { const v = Math.min(mon, mon > 40 ? 20 : mon > 10 ? 5 : mon); mon -= v; G.picks.push({ kind: 'coin', val: v, x: e.x + R.f(-8, 8), y: e.y + R.f(-6, 6), z: 6, vz: R.f(40, 80), t: 0 }); if (G.picks.length > 60) break; }
  if (!e.boss && Math.random() < 0.18) G.picks.push({ kind: 'heal', val: 0, x: e.x, y: e.y, z: 6, vz: 70, t: 0 });
  else if (!e.boss && Math.random() < 0.2) G.picks.push({ kind: 'ki', val: 0, x: e.x, y: e.y, z: 6, vz: 70, t: 0 });
  if (e.drop && Math.random() < e.drop[1]) { give(e.drop[0], 1, true); toast('Found ' + ITEMS[e.drop[0]].name); }
  if (!G.ents.some(o => !o.dead && inCombat(o))) { G.slowmo = 0.4; G.slowmoT = 0.35; }
}

/* ----- steering ----- */
function steerVec(e, tx, ty, away) {
  let dx = tx - e.x, dy = ty - e.y; const d = Math.hypot(dx, dy) || 1;
  dx /= d; dy /= d; if (away) { dx = -dx; dy = -dy; }
  for (const a of [0, 0.6, -0.6, 1.2, -1.2, 1.8, -1.8]) {
    const c = Math.cos(a), s = Math.sin(a), vx = dx * c - dy * s, vy = dx * s + dy * c;
    if (boxFreeCircle(e.x + vx * 9, e.y + vy * 9, e.r)) return [vx, vy];
  }
  return [0, 0];
}
function goToward(e, tx, ty, sp, away) {
  let target = { x: tx, y: ty };
  if (!away && (Math.hypot(tx - e.x, ty - e.y) > 40 || !losClear(e, { x: tx, y: ty }))) { const ft = flowTarget(e); if (ft && Math.hypot(G.pl.x - tx, G.pl.y - ty) < 40) target = ft; }
  const v = steerVec(e, target.x, target.y, away);
  e.dvx = v[0] * sp; e.dvy = v[1] * sp;
  return v;
}
/* what the player can see: nobody shoots or throws from outside the picture */
function onView(e, m = 0) { const p = G.pl; if (Math.abs(e.x - p.x) > 190 + m || Math.abs(e.y - p.y) > 150 + m) return false; if (typeof R3 !== 'undefined' && R3.ok && R3.toScreen && G.mode === 'map' && !R3.camO) { const [x, y] = R3.toScreen(e.x, e.y, .7); return x > -m && x < VW + m && y > -m && y < VH + m; } const dx = Math.abs(e.x - p.x), dy = e.y - p.y; return dx < 116 + m && dy > -88 - m && dy < 54 + m; }
const THROWN = ['shoot', 'throw', 'fan'];
function pickMove(e, d) {
  const seen = onView(e, -12), ok = e.moves.filter(([m]) => { if (!seen && THROWN.includes(m)) return false;
    switch (m) {
      case 'slash': case 'heavy': return d < e.reach * e.scale + 14;
      case 'thrust': return d < 42;
      case 'pounce': return d > 16 && d < 80;
      case 'charge': return d > 30 && d < 150;
      case 'shoot': return d > 40 && d < 190;
      case 'throw': case 'fan': return d > 30 && d < 160;
      case 'radial': return d < 140;
      case 'vanish': return d > 40;
      case 'leap': return d > 40 && d < 150;
      case 'spin': return d < 44 * e.scale;
      case 'guard': return d < 70 && !(e.st.guard > 0);
      case 'powder': return d < 55;
    }
    return false;
  });
  return ok.length ? weighted(ok) : null;
}
function weighted(list) { const tot = list.reduce((s, x) => s + x[1], 0); let r = Math.random() * tot; for (const x of list) { r -= x[1]; if (r <= 0) return x[0]; } return list[0][0]; }
function startVanish(e, dodge) {
  const t = targetFor(e), [fx, fy] = fv(t);
  puff(e.x, e.y - 8, 10, '#707080'); Snd.sfx('smoke', { x: e.x, y: e.y });
  for (const [ox, oy] of [[-fx * 22, -fy * 22], [fy * 22, fx * 22], [-fy * 22, -fx * 22], [fx * 26, fy * 26]]) if (boxFreeCircle(t.x + ox, t.y + oy, e.r)) { e.x = t.x + ox; e.y = t.y + oy; break; }
  puff(e.x, e.y - 8, 8, '#707080');
  face(e, t.x - e.x, t.y - e.y); e._ox = null;
  e.state = 'wind'; e.move = 'slash'; e.t = 0; e.struck = false; e.windT = dodge ? 0.36 : 0.34; e.tgt = t;
}
function beginMove(e, m, t) {
  e.move = m; e.state = 'wind'; e.t = 0; e.tgt = t; e.hitDone = false; e.struck = false; e.hit2 = false; e.landed = false;
  e.windT = Math.max(0.12, (e.wind || 0.45) + (MOVE_WIND[m] || 0)) * (e.enraged ? 0.82 : 1) * (e.counter ? 0.6 : 1); if (!e.boss) e.windT = Math.max(e.windT, e.counter ? 0.34 : 0.44); // a cut must be readable before it can be fair
  e.counter = false;
  if (m === 'guard') { e.st.guard = 1.8; e.state = 'combat'; e.cool = 0.2; Snd.sfx('block', { x: e.x, y: e.y }); return; }
  if (m === 'vanish') { startVanish(e); return; }
  face(e, t.x - e.x, t.y - e.y);
  if (m === 'leap') e.leapTo = { x: t.x, y: t.y };
  if (m === 'shoot') e.aim = { x: t.x, y: t.y - 8 };
  e.perilous = !!PERILOUS[m] || (m === 'spin' && e.boss);
  if (e.perilous) Snd.sfx('peril', { x: e.x, y: e.y }); if (m === 'shoot') Snd.sfx('gunMatch', { x: e.x, y: e.y });
}
function enemyAct(e, dt) {
  const t = e.tgt || G.pl, m = e.move;
  const [fx, fy] = fv(e);
  const ex = e.x, ey = e.y - 8 * e.scale;
  if (!e.hitDone) {
    e.hitDone = true;
    switch (m) {
      case 'slash': case 'heavy': {
        const st = clamp((Math.hypot(t.x - e.x, t.y - e.y) - 17) * 9, 20, m === 'heavy' ? 150 : 120); e.vx += fx * st; e.vy += fy * st;
        e.actT = 0.19; e.recT = m === 'heavy' ? 0.65 : 0.45; break;
      }
      case 'thrust': {
        e.vx += fx * 60; e.vy += fy * 60;
        e.actT = 0.19; e.recT = 0.55; break;
      }
      case 'pounce': { const d = Math.hypot(t.x - e.x, t.y - e.y) || 1; e.lv = [(t.x - e.x) / d, (t.y - e.y) / d]; face(e, e.lv[0], e.lv[1]); e.actT = 0.4; e.recT = 0.5; Snd.sfx(e.beast ? (e.spr === 'boar' ? 'boar' : 'growl') : 'swing', { x: e.x, y: e.y }); break; }
      case 'charge': { const d = Math.hypot(t.x - e.x, t.y - e.y) || 1; e.lv = [(t.x - e.x) / d, (t.y - e.y) / d]; e.actT = 1.4; e.recT = 0.4; break; }
      case 'shoot': {
        Snd.sfx('gun', { x: e.x, y: e.y }); Flash.go('#fff4d0', 0.35); makeNoise(e.x, e.y, 300, 'gun');
        const a = e.aim || { x: t.x, y: t.y - 8 }, d = Math.hypot(a.x - ex, a.y - ey) || 1;
        G.proj.push({ x: ex + fx * 10, y: ey, vx: (a.x - ex) / d * 400, vy: (a.y - ey) / d * 400, owner: 'enemy', kind: 'bullet', mult: 1.5, life: 1, t: 0, src: e });
        puff(ex + fx * 12, ey, 6, '#d8d0c0'); e.aim = null; e.actT = 0.1; e.recT = 1.5; break;
      }
      case 'throw': case 'fan': {
        Snd.sfx('throw', { x: e.x, y: e.y });
        const a0 = Math.atan2(t.y - 8 - ey, t.x - ex), angs = m === 'fan' ? [-0.3, 0, 0.3] : [0];
        for (const da of angs) G.proj.push({ x: ex, y: ey, vx: Math.cos(a0 + da) * 220, vy: Math.sin(a0 + da) * 220, owner: 'enemy', kind: 'star', mult: 0.6, life: 1.2, t: 0, src: e, poison: e.poison });
        e.actT = 0.1; e.recT = 0.4; break;
      }
      case 'radial': {
        Snd.sfx('throw', { x: e.x, y: e.y }); const n = e.enraged ? 16 : 12, off = Math.random();
        for (let i = 0; i < n; i++) { const a = (i + off) / n * Math.PI * 2; G.proj.push({ x: ex, y: ey, vx: Math.cos(a) * 150, vy: Math.sin(a) * 150, owner: 'enemy', kind: 'dart', mult: 0.55, life: 1.6, t: 0, src: e }); }
        e.actT = 0.1; e.recT = 0.6; break;
      }
      case 'leap': e.actT = 0.55; e.recT = 0.6; e.leapFrom = { x: e.x, y: e.y }; Snd.sfx('roll'); break;
      case 'spin': {
        Snd.sfx('spin', { x: e.x, y: e.y }); fxAdd('spin', { x: ex, y: ey, life: 0.3, big: e.scale > 1 });
        e.actT = 0.34; e.recT = 0.6; break;
      }
      case 'powder': {
        Snd.sfx('smoke', { x: e.x, y: e.y });
        for (let i = 0; i < 12; i++) { const a = Math.atan2(fy, fx) + R.f(-0.6, 0.6), sp = R.f(40, 100); G.fx.push({ type: 'puff', x: ex, y: ey, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: R.f(2, 4), col: '#c8b490', t: 0, life: 0.6 }); }
        const p = G.pl; if (inArc(ex, ey, [fx, fy], p.x, p.y - 8, 56, 0.7) && p.inv <= 0 && p.smokeT <= 0) { p.blindT = 3; banner('Blinded!', '#e0d090'); }
        e.actT = 0.1; e.recT = 0.4; break;
      }
    }
  }
  // the blade lands a beat after the swing starts
  if (!e.struck && e.t >= 0.065) {
    e.struck = true;
    if (m === 'slash' || m === 'heavy') { for (const tg of targetsOf()) if (inArc(e.x, e.y, [fx, fy], tg.x, tg.y, e.reach * e.scale + 8, 1.2)) hurtTarget(e, tg, m === 'heavy' ? 1.5 : 1); }
    else if (m === 'thrust') { for (const tg of targetsOf()) { const dx = tg.x - e.x, dy = tg.y - e.y, along = dx * fx + dy * fy, perp = Math.abs(dx * fy - dy * fx); if (along > -4 && along < 38 && perp < 9) hurtTarget(e, tg, 1.3, { pierce: true }); } }
    else if (m === 'spin') { for (const tg of targetsOf()) if (Math.hypot(tg.x - e.x, tg.y - e.y) < 34 * e.scale) hurtTarget(e, tg, 1.2); }
    if (e.state !== 'act') return;
  }
  if (m === 'pounce') {
    const k = e.t / e.actT; e.z = Math.sin(Math.min(1, k) * Math.PI) * 9;
    e.vx = e.lv[0] * 160; e.vy = e.lv[1] * 160;
    for (const tg of targetsOf()) if (!e.hit2 && Math.hypot(tg.x - e.x, tg.y - e.y) < 12) { e.hit2 = true; hurtTarget(e, tg, 1); }
  } else if (m === 'charge') {
    e.vx = e.lv[0] * 165; e.vy = e.lv[1] * 165; face(e, e.lv[0], e.lv[1]);
    if (Math.random() < 0.6) G.fx.push({ type: 'puff', x: e.x, y: e.y, vx: R.f(-10, 10), vy: -6, r: 2, col: '#a89878', t: 0, life: 0.4 });
    for (const tg of targetsOf()) if (!e.hit2 && Math.hypot(tg.x - e.x, tg.y - e.y) < 13) { e.hit2 = true; hurtTarget(e, tg, 1.7); e.t = e.actT; }
    if (e.bumped) { e.t = e.actT; e.st.stun = 1.3; Shake.go(0.2, 2); Snd.sfx('thud', { x: e.x, y: e.y }); num(e.x, e.y - 22, 'Stunned', '#e0d090'); e.posture += e.postureMax * 0.4; checkPosture(e); }
  } else if (m === 'leap') {
    const k = clamp(e.t / e.actT, 0, 1);
    e.x = lerp(e.leapFrom.x, e.leapTo.x, k); e.y = lerp(e.leapFrom.y, e.leapTo.y, k); e.z = Math.sin(k * Math.PI) * 34; e.vx = e.vy = 0;
    if (k >= 1 && !e.landed) {
      e.landed = true; e.z = 0; Shake.go(0.35, 4); Snd.sfx('taiko', { x: e.x, y: e.y }); fxAdd('ring', { x: e.x, y: e.y, life: 0.4, r: 40 }); makeNoise(e.x, e.y, 160, 'boss');
      if (!boxFreeCircle(e.x, e.y, e.r)) { e.x = e.leapFrom.x; e.y = e.leapFrom.y; }
      for (const tg of targetsOf()) if (Math.hypot(tg.x - e.x, tg.y - e.y) < 38) hurtTarget(e, tg, 1.5);
    }
  } else { e.vx = approach(e.vx, 0, 8, dt); e.vy = approach(e.vy, 0, 8, dt); }
}

function updateEnemy(e, dt, vis) {
  e.flash = Math.max(0, e.flash - dt);
  if (e.dead) { e.t += dt; e.anim = e.t < 0.35 ? 'kneel' : 'dead'; e.vx = approach(e.vx, 0, 6, dt); e.vy = approach(e.vy, 0, 6, dt); if (e.t < 0.6) physicsStep(e, dt); e.alpha = clamp(1 - (e.t - 8) / 1, 0, 1); return; }
  for (const k of ['stun', 'blind', 'guard']) if (e.st[k] > 0) e.st[k] -= dt;
  e.poiseT -= dt; if (e.hitDecay > 0) { e.hitDecay -= dt; if (e.hitDecay <= 0) e.hitCount = 0; }
  e.postureT += dt; if (e.postureT > 1.4 && e.state !== 'broken') e.posture = Math.max(0, e.posture - e.postureMax * (e.hp < e.maxhp * 0.5 ? 0.06 : 0.12) * dt);
  if (e.st.poison > 0) { e.st.poison -= dt; e.pt = (e.pt || 0) + dt; if (e.pt >= 1) { e.pt = 0; const d = Math.max(1, Math.min(e.boss ? 40 : 999, Math.round(e.maxhp * 0.06))); e.hp -= d; num(e.x, e.y - 24, d, '#a0e060'); if (e.hp <= 0) { killEnemy(e); return; } } }
  if (e.boss && !e.enraged && e.hp < e.maxhp * 0.5) {
    e.enraged = true; e.spd *= 1.2; e.cd *= 0.7; Snd.sfx('taiko', { v: .8 }); Shake.go(0.4, 3);
    const lines = { tozo: 'Tōzō roars with fury!', hanzaki: 'Hanzaki: "Enough playing."', gensai: 'Gensai: "Isshin taught you well — but he taught ME first."', assassin: "The assassin's eyes narrow.", sota: 'Sota: "Stop looking at me like that!"' };
    banner(lines[e.id] || e.name + ' grows furious!', '#e08060');
  }
  e.dvx = 0; e.dvy = 0;
  if (e.st.stun > 0) { e.anim = 'hurt'; e.z = 0; e.vx = approach(e.vx, 0, 10, dt); e.vy = approach(e.vy, 0, 10, dt); physicsStep(e, dt); return; }
  e.t += dt;
  const p = G.pl, t = e.tgt && !e.tgt.down && e.tgt.state !== 'dead' ? e.tgt : targetFor(e);
  const d = Math.hypot(t.x - e.x, t.y - e.y);
  // react to the player's swing
  if (G.swing && G.swing.t < 0.12 && e.reactId !== G.swing && (e.state === 'combat') && !e.dead) {
    e.reactId = G.swing;
    const [sx, sy] = G.swing.v, dx = e.x - G.swing.x, dy = e.y - G.swing.y, dd = Math.hypot(dx, dy);
    if (dd < 46 && (dx * sx + dy * sy) / (dd || 1) > 0.3) {
      const gch = (GUARDERS[e.id] || 0) * (e.enraged ? 1.2 : 1), dch = DODGERS[e.id] || 0, r = Math.random();
      if (r < gch) { e.state = 'guard'; e.t = 0; face(e, p.x - e.x, p.y - e.y); }
      else if (r < gch + dch) { e.state = 'dodge'; e.t = 0; const a = Math.atan2(dy, dx) + R.f(-0.8, 0.8); e.vx = Math.cos(a) * 120; e.vy = Math.sin(a) * 120; }
    }
  }
  if (e.leaving && inCombat(e) && e.state !== 'hurt') { e.state = 'leave'; e.t = 0; e.token = false; e.move = null; e.aim = null; }
  switch (e.state) {
    case 'leave': { const v = goToward(e, p.x, p.y, Math.max(e.spd * 1.25, 60), true); if (v[0] || v[1]) face(e, v[0], v[1]); if (!onView(e, 10) || e.t > 4) e.gone = 1; break; }
    case 'idle': case 'patrol': {
      e.wt -= dt;
      if (e.patrol) {
        const tg = e.legB ? e.patrol : e.home;
        if (Math.hypot(tg[0] - e.x, tg[1] - e.y) < 5) { if (e.wt <= 0) { e.legB = !e.legB; e.wt = R.f(1.5, 3); } else if (Math.random() < dt) e.ang = Math.random() * 6.283, e.dir = dirOf(Math.cos(e.ang), Math.sin(e.ang)); }
        else if (e.wt <= 0 || e.state === 'patrol') { e.state = 'patrol'; const v = goToward(e, tg[0], tg[1], e.spd * 0.35); if (v[0] || v[1]) face(e, v[0], v[1]); }
      } else if (e.wt <= 0) { e.wt = R.f(2, 4); e.ang = Math.random() * 6.283, e.dir = dirOf(Math.cos(e.ang), Math.sin(e.ang)); }
      break;
    }
    case 'suspicious': {
      const ls = e.lastHeard || e.lastSeen || { x: e.home[0], y: e.home[1] };
      if (e.t > 0.6 && Math.hypot(ls.x - e.x, ls.y - e.y) > 10) { const v = goToward(e, ls.x, ls.y, e.spd * 0.4); if (v[0] || v[1]) face(e, v[0], v[1]); }
      else face(e, ls.x - e.x, ls.y - e.y);
      if (e.t > 5) { e.state = 'search'; e.t = 0; }
      break;
    }
    case 'search': {
      if (e.t < 3 && Math.random() < dt * 1.5) e.ang = Math.random() * 6.283, e.dir = dirOf(Math.cos(e.ang), Math.sin(e.ang));
      if (e.t > 3) { const v = goToward(e, e.home[0], e.home[1], e.spd * 0.35); if (v[0] || v[1]) face(e, v[0], v[1]); if (Math.hypot(e.home[0] - e.x, e.home[1] - e.y) < 8) { e.state = 'idle'; e.t = 0; e.aware = 0; } }
      break;
    }
    case 'blind': {
      if (!e.wander || Math.random() < dt * 1.5) { const a = Math.random() * Math.PI * 2; e.wander = { x: e.x + Math.cos(a) * 30, y: e.y + Math.sin(a) * 30 }; }
      const v = goToward(e, e.wander.x, e.wander.y, e.spd * 0.3, false); if (v[0] || v[1]) face(e, v[0], v[1]);
      if (!(e.st.blind > 0)) { e.state = 'combat'; e.t = 0; }
      break;
    }
    case 'alert': face(e, p.x - e.x, p.y - e.y); if (e.t > 0.4) { e.state = 'combat'; e.t = 0; } break;
    case 'hurt': if (e.t > 0.26) { e.state = 'combat'; e.t = 0; e.cool = Math.max(e.cool, 0.35); } break;
    case 'stagger': if (e.t > (e.boss ? 0.4 : 0.6)) { e.state = 'combat'; e.t = 0; e.cool = Math.max(e.cool, 0.3); } break;
    case 'broken': e.vx = approach(e.vx, 0, 8, dt); e.vy = approach(e.vy, 0, 8, dt); if (e.t > (e.boss ? 2.4 : 2.2)) { e.state = 'combat'; e.t = 0; e.posture = e.postureMax * 0.5; } break;
    case 'executed': break;
    case 'guard': face(e, p.x - e.x, p.y - e.y); e.dvx = -Math.sign(p.x - e.x) * 20; e.dvy = -Math.sign(p.y - e.y) * 20; if (e.t > 0.6) { e.state = 'combat'; e.t = 0; } break;
    case 'dodge': if (e.t > 0.25) { e.state = 'combat'; e.t = 0; e.cool = Math.min(e.cool, 0.2); } break;
    case 'flee': {
      const v = goToward(e, t.x, t.y, e.spd * 1.1, true); if (v[0] || v[1]) face(e, v[0], v[1]);
      if (e.t > 2.4) { Snd.sfx('whistle', { x: e.x, y: e.y }); makeNoise(e.x, e.y, 280, 'whistle'); num(e.x, e.y - 30, 'Help!', '#ffd090'); e.state = 'combat'; e.t = 0; e.token = true; }
      break;
    }
    case 'combat': {
      e.cool -= dt;
      if (p.smokeT > 0 && t === p) { e.state = 'search'; e.t = 0; e.lastSeen = { x: p.x + R.f(-30, 30), y: p.y + R.f(-30, 30) }; e.token = false; break; }
      face(e, t.x - e.x, t.y - e.y);
      if (e.ranged || e.boss) e.token = true;
      if (!e.token && !e.ranged) { const used = G.ents.filter(o => o.token && !o.dead && !o.boss && !o.ranged).length; if (used < MAX_TOKENS && e.cool <= 0.3) e.token = true; }
      const pref = e.pref || 0;
      if (e.token || e.ranged) {
        if (d > pref + 14 || pref && !onView(e, -16)) goToward(e, t.x, t.y, e.spd);
        else if (pref && d < pref - 16) goToward(e, t.x, t.y, e.spd * 0.8, true);
        else if (pref) { const dx = (t.x - e.x) / (d || 1), dy = (t.y - e.y) / (d || 1); const v = steerVec(e, e.x - dy * e.orbit * 20, e.y + dx * e.orbit * 20); e.dvx = v[0] * e.spd * 0.5; e.dvy = v[1] * e.spd * 0.5; if (Math.random() < dt * 0.4) e.orbit *= -1; }
        if (e.cool <= 0) {
          const mv = pickMove(e, d);
          if (mv && (!['shoot', 'throw', 'fan'].includes(mv) || losClear(e, t))) beginMove(e, mv, t); else e.cool = 0.3;
        }
      } else {
        e.slotAng += e.orbit * dt * 0.45;
        for (const o of G.ents) if (o !== e && !o.dead && o.state === 'combat' && !o.boss) { let q = (o.token ? Math.atan2(o.y - p.y, o.x - p.x) : o.slotAng) - e.slotAng; q = Math.atan2(Math.sin(q), Math.cos(q)); if (Math.abs(q) < 1.25) { e.slotAng -= Math.sign(q || 1) * dt * 1.1; if (e.orbit * q > 0) e.orbit *= -1; } }
        const R2 = 58 + (e.id.length % 3) * 6, gx = p.x + Math.cos(e.slotAng) * R2, gy = p.y + Math.sin(e.slotAng) * R2;
        if (Math.hypot(gx - e.x, gy - e.y) > 6) goToward(e, gx, gy, e.spd * 0.55);
        if (Math.random() < dt * 0.3) e.orbit *= -1;
      }
      if (d > 340 && !e.fight) { e.state = 'search'; e.t = 0; e.lastSeen = { x: t.x, y: t.y }; e.token = false; }
      break;
    }
    case 'wind': {
      e.dvx = 0; e.dvy = 0;
      if (e.move === 'shoot') {
        if (p.smokeT > 0) { e.state = 'rec'; e.t = 0; e.recT = 0.6; e.aim = null; break; }
        if (e.t < e.windT - 0.28) { e.aim = { x: t.x, y: t.y - 8 }; face(e, t.x - e.x, t.y - e.y); }
      } else if (['slash', 'heavy', 'thrust', 'spin'].includes(e.move)) { if (e.t < e.windT * 0.6) face(e, t.x - e.x, t.y - e.y); }
      if (e.move === 'leap' && e.leapTo && e.t < e.windT * 0.7) e.leapTo = { x: t.x, y: t.y };
      if (e.whoosh !== e.state + e.windT && 'slash heavy thrust'.includes(e.move) && e.t >= e.windT - (e.move === 'heavy' ? .085 : .055)) { e.whoosh = e.state + e.windT; Snd.sfx(e.move === 'heavy' ? 'swingHeavy' : 'swing', { x: e.x, y: e.y }); }
      if (e.t >= e.windT) { e.whoosh = null; e.state = 'act'; e.t = 0; e.hit2 = false; e.landed = false; e.hitDone = false; e.bumped = false; }
      break;
    }
    case 'act': enemyAct(e, dt); if (e.t >= e.actT) { e.state = 'rec'; e.t = 0; e.z = 0; e.perilous = false; } break;
    case 'rec': e.dvx = 0; e.dvy = 0; if (e.t >= e.recT) { e.state = 'combat'; e.t = 0; e.cool = (e.cd || 1.3) * R.f(0.8, 1.3); e.move = null; if (!e.boss && !e.ranged && Math.random() < 0.6) e.token = false; } break;
  }
  // senses (when not already fighting)
  if (!inCombat(e) && !e.leaving && e.state !== 'blind' && e.state !== 'broken' && e.state !== 'executed') {
    const s = sees(e, vis);
    if (s > 0) {
      e.aware += dt * (0.9 + 2.2 * s) * diffK('aware'); e.lastSeen = { x: p.x, y: p.y };
      if (e.aware >= 1) alertEnemy(e);
      else if (e.aware > 0.25 && (e.state === 'idle' || e.state === 'patrol' || e.state === 'search')) { e.state = 'suspicious'; e.t = 0; e.lastHeard = null; huh(e); }
    } else e.aware = Math.max(0, e.aware - dt * 0.18);
    for (const n of G.noises) {
      const dd = Math.hypot(n.x - e.x, n.y - e.y); if (dd > n.r) continue;
      if (n.src === 'whistle' || n.src === 'gun' || n.src === 'boss') { alertEnemy(e, false); e.lastSeen = { x: G.pl.x, y: G.pl.y }; break; }
      if (n.src === 'player' && n.r >= 90 && dd < n.r * 0.5) { alertEnemy(e); break; }
      e.aware = Math.max(e.aware, n.src === 'clash' ? 0.7 : 0.35); e.lastHeard = { x: n.x, y: n.y };
      if (e.state !== 'suspicious') { e.state = 'suspicious'; e.t = 0; huh(e); }
    }
  }
  // physics
  if (e.state !== 'act' || !['pounce', 'charge', 'leap'].includes(e.move)) {
    e.vx = approach(e.vx, e.dvx || 0, e.state === 'hurt' || e.state === 'dodge' ? 4 : 10, dt); e.vy = approach(e.vy, e.dvy || 0, e.state === 'hurt' || e.state === 'dodge' ? 4 : 10, dt);
  }
  const want = Math.hypot(e.vx, e.vy) * dt;
  const moved = physicsStep(e, dt);
  if (e.move === 'charge' && e.state === 'act' && want > 1 && moved < want * 0.3) e.bumped = true;
  e.af += moved / 6.5;
  e.footAcc = (e.footAcc || 0) + moved; if (e.footAcc > (Math.hypot(e.vx, e.vy) > 35 ? 16 : 8) && !e.beast) { e.footAcc = 0; footstep(e); }
  // animation
  if (e.state === 'wind') { e.anim = (e.beast || e.move === 'charge') ? 'idle' : 'atk'; e.af = e.move === 'shoot' ? 1 : 0; }
  else if (e.state === 'act') { e.anim = 'atk'; e.af = 1; }
  else if (e.state === 'rec') { e.anim = e.t < 0.15 && !e.beast ? 'atk' : 'idle'; e.af = 2; }
  else if (e.state === 'guard') { e.anim = e.beast ? 'idle' : 'block'; e.af = 0; }
  else if (e.state === 'broken' || e.state === 'executed') { e.anim = e.beast ? 'idle' : 'kneel'; e.af = 0; }
  else if (e.state === 'hurt' || e.state === 'stagger') e.anim = 'hurt';
  else e.anim = moved > 0.05 ? (Math.hypot(e.vx, e.vy) > e.spd * 0.8 && !e.beast ? 'run' : 'walk') : 'idle';
}

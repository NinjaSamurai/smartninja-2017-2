'use strict';
/* ===== Player controller: momentum, stamina, guard/parry, combos, deathblows, stealth ===== */
// 10 px = 1 m: a 5.6 m/s jog, an 8.8 m/s sprint
const SPD = { sneak: 24, walk: 56, run: 88, guard: 22 };
const ROLL = { t: 0.48, v: 132, inv: 0.36 };
const maxSt = () => 70 + stat('end') * 2;
function mkPlayer(x, y, dir) {
  return { isPlayer: true, x, y, vx: 0, vy: 0, r: 5, mass: 1, dir: dir || 'down', anim: 'idle', af: 0, state: 'normal', t: 0, inv: 0, z: 0, combo: 0, comboT: 9, queued: false, hits: null,
    charge: 0, charged: false, flash: 0, pushT: 0, smokeT: 0, blindT: 0, poisonT: 0, poisonTick: 0, kiT: 0, idleT: 0, st: maxSt(), stDelay: 0, sneak: false, running: false,
    guardT: 0, guardCD: 0, parryOK: false, riposteT: 0, footAcc: 0, footSide: 0 };
}
function useSt(p, n) { p.st = Math.max(0, p.st - n); p.stDelay = 0.6; }
function faceFromAxis(p, ax, ay) {
  const hx = ax > 0.35 ? 'right' : ax < -0.35 ? 'left' : null, vy = ay > 0.35 ? 'down' : ay < -0.35 ? 'up' : null;
  if (hx && vy) { if (p.dir !== hx && p.dir !== vy) p.dir = Math.abs(ax) > Math.abs(ay) ? hx : vy; }
  else if (hx) p.dir = hx; else if (vy) p.dir = vy;
}
/* strict 8-way movement: analog input is snapped to the nearest of 8 headings (with hysteresis so
   the heading doesn't flicker on a sector edge); speed ramps, the heading never blends */
const OCT = Math.PI / 4;
function dir8(p, ax, ay) {
  const mag = Math.hypot(ax, ay);
  if (mag < 0.14) return [0, 0, 0];
  const a = Math.atan2(ay, ax);
  let k = Math.round(a / OCT);
  if (p && p.oct != null) { const d = Math.atan2(Math.sin(a - p.oct * OCT), Math.cos(a - p.oct * OCT)); if (Math.abs(d) < OCT / 2 + 0.14) k = p.oct; }
  k = ((k % 8) + 8) % 8; if (p) p.oct = k;
  const qa = k * OCT;
  return [Math.round(Math.cos(qa) * 1e4) / 1e4, Math.round(Math.sin(qa) * 1e4) / 1e4, Math.min(1, mag)];
}
function worldInput() { return G.mode === 'map' && !UI.stack.length && (!G.busy || G.inFight) && G.pl.state !== 'dead'; }
function inArc(ox, oy, dir, tx, ty, r, halfAng) {
  const dx = tx - ox, dy = ty - oy, d = Math.hypot(dx, dy);
  if (d > r) return false; if (d < 8) return true;
  const [fx, fy] = typeof dir === 'string' ? DV[dir] : dir; return (dx * fx + dy * fy) / d > Math.cos(halfAng);
}
function surfaceAt(x, y) {
  const ch = tileAt(Math.floor(x / 16), Math.floor(y / 16));
  if ('.f"'.indexOf(ch) >= 0) return 'grass'; if ('ScqG_'.indexOf(ch) >= 0) return 'stone'; if ('F='.indexOf(ch) >= 0) return 'wood'; if ('Nn'.indexOf(ch) >= 0) return 'tatami'; if (ch === 'e') return 'carpet'; if (ch === 'z') return 'gravel'; if (ch === 'a') return 'ash'; if (ch === '~') return 'water'; return 'dirt';
}
const stepHow = (a, loud) => a.isPlayer ? { v: loud === 'sneak' ? .02 : loud === 'run' ? .12 : .07 } : { v: .04, paw: a.kind === 'kuro' || a.kind === 'dog' };
/* the moment a drawn foot takes the weight (called by the 3D figures) */
function footfall(a, side, paw) {
  if (G.mode !== 'map' || a.dead || a.off || a.hidden) return; const p = G.pl, x = a.px != null ? a.px : a.x, y = a.px != null ? a.py : a.y; if (!a.isPlayer && Math.hypot(x - p.x, y - p.y) > 150) return;
  const t = G.time, near = t - (a._fs == null ? -9 : a._fs) < .14; a._ff = t; if (near) return;
  if (paw && t - (a._fp || -9) < .085) return; a._fp = t;
  if (tileAt(Math.floor(x / 16), Math.floor(y / 16)) == null) return;
  Snd.step(surfaceAt(x, y), Object.assign({ x, y }, paw ? { v: .04, paw: 1 } : stepHow(a, p === a && (a.sneak ? 'sneak' : a.running ? 'run' : 'walk'))));
}
function footstep(a, loud) {
  const s = surfaceAt(a.x, a.y), o = { x: a.x, y: a.y };
  if (!(G.time - a._ff < .9)) { a._fs = G.time; Snd.step(s, Object.assign(o, stepHow(a, loud))); }   // nobody draws the feet: the distance walked has to do
  const ch = tileAt(Math.floor(a.x / 16), Math.floor(a.y / 16));
  if (',a'.indexOf(ch) >= 0) addDecal({ kind: 'foot', x: a.x + (a.footSide ? 2 : -2), y: a.y, side: a.footSide, life: 9, col: ch === 'a' ? 'rgba(16,12,10,.45)' : 'rgba(60,38,20,.38)' });
  a.footSide = 1 - (a.footSide || 0);
  if (a.isPlayer) {
    makeNoise(a.x, a.y, loud === 'sneak' ? 12 : loud === 'run' ? 105 : 46, 'player');
    if (',az'.indexOf(ch) >= 0 && loud !== 'sneak') G.fx.push({ type: 'puff', x: a.x + R.f(-3, 3), y: a.y, vx: -a.vx * 0.1 + R.f(-5, 5), vy: -8, r: 1.5, col: ch === 'a' ? '#5a4e48' : ch === 'z' ? '#d0c8b8' : '#a88a64', t: 0, life: 0.45 });
    else if ('.f'.indexOf(ch) >= 0) for (let i = 0; i < 2; i++) G.fx.push({ type: 'puff', x: a.x + R.f(-4, 4), y: a.y - 1, vx: R.f(-14, 14), vy: R.f(-22, -12), r: 0.6, col: R.pick(['#5e9444', '#47793a', '#78b058']), t: 0, life: 0.35 });
  }
}

function deathblowTarget(p) {
  let best = null, bd = 30;
  for (const e of G.ents) {
    if (e.dead) continue;
    const d = Math.hypot(e.x - p.x, e.y - p.y);
    if (d > bd) continue;
    const broken = e.state === 'broken';
    const [fx, fy] = fv(e); const behind = ((p.x - e.x) * fx + (p.y - e.y) * fy) < -2;
    const unaware = !e.boss && !e.fight && (e.state === 'idle' || e.state === 'patrol' || e.state === 'suspicious' || e.state === 'search') && (behind || e.state === 'idle' && p.sneak);
    if (broken || unaware) { best = e; bd = d; best.dbKind = broken ? 'deathblow' : 'assassinate'; }
  }
  return best;
}
function startDeathblow(p, e) {
  p.state = 'deathblow'; p.t = 0; p.dbTarget = e; face(p, e.x - p.x, e.y - p.y); p.dbK = e.dbKind; p.inv = 0.8; p.vx = p.vy = 0;
  Snd.sfx('swing', { x: p.x, y: p.y, r: .8, v: .8, t: .3 }); G.slowmo = 0.35; G.slowmoT = 0.55; e.state = 'executed'; e.t = 0; e.vx = e.vy = 0;
}
function executeDeathblow(p, e) {
  Snd.sfx('deathblow', { x: e.x, y: e.y }); Shake.go(0.35, 4); Flash.go('#ffffff', 0.35);
  const [fx, fy] = fv(p); bloodBurst(e.x, e.y, 14, fx, fy);
  if (e.boss) {
    const d = Math.round(e.maxhp * 0.22); e.hp -= d; num(e.x, e.y - 40, d, '#ff6060', true); e.posture = 0; e.state = 'hurt'; e.t = 0;
    banner('Deathblow!', '#ff9080'); if (e.hp <= 0) killEnemy(e, true);
  } else { e.hp = 0; killEnemy(e, true); banner(e.dbKind === 'assassinate' ? 'Silent kill' : 'Deathblow', e.dbKind === 'assassinate' ? '#c0a0ff' : '#ff9080'); }
  P.ki = Math.min(maxKi(), P.ki + 3);
}

function updatePlayer(dt) {
  if (G.pl.state !== 'normal') G.pl.lastNormal = false;
  const p = G.pl;
  p.inv = Math.max(0, p.inv - dt); p.flash = Math.max(0, p.flash - dt); p.comboT += dt; p.riposteT = Math.max(0, p.riposteT - dt); p.guardCD = Math.max(0, p.guardCD - dt);
  p.smokeT = Math.max(0, p.smokeT - dt); p.blindT = Math.max(0, p.blindT - dt);
  if (p.poisonT > 0) { p.poisonT -= dt; p.poisonTick += dt; if (p.poisonTick >= 1) { p.poisonTick = 0; const d = Math.max(1, Math.round(maxHP() * 0.025)); if (P.hp > 1) { P.hp = Math.max(1, P.hp - d); num(p.x, p.y - 26, d, '#a0e060'); } } }
  p.kiT += dt * ((ITEMS[P.eq.charm] || {}).kiRegen ? 2 : 1); if (p.kiT >= 2.2) { p.kiT = 0; P.ki = Math.min(maxKi(), P.ki + 1); }
  if (p.stDelay > 0) p.stDelay -= dt; else p.st = Math.min(maxSt(), p.st + (p.state === 'guard' ? 14 : 40) * dt);
  const can = worldInput();
  p.t += dt;
  const fric = (k) => { p.vx = approach(p.vx, 0, k, dt); p.vy = approach(p.vy, 0, k, dt); physicsStep(p, dt); };
  switch (p.state) {
    case 'dead': p.anim = 'dead'; fric(10); if (p.t > 1.8 && !p.goneOver) { p.goneOver = true; run(gameOver); } return;
    case 'hurt': p.anim = 'hurt'; fric(9); if (p.t > 0.26) p.state = 'normal'; return;
    case 'stagger': p.anim = 'kneel'; fric(9); if (p.t > 0.85) p.state = 'normal'; return;
    case 'recoil': p.anim = 'atk'; p.af = 2; fric(10); if (p.t > 0.28) p.state = 'normal'; return;
    case 'lift': p.anim = 'lift'; p.af = 0; return;
    case 'deathblow': {
      p.anim = p.t < 0.12 ? 'atk' : 'atk2'; p.af = p.t < 0.12 ? 0 : p.t < 0.3 ? 1 : 2;
      if (p.t >= 0.14 && p.dbTarget) { executeDeathblow(p, p.dbTarget); p.dbTarget = null; }
      if (p.t > 0.55) p.state = 'normal';
      return;
    }
    case 'roll': {
      p.anim = 'roll'; p.af = Math.floor(p.t * 14) % 3;
      const sp = ROLL.v * (1 - p.t / ROLL.t * 0.5); p.rollD = ROLL.t;
      p.vx = p.rollV[0] * sp; p.vy = p.rollV[1] * sp; physicsStep(p, dt);
      if (Math.random() < 0.3) G.fx.push({ type: 'puff', x: p.x + R.f(-3, 3), y: p.y, vx: 0, vy: -8, r: 2, col: '#b8a888', t: 0, life: 0.35 });
      if (p.t > ROLL.t) { p.state = 'normal'; p.af = 0; p.vx *= 0.7; p.vy *= 0.7; }
      return;
    }
    case 'dash': {
      p.anim = 'atk'; p.af = 1;
      const [dx, dy] = fv(p); p.vx = dx * 340; p.vy = dy * 340;
      const moved = physicsStep(p, dt);
      G.fx.push({ type: 'ghost', x: p.x, y: p.y, dir: p.dir, t: 0, life: 0.25 });
      hitTilesRadius(p.x, p.y - 6, 14);
      for (const e of G.ents) if (!e.dead && !p.hits.has(e) && Math.hypot(e.x - p.x, e.y - p.y) < 18 + e.rad) { p.hits.add(e); damageEnemy(e, 1.9, { critBonus: 0.3, heavy: true, unblockable: true }); }
      if (p.t > 0.17 || moved < 2) { p.state = 'attack'; p.t = 0.26; p.combo = 3; p.swung = true; p.stepped = true; p.tileHit = true; p.vx *= 0.2; p.vy *= 0.2; }
      return;
    }
    case 'cast':
      p.anim = 'cast'; p.af = 0; fric(12);
      if (p.t > 0.7) { p.state = 'normal'; const h = Math.round(maxHP() * 0.35); P.hp = Math.min(maxHP(), P.hp + h); num(p.x, p.y - 28, '+' + h, '#8af08a'); Snd.sfx('heal'); fxAdd('heal', { x: p.x, y: p.y, life: 0.8 }); }
      return;
    case 'spin': {
      p.anim = 'atk'; p.af = 1; fric(8);
      for (const e of G.ents) if (!e.dead && !p.hits.has(e) && Math.hypot(e.x - p.x, (e.y - 6) - (p.y - 6)) < 27 + e.rad) { p.hits.add(e); damageEnemy(e, p.spinMult || 1.6, { heavy: true, unblockable: true, posture: 2 }); }
      deflect(p, 36, null);
      if (!p.tileHit) { p.tileHit = true; hitTilesRadius(p.x, p.y - 6, 30); }
      if (p.t > 0.36) { p.state = 'normal'; p.dir = p.spinDir; }
      return;
    }
    case 'guard': {
      p.anim = 'block'; p.af = 0; p.guardT += dt;
      const [ax, ay] = can ? Input.axis() : [0, 0], mag = Math.hypot(ax, ay), [gx, gy] = dir8(p, ax, ay);
      p.vx = gx * SPD.guard; p.vy = gy * SPD.guard;
      physicsStep(p, dt);
      if (!Input.held.cancel || !can) {
        if (p.guardT < 0.22 && mag > 0.3 && can) startRoll(p, ax, ay, mag);
        else { p.state = 'normal'; if (p.guardT < 0.22) p.guardCD = 0.35; }
      }
      return;
    }
    case 'attack': {
      const W = ITEMS[P.eq.weapon] || {}, sp = (W.spd || 1) * (p.weak ? 1.35 : 1);
      const T1 = p.T1 = 0.10 * sp, T2 = p.T2 = 0.20 * sp, T3 = p.T3 = 0.34 * sp, dv = fv(p);
      p.anim = p.combo === 2 ? 'atk2' : 'atk';
      p.af = p.t < T1 ? 0 : p.t < T2 ? 1 : 2;
      fric(p.t < T2 ? 7 : 12);
      if (p.t >= T1 * .3 && !p.stepped) {   // step in: the blade has to arrive, not the number
        p.stepped = true; const [dx, dy] = dv, e = p.aimT, gap = e && !e.dead ? Math.hypot(e.x - p.x, e.y - p.y) - 11 - (e.rad - 5) : null;
        const v = gap != null ? clamp(gap * 11, 0, (p.combo === 3 ? 230 : 200) + (guided() ? 60 : 0)) : p.combo === 3 ? 95 : 48; p.vx += dx * v; p.vy += dy * v;
      }
      if (!p.swung && !p.whoosh && p.t >= T1 - (p.combo === 3 ? .085 : .055)) { p.whoosh = true; if (p.combo === 3 && Math.random() < .5) Snd.sfx('effort', { x: p.x, y: p.y, v: .7 }); Snd.sfx(W.wt === 'kama' ? 'throw' : p.combo === 3 ? 'swingHeavy' : 'swing', { x: p.x, y: p.y }); }   // air first: it is loudest when the blade passes
      if (p.t >= T1 && !p.swung) {
        p.swung = true;
        makeNoise(p.x, p.y, 60, 'player');
      }
      if (p.t >= T1 && p.t < T2 + 0.02) {
        const reach = (W.reach || 23) * 0.78 + (p.combo === 3 ? 4 : 0), arc = W.wide ? 1.5 : W.wt === 'kama' ? 1.0 : 1.25;
        for (const e of G.ents) if (!e.dead && !p.hits.has(e) && inArc(p.x, p.y, dv, e.x, e.y, (p.t < T2 - .02 ? Math.min(reach - 2, 11) : reach) + e.rad, arc)) {
          p.hits.add(e);
          const r = damageEnemy(e, (p.combo === 3 ? 1.4 : 1) * (p.weak ? 0.6 : 1) * (p.riposteT > 0 ? 1.8 : 1), { melee: true, posture: p.riposteT > 0 ? 2.5 : 1 });
          if (r === 'blocked') { p.state = 'recoil'; p.t = 0; p.vx = -dv[0] * 60; p.vy = -dv[1] * 60; return; }
        }
        deflect(p, reach + 4, dv);
        if (!p.tileHit) { p.tileHit = true; hitTiles(p.x, p.y - 6, dv, reach - 4, arc); }
      }
      if (can && p.t > 0.06 && Input.take('ok')) p.queued = true;
      if (can && Input.take('cancel')) { p.state = 'guard'; p.t = 0; p.guardT = 0; p.parryOK = p.guardCD <= 0; return; }
      if (p.t >= T3) {
        if (p.queued && p.combo < 3) startAttack(p, p.combo + 1);
        else if (p.combo === 3 && p.t < T3 + 0.2) { p.af = 2; }
        else { p.state = 'normal'; p.comboT = p.combo === 3 ? 1 : 0; p.charge = Input.held.ok ? 0.0001 : 0; }
      }
      return;
    }
  }
  // ---- normal: free movement ----
  if (p.charge > 0) {
    if (Input.held.ok) { p.charge += dt; if (p.charge > 0.6 && !p.charged) { p.charged = true; Snd.sfx('charge'); } }
    else { if (p.charged && can) { if (p.st >= 18) { useSt(p, 18); startSpin(p, 1.6); } else num(p.x, p.y - 30, 'Exhausted', '#e0c080'); } p.charge = 0; p.charged = false; }
  }
  const [ax, ay] = can ? Input.axis() : [0, 0];
  const mag = Math.hypot(ax, ay);
  p.running = can && mag > 0.2 && !p.sneak && p.charge <= 0 && p.st > 3 && (Input.held.sprint || (Input.analog && !Input.padStick && mag > 0.93) || (Input.padStick && mag > 0.95));
  const top = p.sneak ? SPD.sneak : p.running ? SPD.run : SPD.walk * Math.min(1, mag * 1.2);
  const spd = top * (p.charge > 0 ? 0.55 : 1);
  if (!p.lastNormal) { const s0 = Math.hypot(p.vx, p.vy); p.spd = Math.min(s0, Math.max(top, 1)); if (s0 > 1) { const q = dir8(null, p.vx, p.vy); p.mvx = q[0]; p.mvy = q[1]; } p.lastNormal = true; }
  const [qx, qy, qm] = dir8(p, ax, ay);
  if (qm > 0) { faceFromAxis(p, qx, qy); p.ang = Math.atan2(qy, qx); p.mvx = qx; p.mvy = qy; }
  p.spd = approach(p.spd || 0, qm > 0 ? spd : 0, qm > 0 ? 20 : 26, dt);
  if (p.spd < 0.5 && !qm) p.spd = 0;
  p.vx = (p.mvx || 0) * p.spd; p.vy = (p.mvy || 0) * p.spd;
  const want = Math.hypot(p.vx, p.vy) * dt;
  const moved = physicsStep(p, dt);
  if (p.running) useSt(p, 15 * dt);
  if (moved > 0.05) {
    p.af += moved / (p.running ? 8 : 6.5);
    p.anim = p.sneak ? 'crouch' : p.running ? 'run' : 'walk';
    p.footAcc += moved; if (p.footAcc > (p.running ? 21 : p.sneak ? 8 : 16)) { p.footAcc = 0; footstep(p, p.sneak ? 'sneak' : p.running ? 'run' : 'walk'); }
  } else { p.anim = p.sneak ? 'crouch' : 'idle'; p.idleT += dt; p.af = p.sneak ? 0 : Math.floor(p.idleT / 0.7) % 2; }
  if (mag > 0.3 && can && want > 0.2 && moved < want * 0.35) pushInto(p, dt, qx, qy); else p.pushT = 0;
  if (p.pushing) { p.anim = 'push'; p.pushing = false; }
  G.dbTarget = can ? deathblowTarget(p) : null;
  if (!can) return;
  if (Input.take('ok')) {
    if (G.dbTarget) { startDeathblow(p, G.dbTarget); return; }
    if (G.inFight || !tryInteract()) startAttack(p, p.comboT < 0.4 && p.combo < 3 ? p.combo + 1 : 1);
    return;
  }
  if (Input.take('cancel')) { p.state = 'guard'; p.t = 0; p.guardT = 0; p.parryOK = p.guardCD <= 0; return; }
  if (Input.take('sneak')) { p.sneak = !p.sneak; toast(p.sneak ? 'Sneaking — quiet and hard to see' : 'Standing'); return; }
  if (Input.take('shuriken')) { throwShuriken(p); return; }
  if (Input.take('tech')) { useTech(p); return; }
  if (Input.take('wheel') || Input.take('tabL') || Input.take('tabR')) { Snd.sfx('wheel'); UI.push(new TechWheel()); return; }
  if (Input.take('menu')) { run(openMenu); return; }
}
/* up to Normal the game lends a hand: a blow, a throw or a drawn cut turns to the nearest foe by itself. On Hard the hand is yours alone */
const guided = () => diffLv() < 3;
function nearestFoe(p, r, keep) {
  let best = null, bs = 1e9; const [ax, ay] = Input.axis(), q = dir8(null, ax, ay), held = q[2] > .3;
  for (const e of G.ents) if (!e.dead && !e.leaving) {
    const dx = e.x - p.x, dy = e.y - p.y, d = Math.hypot(dx, dy) || .1; if (d > r || (!inCombat(e) && d > 44) || !onView(e, 6) || !losClear(p, e)) continue;
    const s = d * (held ? 1.2 - .2 * (dx * q[0] + dy * q[1]) / d : 1) * (e === keep ? .85 : 1); if (s < bs) { bs = s; best = e; }      // the nearest; between two equals the thumb decides, and a combo stays with whom it began
  }
  return best;
}
function startAttack(p, combo) {
  const cost = combo === 3 ? 15 : 10;
  p.weak = p.st < cost; useSt(p, cost);
  // turn towards the foe you are clearly aiming at (55 degrees, 5 m); a held direction always wins the choice
  const [ax, ay] = Input.axis(), q = dir8(null, ax, ay); if (q[2] > 0.3) face(p, q[0], q[1]);
  const near = guided() ? nearestFoe(p, 66, combo > 1 ? p.aimT : null) : null;
  const [fx, fy] = fv(p); let best = near, bs = 1e9;
  if (!near) for (const e of G.ents) if (!e.dead) { const dx = e.x - p.x, dy = e.y - p.y, d = Math.hypot(dx, dy); if (d > 50 || d < 0.1) continue; const c = (dx * fx + dy * fy) / d; if (c < 0.57) continue; const s = d * (1.6 - c); if (s < bs) { bs = s; best = e; } }
  p.aimT = best; if (best) face(p, best.x - p.x, best.y - p.y); p.thr = false;
  p.state = 'attack'; p.t = 0; p.combo = combo; p.queued = false; p.swung = false; p.whoosh = false; p.stepped = false; p.tileHit = false; p.hits = new Set(); p.charge = 0; p.charged = false; p.sneak = false;
  G.swing = { x: p.x, y: p.y, v: fv(p), t: 0 };
}
function startSpin(p, mult) { p.state = 'spin'; p.t = 0; p.tileHit = false; p.hits = new Set(); p.spinMult = mult; p.spinDir = p.dir; p.spinAng = angOf(p); Snd.sfx('spin', { x: p.x, y: p.y }); fxAdd('spin', { x: p.x, y: p.y - 8, life: 0.36 }); makeNoise(p.x, p.y, 90, 'player'); }
function startRoll(p, ax, ay, mag) {
  if (p.st < 8) { num(p.x, p.y - 30, 'Exhausted', '#e0c080'); p.state = 'normal'; return; }
  useSt(p, 20);
  const q = dir8(p, ax, ay), v = q[2] > 0 ? [q[0], q[1]] : fv(p);
  p.state = 'roll'; p.t = 0; p.rollV = v; p.inv = Math.max(p.inv, ROLL.inv); Snd.sfx('roll'); p.sneak = false;
  face(p, v[0], v[1]);
}
function deflect(p, r, dir) {
  for (const pr of G.proj) if (pr.owner === 'enemy' && !pr.dead && pr.kind !== 'bullet' && (dir ? inArc(p.x, p.y - 9, dir, pr.x, pr.y, r, 1.3) : Math.hypot(pr.x - p.x, pr.y - p.y + 8) < r)) {
    pr.dead = true; Snd.sfx('starHit', { x: pr.x, y: pr.y }); fxAdd('spark', { x: pr.x, y: pr.y, life: 0.25 });
  }
}
function throwShuriken(p) {
  if (P.ki < 1) { Snd.sfx('buzz'); num(p.x, p.y - 30, 'No Ki', '#8ab0e0'); return; }
  P.ki -= 1; Snd.sfx('throw', { x: p.x, y: p.y });
  let [dx, dy] = fv(p), best = null, bs = 0.9;   // gentle aim assist: 25 degrees
  for (const e of G.ents) if (!e.dead) { const ex = e.x - p.x, ey = e.y - p.y, d = Math.hypot(ex, ey); if (d < 170 && d > 8 && (ex * dx + ey * dy) / d > bs && losClear(p, e)) { bs = (ex * dx + ey * dy) / d; best = e; } }
  if (!best && guided()) best = nearestFoe(p, 170);
  if (best) { face(p, best.x - p.x, best.y - p.y); [dx, dy] = fv(p); }
  G.proj.push({ x: p.x + dx * 6, y: p.y - 9 + dy * 4, vx: dx * 270, vy: dy * 270, owner: 'player', kind: 'star', mult: 0.6, life: 0.9, t: 0 });
  p.state = 'attack'; p.t = 0.12; p.combo = 1; p.swung = true; p.stepped = true; p.tileHit = true; p.thr = true; p.aimT = null; p.hits = new Set(); p.queued = false;
}
const GENERIC_LOOK = { g: 'A weathered gravestone. The name has worn away.', l: 'A stone lantern. A candle flickers inside.', t: 'A brazier of burning pine. The heat stings your face.', W: 'The waterfall roars. Cold spray beads on your skin.', I: 'A vermilion torii gate, marking sacred ground.' };
/* what A would do here: { label, x, y, h, go }. Used by the button and by the on-screen prompt. */
function interactTarget() {
  const p = G.pl; if (!G.map || !p) return null; const a = fv(p), b = DV[p.dir];
  // people first: anyone within arm's reach in front of you
  let n = null, nd = 27; for (const q of G.map.npcs || []) if (visibleNpc(q)) { const ex = q.px - p.x, ey = q.py - p.y, d = Math.hypot(ex, ey); if (d < nd && (d < 9 || (ex * a[0] + ey * a[1]) / d > 0.4)) { n = q; nd = d; } }
  if (n && n.talk) return { label: n.pose === 'dead' || n.spr === 'dead' ? 'Look' : n.spr === 'kuro' || n.spr === 'dog' ? 'Pet' : 'Talk', x: n.px, y: n.py, h: n.spr === 'child' ? 1.15 : n.pose === 'dead' ? .4 : n.pose || n.spr === 'kuro' || n.spr === 'dog' ? 1 : 1.62, go() { face(p, n.px - p.x, n.py - p.y); faceTo(n); G.talkN = n; run(n.talk); } };
  return interactAt(p, a) || (a[0] !== b[0] || a[1] !== b[1] ? interactAt(p, b) : null);
}
function tryInteract() { const q = interactTarget(); if (q) q.go(); return !!q; }
function interactAt(p, [dx, dy]) {
  const qx = p.x + dx * 13, qy = p.y - 4 + dy * 12, tx = Math.floor(qx / 16), ty = Math.floor(qy / 16), R = (label, h, go) => ({ label, x: tx * 16 + 8, y: ty * 16 + 10, h, go });
  const dig = (G.map.digs || []).find(d => d[0] === tx && d[1] === ty && !G.flags['dig_' + G.mapId + '_' + tx + '_' + ty]);
  if (dig && (G.digFound === dig || Whisper.on.some(q => q.dig === dig))) return R('Dig', .3, () => run(() => digUp(dig)));
  const door = eventsAt(tx, ty, 'door')[0], ev = eventsAt(tx, ty, 'touch')[0] || door;
  if (ev) return R(ev.label || (ev === door ? 'Enter' : 'Examine'), ev === door ? 1.5 : 1, () => run(ev.run));
  const ch = tileAt(tx, ty), chest = G.map.chests[tx + ',' + ty];
  if (ch === 'C' && chest) return R('Open', .75, () => run(() => openChest(tx, ty, chest)));
  if (ch === 'j') return R('Pray', 1.05, () => run(shrine));
  if (ch === 'L') return G.map.lit && G.map.lit[tx + ',' + ty] ? null : R('Light', 1.2, () => lanternTouch(tx, ty));
  // nobody should have to stand on the one right tile: a thing within a step of the hand counts too
  { let b = null, bd = 25; for (const e of G.map.events) { if (e.type !== 'touch' || (e.cond && !e.cond())) continue; const cx = clamp(qx, e.x * 16 + 4, (e.x + (e.w || 1)) * 16 - 4), cy = clamp(qy, e.y * 16 + 4, (e.y + (e.h || 1)) * 16 - 4), ex = cx - p.x, ey = cy - p.y + 4, l = Math.hypot(ex, ey) || 1; if ((ex * dx + ey * dy) / l < .25) continue; const d = Math.hypot(cx - qx, cy - qy); if (d < bd) { bd = d; b = [e, cx, cy]; } } if (b) return { label: b[0].label || 'Examine', x: b[0].mx != null ? b[0].mx * 16 : b[1], y: b[0].my != null ? b[0].my * 16 : b[2] + 2, h: 1, go: () => run(b[0].run) }; }
  if (ch === 't' && papersHeld().length) return R('Fire', 1.3, () => run(burnPapers));
  if (G.map.touchTiles && G.map.touchTiles[ch]) return R('Examine', 1.1, () => run(G.map.touchTiles[ch]));
  if (GENERIC_LOOK[ch]) return R('Look', 1.1, () => run(() => say(GENERIC_LOOK[ch])));
  return null;
}
function pushInto(p, dt, qx, qy) {
  const [dx, dy] = DV[p.dir];
  const tx = Math.floor((p.x + dx * 9) / 16), ty = Math.floor((p.y - 3 + dy * 9) / 16);
  if (tileAt(tx, ty) === 'O') {
    // only a straight push moves a stone; small misalignments are corrected for you
    if (qx != null && Math.abs(qx * dx + qy * dy) < 0.99) { p.pushT = 0; return; }
    const off = dx ? (p.y - 3) - (ty * 16 + 8) : p.x - (tx * 16 + 8);
    if (Math.abs(off) > 8.5) { p.pushT = 0; return; }
    const nudge = Math.sign(off) * Math.min(Math.abs(off), 60 * dt);
    if (dx) p.y -= nudge; else p.x -= nudge;
    p.pushing = true; p.pushT += dt;
    if (p.pushT > 0.3 && Math.abs(off) < 3) { p.pushT = 0; tryPush(tx, ty, dx, dy); }
    return;
  }
  if (G.inFight) return;
  const door = eventsAt(tx, ty, 'door')[0];
  const ex = exitAt(tx, ty);
  if (door || (ex && ex.cond && !ex.cond())) {
    p.pushT += dt;
    if (p.pushT > 0.12) { p.pushT = -0.6; if (door) run(door.run); else run(ex.blocked); }
  }
}

/* ----- damage to the player: guard, parry, stamina ----- */
function hurtPlayer(src, mult, o = {}) {
  const p = G.pl;
  if (p.state === 'dead' || p.state === 'deathblow' || p.inv > 0) return false;
  if (p.smokeT > 0 && Math.random() < 0.6) { num(p.x, p.y - 28, 'miss', '#a0a0b0'); return false; }
  const sxp = o.fromX != null ? o.fromX : src.x, syp = o.fromY != null ? o.fromY : src.y;
  const [fx, fy] = fv(p), tdx = sxp - p.x, tdy = syp - p.y, td = Math.hypot(tdx, tdy) || 1;
  const frontal = (tdx * fx + tdy * fy) / td > 0.1;
  const atk = (src.atk || 20) * (src.enraged ? 1.15 : 1);
  let raw = Math.max(1 + atk * 0.15, atk * 2 * mult - pDef()) * R.f(0.9, 1.1) * diffK('dmg');
  if (p.state === 'guard' && frontal && !o.unblockable) {
    if (p.parryOK && p.guardT < 0.2) {
      Snd.sfx('parry', { x: p.x, y: p.y }); G.slowmo = 0.3; G.slowmoT = 0.25; Flash.go('#ffffff', 0.25);
      fxAdd('parry', { x: (p.x + sxp) / 2, y: (p.y + syp) / 2 - 10, life: 0.35 }); makeNoise(p.x, p.y, 150, 'player');
      p.riposteT = 0.9; P.ki = Math.min(maxKi(), P.ki + 2); p.guardT = 0.5;
      if (src && src.posture != null && !src.dead) { src.posture += src.postureMax * (src.boss ? 0.22 : 0.4); src.state = 'stagger'; src.t = 0; src.move = null; src.aim = null; checkPosture(src); }
      banner('Parry!', '#a0e0ff');
      return 'parried';
    }
    useSt(p, raw * 1.3 + 6);
    Snd.sfx('block', { x: p.x, y: p.y }); fxAdd('spark', { x: p.x + fx * 6, y: p.y - 10 + fy * 4, life: 0.25 });
    p.vx -= fx * 42; p.vy -= fy * 42; if (td > 1) face(p, tdx, tdy);
    if (p.st <= 0) { p.state = 'stagger'; p.t = 0; banner('Guard broken!', '#e0a060'); raw *= 0.5; }
    else { const chip = Math.max(1, Math.round(raw * 0.1)); P.hp -= chip; num(p.x, p.y - 28, chip, '#d0b0a0'); if (P.hp <= 0) { P.hp = 1; } return 'blocked'; }
  }
  const dmg = Math.max(1, Math.round(raw));
  P.hp -= dmg; num(p.x, p.y - 28, dmg, '#ff8070', dmg > maxHP() * 0.25);
  p.inv = 0.9; p.flash = 0.9; p.sneak = false;
  p.vx = -tdx / td * 105; p.vy = -tdy / td * 105;
  if (p.state !== 'roll' && p.state !== 'stagger') { p.state = 'hurt'; p.t = 0; p.charge = 0; p.charged = false; }
  bloodBurst(p.x, p.y, 4, -tdx, -tdy);
  Shake.go(0.2, 3); Flash.go('#a01010', 0.2); Snd.sfx('hurt'); G.hitstop = Math.max(G.hitstop, 0.05);
  if (src.poison && Math.random() < src.poison && p.poisonT <= 0) { p.poisonT = 6; banner('Poisoned!', '#a0e060'); Snd.sfx('poison'); }
  if (P.hp <= 0) { P.hp = 0; p.state = 'dead'; p.t = 0; Music.stop(); Snd.sfx('die'); banner('Ren has fallen', '#e06060'); }
  return true;
}

'use strict';
/* ===== Companions: Kuro (the family's Kai-ken dog) and Tsubaki (the masked kunoichi — secretly Yuki) ===== */
function mkCompanion(kind, x, y) {
  const c = { kind, x, y, vx: 0, vy: 0, r: kind === 'kuro' ? 4 : 5, mass: 0.6, dir: 'down', anim: 'idle', af: 0, state: 'follow', t: 0, cool: 0, flash: 0, inv: 0, down: false, starCD: 1, healCD: 6 };
  if (kind === 'kuro') Object.assign(c, { spr: 'kuro', name: 'Kuro', maxhp: Math.round(maxHP() * 0.55), mul: 0.55, speed: 96, lag: 7, reach: 14 });
  else Object.assign(c, { spr: F('yukiRevealed') ? 'yuki' : 'yuki_mask', name: F('yukiRevealed') ? 'Yuki' : 'Tsubaki', maxhp: Math.round(maxHP() * 0.8), mul: F('bladeGiven') ? 1 : 0.8, speed: 90, lag: 13, reach: 18 });
  c.hp = c.maxhp;
  return c;
}
function buildParty() {
  G.party = [];
  if (G.map.noFollower) return;
  const p = G.pl, bx = p.x - fv(p)[0] * 24, by = p.y - fv(p)[1] * 24;
  if (F('kuroJoined')) G.party.push(mkCompanion('kuro', bx + 10, by));
  if ((F('tsubakiJoined') || F('yukiJoined')) && !(G.map.stays && G.map.stays())) G.party.push(mkCompanion('yuki', bx - 10, by + 4));
  for (const c of G.party) if (!boxFreeCircle(c.x, c.y, c.r)) { c.x = p.x; c.y = p.y; }
}
function hurtCompanion(c, e, mult) {
  if (!c || c.down || c.inv > 0) return false;
  const def = Math.round(pDef() * (c.kind === 'kuro' ? 0.6 : 0.8));
  const dmg = Math.max(1, Math.round(Math.max(1 + e.atk * 0.15, e.atk * 2 * mult - def) * R.f(0.9, 1.1) * 0.8));
  c.hp -= dmg; c.inv = 0.8; c.flash = 0.8; num(c.x, c.y - 26, dmg, '#f0a0a0'); Snd.sfx(c.kind === 'kuro' ? 'whimper' : 'grunt', { x: c.x, y: c.y });
  const dx = c.x - e.x, dy = c.y - e.y, d = Math.hypot(dx, dy) || 1; c.vx = dx / d * 95; c.vy = dy / d * 95;
  if (c.hp <= 0) { c.hp = 0; c.down = true; c.t = 0; banner(c.name + ' is down!', '#f09aaa'); }
  return true;
}
async function digUp(dig) {
  const k = 'dig_' + G.mapId + '_' + dig[0] + '_' + dig[1];
  setF(k); G.digFound = null;
  Snd.sfx('push'); puff(dig[0] * 16 + 8, dig[1] * 16 + 12, 10, '#8a6a44'); await wait(0.4);
  await say((G.party || []).some(c => c.kind === 'kuro' && !c.down) ? 'Kuro paws at the earth beside you. Something is buried here...' : 'The earth is looser here than it should be. Something is buried in it.');
  if (dig[2] === 'gold') { await say('A clay jar full of old coins!'); addGold(dig[3] || 120); }
  else await itemGet(dig[2], dig[3] || 1);
}
function updateCompanions(dt) {
  const p = G.pl; if (!G.party) return;
  G.digFound = null;
  for (const c of G.party) {
    c.inv = Math.max(0, c.inv - dt); c.flash = Math.max(0, c.flash - dt); c.t += dt; c.cool -= dt; c.starCD -= dt; c.healCD -= dt;
    if (c.down) { c.anim = c.kind === 'kuro' ? 'dead' : (c.t < 0.4 ? 'kneel' : 'dead'); c.vx = approach(c.vx, 0, 6, dt); c.vy = approach(c.vy, 0, 6, dt); physicsStep(c, dt); if (c.t > 8) { c.down = false; c.hp = Math.round(c.maxhp * 0.5); banner(c.name + ' is back on ' + (c.kind === 'kuro' ? 'his feet.' : 'her feet.'), '#f09aaa'); } continue; }
    if (c.kind === 'yuki' && P.hp > 0 && P.hp < maxHP() * 0.35 && c.healCD <= 0) {
      c.healCD = 25; const h = Math.round(maxHP() * 0.3); P.hp = Math.min(maxHP(), P.hp + h); num(p.x, p.y - 28, '+' + h, '#8af08a'); Snd.sfx('heal'); fxAdd('heal', { x: p.x, y: p.y, life: 0.8 });
      banner(c.name + ': "Hold on!"', '#f09aaa');
    }
    let foe = null, fd = 1e9;
    for (const e of G.ents) if (!e.dead && inCombat(e) && e.state !== 'flee') { const d0 = Math.hypot(e.x - p.x, e.y - p.y); if (d0 < 160) { const d2 = Math.hypot(e.x - c.x, e.y - c.y); if (d2 < fd) { fd = d2; foe = e; } } }
    let dvx = 0, dvy = 0;
    if (foe) {
      c.state = 'fight';
      const danger = foe.state === 'wind' && fd < 36 && Math.random() < 0.9;
      if (danger) { const dx = c.x - foe.x, dy = c.y - foe.y, d = Math.hypot(dx, dy) || 1; dvx = dx / d * c.speed * 0.8; dvy = dy / d * c.speed * 0.8; }
      else if (fd > c.reach) { const v = steerVec(c, foe.x + (c.kind === 'kuro' ? 6 : -6), foe.y, false); dvx = v[0] * c.speed * 0.8; dvy = v[1] * c.speed * 0.8; }
      face(c, foe.x - c.x, foe.y - c.y);
      if (!danger && fd < c.reach + 8 && c.cool <= 0) {
        c.cool = c.kind === 'kuro' ? 1.1 : 0.85; c.atkT = 0.25;
        if (c.kind === 'kuro') { c.bn = (c.bn || 0) + 1; Snd.sfx(c.bn % 4 === 1 ? 'growl' : 'snap', { x: c.x, y: c.y }); c.vx += (foe.x - c.x) * 6; c.vy += (foe.y - c.y) * 6; if (!foe.boss && Math.random() < 0.4) { foe.st.stun = Math.max(foe.st.stun || 0, 0.5); num(foe.x, foe.y - 30, 'Pinned', '#e0d090'); } }
        else { Snd.sfx('swing', { x: c.x, y: c.y, skip: .04, v: .8 }); }
        damageEnemy(foe, 1, { atk: Math.round(pAtk() * c.mul) + 2, yuki: true, fromX: c.x, fromY: c.y, posture: 0.8 });
      } else if (c.kind === 'yuki' && fd > 40 && fd < 130 && c.starCD <= 0 && losClear(c, foe)) {
        c.starCD = 2.4; Snd.sfx('throw', { x: c.x, y: c.y }); const a = Math.atan2(foe.y - c.y, foe.x - c.x);
        G.proj.push({ x: c.x, y: c.y - 9, vx: Math.cos(a) * 250, vy: Math.sin(a) * 250, owner: 'player', kind: 'star', mult: 0.6, life: 0.9, t: 0, atk: Math.round(pAtk() * 0.8) + 2, yuki: true });
      }
    } else {
      c.state = 'follow';
      if (Math.hypot(p.x - c.x, p.y - c.y) > 220) { c.x = p.x; c.y = p.y; c._ox = null; G.trail = []; }
      // Kuro: sniff out buried things, warn of unaware enemies
      let goal = null;
      if (c.kind === 'kuro') {
        for (const dg of G.map.digs || []) if (!G.flags['dig_' + G.mapId + '_' + dg[0] + '_' + dg[1]] && Math.hypot(dg[0] * 16 + 8 - p.x, dg[1] * 16 + 8 - p.y) < 90) { goal = { x: dg[0] * 16 + 8, y: dg[1] * 16 + 14, dig: dg }; break; }
        for (const e of G.ents) if (!e.dead && !inCombat(e) && Math.hypot(e.x - p.x, e.y - p.y) < 120 && !e.marked) { e.marked = 3; if (Math.random() < 0.4) Snd.sfx('growl', { x: c.x, y: c.y }); }
      }
      const kd = c.kind === 'kuro' && !goal && typeof Lead !== 'undefined' ? Lead.kd : null; if (kd) { const d = Math.hypot(kd.x - c.x, kd.y - c.y); if (d > 5 && kd.t > 1.1) { const v = steerVec(c, kd.x, kd.y, false); dvx = v[0] * c.speed * .72; dvy = v[1] * c.speed * .72; face(c, v[0], v[1]); } else { face(c, kd.dx, kd.dy); if (!kd.said) { kd.said = 1; Snd.sfx('bark', { x: c.x, y: c.y }); } } }
      else if (goal) {
        const d = Math.hypot(goal.x - c.x, goal.y - c.y);
        if (d > 4) { const v = steerVec(c, goal.x, goal.y, false); dvx = v[0] * c.speed * 0.7; dvy = v[1] * c.speed * 0.7; face(c, v[0], v[1]); }
        else { G.digFound = goal.dig; c.dir = 'down'; if (!c.barked || c.barked !== goal.dig) { c.barked = goal.dig; Snd.sfx('bark', { x: c.x, y: c.y }); banner('Kuro is digging. Go and look.', '#d8c890'); } }
      } else {
        const tr = G.trail, tgt = tr.length > c.lag ? tr[tr.length - c.lag] : null;
        const pd = Math.hypot(p.x - c.x, p.y - c.y);
        if (pd < 20) { const ax = c.x - p.x + (c.kind === 'kuro' ? 6 : -6), ay = c.y - p.y + 0.1, al = Math.hypot(ax, ay) || 1; if (pd < 15) { dvx = ax / al * 26; dvy = ay / al * 26; } face(c, p.x - c.x, p.y - c.y); }
        else if (tgt && Math.hypot(tgt.x - p.x, tgt.y - p.y) > 14) { const dx = tgt.x - c.x, dy = tgt.y - c.y, d = Math.hypot(dx, dy); if (d > 3) { const sp = Math.min(c.speed, d * 7); dvx = dx / d * sp; dvy = dy / d * sp; face(c, dx, dy); } }
      }
    }
    c.vx = approach(c.vx, dvx, 10, dt); c.vy = approach(c.vy, dvy, 10, dt);
    const moved = foe || G.digFound ? physicsStep(c, dt) : (c.x += c.vx * dt, c.y += c.vy * dt, Math.hypot(c.vx, c.vy) * dt);
    c.af += moved / 6.5;
    if (c.atkT > 0) { c.atkT -= dt; c.anim = 'atk'; c.af = 1; } else c.anim = moved > 0.1 ? (Math.hypot(c.vx, c.vy) > 100 && c.kind !== 'kuro' ? 'run' : 'walk') : 'idle';
  }
  for (const e of G.ents) if (e.marked > 0) e.marked -= dt;
}

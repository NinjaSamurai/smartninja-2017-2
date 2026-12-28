// markers drawn on the 2D canvas over the 3D view: awareness, danger, posture, prompts, numbers
export function installOverlay(S) {
  const { sin, cos, min, max, PI, round } = Math;
  const cl = v => max(0, min(1, v)), underHud = (x, y) => y < 46 && (x < 200 || x > VW - 150);
  const pill = (x, y, w, h, v, c, bg) => { ctx.fillStyle = bg || 'rgba(8,7,9,.62)'; ctx.fillRect(x - w / 2 - .5, y - .5, w + 1, h + 1); ctx.fillStyle = c; ctx.fillRect(x - w / 2, y, w * cl(v), h); };
  // eye that opens and fills as an enemy grows suspicious
  const eye = (x, y, a, hot) => { ctx.save(); ctx.translate(x, y); const w = 6.2, h = 1.2 + 2.6 * a; ctx.beginPath(); ctx.moveTo(-w, 0); ctx.quadraticCurveTo(0, -h * 1.9, w, 0); ctx.quadraticCurveTo(0, h * 1.9, -w, 0); ctx.closePath(); ctx.fillStyle = 'rgba(8,7,9,.72)'; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = hot ? '#e2522e' : '#e0b860'; ctx.fillRect(-w, -h * 2, w * 2 * a, h * 4); ctx.fillStyle = '#140c0a'; ctx.beginPath(); ctx.arc(0, 0, min(h * .85, 2), 0, PI * 2); ctx.fill(); ctx.restore(); ctx.lineWidth = .8; ctx.strokeStyle = hot ? '#ffb090' : '#f2e2b8'; ctx.stroke(); ctx.restore(); };
  const mark = (x, y, col, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-1.7, -11); ctx.lineTo(1.7, -11); ctx.lineTo(.8, -3.2); ctx.lineTo(-.8, -3.2); ctx.closePath(); ctx.moveTo(1.4, -.6); ctx.arc(0, -.6, 1.4, 0, PI * 2); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(8,7,9,.75)'; ctx.lineJoin = 'round'; ctx.stroke(); ctx.fillStyle = col; ctx.fill(); ctx.restore(); };
  const danger = (x, y, t) => { const k = .5 + .5 * sin(t * 26); ctx.save(); ctx.translate(x, y); ctx.rotate(PI / 4); ctx.fillStyle = `rgba(${150 + 70 * k | 0},16,10,.92)`; ctx.fillRect(-6.4, -6.4, 12.8, 12.8); ctx.strokeStyle = '#ffd9c8'; ctx.lineWidth = .7; ctx.strokeRect(-5.4, -5.4, 10.8, 10.8); ctx.restore(); text('危', x, y - 5.6, { size: 10.5, bold: true, align: 'center', color: '#fff2ea', shadow: false }); };
  S.drawOverlay = function () {
    if (!this.ready || this.cur !== (G.map && G.map.id)) return; const sp = (x, y, h) => this.toScreen(x, y, h), t = this.time;
    // where searching guards believe you are: a brush circle on the ground
    const seen = []; for (const e of G.ents) if (!e.dead && e.state === 'search' && e.lastSeen && !seen.some(q => Math.hypot(q.x - e.lastSeen.x, q.y - e.lastSeen.y) < 24)) seen.push(e.lastSeen);
    for (const q of seen) { if (Math.hypot(q.x - G.pl.x, q.y - G.pl.y) < 20) continue; const [x, y] = sp(q.x, q.y, .05), r = 15 + sin(t * 2.6) * 1; ctx.save(); ctx.translate(x, y); ctx.scale(1, .74); ctx.rotate(t * .25); inkImg('enso', -r, -r, r * 2, r * 2, '#cfd8ea', .42); ctx.restore(); eye(x, y, .5, false); }
    for (const e of G.ents) {
      if (e.dead) continue; const m = this.st.act.get('e' + this.idOf(e)), hh = (m ? m.rig.h : 1.05) * (e.pose ? .8 : 1) + (e.z || 0) * .05; const [ex, top] = sp(e.x, e.y, hh + .30); if (ex < -30 || ex > VW + 30 || top < -30 || top > VH + 30 || underHud(ex, top)) continue;
      if (e.state === 'alert') mark(ex, top, '#ff4a2c', 1 + .35 * max(0, 1 - e.t * 5)); else if (e.state === 'suspicious' || (e.aware > .05 && !inCombat(e))) eye(ex, top - 5, cl(e.aware), e.aware > .6); else if (e.state === 'search') eye(ex, top - 5, .55 + .2 * sin(t * 4), false);
      else if (e.st.blind > 0 || e.st.stun > 0 || e.state === 'broken') for (let i = 0; i < 3; i++) { const a = t * 5 + i * 2.1; ctx.globalAlpha = .55 + .45 * sin(a); ctx.fillStyle = '#ffe9a8'; const X = ex + cos(a) * 6, Y = top - 1 + sin(a) * 1.8; ctx.beginPath(); ctx.moveTo(X, Y - 1.8); ctx.lineTo(X + .6, Y - .6); ctx.lineTo(X + 1.8, Y); ctx.lineTo(X + .6, Y + .6); ctx.lineTo(X, Y + 1.8); ctx.lineTo(X - .6, Y + .6); ctx.lineTo(X - 1.8, Y); ctx.lineTo(X - .6, Y - .6); ctx.fill(); ctx.globalAlpha = 1; }
      if (e.state === 'wind' && e.perilous) danger(ex, top - 12, e.t); if (e.marked > 0 && !inCombat(e)) { ctx.globalAlpha = min(1, e.marked); ctx.fillStyle = '#e8d8a0'; ctx.beginPath(); ctx.moveTo(ex - 3, top - 15); ctx.lineTo(ex + 3, top - 15); ctx.lineTo(ex, top - 10.5); ctx.fill(); ctx.globalAlpha = 1; }
      if (!e.boss) { const [bx, by] = sp(e.x, e.y, hh + .12); if (e.hp < e.maxhp) pill(bx, by, 22, 1.8, e.hp / e.maxhp, '#c8402c'); if (e.posture > 1) { const k = cl(e.posture / e.postureMax); ctx.fillStyle = e.state === 'broken' ? '#ff5a3c' : k > .75 ? '#ffb040' : '#d8a048'; ctx.fillRect(bx - 11 * k, by + 3, 22 * k, 1.1); } }
      if (G.dbTarget === e) { const k = .5 + .5 * sin(t * 8), [cx, cy] = sp(e.x, e.y, hh * .62); ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * .8); ctx.strokeStyle = `rgba(255,70,44,${.65 + k * .35})`; ctx.lineWidth = 1.3; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(0, 0, 9 + k * 1.6, i * PI / 2 + .25, i * PI / 2 + 1.2); ctx.stroke(); } ctx.restore(); ctx.fillStyle = '#ff4a2c'; ctx.beginPath(); ctx.arc(cx, cy, 1.8, 0, PI * 2); ctx.fill(); const pl = G.pl, py = pl.y < e.y - 2 && Math.abs(pl.x - e.x) < 34 ? sp(pl.x, pl.y, 2.05)[1] - 6 : 1e4; UI.prompt3d = { x: ex, y: min(top - 12, py), s: e.dbKind === 'assassinate' ? 'Assassinate' : 'Deathblow', c: '#ff9a84' }; }
    }
    for (const f of G.fx) if (f.type === 'num') {
      const k = f.t / f.life, e = 1 - (1 - k) * (1 - k), [x, y] = sp(f.x, f.y + 14, 1.35), pop = k < .12 ? 1.35 - k * 2.9 : 1, word = f.s.length > 4, sd = word ? 0 : f.side || 0, row = (f.lane || 0) >> (word ? 0 : 1);
      ctx.globalAlpha = cl(1.7 - k * 1.7); text(f.s, x + sd * (15 + 3 * f.s.length + 11 * e), y + 3 - 20 * e + 7 * k * k - row * 12 - (word ? 6 : 0), { size: (f.big ? 13 : 9.5) * pop, bold: true, align: 'center', color: f.col }); ctx.globalAlpha = 1;
    }
    if (this.itemHint) this.itemHint(sp);
  };
}

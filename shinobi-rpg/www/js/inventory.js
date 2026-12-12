'use strict';
/* ===== Pause screen: a graphical, Zelda-style inventory =====
   Tabs: Items (assign to T) · Gear · Treasures · Training · Journal · Map · System.
   Navigation: d-pad / stick moves the cursor, A acts, T assigns, Q/E (LB/RB, W) switch tabs, B / Menu close.
   Touch: tap a tab, tap a slot to select it, tap it again to use it. */

const INV_TABS = [
  ['items', '道具', 'Items'], ['gear', '装備', 'Gear'], ['treasure', '宝物', 'Treasures'], ['train', '修行', 'Training'],
  ['journal', '日誌', 'Journal'], ['map', '地図', 'Map'], ['system', '設定', 'System'],
];
const INV_GRID = [
  ['skill', 'breath'], ['skill', 'smoke'], ['skill', 'blind'], ['skill', 'iai'], ['skill', 'needle'], ['skill', 'mist'],
  ['skill', 'stitch'], ['skill', 'camellia'], ['tool', 'horoku'], ['tool', 'makibishi'], ['tool', 'smokeball'], ['shuriken', 'shuriken'],
  ['use', 'onigiri'], ['use', 'salve'], ['use', 'hyorogan'], ['use', 'tonic'], ['use', 'gedoku'], ['use', 'eyewash'],
];
const INV_KEYS = ['hairpin', 'letter', 'war_fan', 'permit', 'camellia', 'orders', 'iron_sand', 'lost_charm'];
const ROUTE = ['village', 'forest', 'grove', 'town', 'pass', 'cave', 'fortress', 'castle', 'spring'];
const SKILL_HUE = { breath: '#2f7a4a', smoke: '#5a5f72', blind: '#8a6a2a', iai: '#2c5a9a', needle: '#5e3a86', mist: '#2a7a86', stitch: '#7a2a34', camellia: '#a01e2c', shuriken: '#3a3f50' };
const UIC = { gold: '#d8c48a', gold2: '#f2dc96', dim: '#6e6758', sub: '#b8ae94', txt: '#ece4d0', red: '#a3222a', ki: '#8ac0f0', good: '#8ad08a', bad: '#e08a8a' };

/* ---------- drawing helpers ---------- */
function uiPanel(x, y, w, h, title, kanji) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 5 * SCALE; ctx.shadowOffsetY = 1.5 * SCALE;
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, 'rgba(30,33,66,.95)'); g.addColorStop(0.55, 'rgba(16,17,38,.95)'); g.addColorStop(1, 'rgba(9,9,22,.96)');
  rrect(x, y, w, h, 4); ctx.fillStyle = g; ctx.fill();
  ctx.restore();
  // subtle asanoha-like diagonal sheen
  ctx.save(); rrect(x, y, w, h, 4); ctx.clip();
  const s = ctx.createLinearGradient(x, y, x + w * 0.6, y + h); s.addColorStop(0, 'rgba(255,255,255,.06)'); s.addColorStop(0.4, 'rgba(255,255,255,0)');
  ctx.fillStyle = s; ctx.fillRect(x, y, w, h); ctx.restore();
  ctx.lineWidth = 1; ctx.strokeStyle = UIC.gold; rrect(x + 1.5, y + 1.5, w - 3, h - 3, 3); ctx.stroke();
  ctx.strokeStyle = 'rgba(216,196,138,.22)'; rrect(x + 3.5, y + 3.5, w - 7, h - 7, 2); ctx.stroke();
  if (title) {
    ctx.font = font(8, true); const tw = ctx.measureText(title.toUpperCase()).width;
    const px = x + 8, py = y - 6, pw = tw + (kanji ? 22 : 10);
    ctx.fillStyle = '#0c0d1c'; rrect(px, py, pw, 13, 2); ctx.fill(); ctx.strokeStyle = UIC.gold; ctx.stroke();
    if (kanji) { ctx.fillStyle = UIC.red; rrect(px + 2, py + 2, 11, 9, 1.5); ctx.fill(); text(kanji[0], px + 7.5, py + 2.2, { size: 7, bold: true, align: 'center', color: '#f6e8c8', shadow: false }); }
    text(title.toUpperCase(), px + (kanji ? 16 : 5), py + 2.5, { size: 8, bold: true, color: UIC.gold2 });
  }
}
function uiSlot(x, y, s, on, sel) {
  const g = ctx.createLinearGradient(0, y, 0, y + s); g.addColorStop(0, on ? '#06070f' : '#0a0b16'); g.addColorStop(1, on ? '#1a1c34' : '#121326');
  rrect(x, y, s, s, 3); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = sel ? 'rgba(242,220,150,.9)' : on ? 'rgba(216,196,138,.45)' : 'rgba(216,196,138,.14)'; ctx.lineWidth = 1; rrect(x + 0.5, y + 0.5, s - 1, s - 1, 3); ctx.stroke();
  if (on) { ctx.fillStyle = 'rgba(255,255,255,.05)'; ctx.fillRect(x + 2, y + 1.5, s - 4, 1); }
}
function uiIcon(id, cx, cy, sc, dim) {
  const ic = itemIcon(id); ctx.globalAlpha *= dim ? 0.22 : 1;
  ctx.drawImage(ic, Math.round(cx - 8 * sc), Math.round(cy - 8 * sc), 16 * sc, 16 * sc);
  ctx.globalAlpha /= dim ? 0.22 : 1;
}
function uiSeal(id, cx, cy, r, on, glyph) {
  const hue = SKILL_HUE[id] || '#3a3f60';
  const g = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.1, cx, cy, r);
  g.addColorStop(0, on ? shade(hue, 0.25) : '#1c1d2c'); g.addColorStop(1, on ? shade(hue, -0.55) : '#0c0d16');
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
  ctx.lineWidth = 1; ctx.strokeStyle = on ? '#e2c87a' : '#3a362c'; ctx.stroke();
  if (on) { ctx.beginPath(); ctx.arc(cx, cy, r - 2.5, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(255,240,200,.18)'; ctx.stroke(); }
  if (id === 'shuriken') {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(performance.now() / 1600); ctx.fillStyle = on ? '#d8dce4' : '#3a3a40';
    ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? r * 0.22 : r * 0.68; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#0c0d16'; ctx.beginPath(); ctx.arc(0, 0, r * 0.12, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    return;
  }
  const gl = glyph || (on || id !== 'camellia' ? (GLYPH[id] || '?') : '?');
  const fs = Math.round(r * 1.12);
  text(gl, cx, cy - fs * 0.6, { size: fs, bold: true, align: 'center', color: on ? '#fff2d6' : '#4a463c', shadow: on });
}
function uiBadge(ch, x, y, col) {
  ctx.fillStyle = col || UIC.red; rrect(x, y, 10, 10, 2); ctx.fill(); ctx.strokeStyle = 'rgba(255,230,180,.7)'; ctx.lineWidth = 0.75; ctx.stroke();
  text(ch, x + 5, y + 1.2, { size: 7, bold: true, align: 'center', color: '#fff4dc', shadow: false });
}
function uiBar(x, y, w, h, v, max, c1, c2) {
  ctx.fillStyle = 'rgba(0,0,0,.55)'; rrect(x - 0.5, y - 0.5, w + 1, h + 1, h / 2 + 0.5); ctx.fill();
  const fw = Math.max(0, w * clamp(v / Math.max(1, max), 0, 1)); if (fw < 0.5) return;
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, c2 || shade(c1, 0.35)); g.addColorStop(1, c1);
  ctx.fillStyle = g; rrect(x, y, fw, h, h / 2); ctx.fill();
}
const easeOut = t => 1 - Math.pow(1 - clamp(t, 0, 1), 3);

/* ---------- inventory data helpers ---------- */
function invEntry(i) {
  const [k, id] = INV_GRID[i];
  if (k === 'skill') {
    const sk = SKILLS[id], h = P.skills.includes(id);
    return { k, id, has: h, assign: h, name: h ? sk.name : id === 'camellia' ? '???' : 'Unlearned technique',
      info: h ? sk.ki + ' Ki' : id === 'camellia' ? '' : 'around Lv ' + sk.lv,
      desc: h ? sk.desc : id === 'camellia' ? 'A technique you have only ever heard described — never seen.' : 'Not yet learned. Experience will teach it — it usually comes around level ' + sk.lv + '.' };
  }
  if (k === 'shuriken') return { k, id, has: true, assign: false, name: SKILLS.shuriken.name, info: '1 Ki · S button', desc: 'Iron throwing spikes. Always ready on the S button (X / C on keyboard), never on T.' };
  const n = count(id), it = ITEMS[id];
  return { k, id, has: n > 0, assign: n > 0, n, name: it.name, info: n > 0 ? '×' + n : 'none', desc: n > 0 ? it.desc : it.desc + '  (None in your pack.)' };
}
function nameOfActive(id) { return id ? (SKILLS[id] && !ITEMS[id] ? SKILLS[id].name : TOOLS[id] ? TOOLS[id].name : ITEMS[id] && ITEMS[id].type === 'use' ? ITEMS[id].name : SKILLS[id] ? SKILLS[id].name : id) : '—'; }
function isActiveItem(id) { return !!(id && (TOOLS[id] || (ITEMS[id] && ITEMS[id].type === 'use'))); }
/* use a consumable in the field (menu or T button). returns [ok, message] */
function consumeItem(id, p) {
  const it = ITEMS[id];
  if (!it || count(id) < 1) return [false, 'None left'];
  if (it.cure === 'poison') { if (!(p && p.poisonT > 0)) return [false, 'You are not poisoned']; p.poisonT = 0; }
  else if (it.cure === 'blind') { if (!(p && p.blindT > 0)) return [false, 'Your eyes are clear']; p.blindT = 0; }
  else {
    if ((!it.heal || P.hp >= maxHP()) && (!it.ki || P.ki >= maxKi())) return [false, 'No need right now'];
    if (it.heal) P.hp = Math.min(maxHP(), P.hp + it.heal);
    if (it.ki) P.ki = Math.min(maxKi(), P.ki + it.ki);
  }
  takeItem(id); Snd.sfx('heal');
  return [true, it.name + (it.heal ? '  +HP' : '') + (it.ki ? '  +Ki' : '')];
}
function gearList(slot) {
  const ids = Object.keys(ITEMS).filter(id => ITEMS[id].type === slot && (count(id) > 0 || P.eq[slot] === id));
  if (slot === 'charm') ids.unshift(null);
  return ids;
}
function statsWith(slot, id) {
  const old = P.eq[slot]; P.eq[slot] = id;
  const r = { atk: pAtk(), def: pDef(), str: stat('str'), agi: stat('agi'), end: stat('end'), foc: stat('foc'), hp: maxHP(), ki: maxKi(), crit: pCrit() };
  P.eq[slot] = old; return r;
}
function equipItem(slot, id) {
  if (P.eq[slot] === id) return false;
  if (P.eq[slot]) give(P.eq[slot], 1, true);
  if (id) takeItem(id);
  P.eq[slot] = id;
  P.hp = Math.min(P.hp, maxHP()); P.ki = Math.min(P.ki, maxKi());
  return true;
}

const DIFF_TIPS = ['Story: enemies are weak and slow to notice you — for the tale alone.', 'Easy: gentler fights and more forgiving guards.', 'Normal: the intended balance.', 'Hard: tougher, sharper-eyed enemies who hit harder.'];
/* ---------- the pause screen ---------- */
class PauseScreen extends Widget {
  constructor(tab) {
    super();
    this.tab = typeof tab === 'string' ? Math.max(0, INV_TABS.findIndex(x => x[0] === tab)) : (tab | 0) % INV_TABS.length; this.t = 0; this.tt = 1; this.tdir = 1; this.closing = 0;
    const ai = INV_GRID.findIndex(([k, id]) => id === P.active && k !== 'shuriken');
    this.c = { items: ai >= 0 ? ai : 0, gear: [0, 0], treasure: 0, train: 0, journal: 0, system: 0, map: 0 };
    this.c.gear[1] = Math.max(0, gearList('weapon').indexOf(P.eq.weapon));
    this.cur = null; this.tgt = null; this.hits = []; this.popup = null; this.msg = null; this.pulse = null; this.jmax = 0; this.lastTap = [0, 0];
    if (G.mapId) G.flags['seen_' + G.mapId] = 1;
    Snd.sfx('menuOpen');
  }
  say(s, col) { this.msg = { s, col: col || UIC.gold2, t: 2.2 }; }
  close() { if (!this.closing) { Snd.sfx('menuClose'); this.closing = 0.0001; } }
  setTab(i) {
    i = (i + INV_TABS.length) % INV_TABS.length; if (i === this.tab) return;
    this.tdir = i > this.tab ? 1 : -1; this.tab = i; this.tt = 0; this.cur = null; this.popup = null; Snd.sfx('tab');
  }
  gridNav(i, cols, n) {
    const rows = Math.ceil(n / cols), r = Math.floor(i / cols), c = i % cols;
    let j = i;
    if (Input.take('left')) j = r * cols + (c + cols - 1) % cols;
    else if (Input.take('right')) j = r * cols + (c + 1) % cols;
    else if (Input.take('up')) j = ((r + rows - 1) % rows) * cols + c;
    else if (Input.take('down')) j = ((r + 1) % rows) * cols + c;
    if (j >= n) j = n - 1;
    if (j !== i) Snd.sfx('cursor');
    return j;
  }
  update(dt) {
    this.t += dt; this.tt = Math.min(1, this.tt + dt * 7);
    if (this.msg && (this.msg.t -= dt) <= 0) this.msg = null;
    if (this.pulse) { this.pulse.t += dt; if (this.pulse.t > 0.5) this.pulse = null; }
    if (this.tgt) {
      if (!this.cur) this.cur = Object.assign({}, this.tgt);
      const k = Math.min(1, dt * 22);
      for (const p of ['x', 'y', 'w', 'h']) this.cur[p] += (this.tgt[p] - this.cur[p]) * k;
    }
    if (this.closing) { this.closing += dt; if (this.closing > 0.16) this.finish(); return; }
    if (this.popup) { this.updPopup(); return; }
    if (Input.take('menu')) { this.close(); return; }
    if (Input.take('tabL')) { this.setTab(this.tab - 1); return; }
    if (Input.take('tabR') || Input.take('wheel')) { this.setTab(this.tab + 1); return; }
    this['u_' + INV_TABS[this.tab][0]](dt);
  }
  updPopup() {
    const p = this.popup, n = p.opts.length;
    if (Input.take('up')) { p.i = (p.i + n - 1) % n; Snd.sfx('cursor'); }
    if (Input.take('down')) { p.i = (p.i + 1) % n; Snd.sfx('cursor'); }
    if (Input.take('ok')) this.popPick(p.i);
    else if (Input.take('cancel') || Input.take('menu')) { this.popup = null; Snd.sfx('cancel'); }
  }
  popPick(i) { const o = this.popup.opts[i]; this.popup = null; if (o[1]) o[1](); else Snd.sfx('cancel'); }

  /* ----- items ----- */
  u_items() {
    this.c.items = this.gridNav(this.c.items, 6, INV_GRID.length);
    if (Input.take('ok')) this.actItem(this.c.items);
    else if (Input.take('tech')) this.assignAt(this.c.items);
    else if (Input.take('cancel')) this.close();
  }
  actItem(i) {
    const e = invEntry(i);
    if (!e.has) { Snd.sfx('buzz'); this.say(e.k === 'skill' ? 'You have not learned this yet.' : 'You have none.'); return; }
    if (e.k === 'shuriken') { Snd.sfx('buzz'); this.say('Shuriken always fly from the S button.'); return; }
    if (e.k === 'use') {
      Snd.sfx('ok');
      this.popup = { i: 0, at: i, opts: [['Use now', () => this.useNow(e.id)], ['Set to T', () => this.assign(e.id)], ['Cancel', null]] };
      return;
    }
    if (e.id === 'breath') {
      Snd.sfx('ok');
      this.popup = { i: 0, at: i, opts: [['Set to T', () => this.assign(e.id)], ['Meditate now (' + SKILLS.breath.ki + ' Ki)', () => this.breathNow()], ['Cancel', null]] };
      return;
    }
    this.assign(e.id);
  }
  assignAt(i) { const e = invEntry(i); if (e.assign) this.assign(e.id); else { Snd.sfx('buzz'); this.say(e.k === 'shuriken' ? 'Shuriken always fly from the S button.' : 'Nothing to set.'); } }
  assign(id) { P.active = id; Snd.sfx('equip'); this.pulse = { id, t: 0 }; this.say(nameOfActive(id) + '  →  T'); }
  useNow(id) { const [ok, m] = consumeItem(id, G.pl); if (ok) this.say(m, '#a0e8a0'); else { Snd.sfx('buzz'); this.say(m); } }
  breathNow() {
    if (P.ki < SKILLS.breath.ki) { Snd.sfx('buzz'); this.say('Not enough Ki.'); return; }
    if (P.hp >= maxHP()) { Snd.sfx('buzz'); this.say('No need right now.'); return; }
    P.ki -= SKILLS.breath.ki; P.hp = Math.min(maxHP(), P.hp + Math.round(maxHP() * 0.35)); Snd.sfx('heal'); this.say('Breath steadies. +HP', '#a0e8a0');
  }
  d_items() {
    const gx0 = 10, gy0 = 34, S = 34, GAP = 4, pw = 6 * S + 5 * GAP + 18, ph = 3 * S + 2 * GAP + 24;
    uiPanel(gx0, gy0, pw, ph, 'Items', '道具');
    for (let i = 0; i < INV_GRID.length; i++) {
      const e = invEntry(i), c = i % 6, r = Math.floor(i / 6), x = gx0 + 9 + c * (S + GAP), y = gy0 + 14 + r * (S + GAP);
      const sel = i === this.c.items;
      uiSlot(x, y, S, e.has, sel);
      if (e.k === 'skill' || e.k === 'shuriken') uiSeal(e.id, x + S / 2, y + S / 2, 12, e.has);
      else uiIcon(e.id, x + S / 2, y + S / 2 - 1, 2, !e.has);
      if (e.n > 1) text(String(e.n), x + S - 3, y + S - 10, { size: 7, bold: true, align: 'right', color: '#f6e6b0' });
      if (e.k !== 'shuriken' && e.id === P.active && e.has) {
        const pk = this.pulse && this.pulse.id === e.id ? 1 + Math.sin(this.pulse.t * 20) * 0.5 * (1 - this.pulse.t * 2) : 1;
        ctx.save(); ctx.translate(x + 6, y + 6); ctx.scale(pk, pk); uiBadge('T', -5, -5); ctx.restore();
      }
      if (e.k === 'shuriken') uiBadge('S', x + 1, y + 1, '#2c4a7a');
      this.hit(x, y, S, S, second => { if (this.c.items === i && second) this.actItem(i); else { this.c.items = i; Snd.sfx('cursor'); } });
      if (sel) this.target(x, y, S, S);
    }
    // selection detail
    const rx = gx0 + pw + 6, rw = VW - rx - 10, e = invEntry(this.c.items);
    uiPanel(rx, gy0, rw, ph, null);
    const bx = rx + 8, by = gy0 + 9;
    uiSlot(bx, by, 40, e.has, false);
    if (e.k === 'skill' || e.k === 'shuriken') uiSeal(e.id, bx + 20, by + 20, 15, e.has); else uiIcon(e.id, bx + 20, by + 19, 2, !e.has);
    const nl = wrap(e.name, rw - 64, 11, true);
    nl.slice(0, 2).forEach((l, j) => text(l, bx + 47, by + 2 + j * 12, { size: 11, bold: true, color: e.has ? UIC.txt : UIC.dim }));
    text(e.info, bx + 47, by + 2 + Math.min(2, nl.length) * 12 + 1, { size: 9, color: e.k === 'skill' || e.k === 'shuriken' ? UIC.ki : UIC.gold2 });
    ctx.fillStyle = 'rgba(216,196,138,.25)'; ctx.fillRect(rx + 8, by + 46, rw - 16, 1);
    wrap(e.desc, rw - 18, 9).slice(0, 6).forEach((l, j) => text(l, rx + 9, by + 51 + j * 11.5, { size: 9, color: UIC.sub }));
    const hint = !e.has ? '' : e.k === 'shuriken' ? '' : e.k === 'use' ? 'A  use / set to T' : e.id === 'breath' ? 'A  set / meditate' : 'A / T  set to T';
    if (hint) text(hint, rx + rw - 8, gy0 + ph - 13, { size: 8, align: 'right', color: UIC.dim });
    // lower row: equipment + status (like the gear / life area of the classic pause screen)
    const ly = gy0 + ph + 12, lh = VH - ly - 8;
    uiPanel(gx0, ly, pw, lh, 'Equipped', '装');
    ['weapon', 'armor', 'charm'].forEach((s, j) => {
      const x = gx0 + 10 + j * 76, y = ly + 12, id = P.eq[s];
      uiSlot(x, y, 30, !!id, false); if (id) uiIcon(id, x + 15, y + 15, 1.5);
      text(s[0].toUpperCase() + s.slice(1), x + 34, y + 1, { size: 7, color: UIC.dim });
      wrap(id ? ITEMS[id].name : '—', 40, 8).slice(0, 2).forEach((l, q) => text(l, x + 34, y + 10 + q * 9, { size: 8, color: UIC.txt }));
      this.hit(x, y, 30, 30, () => { this.setTab(1); this.c.gear = [j, Math.max(0, gearList(s).indexOf(P.eq[s]))]; });
    });
    text('ATK ' + pAtk() + '    DEF ' + pDef() + '    CRIT ' + pCrit() + '%', gx0 + 12, ly + lh - 15, { size: 8, color: UIC.sub });
    this.statusBox(rx, ly, rw, lh);
  }
  statusBox(x, y, w, h) {
    uiPanel(x, y, w, h, 'Ren', '忍');
    const bw = w - 60;
    text('Lv ' + P.lv, x + 10, y + 11, { size: 10, bold: true, color: UIC.gold2 });
    if (P.pts) text('◆' + P.pts, x + w - 10, y + 11, { size: 9, bold: true, align: 'right', color: '#f0d070' });
    text('HP', x + 10, y + 26, { size: 8, color: UIC.sub }); uiBar(x + 28, y + 28, bw, 4, P.hp, maxHP(), '#c8402e'); text(P.hp + '', x + w - 10, y + 25, { size: 8, align: 'right' });
    text('Ki', x + 10, y + 37, { size: 8, color: UIC.sub }); uiBar(x + 28, y + 39, bw, 4, P.ki, maxKi(), '#3a7ad0'); text(P.ki + '', x + w - 10, y + 36, { size: 8, align: 'right' });
    text('XP', x + 10, y + 48, { size: 8, color: UIC.sub }); uiBar(x + 28, y + 50, bw, 3, P.xp, xpNext(P.lv), '#c8a040'); text(Math.floor(100 * P.xp / xpNext(P.lv)) + '%', x + w - 10, y + 47, { size: 8, align: 'right', color: UIC.sub });
    text(G.gold + ' mon', x + 10, y + h - 14, { size: 8, color: '#f0d070' });
    text(fmtTime(G.playtime), x + w - 10, y + h - 14, { size: 8, align: 'right', color: UIC.dim });
  }

  /* ----- gear ----- */
  u_gear() {
    const slots = ['weapon', 'armor', 'charm']; let [r, c] = this.c.gear;
    const dv = Input.take('up') ? 2 : Input.take('down') ? 1 : 0;
    if (dv) { r = (r + dv) % 3; c = Math.max(0, gearList(slots[r]).indexOf(P.eq[slots[r]])); Snd.sfx('cursor'); }
    const list = gearList(slots[r]), n = list.length;
    if (Input.take('left')) { c = (c + n - 1) % n; Snd.sfx('cursor'); }
    if (Input.take('right')) { c = (c + 1) % n; Snd.sfx('cursor'); }
    c = clamp(c, 0, n - 1); this.c.gear = [r, c];
    if (Input.take('ok')) this.equipAt(r, c);
    else if (Input.take('cancel')) this.close();
  }
  equipAt(r, c) {
    const s = ['weapon', 'armor', 'charm'][r], id = gearList(s)[c];
    if (id === undefined) return;
    if (equipItem(s, id)) { Snd.sfx('equip'); this.pulse = { id: s, t: 0 }; this.say(id ? 'Equipped ' + ITEMS[id].name : 'Charm removed'); }
    else Snd.sfx('buzz');
    this.c.gear[1] = Math.max(0, gearList(s).indexOf(P.eq[s]));
  }
  d_gear() {
    const x0 = 10, y0 = 34, rw = Math.min(170, Math.max(140, VW * 0.3)), lw = VW - 20 - rw - 6, h = VH - y0 - 8;
    uiPanel(x0, y0, lw, h, 'Equipment', '装備');
    const S = 28, GAP = 4, slots = ['weapon', 'armor', 'charm'], names = ['Weapon', 'Armor', 'Charm'], kan = ['刀', '鎧', '守'];
    const [cr, cc] = this.c.gear;
    slots.forEach((s, r) => {
      const y = y0 + 14 + r * 70, list = gearList(s);
      uiSeal('gear', x0 + 20, y + 14, 10, true, kan[r]);
      text(names[r], x0 + 34, y + 2, { size: 9, bold: true, color: UIC.gold2 });
      text(P.eq[s] ? ITEMS[P.eq[s]].name : 'None', x0 + 34, y + 14, { size: 8, color: UIC.sub });
      const cx0 = x0 + 12, cy = y + 30, vis = Math.max(3, Math.floor((lw - 24 + GAP) / (S + GAP)));
      const sel = r === cr ? cc : Math.max(0, list.indexOf(P.eq[s]));
      const first = clamp(sel - vis + 1, 0, Math.max(0, list.length - vis));
      for (let j = first; j < Math.min(list.length, first + vis); j++) {
        const id = list[j], x = cx0 + (j - first) * (S + GAP), eq = P.eq[s] === id;
        uiSlot(x, cy, S, true, r === cr && j === cc);
        if (id) uiIcon(id, x + S / 2, cy + S / 2, 1.5); else text('—', x + S / 2, cy + 8, { size: 10, align: 'center', color: UIC.dim });
        if (eq) { const pk = this.pulse && this.pulse.id === s ? 1 + Math.sin(this.pulse.t * 20) * 0.5 * (1 - this.pulse.t * 2) : 1; ctx.save(); ctx.translate(x + 5, cy + 5); ctx.scale(pk, pk); uiBadge('E', -4, -4, '#8a6a1a'); ctx.restore(); }
        this.hit(x, cy, S, S, second => { if (this.c.gear[0] === r && this.c.gear[1] === j && second) this.equipAt(r, j); else { this.c.gear = [r, j]; Snd.sfx('cursor'); } });
        if (r === cr && j === cc) this.target(x, cy, S, S);
      }
      if (first > 0) text('◀', cx0 - 9, cy + 9, { size: 8, color: UIC.gold });
      if (first + vis < list.length) text('▶', cx0 + vis * (S + GAP) - 2, cy + 9, { size: 8, color: UIC.gold });
    });
    // preview
    const s = slots[cr], id = gearList(s)[cc], rx = x0 + lw + 6;
    uiPanel(rx, y0, rw, h, 'Compare', '比');
    const now = statsWith(s, P.eq[s]), nw = statsWith(s, id);
    if (id) uiIcon(id, rx + 24, y0 + 26, 2); else text('—', rx + 24, y0 + 18, { size: 14, align: 'center', color: UIC.dim });
    wrap(id ? ITEMS[id].name : 'No charm', rw - 52, 10, true).slice(0, 2).forEach((l, j) => text(l, rx + 46, y0 + 14 + j * 12, { size: 10, bold: true }));
    const rows = [['ATK', 'atk'], ['DEF', 'def'], ['STR', 'str'], ['AGI', 'agi'], ['END', 'end'], ['FOC', 'foc'], ['CRIT', 'crit']];
    rows.forEach(([lab, k], j) => {
      const y = y0 + 48 + j * 12, a = now[k], b = nw[k];
      text(lab, rx + 12, y, { size: 8, color: UIC.sub }); text(String(a) + (k === 'crit' ? '%' : ''), rx + 58, y, { size: 8, align: 'right' });
      if (b !== a) { text('▸', rx + 64, y, { size: 8, color: UIC.dim }); text(String(b) + (k === 'crit' ? '%' : ''), rx + 92, y, { size: 8, bold: true, align: 'right', color: b > a ? UIC.good : UIC.bad }); text(b > a ? '▲' : '▼', rx + 96, y, { size: 7, color: b > a ? UIC.good : UIC.bad }); }
    });
    const dy = y0 + 48 + rows.length * 12 + 4;
    ctx.fillStyle = 'rgba(216,196,138,.25)'; ctx.fillRect(rx + 8, dy, rw - 16, 1);
    wrap(id ? ITEMS[id].desc : 'Go without a charm.', rw - 18, 8).slice(0, Math.floor((y0 + h - dy - 22) / 10)).forEach((l, j) => text(l, rx + 9, dy + 5 + j * 10, { size: 8, color: UIC.sub }));
    text(P.eq[s] === id ? 'Equipped' : 'A  equip', rx + rw - 9, y0 + h - 14, { size: 8, align: 'right', color: P.eq[s] === id ? UIC.gold : UIC.dim });
  }

  /* ----- treasures ----- */
  u_treasure() {
    this.c.treasure = this.gridNav(this.c.treasure, 4, INV_KEYS.length);
    if (Input.take('ok')) this.readAt(this.c.treasure);
    else if (Input.take('cancel')) this.close();
  }
  readAt(i) {
    const id = INV_KEYS[i], it = ITEMS[id];
    if (!has(id)) { Snd.sfx('buzz'); return; }
    if (it.read) { Snd.sfx('ok'); readDoc(it.read); } else { Snd.sfx('cursor'); this.say(it.name); }
  }
  d_treasure() {
    const x0 = 10, y0 = 34, S = 42, GAP = 6, pw = 4 * S + 3 * GAP + 20, ph = 2 * S + GAP + 26;
    uiPanel(x0, y0, pw, ph, 'Treasures', '宝物');
    INV_KEYS.forEach((id, i) => {
      const c = i % 4, r = Math.floor(i / 4), x = x0 + 10 + c * (S + GAP), y = y0 + 15 + r * (S + GAP), h = has(id);
      uiSlot(x, y, S, h, i === this.c.treasure);
      if (h) { uiIcon(id, x + S / 2, y + S / 2, 2); if (ITEMS[id].read) uiBadge('読', x + S - 11, y + 1, '#2c5a4a'); if (id === 'iron_sand') text(count(id) + '/3', x + S - 3, y + S - 10, { size: 7, bold: true, align: 'right', color: '#f6e6b0' }); }
      else { ctx.fillStyle = 'rgba(216,196,138,.08)'; ctx.beginPath(); ctx.arc(x + S / 2, y + S / 2, 6, 0, Math.PI * 2); ctx.fill(); }
      this.hit(x, y, S, S, second => { if (this.c.treasure === i && second) this.readAt(i); else { this.c.treasure = i; Snd.sfx('cursor'); } });
      if (i === this.c.treasure) this.target(x, y, S, S);
    });
    const rx = x0 + pw + 6, rw = VW - rx - 10, id = INV_KEYS[this.c.treasure], h = has(id), it = ITEMS[id];
    uiPanel(rx, y0, rw, ph, null);
    text(h ? it.name : '???', rx + 10, y0 + 10, { size: 11, bold: true, color: h ? UIC.txt : UIC.dim });
    wrap(h ? it.desc : 'Something important is still out there.', rw - 20, 9).slice(0, 6).forEach((l, j) => text(l, rx + 10, y0 + 28 + j * 11.5, { size: 9, color: UIC.sub }));
    if (h && it.read) text('A  read', rx + rw - 9, y0 + ph - 14, { size: 8, align: 'right', color: UIC.gold });
    // keepsakes: seals of progress
    const ly = y0 + ph + 12, lh = VH - ly - 8;
    uiPanel(x0, ly, VW - 20, lh, 'Side quests', '縁');
    const qs = Object.keys(QUESTS); let done = 0;
    qs.forEach((q, j) => {
      const st = qst(q), x = x0 + 14 + j * ((VW - 48) / qs.length), y = ly + 14;
      if (st === 3) done++;
      ctx.beginPath(); ctx.arc(x + 8, y + 8, 8, 0, Math.PI * 2);
      ctx.fillStyle = st === 3 ? '#a3222a' : st ? 'rgba(216,196,138,.18)' : 'rgba(255,255,255,.04)'; ctx.fill();
      ctx.strokeStyle = st ? UIC.gold : 'rgba(216,196,138,.2)'; ctx.lineWidth = 1; ctx.stroke();
      text(st === 3 ? '済' : st ? '◆' : '', x + 8, y + 2.5, { size: st === 3 ? 9 : 8, bold: true, align: 'center', color: st === 3 ? '#fff0d0' : '#f0d070', shadow: false });
      wrap(st ? QUESTS[q].name : '· · ·', (VW - 48) / qs.length - 22, 8).slice(0, 2).forEach((l, k) => text(l, x + 20, y + k * 9, { size: 8, color: st === 3 ? UIC.sub : st ? UIC.txt : UIC.dim }));
    });
    text(done + ' / ' + qs.length + ' completed', VW - 20, ly + lh - 14, { size: 8, align: 'right', color: UIC.dim });
  }

  /* ----- training ----- */
  u_train() {
    const n = 4;
    if (Input.take('up')) { this.c.train = (this.c.train + n - 1) % n; Snd.sfx('cursor'); }
    if (Input.take('down')) { this.c.train = (this.c.train + 1) % n; Snd.sfx('cursor'); }
    if (Input.take('ok')) this.trainAt(this.c.train);
    else if (Input.take('cancel')) this.close();
  }
  trainAt(i) {
    const k = ['str', 'agi', 'end', 'foc'][i];
    if (P.pts <= 0) { Snd.sfx('buzz'); this.say('No training points. Each level grants two.'); return; }
    P[k]++; P.pts--;
    if (k === 'end') P.hp = Math.min(maxHP(), P.hp + 5);
    if (k === 'foc') P.ki = Math.min(maxKi(), P.ki + 2);
    Snd.sfx('train'); this.pulse = { id: k, t: 0 };
  }
  d_train() {
    const x0 = 10, y0 = 34, h = VH - y0 - 8, lw = 132;
    uiPanel(x0, y0, lw, h, 'Kagenuma Ren', '影');
    // portrait on a soft spotlight
    const px = x0 + lw / 2, py = y0 + 58;
    const g = ctx.createRadialGradient(px, py + 10, 4, px, py + 10, 52); g.addColorStop(0, 'rgba(120,130,200,.28)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(x0 + 4, y0 + 8, lw - 8, 100);
    const f = Math.floor(this.t * 2) % 2, fr = sprFrame('ren', 'idle', 'down', f);
    const sc = 84 / Math.max(fr.width, fr.height);
    ctx.drawImage(fr, Math.round(px - fr.width * sc / 2), Math.round(py - fr.height * sc / 2 - 4), fr.width * sc, fr.height * sc);
    text('Shinobi of Iga', px, y0 + 106, { size: 8, align: 'center', color: UIC.sub });
    text('Level ' + P.lv, px, y0 + 118, { size: 12, bold: true, align: 'center', color: UIC.gold2 });
    uiBar(x0 + 14, y0 + 136, lw - 28, 4, P.xp, xpNext(P.lv), '#c8a040');
    text(P.xp + ' / ' + xpNext(P.lv) + ' XP', px, y0 + 143, { size: 8, align: 'center', color: UIC.sub });
    const rows2 = [['HP', P.hp + '/' + maxHP()], ['Ki', P.ki + '/' + maxKi()], ['ATK', pAtk()], ['DEF', pDef()], ['CRIT', pCrit() + '%']];
    rows2.forEach(([a, b], j) => { text(a, x0 + 14, y0 + 160 + j * 11, { size: 8, color: UIC.sub }); text(String(b), x0 + lw - 14, y0 + 160 + j * 11, { size: 8, align: 'right' }); });
    // stat training
    const rx = x0 + lw + 6, rw = VW - rx - 10;
    uiPanel(rx, y0, rw, h, 'Training', '修行');
    text(P.pts ? 'Training points  ◆ ' + P.pts : 'No training points — they come with each new level.', rx + 12, y0 + 12, { size: 9, bold: !!P.pts, color: P.pts ? '#f0d070' : UIC.dim });
    const keys = ['str', 'agi', 'end', 'foc'], kan = ['力', '速', '耐', '気'];
    keys.forEach((k, j) => {
      const y = y0 + 32 + j * 46, sel = j === this.c.train, bonus = stat(k) - P[k];
      const pk = this.pulse && this.pulse.id === k ? 1 - this.pulse.t * 2 : 0;
      if (pk > 0) { ctx.fillStyle = 'rgba(240,208,112,' + 0.25 * pk + ')'; rrect(rx + 8, y - 4, rw - 16, 40, 3); ctx.fill(); }
      uiSeal('stat', rx + 24, y + 12, 11, true, kan[j]);
      text(STAT_INFO[k][1], rx + 42, y, { size: 10, bold: true, color: sel ? UIC.gold2 : UIC.txt });
      text(String(stat(k)), rx + rw - 14, y - 1, { size: 12, bold: true, align: 'right', color: UIC.gold2 });
      if (bonus) text((bonus > 0 ? '+' : '') + bonus + ' gear', rx + rw - 38, y + 1, { size: 7, align: 'right', color: bonus > 0 ? UIC.good : UIC.bad });
      uiBar(rx + 42, y + 14, rw - 60, 3, P[k], 40, '#b08a3a');
      text(STAT_INFO[k][2], rx + 42, y + 21, { size: 8, color: UIC.sub });
      this.hit(rx + 8, y - 4, rw - 16, 40, second => { if (this.c.train === j && second) this.trainAt(j); else { this.c.train = j; Snd.sfx('cursor'); } });
      if (sel) this.target(rx + 8, y - 4, rw - 16, 40);
    });
    if (P.pts) text('A  train', rx + rw - 9, y0 + h - 14, { size: 8, align: 'right', color: UIC.gold });
  }

  /* ----- journal ----- */
  u_journal(dt) {
    if (Input.held.up) this.c.journal -= dt * 160; if (Input.held.down) this.c.journal += dt * 160;
    const [, ay] = Input.axis(); if (Input.analog) this.c.journal += ay * dt * 200;
    Input.take('up'); Input.take('down');
    this.c.journal = clamp(this.c.journal, 0, this.jmax);
    if (Input.take('cancel') || Input.take('ok')) this.close();
  }
  d_journal() {
    const x0 = 10, y0 = 34, w = VW - 20, h = VH - y0 - 8;
    uiPanel(x0, y0, w, h, (CHAPTERS[G.flags.ch || 1] || 'Journal'), '記');
    ctx.save(); ctx.beginPath(); ctx.rect(x0 + 4, y0 + 8, w - 8, h - 14); ctx.clip();
    let y = y0 + 14 - this.c.journal; const tx = x0 + 16, tw = w - 40;
    text('Now', tx, y, { size: 8, bold: true, color: '#e06a6a' }); y += 11;
    for (const l of wrap(objective(), tw, 11)) { text(l, tx, y, { size: 11, color: UIC.txt }); y += 15; }
    y += 6;
    const qs = Object.keys(QUESTS).filter(q => qst(q));
    if (qs.length) {
      text('Side quests', tx, y, { size: 8, bold: true, color: '#e06a6a' }); y += 12;
      for (const q of qs) {
        const st = qst(q), Q = QUESTS[q];
        text((st === 3 ? '済 ' : '◆ ') + Q.name, tx, y, { size: 10, bold: true, color: st === 3 ? '#8a9a7a' : '#f0d070' });
        text(Q.giver, x0 + w - 18, y + 1, { size: 8, align: 'right', color: UIC.dim }); y += 13;
        if (st < 3) { const step = Q.steps[st - 1].replace('{wolves}', Math.min(6, G.flags.wolves || 0)).replace('{sand}', count('iron_sand')); for (const l of wrap(step, tw - 12, 9)) { text(l, tx + 12, y, { size: 9, color: UIC.sub }); y += 11.5; } }
        y += 4;
      }
      y += 4;
    }
    const notes = journalNotes();
    text('What I know', tx, y, { size: 8, bold: true, color: '#e06a6a' }); y += 12;
    for (const n of notes) {
      const tip = n.startsWith('Tip');
      for (const l of wrap((tip ? '' : '— ') + n, tw, 9)) { text(l, tx, y, { size: 9, color: tip ? UIC.dim : UIC.sub }); y += 11.5; }
      y += 3;
    }
    ctx.restore();
    const total = y + this.c.journal - (y0 + 14);
    this.jmax = Math.max(0, total - (h - 24));
    if (this.jmax > 0) { // scrollbar
      const sh = (h - 24) * (h - 24) / total, sy = y0 + 12 + (h - 24 - sh) * (this.c.journal / this.jmax);
      ctx.fillStyle = 'rgba(216,196,138,.15)'; ctx.fillRect(x0 + w - 8, y0 + 12, 2, h - 24);
      ctx.fillStyle = UIC.gold; ctx.fillRect(x0 + w - 8, sy, 2, sh);
    }
    this.hit(x0, y0, w, h / 2, () => { this.c.journal = clamp(this.c.journal - 60, 0, this.jmax); });
    this.hit(x0, y0 + h / 2, w, h / 2, () => { this.c.journal = clamp(this.c.journal + 60, 0, this.jmax); });
  }

  /* ----- map ----- */
  u_map() { if (Input.take('cancel') || Input.take('ok')) this.close(); for (const d of ['up', 'down', 'left', 'right']) Input.take(d); }
  d_map() {
    const m = G.map, x0 = 10, y0 = 34, rw = Math.min(150, Math.max(118, VW * 0.27)), lw = VW - 20 - rw - 6, h = VH - y0 - 8;
    uiPanel(x0, y0, lw, h, m.name, '図');
    const aw = lw - 20, ah = h - 24, MW = m.w * 16, MH = m.h * 16, s = Math.min(aw / MW, ah / MH);
    const mx = x0 + 10 + (aw - MW * s) / 2, my = y0 + 14 + (ah - MH * s) / 2;
    if (m.canvas) {
      ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
      rrect(mx, my, MW * s, MH * s, 2); ctx.clip();
      ctx.filter = 'saturate(0.75) brightness(0.92)';
      ctx.drawImage(m.canvas, mx, my, MW * s, MH * s); ctx.filter = 'none';
      const vg = ctx.createRadialGradient(mx + MW * s / 2, my + MH * s / 2, Math.min(MW, MH) * s * 0.3, mx + MW * s / 2, my + MH * s / 2, Math.max(MW, MH) * s * 0.75);
      vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(6,6,16,.55)'); ctx.fillStyle = vg; ctx.fillRect(mx, my, MW * s, MH * s);
      ctx.restore();
      ctx.strokeStyle = 'rgba(216,196,138,.5)'; rrect(mx - 0.5, my - 0.5, MW * s + 1, MH * s + 1, 2); ctx.stroke();
    }
    // chests
    for (const key in (m.chests || {})) {
      const [cx, cy] = key.split(',').map(Number), open = G.flags['chest_' + G.mapId + '_' + cx + '_' + cy];
      const x = mx + (cx * 16 + 8) * s, y = my + (cy * 16 + 8) * s;
      ctx.fillStyle = open ? 'rgba(140,130,110,.6)' : '#f0c850'; ctx.fillRect(x - 2, y - 1.5, 4, 3);
      if (!open) { ctx.strokeStyle = 'rgba(60,30,0,.9)'; ctx.lineWidth = 0.6; ctx.strokeRect(x - 2, y - 1.5, 4, 3); }
    }
    // exits
    for (const e of m.exits || []) {
      const ex = mx + (e.x + (e.w || 1) / 2) * 16 * s, ey = my + (e.y + (e.h || 1) / 2) * 16 * s;
      const dv = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[e.dir] || [0, 1];
      const dx = ex < mx + 6 ? -1 : ex > mx + MW * s - 6 ? 1 : 0, dy = ey < my + 6 ? -1 : ey > my + MH * s - 6 ? 1 : 0;
      const ax = dx || dy ? dx : dv[0], ay = dx || dy ? dy : dv[1];
      ctx.save(); ctx.translate(ex, ey); ctx.rotate(Math.atan2(ay, ax));
      const bob = Math.sin(this.t * 4) * 1;
      ctx.fillStyle = '#f2dc96'; ctx.beginPath(); ctx.moveTo(4 + bob, 0); ctx.lineTo(-2 + bob, -3.5); ctx.lineTo(-2 + bob, 3.5); ctx.closePath(); ctx.fill();
      ctx.restore();
      const seen = G.flags['seen_' + e.to], nm = seen ? (MAPS[e.to] || {}).name || e.to : '?';
      const short = nm.replace(/^Kagenuma Valley — /, '').replace(/, the Crow Castle/, '').replace(/ Castle Town| Fortress| Road/, '');
      ctx.font = font(7); const hw = ctx.measureText(short).width / 2 + 3;
      const lx = clamp(ex - ax * (hw + 4), mx + hw, mx + MW * s - hw), ly = clamp(ey - ay * 10 - 4, my + 2, my + MH * s - 10);
      text(short, lx, ly, { size: 7, align: 'center', color: '#f6ecd0' });
    }
    // party + player
    const p = G.pl;
    if (p) {
      for (const c of G.party || []) if (!c.down) { ctx.fillStyle = c.kind === 'kuro' ? '#e8d090' : '#f09aaa'; ctx.beginPath(); ctx.arc(mx + c.x * s, my + (c.y - 6) * s, 1.8, 0, Math.PI * 2); ctx.fill(); }
      const px = mx + p.x * s, py = my + (p.y - 6) * s, pr = 2.5 + Math.sin(this.t * 6) * 0.6;
      ctx.beginPath(); ctx.arc(px, py, pr + 3, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,80,60,.25)'; ctx.fill();
      ctx.beginPath(); ctx.arc(px, py, pr, 0, Math.PI * 2); ctx.fillStyle = '#ff5a40'; ctx.fill(); ctx.strokeStyle = '#fff0d0'; ctx.lineWidth = 1; ctx.stroke();
    }
    // route through Iga
    const rx = x0 + lw + 6;
    uiPanel(rx, y0, rw, h, 'Iga', '国');
    const n = ROUTE.length, step = (h - 34) / (n - 1);
    ctx.strokeStyle = 'rgba(216,196,138,.3)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(rx + 18, y0 + 18); ctx.lineTo(rx + 18, y0 + 18 + step * (n - 1)); ctx.stroke();
    ROUTE.forEach((id, j) => {
      const y = y0 + 18 + j * step, seen = G.flags['seen_' + id], here = id === G.mapId;
      ctx.beginPath(); ctx.arc(rx + 18, y, here ? 4.5 : 3.5, 0, Math.PI * 2);
      ctx.fillStyle = here ? '#ff5a40' : seen ? UIC.gold : '#141526'; ctx.fill(); ctx.strokeStyle = seen ? UIC.gold : 'rgba(216,196,138,.3)'; ctx.stroke();
      if (here) { ctx.beginPath(); ctx.arc(rx + 18, y, 6.5 + Math.sin(this.t * 5) * 1.2, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(255,90,64,.5)'; ctx.stroke(); }
      const nm = seen ? ((MAPS[id] || {}).name || id).replace(/^Kagenuma Valley — /, '').replace(/, the Crow Castle/, '') : '· · ·';
      wrap(nm, rw - 36, 8, here).slice(0, 1).forEach(l => text(l, rx + 28, y - 5, { size: 8, bold: here, color: here ? UIC.txt : seen ? UIC.sub : UIC.dim }));
    });
  }

  /* ----- system ----- */
  sysRows() {
    const r = [
      { id: 'save', label: 'Record journey', val: G.map && G.map.noSave ? 'not here' : '' },
      { id: 'master', label: 'Master volume', slider: Snd.vol.master },
      { id: 'music', label: 'Music', slider: Snd.vol.music },
      { id: 'sfx', label: 'Effects & ambience', slider: Snd.vol.sfx },
      { id: 'diff', label: 'Difficulty', val: DIFF_NAMES[diffLv()] },
      { id: 'text', label: 'Dialogue text', val: OPT.text ? 'Large' : 'Normal' },
      { id: 'flash', label: 'Bright flashes', val: OPT.flash ? 'Reduced' : 'Full' },
      { id: 'blood', label: 'Blood', val: G.flags.noBlood ? 'Off' : 'On' },
    ];
    if (typeof R3 !== 'undefined' && R3.ok) {
      r.push({ id: 'mode', label: 'Graphics', val: R3.want3d ? 'HD-2D 3D' : 'Classic 2D' });
      if (R3.want3d) r.push({ id: 'qual', label: 'Quality', val: ['Low', 'Medium', 'High'][R3.q] });
      if (R3.want3d) r.push({ id: 'lens', label: 'Lens effects', val: ['Clean', 'Soft', 'Cinematic'][R3.lens == null ? 1 : R3.lens] });
    } else r.push({ id: 'none', label: 'Graphics', val: 'Classic 2D (no WebGL2)' });
    r.push({ id: 'shake', label: 'Screen shake', val: Shake.off_ ? 'Off' : 'On' });
    if (Input.touch) { r.push({ id: 'tsize', label: 'Touch controls size', val: ['Small', 'Medium', 'Large'][OPT.tsize] }); r.push({ id: 'topac', label: 'Touch controls opacity', val: ['Faint', 'Normal', 'Solid'][OPT.topac] }); }
    r.push({ id: 'quit', label: 'Quit to title', danger: true });
    return r;
  }
  u_system() {
    const rows = this.sysRows(), n = rows.length;
    if (Input.take('up')) { this.c.system = (this.c.system + n - 1) % n; Snd.sfx('cursor'); }
    if (Input.take('down')) { this.c.system = (this.c.system + 1) % n; Snd.sfx('cursor'); }
    this.c.system = clamp(this.c.system, 0, n - 1);
    const row = rows[this.c.system];
    if (Input.take('left')) this.sysAdj(row, -1);
    else if (Input.take('right')) this.sysAdj(row, 1);
    else if (Input.take('ok')) this.sysAct(row);
    else if (Input.take('cancel')) this.close();
  }
  sysAdj(row, d) {
    if (row.slider != null) { Snd.setVol(row.id, clamp(Math.round(row.slider * 10 + d) / 10, 0, 1)); Snd.sfx('cursor'); }
    else if (row.id === 'qual') { R3.setQuality(clamp(R3.q + d, 0, 2)); Snd.sfx('cursor'); }
    else if (row.id === 'lens') { R3.setLens(clamp((R3.lens == null ? 1 : R3.lens) + d, 0, 2)); Snd.sfx('cursor'); }
    else if (row.id === 'diff') { setDiff(clamp(diffLv() + d, 0, 3)); Snd.sfx('cursor'); this.say(DIFF_TIPS[diffLv()]); }
    else if (row.id === 'tsize' || row.id === 'topac') { OPT[row.id] = clamp(OPT[row.id] + d, 0, 2); saveOpt(); Snd.sfx('cursor'); }
    else if (['blood', 'mode', 'shake', 'text', 'flash'].includes(row.id)) this.sysAct(row);
  }
  sysAct(row) {
    switch (row.id) {
      case 'save':
        if (G.map.noSave) { Snd.sfx('buzz'); this.say('Not here — the enemy is too close. Find a Jizō or an inn.'); }
        else { saveGame(); Snd.sfx('save'); this.say('Your journey has been recorded.'); }
        break;
      case 'master': case 'music': case 'sfx': this.sysAdj(row, row.slider >= 1 ? -10 : 1); break;
      case 'blood': G.flags.noBlood = !G.flags.noBlood; Snd.sfx('cursor'); break;
      case 'text': OPT.text = OPT.text ? 0 : 1; saveOpt(); Snd.sfx('cursor'); this.say(OPT.text ? 'Dialogue and narration use larger text.' : 'Dialogue text at normal size.'); break;
      case 'flash': OPT.flash = OPT.flash ? 0 : 1; saveOpt(); Snd.sfx('cursor'); this.say(OPT.flash ? 'Bright full-screen flashes are toned down.' : 'Full flashes restored.'); break;
      case 'diff': setDiff(diffLv() + 1); Snd.sfx('cursor'); this.say(DIFF_TIPS[diffLv()]); break;
      case 'lens': R3.setLens(((R3.lens == null ? 1 : R3.lens) + 1) % 3); Snd.sfx('cursor'); this.say(['Clean: crisp image, no blur or grain.', 'Soft: gentle bloom and depth of field.', 'Cinematic: full bloom, tilt-shift and grain.'][R3.lens]); break;
      case 'tsize': case 'topac': OPT[row.id] = (OPT[row.id] + 1) % 3; saveOpt(); Snd.sfx('cursor'); break;
      case 'shake': Shake.off_ = !Shake.off_; try { localStorage.setItem('kagenuma_shake', Shake.off_ ? '0' : '1'); } catch (e) {} Snd.sfx('cursor'); break;
      case 'mode':
        R3.want3d = !R3.want3d; R3.saveSettings(); R3.active = R3.want3d;
        document.getElementById('world').style.display = R3.active ? 'block' : 'none';
        Snd.sfx('ok'); break;
      case 'qual': R3.setQuality((R3.q + 1) % 3); Snd.sfx('cursor'); break;
      case 'quit': this.quit(); break;
      default: Snd.sfx('buzz');
    }
  }
  async quit() {
    const c = await ask(null, 'Return to the title screen? Anything since your last record will be lost.', G.inFight || G.map.noSave ? ['Quit without saving', 'Cancel'] : ['Save and quit', 'Quit without saving', 'Cancel']);
    const noSave = G.inFight || G.map.noSave, quit = noSave ? c === 0 : (c === 0 || c === 1);
    if (!quit) return;
    if (!noSave && c === 0) saveGame();
    await fadeOut(0.6); Music.stop(); location.reload(); await new Promise(() => {});
  }
  d_system() {
    const rows = this.sysRows(), w = Math.min(360, VW - 40), x0 = (VW - w) / 2, y0 = 34, rh = 20, h = Math.min(VH - y0 - 8, rows.length * rh + 30);
    uiPanel(x0, y0, w, h, 'System', '設定');
    const vis = Math.max(1, Math.floor((h - 26) / rh)), top = this.sysTop = clamp(this.sysTop || 0, Math.max(0, this.c.system - vis + 1), Math.min(this.c.system, Math.max(0, rows.length - vis)));
    if (top > 0) { text('▲', x0 + w / 2, y0 + 3, { size: 8, align: 'center', color: UIC.gold2 }); this.hit(x0 + w / 2 - 30, y0, 60, 12, () => { this.c.system = Math.max(0, top - 1); }); }
    if (top + vis < rows.length) { text('▼', x0 + w / 2, y0 + h - 11, { size: 8, align: 'center', color: UIC.gold2 }); this.hit(x0 + w / 2 - 30, y0 + h - 13, 60, 13, () => { this.c.system = Math.min(rows.length - 1, top + vis); }); }
    rows.forEach((r, j) => {
      if (j < top || j >= top + vis) return;
      const y = y0 + 14 + (j - top) * rh, sel = j === this.c.system;
      if (sel) { ctx.fillStyle = 'rgba(216,196,138,.10)'; rrect(x0 + 8, y - 3, w - 16, rh - 2, 3); ctx.fill(); this.target(x0 + 8, y - 3, w - 16, rh - 2); }
      text(r.label, x0 + 18, y + 1, { size: 10, bold: sel, color: r.danger ? '#e8a090' : sel ? UIC.gold2 : UIC.txt });
      if (r.slider != null) {
        const sx = x0 + w - 128, sw = 100;
        ctx.fillStyle = 'rgba(0,0,0,.5)'; rrect(sx, y + 5, sw, 4, 2); ctx.fill();
        uiBar(sx, y + 5, sw, 4, r.slider, 1, '#b08a3a', '#f0d890');
        ctx.beginPath(); ctx.arc(sx + sw * r.slider, y + 7, 4, 0, Math.PI * 2); ctx.fillStyle = '#f2dc96'; ctx.fill();
        text(String(Math.round(r.slider * 10)), x0 + w - 16, y + 1, { size: 9, align: 'right', color: UIC.sub });
        this.hit(sx - 6, y - 3, sw + 12, rh - 2, () => { this.c.system = j; const lx = this.lastTap[0]; Snd.setVol(r.id, clamp(Math.round((lx - sx) / sw * 10) / 10, 0, 1)); Snd.sfx('cursor'); });
        this.hit(x0 + 8, y - 3, sx - x0 - 16, rh - 2, () => { this.c.system = j; });
      } else {
        if (r.val) text((sel && !['save', 'none'].includes(r.id) ? '◀ ' : '') + r.val + (sel && !['save', 'none'].includes(r.id) ? ' ▶' : ''), x0 + w - 16, y + 1, { size: 10, align: 'right', color: r.val === 'not here' ? UIC.dim : UIC.gold2 });
        this.hit(x0 + 8, y - 3, w - 16, rh - 2, second => { if (this.c.system === j && second) this.sysAct(r); else { this.c.system = j; Snd.sfx('cursor'); if (!['save', 'quit', 'none'].includes(r.id)) this.sysAct(r); } });
      }
    });
  }

  /* ----- frame ----- */
  hit(x, y, w, h, fn) { this.hits.push({ x, y, w, h, fn, ox: this.ox || 0 }); }
  target(x, y, w, h) { this.tgt = { x: x + (this.ox || 0), y, w, h }; }
  tap(lx, ly) {
    this.lastTap = [lx, ly];
    if (this.closing) return;
    if (this.popup) {
      const p = this.popup; for (let i = 0; i < p.opts.length; i++) { const r = p.rects && p.rects[i]; if (r && lx >= r.x && lx < r.x + r.w && ly >= r.y && ly < r.y + r.h) { this.popPick(i); return; } }
      this.popup = null; Snd.sfx('cancel'); return;
    }
    for (let i = this.hits.length - 1; i >= 0; i--) {
      const h = this.hits[i], hx = h.x + h.ox;
      if (lx >= hx && lx < hx + h.w && ly >= h.y && ly < h.y + h.h) {
        this.lastTap = [lx - h.ox, ly];
        const second = this.lastHit === i && this.lastHitT && performance.now() - this.lastHitT < 2500 && this.tab === this.lastHitTab;
        this.lastHit = i; this.lastHitT = performance.now(); this.lastHitTab = this.tab;
        h.fn(second); return;
      }
    }
  }
  drawTabs() {
    const n = INV_TABS.length, x0 = 10, w = VW - 20 - 18, tw = w / n, y = 5;
    INV_TABS.forEach(([id, k, nm], i) => {
      const x = x0 + i * tw, on = i === this.tab;
      const g = ctx.createLinearGradient(0, y, 0, y + 22);
      if (on) { g.addColorStop(0, '#c0303a'); g.addColorStop(1, '#6a1218'); } else { g.addColorStop(0, 'rgba(26,28,56,.92)'); g.addColorStop(1, 'rgba(10,10,24,.92)'); }
      rrect(x + 1, y + (on ? 0 : 2), tw - 2, on ? 22 : 20, 3); ctx.fillStyle = g; ctx.fill();
      ctx.strokeStyle = on ? UIC.gold2 : 'rgba(216,196,138,.35)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.font = font(7); const lab = ctx.measureText(nm).width > tw - 6 ? ({ Treasures: 'Relics', Training: 'Train', Journal: 'Notes', System: 'Setup' }[nm] || nm) : nm;
      text(k, x + tw / 2, y + (on ? 2 : 4), { size: 9, bold: true, align: 'center', color: on ? '#fff2d6' : UIC.sub });
      text(lab, x + tw / 2, y + (on ? 12.5 : 14), { size: 7, align: 'center', color: on ? '#ffe8c0' : UIC.dim });
      this.hits.push({ x, y, w: tw, h: 24, ox: 0, fn: () => this.setTab(i) });
    });
    // close button
    const cx = VW - 24;
    rrect(cx, y + 2, 16, 18, 3); ctx.fillStyle = 'rgba(10,10,24,.9)'; ctx.fill(); ctx.strokeStyle = 'rgba(216,196,138,.5)'; ctx.stroke();
    text('✕', cx + 8, y + 5, { size: 9, align: 'center', color: UIC.gold2 });
    this.hits.push({ x: cx - 2, y, w: 22, h: 24, ox: 0, fn: () => this.close() });
  }
  drawCursor() {
    const c = this.cur; if (!c) return;
    const b = 1.5 + Math.sin(this.t * 7) * 1.1, L = Math.min(7, c.w / 3);
    ctx.save();
    ctx.shadowColor = 'rgba(255,214,120,.9)'; ctx.shadowBlur = 4 * SCALE;
    ctx.strokeStyle = '#ffe6a0'; ctx.lineWidth = 1.6; ctx.lineCap = 'round';
    const x0 = c.x - b, y0 = c.y - b, x1 = c.x + c.w + b, y1 = c.y + c.h + b;
    ctx.beginPath();
    ctx.moveTo(x0, y0 + L); ctx.lineTo(x0, y0); ctx.lineTo(x0 + L, y0);
    ctx.moveTo(x1 - L, y0); ctx.lineTo(x1, y0); ctx.lineTo(x1, y0 + L);
    ctx.moveTo(x1, y1 - L); ctx.lineTo(x1, y1); ctx.lineTo(x1 - L, y1);
    ctx.moveTo(x0 + L, y1); ctx.lineTo(x0, y1); ctx.lineTo(x0, y1 - L);
    ctx.stroke(); ctx.restore();
  }
  drawPopup() {
    const p = this.popup; if (!p) return;
    const c = this.cur || { x: VW / 2, y: VH / 2, w: 0, h: 0 };
    ctx.font = font(10); const w = Math.max(...p.opts.map(o => ctx.measureText(o[0]).width)) + 30, h = p.opts.length * 16 + 10;
    const x = clamp(c.x + c.w + 6, 8, VW - w - 8), y = clamp(c.y, 32, VH - h - 8);
    uiPanel(x, y, w, h, null);
    p.rects = [];
    p.opts.forEach((o, i) => {
      const yy = y + 6 + i * 16, sel = i === p.i;
      if (sel) { ctx.fillStyle = 'rgba(216,196,138,.16)'; rrect(x + 5, yy - 1, w - 10, 15, 2); ctx.fill(); ctx.fillStyle = UIC.gold2; ctx.beginPath(); ctx.moveTo(x + 9, yy + 3); ctx.lineTo(x + 13, yy + 6.5); ctx.lineTo(x + 9, yy + 10); ctx.fill(); }
      text(o[0], x + 17, yy + 1, { size: 10, color: sel ? UIC.gold2 : UIC.txt });
      p.rects.push({ x: x + 5, y: yy - 1, w: w - 10, h: 15 });
    });
  }
  draw() {
    this.hits = [];
    const open = easeOut(this.t / 0.22), cl = this.closing ? 1 - this.closing / 0.16 : 1, k = open * cl;
    // backdrop: the 3D renderer blurs and dims the world itself (uPause); in 2D we dim here
    const r3 = typeof R3 !== 'undefined' && R3.active && G.mode === 'map';
    ctx.fillStyle = 'rgba(5,6,16,' + ((r3 ? 0.28 : 0.7) * k) + ')'; ctx.fillRect(0, 0, VW, VH);
    ctx.save();
    ctx.globalAlpha = k; ctx.translate(0, (1 - k) * -8);
    this.drawTabs();
    const tk = easeOut(this.tt);
    this.ox = (1 - tk) * 16 * this.tdir;
    ctx.save(); ctx.translate(this.ox, 0); ctx.globalAlpha = k * (0.25 + 0.75 * tk);
    this.tgt = null;
    this['d_' + INV_TABS[this.tab][0]]();
    if (!this.tgt) this.cur = null;
    ctx.restore();
    if (this.tt > 0.6) this.drawCursor();
    this.drawPopup();
    if (this.msg) {
      const a = Math.min(1, this.msg.t * 3);
      ctx.globalAlpha = k * a; ctx.font = font(10, true);
      const w = ctx.measureText(this.msg.s).width + 26, x = VW / 2 - w / 2, y = VH - 30;
      uiPanel(x, y, w, 20, null); text(this.msg.s, VW / 2, y + 5, { size: 10, bold: true, align: 'center', color: this.msg.col });
    }
    ctx.restore();
    this.ox = 0;
  }
}

async function openMenu(tab) { await UI.push(new PauseScreen(tab)); }

cv.addEventListener('pointerdown', e => {
  const top = UI.top(); if (!(top instanceof PauseScreen)) return;
  const d = window.devicePixelRatio || 1, lx = (e.clientX * d - OX) / SCALE, ly = (e.clientY * d - OY) / SCALE;
  top.tap(lx, ly);
});

'use strict';
/* ===== Pause screen: a graphical, Zelda-style inventory =====
   Tabs: Items (assign to T) · Gear · Treasures · Training · Journal · Map · Settings.
   Navigation: d-pad / stick moves the cursor, A acts, T assigns, Q/E (LB/RB, W) switch tabs, B / Menu close.
   Touch: tap a tab, tap a slot to select it, tap it again to use it. */

const INV_TABS = [
  ['items', '道具', 'Items'], ['gear', '装備', 'Gear'], ['treasure', '宝物', 'Treasures'], ['train', '修行', 'Training'],
  ['journal', '日誌', 'Journal'], ['map', '地図', 'Map'], ['system', '設定', 'Settings'],
];
const INV_GRID = [
  ['skill', 'breath'], ['skill', 'smoke'], ['skill', 'blind'], ['skill', 'iai'], ['skill', 'needle'], ['skill', 'mist'],
  ['skill', 'stitch'], ['skill', 'camellia'], ['tool', 'horoku'], ['tool', 'makibishi'], ['tool', 'smokeball'], ['shuriken', 'shuriken'],
  ['use', 'onigiri'], ['use', 'salve'], ['use', 'hyorogan'], ['use', 'tonic'],
];
const INV_KEYS = ['hairpin', 'letter', 'box', 'camellia', 'alphabet', 'papers', 'war_fan', 'permit', 'crow_sandals', 'orders', 'iron_sand', 'lost_charm', 'girl_blade', 'twists'];
const SKILL_HUE = { breath: '#3f7a50', smoke: '#5c5f6c', blind: '#96702a', iai: '#30588e', needle: '#664488', mist: '#2f7884', stitch: '#4a3a52', camellia: '#b0282a', shuriken: '#3a3f50' };
const UIC = { gold: '#c9ae74', gold2: '#ecd19a', dim: '#857a67', sub: '#c2b69c', txt: '#efe6d0', red: '#a3322a', ki: '#8fbccd', good: '#a4c68e', bad: '#e08a78' };

/* ---------- drawing helpers ---------- */
const RULE = 'rgba(58,40,26,.34)', RULE2 = 'rgba(58,40,26,.16)';
function uiPanel(x, y, w, h, title, kanji) {
  washi(x, title ? y - 6 : y, w, title ? h + 6 : h);
  if (title) { inkSeal(kanji ? kanji[0] : null, x + 13, y + 1.8, 14, '#a5301f'); text(title, x + 24, y - 4.4, { size: 11, fam: 'm', color: '#ecd9ac', ls: .4 }); ctx.font = font(11, 0, 0, 'm'); const tw = ctx.measureText(title).width + title.length * .4; ctx.fillStyle = RULE; if (w > tw + 46) ctx.fillRect(x + 31 + tw, y + 2.6, w - tw - 41, .5); }
}
/* a slot: its own piece of lighter paper with a soft shadow; empty = only an ink outline */
function uiSlot(x, y, s, on, sel) {
  if (on) { ctx.save(); ctx.shadowColor = 'rgba(40,24,12,.55)'; ctx.shadowBlur = 2.2 * SCALE; ctx.shadowOffsetY = .9 * SCALE; inkImg('tile', x, y, s, s, null, 1); ctx.restore(); ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = sel ? 'rgba(255,255,255,.55)' : 'rgba(255,255,255,.30)'; ctx.fillRect(x + 2, y + 2, s - 4, s - 4); ctx.restore(); return; }
  ctx.fillStyle = 'rgba(70,48,30,.07)'; rrect(x + 2, y + 2, s - 4, s - 4, 1); ctx.fill(); ctx.strokeStyle = 'rgba(58,40,26,.30)'; ctx.lineWidth = .6; ctx.stroke();
}
/* sc keeps the old meaning: 1 = 16 units */
function uiIcon(id, cx, cy, sc, dim) { const s = 16 * sc, g0 = ctx.globalAlpha; ctx.globalAlpha = g0 * (dim ? .15 : 1); ctx.drawImage(itemArt(id), cx - s / 2, cy - s / 2, s, s); ctx.globalAlpha = g0; }
function uiSeal(id, cx, cy, r, on, glyph) { if (id === 'gear' || id === 'stat') { inkImg('enso', cx - r * 1.25, cy - r * 1.25, r * 2.5, r * 2.5, VERM, .95); text(glyph, cx, cy - r * .70, { size: r * 1.2, fam: 'b', align: 'center', color: BONE }); return; } techSeal(id, cx, cy, r * 2.75, on, glyph); }
function uiBadge(ch, x, y, col) { const kj = /[^\x00-\x7f]/.test(ch); ctx.fillStyle = 'rgba(20,10,10,.35)'; ctx.fillRect(x + .4, y + .6, 9.6, 9.6); ctx.fillStyle = col || VERM; rrect(x, y, 9.6, 9.6, 1); ctx.fill(); text(ch, x + 5, y + (kj ? 1.2 : .8), { size: kj ? 7.8 : 9.2, bold: !kj, fam: kj ? 'm' : 't', align: 'center', color: '#fff4dc', raw: 1, shadow: false }); }
function uiBar(x, y, w, h, v, max, c1) { inkStroke('stroke2', x - 1, y - h * .4, w + 5, h * 1.8, ONPAPER ? '#4a3626' : '#050406', ONPAPER ? .26 : .8); hudFill(x, y, w, h, v / Math.max(1, max), c1); }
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
  if (k === 'shuriken') return { k, id, has: true, assign: false, name: SKILLS.shuriken.name, info: '1 Ki', desc: 'Iron throwing spikes. They have a button of their own (' + kn('shuriken') + ') and are always ready.' };
  const n = count(id), it = ITEMS[id];
  return { k, id, has: n > 0, assign: n > 0, n, name: it.name, info: n > 0 ? '×' + n : 'none', desc: n > 0 ? it.desc : it.desc + '  (None in your pack.)' };
}
function nameOfActive(id) { return id ? (SKILLS[id] && !ITEMS[id] ? SKILLS[id].name : TOOLS[id] ? TOOLS[id].name : ITEMS[id] && ITEMS[id].type === 'use' ? ITEMS[id].name : SKILLS[id] ? SKILLS[id].name : id) : '—'; }
function isActiveItem(id) { return !!(id && (TOOLS[id] || (ITEMS[id] && ITEMS[id].type === 'use'))); }
/* use a consumable in the field (menu or T button). returns [ok, message] */
function consumeItem(id, p) {
  const it = ITEMS[id];
  if (!it || count(id) < 1) return [false, 'None left'];
  else {
    if ((!it.heal || P.hp >= maxHP()) && (!it.ki || P.ki >= maxKi())) return [false, 'No need right now'];
    if (it.heal) { P.hp = Math.min(maxHP(), P.hp + it.heal); if (G.inFight || inDanger()) G.flags.heals = (G.flags.heals || 0) + 1; }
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

const QUALN = ['Low', 'Medium', 'High', 'Ultra'];
const DIFF_SAY = ['For the tale alone. Blows barely hurt, and your blade finds the enemy by itself.', 'Gentler fights, slower guards, and your blade finds the enemy by itself.', 'As it was meant to be. Your blade still turns to the nearest enemy.', 'Sharper eyes, harder blows, and nobody guides your hand.'];
const DIFF_TIPS = DIFF_NAMES.map((n, i) => n + ': ' + DIFF_SAY[i]);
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
    if (e.k === 'shuriken') { Snd.sfx('buzz'); this.say('Shuriken have a button of their own: ' + kn('shuriken') + '.'); return; }
    if (e.k === 'use') {
      Snd.sfx('ok');
      this.popup = { i: 0, at: i, opts: [['Use now', () => this.useNow(e.id)], ['Keep ready on ' + kn('tech'), () => this.assign(e.id)], ['Cancel', null]] };
      return;
    }
    if (e.id === 'breath') {
      Snd.sfx('ok');
      this.popup = { i: 0, at: i, opts: [['Keep ready on ' + kn('tech'), () => this.assign(e.id)], ['Meditate now (' + SKILLS.breath.ki + ' Ki)', () => this.breathNow()], ['Cancel', null]] };
      return;
    }
    this.assign(e.id);
  }
  assignAt(i) { const e = invEntry(i); if (e.assign) this.assign(e.id); else { Snd.sfx('buzz'); this.say(e.k === 'shuriken' ? 'Shuriken have a button of their own: ' + kn('shuriken') + '.' : 'Nothing to set.'); } }
  assign(id) { P.active = id; Snd.sfx('equip'); this.pulse = { id, t: 0 }; this.say(nameOfActive(id) + ' is ready on ' + kn('tech')); }
  useNow(id) { const [ok, m] = consumeItem(id, G.pl); if (ok) this.say(m, '#a0e8a0'); else { Snd.sfx('buzz'); this.say(m); } }
  breathNow() {
    if (P.ki < SKILLS.breath.ki) { Snd.sfx('buzz'); this.say('Not enough Ki.'); return; }
    if (P.hp >= maxHP()) { Snd.sfx('buzz'); this.say('No need right now.'); return; }
    P.ki -= SKILLS.breath.ki; P.hp = Math.min(maxHP(), P.hp + Math.round(maxHP() * 0.35)); Snd.sfx('heal'); this.say('Breath steadies. +HP', '#a0e8a0');
  }
  d_items() {
    const gx0 = 10, gy0 = 37, S = 34, GAP = 4, pw = 6 * S + 5 * GAP + 18, ph = 3 * S + 2 * GAP + 24;
    uiPanel(gx0, gy0, pw, ph, 'Items', '道具');
    for (let i = 0; i < INV_GRID.length; i++) {
      const e = invEntry(i), c = i % 6, r = Math.floor(i / 6), x = gx0 + 9 + c * (S + GAP), y = gy0 + 14 + r * (S + GAP);
      const sel = i === this.c.items;
      uiSlot(x, y, S, e.has, sel);
      if (e.k === 'skill' || e.k === 'shuriken') techSeal(e.id, x + S / 2, y + S / 2, S, e.has);
      else uiIcon(e.id, x + S / 2, y + S / 2 - .5, 1.72, !e.has);
      if (Fresh.is(e.id) && e.has) { if (sel && this.tt > .9 && (this.ft = (this.ft || 0) + 1) > 40) { this.ft = 0; Fresh.clear(e.id); } Fresh.dot(x + S - 3, y + 3, 3); }
      if (e.n > 1) text(String(e.n), x + S - 4, y + S - 12, { size: 10, bold: true, align: 'right', color: '#2a1a16', shadow: false });
      if (e.k !== 'shuriken' && e.id === P.active && e.has) {
        const pk = this.pulse && this.pulse.id === e.id ? 1 + Math.sin(this.pulse.t * 20) * 0.5 * (1 - this.pulse.t * 2) : 1;
        ctx.save(); ctx.translate(x + 6, y + 6); ctx.scale(pk, pk); uiBadge(kb('tech'), -5, -5); ctx.restore();
      }
      if (e.k === 'shuriken') uiBadge(kb('shuriken'), x + 1, y + 1, '#2c4a7a');
      this.hit(x, y, S, S, second => { if (this.c.items === i && second) this.actItem(i); else { this.c.items = i; Snd.sfx('cursor'); } });
      if (sel) this.target(x, y, S, S);
    }
    // selection detail
    const rx = gx0 + pw + 6, rw = VW - rx - 10, e = invEntry(this.c.items);
    uiPanel(rx, gy0 - 6, rw, ph + 6, null);
    const bx = rx + 8, by = gy0 + 9;
    uiSlot(bx, by, 40, e.has, false);
    if (e.k === 'skill' || e.k === 'shuriken') techSeal(e.id, bx + 20, by + 20, 40, e.has); else uiIcon(e.id, bx + 20, by + 19.5, 2, !e.has);
    const nl = wrap(e.name, rw - 62, 12, true);
    nl.slice(0, 2).forEach((l, j) => text(l, bx + 47, by + 1 + j * 13.5, { size: 12, fam: 'm', color: e.has ? UIC.txt : UIC.dim }));
    text(e.info, bx + 47, by + 3 + Math.min(2, nl.length) * 13.5, { size: 10, color: e.k === 'skill' || e.k === 'shuriken' ? UIC.ki : UIC.gold2 });
    ctx.fillStyle = RULE; ctx.fillRect(rx + 8, by + 46, rw - 16, 1);
    wrap(e.desc, rw - 18, 10).slice(0, 6).forEach((l, j) => text(l, rx + 9, by + 51 + j * 11.5, { size: 10, color: UIC.sub }));
    const tp = Input.touch && !Input.padOn, hint = !e.has ? '' : e.k === 'shuriken' ? '' : (tp ? 'tap again:  ' : kn('ok') + '  ') + (e.k === 'use' ? 'use or keep ready' : e.id === 'breath' ? 'meditate or keep ready' : 'keep ready');
    if (hint) text(hint, rx + rw - 8, gy0 + ph - 13, { size: 9.6, align: 'right', color: UIC.gold2 });
    // lower row: equipment + status (like the gear / life area of the classic pause screen)
    const ly = gy0 + ph + 13, lh = VH - ly - 6;
    uiPanel(gx0, ly, pw, lh, 'Equipped', '装');
    ['weapon', 'armor', 'charm'].forEach((s, j) => {
      const x = gx0 + 10 + [0, 86, 164][j], y = ly + 12, id = P.eq[s];
      uiSlot(x, y, 30, !!id, false); if (id) uiIcon(id, x + 15, y + 15, 1.5);
      text(s[0].toUpperCase() + s.slice(1), x + 34, y + 1, { size: 8.5, color: UIC.dim });
      wrap(id ? ITEMS[id].name : '—', 40, 9.2).slice(0, 2).forEach((l, q) => text(l, x + 34, y + 10 + q * 9, { size: 9.2, color: UIC.txt }));
      this.hit(x, y, 30, 30, () => { this.setTab(1); this.c.gear = [j, Math.max(0, gearList(s).indexOf(P.eq[s]))]; });
    });
    text('ATK ' + pAtk() + '    DEF ' + pDef() + '    CRIT ' + pCrit() + '%', gx0 + 12, ly + lh - 15, { size: 9.2, color: UIC.sub });
    this.statusBox(rx, ly, rw, lh);
  }
  statusBox(x, y, w, h) {
    uiPanel(x, y, w, h, 'Ren', '忍');
    const bw = w - 60;
    text('Lv ' + P.lv, x + 10, y + 11, { size: 10, bold: true, color: UIC.gold2 });
    if (P.pts) text('◆' + P.pts, x + w - 10, y + 11, { size: 10, bold: true, align: 'right', color: '#f0d070' });
    text('HP', x + 10, y + 26, { size: 9.2, color: UIC.sub }); uiBar(x + 28, y + 28, bw, 4, P.hp, maxHP(), '#c8402e'); text(Math.ceil(P.hp) + '', x + w - 10, y + 25, { size: 9.2, align: 'right' });
    text('Ki', x + 10, y + 37, { size: 9.2, color: UIC.sub }); uiBar(x + 28, y + 39, bw, 4, P.ki, maxKi(), '#3a7ad0'); text(Math.floor(P.ki) + '', x + w - 10, y + 36, { size: 9.2, align: 'right' });
    text('XP', x + 10, y + 48, { size: 9.2, color: UIC.sub }); uiBar(x + 28, y + 50, bw, 3, P.xp, xpNext(P.lv), '#c8a040'); text(Math.floor(100 * P.xp / xpNext(P.lv)) + '%', x + w - 10, y + 47, { size: 9.2, align: 'right', color: UIC.sub });
    text(G.gold + ' mon', x + 10, y + h - 14, { size: 9.2, color: '#f0d070' });
    text(fmtTime(G.playtime), x + w - 10, y + h - 14, { size: 9.2, align: 'right', color: UIC.dim });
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
    if (equipItem(s, id)) { Snd.sfx(s === 'weapon' ? 'equip' : s === 'charm' ? 'equipCharm' : id === 'kusari' || id === 'domaru' ? 'equipArmor' : 'equipCloth'); this.pulse = { id: s, t: 0 }; this.say(id ? 'Equipped ' + ITEMS[id].name : 'Charm removed'); }
    else Snd.sfx('buzz');
    this.c.gear[1] = Math.max(0, gearList(s).indexOf(P.eq[s]));
  }
  d_gear() {
    const x0 = 10, y0 = 37, rw = Math.min(170, Math.max(140, VW * 0.3)), lw = VW - 20 - rw - 6, h = VH - y0 - 6;
    uiPanel(x0, y0, lw, h, 'Equipment', '装備');
    const S = 36, GAP = 4, slots = ['weapon', 'armor', 'charm'], names = ['Weapon', 'Armor', 'Charm'], kan = ['刀', '鎧', '守'];
    const [cr, cc] = this.c.gear;
    slots.forEach((s, r) => {
      const y = y0 + 11 + r * 72, list = gearList(s);
      uiSeal('gear', x0 + 20, y + 14, 10, true, kan[r]);
      text(names[r], x0 + 34, y + 2, { size: 10, bold: true, color: UIC.gold2 });
      text(P.eq[s] ? ITEMS[P.eq[s]].name : 'None', x0 + 34, y + 14, { size: 9.2, color: UIC.sub });
      const cx0 = x0 + 12, cy = y + 30, vis = Math.max(3, Math.floor((lw - 24 + GAP) / (S + GAP)));
      const sel = r === cr ? cc : Math.max(0, list.indexOf(P.eq[s]));
      const first = clamp(sel - vis + 1, 0, Math.max(0, list.length - vis));
      for (let j = first; j < Math.min(list.length, first + vis); j++) {
        const id = list[j], x = cx0 + (j - first) * (S + GAP), eq = P.eq[s] === id;
        uiSlot(x, cy, S, true, r === cr && j === cc);
        if (id && Fresh.is(id)) { if (r === cr && j === cc && this.tt > .9 && (this.ft = (this.ft || 0) + 1) > 40) { this.ft = 0; Fresh.clear(id); } }
        if (id) uiIcon(id, x + S / 2, cy + S / 2, 1.8); else text('none', x + S / 2, cy + S / 2 - 6, { size: 9.5, italic: true, align: 'center', color: '#5a4c3c', shadow: false });
        if (eq) { const pk = this.pulse && this.pulse.id === s ? 1 + Math.sin(this.pulse.t * 20) * 0.5 * (1 - this.pulse.t * 2) : 1; ctx.save(); ctx.translate(x + 5, cy + 5); ctx.scale(pk, pk); uiBadge('E', -4, -4, '#7a5a1c'); ctx.restore(); } if (id && Fresh.is(id)) Fresh.dot(x + S - 3, cy + 3, 3);
        this.hit(x, cy, S, S, second => { if (this.c.gear[0] === r && this.c.gear[1] === j && second) this.equipAt(r, j); else { this.c.gear = [r, j]; Snd.sfx('cursor'); } });
        if (r === cr && j === cc) this.target(x, cy, S, S);
      }
      if (first > 0) uiTri(cx0 - 5, cy + S / 2, 3.4, 'l');
      if (first + vis < list.length) uiTri(cx0 + vis * (S + GAP) + 1, cy + S / 2, 3.4, 'r');
    });
    // preview
    const s = slots[cr], id = gearList(s)[cc], rx = x0 + lw + 6;
    uiPanel(rx, y0, rw, h, 'Compare', '比');
    const now = statsWith(s, P.eq[s]), nw = statsWith(s, id);
    if (id) ctx.drawImage(itemIcon(id), rx + 6, y0 + 9, 36, 36);
    wrap(id ? ITEMS[id].name : 'No charm', rw - 52, 10, true).slice(0, 2).forEach((l, j) => text(l, rx + 46, y0 + 14 + j * 12, { size: 10, bold: true }));
    const rows = [['ATK', 'atk'], ['DEF', 'def'], ['STR', 'str'], ['AGI', 'agi'], ['END', 'end'], ['FOC', 'foc'], ['CRIT', 'crit']];
    rows.forEach(([lab, k], j) => {
      const y = y0 + 48 + j * 12, a = now[k], b = nw[k];
      text(lab, rx + 12, y, { size: 9.2, color: UIC.sub }); text(String(a) + (k === 'crit' ? '%' : ''), rx + 58, y, { size: 9.2, align: 'right' });
      if (b !== a) { uiTri(rx + 66, y + 6, 2.4, 'r', UIC.dim); text(String(b) + (k === 'crit' ? '%' : ''), rx + 92, y, { size: 9.2, bold: true, align: 'right', color: b > a ? UIC.good : UIC.bad }); uiTri(rx + 99, y + 5.6, 2.8, b > a ? 'u' : 'd', b > a ? UIC.good : UIC.bad); }
    });
    const dy = y0 + 48 + rows.length * 12 + 4;
    ctx.fillStyle = RULE; ctx.fillRect(rx + 8, dy, rw - 16, 1);
    wrap(id ? ITEMS[id].desc : 'Go without a charm.', rw - 18, 9.2).slice(0, Math.floor((y0 + h - dy - 22) / 10)).forEach((l, j) => text(l, rx + 9, dy + 5 + j * 10, { size: 9.2, color: UIC.sub }));
    text(P.eq[s] === id ? 'Equipped' : (Input.touch && !Input.padOn ? 'tap again to equip' : kn('ok') + '  equip'), rx + rw - 9, y0 + h - 14, { size: 9.6, align: 'right', color: P.eq[s] === id ? UIC.gold : UIC.gold2 });
  }

  /* ----- treasures ----- */
  u_treasure() {
    this.c.treasure = this.gridNav(this.c.treasure, 7, INV_KEYS.length);
    if (Input.take('ok')) this.readAt(this.c.treasure);
    else if (Input.take('cancel')) this.close();
  }
  readAt(i) {
    const id = INV_KEYS[i], it = ITEMS[id];
    if (!has(id)) { Snd.sfx('buzz'); return; }
    if (it.read) { Snd.sfx('ok'); readDoc(it.read); } else { Snd.sfx('cursor'); this.say(it.name); }
  }
  d_treasure() {
    const x0 = 10, y0 = 37, S = 37, GAP = 4, pw = 7 * S + 6 * GAP + 20, ph = 2 * S + GAP + 28;
    uiPanel(x0, y0, pw, ph, 'Treasures', '宝物');
    INV_KEYS.forEach((id, i) => {
      const c = i % 7, r = Math.floor(i / 7), x = x0 + 10 + c * (S + GAP), y = y0 + 15 + r * (S + GAP), h = has(id);
      uiSlot(x, y, S, h, i === this.c.treasure);
      if (h) { uiIcon(id, x + S / 2, y + S / 2, 1.9); if (ITEMS[id].read) { ctx.fillStyle = '#2c5a4a'; rrect(x + S - 21, y + S - 11.5, 20, 10.5, 1.5); ctx.fill(); text('read', x + S - 11, y + S - 11.4, { size: 8.5, bold: true, align: 'center', color: '#fff4dc', raw: 1, shadow: false }); } if (Fresh.is(id)) { if (i === this.c.treasure && this.tt > .9 && (this.ft = (this.ft || 0) + 1) > 40) { this.ft = 0; Fresh.clear(id); } Fresh.dot(x + S - 3, y + 3, 3); } if (id === 'iron_sand') text(count(id) + '/3', x + S - 3, y + S - 10, { size: 8.5, bold: true, align: 'right', color: '#5a2a18', raw: 1, shadow: false }); }
      else { ctx.fillStyle = 'rgba(58,40,26,.13)'; ctx.beginPath(); ctx.arc(x + S / 2, y + S / 2, 6, 0, Math.PI * 2); ctx.fill(); }
      this.hit(x, y, S, S, second => { if (this.c.treasure === i && second) this.readAt(i); else { this.c.treasure = i; Snd.sfx('cursor'); } });
      if (i === this.c.treasure) this.target(x, y, S, S);
    });
    const rx = x0 + pw + 6, rw = VW - rx - 10, id = INV_KEYS[this.c.treasure], h = has(id), it = ITEMS[id];
    uiPanel(rx, y0 - 6, rw, ph + 6, null);
    text(h ? it.name : '???', rx + 10, y0 + 10, { size: 11, bold: true, color: h ? UIC.txt : UIC.dim });
    wrap(h ? it.desc : 'Something important is still out there.', rw - 20, 10).slice(0, 7).forEach((l, j) => text(l, rx + 10, y0 + 28 + j * 11.5, { size: 10, color: UIC.sub }));
    if (h && it.read) text((Input.touch && !Input.padOn ? 'tap again to read' : kn('ok') + '  read'), rx + rw - 9, y0 + ph - 14, { size: 9.2, align: 'right', color: UIC.gold });
    // keepsakes: seals of progress
    const ly = y0 + ph + 13, lh = VH - ly - 6;
    uiPanel(x0, ly, VW - 20, lh, 'Side quests', '縁');
    const qs = Object.keys(QUESTS); let done = 0;
    qs.forEach((q, j) => {
      const st = qst(q), x = x0 + 14 + j * ((VW - 48) / qs.length), y = ly + 14;
      if (st === 3) done++;
      ctx.beginPath(); ctx.arc(x + 8, y + 8, 8, 0, Math.PI * 2);
      ctx.fillStyle = st === 3 ? '#a3222a' : st ? 'rgba(160,110,40,.20)' : 'rgba(58,40,26,.05)'; ctx.fill();
      ctx.strokeStyle = st ? '#7a4a1c' : RULE; ctx.lineWidth = 1; ctx.stroke();
      if (st === 3) uiCheck(x + 8, y + 8, 8, '#fff0d0'); else if (st) text('◆', x + 8, y + 2.5, { size: 8, bold: true, align: 'center', color: '#7a4a1c', raw: 1, shadow: false });
      wrap(st ? QUESTS[q].name : '· · ·', (VW - 48) / qs.length - 22, 9.2).slice(0, 2).forEach((l, k) => text(l, x + 20, y + k * 9, { size: 9.2, color: st === 3 ? UIC.sub : st ? UIC.txt : UIC.dim }));
    });
    text(done + ' / ' + qs.length + ' completed', VW - 20, ly + lh - 14, { size: 9.2, align: 'right', color: UIC.dim });
  }

  /* ----- training ----- */
  u_train() {
    const n = 4;
    if (Input.take('up')) { this.c.train = (this.c.train + n - 1) % n; Snd.sfx('cursor'); }
    if (Input.take('down')) { this.c.train = (this.c.train + 1) % n; Snd.sfx('cursor'); }
    if (Input.take('ok') || Input.take('right')) this.trainAt(this.c.train); else if (Input.take('left')) this.untrain(this.c.train);
    else if (Input.take('cancel')) this.close();
  }
  trainAt(i) {
    const k = ['str', 'agi', 'end', 'foc'][i];
    if (P.pts <= 0) { Snd.sfx('buzz'); this.say('No training points. Each level grants two.'); return; }
    P[k]++; P.pts--; this.spent = this.spent || {}; this.spent[k] = (this.spent[k] || 0) + 1; G.flags.trained = 1;
    if (k === 'end') P.hp = Math.min(maxHP(), P.hp + 5);
    if (k === 'foc') P.ki = Math.min(maxKi(), P.ki + 2);
    Snd.sfx(P.pts > 0 ? 'pointadd' : 'train', { r: 1 + .03 * Math.min(6, this.spent[k]) }); this.pulse = { id: k, t: 0 };
  }
  untrain(i) { const k = ['str', 'agi', 'end', 'foc'][i]; if (!this.spent || !this.spent[k]) return; this.spent[k]--; P[k]--; P.pts++; P.hp = Math.min(P.hp, maxHP()); P.ki = Math.min(P.ki, maxKi()); Snd.sfx('cancel'); }
  d_train() {
    const x0 = 10, y0 = 37, h = VH - y0 - 6, lw = 132;
    uiPanel(x0, y0, lw, h, 'Kagenuma Ren', '影');
    const px = x0 + lw / 2, ph = 100, pw = ph * 6 / 7; if (Skin.por.ren) { ctx.save(); ctx.translate(px, y0 + 12 + ph / 2); ctx.rotate(-.015); ctx.drawImage(Skin.por.ren, -pw / 2, -ph / 2, pw, ph); ctx.restore(); }
    text('Shinobi of Iga', px, y0 + 113, { size: 9.2, align: 'center', color: UIC.sub });
    text('Level ' + P.lv, px, y0 + 124, { size: 13, fam: 'm', align: 'center', color: UIC.gold2 });
    uiBar(x0 + 14, y0 + 143, lw - 28, 4, P.xp, xpNext(P.lv), '#c8a040');
    text(P.xp + ' / ' + xpNext(P.lv) + ' XP', px, y0 + 149, { size: 9.2, align: 'center', color: UIC.sub });
    const rows2 = [['HP', Math.ceil(P.hp) + '/' + maxHP()], ['Ki', Math.floor(P.ki) + '/' + maxKi()], ['ATK', pAtk()], ['DEF', pDef()], ['CRIT', pCrit() + '%']];
    rows2.forEach(([a, b], j) => { text(a, x0 + 14, y0 + 165 + j * 11, { size: 9.2, color: UIC.sub }); text(String(b), x0 + lw - 14, y0 + 165 + j * 11, { size: 9.2, align: 'right' }); });
    // stat training
    const rx = x0 + lw + 6, rw = VW - rx - 10;
    uiPanel(rx, y0, rw, h, 'Training', '修行');
    text(P.pts ? P.pts + (P.pts > 1 ? ' training points to spend' : ' training point to spend') : 'No training points. Each new level brings two.', rx + 12, y0 + 11, { size: P.pts ? 11.5 : 10, bold: !!P.pts, color: P.pts ? '#f0d070' : UIC.dim }); if (P.pts) uiDia(rx + 6, y0 + 17.5, 3.4 + Math.sin(this.t * 4) * .7, VERM2);
    const keys = ['str', 'agi', 'end', 'foc'], kan = ['力', '速', '耐', '気'];
    keys.forEach((k, j) => {
      const y = y0 + 32 + j * 46, sel = j === this.c.train, bonus = stat(k) - P[k];
      const pk = this.pulse && this.pulse.id === k ? 1 - this.pulse.t * 2 : 0;
      if (pk > 0) { ctx.fillStyle = 'rgba(240,208,112,' + 0.25 * pk + ')'; rrect(rx + 8, y - 4, rw - 16, 40, 3); ctx.fill(); }
      uiSeal('stat', rx + 24, y + 12, 11, true, kan[j]);
      text(STAT_INFO[k][1], rx + 42, y, { size: 10, bold: true, color: sel ? UIC.gold2 : UIC.txt });
      const sp = this.spent && this.spent[k] || 0, bx = rx + rw - 42, by = y + .5, on = P.pts > 0, bw = rw - 64;      // one press on the seal spends one point
      if (on || sp) { inkImg('tile', bx, by, 32, 32, on ? '#a5301f' : '#5a4c44', on ? .95 : .5); const pu = on && sel ? 1 + Math.sin(this.t * 5) * .06 : 1; ctx.fillStyle = on ? '#fff0d2' : '#a89a88'; ctx.fillRect(bx + 16 - 7 * pu, by + 14.7, 14 * pu, 2.6); ctx.fillRect(bx + 14.7, by + 16 - 7 * pu, 2.6, 14 * pu); }
      if (sp) { ctx.fillStyle = inkOf(UIC.sub); ctx.fillRect(bx - 21, by + 15, 11, 2.2); }
      text(String(stat(k)), bx - (sp ? 30 : 12), y + 5, { size: 14, bold: true, align: 'right', color: UIC.gold2 });
      if (bonus) text((bonus > 0 ? '+' : '') + bonus + ' gear', bx - (sp ? 54 : 36), y + 1, { size: 8.5, align: 'right', color: bonus > 0 ? UIC.good : UIC.bad });
      uiBar(rx + 42, y + 14, bw - 78, 3, P[k], 40, '#b08a3a');
      text(STAT_INFO[k][2], rx + 42, y + 21, { size: 9.2, color: UIC.sub });
      this.hit(rx + 8, y - 4, bw - 24, 40, () => { this.c.train = j; Snd.sfx('cursor'); }); if (on) this.hit(bx - 5, y - 5, 44, 44, () => { this.c.train = j; this.trainAt(j); }); if (sp) this.hit(bx - 32, y - 5, 27, 44, () => { this.c.train = j; this.untrain(j); });
      if (sel) this.target(rx + 8, y - 4, rw - 16, 40);
    });
    if (P.pts || this.spent && Object.values(this.spent).some(v => v)) text(onTouch() ? (P.pts ? 'Press + to spend a point.' : 'Press − to take a point back.') : kn('ok') + '  spend a point   ·   ←  take it back', rx + rw - 9, y0 + h - 14, { size: 9.2, align: 'right', color: UIC.gold });
  }

  /* ----- journal ----- */
  u_journal(dt) {
    if (Input.held.up) this.c.journal -= dt * 160; if (Input.held.down) this.c.journal += dt * 160;
    const [, ay] = Input.axis(); if (Input.analog) this.c.journal += ay * dt * 200;
    Input.take('up'); Input.take('down');
    if (this.sv) { this.c.journal += this.sv * dt; this.sv *= Math.exp(-dt * 4.5); if (Math.abs(this.sv) < 4) this.sv = 0; }
    this.c.journal = clamp(this.c.journal, 0, this.jmax);
    if (Input.take('cancel') || Input.take('ok')) this.close();
  }
  d_journal() {
    const x0 = 10, y0 = 37, w = VW - 20, h = VH - y0 - 6;
    uiPanel(x0, y0, w, h, (CHAPTERS[G.flags.ch || 1] || 'Journal'), '記');
    ctx.save(); ctx.beginPath(); ctx.rect(x0 + 4, y0 + 8, w - 8, h - 14); ctx.clip();
    const y1 = y0 + h - 6, ink = (t, x, yy, o) => { const a = clamp((y1 - yy - (o.size || 11) * 1.15) / 7, 0, 1) * clamp((yy - y0 - 7) / 5, 0, 1); if (a > 0) { ctx.globalAlpha = g1 * a; text(t, x, yy, o); ctx.globalAlpha = g1; } }, g1 = ctx.globalAlpha;
    let y = y0 + 14 - this.c.journal; const tx = x0 + 16, tw = w - 40;
    ink('Now', tx, y, { size: 9.2, bold: true, color: '#e06a6a' }); y += 11;
    for (const l of wrap(objective(), tw, 11)) { ink(l, tx, y, { size: 11, color: UIC.txt }); y += 15; }
    y += 6;
    const qs = Object.keys(QUESTS).filter(q => qst(q));
    if (qs.length) {
      ink('Side quests', tx, y, { size: 9.2, bold: true, color: '#e06a6a' }); y += 12;
      for (const q of qs) {
        const st = qst(q), Q = QUESTS[q];
        ink((st === 3 ? 'Done:  ' : '◆ ') + Q.name, tx, y, { size: 10, bold: true, color: st === 3 ? '#8a9a7a' : '#f0d070' });
        ink(Q.giver, x0 + w - 18, y + 1, { size: 9.2, align: 'right', color: UIC.dim }); y += 13;
        if (st < 3) { const step = Q.steps[st - 1].replace('{wolves}', Math.min(6, G.flags.wolves || 0)).replace('{sand}', count('iron_sand')); for (const l of wrap(step, tw - 12, 10)) { ink(l, tx + 12, y, { size: 10, color: UIC.sub }); y += 11.5; } }
        y += 4;
      }
      y += 4;
    }
    const hs = heard();
    if (hs.length) {
      ink('Things I have heard', tx, y, { size: 9.2, bold: true, color: '#e06a6a' }); y += 12;
      for (const k of hs) {
        const r = RUMOURS[k], dn = r.done(), ls = wrap(r.t, tw - 12, 10); ink(r.from, x0 + w - 18, y + .5, { size: 8.6, italic: true, align: 'right', color: UIC.dim });
        ls.forEach((l, i) => { const lim = i ? l : l; ink(lim, tx + 12, y + (i ? 0 : 0) + 10, { size: 10, italic: !dn, color: dn ? UIC.dim : UIC.txt }); if (dn) { const ww = (ctx.font = font(10), ctx.measureText(l).width), yy = y + 16.2; if (yy > y0 + 12 && yy < y1 - 8) { ctx.fillStyle = 'rgba(58,40,26,.55)'; ctx.fillRect(tx + 12, yy, ww, .7); } } y += 11.5; });
        if (dn) for (const l of wrap(typeof r.end === 'function' ? r.end() : r.end, tw - 12, 10.5, false, true)) { ink(l, tx + 12, y + 10, { size: 10.5, italic: true, color: '#e06a6a' }); y += 12; } y += 15;
      }
      y += 2;
    }
    const un = unfinished();
    if (un.length) {
      ink('Left undone', tx, y, { size: 9.2, bold: true, color: '#e06a6a' }); y += 12;
      for (const [pl, l] of un) { ctx.font = font(10, 1); const pw = ctx.measureText(pl).width + 8, ls = wrap(l, tw - 12, 10, false, true); ink(pl, tx + 12, y, { size: 10, bold: true, color: UIC.txt }); y += 12; for (const q of ls) { ink(q, tx + 12, y, { size: 10, italic: true, color: UIC.sub }); y += 11.5; } y += 4; }
      y += 2;
    }
    const notes = journalNotes();
    ink('What I know', tx, y, { size: 9.2, bold: true, color: '#e06a6a' }); y += 12;
    for (const n of notes) {
      const tip = n.startsWith('Tip');
      for (const l of wrap((tip ? '' : '— ') + n, tw, 10)) { ink(l, tx, y, { size: 10, color: tip ? UIC.dim : UIC.sub }); y += 11.5; }
      y += 3;
    }
    const tr = trueSeen(); if (tr.length) { y += 5; ink('In the margin', tx, y, { size: 9.2, bold: true, color: '#e06a6a' }); y += 12; for (const [, ti, tt] of tr) { ink(ti, tx, y, { size: 10, bold: true, color: UIC.txt }); y += 12; for (const l of wrap(tt, tw, 10, false, true)) { ink(l, tx, y, { size: 10, italic: true, color: UIC.sub }); y += 11.5; } y += 5; } }
    ctx.restore();
    const total = y + this.c.journal - (y0 + 14);
    this.jmax = Math.max(0, total - (h - 24));
    if (this.jmax > 0) { // scrollbar
      const sh = (h - 24) * (h - 24) / total, sy = y0 + 12 + (h - 24 - sh) * (this.c.journal / this.jmax);
      ctx.fillStyle = RULE2; ctx.fillRect(x0 + w - 8, y0 + 12, 2, h - 24);
      ctx.fillStyle = '#8a3a24'; ctx.fillRect(x0 + w - 8, sy, 2, sh);
    }
    this.hit(x0, y0, w, h / 2, () => { this.c.journal = clamp(this.c.journal - 60, 0, this.jmax); });
    this.hit(x0, y0 + h / 2, w, h / 2, () => { this.c.journal = clamp(this.c.journal + 60, 0, this.jmax); });
  }

  /* ----- map: the painted scroll of Iga, and the place you stand in ----- */
  leads() { return [null, ...heard().filter(k => RUMOURS[k].at && !RUMOURS[k].done())]; }
  u_map() {
    const L = this.leads(), n = L.length; if (this.c.map == null) this.c.map = Math.max(0, L.indexOf(G.flags.follow || null)); this.c.map = clamp(this.c.map, 0, n - 1);
    if (Input.take('up') || Input.take('left')) { this.c.map = (this.c.map + n - 1) % n; Snd.sfx('cursor'); } if (Input.take('down') || Input.take('right')) { this.c.map = (this.c.map + 1) % n; Snd.sfx('cursor'); }
    if (Input.take('ok')) this.followAt(); else if (Input.take('cancel')) this.close();
  }
  followAt() { const k = this.leads()[this.c.map]; if ((G.flags.follow || null) === k) { Snd.sfx('buzz'); return; } G.flags.follow = k; Snd.sfx('ok'); this.say(k ? 'The wind will lean toward this.' : 'The wind will lean toward Sota.'); }
  d_map() {
    const x0 = 10, y0 = 37, h = VH - y0 - 6, rw = clamp(VW * .29, 146, 190), lw = VW - 20 - rw - 6, L = this.leads(), sel = L[clamp(this.c.map || 0, 0, L.length - 1)], keep = G.flags.follow; uiPanel(x0, y0, lw, h, 'Iga', '国');
    G.flags.follow = sel; const Z = drawIga(x0 + 7, y0 + 9, lw - 14, h - 16, { t: this.t }); G.flags.follow = keep;
    for (const [id, a, b, c, d] of Z) this.hit(a, b, c, d, () => { const i = L.findIndex((k, j) => j > (this.c.map || 0) && k && RUMOURS[k].at[0] === id), j = i < 0 ? L.findIndex(k => k && RUMOURS[k].at[0] === id) : i; if (j >= 0) { this.c.map = j; Snd.sfx('cursor'); } });
    { // what the marks mean
      const R = [['you', 'You are here'], ['told', 'Something you were told about']]; if (Object.keys(JIZO).some(k => F('prayed_' + k))) R.push(['jizo', 'Jizō you know']); R.push(['done', 'Nothing left to find there']);
      const lx = x0 + 16, lh2 = 11, ph = Math.ceil(R.length / 2) * lh2 + 5, ly = y0 + h - ph - 9; ctx.fillStyle = 'rgba(238,226,192,.90)'; rrect(lx, ly, 228, ph, 2); ctx.fill(); ctx.strokeStyle = 'rgba(60,36,26,.35)'; ctx.lineWidth = .6; ctx.stroke();
      R.forEach(([k, s], i) => { const cx = lx + 9 + (i & 1) * 82, cy = ly + 8 + (i >> 1) * lh2; if (k === 'you') uiTri(cx, cy, 3.6, 'd', '#d2402e'); else if (k === 'told') { ctx.strokeStyle = 'rgba(60,56,66,.8)'; ctx.lineWidth = .9; ctx.beginPath(); ctx.ellipse(cx, cy, 5, 3.6, 0, 0, 7); ctx.stroke(); } else if (k === 'jizo') { ctx.fillStyle = '#4a4644'; ctx.beginPath(); ctx.arc(cx, cy - 2.4, 1.7, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(cx, cy + 1.4, 2.3, 3, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#b8352a'; ctx.beginPath(); ctx.moveTo(cx - 2, cy - .8); ctx.lineTo(cx + 2, cy - .8); ctx.lineTo(cx, cy + 2.4); ctx.fill(); } else { inkSeal(null, cx, cy, 9, '#a92e24'); uiCheck(cx, cy, 4.6, '#f6ead0'); } text(s, cx + 9, cy - 5, { size: 9, color: '#2a1c1c', raw: 1, shadow: false }); });
    }
    // the hour
    const rx = x0 + lw + 6, hh = 34; uiPanel(rx, y0, rw, hh, null); if (clockOn()) { inkSeal(HOUR_KAN[hour()], rx + 21, y0 + 17, 25, partOf(hour()) === 'night' ? '#2c3a56' : partOf(hour()) === 'day' ? '#a5301f' : '#a0602a'); text('Hour of the ' + HOUR_BEAST[hour()], rx + 38, y0 + 6, { size: 11, fam: 'm', color: UIC.txt }); text(HOUR_SAY[hour()] + ', day ' + (daysOut() + 1), rx + 38, y0 + 20, { size: 9.2, italic: true, color: UIC.sub }); }
    else { text('Late autumn', rx + rw / 2, y0 + 6, { size: 11, fam: 'm', align: 'center', color: UIC.txt }); text('the eighth year of Tenshō', rx + rw / 2, y0 + 20, { size: 9.2, italic: true, align: 'center', color: UIC.sub }); }
    // this place
    const m = G.map, my0 = y0 + hh + 5, fh = 74, mh = h - hh - fh - 10; uiPanel(rx, my0, rw, mh, null); { const aw = rw - 12, ah = mh - 12, s = Math.min(aw / (m.w * 16), ah / (m.h * 16)); this.local(rx + 6 + (aw - m.w * 16 * s) / 2, my0 + 6 + (ah - m.h * 16 * s) / 2, s); }
    // what somebody said
    const fy = my0 + mh + 5, r = sel && RUMOURS[sel], on = (keep || null) === (sel || null); uiPanel(rx, fy, rw, fh, null);
    text(sel ? r.from : 'What I came for', rx + 9, fy + 6, { size: 9.2, bold: true, color: '#e06a6a' }); wrap(sel ? r.t : objective(), rw - 18, 9.2, false, true).slice(0, 4).forEach((l, i) => text(l, rx + 9, fy + 18 + i * 10.4, { size: 9.2, italic: true, color: UIC.txt }));
    text(on ? 'the wind follows this' : Input.touch && !Input.padOn ? 'tap to follow' : kn('ok') + '  follow', rx + rw - 9, fy + fh - 13, { size: 9.2, align: 'right', color: on ? UIC.gold : UIC.gold2 }); if (L.length > 1) { uiTri(rx + 13, fy + fh - 8, 4.6, 'l', VERM); uiTri(rx + 53, fy + fh - 8, 4.6, 'r', VERM); text(((this.c.map || 0) + 1) + ' / ' + L.length, rx + 33, fy + fh - 13, { size: 9.2, align: 'center', color: UIC.sub }); }
    this.hit(rx, fy, rw, fh - 21, () => this.followAt()); if (L.length > 1) for (const [d, a] of [[-1, 0], [1, 33]]) this.hit(rx + a, fy + fh - 23, 33, 27, () => { this.c.map = ((this.c.map || 0) + d + L.length) % L.length; Snd.sfx('cursor'); });
  }
  local(mx, my, s) {
    const m = G.map, MW = m.w * 16, MH = m.h * 16, art = Skin.mapArt(m.id || G.mapId); if (art) ctx.drawImage(art, mx, my, MW * s, MH * s); else paperSheet(mx, my, MW * s, MH * s);
    // chests are drawn once Ren has walked close enough to see them
    for (const key in (m.chests || {})) { const [cx, cy] = key.split(',').map(Number), id = G.mapId + '_' + cx + '_' + cy, open = F('chest_' + id); if (!open && !F('cs_' + id)) continue; const x = mx + (cx * 16 + 8) * s, y = my + (cy * 16 + 8) * s; ctx.fillStyle = open ? 'rgba(90,74,58,.45)' : '#d9992e'; ctx.fillRect(x - 2.4, y - 1.9, 4.8, 3.8); ctx.strokeStyle = open ? 'rgba(40,26,20,.5)' : '#2a1512'; ctx.lineWidth = .6; ctx.strokeRect(x - 2.4, y - 1.9, 4.8, 3.8); }
    for (const e of m.events || []) if (e.way && F(e.wayF)) { const x = mx + (e.x * 16 + 8) * s, y = my + (e.y * 16 + 8) * s; ctx.fillStyle = '#d06a24'; ctx.beginPath(); ctx.moveTo(x - 1.6, y - 4); ctx.lineTo(x + 2, y - 3.4); ctx.lineTo(x + 1, y + 3.4); ctx.lineTo(x - .4, y + 2); ctx.lineTo(x - 1.8, y + 3); ctx.fill(); }
    for (const e of m.exits || []) { const ex = mx + (e.x + (e.w || 1) / 2) * 16 * s, ey = my + (e.y + (e.h || 1) / 2) * 16 * s, dv = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[e.dir] || [0, 1], bob = Math.sin(this.t * 4), dr = Math.abs(dv[0]) > Math.abs(dv[1]) ? (dv[0] > 0 ? 'r' : 'l') : dv[1] > 0 ? 'd' : 'u', X = clamp(ex, mx + 4, mx + MW * s - 4) + dv[0] * bob, Yy = clamp(ey, my + 4, my + MH * s - 4) + dv[1] * bob; uiTri(X, Yy, 5, dr, '#2a1512'); uiTri(X, Yy, 3.4, dr, VERM); }
    const p = G.pl; if (!p) return; for (const c of G.party || []) if (!c.down) { ctx.fillStyle = c.kind === 'kuro' ? '#e8d090' : '#f09aaa'; ctx.beginPath(); ctx.arc(mx + c.x * s, my + (c.y - 6) * s, 1.6, 0, 7); ctx.fill(); }
    const px = mx + p.x * s, py = my + (p.y - 6) * s, pr = 2.3 + Math.sin(this.t * 6) * .5; ctx.beginPath(); ctx.arc(px, py, pr + 2.6, 0, 7); ctx.fillStyle = 'rgba(255,80,60,.25)'; ctx.fill(); ctx.beginPath(); ctx.arc(px, py, pr, 0, 7); ctx.fillStyle = '#ff5a40'; ctx.fill(); ctx.strokeStyle = '#fff0d0'; ctx.lineWidth = .9; ctx.stroke();
  }

  /* ----- system ----- */
  sysRows() {
    const r = [
      { id: 'save', label: 'Record journey', val: inDanger() ? 'not now' : '' },
      { id: 'master', label: 'Master volume', slider: Snd.vol.master },
      { id: 'music', label: 'Music', slider: Snd.vol.music },
      { id: 'sfx', label: 'Effects & ambience', slider: Snd.vol.sfx },
      { id: 'diff', label: 'Difficulty', val: DIFF_NAMES[diffLv()] },
      { id: 'text', label: 'Dialogue text', val: OPT.text ? 'Large' : 'Normal' },
      { id: 'flash', label: 'Bright flashes', val: OPT.flash ? 'Reduced' : 'Full' },
      { id: 'blood', label: 'Blood', val: G.flags.noBlood ? 'Off' : 'On' },
      { id: 'wind', label: 'Guiding wind', val: OPT.wind === 2 ? 'Off' : 'On' },
    ];
    r.push({ id: 'qual', label: 'Graphics quality', val: QUALN[R3.q] + (R3.auto ? ' (auto)' : '') });
    r.push({ id: 'fps', label: 'Frame rate', val: ['Auto', 'Steady 60', 'Highest'][OPT.fps || 0] });
    r.push({ id: 'lens', label: 'Lens effects', val: ['Clean', 'Soft', 'Cinematic'][R3.lens == null ? 1 : R3.lens] });
    r.push({ id: 'shake', label: 'Screen shake', val: Shake.off_ ? 'Off' : 'On' });
    if (Input.touch) { r.push({ id: 'tsize', label: 'Touch controls size', val: ['Small', 'Medium', 'Large'][OPT.tsize] }); r.push({ id: 'topac', label: 'Touch controls opacity', val: ['Faint', 'Normal', 'Solid'][OPT.topac] }); }
    r.push({ id: 'how', label: 'How to Play', val: '' });
    r.push({ id: 'quit', label: 'Quit to title', danger: true });
    return r;
  }
  u_system(dt) {
    if (this.sv) { this.sy = clamp((this.sy || 0) + this.sv * dt, 0, this.sysMax || 0); this.sv *= Math.exp(-dt * 4.5); if (Math.abs(this.sv) < 4) this.sv = 0; }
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
    else if (row.id === 'qual') { R3.setQuality(clamp(R3.q + d, 0, 3)); Snd.sfx('cursor'); }
    else if (row.id === 'lens') { R3.setLens(clamp((R3.lens == null ? 1 : R3.lens) + d, 0, 2)); Snd.sfx('cursor'); }
    else if (row.id === 'diff') { setDiff(clamp(diffLv() + d, 0, 3)); Snd.sfx('cursor'); this.say(DIFF_TIPS[diffLv()]); }
    else if (row.id === 'tsize' || row.id === 'topac') { OPT[row.id] = clamp(OPT[row.id] + d, 0, 2); saveOpt(); Snd.sfx('cursor'); }
    else if (['blood', 'shake', 'text', 'flash', 'fps', 'wind'].includes(row.id)) this.sysAct(row);
  }
  sysAct(row) {
    switch (row.id) {
      case 'save':
        if (inDanger()) { Snd.sfx('buzz'); this.say('Not here — the enemy is too close. Find a Jizō or an inn.'); }
        else { saveGame(); Snd.sfx('save'); this.say('Your journey has been recorded.'); }
        break;
      case 'master': case 'music': case 'sfx': this.sysAdj(row, row.slider >= 1 ? -10 : 1); break;
      case 'blood': G.flags.noBlood = !G.flags.noBlood; Snd.sfx('cursor'); break;
      case 'wind': OPT.wind = OPT.wind === 2 ? 0 : 2; saveOpt(); Snd.sfx('cursor'); this.say(OPT.wind === 2 ? 'The wind blows where it likes.' : 'Stand still, and the wind leans toward the way.'); break;
      case 'text': OPT.text = OPT.text ? 0 : 1; saveOpt(); Snd.sfx('cursor'); this.say(OPT.text ? 'Dialogue and narration use larger text.' : 'Dialogue text at normal size.'); break;
      case 'flash': OPT.flash = OPT.flash ? 0 : 1; saveOpt(); Snd.sfx('cursor'); this.say(OPT.flash ? 'Bright full-screen flashes are toned down.' : 'Full flashes restored.'); break;
      case 'diff': setDiff(diffLv() + 1); Snd.sfx('cursor'); this.say(DIFF_TIPS[diffLv()]); break;
      case 'fps': OPT.fps = ((OPT.fps || 0) + 1) % 3; saveOpt(); R3.setFps(OPT.fps); Snd.sfx('cursor'); this.say(['Auto: as fast as the screen, or a steady 60 when that looks smoother.', 'Steady 60: even pace, cooler phone, longer battery.', 'Highest: every refresh of the screen, the picture may lose some sharpness.'][OPT.fps]); break;
      case 'lens': R3.setLens(((R3.lens == null ? 1 : R3.lens) + 1) % 3); Snd.sfx('cursor'); this.say(['Clean: crisp image, no blur or grain.', 'Soft: gentle bloom and depth of field.', 'Cinematic: full bloom, tilt-shift and grain.'][R3.lens]); break;
      case 'tsize': case 'topac': OPT[row.id] = (OPT[row.id] + 1) % 3; saveOpt(); Snd.sfx('cursor'); break;
      case 'shake': Shake.off_ = !Shake.off_; try { localStorage.setItem('kagenuma_shake', Shake.off_ ? '0' : '1'); } catch (e) {} Snd.sfx('cursor'); break;
      case 'qual': R3.setQuality((R3.q + 1) % 4); Snd.sfx('cursor'); break;
      case 'how': howToPlay(); break;
      case 'quit': this.quit(); break;
      default: Snd.sfx('buzz');
    }
  }
  async quit() {
    const c = await ask(null, inDanger() ? 'Return to the title screen? The road was last recorded before this fight.' : 'Return to the title screen?', inDanger() ? ['Quit without saving', 'Cancel'] : ['Save and quit', 'Quit without saving', 'Cancel'], inDanger() ? { two: 1 } : {});
    const noSave = inDanger(), quit = noSave ? c === 0 : (c === 0 || c === 1);
    if (!quit) return;
    if (!noSave && c === 0) saveGame();
    await fadeOut(0.6); Music.stop(); leaveGame(); await new Promise(() => {});
  }
  // on a phone: the first tap marks a row, a second one (or its arrows) changes it, and a drag scrolls
  d_system() {
    const rows = this.sysRows(), tp = onTouch(), w = Math.min(tp ? 410 : 360, VW - 40), x0 = (VW - w) / 2, y0 = 37, rh = tp ? 26 : 20, h = Math.min(VH - y0 - 6, rows.length * rh + 30), y1 = y0 + 12, vh = h - 21;
    uiPanel(x0, y0, w, h, 'Settings', '設定'); const max = this.sysMax = Math.max(0, rows.length * rh - vh);
    if (this.sysSel !== this.c.system) { this.sysSel = this.c.system; const a = this.c.system * rh; this.sy = clamp(this.sy || 0, a + rh - vh, a); this.sv = 0; } this.sy = clamp(this.sy || 0, 0, max);
    const hit = (x, y, ww, hh, fn) => { const a = Math.max(y, y1), b = Math.min(y + hh, y1 + vh); if (b - a > 7) this.hit(x, a, ww, b - a, fn); }; this.sliders = [];
    ctx.save(); ctx.beginPath(); ctx.rect(x0 + 4, y1, w - 8, vh); ctx.clip();
    rows.forEach((r, j) => {
      const y = y1 + j * rh - this.sy, sel = j === this.c.system, ty = y + (rh - 14) / 2, my = y + rh / 2; if (y > y1 + vh || y + rh < y1) return;
      if (sel) { ctx.fillStyle = 'rgba(150,60,30,.13)'; rrect(x0 + 8, y + 1, w - 16, rh - 2, 3); ctx.fill(); if (y >= y1 - 1 && y + rh <= y1 + vh + 1) this.target(x0 + 8, y + 1, w - 16, rh - 2); }
      text(r.label, x0 + 18, ty + 1, { size: tp ? 11 : 10, bold: sel, color: r.danger ? '#e8a090' : sel ? UIC.gold2 : UIC.txt });
      if (r.slider != null) {
        const sx = x0 + w - 140, sw = 104; uiBar(sx, my - 2, sw, 4, r.slider, 1, '#b08a3a', '#f0d890');
        ctx.beginPath(); ctx.arc(sx + sw * r.slider, my, tp ? 5.4 : 4, 0, Math.PI * 2); ctx.fillStyle = '#8e2b22'; ctx.fill();
        text(String(Math.round(r.slider * 10)), x0 + w - 16, ty + 1, { size: 10, align: 'right', color: UIC.sub });
        const set = lx => { this.c.system = j; const v = clamp(Math.round((lx - sx) / sw * 10) / 10, 0, 1); if (v !== Snd.vol[r.id]) { Snd.setVol(r.id, v); Snd.sfx('cursor'); } }; this.sliders.push([sx - 12, y, sw + 24, rh, set]);
        hit(x0 + 8, y, w - 16, rh, () => { this.c.system = j; Snd.sfx('cursor'); }); hit(sx - 12, y, sw + 24, rh, () => set(this.lastTap[0]));
      } else {
        const adj = !['save', 'how', 'quit'].includes(r.id), cx = x0 + w - 74, act = { save: 'tap again to record', how: 'tap again to open', quit: 'tap again to leave' }[r.id];
        if (adj) { text(r.val, cx, ty + 1, { size: tp ? 11 : 10, align: 'center', color: UIC.gold2 }); if (sel) { uiTri(x0 + w - 21, my, 4, 'r', VERM); uiTri(x0 + w - 127, my, 4, 'l', VERM); } }
        else if (r.val || sel && tp) text(r.val || act, x0 + w - 16, ty + 1, { size: 10, align: 'right', color: r.val ? UIC.dim : UIC.gold2 });
        hit(x0 + 8, y, w - 16, rh, () => { if (sel) this.sysAct(r); else { this.c.system = j; Snd.sfx('cursor'); } });
        if (adj && sel) { hit(x0 + w - 42, y, 38, rh, () => this.sysAdj(r, 1)); hit(x0 + w - 146, y, 38, rh, () => this.sysAdj(r, -1)); }
      }
    });
    ctx.restore();
    if (max > 0) { const sh = vh * vh / (rows.length * rh); ctx.fillStyle = RULE2; ctx.fillRect(x0 + w - 5, y1, 2, vh); ctx.fillStyle = '#8a3a24'; ctx.fillRect(x0 + w - 5, y1 + (vh - sh) * this.sy / max, 2, sh); }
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
        const second = this.lastHit === i && this.tab === this.lastHitTab;      // however long the reading took
        this.lastHit = i; this.lastHitTab = this.tab;
        h.fn(second); return;
      }
    }
  }
  /* a drag: the journal and the settings follow the finger, a slider is pulled sideways */
  scrolls(ly) { const id = INV_TABS[this.tab][0]; return !this.popup && !this.closing && ly > 32 && (id === 'journal' || id === 'system'); }
  scrollBy(d) { if (INV_TABS[this.tab][0] === 'journal') this.c.journal = clamp(this.c.journal + d, 0, this.jmax); else this.sy = clamp((this.sy || 0) + d, 0, this.sysMax || 0); }
  slider(lx, ly) { return INV_TABS[this.tab][0] === 'system' ? (this.sliders || []).find(s => lx >= s[0] && lx < s[0] + s[2] && ly >= s[1] && ly < s[1] + s[3]) : null; }
  drawTabs() {
    const n = INV_TABS.length, x0 = 10, w = VW - 20 - 28, tw = w / n, y = 3; ctx.save(); const g = ctx.createLinearGradient(0, -OY, 0, 30); g.addColorStop(0, 'rgba(7,6,9,.92)'); g.addColorStop(.75, 'rgba(7,6,9,.72)'); g.addColorStop(1, 'rgba(7,6,9,0)'); ctx.fillStyle = g; ctx.fillRect(-OX, -OY, VW + 2 * OX, 30 + OY); ctx.restore();
    this.tx = this.tx == null ? this.tab : this.tx + (this.tab - this.tx) * Math.min(1, .28); inkStroke('stroke', x0 + this.tx * tw - 3, y - 1, tw + 10, 25, '#a5301f', .95);
    INV_TABS.forEach(([id, k, nm], i) => {
      const x = x0 + i * tw, on = i === this.tab; const lab = nm;
      text(k, x + tw / 2, y + .5, { size: 11, fam: 'b', align: 'center', color: on ? '#fff2d6' : '#a89a7f' }); text(lab, x + tw / 2, y + 11.6, { size: 9.5, fam: 'm', align: 'center', color: on ? '#fbeccb' : '#a89a7f' });
      if (id === 'train' && P.pts) ptsSeal(x + tw - 9, y + 5, 6.4, this.t); if (Fresh.any(id)) Fresh.dot(x + tw / 2 + 19, y + 5, 3);
      this.hits.push({ x, y: -OY, w: tw, h: 29 + OY, ox: 0, fn: () => this.setTab(i) });
    });
    const cx = VW - 26; ctx.strokeStyle = '#d8c79c'; ctx.lineWidth = 1.3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx + 4, y + 7); ctx.lineTo(cx + 12, y + 15); ctx.moveTo(cx + 12, y + 7); ctx.lineTo(cx + 4, y + 15); ctx.stroke(); ctx.lineCap = 'butt'; this.hits.push({ x: cx - 6, y: -OY, w: 40 + OX, h: 34 + OY, ox: 0, fn: () => this.close() });
  }
  drawCursor() {
    const c = this.cur; if (!c) return; const b = 1.6 + Math.sin(this.t * 5) * .7, L = Math.min(9, c.w / 3, c.h / 2), x0 = c.x - b, y0 = c.y - b, x1 = c.x + c.w + b, y1 = c.y + c.h + b; ctx.save(); ctx.lineJoin = 'miter'; ctx.lineCap = 'butt';
    for (const [col, w] of [['rgba(8,6,8,.7)', 3.4], [VERM2, 1.9]]) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x0, y0 + L); ctx.lineTo(x0, y0); ctx.lineTo(x0 + L, y0); ctx.moveTo(x1 - L, y0); ctx.lineTo(x1, y0); ctx.lineTo(x1, y0 + L); ctx.moveTo(x1, y1 - L); ctx.lineTo(x1, y1); ctx.lineTo(x1 - L, y1); ctx.moveTo(x0 + L, y1); ctx.lineTo(x0, y1); ctx.lineTo(x0, y1 - L); ctx.stroke(); } ctx.restore();
  }
  drawPopup() {
    const p = this.popup; if (!p) return;
    const c = this.cur || { x: VW / 2, y: VH / 2, w: 0, h: 0 };
    ctx.font = font(10); const rh = onTouch() ? 25 : 16, w = Math.max(...p.opts.map(o => ctx.measureText(o[0]).width)) + 34, h = p.opts.length * rh + 10;
    const x = clamp(c.x + c.w + 6, 8, VW - w - 8), y = clamp(c.y, 32, VH - h - 8);
    uiPanel(x, y, w, h, null);
    p.rects = [];
    p.opts.forEach((o, i) => {
      const yy = y + 6 + i * rh, sel = i === p.i;
      if (sel) rowStroke(x, yy - 1.6, w, rh + .4, '#9c2c1e');
      text(o[0], x + 17, yy + 1 + (rh - 16) / 2, { size: 10, color: sel ? '#fff0d2' : UIC.txt, raw: sel });
      p.rects.push({ x, y: yy - 1, w, h: rh });
    });
  }
  draw() {
    this.hits = [];
    const open = easeOut(this.t / 0.22), cl = this.closing ? 1 - this.closing / 0.16 : 1, k = open * cl;
    // the renderer blurs the world itself (pp.pause)
    ctx.fillStyle = `rgba(7,6,9,${.46 * k})`; ctx.fillRect(-OX, -OY, VW + 2 * OX, VH + 2 * OY);
    ctx.save();
    ctx.globalAlpha = k; ctx.translate(0, (1 - k) * -8);
    this.drawTabs();
    const tk = easeOut(this.tt);
    this.ox = (1 - tk) * 16 * this.tdir;
    ctx.save(); ctx.translate(this.ox, 0); ctx.globalAlpha = k * (0.25 + 0.75 * tk);
    this.tgt = null;
    onPaper(() => this['d_' + INV_TABS[this.tab][0]]());
    if (!this.tgt) this.cur = null;
    ctx.restore();
    if (this.tt > 0.6) this.drawCursor();
    onPaper(() => this.drawPopup());
    if (this.msg) {
      const a = Math.min(1, this.msg.t * 3);
      ctx.globalAlpha = k * a; ctx.font = font(10, true);
      const w = ctx.measureText(this.msg.s).width + 26, x = VW / 2 - w / 2, y = VH - 30;
      onPaper(() => { uiPanel(x, y, w, 20, null); text(this.msg.s, VW / 2, y + 4, { size: 10, bold: true, align: 'center', color: this.msg.col }); });
    }
    ctx.restore();
    this.ox = 0;
  }
}

/* the small red seal that says: there are points to spend */
function ptsSeal(x, y, r, t) { const k = 1 + Math.sin(t * 4) * .07; ctx.save(); ctx.fillStyle = '#c23a26'; ctx.strokeStyle = 'rgba(20,10,8,.7)'; ctx.lineWidth = .8; ctx.beginPath(); ctx.arc(x, y, r * k, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); text(String(P.pts), x, y - r * .78, { size: r * 1.45, bold: true, align: 'center', color: '#fff2d6', shadow: false }); }
async function openMenu(tab) { await UI.push(new PauseScreen(tab)); }

/* fingers in the menu. Where a page can scroll, a tap counts when the finger is lifted, and only if it has not moved */
let IDR = null; const uiPos = e => [(e.clientX * UIR - OX) / SCALE, (e.clientY * UIR - OY) / SCALE];
cv.addEventListener('pointerdown', e => {
  const top = UI.top(); if (!(top instanceof PauseScreen)) return; const [x, y] = uiPos(e);
  if (!top.scrolls(y)) { top.tap(x, y); return; } top.sv = 0; IDR = { id: e.pointerId, top, x, y, ly: y, lt: performance.now(), v: 0, on: 0, sl: top.slider(x, y) };
});
cv.addEventListener('pointermove', e => {
  const D = IDR; if (!D || e.pointerId !== D.id) return; if (UI.top() !== D.top) { IDR = null; return; } const [x, y] = uiPos(e), now = performance.now();
  if (!D.on) { if (D.sl && Math.abs(x - D.x) > 4 && Math.abs(x - D.x) > Math.abs(y - D.y)) D.on = 2; else if (Math.abs(y - D.y) > 5) { D.on = 1; D.ly = y; } else return; }
  if (D.on === 2) { D.sl[4](x); return; } const d = D.ly - y, dt = Math.max(1, now - D.lt) / 1000; D.top.scrollBy(d); D.v = D.v * .5 + d / dt * .5; D.ly = y; D.lt = now;
});
for (const k of ['pointerup', 'pointercancel']) cv.addEventListener(k, e => { const D = IDR; if (!D || e.pointerId !== D.id) return; IDR = null; if (UI.top() !== D.top) return; if (!D.on) { if (k === 'pointerup') D.top.tap(D.x, D.y); } else if (D.on === 1 && performance.now() - D.lt < 60) D.top.sv = clamp(D.v, -900, 900); });

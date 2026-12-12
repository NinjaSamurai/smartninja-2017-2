'use strict';
/* ===== UI: widgets, dialogue, menus, shops ===== */
const UI = {
  stack: [],
  push(w) { Input.clear(); this.stack.push(w); return w.promise; },
  top() { return this.stack[this.stack.length - 1]; },
  remove(w) { const i = this.stack.indexOf(w); if (i >= 0) this.stack.splice(i, 1); },
};
class Widget {
  constructor() { this.promise = new Promise(r => (this._res = r)); this.passive = false; }
  finish(v) { UI.remove(this); Input.clear(); this._res(v); }
  update() {} draw() {}
}

const Timers = {
  list: [],
  wait(s) { return new Promise(r => this.list.push({ t: s, r })); },
  update(dt) { for (const t of this.list) t.t -= dt; const done = this.list.filter(t => t.t <= 0); this.list = this.list.filter(t => t.t > 0); done.forEach(t => t.r()); },
};
const wait = s => Timers.wait(s);

const Fade = {
  a: 0, target: 0, speed: 2, res: null, col: '#000',
  to(a, dur = 0.5, col) { if (col) this.col = col; this.target = a; this.speed = Math.abs(a - this.a) / Math.max(0.01, dur);
    return new Promise(r => { if (this.a === a) { r(); return; } this.res = r; }); },
  update(dt) { if (this.a !== this.target) { const d = this.speed * dt; this.a = this.a < this.target ? Math.min(this.target, this.a + d) : Math.max(this.target, this.a - d); if (this.a === this.target && this.res) { const r = this.res; this.res = null; r(); } } },
  draw() { if (this.a > 0) { ctx.globalAlpha = this.a; ctx.fillStyle = this.col; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; } },
};
const fadeOut = (d = 0.5, c) => Fade.to(1, d, c || '#000');
const fadeIn = (d = 0.5) => Fade.to(0, d);
const Flash = { a: 0, col: '#fff', go(col, a = 0.8) { this.col = col; this.a = a * (OPT.flash ? 0.22 : 1); }, update(dt) { this.a = Math.max(0, this.a - dt * 2.5); }, draw() { if (this.a > 0) { ctx.globalAlpha = this.a; ctx.fillStyle = this.col; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; } } };
const Shake = { t: 0, mag: 0, off_: (() => { try { return localStorage.getItem('kagenuma_shake') === '0'; } catch (e) { return false; } })(),
  go(t = 0.3, m = 4) { if (this.off_) return; this.t = t; this.mag = m; }, update(dt) { this.t = Math.max(0, this.t - dt); }, off() { return this.t > 0 ? [R.f(-1, 1) * this.mag, R.f(-1, 1) * this.mag] : [0, 0]; } };

const Toasts = {
  list: [],
  add(s, col) { this.list.push({ s, t: 0, col }); if (this.list.length > 4) this.list.shift(); },
  update(dt) { for (const t of this.list) t.t += dt; this.list = this.list.filter(t => t.t < 2.6); },
  draw() {
    this.list.forEach((t, i) => {
      const a = Math.min(1, t.t * 5, (2.6 - t.t) * 2);
      ctx.globalAlpha = a; ctx.font = font(11);
      const w = ctx.measureText(t.s).width + 20;
      drawWin(VW / 2 - w / 2, 8 + i * 22, w, 19, 0.9);
      text(t.s, VW / 2, 12 + i * 22, { align: 'center', color: t.col || '#f0e2b0' });
      ctx.globalAlpha = 1;
    });
  },
};
const toast = (s, c) => Toasts.add(s, c);

/* ----- Dialogue ----- */
const NAMECOL = { Ren: '#9fbaf0', Gonbei: '#d8c090', Yuki: '#f09aaa', Tsubaki: '#f09aaa', Sota: '#a0d8f0', Gensai: '#e06060', Hanzaki: '#c0a0a0', 'Masked Woman': '#f09aaa', 'Tōzō': '#e0a060', Sakichi: '#b8e0a0', Mizuno: '#c0c8f0' };
const PORTRAIT = { Ren: () => renKey(), Gonbei: 'gonbei', Yuki: 'yuki', Tsubaki: 'yuki_mask', 'Masked Woman': 'yuki_mask', Sota: 'sota', Gensai: 'gensai', Hanzaki: 'hanzaki', 'Tōzō': 'tozo',
  Sakichi: 'informant', Mizuno: 'magistrate', Priest: 'priest', 'Wandering Monk': 'monk_npc', Pilgrim: 'monk_npc', Blacksmith: 'smith', 'Old Woman': 'oldwoman', 'Herb Gatherer': 'oldwoman',
  Woodcutter: 'villager', Refugee: 'woman', Tadashi: 'villager2', Man: 'villager2', Kota: 'child', Child: 'child', 'Crow Assassin': 'crow2', 'Crow Scout': 'crow', Looter: 'looter', Bandit: 'bandit',
  'Gate Guard': 'gate_guard', Ashigaru: 'ashigaru', Merchant: 'merchant', 'Drunk Rōnin': 'ronin', Prisoner: 'villager', Innkeeper: 'innkeep', Shopkeeper: 'merchant', Townswoman: 'woman2', Kuro: 'kuro' };
const BBOX = new WeakMap();
function sprBBox(c) {
  let b = BBOX.get(c); if (b) return b;
  const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let x0 = c.width, y0 = c.height, x1 = -1, y1 = -1;
  for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3] > 40) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  b = x1 < 0 ? { x: 0, y: 0, w: c.width, h: c.height } : { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
  BBOX.set(c, b); return b;
}
class Dialog extends Widget {
  constructor(name, txt, o = {}) {
    super(); this.name = name; this.think = !!o.think; this.t = 0;
    const pk = name && PORTRAIT[name]; this.por = pk ? (typeof pk === 'function' ? pk() : pk) : null;
    this.italic = this.think || !name;
    this.sz = OPT.text ? 14 : 12; this.lh = OPT.text ? 20 : 18;
    const lines = wrap(txt, VW - 24 - 30 - (this.por ? 60 : 0), this.sz, false, this.italic);
    this.pages = []; for (let i = 0; i < lines.length; i += 3) this.pages.push(lines.slice(i, i + 3));
    this.pi = 0; this.ch = 0; this.tk = 0;
  }
  total() { return this.pages[this.pi].join('').length; }
  update(dt) {
    this.t += dt;
    if (this.ch < this.total()) {
      this.ch += dt * (this.italic ? 48 : 58); this.tk += dt;
      if (this.tk > 0.07) { this.tk = 0; if (this.name && !this.think) Snd.tone(this.name === 'Ren' ? 520 : (NAMECOL[this.name] ? 640 : 580), 0.02, { type: 'triangle', v: 0.022 }); }
      if (Input.take('ok') || Input.take('cancel')) this.ch = this.total();
    } else if (Input.take('ok') || Input.take('cancel')) {
      this.pi++; Snd.sfx('cursor');
      if (this.pi >= this.pages.length) this.finish(); else this.ch = 0;
    }
  }
  draw() {
    const k = Math.min(1, this.t * 7), x = 12, h = 74, w = VW - 24, y = VH - h - 8 + (1 - k) * 6;
    ctx.save(); ctx.globalAlpha *= k;
    drawWin(x, y, w, h, 0.95);
    let tx = x + 15;
    if (this.por) {
      const px = x + 8, py = y + 8, ps = 58;
      const g = ctx.createRadialGradient(px + ps / 2, py + ps * 0.4, 4, px + ps / 2, py + ps / 2, ps * 0.75);
      g.addColorStop(0, 'rgba(90,100,170,.55)'); g.addColorStop(1, 'rgba(8,8,20,.95)');
      rrect(px, py, ps, ps, 3); ctx.fillStyle = g; ctx.fill();
      ctx.save(); rrect(px, py, ps, ps, 3); ctx.clip();
      const typing = this.ch < this.total() && !this.think;
      const kuro = this.por === 'kuro', fr = sprFrame(this.por, 'idle', kuro ? 'right' : 'down', typing ? Math.floor(this.t * 6) % 2 : 0), bb = sprBBox(fr);
      const cw = bb.w + 2, ch = kuro ? bb.h + 2 : Math.min(bb.h, Math.max(bb.w * 0.95, bb.h * 0.5)), sc = Math.max(1, (ps - 6) / Math.max(cw, ch));
      if (this.think) ctx.globalAlpha *= 0.75;
      const sm = ctx.imageSmoothingEnabled; ctx.imageSmoothingEnabled = false;
      ctx.drawImage(fr, bb.x - 1, bb.y - 1, cw, ch, Math.round(px + ps / 2 - cw * sc / 2), Math.round(py + ps - ch * sc + (kuro ? -6 : 2) + (typing ? Math.sin(this.t * 18) * 0.8 : 0)), cw * sc, ch * sc);
      ctx.imageSmoothingEnabled = sm;
      ctx.restore();
      ctx.strokeStyle = 'rgba(216,196,138,.6)'; ctx.lineWidth = 1; rrect(px + 0.5, py + 0.5, ps - 1, ps - 1, 3); ctx.stroke();
      tx = px + ps + 10;
    }
    if (this.name) {
      ctx.font = font(10, true); const label = this.think ? this.name + ' · thinking' : this.name, nw = ctx.measureText(label).width + 16;
      const nx = tx - 4, ny = y - 8;
      rrect(nx, ny, nw, 15, 3); ctx.fillStyle = '#0c0d1c'; ctx.fill(); ctx.strokeStyle = 'rgba(216,196,138,.8)'; ctx.stroke();
      text(label, nx + 8, ny + 2.5, { size: 10, bold: true, color: this.think ? '#9aa8c8' : (NAMECOL[this.name] || '#e8d8a8') });
    }
    let left = Math.floor(this.ch);
    const col = this.think ? '#b8c8ec' : this.name ? '#ece4d0' : '#d8cfbc';
    this.pages[this.pi].forEach((ln, i) => {
      const s = ln.slice(0, Math.max(0, left)); left -= ln.length;
      text(s, tx, y + (OPT.text ? 9 : 13) + i * this.lh, { size: this.sz, color: col, italic: this.italic });
    });
    if (this.ch >= this.total() && !this.noArrow) { const b = Math.sin(this.t * 6) * 1.5; ctx.fillStyle = '#e2c87a'; ctx.beginPath(); ctx.moveTo(x + w - 20, y + h - 15 + b); ctx.lineTo(x + w - 11, y + h - 15 + b); ctx.lineTo(x + w - 15.5, y + h - 10 + b); ctx.fill(); }
    ctx.restore();
  }
}
const think = txt => UI.push(new Dialog('Ren', txt, { think: true }));
const say = (name, txt) => { if (txt === undefined) { txt = name; name = null; } return UI.push(new Dialog(name, txt)); };

class ListMenu extends Widget {
  constructor(items, o = {}) {
    super(); this.items = items; this.o = o; this.i = clamp(o.index || 0, 0, Math.max(0, items.length - 1)); this.scroll = 0;
    this.rows = o.rows || Math.min(items.length, 9); this.lh = o.lh || 17;
    this.w = o.w || 150; this.h = this.rows * this.lh + 12 + (o.title ? 18 : 0);
    this.x = o.x != null ? o.x : VW - this.w - 12; this.y = o.y != null ? o.y : 190 - this.h - 6;
    while (this.items[this.i] && this.items[this.i].disabled && o.skipDisabled && this.i < items.length - 1) this.i++;
  }
  update() {
    const n = this.items.length; if (!n) { if (Input.take('cancel') || Input.take('ok')) this.finish(-1); return; }
    if (Input.take('up')) { this.i = (this.i + n - 1) % n; Snd.sfx('cursor'); this.o.onMove && this.o.onMove(this.i); }
    if (Input.take('down')) { this.i = (this.i + 1) % n; Snd.sfx('cursor'); this.o.onMove && this.o.onMove(this.i); }
    if (this.o.lr) { if (Input.take('left')) { this.finish({ lr: -1, i: this.i }); return; } if (Input.take('right')) { this.finish({ lr: 1, i: this.i }); return; } }
    if (this.i < this.scroll) this.scroll = this.i;
    if (this.i >= this.scroll + this.rows) this.scroll = this.i - this.rows + 1;
    if (Input.take('ok')) { if (this.items[this.i].disabled) { Snd.sfx('buzz'); } else { Snd.sfx('ok'); this.finish(this.i); } }
    else if ((this.o.cancel !== false) && (Input.take('cancel') || (this.o.menuCloses && Input.take('menu')))) { Snd.sfx('cancel'); this.finish(-1); }
  }
  draw() {
    const { x, y, w, h } = this;
    drawWin(x, y, w, h);
    let yy = y + 7;
    if (this.o.title) { text(this.o.title, x + 10, yy, { bold: true, color: '#d8c48a' }); yy += 18; }
    for (let r = 0; r < this.rows; r++) {
      const k = this.scroll + r, it = this.items[k]; if (!it) break;
      const sel = k === this.i && UI.top() === this;
      if (k === this.i) { ctx.fillStyle = sel ? 'rgba(184,167,122,.22)' : 'rgba(184,167,122,.1)'; ctx.fillRect(x + 5, yy - 1, w - 10, this.lh - 1); }
      if (sel) { ctx.fillStyle = '#e8d49a'; ctx.beginPath(); ctx.moveTo(x + 8, yy + 3); ctx.lineTo(x + 13, yy + 7); ctx.lineTo(x + 8, yy + 11); ctx.fill(); }
      let lx = x + 17; if (it.icon) { ctx.drawImage(it.icon, lx - 1, yy - 1); lx += 17; }
      text(it.label, lx, yy + 1, { color: it.disabled ? '#77706a' : (it.color || '#ece4d0') });
      if (it.right != null) text(String(it.right), x + w - 10, yy + 1, { align: 'right', color: it.disabled ? '#77706a' : '#c8bc98' });
      yy += this.lh;
    }
    if (this.scroll > 0) text('▲', x + w - 14, y + 2, { size: 8, color: '#b8a77a' });
    if (this.scroll + this.rows < this.items.length) text('▼', x + w - 14, y + h - 11, { size: 8, color: '#b8a77a' });
    if (this.o.desc) { const it = this.items[this.i]; if (it && it.desc) { drawWin(12, 216, VW - 24, 46); wrap(it.desc, VW - 50, 11).slice(0, 2).forEach((l, i) => text(l, 24, 223 + i * 16)); } }
    if (this.o.draw) this.o.draw(this);
  }
}
const menu = (items, o) => UI.push(new ListMenu(items, o));
async function ask(name, txt, options, o = {}) {
  const d = new Dialog(name, txt); d.ch = 9999; d.t = 1; d.noArrow = true; d.update = () => {};
  UI.stack.push(d);
  const r = await menu(options.map(s => ({ label: s })), Object.assign({ cancel: false, w: Math.max(90, ...options.map(s => { ctx.font = font(11); return ctx.measureText(s).width + 36; })) }, o));
  UI.remove(d);
  return r;
}

/* ----- Narration (full screen) ----- */
class Narration extends Widget {
  constructor(pages, o = {}) { super(); this.pages = pages; this.pi = 0; this.ch = 0; this.o = o; this.alpha = 0; this.sz = OPT.text ? 15 : 13; this.lines = wrap(pages[0], 380, this.sz); }
  update(dt) {
    this.alpha = Math.min(1, this.alpha + dt * 2);
    const tot = this.lines.join('').length;
    if (this.ch < tot) { this.ch += dt * 40; if (Input.take('ok') || Input.take('cancel')) this.ch = tot; }
    else if (Input.take('ok') || Input.take('cancel')) { this.pi++; Snd.sfx('cursor'); if (this.pi >= this.pages.length) this.finish(); else { this.ch = 0; this.lines = wrap(this.pages[this.pi], 380, this.sz); } }
  }
  draw() {
    ctx.globalAlpha = this.o.bgAlpha != null ? this.o.bgAlpha : this.alpha; ctx.fillStyle = '#050508'; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1;
    if (this.o.title) text(this.o.title, VW / 2, 34, { size: 13, align: 'center', color: '#a8946a', bold: true });
    let left = Math.floor(this.ch);
    const y0 = VH / 2 - this.lines.length * (this.sz + 9) / 2;
    this.lines.forEach((ln, i) => { const s = ln.slice(0, Math.max(0, left)); left -= ln.length; text(s, VW / 2, y0 + i * (this.sz + 9), { size: this.sz, align: 'center', color: '#e0d8c4' }); });
    if (this.ch >= this.lines.join('').length && Math.floor(G.time * 2) % 2 === 0) text('▼', VW / 2, VH - 30, { size: 9, align: 'center', color: '#8a7a5a' });
  }
}
const narrate = (pages, o) => UI.push(new Narration(Array.isArray(pages) ? pages : [pages], o));

class ChapterCard extends Widget {
  constructor(num, title) { super(); this.num = num; this.title = title; this.t = 0; }
  update(dt) { this.t += dt; if (this.t > 4.2 || (this.t > 0.8 && Input.take('ok'))) this.finish(); }
  draw() {
    ctx.fillStyle = '#050508'; ctx.fillRect(0, 0, VW, VH);
    const a = clamp(Math.min(this.t * 1.2, (4.2 - this.t) * 1.5), 0, 1);
    ctx.globalAlpha = a;
    text(this.num, VW / 2, 104, { size: 12, align: 'center', color: '#a8946a' });
    ctx.fillStyle = '#7a2020'; ctx.fillRect(VW / 2 - 60, 124, 120, 1);
    text(this.title, VW / 2, 134, { size: 20, align: 'center', color: '#efe6d0', bold: true });
    ctx.globalAlpha = 1;
  }
}
const chapter = (n, t) => { Snd.sfx('bell'); return UI.push(new ChapterCard(n, t)); };

/* ----- Inventory helpers ----- */
const count = id => G.inv[id] || 0;
const has = id => count(id) > 0;
function give(id, n = 1, silent) { G.inv[id] = count(id) + n; if (!silent) { toast('Obtained ' + ITEMS[id].name + (n > 1 ? ' ×' + n : '')); Snd.sfx('item'); } }
function takeItem(id, n = 1) { G.inv[id] = Math.max(0, count(id) - n); if (!G.inv[id]) delete G.inv[id]; }
function addGold(n) { G.gold += n; if (n > 0) { toast('Received ' + n + ' mon'); Snd.sfx('coin'); } }
const TYPE_ORDER = ['use', 'battle', 'weapon', 'armor', 'charm', 'key'];
function invList(filter) {
  return Object.keys(G.inv).filter(id => G.inv[id] > 0 && (!filter || filter(ITEMS[id]))).sort((a, b) => TYPE_ORDER.indexOf(ITEMS[a].type) - TYPE_ORDER.indexOf(ITEMS[b].type));
}

function fmtTime(t) { t = Math.floor(t); const h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60; return h + ':' + String(m).padStart(2, '0'); }

/* ----- Shops & inns ----- */
class GoldPanel extends Widget { draw() { drawWin(12, 8, 130, 24); text(G.gold + ' mon', 77, 13, { align: 'center', color: '#f0d070' }); } }
async function shop(stock, keeper) {
  const gp = new GoldPanel(); UI.stack.push(gp);
  try {
    while (true) {
      const c = await ask(keeper, 'What can I do for you?', ['Buy', 'Sell', 'Leave']);
      if (c === 2 || c < 0) { await say(keeper, 'Safe travels.'); return; }
      if (c === 0) {
        let idx = 0;
        while (true) {
          const list = stock.map(id => ({ id, icon: itemIcon(id), label: ITEMS[id].name, right: ITEMS[id].price, disabled: G.gold < ITEMS[id].price, desc: ITEMS[id].desc + '  (Owned: ' + (count(id) + Object.values(P.eq).filter(e => e === id).length) + ')' }));
          const i = await menu(list, { x: 150, y: 20, w: 230, rows: 8, title: 'Buy', desc: true, index: idx });
          if (i < 0) break; idx = i;
          const id = list[i].id; G.gold -= ITEMS[id].price; give(id, 1, true); Snd.sfx('coin'); toast('Bought ' + ITEMS[id].name);
        }
      } else {
        let idx = 0;
        while (true) {
          const ids = invList(it => it.type !== 'key' && it.price > 0);
          if (!ids.length) { await say(keeper, "You've nothing I can buy."); break; }
          const list = ids.map(id => ({ id, icon: itemIcon(id), label: ITEMS[id].name + ' ×' + count(id), right: Math.floor(ITEMS[id].price / 2), desc: ITEMS[id].desc }));
          const i = await menu(list, { x: 150, y: 20, w: 230, rows: 8, title: 'Sell', desc: true, index: Math.min(idx, list.length - 1) });
          if (i < 0) break; idx = i;
          const id = list[i].id; takeItem(id); G.gold += Math.floor(ITEMS[id].price / 2); Snd.sfx('coin');
        }
      }
    }
  } finally { UI.remove(gp); }
}
async function inn(price, keeper) {
  const c = await ask(keeper, 'A warm bath, a hot meal and a quiet room — ' + price + ' mon for the night.', ['Stay (' + price + ' mon)', 'No thanks']);
  if (c !== 0) { await say(keeper, 'Come back any time.'); return; }
  if (G.gold < price) { await say(keeper, "I'm sorry, you don't have enough."); return; }
  G.gold -= price;
  await fadeOut(0.8); Music.stop(); Snd.sfx('bell');
  P.hp = maxHP(); P.ki = maxKi();
  await wait(1.2); Music.play(G.map.music); await fadeIn(0.8);
  await say(keeper, 'Good morning. You look rested.');
  await savePrompt();
}
async function savePrompt() {
  const c = await ask(null, 'Record your journey?', ['Save', 'Not now']);
  if (c === 0) { saveGame(); toast('Your journey has been recorded.'); Snd.sfx('ok'); }
}

/* ----- quests ----- */
function questStart(id) { if (G.flags['q_' + id]) return; G.flags['q_' + id] = 1; Snd.sfx('item'); banner('New side quest: ' + QUESTS[id].name, '#f0d070'); }
function questStage(id, st) { G.flags['q_' + id] = st; if (st === 3) { Snd.sfx('chime'); banner('Quest complete: ' + QUESTS[id].name, '#a0e0a0'); } }
const qst = id => G.flags['q_' + id] || 0;

/* ----- item get presentation ----- */
async function itemGet(id, n = 1, extra) {
  const p = G.pl; give(id, n, true);
  p.state = 'lift'; p.anim = 'lift'; p.liftItem = id; p.dir = 'down';
  Snd.sfx('fanfare'); await wait(1.0);
  await say('You got ' + ITEMS[id].name + (n > 1 ? ' ×' + n : '') + '!' + (extra ? '  ' + extra : ''));
  p.liftItem = null; p.state = 'normal'; p.anim = 'idle';
}

/* ----- technique wheel ----- */
function wheelOptions() {
  const o = [];
  for (const id of P.skills) if (id !== 'shuriken') o.push({ id, name: SKILLS[id].name, glyph: GLYPH[id] || '?', info: SKILLS[id].ki + ' Ki', desc: SKILLS[id].desc, disabled: false });
  for (const id in TOOLS) if (count(id) > 0) o.push({ id, name: TOOLS[id].name, glyph: TOOLS[id].glyph, info: '×' + count(id), desc: TOOLS[id].desc, tool: true });
  for (const id of ['onigiri', 'salve', 'hyorogan', 'tonic', 'gedoku', 'eyewash']) if (count(id) > 0) o.push({ id, name: ITEMS[id].name, glyph: '', info: '×' + count(id), desc: ITEMS[id].desc, tool: true });
  return o;
}
class TechWheel extends Widget {
  constructor() { super(); this.opts = wheelOptions(); this.i = Math.max(0, this.opts.findIndex(o => o.id === P.active)); this.t = 0; }
  pos(i) { const n = this.opts.length, a = -Math.PI / 2 + i / n * Math.PI * 2, r = n > 6 ? 78 : 66; return [VW / 2 + Math.cos(a) * r * 1.25, VH / 2 + 4 + Math.sin(a) * r]; }
  update(dt) {
    this.t += dt; const n = this.opts.length;
    if (!n) { if (Input.take('ok') || Input.take('cancel') || Input.take('wheel') || Input.take('tabL') || Input.take('tabR') || Input.take('menu')) this.finish(); return; }
    const [ax, ay] = Input.axis();
    if (Math.hypot(ax, ay) > 0.5) { let idx = Math.round((Math.atan2(ay, ax) + Math.PI / 2) / (Math.PI * 2) * n); idx = ((idx % n) + n) % n; if (idx !== this.i) { this.i = idx; Snd.sfx('cursor'); } }
    if (Input.take('ok') || Input.take('wheel') || Input.take('tabL') || Input.take('tabR') || Input.take('tech')) this.choose();
    else if (Input.take('cancel') || Input.take('menu')) { Snd.sfx('cancel'); this.finish(); }
  }
  choose(i) { if (i != null) this.i = i; const o = this.opts[this.i]; P.active = o.id; Snd.sfx('ok'); toast(o.name + ' set to T'); this.finish(); }
  tap(lx, ly) { let best = -1, bd = 26; this.opts.forEach((o, i) => { const [x, y] = this.pos(i); const d = Math.hypot(x - lx, y - ly); if (d < bd) { bd = d; best = i; } }); if (best >= 0) this.choose(best); else if (Math.hypot(lx - VW / 2, ly - VH / 2) > 140) this.finish(); }
  draw() {
    const k = Math.min(1, this.t * 6);
    ctx.fillStyle = 'rgba(4,4,12,' + 0.6 * k + ')'; ctx.fillRect(0, 0, VW, VH);
    if (!this.opts.length) { text('You know no techniques yet.', VW / 2, VH / 2 - 6, { size: 12, align: 'center' }); return; }
    ctx.strokeStyle = 'rgba(216,196,138,' + 0.5 * k + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(VW / 2, VH / 2 + 4, (this.opts.length > 6 ? 78 : 66) * 1.25, this.opts.length > 6 ? 78 : 66, 0, 0, Math.PI * 2); ctx.stroke();
    this.opts.forEach((o, i) => {
      const [x, y] = this.pos(i), sel = i === this.i, r = sel ? 17 : 13;
      ctx.fillStyle = sel ? 'rgba(120,30,30,.95)' : 'rgba(16,18,36,.92)'; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = sel ? '#f0d070' : (o.id === P.active ? '#c8a050' : '#6a5a40'); ctx.lineWidth = sel ? 2 : 1; ctx.stroke();
      if (o.tool) ctx.drawImage(itemIcon(o.id), Math.round(x - 8), Math.round(y - 9));
      else text(o.glyph, x, y - (sel ? 9 : 7), { size: sel ? 16 : 12, bold: true, align: 'center', color: sel ? '#fff0d0' : '#d8c8a0' });
      text(o.info, x, y + r + 1, { size: 8, align: 'center', color: o.tool ? '#f0d070' : '#8ac0f0' });
    });
    const o = this.opts[this.i];
    text(o.name, VW / 2, VH / 2 - 6, { size: 13, bold: true, align: 'center', color: '#f0e2b0' });
    wrap(o.desc, 150, 9).slice(0, 3).forEach((l, j) => text(l, VW / 2, VH / 2 + 10 + j * 11, { size: 9, align: 'center', color: '#c8bc98' }));
    text('Pick with the stick / arrows · A or W to set · B to close', VW / 2, VH - 16, { size: 9, align: 'center', color: '#8a8070' });
  }
}
cv.addEventListener('pointerdown', e => {
  const top = UI.top(); if (!(top instanceof TechWheel)) return;
  const d = window.devicePixelRatio || 1, lx = (e.clientX * d - OX) / SCALE, ly = (e.clientY * d - OY) / SCALE;
  top.tap(lx, ly);
});

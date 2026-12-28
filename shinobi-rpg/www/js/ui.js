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
const wait = s => Timers.wait(Read.on ? Math.min(s, .04) : s);

/* what has been read once may be passed over the next time: line by line, so that nothing new and no choice is ever lost.  1 = read, 2 = read, and something followed */
const Read = {
  m: (() => { try { return JSON.parse(localStorage.getItem('kagenuma_read') || '{}') || {}; } catch (e) { return {}; } })(), on: false, prev: null, tm: 0,
  key(s) { let h = 2166136261, g = 5381; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h = Math.imul(h ^ c, 16777619); g = Math.imul(g, 33) ^ c; } return (h >>> 0).toString(36) + ((g >>> 0) % 1296).toString(36); },
  open(s) { const k = this.key(s); if (this.prev && this.m[this.prev] === 1) { this.m[this.prev] = 2; this.save(); } this.prev = k; const v = this.m[k] || 0; if (!v) this.on = false; return [k, v]; },
  done(k) { if (!this.m[k]) { this.m[k] = 1; this.save(); } },
  save() { if (!this.tm) this.tm = setTimeout(() => this.write(), 600); },
  write() { clearTimeout(this.tm); this.tm = 0; try { localStorage.setItem('kagenuma_read', JSON.stringify(this.m)); } catch (e) {} },
  go(w) { this.on = true; Snd.sfx('page'); w.finish(); }, stop() { this.on = false; },
  box: null,
  mark(w, a) { // the word in the corner
    this.box = null; if (!w.canSkip() || this.on) return; const k = onTouch() ? '' : kn('menu'), x = VW - 14; ctx.save(); ctx.globalAlpha *= clamp((w.t || 0) * 4, 0, 1) * a; ctx.font = font(11, 0, 0, 'm'); const tw = ctx.measureText('Skip').width + 1.5; ctx.font = font(9, 1); const kw = k ? ctx.measureText(k).width + 12 : 0;
    inkStroke('stroke', x - tw - kw - 38, 7, tw + kw + 66, 21, INK, .84); uiTri(x - 9, 17.4, 4, 'r', VERM2); uiTri(x - 3, 17.4, 4, 'r', VERM2); text('Skip', x - 18, 10.4, { size: 11, fam: 'm', align: 'right', color: BONE, ls: .3 });
    if (k) { const kx = x - 24 - tw - kw; ctx.strokeStyle = 'rgba(236,226,203,.6)'; ctx.lineWidth = .7; rrect(kx, 11.2, kw - 2, 12.6, 3); ctx.stroke(); text(k, kx + kw / 2 - 1, 12.6, { size: 9, bold: true, align: 'center', color: '#d9c597' }); }
    ctx.restore(); this.box = [x - tw - kw - 46, 40];
  },
};

const Fade = {
  a: 0, target: 0, speed: 2, res: null, col: '#000',
  to(a, dur = 0.5, col) { if (col) this.col = col; this.target = a; this.speed = Math.abs(a - this.a) / Math.max(0.01, dur);
    if (Read.on) this.speed *= 4; return new Promise(r => { if (this.a === a) { r(); return; } this.res = r; }); },
  update(dt) { if (this.a !== this.target) { const d = this.speed * dt; this.a = this.a < this.target ? Math.min(this.target, this.a + d) : Math.max(this.target, this.a - d); if (this.a === this.target && this.res) { const r = this.res; this.res = null; r(); } } },
  draw() { if (this.a > 0) { ctx.globalAlpha = this.a; ctx.fillStyle = this.col; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; } },
};
const fadeOut = (d = 0.5, c) => Fade.to(1, d, c || '#000');
const fadeIn = (d = 0.5) => Fade.to(0, d);
const Flash = { a: 0, col: '#fff', go(col, a = 0.8) { this.col = col; this.a = a * (OPT.flash ? 0.15 : 0.4); }, update(dt) { this.a = Math.max(0, this.a - dt * 2.5); }, draw() { if (this.a > 0) { ctx.globalAlpha = this.a; ctx.fillStyle = this.col; ctx.fillRect(0, 0, VW, VH); ctx.globalAlpha = 1; } } };
const Shake = { t: 0, mag: 0, off_: (() => { try { return localStorage.getItem('kagenuma_shake') === '0'; } catch (e) { return false; } })(),
  go(t = 0.3, m = 4) { if (this.off_) return; this.t = t; this.mag = m; }, update(dt) { this.t = Math.max(0, this.t - dt); }, off() { return this.t > 0 ? [R.f(-1, 1) * this.mag, R.f(-1, 1) * this.mag] : [0, 0]; } };

const Toasts = {
  list: [],
  add(s, col) { this.list.push({ s, t: 0, col }); if (this.list.length > 5) this.list.shift(); },
  update(dt) { for (const t of this.list) { t.held = t.t < .1 && this.hold(t); if (!t.held) t.t += dt; } this.list = this.list.filter(t => t.t < 2.6); },
  // in the field they stand small at the left under the bars, and what was found waits until the fight is over
  hold(t) { return /^(Found|Received|Obtained|Noted)/.test(t.s) && !UI.stack.length && (G.inFight || (G.ents || []).some(e => !e.dead && inCombat(e))); },
  draw() {
    if (G.mode === 'map' && !UI.stack.some(w => w instanceof PauseScreen)) {
      let n = 0; const y0 = UI.stack.some(w => w instanceof GoldPanel) ? 36 : G.busy && !G.inFight ? 9 : (HUD.bot || 44) + 5; for (const t of this.list) { if (t.held) continue; const a = Math.min(1, t.t * 5, (2.6 - t.t) * 2), y = y0 + n++ * 15.5; ctx.save(); ctx.globalAlpha = clamp(a, 0, 1); ctx.font = font(9.8); const w = ctx.measureText(t.s).width, ts = [.82, 1, 1.2][OPT.tsize], X = onTouch() && y + 14 > VH * (1 - .575 * ts) && y < VH * (1 - .44 * ts) ? 60 : 0;      // never under the Sneak button
        inkStroke('stroke2', X + 4, y - 2.4, w + 26, 15.4, INK, .74, .25 + t.t * 5); text(t.s, X + 12, y, { size: 9.8, color: t.col || BONE }); ctx.restore(); }
      return;
    }
    this.list.forEach((t, i) => {
      const a = Math.min(1, t.t * 5, (2.6 - t.t) * 2), y = 12 + i * 19; ctx.save(); ctx.globalAlpha = a; ctx.font = font(11);
      const w = ctx.measureText(t.s).width; inkStroke('stroke', VW / 2 - w / 2 - 22, y - 5, w + 64, 24, INK, .82, 0.25 + t.t * 5);
      text(t.s, VW / 2, y + (1 - Math.min(1, t.t * 6)) * 3, { align: 'center', color: t.col || BONE }); ctx.restore();
    });
  },
};
const toast = (s, c) => Toasts.add(s, c);

/* ----- Dialogue ----- */
const NAMECOL = { Ren: '#9fbaf0', Gonbei: '#f0dcae', Yuki: '#f09aaa', Tsubaki: '#f09aaa', Sota: '#a0d8f0', Gensai: '#e06060', Hanzaki: '#c0a0a0', 'Masked Woman': '#f09aaa', 'Tōzō': '#ffc684', Sakichi: '#b8e0a0', Mizuno: '#c0c8f0' };
const PORTRAIT = { Ren: () => renKey(), Gonbei: 'gonbei', Yuki: 'yuki', Tsubaki: 'yuki_mask', 'Masked Woman': 'yuki_mask', Sota: 'sota', Gensai: 'gensai', Hanzaki: 'hanzaki', 'Tōzō': 'tozo',
  Sakichi: 'informant', Mizuno: 'magistrate', Priest: 'priest', 'Wandering Monk': 'monk_npc', Pilgrim: 'monk_npc', Blacksmith: 'smith', 'Old Woman': 'oldwoman', 'Herb Gatherer': 'oldwoman',
  Woodcutter: 'villager', Refugee: 'haru', Tadashi: 'villager2', Man: 'villager2', Kota: 'child', Child: 'child', 'Crow Assassin': 'crow2', 'Crow Scout': 'crow', Looter: 'looter', Bandit: 'bandit',
  'Gate Guard': 'gate_guard', Ashigaru: 'ashigaru', Porter: 'villager', Seller: 'oldwoman', Maid: 'woman', Reaper: 'haru', Merchant: 'merchant', 'Drunk Rōnin': 'ronin', Prisoner: 'villager', Innkeeper: 'innkeep', Shopkeeper: 'merchant', Townswoman: 'woman', Kuro: 'kuro' };
class Dialog extends Widget {
  constructor(name, txt, o = {}) {
    super(); this.name = name; this.think = !!o.think; this.t = 0;
    const pk = name && PORTRAIT[name]; this.por = pk ? (typeof pk === 'function' ? pk() : pk) : null; { const n = typeof G !== 'undefined' && G.talkN; if (n && n.as === name && Skin.por[n.spr]) this.por = n.spr; } this.pimg = this.por ? Skin.por[name === 'Ren' ? 'ren' : this.por] : null;
    this.italic = this.think || !name; this.sz = OPT.text ? 15 : 13; this.lh = OPT.text ? 19.5 : 17.5; this.wide = Math.min(VW - 48, 500);
    const tw = this.pimg ? this.wide - 104 : this.wide - 40, lines = wrap(txt, tw, this.sz, false, this.italic);
    this.pages = []; for (let i = 0; i < lines.length; i += 3) this.pages.push(lines.slice(i, i + 3));
    [this.rk, this.seen] = Read.open((name || '') + '|' + txt); this.pi = 0; this.ch = 0; this.tk = 0; if (!Read.on) this.heard(txt); const prev = UI.lastDlg; this.same = prev && prev.name === name && G.time - prev.time < 0.35; this.cont = prev && G.time - prev.time < 0.35;
  }
  /* what the narrator says one can hear, one hears; and a line that begins with a silence begins with a breath */
  heard(t) {
    if (this.think) return; const s = this.name ? (/^\.\.\./.test(t) && Math.random() < .45 && !/Kuro|Tsubaki|Yuki|Maid|Girl|Boy|Child|Haru|Kota|Sota/.test(this.name) ? 'sigh' : null)
      : /\bcough/i.test(t) ? 'cough' : /\bhe laughs|the man laughs|laughs once/i.test(t) ? 'chuckle' : /\bshe laughs|children laugh|giggl/i.test(t) ? 'giggle' : /\b(sighs|breathes out)\b/i.test(t) ? 'sigh' : /\bcrows?\b.*(call|caw|answer|scream)|answers but the crows/i.test(t) ? 'crow' : /\bthunder/i.test(t) ? 'thunder' : /\bbell (rings|answers|sounds)/i.test(t) ? 'bellSmall' : null;
    if (s) Snd.sfx(s, { t: this.name ? .02 : .45, v: s === 'thunder' ? .5 : .7, pan: .12, late: 1 });
  }
  canSkip() { return this.seen === 2 && !this.noArrow && UI.top() === this; }
  finish(v) { Read.done(this.rk); Snd.stop(this.bv, .06); UI.lastDlg = { name: this.name, time: G.time }; super.finish(v); }
  total() { return this.pages[this.pi].join('').length; }
  update(dt) {
    this.t += dt; if (Read.on && this.seen) { this.finish(); return; } if (this.canSkip() && Input.take('menu')) { Read.go(this); return; }
    if (this.ch < this.total()) {
      this.ch += dt * (this.italic ? 48 : 58); this.tk += dt;
      if (this.tk > (this.tn || .05)) { this.tk = 0; this.tn = .17 + Math.random() * .2; this.bv = Snd.sfx('brush', { v: this.think || !this.name ? .9 : 1.35, r: this.name === 'Ren' ? .94 : 1 }); }   // the page is written while it is read
      if (Input.take('ok') || Input.take('cancel')) this.ch = this.total(); if (this.ch >= this.total()) Snd.stop(this.bv, .09);
    } else if (Input.take('ok') || Input.take('cancel')) {
      this.pi++; Snd.sfx('cursor');
      if (this.pi >= this.pages.length) this.finish(); else this.ch = 0;
    }
  }
  draw() {
    if (Read.on && this.seen) return; const k = this.cont ? 1 : easeOut(this.t / .24), kp = this.same ? 1 : easeOut(this.t / .28), h = 84, y = VH - h, x0 = (VW - this.wide) / 2;
    ctx.save(); ctx.globalAlpha *= k;
    inkImg('ground', -OX / SCALE - 2, y - 44 + (1 - k) * 14, VW + 2 * OX / SCALE + 4, h + 56, INK, .95); if (this.name) { const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(8,7,10,.62)'); g.addColorStop(.5, 'rgba(8,7,10,.34)'); g.addColorStop(1, 'rgba(8,7,10,0)'); ctx.save(); ctx.translate(x0 + 48, y + 9); ctx.scale(118, 24); ctx.fillStyle = g; ctx.fillRect(-1, -1, 2, 2); ctx.restore(); }
    let tx = x0 + 20; const n = this.pages[this.pi].length, ty0 = y + (this.name ? 21 : 13 + (3 - n) * 4);
    if (this.pimg) {
      const pw = 86, ph = pw * 7 / 6, px = x0 - 6, py = VH - ph - 7; ctx.save(); ctx.globalAlpha *= kp * (this.think ? .78 : 1); ctx.translate(px + pw / 2, py + ph / 2 + (1 - kp) * 8); ctx.rotate(-.022);
      ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 5 * SCALE; ctx.shadowOffsetY = 1.5 * SCALE; ctx.drawImage(this.pimg, -pw / 2, -ph / 2, pw, ph); ctx.restore(); tx = px + pw + 16;
    }
    if (this.name) {
      const col = this.think ? '#a9b7c9' : (NAMECOL[this.name] || '#e4cf9c'); text(this.name, tx, y + 1, { size: 12.5, fam: 'm', color: col, ls: .5 }); ctx.font = font(12.5, 0, 0, 'm'); const nw = ctx.measureText(this.name).width + this.name.length * .5;
      inkStroke('line', tx - 1, y + 14.6, nw + 46, 2.6, this.think ? '#7f90a8' : VERM, .95, this.same ? 1 : (this.t - .05) * 4);
    }
    let left = Math.floor(this.ch); const col = this.think ? '#c3cfe0' : this.name ? BONE : '#d9cdb2';
    this.pages[this.pi].forEach((ln, i) => { const s = ln.slice(0, Math.max(0, left)); left -= ln.length; text(s, tx, ty0 + i * this.lh, { size: this.sz, color: col, italic: this.italic }); });
    if (this.ch >= this.total() && !this.noArrow) { const b = Math.sin(this.t * 5) * 1.2; uiTri(x0 + this.wide - 4, VH - 13 + b, 4, 'd', VERM2); }
    Read.mark(this, 1); ctx.restore();
  }
}
const think = txt => UI.push(new Dialog('Ren', txt, { think: true }));
const say = (name, txt) => { if (txt === undefined) { txt = name; name = null; } return UI.push(new Dialog(name, txt)); };

class ListMenu extends Widget {
  constructor(items, o = {}) {
    super(); this.items = items; this.o = o; this.i = clamp(o.index || 0, 0, Math.max(0, items.length - 1)); this.scroll = 0;
    this.rows = o.rows || Math.min(items.length, 9); this.lh = o.lh || 18;
    // rows as tall as a fingertip, as far as the screen allows
    if (onTouch() && !o.bare) { const room = (o.desc ? 196 : 168) - (o.y != null ? o.y : 4) - 12 - (o.title ? 18 : 0), n = Math.min(this.rows, Math.floor(room / 23)); if (n < this.rows && this.rows * 21 > room) this.rows = n; this.lh = clamp(room / this.rows, this.lh, 25); }
    this.w = o.w || 150; this.h = this.rows * this.lh + 12 + (o.title ? 18 : 0);
    this.x = o.x != null ? o.x : VW - this.w - 12; this.y = o.y != null ? o.y : 172 - this.h;
    while (this.items[this.i] && this.items[this.i].disabled && o.skipDisabled && this.i < items.length - 1) this.i++;
  }
  update() {
    const n = this.items.length; if (!n) { if (Input.take('cancel') || Input.take('ok')) this.finish(-1); return; }
    if (Input.take('up')) { this.i = (this.i + n - 1) % n; Snd.sfx('cursor'); this.o.onMove && this.o.onMove(this.i); }
    if (Input.take('down')) { this.i = (this.i + 1) % n; Snd.sfx('cursor'); this.o.onMove && this.o.onMove(this.i); }
    if (this.o.lr) { if (Input.take('left')) { this.finish({ lr: -1, i: this.i }); return; } if (Input.take('right')) { this.finish({ lr: 1, i: this.i }); return; } }
    if (this.i < this.scroll) this.scroll = this.i;
    if (this.i >= this.scroll + this.rows) this.scroll = this.i - this.rows + 1;
    if (this.t0 && G.time - this.t0 < .25) { Input.take('ok'); return; }      // whoever is still tapping through the talk has not read the question yet
    if (Input.take('ok')) { if (this.o.pick) this.o.pick(this.i, this); else if (this.items[this.i].disabled) { Snd.sfx('buzz'); } else { Snd.sfx('ok'); this.finish(this.i); } }
    else if ((this.o.cancel !== false) && (Input.take('cancel') || (this.o.menuCloses && Input.take('menu')))) { Snd.sfx('cancel'); this.finish(-1); }
  }
  draw() {
    const { x, y, w, h } = this, lh = this.lh; this.t0 = this.t0 || G.time; const k = easeOut((G.time - this.t0) / .16); ctx.save(); ctx.globalAlpha *= k;
    const op = ONPAPER; if (!this.o.bare) { ONPAPER = true; washi(x, y, w, h); }
    let yy = y + 7;
    if (this.o.title) { text(this.o.title, x + 12, yy - 1, { size: 12, fam: 'm', color: GOLDT, ls: .5 }); yy += 18; }
    for (let r = 0; r < this.rows; r++) {
      const q = this.scroll + r, it = this.items[q]; if (!it) break; const on = q === this.i, sel = on && UI.top() === this, ctr = this.o.bare;
      if (on) { if (this.li !== this.i) { this.li = this.i; this.lt = G.time; } const f = clamp((G.time - this.lt) * 7, .3, 1); ctr ? inkStroke('stroke', x + w * .06, yy - 3.5, w * 1.0, lh + 3, sel ? VERM : '#5a2a24', .88, f) : rowStroke(x, yy - 2.4, w, lh + 1.6, sel ? '#9c2c1e' : '#7a5a48', .95, f); }
      let lx = x + 13; if (it.icon) { ctx.drawImage(it.icon, lx - 5, yy - 1.5, lh + .5, lh + .5); lx += lh + .5; } const ty = yy + Math.max(0, (lh - 18) / 2);
      const c = it.dim && on ? '#e8b9a6' : it.disabled || it.dim ? '#77706a' : (it.color || (on ? '#fff3d8' : BONE));
      if (ctr) text(it.label + (it.right != null ? '  ·  ' + it.right : ''), x + w / 2, yy + .5, { size: 13, align: 'center', color: c, ls: .4 });
      else { text(it.label, lx, ty + 1, { size: 11.5, color: c, raw: on }); if (it.right != null) text(String(it.right), x + w - 11, ty + 1, { size: 11.5, align: 'right', color: it.dim ? (on ? '#f0a890' : '#a8563e') : on ? '#ffe2a6' : it.disabled ? '#77706a' : GOLDT, raw: on }); }
      yy += lh;
    }
    if (this.scroll > 0) uiTri(x + w - 9, y + 7, 3, 'u'); if (this.scroll + this.rows < this.items.length) uiTri(x + w - 9, y + h - 7, 3, 'd');
    if (this.o.desc) { const it = this.items[this.i]; if (it && it.desc) { ONPAPER = true; washi(12, 216, VW - 24, 46); wrap(it.desc, VW - 54, 11.5).slice(0, 2).forEach((l, i) => text(l, 26, 222.5 + i * 16, { size: 11.5 })); } }
    if (this.o.foot && UI.top() === this && this.o.foot(this)) { const s = this.o.foot(this), op2 = ONPAPER; ONPAPER = false; ctx.font = font(10); const fw = ctx.measureText(s).width; inkStroke('stroke', x + w / 2 - fw / 2 - 16, y + h + 5, fw + 48, 19, INK, .78); text(s, x + w / 2, y + h + 8.5, { size: 10, align: 'center', color: GOLDT }); ONPAPER = op2; }
    ONPAPER = op; if (this.o.draw) this.o.draw(this); ctx.restore();
  }
}
const menu = (items, o) => { Read.stop(); return UI.push(new ListMenu(items, o)); };
/* o.two: for a step that cannot be taken back, the first tap only marks the answer */
async function ask(name, txt, options, o = {}) {
  if (o.two) o = Object.assign({ once: 1, foot: L => onTouch() ? (L.armed != null ? 'Tap again to decide' : 'This cannot be undone') : '' }, o);
  const d = new Dialog(name, txt); d.ch = 9999; d.t = 1; d.noArrow = true; d.update = () => {};
  UI.stack.push(d);
  const r = await menu(options.map(s => ({ label: s })), Object.assign({ cancel: false, w: Math.max(90, ...options.map(s => { ctx.font = font(11.5); return ctx.measureText(s).width + 32; })) }, o));
  UI.remove(d);
  return r;
}

/* ----- Narration (full screen) ----- */
class Narration extends Widget {
  constructor(pages, o = {}) { super(); [this.rk, this.seen] = Read.open('#' + pages.join('|')); this.t = 0; this.pages = pages; this.pi = 0; this.ch = 0; this.o = o; this.alpha = 0; this.sz = OPT.text ? 16 : 14; this.lines = wrap(pages[0], 380, this.sz); }
  canSkip() { return this.seen && (this.seen === 2 || this.pi < this.pages.length - 1) && UI.top() === this; }
  finish(v) { Read.done(this.rk); super.finish(v); }
  update(dt) {
    this.t += dt; if (Read.on && this.seen) { this.finish(); return; } if (this.canSkip() && Input.take('menu')) { Read.go(this); return; }
    this.alpha = Math.min(1, this.alpha + dt * 2);
    const tot = this.lines.join('').length;
    if (this.ch < tot) { this.ch += dt * 40; if (Input.take('ok') || Input.take('cancel')) this.ch = tot; }
    else if (Input.take('ok') || Input.take('cancel')) { this.pi++; Snd.sfx('cursor'); if (this.pi >= this.pages.length) this.finish(); else { this.ch = 0; this.lines = wrap(this.pages[this.pi], 380, this.sz); } }
  }
  draw() {
    ctx.save(); ctx.globalAlpha = this.o.bgAlpha != null ? this.o.bgAlpha : this.alpha; ctx.fillStyle = '#060508'; ctx.fillRect(-OX, -OY, VW + 2 * OX, VH + 2 * OY); ctx.globalAlpha = .5 * this.alpha; inkImg('wash', VW / 2 - 230, VH / 2 - 150, 460, 300, '#2a262c', .7); ctx.globalAlpha = 1;
    if (this.o.title) { text(this.o.title, VW / 2, 34, { size: 14, fam: 'm', align: 'center', color: GOLDT, ls: 1 }); inkStroke('line', VW / 2 - 50, 54, 100, 2.4, VERM, .9); }
    let left = Math.floor(this.ch); const L = this.sz + 9, y0 = VH / 2 - this.lines.length * L / 2;
    this.lines.forEach((ln, i) => { const s = ln.slice(0, Math.max(0, left)); left -= ln.length; if (!s) return; ctx.font = font(this.sz); const w = ctx.measureText(ln).width; text(s, VW / 2 - w / 2, y0 + i * L, { size: this.sz, color: '#e4dac2' }); });
    if (this.ch >= this.lines.join('').length) uiTri(VW / 2, VH - 24 + Math.sin(G.time * 5) * 1.2, 4, 'd', VERM2); Read.mark(this, this.alpha); ctx.restore();
  }
}
// the credits run over the last picture of the valley
class Credits extends Widget {
  constructor(rows) { super(); this.rows = rows; this.i = 0; this.t = 0; this.full = 'credits'; }
  update(dt) { this.t += dt; const last = this.i === this.rows.length - 1; if (this.t > .9 && Input.take('ok') || (!last && this.t > 5.4) || this.t > 14) { if (last) this.finish(); else { this.i++; this.t = 0; } } }
  draw() {
    const [head, ...ls] = this.rows[this.i], last = this.i === this.rows.length - 1, a = clamp(Math.min(this.t / .8, last ? 9 : (5.4 - this.t) / .6), 0, 1), x = 30, big = !this.i;
    ctx.save(); const g = ctx.createLinearGradient(-OX, 0, 250, 0); g.addColorStop(0, 'rgba(8,8,14,.78)'); g.addColorStop(.55, 'rgba(8,8,14,.46)'); g.addColorStop(1, 'rgba(8,8,14,0)'); ctx.fillStyle = g; ctx.fillRect(-OX, -OY, 250 + OX, VH + 2 * OY);
    ctx.globalAlpha = a; let y = big ? 92 : 135 - (ls.length * 17 + 24) / 2;
    if (big) { inkImg('enso', x - 6, y - 58, 56, 56, VERM, .95); text('影', x + 22, y - 47, { size: 30, fam: 'b', align: 'center', color: BONE }); }
    text(head, x, y, { size: big ? 34 : 15, fam: 'm', color: big ? '#f6ecd6' : GOLDT, ls: big ? 2 : 1 }); y += big ? 46 : 24; inkStroke('line', x - 4, y - (big ? 3 : 4), big ? 190 : 96, big ? 3.4 : 2.4, VERM, .95 * a, clamp(this.t * 1.4, 0, 1)); y += big ? 8 : 6;
    for (const l of ls) { text(l, x, y, { size: big ? 14 : 12.5, color: '#efe6d0', ls: .3 }); y += 17; } ctx.restore();
  }
}
const credits = rows => UI.push(new Credits(rows));
const narrate = (pages, o) => UI.push(new Narration(Array.isArray(pages) ? pages : [pages], o));

/* a letter on washi: paragraphs appear one by one, a full sheet turns to the next */
/* a kaō: the brushed cipher a man of 1580 signs with. Nobody else can write it, and nobody can read it */
const KAO = {
  gensai: [[-9, -7, -2, -9, 9, -8, 1.5], [3, -9, -3, -2, -8, 5, 1.2], [-8, 5, 0, -5, 7, -1, 1.9], [7, -1, 9, 4, 1, 4, 1.1], [1, 4, -3, 3, 0, -2, .8], [-10, 9, 1, 7, 11, 9, 2.2]],
  hanzaki: [[-8, -8, 0, -7, 8, -9, 1.6], [0, -8, 2, 0, -6, 6, 1.9], [-6, -1, 2, -4, 7, 0, 1.2], [7, 0, 6, 6, -1, 5, 1.4], [-9, 9, 0, 10, 9, 8, 2.4], [4, -5, 7, -4, 8, -2, 1.7]],
  tozo: [[-7, -6, 1, -9, 8, -5, 2.2], [-1, -7, -6, 1, 2, 3, 1.6], [2, 3, 8, 3, 5, -2, 1.2], [-9, 8, 0, 6, 10, 9, 2.6]],
  akane: [[-6, -9, 2, -8, 7, -8, 1.1], [2, -8, 0, 0, -7, 3, 1], [-7, 3, 0, -3, 6, 0, 1.3], [6, 0, 7, 5, 0, 5, .9], [0, 5, -4, 4, 1, 0, .7], [-8, 8, 1, 7, 9, 8, 1.6]],
};
function kao(id, x, y, s, col = '#1f1618', k = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s / 20, s / 20); ctx.fillStyle = col; const L = KAO[id], n = L.length * clamp(k, 0, 1);
  L.forEach((q, i) => { const m = clamp(n - i, 0, 1); for (let j = 0; j <= 26 * m; j++) { const t = j / 26, u = 1 - t, X = u * u * q[0] + 2 * u * t * q[2] + t * t * q[4], Y = u * u * q[1] + 2 * u * t * q[3] + t * t * q[5], w = q[6] * (.42 + .75 * Math.pow(1 - t, 1.7) + .25 * Math.sin(t * 3.1)); ctx.beginPath(); ctx.ellipse(X, Y, w * .62, w * .92, .6, 0, 7); ctx.fill(); } });
  ctx.restore();
}
class Letter extends Widget {
  constructor(paras, o = {}) {
    super(); this.o = o; this.sz = OPT.text ? 14.5 : 13; this.lh = this.sz + 5; this.w = Math.min(410, VW - 60); this.t = 0; const W = this.w - 78, max = Math.floor(178 / this.lh); this.sheets = [[]]; let n = 0;
    for (const p of paras) { const L = wrap(p, W, this.sz, false, true); if (n && n + L.length + .6 > max) { this.sheets.push([]); n = 0; } this.sheets[this.sheets.length - 1].push(L); n += L.length + .6; }
    this.si = 0; this.pi = 0; this.ch = 0;
  }
  update(dt) {
    this.t += dt; const S = this.sheets[this.si], tot = S[this.pi].join('').length;
    if (this.ch < tot) { this.ch += dt * 62; if (Input.take('ok') || Input.take('cancel')) this.ch = tot; return; }
    if (Input.take('ok') || Input.take('cancel')) { if (this.pi < S.length - 1) { this.pi++; this.ch = 0; Snd.sfx('cursor'); } else if (this.si < this.sheets.length - 1) { this.si++; this.pi = 0; this.ch = 0; this.t = .12; Snd.sfx('page'); } else { Snd.sfx('cursor'); this.finish(); } }
  }
  draw() {
    const k = easeOut(this.t / .35), S = this.sheets[this.si], h = 226, x = (VW - this.w) / 2, y = (VH - h) / 2 + (1 - k) * 10; ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = 'rgba(6,5,8,.45)'; ctx.fillRect(-OX, -OY, VW + 2 * OX, VH + 2 * OY); paperSheet(x, y, this.w, h);
    let yy = y + 24, left = this.ch; for (let i = 0; i <= this.pi; i++) { for (const ln of S[i]) { const s = i < this.pi ? ln : ln.slice(0, Math.max(0, Math.floor(left))); if (i === this.pi) left -= ln.length; text(s, x + 39, yy, { size: this.sz, italic: true, color: '#241a1c', shadow: false }); yy += this.lh; } yy += this.lh * .6; }
    if (this.o.kao && this.si === this.sheets.length - 1 && this.pi === S.length - 1 && this.ch >= S[this.pi].join('').length) { this.kt = (this.kt || 0) + 1 / 60; kao(this.o.kao, x + this.w - (this.o.seal ? 84 : 48), y + h - 40, 30, '#1f1618', this.kt / .8); }
    if (this.o.seal && this.si === this.sheets.length - 1 && this.pi === S.length - 1 && this.ch >= S[this.pi].join('').length) inkSeal(this.o.seal, x + this.w - 44, y + h - 40, 30, '#a92e24');
    if (this.ch >= S[this.pi].join('').length) uiTri(x + this.w / 2, y + h - 16 + Math.sin(this.t * 5) * 1.1, 4, 'd', '#8e2b22'); ctx.restore();
  }
}
const letter = (paras, o) => { Snd.sfx('page'); return UI.push(new Letter(paras, o)); };

class ChapterCard extends Widget {
  constructor(num, title) { super(); this.num = num; this.title = title; this.t = 0; }
  update(dt) { this.t += dt; if (this.t > 4.2 || (this.t > 0.8 && Input.take('ok')) || Read.on && this.t > .9) this.finish(); }
  draw() {
    ctx.save(); ctx.fillStyle = '#060508'; ctx.fillRect(-OX, -OY, VW + 2 * OX, VH + 2 * OY); const t = this.t, a = clamp(Math.min(t * 1.4, (4.2 - t) * 1.6), 0, 1); ctx.globalAlpha = a;
    const kan = /Epilogue/.test(this.num) ? '終' : ['序', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'][ROMAN[(this.num.match(/\b([IVX]+|\d+)\b/) || [])[1]] || 0], cy = 92;
    inkImg('enso', VW / 2 - 52, cy - 54, 104, 104, VERM, .95 * easeOut(t / .8)); text(kan, VW / 2, cy - 30, { size: 56, fam: 'b', align: 'center', color: BONE, shadow: false });
    text(this.num, VW / 2, 158, { size: 11, fam: 'm', align: 'center', color: '#b9a57c', ls: 2 }); text(this.title, VW / 2, 176, { size: 24, fam: 'm', align: 'center', color: '#f2e8d0', ls: 1 }); ctx.font = font(24, 0, 0, 'm'); const w = ctx.measureText(this.title).width + 60; inkStroke('line', VW / 2 - w / 2, 208, w, 4, VERM, .95, (t - .3) * 1.6); ctx.restore();
  }
}
const ROMAN = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8, IX: 9, X: 10, 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10 };
const chapter = (n, t) => { Snd.sfx('bell'); return UI.push(new ChapterCard(n, t)); };

/* ----- what the player has not looked at yet: a small red dot until the finger has been there ----- */
const Fresh = {
  init() { G.flags.got = G.flags.got || Object.fromEntries([...Object.keys(G.inv), ...(P.skills || [])].map(k => [k, 1])); G.flags.fresh = G.flags.fresh || {}; },
  see(id) { if (!G.flags.got) this.init(); if (G.flags.got[id]) return; G.flags.got[id] = 1; G.flags.fresh[id] = 1; },
  is(id) { return !!(G.flags.fresh && G.flags.fresh[id]); }, clear(id) { if (this.is(id)) delete G.flags.fresh[id]; },
  group(id) { return SKILLS[id] ? 'arts' : ['weapon', 'armor', 'charm'].includes((ITEMS[id] || {}).type) ? 'gear' : INV_KEYS.includes(id) ? 'treasure' : INV_GRID.includes(id) ? 'items' : ''; },
  any(g) { for (const id in G.flags.fresh || {}) if (this.group(id) === g && (g === 'arts' || has(id))) return true; return false; },
  dot(x, y, r = 3) { ctx.save(); ctx.fillStyle = '#c23a26'; ctx.strokeStyle = 'rgba(255,240,214,.9)'; ctx.lineWidth = .9; ctx.beginPath(); ctx.arc(x, y, r * (1 + Math.sin(G.time * 4) * .08), 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); },
};

/* ----- Inventory helpers ----- */
const count = id => G.inv[id] || 0;
const has = id => count(id) > 0;
function give(id, n = 1, silent) { G.inv[id] = count(id) + n; Fresh.see(id); if (!silent) { toast('Obtained ' + ITEMS[id].name + (n > 1 ? ' ×' + n : '')); Snd.sfx('item'); } }
function takeItem(id, n = 1) { G.inv[id] = Math.max(0, count(id) - n); if (!G.inv[id]) delete G.inv[id]; }
function addGold(n) { G.gold += n; if (n > 0) { toast('Received ' + n + ' mon'); Snd.sfx('coin'); } }
const TYPE_ORDER = ['use', 'battle', 'weapon', 'armor', 'charm', 'key'];
function invList(filter) {
  return Object.keys(G.inv).filter(id => G.inv[id] > 0 && ITEMS[id] && (!filter || filter(ITEMS[id]))).sort((a, b) => TYPE_ORDER.indexOf(ITEMS[a].type) - TYPE_ORDER.indexOf(ITEMS[b].type));
}

function fmtTime(t) { t = Math.floor(t); const h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60; return h + ':' + String(m).padStart(2, '0'); }

/* ----- Shops & inns ----- */
class GoldPanel extends Widget { draw() { inkStroke('stroke', 6, 6, 150, 26, INK, .85); drawMon(24, 18.5, 6.5); text(G.gold + ' mon', 37, 12, { size: 12, color: GOLDT }); } }
/* a mon: the round coin with a square hole */
function drawMon(x, y, r) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#1a1210'; ctx.beginPath(); ctx.arc(.4, .5, r + .5, 0, 7); ctx.fill(); ctx.fillStyle = '#c08f42'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.rect(r * .3, -r * .3, -r * .6, r * .6); ctx.fill('evenodd'); ctx.strokeStyle = '#ecca82'; ctx.lineWidth = r * .14; ctx.beginPath(); ctx.arc(0, 0, r * .84, 2.6, 5.4); ctx.stroke(); ctx.strokeStyle = '#6e4a1c'; ctx.beginPath(); ctx.arc(0, 0, r * .84, 5.6, 8.6); ctx.stroke(); ctx.strokeRect(-r * .34, -r * .34, r * .68, r * .68); ctx.restore(); }
/* "Buy this?" — always asked, with the price, what is owned, and how many. Resolves to a number, 0 = no */
class Deal extends Widget {
  constructor(o) { super(); this.o = o; this.n = 1; this.i = 0; this.t = 0; this.hits = []; }
  max() { return Math.max(1, this.o.max); }
  step(d) { const n = clamp(this.n + d, 1, this.max()); if (n !== this.n) { this.n = n; Snd.sfx('cursor'); } else Snd.sfx('buzz'); }
  yes() { Snd.sfx('ok'); this.finish(this.n); } no() { Snd.sfx('cancel'); this.finish(0); }
  update(dt) {
    this.t += dt; const many = this.o.max > 1;
    if (Input.take('up') || Input.take('down')) { this.i ^= 1; Snd.sfx('cursor'); }
    if (Input.take('left')) { if (many) this.step(-1); } if (Input.take('right')) { if (many) this.step(1); }
    if (Input.take('ok')) this.i ? this.no() : this.yes(); else if (Input.take('cancel') || Input.take('menu')) this.no();
  }
  tap(lx, ly) { if (this.t < .28) return; for (const h of this.hits) if (lx >= h[0] && lx < h[0] + h[2] && ly >= h[1] && ly < h[1] + h[3]) { h[4](); return; } if (lx < this.bx || lx > this.bx + this.bw || ly < this.by || ly > this.by + this.bh) this.no(); }
  draw() {
    const o = this.o, k = easeOut(this.t / .16), it = ITEMS[o.id], many = o.max > 1, w = 236, h = many ? 119 : 93, x = (VW - w) / 2, y = 44 + (1 - k) * 6; this.bx = x; this.by = y; this.bw = w; this.bh = h; this.hits = [];
    ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = 'rgba(6,5,8,.46)'; ctx.fillRect(-OX, -OY, VW + 2 * OX, VH + 2 * OY); const op = ONPAPER; ONPAPER = true; washi(x, y, w, h);
    ctx.drawImage(itemIcon(o.id), x + 12, y + 11, 34, 34); text(o.verb + ' ' + it.name + '?', x + 54, y + 13, { size: 13, fam: 'm', color: GOLDT }); text(o.sub, x + 54, y + 31, { size: 10, color: BONE });
    let yy = y + 56; if (many) { const cx = x + w / 2; for (const [d, bx, g] of [[-1, cx - 46, '−'], [1, cx + 22, '+']]) { const on = d < 0 ? this.n > 1 : this.n < o.max; inkImg('enso', bx, yy - 5, 24, 24, VERM, on ? .95 : .3); text(g, bx + 12, yy - 1.5, { size: 14, bold: true, align: 'center', color: on ? BONE : '#77706a' }); this.hits.push([bx - 8, yy - 11, 40, 36, () => this.step(d)]); } text(String(this.n), cx, yy - 1, { size: 15, bold: true, align: 'center' }); yy += 26; }
    const tot = o.price * this.n; ['Yes, ' + o.verb.toLowerCase() + '  ·  ' + tot + ' mon', 'No'].forEach((l, q) => { const on = q === this.i, bw = q ? 60 : 138, bx = q ? x + w - bw - 14 : x + 14; if (on) inkStroke('stroke', bx - 6, yy - 1, bw + 30, 25, '#9c2c1e', .95); text(l, bx + bw / 2, yy + 5, { size: 12, align: 'center', color: on ? '#fff3d8' : BONE, raw: on }); this.hits.push([bx - 6, yy - 6, bw + 12, 34, () => q ? this.no() : this.yes()]); });
    ONPAPER = op; ctx.restore();
  }
}
const deal = o => { Snd.sfx('ask'); return UI.push(new Deal(o)); };
const owned = id => count(id) + Object.values(P.eq).filter(e => e === id).length;
async function shop(stock, keeper) {
  const gp = new GoldPanel(); UI.stack.push(gp);
  const foot = verb => () => (onTouch() ? 'Tap to look  ·  tap again to ' + verb : kn('ok') + '  ' + verb + '   ·   ' + kn('cancel') + '  back');
  try {
    while (true) {
      const c = await ask(keeper, 'What can I do for you?', ['Buy', 'Sell', 'Leave']);
      if (c === 2 || c < 0) { await say(keeper, 'Safe travels.'); return; }
      if (c === 0) {
        const list = () => stock.map(id => ({ id, icon: itemIcon(id), label: ITEMS[id].name, right: ITEMS[id].price, dim: G.gold < ITEMS[id].price, desc: ITEMS[id].desc + '  (You have ' + owned(id) + '.)' }));
        await menu(list(), { x: VW / 2 - 90, y: 14, w: 250, rows: Math.min(9, stock.length), lh: 19, title: 'Buy', desc: true, two: true, foot: foot('buy'), pick: async (i, L) => {
          const id = L.items[i].id, it = ITEMS[id], one = ['weapon', 'armor', 'charm', 'key'].includes(it.type);
          if (G.gold < it.price) { Snd.sfx('cantbuy'); toast('Not enough: ' + it.name + ' costs ' + it.price + ' mon', '#f0a080'); return; }
          const n = await deal({ id, verb: 'Buy', price: it.price, max: one ? 1 : Math.min(9, Math.floor(G.gold / it.price)), sub: it.price + ' mon' + (one ? '' : ' each') + '  ·  you have ' + owned(id) }); if (!n) return;
          G.gold -= it.price * n; give(id, n, true); Snd.sfx('buy'); toast('Bought ' + it.name + (n > 1 ? ' ×' + n : '')); L.items = list(); L.armed = null;
        } });
      } else {
        const list = () => invList(it => it.type !== 'key' && it.price > 0).map(id => ({ id, icon: itemIcon(id), label: ITEMS[id].name + ' ×' + count(id), right: Math.floor(ITEMS[id].price / 2), desc: ITEMS[id].desc }));
        if (!list().length) { await say(keeper, "You've nothing I can buy."); continue; }
        await menu(list(), { x: VW / 2 - 90, y: 14, w: 250, rows: Math.min(9, list().length), lh: 19, title: 'Sell', desc: true, two: true, foot: foot('sell'), pick: async (i, L) => {
          const id = L.items[i].id, it = ITEMS[id], pr = Math.floor(it.price / 2), n = await deal({ id, verb: 'Sell', price: pr, max: count(id), sub: pr + ' mon' + (count(id) > 1 ? ' each' : '') + '  ·  you have ' + count(id) }); if (!n) return;
          takeItem(id, n); G.gold += pr * n; Snd.sfx('buy'); toast('Sold ' + it.name + (n > 1 ? ' ×' + n : '')); L.items = list(); L.i = clamp(L.i, 0, Math.max(0, L.items.length - 1)); L.armed = null; if (!L.items.length) L.finish(-1);
        } });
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
  P.hp = maxHP(); P.ki = maxKi(); if (clockOn()) { advance(hoursTo(0)); await reload(); }
  await wait(1.2); Music.play(G.map.music); await fadeIn(0.8);
  await say(keeper, 'Good morning. You look rested.');
  if (!F('h_cat')) { await say(keeper, 'I would have woken you by the temple bell, but the old man\'s cat in the south street keeps better time. Look it in the eye.'); hear('cat'); }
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
  for (const id of ['onigiri', 'salve', 'hyorogan', 'tonic']) if (count(id) > 0) o.push({ id, name: ITEMS[id].name, glyph: '', info: '×' + count(id), desc: ITEMS[id].desc, tool: true });
  return o;
}
class TechWheel extends Widget {
  constructor() { super(); this.opts = wheelOptions(); this.i = Math.max(0, this.opts.findIndex(o => o.id === P.active)); this.t = 0; }
  // equal steps along the ellipse, so that the sides do not crowd
  pos(i) {
    const n = this.opts.length, ry = n > 6 ? 90 : 82, rx = Math.min(ry * 1.5, VW / 2 - 40); if (this.pn !== n + VW * .001) { this.pn = n + VW * .001; const N = 720, L = [0]; for (let k = 1; k <= N; k++) { const a = k / N * Math.PI * 2, b = (k - 1) / N * Math.PI * 2; L.push(L[k - 1] + Math.hypot((Math.sin(a) - Math.sin(b)) * rx, (Math.cos(a) - Math.cos(b)) * ry)); } this.pa = []; let k = 0; for (let j = 0; j < n; j++) { while (L[k] < L[N] * j / n) k++; this.pa.push(k / N * Math.PI * 2 - Math.PI / 2); } }
    return [VW / 2 + Math.cos(this.pa[i]) * rx, VH / 2 + 1 + Math.sin(this.pa[i]) * ry];
  }
  update(dt) {
    this.t += dt; const n = this.opts.length;
    if (!n) { if (Input.take('ok') || Input.take('cancel') || Input.take('wheel') || Input.take('tabL') || Input.take('tabR') || Input.take('menu')) this.finish(); return; }
    const [ax, ay] = Input.axis();
    if (this.t === dt) this.held = true; if (Math.hypot(ax, ay) < .3) this.held = false;   // a thumb still resting on the stick from walking does not turn the wheel
    if (!this.held && Math.hypot(ax, ay) > 0.5) { let idx = 0, bd = -9; for (let j = 0; j < n; j++) { const [px, py] = this.pos(j), ex = px - VW / 2, ey = py - VH / 2 - 1, d = (ex * ax + ey * ay) / Math.hypot(ex, ey); if (d > bd) { bd = d; idx = j; } } if (idx !== this.i) { this.i = idx; this.armed = null; Fresh.clear(this.opts[idx].id); Snd.sfx('cursor'); } }
    if (Input.take('ok') || Input.take('wheel') || Input.take('tabL') || Input.take('tabR') || Input.take('tech')) this.choose();
    else if (Input.take('cancel') || Input.take('menu')) { Snd.sfx('cancel'); this.finish(); }
  }
  choose(i) { if (i != null) this.i = i; const o = this.opts[this.i]; P.active = o.id; Snd.sfx('ok'); toast(o.name + ' is ready on ' + kn('tech')); this.finish(); }
  // the first tap shows what a seal means, the second one takes it; the words in the middle count as the seal they describe
  tap(lx, ly) {
    let best = -1, bd = 26; this.opts.forEach((o, i) => { const [x, y] = this.pos(i); const d = Math.hypot(x - lx, y - ly); if (d < bd) { bd = d; best = i; } });
    if (best < 0 && this.armed != null && Math.abs(lx - VW / 2) < 72 && Math.abs(ly - VH / 2 - 16) < 40) best = this.armed;
    if (best < 0) { if (Math.hypot(lx - VW / 2, ly - VH / 2) > 140) { Snd.sfx('cancel'); this.finish(); } return; }
    if (this.armed === best) { if (this.t - this.at > .09) { G.flags.wheelTaps = (G.flags.wheelTaps || 0) + 1; this.choose(best); } return; }
    this.i = this.armed = best; this.at = this.t; this.held = true; Fresh.clear(this.opts[best].id); Snd.sfx('inspect');
  }
  draw() {
    const k = easeOut(this.t * 5), cx = VW / 2, cy = VH / 2 + 4; ctx.save(); ctx.globalAlpha = k;
    ctx.fillStyle = 'rgba(6,5,8,.52)'; ctx.fillRect(-OX, -OY, VW + 2 * OX, VH + 2 * OY); inkImg('wash', cx - 175, cy - 118, 350, 236, '#050406', .75);
    if (!this.opts.length) { text('You know no techniques yet.', cx, cy - 8, { size: 13, align: 'center' }); ctx.restore(); return; }
    [...this.opts.keys()].sort((a, b) => (a === this.i) - (b === this.i)).forEach(i => {
      const o = this.opts[i], [px, py] = this.pos(i), x = cx + (px - cx) * (.8 + .2 * k), y = cy + (py - cy) * (.8 + .2 * k), sel = i === this.i, s = sel ? 36 : 28;
      if (sel) inkImg('enso', x - 28, y - 28, 56, 56, VERM2, 1);
      if (o.tool) ctx.drawImage(itemIcon(o.id), x - s / 2, y - s / 2, s, s); else techSeal(o.id, x, y, s, true);
      if (Fresh.is(o.id)) { text('new', x, y - s / 2 - 10, { size: 9, italic: true, align: 'center', color: '#ff9a7a' }); Fresh.dot(x + s / 2 - 1, y - s / 2 + 2, 3); } else if (o.id === P.active && !sel) uiDia(x + s / 2 - 2, y - s / 2 + 3, 3, VERM2);
      text(o.info, x, y + s / 2 + (sel ? 3 : -1), { size: 9, bold: true, align: 'center', color: o.tool ? GOLDT : KIC });
    });
    const o = this.opts[this.i], D = wrap(o.desc, 142, 9.5).slice(0, 4), up = D.length > 3 ? 6 : 0; if (this.ni !== this.i) { this.ni = this.i; this.nt = this.t; }
    ctx.globalAlpha = k * clamp((this.t - this.nt) * 8, .25, 1); text(o.name, cx, cy - 27 - up, { size: 16, fam: 'm', align: 'center', color: '#f4e9cf' });
    text((o.tool ? 'You have ' + o.info.slice(1) : 'Costs ' + o.info) + (o.id === P.active ? '  ·  ready now' : ''), cx, cy - 8 - up, { size: 9.5, bold: true, align: 'center', color: o.tool ? GOLDT : KIC });
    D.forEach((l, j) => text(l, cx, cy + 6 - up + j * 11.5, { size: 9.5, align: 'center', color: BONE }));
    // a note that floats up after the first tap; whoever has done it a few times no longer needs it
    if (this.armed != null && (G.flags.wheelTaps || 0) < 6) { const q = this.t - this.at, a = clamp((q - .12) * 5, 0, 1), s = 'Tap again to ready it'; if (a > 0) { ctx.globalAlpha = k * a; ctx.font = font(10); const w = ctx.measureText(s).width, y = cy + 10 - up + D.length * 11.5 + (1 - easeOut(a)) * 7 + Math.sin(q * 2.6) * .9; inkStroke('stroke', cx - w / 2 - 16, y - 3, w + 46, 18, VERM, .9); text(s, cx, y, { size: 10, align: 'center', color: '#fff3d8', raw: true }); } }
    ctx.globalAlpha = k;
    text(Input.touch && !Input.padOn ? 'Tap a seal to read it   ·   tap it again to ready it   ·   tap outside to close' : 'Arrows or stick to pick   ·   ' + (Input.padOn ? 'A to set   ·   B to close' : 'Z to set   ·   X to close'), cx, VH - 15, { size: 9.5, align: 'center', color: DIMT }); ctx.restore();
  }
}
cv.addEventListener('pointerdown', e => {
  const top = UI.top(); if (!(top instanceof TechWheel)) return;
  const d = UIR, lx = (e.clientX * d - OX) / SCALE, ly = (e.clientY * d - OY) / SCALE;
  top.tap(lx, ly);
});
// a tap on a line of a list
function listTap(top, i) {
  if (top.o.once && top.armed === i && G.time - top.at < .6) return; if (top.armed !== i) top.at = G.time; const moved = top.i !== i; if (moved) { top.i = i; Snd.sfx(top.o.two ? 'inspect' : 'cursor'); if (top.o.onMove) top.o.onMove(i); } if (top.o.two && top.armed !== i) { top.armed = i; if (!moved) Snd.sfx('inspect'); } else Input.pr.ok = true; }
let LDR = null;
cv.addEventListener('pointermove', e => { const D = LDR; if (!D || e.pointerId !== D.id) return; if (UI.top() !== D.top) { LDR = null; return; } const d = (e.clientY * UIR - OY) / SCALE - D.y; if (Math.abs(d) > 6) D.on = 1; if (!D.on) return; const L = D.top, s = clamp(Math.round(D.s - d / L.lh), 0, L.items.length - L.rows); if (s !== L.scroll) { L.scroll = s; L.i = clamp(L.i, s, s + L.rows - 1); L.armed = null; } });
for (const k of ['pointerup', 'pointercancel']) cv.addEventListener(k, e => { const D = LDR; if (!D || e.pointerId !== D.id) return; LDR = null; if (k === 'pointerup' && !D.on && UI.top() === D.top && D.i >= D.s && D.i < D.s + D.top.rows && D.top.items[D.i]) listTap(D.top, D.i); });
// a tap turns the page, or picks the line under the finger
cv.addEventListener('pointerdown', e => {
  const top = UI.top(); if (!top || top.passive || top instanceof TechWheel || top instanceof PauseScreen || top instanceof Puzzle || top instanceof WordCall) return;
  const d = UIR, lx = (e.clientX * d - OX) / SCALE, ly = (e.clientY * d - OY) / SCALE, hit = a => { Input.pr[a] = true; };
  if (top instanceof Deal) { top.tap(lx, ly); return; }
  if (top instanceof ListMenu) {
    if (!top.t0 || G.time - top.t0 < (top.o.once ? .8 : .5) || top.o.desc && ly > 212) return;
    const y0 = top.y + 7 + (top.o.title ? 18 : 0), r = Math.floor((ly - y0) / top.lh), i = top.scroll + r;
    if (top.items.length > top.rows && lx > top.x && lx < top.x + top.w) { LDR = { id: e.pointerId, top, y: ly, s: top.scroll, i, on: 0 }; return; }      // a long list: the finger may want to pull it
    if (lx > top.x && lx < top.x + top.w && r >= 0 && r < top.rows && top.items[i]) listTap(top, i);
    else if (top.o.cancel !== false && (lx < top.x - 12 || lx > top.x + top.w + 12)) hit('cancel');
    return;
  }
  if (top.canSkip && top.canSkip() && Read.box && lx > Read.box[0] && ly < Read.box[1]) { hit('menu'); return; }
  hit(top instanceof HowTo && lx < VW * .22 ? 'left' : 'ok');
});

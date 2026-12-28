'use strict';
/* ===== Puzzles that are held in the hands: a box, an alphabet, a pair of scales, two lines of incense =====
   Every panel works the same way: tap a thing, or walk the cursor to it and press A; B puts it down.
   Nothing here can be lost. A puzzle left half way can be picked up again. */
class Puzzle extends Widget {
  constructor(title, kanji) { super(); this.title = title; this.kanji = kanji; this.t = 0; this.zones = []; this.fid = null; this.note = null; this.full = 'puzzle'; Snd.sfx('page'); }
  say(s, col) { this.note = { s, col, t: 0 }; }
  zone(id, x, y, w, h, fn, o) { this.zones.push(Object.assign({ id, x, y, w, h, fn }, o)); }
  focus() { return this.zones.find(z => z.id === this.fid) || this.zones[0]; }
  step(dt) { /* what goes on by itself */ }
  update(dt) {
    this.t += dt; if (this.note) this.note.t += dt; this.step(dt); if (this.locked) return;
    const z = this.focus(); let d = null; for (const k of ['up', 'down', 'left', 'right']) if (Input.take(k)) d = DV[k];
    if (d && z) { const cx = z.x + z.w / 2, cy = z.y + z.h / 2; let best = null, bs = 1e9; for (const q of this.zones) { if (q === z) continue; const ex = q.x + q.w / 2 - cx, ey = q.y + q.h / 2 - cy, f = ex * d[0] + ey * d[1], s = Math.abs(ex * d[1]) + Math.abs(ey * d[0]); if (f < 3) continue; const v = f + s * 2.4; if (v < bs) { bs = v; best = q; } } if (best) { this.fid = best.id; Snd.sfx('cursor'); } }
    if (Input.take('ok') && z) z.fn(); else if (Input.take('cancel') || Input.take('menu')) { Snd.sfx('cancel'); this.finish(false); }
  }
  tap(lx, ly) { if (this.locked) return; if (this.box && Math.hypot(lx - this.box[0] - this.box[2] + 7, ly - this.box[1] - 6) < 15) { Snd.sfx('cancel'); this.finish(false); return; } for (let i = this.zones.length - 1; i >= 0; i--) { const z = this.zones[i], g = z.pad == null ? 3 : z.pad; if (lx >= z.x - g && lx < z.x + z.w + g && ly >= z.y - g && ly < z.y + z.h + g) { this.fid = z.id; z.fn(); return; } } if (this.box && (lx < this.box[0] - 6 || lx > this.box[0] + this.box[2] + 6 || ly < this.box[1] - 6 || ly > this.box[1] + this.box[3] + 6)) { Snd.sfx('cancel'); this.finish(false); } }
  sheet(w, h, o = {}) {
    const k = easeOut(this.t / .3), x = (VW - w) / 2, y = (VH - h) / 2 + (1 - k) * 9; this.box = [x, y, w, h]; ctx.fillStyle = `rgba(6,5,8,${.55 * k})`; ctx.fillRect(-OX, -OY, VW + 2 * OX, VH + 2 * OY); ctx.globalAlpha = k; if (!o.bare) paperSheet(x, y, w, h);
    if (this.title && !o.bare) { text(this.title, x + 22, y + 11, { size: 15, fam: 'm', color: '#2a1c1c', shadow: false, ls: .4 }); inkStroke('line', x + 20, y + 29.5, w - 40, 2.6, '#7a2a22', .7); if (this.kanji) { ctx.save(); ctx.globalAlpha *= .09; text(this.kanji, x + w - 58, y + h - 116, { size: 100, fam: 'b', align: 'center', color: '#3a1a16', shadow: false }); ctx.restore(); } }
    if (onTouch()) this.xy = [x + w - 7, y + 6]; return [x, y, w, h];
  }
  // for fingers: a cross in the corner, drawn over everything else
  cross() { if (!this.xy || this.locked) return; const [X, Y] = this.xy; this.xy = null; ctx.save(); inkImg('wash', X - 14, Y - 14, 28, 28, INK, .9); ctx.strokeStyle = '#e6cf9c'; ctx.lineWidth = 1.7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(X - 4, Y - 4); ctx.lineTo(X + 4, Y + 4); ctx.moveTo(X + 4, Y - 4); ctx.lineTo(X - 4, Y + 4); ctx.stroke(); ctx.restore(); }
  // the hand: brackets round what A would touch; hidden for fingers
  hand() { if (Input.touch && !Input.padOn) return; const z = this.focus(); if (!z || this.locked) return; const [zx, zy, zw, zh] = z.fr || [z.x, z.y, z.w, z.h], b = 2 + Math.sin(this.t * 5) * .7, L = Math.min(8, zw / 3, zh / 2), x0 = zx - b, y0 = zy - b, x1 = zx + zw + b, y1 = zy + zh + b; ctx.save(); for (const [c, w] of [['rgba(8,6,8,.6)', 3.2], [VERM2, 1.8]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x0, y0 + L); ctx.lineTo(x0, y0); ctx.lineTo(x0 + L, y0); ctx.moveTo(x1 - L, y0); ctx.lineTo(x1, y0); ctx.lineTo(x1, y0 + L); ctx.moveTo(x1, y1 - L); ctx.lineTo(x1, y1); ctx.lineTo(x1 - L, y1); ctx.moveTo(x0 + L, y1); ctx.lineTo(x0, y1); ctx.lineTo(x0, y1 - L); ctx.stroke(); } ctx.restore(); }
  // a line of thought at the foot of the sheet
  foot(x, y, w, dflt) { const n = this.note && this.note.t < 5 ? this.note : null, s = n ? n.s : dflt; if (!s) return; ctx.save(); if (n) ctx.globalAlpha *= clamp(n.t * 5, 0, 1); wrap(s, w, 11, false, true).slice(0, 3).forEach((l, i) => text(l, x + w / 2, y + i * 13.5, { size: 11, italic: true, align: 'center', color: n && n.col || '#4a3a30', shadow: false })); ctx.restore(); }
  button(id, s, cx, y, fn, o = {}) { ctx.font = font(11.5, 0, 0, 'm'); const w = Math.max(o.w || 0, ctx.measureText(s).width + 30), x = cx - w / 2, h = 21; if (!o.off) this.zone(id, x, y, w, h, fn); ctx.save(); if (o.off) ctx.globalAlpha *= .4; inkBar(x - 3, y - 1, w + 6, h + 3, o.col || '#241a1c', .92); text(s, cx, y + 4, { size: 11.5, fam: 'm', align: 'center', color: '#f4e8cc', shadow: false }); ctx.restore(); }
}
cv.addEventListener('pointerdown', e => { const top = UI.top(); if (!(top instanceof Puzzle)) return; top.tap((e.clientX * UIR - OX) / SCALE, (e.clientY * UIR - OY) / SCALE); });
const seeded = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

/* ---------------------------------------------------------------- the box with four slides */
const woodC = {};
function woodTex(id, w, h, base, seed) {   // a planed board, painted once
  if (woodC[id]) return woodC[id]; const c = mkCanvas(w, h), g = c.getContext('2d'), r = seeded(seed), [R0_, G0, B0] = hexRGB(base); g.fillStyle = base; g.fillRect(0, 0, w, h);
  const kx = w * (.3 + r() * .5), ky = h * (.25 + r() * .5); for (let i = 0; i < h * 1.5; i++) { const y0 = r() * h, a = .05 + r() * .13, d = r() < .5 ? -38 : 34; g.strokeStyle = `rgba(${clamp(R0_ + d, 0, 255)},${clamp(G0 + d, 0, 255)},${clamp(B0 + d, 0, 255)},${a})`; g.lineWidth = .6 + r() * 2.2; g.beginPath(); for (let x = -10; x <= w + 10; x += 12) { const q = Math.exp(-(((x - kx) / (w * .13)) ** 2)), s = Math.sign(y0 - ky) || 1; const y = y0 + s * q * 16 * Math.exp(-Math.abs(y0 - ky) / 40) + Math.sin(x * .012 + y0 * .05) * 2.4; x < 0 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
  const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, 'rgba(255,240,210,.16)'); v.addColorStop(.5, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(20,8,0,.28)'); g.fillStyle = v; g.fillRect(0, 0, w, h); return woodC[id] = c;
}
/* carvings: strokes in a 100 x 100 field */
const CARVE = {
  lotus(g) { for (const [a, s] of [[0, 1], [-.52, .94], [.52, .94], [-1.02, .80], [1.02, .80]]) { g.save(); g.translate(50, 70); g.rotate(a); g.scale(s, s); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-19, -16, -15, -40, 0, -54); g.bezierCurveTo(15, -40, 19, -16, 0, 0); g.stroke(); g.restore(); } g.beginPath(); g.moveTo(22, 78); g.bezierCurveTo(36, 88, 64, 88, 78, 78); g.moveTo(50, 84); g.lineTo(50, 95); g.stroke(); },
  camellia(g) { for (let i = 0; i < 5; i++) { g.save(); g.translate(50, 48); g.rotate(i * Math.PI * .4); g.beginPath(); g.moveTo(-9, -10); g.bezierCurveTo(-27, -22, -17, -41, 0, -36); g.bezierCurveTo(17, -41, 27, -22, 9, -10); g.stroke(); g.restore(); } g.beginPath(); g.arc(50, 48, 9, 0, 7); g.stroke(); for (let i = 0; i < 9; i++) { const a = i * .698; g.beginPath(); g.arc(50 + Math.cos(a) * 5.4, 48 + Math.sin(a) * 5.4, 1, 0, 7); g.stroke(); } g.beginPath(); g.moveTo(70, 76); g.bezierCurveTo(84, 72, 92, 80, 95, 92); g.bezierCurveTo(82, 94, 72, 88, 70, 76); g.moveTo(71, 77); g.lineTo(92, 90); g.stroke(); },
  fish(g) { g.beginPath(); g.moveTo(12, 52); g.bezierCurveTo(26, 24, 58, 24, 74, 48); g.lineTo(92, 32); g.bezierCurveTo(86, 46, 86, 58, 92, 74); g.lineTo(74, 56); g.bezierCurveTo(58, 80, 26, 80, 12, 52); g.moveTo(31, 36); g.bezierCurveTo(37, 46, 37, 58, 31, 68); g.stroke(); g.beginPath(); g.arc(23, 47, 2.4, 0, 7); g.stroke(); for (const [x, y] of [[44, 44], [44, 58], [54, 51], [54, 38], [54, 64], [64, 45], [64, 58]]) { g.beginPath(); g.arc(x, y, 5, -1.2, 1.2); g.stroke(); } g.beginPath(); g.moveTo(8, 90); g.bezierCurveTo(24, 84, 32, 96, 48, 90); g.bezierCurveTo(64, 84, 72, 96, 90, 89); g.stroke(); },
  feather(g) { // a wing feather: a bent quill, a narrow vane with two splits, down at the foot of it
    const Q = t => { const u = 1 - t; return [u * u * 15 + 2 * u * t * 40 + t * t * 86, u * u * 92 + 2 * u * t * 62 + t * t * 10]; }, N = t => { const [a, b] = Q(t - .02), [c, d] = Q(t + .02), l = Math.hypot(c - a, d - b); return [-(d - b) / l, (c - a) / l, (c - a) / l, (d - b) / l]; };
    g.beginPath(); for (let i = 0; i <= 20; i++) { const [x, y] = Q(i / 20); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
    for (const [sd, wd, cut] of [[-1, 13, .62], [1, 19, .46]]) { g.beginPath(); for (let i = 0; i <= 34; i++) { const t = .27 + .73 * i / 34, [x, y] = Q(t), [nx, ny, tx, ty] = N(Math.min(.97, t)), k = Math.pow(Math.sin(Math.PI * Math.min(1, (t - .27) / .73 * .93 + .07)), .55) * (Math.abs(t - cut) < .022 ? .42 : 1), w = wd * k * sd; const X = x + nx * w + tx * 5 * k, Y = y + ny * w + ty * 5 * k; i ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke(); }
    const lw = g.lineWidth; g.lineWidth = lw * .5; for (let i = 0; i < 13; i++) { const t = .32 + i * .05, [x, y] = Q(t), [nx, ny, tx, ty] = N(t); for (const [sd, w] of [[-1, 8.4], [1, 13]]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + nx * sd * w * .5 + tx * 3, y + ny * sd * w * .5 + ty * 3, x + nx * sd * w + tx * 9, y + ny * sd * w + ty * 9); g.stroke(); } } for (let i = 0; i < 5; i++) { const t = .17 + i * .028, [x, y] = Q(t), [nx, ny] = N(t); for (const sd of [-1, 1]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + nx * sd * 5, y + ny * sd * 5 + 2, x + nx * sd * 9, y + ny * sd * 9 - 2); g.stroke(); } } g.lineWidth = lw * .8;
    for (const [x, y] of [[14, 24], [30, 12], [12, 52], [86, 60], [70, 82], [90, 88], [48, 92]]) { g.beginPath(); for (let i = 0; i < 3; i++) { const q = i * 1.047; g.moveTo(x - Math.cos(q) * 4, y - Math.sin(q) * 4); g.lineTo(x + Math.cos(q) * 4, y + Math.sin(q) * 4); } g.stroke(); } },
};
function carve(id, x, y, s) { const p = (dx, dy, c, w) => { ctx.save(); ctx.translate(x + dx, y + dy); ctx.scale(s / 100, s / 100); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; CARVE[id](ctx); ctx.restore(); }; p(.55, .6, 'rgba(255,226,170,.55)', 4.6); p(-.15, -.2, 'rgba(26,10,4,.92)', 4.4); }
class BoxPuzzle extends Puzzle {
  constructor() { super(null); this.ids = ['lotus', 'camellia', 'fish', 'feather']; this.seq = []; this.k = [0, 0, 0, 0]; this.open = 0; }
  step(dt) { this.k = this.k.map((v, i) => v + ((this.seq.includes(this.ids[i]) ? 1 : 0) - v) * Math.min(1, dt * 11)); if (this.locked) { this.lt += dt; if (this.won) { this.open = Math.min(1, this.lt / 1.1); if (this.lt > 2.0) this.finish(true); } else if (this.lt > .55) { this.seq = []; this.locked = false; Snd.sfx('block'); } } }
  push(id) {
    if (this.seq.includes(id)) { this.seq = this.seq.filter(q => q !== id); Snd.sfx('block'); return; }
    this.seq.push(id); Snd.sfx('push'); if (this.seq.length < 4) return; this.locked = true; this.lt = 0;
    if (this.seq.join() === 'feather,lotus,camellia,fish') { this.won = true; Snd.sfx('chime'); this.note = null; return; }
    const s = this.seq.join(), f = this.seq.indexOf('feather'); setF('boxTry', (G.flags.boxTry || 0) + 1);
    this.say(s === 'lotus,camellia,fish,feather' ? 'Lotus, camellia, fish: that is all of us, and then one more. The box does not think anybody came after Sota.' : f === 0 ? 'The feather went in without a sound. It was the rest of us I had wrong. Who was born when?' : 'All four slides click back out, one after another, patiently. Like Father, waiting for you to begin again.');
  }
  draw() {
    this.zones = []; ctx.save(); const w = 330, h = 168, [x, y0] = this.sheet(w, 236, { bare: 1 }), y = y0 + 8, wo = woodTex('box', 1000, 512, '#8a5a34', 77);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.75)'; ctx.shadowBlur = 16 * SCALE; ctx.shadowOffsetY = 6 * SCALE; ctx.drawImage(wo, x, y, w, h); ctx.restore();
    ctx.strokeStyle = 'rgba(30,12,4,.75)'; ctx.lineWidth = 1.4; ctx.strokeRect(x + .7, y + .7, w - 1.4, h - 1.4); ctx.strokeStyle = 'rgba(255,220,160,.20)'; ctx.lineWidth = .8; ctx.strokeRect(x + 2.2, y + 2.2, w - 4.4, h - 4.4);
    for (const [cx, cy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { ctx.save(); ctx.translate(x + cx * w, y + cy * h); ctx.scale(cx ? -1 : 1, cy ? -1 : 1); ctx.fillStyle = '#2a1c14'; ctx.beginPath(); ctx.moveTo(-1, -1); ctx.lineTo(26, -1); ctx.lineTo(21, 7); ctx.lineTo(7, 7); ctx.lineTo(7, 21); ctx.lineTo(-1, 26); ctx.fill(); ctx.fillStyle = '#a07a44'; ctx.beginPath(); ctx.arc(4.2, 4.2, 1.5, 0, 7); ctx.fill(); ctx.restore(); }
    const S = 66, gap = 9, x1 = x + (w - 4 * S - 3 * gap) / 2, y1 = y + (h - S) / 2 - 4; // the well of the slides
    ctx.fillStyle = 'rgba(14,5,2,.80)'; ctx.fillRect(x1 - 6, y1 - 8, 4 * S + 3 * gap + 12, S + 26); ctx.strokeStyle = 'rgba(255,214,150,.22)'; ctx.lineWidth = .7; ctx.strokeRect(x1 - 6, y1 - 8, 4 * S + 3 * gap + 12, S + 26);
    this.ids.forEach((id, i) => { const X = x1 + i * (S + gap), k = this.k[i], Y = y1 + k * 11, bd = woodTex('sl' + i, 264, 264, ['#a2703e', '#9a6838', '#a87442', '#946234'][i], 13 + i * 7); ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.8)'; ctx.shadowBlur = (6 - 4 * k) * SCALE; ctx.shadowOffsetY = (2.6 - 2 * k) * SCALE; ctx.drawImage(bd, X, Y, S, S); ctx.restore(); carve(id, X + 9, Y + 9, S - 18); if (k > .02) { ctx.fillStyle = `rgba(14,5,2,${.38 * k})`; ctx.fillRect(X, Y, S, S); } ctx.strokeStyle = 'rgba(30,12,4,.8)'; ctx.lineWidth = 1; ctx.strokeRect(X + .5, Y + .5, S - 1, S - 1); this.zone(id, X, y1, S, S + 11, () => this.push(id), { fr: [X, Y, S, S] }); });
    if (this.open > 0) { const o = easeOut(this.open); ctx.fillStyle = `rgba(255,232,180,${.75 * Math.sin(this.open * Math.PI)})`; ctx.fillRect(x + 8, y + h - 14 - o * 4, w - 16, 3 + o * 9); }
    if (!this.locked) this.hand(); ctx.save(); const n = this.note; const s = n && n.t < 6 ? n.s : this.seq.length ? '' : 'Four slides. They will all go in. The order is the lock.'; if (s) wrap(s, w - 10, 12, false, true).slice(0, 3).forEach((l, i) => text(l, VW / 2, y + h + 10 + i * 15, { size: 12, italic: true, align: 'center', color: '#e6d8b8' })); ctx.restore(); ctx.restore();
  }
}

/* ---------------------------------------------------------------- Father's alphabet: seven parts, seven colours */
const PARTS = [['木', 'tree'], ['火', 'fire'], ['土', 'earth'], ['金', 'metal'], ['水', 'water'], ['人', 'person'], ['身', 'body']];
const HUES = [['色', 'plain', '#e9dcc0'], ['青', 'blue', '#2f5d8c'], ['黄', 'yellow', '#c79422'], ['赤', 'red', '#a92e24'], ['白', 'white', '#f7f3ea'], ['黒', 'black', '#1c181b'], ['紫', 'purple', '#6a3f7c']];
const IROHA = [
  'いi ろro はha にni ほho へhe とto', 'ちchi りri ぬnu るru をwo わwa かka', 'よyo たta れre そso つtsu ねne なna', 'らra むmu うu ゐwi のno おo くku',
  'やya まma けke ふfu こko えe てte', 'あa さsa きki ゆyu めme みmi しshi', 'ゑwe ひhi もmo せse すsu んn'].map(r => r.split(' ').map(s => [s[0], s.slice(1)]));
/* what can be read with it: [part, colour] */
const SIGNS = {
  yuki: { t: 'The camellia note', s: [[3, 5], [2, 5]], on: () => has('camellia') || F('yukiRevealed'), where: 'At the foot of the strip tied to the camellia.' },
  sota: { t: 'Scratches on the well', s: [[3, 2], [1, 2]], on: () => F('wellSeen'), where: 'Low on the well curb of Kagenuma, at the height of a child.' },
  tsubaki: { t: 'A strip under a stone', s: [[4, 2], [2, 0], [2, 5]], on: () => F('stripSeen'), where: 'On the plateau above Akame, under a flat stone with a dead camellia on it.' },
  yamakawa: { t: 'The crows\' order of the night', s: [[0, 4], [1, 4], null, [6, 1], [5, 1]], on: () => F('orderSeen'), where: 'Nailed to a post in the storehouse of Kuroiwa.' },
};
const signText = q => q ? HUES[q[1]][1] === 'plain' ? PARTS[q[0]][1] + ', plain' : PARTS[q[0]][1] + ' beside ' + HUES[q[1]][1] : '';
/* two small characters written as one: the part on the left, the colour on the right */
function drawSign(q, cx, cy, s, col) { ctx.save(); ctx.translate(cx, cy); ctx.save(); ctx.scale(.62, 1); text(PARTS[q[0]][0], -s * .40, -s * .62, { size: s, fam: 'b', align: 'center', color: col || '#1c1416', shadow: false }); ctx.restore(); ctx.save(); ctx.translate(s * .28, 0); ctx.scale(.66, 1); text(HUES[q[1]][0], 0, -s * .62, { size: s, fam: 'b', align: 'center', color: col || '#1c1416', shadow: false }); ctx.restore(); ctx.restore(); }
class CipherPuzzle extends Puzzle {
  constructor(id) { super('Father\'s alphabet', '忍'); this.sel = id && SIGNS[id] ? id : Object.keys(SIGNS).find(k => SIGNS[k].on() && !F('read_' + k)) || Object.keys(SIGNS).find(k => SIGNS[k].on()) || null; this.i = 0; this.bad = null; this.load(); }
  load() { const S = this.sel && SIGNS[this.sel]; this.got = S ? S.s.map(() => F('read_' + this.sel)) : []; this.i = S ? S.s.findIndex((q, j) => q && !this.got[j]) : -1; }
  step(dt) { if (this.bad && (this.bad.t += dt) > .5) this.bad = null; if (this.locked && (this.lt += dt) > 1.5) this.finish(this.sel); }
  pick(p, h) {
    if (!F('poem')) { Snd.sfx('buzz'); this.say('Forty-nine squares and not one of them filled in. "If you know the song, you know the squares," Father said. There is a song every child sings.'); return; }
    if (this.i < 0) { Snd.sfx('cursor'); const c = (IROHA[h] || [])[p]; this.say(c ? PARTS[p][1] + ' and ' + HUES[h][1] + ': ' + c[1] + '.' : 'This square was always empty.'); return; } const q = SIGNS[this.sel].s[this.i];
    if (q[0] === p && q[1] === h) { this.got[this.i] = true; Snd.sfx('tile'); const S = SIGNS[this.sel]; this.i = S.s.findIndex((z, j) => z && !this.got[j]); if (this.i < 0) { setF('read_' + this.sel); Snd.sfx('chime'); this.locked = true; this.lt = 0; } }
    else { this.bad = { p, h, t: 0 }; Snd.sfx('buzz'); this.say(q[0] === p ? 'The part is right. The colour is not.' : q[1] === h ? 'The colour is right. The part is not.' : 'No. Look at the two halves of the sign one at a time.'); }
  }
  draw() {
    this.zones = []; ctx.save(); const w = Math.min(462, VW - 16), h = 254, [x, y] = this.sheet(w, h), S = this.sel && SIGNS[this.sel], poem = F('poem'), cs = 25.5, gx = x + w - 7 * cs - 20, gy = y + 60;
    // the grid
    PARTS.forEach(([k, n], p) => { text(k, gx + p * cs + cs / 2, gy - 26, { size: 14, fam: 'b', align: 'center', color: '#2a1c1c', shadow: false }); text(n, gx + p * cs + cs / 2, gy - 10.6, { size: n.length > 5 ? 8 : 8.8, align: 'center', color: '#4a3428', shadow: false }); });
    HUES.forEach(([k, n, c], r) => { const Y = gy + r * cs; ctx.fillStyle = c; ctx.strokeStyle = 'rgba(40,24,16,.6)'; ctx.lineWidth = .7; ctx.beginPath(); ctx.arc(gx - 10, Y + cs / 2, 7.4, 0, 7); ctx.fill(); ctx.stroke(); text(k, gx - 10, Y + cs / 2 - 5.8, { size: 9.6, fam: 'b', align: 'center', color: r === 0 || r === 4 || r === 2 ? '#1c1416' : '#fff6e2', shadow: false }); text(n, gx - 20, Y + cs / 2 - 5.4, { size: 9.4, align: 'right', color: '#4a3428', shadow: false }); });
    for (let r = 0; r < 7; r++) for (let p = 0; p < 7; p++) { const X = gx + p * cs, Y = gy + r * cs, c = (IROHA[r] || [])[p], bad = this.bad && this.bad.p === p && this.bad.h === r; ctx.fillStyle = bad ? `rgba(168,46,36,${.5 - this.bad.t})` : (p + r) % 2 ? 'rgba(70,46,28,.05)' : 'rgba(70,46,28,.10)'; ctx.fillRect(X, Y, cs, cs); ctx.strokeStyle = 'rgba(58,40,26,.38)'; ctx.lineWidth = .5; ctx.strokeRect(X, Y, cs, cs); if (poem && c) { text(c[0], X + cs / 2, Y + .8, { size: 12.6, fam: 'm', align: 'center', color: '#2a1c1c', shadow: false }); text(c[1], X + cs / 2, Y + 14.2, { size: 9, align: 'center', color: '#5e4030', shadow: false }); } this.zone('g' + p + '_' + r, X, Y, cs, cs, () => this.pick(p, r), { pad: 0, fr: [X + 2.4, Y + 2.4, cs - 4.8, cs - 4.8] }); }
    // the inscription
    const lx = x + 18, lw = gx - 48 - lx - 6, cx = lx + lw / 2;
    if (S) { wrap(S.t, lw, 12.5, false).slice(0, 2).forEach((l, i) => text(l, cx, y + 40 + i * 14, { size: 12.5, fam: 'm', align: 'center', color: '#8c2a20', shadow: false })); const n = S.s.length, st = Math.min(46, lw / n), x0 = cx - st * (n - 1) / 2, sy = y + 98;
      S.s.forEach((q, j) => { if (!q) { uiDia(x0 + j * st, sy, 2.2, '#6a5444'); return; } const on = j === this.i; if (on) inkImg('enso', x0 + j * st - 23, sy - 24, 46, 46, VERM, .55 + .2 * Math.sin(this.t * 4)); drawSign(q, x0 + j * st, sy + 2, Math.min(27, st * .66)); if (this.got[j]) { const c = IROHA[q[1]][q[0]]; text(c[0], x0 + j * st, sy + 21, { size: 19, fam: 'm', align: 'center', color: '#a02a1e', shadow: false }); text(c[1], x0 + j * st, sy + 43, { size: 11, align: 'center', color: '#a02a1e', shadow: false }); } });
      if (this.i >= 0) this.foot(lx, y + 166, lw, signText(S.s[this.i]) + '.'); else { ctx.save(); text('"' + S.s.map(q => q ? IROHA[q[1]][q[0]][1] : '·').join('') + '"', cx, y + 160, { size: 19, fam: 'm', align: 'center', color: '#2a1c1c', shadow: false }); ctx.restore(); this.foot(lx, y + 186, lw, S.where); } } else this.foot(lx, y + 100, lw, 'Seven parts, seven colours, forty-nine signs that are in no dictionary. You have nothing to read with it yet.');
    const L = Object.keys(SIGNS).filter(k => SIGNS[k].on()); if (L.length > 1) L.forEach((k, j) => { const X = cx + (j - (L.length - 1) / 2) * 28, on = k === this.sel; ctx.fillStyle = on ? '#8c2a20' : F('read_' + k) ? '#8a7458' : 'rgba(90,64,40,.25)'; ctx.beginPath(); ctx.arc(X, y + h - 20, on ? 6 : 4.8, 0, 7); ctx.fill(); this.zone('s' + k, X - 13, y + h - 33, 26, 26, () => { this.sel = k; this.load(); this.note = null; Snd.sfx('tab'); }, { pad: 1 }); });
    this.hand(); ctx.restore();
  }
}

/* ---------------------------------------------------------------- seven coins worth four */
class CoinPuzzle extends Puzzle {
  constructor() { super('The offering box', '銭'); this.g = 0; this.w = 0; this.tilt = 0; }
  val() { return this.g + this.w * .25; }
  step(dt) { const v = this.g + this.w ? this.val() - 4 : -4; this.tilt += (clamp(v / 4, -1, 1) * .22 - this.tilt) * Math.min(1, dt * 4.5); if (this.locked && (this.lt += dt) > 1.4) this.finish(true); }
  offer() { const n = this.g + this.w; if (n === 7 && this.val() === 4) { this.locked = true; this.lt = 0; Snd.sfx('bell'); this.say('The bell answers.', '#8c2a20'); return; } Snd.sfx('block'); this.say(!n ? 'The bell gives a dull knock. An empty hand is also an answer, but not this one.' : n !== 7 ? (n < 7 ? 'Too few. ' : 'Too many. ') + 'Seven coins, for the seven days the dead still hear us.' : this.val() > 4 ? 'Seven coins, but worth more than four. The beam sinks. The box keeps nothing.' : 'Seven coins, but worth less than four. The beam rises. The box keeps nothing.'); }
  coin(x, y, r, worn) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = 'rgba(20,10,4,.4)'; ctx.beginPath(); ctx.ellipse(.6, .9, r, r * .96, 0, 0, 7); ctx.fill(); ctx.fillStyle = worn ? '#7c6a48' : '#c08f42'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.rect(r * .27, -r * .27, -r * .54, r * .54); ctx.fill('evenodd'); ctx.strokeStyle = worn ? 'rgba(40,28,14,.5)' : '#f0d28a'; ctx.lineWidth = r * .12; ctx.beginPath(); ctx.arc(0, 0, r * .84, worn ? 0 : 2.6, worn ? 7 : 5.6); ctx.stroke(); if (!worn) for (const [k, X, Y] of [['永', 0, -.93], ['樂', 0, .27], ['通', .60, -.33], ['寳', -.60, -.33]]) text(k, X * r, Y * r, { size: r * .56, fam: 'm', align: 'center', color: '#5a3814', shadow: false }); else { ctx.strokeStyle = 'rgba(30,20,10,.45)'; ctx.lineWidth = .5; ctx.beginPath(); ctx.moveTo(-r * .7, r * .2); ctx.lineTo(-r * .3, r * .5); ctx.moveTo(r * .5, -r * .6); ctx.lineTo(r * .7, -r * .2); ctx.stroke(); } ctx.restore(); }
  draw() {
    this.zones = []; ctx.save(); const w = Math.min(400, VW - 20), h = 250, [x, y] = this.sheet(w, h), cx = x + w / 2; wrap('"Seven coins, for the seven days the dead still hear us. Worth four, for the four roads."', w - 60, 12, false, true).forEach((l, i) => text(l, cx, y + 37 + i * 14.5, { size: 12, italic: true, align: 'center', color: '#3a2a24', shadow: false }));
    const by = y + 88, L = 118, a = this.tilt; ctx.save(); ctx.translate(cx, by); ctx.strokeStyle = '#2a1c16'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 76); ctx.moveTo(-18, 76); ctx.lineTo(18, 76); ctx.stroke(); ctx.rotate(a); ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(-L, 0); ctx.quadraticCurveTo(0, -5, L, 0); ctx.stroke(); ctx.fillStyle = '#a07a44'; ctx.beginPath(); ctx.arc(0, -2, 3, 0, 7); ctx.fill(); ctx.restore();
    const pan = (sx, fn) => { const px = cx + Math.cos(a) * L * sx, py = by + Math.sin(a) * L * sx; ctx.strokeStyle = 'rgba(42,28,22,.8)'; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 30, py + 34); ctx.moveTo(px, py); ctx.lineTo(px + 30, py + 34); ctx.stroke(); fn(px, py + 33); ctx.fillStyle = '#4a3020'; ctx.beginPath(); ctx.moveTo(px - 33, py + 33.5); ctx.quadraticCurveTo(px, py + 48, px + 33, py + 33.5); ctx.fill(); };
    pan(-1, (px, py) => { ctx.fillStyle = '#5f5a52'; rrect(px - 15, py - 15, 30, 16, 3); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fillRect(px - 13, py - 14, 26, 2.4); text('四', px, py - 13, { size: 11, fam: 'b', align: 'center', color: '#e8dcc0', shadow: false }); });
    pan(1, (px, py) => { let n = 0; const put = worn => { const q = n % 4, r = Math.floor(n / 4); this.coin(px - 18 + q * 12, py - 4.6 - r * 6, 6.6, worn); n++; }; for (let i = 0; i < this.g; i++) put(false); for (let i = 0; i < this.w; i++) put(true); });
    const row = (X, id, worn, lab) => { const n = worn ? this.w : this.g; this.coin(X - 46, y + 190, 12, worn); text(lab, X + 14, y + 165.5, { size: 9.5, align: 'center', color: '#5a4636', shadow: false }); text(String(n), X + 14, y + 180, { size: 19, fam: 'm', align: 'center', color: '#2a1c1c', shadow: false }); for (const [s, d, q] of [['−', -1, -12], ['+', 1, 40]]) { const bx = X + q - 11, byy = y + 180; ctx.fillStyle = '#2a1c1c'; rrect(bx, byy, 22, 22, 4); ctx.fill(); text(s, bx + 11, byy + 2, { size: 15, bold: true, align: 'center', color: '#f4e8cc', shadow: false }); this.zone(id + d, bx, byy, 22, 22, () => { const k = worn ? 'w' : 'g', v = clamp(this[k] + d, 0, 9); if (v !== this[k]) { this[k] = v; Snd.sfx('coin'); } else Snd.sfx('buzz'); this.note = null; }, { pad: 6 }); } };
    row(cx - 126, 'g', false, 'good coins'); row(cx + 8, 'w', true, 'worn coins'); this.button('offer', 'Pull the cord', cx + 124, y + 181, () => this.offer(), { col: '#7a2a22' }); this.foot(x + 30, y + 213, w - 60, 'Four worn coins pass for one good one.'); this.hand(); ctx.restore();
  }
}

/* ---------------------------------------------------------------- two lines of incense, three parts of a watch */
class TrayPuzzle extends Puzzle {
  constructor() { super('Two trays of incense', '香'); this.reset(); this.fresh(); }
  reset() { this.time = 0; this.tr = [{ l: 0, r: 0, out: null }, { l: 0, r: 0, out: null }]; this.run = 0; this.done = null; }
  fresh() { this.say('One line burns for one watch. The bell string runs over both trays.'); }
  left(t) { return Math.max(0, 1 - t.l - t.r); }
  light(i, e) { const t = this.tr[i]; if (this.run || t.out != null) return; const k = e ? 'R' : 'L'; if (t[k]) { Snd.sfx('buzz'); return; } t[k] = 1; Snd.sfx('lantern'); this.note = null; }
  go() { if (!this.tr.some(t => t.out == null && (t.L || t.R))) { Snd.sfx('buzz'); this.say('Nothing is burning.'); return; } this.run = 1; Snd.sfx('cursor'); }
  step(dt) {
    if (this.locked) { this.lt += dt; if (this.lt > 1.7) this.finish(true); return; } if (!this.run) return; const d = dt * .16; let ends = 1e9; for (const t of this.tr) if (t.out == null) { const v = (t.L ? 1 : 0) + (t.R ? 1 : 0); if (v) ends = Math.min(ends, this.left(t) / v); } const q = Math.min(d, ends); this.time += q; for (const t of this.tr) if (t.out == null) { if (t.L) t.l += q; if (t.R) t.r += q; if (this.left(t) < 1e-4) { t.out = this.time; this.run = 0; this.bell(t); } } if (this.time > 1.0001) this.run = 0;
  }
  bell(t) {
    const v = Math.round(t.out * 4) / 4, last = this.tr.every(q => q.out != null); if (Math.abs(t.out - .75) < .02) { Snd.sfx('bell'); this.locked = true; this.lt = 0; this.say('The string burns through. The bell drops. Hounds, bowls, boots, a gate. And then the yard is quiet.', '#8c2a20'); return; }
    Snd.sfx('block'); this.say(Math.abs(t.out - .5) < .02 ? 'Half a watch. One line is ash. The other is still burning.' : last ? 'A whole watch gone. Outside the hounds are fed, somebody swears, and nothing is different. There is fresh incense in the drawer.' : 'That line is ash.');
  }
  draw() {
    this.zones = []; ctx.save(); const w = Math.min(430, VW - 16), h = 250, [x, y] = this.sheet(w, h), L = w - 130, x0 = x + 65; wrap('"Hounds are fed when the bell falls. The guard changes at three parts of the watch. Never let both happen together."', w - 56, 11, false, true).forEach((l, i) => text(l, x + w / 2, y + 36 + i * 13, { size: 11, italic: true, align: 'center', color: '#3a2a24', shadow: false })); kao('hanzaki', x + w / 2 + 96, y + 57, 17);
    text('watch', x0 - 33, y + 71, { size: 9, align: 'center', color: '#6a5444', shadow: false }); ctx.strokeStyle = 'rgba(58,40,26,.55)'; ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(x0, y + 82); ctx.lineTo(x0 + L, y + 82); ctx.stroke(); for (let q = 0; q <= 4; q++) { ctx.fillStyle = q === 3 ? '#a92e24' : '#2a1c1c'; ctx.beginPath(); ctx.arc(x0 + L * q / 4, y + 82, q === 3 ? 3.4 : 2.2, 0, 7); ctx.fill(); } inkImg('enso', x0 + L * clamp(this.time, 0, 1) - 6, y + 76, 12, 12, '#a92e24', .95);
    this.tr.forEach((t, i) => { const Y = y + 96 + i * 46; ctx.fillStyle = '#2b1d16'; rrect(x0 - 16, Y, L + 32, 32, 4); ctx.fill(); ctx.fillStyle = '#b9b0a2'; rrect(x0 - 12, Y + 4, L + 24, 24, 3); ctx.fill(); const r = seeded(31 + i); for (let k = 0; k < 130; k++) { ctx.fillStyle = r() < .5 ? 'rgba(255,255,255,.35)' : 'rgba(80,70,60,.22)'; ctx.fillRect(x0 - 11 + r() * (L + 22), Y + 5 + r() * 22, 1.1, .8); }
      const a = x0 + L * t.l, b = x0 + L * (1 - t.r), my = Y + 16; ctx.fillStyle = '#d9d4cb'; if (t.l > 0) ctx.fillRect(x0, my - 1.6, a - x0, 3.2); if (t.r > 0) ctx.fillRect(b, my - 1.6, x0 + L - b, 3.2); if (t.out == null) { ctx.fillStyle = '#4a3018'; ctx.fillRect(a, my - 2.1, b - a, 4.2); ctx.fillStyle = '#7a5228'; ctx.fillRect(a, my - 2.1, b - a, 1.4); } for (const px of [x0, x0 + L]) { ctx.fillStyle = '#5a4030'; ctx.fillRect(px - 1, Y + 6, 2, 20); }
      const ember = (X, on) => { if (!on || t.out != null) return; const g = ctx.createRadialGradient(X, my, 0, X, my, 9), f = .7 + .3 * Math.sin(this.t * 9 + X); g.addColorStop(0, `rgba(255,170,70,${.95 * f})`); g.addColorStop(.35, 'rgba(230,70,20,.55)'); g.addColorStop(1, 'rgba(230,70,20,0)'); ctx.fillStyle = g; ctx.fillRect(X - 9, my - 9, 18, 18); ctx.strokeStyle = 'rgba(90,84,80,.34)'; ctx.lineWidth = 1.1; ctx.beginPath(); for (let k = 0; k < 9; k++) { const yy = my - 3 - k * 3.4, xx = X + Math.sin(this.t * 1.6 + k * .7 + i) * k * .55; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }; ember(a, t.L); ember(b, t.R);
      for (const [e, X, on] of [[0, x0 - 36, t.L], [1, x0 + L + 36, t.R]]) { const off = on || t.out != null || this.run; ctx.save(); ctx.globalAlpha *= off ? .35 : 1; inkSeal('火', X, my, 24, '#a92e24'); ctx.restore(); if (!off) this.zone('l' + i + e, X - 13, my - 13, 26, 26, () => this.light(i, e), { pad: 5 }); } });
    this.button('wait', this.run ? '. . .' : 'Wait', x + w / 2 - 70, y + 190, () => this.go(), { off: this.run, w: 92 }); this.button('new', 'Fresh incense', x + w / 2 + 62, y + 190, () => { this.reset(); Snd.sfx('page'); this.fresh(); }, { off: this.run, col: '#5a4030' }); this.foot(x + 24, y + 217, w - 48, 'Any end can be lit, at any pause.'); this.hand(); ctx.restore();
  }
}

/* ---------------------------------------------------------------- put four things in the order they happened */
class OrderPuzzle extends Puzzle {
  constructor(o) { super(o.title, o.kanji); this.o = o; this.seq = []; }
  step(dt) { if (this.locked && (this.lt += dt) > 1.6) this.finish(true); }
  pick(i) { if (this.seq.includes(i)) { this.seq = this.seq.filter(q => q !== i); Snd.sfx('cancel'); return; } this.seq.push(i); Snd.sfx('ok'); this.note = null; if (this.seq.length < this.o.rows.length) return; if (this.seq.join() === this.o.order.join()) { this.locked = true; this.lt = 0; Snd.sfx('chime'); return; } Snd.sfx('buzz'); this.say(this.o.wrong(this.seq)); this.seq = []; }
  draw() {
    this.zones = []; ctx.save(); const w = Math.min(440, VW - 16), h = 248, [x, y] = this.sheet(w, h); text(this.o.ask, x + w / 2, y + 36, { size: 12, italic: true, align: 'center', color: '#3a2a24', shadow: false });
    this.o.rows.forEach((r, i) => { const Y = y + 56 + i * 36, n = this.seq.indexOf(i); ctx.fillStyle = n >= 0 ? 'rgba(150,60,30,.14)' : 'rgba(70,46,28,.07)'; rrect(x + 22, Y, w - 44, 32, 3); ctx.fill(); if (n >= 0) inkSeal('一二三四'[n], x + 40, Y + 16, 23, '#a92e24'); else { ctx.strokeStyle = 'rgba(58,40,26,.4)'; ctx.lineWidth = .8; ctx.beginPath(); ctx.arc(x + 40, Y + 16, 8, 0, 7); ctx.stroke(); } const L = wrap(r, w - 100, 11); L.slice(0, 2).forEach((l, j) => text(l, x + 60, Y + (L.length > 1 ? 3 : 9.5) + j * 13, { size: 11, color: '#2a1c1c', shadow: false })); this.zone('r' + i, x + 22, Y, w - 44, 32, () => this.pick(i), { pad: 1 }); });
    this.foot(x + 24, y + 204, w - 48, 'Touch them in order, the oldest first.'); this.hand(); ctx.restore();
  }
}

/* ---------------------------------------------------------------- a word is called, and you have a breath to answer */
class WordCall extends Widget {
  constructor(o) { super(); this.o = o; this.t = 0; this.i = 0; this.got = null; this.z = []; }
  update(dt) { this.t += dt; if (this.got == null) { if (Input.take('left') || Input.take('up')) { this.i = 0; Snd.sfx('cursor'); } if (Input.take('right') || Input.take('down')) { this.i = 1; Snd.sfx('cursor'); } if (this.t > .35 && Input.take('ok')) this.pick(this.i); else if (this.t > .35 + this.o.time) this.pick(-1); } else if (this.t - this.at > .45) this.finish(this.got); }
  pick(i) { if (this.got != null) return; this.got = i; this.at = this.t; Snd.sfx(i < 0 ? 'buzz' : 'ok'); }
  tap(lx, ly) { if (this.t < .35) return; this.z.forEach(([x, y, w, h], i) => { if (lx >= x && lx < x + w && ly >= y && ly < y + h) { this.i = i; this.pick(i); } }); }
  draw() {
    const k = easeOut(this.t / .25), cx = VW / 2; ctx.save(); ctx.globalAlpha = k; inkImg('ground', -OX / SCALE - 2, VH - 132, VW + 2 * OX / SCALE + 4, 146, INK, .95); text(this.o.who, cx, VH - 104, { size: 11, fam: 'm', align: 'center', color: '#c0a898', ls: .5 }); text('"' + this.o.word + '."', cx, VH - 91, { size: 24, fam: 'm', align: 'center', color: '#f4ead2' });
    const v = clamp(1 - (this.t - .35) / this.o.time, 0, 1); inkStroke('stroke2', cx - 84, VH - 58, 174, 7, '#050406', .8); hudFill(cx - 80, VH - 56.6, 160, 4, this.got != null ? 0 : v, v < .34 ? '#e2492f' : '#d8b068'); const bw = 118; this.z = [[cx - bw - 10, VH - 44, bw, 30], [cx + 10, VH - 44, bw, 30]]; this.o.opts.forEach((s, i) => { const [x, y, w, h] = this.z[i], on = this.got == null ? this.i === i && (!Input.touch || Input.padOn) : this.got === i; inkStroke('stroke', x - 4, y, w + 12, h, on ? VERM : '#3a2c28', .95); text(s, x + w / 2, y + 7, { size: 13.5, fam: 'm', align: 'center', color: '#fbeccb' }); }); ctx.restore();
  }
}
cv.addEventListener('pointerdown', e => { const top = UI.top(); if (top instanceof WordCall) top.tap((e.clientX * UIR - OX) / SCALE, (e.clientY * UIR - OY) / SCALE); });

/* ---------------------------------------------------------------- the cat's eyes, which are a clock */
const CATEYE = ['round', 'egg', 'seed', 'needle', 'seed', 'egg', 'round', 'egg', 'seed', 'round', 'seed', 'egg'];
class CatEyes extends Puzzle {
  constructor(h) { super(null); this.h = h; this.o = { round: 1, egg: .66, seed: .34, needle: .07 }[CATEYE[h]]; }
  draw() {
    this.zones = [{ id: 'x', x: VW / 2, y: VH, w: 0, h: 0, fn: () => this.finish(true) }]; ctx.save(); const k = easeOut(this.t / .35), cx = VW / 2, cy = VH / 2 - 20; ctx.globalAlpha = k; ctx.fillStyle = 'rgba(6,5,8,.62)'; ctx.fillRect(-OX, -OY, VW + 2 * OX, VH + 2 * OY); this.box = null;
    // a face with no edge: fur that comes out of the dark, ears, a nose
    const r = seeded(9); ctx.save(); ctx.translate(cx, cy + 8); ctx.scale(1.55, 1); const g = ctx.createRadialGradient(0, 0, 8, 0, 4, 132); g.addColorStop(0, 'rgba(98,68,42,.98)'); g.addColorStop(.42, 'rgba(66,44,27,.95)'); g.addColorStop(.74, 'rgba(34,22,14,.72)'); g.addColorStop(1, 'rgba(12,8,6,0)'); ctx.fillStyle = g; ctx.fillRect(-140, -140, 280, 290); ctx.restore(); ctx.lineCap = 'round';
    for (const e of [-1, 1]) { const q = ctx.createLinearGradient(cx + e * 96, cy - 128, cx + e * 84, cy - 40); q.addColorStop(0, 'rgba(58,38,24,.95)'); q.addColorStop(1, 'rgba(66,44,27,0)'); ctx.fillStyle = q; ctx.beginPath(); ctx.moveTo(cx + e * 44, cy - 62); ctx.quadraticCurveTo(cx + e * 78, cy - 118, cx + e * 118, cy - 132); ctx.quadraticCurveTo(cx + e * 140, cy - 84, cx + e * 136, cy - 34); ctx.fill(); const p = ctx.createLinearGradient(cx + e * 104, cy - 112, cx + e * 92, cy - 48); p.addColorStop(0, 'rgba(150,96,78,.55)'); p.addColorStop(1, 'rgba(120,76,60,0)'); ctx.fillStyle = p; ctx.beginPath(); ctx.moveTo(cx + e * 72, cy - 66); ctx.quadraticCurveTo(cx + e * 92, cy - 100, cx + e * 113, cy - 113); ctx.quadraticCurveTo(cx + e * 126, cy - 76, cx + e * 118, cy - 44); ctx.fill(); }
    for (let i = 0; i < 1500; i++) { const a = r() * 6.283, d = Math.sqrt(r()), x = cx + Math.cos(a) * d * 192, y = cy + 8 + Math.sin(a) * d * 118, s = Math.abs(x - cx) < 12 ? 0 : Math.sign(x - cx), L = (6 + r() * 9) * (1.1 - d * .3), al = (1 - d * d) * .9, c = r(); ctx.strokeStyle = c < .34 ? 'rgba(18,11,7,' + al * .6 + ')' : c < .52 ? 'rgba(214,164,104,' + al * .34 + ')' : 'rgba(136,94,56,' + al * .45 + ')'; ctx.lineWidth = .55 + r() * .5; const up = y < cy - 4 ? -1 : 1, k = Math.min(1, Math.abs(x - cx) / 60); ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + s * L * .4 * k, y + up * L * .4, x + s * L * (.25 + .7 * k), y + up * L * (1 - .45 * k)); ctx.stroke(); }
    for (const [x0, x1] of [[-15, -30], [-5, -9], [5, 9], [15, 30]]) for (let i = 0; i < 70; i++) { const t = r(), u = 1 - t, X = u * u * x0 + 2 * u * t * x0 * 1.2 + t * t * x1 * 1.6, Y = -34 * u * u - 124 * u * t - 88 * t * t, w = 3.4 * Math.sin(Math.PI * (.12 + .8 * t)), o = (r() - .5) * 2 * w; ctx.strokeStyle = `rgba(16,9,6,${.25 + r() * .4})`; ctx.lineWidth = .7 + r() * .8; ctx.beginPath(); ctx.moveTo(cx + X + o, cy + Y); ctx.lineTo(cx + X + o + x1 * .12 + (r() - .5) * 2, cy + Y - 5 - r() * 6); ctx.stroke(); }
    ctx.fillStyle = '#7a4238'; ctx.beginPath(); ctx.moveTo(cx - 11, cy + 47); ctx.quadraticCurveTo(cx, cy + 43, cx + 11, cy + 47); ctx.quadraticCurveTo(cx + 7, cy + 56, cx, cy + 59); ctx.quadraticCurveTo(cx - 7, cy + 56, cx - 11, cy + 47); ctx.fill(); ctx.strokeStyle = 'rgba(14,8,6,.8)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx, cy + 59); ctx.lineTo(cx, cy + 67); ctx.moveTo(cx - 19, cy + 72); ctx.quadraticCurveTo(cx - 5, cy + 76, cx, cy + 67); ctx.quadraticCurveTo(cx + 5, cy + 76, cx + 19, cy + 72); ctx.stroke();
    ctx.strokeStyle = 'rgba(236,224,198,.5)'; ctx.lineWidth = .7; for (const e of [-1, 1]) for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(cx + e * 24, cy + 56 + i * 4); ctx.quadraticCurveTo(cx + e * 80, cy + 46 + i * 9, cx + e * (138 + i * 4), cy + 50 + i * 15); ctx.stroke(); }
    // two eyes, mirrored; wet, with the shadow of the lid lying on them
    const bl = this.t % 4.2 > 4.02 ? .08 : 1; for (const s of [-1, 1]) { const q0 = seeded(21); ctx.save(); ctx.translate(cx + s * 66, cy); ctx.scale(s, 1); ctx.rotate(-.10); const lid = () => { ctx.beginPath(); ctx.moveTo(-43, 8); ctx.quadraticCurveTo(-10, -40 * bl, 43, -9); ctx.quadraticCurveTo(12, 36 * bl, -43, 8); ctx.closePath(); };
      for (let i = 0; i < 6; i++) { lid(); ctx.lineWidth = 17 - i * 2.4; ctx.lineJoin = 'round'; ctx.strokeStyle = `rgba(16,9,6,${.12 + i * .10})`; ctx.stroke(); } ctx.fillStyle = '#0e0806'; ctx.fill(); ctx.save(); ctx.clip();
      const q = ctx.createRadialGradient(0, -1, 4, 0, -2, 34); q.addColorStop(0, '#e2dc78'); q.addColorStop(.42, '#b9ae3a'); q.addColorStop(.74, '#7d7f24'); q.addColorStop(.93, '#3a3f12'); q.addColorStop(1, '#14140a'); ctx.fillStyle = q; ctx.fillRect(-45, -45, 90, 90);
      for (let i = 0; i < 170; i++) { const a = q0() * 6.283, r0 = 9 + q0() * 12, r1 = r0 + 4 + q0() * 11, c = q0(), w = (q0() - .5) * .14; ctx.strokeStyle = c < .45 ? 'rgba(46,52,12,.34)' : c < .8 ? 'rgba(248,240,150,.24)' : 'rgba(150,96,26,.30)'; ctx.lineWidth = .4 + q0() * .9; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r0, -2 + Math.sin(a) * r0); ctx.lineTo(Math.cos(a + w) * r1, -2 + Math.sin(a + w) * r1); ctx.stroke(); }
      const rx = Math.max(1.7, 19 * this.o); for (let i = 0; i < 4; i++) { ctx.fillStyle = `rgba(8,5,6,${[.25, .4, .7, 1][i]})`; ctx.beginPath(); ctx.ellipse(0, -2, rx + 2.4 - i * .8, 22.4 - i * .8, 0, 0, 7); ctx.fill(); }
      const sh = ctx.createLinearGradient(0, -24, 0, 22); sh.addColorStop(0, 'rgba(10,5,4,.88)'); sh.addColorStop(.34, 'rgba(10,5,4,.30)'); sh.addColorStop(.62, 'rgba(10,5,4,0)'); sh.addColorStop(1, 'rgba(255,240,190,.12)'); ctx.fillStyle = sh; ctx.fillRect(-45, -45, 90, 90);
      ctx.scale(s, 1); const hl = ctx.createRadialGradient(-9, -8, .4, -9, -8, 6.4); hl.addColorStop(0, 'rgba(255,252,240,.98)'); hl.addColorStop(.42, 'rgba(255,250,232,.8)'); hl.addColorStop(1, 'rgba(255,250,232,0)'); ctx.fillStyle = hl; ctx.beginPath(); ctx.ellipse(-9, -8, 6.4, 4.6, .4, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(214,226,240,.22)'; ctx.beginPath(); ctx.ellipse(11, 9, 7, 2.2, -.35, 0, 7); ctx.fill(); ctx.restore(); ctx.restore(); }
    text({ round: 'Round as a coin.', egg: 'Like an egg on its end.', seed: 'Like the seed of a persimmon.', needle: 'Thin as a needle.' }[CATEYE[this.h]], cx, VH - 62, { size: 15, italic: true, align: 'center', color: '#eadfc2' }); ctx.restore();
  }
  tap() { this.finish(true); }
}

/* ---------------------------------------------------------------- the crow papers, one sheet at a time */
class PapersView extends Puzzle {
  constructor(L) { super(null); this.L = L; this.i = 0; this.back = 0; this.bk = 0; }
  step(dt) { this.bk += (this.back - this.bk) * Math.min(1, dt * 12); }
  go(d) { this.i = (this.i + d + this.L.length) % this.L.length; this.back = 0; this.bk = 0; Snd.sfx('page'); }
  crow(x, y, s, a) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-9, 1); ctx.quadraticCurveTo(-3, -7, 4, -5); ctx.quadraticCurveTo(7, -7, 10, -4); ctx.lineTo(7, -2.4); ctx.quadraticCurveTo(4, 4, -4, 4); ctx.lineTo(-10, 6); ctx.closePath(); ctx.fill(); ctx.restore(); }
  draw() {
    this.zones = []; ctx.save(); const p = PAPERS[this.L[this.i]], w = 236, h = 214, [x, y] = this.sheet(w, h, { bare: 1 }), cx = VW / 2, k = Math.abs(Math.cos(this.bk * Math.PI)), front = this.bk > .5; ctx.save(); ctx.translate(cx, y); ctx.scale(Math.max(.02, k), 1); ctx.translate(-w / 2, 0); paperSheet(0, 0, w, h);
    if (front) { ctx.fillStyle = 'rgba(24,16,16,.86)'; const r = seeded(5 + this.i); for (const [gx, gy, n, st] of [[60, 70, 13, 21], [118, 96, 17, 24], [176, 70, 13, 21], [60, 148, 12, 20], [176, 148, 12, 20]]) for (let i = 0; i < n; i++) { const a = i / n * 6.283, q = i % 3 === 0 ? .45 : 1; this.crow(gx + Math.cos(a) * st * q, gy + Math.sin(a) * st * q * 1.1, .62 + r() * .2, a + 1.57 * (r() < .5 ? 1 : -1)); } inkImg('enso', 96, 74, 44, 44, '#a92e24', .7); }
    else { let yy = 24; for (const q of p.t) { for (const l of wrap(q, w - 52, 12.5, false, true)) { text(l, 26, yy, { size: 12.5, italic: true, color: '#241a1c', shadow: false }); yy += 16; } yy += 6; } if (p.kao) kao(p.kao, w - 74, h - 42, 24); inkSeal(null, w - 40, h - 38, 22, '#8a1e18'); ctx.strokeStyle = 'rgba(255,220,190,.35)'; ctx.lineWidth = .8; for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.ellipse(w - 40, h - 38, i * 2, i * 2.5, .3, 0, p.worn ? 1.2 : 5.4); ctx.stroke(); } if (p.n) wrap(p.n, w - 100, 9.5, false, true).slice(0, 4).forEach((l, i) => text(l, 26, h - 54 + i * 11.5, { size: 9.5, italic: true, color: '#7a4a38', shadow: false })); }
    ctx.restore(); text(p.who, cx, y - 19, { size: 13, fam: 'm', align: 'center', color: '#ecd9ac' }); text((this.i + 1) + ' / ' + this.L.length, cx, y + h + 7, { size: 9.5, align: 'center', color: '#a89a80' });
    this.zone('p', x, y, w, h, () => { if (!this.back) { this.back = 1; Snd.sfx('page'); } else if (this.i < this.L.length - 1) this.go(1); else { Snd.sfx('cancel'); this.finish(false); } }, { pad: 0 }); if (this.L.length > 1) for (const [d, X] of [[-1, x - 34], [1, x + w + 34]]) { inkImg('wash', X - 18, y + h / 2 - 18, 36, 36, INK, .7); uiTri(X, y + h / 2, 6, d < 0 ? 'l' : 'r', '#e6cf9c'); this.zone('n' + d, X - 16, y + h / 2 - 20, 32, 40, () => this.go(d)); } this.hand(); ctx.restore();
  }
}

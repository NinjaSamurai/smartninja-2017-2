'use strict';
/* ===== Skin: ink, paper and the painted icons of the interface ===== */
const UI_IMG = ['stroke', 'stroke2', 'line', 'ground', 'wash', 'enso', 'seal', 'tile', 'sheet'];
const PORTRAITS = ['ren', 'gonbei', 'yuki', 'yuki_mask', 'sota', 'gensai', 'hanzaki', 'tozo', 'informant', 'magistrate', 'priest', 'monk_npc', 'smith', 'oldwoman', 'villager', 'woman', 'villager2', 'child', 'crow2', 'crow', 'looter', 'bandit', 'gate_guard', 'ashigaru', 'merchant', 'ronin', 'innkeep', 'woman2', 'kuro', 'haru', 'mother', 'miko', 'clerk', 'hoshi', 'gunboy'];
const INK = '#0d0c10', PAPER = '#e6d8b8', VERM = '#c0372a', VERM2 = '#e0573f', BONE = '#ece2cb', SUBT = '#bdb096', DIMT = '#8b806c', GOLDT = '#dcb56a', KIC = '#86b4c6', GOODT = '#9fc08a', BADT = '#e08a78';
const Skin = {
  im: {}, por: {}, tc: {},
  async load(onp) {
    let n = 0; const all = UI_IMG.length + PORTRAITS.length, one = (src, set) => new Promise(r => { const i = new Image(); i.onload = i.onerror = () => { if (i.width) set(i); n++; onp && onp(n / all); r(); }; i.src = src; });
    const fonts = document.fonts ? ['16px KText', 'italic 16px KText', 'bold 16px KText', 'bold 16px KMincho', '16px KBrush'].map(f => document.fonts.load(f, f.includes('KBrush') || f.includes('KMincho') ? '影沼A' : 'Aō').catch(() => 0)) : [];
    await Promise.all([...fonts, ...UI_IMG.map(k => one('assets3d/ui/' + k + '.webp', i => (this.im[k] = i))), ...PORTRAITS.map(k => one('assets3d/portraits/' + k + '.webp', i => (this.por[k] = i)))]);
  },
  mp: {}, mapArt(id) { const c = this.mp[id]; if (c === undefined) { this.mp[id] = null; const i = new Image(); i.onload = () => (this.mp[id] = i); i.src = 'assets3d/mapink/' + id + '.webp'; } return c || null; },
  // pictures only a few screens need: fetched the first time somebody asks
  la: {}, uiArt(id) { const c = this.la[id]; if (c === undefined) { this.la[id] = null; const i = new Image(); i.onload = () => (this.la[id] = i); i.src = 'assets3d/ui/' + id + '.webp'; } return c || null; },
  // a mask from the ui folder, dyed in one colour
  tint(name, col) {
    const k = name + col; let c = this.tc[k]; if (c) return c; const i = this.im[name]; if (!i) return null;
    c = this.tc[k] = mkCanvas(i.width, i.height); const g = c.getContext('2d'); g.drawImage(i, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, c.width, c.height); return c;
  },
};
function inkImg(name, x, y, w, h, col, a) { const c = col ? Skin.tint(name, col) : Skin.im[name]; if (!c) return; const g0 = ctx.globalAlpha; ctx.globalAlpha = g0 * (a == null ? 1 : a); ctx.drawImage(c, x, y, w, h); ctx.globalAlpha = g0; }
/* the start and end of a stroke keep their shape, only the middle stretches; `to` 0..1 shows the first part of the stroke */
function inkStroke(name, x, y, w, h, col, a, to) {
  const c = Skin.tint(name, col); if (!c) return; const g0 = ctx.globalAlpha; ctx.globalAlpha = g0 * (a == null ? 1 : a); const k = to == null ? 1 : clamp(to, 0, 1); if (k <= 0) { ctx.globalAlpha = g0; return; }
  if (k < 1) { ctx.save(); ctx.beginPath(); ctx.rect(x - 1, y - h, w * k + 1, h * 3); ctx.clip(); } ctx.drawImage(c, x, y, w, h); if (k < 1) ctx.restore(); ctx.globalAlpha = g0;
}
/* a stroke that carries a word: the solid first half is stretched under all of it, the frayed half only runs out behind */
function inkBar(x, y, w, h, col, a) {
  const c = Skin.tint('stroke', col); if (!c) return; const g0 = ctx.globalAlpha, q = c.width * .44, tail = Math.min(17, w * .25); w = Math.round((x + w) * SCALE + OX) / SCALE - OX / SCALE - x; ctx.globalAlpha = g0 * (a == null ? 1 : a);
  ctx.drawImage(c, 0, 0, q, c.height, x, y, w, h); ctx.drawImage(c, q, 0, c.width - q, c.height, x + w, y, tail, h); ctx.globalAlpha = g0;
}
/* seal stamp with a brushed character */
function inkSeal(ch, cx, cy, s, col, tcol) { inkImg('seal', cx - s / 2, cy - s / 2, s, s, col || VERM); if (ch) text(ch, cx, cy - s * .43, { size: s * .74, fam: 'b', align: 'center', color: tcol || '#f6ead0', raw: 1, shadow: false }); }
/* a tick, for what is done */
function uiCheck(x, y, s, col) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = s * .30; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - s * .5, y + s * .04); ctx.lineTo(x - s * .12, y + s * .42); ctx.lineTo(x + s * .56, y - s * .46); ctx.stroke(); ctx.restore(); }
/* paper sheet: corners keep their size */
function paperSheet(x, y, w, h, a) {
  const i = Skin.im.sheet; if (!i) return; const s = 130, d = Math.min(26, w / 3, h / 3), W = i.width, H = i.height, g0 = ctx.globalAlpha; ctx.globalAlpha = g0 * (a == null ? 1 : a);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 7 * SCALE; ctx.shadowOffsetY = 2 * SCALE; ctx.fillStyle = '#cdbd98'; ctx.fillRect(x + 4, y + 4, w - 8, h - 8); ctx.restore();
  const X = [x, x + d, x + w - d, x + w], Y = [y, y + d, y + h - d, y + h], U = [0, s, W - s, W], V = [0, s, H - s, H], e = .25;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) ctx.drawImage(i, U[c], V[r], U[c + 1] - U[c], V[r + 1] - V[r], X[c] - (c ? e : 0), Y[r] - (r ? e : 0), X[c + 1] - X[c] + (c ? e : 0) + (c < 2 ? e : 0), Y[r + 1] - Y[r] + (r ? e : 0) + (r < 2 ? e : 0));
  ctx.globalAlpha = g0;
}
/* writing on washi: every light colour made for dark ground becomes an ink of the same hue */
let ONPAPER = false; const INKC = {};
function inkOf(c) {
  if (!ONPAPER || c[0] !== '#') return c; const q = INKC[c]; if (q) return q; const f = c.length === 4 ? c.replace(/[0-9a-f]/gi, m => m + m) : c, r = parseInt(f.slice(1, 3), 16) / 255, g = parseInt(f.slice(3, 5), 16) / 255, b = parseInt(f.slice(5, 7), 16) / 255;
  const a = Math.max(r, g, b), i = Math.min(r, g, b), l = (a + i) / 2, d = a - i; if (l < .42) return (INKC[c] = c); const s = d ? d / (1 - Math.abs(2 * l - 1)) : 0; let h = !d ? 0 : a === r ? ((g - b) / d + 6) % 6 : a === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60;
  const red = s > .4 && (h < 24 || h > 340), warm = h > 24 && h < 60, L = red ? .34 : clamp(.62 - l * .54, .13, .40), S = red ? .62 : warm ? (s > .5 ? .55 : .20) : Math.min(.45, s); if (warm && s > .5) h -= 9; return (INKC[c] = `hsl(${h | 0} ${S * 100 | 0}% ${L * 100 | 0}%)`);
}
/* a chosen row on paper: one pull of the brush that stays full under the whole line */
function rowStroke(x, y, w, h, col, a, to) { ctx.save(); ctx.beginPath(); ctx.rect(x + 2, y - h, w - 6, h * 3); ctx.clip(); inkStroke('stroke2', x + 4, y, w * 1.22, h, col, a == null ? .95 : a, to == null ? 1 : to); ctx.restore(); }
function onPaper(f) { const o = ONPAPER; ONPAPER = true; f(); ONPAPER = o; }
/* a sheet of washi with a torn edge, for menus */
function washi(x, y, w, h) { paperSheet(x - 3, y - 3, w + 6, h + 6); }
function drawWin(x, y, w, h, alpha) {
  const a = alpha == null ? 0.9 : alpha; ctx.save();
  const g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, `rgba(11,10,14,${a})`); g.addColorStop(1, `rgba(15,14,19,${a * .94})`);
  ctx.shadowColor = `rgba(8,7,10,${a})`; ctx.shadowBlur = 3.2 * SCALE; ctx.fillStyle = g; rrect(x + 1, y + 1, w - 2, h - 2, 1.2); ctx.fill(); ctx.restore();
  if (h > 16) { ctx.fillStyle = `rgba(230,214,180,${.20 * a})`; ctx.fillRect(x + 5, y + h - 2.2, w - 10, .5); ctx.fillRect(x + 5, y + 1.8, w - 10, .5); }
}
function text(s, x, y, o = {}) {
  ctx.font = font(o.size || 11, o.bold, o.italic, o.fam); ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'alphabetic'; const ls = o.ls && 'letterSpacing' in ctx; if (ls) ctx.letterSpacing = o.ls + 'px';
  const sz = o.size || 11, by = y + sz * (o.fam === 'b' ? .92 : .93); if (o.align === 'center' && ls) x += o.ls / 2;
  if (o.shadow !== false && !(ONPAPER && !o.raw)) { ctx.fillStyle = 'rgba(6,5,8,.62)'; ctx.fillText(s, x + .55, by + .65); }
  ctx.fillStyle = o.raw ? o.color || BONE : inkOf(o.color || BONE); ctx.fillText(s, x, by); if (ls) ctx.letterSpacing = '0px'; ctx.textAlign = 'left';
}
/* a bar pulled with one stroke of the brush */
function bar(x, y, w, h, v, max, col, bg) { ctx.fillStyle = bg || 'rgba(8,7,9,.7)'; ctx.fillRect(x - .5, y - .5, w + 1, h + 1); ctx.fillStyle = col; ctx.fillRect(x, y, Math.max(0, w * clamp(v / max, 0, 1)), h); }
/* small drawn marks (no font symbols, they differ from phone to phone) */
function uiTri(cx, cy, r, dir, col) { ctx.fillStyle = inkOf(col || GOLDT); ctx.save(); ctx.translate(cx, cy); ctx.rotate({ r: 0, d: Math.PI / 2, l: Math.PI, u: -Math.PI / 2 }[dir]); ctx.beginPath(); ctx.moveTo(r, 0); ctx.quadraticCurveTo(-r * .2, -r * .35, -r * .8, -r * .95); ctx.quadraticCurveTo(-r * .35, 0, -r * .8, r * .95); ctx.quadraticCurveTo(-r * .2, r * .35, r, 0); ctx.fill(); ctx.restore(); }
function uiDia(cx, cy, r, col) { ctx.fillStyle = inkOf(col || GOLDT); ctx.beginPath(); ctx.moveTo(cx, cy - r); ctx.lineTo(cx + r * .8, cy); ctx.lineTo(cx, cy + r); ctx.lineTo(cx - r * .8, cy); ctx.fill(); }

/* ---------- painted item icons: 64 x 64 units, ink outline, water colour ---------- */
const ICONC = {}, ARTC = {};
function brushKit(g) {
  const P = s => (typeof s === 'string' ? new Path2D(s) : s), el = (x, y, rx, ry, a) => { const p = new Path2D(); p.ellipse(x, y, rx, ry == null ? rx : ry, a || 0, 0, Math.PI * 2); return p; };
  // fill with a wet shadow at the lower right, light at the upper left, and a contour of uneven weight
  const f = (s, col, o = {}) => {
    const p = P(s); g.fillStyle = col; g.fill(p); g.save(); g.clip(p); const cr = (dx, dy, c) => { const q = new Path2D(); q.rect(-200, -200, 400, 400); const m = new DOMMatrix([1, 0, 0, 1, dx, dy]); q.addPath(p, m); g.fillStyle = c; g.fill(q, 'evenodd'); };
    if (o.sh !== 0) { cr(-3.2 * (o.sh || 1), -3.6 * (o.sh || 1), 'rgba(24,14,26,.30)'); cr(-1.4, -1.6, 'rgba(24,14,26,.16)'); } if (o.hi !== 0) cr(1.8 * (o.hi || 1), 2 * (o.hi || 1), 'rgba(255,250,234,.36)'); g.restore();
    if (o.lw !== 0) { const w = o.lw || 1.7; g.strokeStyle = o.ink || '#17121a'; g.lineJoin = g.lineCap = 'round'; g.lineWidth = w; g.stroke(p); g.save(); g.translate(w * .30, w * .36); g.lineWidth = w * .9; g.globalAlpha *= .8; g.stroke(p); g.restore(); }
    return p;
  };
  const l = (s, col, w = 1.6, a = 1) => { g.save(); g.globalAlpha *= a; g.strokeStyle = col || '#17121a'; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke(P(s)); g.restore(); };
  const d = (x, y, r, col) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); };
  const T = (dx, dy, rot, fn, sc) => { g.save(); g.translate(dx, dy); g.rotate(rot || 0); if (sc) g.scale(sc, sc); fn(); g.restore(); };
  return { P, el, f, l, d, T, g };
}
const ITEM_ART = {
  onigiri(k) { k.f('M32 9 C38 9 42 15 47 25 C53 36 58 44 55 50 C52 56 42 55 32 55 C22 55 12 56 9 50 C6 44 11 36 17 25 C22 15 26 9 32 9Z', '#f3ede0'); for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 4 + (i * 7) % 19; k.l(`M${32 + Math.cos(a) * r} ${34 + Math.sin(a) * r * .8} l2.2 .9`, '#c9bfa8', 1.1); } k.f('M21 38 L43 38 L44 55 Q32 56.5 20 55Z', '#24342a'); k.d(32, 27, 3.4, '#b8303a'); },
  salve(k) { k.f('M16 26 C10 34 10 50 18 55 Q32 60 46 55 C54 50 54 34 48 26Z', '#8f5f3a'); k.f('M14 21 Q32 27 50 21 L49 28 Q32 34 15 28Z', '#e4d5b0'); k.f('M18 14 Q32 9 46 14 L50 21 Q32 27 14 21Z', '#d9c79c'); k.l('M15 25 Q32 31 49 25', '#a03028', 2.2); k.f('M32 36 C25 38 24 47 32 50 C40 47 39 38 32 36Z', '#5f8a4c', { lw: 1.1 }); k.l('M32 38 L32 49', '#2c4a26', 1); },
  hyorogan(k) { k.f('M8 44 Q32 60 56 44 Q52 56 32 57 Q12 56 8 44Z', '#5a3a26'); for (const [x, y, r] of [[21, 38, 9.5], [42, 39, 9.5], [32, 24, 10]]) { k.f(k.el(x, y, r), '#b98a4e'); for (let i = 0; i < 5; i++) k.d(x - 4 + (i * 5) % 9, y - 3 + (i * 3) % 7, .9, '#6e4a24'); } },
  tonic(k) { k.f('M27 5 L37 5 L38 13 L26 13Z', '#5d3d22'); k.f('M27 12 L37 12 C38 16 42 18 42 24 C42 29 39 31 39 33 C48 36 52 41 52 47 C52 56 43 60 32 60 C21 60 12 56 12 47 C12 41 16 36 25 33 C25 31 22 29 22 24 C22 18 26 16 27 12Z', '#b5793a'); k.l('M18 46 C19 41 23 38 28 36', '#e9bd7c', 2.4, .8); k.f('M23.5 31 Q32 35.5 40.5 31 L40.5 35 Q32 39.5 23.5 35Z', '#a8322c', { lw: 1.1 }); k.l('M39 34 C45 37 45 43 49 45 M39 35 C42 40 40 45 43 49', '#a8322c', 2.2); k.l('M29 44 v11 M35 43 v11 M25 47 h14', '#4a2a14', 1.7, .75); },
  gedoku(k) { k.T(30, 31, -.10, () => { k.f('M-13 -24 L11 -24 L11 25 L-13 25Z', '#efe5cb'); k.f('M11 -24 L4 -24 L4 25 L11 25Z', '#d9cba6', { lw: 1.1 }); k.f('M-13 -24 L11 -24 L11 -15 L-13 -17Z', '#dccfab', { lw: 1.1 }); k.l('M-8 -11 h8 M-4.4 -14 v9 M-8 -5.5 q4 2.4 8 0 M-7.5 1 h7.5 M-4 -2.5 v11 M-7.5 5 h7.5', '#241a16', 1.7); k.f('M-7.6 12 h7.4 v7.4 h-7.4z', '#b1352b', { lw: 0 }); }); for (const [x, y] of [[46, 50], [54, 54], [51, 44]]) k.f(k.el(x, y, 4.2), '#3a302a', { lw: 1 }); },
  eyewash(k) { k.f('M10 30 Q32 40 54 30 C54 46 46 57 32 57 C18 57 10 46 10 30Z', '#6b8f93'); k.f(k.el(32, 30, 22, 7.6), '#8fb2b4'); k.f(k.el(32, 31, 17, 5), '#d5e6e2', { lw: 1 }); k.l('M22 31 q5 -2.4 9 0', '#ffffff', 1.4, .8); k.l('M17 44 q15 9 30 0', '#3c5a60', 1.4, .8); k.f('M40 28 C44 18 50 12 57 9 C56 17 51 25 44 31Z', '#5f8a4c'); k.l('M42 30 C47 22 51 16 56 10', '#2c4a26', 1.1); },
  makibishi(k) { const c = (x, y, s, r) => k.T(x, y, r, () => { for (const [a, L, col] of [[-1.5, 21, '#7c7c86'], [.35, 20, '#666670'], [2.75, 20, '#8a8a94'], [1.55, 13, '#54545e']]) k.T(0, 0, a, () => k.f(`M-1 -4.2 L${L} 0 L-1 4.2 Q-4 0 -1 -4.2Z`, col, { lw: 1.4 })); k.d(0, 0, 3, '#5c5c66'); }, s); c(21, 26, .86, 0); c(45, 39, .80, .35); c(20, 50, .52, -.3); },
  horoku(k) { k.f(k.el(30, 38, 20), '#8a4c30'); k.l('M11 33 Q30 42 49 33 M15 25 Q30 32 46 26', '#4a2416', 1.4); k.f('M24 14 L37 14 L39 21 L22 21Z', '#d8c498'); k.l('M31 14 C31 7 40 9 44 5', '#3a2a1c', 2.4); for (let i = 0; i < 7; i++) { const a = i * .9; k.l(`M${46 + Math.cos(a) * 3} ${6 + Math.sin(a) * 3} L${46 + Math.cos(a) * 7.5} ${6 + Math.sin(a) * 7}`, i % 2 ? '#e8a33a' : '#d2492a', 1.7); } k.d(46, 6, 2.6, '#ffe9b0'); },
  smokeball(k) { for (const [x, y, r, a] of [[46, 18, 11, .55], [54, 30, 8, .4], [36, 11, 8, .4]]) { k.g.save(); k.g.globalAlpha = a; k.f(k.el(x, y, r), '#c9c6c2', { lw: 1, ink: '#77747a' }); k.g.restore(); } k.f(k.el(28, 39, 18), '#5d5f68'); k.l('M12 32 Q28 41 45 33 M28 21 C20 30 20 48 28 57 M28 21 C37 30 37 48 28 57', '#33343b', 1.4); k.l('M28 21 C28 14 34 15 36 10', '#d8c498', 2.4); },
  travel_garb(k) { kimono(k, '#a88d62', '#6d5636', '#574a3a'); }, shozoku(k) { kimono(k, '#3b4258', '#23273a', '#9c4a2c'); }, nightsilk(k) { kimono(k, '#4c2c4c', '#26162c', '#b99a56', 1); },
  kusari(k) { kimono(k, '#8f949c', '#5c6068', '#4a3a2c', 2); }, domaru(k) { k.f('M20 12 L44 12 L48 22 L46 40 L18 40 L16 22Z', '#7e2a28'); for (let i = 0; i < 4; i++) k.l(`M${17.4} ${20 + i * 5.6} Q32 ${24 + i * 5.6} ${46.8} ${20 + i * 5.6}`, '#f0d9a4', 1.3); k.f('M6 16 L19 12 L18 32 L5 31Z', '#8f332f'); k.f('M58 16 L45 12 L46 32 L59 31Z', '#8f332f'); for (let i = 0; i < 3; i++) { k.l(`M6 ${20 + i * 4} l12 -1.6 M46 ${18.4 + i * 4} l12 1.6`, '#f0d9a4', 1.1); } k.f('M18 41 L28 41 L27 56 L14 54Z', '#6c2422'); k.f('M29 41 L36 41 L37 57 L27.5 57Z', '#7e2a28'); k.f('M37 41 L46 41 L50 54 L38 56Z', '#6c2422'); k.l('M17 40.6 L47 40.6', '#d9ae4e', 2.4); },
  omamori(k) { k.l('M32 16 C24 4 40 4 32 16', '#d9ae4e', 2.2); k.f('M20 18 L32 13 L44 18 L46 56 L18 56Z', '#b3322c'); k.f('M25 26 h14 v22 h-14z', '#e9d8a8', { lw: 1.1 }); k.l('M32 29 L32 45 M28 33 L36 33 M28.5 39 L35.5 39', '#201820', 1.7); k.l('M20 19 L44 19', '#e6c46a', 1.6); },
  shuko(k) { k.f('M10 38 Q32 28 54 38 L52 52 Q32 44 12 52Z', '#4a3526'); for (const x of [15, 26.5, 38, 49]) k.f(`M${x - 2.6} 38 C${x - 4} 24 ${x - 1} 14 ${x + 4} 6 C${x + 3} 18 ${x + 3} 28 ${x + 2.6} 38Z`, '#aab0b8'); k.l('M12 43 Q32 34 52 43', '#8b7048', 2); },
  tigertooth(k) { k.l('M12 8 Q32 26 52 8', '#7a3324', 2.6); k.f('M25 18 L39 18 L41 26 L23 26Z', '#c79b46'); k.f('M24 26 L40 26 C41 40 38 52 27 60 C30 48 24 38 24 26Z', '#efe4c8'); k.l('M29 30 C30 40 31 46 30 52', '#c2ad82', 1.4); },
  prayer_beads(k) { beads(k, '#7a4a2c', '#b3322c'); }, monk_beads(k) { beads(k, '#a9c4d2', '#5a4a86'); },
  ox_charm(k) { k.l('M32 4 L32 18', '#7a3324', 2.6); k.f('M20 18 C12 14 8 22 15 26 C8 30 14 38 21 33 L43 44 C42 52 52 54 52 46 C60 44 56 34 49 38 L26 26 C28 20 24 16 20 18Z', '#e9dcbc'); k.l('M24 30 L42 39', '#bda878', 1.4); k.l('M30 26 l4 10 M36 29 l4 10', '#a8322c', 2); },
  fang_charm(k) { k.l('M8 14 Q32 30 56 14', '#5a3a26', 3); for (const [x, y, s, r] of [[18, 20, .8, .12], [32, 24, 1.05, 0], [46, 20, .8, -.12]]) k.T(x, y, r, () => { k.f('M-5 0 L5 0 C6 12 3 22 -2 30 C-1 20 -5 12 -5 0Z', '#efe4c8'); k.f('M-6 -3 h12 v5 h-12z', '#8a2f28', { lw: 1.2 }); }, s); },
  kota_charm(k) { k.l('M32 14 C22 2 42 2 32 14', '#b3322c', 2.6); k.f('M32 13 C46 13 50 24 50 36 C50 48 42 54 32 54 C22 54 14 48 14 36 C14 24 18 13 32 13Z', '#d3a03c'); k.l('M15 36 Q32 42 49 36', '#7a5216', 2); k.l('M32 40 L32 54', '#3a2408', 3.2); k.d(32, 41, 3, '#3a2408'); },
  hairpin(k) { k.T(0, 0, 0, () => { k.l('M12 58 L38 24 M18 60 L42 28', '#2c1c16', 3.4); k.l('M12 58 L38 24', '#7a5a3a', 1.2); }); camellia(k, 42, 20, .72, '#a92e30'); k.l('M46 34 L48 46 M40 36 L39 44', '#c9a24a', 1.4); k.d(48, 47, 2, '#b3322c'); k.d(39, 45, 2, '#b3322c'); },
  letter(k) { paperRoll(k, '#e9dcbc'); }, orders(k) { paperRoll(k, '#d8cdb8', 1); },
  war_fan(k) { k.f('M32 56 L6 24 Q32 2 58 24Z', '#3b3a42'); for (let i = 1; i < 6; i++) { const a = -2.46 + i * .312; k.l(`M32 56 L${32 + Math.cos(a) * 42} ${56 + Math.sin(a) * 42}`, '#17121a', 1.2); } k.f(k.el(32, 25, 9), '#b3322c', { lw: 0 }); k.f('M29.5 50 h5 v10 h-5z', '#6b4a2c'); k.l('M8 24 Q32 5 56 24', '#c9a24a', 1.8); },
  permit(k) { k.f('M32 6 L50 16 L50 58 L14 58 L14 16Z', '#b68a56'); k.d(32, 15, 2.6, '#33241a'); k.l('M32 13 C28 4 38 4 40 1', '#a8322c', 2.2); k.l('M26 24 L26 48 M23 30 L29 30 M23 38 L29 38 M36 24 L36 40 M33 28 L39 28 M33 34 L39 34', '#241812', 2); k.f('M33 43 h9 v9 h-9z', '#b3322c', { lw: 0 }); },
  box(k) { k.f('M7 26 L46 18 L58 27 L58 47 L20 57 L7 46Z', '#a87442'); k.f('M7 26 L46 18 L58 27 L20 35Z', '#c89458', { lw: 1.4 }); k.l('M20 35 L20 56', '#4a2a14', 1.6); k.l('M9 32 L18 40 M9 40 L18 49 M24 40 L55 32 M24 48 L55 40', '#6e4222', 1.1, .7); for (const [x, y, c] of [[17.5, 27.6, '#5a331a'], [27, 25.6, '#6b3e20'], [36.5, 23.6, '#5a331a'], [46, 21.8, '#6b3e20']]) k.f(`M${x - 5} ${y + .4} L${x + 1.6} ${y - 1} L${x + 5.6} ${y + 2.2} L${x - 1} ${y + 3.8}Z`, c, { lw: .9, sh: 0, hi: 0 }); k.l('M38 45 C36 41 40 38 42 41 C44 37 48 39 46 43 C44 46 41 47 38 45', '#3a1c0c', 1.3); },
  crow_sandals(k) { for (const [x, y, r, s] of [[23, 34, -.16, 1], [43, 36, .14, 1]]) k.T(x, y, r, () => { k.f(k.el(0, 0, 9.4, 21), '#d0b272'); for (let i = -5; i < 6; i++) k.l(`M${-8.4 + Math.abs(i) * .5} ${i * 3.4} Q0 ${i * 3.4 + 2} ${8.4 - Math.abs(i) * .5} ${i * 3.4}`, '#8e6e38', 1, .75); k.l('M0 -13 C-2 -6 -8 -4 -8.6 4 M0 -13 C2 -6 8 -4 8.6 4 M-8.6 4 L-7 9 M8.6 4 L7 9', '#17121a', 3); k.l('M-8 6 Q0 2 8 6', '#17121a', 2.4); k.d(0, -13, 2.2, '#17121a'); }, s); },
  alphabet(k) { k.T(32, 32, -.05, () => { k.f('M-23 -25 L23 -25 L24 25 L-24 25Z', '#e9dcbc'); const C = ['#cdbd98', '#2f5d8c', '#c79422', '#a92e24', '#f7f3ea', '#1c181b', '#6a3f7c']; for (let i = 0; i < 7; i++) { k.d(-18.6, -15.4 + i * 5.7, 1.9, C[i]); for (let j = 0; j < 6; j++) { k.g.strokeStyle = 'rgba(58,40,26,.65)'; k.g.lineWidth = .8; k.g.strokeRect(-14.6 + j * 5.7, -18.2 + i * 5.7, 5.7, 5.7); if ((i * 5 + j * 3) % 4) k.l(`M${-13 + j * 5.7} ${-15.6 + i * 5.7} l2.6 .4 M${-11.8 + j * 5.7} ${-17 + i * 5.7} l.2 3.2`, '#2a1c1c', .9, .85); } } k.l('M-23.4 0 L23.6 0', '#b8a582', 1, .8); }); },
  papers(k) { k.T(30, 34, -.18, () => k.f('M-18 -23 L18 -23 L18 23 L-18 23Z', '#d8c8a2')); k.T(33, 32, .07, () => { k.f('M-18 -24 L18 -24 L18 24 L-18 24Z', '#efe5cb'); for (const [x, y, n, r] of [[-8, -11, 7, 6], [8, -11, 7, 6], [0, 8, 9, 8.6]]) for (let i = 0; i < n; i++) { const a = i / n * 6.283; k.T(x + Math.cos(a) * r, y + Math.sin(a) * r, a + 1.57, () => k.f('M-3.4 .6 Q-.6 -2.6 1.8 -1.8 L4 -1.4 L2 0 Q.6 1.8 -2 1.6 L-4 2.2Z', '#17121a', { lw: 0, sh: 0, hi: 0 })); } k.f(k.el(0, 8, 3.2, 3.8), '#8a1e18', { lw: 0 }); }); },
  camellia(k) { k.f('M14 46 C4 40 4 28 10 24 C18 28 20 38 14 46Z', '#3f6238'); k.f('M50 46 C60 42 61 30 55 25 C46 29 45 38 50 46Z', '#4b7242'); camellia(k, 32, 32, 1.12, '#b8302f'); },
  iron_sand(k) { k.f('M10 34 Q32 20 54 34 L50 56 Q32 61 14 56Z', '#e4d5b0'); k.f('M14 35 Q32 14 50 35 Q32 43 14 35Z', '#26252b'); for (let i = 0; i < 16; i++) k.d(20 + (i * 11) % 25, 27 + (i * 7) % 9, .8, i % 3 ? '#6b6a78' : '#a9a8b8'); k.l('M30 44 v9 M34 44 v9 M27 48 h10', '#a8322c', 1.8); },
  girl_blade(k) { k.T(31, 33, -.78, () => { k.f('M-9 -3.4 L24 -3 Q27.5 0 24 3.2 L-9 3.4Z', '#efe8d8'); k.l('M-8 1.6 L23 1.5', '#b9ab92', 1.1, .7); k.f('M20.5 -3.2 L24 -3 Q27.5 0 24 3.2 L20.5 3.2Z', '#8d7b5c'); k.f(k.el(-10.4, 0, 2.2, 5.6), '#5c5348'); k.f('M-12 -2.7 L-25 -2.4 Q-27 0 -25 2.8 L-12 2.8Z', '#a8443c'); for (let i = 0; i < 3; i++) k.l(`M${-14 - i * 4} -2.3 l-3 4.7 M${-17 - i * 4} -2.3 l3 4.7`, '#f0dcc0', .9, .8); }); k.l('M27 38 C24 44 25 47 22 50', '#a03a30', 1.4); k.f('M14 48 h15 v9 h-15z', '#e8d6ac'); k.l('M18 51 h7 M18 54 h5', '#3a2a20', 1.2); },
  lost_charm(k) { k.l('M32 12 C24 2 40 2 32 12', '#5a7a94', 2.2); k.f('M22 12 L42 12 L45 20 L43 56 L21 56 L19 20Z', '#c49a62'); k.l('M27 26 h10 M32 26 L28 38 M31 32 L37 38 M27 43 h10 v7 h-10z', '#2c1c12', 1.8); },
};
function kimono(k, c, dark, obi, m) {
  k.f('M22 9 L5 18 L3 40 L14 42 L17 31 L17 57 L47 57 L47 31 L50 42 L61 40 L59 18 L42 9Z', c); k.f('M24 9 L40 9 L34 26 L32 28Z', m === 2 ? '#3a3638' : '#e8dcc0', { lw: 1 }); k.l('M22 9 L36 34 L36 57 M42 9 L31 27', dark, 3); k.f('M17 34 L47 34 L47 41 L17 41Z', obi, { lw: 1.2 }); k.l('M17 31 L18 24 M47 31 L46 24', '#17121a', 1.2, .7);
  if (m === 1) { k.l('M9 22 q3 4 7 2 M50 24 q3 3 6 0 M22 50 q5 -5 9 0 q4 4 9 -1', '#c9a24a', 1.3); } if (m === 2) for (let y = 14; y < 56; y += 4) for (let x = 8 + (y % 8 ? 2 : 0); x < 58; x += 4) if (!(y > 32 && y < 43) && (x > 18 && x < 46 && !(x > 24 && x < 40 && y < 26) || y < 38 && y > 18)) k.l(`M${x} ${y} a1.5 1.5 0 1 0 .1 0`, '#4a4e56', .8);
}
function beads(k, c, t) { for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283 + 1.57, b = i === 0; k.f(k.el(32 + Math.cos(a) * 20, 27 + Math.sin(a) * 19, b ? 5.4 : 3.9), b ? t : c, { lw: 1.1 }); } k.l('M32 51 L28 61 M32 51 L32 62 M32 51 L36 61', t, 2); }
function camellia(k, x, y, s, c) { k.T(x, y, 0, () => { for (let i = 0; i < 6; i++) k.T(0, 0, i * 1.047 + .3, () => k.f('M0 2 C-13 -3 -13 -20 0 -22 C13 -20 13 -3 0 2Z', c, { lw: 1.3 })); k.f(k.el(0, 0, 6.2), '#e2b13c', { lw: 1 }); for (let i = 0; i < 7; i++) k.d(Math.cos(i * .9) * 3.4, Math.sin(i * .9) * 3.4, 1, '#fff0c0'); }, s); }
function paperRoll(k, c, crow) { k.T(32, 32, -.32, () => { k.f('M-25 -13 L25 -13 L25 13 L-25 13Z', c); for (let i = 0; i < 6; i++) k.l(`M${-17 + i * 5.2} -8 v${10 + (i * 5) % 7}`, '#3a3230', 1.3, .75); k.f(k.el(-25, 0, 4, 14), '#8a5c36'); k.f(k.el(25, 0, 4, 14), '#8a5c36'); if (crow) { k.f(k.el(14, 5, 7), '#8e2620', { lw: 1 }); k.l('M10 5 q4 -5 8 0 M14 3 v6', '#f0d8c0', 1.4); } }); if (!crow) k.l('M20 52 Q32 44 44 20', '#a8322c', 2.2); }
function blade(k, id, it) {
  const kat = it.wt === 'kat', L = 10 + (it.len || 11) * 1.75, bl = it.bl, bd = it.bd, worn = id === 'worn_blade';
  if (id === 'moon_blade') { k.g.save(); k.g.globalAlpha = .9; k.f('M40 6 A22 22 0 1 0 58 38 A17 17 0 1 1 40 6Z', '#d9d2ee', { lw: 0, sh: .6 }); k.g.restore(); } if (id === 'karasu_giri') { k.g.save(); k.g.globalAlpha = .8; k.f('M12 8 C28 10 34 22 34 38 C26 32 14 26 12 8Z', '#1b1620', { lw: 0, sh: 0 }); k.l('M12 8 C22 18 28 26 34 38', '#5a4a5a', 1.2); k.g.restore(); }
  k.T(30.5, 33.5, -.80, () => {
    const c = kat ? 5 : 1.2; k.f(`M-12 -3 Q${L * .4} ${-3.2 - c * .5} ${L} ${-3.4 - c} L${L + 5} ${-c + 1.2} Q${L * .4} ${3.2 - c * .4} -12 3.2Z`, bl); k.l(`M-10 -1 Q${L * .4} ${-1.4 - c * .5} ${L} ${-1.6 - c}`, bd, 2.2, .85); if (it.hamon) { let s = 'M-9 2'; for (let i = 0; i < 9; i++) s += ` q${(L + 8) / 18} ${i % 2 ? -1.8 : 1.2 - 1.4} ${(L + 8) / 9} ${-c / 11}`; k.l(s, '#ffffff', 1.1, .8); } if (worn) { k.l('M2 2.6 l1.6 -2 l1.6 2.2 M13 1.6 l1.4 -1.8 l1.4 1.8', '#4a4640', 1.2); k.l('M-6 0 l5 1 M8 -1 l4 1', '#8a5a3a', 1.4, .7); }
    k.f(k.el(-13.4, 0, 2.6, kat ? 7.4 : 6), it.tsuba); const w = { isshin_blade: '#2b3f66', masterwork: '#22303a', kiyomitsu: '#6d1f1c', moon_blade: '#4a3f78', karasu_giri: '#1c1418', worn_blade: '#5a5048' }[id] || '#33303a'; k.f('M-15 -3 L-33 -2.6 Q-35 0 -33 3.2 L-15 3.2Z', w); for (let i = 0; i < 4; i++) k.l(`M${-18 - i * 4} -2.6 l-3.2 5.4 M${-21.2 - i * 4} -2.6 l3.2 5.4`, '#e2d3ac', .9, .75); if (kat) k.l('M-33 0 q-6 5 -4 11', '#c9a24a', 2);
  }, 1.14);
}
/* transparent painting of an item (square canvas) */
function itemArt(id) {
  if (ARTC[id]) return ARTC[id]; const S = 160, c = mkCanvas(S, S), g = c.getContext('2d'), it = ITEMS[id] || {}; g.scale(S / 64, S / 64); const k = brushKit(g);
  if (id === 'kusarigama') { k.l('M20 54 C4 50 6 34 18 34 C30 34 30 50 44 50 C56 50 58 40 52 34', '#77766e', 3); k.l('M20 54 C4 50 6 34 18 34 C30 34 30 50 44 50 C56 50 58 40 52 34', '#d8d4c4', 1, .8); k.f(k.el(52, 32, 5), '#5c5b58'); k.T(27, 33, -.75, () => { k.f('M-24 -2.6 h38 v5.4 h-38z', '#7c5232'); k.l('M-20 -2 l2 5 M-15 -2 l2 5 M-10 -2 l2 5', '#d9c79c', 1.3); k.f('M13 -4 C26 -6 34 6 31 24 C28 12 22 5 13 4Z', it.bl); }); }
  else if (it.type === 'weapon') blade(k, id, it); else if (ITEM_ART[id]) ITEM_ART[id](k); else k.f(k.el(32, 32, 16), '#8b806c');
  // pigment settles unevenly in the paper
  if (Skin.im.wash) { g.globalCompositeOperation = 'source-atop'; g.globalAlpha = .16; g.drawImage(Skin.tint('wash', '#1c1420'), 6, 10, 76, 76); g.globalAlpha = .10; g.drawImage(Skin.tint('wash', '#fff6e0'), -22, -24, 64, 64); }
  return (ARTC[id] = c);
}
/* painting on its own piece of paper, for dark grounds */
function itemIcon(id) { if (ICONC[id]) return ICONC[id]; const c = mkCanvas(160, 160), g = c.getContext('2d'); if (Skin.im.tile) g.drawImage(Skin.im.tile, 0, 0, 160, 160); g.drawImage(itemArt(id), 16, 15, 128, 128); return (Skin.im.tile ? (ICONC[id] = c) : c); }
/* a technique: its character brushed on paper in the colour of its element */
function techSeal(id, x, y, s, on, glyph) {
  inkImg('tile', x - s / 2, y - s / 2, s, s, null, on ? 1 : .22); const hue = SKILL_HUE[id] || '#2a2630';
  if (id === 'shuriken') { ctx.save(); ctx.translate(x, y); ctx.rotate(.3); ctx.globalAlpha *= on ? 1 : .3; const r = s * .34; ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, q = i % 2 ? r * .26 : r; ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q); } ctx.closePath(); ctx.fillStyle = '#4a4c56'; ctx.fill(); ctx.strokeStyle = '#15121a'; ctx.lineWidth = s * .03; ctx.lineJoin = 'round'; ctx.stroke(); ctx.fillStyle = PAPER; ctx.beginPath(); ctx.arc(0, 0, r * .13, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); return; }
  if (on) inkImg('wash', x - s * .42, y - s * .40, s * .84, s * .84, shade(hue, .12), .55);
  const g = glyph || (on || id !== 'camellia' ? GLYPH[id] || '?' : '?'); text(g, x, y - s * .335, { size: s * .58, fam: 'b', align: 'center', color: on ? shade(hue, -.55) : ONPAPER ? '#8d8068' : '#5a5346', raw: 1, shadow: false });
}

'use strict';
/* ===== Core: canvas, utilities, input, audio, music ===== */
let VW = 480; const VH = 270, TS = 16;
const cv = document.getElementById('game');
const ctx = cv.getContext('2d');
let SCALE = 1, OX = 0, OY = 0, UIR = 1;

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  const d = UIR = Math.min(window.devicePixelRatio || 1, Math.max(1, 1260 / h)); // the interface needs no more than 1260 lines
  cv.width = Math.round(w * d); cv.height = Math.round(h * d);
  cv.style.width = w + 'px'; cv.style.height = h + 'px';
  VW = clamp(Math.round(VH * w / h), 400, 640);
  SCALE = Math.min(cv.width / VW, cv.height / VH);
  OX = Math.round((cv.width - VW * SCALE) / 2);
  OY = Math.round((cv.height - VH * SCALE) / 2);
  if (typeof R3 !== 'undefined' && R3.ok) R3.resize();
}
window.addEventListener('resize', resize);

const FONTS = { t: "KText,KMincho,'Noto Serif','Noto Serif JP',Georgia,serif", m: "KMincho,'Noto Serif JP',Georgia,serif", b: "KBrush,KMincho,'Noto Serif JP',serif" };
const font = (sz, b, it, fam) => (it ? 'italic ' : '') + (b ? 'bold ' : '') + sz + 'px ' + FONTS[fam || 't'];

const R = {
  i: (a, b) => a + Math.floor(Math.random() * (b - a + 1)),
  f: (a, b) => a + Math.random() * (b - a),
  pick: a => a[Math.floor(Math.random() * a.length)],
  chance: p => Math.random() < p,
};
/* ----- player options (accessibility, touch) ----- */
const OPT = Object.assign({ text: 0, flash: 0, tsize: 1, topac: 1, fps: 0 }, (() => { try { return JSON.parse(localStorage.getItem('kagenuma_opt') || '{}') || {}; } catch (e) { return {}; } })());
const saveOpt = () => { try { localStorage.setItem('kagenuma_opt', JSON.stringify(OPT)); } catch (e) {} if (typeof applyTouchOpt === 'function') applyTouchOpt(); };
// difficulty: 0 Story, 1 Easy, 2 Normal, 3 Hard (older saves only knew "easy")
const DIFF_NAMES = ['Story', 'Easy', 'Normal', 'Hard'];
const diffLv = () => (G.flags.diff != null ? G.flags.diff : (G.flags.easy ? 1 : 2));
const diffK = k => ({ ehp: [0.5, 0.75, 1, 1.25], aware: [0.5, 0.7, 1, 1.25], dmg: [0.35, 0.6, 1, 1.35] })[k][diffLv()];
const setDiff = d => { G.flags.diff = (d + 4) % 4; G.flags.easy = G.flags.diff <= 1; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
resize();
const lerp = (a, b, t) => a + (b - a) * t;
function mkCanvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function hexRGB(h) { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); const n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function shade(h, amt) { const [r, g, b] = hexRGB(h); const f = v => clamp(Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt), 0, 255); return '#' + [f(r), f(g), f(b)].map(v => v.toString(16).padStart(2, '0')).join(''); }

/* ----- Input: keyboard, touch (analog stick), gamepad ----- */
const Input = {
  held: {}, pr: {}, hold: {}, ax: 0, ay: 0, analog: false, pad: {},
  press(a) { if (!this.held[a]) { this.pr[a] = true; this.hold[a] = 0; } this.held[a] = true; Snd.unlock(); },
  release(a) { this.held[a] = false; },
  take(a) { if (this.pr[a]) { this.pr[a] = false; return true; } return false; },
  update(dt) {
    pollGamepad();
    for (const a of ['up', 'down', 'left', 'right']) {
      if (this.held[a]) { this.hold[a] += dt; if (this.hold[a] > 0.38) { this.hold[a] -= 0.085; this.pr[a] = true; } }
    }
  },
  clear() { this.pr = {}; },
  dir() { for (const d of ['up', 'down', 'left', 'right']) if (this.held[d]) return d; return null; },
  axis() {
    if (this.analog) return [this.ax, this.ay];
    let x = (this.held.right ? 1 : 0) - (this.held.left ? 1 : 0), y = (this.held.down ? 1 : 0) - (this.held.up ? 1 : 0);
    if (x && y) { x *= Math.SQRT1_2; y *= Math.SQRT1_2; }
    return [x, y];
  },
};
const KEYS = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
  KeyZ: 'ok', Enter: 'ok', Space: 'ok', KeyJ: 'ok', KeyX: 'cancel', Backspace: 'cancel', KeyK: 'cancel', ShiftLeft: 'sprint', ShiftRight: 'sprint',
  KeyC: 'shuriken', KeyL: 'shuriken', KeyV: 'tech', KeyI: 'tech', KeyQ: 'tabL', KeyE: 'tabR', KeyR: 'wheel', KeyF: 'sneak', ControlLeft: 'sneak', KeyM: 'menu', Tab: 'menu', KeyP: 'menu' };
window.addEventListener('keydown', e => {
  if (e.code === 'Escape') { e.preventDefault(); if (!e.repeat) { const w = typeof UI !== 'undefined' && UI.top(); Input.press(w && !(w.canSkip && w.canSkip()) ? 'cancel' : 'menu'); } return; }
  const a = KEYS[e.code]; if (a) { e.preventDefault(); Input.padOn = false; if (!e.repeat) Input.press(a); }
});
window.addEventListener('keyup', e => {
  if (e.code === 'Escape') { Input.release('cancel'); Input.release('menu'); return; }
  const a = KEYS[e.code]; if (a) { e.preventDefault(); Input.release(a); }
});
window.addEventListener('blur', () => { Input.held = {}; Input.analog = false; Input.ax = Input.ay = 0; });

function pollGamepad() {
  const gps = navigator.getGamepads ? navigator.getGamepads() : [];
  let gp = null; for (const g of gps) if (g && g.connected) { gp = g; break; }
  if (!gp) return;
  const map = { 0: 'ok', 1: 'cancel', 2: 'shuriken', 3: 'tech', 4: 'tabL', 5: 'tabR', 6: 'sneak', 7: 'sprint', 10: 'sneak', 9: 'menu', 8: 'menu', 12: 'up', 13: 'down', 14: 'left', 15: 'right' };
  for (const k in map) {
    const b = gp.buttons[k]; const on = !!(b && b.pressed);
    const key = 'gp' + k;
    if (on && !Input.pad[key]) { Input.press(map[k]); Input.padOn = true; }
    if (!on && Input.pad[key]) Input.release(map[k]);
    Input.pad[key] = on;
  }
  const x = gp.axes[0] || 0, y = gp.axes[1] || 0, m = Math.hypot(x, y);
  if (m > 0.22) {
    Input.analog = true; const s = Math.min(1, m) / m; Input.ax = x * s; Input.ay = y * s; Input.padStick = true;
    const d = Math.abs(x) > Math.abs(y) ? (x > 0 ? 'right' : 'left') : (y > 0 ? 'down' : 'up');
    for (const k of ['up', 'down', 'left', 'right']) { if (k === d && m > 0.5) { if (!Input.pad['s' + k]) Input.press(k); Input.pad['s' + k] = true; } else if (Input.pad['s' + k]) { Input.release(k); Input.pad['s' + k] = false; } }
  } else if (Input.padStick) {
    Input.padStick = false; Input.analog = false; Input.ax = Input.ay = 0;
    for (const k of ['up', 'down', 'left', 'right']) if (Input.pad['s' + k]) { Input.release(k); Input.pad['s' + k] = false; }
  }
}

// what the button for an action is called on the device in hand
const KEYN = { ok: 'Z', cancel: 'X', shuriken: 'C', tech: 'V', wheel: 'R', menu: 'Esc' }, PADN = { ok: 'A', cancel: 'B', shuriken: 'X', tech: 'Y', wheel: 'LB', menu: 'Start' };
const TOUCHN = { ok: 'Strike', cancel: 'Dodge', shuriken: 'Throw', tech: 'Art', wheel: 'Wheel', menu: 'Menu' }, TOUCHK = { ok: '斬', cancel: '避', shuriken: '投', tech: '術', wheel: '輪', menu: '袋' };
const onTouch = () => Input.touch && !Input.padOn, kn = a => Input.padOn ? PADN[a] : Input.touch ? TOUCHN[a] : KEYN[a], kb = a => onTouch() ? TOUCHK[a] : kn(a);

function applyTouchOpt() {
  const t = document.getElementById('touch'); if (!t) return;
  t.style.setProperty('--ts', [0.82, 1, 1.2][OPT.tsize] || 1); t.style.opacity = [0.45, 0.75, 1][OPT.topac] || 0.75;
}
(function setupTouch() {
  const t = document.getElementById('touch');
  const coarse = (window.matchMedia && matchMedia('(pointer:coarse)').matches) || ('ontouchstart' in window);
  Input.touch = coarse;
  if (!coarse) { t.style.display = 'none'; return; }
  const dpad = document.getElementById('dpad'), knob = dpad.querySelector('.knob'), zone = document.getElementById('stickzone');
  let pid = null, home = true;
  // floating stick: it appears where the thumb lands and follows the thumb if it drifts past the rim
  const place = (cx, cy) => { const w = dpad.offsetWidth; dpad.style.left = (cx - w / 2) + 'px'; dpad.style.top = (cy - w / 2) + 'px'; dpad.style.bottom = 'auto'; home = false; };
  const goHome = () => { dpad.style.left = ''; dpad.style.top = ''; dpad.style.bottom = ''; home = true; };
  const setDir = d => { for (const k of ['up', 'down', 'left', 'right']) { if (k === d) Input.press(k); else Input.release(k); } };
  const move = e => {
    const r = dpad.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    let rad = r.width * 0.36, dist = Math.hypot(dx, dy);
    if (!home && dist > rad * 1.25) { const k = (dist - rad * 1.25) / dist; place(r.left + r.width / 2 + dx * k, r.top + r.height / 2 + dy * k); return move(e); }
    const m = Math.min(1, dist / rad);
    if (m > 0.18) { Input.analog = true; Input.ax = dx / dist * m; Input.ay = dy / dist * m; } else { Input.ax = Input.ay = 0; Input.analog = true; }
    setDir(m > 0.45 ? (Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up')) : null);
    const s = Math.min(dist, rad) / (dist || 1);
    knob.style.transform = 'translate(' + dx * s + 'px,' + dy * s + 'px)';
  };
  dpad.addEventListener('pointerdown', e => { pid = e.pointerId; try { dpad.setPointerCapture(pid); } catch (_) {} move(e); e.preventDefault(); });
  if (zone) zone.addEventListener('pointerdown', e => { if (pid != null || typeof hudTap !== 'undefined' && hudTap(e)) return; pid = e.pointerId; place(e.clientX, e.clientY); try { dpad.setPointerCapture(pid); } catch (_) {} dpad.classList.add('live'); move(e); e.preventDefault(); });
  dpad.addEventListener('pointermove', e => { if (e.pointerId === pid) move(e); });
  const up = e => { if (e.pointerId === pid) { pid = null; setDir(null); Input.analog = false; Input.ax = Input.ay = 0; knob.style.transform = ''; dpad.classList.remove('live'); goHome(); } };
  dpad.addEventListener('pointerup', up); dpad.addEventListener('pointercancel', up);
  // menus and dialogs get their taps back while open
  setInterval(() => { const top = typeof UI !== 'undefined' && UI.stack.length ? UI.stack[UI.stack.length - 1] : null; t.classList.toggle('menu', !!top || G.mode !== 'map'); if (zone) zone.style.pointerEvents = (typeof UI !== 'undefined' && UI.stack.length) || G.mode !== 'map' ? 'none' : 'auto'; }, 120);
  applyTouchOpt();
  for (const [id, a] of [['btnA', 'ok'], ['btnB', 'cancel'], ['btnS', 'shuriken'], ['btnT', 'tech'], ['btnW', 'wheel'], ['btnN', 'sneak'], ['btnM', 'menu']]) {
    const b = document.getElementById(id); if (!b) continue;
    b.addEventListener('pointerdown', e => { e.preventDefault(); Input.press(a); b.classList.add('on'); });
    const r = () => { Input.release(a); b.classList.remove('on'); };
    b.addEventListener('pointerup', r); b.addEventListener('pointercancel', r); b.addEventListener('pointerleave', r);
  }
  document.addEventListener('contextmenu', e => e.preventDefault());
})();
cv.addEventListener('pointerdown', () => Snd.unlock());


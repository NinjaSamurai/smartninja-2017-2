// Steady frames before pretty frames: watches the display clock and trims the picture size, or settles on every second refresh, until nothing stutters.
const RATES = [1000 / 165, 1000 / 144, 1000 / 120, 1000 / 90, 1000 / 60];
export class Pace {
  constructor(o) { this.o = o; this.mode = 0; this.floor = .7; this.reset(); } // o: { scale(v), slower() }; mode 0 auto, 1 sixty, 2 as fast as the screen
  reset(keep) { this.b = []; this.last = null; this.disp = keep ? this.disp : 0; this.div = keep ? this.div : 1; this.k = keep ? this.k : 1; this.bad = this.good = 0; this.wait = 40; this.ceil = keep ? this.ceil : 1; this.upAt = -1; this.n = 0; }
  // called on every display refresh; true = leave this one out
  tick(now, live) {
    const d = this.last == null ? 0 : now - this.last; this.last = now; this.n++;
    if (d > 0 && d < 120 && live) { if (this.wait > 0) this.wait--; else { this.b.push(d); if (this.b.length >= 90) { this.judge(this.b.sort((a, b) => a - b)); this.b = []; } } } else if (!live) { this.b.length = 0; if (d > 5 && d < 40) { this.idle = this.idle || []; this.idle.push(d); if (this.idle.length >= 60) { const q = this.idle.sort((a, b) => a - b)[12]; if (!this.hint || q < this.hint) this.hint = Math.max(1000 / 170, q); this.idle = []; } } } // menus cost little: there the true rate of the screen shows
    return this.div > 1 && this.n % this.div !== 0;
  }
  judge(s) {
    let q = s[Math.floor(s.length * .08)]; for (const r of RATES) if (Math.abs(q - r) < r * .13) { q = r; break; } q = Math.min(q, 1000 / 60, this.hint || 99); if (!this.disp || q < this.disp * .87) this.disp = q; else if (q > this.disp * 1.2) { this.slowN = (this.slowN || 0) + 1; if (this.slowN > 4) { this.disp = q; this.slowN = 0; } } else this.slowN = 0;
    const D = this.disp, late = s.filter(v => v > D * 1.45).length / s.length; if (this.mode === 1 && D < 12.5) this.div = Math.max(1, Math.round(16.6 / D)); else if (this.mode === 2) this.div = 1;
    if (late > .09) { this.good = 0; if (++this.bad >= 2 || late > .5) { this.bad = 0; this.down(D); } } else { this.bad = 0; if (late < .025 && ++this.good >= 9) { this.good = 0; this.up(); } }
  }
  set(k) { this.k = k; this.wait = 24; this.o.scale(k); }
  down(D) {
    if (this.upAt >= 0 && this.n - this.upAt < 700) { this.ceil = this.k * .93; this.upAt = -1; }
    const fast = this.div === 1 && D < 12.5 && this.mode === 0; if (fast && this.k <= .87) { this.div = Math.max(2, Math.round(16.6 / D)); this.ceil = 1; this.set(1); return; } // the screen is quicker than the phone can draw well: a steady sixty at full sharpness
    if (this.k > this.floor + .01) this.set(Math.max(this.floor, this.k * (fast ? .93 : .89))); else this.o.slower();
  }
  up() { if (this.k >= this.ceil - .01) return; this.upAt = this.n; this.set(Math.min(this.ceil, this.k * 1.08)); }
}

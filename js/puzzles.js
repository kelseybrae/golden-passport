// Puzzle generators and boards. Every puzzle is generated from a seed, so a level is always the same puzzle.

const PZ = (() => {
  // ---------- helpers ----------
  function rngFrom(seed) {
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function hash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619); return h >>> 0; }
  const ri = (rng, n) => Math.floor(rng() * n);
  function shuffle(a, rng) { for (let i = a.length - 1; i > 0; i--) { const j = ri(rng, i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  // OKLab <-> sRGB for smooth gradients
  const lin = c => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  const unlin = c => (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055);
  function oklabToRgb([L, a, b]) {
    const l_ = L + 0.3963377774 * a + 0.2158037573 * b, m_ = L - 0.1055613458 * a - 0.0638541728 * b, s_ = L - 0.0894841775 * a - 1.2914855480 * b;
    const l = l_ ** 3, m = m_ ** 3, s = s_ ** 3;
    const r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
    const g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
    const bb = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s;
    return [r, g, bb].map(v => Math.round(Math.min(1, Math.max(0, unlin(v))) * 255));
  }
  const lch = (L, C, h) => [L, C * Math.cos(h * Math.PI / 180), C * Math.sin(h * Math.PI / 180)];
  const css = ([r, g, b]) => `rgb(${r},${g},${b})`;
  function rgbToOklab([r, g, b]) {
    const R = lin(r / 255), G = lin(g / 255), B = lin(b / 255);
    const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
    const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
    const q = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
    return [0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * q, 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * q, 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * q];
  }
  function hexToRgb(h) { const v = parseInt(h.slice(1), 16); return [(v >> 16) & 255, (v >> 8) & 255, v & 255]; }

  function setupCanvas(cv, w, h) {
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    cv.style.width = w + 'px'; cv.style.height = h + 'px';
    const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    return g;
  }
  function rr(g, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

  const FLOW_COLORS = ['#e63946', '#2f7fff', '#2ec25a', '#ffd23f', '#ff8c1a', '#25d0e0', '#e040fb', '#a0522d', '#8e5cff', '#f4f4f4', '#ff7eb6', '#9be34a', '#1a5fb4', '#00a88f', '#c9b28a', '#8f8f99'];

  // ---------- spec: what puzzle sits at (country, index) ----------
  const ORDER = ['flow', 'hue', 'lights', 'flow', 'pipes', 'hue', 'lights', 'flow', 'pipes'];
  function specFor(ci, p) {
    const d = Math.min(1, (ci * 10 + p) / 139);
    let type;
    if (p === 9) type = ci % 2 === 0 ? 'flow' : 'hue';
    else type = ORDER[(p + ci) % ORDER.length];
    return { type, d, seed: hash(`gp-${ci}-${p}-${type}`), boss: p === 9 };
  }
  function dailySpec(dateStr) {
    const types = ['flow', 'hue', 'lights', 'pipes'];
    const h = hash('daily-' + dateStr);
    return { type: types[h % 4], d: 0.55 + ((h >> 4) % 40) / 100, seed: h, boss: false, daily: true };
  }

  // ---------- generators ----------
  function genFlow(spec) {
    const rng = rngFrom(spec.seed);
    let n = 5 + Math.round(spec.d * 4) + (spec.boss ? 1 : 0);
    n = Math.min(n, 10);
    const N = n * n;
    const nb = i => { const r = (i / n) | 0, c = i % n, o = []; if (r > 0) o.push(i - n); if (r < n - 1) o.push(i + n); if (c > 0) o.push(i - 1); if (c < n - 1) o.push(i + 1); return o; };
    for (let attempt = 0; attempt < 50; attempt++) {
      const path = [];
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) path.push(r * n + (r % 2 ? n - 1 - c : c));
      for (let k = 0; k < N * 40; k++) {
        if (rng() < 0.5) path.reverse();
        const end = path[N - 1], prev = path[N - 2];
        const cands = nb(end).filter(x => x !== prev);
        const x = cands[ri(rng, cands.length)];
        const j = path.indexOf(x);
        let lo = j + 1, hi = N - 1;
        while (lo < hi) { [path[lo], path[hi]] = [path[hi], path[lo]]; lo++; hi--; }
      }
      const minL = 3 + Math.round(spec.d * 2), maxL = Math.max(minL + 2, Math.round(n * (1.0 + spec.d * 0.8)));
      const segs = []; let i = 0;
      while (i < N) {
        let L = minL + ri(rng, maxL - minL + 1);
        if (N - i - L < minL) L = N - i;
        segs.push(path.slice(i, i + L)); i += L;
      }
      if (segs.length > FLOW_COLORS.length || segs.length < Math.max(3, n - 4)) continue;
      // reject segments whose ends touch (trivial pairs)
      const trivial = segs.filter(s => nb(s[0]).includes(s[s.length - 1])).length;
      if (trivial > 1 && attempt < 40) continue;
      shuffle(segs, rng);
      return { n, sol: segs, ends: segs.map(s => [s[0], s[s.length - 1]]) };
    }
    throw new Error('flow gen failed');
  }

  function genHue(spec, palette) {
    const rng = rngFrom(spec.seed);
    const rows = 5 + Math.round(spec.d * 4) + (spec.boss ? 1 : 0);
    const cols = 4 + Math.round(spec.d * 2);
    const base = ri(rng, 360);
    const spread = 110 - spec.d * 70;          // hue distance between corners: big early, subtle later
    const Lhi = 0.86 - spec.d * 0.06, Llo = 0.52 + spec.d * 0.12;
    const C = 0.14 - spec.d * 0.02;
    let corners = [
      lch(Lhi, C, base), lch((Lhi + Llo) / 2 + 0.03, C, base + spread),
      lch((Lhi + Llo) / 2 - 0.03, C, base - spread * 0.9), lch(Llo, C, base + spread * 1.8),
    ];
    if (palette) {
      // the place's own colours, turned or mirrored per puzzle, pulled closer together as it gets harder
      const labs = palette.map(h => rgbToOklab(hexToRgb(h)));
      const turns = [[0, 1, 2, 3], [1, 3, 0, 2], [3, 2, 1, 0], [2, 0, 3, 1], [1, 0, 3, 2], [2, 3, 0, 1], [0, 2, 1, 3], [3, 1, 2, 0]];
      const t = turns[ri(rng, turns.length)];
      const mid = [0, 1, 2].map(k => labs.reduce((a, l) => a + l[k], 0) / 4);
      const pull = spec.d * 0.42;
      corners = t.map(i => labs[i].map((v, k) => v * (1 - pull) + mid[k] * pull));
    }
    const colors = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const u = c / (cols - 1), v = r / (rows - 1);
      const lab = [0, 1, 2].map(k => corners[0][k] * (1 - u) * (1 - v) + corners[1][k] * u * (1 - v) + corners[2][k] * (1 - u) * v + corners[3][k] * u * v);
      colors.push(css(oklabToRgb(lab)));
    }
    // which tiles are fixed
    const fixed = new Array(rows * cols).fill(false);
    const corner = (r, c) => (r === 0 || r === rows - 1) && (c === 0 || c === cols - 1);
    const pat = spec.d < 0.22 ? 'edges' : spec.d < 0.45 ? 'rows' : spec.d < 0.72 ? 'dots' : 'corners';
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      let f = corner(r, c);
      if (pat === 'edges') f = f || r === 0 || r === rows - 1 || c === 0 || c === cols - 1;
      if (pat === 'rows') f = f || r === 0 || r === rows - 1 || (c === 0 && r % 2 === 0) || (c === cols - 1 && r % 2 === 0);
      if (pat === 'dots') f = f || (r % 3 === 0 && c % 3 === 0) || (r === rows - 1 && c % 2 === 0);
      fixed[r * cols + c] = f;
    }
    const free = []; fixed.forEach((f, i) => { if (!f) free.push(i); });
    let perm;
    do { perm = shuffle(free.slice(), rng); } while (perm.every((v, k) => v === free[k]));
    const arr = [...Array(rows * cols).keys()];
    free.forEach((pos, k) => { arr[pos] = perm[k]; });
    return { rows, cols, colors, fixed, arr };
  }

  function genLights(spec) {
    const rng = rngFrom(spec.seed);
    const n = 4 + Math.round(spec.d * 3);
    const k = spec.d > 0.4 ? 3 : 2;
    const st = new Array(n * n).fill(0);
    const presses = Math.round(n * n * (0.28 + spec.d * 0.3));
    const press = (s, i) => { const r = (i / n) | 0, c = i % n; [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => { const rr2 = r + dr, cc = c + dc; if (rr2 >= 0 && rr2 < n && cc >= 0 && cc < n) s[rr2 * n + cc] = (s[rr2 * n + cc] + 1) % k; }); };
    const cells = shuffle([...Array(n * n).keys()], rng).slice(0, presses);
    cells.forEach(i => { const times = k === 3 ? 1 + ri(rng, 2) : 1; for (let t = 0; t < times; t++) press(st, i); });
    if (st.every(v => v === 0)) press(st, ri(rng, n * n));
    return { n, k, st };
  }

  function genPipes(spec) {
    const rng = rngFrom(spec.seed);
    const n = 4 + Math.round(spec.d * 4);
    const N = n * n, src = ((n / 2) | 0) * n + ((n / 2) | 0);
    const mask = new Array(N).fill(0), seen = new Array(N).fill(false);
    const dirs = [[-1, 0, 1, 4], [0, 1, 2, 8], [1, 0, 4, 1], [0, -1, 8, 2]];
    seen[src] = true;
    const frontier = [];
    const addF = i => { const r = (i / n) | 0, c = i % n; dirs.forEach(([dr, dc, b, ob]) => { const r2 = r + dr, c2 = c + dc; if (r2 >= 0 && r2 < n && c2 >= 0 && c2 < n) frontier.push([i, r2 * n + c2, b, ob]); }); };
    addF(src);
    while (frontier.length) {
      const k = ri(rng, frontier.length);
      const [a, b, bit, obit] = frontier.splice(k, 1)[0];
      if (seen[b]) continue;
      // avoid 4-way crosses, they make things too easy
      if ((mask[a] | bit) === 15) continue;
      seen[b] = true; mask[a] |= bit; mask[b] |= obit; addF(b);
    }
    // any cells left unseen (rare, due to cross skipping): attach them
    for (let i = 0; i < N; i++) if (!seen[i]) {
      const r = (i / n) | 0, c = i % n;
      for (const [dr, dc, b, ob] of dirs) { const r2 = r + dr, c2 = c + dc; if (r2 >= 0 && r2 < n && c2 >= 0 && c2 < n && seen[r2 * n + c2]) { mask[i] |= b; mask[r2 * n + c2] |= ob; seen[i] = true; break; } }
    }
    const rot = m => ((m << 1) & 15) | (m >> 3);
    const cur = mask.map(m => { let x = m; const t = ri(rng, 4); for (let i = 0; i < t; i++) x = rot(x); return x; });
    if (cur.every((m, i) => m === mask[i])) cur[0] = rot(cur[0]);
    return { n, src, sol: mask, cur };
  }

  // ---------- board base ----------
  class Board {
    constructor(host, spec, theme, onSolve, onMove) {
      this.host = host; this.spec = spec; this.theme = theme; this.onSolve = onSolve; this.onMove = onMove || (() => {});
      this.cv = document.createElement('canvas'); this.cv.className = 'board';
      host.innerHTML = ''; host.appendChild(this.cv);
      this.solved = false; this.moves = 0;
      this.ptr = null;
      this.cv.addEventListener('pointerdown', e => { if (this.solved) return; this.cv.setPointerCapture(e.pointerId); this.ptr = e.pointerId; this.down(this.pos(e)); e.preventDefault(); });
      this.cv.addEventListener('pointermove', e => { if (this.ptr !== e.pointerId || this.solved) return; this.move(this.pos(e)); e.preventDefault(); });
      const up = e => { if (this.ptr !== e.pointerId) return; this.ptr = null; if (!this.solved) this.up(this.pos(e)); };
      this.cv.addEventListener('pointerup', up); this.cv.addEventListener('pointercancel', up);
      this.ro = new ResizeObserver(() => this.layout()); this.ro.observe(host);
    }
    pos(e) { const r = this.cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    destroy() { this.ro.disconnect(); }
    finish() { if (this.solved) return; this.solved = true; this.draw(); setTimeout(() => this.onSolve(), 350); }
    down() {} move() {} up() {}
  }

  // ---------- FLOW: connect the dots ----------
  class Flow extends Board {
    constructor(host, spec, theme, onSolve, onMove) {
      super(host, spec, theme, onSolve, onMove);
      this.P = genFlow(spec);
      this.style = (theme.pz && theme.pz.flow && theme.pz.flow.style) || 'night';
      const swap = {
        tube: { '#f4f4f4': '#3a3a48', '#c9b28a': '#7a3fb0', '#ffd23f': '#f2b100' },
        metro: { '#f4f4f4': '#3a3a48', '#c9b28a': '#7a3fb0', '#ffd23f': '#f2b100' },
        sand: { '#c9b28a': '#2a2a40', '#ffd23f': '#ffffff', '#ff8c1a': '#c0392b', '#a0522d': '#5a2a10' },
        outback: { '#c9b28a': '#2a2a40', '#ff8c1a': '#ffffff', '#a0522d': '#3a1a08', '#e63946': '#ffd23f' },
        trail: { '#2ec25a': '#ffffff', '#9be34a': '#2a2a40', '#00a88f': '#c0392b' },
        water: { '#2f7fff': '#ffffff', '#1a5fb4': '#2a2a40', '#25d0e0': '#ffd23f' },
      }[this.style] || {};
      this.colors = FLOW_COLORS.map(c => swap[c] || c);
      this.reset();
    }
    reset() {
      const P = this.P; this.paths = P.ends.map(() => []);
      this.endAt = new Map(); P.ends.forEach(([a, b], k) => { this.endAt.set(a, k); this.endAt.set(b, k); });
      this.active = -1; this.locked = new Set(); this.layout();
    }
    layout() {
      const w = Math.min(this.host.clientWidth, 520); if (!w) return;
      this.size = w; this.cell = w / this.P.n; this.g = setupCanvas(this.cv, w, w); this.draw();
    }
    cellAt(p) { const n = this.P.n, c = Math.floor(p.x / this.cell), r = Math.floor(p.y / this.cell); if (r < 0 || c < 0 || r >= n || c >= n) return -1; return r * n + c; }
    complete(k) { const p = this.paths[k], [a, b] = this.P.ends[k]; return p.length > 1 && ((p[0] === a && p[p.length - 1] === b) || (p[0] === b && p[p.length - 1] === a)); }
    down(pt) {
      const c = this.cellAt(pt); if (c < 0) return;
      let k = this.endAt.has(c) ? this.endAt.get(c) : this.paths.findIndex(p => p.includes(c));
      if (k < 0 || this.locked.has(k)) return;
      this.base = this.paths.map(p => p.slice());
      if (this.endAt.get(c) === k) this.paths[k] = [c];
      else this.paths[k] = this.paths[k].slice(0, this.paths[k].indexOf(c) + 1);
      this.active = k; this.wasComplete = this.complete(k); this.recut(); this.draw(); SND.play('tap');
    }
    move(pt) {
      if (this.active < 0) return;
      const target = this.cellAt(pt); if (target < 0) return;
      const n = this.P.n; let guard = 0;
      while (guard++ < 40) {
        const p = this.paths[this.active], head = p[p.length - 1];
        if (head === target) break;
        const hr = (head / n) | 0, hc = head % n, tr = (target / n) | 0, tc = target % n;
        const dr = tr - hr, dc = tc - hc;
        let next;
        if (Math.abs(dr) >= Math.abs(dc)) next = head + Math.sign(dr) * n; else next = head + Math.sign(dc);
        if (!this.step(next)) break;
      }
      this.draw();
    }
    step(c) {
      const k = this.active, p = this.paths[k];
      if (p.length >= 2 && c === p[p.length - 2]) { p.pop(); this.recut(); return true; }
      const idx = p.indexOf(c);
      if (idx >= 0) { p.length = idx + 1; this.recut(); return true; }
      if (this.complete(k)) return false;
      if (this.endAt.has(c) && this.endAt.get(c) !== k) return false;
      const owner = this.base.findIndex((q, j) => j !== k && q.includes(c));
      if (owner >= 0 && this.locked.has(owner)) return false;
      p.push(c); this.recut();
      if (this.complete(k)) SND.play('link');
      return true;
    }
    recut() {
      const mine = new Set(this.paths[this.active]);
      this.paths.forEach((q, j) => {
        if (j === this.active) return;
        const b = this.base[j]; const cut = b.findIndex(x => mine.has(x));
        this.paths[j] = cut < 0 ? b.slice() : b.slice(0, cut);
      });
    }
    up() {
      if (this.active < 0) return;
      this.active = -1; this.moves++; this.onMove(this.moves);
      this.draw(); this.check();
    }
    check() {
      if (!this.paths.every((_, k) => this.complete(k))) return;
      const covered = new Set(); this.paths.forEach(p => p.forEach(c => covered.add(c)));
      if (covered.size === this.P.n * this.P.n) this.finish();
      else this.onMove(this.moves, 'Every square needs a path through it.');
    }
    hint() {
      const k = this.P.sol.findIndex((s, j) => !this.locked.has(j) && !(this.complete(j) && this.paths[j].length === s.length && this.paths[j].every(c => s.includes(c))));
      const pick = k >= 0 ? k : this.P.sol.findIndex((_, j) => !this.locked.has(j));
      if (pick < 0) return false;
      this.base = this.paths.map(p => p.slice()); this.active = pick;
      this.paths[pick] = this.P.sol[pick].slice(); this.recut(); this.active = -1;
      this.locked.add(pick); this.draw(); this.check(); return true;
    }
    draw() {
      const g = this.g, n = this.P.n, s = this.cell, W = this.size; if (!g) return;
      const st = this.style, COL = this.colors;
      const BG = { tube: '#f7f4ea', metro: '#e6e9ee', water: '#1d5e8c', road: '#4a4038', sand: '#dcb46e', outback: '#b4532a', trail: '#3d7a45', night: '#10142e' }[st] || '#10142e';
      const light = st === 'tube' || st === 'metro' || st === 'sand';
      g.clearRect(0, 0, W, W);
      rr(g, 0, 0, W, W, 14); g.fillStyle = BG; g.fill();
      g.save(); rr(g, 0, 0, W, W, 14); g.clip();
      // board texture
      const r = rngFrom(n * 977);
      if (st === 'water') { g.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < n * n * 1.2; i++) { const x = r() * W, y = r() * W; g.fillRect(x, y, s * 0.35, 2); } }
      if (st === 'road') { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { g.fillStyle = (x + y) % 2 ? '#534840' : '#463c34'; rr(g, x * s + 2, y * s + 2, s - 4, s - 4, s * 0.25); g.fill(); } }
      if (st === 'sand' || st === 'outback') { g.strokeStyle = st === 'sand' ? 'rgba(160,110,40,.35)' : 'rgba(90,30,10,.35)'; g.lineWidth = 2; for (let i = 0; i < n * 2; i++) { const y = (i + 0.5) * s / 2; g.beginPath(); for (let x = 0; x <= W; x += 6) g.lineTo(x, y + Math.sin(x / 18 + i) * 3); g.stroke(); } }
      if (st === 'trail') { g.fillStyle = 'rgba(160,220,120,.25)'; for (let i = 0; i < n * n * 1.5; i++) { const x = r() * W, y = r() * W; g.fillRect(x, y, 2, 5); g.fillRect(x + 3, y + 1, 2, 4); } }
      if (st === 'night') { g.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < n * n; i++) g.fillRect(r() * W, r() * W, 1.5, 1.5); }
      this.paths.forEach((p, k) => { g.fillStyle = COL[k] + (this.complete(k) ? (light ? '33' : '40') : (light ? '1c' : '22')); p.forEach(c => g.fillRect((c % n) * s, ((c / n) | 0) * s, s, s)); });
      g.strokeStyle = light ? 'rgba(40,40,70,.10)' : 'rgba(255,255,255,.09)'; g.lineWidth = 1;
      for (let i = 1; i < n; i++) { g.beginPath(); g.moveTo(i * s, 0); g.lineTo(i * s, W); g.moveTo(0, i * s); g.lineTo(W, i * s); g.stroke(); }
      g.restore();
      const cx = c => (c % n) * s + s / 2, cy = c => ((c / n) | 0) * s + s / 2;
      const trace = p => { g.beginPath(); g.moveTo(cx(p[0]), cy(p[0])); p.forEach(c => g.lineTo(cx(c), cy(c))); };
      g.lineCap = 'round'; g.lineJoin = 'round';
      this.paths.forEach((p, k) => {
        if (p.length < 2) return;
        const col = COL[k];
        if (st === 'night') { g.shadowColor = col; g.shadowBlur = s * 0.3; }
        g.strokeStyle = col; g.lineWidth = s * (st === 'tube' || st === 'metro' ? 0.3 : 0.36); trace(p); g.stroke(); g.shadowBlur = 0;
        if (st === 'water') { g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = s * 0.06; g.setLineDash([s * 0.18, s * 0.22]); trace(p); g.stroke(); }
        if (st === 'road') { g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = s * 0.05; g.setLineDash([s * 0.16, s * 0.16]); trace(p); g.stroke(); }
        if (st === 'sand' || st === 'outback' || st === 'trail') { g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = s * 0.09; g.setLineDash([1, s * 0.22]); trace(p); g.stroke(); }
        g.setLineDash([]);
      });
      this.P.ends.forEach(([a, b], k) => {
        [a, b].forEach(c => {
          const x = cx(c), y = cy(c), col = COL[k];
          if (st === 'tube') {
            // a little Underground-style roundel
            g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x, y, s * 0.36, 0, Math.PI * 2); g.fill();
            g.strokeStyle = col; g.lineWidth = s * 0.13; g.beginPath(); g.arc(x, y, s * 0.29, 0, Math.PI * 2); g.stroke();
            g.fillStyle = '#1f3f9a'; g.fillRect(x - s * 0.42, y - s * 0.07, s * 0.84, s * 0.14);
          } else if (st === 'metro') {
            g.fillStyle = '#ffffff'; g.beginPath(); g.arc(x, y, s * 0.33, 0, Math.PI * 2); g.fill();
            g.strokeStyle = col; g.lineWidth = s * 0.14; g.stroke();
            g.fillStyle = col; g.beginPath(); g.arc(x, y, s * 0.1, 0, Math.PI * 2); g.fill();
          } else {
            if (st === 'night') { g.shadowColor = col; g.shadowBlur = s * 0.4; }
            g.fillStyle = col; g.beginPath(); g.arc(x, y, s * 0.36, 0, Math.PI * 2); g.fill(); g.shadowBlur = 0;
            if (st !== 'night') { g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 2; g.stroke(); }
            g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.arc(x - s * 0.1, y - s * 0.1, s * 0.1, 0, Math.PI * 2); g.fill();
          }
          if (this.locked.has(k)) { g.fillStyle = light ? 'rgba(0,0,0,.55)' : 'rgba(255,255,255,.75)'; g.beginPath(); g.arc(x, y, s * 0.08, 0, Math.PI * 2); g.fill(); }
        });
      });
      if (this.solved) { g.strokeStyle = this.theme.a; g.lineWidth = 4; rr(g, 2, 2, W - 4, W - 4, 13); g.stroke(); }
    }
  }

  // ---------- HUE: sort the gradient ----------
  class Hue extends Board {
    constructor(host, spec, theme, onSolve, onMove) {
      super(host, spec, theme, onSolve, onMove);
      this.P = genHue(spec, theme.pz && theme.pz.hue && theme.pz.hue.pal); this.reset();
    }
    reset() { this.arr = this.P.arr.slice(); this.fixed = this.P.fixed.slice(); this.sel = -1; this.drag = null; this.layout(); }
    layout() {
      const { rows, cols } = this.P;
      const maxW = Math.min(this.host.clientWidth, 460); if (!maxW) return;
      const maxH = Math.max(260, window.innerHeight * 0.62);
      this.tile = Math.floor(Math.min(maxW / cols, maxH / rows));
      this.w = this.tile * cols; this.h = this.tile * rows;
      this.g = setupCanvas(this.cv, this.w, this.h); this.draw();
    }
    idxAt(p) { const c = Math.floor(p.x / this.tile), r = Math.floor(p.y / this.tile); if (c < 0 || r < 0 || c >= this.P.cols || r >= this.P.rows) return -1; return r * this.P.cols + c; }
    down(pt) { const i = this.idxAt(pt); if (i < 0 || this.fixed[i]) return; this.drag = { from: i, x: pt.x, y: pt.y, moved: false }; this.draw(); }
    move(pt) { if (!this.drag) return; if (Math.hypot(pt.x - this.drag.x, pt.y - this.drag.y) > 6) this.drag.moved = true; this.drag.cx = pt.x; this.drag.cy = pt.y; this.draw(); }
    up(pt) {
      if (!this.drag) return;
      const i = this.idxAt(pt), from = this.drag.from, moved = this.drag.moved; this.drag = null;
      if (moved) { if (i >= 0 && i !== from && !this.fixed[i]) this.swap(from, i); this.sel = -1; }
      else if (this.sel < 0) { this.sel = from; SND.play('tap'); }
      else if (this.sel === from) this.sel = -1;
      else { this.swap(this.sel, from); this.sel = -1; }
      this.draw();
    }
    swap(a, b) {
      [this.arr[a], this.arr[b]] = [this.arr[b], this.arr[a]];
      this.moves++; this.onMove(this.moves); SND.play('swap');
      if (this.arr.every((v, i) => v === i)) this.finish();
    }
    hint() {
      const wrong = this.arr.map((v, i) => i).filter(i => this.arr[i] !== i && !this.fixed[i]);
      if (!wrong.length) return false;
      const i = wrong[Math.floor(Math.random() * wrong.length)], j = this.arr.indexOf(i);
      [this.arr[i], this.arr[j]] = [this.arr[j], this.arr[i]];
      this.fixed[i] = true; this.sel = -1; this.draw();
      if (this.arr.every((v, k) => v === k)) this.finish();
      return true;
    }
    draw() {
      const g = this.g; if (!g) return;
      const { cols, colors } = this.P, t = this.tile, gap = this.solved ? 0 : Math.max(1.5, t * 0.045);
      g.clearRect(0, 0, this.w, this.h);
      this.arr.forEach((id, i) => {
        if (this.drag && this.drag.moved && i === this.drag.from) return;
        const x = (i % cols) * t, y = ((i / cols) | 0) * t;
        g.fillStyle = colors[id];
        if (i === this.sel) { rr(g, x - 2, y - 2, t + 4, t + 4, t * 0.18); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke(); }
        else { rr(g, x + gap, y + gap, t - gap * 2, t - gap * 2, this.solved ? 0 : t * 0.14); g.fill(); }
        if (this.fixed[i] && !this.solved) { g.fillStyle = 'rgba(20,20,40,.55)'; g.beginPath(); g.arc(x + t / 2, y + t / 2, Math.max(2.5, t * 0.07), 0, Math.PI * 2); g.fill(); }
      });
      if (this.drag && this.drag.moved) {
        const id = this.arr[this.drag.from]; g.fillStyle = colors[id];
        g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 14;
        rr(g, this.drag.cx - t * 0.6, this.drag.cy - t * 0.6, t * 1.2, t * 1.2, t * 0.2); g.fill(); g.shadowBlur = 0;
      }
    }
  }

  // ---------- LIGHTS: lanterns ----------
  function solveLights(st, n, k) {
    // Gaussian elimination over GF(k), k prime (2 or 3). Returns press counts or null.
    const N = n * n, inv = k === 3 ? [0, 1, 2] : [0, 1];
    const A = [];
    for (let i = 0; i < N; i++) {
      const row = new Array(N + 1).fill(0);
      const r = (i / n) | 0, c = i % n;
      [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => { const r2 = r + dr, c2 = c + dc; if (r2 >= 0 && r2 < n && c2 >= 0 && c2 < n) row[r2 * n + c2] = 1; });
      row[N] = (k - st[i]) % k; A.push(row);
    }
    const where = new Array(N).fill(-1); let row = 0;
    for (let col = 0; col < N && row < N; col++) {
      let sel = -1; for (let i = row; i < N; i++) if (A[i][col]) { sel = i; break; }
      if (sel < 0) continue;
      [A[sel], A[row]] = [A[row], A[sel]];
      const iv = inv[A[row][col]];
      for (let j = col; j <= N; j++) A[row][j] = (A[row][j] * iv) % k;
      for (let i = 0; i < N; i++) if (i !== row && A[i][col]) { const f = A[i][col]; for (let j = col; j <= N; j++) A[i][j] = ((A[i][j] - f * A[row][j]) % k + k) % k; }
      where[col] = row; row++;
    }
    const x = new Array(N).fill(0);
    for (let col = 0; col < N; col++) if (where[col] >= 0) x[col] = A[where[col]][N];
    return x;
  }
  class Lights extends Board {
    constructor(host, spec, theme, onSolve, onMove) {
      super(host, spec, theme, onSolve, onMove);
      this.P = genLights(spec); this.reset();
    }
    reset() { this.st = this.P.st.slice(); this.flash = -1; this.layout(); }
    layout() { const w = Math.min(this.host.clientWidth, 440); if (!w) return; this.size = w; this.cell = w / this.P.n; this.g = setupCanvas(this.cv, w, w); this.draw(); }
    press(i) {
      const n = this.P.n, k = this.P.k, r = (i / n) | 0, c = i % n;
      [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => { const r2 = r + dr, c2 = c + dc; if (r2 >= 0 && r2 < n && c2 >= 0 && c2 < n) this.st[r2 * n + c2] = (this.st[r2 * n + c2] + 1) % k; });
    }
    down(pt) {
      const n = this.P.n, c = Math.floor(pt.x / this.cell), r = Math.floor(pt.y / this.cell);
      if (r < 0 || c < 0 || r >= n || c >= n) return;
      this.press(r * n + c); this.flash = -1; this.moves++; this.onMove(this.moves); SND.play('lantern');
      this.draw(); if (this.st.every(v => v === 0)) this.finish();
    }
    hint() {
      const x = solveLights(this.st, this.P.n, this.P.k);
      const cands = x.map((v, i) => (v ? i : -1)).filter(i => i >= 0);
      if (!cands.length) return false;
      this.flash = cands[Math.floor(Math.random() * cands.length)]; this.draw(); return true;
    }
    draw() {
      const g = this.g; if (!g) return;
      const n = this.P.n, s = this.cell, W = this.size;
      const L = (this.theme.pz && this.theme.pz.lights) || {};
      const glow = L.on || this.theme.a, obj = L.obj || 'lantern';
      g.clearRect(0, 0, W, W); rr(g, 0, 0, W, W, 14); g.fillStyle = '#10142e'; g.fill();
      for (let i = 0; i < n * n; i++) {
        const x = (i % n) * s, y = ((i / n) | 0) * s, v = this.st[i], pad = s * 0.06;
        g.fillStyle = v === 0 ? ART.mix(glow, '#10142e', 0.82) : '#171c3e';
        rr(g, x + pad, y + pad, s - pad * 2, s - pad * 2, s * 0.18); g.fill();
        ART.lightObj(g, obj, x + s * 0.14, y + s * 0.14, s * 0.72, glow, v);
        if (i === this.flash) { g.strokeStyle = '#ffffff'; g.lineWidth = 3; g.setLineDash([5, 4]); rr(g, x + 3, y + 3, s - 6, s - 6, s * 0.2); g.stroke(); g.setLineDash([]); }
      }
    }
  }

  // ---------- PIPES: waterworks ----------
  class Pipes extends Board {
    constructor(host, spec, theme, onSolve, onMove) {
      super(host, spec, theme, onSolve, onMove);
      this.P = genPipes(spec); this.reset();
    }
    reset() { this.cur = this.P.cur.slice(); this.lock = new Array(this.cur.length).fill(false); this.anim = {}; this.layout(); }
    layout() { const w = Math.min(this.host.clientWidth, 460); if (!w) return; this.size = w; this.cell = w / this.P.n; this.g = setupCanvas(this.cv, w, w); this.draw(); }
    lit() {
      const n = this.P.n, on = new Set([this.P.src]), q = [this.P.src];
      const D = [[-n, 1, 4], [1, 2, 8], [n, 4, 1], [-1, 8, 2]];
      while (q.length) {
        const i = q.shift(), c = i % n;
        D.forEach(([d, b, ob]) => {
          const j = i + d; if (j < 0 || j >= n * n) return; if ((d === 1 && c === n - 1) || (d === -1 && c === 0)) return;
          if ((this.cur[i] & b) && (this.cur[j] & ob) && !on.has(j)) { on.add(j); q.push(j); }
        });
      }
      return on;
    }
    solvedNow() {
      const n = this.P.n;
      for (let i = 0; i < n * n; i++) {
        const r = (i / n) | 0, c = i % n, m = this.cur[i];
        if ((m & 1) && (r === 0 || !(this.cur[i - n] & 4))) return false;
        if ((m & 4) && (r === n - 1 || !(this.cur[i + n] & 1))) return false;
        if ((m & 2) && (c === n - 1 || !(this.cur[i + 1] & 8))) return false;
        if ((m & 8) && (c === 0 || !(this.cur[i - 1] & 2))) return false;
      }
      return this.lit().size === n * n;
    }
    down(pt) {
      const n = this.P.n, c = Math.floor(pt.x / this.cell), r = Math.floor(pt.y / this.cell);
      if (r < 0 || c < 0 || r >= n || c >= n) return;
      const i = r * n + c; if (this.lock[i]) return;
      const m = this.cur[i]; this.cur[i] = ((m << 1) & 15) | (m >> 3);
      this.moves++; this.onMove(this.moves); SND.play('turn');
      this.draw(); if (this.solvedNow()) this.finish();
    }
    hint() {
      const wrong = this.cur.map((m, i) => i).filter(i => !this.lock[i] && this.cur[i] !== this.P.sol[i]);
      if (!wrong.length) return false;
      const i = wrong[Math.floor(Math.random() * wrong.length)];
      this.cur[i] = this.P.sol[i]; this.lock[i] = true; this.draw();
      if (this.solvedNow()) this.finish();
      return true;
    }
    draw() {
      const g = this.g; if (!g) return;
      const n = this.P.n, s = this.cell, W = this.size, on = this.lit();
      const st = (this.theme.pz && this.theme.pz.pipes && this.theme.pz.pipes.style) || 'water';
      const glow = this.theme.a;
      const BG = { rail: '#2a3a2a', water: '#3a5a2a', stone: '#c9a46a', tunnel: '#3a2a20', metal: '#1c2430' }[st] || '#10142e';
      g.clearRect(0, 0, W, W); rr(g, 0, 0, W, W, 14); g.fillStyle = BG; g.fill();
      const seg = (cx, cy, m, x, y) => {
        g.beginPath();
        if (m & 1) { g.moveTo(cx, cy); g.lineTo(cx, y); }
        if (m & 2) { g.moveTo(cx, cy); g.lineTo(x + s, cy); }
        if (m & 4) { g.moveTo(cx, cy); g.lineTo(cx, y + s); }
        if (m & 8) { g.moveTo(cx, cy); g.lineTo(x, cy); }
      };
      for (let i = 0; i < n * n; i++) {
        const x = (i % n) * s, y = ((i / n) | 0) * s, cx = x + s / 2, cy = y + s / 2, m = this.cur[i], lit = on.has(i);
        g.fillStyle = this.lock[i] ? 'rgba(255,255,255,.16)' : 'rgba(0,0,0,.14)'; rr(g, x + 2, y + 2, s - 4, s - 4, s * 0.16); g.fill();
        g.lineCap = st === 'rail' || st === 'stone' ? 'square' : 'round';
        if (st === 'rail') {
          g.strokeStyle = lit ? '#a87a4a' : '#5a4a3a'; g.lineWidth = s * 0.34; g.setLineDash([s * 0.07, s * 0.09]); seg(cx, cy, m, x, y); g.stroke(); g.setLineDash([]);
          g.strokeStyle = lit ? glow : '#8a8f9a'; g.lineWidth = s * 0.06;
          [-1, 1].forEach(o => { const d = s * 0.11 * o; g.beginPath();
            if (m & 1) { g.moveTo(cx + d, cy + (m & 10 ? -Math.abs(d) * 0 : 0)); g.lineTo(cx + d, y); }
            if (m & 4) { g.moveTo(cx + d, cy); g.lineTo(cx + d, y + s); }
            if (m & 2) { g.moveTo(cx, cy + d); g.lineTo(x + s, cy + d); }
            if (m & 8) { g.moveTo(cx, cy + d); g.lineTo(x, cy + d); }
            g.stroke(); });
        } else if (st === 'stone') {
          g.strokeStyle = '#8a6a3a'; g.lineWidth = s * 0.42; seg(cx, cy, m, x, y); g.stroke();
          g.strokeStyle = '#e3c58e'; g.lineWidth = s * 0.34; seg(cx, cy, m, x, y); g.stroke();
          g.strokeStyle = lit ? '#3fa9f5' : '#7a5a2a'; g.lineWidth = s * 0.16; g.lineCap = 'round';
          if (lit) { g.shadowColor = '#7fd0ff'; g.shadowBlur = s * 0.2; }
          seg(cx, cy, m, x, y); g.stroke(); g.shadowBlur = 0;
        } else if (st === 'tunnel') {
          g.strokeStyle = '#1a120c'; g.lineWidth = s * 0.36; seg(cx, cy, m, x, y); g.stroke();
          g.strokeStyle = lit ? glow : '#4a3a30'; g.lineWidth = s * 0.1;
          if (lit) { g.shadowColor = glow; g.shadowBlur = s * 0.3; }
          seg(cx, cy, m, x, y); g.stroke(); g.shadowBlur = 0;
        } else if (st === 'metal') {
          g.strokeStyle = '#5a6476'; g.lineWidth = s * 0.3; seg(cx, cy, m, x, y); g.stroke();
          g.strokeStyle = lit ? '#ff9a5a' : '#2a3240'; g.lineWidth = s * 0.14;
          if (lit) { g.shadowColor = '#ff9a5a'; g.shadowBlur = s * 0.3; }
          seg(cx, cy, m, x, y); g.stroke(); g.shadowBlur = 0;
          g.strokeStyle = '#8a94a6'; g.lineWidth = s * 0.34; g.lineCap = 'butt'; g.setLineDash([s * 0.04, s * 0.42]); seg(cx, cy, m, x, y); g.stroke(); g.setLineDash([]);
        } else {
          g.strokeStyle = '#6a5a3a'; g.lineWidth = s * 0.34; seg(cx, cy, m, x, y); g.stroke();
          g.strokeStyle = lit ? '#3fa9f5' : '#4a3a24'; g.lineWidth = s * 0.22;
          if (lit) { g.shadowColor = '#7fd0ff'; g.shadowBlur = s * 0.25; }
          seg(cx, cy, m, x, y); g.stroke(); g.shadowBlur = 0;
          if (lit) { g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = s * 0.04; g.setLineDash([s * 0.08, s * 0.14]); seg(cx, cy, m, x, y); g.stroke(); g.setLineDash([]); }
        }
        const deg = [1, 2, 4, 8].filter(b => m & b).length;
        if (i === this.P.src) {
          g.fillStyle = '#ffffff'; g.beginPath(); g.arc(cx, cy, s * 0.28, 0, Math.PI * 2); g.fill();
          g.fillStyle = st === 'rail' || st === 'tunnel' ? glow : '#3fa9f5'; g.beginPath(); g.arc(cx, cy, s * 0.18, 0, Math.PI * 2); g.fill();
          g.fillStyle = '#ffffff'; g.beginPath(); g.arc(cx, cy, s * 0.07, 0, Math.PI * 2); g.fill();
        } else if (deg === 1) {
          // the end of a branch: a little house, station or fountain
          g.fillStyle = lit ? '#ffffff' : 'rgba(255,255,255,.35)';
          g.fillRect(cx - s * 0.15, cy - s * 0.06, s * 0.3, s * 0.2);
          g.beginPath(); g.moveTo(cx - s * 0.2, cy - s * 0.05); g.lineTo(cx, cy - s * 0.22); g.lineTo(cx + s * 0.2, cy - s * 0.05); g.fill();
          g.fillStyle = lit ? glow : 'rgba(0,0,0,.35)'; g.fillRect(cx - s * 0.04, cy + s * 0.02, s * 0.08, s * 0.12);
        }
        if (this.lock[i]) { g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.arc(x + s * 0.16, y + s * 0.16, 2.5, 0, Math.PI * 2); g.fill(); }
      }
    }
  }

  // instantly solve a board (used by the preview mode)
  Flow.prototype.reveal = function () { this.paths = this.P.sol.map(x => x.slice()); this.locked = new Set(this.paths.map((_, k) => k)); this.draw(); this.check(); };
  Hue.prototype.reveal = function () { this.arr = this.arr.map((_, i) => i); this.finish(); };
  Lights.prototype.reveal = function () { this.st = this.st.map(() => 0); this.finish(); };
  Pipes.prototype.reveal = function () { this.cur = this.P.sol.slice(); this.finish(); };

  const TYPES = { flow: Flow, hue: Hue, lights: Lights, pipes: Pipes };
  function make(host, spec, theme, onSolve, onMove) { return new TYPES[spec.type](host, spec, theme, onSolve, onMove); }

  return { specFor, dailySpec, make, genFlow, genHue, genLights, genPipes, solveLights, hash, rngFrom, FLOW_COLORS };
})();

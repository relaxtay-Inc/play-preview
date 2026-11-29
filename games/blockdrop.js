// Block Drop (Relaxtay Play, Nov 8 2026, worker ngd): a falling-blocks puzzle in Relaxtay colours. Slide and turn the
// blocks to fill whole rows; full rows clear. Solo modes (kids, sprint, classic marathon, 2-minute score attack), a battle
// vs Relaxtay (clearing 2+ rows pushes grey rows up under the other side) and 2 players side by side on one screen.
// Engine + Relaxtay's brain are exported; tests read stage._blockdrop.
const W = 10, H = 22, VIS = 20; // rows 0-1 are hidden spawn rows
const BASE = {
  I: ['....', 'IIII', '....', '....'], O: ['OO', 'OO'], T: ['.T.', 'TTT', '...'], S: ['.SS', 'SS.', '...'],
  Z: ['ZZ.', '.ZZ', '...'], J: ['J..', 'JJJ', '...'], L: ['..L', 'LLL', '...'] };
export const TYPES = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];
export const COLOR = { I: '#1fb3c2', O: '#f2a93b', T: '#017785', S: '#80c6ce', Z: '#0d1517', J: '#014b54', L: '#6b7a7c', G: '#c3cdcf' };
const rot = m => { const n = m.length, o = []; for (let y = 0; y < n; y++) { let r = ''; for (let x = 0; x < n; x++) r += m[n - 1 - x][y]; o.push(r); } return o; };
export const SHAPES = {}; for (const t of TYPES) { let m = BASE[t]; SHAPES[t] = []; for (let r = 0; r < 4; r++) { const c = []; m.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== '.') c.push([x, y]); })); SHAPES[t].push(c); m = t === 'O' ? m : rot(m); } }
const KJ = { '01': [[0, 0], [-1, 0], [-1, 1], [0, -2], [-1, -2]], '10': [[0, 0], [1, 0], [1, -1], [0, 2], [1, 2]], '12': [[0, 0], [1, 0], [1, -1], [0, 2], [1, 2]], '21': [[0, 0], [-1, 0], [-1, 1], [0, -2], [-1, -2]],
  '23': [[0, 0], [1, 0], [1, 1], [0, -2], [1, -2]], '32': [[0, 0], [-1, 0], [-1, -1], [0, 2], [-1, 2]], '30': [[0, 0], [-1, 0], [-1, -1], [0, 2], [-1, 2]], '03': [[0, 0], [1, 0], [1, 1], [0, -2], [1, -2]] };
const KI = { '01': [[0, 0], [-2, 0], [1, 0], [-2, -1], [1, 2]], '10': [[0, 0], [2, 0], [-1, 0], [2, 1], [-1, -2]], '12': [[0, 0], [-1, 0], [2, 0], [-1, 2], [2, -1]], '21': [[0, 0], [1, 0], [-2, 0], [1, -2], [-2, 1]],
  '23': [[0, 0], [2, 0], [-1, 0], [2, 1], [-1, -2]], '32': [[0, 0], [-2, 0], [1, 0], [-2, -1], [1, 2]], '30': [[0, 0], [1, 0], [-2, 0], [1, -2], [-2, 1]], '03': [[0, 0], [-1, 0], [2, 0], [-1, 2], [2, -1]] };
export const ATTACK = [0, 0, 1, 2, 4];
export class Board {
  constructor(rnd = Math.random) { this.rnd = rnd; this.grid = Array.from({ length: H }, () => Array(W).fill(0)); this.bag = []; this.queue = []; this.hold = null; this.canHold = true;
    this.lines = 0; this.score = 0; this.level = 1; this.over = false; this.pending = 0; this.sent = 0; this.combo = -1; this.pieces = 0; this.fill(); this.spawn(); }
  fill() { while (this.queue.length < 5) { if (!this.bag.length) { this.bag = TYPES.slice(); for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(this.rnd() * (i + 1)); [this.bag[i], this.bag[j]] = [this.bag[j], this.bag[i]]; } } this.queue.push(this.bag.pop()); } }
  cells(t = this.cur.t, r = this.cur.r, x = this.cur.x, y = this.cur.y) { return SHAPES[t][r].map(([a, b]) => [a + x, b + y]); }
  hit(t, r, x, y) { for (const [a, b] of SHAPES[t][r]) { const cx = a + x, cy = b + y; if (cx < 0 || cx >= W || cy >= H || (cy >= 0 && this.grid[cy][cx])) return true; } return false; }
  spawn(t) { t = t || this.queue.shift(); this.fill(); this.cur = { t, r: 0, x: t === 'O' ? 4 : 3, y: 0 };
    if (this.hit(t, 0, this.cur.x, 0)) { this.over = true; return false; } if (!this.hit(t, 0, this.cur.x, 1)) this.cur.y = 1; this.resting = 0; this.moves = 0; return true; }
  move(dx) { if (this.over) return false; const c = this.cur; if (this.hit(c.t, c.r, c.x + dx, c.y)) return false; c.x += dx; this.touch(); return true; }
  rotate(d = 1) { if (this.over) return false; const c = this.cur; if (c.t === 'O') return false; const nr = (c.r + d + 4) % 4, tab = c.t === 'I' ? KI : KJ, k = tab['' + c.r + nr];
    for (const [dx, dy] of k) if (!this.hit(c.t, nr, c.x + dx, c.y - dy)) { c.x += dx; c.y -= dy; c.r = nr; this.touch(); return true; } return false; }
  touch() { if (this.landed()) { this.moves++; if (this.moves < 15) this.resting = 0; } }
  landed() { const c = this.cur; return this.hit(c.t, c.r, c.x, c.y + 1); }
  down() { if (this.over) return false; const c = this.cur; if (this.hit(c.t, c.r, c.x, c.y + 1)) return false; c.y++; return true; }
  ghost() { const c = this.cur; let y = c.y; while (!this.hit(c.t, c.r, c.x, y + 1)) y++; return y; }
  drop() { if (this.over) return null; let n = 0; while (this.down()) n++; this.score += n * 2; return this.lock(); }
  swap() { if (!this.canHold || this.over) return false; const t = this.cur.t; if (this.hold) { const h = this.hold; this.hold = t; this.spawn(h); } else { this.hold = t; this.spawn(); } this.canHold = false; return true; }
  lock() { const c = this.cur; let above = true; for (const [x, y] of this.cells()) { if (y >= 0) this.grid[y][x] = c.t; if (y >= H - VIS) above = false; }
    this.pieces++; const full = []; for (let y = 0; y < H; y++) if (this.grid[y].every(v => v)) full.push(y);
    const n = full.length; let atk = 0;
    if (n) { for (const y of full) { this.grid.splice(y, 1); this.grid.unshift(Array(W).fill(0)); } this.lines += n; this.combo++;
      this.score += [0, 100, 300, 500, 800][n] * this.level + Math.max(0, this.combo) * 50 * this.level; atk = ATTACK[n] + (this.combo >= 2 ? 1 : 0);
      if (this.grid.every(r => r.every(v => !v))) { this.score += 1000 * this.level; atk += 2; }
      const cancel = Math.min(atk, this.pending); this.pending -= cancel; atk -= cancel; }
    else { this.combo = -1; if (this.pending) this.rise(); }
    this.sent += atk; this.canHold = true; const res = { lines: n, rows: full, attack: atk };
    if (above) { this.over = true; return res; }
    this.spawn(); return res; }
  rise() { const n = Math.min(this.pending, 8); this.pending -= n; const hole = Math.floor(this.rnd() * W);
    for (let i = 0; i < n; i++) { const top = this.grid.shift(); if (top.some(v => v)) this.over = true; const row = Array(W).fill('G'); row[hole] = 0; this.grid.push(row); } }
}
// ---- Relaxtay's brain: try every turn + column, score the result (height, holes, bumps, rows)
function evalGrid(g, lines) { const hs = []; let holes = 0, agg = 0, bump = 0;
  for (let x = 0; x < W; x++) { let y = 0; while (y < H && !g[y][x]) y++; hs.push(H - y); agg += H - y; for (let yy = y + 1; yy < H; yy++) if (!g[yy][x]) holes++; }
  for (let x = 0; x < W - 1; x++) bump += Math.abs(hs[x] - hs[x + 1]);
  return -0.51 * agg + 0.76 * lines - 0.36 * holes * 2 - 0.18 * bump - (Math.max(...hs) > 14 ? 3 : 0); }
export function plans(b) { const out = [], c = b.cur;
  for (let r = 0; r < (c.t === 'O' ? 1 : 4); r++) for (let x = -2; x < W; x++) { if (b.hit(c.t, r, x, c.y)) { if (b.hit(c.t, r, x, Math.max(0, c.y - 1))) continue; }
    let y = Math.max(0, c.y - 1); if (b.hit(c.t, r, x, y)) continue; while (!b.hit(c.t, r, x, y + 1)) y++;
    const g = b.grid.map(row => row.slice()); for (const [a, bb] of SHAPES[c.t][r]) if (bb + y >= 0) g[bb + y][a + x] = c.t;
    let lines = 0; for (let yy = H - 1; yy >= 0; yy--) if (g[yy].every(v => v)) { g.splice(yy, 1); g.unshift(Array(W).fill(0)); lines++; yy++; }
    out.push({ r, x, s: evalGrid(g, lines) }); }
  return out.sort((p, q) => q.s - p.s); }
export function mount(stage, ctx) {
  const V = ctx.variant || {}, mode = V.mode || 'classic', two = mode === 'two', vs = mode === 'vs' || mode === 'vshard', solo = !two && !vs;
  const GOAL = V.rows || { kids: 10, sprint: 25, classic: 40 }[mode] || 0, TIME = mode === 'score' ? (V.time || 120) : 0, TARGET = V.target || 5000;
  const timers = []; let names = two ? ['Player 1', 'Player 2'] : ['You', 'Relaxtay'];
  const N = solo ? 1 : 2; let boards = [], started = false, paused = false, done = false, raf = 0, lastT = 0, elapsed = 0;
  const btns = p => `<div class="bd-btns${two ? ' g2' : ''}" data-p="${p}">${[['hold', 'Hold', '<path d="M7 7h10v10H7z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M10 12h4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'], ['l', 'Left', '<path d="M15 5l-8 7 8 7z" fill="currentColor"/>'], ['rot', 'Turn', '<path d="M18.5 12a6.5 6.5 0 1 1-2.2-4.9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M17.5 3.5v4.4h-4.4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'], ['r', 'Right', '<path d="M9 5l8 7-8 7z" fill="currentColor"/>'], ['d', 'Down', '<path d="M5 9l7 8 7-8z" fill="currentColor"/>'], ['hd', 'Drop', '<path d="M6 6l6 6 6-6M6 12l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>']]
    .map(([k, l, i]) => `<button data-k="${k}" aria-label="${l}"><svg viewBox="0 0 24 24">${i}</svg><span>${l}</span></button>`).join('')}</div>`;
  const play = p => `<div class="bd-play" data-p="${p}">${N > 1 ? `<div class="bd-name"${two ? ` data-pname="${p}"` : ''}><i></i><span class="nm-t">${names[p]}</span><b data-s="${p}"></b></div>` : ''}<div class="bd-row"><div class="bd-bw"><canvas class="bd-c" data-c="${p}"></canvas><div class="bd-ov" data-o="${p}"></div></div>
    <div class="bd-side"><small>Hold</small><canvas class="bd-h" data-h="${p}"></canvas><small>Next</small><canvas class="bd-n" data-n="${p}"></canvas>${solo ? '<div class="bd-st" id="bdSt"></div>' : ''}</div></div>${vs && p === 1 ? '' : btns(p)}</div>`;
  stage.innerHTML = `<style>
  .bd-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;-webkit-user-select:none;user-select:none}
  .bd-hud{display:flex;gap:8px;width:min(100%,640px)}.bd-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0}.bd-hud b{font-size:18px;color:var(--brand-dd)}.bd-hud small{font-weight:700;color:var(--muted);font-size:12px;overflow:hidden;text-overflow:ellipsis}
  .bd-arena{display:flex;justify-content:center;align-items:flex-start;gap:14px;width:100%}
  .bd-play{display:flex;flex-direction:column;align-items:center;gap:8px;min-width:0}
  .bd-name{display:flex;align-items:center;gap:6px;font-weight:800;font-size:14px;max-width:100%;cursor:default}.bd-name i{width:12px;height:12px;border-radius:4px;background:var(--brand);flex:none}.bd-play[data-p="1"] .bd-name i{background:#0d1517}.bd-name b{color:var(--brand-dd);font-size:13px;white-space:nowrap}
  .bd-row{display:flex;gap:8px;align-items:flex-start}
  .bd-bw{position:relative}
  .bd-c{display:block;border-radius:14px;touch-action:none;box-shadow:var(--sh);background:#fff}
  .bd-side{display:flex;flex-direction:column;align-items:center;gap:4px;background:var(--t50);border-radius:14px;padding:8px 6px}
  .bd-side small{font-weight:800;font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:.06em}
  .bd-st{display:flex;flex-direction:column;gap:2px;margin-top:6px;text-align:center;font-size:12px;color:var(--muted);font-weight:700}.bd-st b{display:block;color:var(--brand-dd);font-size:16px}
  .bd-ov{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;pointer-events:none;text-align:center;padding:10px}
  .bd-ov span{background:rgba(13,21,23,.9);color:#fff;font-weight:800;border-radius:99px;padding:9px 16px;font-size:14px;max-width:92%}
  .bd-ov .big{font-family:Gilda,Georgia,serif;font-size:56px;color:var(--brand-dd);background:none;padding:0}
  .bd-ov .pop{background:var(--brand);color:#fff;font-size:15px}
  .bd-go{pointer-events:auto;border:0;border-radius:99px;background:var(--brand);color:#fff;font:800 18px Manrope,system-ui,sans-serif;padding:14px 34px;box-shadow:0 6px 18px rgba(1,119,133,.4)}
  .bd-btns{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;width:100%;min-width:300px;max-width:520px;touch-action:none}
  .bd-btns.g2{grid-template-columns:repeat(3,1fr);min-width:0;width:100%}
  .bd-btns.g2 [data-k=hold]{order:4}.bd-btns.g2 [data-k=d]{order:5}.bd-btns.g2 [data-k=hd]{order:6}
  .bd-btns button{border:0;border-radius:14px;background:var(--t100);color:var(--brand-dd);height:58px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;touch-action:none;-webkit-tap-highlight-color:transparent;box-shadow:0 3px 0 var(--t200);font:800 11px Manrope,system-ui,sans-serif;padding:0}
  .bd-btns button svg{width:24px;height:24px;pointer-events:none}.bd-btns button span{pointer-events:none}
  .bd-btns [data-k=hd]{background:var(--brand);color:#fff;box-shadow:0 3px 0 var(--brand-dd)}
  .bd-play[data-p="1"] .bd-btns button{background:#0d1517;color:#fff;box-shadow:0 3px 0 #2a3537}.bd-play[data-p="1"] .bd-btns [data-k=hd]{background:#4a5759}
  .bd-btns button.hit{transform:translateY(2px);box-shadow:0 1px 0 var(--t200);filter:brightness(.92)}
  .bd-two .bd-btns button{height:50px}
  .bd-opp .bd-c{opacity:.96}
  </style><div class="bd-wrap${two ? ' bd-two' : ''}${vs ? ' bd-vs' : ''}"><div class="bd-hud" id="bdHud"></div><div class="bd-arena" id="bdA">${play(0)}${N > 1 ? play(1).replace('class="bd-play"', vs ? 'class="bd-play bd-opp"' : 'class="bd-play"') : ''}</div></div>`;
  const $ = s => stage.querySelector(s), HUD = $('#bdHud'), ARENA = $('#bdA');
  const cv = [], hv = [], nv = [], ov = [];
  for (let p = 0; p < N; p++) { cv[p] = $(`[data-c="${p}"]`); hv[p] = $(`[data-h="${p}"]`); nv[p] = $(`[data-n="${p}"]`); ov[p] = $(`[data-o="${p}"]`); }
  const LOGO = new Image(); LOGO.onload = () => drawAll(); LOGO.src = '/play-preview/img/logo.png';
  // ---- sizes
  const cell = [24, 24];
  function fit() { const land = matchMedia('(orientation:landscape) and (min-width:700px)').matches, top = ARENA.getBoundingClientRect().top + (window.scrollY || 0);
    const tb = document.querySelector('.tabbar'), tbH = tb && getComputedStyle(tb).display !== 'none' && getComputedStyle(tb).position === 'fixed' ? tb.offsetHeight : 0;
    const bh = (two ? 112 : 66) + (N > 1 ? 24 : 0), availH = window.innerHeight - tbH - Math.min(top, 360) - bh - 16, availW = ARENA.clientWidth || 360;
    let c;
    if (solo) c = Math.min(Math.floor(availH / VIS), Math.floor((availW - 96) / W), 34);
    else if (vs) c = Math.min(Math.floor(availH / VIS), Math.floor((availW - 14 - 70 - 16) / (W * 1.55)), 32);
    else c = Math.min(Math.floor(availH / VIS), Math.floor((availW - 14 - 2 * 62) / (2 * W)), 30);
    c = Math.max(c, 11); cell[0] = c; cell[1] = vs ? Math.max(8, Math.floor(c * .55)) : c;
    for (let p = 0; p < N; p++) { const k = cell[p], dpr = Math.min(2, window.devicePixelRatio || 1);
      setC(cv[p], k * W, k * VIS, dpr); const sk = Math.max(9, Math.round(Math.min(k * .62, 18)));
      setC(hv[p], sk * 4.4, sk * 3, dpr); setC(nv[p], sk * 4.4, sk * (N > 1 && !land ? 6.6 : 9.6), dpr);
      const bt = stage.querySelector(`.bd-play[data-p="${p}"] .bd-btns`); if (bt) bt.style.width = two ? (k * W + sk * 4.4 + 20) + 'px' : ''; }
    drawAll(); }
  function setC(c, w, h, dpr) { c.style.width = Math.round(w) + 'px'; c.style.height = Math.round(h) + 'px'; c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0); }
  // ---- drawing
  function rr(X, x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
  function tile(X, x, y, k, t, ghost) { const col = COLOR[t] || '#ccc', g = Math.max(1, k * .06);
    if (ghost) { X.lineWidth = Math.max(1.5, k * .08); X.strokeStyle = col === '#0d1517' ? 'rgba(13,21,23,.45)' : col; X.globalAlpha = .55; rr(X, x + g * 2, y + g * 2, k - g * 4, k - g * 4, k * .2); X.stroke(); X.globalAlpha = 1; return; }
    X.fillStyle = col; rr(X, x + g, y + g, k - g * 2, k - g * 2, k * .2); X.fill();
    X.fillStyle = 'rgba(255,255,255,.28)'; rr(X, x + g * 2.5, y + g * 2.5, k - g * 5, (k - g * 5) * .38, k * .14); X.fill();
    if (t === 'G') { X.strokeStyle = 'rgba(13,21,23,.12)'; X.lineWidth = 1; X.beginPath(); X.moveTo(x + k * .25, y + k * .75); X.lineTo(x + k * .75, y + k * .25); X.stroke(); }
    else { X.fillStyle = t === 'Z' || t === 'J' ? 'rgba(255,255,255,.75)' : 'rgba(255,255,255,.9)'; X.beginPath(); X.arc(x + k * .5, y + k * .58, k * .1, 0, 7); X.fill(); } }
  function drawBoard(p) { const b = boards[p], C = cv[p], X = C.getContext('2d'), k = cell[p], w = k * W, h = k * VIS; if (!b) return;
    X.clearRect(0, 0, w, h); X.fillStyle = '#ffffff'; rr(X, 0, 0, w, h, Math.min(14, k * .6)); X.fill();
    X.fillStyle = '#eef7f8'; for (let x = 0; x < W; x++) for (let y = 0; y < VIS; y++) if ((x + y) % 2) X.fillRect(x * k, y * k, k, k);
    if (LOGO.complete && LOGO.naturalWidth) { const lw = w * .62, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.globalAlpha = .1; X.drawImage(LOGO, (w - lw) / 2, h * .42 - lh / 2, lw, lh); X.globalAlpha = 1; }
    const off = H - VIS;
    for (let y = off; y < H; y++) for (let x = 0; x < W; x++) { const v = b.grid[y][x]; if (v) tile(X, x * k, (y - off) * k, k, v); }
    if (b.flash && b.flash.t > 0) { X.fillStyle = `rgba(255,255,255,${Math.min(1, b.flash.t / 140)})`; for (const y of b.flash.rows) X.fillRect(0, (y - off) * k, w, k); }
    if (!b.over && b.cur) { const gy = b.ghost(); for (const [x, y] of b.cells(b.cur.t, b.cur.r, b.cur.x, gy)) if (y >= off) tile(X, x * k, (y - off) * k, k, b.cur.t, true);
      for (const [x, y] of b.cells()) if (y >= off) tile(X, x * k, (y - off) * k, k, b.cur.t); }
    if (b.pending) { const ph = Math.min(VIS, b.pending) * k; X.fillStyle = 'rgba(196,50,58,.85)'; X.fillRect(w - Math.max(3, k * .16), h - ph, Math.max(3, k * .16), ph); }
    X.lineWidth = 2; X.strokeStyle = p === 1 && N > 1 ? '#0d1517' : '#017785'; rr(X, 1, 1, w - 2, h - 2, Math.min(14, k * .6)); X.stroke();
    if (b.over) { X.fillStyle = 'rgba(255,255,255,.55)'; X.fillRect(0, 0, w, h); }
    mini(hv[p], b.hold ? [b.hold] : [], !b.canHold); mini(nv[p], b.queue.slice(0, (N > 1 ? 2 : 3))); }
  function mini(C, list, dim) { const X = C.getContext('2d'), w = parseFloat(C.style.width), h = parseFloat(C.style.height); X.clearRect(0, 0, w, h); const sk = w / 4.4;
    list.forEach((t, i) => { const cs = SHAPES[t][0], xs = cs.map(c => c[0]), ys = cs.map(c => c[1]), cw = Math.max(...xs) - Math.min(...xs) + 1, ch = Math.max(...ys) - Math.min(...ys) + 1;
      const ox = (w - cw * sk) / 2 - Math.min(...xs) * sk, oy = i * sk * 3.2 + (sk * 3 - ch * sk) / 2 - Math.min(...ys) * sk; X.globalAlpha = dim ? .35 : 1;
      for (const [x, y] of cs) tile(X, ox + x * sk, oy + y * sk, sk, t); X.globalAlpha = 1; }); }
  function drawAll() { for (let p = 0; p < N; p++) drawBoard(p); }
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  function hud() { const b = boards[0]; if (!b) return;
    if (solo) { const parts = [];
      if (GOAL) parts.push(`<div><b>${Math.min(b.lines, GOAL)}</b><small>/ ${GOAL} rows</small></div>`);
      if (TIME) parts.push(`<div><b>${fmt(Math.max(0, TIME - elapsed))}</b><small>left</small></div>`, `<div><b>${b.score.toLocaleString()}</b><small>/ ${TARGET.toLocaleString()}</small></div>`);
      else parts.push(`<div><b>${mode === 'sprint' ? fmt(elapsed) : b.score.toLocaleString()}</b><small>${mode === 'sprint' ? 'time' : 'score'}</small></div>`);
      parts.push(`<div><b>${b.level}</b><small>speed</small></div>`); HUD.innerHTML = parts.join('');
      const st = $('#bdSt'); if (st) st.innerHTML = `<span><b>${b.lines}</b>rows</span>${TIME ? '' : `<span><b>${b.score.toLocaleString()}</b>score</span>`}`; }
    else { HUD.innerHTML = `<div><b>${fmt(elapsed)}</b><small>time</small></div><div><b>${boards[0].sent}</b><small>sent by ${two ? names[0] : 'you'}</small></div><div><b>${boards[1].sent}</b><small>sent by ${names[1]}</small></div>`;
      for (let p = 0; p < 2; p++) { const s = stage.querySelector(`[data-s="${p}"]`); if (s) s.textContent = `· ${boards[p].lines} row${boards[p].lines === 1 ? '' : 's'}`; } } }
  // ---- game clock
  const gravity = b => { const lv = Math.min(15, b.level); const base = mode === 'kids' ? 1100 : 900; return Math.max(60, base * Math.pow(.82, lv - 1)); };
  const st = [];
  function reset() { boards = []; for (let p = 0; p < N; p++) { boards.push(new Board()); st[p] = { fall: 0, lock: 0, soft: false, das: null }; }
    if (mode === 'kids') boards[0].level = 1; elapsed = 0; hud(); drawAll(); }
  function levelUp(b) { const lv = mode === 'kids' ? 1 + Math.floor(b.lines / 5) : 1 + Math.floor(b.lines / (mode === 'sprint' ? 8 : 10)); b.level = Math.max(b.level, Math.min(mode === 'kids' ? 3 : 15, lv)); }
  function afterLock(p, res) { const b = boards[p]; if (!res) return; if (res.lines) { b.flash = { rows: res.rows, t: 180 }; levelUp(b); if (res.lines >= 2 || res.attack) pop(p, res.lines === 4 ? 'Four rows!' : res.lines === 3 ? 'Three rows!' : res.lines === 2 ? 'Two rows!' : ''); }
    if (N > 1 && res.attack) { boards[1 - p].pending += res.attack; }
    st[p].fall = 0; st[p].lock = 0; hud(); check(); }
  function pop(p, t) { if (!t) return; ov[p].innerHTML = `<span class="pop">${t}</span>`; ov[p].style.display = ''; timers.push(setTimeout(() => { if (!done && ov[p].querySelector('.pop')) ov[p].innerHTML = ''; }, 700)); }
  function act(p, k) { const b = boards[p]; if (!b || b.over || done || !started || paused) return false; let r = false;
    if (k === 'l') r = b.move(-1); else if (k === 'r') r = b.move(1); else if (k === 'rot') r = b.rotate(1); else if (k === 'ccw') r = b.rotate(-1);
    else if (k === 'd') { r = b.down(); if (r) { b.score += 1; st[p].fall = 0; } }
    else if (k === 'hd') { afterLock(p, b.drop()); r = true; }
    else if (k === 'hold') { r = b.swap(); st[p].fall = 0; st[p].lock = 0; }
    drawBoard(p); return r; }
  function stepBoard(p, dt) { const b = boards[p], s = st[p]; if (b.over) return;
    if (b.flash) { b.flash.t -= dt; if (b.flash.t <= 0) b.flash = null; }
    const g = s.soft ? Math.min(45, gravity(b) / 8) : gravity(b); s.fall += dt;
    while (s.fall >= g && !b.over) { s.fall -= g; if (b.down()) { if (s.soft) b.score += 1; s.lock = 0; } else break; }
    if (b.landed()) { s.lock += dt; if (s.lock >= 500 || (b.moves >= 15 && s.lock >= 120)) { afterLock(p, b.lock()); } } else s.lock = 0;
    if (s.das) { s.das.t += dt; if (s.das.t >= 170) { s.das.r += dt; while (s.das.r >= 45) { s.das.r -= 45; act(p, s.das.k); } } } }
  // Relaxtay's hands: picks a plan, then turns, slides and drops at its own pace
  const AI = { plan: null, t: 0, piece: -1 };
  function stepAI(dt) { const b = boards[1]; if (b.over) return; const hard = mode === 'vshard', gap = hard ? 85 : 230; AI.t += dt;
    if (AI.piece !== b.pieces || !AI.plan) { AI.piece = b.pieces; const ps = plans(b); if (!ps.length) return; let pick = ps[0];
      if (!hard && Math.random() < .35) pick = ps[Math.min(ps.length - 1, 1 + Math.floor(Math.random() * 4))];
      AI.plan = { r: pick.r, x: pick.x }; AI.t = -(hard ? 120 : 420); }
    while (AI.t >= gap) { AI.t -= gap; const c = b.cur;
      if (c.r !== AI.plan.r) { if (!b.rotate(1)) { AI.plan.r = c.r; } }
      else if (c.x < AI.plan.x) { if (!b.move(1)) AI.plan.x = c.x; }
      else if (c.x > AI.plan.x) { if (!b.move(-1)) AI.plan.x = c.x; }
      else { if (hard) { afterLock(1, b.drop()); } else { st[1].soft = true; } AI.plan.done = true; break; } }
    if (!AI.plan.done) st[1].soft = false; }
  function loop(t) { raf = 0; if (done || paused || !started) return; const dt = Math.min(100, t - (lastT || t)); lastT = t; elapsed += dt / 1000;
    for (let p = 0; p < N; p++) { if (vs && p === 1) stepAI(dt); stepBoard(p, dt); }
    if (stage._blockdrop.beforeFrame) try { stage._blockdrop.beforeFrame(); } catch (e) { }
    if (TIME && elapsed >= TIME) { check(true); }
    if (Math.floor(elapsed * 4) !== loop.q) { loop.q = Math.floor(elapsed * 4); hud(); }
    check(); drawAll(); if (!done) raf = requestAnimationFrame(loop); }
  function check(timeUp) { if (done) return; const [a, b] = boards;
    if (solo) {
      if (a.over) return end(false, 'Blocks reached the top', `The blocks stacked to the top after ${a.lines} rows${GOAL ? ` of ${GOAL}` : ''}. Try again?`);
      if (GOAL && a.lines >= GOAL) return end(true, '', mode === 'sprint' ? `${GOAL} rows in ${fmt(elapsed)}!` : `You cleared ${GOAL} rows with ${a.score.toLocaleString()} points!`, a.score + (mode === 'sprint' ? Math.max(0, 3000 - Math.round(elapsed * 10)) : 0));
      if (TIME && a.score >= TARGET) return end(true, '', `${a.score.toLocaleString()} points with ${fmt(Math.max(0, TIME - elapsed))} to spare!`, a.score);
      if (timeUp) return end(false, 'Time’s up', `You scored ${a.score.toLocaleString()} of ${TARGET.toLocaleString()} points. So close, try again?`);
      return; }
    if (a.over && b.over) return two ? end(true, '', 'Both stacks topped out at once. It’s a tie!') : end(false, 'Draw', 'Both stacks topped out at the same time.');
    if (a.over) return two ? end(true, '', `${names[1]} wins! ${names[0]}’s blocks reached the top.`) : end(false, 'Relaxtay wins', `Your blocks reached the top. You sent Relaxtay ${a.sent} rows.`);
    if (b.over) return end(true, '', two ? `${names[0]} wins! ${names[1]}’s blocks reached the top.` : `Relaxtay’s blocks reached the top! You sent ${a.sent} rows.`, a.score + a.sent * 200); }
  function end(won, title, text, score) { done = true; cancelAnimationFrame(raf); hud(); drawAll(); ctx.status(text);
    if (won) timers.push(setTimeout(() => ctx.win({ text, score }), 800));
    else { ov[0].innerHTML = `<span>${title}</span>`; timers.push(setTimeout(() => ctx.lose({ title, text }), 1100)); } }
  function begin() { if (started) return; started = true; ov.forEach(o => o.innerHTML = ''); lastT = 0; ctx.status(solo ? (GOAL ? `Clear ${GOAL} rows${mode === 'sprint' ? ' as fast as you can' : ''}.` : `Score ${TARGET.toLocaleString()} points in ${fmt(TIME)}.`) : 'Clear 2 or more rows at once to push grey rows under the other side!'); raf = requestAnimationFrame(loop); }
  let counting = false;
  function countdown() { if (counting || started) return; counting = true; let n = 3; const t1 = () => { if (done) return; if (!n) { counting = false; begin(); return; } ov[0].innerHTML = `<span class="big">${n}</span>`; if (N > 1) ov[1].innerHTML = `<span class="big">${n}</span>`; n--; timers.push(setTimeout(t1, 600)); }; t1(); }
  function startCard() { ov[0].innerHTML = `<span>${solo ? 'Tap the board to turn, drag to slide' : vs ? 'Beat Relaxtay: clear rows to send it grey rows' : 'Each player has their own buttons'}</span><button class="bd-go" id="bdGo">Start</button>`;
    $('#bdGo').addEventListener('click', () => (solo ? begin() : countdown())); }
  // ---- buttons (act on finger down; hold to repeat)
  stage.querySelectorAll('.bd-btns').forEach(BT => { const p = +BT.dataset.p;
    BT.addEventListener('pointerdown', e => { const b = e.target.closest('button[data-k]'); if (!b) return; e.preventDefault(); const k = b.dataset.k; b.classList.add('hit');
      try { b.setPointerCapture(e.pointerId); } catch (_) { }
      if (k === 'l' || k === 'r') { act(p, k); st[p] && (st[p].das = { k, t: 0, r: 0, id: e.pointerId }); }
      else if (k === 'd') { if (st[p]) st[p].soft = true; act(p, 'd'); } else act(p, k); });
    const up = e => { const b = e.target.closest('button[data-k]'); if (b) b.classList.remove('hit'); const s = st[p]; if (!s) return; if (s.das && (s.das.id === e.pointerId || e.type === 'pointerleave')) s.das = null; if (b && b.dataset.k === 'd') s.soft = false; };
    BT.addEventListener('pointerup', up); BT.addEventListener('pointercancel', up); BT.addEventListener('lostpointercapture', up);
    BT.addEventListener('click', e => { const b = e.target.closest('button[data-k]'); if (b && e.detail === 0) act(p, b.dataset.k); }); });
  // ---- board gestures: tap = turn, drag sideways = slide, drag down = faster, flick down = drop
  for (let p = 0; p < N; p++) { if (vs && p === 1) continue; const C = cv[p]; let g = null;
    C.addEventListener('pointerdown', e => { e.preventDefault(); g = { x: e.clientX, y: e.clientY, t: performance.now(), sx: e.clientX, sy: e.clientY, moved: false, id: e.pointerId }; try { C.setPointerCapture(e.pointerId); } catch (_) { } });
    C.addEventListener('pointermove', e => { if (!g || e.pointerId !== g.id) return; const k = cell[p], dx = e.clientX - g.x, dy = e.clientY - g.y;
      if (Math.abs(dx) >= k * .9) { act(p, dx > 0 ? 'r' : 'l'); g.x = e.clientX; g.moved = true; }
      if (dy >= k * .9) { act(p, 'd'); g.y = e.clientY; g.moved = true; } });
    C.addEventListener('pointerup', e => { if (!g || e.pointerId !== g.id) return; const dt = performance.now() - g.t, dy = e.clientY - g.sy, dx = e.clientX - g.sx;
      if (dy > 60 && dt < 260 && Math.abs(dy) > Math.abs(dx) * 1.5) act(p, 'hd'); else if (!g.moved && Math.hypot(dx, dy) < 14) { if (!started && solo) { begin(); } else act(p, 'rot'); } g = null; });
    C.addEventListener('pointercancel', () => { g = null; }); }
  const KEYS = two ? { a: [0, 'l'], d: [0, 'r'], w: [0, 'rot'], s: [0, 'd'], f: [0, 'hd'], q: [0, 'hold'], ArrowLeft: [1, 'l'], ArrowRight: [1, 'r'], ArrowUp: [1, 'rot'], ArrowDown: [1, 'd'], Enter: [1, 'hd'], Shift: [1, 'hold'] }
    : { ArrowLeft: [0, 'l'], ArrowRight: [0, 'r'], ArrowUp: [0, 'rot'], x: [0, 'rot'], z: [0, 'ccw'], ArrowDown: [0, 'd'], ' ': [0, 'hd'], c: [0, 'hold'], Shift: [0, 'hold'], a: [0, 'l'], d: [0, 'r'], w: [0, 'rot'], s: [0, 'd'] };
  const kd = e => { const k = KEYS[e.key] || KEYS[e.key.toLowerCase && e.key.toLowerCase()]; if (!k || done) return; e.preventDefault(); if (!started) { if (solo) begin(); return; }
    if (k[1] === 'd') st[k[0]].soft = true; if (!e.repeat || k[1] === 'l' || k[1] === 'r') act(k[0], k[1]); };
  const ku = e => { const k = KEYS[e.key] || KEYS[e.key.toLowerCase && e.key.toLowerCase()]; if (k && k[1] === 'd' && st[k[0]]) st[k[0]].soft = false; };
  document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
  const pauseNow = () => { if (started && !done && !paused) { paused = true; cancelAnimationFrame(raf); raf = 0; ov[0].innerHTML = '<span>Paused</span><button class="bd-go" id="bdRes">Keep playing</button>'; $('#bdRes').addEventListener('click', resume); } };
  const resume = () => { if (!paused) return; paused = false; ov[0].innerHTML = ''; lastT = 0; raf = raf || requestAnimationFrame(loop); };
  const vis = () => { if (document.hidden) pauseNow(); }; document.addEventListener('visibilitychange', vis);
  const onRs = () => fit(); window.addEventListener('resize', onRs);
  reset(); startCard();
  ctx.status(solo ? (GOAL ? `Clear ${GOAL} rows to win.` : `Score ${TARGET.toLocaleString()} points in ${fmt(TIME)}.`) : vs ? 'Battle Relaxtay: the first stack to reach the top loses.' : '2 players: the first stack to reach the top loses.');
  if (two) import('../names.js' + new URL(import.meta.url).search).then(m => { if (done) return; m.players(stage, { game: 'blockdrop', variant: V.id, seats: [{ name: 'Player 1', color: '#017785', label: 'Teal buttons (left)' }, { name: 'Player 2', color: '#0d1517', label: 'Black buttons (right)' }], onNames: n => { names = n; m.paint(stage, n); hud(); } }); }).catch(() => { });
  stage._blockdrop = { get boards() { return boards; }, get started() { return started; }, get done() { return done; }, act, plans: p => plans(boards[p || 0]), begin, beforeFrame: null };
  fit(); requestAnimationFrame(fit);
  return { pause: pauseNow, resume, destroy() { done = true; cancelAnimationFrame(raf); timers.forEach(clearTimeout); window.removeEventListener('resize', onRs); document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); document.removeEventListener('visibilitychange', vis); } };
}

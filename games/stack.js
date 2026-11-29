// Stack Drop: falling pool-tile blocks. Slide and turn them so they fill whole rows; full rows clear.
// Kids (slow, 10 rows), Sprint (20 / 40 rows against the clock), Marathon (gets faster every 10 rows).
// Big on-screen buttons (hold left/right to slide, hold down to drop faster); on the board: tap = turn, drag = slide, flick down = drop.
export const COLS = 10, ROWS = 20, HID = 2;
const SH = { I: [[0, 1], [1, 1], [2, 1], [3, 1]], O: [[1, 0], [2, 0], [1, 1], [2, 1]], T: [[1, 0], [0, 1], [1, 1], [2, 1]], S: [[1, 0], [2, 0], [0, 1], [1, 1]],
  Z: [[0, 0], [1, 0], [1, 1], [2, 1]], J: [[0, 0], [0, 1], [1, 1], [2, 1]], L: [[2, 0], [0, 1], [1, 1], [2, 1]] };
export const COLORS = { I: '#017785', O: '#ffffff', T: '#80c6ce', S: '#01606b', Z: '#b3dde2', J: '#014b54', L: '#d9e2e3' };
const BOX = { I: 4, O: 4, T: 3, S: 3, Z: 3, J: 3, L: 3 };
export function cells(t, r) { const n = BOX[t]; let c = SH[t].map(([x, y]) => [x, y]); if (t === 'O') return c;
  for (let k = 0; k < (r & 3); k++) c = c.map(([x, y]) => [n - 1 - y, x]); return c; }
const KICKS = [[0, 0], [-1, 0], [1, 0], [0, -1], [-2, 0], [2, 0], [-1, -1], [1, -1]];
export function makeGame(seed) {
  let s = seed || (Math.random() * 2147483647) | 0; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  const g = { grid: Array.from({ length: ROWS + HID }, () => Array(COLS).fill(0)), bag: [], rnd, cur: null, next: [], lines: 0, score: 0, over: false, pieces: 0 };
  refill(g); refill(g); g.next = g.bag.splice(0, 3); spawn(g); return g;
}
function refill(g) { const b = Object.keys(SH); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(g.rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } g.bag.push(...b); }
export function fits(g, t, r, x, y) { for (const [cx, cy] of cells(t, r)) { const X = x + cx, Y = y + cy; if (X < 0 || X >= COLS || Y >= ROWS + HID) return false; if (Y >= 0 && g.grid[Y][X]) return false; } return true; }
export function spawn(g) { const t = g.next.shift(); if (g.bag.length < 7) refill(g); g.next.push(g.bag.shift());
  const x = t === 'O' ? 3 : 3, y = t === 'I' ? 0 : 0; g.cur = { t, r: 0, x, y }; g.pieces++;
  if (!fits(g, t, 0, x, y)) { g.over = true; return false; } return true; }
export function move(g, dx) { const c = g.cur; if (fits(g, c.t, c.r, c.x + dx, c.y)) { c.x += dx; return true; } return false; }
export function rotate(g, dir = 1) { const c = g.cur, r = (c.r + dir + 4) & 3; for (const [kx, ky] of KICKS) if (fits(g, c.t, r, c.x + kx, c.y + ky)) { c.r = r; c.x += kx; c.y += ky; return true; } return false; }
export function down(g) { const c = g.cur; if (fits(g, c.t, c.r, c.x, c.y + 1)) { c.y++; return true; } return false; }
export function ghostY(g) { const c = g.cur; let y = c.y; while (fits(g, c.t, c.r, c.x, y + 1)) y++; return y; }
// lock the piece; returns the rows that are full (not yet removed)
export function lock(g) { const c = g.cur; let above = true;
  for (const [cx, cy] of cells(c.t, c.r)) { const Y = c.y + cy; if (Y >= 0) g.grid[Y][c.x + cx] = c.t; if (Y >= HID) above = false; }
  if (above) g.over = true;
  const full = []; g.grid.forEach((row, y) => { if (row.every(v => v)) full.push(y); }); return full; }
export function clear(g, full) { for (const y of full) { g.grid.splice(y, 1); g.grid.unshift(Array(COLS).fill(0)); } g.lines += full.length; }
// test / hint helper: best place for the current piece (classic hole/height heuristic)
export function plan(g) { const c = g.cur; let best = null;
  for (let r = 0; r < 4; r++) { if (c.t === 'O' && r) break;
    for (let x = -2; x < COLS; x++) { if (!fits(g, c.t, r, x, 0) && !fits(g, c.t, r, x, 1)) continue; let y = fits(g, c.t, r, x, 0) ? 0 : 1; while (fits(g, c.t, r, x, y + 1)) y++;
      const G = g.grid.map(row => row.slice()); for (const [cx, cy] of cells(c.t, r)) if (y + cy >= 0) G[y + cy][x + cx] = 1;
      const full = G.filter(row => row.every(v => v)).length; const H = G.filter(row => !row.every(v => v));
      while (H.length < ROWS + HID) H.unshift(Array(COLS).fill(0));
      const hs = []; let holes = 0; for (let X = 0; X < COLS; X++) { let h = 0, seen = false; for (let Y = 0; Y < H.length; Y++) { if (H[Y][X]) { if (!seen) { h = H.length - Y; seen = true; } } else if (seen) holes++; } hs.push(h); }
      const agg = hs.reduce((a, b) => a + b, 0); let bump = 0; for (let X = 1; X < COLS; X++) bump += Math.abs(hs[X] - hs[X - 1]);
      const v = -0.51 * agg + 0.76 * full - 0.36 * holes * 2 - 0.18 * bump - (Math.max(...hs) > 14 ? 5 : 0);
      if (!best || v > best.v) best = { v, r, x }; } }
  return best; }
const MODES = { kids: { goal: 10, ms: () => 1000, timer: false }, s20: { goal: 20, ms: () => 800, timer: true }, s40: { goal: 40, ms: () => 800, timer: true },
  m50: { goal: 50, ms: L => Math.max(90, 1000 * Math.pow(.82, L - 1)), timer: false }, m100: { goal: 100, ms: L => Math.max(70, 900 * Math.pow(.82, L - 1)), timer: false } };
export function mount(stage, ctx) {
  const V = ctx.variant || {}, M = MODES[V.mode || V.id] || MODES.m50, goal = V.goal || M.goal;
  let g = makeGame(), started = false, paused = false, done = false, raf = 0, last = 0, fallAcc = 0, lockT = 0, lockN = 0, soft = false, flash = null, t0 = 0, elapsed = 0; const timers = [];
  const level = () => M.timer || V.id === 'kids' ? 1 : 1 + Math.floor(g.lines / 10);
  const SVG = { l: 'M15 5l-8 7 8 7z', r: 'M9 5l8 7-8 7z', rot: 'M12 4a8 8 0 1 0 8 8h-2.5a5.5 5.5 0 1 1-1.6-3.9L13 11h7V4l-2.3 2.3A8 8 0 0 0 12 4z', d: 'M5 9l7 8 7-8z', hd: 'M5 5l7 7 7-7zM5 12l7 7 7-7z' };
  stage.innerHTML = `<style>
  .sd-wrap{display:flex;flex-direction:column;align-items:center;gap:10px}
  .sd-hud{display:flex;gap:8px;width:min(100%,560px);align-items:stretch}.sd-hud>div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0}.sd-hud b{font-size:18px;color:var(--brand-dd)}.sd-hud small{font-weight:700;color:var(--muted);font-size:12px}
  .sd-hud .nx{flex:0 0 auto;align-items:center;padding:2px 8px;background:#0d1517}.sd-hud .nx small{color:#b3dde2}.sd-hud .nx canvas{width:60px;height:30px;display:block}
  @media (max-width:520px){.sd-hud{gap:6px}.sd-hud>div{padding:6px 8px;gap:4px}.sd-hud b{font-size:16px}.sd-hud .nx small{display:none}.sd-hud .lbl{display:none}}
  .sd-main{display:flex;flex-direction:column;align-items:center;gap:12px;width:100%}
  .sd-board{position:relative}.sd-c{display:block;border-radius:14px;touch-action:none;box-shadow:0 0 0 4px #017785,var(--sh);background:#0d1517}
  .sd-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none}.sd-ov span{background:rgba(255,255,255,.95);color:var(--brand-dd);font-weight:800;border-radius:99px;padding:10px 18px;font-size:15px;box-shadow:0 4px 14px rgba(0,0,0,.25);text-align:center;max-width:86%}
  .sd-pad{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;width:min(100%,560px);touch-action:none;user-select:none;-webkit-user-select:none}
  .sd-pad button{height:68px;border:0;border-radius:16px;background:var(--t100);color:var(--brand-dd);display:flex;align-items:center;justify-content:center;flex-direction:column;gap:2px;touch-action:none;-webkit-tap-highlight-color:transparent;box-shadow:0 3px 0 var(--t200);font-weight:800;font-size:11px;-webkit-touch-callout:none}
  .sd-pad button svg{width:30px;height:30px;pointer-events:none}.sd-pad button span{pointer-events:none}
  .sd-pad button.hit{background:var(--brand);color:#fff;box-shadow:0 1px 0 var(--brand-dd);transform:translateY(2px)}
  @media (orientation:landscape) and (min-width:700px){.sd-main{flex-direction:row;justify-content:center;align-items:center;gap:24px}.sd-pad{grid-template-columns:repeat(2,96px);width:auto}.sd-pad button{height:84px}.sd-pad .hd{grid-column:span 2}}
  </style><div class="sd-wrap"><div class="sd-hud"><div><b id="sdL">0</b><small>/${goal} rows</small></div><div><b id="sdT">${M.timer ? '0:00' : 1}</b><small>${M.timer ? 'time' : 'speed'}</small></div><div><b id="sdS">0</b><small class="lbl">score</small></div><div class="nx"><small>next</small><canvas id="sdN"></canvas></div></div>
  <div class="sd-main"><div class="sd-board" id="sdB"><canvas class="sd-c" id="sdC" aria-label="Stack Drop board. Tap to turn, drag to slide, flick down to drop."></canvas><div class="sd-ov" id="sdO"><span>Tap a button or the board to start</span></div></div>
  <div class="sd-pad" id="sdP">${[['l', 'Left'], ['rot', 'Turn'], ['r', 'Right'], ['d', 'Down'], ['hd', 'Drop']].map(([k, n]) => `<button class="${k}" data-k="${k}" aria-label="${n}"><svg viewBox="0 0 24 24"><path d="${SVG[k]}" fill="currentColor"/></svg><span>${n}</span></button>`).join('')}</div></div></div>`;
  const LOGO = new Image(); LOGO.onload = () => draw(); LOGO.src = '/play-preview/img/logo-light.png';
  const C = stage.querySelector('#sdC'), X = C.getContext('2d'), NC = stage.querySelector('#sdN'), NX = NC.getContext('2d'), OV = stage.querySelector('#sdO'), PAD = stage.querySelector('#sdP');
  let cell = 24, Wd = 240, Hd = 480; const NW = 60; const dpr = Math.min(2, window.devicePixelRatio || 1);
  function size() {
    const land = matchMedia('(orientation:landscape) and (min-width:700px)').matches, top = stage.getBoundingClientRect().top + (window.scrollY || 0);
    const hud = stage.querySelector('.sd-hud').offsetHeight, padH = land ? 0 : PAD.offsetHeight + 12;
    const tb = document.querySelector('.tabbar'), tbH = tb && getComputedStyle(tb).display !== 'none' && getComputedStyle(tb).position === 'fixed' ? tb.offsetHeight : 0;
    const availH = Math.max(280, window.innerHeight - tbH - Math.min(top, 320) - hud - padH - 30), availW = (stage.clientWidth || 360) - (land ? 240 : 0);
    cell = Math.max(14, Math.floor(Math.min(availH / ROWS, availW / COLS, 40))); Wd = cell * COLS; Hd = cell * ROWS;
    C.style.width = Wd + 'px'; C.style.height = Hd + 'px'; C.width = Wd * dpr; C.height = Hd * dpr; X.setTransform(dpr, 0, 0, dpr, 0, 0);
    NC.width = NW * dpr; NC.height = 30 * dpr; NX.setTransform(dpr, 0, 0, dpr, 0, 0); draw(); }
  function tile(ctx2, x, y, s, col, a = 1) { ctx2.globalAlpha = a; const r = Math.max(2, s * .18); ctx2.fillStyle = col; ctx2.beginPath(); ctx2.roundRect ? ctx2.roundRect(x + 1, y + 1, s - 2, s - 2, r) : ctx2.rect(x + 1, y + 1, s - 2, s - 2); ctx2.fill();
    ctx2.strokeStyle = 'rgba(255,255,255,.45)'; ctx2.lineWidth = 1; ctx2.stroke(); ctx2.fillStyle = 'rgba(255,255,255,.3)'; ctx2.fillRect(x + s * .18, y + s * .14, s * .5, s * .12); ctx2.fillStyle = 'rgba(0,0,0,.14)'; ctx2.fillRect(x + 2, y + s * .78, s - 4, s * .14); ctx2.globalAlpha = 1; }
  function draw() {
    X.clearRect(0, 0, Wd, Hd); const bg = X.createLinearGradient(0, 0, 0, Hd); bg.addColorStop(0, '#0d1517'); bg.addColorStop(1, '#0d1517'); X.fillStyle = bg; X.fillRect(0, 0, Wd, Hd);
    if (LOGO.complete && LOGO.naturalWidth) { const lw = Wd * .62, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.globalAlpha = .16; X.drawImage(LOGO, (Wd - lw) / 2, Hd * .42, lw, lh); X.globalAlpha = 1; }
    X.strokeStyle = 'rgba(1,119,133,.22)'; X.lineWidth = 1; for (let i = 1; i < COLS; i++) { X.beginPath(); X.moveTo(i * cell + .5, 0); X.lineTo(i * cell + .5, Hd); X.stroke(); } for (let j = 1; j < ROWS; j++) { X.beginPath(); X.moveTo(0, j * cell + .5); X.lineTo(Wd, j * cell + .5); X.stroke(); }
    for (let y = HID; y < ROWS + HID; y++) for (let x = 0; x < COLS; x++) { const v = g.grid[y][x]; if (v) tile(X, x * cell, (y - HID) * cell, cell, flash && flash.rows.includes(y) ? '#ffffff' : COLORS[v]); }
    if (g.cur && !done && !flash) { const c = g.cur, gy = ghostY(g); for (const [cx, cy] of cells(c.t, c.r)) { const yy = gy + cy - HID; if (yy >= 0) { X.strokeStyle = c.t === 'J' || c.t === 'S' ? '#80c6ce' : COLORS[c.t]; X.globalAlpha = .6; X.lineWidth = 2; X.strokeRect(( c.x + cx) * cell + 3, yy * cell + 3, cell - 6, cell - 6); X.globalAlpha = 1; } }
      for (const [cx, cy] of cells(c.t, c.r)) { const yy = c.y + cy - HID; if (yy >= 0) tile(X, (c.x + cx) * cell, yy * cell, cell, COLORS[c.t]); } }
    // next piece
    NX.clearRect(0, 0, NW, 30); const t = g.next[0], cs = cells(t, 0), s = 9, minx = Math.min(...cs.map(a => a[0])), maxx = Math.max(...cs.map(a => a[0])), miny = Math.min(...cs.map(a => a[1])), maxy = Math.max(...cs.map(a => a[1]));
    const ox = (NW - (maxx - minx + 1) * s) / 2 - minx * s, oy = (30 - (maxy - miny + 1) * s) / 2 - miny * s; cs.forEach(([x, y]) => tile(NX, ox + x * s, oy + y * s, s, COLORS[t]));
  }
  const fmtT = ms => { const s = Math.floor(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  function hud() { stage.querySelector('#sdL').textContent = Math.min(g.lines, goal); stage.querySelector('#sdS').textContent = g.score.toLocaleString(); if (!M.timer) stage.querySelector('#sdT').textContent = level(); }
  function landed() { return !fits(g, g.cur.t, g.cur.r, g.cur.x, g.cur.y + 1); }
  function settle() { const full = lock(g); lockT = 0; lockN = 0;
    if (full.length) { g.score += [0, 100, 300, 500, 800][full.length] * level(); flash = { rows: full, t: 0 }; draw(); return; }
    after(); }
  function after() { hud(); if (g.lines >= goal) return finish(true); if (g.over || !spawn(g)) return finish(false); draw(); }
  function finish(won) { done = true; cancelAnimationFrame(raf); draw(); const tm = fmtT(elapsed);
    if (won) { ctx.status(M.timer ? `${goal} rows in ${tm}!` : `${goal} rows cleared!`); timers.push(setTimeout(() => ctx.win({ text: M.timer ? `You cleared ${goal} rows in ${tm}.` : `You cleared ${goal} rows with ${g.score.toLocaleString()} points.`, score: M.timer ? Math.max(1, 6000 - Math.floor(elapsed / 100)) : g.score }), 700)); }
    else { ctx.status('The stack reached the top.'); OV.innerHTML = '<span>The stack reached the top</span>'; OV.style.display = ''; timers.push(setTimeout(() => ctx.lose({ title: 'Stacked up', text: `The blocks reached the top after ${g.lines} of ${goal} rows. Try again?` }), 900)); } }
  function act(k) { if (done || flash) return; if (!started) return begin(); if (paused) { paused = false; OV.style.display = 'none'; last = 0; kick(); return; }
    const was = landed(); let ok = false;
    if (k === 'l') ok = move(g, -1); else if (k === 'r') ok = move(g, 1); else if (k === 'rot') ok = rotate(g, 1); else if (k === 'ccw') ok = rotate(g, -1);
    else if (k === 'd') { if (down(g)) { g.score += 1; fallAcc = 0; } else if (landed()) { settle(); } }
    else if (k === 'hd') { const gy = ghostY(g); g.score += 2 * (gy - g.cur.y); g.cur.y = gy; settle(); hud(); return; }
    if (ok && was && lockN < 15) { lockT = 0; lockN++; } draw(); }
  function begin() { started = true; OV.style.display = 'none'; t0 = performance.now(); last = 0; ctx.status(M.timer ? `Clear ${goal} rows as fast as you can.` : `Clear ${goal} rows. Fill a whole row to clear it.`); kick(); }
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
  function loop(t) { raf = 0; if (done || paused || !started) return; const dt = Math.min(100, last ? t - last : 16); last = t; elapsed += dt;
    if (M.timer) stage.querySelector('#sdT').textContent = fmtT(elapsed);
    if (flash) { flash.t += dt; if (flash.t > 180) { clear(g, flash.rows); flash = null; after(); } draw(); if (!done) kick(); return; }
    held.forEach(h => { h.t += dt; if (h.t >= h.next) { h.next += h.k === 'd' ? 35 : 55; act(h.k); } });
    const ms = soft ? Math.min(35, M.ms(level())) : M.ms(level());
    if (landed()) { lockT += dt; if (lockT >= 500) settle(); } else { lockT = 0; fallAcc += dt; while (fallAcc >= ms && !landed()) { fallAcc -= ms; down(g); if (soft) g.score += 1; } if (landed()) fallAcc = 0; }
    draw(); if (!done) kick(); }
  // buttons: act on the first touch; hold to repeat
  const held = new Map();
  PAD.addEventListener('pointerdown', e => { const b = e.target.closest('button[data-k]'); if (!b) return; e.preventDefault(); const k = b.dataset.k; b.classList.add('hit'); try { b.setPointerCapture(e.pointerId); } catch (_) { }
    if (!started) { begin(); return; }
    act(k); if (k === 'l' || k === 'r' || k === 'd') held.set(e.pointerId, { k, t: 0, next: k === 'd' ? 120 : 170, b }); if (k === 'd') soft = true; });
  const up = e => { const h = held.get(e.pointerId); if (h) { held.delete(e.pointerId); if (h.k === 'd') soft = [...held.values()].some(x => x.k === 'd'); } PAD.querySelectorAll('.hit').forEach(x => x.classList.remove('hit')); };
  PAD.addEventListener('pointerup', up); PAD.addEventListener('pointercancel', up); PAD.addEventListener('lostpointercapture', up);
  PAD.addEventListener('contextmenu', e => e.preventDefault());
  PAD.addEventListener('click', e => { const b = e.target.closest('button[data-k]'); if (b && e.detail === 0) act(b.dataset.k); });
  // board gestures
  let gs = null;
  C.addEventListener('pointerdown', e => { e.preventDefault(); if (!started) { begin(); return; } gs = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId, moved: false, sx: e.clientX, sy: e.clientY }; try { C.setPointerCapture(e.pointerId); } catch (_) { } });
  C.addEventListener('pointermove', e => { if (!gs || e.pointerId !== gs.id || done) return; const sc = C.getBoundingClientRect().width / Wd, step = cell * sc;
    while (e.clientX - gs.x >= step) { act('r'); gs.x += step; gs.moved = true; } while (gs.x - e.clientX >= step) { act('l'); gs.x -= step; gs.moved = true; }
    while (e.clientY - gs.y >= step * 1.2 && Math.abs(e.clientY - gs.sy) > Math.abs(e.clientX - gs.sx)) { act('d'); gs.y += step * 1.2; gs.moved = true; } });
  C.addEventListener('pointerup', e => { if (!gs || e.pointerId !== gs.id) return; const s = gs; gs = null; const dt = performance.now() - s.t, dy = e.clientY - s.sy, dx = e.clientX - s.sx;
    if (dy > 60 && dy > Math.abs(dx) * 1.5 && dt < 260) { act('hd'); return; } if (!s.moved && Math.hypot(dx, dy) < 12) act('rot'); });
  C.addEventListener('pointercancel', () => { gs = null; });
  const KEYS = { ArrowLeft: 'l', ArrowRight: 'r', ArrowDown: 'd', ArrowUp: 'rot', x: 'rot', X: 'rot', z: 'ccw', Z: 'ccw', ' ': 'hd' };
  const key = e => { const k = KEYS[e.key]; if (!k || done) return; e.preventDefault(); if (!started) return begin(); act(k); };
  document.addEventListener('keydown', key);
  const vis = () => { if (document.hidden && started && !done) { paused = true; OV.innerHTML = '<span>Paused · tap a button to keep going</span>'; OV.style.display = ''; } };
  document.addEventListener('visibilitychange', vis);
  const RO = window.ResizeObserver ? new ResizeObserver(() => size()) : null; if (RO) RO.observe(stage);
  ctx.status(`Clear ${goal} rows${M.timer ? ' as fast as you can' : ''}. Tap a button or the board to start.`);
  stage._stack = { get g() { return g; }, get started() { return started; }, get done() { return done; }, plan: () => plan(g), get busy() { return !!flash; } };
  size(); requestAnimationFrame(size);
  return { destroy() { done = true; cancelAnimationFrame(raf); timers.forEach(clearTimeout); if (RO) RO.disconnect(); document.removeEventListener('keydown', key); document.removeEventListener('visibilitychange', vis); } };
}

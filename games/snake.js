// Snake (Relaxtay Play, Nov 8 2026, worker ngd): the classic snake on a night-garden board. Eat the sun fruit to grow,
// don't hit a wall or yourself. Modes: classic, no walls, villa maze, fast, vs Relaxtay (its own snake races you for fruit)
// and 2 players on one screen (each with their own arrow pad). Engine is exported for tests: stage._snake.
export const PACE = { slow: 175, normal: 130, fast: 88 };
const DIR = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const OPP = { up: 'down', down: 'up', left: 'right', right: 'left' };
const K = (x, y) => x * 64 + y;
// villa floor-plan walls for the maze mode (on a 20x20 board)
export function mazeWalls(N) {
  const w = [], add = (x0, y0, x1, y1) => { for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) w.push([x, y]); };
  const q = Math.floor(N / 4), h = Math.floor(N / 2);
  add(q, q, h - 2, q); add(h + 1, q, N - q - 1, q);            // top walls with a door in the middle
  add(q, N - q - 1, h - 2, N - q - 1); add(h + 1, N - q - 1, N - q - 1, N - q - 1);
  add(q, q + 1, q, h - 2); add(q, h + 1, q, N - q - 2);          // left wall with a door
  add(N - q - 1, q + 1, N - q - 1, h - 2); add(N - q - 1, h + 1, N - q - 1, N - q - 2);
  add(h - 1, h - 1, h, h);                                         // the hot tub in the middle
  return w;
}
export function makeGame(o, rnd = Math.random) {
  const N = o.n || 18, g = { N, wrap: !!o.wrap, walls: new Set(), snakes: [], fruit: null, ticks: 0, over: false, rnd, target: o.target || 20 };
  if (o.maze) for (const [x, y] of mazeWalls(N)) g.walls.add(K(x, y));
  const mk = (x, y, dir, who) => { const [dx, dy] = DIR[dir], body = []; for (let i = 0; i < 3; i++) body.push([x - dx * i, y - dy * i]); return { body, dir, queue: [], eaten: 0, dead: null, who, grow: 0 }; };
  if (o.players === 2) { g.snakes.push(mk(3, 3, 'right', 0)); g.snakes.push(mk(N - 4, N - 4, 'left', 1)); }
  else { const m = Math.floor(N / 2); g.snakes.push(mk(m - 1 - (o.maze ? 0 : 0), o.maze ? 2 : m, 'right', 0)); if (o.maze) g.snakes[0].body = [[5, 2], [4, 2], [3, 2]]; }
  g.fruit = spawn(g); return g;
}
export function occupied(g) { const s = new Set(g.walls); for (const sn of g.snakes) if (!sn.dead) for (const [x, y] of sn.body) s.add(K(x, y)); return s; }
export function spawn(g) { const occ = occupied(g), free = [];
  for (let x = 0; x < g.N; x++) for (let y = 0; y < g.N; y++) if (!occ.has(K(x, y))) { let near = false; for (const sn of g.snakes) { const [hx, hy] = sn.body[0]; if (Math.abs(hx - x) + Math.abs(hy - y) < 2) near = true; } if (!near) free.push([x, y]); }
  return free.length ? free[Math.floor(g.rnd() * free.length)] : null; }
export function turn(sn, d) { const last = sn.queue.length ? sn.queue[sn.queue.length - 1] : sn.dir; if (d === last || d === OPP[last] || sn.queue.length >= 3) return false; sn.queue.push(d); return true; }
function nextHead(g, sn, d) { const [dx, dy] = DIR[d], [hx, hy] = sn.body[0]; let nx = hx + dx, ny = hy + dy;
  if (nx < 0 || ny < 0 || nx >= g.N || ny >= g.N) { if (!g.wrap) return null; nx = (nx + g.N) % g.N; ny = (ny + g.N) % g.N; } return [nx, ny]; }
// one tick for every live snake at once; returns events [{who, what}]
export function step(g) {
  const ev = [], live = g.snakes.filter(s => !s.dead);
  for (const s of live) { if (s.queue.length) s.dir = s.queue.shift(); s.nh = nextHead(g, s, s.dir); s.eats = !!(s.nh && g.fruit && s.nh[0] === g.fruit[0] && s.nh[1] === g.fruit[1]); }
  // cells that are solid this tick: walls + bodies, minus tails that move away
  const solid = new Set(g.walls);
  for (const s of live) { const n = s.body.length - (s.eats || s.grow > 0 ? 0 : 1); for (let i = 0; i < n; i++) solid.add(K(s.body[i][0], s.body[i][1])); }
  for (const s of g.snakes) if (s.dead) for (const [x, y] of s.body) solid.add(K(x, y));
  for (const s of live) { if (!s.nh) { s.dead = 'wall'; continue; } if (solid.has(K(s.nh[0], s.nh[1]))) s.dead = g.walls.has(K(s.nh[0], s.nh[1])) ? 'wall' : 'body'; }
  if (live.length === 2) { const [a, b] = live; if (a.nh && b.nh) {
    if (a.nh[0] === b.nh[0] && a.nh[1] === b.nh[1]) { a.dead = b.dead = 'head'; }
    else if (a.nh[0] === b.body[0][0] && a.nh[1] === b.body[0][1] && b.nh[0] === a.body[0][0] && b.nh[1] === a.body[0][1]) { a.dead = b.dead = 'head'; } } }
  let ate = false;
  for (const s of live) { if (s.dead) { ev.push({ who: s.who, what: 'dead', why: s.dead }); continue; }
    s.body.unshift(s.nh); s.since = (s.since || 0) + 1; if (s.eats) { s.since = 0; s.eaten++; ate = true; ev.push({ who: s.who, what: 'eat' }); } else if (s.grow > 0) s.grow--; else s.body.pop(); }
  if (ate) g.fruit = spawn(g);
  g.ticks++; return ev;
}
// ---- Relaxtay's snake brain: shortest safe path to the fruit, else the roomiest move
function flood(g, start, block, limit) { const seen = new Set([K(start[0], start[1])]), q = [start]; let n = 0;
  while (q.length && n < limit) { const [x, y] = q.shift(); n++; for (const d in DIR) { let nx = x + DIR[d][0], ny = y + DIR[d][1];
    if (nx < 0 || ny < 0 || nx >= g.N || ny >= g.N) { if (!g.wrap) continue; nx = (nx + g.N) % g.N; ny = (ny + g.N) % g.N; }
    const k = K(nx, ny); if (seen.has(k) || block.has(k)) continue; seen.add(k); q.push([nx, ny]); } } return n; }
export function aiMove(g, sn, level) {
  const block = occupied(g), tail = sn.body[sn.body.length - 1]; block.delete(K(tail[0], tail[1]));
  // don't step next to the other snake's head (it could move there too)
  const danger = new Set(); for (const o of g.snakes) if (o !== sn && !o.dead) for (const d in DIR) { const h = nextHead(g, o, d); if (h) danger.add(K(h[0], h[1])); }
  const cur = sn.queue.length ? sn.queue[sn.queue.length - 1] : sn.dir;
  const opts = Object.keys(DIR).filter(d => d !== OPP[cur]).map(d => ({ d, h: nextHead(g, sn, d) })).filter(o => o.h && !block.has(K(o.h[0], o.h[1])));
  if (!opts.length) return cur;
  for (const o of opts) { const b2 = new Set(block); b2.add(K(sn.body[0][0], sn.body[0][1])); o.room = flood(g, o.h, b2, sn.body.length * 2 + 8); o.risk = (sn.since || 0) < 30 && danger.has(K(o.h[0], o.h[1])) ? 1 : 0; }
  const need = sn.body.length + 2, safe = opts.filter(o => o.room >= Math.min(need, 40) && !o.risk);
  const pool = safe.length ? safe : opts.slice().sort((a, b) => (a.risk - b.risk) || (b.room - a.room));
  if (!g.fruit) return pool[0].d;
  if (level === 'easy') { // greedy toward the fruit with a little wandering
    if (g.rnd() < 0.18) return pool[Math.floor(g.rnd() * pool.length)].d;
    const dist = h => Math.abs(h[0] - g.fruit[0]) + Math.abs(h[1] - g.fruit[1]); return pool.slice().sort((a, b) => dist(a.h) - dist(b.h))[0].d; }
  // BFS to the fruit
  const start = sn.body[0], prev = new Map([[K(start[0], start[1]), null]]), q = [start]; let found = null;
  while (q.length) { const p = q.shift(); if (p[0] === g.fruit[0] && p[1] === g.fruit[1]) { found = p; break; }
    for (const d in DIR) { let nx = p[0] + DIR[d][0], ny = p[1] + DIR[d][1]; if (nx < 0 || ny < 0 || nx >= g.N || ny >= g.N) { if (!g.wrap) continue; nx = (nx + g.N) % g.N; ny = (ny + g.N) % g.N; }
      const k = K(nx, ny); if (prev.has(k) || block.has(k)) continue; prev.set(k, [p, d]); q.push([nx, ny]); } }
  if (found) { let p = found, first = null; while (prev.get(K(p[0], p[1]))) { const [pp, d] = prev.get(K(p[0], p[1])); first = d; p = pp; }
    if (first && pool.some(o => o.d === first)) return first; }
  return pool.slice().sort((a, b) => b.room - a.room)[0].d;
}
export function mount(stage, ctx) {
  const V = ctx.variant || {}, mode = V.mode || 'classic', two = mode === 'two', vs = mode === 'vs' || mode === 'vshard';
  const opts = { n: V.n || (two || vs ? 20 : (mode === 'maze' ? 20 : 18)), wrap: !!V.wrap, maze: mode === 'maze', target: V.target || 20, players: two || vs ? 2 : 1 };
  let g = makeGame(opts), started = false, paused = false, done = false, raf = 0, acc = 0, lastT = 0, pace = PACE[V.speed || 'normal'];
  const timers = [], best = +localStorage.getItem('rp:snake:best:' + (V.id || mode)) || 0;
  let names = two ? ['Teal', 'White'] : ['You', 'Relaxtay'];
  const pad = (id, cls, lab) => `<div class="sn-pad ${cls}" id="${id}" aria-label="${lab}">${[['u', 'up', 'M12 5l-7 8h14z'], ['l', 'left', 'M5 12l8-7v14z'], ['r', 'right', 'M19 12l-8-7v14z'], ['d', 'down', 'M12 19l-7-8h14z']].map(([c, d, p]) => `<button class="${c}" data-d="${d}" aria-label="${d}"><svg viewBox="0 0 24 24"><path d="${p}" fill="currentColor"/></svg></button>`).join('')}</div>`;
  stage.innerHTML = `<style>
  .sn-wrap{display:flex;flex-direction:column;align-items:center;gap:10px}
  .sn-hud{display:flex;gap:8px;width:min(100%,640px)}.sn-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:center;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}.sn-hud b{font-size:18px;color:var(--brand-dd)}.sn-hud small{font-weight:700;color:var(--muted);font-size:12px;overflow:hidden;text-overflow:ellipsis}
  .sn-hud i{width:12px;height:12px;border-radius:50%;flex:none;border:2px solid #0d1517}
  .sn-main{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%}
  .sn-board{position:relative;width:min(100%,640px);min-width:240px;aspect-ratio:1}
  .sn-c{display:block;width:100%;height:100%;border-radius:20px;touch-action:none;box-shadow:var(--sh);background:#0d1517}
  .sn-ov{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;pointer-events:none;text-align:center;padding:16px}
  .sn-ov span{background:rgba(255,255,255,.95);color:#0d1517;font-weight:800;border-radius:99px;padding:10px 18px;font-size:15px;box-shadow:0 4px 14px rgba(0,0,0,.25);max-width:86%}
  .sn-ov .big{font-family:Gilda,Georgia,serif;font-size:64px;color:#fff;background:none;box-shadow:none;padding:0}
  .sn-go{pointer-events:auto;border:0;border-radius:99px;background:var(--brand);color:#fff;font:800 18px Manrope,system-ui,sans-serif;padding:14px 34px;box-shadow:0 6px 18px rgba(1,119,133,.45)}
  .sn-pads{display:flex;justify-content:center;gap:18px;width:min(100%,640px)}
  .sn-pad{display:grid;grid-template-columns:repeat(3,64px);grid-template-rows:repeat(3,52px);gap:6px;touch-action:none}
  .sn-pad button{border:0;border-radius:16px;background:var(--t100);color:var(--brand-dd);display:flex;align-items:center;justify-content:center;touch-action:none;-webkit-tap-highlight-color:transparent;box-shadow:0 3px 0 var(--t200)}
  .sn-pad.p2 button{background:#0d1517;color:#fff;box-shadow:0 3px 0 #2a3537}
  .sn-pad button.hit{background:var(--brand);color:#fff;transform:translateY(2px);box-shadow:0 1px 0 var(--brand-dd)}
  .sn-pad svg{width:26px;height:26px;pointer-events:none}
  .sn-pad .u{grid-area:1/2}.sn-pad .l{grid-area:2/1}.sn-pad .r{grid-area:2/3}.sn-pad .d{grid-area:3/2}
  .sn-two .sn-pad{grid-template-columns:repeat(3,48px);grid-template-rows:repeat(3,42px);gap:4px}
  @media (max-width:600px){.sn-wrap:not(.sn-two) .sn-pad{grid-template-columns:repeat(4,1fr);grid-template-rows:56px;width:min(100%,380px)}.sn-wrap:not(.sn-two) .sn-pad button{grid-area:auto!important}.sn-wrap:not(.sn-two) .sn-pad .l{order:1}.sn-wrap:not(.sn-two) .sn-pad .u{order:2}.sn-wrap:not(.sn-two) .sn-pad .d{order:3}.sn-wrap:not(.sn-two) .sn-pad .r{order:4}
    .sn-two .sn-pads{justify-content:space-between}}
  @media (orientation:landscape) and (min-width:700px){.sn-main{flex-direction:row;justify-content:center;align-items:center;gap:24px}.sn-wrap:not(.sn-two) .sn-pads{width:auto}
    .sn-two .sn-main{gap:16px}.sn-two .sn-pads{display:contents}.sn-two .sn-pad.p1{order:-1}}
  </style><div class="sn-wrap${two ? ' sn-two' : ''}"><div class="sn-hud" id="snH"></div>
  <div class="sn-main"><div class="sn-board"><canvas class="sn-c" id="snC" aria-label="Snake board. Swipe to steer."></canvas><div class="sn-ov" id="snO"></div></div>
  <div class="sn-pads">${two ? pad('snP1', 'p1', 'Teal snake arrows') + pad('snP2', 'p2', 'White snake arrows') : pad('snP1', 'p1', 'Arrows')}</div></div></div>`;
  const C = stage.querySelector('#snC'), X = C.getContext('2d'), OV = stage.querySelector('#snO'), HUD = stage.querySelector('#snH'), BOARD = stage.querySelector('.sn-board'), MAIN = stage.querySelector('.sn-main'), PADS = stage.querySelector('.sn-pads');
  const COL = [{ a: '#1fb3c2', b: '#017785', eye: '#fff' }, two ? { a: '#ffffff', b: '#b3dde2', eye: '#0d1517' } : { a: '#ffffff', b: '#80c6ce', eye: '#0d1517' }];
  function hud() { const s = g.snakes;
    if (s.length === 1) HUD.innerHTML = `<div><b>${s[0].eaten}</b><small>/ ${g.target} fruit</small></div><div><b>${s[0].body.length}</b><small>long</small></div><div><b>${Math.max(best, s[0].eaten)}</b><small>best</small></div>`;
    else HUD.innerHTML = s.map((sn, i) => `<div${two ? ` data-pname="${i}"` : ''}><i style="background:${COL[i].a}"></i><b>${sn.eaten}</b><small>${two ? `<span class="nm-t">${names[i]}</span>` : names[i]} · first to ${g.target}</small></div>`).join(''); }
  function fit() { const land = matchMedia('(orientation:landscape) and (min-width:700px)').matches, top = MAIN.getBoundingClientRect().top + (window.scrollY || 0);
    const tb = document.querySelector('.tabbar'), tbH = tb && getComputedStyle(tb).display !== 'none' && getComputedStyle(tb).position === 'fixed' ? tb.offsetHeight : 0;
    const padH = land ? 0 : PADS.offsetHeight + 10, availH = window.innerHeight - tbH - Math.min(top, 380) - padH - 14, availW = (MAIN.clientWidth || 360) - (land ? PADS.offsetWidth + 30 : 0);
    BOARD.style.width = Math.max(230, Math.floor(Math.min(availW, 640, availH))) + 'px'; }
  let S = 0, cell = 0, PAD = 0;
  function size() { const r = C.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1); S = Math.max(200, Math.round(r.width)); C.width = S * dpr; C.height = S * dpr; X.setTransform(dpr, 0, 0, dpr, 0, 0); PAD = S * .03; cell = (S - PAD * 2) / g.N; draw(); }
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(C);
  const onRs = () => fit(); window.addEventListener('resize', onRs);
  const LOGO = new Image(); LOGO.onload = () => draw(); LOGO.src = '/play-preview/img/logo-white.png';
  function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
  const P = ([x, y]) => [PAD + (x + .5) * cell, PAD + (y + .5) * cell];
  function draw() {
    if (!S) return; X.clearRect(0, 0, S, S);
    X.fillStyle = '#0d1517'; rr(0, 0, S, S, 20); X.fill();
    for (let x = 0; x < g.N; x++) for (let y = 0; y < g.N; y++) { X.fillStyle = (x + y) % 2 ? '#122326' : '#0f1d20'; X.fillRect(PAD + x * cell, PAD + y * cell, cell + .5, cell + .5); }
    if (!g.wrap) { X.lineWidth = 2; X.strokeStyle = '#017785'; rr(PAD - 1, PAD - 1, S - PAD * 2 + 2, S - PAD * 2 + 2, 6); X.stroke(); }
    else { X.setLineDash([4, 6]); X.lineWidth = 1.5; X.strokeStyle = 'rgba(128,198,206,.55)'; rr(PAD - 1, PAD - 1, S - PAD * 2 + 2, S - PAD * 2 + 2, 6); X.stroke(); X.setLineDash([]); }
    if (LOGO.complete && LOGO.naturalWidth) { const lw = (S - PAD * 2) * .4, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.globalAlpha = .07; X.drawImage(LOGO, (S - lw) / 2, (S - lh) / 2, lw, lh); X.globalAlpha = 1; }
    for (const k of g.walls) { const x = Math.floor(k / 64), y = k % 64; X.fillStyle = '#e9f3f4'; rr(PAD + x * cell + 1, PAD + y * cell + 1, cell - 2, cell - 2, cell * .18); X.fill(); X.fillStyle = 'rgba(1,119,133,.35)'; X.fillRect(PAD + x * cell + 1, PAD + (y + 1) * cell - cell * .22, cell - 2, cell * .2); }
    if (g.walls.size) { const m = Math.floor(g.N / 2); X.fillStyle = '#1fb3c2'; rr(PAD + (m - 1) * cell + 3, PAD + (m - 1) * cell + 3, cell * 2 - 6, cell * 2 - 6, cell * .5); X.fill(); }
    if (g.fruit) { const [fx, fy] = P(g.fruit), r = cell * .38, bob = Math.sin(g.ticks * .5) * cell * .03;
      X.fillStyle = 'rgba(242,169,59,.18)'; X.beginPath(); X.arc(fx, fy, r * 1.7, 0, 7); X.fill();
      const fg = X.createRadialGradient(fx - r * .3, fy - r * .35 + bob, r * .1, fx, fy + bob, r); fg.addColorStop(0, '#ffd27a'); fg.addColorStop(1, '#e8902a'); X.fillStyle = fg; X.beginPath(); X.arc(fx, fy + bob, r, 0, 7); X.fill();
      X.fillStyle = '#2fa36b'; X.beginPath(); X.ellipse(fx + r * .35, fy - r * .95 + bob, r * .38, r * .16, -.6, 0, 7); X.fill(); }
    g.snakes.forEach((sn, i) => drawSnake(sn, COL[i]));
  }
  function drawSnake(sn, c) { const b = sn.body; X.globalAlpha = sn.dead ? .45 : 1;
    for (let i = b.length - 1; i >= 0; i--) { const [x, y] = P(b[i]), nxt = b[i - 1], t = i / Math.max(1, b.length - 1);
      const w = cell * (.82 - t * .22);
      if (nxt && Math.abs(nxt[0] - b[i][0]) + Math.abs(nxt[1] - b[i][1]) === 1) { const [x2, y2] = P(nxt); X.strokeStyle = i % 2 ? c.a : c.b; X.lineWidth = w; X.lineCap = 'round'; X.beginPath(); X.moveTo(x, y); X.lineTo(x2, y2); X.stroke(); }
      X.fillStyle = i % 2 ? c.a : c.b; X.beginPath(); X.arc(x, y, w / 2, 0, 7); X.fill(); }
    const [hx, hy] = P(b[0]), [dx, dy] = DIR[sn.dir]; X.fillStyle = c.a; X.beginPath(); X.arc(hx, hy, cell * .46, 0, 7); X.fill();
    for (const s of [-1, 1]) { const ex = hx + dx * cell * .16 - dy * s * cell * .2, ey = hy + dy * cell * .16 + dx * s * cell * .2; X.fillStyle = c.eye; X.beginPath(); X.arc(ex, ey, cell * .12, 0, 7); X.fill(); X.fillStyle = c.eye === '#fff' ? '#0d1517' : '#ffffff'; X.beginPath(); X.arc(ex + dx * cell * .04, ey + dy * cell * .04, cell * .055, 0, 7); X.fill(); }
    if (!sn.dead && g.ticks % 8 < 3) { X.strokeStyle = '#ff5a5f'; X.lineWidth = Math.max(1.5, cell * .07); X.beginPath(); X.moveTo(hx + dx * cell * .45, hy + dy * cell * .45); X.lineTo(hx + dx * cell * .7, hy + dy * cell * .7); X.stroke(); }
    X.globalAlpha = 1; }
  const msg = (h) => { OV.innerHTML = h; OV.style.display = h ? '' : 'none'; };
  function finish(won, text, title) { done = true; cancelAnimationFrame(raf); draw();
    const me = g.snakes[0]; if (!two && me.eaten > best) localStorage.setItem('rp:snake:best:' + (V.id || mode), me.eaten);
    if (won) { ctx.status(text); timers.push(setTimeout(() => ctx.win({ text, score: me.eaten * 10 }), 700)); }
    else { ctx.status(text); msg(`<span>${title}</span>`); timers.push(setTimeout(() => ctx.lose({ title, text }), 1000)); } }
  function tick() {
    if (stage._snake.beforeTick) try { stage._snake.beforeTick(); } catch (e) { }
    if (vs) { const ai = g.snakes[1]; if (!ai.dead) { const d = aiMove(g, ai, mode === 'vshard' ? 'hard' : 'easy'); if (d !== ai.dir) { ai.queue = []; turn(ai, d); } } }
    const ev = step(g); hud();
    const [a, b] = g.snakes;
    if (g.snakes.length === 1) { if (a.dead) return finish(false, a.dead === 'wall' ? `Bonk! The snake hit the wall after ${a.eaten} fruit.` : `Oops! The snake bit its own tail after ${a.eaten} fruit.`, 'Game over');
      if (a.eaten >= g.target || !g.fruit) return finish(true, `${g.target} fruit! Your snake grew to ${a.body.length} long.`);
      if (ev.some(e => e.what === 'eat')) pace = Math.max(PACE[V.speed || 'normal'] * .72, pace - 1.6); return; }
    const winA = a.eaten >= g.target, winB = b.eaten >= g.target;
    if (a.dead && b.dead) return two ? finish(true, a.body.length === b.body.length ? 'Both snakes crashed. It’s a tie!' : `${a.body.length > b.body.length ? names[0] : names[1]} wins! Both crashed, but it was longer.`) : (a.body.length > b.body.length ? finish(true, 'Both snakes crashed, but yours was longer. You win!') : finish(false, 'Both snakes crashed and Relaxtay’s was as long or longer.', a.body.length === b.body.length ? 'Draw' : 'Relaxtay wins'));
    if (a.dead || winB) return two ? finish(true, `${names[1]} wins! ${a.dead ? names[0] + ' crashed.' : 'First to ' + g.target + ' fruit.'}`) : finish(false, a.dead ? `Your snake crashed. Relaxtay had ${b.eaten} fruit, you had ${a.eaten}.` : `Relaxtay ate ${g.target} fruit first. You had ${a.eaten}.`, 'Relaxtay wins');
    if (b.dead || winA) return two ? finish(true, `${names[0]} wins! ${b.dead ? names[1] + ' crashed.' : 'First to ' + g.target + ' fruit.'}`) : finish(true, b.dead ? `Relaxtay’s snake crashed! You win with ${a.eaten} fruit.` : `You ate ${g.target} fruit first! Relaxtay had ${b.eaten}.`);
  }
  function loop(t) { raf = 0; if (done || paused || !started) return; const dt = Math.min(250, t - (lastT || t)); lastT = t; acc += dt; let n = 0; const p = stage._snake.pace || pace;
    while (acc >= p && n < 3 && !done) { acc -= p; tick(); n++; } draw(); if (!done) raf = requestAnimationFrame(loop); }
  function begin() { if (started || done) return; started = true; msg(''); lastT = 0; acc = 0;
    ctx.status(g.snakes.length === 1 ? `Eat ${g.target} fruit${g.wrap ? ' (no walls: the edges wrap around)' : ''}. Don’t hit ${g.wrap ? 'yourself' : 'a wall or yourself'}.` : `First to ${g.target} fruit wins. Don’t crash!`); raf = requestAnimationFrame(loop); }
  let counting = false;
  function countdown() { if (counting || started || done) return; counting = true; let n = 3; const t1 = () => { if (done) return; if (n === 0) { counting = false; begin(); return; } msg(`<span class="big">${n}</span>`); n--; timers.push(setTimeout(t1, 650)); }; t1(); }
  function go(p, d) { if (done) return; const sn = g.snakes[p]; if (!sn || sn.dead) return;
    if (paused) { paused = false; msg(''); lastT = 0; raf = raf || requestAnimationFrame(loop); }
    if (!started) { if (g.snakes.length === 1) { if (d === OPP[sn.dir]) { sn.body.reverse(); sn.dir = d; } else turn(sn, d); begin(); } else turn(sn, d); return; }
    turn(sn, d); }
  function startCard() { msg(`<span>${g.snakes.length === 1 ? 'Swipe or tap an arrow to steer' : two ? `<b>${names[0]}</b>: left arrows · <b>${names[1]}</b>: right arrows` : 'You are teal. Relaxtay is white.'}</span><button class="sn-go" id="snGo">Start</button>`);
    const b = stage.querySelector('#snGo'); b.addEventListener('click', () => { if (g.snakes.length === 1) begin(); else countdown(); }); }
  // pads: act on pointerdown
  stage.querySelectorAll('.sn-pad').forEach((PD, pi) => { PD.addEventListener('pointerdown', e => { const bt = e.target.closest('button[data-d]'); if (!bt) return; e.preventDefault(); bt.classList.add('hit'); timers.push(setTimeout(() => bt.classList.remove('hit'), 120)); if (!started && g.snakes.length > 1) { turn(g.snakes[pi], bt.dataset.d); return; } go(pi, bt.dataset.d); });
    PD.addEventListener('click', e => { const bt = e.target.closest('button[data-d]'); if (bt && e.detail === 0) go(pi, bt.dataset.d); }); });
  // swipe on the board (2 players: left half = teal, right half = white)
  const sw = new Map();
  C.addEventListener('pointerdown', e => { e.preventDefault(); const r = C.getBoundingClientRect(); sw.set(e.pointerId, { x: e.clientX, y: e.clientY, p: two && e.clientX > r.left + r.width / 2 ? 1 : 0 }); try { C.setPointerCapture(e.pointerId); } catch (_) { } });
  C.addEventListener('pointermove', e => { const s = sw.get(e.pointerId); if (!s) return; const dx = e.clientX - s.x, dy = e.clientY - s.y, th = Math.max(16, cell * .7);
    if (Math.max(Math.abs(dx), Math.abs(dy)) >= th) { const d = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'); if (!started && g.snakes.length > 1) turn(g.snakes[s.p], d); else go(s.p, d); s.x = e.clientX; s.y = e.clientY; } });
  const up = e => sw.delete(e.pointerId); C.addEventListener('pointerup', up); C.addEventListener('pointercancel', up);
  const KEYS = { ArrowUp: [1, 'up'], ArrowDown: [1, 'down'], ArrowLeft: [1, 'left'], ArrowRight: [1, 'right'], w: [0, 'up'], s: [0, 'down'], a: [0, 'left'], d: [0, 'right'], W: [0, 'up'], S: [0, 'down'], A: [0, 'left'], D: [0, 'right'] };
  const key = e => { const k = KEYS[e.key]; if (!k || done) return; e.preventDefault(); const p = two ? k[0] : 0; if (!started && g.snakes.length > 1) { turn(g.snakes[p], k[1]); return; } go(p, k[1]); };
  document.addEventListener('keydown', key);
  const pauseNow = () => { if (started && !done && !paused) { paused = true; cancelAnimationFrame(raf); raf = 0; msg('<span>Paused · tap an arrow to keep going</span>'); } };
  const vis = () => { if (document.hidden) pauseNow(); };
  document.addEventListener('visibilitychange', vis);
  hud(); startCard();
  ctx.status(g.snakes.length === 1 ? `Eat ${g.target} fruit to win.` : two ? `2 players: first to ${g.target} fruit, or the last snake moving, wins.` : `Race Relaxtay’s snake: first to ${g.target} fruit wins. Don’t crash!`);
  if (two) import('../names.js' + new URL(import.meta.url).search).then(m => { if (done) return; m.players(stage, { game: 'snake', variant: V.id, seats: [{ name: 'Teal', color: '#1fb3c2', label: 'Teal snake (left arrows)' }, { name: 'White', color: '#ffffff', ink: '#0d1517', label: 'White snake (right arrows)' }], onNames: n => { names = n; hud(); startCard(); } }); }).catch(() => { });
  stage._snake = { get g() { return g; }, get started() { return started; }, get done() { return done; }, pace: 0, aiMove: (i, lv) => aiMove(g, g.snakes[i], lv || 'hard'), begin };
  fit(); size(); requestAnimationFrame(fit);
  return { pause: pauseNow, resume() { if (paused) { paused = false; msg(''); lastT = 0; raf = raf || requestAnimationFrame(loop); } },
    destroy() { done = true; cancelAnimationFrame(raf); timers.forEach(clearTimeout); if (RO) RO.disconnect(); window.removeEventListener('resize', onRs); document.removeEventListener('keydown', key); document.removeEventListener('visibilitychange', vis); } };
}

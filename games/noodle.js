// Pool Noodle: steer a pool noodle around the pool and eat beach balls. Each ball makes it longer.
// Bumping into yourself (or the pool wall, when walls are on) ends the swim. Eat the target number of balls to win.
// Controls: swipe on the pool, tap the pool beside the noodle's head, the big arrow pad, or the arrow keys / WASD.
export const SPEEDS = { slow: 210, normal: 140, fast: 95 };
export const TARGETS = { slow: 15, normal: 20, fast: 25 };
const DIR = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const OPP = { up: 'down', down: 'up', left: 'right', right: 'left' };
export function makeGame(N, wrap, rnd = Math.random) {
  const m = Math.floor(N / 2), body = [[m - 1, m], [m - 2, m], [m - 3, m]];
  const g = { N, wrap, body, dir: 'right', queue: [], ball: null, eaten: 0, ticks: 0, over: null, rnd };
  g.ball = spawn(g); return g;
}
export function spawn(g) { const free = []; const occ = new Set(g.body.map(([x, y]) => x * 100 + y));
  for (let x = 0; x < g.N; x++) for (let y = 0; y < g.N; y++) if (!occ.has(x * 100 + y)) free.push([x, y]);
  return free.length ? free[Math.floor(g.rnd() * free.length)] : null; }
export function turn(g, d) { const last = g.queue.length ? g.queue[g.queue.length - 1] : g.dir; if (d === last || d === OPP[last] || g.queue.length >= 3) return false; g.queue.push(d); return true; }
// one move; returns 'eat' | 'move' | 'wall' | 'self' | 'full'
export function step(g) {
  if (g.queue.length) g.dir = g.queue.shift();
  const [dx, dy] = DIR[g.dir], [hx, hy] = g.body[0]; let nx = hx + dx, ny = hy + dy;
  if (nx < 0 || ny < 0 || nx >= g.N || ny >= g.N) { if (!g.wrap) return (g.over = 'wall'); nx = (nx + g.N) % g.N; ny = (ny + g.N) % g.N; }
  const eat = g.ball && nx === g.ball[0] && ny === g.ball[1];
  const tailMoves = !eat, n = g.body.length - (tailMoves ? 1 : 0);
  for (let i = 0; i < n; i++) if (g.body[i][0] === nx && g.body[i][1] === ny) return (g.over = 'self');
  g.body.unshift([nx, ny]); if (!eat) g.body.pop(); g.ticks++;
  if (eat) { g.eaten++; g.ball = spawn(g); if (!g.ball) return 'full'; return 'eat'; }
  return 'move';
}
export function mount(stage, ctx) {
  const V = ctx.variant || {}, sp = V.speed || 'normal', wrap = !!V.wrap, N = V.n || 16, target = V.target || TARGETS[sp];
  let g = makeGame(N, wrap), started = false, paused = false, done = false, raf = 0, acc = 0, lastT = 0, pace = SPEEDS[sp]; const timers = [];
  const best = +localStorage.getItem('rp:noodle:best:' + (V.id || sp)) || 0;
  stage.innerHTML = `<style>
  .pn-wrap{display:flex;flex-direction:column;align-items:center;gap:12px}
  .pn-hud{display:flex;gap:8px;width:min(100%,620px)}.pn-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0}.pn-hud b{font-size:18px;color:var(--brand-dd)}.pn-hud small{font-weight:700;color:var(--muted);font-size:12px}
  .pn-main{display:flex;flex-direction:column;align-items:center;gap:12px;width:100%}
  .pn-board{position:relative;width:min(100%,620px,calc(100vh - 482px));width:min(100%,620px,calc(100svh - 482px));min-width:250px;aspect-ratio:1}
  .pn-c{display:block;width:100%;height:100%;border-radius:20px;touch-action:none;box-shadow:var(--sh);background:#7fd0d8}
  .pn-ov{position:absolute;inset:0;display:flex;align-items:flex-end;justify-content:center;padding-bottom:16%;pointer-events:none}
  .pn-ov span{background:rgba(13,21,23,.88);color:#fff;font-weight:800;border-radius:99px;padding:10px 18px;font-size:15px;box-shadow:0 4px 14px rgba(0,0,0,.2);text-align:center;max-width:80%}
  .pn-pad{display:grid;grid-template-columns:repeat(3,68px);grid-template-rows:repeat(3,54px);gap:6px;touch-action:none}
  .pn-pad button{border:0;border-radius:16px;background:var(--t100);color:var(--brand-dd);font-size:26px;font-weight:800;display:flex;align-items:center;justify-content:center;touch-action:none;-webkit-tap-highlight-color:transparent;box-shadow:0 3px 0 var(--t200)}
  .pn-pad button:active,.pn-pad button.hit{background:var(--brand);color:#fff;box-shadow:0 1px 0 var(--brand-dd);transform:translateY(2px)}
  .pn-pad svg{width:28px;height:28px;pointer-events:none}
  .pn-pad .u{grid-area:1/2}.pn-pad .l{grid-area:2/1}.pn-pad .r{grid-area:2/3}.pn-pad .d{grid-area:3/2}.pn-pad .ctr{grid-area:2/2;background:transparent;box-shadow:none;font-size:13px;color:var(--muted)}
  @media (max-width:600px){.pn-pad{grid-template-columns:repeat(4,1fr);grid-template-rows:56px;width:min(100%,380px)}.pn-pad .u,.pn-pad .l,.pn-pad .r,.pn-pad .d{grid-area:auto}.pn-pad .l{order:1}.pn-pad .u{order:2}.pn-pad .d{order:3}.pn-pad .r{order:4}.pn-pad .ctr{display:none}}
  @media (orientation:landscape) and (min-width:700px){.pn-main{flex-direction:row;justify-content:center;align-items:center;gap:28px}.pn-board{width:min(calc(100% - 260px),calc(100vh - 330px))}}
  </style><div class="pn-wrap"><div class="pn-hud"><div><b id="pnE">0</b><small>/ ${target} balls</small></div><div><b id="pnL">${g.body.length}</b><small>long</small></div><div><b>${best}</b><small>best</small></div></div>
  <div class="pn-main"><div class="pn-board"><canvas class="pn-c" id="pnC" aria-label="Pool. Swipe to steer the noodle."></canvas><div class="pn-ov" id="pnO"><span>Swipe or tap an arrow to start</span></div></div>
  <div class="pn-pad" id="pnP">${[['u', 'up', 'M12 5l-7 8h14z'], ['l', 'left', 'M5 12l8-7v14z'], ['r', 'right', 'M19 12l-8-7v14z'], ['d', 'down', 'M12 19l-7-8h14z']].map(([c, d, p]) => `<button class="${c}" data-d="${d}" aria-label="${d}"><svg viewBox="0 0 24 24"><path d="${p}" fill="currentColor"/></svg></button>`).join('')}<button class="ctr" tabindex="-1" aria-hidden="true">${wrap ? '∞' : ''}</button></div></div></div>`;
  const C = stage.querySelector('#pnC'), X = C.getContext('2d'), OV = stage.querySelector('#pnO');
  const LOGO = new Image(); LOGO.onload = () => draw(); LOGO.src = '/play-preview/img/logo-light.png';
  let S = 0, cell = 0, pad = 0;
  const BOARD = stage.querySelector('.pn-board'), MAIN = stage.querySelector('.pn-main');
  function fit() { const land = matchMedia('(orientation:landscape) and (min-width:700px)').matches, top = stage.querySelector('.pn-main').getBoundingClientRect().top + (window.scrollY || 0);
    const tb = document.querySelector('.tabbar'), tbH = tb && getComputedStyle(tb).display !== 'none' && getComputedStyle(tb).position === 'fixed' ? tb.offsetHeight : 0;
    const padH = land ? 0 : PADEL.offsetHeight + 12, availH = window.innerHeight - tbH - Math.min(top, 380) - padH - 16, availW = (MAIN.clientWidth || 360) - (land ? 260 : 0);
    const w = Math.max(240, Math.floor(Math.min(availW, 620, availH))); BOARD.style.width = w + 'px'; }
  function size() { const r = C.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1); S = Math.max(200, Math.round(r.width)); C.width = S * dpr; C.height = S * dpr; X.setTransform(dpr, 0, 0, dpr, 0, 0); pad = wrap ? S * .02 : S * .045; cell = (S - pad * 2) / N; draw(); }
  const PADEL = stage.querySelector('#pnP');
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(C);
  const onRs = () => fit(); window.addEventListener('resize', onRs);
  function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
  function ballArt(cx, cy, r) { const cols = ['#0d1517', '#ffffff', '#017785', '#ffffff', '#0d1517', '#ffffff'];
    for (let i = 0; i < 6; i++) { X.beginPath(); X.moveTo(cx, cy); X.arc(cx, cy, r, i * Math.PI / 3 + g.ticks * .02, (i + 1) * Math.PI / 3 + g.ticks * .02); X.closePath(); X.fillStyle = cols[i]; X.fill(); }
    X.beginPath(); X.arc(cx, cy, r * .22, 0, 7); X.fillStyle = '#fff'; X.fill(); X.lineWidth = Math.max(1, r * .08); X.strokeStyle = '#0d1517'; X.beginPath(); X.arc(cx, cy, r, 0, 7); X.stroke();
    X.fillStyle = 'rgba(255,255,255,.55)'; X.beginPath(); X.ellipse(cx - r * .35, cy - r * .4, r * .25, r * .14, -.6, 0, 7); X.fill(); }
  function draw() {
    if (!S) return; X.clearRect(0, 0, S, S);
    // pool deck + water
    X.fillStyle = wrap ? '#d9eef0' : '#ffffff'; rr(0, 0, S, S, 20); X.fill();
    const wg = X.createLinearGradient(0, 0, S, S); wg.addColorStop(0, '#1a8f9c'); wg.addColorStop(1, '#017785'); X.fillStyle = wg; rr(pad, pad, S - pad * 2, S - pad * 2, wrap ? 14 : 10); X.fill();
    if (!wrap) { X.lineWidth = Math.max(2, pad * .22); X.strokeStyle = '#0d1517'; rr(pad * .6, pad * .6, S - pad * 1.2, S - pad * 1.2, 13); X.stroke(); }
    if (LOGO.complete && LOGO.naturalWidth) { const lw = (S - pad * 2) * .42, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.globalAlpha = .28; X.drawImage(LOGO, (S - lw) / 2, (S - lh) / 2, lw, lh); X.globalAlpha = 1; }
    else { X.setLineDash([6, 6]); X.lineWidth = 2; X.strokeStyle = 'rgba(1,96,107,.5)'; rr(pad * .5, pad * .5, S - pad, S - pad, 16); X.stroke(); X.setLineDash([]); }
    X.strokeStyle = 'rgba(255,255,255,.12)'; X.lineWidth = 1; for (let i = 1; i < N; i++) { const p = pad + i * cell; X.beginPath(); X.moveTo(p, pad); X.lineTo(p, S - pad); X.moveTo(pad, p); X.lineTo(S - pad, p); X.stroke(); }
    X.strokeStyle = 'rgba(255,255,255,.18)'; X.lineWidth = 2; for (let i = 0; i < 4; i++) { const y = pad + (i + .5) * (S - pad * 2) / 4; X.beginPath(); for (let x = pad; x <= S - pad; x += 6) X.lineTo(x, y + Math.sin((x + g.ticks * 3) / 14) * 2.5); X.stroke(); }
    const P = ([x, y]) => [pad + (x + .5) * cell, pad + (y + .5) * cell];
    if (g.ball) { const [bx, by] = P(g.ball); ballArt(bx, by, cell * .46); }
    // noodle: a fat striped tube, tail to head
    const b = g.body; for (let i = b.length - 1; i >= 0; i--) { const [x, y] = P(b[i]); const nxt = b[i - 1];
      if (nxt && Math.abs(nxt[0] - b[i][0]) + Math.abs(nxt[1] - b[i][1]) === 1) { const [x2, y2] = P(nxt); X.strokeStyle = i % 2 ? '#0d1517' : '#ffffff'; X.lineWidth = cell * .78; X.lineCap = 'round'; X.beginPath(); X.moveTo(x, y); X.lineTo(x2, y2); X.stroke(); }
      X.fillStyle = i % 2 ? '#0d1517' : '#ffffff'; X.beginPath(); X.arc(x, y, cell * .4, 0, 7); X.fill();
      X.fillStyle = i % 2 ? 'rgba(255,255,255,.25)' : 'rgba(1,119,133,.25)'; X.beginPath(); X.arc(x - cell * .12, y - cell * .14, cell * .12, 0, 7); X.fill(); }
    const [hx, hy] = P(b[0]), [dx, dy] = DIR[g.queue[0] && !started ? g.queue[0] : g.dir]; X.fillStyle = '#ffffff'; X.beginPath(); X.arc(hx, hy, cell * .48, 0, 7); X.fill(); X.lineWidth = Math.max(1.5, cell * .08); X.strokeStyle = '#0d1517'; X.stroke();
    for (const s of [-1, 1]) { const ex = hx + dx * cell * .2 - dy * s * cell * .2, ey = hy + dy * cell * .2 + dx * s * cell * .2; X.fillStyle = '#d9eef0'; X.beginPath(); X.arc(ex, ey, cell * .12, 0, 7); X.fill(); X.fillStyle = '#0d1517'; X.beginPath(); X.arc(ex + dx * cell * .04, ey + dy * cell * .04, cell * .06, 0, 7); X.fill(); }
    if (g.over) { const [ox, oy] = P(b[0]); X.strokeStyle = 'rgba(255,255,255,.9)'; X.lineWidth = 3; for (let k = 1; k <= 3; k++) { X.beginPath(); X.arc(ox, oy, cell * (.5 + k * .35), 0, 7); X.stroke(); } }
  }
  const hud = () => { stage.querySelector('#pnE').textContent = g.eaten; stage.querySelector('#pnL').textContent = g.body.length; };
  function finish(won, why) { done = true; cancelAnimationFrame(raf); draw();
    if (g.eaten > best) localStorage.setItem('rp:noodle:best:' + (V.id || sp), g.eaten);
    if (won) { ctx.status(`${target} beach balls! The noodle is ${g.body.length} long.`); timers.push(setTimeout(() => ctx.win({ text: `Your pool noodle ate ${target} beach balls and grew to ${g.body.length} long!`, score: g.eaten * 10 + Math.max(0, 500 - g.ticks) }), 600)); }
    else { const t = why === 'wall' ? 'The noodle bumped the pool wall.' : 'The noodle ran into itself.'; ctx.status(`Splash! ${t}`); OV.innerHTML = `<span>Splash! ${t}</span>`; OV.style.display = '';
      timers.push(setTimeout(() => ctx.lose({ title: 'Splash!', text: `${t} You ate ${g.eaten} of ${target} beach balls. Try again?` }), 900)); } }
  function tick() { const r = step(g); if (r === 'wall' || r === 'self') return finish(false, r); if (r === 'eat' || r === 'full') { hud(); if (g.eaten >= target || r === 'full') return finish(true); pace = Math.max(SPEEDS[sp] * .75, pace - 1.5); } }
  function loop(t) { raf = 0; if (done || paused || !started) return; const dt = Math.min(250, t - (lastT || t)); lastT = t; acc += dt; let n = 0;
    while (acc >= (stage._noodle.pace || pace) && n < 3 && !done) { acc -= (stage._noodle.pace || pace); tick(); n++; } draw(); if (!done) raf = requestAnimationFrame(loop); }
  function go(d) { if (done) return; if (paused) { paused = false; OV.style.display = 'none'; lastT = 0; raf = raf || requestAnimationFrame(loop); }
    if (!started) { if (d === 'left') { g.body.reverse(); g.dir = 'left'; g.queue = []; } started = true; OV.style.display = 'none'; if (d !== g.dir) turn(g, d); ctx.status(`Eat ${target} beach balls${wrap ? ' (the pool wraps around)' : ''}. Don't bump ${wrap ? 'yourself' : 'the wall or yourself'}.`); lastT = 0; acc = 0; raf = requestAnimationFrame(loop); return; }
    turn(g, d); }
  // arrow pad: act on pointerdown (first touch, no delay)
  const PAD = stage.querySelector('#pnP');
  PAD.addEventListener('pointerdown', e => { const bt = e.target.closest('button[data-d]'); if (!bt) return; e.preventDefault(); bt.classList.add('hit'); timers.push(setTimeout(() => bt.classList.remove('hit'), 120)); go(bt.dataset.d); });
  PAD.addEventListener('click', e => { const bt = e.target.closest('button[data-d]'); if (bt && e.detail === 0) go(bt.dataset.d); });
  // swipe / tap on the pool
  let sw = null;
  C.addEventListener('pointerdown', e => { e.preventDefault(); sw = { x: e.clientX, y: e.clientY, moved: false, id: e.pointerId }; try { C.setPointerCapture(e.pointerId); } catch (_) { } });
  C.addEventListener('pointermove', e => { if (!sw || e.pointerId !== sw.id) return; const dx = e.clientX - sw.x, dy = e.clientY - sw.y, th = Math.max(16, cell * .7);
    if (Math.max(Math.abs(dx), Math.abs(dy)) >= th) { go(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up')); sw.x = e.clientX; sw.y = e.clientY; sw.moved = true; } });
  C.addEventListener('pointerup', e => { if (!sw || e.pointerId !== sw.id) return; const s = sw; sw = null; if (s.moved) return;
    // a tap beside the head turns toward the tap
    const r = C.getBoundingClientRect(), px = (e.clientX - r.left) * S / r.width, py = (e.clientY - r.top) * S / r.height, [hx, hy] = g.body[0];
    const cx = pad + (hx + .5) * cell, cy = pad + (hy + .5) * cell, cur = g.queue.length ? g.queue[g.queue.length - 1] : g.dir;
    if (!started) { const dx = px - cx, dy = py - cy; go(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up')); return; }
    if (cur === 'left' || cur === 'right') go(py < cy ? 'up' : 'down'); else go(px < cx ? 'left' : 'right'); });
  C.addEventListener('pointercancel', () => { sw = null; });
  const KEYS = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right', W: 'up', S: 'down', A: 'left', D: 'right' };
  const key = e => { const d = KEYS[e.key]; if (!d || done) return; e.preventDefault(); go(d); };
  document.addEventListener('keydown', key);
  const vis = () => { if (document.hidden && started && !done) { paused = true; OV.innerHTML = '<span>Paused · tap an arrow to keep swimming</span>'; OV.style.display = ''; } };
  document.addEventListener('visibilitychange', vis);
  ctx.status(`Eat ${target} beach balls to win. Swipe on the pool or use the arrows.`);
  stage._noodle = { get g() { return g; }, get started() { return started; }, get done() { return done; }, pace: 0, target };
  fit(); size(); requestAnimationFrame(() => { fit(); });
  return { destroy() { done = true; cancelAnimationFrame(raf); timers.forEach(clearTimeout); if (RO) RO.disconnect(); window.removeEventListener('resize', onRs); document.removeEventListener('keydown', key); document.removeEventListener('visibilitychange', vis); } };
}

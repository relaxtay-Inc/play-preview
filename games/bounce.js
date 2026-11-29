// Beach Ball Bounce: keep the beach ball in play with your surfboard and knock out every tile.
// 10 levels; each tile picture is a Relaxtay-style shape (a villa, a palm, the sun, a cactus, a pool...). Dark tiles take 2 hits.
// Drag anywhere on the court to move the board; tap to serve. Arrow keys / space work too.
export const W = 360, H = 540, COLS = 12, BW = 30, BH = 16, TOP = 56, PY = 500, PH = 12, R = 7;
export const LEVELS = [
  { house: 'Relaxation Villa', shape: 'the villa', map: ['.....TT.....', '....TTTT....', '...TTTTTT...', '..TTTTTTTT..', '.TTTTTTTTTT.', '..WWWWWWWW..', '..WLLWWLLW..', '..WLLWWLLW..', '..WWWDDWWW..', '..WWWDDWWW..'] },
  { house: 'Paradise Retreat', shape: 'a palm tree', map: ['.TT..TT..TT.', 'TTTTTTTTTTTT', 'T..TTWWTT..T', '.....WW.....', '.....WW.....', '....WW......', '....WW......', '...WW.......', 'LLLLLLLLLLLL'] },
  { house: 'Sunlit Sandscape', shape: 'the sun', map: ['.....WW.....', '.W...WW...W.', '..W.WWWW.W..', '...WWLLWW...', 'WWWWLLLLWWWW', 'WWWWLLLLWWWW', '...WWLLWW...', '..W.WWWW.W..', '.W...WW...W.', '.....WW.....'] },
  { house: 'Desert Oasis', shape: 'a cactus', map: ['.....TT.....', '....TTTT....', '.TT.TTTT....', '.TT.TTTT.TT.', '.TT.TTTT.TT.', '.TTTTTTT.TT.', '..TTTTTTTTT.', '....TTTT....', '....DDDD....', 'WWWWWWWWWWWW'] },
  { house: 'Serenity Splash', shape: 'a pool', map: ['DDDDDDDDDDDD', 'W..........W', 'WTTLLTTLLTTW', 'WLLTTLLTTLLW', 'WTTTTTTTTTTW', 'WTTTTTTTTTTW', 'WWWWWWWWWWWW'] },
  { house: 'Bora Bora', shape: 'a beach umbrella', map: ['....TWTW....', '..TWTWTWTW..', '.TWTWTWTWTW.', 'TWTWTWTWTWTW', '.....DD.....', '.....DD.....', '.....DD.....', '....DD......', 'LLLLLLLLLLLL'] },
  { house: 'Gem Getaway', shape: 'a gem', map: ['...WWWWWW...', '..WLLLLLLW..', '.WLLTTTTLLW.', 'DDDDDDDDDDDD', '.WTTLLLLTTW.', '..WTTLLTTW..', '...WTTTTW...', '....WTTW....', '.....WW.....'] },
  { house: 'Mountain Resort', shape: 'the mountains', map: ['........W...', '.......WWW..', '..W...WLLLW.', '.WWW.WLLLLLW', 'WLLLWLLLLLLL', 'LLLLLLLTTLLL', 'LLTTLLTTTTLL', 'TTTTTTTTTTTT', 'DDDDDDDDDDDD'] },
  { house: '4 Season Spa', shape: 'a steaming hot tub', map: ['..W..W..W...', '...W..W..W..', '..W..W..W...', '............', 'DDDDDDDDDDDD', 'WLLLLLLLLLLW', 'WLTLTLTLTLTW', 'WLLLLLLLLLLW', 'WWWWWWWWWWWW'] },
  { house: 'Fantasy Resort', shape: 'a castle resort', map: ['W.W......W.W', 'WWW..WW..WWW', 'WLW.WWWW.WLW', 'DDDDDDDDDDDD', 'WLLWWLLWWLLW', 'WLLWWLLWWLLW', 'WWWWWDDWWWWW', 'WWWWWDDWWWWW', 'TTTTTTTTTTTT'] },
];
export const TILE = { T: '#017785', L: '#80c6ce', W: '#ffffff', D: '#014b54' };
export function levelOf(id) { const L = Math.max(1, Math.min(10, +String(id).replace(/\D/g, '') || 1)); return { L, ...LEVELS[L - 1] }; }
export function build(lv) { const b = []; lv.map.forEach((row, r) => [...row].forEach((ch, c) => { if (ch !== '.') b.push({ c, r, x: c * BW, y: TOP + r * BH, k: ch, hp: ch === 'D' ? 2 : 1 }); })); return b; }
export function mount(stage, ctx) {
  const lv = levelOf(ctx.variant.id || ctx.variant.level); let bricks = build(lv); const total = bricks.length;
  let lives = 3, score = 0, done = false, served = false, raf = 0, last = 0, paused = false, spin = 0, hits = 0; const timers = [];
  const speed0 = 290 + lv.L * 14; let pw = Math.max(58, 84 - lv.L * 2), px = W / 2;
  const ball = { x: W / 2, y: PY - R - 1, vx: 0, vy: 0 };
  stage.innerHTML = `<style>
  .bb-wrap{display:flex;flex-direction:column;align-items:center;gap:10px}
  .bb-hud{display:flex;gap:8px;width:min(100%,600px)}.bb-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0}.bb-hud b{font-size:18px;color:var(--brand-dd)}.bb-hud small{font-weight:700;color:var(--muted);font-size:12px;overflow:hidden;text-overflow:ellipsis}
  .bb-board{position:relative}.bb-c{display:block;border-radius:18px;touch-action:none;box-shadow:0 0 0 4px #017785,var(--sh);background:#0d1517;cursor:none}
  .bb-ov{position:absolute;left:0;right:0;bottom:22%;display:flex;justify-content:center;pointer-events:none}.bb-ov span{background:rgba(255,255,255,.95);color:var(--brand-dd);font-weight:800;border-radius:99px;padding:10px 18px;font-size:15px;box-shadow:0 4px 14px rgba(0,0,0,.25);text-align:center;max-width:86%}
  </style><div class="bb-wrap"><div class="bb-hud"><div><b id="bbN">${total}</b><small>tiles left</small></div><div><b id="bbL">3</b><small>balls</small></div><div><b id="bbS">0</b><small>score</small></div></div>
  <div class="bb-board" id="bbB"><canvas class="bb-c" id="bbC" aria-label="Beach Ball Bounce court. Drag to move the surfboard, tap to serve."></canvas><div class="bb-ov" id="bbO"><span>Drag to move · tap to serve</span></div></div></div>`;
  const C = stage.querySelector('#bbC'), X = C.getContext('2d'), OV = stage.querySelector('#bbO'), dpr = Math.min(2, window.devicePixelRatio || 1);
  C.width = W * dpr; C.height = H * dpr; X.setTransform(dpr, 0, 0, dpr, 0, 0);
  const LOGO = new Image(); LOGO.onload = () => draw(); LOGO.src = '/play-preview/img/logo-light.png';
  function fit() { const top = stage.querySelector('.bb-board').getBoundingClientRect().top + (window.scrollY || 0), tb = document.querySelector('.tabbar'),
      tbH = tb && getComputedStyle(tb).display !== 'none' && getComputedStyle(tb).position === 'fixed' ? tb.offsetHeight : 0;
    const availH = window.innerHeight - tbH - Math.min(top, 380) - 16, availW = stage.clientWidth || 360;
    const w = Math.max(250, Math.floor(Math.min(availW, 600, availH * W / H))); C.style.width = w + 'px'; C.style.height = Math.round(w * H / W) + 'px'; }
  function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
  function draw() {
    const bg = X.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0d1517'); bg.addColorStop(1, '#013c44'); X.fillStyle = bg; X.fillRect(0, 0, W, H);
    if (LOGO.complete && LOGO.naturalWidth) { const lw = W * .5, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.globalAlpha = .14; X.drawImage(LOGO, (W - lw) / 2, H * .62, lw, lh); X.globalAlpha = 1; }
    X.fillStyle = 'rgba(255,255,255,.55)'; X.font = '700 11px Manrope, sans-serif'; X.textAlign = 'center'; X.fillText(`${lv.house.toUpperCase()} · ${lv.shape}`, W / 2, 30);
    for (const b of bricks) { rr(b.x + 1.5, b.y + 1.5, BW - 3, BH - 3, 3); X.fillStyle = b.k === 'D' && b.hp === 1 ? '#80c6ce' : TILE[b.k]; X.fill();
      X.fillStyle = 'rgba(255,255,255,.25)'; X.fillRect(b.x + 4, b.y + 3.5, BW - 8, 2.5); if (b.k === 'W') { X.strokeStyle = 'rgba(1,119,133,.55)'; X.lineWidth = 1; rr(b.x + 1.5, b.y + 1.5, BW - 3, BH - 3, 3); X.stroke(); } }
    // surfboard paddle
    const x0 = px - pw / 2; X.fillStyle = '#ffffff'; X.beginPath(); X.ellipse(px, PY + PH / 2, pw / 2, PH / 2, 0, 0, 7); X.fill();
    X.fillStyle = '#017785'; X.fillRect(px - 2, PY + 1, 4, PH - 2); X.fillStyle = '#0d1517'; X.beginPath(); X.ellipse(px, PY + PH / 2, pw / 2, PH / 2, 0, 0, 7); X.lineWidth = 1.2; X.strokeStyle = '#80c6ce'; X.stroke();
    // beach ball
    const cols = ['#ffffff', '#017785', '#ffffff', '#0d1517', '#ffffff', '#80c6ce'];
    for (let i = 0; i < 6; i++) { X.beginPath(); X.moveTo(ball.x, ball.y); X.arc(ball.x, ball.y, R, spin + i * Math.PI / 3, spin + (i + 1) * Math.PI / 3); X.closePath(); X.fillStyle = cols[i]; X.fill(); }
    X.beginPath(); X.arc(ball.x, ball.y, R, 0, 7); X.strokeStyle = '#ffffff'; X.lineWidth = 1; X.stroke();
    for (let i = 0; i < lives - (served ? 1 : 1); i++) { X.beginPath(); X.arc(W - 16 - i * 16, H - 14, 5, 0, 7); X.fillStyle = 'rgba(255,255,255,.7)'; X.fill(); }
  }
  const hud = () => { stage.querySelector('#bbN').textContent = bricks.length; stage.querySelector('#bbL').textContent = lives; stage.querySelector('#bbS').textContent = score.toLocaleString(); };
  function serve() { if (served || done) return; served = true; OV.style.display = 'none'; const a = (Math.random() * .6 - .3); ball.vx = Math.sin(a) * speed0; ball.vy = -Math.cos(a) * speed0; last = 0;
    ctx.status(`Knock out all ${total} tiles of ${lv.shape} at ${lv.house}. Don't let the ball past your board.`); kick(); }
  function reset() { served = false; ball.x = px; ball.y = PY - R - 1; ball.vx = ball.vy = 0; OV.innerHTML = '<span>Tap to serve the next ball</span>'; OV.style.display = ''; draw(); }
  function finish(won) { done = true; cancelAnimationFrame(raf); draw();
    if (won) { ctx.status(`You cleared ${lv.shape} at ${lv.house}!`); OV.innerHTML = '<span>Cleared! 🏖</span>'; OV.style.display = '';
      timers.push(setTimeout(() => ctx.win({ text: `You cleared ${lv.shape} at ${lv.house} with ${lives} ball${lives === 1 ? '' : 's'} to spare.`, score: score + lives * 500 }), 700)); }
    else { ctx.status('Out of beach balls.'); OV.innerHTML = '<span>Out of beach balls</span>'; OV.style.display = ''; timers.push(setTimeout(() => ctx.lose({ title: 'Out of beach balls', text: `${bricks.length} of ${total} tiles were left at ${lv.house}. Try again?` }), 900)); } }
  function setSpeed(f) { const s = Math.hypot(ball.vx, ball.vy) || 1, t = Math.min(speed0 * 1.45, speed0 * f); ball.vx *= t / s; ball.vy *= t / s; }
  function stepBall(dt) {
    const px0 = ball.x, py0 = ball.y; ball.x += ball.vx * dt; ball.y += ball.vy * dt;
    if (ball.x < R) { ball.x = R; ball.vx = Math.abs(ball.vx); } if (ball.x > W - R) { ball.x = W - R; ball.vx = -Math.abs(ball.vx); } if (ball.y < R) { ball.y = R; ball.vy = Math.abs(ball.vy); }
    // surfboard
    if (ball.vy > 0 && ball.y + R >= PY && py0 + R <= PY + 2 && ball.x >= px - pw / 2 - R && ball.x <= px + pw / 2 + R) {
      const off = Math.max(-1, Math.min(1, (ball.x - px) / (pw / 2))), a = off * 1.05, s = Math.hypot(ball.vx, ball.vy);
      ball.vx = Math.sin(a) * s; ball.vy = -Math.abs(Math.cos(a) * s); ball.y = PY - R; }
    if (ball.y - R > H) { lives--; hud(); if (lives <= 0) return finish(false); reset(); return; }
    // tiles
    for (let i = 0; i < bricks.length; i++) { const b = bricks[i]; const nx = Math.max(b.x, Math.min(ball.x, b.x + BW)), ny = Math.max(b.y, Math.min(ball.y, b.y + BH));
      if ((ball.x - nx) ** 2 + (ball.y - ny) ** 2 > R * R) continue;
      const wasX = px0 + R > b.x && px0 - R < b.x + BW, wasY = py0 + R > b.y && py0 - R < b.y + BH;
      if (wasX && !wasY) ball.vy = -ball.vy; else if (wasY && !wasX) ball.vx = -ball.vx; else { ball.vy = -ball.vy; }
      ball.x = px0; ball.y = py0; b.hp--; hits++; score += 10 * lv.L;
      if (b.hp <= 0) { bricks.splice(i, 1); score += 40; } setSpeed(1 + Math.min(.4, hits * .006)); hud();
      if (!bricks.length) return finish(true);
      break; }
    // never get stuck flat
    const s = Math.hypot(ball.vx, ball.vy); if (Math.abs(ball.vy) < s * .28) { ball.vy = Math.sign(ball.vy || -1) * s * .28; ball.vx = Math.sign(ball.vx || 1) * Math.sqrt(s * s - ball.vy * ball.vy); }
  }
  function loop(t) { raf = 0; if (done || paused) return; const dt = Math.min(.05, last ? (t - last) / 1000 : .016) * (stage._bounce.timeScale || 1); last = t; spin += dt * 6;
    if (served) { const n = Math.ceil(Math.hypot(ball.vx, ball.vy) * dt / 3); for (let k = 0; k < n && served && !done; k++) stepBall(dt / n); } else { ball.x = px; ball.y = PY - R - 1; }
    draw(); if (!done) kick(); }
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
  const toX = e => { const r = C.getBoundingClientRect(); return (e.clientX - r.left) * W / r.width; };
  function moveTo(x) { px = Math.max(pw / 2, Math.min(W - pw / 2, x)); if (!served) { ball.x = px; draw(); } }
  let pd = null;
  C.addEventListener('pointerdown', e => { e.preventDefault(); if (done) return; if (paused) { paused = false; OV.style.display = 'none'; last = 0; kick(); } pd = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false }; try { C.setPointerCapture(e.pointerId); } catch (_) { } moveTo(toX(e)); });
  C.addEventListener('pointermove', e => { if (done) return; if (pd && e.pointerId === pd.id) { if (Math.hypot(e.clientX - pd.x, e.clientY - pd.y) > 8) pd.moved = true; moveTo(toX(e)); } else if (e.pointerType === 'mouse') moveTo(toX(e)); });
  C.addEventListener('pointerup', e => { if (!pd || e.pointerId !== pd.id) return; const m = pd.moved; pd = null; if (!served && !m) serve(); });
  C.addEventListener('pointercancel', () => { pd = null; });
  const keys = new Set();
  const kd = e => { if (done) return; if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { keys.add(e.key); e.preventDefault(); } if (e.key === ' ' || e.key === 'ArrowUp') { e.preventDefault(); serve(); } };
  const ku = e => keys.delete(e.key);
  document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
  const ki = setInterval(() => { if (keys.has('ArrowLeft')) moveTo(px - 9); if (keys.has('ArrowRight')) moveTo(px + 9); }, 16);
  const vis = () => { if (document.hidden && served && !done) { paused = true; OV.innerHTML = '<span>Paused · tap the court to keep playing</span>'; OV.style.display = ''; } };
  document.addEventListener('visibilitychange', vis);
  const onRs = () => fit(); window.addEventListener('resize', onRs);
  ctx.status(`Level ${lv.L}: ${lv.shape} at ${lv.house}. Drag to move your surfboard, tap to serve.`);
  stage._bounce = { get ball() { return ball; }, get px() { return px; }, get pw() { return pw; }, get left() { return bricks.length; }, get served() { return served; }, get done() { return done; }, get lives() { return lives; }, timeScale: 0, W, H, PY };
  fit(); draw(); requestAnimationFrame(fit);
  return { destroy() { done = true; cancelAnimationFrame(raf); clearInterval(ki); timers.forEach(clearTimeout); window.removeEventListener('resize', onRs); document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); document.removeEventListener('visibilitychange', vis); } };
}

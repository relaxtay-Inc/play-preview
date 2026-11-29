// Poolside Hoops: swipe up to shoot a basketball at the hoop by the pool.
// Shootout: make the goal number of baskets in 60 seconds. Moving hoop: the hoop slides along the pool edge. vs Relaxtay: take turns, 5 shots each.
export const MODES = { shoot: { time: 60, goal: 8 }, kids: { time: 60, goal: 5, easy: 1.5 }, moving: { time: 60, goal: 6, move: 1 }, vs: { shots: 5 } };
const TAU = Math.PI * 2;
export function judge(ex, pe, tol) {   // ex: sideways miss in rim widths, pe: power error (0 = perfect). Returns 'swish' | 'rim-in' | 'rim-out' | 'short' | 'long' | 'wide' | 'bank'
  const sx = Math.abs(ex), sp = Math.abs(pe);
  if (sx < .45 * tol && sp < .11 * tol) return 'swish';
  if (sx < .8 * tol && sp < .2 * tol) return sx + sp * 3 < .95 * tol ? 'rim-in' : 'rim-out';
  if (sx < .5 * tol && pe > .2 * tol && pe < .34 * tol) return 'bank';
  if (sx >= .8 * tol) return 'wide';
  return pe < 0 ? 'short' : 'long';
}
export function mount(stage, ctx) {
  const V = ctx.variant || {}, mode = V.mode || 'shoot', M = MODES[mode] || MODES.shoot, TWO = !!V.two, vs = mode === 'vs' || TWO, tol = M.easy || 1, goal = V.goal || M.goal, T0 = V.time || M.time, SHOTS = V.shots || M.shots || 5;
  stage.innerHTML = `<style>
  .ho-wrap{display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none}
  .ho-hud{display:flex;gap:8px}.ho-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .ho-hud b{font-size:18px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.ho-hud small{font-weight:700;color:var(--muted);font-size:12px}
  .ho-box{position:relative;width:100%;height:clamp(320px,calc(100vh - 330px),1060px);height:clamp(320px,calc(100svh - 330px),1060px);border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#cfe9ec;touch-action:none}
  .ho-c{display:block;width:100%;height:100%;touch-action:none}
  .ho-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(255,255,255,.3)}
  .ho-card{background:#fff;border-radius:22px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(13,21,23,.22);text-align:center;width:min(92%,420px)}
  .ho-card img{width:min(62%,220px);height:auto;display:block;margin:0 auto 10px}
  .ho-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:4px 0 6px}.ho-card p{margin:0 0 14px;color:var(--ink2);font-size:15px;line-height:1.4}
  .ho-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .ho-ov{overflow:auto}.ho-short .ho-card{padding:14px 18px 12px}.ho-short .ho-card img{width:min(40%,130px);margin-bottom:4px}.ho-short .ho-card h3{font-size:22px;margin:0 0 4px}.ho-short .ho-card p{font-size:14px;margin-bottom:10px}.ho-short .ho-go{min-height:52px}.ho-tiny .ho-card img{display:none}
  .ho-tip{position:absolute;left:0;right:0;bottom:12px;text-align:center;pointer-events:none}.ho-tip span{background:rgba(13,21,23,.82);color:#fff;font-weight:800;border-radius:99px;padding:8px 16px;font-size:14px}
  @media (max-width:600px){.ho-hud b{font-size:16px}.ho-hud div{padding:5px 8px}}
  </style><div class="ho-wrap"><div class="ho-hud">${vs ? `<div><small>${TWO ? '<span data-pname="0" class="nm-tag"><span class="nm-t">Player 1</span></span>' : 'You'}</small><b id="hoA">0</b></div><div><small>${TWO ? '<span data-pname="1" class="nm-tag"><span class="nm-t">Player 2</span></span>' : 'Relaxtay'}</small><b id="hoB">0</b></div><div><small>Shot</small><b id="hoN">1/${SHOTS}</b></div>` : `<div><b id="hoA">0</b><small>/ ${goal} baskets</small></div><div><b id="hoT">${T0}</b><small>sec</small></div><div><b id="hoS">0</b><small>streak</small></div>`}</div>
  <div class="ho-box" id="hoBox"><canvas class="ho-c" id="hoC" aria-label="Pool deck with a hoop. Swipe up to shoot."></canvas><div class="ho-tip" id="hoTip"><span>Swipe up on the ball to shoot</span></div>
  <div class="ho-ov" id="hoO"><div class="ho-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><h3>Poolside Hoops</h3><p>${TWO ? `2 players on one tablet: take turns, ${SHOTS} shots each. Make more baskets to win. Just for fun.` : vs ? `Take turns with Relaxtay, ${SHOTS} shots each. Make more baskets to win.` : `Make ${goal} baskets in ${T0} seconds${mode === 'moving' ? '. The hoop slides along the pool, so lead your shot' : ''}.`}<br>Swipe up on the ball: the direction aims it, the length of the swipe sets the power.</p><button class="ho-go" id="hoGo">Start</button></div></div></div></div>`;
  const C = stage.querySelector('#hoC'), X = C.getContext('2d'), OV = stage.querySelector('#hoO'), BOX = stage.querySelector('#hoBox'), TIP = stage.querySelector('#hoTip');
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo.png';
  let W = 0, H = 0, dpr = 1;
  function size() { const r = C.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, r.width); H = Math.max(200, r.height); C.width = Math.round(W * dpr); C.height = Math.round(H * dpr); draw(); }
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(C);
  function fitBox(scrollNow) {   /* hoopsfit-20261108: the whole game (score bar + court + its card) fits on screen with no scrolling: iPad both ways, phones, TV; safe-area aware */
    const tab = document.querySelector('.tabbar'), tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, wrap = BOX.parentElement,
      hudH = wrap.firstElementChild.getBoundingClientRect().height, vh = (window.visualViewport && window.visualViewport.height) || window.innerHeight, sb = safeB();
    const wTop = wrap.getBoundingClientRect().top + window.scrollY, room = vh - (wTop - 0) - hudH - 10 - Math.max(tabH, sb) - 12;
    const cap = Math.min(1060, BOX.getBoundingClientRect().width * 1.35), h = Math.max(260, Math.min(cap, room));
    BOX.style.height = Math.round(h) + 'px'; BOX.classList.toggle('ho-short', h < 520); BOX.classList.toggle('ho-tiny', h < 400);
    if (room < 260 || scrollNow) { const top = document.querySelector('.top'), topH = top && getComputedStyle(top).position.match(/fixed|sticky/) ? top.getBoundingClientRect().height : 0, wt = wrap.getBoundingClientRect().top;
      if (room < 260 && (wt + hudH + 10 + h > vh - Math.max(tabH, sb) + 2 || wt < topH)) window.scrollTo({ top: Math.max(0, window.scrollY + wt - topH - 6), behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' }); } }
  function safeB() { let p = document.getElementById('hoSafe'); if (!p) { p = document.createElement('div'); p.id = 'hoSafe'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; }
  // ---- layout helpers (screen space; the hoop is "far", the ball "near")
  const G = { hoopX: () => W / 2 + (mode === 'moving' ? Math.sin(S.t * 1.1) * W * .28 : 0), hoopY: () => H * .27, rim: () => Math.min(W, H) * .085 * (M.easy ? 1.2 : 1), ballX: () => W / 2, ballY: () => H * .84, ballR: () => Math.min(W, H) * .075, ideal: () => H * .36 };
  const S = { state: 'ready', t: 0, time: T0, made: 0, streak: 0, best: 0, shots: 0, rx: 0, rshots: 0, turn: 'you', ball: null, msg: '', msgT: 0, swish: 0, confetti: [], log: [] };
  // ---- drawing
  function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
  function ballArt(x, y, r, spin) { X.save(); X.translate(x, y); X.rotate(spin); const g = X.createRadialGradient(-r * .35, -r * .35, r * .1, 0, 0, r); g.addColorStop(0, '#2bb3c0'); g.addColorStop(1, '#014b54'); X.fillStyle = g; X.beginPath(); X.arc(0, 0, r, 0, TAU); X.fill();
    X.strokeStyle = '#ffffff'; X.lineWidth = Math.max(1, r * .07); X.beginPath(); X.arc(0, 0, r, 0, TAU); X.moveTo(-r, 0); X.lineTo(r, 0); X.moveTo(0, -r); X.lineTo(0, r); X.stroke(); X.beginPath(); X.arc(-r * 1.25, 0, r * .9, -.9, .9); X.stroke(); X.beginPath(); X.arc(r * 1.25, 0, r * .9, Math.PI - .9, Math.PI + .9); X.stroke(); X.restore(); }
  function draw() {
    if (!W) return; X.setTransform(dpr, 0, 0, dpr, 0, 0);
    // sky, palms, the house, the pool, the deck
    const sky = X.createLinearGradient(0, 0, 0, H * .42); sky.addColorStop(0, '#bfe6ec'); sky.addColorStop(1, '#eef7f8'); X.fillStyle = sky; X.fillRect(0, 0, W, H * .42);
    X.fillStyle = '#ffffff'; X.fillRect(W * .08, H * .12, W * .84, H * .22); X.fillStyle = '#48555a'; X.beginPath(); X.moveTo(W * .04, H * .13); X.lineTo(W * .5, H * .04); X.lineTo(W * .96, H * .13); X.closePath(); X.fill();
    X.fillStyle = '#d9eef0'; for (let k = 0; k < 4; k++) { const x = W * (.14 + k * .2); X.fillRect(x, H * .17, W * .1, H * .1); } X.fillStyle = '#017785'; X.fillRect(W * .45, H * .22, W * .1, H * .12);
    for (const [px, s] of [[.05, 1], [.95, .9]]) palm(W * px, H * .36, Math.min(W, H) * .16 * s);
    X.fillStyle = '#f4efe6'; X.fillRect(0, H * .34, W, H * .66); X.strokeStyle = 'rgba(13,21,23,.06)'; X.lineWidth = 1; for (let y = H * .62; y < H; y += H * .045) { X.beginPath(); X.moveTo(0, y); X.lineTo(W, y); X.stroke(); } for (let k = 0; k <= 8; k++) { X.beginPath(); X.moveTo(W / 2 + (k - 4) * W * .14, H * .62); X.lineTo(W / 2 + (k - 4) * W * .2, H); X.stroke(); }
    const pg = X.createLinearGradient(0, H * .38, 0, H * .6); pg.addColorStop(0, '#2bb3c0'); pg.addColorStop(1, '#017785'); X.fillStyle = '#fff'; rr(W * .06 - 6, H * .38 - 6, W * .88 + 12, H * .2 + 12, 18); X.fill(); X.fillStyle = pg; rr(W * .06, H * .38, W * .88, H * .2, 14); X.fill();
    X.strokeStyle = 'rgba(255,255,255,.35)'; X.lineWidth = 2; for (let k = 0; k < 3; k++) { const y = H * (.42 + k * .055); X.beginPath(); for (let x = W * .08; x < W * .92; x += 20) X.lineTo(x, y + Math.sin((x + S.t * 60) / 22 + k) * 3); X.stroke(); }
    if (LOGO.complete && LOGO.naturalWidth) { const lw = Math.min(W * .3, 170), lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.globalAlpha = .9; X.drawImage(LOGO, W / 2 - lw / 2, H * .64, lw, lh); X.globalAlpha = 1; }
    // loungers
    // the hoop (pole, backboard with the Relaxtay logo, rim and net)
    const hx = G.hoopX(), hy = G.hoopY(), rim = G.rim();
    X.fillStyle = '#5f6d72'; X.fillRect(hx - 5, hy - rim * .6, 10, H * .365 - hy + rim * .6); X.fillStyle = 'rgba(0,0,0,.14)'; X.beginPath(); X.ellipse(hx, H * .365, rim * .9, rim * .18, 0, 0, TAU); X.fill();
    const bw = rim * 3.4, bh = rim * 2.2; X.fillStyle = '#ffffff'; rr(hx - bw / 2, hy - bh * .92, bw, bh, 8); X.fill(); X.strokeStyle = '#0d1517'; X.lineWidth = 2.5; X.stroke();
    X.strokeStyle = '#017785'; X.lineWidth = 3; X.strokeRect(hx - rim * .75, hy - bh * .55, rim * 1.5, bh * .5);
    if (LOGO.complete && LOGO.naturalWidth) { const lw = bw * .62, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.drawImage(LOGO, hx - lw / 2, hy - bh * .86, lw, lh); }
    const flight = S.ball, behind = flight && flight.phase === 'down';
    if (flight && !behind) {} // ball drawn later in front
    if (behind) drawBall();
    X.strokeStyle = '#fff'; X.lineWidth = 2; for (let k = -4; k <= 4; k++) { X.beginPath(); X.moveTo(hx + k * rim / 4.5, hy); X.lineTo(hx + k * rim / 7.5, hy + rim * 1.15 + (S.swish > 0 ? Math.sin(S.swish * 20 + k) * 3 : 0)); X.stroke(); }
    for (let k = 1; k <= 3; k++) { const yy = hy + k * rim * .36, ww = rim * (1 - k * .14); X.beginPath(); X.moveTo(hx - ww, yy); X.lineTo(hx + ww, yy); X.stroke(); }
    X.strokeStyle = '#0d1517'; X.lineWidth = Math.max(3, rim * .1); X.beginPath(); X.ellipse(hx, hy, rim, rim * .26, 0, 0, TAU); X.stroke();
    if (!behind) drawBall();
    // Relaxtay's turn tag and the aim guide
    if (S.state === 'play' && !S.ball && (S.turn === 'you' || TWO)) { X.save(); X.globalAlpha = .55 + .25 * Math.sin(S.t * 4); X.strokeStyle = '#fff'; X.lineWidth = 3; X.setLineDash([6, 8]); X.beginPath(); X.moveTo(G.ballX(), G.ballY() - G.ballR() - 8); X.lineTo(G.ballX(), G.ballY() - G.ballR() - H * .12); X.stroke(); X.setLineDash([]);
      X.fillStyle = '#fff'; X.beginPath(); const ay = G.ballY() - G.ballR() - H * .12; X.moveTo(G.ballX(), ay - 12); X.lineTo(G.ballX() - 10, ay + 4); X.lineTo(G.ballX() + 10, ay + 4); X.fill(); X.restore(); }
    if (vs && S.state === 'play') { X.save(); X.font = '800 15px Manrope, system-ui, sans-serif'; const s = TWO ? PN[S.turn === 'you' ? 0 : 1] + '’s shot' : S.turn === 'you' ? 'Your shot' : 'Relaxtay is shooting'; const w = X.measureText(s).width + 30; X.fillStyle = S.turn === 'you' ? '#017785' : '#0d1517'; rr(W / 2 - w / 2, H * .9 - 4, w, 34, 17); X.fill(); X.fillStyle = '#fff'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(s, W / 2, H * .9 + 13); X.restore(); }
    if (S.msgT > 0) { X.save(); X.globalAlpha = Math.min(1, S.msgT * 2); X.font = `400 ${Math.round(Math.min(W, H) * .1)}px Gilda, Georgia, serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineWidth = 7; X.strokeStyle = 'rgba(13,21,23,.5)'; X.strokeText(S.msg, W / 2, H * .5); X.fillStyle = '#fff'; X.fillText(S.msg, W / 2, H * .5); X.restore(); }
    for (const c of S.confetti) { X.fillStyle = c.c; X.save(); X.translate(c.x, c.y); X.rotate(c.a); X.fillRect(-4, -2, 8, 4); X.restore(); }
  }
  function palm(x, y, s) { X.strokeStyle = '#8a6a3c'; X.lineWidth = s * .08; X.beginPath(); X.moveTo(x, y); X.quadraticCurveTo(x + s * .1, y - s * .6, x - s * .05, y - s * 1.1); X.stroke(); X.fillStyle = '#2fa36b';
    for (let k = 0; k < 6; k++) { X.save(); X.translate(x - s * .05, y - s * 1.1); X.rotate(-Math.PI / 2 + (k - 2.5) * .55); X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(s * .3, -s * .14, s * .6, s * .1); X.quadraticCurveTo(s * .3, s * .04, 0, 0); X.fill(); X.restore(); } }
  function drawBall() { const b = S.ball, R = G.ballR();
    if (!b) { if (S.state === 'play' || S.state === 'ready') { X.fillStyle = 'rgba(0,0,0,.15)'; X.beginPath(); X.ellipse(G.ballX(), G.ballY() + R * .95, R * .9, R * .25, 0, 0, TAU); X.fill(); ballArt(G.ballX() + (S.drag ? S.drag.dx * .08 : 0), G.ballY() + (S.drag ? Math.min(0, S.drag.dy) * .05 : 0), R, 0); } return; }
    X.fillStyle = 'rgba(0,0,0,.12)'; X.beginPath(); X.ellipse(b.x, b.groundY, b.r * .9, b.r * .25, 0, 0, TAU); X.fill(); ballArt(b.x, b.y, b.r, b.spin); }
  // ---- a shot: ex (rim widths sideways), pe (power error) -> a flight that shows the result
  function shoot(ex, pe, who) {
    const res = judge(ex, pe, tol), x0 = G.ballX(), y0 = G.ballY(), R = G.ballR(), dur = .95;
    S.ball = { who, res, t: 0, dur, x0, y0, x: x0, y: y0, r: R, ex, pe, spin: 0, phase: 'up', groundY: y0 + R * .95, counted: false };
    if (who === 'you') { S.shots++; TIP.style.display = 'none'; }
  }
  function flight(dt) { const b = S.ball; b.t += dt; const f = Math.min(1, b.t / b.dur), hx = G.hoopX(), hy = G.hoopY(), rim = G.rim();
    const made = b.res === 'swish' || b.res === 'rim-in' || b.res === 'bank';
    const tx = hx + b.ex * rim * (made ? .25 : 1), ty = hy - rim * .2 + (b.res === 'short' ? rim * (1 + -b.pe * 3) : 0) - (b.res === 'long' || b.res === 'bank' ? rim * 1.2 : 0);
    if (f < 1) { const e = f; b.x = b.x0 + (tx - b.x0) * e; b.y = b.y0 + (ty - b.y0) * e - Math.sin(Math.PI * Math.min(1, e)) * H * .22; b.r = G.ballR() * (1 - .52 * e); b.spin -= dt * 8; b.phase = e > .55 ? 'down' : 'up'; b.groundY = b.y0 + G.ballR() * .95 - (b.y0 - hy - H * .3) * e; return; }
    // after the arc: fall through the net, bounce off the rim or the board, or drop short
    if (!b.after) { b.after = 0; b.ax = b.x; b.ay = b.y; b.vx = made ? (hx - b.x) * 4 : (b.res === 'rim-out' ? (b.ex >= 0 ? 1 : -1) * rim * 3 : b.res === 'wide' ? (b.ex >= 0 ? 1 : -1) * rim : (Math.random() - .5) * rim * 2); b.vy = made ? H * .1 : -H * .25; if (b.res === 'bank') { b.vy = H * .2; b.vx = (hx - b.x) * 5; } if (b.res === 'long') { b.vy = -H * .1; } }
    b.after += dt; b.vy += H * 1.9 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.phase = made && b.after < .35 ? 'down' : 'up'; b.spin -= dt * 6;
    if (made && !b.counted && b.y > hy + rim * .5) { b.counted = true; score(b.who, b.res); }
    if (b.after > .85) { if (!b.counted) { b.counted = true; miss(b.who, b.res); } S.ball = null; nextTurn(); } }
  function say(m) { S.msg = m; S.msgT = 1.1; }
  function score(who, res) { S.swish = .8; if (who === 'you') { S.made++; S.streak++; S.best = Math.max(S.best, S.streak); say(res === 'swish' ? 'Swish!' : res === 'bank' ? 'Off the glass!' : 'Nice shot!');
      for (let k = 0; k < 18; k++) S.confetti.push({ x: G.hoopX(), y: G.hoopY(), vx: (Math.random() - .5) * 320, vy: -Math.random() * 300, a: Math.random() * 6, c: ['#017785', '#0d1517', '#ffffff', '#80c6ce'][k % 4], life: 1.2 }); }
    else { S.rx++; say(TWO ? PN[1] + ' scores!' : 'Relaxtay scores'); } hud(); }
  function miss(who, res) { if (who === 'you') { S.streak = 0; say(res === 'short' ? 'A bit short' : res === 'long' ? 'Too long' : res === 'wide' ? 'Wide' : 'Rimmed out'); } else say(TWO ? PN[1] + ' missed' : 'Relaxtay missed'); hud(); }
  function nextTurn() {
    if (vs) { if (S.turn === 'you') { S.turn = 'rx'; S.rxWait = .7; if (TWO) S.streak = 0; } else { S.rshots++; S.turn = 'you'; }
      const doneRegular = S.shots >= SHOTS && S.rshots >= SHOTS && S.turn === 'you';
      if (doneRegular && S.made !== S.rx) return end(S.made > S.rx);
      if (doneRegular && S.shots >= SHOTS + 5) return end(S.made > S.rx);   // long sudden death: a draw counts as a miss
      if (TWO) ctx.status(S.shots >= SHOTS ? `Tied! Sudden death: ${S.turn === 'you' ? PN[0] : PN[1]} shoots.` : S.turn === 'you' ? `${PN[0]}’s shot (${S.shots + 1} of ${SHOTS}). Then pass to ${PN[1]}.` : `${PN[1]}’s shot (${S.rshots + 1} of ${SHOTS}).`);
      else if (S.turn === 'you') ctx.status(S.shots >= SHOTS ? 'Tied! Sudden death: one more each.' : `Your shot (${S.shots + 1} of ${SHOTS}).`); else ctx.status('Relaxtay is shooting…');
      return; }
    if (S.made >= goal) return end(true);
  }
  function relaxtayShot() {   // Relaxtay is good but not perfect: about 6 in 10 go in
    const r = Math.random(); let ex, pe; if (r < .6) { ex = (Math.random() - .5) * .7; pe = (Math.random() - .5) * .18; } else { ex = (Math.random() < .5 ? -1 : 1) * (.85 + Math.random() * .6); pe = (Math.random() - .5) * .5; }
    shoot(ex, pe, 'rx'); }
  let hudKey = '';
  function hud() { const k = [S.made, S.rx, Math.ceil(S.time), S.streak, S.shots, S.rshots].join('|'); if (k === hudKey) return; hudKey = k;
    stage.querySelector('#hoA').textContent = S.made; if (vs) { stage.querySelector('#hoB').textContent = S.rx; stage.querySelector('#hoN').textContent = (S.shots >= SHOTS ? 'Extra' : Math.min(SHOTS, S.shots + (S.turn === 'you' ? 1 : 0)) + '/' + SHOTS); }
    else { stage.querySelector('#hoT').textContent = Math.max(0, Math.ceil(S.time)); stage.querySelector('#hoS').textContent = S.streak; } }
  function update(dt) { S.t += dt; S.msgT = Math.max(0, S.msgT - dt); S.swish = Math.max(0, S.swish - dt);
    for (const c of S.confetti) { c.vy += 600 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.a += dt * 6; c.life -= dt; } S.confetti = S.confetti.filter(c => c.life > 0);
    if (S.state !== 'play') return;
    if (!vs) { S.time -= dt; if (S.time <= 0 && !S.ball) { S.time = 0; hud(); return end(S.made >= goal); } }
    if (S.ball) flight(dt); else if (vs && !TWO && S.turn === 'rx') { S.rxWait -= dt; if (S.rxWait <= 0) relaxtayShot(); }
    hud(); }
  let raf = 0, lastT = 0, done = false, destroyed = false; const fps = { n: 0, t: 0, frames: 0, slow: 0, last: 0, cost: 0 };
  function loop(t) { raf = 0; if (done) return; const dtr = lastT ? (t - lastT) / 1000 : 1 / 60; lastT = t; const dt = Math.min(1 / 30, dtr);
    fps.frames++; if (fps.last && t - fps.last > 25) fps.slow++; fps.last = t; fps.n++; fps.t += dtr; if (fps.t >= 1) { stage._hoops.fps = Math.round(fps.n / fps.t); fps.n = 0; fps.t = 0; }
    const c0 = performance.now(); update(dt); draw(); fps.cost = fps.cost * .95 + (performance.now() - c0) * .05; raf = requestAnimationFrame(loop); }
  function card(title, text) { OV.innerHTML = `<div class="ho-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><h3>${title}</h3><p>${text}</p></div>`; OV.style.display = ''; }
  function end(won) { if (S.state === 'over') return; S.state = 'over'; hud(); const pct = S.shots ? Math.round(S.made / S.shots * 100) : 0;
    if (TWO) { const tie = S.made === S.rx, w = S.made > S.rx ? PN[0] : PN[1], hi = Math.max(S.made, S.rx), lo = Math.min(S.made, S.rx); card(tie ? 'Draw' : w + ' wins!', `${hi} to ${lo}.`); ctx.status(tie ? `Draw, ${hi} to ${lo}.` : `${w} won ${hi} to ${lo}!`); setTimeout(() => !destroyed && (tie ? ctx.lose({ title: 'Draw', text: `${hi} to ${lo} after sudden death.` }) : ctx.win({ title: w + ' wins!', text: `${w} won ${hi} to ${lo} at Poolside Hoops. 2 players · just for fun.` })), 1100); return; }
    if (vs) { if (won) { card('You beat Relaxtay!', `${S.made} to ${S.rx}.`); ctx.status(`You won ${S.made} to ${S.rx}!`); setTimeout(() => !destroyed && ctx.win({ text: `You beat Relaxtay ${S.made} to ${S.rx} at Poolside Hoops!`, score: S.made * 100 + S.best * 10 }), 1100); }
      else { const tie = S.made === S.rx; card(tie ? 'Draw' : 'Relaxtay won', `${S.made} to ${S.rx}.`); ctx.status(tie ? `Draw, ${S.made} to ${S.rx}.` : `Relaxtay won ${S.rx} to ${S.made}.`); setTimeout(() => !destroyed && ctx.lose({ title: tie ? 'Draw' : 'Relaxtay won', text: tie ? `${S.made} to ${S.rx} after sudden death. Try again!` : `Relaxtay made ${S.rx} and you made ${S.made}. Swipe straight up, about a third of the way up the screen.` }), 1100); }
      return; }
    if (won) { card('Nice shooting!', `${S.made} baskets, ${pct}% from the pool deck.`); ctx.status(`${S.made} baskets!`); setTimeout(() => !destroyed && ctx.win({ text: `You made ${S.made} baskets by the pool${S.best > 2 ? `, with a streak of ${S.best}` : ''}!`, score: S.made * 100 + S.best * 10 }), 1100); }
    else { card("Time's up", `${S.made} of ${goal} baskets.`); ctx.status(`Time's up: ${S.made} of ${goal}.`); setTimeout(() => !destroyed && ctx.lose({ title: "Time's up", text: `You made ${S.made} of the ${goal} baskets you needed. Swipe straight up, about a third of the way up the screen.` }), 1100); } }
  function start() { if (S.state !== 'ready') return; fitBox(true); OV.style.display = 'none'; S.state = 'play'; lastT = 0; ctx.status(TWO ? `${PN[0]}’s shot (1 of ${SHOTS}). Then pass to ${PN[1]}.` : vs ? `Your shot (1 of ${SHOTS}).` : `Make ${goal} baskets in ${T0} seconds.`); raf = raf || requestAnimationFrame(loop); }
  stage.querySelector('#hoGo').addEventListener('click', start);
  // ---- swipe to shoot
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('.ho-card')) return; e.preventDefault(); if (S.state !== 'play' || S.ball || (!TWO && S.turn !== 'you')) return; S.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), dx: 0, dy: 0 }; try { BOX.setPointerCapture(e.pointerId); } catch (_) { } });
  BOX.addEventListener('pointermove', e => { const d = S.drag; if (!d || d.id !== e.pointerId) return; d.dx = e.clientX - d.x; d.dy = e.clientY - d.y; });
  BOX.addEventListener('pointerup', e => { const d = S.drag; if (!d || d.id !== e.pointerId) return; S.drag = null; const dx = e.clientX - d.x, dy = d.y - e.clientY;
    if (dy < 24) { if (dy < -24 || Math.abs(dx) > 24) say('Swipe up'); return; }
    const r = BOX.getBoundingClientRect(), sc = H / r.height, upPx = dy * sc, sidePx = dx * sc;
    // the ball heads where the swipe points; the swipe's length is the power (a third of the court is perfect)
    const travel = G.ballY() - G.hoopY(), aimX = G.ballX() + sidePx / Math.max(1, upPx) * travel;
    const lead = mode === 'moving' ? Math.sin((S.t + .95) * 1.1) * W * .28 - Math.sin(S.t * 1.1) * W * .28 : 0;   // where the moving hoop will be when the ball gets there
    const ex = (aimX - (G.hoopX() + lead)) / G.rim(), pe = upPx / G.ideal() - 1;
    stage._hoops.lastShot = { ex, pe, res: judge(ex, pe, tol) }; shoot(ex, pe, TWO ? S.turn : 'you'); });
  BOX.addEventListener('pointercancel', () => { S.drag = null; });
  BOX.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
  const kd = e => { if ((e.key === 'Enter' || e.key === ' ') && S.state === 'ready') { e.preventDefault(); start(); } };
  document.addEventListener('keydown', kd);
  ctx.status(TWO ? `2 players, ${SHOTS} shots each. Tap Start.` : vs ? `Take turns with Relaxtay, ${SHOTS} shots each. Tap Start.` : `Make ${goal} baskets in ${T0} seconds. Tap Start.`);
  const PN = ['Player 1', 'Player 2']; let NMC = null;
  if (TWO) import('../names.js' + new URL(import.meta.url).search).then(m => { if (destroyed) return; NMC = m.players(stage, { game: 'hoops', variant: V.id, seats: [{ name: PN[0], label: 'Shoots first', color: '#017785' }, { name: PN[1], label: 'Shoots second', color: '#0d1517' }], onNames: n => { PN[0] = n[0]; PN[1] = n[1]; m.paint(stage, PN); } }); });
  stage._hoops = { S, G, start, judge, two: TWO, names: PN, fps: 0, fpsStats: fps, get W() { return W; }, get H() { return H; } };
  LOGO.onload = draw; fitBox(false); size(); const onRz = () => fitBox(false); window.addEventListener('resize', onRz); if (window.visualViewport) visualViewport.addEventListener('resize', onRz); window.addEventListener('orientationchange', onRz); setTimeout(onRz, 350);
  raf = requestAnimationFrame(loop);
  return { destroy() { destroyed = true; done = true; if (NMC) NMC.destroy(); cancelAnimationFrame(raf); if (RO) RO.disconnect(); document.removeEventListener('keydown', kd); window.removeEventListener('resize', onRz); if (window.visualViewport) visualViewport.removeEventListener('resize', onRz); window.removeEventListener('orientationchange', onRz); const sp = document.getElementById('hoSafe'); if (sp) sp.remove(); } };
}

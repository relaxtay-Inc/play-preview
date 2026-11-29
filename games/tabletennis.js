// Poolhouse Table Tennis: you against Relaxtay, first to 11 (win by 2). Drag your paddle, meet the ball after it bounces on your side.
// Where the ball meets the paddle aims the return: the centre sends it straight, the edges angle it (too far out and it misses the table).
export const TW = 72, TL = 100, NET = 2.6, G = 70, BR = 1.15, PR = 7.4;
export const LEVELS = { easy: { speed: 34, err: .14, T: [.95, 1.1], aim: .35, react: .38 }, medium: { speed: 44, err: .08, T: [.75, .95], aim: .65, react: .26 }, hard: { speed: 56, err: .045, T: [.62, .8], aim: .95, react: .16 } };
export function mount(stage, ctx) {
  if (ctx.variant && ctx.variant.friend) { let F = null, dead = false; import('./tabletennis-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev3-tabletennis: Play on 2 devices (tabletennis-friend.js)
  const V = ctx.variant || {}, level = V.ai || 'medium', L = LEVELS[level] || LEVELS.medium, TO = V.to || 11, ROOM = V.room || 'Pause & Play';
  stage.innerHTML = `<style>
  .tt-wrap{display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none}
  .tt-hud{display:flex;gap:8px}.tt-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .tt-hud b{font-size:18px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.tt-hud small{font-weight:700;color:var(--muted);font-size:12px}
  .tt-box{position:relative;width:100%;height:clamp(320px,calc(100svh - 330px),1060px);border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#1d2527;touch-action:none}
  .tt-c{display:block;width:100%;height:100%;touch-action:none}
  .tt-ov{position:absolute;inset:0;display:flex;align-items:flex-start;justify-content:center;padding:18px;padding-top:max(18px,min(14%,90px));background:rgba(13,21,23,.35)}
  .tt-card{background:#fff;border-radius:22px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(13,21,23,.3);text-align:center;width:min(92%,420px)}
  .tt-card img{width:min(62%,220px);height:auto;display:block;margin:0 auto 10px}
  .tt-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:4px 0 6px}.tt-card p{margin:0 0 14px;color:var(--ink2);font-size:15px;line-height:1.4}
  .tt-card .k{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--brand);margin-bottom:2px}
  .tt-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  @media (max-width:600px){.tt-hud b{font-size:16px}.tt-hud div{padding:5px 8px}}
  </style><div class="tt-wrap"><div class="tt-hud"><div><small>You</small><b id="ttA">0</b></div><div><small>Relaxtay</small><b id="ttB">0</b></div><div><small>Serve</small><b id="ttS">You</b></div></div>
  <div class="tt-box" id="ttBox"><canvas class="tt-c" id="ttC" aria-label="A table tennis table. Drag your teal paddle at the bottom to return the ball."></canvas>
  <div class="tt-ov" id="ttO"><div class="tt-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="k">${ROOM} game room</div><h3>Table Tennis</h3><p>You against Relaxtay${level === 'hard' ? ' (hard)' : level === 'easy' ? ' (easy)' : ''}. First to ${TO} points, win by 2.<br>Drag your teal paddle along the bottom. Meet the ball after it bounces on your side: hit it with the middle to send it straight, the edge to angle it.</p><button class="tt-go" id="ttGo">Play</button></div></div></div></div>`;
  const C = stage.querySelector('#ttC'), X = C.getContext('2d'), OV = stage.querySelector('#ttO'), BOX = stage.querySelector('#ttBox');
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo-white.png';
  // world: table x 0..TW, y 0..TL (Relaxtay's end at y=0, yours at y=TL); paddles live beyond the ends
  const YMIN = -18, YMAX = TL + 18, XM = 12;
  let W = 0, H = 0, dpr = 1, sc = 4, ox = 0, oy = 0;
  function layout() { sc = Math.min((W - 12) / (TW + XM * 2), (H - 12) / (YMAX - YMIN)); ox = (W - TW * sc) / 2; oy = (H - (YMAX - YMIN) * sc) / 2 - YMIN * sc; }
  function size() { const r = C.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, r.width); H = Math.max(200, r.height); C.width = Math.round(W * dpr); C.height = Math.round(H * dpr); layout(); draw(); }
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(C);
  function fitBox(scrollNow) { const top = document.querySelector('.top'), tab = document.querySelector('.tabbar'), topH = top ? top.getBoundingClientRect().height : 0,
      tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, wrap = BOX.parentElement, hudH = wrap.firstElementChild.getBoundingClientRect().height, vh = window.innerHeight, STE = document.getElementById('status'), stOff = STE ? Math.max(0, Math.min(80, wrap.getBoundingClientRect().top - STE.getBoundingClientRect().top)) : 0, fixed = stOff + hudH + 10 + 14;
    const bw = BOX.getBoundingClientRect().width, want = bw * (YMAX - YMIN) / (TW + XM * 2) + 12;
    const avail = vh - topH - tabH - fixed, natural = vh - Math.max(tabH, __rpSafeB()) - (wrap.getBoundingClientRect().top + window.scrollY) - fixed + stOff, cap = Math.min(1060, want);
    const h = Math.max(300, Math.min(cap, natural)); BOX.style.height = Math.round(h) + 'px';
    if (scrollNow) { const wt = wrap.getBoundingClientRect().top; if (wt + fixed + h > vh - tabH + 2 || wt - stOff < topH) window.scrollTo({ top: Math.max(0, window.scrollY + wt - stOff - topH - 6), behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' }); } }
  const S = { state: 'ready', you: 0, rx: 0, server: 'you', serves: 0, ball: null, me: { x: TW / 2, y: TL + 12, tx: TW / 2, ty: TL + 12, vx: 0, vy: 0 }, ai: { x: TW / 2, y: -12, tx: TW / 2, ty: -12 }, pause: 0, msg: '', msgT: 0, speed: 1, t: 0, rally: 0, longest: 0, aiPlan: null };
  const tx = x => ox + x * sc, ty = y => oy + y * sc;
  function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
  function paddle(p, mine) { const x = tx(p.x), y = ty(p.y), r = PR * sc; X.save(); X.translate(x, y);
    X.fillStyle = 'rgba(0,0,0,.25)'; X.beginPath(); X.ellipse(r * .1, r * .25, r * 1.02, r * .95, 0, 0, 7); X.fill();
    X.fillStyle = mine ? '#cfd8da' : '#59666a'; X.fillRect(-r * .16, mine ? r * .7 : -r * 1.45, r * .32, r * .75);
    X.fillStyle = mine ? '#017785' : '#0d1517'; X.beginPath(); X.ellipse(0, 0, r, r * .9, 0, 0, 7); X.fill(); X.lineWidth = Math.max(1.5, r * .08); X.strokeStyle = mine ? '#014b54' : '#3d4548'; X.stroke();
    X.strokeStyle = 'rgba(255,255,255,.35)'; X.lineWidth = 1; X.beginPath(); X.ellipse(0, 0, r * .35, r * .3, 0, 0, 7); X.stroke(); X.restore(); }
  function draw() { if (!W) return; X.setTransform(dpr, 0, 0, dpr, 0, 0);
    const bg = X.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, Math.max(W, H) * .7); bg.addColorStop(0, '#3a4548'); bg.addColorStop(1, '#151c1e'); X.fillStyle = bg; X.fillRect(0, 0, W, H);
    X.fillStyle = 'rgba(255,255,255,.04)'; for (let i = -10; i < 30; i++) X.fillRect(0, ty(i * 8), W, sc * 4);
    // table
    X.fillStyle = 'rgba(0,0,0,.35)'; X.fillRect(tx(0) + 6, ty(0) + 10, TW * sc, TL * sc);
    X.fillStyle = '#017785'; X.fillRect(tx(0), ty(0), TW * sc, TL * sc);
    X.strokeStyle = '#ffffff'; X.lineWidth = Math.max(2, sc * .55); X.strokeRect(tx(0) + X.lineWidth / 2, ty(0) + X.lineWidth / 2, TW * sc - X.lineWidth, TL * sc - X.lineWidth);
    X.lineWidth = Math.max(1, sc * .25); X.beginPath(); X.moveTo(tx(TW / 2), ty(0)); X.lineTo(tx(TW / 2), ty(TL)); X.stroke();
    if (LOGO.complete && LOGO.naturalWidth) { const lw = TW * sc * .46, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.globalAlpha = .2; X.drawImage(LOGO, tx(TW / 2) - lw / 2, ty(TL * .75) - lh / 2, lw, lh); X.save(); X.translate(tx(TW / 2), ty(TL * .25)); X.rotate(Math.PI); X.drawImage(LOGO, -lw / 2, -lh / 2, lw, lh); X.restore(); X.globalAlpha = 1; }
    // net
    X.fillStyle = 'rgba(0,0,0,.3)'; X.fillRect(tx(-3), ty(TL / 2) + sc * .4, (TW + 6) * sc, sc * 1.4);
    X.fillStyle = '#0d1517'; X.fillRect(tx(-3), ty(TL / 2) - sc * .5, (TW + 6) * sc, sc * 1.1); X.fillStyle = '#ffffff'; X.fillRect(tx(-3), ty(TL / 2) - sc * .5, (TW + 6) * sc, sc * .35);
    X.fillStyle = '#3d4548'; X.fillRect(tx(-3.6), ty(TL / 2) - sc * 1.2, sc * 1.2, sc * 2.4); X.fillRect(tx(TW + 2.4), ty(TL / 2) - sc * 1.2, sc * 1.2, sc * 2.4);
    X.fillStyle = 'rgba(255,255,255,.65)'; X.font = `800 ${Math.max(9, Math.round(sc * 2.6))}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.textAlign = 'left'; X.fillText('RELAXTAY', 12, ty(YMIN) + sc * 2.2); X.fillText('YOU', 12, ty(YMAX) - sc * 2.2); X.textAlign = 'right'; X.fillText(ROOM.toUpperCase(), W - 12, ty(YMIN) + sc * 2.2); X.textAlign = 'center';
    paddle(S.ai, false);
    const b = S.ball; if (b) { X.fillStyle = 'rgba(0,0,0,.3)'; X.beginPath(); X.ellipse(tx(b.x), ty(b.y), BR * sc * 1.1, BR * sc * .8, 0, 0, 7); X.fill();
      const lift = b.z * sc * .55, r = BR * sc * (1 + b.z * .025); X.fillStyle = '#ffffff'; X.beginPath(); X.arc(tx(b.x), ty(b.y) - lift, r, 0, 7); X.fill(); X.strokeStyle = 'rgba(13,21,23,.35)'; X.lineWidth = 1; X.stroke(); }
    paddle(S.me, true);
    if (S.msgT > 0 && S.msg) { X.font = `800 ${W < 500 ? 16 : 20}px Manrope,system-ui,sans-serif`; const mw = X.measureText(S.msg).width + 36, mh = W < 500 ? 38 : 46, my = ty(TL / 2) - mh - sc * 4; X.globalAlpha = Math.min(1, S.msgT * 3); X.fillStyle = 'rgba(13,21,23,.86)'; rr(W / 2 - mw / 2, my, mw, mh, mh / 2); X.fill(); X.fillStyle = '#fff'; X.textBaseline = 'middle'; X.fillText(S.msg, W / 2, my + mh / 2 + 1); X.globalAlpha = 1; } }
  function say(m, t = 1.1) { S.msg = m; S.msgT = t; }
  function hud() { stage.querySelector('#ttA').textContent = S.you; stage.querySelector('#ttB').textContent = S.rx; stage.querySelector('#ttS').textContent = S.server === 'you' ? 'You' : 'Relaxtay'; }
  // ---- ball flight: aim to land at (lx, ly) in T seconds, launched from height z0
  function launch(from, lx, ly, T, who) { const b = S.ball || {}; const z0 = 4.5, vx = (lx - from.x) / T, vy = (ly - from.y) / T; let vz = (G * T * T / 2 - z0) / T;
    // keep it over the net: if the arc is too low at the net, lift it
    const tn = (TL / 2 - from.y) / vy; if (tn > 0 && tn < T) { const zn = z0 + vz * tn - G * tn * tn / 2; if (zn < NET + 1.2) vz += (NET + 1.2 - zn) / tn; }
    S.ball = { x: from.x, y: from.y + (who === 'you' ? -1 : 1), z: z0, vx, vy, vz, by: who, bounces: 0, net: false, t0: S.t }; }
  function returnShot(who, p) { const b = S.ball, side = who === 'you' ? -1 : 1; // -1: toward Relaxtay's half (y 0..50)
    const off = Math.max(-1.6, Math.min(1.6, (b.x - p.x) / PR)); let lx, ly, T;
    if (who === 'you') { const push = Math.max(0, -p.vy); T = Math.max(.5, Math.min(.95, .85 - push * .004)); lx = TW / 2 + off * TW * .5 + (b.x - TW / 2) * .3 + p.vx * .04; ly = 12 + Math.random() * 22 - Math.min(8, push * .05); T *= Math.max(.6, 1 - S.rally * .03); }
    else { T = (L.T[0] + Math.random() * (L.T[1] - L.T[0])) * Math.max(.62, 1 - S.rally * .025); const corner = Math.random() < L.aim ? (S.me.x > TW / 2 ? 1 : -1) * -1 : (Math.random() - .5) * 2; lx = TW / 2 + corner * TW * .36 * Math.min(1, .5 + L.aim * .5); ly = TL - 12 - Math.random() * 22;
      if (Math.random() < L.err * (1 + S.rally * .06)) { const k = Math.random(); if (k < .4) lx = Math.random() < .5 ? -5 : TW + 5; else if (k < .75) ly = TL + 8; else ly = TL / 2 + 1.5; } }
    launch({ x: b.x, y: who === 'you' ? Math.min(b.y, TL + 4) : Math.max(b.y, -4) }, lx, ly, T, who); S.rally++; }
  function serve() { const who = S.server; S.ball = null; S.pause = 0; S.rally = 0;
    const from = who === 'you' ? { x: S.me.x, y: TL + 3 } : { x: S.ai.x, y: -3 }; const lx = TW / 2 + (Math.random() - .5) * TW * .6, ly = who === 'you' ? 14 + Math.random() * 20 : TL - 14 - Math.random() * 20;
    launch(from, Math.max(6, Math.min(TW - 6, lx)), ly, 1.05, who); }
  function point(to, why) { if (S.state !== 'play') return; S.ball = null; if (to === 'you') { S.you++; say(why || 'Your point'); } else { S.rx++; say(why || 'Relaxtay’s point'); } S.longest = Math.max(S.longest, S.rally);
    const tot = S.you + S.rx, deuce = S.you >= TO - 1 && S.rx >= TO - 1; if ((S.you >= TO || S.rx >= TO) && Math.abs(S.you - S.rx) >= 2) return end(S.you > S.rx);
    S.serves++; if (S.serves >= (deuce ? 1 : 2)) { S.serves = 0; S.server = S.server === 'you' ? 'rx' : 'you'; }
    hud(); S.pause = 1.2; ctx.status(`You ${S.you} · Relaxtay ${S.rx}. ${S.server === 'you' ? 'Your serve.' : 'Relaxtay serves.'}`); }
  function physics(dt) { const b = S.ball; if (!b) return; const sub = 4, h = dt / sub;
    for (let k = 0; k < sub && S.ball; k++) { const py = b.y; b.vz -= G * h; b.x += b.vx * h; b.y += b.vy * h; b.z += b.vz * h;
      // net
      if (!b.net && (py - TL / 2) * (b.y - TL / 2) <= 0 && b.z < NET) { b.net = true; b.vy *= -.15; b.vx *= .3; b.y = TL / 2 + (py < TL / 2 ? -.5 : .5); say('Net!', .8); }
      if (b.z <= 0) { const onT = b.x >= 0 && b.x <= TW && b.y >= 0 && b.y <= TL, half = b.y < TL / 2 ? 'rx' : 'you', recv = b.by === 'you' ? 'rx' : 'you';
        if (onT) { if (half === b.by) return point(recv, b.net ? 'Into the net' : 'Fault'); b.bounces++; if (b.bounces >= 2) return point(b.by, recv === 'you' ? 'Missed it' : 'Relaxtay missed'); b.z = 0; b.vz = Math.abs(b.vz) * .82; }
        else { return b.bounces ? point(b.by, recv === 'you' ? 'Missed it' : 'Relaxtay missed') : point(recv, b.by === 'you' ? 'Out' : 'Relaxtay hit it out'); } }
      // paddles: you can only hit after the ball bounced on your side
      if (b.by === 'rx' && b.bounces === 1 && b.vy > 0 && b.z < 16) { const p = S.me; if (Math.abs(b.y - p.y) < 2.4 + Math.abs(b.vy) * h && Math.abs(b.x - p.x) < PR + BR) { returnShot('you', p); return; } }
      if (b.by === 'you' && b.bounces === 1 && b.vy < 0 && b.z < 16) { const p = S.ai; if (Math.abs(b.y - p.y) < 2.4 + Math.abs(b.vy) * h && Math.abs(b.x - p.x) < PR + BR) { returnShot('rx', p); return; } } } }
  function aiMove(dt) { const a = S.ai, b = S.ball; let gx = TW / 2, gy = -12;
    if (b && b.by === 'you' && b.vy < 0 && (S.t - (b.t0 || 0)) > L.react) { // predict where the ball crosses our paddle line after its bounce
      const line = -10; let x = b.x, y = b.y, z = b.z, vx = b.vx, vy = b.vy, vz = b.vz, bn = b.bounces; for (let i = 0; i < 400; i++) { const h = 1 / 120; vz -= G * h; x += vx * h; y += vy * h; z += vz * h; if (z <= 0 && bn < 1 && y >= 0 && y <= TL) { bn++; z = 0; vz = Math.abs(vz) * .82; } if (y <= line && bn >= 1) break; if (z < -5) break; }
      gx = x; gy = Math.max(-15, Math.min(-6, y)); }
    if (b && b.by === 'you' && b.vy < 0 && (S.t - (b.t0 || 0)) <= L.react) { gx = a.x; gy = a.y; }
    a.tx = gx; a.ty = gy; const dx = a.tx - a.x, dy = a.ty - a.y, d = Math.hypot(dx, dy), st = L.speed * dt; if (d <= st) { a.x = a.tx; a.y = a.ty; } else { a.x += dx / d * st; a.y += dy / d * st; } }
  function meMove(dt) { const m = S.me, nx = m.tx, ny = Math.max(TL + 3, Math.min(YMAX - 3, m.ty)); m.vx = (nx - m.x) / Math.max(dt, 1e-3); m.vy = (ny - m.y) / Math.max(dt, 1e-3); m.x = Math.max(-XM + 2, Math.min(TW + XM - 2, nx)); m.y = ny; }
  function update(dt) { S.msgT = Math.max(0, S.msgT - dt); if (S.state !== 'play') return; S.t += dt; meMove(dt); aiMove(dt);
    if (!S.ball) { S.pause -= dt; if (S.pause <= 0) serve(); return; } const sub = 3; for (let i = 0; i < sub && S.ball && S.state === 'play'; i++) physics(dt / sub); }
  let raf = 0, lastT = 0, done = false, destroyed = false; const fps = { n: 0, t: 0, frames: 0, slow: 0, last: 0, cost: 0 };
  function loop(t) { raf = 0; if (done) return; const dtr = lastT ? (t - lastT) / 1000 : 1 / 60; lastT = t; const dt = Math.min(1 / 30, dtr) * S.speed;
    fps.frames++; if (fps.last && t - fps.last > 25) fps.slow++; fps.last = t; fps.n++; fps.t += dtr; if (fps.t >= 1) { api.fps = Math.round(fps.n / fps.t); fps.n = 0; fps.t = 0; }
    const c0 = performance.now(); update(dt); draw(); fps.cost = fps.cost * .95 + (performance.now() - c0) * .05; raf = requestAnimationFrame(loop); }
  function card(title, text) { OV.innerHTML = `<div class="tt-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="k">${ROOM} game room</div><h3>${title}</h3><p>${text}</p></div>`; OV.style.display = ''; }
  function end(won) { if (S.state === 'over') return; S.state = 'over'; hud(); draw();
    if (won) { card('You beat Relaxtay!', `${S.you} to ${S.rx}.`); ctx.status(`You won ${S.you} to ${S.rx}!`); setTimeout(() => !destroyed && ctx.win({ text: `You beat Relaxtay ${S.you} to ${S.rx} at Table Tennis in the ${ROOM} game room!`, score: S.you * 60 + S.longest * 20 }), 1100); }
    else { card('Relaxtay won', `${S.rx} to ${S.you}.`); ctx.status(`Relaxtay won ${S.rx} to ${S.you}.`); setTimeout(() => !destroyed && ctx.lose({ title: 'Relaxtay won', text: `Relaxtay won ${S.rx} to ${S.you}. Slide your paddle under the ball after it bounces, and hit it with the middle of the paddle.` }), 1100); } }
  function start() { if (S.state !== 'ready') return; fitBox(true); OV.style.display = 'none'; S.state = 'play'; lastT = 0; S.pause = .9; hud(); ctx.status(`First to ${TO}. Your serve.`); raf = raf || requestAnimationFrame(loop); }
  stage.querySelector('#ttGo').addEventListener('click', start);
  const toW = e => { const r = C.getBoundingClientRect(); return [(e.clientX - r.left - ox) / sc, (e.clientY - r.top - oy) / sc]; };
  let pid = null;
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('.tt-card')) return; e.preventDefault(); pid = e.pointerId; const [x, y] = toW(e); S.me.tx = x; S.me.ty = y; try { BOX.setPointerCapture(e.pointerId); } catch (_) { } });
  BOX.addEventListener('pointermove', e => { if (pid !== e.pointerId) return; const [x, y] = toW(e); S.me.tx = x; S.me.ty = y; });
  const up = e => { if (e.pointerId === pid) pid = null; }; BOX.addEventListener('pointerup', up); BOX.addEventListener('pointercancel', up);
  BOX.addEventListener('touchmove', e => { if (S.state !== 'ready') e.preventDefault(); }, { passive: false });
  const kd = e => { if ((e.key === 'Enter' || e.key === ' ') && S.state === 'ready') { e.preventDefault(); start(); } };
  document.addEventListener('keydown', kd);
  ctx.status(`First to ${TO} against Relaxtay. Tap Play.`);
  const api = stage._tabletennis = { S, start, toScreen: (x, y) => { const r = C.getBoundingClientRect(); return [r.left + ox + x * sc, r.top + oy + y * sc]; }, tick: n => { for (let i = 0; i < n && S.state === 'play'; i++) update(1 / 60); }, fps: 0, fpsStats: fps };
  LOGO.onload = draw; fitBox(false); size(); const onRz = () => fitBox(false); window.addEventListener('resize', onRz);
  raf = requestAnimationFrame(loop);
  return { destroy() { destroyed = true; done = true; cancelAnimationFrame(raf); if (RO) RO.disconnect(); document.removeEventListener('keydown', kd); window.removeEventListener('resize', onRz); } };
}

function __rpSafeB() { /* fitscreen-20261108 */ try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }

// Can Knockdown: tin cans stacked on a poolside fence. Pull back the slingshot and let go to fling a soft ball at them.
// 3 balls per stack, 10 stacks. Knock down enough cans to win; clearing a stack with balls to spare earns a bonus.
export const GW = 100, GH = 140, SHELF = 62, SX = 50, SY = 124;
export const LEVELS = {
  easy:   { cw: 7.2, guide: 1, goal: .55, stacks: 10, move: 0 },
  medium: { cw: 6.2, guide: .45, goal: .7, stacks: 10, move: 0 },
  hard:   { cw: 5.3, guide: 0, goal: .75, stacks: 10, move: 6 },
  quick:  { cw: 6.6, guide: .6, goal: .65, stacks: 5, move: 0 },
};
const PATS = [[3, 2, 1], [2, 2, 2], [4, 3, 2, 1], [1, 1, 1, 1], [3, 3], [3, 2, 1], [5, 4], [2, 1], [4, 3, 2, 1], [3, 3, 3]];
export const GX = 2.2, GY = 3.4, DROP = 8;   // pull -> aim point on the fence
export function mount(stage, ctx) {
  const V = ctx.variant || {}, LV = V.level || 'medium', L = LEVELS[LV] || LEVELS.medium, HOUSE = V.house || 'Sip & Swim', NS = V.stacks || L.stacks;
  const ORDER = (LV === 'quick' ? [0, 3, 1, 5, 2] : PATS.map((_, i) => i)).slice(0, NS), TOTAL = ORDER.reduce((a, i) => a + PATS[i].reduce((x, y) => x + y, 0), 0), GOAL = Math.ceil(TOTAL * L.goal);
  stage.innerHTML = `<style>
  .cn-wrap{display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none}
  .cn-hud{display:flex;gap:8px}.cn-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .cn-hud b{font-size:18px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.cn-hud small{font-weight:700;color:var(--muted);font-size:12px}
  .cn-box{position:relative;width:100%;height:clamp(320px,calc(100svh - 330px),1180px);border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#0d1517;touch-action:none}
  .cn-c{display:block;width:100%;height:100%;touch-action:none}
  .cn-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(13,21,23,.35)}
  .cn-card{background:#fff;border-radius:22px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(13,21,23,.3);text-align:center;width:min(92%,430px)}
  .cn-card img{width:min(62%,220px);height:auto;display:block;margin:0 auto 10px}
  .cn-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:4px 0 6px}.cn-card p{margin:0 0 14px;color:var(--ink2);font-size:15px;line-height:1.4}
  .cn-card .k{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--brand);margin-bottom:2px}
  .cn-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  @media (max-width:600px){.cn-hud b{font-size:16px}.cn-hud div{padding:5px 8px}.cn-hud small{font-size:11px}}
  </style><div class="cn-wrap"><div class="cn-hud"><div><small>Cans</small><b id="cnA">0</b></div><div><small>Goal</small><b>${GOAL}</b></div><div><small>Stack</small><b id="cnN">1/${NS}</b></div><div><small>Balls</small><b id="cnB">●●●</b></div></div>
  <div class="cn-box" id="cnBox"><canvas class="cn-c" id="cnC" aria-label="Cans stacked on a poolside fence. Pull back the slingshot and let go to throw a ball."></canvas>
  <div class="cn-ov" id="cnO"><div class="cn-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="k">${HOUSE} pool fence</div><h3>Can Knockdown</h3><p>Put your finger on the lower half and pull back, like a slingshot. Pull down to throw higher and sideways to aim. Let go to throw.<br>3 balls for each stack, ${NS} stacks. Knock down ${GOAL} of the ${TOTAL} cans to win.</p><button class="cn-go" id="cnGo">Start</button></div></div></div></div>`;
  const C = stage.querySelector('#cnC'), X = C.getContext('2d'), OV = stage.querySelector('#cnO'), BOX = stage.querySelector('#cnBox');
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo.png'; const LOGOW = new Image(); LOGOW.src = '/play-preview/img/logo-white.png';
  let W = 0, H = 0, dpr = 1, sc = 6, ox = 0, oy = 0;
  function layout() { sc = Math.min(W / GW, H / GH); ox = (W - GW * sc) / 2; oy = (H - GH * sc) / 2; }
  function size() { const r = C.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, r.width); H = Math.max(200, r.height); C.width = Math.round(W * dpr); C.height = Math.round(H * dpr); layout(); bake(); draw(); }
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(C);
  function fitBox(scrollNow) { const top = document.querySelector('.top'), tab = document.querySelector('.tabbar'), topH = top ? top.getBoundingClientRect().height : 0,
      tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, wrap = BOX.parentElement, hudH = wrap.firstElementChild.getBoundingClientRect().height, vh = window.innerHeight, STE = document.getElementById('status'), stOff = STE ? Math.max(0, Math.min(80, wrap.getBoundingClientRect().top - STE.getBoundingClientRect().top)) : 0, fixed = stOff + hudH + 10 + 14;
    const bw = BOX.getBoundingClientRect().width, want = bw * GH / GW;
    const avail = vh - topH - tabH - fixed, natural = vh - Math.max(tabH, __rpSafeB()) - (wrap.getBoundingClientRect().top + window.scrollY) - fixed + stOff, cap = Math.min(1180, want);
    const h = Math.max(300, Math.min(cap, natural)); BOX.style.height = Math.round(h) + 'px';
    if (scrollNow) { const wt = wrap.getBoundingClientRect().top; if (wt + fixed + h > vh - tabH + 2 || wt - stOff < topH) window.scrollTo({ top: Math.max(0, window.scrollY + wt - stOff - topH - 6), behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' }); } }
  const rnd = (a, b) => a + Math.random() * (b - a);
  const CW = L.cw, CH = L.cw * 1.45, BR = 2.4;
  const S = { state: 'ready', down: 0, si: -1, balls: 3, cans: [], ball: null, pull: null, wait: 0, t: 0, fx: [], floats: [], msg: '', msgT: 0, cx: 50, bonus: 0, cleared: 0, score: 0 };
  const tx = x => ox + x * sc, ty = y => oy + y * sc;
  function rr(X, x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
  let BG = null;
  function bake() { if (!W) return; BG = document.createElement('canvas'); BG.width = C.width; BG.height = C.height; const B = BG.getContext('2d'); B.setTransform(dpr, 0, 0, dpr, 0, 0); const by = y => oy + y * sc;
    let g = B.createLinearGradient(0, 0, 0, by(40)); g.addColorStop(0, '#d9eef0'); g.addColorStop(1, '#f7fafa'); B.fillStyle = g; B.fillRect(0, 0, W, by(40));
    B.fillStyle = '#b3dde2'; B.fillRect(0, by(39), W, by(SHELF) - by(39) + 1); B.beginPath(); B.moveTo(0, by(40)); for (let x = 0; x <= W; x += 8) B.lineTo(x, by(30) + Math.sin(x / sc * .1) * sc * 3); B.lineTo(W, by(40)); B.fill();
    // the fence: white stucco wall with a grey cap the cans stand on
    B.fillStyle = '#ffffff'; B.fillRect(0, by(SHELF), W, by(84) - by(SHELF)); B.fillStyle = '#a7b1b3'; B.fillRect(0, by(SHELF) - sc * .2, W, sc * 2.2); B.fillStyle = '#4b5659'; B.fillRect(0, by(SHELF) + sc * 2, W, sc * .6);
    B.strokeStyle = 'rgba(13,21,23,.06)'; B.lineWidth = 1; for (let x = 0; x < W; x += sc * 12) { B.beginPath(); B.moveTo(x, by(SHELF + 2.6)); B.lineTo(x, by(84)); B.stroke(); }
    if (LOGO.complete && LOGO.naturalWidth) { const lw = Math.min(W * .3, 200), lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; B.globalAlpha = .9; B.drawImage(LOGO, W / 2 - lw / 2, by(73) - lh / 2, lw, lh); B.globalAlpha = 1; }
    // palms behind the wall
    for (const [px, h] of [[6, 30], [94, 34]]) { const x = W / 2 + (px - 50) * sc * 1.1; B.strokeStyle = '#4b5659'; B.lineWidth = sc * 1.3; B.beginPath(); B.moveTo(x, by(SHELF)); B.quadraticCurveTo(x + sc * 2, by(SHELF - h / 2), x + sc, by(SHELF - h)); B.stroke(); B.fillStyle = '#017785'; for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; B.beginPath(); B.ellipse(x + sc + Math.cos(a) * sc * 3.4, by(SHELF - h) + Math.sin(a) * sc * 1.5, sc * 3.8, sc * 1, a, 0, 7); B.fill(); } }
    // pool between the fence and you
    B.fillStyle = '#e8eeef'; B.fillRect(0, by(84), W, sc * 3); g = B.createLinearGradient(0, by(87), 0, by(112)); g.addColorStop(0, '#2bb3c0'); g.addColorStop(1, '#017785'); B.fillStyle = g; B.fillRect(0, by(87), W, by(112) - by(87));
    B.strokeStyle = 'rgba(255,255,255,.2)'; B.lineWidth = Math.max(1, sc * .35); for (let y = 90; y < 112; y += 4) { B.beginPath(); for (let x = 0; x <= W; x += 6) { const yy = by(y) + Math.sin(x / sc * .3 + y) * sc * .5; x ? B.lineTo(x, yy) : B.moveTo(x, yy); } B.stroke(); }
    // deck
    B.fillStyle = '#e8eeef'; B.fillRect(0, by(112), W, H - by(112)); B.strokeStyle = 'rgba(13,21,23,.07)'; for (let x = 0; x < W; x += sc * 10) { B.beginPath(); B.moveTo(x, by(112)); B.lineTo(x, H); B.stroke(); }
    B.fillStyle = '#4b5659'; B.font = `800 ${Math.max(8, sc * 1.9)}px Manrope,system-ui,sans-serif`; B.textAlign = 'center'; B.textBaseline = 'middle'; B.fillText((HOUSE + ' pool fence').toUpperCase(), W / 2, by(81.5)); }
  function buildStack() { const p = PATS[ORDER[S.si]]; S.cans = []; S.cx = 50 + (LV === 'easy' ? 0 : rnd(-14, 14)); const gap = .35;
    p.forEach((n, row) => { for (let i = 0; i < n; i++) { const x = S.cx + (i - (n - 1) / 2) * (CW + gap), y = SHELF - CH / 2 - row * CH; S.cans.push({ x, y, x0: x, row, vx: 0, vy: 0, rot: 0, w: 0, st: 'stand', alt: (i + row) % 2 }); } }); }
  function nextStack() { S.si++; if (S.si >= ORDER.length) return end(); S.balls = 3; buildStack(); hud(); say(`Stack ${S.si + 1} of ${NS}`, .8); ctx.status(`Stack ${S.si + 1} of ${NS}. Pull back and let go to throw.`); }
  function say(m, t = 1.1) { S.msg = m; S.msgT = t; }
  function hud() { stage.querySelector('#cnA').textContent = S.down; stage.querySelector('#cnN').textContent = Math.max(1, Math.min(NS, S.si + 1)) + '/' + NS; stage.querySelector('#cnB').textContent = '●'.repeat(S.balls) + '○'.repeat(3 - S.balls); }
  const aimOf = (dx, dy) => [SX - dx * GX, SY - dy * GY + DROP];
  function throwBall(dx, dy) { if (S.state !== 'play' || S.ball || S.wait > 0 || S.balls <= 0) return; const p = Math.hypot(dx, dy); if (p < 3 || dy < 1) { say('Pull back further', .7); return; }
    const k = Math.min(1, 34 / p); dx *= k; dy *= k; const [fx, fy] = aimOf(dx, dy); S.balls--; hud(); S.ball = { t: 0, d: .5, fx, fy, hitDone: false, x: SX, y: SY, vx: 0, vy: 0, z: 0 }; }
  function knock(c, vx, vy, w) { if (c.st !== 'stand') return; c.st = 'fly'; c.vx = vx; c.vy = vy; c.w = w; S.down++; S.score += 10; hud(); }
  function impact(b) { const r = BR * 1.15; let any = false;
    for (const c of S.cans) { if (c.st !== 'stand') continue; const nx = Math.max(c.x - CW / 2, Math.min(b.fx, c.x + CW / 2)), ny = Math.max(c.y - CH / 2, Math.min(b.fy, c.y + CH / 2)); if (Math.hypot(nx - b.fx, ny - b.fy) < r) { any = true; knock(c, (c.x - b.fx) * 1.6 + rnd(-2.5, 2.5), -rnd(6, 13), (c.x - b.fx) * .5 + rnd(-2, 2)); } }
    for (let i = 0; i < 10; i++) { const a = Math.random() * 7; S.fx.push({ x: b.fx, y: b.fy, vx: Math.cos(a) * 16, vy: Math.sin(a) * 16, r: rnd(.3, .8), life: .35, max: .35, c: any ? '#ffffff' : '#a7b1b3' }); }
    b.vx = rnd(-8, 8); b.vy = any ? -10 : 6; b.hitDone = true; if (!any) S.floats.push({ x: b.fx, y: b.fy - 4, txt: b.fy > SHELF + 1 ? 'Too low' : b.fy < SHELF - 40 ? 'Too high' : 'Missed', life: .8 }); }
  function physics(dt) { const g = 70;
    for (const c of S.cans) { if (c.st !== 'fly') continue; c.vy += g * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.rot += c.w * dt; if (c.y > SHELF + CH) c.st = 'gone';
      // a flying can knocks standing cans it runs into
      if (!c.chain) { c.chain = true; c.hits = Math.random() < .5 ? 1 : 0; } for (const o of S.cans) if (c.hits > 0 && o.st === 'stand' && Math.abs(o.x - c.x) < CW * .85 && Math.abs(o.y - c.y) < CH * .85) { c.hits--; knock(o, c.vx * .6 + rnd(-2, 2) + (o.x - c.x) * 1.5, Math.min(-4, c.vy * .4), rnd(-2, 2)); o.chain = true; o.hits = 0; } }
    // cans with nothing under them topple
    for (const c of S.cans) { if (c.st !== 'stand' || c.row === 0) continue; const sup = S.cans.some(o => o.st === 'stand' && o.row === c.row - 1 && Math.abs(o.x - c.x) < CW * .8); if (!sup) knock(c, rnd(-5, 5), -2, rnd(-4, 4)); } }
  function update(dt) { S.msgT = Math.max(0, S.msgT - dt);
    for (const p of S.fx) { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; } S.fx = S.fx.filter(p => p.life > 0);
    for (const f of S.floats) { f.life -= dt; f.y -= 8 * dt; } S.floats = S.floats.filter(f => f.life > 0);
    if (S.state !== 'play') return; S.t += dt; physics(dt);
    if (L.move && S.cans.length && S.cans.every(c => c.st === 'stand')) { const off = Math.sin(S.t * .9) * L.move * dt * .9; for (const c of S.cans) c.x += off; }
    const b = S.ball; if (b) { b.t += dt; if (!b.hitDone) { if (b.t >= b.d) impact(b); } else { b.vy += 60 * dt; b.fx += b.vx * dt; b.fy += b.vy * dt; if (b.t > b.d + .9 || b.fy > 90) S.ball = null; } }
    if (S.wait > 0) { S.wait -= dt; if (S.wait <= 0) nextStack(); return; }
    if (!S.ball && S.si >= 0 && S.cans.length && !S.cans.some(c => c.st === 'fly')) { const left = S.cans.filter(c => c.st === 'stand').length;
      if (!left) { const bonus = S.balls * 25; S.score += 50 + bonus; S.cleared++; S.floats.push({ x: S.cx, y: SHELF - 22, txt: S.balls === 2 ? 'Clean sweep! +' + (50 + bonus) : 'Cleared! +' + (50 + bonus), life: 1.2 }); say(S.balls === 2 ? 'Clean sweep!' : 'Stack cleared!', .9); S.wait = 1.2; S.cans = []; }
      else if (S.balls <= 0) { say(`${left} can${left > 1 ? 's' : ''} left standing`, .9); S.wait = 1.3; S.cans = S.cans.filter(c => c.st === 'stand').map(c => c); S.cans.forEach(c => c.st = 'stay'); } } }
  function drawCan(c) { const x = tx(c.x), y = ty(c.y), w = CW * sc, h = CH * sc; X.save(); X.translate(x, y); X.rotate(c.rot);
    X.fillStyle = c.alt ? '#ffffff' : '#017785'; X.strokeStyle = '#0d1517'; X.lineWidth = Math.max(1, sc * .3); rr(X, -w / 2, -h / 2, w, h, w * .12); X.fill(); X.stroke();
    X.fillStyle = c.alt ? '#017785' : '#ffffff'; X.fillRect(-w / 2, -h * .12, w, h * .24);
    X.fillStyle = 'rgba(13,21,23,.18)'; X.fillRect(-w / 2, -h / 2 + h * .06, w, h * .06); X.fillRect(-w / 2, h / 2 - h * .12, w, h * .06);
    X.fillStyle = 'rgba(255,255,255,.35)'; X.fillRect(-w * .32, -h * .4, w * .1, h * .8);
    X.restore(); }
  function drawSling() { const bx = tx(SX), by = ty(SY + 8), u = sc; X.strokeStyle = '#0d1517'; X.lineWidth = Math.max(4, u * 1.6); X.lineCap = 'round'; X.beginPath(); X.moveTo(bx, by + u * 10); X.lineTo(bx, by + u * 2); X.lineTo(bx - u * 6, by - u * 7); X.moveTo(bx, by + u * 2); X.lineTo(bx + u * 6, by - u * 7); X.stroke();
    let px = SX, py = SY; if (S.pull) { const k = Math.min(1, 34 / Math.max(.01, Math.hypot(S.pull[0], S.pull[1]))) * .8; px = SX + S.pull[0] * k * .55; py = SY + S.pull[1] * k * .55; }
    X.strokeStyle = '#017785'; X.lineWidth = Math.max(2, u * .8); X.beginPath(); X.moveTo(bx - u * 6, by - u * 7); X.lineTo(tx(px), ty(py)); X.lineTo(bx + u * 6, by - u * 7); X.stroke();
    if (!S.ball && S.balls > 0 && S.state === 'play' && S.wait <= 0) { X.fillStyle = '#ffffff'; X.strokeStyle = '#0d1517'; X.lineWidth = Math.max(1.2, u * .35); X.beginPath(); X.arc(tx(px), ty(py), BR * 1.4 * u, 0, 7); X.fill(); X.stroke(); X.strokeStyle = '#017785'; X.beginPath(); X.arc(tx(px), ty(py), BR * .8 * u, .3, 2.4); X.stroke(); }
    if (S.pull && L.guide) { const k = Math.min(1, 34 / Math.max(.01, Math.hypot(S.pull[0], S.pull[1]))), [fx, fy] = aimOf(S.pull[0] * k, S.pull[1] * k), n = Math.round(10 * L.guide);
      for (let i = 1; i <= n; i++) { const t = i / 10, x = SX + (fx - SX) * t, y = SY + (fy - SY) * t - Math.sin(t * Math.PI) * 14; X.fillStyle = `rgba(13,21,23,${.5 - t * .3})`; X.beginPath(); X.arc(tx(x), ty(y), sc * (1 - t * .5), 0, 7); X.fill(); } } }
  function draw() { if (!W) return; X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = '#0d1517'; X.fillRect(0, 0, C.width, C.height); if (BG) X.drawImage(BG, 0, 0); X.setTransform(dpr, 0, 0, dpr, 0, 0);
    X.save(); X.beginPath(); X.rect(0, 0, W, ty(SHELF) + 1); X.clip(); for (const c of S.cans) if (c.st !== 'gone') drawCan(c); X.restore();
    const b = S.ball; if (b) { let x, y, r; if (!b.hitDone) { const t = b.t / b.d; x = SX + (b.fx - SX) * t; y = SY + (b.fy - SY) * t - Math.sin(t * Math.PI) * 14; r = BR * (1.4 - t * .4); } else { x = b.fx; y = b.fy; r = BR; }
      X.fillStyle = 'rgba(13,21,23,.15)'; X.beginPath(); X.ellipse(tx(x), ty(Math.max(y, b.hitDone ? y : SY - (SY - SHELF) * (b.t / b.d))) + r * sc * 1.4, r * sc, r * sc * .3, 0, 0, 7); X.fill();
      X.fillStyle = '#ffffff'; X.strokeStyle = '#0d1517'; X.lineWidth = Math.max(1.2, sc * .35); X.beginPath(); X.arc(tx(x), ty(y), r * sc, 0, 7); X.fill(); X.stroke(); X.strokeStyle = '#017785'; X.beginPath(); X.arc(tx(x), ty(y), r * sc * .6, b.t * 9, b.t * 9 + 2); X.stroke(); }
    for (const p of S.fx) { X.globalAlpha = Math.max(0, p.life / p.max); X.fillStyle = p.c; X.beginPath(); X.arc(tx(p.x), ty(p.y), p.r * sc, 0, 7); X.fill(); } X.globalAlpha = 1;
    drawSling();
    X.textAlign = 'center'; X.textBaseline = 'middle';
    for (const f of S.floats) { X.globalAlpha = Math.min(1, f.life * 2); X.font = `800 ${Math.max(12, sc * 3)}px Manrope,system-ui,sans-serif`; X.lineWidth = 4; X.strokeStyle = 'rgba(13,21,23,.7)'; X.strokeText(f.txt, tx(f.x), ty(f.y)); X.fillStyle = '#ffffff'; X.fillText(f.txt, tx(f.x), ty(f.y)); } X.globalAlpha = 1;
    if (S.msgT > 0 && S.msg) { X.font = `800 ${W < 500 ? 16 : 20}px Manrope,system-ui,sans-serif`; const mw = X.measureText(S.msg).width + 36, mh = W < 500 ? 38 : 46, my = ty(18) - mh / 2; X.globalAlpha = Math.min(1, S.msgT * 3); X.fillStyle = 'rgba(13,21,23,.86)'; rr(X, W / 2 - mw / 2, my, mw, mh, mh / 2); X.fill(); X.fillStyle = '#fff'; X.fillText(S.msg, W / 2, my + mh / 2 + 1); X.globalAlpha = 1; } }
  let raf = 0, lastT = 0, done = false, destroyed = false; const fps = { n: 0, t: 0, frames: 0, slow: 0, last: 0, cost: 0 };
  function loop(t) { raf = 0; if (done) return; const dtr = lastT ? (t - lastT) / 1000 : 1 / 60; lastT = t; const dt = Math.min(1 / 30, dtr);
    fps.frames++; if (fps.last && t - fps.last > 25) fps.slow++; fps.last = t; fps.n++; fps.t += dtr; if (fps.t >= 1) { api.fps = Math.round(fps.n / fps.t); fps.n = 0; fps.t = 0; }
    const c0 = performance.now(); update(dt); draw(); fps.cost = fps.cost * .95 + (performance.now() - c0) * .05; raf = requestAnimationFrame(loop); }
  function card(title, text) { OV.innerHTML = `<div class="cn-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="k">${HOUSE} pool fence</div><h3>${title}</h3><p>${text}</p></div>`; OV.style.display = ''; }
  function end() { if (S.state === 'over') return; S.state = 'over'; hud(); draw(); const won = S.down >= GOAL;
    if (won) { card('Knockout!', `You knocked down ${S.down} of ${TOTAL} cans and cleared ${S.cleared} stack${S.cleared === 1 ? '' : 's'}.`); ctx.status(`${S.down} of ${TOTAL} cans!`);
      setTimeout(() => !destroyed && ctx.win({ text: `You knocked down ${S.down} of ${TOTAL} cans at the ${HOUSE} pool fence!`, score: S.score }), 1100); }
    else { card('Not this time', `You knocked down ${S.down} of ${TOTAL} cans. The goal was ${GOAL}.`); ctx.status(`${S.down} of ${TOTAL} cans.`);
      setTimeout(() => !destroyed && ctx.lose({ title: 'Not this time', text: `You knocked down ${S.down}; the goal was ${GOAL}. Aim at the bottom row: when the bottom cans go, the ones on top fall too.` }), 1100); } }
  function start() { if (S.state !== 'ready') return; fitBox(true); OV.style.display = 'none'; S.state = 'play'; lastT = 0; S.wait = .5; hud(); raf = raf || requestAnimationFrame(loop); }
  stage.querySelector('#cnGo').addEventListener('click', start);
  // ---- input: put a finger on the lower half and pull back; the pull is measured from where the finger landed
  let pid = null, p0 = null; const toField = (cx, cy) => { const r = C.getBoundingClientRect(); return [(cx - r.left - ox) / sc, (cy - r.top - oy) / sc]; };
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('.cn-card')) return; e.preventDefault(); if (S.state !== 'play' || S.ball || S.wait > 0 || S.balls <= 0) return; const [x, y] = toField(e.clientX, e.clientY); if (y < 70) { say('Pull back from the bottom of the screen', .8); return; } pid = e.pointerId; p0 = [x, y]; S.pull = [0, 0]; try { BOX.setPointerCapture(e.pointerId); } catch (_) { } });
  BOX.addEventListener('pointermove', e => { if (pid !== e.pointerId || !p0) return; const [x, y] = toField(e.clientX, e.clientY); S.pull = [x - p0[0], y - p0[1]]; });
  const up = e => { if (e.pointerId !== pid) return; pid = null; const p = S.pull; S.pull = null; p0 = null; if (p) throwBall(p[0], p[1]); }; BOX.addEventListener('pointerup', up); BOX.addEventListener('pointercancel', e => { if (e.pointerId === pid) { pid = null; S.pull = null; p0 = null; } });
  BOX.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); BOX.addEventListener('touchstart', e => { if (!e.target.closest('.cn-card')) e.preventDefault(); }, { passive: false });
  const kd = e => { if ((e.key === 'Enter' || e.key === ' ') && S.state === 'ready') { e.preventDefault(); start(); } };
  document.addEventListener('keydown', kd);
  ctx.status(`Can Knockdown at the ${HOUSE} pool fence. Tap Start.`);
  const api = stage._cans = { S, L, GOAL, TOTAL, start, throwBall, aimOf, CW, CH, tick: n => { for (let i = 0; i < n && S.state === 'play'; i++) update(1 / 60); }, toScreen: (x, y) => { const r = C.getBoundingClientRect(); return [r.left + ox + x * sc, r.top + oy + y * sc]; }, fps: 0, fpsStats: fps };
  LOGO.onload = () => { bake(); draw(); }; fitBox(false); size(); const onRz = () => fitBox(false); window.addEventListener('resize', onRz);
  raf = requestAnimationFrame(loop);
  return { destroy() { destroyed = true; done = true; cancelAnimationFrame(raf); if (RO) RO.disconnect(); document.removeEventListener('keydown', kd); window.removeEventListener('resize', onRz); } };
}

function __rpSafeB() { /* fitscreen-20261108 */ try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }

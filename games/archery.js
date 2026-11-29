// Target Archery: a desert archery range. Touch and hold to draw the bow, slide to aim, let go to shoot.
// Watch the wind flag: it pushes the arrow sideways. 10 arrows each against Relaxtay; the higher total wins.
export const GW = 100, GH = 140, TX = 50, TY = 50;
export const LEVELS = {
  practice: { R: 22, wind: 0, ai: 0, goal: 75, sway: .5 },
  easy:     { R: 22, wind: 3, ai: .36, sway: .6 },
  medium:   { R: 18.5, wind: 7, ai: .25, sway: .8 },
  hard:     { R: 15, wind: 12, ai: .17, sway: 1 },
};
export function mount(stage, ctx) {
  const V = ctx.variant || {}, LV = V.level || 'medium', L = LEVELS[LV] || LEVELS.medium, HOUSE = V.house || 'Wildflower Resort', N = V.arrows || 10, SOLO = !L.ai;
  stage.innerHTML = `<style>
  .ar-wrap{display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none}
  .ar-hud{display:flex;gap:8px}.ar-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .ar-hud b{font-size:18px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.ar-hud small{font-weight:700;color:var(--muted);font-size:12px}
  .ar-box{position:relative;width:100%;height:clamp(320px,calc(100svh - 330px),1180px);border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#0d1517;touch-action:none}
  .ar-c{display:block;width:100%;height:100%;touch-action:none}
  .ar-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(13,21,23,.35)}
  .ar-card{background:#fff;border-radius:22px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(13,21,23,.3);text-align:center;width:min(92%,430px)}
  .ar-card img{width:min(62%,220px);height:auto;display:block;margin:0 auto 10px}
  .ar-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:4px 0 6px}.ar-card p{margin:0 0 14px;color:var(--ink2);font-size:15px;line-height:1.4}
  .ar-card .k{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--brand);margin-bottom:2px}
  .ar-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  @media (max-width:600px){.ar-hud b{font-size:16px}.ar-hud div{padding:5px 8px}.ar-hud small{font-size:11px}}
  </style><div class="ar-wrap"><div class="ar-hud"><div><small>You</small><b id="arA">0</b></div><div><small>${SOLO ? 'Goal' : 'Relaxtay'}</small><b id="arB">${SOLO ? L.goal : 0}</b></div><div><small>Arrow</small><b id="arN">1/${N}</b></div></div>
  <div class="ar-box" id="arBox"><canvas class="ar-c" id="arC" aria-label="An archery target on a desert range. Touch and hold to draw the bow, slide to aim, let go to shoot."></canvas>
  <div class="ar-ov" id="arO"><div class="ar-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="k">${HOUSE} archery range</div><h3>Target Archery</h3><p>Touch and hold anywhere to draw the bow. Slide your finger to move the sight, and let go to shoot.<br>${L.wind ? 'The wind flag shows which way the wind pushes your arrow. Aim a little into the wind.<br>' : ''}${SOLO ? `Score ${L.goal} with ${N} arrows.` : `${N} arrows each against Relaxtay. The higher total wins.`}</p><button class="ar-go" id="arGo">Start</button></div></div></div></div>`;
  const C = stage.querySelector('#arC'), X = C.getContext('2d'), OV = stage.querySelector('#arO'), BOX = stage.querySelector('#arBox');
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo.png';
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
  const g = () => { let u = 0, v = 0; while (!u) u = Math.random(); v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const S = { state: 'ready', you: 0, rx: 0, n: 0, turn: 'you', wind: 0, draw: 0, hold: 0, aiming: false, sight: [TX, TY], arrows: [], fly: null, t: 0, wait: 0, msg: '', msgT: 0, last: [], rxLast: [] };
  const tx = x => ox + x * sc, ty = y => oy + y * sc;
  function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
  const RING = ['#017785', '#017785', '#ffffff', '#ffffff', '#0d1517', '#0d1517', '#a7b1b3', '#a7b1b3', '#ffffff', '#ffffff'];
  let BG = null;
  function bake() { if (!W) return; BG = document.createElement('canvas'); BG.width = C.width; BG.height = C.height; const B = BG.getContext('2d'); B.setTransform(dpr, 0, 0, dpr, 0, 0); const by = y => oy + y * sc, bx = x => ox + x * sc;
    let gr = B.createLinearGradient(0, 0, 0, by(84)); gr.addColorStop(0, '#d9eef0'); gr.addColorStop(1, '#f7fafa'); B.fillStyle = gr; B.fillRect(0, 0, W, by(84));
    B.fillStyle = '#c9d1d3'; B.beginPath(); B.moveTo(0, by(84)); for (let x = 0; x <= W; x += 8) B.lineTo(x, by(74) + Math.sin(x / sc * .09) * sc * 4 + Math.sin(x / sc * .27) * sc * 1.5); B.lineTo(W, by(84)); B.fill();
    B.fillStyle = '#a7b1b3'; B.beginPath(); B.moveTo(0, by(84)); for (let x = 0; x <= W; x += 8) B.lineTo(x, by(80) + Math.sin(x / sc * .14 + 1) * sc * 2); B.lineTo(W, by(84)); B.fill();
    gr = B.createLinearGradient(0, by(84), 0, H); gr.addColorStop(0, '#e8eeef'); gr.addColorStop(1, '#c9d1d3'); B.fillStyle = gr; B.fillRect(0, by(84), W, H - by(84));
    B.strokeStyle = 'rgba(13,21,23,.08)'; B.lineWidth = 1; for (let i = -6; i <= 6; i++) { B.beginPath(); B.moveTo(bx(50 + i * 3), by(84)); B.lineTo(bx(50 + i * 40), H); B.stroke(); }
    // target stand
    B.strokeStyle = '#4b5659'; B.lineWidth = sc * 1.6; B.beginPath(); B.moveTo(bx(TX - L.R * .6), by(TY + L.R * 1.6)); B.lineTo(bx(TX - L.R * .3), by(TY)); B.moveTo(bx(TX + L.R * .6), by(TY + L.R * 1.6)); B.lineTo(bx(TX + L.R * .3), by(TY)); B.stroke();
    B.fillStyle = 'rgba(13,21,23,.15)'; B.beginPath(); B.ellipse(bx(TX), by(TY + L.R * 1.62), L.R * sc * 1.1, sc * 2, 0, 0, 7); B.fill();
    // target face
    for (let i = 9; i >= 0; i--) { B.fillStyle = RING[i]; B.beginPath(); B.arc(bx(TX), by(TY), L.R * sc * (i + 1) / 10, 0, 7); B.fill(); B.strokeStyle = i >= 4 && i <= 5 ? '#4b5659' : '#0d1517'; B.lineWidth = Math.max(.6, sc * .12); B.stroke(); }
    B.strokeStyle = '#ffffff'; B.lineWidth = Math.max(.6, sc * .12); B.beginPath(); B.arc(bx(TX), by(TY), L.R * sc * .05, 0, 7); B.stroke();
    B.lineWidth = Math.max(2, sc * .6); B.strokeStyle = '#0d1517'; B.beginPath(); B.arc(bx(TX), by(TY), L.R * sc, 0, 7); B.stroke();
    // range sign with the logo
    const sw = sc * 30, sh = sc * 9, sx = bx(50) - sw / 2, sy = by(88); B.fillStyle = '#ffffff'; rr2(B, sx, sy, sw, sh, sc * 2); B.fill(); B.strokeStyle = '#0d1517'; B.lineWidth = 1.5; B.stroke();
    if (LOGO.complete && LOGO.naturalWidth) { const lw = sw * .62, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; B.drawImage(LOGO, bx(50) - lw / 2, sy + sc * 1.2, lw, lh); }
    B.fillStyle = '#017785'; B.font = `800 ${Math.max(8, sc * 1.9)}px Manrope,system-ui,sans-serif`; B.textAlign = 'center'; B.textBaseline = 'middle'; B.fillText((HOUSE + ' range').toUpperCase(), bx(50), sy + sh - sc * 1.6); }
  function rr2(B, x, y, w, h, r) { B.beginPath(); B.moveTo(x + r, y); B.arcTo(x + w, y, x + w, y + h, r); B.arcTo(x + w, y + h, x, y + h, r); B.arcTo(x, y + h, x, y, r); B.arcTo(x, y, x + w, y, r); B.closePath(); }
  const ringOf = (x, y) => { const d = Math.hypot(x - TX, y - TY) / L.R; return d >= 1 ? 0 : Math.min(10, 10 - Math.floor(d * 10)); };
  function newWind() { S.wind = L.wind ? Math.round((Math.random() * 2 - 1) * L.wind) : 0; }
  const DRIFT = .55;   // how far 1 unit of wind pushes the arrow on the target face
  function release() { if (S.state !== 'play' || S.turn !== 'you' || !S.aiming) return; S.aiming = false; const p = Math.min(1, S.draw);
    if (p < .25) { S.draw = 0; say('Hold longer to draw the bow', .9); return; }
    const sway = swayNow(), drop = (1 - p) * 16;
    const lx = S.sight[0] + S.wind * DRIFT + sway[0], ly = S.sight[1] + drop + sway[1];
    S.fly = { who: 'you', x: lx, y: ly, t: 0, d: .42, sx: 50, sy: 128 }; S.draw = 0; S.hold = 0; }
  function swayNow() { const a = Math.max(0, S.hold - 1.6) * .9 + .25; return [Math.sin(S.t * 2.1) * L.sway * a, Math.cos(S.t * 1.7) * L.sway * a * .8]; }
  function rxShoot() { const e = L.ai * L.R, lx = TX + g() * e, ly = TY + g() * e; S.fly = { who: 'rx', x: lx, y: ly, t: 0, d: .42, sx: 50, sy: 128 }; }
  function land(f) { const pts = ringOf(f.x, f.y); S.arrows.push({ x: f.x, y: f.y, who: f.who, pts });
    if (f.who === 'you') { S.you += pts; S.n++; S.last.push(pts); say(pts ? (pts === 10 ? 'Bullseye! 10' : `${pts}`) : 'Missed the target', .9); hud(); S.wait = SOLO ? 1 : .9; S.turn = SOLO ? 'next' : 'rx'; }
    else { S.rx += pts; S.rxLast.push(pts); say(`Relaxtay: ${pts}`, .9); hud(); S.wait = 1; S.turn = 'next'; } }
  function say(m, t = 1.1) { S.msg = m; S.msgT = t; }
  function hud() { stage.querySelector('#arA').textContent = S.you; if (!SOLO) stage.querySelector('#arB').textContent = S.rx; stage.querySelector('#arN').textContent = Math.min(N, S.n + (S.turn === 'you' ? 1 : 0)) + '/' + N; }
  function update(dt) { S.msgT = Math.max(0, S.msgT - dt); if (S.state !== 'play') return; S.t += dt;
    if (S.aiming) { S.draw = Math.min(1, S.draw + dt / .8); S.hold += dt; }
    if (S.fly) { S.fly.t += dt; if (S.fly.t >= S.fly.d) { const f = S.fly; S.fly = null; land(f); } return; }
    if (S.wait > 0) { S.wait -= dt; if (S.wait > 0) return;
      if (S.turn === 'rx') { rxShoot(); return; }
      if (S.turn === 'next') { if (S.n >= N) return end(); S.turn = 'you'; newWind(); hud(); ctx.status(`Arrow ${S.n + 1} of ${N}.${S.wind ? ` Wind ${Math.abs(S.wind)} to the ${S.wind > 0 ? 'right' : 'left'}.` : ''}`); } } }
  function drawArrowStuck(a, mine) { const x = tx(a.x), y = ty(a.y); X.strokeStyle = mine ? '#014b54' : '#0d1517'; X.lineWidth = Math.max(1.5, sc * .5); X.beginPath(); X.moveTo(x, y); X.lineTo(x + sc * 2.2, y + sc * 2.6); X.stroke();
    X.fillStyle = mine ? '#2bb3c0' : '#4b5659'; X.beginPath(); X.moveTo(x + sc * 2.2, y + sc * 2.6); X.lineTo(x + sc * 3.6, y + sc * 2.8); X.lineTo(x + sc * 2.6, y + sc * 4); X.closePath(); X.fill();
    X.fillStyle = mine ? '#017785' : '#0d1517'; X.beginPath(); X.arc(x, y, Math.max(2, sc * .55), 0, 7); X.fill(); X.strokeStyle = '#ffffff'; X.lineWidth = 1; X.stroke(); }
  function drawBow() { const p = S.aiming ? S.draw : 0, bx = W / 2, by = ty(124), u = sc;
    X.strokeStyle = '#0d1517'; X.lineWidth = Math.max(3, u * 1.2); X.lineCap = 'round'; X.beginPath(); X.moveTo(bx - u * 16, by - u * 2); X.quadraticCurveTo(bx, by - u * (12 - p * 3), bx + u * 16, by - u * 2); X.stroke();
    X.strokeStyle = '#017785'; X.lineWidth = Math.max(2, u * .7); X.beginPath(); X.moveTo(bx - u * 3, by - u * 9.5 + p * 2); X.lineTo(bx + u * 3, by - u * 9.5 + p * 2); X.stroke();
    const sy = by - u * 2 + p * u * 10; X.strokeStyle = '#ffffff'; X.lineWidth = Math.max(1, u * .3); X.beginPath(); X.moveTo(bx - u * 16, by - u * 2); X.lineTo(bx, sy); X.lineTo(bx + u * 16, by - u * 2); X.stroke();
    if (S.turn === 'you' && !S.fly && S.state === 'play') { X.strokeStyle = '#4b5659'; X.lineWidth = Math.max(2, u * .6); X.beginPath(); X.moveTo(bx, sy); X.lineTo(bx, by - u * 14 + p * u * 2); X.stroke(); X.fillStyle = '#017785'; X.beginPath(); X.moveTo(bx, by - u * 15.6 + p * u * 2); X.lineTo(bx - u * 1.2, by - u * 13.4 + p * u * 2); X.lineTo(bx + u * 1.2, by - u * 13.4 + p * u * 2); X.closePath(); X.fill(); }
    // power meter
    if (S.aiming) { const mw = u * 26, mx = bx - mw / 2, my = ty(134); X.fillStyle = 'rgba(13,21,23,.18)'; rr(mx, my, mw, u * 2, u); X.fill(); X.fillStyle = p >= 1 ? '#017785' : '#4b5659'; rr(mx, my, mw * p, u * 2, u); X.fill(); X.fillStyle = '#0d1517'; X.font = `800 ${Math.max(10, u * 2.2)}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.fillText(p >= 1 ? 'Full draw: let go to shoot' : 'Drawing…', bx, my - u * 1.6); } }
  function drawWind() { const x = tx(84), y = ty(8); X.fillStyle = 'rgba(255,255,255,.92)'; rr(x - sc * 12, y - sc * 4, sc * 24, sc * 9, sc * 2); X.fill(); X.strokeStyle = '#c9d1d3'; X.lineWidth = 1; X.stroke();
    X.fillStyle = '#0d1517'; X.font = `800 ${Math.max(9, sc * 1.9)}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('WIND', x, y - sc * 1.8);
    if (!S.wind) { X.fillStyle = '#4b5659'; X.fillText('calm', x, y + sc * 2); return; }
    const d = Math.sign(S.wind), len = sc * (3 + Math.abs(S.wind) * .8); X.strokeStyle = '#017785'; X.lineWidth = Math.max(2, sc * .7); X.beginPath(); X.moveTo(x - d * len / 2 - sc * 3, y + sc * 2); X.lineTo(x + d * len / 2 - sc * 3, y + sc * 2); X.stroke();
    X.fillStyle = '#017785'; X.beginPath(); X.moveTo(x + d * len / 2 - sc * 3 + d * sc * 1.6, y + sc * 2); X.lineTo(x + d * len / 2 - sc * 3, y + sc * .6); X.lineTo(x + d * len / 2 - sc * 3, y + sc * 3.4); X.closePath(); X.fill();
    X.fillStyle = '#0d1517'; X.fillText(String(Math.abs(S.wind)), x + sc * 8, y + sc * 2.1); }
  function draw() { if (!W) return; X.setTransform(1, 0, 0, 1, 0, 0); if (BG) X.drawImage(BG, 0, 0); X.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (const a of S.arrows) drawArrowStuck(a, a.who === 'you');
    if (S.fly) { const f = S.fly, k = f.t / f.d, x = tx(f.sx + (f.x - f.sx) * k), y = ty(f.sy + (f.y - f.sy) * k) - Math.sin(k * Math.PI) * sc * 6, len = sc * (14 - k * 11);
      const ang = Math.atan2(ty(f.y) - ty(f.sy), tx(f.x) - tx(f.sx)); X.strokeStyle = f.who === 'you' ? '#014b54' : '#0d1517'; X.lineWidth = Math.max(1.5, sc * (.9 - k * .5)); X.beginPath(); X.moveTo(x, y); X.lineTo(x - Math.cos(ang) * len, y - Math.sin(ang) * len); X.stroke(); }
    drawWind();
    if (S.state === 'play' && S.turn === 'you' && !S.fly) { const sw = S.aiming ? swayNow() : [0, 0], x = tx(S.sight[0] + sw[0]), y = ty(S.sight[1] + sw[1]), r = sc * 3.2; X.strokeStyle = '#0d1517'; X.lineWidth = Math.max(3, sc * .9); X.beginPath(); X.arc(x, y, r, 0, 7); X.stroke(); X.strokeStyle = '#ffffff'; X.lineWidth = Math.max(1.5, sc * .4); X.stroke();
      X.strokeStyle = '#0d1517'; X.lineWidth = Math.max(2, sc * .5); X.beginPath(); X.moveTo(x - r * 1.9, y); X.lineTo(x - r * .5, y); X.moveTo(x + r * .5, y); X.lineTo(x + r * 1.9, y); X.moveTo(x, y - r * 1.9); X.lineTo(x, y - r * .5); X.moveTo(x, y + r * .5); X.lineTo(x, y + r * 1.9); X.stroke(); }
    drawBow();
    if (S.msgT > 0 && S.msg) { X.font = `800 ${W < 500 ? 16 : 20}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; const mw = X.measureText(S.msg).width + 36, mh = W < 500 ? 38 : 46, my = ty(77) - mh / 2; X.globalAlpha = Math.min(1, S.msgT * 3); X.fillStyle = 'rgba(13,21,23,.86)'; rr(W / 2 - mw / 2, my, mw, mh, mh / 2); X.fill(); X.fillStyle = '#fff'; X.fillText(S.msg, W / 2, my + mh / 2 + 1); X.globalAlpha = 1; } }
  let raf = 0, lastT = 0, done = false, destroyed = false; const fps = { n: 0, t: 0, frames: 0, slow: 0, last: 0, cost: 0 };
  function loop(t) { raf = 0; if (done) return; const dtr = lastT ? (t - lastT) / 1000 : 1 / 60; lastT = t; const dt = Math.min(1 / 30, dtr);
    fps.frames++; if (fps.last && t - fps.last > 25) fps.slow++; fps.last = t; fps.n++; fps.t += dtr; if (fps.t >= 1) { api.fps = Math.round(fps.n / fps.t); fps.n = 0; fps.t = 0; }
    const c0 = performance.now(); update(dt); draw(); fps.cost = fps.cost * .95 + (performance.now() - c0) * .05; raf = requestAnimationFrame(loop); }
  function card(title, text) { OV.innerHTML = `<div class="ar-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="k">${HOUSE} archery range</div><h3>${title}</h3><p>${text}</p></div>`; OV.style.display = ''; }
  function end() { if (S.state === 'over') return; S.state = 'over'; hud(); draw(); const won = SOLO ? S.you >= L.goal : S.you > S.rx, tie = !SOLO && S.you === S.rx, b = S.arrows.filter(a => a.who === 'you' && a.pts === 10).length;
    if (won) { card(SOLO ? 'Great shooting!' : 'You beat Relaxtay!', SOLO ? `${S.you} points with ${N} arrows.` : `You ${S.you} · Relaxtay ${S.rx}.${b ? ` ${b} bullseye${b > 1 ? 's' : ''}!` : ''}`); ctx.status(SOLO ? `${S.you} points!` : `You won ${S.you} to ${S.rx}!`);
      setTimeout(() => !destroyed && ctx.win({ text: SOLO ? `You scored ${S.you} with ${N} arrows at the ${HOUSE} archery range!` : `You beat Relaxtay ${S.you} to ${S.rx} at Target Archery on the ${HOUSE} range!`, score: S.you * 10 }), 1100); }
    else { const t = tie ? 'Draw' : SOLO ? 'Not this time' : 'Relaxtay won'; card(t, SOLO ? `${S.you} points. The goal was ${L.goal}.` : `You ${S.you} · Relaxtay ${S.rx}.`); ctx.status(SOLO ? `${S.you} points.` : `You ${S.you} · Relaxtay ${S.rx}.`);
      setTimeout(() => !destroyed && ctx.lose({ title: t, text: (SOLO ? `You scored ${S.you}; the goal was ${L.goal}. ` : `You ${S.you}, Relaxtay ${S.rx}. `) + 'Wait for the full draw before you let go, and aim a little into the wind.' }), 1100); } }
  function start() { if (S.state !== 'ready') return; fitBox(true); OV.style.display = 'none'; S.state = 'play'; lastT = 0; newWind(); S.turn = 'you'; hud(); ctx.status(`Arrow 1 of ${N}. Touch and hold to draw, slide to aim, let go to shoot.`); raf = raf || requestAnimationFrame(loop); }
  stage.querySelector('#arGo').addEventListener('click', start);
  // ---- input: hold to draw; the sight sits above your finger so you can see it
  const LIFT = 22; let pid = null;
  const toField = (cx, cy) => { const r = C.getBoundingClientRect(); return [(cx - r.left - ox) / sc, (cy - r.top - oy) / sc]; };
  const setSight = (cx, cy) => { const [x, y] = toField(cx, cy); S.sight = [Math.max(2, Math.min(98, x)), Math.max(4, Math.min(110, y - LIFT))]; };
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('.ar-card')) return; e.preventDefault(); if (S.state !== 'play' || S.turn !== 'you' || S.fly || S.wait > 0) return; pid = e.pointerId; S.aiming = true; S.draw = 0; S.hold = 0; setSight(e.clientX, e.clientY); try { BOX.setPointerCapture(e.pointerId); } catch (_) { } });
  BOX.addEventListener('pointermove', e => { if (pid !== e.pointerId || !S.aiming) return; setSight(e.clientX, e.clientY); });
  const up = e => { if (e.pointerId !== pid) return; pid = null; release(); }; BOX.addEventListener('pointerup', up); BOX.addEventListener('pointercancel', e => { if (e.pointerId === pid) { pid = null; S.aiming = false; S.draw = 0; } });
  BOX.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); BOX.addEventListener('touchstart', e => { if (!e.target.closest('.ar-card')) e.preventDefault(); }, { passive: false });
  const kd = e => { if ((e.key === 'Enter' || e.key === ' ') && S.state === 'ready') { e.preventDefault(); start(); } };
  document.addEventListener('keydown', kd);
  ctx.status(`Target Archery at the ${HOUSE} range. Tap Start.`);
  const api = stage._archery = { S, L, N, TX, TY, DRIFT, start, ringOf, release, tick: n => { for (let i = 0; i < n && S.state === 'play'; i++) update(1 / 60); }, toScreen: (x, y) => { const r = C.getBoundingClientRect(); return [r.left + ox + x * sc, r.top + oy + y * sc]; }, LIFT, fps: 0, fpsStats: fps };
  LOGO.onload = () => { bake(); draw(); }; fitBox(false); size(); const onRz = () => fitBox(false); window.addEventListener('resize', onRz);
  raf = requestAnimationFrame(loop);
  return { destroy() { destroyed = true; done = true; cancelAnimationFrame(raf); if (RO) RO.disconnect(); document.removeEventListener('keydown', kd); window.removeEventListener('resize', onRz); } };
}

function __rpSafeB() { /* fitscreen-20261108 */ try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }

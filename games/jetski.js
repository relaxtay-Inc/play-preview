// Jet Ski Dash: an endless run on the water. Swipe or tap left/right to change lanes, dodge the buoys and pick up shells.
// Reach the target distance to win. Three bumps and the ride is over.
export const LEVELS = { easy: { speed: 11, target: 600, gap: 1.25, double: .12 }, normal: { speed: 14, target: 900, gap: 1.0, double: .3 }, fast: { speed: 18, target: 1200, gap: .85, double: .45 }, long: { speed: 14, target: 1800, gap: .95, double: .35 } };
const TAU = Math.PI * 2;
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function mount(stage, ctx) {
  const V = ctx.variant || {}, L = LEVELS[V.level || 'normal'] || LEVELS.normal, LANES = 3, LIVES = V.lives || 3, target = V.target || L.target;
  const R = rng((Date.now() & 0xffff) ^ 0x5eed), bestKey = 'rp:jetski:best:' + (V.id || 'normal');
  stage.innerHTML = `<style>
  .js-wrap{display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none}
  .js-hud{display:flex;gap:8px}.js-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .js-hud b{font-size:18px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.js-hud small{font-weight:700;color:var(--muted);font-size:12px}
  .js-box{position:relative;width:100%;height:clamp(300px,calc(100vh - 420px),980px);height:clamp(300px,calc(100svh - 420px),980px);border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#1a8f9c;touch-action:none}
  .js-c{display:block;width:100%;height:100%;touch-action:none}
  .js-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(255,255,255,.3)}
  .js-card{background:#fff;border-radius:22px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(13,21,23,.22);text-align:center;width:min(92%,420px)}
  .js-card img{width:min(62%,220px);height:auto;display:block;margin:0 auto 10px}
  .js-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:4px 0 6px}.js-card p{margin:0 0 14px;color:var(--ink2);font-size:15px;line-height:1.4}
  .js-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .js-ctl{display:grid;grid-template-columns:1fr 1fr;gap:10px;touch-action:none}
  .js-ctl button{min-height:78px;border:0;border-radius:18px;background:var(--t100);color:var(--brand-dd);font:800 17px Manrope,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;touch-action:none;-webkit-tap-highlight-color:transparent;box-shadow:0 3px 0 var(--t200)}
  .js-ctl button svg{width:34px;height:34px;pointer-events:none}.js-ctl button span{pointer-events:none}
  .js-ctl button.on{background:var(--brand);color:#fff;box-shadow:0 1px 0 var(--brand-dd);transform:translateY(2px)}
  @media (max-width:600px){.js-ctl button{min-height:66px;font-size:15px}.js-hud b{font-size:16px}.js-hud div{padding:5px 8px}.js-box{height:clamp(280px,calc(100svh - 400px),900px)}}
  </style><div class="js-wrap"><div class="js-hud"><div><b id="jsD">0</b><small>/ ${target} m</small></div><div><b id="jsS">0</b><small>shells</small></div><div><b id="jsL">${'●'.repeat(LIVES)}</b><small>rings</small></div></div>
  <div class="js-box" id="jsBox"><canvas class="js-c" id="jsC" aria-label="The water. Swipe or tap left or right to change lanes."></canvas>
  <div class="js-ov" id="jsO"><div class="js-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><h3>Jet Ski Dash</h3><p>Ride ${target} m across the lake. Swipe or tap left and right to switch lanes, dodge the buoys and grab the shells. ${LIVES} bumps and you're out.</p><button class="js-go" id="jsGo">Start</button></div></div></div>
  <div class="js-ctl" id="jsK"><button data-k="-1" aria-label="Move left"><svg viewBox="0 0 24 24"><path d="M15 4L7 12l8 8" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Left</span></button><button data-k="1" aria-label="Move right"><span>Right</span><svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div></div>`;
  const C = stage.querySelector('#jsC'), X = C.getContext('2d'), OV = stage.querySelector('#jsO'), BOX = stage.querySelector('#jsBox');
  const LOGOW = new Image(); LOGOW.src = '/play-preview/img/logo-light.png';
  let W = 0, H = 0, dpr = 1, PPM = 20, riverX = 0, riverW = 0, laneW = 0;
  function size() { const r = C.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, r.width); H = Math.max(200, r.height); C.width = Math.round(W * dpr); C.height = Math.round(H * dpr);
    PPM = H / 22; riverW = W * (W > 600 ? .7 : .76); riverX = (W - riverW) / 2; laneW = riverW / LANES; draw(); }
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(C);
  // fit the play area on screen: the HUD, the course and the buttons all visible, no page scrolling while playing
  function fitBox(scrollNow) { const top = document.querySelector('.top'), tab = document.querySelector('.tabbar'), topH = top ? top.getBoundingClientRect().height : 0,
      tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, wrap = BOX.parentElement, hudH = wrap.firstElementChild.getBoundingClientRect().height,
      ctlH = wrap.lastElementChild.getBoundingClientRect().height, vh = window.innerHeight, STE = document.getElementById('status'), stOff = STE ? Math.max(0, Math.min(80, wrap.getBoundingClientRect().top - STE.getBoundingClientRect().top)) : 0, fixed = stOff + hudH + ctlH + 20 + 14;
    const avail = vh - topH - tabH - fixed, natural = vh - Math.max(tabH, __rpSafeB()) - (wrap.getBoundingClientRect().top + window.scrollY) - fixed + stOff, cap = Math.min(980, BOX.getBoundingClientRect().width * 1.25);
    const h = Math.max(240, Math.min(cap, natural)); BOX.style.height = Math.round(h) + 'px';
    if (scrollNow) { const wt = wrap.getBoundingClientRect().top; if (wt + fixed + h > vh - tabH + 2 || wt - stOff < topH) window.scrollTo({ top: Math.max(0, window.scrollY + wt - stOff - topH - 6), behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' }); } }
  // ---- state (distances in metres; things live at a distance d along the course)
  const S = { state: 'ready', dist: 0, speed: L.speed, lane: 1, x: 1, lives: LIVES, shells: 0, hurt: 0, things: [], nextRow: 18, t: 0, banks: [], tilt: 0 };
  const PLAYER_AHEAD = 4.2; // the ski sits this many metres above the bottom edge
  for (let d = -6; d < 80; d += 7 + R() * 6) S.banks.push(bank(d));
  function bank(d) { const t = R(); return { d, side: R() < .5 ? -1 : 1, kind: t < .45 ? 'palm' : t < .75 ? 'house' : t < .9 ? 'umbrella' : 'rock', s: R() }; }
  function spawnRow(d) {
    const blocked = new Set(); const n = R() < L.double ? 2 : 1; while (blocked.size < n) blocked.add(Math.floor(R() * LANES));
    for (const ln of blocked) S.things.push({ d, lane: ln, kind: R() < .18 ? 'float' : 'buoy', hit: false, bob: R() * TAU });
    const free = [...Array(LANES).keys()].filter(l => !blocked.has(l)); if (R() < .65) { const ln = free[Math.floor(R() * free.length)]; S.things.push({ d: d + (R() < .5 ? 0 : 3), lane: ln, kind: 'shell', hit: false, bob: R() * TAU }); }
  }
  // ---- drawing
  const yOf = d => H - (d - S.dist + PLAYER_AHEAD) * PPM;   // screen y for a course distance
  const laneX = l => riverX + (l + .5) * laneW;
  function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
  function draw() {
    if (!W) return; X.setTransform(dpr, 0, 0, dpr, 0, 0);
    // banks
    X.fillStyle = '#ecd7aa'; X.fillRect(0, 0, W, H);
    const wg = X.createLinearGradient(0, 0, 0, H); wg.addColorStop(0, '#2bb3c0'); wg.addColorStop(1, '#017785'); X.fillStyle = wg; X.fillRect(riverX, 0, riverW, H);
    X.fillStyle = 'rgba(255,255,255,.55)'; X.fillRect(riverX - 3, 0, 3, H); X.fillRect(riverX + riverW, 0, 3, H);
    // lane markers and waves (they slide down as you ride)
    X.strokeStyle = 'rgba(255,255,255,.16)'; X.lineWidth = 2; X.setLineDash([18, 22]); X.lineDashOffset = -(S.dist * PPM) % 40; for (let l = 1; l < LANES; l++) { X.beginPath(); X.moveTo(riverX + l * laneW, 0); X.lineTo(riverX + l * laneW, H); X.stroke(); } X.setLineDash([]);
    X.strokeStyle = 'rgba(255,255,255,.22)'; X.lineWidth = 2; const ph = (S.dist * PPM) % 70; for (let y = -70 + ph; y < H; y += 70) { X.beginPath(); for (let x = riverX + 8; x < riverX + riverW - 8; x += 26) { X.moveTo(x, y); X.quadraticCurveTo(x + 6, y - 5, x + 12, y); } X.stroke(); }
    // start dock with the Relaxtay logo
    { const y = yOf(2); if (y > -80 && y < H + 120) { X.fillStyle = '#c9a777'; X.fillRect(riverX + riverW * .18, y, riverW * .64, 46); X.strokeStyle = 'rgba(0,0,0,.18)'; X.lineWidth = 1; for (let k = 1; k < 8; k++) { const x = riverX + riverW * .18 + k * riverW * .08; X.beginPath(); X.moveTo(x, y); X.lineTo(x, y + 46); X.stroke(); }
      if (LOGOW.complete && LOGOW.naturalWidth) { const lw = Math.min(riverW * .46, 190), lh = lw * LOGOW.naturalHeight / LOGOW.naturalWidth; X.drawImage(LOGOW, W / 2 - lw / 2, y + 23 - lh / 2, lw, lh); } } }
    // finish line
    { const y = yOf(target); if (y > -30 && y < H + 30) { const sq = laneW / 6; for (let r = 0; r < 2; r++) for (let k = 0; k < LANES * 6; k++) { X.fillStyle = (r + k) % 2 ? '#0d1517' : '#fff'; X.fillRect(riverX + k * sq, y - r * sq, sq, sq); } } }
    for (const b of S.banks) { const y = yOf(b.d); if (y < -90 || y > H + 90) continue; drawBank(b, b.side < 0 ? riverX / 2 : W - riverX / 2, y); }
    for (const t of S.things) { const y = yOf(t.d); if (y < -60 || y > H + 60 || t.hit && t.kind === 'shell') continue; drawThing(t, laneX(t.lane), y); }
    drawSki(riverX + (S.x + .5) * laneW, yOf(S.dist));
    if (S.state === 'count') big(String(Math.max(1, Math.ceil(S.cd)))); else if (S.state === 'run' && S.t < 0.9) big('Go!', 1 - S.t / .9);
  }
  function drawBank(b, x, y) { const s = Math.min(1.7, riverX / 62) * (.85 + b.s * .3);
    X.save(); X.translate(x, y); X.scale(s, s);
    if (b.kind === 'palm') { X.fillStyle = 'rgba(0,0,0,.13)'; X.beginPath(); X.ellipse(8, 8, 26, 20, 0, 0, TAU); X.fill(); X.fillStyle = '#2fa36b'; for (let k = 0; k < 6; k++) { X.save(); X.rotate(k * TAU / 6 + b.s * 3); X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(14, -10, 30, 0); X.quadraticCurveTo(14, 9, 0, 0); X.fill(); X.restore(); } X.fillStyle = '#8a6a3c'; X.beginPath(); X.arc(0, 0, 4.5, 0, TAU); X.fill(); }
    else if (b.kind === 'house') { X.fillStyle = 'rgba(0,0,0,.14)'; X.fillRect(-22, -18, 50, 42); X.fillStyle = '#fff'; X.fillRect(-26, -22, 50, 42); X.fillStyle = '#48555a'; X.fillRect(-21, -17, 40, 32); X.strokeStyle = '#fff'; X.lineWidth = 2; X.beginPath(); X.moveTo(-21, -1); X.lineTo(19, -1); X.stroke(); X.fillStyle = '#2bb3c0'; rr(-22, 22, 40, 16, 4); X.fill(); }
    else if (b.kind === 'umbrella') { X.fillStyle = '#fff'; X.fillRect(-10, 10, 20, 7); X.fillRect(-10, -16, 20, 7); X.fillStyle = b.s > .5 ? '#017785' : '#0d1517'; X.beginPath(); X.arc(0, 0, 15, 0, TAU); X.fill(); X.strokeStyle = '#fff'; X.lineWidth = 2; for (let k = 0; k < 4; k++) { X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.cos(k * TAU / 8) * 15, Math.sin(k * TAU / 8) * 15); X.moveTo(0, 0); X.lineTo(-Math.cos(k * TAU / 8) * 15, -Math.sin(k * TAU / 8) * 15); X.stroke(); } }
    else { X.fillStyle = '#b08d62'; X.beginPath(); X.ellipse(0, 0, 18, 12, .4, 0, TAU); X.fill(); X.fillStyle = '#c7a678'; X.beginPath(); X.ellipse(-5, -3, 8, 5, .4, 0, TAU); X.fill(); }
    X.restore(); }
  function drawThing(t, x, y) { const r = Math.min(laneW * .26, 34), bob = Math.sin(S.t * 3 + t.bob) * 2;
    if (t.kind === 'buoy') { X.fillStyle = 'rgba(0,0,0,.15)'; X.beginPath(); X.ellipse(x + 4, y + 6, r, r * .7, 0, 0, TAU); X.fill(); X.save(); X.translate(x, y + bob);
      for (let k = 0; k < 6; k++) { X.fillStyle = k % 2 ? '#ffffff' : '#0d1517'; X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, r, k * TAU / 6 + S.t * .4, (k + 1) * TAU / 6 + S.t * .4); X.closePath(); X.fill(); }
      X.fillStyle = '#fff'; X.beginPath(); X.arc(0, 0, r * .3, 0, TAU); X.fill(); X.strokeStyle = 'rgba(13,21,23,.5)'; X.lineWidth = 1.5; X.beginPath(); X.arc(0, 0, r, 0, TAU); X.stroke();
      X.strokeStyle = 'rgba(255,255,255,.5)'; X.lineWidth = 2; X.beginPath(); X.arc(0, 0, r + 5 + Math.sin(S.t * 3 + t.bob) * 2, 0, TAU); X.stroke(); X.restore(); }
    else if (t.kind === 'float') { X.save(); X.translate(x, y + bob); X.fillStyle = 'rgba(0,0,0,.15)'; rr(-r * 1.2 + 4, -r * .45 + 5, r * 2.4, r * .9, r * .45); X.fill(); X.fillStyle = '#ffffff'; rr(-r * 1.2, -r * .45, r * 2.4, r * .9, r * .45); X.fill(); X.fillStyle = '#0d1517'; for (let k = -2; k <= 2; k++) X.fillRect(k * r * .42 - r * .1, -r * .45, r * .2, r * .9); X.restore(); }
    else { X.save(); X.translate(x, y + bob); const s = r * .8; X.fillStyle = '#ffffff'; X.beginPath(); X.moveTo(0, s * .9); for (let k = -3; k <= 3; k++) { const a = -Math.PI / 2 + k * .36; X.lineTo(Math.cos(a) * s, Math.sin(a) * s + s * .2); } X.closePath(); X.fill(); X.strokeStyle = '#80c6ce'; X.lineWidth = 2;
      for (let k = -2; k <= 2; k++) { const a = -Math.PI / 2 + k * .36; X.beginPath(); X.moveTo(0, s * .9); X.lineTo(Math.cos(a) * s * .95, Math.sin(a) * s * .95 + s * .2); X.stroke(); }
      X.globalAlpha = .6 + .4 * Math.sin(S.t * 5 + t.bob); X.fillStyle = '#fff'; X.beginPath(); X.arc(s * .7, -s * .6, 3, 0, TAU); X.fill(); X.globalAlpha = 1; X.restore(); }
  }
  function drawSki(x, y) { const w = Math.min(laneW * .34, 40), h = w * 2.1;
    // wake
    X.strokeStyle = 'rgba(255,255,255,.6)'; X.lineWidth = 3; X.beginPath(); X.moveTo(x - w * .4, y + h * .4); X.lineTo(x - w * 1.3, y + h * 1.6); X.moveTo(x + w * .4, y + h * .4); X.lineTo(x + w * 1.3, y + h * 1.6); X.stroke();
    X.fillStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.moveTo(x - w * .4, y + h * .4); X.lineTo(x + w * .4, y + h * .4); X.lineTo(x, y + h * 1.4); X.fill();
    X.save(); X.translate(x, y); X.rotate(S.tilt * .35); if (S.hurt > 0 && Math.floor(S.hurt * 10) % 2) X.globalAlpha = .4;
    X.fillStyle = 'rgba(0,0,0,.2)'; X.beginPath(); X.ellipse(4, 6, w * .55, h * .5, 0, 0, TAU); X.fill();
    X.fillStyle = '#ffffff'; X.beginPath(); X.moveTo(0, -h * .5); X.quadraticCurveTo(w * .6, -h * .2, w * .5, h * .42); X.lineTo(-w * .5, h * .42); X.quadraticCurveTo(-w * .6, -h * .2, 0, -h * .5); X.fill(); X.strokeStyle = '#0d1517'; X.lineWidth = 1.5; X.stroke();
    X.fillStyle = '#017785'; X.beginPath(); X.moveTo(0, -h * .42); X.quadraticCurveTo(w * .35, -h * .2, w * .3, h * .1); X.lineTo(-w * .3, h * .1); X.quadraticCurveTo(-w * .35, -h * .2, 0, -h * .42); X.fill();
    X.fillStyle = '#0d1517'; rr(-w * .22, -h * .02, w * .44, h * .32, w * .16); X.fill(); X.fillStyle = '#ffffff'; X.beginPath(); X.arc(0, h * .06, w * .17, 0, TAU); X.fill(); X.fillStyle = '#017785'; X.fillRect(-w * .17, h * .04, w * .34, w * .06);
    X.restore(); }
  function big(s, alpha = 1) { X.save(); X.globalAlpha = Math.max(0, Math.min(1, alpha)); X.font = `400 ${Math.round(Math.min(W, H) * .22)}px Gilda, Georgia, serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineWidth = 10; X.strokeStyle = 'rgba(13,21,23,.55)'; X.strokeText(s, W / 2, H * .38); X.fillStyle = '#fff'; X.fillText(s, W / 2, H * .38); X.restore(); }
  // ---- simulation
  let hudKey = '';
  function hud() { const k = Math.floor(S.dist) + '|' + S.shells + '|' + S.lives; if (k === hudKey) return; hudKey = k; stage.querySelector('#jsD').textContent = Math.min(target, Math.floor(S.dist)); stage.querySelector('#jsS').textContent = S.shells; stage.querySelector('#jsL').textContent = '●'.repeat(S.lives) + '○'.repeat(LIVES - S.lives); }
  function update(dt) {
    if (S.state === 'count') { S.cd -= dt; if (S.cd <= 0) { S.state = 'run'; S.t = 0; ctx.status(`Ride ${target} m. Dodge the buoys, grab the shells.`); } return; }
    if (S.state !== 'run') return;
    S.t += dt; S.speed = L.speed * (1 + Math.min(.25, S.dist / target * .25)); S.dist += S.speed * dt; S.hurt = Math.max(0, S.hurt - dt);
    const dx = S.lane - S.x; S.x += Math.sign(dx) * Math.min(Math.abs(dx), dt * 9); S.tilt += ((dx > .02 ? 1 : dx < -.02 ? -1 : 0) - S.tilt) * Math.min(1, dt * 12);
    while (S.nextRow < S.dist + 30 && S.nextRow < target - 6) { spawnRow(S.nextRow); S.nextRow += (12 + R() * 6) * L.gap * (S.speed / L.speed); }
    while (S.banks.length && S.banks[S.banks.length - 1].d < S.dist + 40) S.banks.push(bank(S.banks[S.banks.length - 1].d + 6 + R() * 7));
    S.banks = S.banks.filter(b => b.d > S.dist - 8); S.things = S.things.filter(t => t.d > S.dist - 8);
    for (const t of S.things) { if (t.hit) continue; const ddist = t.d - S.dist, lx = Math.abs(t.lane - S.x);
      if (t.kind === 'shell') { if (Math.abs(ddist) < 1.6 && lx < .55) { t.hit = true; S.shells++; } continue; }
      if (Math.abs(ddist) < (t.kind === 'float' ? 1.1 : 1.3) && lx < .5 && S.hurt <= 0) { t.hit = true; S.lives--; S.hurt = 1.4; if (navigator.vibrate) try { navigator.vibrate(60); } catch (_) { }
        if (S.lives <= 0) return end(false); ctx.status(`Bump! ${S.lives} ${S.lives === 1 ? 'ring' : 'rings'} left.`); } }
    if (S.dist >= target) end(true);
  }
  let raf = 0, lastT = 0, done = false, destroyed = false, paused = false; const fps = { n: 0, t: 0, frames: 0, slow: 0, worst: 0, last: 0, cost: 0 };
  function loop(t) { raf = 0; if (done || paused) return; const dtr = lastT ? (t - lastT) / 1000 : 1 / 60; lastT = t; const dt = Math.min(1 / 30, dtr);
    fps.frames++; if (fps.last) { const g = t - fps.last; fps.worst = Math.max(fps.worst, g); if (g > 25) fps.slow++; } fps.last = t; fps.n++; fps.t += dtr; if (fps.t >= 1) { stage._jetski.fps = Math.round(fps.n / fps.t); fps.n = 0; fps.t = 0; }
    const c0 = performance.now(); if (!stage._jetski.sim) update(S.state === 'count' ? dtr : dt); hud(); draw(); fps.cost = fps.cost * .95 + (performance.now() - c0) * .05;
    if (!done) raf = requestAnimationFrame(loop); }
  function card(title, text, btn) { OV.innerHTML = `<div class="js-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><h3>${title}</h3><p>${text}</p>${btn ? `<button class="js-go" id="jsRes">${btn}</button>` : ''}</div>`; OV.style.display = ''; }
  function end(won) {
    if (S.state === 'over') return; S.state = 'over'; hud(); const m = Math.floor(Math.min(S.dist, target)), best = +localStorage.getItem(bestKey) || 0; if (m > best) localStorage.setItem(bestKey, m);
    if (won) { card('You made it!', `${target} m across the lake with ${S.shells} shells.`); ctx.status(`Made it! ${target} m and ${S.shells} shells.`); setTimeout(() => !destroyed && ctx.win({ text: `You rode ${target} m on your jet ski and picked up ${S.shells} shells!`, score: target + S.shells * 10 }), 1100); }
    else { card('Splash!', `You rode ${m} of ${target} m.`); ctx.status(`Splash! Out of rings at ${m} m.`); setTimeout(() => !destroyed && ctx.lose({ title: 'Splash!', text: `You bumped ${LIVES} buoys and stopped at ${m} of ${target} m. Look a little further ahead and switch lanes early.` }), 1100); }
  }
  function start() { if (S.state !== 'ready') return; fitBox(true); OV.style.display = 'none'; S.state = 'count'; S.cd = 3; lastT = 0; ctx.status('Get ready…'); raf = raf || requestAnimationFrame(loop); }
  function move(d) { if (S.state === 'ready') { start(); return; } if (S.state !== 'run' && S.state !== 'count') return; S.lane = Math.max(0, Math.min(LANES - 1, S.lane + d)); }
  stage.querySelector('#jsGo').addEventListener('click', start);
  const K = stage.querySelector('#jsK');
  K.addEventListener('pointerdown', e => { const b = e.target.closest('button[data-k]'); if (!b) return; e.preventDefault(); b.classList.add('on'); setTimeout(() => b.classList.remove('on'), 130); move(+b.dataset.k); });
  K.addEventListener('contextmenu', e => e.preventDefault());
  // swipe on the water, or tap its left / right half
  let sw = null;
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('.js-card')) return; e.preventDefault(); sw = { id: e.pointerId, x: e.clientX, y: e.clientY, used: false }; try { BOX.setPointerCapture(e.pointerId); } catch (_) { } });
  BOX.addEventListener('pointermove', e => { if (!sw || sw.id !== e.pointerId || sw.used) return; const dx = e.clientX - sw.x; if (Math.abs(dx) > 26) { sw.used = true; move(dx > 0 ? 1 : -1); } });
  BOX.addEventListener('pointerup', e => { if (!sw || sw.id !== e.pointerId) return; const s = sw; sw = null; if (s.used) return; const r = BOX.getBoundingClientRect(); move(e.clientX - r.left < r.width / 2 ? -1 : 1); });
  BOX.addEventListener('pointercancel', () => { sw = null; });
  BOX.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); K.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
  const kd = e => { const k = { ArrowLeft: -1, a: -1, A: -1, ArrowRight: 1, d: 1, D: 1 }[e.key]; if (k) { e.preventDefault(); move(k); } else if (e.key === 'Enter' || e.key === ' ') { if (S.state === 'ready') { e.preventDefault(); start(); } } };
  document.addEventListener('keydown', kd);
  const vis = () => { if (document.hidden && (S.state === 'run' || S.state === 'count')) { paused = true; card('Paused', 'Ready when you are.', 'Keep riding'); OV.querySelector('#jsRes').addEventListener('click', () => { paused = false; OV.style.display = 'none'; lastT = 0; raf = raf || requestAnimationFrame(loop); }); } };
  document.addEventListener('visibilitychange', vis);
  ctx.status(`Ride ${target} m across the lake. Tap Start.`);
  stage._jetski = { S, LANES, target, start, move, update, fps: 0, fpsStats: fps, sim: false };
  LOGOW.onload = draw; fitBox(false); size(); const onRz = () => fitBox(false); window.addEventListener('resize', onRz);
  return { destroy() { destroyed = true; done = true; cancelAnimationFrame(raf); if (RO) RO.disconnect(); document.removeEventListener('keydown', kd); document.removeEventListener('visibilitychange', vis); window.removeEventListener('resize', onRz); } };
}

function __rpSafeB() { /* fitscreen-20261108 */ try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }

// Splash Gallery: a poolside shooting gallery. Tap to squirt your water blaster at the rubber ducks, balloons and Relaxtay targets
// that float along the lane ropes. Hits in a row build a combo. Never splash the red "Dry zone" signs. Reach the goal score before time runs out.
export const GW = 100, GH = 140, ROWS = [36, 62, 90];
export const LEVELS = {
  kids:    { speed: 11, gap: 1.5, dry: 0, time: 45, goal: 600, tank: 12, refill: .26, logo: .16, bal: .3 },
  easy:    { speed: 13, gap: 1.35, dry: .1, time: 45, goal: 900, tank: 10, refill: .3, logo: .16, bal: .28 },
  medium:  { speed: 19, gap: 1.15, dry: .15, time: 45, goal: 1200, tank: 9, refill: .34, logo: .18, bal: .28 },
  hard:    { speed: 26, gap: 1, dry: .2, time: 40, goal: 1500, tank: 8, refill: .38, logo: .2, bal: .26 },
  endless: { speed: 15, gap: 1.2, dry: .16, time: 30, goal: 2000, tank: 9, refill: .32, logo: .2, bal: .28, endless: true },
};
const PTS = { duck: 10, balloon: 15, logo: 30, clock: 10, dry: -25 };
export function mount(stage, ctx) {
  const V = ctx.variant || {}, LV = V.level || 'medium', L = LEVELS[LV] || LEVELS.medium, HOUSE = V.house || 'Serenity Splash';
  const GOAL = V.goal || L.goal, TIME = V.time ?? L.time, ENDLESS = !!L.endless;
  stage.innerHTML = `<style>
  .sg-wrap{display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none}
  .sg-hud{display:flex;gap:8px}.sg-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .sg-hud b{font-size:18px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.sg-hud small{font-weight:700;color:var(--muted);font-size:12px}
  .sg-box{position:relative;width:100%;height:clamp(320px,calc(100svh - 330px),1180px);border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#0d1517;touch-action:none}
  .sg-c{display:block;width:100%;height:100%;touch-action:none}
  .sg-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(13,21,23,.35)}
  .sg-card{background:#fff;border-radius:22px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(13,21,23,.3);text-align:center;width:min(92%,430px)}
  .sg-card img{width:min(62%,220px);height:auto;display:block;margin:0 auto 10px}
  .sg-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:4px 0 6px}.sg-card p{margin:0 0 14px;color:var(--ink2);font-size:15px;line-height:1.4}
  .sg-card .k{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--brand);margin-bottom:2px}
  .sg-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  @media (max-width:600px){.sg-hud b{font-size:16px}.sg-hud div{padding:5px 8px}.sg-hud small{font-size:11px}}
  </style><div class="sg-wrap"><div class="sg-hud"><div><small>Score</small><b id="sgS">0</b></div><div><small>Goal</small><b>${GOAL.toLocaleString('en-US')}</b></div><div><small id="sgTl">Time</small><b id="sgT">${TIME}</b></div><div><small>Combo</small><b id="sgC">x1</b></div></div>
  <div class="sg-box" id="sgBox"><canvas class="sg-c" id="sgCv" aria-label="A pool with floating targets. Tap a target to squirt it with your water blaster."></canvas>
  <div class="sg-ov" id="sgO"><div class="sg-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="k">${HOUSE} pool</div><h3>Splash Gallery</h3><p>Tap the ducks, balloons and Relaxtay targets to squirt them. Hits in a row build a combo.${L.dry ? '<br>Never splash the red <b>Dry zone</b> signs.' : ''}<br>${ENDLESS ? `You start with ${TIME} seconds. Every Relaxtay target you splash adds 1 more, and it keeps getting faster. Score ${GOAL.toLocaleString('en-US')} before the clock runs out.` : `Score ${GOAL.toLocaleString('en-US')} in ${TIME} seconds.`}</p><button class="sg-go" id="sgGo">Start</button></div></div></div></div>`;
  const C = stage.querySelector('#sgCv'), X = C.getContext('2d'), OV = stage.querySelector('#sgO'), BOX = stage.querySelector('#sgBox');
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
  const S = { state: 'ready', score: 0, combo: 0, best: 0, hits: 0, shots: 0, misses: 0, dryHits: 0, time: TIME, t: 0, tank: L.tank, refillT: 0,
    targets: [], fx: [], jets: [], floats: [], rows: ROWS.map((y, i) => ({ y, dir: i % 2 ? -1 : 1, next: .2 + i * .5 })), aim: -Math.PI / 2, msg: '', msgT: 0, ramp: 1, escaped: 0 };
  const tx = x => ox + x * sc, ty = y => oy + y * sc;
  const rnd = (a, b) => a + Math.random() * (b - a);
  function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
  // ---- static background baked once per size
  let BG = null;
  function bake() { if (!W) return; BG = document.createElement('canvas'); BG.width = C.width; BG.height = C.height; const B = BG.getContext('2d'); B.setTransform(dpr, 0, 0, dpr, 0, 0);
    const bx = x => ox + x * sc, by = y => oy + y * sc, L0 = -ox / sc, LW = W / sc;
    B.fillStyle = '#0d1517'; B.fillRect(0, 0, W, H);
    // desert sky + mountains behind the pool house
    B.fillStyle = '#d9eef0'; B.fillRect(0, 0, W, by(0) + 1); let g = B.createLinearGradient(0, by(0), 0, by(20)); g.addColorStop(0, '#d9eef0'); g.addColorStop(1, '#f7fafa'); B.fillStyle = g; B.fillRect(0, by(0), W, 20 * sc);
    B.fillStyle = '#b3dde2'; B.beginPath(); B.moveTo(bx(L0), by(16)); for (let x = Math.floor(L0 / 5) * 5; x <= L0 + LW + 5; x += 5) B.lineTo(bx(x), by(11 + Math.sin(x * .13) * 3 + Math.sin(x * .41) * 1.4)); B.lineTo(W, by(20)); B.lineTo(0, by(20)); B.fill();
    // palms
    for (const [px, h] of [[8, 13], [91, 15], [80, 10]]) { B.strokeStyle = '#014b54'; B.lineWidth = sc * 1.1; B.beginPath(); B.moveTo(bx(px), by(21)); B.quadraticCurveTo(bx(px + 1.5), by(21 - h / 2), bx(px + .5), by(21 - h)); B.stroke();
      B.fillStyle = '#017785'; for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; B.beginPath(); B.ellipse(bx(px + .5 + Math.cos(a) * 3), by(21 - h + Math.sin(a) * 1.4), sc * 3.4, sc * .9, a, 0, 7); B.fill(); } }
    // pool deck back edge + coping
    B.fillStyle = '#e8eeef'; B.fillRect(0, by(20), W, 4 * sc); B.fillStyle = '#c9d1d3'; B.fillRect(0, by(23.4), W, .8 * sc);
    // water
    g = B.createLinearGradient(0, by(24), 0, by(120)); g.addColorStop(0, '#2bb3c0'); g.addColorStop(.55, '#1a8f9c'); g.addColorStop(1, '#017785'); B.fillStyle = g; B.fillRect(0, by(24), W, 96 * sc);
    B.strokeStyle = 'rgba(255,255,255,.13)'; B.lineWidth = Math.max(1, sc * .35);
    for (let y = 28; y < 118; y += 6) { B.beginPath(); for (let x = Math.floor(L0); x <= L0 + LW + 2; x += 2) { const yy = y + Math.sin(x * .25 + y) * .7; x > L0 ? B.lineTo(bx(x), by(yy)) : B.moveTo(bx(x), by(yy)); } B.stroke(); }
    if (LOGOW.complete && LOGOW.naturalWidth) { const lw = GW * sc * .5, lh = lw * LOGOW.naturalHeight / LOGOW.naturalWidth; B.globalAlpha = .1; B.drawImage(LOGOW, bx(50) - lw / 2, by(104) - lh / 2, lw, lh); B.globalAlpha = 1; }
    // lane ropes under each row
    for (const ry of ROWS) { const y = ry + 6.2; for (let x = Math.floor(L0 / 3) * 3 + 1; x < L0 + LW + 3; x += 3) { B.fillStyle = (Math.floor((x + 300) / 3) % 2) ? '#ffffff' : '#014b54'; B.beginPath(); B.ellipse(bx(x + 1), by(y), sc * 1.45, sc * .9, 0, 0, 7); B.fill(); } }
    // front deck
    B.fillStyle = '#c9d1d3'; B.fillRect(0, by(120), W, 1.2 * sc); B.fillStyle = '#eef2f3'; B.fillRect(0, by(121.2), W, Math.max(18.8 * sc, H - by(121.2)));
    B.strokeStyle = 'rgba(13,21,23,.07)'; B.lineWidth = 1; for (let x = Math.floor(L0 / 10) * 10; x <= L0 + LW; x += 10) { B.beginPath(); B.moveTo(bx(x), by(121.2)); B.lineTo(bx(x), H); B.stroke(); } B.beginPath(); B.moveTo(0, by(130.6)); B.lineTo(W, by(130.6)); B.stroke();
    // house sign
    B.font = `800 ${Math.max(10, sc * 2.6)}px Manrope,system-ui,sans-serif`; const label = HOUSE.toUpperCase() + ' POOL'; const mw = B.measureText(label).width + sc * 6;
    B.fillStyle = '#0d1517'; B.beginPath(); const sx = bx(50) - mw / 2, sy = by(2.2), sh = sc * 5.2; B.moveTo(sx + sh / 2, sy); B.arcTo(sx + mw, sy, sx + mw, sy + sh, sh / 2); B.arcTo(sx + mw, sy + sh, sx, sy + sh, sh / 2); B.arcTo(sx, sy + sh, sx, sy, sh / 2); B.arcTo(sx, sy, sx + mw, sy, sh / 2); B.fill();
    B.fillStyle = '#fff'; B.textAlign = 'center'; B.textBaseline = 'middle'; B.fillText(label, bx(50), sy + sh / 2 + 1);
  }
  // ---- targets
  function pickKind(row) { const r = Math.random(), dry = L.dry * (ENDLESS ? Math.min(1.6, S.ramp) : 1);
    if (r < dry) return 'dry'; if (r < dry + L.logo) return 'logo'; if (r < dry + L.logo + .05 && row !== 1) return 'clock'; if (row === 0 && r < dry + L.logo + L.bal + .1) return 'balloon'; if (r < dry + L.logo + L.bal * .4) return 'balloon'; return 'duck'; }
  function spawn(ri) { const row = S.rows[ri], k = pickKind(ri), sp = L.speed * (1 + ri * .12) * S.ramp * (k === 'logo' ? 1.25 : k === 'clock' ? 1.45 : 1), r = k === 'logo' ? 7.6 : k === 'clock' ? 6.4 : k === 'balloon' ? 6.8 : 7.2;
    const e0 = -ox / sc, e1 = GW + ox / sc; S.targets.push({ k, row: ri, x: row.dir > 0 ? e0 - r - 2 : e1 + r + 2, y: row.y, vx: sp * row.dir, r, ph: Math.random() * 7, hit: 0, id: Math.random(), shade: Math.floor(Math.random() * 3) }); }
  function tpos(t) { const bob = t.k === 'balloon' ? Math.sin(S.t * 2.4 + t.ph) * 2.2 : Math.sin(S.t * 3 + t.ph) * .55; return [t.x, t.y + bob - (t.k === 'balloon' ? 3 : 0)]; }
  function drawDuck(x, y, r, dir, hit) { X.save(); X.translate(x, y); if (dir < 0) X.scale(-1, 1); const s = r / 7;
    X.fillStyle = 'rgba(1,75,84,.35)'; X.beginPath(); X.ellipse(0, 5.8 * s * sc, 7 * s * sc, 1.6 * s * sc, 0, 0, 7); X.fill();
    X.fillStyle = '#ffffff'; X.strokeStyle = '#0d1517'; X.lineWidth = Math.max(1.2, sc * .35);
    X.beginPath(); X.ellipse(0, 2 * s * sc, 6.6 * s * sc, 4 * s * sc, 0, 0, 7); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(-6.4 * s * sc, 0); X.lineTo(-8.4 * s * sc, -2.4 * s * sc); X.lineTo(-5 * s * sc, -.8 * s * sc); X.fill(); X.stroke();
    X.beginPath(); X.arc(2.6 * s * sc, -3 * s * sc, 3.3 * s * sc, 0, 7); X.fill(); X.stroke();
    X.fillStyle = '#017785'; X.beginPath(); X.moveTo(5.4 * s * sc, -3.6 * s * sc); X.lineTo(8.6 * s * sc, -2.4 * s * sc); X.lineTo(5.4 * s * sc, -1.4 * s * sc); X.closePath(); X.fill(); X.stroke();
    X.fillStyle = '#0d1517'; X.beginPath(); X.arc(3.4 * s * sc, -3.8 * s * sc, .7 * s * sc, 0, 7); X.fill();
    X.strokeStyle = '#a7b1b3'; X.lineWidth = Math.max(1, sc * .3); X.beginPath(); X.ellipse(-1.2 * s * sc, 1.2 * s * sc, 3.2 * s * sc, 1.7 * s * sc, -.25, 0, 7); X.stroke(); X.restore(); }
  function drawBalloon(x, y, r, shade) { const fill = ['#017785', '#ffffff', '#2b3437'][shade], hi = ['#2bb3c0', '#ffffff', '#4b5659'][shade];
    X.strokeStyle = 'rgba(13,21,23,.45)'; X.lineWidth = Math.max(1, sc * .25); X.beginPath(); X.moveTo(x, y + r * sc * 1.05); X.quadraticCurveTo(x + sc * 1.5, y + r * sc * 1.6, x - sc * .5, y + r * sc * 2.1); X.stroke();
    X.fillStyle = fill; X.strokeStyle = '#0d1517'; X.lineWidth = Math.max(1.2, sc * .35); X.beginPath(); X.ellipse(x, y, r * .86 * sc, r * sc, 0, 0, 7); X.fill(); X.stroke();
    X.beginPath(); X.moveTo(x - sc * .9, y + r * sc * 1.12); X.lineTo(x + sc * .9, y + r * sc * 1.12); X.lineTo(x, y + r * sc * .96); X.closePath(); X.fillStyle = fill; X.fill(); X.stroke();
    X.fillStyle = shade === 1 ? 'rgba(1,119,133,.18)' : 'rgba(255,255,255,.35)'; X.beginPath(); X.ellipse(x - r * .3 * sc, y - r * .4 * sc, r * .2 * sc, r * .32 * sc, -.4, 0, 7); X.fill(); }
  function drawLogoT(x, y, r) { X.fillStyle = 'rgba(1,75,84,.35)'; X.beginPath(); X.ellipse(x, y + r * sc * .9, r * sc, r * sc * .22, 0, 0, 7); X.fill();
    X.fillStyle = '#ffffff'; X.strokeStyle = '#0d1517'; X.lineWidth = Math.max(1.4, sc * .4); X.beginPath(); X.arc(x, y, r * sc, 0, 7); X.fill(); X.stroke();
    X.strokeStyle = '#017785'; X.lineWidth = r * sc * .14; X.beginPath(); X.arc(x, y, r * sc * .8, 0, 7); X.stroke(); X.lineWidth = r * sc * .08; X.beginPath(); X.arc(x, y, r * sc * .58, 0, 7); X.stroke();
    if (LOGO.complete && LOGO.naturalWidth) { const lw = r * sc * 1.0, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.drawImage(LOGO, x - lw / 2, y - lh / 2, lw, lh); }
    else { X.fillStyle = '#017785'; X.beginPath(); X.arc(x, y, r * sc * .2, 0, 7); X.fill(); } }
  function drawClock(x, y, r) { X.fillStyle = '#0d1517'; X.strokeStyle = '#ffffff'; X.lineWidth = Math.max(1.4, sc * .45); X.beginPath(); X.arc(x, y, r * sc, 0, 7); X.fill(); X.stroke();
    X.strokeStyle = '#2bb3c0'; X.lineWidth = Math.max(1.5, sc * .5); X.beginPath(); X.arc(x, y, r * sc * .62, 0, 7); X.stroke(); X.beginPath(); X.moveTo(x, y); X.lineTo(x, y - r * sc * .45); X.moveTo(x, y); X.lineTo(x + r * sc * .32, y + r * sc * .12); X.stroke();
    X.fillStyle = '#fff'; X.font = `800 ${Math.max(9, sc * 2.4)}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('+3s', x, y + r * sc * 1.5); }
  function drawDry(x, y, r) { X.fillStyle = 'rgba(1,75,84,.35)'; X.beginPath(); X.ellipse(x, y + r * sc * .9, r * sc, r * sc * .22, 0, 0, 7); X.fill();
    X.fillStyle = '#ffffff'; X.beginPath(); X.arc(x, y, r * sc, 0, 7); X.fill(); X.strokeStyle = '#d93a3a'; X.lineWidth = r * sc * .2; X.beginPath(); X.arc(x, y, r * sc * .86, 0, 7); X.stroke();
    X.fillStyle = '#2bb3c0'; X.beginPath(); X.moveTo(x, y - r * sc * .5); X.bezierCurveTo(x + r * sc * .45, y, x + r * sc * .35, y + r * sc * .45, x, y + r * sc * .45); X.bezierCurveTo(x - r * sc * .35, y + r * sc * .45, x - r * sc * .45, y, x, y - r * sc * .5); X.fill();
    X.strokeStyle = '#d93a3a'; X.lineWidth = r * sc * .16; X.beginPath(); X.moveTo(x - r * sc * .6, y - r * sc * .6); X.lineTo(x + r * sc * .6, y + r * sc * .6); X.stroke();
    X.font = `800 ${Math.max(8, sc * 2)}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; const lw = X.measureText('DRY ZONE').width + sc * 2, lh = Math.max(12, sc * 3); X.fillStyle = '#ffffff'; rr(x - lw / 2, y + r * sc * 1.35 - lh / 2, lw, lh, lh / 2); X.fill(); X.fillStyle = '#d93a3a'; X.fillText('DRY ZONE', x, y + r * sc * 1.35 + 1); }
  function drawBlaster() { const bx = tx(50), by = ty(133), a = S.aim; X.save(); X.translate(bx, by); X.rotate(a + Math.PI / 2);
    X.fillStyle = 'rgba(13,21,23,.18)'; X.beginPath(); X.ellipse(sc * .8, sc * 2.2, sc * 7, sc * 3, 0, 0, 7); X.fill();
    X.fillStyle = '#ffffff'; X.strokeStyle = '#0d1517'; X.lineWidth = Math.max(1.4, sc * .4);
    rr(-sc * 1.6, -sc * 14, sc * 3.2, sc * 10, sc * 1.2); X.fill(); X.stroke();          // nozzle
    X.fillStyle = '#017785'; rr(-sc * 4.4, -sc * 6, sc * 8.8, sc * 10, sc * 3); X.fill(); X.stroke();   // body
    X.fillStyle = '#2bb3c0'; X.beginPath(); X.arc(0, -sc * .8, sc * 3.6, 0, 7); X.fill(); X.stroke();  // tank
    const lvl = S.tank / L.tank; X.save(); X.beginPath(); X.arc(0, -sc * .8, sc * 3.6 - 1, 0, 7); X.clip(); X.fillStyle = '#ffffff'; X.fillRect(-sc * 4, -sc * .8 + sc * 3.6 - sc * 7.2 * (1 - lvl), sc * 8, sc * 7.2 * (1 - lvl)); X.restore();
    X.fillStyle = '#0d1517'; rr(-sc * 1.2, sc * 3.4, sc * 2.4, sc * 3.6, sc * .8); X.fill();
    X.restore(); }
  function draw() { if (!W) return; X.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (BG) { X.setTransform(1, 0, 0, 1, 0, 0); X.drawImage(BG, 0, 0); X.setTransform(dpr, 0, 0, dpr, 0, 0); }
    X.save();
    for (const t of S.targets) { const [x0, y0] = tpos(t), x = tx(x0), y = ty(y0); if (t.hit) { X.globalAlpha = Math.max(0, 1 - t.hit * 2.2); }
      const r = t.r * (t.hit ? 1 + t.hit * 1.4 : 1);
      if (t.k === 'duck') drawDuck(x, y + (t.hit ? t.hit * sc * 10 : 0), r, Math.sign(t.vx), t.hit); else if (t.k === 'balloon') drawBalloon(x, y, r, t.shade); else if (t.k === 'logo') drawLogoT(x, y, r); else if (t.k === 'clock') drawClock(x, y, r); else drawDry(x, y, r);
      X.globalAlpha = 1; }
    for (const j of S.jets) { const k = Math.min(1, j.t / j.d), sx = tx(j.sx), sy = ty(j.sy), ex = tx(j.x), ey = ty(j.y), mx = sx + (ex - sx) * k, my = sy + (ey - sy) * k - Math.sin(k * Math.PI) * sc * 3;
      X.strokeStyle = 'rgba(255,255,255,.9)'; X.lineWidth = Math.max(3, sc * 1.3); X.lineCap = 'round'; X.beginPath(); X.moveTo(sx + (mx - sx) * Math.max(0, k - .45) / Math.max(k, .01), sy + (my - sy) * Math.max(0, k - .45) / Math.max(k, .01)); X.quadraticCurveTo((sx + mx) / 2, (sy + my) / 2 - sc * 2, mx, my); X.stroke();
      X.strokeStyle = 'rgba(43,179,192,.85)'; X.lineWidth = Math.max(1.5, sc * .5); X.stroke(); }
    for (const p of S.fx) { X.globalAlpha = Math.max(0, p.life / p.max); X.fillStyle = p.c; X.beginPath(); X.arc(tx(p.x), ty(p.y), p.r * sc, 0, 7); X.fill(); } X.globalAlpha = 1;
    X.textAlign = 'center'; X.textBaseline = 'middle';
    for (const f of S.floats) { X.globalAlpha = Math.min(1, f.life * 2); X.font = `800 ${Math.max(12, sc * 3.4)}px Manrope,system-ui,sans-serif`; X.lineWidth = 4; X.strokeStyle = 'rgba(13,21,23,.75)'; X.strokeText(f.txt, tx(f.x), ty(f.y)); X.fillStyle = f.bad ? '#ff8a8a' : '#ffffff'; X.fillText(f.txt, tx(f.x), ty(f.y)); } X.globalAlpha = 1;
    drawBlaster();
    if (S.tank < 1 && S.state === 'play') { X.font = `800 ${Math.max(11, sc * 2.6)}px Manrope,system-ui,sans-serif`; X.fillStyle = '#0d1517'; X.fillText('Refilling…', tx(78), ty(131)); }
    // combo meter on the deck
    if (S.state === 'play') { const m = mult(); X.font = `800 ${Math.max(11, sc * 2.6)}px Manrope,system-ui,sans-serif`; X.fillStyle = '#017785'; X.fillText(m > 1 ? `Combo x${m}` : 'Combo', tx(20), ty(128.5)); for (let i = 0; i < 5; i++) { X.fillStyle = i < S.combo % 5 || m >= 3 ? '#017785' : '#c9d1d3'; X.beginPath(); X.arc(tx(10 + i * 4.6), ty(134), sc * 1.5, 0, 7); X.fill(); } }
    if (S.msgT > 0 && S.msg) { X.font = `800 ${W < 500 ? 16 : 20}px Manrope,system-ui,sans-serif`; const mw = X.measureText(S.msg).width + 36, mh = W < 500 ? 38 : 46, my = ty(72) - mh / 2; X.globalAlpha = Math.min(1, S.msgT * 3); X.fillStyle = 'rgba(13,21,23,.86)'; rr(W / 2 - mw / 2, my, mw, mh, mh / 2); X.fill(); X.fillStyle = '#fff'; X.fillText(S.msg, W / 2, my + mh / 2 + 1); X.globalAlpha = 1; }
    X.restore(); }
  const mult = () => Math.min(3, 1 + Math.floor(S.combo / 5));
  function say(m, t = 1.1) { S.msg = m; S.msgT = t; }
  function hud() { stage.querySelector('#sgS').textContent = S.score.toLocaleString('en-US'); stage.querySelector('#sgC').textContent = 'x' + mult();
    stage.querySelector('#sgT').textContent = Math.ceil(S.time); }
  function splash(x, y, n, c) { for (let i = 0; i < n; i++) { const a = Math.random() * 7, v = rnd(8, 26); S.fx.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 10, r: rnd(.5, 1.3), life: rnd(.35, .7), max: .7, c: c || (Math.random() < .5 ? '#ffffff' : '#b3dde2') }); } }
  function shoot(x, y) { if (S.state !== 'play') return; S.aim = Math.atan2(y - 133, x - 50);
    if (S.tank < 1) { say('Refilling…', .5); return; }
    S.tank -= 1; S.shots++; const d = Math.hypot(x - 50, y - 133) / 260 + .05;
    // the hit is decided where the finger lands, at the moment of the tap (what you tap is what you splash)
    let best = null, bd = 1e9; for (const t of S.targets) { if (t.hit) continue; const [px, py] = tpos(t), dd = Math.hypot(px - x, py - y); if (dd < t.r + 1.2 && dd < bd) { bd = dd; best = t; } }
    S.jets.push({ sx: 50 + Math.cos(S.aim) * 13, sy: 133 + Math.sin(S.aim) * 13, x, y, t: 0, d, best });
    if (best) best.hit = .0001, best.pending = true; }
  function land(j) { const t = j.best; splash(j.x, j.y, t ? 14 : 7);
    if (!t) { if (S.combo >= 3) say('Combo lost', .6); S.combo = 0; S.misses++; hud(); return; }
    const [px, py] = tpos(t); t.pending = false;
    if (t.k === 'dry') { S.score = Math.max(0, S.score + PTS.dry); S.combo = 0; S.dryHits++; splash(px, py, 10, '#ff8a8a'); S.floats.push({ x: px, y: py - 6, txt: PTS.dry + ' Dry zone!', life: 1, bad: true });
      if (ENDLESS) { S.time = Math.max(0, S.time - 3); S.floats.push({ x: px, y: py + 4, txt: '-3 seconds', life: 1, bad: true }); } hud(); return; }
    S.combo++; S.best = Math.max(S.best, S.combo); S.hits++; const m = mult(), p = PTS[t.k] * m; S.score += p;
    if (t.k === 'clock') { S.time += 3; S.floats.push({ x: px, y: py - 6, txt: '+3 seconds', life: 1 }); } else { if (ENDLESS && t.k === 'logo') { S.time += 1; S.floats.push({ x: px, y: py + 5, txt: '+1s', life: .8 }); } S.floats.push({ x: px, y: py - 6, txt: '+' + p + (m > 1 ? ' x' + m : ''), life: 1 }); }
    if (m > 1 && S.combo % 5 === 0) say(`Combo x${m}!`, .7);
    hud(); if (S.score >= GOAL && !S.goalSaid) { S.goalSaid = true; say('Goal reached! Keep going', 1.2); } }
  function update(dt) { S.msgT = Math.max(0, S.msgT - dt);
    for (const p of S.fx) { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 60 * dt; } S.fx = S.fx.filter(p => p.life > 0);
    for (const f of S.floats) { f.life -= dt; f.y -= 9 * dt; } S.floats = S.floats.filter(f => f.life > 0);
    if (S.state !== 'play') return; S.t += dt;
    if (ENDLESS) S.ramp = Math.min(2.4, 1 + S.t / 50); { S.time -= dt; if (S.time <= 0) { S.time = 0; hud(); return end(); } if (Math.ceil(S.time) !== S.lastSec) { S.lastSec = Math.ceil(S.time); hud(); if (S.lastSec === 10) say('10 seconds left', .9); } }
    S.refillT += dt; const per = 1 / (L.refill * 10); while (S.refillT > per) { S.refillT -= per; S.tank = Math.min(L.tank, S.tank + 1); }
    for (const j of S.jets) { j.t += dt; if (j.t >= j.d && !j.done) { j.done = true; land(j); if (S.state !== 'play') return; } } S.jets = S.jets.filter(j => j.t < j.d + .05);
    for (let i = 0; i < S.rows.length; i++) { const row = S.rows[i]; row.next -= dt; if (row.next <= 0) { spawn(i); row.next = rnd(.9, 1.7) * L.gap / Math.sqrt(S.ramp) * (19 / Math.max(11, L.speed)) ** .35 * (i === 1 ? .95 : 1); } }
    for (const t of S.targets) { if (t.hit && !t.pending) t.hit += dt; else if (!t.hit) t.x += t.vx * dt; else t.x += t.vx * dt * .2; }
    const keep = [], e0 = -ox / sc, e1 = GW + ox / sc; for (const t of S.targets) { const out = t.vx > 0 ? t.x > e1 + t.r + 3 : t.x < e0 - t.r - 3; if (t.hit > .5) continue; if (out && !t.hit) continue; keep.push(t); } S.targets = keep; }
  let raf = 0, lastT = 0, done = false, destroyed = false; const fps = { n: 0, t: 0, frames: 0, slow: 0, last: 0, cost: 0 };
  function loop(t) { raf = 0; if (done) return; const dtr = lastT ? (t - lastT) / 1000 : 1 / 60; lastT = t; const dt = Math.min(1 / 30, dtr);
    fps.frames++; if (fps.last && t - fps.last > 25) fps.slow++; fps.last = t; fps.n++; fps.t += dtr; if (fps.t >= 1) { api.fps = Math.round(fps.n / fps.t); fps.n = 0; fps.t = 0; }
    const c0 = performance.now(); update(dt); draw(); fps.cost = fps.cost * .95 + (performance.now() - c0) * .05; raf = requestAnimationFrame(loop); }
  function card(title, text) { OV.innerHTML = `<div class="sg-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="k">${HOUSE} pool</div><h3>${title}</h3><p>${text}</p></div>`; OV.style.display = ''; }
  function end() { if (S.state === 'over') return; S.state = 'over'; S.targets.forEach(t => t.pending = false); hud(); draw(); const won = S.score >= GOAL, acc = S.shots ? Math.round(S.hits / S.shots * 100) : 0, sc2 = S.score.toLocaleString('en-US');
    if (won) { card('You made a splash!', `${sc2} points (goal ${GOAL.toLocaleString('en-US')}).<br>${S.hits} hits · ${acc}% on target · best combo ${S.best}.`); ctx.status(`You scored ${sc2}!`);
      setTimeout(() => !destroyed && ctx.win({ text: `You scored ${sc2} at Splash Gallery by the ${HOUSE} pool, with a best combo of ${S.best}!`, score: S.score }), 1100); }
    else { card("Time's up", `${sc2} points. The goal was ${GOAL.toLocaleString('en-US')}.`); ctx.status(`${sc2} points. Goal ${GOAL.toLocaleString('en-US')}.`);
      setTimeout(() => !destroyed && ctx.lose({ title: "Time's up", text: `You scored ${sc2}; the goal was ${GOAL.toLocaleString('en-US')}. Aim for the Relaxtay targets (30 each) and keep your combo going: every 5 hits in a row raises it.` }), 1100); } }
  function start() { if (S.state !== 'ready') return; fitBox(true); OV.style.display = 'none'; S.state = 'play'; lastT = 0; say('Go!', .7); hud(); ctx.status(ENDLESS ? `Splash Relaxtay targets for extra time. Score ${GOAL.toLocaleString('en-US')}.` : `Score ${GOAL.toLocaleString('en-US')} in ${TIME} seconds. Tap to splash.`); raf = raf || requestAnimationFrame(loop); }
  stage.querySelector('#sgGo').addEventListener('click', start);
  // ---- input: every finger that lands on the pool is one squirt
  const toField = (cx, cy) => { const r = C.getBoundingClientRect(); return [(cx - r.left - ox) / sc, (cy - r.top - oy) / sc]; };
  let lastTouch = 0;
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('.sg-card')) return; e.preventDefault(); if (e.pointerType === 'touch') lastTouch = performance.now(); const [x, y] = toField(e.clientX, e.clientY); shoot(x, y); });
  BOX.addEventListener('touchstart', e => { if (e.target.closest('.sg-card')) return; e.preventDefault(); if (performance.now() - lastTouch < 400) return; for (const t of e.changedTouches) { const [x, y] = toField(t.clientX, t.clientY); shoot(x, y); } }, { passive: false });
  BOX.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
  const kd = e => { if ((e.key === 'Enter' || e.key === ' ') && S.state === 'ready') { e.preventDefault(); start(); } };
  document.addEventListener('keydown', kd);
  ctx.status(`Splash Gallery at the ${HOUSE} pool. Tap Start.`);
  const api = stage._splashgallery = { S, L, GOAL, start, tpos, shoot, tick: n => { for (let i = 0; i < n && S.state === 'play'; i++) update(1 / 60); }, toScreen: (x, y) => { const r = C.getBoundingClientRect(); return [r.left + ox + x * sc, r.top + oy + y * sc]; }, fps: 0, fpsStats: fps };
  LOGO.onload = () => { bake(); draw(); }; LOGOW.onload = () => { bake(); draw(); }; fitBox(false); size(); const onRz = () => fitBox(false); window.addEventListener('resize', onRz);
  raf = requestAnimationFrame(loop);
  return { destroy() { destroyed = true; done = true; cancelAnimationFrame(raf); if (RO) RO.disconnect(); document.removeEventListener('keydown', kd); window.removeEventListener('resize', onRz); } };
}

function __rpSafeB() { /* fitscreen-20261108 */ try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }

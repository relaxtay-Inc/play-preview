// Paintball Targets: wooden targets pop up around a Relaxtay backyard (behind the hot tub, the grill, the palms, the pool fence).
// Tap a target to splat it with teal paint before it drops again. 8 paintballs in the hopper: tap Reload when you run low. Timed rounds.
export const GW = 100, GH = 140;
export const LEVELS = {
  easy:   { up: 2.2, gap: .75, time: 45, goal: 3000, cardP: .1, ai: 0 },
  medium: { up: 1.6, gap: .6, time: 45, goal: 4000, cardP: .15, ai: 0 },
  hard:   { up: 1.15, gap: .48, time: 45, goal: 5000, cardP: .2, ai: 0 },
  vs:     { up: 1.5, gap: .6, time: 45, goal: 0, cardP: .15, ai: 1 },
};
// target spots: behind things in the yard (x, ground y, cover height, scale)
const SPOTS = [[16, 46, 8, .8, 'palm'], [50, 44, 8, .8, 'cabana'], [84, 46, 8, .8, 'palm'], [28, 72, 10, .95, 'hottub'], [72, 72, 10, .95, 'grill'], [12, 98, 12, 1.1, 'lounger'], [50, 100, 12, 1.1, 'planter'], [88, 98, 12, 1.1, 'lounger']];
export function mount(stage, ctx) {
  const V = ctx.variant || {}, LV = V.level || 'medium', L = LEVELS[LV] || LEVELS.medium, HOUSE = V.house || 'Fire & Fun', VS = !!L.ai, MAG = 8;
  const RX = VS ? Math.round(((V.rx || 4300) + (Math.random() - .5) * 800) / 10) * 10 : 0, GOAL = VS ? RX : L.goal;
  stage.innerHTML = `<style>
  .pb-wrap{display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none}
  .pb-hud{display:flex;gap:8px}.pb-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .pb-hud b{font-size:18px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.pb-hud small{font-weight:700;color:var(--muted);font-size:12px}
  .pb-box{position:relative;width:100%;height:clamp(320px,calc(100svh - 330px),1180px);border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#0d1517;touch-action:none}
  .pb-c{display:block;width:100%;height:100%;touch-action:none}
  .pb-rl{position:absolute;right:14px;bottom:14px;min-width:120px;min-height:60px;border:0;border-radius:18px;background:#0d1517;color:#fff;font:800 18px Manrope,system-ui,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.3);touch-action:manipulation;-webkit-tap-highlight-color:transparent;display:none}
  .pb-rl.low{background:var(--brand)}.pb-rl:active{transform:scale(.97)}
  .pb-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(13,21,23,.35)}
  .pb-card{background:#fff;border-radius:22px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(13,21,23,.3);text-align:center;width:min(92%,430px)}
  .pb-card img{width:min(62%,220px);height:auto;display:block;margin:0 auto 10px}
  .pb-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:4px 0 6px}.pb-card p{margin:0 0 14px;color:var(--ink2);font-size:15px;line-height:1.4}
  .pb-card .k{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--brand);margin-bottom:2px}
  .pb-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  @media (max-width:600px){.pb-hud b{font-size:16px}.pb-hud div{padding:5px 8px}.pb-hud small{font-size:11px}.pb-rl{min-width:104px;font-size:16px}}
  </style><div class="pb-wrap"><div class="pb-hud"><div><small>Score</small><b id="pbS">0</b></div><div><small>${VS ? 'Relaxtay' : 'Goal'}</small><b>${GOAL.toLocaleString('en-US')}</b></div><div><small>Time</small><b id="pbT">${L.time}</b></div></div>
  <div class="pb-box" id="pbBox"><canvas class="pb-c" id="pbC" aria-label="A backyard with wooden targets popping up. Tap a target to splat it with paint."></canvas><button class="pb-rl" id="pbR">Reload</button>
  <div class="pb-ov" id="pbO"><div class="pb-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="k">${HOUSE} backyard</div><h3>Paintball Targets</h3><p>Wooden targets pop up behind the palms, the hot tub, the grill and the loungers. Tap one to splat it with teal paint before it drops.<br>The middle ring scores more. Leave the white <b>Relaxtay</b> cards alone. You have ${MAG} paintballs: tap Reload when you run low.<br>${VS ? `Relaxtay scored ${RX.toLocaleString('en-US')} here. Beat it in ${L.time} seconds.` : `Score ${GOAL.toLocaleString('en-US')} in ${L.time} seconds.`}</p><button class="pb-go" id="pbGo">Start</button></div></div></div></div>`;
  const C = stage.querySelector('#pbC'), X = C.getContext('2d'), OV = stage.querySelector('#pbO'), BOX = stage.querySelector('#pbBox'), RL = stage.querySelector('#pbR');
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
  const rnd = (a, b) => a + Math.random() * (b - a);
  const S = { state: 'ready', score: 0, time: L.time, ammo: MAG, reload: 0, t: 0, next: .6, tg: SPOTS.map((s, i) => ({ i, x: s[0], gy: s[1], cov: s[2], k: s[3], kind: s[4], up: 0, phase: 'down', t: 0, life: 0, card: false, hit: 0, splats: [] })), fx: [], floats: [], hits: 0, shots: 0, cards: 0, streak: 0, msg: '', msgT: 0 };
  const tx = x => ox + x * sc, ty = y => oy + y * sc;
  function rr(X, x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
  const TR = 6.4;   // target face radius at scale 1
  const CT = { palm: 6, cabana: 7, hottub: 8, grill: 8, lounger: 5, planter: 9.5 }, DX = { lounger: -3.5 };
  const ctop = t => t.gy - CT[t.kind] * t.k;
  const face = t => { const r = TR * t.k, c = ctop(t) + r * 1.1 - r * 2.3 * t.up; return { x: t.x + (DX[t.kind] || 0) * t.k, y: c, r }; };
  let BG = null;
  function bake() { if (!W) return; BG = document.createElement('canvas'); BG.width = C.width; BG.height = C.height; const B = BG.getContext('2d'); B.setTransform(dpr, 0, 0, dpr, 0, 0); const by = y => oy + y * sc, bx = x => ox + x * sc;
    let g = B.createLinearGradient(0, 0, 0, by(30)); g.addColorStop(0, '#d9eef0'); g.addColorStop(1, '#f7fafa'); B.fillStyle = g; B.fillRect(0, 0, W, by(30));
    // the house wall and roofline at the back
    B.fillStyle = '#e8eeef'; B.fillRect(0, by(14), W, by(36) - by(14)); B.fillStyle = '#0d1517'; B.fillRect(0, by(13), W, sc * 1.4);
    for (let x = bx(6); x < W; x += sc * 22) { B.fillStyle = '#014b54'; rr(B, x, by(19), sc * 12, sc * 11, sc); B.fill(); B.strokeStyle = '#ffffff'; B.lineWidth = sc * .5; B.beginPath(); B.moveTo(x + sc * 6, by(19)); B.lineTo(x + sc * 6, by(30)); B.stroke(); }
    // lawn
    g = B.createLinearGradient(0, by(36), 0, H); g.addColorStop(0, '#b3dde2'); g.addColorStop(1, '#7cc4cc'); B.fillStyle = g; B.fillRect(0, by(36), W, H - by(36));
    B.strokeStyle = 'rgba(255,255,255,.18)'; B.lineWidth = sc * 1.4; for (let y = 40; y < GH; y += 8) { B.beginPath(); B.moveTo(0, by(y)); B.lineTo(W, by(y + 2)); B.stroke(); }
    // pool strip
    B.fillStyle = '#ffffff'; B.fillRect(0, by(112), W, sc * 2); g = B.createLinearGradient(0, by(114), 0, H); g.addColorStop(0, '#2bb3c0'); g.addColorStop(1, '#017785'); B.fillStyle = g; B.fillRect(0, by(114), W, H - by(114));
    B.strokeStyle = 'rgba(255,255,255,.2)'; B.lineWidth = Math.max(1, sc * .35); for (let y = 118; y < GH + 10; y += 5) { B.beginPath(); for (let x = -2; x < GW + 40; x += 3) { const yy = y + Math.sin(x * .3 + y) * .6; x < 0 ? B.moveTo(bx(x), by(yy)) : B.lineTo(bx(x), by(yy)); } B.stroke(); }
    if (LOGO.complete && LOGO.naturalWidth) { const lw = Math.min(W * .28, 190), lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; B.fillStyle = 'rgba(255,255,255,.9)'; rr(B, W / 2 - lw / 2 - sc * 2, by(2), lw + sc * 4, lh + sc * 3, sc * 2); B.fill(); B.drawImage(LOGO, W / 2 - lw / 2, by(2) + sc * 1.5, lw, lh); }
    B.fillStyle = '#4b5659'; B.font = `800 ${Math.max(8, sc * 1.8)}px Manrope,system-ui,sans-serif`; B.textAlign = 'center'; B.textBaseline = 'middle'; B.fillText((HOUSE + ' backyard').toUpperCase(), W / 2, by(33)); }
  function drawCover(t) { const x = tx(t.x), y = ty(t.gy), k = t.k * sc;
    X.fillStyle = 'rgba(13,21,23,.18)'; X.beginPath(); X.ellipse(x, y + k * 1.2, k * 10, k * 1.6, 0, 0, 7); X.fill();
    if (t.kind === 'palm') { X.fillStyle = '#014b54'; rr(X, x - k * 9, y - k * 6, k * 18, k * 7, k * 3); X.fill(); return; }
    if (t.kind === 'cabana') { X.fillStyle = '#ffffff'; X.strokeStyle = '#0d1517'; X.lineWidth = Math.max(1, sc * .3); rr(X, x - k * 10, y - k * 7, k * 20, k * 7, k); X.fill(); X.stroke(); X.fillStyle = '#017785'; for (let i = 0; i < 5; i++) X.fillRect(x - k * 10 + i * k * 4, y - k * 7, k * 2, k * 7); return; }
    if (t.kind === 'hottub') { X.fillStyle = '#4b5659'; rr(X, x - k * 11, y - k * 8, k * 22, k * 9, k * 2); X.fill(); X.fillStyle = '#2bb3c0'; rr(X, x - k * 9.5, y - k * 7, k * 19, k * 3, k); X.fill(); X.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 4; i++) { X.beginPath(); X.arc(x - k * 6 + i * k * 4, y - k * 5.6, k * .7, 0, 7); X.fill(); } X.fillStyle = '#ffffff'; X.font = `800 ${Math.max(7, k * 1.8)}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('HOT TUB', x, y - k * 1.8); return; }
    if (t.kind === 'grill') { X.fillStyle = '#0d1517'; rr(X, x - k * 9, y - k * 8, k * 18, k * 8, k * 2); X.fill(); X.fillStyle = '#a7b1b3'; X.fillRect(x - k * 7, y - k * 6.5, k * 14, k * 1); X.fillStyle = '#4b5659'; X.fillRect(x - k * 8, y - k * 1, k * 2, k * 2); X.fillRect(x + k * 6, y - k * 1, k * 2, k * 2); return; }
    if (t.kind === 'lounger') { X.fillStyle = '#ffffff'; X.strokeStyle = '#0d1517'; X.lineWidth = Math.max(1, sc * .3); X.beginPath(); X.moveTo(x - k * 11, y); X.lineTo(x - k * 11, y - k * 5); X.lineTo(x + k * 4, y - k * 5); X.lineTo(x + k * 10, y - k * 11); X.lineTo(x + k * 11, y - k * 9.5); X.lineTo(x + k * 7, y - k * 3); X.lineTo(x + k * 7, y); X.closePath(); X.fill(); X.stroke(); X.strokeStyle = '#017785'; X.lineWidth = k * .9; for (let i = 0; i < 4; i++) { X.beginPath(); X.moveTo(x - k * 9 + i * k * 3.4, y - k * 5); X.lineTo(x - k * 9 + i * k * 3.4, y - k * .6); X.stroke(); } return; }
    // planter
    X.fillStyle = '#4b5659'; rr(X, x - k * 9, y - k * 7, k * 18, k * 8, k * 1.5); X.fill(); X.fillStyle = '#017785'; for (let i = 0; i < 6; i++) { X.beginPath(); X.arc(x - k * 7.5 + i * k * 3, y - k * 7.5, k * 2.4, 0, 7); X.fill(); } }
  function drawBack(t) { if (t.kind !== 'palm') return; const x = tx(t.x) + t.k * sc * 7, y = ty(t.gy), k = t.k * sc;
    X.fillStyle = '#4b5659'; X.fillRect(x - k * 1.2, y - k * 22, k * 2.4, k * 22); X.fillStyle = '#017785'; for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * .45; X.beginPath(); X.ellipse(x + Math.cos(a) * k * 6, y - k * 22 + Math.sin(a) * k * 3 + k * 2, k * 7, k * 1.8, a, 0, 7); X.fill(); } }
  function drawTarget(t) { if (t.up <= 0.01) return; const f = face(t), x = tx(f.x), y = ty(f.y), r = f.r * sc;
    X.save(); X.beginPath(); X.rect(0, 0, W, ty(ctop(t)) + 1); X.clip();
    X.fillStyle = '#4b5659'; X.fillRect(x - sc * .8 * t.k, y, sc * 1.6 * t.k, ty(ctop(t)) - y + 2);
    if (t.card) { X.fillStyle = '#ffffff'; X.strokeStyle = '#0d1517'; X.lineWidth = Math.max(1.5, sc * .4); rr(X, x - r, y - r * 1.05, r * 2, r * 2.1, r * .25); X.fill(); X.stroke();
      if (LOGO.complete && LOGO.naturalWidth) { const lw = r * 1.6, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.drawImage(LOGO, x - lw / 2, y - lh / 2 - r * .15, lw, lh); }
      X.fillStyle = '#d93a3a'; X.font = `800 ${Math.max(8, r * .3)}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('DO NOT HIT', x, y + r * .62); }
    else { X.fillStyle = '#ffffff'; X.strokeStyle = '#0d1517'; X.lineWidth = Math.max(1.5, sc * .45); X.beginPath(); X.arc(x, y, r, 0, 7); X.fill(); X.stroke();
      // wood grain
      X.strokeStyle = 'rgba(75,86,89,.25)'; X.lineWidth = 1; for (let i = -2; i <= 2; i++) { X.beginPath(); X.moveTo(x - r * .9, y + i * r * .35); X.lineTo(x + r * .9, y + i * r * .35 + r * .05); X.stroke(); }
      X.strokeStyle = '#0d1517'; X.lineWidth = Math.max(1.5, r * .12); X.beginPath(); X.arc(x, y, r * .66, 0, 7); X.stroke(); X.fillStyle = '#0d1517'; X.beginPath(); X.arc(x, y, r * .3, 0, 7); X.fill(); X.fillStyle = '#ffffff'; X.beginPath(); X.arc(x, y, r * .1, 0, 7); X.fill(); }
    for (const s of t.splats) { X.fillStyle = '#017785'; X.beginPath(); for (let i = 0; i < 12; i++) { const a = i / 12 * 7, rr2 = s.r * sc * (i % 2 ? .55 : 1) * (1 + s.j[i] * .4); i ? X.lineTo(x + s.dx * sc + Math.cos(a) * rr2, y + s.dy * sc + Math.sin(a) * rr2) : X.moveTo(x + s.dx * sc + Math.cos(a) * rr2, y + s.dy * sc + Math.sin(a) * rr2); } X.closePath(); X.fill();
      X.fillStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.arc(x + s.dx * sc - s.r * sc * .25, y + s.dy * sc - s.r * sc * .25, s.r * sc * .25, 0, 7); X.fill(); }
    X.restore(); }
  function draw() { if (!W) return; X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = '#0d1517'; X.fillRect(0, 0, C.width, C.height); if (BG) X.drawImage(BG, 0, 0); X.setTransform(dpr, 0, 0, dpr, 0, 0);
    // back row first so near covers overlap far targets
    for (const t of S.tg) { drawBack(t); drawTarget(t); drawCover(t); }
    for (const p of S.fx) { X.globalAlpha = Math.max(0, p.life / p.max); X.fillStyle = p.c; X.beginPath(); X.arc(tx(p.x), ty(p.y), p.r * sc, 0, 7); X.fill(); } X.globalAlpha = 1;
    X.textAlign = 'center'; X.textBaseline = 'middle';
    for (const f of S.floats) { X.globalAlpha = Math.min(1, f.life * 2); X.font = `800 ${Math.max(12, sc * 3)}px Manrope,system-ui,sans-serif`; X.lineWidth = 4; X.strokeStyle = 'rgba(13,21,23,.75)'; X.strokeText(f.txt, tx(f.x), ty(f.y)); X.fillStyle = f.bad ? '#ff8a8a' : '#ffffff'; X.fillText(f.txt, tx(f.x), ty(f.y)); } X.globalAlpha = 1;
    // hopper (paintballs left)
    if (S.state === 'play') { const bx = tx(5), by = ty(GH - 6); X.fillStyle = 'rgba(13,21,23,.82)'; rr(X, bx - sc * 2.6, by - sc * 2.6, sc * (MAG * 3.4 + 1.8), sc * 5.2, sc * 2.6); X.fill(); for (let i = 0; i < MAG; i++) { X.fillStyle = i < S.ammo ? '#2bb3c0' : 'rgba(255,255,255,.12)'; X.strokeStyle = i < S.ammo ? '#ffffff' : 'rgba(255,255,255,.35)'; X.lineWidth = 1.5; X.beginPath(); X.arc(bx + i * sc * 3.4, by, sc * 1.3, 0, 7); X.fill(); X.stroke(); }
      if (S.ammo === 0) { X.font = `800 ${Math.max(12, sc * 2.6)}px Manrope,system-ui,sans-serif`; X.fillStyle = '#ffffff'; X.textAlign = 'left'; X.fillText('Out of paint: tap Reload', bx - sc, by - sc * 5); X.textAlign = 'center'; } }
    if (S.msgT > 0 && S.msg) { X.font = `800 ${W < 500 ? 16 : 20}px Manrope,system-ui,sans-serif`; const mw = X.measureText(S.msg).width + 36, mh = W < 500 ? 38 : 46, my = ty(58) - mh / 2; X.globalAlpha = Math.min(1, S.msgT * 3); X.fillStyle = 'rgba(13,21,23,.86)'; rr(X, W / 2 - mw / 2, my, mw, mh, mh / 2); X.fill(); X.fillStyle = '#fff'; X.fillText(S.msg, W / 2, my + mh / 2 + 1); X.globalAlpha = 1; } }
  function say(m, t = 1.1) { S.msg = m; S.msgT = t; }
  function hud() { stage.querySelector('#pbS').textContent = S.score.toLocaleString('en-US'); stage.querySelector('#pbT').textContent = Math.ceil(S.time); RL.classList.toggle('low', S.ammo <= 2); RL.textContent = S.reload > 0 ? 'Reloading…' : `Reload (${S.ammo})`; }
  function popUp() { const free = S.tg.filter(t => t.phase === 'down' && t.t <= 0); if (!free.length) return; const t = free[Math.floor(Math.random() * free.length)];
    t.phase = 'rise'; t.card = Math.random() < L.cardP; t.splats = []; t.hit = 0; const ramp = 1 - Math.min(.35, S.t / L.time * .35); t.life = L.up * ramp * rnd(.85, 1.2) * (t.k < .9 ? 1.1 : 1); }
  function fire(x, y) { if (S.state !== 'play') return; if (S.reload > 0) return; if (S.ammo <= 0) { say('Out of paint: tap Reload', .8); return; }
    S.ammo--; S.shots++;
    let hit = null; for (const t of [...S.tg].reverse()) { if (t.up < .35 || t.phase === 'down' || t.hit) continue; const f = face(t), coverTop = ctop(t); if (y > coverTop + .5) continue; const d = Math.hypot(x - f.x, y - f.y); if (t.card ? (Math.abs(x - f.x) < f.r + 1 && Math.abs(y - f.y) < f.r * 1.05 + 1) : d < f.r + 1.2) { hit = { t, d, f }; break; } }
    for (let i = 0; i < 8; i++) { const a = Math.random() * 7, v = rnd(8, 22); S.fx.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: rnd(.4, 1), life: .4, max: .4, c: '#017785' }); }
    if (!hit) { S.streak = 0; hud(); return; }
    const { t, d, f } = hit; t.splats.push({ dx: x - f.x, dy: y - f.y, r: rnd(1.6, 2.2) * t.k, j: Array.from({ length: 12 }, () => Math.random()) }); t.hit = 1; t.phase = 'fall'; t.hold = .25;
    if (t.card) { S.score = Math.max(0, S.score - 150); S.cards++; S.streak = 0; S.floats.push({ x: f.x, y: f.y - f.r - 2, txt: '-150 not that one!', life: 1, bad: true }); hud(); return; }
    const ring = d < f.r * .3 ? 3 : d < f.r * .66 ? 2 : 1, base = [0, 50, 100, 200][ring] * (t.k < .9 ? 1.5 : 1); S.streak++; const bonus = S.streak >= 3 ? Math.min(100, (S.streak - 2) * 20) : 0, p = Math.round(base + bonus); S.score += p; S.hits++;
    S.floats.push({ x: f.x, y: f.y - f.r - 2, txt: (ring === 3 ? 'Bullseye +' : '+') + p, life: .9 }); hud();
    if (S.score >= GOAL && !S.goalSaid) { S.goalSaid = true; say(VS ? 'You passed Relaxtay! Keep going' : 'Goal reached! Keep going', 1.1); } }
  function reload() { if (S.state !== 'play' || S.reload > 0 || S.ammo >= MAG) return; S.reload = .9; hud(); }
  function update(dt) { S.msgT = Math.max(0, S.msgT - dt);
    for (const p of S.fx) { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; } S.fx = S.fx.filter(p => p.life > 0);
    for (const f of S.floats) { f.life -= dt; f.y -= 9 * dt; } S.floats = S.floats.filter(f => f.life > 0);
    if (S.state !== 'play') return; S.t += dt; S.time -= dt;
    if (Math.ceil(S.time) !== S.lastSec) { S.lastSec = Math.ceil(S.time); hud(); if (S.lastSec === 10) say('10 seconds left', .9); }
    if (S.time <= 0) { S.time = 0; hud(); return end(); }
    if (S.reload > 0) { S.reload -= dt; if (S.reload <= 0) { S.reload = 0; S.ammo = MAG; hud(); } }
    S.next -= dt; if (S.next <= 0) { popUp(); if (Math.random() < .35 + S.t / L.time * .3) popUp(); S.next = L.gap * rnd(.8, 1.3) * (1 - Math.min(.3, S.t / L.time * .3)) * 1.6; }
    for (const t of S.tg) { if (t.phase === 'rise') { t.up = Math.min(1, t.up + dt * 6); if (t.up >= 1) t.phase = 'up'; }
      else if (t.phase === 'up') { t.life -= dt; if (t.life <= 0) { t.phase = 'fall'; t.hold = 0; if (!t.card) S.streak = 0; } }
      else if (t.phase === 'fall') { if (t.hold > 0) { t.hold -= dt; continue; } t.up = Math.max(0, t.up - dt * 5); if (t.up <= 0) { t.phase = 'down'; t.t = rnd(.4, 1.2); } }
      else t.t -= dt; } }
  let raf = 0, lastT = 0, done = false, destroyed = false; const fps = { n: 0, t: 0, frames: 0, slow: 0, last: 0, cost: 0 };
  function loop(t) { raf = 0; if (done) return; const dtr = lastT ? (t - lastT) / 1000 : 1 / 60; lastT = t; const dt = Math.min(1 / 30, dtr);
    fps.frames++; if (fps.last && t - fps.last > 25) fps.slow++; fps.last = t; fps.n++; fps.t += dtr; if (fps.t >= 1) { api.fps = Math.round(fps.n / fps.t); fps.n = 0; fps.t = 0; }
    const c0 = performance.now(); update(dt); draw(); fps.cost = fps.cost * .95 + (performance.now() - c0) * .05; raf = requestAnimationFrame(loop); }
  function card(title, text) { OV.innerHTML = `<div class="pb-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="k">${HOUSE} backyard</div><h3>${title}</h3><p>${text}</p></div>`; OV.style.display = ''; RL.style.display = 'none'; }
  function end() { if (S.state === 'over') return; S.state = 'over'; hud(); draw(); const won = S.score > GOAL || (!VS && S.score >= GOAL), s2 = S.score.toLocaleString('en-US'), g2 = GOAL.toLocaleString('en-US'), acc = S.shots ? Math.round(S.hits / S.shots * 100) : 0;
    if (won) { card(VS ? 'You beat Relaxtay!' : 'Splat-tastic!', `${s2} points${VS ? `, Relaxtay ${g2}` : ` (goal ${g2})`}.<br>${S.hits} targets · ${acc}% of your paintballs hit.`); ctx.status(`You scored ${s2}!`);
      setTimeout(() => !destroyed && ctx.win({ text: VS ? `You beat Relaxtay ${s2} to ${g2} at Paintball Targets in the ${HOUSE} backyard!` : `You scored ${s2} at Paintball Targets in the ${HOUSE} backyard!`, score: S.score }), 1100); }
    else { const t = VS ? 'Relaxtay won' : "Time's up"; card(t, `${s2} points. ${VS ? `Relaxtay scored ${g2}` : `The goal was ${g2}`}.`); ctx.status(`${s2} points.`);
      setTimeout(() => !destroyed && ctx.lose({ title: t, text: `You scored ${s2}; ${VS ? 'Relaxtay scored' : 'the goal was'} ${g2}. Aim for the middle of each target, reload before you run out, and never hit the white Relaxtay cards.` }), 1100); } }
  function start() { if (S.state !== 'ready') return; fitBox(true); OV.style.display = 'none'; RL.style.display = 'block'; S.state = 'play'; lastT = 0; say('Go!', .7); hud(); ctx.status(VS ? `Beat Relaxtay's ${GOAL.toLocaleString('en-US')}. Tap the targets.` : `Score ${GOAL.toLocaleString('en-US')} in ${L.time} seconds. Tap the targets.`); raf = raf || requestAnimationFrame(loop); }
  stage.querySelector('#pbGo').addEventListener('click', start);
  RL.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); reload(); });
  RL.addEventListener('touchstart', e => { e.preventDefault(); e.stopPropagation(); if (performance.now() - lastTouch > 400) reload(); }, { passive: false });
  const toField = (cx, cy) => { const r = C.getBoundingClientRect(); return [(cx - r.left - ox) / sc, (cy - r.top - oy) / sc]; };
  let lastTouch = 0;
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('.pb-card') || e.target === RL) return; e.preventDefault(); if (e.pointerType === 'touch') lastTouch = performance.now(); const [x, y] = toField(e.clientX, e.clientY); fire(x, y); });
  BOX.addEventListener('touchstart', e => { if (e.target.closest('.pb-card') || e.target === RL) return; e.preventDefault(); if (performance.now() - lastTouch < 400) return; for (const t of e.changedTouches) { const [x, y] = toField(t.clientX, t.clientY); fire(x, y); } }, { passive: false });
  BOX.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
  const kd = e => { if ((e.key === 'Enter' || e.key === ' ') && S.state === 'ready') { e.preventDefault(); start(); } if ((e.key === 'r' || e.key === 'R') && S.state === 'play') reload(); };
  document.addEventListener('keydown', kd);
  ctx.status(`Paintball Targets in the ${HOUSE} backyard. Tap Start.`);
  const api = stage._paintball = { S, L, GOAL, start, fire, reload, face, MAG, tick: n => { for (let i = 0; i < n && S.state === 'play'; i++) update(1 / 60); }, toScreen: (x, y) => { const r = C.getBoundingClientRect(); return [r.left + ox + x * sc, r.top + oy + y * sc]; }, fps: 0, fpsStats: fps };
  LOGO.onload = () => { bake(); draw(); }; fitBox(false); size(); const onRz = () => fitBox(false); window.addEventListener('resize', onRz);
  raf = requestAnimationFrame(loop);
  return { destroy() { destroyed = true; done = true; cancelAnimationFrame(raf); if (RO) RO.disconnect(); document.removeEventListener('keydown', kd); window.removeEventListener('resize', onRz); } };
}

function __rpSafeB() { /* fitscreen-20261108 */ try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }

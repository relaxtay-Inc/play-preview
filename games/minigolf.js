// Mini Golf at the Villa: 9 holes around a Relaxtay villa. Drag back anywhere on the course to aim (like a slingshot), let go to putt.
// Finish the 9 holes at par or better to win. Front 9 is gentle; Back 9 adds water, sand, bumpers and a spinning windmill bar.
const R4 = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
export const HOLES = {
  h1: { name: 'Pool Deck', par: 2, poly: R4(15, 15, 85, 140), tee: [50, 126], cup: [50, 30] },
  h2: { name: 'Palm Court', par: 2, poly: R4(15, 15, 85, 140), tee: [50, 126], cup: [50, 28], blocks: [[38, 72, 62, 82]] },
  h3: { name: 'Cabana Corner', par: 3, poly: [[12, 140], [50, 140], [50, 55], [88, 55], [88, 15], [12, 15]], tee: [31, 126], cup: [74, 34] },
  h4: { name: 'Hot Tub Hop', par: 2, poly: R4(14, 15, 86, 140), tee: [50, 126], cup: [50, 27], sand: [[50, 80, 14]] },
  h5: { name: 'Lazy River', par: 3, poly: R4(12, 15, 88, 140), tee: [30, 126], cup: [30, 28], water: [[12, 72, 62, 86]] },
  h6: { name: 'Fire Pit', par: 2, poly: R4(14, 15, 86, 140), tee: [50, 126], cup: [50, 27], bumpers: [[50, 78, 9]] },
  h7: { name: 'Garden Path', par: 3, poly: [[12, 140], [60, 140], [60, 95], [88, 95], [88, 15], [40, 15], [40, 60], [12, 60]], tee: [30, 126], cup: [70, 30] },
  h8: { name: 'Game Room', par: 3, poly: R4(12, 15, 88, 140), tee: [50, 128], cup: [50, 26], blocks: [[12, 62, 56, 69], [44, 96, 88, 103]] },
  h9: { name: 'Sunset Terrace', par: 2, poly: [[12, 140], [88, 140], [66, 15], [34, 15]], tee: [50, 127], cup: [50, 26], bumpers: [[34, 80, 5], [66, 80, 5]] },
  h10: { name: 'Waterfall Pool', par: 3, poly: R4(12, 15, 88, 140), tee: [50, 128], cup: [28, 26], water: [[12, 70, 43, 86], [57, 70, 88, 86]] },
  h11: { name: 'Windmill Villa', par: 3, poly: R4(12, 15, 88, 140), tee: [50, 128], cup: [50, 25], spin: [50, 78, 30, 1.3] },
  h12: { name: 'Tennis Court', par: 3, poly: R4(12, 15, 88, 140), tee: [74, 130], cup: [26, 25], blocks: [[12, 100, 60, 106], [40, 70, 88, 76], [12, 40, 60, 46]] },
  h13: { name: 'Desert Garden', par: 3, poly: R4(12, 15, 88, 140), tee: [26, 128], cup: [72, 26], sand: [[40, 95, 13], [64, 58, 13]], blocks: [[44, 76, 88, 81]] },
  h14: { name: 'Bounce & Beyond', par: 2, poly: R4(14, 15, 86, 140), tee: [50, 128], cup: [50, 24], bumpers: [[32, 95, 5], [68, 95, 5], [50, 72, 5], [32, 50, 5], [68, 50, 5]] },
  h15: { name: 'Infinity Edge', par: 3, poly: [[12, 140], [52, 140], [52, 58], [88, 58], [88, 15], [12, 15]], tee: [32, 128], cup: [76, 36], water: [[12, 15, 30, 55], [62, 15, 88, 24]] },
  h16: { name: 'Spa Steps', par: 3, poly: R4(30, 12, 70, 142), tee: [50, 130], cup: [50, 22], blocks: [[30, 104, 54, 109], [46, 80, 70, 85], [30, 56, 54, 61]] },
  h17: { name: 'Pinnacle Pointe', par: 3, poly: R4(12, 15, 88, 140), tee: [50, 128], cup: [50, 24], spin: [50, 60, 26, -1.6], sand: [[50, 100, 11]] },
  h18: { name: 'Grand Finale', par: 4, poly: [[12, 140], [44, 140], [44, 46], [56, 46], [56, 140], [88, 140], [88, 15], [12, 15]], tee: [28, 128], cup: [72, 128], water: [[44, 15, 56, 22]] },
};
export const ROUNDS = { front: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h7', 'h8', 'h9'], back: ['h10', 'h11', 'h12', 'h13', 'h14', 'h15', 'h16', 'h17', 'h18'], kids: ['h1', 'h2', 'h6'], full: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h7', 'h8', 'h9', 'h10', 'h11', 'h12', 'h13', 'h14', 'h15', 'h16', 'h17', 'h18'] };
export const BR = 2.3, CUP = 3.3, VMAX = 175;
// ---- physics (pure: the game and the tests share it)
export function prep(h) { const segs = [], P = h.poly; for (let i = 0; i < P.length; i++) segs.push([...P[i], ...P[(i + 1) % P.length]]);
  for (const [x0, y0, x1, y1] of h.blocks || []) { const q = R4(x0, y0, x1, y1); for (let i = 0; i < 4; i++) segs.push([...q[i], ...q[(i + 1) % 4]]); }
  return { ...h, segs }; }
function hitSeg(b, ax, ay, bx, by, e) { const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy, t = Math.max(0, Math.min(1, ((b.x - ax) * dx + (b.y - ay) * dy) / (L || 1))), cx = ax + dx * t, cy = ay + dy * t;
  let nx = b.x - cx, ny = b.y - cy, d = Math.hypot(nx, ny); if (d >= BR || d === 0) return false; nx /= d; ny /= d; const vn = b.vx * nx + b.vy * ny; if (vn < 0) { b.vx -= (1 + e) * vn * nx; b.vy -= (1 + e) * vn * ny; } b.x = cx + nx * BR; b.y = cy + ny * BR; return true; }
export function inWater(h, x, y) { return (h.water || []).some(([x0, y0, x1, y1]) => x > x0 && x < x1 && y > y0 && y < y1); }
export function spinSeg(h, t) { if (!h.spin) return null; const [cx, cy, L, w] = h.spin, a = t * w; return [cx - Math.cos(a) * L, cy - Math.sin(a) * L, cx + Math.cos(a) * L, cy + Math.sin(a) * L]; }
// advance the ball by dt seconds at course time t; returns 'roll' | 'stop' | 'cup' | 'water'
export function step(h, b, dt, t) {
  const n = 4, sd = dt / n;
  for (let k = 0; k < n; k++) {
    const sp = Math.hypot(b.vx, b.vy); if (sp < 1.5) { b.vx = b.vy = 0; return 'stop'; }
    const sand = (h.sand || []).some(([x, y, r]) => (b.x - x) ** 2 + (b.y - y) ** 2 < r * r), dec = sand ? 125 : 24, ns = Math.max(0, sp - dec * sd) * (1 - .55 * sd);
    b.vx *= ns / sp; b.vy *= ns / sp; b.x += b.vx * sd; b.y += b.vy * sd;
    for (const s of h.segs) hitSeg(b, s[0], s[1], s[2], s[3], .72);
    const sg = spinSeg(h, t + k * sd); if (sg) hitSeg(b, sg[0], sg[1], sg[2], sg[3], .8);
    for (const [x, y, r] of h.bumpers || []) { let nx = b.x - x, ny = b.y - y; const d = Math.hypot(nx, ny), m = r + BR; if (d < m && d > 0) { nx /= d; ny /= d; const vn = b.vx * nx + b.vy * ny; if (vn < 0) { b.vx -= 2.05 * vn * nx; b.vy -= 2.05 * vn * ny; } b.x = x + nx * m; b.y = y + ny * m; } }
    const dc = Math.hypot(b.x - h.cup[0], b.y - h.cup[1]); if (dc < CUP) { if (ns < 78) return 'cup'; b.vx *= .9; b.vy *= .9; }
    if (inWater(h, b.x, b.y)) return 'water';
  }
  return 'roll';
}
export function simulate(h, x, y, vx, vy, t0 = 0, maxT = 9) { const b = { x, y, vx, vy }; let t = t0, r = 'roll'; const dt = 1 / 120;
  while (t - t0 < maxT) { r = step(h, b, dt, t); t += dt; if (r !== 'roll') break; } return { r, x: b.x, y: b.y, t: t - t0 }; }
export function mount(stage, ctx) {
  const V = ctx.variant || {}, ids = ROUNDS[V.round || 'front'] || ROUNDS.front, holes = ids.map(id => prep(HOLES[id])), PAR = holes.reduce((a, h) => a + h.par, 0), ALLOW = V.allow || 0;
  stage.innerHTML = `<style>
  .mg-wrap{display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none}
  .mg-hud{display:flex;gap:8px}.mg-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .mg-hud b{font-size:18px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.mg-hud small{font-weight:700;color:var(--muted);font-size:12px}
  .mg-box{position:relative;width:100%;height:clamp(320px,calc(100svh - 330px),1060px);border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#eef7f8;touch-action:none}
  .mg-c{display:block;width:100%;height:100%;touch-action:none}
  .mg-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(255,255,255,.35)}
  .mg-card{background:#fff;border-radius:22px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(13,21,23,.22);text-align:center;width:min(92%,420px)}
  .mg-card img{width:min(62%,220px);height:auto;display:block;margin:0 auto 10px}
  .mg-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:4px 0 6px}.mg-card p{margin:0 0 14px;color:var(--ink2);font-size:15px;line-height:1.4}
  .mg-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .mg-sc{display:grid;grid-template-columns:repeat(${ids.length},1fr);gap:3px;margin:0 0 14px;font-size:12px;font-weight:700;color:var(--muted)}.mg-sc span{background:var(--t50);border-radius:6px;padding:4px 0}.mg-sc b{display:block;font-size:15px;color:var(--ink)}
  @media (max-width:600px){.mg-hud b{font-size:16px}.mg-hud div{padding:5px 8px}}
  </style><div class="mg-wrap"><div class="mg-hud"><div><small>Hole</small><b id="mgH">1/${ids.length}</b></div><div><small>Par</small><b id="mgP">${holes[0].par}</b></div><div><small>Strokes</small><b id="mgS">0</b></div><div><small>Total</small><b id="mgT">E</b></div></div>
  <div class="mg-box" id="mgBox"><canvas class="mg-c" id="mgC" aria-label="Mini golf hole. Drag back anywhere to aim and set the power, then let go."></canvas>
  <div class="mg-ov" id="mgO"><div class="mg-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><h3>Mini Golf at the Villa</h3><p>${ids.length} holes, par ${PAR}. Drag back anywhere on the course, like a slingshot: the line shows where the ball goes and how hard. Let go to putt. ${ALLOW ? `Finish within ${ALLOW} over par to win.` : 'Finish at par or better to win.'}</p><button class="mg-go" id="mgGo">Tee off</button></div></div></div></div>`;
  const C = stage.querySelector('#mgC'), X = C.getContext('2d'), OV = stage.querySelector('#mgO'), BOX = stage.querySelector('#mgBox');
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo.png'; const LOGOW = new Image(); LOGOW.src = '/play-preview/img/logo-light.png';
  let W = 0, H = 0, dpr = 1, sc = 1, ox = 0, oy = 0;
  function size() { const r = C.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, r.width); H = Math.max(200, r.height); C.width = Math.round(W * dpr); C.height = Math.round(H * dpr);
    sc = Math.min((W - 16) / 100, (H - 16) / 155); ox = (W - 100 * sc) / 2; oy = (H - 155 * sc) / 2 + 2.5 * sc; draw(); }
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(C);
  function fitBox(scrollNow) { const top = document.querySelector('.top'), tab = document.querySelector('.tabbar'), topH = top ? top.getBoundingClientRect().height : 0,
      tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, wrap = BOX.parentElement, hudH = wrap.firstElementChild.getBoundingClientRect().height, vh = window.innerHeight, STE = document.getElementById('status'), stOff = STE ? Math.max(0, Math.min(80, wrap.getBoundingClientRect().top - STE.getBoundingClientRect().top)) : 0, fixed = stOff + hudH + 10 + 14;
    const avail = vh - topH - tabH - fixed, natural = vh - Math.max(tabH, __rpSafeB()) - (wrap.getBoundingClientRect().top + window.scrollY) - fixed + stOff, cap = Math.min(1060, BOX.getBoundingClientRect().width * 1.6);
    const h = Math.max(320, Math.min(cap, natural)); BOX.style.height = Math.round(h) + 'px';
    if (scrollNow) { const wt = wrap.getBoundingClientRect().top; if (wt + fixed + h > vh - tabH + 2 || wt - stOff < topH) window.scrollTo({ top: Math.max(0, window.scrollY + wt - stOff - topH - 6), behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' }); } }
  const S = { state: 'ready', hole: 0, strokes: 0, cards: [], ball: { x: 0, y: 0, vx: 0, vy: 0 }, last: null, aim: null, t: 0, msg: '', msgT: 0, sink: 0, moving: false };
  const px = (x, y) => [ox + x * sc, oy + y * sc];
  function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
  function polyPath(P) { X.beginPath(); P.forEach(([x, y], i) => { const [a, b] = px(x, y); i ? X.lineTo(a, b) : X.moveTo(a, b); }); X.closePath(); }
  function draw() {
    if (!W) return; X.setTransform(dpr, 0, 0, dpr, 0, 0); const h = holes[S.hole];
    X.fillStyle = '#eef7f8'; X.fillRect(0, 0, W, H);
    // deck tiles around the course
    X.strokeStyle = 'rgba(1,119,133,.08)'; X.lineWidth = 1; for (let x = 0; x < W; x += 28) { X.beginPath(); X.moveTo(x, 0); X.lineTo(x, H); X.stroke(); } for (let y = 0; y < H; y += 28) { X.beginPath(); X.moveTo(0, y); X.lineTo(W, y); X.stroke(); }
    // rails, then the teal turf with mowing stripes
    X.save(); polyPath(h.poly); X.lineJoin = 'round'; X.lineWidth = 3.2 * sc; X.strokeStyle = '#ffffff'; X.stroke(); X.lineWidth = 1.1 * sc; X.strokeStyle = '#0d1517'; X.globalAlpha = .25; X.stroke(); X.globalAlpha = 1;
    X.fillStyle = '#1a8f9c'; X.fill(); X.clip(); X.fillStyle = 'rgba(255,255,255,.06)'; for (let y = 0; y < 160; y += 16) { const [a, b] = px(0, y); X.fillRect(0, b, W, 8 * sc); } X.restore();
    for (const [x0, y0, x1, y1] of h.water || []) { const [a, b] = px(x0, y0); X.fillStyle = '#7fd0d8'; X.fillRect(a, b, (x1 - x0) * sc, (y1 - y0) * sc); X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = 1.5; for (let yy = y0 + 4; yy < y1; yy += 5) { X.beginPath(); for (let xx = x0 + 1; xx < x1 - 1; xx += 3) { const [p, q] = px(xx, yy + Math.sin(xx / 3 + S.t * 2) * .6); xx === x0 + 1 ? X.moveTo(p, q) : X.lineTo(p, q); } X.stroke(); } }
    for (const [x, y, r] of h.sand || []) { const [a, b] = px(x, y); X.fillStyle = '#f1efe8'; X.beginPath(); X.arc(a, b, r * sc, 0, Math.PI * 2); X.fill(); X.fillStyle = 'rgba(13,21,23,.06)'; for (let k = 0; k < 10; k++) { X.beginPath(); X.arc(a + Math.cos(k * 2.4) * r * sc * .6, b + Math.sin(k * 1.7) * r * sc * .6, 1.4, 0, 7); X.fill(); } }
    for (const [x0, y0, x1, y1] of h.blocks || []) { const [a, b] = px(x0, y0); X.fillStyle = 'rgba(0,0,0,.18)'; X.fillRect(a + 3, b + 4, (x1 - x0) * sc, (y1 - y0) * sc); X.fillStyle = '#ffffff'; X.fillRect(a, b, (x1 - x0) * sc, (y1 - y0) * sc); X.strokeStyle = '#0d1517'; X.lineWidth = 1.2; X.strokeRect(a, b, (x1 - x0) * sc, (y1 - y0) * sc); }
    for (const [x, y, r] of h.bumpers || []) { const [a, b] = px(x, y); X.fillStyle = 'rgba(0,0,0,.18)'; X.beginPath(); X.arc(a + 3, b + 4, r * sc, 0, 7); X.fill(); X.fillStyle = '#0d1517'; X.beginPath(); X.arc(a, b, r * sc, 0, 7); X.fill(); X.fillStyle = '#ffffff'; X.beginPath(); X.arc(a, b, r * sc * .55, 0, 7); X.fill(); X.fillStyle = '#017785'; X.beginPath(); X.arc(a, b, r * sc * .28, 0, 7); X.fill(); }
    const sg = spinSeg(h, S.t); if (sg) { const [cx, cy] = px(h.spin[0], h.spin[1]), [a, b] = px(sg[0], sg[1]), [c, d] = px(sg[2], sg[3]); X.lineCap = 'round'; X.strokeStyle = 'rgba(0,0,0,.18)'; X.lineWidth = 3.6 * sc; X.beginPath(); X.moveTo(a + 3, b + 4); X.lineTo(c + 3, d + 4); X.stroke(); X.strokeStyle = '#ffffff'; X.lineWidth = 3 * sc; X.beginPath(); X.moveTo(a, b); X.lineTo(c, d); X.stroke(); X.strokeStyle = '#0d1517'; X.lineWidth = 1; X.stroke(); X.fillStyle = '#0d1517'; X.beginPath(); X.arc(cx, cy, 3 * sc, 0, 7); X.fill(); X.lineCap = 'butt'; }
    // tee mat with the Relaxtay logo, cup with flag
    { const [a, b] = px(h.tee[0], h.tee[1]); X.fillStyle = 'rgba(255,255,255,.22)'; rr(a - 9 * sc, b - 5 * sc, 18 * sc, 10 * sc, 2 * sc); X.fill();
      if (LOGOW.complete && LOGOW.naturalWidth) { const lw = 16 * sc, lh = lw * LOGOW.naturalHeight / LOGOW.naturalWidth; X.globalAlpha = .75; X.drawImage(LOGOW, a - lw / 2, b + 6 * sc, lw, lh); X.globalAlpha = 1; } }
    { const [a, b] = px(h.cup[0], h.cup[1]); X.fillStyle = '#0d1517'; X.beginPath(); X.arc(a, b, CUP * sc, 0, 7); X.fill(); X.strokeStyle = 'rgba(255,255,255,.8)'; X.lineWidth = 1.2; X.stroke();
      if (!S.sink) { X.strokeStyle = '#ffffff'; X.lineWidth = 1.6; X.beginPath(); X.moveTo(a, b); X.lineTo(a, b - 16 * sc); X.stroke(); X.fillStyle = '#ffffff'; X.beginPath(); X.moveTo(a, b - 16 * sc); X.lineTo(a + 9 * sc, b - 13 * sc); X.lineTo(a, b - 10 * sc); X.fill(); X.fillStyle = '#017785'; X.font = `800 ${Math.round(3.6 * sc)}px Manrope, system-ui, sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('R', a + 3.4 * sc, b - 13 * sc); } }
    // aim guide
    if (S.aim && S.aim.p > .02) { const [a, b] = px(S.ball.x, S.ball.y), L = (8 + S.aim.p * 42) * sc; X.save(); X.strokeStyle = '#ffffff'; X.lineWidth = 2.5; X.setLineDash([5, 6]); X.beginPath(); X.moveTo(a, b); X.lineTo(a + S.aim.ux * L, b + S.aim.uy * L); X.stroke(); X.setLineDash([]);
      X.fillStyle = '#ffffff'; X.beginPath(); X.arc(a + S.aim.ux * L, b + S.aim.uy * L, 3.2, 0, 7); X.fill();
      const bw = Math.min(W * .5, 220), bx = W / 2 - bw / 2, by = H - 30; X.fillStyle = 'rgba(13,21,23,.75)'; rr(bx - 4, by - 4, bw + 8, 18, 9); X.fill(); X.fillStyle = S.aim.p > .85 ? '#ffffff' : '#2bb3c0'; rr(bx, by, Math.max(10, bw * S.aim.p), 10, 5); X.fill(); X.restore(); }
    // ball
    if (S.sink < 1) { const [a, b] = px(S.ball.x, S.ball.y), r = BR * sc * (1 - S.sink * .6); X.fillStyle = 'rgba(0,0,0,.25)'; X.beginPath(); X.arc(a + 1.5, b + 2, r, 0, 7); X.fill(); X.fillStyle = '#ffffff'; X.beginPath(); X.arc(a, b, r, 0, 7); X.fill(); X.strokeStyle = 'rgba(13,21,23,.5)'; X.lineWidth = 1; X.stroke(); X.fillStyle = 'rgba(13,21,23,.12)'; X.beginPath(); X.arc(a + r * .25, b + r * .25, r * .5, 0, 7); X.fill(); }
    // hole name
    X.save(); X.font = `400 ${Math.round(Math.max(16, 5.6 * sc))}px Gilda, Georgia, serif`; X.textAlign = 'left'; X.textBaseline = 'top'; X.fillStyle = '#014b54'; X.fillText(`${S.hole + 1}. ${h.name}`, 12, 8); X.restore();
    if (S.msgT > 0) { X.save(); X.globalAlpha = Math.min(1, S.msgT * 2); X.font = `400 ${Math.round(Math.min(W, H) * .1)}px Gilda, Georgia, serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineWidth = 7; X.strokeStyle = 'rgba(13,21,23,.5)'; X.strokeText(S.msg, W / 2, H * .45); X.fillStyle = '#fff'; X.fillText(S.msg, W / 2, H * .45); X.restore(); }
  }
  const total = () => S.cards.reduce((a, c) => a + c.s - c.p, 0), fmtTo = n => n === 0 ? 'E' : (n > 0 ? '+' + n : String(n));
  function hud() { const h = holes[S.hole]; stage.querySelector('#mgH').textContent = (S.hole + 1) + '/' + holes.length; stage.querySelector('#mgP').textContent = h.par; stage.querySelector('#mgS').textContent = S.strokes; stage.querySelector('#mgT').textContent = fmtTo(total()); }
  function say(m) { S.msg = m; S.msgT = 1.3; }
  const ALLOWX = 0;
  const NAMES = { '-3': 'Albatross!', '-2': 'Eagle!', '-1': 'Birdie!', '0': 'Par', '1': 'Bogey', '2': 'Double bogey' };
  function loadHole(i) { S.hole = i; S.strokes = 0; const h = holes[i]; S.ball = { x: h.tee[0], y: h.tee[1], vx: 0, vy: 0 }; S.sink = 0; S.moving = false; S.last = null; hud(); ctx.status(`Hole ${i + 1} of ${holes.length} · par ${h.par}`); }
  function holed() { const h = holes[S.hole]; S.cards.push({ p: h.par, s: S.strokes }); hud(); const d = S.strokes - h.par; say(S.strokes === 1 ? 'Hole in one!' : NAMES[d] || ('+' + d));
    S.state = 'between'; setTimeout(() => { if (destroyed) return; if (S.hole + 1 >= holes.length) return end(); loadHole(S.hole + 1); S.state = 'play'; }, 1500); }
  function pickUp() { const h = holes[S.hole]; S.strokes = h.par + 3; S.cards.push({ p: h.par, s: S.strokes }); hud(); say('Picked up'); S.state = 'between'; setTimeout(() => { if (destroyed) return; if (S.hole + 1 >= holes.length) return end(); loadHole(S.hole + 1); S.state = 'play'; }, 1500); }
  function card(title, text) { const rows = S.cards.map((c, i) => `<span>${i + 1}<b>${c.s}</b></span>`).join(''); OV.innerHTML = `<div class="mg-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><h3>${title}</h3><p>${text}</p><div class="mg-sc">${rows}</div></div>`; OV.style.display = ''; }
  function end() { S.state = 'over'; const shots = S.cards.reduce((a, c) => a + c.s, 0), to = shots - PAR;
    if (to <= ALLOW) { card(to < 0 ? `${fmtTo(to)}: under par!` : to === 0 ? 'Right on par!' : 'Nice round!', `${shots} strokes on a par ${PAR} course.`); ctx.status(`${shots} strokes, ${fmtTo(to)}.`); setTimeout(() => !destroyed && ctx.win({ text: `You went around the villa course in ${shots} strokes (${fmtTo(to)} on par ${PAR})!`, score: Math.max(0, 1000 - to * 60 + (PAR - shots) * 20) }), 1300); }
    else { card(`${fmtTo(to)} over par`, `${shots} strokes on a par ${PAR} course.`); ctx.status(`${shots} strokes, ${fmtTo(to)}.`); setTimeout(() => !destroyed && ctx.lose({ title: `${fmtTo(to)} over par`, text: `You took ${shots} strokes on a par ${PAR} course. ${ALLOW ? `Finish within ${ALLOW} over par to win.` : 'Finish at par or better to win.'} Softer putts near the cup!` }), 1300); } }
  function putt(ux, uy, p) { if (S.state !== 'play' || S.moving) return; S.last = { x: S.ball.x, y: S.ball.y }; S.ball.vx = ux * p * VMAX; S.ball.vy = uy * p * VMAX; S.strokes++; S.moving = true; hud(); }
  // ---- loop with a fixed physics step, so a putt plays the same at any frame rate
  let raf = 0, lastT = 0, acc = 0, done = false, destroyed = false; const fps = { n: 0, t: 0, frames: 0, slow: 0, last: 0, cost: 0 }; const DT = 1 / 120;
  function update(dtr) { S.msgT = Math.max(0, S.msgT - dtr); if (S.state !== 'play' && S.state !== 'between') return; acc += Math.min(.1, dtr); const h = holes[S.hole];
    while (acc >= DT) { acc -= DT; S.t += DT;
      if (S.sink > 0) { S.sink = Math.min(1, S.sink + DT * 3); continue; }
      if (!S.moving || S.state !== 'play') continue;
      const r = step(h, S.ball, DT, S.t);
      if (r === 'cup') { S.moving = false; S.sink = .01; const c = h.cup; S.ball.x = c[0]; S.ball.y = c[1]; holed(); }
      else if (r === 'water') { S.moving = false; S.strokes++; say('Splash! +1'); S.ball = { x: S.last.x, y: S.last.y, vx: 0, vy: 0 }; hud(); if (S.strokes >= h.par + 3) pickUp(); }
      else if (r === 'stop') { S.moving = false; if (S.strokes >= h.par + 3) pickUp(); } } }
  function loop(t) { raf = 0; if (done) return; const dtr = lastT ? (t - lastT) / 1000 : 1 / 60; lastT = t;
    fps.frames++; if (fps.last && t - fps.last > 25) fps.slow++; fps.last = t; fps.n++; fps.t += dtr; if (fps.t >= 1) { stage._minigolf.fps = Math.round(fps.n / fps.t); fps.n = 0; fps.t = 0; }
    const c0 = performance.now(); update(dtr); draw(); fps.cost = fps.cost * .95 + (performance.now() - c0) * .05; raf = requestAnimationFrame(loop); }
  function start() { if (S.state !== 'ready') return; fitBox(true); OV.style.display = 'none'; S.state = 'play'; loadHole(0); lastT = 0; }
  stage.querySelector('#mgGo').addEventListener('click', start);
  // ---- drag back anywhere to aim
  let drag = null; const PULL = () => Math.max(90, Math.min(W, H) * .34);
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('.mg-card')) return; e.preventDefault(); if (S.state !== 'play' || S.moving) return; drag = { id: e.pointerId, x: e.clientX, y: e.clientY }; S.aim = { ux: 0, uy: -1, p: 0 }; try { BOX.setPointerCapture(e.pointerId); } catch (_) { } });
  BOX.addEventListener('pointermove', e => { if (!drag || drag.id !== e.pointerId) return; const dx = drag.x - e.clientX, dy = drag.y - e.clientY, L = Math.hypot(dx, dy); if (L < 4) { S.aim.p = 0; return; } S.aim = { ux: dx / L, uy: dy / L, p: Math.min(1, L / PULL()) }; });
  BOX.addEventListener('pointerup', e => { if (!drag || drag.id !== e.pointerId) return; drag = null; const a = S.aim; S.aim = null; if (a && a.p > .04) putt(a.ux, a.uy, a.p); });
  BOX.addEventListener('pointercancel', () => { drag = null; S.aim = null; });
  BOX.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
  const kd = e => { if ((e.key === 'Enter' || e.key === ' ') && S.state === 'ready') { e.preventDefault(); start(); } };
  document.addEventListener('keydown', kd);
  ctx.status(`${holes.length} holes, par ${PAR}. Tap Tee off.`);
  stage._minigolf = { S, holes, PAR, start, simulate, step, VMAX, get PULL() { return PULL(); }, get geo() { return { sc, ox, oy, W, H }; }, fps: 0, fpsStats: fps };
  LOGO.onload = draw; LOGOW.onload = draw; fitBox(false); size(); const onRz = () => fitBox(false); window.addEventListener('resize', onRz);
  raf = requestAnimationFrame(loop);
  return { destroy() { destroyed = true; done = true; cancelAnimationFrame(raf); if (RO) RO.disconnect(); document.removeEventListener('keydown', kd); window.removeEventListener('resize', onRz); } };
}

function __rpSafeB() { /* fitscreen-20261108 */ try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }

// Speedboat Race: a top-down speedboat race across a Relaxtay lake, against Relaxtay 1, 2 and 3 (Nov 8 2026, newracing-speedboat).
// The boat has auto-throttle. Steer with the big Left / Right buttons or drag left/right on the water. Go through every buoy gate:
// a clean gate fills your Boost meter; a missed gate slows you down (in Time Trial it adds 2 seconds). Keep to the deep water.
// Race: finish 1st to win. Time Trial: race alone and beat the target time.
export const COURSES = {
  lake: { name: 'Lake Luxe Equine', pts: [[0, 0], [1000, -80], [1750, 220], [1900, 820], [1450, 1300], [760, 1260], [200, 1480], [-380, 1120], [-470, 460]], ai: [0.8, 0.84, 0.88] },
  splash: { name: 'Serenity Splash', sc: 1.45, pts: [[0, 0], [900, -180], [1600, 60], [1760, 640], [1300, 980], [1560, 1440], [2160, 1640], [2060, 2240], [1240, 2320], [700, 1940], [140, 2080], [-420, 1700], [-500, 960], [-360, 400]], ai: [0.88, 0.91, 0.94] },
  sapphire: { name: 'Sapphire Bliss Retreat', sc: 1.45, pts: [[0, 0], [1100, -60], [1760, 280], [1640, 760], [1000, 720], [480, 680], [300, 1200], [960, 1580], [1700, 1520], [2280, 1580], [2240, 2200], [1480, 2420], [560, 2340], [-260, 2020], [-520, 1260], [-440, 460]], ai: [0.9, 0.93, 0.96] },
};
export const TARGETS = { lake: 0, splash: 0, sapphire: 0 };   // Time Trial targets in seconds, filled per variant (see catalog)
export const PHYS = { max: 420, accel: 260, turn: 2.45, chan: 170, lake: 420, boost: 1.4, boostT: 2 };
const TAU = Math.PI * 2;
const angDiff = (a, b) => { let d = (a - b) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function buildCourse(def, step = 10, scale = def.sc || 1.3) {   // closed Catmull-Rom spline, resampled every `step` units
  const P = def.pts.map(([x, y]) => [x * scale, y * scale]), n = P.length, raw = [];
  for (let i = 0; i < n; i++) { const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
    for (let k = 0; k < 40; k++) { const t = k / 40, t2 = t * t, t3 = t2 * t;
      raw.push([0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)]); } }
  let len = 0; const cum = [0]; for (let i = 1; i <= raw.length; i++) { const a = raw[i - 1], b = raw[i % raw.length]; len += Math.hypot(b[0] - a[0], b[1] - a[1]); cum.push(len); }
  const N = Math.round(len / step), xs = new Float32Array(N), ys = new Float32Array(N); let j = 0;
  for (let i = 0; i < N; i++) { const d = i * len / N; while (cum[j + 1] < d) j++; const a = raw[j], b = raw[(j + 1) % raw.length], f = (d - cum[j]) / ((cum[j + 1] - cum[j]) || 1); xs[i] = a[0] + (b[0] - a[0]) * f; ys[i] = a[1] + (b[1] - a[1]) * f; }
  const ang = new Float32Array(N); for (let i = 0; i < N; i++) { const a = (i + 1) % N, b = (i - 1 + N) % N; ang[i] = Math.atan2(ys[a] - ys[b], xs[a] - xs[b]); }
  const bend = new Float32Array(N); for (let i = 0; i < N; i++) bend[i] = Math.abs(angDiff(ang[(i + 14) % N], ang[i]));
  const fast = new Float32Array(N); for (let i = 0; i < N; i++) { let m = 0; for (let k = 0; k < 22; k++) m = Math.max(m, bend[(i + k) % N]); fast[i] = Math.max(0.55, Math.min(1, 1.08 - 0.6 * m)); }
  return { N, xs, ys, ang, fast, step };
}
export function nearest(T, x, y, from, win) {
  let best = -1, bd = 1e18; const N = T.N;
  if (from == null) { for (let i = 0; i < N; i++) { const dx = T.xs[i] - x, dy = T.ys[i] - y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = i; } } }
  else for (let k = -win; k <= win; k++) { const i = (from + k + N) % N, dx = T.xs[i] - x, dy = T.ys[i] - y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = i; } }
  return [best, Math.sqrt(bd)];
}
// signed sideways offset of (x, y) from the centre line at sample i (positive = right of the direction of travel)
const latOf = (T, i, x, y) => -(x - T.xs[i]) * Math.sin(T.ang[i]) + (y - T.ys[i]) * Math.cos(T.ang[i]);
export function mount(stage, ctx) {
  const V = ctx.variant || {}, cid = V.course || 'lake', DEF = COURSES[cid] || COURSES.lake, trial = V.mode === 'trial', LAPS = V.laps || 3;
  const T = buildCourse(DEF), N = T.N, CH = PHYS.chan, LK = PHYS.lake, target = V.target || 60, R = rng(cid.length * 977 + 31);
  // buoy gates every ~34 samples (340 units), each a little to one side of the centre line so you have to steer for it
  const GATES = []; { const G = Math.max(8, Math.round(N / 34)); for (let g = 0; g < G; g++) { const idx = Math.round(g * N / G + N / G * .5) % N; const off = (T.fast[idx] < .8 ? 0 : (R() - .5) * 2 * (V.wobble ?? 60)); GATES.push({ idx, off, w: V.gateW || 190 }); } }
  const bestKey = 'rp:speedboat:best:' + (V.id || cid), best0 = +localStorage.getItem(bestKey) || 0;
  stage.innerHTML = `<style>
  .sb-wrap{display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none}
  .sb-hud{display:flex;gap:8px}.sb-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .sb-hud b{font-size:18px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.sb-hud small{font-weight:700;color:var(--muted);font-size:12px}
  .sb-box{position:relative;width:100%;height:clamp(300px,calc(100vh - 420px),980px);height:clamp(300px,calc(100svh - 420px),980px);border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#1f8f9b;touch-action:none}
  .sb-c{display:block;width:100%;height:100%;touch-action:none}
  .sb-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(255,255,255,.3)}
  .sb-card{background:#fff;border-radius:22px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(13,21,23,.22);text-align:center;width:min(92%,420px)}
  .sb-card img{width:min(62%,220px);height:auto;display:block;margin:0 auto 10px}
  .sb-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:4px 0 6px}.sb-card p{margin:0 0 14px;color:var(--ink2);font-size:15px;line-height:1.4}
  .sb-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .sb-go:active{background:var(--brand-d)}
  .sb-ctl{display:grid;grid-template-columns:1fr .8fr 1fr;gap:10px;touch-action:none}
  .sb-ctl button{position:relative;overflow:hidden;min-height:78px;border:0;border-radius:18px;background:var(--t100);color:var(--brand-dd);font:800 17px Manrope,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;touch-action:none;-webkit-tap-highlight-color:transparent;box-shadow:0 3px 0 var(--t200);-webkit-user-select:none;user-select:none}
  .sb-ctl button svg{width:34px;height:34px;pointer-events:none}.sb-ctl button span{pointer-events:none;position:relative}
  .sb-ctl button.on{background:var(--brand);color:#fff;box-shadow:0 1px 0 var(--brand-dd);transform:translateY(2px)}
  .sb-ctl .bo{background:#e9eded;color:#0d1517;box-shadow:0 3px 0 #c9d1d2;flex-direction:column;gap:2px}
  .sb-ctl .bo i{position:absolute;left:0;bottom:0;height:7px;width:calc(var(--m,1) * 100%);background:var(--brand);pointer-events:none;transition:width .15s}
  .sb-ctl .bo small{font-size:11.5px;font-weight:700;color:#5b676a;pointer-events:none;position:relative}
  .sb-ctl .bo.ready{background:#0d1517;color:#fff;box-shadow:0 3px 0 #000}.sb-ctl .bo.ready small{color:#d9eef0}
  .sb-ctl .bo.on{background:var(--brand);color:#fff}
  @media (max-width:600px){.sb-ctl button{min-height:66px;font-size:15px}.sb-hud b{font-size:16px}.sb-hud div{padding:5px 8px}.sb-box{height:clamp(280px,calc(100svh - 400px),900px)}}
  </style><div class="sb-wrap"><div class="sb-hud"><div><small>Lap</small><b id="sbLap">1/${LAPS}</b></div><div>${trial ? `<small>Target</small><b>${fmtT(target)}</b>` : `<small>Place</small><b id="sbPos">-</b>`}</div><div><small>Time</small><b id="sbTime">0:00.0</b></div></div>
  <div class="sb-box" id="sbBox"><canvas class="sb-c" id="sbC" aria-label="The lake. Drag left or right to steer."></canvas>
  <div class="sb-ov" id="sbO"><div class="sb-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><h3>${DEF.name}</h3><p>${trial ? `Time Trial · ${LAPS} laps · beat ${fmtT(target)}` : `${LAPS} laps against Relaxtay 1, 2 and 3. Finish 1st to win.`}<br>Your boat goes by itself. Steer with the buttons or drag on the water, and go through every buoy gate.</p><button class="sb-go" id="sbGo">Start race</button></div></div></div>
  <div class="sb-ctl" id="sbK"><button class="l" data-k="l" aria-label="Steer left"><svg viewBox="0 0 24 24"><path d="M15 4L7 12l8 8" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Left</span></button>
  <button class="bo ready" data-k="b" aria-label="Boost"><span>Boost</span><small id="sbBm">ready</small><i></i></button>
  <button class="r" data-k="r" aria-label="Steer right"><span>Right</span><svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div></div>`;
  function fmtT(s) { s = Math.max(0, s); const m = Math.floor(s / 60), r = s - m * 60; return m + ':' + (r < 10 ? '0' : '') + r.toFixed(1); }
  const C = stage.querySelector('#sbC'), X = C.getContext('2d'), OV = stage.querySelector('#sbO'), BOX = stage.querySelector('#sbBox'), BO = stage.querySelector('.sb-ctl .bo');
  const LOGOW = new Image(); LOGOW.src = '/play-preview/img/logo-light.png';
  // ---- world
  const path = new Path2D(); path.moveTo(T.xs[0], T.ys[0]); for (let i = 1; i < N; i++) path.lineTo(T.xs[i], T.ys[i]); path.closePath();
  const decos = [], waves = [];
  for (let k = 0; k < N; k += 6) for (const side of [-1, 1]) { if (R() < .45) continue; const dist = LK + 70 + R() * 420, a = T.ang[k] + side * Math.PI / 2, x = T.xs[k] + Math.cos(a) * dist, y = T.ys[k] + Math.sin(a) * dist;
    if (nearest(T, x, y)[1] < LK + 50) continue; const t = R(); decos.push({ x, y, kind: t < .5 ? 'palm' : t < .72 ? 'house' : t < .86 ? 'umbrella' : 'rock', s: R(), r: R() * TAU }); }
  for (let k = 0; k < 380; k++) { const i = Math.floor(R() * N), d = (R() * 2 - 1) * (LK - 30); waves.push({ x: T.xs[i] - Math.sin(T.ang[i]) * d, y: T.ys[i] + Math.cos(T.ang[i]) * d, s: .7 + R() * .6, p: R() * TAU }); }
  // ---- boats: you (teal) and Relaxtay 1, 2, 3 (black, grey, white)
  const COLORS = [{ hull: '#ffffff', deck: '#017785', line: '#0d1517', label: 'You' }, { hull: '#0d1517', deck: '#3d4548', line: '#0d1517', label: 'Relaxtay 1', num: '1', tx: '#fff' }, { hull: '#8d999c', deck: '#5b676a', line: '#0d1517', label: 'Relaxtay 2', num: '2', tx: '#fff' }, { hull: '#ffffff', deck: '#0d1517', line: '#0d1517', label: 'Relaxtay 3', num: '3', tx: '#fff' }];
  const sx = (i, l) => T.xs[i] - Math.sin(T.ang[i]) * l, sy = (i, l) => T.ys[i] + Math.cos(T.ang[i]) * l;
  const startI = N - 33;
  const P = { x: sx(startI, 50), y: sy(startI, 50), a: T.ang[startI], v: 0, steer: 0, idx: startI, prog: -33, lap: 0, gi: 0, boost: 0, meter: 1, slow: 0, off: 0, wake: [], gates: 0, missed: 0, pen: 0, bump: 0 };
  const AI = trial ? [] : DEF.ai.map((sk, k) => ({ k: k + 1, s: -6 - k * 9, l: [-50, 50, -50][k], v: 0, sk: sk * (V.aiMul || 1), x: 0, y: 0, a: 0, done: false, finT: 0, wake: [], boost: 0, wob: R() * TAU, gi: 0 }));
  function aiPose(b) { const s = ((b.s % N) + N) % N, i = Math.floor(s), f = s - i, j = (i + 1) % N; b.x = sx(i, b.l) * (1 - f) + sx(j, b.l) * f; b.y = sy(i, b.l) * (1 - f) + sy(j, b.l) * f; b.a = T.ang[i] + (b.dl || 0) * .004; }
  AI.forEach(aiPose);
  let state = 'ready', raceT = 0, cd = 0, raf = 0, lastT = 0, camA = P.a, camX = P.x, camY = P.y, done = false, place = 0, paused = false, msgT = 0, wakeT = 0;
  const input = { l: false, r: false, drag: null, dragSteer: 0 };
  const fps = { n: 0, t: 0, last: 0, worst: 0, frames: 0, slow: 0 };
  let W = 0, H = 0, dpr = 1, Z = 1;
  function size() { const r = C.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, r.width); H = Math.max(200, r.height); C.width = Math.round(W * dpr); C.height = Math.round(H * dpr); Z = Math.max(.55, Math.min(1.05, Math.min(W, H * .8) / 640)); draw(); }
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(C);
  function fitBox(scrollNow) { const top = document.querySelector('.top'), tab = document.querySelector('.tabbar'), topH = top ? top.getBoundingClientRect().height : 0,
      tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, wrap = BOX.parentElement, hudH = wrap.firstElementChild.getBoundingClientRect().height,
      ctlH = wrap.lastElementChild.getBoundingClientRect().height, vh = window.innerHeight, STE = document.getElementById('status'), stOff = STE ? Math.max(0, Math.min(80, wrap.getBoundingClientRect().top - STE.getBoundingClientRect().top)) : 0, fixed = stOff + hudH + ctlH + 20 + 14;
    const avail = vh - topH - tabH - fixed, natural = vh - Math.max(tabH, __rpSafeB()) - (wrap.getBoundingClientRect().top + window.scrollY) - fixed + stOff, cap = Math.min(980, BOX.getBoundingClientRect().width * 1.25);
    const h = Math.max(240, Math.min(cap, natural)); BOX.style.height = Math.round(h) + 'px';
    if (scrollNow) { const wt = wrap.getBoundingClientRect().top; if (wt + fixed + h > vh - tabH + 2 || wt - stOff < topH) window.scrollTo({ top: Math.max(0, window.scrollY + wt - stOff - topH - 6), behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' }); } }
  // ---- drawing
  function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
  function buoy(x, y, r, next) { X.fillStyle = 'rgba(0,0,0,.16)'; X.beginPath(); X.arc(x + 3, y + 4, r, 0, TAU); X.fill();
    for (let k = 0; k < 6; k++) { X.fillStyle = k % 2 ? '#ffffff' : (next ? '#017785' : '#0d1517'); X.beginPath(); X.moveTo(x, y); X.arc(x, y, r, k * TAU / 6, (k + 1) * TAU / 6); X.closePath(); X.fill(); }
    X.fillStyle = '#fff'; X.beginPath(); X.arc(x, y, r * .32, 0, TAU); X.fill(); X.strokeStyle = 'rgba(13,21,23,.55)'; X.lineWidth = 1.5; X.beginPath(); X.arc(x, y, r, 0, TAU); X.stroke(); }
  function drawDeco(o) { X.save(); X.translate(o.x, o.y); X.rotate(o.r); const s = .9 + o.s * .5; X.scale(s, s);
    if (o.kind === 'palm') { X.fillStyle = 'rgba(0,0,0,.13)'; X.beginPath(); X.ellipse(8, 8, 30, 24, 0, 0, TAU); X.fill(); X.fillStyle = '#01606b'; for (let k = 0; k < 6; k++) { X.save(); X.rotate(k * TAU / 6); X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(16, -12, 34, 0); X.quadraticCurveTo(16, 10, 0, 0); X.fill(); X.restore(); } X.fillStyle = '#0d1517'; X.beginPath(); X.arc(0, 0, 5, 0, TAU); X.fill(); }
    else if (o.kind === 'house') { X.fillStyle = 'rgba(0,0,0,.14)'; X.fillRect(-36, -26, 76, 60); X.fillStyle = '#fff'; X.fillRect(-40, -30, 76, 60); X.fillStyle = '#48555a'; X.fillRect(-34, -24, 64, 46); X.strokeStyle = '#fff'; X.lineWidth = 3; X.beginPath(); X.moveTo(-34, -1); X.lineTo(30, -1); X.stroke(); X.fillStyle = '#7fd0d8'; rr(-36, 34, 54, 22, 6); X.fill(); X.strokeStyle = '#fff'; X.lineWidth = 3; X.stroke(); }
    else if (o.kind === 'umbrella') { X.fillStyle = '#fff'; X.fillRect(-12, 14, 24, 9); X.fillRect(-12, -22, 24, 9); X.fillStyle = o.s > .5 ? '#017785' : '#0d1517'; X.beginPath(); X.arc(0, 0, 19, 0, TAU); X.fill(); X.strokeStyle = '#fff'; X.lineWidth = 2; for (let k = 0; k < 4; k++) { X.beginPath(); X.moveTo(-Math.cos(k * TAU / 8) * 19, -Math.sin(k * TAU / 8) * 19); X.lineTo(Math.cos(k * TAU / 8) * 19, Math.sin(k * TAU / 8) * 19); X.stroke(); } }
    else { X.fillStyle = '#9aa4a6'; X.beginPath(); X.ellipse(0, 0, 24, 15, 0, 0, TAU); X.fill(); X.fillStyle = '#b9c1c3'; X.beginPath(); X.ellipse(-6, -4, 10, 6, 0, 0, TAU); X.fill(); }
    X.restore(); }
  function drawBoat(x, y, a, col, wake, boosting) {
    if (wake.length > 1) { X.lineCap = 'round'; X.lineJoin = 'round'; for (const [lw, al] of [[22, .16], [9, .38]]) { X.strokeStyle = `rgba(255,255,255,${al})`; X.lineWidth = lw; X.beginPath(); X.moveTo(wake[0][0], wake[0][1]); for (let k = 1; k < wake.length; k++) X.lineTo(wake[k][0], wake[k][1]); X.lineTo(x - Math.cos(a) * 30, y - Math.sin(a) * 30); X.stroke(); } }
    X.save(); X.translate(x, y); X.rotate(a);
    if (boosting) { X.fillStyle = 'rgba(255,255,255,.75)'; X.beginPath(); X.moveTo(-30, -9); X.lineTo(-64 - Math.random() * 10, 0); X.lineTo(-30, 9); X.fill(); }
    X.fillStyle = 'rgba(0,0,0,.22)'; X.beginPath(); X.ellipse(4, 5, 36, 15, 0, 0, TAU); X.fill();
    X.fillStyle = col.hull; X.strokeStyle = col.line; X.lineWidth = 2; X.beginPath(); X.moveTo(38, 0); X.quadraticCurveTo(22, -16, -30, -14); X.lineTo(-32, 14); X.quadraticCurveTo(22, 16, 38, 0); X.closePath(); X.fill(); X.stroke();
    X.fillStyle = col.deck; X.beginPath(); X.moveTo(24, 0); X.quadraticCurveTo(12, -10, -22, -9); X.lineTo(-22, 9); X.quadraticCurveTo(12, 10, 24, 0); X.fill();
    X.fillStyle = 'rgba(255,255,255,.85)'; X.beginPath(); X.moveTo(10, -8); X.quadraticCurveTo(18, 0, 10, 8); X.lineTo(4, 7); X.quadraticCurveTo(10, 0, 4, -7); X.closePath(); X.fill();
    if (col.num) { X.rotate(Math.PI / 2); X.fillStyle = col.tx; X.font = '800 15px Manrope, system-ui, sans-serif'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(col.num, 0, 10); }
    else { X.fillStyle = '#fff'; X.beginPath(); X.arc(-10, 0, 5.5, 0, TAU); X.fill(); }
    X.restore(); }
  function draw() {
    if (!W) return; X.setTransform(dpr, 0, 0, dpr, 0, 0);
    X.fillStyle = '#e8e5de'; X.fillRect(0, 0, W, H);
    X.save(); X.translate(W / 2, H * .68); X.rotate(-Math.PI / 2 - camA); X.scale(Z, Z); X.translate(-camX, -camY);
    const VR = Math.hypot(W, H * 1.36) / 2 / Z + 80;
    X.lineJoin = 'round'; X.lineCap = 'round';
    X.strokeStyle = '#ffffff'; X.lineWidth = LK * 2 + 34; X.stroke(path);            // beach edge
    X.strokeStyle = '#8fd0d6'; X.lineWidth = LK * 2; X.stroke(path);                 // shallows
    X.strokeStyle = '#2a9ca8'; X.lineWidth = (CH + 70) * 2; X.stroke(path);         // deep water
    X.strokeStyle = '#1f8f9b'; X.lineWidth = CH * 2; X.stroke(path);                // the course
    // little waves
    X.strokeStyle = 'rgba(255,255,255,.28)'; X.lineWidth = 2.5; X.beginPath(); const tw = raceT * 1.4;
    for (const w of waves) { if (Math.abs(w.x - camX) > VR || Math.abs(w.y - camY) > VR) continue; const o = Math.sin(tw + w.p) * 4; X.moveTo(w.x - 12 * w.s, w.y + o); X.quadraticCurveTo(w.x, w.y - 7 * w.s + o, w.x + 12 * w.s, w.y + o); } X.stroke();
    for (const o of decos) if (Math.abs(o.x - camX) < VR && Math.abs(o.y - camY) < VR) drawDeco(o);
    // start / finish line + floating dock with the logo
    { const i = 0, a = T.ang[i], nx = -Math.sin(a), ny = Math.cos(a), sq = 22; X.save(); X.translate(T.xs[i], T.ys[i]); X.rotate(a);
      for (let r = 0; r < 2; r++) for (let k = -Math.round(CH / sq); k < Math.round(CH / sq); k++) { X.fillStyle = (r + k) % 2 ? '#0d1517' : '#ffffff'; X.fillRect(r * sq - sq, k * sq, sq, sq); }
      X.restore(); X.save(); X.translate(T.xs[i] + nx * (CH + 150), T.ys[i] + ny * (CH + 150)); X.rotate(a + Math.PI / 2);
      X.fillStyle = 'rgba(0,0,0,.15)'; X.fillRect(-116, -26, 240, 64); X.fillStyle = '#0d1517'; X.fillRect(-120, -32, 240, 64);
      if (LOGOW.complete && LOGOW.naturalWidth) { const lw = 190, lh = lw * LOGOW.naturalHeight / LOGOW.naturalWidth; X.drawImage(LOGOW, -lw / 2, -lh / 2, lw, lh); } X.restore(); }
    // buoy gates
    for (let g = 0; g < GATES.length; g++) { const G = GATES[g], i = G.idx; if (Math.abs(T.xs[i] - camX) > VR || Math.abs(T.ys[i] - camY) > VR) continue;
      const nextG = !trial || true ? (g === P.gi % GATES.length && state !== 'over') : false, a = T.ang[i], nx = -Math.sin(a), ny = Math.cos(a), cx = T.xs[i] + nx * G.off, cy = T.ys[i] + ny * G.off, hw = G.w / 2;
      if (nextG) { X.strokeStyle = 'rgba(255,255,255,.75)'; X.lineWidth = 5; X.setLineDash([14, 12]); X.beginPath(); X.moveTo(cx - nx * hw, cy - ny * hw); X.lineTo(cx + nx * hw, cy + ny * hw); X.stroke(); X.setLineDash([]);
        X.fillStyle = 'rgba(255,255,255,.9)'; X.save(); X.translate(cx, cy); X.rotate(a); X.beginPath(); X.moveTo(-34, -20); X.lineTo(-4, 0); X.lineTo(-34, 20); X.lineTo(-24, 0); X.closePath(); X.fill(); X.restore(); }
      buoy(cx - nx * hw, cy - ny * hw, nextG ? 17 : 14, nextG); buoy(cx + nx * hw, cy + ny * hw, nextG ? 17 : 14, nextG); }
    for (const b of AI) drawBoat(b.x, b.y, b.a, COLORS[b.k], b.wake, b.boost > 0);
    drawBoat(P.x, P.y, P.a, COLORS[0], P.wake, P.boost > 0);
    X.restore();
    drawMini();
    if (state === 'count') big(String(Math.max(1, Math.ceil(cd)))); else if (state === 'run' && raceT < .9) big('Go!', 1 - raceT / .9);
    if (msgT > 0 && msg) { X.save(); X.globalAlpha = Math.min(1, msgT * 2); X.font = '800 20px Manrope, system-ui, sans-serif'; const w = X.measureText(msg).width + 36; X.fillStyle = msgBad ? 'rgba(13,21,23,.82)' : 'rgba(1,119,133,.92)'; rr(W / 2 - w / 2, 14, w, 44, 22); X.fill(); X.fillStyle = '#fff'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(msg, W / 2, 37); X.restore(); }
  }
  let msg = '', msgBad = false; const say = (m, bad) => { msg = m; msgBad = !!bad; msgT = 1.6; };
  let mini = null; function drawMini() {
    const s = Math.min(W, H) * .26, pad = 12; if (!mini || mini.s !== s) { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (let i = 0; i < N; i++) { a = Math.min(a, T.xs[i]); c = Math.max(c, T.xs[i]); b = Math.min(b, T.ys[i]); d = Math.max(d, T.ys[i]); }
      const k = (s - 16) / Math.max(c - a, d - b); mini = { s, k, ox: a - (s / k - (c - a)) / 2 + 8 / k, oy: b - (s / k - (d - b)) / 2 + 8 / k }; }
    const x0 = W - s - pad, y0 = pad, k = mini.k, mx = x => x0 + (x - mini.ox) * k, my = y => y0 + (y - mini.oy) * k;
    X.fillStyle = 'rgba(255,255,255,.94)'; rr(x0, y0, s, s, 14); X.fill();
    X.strokeStyle = '#1f8f9b'; X.lineWidth = 5; X.lineJoin = 'round'; X.beginPath(); X.moveTo(mx(T.xs[0]), my(T.ys[0])); for (let i = 4; i < N; i += 4) X.lineTo(mx(T.xs[i]), my(T.ys[i])); X.closePath(); X.stroke();
    for (const b of AI) { X.fillStyle = COLORS[b.k].hull; X.strokeStyle = '#0d1517'; X.lineWidth = 1.5; X.beginPath(); X.arc(mx(b.x), my(b.y), 4.5, 0, TAU); X.fill(); X.stroke(); }
    X.fillStyle = '#017785'; X.strokeStyle = '#fff'; X.lineWidth = 2.5; X.beginPath(); X.arc(mx(P.x), my(P.y), 6.5, 0, TAU); X.fill(); X.stroke(); }
  function big(s, alpha = 1) { X.save(); X.globalAlpha = Math.max(0, Math.min(1, alpha)); X.font = `400 ${Math.round(Math.min(W, H) * .22)}px Gilda, Georgia, serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineWidth = 10; X.strokeStyle = 'rgba(13,21,23,.55)'; X.strokeText(s, W / 2, H * .38); X.fillStyle = '#fff'; X.fillText(s, W / 2, H * .38); X.restore(); }
  // ---- simulation
  let hudKey = '';
  function hud() { const lapN = Math.min(LAPS, Math.max(1, P.lap + 1)), pos = trial ? 0 : standing(), tt = raceT + P.pen;
    const k = lapN + '|' + pos + '|' + Math.floor(tt * 10) + '|' + Math.round(P.meter * 20) + '|' + (P.boost > 0); if (k === hudKey) return; hudKey = k;
    stage.querySelector('#sbLap').textContent = lapN + '/' + LAPS; stage.querySelector('#sbTime').textContent = fmtT(tt); if (!trial) stage.querySelector('#sbPos').textContent = state === 'ready' ? '-' : ordinal(pos);
    BO.style.setProperty('--m', Math.min(1, P.meter).toFixed(2)); const ready = P.meter >= 1 && P.boost <= 0; BO.classList.toggle('ready', ready); stage.querySelector('#sbBm').textContent = P.boost > 0 ? 'go!' : ready ? 'ready' : Math.round(P.meter * 100) + '%'; }
  const ordinal = n => n + (['th', 'st', 'nd', 'rd'][n] || 'th');
  function progOf(b) { return b === P ? P.prog : b.s; }
  function standing() { let n = 1; for (const b of AI) if (b.done ? !P.done || b.finT < P.finT : b.s > P.prog) n++; return n; }
  function update(dt) {
    if (state === 'count') { cd -= dt; if (cd <= 0) { state = 'run'; raceT = 0; ctx.status(trial ? `Beat ${fmtT(target)}. Go through every gate.` : 'Go! Steer through the buoy gates.'); } return; }
    if (state !== 'run') return;
    raceT += dt; msgT = Math.max(0, msgT - dt);
    // steering: buttons are full lock, a drag is proportional; the wheel eases in and out
    const want = input.l && !input.r ? -1 : input.r && !input.l ? 1 : input.drag ? input.dragSteer : 0;
    P.steer += (want - P.steer) * Math.min(1, dt * 9);
    const [gi, gd] = nearest(T, P.x, P.y, P.idx, 40); const lat = latOf(T, gi, P.x, P.y), ad = Math.abs(lat); P.off = ad;
    const capBase = ad < CH + 70 ? PHYS.max : ad < LK ? PHYS.max * .52 : PHYS.max * .3;
    const cap = capBase * (1 - .2 * Math.abs(P.steer)) * (P.slow > 0 ? .55 : 1) * (P.boost > 0 ? PHYS.boost : 1);
    P.v = P.v < cap ? Math.min(cap, P.v + PHYS.accel * (P.boost > 0 ? 2.4 : 1) * dt) : Math.max(cap, P.v - 520 * dt);
    P.slow = Math.max(0, P.slow - dt); if (P.boost > 0) P.boost -= dt; P.bump = Math.max(0, P.bump - dt);
    P.a += P.steer * PHYS.turn * Math.min(1, P.v / 150) * dt; P.x += Math.cos(P.a) * P.v * dt; P.y += Math.sin(P.a) * P.v * dt;
    if (ad > LK - 26) { // ran onto the beach: bounce back into the water
      const i = gi, nx = -Math.sin(T.ang[i]), ny = Math.cos(T.ang[i]), sg = Math.sign(lat); P.x -= nx * sg * (ad - (LK - 30)); P.y -= ny * sg * (ad - (LK - 30)); P.v *= .4; P.a += angDiff(T.ang[i], P.a) * .5;
      if (P.bump <= 0) { P.bump = 1; say('Bump! Back to the water', true); if (navigator.vibrate) try { navigator.vibrate(40); } catch (_) { } } }
    // progress along the course (small steps only, so cutting across never counts)
    if (gi !== P.idx) { let d = gi - P.idx; if (d > N / 2) d -= N; if (d < -N / 2) d += N; if (Math.abs(d) < 40) { P.prog += d; P.idx = gi; } }
    // gates: when your progress passes the next gate, check that you were between its buoys
    const G = GATES[P.gi % GATES.length], gAbs = Math.floor(P.gi / GATES.length) * N + G.idx;
    if (P.prog >= gAbs) { const la = latOf(T, G.idx, P.x, P.y); if (Math.abs(la - G.off) <= G.w / 2 + 6) { P.gates++; P.meter = Math.min(1, P.meter + (V.refill || .13)); if (P.meter >= 1 && P.boost <= 0) say('Boost ready!'); }
      else { P.missed++; if (trial) { P.pen += 2; say('Missed a gate: +2 s', true); } else { P.slow = 1.1; say('Missed a gate!', true); } }
      P.gi++; }
    P.lap = Math.floor(Math.max(0, P.prog) / N);
    if (P.prog >= LAPS * N && !P.done) { P.done = true; P.finT = raceT + P.pen; }
    // Relaxtay boats: follow the gates' racing line, slower in bends, a little rubber band so the race stays close
    for (const b of AI) { if (b.done) { b.v *= Math.pow(.3, dt); b.s += b.v * dt / T.step; aiPose(b); continue; }
      const i = ((Math.floor(b.s) % N) + N) % N; let f = 1; for (let k = 0; k < 18; k++) f = Math.min(f, T.fast[(i + k) % N]);
      const gap = (b.s - P.prog) * T.step, band = gap > 900 ? .94 : gap < -900 ? 1.05 : 1;
      if (b.boost > 0) b.boost -= dt; else if (V.aiBoost && f > .95 && Math.random() < dt * .08) b.boost = 1.6;
      const want = PHYS.max * b.sk * (0.8 + 0.2 * f) * band * (b.boost > 0 ? 1.3 : 1) * (1 + .02 * Math.sin(raceT * .7 + b.wob));
      b.v += Math.max(-500 * dt, Math.min(PHYS.accel * dt * .9, want - b.v));
      const Gb = GATES[b.gi % GATES.length], gl = Math.max(-CH + 30, Math.min(CH - 30, Gb.off + [-1, 1, 0][b.k - 1] * 34)); const dl = (gl - b.l); b.dl = dl; b.l += Math.sign(dl) * Math.min(Math.abs(dl), 60 * dt);
      b.s += b.v * dt / T.step; const gA = Math.floor(b.gi / GATES.length) * N + Gb.idx; if (b.s >= gA) b.gi++;
      aiPose(b); if (b.s >= LAPS * N) { b.done = true; b.finT = raceT; } }
    // gentle boat-to-boat bumping
    for (const b of AI) { const dx = P.x - b.x, dy = P.y - b.y, d = Math.hypot(dx, dy); if (d < 46 && d > 0) { const push = (46 - d) * .5; P.x += dx / d * push; P.y += dy / d * push; b.l -= Math.sign(latOf(T, ((Math.floor(b.s) % N) + N) % N, P.x, P.y) - b.l) * push * .5; P.v *= .985; } }
    wakeT += dt; if (wakeT > .06) { wakeT = 0; for (const b of [P, ...AI]) { const bx = b.x - Math.cos(b.a) * 30, by = b.y - Math.sin(b.a) * 30; b.wake.push([bx, by]); if (b.wake.length > 18) b.wake.shift(); } }
    camA += angDiff(P.a, camA) * Math.min(1, dt * 4.5); camX += (P.x - camX) * Math.min(1, dt * 14); camY += (P.y - camY) * Math.min(1, dt * 14);
    // finish
    if (trial) { if (P.done) end(P.finT <= target, P.finT); else if (raceT + P.pen > target + 25) end(false, raceT + P.pen); }
    else { const firstAI = AI.find(b => b.done); if (P.done) end(standing() === 1, P.finT); else if (firstAI) end(false, raceT); }
  }
  function loop(t) {
    raf = 0; if (done || paused) return; const dtr = lastT ? (t - lastT) / 1000 : 1 / 60; lastT = t; const dt = Math.min(1 / 30, dtr);
    fps.frames++; if (fps.last) { const gap = t - fps.last; fps.worst = Math.max(fps.worst, gap); if (gap > 25) fps.slow++; } fps.last = t; fps.n++; fps.t += dtr; if (fps.t >= 1) { API.fps = Math.round(fps.n / fps.t); fps.n = 0; fps.t = 0; }
    if (!API.sim) update(state === 'count' ? dtr : dt); hud(); draw();
    if (!done) raf = requestAnimationFrame(loop);
  }
  function card(title, text, btn) { OV.innerHTML = `<div class="sb-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><h3>${title}</h3><p>${text}</p>${btn ? `<button class="sb-go" id="sbRes">${btn}</button>` : ''}</div>`; OV.style.display = ''; }
  function end(won, tt) {
    if (state === 'over') return; state = 'over'; place = trial ? 0 : standing(); hud(); draw();
    const gates = `${P.gates} of ${P.gates + P.missed} gates`;
    if (won && tt > 0 && (!best0 || tt < best0)) localStorage.setItem(bestKey, tt.toFixed(1));
    const winner = AI.filter(b => b.done).sort((a, b) => a.finT - b.finT)[0];
    if (won) { const t1 = trial ? `You beat ${fmtT(target)} with ${fmtT(tt)}!` : `1st place on ${DEF.name} in ${fmtT(tt)}!`;
      card('You won!', `${t1}<br>${gates} clean.`); ctx.status(t1);
      setTimeout(() => !done2 && ctx.win({ text: trial ? `Time Trial on ${DEF.name}: ${fmtT(tt)}, target ${fmtT(target)}. ${gates} clean.` : `You beat Relaxtay 1, 2 and 3 on ${DEF.name}! ${LAPS} laps in ${fmtT(tt)}, ${gates} clean.`, score: Math.max(1, Math.round(10000 / Math.max(10, tt))) }), 1200); }
    else { const t1 = trial ? (P.done ? `${fmtT(tt)}, just over the ${fmtT(target)} target.` : `Time ran out on the ${fmtT(target)} target.`) : `${winner ? COLORS[winner.k].label : 'Relaxtay'} crossed the line first.`;
      card(trial ? 'Not this time' : 'So close!', t1); ctx.status(t1);
      setTimeout(() => !done2 && ctx.lose({ title: trial ? 'Not this time' : 'Relaxtay won', text: `${t1} Go through every gate to fill your Boost, and use it on the long straights.` }), 1200); }
    done = true; }
  let done2 = false;
  function start() { if (state !== 'ready') return; fitBox(true); OV.style.display = 'none'; state = 'count'; cd = 3; lastT = 0; ctx.status('Get ready…'); raf = raf || requestAnimationFrame(loop); }
  function boost() { if (state !== 'run' || P.boost > 0 || P.meter < 1) return false; P.boost = PHYS.boostT; P.meter = 0; say('Boost!'); return true; }
  stage.querySelector('#sbGo').addEventListener('click', start);
  // ---- input: hold the buttons (each finger tracked on its own), or drag on the water
  const K = stage.querySelector('#sbK'), held = new Map();
  const setBtn = () => { input.l = [...held.values()].includes('l'); input.r = [...held.values()].includes('r'); K.querySelector('.l').classList.toggle('on', input.l); K.querySelector('.r').classList.toggle('on', input.r); };
  K.addEventListener('pointerdown', e => { const b = e.target.closest('button[data-k]'); if (!b) return; e.preventDefault(); if (state === 'ready') start();
    if (b.dataset.k === 'b') { if (boost()) { b.classList.add('on'); setTimeout(() => b.classList.remove('on'), 200); } return; }
    held.set(e.pointerId, b.dataset.k); try { b.setPointerCapture(e.pointerId); } catch (_) { } setBtn(); });
  const rel = e => { if (held.delete(e.pointerId)) setBtn(); };
  K.addEventListener('pointerup', rel); K.addEventListener('pointercancel', rel); K.addEventListener('lostpointercapture', rel);
  K.addEventListener('contextmenu', e => e.preventDefault());
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('.sb-card')) return; e.preventDefault(); input.drag = { id: e.pointerId, x: e.clientX }; input.dragSteer = 0; try { BOX.setPointerCapture(e.pointerId); } catch (_) { } });
  BOX.addEventListener('pointermove', e => { if (!input.drag || input.drag.id !== e.pointerId) return; const r = BOX.getBoundingClientRect(); input.dragSteer = Math.max(-1, Math.min(1, (e.clientX - input.drag.x) / Math.max(50, r.width * .14))); });
  const drop = e => { if (input.drag && input.drag.id === e.pointerId) { input.drag = null; input.dragSteer = 0; } };
  BOX.addEventListener('pointerup', drop); BOX.addEventListener('pointercancel', drop);
  BOX.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); K.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
  const keys = { ArrowLeft: 'l', a: 'l', A: 'l', ArrowRight: 'r', d: 'r', D: 'r' };
  const kd = e => { const k = keys[e.key]; if (k) { e.preventDefault(); if (state === 'ready') start(); held.set('k' + k, k); setBtn(); } else if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'Enter') { e.preventDefault(); if (state === 'ready') start(); else boost(); } };
  const ku = e => { const k = keys[e.key]; if (k) { held.delete('k' + k); setBtn(); } };
  document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
  const vis = () => { if (document.hidden && (state === 'run' || state === 'count')) { paused = true; held.clear(); setBtn(); input.drag = null; card('Paused', 'Ready when you are.', 'Keep racing'); OV.querySelector('#sbRes').addEventListener('click', () => { paused = false; OV.style.display = 'none'; lastT = 0; raf = raf || requestAnimationFrame(loop); }); } };
  document.addEventListener('visibilitychange', vis);
  ctx.status(trial ? `Time Trial on ${DEF.name}: beat ${fmtT(target)}. Tap Start race.` : `${LAPS} laps on ${DEF.name} against Relaxtay 1, 2 and 3. Tap Start race.`);
  const API = { T, P, AI, GATES, LAPS, target, trial, input, start, boost, update, get state() { return state; }, fps: 0, fpsStats: fps, sim: false, standing };
  stage._speedboat = API;
  LOGOW.onload = draw; fitBox(false); size(); const onRz = () => fitBox(false); window.addEventListener('resize', onRz);
  return { destroy() { done = true; done2 = true; cancelAnimationFrame(raf); if (RO) RO.disconnect(); document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); document.removeEventListener('visibilitychange', vis); window.removeEventListener('resize', onRz); } };
}

function __rpSafeB() { /* fitscreen-20261108 */ try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }

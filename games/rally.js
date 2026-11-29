// Golf Cart Rally: a top-down golf cart race around a Relaxtay resort course, against Relaxtay 1, 2 and 3.
// The cart drives itself forward (auto-gas). Steer with the big Left / Right buttons, or drag left/right on the course; hold Brake for tight turns.
// Race: 3 laps, finish 1st to win. Time Trial: 3 laps alone, beat the target time.
export const TRACKS = {
  oasis: { name: 'Desert Oasis', theme: 'desert', pts: [[0, 0], [900, -60], [1500, 120], [1760, 560], [1660, 1060], [1200, 1380], [560, 1420], [20, 1220], [-260, 760], [-200, 280]], ai: [0.77, 0.81, 0.85], target: 0 },
  fantasy: { name: 'Fantasy Resort', theme: 'resort', pts: [[0, 0], [820, -160], [1500, 120], [1620, 640], [1220, 900], [1500, 1300], [1980, 1500], [1860, 2060], [1100, 2140], [640, 1760], [180, 1900], [-360, 1560], [-420, 900], [-300, 380]], ai: [0.85, 0.89, 0.92], target: 0 },
  mirage: { name: 'Mirage Peak Manor', theme: 'mirage', pts: [[0, 0], [1100, -40], [1700, 280], [1560, 760], [960, 820], [420, 760], [300, 1160], [900, 1330], [1600, 1260], [2160, 1460], [2140, 2040], [1420, 2280], [520, 2200], [-260, 1900], [-480, 1180], [-400, 420]], ai: [0.88, 0.92, 0.95], target: 0 },
};
// Time Trial targets (seconds for 3 laps), set from a clean test drive with some slack.
export const TARGETS = { oasis: 60, fantasy: 92, mirage: 117 };
export const PHYS = { max: 430, offMax: 190, sandMax: 85, accel: 300, brake: 820, turn: 2.7, road: 150 };
const TAU = Math.PI * 2;
const angDiff = (a, b) => { let d = (a - b) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
// closed Catmull-Rom spline, resampled every `step` units
export function buildTrack(def, step = 10, scale = 1.25) {
  const P = def.pts.map(([x, y]) => [x * scale, y * scale]), n = P.length, raw = [];
  for (let i = 0; i < n; i++) { const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
    for (let k = 0; k < 40; k++) { const t = k / 40, t2 = t * t, t3 = t2 * t;
      raw.push([0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)]); } }
  let len = 0; const cum = [0]; for (let i = 1; i <= raw.length; i++) { const a = raw[i - 1], b = raw[i % raw.length]; len += Math.hypot(b[0] - a[0], b[1] - a[1]); cum.push(len); }
  const N = Math.round(len / step), xs = new Float32Array(N), ys = new Float32Array(N); let j = 0;
  for (let i = 0; i < N; i++) { const d = i * len / N; while (cum[j + 1] < d) j++; const a = raw[j], b = raw[(j + 1) % raw.length], f = (d - cum[j]) / ((cum[j + 1] - cum[j]) || 1); xs[i] = a[0] + (b[0] - a[0]) * f; ys[i] = a[1] + (b[1] - a[1]) * f; }
  const ang = new Float32Array(N); for (let i = 0; i < N; i++) { const a = (i + 1) % N, b = (i - 1 + N) % N; ang[i] = Math.atan2(ys[a] - ys[b], xs[a] - xs[b]); }
  // how much the road bends just ahead -> how fast a careful driver goes there
  const bend = new Float32Array(N); for (let i = 0; i < N; i++) bend[i] = Math.abs(angDiff(ang[(i + 14) % N], ang[i]));
  const fast = new Float32Array(N); for (let i = 0; i < N; i++) { let m = 0; for (let k = 0; k < 22; k++) m = Math.max(m, bend[(i + k) % N]); fast[i] = Math.max(0.5, Math.min(1, 1.08 - 0.62 * m)); }
  let minx = 1e9, miny = 1e9, maxx = -1e9, maxy = -1e9; for (let i = 0; i < N; i++) { minx = Math.min(minx, xs[i]); maxx = Math.max(maxx, xs[i]); miny = Math.min(miny, ys[i]); maxy = Math.max(maxy, ys[i]); }
  return { N, xs, ys, ang, fast, len: N * step, step, box: [minx, miny, maxx, maxy] };
}
export function nearest(T, x, y, from, win) {   // nearest centre-line sample (whole track, or a window around `from`)
  let best = -1, bd = 1e18; const N = T.N;
  if (from == null) { for (let i = 0; i < N; i++) { const dx = T.xs[i] - x, dy = T.ys[i] - y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = i; } } }
  else for (let k = -win; k <= win; k++) { const i = (from + k + N) % N, dx = T.xs[i] - x, dy = T.ys[i] - y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = i; } }
  return [best, Math.sqrt(bd)];
}
export function mount(stage, ctx) {
  const V = ctx.variant || {}, tid = V.track || 'oasis', DEF = TRACKS[tid] || TRACKS.oasis, trial = V.mode === 'trial', LAPS = V.laps || 3;
  const T = buildTrack(DEF), N = T.N, RW = PHYS.road, target = V.target || TARGETS[tid] || 60;
  const bestKey = 'rp:rally:best:' + tid, best0 = +localStorage.getItem(bestKey) || 0;
  const THEME = { desert: { ground: '#ecd7aa', ground2: '#e2c995', deco: ['cactus', 'palm', 'pool', 'house', 'rock', 'cactus'] },
    resort: { ground: '#9fd28e', ground2: '#92c981', deco: ['palm', 'pool', 'house', 'palm', 'flag', 'bunker'] },
    mirage: { ground: '#e6c99a', ground2: '#d9b985', deco: ['rock', 'palm', 'pool', 'house', 'cactus', 'rock'] } }[DEF.theme];
  stage.innerHTML = `<style>
  .rl-wrap{display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none}
  .rl-hud{display:flex;gap:8px}.rl-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .rl-hud b{font-size:18px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.rl-hud small{font-weight:700;color:var(--muted);font-size:12px}
  .rl-box{position:relative;width:100%;height:clamp(300px,calc(100vh - 420px),980px);height:clamp(300px,calc(100svh - 420px),980px);border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:${THEME.ground};touch-action:none}
  .rl-c{display:block;width:100%;height:100%;touch-action:none}
  .rl-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(255,255,255,.35)}
  .rl-card{background:#fff;border-radius:22px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(13,21,23,.22);text-align:center;width:min(92%,420px)}
  .rl-card img{width:min(62%,220px);height:auto;display:block;margin:0 auto 10px}
  .rl-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:4px 0 6px}.rl-card p{margin:0 0 14px;color:var(--ink2);font-size:15px;line-height:1.4}
  .rl-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .rl-go:active{background:var(--brand-d)}
  .rl-ctl{display:grid;grid-template-columns:1fr .8fr 1fr;gap:10px;touch-action:none}
  .rl-ctl button{min-height:78px;border:0;border-radius:18px;background:var(--t100);color:var(--brand-dd);font:800 17px Manrope,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;touch-action:none;-webkit-tap-highlight-color:transparent;box-shadow:0 3px 0 var(--t200);-webkit-user-select:none;user-select:none}
  .rl-ctl button svg{width:34px;height:34px;pointer-events:none}.rl-ctl button span{pointer-events:none}
  .rl-ctl button.on{background:var(--brand);color:#fff;box-shadow:0 1px 0 var(--brand-dd);transform:translateY(2px)}
  .rl-ctl .br{background:#e9eded;color:#0d1517;box-shadow:0 3px 0 #c9d1d2}.rl-ctl .br.on{background:#0d1517;color:#fff;box-shadow:0 1px 0 #000}
  @media (max-width:600px){.rl-ctl button{min-height:66px;font-size:15px}.rl-hud b{font-size:16px}.rl-hud div{padding:5px 8px}.rl-box{height:clamp(280px,calc(100svh - 400px),900px)}}
  </style><div class="rl-wrap"><div class="rl-hud"><div><small>Lap</small><b id="rlLap">1/${LAPS}</b></div><div>${trial ? `<small>Target</small><b>${fmtT(target)}</b>` : `<small>Place</small><b id="rlPos">-</b>`}</div><div><small>Time</small><b id="rlTime">0:00.0</b></div></div>
  <div class="rl-box" id="rlBox"><canvas class="rl-c" id="rlC" aria-label="Race course. Drag left or right to steer."></canvas>
  <div class="rl-ov" id="rlO"><div class="rl-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><h3>${DEF.name}</h3><p>${trial ? `Time Trial · ${LAPS} laps · beat ${fmtT(target)}` : `${LAPS} laps against Relaxtay 1, 2 and 3. Finish 1st to win.`}<br>The cart drives itself. Steer with the buttons or drag on the course. Brake on tight turns.</p><button class="rl-go" id="rlGo">Start race</button></div></div></div>
  <div class="rl-ctl" id="rlK"><button class="l" data-k="l" aria-label="Steer left"><svg viewBox="0 0 24 24"><path d="M15 4L7 12l8 8" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Left</span></button>
  <button class="br" data-k="b" aria-label="Brake"><span>Brake</span></button>
  <button class="r" data-k="r" aria-label="Steer right"><span>Right</span><svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div></div>`;
  function fmtT(s) { s = Math.max(0, s); const m = Math.floor(s / 60), r = s - m * 60; return m + ':' + (r < 10 ? '0' : '') + r.toFixed(1); }
  const C = stage.querySelector('#rlC'), X = C.getContext('2d'), OV = stage.querySelector('#rlO'), BOX = stage.querySelector('#rlBox');
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo.png'; const LOGOW = new Image(); LOGOW.src = '/play-preview/img/logo-light.png';
  // ---- world
  const road = new Path2D(); for (let i = 0; i <= N; i++) { const k = i % N; i ? road.lineTo(T.xs[k], T.ys[k]) : road.moveTo(T.xs[k], T.ys[k]); } road.closePath();   // whole loop (minimap)
  // the course is drawn in chunks, so only the part on screen is stroked each frame
  const CH = 24, chunks = []; for (let s = 0; s < N; s += CH) { const p = new Path2D(); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (let i = s; i <= Math.min(N, s + CH); i++) { const k = i % N, x = T.xs[k], y = T.ys[k]; i === s ? p.moveTo(x, y) : p.lineTo(x, y); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    chunks.push({ p, off: s * T.step, box: [x0 - RW, y0 - RW, x1 + RW, y1 + RW] }); }
  const R = rng(tid.length * 977 + 13), decos = [];
  const tryDeco = (type, x, y, r) => { const [, d] = nearest(T, x, y); if (d < RW / 2 + r + 26) return false; for (const o of decos) if (Math.hypot(o.x - x, o.y - y) < o.r + r + 14) return false; decos.push({ type, x, y, r, a: R() * TAU, s: R() }); return true; };
  { const [x0, y0, x1, y1] = T.box; // houses and pools hug the road; palms, cacti and rocks fill in
    for (let i = 0; i < N; i += 9) { const side = (i / 9) % 2 ? 1 : -1, nx = -Math.sin(T.ang[i]) * side, ny = Math.cos(T.ang[i]) * side, t = THEME.deco[Math.floor(R() * THEME.deco.length)];
      const r = t === 'pool' ? 70 : t === 'house' ? 62 : t === 'bunker' ? 50 : t === 'rock' ? 26 : 30, off = RW / 2 + r + 30 + R() * 60; tryDeco(t, T.xs[i] + nx * off, T.ys[i] + ny * off, r); }
    for (let k = 0; k < 700; k++) { const t = THEME.deco[Math.floor(R() * THEME.deco.length)], r = t === 'pool' ? 70 : t === 'house' ? 62 : t === 'bunker' ? 50 : t === 'rock' ? 26 : 30;
      tryDeco(t === 'pool' || t === 'house' ? (DEF.theme === 'resort' ? 'palm' : 'cactus') : t, x0 - 500 + R() * (x1 - x0 + 1000), y0 - 500 + R() * (y1 - y0 + 1000), t === 'pool' || t === 'house' ? 30 : r); } }
  // ---- carts
  const COLORS = [{ body: '#017785', roof: '#ffffff', stripe: '#014b54', name: 'You' }, { body: '#0d1517', roof: '#ffffff', stripe: '#017785', name: 'Relaxtay 1' }, { body: '#ffffff', roof: '#d9eef0', stripe: '#017785', name: 'Relaxtay 2' }, { body: '#9aa7ab', roof: '#0d1517', stripe: '#ffffff', name: 'Relaxtay 3' }];
  const nrm = i => [-Math.sin(T.ang[i]), Math.cos(T.ang[i])];
  const gridAt = (back, lat) => { const i = (N - back) % N, [nx, ny] = nrm(i); return { x: T.xs[i] + nx * lat, y: T.ys[i] + ny * lat, a: T.ang[i], idx: i }; };
  const P = { ...gridAt(trial ? 4 : 12, trial ? 0 : 34), v: 0, steer: 0, lap: -1, prog: 0, off: 0, finished: false, wrong: 0, bump: 0 };
  P.prog = P.idx - N; // laps counted from the start line
  const AI = trial ? [] : [[4, -34], [4, 34], [12, -34]].map(([b, lat], k) => { const g = gridAt(b, lat); return { k: k + 1, s: g.idx - N, lane: lat, v: 0, skill: DEF.ai[k], x: g.x, y: g.y, a: g.a, finished: false, finT: 0, wob: R() * TAU }; });
  let state = 'ready', t0 = 0, raceT = 0, cd = 0, raf = 0, lastT = 0, camA = P.a, camX = P.x, camY = P.y, done = false, place = 0, finishT = 0, paused = false;
  const input = { l: false, r: false, b: false, drag: null, dragSteer: 0 };
  const fps = { n: 0, t: 0, last: 0, worst: 0, frames: 0, slow: 0 };
  let W = 0, H = 0, dpr = 1, Z = 1;
  function size() { fps.sizes = (fps.sizes || 0) + 1; const r = C.getBoundingClientRect(); dpr = Math.min(stage._rally && stage._rally.maxDpr || 2, window.devicePixelRatio || 1); W = Math.max(200, r.width); H = Math.max(200, r.height); C.width = Math.round(W * dpr); C.height = Math.round(H * dpr); Z = Math.max(0.62, Math.min(1.5, W / 560)); draw(); }
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(C);
  // fit the play area on screen: the HUD, the course and the buttons all visible, no page scrolling while playing
  function fitBox(scrollNow) { const top = document.querySelector('.top'), tab = document.querySelector('.tabbar'), topH = top ? top.getBoundingClientRect().height : 0,
      tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, wrap = BOX.parentElement, hudH = wrap.firstElementChild.getBoundingClientRect().height,
      ctlH = wrap.lastElementChild.getBoundingClientRect().height, vh = window.innerHeight, STE = document.getElementById('status'), stOff = STE ? Math.max(0, Math.min(80, wrap.getBoundingClientRect().top - STE.getBoundingClientRect().top)) : 0, fixed = stOff + hudH + ctlH + 20 + 14;
    const avail = vh - topH - tabH - fixed, natural = vh - Math.max(tabH, __rpSafeB()) - (wrap.getBoundingClientRect().top + window.scrollY) - fixed + stOff, cap = Math.min(980, BOX.getBoundingClientRect().width * 1.25);
    const h = Math.max(240, Math.min(cap, natural)); BOX.style.height = Math.round(h) + 'px';
    if (scrollNow) { const wt = wrap.getBoundingClientRect().top; if (wt + fixed + h > vh - tabH + 2 || wt - stOff < topH) window.scrollTo({ top: Math.max(0, window.scrollY + wt - stOff - topH - 6), behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' }); } }
  // ---- drawing
  function rr(x, y, w, h, r, g = X) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function paintDeco(X, o) {
    X.save();
    if (o.type === 'pool') { X.rotate(o.a); X.fillStyle = '#ffffff'; rr(-o.r, -o.r * .62, o.r * 2, o.r * 1.24, 16, X); X.fill(); X.fillStyle = '#2bb3c0'; rr(-o.r + 9, -o.r * .62 + 9, o.r * 2 - 18, o.r * 1.24 - 18, 12, X); X.fill();
      X.strokeStyle = 'rgba(255,255,255,.45)'; X.lineWidth = 3; for (let k = -1; k <= 1; k++) { X.beginPath(); X.moveTo(-o.r + 18, k * 14); X.quadraticCurveTo(-o.r / 2, k * 14 - 6, 0, k * 14); X.quadraticCurveTo(o.r / 2, k * 14 + 6, o.r - 18, k * 14); X.stroke(); }
      X.fillStyle = '#ffffff'; for (let k = 0; k < 3; k++) { rr(-o.r + 10 + k * 26, o.r * .62 + 6, 18, 30, 5, X); X.fill(); }
      X.fillStyle = '#ffffff'; X.beginPath(); X.arc(o.r * .45, -o.r * .1, 9, 0, TAU); X.fill(); X.fillStyle = '#0d1517'; X.beginPath(); X.arc(o.r * .45, -o.r * .1, 9, -.6, .6); X.lineTo(o.r * .45, -o.r * .1); X.fill(); X.beginPath(); X.arc(o.r * .45, -o.r * .1, 9, Math.PI - .6, Math.PI + .6); X.lineTo(o.r * .45, -o.r * .1); X.fill(); X.fillStyle = '#2bb3c0'; X.beginPath(); X.arc(o.r * .45, -o.r * .1, 4, 0, TAU); X.fill(); }
    else if (o.type === 'house') { X.rotate(o.a); const w = o.r * 1.7, h = o.r * 1.15; X.fillStyle = 'rgba(0,0,0,.14)'; X.fillRect(-w / 2 + 8, -h / 2 + 8, w, h); X.fillStyle = '#ffffff'; X.fillRect(-w / 2, -h / 2, w, h);
      const g = 7; X.fillStyle = '#48555a'; X.beginPath(); X.moveTo(-w / 2 + g, -h / 2 + g); X.lineTo(w / 2 - g, -h / 2 + g); X.lineTo(w / 2 - g - h * .3, 0); X.lineTo(-w / 2 + g + h * .3, 0); X.closePath(); X.fill();
      X.fillStyle = '#5f6d72'; X.beginPath(); X.moveTo(-w / 2 + g, h / 2 - g); X.lineTo(w / 2 - g, h / 2 - g); X.lineTo(w / 2 - g - h * .3, 0); X.lineTo(-w / 2 + g + h * .3, 0); X.closePath(); X.fill();
      X.fillStyle = '#3a4549'; X.beginPath(); X.moveTo(-w / 2 + g, -h / 2 + g); X.lineTo(-w / 2 + g + h * .3, 0); X.lineTo(-w / 2 + g, h / 2 - g); X.closePath(); X.fill(); X.beginPath(); X.moveTo(w / 2 - g, -h / 2 + g); X.lineTo(w / 2 - g - h * .3, 0); X.lineTo(w / 2 - g, h / 2 - g); X.closePath(); X.fill();
      X.strokeStyle = '#ffffff'; X.lineWidth = 2; X.beginPath(); X.moveTo(-w / 2 + g + h * .3, 0); X.lineTo(w / 2 - g - h * .3, 0); X.stroke(); X.fillStyle = '#017785'; X.fillRect(-8, h / 2 - 3, 16, 6); }
    else if (o.type === 'palm') { X.fillStyle = 'rgba(0,0,0,.13)'; X.beginPath(); X.ellipse(10, 10, o.r, o.r * .8, 0, 0, TAU); X.fill(); X.rotate(o.a); X.fillStyle = o.s > .5 ? '#2fa36b' : '#24935f';
      for (let k = 0; k < 6; k++) { X.save(); X.rotate(k * TAU / 6); X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(o.r * .5, -o.r * .35, o.r * 1.05, 0); X.quadraticCurveTo(o.r * .5, o.r * .3, 0, 0); X.fill(); X.restore(); }
      X.fillStyle = '#8a6a3c'; X.beginPath(); X.arc(0, 0, 5, 0, TAU); X.fill(); }
    else if (o.type === 'cactus') { X.fillStyle = 'rgba(0,0,0,.12)'; X.beginPath(); X.ellipse(6, 8, o.r * .7, o.r * .45, 0, 0, TAU); X.fill(); X.fillStyle = '#4f8f5a'; X.beginPath(); X.arc(0, 0, o.r * .42, 0, TAU); X.fill(); X.fillStyle = '#5ea86a';
      X.beginPath(); X.arc(o.r * .45, -o.r * .2, o.r * .22, 0, TAU); X.arc(-o.r * .42, o.r * .25, o.r * .2, 0, TAU); X.fill(); X.strokeStyle = 'rgba(255,255,255,.4)'; X.lineWidth = 1.5; X.beginPath(); X.arc(0, 0, o.r * .25, 0, TAU); X.stroke(); }
    else if (o.type === 'rock') { X.rotate(o.a); X.fillStyle = 'rgba(0,0,0,.12)'; X.beginPath(); X.ellipse(5, 6, o.r, o.r * .7, 0, 0, TAU); X.fill(); X.fillStyle = '#b08d62'; X.beginPath(); X.ellipse(0, 0, o.r, o.r * .7, 0, 0, TAU); X.fill(); X.fillStyle = '#c7a678'; X.beginPath(); X.ellipse(-o.r * .25, -o.r * .2, o.r * .5, o.r * .3, 0, 0, TAU); X.fill(); }
    else if (o.type === 'bunker') { X.rotate(o.a); X.fillStyle = '#f1e2b8'; X.beginPath(); X.ellipse(0, 0, o.r, o.r * .62, 0, 0, TAU); X.fill(); }
    else if (o.type === 'flag') { X.fillStyle = '#b6e3a2'; X.beginPath(); X.arc(0, 0, o.r, 0, TAU); X.fill(); X.fillStyle = '#0d1517'; X.beginPath(); X.arc(0, 0, 4, 0, TAU); X.fill(); X.strokeStyle = '#fff'; X.lineWidth = 2.5; X.beginPath(); X.moveTo(0, 0); X.lineTo(0, -26); X.stroke(); X.fillStyle = '#017785'; X.beginPath(); X.moveTo(0, -26); X.lineTo(16, -20); X.lineTo(0, -14); X.fill(); }
    X.restore();
  }
  function paintCart(X, c) {
    X.save();
    X.fillStyle = 'rgba(0,0,0,.2)'; rr(-17, -9, 38, 24, 7, X); X.fill();
    X.fillStyle = '#111'; for (const [wx, wy] of [[-13, -13], [9, -13], [-13, 9], [9, 9]]) { rr(wx, wy, 9, 5, 2, X); X.fill(); }
    X.fillStyle = c.body; rr(-19, -11, 38, 22, 7, X); X.fill(); X.strokeStyle = 'rgba(0,0,0,.35)'; X.lineWidth = 1.2; X.stroke();
    X.fillStyle = c.roof; rr(-14, -10, 22, 20, 5, X); X.fill(); X.fillStyle = c.stripe; X.fillRect(-14, -2.5, 22, 5);
    X.fillStyle = c.body === '#ffffff' ? '#b3dde2' : 'rgba(255,255,255,.75)'; rr(10, -8, 6, 16, 2, X); X.fill(); // windshield
    X.restore();
  }
  // decorations and carts are painted once into small sprites (re-made when the screen size changes) and stamped each frame
  const SPR = new Map(); let SPRK = 0;
  const RAD = { pool: 70, house: 62, bunker: 50, rock: 26, cactus: 30, palm: 30, flag: 30 };
  function sprite(key, half, paint) { const k = Math.min(3, Z * dpr); if (k !== SPRK) { SPR.clear(); SPRK = k; } let s = SPR.get(key); if (s) return s;
    const c = document.createElement('canvas'), px = Math.ceil(half * 2 * k); c.width = c.height = px; const g = c.getContext('2d'); g.setTransform(k, 0, 0, k, px / 2, px / 2); paint(g); s = { c, half }; SPR.set(key, s); return s; }
  function drawDeco(o) { if (!(stage._rally.dbg || {}).sprite) { X.save(); X.translate(o.x, o.y); paintDeco(X, o); X.restore(); return; } const half = (o.type === 'pool' ? 90 : o.type === 'house' ? 76 : o.r + 18), sv = o.type === 'palm' ? (o.s > .5 ? 1 : 0) : 0;
    const s = sprite(o.type + sv, half, g => paintDeco(g, { ...o, a: 0, s: sv ? .9 : .1 })); X.save(); X.translate(o.x, o.y); if (o.type !== 'palm' && o.type !== 'cactus' && o.type !== 'flag') X.rotate(o.a); X.drawImage(s.c, -half, -half, half * 2, half * 2); X.restore(); }
  function drawCart(x, y, a, c) { if (!(stage._rally.dbg || {}).sprite) { X.save(); X.translate(x, y); X.rotate(a); paintCart(X, c); X.restore(); return; } const s = sprite('cart' + c.body, 26, g => paintCart(g, c)); X.save(); X.translate(x, y); X.rotate(a); X.drawImage(s.c, -26, -26, 52, 52); X.restore(); }
  function draw() {
    if (!W) return; const DB = stage._rally && stage._rally.dbg || {}; X.setTransform(dpr, 0, 0, dpr, 0, 0); X.fillStyle = THEME.ground; if (!DB.noClear) X.fillRect(0, 0, W, H);
    X.save(); X.translate(W / 2, H * .68); if (!DB.noRot) X.rotate(-Math.PI / 2 - camA); X.scale(Z, Z); X.translate(-camX, -camY);
    const VR = Math.hypot(W, H * 1.36) / 2 / Z + 60;
    // road: curbs, asphalt, centre dashes (only the chunks near the camera)
    X.lineJoin = 'round'; X.lineCap = 'butt'; const vis = chunks.filter(c => c.box[2] > camX - VR && c.box[0] < camX + VR && c.box[3] > camY - VR && c.box[1] < camY + VR);
    if (!DB.noRoad) { X.strokeStyle = '#ffffff'; X.lineWidth = RW + 18; for (const c of vis) X.stroke(c.p); }
    if (!DB.noDash) { X.setLineDash([34, 34]); X.strokeStyle = '#017785'; for (const c of vis) { X.lineDashOffset = c.off; X.stroke(c.p); } X.setLineDash([]); }
    if (!DB.noRoad) { X.strokeStyle = '#5d6569'; X.lineWidth = RW; X.lineCap = 'round'; for (const c of vis) X.stroke(c.p); X.lineCap = 'butt'; }
    if (!DB.noDash) { X.setLineDash([26, 30]); X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = 4; for (const c of vis) { X.lineDashOffset = c.off; X.stroke(c.p); } X.setLineDash([]); X.lineDashOffset = 0; }
    // start / finish: checkers + a Relaxtay banner
    { const i = 0, [nx, ny] = nrm(i), tx = Math.cos(T.ang[i]), ty = Math.sin(T.ang[i]), sq = RW / 10;
      for (let r = 0; r < 2; r++) for (let k = 0; k < 10; k++) { X.fillStyle = (r + k) % 2 ? '#0d1517' : '#ffffff'; const cx = T.xs[i] + nx * (-RW / 2 + (k + .5) * sq) + tx * (r - .5) * sq, cy = T.ys[i] + ny * (-RW / 2 + (k + .5) * sq) + ty * (r - .5) * sq;
        X.save(); X.translate(cx, cy); X.rotate(T.ang[i]); X.fillRect(-sq / 2, -sq / 2, sq, sq); X.restore(); }
      const bi = 6, bx = T.xs[bi], by = T.ys[bi]; X.save(); X.translate(bx, by); X.rotate(T.ang[bi] + Math.PI / 2); X.fillStyle = 'rgba(0,0,0,.18)'; X.fillRect(-RW / 2 - 14 + 6, -15 + 6, RW + 28, 30);
      X.fillStyle = '#ffffff'; X.fillRect(-RW / 2 - 14, -15, RW + 28, 30); X.fillStyle = '#017785'; X.fillRect(-RW / 2 - 22, -18, 10, 36); X.fillRect(RW / 2 + 12, -18, 10, 36);
      if (LOGO.complete && LOGO.naturalWidth) { const lw = RW * .78, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.drawImage(LOGO, -lw / 2, -lh / 2, lw, lh); } X.restore(); }
    if (!DB.noDecos) for (const o of decos) if (Math.abs(o.x - camX) < VR && Math.abs(o.y - camY) < VR) drawDeco(o);
    if (!DB.noCarts) { for (const b of AI) drawCart(b.x, b.y, b.a, COLORS[b.k]);
    drawCart(P.x, P.y, P.a, COLORS[0]); }
    X.restore();
    // a little "YOU" arrow and the minimap
    if (!DB.noMini) drawMini();
    if (state === 'count') { const n = Math.ceil(cd); big(n > 0 ? String(n) : 'Go!'); }
    else if (state === 'race' && raceT < 1.1 && cd <= 0) big('Go!', 1 - raceT);
    if (DB.noText) {} else if (state === 'race' && P.wrong > .9) banner('Wrong way: turn around');
    else if (state === 'race' && P.off > RW / 2 + 60) banner('Back to the cart path');
  }
  function big(s, alpha = 1) { X.save(); X.globalAlpha = Math.max(0, Math.min(1, alpha)); X.font = `400 ${Math.round(Math.min(W, H) * .22)}px Gilda, Georgia, serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineWidth = 10; X.strokeStyle = 'rgba(13,21,23,.55)'; X.strokeText(s, W / 2, H * .36); X.fillStyle = '#fff'; X.fillText(s, W / 2, H * .36); X.restore(); }
  function banner(s) { X.save(); X.font = '800 17px Manrope, system-ui, sans-serif'; const w = X.measureText(s).width + 34; X.fillStyle = 'rgba(13,21,23,.86)'; rr(W / 2 - w / 2, 16, w, 40, 20); X.fill(); X.fillStyle = '#fff'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(s, W / 2, 36); X.restore(); }
  function drawMini() {
    const [x0, y0, x1, y1] = T.box, ms = Math.min(W * .26, 150), sc = ms / Math.max(x1 - x0, y1 - y0), ox = W - ms - 12, oy = 12, mh = (y1 - y0) * sc;
    X.save(); X.fillStyle = '#ffffff'; rr(ox - 8, oy - 8, ms + 16, mh + 16, 12); X.fill(); X.translate(ox - x0 * sc, oy - y0 * sc); X.scale(sc, sc);
    X.lineWidth = 7 / sc; X.strokeStyle = '#5d6569'; X.stroke(road);
    const dot = (x, y, c, r) => { X.fillStyle = c; X.beginPath(); X.arc(x, y, r / sc, 0, TAU); X.fill(); };
    for (const b of AI) { dot(b.x, b.y, '#0d1517', 5.2); dot(b.x, b.y, COLORS[b.k].body, 4); } X.lineWidth = 2 / sc; X.strokeStyle = '#fff'; dot(P.x, P.y, '#017785', 6); X.beginPath(); X.arc(P.x, P.y, 6 / sc, 0, TAU); X.stroke();
    X.restore();
  }
  // ---- simulation
  const prog = c => c.lap * N + c.idx;
  function stepPlayer(dt) {
    const steerIn = Math.max(-1, Math.min(1, (input.r ? 1 : 0) - (input.l ? 1 : 0) + input.dragSteer));
    P.steer += (steerIn - P.steer) * Math.min(1, dt * 12);
    const [gi, gd] = nearest(T, P.x, P.y);
    let [li] = nearest(T, P.x, P.y, P.idx, 40); P.off = gd;
    const cap = gd < RW / 2 + 8 ? PHYS.max : gd < RW / 2 + 150 ? PHYS.offMax : PHYS.sandMax;
    if (input.b) P.v = Math.max(0, P.v - PHYS.brake * dt); else P.v = Math.min(cap, P.v + PHYS.accel * dt);
    if (P.v > cap) P.v = Math.max(cap, P.v - 900 * dt);
    if (P.bump > 0) P.bump -= dt;
    const turn = PHYS.turn * Math.min(1, P.v / 140) * (input.b ? 1.25 : 1);
    P.a += P.steer * turn * dt; P.x += Math.cos(P.a) * P.v * dt; P.y += Math.sin(P.a) * P.v * dt;
    // progress (only by small steps along the road, so cutting across never counts)
    if (gi !== li && Math.abs(angDiff(gi * TAU / N, P.idx * TAU / N)) < 46 * TAU / N) li = gi;
    const d = li - P.idx; let moved = d; if (d > N / 2) moved = d - N; if (d < -N / 2) moved = d + N;
    if (P.idx > N * .8 && li < N * .2) P.lap++; else if (P.idx < N * .2 && li > N * .8) P.lap--;
    P.idx = li;
    const fwd = Math.cos(angDiff(P.a, T.ang[li])); if (P.v > 60 && fwd < -.2) P.wrong += dt; else P.wrong = Math.max(0, P.wrong - dt * 2);
    for (const b of AI) { const dx = P.x - b.x, dy = P.y - b.y, dd = Math.hypot(dx, dy); if (dd < 30 && dd > .01) { const push = (30 - dd); P.x += dx / dd * push; P.y += dy / dd * push; if (P.bump <= 0) { P.v *= .82; P.bump = .3; } } }
    if (P.lap >= LAPS && !P.finished) { P.finished = true; finishT = raceT; place = 1 + AI.filter(b => b.finished).length; end(); }
  }
  function stepAI(b, dt) {
    if (b.finished && state === 'over') { b.v *= Math.pow(.3, dt); }
    const i = ((Math.floor(b.s / T.step) % N) + N) % N, tv = PHYS.max * b.skill * T.fast[i] * (state === 'race' && raceT < 1.5 ? .75 + raceT / 6 : 1);
    b.v += Math.max(-600 * dt, Math.min(PHYS.accel * .85 * dt, tv - b.v)); b.s += b.v * dt;
    b.wob += dt * .5; const lane = b.lane * (.55 + .45 * Math.cos(b.wob)) ; const j = ((Math.floor(b.s / T.step) % N) + N) % N, j2 = (j + 1) % N, f = (b.s / T.step) - Math.floor(b.s / T.step);
    const cx = T.xs[j] + (T.xs[j2] - T.xs[j]) * f, cy = T.ys[j] + (T.ys[j2] - T.ys[j]) * f, [nx, ny] = nrm(j);
    const nxp = cx + nx * lane, nyp = cy + ny * lane; if (dt > 0 && Math.hypot(nxp - b.x, nyp - b.y) > .5) b.a = Math.atan2(nyp - b.y, nxp - b.x); b.x = nxp; b.y = nyp;
    if (!b.finished && b.s >= LAPS * T.len) { b.finished = true; b.finT = raceT; if (!P.finished && state === 'race' && AI.filter(o => o.finished).length === 1) lostTo = b; }
  }
  let lostTo = null;
  function placeNow() { const me = P.finished ? 1e12 - place : prog(P) * T.step; return 1 + AI.filter(b => (b.finished ? 1e12 - 1 - AI.filter(o => o.finished && o.finT < b.finT).length : b.s) > me).length; }
  const ORD = n => n + (n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th');
  let hudLast = '';
  function hud() { const lap = Math.max(1, Math.min(LAPS, P.lap + 1)), pos = trial ? '' : ORD(P.finished ? place : placeNow()), tm = fmtT(P.finished ? finishT : raceT), key = lap + pos + tm; if (key === hudLast) return; hudLast = key;
    stage.querySelector('#rlLap').textContent = lap + '/' + LAPS; if (!trial) stage.querySelector('#rlPos').textContent = pos + '/4'; stage.querySelector('#rlTime').textContent = tm; }
  function update(dt, dtr) {
    if (state === 'count') { cd -= dtr; if (cd <= 0) { state = 'race'; raceT = 0; ctx.status(trial ? `Beat ${fmtT(target)} over ${LAPS} laps.` : `Finish 1st after ${LAPS} laps to win.`); } }
    else if (state === 'race') { raceT += dt; stepPlayer(dt); for (const b of AI) stepAI(b, dt);
      if (!trial && lostTo && !P.finished) { state = 'over'; loseRace(); } }
    else if (state === 'over') { raceT += dt; for (const b of AI) stepAI(b, dt); P.v *= Math.pow(.25, dt); P.x += Math.cos(P.a) * P.v * dt; P.y += Math.sin(P.a) * P.v * dt; }
    camA += angDiff(P.a, camA) * Math.min(1, dt * 5); camX += (P.x - camX) * Math.min(1, dt * 14); camY += (P.y - camY) * Math.min(1, dt * 14);
  }
  function loop(t) {
    raf = 0; if (done || paused) return; const dtr = lastT ? (t - lastT) / 1000 : 1 / 60; lastT = t; const dt = Math.min(1 / 30, dtr);
    fps.frames++; if (fps.last) { const gap = t - fps.last; fps.worst = Math.max(fps.worst, gap); if (gap > 25) fps.slow++; } fps.last = t; fps.n++; fps.t += dtr; if (fps.t >= 1) { stage._rally.fps = Math.round(fps.n / fps.t); fps.n = 0; fps.t = 0; }
    const c0 = performance.now(); if (!stage._rally.sim) update(dt, dtr); const c1 = performance.now(); if (state !== 'ready') hud(); const c2 = performance.now(); draw(); const c = performance.now() - c0; fps.up = (fps.up || 0) * .95 + (c1 - c0) * .05; fps.hd = (fps.hd || 0) * .95 + (c2 - c1) * .05; fps.dr = (fps.dr || 0) * .95 + (performance.now() - c2) * .05; fps.cost = fps.cost ? fps.cost * .95 + c * .05 : c; fps.maxCost = Math.max(fps.maxCost || 0, c);
    if (!done) raf = requestAnimationFrame(loop);
  }
  function card(title, text) { OV.innerHTML = `<div class="rl-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><h3>${title}</h3><p>${text}</p></div>`; OV.style.display = ''; }
  function end() {
    state = 'over'; hud();
    if (trial) { const ok = finishT <= target; if (!best0 || finishT < best0) localStorage.setItem(bestKey, finishT.toFixed(2));
      if (ok) { card('New lap record!', `${fmtT(finishT)} on ${DEF.name}. Target was ${fmtT(target)}.`); ctx.status(`Time Trial done in ${fmtT(finishT)}.`); setTimeout(() => !destroyed && ctx.win({ text: `You drove ${DEF.name} in ${fmtT(finishT)}, beating the ${fmtT(target)} target!`, score: Math.round(10000 / finishT) }), 1100); }
      else { card('Just a little slow', `${fmtT(finishT)}. The target is ${fmtT(target)}.`); ctx.status(`${fmtT(finishT)}: ${(finishT - target).toFixed(1)}s over the target.`); setTimeout(() => !destroyed && ctx.lose({ title: 'Just a little slow', text: `You finished in ${fmtT(finishT)}. Beat ${fmtT(target)} to win. Brake a little before the tight turns.` }), 1100); }
      return; }
    if (place === 1) { card('1st place!', `You won the ${DEF.name} rally in ${fmtT(finishT)}.`); ctx.status(`1st place in ${fmtT(finishT)}!`); setTimeout(() => !destroyed && ctx.win({ text: `You beat Relaxtay 1, 2 and 3 around ${DEF.name} in ${fmtT(finishT)}!`, score: Math.round(10000 / finishT) }), 1100); }
    else loseRace();
  }
  let lostShown = false;
  function loseRace() { if (lostShown) return; lostShown = true; state = 'over'; const w = lostTo || AI.filter(b => b.finished).sort((a, b) => a.finT - b.finT)[0]; const nm = w ? COLORS[w.k].name : 'Relaxtay';
    card(`${nm} won`, `${nm} crossed the line first. Try again, and brake just before the tight turns.`); ctx.status(`${nm} won the race.`);
    setTimeout(() => !destroyed && ctx.lose({ title: `${nm} won`, text: `${nm} finished ${LAPS} laps first on ${DEF.name}. Steer early, brake a little before the tight turns, and stay on the cart path.` }), 1200); }
  function start() { if (state !== 'ready') return; fitBox(true); OV.style.display = 'none'; state = 'count'; cd = 3; lastT = 0; ctx.status('Get ready…'); raf = raf || requestAnimationFrame(loop); }
  stage.querySelector('#rlGo').addEventListener('click', start);
  // ---- controls: hold the big buttons (first touch, no delay), or drag on the course
  const K = stage.querySelector('#rlK'), held = new Map();
  const setK = () => { input.l = input.r = input.b = false; for (const k of held.values()) input[k] = true; K.querySelectorAll('button').forEach(b => b.classList.toggle('on', !!input[b.dataset.k])); };
  K.addEventListener('pointerdown', e => { const bt = e.target.closest('button[data-k]'); if (!bt) return; e.preventDefault(); held.set(e.pointerId, bt.dataset.k); try { bt.releasePointerCapture && bt.releasePointerCapture(e.pointerId); } catch (_) { } setK(); if (state === 'ready') start(); });
  const upK = e => { if (held.delete(e.pointerId)) setK(); };
  K.addEventListener('pointerup', upK); K.addEventListener('pointercancel', upK); K.addEventListener('pointerleave', upK);
  K.addEventListener('pointerover', e => { if (e.buttons && held.has(e.pointerId)) { const bt = e.target.closest('button[data-k]'); if (bt) { held.set(e.pointerId, bt.dataset.k); setK(); } } });
  K.addEventListener('contextmenu', e => e.preventDefault());
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('.rl-card')) return; e.preventDefault(); input.drag = { id: e.pointerId, x: e.clientX }; try { BOX.setPointerCapture(e.pointerId); } catch (_) { } });
  BOX.addEventListener('pointermove', e => { if (!input.drag || e.pointerId !== input.drag.id) return; input.dragSteer = Math.max(-1, Math.min(1, (e.clientX - input.drag.x) / Math.max(50, W * .12))); });
  const upD = e => { if (input.drag && e.pointerId === input.drag.id) { input.drag = null; input.dragSteer = 0; } };
  BOX.addEventListener('pointerup', upD); BOX.addEventListener('pointercancel', upD);
  BOX.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); K.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
  const KEYS = { ArrowLeft: 'l', a: 'l', A: 'l', ArrowRight: 'r', d: 'r', D: 'r', ArrowDown: 'b', s: 'b', S: 'b', ' ': 'b' };
  const kd = e => { const k = KEYS[e.key]; if (!k) { if ((e.key === 'Enter') && state === 'ready') start(); return; } e.preventDefault(); held.set('key' + k, k); setK(); if (state === 'ready') start(); };
  const ku = e => { const k = KEYS[e.key]; if (k && held.delete('key' + k)) setK(); };
  document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
  const vis = () => { if (document.hidden && (state === 'race' || state === 'count')) { paused = true; held.clear(); setK(); card('Paused', 'Tap to keep racing.'); OV.querySelector('.rl-card').insertAdjacentHTML('beforeend', '<button class="rl-go" id="rlRes">Keep racing</button>');
      OV.querySelector('#rlRes').addEventListener('click', () => { paused = false; OV.style.display = 'none'; lastT = 0; raf = raf || requestAnimationFrame(loop); }); } };
  document.addEventListener('visibilitychange', vis);
  let destroyed = false;
  ctx.status(trial ? `Time Trial: beat ${fmtT(target)} over ${LAPS} laps.` : `Race Relaxtay 1, 2 and 3 for ${LAPS} laps. Tap Start race.`);
  stage._rally = { T, P, AI, input, get state() { return state; }, get raceT() { return raceT; }, get place() { return place; }, fps: 0, fpsStats: fps, target, LAPS, start, placeNow, update, draw, size, get lostTo() { return lostTo; } };
  LOGO.onload = draw; fitBox(false); size(); const onRz = () => fitBox(false); window.addEventListener('resize', onRz); raf = requestAnimationFrame(t => { lastT = 0; raf = 0; draw(); });
  return { destroy() { destroyed = true; done = true; cancelAnimationFrame(raf); if (RO) RO.disconnect(); document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); document.removeEventListener('visibilitychange', vis); window.removeEventListener('resize', onRz); } };
}

function __rpSafeB() { /* fitscreen-20261108 */ try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }

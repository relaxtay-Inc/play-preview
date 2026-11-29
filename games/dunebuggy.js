// Dune Buggy Climb: drive a dune buggy over the desert hills to the finish flag (Nov 8 2026, newracing-dunebuggy).
// Hold Gas to drive, Brake to slow down (or back up). In the air, Gas tips the nose up and Brake tips it down.
// Land on your wheels: if the buggy flips onto its roof, the run is over. Grab coins on the way, and fuel cans so you don't run dry.
export const TRACKS = {
  easy: { name: 'Desert Dunes', len: 640, slope: .36, amp: 70, rough: .5, fuel: 60, cans: 3, seed: 11 },
  medium: { name: 'Sunlit Sandscape', len: 900, slope: .62, amp: 120, rough: .8, fuel: 42, cans: 4, seed: 23 },
  hard: { name: 'Mirage Peak Manor', len: 1150, slope: .86, amp: 170, rough: 1.15, fuel: 36, cans: 5, seed: 37, jumps: true },
};
export const PHYS = { g: 1050, r: 17, L: 74, drive: 900, top: 540, brake: 1500, rev: 160, tiltG: 5, tiltA: 11, spinDamp: 1.6, PPM: 20 };
const TAU = Math.PI * 2;
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
// the ground: a height every STEP units, made from a smoothed random slope that never gets steeper than the track allows
export function buildGround(D) {
  const STEP = 10, total = D.len * PHYS.PPM + 1400, N = Math.ceil(total / STEP), H = new Float32Array(N), R = rng(D.seed);
  let y = 0, s = 0, ts = 0, seg = 0;
  for (let i = 0; i < N; i++) { const x = i * STEP;
    if (x < 420 || x > D.len * PHYS.PPM - 60) ts = 0;           // flat start and a flat finish
    else if (--seg <= 0) { seg = 12 + Math.floor(R() * 26); ts = (R() * 2 - 1) * D.slope; if (Math.abs(y) > D.amp * 2.2) ts = -Math.sign(y) * Math.abs(ts) * .9; }
    s += (ts - s) * (.06 + .05 * D.rough); s = Math.max(-D.slope, Math.min(D.slope, s));
    y += s * STEP; H[i] = y; }
  // small bumps on the harder tracks (the buggy bounces over them)
  for (let i = 0; i < N; i++) { const x = i * STEP; if (x < 600 || x > D.len * PHYS.PPM - 200) continue; H[i] += Math.sin(x / 37) * 3 * D.rough + Math.sin(x / 13) * 1.2 * D.rough; }
  if (D.jumps) for (let k = 0; k < 4; k++) { const c = Math.floor((1400 + k * (D.len * PHYS.PPM - 2400) / 3) / STEP); for (let j = -14; j <= 4; j++) { const i = c + j; if (i < 0 || i >= N) continue; H[i] -= j <= 0 ? (14 + j) * 2.6 : (4 - j) * 9; } }
  return { STEP, N, H, end: D.len * PHYS.PPM };
}
export function groundAt(G, x) { const f = x / G.STEP, i = Math.max(0, Math.min(G.N - 2, Math.floor(f))), t = Math.max(0, Math.min(1, f - i)); return G.H[i] * (1 - t) + G.H[i + 1] * t; }
export function slopeAt(G, x) { const i = Math.max(0, Math.min(G.N - 2, Math.floor(x / G.STEP))); return (G.H[i + 1] - G.H[i]) / G.STEP; }
// the buggy: two wheels held a fixed distance apart (Verlet); the body sits on them. Pure, so it can be tested on its own.
export function createCar(G, x0 = 160) {
  const r = PHYS.r, L = PHYS.L;
  const mk = x => { const y = groundAt(G, x) - r - .5; return { x, y, px: x, py: y, rot: 0, on: false }; };
  const Wr = mk(x0), Wf = mk(x0 + L);
  const gdist = (x, y) => { const h = groundAt(G, x), s = slopeAt(G, x); return (h - y) / Math.sqrt(1 + s * s); };
  const body = () => { const dx = Wf.x - Wr.x, dy = Wf.y - Wr.y, l = Math.hypot(dx, dy) || 1, a = Math.atan2(dy, dx), mx = (Wr.x + Wf.x) / 2, my = (Wr.y + Wf.y) / 2; return { a, mx, my, ux: dy / l, uy: -dx / l }; };
  function step(dt, gas, brk) {
    for (const w of [Wr, Wf]) { const vx = (w.x - w.px), vy = (w.y - w.py); w.px = w.x; w.py = w.y; w.x += vx; w.y += vy + PHYS.g * dt * dt; }
    // spin: Gas leans the buggy back (nose up), Brake leans it forward; much stronger in the air. Spin is damped so it stays controllable.
    { const B = body(), anyOn = Wr.on || Wf.on, px = -Math.sin(B.a), py = Math.cos(B.a);
      const om = (((Wf.x - Wf.px) - (Wr.x - Wr.px)) * px + ((Wf.y - Wf.py) - (Wr.y - Wr.py)) * py) / L / dt;   // spin rate, rad/s (+ = nose down)
      const tq = (gas ? -1 : 0) + (brk ? 1 : 0), alpha = tq * (anyOn ? PHYS.tiltG : PHYS.tiltA) - om * (anyOn ? .8 : PHYS.spinDamp);
      const k = alpha * L / 2 * dt * dt; Wr.x -= px * k; Wr.y -= py * k; Wf.x += px * k; Wf.y += py * k; }
    for (let it = 0; it < 3; it++) {
      { const dx = Wf.x - Wr.x, dy = Wf.y - Wr.y, l = Math.hypot(dx, dy) || 1, d = (l - L) / l * .5; Wr.x += dx * d; Wr.y += dy * d; Wf.x -= dx * d; Wf.y -= dy * d; }
      for (const w of [Wr, Wf]) { const s = slopeAt(G, w.x), n = Math.sqrt(1 + s * s), nx = s / n, ny = -1 / n, dist = gdist(w.x, w.y);
        if (dist < r) { const pen = r - dist; w.x += nx * pen; w.y += ny * pen; w.on = true; } else if (it === 0) w.on = dist < r + 1.5; }
    }
    for (const w of [Wr, Wf]) { if (!w.on) continue; const s = slopeAt(G, w.x), n = Math.sqrt(1 + s * s), tx = 1 / n, ty = s / n, nx = s / n, ny = -1 / n;
      let vx = (w.x - w.px) / dt, vy = (w.y - w.py) / dt; const vn = vx * nx + vy * ny; if (vn < 0) { vx -= vn * nx * .7; vy -= vn * ny * .7; }   // soak up most of a hard landing
      const vt = vx * tx + vy * ty, acc = (w === Wr ? 1.1 : .9) * PHYS.drive * dt; let want;
      if (gas) want = vt < PHYS.top ? Math.min(PHYS.top, vt + acc) : vt; else if (brk) want = vt > 0 ? Math.max(0, vt - PHYS.brake * dt) : Math.max(-PHYS.rev, vt - acc * .35); else want = vt - Math.sign(vt) * Math.min(Math.abs(vt), 40 * dt);
      const dv = want - vt; vx += dv * tx; vy += dv * ty; w.px = w.x - vx * dt; w.py = w.y - vy * dt; w.rot += vt * dt / r; }
    for (const w of [Wr, Wf]) if (!w.on) w.rot += (gas ? 30 : 6) * dt;
  }
  // crashed = the roll cage or the top of the body touches the ground
  function crashed() { const B = body(); const pts = [[34, 0], [26, -26], [26, 22], [8, -48], [8, 46]];
    for (const [u, f] of pts) { const x = B.mx + B.ux * u + Math.cos(B.a) * f, y = B.my + B.uy * u + Math.sin(B.a) * f; if (gdist(x, y) < 1) return true; } return false; }
  const speed = () => Math.hypot(Wr.x - Wr.px, Wr.y - Wr.py);
  return { Wr, Wf, body, step, gdist, crashed, speed };
}
export function mount(stage, ctx) {
  const V = ctx.variant || {}, D = { ...(TRACKS[V.track || 'easy'] || TRACKS.easy), ...(V.len ? { len: V.len } : {}) };
  const G = buildGround(D), END = G.end, R = rng(D.seed * 7 + 3), bestKey = 'rp:dunebuggy:best:' + (V.id || 'easy');
  stage.innerHTML = `<style>
  .db-wrap{display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none}
  .db-hud{display:flex;gap:8px}.db-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .db-hud b{font-size:18px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.db-hud small{font-weight:700;color:var(--muted);font-size:12px}
  .db-hud .fu{align-items:center}.db-hud .fu span{flex:1;height:10px;border-radius:5px;background:#d5dcdd;overflow:hidden;min-width:30px}.db-hud .fu span i{display:block;height:100%;width:100%;background:var(--brand);border-radius:5px;transition:width .2s}
  .db-hud .fu.low span i{background:#c62828}
  .db-box{position:relative;width:100%;height:clamp(300px,calc(100vh - 420px),980px);height:clamp(300px,calc(100svh - 420px),980px);border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#eef7f8;touch-action:none}
  .db-c{display:block;width:100%;height:100%;touch-action:none}
  .db-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(255,255,255,.35)}
  .db-card{background:#fff;border-radius:22px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(13,21,23,.22);text-align:center;width:min(92%,420px)}
  .db-card img{width:min(62%,220px);height:auto;display:block;margin:0 auto 10px}
  .db-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:4px 0 6px}.db-card p{margin:0 0 14px;color:var(--ink2);font-size:15px;line-height:1.4}
  .db-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .db-go:active{background:var(--brand-d)}
  .db-ctl{display:grid;grid-template-columns:1fr 1fr;gap:10px;touch-action:none}
  .db-ctl button{min-height:84px;border:0;border-radius:18px;font:800 19px Manrope,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;gap:10px;touch-action:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}
  .db-ctl button svg{width:34px;height:34px;pointer-events:none}.db-ctl button span{pointer-events:none}
  .db-ctl .br{background:#e9eded;color:#0d1517;box-shadow:0 3px 0 #c9d1d2}.db-ctl .br.on{background:#0d1517;color:#fff;box-shadow:0 1px 0 #000;transform:translateY(2px)}
  .db-ctl .gs{background:var(--t100);color:var(--brand-dd);box-shadow:0 3px 0 var(--t200)}.db-ctl .gs.on{background:var(--brand);color:#fff;box-shadow:0 1px 0 var(--brand-dd);transform:translateY(2px)}
  @media (max-width:600px){.db-ctl button{min-height:70px;font-size:16px}.db-hud b{font-size:16px}.db-hud div{padding:5px 8px}.db-box{height:clamp(280px,calc(100svh - 400px),900px)}}
  </style><div class="db-wrap"><div class="db-hud"><div><b id="dbD">0</b><small>/ ${D.len} m</small></div><div><b id="dbC">0</b><small>coins</small></div><div class="fu" id="dbFu"><small>Fuel</small><span><i id="dbF"></i></span></div></div>
  <div class="db-box" id="dbBox"><canvas class="db-c" id="dbC2" aria-label="The desert track. Hold the right side for gas, the left side to brake."></canvas>
  <div class="db-ov" id="dbO"><div class="db-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><h3>${D.name}</h3><p>Drive ${D.len} m over the dunes to the finish flag. Hold Gas to go and Brake to slow down. In the air, Gas tips the nose up and Brake tips it down. Land on your wheels, and pick up fuel cans on the way.</p><button class="db-go" id="dbGo">Start</button></div></div></div>
  <div class="db-ctl" id="dbK"><button class="br" data-k="b" aria-label="Brake"><svg viewBox="0 0 24 24"><path d="M15 4L7 12l8 8" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Brake</span></button><button class="gs" data-k="g" aria-label="Gas"><span>Gas</span><svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div></div>`;
  const C = stage.querySelector('#dbC2'), X = C.getContext('2d'), OV = stage.querySelector('#dbO'), BOX = stage.querySelector('#dbBox');
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo.png';
  // ---- things along the track
  const coins = [], cans = [], decor = [], houses = [];
  for (let x = 700; x < END - 200; x += 70 + R() * 160) { const n = R() < .5 ? 3 : 1; for (let k = 0; k < n; k++) coins.push({ x: x + k * 44, got: false }); x += n * 44; }
  for (let k = 0; k < D.cans; k++) cans.push({ x: (k + .8) / (D.cans + .4) * END * .96, got: false });
  const HN = ['Desert Dunes', 'Sunlit Sandscape', 'Mirage Peak Manor', 'Golden Sands Villa', 'Desert Oasis', 'Casa Golden Retreat', 'Sunny Haven Retreat'];
  for (let x = -200, k = 0; x < END + 1400; x += 900 + R() * 900, k++) houses.push({ x, w: 120 + R() * 90, h: 60 + R() * 40, name: k % 3 === 1 ? HN[(k + D.seed) % HN.length] : '', pool: R() < .6 });
  for (let x = 300; x < END + 800; x += 160 + R() * 420) decor.push({ x, kind: R() < .55 ? 'cactus' : R() < .6 ? 'rock' : 'palm', s: .8 + R() * .5 });
  const CAR = createCar(G), { Wr, Wf, body, gdist } = CAR, r = PHYS.r, L = PHYS.L;
  const S = { state: 'ready', t: 0, coins: 0, fuel: 1, fuelT: D.fuel, best: 0, air: 0, crash: false, stopT: 0, msg: '', msgT: 0, flips: 0, maxX: 0 };
  const input = { g: false, b: false };
  let W = 0, H = 0, dpr = 1, Z = 1, camX = 0, camY = 0;
  function size() { const rc = C.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, rc.width); H = Math.max(200, rc.height); C.width = Math.round(W * dpr); C.height = Math.round(H * dpr); Z = Math.max(.5, Math.min(1.4, Math.max(W / 720, H / 700))); camX = Wr.x + W / Z * .18; camY = groundAt(G, Wr.x); draw(); }
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(C);
  function fitBox(scrollNow) { const top = document.querySelector('.top'), tab = document.querySelector('.tabbar'), topH = top ? top.getBoundingClientRect().height : 0,
      tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, wrap = BOX.parentElement, hudH = wrap.firstElementChild.getBoundingClientRect().height,
      ctlH = wrap.lastElementChild.getBoundingClientRect().height, vh = window.innerHeight, STE = document.getElementById('status'), stOff = STE ? Math.max(0, Math.min(80, wrap.getBoundingClientRect().top - STE.getBoundingClientRect().top)) : 0, fixed = stOff + hudH + ctlH + 20 + 14;
    const avail = vh - topH - tabH - fixed, natural = vh - Math.max(tabH, __rpSafeB()) - (wrap.getBoundingClientRect().top + window.scrollY) - fixed + stOff, cap = Math.min(980, BOX.getBoundingClientRect().width * 1.25);
    const h = Math.max(240, Math.min(cap, natural)); BOX.style.height = Math.round(h) + 'px';
    if (scrollNow) { const wt = wrap.getBoundingClientRect().top; if (wt + fixed + h > vh - tabH + 2 || wt - stOff < topH) window.scrollTo({ top: Math.max(0, window.scrollY + wt - stOff - topH - 6), behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' }); } }
  function step(dt) { const gas = input.g && S.fuelT > 0; CAR.step(dt, gas, input.b); if (gas) S.fuelT = Math.max(0, S.fuelT - dt); }
  function update(dt) {
    if (S.state === 'count') { S.cd -= dt; if (S.cd <= 0) { S.state = 'run'; S.t = 0; ctx.status(`Drive ${D.len} m to the flag. Land on your wheels!`); } return; }
    if (S.state !== 'run') return;
    S.t += dt; S.msgT = Math.max(0, S.msgT - dt);
    const n = 4; for (let k = 0; k < n; k++) step(dt / n);
    S.fuel = S.fuelT / D.fuel;
    const B = body(); S.maxX = Math.max(S.maxX, B.mx);
    S.air = Wr.on || Wf.on ? 0 : S.air + dt;
    // crash: the roll cage touches the ground
    if (CAR.crashed()) return end(false, 'flip');
    // pick-ups
    for (const c of coins) if (!c.got && Math.abs(c.x - B.mx) < 34 && Math.abs(groundAt(G, c.x) - 48 - B.my) < 56) { c.got = true; S.coins++; }
    for (const c of cans) if (!c.got && Math.abs(c.x - B.mx) < 40 && Math.abs(groundAt(G, c.x) - 26 - B.my) < 60) { c.got = true; S.fuelT = D.fuel; say('Fuel full!'); }
    if (S.fuelT <= 0) { const v = CAR.speed() / (dt / 4); S.stopT = v < 25 ? S.stopT + dt : 0; if (S.stopT > 1.6) return end(false, 'fuel'); if (!S.saidFuel) { S.saidFuel = 1; say('Out of fuel!', true); } }
    if (B.mx >= END) return end(true);
    if (B.mx < -100) { Wr.x += 200; Wf.x += 200; Wr.px += 200; Wf.px += 200; }
    // camera: a little ahead of the buggy
    const vx = (Wr.x - Wr.px) / (dt / 4); camX += (B.mx + Math.max(-60, Math.min(220, vx * .35)) + W / Z * .08 - camX) * Math.min(1, dt * 3.5); camY += (B.my - camY) * Math.min(1, dt * 4);
  }
  let msg = '', msgBad = false; const say = (m, bad) => { msg = m; msgBad = !!bad; S.msgT = 1.6; };
  // ---- drawing
  function rr(x, y, w, h, q) { X.beginPath(); X.moveTo(x + q, y); X.arcTo(x + w, y, x + w, y + h, q); X.arcTo(x + w, y + h, x, y + h, q); X.arcTo(x, y + h, x, y, q); X.arcTo(x, y, x + w, y, q); X.closePath(); }
  const sxw = x => (x - camX) * Z + W * .42, syw = y => (y - camY) * Z + H * .6;
  function draw() {
    if (!W) return; X.setTransform(dpr, 0, 0, dpr, 0, 0);
    const sk = X.createLinearGradient(0, 0, 0, H); sk.addColorStop(0, '#ffffff'); sk.addColorStop(1, '#d9eef0'); X.fillStyle = sk; X.fillRect(0, 0, W, H);
    // sun
    X.fillStyle = '#ffffff'; X.beginPath(); X.arc(W * .8, H * .16, Math.min(W, H) * .07, 0, TAU); X.fill(); X.strokeStyle = 'rgba(1,119,133,.35)'; X.lineWidth = 4; X.stroke(); X.fillStyle = 'rgba(1,119,133,.08)'; X.beginPath(); X.arc(W * .8, H * .16, Math.min(W, H) * .1, 0, TAU); X.fill();
    // far dunes and houses (they move slower: parallax)
    farLayer(.25, '#dcedef', 90, 0); housesLayer(.45); farLayer(.5, '#cfe7ea', 60, 1.7);
    // the ground
    const x0 = camX - W * .42 / Z - 40, x1 = camX + W * .58 / Z + 40;
    X.beginPath(); X.moveTo(sxw(x0), H + 10); for (let x = x0; x <= x1; x += 8) X.lineTo(sxw(x), syw(groundAt(G, x))); X.lineTo(sxw(x1), H + 10); X.closePath();
    X.fillStyle = '#e5e1d8'; X.fill();
    X.save(); X.clip(); X.fillStyle = 'rgba(13,21,23,.05)'; for (let x = Math.floor(x0 / 60) * 60; x < x1; x += 60) for (let k = 1; k < 6; k++) { const yy = groundAt(G, x) + k * 34 + ((x / 60 + k) % 3) * 6; X.beginPath(); X.arc(sxw(x + (k * 23) % 50), syw(yy), 2.4 * Z, 0, TAU); X.fill(); } X.restore();
    X.strokeStyle = '#bfb8aa'; X.lineWidth = 5 * Z; X.lineJoin = 'round'; X.beginPath(); for (let x = x0; x <= x1; x += 8) { const sx = sxw(x), sy = syw(groundAt(G, x)); x === x0 ? X.moveTo(sx, sy) : X.lineTo(sx, sy); } X.stroke();
    for (const d of decor) if (d.x > x0 - 60 && d.x < x1 + 60) drawDecor(d);
    // start board with the logo, distance posts, finish arch
    { const x = 60, gy = groundAt(G, x); if (sxw(x) > -200 && sxw(x) < W + 200) { X.fillStyle = '#0d1517'; X.fillRect(sxw(x) - 3 * Z, syw(gy - 120), 6 * Z, 120 * Z); X.fillStyle = '#fff'; rr(sxw(x) - 90 * Z, syw(gy - 170), 180 * Z, 64 * Z, 10 * Z); X.fill(); X.strokeStyle = '#0d1517'; X.lineWidth = 2; X.stroke();
      if (LOGO.complete && LOGO.naturalWidth) { const lw = 150 * Z, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.drawImage(LOGO, sxw(x) - lw / 2, syw(gy - 138) - lh / 2, lw, lh); } } }
    for (let m = 100; m < D.len; m += 100) { const x = m * PHYS.PPM; if (x < x0 || x > x1) continue; const gy = groundAt(G, x); X.fillStyle = '#fff'; rr(sxw(x) - 22 * Z, syw(gy - 64), 44 * Z, 24 * Z, 6 * Z); X.fill(); X.strokeStyle = '#0d1517'; X.lineWidth = 1.5; X.stroke(); X.fillStyle = '#0d1517'; X.fillRect(sxw(x) - 1.5 * Z, syw(gy - 40), 3 * Z, 40 * Z); X.font = `800 ${Math.round(12 * Z)}px Manrope, system-ui, sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(m + ' m', sxw(x), syw(gy - 52)); }
    { const x = END, gy = groundAt(G, x); if (x > x0 - 200 && x < x1 + 200) { const sq = 12 * Z; for (const side of [-70, 70]) { X.fillStyle = '#0d1517'; X.fillRect(sxw(x + side) - 4 * Z, syw(gy - 170), 8 * Z, 170 * Z); }
      for (let r2 = 0; r2 < 3; r2++) for (let k = 0; k < Math.ceil(148 * Z / sq); k++) { X.fillStyle = (r2 + k) % 2 ? '#0d1517' : '#fff'; X.fillRect(sxw(x - 70) + k * sq, syw(gy - 176) + r2 * sq, sq, sq); }
      X.fillStyle = '#017785'; rr(sxw(x) - 50 * Z, syw(gy - 214), 100 * Z, 30 * Z, 8 * Z); X.fill(); X.fillStyle = '#fff'; X.font = `800 ${Math.round(15 * Z)}px Manrope, system-ui, sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('FINISH', sxw(x), syw(gy - 199)); } }
    // coins and fuel
    const tt = S.t;
    for (const c of coins) { if (c.got || c.x < x0 || c.x > x1) continue; const cx = sxw(c.x), cy = syw(groundAt(G, c.x) - 48 + Math.sin(tt * 3 + c.x) * 3), rx = 12 * Z * Math.abs(Math.cos(tt * 2.4 + c.x * .01)) + 2;
      X.fillStyle = '#017785'; X.beginPath(); X.ellipse(cx, cy, rx, 12 * Z, 0, 0, TAU); X.fill(); X.strokeStyle = '#fff'; X.lineWidth = 2.2 * Z; X.beginPath(); X.ellipse(cx, cy, rx * .62, 7.4 * Z, 0, 0, TAU); X.stroke(); }
    for (const c of cans) { if (c.got || c.x < x0 || c.x > x1) continue; const cx = sxw(c.x), cy = syw(groundAt(G, c.x) - 26); X.save(); X.translate(cx, cy); X.scale(Z, Z); X.rotate(-.12);
      X.fillStyle = '#0d1517'; rr(-14, -18, 28, 36, 5); X.fill(); X.fillStyle = '#fff'; rr(-9, -10, 18, 20, 3); X.fill(); X.fillStyle = '#017785'; X.font = '800 13px Manrope, system-ui, sans-serif'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('F', 0, 1); X.fillStyle = '#0d1517'; X.fillRect(4, -25, 8, 8); X.restore(); }
    drawBuggy();
    if (S.state === 'count') big(String(Math.max(1, Math.ceil(S.cd)))); else if (S.state === 'run' && S.t < .9) big('Go!', 1 - S.t / .9);
    if (S.msgT > 0 && msg) { X.save(); X.globalAlpha = Math.min(1, S.msgT * 2); X.font = '800 20px Manrope, system-ui, sans-serif'; const w = X.measureText(msg).width + 36; X.fillStyle = msgBad ? 'rgba(13,21,23,.85)' : 'rgba(1,119,133,.92)'; rr(W / 2 - w / 2, 14, w, 44, 22); X.fill(); X.fillStyle = '#fff'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(msg, W / 2, 37); X.restore(); }
    // progress bar along the bottom
    { const p = Math.max(0, Math.min(1, body().mx / END)); X.fillStyle = 'rgba(13,21,23,.12)'; rr(16, H - 18, W - 32, 6, 3); X.fill(); X.fillStyle = '#017785'; rr(16, H - 18, Math.max(6, (W - 32) * p), 6, 3); X.fill(); }
  }
  function farLayer(f, col, amp, ph) { X.fillStyle = col; X.beginPath(); X.moveTo(0, H); const base = H * (f < .4 ? .5 : .62) - (camY - groundAt(G, camX)) * 0;
    for (let x = 0; x <= W + 20; x += 20) { const wx = (x / Z + camX * f) * .9; X.lineTo(x, base + Math.sin(wx / 260 + ph) * amp * .5 * Z + Math.sin(wx / 97 + ph * 2) * amp * .18 * Z); } X.lineTo(W, H); X.closePath(); X.fill(); }
  function housesLayer(f) { const base = H * .56; for (const h of houses) { const x = (h.x - camX * f) * Z * .9 + W * .3; if (x < -300 || x > W + 300) continue; const w = h.w * Z * .8, hh = h.h * Z * .8, y = base + Math.sin((h.x) / 260) * 20 * Z;
      X.fillStyle = '#ffffff'; X.fillRect(x, y - hh, w, hh); X.fillStyle = '#5b676a'; X.fillRect(x - 4 * Z, y - hh - 6 * Z, w + 8 * Z, 7 * Z);
      X.fillStyle = '#0d1517'; for (let k = 0; k < 3; k++) X.fillRect(x + w * (.12 + k * .3), y - hh * .7, w * .16, hh * .32); X.fillStyle = '#017785'; X.fillRect(x + w * .44, y - hh * .32, w * .14, hh * .32);
      if (h.pool) { X.fillStyle = '#7fd0d8'; rr(x + w * .1, y + 2 * Z, w * .8, 9 * Z, 4 * Z); X.fill(); }
      if (h.name) { X.font = `700 ${Math.round(11 * Z)}px Manrope, system-ui, sans-serif`; X.textAlign = 'center'; X.textBaseline = 'bottom'; X.fillStyle = '#01606b'; X.fillText(h.name, x + w / 2, y - hh - 9 * Z); } } }
  function drawDecor(d) { const x = sxw(d.x), y = syw(groundAt(G, d.x) + 4); X.save(); X.translate(x, y); X.scale(Z * d.s, Z * d.s);
    if (d.kind === 'cactus') { X.fillStyle = '#01606b'; rr(-7, -62, 14, 62, 7); X.fill(); rr(-24, -42, 10, 26, 5); X.fill(); rr(-24, -22, 24, 9, 4.5); X.fill(); rr(14, -50, 10, 22, 5); X.fill(); rr(0, -32, 24, 9, 4.5); X.fill(); }
    else if (d.kind === 'palm') { X.strokeStyle = '#5b676a'; X.lineWidth = 6; X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(8, -40, 2, -82); X.stroke(); X.fillStyle = '#01606b'; for (let k = 0; k < 5; k++) { X.save(); X.translate(2, -82); X.rotate(-Math.PI / 2 + (k - 2) * .62); X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(18, -12, 40, 6); X.quadraticCurveTo(18, 2, 0, 0); X.fill(); X.restore(); } }
    else { X.fillStyle = '#9aa4a6'; X.beginPath(); X.ellipse(0, -8, 22, 13, 0, 0, TAU); X.fill(); X.fillStyle = '#b9c1c3'; X.beginPath(); X.ellipse(-6, -12, 9, 5, 0, 0, TAU); X.fill(); }
    X.restore(); }
  function wheel(w) { const x = sxw(w.x), y = syw(w.y), rr2 = r * Z; X.fillStyle = '#0d1517'; X.beginPath(); X.arc(x, y, rr2, 0, TAU); X.fill(); X.fillStyle = '#8d999c'; X.beginPath(); X.arc(x, y, rr2 * .48, 0, TAU); X.fill();
    X.strokeStyle = '#0d1517'; X.lineWidth = 2.4 * Z; for (let k = 0; k < 3; k++) { const a = w.rot + k * TAU / 3; X.beginPath(); X.moveTo(x, y); X.lineTo(x + Math.cos(a) * rr2 * .48, y + Math.sin(a) * rr2 * .48); X.stroke(); }
    X.strokeStyle = 'rgba(255,255,255,.18)'; X.lineWidth = 2 * Z; X.beginPath(); X.arc(x, y, rr2 * .8, w.rot, w.rot + 1.2); X.stroke(); }
  function drawBuggy() { const B = body(); X.save(); X.translate(sxw(B.mx), syw(B.my)); X.rotate(B.a); X.scale(Z, Z);
    // shocks
    X.strokeStyle = '#3d4548'; X.lineWidth = 5; X.lineCap = 'round'; X.beginPath(); X.moveTo(-L / 2, 0); X.lineTo(-L / 2 + 6, -16); X.moveTo(L / 2, 0); X.lineTo(L / 2 - 8, -16); X.stroke();
    // body
    X.fillStyle = '#017785'; X.strokeStyle = '#0d1517'; X.lineWidth = 2; X.beginPath(); X.moveTo(-50, -12); X.lineTo(-46, -26); X.lineTo(14, -26); X.lineTo(48, -16); X.lineTo(52, -8); X.lineTo(40, -6); X.lineTo(-40, -6); X.closePath(); X.fill(); X.stroke();
    X.fillStyle = '#fff'; X.fillRect(-30, -21, 34, 5); X.fillStyle = '#0d1517'; X.fillRect(-52, -30, 8, 18);
    // roll cage + driver
    X.strokeStyle = '#0d1517'; X.lineWidth = 4; X.lineJoin = 'round'; X.beginPath(); X.moveTo(-34, -26); X.lineTo(-26, -54); X.lineTo(6, -54); X.lineTo(18, -26); X.stroke();
    X.fillStyle = '#ffffff'; X.beginPath(); X.arc(-12, -40, 9, 0, TAU); X.fill(); X.strokeStyle = '#0d1517'; X.lineWidth = 1.6; X.stroke(); X.fillStyle = '#017785'; X.beginPath(); X.arc(-12, -40, 9, Math.PI * 1.02, Math.PI * 1.98); X.fill(); X.fillStyle = '#0d1517'; X.fillRect(-9, -42, 8, 4);
    X.restore(); wheel(Wr); wheel(Wf);
    if (input.g && S.state === 'run' && S.fuel > 0) { const B2 = body(); X.fillStyle = 'rgba(13,21,23,.15)'; for (let k = 0; k < 3; k++) { X.beginPath(); X.arc(sxw(B2.mx - Math.cos(B2.a) * (60 + k * 14)) , syw(B2.my - Math.sin(B2.a) * (60 + k * 14) - 14 - k * 6), (5 + k * 3) * Z, 0, TAU); X.fill(); } } }
  function big(s, alpha = 1) { X.save(); X.globalAlpha = Math.max(0, Math.min(1, alpha)); X.font = `400 ${Math.round(Math.min(W, H) * .22)}px Gilda, Georgia, serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineWidth = 10; X.strokeStyle = 'rgba(13,21,23,.55)'; X.strokeText(s, W / 2, H * .38); X.fillStyle = '#fff'; X.fillText(s, W / 2, H * .38); X.restore(); }
  let hudKey = '';
  function hud() { const m = Math.max(0, Math.min(D.len, Math.floor((body().mx - 160) / PHYS.PPM))), f = Math.round(S.fuel * 40), k = m + '|' + S.coins + '|' + f; if (k === hudKey) return; hudKey = k;
    stage.querySelector('#dbD').textContent = m; stage.querySelector('#dbC').textContent = S.coins; stage.querySelector('#dbF').style.width = Math.max(0, S.fuel * 100).toFixed(1) + '%'; stage.querySelector('#dbFu').classList.toggle('low', S.fuel < .25); }
  let raf = 0, lastT = 0, done = false, destroyed = false, paused = false; const fps = { n: 0, t: 0, frames: 0, slow: 0, worst: 0, last: 0 };
  function loop(t) { raf = 0; if (done || paused) return; const dtr = lastT ? (t - lastT) / 1000 : 1 / 60; lastT = t; const dt = Math.min(1 / 30, dtr);
    fps.frames++; if (fps.last) { const g = t - fps.last; fps.worst = Math.max(fps.worst, g); if (g > 25) fps.slow++; } fps.last = t; fps.n++; fps.t += dtr; if (fps.t >= 1) { API.fps = Math.round(fps.n / fps.t); fps.n = 0; fps.t = 0; }
    if (!API.sim) update(S.state === 'count' ? dtr : dt); hud(); draw(); if (!done) raf = requestAnimationFrame(loop); }
  function card(title, text, btn) { OV.innerHTML = `<div class="db-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><h3>${title}</h3><p>${text}</p>${btn ? `<button class="db-go" id="dbRes">${btn}</button>` : ''}</div>`; OV.style.display = ''; }
  const fmtT = s => { const m = Math.floor(s / 60), q = s - m * 60; return m + ':' + (q < 10 ? '0' : '') + q.toFixed(1); };
  function end(won, why) {
    if (S.state === 'over') return; S.state = 'over'; input.g = input.b = false; hud(); draw(); done = true;
    const m = Math.max(0, Math.min(D.len, Math.floor((body().mx - 160) / PHYS.PPM)));
    if (won) { const best = +localStorage.getItem(bestKey) || 0; if (!best || S.t < best) localStorage.setItem(bestKey, S.t.toFixed(1));
      card('You made it!', `${D.name}: ${D.len} m in ${fmtT(S.t)} with ${S.coins} coins.`); ctx.status(`Made it to the flag in ${fmtT(S.t)} with ${S.coins} coins!`);
      setTimeout(() => !destroyed && ctx.win({ text: `You drove the dune buggy ${D.len} m over ${D.name} in ${fmtT(S.t)} and picked up ${S.coins} coins!`, score: D.len + S.coins * 10 }), 1200); }
    else { const t1 = why === 'fuel' ? `Out of fuel at ${m} of ${D.len} m.` : `Your buggy flipped at ${m} of ${D.len} m.`, tip = why === 'fuel' ? 'Grab the fuel cans on the way and let go of Gas on the way down.' : 'Ease off Gas when the nose lifts, and tap Brake in the air to bring the nose down.';
      card(why === 'fuel' ? 'Out of fuel' : 'Flipped!', t1); ctx.status(t1); setTimeout(() => !destroyed && ctx.lose({ title: why === 'fuel' ? 'Out of fuel' : 'Flipped!', text: `${t1} ${tip}` }), 1200); }
  }
  function start() { if (S.state !== 'ready') return; fitBox(true); OV.style.display = 'none'; S.state = 'count'; S.cd = 2.4; lastT = 0; ctx.status('Get ready…'); raf = raf || requestAnimationFrame(loop); }
  stage.querySelector('#dbGo').addEventListener('click', start);
  // ---- input: hold the buttons, or hold the right / left half of the track
  const K = stage.querySelector('#dbK'), held = new Map();
  const sync = () => { const v = [...held.values()]; input.g = v.includes('g'); input.b = v.includes('b'); K.querySelector('.gs').classList.toggle('on', input.g); K.querySelector('.br').classList.toggle('on', input.b); };
  K.addEventListener('pointerdown', e => { const b = e.target.closest('button[data-k]'); if (!b) return; e.preventDefault(); if (S.state === 'ready') start(); held.set(e.pointerId, b.dataset.k); try { b.setPointerCapture(e.pointerId); } catch (_) { } sync(); });
  const rel = e => { if (held.delete(e.pointerId)) sync(); };
  for (const el of [K, BOX]) { el.addEventListener('pointerup', rel); el.addEventListener('pointercancel', rel); el.addEventListener('lostpointercapture', rel); el.addEventListener('contextmenu', e => e.preventDefault()); el.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); }
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('.db-card')) return; e.preventDefault(); if (S.state === 'ready') return; const rc = BOX.getBoundingClientRect(); held.set(e.pointerId, e.clientX - rc.left > rc.width / 2 ? 'g' : 'b'); try { BOX.setPointerCapture(e.pointerId); } catch (_) { } sync(); });
  const keys = { ArrowRight: 'g', ArrowUp: 'g', d: 'g', D: 'g', ArrowLeft: 'b', ArrowDown: 'b', a: 'b', A: 'b' };
  const kd = e => { const k = keys[e.key]; if (k) { e.preventDefault(); if (S.state === 'ready') start(); held.set('k' + k, k); sync(); } else if ((e.key === 'Enter' || e.key === ' ') && S.state === 'ready') { e.preventDefault(); start(); } };
  const ku = e => { const k = keys[e.key]; if (k) { held.delete('k' + k); sync(); } };
  document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
  const vis = () => { if (document.hidden && (S.state === 'run' || S.state === 'count')) { paused = true; held.clear(); sync(); card('Paused', 'Ready when you are.', 'Keep driving'); OV.querySelector('#dbRes').addEventListener('click', () => { paused = false; OV.style.display = 'none'; lastT = 0; raf = raf || requestAnimationFrame(loop); }); } };
  document.addEventListener('visibilitychange', vis);
  ctx.status(`Drive ${D.len} m over ${D.name}. Tap Start.`);
  const API = { S, G, D, CAR, Wr, Wf, body, input, start, update, gdist, END, coins, cans, fps: 0, fpsStats: fps, sim: false };
  stage._dunebuggy = API;
  LOGO.onload = draw; fitBox(false); size(); const onRz = () => fitBox(false); window.addEventListener('resize', onRz);
  return { destroy() { destroyed = true; done = true; cancelAnimationFrame(raf); if (RO) RO.disconnect(); document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); document.removeEventListener('visibilitychange', vis); window.removeEventListener('resize', onRz); } };
}

function __rpSafeB() { /* fitscreen-20261108 */ try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }

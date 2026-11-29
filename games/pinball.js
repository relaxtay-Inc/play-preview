// Resort Pinball for Relaxtay Play: a resort-themed table (palm-tree pop bumpers, a pool saucer that holds the ball, a water-slide
// orbit, three Relaxtay "R" targets that raise the multiplier, slingshots). Two big flipper buttons, or tap either half of the table.
// Real ball physics (gravity, restitution, moving-flipper impulses, 480 Hz substeps), no tilt, 3 balls, score targets.
// Nov 8 2026 (worker G, newg-pinball). The engine is pure and is also run headless in node for tuning (pb_sim.mjs).
// ---------- engine (pure; no DOM) ----------
export const TW = 100, TH = 172, BR = 2.4;
export const LEVELS = {
  easy: { target: 8000, g: 280, flip: 15.5, closed: true, save: 12 },
  medium: { target: 15000, g: 300, flip: 15, closed: false, save: 6 },
  hard: { target: 15000, g: 330, flip: 14, closed: false, save: 0, dx: 11 },
  beat: { target: 0, g: 300, flip: 15, closed: false, save: 6, beat: true },
  beathard: { target: 0, g: 330, flip: 14, closed: false, save: 0, dx: 11, beat: true } };
function arcPts(cx, cy, r, a0, a1, n) { const out = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; out.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return out; }
function poly(segs, pts, o = {}) { for (let i = 0; i < pts.length - 1; i++) segs.push({ a: pts[i], b: pts[i + 1], r: o.r || 0.5, e: o.e ?? 0.45, kick: o.kick || 0, kind: o.kind || 'wall', id: o.id, gate: o.gate }); }
export function buildTable(L) {
  const S = [];
  // outer shell: left wall, top arch, right outer wall (shooter lane outside)
  poly(S, [[4, 172], [4, 48]]); poly(S, arcPts(50, 48, 46, Math.PI, 2 * Math.PI, 30)); poly(S, [[96, 48], [96, 172]]);
  // shooter lane inner wall + plunger floor + one-way gate at its top
  poly(S, [[89.5, 172], [89.5, 44]]); poly(S, [[89.5, 165], [96, 165]], { kind: 'floor' }); poly(S, [[89.5, 44], [95.6, 35]], { gate: true, kind: 'gate' });
  // water-slide orbit on the left: inner wall of the lane
  poly(S, [[12, 100], [12, 48]].concat(arcPts(50, 48, 38, Math.PI, Math.PI * 1.27, 8)), { r: 0.9 });
  // inlane guides and outlanes (left x 4..12, right x 82..89.5)
  poly(S, [[12, 122], [12, 136], [27, 148]], { r: 0.9 }); poly(S, [[82, 122], [82, 136], [67, 148]], { r: 0.9 });
  // deflectors under the orbit exit and the right wall; the gap under each is the outlane entrance (closed on Easy, wider on Hard)
  const dl = L.dx || 14, dr = 93.5 - dl; poly(S, [[4, 104], [dl, 104 + dl - 4]], { r: 0.9 }); poly(S, [[88.9, 104], [dr, 104 + dl - 4]], { r: 0.9 });
  if (L.closed) { poly(S, [[dl, 104 + dl - 4], [12, 122]], { r: 0.9, kind: 'post' }); poly(S, [[dr, 104 + dl - 4], [82, 122]], { r: 0.9, kind: 'post' }); }
  // drain aprons below the flippers
  poly(S, [[4, 160], [27, 168]], { r: 0.9 }); poly(S, [[89.5, 160], [67, 168]], { r: 0.9 });
  // slingshots (the long edge kicks)
  poly(S, [[16, 118], [16, 132], [25, 138]], { r: 1 }); poly(S, [[16, 118], [25, 138]], { r: 1, kick: 95, kind: 'sling', id: 'slL', e: .3 });
  poly(S, [[78, 118], [78, 132], [69, 138]], { r: 1 }); poly(S, [[78, 118], [69, 138]], { r: 1, kick: 95, kind: 'sling', id: 'slR', e: .3 });
  // Relaxtay targets: three bars under the arch
  for (const [i, x, s] of [[0, 31, 1], [1, 47, 1], [2, 63, -1]]) poly(S, [[x - 4, 27 + 1.9 * s], [x + 4, 27 - 1.9 * s]], { r: 1.3, kind: 'target', id: 't' + i, e: .4 });
  const bumpers = [{ x: 33, y: 52, r: 5.2, id: 'b0' }, { x: 61, y: 52, r: 5.2, id: 'b1' }, { x: 47, y: 66, r: 5.2, id: 'b2' }];
  const pool = { x: 47, y: 94, r: 4.2 };
  const fl = [{ side: 'L', px: 27.5, py: 149, len: L.flip, rest: 0.5, up: -0.5, a: 0.5, w: 0 }, { side: 'R', px: 66.5, py: 149, len: L.flip, rest: Math.PI - 0.5, up: Math.PI + 0.5, a: Math.PI - 0.5, w: 0 }];
  return { segs: S, bumpers, pool, fl };
}
export function newGame(level, opts = {}) {
  const L = { ...(LEVELS[level] || LEVELS.medium) }; if (opts.target) L.target = opts.target;
  const T = buildTable(L);
  const G = { L, T, ball: null, balls: 3, ballNo: 1, score: 0, mult: 1, targets: [0, 0, 0], ev: [], state: 'plunger', t: 0, saveT: 0, plunge: 0, hold: 0, lit: {}, inLane: true, cap: 0, stuck: 0, slideCD: 0, flipHold: { L: 0, R: 0 }, best: 0 };
  if (L.beat) G.L.target = opts.rx || 20000;
  resetBall(G); return G;
}
function resetBall(G) { G.ball = { x: 92.75, y: 162.6, vx: 0, vy: 0 }; G.state = 'plunger'; G.inLane = true; G.plunge = 0; G.cap = 0; }
function add(G, pts, what) { const p = pts * G.mult; G.score += p; G.ev.push({ t: 'score', what, p }); }
export function launch(G, power) { if (G.state !== 'plunger') return; const p = Math.max(0, Math.min(1, power)); G.ball.vy = -(335 + 100 * p); G.ball.vx = 0; G.state = 'play'; G.inLane = true; G.saveT = G.usedSave ? 0 : G.L.save; G.fresh = true; G.ev.push({ t: 'launch' }); }
function collideSeg(G, b, s, sv) {
  const ax = s.a[0], ay = s.a[1], dx = s.b[0] - ax, dy = s.b[1] - ay, l2 = dx * dx + dy * dy; let t = l2 ? ((b.x - ax) * dx + (b.y - ay) * dy) / l2 : 0; t = Math.max(0, Math.min(1, t));
  const qx = ax + dx * t, qy = ay + dy * t, rr = BR + (s.rf ? s.rf(t) : s.r); let nx = b.x - qx, ny = b.y - qy; const d2 = nx * nx + ny * ny; if (d2 >= rr * rr) return false;
  const d = Math.sqrt(d2) || 1e-6; nx /= d; ny /= d; b.x = qx + nx * rr; b.y = qy + ny * rr;
  const svx = sv ? sv(qx, qy)[0] : 0, svy = sv ? sv(qx, qy)[1] : 0; let rvx = b.vx - svx, rvy = b.vy - svy; const vn = rvx * nx + rvy * ny;
  if (vn < 0) { const e = s.e; rvx -= (1 + e) * vn * nx; rvy -= (1 + e) * vn * ny; const tx = -ny, ty = nx, vt = rvx * tx + rvy * ty; rvx -= vt * tx * .02; rvy -= vt * ty * .02;
    if (s.kick && vn < -20) { const o = rvx * nx + rvy * ny; if (o < s.kick) { rvx += nx * (s.kick - o); rvy += ny * (s.kick - o); } }
    b.vx = rvx + svx; b.vy = rvy + svy; return { vn, nx, ny }; }
  return { vn: 0, nx, ny }; }
export function step(G, dt, inp) {
  const L = G.L, T = G.T, b = G.ball; G.t += dt;
  for (const f of T.fl) { const on = inp[f.side] || G.flipHold[f.side] > 0; G.flipHold[f.side] = Math.max(0, G.flipHold[f.side] - dt);
    const tgt = on ? f.up : f.rest, sp = on ? 30 : 16, d = tgt - f.a; const mv = Math.sign(d) * Math.min(Math.abs(d), sp * dt); f.w = dt ? mv / dt : 0; f.a += mv; }
  if (G.state === 'plunger') { b.x = 92.75; b.y = 162.6; b.vx = b.vy = 0; return; }
  if (G.state === 'over' || G.state === 'drained') return;
  if (G.cap > 0) { G.cap -= dt; b.x = T.pool.x; b.y = T.pool.y; b.vx = b.vy = 0; if (G.cap <= 0) { const side = Math.random() < .5 ? -1 : 1; b.vx = side * (18 + Math.random() * 14); b.vy = 55; b.y += 5.5; G.capCD = .6; G.ev.push({ t: 'eject' }); } return; }
  G.capCD = Math.max(0, (G.capCD || 0) - dt); G.slideCD = Math.max(0, G.slideCD - dt); G.saveT = Math.max(0, G.saveT - dt);
  b.vy += L.g * dt; const sp = Math.hypot(b.vx, b.vy); if (sp > 430) { b.vx *= 430 / sp; b.vy *= 430 / sp; }
  b.x += b.vx * dt; b.y += b.vy * dt;
  if (G.inLane && b.x < 88.2) G.inLane = false;
  if (G.inLane && b.y > 158 && b.vy >= 0 && Math.abs(b.vy) < 40) { resetBall(G); G.ev.push({ t: 'relaunch' }); return; }
  for (const s of T.segs) { if (s.gate && G.inLane) continue; if (s.kind === 'floor' && !G.inLane) continue; const h = collideSeg(G, b, s);
    if (h && h.vn < -14) { if (s.kind === 'sling') { add(G, 10, 'sling'); G.lit[s.id] = .15; G.ev.push({ t: 'sling' }); }
      else if (s.kind === 'target') { const i = +s.id[1]; G.lit[s.id] = .3; if (!G.targets[i]) { G.targets[i] = 1; add(G, 250, 'target'); G.ev.push({ t: 'target', i });
          if (G.targets.every(Boolean)) { add(G, 2000, 'allR'); G.targets = [0, 0, 0]; G.mult = Math.min(5, G.mult + 1); G.ev.push({ t: 'mult', m: G.mult }); } } else add(G, 50, 'target2'); } } }
  for (const u of T.bumpers) { const dx = b.x - u.x, dy = b.y - u.y, d = Math.hypot(dx, dy), rr = u.r + BR; if (d < rr) { const nx = dx / (d || 1e-6), ny = dy / (d || 1e-6); b.x = u.x + nx * rr; b.y = u.y + ny * rr;
      const vn = b.vx * nx + b.vy * ny; if (vn < 0) { b.vx -= 2 * vn * nx; b.vy -= 2 * vn * ny; } const out = b.vx * nx + b.vy * ny; if (out < 120) { b.vx += nx * (120 - out); b.vy += ny * (120 - out); }
      add(G, 100, 'bumper'); G.lit[u.id] = .18; G.ev.push({ t: 'bumper' }); } }
  for (const f of T.fl) { const ex = f.px + Math.cos(f.a) * f.len, ey = f.py + Math.sin(f.a) * f.len;
    const seg = { a: [f.px, f.py], b: [ex, ey], e: .32, rf: t => 2.3 - 1.2 * t };
    collideSeg(G, b, seg, (qx, qy) => [-f.w * (qy - f.py), f.w * (qx - f.px)]); }
  const p = T.pool; if (!G.capCD && Math.hypot(b.x - p.x, b.y - p.y) < p.r - .5 && Math.hypot(b.vx, b.vy) < 260) { G.cap = 1.1; add(G, 750, 'pool'); G.ev.push({ t: 'pool' }); }
  if (b.y > 112) G.fresh = false;
  if (b.x < 12 && b.x > 4 && b.y < 64 && b.y > 56 && Math.abs(b.vy) > 40 && !G.slideCD && !G.fresh) { G.slideCD = 1.2; add(G, 500, 'slide'); G.lit.slide = .6; G.ev.push({ t: 'slide' }); }
  for (const k in G.lit) G.lit[k] = Math.max(0, G.lit[k] - dt);
  if (Math.hypot(b.vx, b.vy) < 6 && !G.inLane) { G.stuck += dt; if (G.stuck > 2.5) { b.vy -= 60; b.vx += (Math.random() - .5) * 60; G.stuck = 0; G.ev.push({ t: 'nudge' }); } } else G.stuck = 0;
  if (G.L.target && G.score >= G.L.target && G.state === 'play') { G.state = 'won'; G.ev.push({ t: 'won' }); return; }
  if (b.y > TH + 4 || b.x < 0 || b.x > TW + 2 || b.y < -6) {
    if (b.y < 0 || b.x < 0 || b.x > TW + 2) { resetBall(G); G.ev.push({ t: 'escaped' }); return; }
    if (G.saveT > 0 && !G.usedSave) { G.usedSave = true; resetBall(G); G.ev.push({ t: 'saved' }); return; }
    G.balls--; G.ev.push({ t: 'drain', left: G.balls }); if (G.balls <= 0) { G.state = 'over'; G.ev.push({ t: 'lost' }); } else { G.ballNo++; G.mult = 1; G.usedSave = false; resetBall(G); } } }
// a simple autopilot (used by the attract mode and the tests): flips when the ball comes down onto a flipper
export function autoInput(G, skill = 1) { const b = G.ball, inp = { L: false, R: false }; if (G.state !== 'play') return inp;
  for (const f of G.T.fl) { const near = Math.hypot(b.x - (f.px + (f.side === 'L' ? 8 : -8)), b.y - (f.py + 3)) < 9 + 3 * skill; if (near && b.vy > -20) inp[f.side] = true; }
  return inp; }

// ---------- the table on screen ----------
const RX_SCORES = { beat: [10000, 18000], beathard: [8000, 14000] };
export function mount(stage, ctx) {
  const V = ctx.variant || {}, LV = V.lv || 'medium', base = LEVELS[LV] || LEVELS.medium, isBeat = !!base.beat;
  const rr = RX_SCORES[LV] || [16000, 30000], RXS = isBeat ? Math.round((rr[0] + Math.random() * (rr[1] - rr[0])) / 10) * 10 : 0;
  let G = newGame(LV, { rx: RXS });
  stage.innerHTML = `<style>
  .pb-wrap{display:flex;flex-direction:column;gap:8px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .pb-hud{display:flex;gap:8px}.pb-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .pb-hud b{font-size:19px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.pb-hud small{font-weight:700;color:var(--muted);font-size:12px}
  .pb-box{position:relative;width:100%;border-radius:20px;overflow:hidden;background:#0d1517;box-shadow:var(--sh);touch-action:none}
  .pb-c{display:block;width:100%;height:100%;touch-action:none}
  .pb-pads{display:flex;gap:10px}.pb-pad{flex:1;min-height:84px;border:0;border-radius:18px;background:var(--brand);color:#fff;font:800 18px Manrope,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;gap:10px;touch-action:none;-webkit-tap-highlight-color:transparent;box-shadow:0 3px 0 var(--brand-dd)}
  .pb-pad.on{background:var(--brand-dd);transform:translateY(2px);box-shadow:none}.pb-pad svg{width:26px;height:26px}
  .pb-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(13,21,23,.45)}
  .pb-card{background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 10px 40px rgba(13,21,23,.35);text-align:center;width:min(94%,420px)}
  .pb-band{background:var(--brand);padding:14px 0 12px}.pb-band img{width:min(52%,190px);height:auto;display:block;margin:0 auto}
  .pb-in{padding:14px 20px 18px}.pb-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:2px 0 6px;font-weight:400}.pb-card p{margin:0 0 14px;color:var(--ink2);font-size:15px;line-height:1.4}
  .pb-card .k{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--brand);margin-bottom:2px}
  .pb-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation}
  @media (max-width:600px){.pb-hud b{font-size:16px}.pb-hud div{padding:5px 8px;flex-direction:column;gap:0}.pb-pad{min-height:72px;font-size:16px}.pb-card h3{font-size:22px}.pb-card p{font-size:14px}}
  </style><div class="pb-wrap"><div class="pb-hud"><div><small>Score</small><b id="pbS">0</b></div><div><small>Ball</small><b id="pbB">1/3</b></div><div><small id="pbTl">${isBeat ? 'Relaxtay' : 'Target'}</small><b id="pbT">${fmt(G.L.target)}</b></div></div>
  <div class="pb-box" id="pbBox"><canvas class="pb-c" id="pbC" aria-label="A pinball table. Press the left and right buttons to flip."></canvas>
  <div class="pb-ov" id="pbO"><div class="pb-card"><div class="pb-band"><img src="/play-preview/img/logo-white.png" alt="Relaxtay"></div><div class="pb-in"><div class="k">${{ easy: 'Easy table', medium: 'Medium table', hard: 'Hard table', beat: 'Beat Relaxtay', beathard: 'Beat Relaxtay · hard table' }[LV] || ''}</div><h3>Resort Pinball</h3>
  <p>${isBeat ? `Relaxtay scored <b>${fmt(RXS)}</b> on this table. Beat it with 3 balls.` : `Score <b>${fmt(G.L.target)}</b> with 3 balls to win.`}<br>Press the left and right buttons (or tap either half of the table) to flip. Hold a button and let go to launch the ball.</p><button class="pb-go" id="pbGo">Play</button></div></div></div></div>
  <div class="pb-pads"><button class="pb-pad" id="pbL" aria-label="Left flipper"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>Left</button><button class="pb-pad" id="pbR" aria-label="Right flipper">Right<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div></div>`;
  const $ = s => stage.querySelector(s), C = $('#pbC'), X = C.getContext('2d'), BOX = $('#pbBox'), OV = $('#pbO'), PL = $('#pbL'), PR = $('#pbR');
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo-white.png';
  let W = 0, H = 0, dpr = 1, sc = 4, ox = 0, oy = 0, raf = 0, last = 0, acc = 0, destroyed = false, done = false, run = false, msg = '', msgT = 0, charge = 0, charging = false, pops = [];
  function fmt(n) { return Math.round(n).toLocaleString('en-US'); }
  function fitBox() { const top = document.querySelector('.top'), tab = document.querySelector('.tabbar'), topH = top ? top.getBoundingClientRect().height : 0, tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0;
    const hud = $('.pb-hud').getBoundingClientRect().height, pads = $('.pb-pads').getBoundingClientRect().height, avail = window.innerHeight - Math.max(tabH, __rpSafeB()) - ($('.pb-hud').getBoundingClientRect().top + window.scrollY) - hud - pads - 8 * 2 - 18;
    const bw = BOX.getBoundingClientRect().width, want = bw * TH / TW; BOX.style.height = Math.round(Math.max(320, Math.min(want, avail))) + 'px'; }
  function size() { const r = C.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(100, r.width); H = Math.max(100, r.height); C.width = Math.round(W * dpr); C.height = Math.round(H * dpr); sc = Math.min(W / TW, H / TH); ox = (W - TW * sc) / 2; oy = (H - TH * sc) / 2; draw(); }
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(C);
  function scrollIn() { const top = document.querySelector('.top'), topH = top ? top.getBoundingClientRect().height : 0, r = stage.querySelector('.pb-wrap').getBoundingClientRect();
    if (r.top < topH || r.bottom > window.innerHeight + 2) window.scrollTo({ top: Math.max(0, window.scrollY + r.top - topH - 6), behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' }); }
  // ---- drawing
  const tx = x => ox + x * sc, ty = y => oy + y * sc;
  function line(pts, w, col) { X.beginPath(); X.moveTo(tx(pts[0][0]), ty(pts[0][1])); for (const p of pts.slice(1)) X.lineTo(tx(p[0]), ty(p[1])); X.lineWidth = w * sc; X.strokeStyle = col; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke(); }
  function palm(x, y, r, lit) { X.save(); X.translate(tx(x), ty(y)); const R = r * sc;
    X.fillStyle = 'rgba(0,0,0,.3)'; X.beginPath(); X.arc(R * .1, R * .15, R, 0, 7); X.fill();
    const g = X.createRadialGradient(-R * .3, -R * .3, R * .1, 0, 0, R); g.addColorStop(0, lit ? '#ffffff' : '#e9f3f4'); g.addColorStop(1, lit ? '#b3dde2' : '#9fb3b6'); X.fillStyle = g; X.beginPath(); X.arc(0, 0, R, 0, 7); X.fill();
    X.lineWidth = R * .14; X.strokeStyle = lit ? '#ffffff' : '#014b54'; X.stroke();
    X.strokeStyle = '#017785'; X.lineCap = 'round'; X.lineWidth = R * .22; for (const a of [-2.6, -1.9, -1.2, -.5, .2]) { X.beginPath(); X.moveTo(0, -R * .05); X.quadraticCurveTo(Math.cos(a) * R * .45, Math.sin(a) * R * .45 - R * .2, Math.cos(a) * R * .72, Math.sin(a) * R * .6 + R * .05); X.stroke(); }
    X.strokeStyle = '#647275'; X.lineWidth = R * .16; X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(R * .15, R * .35, R * .05, R * .7); X.stroke(); X.restore(); }
  function draw() { if (!W) return; X.setTransform(dpr, 0, 0, dpr, 0, 0); X.fillStyle = '#0d1517'; X.fillRect(0, 0, W, H);
    const T = G.T, L = G.L;
    // playfield
    X.save(); X.beginPath(); X.moveTo(tx(4), ty(172)); X.lineTo(tx(4), ty(48)); X.arc(tx(50), ty(48), 46 * sc, Math.PI, 0); X.lineTo(tx(96), ty(172)); X.closePath();
    const bg = X.createLinearGradient(0, ty(0), 0, ty(172)); bg.addColorStop(0, '#01606b'); bg.addColorStop(.55, '#014b54'); bg.addColorStop(1, '#0b2f34'); X.fillStyle = bg; X.fill(); X.clip();
    X.globalAlpha = .07; X.strokeStyle = '#ffffff'; X.lineWidth = 1; for (let y = 0; y < 172; y += 6) { X.beginPath(); X.moveTo(tx(4), ty(y)); X.lineTo(tx(96), ty(y + 3)); X.stroke(); } X.globalAlpha = 1;
    if (LOGO.complete && LOGO.naturalWidth) { const w = 34 * sc, h = w * LOGO.naturalHeight / LOGO.naturalWidth; X.globalAlpha = .22; X.drawImage(LOGO, tx(47) - w / 2, ty(112) - h / 2, w, h); X.globalAlpha = 1; }
    // water slide lane
    X.fillStyle = G.lit.slide ? 'rgba(255,255,255,.35)' : 'rgba(179,221,226,.16)'; X.fillRect(tx(4), ty(48), 8 * sc, 52 * sc);
    X.save(); X.translate(tx(8), ty(78)); X.rotate(-Math.PI / 2); X.fillStyle = 'rgba(255,255,255,.75)'; X.font = `800 ${3.2 * sc}px Manrope, system-ui, sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('WATER SLIDE', 0, 0); X.restore();
    for (let y = 52; y < 100; y += 8) { X.fillStyle = 'rgba(255,255,255,.12)'; X.fillRect(tx(4), ty(y), 8 * sc, 3 * sc); }
    X.restore();
    // pool
    const p = T.pool; X.save(); X.beginPath(); const pw = 15, ph = 10; X.roundRect ? X.roundRect(tx(p.x - pw / 2), ty(p.y - ph / 2), pw * sc, ph * sc, 3.5 * sc) : X.rect(tx(p.x - pw / 2), ty(p.y - ph / 2), pw * sc, ph * sc);
    const wg = X.createLinearGradient(0, ty(p.y - ph / 2), 0, ty(p.y + ph / 2)); wg.addColorStop(0, G.cap > 0 ? '#ffffff' : '#b3dde2'); wg.addColorStop(1, '#5fb6bf'); X.fillStyle = wg; X.fill(); X.lineWidth = .9 * sc; X.strokeStyle = '#ffffff'; X.stroke(); X.clip();
    X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = .5 * sc; const tt = performance.now() / 600; for (let i = -1; i < 4; i++) { X.beginPath(); for (let k = 0; k <= 10; k++) { const xx = p.x - pw / 2 + k * pw / 10, yy = p.y - 3 + i * 2.6 + Math.sin(tt + k * .8 + i) * .5; k ? X.lineTo(tx(xx), ty(yy)) : X.moveTo(tx(xx), ty(yy)); } X.stroke(); } X.restore();
    X.fillStyle = 'rgba(255,255,255,.8)'; X.font = `800 ${2.6 * sc}px Manrope, system-ui, sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('POOL 750', tx(p.x), ty(p.y + ph / 2 + 2.6));
    // walls
    for (const s of T.segs) { if (s.kind === 'target') continue; const col = s.kind === 'sling' ? (G.lit[s.id] ? '#ffffff' : '#b3dde2') : s.kind === 'gate' ? 'rgba(255,255,255,.45)' : s.kind === 'floor' ? '#647275' : s.kind === 'post' ? '#d9eef0' : '#e4eced'; line([s.a, s.b], Math.max(.9, s.r * 2), col); }
    // slingshot bodies
    for (const pts of [[[16, 118], [16, 132], [25, 138]], [[78, 118], [78, 132], [69, 138]]]) { X.beginPath(); X.moveTo(tx(pts[0][0]), ty(pts[0][1])); for (const q of pts.slice(1)) X.lineTo(tx(q[0]), ty(q[1])); X.closePath(); X.fillStyle = 'rgba(217,238,240,.35)'; X.fill(); }
    // Relaxtay targets
    T.segs.filter(s => s.kind === 'target').forEach(s => { const i = +s.id[1], on = G.targets[i]; line([s.a, s.b], 2.6, G.lit[s.id] ? '#ffffff' : on ? '#5fb6bf' : '#ffffff'); line([s.a, s.b], 1.6, on ? '#017785' : '#0d1517');
      const mx = (s.a[0] + s.b[0]) / 2, my = (s.a[1] + s.b[1]) / 2; X.fillStyle = on ? '#ffffff' : '#d9eef0'; X.font = `800 ${2.4 * sc}px Gilda, Georgia, serif`; X.fillText('R', tx(mx), ty(my + 3.6)); });
    X.fillStyle = 'rgba(255,255,255,.7)'; X.font = `800 ${2.2 * sc}px Manrope, system-ui, sans-serif`; X.fillText(`RELAXTAY TARGETS ×${G.mult}`, tx(47), ty(35));
    for (const u of T.bumpers) palm(u.x, u.y, u.r, G.lit[u.id] > 0);
    // flippers
    for (const f of T.fl) { const ex = f.px + Math.cos(f.a) * f.len, ey = f.py + Math.sin(f.a) * f.len; X.lineCap = 'round';
      X.beginPath(); X.moveTo(tx(f.px), ty(f.py)); X.lineTo(tx(ex), ty(ey)); X.lineWidth = 4.6 * sc; X.strokeStyle = '#014b54'; X.stroke(); X.lineWidth = 3.4 * sc; X.strokeStyle = '#ffffff'; X.stroke();
      X.fillStyle = '#017785'; X.beginPath(); X.arc(tx(f.px), ty(f.py), 1.1 * sc, 0, 7); X.fill(); }
    // plunger
    const pull = charging ? charge : 0; X.fillStyle = '#647275'; X.fillRect(tx(90.6), ty(165 + pull * 4), 4.3 * sc, 4 * sc); X.fillStyle = '#d9eef0'; X.fillRect(tx(90.6), ty(164.6 + pull * 4), 4.3 * sc, 1 * sc);
    if (G.state === 'plunger' && run) { X.fillStyle = 'rgba(255,255,255,.85)'; X.font = `800 ${2.4 * sc}px Manrope, system-ui, sans-serif`; X.save(); X.translate(tx(92.75), ty(140)); X.rotate(-Math.PI / 2); X.fillText(charging ? 'LET GO!' : 'HOLD TO LAUNCH', 0, 0); X.restore(); }
    // apron text
    X.fillStyle = 'rgba(255,255,255,.55)'; X.font = `800 ${2.4 * sc}px Manrope, system-ui, sans-serif`; X.fillText(G.saveT > 0 && G.state === 'play' ? 'BALL SAVE ON' : '', tx(47), ty(166));
    // ball
    const b = G.ball; if (G.state !== 'over') { const bx = tx(b.x), by = ty(b.y), R = BR * sc; X.fillStyle = 'rgba(0,0,0,.35)'; X.beginPath(); X.arc(bx + R * .25, by + R * .35, R, 0, 7); X.fill();
      const bg2 = X.createRadialGradient(bx - R * .35, by - R * .4, R * .1, bx, by, R); bg2.addColorStop(0, '#ffffff'); bg2.addColorStop(.6, '#cfd6d7'); bg2.addColorStop(1, '#647275'); X.fillStyle = bg2; X.beginPath(); X.arc(bx, by, R, 0, 7); X.fill(); }
    // score pops + message
    const now = performance.now(); pops = pops.filter(q => now - q.t < 800); for (const q of pops) { const a = 1 - (now - q.t) / 800; X.globalAlpha = a; X.fillStyle = '#ffffff'; X.font = `800 ${2.8 * sc}px Manrope, system-ui, sans-serif`; X.fillText(q.s, tx(q.x), ty(q.y - (1 - a) * 6)); } X.globalAlpha = 1;
    if (msgT > 0) { X.fillStyle = 'rgba(1,119,133,.92)'; const w = Math.min(W * .8, (msg.length * 2.1 + 8) * sc); X.beginPath(); X.roundRect ? X.roundRect(W / 2 - w / 2, ty(78) - 4 * sc, w, 8 * sc, 4 * sc) : X.rect(W / 2 - w / 2, ty(78) - 4 * sc, w, 8 * sc); X.fill(); X.fillStyle = '#ffffff'; X.font = `800 ${3.4 * sc}px Manrope, system-ui, sans-serif`; X.fillText(msg, W / 2, ty(78)); } }
  function say(t, s = 1.2) { msg = t; msgT = s; }
  function hud() { $('#pbS').textContent = fmt(G.score); $('#pbB').textContent = Math.min(3, G.ballNo) + '/3'; }
  function events() { for (const e of G.ev) { const b = G.ball;
      if (e.t === 'score' && e.p >= 100) pops.push({ s: '+' + fmt(e.p), x: b.x, y: b.y - 4, t: performance.now() });
      if (e.t === 'pool') say('Splash! Pool +' + fmt(750 * G.mult)); else if (e.t === 'slide') say('Water slide! +' + fmt(500 * G.mult)); else if (e.t === 'mult') say(`All 3 R targets! ×${e.m}`, 1.6);
      else if (e.t === 'saved') say('Ball saved!', 1.4); else if (e.t === 'drain') { say(e.left > 0 ? `Ball lost. ${e.left} left` : 'Last ball lost', 1.6); ctx.status(e.left > 0 ? `Ball ${G.ballNo} of 3. Hold a button to launch.` : 'Game over.'); }
      else if (e.t === 'launch') ctx.status(isBeat ? `Beat Relaxtay's ${fmt(RXS)}. Flip with Left and Right.` : `Score ${fmt(G.L.target)} to win. Flip with Left and Right.`);
      else if (e.t === 'won') end(true); else if (e.t === 'lost') end(false); }
    G.ev.length = 0; hud(); }
  function loop(t) { raf = 0; if (destroyed) return; const rdt = last ? Math.min(.5, (t - last) / 1000) : 1 / 60, dt = Math.min(1 / 30, rdt); last = t;
    if (run && !done) { if (charging) charge = Math.min(1, charge + dt * 1.4); const inp = api.auto ? autoInput(G, .9) : { L: pressed.L > 0, R: pressed.R > 0 };
      if (api.auto && G.state === 'plunger') launch(G, Math.random());
      acc += dt; const h = 1 / 480; let n = 0; while (acc >= h && n < 20) { step(G, h, inp); acc -= h; n++; } if (n >= 20) acc = 0; events(); }
    msgT = Math.max(0, msgT - rdt); draw(); raf = requestAnimationFrame(loop); }
  function card(k2, title, text) { OV.innerHTML = `<div class="pb-card"><div class="pb-band"><img src="/play-preview/img/logo-white.png" alt="Relaxtay"></div><div class="pb-in"><div class="k">${k2}</div><h3>${title}</h3><p>${text}</p></div></div>`; OV.style.display = ''; OV.style.pointerEvents = 'none'; }
  function end(won) { if (done) return; done = true; hud(); const sc2 = fmt(G.score);
    if (won) { card(isBeat ? 'Beat Relaxtay' : 'Resort Pinball', isBeat ? 'You beat Relaxtay!' : 'Target reached!', isBeat ? `${sc2} beats Relaxtay’s ${fmt(RXS)}.` : `${sc2} points with ${Math.max(0, G.balls - 1)} ball${G.balls - 1 === 1 ? '' : 's'} to spare.`); ctx.status('You won with ' + sc2 + '!');
      setTimeout(() => !destroyed && ctx.win({ text: isBeat ? `You scored ${sc2} and beat Relaxtay’s ${fmt(RXS)} at Resort Pinball!` : `You scored ${sc2} at Resort Pinball and reached the ${fmt(G.L.target)} target!`, score: Math.round(G.score) }), 1200); }
    else { card('Game over', isBeat ? 'Relaxtay wins' : 'So close!', `You scored ${sc2}. ${isBeat ? 'Relaxtay had ' + fmt(RXS) : 'The target was ' + fmt(G.L.target)}.`); ctx.status('Game over: ' + sc2 + '.');
      setTimeout(() => !destroyed && ctx.lose({ title: isBeat ? 'Relaxtay wins' : 'So close!', text: `You scored ${sc2}${isBeat ? ', Relaxtay scored ' + fmt(RXS) : ' of the ' + fmt(G.L.target) + ' you needed'}. Hit all three R targets to raise the multiplier, then go for the palm bumpers, the pool and the water slide.` }), 1400); } }
  function start() { if (run) return; OV.style.display = 'none'; fitBox(); scrollIn(); run = true; last = 0; say('Hold a button, then let go', 1.8); ctx.status('Hold Left or Right to pull the plunger, then let go to launch.'); }
  // ---- input: each finger is on the left or right half (the pads, or the table itself)
  const pressed = { L: 0, R: 0 }, ptrs = new Map();
  function down(side, id) { if (!run || done) return; ptrs.set(id, side); pressed[side]++; G.flipHold[side] = .12; (side === 'L' ? PL : PR).classList.add('on'); if (G.state === 'plunger' && !charging) { charging = true; charge = 0; } }
  function up(id) { if (!ptrs.has(id)) return; const side = ptrs.get(id); ptrs.delete(id); pressed[side] = Math.max(0, pressed[side] - 1); if (!pressed[side]) (side === 'L' ? PL : PR).classList.remove('on');
    if (charging && !ptrs.size) { charging = false; if (G.state === 'plunger') launch(G, charge); } }
  const sideOf = e => { const r = stage.querySelector('.pb-wrap').getBoundingClientRect(); return e.clientX < r.left + r.width / 2 ? 'L' : 'R'; };
  for (const el of [PL, PR, BOX]) { el.addEventListener('pointerdown', e => { if (e.target.closest('.pb-card')) return; e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch (_) { } down(el === PL ? 'L' : el === PR ? 'R' : sideOf(e), e.pointerId); });
    el.addEventListener('pointerup', e => up(e.pointerId)); el.addEventListener('pointercancel', e => up(e.pointerId)); el.addEventListener('lostpointercapture', e => up(e.pointerId)); el.addEventListener('contextmenu', e => e.preventDefault()); }
  stage.querySelector('.pb-wrap').addEventListener('touchmove', e => e.preventDefault(), { passive: false });
  const KEYS = { ArrowLeft: 'L', z: 'L', Z: 'L', ShiftLeft: 'L', ArrowRight: 'R', m: 'R', M: 'R', '/': 'R', ' ': 'R' };
  const kd = e => { const s = KEYS[e.key]; if (!s || e.repeat) return; e.preventDefault(); if (!run) { start(); return; } down(s, 'k' + s); }, ku = e => { const s = KEYS[e.key]; if (s) up('k' + s); };
  document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
  $('#pbGo').addEventListener('click', start);
  const api = stage._pinball = { get G() { return G; }, start, auto: false, toScreen: (x, y) => { const r = C.getBoundingClientRect(); return [r.left + ox + x * sc, r.top + oy + y * sc]; }, rx: RXS, get msg() { return [msg, msgT]; }, get run() { return run; }, get done() { return done; } };
  ctx.status(isBeat ? `Beat Relaxtay's ${fmt(RXS)} with 3 balls. Tap Play.` : `Score ${fmt(G.L.target)} with 3 balls. Tap Play.`);
  LOGO.onload = draw; fitBox(); size(); const onRz = () => { fitBox(); size(); }; window.addEventListener('resize', onRz); raf = requestAnimationFrame(loop);
  return { destroy() { destroyed = true; cancelAnimationFrame(raf); if (RO) RO.disconnect(); document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); window.removeEventListener('resize', onRz); } };
}

function __rpSafeB() { /* fitscreen-20261108 */ try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }

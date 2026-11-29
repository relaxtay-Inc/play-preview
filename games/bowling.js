// Lane Bowling: 10-pin bowling in a Relaxtay game room. Swipe up from the ball: where you start sets the line, the swipe's direction aims,
// its speed sets how hard you throw and a curved swipe makes the ball hook. Pins scatter with real 2D physics; frames are scored the standard way.
// ---- lane physics (meters, top-down: x across the lane, z from the foul line toward the pins)
export const PP = { eb: .4, ep: .45, fu: 3, ff: 2.5, fr: 1.15, rot: .7, wob: .18, mp: 1.6 };
export const LW = 1.04, GUT = .24, LANE = 18.29, PIT = 19.35, BRAD = .109, PRAD = .061, DT = 1 / 240, HK = .5;
const RS = .2639, SP = .3048 / 2;
export const PINSPOTS = [[0, 0], [-SP, RS], [SP, RS], [-2 * SP, 2 * RS], [0, 2 * RS], [2 * SP, 2 * RS], [-3 * SP, 3 * RS], [-SP, 3 * RS], [SP, 3 * RS], [3 * SP, 3 * RS]].map(([x, d], i) => ({ n: i + 1, x, z: LANE + d }));
export function freshPins(stand) { return PINSPOTS.map(p => ({ n: p.n, x: p.x, z: p.z, vx: 0, vz: 0, up: stand ? stand.includes(p.n) : true, gone: stand ? !stand.includes(p.n) : false, ang: 0, wob: 0 })); }
export function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
// throw: {x (start), ang (rad, + = to the right), v (m/s), hook (-1..1, + = curves right)}
export function newRoll(pins, th, bumpers) { return { ball: { x: th.x, z: .3, vx: Math.sin(th.ang) * th.v, vz: Math.cos(th.ang) * th.v, hook: th.hook, gutter: false, done: false }, pins, t: 0, tAfter: 0, bumpers: !!bumpers, hit: false }; }
export function stepRoll(R, rnd) { const b = R.ball, dt = DT; R.t += dt;
  if (!b.done) {
    if (!b.gutter && b.z > 5.5 && b.z < LANE + .4) b.vx += b.hook * HK * dt;
    b.vz = Math.max(.5, b.vz - .12 * dt); b.x += b.vx * dt; b.z += b.vz * dt;
    if (!b.gutter && b.z < LANE - .5) { const edge = LW / 2 - BRAD * .2;
      if (Math.abs(b.x) > edge) { if (R.bumpers) { b.x = Math.sign(b.x) * edge; b.vx = -b.vx * .5 - Math.sign(b.x) * .05; b.hook *= .3; R.bumped = true; } else { b.gutter = true; b.x = Math.sign(b.x) * (LW / 2 + GUT / 2); b.vx = 0; } } }
    else if (!b.gutter && Math.abs(b.x) > LW / 2 + GUT * .5) { b.x = Math.sign(b.x) * (LW / 2 + GUT * .6); b.vx = 0; }
    if (b.z > PIT) b.done = true; }
  const P = R.pins; let moving = false;
  for (const p of P) { if (p.gone) continue; if (p.vx || p.vz) { const s = Math.hypot(p.vx, p.vz), ns = s - (p.up ? PP.fu : PP.ff) * dt; if (ns <= .01) { p.vx = p.vz = 0; } else { p.vx *= ns / s; p.vz *= ns / s; p.x += p.vx * dt; p.z += p.vz * dt; moving = true; } if (!p.up) p.ang += s * dt * 9; }
    if (Math.abs(p.x) > LW / 2 + GUT * .9) { p.x = Math.sign(p.x) * (LW / 2 + GUT * .9); p.vx = -p.vx * .45; p.up = false; }
    if (p.z > PIT + .1) { p.gone = true; p.up = false; } if (p.z < LANE - .9) { p.vz = Math.abs(p.vz) * .3; } }
  // ball vs pins
  if (!b.done && !b.gutter) for (const p of P) { if (p.gone) continue; const r = BRAD + (p.up ? PRAD : PRAD * PP.fr), dx = p.x - b.x, dz = p.z - b.z, d2 = dx * dx + dz * dz; if (d2 > r * r || d2 < 1e-12) continue;
    const d = Math.sqrt(d2), nx = dx / d, nz = dz / d, vn = (b.vx - p.vx) * nx + (b.vz - p.vz) * nz; R.hit = true;
    if (vn > 0) { const mb = 7, mp = PP.mp, j = (1 + PP.eb) * vn / (1 / mb + 1 / mp); b.vx -= j / mb * nx; b.vz -= j / mb * nz; p.vx += j / mp * nx; p.vz += j / mp * nz; knock(p, rnd, vn); }
    const o = r - d; p.x += nx * o * .8; p.z += nz * o * .8; b.x -= nx * o * .2; b.z -= nz * o * .2; }
  // pins vs pins
  for (let i = 0; i < P.length; i++) { const a = P[i]; if (a.gone) continue; for (let k = i + 1; k < P.length; k++) { const c = P[k]; if (c.gone) continue;
    const r = (a.up ? PRAD : PRAD * PP.fr) + (c.up ? PRAD : PRAD * PP.fr), dx = c.x - a.x, dz = c.z - a.z, d2 = dx * dx + dz * dz; if (d2 > r * r || d2 < 1e-12) continue;
    const d = Math.sqrt(d2), nx = dx / d, nz = dz / d, vn = (a.vx - c.vx) * nx + (a.vz - c.vz) * nz;
    if (vn > 0) { const j = (1 + PP.ep) * vn / 2; a.vx -= j * nx; a.vz -= j * nz; c.vx += j * nx; c.vz += j * nz; if (vn > .05) { knock(a, rnd, vn); knock(c, rnd, vn); } }
    const o = (r - d) / 2; a.x -= nx * o; a.z -= nz * o; c.x += nx * o; c.z += nz * o; } }
  if (b.done || b.gutter && b.z > LANE + .5) R.tAfter += dt;
  return !(b.done && !moving && R.tAfter > .25) && R.t < 9; }
function knock(p, rnd, vn) { if (!p.up) return; if (vn < PP.wob && rnd() < .5) { p.wob = .6; return; } p.up = false; const s = Math.hypot(p.vx, p.vz) || 1, ang = (rnd() - .5) * PP.rot, c = Math.cos(ang), sn = Math.sin(ang); const vx = p.vx * c - p.vz * sn, vz = p.vx * sn + p.vz * c; p.vx = vx * (1 + rnd() * .3); p.vz = vz * (1 + rnd() * .3); p.ang = Math.atan2(p.vx, p.vz); }
export function rollSim(stand, th, seed, bumpers) { const rnd = mulberry(seed), R = newRoll(freshPins(stand), th, bumpers); while (stepRoll(R, rnd)); const down = stand.filter(n => { const p = R.pins.find(q => q.n === n); return !p.up || p.gone; }); return { down, R }; }
// standard scoring: frames of rolls -> running totals
export function score(rolls, nFrames) { const out = []; let i = 0, tot = 0;
  for (let f = 0; f < nFrames; f++) { if (i >= rolls.length) break; const last = f === nFrames - 1;
    if (!last && rolls[i] === 10) { if (rolls.length < i + 3) { out.push(null); break; } tot += 10 + rolls[i + 1] + rolls[i + 2]; out.push(tot); i += 1; continue; }
    if (!last) { if (rolls.length < i + 2) { out.push(null); break; } const fr = rolls[i] + rolls[i + 1]; if (fr === 10) { if (rolls.length < i + 3) { out.push(null); break; } tot += 10 + rolls[i + 2]; } else tot += fr; out.push(tot); i += 2; continue; }
    const r = rolls.slice(i); const need = r[0] === 10 || r[0] + r[1] === 10 ? 3 : 2; if (r.length < need) { out.push(null); break; } tot += r.slice(0, need).reduce((a, b) => a + b, 0); out.push(tot); }
  return out; }
// which frame/ball is next for a roll list: {frame, ball, done, fresh}
export function nextBall(rolls, nFrames) { let i = 0;
  for (let f = 0; f < nFrames; f++) { const last = f === nFrames - 1;
    if (!last) { if (i >= rolls.length) return { frame: f, ball: 0, fresh: true }; if (rolls[i] === 10) { i++; continue; } if (i + 1 >= rolls.length) return { frame: f, ball: 1, fresh: false, left: 10 - rolls[i] }; i += 2; continue; }
    const r = rolls.slice(i); if (r.length === 0) return { frame: f, ball: 0, fresh: true };
    if (r.length === 1) return r[0] === 10 ? { frame: f, ball: 1, fresh: true } : { frame: f, ball: 1, fresh: false, left: 10 - r[0] };
    if (r.length === 2) { if (r[0] === 10) return r[1] === 10 ? { frame: f, ball: 2, fresh: true } : { frame: f, ball: 2, fresh: false, left: 10 - r[1] }; if (r[0] + r[1] === 10) return { frame: f, ball: 2, fresh: true }; return { done: true }; }
    return { done: true }; }
  return { done: true }; }
// Relaxtay's (and the test bot's) throw search: simulate candidate throws, keep the one that knocks the most down
export const SKILL = { easy: { noise: [.05, .0055, .35, .3], n: 30, top: 2 }, medium: { noise: [.025, .0032, .2, .17], n: 50, top: 4 }, hard: { noise: [.012, .0016, .1, .08], n: 80, top: 6 } };
export function* planGen(stand, level, bumpers, rnd = Math.random) { const L = SKILL[level] || SKILL.medium; let k = 0; const cands = [];
  const pinsUp = PINSPOTS.filter(p => stand.includes(p.n)), cx = pinsUp.reduce((a, p) => a + p.x, 0) / Math.max(1, pinsUp.length);
  const full = stand.length === 10;
  for (let i = 0; i < L.n; i++) { const hook = full ? (rnd() < .5 ? .5 + rnd() * .5 : -(.5 + rnd() * .5)) : (rnd() - .5) * 1.2, v = 7 + rnd() * 2.2, x = (rnd() - .5) * .7;
    // aim so the ball (with its hook) arrives at the target near the pins
    const tgt = full ? Math.sign(hook) * -.06 + (rnd() - .5) * .05 : cx + (rnd() - .5) * .25, tz = LANE - .3, tH = Math.max(0, (tz - 5.5) / v), hookDx = .5 * hook * HK * tH * tH;
    const ang = Math.atan2(tgt - hookDx - x, tz);
    let tot = 0; const sims = 3; for (let s = 0; s < sims; s++) tot += rollSim(stand, { x, ang, v, hook }, (rnd() * 1e9) | 0, bumpers).down.length;
    cands.push({ x, ang, v, hook, sc: tot / sims }); if (++k % 4 === 0) yield k; }
  cands.sort((a, b) => b.sc - a.sc); const top = cands.slice(0, L.top || 4);
  for (const c of top) { let tot = 0; for (let s = 0; s < 10; s++) { tot += rollSim(stand, noisy(c, level, rnd), (rnd() * 1e9) | 0, bumpers).down.length; if (s % 3 === 2) yield k; } c.sc2 = tot / 10; }
  top.sort((a, b) => b.sc2 - a.sc2); return top[0]; }
export function planNow(stand, level, bumpers) { const g = planGen(stand, level, bumpers); let r; do r = g.next(); while (!r.done); return r.value; }
export function noisy(th, level, rnd = Math.random) { const L = SKILL[level] || SKILL.medium, g = () => { let u = 0, v = 0; while (!u) u = rnd(); while (!v) v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.283 * v); };
  return { x: th.x + g() * L.noise[0], ang: th.ang + g() * L.noise[1], v: Math.max(4.5, th.v + g() * L.noise[2]), hook: Math.max(-1, Math.min(1, th.hook + g() * L.noise[3])) }; }

const MARK = (rolls, nF) => { const out = []; let i = 0; // per-frame marks: ['X'] / ['7','/'] / ['8','-'] and 10th up to 3
  const m = (v, prev) => v === 10 && prev == null ? 'X' : prev != null && prev + v === 10 ? '/' : v === 0 ? '-' : String(v);
  for (let f = 0; f < nF; f++) { if (i >= rolls.length) { out.push([]); continue; } const last = f === nF - 1;
    if (!last) { if (rolls[i] === 10) { out.push(['', 'X']); i++; continue; } const a = rolls[i], b = rolls[i + 1]; out.push([m(a), b == null ? '' : m(b, a)]); i += 2; continue; }
    const r = rolls.slice(i), s = []; for (let k = 0; k < r.length; k++) { const prev = k > 0 && r[k - 1] !== 10 && !(k === 2 && r[0] !== 10 && r[0] + r[1] === 10) && !(k === 2 && r[0] === 10 && r[1] === 10) ? r[k - 1] : null; s.push(r[k] === 10 && prev == null ? 'X' : m(r[k], k === 1 && r[0] === 10 ? null : prev)); } out.push(s); i = rolls.length; }
  return out; };
export function mount(stage, ctx) {
  const V = ctx.variant || {}, NF = V.frames || 10, vs = !!V.vs, level = V.ai || 'medium', GOAL = V.goal || 0, BUMP = !!V.bumpers, HOUSE = V.room || 'Acres & Arcades';
  const rowHtml = who => `<div class="bw-row" id="bwR${who}"><div class="bw-nm">${who === 'you' ? 'You' : 'Relaxtay'}</div>${Array.from({ length: NF }, (_, f) => `<div class="bw-f${f === NF - 1 ? ' l' : ''}"><div class="bw-m" data-f="${f}"></div><div class="bw-t" data-t="${f}"></div></div>`).join('')}<div class="bw-tot" data-tot>0</div></div>`;
  stage.innerHTML = `<style>
  .bw-wrap{display:flex;flex-direction:column;gap:8px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none}
  .bw-sb{background:var(--t50);border-radius:12px;padding:5px;display:flex;flex-direction:column;gap:4px}
  .bw-row{display:flex;gap:2px;align-items:stretch}.bw-row.on .bw-nm{color:var(--brand);}
  .bw-nm{flex:0 0 auto;width:${NF > 5 ? 54 : 74}px;font-weight:800;font-size:12px;color:var(--muted);display:flex;align-items:center;padding-left:4px;white-space:nowrap;overflow:hidden}
  .bw-f{flex:1 1 0;min-width:0;background:#fff;border-radius:5px;display:flex;flex-direction:column;align-items:stretch;overflow:hidden}.bw-f.l{flex:1.45 1 0}.bw-f.cur{box-shadow:inset 0 0 0 2px var(--brand)}
  .bw-m{height:17px;font:800 13px Manrope,system-ui,sans-serif;color:var(--brand-dd);display:flex;justify-content:flex-end;gap:1px;padding:1px 2px 0}.bw-m span{min-width:9px;text-align:center}
  .bw-t{height:19px;font:800 15px Manrope,system-ui,sans-serif;color:var(--ink);text-align:center;font-variant-numeric:tabular-nums}
  .bw-tot{flex:0 0 auto;width:38px;background:var(--brand);color:#fff;border-radius:5px;font:800 15px Manrope,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;font-variant-numeric:tabular-nums}
  .bw-box{position:relative;width:100%;height:clamp(320px,calc(100svh - 360px),1060px);border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#1d2527;touch-action:none}
  .bw-c{display:block;width:100%;height:100%;touch-action:none}
  .bw-ov{position:absolute;inset:0;display:flex;align-items:flex-start;justify-content:center;padding:18px;padding-top:max(18px,min(14%,90px));background:rgba(13,21,23,.35)}
  .bw-card{background:#fff;border-radius:22px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(13,21,23,.3);text-align:center;width:min(92%,420px)}
  .bw-card img{width:min(62%,220px);height:auto;display:block;margin:0 auto 10px}
  .bw-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:4px 0 6px}.bw-card p{margin:0 0 14px;color:var(--ink2);font-size:15px;line-height:1.4}
  .bw-card .k{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--brand);margin-bottom:2px}
  .bw-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  @media (max-width:600px){.bw-nm{width:${NF > 5 ? 34 : 60}px;font-size:10px;padding-left:2px}.bw-m{font-size:9px;height:13px;padding:1px 1px 0}.bw-m span{min-width:7px}.bw-t{font-size:11px;height:15px}.bw-tot{width:30px;font-size:13px}}
  </style><div class="bw-wrap"><div class="bw-sb">${rowHtml('you')}${vs ? rowHtml('rx') : ''}</div>
  <div class="bw-box" id="bwBox"><canvas class="bw-c" id="bwC" aria-label="A bowling lane with ten pins. Swipe up from the ball to bowl."></canvas>
  <div class="bw-ov" id="bwO"><div class="bw-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="k">${HOUSE} lanes</div><h3>Lane Bowling</h3><p>${vs ? `${NF} frames against Relaxtay. Higher score wins.` : `${NF} frames${BUMP ? ' with bumpers' : ''}. Score ${GOAL} or more to win.`}<br>Swipe up from the ball toward the pins. A faster swipe throws harder, and a curved swipe makes the ball hook.</p><button class="bw-go" id="bwGo">Bowl</button></div></div></div></div>`;
  const C = stage.querySelector('#bwC'), X = C.getContext('2d'), OV = stage.querySelector('#bwO'), BOX = stage.querySelector('#bwBox');
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo-white.png';
  let W = 0, H = 0, dpr = 1, Sx = 200, cxs = 0, Yb = 0, Yv = 0; const DY = 4.5, DXK = 12;
  function size() { const r = C.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, r.width); H = Math.max(200, r.height); C.width = Math.round(W * dpr); C.height = Math.round(H * dpr); Sx = Math.min(W * .9, H * .62) / (LW + 2 * GUT); cxs = W / 2; Yb = H * .87; Yv = -H * .02; draw(); }
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(C);
  function fitBox(scrollNow) { const top = document.querySelector('.top'), tab = document.querySelector('.tabbar'), topH = top ? top.getBoundingClientRect().height : 0,
      tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, wrap = BOX.parentElement, hudH = wrap.firstElementChild.getBoundingClientRect().height, vh = window.innerHeight, STE = document.getElementById('status'), stOff = STE ? Math.max(0, Math.min(80, wrap.getBoundingClientRect().top - STE.getBoundingClientRect().top)) : 0, fixed = stOff + hudH + 8 + 14;
    const avail = vh - topH - tabH - fixed, natural = vh - Math.max(tabH, __rpSafeB()) - (wrap.getBoundingClientRect().top + window.scrollY) - fixed + stOff, cap = 1060;
    const h = Math.max(300, Math.min(cap, natural)); BOX.style.height = Math.round(h) + 'px';
    if (scrollNow) { const wt = wrap.getBoundingClientRect().top; if (wt + fixed + h > vh - tabH + 2 || wt - stOff < topH) window.scrollTo({ top: Math.max(0, window.scrollY + wt - stOff - topH - 6), behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' }); } }
  const S = { state: 'ready', who: 'you', rolls: { you: [], rx: [] }, stand: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], pins: freshPins(), R: null, cz: 0, after: 0, msg: '', msgT: 0, big: 0, aimX: 0, drag: null, think: null, speed: 1, conf: [], lastThrow: null, sweep: 0 };
  const rnd = Math.random;
  // ---- projection
  const ky = z => DY / Math.max(.4, z - S.cz + DY), kx = z => DXK / Math.max(.4, z - S.cz + DXK);
  const P = (x, z) => [cxs + x * Sx * kx(z), Yv + (Yb - Yv) * ky(z)];
  function quad(x0, x1, z0, z1, fill) { const a = P(x0, z0), b = P(x1, z0), c = P(x1, z1), d = P(x0, z1); X.fillStyle = fill; X.beginPath(); X.moveTo(a[0], a[1]); X.lineTo(b[0], b[1]); X.lineTo(c[0], c[1]); X.lineTo(d[0], d[1]); X.closePath(); X.fill(); }
  function pinG(p) { const [sx, sy] = P(p.x, p.z), k = kx(p.z), w = .121 * Sx * k, h = .381 * Sx * k * .9;
    if (!p.up) { X.save(); X.translate(sx, sy - w * .35); X.rotate(p.ang + Math.PI / 2); X.fillStyle = 'rgba(0,0,0,.2)'; X.beginPath(); X.ellipse(2, 3, h * .5, w * .45, 0, 0, 7); X.fill(); X.fillStyle = '#e6ecee'; X.beginPath(); X.ellipse(0, 0, h * .5, w * .42, 0, 0, 7); X.fill(); X.fillStyle = '#017785'; X.fillRect(-h * .18, -w * .3, w * .25, w * .6); X.restore(); return; }
    const wob = p.wob > 0 ? Math.sin(p.wob * 30) * p.wob * .25 : 0; X.save(); X.translate(sx, sy); X.rotate(wob);
    X.fillStyle = 'rgba(0,0,0,.22)'; X.beginPath(); X.ellipse(w * .15, 0, w * .62, w * .2, 0, 0, 7); X.fill();
    X.fillStyle = '#ffffff'; X.beginPath(); X.moveTo(-w * .26, 0); X.bezierCurveTo(-w * .62, -h * .3, -w * .55, -h * .5, -w * .18, -h * .66); X.bezierCurveTo(-w * .14, -h * .74, -w * .3, -h * .86, -w * .2, -h * .95);
    X.arc(0, -h * .93, w * .21, Math.PI, 0); X.bezierCurveTo(w * .3, -h * .86, w * .14, -h * .74, w * .18, -h * .66); X.bezierCurveTo(w * .55, -h * .5, w * .62, -h * .3, w * .26, 0); X.closePath(); X.fill();
    X.strokeStyle = 'rgba(13,21,23,.35)'; X.lineWidth = Math.max(.7, w * .05); X.stroke();
    X.strokeStyle = '#017785'; X.lineWidth = Math.max(1, h * .035); for (const f of [.7, .76]) { X.beginPath(); X.moveTo(-w * .17, -h * f); X.lineTo(w * .17, -h * f); X.stroke(); }
    X.fillStyle = 'rgba(13,21,23,.06)'; X.beginPath(); X.ellipse(w * .18, -h * .35, w * .12, h * .2, 0, 0, 7); X.fill(); X.restore(); }
  function ballG(b, mine) { const [sx, sy] = P(b.x, b.z), r = BRAD * Sx * kx(b.z); X.fillStyle = 'rgba(0,0,0,.28)'; X.beginPath(); X.ellipse(sx + r * .2, sy, r * 1.05, r * .35, 0, 0, 7); X.fill();
    const g = X.createRadialGradient(sx - r * .35, sy - r * 1.35, r * .1, sx, sy - r, r * 1.1); g.addColorStop(0, mine ? '#3cb0bc' : '#56616a'); g.addColorStop(1, mine ? '#015a64' : '#0d1517'); X.fillStyle = g; X.beginPath(); X.arc(sx, sy - r, r, 0, 7); X.fill();
    const sp = S.R ? S.R.t * 9 : 0; X.fillStyle = 'rgba(0,0,0,.55)'; for (const [a, d] of [[0, .45], [.5, .45], [-.4, .2]]) { const ax = Math.cos(a + sp) * d * r * .8; X.beginPath(); X.arc(sx + ax, sy - r - r * .3 + d * r * .3, r * .12, 0, 7); X.fill(); } }
  function draw() { if (!W) return; X.setTransform(dpr, 0, 0, dpr, 0, 0);
    const bg = X.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0d1517'); bg.addColorStop(1, '#2a3437'); X.fillStyle = bg; X.fillRect(0, 0, W, H);
    const zf = PIT + .4, gw = LW / 2 + GUT;
    quad(-gw - .25, gw + .25, -1, zf, '#151c1e');
    quad(-gw, -LW / 2, -1, LANE + .9, '#3d4548'); quad(LW / 2, gw, -1, LANE + .9, '#3d4548');
    if (BUMP) { quad(-LW / 2 - .05, -LW / 2 + .02, .5, LANE - .5, '#017785'); quad(LW / 2 - .02, LW / 2 + .05, .5, LANE - .5, '#017785'); }
    quad(-LW / 2, LW / 2, -1, LANE + .9, '#e3e9eb'); quad(-LW / 2, LW / 2, LANE - .55, LANE + .9, '#f2f6f7');
    X.strokeStyle = 'rgba(13,21,23,.07)'; X.lineWidth = 1; for (let i = 1; i < 13; i++) { const x = -LW / 2 + LW * i / 13, a = P(x, -1), b = P(x, LANE + .9); X.beginPath(); X.moveTo(a[0], a[1]); X.lineTo(b[0], b[1]); X.stroke(); }
    // foul line, dots, arrows
    { const a = P(-LW / 2, 0), b = P(LW / 2, 0); X.strokeStyle = '#0d1517'; X.lineWidth = 3; X.beginPath(); X.moveTo(a[0], a[1]); X.lineTo(b[0], b[1]); X.stroke(); }
    X.fillStyle = '#017785'; for (let i = -3; i <= 3; i++) { const x = i * LW / 8.2, [sx, sy] = P(x, 4.6 - Math.abs(i) * .3), k = kx(4.6); X.beginPath(); X.moveTo(sx, sy - 9 * k * Sx / 180); X.lineTo(sx + 4 * k * Sx / 180, sy + 5 * k * Sx / 180); X.lineTo(sx - 4 * k * Sx / 180, sy + 5 * k * Sx / 180); X.closePath(); X.fill(); }
    for (let i = -2; i <= 2; i++) { const [sx, sy] = P(i * LW / 8.2, 2), k = kx(2); X.beginPath(); X.arc(sx, sy, Math.max(1, 2 * k * Sx / 180), 0, 7); X.fill(); }
    // masking panel above the pit
    { const a = P(-gw - .25, zf), b = P(gw + .25, zf), pz = LANE + .8, bot = P(0, pz)[1] - .381 * Sx * kx(pz) * .9 - 8, ph = Math.min((b[0] - a[0]) * .3, bot), top = bot - ph;
      X.fillStyle = '#0d1517'; X.fillRect(a[0], -2, b[0] - a[0], bot + 2); X.fillStyle = '#017785'; X.fillRect(a[0], bot - 3, b[0] - a[0], 3);
      if (LOGO.complete && LOGO.naturalWidth && ph > 24) { const lw = Math.min((b[0] - a[0]) * .4, ph * 1.6), lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.drawImage(LOGO, (a[0] + b[0]) / 2 - lw / 2, top + ph * .38 - lh / 2, lw, lh); }
      X.fillStyle = 'rgba(255,255,255,.7)'; X.font = `800 ${Math.max(8, Math.round(Math.min(ph * .14, (b[0] - a[0]) * .04)))}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(HOUSE.toUpperCase() + ' LANES', (a[0] + b[0]) / 2, top + ph * .76); }
    // aim guide
    const ball = S.R ? S.R.ball : { x: S.aimX, z: .3 };
    if (S.drag && S.drag.th && S.state === 'aim') { const th = S.drag.th; X.setLineDash([6, 6]); X.strokeStyle = 'rgba(1,119,133,.8)'; X.lineWidth = 3; X.beginPath(); let x = th.x, z = .3, vx = Math.sin(th.ang), vz = Math.cos(th.ang); const st = P(x, z); X.moveTo(st[0], st[1]);
      for (let i = 0; i < 60; i++) { z += .3; x += vx / vz * .3; if (z > 5.5) x += th.hook * HK * .5 * (.3 / th.v) * (.3 / th.v) * 2 * ((z - 5.5) / .3); const q = P(x, z); X.lineTo(q[0], q[1]); if (z > LANE - .5 || Math.abs(x) > LW / 2) break; } X.stroke(); X.setLineDash([]); }
    const items = S.pins.filter(p => !p.gone).map(p => ({ z: p.z, f: () => pinG(p) })); if (!(S.R && S.R.ball.done) && S.state !== 'ready' || S.state === 'ready') items.push({ z: ball.z, f: () => ballG(ball, S.who === 'you') });
    items.sort((a, b) => b.z - a.z).forEach(i => i.f());
    // pin diagram
    { const d = Math.min(W, H) * .028, x0 = W - d * 5.6, y0 = d * 1.4; X.fillStyle = 'rgba(13,21,23,.55)'; X.beginPath(); X.roundRect ? X.roundRect(x0 - d * 1.2, y0 - d * 1.1, d * 6.8, d * 5.6, d) : X.rect(x0 - d * 1.2, y0 - d * 1.1, d * 6.8, d * 5.6); X.fill();
      for (const sp of PINSPOTS) { const row = Math.round((sp.z - LANE) / .2639), px = x0 + d * 2.2 + sp.x / .1524 * d * .75, py = y0 + d * 3.2 - row * d * 1.05; const up = S.pins.find(p => p.n === sp.n); X.fillStyle = up && up.up && !up.gone ? '#ffffff' : 'rgba(255,255,255,.18)'; X.beginPath(); X.arc(px, py, d * .38, 0, 7); X.fill(); } }
    for (const c of S.conf) { X.fillStyle = c.c; X.save(); X.translate(c.x, c.y); X.rotate(c.a); X.fillRect(-4, -2, 8, 4); X.restore(); }
    if (S.msgT > 0 && S.msg) { const big = S.big; X.font = `800 ${big ? (W < 500 ? 34 : 48) : (W < 500 ? 16 : 20)}px ${big ? 'Gilda,Georgia,serif' : 'Manrope,system-ui,sans-serif'}`; const mw = X.measureText(S.msg).width + 40, mh = big ? (W < 500 ? 58 : 76) : (W < 500 ? 38 : 46), my = H * .44 - mh / 2; X.globalAlpha = Math.min(1, S.msgT * 3); X.fillStyle = big ? 'rgba(1,119,133,.95)' : 'rgba(13,21,23,.86)'; X.beginPath(); X.roundRect ? X.roundRect(W / 2 - mw / 2, my, mw, mh, mh / 2) : X.rect(W / 2 - mw / 2, my, mw, mh); X.fill(); X.fillStyle = '#fff'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(S.msg, W / 2, my + mh / 2 + 1); X.globalAlpha = 1; }
    if (S.state === 'aim' && S.who === 'you' && !S.drag) { const [sx, sy] = P(S.aimX, .3); X.fillStyle = 'rgba(13,21,23,.75)'; X.font = `800 ${W < 500 ? 13 : 15}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.fillText('Swipe up from the ball', sx, H - 16); } }
  function say(m, t = 1.3, big = 0) { S.msg = m; S.msgT = t; S.big = big; }
  function boom() { for (let k = 0; k < 40; k++) S.conf.push({ x: W / 2, y: H * .42, vx: (Math.random() - .5) * 600, vy: -Math.random() * 500, a: Math.random() * 6, c: ['#017785', '#0d1517', '#ffffff', '#80c6ce'][k % 4], life: 1.4 }); }
  // ---- scoreboard
  function board() { for (const who of vs ? ['you', 'rx'] : ['you']) { const row = stage.querySelector('#bwR' + who), rolls = S.rolls[who], mk = MARK(rolls, NF), sc = score(rolls, NF), nb = nextBall(rolls, NF);
      row.classList.toggle('on', S.state !== 'over' && S.who === who);
      row.querySelectorAll('.bw-f').forEach((el, f) => { el.classList.toggle('cur', S.state !== 'over' && S.state !== 'ready' && S.who === who && !nb.done && nb.frame === f); el.querySelector('.bw-m').innerHTML = (mk[f] || []).map(s => `<span>${s}</span>`).join(''); const t = sc[f]; el.querySelector('.bw-t').textContent = t == null ? '' : t; });
      const done = sc.filter(v => v != null); row.querySelector('[data-tot]').textContent = done.length ? done[done.length - 1] : 0; } }
  const total = who => { const s = score(S.rolls[who], NF).filter(v => v != null); return s.length ? s[s.length - 1] : 0; };
  // ---- turns
  function setupBall() { const nb = nextBall(S.rolls[S.who], NF); if (nb.done) return end(); S.curFrame = nb.frame; if (nb.fresh) { S.stand = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; S.pins = freshPins(); }
    else { S.pins = S.pins.filter(p => p.up && !p.gone).map(p => ({ ...p, vx: 0, vz: 0, wob: 0 })); S.stand = S.pins.map(p => p.n); }
    S.R = null; S.aimX = S.who === 'you' ? S.aimX : 0; S.state = 'aim'; board();
    const fr = `Frame ${nb.frame + 1}${nb.ball ? `, ball ${nb.ball + 1}` : ''}`;
    if (S.who === 'you') ctx.status(`${fr}: swipe up from the ball${nb.fresh ? '' : ` for the ${S.stand.length} pin${S.stand.length > 1 ? 's' : ''} left`}.`);
    else { ctx.status(`${fr}: Relaxtay is bowling…`); S.think = { gen: planGen(S.stand, level, BUMP), t: 0 }; } }
  function bowl(th) { S.lastThrow = th; S.R = newRoll(S.pins, th, BUMP); S.state = 'roll'; S.cz = 0; S.drag = null; }
  function rollDone() { const R = S.R, down = S.stand.filter(n => { const p = R.pins.find(q => q.n === n); return !p.up || p.gone; }).length, who = S.who, nb = nextBall(S.rolls[who], NF);
    S.rolls[who].push(down); const left = S.stand.length - down;
    if (nb.fresh && down === 10) { say('Strike!', 1.6, 1); boom(); } else if (!nb.fresh && left === 0) { say('Spare!', 1.5, 1); boom(); }
    else if (R.ball.gutter && down === 0) say('Gutter ball', 1.3); else say(down === 0 ? 'No pins' : `${down} pin${down > 1 ? 's' : ''}`, 1.2);
    S.state = 'after'; S.after = 1.5; board(); }
  function afterDone() { const who = S.who, nb = nextBall(S.rolls[who], NF);
    if (!nb.done && nb.frame === S.curFrame) return setupBall();   // same frame, next ball
    if (!vs) return nb.done ? end() : setupBall();
    const other = who === 'you' ? 'rx' : 'you', od = nextBall(S.rolls[other], NF).done;
    if (nb.done && od) return end();
    if (who === 'you' && !od) { S.who = 'rx'; return setupBall(); }
    if (who === 'rx' && !od) { S.who = 'you'; return setupBall(); }
    return setupBall(); }
  function thinkTick(dt) { const T = S.think; if (!T) return; T.t += dt;
    if (T.gen) { const t0 = performance.now(); while (performance.now() - t0 < 6) { const r = T.gen.next(); if (r.done) { T.plan = noisy(r.value, level); T.gen = null; break; } } return; }
    const k = Math.min(1, T.t / 1.1); S.aimX = T.plan.x * k; if (T.t > 1.2 / S.speed && T.t > .6) { S.think = null; bowl(T.plan); } }
  function update(dt) { S.msgT = Math.max(0, S.msgT - dt);
    for (const c of S.conf) { c.vy += 700 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.a += dt * 7; c.life -= dt; } S.conf = S.conf.filter(c => c.life > 0);
    if (S.state === 'roll') { let n = Math.round(dt / DT); while (n-- > 0) { if (!stepRoll(S.R, rnd)) { rollDone(); break; } }
      for (const p of S.pins) if (p.wob > 0) p.wob = Math.max(0, p.wob - dt);
      const bz = S.R ? S.R.ball.z : 0; S.cz += (Math.max(0, Math.min(11.5, (bz - 4) * .85)) - S.cz) * Math.min(1, dt * 6); }
    else if (S.state === 'after') { S.after -= dt; if (S.after < .5) S.cz += (0 - S.cz) * Math.min(1, dt * 5); if (S.after <= 0) { S.cz = 0; afterDone(); } }
    else if (S.state === 'aim' && S.who === 'rx') thinkTick(dt); }
  let raf = 0, lastT = 0, done = false, destroyed = false; const fps = { n: 0, t: 0, frames: 0, slow: 0, last: 0, cost: 0 };
  function loop(t) { raf = 0; if (done) return; const dtr = lastT ? (t - lastT) / 1000 : 1 / 60; lastT = t; const dt = Math.min(1 / 30, dtr) * S.speed;
    fps.frames++; if (fps.last && t - fps.last > 25) fps.slow++; fps.last = t; fps.n++; fps.t += dtr; if (fps.t >= 1) { api.fps = Math.round(fps.n / fps.t); fps.n = 0; fps.t = 0; }
    const c0 = performance.now(); update(dt); draw(); fps.cost = fps.cost * .95 + (performance.now() - c0) * .05; raf = requestAnimationFrame(loop); }
  function card(title, text) { OV.innerHTML = `<div class="bw-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="k">${HOUSE} lanes</div><h3>${title}</h3><p>${text}</p></div>`; OV.style.display = ''; }
  function end() { if (S.state === 'over') return; S.state = 'over'; board(); draw(); const me = total('you'), rx = total('rx'), strikes = S.rolls.you.filter(v => v === 10).length;
    if (vs) { if (me > rx) { card('You beat Relaxtay!', `${me} to ${rx}.`); ctx.status(`You won ${me} to ${rx}!`); setTimeout(() => !destroyed && ctx.win({ text: `You beat Relaxtay ${me} to ${rx} at Lane Bowling in the ${HOUSE} lanes!`, score: me * 10 }), 1200); }
      else { const tie = me === rx; card(tie ? 'Draw' : 'Relaxtay won', `${me} to ${rx}.`); ctx.status(tie ? `Draw, ${me} to ${rx}.` : `Relaxtay won ${rx} to ${me}.`); setTimeout(() => !destroyed && ctx.lose({ title: tie ? 'Draw' : 'Relaxtay won', text: `${tie ? 'A tie' : `Relaxtay bowled ${rx} and you bowled ${me}`}. Aim just to one side of the front pin, and add a little curve.` }), 1200); }
      return; }
    if (me >= GOAL) { card('Nice bowling!', `You scored ${me}${strikes ? ` with ${strikes} strike${strikes > 1 ? 's' : ''}` : ''}.`); ctx.status(`You scored ${me}!`); setTimeout(() => !destroyed && ctx.win({ text: `You bowled ${me} in ${NF} frames at the ${HOUSE} lanes${strikes ? `, with ${strikes} strike${strikes > 1 ? 's' : ''}` : ''}!`, score: me * 10 }), 1200); }
    else { card('Not this time', `You scored ${me}. You needed ${GOAL}.`); ctx.status(`You scored ${me} of the ${GOAL} you needed.`); setTimeout(() => !destroyed && ctx.lose({ title: 'Not this time', text: `You bowled ${me} and needed ${GOAL}. Swipe straight and fast toward the front pin, a little to one side.` }), 1200); } }
  function start() { if (S.state !== 'ready') return; fitBox(true); OV.style.display = 'none'; lastT = 0; S.who = 'you'; setupBall(); raf = raf || requestAnimationFrame(loop); }
  stage.querySelector('#bwGo').addEventListener('click', start);
  // ---- swipe to bowl
  const laneX = sx => (sx - cxs) / (Sx * kx(.3));
  function throwOf(pts) { const a = pts[0], b = pts[pts.length - 1], dx = b.x - a.x, dy = a.y - b.y; if (dy < 30) return null;
    const dur = Math.max(.06, (b.t - a.t) / 1000), vn = (dy / H) / dur, v = Math.max(4.5, Math.min(10.5, 4.5 + vn * 2));
    const mid = pts[Math.floor(pts.length / 2)], h1 = Math.atan2(mid.x - a.x, Math.max(1, a.y - mid.y)), h2 = Math.atan2(b.x - mid.x, Math.max(1, mid.y - b.y)), turn = h2 - h1;
    const hook = pts.length >= 5 ? Math.max(-1, Math.min(1, turn / .5)) : 0, ang = Math.max(-.09, Math.min(.09, dx / dy * .09));
    const x = Math.max(-LW / 2 + BRAD, Math.min(LW / 2 - BRAD, laneX(a.x))); return { x, ang, v, hook: Math.abs(hook) < .08 ? 0 : hook }; }
  const loc = e => { const r = C.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() }; };
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('.bw-card')) return; e.preventDefault(); if (S.state !== 'aim' || S.who !== 'you') return;
    const p = loc(e); S.drag = { id: e.pointerId, pts: [p], th: null }; S.aimX = Math.max(-LW / 2 + BRAD, Math.min(LW / 2 - BRAD, laneX(p.x))); try { BOX.setPointerCapture(e.pointerId); } catch (_) { } });
  BOX.addEventListener('pointermove', e => { const d = S.drag; if (!d || d.id !== e.pointerId) return; const p = loc(e); d.pts.push(p); if (d.pts.length > 80) d.pts.splice(1, 1); d.th = throwOf(d.pts); });
  BOX.addEventListener('pointerup', e => { const d = S.drag; if (!d || d.id !== e.pointerId) return; d.pts.push(loc(e)); const th = throwOf(d.pts); S.drag = null; if (!th) { say('Swipe up toward the pins', 1.2); return; } bowl(th); });
  BOX.addEventListener('pointercancel', () => { S.drag = null; });
  BOX.addEventListener('touchmove', e => { if (S.state !== 'ready') e.preventDefault(); }, { passive: false });
  const kd = e => { if ((e.key === 'Enter' || e.key === ' ') && S.state === 'ready') { e.preventDefault(); start(); } };
  document.addEventListener('keydown', kd);
  ctx.status(vs ? `${NF} frames against Relaxtay. Tap Bowl.` : `Bowl ${NF} frames and score ${GOAL}+. Tap Bowl.`);
  const api = stage._bowling = { S, start, planNow: lv => planNow(S.stand, lv || 'hard', BUMP), throwOf, geo: () => ({ W, H, Sx, cxs, kx0: kx(.3), ball: P(S.aimX, .3) }), score, fps: 0, fpsStats: fps };
  LOGO.onload = draw; fitBox(false); size(); board(); const onRz = () => fitBox(false); window.addEventListener('resize', onRz);
  raf = requestAnimationFrame(loop);
  return { destroy() { destroyed = true; done = true; cancelAnimationFrame(raf); if (RO) RO.disconnect(); document.removeEventListener('keydown', kd); window.removeEventListener('resize', onRz); } };
}

function __rpSafeB() { /* fitscreen-20261108 */ try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }

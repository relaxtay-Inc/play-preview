// Resort Kart: an original top-down kart race around Relaxtay resort tracks vs Relaxtay 1, 2 and 3 (Nov 8 2026, console-kart).
// The kart drives itself. Steer with Left / Right (or drag on the track), hold Drift through a turn to charge a mini boost, and
// let go to fire it. Drive through item boxes for a Speed boost, a Pool noodle to drop behind you, or a Shield.
// Pure engine first (buildTrack / newRace / step), so a race can be checked without the page.
const TAU = Math.PI * 2;
export const LAPS = 3;
export const TRACKS = {
  bella: { name: 'Bella Bella Loop', hw: 86, pts: [[0, 0], [700, -40], [1150, 40], [1380, 330], [1300, 700], [950, 860], [520, 760], [180, 900], [-250, 820], [-420, 480], [-330, 140]], boxes: [0.2, 0.52, 0.8], deco: 1 },
  chill: { name: 'Chill & Thrill Circuit', hw: 80, pts: [[0, 0], [620, 0], [980, 120], [1120, 420], [880, 640], [560, 560], [380, 760], [560, 1020], [980, 1060], [1260, 1240], [1100, 1520], [520, 1560], [-60, 1460], [-380, 1120], [-300, 760], [-460, 420], [-330, 110]], boxes: [0.14, 0.4, 0.66, 0.86], deco: 2 },
  golden: { name: 'Golden Sands Speedway', hw: 76, pts: [[0, 0], [560, -60], [900, 80], [940, 380], [660, 520], [700, 780], [1060, 860], [1380, 700], [1660, 820], [1680, 1180], [1320, 1400], [820, 1320], [420, 1480], [20, 1380], [-160, 1040], [120, 820], [80, 520], [-280, 380], [-300, 80]], boxes: [0.12, 0.34, 0.56, 0.78, 0.92], deco: 3 },
};
export const ITEMS = { boost: 'Speed boost', noodle: 'Pool noodle', shield: 'Shield' };
export const PHYS = { vmax: 430, accel: 1.5, turn: 2.55, driftTurn: 1.3, grip: 9, driftGrip: 3.2, offTop: .52, boostMul: 1.5, r: 19 };
export function buildTrack(id) {
  const T = TRACKS[id], P = T.pts, n = P.length, S = [];
  // closed Catmull-Rom spline, sampled every ~12 units
  for (let i = 0; i < n; i++) { const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n], seg = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), m = Math.max(4, Math.round(seg / 12));
    for (let k = 0; k < m; k++) { const t = k / m, t2 = t * t, t3 = t2 * t; const f = (a, b, c, d) => .5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3); S.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); } }
  const N = S.length, tan = [], cum = [0]; let len = 0;
  for (let i = 0; i < N; i++) { const a = S[i], b = S[(i + 1) % N], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; tan.push([dx / l, dy / l]); len += l; cum.push(len); }
  // how sharp the track bends ahead of each point (used by Relaxtay to slow for turns)
  const curv = new Float32Array(N); for (let i = 0; i < N; i++) { const a = tan[i], b = tan[(i + 8) % N]; curv[i] = Math.acos(Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1]))); }
  const boxes = []; for (const f of T.boxes) { const i = Math.floor(f * N) % N, nx = -tan[i][1], ny = tan[i][0]; for (const o of [-.55, 0, .55]) boxes.push({ x: S[i][0] + nx * o * T.hw, y: S[i][1] + ny * o * T.hw, t: 0 }); }
  let minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9; for (const [x, y] of S) { minX = Math.min(minX, x); minY = Math.min(minY, y); maxX = Math.max(maxX, x); maxY = Math.max(maxY, y); }
  return { id, name: T.name, hw: T.hw, S, N, tan, curv, len, cum, boxes, bounds: [minX, minY, maxX, maxY], decoSeed: T.deco };
}
export function nearest(K, x, y, from) { let best = 1e18, bi = 0;
  if (from == null) { for (let i = 0; i < K.N; i++) { const d = (K.S[i][0] - x) ** 2 + (K.S[i][1] - y) ** 2; if (d < best) { best = d; bi = i; } } }
  else for (let j = -40; j <= 40; j++) { const i = (from + j + K.N) % K.N, d = (K.S[i][0] - x) ** 2 + (K.S[i][1] - y) ** 2; if (d < best) { best = d; bi = i; } }
  return { i: bi, d: Math.sqrt(best) }; }
const SKILL = { easy: .76, medium: .86, hard: .93 };
export function newRace(K, o = {}) {
  const n = o.trial ? 1 : 4, karts = [];
  for (let k = 0; k < n; k++) { const back = 4 + Math.floor(k / 2) * 5, i = (K.N - back) % K.N, nx = -K.tan[i][1], ny = K.tan[i][0], side = (k % 2 ? 1 : -1) * K.hw * .42;
    const a = Math.atan2(K.tan[i][1], K.tan[i][0]);
    karts.push({ id: k, name: k === 0 ? 'You' : 'Relaxtay ' + k, ai: k > 0, x: K.S[i][0] + nx * side, y: K.S[i][1] + ny * side, a, vx: 0, vy: 0, vf: 0, idx: i, lap: 0, half: true, prog: 0,
      spin: 0, boost: 0, shield: 0, item: null, drift: false, dch: 0, dsg: 0, fin: 0, place: 0, lane: (k - 1.5) * .25, useT: 1.5 + k, off: false, skill: k ? SKILL[o.diff || 'medium'] * (1 - (k - 1) * .018) : 1 }); }
  // the player starts at the back on harder levels
  if (!o.trial && o.diff !== 'easy') { const p = karts[0], q = karts[3]; for (const f of ['x', 'y', 'a', 'idx']) [p[f], q[f]] = [q[f], p[f]]; }
  return { t: 0, karts, noodles: [], boxes: K.boxes.map(b => ({ ...b })), over: '', ev: [], trial: !!o.trial, diff: o.diff || 'medium', order: [], doneAt: 0, seed: o.seed || 7 };
}
function rnd(R) { R.seed = (R.seed * 16807) % 2147483647; return R.seed / 2147483647; }
function aiInput(R, K, k) {
  const look = Math.round(10 + k.vf / 28), i = (k.idx + look) % K.N, nx = -K.tan[i][1], ny = K.tan[i][0];
  const tx = K.S[i][0] + nx * k.lane * K.hw, ty = K.S[i][1] + ny * k.lane * K.hw;
  // steer toward the point ahead; dodge pool noodles lying close in front
  let want = Math.atan2(ty - k.y, tx - k.x);
  for (const nd of R.noodles) { const dx = nd.x - k.x, dy = nd.y - k.y, d = Math.hypot(dx, dy); if (d < 160 && d > 1) { const f = (dx * Math.cos(k.a) + dy * Math.sin(k.a)) / d; if (f > .6) { const side = (dx * -Math.sin(k.a) + dy * Math.cos(k.a)) > 0 ? -1 : 1; want += side * .35; } } }
  let da = want - k.a; while (da > Math.PI) da -= TAU; while (da < -Math.PI) da += TAU;
  const steer = Math.max(-1, Math.min(1, da * 3.2));
  let cv = 0; for (let j = 0; j < 30; j += 5) cv = Math.max(cv, K.curv[(k.idx + j) % K.N]);
  const drift = R.diff !== 'easy' && cv > .55 && k.vf > 260 && Math.abs(da) > .12;
  let use = false; k.useT -= 1 / 60;
  if (k.item && k.useT <= 0) { if (k.item === 'shield') use = true; else if (k.item === 'boost') use = cv < .25; else if (k.item === 'noodle') use = R.karts.some(o => o !== k && o.prog < k.prog && k.prog - o.prog < 30); if (k.useT < -6) use = true; }
  return { steer, drift, item: use, brake: cv > 1.0 && k.vf > 300 ? .25 : 0 };
}
export function step(R, K, inputs, dt = 1 / 60) {
  if (R.over) return R; R.t += dt; const P = PHYS;
  for (const k of R.karts) {
    const inp = k.ai ? aiInput(R, K, k) : (inputs || {});
    if (k.fin) { k.vf *= .985; k.x += Math.cos(k.a) * k.vf * dt; k.y += Math.sin(k.a) * k.vf * dt; continue; }
    const nr = nearest(K, k.x, k.y, k.idx); const prevIdx = k.idx; k.idx = nr.i; k.off = nr.d > K.hw;
    // laps: crossing the line forward counts once the kart has gone round past halfway
    if (k.idx > K.N * .4 && k.idx < K.N * .6) k.half = true;
    if (prevIdx > K.N * .8 && k.idx < K.N * .2 && k.half) { k.lap++; k.half = false; R.ev.push({ e: 'lap', k: k.id, lap: k.lap }); if (k.lap > LAPS) { k.fin = R.t; R.order.push(k.id); k.place = R.order.length; R.ev.push({ e: 'fin', k: k.id }); } }
    if (prevIdx < K.N * .2 && k.idx > K.N * .8 && !k.half) { k.lap--; k.half = true; }
    k.prog = k.lap * K.N + k.idx - (k.lap === 0 ? K.N : 0);
    if (k.spin > 0) { k.spin -= dt; k.a += 10 * dt; k.vf *= Math.pow(.3, dt); const vx = Math.cos(k.a) * k.vf, vy = Math.sin(k.a) * k.vf; k.x += (k.vx * .8 + vx * .2) * dt; k.y += (k.vy * .8 + vy * .2) * dt; k.vx *= .96; k.vy *= .96; k.drift = false; k.dch = 0; continue; }
    if (R.t < 0) continue;
    if (k.boost > 0) k.boost -= dt; if (k.shield > 0) k.shield -= dt;
    const rb = k.ai && !R.trial ? (k.prog > R.karts[0].prog + 40 ? .97 : k.prog < R.karts[0].prog - 80 ? 1.04 : 1) : 1;
    const top = P.vmax * k.skill * rb * (k.off ? P.offTop : 1) * (k.boost > 0 ? P.boostMul : 1) * (1 - (inp.brake || 0)) * (k.ai && R.diff === 'easy' ? 1 : 1);
    // forward speed toward top speed (auto gas)
    let fx = Math.cos(k.a), fy = Math.sin(k.a), vf = k.vx * fx + k.vy * fy, vl = -k.vx * fy + k.vy * fx;
    if (vf < top) vf += (top - vf) * Math.min(1, dt * P.accel * (k.boost > 0 ? 3 : 1)); else vf += (top - vf) * Math.min(1, dt * 2.2);
    const s = Math.max(-1, Math.min(1, inp.steer || 0));
    // drift: hold it while turning at speed; the kart slides and builds a mini boost
    const wantDrift = !!inp.drift && vf > 210 && (k.drift ? true : Math.abs(s) > .3);
    if (wantDrift && !k.drift) { k.drift = true; k.dsg = Math.sign(s) || 1; k.dch = 0; R.ev.push({ e: 'drift', k: k.id }); }
    if (!wantDrift && k.drift) { k.drift = false; if (k.dch > 1.0) { k.boost = Math.max(k.boost, .95); R.ev.push({ e: 'mt2', k: k.id }); } else if (k.dch > .5) { k.boost = Math.max(k.boost, .5); R.ev.push({ e: 'mt1', k: k.id }); } k.dch = 0; }
    const tr = P.turn * Math.min(1, .35 + vf / 260);
    let om = s * tr; if (k.drift) { om = (s * .85 + k.dsg * .15) * tr * P.driftTurn; k.dch += dt * (Math.abs(s) > .2 ? 1 : .4); }
    k.a += om * dt; if (Math.abs(s) > .6 && !k.drift) vf -= vf * .12 * dt;
    // new heading: the speed follows it, sideways slip fades (slowly while drifting)
    vl *= Math.exp(-dt * (k.drift ? P.driftGrip : P.grip));
    if (k.drift) vl += -k.dsg * vf * .3 * dt;
    fx = Math.cos(k.a); fy = Math.sin(k.a); k.vf = vf; k.vx = fx * vf - fy * vl; k.vy = fy * vf + fx * vl;
    k.x += k.vx * dt; k.y += k.vy * dt;
    // the fence around the course
    if (nr.d > K.hw + 110) { const c = K.S[k.idx], dx = k.x - c[0], dy = k.y - c[1], d = Math.hypot(dx, dy) || 1, lim = K.hw + 110; k.x = c[0] + dx / d * lim; k.y = c[1] + dy / d * lim; k.vx *= .5; k.vy *= .5; if (!k.ai && !k.bonk) R.ev.push({ e: 'bonk', k: k.id }); }
    // item boxes
    for (const b of R.boxes) { if (b.t > 0) continue; if ((b.x - k.x) ** 2 + (b.y - k.y) ** 2 < 30 * 30) { b.t = 2.5; if (!k.item) { const place = R.karts.filter(o => o.prog > k.prog).length, r = rnd(R);
          k.item = R.trial ? 'boost' : place >= 2 ? (r < .6 ? 'boost' : r < .85 ? 'shield' : 'noodle') : place === 0 ? (r < .55 ? 'noodle' : r < .8 ? 'shield' : 'boost') : (r < .4 ? 'boost' : r < .7 ? 'noodle' : 'shield');
          k.useT = .8 + rnd(R) * 2.5; R.ev.push({ e: 'item', k: k.id, item: k.item }); } } }
    if (inp.item && k.item) { const it = k.item; k.item = null;
      if (it === 'boost') { k.boost = 1.4; } else if (it === 'shield') { k.shield = 7; } else { R.noodles.push({ x: k.x - Math.cos(k.a) * 34, y: k.y - Math.sin(k.a) * 34, a: k.a + Math.PI / 2, t: 0, by: k.id }); }
      R.ev.push({ e: 'use', k: k.id, item: it }); }
  }
  for (const b of R.boxes) if (b.t > 0) b.t -= dt;
  // pool noodles: run into one and you spin, unless your shield takes it
  for (const nd of R.noodles) { nd.t += dt; if (nd.hit) continue; for (const k of R.karts) { if (k.fin || (nd.by === k.id && nd.t < .6)) continue; if ((nd.x - k.x) ** 2 + (nd.y - k.y) ** 2 < 30 * 30) { nd.hit = 1; if (k.shield > 0) { k.shield = 0; R.ev.push({ e: 'block', k: k.id }); } else { k.spin = .8; R.ev.push({ e: 'spin', k: k.id }); } break; } } }
  R.noodles = R.noodles.filter(n => !n.hit && n.t < 40);
  // karts bump each other
  for (let i = 0; i < R.karts.length; i++) for (let j = i + 1; j < R.karts.length; j++) { const a = R.karts[i], b = R.karts[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), m = P.r * 2;
    if (d < m && d > .01) { const ux = dx / d, uy = dy / d, push = (m - d) / 2; a.x -= ux * push; a.y -= uy * push; b.x += ux * push; b.y += uy * push;
      const rv = (b.vx - a.vx) * ux + (b.vy - a.vy) * uy; if (rv < 0) { const im = rv * .5; a.vx += ux * im; a.vy += uy * im; b.vx -= ux * im; b.vy -= uy * im; }
      if (a.shield > 0 && b.shield <= 0 && !b.spin) { b.spin = .6; a.shield = 0; } else if (b.shield > 0 && a.shield <= 0 && !a.spin) { a.spin = .6; b.shield = 0; } } }
  // places
  const ranked = R.karts.slice().sort((a, b) => (a.fin && b.fin) ? a.fin - b.fin : a.fin ? -1 : b.fin ? 1 : b.prog - a.prog); ranked.forEach((k, i) => { if (!k.fin) k.place = i + 1; });
  const me = R.karts[0];
  if (me.fin) R.over = R.trial ? 'trial' : (me.place === 1 ? 'win' : 'lose');
  else if (!R.trial && R.karts.filter(k => k.ai).every(k => k.fin)) { if (!R.doneAt) R.doneAt = R.t; if (R.t - R.doneAt > 8) { me.place = 4; R.over = 'lose'; } }
  else if (R.t > 300) R.over = 'lose';
  return R;
}

const ORD = n => n + (n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th');
const KCOL = [{ body: '#017785', trim: '#ffffff', helm: '#ffffff' }, { body: '#0d1517', trim: '#8d999c', helm: '#ffffff' }, { body: '#ffffff', trim: '#0d1517', helm: '#0d1517' }, { body: '#8d999c', trim: '#ffffff', helm: '#0d1517' }];
const TRIAL_PAR = { bella: 33, chill: 47, golden: 52 };
export function mount(stage, ctx) {
  const V = ctx.variant || {}, K = buildTrack(V.track || 'bella'), trial = V.mode === 'trial', diff = V.ai || 'medium';
  const par = V.par || TRIAL_PAR[K.id] || 45, bestKey = 'rp:kart:best:' + (V.id || K.id);
  let R = newRace(K, { diff, trial, seed: 1 + Math.floor(Math.random() * 1e6) });
  stage.innerHTML = `<style>
  .kt-wrap{display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none}
  .kt-hud{display:flex;gap:8px}.kt-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .kt-hud b{font-size:18px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.kt-hud small{font-weight:700;color:var(--muted);font-size:12px}
  .kt-box{position:relative;width:100%;height:clamp(300px,min(calc(100vh - 420px),96vw),940px);height:clamp(300px,min(calc(100svh - 420px),96vw),940px);border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#ece8df;touch-action:none}
  .kt-c{display:block;width:100%;height:100%;touch-action:none}
  .kt-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(255,255,255,.35)}
  .kt-card{background:#fff;border-radius:22px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(13,21,23,.22);text-align:center;width:min(92%,430px)}
  .kt-card img{width:min(62%,220px);height:auto;display:block;margin:0 auto 10px}
  .kt-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:4px 0 6px;font-weight:400}.kt-card p{margin:0 0 14px;color:var(--ink2);font-size:15px;line-height:1.4}
  .kt-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .kt-go:active{background:var(--brand-d)}
  .kt-ctl{display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:10px;touch-action:none}
  .kt-ctl button{min-height:84px;border:0;border-radius:18px;font:800 18px Manrope,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;touch-action:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;background:var(--t100);color:var(--brand-dd);box-shadow:0 3px 0 var(--t200);padding:4px}
  .kt-ctl button svg{width:32px;height:32px;pointer-events:none}.kt-ctl button span{pointer-events:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
  .kt-ctl button.on{background:var(--brand);color:#fff;box-shadow:0 1px 0 var(--brand-dd);transform:translateY(2px)}
  .kt-ctl .dr{background:#0d1517;color:#fff;box-shadow:0 3px 0 #000}.kt-ctl .dr.on{background:#2c3335}
  .kt-ctl .it{background:#fff;color:var(--muted);box-shadow:inset 0 0 0 2px #d5dcdd}.kt-ctl .it.has{background:var(--brand);color:#fff;box-shadow:0 3px 0 var(--brand-dd)}
  .kt-ctl .it.has.on{transform:translateY(2px)}
  @media (max-width:600px){.kt-ctl{gap:7px}.kt-ctl button{min-height:66px;font-size:14px;border-radius:15px}.kt-ctl button svg{width:26px;height:26px}.kt-hud b{font-size:16px}.kt-hud div{padding:5px 7px;gap:4px}.kt-box{height:clamp(240px,min(calc(100vh - 540px),96vw),800px);height:clamp(240px,min(calc(100svh - 540px),96vw),800px)}}
  </style><div class="kt-wrap"><div class="kt-hud"><div><small>Lap</small><b id="ktL">1/${LAPS}</b></div><div><small>${trial ? 'Goal' : 'Place'}</small><b id="ktP">${trial ? fmt(par) : '–'}</b></div><div><small>Time</small><b id="ktT">0:00.0</b></div></div>
  <div class="kt-box" id="ktBox"><canvas class="kt-c" id="ktCv" aria-label="The race track. Drag left or right on it to steer."></canvas><div class="kt-ov" id="ktOv"></div></div>
  <div class="kt-ctl" id="ktCtl">
   <button data-k="l" aria-label="Steer left"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Left</span></button>
   <button data-k="r" aria-label="Steer right"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Right</span></button>
   <button data-k="d" class="dr" aria-label="Drift: hold it through a turn"><svg viewBox="0 0 24 24"><path d="M5 18c2-8 8-12 14-12" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M15 3l4 3-3 4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 21h4M8 21h3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><span>Drift</span></button>
   <button data-k="i" class="it" id="ktI" aria-label="Use item"><svg viewBox="0 0 24 24" id="ktIs"></svg><span id="ktIn">No item</span></button></div></div>`;
  const $ = s => stage.querySelector(s), BOX = $('#ktBox'), CV = $('#ktCv'), OV = $('#ktOv'), CTL = $('#ktCtl'); let X = CV.getContext('2d'); const XM = X, _u = 0;
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo-white.png';
  let W = 0, H = 0, Z = 1, DPR = 1;
  function size() { const r = BOX.getBoundingClientRect(); DPR = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, r.width); H = Math.max(200, r.height); CV.width = Math.round(W * DPR); CV.height = Math.round(H * DPR); Z = Math.max(H / 760, W / 600); const ns = Math.min(1.6, Math.max(.6, Z * DPR)); if (Math.abs(ns - tsc) > .05) { tsc = ns; tiles.clear(); } draw(); }
  const RO = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(size) : null; if (RO) RO.observe(BOX);
  // ---- scenery around the track (pools, palms, houses), placed once away from the asphalt
  const deco = []; { let s = K.decoSeed * 9301 + 49297; const rn = () => (s = (s * 16807) % 2147483647) / 2147483647; const [x0, y0, x1, y1] = K.bounds;
    for (let n = 0; n < 2400 && deco.length < 150; n++) { const x = x0 - 500 + rn() * (x1 - x0 + 1000), y = y0 - 500 + rn() * (y1 - y0 + 1000), kind = rn() < .55 ? 'palm' : rn() < .55 ? 'house' : 'pool', rad = kind === 'palm' ? 50 : 150;
      if (nearest(K, x, y).d < K.hw + 40 + rad) continue; if (deco.some(d => Math.hypot(d.x - x, d.y - y) < (rad + (d.kind === 'palm' ? 50 : 150)) * .9)) continue; deco.push({ x, y, kind, r: rn() * TAU, s: .8 + rn() * .5 }); } }
  // ---- tile cache for the static world
  const TS = 400, tiles = new Map(); let tsc = 1;
  function tile(tx, ty) { const key = tx + ',' + ty; let c = tiles.get(key); if (c) { tiles.delete(key); tiles.set(key, c); return c; }
    c = document.createElement('canvas'); c.width = c.height = Math.round(TS * tsc); const g = c.getContext('2d'), keep = X; X = g;
    g.setTransform(tsc, 0, 0, tsc, -tx * TS * tsc, -ty * TS * tsc); g.fillStyle = '#ece8df'; g.fillRect(tx * TS, ty * TS, TS, TS);
    g.strokeStyle = 'rgba(141,153,156,.18)'; g.lineWidth = 2; g.beginPath(); for (let i = 0; i <= 2; i++) { g.moveTo(tx * TS + i * 200, ty * TS); g.lineTo(tx * TS + i * 200, ty * TS + TS); g.moveTo(tx * TS, ty * TS + i * 200); g.lineTo(tx * TS + TS, ty * TS + i * 200); } g.stroke();
    for (const d of deco) if (Math.abs(d.x - (tx + .5) * TS) < TS / 2 + 200 && Math.abs(d.y - (ty + .5) * TS) < TS / 2 + 200) drawDeco(d);
    drawTrack(); X = keep; tiles.set(key, c); if (tiles.size > 40) tiles.delete(tiles.keys().next().value); return c; }
  const TP = new Path2D(); K.S.forEach(([x, y], i) => i ? TP.lineTo(x, y) : TP.moveTo(x, y)); TP.closePath();
  const inp = { steer: 0, drift: false, item: false }; let dragSteer = 0, btnL = false, btnR = false;
  let state = 'ready', raf = 0, lastT = 0, acc = 0, done = false, destroyed = false, paused = false, cd = 0, msg = '', msgT = 0, camA = R.karts[0].a, sparks = [];
  const say = (m, t = 1.4) => { msg = m; msgT = t; };
  const rr = (x, y, w, h, r) => { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); };
  function drawDeco(d) { X.save(); X.translate(d.x, d.y); X.rotate(d.r); X.scale(d.s, d.s);
    if (d.kind === 'pool') { X.fillStyle = '#ffffff'; rr(-92, -58, 184, 116, 26); X.fill(); const g = X.createLinearGradient(-80, -46, 80, 46); g.addColorStop(0, '#2bb3c0'); g.addColorStop(1, '#017785'); X.fillStyle = g; rr(-78, -44, 156, 88, 18); X.fill(); X.strokeStyle = 'rgba(255,255,255,.6)'; X.lineWidth = 3; X.beginPath(); X.moveTo(-50, -10); X.quadraticCurveTo(-30, -20, -10, -10); X.moveTo(10, 14); X.quadraticCurveTo(30, 4, 50, 14); X.stroke();
      X.fillStyle = '#8d999c'; for (const k of [-60, -24, 12]) { rr(k, 66, 28, 14, 5); X.fill(); } }
    else if (d.kind === 'house') { X.fillStyle = 'rgba(13,21,23,.12)'; X.fillRect(-86, -66, 180, 140); X.fillStyle = '#ffffff'; X.fillRect(-92, -72, 180, 140); X.fillStyle = '#d5dcdd'; X.fillRect(-92, -4, 180, 4); X.strokeStyle = '#b9c1c3'; X.lineWidth = 2; X.strokeRect(-92, -72, 180, 140); X.fillStyle = '#017785'; X.fillRect(-14, 60, 28, 10); }
    else { X.fillStyle = 'rgba(13,21,23,.12)'; X.beginPath(); X.arc(8, 8, 40, 0, TAU); X.fill(); X.fillStyle = '#01606b'; for (let k = 0; k < 7; k++) { X.save(); X.rotate(k * TAU / 7); X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(22, -14, 46, 0); X.quadraticCurveTo(22, 12, 0, 0); X.fill(); X.restore(); } X.fillStyle = '#5b676a'; X.beginPath(); X.arc(0, 0, 8, 0, TAU); X.fill(); }
    X.restore(); }
  function drawTrack() { X.lineJoin = 'round'; X.lineCap = 'round';
    X.strokeStyle = '#ffffff'; X.lineWidth = K.hw * 2 + 22; X.stroke(TP);
    X.setLineDash([34, 34]); X.strokeStyle = '#017785'; X.stroke(TP); X.setLineDash([]);
    X.strokeStyle = '#4a5356'; X.lineWidth = K.hw * 2; X.stroke(TP);
    X.setLineDash([26, 30]); X.strokeStyle = 'rgba(255,255,255,.55)'; X.lineWidth = 4; X.stroke(TP); X.setLineDash([]);
    // start / finish line
    const s = K.S[0], t = K.tan[0], nx = -t[1], ny = t[0]; X.save(); X.translate(s[0], s[1]); X.rotate(Math.atan2(ny, nx)); const n = 10, w = K.hw * 2 / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { X.fillStyle = (i + j) % 2 ? '#0d1517' : '#ffffff'; X.fillRect(-K.hw + i * w, -w + j * w, w, w); } X.restore();
    // a Relaxtay arch over the line
    X.save(); X.translate(s[0], s[1]); X.rotate(Math.atan2(ny, nx)); X.fillStyle = '#0d1517'; X.fillRect(-K.hw - 26, -6, 16, 12); X.fillRect(K.hw + 10, -6, 16, 12); X.restore(); }
  function drawBox(b) { if (b.t > 0) return; X.save(); X.translate(b.x, b.y); X.rotate(R.t * 1.6 + b.x); X.fillStyle = 'rgba(13,21,23,.15)'; rr(-15, -13, 34, 34, 7); X.fill(); X.fillStyle = '#017785'; rr(-17, -17, 34, 34, 7); X.fill(); X.strokeStyle = '#fff'; X.lineWidth = 3; rr(-13, -13, 26, 26, 5); X.stroke();
    X.rotate(-(R.t * 1.6 + b.x)); X.rotate(camA + Math.PI / 2); X.fillStyle = '#fff'; X.font = '800 22px Manrope, system-ui, sans-serif'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('?', 0, 1); X.restore(); }
  function drawNoodle(n) { X.save(); X.translate(n.x, n.y); X.rotate(n.a); for (let i = 0; i < 6; i++) { X.fillStyle = i % 2 ? '#ffffff' : '#017785'; X.fillRect(-33 + i * 11, -7, 11, 14); } X.strokeStyle = '#014b54'; X.lineWidth = 2; rr(-33, -7, 66, 14, 7); X.stroke(); X.restore(); }
  function drawKart(k) { const c = KCOL[k.id]; X.save(); X.translate(k.x, k.y); X.rotate(k.a);
    if (k.boost > 0) { X.fillStyle = 'rgba(255,255,255,.9)'; for (let i = 0; i < 3; i++) { X.beginPath(); X.moveTo(-26, -9 + i * 9); X.lineTo(-48 - Math.random() * 18, -9 + i * 9); X.lineTo(-26, -6 + i * 9); X.fill(); } X.fillStyle = 'rgba(43,179,192,.7)'; X.beginPath(); X.moveTo(-26, -8); X.lineTo(-40 - Math.random() * 10, 0); X.lineTo(-26, 8); X.fill(); }
    X.fillStyle = 'rgba(13,21,23,.22)'; rr(-22, -14, 48, 32, 10); X.fill();
    X.fillStyle = '#0d1517'; for (const [wx, wy] of [[-16, -17], [-16, 11], [12, -17], [12, 11]]) { rr(wx, wy, 12, 7, 2); X.fill(); }
    X.fillStyle = c.body; rr(-24, -13, 48, 26, 9); X.fill(); X.strokeStyle = c.body === '#ffffff' ? '#8d999c' : 'rgba(13,21,23,.5)'; X.lineWidth = 1.5; X.stroke();
    X.fillStyle = c.trim; X.fillRect(10, -13, 4, 26); rr(18, -9, 8, 18, 3); X.fill();
    X.fillStyle = c.helm; X.beginPath(); X.arc(-4, 0, 8.5, 0, TAU); X.fill(); X.strokeStyle = c.body === '#017785' ? '#014b54' : '#0d1517'; X.lineWidth = 1.5; X.stroke(); X.fillStyle = c.body === '#ffffff' ? '#017785' : c.body; X.fillRect(-1, -3, 6, 6);
    if (k.shield > 0) { X.strokeStyle = `rgba(1,119,133,${.55 + Math.sin(R.t * 10) * .2})`; X.lineWidth = 4; X.beginPath(); X.arc(0, 0, 34, 0, TAU); X.stroke(); X.fillStyle = 'rgba(43,179,192,.16)'; X.fill(); }
    X.restore(); }
  function toScreen(x, y) { const cx = W / 2, cy = H * .68, a = -(camA + Math.PI / 2), dx = (x - R.karts[0].x) * Z, dy = (y - R.karts[0].y) * Z; return [cx + dx * Math.cos(a) - dy * Math.sin(a), cy + dx * Math.sin(a) + dy * Math.cos(a)]; }
  function minimap() { const m = Math.min(W, H) * (W < 500 ? .26 : .22), pad = 10, [x0, y0, x1, y1] = K.bounds, sc = (m - 16) / Math.max(x1 - x0, y1 - y0), ox = W - m - pad, oy = pad;
    X.fillStyle = 'rgba(255,255,255,.88)'; rr(ox, oy, m, m, 14); X.fill(); X.save(); X.translate(ox + 8 + ((m - 16) - (x1 - x0) * sc) / 2, oy + 8 + ((m - 16) - (y1 - y0) * sc) / 2); X.scale(sc, sc); X.translate(-x0, -y0);
    X.strokeStyle = '#8d999c'; X.lineWidth = K.hw * .9; X.lineJoin = 'round'; X.stroke(TP);
    for (const k of R.karts.slice().reverse()) { X.fillStyle = KCOL[k.id].body; X.beginPath(); X.arc(k.x, k.y, (k.id ? 55 : 75), 0, TAU); X.fill(); X.strokeStyle = k.id === 2 ? '#0d1517' : '#ffffff'; X.lineWidth = 18; X.stroke(); } X.restore(); }
  function draw() { if (!W) return; X.setTransform(DPR, 0, 0, DPR, 0, 0); const me = R.karts[0];
    X.fillStyle = '#ece8df'; X.fillRect(0, 0, W, H);
    X.save(); X.translate(W / 2, H * .68); X.rotate(-(camA + Math.PI / 2)); X.scale(Z, Z); X.translate(-me.x, -me.y);
    // the ground, scenery and track never change: they are drawn once into tiles and reused every frame
    const vr = Math.hypot(W, H) / Z / 2 + 40, ccx = me.x, ccy = me.y; const t0x = Math.floor((ccx - vr) / TS), t1x = Math.floor((ccx + vr) / TS), t0y = Math.floor((ccy - vr) / TS), t1y = Math.floor((ccy + vr) / TS);
    if (!API.skip.tiles) for (let tx = t0x; tx <= t1x; tx++) for (let ty = t0y; ty <= t1y; ty++) X.drawImage(tile(tx, ty), tx * TS, ty * TS, TS + .5, TS + .5);
    for (const b of R.boxes) drawBox(b); for (const n of R.noodles) drawNoodle(n);
    for (const s of sparks) { X.globalAlpha = Math.max(0, s.t * 2.5); X.fillStyle = s.c; X.beginPath(); X.arc(s.x, s.y, 4, 0, TAU); X.fill(); } X.globalAlpha = 1;
    if (!API.skip.karts) for (const k of R.karts.slice().sort((a, b) => (a.id === 0) - (b.id === 0))) drawKart(k);
    X.restore();
    // names over the karts
    X.font = `800 ${W < 500 ? 11 : 13}px Manrope, system-ui, sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle';
    for (const k of R.karts) { if (k.id === 0) continue; const [x, y] = toScreen(k.x, k.y); if (x < -40 || y < -40 || x > W + 40 || y > H + 40) continue; const tw = X.measureText(k.name).width + 12; X.fillStyle = 'rgba(13,21,23,.72)'; rr(x - tw / 2, y - 38 * Z - 10, tw, 20, 10); X.fill(); X.fillStyle = '#fff'; X.fillText(k.name, x, y - 38 * Z); }
    if (!API.skip.mini) minimap();
    if (me.drift) { const lv = me.dch > 1 ? 2 : me.dch > .5 ? 1 : 0; X.fillStyle = 'rgba(13,21,23,.75)'; rr(12, 12, 132, 34, 17); X.fill(); X.fillStyle = '#fff'; X.font = '800 14px Manrope, system-ui, sans-serif'; X.textAlign = 'left'; X.fillText(lv ? (lv === 2 ? 'Drift boost ●●' : 'Drift boost ●') : 'Drifting…', 26, 30); }
    if (msgT > 0 && msg) { X.save(); X.globalAlpha = Math.min(1, msgT * 2); X.font = `800 ${Math.round(Math.max(16, Math.min(24, W * .045)))}px Manrope, system-ui, sans-serif`; const tw = X.measureText(msg).width + 34, bh = 42, y = H * .2; X.fillStyle = 'rgba(13,21,23,.82)'; rr((W - tw) / 2, y, tw, bh, 21); X.fill(); X.fillStyle = '#fff'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(msg, W / 2, y + bh / 2 + 1); X.restore(); }
    if (state === 'count') { const n = Math.ceil(cd); X.save(); X.font = `400 ${Math.round(Math.min(W, H) * .24)}px Gilda, Georgia, serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineWidth = 10; X.strokeStyle = 'rgba(13,21,23,.5)'; const s2 = n > 0 ? String(n) : 'Go!'; X.strokeText(s2, W / 2, H * .38); X.fillStyle = '#fff'; X.fillText(s2, W / 2, H * .38); X.restore(); } }
  // ---- hud and item button
  const ICON = { boost: '<path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="currentColor"/>', noodle: '<rect x="3" y="9" width="18" height="6" rx="3" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M8 9v6M13 9v6M18 9v6" stroke="currentColor" stroke-width="2"/>', shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>', none: '<rect x="5" y="5" width="14" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 3"/>' };
  let hk = '';
  function fmt(s) { const m = Math.floor(s / 60), q = s - m * 60; return m + ':' + (q < 10 ? '0' : '') + q.toFixed(1); }
  function hud() { const me = R.karts[0], t = Math.max(0, me.fin || R.t), k = [Math.min(LAPS, Math.max(1, me.lap)), me.place, me.item, Math.floor(t * 10)].join('|'); if (k === hk) return; hk = k;
    $('#ktL').textContent = Math.min(LAPS, Math.max(1, me.lap)) + '/' + LAPS; if (!trial) $('#ktP').textContent = me.place ? ORD(me.place) + ' of 4' : '–'; $('#ktT').textContent = fmt(t);
    const it = me.item; $('#ktI').classList.toggle('has', !!it); $('#ktIs').innerHTML = ICON[it || 'none']; $('#ktIn').textContent = it ? (it === 'boost' ? 'Boost' : it === 'noodle' ? 'Noodle' : 'Shield') : 'No item'; }
  function events() { for (const e of R.ev) { const me = e.k === 0;
      if (e.e === 'item' && me) say(`Got a ${ITEMS[e.item]}! Tap the item button`);
      else if (e.e === 'spin' && me) say('Pool noodle! Spinning out');
      else if (e.e === 'spin' && R.karts[e.k]) { if (Math.hypot(R.karts[e.k].x - R.karts[0].x, R.karts[e.k].y - R.karts[0].y) < 600) say(`${R.karts[e.k].name} hit a noodle!`, 1); }
      else if (e.e === 'block' && me) say('Your shield blocked it');
      else if (e.e === 'mt2' && me) say('Big drift boost!', .9); else if (e.e === 'mt1' && me) say('Drift boost!', .8);
      else if (e.e === 'lap' && me && e.lap > 1 && e.lap <= LAPS) say(e.lap === LAPS ? 'Final lap!' : `Lap ${e.lap} of ${LAPS}`);
      else if (e.e === 'use' && me && e.item === 'noodle') say('Noodle dropped behind you', .9); }
    R.ev.length = 0; }
  function loop(t) { raf = 0; if (done || paused) return; const fr = lastT ? Math.min(.1, (t - lastT) / 1000) : 1 / 60; lastT = t; API.frames++;
    if (state === 'count') { cd -= fr; if (cd <= 0) { state = 'run'; R.t = 0; ctx.status(trial ? `Time trial: finish ${LAPS} laps in ${fmt(par)}.` : `Race ${LAPS} laps against Relaxtay 1, 2 and 3. Finish 1st!`); } }
    if (state === 'run' && !API.sim) { acc += fr; let n = 0; inp.steer = Math.max(-1, Math.min(1, (btnR ? 1 : 0) - (btnL ? 1 : 0) + dragSteer));
      while (acc >= 1 / 60 && n < 6) { step(R, K, inp); inp.item = false; acc -= 1 / 60; n++; } events(); if (R.over) finish(); }
    const me = R.karts[0]; let da = me.a - camA; while (da > Math.PI) da -= TAU; while (da < -Math.PI) da += TAU; camA += da * Math.min(1, fr * 5);
    for (const k of R.karts) if ((k.drift && Math.random() < .6) || k.spin > 0) sparks.push({ x: k.x - Math.cos(k.a) * 22 + (Math.random() - .5) * 20, y: k.y - Math.sin(k.a) * 22 + (Math.random() - .5) * 20, t: .35, c: k.dch > 1 ? '#017785' : '#8d999c' });
    for (const s of sparks) s.t -= fr; sparks = sparks.filter(s => s.t > 0).slice(-120); if (msgT > 0) msgT -= fr;
    hud(); draw(); if (!done) raf = requestAnimationFrame(loop); }
  function card(title, text, btn, id = 'ktGo') { OV.innerHTML = `<div class="kt-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><h3>${title}</h3><p>${text}</p>${btn ? `<button class="kt-go" id="${id}">${btn}</button>` : ''}</div>`; OV.style.display = ''; }
  function finish() { if (done) return; done = true; state = 'over'; hud(); draw(); const me = R.karts[0], t = me.fin || R.t;
    if (R.over === 'trial') { const ok = t <= par; const best = +localStorage.getItem(bestKey) || 0; if (ok && (!best || t < best)) localStorage.setItem(bestKey, t.toFixed(1));
      if (ok) { card('Under the goal time!', `${K.name}: ${LAPS} laps in ${fmt(t)}. The goal was ${fmt(par)}.`); ctx.status(`Time trial done in ${fmt(t)}!`); setTimeout(() => !destroyed && ctx.win({ text: `You drove ${LAPS} laps of ${K.name} in ${fmt(t)}, under the ${fmt(par)} goal!`, score: Math.round((par - t) * 100) + 1000 }), 1200); }
      else { card('Just over the goal', `${fmt(t)} for ${LAPS} laps. The goal is ${fmt(par)}.`); ctx.status(`${fmt(t)}: just over the ${fmt(par)} goal.`); setTimeout(() => !destroyed && ctx.lose({ title: 'Over the goal time', text: `You drove ${K.name} in ${fmt(t)}. The goal is ${fmt(par)}. Hold Drift through the turns and let go for a boost.` }), 1200); } return; }
    if (R.over === 'win') { card('You won the race!', `1st place at ${K.name} in ${fmt(t)}.`); ctx.status(`1st place in ${fmt(t)}!`); setTimeout(() => !destroyed && ctx.win({ text: `You beat Relaxtay 1, 2 and 3 at ${K.name}, finishing ${LAPS} laps in ${fmt(t)}!`, score: Math.max(100, Math.round(10000 - t * 100)) }), 1200); }
    else { const w = R.karts.find(k => k.place === 1); card(`You finished ${ORD(me.place)}`, `${w ? w.name : 'Relaxtay'} won at ${K.name}.`); ctx.status(`You finished ${ORD(me.place)}.`);
      setTimeout(() => !destroyed && ctx.lose({ title: `You finished ${ORD(me.place)}`, text: `${w ? w.name : 'Relaxtay'} won this one. Hold Drift through the turns for a boost, and save your Shield for when a noodle is ahead.` }), 1200); } }
  function start() { if (state !== 'ready') return; OV.style.display = 'none'; state = 'count'; cd = 3; R.t = -3; lastT = 0; ctx.status('Get ready…'); raf = raf || requestAnimationFrame(loop); }
  card('Resort Kart', trial ? `Time trial at ${K.name}: drive ${LAPS} laps in under ${fmt(par)}. Item boxes give speed boosts.` : `Race Relaxtay 1, 2 and 3 for ${LAPS} laps of ${K.name}. Your kart drives itself: steer, hold Drift in the turns, and grab item boxes.`, 'Start');
  $('#ktGo').addEventListener('click', start);
  // ---- input: buttons (several fingers at once), drag on the track to steer, keyboard
  const held = new Map();
  const sync = () => { const v = [...held.values()]; btnL = v.includes('l'); btnR = v.includes('r'); inp.drift = v.includes('d'); CTL.querySelectorAll('button').forEach(b => b.classList.toggle('on', v.includes(b.dataset.k))); };
  CTL.addEventListener('pointerdown', e => { const b = e.target.closest('button[data-k]'); if (!b) return; e.preventDefault(); if (state === 'ready') start(); if (b.dataset.k === 'i') { if (state === 'run') inp.item = true; } held.set(e.pointerId, b.dataset.k); try { b.setPointerCapture(e.pointerId); } catch (_) { } sync(); });
  const rel = e => { if (held.delete(e.pointerId)) sync(); if (drag && drag.id === e.pointerId) { drag = null; dragSteer = 0; } };
  let drag = null;
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('.kt-card')) return; e.preventDefault(); if (state === 'ready') return; drag = { id: e.pointerId, x0: e.clientX }; try { BOX.setPointerCapture(e.pointerId); } catch (_) { } });
  BOX.addEventListener('pointermove', e => { if (!drag || drag.id !== e.pointerId) return; const r = BOX.getBoundingClientRect(); dragSteer = Math.max(-1, Math.min(1, (e.clientX - drag.x0) / (r.width * .16))); });
  for (const el of [CTL, BOX]) { el.addEventListener('pointerup', rel); el.addEventListener('pointercancel', rel); el.addEventListener('lostpointercapture', rel); el.addEventListener('contextmenu', e => e.preventDefault()); el.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); }
  const keys = { ArrowRight: 'r', d: 'r', D: 'r', ArrowLeft: 'l', a: 'l', A: 'l', Shift: 'd', ' ': 'd' };
  const kd = e => { const k = keys[e.key]; if (k) { e.preventDefault(); if (state === 'ready') start(); held.set('k' + k, k); sync(); } else if (e.key === 'ArrowUp' || e.key === 'Enter') { e.preventDefault(); if (state === 'ready') start(); else if (state === 'run') inp.item = true; } };
  const ku = e => { const k = keys[e.key]; if (k) { held.delete('k' + k); sync(); } };
  document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
  const vis = () => { if (document.hidden && (state === 'run' || state === 'count')) { paused = true; held.clear(); sync(); card('Paused', 'Ready when you are.', 'Keep racing', 'ktRes'); OV.querySelector('#ktRes').addEventListener('click', () => { paused = false; OV.style.display = 'none'; lastT = 0; raf = raf || requestAnimationFrame(loop); }); } };
  document.addEventListener('visibilitychange', vis);
  ctx.status(trial ? `Time trial at ${K.name}. Tap Start.` : `${K.name}: ${LAPS} laps against Relaxtay 1, 2 and 3. Tap Start.`);
  const API = { get R() { return R; }, K, inp, get state() { return state; }, start, step, nearest, frames: 0, sim: false, skip: {}, draw: () => draw(), dpr: () => [DPR, W, H, Z, tsc, tiles.size] };
  stage._kart = API;
  size(); hud(); const onRz = () => size(); window.addEventListener('resize', onRz);
  return { destroy() { destroyed = true; done = true; cancelAnimationFrame(raf); if (RO) RO.disconnect(); document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); document.removeEventListener('visibilitychange', vis); window.removeEventListener('resize', onRz); } };
}

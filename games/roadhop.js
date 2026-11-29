// Road Hop (Relaxtay Play, Nov 8 2026, worker ngd): hop the Relaxtay duck across resort roads full of golf carts and shuttle
// vans, ride the pool floats over the lazy river, and reach Relaxtay Beach. Modes: kids, easy, medium, hard, a race vs
// Relaxtay's duck, and 2 players taking turns. The world, the brain and the state are exported on stage._roadhop.
const COLS = 9;
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export function makeWorld(o) { const rnd = mulberry(o.seed || 7), N = o.rows || 50, lanes = [], sp = o.speed || 1, water = o.water !== false;
  let prevFree = null;
  for (let r = 0; r <= N + 4; r++) {
    let type;
    if (r < 2) type = 'grass'; else if (r === N) type = 'finish'; else if (r > N) type = 'beach';
    else { const prev = lanes[r - 1].type, q = rnd(), run = (() => { let k = 0; for (let i = r - 1; i >= 0 && lanes[i].type === prev; i--) k++; return k; })();
      if (prev === 'grass') type = q < .55 ? 'road' : (water && q < .85 ? 'water' : 'grass');
      else if (run >= (prev === 'road' ? 4 : 3)) type = 'grass';
      else type = q < .55 ? prev : 'grass';
      if (r === N - 1) type = 'grass'; }
    const L = { type, r, trees: new Set(), coins: new Set(), objs: [], dir: rnd() < .5 ? 1 : -1, speed: 0, span: COLS + 6 };
    if (type === 'grass' && r > 1) { const n = Math.floor(rnd() * 4); const spots = [0, 2, 3, 4, 5, 6, 8]; for (let i = 0; i < n; i++) L.trees.add(spots[Math.floor(rnd() * spots.length)]);
      if (prevFree) { const free = [...Array(COLS).keys()].filter(c => !L.trees.has(c) && prevFree.has(c)); if (free.length < 2) L.trees.clear(); }
      if (rnd() < .35) { const c = Math.floor(rnd() * COLS); if (!L.trees.has(c)) L.coins.add(c); } }
    if (type === 'road') { L.speed = (0.9 + rnd() * 1.3 + r / N * 1.0) * sp; const kind = rnd() < .35 ? 'van' : 'cart', len = kind === 'van' ? 2 : 1.3; let x = rnd() * 3;
      while (x < L.span - len - 1.2) { L.objs.push({ x0: x, len, kind }); x += len + 2.2 + rnd() * 3.2 / Math.max(.6, sp); }
      if (L.objs.length > 3 && sp < 1) L.objs.pop(); }
    if (type === 'water') { L.speed = (0.7 + rnd() * 1.0 + r / N * .6) * Math.min(sp, 1.3); let x = rnd() * 2;
      while (x < L.span - 2) { const len = 2 + Math.floor(rnd() * 2) + (sp < 1 ? 1 : 0), kind = rnd() < .5 ? 'raft' : 'tubes'; L.objs.push({ x0: x, len, kind }); x += len + 1.2 + rnd() * 1.6; } }
    prevFree = type === 'grass' ? new Set([...Array(COLS).keys()].filter(c => !L.trees.has(c))) : (type === 'road' || type === 'water' ? new Set([...Array(COLS).keys()]) : prevFree);
    lanes.push(L); }
  return { lanes, N };
}
// where each moving thing is at time t (cells); a pattern loops every `span` cells
export function objX(L, o, t) { const p = ((o.x0 + L.dir * L.speed * t) % L.span + L.span) % L.span; return p - 3; }
export function hitAt(W, r, x, t, pad = .28) { const L = W.lanes[r]; if (!L || L.type !== 'road') return false;
  for (const o of L.objs) { const ox = objX(L, o, t); if (x + pad < ox + o.len - .06 && x + 1 - pad > ox + .06) return true; } return false; }
export function floatAt(W, r, x, t) { const L = W.lanes[r]; if (!L || L.type !== 'water') return null; const c = x + .5;
  for (const o of L.objs) { const ox = objX(L, o, t); if (c > ox + .12 && c < ox + o.len - .12) return o; } return null; }
export function blocked(W, r, c) { const L = W.lanes[r]; return !L || c < 0 || c >= COLS || (L.trees && L.trees.has(c)); }
// Relaxtay's brain: hop forward when the next lane is clear for a moment, dodge when a cart is coming
export function think(W, d, t, care) { const r = d.r, L = W.lanes[r], c = Math.round(d.x);
  const safeAt = (rr, xx, tt) => { const LL = W.lanes[rr]; if (!LL) return false; if (blocked(W, rr, Math.round(xx))) return false;
    if (LL.type === 'road') { for (const dt of [-.08, 0, .12, .24, .36, .48].slice(0, 3 + care)) if (hitAt(W, rr, xx, tt + dt, .08)) return false; return true; }
    if (LL.type === 'water') { for (const dt of [0, .12]) { const f = floatAt(W, rr, xx + LL.dir * LL.speed * dt, tt + dt); if (!f) return false; const ox = objX(LL, f, tt + dt), cx = xx + LL.dir * LL.speed * dt + .5; if (!(cx > ox + .2 && cx < ox + f.len - .2)) return false; } const nx = xx + LL.dir * LL.speed * .5; return nx > -.4 && nx < COLS - .55; }
    return true; };
  const hop = .14, here = safeAt(r, d.x, t + hop);
  if (d.waitR !== r) { d.waitR = r; d.waitT = t; }
  if (t - d.waitT > 3 && L.type !== 'water') { d.waitT = t; const opts = [['left', -1], ['right', 1], ['down', 0]].filter(([m, k]) => m === 'down' ? r > 0 && safeAt(r - 1, c, t + hop) : safeAt(r, c + k, t + hop)); if (opts.length) return opts[Math.floor(Math.random() * opts.length)][0]; }
  const fx = W.lanes[r + 1] && W.lanes[r + 1].type === 'water' ? d.x : c;
  if (safeAt(r + 1, fx, t + hop)) return 'up';
  if (!here) { for (const m of [['left', -1], ['right', 1]]) if (safeAt(r, c + m[1], t + hop) && L.type !== 'water') return m[0]; if (r > 0 && safeAt(r - 1, c, t + hop)) return 'down'; }
  const nL = W.lanes[r + 1];
  if (nL && nL.type === 'water' && L.type !== 'water' && (c < 2 || c > COLS - 3)) { const m = c < 2 ? ['right', 1] : ['left', -1]; if (safeAt(r, c + m[1], t + hop)) return m[0]; }
  if (L.type !== 'water' && L.type !== 'road') { // side-step toward a better column when the way up is blocked by a tree
    if (blocked(W, r + 1, c)) { let best = null; for (const k of [1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6, 7, -7, 8, -8]) { const cc = c + k; if (cc < 0 || cc >= COLS || blocked(W, r + 1, cc)) continue; let ok = true; for (let x = c + Math.sign(k); x !== cc + Math.sign(k); x += Math.sign(k)) if (blocked(W, r, x)) { ok = false; break; } if (ok) { best = k; break; } }
      if (best != null) { const m = best > 0 ? 'right' : 'left'; if (safeAt(r, c + Math.sign(best), t + hop)) return m; return null; } } }
  if (L.type === 'water' && (d.x < .6 || d.x > COLS - 1.6)) { const dir = d.x < .6 ? 'right' : 'left', nx = d.x + (dir === 'right' ? 1 : -1); if (floatAt(W, r, nx, t + hop)) return dir; }
  return null; }
export function mount(stage, ctx) {
  const V = ctx.variant || {}, mode = V.mode || 'normal', two = mode === 'two', vs = mode === 'vs';
  const N = V.rows || 50, LIVES = V.lives || 3, SPEED = V.speed || 1, timers = [];
  let names = two ? ['Player 1', 'Player 2'] : ['You', 'Relaxtay'];
  const SEED = Math.floor(Math.random() * 1e9); let world = makeWorld({ rows: N, seed: SEED, speed: SPEED, water: V.water !== false });
  stage.innerHTML = `<style>
  .rh-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;-webkit-user-select:none;user-select:none}
  .rh-hud{display:flex;gap:8px;width:min(100%,640px)}.rh-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}.rh-hud b{font-size:18px;color:var(--brand-dd)}.rh-hud small{font-weight:700;color:var(--muted);font-size:12px;overflow:hidden;text-overflow:ellipsis}
  .rh-main{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%}
  .rh-board{position:relative;width:min(100%,640px)}
  .rh-c{display:block;width:100%;border-radius:20px;touch-action:none;box-shadow:var(--sh);background:#bfe3c9}
  .rh-ov{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;pointer-events:none;text-align:center;padding:16px}
  .rh-ov span{background:rgba(13,21,23,.9);color:#fff;font-weight:800;border-radius:99px;padding:10px 18px;font-size:15px;max-width:88%}
  .rh-ov .big{font-family:Gilda,Georgia,serif;font-size:60px;color:#fff;background:none;padding:0;text-shadow:0 2px 10px rgba(0,0,0,.35)}
  .rh-go{pointer-events:auto;border:0;border-radius:99px;background:var(--brand);color:#fff;font:800 18px Manrope,system-ui,sans-serif;padding:14px 34px;box-shadow:0 6px 18px rgba(1,119,133,.4)}
  .rh-pad{display:grid;grid-template-columns:64px 88px 64px;grid-template-rows:56px 46px;gap:6px;touch-action:none}
  .rh-pad button{border:0;border-radius:16px;background:var(--t100);color:var(--brand-dd);display:flex;align-items:center;justify-content:center;touch-action:none;-webkit-tap-highlight-color:transparent;box-shadow:0 3px 0 var(--t200)}
  .rh-pad .u{grid-area:1/2/2/3;background:var(--brand);color:#fff;box-shadow:0 3px 0 var(--brand-dd)}.rh-pad .l{grid-area:1/1/3/2}.rh-pad .r{grid-area:1/3/3/4}.rh-pad .d{grid-area:2/2/3/3}
  .rh-pad button.hit{transform:translateY(2px);filter:brightness(.92)}.rh-pad svg{width:28px;height:28px;pointer-events:none}
  @media (orientation:landscape) and (min-width:700px){.rh-main{flex-direction:row;justify-content:center;align-items:center;gap:24px}}
  </style><div class="rh-wrap"><div class="rh-hud" id="rhH"></div><div class="rh-main"><div class="rh-board"><canvas class="rh-c" id="rhC" aria-label="Road Hop. Tap to hop forward, swipe to hop sideways."></canvas><div class="rh-ov" id="rhO"></div></div>
  <div class="rh-pad" id="rhP">${[['u', 'up', 'M12 4l-8 9h16z'], ['l', 'left', 'M4 12l9-8v16z'], ['r', 'right', 'M20 12l-9-8v16z'], ['d', 'down', 'M12 20l-8-9h16z']].map(([c, d, p]) => `<button class="${c}" data-d="${d}" aria-label="Hop ${d}"><svg viewBox="0 0 24 24"><path d="${p}" fill="currentColor"/></svg></button>`).join('')}</div></div></div>`;
  const C = stage.querySelector('#rhC'), X = C.getContext('2d'), OV = stage.querySelector('#rhO'), HUD = stage.querySelector('#rhH'), BOARD = stage.querySelector('.rh-board'), MAIN = stage.querySelector('.rh-main'), PAD = stage.querySelector('#rhP');
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo-white.png';
  let w = 360, h = 520, cell = 40;
  function fit() { const land = matchMedia('(orientation:landscape) and (min-width:700px)').matches, top = MAIN.getBoundingClientRect().top + (window.scrollY || 0);
    const tb = document.querySelector('.tabbar'), tbH = tb && getComputedStyle(tb).display !== 'none' && getComputedStyle(tb).position === 'fixed' ? tb.offsetHeight : 0;
    const padH = land ? 0 : PAD.offsetHeight + 10, availH = window.innerHeight - tbH - Math.min(top, 360) - padH - 14, availW = (MAIN.clientWidth || 360) - (land ? PAD.offsetWidth + 30 : 0);
    const bw = Math.max(250, Math.min(availW, 640, land ? availH * .95 : availW)), bh = Math.max(300, Math.min(availH, bw * 1.5));
    BOARD.style.width = Math.round(bw) + 'px'; C.style.height = Math.round(bh) + 'px'; const dpr = Math.min(2, window.devicePixelRatio || 1); w = Math.round(bw); h = Math.round(bh); C.width = w * dpr; C.height = h * dpr; X.setTransform(dpr, 0, 0, dpr, 0, 0); cell = w / COLS; }
  // ---- ducks
  const mkDuck = (x, who) => ({ x, r: 0, best: 0, hopT: 1, fx: x, fr: 0, dir: 'up', dead: 0, who, coins: 0, check: 0, lives: LIVES, fin: false });
  let ducks = [], t = 0, camRow = 0, started = false, paused = false, done = false, raf = 0, lastT = 0, turnIdx = 0, results = [], fx = [];
  function resetRun() { ducks = [mkDuck(vs ? 5 : 4, 0)]; if (vs) ducks.push(mkDuck(3, 1)); t = 0; camRow = 0; fx = []; }
  resetRun();
  const me = () => ducks[0];
  function hud() { const d = me(), hearts = '♥'.repeat(Math.max(0, d.lives)) + '♡'.repeat(Math.max(0, LIVES - d.lives));
    if (two) HUD.innerHTML = `${[0, 1].map(i => `<div data-pname="${i}"${i === turnIdx ? ' style="outline:2px solid var(--brand)"' : ''}><b>${i === turnIdx ? d.best : (results[i] ? results[i].best : 0)}</b><small><span class="nm-t">${names[i]}</span> · rows</small></div>`).join('')}<div><b style="color:#c4323a;letter-spacing:1px">${hearts}</b></div>`;
    else if (vs) HUD.innerHTML = `<div><b>${d.best}</b><small>/ ${N} you</small></div><div><b>${ducks[1].best}</b><small>/ ${N} Relaxtay</small></div><div><b style="color:#c4323a;letter-spacing:1px">${hearts}</b></div>`;
    else HUD.innerHTML = `<div><b>${d.best}</b><small>/ ${N} rows</small></div><div><b>${d.coins}</b><small>keys</small></div><div><b style="color:#c4323a;letter-spacing:1px">${hearts}</b></div>`; }
  // ---- drawing
  function rr(x, y, ww, hh, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + ww, y, x + ww, y + hh, r); X.arcTo(x + ww, y + hh, x, y + hh, r); X.arcTo(x, y + hh, x, y, r); X.arcTo(x, y, x + ww, y, r); X.closePath(); }
  const sy = r => h - (r - camRow + 1) * cell - cell * 1.2;
  function box(x, y, ww, hh, top, side, lift) { X.fillStyle = side; rr(x, y + lift * .35, ww, hh, Math.min(8, hh * .3)); X.fill(); X.fillStyle = top; rr(x, y, ww, hh - lift * .2, Math.min(8, hh * .3)); X.fill(); }
  function drawLane(L, y) { const k = cell;
    if (L.type === 'grass' || L.type === 'beach') { X.fillStyle = L.type === 'beach' ? '#f3e3c3' : (L.r % 2 ? '#bfe3c9' : '#b2dcbf'); X.fillRect(0, y, w, k + 1); }
    if (L.type === 'finish') { X.fillStyle = '#f3e3c3'; X.fillRect(0, y, w, k + 1); X.fillStyle = '#014b54'; for (let c = 0; c < COLS * 2; c++) { X.fillStyle = c % 2 ? '#0d1517' : '#ffffff'; X.fillRect(c * k / 2, y + k * .78, k / 2, k * .22); }
      X.fillStyle = '#017785'; rr(w * .2, y + k * .08, w * .6, k * .6, k * .2); X.fill(); X.fillStyle = '#fff'; X.font = `800 ${Math.round(k * .3)}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('RELAXTAY BEACH', w / 2, y + k * .38); }
    if (L.type === 'road') { X.fillStyle = '#4a5759'; X.fillRect(0, y, w, k + 1); const prev = world.lanes[L.r - 1], next = world.lanes[L.r + 1];
      if (next && next.type === 'road') { X.strokeStyle = 'rgba(255,255,255,.55)'; X.lineWidth = 2; X.setLineDash([k * .35, k * .35]); X.beginPath(); X.moveTo(0, y + 1); X.lineTo(w, y + 1); X.stroke(); X.setLineDash([]); }
      if (!prev || prev.type !== 'road') { X.fillStyle = '#c3cdcf'; X.fillRect(0, y + k - 3, w, 3); } if (!next || next.type !== 'road') { X.fillStyle = '#c3cdcf'; X.fillRect(0, y, w, 3); } }
    if (L.type === 'water') { const gr = X.createLinearGradient(0, y, 0, y + k); gr.addColorStop(0, '#1fb3c2'); gr.addColorStop(1, '#0f8d9b'); X.fillStyle = gr; X.fillRect(0, y, w, k + 1);
      X.strokeStyle = 'rgba(255,255,255,.25)'; X.lineWidth = 1.5; X.beginPath(); for (let x = 0; x <= w; x += 8) X.lineTo(x, y + k * .5 + Math.sin(x / 14 + t * 3 + L.r) * 2.5); X.stroke(); }
    if (L.type === 'grass') { for (const c of L.trees) palm(c * k + k / 2, y + k / 2); for (const c of L.coins) key(c * k + k / 2, y + k / 2); }
    if (L.type === 'road' || L.type === 'water') for (const o of L.objs) { const ox = objX(L, o, t) * k; if (ox > w + k || ox + o.len * k < -k) continue; (L.type === 'road' ? vehicle : float)(o, ox, y, L.dir); } }
  function palm(x, y) { const k = cell; X.fillStyle = 'rgba(0,0,0,.12)'; X.beginPath(); X.ellipse(x + k * .06, y + k * .28, k * .3, k * .1, 0, 0, 7); X.fill();
    X.fillStyle = '#8a6a4a'; rr(x - k * .06, y - k * .12, k * .12, k * .4, 3); X.fill(); X.fillStyle = '#2fa36b';
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28 + .3; X.beginPath(); X.ellipse(x + Math.cos(a) * k * .2, y - k * .2 + Math.sin(a) * k * .1, k * .22, k * .08, a, 0, 7); X.fill(); } X.fillStyle = '#1d6f47'; X.beginPath(); X.arc(x, y - k * .2, k * .08, 0, 7); X.fill(); }
  function key(x, y) { const k = cell, b = Math.sin(t * 4 + x) * k * .05; X.fillStyle = 'rgba(0,0,0,.1)'; X.beginPath(); X.ellipse(x, y + k * .25, k * .16, k * .05, 0, 0, 7); X.fill();
    X.strokeStyle = '#f2b84b'; X.lineWidth = k * .08; X.beginPath(); X.arc(x - k * .1, y - k * .05 + b, k * .1, 0, 7); X.stroke(); X.beginPath(); X.moveTo(x, y - k * .05 + b); X.lineTo(x + k * .22, y - k * .05 + b); X.moveTo(x + k * .15, y - k * .05 + b); X.lineTo(x + k * .15, y + k * .05 + b); X.stroke(); }
  function vehicle(o, ox, y, dir) { const k = cell, ww = o.len * k - k * .12, x = ox + k * .06, top = y + k * .12, hh = k * .72;
    X.fillStyle = 'rgba(0,0,0,.18)'; rr(x + 3, top + 5, ww, hh, 8); X.fill();
    if (o.kind === 'van') { box(x, top, ww, hh, '#017785', '#014b54', 6); X.fillStyle = '#ffffff'; rr(x + (dir > 0 ? ww - k * .42 : k * .08), top + hh * .14, k * .34, hh * .55, 4); X.fill();
      X.fillStyle = 'rgba(255,255,255,.9)'; X.font = `800 ${Math.round(k * .2)}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('RELAXTAY', x + ww / 2 - dir * k * .18, top + hh * .45); }
    else { box(x, top, ww, hh, '#ffffff', '#c3cdcf', 6); X.fillStyle = '#017785'; rr(x + ww * .22, top + hh * .1, ww * .56, hh * .62, 5); X.fill(); X.fillStyle = '#0d1517'; rr(x + (dir > 0 ? ww * .72 : ww * .08), top + hh * .2, ww * .2, hh * .4, 3); X.fill(); }
    X.fillStyle = '#0d1517'; for (const wx of [x + k * .12, x + ww - k * .3]) { rr(wx, top - 2, k * .18, 4, 2); X.fill(); rr(wx, top + hh - 2, k * .18, 4, 2); X.fill(); }
    X.fillStyle = '#ffe08a'; X.beginPath(); X.arc(dir > 0 ? x + ww - 2 : x + 2, top + hh * .25, 2.5, 0, 7); X.arc(dir > 0 ? x + ww - 2 : x + 2, top + hh * .75, 2.5, 0, 7); X.fill(); }
  function float(o, ox, y) { const k = cell, x = ox + k * .08, ww = o.len * k - k * .16, top = y + k * .14, hh = k * .72;
    if (o.kind === 'raft') { X.fillStyle = 'rgba(0,0,0,.12)'; rr(x + 2, top + 4, ww, hh, hh / 2); X.fill(); X.fillStyle = '#ffffff'; rr(x, top, ww, hh, hh / 2); X.fill();
      X.fillStyle = '#017785'; for (let i = 0; i < o.len * 2; i++) if (i % 2) X.fillRect(x + i * ww / (o.len * 2), top + 3, ww / (o.len * 2), hh - 6); X.strokeStyle = '#0d1517'; X.lineWidth = 1.5; rr(x, top, ww, hh, hh / 2); X.stroke(); }
    else { for (let i = 0; i < o.len; i++) { const cx = x + (i + .5) * ww / o.len, cy = top + hh / 2, R = Math.min(ww / o.len, hh) * .48; X.fillStyle = 'rgba(0,0,0,.12)'; X.beginPath(); X.arc(cx + 2, cy + 3, R, 0, 7); X.fill();
      X.fillStyle = i % 2 ? '#0d1517' : '#ffffff'; X.beginPath(); X.arc(cx, cy, R, 0, 7); X.fill(); X.fillStyle = '#1fb3c2'; X.beginPath(); X.arc(cx, cy, R * .42, 0, 7); X.fill(); X.strokeStyle = i % 2 ? '#2a3537' : '#80c6ce'; X.lineWidth = 1.5; X.beginPath(); X.arc(cx, cy, R, 0, 7); X.stroke(); } } }
  function duck(d) { const k = cell; let x = d.fx, r = d.fr; const p = Math.min(1, d.hopT), lift = Math.sin(p * Math.PI) * k * .35;
    const px = x * k + k / 2, py = sy(r) + k / 2 - lift; const black = d.who === 1 && !two;
    if (d.dead) { X.globalAlpha = Math.max(.15, 1 - d.dead); }
    X.fillStyle = 'rgba(0,0,0,.18)'; X.beginPath(); X.ellipse(px, sy(r) + k * .78, k * .28, k * .09, 0, 0, 7); X.fill();
    const body = black ? '#0d1517' : '#ffffff', ring = black ? '#ffffff' : '#017785'; const face = d.dir === 'left' ? -1 : d.dir === 'right' ? 1 : 0, back = d.dir === 'down';
    X.fillStyle = ring; X.beginPath(); X.ellipse(px, py + k * .16, k * .36, k * .16, 0, 0, 7); X.fill(); X.fillStyle = black ? '#c3cdcf' : '#80c6ce'; X.beginPath(); X.ellipse(px, py + k * .16, k * .2, k * .07, 0, 0, 7); X.fill();
    X.fillStyle = body; X.beginPath(); X.ellipse(px, py + k * .02, k * .27, k * .24, 0, 0, 7); X.fill(); X.beginPath(); X.arc(px + face * k * .08, py - k * .2, k * .17, 0, 7); X.fill();
    X.strokeStyle = black ? '#4a5759' : '#c3cdcf'; X.lineWidth = 1; X.beginPath(); X.arc(px + face * k * .08, py - k * .2, k * .17, 0, 7); X.stroke();
    if (!back) { X.fillStyle = '#f2a93b'; X.beginPath(); X.ellipse(px + face * k * .24, py - k * .12, k * (face ? .12 : .1), k * .065, 0, 0, 7); X.fill();
      X.fillStyle = black ? '#fff' : '#0d1517'; for (const s of face ? [0] : [-1, 1]) { X.beginPath(); X.arc(px + face * k * .14 + s * k * .07, py - k * .24, k * .03, 0, 7); X.fill(); } }
    X.fillStyle = black ? '#ffffff' : '#017785'; X.beginPath(); X.ellipse(px + face * k * .08, py - k * .34, k * .16, k * .05, 0, 0, 7); X.fill(); X.beginPath(); X.arc(px + face * k * .08, py - k * .35, k * .09, Math.PI, 0); X.fill();   // sun hat
    X.globalAlpha = 1; }
  function draw() { X.clearRect(0, 0, w, h); const lo = Math.floor(camRow) - 2, hi = Math.ceil(camRow + h / cell) + 2;
    for (let r = Math.max(0, lo); r <= Math.min(world.lanes.length - 1, hi); r++) drawLane(world.lanes[r], sy(r));
    if (lo < 0) { X.fillStyle = '#b2dcbf'; X.fillRect(0, sy(-1), w, h - sy(-1)); }
    ducks.slice().sort((a, b) => b.fr - a.fr).forEach(duck);
    for (const f of fx) { X.globalAlpha = Math.max(0, 1 - f.t / .8); X.fillStyle = f.c; X.beginPath(); X.arc(f.x, f.y - f.t * 30, 3 + f.t * 8, 0, 7); X.fill(); } X.globalAlpha = 1;
    if (LOGO.complete && LOGO.naturalWidth) { const lw = Math.min(110, w * .28), lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.globalAlpha = .55; X.drawImage(LOGO, w - lw - 10, 10, lw, lh); X.globalAlpha = 1; } }
  // ---- moves
  const DIRS = { up: [0, 1], down: [0, -1], left: [-1, 0], right: [1, 0] };
  function hop(d, dir) { if (done || d.dead || d.fin || d.hopT < .65) return false; const [dx, dr] = DIRS[dir], L = world.lanes[d.r];
    const nr = d.r + dr; if (nr < 0) return false; const nL = world.lanes[nr]; let nx = (L.type === 'water' && dr === 0) ? d.x + dx : (nL.type === 'water' ? (L.type === 'water' ? d.x + dx : Math.round(d.x) + dx) : Math.round(d.x) + dx);
    if (nL.type !== 'water') nx = Math.round(nx); if (nx < 0 || nx > COLS - 1) { d.dir = dir; return false; }
    if (nL.type === 'grass' && nL.trees.has(Math.round(nx))) { d.dir = dir; return false; }
    d.dir = dir; d.ox = d.x; d.or = d.r; d.x = nx; d.r = nr; d.hopT = 0;
    if (nr > d.best) { d.best = nr; } if (nL.type === 'grass' || nL.type === 'finish') d.check = nr;
    if (nL.type === 'grass' && nL.coins.has(Math.round(nx)) && d.who === 0) { nL.coins.delete(Math.round(nx)); d.coins++; fx.push({ x: nx * cell + cell / 2, y: sy(nr) + cell / 2, t: 0, c: '#f2b84b' }); }
    if (d.who === 0) hud(); return true; }
  function die(d, why) { if (d.dead) return; d.dead = .001; d.why = why; const k = cell; for (let i = 0; i < 6; i++) fx.push({ x: d.fx * k + k / 2 + (Math.random() - .5) * k * .6, y: sy(d.fr) + k / 2, t: -i * .03, c: why === 'water' ? '#ffffff' : '#c3cdcf' });
    if (d.who === 0 || two) { d.lives--; hud(); ctx.status(why === 'water' ? 'Splash! Ride the floats across the water.' : why === 'edge' ? 'The float carried you away!' : 'Beep beep! Watch the carts.'); } }
  function respawn(d) { const r = d.check; let c = Math.round(Math.max(0, Math.min(COLS - 1, d.x))); const L = world.lanes[r];
    if (L.trees && L.trees.has(c)) { for (const k of [1, -1, 2, -2, 3, -3, 4, -4]) if (c + k >= 0 && c + k < COLS && !L.trees.has(c + k)) { c += k; break; } }
    Object.assign(d, { r, x: c, fx: c, fr: r, dead: 0, hopT: 1, dir: 'up' }); }
  function update(dt) { const s = dt / 1000; t += s;
    for (const f of fx) f.t += s; fx = fx.filter(f => f.t < .8);
    for (const d of ducks) {
      if (d.dead) { d.dead += s * 1.4; if (d.dead >= 1) { if ((d.who === 0 || two) && d.lives <= 0) { return lost(d); } respawn(d); } continue; }
      if (d.fin) continue;
      if (d.hopT < 1) { d.hopT = Math.min(1, d.hopT + s / .14); const e = 1 - Math.pow(1 - d.hopT, 2); d.fx = d.ox + (d.x - d.ox) * e; d.fr = d.or + (d.r - d.or) * e; }
      else { d.fx = d.x; d.fr = d.r; }
      const L = world.lanes[d.r];
      if (L.type === 'water' && d.hopT >= 1) { const f = floatAt(world, d.r, d.x, t); if (!f) { die(d, 'water'); continue; } d.x += L.dir * L.speed * s; d.fx = d.x; if (d.x < -.45 || d.x > COLS - .55) { die(d, 'edge'); continue; } }
      if (L.type === 'road' && d.hopT > .5 && hitAt(world, d.r, d.fx, t)) { die(d, 'cart'); continue; }
      if (L.type === 'finish' && d.hopT >= 1) { d.fin = true; if (d.who === 0) return won(); if (vs) return lostRace(); }
      if (vs && d.who === 1 && d.hopT >= 1) { d.think = (d.think || 0) - s; if (d.think <= 0) { const m = think(world, d, t, 2); d.think = m ? (V.ai === 'hard' ? .12 : .2) + Math.random() * (V.ai === 'hard' ? .08 : .3) : .06; if (m) hop(d, m); } } }
    // camera follows your duck
    const want = Math.max(0, me().fr - 3.2); camRow += (want - camRow) * Math.min(1, s * 6); }
  function won() { const d = me(); if (two) return turnDone(true); end(true, '', vs ? `You reached Relaxtay Beach first! Relaxtay was on row ${ducks[1].best}.` : `You made it to Relaxtay Beach${d.coins ? ` with ${d.coins} key${d.coins === 1 ? '' : 's'}` : ''}!`, (N * 10 + d.coins * 50 + d.lives * 100)); }
  function lostRace() { end(false, 'Relaxtay wins', `Relaxtay’s duck reached the beach first. You got to row ${me().best} of ${N}.`); }
  function lost() { if (two) return turnDone(false); end(false, 'Out of hops', `You got to row ${me().best} of ${N}. Try again?`); }
  function turnDone(fin) { const d = me(); results[turnIdx] = { best: d.best, fin, time: t }; started = false; cancelAnimationFrame(raf); raf = 0;
    if (turnIdx === 0) { turnIdx = 1; resetRun(); world = makeWorld({ rows: N, seed: SEED, speed: SPEED, water: V.water !== false });   // same course for both players hud(); draw();
      msg(`<span>${names[0]} ${fin ? `reached the beach in ${Math.round(results[0].time)} s` : `got to row ${results[0].best}`}. Pass to ${names[1]}!</span><button class="rh-go" id="rhGo2">${names[1]}: go</button>`); stage.querySelector('#rhGo2').addEventListener('click', () => begin()); return; }
    const [a, b] = results; let win; if (a.fin && b.fin) win = a.time === b.time ? -1 : (a.time < b.time ? 0 : 1); else if (a.best !== b.best) win = a.best > b.best ? 0 : 1; else win = -1;
    end(true, '', win < 0 ? 'It’s a tie!' : `${names[win]} wins! ${a.fin && b.fin ? `Beach in ${Math.round(results[win].time)} s.` : `Row ${results[win].best} vs ${results[1 - win].best}.`}`); }
  const msg = hh => { OV.innerHTML = hh; OV.style.display = hh ? '' : 'none'; };
  function end(ok, title, text, score) { done = true; cancelAnimationFrame(raf); draw(); hud(); ctx.status(text);
    if (ok) timers.push(setTimeout(() => ctx.win({ text, score }), 900)); else { msg(`<span>${title}</span>`); timers.push(setTimeout(() => ctx.lose({ title, text }), 1100)); } }
  function loop(ts) { raf = 0; if (done || paused || !started) return; const dt = Math.min(60, ts - (lastT || ts)); lastT = ts;
    if (stage._roadhop.beforeFrame) try { stage._roadhop.beforeFrame(); } catch (e) { }
    update(dt); draw(); if (!done && started) raf = requestAnimationFrame(loop); }
  function begin() { if (started || done) return; started = true; msg(''); lastT = 0; ctx.status(vs ? `Race Relaxtay’s black duck to Relaxtay Beach (row ${N}).` : two ? `${names[turnIdx]}: hop as far as you can!` : `Hop to Relaxtay Beach, ${N} rows up. Tap to hop.`); hud(); raf = requestAnimationFrame(loop); }
  function startCard() { msg(`<span>${two ? `${names[0]} goes first. Tap to hop forward!` : 'Tap to hop forward, swipe to hop sideways'}</span><button class="rh-go" id="rhGo">Start</button>`); stage.querySelector('#rhGo').addEventListener('click', begin); }
  function go(dir) { if (!started) { if (!done && !two && dir === 'up') begin(); else return; } hop(me(), dir); }
  PAD.addEventListener('pointerdown', e => { const b = e.target.closest('button[data-d]'); if (!b) return; e.preventDefault(); b.classList.add('hit'); timers.push(setTimeout(() => b.classList.remove('hit'), 120)); go(b.dataset.d); });
  PAD.addEventListener('click', e => { const b = e.target.closest('button[data-d]'); if (b && e.detail === 0) go(b.dataset.d); });
  let sw = null;
  C.addEventListener('pointerdown', e => { e.preventDefault(); sw = { x: e.clientX, y: e.clientY, id: e.pointerId, used: false }; try { C.setPointerCapture(e.pointerId); } catch (_) { } });
  C.addEventListener('pointermove', e => { if (!sw || sw.used || e.pointerId !== sw.id) return; const dx = e.clientX - sw.x, dy = e.clientY - sw.y; if (Math.max(Math.abs(dx), Math.abs(dy)) < 26) return; sw.used = true; go(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up')); });
  C.addEventListener('pointerup', e => { if (!sw || e.pointerId !== sw.id) return; if (!sw.used) go('up'); sw = null; });
  C.addEventListener('pointercancel', () => { sw = null; });
  const KEYS = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right', ' ': 'up' };
  const kd = e => { const d = KEYS[e.key]; if (!d || done) return; e.preventDefault(); if (!e.repeat) go(d); }; document.addEventListener('keydown', kd);
  const pauseNow = () => { if (started && !done && !paused) { paused = true; cancelAnimationFrame(raf); raf = 0; msg('<span>Paused</span><button class="rh-go" id="rhRes">Keep hopping</button>'); stage.querySelector('#rhRes').addEventListener('click', resume); } };
  const resume = () => { if (!paused) return; paused = false; msg(''); lastT = 0; raf = raf || requestAnimationFrame(loop); };
  const vis = () => { if (document.hidden) pauseNow(); }; document.addEventListener('visibilitychange', vis);
  const onRs = () => { fit(); draw(); }; window.addEventListener('resize', onRs);
  fit(); hud(); startCard(); draw(); LOGO.onload = () => draw();
  ctx.status(vs ? 'Race Relaxtay’s duck across the resort to the beach.' : two ? '2 players take turns: whoever hops furthest (or reaches the beach fastest) wins.' : `Hop ${N} rows to Relaxtay Beach without getting hit.`);
  if (two) import('../names.js' + new URL(import.meta.url).search).then(m => { if (done) return; m.players(stage, { game: 'roadhop', variant: V.id, seats: [{ name: 'Player 1', color: '#017785', label: 'Goes first' }, { name: 'Player 2', color: '#0d1517', label: 'Goes second' }], onNames: n => { names = n; hud(); if (!started && turnIdx === 0) startCard(); } }); }).catch(() => { });
  stage._roadhop = { get world() { return world; }, get ducks() { return ducks; }, get t() { return t; }, get started() { return started; }, get done() { return done; }, think: (i, care) => think(world, ducks[i], t, care == null ? 3 : care), beforeFrame: null, go };
  requestAnimationFrame(() => { fit(); draw(); });
  return { pause: pauseNow, resume, destroy() { done = true; cancelAnimationFrame(raf); timers.forEach(clearTimeout); window.removeEventListener('resize', onRs); document.removeEventListener('keydown', kd); document.removeEventListener('visibilitychange', vis); } };
}

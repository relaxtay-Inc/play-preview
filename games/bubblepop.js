// Bubble Pop: aim, bounce off the walls and pop 3+ bubbles of one color. Bubbles that lose their hold drop.
// The ceiling comes down every few shots. Clear the board to win. 30 generated levels. Canvas, touch-drag aiming.
export const COLS = 11, R = 20, RH = R * Math.sqrt(3), W = COLS * 2 * R, DEAD = 13, H = R + (DEAD - 1) * RH + R + 96, SY = H - 46;
export const PAL = ['#017785', '#0d1517', '#ffffff', '#3fb8c6', '#8a979a', '#014b54'];
// Brand tones are close, so each color also carries its own small mark.
const MARK = (X, x, y, r, col) => { X.save(); X.globalAlpha *= .85; X.fillStyle = X.strokeStyle = col === 2 ? '#017785' : '#ffffff'; X.lineWidth = Math.max(1.5, r * .16); X.lineCap = 'round'; X.beginPath();
  if (col === 0) X.arc(x, y, r * .2, 0, 7), X.fill(); else if (col === 1) X.arc(x, y, r * .3, 0, 7), X.stroke(); else if (col === 2) { X.moveTo(x - r * .3, y); X.lineTo(x + r * .3, y); X.moveTo(x, y - r * .3); X.lineTo(x, y + r * .3); X.stroke(); }
  else if (col === 3) { X.moveTo(x, y - r * .32); X.lineTo(x + r * .32, y); X.lineTo(x, y + r * .32); X.lineTo(x - r * .32, y); X.closePath(); X.fill(); } else if (col === 4) { X.moveTo(x - r * .32, y); X.lineTo(x + r * .32, y); X.stroke(); }
  else { X.moveTo(x, y - r * .32); X.lineTo(x + r * .3, y + r * .24); X.lineTo(x - r * .3, y + r * .24); X.closePath(); X.fill(); } X.restore(); };
const rng = s => () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
export const ncols = r => r % 2 ? COLS - 1 : COLS;
export const cx = (r, c) => R + c * 2 * R + (r % 2 ? R : 0), cy = (r, drops) => R + (r + drops) * RH;
export function nbrs(r, c) { const o = r % 2 ? [[0, -1], [0, 1], [-1, 0], [-1, 1], [1, 0], [1, 1]] : [[0, -1], [0, 1], [-1, -1], [-1, 0], [1, -1], [1, 0]];
  return o.map(([dr, dc]) => [r + dr, c + dc]).filter(([a, b]) => a >= 0 && b >= 0 && b < ncols(a)); }
export function levelOf(id) {
  const L = Math.max(1, Math.min(30, +String(id).replace(/\D/g, '') || 1));
  return { L, colors: Math.min(6, 3 + Math.floor((L - 1) / 7)), rows: Math.min(9, 4 + Math.floor((L - 1) / 5)), drop: Math.max(4, 9 - Math.floor((L - 1) / 6)), pat: (L - 1) % 6 };
}
export function build(lv) {
  const rnd = rng(lv.L * 7919 + 17), g = [], k = lv.colors, pick = () => Math.floor(rnd() * k);
  for (let r = 0; r < lv.rows; r++) { g[r] = []; const n = ncols(r);
    for (let c = 0; c < n; c++) { let col = null; const m = (n - 1) / 2, d = Math.abs(c - m);
      switch (lv.pat) {
        case 0: col = pick(); break;                                                     // scattered
        case 1: col = Math.floor(r / 2) % k; if (rnd() < .2) col = pick(); break;        // bands
        case 2: col = d <= lv.rows - r + 1 ? (Math.floor(d / 2) + r) % k : null; break;    // tent
        case 3: col = Math.floor(c / 3 + r / 3) % k; if (rnd() < .15) col = pick(); break; // diagonal stripes
        case 4: col = (r % 3 === 2 && c % 4 === 1) ? null : (Math.floor(c / 2) + Math.floor(r / 2)) % k; break; // checks with windows
        default: col = d < 1.6 || r < 2 || (r + c) % 5 === 0 ? (r + Math.floor(c / 3)) % k : (rnd() < .5 ? pick() : null);  // palms
      }
      g[r][c] = col; } }
  // keep only bubbles that hang from the top
  const keep = hung(g); for (let r = 0; r < g.length; r++) for (let c = 0; c < g[r].length; c++) if (!keep.has(r * 100 + c)) g[r][c] = null;
  return g;
}
export const at = (g, r, c) => g[r] && g[r][c] != null ? g[r][c] : null;
export function hung(g) {
  const seen = new Set(), q = []; (g[0] || []).forEach((v, c) => { if (v != null) { seen.add(c); q.push([0, c]); } });
  while (q.length) { const [r, c] = q.pop(); for (const [a, b] of nbrs(r, c)) if (at(g, a, b) != null && !seen.has(a * 100 + b)) { seen.add(a * 100 + b); q.push([a, b]); } }
  return seen;
}
export const count = g => g.reduce((s, row) => s + (row || []).filter(v => v != null).length, 0);
export const colorsLeft = g => [...new Set(g.flatMap(row => (row || []).filter(v => v != null)))];
// trace a shot: returns path points and the landing cell
export function trace(g, drops, ang) {
  let x = W / 2, y = SY, dx = Math.cos(ang), dy = -Math.sin(ang); const pts = [[x, y]], step = 3, hit = (2 * R) * .86;
  for (let i = 0; i < 3000; i++) {
    x += dx * step; y += dy * step;
    if (x < R) { x = 2 * R - x; dx = -dx; pts.push([x, y]); } if (x > W - R) { x = 2 * (W - R) - x; dx = -dx; pts.push([x, y]); }
    let stop = y <= R + drops * RH;
    if (!stop) { const r0 = Math.round((y - R) / RH - drops); for (let r = r0 - 1; r <= r0 + 1 && !stop; r++) { if (!g[r]) continue; for (let c = 0; c < g[r].length; c++) if (g[r][c] != null && Math.hypot(cx(r, c) - x, cy(r, drops) - y) < hit) { stop = true; break; } } }
    if (stop) { pts.push([x, y]); return { pts, cell: snap(g, drops, x, y) }; }
  }
  return { pts, cell: null };
}
export function snap(g, drops, x, y) {
  let best = null, bd = 1e9; const r0 = Math.max(0, Math.round((y - R) / RH - drops));
  for (let r = Math.max(0, r0 - 1); r <= r0 + 1; r++) for (let c = 0; c < ncols(r); c++) { if (at(g, r, c) != null) continue;
    if (r > 0 && !nbrs(r, c).some(([a, b]) => at(g, a, b) != null)) continue; const d = Math.hypot(cx(r, c) - x, cy(r, drops) - y); if (d < bd) { bd = d; best = [r, c]; } }
  return best;
}
// place a bubble and resolve; returns { popped:[...], dropped:[...] }
export function place(g, r, c, col) {
  while (g.length <= r) g.push(Array(ncols(g.length)).fill(null));
  g[r][c] = col; const grp = [[r, c]], seen = new Set([r * 100 + c]);
  for (let i = 0; i < grp.length; i++) for (const [a, b] of nbrs(...grp[i])) if (at(g, a, b) === col && !seen.has(a * 100 + b)) { seen.add(a * 100 + b); grp.push([a, b]); }
  const popped = [], dropped = [];
  if (grp.length >= 3) { grp.forEach(([a, b]) => { popped.push([a, b, col]); g[a][b] = null; });
    const keep = hung(g); g.forEach((row, a) => row.forEach((v, b) => { if (v != null && !keep.has(a * 100 + b)) { dropped.push([a, b, v]); g[a][b] = null; } })); }
  while (g.length && g[g.length - 1].every(v => v == null)) g.pop();
  return { popped, dropped };
}
export const lowest = g => { for (let r = g.length - 1; r >= 0; r--) if (g[r].some(v => v != null)) return r; return -1; };
// a simple planner for tests and hints: best angle for the current (and optionally the next) bubble
export function bestShot(g, drops, cur, nxt) {
  let best = null;
  for (const [col, swap] of [[cur, false], [nxt, true]]) { if (col == null) continue;
    for (let i = 0; i <= 160; i++) { const ang = (10 + i) * Math.PI / 180, t = trace(g, drops, ang); if (!t.cell) continue;
      const g2 = g.map(r => r.slice()), res = place(g2, t.cell[0], t.cell[1], col), [r, c] = t.cell;
      let s = res.popped.length * 10 + res.dropped.length * 14 - (swap ? 1 : 0);
      if (!res.popped.length) { s = nbrs(r, c).filter(([a, b]) => at(g, a, b) === col).length * 3 - r * .6 - (lowest(g2) + drops >= DEAD - 2 ? 30 : 0); }
      if (!count(g2)) s += 1000;
      if (!best || s > best.s) best = { s, ang, swap, cell: t.cell }; } }
  return best;
}
export function mount(stage, ctx) {
  const lv = levelOf(ctx.variant.id || ctx.variant.level), g = build(lv); let drops = 0, shots = 0, score = 0, done = false, busy = false, aim = null, raf = 0, fx = [], flying = null;
  const present = () => colorsLeft(g), rcol = () => { const p = present(); return p.length ? p[Math.floor(Math.random() * p.length)] : 0; };
  let cur = rcol(), nxt = rcol();
  stage.innerHTML = `<style>
  .bp-hud{display:flex;gap:8px;margin:0 auto 10px;max-width:min(100%,760px,calc((100vh - 300px) * ${(W / H).toFixed(4)}))}.bp-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap}.bp-hud b{font-size:18px;color:var(--brand-dd)}.bp-hud small{font-weight:700;color:var(--muted);font-size:12px}
  .bp-wrap{width:min(100%,760px,calc((100vh - 300px) * ${(W / H).toFixed(4)}));min-width:280px;margin:0 auto;position:relative;-webkit-touch-callout:none;user-select:none;-webkit-user-select:none}
  .bp-c{display:block;width:100%;height:auto;border-radius:22px;touch-action:none;box-shadow:inset 0 0 0 1px var(--t200);background:#eef7f8;cursor:crosshair}
  .bp-swap{position:absolute;left:4%;bottom:1.2%;border:0;background:#fff;border-radius:99px;padding:6px 12px;min-height:44px;min-width:76px;touch-action:manipulation;font-weight:800;font-size:13px;color:var(--brand-d);box-shadow:0 1px 4px rgba(1,75,84,.2)}
  .bpx-logo{display:block;width:132px;height:34px;background:url(/play-preview/img/logo.png) center/contain no-repeat;margin:12px auto 4px;flex:none}
  </style><div class="bp-hud"><div><b id="bpS">0</b><small>score</small></div><div><b id="bpN">0</b><small>left</small></div><div><b id="bpD">${lv.drop}</b><small>to drop</small></div></div>
  <div class="bp-wrap"><canvas class="bp-c" id="bpC" aria-label="Bubble board. Drag to aim, let go to shoot."></canvas><button class="bp-swap" id="bpW">Swap ⇄</button></div><span class="bpx-logo" role="img" aria-label="Relaxtay"></span>`;
  const C = stage.querySelector('#bpC'), X = C.getContext('2d'), dpr = Math.min(4, Math.min(2, window.devicePixelRatio || 1) * Math.max(1, (C.getBoundingClientRect().width || W) / W));
  C.width = W * dpr; C.height = H * dpr; X.scale(dpr, dpr);
  const ball = (x, y, col, a = 1, s = 1) => { const rr = R * .94 * s; X.globalAlpha = a; const gr = X.createRadialGradient(x - rr * .35, y - rr * .4, rr * .1, x, y, rr);
    gr.addColorStop(0, '#ffffff'); gr.addColorStop(.18, PAL[col]); gr.addColorStop(1, shade(PAL[col])); X.fillStyle = gr; X.beginPath(); X.arc(x, y, rr, 0, 7); X.fill();
    X.fillStyle = 'rgba(255,255,255,.55)'; X.beginPath(); X.ellipse(x - rr * .32, y - rr * .38, rr * .26, rr * .16, -.6, 0, 7); X.fill(); MARK(X, x, y + rr * .06, rr, col); X.globalAlpha = 1; };
  function shade(h) { const n = parseInt(h.slice(1), 16), f = v => Math.round(v * .68); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; }
  function draw() {
    X.clearRect(0, 0, W, H); const top = drops * RH, bg = X.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#f4fbfb'); bg.addColorStop(1, '#d6eef1'); X.fillStyle = bg; X.fillRect(0, 0, W, H);
    if (top > 0) { X.fillStyle = '#017785'; X.fillRect(0, 0, W, top); X.fillStyle = 'rgba(255,255,255,.12)'; for (let x = -H; x < W; x += 18) { X.beginPath(); X.moveTo(x, top); X.lineTo(x + top, 0); X.lineTo(x + top + 8, 0); X.lineTo(x + 8, top); X.fill(); } }
    const dl = R + (DEAD - 1) * RH + R + 2; X.strokeStyle = 'rgba(200,50,58,.55)'; X.setLineDash([6, 6]); X.lineWidth = 2; X.beginPath(); X.moveTo(0, dl); X.lineTo(W, dl); X.stroke(); X.setLineDash([]);
    g.forEach((row, r) => row.forEach((v, c) => { if (v != null) ball(cx(r, c), cy(r, drops), v); }));
    if (aim && !busy && !done) { const t = trace(g, drops, aim); X.strokeStyle = PAL[cur]; X.lineWidth = 3; X.setLineDash([2, 9]); X.lineCap = 'round'; X.beginPath(); t.pts.forEach(([x, y], i) => i ? X.lineTo(x, y) : X.moveTo(x, y)); X.stroke(); X.setLineDash([]);
      if (t.cell) { X.strokeStyle = PAL[cur]; X.globalAlpha = .6; X.lineWidth = 2; X.beginPath(); X.arc(cx(t.cell[0], t.cell[1]), cy(t.cell[0], drops), R * .9, 0, 7); X.stroke(); X.globalAlpha = 1; } }
    // shooter
    X.fillStyle = 'rgba(1,119,133,.12)'; X.beginPath(); X.arc(W / 2, SY, R * 1.7, 0, 7); X.fill();
    if (!flying && !done) ball(W / 2, SY, cur); ball(W / 2 - 74, SY + 10, nxt, .95, .78);
    X.fillStyle = '#647275'; X.font = '700 11px Manrope, sans-serif'; X.textAlign = 'center'; X.fillText('next', W / 2 - 74, SY + 36);
    if (flying) ball(flying.x, flying.y, flying.col);
    fx.forEach(f => ball(f.x, f.y, f.col, f.a, f.s));
  }
  function loop(ts) {
    raf = 0; let more = false;
    if (flying) { const f = flying; let d = f.speed; while (d > 0 && f.i < f.pts.length - 1) { const [x1, y1] = f.pts[f.i + 1], dd = Math.hypot(x1 - f.x, y1 - f.y);
        if (dd <= d) { f.x = x1; f.y = y1; f.i++; d -= dd; } else { f.x += (x1 - f.x) / dd * d; f.y += (y1 - f.y) / dd * d; d = 0; } }
      if (f.i >= f.pts.length - 1) { flying = null; land(f); } more = true; }
    fx = fx.filter(f => { if (f.kind === 'pop') { f.s += .06; f.a -= .09; } else { f.vy += .6; f.y += f.vy; f.x += f.vx; } return f.a > 0 && f.y < H + R; }); if (fx.length) more = true;
    draw(); if (more) raf = requestAnimationFrame(loop);
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
  const hud = () => { stage.querySelector('#bpS').textContent = score.toLocaleString(); stage.querySelector('#bpN').textContent = count(g); stage.querySelector('#bpD').textContent = lv.drop - shots % lv.drop; };
  function shoot(ang) {
    if (busy || done) return false; const t = trace(g, drops, ang); if (!t.cell) return false;
    busy = true; aim = null; const pts = t.pts.slice(0, -1).concat([[cx(t.cell[0], t.cell[1]), cy(t.cell[0], drops)]]);
    flying = { x: W / 2, y: SY, i: 0, pts, col: cur, cell: t.cell, speed: 22 }; cur = nxt; nxt = rcol(); kick(); return true;
  }
  function land(f) {
    const [r, c] = f.cell, res = place(g, r, c, f.col); shots++;
    res.popped.forEach(([a, b, v]) => fx.push({ kind: 'pop', x: cx(a, b), y: cy(a, drops), col: v, a: 1, s: 1 }));
    res.dropped.forEach(([a, b, v]) => fx.push({ kind: 'drop', x: cx(a, b), y: cy(a, drops), col: v, a: 1, s: 1, vx: (Math.random() - .5) * 3, vy: -2 - Math.random() * 2 }));
    score += res.popped.length * 10 + res.dropped.length * 20 * (1 + Math.floor(res.dropped.length / 5));
    if (!count(g)) { done = true; hud(); draw(); ctx.status(`Board cleared in ${shots} shots!`); score += 500; setTimeout(() => ctx.win({ score, text: `Level ${lv.L} cleared in ${shots} shots.` }), 600); kick(); return; }
    if (shots % lv.drop === 0) { drops++; ctx.status('The ceiling dropped a row.'); }
    // keep the bubbles in hand to colors still on the board
    const p = present(); if (!p.includes(cur)) cur = rcol(); if (!p.includes(nxt)) nxt = rcol();
    hud(); busy = false;
    if (lowest(g) + drops >= DEAD) { done = true; draw(); ctx.status('The bubbles reached the line.'); setTimeout(() => ctx.lose({ title: 'Too low', text: `The bubbles reached the line with ${count(g)} left. Pop the low ones first.` }), 600); return; }
    if (!res.popped.length || shots % lv.drop) status();
    kick();
  }
  const status = () => ctx.status(`Level ${lv.L}: ${count(g)} bubbles · the ceiling drops in ${lv.drop - shots % lv.drop} shot${lv.drop - shots % lv.drop === 1 ? '' : 's'}. Drag to aim, let go to shoot.`);
  const toLocal = e => { const b = C.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * W, (e.clientY - b.top) / b.height * H]; };
  const angOf = e => { const [x, y] = toLocal(e); if (y > SY - 6) return null; let a = Math.atan2(SY - y, x - W / 2); return Math.max(.14, Math.min(Math.PI - .14, a)); };
  let down = false;
  C.addEventListener('pointerdown', e => { e.preventDefault(); if (busy || done) return; down = true; aim = angOf(e); draw(); });
  const mv = e => { if (!down && (e.pointerType !== 'mouse' || e.target !== C)) return; if (busy || done) return; aim = angOf(e); draw(); };
  const up = e => { if (!down) return; down = false; const a = angOf(e); if (a != null) shoot(a); else { aim = null; draw(); } };
  const cancel = () => { if (down) { down = false; aim = null; draw(); } };
  addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', cancel);
  C.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && !down) { aim = null; draw(); } });
  stage.querySelector('#bpW').onclick = () => { if (busy || done) return; [cur, nxt] = [nxt, cur]; draw(); };
  hud(); draw(); status();
  stage._bubblepop = { g, lv, state: () => ({ drops, shots, cur, nxt, busy, done, n: count(g) }), best: () => bestShot(g, drops, cur, nxt), aimPoint: ang => { const b = C.getBoundingClientRect(), s = b.width / W; return [b.left + (W / 2 + Math.cos(ang) * 160) * s, b.top + (SY - Math.sin(ang) * 160) * s]; } };
  function __f3Run() { __f3Box(stage, [stage.querySelector('.bp-wrap'), stage.querySelector('.bp-hud')], 240); }
  const __f3off = __f3Attach(stage, __f3Run);   /* fit3-20261108 */
  return { destroy() { __f3off(); done = true; if (raf) cancelAnimationFrame(raf); removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', cancel); } };
}

/* fit3-20261108: the whole game fits on screen with no scrolling (iPad both ways, phones, TV). Sizes come from the room left under the page header,
   minus the phone tab bar / iPad home bar; re-fits on resize, rotate and when the page settles. Only sizes change, never the game. */
function __f3SafeB() { try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }
function __f3Lim() { const tb = document.querySelector('.tabbar'), tbH = tb && getComputedStyle(tb).display !== 'none' ? tb.getBoundingClientRect().height : 0; return (window.innerHeight || 800) - Math.max(tbH, __f3SafeB()) - 8; }
function __f3Bot(stage) { let b = 0; for (const c of stage.children) { if (c.tagName === 'STYLE') continue; const r = c.getBoundingClientRect(); if (r.height) b = Math.max(b, r.bottom); } return b + (window.scrollY || 0); }
function __f3Fit(stage, apply) {   // apply(t): t=1 natural size … t=0 smallest allowed; picks the biggest t that fits
  if (!stage.isConnected) return 1; const over = () => __f3Bot(stage) - __f3Lim();
  apply(1); if (over() <= 0) return 1; apply(0); if (over() > 0) return 0;
  let lo = 0, hi = 1; for (let i = 0; i < 9; i++) { const m = (lo + hi) / 2; apply(m); if (over() <= 0) lo = m; else hi = m; }
  apply(lo); return lo;
}
function __f3Box(stage, els, min) {   // cap the width of a width-sized board (its height follows the width)
  els = els.filter(Boolean); if (!els.length) return; els.forEach(e => { e.style.maxWidth = ''; e.style.minWidth = ''; });
  const nat = els[0].getBoundingClientRect().width; if (!nat) return; const mn = Math.min(min, nat);
  __f3Fit(stage, t => { const w = Math.floor(mn + t * (nat - mn)) + 'px'; els.forEach(e => { e.style.maxWidth = w; e.style.minWidth = '0px'; }); });
}
function __f3Attach(stage, run) {
  let raf = 0, lw = 0, lh = 0, n = 0, t0 = 0; const go = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const now = Date.now(); if (now - t0 > 1000) { t0 = now; n = 0; } if (++n > 8) return; try { run(); } catch (e) { } lw = stage.clientWidth; lh = stage.offsetHeight; }); };
  const ts = [0, 150, 500, 1300].map(t => setTimeout(go, t)); addEventListener('resize', go); addEventListener('orientationchange', go); if (window.visualViewport) visualViewport.addEventListener('resize', go);
  const ro = window.ResizeObserver ? new ResizeObserver(() => { if (Math.abs(stage.clientWidth - lw) > 2 || Math.abs(stage.offsetHeight - lh) > 2) go(); }) : null; if (ro) ro.observe(stage);   // also when the game's own content grows (a longer question, a new row)
  return () => { ts.forEach(clearTimeout); cancelAnimationFrame(raf); removeEventListener('resize', go); removeEventListener('orientationchange', go); if (window.visualViewport) visualViewport.removeEventListener('resize', go); if (ro) ro.disconnect(); };
}

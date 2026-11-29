// 2048 Tiles: slide and merge. Variants set the board size and the target tile.
const VAR = { g4: { n: 4, goal: 2048 }, q4: { n: 4, goal: 512 }, g5: { n: 5, goal: 2048 }, g3: { n: 3, goal: 256 } };
const COL = { 2: ['#eef7f8', '#0d1517'], 4: ['#d9eef0', '#0d1517'], 8: ['#b3dde2', '#014b54'], 16: ['#80c6ce', '#fff'], 32: ['#3fa9b5', '#fff'], 64: ['#017785', '#fff'], 128: ['#01606b', '#fff'], 256: ['#014b54', '#fff'], 512: ['#06363c', '#fff'], 1024: ['#1d2a2c', '#fff'], 2048: ['#0d1517', '#fff'] };
export function mount(stage, ctx) {
  const V = VAR[ctx.variant.id] || VAR.g4, n = V.n; let grid = Array.from({ length: n }, () => Array(n).fill(null)), score = 0, done = false, uid = 0, best = +localStorage.getItem('rp:tiles:best:' + ctx.variant.id) || 0;
  stage.innerHTML = `<style>
  .t4-hud{display:flex;gap:10px;margin:0 auto 12px;max-width:760px}.t4-hud div{background:var(--t50);border-radius:14px;padding:8px 14px;min-width:96px}.t4-hud b{display:block;font-size:22px;color:var(--brand-dd)}.t4-hud small{font-weight:700;color:var(--muted)}
  .t4{position:relative;width:min(100%,760px,calc(100vh - 290px));min-width:280px;aspect-ratio:1;margin:0 auto;background:var(--brand-dd);border-radius:20px;touch-action:none;-webkit-touch-callout:none;user-select:none;-webkit-user-select:none;container-type:inline-size;--g:${n === 3 ? 12 : n === 4 ? 10 : 8}px}
  .t4 .bg,.t4 .tl{position:absolute;width:calc((100% - var(--g)*${n + 1})/${n});height:calc((100% - var(--g)*${n + 1})/${n});border-radius:12px}
  .t4 .bg{background:rgba(255,255,255,.12);pointer-events:none}
  .t4 .tl.big{font-size:clamp(14px,${n === 3 ? 9 : n === 4 ? 7 : 5.4}cqw,${n === 3 ? 66 : n === 4 ? 54 : 40}px)}
  .t4 .tl{display:grid;place-items:center;font-weight:800;transition:left .12s,top .12s;font-size:clamp(18px,${n === 3 ? 13 : n === 4 ? 10 : 7.5}cqw,${n === 3 ? 96 : n === 4 ? 76 : 56}px);pointer-events:none;box-shadow:0 2px 0 rgba(0,0,0,.12)}
  .t4 .tl.new{animation:t4n .18s}.t4 .tl.mg{animation:t4m .18s}@keyframes t4n{from{transform:scale(.2)}}@keyframes t4m{50%{transform:scale(1.15)}}
  .t4x-logo{display:block;width:132px;height:34px;background:url(/play-preview/img/logo.png) left center/contain no-repeat;margin:2px 0 10px;flex:none;margin:0 auto 6px}
  </style><div class="t4-hud"><div><b id="t4S">0</b><small>score</small></div><div><b>${V.goal}</b><small>target tile</small></div><div><b id="t4B">${best}</b><small>best</small></div></div><div class="t4-sw" style="touch-action:none;padding:4px 0 16px"><div class="t4" id="t4" role="application" aria-label="2048 Tiles board. Use arrow keys or swipe."></div></div><span class="t4x-logo" role="img" aria-label="Relaxtay"></span>`;
  const B = stage.querySelector('#t4');
  const pos = (r, c) => [`calc(var(--g) + ${c} * ((100% - var(--g)*${n + 1})/${n} + var(--g)))`, `calc(var(--g) + ${r} * ((100% - var(--g)*${n + 1})/${n} + var(--g)))`];
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { const d = document.createElement('div'); d.className = 'bg'; [d.style.left, d.style.top] = pos(r, c); B.appendChild(d); }
  function paint(t, cls) { const [bg, fg] = COL[t.v] || ['#0d1517', '#fff']; t.el.style.background = bg; t.el.style.color = fg; t.el.textContent = t.v; t.el.dataset.v = t.v; t.el.classList.toggle('big', String(t.v).length >= 4); if (cls) { t.el.classList.remove('new', 'mg'); t.el.offsetWidth; t.el.classList.add(cls); } }
  function move(t, r, c) { t.r = r; t.c = c; [t.el.style.left, t.el.style.top] = pos(r, c); t.el.dataset.r = r; t.el.dataset.c = c; }
  function add() { const e = []; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (!grid[r][c]) e.push([r, c]); if (!e.length) return; const [r, c] = e[Math.floor(Math.random() * e.length)];
    const t = { id: ++uid, v: Math.random() < 0.9 ? 2 : 4, el: document.createElement('div') }; t.el.className = 'tl'; B.appendChild(t.el); move(t, r, c); paint(t, 'new'); grid[r][c] = t; }
  function slide(dir) {
    if (done) return; let moved = false; const dead = [];
    const lines = []; for (let i = 0; i < n; i++) { const L = []; for (let j = 0; j < n; j++) { const [r, c] = dir === 'left' ? [i, j] : dir === 'right' ? [i, n - 1 - j] : dir === 'up' ? [j, i] : [n - 1 - j, i]; L.push([r, c]); } lines.push(L); }
    const ng = Array.from({ length: n }, () => Array(n).fill(null)); const merged = [];
    for (const L of lines) { let w = 0, last = null;
      for (const [r, c] of L) { const t = grid[r][c]; if (!t) continue;
        if (last && last.v === t.v && !last.m) { last.v *= 2; last.m = true; score += last.v; const [tr, tc] = L[w - 1]; move(t, tr, tc); dead.push(t); merged.push(last); moved = true; }
        else { const [tr, tc] = L[w]; if (tr !== r || tc !== c) moved = true; move(t, tr, tc); ng[tr][tc] = t; last = t; w++; } } }
    if (!moved) return; grid = ng; setTimeout(() => { dead.forEach(t => t.el.remove()); merged.forEach(t => { t.m = false; paint(t, 'mg'); }); }, 120);
    merged.forEach(t => t.m = true); setTimeout(() => merged.forEach(t => t.m = false), 0);
    setTimeout(() => { add(); stage.querySelector('#t4S').textContent = score.toLocaleString(); if (score > best) { best = score; localStorage.setItem('rp:tiles:best:' + ctx.variant.id, best); stage.querySelector('#t4B').textContent = best; }
      const top = Math.max(...grid.flat().filter(Boolean).map(t => t.v));
      if (top >= V.goal) { done = true; setTimeout(() => ctx.win({ score, text: `You made the ${V.goal} tile! Score ${score.toLocaleString()}.` }), 250); return; }
      if (!canMove()) { done = true; setTimeout(() => ctx.lose({ title: 'No moves left', text: `Your best tile was ${top}. Score ${score.toLocaleString()}.` }), 250); } }, 130);
  }
  function canMove() { for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { const t = grid[r][c]; if (!t) return true; if (c + 1 < n && grid[r][c + 1] && grid[r][c + 1].v === t.v) return true; if (r + 1 < n && grid[r + 1][c] && grid[r + 1][c].v === t.v) return true; } return false; }
  let lock = 0; const go = d => { const t = Date.now(); if (t - lock < 140) return; lock = t; slide(d); };
  const key = e => { const d = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', a: 'left', d: 'right', w: 'up', s: 'down' }[e.key]; if (d) { e.preventDefault(); go(d); } };
  document.addEventListener('keydown', key);
  // Touch: a swipe anywhere on the board (or the area around it) slides as soon as the finger has moved far enough; the page never scrolls during it.
  let sw = null; const SA = stage.querySelector('.t4-sw');
  const swEnd = () => { sw = null; removeEventListener('pointermove', swMv); removeEventListener('pointerup', swEnd); removeEventListener('pointercancel', swEnd); };
  const swMv = e => { if (!sw || e.pointerId !== sw.id) return; e.preventDefault(); if (sw.fired) return; const dx = e.clientX - sw.x, dy = e.clientY - sw.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) >= 22) { sw.fired = true; go(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up')); } };
  SA.addEventListener('pointerdown', e => { if (e.button > 0 || e.isPrimary === false) return; e.preventDefault(); swEnd(); sw = { id: e.pointerId, x: e.clientX, y: e.clientY, fired: false };
    addEventListener('pointermove', swMv, { passive: false }); addEventListener('pointerup', swEnd); addEventListener('pointercancel', swEnd); });
  SA.addEventListener('touchmove', e => { if (e.cancelable) e.preventDefault(); }, { passive: false });
  add(); add(); ctx.status(`Swipe (or use the arrow keys). Reach the ${V.goal} tile to win.`);
  stage._tiles = { get grid() { return grid.map(r => r.map(t => t ? t.v : 0)); }, get score() { return score; }, get done() { return done; }, slide: go };
  function __f3Run() { __f3Box(stage, [stage.querySelector('#t4')], 230); }
  const __f3off = __f3Attach(stage, __f3Run);   /* fit3-20261108 */
  return { destroy() { __f3off(); done = true; swEnd(); document.removeEventListener('keydown', key); } };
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

// Four Up: drop discs into a grid, line up K in a row (across, down or diagonal). Alpha-beta computer at 3 levels, or pass and play.
// Board: cells[c * H + r], r = 0 is the bottom. 1 = you (white), 2 = computer / black.
export function makeGame(W = 7, H = 6, K = 4) { return { W, H, K, cells: new Int8Array(W * H), hts: new Int8Array(W), turn: 1, n: 0 }; }
const DIRS = [[1, 0], [0, 1], [1, 1], [1, -1]];
export function line(g, c, r) { const p = g.cells[c * g.H + r]; if (!p) return null;
  for (const [dc, dr] of DIRS) { const cs = [[c, r]];
    for (const s of [1, -1]) { let x = c + dc * s, y = r + dr * s; while (x >= 0 && x < g.W && y >= 0 && y < g.H && g.cells[x * g.H + y] === p) { cs.push([x, y]); x += dc * s; y += dr * s; } }
    if (cs.length >= g.K) return cs; }
  return null; }
export const legal = g => { const o = []; for (let c = 0; c < g.W; c++) if (g.hts[c] < g.H) o.push(c); return o; };
export function drop(g, c) { const r = g.hts[c]; g.cells[c * g.H + r] = g.turn; g.hts[c]++; g.turn = 3 - g.turn; g.n++; return r; }
export function undrop(g, c) { g.hts[c]--; g.cells[c * g.H + g.hts[c]] = 0; g.turn = 3 - g.turn; g.n--; }
const WIN = new Map();
function windows(g) { const key = g.W + 'x' + g.H + 'x' + g.K; if (WIN.has(key)) return WIN.get(key); const ws = [];
  for (let c = 0; c < g.W; c++) for (let r = 0; r < g.H; r++) for (const [dc, dr] of DIRS) { const ec = c + dc * (g.K - 1), er = r + dr * (g.K - 1); if (ec < 0 || ec >= g.W || er < 0 || er >= g.H) continue; const w = []; for (let i = 0; i < g.K; i++) w.push((c + dc * i) * g.H + r + dr * i); ws.push(w); }
  WIN.set(key, ws); return ws; }
const SC = [0, 1, 6, 40, 300, 2000];
function evaluate(g, me) { const ws = windows(g), C = g.cells, K = g.K; let s = 0;
  for (const w of ws) { let a = 0, b = 0; for (const i of w) { const v = C[i]; if (v === me) a++; else if (v) b++; } if (a && !b) s += SC[a + 5 - K] || 0; else if (b && !a) s -= (SC[b + 5 - K] || 0) * 1.15; }
  const mid = (g.W - 1) / 2; for (let c = 0; c < g.W; c++) for (let r = 0; r < g.hts[c]; r++) { const v = C[c * g.H + r]; const w = 3 - Math.abs(c - mid); s += v === me ? w : -w; }
  return s; }
function order(g) { const mid = (g.W - 1) / 2; return legal(g).sort((a, b) => Math.abs(a - mid) - Math.abs(b - mid)); }
let deadline = 0, nodes = 0, timeUp = false;
function negamax(g, d, a, b) {
  if (++nodes % 2048 === 0 && performance.now() > deadline) timeUp = true; if (timeUp) return 0;
  const ms = order(g); if (!ms.length) return 0;
  for (const c of ms) { const r = drop(g, c); const w = line(g, c, r); undrop(g, c); if (w) return 100000 + d; }
  if (d === 0) return evaluate(g, g.turn);
  for (const c of ms) { drop(g, c); const v = -negamax(g, d - 1, -b, -a); undrop(g, c); if (timeUp) return 0; if (v >= b) return v; if (v > a) a = v; }
  return a;
}
export function bestMove(g0, depth = 6, ms = 700, noise = 0) {
  const g = { ...g0, cells: g0.cells.slice(), hts: g0.hts.slice() }; const moves = order(g); if (moves.length === 1) return moves[0];
  for (const c of moves) { const r = drop(g, c); const w = line(g, c, r); undrop(g, c); if (w) return c; }
  deadline = performance.now() + ms; timeUp = false; nodes = 0; let best = moves[0];
  for (let d = 1; d <= depth; d++) { let bv = -Infinity, bm = moves[0], a = -Infinity;
    for (const c of moves) { drop(g, c); let v = -negamax(g, d - 1, -Infinity, -a); undrop(g, c); if (timeUp) break; v += noise ? (Math.random() - .5) * noise : 0; if (v > bv) { bv = v; bm = c; } if (v > a) a = v; }
    if (timeUp) break; best = bm; bestMove.depth = d; moves.sort((x, y) => (x === bm ? -1 : y === bm ? 1 : 0)); if (bv > 50000) break; }
  return best;
}
const LV = { easy: { d: 2, noise: 160, rnd: .25 }, medium: { d: 5, noise: 12, rnd: 0 }, hard: { d: 14, noise: 0, rnd: 0 } };
// Touch input (shared Relaxtay Play pattern): press shows where you are, lifting the finger plays the cell under it (a small slip still counts),
// and the board never scrolls, zooms or drops a tap. Mouse and keyboard clicks keep working through the normal click handler.
function tapUp(el, sel, fn) {
  let st = null; el.style.touchAction = 'none'; el.style.webkitTouchCallout = 'none';
  const at = (x, y) => { const t = document.elementFromPoint(x, y), c = t && t.closest && t.closest(sel); return c && el.contains(c) && !c.disabled ? c : null; };
  const hi = c => { if (c !== st.ov) { st.ov && st.ov.classList.remove('tdov'); st.ov = c; c && c.classList.add('tdov'); } };
  const mv = e => { if (st && e.pointerId === st.id) { e.preventDefault(); hi(Math.hypot(e.clientX - st.x, e.clientY - st.y) < 24 ? st.c : at(e.clientX, e.clientY)); } };
  const up = e => { if (!st || e.pointerId !== st.id) return; const s = st; st = null; window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
    s.ov && s.ov.classList.remove('tdov'); if (e.type === 'pointercancel') return;
    const c = Math.hypot(e.clientX - s.x, e.clientY - s.y) < 24 ? s.c : at(e.clientX, e.clientY);   // a small slip keeps the cell first pressed
    if (c && c.isConnected) fn({ target: c, currentTarget: el, preventDefault() { }, stopPropagation() { } }, c); };
  el.addEventListener('pointerdown', e => { if (e.button > 0 || st || e.isPrimary === false) return; const c = e.target.closest && e.target.closest(sel); if (!c || !el.contains(c) || c.disabled) return;
    e.preventDefault(); try { e.target.releasePointerCapture && e.target.releasePointerCapture(e.pointerId); } catch (_) { }
    st = { id: e.pointerId, c, x: e.clientX, y: e.clientY, ov: null }; hi(c);
    window.addEventListener('pointermove', mv, { passive: false }); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up); });
  el.addEventListener('click', e => { if (e.detail !== 0 && e.target.closest && e.target.closest(sel) && el.contains(e.target)) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  el.addEventListener('contextmenu', e => e.preventDefault());
}
export function mount(stage, ctx) {
  if (ctx.variant.friend) { let F = null, dead = false; import('./board1-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, 'fourup', {  }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-fourup: Play on 2 phones (board1-friend.js)
  const V = ctx.variant || {}, W = V.w || 7, H = V.h || 6, K = V.k || 4, vs = !V.pass, lv = LV[V.level || 'medium'];
  let g = makeGame(W, H, K), done = false, busy = false, last = -1, timers = [], win = null;
  const NAME = vs ? { 1: 'You', 2: 'Relaxtay' } : { 1: 'White', 2: 'Black' };
  const PD = ['White', 'Black'], PN = PD.slice(), PNW = (i, c) => PN[i] === PD[i] ? PN[i] : PN[i] + ' (' + c + ')', NMT = (i, n) => '<span data-pname="' + i + '" class="nm-tag" role="button" aria-label="Change player names"><span class="nm-t">' + n + '</span><svg class="nm-pen" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25zm17.7-10.2a1 1 0 0 0 0-1.42l-2.34-2.33a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></span>'; let NMC = null;
  stage.innerHTML = `<style>
  .fu-wrap{display:flex;flex-direction:column;align-items:center;gap:10px}
  .fu{--w:${W};--h:${H};display:grid;grid-template-columns:repeat(var(--w),1fr);gap:clamp(4px,1vw,8px);padding:clamp(8px,1.6vw,14px);width:min(100%,${W * 120}px,calc((100vh - 260px) * ${W / H}));aspect-ratio:${W}/${H};background:linear-gradient(160deg,#029bab,#017785 45%,#01606b);border-radius:20px;box-shadow:0 8px 0 var(--brand-dd),var(--sh);position:relative;touch-action:manipulation}
  .fu-col{border:0;padding:0;background:none;display:flex;flex-direction:column-reverse;gap:clamp(4px,1vw,8px);border-radius:999px;cursor:pointer;min-width:0;-webkit-tap-highlight-color:transparent}
  .fu-col:focus-visible{outline:3px solid #fff}.fu-col.hot{background:rgba(255,255,255,.12)}
  .fu-c{aspect-ratio:1;border-radius:50%;background:#01505a;box-shadow:inset 0 3px 6px rgba(0,0,0,.45);position:relative;overflow:hidden}
  .fu-c i{position:absolute;inset:0;border-radius:50%}
  .fu-c i.p1{background:radial-gradient(circle at 38% 32%,#fff,#eef4f4 55%,#c4d8db);box-shadow:inset 0 0 0 3px rgba(1,119,133,.35)}
  .fu-c i.p2{background:radial-gradient(circle at 38% 32%,#3a4648,#0d1517 60%,#000);box-shadow:inset 0 0 0 3px rgba(255,255,255,.12)}
  .fu-c i.drop{animation:fuD .32s cubic-bezier(.4,0,.8,1)}@keyframes fuD{from{transform:translateY(var(--fy))}to{transform:none}}
  .fu-c i.last::after{content:"";position:absolute;inset:36%;border-radius:50%;background:rgba(1,96,107,.35)}
  .fu-c i.wn{animation:fuW .6s ease-in-out infinite alternate}.fu-c i.wn::after{content:"";position:absolute;inset:26%;border-radius:50%;border:3px solid var(--brand)}
  @keyframes fuW{to{transform:scale(.86)}}
  .fu-leg{display:flex;gap:18px;font-weight:700;color:var(--ink2);font-size:14px;align-items:center;flex-wrap:wrap;justify-content:center}.fu-leg span{display:inline-flex;align-items:center;gap:6px}
  .fu-leg i{width:18px;height:18px;border-radius:50%;display:inline-block}.fu-leg .p1{background:#fff;box-shadow:inset 0 0 0 2px #017785}.fu-leg .p2{background:#0d1517}
  .fux-logo{display:block;width:132px;height:34px;background:url(/play-preview/img/logo.png) left center/contain no-repeat;margin:2px 0 10px;flex:none;margin:0 auto 10px}
  </style><div class="fu-wrap"><span class="fux-logo" role="img" aria-label="Relaxtay"></span><div class="fu" id="fuB" aria-label="Four Up board"></div><div class="fu-leg"><span><i class="p1"></i>${vs ? NAME[1] : NMT(0, NAME[1])}</span><span><i class="p2"></i>${vs ? NAME[2] : NMT(1, NAME[2])}</span><span>Line up ${K} to win</span></div></div>`;
  const BD = stage.querySelector('#fuB');
  BD.innerHTML = Array.from({ length: W }, (_, c) => `<button class="fu-col" data-c="${c}" aria-label="Column ${c + 1}">${Array.from({ length: H }, (_, r) => `<span class="fu-c" data-r="${r}"></span>`).join('')}</button>`).join('');
  const cellEl = (c, r) => BD.children[c].children[r];
  function paint(c, r, anim) { const p = g.cells[c * H + r], el = cellEl(c, r); el.innerHTML = p ? `<i class="p${p}${anim ? ' drop' : ''}"></i>` : '';
    if (anim && p) el.firstChild.style.setProperty('--fy', `-${(H - r) * 118}%`); }
  function marks() { BD.querySelectorAll('.last').forEach(x => x.classList.remove('last')); if (last >= 0 && !win) { const r = g.hts[last] - 1; const i = cellEl(last, r).firstChild; if (i) i.classList.add('last'); } }
  function say() { if (done) return; ctx.status(vs ? (g.turn === 1 ? (g.n ? 'Your turn: tap a column.' : 'You go first: tap a column to drop a disc.') : 'Relaxtay is thinking…') : `${NAME[g.turn]} to move: tap a column.`); }
  function play(c) {
    const p = g.turn, r = drop(g, c); last = c; paint(c, r, true); marks(); const w = line(g, c, r);
    if (w) { done = true; win = w; w.forEach(([x, y]) => cellEl(x, y).firstChild.classList.add('wn'));
      ctx.status(vs ? (p === 1 ? 'Four up! You win.' : 'Relaxtay lined them up.') : `${NAME[p]} wins!`);
      timers.push(setTimeout(() => { if (!vs) ctx.win({ title: NAME[p] + ' won!', text: `${NAME[p]} lined up ${K}!` }); else if (p === 1) ctx.win({ text: `You lined up ${K} in ${Math.ceil(g.n / 2)} moves!`, score: Math.max(1, W * H - g.n) }); else ctx.lose({ title: 'Relaxtay won', text: `It lined up ${K}. Try again?` }); }, 900)); return true; }
    if (!legal(g).length) { done = true; ctx.status('The board is full: a draw.'); timers.push(setTimeout(() => ctx.lose({ title: 'Draw', text: 'The board filled up with no line.' }), 700)); return true; }
    say(); return false;
  }
  function cpu() { busy = true; say(); timers.push(setTimeout(() => { if (done) return; let c;
    if (lv.rnd && Math.random() < lv.rnd) { const ms = legal(g); c = bestMove(g, 1, 100); if (Math.random() < .5) c = ms[Math.floor(Math.random() * ms.length)]; const t = { ...g, cells: g.cells.slice(), hts: g.hts.slice() }; for (const m of ms) { const r = drop(t, m); if (line(t, m, r)) c = m; undrop(t, m); } }
    else c = bestMove(g, lv.d, 650, lv.noise);
    busy = false; play(c); }, 260)); }
  const onBD = e => { const b = e.target.closest('.fu-col'); if (!b || done || busy || (vs && g.turn !== 1)) return; const c = +b.dataset.c; if (g.hts[c] >= H) return; if (!play(c) && vs) cpu(); };
  BD.addEventListener('click', onBD); tapUp(BD, '.fu-col', onBD);
  BD.addEventListener('pointerover', e => { const b = e.target.closest('.fu-col'); BD.querySelectorAll('.hot').forEach(x => x.classList.remove('hot')); if (b && !done) b.classList.add('hot'); });
  BD.addEventListener('pointerleave', () => BD.querySelectorAll('.hot').forEach(x => x.classList.remove('hot')));
  say();
  if (!vs) import('../names.js' + new URL(import.meta.url).search).then(m => { if (done) return; NMC = m.players(stage, { game: 'fourup', variant: ctx.variant.id, seats: [{ name: 'White', color: '#ffffff', ink: '#0d1517', label: 'White discs' }, { name: 'Black', color: '#0d1517', label: 'Black discs' }],
    onNames: n => { n.forEach((x, i) => { PN[i] = x; }); m.paint(stage, PN); NAME[1] = PN[0]; NAME[2] = PN[1]; say(); } }); }).catch(e => console.error(e));
  stage._fu = { get state() { return g; }, bestMove: (d = 9, ms = 600) => bestMove(g, d, ms), legal: () => legal(g), get done() { return done; } };
  function __f3Run() { __f3Box(stage, [stage.querySelector('#fuB')], 240); }
  const __f3off = __f3Attach(stage, __f3Run);   /* fit3-20261108 */
  return { destroy() { __f3off(); done = true; if (NMC) NMC.destroy(); timers.forEach(clearTimeout); } };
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

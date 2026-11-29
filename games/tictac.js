// Tic Tac Toe + Cabana Connect for Relaxtay Play: pool noodles (you) vs swim rings (Relaxtay) on a cabana deck.
// 3×3 line up 3, Cabana Connect 4×4 and 5×5 line up 4. Relaxtay: easy (makes slips), hard (minimax / alpha-beta), or 2 players.
export function lines(N, K) { const L = []; const D = [[0, 1], [1, 0], [1, 1], [1, -1]];
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) for (const [dr, dc] of D) { const er = r + dr * (K - 1), ec = c + dc * (K - 1); if (er < 0 || er >= N || ec < 0 || ec >= N) continue; const l = []; for (let i = 0; i < K; i++) l.push((r + dr * i) * N + c + dc * i); L.push(l); }
  return L; }
export function winner(b, L) { for (const l of L) { const p = b[l[0]]; if (p && l.every(i => b[i] === p)) return { p, l }; } return null; }
const empties = b => { const o = []; for (let i = 0; i < b.length; i++) if (!b[i]) o.push(i); return o; };
function score(b, L, me) { let s = 0; const K = L[0].length; const W = [0, 1, 8, 60, 400, 3000];
  for (const l of L) { let a = 0, o = 0; for (const i of l) { if (b[i] === me) a++; else if (b[i]) o++; } if (a && !o) s += W[a + 5 - K] || 0; else if (o && !a) s -= (W[o + 5 - K] || 0) * 1.2; } return s; }
let deadline = 0, out = false;
function ab(b, L, turn, me, d, a, bt) {
  const w = winner(b, L); if (w) return w.p === me ? 100000 + d : -100000 - d;
  const es = empties(b); if (!es.length) return 0; if (d === 0) return score(b, L, me);
  if (performance.now() > deadline) { out = true; return 0; }
  if (turn === me) { let v = -Infinity; for (const i of es) { b[i] = turn; v = Math.max(v, ab(b, L, 3 - turn, me, d - 1, a, bt)); b[i] = 0; a = Math.max(a, v); if (a >= bt || out) break; } return v; }
  let v = Infinity; for (const i of es) { b[i] = turn; v = Math.min(v, ab(b, L, 3 - turn, me, d - 1, a, bt)); b[i] = 0; bt = Math.min(bt, v); if (a >= bt || out) break; } return v; }
export function bestMove(b0, N, K, me, depth, ms = 600) {
  const b = b0.slice(), L = lines(N, K), es = empties(b); if (!es.length) return -1;
  for (const i of es) { b[i] = me; const w = winner(b, L); b[i] = 0; if (w) return i; }
  for (const i of es) { b[i] = 3 - me; const w = winner(b, L); b[i] = 0; if (w) return i; }
  const mid = (N - 1) / 2; es.sort((x, y) => (Math.abs(((x / N) | 0) - mid) + Math.abs(x % N - mid)) - (Math.abs(((y / N) | 0) - mid) + Math.abs(y % N - mid)));
  deadline = performance.now() + ms; let best = es[0];
  for (let d = 1; d <= depth; d++) { out = false; let bv = -Infinity, bm = es[0];
    for (const i of es) { b[i] = me; const v = ab(b, L, 3 - me, me, d - 1, -Infinity, Infinity) + Math.random() * 0.5; b[i] = 0; if (out) break; if (v > bv) { bv = v; bm = i; } }
    if (out) break; best = bm; if (bv > 50000 || d >= es.length) break; }
  return best; }
function easyMove(b, N, K, me, sure) { const L = lines(N, K), es = empties(b);
  if (sure || Math.random() < .7) for (const i of es) { b[i] = me; const w = winner(b, L); b[i] = 0; if (w) return i; }
  if (sure || Math.random() < .5) for (const i of es) { b[i] = 3 - me; const w = winner(b, L); b[i] = 0; if (w) return i; }
  return es[Math.floor(Math.random() * es.length)]; }
const NOODLE = `<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke-linecap="round"><path d="M22 22L78 78" stroke="#000" stroke-width="22"/><path d="M22 22L78 78" stroke="#1d2a2c" stroke-width="16"/><path d="M78 22L22 78" stroke="#000" stroke-width="22"/><path d="M78 22L22 78" stroke="#1d2a2c" stroke-width="16"/><path d="M30 30L70 70M70 30L30 70" stroke="#fff" stroke-width="3" opacity=".45" stroke-dasharray="4 7"/></g></svg>`;
const RING = `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="30" fill="none" stroke="#fff" stroke-width="18"/><g fill="none" stroke="#017785" stroke-width="18" stroke-dasharray="23.6 23.6"><circle cx="50" cy="50" r="30" transform="rotate(-11 50 50)"/></g><circle cx="50" cy="50" r="39" fill="none" stroke="#014b54" stroke-width="2" opacity=".35"/><circle cx="50" cy="50" r="21" fill="none" stroke="#014b54" stroke-width="2" opacity=".35"/></svg>`;
export function mount(stage, ctx) {
  if (ctx.variant.friend) { let F = null, dead = false; import('./board1-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, 'tictac', { NOODLE, RING }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-tictac: Play on 2 phones (board1-friend.js)
  const V = ctx.variant || {}, N = V.n || 3, K = V.k || 3, pass = !!V.pass, level = V.level || 'easy';
  const L = lines(N, K); let b = new Array(N * N).fill(0), turn = 1, done = false, busy = false, timers = [], moves = 0;
  const NAME = pass ? { 1: 'Noodles', 2: 'Rings' } : { 1: 'You', 2: 'Relaxtay' };
  const PD = ['Noodles', 'Rings'], PN = PD.slice(), PNW = (i, c) => PN[i] === PD[i] ? PN[i] : PN[i] + ' (' + c + ')', NMT = (i, n) => '<span data-pname="' + i + '" class="nm-tag" role="button" aria-label="Change player names"><span class="nm-t">' + n + '</span><svg class="nm-pen" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25zm17.7-10.2a1 1 0 0 0 0-1.42l-2.34-2.33a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></span>'; let NMC = null;
  const gap = N === 3 ? 10 : N === 4 ? 8 : 6;
  stage.innerHTML = `<style>
  .tt-wrap{display:flex;flex-direction:column;align-items:center;gap:12px}
  .tt{display:grid;grid-template-columns:repeat(${N},minmax(0,1fr));grid-template-rows:repeat(${N},minmax(0,1fr));gap:${gap}px;padding:${gap + 4}px;width:min(100%,680px,calc(100vh - 290px));min-width:min(100%,300px);aspect-ratio:1;background:linear-gradient(160deg,#029bab,#017785 50%,#01606b);border-radius:24px;box-shadow:0 8px 0 var(--brand-dd,#014b54),0 14px 30px rgba(1,75,84,.25);touch-action:manipulation;-webkit-user-select:none;user-select:none;position:relative}
  .tt::before{content:"";position:absolute;inset:0;border-radius:24px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.05) 0 2px,transparent 2px 22px);pointer-events:none}
  .tt-c{border:0;padding:0;border-radius:${N === 3 ? 18 : 12}px;background:#fff;box-shadow:inset 0 -5px 0 #d9eef0;cursor:pointer;display:grid;place-items:center;min-width:44px;min-height:44px;-webkit-tap-highlight-color:transparent;position:relative;touch-action:manipulation}
  .tt-c:active{filter:brightness(.97)}
  .tt-c svg{width:78%;height:78%;pointer-events:none}
  .tt-c.new svg{animation:ttIn .28s cubic-bezier(.3,1.6,.6,1)}@keyframes ttIn{from{transform:scale(.3);opacity:0}}
  .tt-c.wn{background:#d9eef0;box-shadow:inset 0 -5px 0 #b3dde2,0 0 0 4px #0d1517}
  .tt-c.wn svg{animation:ttW .6s ease-in-out infinite alternate}@keyframes ttW{to{transform:scale(.86)}}
  .tt-leg{display:flex;gap:18px;font-weight:700;color:var(--ink2,#33464a);font-size:15px;align-items:center;flex-wrap:wrap;justify-content:center}
  .tt-leg span{display:inline-flex;align-items:center;gap:6px}.tt-leg svg{width:26px;height:26px}
  .tt-leg .on{color:var(--brand-dd,#014b54);text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:5px;text-decoration-color:#017785}
  .ttx-logo{display:block;width:132px;height:34px;background:url(/play-preview/img/logo.png) left center/contain no-repeat;margin:2px 0 10px;flex:none;margin:0 auto 10px}
  </style><div class="tt-wrap"><span class="ttx-logo" role="img" aria-label="Relaxtay"></span><div class="tt" id="ttB" role="grid" aria-label="Tic tac toe board"></div><div class="tt-leg"><span id="ttL1">${NOODLE}${pass ? NMT(0, NAME[1]) : NAME[1]}</span><span id="ttL2">${RING}${pass ? NMT(1, NAME[2]) : NAME[2]}</span><span>Line up ${K} to win</span></div></div>`;
  const BD = stage.querySelector('#ttB');
  BD.innerHTML = b.map((_, i) => `<button class="tt-c" data-i="${i}" aria-label="Row ${(i / N | 0) + 1}, column ${i % N + 1}"></button>`).join('');
  const cell = i => BD.children[i];
  function say() { if (done) return; stage.querySelector('#ttL1').classList.toggle('on', turn === 1); stage.querySelector('#ttL2').classList.toggle('on', turn === 2);
    ctx.status(pass ? `${NAME[turn]} to play: tap a square.` : turn === 1 ? (moves ? 'Your turn: tap a square.' : 'You go first: tap any square.') : 'Relaxtay is thinking…'); }
  function put(i) { const p = turn; b[i] = p; moves++; const el = cell(i); el.innerHTML = p === 1 ? NOODLE : RING; el.classList.add('new'); el.setAttribute('aria-label', el.getAttribute('aria-label') + (p === 1 ? ': noodle' : ': ring'));
    setTimeout(() => el.classList.remove('new'), 300); turn = 3 - turn;
    const w = winner(b, L);
    if (w) { done = true; w.l.forEach(j => cell(j).classList.add('wn'));
      ctx.status(pass ? `${NAME[p]} won!` : p === 1 ? 'Line complete! You win.' : 'Relaxtay lined them up.');
      timers.push(setTimeout(() => { if (pass) ctx.win({ title: NAME[p] + ' won!', text: `${NAME[p]} lined up ${K}!` }); else if (p === 1) ctx.win({ text: `You lined up ${K} in ${Math.ceil(moves / 2)} moves.`, score: N * N - moves + 1 }); else ctx.lose({ title: 'Relaxtay won', text: `Relaxtay lined up ${K} swim rings. Try again?` }); }, 900)); return true; }
    if (!empties(b).length) { done = true; ctx.status('Every square is taken: a draw.'); timers.push(setTimeout(() => ctx.lose({ title: 'Draw', text: 'Nobody lined up ' + K + '. Play again?' }), 700)); return true; }
    say(); return false; }
  function cpu() { busy = true; say(); timers.push(setTimeout(() => { if (done) return; let i;
    if (level === 'hard') { const slip = N === 3 ? .18 : .08; i = Math.random() < slip && moves > 1 ? easyMove(b, N, K, 2, true) : bestMove(b, N, K, 2, N === 3 ? 9 : N === 4 ? 6 : 4, 700); }
    else i = easyMove(b, N, K, 2);
    busy = false; put(i); }, 380)); }
  BD.addEventListener('click', e => { const el = e.target.closest('.tt-c'); if (!el || done || busy) return; if (!pass && turn !== 1) return; const i = +el.dataset.i; if (b[i]) return; if (!put(i) && !pass) cpu(); });
  say();
  if (pass) import('../names.js' + new URL(import.meta.url).search).then(m => { if (done) return; NMC = m.players(stage, { game: 'tictac', variant: ctx.variant.id, seats: [{ name: 'Noodles', color: '#0d1517', label: 'Plays the pool noodles' }, { name: 'Rings', color: '#017785', label: 'Plays the swim rings' }],
    onNames: n => { n.forEach((x, i) => { PN[i] = x; }); m.paint(stage, PN); NAME[1] = PN[0]; NAME[2] = PN[1]; if (!done) ctx.status(`${NAME[turn]} to play: tap a square.`); } }); }).catch(e => console.error(e));
  stage._tt = { get board() { return b.slice(); }, N, K, get turn() { return turn; }, get done() { return done; }, best: (me = 1) => bestMove(b, N, K, me, N === 3 ? 9 : 5, 500), empties: () => empties(b) };
  function __f3Run() { __f3Box(stage, [stage.querySelector('#ttB')], 220); }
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

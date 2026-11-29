// Lights Out at the Villa: tap a window and it and its neighbours (up, down, left, right) switch. Turn every light off.
// 20 levels in 3 sizes (3x3, 4x4, 5x5). Each level is made by pressing windows of a dark villa, so it is always solvable.
// A GF(2) solver gives the fewest-taps answer (used for "par", the Hint button and the tests).
export const HOUSES = ['Relaxation Villa', 'Desert Oasis', 'Bella Bella', 'Utopia Resort', 'Paradise Retreat', 'Sunlit Sandscape', 'Casa Golden Retreat',
  'Mirage Peak Manor', 'Golden Sands Villa', 'Sunny Haven Retreat', 'Sapphire Bliss Retreat', 'Serenity Splash', 'Pinnacle Pointe', 'Wildflower Resort',
  'Dream & Drift', 'Mountain Resort', 'Bora Bora', 'Breeze & Bliss', 'Glow & Go', 'Regal Manor'];
export function levelOf(id) {
  const L = Math.max(1, Math.min(20, +String(id).replace(/\D/g, '') || 1));
  const n = L <= 6 ? 3 : L <= 13 ? 4 : 5, k = n === 3 ? 1 + L : n === 4 ? 3 + (L - 7) : 5 + Math.round((L - 14) * 1.4);
  return { L, n, k, house: HOUSES[L - 1] };
}
const rng = s => () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
export function press(b, n, i) { const r = Math.floor(i / n), c = i % n; b[i] ^= 1; if (r > 0) b[i - n] ^= 1; if (r < n - 1) b[i + n] ^= 1; if (c > 0) b[i - 1] ^= 1; if (c < n - 1) b[i + 1] ^= 1; }
// all solutions x (x[i]=1: tap i) with A x = b over GF(2); returns the one with the fewest taps, or null
export function solve(b, n) {
  const N = n * n, M = [];
  for (let i = 0; i < N; i++) { const row = new Uint8Array(N + 1); const t = new Uint8Array(N); press(t, n, i); for (let j = 0; j < N; j++) row[j] = t[j]; row[N] = b[i]; M.push(row); }
  // A is symmetric so column i of A = effect of pressing i; rows above are A^T = A.
  const piv = [], free = []; let r = 0;
  for (let c = 0; c < N; c++) { let p = -1; for (let k = r; k < N; k++) if (M[k][c]) { p = k; break; }
    if (p < 0) { free.push(c); continue; } [M[r], M[p]] = [M[p], M[r]];
    for (let k = 0; k < N; k++) if (k !== r && M[k][c]) for (let j = c; j <= N; j++) M[k][j] ^= M[r][j];
    piv.push(c); r++; }
  for (let k = r; k < N; k++) if (M[k][N]) return null;
  let best = null, bc = 1e9;
  for (let mask = 0; mask < (1 << free.length); mask++) { const x = new Uint8Array(N); free.forEach((f, j) => { x[f] = (mask >> j) & 1; });
    for (let k = piv.length - 1; k >= 0; k--) { const c = piv[k]; let v = M[k][N]; for (let j = c + 1; j < N; j++) if (M[k][j]) v ^= x[j]; x[c] = v; }
    const cnt = x.reduce((s, v) => s + v, 0); if (cnt < bc) { bc = cnt; best = x; } }
  return best;
}
export function build(lv) {
  const N = lv.n * lv.n, rnd = rng(lv.L * 4801 + 29);
  for (let tries = 0; tries < 50; tries++) { const b = new Uint8Array(N), picks = new Set();
    while (picks.size < Math.min(lv.k, N)) picks.add(Math.floor(rnd() * N));
    picks.forEach(i => press(b, lv.n, i));
    const lit = b.reduce((s, v) => s + v, 0), sol = solve(b, lv.n), par = sol ? sol.reduce((s, v) => s + v, 0) : 0;
    if (lit >= 2 && par >= Math.min(lv.k, 2 + Math.floor(lv.L / 2))) return { b, par };
    if (tries === 49 && lit) return { b, par }; }
  const b = new Uint8Array(N); press(b, lv.n, Math.floor(N / 2)); return { b, par: 1 };
}
export function mount(stage, ctx) {
  const lv = levelOf(ctx.variant.id || ctx.variant.level), n = lv.n, N = n * n; const P = build(lv);
  let b = P.b.slice(), moves = 0, done = false, hintAt = -1; const timers = [];
  stage.innerHTML = `<style>
  .lo-wrap{display:flex;flex-direction:column;align-items:center;gap:10px}
  .lo-hud{display:flex;gap:8px;width:min(100%,560px)}.lo-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0}.lo-hud b{font-size:18px;color:var(--brand-dd)}.lo-hud small{font-weight:700;color:var(--muted);font-size:12px;overflow:hidden;text-overflow:ellipsis}
  .lo-villa{width:min(100%,560px,calc((100vh - 330px) * .85));min-width:280px;position:relative;border-radius:24px;overflow:hidden;background:linear-gradient(180deg,#0d1517 0%,#0d1517 35%,#014b54 100%);box-shadow:var(--sh);padding:0 0 4%}
  .lo-sky{position:relative;height:clamp(34px,10vw,84px)}
  .lo-sky i{position:absolute;width:3px;height:3px;border-radius:50%;background:#fff;opacity:.75}
  .lo-moon{position:absolute;right:9%;top:22%;width:clamp(22px,5vw,36px);aspect-ratio:1;border-radius:50%;box-shadow:-7px 4px 0 0 #ffffff;transform:rotate(-20deg)}
  .lo-roof{position:relative;margin:0 4%;height:clamp(30px,8vw,58px);background:#017785;clip-path:polygon(8% 100%,50% 0,92% 100%);}
  .lo-roof::after{content:"";position:absolute;left:46%;top:38%;width:8%;aspect-ratio:1;border-radius:50%;background:#f2b84b;opacity:.0}
  .lo-name{position:absolute;left:0;right:0;bottom:6px;text-align:center;font-family:Gilda,Georgia,serif;color:#ffffff;font-size:clamp(11px,2.6vw,15px);letter-spacing:.06em;pointer-events:none}
  .lo-wall{margin:0 7%;background:#ffffff;border-radius:0 0 10px 10px;padding:clamp(10px,3vw,22px);box-shadow:inset 0 -6px 0 #d9eef0}
  .lo-grid{display:grid;grid-template-columns:repeat(${n},1fr);gap:clamp(6px,2vw,14px);touch-action:manipulation}
  .lo-w{position:relative;aspect-ratio:${n === 3 ? '1/1.12' : '1/1'};min-height:44px;border:0;padding:0;border-radius:10px 10px 4px 4px;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;
    background:#0d1517;box-shadow:inset 0 0 0 4px #fff,inset 0 0 0 6px #017785,0 3px 0 #014b54;transition:box-shadow .18s}
  .lo-w::before{content:"";position:absolute;left:50%;top:6px;bottom:6px;width:4px;margin-left:-2px;background:#017785;opacity:.55;pointer-events:none}
  .lo-w::after{content:"";position:absolute;left:6px;right:6px;top:48%;height:4px;background:#017785;opacity:.55;pointer-events:none}
  .lo-w.on{background:radial-gradient(circle at 50% 40%,#ffffff 0%,#ffffff 40%,#d9eef0 100%);box-shadow:inset 0 0 0 4px #fff,inset 0 0 0 6px #017785,0 3px 0 #014b54,0 0 20px 6px rgba(1,119,133,.55)}
  .lo-w:not(.on) span{position:absolute;right:14%;top:14%;width:18%;height:10%;border-radius:4px;background:rgba(255,255,255,.18);transform:rotate(-30deg);pointer-events:none}
  .lo-w.hint{animation:loH .7s ease-in-out infinite alternate}@keyframes loH{to{transform:scale(.9);filter:brightness(1.25)}}
  .lo-w:focus-visible{outline:3px solid var(--brand);outline-offset:2px}
  .lo-logo{display:block;margin:clamp(8px,2vw,14px) auto 0;width:min(38%,170px);height:auto;pointer-events:none}.lo-door{margin:clamp(4px,1.2vw,10px) auto 0;width:22%;height:clamp(16px,5vw,36px);background:#017785;border-radius:8px 8px 0 0;box-shadow:inset 0 0 0 3px #014b54}
  .lo-pool{margin:0 4%;height:clamp(12px,3vw,20px);border-radius:0 0 14px 14px;background:linear-gradient(90deg,#017785,#80c6ce,#017785)}
  .lo-win{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:rgba(13,21,23,.82);color:#fff;font-family:Gilda,Georgia,serif;font-size:clamp(20px,5vw,30px);pointer-events:none}.lo-win img{width:min(60%,260px)}.lo-done .lo-win{display:flex}
  .lo-hud button{flex:0 0 auto;min-height:44px;padding:0 16px}
  .lo-villa{--lv:5.6px}.lo-sky{height:clamp(24px,calc(var(--lv) * 11),84px)}.lo-roof{height:clamp(22px,calc(var(--lv) * 8.9),58px)}.lo-wall{padding:clamp(8px,calc(var(--lv) * 3.4),22px)}.lo-grid{gap:clamp(5px,calc(var(--lv) * 2.3),14px)}.lo-door{height:clamp(14px,calc(var(--lv) * 5.6),36px)}.lo-logo{margin-top:clamp(6px,calc(var(--lv) * 2.2),14px)}
  .lo-done .lo-villa{background:linear-gradient(180deg,#04141a,#082a33 60%,#0b3a42)}
  </style><div class="lo-wrap"><div class="lo-hud"><div><b id="loM">0</b><small>taps · fewest ${P.par}</small></div><button class="btn sm line" id="loHint">Hint</button><button class="btn sm line" id="loReset">Start over</button></div>
  <div class="lo-villa" id="loV"><div class="lo-sky">${Array.from({ length: 14 }, (_, i) => `<i style="left:${(i * 37 + 11) % 97}%;top:${(i * 23 + 7) % 80}%"></i>`).join('')}<div class="lo-moon"></div></div>
  <div class="lo-roof"><div class="lo-name">${lv.house}</div></div><div class="lo-wall"><div class="lo-grid" id="loG" aria-label="Villa windows">${Array.from({ length: N }, (_, i) => `<button class="lo-w" data-i="${i}" aria-label="Window ${Math.floor(i / n) + 1}-${i % n + 1}"><span></span></button>`).join('')}</div><img class="lo-logo" src="/play-preview/img/logo.png" alt="Relaxtay"><div class="lo-door"></div></div><div class="lo-pool"></div><div class="lo-win"><img src="/play-preview/img/logo-light.png" alt="Relaxtay">Lights out. Good night!</div></div>
  </div>`;
  const G = stage.querySelector('#loG'), wins = [...G.children];
  function paint() { wins.forEach((w, i) => { w.classList.toggle('on', !!b[i]); w.classList.toggle('hint', i === hintAt); w.setAttribute('aria-pressed', b[i] ? 'true' : 'false'); });
    stage.querySelector('#loM').textContent = moves; return b.reduce((s, v) => s + v, 0); }
  function say(lit) { if (done) return; ctx.status(moves ? `${lit} light${lit === 1 ? '' : 's'} still on. Tap a window: it and its neighbours switch.` : `Turn off every light at ${lv.house}. Tap a window: it and its neighbours switch.`); }
  function tap(i) { if (done) return; press(b, n, i); moves++; hintAt = -1; const lit = paint();
    if (!lit) { done = true; stage.firstElementChild.classList.add('lo-done'); ctx.status(`Lights out at ${lv.house}. Good night!`);
      timers.push(setTimeout(() => ctx.win({ text: `All lights out at ${lv.house} in ${moves} tap${moves === 1 ? '' : 's'}${moves <= P.par ? ' (the fewest possible!)' : ''}.`, score: Math.max(1, 100 - Math.max(0, moves - P.par) * 5) }), 700)); return; }
    say(lit); }
  // first touch counts: act on pointerdown, swallow the click that follows (keyboard Enter still uses click)
  let lastDown = 0;
  G.addEventListener('pointerdown', e => { const w = e.target.closest('.lo-w'); if (!w) return; e.preventDefault(); lastDown = performance.now(); tap(+w.dataset.i); });
  G.addEventListener('click', e => { const w = e.target.closest('.lo-w'); if (!w) return; if (performance.now() - lastDown < 800) return; tap(+w.dataset.i); });
  stage.querySelector('#loHint').addEventListener('click', () => { if (done) return; const s = solve(b, n); if (!s) return; hintAt = s.findIndex(v => v); paint(); ctx.status('Try the window that is pulsing.'); });
  stage.querySelector('#loReset').addEventListener('click', () => { if (done) return; b = P.b.slice(); moves = 0; hintAt = -1; say(paint()); });
  const V1 = stage.querySelector('#loV'), fit1 = () => { if (!document.body.contains(V1)) return; V1.style.minWidth = '0'; const full = Math.min(560, V1.parentElement.clientWidth || 560); __f1Fit(stage, w => { V1.style.width = w + 'px'; V1.style.setProperty('--lv', (w / 100) + 'px'); }, Math.min(full, 230), full); };  /* fit1-20261108: the villa sizes to the screen height too (iPad landscape, phones) */
  fit1(); __f1Later(fit1, () => !done); addEventListener('resize', fit1); addEventListener('orientationchange', fit1);
  say(paint());
  stage._lights = { get board() { return b; }, n, par: P.par, solve: () => solve(b, n), lv };
  return { destroy() { done = true; timers.forEach(clearTimeout); removeEventListener('resize', fit1); removeEventListener('orientationchange', fit1); } };
}

/* fit1-20261108: fit-to-screen helpers (the whole game fits between the page header and the bottom bar / iPad home bar, no scrolling) */
function __f1SafeB() { let p = document.getElementById('f1SafeB'); if (!p) { p = document.createElement('div'); p.id = 'f1SafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; }
function __f1Lim() { const tab = document.querySelector('.tabbar'), tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, vh = (window.visualViewport && window.visualViewport.height) || window.innerHeight; return vh - Math.max(tabH, __f1SafeB()) - 10; }
function __f1Room(el) { return __f1Lim() - (el.getBoundingClientRect().top + window.scrollY); }   /* px from el's top down to the usable bottom (page scrolled to top) */
function __f1Over(el) { return el.getBoundingClientRect().bottom + window.scrollY - __f1Lim(); }   /* px el's bottom hangs below the usable bottom (<=0 fits) */
function __f1Later(fn, alive) { [60, 300, 900, 2000].forEach(t => setTimeout(() => { if (!alive || alive()) fn(); }, t)); try { document.fonts && document.fonts.ready.then(() => { if (!alive || alive()) fn(); }); } catch (e) { } }
function __f1FitW(stage, el, minW, prop) { prop = prop || 'maxWidth'; el.style[prop] = ''; for (let k = 0; k < 6; k++) { const o = __f1Over(stage); if (o <= 0.5) break; const r = el.getBoundingClientRect(); if (r.width <= minW + 0.5 || r.height < 20) break; el.style[prop] = Math.max(minW, Math.floor(r.width * (1 - (o + 1) / r.height))) + 'px'; } }   /* shrink a width-scaled element (board) until the whole stage fits */
function __f1Fit(stage, apply, lo, hi) { apply(hi); if (__f1Over(stage) <= 0.5) return hi; apply(lo); if (__f1Over(stage) > 0.5) return lo; for (let k = 0; k < 9 && hi - lo > 2; k++) { const m = Math.floor((lo + hi) / 2); apply(m); if (__f1Over(stage) <= 0.5) lo = m; else hi = m; } apply(lo); return lo; }   /* largest size in [lo,hi] whose stage fits */
function __f1Board(stage, el, min, after) { const fit = () => { if (!document.body.contains(el)) return; el.style.minWidth = '0'; el.style.width = ''; const full = Math.floor(el.getBoundingClientRect().width); __f1Fit(stage, w => { el.style.width = w + 'px'; }, Math.min(full, min), full); after && after(); };
  fit(); __f1Later(fit, () => document.body.contains(el)); addEventListener('resize', fit); addEventListener('orientationchange', fit); return () => { removeEventListener('resize', fit); removeEventListener('orientationchange', fit); }; }   /* a square/aspect board takes the width the screen height allows (natural CSS width is the cap) */

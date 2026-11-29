// Sand Sweeper: find every hidden sand crab. A safe first tap, flags by long-press, right-click or Flag mode, and number chording.
const CRAB = '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="#0d1517"><ellipse cx="12" cy="14" rx="6.5" ry="4.6"/><path d="M5.6 12.2C3 11 2.4 8.4 3.6 6.4c.4 1.6 1.4 2.4 2.8 2.6L5.6 12.2zM18.4 12.2C21 11 21.6 8.4 20.4 6.4c-.4 1.6-1.4 2.4-2.8 2.6l.8 3.2z"/><path d="M6 16.5l-3 1.6M6.6 18.2l-2 2.2M18 16.5l3 1.6M17.4 18.2l2 2.2" stroke="#0d1517" stroke-width="1.6" stroke-linecap="round"/></g><circle cx="10" cy="10.3" r="1.2" fill="#fff"/><circle cx="14" cy="10.3" r="1.2" fill="#fff"/></svg>';
const FLAG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3v18" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><path d="M8 4l10 3.5L8 11z" fill="#0d1517"/><ellipse cx="7" cy="21" rx="4" ry="1.2" fill="#fff" opacity=".7"/></svg>';
export function newBoard(w, h, n) { return { w, h, n, crab: null, open: new Uint8Array(w * h), flag: new Uint8Array(w * h), started: false, lost: false, won: false }; }
export function nbrs(b, i) { const o = [], x = i % b.w, y = Math.floor(i / b.w); for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dy) continue; const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < b.w && Y < b.h) o.push(Y * b.w + X); } return o; }
export function lay(b, safe) { // crabs anywhere except the first tap and its neighbors (when there is room)
  const N = b.w * b.h, keep = new Set([safe, ...nbrs(b, safe)]); let pool = []; for (let i = 0; i < N; i++) if (!keep.has(i)) pool.push(i);
  if (pool.length < b.n) { pool = []; for (let i = 0; i < N; i++) if (i !== safe) pool.push(i); }
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  b.crab = new Uint8Array(N); pool.slice(0, b.n).forEach(i => b.crab[i] = 1); b.num = new Uint8Array(N); for (let i = 0; i < N; i++) b.num[i] = nbrs(b, i).reduce((a, j) => a + b.crab[j], 0); b.started = true;
}
export function reveal(b, i) { // returns list of opened cells; sets b.lost on a crab
  if (!b.started) lay(b, i); if (b.open[i] || b.flag[i]) return []; if (b.crab[i]) { b.open[i] = 1; b.lost = true; b.boom = i; return [i]; }
  const out = [], st = [i]; b.open[i] = 1; while (st.length) { const c = st.pop(); out.push(c); if (b.num[c]) continue; for (const j of nbrs(b, c)) if (!b.open[j] && !b.flag[j] && !b.crab[j]) { b.open[j] = 1; st.push(j); } }
  checkWin(b); return out;
}
export function chord(b, i) { if (!b.open[i] || !b.num[i]) return []; const ns = nbrs(b, i); if (ns.filter(j => b.flag[j]).length !== b.num[i]) return []; let o = []; for (const j of ns) if (!b.open[j] && !b.flag[j]) { o = o.concat(reveal(b, j)); if (b.lost) break; } return o; }
function checkWin(b) { if (b.lost) return; const N = b.w * b.h; let c = 0; for (let i = 0; i < N; i++) if (b.open[i]) c++; if (c === N - b.n) b.won = true; }
export function mount(stage, ctx) {
  const v = ctx.variant, W = v.w || 9, H = v.h || 9, n = v.crabs || 10;
  let b = newBoard(W, H, n), done = false, flagMode = false, t0 = 0, tick = 0, press = null, lpFired = false;
  stage.innerHTML = `<style>
  .ssw-top{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px}
  .ssw-pill{display:inline-flex;align-items:center;gap:6px;border:1.5px solid var(--line);border-radius:14px;padding:6px 12px;font-weight:800;color:var(--brand-dd);min-height:40px}
  .ssw-pill svg{width:20px;height:20px}
  .ssw-mode{display:inline-flex;border-radius:14px;overflow:hidden;border:1.5px solid var(--t200)}
  .ssw-mode button{border:0;background:#fff;padding:8px 16px;min-height:44px;touch-action:manipulation;font-weight:800;color:var(--brand-d);font-size:14px}.ssw-mode button.on{background:var(--brand);color:#fff}
  .ssw-scroll{overflow:auto;max-width:100%;-webkit-overflow-scrolling:touch;padding:2px 2px 8px;overscroll-behavior:contain}
  .ssw{display:grid;gap:2px;padding:6px;margin:0 auto;border-radius:14px;background:var(--brand-dd);width:max-content;box-shadow:var(--sh);user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:manipulation}
  .ssw button{border:0;padding:0;border-radius:5px;background:linear-gradient(160deg,#1b9aa6,var(--brand) 60%,#016a76);display:grid;place-items:center;font-weight:800;font-size:calc(var(--c) * .52);line-height:1;color:var(--brand-dd);box-shadow:inset 0 -2px 0 rgba(0,0,0,.18);min-width:0;min-height:0;width:var(--c);height:var(--c)}
  .ssw button *{pointer-events:none}.ssw button.o{background:#eef7f8;box-shadow:none}.ssw button svg{width:72%;height:72%;pointer-events:none}
  .ssw button.boom{background:#f6d3d5}.ssw button.bad{background:#eef7f8;outline:2px solid #c8323a;outline-offset:-2px}
  .ssw .n1{color:#017785}.ssw .n2{color:#0d1517}.ssw .n3{color:#2a9aa8}.ssw .n4{color:#014b54}.ssw .n5{color:#5a6668}.ssw .n6{color:#0a8f9d}.ssw .n7{color:#0d1517}.ssw .n8{color:#647275}
  .ssw-help{font-weight:600;color:var(--muted);font-size:13.5px;margin:6px 0 0}
  .swx-logo{display:block;width:132px;height:34px;background:url(/play-preview/img/logo.png) center/contain no-repeat;margin:12px auto 4px;flex:none}
  </style><div class="ssw-top"><span class="ssw-pill" title="Crabs left">${CRAB}<span id="swC">${n}</span></span><span class="ssw-pill">⏱ <span id="swT">0</span>s</span>
  <span class="ssw-mode" role="group" aria-label="Tap mode"><button id="swDig" class="on">Dig</button><button id="swFlag">Flag</button></span><button class="btn sm line" id="swG">Give up</button></div>
  <div class="ssw-scroll"><div class="ssw" id="swB" role="grid" aria-label="Sand Sweeper board"></div></div>
  <span class="swx-logo" role="img" aria-label="Relaxtay"></span><p class="ssw-help">Tap to dig. Long-press (or switch to Flag) to mark a crab. Tap a number whose crabs are all flagged to dig around it.</p>`;
  const BD = stage.querySelector('#swB');
  // Layout: the largest squares that fit (fill the width in iPad portrait). Boards too big for the screen keep 30 px squares and scroll inside their box;
  // a board that fits takes every touch itself (no page pan), a scrolling one lets a swipe pan it and only a still finger digs.
  const SC = stage.querySelector('.ssw-scroll');
  function size() { const avail = Math.max(280, (stage.clientWidth || innerWidth) - 16); let c = Math.max(30, Math.min(80, Math.floor(avail / W) - 2, Math.floor((innerHeight - 290) / H) - 2));
    BD.style.setProperty('--c', c + 'px'); BD.style.gridTemplateColumns = `repeat(${W}, var(--c))`;
    c = __f1Fit(stage, v => BD.style.setProperty('--c', v + 'px'), Math.min(c, 26), c);  /* fit1-20261108: squares also shrink to the screen height */
    const fits = W * (c + 2) + 12 <= SC.clientWidth + 1;
    BD.style.touchAction = fits ? 'none' : 'pan-x pan-y'; BD.dataset.fits = fits ? 1 : 0; }
  size(); __f1Later(size, () => !done && document.body.contains(BD));
  for (let i = 0; i < W * H; i++) { const e = document.createElement('button'); e.dataset.i = i; e.setAttribute('aria-label', `Row ${Math.floor(i / W) + 1} column ${i % W + 1}`); BD.appendChild(e); }
  const C = [...BD.children];
  function paint(i) { const e = C[i]; if (b.open[i]) { e.className = 'o' + (b.crab && b.crab[i] ? (i === b.boom ? ' boom' : '') : b.num[i] ? ' n' + b.num[i] : ''); e.innerHTML = b.crab && b.crab[i] ? CRAB : (b.num[i] || ''); e.dataset.s = b.crab && b.crab[i] ? 'x' : b.num[i]; }
    else { e.className = ''; e.innerHTML = b.flag[i] ? FLAG : ''; e.dataset.s = b.flag[i] ? 'f' : ''; } }
  const flags = () => b.flag.reduce((a, x) => a + x, 0);
  function info() { stage.querySelector('#swC').textContent = n - flags(); }
  function status() { if (!done) ctx.status(b.started ? `${n - flags()} crabs left to find.` : 'Tap any square to start. Your first dig is always safe.'); }
  function startClock() { if (t0) return; t0 = Date.now(); tick = setInterval(() => { stage.querySelector('#swT').textContent = Math.floor((Date.now() - t0) / 1000); }, 500); }
  function end() { done = true; clearInterval(tick); const secs = Math.round((Date.now() - t0) / 1000);
    if (b.won) { for (let i = 0; i < W * H; i++) if (b.crab[i] && !b.flag[i]) { b.flag[i] = 1; paint(i); } info(); ctx.status(`All ${n} crabs found in ${secs}s!`); setTimeout(() => ctx.win({ text: `You found all ${n} crabs in ${secs} seconds!`, score: Math.max(1, 1000 - secs) }), 450); }
    else { for (let i = 0; i < W * H; i++) { if (b.crab[i] && !b.flag[i]) { b.open[i] = 1; paint(i); } else if (b.flag[i] && !b.crab[i]) C[i].classList.add('bad'); } ctx.status('A crab pinched you!');
      setTimeout(() => ctx.lose({ title: 'Pinched!', text: 'You dug up a sand crab. Flag the tricky squares first next time.' }), 700); } }
  function dig(i) { if (done) return; startClock(); const out = b.open[i] ? chord(b, i) : reveal(b, i); out.forEach(paint); if (b.lost || b.won) return end(); status(); }
  function toggleFlag(i) { if (done || b.open[i]) return; b.flag[i] ^= 1; paint(i); info(); status(); if (navigator.vibrate) try { navigator.vibrate(15); } catch (e) {} }
  // Touch: the square digs when the finger lifts (a slip inside the square, or up to 16 px on a board that fits, still counts); hold 420 ms to flag.
  // A real swipe on a scrolling board pans it and does nothing else. Mouse clicks and keyboard keep working.
  let lastTouch = 0; const act = i => { if (done) return; if (flagMode && !b.open[i]) toggleFlag(i); else dig(i); };
  const cancel = () => { if (press) { clearTimeout(press.tm); C[press.i] && C[press.i].classList.remove('tdov'); press = null; } };
  BD.addEventListener('pointerdown', e => { if (e.button > 0 || e.isPrimary === false) return; const t = e.target.closest('button'); if (!t || done) return; cancel(); lpFired = false; const i = +t.dataset.i;
    if (e.pointerType !== 'mouse') lastTouch = Date.now(); if (BD.dataset.fits === '1') e.preventDefault();
    try { t.releasePointerCapture && t.releasePointerCapture(e.pointerId); } catch (_) { } t.classList.add('tdov');
    press = { i, id: e.pointerId, x: e.clientX, y: e.clientY, tm: setTimeout(() => { if (!press) return; lpFired = true; C[i].classList.remove('tdov'); press = null; toggleFlag(i); }, 420) }; });
  addEventListener('pointermove', e => { if (press && e.pointerId === press.id && Math.hypot(e.clientX - press.x, e.clientY - press.y) > (BD.dataset.fits === '1' ? 16 : 10)) cancel(); }, { passive: true });
  const upH = e => { if (!press || e.pointerId !== press.id) return; const i = press.i; cancel(); if (e.type === 'pointercancel') return; act(i); };
  addEventListener('pointerup', upH); addEventListener('pointercancel', upH);
  BD.addEventListener('click', e => { const t = e.target.closest('button'); if (!t || done) return; if (e.detail === 0) act(+t.dataset.i); });
  BD.addEventListener('contextmenu', e => { e.preventDefault(); const t = e.target.closest('button'); if (t && !lpFired && Date.now() - lastTouch > 800) toggleFlag(+t.dataset.i); lpFired = false; });
  BD.addEventListener('touchmove', e => { if (BD.dataset.fits === '1' && e.cancelable) e.preventDefault(); }, { passive: false });
  const onR = () => size(); addEventListener('resize', onR);
  const setMode = f => { flagMode = f; stage.querySelector('#swDig').classList.toggle('on', !f); stage.querySelector('#swFlag').classList.toggle('on', f); };
  stage.querySelector('#swDig').onclick = () => setMode(false); stage.querySelector('#swFlag').onclick = () => setMode(true);
  stage.querySelector('#swG').addEventListener('click', () => { if (done) return; done = true; clearInterval(tick); ctx.lose({ title: 'You gave up', text: `${n - flags()} crabs were still hiding.` }); });
  C.forEach((_, i) => paint(i)); status();
  stage._sweeper = { get board() { return b; }, get flagMode() { return flagMode; }, nbrs: i => nbrs(b, i) };
  return { destroy() { done = true; clearInterval(tick); cancel(); removeEventListener('resize', onR); removeEventListener('pointerup', upH); removeEventListener('pointercancel', upH); } };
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

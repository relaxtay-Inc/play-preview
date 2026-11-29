// Slide Puzzle: number and picture slide puzzles (3x3, 4x4, 5x5). Only solvable shuffles are dealt.
const PICS = {
  palm: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fd0d8"/><stop offset="1" stop-color="#e8f7f8"/></linearGradient><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b9aa6"/><stop offset="1" stop-color="#014b54"/></linearGradient></defs><rect width="300" height="300" fill="url(#s)"/><circle cx="215" cy="85" r="38" fill="#fff"/><circle cx="215" cy="85" r="52" fill="#fff" opacity=".3"/><path d="M30 60q20-10 40 0q20-10 40 0" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><rect y="170" width="300" height="80" fill="url(#w)"/><path d="M0 182q25-10 50 0t50 0t50 0t50 0t50 0t50 0" fill="none" stroke="#b3dde2" stroke-width="4"/><path d="M0 212q25-10 50 0t50 0t50 0t50 0t50 0t50 0" fill="none" stroke="#80c6ce" stroke-width="3"/><path d="M0 240q70-28 150-20t150 6v74H0z" fill="#fff"/><path d="M95 250q6-80 -10-150" fill="none" stroke="#0d1517" stroke-width="12" stroke-linecap="round"/><g fill="#0d1517"><path d="M85 100q-45-15-70 15q35-12 70-15z"/><path d="M85 100q-30-40-70-35q35 8 70 35z"/><path d="M85 100q10-45 50-50q-30 20-50 50z"/><path d="M85 100q45-10 70 20q-35-12-70-20z"/><path d="M85 100q30 25 40 60q-20-30-40-60z"/></g><circle cx="88" cy="104" r="7" fill="#014b54"/><circle cx="78" cy="108" r="6" fill="#014b54"/><g transform="translate(205 262)"><path d="M-40 0a40 40 0 0 1 80 0z" fill="#017785"/><path d="M-13 0a40 40 0 0 1 26 0z" fill="#fff" transform="translate(0 0)"/><path d="M0 0v34" stroke="#0d1517" stroke-width="3"/></g><rect x="150" y="270" width="36" height="10" rx="3" fill="#0d1517"/></svg>`,
  villa: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><defs><linearGradient id="k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#017785"/><stop offset=".6" stop-color="#b3dde2"/></linearGradient><linearGradient id="p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5fd0da"/><stop offset="1" stop-color="#017785"/></linearGradient></defs><rect width="300" height="300" fill="url(#k)"/><circle cx="70" cy="70" r="30" fill="#fff"/><path d="M0 150l60-40 50 30 70-55 120 70v45H0z" fill="#014b54" opacity=".55"/><rect x="40" y="120" width="220" height="95" fill="#fff"/><path d="M28 124L150 66l122 58z" fill="#014b54"/><rect x="62" y="145" width="44" height="40" rx="3" fill="#7fd0d8"/><rect x="194" y="145" width="44" height="40" rx="3" fill="#7fd0d8"/><rect x="132" y="150" width="36" height="65" rx="3" fill="#017785"/><circle cx="160" cy="184" r="3" fill="#fff"/><path d="M84 145v40M62 165h44M216 145v40M194 165h44" stroke="#fff" stroke-width="3"/><rect y="215" width="300" height="85" fill="#eef7f8"/><rect x="30" y="232" width="240" height="52" rx="14" fill="url(#p)"/><path d="M45 250q15-6 30 0t30 0t30 0t30 0t30 0t30 0t30 0" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/><path d="M45 266q15-6 30 0t30 0t30 0t30 0t30 0t30 0t30 0" fill="none" stroke="#fff" stroke-width="3" opacity=".5"/><g stroke="#0d1517" stroke-width="3" fill="none"><path d="M240 222v40M256 222v40M240 232h16M240 246h16"/></g><g transform="translate(275 120)"><path d="M0 100q4-50-6-90" stroke="#0d1517" stroke-width="7" fill="none"/><g fill="#0d1517"><path d="M-6 10q-30-10-40 10q20-8 40-10z"/><path d="M-6 10q20-30 40-20q-24 4-40 20z"/><path d="M-6 10q-10-30 10-36q-6 18-10 36z"/></g></g><path d="M200 40q12-6 24 0q12-6 24 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>`
};
export function solvable(t, n) { // t: tiles row-major, 0 = blank
  let inv = 0; const a = t.filter(x => x); for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) if (a[i] > a[j]) inv++;
  if (n % 2) return inv % 2 === 0; const br = n - Math.floor(t.indexOf(0) / n); return (inv + br) % 2 === 1;
}
export const solved = t => t.every((x, i) => x === (i === t.length - 1 ? 0 : i + 1));
export function deal(n, rnd = Math.random) {
  while (true) { const t = Array.from({ length: n * n }, (_, i) => (i + 1) % (n * n));
    for (let i = t.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; }
    if (!solvable(t, n)) { const a = t.findIndex(x => x), b = t.findIndex((x, i) => x && i > a); [t[a], t[b]] = [t[b], t[a]]; }
    let md = 0; t.forEach((x, i) => { if (x) md += Math.abs(Math.floor(i / n) - Math.floor((x - 1) / n)) + Math.abs(i % n - (x - 1) % n); });
    if (!solved(t) && md >= n * n) return t; }
}
export function slideTo(t, n, i) { // slide the line of tiles between i and the blank; returns new tiles or null
  const z = t.indexOf(0), zr = Math.floor(z / n), zc = z % n, r = Math.floor(i / n), c = i % n; if (i === z || (r !== zr && c !== zc)) return null;
  const s = t.slice(), step = r === zr ? (c > zc ? 1 : -1) : (r > zr ? n : -n); let k = z; while (k !== i) { s[k] = s[k + step]; k += step; } s[i] = 0; return s;
}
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
  const v = ctx.variant, n = v.size || 3, pic = v.pic && PICS[v.pic] ? 'data:image/svg+xml,' + encodeURIComponent(PICS[v.pic]) : null;
  let t = deal(n), moves = 0, done = false, t0 = 0, tick = 0, showNums = !pic;
  stage.innerHTML = `<style>
  .sl-wrap{justify-content:center;display:flex;gap:22px;flex-wrap:wrap;align-items:flex-start}
  .sl{position:relative;width:min(100%,980px,calc(100vh - 260px));min-width:290px;aspect-ratio:1;border-radius:20px;background:var(--brand-dd);box-shadow:var(--sh);padding:6px;box-sizing:border-box;touch-action:manipulation}
  .sl-in{position:relative;width:100%;height:100%}
  .sl button{position:absolute;left:0;top:0;width:calc(${100 / n}% - 6px);height:calc(${100 / n}% - 6px);margin:3px;border:0;padding:0;border-radius:${n > 4 ? 9 : 13}px;transition:left .14s ease,top .14s ease;font-weight:800;font-size:clamp(18px,${n > 4 ? 5 : 7}vw,${n > 4 ? 30 : 40}px);color:var(--brand-dd);display:grid;place-items:center;
    background:linear-gradient(160deg,#fff,var(--t50));box-shadow:inset 0 -3px 0 var(--t200)}
  .sl button.pic{background-size:${n * 100}% ${n * 100}%;box-shadow:inset 0 0 0 1px rgba(255,255,255,.35)}
  .sl button.pic span{position:absolute;left:6px;top:4px;font-size:14px;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.6)}
  .sl button.home:not(.pic){background:linear-gradient(160deg,var(--brand),var(--brand-d));color:#fff;box-shadow:inset 0 -3px 0 var(--brand-dd)}
  .sl.won button{border-radius:0;margin:0;width:${100 / n}%;height:${100 / n}%;box-shadow:none}
  .sl-side{flex:1;min-width:230px;max-width:340px}
  .sl-stats{display:flex;gap:10px;margin-bottom:12px}.sl-stats div{flex:1;border:1.5px solid var(--line);border-radius:16px;padding:10px 12px}.sl-stats b{display:block;font-size:26px;color:var(--brand-dd);line-height:1}.sl-stats small{color:var(--muted);font-weight:700;font-size:12px}
  .sl-prev{width:110px;height:110px;border-radius:14px;background-size:cover;box-shadow:var(--sh);margin-bottom:12px}
  .sl-side p{font-weight:600;color:var(--muted);font-size:14px}.sl-tools{display:flex;gap:8px;flex-wrap:wrap}
  @media (max-width:640px){.sl-side{max-width:none}.sl-prev{width:80px;height:80px;float:right;margin-left:10px}}
  .slx-logo{display:block;width:132px;height:34px;background:url(/play-preview/img/logo.png) left center/contain no-repeat;margin:2px 0 10px;flex:none}
  </style><div class="sl-wrap"><div class="sl" id="slB"><div class="sl-in" id="slI"></div></div><div class="sl-side">
<span class="slx-logo" role="img" aria-label="Relaxtay"></span>  ${pic ? `<div class="sl-prev" style="background-image:url('${pic}')" aria-label="The finished picture"></div>` : ''}
  <div class="sl-stats"><div><b id="slM">0</b><small>moves</small></div><div><b id="slT">0:00</b><small>time</small></div></div>
  <p>Tap a tile next to the gap to slide it. Tap a tile further along the same row or column to slide the whole line. ${pic ? 'Rebuild the picture.' : `Put the numbers in order from 1 to ${n * n - 1}.`}</p>
  <div class="sl-tools">${pic ? '<button class="btn sm line" id="slN">Show numbers</button>' : ''}<button class="btn sm line" id="slG">Give up</button></div></div></div>`;
  const I = stage.querySelector('#slI'), B = {};
  for (let x = 1; x < n * n; x++) { const b = document.createElement('button'); b.dataset.t = x;
    if (pic) { b.className = 'pic'; b.style.backgroundImage = `url("${pic}")`; const r = Math.floor((x - 1) / n), c = (x - 1) % n; b.style.backgroundPosition = `${c * 100 / (n - 1)}% ${r * 100 / (n - 1)}%`; b.innerHTML = `<span></span>`; } else b.textContent = x;
    I.appendChild(b); B[x] = b; }
  function draw() { t.forEach((x, i) => { if (!x) return; const b = B[x]; b.style.left = `${(i % n) * 100 / n}%`; b.style.top = `${Math.floor(i / n) * 100 / n}%`; b.dataset.i = i; b.classList.toggle('home', i === x - 1);
      b.setAttribute('aria-label', `Tile ${x}`); if (pic) b.firstChild.textContent = showNums ? x : ''; });
    stage.querySelector('#slM').textContent = moves; }
  function status() { if (!done) ctx.status(moves ? `${moves} move${moves > 1 ? 's' : ''}. ${t.filter((x, i) => x && x === i + 1).length} of ${n * n - 1} tiles home.` : 'Tap a tile next to the gap to slide it.'); }
  function tap(i) { if (done) return; const s = slideTo(t, n, i); if (!s) return; if (!t0) { t0 = Date.now(); tick = setInterval(() => { const q = Math.floor((Date.now() - t0) / 1000); stage.querySelector('#slT').textContent = `${Math.floor(q / 60)}:${String(q % 60).padStart(2, '0')}`; }, 500); }
    t = s; moves++; draw(); status();
    if (solved(t)) { done = true; clearInterval(tick); const secs = Math.round((Date.now() - t0) / 1000); ctx.status(`Solved in ${moves} moves!`);
      setTimeout(() => { stage.querySelector('#slB').classList.add('won'); if (pic) { const z = document.createElement('button'); z.className = 'pic'; z.style.backgroundImage = `url("${pic}")`; z.style.backgroundPosition = '100% 100%'; z.style.left = z.style.top = `${(n - 1) * 100 / n}%`; I.appendChild(z); } }, 200);
      setTimeout(() => ctx.win({ text: `Solved in ${moves} moves and ${secs} seconds!`, score: Math.max(1, 2000 - moves * 3 - secs) }), 800); } }
  const onI = e => { const b = e.target.closest('button[data-t]'); if (b) tap(+b.dataset.i); };
  I.addEventListener('click', onI); tapUp(I, 'button[data-t]', onI);
  if (pic) stage.querySelector('#slN').onclick = e => { showNums = !showNums; e.target.textContent = showNums ? 'Hide numbers' : 'Show numbers'; draw(); };
  stage.querySelector('#slG').onclick = () => { if (done) return; done = true; clearInterval(tick); ctx.lose({ title: 'You gave up', text: `${t.filter((x, i) => x && x === i + 1).length} of ${n * n - 1} tiles were home after ${moves} moves.` }); };
  draw(); status();
  stage._slide = { get tiles() { return t; }, n, slideTo };
  const __F2 = __fit2(stage, () => stage.querySelector('.sl'), { max: 980, side: () => stage.querySelector('.sl-side'), skip: ".sl-side>p", css: `.sl-wrap.fit2t{gap:10px} .sl-wrap.fit2t .sl-side{display:flex;flex-direction:column;gap:8px;min-width:0;max-width:none;flex:1 1 100%} .sl-wrap.fit2t .sl-side>*{margin-top:0;margin-bottom:0} .sl-wrap.fit2t .slx-logo{display:none} .sl-wrap.fit2t .sl-side>p{order:9} .sl-wrap.fit2t .sl-side{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center} .sl-wrap.fit2t .sl-stats{grid-column:1;grid-row:1;margin:0} .sl-wrap.fit2t .sl-prev{grid-column:2;grid-row:1/3;width:72px;height:72px;float:none;margin:0} .sl-wrap.fit2t .sl-tools{grid-column:1;grid-row:2} .sl-wrap.fit2t .sl-side>p{grid-column:1/3;grid-row:3} .sl-wrap.fit2t .sl-stats div{padding:6px 10px} .sl-wrap.fit2t .sl-stats b{font-size:21px}` }); return { destroy() { if (__F2) __F2.off(); done = true; clearInterval(tick); } };
}

/* fit2-20261108: size the board from the room left on screen (below the page header, above the phone tab bar / iPad home bar) so the whole game fits with no scrolling; re-fits on rotate/resize. Short stacked screens (phones) get a compact side panel (class fit2t). */
function __fit2SafeB() { try { let p = document.getElementById('fit2SafeB'); if (!p) { p = document.createElement('div'); p.id = 'fit2SafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }
function __fit2Limit() { const tab = document.querySelector('.tabbar'), tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0; return window.innerHeight - Math.max(tabH, __fit2SafeB()) - 8; }
function __fit2(stage, getBoard, o = {}) {
  let raf = 0, off = false, n = 0, t0 = 0;
  if (o.css) { const st = document.createElement('style'); st.textContent = o.css; stage.appendChild(st); }
  const bottomOf = (tight) => { let b = -1e9; const sk = (tight || o.skipAlways) && o.skip; for (const e of stage.querySelectorAll('*')) { const t = e.tagName; if (t === 'STYLE' || t === 'SCRIPT') continue; if (sk && e.closest(sk)) continue; const r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2 || r.bottom <= b) continue; const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || +cs.opacity < 0.05 || cs.position === 'fixed') continue; b = r.bottom; } return b + window.scrollY; };
  const run = () => { raf = 0; if (off) return; const B = getBoard(); if (!B || !B.isConnected) return;
    const now = performance.now(); if (now - t0 > 1000) { t0 = now; n = 0; } if (++n > 8) return;   // never loop
    const wrap = B.parentElement, ratio = o.ratio ? o.ratio() : 1, max = typeof o.max === 'function' ? o.max() : (o.max || 980), limit = __fit2Limit();
    const __b = () => typeof o.below === 'function' ? o.below(B) : (o.below || 0);
    const isStacked = () => { const side = o.side ? o.side() : null, sr = side && side.getBoundingClientRect(); return !sr || !sr.height || sr.top >= B.getBoundingClientRect().bottom - 4; };
    const fitOnce = (tight) => {
      B.style.minWidth = '0'; B.style.maxWidth = 'none'; const W = o.width ? o.width(B) : wrap.clientWidth, full = Math.min(W, max), min = Math.min(o.min || 220, W);
      B.style.width = Math.floor(full) + 'px';
      const roomB = limit - (B.getBoundingClientRect().top + window.scrollY) - __b();
      let S = Math.max(min, Math.min(full, roomB * ratio)); B.style.width = Math.floor(S) + 'px';
      for (let i = 0; i < 6; i++) {
        const st = isStacked(), bot = st ? bottomOf(tight) : B.getBoundingClientRect().bottom + window.scrollY + __b();
        const over = bot - limit; if (over <= 1) break;
        const S2 = Math.max(min, S - over * ratio); if (S2 >= S - 0.5) break; S = S2; B.style.width = Math.floor(S) + 'px';
      }
      return { S, full };
    };
    wrap.classList.remove('fit2t'); let r = fitOnce(false);
    if (o.tight !== false && o.side && (o.tightAny || isStacked()) && r.S < r.full * 0.97) { wrap.classList.add('fit2t'); r = fitOnce(true); }
    if (o.center !== false) B.style.marginLeft = B.style.marginRight = isStacked() ? 'auto' : '';
    if (o.post) o.post(B, r.S);
  };
  const go = () => { if (!raf && !off) raf = requestAnimationFrame(run); };
  const onRz = () => { n = 0; go(); };
  window.addEventListener('resize', onRz); window.addEventListener('orientationchange', onRz);
  let RO = null; try { RO = new ResizeObserver(go); RO.observe(stage); } catch (e) { }
  run(); setTimeout(onRz, 60); setTimeout(onRz, 400); setTimeout(onRz, 1200);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(onRz);
  return { fit: onRz, off() { off = true; cancelAnimationFrame(raf); window.removeEventListener('resize', onRz); window.removeEventListener('orientationchange', onRz); if (RO) RO.disconnect(); } };
}

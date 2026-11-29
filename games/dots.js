// Dots & Docks: dots and boxes on a 4x4, 6x6 or 8x8 grid of docks vs the computer, or pass and play.
// Lines: horizontals first (r*N+c, r=0..N), then verticals (H + r*(N+1)+c). owner[] of boxes: 0 none, 1 you, 2 computer.
export function newGame(N = 4) { const H = (N + 1) * N; return { N, H, L: Array(H + N * (N + 1)).fill(0), box: Array(N * N).fill(0), turn: 1 }; }
export function sides(s, b) { const { N, H } = s, r = Math.floor(b / N), c = b % N; return [r * N + c, (r + 1) * N + c, H + r * (N + 1) + c, H + r * (N + 1) + c + 1]; }
export function boxesOf(s, l) { const { N, H } = s, out = []; if (l < H) { const r = Math.floor(l / N), c = l % N; if (r > 0) out.push((r - 1) * N + c); if (r < N) out.push(r * N + c); }
  else { const k = l - H, r = Math.floor(k / (N + 1)), c = k % (N + 1); if (c > 0) out.push(r * N + c - 1); if (c < N) out.push(r * N + c); } return out; }
const cnt = (s, b) => sides(s, b).reduce((a, l) => a + (s.L[l] ? 1 : 0), 0);
export const free = s => { const o = []; for (let i = 0; i < s.L.length; i++) if (!s.L[i]) o.push(i); return o; };
export function apply(s, l) { // returns new state; same player moves again if a box closed
  const L = s.L.slice(), box = s.box.slice(); L[l] = s.turn; let got = 0; const ns = { ...s, L, box };
  for (const b of boxesOf(s, l)) if (cnt(ns, b) === 4 && !box[b]) { box[b] = s.turn; got++; }
  ns.turn = got ? s.turn : 3 - s.turn; ns.got = got; return ns;
}
export const over = s => s.box.every(v => v);
export const score = (s, p) => s.box.reduce((a, v) => a + (v === p), 0);
const capLine = s => { for (let b = 0; b < s.box.length; b++) if (!s.box[b] && cnt(s, b) === 3) return sides(s, b).find(l => !s.L[l]); return -1; };
const safe = (s, l) => boxesOf(s, l).every(b => cnt(s, b) < 2);
function giveaway(s, l) { let t = apply(s, l), n = 0; const me = s.turn; if (t.got) return -1; // opponent greedily eats
  while (!over(t)) { const c = capLine(t); if (c < 0) break; t = apply(t, c); n += t.got; } return n; }
const pick = a => a[Math.floor(Math.random() * a.length)];
export function bestMove(s, level = 'hard') {
  const fr = free(s); if (!fr.length) return -1; const c = capLine(s);
  if (c >= 0 && (level !== 'easy' || Math.random() < .75)) {
    // double-dealing (hard): when the chain we are eating is down to its last 2 boxes and safe moves are gone, decline them
    if (level === 'hard' && !fr.some(l => safe(s, l))) { const dd = doubleDeal(s); if (dd >= 0) return dd; }
    return c; }
  const sf = fr.filter(l => safe(s, l)); if (sf.length && level !== 'easy') return pick(sf);
  if (level === 'easy') return pick(sf.length && Math.random() < .6 ? sf : fr);
  if (level === 'medium') return pick(fr);
  let best = [], bv = Infinity; for (const l of fr) { const v = giveaway(s, l); if (v < 0) continue; if (v < bv) { bv = v; best = [l]; } else if (v === bv) best.push(l); }
  return best.length ? pick(best) : pick(fr);
}
function doubleDeal(s) {
  // count boxes we could take now in sequence; if exactly 2 remain in this run and more boxes are still open afterwards, leave the 2 behind
  let t = s, taken = 0; const seq = []; while (true) { const c = capLine(t); if (c < 0) break; seq.push(c); t = apply(t, c); taken += t.got; if (t.turn !== s.turn) break; }
  const left = s.box.filter(v => !v).length - taken; if (taken < 2 || left < 3) return -1;
  // the run must be a simple chain ending in 2: look for a 3-sided box whose open side leads into a 2-sided box that is a dead end
  for (let b = 0; b < s.box.length; b++) { if (s.box[b] || cnt(s, b) !== 3) continue; const l = sides(s, b).find(x => !s.L[x]); const nb = boxesOf(s, l).find(x => x !== b);
    if (nb === undefined || s.box[nb] || cnt(s, nb) !== 2) continue; if (taken !== 2) continue;
    const far = sides(s, nb).find(x => !s.L[x] && x !== l); if (far === undefined) continue; const fb = boxesOf(s, far).find(x => x !== nb);
    if (fb !== undefined && cnt(s, fb) >= 2) continue; return far; }
  return -1;
}
const LV = { easy: 'easy', medium: 'medium', hard: 'hard' };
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
  if (ctx.variant.friend) { let F = null, dead = false; import('./board1-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, 'dots', {  }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-dots: Play on 2 phones (board1-friend.js)
  const v = ctx.variant, vs = !v.pass, N = v.size || 4, level = LV[v.level] || 'medium';
  let s = newGame(N), done = false, thinking = false, timer = 0, lastL = -1;
  const PD = ['Teal', 'Black'], PN = PD.slice(), PNW = (i, c) => PN[i] === PD[i] ? PN[i] : PN[i] + ' (' + c + ')', NMT = (i, n) => '<span data-pname="' + i + '" class="nm-tag" role="button" aria-label="Change player names"><span class="nm-t">' + n + '</span><svg class="nm-pen" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25zm17.7-10.2a1 1 0 0 0 0-1.42l-2.34-2.33a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></span>'; let NMC = null;
  const U = 100, P = 26, W = N * U + 2 * P, nm = p => vs ? (p === 1 ? 'You' : 'Relaxtay') : PN[p - 1];
  stage.innerHTML = `<style>
  .dd-wrap{justify-content:center;display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start}
  .dd{width:min(100%,980px,calc(100vh - 250px));min-width:300px;aspect-ratio:1;border-radius:18px;background:linear-gradient(180deg,#f3fafb,#e3f2f4);box-shadow:var(--sh);touch-action:manipulation}
  .dd svg{width:100%;height:100%;display:block}
  .dd .hit{fill:transparent;cursor:pointer}.dd .ln{stroke:#c9e1e4;stroke-width:9;stroke-linecap:round;stroke-dasharray:2 16;pointer-events:none}
  .dd .ln.p1{stroke:var(--brand);stroke-dasharray:none;stroke-width:12}.dd .ln.p2{stroke:#0d1517;stroke-dasharray:none;stroke-width:12}.dd .ln.last{filter:drop-shadow(0 0 5px rgba(13,21,23,.55))}
  .dd .g:hover .ln:not(.p1):not(.p2){stroke:var(--t300);stroke-dasharray:none}
  .dd .bx{opacity:0;transition:opacity .25s}.dd .bx.p1,.dd .bx.p2{opacity:1}
  .dd .dot{fill:var(--brand-dd)}
  .dd-side{flex:1;min-width:220px;max-width:340px;font-weight:700;color:var(--ink2)}
  .dd-sc{display:flex;gap:12px;margin-bottom:10px}.dd-sc>div{flex:1;border:1.5px solid var(--line);border-radius:16px;padding:10px 12px}
  .dd-sc>div.on{border-color:var(--brand);background:var(--t50)}.dd-sc b{font-size:28px;line-height:1;display:block}.dd-sc small{font-size:12px;color:var(--muted)}
  .dd-sc .a b{color:var(--brand)}.dd-sc .c b{color:#0d1517}
  .dd-side p{font-weight:600;color:var(--muted);font-size:14px}
  @media (max-width:640px){.dd-side{max-width:none}}
  .ddx-logo{display:block;width:132px;height:34px;background:url(/play-preview/img/logo.png) left center/contain no-repeat;margin:2px 0 10px;flex:none}
  </style><div class="dd-wrap"><div class="dd" id="ddB"></div><div class="dd-side"><span class="ddx-logo" role="img" aria-label="Relaxtay"></span>
  <div class="dd-sc"><div class="a" id="ddP1"><b id="ddS1">0</b><small>${vs ? nm(1) : NMT(0, nm(1))}</small></div><div class="c" id="ddP2"><b id="ddS2">0</b><small>${vs ? nm(2) : NMT(1, nm(2))}</small></div></div>
  <p>Tap the gap between two posts to lay a plank. Close the fourth side of a dock to claim it and go again. Most docks wins.</p>
  <button class="btn sm line" id="ddG">Give up</button></div></div>`;
  const BD = stage.querySelector('#ddB'), boat = (x, y, cl) => `<g transform="translate(${x} ${y})"><path d="M-24 4h48l-9 14h-30z" fill="${cl}"/><path d="M-2 2V-24l18 22z" fill="#fff"/><path d="M-5 2V-18l-13 20z" fill="#fff" opacity=".8"/></g>`;
  let g = `<svg viewBox="0 0 ${W} ${W}" role="img" aria-label="Dots and Docks board">`;
  for (let b = 0; b < N * N; b++) { const r = Math.floor(b / N), c = b % N, x = P + c * U, y = P + r * U;
    g += `<g class="bx" data-b="${b}"><rect x="${x + 8}" y="${y + 8}" width="${U - 16}" height="${U - 16}" rx="10" class="bf"/><g class="bt"></g></g>`; }
  for (let l = 0; l < s.L.length; l++) { let x1, y1, x2, y2; if (l < s.H) { const r = Math.floor(l / N), c = l % N; x1 = P + c * U; y1 = P + r * U; x2 = x1 + U; y2 = y1; } else { const k = l - s.H, r = Math.floor(k / (N + 1)), c = k % (N + 1); x1 = P + c * U; y1 = P + r * U; x2 = x1; y2 = y1 + U; }
    const hz = y1 === y2; g += `<g class="g" data-l="${l}"><rect class="hit" x="${hz ? x1 + 12 : x1 - 22}" y="${hz ? y1 - 22 : y1 + 12}" width="${hz ? U - 24 : 44}" height="${hz ? 44 : U - 24}"/><line class="ln" x1="${hz ? x1 + 14 : x1}" y1="${hz ? y1 : y1 + 14}" x2="${hz ? x2 - 14 : x2}" y2="${hz ? y2 : y2 - 14}"/></g>`; }
  for (let r = 0; r <= N; r++) for (let c = 0; c <= N; c++) g += `<circle class="dot" cx="${P + c * U}" cy="${P + r * U}" r="9"/>`;
  BD.innerHTML = g + '</svg>';
  const G = [...BD.querySelectorAll('g.g')], BX = [...BD.querySelectorAll('g.bx')];
  function draw() {
    G.forEach((e, l) => { const ln = e.lastChild; ln.setAttribute('class', 'ln' + (s.L[l] ? ' p' + s.L[l] : '') + (l === lastL ? ' last' : '')); e.dataset.on = s.L[l]; });
    BX.forEach((e, b) => { const o = s.box[b]; if (o && !e.classList.contains('p' + o)) { e.setAttribute('class', 'bx p' + o); e.querySelector('.bf').setAttribute('fill', o === 1 ? '#d9eef0' : '#e4e8e9');
      const r = Math.floor(b / N), c = b % N; e.querySelector('.bt').innerHTML = boat(P + c * U + U / 2, P + r * U + U / 2 + 4, o === 1 ? '#017785' : '#0d1517'); } });
    stage.querySelector('#ddS1').textContent = score(s, 1); stage.querySelector('#ddS2').textContent = score(s, 2);
    stage.querySelector('#ddP1').classList.toggle('on', !done && s.turn === 1); stage.querySelector('#ddP2').classList.toggle('on', !done && s.turn === 2);
  }
  function finish() { done = true; draw(); const a = score(s, 1), c = score(s, 2); ctx.status(`Game over: ${a}–${c}.`);
    setTimeout(() => { if (a === c) ctx.lose({ title: 'Draw', text: `${a}–${c}. Dead even.` }); else if (!vs) ctx.win({ title: PN[a > c ? 0 : 1] + ' won!', text: `${PN[a > c ? 0 : 1]} wins ${Math.max(a, c)}–${Math.min(a, c)}!` });
      else if (a > c) ctx.win({ text: `You claimed ${a} of ${N * N} docks!`, score: a }); else ctx.lose({ title: 'Relaxtay won', text: `${a}–${c}. Watch out for giving away long rows of docks.` }); }, 450); }
  function play(l) { const was = s.turn; s = apply(s, l); lastL = l; draw(); if (over(s)) return finish();
    const again = s.turn === was && s.got;
    if (vs && s.turn === 2) { ctx.status(again ? 'Relaxtay closed a dock and goes again…' : 'Relaxtay is thinking…'); thinking = true; timer = setTimeout(cpu, again ? 380 : 480); }
    else ctx.status(vs ? (again ? 'You closed a dock! Go again.' : 'Your turn: tap a gap to lay a plank.') : `${nm(s.turn)}${again ? ' closed a dock and goes again.' : ' to move.'}`); }
  function cpu() { if (done) return; thinking = false; const l = bestMove(s, level); if (l >= 0) play(l); }
  const onBD = e => { const t = e.target.closest('g.g'); if (!t || done || thinking || (vs && s.turn !== 1)) return; const l = +t.dataset.l; if (s.L[l]) return; play(l); };
  BD.addEventListener('click', onBD); tapUp(BD, 'g.g', onBD);
  stage.querySelector('#ddG').addEventListener('click', () => { if (done) return; done = true; clearTimeout(timer); draw(); ctx.lose({ title: 'You gave up', text: `The docks stood at ${score(s, 1)}–${score(s, 2)}.` }); });
  draw(); ctx.status(vs ? 'Your turn: tap a gap to lay a plank.' : 'Teal to move.');
  if (!vs) import('../names.js' + new URL(import.meta.url).search).then(m => { if (done) return; NMC = m.players(stage, { game: 'dots', variant: ctx.variant.id, seats: [{ name: 'Teal', color: '#017785', label: 'Teal planks' }, { name: 'Black', color: '#0d1517', label: 'Black planks' }],
    onNames: n => { n.forEach((x, i) => { PN[i] = x; }); m.paint(stage, PN); if (!done) ctx.status(`${nm(s.turn)} to move.`); } }); }).catch(e => console.error(e));
  stage._dots = { get state() { return s; }, bestMove, free: () => free(s), apply };
  const __F2 = __fit2(stage, () => stage.querySelector('.dd'), { max: 980, side: () => stage.querySelector('.dd-side'), skip: ".dd-side>p", css: `.dd-wrap.fit2t{gap:10px} .dd-wrap.fit2t .dd-side{display:flex;flex-direction:column;gap:8px;min-width:0;max-width:none;flex:1 1 100%} .dd-wrap.fit2t .dd-side>*{margin-top:0;margin-bottom:0} .dd-wrap.fit2t .ddx-logo{display:none} .dd-wrap.fit2t .dd-side>p{order:9} .dd-wrap.fit2t .dd-sc>div{padding:6px 10px} .dd-wrap.fit2t .dd-sc b{font-size:22px} .dd-wrap.fit2t .dd-side>.btn{align-self:flex-start}` }); return { destroy() { if (__F2) __F2.off(); done = true; if (NMC) NMC.destroy(); clearTimeout(timer); } };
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

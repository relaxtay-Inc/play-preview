// Flip Side: reversi on 8x8 (or 6x6) vs an alpha-beta computer, or pass and play.
// Board: n*n array, 1 = you (teal, moves first), 2 = computer / light, 0 = empty.
const DIRS = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
export function newGame(n = 8) { const b = Array(n * n).fill(0), h = n / 2; b[(h - 1) * n + h - 1] = 2; b[h * n + h] = 2; b[(h - 1) * n + h] = 1; b[h * n + h - 1] = 1; return { n, b, turn: 1 }; }
export function flips(s, i, p) {
  const { n, b } = s; if (b[i]) return []; const r0 = Math.floor(i / n), c0 = i % n, o = 3 - p, out = [];
  for (const [dr, dc] of DIRS) { let r = r0 + dr, c = c0 + dc; const run = [];
    while (r >= 0 && r < n && c >= 0 && c < n && b[r * n + c] === o) { run.push(r * n + c); r += dr; c += dc; }
    if (run.length && r >= 0 && r < n && c >= 0 && c < n && b[r * n + c] === p) out.push(...run); }
  return out;
}
export function moves(s, p = s.turn) { const out = []; for (let i = 0; i < s.b.length; i++) if (!s.b[i] && flips(s, i, p).length) out.push(i); return out; }
export function apply(s, i) {
  const b = s.b.slice(), p = s.turn; if (i >= 0) { for (const f of flips(s, i, p)) b[f] = p; b[i] = p; }
  const ns = { n: s.n, b, turn: 3 - p }; return ns;
}
export const count = (s, p) => s.b.reduce((a, v) => a + (v === p), 0);
export function over(s) { return !moves(s, 1).length && !moves(s, 2).length; }
function weights(n) { const w = []; for (let i = 0; i < n * n; i++) { const r = Math.floor(i / n), c = i % n, er = r === 0 || r === n - 1, ec = c === 0 || c === n - 1, nr = r === 1 || r === n - 2, nc = c === 1 || c === n - 2;
  w.push(er && ec ? 100 : (er && nc) || (ec && nr) ? -20 : nr && nc ? -40 : er || ec ? 10 : nr || nc ? -2 : 1); } return w; }
const WCACHE = {};
function evaluate(s, p) {
  const n = s.n, w = WCACHE[n] || (WCACHE[n] = weights(n)), o = 3 - p; let pos = 0, mine = 0, theirs = 0;
  for (let i = 0; i < n * n; i++) { const v = s.b[i]; if (v === p) { pos += w[i]; mine++; } else if (v === o) { pos -= w[i]; theirs++; } }
  // corners adjacency is only bad while the corner is empty
  const C = [[0, 1, n, n + 1], [n - 1, n - 2, 2 * n - 1, 2 * n - 2], [n * (n - 1), n * (n - 1) + 1, n * (n - 2), n * (n - 2) + 1], [n * n - 1, n * n - 2, n * (n - 1) - 1, n * (n - 1) - 2]];
  for (const [k, ...adj] of C) if (s.b[k]) for (const a of adj) { if (s.b[a] === p) pos += w[a] < 0 ? -w[a] : 0; else if (s.b[a] === o) pos -= w[a] < 0 ? -w[a] : 0; }
  const mob = moves(s, p).length - moves(s, o).length, empty = n * n - mine - theirs;
  return pos + mob * 5 + (empty < 12 ? (mine - theirs) * 3 : 0);
}
function negamax(s, d, a, b) {
  const p = s.turn, ms = moves(s);
  if (!ms.length) { if (!moves(s, 3 - p).length) { const df = count(s, p) - count(s, 3 - p); return df > 0 ? 10000 + df : df < 0 ? -10000 + df : 0; }
    return -negamax({ n: s.n, b: s.b, turn: 3 - p }, d, -b, -a); }
  if (d === 0) return evaluate(s, p);
  const w = WCACHE[s.n] || (WCACHE[s.n] = weights(s.n)); ms.sort((x, y) => w[y] - w[x]);
  for (const m of ms) { const v = -negamax(apply(s, m), d - 1, -b, -a); if (v >= b) return b; if (v > a) a = v; } return a;
}
export function bestMove(s, depth = 4, noise = 0, endN = 10) {
  const ms = moves(s); if (!ms.length) return -1; let best = ms[0], bv = -Infinity;
  const empty = s.b.filter(v => !v).length, d = empty <= endN ? Math.max(depth, empty) : depth; // exact endgame
  for (const m of ms) { let v = -negamax(apply(s, m), d - 1, -Infinity, Infinity); if (noise) v += (Math.random() - .5) * noise; if (v > bv) { bv = v; best = m; } }
  return best;
}
const LEVEL = { easy: { d: 1, noise: 60, end: 0 }, medium: { d: 3, noise: 6, end: 8 }, hard: { d: 5, noise: 0, end: 12 }, quick6: { d: 2, noise: 24, end: 4 } };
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
  if (ctx.variant.friend) { let F = null, dead = false; import('./board1-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, 'flipside', { moves }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-flipside: Play on 2 phones (board1-friend.js)
  const v = ctx.variant, vs = !v.pass, n = v.size || 8, lv = LEVEL[v.id] || LEVEL.medium;
  const PD = ['Dark', 'Light'], PN = PD.slice(), PNW = (i, c) => PN[i] === PD[i] ? PN[i] : PN[i] + ' (' + c + ')', NMT = (i, n) => '<span data-pname="' + i + '" class="nm-tag" role="button" aria-label="Change player names"><span class="nm-t">' + n + '</span><svg class="nm-pen" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25zm17.7-10.2a1 1 0 0 0 0-1.42l-2.34-2.33a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></span>'; let NMC = null;
  let s = newGame(n), done = false, thinking = false, last = -1, flipped = [], timer = 0;
  stage.innerHTML = `<style>
  .fs-wrap{justify-content:center;display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start}
  .fs{display:grid;grid-template-columns:repeat(${n},1fr);grid-template-rows:repeat(${n},1fr);gap:3px;padding:8px;width:min(100%,980px,calc(100vh - 270px));min-width:288px;aspect-ratio:1;border-radius:18px;background:linear-gradient(145deg,var(--brand-d),var(--brand-dd));box-shadow:var(--sh)}
  .fs button{border:0;padding:0;min-width:0;min-height:0;border-radius:7px;background:#017785;display:grid;place-items:center;position:relative}
  .fs button.ok::after{content:"";width:26%;height:26%;border-radius:50%;background:rgba(255,255,255,.55)}
  .fs .dk{width:82%;height:82%;border-radius:50%;pointer-events:none;transition:transform .25s}
  .fs .dk.p1{background:radial-gradient(circle at 35% 30%,#3a4648,#0d1517 65%);box-shadow:0 2px 0 #000,0 3px 6px rgba(0,0,0,.35)}
  .fs .dk.p2{background:radial-gradient(circle at 35% 30%,#fff,#e6f2f3 65%,#c5dfe2);box-shadow:0 2px 0 #9cc4c9,0 3px 6px rgba(0,0,0,.25)}
  .fs .dk.fl{animation:fsflip .35s}.fs button.last .dk{outline:3px solid var(--gold);outline-offset:1px}
  @keyframes fsflip{0%{transform:scaleX(1)}50%{transform:scaleX(.1)}100%{transform:scaleX(1)}}
  .fs-side{flex:1;min-width:220px;max-width:340px;font-weight:700;color:var(--ink2)}
  .fs-sc{display:flex;gap:12px;margin-bottom:10px}.fs-sc>div{flex:1;border:1.5px solid var(--line);border-radius:16px;padding:10px 12px;display:flex;align-items:center;gap:10px}
  .fs-sc>div.on{border-color:var(--brand);background:var(--t50)}.fs-sc i{width:26px;height:26px;border-radius:50%;flex:none}
  .fs-sc i.p1{background:#0d1517}.fs-sc i.p2{background:#fff;box-shadow:inset 0 0 0 2px var(--t200)}
  .fs-sc b{font-size:28px;color:var(--brand-dd);line-height:1}.fs-sc small{display:block;font-size:12px;color:var(--muted)}
  .fs-side p{font-weight:600;color:var(--muted);font-size:14px}
  @media (max-width:640px){.fs-side{max-width:none}}
  .fsx-logo{display:block;width:132px;height:34px;background:url(/play-preview/img/logo.png) left center/contain no-repeat;margin:2px 0 10px;flex:none}
  </style><div class="fs-wrap"><div class="fs" id="fsB" role="grid" aria-label="Flip Side board"></div><div class="fs-side"><span class="fsx-logo" role="img" aria-label="Relaxtay"></span>
  <div class="fs-sc"><div id="fsP1"><i class="p1"></i><span><b id="fsC1">2</b><small>${vs ? 'You' : NMT(0, 'Dark')}</small></span></div><div id="fsP2"><i class="p2"></i><span><b id="fsC2">2</b><small>${vs ? 'Relaxtay' : NMT(1, 'Light')}</small></span></div></div>
  <p>Place a disc so it traps a straight line of the other color between two of yours. Every trapped disc flips. Most discs at the end wins.</p>
  <button class="btn sm line" id="fsG">Give up</button></div></div>`;
  const BD = stage.querySelector('#fsB');
  for (let i = 0; i < n * n; i++) { const b = document.createElement('button'); b.dataset.sq = i; b.setAttribute('aria-label', `Row ${Math.floor(i / n) + 1} column ${i % n + 1}`); BD.appendChild(b); }
  const name = p => vs ? (p === 1 ? 'You' : 'Relaxtay') : PN[p - 1];
  function draw() {
    const ms = new Set(done || (vs && s.turn !== 1) ? [] : moves(s)), fl = new Set(flipped);
    [...BD.children].forEach((b, i) => { const v = s.b[i]; b.innerHTML = v ? `<span class="dk p${v}${fl.has(i) ? ' fl' : ''}"></span>` : ''; b.dataset.p = v; b.classList.toggle('ok', ms.has(i)); b.classList.toggle('last', i === last); b.disabled = !ms.has(i); });
    stage.querySelector('#fsC1').textContent = count(s, 1); stage.querySelector('#fsC2').textContent = count(s, 2);
    stage.querySelector('#fsP1').classList.toggle('on', !done && s.turn === 1); stage.querySelector('#fsP2').classList.toggle('on', !done && s.turn === 2);
  }
  function finish() {
    done = true; draw(); const a = count(s, 1), c = count(s, 2), sc = `${a}–${c}`; ctx.status(`Game over: ${sc}.`);
    setTimeout(() => { if (a === c) ctx.lose({ title: 'Draw', text: `${sc}. An even board.` });
      else if (!vs) ctx.win({ title: PN[a > c ? 0 : 1] + ' won!', text: `${PN[a > c ? 0 : 1]} wins ${a > c ? a : c}–${a > c ? c : a}!` });
      else if (a > c) ctx.win({ text: `You won ${sc}!`, score: a }); else ctx.lose({ title: 'Relaxtay won', text: `${sc}. Corners are worth fighting for.` }); }, 400);
  }
  function next(note) {
    if (over(s)) return finish();
    if (!moves(s).length) { const who = name(s.turn); s = { n, b: s.b, turn: 3 - s.turn }; note = `${who} ${vs && who === 'You' ? 'have' : 'has'} no move, so ${vs && who === 'You' ? 'you pass' : 'the turn passes'}. `; }
    draw();
    if (vs && s.turn === 2) { ctx.status((note || '') + 'Relaxtay is thinking…'); thinking = true; timer = setTimeout(cpu, note ? 900 : 380); }
    else ctx.status((note || '') + (vs ? 'Your move: tap a glowing square.' : `${name(s.turn)} to move.`));
  }
  function play(i) { flipped = flips(s, i, s.turn); s = apply(s, i); last = i; next(); }
  function cpu() { if (done) return; const m = bestMove(s, lv.d, lv.noise, lv.end); thinking = false; if (m >= 0) play(m); else next(); }
  const onBD = e => { const b = e.target.closest('button'); if (!b || done || thinking || (vs && s.turn !== 1)) return; const i = +b.dataset.sq; if (!flips(s, i, s.turn).length) { ctx.status('Tap a square with a dot: it has to flip at least one piece.'); return; } play(i); };
  BD.addEventListener('click', onBD); tapUp(BD, 'button', onBD);
  stage.querySelector('#fsG').addEventListener('click', () => { if (done) return; done = true; clearTimeout(timer); draw(); ctx.lose({ title: 'You gave up', text: `The board stood at ${count(s, 1)}–${count(s, 2)}.` }); });
  next();
  if (!vs) import('../names.js' + new URL(import.meta.url).search).then(m => { if (done) return; NMC = m.players(stage, { game: 'flipside', variant: ctx.variant.id, seats: [{ name: 'Dark', color: '#1d2a2c', label: 'Dark discs' }, { name: 'Light', color: '#ffffff', ink: '#0d1517', label: 'Light discs' }],
    onNames: n => { n.forEach((x, i) => { PN[i] = x; }); m.paint(stage, PN); if (!done) ctx.status(`${name(s.turn)} to move.`); } }); }).catch(e => console.error(e));
  stage._flipside = { get state() { return s; }, moves: () => moves(s), bestMove, flips, apply };
  const __F2 = __fit2(stage, () => stage.querySelector('.fs'), { max: 980, side: () => stage.querySelector('.fs-side'), skip: ".fs-side>p", css: `.fs-wrap.fit2t{gap:10px} .fs-wrap.fit2t .fs-side{display:flex;flex-direction:column;gap:8px;min-width:0;max-width:none;flex:1 1 100%} .fs-wrap.fit2t .fs-side>*{margin-top:0;margin-bottom:0} .fs-wrap.fit2t .fsx-logo{display:none} .fs-wrap.fit2t .fs-side>p{order:9} .fs-wrap.fit2t .fs-sc>div{padding:6px 10px} .fs-wrap.fit2t .fs-sc b{font-size:22px} .fs-wrap.fit2t .fs-side>.btn{align-self:flex-start}` }); return { destroy() { if (__F2) __F2.off(); done = true; if (NMC) NMC.destroy(); clearTimeout(timer); } };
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

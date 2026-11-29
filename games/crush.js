// Relaxtay Crush: match-3 with 40 levels. Original pieces (pool float, sunhat, key, water drop, starfish, gem).
import { gem as artGem, GEM_COLORS } from '/play-preview/art.js';
// Relaxtay brand pieces: the same six shapes in teal, black and white tones.
const BRAND_GEMS = ['#017785', '#0d1517', '#014b54', '#3fb8c6', '#ffffff', '#5a6668'];
const gem = i => { let s = artGem(i).split(GEM_COLORS[i]).join(BRAND_GEMS[i]); if (i === 1) s = s.split('#9a6a10').join('#ffffff'); if (i === 4) s = s.replace('stroke-linejoin="round"', 'stroke="#017785" stroke-width="6" stroke-linejoin="round"').replace('fill="#fff" opacity=".55"', 'fill="#017785" opacity=".5"'); return s; };
const N = 8, sleep = ms => new Promise(r => setTimeout(r, ms));
export function levelOf(id) {
  const L = +String(id).slice(1) || 1;
  const types = L <= 8 ? 4 : L <= 22 ? 5 : 6, moves = 25 - Math.floor((L - 1) / 6), ppm = { 4: 190, 5: 120, 6: 85 }[types], f = 0.55 + 0.35 * (L - 1) / 39;
  return { L, types, moves, target: Math.round(moves * ppm * f / 50) * 50 };
}
export function mount(stage, ctx) {
  const lv = levelOf(ctx.variant.id); let score = 0, moves = lv.moves, busy = false, dead = false, sel = null, uid = 0;
  stage.innerHTML = `<style>
  .cr-hud{display:flex;gap:10px;margin:0 auto 12px;flex-wrap:wrap;max-width:760px}.cr-hud div{flex:1;min-width:92px;background:var(--t50);border-radius:14px;padding:8px 12px}.cr-hud b{display:block;font-size:22px;color:var(--brand-dd)}.cr-hud small{font-weight:700;color:var(--muted)}
  .cr-prog{height:8px;border-radius:9px;background:var(--line);overflow:hidden;margin:0 auto 12px;max-width:760px}.cr-prog i{display:block;height:100%;background:var(--brand);transition:width .3s}
  .cr-board{position:relative;width:min(100%,760px,calc(100vh - 290px));min-width:280px;aspect-ratio:1;margin:0 auto;border-radius:22px;-webkit-touch-callout:none;user-select:none;-webkit-user-select:none;background:linear-gradient(160deg,#e9f6f7,#d3ecef);box-shadow:inset 0 0 0 1px var(--t200);overflow:hidden;touch-action:none}
  .cr-cell{position:absolute;width:12.5%;height:12.5%;left:0;top:0;padding:0;display:grid;place-items:center;transition:transform .18s ease-in;will-change:transform;cursor:pointer}
  .cr-cell svg{width:80%;height:80%;display:block;pointer-events:none;filter:drop-shadow(0 2px 2px rgba(0,40,45,.25));transition:transform .15s}
  .cr-cell.sel svg{transform:scale(1.18)}.cr-cell.pop svg{transform:scale(0);opacity:0;transition:transform .16s,opacity .16s}
  .cr-cell .sp{position:absolute;inset:14%;border-radius:50%;pointer-events:none}
  .cr-cell[data-s="h"] .sp{background:repeating-linear-gradient(0deg,transparent 0 22%,rgba(255,255,255,.85) 22% 30%)}
  .cr-cell[data-s="v"] .sp{background:repeating-linear-gradient(90deg,transparent 0 22%,rgba(255,255,255,.85) 22% 30%)}
  .cr-cell[data-s="b"] svg{display:none}.cr-cell[data-s="b"] .sp{inset:8%;background:conic-gradient(#017785,#0d1517,#3fb8c6,#ffffff,#014b54,#017785);box-shadow:0 0 0 3px #fff inset,0 2px 4px rgba(0,0,0,.25)}
  .cr-float{position:absolute;font-weight:800;color:var(--brand-dd);pointer-events:none;animation:crf .8s forwards;font-size:18px}@keyframes crf{to{transform:translateY(-30px);opacity:0}}
  .crx-logo{display:block;width:132px;height:34px;background:url(/play-preview/img/logo.png) left center/contain no-repeat;margin:2px 0 10px;flex:none;margin:12px auto 0}
  </style><div class="cr-hud"><div><b id="crS">0</b><small>score</small></div><div><b>${lv.target.toLocaleString()}</b><small>target</small></div><div><b id="crM">${moves}</b><small>moves left</small></div></div>
  <div class="cr-prog"><i id="crP" style="width:0"></i></div><div class="cr-board" id="crB" role="grid" aria-label="Relaxtay Crush board"></div><span class="crx-logo" role="img" aria-label="Relaxtay"></span>`;
  const B = stage.querySelector('#crB'); const G = []; const unfit1 = __f1Board(stage, B, 240);  /* fit1-20261108 */
  const rnd = () => Math.floor(Math.random() * lv.types);
  const place = (p, r, c) => { p.r = r; p.c = c; p.el.style.transform = `translate(${c * 100}%,${r * 100}%)`; p.el.dataset.r = r; p.el.dataset.c = c; };
  function make(t, r, c, from) {
    const el = document.createElement('div'); el.className = 'cr-cell'; el.innerHTML = gem(t) + '<i class="sp"></i>'; el.dataset.t = t;
    const p = { id: ++uid, t, s: null, el }; B.appendChild(el); el.style.transition = 'none'; place(p, from == null ? r : from, c); el.offsetWidth; el.style.transition = ''; if (from != null) place(p, r, c); return p;
  }
  function setSpecial(p, s) { p.s = s; p.el.dataset.s = s || ''; if (s === 'b') { p.t = -1; p.el.dataset.t = -1; } }
  // fill without starting matches
  for (let r = 0; r < N; r++) { G[r] = []; for (let c = 0; c < N; c++) { let t; do t = rnd(); while ((c >= 2 && G[r][c - 1].t === t && G[r][c - 2].t === t) || (r >= 2 && G[r - 1][c].t === t && G[r - 2][c].t === t)); G[r][c] = make(t, r, c); } }
  const hud = () => { stage.querySelector('#crS').textContent = score.toLocaleString(); stage.querySelector('#crM').textContent = moves; stage.querySelector('#crP').style.width = Math.min(100, score / lv.target * 100) + '%'; };
  function runs() {
    const out = [];
    for (let r = 0; r < N; r++) for (let c = 0; c < N;) { const t = G[r][c] && G[r][c].t; let e = c + 1; while (e < N && t >= 0 && G[r][e] && G[r][e].t === t) e++; if (t >= 0 && e - c >= 3) out.push({ dir: 'h', r, c, len: e - c, cells: Array.from({ length: e - c }, (_, i) => [r, c + i]) }); c = e; }
    for (let c = 0; c < N; c++) for (let r = 0; r < N;) { const t = G[r][c] && G[r][c].t; let e = r + 1; while (e < N && t >= 0 && G[e][c] && G[e][c].t === t) e++; if (t >= 0 && e - r >= 3) out.push({ dir: 'v', r, c, len: e - r, cells: Array.from({ length: e - r }, (_, i) => [r + i, c]) }); r = e; }
    return out;
  }
  function floatPts(n, r, c) { const f = document.createElement('div'); f.className = 'cr-float'; f.textContent = '+' + n; f.style.left = (c * 12.5 + 3) + '%'; f.style.top = (r * 12.5 + 2) + '%'; B.appendChild(f); setTimeout(() => f.remove(), 800); }
  async function clearSet(set, combo) {
    // expand specials
    const q = [...set.keys()]; const seen = new Set(q);
    while (q.length) { const k = q.pop(); const [r, c] = k.split(',').map(Number); const p = G[r][c]; if (!p || !p.s) continue;
      const add = (rr, cc) => { const kk = rr + ',' + cc; if (!seen.has(kk) && G[rr][cc]) { seen.add(kk); set.set(kk, 1); q.push(kk); } };
      if (p.s === 'h') for (let i = 0; i < N; i++) add(r, i); if (p.s === 'v') for (let i = 0; i < N; i++) add(i, c); }
    let n = 0; for (const k of set.keys()) { const [r, c] = k.split(',').map(Number); const p = G[r][c]; if (!p) continue; p.el.classList.add('pop'); G[r][c] = null; n++; setTimeout(() => p.el.remove(), 170); }
    const gain = n * 20 * combo; score += gain; return gain;
  }
  async function gravity() {
    for (let c = 0; c < N; c++) { let w = N - 1; for (let r = N - 1; r >= 0; r--) if (G[r][c]) { if (w !== r) { G[w][c] = G[r][c]; G[r][c] = null; place(G[w][c], w, c); } w--; }
      for (let r = w, k = 1; r >= 0; r--, k++) G[r][c] = make(rnd(), r, c, -k); }
    await sleep(200);
  }
  async function resolve(swapA, swapB) {
    let combo = 1, any = false;
    for (;;) {
      const rs = runs(); if (!rs.length) break; any = true;
      const set = new Map(); const keep = [];
      for (const run of rs) {
        run.cells.forEach(([r, c]) => set.set(r + ',' + c, 1));
        if (run.len >= 4) { // make a special at the swapped cell if it is in the run, else the run's middle
          let at = run.cells[Math.floor(run.len / 2)]; for (const s of [swapA, swapB]) if (s && run.cells.some(([r, c]) => r === s.r && c === s.c)) at = [s.r, s.c];
          keep.push({ at, s: run.len >= 5 ? 'b' : (run.dir === 'h' ? 'v' : 'h'), t: G[at[0]][at[1]].t });
        }
      }
      const ks = keep.filter(k => !G[k.at[0]][k.at[1]].s); ks.forEach(k => set.delete(k.at[0] + ',' + k.at[1]));
      const mid = rs[0].cells[Math.floor(rs[0].len / 2)];
      const g = await clearSet(set, combo); floatPts(g, mid[0], mid[1]);
      ks.forEach(k => { const p = G[k.at[0]][k.at[1]]; if (p) setSpecial(p, k.s); });
      hud(); await sleep(180); await gravity(); combo++; swapA = swapB = null;
    }
    return any;
  }
  const hasMove = () => { for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) for (const [dr, dc] of [[0, 1], [1, 0]]) { const r2 = r + dr, c2 = c + dc; if (r2 >= N || c2 >= N) continue; if (G[r][c].s === 'b' || G[r2][c2].s === 'b') return true; swapG(r, c, r2, c2); const ok = runs().length > 0; swapG(r, c, r2, c2); if (ok) return true; } return false; };
  function swapG(r, c, r2, c2) { const t = G[r][c]; G[r][c] = G[r2][c2]; G[r2][c2] = t; }
  async function shuffle() { ctx.status('No moves left, shuffling…'); do { const all = G.flat(); for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; } all.forEach((p, i) => { G[Math.floor(i / N)][i % N] = p; place(p, Math.floor(i / N), i % N); }); } while (runs().length || !hasMove()); await sleep(250); ctx.status(''); }
  async function trySwap(a, b) {
    if (busy || dead) return; if (Math.abs(a.r - b.r) + Math.abs(a.c - b.c) !== 1) return; busy = true;
    const pa = G[a.r][a.c], pb = G[b.r][b.c];
    swapG(a.r, a.c, b.r, b.c); place(pa, b.r, b.c); place(pb, a.r, a.c); await sleep(190);
    if (pa.s === 'b' || pb.s === 'b') {   // color burst
      const bomb = pa.s === 'b' ? pa : pb, other = bomb === pa ? pb : pa; const set = new Map();
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { const p = G[r][c]; if (p === bomb || (other.s === 'b' ? true : p.t === other.t)) set.set(r + ',' + c, 1); }
      moves--; await clearSet(set, 2); hud(); await sleep(180); await gravity(); await resolve();
    } else if (runs().length) { moves--; await resolve(b, a); }
    else { swapG(a.r, a.c, b.r, b.c); place(pa, a.r, a.c); place(pb, b.r, b.c); await sleep(190); }
    hud(); busy = false;
    if (score >= lv.target) { dead = true; ctx.win({ score, text: `Level ${lv.L} cleared with ${moves} move${moves === 1 ? '' : 's'} to spare.` }); return; }
    if (moves <= 0) { dead = true; ctx.lose({ title: 'Out of moves', text: `You scored ${score.toLocaleString()} of ${lv.target.toLocaleString()}.` }); return; }
    if (!hasMove()) await shuffle();
  }
  // input: tap two neighbours, or swipe
  let down = null;
  const cellAt = e => { const rect = B.getBoundingClientRect(); const c = Math.floor((e.clientX - rect.left) / rect.width * N), r = Math.floor((e.clientY - rect.top) / rect.height * N); return r >= 0 && r < N && c >= 0 && c < N ? { r, c } : null; };
  // Touch: the gem lights up on the first touch; a swipe swaps as soon as the finger has moved a third of a cell; a tap selects, a tap on a neighbour swaps,
  // a second tap on the same gem deselects. The board never scrolls the page.
  const swipe = (d, dx, dy) => { const t = Math.abs(dx) > Math.abs(dy) ? { r: d.r, c: d.c + Math.sign(dx) } : { r: d.r + Math.sign(dy), c: d.c }; if (t.r >= 0 && t.r < N && t.c >= 0 && t.c < N) { clearSel(); trySwap(d, t); } };
  const endP = () => { removeEventListener('pointermove', mvP); removeEventListener('pointerup', upP); removeEventListener('pointercancel', cnP); };
  const mvP = e => { if (!down || e.pointerId !== down.id) return; e.preventDefault(); if (down.fired) return; const dx = e.clientX - down.x, dy = e.clientY - down.y, thr = B.getBoundingClientRect().width / N / 3;
    if (Math.abs(dx) > thr || Math.abs(dy) > thr) { down.fired = true; swipe(down, dx, dy); } };
  const cnP = e => { if (!down || e.pointerId !== down.id) return; if (!down.fired && !down.was) clearSel(); down = null; endP(); };
  const upP = e => {
    if (!down || e.pointerId !== down.id) return; const d = down; down = null; endP(); if (d.fired) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y, thr = B.getBoundingClientRect().width / N / 3;
    if (Math.abs(dx) > thr || Math.abs(dy) > thr) return swipe(d, dx, dy);
    if (d.pair) { const a = d.pair; clearSel(); trySwap(a, d); return; }
    if (d.was) clearSel();
  };
  B.addEventListener('pointerdown', e => { if (e.button > 0 || e.isPrimary === false || down) return; const p = cellAt(e); if (!p) return; e.preventDefault();
    try { e.target.releasePointerCapture && e.target.releasePointerCapture(e.pointerId); } catch (_) { }
    down = { ...p, id: e.pointerId, x: e.clientX, y: e.clientY, fired: false, was: !!(sel && sel.r === p.r && sel.c === p.c), pair: sel && Math.abs(sel.r - p.r) + Math.abs(sel.c - p.c) === 1 ? sel : null };
    if (!down.was && !down.pair && !busy && !dead) { clearSel(); sel = { r: p.r, c: p.c }; G[p.r][p.c] && G[p.r][p.c].el.classList.add('sel'); }
    addEventListener('pointermove', mvP, { passive: false }); addEventListener('pointerup', upP); addEventListener('pointercancel', cnP); });
  B.addEventListener('touchmove', e => { if (e.cancelable) e.preventDefault(); }, { passive: false });
  B.addEventListener('contextmenu', e => e.preventDefault());
  function clearSel() { if (sel && G[sel.r][sel.c]) G[sel.r][sel.c].el.classList.remove('sel'); sel = null; }
  hud(); ctx.status(`Level ${lv.L}: reach ${lv.target.toLocaleString()} points in ${lv.moves} moves. Match 4 for a line clear, 5 for a color burst.`);
  stage._crush = { get grid() { return G.map(r => r.map(p => p ? p.t : null)); }, get busy() { return busy; }, get score() { return score; }, get moves() { return moves; }, get sel() { return sel; }, lv,
    best() { let bm = null, bn = -1; for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) for (const [dr, dc] of [[0, 1], [1, 0]]) { const r2 = r + dr, c2 = c + dc; if (r2 >= N || c2 >= N) continue; if (G[r][c].s === 'b' || G[r2][c2].s === 'b') return [r, c, r2, c2]; swapG(r, c, r2, c2); const k = runs().reduce((a, x) => a + x.len, 0); swapG(r, c, r2, c2); if (k > bn) { bn = k; bm = [r, c, r2, c2]; } } return bn > 0 ? bm : null; } };
  return { destroy() { dead = true; endP(); unfit1(); } };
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

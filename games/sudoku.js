// Sudoku: a new puzzle is generated every game (unique solution), 6x6 mini and 9x9 at four levels.
const LV = { mini: { n: 6, br: 2, bc: 3, clues: 18 }, easy: { n: 9, br: 3, bc: 3, clues: 40 }, medium: { n: 9, br: 3, bc: 3, clues: 33 }, hard: { n: 9, br: 3, bc: 3, clues: 28 }, expert: { n: 9, br: 3, bc: 3, clues: 25 } };
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
export function makeSolver(n, br, bc) {
  const box = (r, c) => Math.floor(r / br) * (n / bc) + Math.floor(c / bc);
  function count(g, limit = 2) {   // number of solutions, up to limit
    const rows = Array(n).fill(0), cols = Array(n).fill(0), boxes = Array(n).fill(0), empt = [];
    for (let i = 0; i < n * n; i++) { const v = g[i], r = Math.floor(i / n), c = i % n; if (v) { const b = 1 << v; rows[r] |= b; cols[c] |= b; boxes[box(r, c)] |= b; } else empt.push(i); }
    let found = 0;
    (function go() {
      if (found >= limit) return; let best = -1, bm = 0, bc2 = 99;
      for (const i of empt) { if (g[i]) continue; const r = Math.floor(i / n), c = i % n; const m = ~(rows[r] | cols[c] | boxes[box(r, c)]) & (((1 << (n + 1)) - 1) ^ 1); let k = 0, x = m; while (x) { x &= x - 1; k++; } if (k < bc2) { bc2 = k; best = i; bm = m; if (k <= 1) break; } }
      if (best < 0) { found++; if (count.fill) count.fill(g.slice()); return; } if (!bc2) return;
      const r = Math.floor(best / n), c = best % n, bx = box(r, c);
      const vs = []; for (let v = 1; v <= n; v++) if (bm & (1 << v)) vs.push(v); if (count.rand) shuffle(vs);
      for (const v of vs) { const b = 1 << v; g[best] = v; rows[r] |= b; cols[c] |= b; boxes[bx] |= b; go(); rows[r] &= ~b; cols[c] &= ~b; boxes[bx] &= ~b; g[best] = 0; if (found >= limit) return; }
    })();
    return found;
  }
  function full() { const g = Array(n * n).fill(0); let out = null; count.rand = true; count.fill = s => { out = s; }; count(g, 1); count.rand = false; count.fill = null; return out; }
  return { count, full, box };
}
export function generate(level) {
  const L = LV[level] || LV.medium, S = makeSolver(L.n, L.br, L.bc), sol = S.full(), g = sol.slice();
  const cells = shuffle([...Array(L.n * L.n).keys()]); let filled = L.n * L.n; const t0 = Date.now();
  for (const i of cells) { if (filled <= L.clues || Date.now() - t0 > 1500) break; const v = g[i]; g[i] = 0; if (S.count(g.slice(), 2) !== 1) g[i] = v; else filled--; }
  return { n: L.n, br: L.br, bc: L.bc, puzzle: g, solution: sol };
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
  const P = generate(ctx.variant.id), n = P.n, g = P.puzzle.slice(), given = P.puzzle.map(v => !!v), notes = Array.from({ length: n * n }, () => new Set());
  let sel = g.findIndex(v => !v), noteMode = false, mistakes = 0, done = false; const t0 = Date.now();
  stage.innerHTML = `<style>
  .su-wrap{justify-content:center;display:flex;gap:22px;flex-wrap:wrap;align-items:flex-start}
  .su{display:grid;grid-template-columns:repeat(${n},1fr);grid-template-rows:repeat(${n},1fr);width:min(100%,980px,calc(100vh - 280px));min-width:290px;aspect-ratio:1;border:3px solid var(--brand-dd);border-radius:16px;overflow:hidden;background:#fff}
  .su button{min-width:0;min-height:0;border:0;border-right:1px solid var(--t200);border-bottom:1px solid var(--t200);background:#fff;font-weight:800;font-size:clamp(16px,4.2vw,28px);color:var(--brand-dd);padding:0;position:relative;display:grid;place-items:center}
  .su button.g{color:var(--ink);background:#f7fafa}.su button.br{border-right:2.5px solid var(--brand-dd)}.su button.bb{border-bottom:2.5px solid var(--brand-dd)}
  .su button.hl{background:var(--t50)}.su button.same{background:var(--t100)}.su button.sel{background:var(--brand);color:#fff}.su button.bad{color:var(--win)}
  .su button .nt{position:absolute;inset:2px;display:grid;grid-template-columns:repeat(3,1fr);font-size:clamp(7px,1.6vw,11px);color:var(--muted);font-weight:700;line-height:1}
  .su-side{flex:1;min-width:260px;max-width:420px}
  .su-keys{display:grid;grid-template-columns:repeat(${n === 6 ? 3 : 5},1fr);gap:10px}
  .su-keys button{height:58px;border-radius:14px;border:1.5px solid var(--line);background:#fff;font-size:24px;font-weight:800;color:var(--brand-dd)}
  .su-keys button:disabled{opacity:.3}
  .su-tools{display:flex;gap:10px;margin-top:12px;flex-wrap:wrap}.su-tools .on{background:var(--brand);color:#fff}
  .su-info{font-weight:700;color:var(--muted);margin:0 0 10px}
  .sux-logo{display:block;width:132px;height:34px;background:url(/play-preview/img/logo.png) left center/contain no-repeat;margin:2px 0 10px;flex:none}
  </style><div class="su-wrap"><div class="su" id="suG" role="grid" aria-label="Sudoku grid"></div><div class="su-side"><span class="sux-logo" role="img" aria-label="Relaxtay"></span><p class="su-info" id="suI"></p><div class="su-keys" id="suK"></div>
  <div class="su-tools"><button class="btn sm line" id="suN">✎ Notes off</button><button class="btn sm line" id="suE">Erase</button><button class="btn sm line" id="suH">Hint</button></div></div></div>`;
  const G = stage.querySelector('#suG'), K = stage.querySelector('#suK');
  for (let i = 0; i < n * n; i++) { const r = Math.floor(i / n), c = i % n, b = document.createElement('button'); b.dataset.i = i; b.setAttribute('aria-label', `Row ${r + 1} column ${c + 1}`);
    if ((c + 1) % P.bc === 0 && c < n - 1) b.classList.add('br'); if ((r + 1) % P.br === 0 && r < n - 1) b.classList.add('bb'); G.appendChild(b); }
  K.innerHTML = Array.from({ length: n }, (_, i) => `<button data-v="${i + 1}">${i + 1}</button>`).join('');
  const box = (i) => Math.floor(Math.floor(i / n) / P.br) * (n / P.bc) + Math.floor((i % n) / P.bc);
  function draw() {
    const sv = g[sel];
    [...G.children].forEach((b, i) => { const v = g[i];
      b.className = b.className.replace(/\b(g|hl|same|sel|bad)\b/g, '').trim(); if (given[i]) b.classList.add('g');
      if (sel >= 0 && (Math.floor(i / n) === Math.floor(sel / n) || i % n === sel % n || box(i) === box(sel))) b.classList.add('hl');
      if (sv && v === sv) b.classList.add('same'); if (i === sel) b.classList.add('sel'); if (v && !given[i] && v !== P.solution[i]) b.classList.add('bad');
      b.innerHTML = v ? v : (notes[i].size ? `<span class="nt">${Array.from({ length: n }, (_, k) => `<span>${notes[i].has(k + 1) ? k + 1 : ''}</span>`).join('')}</span>` : ''); b.dataset.v = v || ''; });
    const cnt = Array(n + 1).fill(0); g.forEach((v, i) => { if (v && v === P.solution[i]) cnt[v]++; });
    [...K.children].forEach(k => { k.disabled = cnt[+k.dataset.v] >= n; });
    stage.querySelector('#suI').textContent = `${g.filter(v => !v).length} cells left · ${mistakes} mistake${mistakes === 1 ? '' : 's'}`;
  }
  function put(v) {
    if (done || sel < 0 || given[sel]) return;
    if (noteMode && v) { notes[sel].has(v) ? notes[sel].delete(v) : notes[sel].add(v); g[sel] = 0; draw(); return; }
    g[sel] = v; notes[sel].clear();
    if (v && v !== P.solution[sel]) mistakes++;
    if (v === P.solution[sel]) { const r = Math.floor(sel / n), c = sel % n; for (let i = 0; i < n * n; i++) if (Math.floor(i / n) === r || i % n === c || box(i) === box(sel)) notes[i].delete(v); }
    draw();
    if (g.every((x, i) => x === P.solution[i])) { done = true; const s = Math.round((Date.now() - t0) / 1000); ctx.win({ score: s, text: `Solved in ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}${mistakes ? ' with ' + mistakes + ' mistake' + (mistakes > 1 ? 's' : '') : ' with no mistakes'}.` }); }
  }
  const onG = e => { const b = e.target.closest('button'); if (!b) return; sel = +b.dataset.i; draw(); }, onK = e => { const b = e.target.closest('button'); if (b) put(+b.dataset.v); };
  G.addEventListener('click', onG); tapUp(G, 'button', onG); K.addEventListener('click', onK); tapUp(K, 'button', onK);
  stage._sudoku = { get puzzle() { return P; }, get grid() { return g; } };
  stage.querySelector('#suN').addEventListener('click', e => { noteMode = !noteMode; e.currentTarget.classList.toggle('on', noteMode); e.currentTarget.textContent = '✎ Notes ' + (noteMode ? 'on' : 'off'); });
  stage.querySelector('#suE').addEventListener('click', () => { if (sel >= 0 && !given[sel]) { g[sel] = 0; notes[sel].clear(); draw(); } });
  stage.querySelector('#suH').addEventListener('click', () => { if (done) return; let i = sel >= 0 && !given[sel] && g[sel] !== P.solution[sel] ? sel : g.findIndex((v, k) => v !== P.solution[k]); if (i < 0) return; sel = i; const nm = noteMode; noteMode = false; put(P.solution[i]); noteMode = nm; ctx.status('Hint used: row ' + (Math.floor(i / n) + 1) + ', column ' + (i % n + 1) + '.'); });
  const key = e => { if (done) return; if (/^[1-9]$/.test(e.key) && +e.key <= n) put(+e.key); else if (e.key === 'Backspace' || e.key === 'Delete') { if (sel >= 0 && !given[sel]) { g[sel] = 0; draw(); } }
    else if (e.key.startsWith('Arrow')) { const d = { ArrowUp: -n, ArrowDown: n, ArrowLeft: -1, ArrowRight: 1 }[e.key]; sel = Math.max(0, Math.min(n * n - 1, sel + d)); draw(); e.preventDefault(); } };
  document.addEventListener('keydown', key);
  draw(); ctx.status(`${n}×${n} · ${P.puzzle.filter(Boolean).length} numbers given. Tap a cell, then a number.`);
  const __F2 = __fit2(stage, () => stage.querySelector('.su'), { max: 980, side: () => stage.querySelector('.su-side'), skip: null, css: `.su-wrap.fit2t{gap:10px} .su-wrap.fit2t .su-side{display:flex;flex-direction:column;gap:8px;min-width:0;max-width:none;flex:1 1 100%} .su-wrap.fit2t .su-side>*{margin-top:0;margin-bottom:0} .su-wrap.fit2t .sux-logo{display:none} .su-wrap.fit2t .su-side>p{order:9} .su-wrap.fit2t .su-keys{grid-template-columns:repeat(${n},1fr);gap:5px} .su-wrap.fit2t .su-keys button{height:46px;font-size:21px;border-radius:11px} .su-wrap.fit2t .su-tools{gap:8px}` }); return { destroy() { if (__F2) __F2.off(); document.removeEventListener('keydown', key); done = true; } };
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

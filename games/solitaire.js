// Solitaire (Klondike), draw 1 or draw 3. Tap a card to send it to the best spot, or drag it. Undo, auto-finish.
const SUITS = ['s', 'h', 'd', 'c'], RED = { h: 1, d: 1 }, RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const SP = {
  s: '<path d="M12 2C9 6 4 9 4 13.5 4 16 6 17.5 8.2 17.5c1.2 0 2.3-.5 3-1.3-.3 1.8-1 3.3-2.2 4.8h6c-1.2-1.5-1.9-3-2.2-4.8.7.8 1.8 1.3 3 1.3 2.2 0 4.2-1.5 4.2-4C20 9 15 6 12 2z"/>',
  h: '<path d="M12 21C5 15.5 2.5 12 2.5 8.5 2.5 5.5 4.8 3.5 7.5 3.5c2 0 3.6 1.2 4.5 2.8.9-1.6 2.5-2.8 4.5-2.8 2.7 0 5 2 5 5 0 3.5-2.5 7-9.5 12.5z"/>',
  d: '<path d="M12 2l7.5 10L12 22 4.5 12z"/>',
  c: '<path d="M12 2.5a4.3 4.3 0 0 0-3.9 6.1A4.3 4.3 0 1 0 10 16.4c-.4 1.8-1.1 3.2-2.3 4.6h8.6c-1.2-1.4-1.9-2.8-2.3-4.6a4.3 4.3 0 1 0 1.9-7.8A4.3 4.3 0 0 0 12 2.5z"/>',
};
const suit = (s, sz = '1em') => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" fill="currentColor" aria-hidden="true">${SP[s]}</svg>`;
export function deal() {
  const d = []; for (const s of SUITS) for (let r = 1; r <= 13; r++) d.push({ s, r, up: false });
  for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; }
  const t = Array.from({ length: 7 }, () => []); for (let c = 0; c < 7; c++) for (let r = c; r < 7; r++) t[r].push(d.pop()); t.forEach(col => col[col.length - 1].up = true);
  return { stock: d, waste: [], f: [[], [], [], []], t };
}
export const canFound = (k, f) => f.length ? f[f.length - 1].s === k.s && f[f.length - 1].r === k.r - 1 : k.r === 1;
export const canTab = (k, col) => col.length ? (col[col.length - 1].up && !!RED[col[col.length - 1].s] !== !!RED[k.s] && col[col.length - 1].r === k.r + 1) : k.r === 13;
export function mount(stage, ctx) {
  const n3 = ctx.variant.id === 'd3'; let S = deal(), hist = [], moves = 0, done = false; const t0 = Date.now();
  stage.innerHTML = `<style>
  .so{background:url(/play-preview/img/logo-white.png) right 14px bottom 12px/88px auto no-repeat,radial-gradient(120% 100% at 50% 0%,#0f8a97,#015a64);border-radius:22px;padding:14px;--g:8px;--cw:min(calc((100vw - 112px)/7),104px);--ch:calc(var(--cw)*1.4);user-select:none;-webkit-user-select:none;touch-action:none;min-height:calc(var(--ch)*4.2)}
  @media (min-width:900px){.so{--cw:min(calc((100vw - 420px)/7),104px)}}
  @media (max-width:760px){.so{margin:0 -12px;border-radius:16px;padding:10px 6px;--g:5px;--cw:calc((100vw - 54px)/7)}}
  .so-top{display:grid;grid-template-columns:repeat(7,var(--cw));gap:var(--g);justify-content:center;margin-bottom:14px}
  .so-tab{display:grid;grid-template-columns:repeat(7,var(--cw));gap:var(--g);justify-content:center;align-items:start}
  .so-pile{position:relative;width:var(--cw);height:var(--ch);border-radius:9px;box-shadow:inset 0 0 0 2px rgba(255,255,255,.25)}
  .so-pile.f::after{content:attr(data-s);position:absolute;inset:0;display:grid;place-items:center;color:rgba(255,255,255,.35);font-size:calc(var(--cw)*.4)}
  .so-col{position:relative;width:var(--cw);min-height:var(--ch)}
  .so-c{position:absolute;left:0;width:var(--cw);height:var(--ch);border-radius:9px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);color:#1b2427;cursor:pointer;transition:transform .12s}
  .so-c.r{color:#017785}
  .so-c .k{position:absolute;left:7%;top:4%;font-weight:800;font-size:calc(var(--cw)*.26);line-height:1;display:flex;flex-direction:column;align-items:center;gap:1px}
  .so-c .k svg{width:calc(var(--cw)*.2);height:calc(var(--cw)*.2)}
  .so-c .m{position:absolute;right:8%;bottom:7%;width:44%;height:44%}.so-c .m svg{width:100%;height:100%}
  .so-c.dn{background:#0d1517;box-shadow:inset 0 0 0 3px #017785,0 1px 3px rgba(0,0,0,.35);cursor:default;overflow:hidden}.so-c.dn::after{content:"";position:absolute;left:50%;top:50%;width:calc(var(--cw) * 1.12);height:calc(var(--cw) * .3);transform:translate(-50%,-50%) rotate(-90deg);background:url(/play-preview/img/logo-light.png) center/contain no-repeat;pointer-events:none}
  .so-c.sh{animation:sosh .25s}@keyframes sosh{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
  .so-c.drag{z-index:500;box-shadow:0 10px 24px rgba(0,0,0,.35);transition:none}
  .so-stock{cursor:pointer;display:grid;place-items:center;color:rgba(255,255,255,.6);font-weight:800}
  .so-bar{display:flex;gap:10px;align-items:center;margin:0 0 10px;flex-wrap:wrap}.so-bar b{color:var(--brand-dd)}
  </style><div class="so-bar"><button class="btn sm line" id="soU">Undo</button><button class="btn sm" id="soF" hidden>Finish</button><span style="font-weight:700;color:var(--muted)">Moves <b id="soM">0</b> · ${n3 ? 'Draw 3' : 'Draw 1'}</span></div>
  <div class="so" id="so"><div class="so-top"><div class="so-pile so-stock" id="soS" aria-label="Stock"></div><div class="so-pile" id="soW" style="${n3 ? 'width:calc(var(--cw)*1.6)' : ''}"></div><div></div>${[0, 1, 2, 3].map(i => `<div class="so-pile f" id="soF${i}" data-s="A"></div>`).join('')}</div><div class="so-tab" id="soT">${[0, 1, 2, 3, 4, 5, 6].map(i => `<div class="so-col" id="soT${i}" data-col="${i}"></div>`).join('')}</div></div>`;
  const $ = s => stage.querySelector(s);
  const cardEl = (k, where, idx) => `<div class="so-c ${k.up ? (RED[k.s] ? 'r' : '') : 'dn'}" data-w="${where}" data-i="${idx}" data-card="${k.up ? RANKS[k.r - 1] + k.s : ''}">${k.up ? `<span class="k">${RANKS[k.r - 1]}${suit(k.s)}</span><span class="m">${suit(k.s)}</span>` : ''}</div>`;
  function render() {
    const cw = $('#soT0').getBoundingClientRect().width || 80, ch = cw * 1.4;
    $('#soS').innerHTML = S.stock.length ? `<div class="so-c dn" style="top:0"></div>` : '<span>↻</span>';
    const wv = n3 ? S.waste.slice(-3) : S.waste.slice(-1);
    $('#soW').innerHTML = wv.map((k, j) => cardEl(k, 'w', S.waste.length - wv.length + j).replace('class="so-c', `style="left:${j * cw * .3}px" class="so-c`)).join('');
    S.f.forEach((f, i) => { $('#soF' + i).innerHTML = f.length ? cardEl(f[f.length - 1], 'f' + i, f.length - 1) : ''; });
    S.t.forEach((col, i) => { let y = 0; const upG = Math.max(ch * .3, Math.min(24, ch * .45)), nUp = col.filter(k => k.up).length, nDn = col.length - nUp, capH = Math.max(ch * 2.4, ch * 3.2 - 42),   /* fit3-20261108: long columns squeeze so the table never grows off screen */
      upS = nUp > 1 && nDn * ch * .12 + (nUp - 1) * upG + ch > capH ? Math.max(ch * .2, (capH - ch - nDn * ch * .12) / (nUp - 1)) : upG;
      $('#soT' + i).innerHTML = col.map((k, j) => { const h = cardEl(k, 't' + i, j).replace('class="so-c', `style="top:${y}px" class="so-c`); y += k.up ? upS : ch * .12; return h; }).join(''); $('#soT' + i).style.height = (y + ch) + 'px'; });
    $('#soM').textContent = moves; $('#soF').hidden = !(S.stock.length === 0 && S.waste.length === 0 && S.t.every(c => c.every(k => k.up))) || done;
  }
  const snap = () => { hist.push(JSON.stringify(S)); if (hist.length > 200) hist.shift(); };
  function pileOf(w) { return w === 'w' ? S.waste : w[0] === 'f' ? S.f[+w[1]] : S.t[+w[1]]; }
  function flipTops() { S.t.forEach(c => { if (c.length && !c[c.length - 1].up) c[c.length - 1].up = true; }); }
  function moveTo(w, i, dest) {   // dest 'f0'..'f3' or 't0'..'t6'
    const src = pileOf(w), cards = src.slice(i); if (!cards.length || !cards[0].up) return false; if (w === 'w' && i !== src.length - 1) return false;
    if (dest[0] === 'f') { if (cards.length !== 1 || !canFound(cards[0], S.f[+dest[1]])) return false; }
    else { if (dest === w || !canTab(cards[0], S.t[+dest[1]])) return false; }
    snap(); src.splice(i); pileOf(dest).push(...cards); flipTops(); moves++; render(); won(); return true;
  }
  function smart(w, i) {
    const src = pileOf(w), k = src[i]; if (!k || !k.up) return false;
    if (i === src.length - 1 && w[0] !== 'f') for (let f = 0; f < 4; f++) if (canFound(k, S.f[f])) return moveTo(w, i, 'f' + f);
    const order = [0, 1, 2, 3, 4, 5, 6].filter(c => 't' + c !== w).sort((a, b) => (S.t[b].length ? 1 : 0) - (S.t[a].length ? 1 : 0));
    for (const c of order) if (canTab(k, S.t[c]) && !(k.r === 13 && w[0] === 't' && i === 0)) return moveTo(w, i, 't' + c);
    return false;
  }
  function stock() { if (done) return; snap(); if (!S.stock.length) { if (!S.waste.length) { hist.pop(); return; } S.stock = S.waste.reverse().map(k => ({ ...k, up: false })); S.waste = []; } else { for (let j = 0; j < (n3 ? 3 : 1) && S.stock.length; j++) { const k = S.stock.pop(); k.up = true; S.waste.push(k); } } moves++; render(); }
  function won() { if (!done && S.f.every(f => f.length === 13)) { done = true; const s = Math.round((Date.now() - t0) / 1000); setTimeout(() => ctx.win({ score: moves, text: `All four foundations built in ${moves} moves (${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}).` }), 300); } }
  async function finish() { $('#soF').hidden = true; for (let guard = 0; guard < 60 && !done; guard++) { let moved = false; for (let c = 0; c < 7 && !moved; c++) { const col = S.t[c]; if (col.length) for (let f = 0; f < 4; f++) if (canFound(col[col.length - 1], S.f[f])) { moveTo('t' + c, col.length - 1, 'f' + f); moved = true; break; } } if (!moved) break; await new Promise(r => setTimeout(r, 60)); } }
  $('#soS').addEventListener('click', e => { if (e.detail === 0) stock(); });   // keyboard; touch and mouse are handled on pointerup below $('#soU').addEventListener('click', () => { if (done || !hist.length) return; S = JSON.parse(hist.pop()); moves++; render(); }); $('#soF').addEventListener('click', finish);
  // drag or tap
  let drag = null; const root = $('#so');
  let sd = null; const sp = $('#soS');   // the deck: act on lift, even if the finger slipped a little (iOS drops the click then)
  sp.addEventListener('pointerdown', e => { if (e.isPrimary !== false && !(e.button > 0)) sd = { x: e.clientX, y: e.clientY }; });
  sp.addEventListener('pointerup', e => { const s = sd; sd = null; if (s && Math.hypot(e.clientX - s.x, e.clientY - s.y) < 24) stock(); });
  sp.addEventListener('pointercancel', () => { sd = null; });
  const reset = d => d.els.forEach(el => { el.classList.remove('drag'); el.style.transform = ''; });
  // drop target from the finger's position: any spot in a column's lane (also below its last card), or on/near a foundation
  function dropAt(x, y) {
    for (let i = 0; i < 4; i++) { const r = $('#soF' + i).getBoundingClientRect(); if (x >= r.left - 6 && x <= r.right + 6 && y >= r.top - 10 && y <= r.bottom + 10) return 'f' + i; }
    const tr = $('#soT').getBoundingClientRect(); if (y < tr.top - 12) return null;
    let best = null, bd = 1e9; for (let i = 0; i < 7; i++) { const r = $('#soT' + i).getBoundingClientRect(), dx = x < r.left ? r.left - x : x > r.right ? x - r.right : 0; if (dx < bd) { bd = dx; best = 't' + i; } }
    return bd <= 6 ? best : null;
  }
  root.addEventListener('pointerdown', e => { if (e.isPrimary === false || e.button > 0) return; const c = e.target.closest('.so-c'); if (!c || !c.dataset.w || done) return; const w = c.dataset.w, i = +c.dataset.i; const src = pileOf(w); if (!src[i] || !src[i].up) return; if (w === 'w' && i !== src.length - 1) return;
    const els = w[0] === 't' ? [...$('#soT' + w[1]).children].slice(i) : [c]; drag = { w, i, els, x: e.clientX, y: e.clientY, moved: false }; root.setPointerCapture(e.pointerId); });
  root.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (!drag.moved && Math.hypot(dx, dy) < 8) return; drag.moved = true; drag.els.forEach(el => { el.classList.add('drag'); el.style.transform = `translate(${dx}px,${dy}px)`; }); });
  root.addEventListener('pointerup', e => { if (!drag) return; const d = drag; drag = null;
    if (!d.moved) { if (!smart(d.w, d.i)) { d.els[0].classList.add('sh'); setTimeout(() => d.els[0] && d.els[0].classList.remove('sh'), 260); } return; }
    const dest = dropAt(e.clientX, e.clientY); if (!(dest && moveTo(d.w, d.i, dest))) reset(d);
  });
  root.addEventListener('pointercancel', () => { if (drag) reset(drag); drag = null; });
  const ro = new ResizeObserver(() => render()); ro.observe(root);
  render(); ctx.status('Tap a card to move it to the best spot, or drag it. Tap the deck for new cards.');
  stage._sol = { get S() { return S; }, set S(v) { S = v; hist = []; moves = 0; render(); }, moveTo, stock, smart, finish };
  function __f3Run() { const so = stage.querySelector('#so'), c0 = stage.querySelector('#soT0'); so.style.removeProperty('--cw'); const nat = c0.getBoundingClientRect().width; if (!nat) return; const mn = Math.min(nat, 40);
    __f3Fit(stage, t => so.style.setProperty('--cw', (mn + t * (nat - mn)).toFixed(1) + 'px')); }
  const __f3off = __f3Attach(stage, __f3Run);   /* fit3-20261108 */
  return { destroy() { __f3off(); done = true; ro.disconnect(); } };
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

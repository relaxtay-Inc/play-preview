// Spider for Relaxtay Play: 1, 2 or 4 suits. 1- and 2-suit deals come from seeds our solver has won. Tap or drag runs, unlimited undo, hints.

const SUITS = 'shdc', RK = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const SP = [
  '<path d="M12 2C9 6 4 9 4 13.5 4 16 6 17.5 8.2 17.5c1.2 0 2.3-.5 3-1.3-.3 1.8-1 3.3-2.2 4.8h6c-1.2-1.5-1.9-3-2.2-4.8.7.8 1.8 1.3 3 1.3 2.2 0 4.2-1.5 4.2-4C20 9 15 6 12 2z"/>',
  '<path d="M12 21C5 15.5 2.5 12 2.5 8.5 2.5 5.5 4.8 3.5 7.5 3.5c2 0 3.6 1.2 4.5 2.8.9-1.6 2.5-2.8 4.5-2.8 2.7 0 5 2 5 5 0 3.5-2.5 7-9.5 12.5z"/>',
  '<path d="M12 2l7.5 10L12 22 4.5 12z"/>',
  '<path d="M12 2.5a4.3 4.3 0 0 0-3.9 6.1A4.3 4.3 0 1 0 10 16.4c-.4 1.8-1.1 3.2-2.3 4.6h8.6c-1.2-1.4-1.9-2.8-2.3-4.6a4.3 4.3 0 1 0 1.9-7.8A4.3 4.3 0 0 0 12 2.5z"/>'];
const sv = s => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${SP[s]}</svg>`;
export const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const shuffle = (d, r) => { for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } return d; };
const R = c => c % 13 + 1, SU = c => (c / 13 | 0) % 4, RED = c => SU(c) === 1 || SU(c) === 2;
const pickSeed = (list, key) => { const k = 'rp:seed:' + key, n = (+localStorage.getItem(k) || Math.floor(Math.random() * list.length)) + 1; localStorage.setItem(k, n % list.length); return list[n % list.length]; };
const cardH = (c, x, y, up, a = '', cl = '', st = '') => `<div class="sp-c${up ? (RED(c) ? ' r' : '') : ' dn'}${cl}" style="left:${x}px;top:${y}px;${st}" ${a} ${up ? `aria-label="${RK[c % 13]}${SUITS[SU(c)]}"` : ''}>${up ? `<span class="k">${RK[c % 13]}${sv(SU(c))}</span><span class="m">${sv(SU(c))}</span>` : ''}</div>`;
const CSS = `.sp-b{position:relative;margin:0 auto;background:url(/play-preview/img/logo-white.png) right 14px bottom 12px/88px auto no-repeat,radial-gradient(120% 100% at 50% 0%,#0f8a97,#015a64);border-radius:22px;user-select:none;-webkit-user-select:none;touch-action:none;overflow:hidden}
@media (max-width:760px){.sp-b{margin:0 -12px;border-radius:16px}}
.sp-c{position:absolute;width:var(--cw);height:var(--ch);border-radius:calc(var(--cw)*.1);background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);color:#1b2427;cursor:pointer;transition:box-shadow .15s}
.sp-c.r{color:#017785}
.sp-c .k{position:absolute;left:6%;top:3%;font-weight:800;font-size:max(11px,calc(var(--cw)*.28));line-height:1.05;display:flex;align-items:center;letter-spacing:-.05em;white-space:nowrap}
.sp-c .k svg{width:max(8px,calc(var(--cw)*.21));height:max(8px,calc(var(--cw)*.21));margin-left:1px;flex:none}
.sp-c .m{position:absolute;right:8%;bottom:7%;width:46%;height:46%;display:flex}.sp-c .m svg{width:100%;height:100%}
.sp-c.dn{background:#0d1517;box-shadow:inset 0 0 0 max(2px,calc(var(--cw)*.04)) #017785,0 1px 3px rgba(0,0,0,.35);cursor:default;overflow:hidden}.sp-c.dn::after{content:"";position:absolute;left:50%;top:50%;width:calc(var(--cw) * 1.12);height:calc(var(--cw) * .3);transform:translate(-50%,-50%) rotate(-90deg);background:url(/play-preview/img/logo-light.png) center/contain no-repeat;pointer-events:none}
.sp-c.sel{box-shadow:0 0 0 3px #fff,0 0 0 5px #0d1517,0 4px 12px rgba(0,0,0,.35)}
.sp-c.hint{animation:sphi .5s 3 alternate}@keyframes sphi{to{box-shadow:0 0 0 4px #fff,0 0 18px #fff}}
.sp-c.dim{filter:brightness(.82)}
.sp-c.drag{z-index:500;box-shadow:0 10px 24px rgba(0,0,0,.35);transition:none}
.sp-c.sh{animation:spsh .25s}@keyframes spsh{25%{translate:-5px 0}75%{translate:5px 0}}
.sp-s{position:absolute;border-radius:calc(var(--cw)*.1);box-shadow:inset 0 0 0 2px rgba(255,255,255,.28);display:grid;place-items:center;color:rgba(255,255,255,.45);font-weight:800;font-size:calc(var(--cw)*.3)}
.sp-s svg{width:40%;height:40%}
.sp-bar{display:flex;gap:8px;align-items:center;margin:0 0 10px;flex-wrap:wrap}.sp-bar .st{font-weight:700;color:var(--muted);font-size:14px}.sp-bar b{color:var(--brand-dd)}`;
function dnd(root, H) {
  let d = null;
  const pt = e => { const r = root.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  root.addEventListener('pointerdown', e => { if (e.isPrimary === false || e.button > 0) return; const el = e.target.closest('[data-p]'); if (!el) return; const p = el.dataset.p, i = +el.dataset.i; const els = H.pick ? H.pick(p, i) : null;
    d = { p, i, el, els, x: e.clientX, y: e.clientY, moved: false }; try { root.setPointerCapture(e.pointerId); } catch (_) { } });
  root.addEventListener('pointermove', e => { if (!d || !d.els) return; const dx = e.clientX - d.x, dy = e.clientY - d.y; if (!d.moved && Math.hypot(dx, dy) < 8) return; d.moved = true; d.els.forEach(el => { el.classList.add('drag'); el.style.transform = `translate(${dx}px,${dy}px)`; }); });
  const up = e => { if (!d) return; const q = d; d = null;
    if (!q.moved) { if (!H.tap(q.p, q.i) && q.el.classList.contains('sp-c')) { q.el.classList.add('sh'); setTimeout(() => q.el.classList.remove('sh'), 260); } return; }
    const [x, y] = pt(e); if (!H.drop(q.p, q.i, x, y)) q.els.forEach(el => { el.classList.remove('drag'); el.style.transform = ''; }); };
  root.addEventListener('pointerup', up); root.addEventListener('pointercancel', () => { if (d && d.els) d.els.forEach(el => { el.classList.remove('drag'); el.style.transform = ''; }); d = null; });
}
const hitSlot = (slots, x, y) => slots.find(s => x >= s.x - 4 && x <= s.x + s.w + 4 && y >= s.y - 4 && y <= s.y + s.h + 4);
const availH = el => { const r = el.getBoundingClientRect(); return Math.max(360, (window.innerHeight || 800) - Math.max(0, r.top + (window.scrollY || 0)) - 12 - ((window.innerWidth || 999) <= 760 ? 84 : 0)); };

export function deal(seed, v) {
  const ns = v.suits || 1, d = []; for (let k = 0; k < 8; k++) { const s = ns === 1 ? 0 : ns === 2 ? (k % 2 ? 1 : 0) : k % 4; for (let r = 0; r < 13; r++) d.push(s * 13 + r); }
  shuffle(d, rng(seed)); const t = Array.from({ length: 10 }, (_, j) => d.splice(0, j < 4 ? 6 : 5)), dn = t.map(c => c.length - 1);
  return { t, dn, stock: d, done: [] };
}
const clone = S => ({ t: S.t.map(c => c.slice()), dn: S.dn.slice(), stock: S.stock.slice(), done: S.done.slice() });
const nat = (a, b) => SU(a) === SU(b) && R(a) === R(b) + 1;   // b sits on a in sequence
export const runStart = (S, j) => { const c = S.t[j]; if (!c.length) return 0; let i = c.length - 1; while (i > S.dn[j] && nat(c[i - 1], c[i])) i--; return i; };
function settle(S, j) { const c = S.t[j];
  if (c.length >= 13 && R(c[c.length - 1]) === 1) { const k = c.length - 13; let ok = k >= S.dn[j]; for (let i = k + 1; ok && i < c.length; i++) ok = nat(c[i - 1], c[i]); if (ok && R(c[k]) === 13) { S.done.push(SU(c[k])); c.length = k; } }
  if (c.length && S.dn[j] >= c.length) S.dn[j] = c.length - 1; if (!c.length) S.dn[j] = 0; }
export const canDeal = S => S.stock.length > 0 && S.t.every(c => c.length);
export function apply(S, m) {   // m: ['d'] deal, or [from, i, to]
  if (m[0] === 'd') { if (!canDeal(S)) return false; for (let j = 0; j < 10; j++) S.t[j].push(S.stock.pop()); for (let j = 0; j < 10; j++) settle(S, j); return true; }
  const [a, i, b] = m, A = S.t[a], B = S.t[b]; if (a === b || i < S.dn[a] || i >= A.length || i < runStart(S, a)) return false;
  if (B.length && R(B[B.length - 1]) !== R(A[i]) + 1) return false; B.push(...A.splice(i)); settle(S, a); settle(S, b); return true;
}
export const won = S => S.done.length === 8;
export function legal(S, prune) { const out = [], empty = S.t.findIndex(c => !c.length);
  for (let a = 0; a < 10; a++) { const A = S.t[a]; if (!A.length) continue; const m0 = runStart(S, a);
    for (let i = m0; i < A.length; i++) { const c = A[i], par = i > S.dn[a] ? A[i - 1] : -1, parFits = par >= 0 && R(par) === R(c) + 1;
      for (let b = 0; b < 10; b++) { if (b === a) continue; const B = S.t[b];
        if (!B.length) { if (b !== empty || i === 0 || (prune && parFits)) continue; if (prune && i > m0) continue; }
        else { const top = B[B.length - 1]; if (R(top) !== R(c) + 1) continue; if (prune && parFits && SU(top) !== SU(c)) continue; if (prune && i > m0 && SU(top) !== SU(c)) continue; }
        out.push([a, i, b]); } } }
  if (canDeal(S)) out.push(['d']); return out; }
const key = S => S.t.map((c, j) => S.dn[j] + ':' + String.fromCharCode(...c.map(x => x + 40))).sort().join('|') + '#' + S.stock.length;
function score(S) { let h = S.stock.length * 1.2 + (8 - S.done.length) * 20;
  for (let j = 0; j < 10; j++) { const c = S.t[j]; h += S.dn[j] * 4; if (!c.length) h -= 6; for (let i = S.dn[j] + 1; i < c.length; i++) if (!nat(c[i - 1], c[i])) h += R(c[i - 1]) === R(c[i]) + 1 ? 1 : 3; } return h; }
export function solve(S0, limit = 150000) {
  const st = [clone(S0)], par = [-1], mv = [null], seen = new Set([key(S0)]), heap = [[score(S0), 0]];
  const push = x => { heap.push(x); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const top = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { let a = 2 * i + 1, b = a + 1, m = i; if (a < heap.length && heap[a][0] < heap[m][0]) m = a; if (b < heap.length && heap[b][0] < heap[m][0]) m = b; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
  while (heap.length && st.length < limit) { const [, id] = pop(), S = st[id];
    if (won(S)) { const path = []; for (let k = id; par[k] >= 0; k = par[k]) path.push(mv[k]); return path.reverse(); }
    for (const m of legal(S, true)) { const T = clone(S); if (!apply(T, m)) continue; const k = key(T); if (seen.has(k)) continue; seen.add(k); st.push(T); par.push(id); mv.push(m); push([score(T) + st.length * 1e-7, st.length - 1]); } }
  return null;
}
const SEEDS = Object.fromEntries(Object.entries({s1:'1 3 4 5 6 7 8 9 a c e f 10 11 12 13 14 15 16 17 18 19 1a 1b 1c 1d 1e 1f 20 22 23 25 26 27 28 29 2a 2b 2c 2d 2f 30 31 32 33 34 35 36 37 38 39 3a 3b 3c 3d 3e 3f 41 42 43 44 45 46 48 49 4a 4b 4c 4f 50 51 52 53 54 55 56 57 58 59 5a 5b 5c 5d 5e 5f 60 61 62 63 64 65 66 67 68 6a 6b 6c 6d 6e 6f 70 71 73 74 75 76 77 78 79 7a 7b 7c 7d 7e 7f 80 81 83 84 86 87 88 8a 8b'}).map(([k, s]) => [k, s.split(' ').map(x => parseInt(x, 16))]));

export function mount(stage, ctx) {
  const v = ctx.variant, ns = v.suits || 1, list = SEEDS[v.id];
  let seed = list && list.length ? pickSeed(list, 'spider:' + v.id) : 1 + Math.floor(Math.random() * 1e6), S = deal(seed, v), hist = [], moves = 0, done = false, sure = false, L = null; const t0 = Date.now();
  stage.innerHTML = `<style>${CSS}.sp-n{position:absolute;color:#fff;font-weight:800;font-size:13px;text-shadow:0 1px 2px rgba(0,0,0,.4);pointer-events:none}</style><div class="sp-bar"><button class="btn sm line" id="spU">Undo</button><button class="btn sm ghost" id="spH">Hint</button><button class="btn sm line" id="spG">Give up</button><span class="st">Moves <b id="spM">0</b> · Runs <b id="spR">0</b>/8 · ${ns === 1 ? '1 suit' : ns + ' suits'}</span></div><div class="sp-b" id="spB"></div>`;
  const $ = s => stage.querySelector(s), B = $('#spB');
  function geo() {
    const W = B.clientWidth, ph = W < 600, pad = ph ? 6 : 14, gap = ph ? 3 : 10, H = availH(B);
    const cw = Math.floor(Math.min(96, (W - 2 * pad - 9 * gap) / 10, H / 1.4 / 4.6)), ch = Math.round(cw * 1.4), x0 = Math.round((W - 10 * cw - 9 * gap) / 2), slots = [];
    for (let j = 0; j < 10; j++) slots.push({ id: 'k' + j, x: x0 + j * (cw + gap), y: pad, w: cw, h: ch });
    const y0 = pad + ch + (ph ? 10 : 16); for (let j = 0; j < 10; j++) slots.push({ id: 't' + j, x: x0 + j * (cw + gap), y: y0, w: cw, h: 9999 });
    return { W, H, pad, cw, ch, slots };
  }
  function render() {
    if (!B.clientWidth) return; L = geo(); const { cw, ch, slots, H, pad } = L; let h = '', maxY = 0;
    B.style.setProperty('--cw', cw + 'px'); B.style.setProperty('--ch', ch + 'px');
    for (let j = 0; j < 8; j++) { const s = slots[j]; h += S.done[j] !== undefined ? cardH(S.done[j] * 13 + 12, s.x, s.y, 1) : `<div class="sp-s" style="left:${s.x}px;top:${s.y}px;width:${cw}px;height:${ch}px"></div>`; }
    const st = slots[9], nd = S.stock.length / 10;
    if (nd) { for (let k = 0; k < nd; k++) h += cardH(0, st.x - k * Math.max(3, cw * .08), st.y, 0, `data-p="stock" data-i="0"`); h += `<span class="sp-n" style="left:${st.x + 6}px;top:${st.y + ch - 20}px">${nd}</span>`; }
    else h += `<div class="sp-s" style="left:${st.x}px;top:${st.y}px;width:${cw}px;height:${ch}px" data-p="stock" data-i="-1">✓</div>`;
    S.t.forEach((col, j) => { const s = slots[10 + j], nup = col.length - S.dn[j], dOff = ch * .1, room = H - s.y - ch - pad - S.dn[j] * dOff;
      const uOff = nup > 1 ? Math.min(Math.max(ch * .33, Math.min(22, ch * .5)), Math.max(ch * .2, room / (nup - 1))) : 0; let y = s.y;
      h += `<div class="sp-s" style="left:${s.x}px;top:${s.y}px;width:${cw}px;height:${ch}px" data-p="t${j}" data-i="-1"></div>`;
      col.forEach((c, k) => { const up = k >= S.dn[j]; h += cardH(c, s.x, y, up, `data-p="t${j}" data-i="${k}"`); maxY = Math.max(maxY, y + ch); y += up ? uOff : dOff; }); });
    B.innerHTML = h; B.style.height = Math.max(H, maxY + pad) + 'px'; $('#spM').textContent = moves; $('#spR').textContent = S.done.length;
  }
  const els = (p, i) => [...B.querySelectorAll(`.sp-c[data-p="${p}"]`)].filter(e => +e.dataset.i >= i);
  function go(m) { if (done) return false; const snap = JSON.stringify(S), r0 = S.done.length; if (!apply(S, m)) return false; hist.push(snap); moves++; render(); check(S.done.length > r0); return true; }
  function check(run) {
    if (won(S)) { done = true; const s = Math.round((Date.now() - t0) / 1000), sc = Math.max(0, 500 - moves + 100 * 8); ctx.status('All eight runs complete!'); setTimeout(() => ctx.win({ score: sc, text: `All 8 runs built in ${moves} moves (${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}). Score ${sc}.` }), 350); return; }
    const any = legal(S, false).length; const tag = list && list.length ? `Deal #${seed} · ` : '';
    ctx.status(run ? 'A full King-to-Ace run! Cleared.' : !any ? (S.stock.length ? 'Fill every empty column, then tap the deck.' : 'No moves left. Tap Undo, or Give up.') : `${tag}Build King down to Ace in one suit to clear a run. Tap the deck for more cards.`);
  }
  function rank(m) { if (m[0] === 'd') return -1; const [a, i, b] = m, A = S.t[a], B2 = S.t[b], c = A[i]; let s = 0;
    if (B2.length) { s += SU(B2[B2.length - 1]) === SU(c) ? 30 : 10; } else s += 2;
    if (i === S.dn[a] && i > 0) s += 25; if (i === 0 && B2.length) s += 15;
    if (i > S.dn[a] && R(A[i - 1]) === R(c) + 1) s -= SU(A[i - 1]) === SU(c) ? 60 : 12; return s; }
  function smart(j, i) { const ms = legal(S, false).filter(m => m[0] === j && m[1] === i).sort((a, b) => rank(b) - rank(a)); return ms.length ? go(ms[0]) : false; }
  dnd(B, {
    pick: (p, i) => { if (done || p[0] !== 't' || i < 0) return null; const j = +p.slice(1); return i >= S.dn[j] && i >= runStart(S, j) ? els(p, i) : null; },
    tap: (p, i) => { if (p === 'stock') { if (!go(['d'])) { if (S.stock.length) ctx.status('Fill every empty column before dealing.'); return false; } return true; } return p[0] === 't' && i >= 0 && smart(+p.slice(1), i); },
    drop: (p, i, x, y) => { const s = hitSlot(L.slots, x, y); return !!s && s.id[0] === 't' && go([+p.slice(1), i, +s.id.slice(1)]); },
  });
  $('#spU').onclick = () => { if (done || !hist.length) return; S = JSON.parse(hist.pop()); moves++; render(); check(); };
  $('#spG').onclick = () => { if (done) return; if (!sure) { sure = true; $('#spG').textContent = 'Sure? Give up'; setTimeout(() => { sure = false; $('#spG').textContent = 'Give up'; }, 2500); return; } done = true; ctx.lose({ title: 'Game over', text: `You built ${S.done.length} of 8 runs. Try another deal!` }); };
  $('#spH').onclick = () => { if (done) return; const ms = legal(S, false).filter(m => m[0] !== 'd' && rank(m) > 0).sort((a, b) => rank(b) - rank(a));
    if (!ms.length) { ctx.status(S.stock.length ? 'Hint: deal a new row from the deck.' : 'No useful moves. Try Undo.'); const e = B.querySelector('.sp-c[data-p="stock"]'); if (e && canDeal(S)) e.classList.add('hint'); return; }
    const [a, i, b] = ms[0], c = S.t[a][i]; els('t' + a, i).forEach(e => e.classList.add('hint')); const T = S.t[b];
    ctx.status(`Hint: move the ${RK[c % 13]}${'♠♥♦♣'[SU(c)]} ${T.length ? 'onto the ' + RK[T[T.length - 1] % 13] + '♠♥♦♣'[SU(T[T.length - 1])] : 'to the empty column'}.`); };
  let lw = 0; const ro = new ResizeObserver(() => requestAnimationFrame(() => { if (B.clientWidth && B.clientWidth !== lw) { lw = B.clientWidth; render(); } })); ro.observe(B);
  render(); check();
  stage._spider = { get S() { return S; }, get seed() { return seed; }, solve, apply, legal, go, center(p, i, ns) { const e = p === 'stock' ? [...B.querySelectorAll('[data-p="stock"]')].pop() : i >= 0 ? els(p, i)[0] : B.querySelector(`.sp-s[data-p="${p}"]`); if (!ns) e.scrollIntoView({ block: 'nearest' }); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + Math.min(r.height / 2, 10)]; } };
  return { destroy() { done = true; ro.disconnect(); } };
}

// Pyramid for Relaxtay Play: pair open cards that add up to 13. Every deal comes from a seed our solver has cleared.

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
const cardH = (c, x, y, up, a = '', cl = '', st = '') => `<div class="py-c${up ? (RED(c) ? ' r' : '') : ' dn'}${cl}" style="left:${x}px;top:${y}px;${st}" ${a} ${up ? `aria-label="${RK[c % 13]}${SUITS[SU(c)]}"` : ''}>${up ? `<span class="k">${RK[c % 13]}${sv(SU(c))}</span><span class="m">${sv(SU(c))}</span>` : ''}</div>`;
const CSS = `.py-b{position:relative;margin:0 auto;background:url(/play-preview/img/logo-white.png) right 14px bottom 12px/88px auto no-repeat,radial-gradient(120% 100% at 50% 0%,#0f8a97,#015a64);border-radius:22px;user-select:none;-webkit-user-select:none;touch-action:none;overflow:hidden}
@media (max-width:760px){.py-b{margin:0 -12px;border-radius:16px}}
.py-c{position:absolute;width:var(--cw);height:var(--ch);border-radius:calc(var(--cw)*.1);background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);color:#1b2427;cursor:pointer;transition:box-shadow .15s}
.py-c.r{color:#017785}
.py-c .k{position:absolute;left:6%;top:3%;font-weight:800;font-size:max(11px,calc(var(--cw)*.28));line-height:1.05;display:flex;align-items:center;letter-spacing:-.05em;white-space:nowrap}
.py-c .k svg{width:max(8px,calc(var(--cw)*.21));height:max(8px,calc(var(--cw)*.21));margin-left:1px;flex:none}
.py-c .m{position:absolute;right:8%;bottom:7%;width:46%;height:46%;display:flex}.py-c .m svg{width:100%;height:100%}
.py-c.dn{background:#0d1517;box-shadow:inset 0 0 0 max(2px,calc(var(--cw)*.04)) #017785,0 1px 3px rgba(0,0,0,.35);cursor:default;overflow:hidden}.py-c.dn::after{content:"";position:absolute;left:50%;top:50%;width:calc(var(--cw) * 1.12);height:calc(var(--cw) * .3);transform:translate(-50%,-50%) rotate(-90deg);background:url(/play-preview/img/logo-light.png) center/contain no-repeat;pointer-events:none}
.py-c.sel{box-shadow:0 0 0 3px #fff,0 0 0 5px #0d1517,0 4px 12px rgba(0,0,0,.35)}
.py-c.hint{animation:pyhi .5s 3 alternate}@keyframes pyhi{to{box-shadow:0 0 0 4px #fff,0 0 18px #fff}}
.py-c.dim{filter:brightness(.82)}
.py-c.drag{z-index:500;box-shadow:0 10px 24px rgba(0,0,0,.35);transition:none}
.py-c.sh{animation:pysh .25s}@keyframes pysh{25%{translate:-5px 0}75%{translate:5px 0}}
.py-s{position:absolute;border-radius:calc(var(--cw)*.1);box-shadow:inset 0 0 0 2px rgba(255,255,255,.28);display:grid;place-items:center;color:rgba(255,255,255,.45);font-weight:800;font-size:calc(var(--cw)*.3)}
.py-s svg{width:40%;height:40%}
.py-bar{display:flex;gap:8px;align-items:center;margin:0 0 10px;flex-wrap:wrap}.py-bar .st{font-weight:700;color:var(--muted);font-size:14px}.py-bar b{color:var(--brand-dd)}`;
function dnd(root, H) {
  let d = null;
  const pt = e => { const r = root.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  root.addEventListener('pointerdown', e => { if (e.isPrimary === false || e.button > 0) return; const el = e.target.closest('[data-p]'); if (!el) return; const p = el.dataset.p, i = +el.dataset.i; const els = H.pick ? H.pick(p, i) : null;
    d = { p, i, el, els, x: e.clientX, y: e.clientY, moved: false }; try { root.setPointerCapture(e.pointerId); } catch (_) { } });
  root.addEventListener('pointermove', e => { if (!d || !d.els) return; const dx = e.clientX - d.x, dy = e.clientY - d.y; if (!d.moved && Math.hypot(dx, dy) < 8) return; d.moved = true; d.els.forEach(el => { el.classList.add('drag'); el.style.transform = `translate(${dx}px,${dy}px)`; }); });
  const up = e => { if (!d) return; const q = d; d = null;
    if (!q.moved) { if (!H.tap(q.p, q.i) && q.el.classList.contains('py-c')) { q.el.classList.add('sh'); setTimeout(() => q.el.classList.remove('sh'), 260); } return; }
    const [x, y] = pt(e); if (!H.drop(q.p, q.i, x, y)) q.els.forEach(el => { el.classList.remove('drag'); el.style.transform = ''; }); };
  root.addEventListener('pointerup', up); root.addEventListener('pointercancel', () => { if (d && d.els) d.els.forEach(el => { el.classList.remove('drag'); el.style.transform = ''; }); d = null; });
}
const hitSlot = (slots, x, y) => slots.find(s => x >= s.x - 4 && x <= s.x + s.w + 4 && y >= s.y - 4 && y <= s.y + s.h + 4);
const availH = el => { const r = el.getBoundingClientRect(); return Math.max(360, (window.innerHeight || 800) - Math.max(0, r.top + (window.scrollY || 0)) - 12 - ((window.innerWidth || 999) <= 760 ? 84 : 0)); };

// pyramid: 28 cards, row r has r+1 cards; index of (r,k) = r*(r+1)/2+k; covered by (r+1,k) and (r+1,k+1)
const PI = (r, k) => r * (r + 1) / 2 + k, ROW = []; for (let r = 0; r < 7; r++) for (let k = 0; k <= r; k++) ROW.push([r, k]);
export function deal(seed) { const d = []; for (let c = 0; c < 52; c++) d.push(c); shuffle(d, rng(seed)); return { p: d.slice(0, 28), gone: 0, deck: d.slice(28), used: 0, ptr: 0, pass: 1 }; }
export const free = (S, i) => { if (S.gone & (1 << i)) return false; const [r, k] = ROW[i]; return r === 6 || ((S.gone >> PI(r + 1, k)) & 1 && (S.gone >> PI(r + 1, k + 1)) & 1); };
export const waste = S => { const w = []; for (let j = 0; j < S.ptr; j++) if (!(S.used & (1 << j))) w.push(j); return w; };   // deck indices, top last
export const stockLeft = S => { let n = 0; for (let j = S.ptr; j < 24; j++) if (!(S.used & (1 << j))) n++; return n; };
export const won = S => S.gone === (1 << 28) - 1;
// a "ref" is 'p<i>' (pyramid) or 'w<j>' (deck index j, must be one of the top two of the waste)
export function avail(S) { const a = []; for (let i = 0; i < 28; i++) if (free(S, i)) a.push('p' + i); const w = waste(S); w.slice(-2).forEach(j => a.push('w' + j)); return a; }
const cardOf = (S, ref) => ref[0] === 'p' ? S.p[+ref.slice(1)] : S.deck[+ref.slice(1)];
function take(S, ref) { if (ref[0] === 'p') S.gone |= 1 << +ref.slice(1); else S.used |= 1 << +ref.slice(1); }
export function apply(S, m) {   // ['draw'] | ['pair', a, b] | ['king', a]
  if (m[0] === 'draw') { if (stockLeft(S)) { while (S.used & (1 << S.ptr)) S.ptr++; S.ptr++; return true; } if (S.pass < S.passes) { S.pass++; S.ptr = 0; return true; } return false; }
  const av = avail(S); if (!m.slice(1).every(r => av.includes(r))) return false;
  if (m[0] === 'king') { if (R(cardOf(S, m[1])) !== 13) return false; take(S, m[1]); return true; }
  if (m[1] === m[2] || R(cardOf(S, m[1])) + R(cardOf(S, m[2])) !== 13) return false;
  // two waste cards: only the top two, both fine
  take(S, m[1]); take(S, m[2]); return true;
}
export function legal(S) { const av = avail(S), out = [];
  for (let x = 0; x < av.length; x++) { const c = cardOf(S, av[x]); if (R(c) === 13) out.push(['king', av[x]]);
    for (let y = x + 1; y < av.length; y++) if (R(c) + R(cardOf(S, av[y])) === 13) out.push(['pair', av[x], av[y]]); }
  const k = out.find(m => m[0] === 'king'); if (k) return [k];
  if (stockLeft(S) || S.pass < S.passes) out.push(['draw']); return out; }
export function solve(S0, limit = 400000) { const seen = new Set(); let n = 0; const path = [];
  const rec = S => { if (won(S)) return true; if (++n > limit) return false; const k = S.gone + ',' + S.used + ',' + S.ptr + ',' + S.pass; if (seen.has(k)) return false; seen.add(k);
    for (const m of legal(S)) { const T = { ...S }; if (!apply(T, m)) continue; path.push(m); if (rec(T)) return true; path.pop(); } return false; };
  return rec({ ...S0 }) ? path : null; }
const SEEDS = Object.fromEntries(Object.entries({classic:'1 e 15 18 1b 1c 20 29 2a 2f 30 33 34 36 37 38 3d 3e 44 47 49 4c 4f 56 57 5d 5e 64 65 6c 74 7d 82 83 84 85 86 87 8b 8c 8d 8e 93 94 96 98 9b a0 a1 a2 a4 a8 aa ac ae b0 b9 c4 d2 d7 d8 d9 da dd df e5 e8 f6 f9 fe ff 102 105 106 109 10a 10c 10e 110 115 116 119 11a 11c 124 125 126 128 12b 12f 132 133 135 139 13f 140 144 14a 14b 14c 155 157 159 15a 15c 15d 160 163 169 16d 170 177 179 17f 189 18a 18d 18e 190 195 197 19b 1a0 1a1 1a6 1a9 1ad 1b0 1ba 1bc 1c3 1c4 1c5 1cb 1cc 1cf 1d2 1d3 1d5 1d7 1d9 1db 1df 1e5 1ee 1f1 1f6 1f7 1f8 1f9 1fc 206 20d 214 217 21b 21d 21e 221 227 228 22a 22c 235 238 239 23b 23e 241 242 247 24c 260 262 266 267 26c 270 274 276 279 27e 281 282 286 28a 290 291 295 296 298 299 29a 29b 29e 2a1 2aa 2ae 2b6 2b9 2c4 2c5 2ca 2d4 2d5 2d6 2d8 2dd 2df 2e0 2e1 2e4 2e8 2e9 2f8 2fa 2fb 2ff 30a 30c 30e 314 31a 31b 31d 321 322 32d 32f 334 336 33b 33e 340 347 348 34c 34d 353 355 356 358 359 35b 364 366 368 36f 378 37d 37f 380 382 383 385 387 388 38a 38b 38e 397 398 39a 39d 39f 3a3 3ac 3ad 3ae 3b0 3b1 3b2 3b5 3b9 3be 3c1 3c5 3c8 3d1 3d3 3d4 3e1 3e7 3eb 3ed 3f5 3fa 3fc 401 408 409 40a 410 419 41c 420 426 42b 42e 431 433 43c 43d 444 445 446 448 44c 44d 451 458 45c 45e 467 470 475 47a 47c 481 488 48b 48e 494 496 497 49d 49e 4a0 4a3 4a6 4a7 4a8 4ab',relaxed:'1 3 6 7 8 c d e f 10 14 15 1b 1c 1d 21 22 23 24 25 27 29 2a 2b 2f 30 33 34 35 36 37 38 3b 3d 3e 43 45 46 47 48 49 4a 4c 4d 4e 4f 51 52 53 54 56 57 59 5b 5d 5e 64 65 66 67 68 6a 6c 6e 72 74 75 7c 7d 81 83 84 85 86 87 8a 8b 8c 8e 8f 91 93 94 95 96 98 9a 9b 9c a0 a1 a2 a4 a8 a9 aa ab ac ae b0 b1 b4 ba bb bd bf c2 c3 c4 c7 c8 c9 cb d0 d1 d2 d3 d5 d8 d9 da db dd de df e1 e3 e4 e5 e6 e8 e9 ea ed f2 f3 f4 f5 f6 f8 f9 fb fc fd fe ff 100 101 102 103 105 106 107 109 10a 10b 10c 10e 10f 110 111 114 115 116 119 11a 11b 11c 11e 11f 121 122 123 124 125 126 128 12a 12b 12d 12f 130 131 132 133 135 139 13f 140 141 149 14a 14b 14c 14e 14f 150 151 154 155 156 157 158 159 15b 15c 15d 15e 15f 160 162 163 165 167 168 169 16a 16b 16d 170 171 175 176 177 179 17a 17c 17f 180 181 182 185 186 187 189 18a 18b 18d 18e'}).map(([k, s]) => [k, s.split(' ').map(x => parseInt(x, 16))]));

export function mount(stage, ctx) {
  const v = ctx.variant, passes = v.passes || 1, list = SEEDS[v.id] || SEEDS.classic;
  let seed = pickSeed(list, 'pyramid:' + v.id), S = Object.assign(deal(seed), { passes }), hist = [], sel = null, moves = 0, pairs = 0, done = false, sure = false, L = null; const t0 = Date.now();
  stage.innerHTML = `<style>${CSS}.py-c.dim .m{display:none}.py-n{position:absolute;color:#fff;font-weight:800;font-size:13px;text-align:center;pointer-events:none;text-shadow:0 1px 2px rgba(0,0,0,.4)}</style><div class="py-bar"><button class="btn sm line" id="pyU">Undo</button><button class="btn sm ghost" id="pyH">Hint</button><button class="btn sm line" id="pyG">Give up</button><span class="st">Pyramid <b id="pyL">28</b> left · Pass <b id="pyP">1</b>/${passes}</span></div><div class="py-b" id="pyB"></div>`;
  const $ = s => stage.querySelector(s), B = $('#pyB');
  function geo() {
    const W = B.clientWidth, big = W >= 700, pad = big ? 16 : 8, gap = big ? 10 : 4, H = availH(B);
    // Deck beside the pyramid (wide) or below it, whichever gives bigger cards (iPad portrait: below).
    const fit = side => Math.floor(Math.min(92, (W - 2 * pad - 6 * gap - (side ? 2 * 1.5 * 92 : 0)) / 7, (H - 2 * pad) / 1.4 / (side ? 4.45 : 5.4)));
    const wide = big && fit(true) >= fit(false), cw = fit(wide), ch = Math.round(cw * 1.4), step = ch * .5;
    const px = Math.round(W / 2 - cw / 2), pos = []; for (let r = 0; r < 7; r++) for (let k = 0; k <= r; k++) pos.push([px + (k - r / 2) * (cw + gap), pad + r * step]);
    const by = wide ? pad : pad + 6 * step + ch + 14, sx = wide ? pad : Math.round(W / 2 - 1.5 * cw - gap * 3), wx = wide ? W - pad - 2 * cw - gap : sx + cw + gap * 6;
    return { W, H, pad, cw, ch, pos, st: [sx, by], w: [wx, by], h: Math.max(wide ? 0 : by + ch + pad + 22, pad + 6 * step + ch + pad + 22) };
  }
  const nm = c => RK[c % 13] + '♠♥♦♣'[SU(c)];
  function render() {
    if (!B.clientWidth) return; L = geo(); const { cw, ch, pos, st, w } = L; let h = '';
    B.style.setProperty('--cw', cw + 'px'); B.style.setProperty('--ch', ch + 'px'); const av = avail(S);
    for (let i = 0; i < 28; i++) if (!(S.gone & (1 << i))) { const f = free(S, i); h += cardH(S.p[i], pos[i][0], pos[i][1], 1, `data-p="p" data-i="${i}"`, (sel === 'p' + i ? ' sel' : '') + (f ? '' : ' dim')); }
    const sl = stockLeft(S); h += sl ? cardH(0, st[0], st[1], 0, `data-p="stock" data-i="0"`) : `<div class="py-s" style="left:${st[0]}px;top:${st[1]}px;width:${cw}px;height:${ch}px" data-p="stock" data-i="-1">${S.pass < passes ? '↻' : '·'}</div>`;
    h += `<span class="py-n" style="left:${st[0]}px;width:${cw}px;top:${st[1] + ch + 3}px">${sl ? sl + ' left' : S.pass < passes ? 'Again' : 'Empty'}</span>`;
    const wa = waste(S); h += `<div class="py-s" style="left:${w[0]}px;top:${w[1]}px;width:${cw}px;height:${ch}px"></div><div class="py-s" style="left:${w[0] + cw + L.pad}px;top:${w[1]}px;width:${cw}px;height:${ch}px"></div>`;
    wa.slice(-2).forEach((j, k, a) => { h += cardH(S.deck[j], w[0] + (a.length === 2 ? k : 1) * (cw + L.pad), w[1], 1, `data-p="w" data-i="${j}"`, sel === 'w' + j ? ' sel' : ''); });
    B.innerHTML = h; B.style.height = L.h + 'px'; let left = 0; for (let i = 0; i < 28; i++) if (!(S.gone & (1 << i))) left++; $('#pyL').textContent = left; $('#pyP').textContent = S.pass;
  }
  const refOf = (p, i) => p + i, cardOf = r => r[0] === 'p' ? S.p[+r.slice(1)] : S.deck[+r.slice(1)];
  function go(m) { if (done) return false; const snap = JSON.stringify(S); if (!apply(S, m)) return false; hist.push(snap); moves++; if (m[0] !== 'draw') pairs++; sel = null; render(); check(); return true; }
  function check() {
    if (won(S)) { done = true; const s = Math.round((Date.now() - t0) / 1000), sc = pairs * 10 + stockLeft(S) * 5 + (passes - S.pass) * 50 + 100; ctx.status('The pyramid is cleared!'); setTimeout(() => ctx.win({ score: sc, text: `Pyramid cleared in ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} · score ${sc}.` }), 350); return; }
    if (!legal(S).length) { done = true; let left = 0; for (let i = 0; i < 28; i++) if (!(S.gone & (1 << i))) left++; ctx.status('No more pairs and no cards left to draw.'); setTimeout(() => ctx.lose({ title: 'Out of cards', text: `${left} pyramid card${left > 1 ? 's' : ''} left. Every deal here can be cleared, so try again!` }), 600); return; }
    ctx.status(sel ? `${nm(cardOf(sel))} picked. Tap a card that makes 13 with it.` : `Deal #${seed} · Tap two open cards that add up to 13 (J 11, Q 12, K 13 alone). Tap the deck for a new card.`);
  }
  function tap(p, i) {
    if (done) return false; if (p === 'stock') return go(['draw']);
    const r = refOf(p, i), av = avail(S); if (!av.includes(r)) return false; const c = cardOf(r);
    if (R(c) === 13) return go(['king', r]);
    if (sel === r) { sel = null; render(); check(); return true; }
    if (sel && R(cardOf(sel)) + R(c) === 13) return go(['pair', sel, r]);
    sel = r; render(); check(); return true;
  }
  dnd(B, { tap, pick: () => null, drop: () => false });
  $('#pyU').onclick = () => { if (done || !hist.length) return; S = JSON.parse(hist.pop()); sel = null; moves++; render(); check(); };
  $('#pyG').onclick = () => { if (done) return; if (!sure) { sure = true; $('#pyG').textContent = 'Sure? Give up'; setTimeout(() => { sure = false; $('#pyG').textContent = 'Give up'; }, 2500); return; } done = true; ctx.lose({ title: 'Game over', text: 'You gave up this pyramid. Every deal here can be cleared, so try another!' }); };
  $('#pyH').onclick = () => { if (done) return; const p = solve(S, 400000), m = p ? p[0] : legal(S).find(x => x[0] !== 'draw') || legal(S)[0]; if (!m) return;
    if (m[0] === 'draw') { const e = B.querySelector('[data-p="stock"]'); e && e.classList.add('hint'); ctx.status(p ? 'Hint: tap the deck.' : 'Hint: tap the deck (no sure win found from here).'); return; }
    m.slice(1).forEach(r => { const e = B.querySelector(`[data-p="${r[0]}"][data-i="${r.slice(1)}"]`); e && e.classList.add('hint'); });
    ctx.status('Hint: ' + m.slice(1).map(r => nm(cardOf(r))).join(' + ') + (m[0] === 'king' ? ' (a King goes alone).' : ' = 13.') + (p ? '' : ' No sure win found from here.')); };
  let lw = 0; const ro = new ResizeObserver(() => requestAnimationFrame(() => { if (B.clientWidth && B.clientWidth !== lw) { lw = B.clientWidth; render(); } })); ro.observe(B);
  render(); check();
  stage._pyramid = { get S() { return S; }, get seed() { return seed; }, solve, apply, legal, tap, center(r, ns) { const e = r === 'stock' ? B.querySelector('[data-p="stock"]') : B.querySelector(`.py-c[data-p="${r[0]}"][data-i="${r.slice(1)}"]`); if (!ns) e.scrollIntoView({ block: 'nearest' }); const q = e.getBoundingClientRect(); return [q.left + q.width / 2, q.top + Math.min(q.height / 2, 14)]; } };
  return { destroy() { done = true; ro.disconnect(); } };
}

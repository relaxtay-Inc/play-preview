// Golf for Relaxtay Play: clear seven columns by playing cards one higher or lower than the open card. Every deal comes from a seed our solver has cleared.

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
const cardH = (c, x, y, up, a = '', cl = '', st = '') => `<div class="go-c${up ? (RED(c) ? ' r' : '') : ' dn'}${cl}" style="left:${x}px;top:${y}px;${st}" ${a} ${up ? `aria-label="${RK[c % 13]}${SUITS[SU(c)]}"` : ''}>${up ? `<span class="k">${RK[c % 13]}${sv(SU(c))}</span><span class="m">${sv(SU(c))}</span>` : ''}</div>`;
const CSS = `.go-b{position:relative;margin:0 auto;background:url(/play-preview/img/logo-white.png) right 14px bottom 12px/88px auto no-repeat,radial-gradient(120% 100% at 50% 0%,#0f8a97,#015a64);border-radius:22px;user-select:none;-webkit-user-select:none;touch-action:none;overflow:hidden}
@media (max-width:760px){.go-b{margin:0 -12px;border-radius:16px}}
.go-c{position:absolute;width:var(--cw);height:var(--ch);border-radius:calc(var(--cw)*.1);background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);color:#1b2427;cursor:pointer;transition:box-shadow .15s}
.go-c.r{color:#017785}
.go-c .k{position:absolute;left:6%;top:3%;font-weight:800;font-size:max(11px,calc(var(--cw)*.28));line-height:1.05;display:flex;align-items:center;letter-spacing:-.05em;white-space:nowrap}
.go-c .k svg{width:max(8px,calc(var(--cw)*.21));height:max(8px,calc(var(--cw)*.21));margin-left:1px;flex:none}
.go-c .m{position:absolute;right:8%;bottom:7%;width:46%;height:46%;display:flex}.go-c .m svg{width:100%;height:100%}
.go-c.dn{background:#0d1517;box-shadow:inset 0 0 0 max(2px,calc(var(--cw)*.04)) #017785,0 1px 3px rgba(0,0,0,.35);cursor:default;overflow:hidden}.go-c.dn::after{content:"";position:absolute;left:50%;top:50%;width:calc(var(--cw) * 1.12);height:calc(var(--cw) * .3);transform:translate(-50%,-50%) rotate(-90deg);background:url(/play-preview/img/logo-light.png) center/contain no-repeat;pointer-events:none}
.go-c.sel{box-shadow:0 0 0 3px #fff,0 0 0 5px #0d1517,0 4px 12px rgba(0,0,0,.35)}
.go-c.hint{animation:gohi .5s 3 alternate}@keyframes gohi{to{box-shadow:0 0 0 4px #fff,0 0 18px #fff}}
.go-c.dim{filter:brightness(.82)}
.go-c.drag{z-index:500;box-shadow:0 10px 24px rgba(0,0,0,.35);transition:none}
.go-c.sh{animation:gosh .25s}@keyframes gosh{25%{translate:-5px 0}75%{translate:5px 0}}
.go-s{position:absolute;border-radius:calc(var(--cw)*.1);box-shadow:inset 0 0 0 2px rgba(255,255,255,.28);display:grid;place-items:center;color:rgba(255,255,255,.45);font-weight:800;font-size:calc(var(--cw)*.3)}
.go-s svg{width:40%;height:40%}
.go-bar{display:flex;gap:8px;align-items:center;margin:0 0 10px;flex-wrap:wrap}.go-bar .st{font-weight:700;color:var(--muted);font-size:14px}.go-bar b{color:var(--brand-dd)}`;
function dnd(root, H) {
  let d = null;
  const pt = e => { const r = root.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  root.addEventListener('pointerdown', e => { if (e.isPrimary === false || e.button > 0) return; const el = e.target.closest('[data-p]'); if (!el) return; const p = el.dataset.p, i = +el.dataset.i; const els = H.pick ? H.pick(p, i) : null;
    d = { p, i, el, els, x: e.clientX, y: e.clientY, moved: false }; try { root.setPointerCapture(e.pointerId); } catch (_) { } });
  root.addEventListener('pointermove', e => { if (!d || !d.els) return; const dx = e.clientX - d.x, dy = e.clientY - d.y; if (!d.moved && Math.hypot(dx, dy) < 8) return; d.moved = true; d.els.forEach(el => { el.classList.add('drag'); el.style.transform = `translate(${dx}px,${dy}px)`; }); });
  const up = e => { if (!d) return; const q = d; d = null;
    if (!q.moved) { if (!H.tap(q.p, q.i) && q.el.classList.contains('go-c')) { q.el.classList.add('sh'); setTimeout(() => q.el.classList.remove('sh'), 260); } return; }
    const [x, y] = pt(e); if (!H.drop(q.p, q.i, x, y)) q.els.forEach(el => { el.classList.remove('drag'); el.style.transform = ''; }); };
  root.addEventListener('pointerup', up); root.addEventListener('pointercancel', () => { if (d && d.els) d.els.forEach(el => { el.classList.remove('drag'); el.style.transform = ''; }); d = null; });
}
const hitSlot = (slots, x, y) => slots.find(s => x >= s.x - 4 && x <= s.x + s.w + 4 && y >= s.y - 4 && y <= s.y + s.h + 4);
const availH = el => { const r = el.getBoundingClientRect(); return Math.max(360, (window.innerHeight || 800) - Math.max(0, r.top + (window.scrollY || 0)) - 12 - ((window.innerWidth || 999) <= 760 ? 84 : 0)); };

export function deal(seed) { const d = []; for (let c = 0; c < 52; c++) d.push(c); shuffle(d, rng(seed)); const t = Array.from({ length: 7 }, (_, j) => d.slice(j * 5, j * 5 + 5)); return { t, deck: d.slice(35), ptr: 1, top: d[35] }; }
export const fits = (c, top, easy) => { const a = R(c), b = R(top); if (!easy && b === 13) return false; const d = Math.abs(a - b); return d === 1 || (easy && d === 12); };
export const won = S => S.t.every(c => !c.length);
export function legal(S, easy) { const out = []; S.t.forEach((c, j) => { if (c.length && fits(c[c.length - 1], S.top, easy)) out.push(j); }); if (S.ptr < 17) out.push('d'); return out; }
export function apply(S, m, easy) { if (m === 'd') { if (S.ptr >= 17) return false; S.top = S.deck[S.ptr++]; return true; }
  const c = S.t[m]; if (!c || !c.length || !fits(c[c.length - 1], S.top, easy)) return false; S.top = c.pop(); return true; }
export function solve(S0, easy, limit = 3e6) { const seen = new Set(), path = []; let n = 0;
  const rec = S => { if (won(S)) return true; if (++n > limit) return false; const k = S.t.map(c => c.length).join('') + S.ptr + '|' + S.top; if (seen.has(k)) return false; seen.add(k);
    for (const m of legal(S, easy)) { const T = { t: S.t.map(c => c.slice()), deck: S.deck, ptr: S.ptr, top: S.top }; apply(T, m, easy); path.push(m); if (rec(T)) return true; path.pop(); } return false; };
  return rec({ ...S0 }) ? path : null; }
const SEEDS = Object.fromEntries(Object.entries({classic:'10 11 13 15 17 1b 1f 20 2f 31 32 33 34 3a 3e 41 4a 4b 56 5a 5b 5d 64 9b 9d a6 b6 b7 b8 be c1 c6 c8 ca cd cf d2 d4 d7 d8 e7 e9 ea ee f0 f2 f3 f4 f7 12e 135 138 139 13a 13c 13e 141 144 148 149 14a 14c 14d 14f 151 152 15b 15d 15e 160 164 165 167 169 16c 16d 16e 16f 171 17b 180 187 18c 193 196 197 1a0 1a2 1a7 1a8 1ab 1ae 1c2 1c3 1c4 1cd 1ce 1d1 1d7 1da 1dc 1e2 1e3 1eb 1f4 1fd 209 20a 20e 259 260 263 265 269 26b 275 27a 281 283 287 28a 290 294 29c 2a0 2a1 2a2 2a3 2a9 2af 2b7 2ba 2bc',easy:'1 2 3 4 5 6 8 9 a b c f 10 11 12 13 14 15 16 17 18 1b 1c 1d 1f 20 21 22 23 24 25 26 27 28 29 2a 2c 2d 2e 2f 30 31 32 33 34 35 37 38 39 3a 3b 3c 3d 3e 3f 40 41 42 43 44 45 46 47 48 49 4a 4b 4c 4d 4e 4f 50 51 52 53 55 56 57 58 5a 5b 5d 5e 5f 60 61 62 64 65 66 67 68 69 6b 6c 6d 6e 6f 70 71 72 73 74 75 76'}).map(([k, s]) => [k, s.split(' ').map(x => parseInt(x, 16))]));

export function mount(stage, ctx) {
  const v = ctx.variant, easy = !!v.easy, list = SEEDS[v.id] || SEEDS.classic;
  let seed = pickSeed(list, 'golf:' + v.id), S = deal(seed), hist = [], streak = 0, best = 0, done = false, sure = false, L = null; const t0 = Date.now();
  stage.innerHTML = `<style>${CSS}.go-n{position:absolute;color:#fff;font-weight:800;font-size:13px;text-align:center;pointer-events:none;text-shadow:0 1px 2px rgba(0,0,0,.4)}.go-k{position:absolute;color:#fff;font-weight:800;text-align:center;pointer-events:none}.go-k b{display:block;font-size:26px;color:#fff;line-height:1}.go-k small{font-size:12px;opacity:.85}</style><div class="go-bar"><button class="btn sm line" id="goU">Undo</button><button class="btn sm ghost" id="goH">Hint</button><button class="btn sm line" id="goG">Give up</button><span class="st">Cards left <b id="goL">35</b> · Best run <b id="goB">0</b>${easy ? ' · K–A wrap' : ''}</span></div><div class="go-b" id="goB0"></div>`;
  const $ = s => stage.querySelector(s), B = $('#goB0');
  function geo() {
    const W = B.clientWidth, wide = W >= 700, pad = wide ? 16 : 8, gap = wide ? 12 : 5, H = availH(B);
    const cw = Math.floor(Math.min(96, (W - 2 * pad - 6 * gap) / 7, (H - 2 * pad - 40) / 1.4 / 3.4)), ch = Math.round(cw * 1.4), off = Math.round(ch * .3), x0 = Math.round((W - 7 * cw - 6 * gap) / 2);
    const by = pad + 4 * off + ch + (wide ? 26 : 18);
    return { W, pad, cw, ch, off, x0, gap, st: [Math.round(W / 2 - cw - (wide ? 30 : 16)), by], w: [Math.round(W / 2 + (wide ? 30 : 16)), by], h: by + ch + 28 };
  }
  const nm = c => RK[c % 13] + '♠♥♦♣'[SU(c)], left = () => S.t.reduce((a, c) => a + c.length, 0);
  function render() {
    if (!B.clientWidth) return; L = geo(); const { cw, ch, off, x0, gap, st, w, pad } = L; let h = '';
    B.style.setProperty('--cw', cw + 'px'); B.style.setProperty('--ch', ch + 'px');
    S.t.forEach((col, j) => { const x = x0 + j * (cw + gap); h += `<div class="go-s" style="left:${x}px;top:${pad}px;width:${cw}px;height:${ch}px"></div>`;
      col.forEach((c, k) => { const top = k === col.length - 1; h += cardH(c, x, pad + k * off, 1, top ? `data-p="t" data-i="${j}"` : '', top ? (fits(c, S.top, easy) ? '' : '') : ' dim'); }); });
    const n = 17 - S.ptr; for (let k = 0; k < Math.min(n, 6); k++) h += cardH(0, st[0] - k * 3, st[1], 0, `data-p="stock" data-i="0"`);
    if (!n) h += `<div class="go-s" style="left:${st[0]}px;top:${st[1]}px;width:${cw}px;height:${ch}px" data-p="stock" data-i="-1">·</div>`;
    h += `<span class="go-n" style="left:${st[0] - 10}px;width:${cw + 20}px;top:${st[1] + ch + 4}px">${n} left</span>` + cardH(S.top, w[0], w[1], 1);
    h += `<span class="go-k" style="left:${w[0] + cw + 12}px;top:${w[1] + 4}px">${streak > 1 ? `<b>×${streak}</b><small>in a row</small>` : ''}</span>`;
    B.innerHTML = h; B.style.height = L.h + 'px'; $('#goL').textContent = left(); $('#goB').textContent = best;
  }
  function go(m) { if (done) return false; const snap = JSON.stringify({ S, streak, best }); if (!apply(S, m, easy)) return false; hist.push(snap);
    if (m === 'd') streak = 0; else { streak++; best = Math.max(best, streak); } render(); check(); return true; }
  function check() {
    if (won(S)) { done = true; const sc = 100 + (17 - S.ptr) * 10 + best * 5, s = Math.round((Date.now() - t0) / 1000); ctx.status('Every column is cleared!'); setTimeout(() => ctx.win({ score: sc, text: `All 35 cards cleared with ${17 - S.ptr} left in the deck · best run ${best} (${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}).` }), 350); return; }
    if (!legal(S, easy).length) { done = true; const n = left(); ctx.status('No plays left and the deck is empty.'); setTimeout(() => ctx.lose({ title: 'Out of cards', text: `${n} card${n > 1 ? 's' : ''} left in the columns. Every deal here can be cleared, so try again!` }), 600); return; }
    ctx.status(`Deal #${seed} · Tap a column's bottom card one higher or lower than ${nm(S.top)}${easy ? ' (K and A link)' : R(S.top) === 13 ? '. Nothing goes on a King: tap the deck' : ''}.`);
  }
  function tap(p, i) { if (done) return false; if (p === 'stock') return go('d'); return p === 't' && go(i); }
  dnd(B, { tap, pick: () => null, drop: () => false });
  $('#goU').onclick = () => { if (done || !hist.length) return; ({ S, streak, best } = JSON.parse(hist.pop())); render(); check(); };
  $('#goG').onclick = () => { if (done) return; if (!sure) { sure = true; $('#goG').textContent = 'Sure? Give up'; setTimeout(() => { sure = false; $('#goG').textContent = 'Give up'; }, 2500); return; } done = true; ctx.lose({ title: 'Game over', text: `You gave up with ${left()} cards left. Every deal here can be cleared, so try another!` }); };
  $('#goH').onclick = () => { if (done) return; const p = solve(S, easy, 600000), m = p ? p[0] : legal(S, easy)[0];
    const e = m === 'd' ? [...B.querySelectorAll('[data-p="stock"]')].pop() : B.querySelector(`[data-p="t"][data-i="${m}"]`); e && e.classList.add('hint');
    ctx.status(m === 'd' ? 'Hint: tap the deck.' : `Hint: play the ${nm(S.t[m].at(-1))}.`); };
  let lw = 0; const ro = new ResizeObserver(() => requestAnimationFrame(() => { if (B.clientWidth && B.clientWidth !== lw) { lw = B.clientWidth; render(); } })); ro.observe(B);
  render(); check();
  stage._golf = { get S() { return S; }, get seed() { return seed; }, solve: (T, lim) => solve(T, easy, lim), apply, legal, tap,
    plan() { const p = solve(S, easy, 3e6); return p && p.map(m => m === 'd' ? ['draw'] : ['play', 't' + m]); },
    center(r, ns) { const e = r === 'stock' ? [...B.querySelectorAll('[data-p="stock"]')].pop() : B.querySelector(`[data-p="t"][data-i="${r.slice(1)}"]`); if (!ns) e.scrollIntoView({ block: 'nearest' }); const q = e.getBoundingClientRect(); return [q.left + q.width / 2, q.top + Math.min(q.height / 2, 12)]; } };
  return { destroy() { done = true; ro.disconnect(); } };
}

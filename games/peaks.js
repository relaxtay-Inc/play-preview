// Three Peaks for Relaxtay Play: clear three peaks by playing cards one higher or lower than the open card. Streak bonus. Every deal comes from a seed our solver has cleared.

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
const cardH = (c, x, y, up, a = '', cl = '', st = '') => `<div class="pk-c${up ? (RED(c) ? ' r' : '') : ' dn'}${cl}" style="left:${x}px;top:${y}px;${st}" ${a} ${up ? `aria-label="${RK[c % 13]}${SUITS[SU(c)]}"` : ''}>${up ? `<span class="k">${RK[c % 13]}${sv(SU(c))}</span><span class="m">${sv(SU(c))}</span>` : ''}</div>`;
const CSS = `.pk-b{position:relative;margin:0 auto;background:url(/play-preview/img/logo-white.png) right 14px bottom 12px/88px auto no-repeat,radial-gradient(120% 100% at 50% 0%,#0f8a97,#015a64);border-radius:22px;user-select:none;-webkit-user-select:none;touch-action:none;overflow:hidden}
@media (max-width:760px){.pk-b{margin:0 -12px;border-radius:16px}}
.pk-c{position:absolute;width:var(--cw);height:var(--ch);border-radius:calc(var(--cw)*.1);background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);color:#1b2427;cursor:pointer;transition:box-shadow .15s}
.pk-c.r{color:#017785}
.pk-c .k{position:absolute;left:6%;top:3%;font-weight:800;font-size:max(11px,calc(var(--cw)*.28));line-height:1.05;display:flex;align-items:center;letter-spacing:-.05em;white-space:nowrap}
.pk-c .k svg{width:max(8px,calc(var(--cw)*.21));height:max(8px,calc(var(--cw)*.21));margin-left:1px;flex:none}
.pk-c .m{position:absolute;right:8%;bottom:7%;width:46%;height:46%;display:flex}.pk-c .m svg{width:100%;height:100%}
.pk-c.dn{background:#0d1517;box-shadow:inset 0 0 0 max(2px,calc(var(--cw)*.04)) #017785,0 1px 3px rgba(0,0,0,.35);cursor:default;overflow:hidden}.pk-c.dn::after{content:"";position:absolute;left:50%;top:50%;width:calc(var(--cw) * 1.12);height:calc(var(--cw) * .3);transform:translate(-50%,-50%) rotate(-90deg);background:url(/play-preview/img/logo-light.png) center/contain no-repeat;pointer-events:none}
.pk-c.sel{box-shadow:0 0 0 3px #fff,0 0 0 5px #0d1517,0 4px 12px rgba(0,0,0,.35)}
.pk-c.hint{animation:pkhi .5s 3 alternate}@keyframes pkhi{to{box-shadow:0 0 0 4px #fff,0 0 18px #fff}}
.pk-c.dim{filter:brightness(.82)}
.pk-c.drag{z-index:500;box-shadow:0 10px 24px rgba(0,0,0,.35);transition:none}
.pk-c.sh{animation:pksh .25s}@keyframes pksh{25%{translate:-5px 0}75%{translate:5px 0}}
.pk-s{position:absolute;border-radius:calc(var(--cw)*.1);box-shadow:inset 0 0 0 2px rgba(255,255,255,.28);display:grid;place-items:center;color:rgba(255,255,255,.45);font-weight:800;font-size:calc(var(--cw)*.3)}
.pk-s svg{width:40%;height:40%}
.pk-bar{display:flex;gap:8px;align-items:center;margin:0 0 10px;flex-wrap:wrap}.pk-bar .st{font-weight:700;color:var(--muted);font-size:14px}.pk-bar b{color:var(--brand-dd)}`;
function dnd(root, H) {
  let d = null;
  const pt = e => { const r = root.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  root.addEventListener('pointerdown', e => { if (e.isPrimary === false || e.button > 0) return; const el = e.target.closest('[data-p]'); if (!el) return; const p = el.dataset.p, i = +el.dataset.i; const els = H.pick ? H.pick(p, i) : null;
    d = { p, i, el, els, x: e.clientX, y: e.clientY, moved: false }; try { root.setPointerCapture(e.pointerId); } catch (_) { } });
  root.addEventListener('pointermove', e => { if (!d || !d.els) return; const dx = e.clientX - d.x, dy = e.clientY - d.y; if (!d.moved && Math.hypot(dx, dy) < 8) return; d.moved = true; d.els.forEach(el => { el.classList.add('drag'); el.style.transform = `translate(${dx}px,${dy}px)`; }); });
  const up = e => { if (!d) return; const q = d; d = null;
    if (!q.moved) { if (!H.tap(q.p, q.i) && q.el.classList.contains('pk-c')) { q.el.classList.add('sh'); setTimeout(() => q.el.classList.remove('sh'), 260); } return; }
    const [x, y] = pt(e); if (!H.drop(q.p, q.i, x, y)) q.els.forEach(el => { el.classList.remove('drag'); el.style.transform = ''; }); };
  root.addEventListener('pointerup', up); root.addEventListener('pointercancel', () => { if (d && d.els) d.els.forEach(el => { el.classList.remove('drag'); el.style.transform = ''; }); d = null; });
}
const hitSlot = (slots, x, y) => slots.find(s => x >= s.x - 4 && x <= s.x + s.w + 4 && y >= s.y - 4 && y <= s.y + s.h + 4);
const availH = el => { const r = el.getBoundingClientRect(); return Math.max(360, (window.innerHeight || 800) - Math.max(0, r.top + (window.scrollY || 0)) - 12 - ((window.innerWidth || 999) <= 760 ? 84 : 0)); };

// layout: rows of 3, 6, 9, 10. POS[i] = [x in card units, row]; COV[i] = indices that cover i
const POS = [], COV = []; { for (let k = 0; k < 3; k++) POS.push([3 * k + 1.5, 0]); for (let k = 0; k < 3; k++) for (let m = 0; m < 2; m++) POS.push([3 * k + m + 1, 1]);
  for (let i = 0; i < 9; i++) POS.push([i + .5, 2]); for (let j = 0; j < 10; j++) POS.push([j, 3]);
  for (let i = 0; i < 28; i++) { const [x, r] = POS[i]; COV.push(POS.map((p, j) => p[1] === r + 1 && Math.abs(p[0] - x) === .5 ? j : -1).filter(j => j >= 0)); } }
export function deal(seed) { const d = []; for (let c = 0; c < 52; c++) d.push(c); shuffle(d, rng(seed)); return { t: d.slice(0, 28), gone: 0, deck: d.slice(28), ptr: 1, top: d[28] }; }
export const free = (S, i) => !(S.gone & (1 << i)) && COV[i].every(j => S.gone & (1 << j));
export const adj = (a, b, wrap) => { const d = Math.abs(R(a) - R(b)); return d === 1 || (wrap && d === 12); };
export const won = S => S.gone === (1 << 28) - 1;
export function legal(S, wrap) { const out = []; for (let i = 0; i < 28; i++) if (free(S, i) && adj(S.t[i], S.top, wrap)) out.push(i); if (S.ptr < 24) out.push('d'); return out; }
export function apply(S, m, wrap) { if (m === 'd') { if (S.ptr >= 24) return false; S.top = S.deck[S.ptr++]; return true; }
  if (!free(S, m) || !adj(S.t[m], S.top, wrap)) return false; S.gone |= 1 << m; S.top = S.t[m]; return true; }
export function solve(S0, wrap, limit = 3e6) { const seen = new Set(), path = []; let n = 0;
  const rec = S => { if (won(S)) return true; if (++n > limit) return false; const k = S.gone * 64 + S.ptr * 1 + '|' + S.top; if (seen.has(k)) return false; seen.add(k);
    for (const m of legal(S, wrap)) { const T = { ...S }; apply(T, m, wrap); path.push(m); if (rec(T)) return true; path.pop(); } return false; };
  return rec({ ...S0 }) ? path : null; }
const SEEDS = Object.fromEntries(Object.entries({classic:'1 3 4 5 9 a e 11 12 14 15 16 17 18 1a 1b 1c 1d 1e 1f 21 22 23 24 26 27 28 2a 2b 2c 2d 2e 2f 31 32 33 34 35 36 37 38 39 3a 3c 3d 3f 40 41 42 44 45 46 48 49 4b 4c 4d 50 51 52 56 58 59 5a 5b 5c 5d 5e 5f 62 63 64 68 69 6b 6c 6e 71 72 73 75 76 77 78 79 7a 7c 7d 7e 7f 80 81 82 85 86 87 88 89 8c 8e 91 92 93 94 95 96 98 99 9b 9d 9f a1 a2 a4 a5 a6 a7 a8 aa ac ad ae af b0 b1 b2 b3 b4 b5 b8 b9 ba bb be c0 c1 c5 c6 c7 c8 c9 ca cb cc cd cf d0 d1 d2 d5 d6 d7 d8 d9 da db de df e0 e1 e2 e3 e4 e7 e8 e9 ea eb ec ed ef f1 f3 f5 f6 f7 f8 f9 fa fb fc fe ff 101 102 103 104 105 106 108 10a 10b 10c 10e 110 112 113 114 115 116 118 11b 11c 11d 11e 11f 120 121 124 125 127 128 129 12a 12b',wrap:'1 2 3 4 5 6 7 8 9 a b c d e f 10 11 12 13 14 15 16 17 18 19 1a 1b 1c 1d 1e 1f 20 21 22 23 24 25 26 27 28 29 2a 2b 2c 2d 2e 2f 30 31 32 33 34 35 36 37 38 39 3a 3b 3c 3d 3e 3f 40 41 42 43 44 45 46 47 48 49 4a 4b 4c 4d 4e 4f 50 51 52 53 54 55 56 57 58 59 5a 5b 5c 5d 5e 5f 60 61 62 63 64 65 66 67 68 69 6a 6b 6c 6d 6e 6f 70 71 72 73 74 75 76 77 78 79 7a 7b 7c 7d 7e 7f 80 81 82 83 84 85 86 87 88 89 8a 8c 8d 8e 8f 91 92 93 94 95 96 97 98 99 9a 9b 9d 9f a0 a1 a2 a3 a4 a5 a6 a7 a8 a9 aa ac ad ae af b0 b1 b2 b3 b4 b5 b6 b7 b8 b9 ba bb bc bd be bf c0 c1 c2 c3 c4 c5 c6 c7'}).map(([k, s]) => [k, s.split(' ').map(x => parseInt(x, 16))]));

export function mount(stage, ctx) {
  const v = ctx.variant, wrap = !!v.wrap, list = SEEDS[v.id] || SEEDS.classic;
  let seed = pickSeed(list, 'peaks:' + v.id), S = deal(seed), hist = [], streak = 0, best = 0, score = 0, done = false, sure = false, L = null; const t0 = Date.now();
  stage.innerHTML = `<style>${CSS}.pk-n{position:absolute;color:#fff;font-weight:800;font-size:13px;text-align:center;pointer-events:none;text-shadow:0 1px 2px rgba(0,0,0,.4)}.pk-k{position:absolute;color:#fff;font-weight:800;text-align:center;pointer-events:none}.pk-k b{display:block;font-size:26px;color:#fff;line-height:1}.pk-k small{font-size:12px;opacity:.85}</style><div class="pk-bar"><button class="btn sm line" id="pkU">Undo</button><button class="btn sm ghost" id="pkH">Hint</button><button class="btn sm line" id="pkG">Give up</button><span class="st">Score <b id="pkS">0</b> · Best streak <b id="pkB">0</b>${wrap ? ' · K–A links' : ''}</span></div><div class="pk-b" id="pkB0"></div>`;
  const $ = s => stage.querySelector(s), B = $('#pkB0');
  function geo() {
    const W = B.clientWidth, wide = W >= 700, pad = wide ? 16 : 6, gap = wide ? 8 : 2, H = availH(B);
    const ov = wide ? 1 : .8, cw = Math.floor(Math.min(88, (W - 2 * pad - 9 * gap) / (9 * ov + 1), (H - 2 * pad - 40) / 1.4 / 3.2)), ch = Math.round(cw * 1.4), step = Math.round(ch * .52), u = Math.round(cw * ov) + gap, x0 = Math.round((W - 9 * u - cw) / 2);
    const pos = POS.map(([x, r]) => [x0 + x * u, pad + r * step]), by = pad + 3 * step + ch + (wide ? 24 : 18);
    return { W, pad, cw, ch, pos, st: [Math.round(W / 2 - cw - (wide ? 30 : 16)), by], w: [Math.round(W / 2 + (wide ? 30 : 16)), by], h: by + ch + 28 };
  }
  const nm = c => RK[c % 13] + '♠♥♦♣'[SU(c)];
  function render() {
    if (!B.clientWidth) return; L = geo(); const { cw, ch, pos, st, w } = L; let h = '';
    B.style.setProperty('--cw', cw + 'px'); B.style.setProperty('--ch', ch + 'px');
    for (let i = 0; i < 28; i++) if (!(S.gone & (1 << i))) { const f = free(S, i); h += cardH(S.t[i], pos[i][0], pos[i][1], f, `data-p="t" data-i="${i}"`); }
    const left = 24 - S.ptr; for (let k = 0; k < Math.min(left, 6); k++) h += cardH(0, st[0] - k * 3, st[1], 0, `data-p="stock" data-i="0"`);
    if (!left) h += `<div class="pk-s" style="left:${st[0]}px;top:${st[1]}px;width:${cw}px;height:${ch}px" data-p="stock" data-i="-1">·</div>`;
    h += `<span class="pk-n" style="left:${st[0] - 10}px;width:${cw + 20}px;top:${st[1] + ch + 4}px">${left} left</span>`;
    h += cardH(S.top, w[0], w[1], 1, '', '');
    h += `<span class="pk-k" style="left:${w[0] + cw + 12}px;top:${w[1] + 4}px">${streak > 1 ? `<b>×${streak}</b><small>streak</small>` : ''}</span>`;
    B.innerHTML = h; B.style.height = L.h + 'px'; $('#pkS').textContent = score; $('#pkB').textContent = best;
  }
  function go(m) {
    if (done) return false; const snap = JSON.stringify({ S, streak, best, score }); const peaks = [0, 1, 2].filter(i => S.gone & (1 << i)).length;
    if (!apply(S, m, wrap)) return false; hist.push(snap);
    if (m === 'd') streak = 0; else { streak++; best = Math.max(best, streak); score += 10 * streak; const p2 = [0, 1, 2].filter(i => S.gone & (1 << i)).length; if (p2 > peaks) score += 100; }
    render(); check(m !== 'd' && [0, 1, 2].includes(m)); return true; }
  function check(peak) {
    if (won(S)) { done = true; score += (24 - S.ptr) * 20; render(); const s = Math.round((Date.now() - t0) / 1000); ctx.status('All three peaks cleared!'); setTimeout(() => ctx.win({ score, text: `All three peaks cleared · score ${score}, best streak ${best} (${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}).` }), 350); return; }
    if (!legal(S, wrap).length) { done = true; let left = 0; for (let i = 0; i < 28; i++) if (!(S.gone & (1 << i))) left++; ctx.status('No plays left and the deck is empty.'); setTimeout(() => ctx.lose({ title: 'Out of cards', text: `${left} card${left > 1 ? 's' : ''} left on the peaks · score ${score}. Every deal here can be cleared, so try again!` }), 600); return; }
    ctx.status(peak ? 'A peak is cleared! +100' : streak > 2 ? `Streak ×${streak}! Keep it going.` : `Deal #${seed} · Tap a card one higher or one lower than ${nm(S.top)}${wrap ? ' (K and A link)' : ''}. Tap the deck if you're stuck.`);
  }
  function tap(p, i) { if (done) return false; if (p === 'stock') return go('d'); if (p !== 't') return false; return go(i); }
  dnd(B, { tap, pick: () => null, drop: () => false });
  $('#pkU').onclick = () => { if (done || !hist.length) return; ({ S, streak, best, score } = JSON.parse(hist.pop())); score = Math.max(0, score - 5); render(); check(); };
  $('#pkG').onclick = () => { if (done) return; if (!sure) { sure = true; $('#pkG').textContent = 'Sure? Give up'; setTimeout(() => { sure = false; $('#pkG').textContent = 'Give up'; }, 2500); return; } done = true; ctx.lose({ title: 'Game over', text: `You gave up with a score of ${score}. Every deal here can be cleared, so try another!` }); };
  $('#pkH').onclick = () => { if (done) return; const p = solve(S, wrap, 400000), m = p ? p[0] : legal(S, wrap)[0];
    const e = m === 'd' ? [...B.querySelectorAll('[data-p="stock"]')].pop() : B.querySelector(`[data-p="t"][data-i="${m}"]`); e && e.classList.add('hint');
    ctx.status(m === 'd' ? 'Hint: tap the deck.' : `Hint: play the ${nm(S.t[m])}.`); };
  let lw = 0; const ro = new ResizeObserver(() => requestAnimationFrame(() => { if (B.clientWidth && B.clientWidth !== lw) { lw = B.clientWidth; render(); } })); ro.observe(B);
  render(); check();
  stage._peaks = { get S() { return S; }, get seed() { return seed; }, solve: (T, lim) => solve(T, wrap, lim), apply, legal, tap,
    plan() { const p = solve(S, wrap, 3e6); return p && p.map(m => m === 'd' ? ['draw'] : ['play', 't' + m]); },
    center(r, ns) { const e = r === 'stock' ? [...B.querySelectorAll('[data-p="stock"]')].pop() : B.querySelector(`[data-p="t"][data-i="${r.slice(1)}"]`); if (!ns) e.scrollIntoView({ block: 'nearest' }); const q = e.getBoundingClientRect(); return [q.left + q.width / 2, q.top + Math.min(q.height / 2, 12)]; } };
  return { destroy() { done = true; ro.disconnect(); } };
}

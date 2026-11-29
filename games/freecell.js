// FreeCell for Relaxtay Play. Every deal comes from a seed our solver has won. Tap a card to send it to the best spot, or drag it. Undo, hint, auto-move home.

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
const cardH = (c, x, y, up, a = '', cl = '', st = '') => `<div class="fc-c${up ? (RED(c) ? ' r' : '') : ' dn'}${cl}" style="left:${x}px;top:${y}px;${st}" ${a} ${up ? `aria-label="${RK[c % 13]}${SUITS[SU(c)]}"` : ''}>${up ? `<span class="k">${RK[c % 13]}${sv(SU(c))}</span><span class="m">${sv(SU(c))}</span>` : ''}</div>`;
const CSS = `.fc-b{position:relative;margin:0 auto;background:url(/play-preview/img/logo-white.png) right 14px bottom 12px/88px auto no-repeat,radial-gradient(120% 100% at 50% 0%,#0f8a97,#015a64);border-radius:22px;user-select:none;-webkit-user-select:none;touch-action:none;overflow:hidden}
@media (max-width:760px){.fc-b{margin:0 -12px;border-radius:16px}}
.fc-c{position:absolute;width:var(--cw);height:var(--ch);border-radius:calc(var(--cw)*.1);background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);color:#1b2427;cursor:pointer;transition:box-shadow .15s}
.fc-c.r{color:#017785}
.fc-c .k{position:absolute;left:6%;top:3%;font-weight:800;font-size:max(11px,calc(var(--cw)*.28));line-height:1.05;display:flex;align-items:center;letter-spacing:-.05em;white-space:nowrap}
.fc-c .k svg{width:max(8px,calc(var(--cw)*.21));height:max(8px,calc(var(--cw)*.21));margin-left:1px;flex:none}
.fc-c .m{position:absolute;right:8%;bottom:7%;width:46%;height:46%;display:flex}.fc-c .m svg{width:100%;height:100%}
.fc-c.dn{background:#0d1517;box-shadow:inset 0 0 0 max(2px,calc(var(--cw)*.04)) #017785,0 1px 3px rgba(0,0,0,.35);cursor:default;overflow:hidden}.fc-c.dn::after{content:"";position:absolute;left:50%;top:50%;width:calc(var(--cw) * 1.12);height:calc(var(--cw) * .3);transform:translate(-50%,-50%) rotate(-90deg);background:url(/play-preview/img/logo-light.png) center/contain no-repeat;pointer-events:none}
.fc-c.sel{box-shadow:0 0 0 3px #fff,0 0 0 5px #0d1517,0 4px 12px rgba(0,0,0,.35)}
.fc-c.hint{animation:fchi .5s 3 alternate}@keyframes fchi{to{box-shadow:0 0 0 4px #fff,0 0 18px #fff}}
.fc-c.dim{filter:brightness(.82)}
.fc-c.drag{z-index:500;box-shadow:0 10px 24px rgba(0,0,0,.35);transition:none}
.fc-c.sh{animation:fcsh .25s}@keyframes fcsh{25%{translate:-5px 0}75%{translate:5px 0}}
.fc-s{position:absolute;border-radius:calc(var(--cw)*.1);box-shadow:inset 0 0 0 2px rgba(255,255,255,.28);display:grid;place-items:center;color:rgba(255,255,255,.45);font-weight:800;font-size:calc(var(--cw)*.3)}
.fc-s svg{width:40%;height:40%}
.fc-bar{display:flex;gap:8px;align-items:center;margin:0 0 10px;flex-wrap:wrap}.fc-bar .st{font-weight:700;color:var(--muted);font-size:14px}.fc-bar b{color:var(--brand-dd)}`;
function dnd(root, H) {
  let d = null;
  const pt = e => { const r = root.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  root.addEventListener('pointerdown', e => { if (e.isPrimary === false || e.button > 0) return; const el = e.target.closest('[data-p]'); if (!el) return; const p = el.dataset.p, i = +el.dataset.i; const els = H.pick ? H.pick(p, i) : null;
    d = { p, i, el, els, x: e.clientX, y: e.clientY, moved: false }; try { root.setPointerCapture(e.pointerId); } catch (_) { } });
  root.addEventListener('pointermove', e => { if (!d || !d.els) return; const dx = e.clientX - d.x, dy = e.clientY - d.y; if (!d.moved && Math.hypot(dx, dy) < 8) return; d.moved = true; d.els.forEach(el => { el.classList.add('drag'); el.style.transform = `translate(${dx}px,${dy}px)`; }); });
  const up = e => { if (!d) return; const q = d; d = null;
    if (!q.moved) { if (!H.tap(q.p, q.i) && q.el.classList.contains('fc-c')) { q.el.classList.add('sh'); setTimeout(() => q.el.classList.remove('sh'), 260); } return; }
    const [x, y] = pt(e); if (!H.drop(q.p, q.i, x, y)) q.els.forEach(el => { el.classList.remove('drag'); el.style.transform = ''; }); };
  root.addEventListener('pointerup', up); root.addEventListener('pointercancel', () => { if (d && d.els) d.els.forEach(el => { el.classList.remove('drag'); el.style.transform = ''; }); d = null; });
}
const hitSlot = (slots, x, y) => slots.find(s => x >= s.x - 4 && x <= s.x + s.w + 4 && y >= s.y - 4 && y <= s.y + s.h + 4);
const availH = el => { const r = el.getBoundingClientRect(); return Math.max(360, (window.innerHeight || 800) - Math.max(0, r.top + (window.scrollY || 0)) - 12 - ((window.innerWidth || 999) <= 760 ? 84 : 0)); };

export function deal(seed, v) {
  const decks = v.decks || 1, n = decks === 2 ? 10 : 8, d = [];
  for (let k = 0; k < decks; k++) for (let c = 0; c < 52; c++) d.push(c);
  shuffle(d, rng(seed)); const t = Array.from({ length: n }, () => []); d.forEach((c, i) => t[i % n].push(c));
  const S = { t, cells: Array(v.cells || 4).fill(-1), f: Array(4 * decks).fill(0) }; auto(S); return S;
}
const clone = S => ({ t: S.t.map(c => c.slice()), cells: S.cells.slice(), f: S.f.slice() });
const fslot = (S, c) => { for (let i = SU(c); i < S.f.length; i += 4) if (S.f[i] === R(c) - 1) return i; return -1; };
function safe(S, c) { const r = R(c); if (r <= 2) return true; const red = RED(c); for (let i = 0; i < S.f.length; i++) { const s = i % 4; if ((s === 1 || s === 2) !== red && S.f[i] < r - 1) return false; } return true; }
export function auto(S) { let m = true, n = 0; while (m) { m = false;
  for (let i = 0; i < S.cells.length; i++) { const c = S.cells[i]; if (c >= 0 && safe(S, c)) { const f = fslot(S, c); if (f >= 0) { S.f[f]++; S.cells[i] = -1; m = true; n++; } } }
  for (const col of S.t) if (col.length) { const c = col[col.length - 1]; if (safe(S, c)) { const f = fslot(S, c); if (f >= 0) { S.f[f]++; col.pop(); m = true; n++; } } } } return n; }
const stack = (c, d) => d === undefined || (RED(c) !== RED(d) && R(d) === R(c) + 1);
export const won = S => S.f.every(x => x === 13);
export const maxRun = (S, toEmpty) => (S.cells.filter(c => c < 0).length + 1) * 2 ** Math.max(0, S.t.filter(c => !c.length).length - (toEmpty ? 1 : 0));
const runLen = col => { let k = 1; while (k < col.length && stack(col[col.length - k], col[col.length - k - 1])) k++; return k; };
// apply a move: src 't3' | 'c1', i = index in column (cards i..end), dst 't5' | 'c2' | 'f'
export function apply(S, src, i, dst) {
  const from = src[0] === 't' ? S.t[+src.slice(1)] : null, cards = from ? from.slice(i) : [S.cells[+src.slice(1)]];
  if (!cards.length || cards[0] < 0) return false;
  if (from) for (let k = 1; k < cards.length; k++) if (!stack(cards[k], cards[k - 1])) return false;
  if (dst === 'f' || dst[0] === 'f') { if (cards.length !== 1) return false; const f = fslot(S, cards[0]); if (f < 0) return false; S.f[f]++; }
  else if (dst[0] === 'c') { const j = +dst.slice(1); if (cards.length !== 1 || S.cells[j] >= 0) return false; S.cells[j] = cards[0]; }
  else { const to = S.t[+dst.slice(1)]; if (to === from || !stack(cards[0], to[to.length - 1])) return false; if (cards.length > maxRun(S, !to.length)) return false; to.push(...cards); }
  if (from) from.length = i; else S.cells[+src.slice(1)] = -1; return true;
}
const key = S => S.t.map(c => String.fromCharCode(...c.map(x => x + 40))).sort().join('|') + '#' + S.cells.filter(c => c >= 0).sort((a, b) => a - b).join(',');
function score(S) { let h = 0, tot = 0; for (const x of S.f) tot += x; h += (S.f.length * 13 - tot) * 2;
  for (const col of S.t) { let mn = 99; for (let k = 0; k < col.length; k++) { const r = R(col[k]); if (r > mn) h += 1 + (col.length - k > 4 ? 1 : 0); if (r < mn) mn = r; if (k && !stack(col[k], col[k - 1])) h += 1; } }
  h += S.cells.filter(c => c >= 0).length * 1.5 - S.t.filter(c => !c.length).length * 2; return h; }
export function legal(S) { const out = [], ec = S.cells.indexOf(-1), emptyCol = S.t.findIndex(c => !c.length);
  const tops = []; S.t.forEach((c, j) => c.length && tops.push(['t' + j, c.length - 1, c[c.length - 1]])); S.cells.forEach((c, j) => c >= 0 && tops.push(['c' + j, 0, c]));
  for (const [src, i, c] of tops) { if (fslot(S, c) >= 0) out.push([src, i, 'f']);
    S.t.forEach((col, j) => { if (col.length && 't' + j !== src && stack(c, col[col.length - 1])) out.push([src, i, 't' + j]); });
    if (emptyCol >= 0 && !(src[0] === 't' && i === 0)) out.push([src, i, 't' + emptyCol]);
    if (ec >= 0 && src[0] === 't') out.push([src, i, 'c' + ec]); }
  return out; }
export function solve(S0, limit = 120000) {
  const st = [clone(S0)], par = [-1], mv = [null], seen = new Set([key(S0)]); const heap = [[score(S0), 0]];
  const push = x => { heap.push(x); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const top = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { let a = 2 * i + 1, b = a + 1, m = i; if (a < heap.length && heap[a][0] < heap[m][0]) m = a; if (b < heap.length && heap[b][0] < heap[m][0]) m = b; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
  while (heap.length && st.length < limit) { const [, id] = pop(), S = st[id];
    if (won(S)) { const path = []; for (let k = id; par[k] >= 0; k = par[k]) path.push(mv[k]); return path.reverse(); }
    for (const m of legal(S)) { const T = clone(S); if (!apply(T, ...m)) continue; auto(T); const k = key(T); if (seen.has(k)) continue; seen.add(k); st.push(T); par.push(id); mv.push(m); push([score(T) + st.length * 1e-7, st.length - 1]); } }
  return null;
}
const SEEDS = Object.fromEntries(Object.entries({classic:'1 2 3 4 5 6 7 8 9 a b c d e f 10 11 12 13 14 15 16 17 18 19 1a 1b 1c 1d 1e 1f 20 21 22 23 24 25 26 27 28 29 2a 2b 2c 2d 2e 2f 30 31 32 33 34 35 36 37 38 39 3a 3b 3c 3d 3e 3f 40 41 42 43 44 45 46 47 48 4a 4b 4c 4d 4e 4f 50 51 52 53 54 55 56 57 58 59 5a 5b 5d 5e 5f 60 61 62 63 64 65 66 67 69 6a 6b 6c 6d 6e 6f 70 71 72 73 74 75 76 77 78 79 7a 7b 7c 7d 7e 7f 80 81 82 83 85 86 87 88 89 8a 8b 8c 8d 8e 8f 90 91 92 93 94 95 96 97 98 99 9a 9b 9c 9d 9e 9f a0 a1 a2 a3 a4 a5 a6 a7 a8 a9 aa ab ac ad ae af b0 b1 b2 b3 b4 b5 b6 b7 b8 b9 ba bb bc bd be c0 c1 c2 c3 c5 c6 c7 c8 c9 ca cb cc cd ce cf d0 d1 d2 d3 d4 d5 d6 d7 d8 d9 da db dc dd de df e0 e1 e2 e3 e4 e5 e6 e7 e8 e9 ea eb ec ed ee ef f0 f1 f2 f3 f4 f5 f6 f7 f8 f9 fa fb fc fd fe ff 100 101 102 103 104 105 106 107 108 109 10a 10b 10c 10d 10e 10f 110 111 112 113 114 115 116 117 118 119 11a 11b 11c 11d 11f 120 121 122 123 124 125 126 127 128 129 12a 12b 12c 12d 12e 12f 130 131 132 133',relaxed:'1 2 3 4 5 6 7 8 9 a b c d e f 10 11 12 13 14 15 16 17 18 19 1a 1b 1c 1d 1e 1f 20 21 22 23 24 25 26 27 28 29 2a 2b 2c 2d 2e 2f 30 31 32 33 34 35 36 37 38 39 3a 3b 3c 3d 3e 3f 40 41 42 43 45 46 47 48 49 4a 4b 4c 4d 4e 4f 50 51 52 53 54 55 56 57 58 59 5a 5b 5c 5d 5e 5f 60 61 62 63 64 65 66 67 68 69 6a 6b 6c 6d 6e 6f 70 71 72 73 74 75 76 77 78 79 7a 7b 7c 7d 7e 7f 80 81 82 83 84 85 86 87 88 89 8a 8b 8c 8d 8e 8f 90 91 92 93 94 95 96 97 98 99 9a 9b 9c 9d 9e 9f a0 a1 a2 a3 a4 a5 a6 a7 a8 a9 aa ab ac ad ae af b0 b1 b2 b3 b4 b5 b6 b7 b8 b9 ba bb bc bd be bf c0 c1 c2 c3 c4 c5 c6 c7 c8 c9 ca cb cc cd ce cf d0 d1 d2 d3 d4 d5 d6 d7 d8 d9 da db dc dd de df e0 e1 e2 e3 e4 e5 e6 e7 e8 e9 ea eb ec ed ee ef f0 f1 f2 f3 f4 f5 f6 f7 f8 f9 fa fb fc fd fe ff 100 101 102 103 104 105 106 107 108 109 10a 10b 10c 10d 10e 10f 110 111 112 113 114 115 116 117 118 119 11a 11b 11c 11d 11e 11f 120 121 122 123 124 125 126 127 128 129 12a 12b 12c 12d',expert:'1 2 3 4 5 6 7 8 9 a b c d e f 10 11 12 13 14 15 16 17 18 19 1a 1b 1c 1d 1f 20 21 22 23 24 25 26 27 28 29 2a 2b 2c 2d 2e 2f 30 31 32 33 34 35 36 37 38 39 3a 3b 3e 3f 40 41 42 43 44 45 46 47 48 49 4a 4b 4c 4d 4e 4f 50 51 52 53 54 55 56 57 58 59 5a 5b 5c 5d 5e 5f 60 61 62 63 64 65 66 67 68 69 6a 6c 6d 6e 6f 70 71 72 73 74 75 76 77 78 79 7a 7b 7c 7d 7e 7f 80 81 82 83 84 85 86 87 88 89 8a 8b 8c 8e 8f 90 91 92 93 94 95 96 97 98 9a 9b 9c 9e 9f a0 a1 a2 a3 a4 a5 a6 a7 a8 a9 aa ab ac ad ae b0 b1 b3 b4 b5 b6 b7 b8 b9 bb bc bd be bf c0 c1 c2 c3 c4 c5 c6 c7 c8 c9 ca cb cc cd ce d0 d2 d3 d4 d5 d6 d7 d8 d9 da db dc dd df e0 e1 e2 e3 e4 e5 e6 e7 e8 e9 ea eb ec ed ee ef f0 f1 f2 f3 f4 f5 f6 f7 f8 f9 fa fb fc fd fe ff 100 101 102 103 104 105 106 107 108 109 10b 10c 10d 10e 10f 110 111 112 113 114 115 116 117 118 119 11a 11b 11c 11d 11e 11f 120 121 122 123 124 125 126 127 128 129 12a 12c 12d 12e 130 131 132 133 134 135 136 137 138 139 13a 13b 13c',double:'65 67 69 6a 6b 6d 70 76 78 79 7c 7e 81 82 85 87 8d 90 91 92 93 94 95 98 99 9b 9c 9d 9e a1 a2 a3 a5 aa ab ac ad ae b0 b3'}).map(([k, s]) => [k, s.split(' ').map(x => parseInt(x, 16))]));

export function mount(stage, ctx) {
  const v = ctx.variant, nc = v.cells || 4, two = v.decks === 2, list = SEEDS[v.id] || SEEDS.classic;
  let PC = null, seed = pickSeed(list, 'freecell:' + v.id), S = deal(seed, v), hist = [], moves = 0, done = false, sure = false, L = null; const t0 = Date.now();
  stage.innerHTML = `<style>${CSS}</style><div class="fc-bar"><button class="btn sm line" id="fcU">Undo</button><button class="btn sm ghost" id="fcH">Hint</button><button class="btn sm line" id="fcG">Give up</button><span class="st">Moves <b id="fcM">0</b> · ${nc} free cells${two ? ' · 2 decks' : ''}</span></div><div class="fc-b" id="fcB"></div>`;
  const $ = s => stage.querySelector(s), B = $('#fcB');
  function geo() {
    const W = B.clientWidth, ph = W < 600, pad = ph ? 6 : 14, n = S.t.length, gap = ph ? (n > 8 ? 3 : 4) : 10, H = availH(B);
    let cw = Math.floor(Math.min(104, (W - 2 * pad - (n - 1) * gap) / n, H / 1.4 / 4)); const ch = Math.round(cw * 1.4);
    const nt = nc + S.f.length, sep = gap * 2; let tw = Math.floor(Math.min(cw, (W - 2 * pad - (nt - 1) * gap - sep) / nt)), rows = 1;
    if (tw < cw * .6 && tw < 56) { tw = cw; rows = 2; }
    const th = Math.round(tw * 1.4), slots = [];
    for (let i = 0; i < nc; i++) slots.push({ id: 'c' + i, x: pad + i * (tw + gap), y: pad, w: tw, h: th });
    const fy = rows === 2 ? pad + th + gap : pad, fx0 = W - pad - S.f.length * (tw + gap) + gap;
    for (let i = 0; i < S.f.length; i++) slots.push({ id: 'f' + i, x: fx0 + i * (tw + gap), y: fy, w: tw, h: th });
    const y0 = fy + th + (ph ? 10 : 18), x0 = Math.round((W - n * cw - (n - 1) * gap) / 2);
    for (let j = 0; j < n; j++) slots.push({ id: 't' + j, x: x0 + j * (cw + gap), y: y0, w: cw, h: 9999 });
    return { W, H, pad, cw, ch, tw, th, y0, slots };
  }
  function render() {
    if (!B.clientWidth) return; L = geo(); const { cw, ch, tw, th, slots, H, pad } = L, ts = `--cw:${tw}px;--ch:${th}px`; let h = '', maxY = 0;
    B.style.setProperty('--cw', cw + 'px'); B.style.setProperty('--ch', ch + 'px');
    for (const s of slots) { const st = s.id[0] === 't' ? `width:${cw}px;height:${ch}px` : `width:${tw}px;height:${th}px;${ts}`;
      h += `<div class="fc-s" style="left:${s.x}px;top:${s.y}px;${st}" data-p="${s.id}" data-i="-1">${s.id[0] === 'f' ? sv(+s.id.slice(1) % 4) : ''}</div>`; }
    S.cells.forEach((c, i) => { if (c >= 0) { const s = slots[i]; h += cardH(c, s.x, s.y, 1, `data-p="c${i}" data-i="0"`, '', ts); } });
    S.f.forEach((r, i) => { if (r) { const s = slots[nc + i]; h += cardH((i % 4) * 13 + r - 1, s.x, s.y, 1, '', '', ts); } });
    S.t.forEach((col, j) => { const s = slots[nc + S.f.length + j], off = col.length > 1 ? Math.min(Math.max(ch * .33, Math.min(26, ch * .5)), Math.max(ch * .21, (H - s.y - ch - pad) / (col.length - 1))) : 0;
      col.forEach((c, k) => { const y = s.y + k * off; h += cardH(c, s.x, y, 1, `data-p="t${j}" data-i="${k}"`); maxY = Math.max(maxY, y + ch); }); });
    B.innerHTML = h; B.style.height = Math.max(H, maxY + pad) + 'px'; $('#fcM').textContent = moves;
  }
  const runOK = (col, i) => { for (let k = i + 1; k < col.length; k++) if (!(RED(col[k]) !== RED(col[k - 1]) && R(col[k - 1]) === R(col[k]) + 1)) return false; return true; };
  const els = (p, i) => [...B.querySelectorAll(`[data-p="${p}"]`)].filter(e => e.classList.contains('fc-c') && +e.dataset.i >= i);
  function go(src, i, dst) {
    if (done) return false; const snap = JSON.stringify(S); if (!apply(S, src, i, dst)) return false;
    hist.push(snap); if (hist.length > 500) hist.shift(); moves++; auto(S); render(); check(); return true;
  }
  function check() {
    if (won(S)) { done = true; const s = Math.round((Date.now() - t0) / 1000); ctx.status('Solved! Every card is home.'); setTimeout(() => ctx.win({ score: moves, text: `Deal #${seed} solved in ${moves} moves (${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}).` }), 350); return; }
    ctx.status(legal(S).length ? `Deal #${seed} · Build each suit up from Ace to King. Tap a card to move it, or drag it.` : 'No moves left. Tap Undo, or Give up.');
  }
  function smart(p, i) {
    const col = p[0] === 't' ? S.t[+p.slice(1)] : null; if (col && !runOK(col, i)) return false;
    const last = !col || i === col.length - 1;
    if (last && go(p, i, 'f')) return true;
    const order = S.t.map((c, j) => j).filter(j => 't' + j !== p).sort((a, b) => (S.t[b].length ? 1 : 0) - (S.t[a].length ? 1 : 0));
    for (const j of order) { if (!S.t[j].length && col && i === 0) continue; if (go(p, i, 't' + j)) return true; }
    if (last && col) { const e = S.cells.indexOf(-1); if (e >= 0 && go(p, i, 'c' + e)) return true; }
    return false;
  }
  dnd(B, {
    pick: (p, i) => { if (done || i < 0) return null; if (p[0] === 'c') return els(p, 0); if (p[0] === 't') { const col = S.t[+p.slice(1)]; return runOK(col, i) ? els(p, i) : null; } return null; },
    tap: (p, i) => i >= 0 && (p[0] === 't' || p[0] === 'c') && smart(p, i),
    drop: (p, i, x, y) => { const s = hitSlot(L.slots, x, y); if (!s) return false; return go(p, i, s.id[0] === 'f' ? 'f' : s.id); },
  });
  $('#fcU').onclick = () => { if (done || !hist.length) return; S = JSON.parse(hist.pop()); moves++; render(); check(); };
  $('#fcG').onclick = () => { if (done) return; if (!sure) { sure = true; $('#fcG').textContent = 'Sure? Give up'; setTimeout(() => { sure = false; $('#fcG').textContent = 'Give up'; }, 2500); return; } done = true; ctx.lose({ title: 'Game over', text: `You gave up deal #${seed}. Every deal here can be won, so try another!` }); };
  $('#fcH').onclick = () => { if (done) return; ctx.status('Looking for a winning line…'); setTimeout(() => { const cur = JSON.stringify(S); let k = PC ? PC.st.indexOf(cur) : -1;
    if (k < 0) { const p = solve(S, two ? 250000 : 200000); if (!p) { ctx.status('No sure win found from here. Try Undo.'); return; }
      const T = JSON.parse(cur), st = []; for (const m of p) { st.push(JSON.stringify(T)); apply(T, ...m); auto(T); } PC = { st, p }; k = 0; }
    const [src, i, dst] = PC.p[k], c = src[0] === 't' ? S.t[+src.slice(1)][i] : S.cells[+src.slice(1)], e = els(src, i)[0]; if (e) e.classList.add('hint');
    ctx.status(`Hint: move the ${RK[c % 13]}${'♠♥♦♣'[SU(c)]} ${dst === 'f' ? 'home' : dst[0] === 'c' ? 'to a free cell' : S.t[+dst.slice(1)].length ? 'onto the ' + RK[S.t[+dst.slice(1)].at(-1) % 13] + '♠♥♦♣'[SU(S.t[+dst.slice(1)].at(-1))] : 'to the empty column'}.`); }, 30); };
  let lw = 0; const ro = new ResizeObserver(() => requestAnimationFrame(() => { if (B.clientWidth && B.clientWidth !== lw) { lw = B.clientWidth; render(); } })); ro.observe(B);
  render(); check();
  stage._freecell = { get S() { return S; }, get seed() { return seed; }, solve, apply, auto, legal, go, smart, center(p, i, ns) { const e = i >= 0 ? els(p, i)[0] : B.querySelector(`.fc-s[data-p="${p}"]`); if (!ns) e.scrollIntoView({ block: 'nearest' }); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + Math.min(r.height / 2, 14)]; } };
  return { destroy() { done = true; ro.disconnect(); } };
}

// Shell Stack (mahjong-style tile solitaire). Original Relaxtay tile faces: Waves, Palms and Suns 1-9, resort icons,
// flowers and sky tiles. Every deal is made by removing pairs from the full layout, so it always has a solution.
const C = { wave: '#017785', palm: '#014b54', sun: '#0d1517', ink: '#0d1517', cor: '#3fb8c6', gold: '#8a979a', leaf: '#014b54', b: '#017785' };
const rows = (z, dx, dy, m) => m.flatMap((row, r) => [...row].map((ch, c) => ch === '#' ? [2 * c + dx, 2 * r + dy, z] : null).filter(Boolean));
export const LAYOUTS = {
  resort: [...rows(0, 0, 0, ['.############..', '...########....', '..##########...', '.############..', '.############..', '..##########...', '...########....', '.############..']),
    [0, 7, 0], [26, 7, 0], [28, 7, 0], ...rows(1, 8, 2, Array(6).fill('######')), ...rows(2, 10, 4, Array(4).fill('####')), ...rows(3, 12, 6, ['##', '##']), [13, 7, 4]],
  pyramid: [...rows(0, 0, 0, Array(8).fill('########')), ...rows(1, 2, 2, Array(6).fill('######')), ...rows(2, 4, 4, Array(4).fill('####')), ...rows(3, 6, 6, ['##', '##'])],
  bridge: [...rows(0, 0, 0, ['###......###', '###......###', '############', '############', '###......###', '###......###']),
    ...rows(1, 1, 1, ['##.......##', '##.......##', '###########', '##.......##', '##.......##']), ...rows(2, 2, 2, ['#........#', '#........#', '#........#']), [11, 5, 2]],
  fortress: [...rows(0, 0, 0, ['##########', '#........#', '#.######.#', '#.######.#', '#.######.#', '#.######.#', '#........#', '##########']),
    ...rows(1, 0, 0, ['##########', ...Array(6).fill('#........#'), '##########']), ...rows(1, 6, 6, ['####', '####']),
    [0, 0, 2], [18, 0, 2], [0, 14, 2], [18, 14, 2], [9, 0, 2], [9, 14, 2], [8, 7, 2], [10, 7, 2]],
  lagoon: [...rows(0, 0, 0, ['..######..', '.########.', '###....###', '##..##..##', '##..##..##', '###....###', '.########.', '..######..']),
    ...rows(1, 0, 0, ['...####...', '..........', '..........', '#...##...#', '#...##...#', '..........', '..........', '...####...']), [7, 0, 2], [11, 0, 2], [7, 14, 2], [11, 14, 2]],
  starfish: [...rows(0, 0, 0, ['.....#.....', '....###....', '#..#####..#', '###########', '.#########.', '..#######..', '.####.####.', '###.....###', '##.......##']),
    ...rows(1, 1, 2, ['....#.....', '...###....', '..#####...', '..#####...', '..##.##...']), [9, 5, 2], [7, 7, 2], [11, 7, 2], [9, 9, 2]],
  cabana: [...rows(0, 0, 0, Array(4).fill('########')), ...rows(1, 2, 2, ['######', '######']), ...rows(2, 4, 3, ['####'])],
};
// faces: 0-26 suits (wave/palm/sun x 1-9), 27-30 resort icons, 31-33 house icons, 34-37 flowers (match each other), 38-41 sky (match each other)
export const keyOf = f => f >= 38 ? 'S' : f >= 34 ? 'F' : f;
const num = (n, c) => `<text x="30" y="37" text-anchor="middle" font-size="31" font-weight="800" font-family="Manrope,sans-serif" fill="${c}">${n}</text>`;
const ICON = {
  wave: c => `<g fill="none" stroke="${c}" stroke-width="4.5" stroke-linecap="round"><path d="M9 54c4-5 8-5 11 0s7 5 10 0 7-5 10 0 7 5 11 0"/><path d="M9 66c4-5 8-5 11 0s7 5 10 0 7-5 10 0 7 5 11 0"/></g>`,
  palm: c => `<path d="M29 74c0-8 1-14 4-21" stroke="#0d1517" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M33 52c-6-6-15-6-19 0 6-2 12-1 19 0zM33 52c6-6 15-6 19 0-6-2-12-1-19 0zM33 52c-1-7 2-12 8-14-3 5-5 9-8 14zM33 52c-6-4-8-9-5-14 0 5 2 9 5 14z" fill="${c}"/>`,
  sun: c => `<circle cx="30" cy="60" r="8" fill="${c}"/><path d="M30 44v4M30 72v4M14 60h4M42 60h4M19 49l3 3M38 68l3 3M41 49l-3 3M22 68l-3 3" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`,
};
const HON = [
  `<circle cx="21" cy="27" r="10" fill="none" stroke="${C.ink}" stroke-width="6"/><path d="M28 34l17 17M37 43l6-6M43 49l5-5" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>`,   // key
  `<ellipse cx="30" cy="48" rx="25" ry="9" fill="${C.gold}"/><path d="M15 46c0-18 30-18 30 0z" fill="${C.gold}"/><path d="M15 42h30" stroke="${C.cor}" stroke-width="4.5"/>`,   // sunhat
  `<circle cx="30" cy="40" r="20" fill="${C.cor}"/><circle cx="30" cy="40" r="8" fill="#fff"/><path d="M14 29l7 5M46 29l-7 5M14 51l7-5M46 51l-7-5" stroke="#fff" stroke-width="5"/>`,   // pool float
  `<g stroke="${C.leaf}" stroke-width="8" stroke-linecap="round" fill="none"><path d="M30 64V18"/><path d="M30 46h-9V32"/><path d="M30 38h9V26"/></g><path d="M16 66h28" stroke="#8a979a" stroke-width="4" stroke-linecap="round"/>`,   // cactus
  `<path d="M30 16L10 66h40z" fill="${C.b}"/><path d="M30 16l-6-8M30 16l6-8" stroke="${C.b}" stroke-width="3" stroke-linecap="round"/><path d="M30 42l-7 24h14z" fill="#fff"/>`,   // teepee
  `<path d="M8 40L30 20l22 20" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M13 38h34v28H13z" fill="${C.b}"/><rect x="25" y="48" width="10" height="18" fill="#fff"/>`,   // house
  `<path d="M30 66L9 36c5-14 37-14 42 0z" fill="#3fb8c6"/><path d="M30 66L18 28M30 66V24M30 66l12-38" stroke="#fff" stroke-width="2.5"/>`,   // shell
];
const flower = (c, d) => `<rect x="5" y="5" width="50" height="70" rx="6" fill="#eef7f8"/><g fill="${c}">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="30" cy="27" rx="8" ry="12" transform="rotate(${a} 30 40)"/>`).join('')}</g><circle cx="30" cy="40" r="6" fill="${d}"/>`;
const SKY = [
  `<path d="M12 56a18 18 0 0 1 36 0z" fill="${C.gold}"/><path d="M8 58h44M14 66h32" stroke="${C.b}" stroke-width="4" stroke-linecap="round"/>`,
  `<circle cx="30" cy="40" r="13" fill="${C.gold}"/><path d="M30 14v6M30 60v6M4 40h6M50 40h6M12 22l4 4M44 54l4 4M48 22l-4 4M16 54l-4 4" stroke="${C.gold}" stroke-width="4" stroke-linecap="round"/>`,
  `<path d="M12 50a18 18 0 0 1 36 0z" fill="${C.cor}"/><path d="M8 52h44M14 60h32M20 68h20" stroke="${C.cor}" stroke-width="4" stroke-linecap="round" opacity=".7"/>`,
  `<path d="M38 18a20 20 0 1 0 6 36A16 16 0 0 1 38 18z" fill="#014b54"/><circle cx="16" cy="22" r="2" fill="#014b54"/><circle cx="46" cy="64" r="2.5" fill="#014b54"/>`,
];
export function faceSvg(f) {
  if (f < 27) { const s = ['wave', 'palm', 'sun'][Math.floor(f / 9)]; return num(f % 9 + 1, C[s]) + ICON[s](C[s]); }
  if (f < 34) return HON[f - 27];
  if (f < 38) return flower(['#017785', '#3fb8c6', '#0d1517', '#014b54'][f - 34], ['#0d1517', '#fff', '#3fb8c6', '#fff'][f - 34]);
  return `<rect x="5" y="5" width="50" height="70" rx="6" fill="#eef7f8"/>` + SKY[f - 38];
}
// geometry: who covers whom
export function links(P) {
  const n = P.length, up = P.map(() => []), L = P.map(() => []), R = P.map(() => []);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { if (i === j) continue; const [ax, ay, az] = P[i], [bx, by, bz] = P[j];
    if (Math.abs(ay - by) >= 2) continue;
    if (bz === az + 1 && Math.abs(ax - bx) < 2) up[i].push(j);
    if (bz === az && bx === ax - 2) L[i].push(j); if (bz === az && bx === ax + 2) R[i].push(j); }
  return { up, L, R };
}
export const isFree = (G, alive, i) => alive[i] && !G.up[i].some(j => alive[j]) && (!G.L[i].some(j => alive[j]) || !G.R[i].some(j => alive[j]));
// remove random free pairs from the layout until it is empty; the order is a winning line
export function planOrder(G, alive0) {
  for (let t = 0; t < 400; t++) {
    const alive = alive0.slice(), order = []; let left = alive.filter(Boolean).length, ok = true;
    while (left) { const fr = []; alive.forEach((a, i) => { if (isFree(G, alive, i)) fr.push(i); }); if (fr.length < 2) { ok = false; break; }
      const pick = () => { let tot = 0; const w = fr.map(i => (tot += 1 + G.z[i] * 2)); const r = Math.random() * tot; return fr[w.findIndex(x => x > r)]; };
      const a = pick(); let b; do b = pick(); while (b === a); alive[a] = alive[b] = false; order.push([a, b]); left -= 2; }
    if (ok) return order;
  }
  return null;
}
const shuf = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function pairPool(n) {
  const p = []; for (let f = 0; f < 34; f++) p.push([f, f], [f, f]); p.push([34, 35], [36, 37], [38, 39], [40, 41]);
  shuf(p); const out = []; for (let i = 0; out.length < n / 2; i++) out.push(p[i % p.length]); return out;
}
export function deal(name) {
  const P = LAYOUTS[name] || LAYOUTS.resort, G = links(P); G.z = P.map(p => p[2]);
  const alive = P.map(() => true), order = planOrder(G, alive), faces = Array(P.length).fill(0);
  pairPool(P.length).forEach(([a, b], k) => { faces[order[k][0]] = a; faces[order[k][1]] = b; });
  return { P, G, faces, alive, plan: order };
}
export function freePairs(S) {
  const fr = S.alive.map((a, i) => i).filter(i => isFree(S.G, S.alive, i)), out = [];
  for (let x = 0; x < fr.length; x++) for (let y = x + 1; y < fr.length; y++) if (keyOf(S.faces[fr[x]]) === keyOf(S.faces[fr[y]])) out.push([fr[x], fr[y]]);
  return out;
}
export function reshuffle(S) {   // re-deal the remaining tiles so they can still be cleared
  const order = planOrder(S.G, S.alive); if (!order) return false;
  const left = S.alive.map((a, i) => a ? S.faces[i] : null).filter(f => f != null), groups = {};
  left.forEach(f => (groups[keyOf(f)] = groups[keyOf(f)] || []).push(f));
  const pairs = shuf(Object.values(groups).flatMap(g => { shuf(g); const o = []; for (let i = 0; i < g.length; i += 2) o.push([g[i], g[i + 1]]); return o; }));
  order.forEach(([a, b], k) => { S.faces[a] = pairs[k][0]; S.faces[b] = pairs[k][1]; }); S.plan = order; return true;
}
export function mount(stage, ctx) {
  const v = ctx.variant, S = deal(v.layout || 'resort'), N = S.P.length, hist = [];
  let sel = -1, shuffles = v.shuffles ?? 3, hints = 0, undos = 0, done = false, zoom = 0, W = 40, fits = true;
  const t0 = Date.now();
  stage.innerHTML = `<style>
  .mj-bar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:0 0 10px}.mj-bar .k{font-weight:700;color:var(--muted);margin-left:auto}.mj-bar .k b{color:var(--brand-dd)}
  .mj-wrap{position:relative;overflow:auto;-webkit-touch-callout:none;user-select:none;-webkit-user-select:none;border-radius:22px;background:radial-gradient(120% 100% at 50% 0%,#eef8f9,#d3ecef);box-shadow:inset 0 0 0 1px var(--t200);-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y;overscroll-behavior:contain}
  .mj-board{position:relative;margin:0 auto}
  .mj-t{position:absolute;border-radius:calc(var(--w)*.13);background:linear-gradient(160deg,#fff 60%,#f1f6f6);box-shadow:calc(var(--w)*.05) calc(var(--w)*.07) 0 #9ccdd3,calc(var(--w)*.09) calc(var(--w)*.12) calc(var(--w)*.12) rgba(1,75,84,.28),inset 0 0 0 1px #cfe3e5;cursor:pointer;transition:transform .12s,opacity .2s;-webkit-tap-highlight-color:transparent}
  .mj-t svg{position:absolute;inset:3%;width:94%;height:94%;display:block;pointer-events:none}
  .mj-t.blk{background:linear-gradient(160deg,#eef3f3 60%,#e1eaea)}.mj-t.blk svg{opacity:.62}
  .mj-t.sel{transform:translateY(-3px);box-shadow:0 0 0 3px var(--brand),calc(var(--w)*.05) calc(var(--w)*.07) 0 #7cbac2,0 8px 18px rgba(1,75,84,.35)}
  .mj-t.hint{animation:mjh .7s 2}@keyframes mjh{50%{box-shadow:0 0 0 4px #0d1517,0 0 18px rgba(1,119,133,.6)}}
  .mj-t.sh{animation:mjs .25s}@keyframes mjs{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
  .mj-t.gone{opacity:0;transform:scale(.6);pointer-events:none}
  .mj-btn.hot{background:#0d1517;color:#fff;border-color:#0d1517}
  .mjx-logo{display:block;width:132px;height:34px;background:url(/play-preview/img/logo.png) center/contain no-repeat;margin:12px auto 4px;flex:none}
  </style><div class="mj-bar"><button class="btn sm ghost" id="mjH">Hint</button><button class="btn sm ghost mj-btn" id="mjS">Shuffle · ${shuffles}</button><button class="btn sm line" id="mjU">Undo</button><button class="btn sm line" id="mjZ">Zoom</button><span class="k">Tiles <b id="mjL">${N}</b></span></div>
  <div class="mj-wrap" id="mjW"><div class="mj-board" id="mjB"></div></div><span class="mjx-logo" role="img" aria-label="Relaxtay"></span>`;
  const $ = s => stage.querySelector(s), B = $('#mjB'), WR = $('#mjW');
  const maxX = Math.max(...S.P.map(p => p[0])) + 2, maxY = Math.max(...S.P.map(p => p[1])) + 2, maxZ = Math.max(...S.P.map(p => p[2]));
  const els = S.P.map((p, i) => { const e = document.createElement('div'); e.className = 'mj-t'; e.dataset.i = i; e.style.zIndex = p[2] * 10000 + p[1] * 100 + p[0]; B.appendChild(e); return e; });
  const drawFace = i => { els[i].innerHTML = `<svg viewBox="0 0 60 80" aria-hidden="true">${faceSvg(S.faces[i])}</svg>`; els[i].dataset.f = S.faces[i]; };
  for (let i = 0; i < N; i++) drawFace(i);
  function layout() {
    const narrow = innerWidth < 700, aw = WR.parentElement.clientWidth - 16, top = WR.getBoundingClientRect().top + scrollY;
    const lg = stage.querySelector('.mjx-logo'), lgH = lg ? lg.getBoundingClientRect().height + 16 : 0, ah = Math.max(220, __f3Lim() - top - lgH - 4)   /* fit3-20261108: room under the header, above the tab bar / home bar */, rw = maxX / 2 + maxZ * .12 + .2, rh = maxY / 2 * 1.3 + maxZ * .12 + .2;
    const fit = Math.max(18, Math.min(aw / rw, ah / rh, 72)), big = Math.max(narrow ? 40 : 56, fit * 1.5);
    W = zoom === 1 ? big : fit;   // the whole layout always fits by default (no tile off-screen); Zoom makes it bigger and scrollable
    const H = W * 1.3, d = W * .12, pad = 8;
    WR.style.maxHeight = (ah + 8) + 'px'; B.style.width = Math.ceil(rw * W + pad * 2) + 'px'; B.style.height = Math.ceil(maxY / 2 * H + maxZ * d + pad * 2 + W * .2) + 'px'; B.style.setProperty('--w', W + 'px');
    S.P.forEach(([x, y, z], i) => { const s = els[i].style; s.width = W + 'px'; s.height = H + 'px'; s.left = (pad + maxZ * d + x * W / 2 - z * d) + 'px'; s.top = (pad + maxZ * d + y * H / 2 - z * d) + 'px'; });
    WR.scrollLeft = (WR.scrollWidth - WR.clientWidth) / 2; fits = WR.scrollWidth <= WR.clientWidth + 1 && WR.scrollHeight <= WR.clientHeight + 1; WR.style.touchAction = fits ? 'none' : 'pan-x pan-y'; $('#mjZ').textContent = W > fit + 1 ? 'Fit' : 'Zoom'; $('#mjZ').hidden = big <= fit + 1;
  }
  function refresh() {
    for (let i = 0; i < N; i++) { els[i].classList.toggle('gone', !S.alive[i]); els[i].classList.toggle('blk', S.alive[i] && !isFree(S.G, S.alive, i)); els[i].classList.toggle('sel', i === sel); }
    const left = S.alive.filter(Boolean).length; $('#mjL').textContent = left; $('#mjS').textContent = 'Shuffle · ' + shuffles; $('#mjS').disabled = !shuffles || !left;
    if (!left) return; const n = freePairs(S).length; $('#mjS').classList.toggle('hot', !n && shuffles > 0);
    if (!n) { if (shuffles > 0) ctx.status(`No matching free tiles left. Tap Shuffle (${shuffles} left) or Undo.`);
      else { done = true; ctx.status('No moves and no shuffles left.'); setTimeout(() => ctx.lose({ title: 'No more moves', text: `${left} tiles were left. Try again: clear the tall stacks early.` }), 500); } }
    else ctx.status(`${v.name}: ${left} tiles left · ${n} match${n === 1 ? '' : 'es'} open. Tap two free tiles that match.`);
  }
  function tap(i) {
    if (done || !S.alive[i]) return;
    if (!isFree(S.G, S.alive, i)) { els[i].classList.remove('sh'); void els[i].offsetWidth; els[i].classList.add('sh'); ctx.status('That tile is blocked. A tile is free when nothing is on top and its left or right side is open.'); return; }
    if (sel === i) { sel = -1; return refresh(); }
    if (sel >= 0 && keyOf(S.faces[sel]) === keyOf(S.faces[i])) {
      hist.push({ faces: S.faces.slice(), alive: S.alive.slice(), shuffles }); S.alive[sel] = S.alive[i] = false; sel = -1; refresh();
      if (!S.alive.some(Boolean)) { done = true; const secs = Math.round((Date.now() - t0) / 1000), score = Math.max(100, 1000 + N * 5 - hints * 40 - undos * 10 - (3 - shuffles) * 80);
        ctx.status('Board cleared!'); setTimeout(() => ctx.win({ score, text: `All ${N} tiles cleared in ${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}${hints ? ` with ${hints} hint${hints > 1 ? 's' : ''}` : ''}.` }), 350); }
      return;
    }
    sel = i; refresh();
  }
  // Touch: a tile is picked when the finger lifts, even after a small slip (iOS drops the click then); a real swipe on a zoomed board pans it instead.
  let press = null, lastPress = 0;
  const tileAt = (x, y) => { const el = document.elementFromPoint(x, y), t = el && el.closest && el.closest('.mj-t'); return t && B.contains(t) && !t.classList.contains('gone') ? t : null; };
  const pEnd = () => { if (press) press.t.classList.remove('tdov'); press = null; removeEventListener('pointermove', pMv); removeEventListener('pointerup', pUp); removeEventListener('pointercancel', pEnd); };
  const pMv = e => { if (!press || e.pointerId !== press.id) return; if (fits) e.preventDefault(); if (Math.hypot(e.clientX - press.x, e.clientY - press.y) > (fits ? 18 : 10)) pEnd(); };
  const pUp = e => { if (!press || e.pointerId !== press.id) return; const t = (Math.hypot(e.clientX - press.x, e.clientY - press.y) > 4 && tileAt(e.clientX, e.clientY)) || press.t; pEnd(); lastPress = Date.now(); tap(+t.dataset.i); };
  B.addEventListener('pointerdown', e => { if (e.button > 0 || e.isPrimary === false) return; const t = e.target.closest && e.target.closest('.mj-t'); if (!t || !B.contains(t)) return; pEnd();
    if (fits) e.preventDefault(); try { t.releasePointerCapture && t.releasePointerCapture(e.pointerId); } catch (_) { }
    press = { id: e.pointerId, t, x: e.clientX, y: e.clientY }; t.classList.add('tdov');
    addEventListener('pointermove', pMv, { passive: false }); addEventListener('pointerup', pUp); addEventListener('pointercancel', pEnd); });
  B.addEventListener('click', e => { const t = e.target.closest('.mj-t'); if (!t) return; if (Date.now() - lastPress < 700) return; tap(+t.dataset.i); });
  B.addEventListener('contextmenu', e => e.preventDefault());
  WR.addEventListener('touchmove', e => { if (fits && e.cancelable) e.preventDefault(); }, { passive: false });
  $('#mjH').onclick = () => { if (done) return; const p = freePairs(S); if (!p.length) return refresh(); hints++; const [a, b] = p[Math.floor(Math.random() * p.length)];
    [a, b].forEach(i => { els[i].classList.remove('hint'); void els[i].offsetWidth; els[i].classList.add('hint'); els[i].scrollIntoView({ block: 'nearest', inline: 'nearest' }); }); };
  $('#mjS').onclick = () => { if (done || !shuffles) return; hist.push({ faces: S.faces.slice(), alive: S.alive.slice(), shuffles }); shuffles--; sel = -1;
    if (!reshuffle(S)) { ctx.status('These tiles can’t all be cleared any more.'); } for (let i = 0; i < N; i++) if (S.alive[i]) drawFace(i); refresh(); };
  $('#mjU').onclick = () => { if (done || !hist.length) return; const h = hist.pop(); S.faces = h.faces; S.alive = h.alive; shuffles = h.shuffles; undos++; sel = -1; for (let i = 0; i < N; i++) drawFace(i); refresh(); };
  $('#mjZ').onclick = () => { zoom = W > 0 && $('#mjZ').textContent === 'Fit' ? 2 : 1; layout(); };
  const onR = () => layout(); addEventListener('resize', onR);
  layout(); refresh();
  stage._mahjong = { S, tap, freePairs: () => freePairs(S), isFree: i => isFree(S.G, S.alive, i), el: i => els[i], plan: () => S.plan.filter(([a, b]) => S.alive[a] && S.alive[b]) };
  function __f3Run() { layout(); }
  const __f3off = __f3Attach(stage, __f3Run);   /* fit3-20261108 */
  return { destroy() { __f3off(); done = true; pEnd(); removeEventListener('resize', onR); } };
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

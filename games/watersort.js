// Sunset Sort (new games update, Nov 27 2026): the classic pour puzzle, Relaxtay style. Tap a bottle, then another,
// to pour the top color across. You can pour onto the same color or into an empty bottle. Sort every bottle to one
// color to win. Undo takes a pour back; levels are shuffled and checked to have a solution.
import { rng, shuffle, css, pop, good, bad, fanfare } from './nkit.js';
const CAP = 4;
const COLS = ['#ff5a5f', '#f2b84b', '#2fa36b', '#3f8cff', '#7b5cd6', '#ff8ab3', '#e2622b', '#17b8a6', '#f3e3c3'];
const key = t => t.map(x => x.join('')).join('|');
function topRun(t) { if (!t.length) return null; const c = t[t.length - 1]; let n = 0; for (let i = t.length - 1; i >= 0 && t[i] === c; i--) n++; return { c, n }; }
function moves(tubes) {
  const out = [];
  tubes.forEach((t, i) => { const r = topRun(t); if (!r) return; if (r.n === t.length && t.length === CAP) return;
    tubes.forEach((u, j) => { if (i === j || u.length >= CAP) return; const ru = topRun(u); if (ru && ru.c !== r.c) return;
      if (!u.length && t.every(x => x === r.c)) return; out.push([i, j]); }); });
  return out;
}
function pour(tubes, i, j) { const t = tubes[i], u = tubes[j], r = topRun(t); if (!r) return 0;
  const n = Math.min(r.n, CAP - u.length); for (let k = 0; k < n; k++) u.push(t.pop()); return n; }
function solvable(tubes, cap) {
  const seen = new Set(), q = [tubes.map(t => t.slice())]; let tested = 0;
  while (q.length && tested < cap) {
    const st = q.shift(); tested++;
    if (st.every(t => !t.length || (t.length === CAP && t.every(x => x === t[0])))) return true;
    const k0 = key(st); if (seen.has(k0)) continue; seen.add(k0);
    for (const [i, j] of moves(st)) { const nx = st.map(t => t.slice()); pour(nx, i, j); q.push(nx); }
  }
  return false;
}
export function mount(stage, ctx) {
  const L = Math.max(1, Math.min(20, +String(ctx.variant.id).replace(/\D/g, '') || 1));
  const C = Math.min(3 + Math.ceil(L / 2), 8), spare = L >= 12 ? 1 : 2;
  const R = rng(L * 547 + 29);
  let tubes = null;
  for (let tryN = 0; tryN < 30 && !tubes; tryN++) {
    const units = shuffle(rng(L * 91 + tryN * 7 + 3), Array.from({ length: C * CAP }, (_, i) => Math.floor(i / CAP)));
    const t = Array.from({ length: C + spare }, () => []);
    for (let i = 0; i < C; i++) for (let k = 0; k < CAP; k++) t[i].push(units[i * CAP + k]);
    if (t.some(x => x.every(v => v === x[0]))) continue; // not pre-solved
    if (solvable(t.map(x => x.slice()), 60000)) tubes = t;
  }
  if (!tubes) { const units = shuffle(R, Array.from({ length: C * CAP }, (_, i) => Math.floor(i / CAP)));
    tubes = Array.from({ length: C + spare }, () => []); for (let i = 0; i < C; i++) for (let k = 0; k < CAP; k++) tubes[i].push(units[i * CAP + k]); }
  let sel = -1, movesN = 0, done = false; const hist = [];
  css('ws-css', `.ws-grid{display:flex;flex-wrap:wrap;gap:14px 18px;justify-content:center;max-width:560px;margin:0 auto}
  .ws-tube{width:52px;height:172px;border:3px solid #9fc9cf;border-top-width:1px;border-radius:10px 10px 26px 26px;background:rgba(255,255,255,.5);display:flex;flex-direction:column-reverse;overflow:hidden;cursor:pointer;transition:transform .12s,box-shadow .12s;padding:3px}
  .ws-tube.sel{transform:translateY(-12px);box-shadow:0 8px 18px rgba(1,75,84,.3);border-color:#017785}
  .ws-tube.done{border-color:#2fa36b}
  .ws-l{flex:1;margin-top:2px;border-radius:4px}
  .ws-bar{display:flex;gap:10px;justify-content:center;align-items:center;margin-bottom:12px;font-weight:800;color:var(--brand-dd,#014b54)}
  .ws-undo{border:0;border-radius:99px;padding:6px 14px;background:#fff;box-shadow:var(--sh,0 2px 8px rgba(0,0,0,.12));font-weight:800;color:var(--brand-dd,#014b54)}`);
  stage.innerHTML = `<div class="ws-bar"><span id="wsM">0 pours</span><button class="ws-undo" id="wsU" type="button">Undo</button></div><div class="ws-grid" id="wsG"></div>`;
  const G = stage.querySelector('#wsG');
  const uni = t => t.length === CAP && t.every(x => x === t[0]);
  function draw() {
    G.innerHTML = '';
    tubes.forEach((t, i) => { const d = document.createElement('div');
      d.className = 'ws-tube' + (i === sel ? ' sel' : '') + (uni(t) ? ' done' : '');
      d.innerHTML = t.map(c => `<div class="ws-l" style="background:${COLS[c]}"></div>`).join('');
      d.addEventListener('click', () => tap(i)); G.appendChild(d); });
    stage.querySelector('#wsM').textContent = movesN + (movesN === 1 ? ' pour' : ' pours');
  }
  function winCheck() { if (tubes.every(t => !t.length || uni(t))) { done = true; fanfare(); ctx.status(`Every bottle is one color, in ${movesN} pours!`);
    setTimeout(() => ctx.win({ text: `Sorted in ${movesN} pours.`, score: Math.max(150, 1500 - movesN * 5) }), 800); } }
  function tap(i) {
    if (done) return;
    if (sel < 0) { if (tubes[i].length) { sel = i; pop(); draw(); } return; }
    if (i === sel) { sel = -1; draw(); return; }
    const r = topRun(tubes[sel]), u = tubes[i], ru = topRun(u);
    if (!r || u.length >= CAP || (ru && ru.c !== r.c)) { bad(); sel = tubes[i].length ? i : -1; draw(); return; }
    hist.push(tubes.map(t => t.slice())); pour(tubes, sel, i); movesN++; good(); sel = -1; draw(); winCheck();
  }
  stage.querySelector('#wsU').addEventListener('click', () => { if (done || !hist.length) return; tubes = hist.pop(); movesN = Math.max(0, movesN - 1); sel = -1; draw(); });
  ctx.status(`Level ${L}: pour colors between bottles until each bottle holds a single color. Two pours: pick a bottle, then where to pour.`);
  draw();
  return { destroy() { } };
}

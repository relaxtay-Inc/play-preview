// Pool Pipes (new games update, Nov 27 2026): tap a pipe piece to turn it, and join the whole pool plumbing back together.
// Every level is a scrambled connected pipe tree, so it always has a solution: a piece is right when every open end meets
// a neighbor's open end. Level number sets the grid size (5x5 up to 9x9) and how many T and + junctions the tree uses.
import { rng, css, pop, good, fanfare } from './nkit.js';
const DIRS = [[-1, 0], [0, 1], [1, 0], [0, -1]]; // up right down left
const SHAPES = { end: [1, 0, 0, 0], straight: [1, 0, 1, 0], elbow: [1, 1, 0, 0], tee: [1, 1, 1, 0], plus: [1, 1, 1, 1] };
function rot(s, k) { let o = s.slice(); for (let i = 0; i < k; i++) o = [o[3], o[0], o[1], o[2]]; return o; }
function keyOf(open) { for (const [k, v] of Object.entries(SHAPES)) for (let r = 0; r < 4; r++) if (rot(v, r).join() === open.join()) return k + ':' + r; return null; }
function svg(shape) {
  const p = 'M50 50', c = '#7fd0d8', w = 16;
  const arms = { up: `<rect x="42" y="0" width="16" height="54" rx="8" fill="${c}"/>`, right: `<rect x="46" y="42" width="54" height="16" rx="8" fill="${c}"/>`, down: `<rect x="42" y="46" width="16" height="54" rx="8" fill="${c}"/>`, left: `<rect x="0" y="42" width="54" height="16" rx="8" fill="${c}"/>` };
  let inner = '';
  if (shape === 'end') inner = arms.up + `<circle cx="50" cy="50" r="17" fill="${c}"/><circle cx="50" cy="50" r="8" fill="#014b54"/>`;
  else if (shape === 'straight') inner = `<rect x="42" y="0" width="16" height="100" rx="8" fill="${c}"/>`;
  else if (shape === 'elbow') inner = arms.up + arms.right + `<circle cx="50" cy="50" r="9" fill="${c}"/>`;
  else if (shape === 'tee') inner = arms.up + arms.left + arms.right + `<circle cx="50" cy="50" r="9" fill="${c}"/>`;
  else inner = arms.up + arms.right + arms.down + arms.left + `<circle cx="50" cy="50" r="9" fill="${c}"/>`;
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${inner}</svg>`;
}
function makeLevel(size, tees, seed) {
  // random spanning tree over the grid, biased to extra junctions by picking frontier cells at random
  const R = rng(seed), n = size * size, at = (r, c) => r * size + c;
  const seen = new Array(n).fill(false), open = Array.from({ length: n }, () => [0, 0, 0, 0]);
  const start = Math.floor(R() * n); seen[start] = true;
  const frontier = [start];
  while (frontier.length) {
    const i = Math.floor(R() * frontier.length), cell = frontier[i], r = Math.floor(cell / size), c = cell % size;
    const opts = [];
    for (let d = 0; d < 4; d++) { const nr = r + DIRS[d][0], nc = c + DIRS[d][1]; if (nr >= 0 && nr < size && nc >= 0 && nc < size && !seen[at(nr, nc)]) opts.push([d, at(nr, nc)]); }
    if (!opts.length) { frontier.splice(i, 1); continue; }
    const [d, nb] = opts[Math.floor(R() * opts.length)];
    open[cell][d] = 1; open[nb][(d + 2) % 4] = 1; seen[nb] = true; frontier.push(nb);
  }
  // bump junction count: add a few extra connections (cycles) for harder levels
  let extra = tees;
  while (extra-- > 0) { const cell = Math.floor(R() * n), r = Math.floor(cell / size), c = cell % size, d = Math.floor(R() * 4);
    const nr = r + DIRS[d][0], nc = c + DIRS[d][1]; if (nr < 0 || nr >= size || nc < 0 || nc >= size) continue;
    const nb = at(nr, nc); if (!open[cell][d]) { open[cell][d] = 1; open[nb][(d + 2) % 4] = 1; } }
  const pump = start;
  return open.map((o, i) => ({ want: o, cur: o.slice(), rot: 0, pump: i === pump }));
}
export function mount(stage, ctx) {
  const L = Math.max(1, Math.min(20, +String(ctx.variant.id).replace(/\D/g, '') || 1));
  const size = L <= 3 ? 5 : L <= 7 ? 6 : L <= 12 ? 7 : L <= 17 ? 8 : 9, tees = Math.floor(L / 3);
  css('pipes-css', `.pp-grid{display:grid;gap:5px;width:min(100%,560px);margin:0 auto;touch-action:manipulation}
  .pp-cell{aspect-ratio:1;border-radius:14px;background:var(--t50,#e6f2f3);display:flex;align-items:center;justify-content:center;cursor:pointer;border:0;padding:8%;transition:transform .12s ease,background .2s}
  .pp-cell svg{width:100%;height:100%;transition:transform .16s ease;pointer-events:none}
  .pp-cell:active{transform:scale(.94)}.pp-cell.ok{background:#d5efe0}.pp-cell.pump{background:#017785}
  .pp-moves{text-align:center;font-weight:800;color:var(--brand-dd,#014b54);font-size:15px;min-height:22px}`);
  let tiles = makeLevel(size, tees, L * 77 + 13), moves = 0, done = false;
  const scramble = rng(L * 913 + 5);
  tiles.forEach(t => { const r = Math.floor(scramble() * 4); t.rot = r; t.cur = rot(t.want, r); });
  if (solved()) tiles[0].cur = rot(tiles[0].cur, 1), tiles[0].rot = (tiles[0].rot + 1) % 4; // never start solved
  stage.innerHTML = `<div class="pp-moves" id="ppM">0 turns</div><div class="pp-grid" id="ppG" style="grid-template-columns:repeat(${size},1fr)"></div>`;
  const G = stage.querySelector('#ppG');
  function sides(t) { return t.cur; }
  function solved() {
    for (let i = 0; i < tiles.length; i++) { const r = Math.floor(i / size), c = i % size, t = tiles[i];
      for (let d = 0; d < 4; d++) { const nr = r + DIRS[d][0], nc = c + DIRS[d][1], o = sides(t)[d];
        if (nr < 0 || nr >= size || nc < 0 || nc >= size) { if (o) return false; continue; }
        if (!!o !== !!sides(tiles[nr * size + nc])[(d + 2) % 4]) return false; } }
    return true;
  }
  function draw() {
    G.innerHTML = '';
    tiles.forEach((t, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'pp-cell' + (t.pump ? ' pump' : '');
      const kr = keyOf(t.cur) || 'plus:0', shape = kr.split(':')[0];
      b.innerHTML = svg(shape); b.setAttribute('aria-label', 'Pipe piece. Tap to turn.');
      b.firstChild.style.transform = `rotate(${+kr.split(':')[1] * 90}deg)`;
      b.addEventListener('click', () => { if (done) return; t.rot = (t.rot + 1) % 4; t.cur = rot(t.cur, 1); moves++;
        stage.querySelector('#ppM').textContent = moves + (moves === 1 ? ' turn' : ' turns'); pop();
        b.firstChild.style.transform = `rotate(${+(keyOf(t.cur) || 'plus:0').split(':')[1] * 90}deg)`;
        if (solved()) { done = true; good(); fanfare(); [...G.children].forEach(c => c.classList.add('ok')); ctx.status(`All the pipes are connected in ${moves} turns!`);
          setTimeout(() => ctx.win({ text: `You fixed the plumbing in ${moves} turns.`, score: Math.max(100, 1200 - moves * 12) }), 900); } });
      G.appendChild(b);
    });
  }
  ctx.status(`Turn the pieces until every pipe end meets another. The pump piece is dark teal.`);
  draw();
  return { destroy() { } };
}

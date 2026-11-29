// Tile Swap Postcard (more games wave 2, Nov 27 2026): a beach postcard is cut into tiles and shuffled. Swap any
// two tiles until the picture is whole again. Fewer moves means more points.
import { rng, shuffle, css, pop, fanfare, onSwipe } from './nkit.js';
const SCENES = [
  { name: 'Sunset', cols: ['#f7b267', '#f4845f', '#e0434a', '#a15c8f', '#7b5cd6', '#4a3390', '#f2b84b', '#e9a52e', '#c23a40'] },
  { name: 'Lagoon', cols: ['#bfe9ee', '#7fd0d8', '#3fa7b3', '#017785', '#015c66', '#014b54', '#2fa36b', '#1d6b43', '#e8ddc8'] },
  { name: 'Pool Day', cols: ['#e6f2f3', '#bfe9ee', '#7fd0d8', '#3fa7b3', '#f2b84b', '#e9a52e', '#e0434a', '#c23a40', '#fff'] },
];
export function mount(stage, ctx) {
  const V = ctx.variant || {}, N = V.n || 3;
  const R = rng(Date.now() % 100000);
  const scene = SCENES[Math.floor(R() * SCENES.length)];
  const total = N * N;
  let tiles = Array.from({ length: total }, (_, i) => i), moves = 0, sel = -1, done = false;
  do { shuffle(R, tiles); } while (tiles.every((t, i) => t === i));
  css('ts-css', `.ts-wrap{max-width:440px;margin:0 auto}.ts-grid{display:grid;gap:5px;touch-action:none}
  .ts-tile{aspect-ratio:1;border-radius:8px;border:2px solid transparent;cursor:pointer;position:relative;overflow:hidden}
  .ts-tile.sel{border-color:#e0434a;box-shadow:0 0 0 3px rgba(224,67,74,.3)}
  .ts-hud{display:flex;justify-content:space-between;font-weight:800;color:var(--brand-dd,#014b54);margin-bottom:8px}`);
  stage.innerHTML = `<div class="ts-wrap"><div class="ts-hud"><span>Postcard: ${scene.name}</span><span id="tsM">0 moves</span></div><div class="ts-grid" id="tsG"></div></div>`;
  const G = stage.querySelector('#tsG'); G.style.gridTemplateColumns = `repeat(${N},1fr)`;
  function draw() { G.innerHTML = tiles.map((t, i) => { const row = Math.floor(t / N), col = t % N;
      // each tile shows its piece of a big gradient: color blended by original position
      const c1 = scene.cols[(row * N + col) % scene.cols.length], c2 = scene.cols[(row * N + col + 1) % scene.cols.length];
      const ang = 90 + (row * 47 + col * 31) % 180;
      return `<div class="ts-tile ${i === sel ? 'sel' : ''}" data-i="${i}" style="background:linear-gradient(${ang}deg,${c1},${c2})"></div>`; }).join(''); }
  function solved() { return tiles.every((t, i) => t === i); }
  G.addEventListener('click', e => {
    const t = e.target.closest('.ts-tile'); if (!t || done) return;
    const i = +t.dataset.i;
    if (sel < 0) { sel = i; draw(); return; }
    if (sel === i) { sel = -1; draw(); return; }
    [tiles[sel], tiles[i]] = [tiles[i], tiles[sel]]; moves++; sel = -1; pop();
    stage.querySelector('#tsM').textContent = `${moves} move${moves === 1 ? '' : 's'}`;
    draw();
    if (solved()) { done = true; fanfare(); ctx.status(`Postcard restored in ${moves} moves!`);
      setTimeout(() => ctx.win({ text: `You restored the ${scene.name} postcard in ${moves} moves.`, score: Math.max(50, (N * N * 6 - moves) * 10) }), 700); }
  });
  ctx.status('Tap two tiles to swap them. Rebuild the postcard.');
  draw();
  return { destroy() { done = true; } };
}

// Maze Dash (new games update, Nov 27 2026): find your way out of a fresh hedge maze to the beach umbrella.
// A new maze is carved every game. Swipe, tap the arrows, or use the keyboard. Your best time is kept per level.
import { rng, css, pop, fanfare, onSwipe, onArrows } from './nkit.js';
function carve(w, h, seed) {
  const R = rng(seed), walls = []; // walls[k] = [right, down]
  for (let i = 0; i < w * h; i++) walls.push([true, true]);
  const seen = new Array(w * h).fill(false), st = [0]; seen[0] = true;
  while (st.length) {
    const k = st[st.length - 1], r = Math.floor(k / w), c = k % w, opts = [];
    if (c + 1 < w && !seen[k + 1]) opts.push([k + 1, 0]);
    if (r + 1 < h && !seen[k + w]) opts.push([k + w, 1]);
    if (c > 0 && !seen[k - 1]) opts.push([k - 1, 2]);
    if (r > 0 && !seen[k - w]) opts.push([k - w, 3]);
    if (!opts.length) { st.pop(); continue; }
    const [nk, d] = opts[Math.floor(R() * opts.length)];
    if (d === 0) walls[k][0] = false; else if (d === 1) walls[k][1] = false; else if (d === 2) walls[nk][0] = false; else walls[nk][1] = false;
    seen[nk] = true; st.push(nk);
  }
  return walls;
}
const LEVELS = { kids: [8, 6, 0], easy: [10, 8, 0], medium: [14, 10, 0], hard: [18, 13, 0], expert: [24, 16, 0], timed: [14, 10, 75] };
export function mount(stage, ctx) {
  const V = ctx.variant || {}, key = LEVELS[V.size] ? V.size : 'medium';
  const [w, h, limit] = LEVELS[key], seed = Date.now() % 100000;
  const walls = carve(w, h, seed), goal = w * h - 1;
  let pos = 0, steps = 0, done = false, t0 = Date.now(), left = limit, iv = null;
  css('maze-css', `.mz-wrap{max-width:640px;margin:0 auto}.mz-m{display:grid;width:100%;position:relative;user-select:none;touch-action:none;background:#eaf5f6;border-radius:14px;overflow:hidden}
  .mz-c{aspect-ratio:1;box-sizing:border-box;position:relative}
  .mz-p{position:absolute;border-radius:50%;background:#f2b84b;box-shadow:0 0 0 2px #014b54;transition:left .09s linear,top .09s linear;pointer-events:none;z-index:2}
  .mz-top{display:flex;justify-content:space-between;font-weight:800;color:var(--brand-dd,#014b54);margin-bottom:8px}`);
  stage.innerHTML = `<div class="mz-wrap"><div class="mz-top"><span id="mzS">0 steps</span><span id="mzT"></span></div><div class="mz-m" id="mzM"></div></div>`;
  const M = stage.querySelector('#mzM');
  M.style.gridTemplateColumns = `repeat(${w},1fr)`;
  let html = '';
  for (let k = 0; k < w * h; k++) { const [wr, wd] = walls[k];
    html += `<div class="mz-c" style="border-right:2px ${wr ? 'solid' : 'dashed'} ${wr ? '#017785' : 'rgba(1,119,133,.12)'};border-bottom:2px ${wd ? 'solid' : 'dashed'} ${wd ? '#017785' : 'rgba(1,119,133,.12)'}">${k === goal ? '🏖️' : ''}</div>`; }
  M.innerHTML = html;
  const P = document.createElement('div'); P.className = 'mz-p'; M.appendChild(P);
  function place() { const cw = M.clientWidth / w; P.style.width = P.style.height = cw * .55 + 'px';
    P.style.left = (pos % w) * cw + cw * .225 + 'px'; P.style.top = Math.floor(pos / w) * cw + cw * .225 + 'px'; }
  function canGo(d) { const r = Math.floor(pos / w), c = pos % w;
    if (d === 'right') return c + 1 < w && !walls[pos][0]; if (d === 'down') return r + 1 < h && !walls[pos][1];
    if (d === 'left') return c > 0 && !walls[pos - 1][0]; return r > 0 && !walls[pos - w][1]; }
  function go(d) {
    if (done || !canGo(d)) return;
    pos += d === 'right' ? 1 : d === 'left' ? -1 : d === 'down' ? w : -w; steps++; pop(); place();
    stage.querySelector('#mzS').textContent = steps + (steps === 1 ? ' step' : ' steps');
    if (pos === goal) { done = true; if (iv) clearInterval(iv); fanfare();
      const secs = Math.round((Date.now() - t0) / 1000), bk = 'rp:maze:best:' + key, best = +localStorage.getItem(bk) || 0;
      if (!best || secs < best) localStorage.setItem(bk, secs);
      ctx.status(`You reached the beach in ${steps} steps and ${secs}s!`);
      setTimeout(() => ctx.win({ text: `Out of the maze in ${secs} seconds (${steps} steps).${best && secs >= best ? '' : ' New best time!'}`, score: Math.max(100, 2000 - steps * 8 - secs * 4) }), 800); } }
  if (limit) { stage.querySelector('#mzT').textContent = left + 's';
    iv = setInterval(() => { left--; stage.querySelector('#mzT').textContent = left + 's';
      if (left <= 0) { clearInterval(iv); if (!done) { done = true; ctx.lose({ title: 'Time is up', text: 'The tide came in before you found the beach. Try again?' }); } } }, 1000); }
  const off1 = onSwipe(M, go), off2 = onArrows(go);
  ctx.status('Find the beach umbrella at the far corner. Swipe or use the arrow keys.');
  place(); window.addEventListener('resize', place);
  return { destroy() { off1(); off2(); if (iv) clearInterval(iv); window.removeEventListener('resize', place); } };
}

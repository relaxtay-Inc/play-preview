// Odd One Out (new games update, Nov 27 2026): one tile is a slightly different shade. Tap it. The grid grows and
// the shade gets closer as you go. Clear all 12 boards before 3 mistakes end the run.
import { rng, css, good, bad, fanfare } from './nkit.js';
export function mount(stage, ctx) {
  const V = ctx.variant || {}, BOARDS = V.boards || 12;
  const R = rng(Date.now() % 100000);
  let lvl = 0, lives = 3, done = false;
  css('oo-css', `.oo-wrap{max-width:520px;margin:0 auto;text-align:center}
  .oo-grid{display:grid;gap:5px;width:min(100%,480px);margin:0 auto}
  .oo-t{aspect-ratio:1;border-radius:10px;border:0;cursor:pointer;touch-action:manipulation}
  .oo-top{display:flex;justify-content:space-between;font-weight:800;color:var(--brand-dd,#014b54);margin-bottom:8px}`);
  stage.innerHTML = `<div class="oo-wrap"><div class="oo-top"><span id="ooL"></span><span id="ooH"></span></div><div class="oo-grid" id="ooG"></div></div>`;
  function board() {
    const side = Math.min(2 + lvl, 8), diff = Math.max(6, 34 - lvl * 3);
    const hue = Math.floor(R() * 360), odd = Math.floor(R() * side * side);
    const base = `hsl(${hue} 60% 55%)`, alt = `hsl(${hue} 60% ${55 + (R() < .5 ? 1 : -1) * Math.min(20, diff) * .5}%)`;
    const G = stage.querySelector('#ooG'); G.style.gridTemplateColumns = `repeat(${side},1fr)`;
    G.innerHTML = '';
    for (let i = 0; i < side * side; i++) { const b = document.createElement('button'); b.type = 'button'; b.className = 'oo-t';
      b.style.background = i === odd ? alt : base; b.setAttribute('aria-label', 'Tile');
      b.addEventListener('click', () => { if (done) return;
        if (i === odd) { lvl++; good(); stage.querySelector('#ooL').textContent = `Board ${Math.min(lvl + 1, BOARDS)} of ${BOARDS}`;
          if (lvl >= BOARDS) { done = true; fanfare(); ctx.status('All boards cleared!'); setTimeout(() => ctx.win({ text: `All ${BOARDS} boards cleared with ${lives} ${lives === 1 ? 'life' : 'lives'} left.`, score: BOARDS * 80 + lives * 100 }), 700); }
          else board(); }
        else { lives--; bad(); stage.querySelector('#ooH').textContent = '❤️'.repeat(lives) || '💔';
          if (lives <= 0) { done = true; ctx.lose({ title: 'Three misses', text: `You reached board ${lvl + 1}. That shade was sneaky! Try again?` }); } } });
      G.appendChild(b); }
    stage.querySelector('#ooL').textContent = `Board ${lvl + 1} of ${BOARDS}`; stage.querySelector('#ooH').textContent = '❤️'.repeat(lives);
  }
  ctx.status('Tap the tile that is a slightly different shade. Three wrong taps end the run.');
  board();
  return { destroy() { done = true; } };
}

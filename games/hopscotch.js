// Hopscotch (more games wave 3, Nov 27 2026): chalk numbers are scattered on the promenade. Hop them in order,
// 1, 2, 3... as fast as you can. Wrong hops cost time. Clear the board to win.
import { rng, shuffle, css, pop, bad, fanfare } from './nkit.js';
export function mount(stage, ctx) {
  const V = ctx.variant || {}, N = V.n || 10, SECS = V.secs || 30;
  const R = rng(Date.now() % 100000);
  let nextN = 1, left = SECS, done = false, t0 = Date.now();
  const spots = shuffle(R, Array.from({ length: N }, (_, i) => i + 1));
  css('hs-css', `.hs-wrap{max-width:440px;margin:0 auto}
  .hs-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
  .hs-n{aspect-ratio:1;border:none;border-radius:18px;background:var(--t50,#e6f2f3);color:var(--brand-dd,#014b54);font:800 24px Gilda,Georgia,serif;box-shadow:var(--sh,0 3px 10px rgba(0,0,0,.12))}
  .hs-n.hit{background:#2fa36b;color:#fff;transform:scale(.94)}
  .hs-n.next{outline:3px solid #e9a52e}
  .hs-hud{display:flex;justify-content:space-between;font-weight:800;color:var(--brand-dd,#014b54);margin-bottom:10px}`);
  stage.innerHTML = `<div class="hs-wrap"><div class="hs-hud"><span id="hsN">Hop 1 next</span><span id="hsT">${left}s</span></div><div class="hs-grid" id="hsG"></div></div>`;
  const G = stage.querySelector('#hsG');
  G.innerHTML = spots.map(n => `<button class="hs-n" data-n="${n}">${n}</button>`).join('');
  function mark() { G.querySelectorAll('.hs-n').forEach(b => { b.classList.toggle('next', +b.dataset.n === nextN); }); stage.querySelector('#hsN').textContent = `Hop ${nextN} next`; }
  const tmr = setInterval(() => { if (done) return; left--; stage.querySelector('#hsT').textContent = `${left}s`;
    if (left <= 0) { done = true; clearInterval(tmr); ctx.lose({ title: 'Time!', text: `You reached ${nextN - 1} of ${N}. Try again?` }); } }, 1000);
  G.addEventListener('click', e => {
    const b = e.target.closest('.hs-n'); if (!b || done) return;
    const n = +b.dataset.n;
    if (n === nextN) { b.classList.add('hit'); b.classList.remove('next'); pop(); nextN++;
      if (nextN > N) { done = true; clearInterval(tmr); fanfare();
        const used = SECS - left; setTimeout(() => ctx.win({ text: `You hopped 1 to ${N} with ${left}s to spare.`, score: 100 + left * 10 }), 700); return; }
      mark(); }
    else { bad(); left = Math.max(0, left - 2); stage.querySelector('#hsT').textContent = `${left}s`; }
  });
  ctx.status(`Tap the numbers in order from 1 to ${N}. Wrong hops cost 2 seconds.`);
  mark();
  return { destroy() { done = true; clearInterval(tmr); } };
}

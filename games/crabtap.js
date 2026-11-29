// Crab Tap (new games update, Nov 27 2026): crabs keep popping out of the sand holes. Bonk them with your shovel!
// Gold crabs are worth three, but never bonk the sea turtle: he's a friend. Reach the target to win.
import { rng, css, good, bad, fanfare } from './nkit.js';
export function mount(stage, ctx) {
  const V = ctx.variant || {}, TARGET = V.target || 25, SECS = 45, UP_MS = V.up || 1100;
  const R = rng(Date.now() % 100000);
  let score = 0, left = SECS, done = false, iv = null;
  css('ct-css', `.ct-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;max-width:440px;margin:0 auto}
  .ct-hole{aspect-ratio:1;border-radius:50% 50% 46% 46%;background:radial-gradient(circle at 50% 68%,#c9a86a,#a8874a 70%);display:flex;align-items:center;justify-content:center;font-size:52px;border:0;cursor:pointer;overflow:hidden;touch-action:manipulation}
  .ct-hole span{display:block;transform:translateY(80%);transition:transform .16s ease}
  .ct-hole.up span{transform:translateY(0)}
  .ct-top{display:flex;justify-content:space-between;font-weight:800;color:var(--brand-dd,#014b54);max-width:440px;margin:0 auto 10px}`);
  stage.innerHTML = `<div class="ct-top"><span id="ctS">0 / ${TARGET}</span><span id="ctT">${SECS}s</span></div><div class="ct-grid" id="ctG">${'<button class="ct-hole" type="button" aria-label="Sand hole"><span></span></button>'.repeat(9)}</div>`;
  const holes = [...stage.querySelectorAll('.ct-hole')];
  function pop1() {
    if (done) return;
    const free = holes.filter(h => !h.classList.contains('up')); if (!free.length) return;
    const h = free[Math.floor(R() * free.length)], roll = R();
    const what = roll < .12 ? '🐢' : roll < .3 ? '🦀' : roll < .42 ? '🦀' : '🦀';
    const gold = roll >= .12 && roll < .2;
    h.querySelector('span').textContent = gold ? '✨🦀' : what;
    h.dataset.what = what === '🐢' ? 'turtle' : gold ? 'gold' : 'crab';
    h.classList.add('up');
    setTimeout(() => h.classList.remove('up'), UP_MS * (0.8 + R() * .5));
  }
  holes.forEach(h => h.addEventListener('pointerdown', () => {
    if (done || !h.classList.contains('up')) return;
    h.classList.remove('up');
    if (h.dataset.what === 'turtle') { score = Math.max(0, score - 3); bad(); ctx.status('That was a turtle! Minus 3. Be gentle with friends.'); }
    else { score += h.dataset.what === 'gold' ? 3 : 1; good(); }
    stage.querySelector('#ctS').textContent = `${score} / ${TARGET}`;
    if (score >= TARGET) finish(true);
  }));
  function finish(won) { if (done) return; done = true; clearInterval(iv);
    if (won) { fanfare(); ctx.status(`${TARGET} crabs bonked!`); setTimeout(() => ctx.win({ text: `${score} points with ${left}s left.`, score: score * 30 }), 700); }
    else ctx.lose({ title: 'Time is up', text: `You bonked ${score} of ${TARGET}. Once more?` }); }
  iv = setInterval(() => { left--; stage.querySelector('#ctT').textContent = left + 's';
    if (left % 1 === 0) { pop1(); if (R() < .5) pop1(); }
    if (left <= 0) finish(score >= TARGET); }, 1000);
  const fast = setInterval(() => { if (!done && R() < .6) pop1(); }, 800);
  ctx.status(`Bonk ${TARGET} crabs before the clock runs out. Gold crabs count 3. Never bonk the turtle!`);
  return { destroy() { done = true; clearInterval(iv); clearInterval(fast); } };
}

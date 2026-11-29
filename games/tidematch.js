// Tide Match (more games wave 3, Nov 27 2026): beach cards wash in one at a time. Tap MATCH when the card matches
// the one right before it. Matches are rarer than they feel. Score the target before three mistakes.
import { rng, css, pop, good, bad, fanfare } from './nkit.js';
const CARDS = ['🐚', '🦀', '⭐', '🌴', '🍹', '🏄', '🐠', '⛱️'];
export function mount(stage, ctx) {
  const V = ctx.variant || {}, TARGET = V.score || 12, MS = V.ms || 1500;
  const R = rng(Date.now() % 100000);
  let prev = '', cur = '', score = 0, errs = 0, done = false, timer = null, waiting = false;
  css('tm-css', `.tm-wrap{max-width:400px;margin:0 auto;text-align:center}
  .tm-card{width:150px;height:190px;margin:12px auto;border-radius:20px;background:#fff;box-shadow:0 6px 18px rgba(1,75,84,.2);display:flex;align-items:center;justify-content:center;font-size:74px}
  .tm-btns{display:flex;gap:12px;justify-content:center}
  .tm-b{border:none;border-radius:999px;padding:13px 30px;font:800 16px Manrope,sans-serif;color:#fff}
  .tm-b.yes{background:#2fa36b}.tm-b.no{background:#e0434a}
  .tm-hud{display:flex;justify-content:space-between;font-weight:800;color:var(--brand-dd,#014b54)}`);
  stage.innerHTML = `<div class="tm-wrap"><div class="tm-hud"><span id="tmS">0 / ${TARGET}</span><span id="tmE">${'✚'.repeat(3)}</span></div>
  <div class="tm-card" id="tmC">🌊</div><div class="tm-btns"><button class="tm-b yes" id="tmY">Match!</button><button class="tm-b no" id="tmN">Different</button></div></div>`;
  function hud() { stage.querySelector('#tmS').textContent = `${score} / ${TARGET}`; stage.querySelector('#tmE').textContent = '✚'.repeat(Math.max(0, 3 - errs)); }
  function nextCard() {
    prev = cur;
    cur = R() < .32 && prev ? prev : CARDS[Math.floor(R() * CARDS.length)];
    stage.querySelector('#tmC').textContent = cur; waiting = true;
    clearTimeout(timer); timer = setTimeout(() => miss(true), MS);
  }
  function miss(timeout) {
    if (done || !waiting) return; waiting = false;
    const match = cur === prev && prev;
    if (timeout) { errs++; bad(); hud(); if (errs >= 3) return end(false); nextCard(); return; }
  }
  function answer(said) {
    if (done || !waiting) return; waiting = false; clearTimeout(timer);
    const match = cur === prev && prev;
    if (said === match) { score++; match ? good() : pop(); hud();
      if (score >= TARGET) return end(true); }
    else { errs++; bad(); hud(); if (errs >= 3) return end(false); }
    setTimeout(nextCard, 350);
  }
  function end(win) { done = true; clearTimeout(timer);
    if (win) { fanfare(); setTimeout(() => ctx.win({ text: `You called ${TARGET} cards right.`, score: TARGET * 25 }), 600); }
    else ctx.lose({ title: 'Three wrong', text: `You scored ${score} of ${TARGET}. The tide is sneaky! Try again?` }); }
  stage.querySelector('#tmY').addEventListener('click', () => answer(true));
  stage.querySelector('#tmN').addEventListener('click', () => answer(false));
  ctx.status(`Tap Match when the card repeats the one before, Different otherwise. Answer before it washes away.`);
  nextCard();
  return { destroy() { done = true; clearTimeout(timer); } };
}

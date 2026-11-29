// Word Scramble (new games update, Nov 27 2026): the pool letters got mixed up! Tap the letters in the right order
// to rebuild the word before the timer ends the round. Longer words score more. Reach the target to win.
import { rng, shuffle, css, good, bad, fanfare } from './nkit.js';
const WORDS = ['ocean', 'beach', 'sunset', 'palm', 'resort', 'villa', 'pool', 'waves', 'sunny', 'breeze', 'island', 'lagoon', 'coral', 'shell', 'towel', 'splash', 'summer', 'vacation', 'hammock', 'coconut', 'dolphin', 'seagull', 'harbor', 'marina', 'bikini', 'cooler', 'cabana', 'kayak', 'paddle', 'surf', 'tide', 'reef', 'dune', 'coast', 'shore', 'pier', 'sail', 'anchor', 'compass', 'journey', 'luggage', 'passport', 'welcome', 'booking', 'guest', 'suite', 'balcony', 'hot tub', 'spa'];
export function mount(stage, ctx) {
  const V = ctx.variant || {}, TARGET = V.target || 8, SECS = V.secs || 90;
  const R = rng(Date.now() % 100000);
  const pool = shuffle(R, WORDS.filter(w => { const L = w.replace(' ', '').length; return V.len === 'long' ? L >= 7 : V.len === 'short' ? L <= 5 : L >= 4; })).slice(0, 40);
  let wi = 0, score = 0, left = SECS, done = false, cur = '', picked = [], iv = null, letters = [];
  css('sc-css', `.sc-wrap{max-width:480px;margin:0 auto;text-align:center}
  .sc-top{display:flex;justify-content:space-between;font-weight:800;color:var(--brand-dd,#014b54);margin-bottom:10px}
  .sc-cur{min-height:52px;font:800 30px Gilda,Georgia,serif;color:var(--brand-dd,#014b54);letter-spacing:4px}
  .sc-letters{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:14px 0}
  .sc-letters button{width:46px;height:52px;border-radius:12px;border:0;background:#017785;color:#fff;font:800 22px Manrope,sans-serif;cursor:pointer;touch-action:manipulation}
  .sc-letters button:disabled{opacity:.2}
  .sc-hint{color:var(--muted,#5b6b6e);font-weight:700;min-height:22px}`);
  stage.innerHTML = `<div class="sc-wrap"><div class="sc-top"><span id="scT"></span><span id="scS"></span></div>
  <div class="sc-cur" id="scC"></div><div class="sc-letters" id="scL"></div><div class="sc-hint" id="scH"></div>
  <div><button class="btn sm line" id="scX" type="button">Clear</button> <button class="btn sm ghost" id="scSkip" type="button">Skip word</button></div></div>`;
  function newWord() {
    if (wi >= pool.length) { pool.push(...shuffle(rng(Date.now() % 99991), WORDS.filter(w => !w.includes(' ')))); }
    const w = pool[wi++].replace(' ', ''); cur = w; picked = [];
    letters = shuffle(rng(wi * 37 + left), [...w].map((c, i) => ({ c, i })));
    if (letters.map(x => x.c).join('') === w) letters.reverse();
    paint();
  }
  function paint() {
    stage.querySelector('#scT').textContent = left + 's'; stage.querySelector('#scS').textContent = `${score} / ${TARGET}`;
    stage.querySelector('#scC').textContent = picked.map(p => p.c).join('') || '·'.repeat(cur.length);
    stage.querySelector('#scL').innerHTML = letters.map(l => `<button type="button" data-i="${l.i}" ${picked.some(p => p.i === l.i) ? 'disabled' : ''}>${l.c}</button>`).join('');
    stage.querySelector('#scH').textContent = `${cur.length} letters`;
  }
  function finish(won) { if (done) return; done = true; clearInterval(iv);
    if (won) { fanfare(); ctx.status(`${TARGET} words unscrambled!`); setTimeout(() => ctx.win({ text: `${score} words with ${left}s left.`, score: score * 70 }), 700); }
    else ctx.lose({ title: 'Time is up', text: `You unscrambled ${score} of ${TARGET}. The word was “${cur}”. Try again?` }); }
  stage.querySelector('#scL').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b || done) return;
    picked.push(letters.find(l => l.i === +b.dataset.i)); good();
    if (picked.map(p => p.c).join('') === cur) { score++; fanfare(); newWord(); } else paint(); });
  stage.querySelector('#scX').addEventListener('click', () => { if (!done) { picked = []; paint(); } });
  stage.querySelector('#scSkip').addEventListener('click', () => { if (!done) newWord(); });
  iv = setInterval(() => { left--; paint(); if (left <= 0) finish(score >= TARGET); }, 1000);
  ctx.status(`Unscramble ${TARGET} words before the clock runs out. Tap letters in order; Clear starts the word over.`);
  newWord();
  return { destroy() { done = true; clearInterval(iv); } };
}

// Beach Words (new games update, Nov 27 2026): the letter-guessing classic. Guess the hidden word one letter at a
// time. Six wrong guesses sink the sandcastle. Pick a theme or play them mixed.
import { rng, css, good, bad, fanfare } from './nkit.js';
const LISTS = {
  beach: ['umbrella', 'seashell', 'sandcastle', 'lifeguard', 'boardwalk', 'sunscreen', 'starfish', 'dolphin', 'seagull', 'lighthouse', 'hammock', 'coconut', 'paddle', 'lagoon', 'coral', 'tidepool', 'pelican', 'surfboard', 'cabana', 'flipflops'],
  resort: ['checkin', 'keycard', 'concierge', 'housekeeping', 'poolside', 'hottub', 'balcony', 'suite', 'turnover', 'linens', 'welcome', 'booking', 'vacancy', 'guest', 'lobby', 'villa', 'getaway', 'retreat', 'amenities', 'checkout'],
  food: ['pancakes', 'smoothie', 'watermelon', 'popsicle', 'barbecue', 'lemonade', 'sandwich', 'icecream', 'pretzel', 'cupcake', 'waffles', 'burrito', 'noodles', 'pancake', 'brownie', 'milkshake', 'pizza', 'tacos', 'popcorn', 'cereal'],
  animals: ['elephant', 'kangaroo', 'penguin', 'octopus', 'flamingo', 'tortoise', 'butterfly', 'hedgehog', 'dolphin', 'giraffe', 'raccoon', 'squirrel', 'jellyfish', 'seahorse', 'parrot', 'turtle', 'monkey', 'rabbit', 'zebra', 'panda'],
};
const ABC = 'abcdefghijklmnopqrstuvwxyz';
export function mount(stage, ctx) {
  const V = ctx.variant || {}, listName = LISTS[V.list] ? V.list : 'beach';
  const pool = V.list === 'mix' || !LISTS[V.list] ? Object.values(LISTS).flat() : LISTS[listName];
  const R = rng(Date.now() % 100000), word = pool[Math.floor(R() * pool.length)];
  let guessed = new Set(), wrong = 0, done = false;
  const MAXW = 6;
  css('bw-css', `.bw-wrap{max-width:480px;margin:0 auto;text-align:center}
  .bw-word{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:14px 0;min-height:52px}
  .bw-l{width:34px;height:46px;border-bottom:4px solid #017785;font:800 28px Gilda,Georgia,serif;color:var(--brand-dd,#014b54);display:flex;align-items:center;justify-content:center}
  .bw-abc{display:grid;grid-template-columns:repeat(9,1fr);gap:6px;max-width:460px;margin:0 auto}
  .bw-abc button{height:40px;border-radius:10px;border:0;background:var(--t50,#e6f2f3);font:800 16px Manrope,sans-serif;color:var(--brand-dd,#014b54);cursor:pointer;touch-action:manipulation}
  .bw-abc button:disabled{opacity:.25;cursor:default}
  .bw-castle{font-size:44px;letter-spacing:2px;min-height:52px}
  .bw-cat{font-weight:800;color:var(--muted,#5b6b6e)}`);
  const castle = () => ['🏰', '🏰', '🏰', '🏖️', '🌊', '💧', '😵'];
  stage.innerHTML = `<div class="bw-wrap"><div class="bw-cat">${V.list === 'mix' ? 'Mixed themes' : ({ beach: 'Beach', resort: 'At the resort', food: 'Food & drink', animals: 'Animals' })[listName] || 'Beach'}</div>
  <div class="bw-castle" id="bwC">🏰</div><div class="bw-word" id="bwW"></div><div class="bw-abc" id="bwA"></div></div>`;
  function drawWord() { stage.querySelector('#bwW').innerHTML = [...word].map(ch => `<span class="bw-l">${guessed.has(ch) ? ch : ''}</span>`).join(''); }
  function drawAbc() { stage.querySelector('#bwA').innerHTML = [...ABC].map(ch => `<button type="button" data-l="${ch}" ${guessed.has(ch) || done ? 'disabled' : ''}>${ch}</button>`).join(''); }
  function guess(ch) {
    if (done || guessed.has(ch)) return; guessed.add(ch);
    if (word.includes(ch)) { good(); } else { wrong++; bad(); stage.querySelector('#bwC').textContent = castle()[wrong]; }
    drawWord(); drawAbc();
    if ([...word].every(c => guessed.has(c))) { done = true; fanfare(); ctx.status(`The word was ${word.toUpperCase()}. Saved the castle!`);
      setTimeout(() => ctx.win({ text: `You guessed “${word}” with ${MAXW - wrong} guesses to spare.`, score: 300 + (MAXW - wrong) * 80 }), 800); }
    else if (wrong >= MAXW) { done = true; drawWord(); drawAbc(); ctx.lose({ title: 'The castle sank', text: `The word was “${word}”. Build it again?` }); }
  }
  stage.querySelector('#bwA').addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (b) guess(b.dataset.l); });
  const kd = e => { if (/^[a-z]$/i.test(e.key)) guess(e.key.toLowerCase()); };
  document.addEventListener('keydown', kd);
  ctx.status('Guess the hidden word one letter at a time. Six wrong letters sink the castle.');
  drawWord(); drawAbc();
  return { destroy() { document.removeEventListener('keydown', kd); } };
}

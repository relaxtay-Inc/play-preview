// Emoji Riddles (new games update, Nov 27 2026): every card is a little puzzle in emojis. Guess the movie, place
// or thing from the pictures. Four choices, ten riddles, seven to win.
import { rng, shuffle, css, good, bad, fanfare } from './nkit.js';
const RIDDLES = [
  ['🦁👑', 'The Lion King', ['Frozen', 'Madagascar', 'Tarzan']], ['🧜‍♀️🌊', 'The Little Mermaid', ['Moana', 'Finding Nemo', 'Splash']],
  ['🚢🧊💔', 'Titanic', ['The Perfect Storm', 'Poseidon', 'Jaws']], ['🦈🏖️', 'Jaws', ['Deep Blue Sea', 'The Meg', 'Baywatch']],
  ['🧙‍♂️💍🌋', 'The Lord of the Rings', ['Harry Potter', 'The Hobbit', 'Willow']], ['⚡🧙‍♂️🏰', 'Harry Potter', ['Merlin', 'Fantasia', 'The Sorcerer']],
  ['🕷️🧑', 'Spider-Man', ['Batman', 'Ant-Man', 'Superman']], ['🦇🌃', 'Batman', ['The Crow', 'Dracula', 'Nightwing']],
  ['🐠🔍', 'Finding Nemo', ['Shark Tale', 'The Reef', 'Aquamarine']], ['🏝️🏐', 'Cast Away', ['Blue Lagoon', 'Swiss Family Robinson', 'Six Days Seven Nights']],
  ['🧊❄️👸', 'Frozen', ['Ice Age', 'Snow White', 'Narnia']], ['🐼🥋', 'Kung Fu Panda', ['Mulan', 'Karate Kid', 'Zootopia']],
  ['🌊🏄‍♀️🐓', 'Moana', ['Lilo & Stitch', 'Raya', 'The Little Mermaid']], ['🎈🏠⬆️', 'Up', ['Inside Out', 'Coco', 'Soul']],
  ['🦖🌴🚙', 'Jurassic Park', ['King Kong', 'The Lost World', 'Godzilla']], ['👻🚫🗽', 'Ghostbusters', ['Beetlejuice', 'Casper', 'Gremlins']],
  ['🏴‍☠️🦜⚓', 'Pirates of the Caribbean', ['Treasure Island', 'Hook', 'The Goonies']], ['🗺️💰👦👧', 'The Goonies', ['Stand by Me', 'E.T.', 'Sandlot']],
  ['🐒🌴🛕', 'The Jungle Book', ['Tarzan', 'George of the Jungle', 'Jumanji']], ['🌪️🏠👠', 'The Wizard of Oz', ['Twister', 'Alice in Wonderland', 'Peter Pan']],
  ['🍕🗽🐢', 'Ninja Turtles', ['Godzilla', 'King Kong', 'Ghostbusters']], ['🎤🌊🐟', 'The Little Mermaid', ['Sing', 'Moana', 'Trolls']],
  ['🏖️☀️🍹', 'a beach vacation', ['a ski trip', 'a desert hike', 'a city break']], ['⛺🔥🌲', 'camping', ['fishing', 'climbing', 'surfing']],
  ['🛥️🌅🥂', 'a sunset cruise', ['a road trip', 'a train ride', 'a safari']], ['🏊‍♀️🍦😎', 'a pool day', ['a snow day', 'a school day', 'a work day']],
  ['🧳✈️🗺️', 'a trip abroad', ['moving house', 'a grocery run', 'a commute']], ['🌮🌯🌶️', 'Mexican food', ['Italian food', 'Chinese food', 'Greek food']],
  ['🍕🧀🍅', 'pizza', ['pasta', 'lasagna', 'calzone']], ['🍦🍨🍧', 'ice cream', ['cake', 'candy', 'pudding']],
];
export function mount(stage, ctx) {
  const V = ctx.variant || {}, ROUNDS = 10, NEED = 7;
  const R = rng(Date.now() % 100000);
  const deck = shuffle(R, RIDDLES.slice()).slice(0, ROUNDS);
  let n = 0, right = 0, done = false, cur = null;
  css('eq-css', `.eq-wrap{max-width:460px;margin:0 auto;text-align:center}
  .eq-em{font-size:56px;letter-spacing:8px;min-height:90px;display:flex;align-items:center;justify-content:center}
  .eq-opts{display:grid;gap:10px}
  .eq-opts button{padding:14px;border-radius:14px;border:0;background:var(--t50,#e6f2f3);font:700 17px Manrope,sans-serif;color:var(--brand-dd,#014b54);cursor:pointer;text-align:center}
  .eq-top{display:flex;justify-content:space-between;font-weight:800;color:var(--brand-dd,#014b54);margin-bottom:6px}`);
  stage.innerHTML = `<div class="eq-wrap"><div class="eq-top"><span id="eqN"></span><span id="eqS"></span></div><div class="eq-em" id="eqE"></div><div class="eq-opts" id="eqO"></div></div>`;
  function next() {
    if (n >= ROUNDS) return finish();
    cur = deck[n++]; const opts = shuffle(rng(n * 17 + 3), [cur[1], ...cur[2]]);
    stage.querySelector('#eqN').textContent = `${n}/${ROUNDS}`; stage.querySelector('#eqS').textContent = `${right} right`;
    stage.querySelector('#eqE').textContent = cur[0];
    stage.querySelector('#eqO').innerHTML = opts.map(o => `<button type="button" data-v="${o.replace(/"/g, '&quot;')}">${o}</button>`).join('');
  }
  function finish() { done = true;
    if (right >= NEED) { fanfare(); ctx.status(`${right} of ${ROUNDS} riddles solved!`);
      setTimeout(() => ctx.win({ text: `You solved ${right} of ${ROUNDS} emoji riddles.`, score: right * 50 }), 700); }
    else ctx.lose({ title: 'So close', text: `${right} of ${ROUNDS} right; you need ${NEED}. Try again?` }); }
  stage.querySelector('#eqO').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b || done) return;
    if (b.dataset.v === cur[1]) { right++; good(); } else { bad(); stage.querySelector('#eqE').textContent = cur[0] + ' = ' + cur[1]; }
    setTimeout(() => { if (!done) next(); }, b.dataset.v === cur[1] ? 250 : 1100); });
  ctx.status('Read the emojis and tap what they mean. 7 of 10 to win.');
  next();
  return { destroy() { done = true; } };
}

// True Color (new games update, Nov 27 2026): the tricky color game. A word names one color but is painted in
// another. Tap the button with the color it is PAINTED in, not the one it says. Fast eyes, quiet mind.
import { rng, css, good, bad, fanfare } from './nkit.js';
const COLS = [['CORAL', '#ff5a5f'], ['GOLD', '#e9a52e'], ['PALM', '#2fa36b'], ['OCEAN', '#3f8cff'], ['PLUM', '#7b5cd6'], ['TEAL', '#017785']];
export function mount(stage, ctx) {
  const V = ctx.variant || {}, ROUNDS = V.rounds || 12, NEED = Math.ceil(ROUNDS * .8), MS = V.ms || 4000;
  const R = rng(Date.now() % 100000);
  let n = 0, right = 0, done = false, word = null, ink = null, to = null;
  css('st-css', `.st-wrap{max-width:440px;margin:0 auto;text-align:center}
  .st-word{font-size:52px;font-weight:800;font-family:Gilda,Georgia,serif;min-height:90px;display:flex;align-items:center;justify-content:center}
  .st-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
  .st-grid button{height:56px;border-radius:14px;border:0;font:800 16px Manrope,sans-serif;color:#fff;cursor:pointer;touch-action:manipulation}
  .st-top{display:flex;justify-content:space-between;font-weight:800;color:var(--brand-dd,#014b54);margin-bottom:6px}`);
  stage.innerHTML = `<div class="st-wrap"><div class="st-top"><span id="stN"></span><span id="stS"></span></div>
  <div class="st-word" id="stW"></div><div class="st-grid" id="stG">${COLS.map(([n, c], i) => `<button type="button" data-i="${i}" style="background:${c}">${n}</button>`).join('')}</div></div>`;
  function next() {
    if (n >= ROUNDS) return finish();
    n++; word = Math.floor(R() * COLS.length);
    ink = R() < .45 ? word : Math.floor(R() * COLS.length);
    const W = stage.querySelector('#stW'); W.textContent = COLS[word][0]; W.style.color = COLS[ink][1];
    stage.querySelector('#stN').textContent = `Round ${n}/${ROUNDS}`;
    clearTimeout(to); to = setTimeout(() => answer(-1), MS);
  }
  function answer(i) {
    if (done || n > ROUNDS) return; clearTimeout(to);
    if (i === ink) { right++; good(); } else bad();
    stage.querySelector('#stS').textContent = `${right} right`;
    next();
  }
  function finish() { done = true; clearTimeout(to);
    if (right >= NEED) { fanfare(); ctx.status(`${right} of ${ROUNDS} right. Sharp eyes!`);
      setTimeout(() => ctx.win({ text: `You picked the painted color ${right} times out of ${ROUNDS}.`, score: right * 60 }), 700); }
    else ctx.lose({ title: 'Tricky, right?', text: `${right} of ${ROUNDS} right; you need ${NEED}. Remember: tap the color it's painted in, not the word.` }); }
  stage.querySelector('#stG').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b && !done) answer(+b.dataset.i); });
  ctx.status(`Tap the color the word is PAINTED in, not what it says. ${NEED} of ${ROUNDS} to win.`);
  next();
  return { destroy() { done = true; clearTimeout(to); } };
}

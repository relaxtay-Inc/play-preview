// Counting Cove (new games update, Nov 27 2026): how many do you see? Count the fish, shells and starfish before
// they swim away, and tap the right number. Eight rounds, six to win. Grows trickier round by round.
import { rng, shuffle, css, good, bad, fanfare } from './nkit.js';
const KINDS = ['🐠', '🐟', '🐚', '⭐', '🦀', '🐬', '⛱️', '🌴'];
export function mount(stage, ctx) {
  const V = ctx.variant || {}, ROUNDS = 8, NEED = 6, MIX = !!V.mix;
  const R = rng(Date.now() % 100000);
  let n = 0, right = 0, done = false, ans = 0, kind = '';
  css('cc-css', `.cc-wrap{max-width:480px;margin:0 auto;text-align:center}
  .cc-field{position:relative;background:linear-gradient(170deg,#bfe8ee,#8fd4de);border-radius:18px;height:240px;overflow:hidden;margin-bottom:14px}
  .cc-f{position:absolute;font-size:34px;transform:translate(-50%,-50%)}
  .cc-q{font-weight:800;color:var(--brand-dd,#014b54);min-height:26px;margin-bottom:8px}
  .cc-opts{display:flex;gap:10px;justify-content:center}
  .cc-opts button{width:64px;height:56px;border-radius:14px;border:0;background:#fff;box-shadow:var(--sh,0 2px 8px rgba(0,0,0,.12));font:800 22px Manrope,sans-serif;color:var(--brand-dd,#014b54);cursor:pointer}
  .cc-top{display:flex;justify-content:space-between;font-weight:800;color:var(--brand-dd,#014b54);margin-bottom:8px}`);
  stage.innerHTML = `<div class="cc-wrap"><div class="cc-top"><span id="ccN"></span><span id="ccS"></span></div>
  <div class="cc-q" id="ccQ"></div><div class="cc-field" id="ccF"></div><div class="cc-opts" id="ccO"></div></div>`;
  function next() {
    if (n >= ROUNDS) return finish();
    n++; kind = MIX ? KINDS[Math.floor(R() * KINDS.length)] : KINDS[n % KINDS.length];
    ans = 3 + Math.floor(R() * (4 + n)); // 3..7+n
    const F = stage.querySelector('#ccF'); F.innerHTML = '';
    const others = MIX ? Math.floor(R() * 4) : 0;
    for (let i = 0; i < ans; i++) { const s = document.createElement('span'); s.className = 'cc-f'; s.textContent = kind;
      s.style.left = 8 + R() * 84 + '%'; s.style.top = 12 + R() * 76 + '%'; s.style.transform = `translate(-50%,-50%) rotate(${(R() - .5) * 50}deg)`; F.appendChild(s); }
    for (let i = 0; i < others; i++) { const s = document.createElement('span'); s.className = 'cc-f'; s.textContent = KINDS.filter(k => k !== kind)[Math.floor(R() * (KINDS.length - 1))];
      s.style.left = 8 + R() * 84 + '%'; s.style.top = 12 + R() * 76 + '%'; F.appendChild(s); }
    stage.querySelector('#ccQ').textContent = `How many ${kind} do you see?`;
    stage.querySelector('#ccN').textContent = `${n}/${ROUNDS}`; stage.querySelector('#ccS').textContent = `${right} right`;
    const set = new Set([ans]); while (set.size < 4) set.add(Math.max(1, ans + Math.floor(R() * 7) - 3));
    stage.querySelector('#ccO').innerHTML = shuffle(rng(n * 11 + 1), [...set]).map(o => `<button type="button" data-v="${o}">${o}</button>`).join('');
  }
  function finish() { done = true;
    if (right >= NEED) { fanfare(); ctx.status(`${right} of ${ROUNDS} counted right!`);
      setTimeout(() => ctx.win({ text: `You counted ${right} of ${ROUNDS} rounds right.`, score: right * 50 }), 700); }
    else ctx.lose({ title: 'Keep counting', text: `${right} of ${ROUNDS} right; you need ${NEED}. Try again?` }); }
  stage.querySelector('#ccO').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b || done) return;
    if (+b.dataset.v === ans) { right++; good(); } else bad(); next(); });
  ctx.status('Count how many of the asked creature you see and tap the number. 6 of 8 to win.');
  next();
  return { destroy() { done = true; } };
}

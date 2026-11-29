// Hot & Cold (new games update, Nov 27 2026): guess the secret number. Each guess tells you higher or lower and
// how warm you are: scalding, hot, warm, cool, cold, freezing. Find it before your tries run out.
import { rng, css, good, bad, fanfare } from './nkit.js';
export function mount(stage, ctx) {
  const V = ctx.variant || {}, MAX = V.max || 100, TRIES = V.tries || 7;
  const R = rng(Date.now() % 100000), secret = 1 + Math.floor(R() * MAX);
  let left = TRIES, n = 0, done = false, lo = 1, hi = MAX;
  css('hc-css', `.hc-wrap{max-width:440px;margin:0 auto;text-align:center}
  .hc-big{font-size:44px;font-weight:800;font-family:Gilda,Georgia,serif;color:var(--brand-dd,#014b54);min-height:56px}
  .hc-hint{font-weight:700;color:var(--muted,#5b6b6e);min-height:24px;margin-bottom:10px}
  .hc-in{display:flex;gap:8px;justify-content:center}
  .hc-in input{width:130px;height:52px;border-radius:14px;border:1.5px solid #d9e3e4;background:#f6f9f9;padding:0 14px;font:600 20px Manrope,sans-serif;text-align:center;outline:none}
  .hc-in input:focus{border-color:#017785;box-shadow:0 0 0 4px rgba(1,119,133,.14)}
  .hc-hist{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:12px}
  .hc-h{border-radius:99px;padding:4px 12px;font-weight:800;font-size:13px;color:#fff}`);
  stage.innerHTML = `<div class="hc-wrap"><div class="hc-big" id="hcB">1 – ${MAX}</div><div class="hc-hint" id="hcH">${TRIES} tries to find the secret number</div>
  <div class="hc-in"><input id="hcI" type="number" inputmode="numeric" min="1" max="${MAX}" aria-label="Your guess"><button class="btn sm" id="hcGo" type="button">Guess</button></div>
  <div class="hc-hist" id="hcHist"></div></div>`;
  const I = stage.querySelector('#hcI'); I.focus();
  const warmth = d => { const p = d / MAX; return p <= .02 ? ['Scalding!', '#e0434a'] : p <= .06 ? ['Hot', '#e2622b'] : p <= .12 ? ['Warm', '#e9a52e'] : p <= .25 ? ['Cool', '#3f8cff'] : p <= .5 ? ['Cold', '#17b8a6'] : ['Freezing', '#7b5cd6']; };
  function go() {
    if (done) return; const g = +I.value; if (!g || g < 1 || g > MAX) { bad(); return; }
    n++; left--; I.value = ''; I.focus();
    const H = stage.querySelector('#hcHist');
    if (g === secret) { done = true; fanfare(); stage.querySelector('#hcB').textContent = secret;
      stage.querySelector('#hcH').textContent = `Found it in ${n} ${n === 1 ? 'guess' : 'guesses'}!`;
      ctx.status(`The number was ${secret}. You found it in ${n} guesses!`);
      setTimeout(() => ctx.win({ text: `Found ${secret} in ${n} of ${TRIES} guesses.`, score: (TRIES - n + 1) * 100 }), 800); return; }
    const [w, col] = warmth(Math.abs(g - secret));
    if (g < secret) lo = Math.max(lo, g + 1); else hi = Math.min(hi, g - 1);
    stage.querySelector('#hcB').textContent = lo + ' – ' + hi;
    stage.querySelector('#hcH').textContent = `${w} Go ${g < secret ? 'higher' : 'lower'} · ${left} ${left === 1 ? 'try' : 'tries'} left`;
    H.innerHTML += `<span class="hc-h" style="background:${col}">${g} ${g < secret ? '↑' : '↓'}</span>`;
    good();
    if (left <= 0) { done = true; ctx.lose({ title: 'Out of tries', text: `The secret number was ${secret}. Try again?` }); }
  }
  stage.querySelector('#hcGo').addEventListener('click', go);
  I.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
  ctx.status(`Guess the secret number between 1 and ${MAX} in ${TRIES} tries. Warmer colors mean you are close.`);
  return { destroy() { } };
}

// Math Splash (new games update, Nov 27 2026): quick mental math by the pool. Answer as many as you can in 60
// seconds. Every right answer is a splash; three wrong answers end the round early. Reach the target to win.
import { rng, css, good, bad, fanfare } from './nkit.js';
export function mount(stage, ctx) {
  const V = ctx.variant || {}, TARGET = V.target || 12, MAXN = V.max || 20, OPS = V.ops || ['+', '-'];
  const R = rng(Date.now() % 100000);
  let score = 0, wrong = 0, left = 60, done = false, q = null, iv = null;
  css('ms-css', `.ms-wrap{max-width:440px;margin:0 auto;text-align:center}
  .ms-q{font-size:46px;font-weight:800;font-family:Gilda,Georgia,serif;color:var(--brand-dd,#014b54);min-height:70px}
  .ms-in{display:flex;gap:8px;justify-content:center}
  .ms-in input{width:120px;height:52px;border-radius:14px;border:1.5px solid #d9e3e4;background:#f6f9f9;padding:0 14px;font:600 22px Manrope,sans-serif;text-align:center;outline:none}
  .ms-in input:focus{border-color:#017785;box-shadow:0 0 0 4px rgba(1,119,133,.14)}
  .ms-top{display:flex;justify-content:space-between;font-weight:800;color:var(--brand-dd,#014b54);margin-bottom:8px}`);
  stage.innerHTML = `<div class="ms-wrap"><div class="ms-top"><span id="msT">60s</span><span id="msS">0 / ${TARGET}</span><span id="msW">❤️❤️❤️</span></div>
  <div class="ms-q" id="msQ"></div><div class="ms-in"><input id="msI" type="number" inputmode="numeric" aria-label="Answer"><button class="btn sm" id="msGo" type="button">Splash</button></div></div>`;
  const I = stage.querySelector('#msI');
  function ask() {
    const op = OPS[Math.floor(R() * OPS.length)];
    let a = 1 + Math.floor(R() * MAXN), b = 1 + Math.floor(R() * MAXN), ans;
    if (op === '-') { if (b > a) [a, b] = [b, a]; ans = a - b; }
    else if (op === '×') { a = 2 + Math.floor(R() * (V.mult || 9)); b = 2 + Math.floor(R() * (V.mult || 9)); ans = a * b; }
    else if (op === '÷') { b = 2 + Math.floor(R() * (V.mult || 9)); ans = 2 + Math.floor(R() * (V.mult || 9)); a = b * ans; }
    else ans = a + b;
    q = { a, b, op, ans }; stage.querySelector('#msQ').textContent = `${a} ${op} ${b} = ?`; I.value = ''; I.focus();
  }
  function go() {
    if (done || !q) return; const g = I.value.trim(); if (g === '') return;
    if (+g === q.ans) { score++; good(); stage.querySelector('#msS').textContent = `${score} / ${TARGET}`;
      if (score >= TARGET) return finish(true); }
    else { wrong++; bad(); stage.querySelector('#msW').textContent = '❤️'.repeat(3 - wrong) || '💔'; if (wrong >= 3) return finish(false); }
    ask();
  }
  function finish(won) { if (done) return; done = true; clearInterval(iv);
    if (won) { fanfare(); ctx.status(`${TARGET} splashes!`); setTimeout(() => ctx.win({ text: `${score} right answers with ${left}s to spare.`, score: score * 50 }), 700); }
    else ctx.lose({ title: wrong >= 3 ? 'Three misses' : 'Time is up', text: `You got ${score} of ${TARGET}. Once more?` }); }
  stage.querySelector('#msGo').addEventListener('click', go);
  I.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
  iv = setInterval(() => { left--; stage.querySelector('#msT').textContent = left + 's'; if (left <= 0) finish(score >= TARGET); }, 1000);
  ctx.status(`Answer ${TARGET} questions in 60 seconds. Three wrong answers end the round.`);
  ask();
  return { destroy() { done = true; clearInterval(iv); } };
}

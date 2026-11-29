// Color Mixer (more games wave 3, Nov 27 2026, little kids): the paint cart only stocks red, yellow and blue.
// Pick the two colors that mix into the one on the towel. 8 rounds, 6 to win.
import { rng, shuffle, css, pop, good, bad, fanfare } from './nkit.js';
const MIXES = [
  { a: 'red', ac: '#e0434a', b: 'yellow', bc: '#f2d13c', r: 'orange', rc: '#f28c28' },
  { a: 'yellow', ac: '#f2d13c', b: 'blue', bc: '#3f8cff', r: 'green', rc: '#2fa36b' },
  { a: 'red', ac: '#e0434a', b: 'blue', bc: '#3f8cff', r: 'purple', rc: '#7b5cd6' },
];
const BASE = [['red', '#e0434a'], ['yellow', '#f2d13c'], ['blue', '#3f8cff']];
export function mount(stage, ctx) {
  const R = rng(Date.now() % 100000);
  const ROUNDS = 8, NEED = 6;
  let round = 0, score = 0, done = false, sel = [], cur = null;
  css('cm-css', `.cm-wrap{max-width:400px;margin:0 auto;text-align:center}
  .cm-towel{width:130px;height:130px;margin:10px auto;border-radius:22px;box-shadow:inset 0 0 0 6px #fff, 0 4px 14px rgba(1,75,84,.2)}
  .cm-row{display:flex;gap:14px;justify-content:center;margin-top:14px}
  .cm-pot{width:76px;height:76px;border-radius:50%;border:4px solid #fff;box-shadow:0 3px 10px rgba(0,0,0,.2);cursor:pointer}
  .cm-pot.sel{outline:4px solid #014b54;transform:scale(1.1)}
  .cm-q{font:800 20px Gilda,Georgia,serif;color:var(--brand-dd,#014b54)}
  .cm-hud{font-weight:800;color:var(--brand-dd,#014b54)}`);
  stage.innerHTML = `<div class="cm-wrap"><div class="cm-hud" id="cmH">Round 1 of ${ROUNDS}</div>
  <div class="cm-q">Which two make this?</div><div class="cm-towel" id="cmT"></div><div class="cm-row" id="cmR"></div></div>`;
  const R2 = stage.querySelector('#cmR');
  R2.innerHTML = BASE.map(([n, c], i) => `<button class="cm-pot" data-n="${n}" style="background:${c}" aria-label="${n}"></button>`).join('');
  function next() {
    if (round >= ROUNDS) return end();
    cur = MIXES[Math.floor(R() * MIXES.length)]; sel = [];
    stage.querySelector('#cmT').style.background = cur.rc;
    stage.querySelector('#cmH').textContent = `Round ${round + 1} of ${ROUNDS} · ${score} right`;
    R2.querySelectorAll('.cm-pot').forEach(b => b.classList.remove('sel'));
  }
  function end() { done = true;
    if (score >= NEED) { fanfare(); setTimeout(() => ctx.win({ text: `You mixed ${score} of ${ROUNDS} colors.`, score: score * 15 }), 600); }
    else ctx.lose({ title: `${score} of ${NEED}`, text: `You mixed ${score} of ${ROUNDS} colors right. Red+yellow=orange, yellow+blue=green, red+blue=purple!` }); }
  R2.addEventListener('click', e => {
    const b = e.target.closest('.cm-pot'); if (!b || done) return;
    const n = b.dataset.n;
    if (sel.includes(n)) return;
    sel.push(n); b.classList.add('sel'); pop();
    if (sel.length < 2) return;
    const right = (sel.includes(cur.a) && sel.includes(cur.b));
    if (right) { score++; good(); } else bad();
    round++;
    ctx.status(right ? `${cur.r.charAt(0).toUpperCase() + cur.r.slice(1)}! That's right.` : `That makes ${cur.r}: ${cur.a} + ${cur.b}.`);
    setTimeout(next, 900);
  });
  ctx.status('Tap the two paint pots that mix into the towel color.');
  next();
  return { destroy() { done = true; } };
}

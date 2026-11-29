// Pattern Play (new games update, Nov 27 2026): what comes next? Number patterns get sneakier as you climb:
// adding, doubling, squares, alternating rules and the famous rabbit sequence. Ten rounds, eight to win.
import { rng, css, good, bad, fanfare } from './nkit.js';
function gen(R, hard) {
  const kind = Math.floor(R() * (hard ? 6 : 3));
  let seq, ans;
  if (kind === 0) { const a = 1 + Math.floor(R() * 20), d = 2 + Math.floor(R() * (hard ? 12 : 6)); seq = [0, 1, 2, 3].map(i => a + i * d); ans = a + 4 * d; }
  else if (kind === 1) { const a = 1 + Math.floor(R() * 5), m = R() < .5 ? 2 : 3; seq = [0, 1, 2, 3].map(i => a * Math.pow(m, i)); ans = a * Math.pow(m, 4); }
  else if (kind === 2) { const s = 2 + Math.floor(R() * 8); seq = [0, 1, 2, 3].map(i => (s + i) * (s + i)); ans = (s + 4) * (s + 4); }
  else if (kind === 3) { let a = 1 + Math.floor(R() * 8), b = a + 1 + Math.floor(R() * 8); seq = [a, b]; for (let i = 0; i < 2; i++) seq.push(seq[seq.length - 1] + seq[seq.length - 2]); ans = seq[3] + seq[2]; }
  else if (kind === 4) { const a = 10 + Math.floor(R() * 40), d1 = 2 + Math.floor(R() * 6), g = 1 + Math.floor(R() * 4); seq = [a]; for (let i = 0; i < 3; i++) seq.push(seq[i] + d1 + i * g); ans = seq[3] + d1 + 3 * g; }
  else { const a = 5 + Math.floor(R() * 30); seq = [a, a + 3, a + 3 - 1, a + 3 - 1 + 4]; seq = [a, a + 5, a + 2, a + 7]; ans = a + 4; }
  const wrong = new Set(); while (wrong.size < 3) { const w = ans + (Math.floor(R() * 9) - 4) * (1 + Math.floor(R() * 3)); if (w !== ans && w >= 0) wrong.add(w); }
  return { seq, ans, opts: [...wrong, ans].sort(() => R() - .5) };
}
export function mount(stage, ctx) {
  const V = ctx.variant || {}, ROUNDS = 10, NEED = 8, hard = V.hard || 0;
  const R = rng(Date.now() % 100000);
  let n = 0, right = 0, done = false, cur = null;
  css('pt-css', `.pt-wrap{max-width:460px;margin:0 auto;text-align:center}
  .pt-seq{display:flex;gap:10px;justify-content:center;align-items:center;font:800 30px Gilda,Georgia,serif;color:var(--brand-dd,#014b54);min-height:80px;flex-wrap:wrap}
  .pt-seq .q{color:#e9a52e}
  .pt-opts{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .pt-opts button{height:58px;border-radius:14px;border:0;background:var(--t50,#e6f2f3);font:800 20px Manrope,sans-serif;color:var(--brand-dd,#014b54);cursor:pointer}
  .pt-top{display:flex;justify-content:space-between;font-weight:800;color:var(--brand-dd,#014b54);margin-bottom:6px}`);
  stage.innerHTML = `<div class="pt-wrap"><div class="pt-top"><span id="ptN"></span><span id="ptS"></span></div><div class="pt-seq" id="ptQ"></div><div class="pt-opts" id="ptO"></div></div>`;
  function next() {
    if (n >= ROUNDS) return finish();
    n++; cur = gen(R, hard);
    stage.querySelector('#ptN').textContent = `${n}/${ROUNDS}`; stage.querySelector('#ptS').textContent = `${right} right`;
    stage.querySelector('#ptQ').innerHTML = cur.seq.map(x => `<span>${x}</span>`).join('<span style="color:#9fc9cf">·</span>') + '<span style="color:#9fc9cf">·</span><span class="q">?</span>';
    stage.querySelector('#ptO').innerHTML = cur.opts.map(o => `<button type="button" data-v="${o}">${o}</button>`).join('');
  }
  function finish() { done = true;
    if (right >= NEED) { fanfare(); ctx.status(`${right} of ${ROUNDS} patterns cracked!`);
      setTimeout(() => ctx.win({ text: `You spotted ${right} of ${ROUNDS} patterns.`, score: right * 60 }), 700); }
    else ctx.lose({ title: 'Patterns are sneaky', text: `${right} of ${ROUNDS} right; you need ${NEED}. Try again?` }); }
  stage.querySelector('#ptO').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b || done) return;
    if (+b.dataset.v === cur.ans) { right++; good(); } else bad(); next(); });
  ctx.status('Say what number comes next in the pattern. 8 of 10 to win.');
  next();
  return { destroy() { done = true; } };
}

// Simon Shells (more games wave 3, Nov 27 2026): the shells glow in a pattern. Watch, then tap them back in the
// same order. The pattern grows by one each round. Reach the target length.
import { css, tone, pop, bad, fanfare } from './nkit.js';
const SHELLS = [
  { e: '🐚', f: 440, c: '#e0434a' }, { e: '🪸', f: 523, c: '#e9a52e' }, { e: '⭐', f: 659, c: '#2fa36b' }, { e: '🦀', f: 784, c: '#3f8cff' },
];
export function mount(stage, ctx) {
  const V = ctx.variant || {}, TARGET = V.len || 8;
  let seq = [], idx = 0, showing = true, done = false;
  css('ss-css', `.ss-wrap{max-width:400px;margin:0 auto;text-align:center}
  .ss-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:300px;margin:14px auto}
  .ss-sh{aspect-ratio:1;border:none;border-radius:22px;font-size:44px;background:var(--t50,#e6f2f3);box-shadow:var(--sh,0 3px 10px rgba(0,0,0,.12));transition:transform .12s,background .12s}
  .ss-sh.lit{transform:scale(1.1)}
  .ss-hud{font-weight:800;color:var(--brand-dd,#014b54);min-height:24px}`);
  stage.innerHTML = `<div class="ss-wrap"><div class="ss-hud" id="ssH">Watch the shells</div><div class="ss-grid" id="ssG"></div></div>`;
  const G = stage.querySelector('#ssG');
  G.innerHTML = SHELLS.map((s, i) => `<button class="ss-sh" data-i="${i}" style="--c:${s.c}" aria-label="shell ${i + 1}">${s.e}</button>`).join('');
  const btns = [...G.querySelectorAll('.ss-sh')];
  function lit(i, on) { btns[i].style.background = on ? SHELLS[i].c : ''; }
  function flash(i) { lit(i, true); tone(SHELLS[i].f, .3); setTimeout(() => lit(i, false), 380); }
  async function show() {
    showing = true; stage.querySelector('#ssH').textContent = `Watch · length ${seq.length}`;
    await new Promise(r => setTimeout(r, 700));
    for (const s of seq) { flash(s); await new Promise(r => setTimeout(r, 560)); }
    showing = false; idx = 0; stage.querySelector('#ssH').textContent = `Your turn · ${seq.length} shells`;
  }
  function addStep() { seq.push(Math.floor(Math.random() * 4)); show(); }
  G.addEventListener('click', e => {
    const b = e.target.closest('.ss-sh'); if (!b || showing || done) return;
    const i = +b.dataset.i; flash(i);
    if (i === seq[idx]) { idx++; pop();
      if (idx >= seq.length) {
        if (seq.length >= TARGET) { done = true; fanfare(); setTimeout(() => ctx.win({ text: `You repeated a ${TARGET}-shell pattern.`, score: TARGET * 35 }), 700); return; }
        setTimeout(addStep, 800); } }
    else { bad(); done = true;
      ctx.lose({ title: 'Not that one!', text: `The pattern reached ${seq.length} shells. Watch closely and try again?` }); }
  });
  ctx.status(`Watch the pattern, tap it back. Reach a chain of ${TARGET}.`);
  addStep();
  return { destroy() { done = true; } };
}

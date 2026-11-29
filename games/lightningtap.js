// Lightning Tap (new games update, Nov 27 2026): pure reflexes. Wait for the card to flip from coral to green,
// then tap as fast as you can. Tap too early and the round starts over. Beat the average to win.
import { rng, css, good, bad, fanfare } from './nkit.js';
export function mount(stage, ctx) {
  const V = ctx.variant || {}, ROUNDS = 5, NEED = V.avg || 400;
  const R = rng(Date.now() % 100000);
  let n = 0, times = [], state = 'idle', t0 = 0, to = null, done = false;
  css('lt-css', `.lt-pad{max-width:480px;margin:0 auto;height:320px;border-radius:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;font:800 22px Manrope,sans-serif;color:#fff;cursor:pointer;user-select:none;touch-action:manipulation;transition:background .15s;text-align:center;padding:20px}
  .lt-times{display:flex;gap:8px;justify-content:center;margin-top:12px;flex-wrap:wrap;font-weight:800;color:var(--brand-dd,#014b54)}`);
  stage.innerHTML = `<div class="lt-pad" id="ltP" style="background:#017785">Tap to start</div><div class="lt-times" id="ltT"></div>`;
  const P = stage.querySelector('#ltP');
  function paint() { stage.querySelector('#ltT').innerHTML = times.map(t => `<span style="background:var(--t50,#e6f2f3);border-radius:99px;padding:4px 12px">${t}ms</span>`).join(''); }
  function arm() { state = 'wait'; P.style.background = '#e0434a'; P.innerHTML = 'Wait for green…';
    to = setTimeout(() => { state = 'go'; t0 = performance.now(); P.style.background = '#2fa36b'; P.innerHTML = 'TAP!'; }, 900 + R() * 2600); }
  P.addEventListener('pointerdown', () => {
    if (done) return;
    if (state === 'idle') { arm(); return; }
    if (state === 'wait') { clearTimeout(to); bad(); P.innerHTML = 'Too soon! Tap to try this round again'; state = 'idle'; return; }
    if (state === 'go') { const t = Math.round(performance.now() - t0); times.push(t); good(); paint(); n++; state = 'idle';
      if (n >= ROUNDS) { done = true; const avg = Math.round(times.reduce((a, b) => a + b) / times.length);
        if (avg <= NEED) { fanfare(); P.style.background = '#017785'; P.innerHTML = `Average ${avg}ms — lightning!`;
          setTimeout(() => ctx.win({ text: `Average reaction ${avg}ms (target ${NEED}ms).`, score: Math.max(100, 1000 - avg) }), 900); }
        else { P.style.background = '#014b54'; P.innerHTML = `Average ${avg}ms`;
          ctx.lose({ title: `${avg}ms average`, text: `You needed ${NEED}ms or better. Shake off the sunscreen and try again?` }); } }
      else { P.style.background = '#017785'; P.innerHTML = `${t}ms! Tap for round ${n + 1}`; } }
  });
  ctx.status(`Five rounds. Wait for green, then tap! Average ${NEED}ms or better to win.`);
  return { destroy() { done = true; clearTimeout(to); } };
}

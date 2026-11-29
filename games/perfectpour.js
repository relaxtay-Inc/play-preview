// Perfect Pour (more games wave 2, Nov 27 2026): hold to pour the smoothie, let go right at the fill line.
// Too little or too much and the glass wobbles. Nail enough pours in a row to win.
import { css, pop, good, bad, fanfare, canvasBox, loop, pauseOnHide, rng } from './nkit.js';
export function mount(stage, ctx) {
  const V = ctx.variant || {}, ROUNDS = V.rounds || 6, TOL0 = V.tol || .1;
  const W = 380, H = 480;
  const R = rng(Date.now() % 100000);
  let round = 0, level = 0, lineAt = .6, tol = TOL0, pouring = false, done = false, result = 0;
  const COLS = ['#e0434a', '#e9a52e', '#2fa36b', '#e066b8', '#3f8cff', '#ff8c69'];
  css('pp-css', `.pp-wrap{display:flex;flex-direction:column;align-items:center;gap:8px}.pp-hud{font-weight:800;color:var(--brand-dd,#014b54)}
  .pp-btn{border:none;border-radius:999px;padding:14px 34px;font:800 17px Manrope,sans-serif;color:#fff;background:linear-gradient(#01919f,#01616d);box-shadow:0 4px 14px rgba(1,97,109,.4)}
  .pp-btn:active{transform:scale(.96)}`);
  stage.innerHTML = `<div class="pp-wrap"><div class="pp-hud" id="ppH">Pour 1 of ${ROUNDS}</div></div>`;
  const box = canvasBox(stage.querySelector('.pp-wrap'), W, H - 120, 420); stage.querySelector('.pp-wrap').appendChild(box.cv);
  const { cv, X } = box;
  const btn = document.createElement('button'); btn.className = 'pp-btn'; btn.textContent = 'Hold to pour'; stage.querySelector('.pp-wrap').appendChild(btn);
  function newRound() { level = 0; lineAt = .45 + R() * .35; tol = Math.max(.035, TOL0 - round * .011); }
  function draw() {
    X.clearRect(0, 0, W, H - 120);
    const gx = W / 2 - 70, gw = 140, gy = 40, gh = H - 200;
    // fill line
    const ly = gy + gh * (1 - lineAt);
    X.strokeStyle = '#e0434a'; X.lineWidth = 3; X.setLineDash([8, 6]); X.beginPath(); X.moveTo(gx - 14, ly); X.lineTo(gx + gw + 14, ly); X.stroke(); X.setLineDash([]);
    X.strokeStyle = 'rgba(224,67,74,.25)'; X.lineWidth = tol * gh * 2; X.beginPath(); X.moveTo(gx - 4, ly); X.lineTo(gx + gw + 4, ly); X.stroke();
    // juice
    if (level > 0) { const jh = gh * level; X.fillStyle = COLS[round % COLS.length]; X.fillRect(gx + 6, gy + gh - jh, gw - 12, jh); }
    // glass
    X.strokeStyle = '#9db7bc'; X.lineWidth = 5; X.beginPath(); X.moveTo(gx, gy); X.lineTo(gx + 10, gy + gh); X.lineTo(gx + gw - 10, gy + gh); X.lineTo(gx + gw, gy); X.stroke();
    if (pouring) { X.strokeStyle = COLS[round % COLS.length]; X.lineWidth = 8; X.beginPath(); X.moveTo(W / 2, 0); X.lineTo(W / 2, gy + gh * (1 - level)); X.stroke(); }
  }
  const st = loop(dt => { if (done) return; if (pouring) { level += dt * .45; if (level >= 1) { level = 1; stopPour(); } } draw(); });
  const ph = pauseOnHide(st, () => {});
  function stopPour() {
    if (!pouring) return; pouring = false;
    const err = Math.abs(level - lineAt);
    if (err <= tol) { round++; pop(); good();
      if (round >= ROUNDS) { done = true; st.stop(); fanfare(); setTimeout(() => ctx.win({ text: `${ROUNDS} perfect pours in a row.`, score: ROUNDS * 45 }), 700); return; }
      stage.querySelector('#ppH').textContent = `Pour ${round + 1} of ${ROUNDS}`;
      setTimeout(newRound, 600);
    } else { bad(); done = true; st.stop(); draw();
      ctx.lose({ title: level < lineAt ? 'Too little!' : 'Overflow!', text: `You nailed ${round} of ${ROUNDS} pours. The tolerance gets tighter each round.` }); }
  }
  btn.addEventListener('pointerdown', () => { if (!done) pouring = true; });
  btn.addEventListener('pointerup', stopPour); btn.addEventListener('pointerleave', stopPour); btn.addEventListener('pointercancel', stopPour);
  ctx.status(`Hold the button to pour, release exactly at the dashed line. ${ROUNDS} perfect pours to win.`);
  box.fit(); newRound(); draw(); window.addEventListener('resize', box.fit);
  return { destroy() { done = true; st.stop(); ph.off(); window.removeEventListener('resize', box.fit); } };
}

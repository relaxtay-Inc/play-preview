// Wheel Stop (more games wave 2, Nov 27 2026): the boardwalk wheel spins faster and faster. Tap to stop it with the
// pointer inside the golden slice. Clear every round to win.
import { css, pop, good, bad, fanfare, canvasBox, loop, pauseOnHide } from './nkit.js';
export function mount(stage, ctx) {
  const V = ctx.variant || {}, ROUNDS = V.rounds || 8, SLICE0 = V.slice || .28;
  const W = 380, H = 420, CX = 190, CY = 210, R = 130;
  let round = 0, ang = 0, speed = 0, slice = SLICE0, target = 0, spinning = false, done = false, misses = 0;
  css('ws-css', `.ws-wrap{display:flex;flex-direction:column;align-items:center;gap:8px}.ws-hud{font-weight:800;color:var(--brand-dd,#014b54)}`);
  stage.innerHTML = `<div class="ws-wrap"><div class="ws-hud" id="wsH">Round 1 of ${ROUNDS}</div></div>`;
  const box = canvasBox(stage.querySelector('.ws-wrap'), W, H, 460); stage.querySelector('.ws-wrap').appendChild(box.cv);
  const { cv, X } = box;
  const COLS = ['#017785', '#2fa36b', '#e9a52e', '#e0434a', '#7b5cd6', '#3f8cff', '#ff8c69', '#4db6ac'];
  function newRound() { target = Math.random() * Math.PI * 2; speed = 2 + round * .7; slice = Math.max(.1, SLICE0 - round * .02); spinning = true; }
  function draw() {
    X.clearRect(0, 0, W, H);
    const n = 10;
    for (let i = 0; i < n; i++) { const a0 = ang + i * Math.PI * 2 / n, a1 = ang + (i + 1) * Math.PI * 2 / n;
      X.beginPath(); X.moveTo(CX, CY); X.arc(CX, CY, R, a0, a1); X.closePath(); X.fillStyle = COLS[i % COLS.length]; X.fill(); }
    // golden target slice (drawn in wheel space at target angle)
    X.beginPath(); X.moveTo(CX, CY); X.arc(CX, CY, R, ang + target, ang + target + slice); X.closePath(); X.fillStyle = '#f2e394'; X.fill();
    X.beginPath(); X.arc(CX, CY, R, 0, 7); X.strokeStyle = '#014b54'; X.lineWidth = 6; X.stroke();
    X.beginPath(); X.arc(CX, CY, 18, 0, 7); X.fillStyle = '#fff'; X.fill(); X.stroke();
    X.fillStyle = '#e0434a'; X.beginPath(); X.moveTo(CX - 12, CY - R - 26); X.lineTo(CX + 12, CY - R - 26); X.lineTo(CX, CY - R + 2); X.closePath(); X.fill();
  }
  const st = loop(dt => { if (!done && spinning) ang += speed * dt; draw(); });
  const ph = pauseOnHide(st, () => {});
  cv.addEventListener('pointerdown', () => {
    if (done || !spinning) return;
    spinning = false;
    // pointer is at angle -PI/2 (top). In wheel space that's ((-PI/2 - ang) mod 2PI).
    let a = (-Math.PI / 2 - ang) % (Math.PI * 2); if (a < 0) a += Math.PI * 2;
    let t = target % (Math.PI * 2); if (t < 0) t += Math.PI * 2;
    const hit = a >= t && a <= t + slice;
    if (hit) { round++; pop(); good();
      if (round >= ROUNDS) { done = true; st.stop(); fanfare(); draw(); setTimeout(() => ctx.win({ text: `You stopped the wheel on gold ${ROUNDS} times in a row.`, score: ROUNDS * 40 }), 700); return; }
      stage.querySelector('#wsH').textContent = `Round ${round + 1} of ${ROUNDS}`;
      setTimeout(newRound, 500);
    } else { misses++; bad();
      if (misses >= 3) { done = true; st.stop(); draw(); ctx.lose({ title: 'Three misses', text: `You reached round ${round + 1} of ${ROUNDS}. The golden slice gets smaller each round!` }); return; }
      ctx.status(`Missed (${misses} of 3). It spins again...`);
      setTimeout(newRound, 500); }
  });
  ctx.status(`Stop the pointer inside the golden slice. ${ROUNDS} rounds, 3 misses allowed. It speeds up.`);
  box.fit(); newRound(); draw(); window.addEventListener('resize', box.fit);
  return { destroy() { done = true; st.stop(); ph.off(); window.removeEventListener('resize', box.fit); } };
}

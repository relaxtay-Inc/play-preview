// Umbrella Spin (more games wave 2, Nov 27 2026): the beach umbrella spins with a ball balanced on top. Tap to open
// a panel and let the ball drop through onto the target. Time it right through every round.
import { css, pop, good, bad, fanfare, canvasBox, loop, pauseOnHide, rng } from './nkit.js';
export function mount(stage, ctx) {
  const V = ctx.variant || {}, ROUNDS = V.rounds || 7, SPEED = V.speed || 1.4;
  const W = 380, H = 460, CX = 190, CY = 210, R = 120;
  const RND = rng(Date.now() % 100000);
  let round = 0, ang = 0, opening = 0, targetA = 0, misses = 0, done = false, dropping = null;
  css('us-css', `.us-wrap{display:flex;flex-direction:column;align-items:center;gap:8px}.us-hud{font-weight:800;color:var(--brand-dd,#014b54)}`);
  stage.innerHTML = `<div class="us-wrap"><div class="us-hud" id="usH">Round 1 of ${ROUNDS}</div></div>`;
  const box = canvasBox(stage.querySelector('.us-wrap'), W, H, 460); stage.querySelector('.us-wrap').appendChild(box.cv);
  const { cv, X } = box;
  const COLS = ['#e0434a', '#f2b84b'];
  function newRound() { targetA = RND() * Math.PI * 2; }
  function draw() {
    X.clearRect(0, 0, W, H);
    const n = 8, gap = opening > 0 ? .5 : 0, g0 = ang;
    for (let i = 0; i < n; i++) {
      let a0 = ang + i * Math.PI * 2 / n, a1 = ang + (i + 1) * Math.PI * 2 / n;
      if (opening > 0 && i === 0) { a0 += gap / 2; } // panel 0 opens
      X.beginPath(); X.moveTo(CX, CY); X.arc(CX, CY, R, a0, a1); X.closePath(); X.fillStyle = COLS[i % 2]; X.fill(); }
    X.beginPath(); X.arc(CX, CY, R, 0, 7); X.strokeStyle = '#014b54'; X.lineWidth = 5; X.stroke();
    // target gate on the rim
    X.strokeStyle = '#2fa36b'; X.lineWidth = 10; X.beginPath(); X.arc(CX, CY, R + 8, targetA - .22, targetA + .22); X.stroke();
    // ball
    if (dropping) { X.fillStyle = '#fff'; X.beginPath(); X.arc(dropping.x, dropping.y, 11, 0, 7); X.fill(); X.strokeStyle = '#9db7bc'; X.lineWidth = 2; X.stroke(); }
    else { const bx = CX + Math.cos(ang) * (R - 22), by = CY + Math.sin(ang) * (R - 22);
      X.fillStyle = '#fff'; X.beginPath(); X.arc(bx, by, 11, 0, 7); X.fill(); X.strokeStyle = '#9db7bc'; X.lineWidth = 2; X.stroke(); }
  }
  const st = loop(dt => {
    if (done) return;
    ang += SPEED * dt;
    if (dropping) { dropping.y += 500 * dt;
      const a = Math.atan2(dropping.y - CY, dropping.x - CX);
      let d = Math.abs(a - targetA); if (d > Math.PI) d = Math.PI * 2 - d;
      if (dropping.y > CY + R) { const hit = d < .22; dropping = null;
        if (hit) { round++; pop(); good();
          if (round >= ROUNDS) { done = true; st.stop(); fanfare(); setTimeout(() => ctx.win({ text: `${ROUNDS} drops through the gate.`, score: ROUNDS * 40 }), 700); return; }
          stage.querySelector('#usH').textContent = `Round ${round + 1} of ${ROUNDS}`; newRound(); }
        else { misses++; bad();
          if (misses >= 3) { done = true; st.stop(); draw(); ctx.lose({ title: 'Three drops missed', text: `You reached round ${round + 1} of ${ROUNDS}. Try again?` }); return; }
          ctx.status(`Missed (${misses} of 3).`); } } }
    draw();
  });
  const ph = pauseOnHide(st, () => {});
  cv.addEventListener('pointerdown', () => {
    if (done || dropping) return;
    const bx = CX + Math.cos(ang) * (R - 22), by = CY + Math.sin(ang) * (R - 22);
    dropping = { x: bx, y: by };
  });
  ctx.status(`Tap to drop the ball when it lines up with the green gate. ${ROUNDS} rounds, 3 misses allowed.`);
  box.fit(); newRound(); draw(); window.addEventListener('resize', box.fit);
  return { destroy() { done = true; st.stop(); ph.off(); window.removeEventListener('resize', box.fit); } };
}

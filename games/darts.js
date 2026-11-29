// Darts (more games wave 2, Nov 27 2026): the aim wobbles around the board. Tap to throw. Score the target with
// your darts; bullseye is 50.
import { css, pop, good, fanfare, canvasBox, loop, pauseOnHide, rng } from './nkit.js';
export function mount(stage, ctx) {
  const V = ctx.variant || {}, TARGET = V.target || 100, DARTS = V.darts || 5, WOBBLE = V.wobble || 1;
  const W = 380, H = 480, CX = 190, CY = 210, R = 140;
  const RND = rng(Date.now() % 100000);
  let t = 0, darts = DARTS, score = 0, thrown = [], done = false;
  css('dt-css', `.dt-wrap{display:flex;flex-direction:column;align-items:center;gap:8px}.dt-hud{display:flex;gap:16px;font-weight:800;color:var(--brand-dd,#014b54)}`);
  stage.innerHTML = `<div class="dt-wrap"><div class="dt-hud"><span id="dtS">0 / ${TARGET}</span><span id="dtD">${'➶'.repeat(darts)}</span></div></div>`;
  const box = canvasBox(stage.querySelector('.dt-wrap'), W, H, 460); stage.querySelector('.dt-wrap').appendChild(box.cv);
  const { cv, X } = box;
  const aim = () => ({ x: CX + Math.cos(t * 1.3) * 60 * WOBBLE + Math.sin(t * 2.7) * 30 * WOBBLE, y: CY + Math.sin(t * 1.9) * 50 * WOBBLE + Math.cos(t * 3.3) * 24 * WOBBLE });
  function draw() {
    X.clearRect(0, 0, W, H);
    // board
    for (let i = 0; i < 4; i++) { X.beginPath(); X.arc(CX, CY, R - i * 34, 0, 7); X.fillStyle = i % 2 ? '#e8ddc8' : '#2f3a3f'; X.fill(); }
    X.beginPath(); X.arc(CX, CY, 30, 0, 7); X.fillStyle = '#2fa36b'; X.fill();
    X.beginPath(); X.arc(CX, CY, 13, 0, 7); X.fillStyle = '#e0434a'; X.fill();
    for (const d of thrown) { X.strokeStyle = '#f2b84b'; X.lineWidth = 3; X.beginPath(); X.moveTo(d.x - 8, d.y - 12); X.lineTo(d.x, d.y); X.stroke(); X.fillStyle = '#fff'; X.beginPath(); X.arc(d.x, d.y, 3, 0, 7); X.fill(); }
    const a = aim();
    X.strokeStyle = 'rgba(224,67,74,.9)'; X.lineWidth = 2; X.beginPath(); X.arc(a.x, a.y, 12, 0, 7); X.stroke();
    X.beginPath(); X.moveTo(a.x - 18, a.y); X.lineTo(a.x + 18, a.y); X.moveTo(a.x, a.y - 18); X.lineTo(a.x, a.y + 18); X.stroke();
  }
  const st = loop(dt => { if (!done) { t += dt; draw(); } });
  const ph = pauseOnHide(st, () => {});
  function endGame() { done = true; st.stop(); draw();
    if (score >= TARGET) { fanfare(); setTimeout(() => ctx.win({ text: `You scored ${score} with ${DARTS} darts.`, score: score * 5 }), 700); }
    else ctx.lose({ title: `${score} points`, text: `The target was ${TARGET} with ${DARTS} darts. The wobble makes the bull tricky!` }); }
  cv.addEventListener('pointerdown', () => {
    if (done || darts <= 0) return;
    const a = aim(), d = Math.hypot(a.x - CX, a.y - CY);
    let v = 0;
    if (d <= 13) v = 50; else if (d <= 30) v = 25;
    else if (d <= R) v = [20, 15, 10, 5][Math.min(3, Math.floor((d - 30) / 34))] || 5;
    score += v; darts--; thrown.push({ x: a.x, y: a.y });
    v >= 25 ? good() : pop();
    stage.querySelector('#dtS').textContent = `${score} / ${TARGET}`;
    stage.querySelector('#dtD').textContent = '➶'.repeat(Math.max(0, darts));
    if (score >= TARGET || darts <= 0) endGame();
  });
  ctx.status(`Tap to throw where the crosshair sits. Bullseye 50, green ring 25. Score ${TARGET} with ${DARTS} darts.`);
  box.fit(); draw(); window.addEventListener('resize', box.fit);
  return { destroy() { done = true; st.stop(); ph.off(); window.removeEventListener('resize', box.fit); } };
}

// Balloon Pop (more games wave 3, Nov 27 2026): balloons drift up over the boardwalk. Pop the target number before
// too many float away. Golden balloons are worth three; crabs on strings cost a life.
import { css, pop, bad, fanfare, canvasBox, loop, pauseOnHide, rng } from './nkit.js';
export function mount(stage, ctx) {
  const V = ctx.variant || {}, TARGET = V.target || 20, SPEED = V.speed || 1, LIVES = 3;
  const W = 380, H = 540;
  const R = rng(Date.now() % 100000);
  let bs = [], score = 0, missed = 0, done = false, spawnT = 0;
  const COLS = ['#e0434a', '#e9a52e', '#2fa36b', '#3f8cff', '#7b5cd6', '#e066b8'];
  css('bp-css', `.bp-wrap{display:flex;flex-direction:column;align-items:center;gap:8px}.bp-hud{font-weight:800;color:var(--brand-dd,#014b54)}`);
  stage.innerHTML = `<div class="bp-wrap"><div class="bp-hud" id="bpH">0 / ${TARGET} · ${'❤'.repeat(LIVES)}</div></div>`;
  const box = canvasBox(stage.querySelector('.bp-wrap'), W, H, 480); stage.querySelector('.bp-wrap').appendChild(box.cv);
  const { cv, X } = box;
  function hud() { stage.querySelector('#bpH').textContent = `${score} / ${TARGET} · ${'❤'.repeat(Math.max(0, LIVES - missed))}`; }
  function end(win) { done = true; st.stop(); draw();
    if (win) { fanfare(); setTimeout(() => ctx.win({ text: `You popped ${TARGET} balloons.`, score: TARGET * 25 }), 700); }
    else ctx.lose({ title: 'They got away', text: `You popped ${score} of ${TARGET}. Try again?` }); }
  function draw() {
    const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f9d976'); g.addColorStop(1, '#f6b73c'); X.fillStyle = g; X.fillRect(0, 0, W, H);
    for (const b of bs) {
      X.strokeStyle = 'rgba(1,75,84,.5)'; X.lineWidth = 1.5; X.beginPath(); X.moveTo(b.x, b.y + 20); X.quadraticCurveTo(b.x + 6, b.y + 36, b.x, b.y + 50); X.stroke();
      X.fillStyle = b.gold ? '#f2e394' : b.crab ? '#e0434a' : b.c;
      X.beginPath(); X.ellipse(b.x, b.y, 17, 21, 0, 0, 7); X.fill();
      X.fillStyle = 'rgba(255,255,255,.55)'; X.beginPath(); X.ellipse(b.x - 6, b.y - 7, 5, 8, -.4, 0, 7); X.fill();
      if (b.crab) { X.fillStyle = '#fff'; X.beginPath(); X.arc(b.x - 5, b.y - 4, 3, 0, 7); X.arc(b.x + 5, b.y - 4, 3, 0, 7); X.fill(); } }
  }
  const st = loop(dt => {
    if (done) return;
    spawnT -= dt; if (spawnT <= 0) { spawnT = Math.max(.35, .9 - score * .015) / SPEED; const r = R();
      bs.push({ x: 30 + R() * (W - 60), y: H + 30, v: (70 + R() * 50 + score * 2) * SPEED, c: COLS[Math.floor(R() * COLS.length)], gold: r < .1, crab: r >= .1 && r < .22 }); }
    for (const b of bs) b.y -= b.v * dt;
    for (let i = bs.length - 1; i >= 0; i--) if (bs[i].y < -40) { const b = bs[i]; bs.splice(i, 1);
      if (!b.crab && !b.gold) { missed++; bad(); hud(); if (missed >= LIVES) return end(false); } }
    draw();
  });
  const ph = pauseOnHide(st, () => {});
  cv.addEventListener('pointerdown', e => {
    if (done) return; const r = cv.getBoundingClientRect(), px = (e.clientX - r.left) * W / r.width, py = (e.clientY - r.top) * W / r.width * (H / W);
    for (let i = bs.length - 1; i >= 0; i--) { const b = bs[i];
      if (Math.hypot(px - b.x, py - b.y) < 26) { bs.splice(i, 1);
        if (b.crab) { missed++; bad(); hud(); if (missed >= LIVES) return end(false); }
        else { score += b.gold ? 3 : 1; pop(); hud(); if (score >= TARGET) return end(true); }
        break; } }
  });
  ctx.status(`Pop ${TARGET} balloons. Gold ones count triple, crabs cost a heart. ${LIVES} escaped balloons ends it.`);
  box.fit(); draw(); window.addEventListener('resize', box.fit);
  return { destroy() { done = true; st.stop(); ph.off(); window.removeEventListener('resize', box.fit); } };
}

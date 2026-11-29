// Sun Catcher (more games wave 2, Nov 27 2026): slide the umbrella along the beach to catch the falling sun rays.
// Catching a crab costs a point. Reach the target before too many rays hit the sand.
import { css, pop, bad, fanfare, canvasBox, loop, pauseOnHide, rng, clamp } from './nkit.js';
export function mount(stage, ctx) {
  const V = ctx.variant || {}, TARGET = V.target || 20, SPEED = V.speed || 1, LIVES = 3;
  const W = 380, H = 540;
  const R = rng(Date.now() % 100000);
  let px = W / 2, items = [], score = 0, missed = 0, done = false, spawnT = 0;
  css('sc-css', `.sc-wrap{display:flex;flex-direction:column;align-items:center;gap:8px}.sc-hud{font-weight:800;color:var(--brand-dd,#014b54)}`);
  stage.innerHTML = `<div class="sc-wrap"><div class="sc-hud" id="scH">0 / ${TARGET} rays · ${'☀'.repeat(LIVES)}</div></div>`;
  const box = canvasBox(stage.querySelector('.sc-wrap'), W, H, 480); stage.querySelector('.sc-wrap').appendChild(box.cv);
  const { cv, X } = box;
  function end(win) { done = true; st.stop(); draw();
    if (win) { fanfare(); setTimeout(() => ctx.win({ text: `You caught ${TARGET} sun rays.`, score: TARGET * 30 }), 700); }
    else ctx.lose({ title: 'Too much shade', text: `You caught ${score} of ${TARGET} rays before ${LIVES} got away. Try again?` }); }
  function hud() { stage.querySelector('#scH').textContent = `${score} / ${TARGET} rays · ${'☀'.repeat(LIVES - missed)}${'·'.repeat(missed)}`; }
  function draw() {
    const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f9d976'); g.addColorStop(.6, '#f6b73c'); g.addColorStop(.601, '#e9d9ae'); g.addColorStop(1, '#dfc995');
    X.fillStyle = g; X.fillRect(0, 0, W, H);
    for (const it of items) {
      if (it.crab) { X.fillStyle = '#e0434a'; X.beginPath(); X.ellipse(it.x, it.y, 14, 9, 0, 0, 7); X.fill(); X.fillStyle = '#fff'; X.beginPath(); X.arc(it.x - 5, it.y - 8, 3, 0, 7); X.arc(it.x + 5, it.y - 8, 3, 0, 7); X.fill(); }
      else { X.fillStyle = '#fff3b0'; X.strokeStyle = '#e9a52e'; X.lineWidth = 3; X.beginPath(); X.arc(it.x, it.y, 11, 0, 7); X.fill(); X.stroke();
        for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; X.beginPath(); X.moveTo(it.x + Math.cos(a) * 14, it.y + Math.sin(a) * 14); X.lineTo(it.x + Math.cos(a) * 20, it.y + Math.sin(a) * 20); X.stroke(); } } }
    // umbrella
    X.strokeStyle = '#6b4f31'; X.lineWidth = 5; X.beginPath(); X.moveTo(px, H - 60); X.lineTo(px, H - 16); X.stroke();
    X.fillStyle = '#e0434a'; X.beginPath(); X.moveTo(px - 46, H - 58); X.quadraticCurveTo(px, H - 108, px + 46, H - 58);
    X.quadraticCurveTo(px + 23, H - 70, px, H - 58); X.quadraticCurveTo(px - 23, H - 70, px - 46, H - 58); X.fill();
  }
  const st = loop(dt => {
    if (done) return;
    spawnT -= dt; if (spawnT <= 0) { spawnT = Math.max(.4, 1 - score * .02) / SPEED; items.push({ x: 24 + R() * (W - 48), y: -20, v: (110 + R() * 60 + score * 4) * SPEED, crab: R() < .18 }); }
    for (const it of items) it.y += it.v * dt;
    for (let i = items.length - 1; i >= 0; i--) { const it = items[i];
      if (it.y > H - 96 && it.y < H - 40 && Math.abs(it.x - px) < 44) { items.splice(i, 1);
        if (it.crab) { score = Math.max(0, score - 2); bad(); hud(); }
        else { score++; pop(); hud(); if (score >= TARGET) return end(true); } }
      else if (it.y > H) { items.splice(i, 1); if (!it.crab) { missed++; bad(); hud(); if (missed >= LIVES) return end(false); } } }
    draw();
  });
  const ph = pauseOnHide(st, () => {});
  cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); px = clamp((e.clientX - r.left) * W / r.width, 46, W - 46); });
  cv.addEventListener('pointerdown', e => { const r = cv.getBoundingClientRect(); px = clamp((e.clientX - r.left) * W / r.width, 46, W - 46); });
  ctx.status(`Slide the umbrella to catch ${TARGET} sun rays. Dodge the crabs. ${LIVES} missed rays ends it.`);
  box.fit(); draw(); window.addEventListener('resize', box.fit);
  return { destroy() { done = true; st.stop(); ph.off(); window.removeEventListener('resize', box.fit); } };
}

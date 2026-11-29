// Keep It Up (new games update, Nov 27 2026): don't let the beach ball touch the sand! Tap it to bounce it back
// up. Every tap is a point. Reach the target without a single drop. On higher levels the ball drifts and shrinks.
import { css, pop, fanfare, canvasBox, loop, pauseOnHide, clamp } from './nkit.js';
export function mount(stage, ctx) {
  const V = ctx.variant || {}, TARGET = V.taps || 25, R = V.r || 30, WIND = V.wind || 0;
  const W = 380, H = 520, G = 1500;
  let x = W / 2, y = 130, vx = 60, vy = 0, taps = 0, done = false;
  css('ku-css', `.ku-wrap{display:flex;flex-direction:column;align-items:center;gap:8px}.ku-hud{font-weight:800;color:var(--brand-dd,#014b54)}`);
  stage.innerHTML = `<div class="ku-wrap"><div class="ku-hud" id="kuH">0 / ${TARGET} taps</div></div>`;
  const box = canvasBox(stage.querySelector('.ku-wrap'), W, H, 480); stage.querySelector('.ku-wrap').appendChild(box.cv);
  const { cv, X } = box;
  function draw() {
    const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#7fd0d8'); g.addColorStop(.7, '#cdeef2'); g.addColorStop(.7, '#e9d9ae'); g.addColorStop(1, '#dfc995');
    X.fillStyle = g; X.fillRect(0, 0, W, H);
    X.fillStyle = 'rgba(255,255,255,.9)'; X.beginPath(); X.arc(60, 66, 26, 0, 7); X.fill();
    const cols = ['#fff', '#e0434a', '#fff', '#017785', '#fff', '#e9a52e'];
    for (let i = 0; i < 6; i++) { X.beginPath(); X.moveTo(x, y); X.arc(x, y, R, i * Math.PI / 3, (i + 1) * Math.PI / 3); X.closePath(); X.fillStyle = cols[i]; X.fill(); }
    X.beginPath(); X.arc(x, y, R, 0, 7); X.strokeStyle = 'rgba(1,75,84,.4)'; X.lineWidth = 2; X.stroke();
  }
  const st = loop(dt => {
    if (done) return;
    vy += G * dt; vx += WIND * dt * 60; x += vx * dt; y += vy * dt;
    if (x < R) { x = R; vx = Math.abs(vx); } if (x > W - R) { x = W - R; vx = -Math.abs(vx); }
    if (y > H - R * .4 - 12) { done = true; st.stop(); draw(); ctx.lose({ title: 'It touched the sand', text: `You kept it up ${taps} times (target ${TARGET}). Try again?` }); return; }
    draw();
  });
  const ph = pauseOnHide(st, () => {});
  cv.addEventListener('pointerdown', e => {
    if (done) return; const r = cv.getBoundingClientRect(), px = (e.clientX - r.left) * W / r.width, py = (e.clientY - r.top) * W / r.width * (H / W);
    const d = Math.hypot(px - x, py - y);
    if (d <= R * 1.7) { taps++; pop(); vy = -760 - Math.min(250, taps * 6); vx = clamp((x - px) * 6 + vx * .4, -340, 340);
      stage.querySelector('#kuH').textContent = `${taps} / ${TARGET} taps`;
      if (taps >= TARGET) { done = true; st.stop(); fanfare(); draw(); ctx.status(`${TARGET} taps, not one drop!`);
        setTimeout(() => ctx.win({ text: `You kept the ball up for ${TARGET} taps.`, score: taps * 25 }), 700); } }
  });
  ctx.status('Tap the ball to bounce it up. Reach the target without letting it touch the sand.');
  box.fit(); draw(); window.addEventListener('resize', box.fit);
  return { destroy() { done = true; st.stop(); ph.off(); window.removeEventListener('resize', box.fit); } };
}

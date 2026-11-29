// Seagull Glide (more games wave 2, Nov 27 2026): tap to flap and glide between the pier posts.
// Each gap you clear is a point. Reach the target without touching a post or the sea.
import { css, fanfare, canvasBox, loop, pauseOnHide, rng, clamp } from './nkit.js';
export function mount(stage, ctx) {
  const V = ctx.variant || {}, TARGET = V.target || 12, GAP = V.gap || 150, SPEED = V.speed || 150;
  const W = 380, H = 560, G = 1400, FLAP = -430, BX = 110, BR = 20;
  const R = rng(Date.now() % 100000);
  let y = H / 2, vy = 0, posts = [], dist = 0, score = 0, done = false, started = false;
  css('sg-css', `.sg-wrap{display:flex;flex-direction:column;align-items:center;gap:8px}.sg-hud{font-weight:800;color:var(--brand-dd,#014b54)}`);
  stage.innerHTML = `<div class="sg-wrap"><div class="sg-hud" id="sgH">0 / ${TARGET} posts</div></div>`;
  const box = canvasBox(stage.querySelector('.sg-wrap'), W, H, 480); stage.querySelector('.sg-wrap').appendChild(box.cv);
  const { cv, X } = box;
  function addPost() { const gy = 90 + R() * (H - 180 - GAP); posts.push({ x: W + 40, gy, passed: false }); }
  addPost(); posts[0].x = W + 200;
  function end(win) { done = true; st.stop(); draw();
    if (win) { fanfare(); setTimeout(() => ctx.win({ text: `You glided past ${TARGET} posts.`, score: TARGET * 30 }), 700); }
    else ctx.lose({ title: 'Splash!', text: `You cleared ${score} of ${TARGET} posts. The seagull is drying off. Try again?` }); }
  function draw() {
    const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9adfe6'); g.addColorStop(.75, '#d8f2f5'); g.addColorStop(.751, '#3fa7b3'); g.addColorStop(1, '#2b8b96');
    X.fillStyle = g; X.fillRect(0, 0, W, H);
    X.fillStyle = 'rgba(255,255,255,.85)'; X.beginPath(); X.arc(310, 70, 24, 0, 7); X.fill();
    for (const p of posts) {
      X.fillStyle = '#8a6844'; X.strokeStyle = '#6b4f31'; X.lineWidth = 2;
      X.fillRect(p.x - 14, 0, 28, p.gy); X.strokeRect(p.x - 14, 0, 28, p.gy);
      X.fillRect(p.x - 14, p.gy + GAP, 28, H); X.strokeRect(p.x - 14, p.gy + GAP, 28, H);
      X.fillStyle = '#a07a4f'; X.fillRect(p.x - 18, p.gy - 8, 36, 8); X.fillRect(p.x - 18, p.gy + GAP, 36, 8);
    }
    X.save(); X.translate(BX, y); X.rotate(clamp(vy / 900, -.5, 1.1));
    X.fillStyle = '#fff'; X.beginPath(); X.ellipse(0, 0, 20, 13, 0, 0, 7); X.fill();
    X.fillStyle = '#dfe7e9'; X.beginPath(); X.ellipse(-4, -4, 14, 7, -.5, 0, 7); X.fill();
    X.fillStyle = '#f2b84b'; X.beginPath(); X.moveTo(18, -2); X.lineTo(28, 1); X.lineTo(18, 5); X.closePath(); X.fill();
    X.fillStyle = '#0d1517'; X.beginPath(); X.arc(10, -4, 2.4, 0, 7); X.fill(); X.restore();
  }
  const st = loop(dt => {
    if (done || !started) return;
    vy += G * dt; y += vy * dt;
    for (const p of posts) { p.x -= SPEED * dt;
      if (!p.passed && p.x + 18 < BX - BR) { p.passed = true; score++; stage.querySelector('#sgH').textContent = `${score} / ${TARGET} posts`; if (score >= TARGET) return end(true); } }
    if (posts.length && posts[posts.length - 1].x < W - 210) addPost();
    if (posts.length && posts[0].x < -60) posts.shift();
    for (const p of posts) if (BX + BR > p.x - 16 && BX - BR < p.x + 16 && (y - BR * .8 < p.gy || y + BR * .8 > p.gy + GAP)) return end(false);
    if (y > H - 26 || y < 8) return end(false);
    draw();
  });
  const ph = pauseOnHide(st, () => {});
  function flap() { if (done) return; if (!started) { started = true; } vy = FLAP; }
  cv.addEventListener('pointerdown', flap);
  ctx.status(`Tap to flap. Glide between the posts and clear ${TARGET} of them.`);
  box.fit(); draw(); window.addEventListener('resize', box.fit);
  return { destroy() { done = true; st.stop(); ph.off(); window.removeEventListener('resize', box.fit); } };
}

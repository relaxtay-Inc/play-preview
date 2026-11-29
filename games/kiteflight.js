// Kite Flight (more games wave 3, Nov 27 2026): hold to climb, let go to dip. Thread the kite between the palm
// trees and ride the wind as far as the target.
import { css, fanfare, canvasBox, loop, pauseOnHide, rng, clamp } from './nkit.js';
export function mount(stage, ctx) {
  const V = ctx.variant || {}, TARGET = V.target || 12, GAP = V.gap || 160, SPEED = V.speed || 140;
  const W = 380, H = 560;
  const R = rng(Date.now() % 100000);
  let y = H / 2, vy = 0, trees = [], score = 0, done = false, hold = false;
  css('kf-css', `.kf-wrap{display:flex;flex-direction:column;align-items:center;gap:8px}.kf-hud{font-weight:800;color:var(--brand-dd,#014b54)}`);
  stage.innerHTML = `<div class="kf-wrap"><div class="kf-hud" id="kfH">0 / ${TARGET} palms</div></div>`;
  const box = canvasBox(stage.querySelector('.kf-wrap'), W, H, 480); stage.querySelector('.kf-wrap').appendChild(box.cv);
  const { cv, X } = box;
  function addTree(x) { trees.push({ x, gy: 100 + R() * (H - 200 - GAP), passed: false }); }
  addTree(W + 160); addTree(W + 420);
  function end(win) { done = true; st.stop(); draw();
    if (win) { fanfare(); setTimeout(() => ctx.win({ text: `You flew past ${TARGET} palms.`, score: TARGET * 30 }), 700); }
    else ctx.lose({ title: 'Tangled!', text: `You flew past ${score} of ${TARGET} palms. Try again?` }); }
  function draw() {
    const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#bfe9ee'); g.addColorStop(1, '#e6f7f9'); X.fillStyle = g; X.fillRect(0, 0, W, H);
    for (const t of trees) {
      X.strokeStyle = '#8a6844'; X.lineWidth = 10; X.beginPath(); X.moveTo(t.x, H + 20); X.lineTo(t.x + 8, t.gy + GAP); X.stroke();
      X.beginPath(); X.moveTo(t.x, -20); X.lineTo(t.x + 8, t.gy); X.stroke();
      X.fillStyle = '#2fa36b';
      for (const ty of [t.gy, t.gy + GAP]) for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * .5; X.beginPath(); X.ellipse(t.x + 8 + Math.cos(a) * 22, ty + Math.sin(a) * 14 * (ty < H / 2 ? -1 : 1), 18, 6, a, 0, 7); X.fill(); } }
    // kite
    const KX = 110;
    X.strokeStyle = '#9db7bc'; X.lineWidth = 1.5; X.beginPath(); X.moveTo(KX, y + 14); X.quadraticCurveTo(KX - 30, y + 60, KX - 44, H - 20); X.stroke();
    X.save(); X.translate(KX, y); X.rotate(clamp(vy / 800, -.4, .5));
    X.fillStyle = '#e0434a'; X.beginPath(); X.moveTo(0, -16); X.lineTo(14, 0); X.lineTo(0, 16); X.lineTo(-14, 0); X.closePath(); X.fill();
    X.fillStyle = '#f2b84b'; X.beginPath(); X.moveTo(0, -16); X.lineTo(14, 0); X.lineTo(0, 0); X.closePath(); X.fill();
    X.strokeStyle = '#014b54'; X.lineWidth = 2; X.beginPath(); X.moveTo(0, -16); X.lineTo(0, 16); X.moveTo(-14, 0); X.lineTo(14, 0); X.stroke();
    X.restore();
  }
  const st = loop(dt => {
    if (done) return;
    vy += (hold ? -1150 : 850) * dt; vy = clamp(vy, -330, 340); y += vy * dt;
    for (const t of trees) { t.x -= SPEED * dt;
      if (!t.passed && t.x + 20 < 110) { t.passed = true; score++; stage.querySelector('#kfH').textContent = `${score} / ${TARGET} palms`; if (score >= TARGET) return end(true); } }
    if (trees[trees.length - 1].x < W - 60) addTree(trees[trees.length - 1].x + 260);
    if (trees[0].x < -60) trees.shift();
    for (const t of trees) if (Math.abs(t.x + 8 - 110) < 24 && (y - 14 < t.gy || y + 14 > t.gy + GAP)) return end(false);
    if (y < 12 || y > H - 12) return end(false);
    draw();
  });
  const ph = pauseOnHide(st, () => {});
  cv.addEventListener('pointerdown', () => hold = true);
  cv.addEventListener('pointerup', () => hold = false); cv.addEventListener('pointercancel', () => hold = false); cv.addEventListener('pointerleave', () => hold = false);
  ctx.status(`Hold to climb, release to dip. Thread ${TARGET} palm gates.`);
  box.fit(); draw(); window.addEventListener('resize', box.fit);
  return { destroy() { done = true; st.stop(); ph.off(); window.removeEventListener('resize', box.fit); } };
}

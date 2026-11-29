// Skee-Ball Pier (more games wave 2, Nov 27 2026): swipe up the ramp to roll the ball into the rings.
// The small center ring scores the most. Beat the target score with your set of balls.
import { css, pop, good, fanfare, canvasBox, loop, pauseOnHide } from './nkit.js';
export function mount(stage, ctx) {
  const V = ctx.variant || {}, TARGET = V.target || 120, BALLS = V.balls || 6;
  const W = 380, H = 560;
  let balls = BALLS, score = 0, rolling = null, done = false, swipe = null, msg = '';
  const RINGS = [{ r: 118, v: 10 }, { r: 86, v: 20 }, { r: 56, v: 40 }, { r: 28, v: 100 }];
  css('sb-css', `.sb-wrap{display:flex;flex-direction:column;align-items:center;gap:8px}.sb-hud{display:flex;gap:16px;font-weight:800;color:var(--brand-dd,#014b54)}`);
  stage.innerHTML = `<div class="sb-wrap"><div class="sb-hud"><span id="sbS">0 / ${TARGET}</span><span id="sbB">${'⚪'.repeat(balls)}</span></div></div>`;
  const box = canvasBox(stage.querySelector('.sb-wrap'), W, H, 480); stage.querySelector('.sc-wrap'); stage.querySelector('.sb-wrap').appendChild(box.cv);
  const { cv, X } = box;
  function endGame() { done = true; st.stop(); draw();
    if (score >= TARGET) { fanfare(); setTimeout(() => ctx.win({ text: `You scored ${score} with ${BALLS} balls.`, score: score * 4 }), 700); }
    else ctx.lose({ title: `${score} points`, text: `The target was ${TARGET}. Aim for the little ring in the middle!` }); }
  function draw() {
    X.fillStyle = '#123f46'; X.fillRect(0, 0, W, H);
    // ramp
    X.fillStyle = '#8a6844'; X.beginPath(); X.moveTo(20, H); X.lineTo(60, 190); X.lineTo(W - 60, 190); X.lineTo(W - 20, H); X.closePath(); X.fill();
    X.strokeStyle = '#6b4f31'; X.lineWidth = 4; X.stroke();
    // rings at top
    const cx = W / 2, cy = 150;
    for (const rg of RINGS) { X.beginPath(); X.ellipse(cx, cy, rg.r, rg.r * .5, 0, 0, 7); X.fillStyle = rg.v === 100 ? '#f2b84b' : rg.v === 40 ? '#e0434a' : rg.v === 20 ? '#017785' : '#2fa36b'; X.fill(); X.strokeStyle = '#0d1517'; X.lineWidth = 3; X.stroke();
      X.fillStyle = '#fff'; X.font = '800 13px sans-serif'; X.textAlign = 'center'; X.fillText(String(rg.v), cx, cy - rg.r * .5 + 14); }
    X.beginPath(); X.ellipse(cx, cy, 28, 14, 0, 0, 7); X.fillStyle = '#0d1517'; X.fill();
    if (rolling) { X.fillStyle = '#fff'; X.beginPath(); X.arc(rolling.x, rolling.y, 11, 0, 7); X.fill(); X.strokeStyle = '#9db7bc'; X.lineWidth = 2; X.stroke(); }
    if (msg) { X.fillStyle = '#f2e394'; X.font = '800 26px sans-serif'; X.textAlign = 'center'; X.fillText(msg, W / 2, 300); }
  }
  const st = loop(dt => {
    if (done || !rolling) { draw(); return; }
    rolling.x += rolling.vx * dt; rolling.y += rolling.vy * dt; rolling.vy *= .985; rolling.vx *= .99;
    if (rolling.y < 190) { // into ring zone
      const d = Math.hypot(rolling.x - W / 2, (rolling.y - 150) * 2);
      let got = 0; for (let i = RINGS.length - 1; i >= 0; i--) if (d <= RINGS[i].r) { got = RINGS[i].v; break; }
      score += got; msg = got ? `+${got}` : 'miss'; if (got) (got >= 40 ? good() : pop());
      stage.querySelector('#sbS').textContent = `${score} / ${TARGET}`;
      rolling = null; balls--; stage.querySelector('#sbB').textContent = '⚪'.repeat(Math.max(0, balls));
      setTimeout(() => { msg = ''; }, 700);
      if (balls <= 0) { draw(); return endGame(); }
      if (score >= TARGET) { draw(); return endGame(); }
    }
    if (rolling && (rolling.y > H + 30 || rolling.x < -20 || rolling.x > W + 20)) { rolling = null; balls--; msg = 'gutter';
      stage.querySelector('#sbB').textContent = '⚪'.repeat(Math.max(0, balls)); setTimeout(() => { msg = ''; }, 700);
      if (balls <= 0) { draw(); return endGame(); } }
    draw();
  });
  const ph = pauseOnHide(st, () => {});
  cv.addEventListener('pointerdown', e => { if (rolling || done) return; swipe = { x: e.clientX, y: e.clientY, t: Date.now() }; });
  cv.addEventListener('pointerup', e => {
    if (!swipe || rolling || done) return;
    const dx = e.clientX - swipe.x, dy = e.clientY - swipe.y, dtm = Math.max(30, Date.now() - swipe.t); swipe = null;
    if (dy > -30) return; // need an upward swipe
    const pow = Math.min(1, -dy / 260) * (400 / dtm + .6);
    rolling = { x: W / 2 + clampNum(dx, -60, 60), y: H - 40, vx: dx * 1.6, vy: -(420 + pow * 320) };
  });
  function clampNum(v, a, b) { return Math.max(a, Math.min(b, v)); }
  ctx.status(`Swipe up the ramp to roll. Center ring is 100. Score ${TARGET} with ${BALLS} balls.`);
  box.fit(); draw(); window.addEventListener('resize', box.fit);
  return { destroy() { done = true; st.stop(); ph.off(); window.removeEventListener('resize', box.fit); } };
}

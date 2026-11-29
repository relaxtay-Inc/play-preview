// Sky Hop (more games wave 2, Nov 27 2026): bounce from cloud to cloud up into the sunset. Tap the left or right
// half of the screen to steer. Reach the target height; miss a cloud and you fall.
import { css, fanfare, canvasBox, loop, pauseOnHide, rng, clamp } from './nkit.js';
export function mount(stage, ctx) {
  const V = ctx.variant || {}, TARGET = V.height || 40, GAP = V.gap || 78;
  const W = 380, H = 560, G = 1500, JUMP = -640;
  const R = rng(Date.now() % 100000);
  let x = W / 2, y = H - 60, vx = 0, vy = JUMP, plats = [{ x: W / 2, y: H - 30 }], height = 0, camY = 0, done = false, steer = 0;
  css('sh-css', `.sh-wrap{display:flex;flex-direction:column;align-items:center;gap:8px}.sh-hud{font-weight:800;color:var(--brand-dd,#014b54)}`);
  stage.innerHTML = `<div class="sh-wrap"><div class="sh-hud" id="shH">0 / ${TARGET} clouds</div></div>`;
  const box = canvasBox(stage.querySelector('.sh-wrap'), W, H, 480); stage.querySelector('.sh-wrap').appendChild(box.cv);
  const { cv, X } = box;
  while (plats.length < 12) { const last = plats[plats.length - 1]; plats.push({ x: 40 + R() * (W - 80), y: last.y - GAP - R() * 24 }); }
  function end(win) { done = true; st.stop();
    if (win) { fanfare(); setTimeout(() => ctx.win({ text: `You hopped ${TARGET} clouds into the sunset.`, score: TARGET * 30 }), 700); }
    else ctx.lose({ title: 'You fell!', text: `You reached cloud ${height} of ${TARGET}. Try again?` }); }
  function draw() {
    const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f7b267'); g.addColorStop(.5, '#f4845f'); g.addColorStop(1, '#a15c8f');
    X.fillStyle = g; X.fillRect(0, 0, W, H);
    for (const p of plats) { const py = p.y - camY; if (py < -40 || py > H + 40) continue;
      X.fillStyle = 'rgba(255,255,255,.92)'; X.beginPath(); X.ellipse(p.x, py, 34, 13, 0, 0, 7); X.ellipse(p.x - 20, py + 4, 20, 10, 0, 0, 7); X.ellipse(p.x + 20, py + 4, 20, 10, 0, 0, 7); X.fill(); }
    const sy = y - camY;
    X.fillStyle = '#014b54'; X.beginPath(); X.arc(x, sy, 13, 0, 7); X.fill();
    X.fillStyle = '#f2b84b'; X.beginPath(); X.arc(x, sy - 4, 7, 0, 7); X.fill();
  }
  const st = loop(dt => {
    if (done) return;
    vx = clamp(vx + steer * 2200 * dt, -260, 260); if (!steer) vx *= .96;
    x += vx * dt; if (x < 12) x = 12; if (x > W - 12) x = W - 12;
    vy += G * dt; y += vy * dt;
    if (vy > 0) for (const p of plats) { const py = p.y - camY;
      if (y + 13 >= p.y && y + 13 <= p.y + 16 && Math.abs(x - p.x) < 38) { vy = JUMP; if (!p.hit && plats.indexOf(p) > 0) { p.hit = true; height++; stage.querySelector('#shH').textContent = `${height} / ${TARGET} clouds`; if (height >= TARGET) { draw(); return end(true); } } } }
    const targetCam = y - H * .45; if (targetCam < camY) camY = targetCam;
    while (plats[plats.length - 1].y > camY - 80) { const last = plats[plats.length - 1]; plats.push({ x: 40 + R() * (W - 80), y: last.y - GAP - R() * 24 }); }
    plats = plats.filter(p => p.y - camY < H + 80);
    if (y - camY > H + 40) { draw(); return end(false); }
    draw();
  });
  const ph = pauseOnHide(st, () => {});
  cv.addEventListener('pointerdown', e => { const r = cv.getBoundingClientRect(); steer = (e.clientX - r.left) < r.width / 2 ? -1 : 1; });
  cv.addEventListener('pointerup', () => steer = 0); cv.addEventListener('pointercancel', () => steer = 0);
  ctx.status(`Hold left or right of the screen to steer. Bounce up ${TARGET} clouds.`);
  box.fit(); draw(); window.addEventListener('resize', box.fit);
  return { destroy() { done = true; st.stop(); ph.off(); window.removeEventListener('resize', box.fit); } };
}

// Tower Tap (more games wave 2, Nov 27 2026): drop each swinging floor onto the tower. The overhang slices off,
// so sloppy drops shrink the next floor. Build to the target height.
import { css, pop, good, fanfare, canvasBox, loop, pauseOnHide } from './nkit.js';
export function mount(stage, ctx) {
  const V = ctx.variant || {}, TARGET = V.floors || 12, SW = V.speed || 130;
  const W = 380, H = 540, FH = 26;
  let tower = [{ x: 110, w: 160 }], cur = null, dir = 1, t = 0, done = false, camY = 0;
  const COLS = ['#017785', '#2fa36b', '#e9a52e', '#e0434a', '#7b5cd6', '#3f8cff'];
  css('tt2-css', `.tt2-wrap{display:flex;flex-direction:column;align-items:center;gap:8px}.tt2-hud{font-weight:800;color:var(--brand-dd,#014b54)}`);
  stage.innerHTML = `<div class="tt2-wrap"><div class="tt2-hud" id="tt2H">0 / ${TARGET} floors</div></div>`;
  const box = canvasBox(stage.querySelector('.tt2-wrap'), W, H, 480); stage.querySelector('.tt2-wrap').appendChild(box.cv);
  const { cv, X } = box;
  function spawn() { const last = tower[tower.length - 1]; cur = { x: dir > 0 ? -last.w : W, w: last.w, y: H - tower.length * FH - FH }; }
  spawn();
  function draw() {
    X.fillStyle = '#0d1517'; X.fillRect(0, 0, W, H);
    X.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 30; i++) X.fillRect((i * 97) % W, (i * 53) % (H - 80), 2, 2);
    const targetCam = Math.max(0, (tower.length * FH) - (H - 220)); camY += (targetCam - camY) * .1;
    tower.forEach((f, i) => { const y = H - (i + 1) * FH + camY; X.fillStyle = COLS[i % COLS.length]; X.fillRect(f.x, y, f.w, FH - 2); X.fillStyle = 'rgba(255,255,255,.25)'; X.fillRect(f.x, y, f.w, 5); });
    if (cur) { const y = H - tower.length * FH + camY - FH; X.fillStyle = COLS[tower.length % COLS.length]; X.fillRect(cur.x, y, cur.w, FH - 2); X.fillStyle = 'rgba(255,255,255,.25)'; X.fillRect(cur.x, y, cur.w, 5); }
  }
  const st = loop(dt => { if (done) return; t += dt; if (cur) { cur.x += dir * (SW + tower.length * 7) * dt; if (cur.x + cur.w > W || cur.x < 0) dir *= -1; } draw(); });
  const ph = pauseOnHide(st, () => {});
  function drop() {
    if (done || !cur) return;
    const last = tower[tower.length - 1];
    const L = Math.max(cur.x, last.x), Rv = Math.min(cur.x + cur.w, last.x + last.w);
    const w = Rv - L;
    if (w <= 6) { done = true; st.stop(); draw(); ctx.lose({ title: 'It toppled!', text: `Your tower reached ${tower.length - 1} floors (target ${TARGET + 1}).` }); return; }
    tower.push({ x: L, w }); pop();
    stage.querySelector('#tt2H').textContent = `${tower.length - 1} / ${TARGET} floors`;
    if (tower.length - 1 >= TARGET) { done = true; st.stop(); fanfare(); draw(); setTimeout(() => ctx.win({ text: `You built a ${TARGET}-floor tower.`, score: TARGET * 40 }), 700); return; }
    dir = Math.random() < .5 ? -1 : 1; spawn(); good();
  }
  cv.addEventListener('pointerdown', drop);
  ctx.status(`Tap to drop each floor. Overhang slices off. Build ${TARGET} floors.`);
  box.fit(); draw(); window.addEventListener('resize', box.fit);
  return { destroy() { done = true; st.stop(); ph.off(); window.removeEventListener('resize', box.fit); } };
}

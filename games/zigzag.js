// Zigzag Tide (more games wave 2, Nov 27 2026): a beach ball rolls along a zigzag boardwalk. Tap to turn at every
// corner and stay on the planks. Reach the target distance.
import { css, pop, fanfare, canvasBox, loop, pauseOnHide, rng } from './nkit.js';
export function mount(stage, ctx) {
  const V = ctx.variant || {}, TARGET = V.target || 25, SPEED = V.speed || 120;
  const W = 380, H = 560, TW = 56;
  const R = rng(Date.now() % 100000);
  // path: list of tiles (diagonal grid). Ball moves along +x or +y diagonals; tap toggles direction.
  let tiles = [{ x: 0, y: 0 }], dir = { x: 1, y: 0 }, pos = { x: 0, y: 0 }, score = 0, done = false, camX = 0, camY = 0;
  function extend() { const last = tiles[tiles.length - 1]; const d = R() < .5 ? { x: 1, y: 0 } : { x: 0, y: 1 }; tiles.push({ x: last.x + d.x, y: last.y + d.y }); }
  for (let i = 0; i < 12; i++) extend();
  css('zz-css', `.zz-wrap{display:flex;flex-direction:column;align-items:center;gap:8px}.zz-hud{font-weight:800;color:var(--brand-dd,#014b54)}`);
  stage.innerHTML = `<div class="zz-wrap"><div class="zz-hud" id="zzH">0 / ${TARGET} corners</div></div>`;
  const box = canvasBox(stage.querySelector('.zz-wrap'), W, H, 480); stage.querySelector('.zz-wrap').appendChild(box.cv);
  const { cv, X } = box;
  const proj = (tx, ty) => ({ x: W / 2 + (tx - camX - (ty - camY)) * TW, y: H / 2 - 60 + (tx - camX + ty - camY) * TW / 2 });
  function onTile() { return tiles.some(t => Math.abs(pos.x - t.x) < .45 && Math.abs(pos.y - t.y) < .45); }
  function end(win) { done = true; st.stop(); draw();
    if (win) { fanfare(); setTimeout(() => ctx.win({ text: `You turned ${TARGET} corners without falling.`, score: TARGET * 25 }), 700); }
    else ctx.lose({ title: 'Off the boardwalk!', text: `You turned ${score} of ${TARGET} corners. Try again?` }); }
  function draw() {
    const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3fa7b3'); g.addColorStop(1, '#015c66'); X.fillStyle = g; X.fillRect(0, 0, W, H);
    for (const t of tiles) { const p = proj(t.x, t.y);
      X.fillStyle = '#c98d54'; X.beginPath(); X.moveTo(p.x, p.y - TW / 2); X.lineTo(p.x + TW, p.y); X.lineTo(p.x, p.y + TW / 2); X.lineTo(p.x - TW, p.y); X.closePath(); X.fill();
      X.strokeStyle = '#a56f3d'; X.lineWidth = 2; X.stroke(); }
    const bp = proj(pos.x, pos.y);
    X.fillStyle = 'rgba(0,0,0,.25)'; X.beginPath(); X.ellipse(bp.x, bp.y + 12, 14, 6, 0, 0, 7); X.fill();
    X.fillStyle = '#fff'; X.beginPath(); X.arc(bp.x, bp.y - 10, 15, 0, 7); X.fill();
    X.fillStyle = '#e0434a'; X.beginPath(); X.moveTo(bp.x, bp.y - 25); X.arc(bp.x, bp.y - 10, 15, -Math.PI / 2, 0); X.closePath(); X.fill();
    X.beginPath(); X.moveTo(bp.x, bp.y - 25); X.arc(bp.x, bp.y - 10, 15, Math.PI / 2, Math.PI); X.closePath(); X.fill();
  }
  const st = loop(dt => {
    if (done) return;
    pos.x += dir.x * SPEED / TW / 1.9 * dt; pos.y += dir.y * SPEED / TW / 1.9 * dt;
    camX += (pos.x - camX) * .12; camY += (pos.y - camY) * .12;
    while (tiles.length < score + 14) extend();
    const ahead = { x: pos.x + dir.x * .3, y: pos.y + dir.y * .3 };
    if (!tiles.some(t => Math.abs(ahead.x - t.x) < .5 && Math.abs(ahead.y - t.y) < .5)) return end(false);
    draw();
  });
  const ph = pauseOnHide(st, () => {});
  cv.addEventListener('pointerdown', () => {
    if (done) return;
    dir = dir.x ? { x: 0, y: 1 } : { x: 1, y: 0 };
    if (onTile()) { score++; pop(); stage.querySelector('#zzH').textContent = `${score} / ${TARGET} corners`; if (score >= TARGET) end(true); }
  });
  ctx.status(`Tap to turn at each corner. Stay on the boardwalk for ${TARGET} corners.`);
  box.fit(); draw(); window.addEventListener('resize', box.fit);
  return { destroy() { done = true; st.stop(); ph.off(); window.removeEventListener('resize', box.fit); } };
}

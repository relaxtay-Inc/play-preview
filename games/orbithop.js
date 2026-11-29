// Orbit Hop (more games wave 2, Nov 27 2026): your shell orbits a pearl. Tap to leap to the next pearl's orbit.
// Land on a pearl or you drift into the lagoon. Chain the target number of hops.
import { css, pop, fanfare, canvasBox, loop, pauseOnHide, rng } from './nkit.js';
export function mount(stage, ctx) {
  const V = ctx.variant || {}, TARGET = V.hops || 12, ROT = V.rot || 1.6;
  const W = 380, H = 560;
  const R = rng(Date.now() % 100000);
  let pearls = [{ x: W / 2, y: H / 2 + 120, r: 70 }], at = 0, ang = -Math.PI / 2, hops = 0, flying = null, done = false;
  function nextPearl() { const p = pearls[pearls.length - 1]; let n;
    do { n = { x: 60 + R() * (W - 120), y: 90 + R() * (H - 180), r: 46 + R() * 26 }; } while (Math.hypot(n.x - p.x, n.y - p.y) < 130 || Math.hypot(n.x - p.x, n.y - p.y) > 320 || pearls.some(q => q !== p && Math.hypot(n.x - q.x, n.y - q.y) < 150));
    pearls.push(n); if (pearls.length > 3) pearls.shift(); }
  nextPearl();
  css('oh-css', `.oh-wrap{display:flex;flex-direction:column;align-items:center;gap:8px}.oh-hud{font-weight:800;color:var(--brand-dd,#014b54)}`);
  stage.innerHTML = `<div class="oh-wrap"><div class="oh-hud" id="ohH">0 / ${TARGET} hops</div></div>`;
  const box = canvasBox(stage.querySelector('.oh-wrap'), W, H, 480); stage.querySelector('.oh-wrap').appendChild(box.cv);
  const { cv, X } = box;
  function end(win) { done = true; st.stop(); draw();
    if (win) { fanfare(); setTimeout(() => ctx.win({ text: `${TARGET} perfect hops across the lagoon.`, score: TARGET * 30 }), 700); }
    else ctx.lose({ title: 'Lost in the lagoon', text: `You chained ${hops} of ${TARGET} hops. Try again?` }); }
  function draw() {
    const g = X.createRadialGradient(W / 2, H / 2, 60, W / 2, H / 2, 420); g.addColorStop(0, '#0e5c66'); g.addColorStop(1, '#072f36'); X.fillStyle = g; X.fillRect(0, 0, W, H);
    for (const p of pearls) { X.strokeStyle = 'rgba(255,255,255,.18)'; X.lineWidth = 2; X.beginPath(); X.arc(p.x, p.y, p.r, 0, 7); X.stroke();
      X.fillStyle = '#e8ddc8'; X.beginPath(); X.arc(p.x, p.y, 14, 0, 7); X.fill(); X.fillStyle = 'rgba(255,255,255,.8)'; X.beginPath(); X.arc(p.x - 4, p.y - 4, 4, 0, 7); X.fill(); }
    let sx, sy;
    if (flying) { sx = flying.x; sy = flying.y; } else { const p = pearls[at]; sx = p.x + Math.cos(ang) * p.r; sy = p.y + Math.sin(ang) * p.r; }
    X.fillStyle = '#f2b84b'; X.beginPath(); X.arc(sx, sy, 10, 0, 7); X.fill(); X.strokeStyle = '#014b54'; X.lineWidth = 2; X.stroke();
  }
  const st = loop(dt => {
    if (done) return;
    if (flying) { flying.x += flying.vx * dt; flying.y += flying.vy * dt;
      const p = pearls[pearls.length - 1];
      if (Math.hypot(flying.x - p.x, flying.y - p.y) <= p.r) { at = pearls.length - 1; ang = Math.atan2(flying.y - p.y, flying.x - p.x); flying = null;
        hops++; pop(); stage.querySelector('#ohH').textContent = `${hops} / ${TARGET} hops`;
        if (hops >= TARGET) return end(true); nextPearl(); }
      else if (flying.x < -40 || flying.x > W + 40 || flying.y < -40 || flying.y > H + 40) return end(false);
    } else { ang += ROT * dt; const p = pearls[at]; while (ang > Math.PI * 2) ang -= Math.PI * 2; }
    draw();
  });
  const ph = pauseOnHide(st, () => {});
  cv.addEventListener('pointerdown', () => {
    if (done || flying) return;
    const p = pearls[at], sx = p.x + Math.cos(ang) * p.r, sy = p.y + Math.sin(ang) * p.r;
    flying = { x: sx, y: sy, vx: Math.cos(ang) * 260, vy: Math.sin(ang) * 260 };
  });
  ctx.status(`Tap to leap toward the next pearl. Chain ${TARGET} hops.`);
  box.fit(); draw(); window.addEventListener('resize', box.fit);
  return { destroy() { done = true; st.stop(); ph.off(); window.removeEventListener('resize', box.fit); } };
}

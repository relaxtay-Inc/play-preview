// Treasure Hook (more games wave 2, Nov 27 2026): the hook swings over the lagoon. Tap to drop it and haul up
// treasure: coins are light and quick, chests are heavy and slow. Earn the target before time runs out.
import { css, pop, good, fanfare, canvasBox, loop, pauseOnHide, rng } from './nkit.js';
export function mount(stage, ctx) {
  const V = ctx.variant || {}, TARGET = V.target || 250, SECS = V.secs || 60;
  const W = 380, H = 560, TOP = 90;
  const R = rng(Date.now() % 100000);
  const ITEMS = [];
  const KINDS = [{ e: 'coin', v: 50, w: 1, r: 12 }, { e: 'pearl', v: 90, w: 1.4, r: 13 }, { e: 'shell', v: 30, w: 0.8, r: 11 }, { e: 'chest', v: 160, w: 2.6, r: 17 }, { e: 'boot', v: 10, w: 1.8, r: 13 }];
  for (let i = 0; i < 9; i++) { const k = KINDS[Math.floor(R() * KINDS.length)]; ITEMS.push({ ...k, x: 30 + R() * (W - 60), y: TOP + 90 + R() * (H - TOP - 140), got: false }); }
  let ang = 0, dir = 1, state = 'swing', hx = W / 2, hy = TOP, len = 0, grabbed = null, cash = 0, left = SECS, done = false;
  css('th-css', `.th-wrap{display:flex;flex-direction:column;align-items:center;gap:8px}.th-hud{display:flex;gap:16px;font-weight:800;color:var(--brand-dd,#014b54)}`);
  stage.innerHTML = `<div class="th-wrap"><div class="th-hud"><span id="thC">$0 / $${TARGET}</span><span id="thT">${left}s</span></div></div>`;
  const box = canvasBox(stage.querySelector('.th-wrap'), W, H, 480); stage.querySelector('.th-wrap').appendChild(box.cv);
  const { cv, X } = box;
  const tmr = setInterval(() => { if (done) return; left--; stage.querySelector('#thT').textContent = left + 's';
    if (left <= 0) { done = true; clearInterval(tmr); st.stop(); draw(); ctx.lose({ title: 'Time!', text: `You hauled up $${cash} of $${TARGET}. Try again?` }); } }, 1000);
  function draw() {
    X.fillStyle = '#bfe9ee'; X.fillRect(0, 0, W, H);
    const g = X.createLinearGradient(0, TOP, 0, H); g.addColorStop(0, '#3fa7b3'); g.addColorStop(1, '#0d5c66'); X.fillStyle = g; X.fillRect(0, TOP, W, H - TOP);
    X.fillStyle = '#8a6844'; X.fillRect(W / 2 - 50, TOP - 22, 100, 22); X.fillStyle = '#6b4f31'; X.fillRect(W / 2 - 50, TOP - 26, 100, 6);
    for (const it of ITEMS) if (!it.got) { X.font = `${it.r * 2}px serif`; X.textAlign = 'center'; X.textBaseline = 'middle';
      X.fillStyle = it.e === 'coin' ? '#f2b84b' : it.e === 'pearl' ? '#fff' : it.e === 'shell' ? '#e8b4c8' : it.e === 'chest' ? '#a56f3d' : '#5a6b70';
      X.beginPath(); X.arc(it.x, it.y, it.r, 0, 7); X.fill();
      if (it.e === 'coin') { X.strokeStyle = '#b8860b'; X.lineWidth = 3; X.stroke(); }
      if (it.e === 'chest') { X.fillStyle = '#8a5a2e'; X.fillRect(it.x - it.r, it.y - 3, it.r * 2, 6); } }
    X.strokeStyle = '#2b3a3f'; X.lineWidth = 3; X.beginPath(); X.moveTo(W / 2, TOP); X.lineTo(hx, hy); X.stroke();
    X.fillStyle = '#2b3a3f'; X.beginPath(); X.arc(hx, hy, 8, 0, 7); X.fill();
  }
  const st = loop(dt => {
    if (done) return;
    if (state === 'swing') { ang += dir * 2.2 * dt; if (ang > 1.15 || ang < -1.15) dir *= -1; hx = W / 2 + Math.sin(ang) * 999 * 0 + Math.sin(ang) * 0; hx = W / 2 + Math.sin(ang) * 70; hy = TOP + Math.cos(ang) * 26; len = 0; }
    else if (state === 'down') { len += 340 * dt; hx = W / 2 + Math.sin(ang) * (len + 26); hy = TOP + Math.cos(ang) * (len + 26);
      for (const it of ITEMS) if (!it.got && Math.hypot(hx - it.x, hy - it.y) < it.r + 8) { grabbed = it; it.got = true; state = 'up'; pop(); break; }
      if (hx < 4 || hx > W - 4 || hy > H - 4) state = 'up';
    } else { const sp = grabbed ? 340 / grabbed.w : 340; len -= sp * dt; hx = W / 2 + Math.sin(ang) * (len + 26); hy = TOP + Math.cos(ang) * (len + 26);
      if (grabbed) { grabbed.x = hx; grabbed.y = hy + grabbed.r + 6; }
      if (len <= 0) { state = 'swing';
        if (grabbed) { cash += grabbed.v; good(); stage.querySelector('#thC').textContent = `$${cash} / $${TARGET}`; grabbed = null;
          if (cash >= TARGET) { done = true; clearInterval(tmr); st.stop(); fanfare(); draw(); setTimeout(() => ctx.win({ text: `You hauled up $${cash} of treasure.`, score: cash }), 700); return; } } } }
    draw();
  });
  const ph = pauseOnHide(st, () => {});
  cv.addEventListener('pointerdown', () => { if (!done && state === 'swing') state = 'down'; });
  ctx.status(`Tap to drop the hook. Haul up $${TARGET} of treasure in ${SECS} seconds. Heavy things rise slowly.`);
  box.fit(); draw(); window.addEventListener('resize', box.fit);
  return { destroy() { done = true; clearInterval(tmr); st.stop(); ph.off(); window.removeEventListener('resize', box.fit); } };
}

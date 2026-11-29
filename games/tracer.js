// Little Tracer (more games wave 2, Nov 27 2026, little kids): trace the big letter, number or shape with your
// finger, dot to dot. A star appears at the start. Finish the outline to win a cheer.
import { css, pop, fanfare, canvasBox } from './nkit.js';
const SHAPES = {
  circle: { name: 'Circle', pts: Array.from({ length: 24 }, (_, i) => { const a = -Math.PI / 2 + i / 24 * Math.PI * 2; return [200 + Math.cos(a) * 130, 240 + Math.sin(a) * 130]; }) },
  square: { name: 'Square', pts: (() => { const p = [], s = 240, x0 = 200 - s / 2, y0 = 240 - s / 2; for (let i = 0; i < 6; i++) p.push([x0 + s * i / 6, y0]); for (let i = 1; i < 6; i++) p.push([x0 + s, y0 + s * i / 6]); for (let i = 1; i < 6; i++) p.push([x0 + s - s * i / 6, y0 + s]); for (let i = 1; i < 6; i++) p.push([x0, y0 + s - s * i / 6]); p.push([x0, y0]); return p; })() },
  triangle: { name: 'Triangle', pts: (() => { const A = [200, 110], B = [70, 370], C = [330, 370], p = []; const seg = (P, Q) => { for (let i = 0; i < 8; i++) p.push([P[0] + (Q[0] - P[0]) * i / 8, P[1] + (Q[1] - P[1]) * i / 8]); }; seg(A, B); seg(B, C); seg(C, A); p.push(A); return p; })() },
  star: { name: 'Star', pts: (() => { const p = [], c = [200, 250]; for (let i = 0; i <= 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 55 : 130; p.push([c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r]); } return p; })() },
  heart: { name: 'Heart', pts: (() => { const p = []; for (let i = 0; i <= 30; i++) { const t = i / 30 * Math.PI * 2; p.push([200 + 16 * Math.pow(Math.sin(t), 3) * 8, 260 - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 8]); } return p; })() },
};
export function mount(stage, ctx) {
  const V = ctx.variant || {}, KIND = V.shape || 'circle';
  const S = SHAPES[KIND] || SHAPES.circle;
  const W = 400, H = 480;
  let prog = 0, done = false, tracing = false;
  css('tr-css', `.tr-wrap{display:flex;flex-direction:column;align-items:center;gap:8px}.tr-hud{font-weight:800;color:var(--brand-dd,#014b54)}`);
  stage.innerHTML = `<div class="tr-wrap"><div class="tr-hud">Trace the ${S.name.toLowerCase()}</div></div>`;
  const box = canvasBox(stage.querySelector('.tr-wrap'), W, H, 460); stage.querySelector('.tr-wrap').appendChild(box.cv);
  const { cv, X } = box;
  function draw() {
    X.clearRect(0, 0, W, H);
    X.strokeStyle = '#c9dcdf'; X.lineWidth = 26; X.lineCap = 'round'; X.lineJoin = 'round';
    X.beginPath(); S.pts.forEach((p, i) => i ? X.lineTo(p[0], p[1]) : X.moveTo(p[0], p[1])); X.closePath(); X.stroke();
    if (prog > 0) { X.strokeStyle = '#e9a52e'; X.beginPath();
      for (let i = 0; i <= prog; i++) { const p = S.pts[i]; i ? X.lineTo(p[0], p[1]) : X.moveTo(p[0], p[1]); } X.stroke(); }
    const st = S.pts[0]; X.fillStyle = prog === 0 ? '#e0434a' : '#2fa36b'; X.font = '34px serif'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('★', st[0], st[1]);
  }
  function near(x, y, p) { return Math.hypot(x - p[0], y - p[1]) < 46; }
  function handle(e) {
    if (done) return;
    const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * W / r.width * (H / W);
    if (prog === 0) { if (near(x, y, S.pts[0])) { prog = 1; pop(); draw(); } return; }
    const next = S.pts[Math.min(prog, S.pts.length - 1)];
    if (near(x, y, next)) { prog++; pop(); draw();
      if (prog >= S.pts.length) { done = true; fanfare(); draw(); setTimeout(() => ctx.win({ text: `You traced the ${S.name.toLowerCase()}!`, score: 30 }), 700); } }
  }
  cv.addEventListener('pointerdown', e => { tracing = true; handle(e); });
  cv.addEventListener('pointermove', e => { if (tracing || e.pointerType === 'mouse') handle(e); });
  cv.addEventListener('pointerup', () => tracing = false);
  ctx.status(`Start on the star and follow the dotted line around the ${S.name.toLowerCase()}.`);
  box.fit(); draw(); window.addEventListener('resize', box.fit);
  return { destroy() { done = true; window.removeEventListener('resize', box.fit); } };
}

// Draw & Copy: copy a simple beach-house line drawing as closely as you can and get a score, or just draw whatever you like.
// Copy it: the picture is on the left (or on top), you draw on the big pad. Easy shows faint trace lines, Medium has none,
// Hard shows the picture for 5 seconds and then you draw it from memory. Done scores the copy by comparing ink with the picture.
// Free draw: brushes, eraser, stamps, undo, clear, and a "My drawings" gallery kept on this device. Free draw earns no points.

// ---------- drawings (0..100 space, strokes are polylines) ----------
const rad = d => d * Math.PI / 180;
function arc(cx, cy, rx, ry, a0, a1, n) { ry = ry == null ? rx : ry; n = n || Math.max(8, Math.round(Math.abs(a1 - a0) / 10)); const p = []; for (let i = 0; i <= n; i++) { const a = rad(a0 + (a1 - a0) * i / n); p.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); } return p; }
function quad(a, b, c, n) { n = n || 14; const p = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; p.push([u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]]); } return p; }
const L = (...p) => p;
const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]];
function rrect(x, y, w, h, r) { return [...arc(x + w - r, y + r, r, r, -90, 0, 5), ...arc(x + w - r, y + h - r, r, r, 0, 90, 5), ...arc(x + r, y + h - r, r, r, 90, 180, 5), ...arc(x + r, y + r, r, r, 180, 270, 5), [x + w - r, y]]; }
export const DRAWINGS = [
  { id: 'sun', name: 'Sun', lv: 1, s: [arc(50, 50, 17, 17, 0, 360, 36), ...[0, 45, 90, 135, 180, 225, 270, 315].map(a => [[50 + 25 * Math.cos(rad(a)), 50 + 25 * Math.sin(rad(a))], [50 + 38 * Math.cos(rad(a)), 50 + 38 * Math.sin(rad(a))]])] },
  { id: 'ball', name: 'Beach ball', lv: 1, s: [arc(50, 50, 36, 36, 0, 360, 40), quad([50, 14], [28, 50], [50, 86]), quad([50, 14], [72, 50], [50, 86]), quad([15, 44], [50, 58], [85, 44])] },
  { id: 'key', name: 'House key', lv: 1, s: [arc(26, 50, 14, 14, 0, 360, 30), arc(26, 50, 5, 5, 0, 360, 14), L([40, 50], [88, 50]), L([88, 50], [88, 62]), L([78, 50], [78, 60]), L([68, 50], [68, 62])] },
  { id: 'boat', name: 'Sailboat', lv: 1, s: [L([14, 68], [86, 68], [74, 84], [26, 84], [14, 68]), L([50, 68], [50, 12]), L([50, 16], [80, 60], [50, 60]), L([46, 24], [24, 60], [46, 60])] },
  { id: 'mark', name: 'Relaxtay X', lv: 1, s: [L([18, 12], [82, 88]), L([82, 12], [18, 88]), L([30, 88], [50, 62], [70, 88])] },
  { id: 'ring', name: 'Pool float', lv: 1, s: [arc(50, 50, 36, 36, 0, 360, 40), arc(50, 50, 15, 15, 0, 360, 24), L([50, 14], [50, 35]), L([50, 65], [50, 86]), L([14, 50], [35, 50]), L([65, 50], [86, 50])] },
  { id: 'star', name: 'Starfish', lv: 1, s: [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => { const a = rad(-90 + i * 36), r = i % 2 ? 16 : 40; return [50 + r * Math.cos(a), 54 + r * Math.sin(a)]; })] },
  { id: 'house', name: 'Relaxtay house', lv: 2, s: [L([24, 48], [24, 86], [76, 86], [76, 48]), L([14, 52], [50, 16], [86, 52]), rect(43, 62, 14, 24), rect(30, 56, 9, 9), rect(61, 56, 9, 9)] },
  { id: 'palm', name: 'Palm tree', lv: 2, s: [quad([46, 92], [42, 60], [54, 32]), quad([54, 32], [36, 16], [14, 34]), quad([54, 32], [44, 12], [30, 10]), quad([54, 32], [70, 10], [86, 18]), quad([54, 32], [76, 28], [88, 46]), quad([30, 92], [50, 86], [70, 92])] },
  { id: 'umbrella', name: 'Beach umbrella', lv: 2, s: [arc(50, 46, 38, 30, 180, 360, 30), arc(24.7, 46, 12.7, 6, 180, 0, 10), arc(50, 46, 12.6, 6, 180, 0, 10), arc(75.3, 46, 12.7, 6, 180, 0, 10), L([50, 16], [50, 82]), arc(56, 82, 6, 6, 180, 0, 10)] },
  { id: 'cactus', name: 'Cactus', lv: 2, s: [L([42, 90], [42, 22], ...arc(50, 22, 8, 8, 180, 360, 8).slice(1), [58, 90]), L([42, 60], [28, 60], [28, 40]), arc(23, 40, 5, 5, 0, -180, 8), L([18, 40], [18, 62], ...arc(28, 62, 10, 6, 180, 90, 6), [42, 68]), L([58, 52], [70, 52], [70, 32]), arc(75, 32, 5, 5, 180, 360, 8), L([80, 32], [80, 54], ...arc(70, 54, 10, 6, 0, 90, 6), [58, 60]), L([30, 90], [70, 90])] },
  { id: 'glasses', name: 'Sunglasses', lv: 2, s: [rrect(10, 40, 34, 24, 10), rrect(56, 40, 34, 24, 10), quad([44, 46], [50, 40], [56, 46]), L([10, 46], [4, 36]), L([90, 46], [96, 36])] },
  { id: 'flipflop', name: 'Flip-flop', lv: 2, s: [[...arc(50, 30, 18, 20, 180, 360, 14), ...arc(50, 66, 16, 26, 0, 180, 16), [32, 30]], L([50, 20], [36, 48]), L([50, 20], [64, 48])] },
  { id: 'cone', name: 'Ice cream', lv: 2, s: [L([30, 46], [50, 92], [70, 46], [30, 46]), L([38, 54], [62, 54]), L([42, 64], [58, 64]), arc(50, 40, 20, 18, 180, 360, 20), L([30, 40], [30, 46]), L([70, 40], [70, 46]), arc(56, 20, 4, 4, 0, 360, 10)] },
  { id: 'duck', name: 'Rubber duck', lv: 3, s: [[[30, 52], ...quad([30, 52], [12, 52], [16, 72], 8).slice(1), ...quad([16, 72], [26, 90], [56, 88], 8).slice(1), ...quad([56, 88], [86, 86], [84, 62], 8).slice(1), [70, 56]], arc(56, 38, 18, 18, 120, 420, 30), L([72, 32], [88, 36], [74, 44]), arc(60, 34, 3, 3, 0, 360, 10), quad([36, 66], [50, 76], [62, 64])] },
  { id: 'pineapple', name: 'Pineapple', lv: 3, s: [arc(50, 62, 22, 28, 0, 360, 36), L([34, 44], [62, 86]), L([46, 35], [72, 70]), L([66, 44], [38, 86]), L([54, 35], [28, 70]), L([40, 36], [34, 16], [46, 28], [50, 8], [54, 28], [66, 16], [60, 36])] },
  { id: 'drink', name: 'Poolside drink', lv: 3, s: [L([24, 22], [76, 22], [50, 54], [24, 22]), L([50, 54], [50, 84]), L([34, 86], [66, 86]), L([58, 30], [72, 8], [80, 8]), arc(28, 22, 9, 9, 180, 360, 12), L([32, 30], [68, 30])] },
];
export const drawingById = id => DRAWINGS.find(d => d.id === id);
// ---------- scoring: crop each to its own box, scale to the same grid, compare ink with a small tolerance ----------
export const GRID = 72;
function boxOf(strokes) { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const s of strokes) for (const p of s) { if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0]; if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1]; } return [x0, y0, x1, y1]; }
export function raster(strokes, N) {
  N = N || GRID; const g = new Uint8Array(N * N); if (!strokes.length) return g;
  const [x0, y0, x1, y1] = boxOf(strokes), pad = 4, w = Math.max(x1 - x0, 1e-6), h = Math.max(y1 - y0, 1e-6), sc = (N - 1 - pad * 2) / Math.max(w, h), ox = (N - 1 - w * sc) / 2, oy = (N - 1 - h * sc) / 2;
  const put = (x, y) => { const i = Math.round(x), j = Math.round(y); if (i >= 0 && j >= 0 && i < N && j < N) g[j * N + i] = 1; };
  for (const s of strokes) { if (s.length === 1) { put(ox + (s[0][0] - x0) * sc, oy + (s[0][1] - y0) * sc); continue; }
    for (let k = 1; k < s.length; k++) { const ax = ox + (s[k - 1][0] - x0) * sc, ay = oy + (s[k - 1][1] - y0) * sc, bx = ox + (s[k][0] - x0) * sc, by = oy + (s[k][1] - y0) * sc, n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) * 2)); for (let t = 0; t <= n; t++) put(ax + (bx - ax) * t / n, ay + (by - ay) * t / n); } }
  return g;
}
function dist(g, N) { // two-pass chamfer distance to the nearest ink pixel
  const INF = 1e9, d = new Float32Array(N * N); for (let i = 0; i < N * N; i++) d[i] = g[i] ? 0 : INF; const A = 1, B = 1.4142;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x; let v = d[i]; if (x > 0) v = Math.min(v, d[i - 1] + A); if (y > 0) { v = Math.min(v, d[i - N] + A); if (x > 0) v = Math.min(v, d[i - N - 1] + B); if (x < N - 1) v = Math.min(v, d[i - N + 1] + B); } d[i] = v; }
  for (let y = N - 1; y >= 0; y--) for (let x = N - 1; x >= 0; x--) { const i = y * N + x; let v = d[i]; if (x < N - 1) v = Math.min(v, d[i + 1] + A); if (y < N - 1) { v = Math.min(v, d[i + N] + A); if (x < N - 1) v = Math.min(v, d[i + N + 1] + B); if (x > 0) v = Math.min(v, d[i + N - 1] + B); } d[i] = v; }
  return d;
}
const near = (d, T0, T1) => d <= T0 ? 1 : d >= T1 ? 0 : 1 - (d - T0) / (T1 - T0);
// Returns {pct 0..100, p (how much of your ink sits on the picture's lines), r (how much of the picture you covered)}
export function score(model, mine, opt) {
  opt = opt || {}; const N = opt.N || GRID, T0 = opt.t0 == null ? 1.2 : opt.t0, T1 = opt.t1 == null ? 4.5 : opt.t1;
  const ink = mine.filter(s => s.length).length ? mine.filter(s => s.length) : []; if (!ink.length) return { pct: 0, p: 0, r: 0, f: 0 };
  const gm = raster(model, N), gu = raster(ink, N), dm = dist(gm, N), du = dist(gu, N); let ps = 0, pn = 0, rs = 0, rn = 0;
  for (let i = 0; i < N * N; i++) { if (gu[i]) { ps += near(dm[i], T0, T1); pn++; } if (gm[i]) { rs += near(du[i], T0, T1); rn++; } }
  const p = pn ? ps / pn : 0, r = rn ? rs / rn : 0; let f = p + r ? 2 * p * r / (p + r) : 0;
  // too much ink (scribbles, filling the box) is marked down even where it happens to touch the lines
  const ratio = rn ? pn / rn : 0, over = ratio > 1.6 ? Math.pow(1.6 / ratio, 0.7) : 1; f *= over;
  const pct = Math.max(0, Math.min(100, Math.round(100 * Math.min(1, f * 1.04))));
  return { pct, p: +p.toFixed(3), r: +r.toFixed(3), f: +f.toFixed(3), ink: +ratio.toFixed(2) };
}

const INK = '#0d1517';
export const COLORS = [['#017785', 'Teal'], ['#4fb3bf', 'Light teal'], ['#b3dde2', 'Pale teal'], ['#01606b', 'Dark teal'], ['#014b54', 'Deep teal'], ['#0d1517', 'Black'], ['#647275', 'Grey'], ['#c3cbcc', 'Light grey'], ['#ffffff', 'White']];
const SIZES = [['S', .007], ['M', .016], ['L', .034]];
const STAMPS = [['palm', 'Palm'], ['sun', 'Sun'], ['duck', 'Duck'], ['house', 'House'], ['logo', 'Relaxtay']];
const GKEY = 'rp:draw:gallery', GMAX = 12;
const IC = {
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
  clear: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  done: '<path d="m5 12 5 5 9-10"/>',
  pen: '<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="M14 6l4 4"/>',
  eraser: '<path d="M7 20h13M5 15l9-9 5 5-8 8H8z"/><path d="M10 10l5 5"/>',
  stamp: '<path d="M9 4h6v5l3 4H6l3-4z"/><path d="M5 17h14v3H5z"/>',
  save: '<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>',
  gallery: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 16 5-5 4 4 3-3 6 6"/><circle cx="15.5" cy="9" r="1.5"/>',
  dl: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', back: '<path d="M15 5l-7 7 7 7"/>'
};
const ico = k => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
// ---------- stamps (vector, drawn in the chosen color) ----------
function stampDraw(X, k, x, y, s, col, logo) {
  X.save(); X.translate(x, y); X.fillStyle = col; X.strokeStyle = col; X.lineCap = 'round'; X.lineJoin = 'round';
  const dark = col === '#ffffff' || col === '#c3cbcc' || col === '#b3dde2' ? '#647275' : null;
  if (k === 'sun') { X.beginPath(); X.arc(0, 0, s * .2, 0, 7); X.fill(); X.lineWidth = s * .055; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; X.beginPath(); X.moveTo(Math.cos(a) * s * .29, Math.sin(a) * s * .29); X.lineTo(Math.cos(a) * s * .43, Math.sin(a) * s * .43); X.stroke(); } if (dark) { X.strokeStyle = dark; X.lineWidth = s * .015; X.beginPath(); X.arc(0, 0, s * .2, 0, 7); X.stroke(); } }
  else if (k === 'palm') { X.lineWidth = s * .075; X.beginPath(); X.moveTo(-s * .04, s * .46); X.quadraticCurveTo(-s * .1, s * .08, s * .04, -s * .16); X.stroke();
    for (const [a, l] of [[-2.7, .44], [-2.1, .4], [-1.2, .38], [-.5, .42], [.15, .36]]) { X.save(); X.translate(s * .04, -s * .16); X.rotate(a); X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(s * l * .5, -s * .13, s * l, s * .04); X.quadraticCurveTo(s * l * .5, -s * .02, 0, 0); X.fill(); if (dark) { X.strokeStyle = dark; X.lineWidth = s * .012; X.stroke(); } X.restore(); }
    X.beginPath(); X.arc(s * .02, -s * .12, s * .045, 0, 7); X.arc(s * .1, -s * .1, s * .04, 0, 7); X.fill(); }
  else if (k === 'duck') { X.beginPath(); X.ellipse(-s * .04, s * .14, s * .34, s * .22, 0, 0, 7); X.fill(); X.beginPath(); X.arc(s * .14, -s * .16, s * .17, 0, 7); X.fill();
    X.fillStyle = dark || '#ffffff'; X.beginPath(); X.moveTo(s * .29, -s * .19); X.lineTo(s * .46, -s * .13); X.lineTo(s * .29, -s * .07); X.closePath(); X.globalAlpha = .9; X.fill(); X.globalAlpha = 1;
    X.fillStyle = '#ffffff'; X.beginPath(); X.arc(s * .18, -s * .2, s * .045, 0, 7); X.fill(); X.fillStyle = INK; X.beginPath(); X.arc(s * .19, -s * .2, s * .022, 0, 7); X.fill();
    X.strokeStyle = dark || 'rgba(255,255,255,.75)'; X.lineWidth = s * .03; X.beginPath(); X.moveTo(-s * .2, s * .1); X.quadraticCurveTo(-s * .04, s * .24, s * .12, s * .08); X.stroke(); }
  else if (k === 'house') { X.beginPath(); X.moveTo(-s * .42, -s * .02); X.lineTo(0, -s * .4); X.lineTo(s * .42, -s * .02); X.lineTo(s * .32, -s * .02); X.lineTo(s * .32, s * .38); X.lineTo(-s * .32, s * .38); X.lineTo(-s * .32, -s * .02); X.closePath(); X.fill();
    X.fillStyle = dark || '#ffffff'; X.fillRect(-s * .08, s * .12, s * .16, s * .26); X.fillRect(-s * .24, s * .04, s * .1, s * .1); X.fillRect(s * .14, s * .04, s * .1, s * .1); }
  else if (k === 'logo' && logo && logo.complete && logo.naturalWidth) { const w = s * 1.5, h = w * logo.naturalHeight / logo.naturalWidth; X.drawImage(logo, -w / 2, -h / 2, w, h); }
  X.restore();
}
export function mount(stage, ctx) {
  const V = ctx.variant || {}, FREE = V.mode === 'free', NEED = V.need || 70, GUIDE = !!V.guide, MEMO = V.memory || 0, POOL = DRAWINGS.filter(d => d.lv <= (V.lv || 3));
  const lname = n => /^Relaxtay/.test(n) ? n : n.charAt(0).toLowerCase() + n.slice(1);
  const LVNAME = FREE ? 'Free draw' : V.short || V.name || 'Copy it';
  const T = { mode: FREE ? 'free' : 'copy', state: 'ready', acts: [], cur: null, pic: POOL[Math.floor(Math.random() * POOL.length)], hidden: false, col: FREE ? COLORS[0][0] : INK, size: 1, tool: 'pen', stamp: 'palm', result: null, t0: 0 };
  const st = `<style>
  .dr-wrap{position:relative;display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .dr-hud{display:flex;gap:8px}.dr-hud div{flex:1 1 0;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .dr-hud b{font-size:17px;color:var(--brand-dd);overflow:hidden;text-overflow:ellipsis}.dr-hud small{font-weight:700;color:var(--muted);font-size:12px}
  .dr-hud div:first-child{flex-grow:1.6}
  .dr-main{display:grid;gap:10px;align-items:start}
  .dr-side{display:flex;gap:10px;min-width:0}
  .dr-model{position:relative;flex:none;border-radius:18px;background:#fff;box-shadow:var(--sh);border:2px solid var(--t100);overflow:hidden}
  .dr-model canvas{display:block;width:100%;height:100%}
  .dr-mlab{position:absolute;left:0;right:0;bottom:6px;text-align:center;font-weight:800;font-size:13px;color:var(--brand-dd);pointer-events:none}
  .dr-mcover{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;background:var(--brand);color:#fff;text-align:center;padding:10px;font-weight:700;font-size:14px;line-height:1.25}
  .dr-mcover b{font:400 44px/1 Gilda,Georgia,serif}
  .dr-cd{position:absolute;top:8px;right:8px;min-width:44px;height:44px;border-radius:22px;background:var(--brand);color:#fff;font:800 22px/44px Manrope,system-ui,sans-serif;text-align:center;box-shadow:0 2px 8px rgba(1,60,68,.25)}
  .dr-tools{display:flex;flex-wrap:wrap;gap:8px;align-content:flex-start;min-width:0}
  .dr-wide .dr-side .dr-b{flex-basis:108px}.dr-wide .dr-side .dr-b.pri{flex-basis:100%}
  .dr-b svg{flex:none}.dr-dot{display:block;flex:none;border-radius:50%;background:var(--ink)}
  .dr-b{flex:1 1 84px;min-height:58px;min-width:58px;border:2px solid var(--t200);border-radius:16px;background:#fff;color:var(--brand-dd);font:800 14px Manrope,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;gap:6px;padding:0 10px;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .dr-b:active{background:var(--t50)}.dr-b[disabled]{opacity:.4}
  .dr-b.on{background:var(--brand);border-color:var(--brand);color:#fff}
  .dr-b.pri{background:var(--brand);border-color:var(--brand);color:#fff;font-size:17px;flex-basis:100%;min-height:64px}
  .dr-tip{flex:1 1 100%;align-self:stretch;min-height:0;background:var(--t50);border-radius:16px;padding:10px 12px;color:var(--ink2);font-size:14px;line-height:1.45;font-weight:600}.dr-tip b{color:var(--brand-dd)}
  .dr-pal{display:flex;flex-wrap:wrap;gap:8px}
  .dr-sw{flex:none;width:56px;height:56px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px var(--line);touch-action:manipulation;padding:0}
  .dr-sw.on{box-shadow:0 0 0 3px var(--brand-dd)}
  .dr-sz{flex:none;width:56px;height:56px;border-radius:16px;border:2px solid var(--t200);background:#fff;display:flex;align-items:center;justify-content:center;touch-action:manipulation;padding:0}
  .dr-sz i{display:block;border-radius:50%;background:var(--ink)}.dr-sz.on{border-color:var(--brand);background:var(--t50)}
  .dr-st{flex:none;width:64px;height:58px;border-radius:16px;border:2px solid var(--t200);background:#fff;padding:2px;touch-action:manipulation}
  .dr-st.on{border-color:var(--brand);background:var(--t50)}.dr-st canvas{width:100%;height:100%;display:block;pointer-events:none}
  .dr-pad{position:relative;border-radius:20px;background:#fff;box-shadow:var(--sh);border:2px solid var(--t200);overflow:hidden;touch-action:none}
  .dr-pad canvas{position:absolute;left:0;top:0;width:100%;height:100%;display:block;touch-action:none}
  .dr-hint{position:absolute;left:0;right:0;top:12px;text-align:center;color:var(--muted);font-weight:700;font-size:14px;pointer-events:none}
  .dr-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(13,21,23,.32);border-radius:20px;z-index:5}
  .dr-card{touch-action:pan-y;background:#fff;border-radius:22px;padding:20px 20px 16px;box-shadow:0 10px 40px rgba(13,21,23,.3);text-align:center;width:min(94%,430px);max-height:100%;overflow:auto}
  .dr-card img.lg{width:min(60%,210px);height:auto;display:block;margin:0 auto 8px}
  .dr-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:2px 0 6px}.dr-card p{margin:0 0 12px;color:var(--ink2);font-size:15px;line-height:1.4}
  .dr-card .k{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--brand);margin-bottom:2px}
  .dr-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;margin-top:8px}
  .dr-go.line{background:#fff;color:var(--brand-dd);border:2px solid var(--t200)}
  .dr-pct{font:400 64px/1 Gilda,Georgia,serif;color:var(--brand-dd);margin:4px 0}
  .dr-stars{display:flex;justify-content:center;gap:6px;margin:4px 0 8px}.dr-stars svg{width:38px;height:38px}
  .dr-cmp{display:flex;gap:8px;justify-content:center;margin:6px 0 10px}.dr-cmp figure{margin:0;flex:1;max-width:150px}.dr-cmp canvas{width:100%;aspect-ratio:1;border-radius:12px;background:var(--t50);display:block}
  .dr-cmp figcaption{font-size:12px;font-weight:800;color:var(--muted);margin-top:3px}
  .dr-gal{position:absolute;inset:0;z-index:8;background:#fff;border-radius:20px;box-shadow:var(--sh);display:flex;flex-direction:column;overflow:hidden}
  .dr-gh{display:flex;align-items:center;gap:8px;padding:10px;border-bottom:1px solid var(--line)}.dr-gh h3{flex:1;font-size:24px;text-align:left;padding-left:6px}
  .dr-gl{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y;padding:12px;display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px;align-content:start}
  .dr-gl button{border:2px solid var(--line);border-radius:14px;padding:0;background:#fff;overflow:hidden;aspect-ratio:1;touch-action:manipulation}
  .dr-gl img{width:100%;height:100%;object-fit:contain;display:block;pointer-events:none}
  .dr-gv{flex:1;display:flex;flex-direction:column;gap:10px;padding:12px;min-height:0}.dr-gv img{flex:1;min-height:0;width:100%;object-fit:contain;border-radius:14px;border:1px solid var(--line)}
  .dr-gv .row{display:flex;gap:8px}
  .dr-empty{grid-column:1/-1;text-align:center;color:var(--muted);font-weight:700;padding:40px 10px}
  .dr-toast{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);background:var(--ink);color:#fff;border-radius:14px;padding:10px 16px;font-weight:800;font-size:15px;z-index:9;pointer-events:none;white-space:nowrap}
  @media (max-width:600px){#drTools .dr-b{flex-direction:column;gap:2px;font-size:11px;padding:4px 2px;flex-basis:70px}#drTools .dr-b span{display:inline}#drTools .dr-b.pri{flex-direction:row;font-size:16px;flex-basis:100%}.dr-hud div:nth-child(2) small{display:none}.dr-hud div:first-child{flex-grow:1.3}.dr-card .dr-sv{max-height:22vh!important}.dr-pal{flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;touch-action:pan-x;scrollbar-width:none;padding:3px}.dr-pal::-webkit-scrollbar{display:none}.dr-wrap .dr-pal{touch-action:pan-x}.dr-hud b{font-size:15px}.dr-hud div{padding:5px 8px}.dr-b{flex-basis:70px;font-size:13px;padding:0 6px}.dr-b span{display:none}.dr-b.pri span,.dr-b.lab span{display:inline}}
  </style>`;
  const hud = FREE ? `<div class="dr-hud"><div><small>Free draw</small><b>Just for fun</b></div><div><small>Saved</small><b id="drN">0</b></div></div>`
    : `<div class="dr-hud"><div><small>Copy</small><b id="drName">?</b></div><div><small>Level</small><b>${V.short || 'Medium'}</b></div><div><small>Win at</small><b>${NEED}%</b></div></div>`;
  const copyTools = `<div class="dr-tools" id="drTools"><button class="dr-b pri" id="drDone">${ico('done')}<span>Done</span></button><button class="dr-b lab" id="drUndo">${ico('undo')}<span>Undo</span></button><button class="dr-b lab" id="drClear">${ico('clear')}<span>Clear</span></button><div class="dr-tip" id="drTip">${MEMO ? `Look closely: the picture hides after ${MEMO} seconds.` : GUIDE ? 'Trace over the faint teal lines on the pad.' : 'Draw it any size. Every line counts!'}<br><b>${NEED}%</b> wins · <b>${Math.round(NEED + (100 - NEED) * .4)}%</b> ★★ · <b>${Math.round(NEED + (100 - NEED) * .7)}%</b> ★★★</div></div>`;
  const freeTools = `<div class="dr-pal" id="drPal">${'' }${COLORS.map(([c, n], i) => `<button class="dr-sw${i ? '' : ' on'}" data-c="${c}" style="background:${c}" aria-label="${n}"></button>`).join('')}</div>
    <div class="dr-pal" id="drStamps" hidden>${STAMPS.map(([k, n], i) => `<button class="dr-st${i ? '' : ' on'}" data-k="${k}" aria-label="${n} stamp"><canvas width="128" height="116"></canvas></button>`).join('')}</div>
    <div class="dr-tools" id="drTools"><button class="dr-b on" id="drPen">${ico('pen')}<span>Brush</span></button><button class="dr-b" id="drEr">${ico('eraser')}<span>Eraser</span></button><button class="dr-b" id="drSize" aria-label="Brush size"><i class="dr-dot" id="drDot"></i><span id="drSzL">Size M</span></button><button class="dr-b" id="drStamp">${ico('stamp')}<span>Stamps</span></button><button class="dr-b" id="drUndo">${ico('undo')}<span>Undo</span></button><button class="dr-b" id="drClear">${ico('clear')}<span>Clear</span></button><button class="dr-b" id="drSave">${ico('save')}<span>Finish</span></button><button class="dr-b" id="drGal">${ico('gallery')}<span>My drawings</span></button></div>`;
  const startCard = FREE ? `<div class="dr-card"><img class="lg" src="/play-preview/img/logo.png" alt="Relaxtay"><div class="k">Draw &amp; Copy</div><h3>Free draw</h3><p>Draw anything you like with brushes, colors and stamps. Tap Finish to keep it in My drawings on this device, or download it. Just for fun, no points.</p><button class="dr-go" id="drGo">Start drawing</button></div>`
    : `<div class="dr-card"><img class="lg" src="/play-preview/img/logo.png" alt="Relaxtay"><div class="k">Draw &amp; Copy · ${V.short || ''}</div><h3>Copy the picture</h3><p>${MEMO ? `The picture shows for ${MEMO} seconds, then it hides. Draw it from memory on the big pad.` : GUIDE ? 'Trace the faint lines on the big pad to copy the picture.' : 'Look at the picture and draw it on the big pad, any size.'} Tap Done when you finish. Score ${NEED}% or more to win.</p><button class="dr-go" id="drGo">Start</button></div>`;
  stage.innerHTML = st + `<div class="dr-wrap" id="drWrap">${hud}<div class="dr-main" id="drMain">
    ${FREE ? `<div class="dr-side" id="drSide" style="flex-direction:column">${freeTools}</div>` : `<div class="dr-side" id="drSide"><div class="dr-model" id="drModel"><canvas id="drM" aria-label="The picture to copy"></canvas><div class="dr-mlab" id="drMl"></div><div class="dr-mcover" id="drMc"><b>?</b>Tap Start to see the picture</div></div>${copyTools}</div>`}
    <div class="dr-pad" id="drPad"><canvas id="drG"></canvas><canvas id="drC" aria-label="Drawing pad. Draw with your finger."></canvas><div class="dr-hint" id="drHint"></div></div>
    </div><div class="dr-ov" id="drO">${startCard}</div></div>`;
  const $ = s => stage.querySelector(s), WRAP = $('#drWrap'), MAIN = $('#drMain'), SIDE = $('#drSide'), PAD = $('#drPad'), CG = $('#drG'), CC = $('#drC'), XG = CG.getContext('2d'), XC = CC.getContext('2d'), OV = $('#drO'), HINT = $('#drHint');
  const CM = $('#drM'), XM = CM && CM.getContext('2d');
  const LOGO = new Image(); LOGO.onload = () => { redraw(); paintStampBtns(); }; LOGO.src = '/play-preview/img/logo.png';
  let PW = 300, PH = 300, PS = 300, dpr = 1, MS = 160, destroyed = false, timers = [];
  const later = (f, ms) => { const t = setTimeout(() => { if (!destroyed) f(); }, ms); timers.push(t); return t; };
  // pad coordinates: unit space centred on the pad, 1 = the pad's short side
  const toU = (x, y) => [(x - PW / 2) / PS, (y - PH / 2) / PS], fromU = (u, v) => [PW / 2 + u * PS, PH / 2 + v * PS];
  const picU = (mx, my) => [(mx - 50) / 100 * .84, (my - 50) / 100 * .84];
  // ---------- layout ----------
  function layout() {
    const top = document.querySelector('.top'), tab = document.querySelector('.tabbar'), topH = top ? top.getBoundingClientRect().height : 0,
      tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, vh = window.innerHeight,
      W = WRAP.getBoundingClientRect().width || 360, STE = document.getElementById('status'), REF = STE || WRAP;
    const wide = W >= 700 && W > vh * .75; WRAP.classList.toggle('dr-wide', wide);
    if (wide) { const sideW = Math.round(Math.min(380, Math.max(250, W * .32))); MAIN.style.gridTemplateColumns = sideW + 'px 1fr'; SIDE.style.flexDirection = 'column'; PW = W - sideW - 10; MS = sideW - 4; }
    else { MAIN.style.gridTemplateColumns = '1fr'; if (!FREE) SIDE.style.flexDirection = 'row'; PW = W; MS = Math.round(Math.min(270, Math.max(170, W * .34))); }
    if (!FREE) { const md = $('#drModel'); md.style.width = MS + 'px'; md.style.height = MS + 'px'; const tl = $('#drTools'); tl.style.width = wide ? '100%' : ''; tl.style.flex = wide ? '' : '1'; tl.style.height = wide ? '' : MS + 'px'; const tp = $('#drTip'); tp.style.display = !wide && MS < 240 ? 'none' : ''; }
    // the pad fills the screen down to the tab bar once the game is scrolled to sit under the top bar
    const room = __f1Lim() - (PAD.getBoundingClientRect().top + window.scrollY) - 2;  /* fit1-20261108: the pad fills the screen down to the bottom bar at the page top, no scrolling */
    PH = wide ? Math.max(240, Math.min(room, PW * 1.05)) : Math.max(200, Math.min(room, W * 1.25));
    PW = Math.round(PW); PH = Math.round(PH); PS = Math.min(PW, PH);
    PAD.style.width = PW + 'px'; PAD.style.height = PH + 'px';
    for (let k = 0; k < 3; k++) { const o = __f1Over(stage); if (o <= 0.5 || PH <= 200) break; PH = Math.max(200, Math.floor(PH - o - 1)); PS = Math.min(PW, PH); PAD.style.height = PH + 'px'; }
    if (wide && !FREE) for (let k = 0; k < 3; k++) { const o = __f1Over(stage); if (o <= 0.5 || MS <= 170) break; MS = Math.max(170, Math.floor(MS - o - 1)); const md = $('#drModel'); md.style.width = MS + 'px'; md.style.height = MS + 'px'; md.style.alignSelf = 'center'; }
    dpr = Math.min(2, window.devicePixelRatio || 1);
    for (const c of [CG, CC]) { c.width = Math.round(PW * dpr); c.height = Math.round(PH * dpr); }
    if (CM) { CM.width = Math.round(MS * dpr); CM.height = Math.round(MS * dpr); }
    redraw(); drawModel(); }
  function scrollIn() { if (__f1Over(stage) <= 0.5) { if (window.scrollY > 0) window.scrollTo({ top: 0 }); return; } const top = document.querySelector('.top'), topH = top ? top.getBoundingClientRect().height : 0, STE = document.getElementById('status'), r = (STE || WRAP).getBoundingClientRect();
    window.scrollTo({ top: Math.max(0, window.scrollY + r.top - topH - 6) }); }
  // ---------- rendering ----------
  function pathPic(X, strokes, map, w, col) { X.save(); X.strokeStyle = col; X.lineWidth = w; X.lineCap = 'round'; X.lineJoin = 'round';
    for (const s of strokes) { X.beginPath(); s.forEach((p, i) => { const [x, y] = map(p[0], p[1]); i ? X.lineTo(x, y) : X.moveTo(x, y); }); X.stroke(); } X.restore(); }
  function drawModel() { if (!XM) return; XM.setTransform(dpr, 0, 0, dpr, 0, 0); XM.clearRect(0, 0, MS, MS); XM.fillStyle = '#fff'; XM.fillRect(0, 0, MS, MS);
    const k = MS * .82 / 100, o = MS * .07; pathPic(XM, T.pic.s, (x, y) => [o + x * k, o * .7 + y * k], Math.max(2.5, MS * .018), INK);
    $('#drMl').textContent = T.pic.name; }
  function drawGuides() { XG.setTransform(dpr, 0, 0, dpr, 0, 0); XG.clearRect(0, 0, PW, PH); XG.fillStyle = '#fff'; XG.fillRect(0, 0, PW, PH);
    if (!FREE && GUIDE && T.state !== 'ready') { XG.setLineDash([]); pathPic(XG, T.pic.s, (x, y) => fromU(...picU(x, y)), Math.max(5, PS * .016), 'rgba(1,119,133,.2)'); } }
  const segW = (a, w, pen) => Math.max(.6, w * (pen ? .35 + 1.3 * (a[2] == null ? .5 : a[2]) : 1));
  function seg(X, a, i, n, last) { // the i-th smoothed segment of a stroke (quadratic curves through the midpoints)
    const P = a.pts, w = a.w * PS, er = a.er; X.globalCompositeOperation = er ? 'destination-out' : 'source-over'; X.strokeStyle = a.c; X.lineCap = 'round'; X.lineJoin = 'round';
    const pt = j => fromU(P[j][0], P[j][1]), mid = (j, k) => { const p = pt(j), q = pt(k); return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; };
    X.beginPath();
    if (last) { if (n === 1) { const p = pt(0); X.fillStyle = a.c; X.arc(p[0], p[1], segW(P[0], w, a.pen) / 2, 0, 7); X.fill(); X.globalCompositeOperation = 'source-over'; return; } const m = mid(n - 2, n - 1), p = pt(n - 1); X.lineWidth = segW(P[n - 1], w, a.pen); X.moveTo(m[0], m[1]); X.lineTo(p[0], p[1]); }
    else if (i === 1) { const p = pt(0), m = mid(0, 1); X.lineWidth = segW(P[0], w, a.pen); X.moveTo(p[0], p[1]); X.lineTo(m[0], m[1]); }
    else { const m0 = mid(i - 2, i - 1), c = pt(i - 1), m1 = mid(i - 1, i); X.lineWidth = segW(P[i - 1], w, a.pen); X.moveTo(m0[0], m0[1]); X.quadraticCurveTo(c[0], c[1], m1[0], m1[1]); }
    X.stroke(); X.globalCompositeOperation = 'source-over'; }
  function drawAct(X, a) { if (a.t === 'ink') { const n = a.pts.length; for (let i = 1; i < n; i++) seg(X, a, i, n, false); seg(X, a, n, n, true); }
    else if (a.t === 'stamp') { const [x, y] = fromU(a.x, a.y); stampDraw(X, a.k, x, y, a.s * PS, a.c, LOGO); } }
  const live = () => { let k = 0; for (let i = T.acts.length - 1; i >= 0; i--) if (T.acts[i].t === 'clear') { k = i + 1; break; } return T.acts.slice(k); };
  function redraw() { drawGuides(); XC.setTransform(dpr, 0, 0, dpr, 0, 0); XC.clearRect(0, 0, PW, PH); for (const a of live()) drawAct(XC, a); if (T.cur) drawAct(XC, T.cur); hint(); }
  function hint() { const has = live().length || T.cur; HINT.textContent = T.state === 'draw' && !has ? (FREE ? (T.tool === 'stamp' ? 'Tap the pad to stamp' : 'Draw anywhere with your finger') : GUIDE ? 'Trace the faint lines' : 'Draw the picture here, any size') : T.state === 'memo' ? 'Look closely…' : ''; }
  // ---------- input ----------
  let pid = null;
  const at = e => { const r = CC.getBoundingClientRect(); return [(e.clientX - r.left) * PW / r.width, (e.clientY - r.top) * PH / r.height]; };
  const pr = e => e.pointerType === 'pen' && e.pressure > 0 ? e.pressure : null;
  CC.addEventListener('pointerdown', e => { e.preventDefault(); if (T.state !== 'draw' || pid != null) return; if (e.pointerType === 'touch' && T.penSeen && Date.now() - T.penSeen < 3000) return;
    if (e.pointerType === 'pen') T.penSeen = Date.now();
    const [x, y] = at(e), u = toU(x, y);
    if (FREE && T.tool === 'stamp') { T.acts.push({ t: 'stamp', k: T.stamp, x: u[0], y: u[1], s: [.16, .26, .4][T.size], c: T.col }); redraw(); upd(); return; }
    pid = e.pointerId; try { CC.setPointerCapture(pid); } catch (_) { }
    const er = FREE && T.tool === 'eraser', w = FREE ? SIZES[T.size][1] * (er ? 2.2 : 1) : Math.max(.009, 4 / PS);
    T.cur = { t: 'ink', c: er ? '#000' : T.col, w, er, pen: e.pointerType === 'pen', pts: [[u[0], u[1], pr(e)]] }; hint(); });
  CC.addEventListener('pointermove', e => { if (e.pointerId !== pid || !T.cur) return; e.preventDefault(); const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const ev of (evs.length ? evs : [e])) { const [x, y] = at(ev), u = toU(x, y), P = T.cur.pts, l = P[P.length - 1]; if (Math.hypot((u[0] - l[0]) * PS, (u[1] - l[1]) * PS) < 1.6) continue;
      P.push([u[0], u[1], pr(ev)]); XC.setTransform(dpr, 0, 0, dpr, 0, 0); seg(XC, T.cur, P.length - 1, P.length, false); } });
  const up = e => { if (e.pointerId !== pid) return; pid = null; const a = T.cur; T.cur = null; if (!a) return; XC.setTransform(dpr, 0, 0, dpr, 0, 0); seg(XC, a, a.pts.length, a.pts.length, true); T.acts.push(a); upd(); };
  CC.addEventListener('pointerup', up); CC.addEventListener('pointercancel', up); CC.addEventListener('lostpointercapture', up);
  const noScroll = e => { if (!e.target.closest('.dr-gl,.dr-pal,.dr-card')) e.preventDefault(); };
  WRAP.addEventListener('touchmove', noScroll, { passive: false }); PAD.addEventListener('touchstart', e => e.preventDefault(), { passive: false });
  WRAP.addEventListener('gesturestart', e => e.preventDefault());
  function upd() { const n = live().length; const u = $('#drUndo'), c = $('#drClear'); if (u) u.disabled = !T.acts.length || T.state !== 'draw'; if (c) c.disabled = !n || T.state !== 'draw'; const d = $('#drDone'); if (d) d.disabled = T.state !== 'draw'; hint(); }
  $('#drUndo').addEventListener('click', () => { if (T.state !== 'draw') return; T.acts.pop(); redraw(); upd(); });
  $('#drClear').addEventListener('click', () => { if (T.state !== 'draw' || !live().length) return; T.acts.push({ t: 'clear' }); redraw(); upd(); });
  // ---------- copy mode ----------
  function setCover(html) { const c = $('#drMc'); if (!c) return; if (html) { c.innerHTML = html; c.style.display = ''; } else c.style.display = 'none'; }
  function start() { if (T.state !== 'ready') return; OV.style.display = 'none'; OV.innerHTML = ''; T.t0 = Date.now(); scrollIn();
    if (FREE) { T.state = 'draw'; ctx.status('Free draw. Pick a color and draw. Tap Finish to save it.'); redraw(); upd(); return; }
    $('#drName').textContent = T.pic.name; drawModel(); setCover(null);
    if (MEMO) { T.state = 'memo'; let left = MEMO; const md = $('#drModel'), cd = document.createElement('div'); cd.className = 'dr-cd'; cd.textContent = left; md.appendChild(cd);
      ctx.status(`Remember the ${lname(T.pic.name)}! It hides in ${left} seconds.`); redraw(); upd();
      const tick = () => { left--; if (left > 0) { cd.textContent = left; ctx.status(`Remember the ${lname(T.pic.name)}! It hides in ${left} seconds.`); later(tick, 1000); return; }
        cd.remove(); T.hidden = true; setCover(`<b>?</b>Now draw the ${lname(T.pic.name)} from memory`); const tp = $('#drTip'); if (tp) tp.firstChild.textContent = 'The picture is hidden now. Draw it from memory!'; T.state = 'draw'; ctx.status('Draw it from memory, then tap Done.'); redraw(); upd(); };
      later(tick, 1000); return; }
    T.state = 'draw'; ctx.status(GUIDE ? `Trace the ${lname(T.pic.name)}, then tap Done.` : `Copy the ${lname(T.pic.name)}, then tap Done.`); redraw(); upd(); }
  $('#drGo').addEventListener('click', start);
  const mine = () => live().filter(a => a.t === 'ink' && !a.er).map(a => a.pts.map(p => [p[0] * 100, p[1] * 100]));
  const STAR = on => `<svg viewBox="0 0 24 24"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" fill="${on ? '#017785' : '#e4eced'}" stroke="${on ? '#014b54' : '#c3cbcc'}" stroke-width="1"/></svg>`;
  const starsOf = p => p < NEED ? 0 : p >= NEED + (100 - NEED) * .7 ? 3 : p >= NEED + (100 - NEED) * .4 ? 2 : 1;
  function cmpCanvas(strokes, col) { const c = document.createElement('canvas'), n = 240; c.width = n; c.height = n; const X = c.getContext('2d'); if (!strokes.length) return c;
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const s of strokes) for (const p of s) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
    const k = n * .8 / Math.max(x1 - x0, y1 - y0, 1e-6), ox = (n - (x1 - x0) * k) / 2, oy = (n - (y1 - y0) * k) / 2;
    pathPic(X, strokes, (x, y) => [ox + (x - x0) * k, oy + (y - y0) * k], 5, col); return c; }
  function done() { if (T.state !== 'draw' || FREE) return; const m = mine(); if (!m.length) { ctx.status('Draw the picture first, then tap Done.'); return; }
    T.state = 'over'; upd(); const r = score(T.pic.s, m); T.result = r; const pct = r.pct, stars = starsOf(pct), won = pct >= NEED; setCover(null);
    OV.innerHTML = `<div class="dr-card"><img class="lg" src="/play-preview/img/logo.png" alt="Relaxtay" style="width:min(44%,150px)"><div class="k">${T.pic.name} · ${V.short || ''}</div><div class="dr-pct" id="drPct">${pct}%</div><div class="dr-stars">${STAR(stars >= 1) + STAR(stars >= 2) + STAR(stars >= 3)}</div><div class="dr-cmp"><figure id="drF1"><figcaption>The picture</figcaption></figure><figure id="drF2"><figcaption>Your copy</figcaption></figure></div><p>${won ? (stars === 3 ? 'Wow, that is a great copy!' : stars === 2 ? 'Really good copy!' : 'Nice, you made it!') : pct >= NEED - 15 ? `So close! You need ${NEED}% to win. Try again!` : `Not quite. You need ${NEED}% to win. Try again!`}</p></div>`;
    $('#drF1').prepend(cmpCanvas(T.pic.s, INK)); $('#drF2').prepend(cmpCanvas(m, '#017785')); OV.style.display = '';
    const secs = Math.round((Date.now() - T.t0) / 1000);
    if (won) { ctx.status(`${pct}% · ${'★'.repeat(stars)} You win!`); later(() => ctx.win({ text: `You copied the ${lname(T.pic.name)} with a ${pct}% match${stars ? ' (' + stars + ' star' + (stars > 1 ? 's' : '') + ')' : ''} at Draw & Copy!`, score: pct }), 1600); }
    else { ctx.status(`${pct}%. You need ${NEED}% to win.`); later(() => ctx.lose({ title: 'Try again', text: `Your copy of the ${lname(T.pic.name)} scored ${pct}%. You need ${NEED}% to win on ${V.short || 'this level'}. Draw every line you see, about the same shape, and don't add extra scribbles.` }), 1600); }
    api.secs = secs; }
  const dn = $('#drDone'); if (dn) dn.addEventListener('click', done);
  // ---------- free draw ----------
  function toast(t) { const d = document.createElement('div'); d.className = 'dr-toast'; d.textContent = t; WRAP.appendChild(d); later(() => d.remove(), 1800); }
  function setTool(t) { T.tool = t; for (const [id, k] of [['#drPen', 'pen'], ['#drEr', 'eraser'], ['#drStamp', 'stamp']]) $(id).classList.toggle('on', t === k); $('#drStamps').hidden = t !== 'stamp'; hint(); layout(); }
  function paintStampBtns() { if (!FREE) return; stage.querySelectorAll('.dr-st').forEach(b => { const c = b.querySelector('canvas'), X = c.getContext('2d'); X.clearRect(0, 0, 128, 116); stampDraw(X, b.dataset.k, 64, 58, 92, T.col === '#ffffff' ? '#b3dde2' : T.col, LOGO); }); }
  function composite(maxW) { const k = maxW ? Math.min(1, maxW / (PW * dpr)) : 1, c = document.createElement('canvas'); c.width = Math.round(PW * dpr * k); c.height = Math.round(PH * dpr * k); const X = c.getContext('2d'); X.fillStyle = '#fff'; X.fillRect(0, 0, c.width, c.height); X.drawImage(CC, 0, 0, c.width, c.height); return c; }
  const gal = () => { try { return JSON.parse(localStorage.getItem(GKEY) || '[]'); } catch (_) { return []; } };
  function putGal(list) { while (list.length) { try { localStorage.setItem(GKEY, JSON.stringify(list)); return true; } catch (_) { list.pop(); } } return false; }
  function saveNow() { if (!live().length) { toast('Draw something first'); return null; } const img = composite(1000).toDataURL('image/jpeg', .86), item = { id: Date.now().toString(36), at: Date.now(), img };
    const list = gal(); list.unshift(item); list.length = Math.min(list.length, GMAX); const ok = putGal(list); updN(); return ok ? item : null; }
  function updN() { const n = $('#drN'); if (n) n.textContent = gal().length; }
  const fname = at => { const d = new Date(at), z = n => String(n).padStart(2, '0'); return `relaxtay-drawing-${d.getFullYear()}${z(d.getMonth() + 1)}${z(d.getDate())}-${z(d.getHours())}${z(d.getMinutes())}.png`; };
  function download(src, at) { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight; c.getContext('2d').drawImage(im, 0, 0);
      c.toBlob(async b => { if (!b) return; const f = new File([b], fname(at), { type: 'image/png' });
        try { if (navigator.canShare && navigator.canShare({ files: [f] }) && navigator.share) { await navigator.share({ files: [f], title: 'My Relaxtay drawing' }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
        const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = f.name; document.body.appendChild(a); a.click(); later(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); api.downloads = (api.downloads || 0) + 1; }, 'image/png'); }; im.src = src; }
  function finish() { if (T.state !== 'draw') return; const it = saveNow(); if (!it) return; ctx.status('Saved to My drawings on this device.');
    OV.innerHTML = `<div class="dr-card"><img class="lg" src="/play-preview/img/logo.png" alt="Relaxtay"><div class="k">Free draw · just for fun</div><h3>Saved!</h3><p>Your drawing is in My drawings on this device.</p><img src="${it.img}" alt="Your drawing" class="dr-sv" style="width:100%;max-height:30vh;object-fit:contain;border-radius:14px;border:1px solid var(--line);margin-bottom:6px"><button class="dr-go" id="drDl">Download picture</button><div style="display:flex;gap:8px"><button class="dr-go line" id="drKeep">Keep drawing</button><button class="dr-go line" id="drNew">New drawing</button></div></div>`;
    OV.style.display = ''; T.state = 'saved';
    $('#drDl').onclick = () => download(it.img, it.at); $('#drKeep').onclick = () => { OV.style.display = 'none'; T.state = 'draw'; upd(); };
    $('#drNew').onclick = () => { T.acts = []; OV.style.display = 'none'; T.state = 'draw'; redraw(); upd(); }; }
  function openGal(sel) { const list = gal(); let g = stage.querySelector('.dr-gal'); if (!g) { g = document.createElement('div'); g.className = 'dr-gal'; MAIN.style.position = 'relative'; WRAP.appendChild(g); }
    const close = () => { g.remove(); };
    if (sel) { g.innerHTML = `<div class="dr-gh"><button class="dr-b" id="gBack" style="flex:0 0 auto">${ico('back')}<span>All</span></button><h3>My drawing</h3><button class="dr-b" id="gX" style="flex:0 0 auto" aria-label="Close">${ico('x')}</button></div><div class="dr-gv"><img src="${sel.img}" alt="Drawing"><div class="row"><button class="dr-b on" id="gDl">${ico('dl')}<span>Download</span></button><button class="dr-b" id="gDel">${ico('clear')}<span>Delete</span></button></div></div>`;
      g.querySelector('#gBack').onclick = () => openGal(); g.querySelector('#gX').onclick = close; g.querySelector('#gDl').onclick = () => download(sel.img, sel.at);
      g.querySelector('#gDel').onclick = () => { putGal(gal().filter(x => x.id !== sel.id)); if (!gal().length) localStorage.removeItem(GKEY); updN(); openGal(); }; return; }
    g.innerHTML = `<div class="dr-gh"><h3>My drawings</h3><button class="dr-b" id="gX" style="flex:0 0 auto">${ico('x')}<span>Close</span></button></div><div class="dr-gl">${list.length ? list.map(x => `<button data-id="${x.id}" aria-label="Open drawing"><img src="${x.img}" alt=""></button>`).join('') : '<div class="dr-empty">No drawings yet. Draw something and tap Finish.</div>'}</div>`;
    g.querySelector('#gX').onclick = close; g.querySelectorAll('.dr-gl button').forEach(b => b.onclick = () => openGal(list.find(x => x.id === b.dataset.id))); }
  if (FREE) {
    stage.querySelectorAll('.dr-sw').forEach(b => b.addEventListener('click', () => { T.col = b.dataset.c; stage.querySelectorAll('.dr-sw').forEach(x => x.classList.toggle('on', x === b)); if (T.tool === 'eraser') setTool('pen'); paintStampBtns(); }));
    const szUI = () => { const d = $('#drDot'), px = [8, 15, 26][T.size]; d.style.width = d.style.height = px + 'px'; $('#drSzL').textContent = 'Size ' + SIZES[T.size][0]; }; szUI();
    $('#drSize').onclick = () => { T.size = (T.size + 1) % 3; szUI(); };
    stage.querySelectorAll('.dr-st').forEach(b => b.addEventListener('click', () => { T.stamp = b.dataset.k; stage.querySelectorAll('.dr-st').forEach(x => x.classList.toggle('on', x === b)); }));
    $('#drPen').onclick = () => setTool('pen'); $('#drEr').onclick = () => setTool('eraser'); $('#drStamp').onclick = () => setTool(T.tool === 'stamp' ? 'pen' : 'stamp');
    $('#drSave').onclick = finish; $('#drGal').onclick = () => openGal(); updN(); paintStampBtns();
  }
  const kd = e => { if ((e.key === 'Enter' || e.key === ' ') && T.state === 'ready' && !e.target.closest('select,input,textarea')) { e.preventDefault(); start(); } else if ((e.metaKey || e.ctrlKey) && e.key === 'z' && T.state === 'draw') { e.preventDefault(); T.acts.pop(); redraw(); upd(); } };
  document.addEventListener('keydown', kd);
  ctx.status(FREE ? 'Free draw: tap Start drawing.' : `Copy the picture. Score ${NEED}% to win. Tap Start.`);
  const api = stage._draw = { T, DRAWINGS, score, start, done, finish, openGal, gal, setTool, mine,
    setPic: id => { const d = drawingById(id); if (d && T.state === 'ready') { T.pic = d; drawModel(); } },
    // where a picture point lands on screen when traced on the pad (for automated tests and the how-to video)
    picToScreen: (mx, my, sc, dx, dy) => { const r = CC.getBoundingClientRect(); sc = sc || 1; const [u, v] = picU(mx, my), [x, y] = fromU(u * sc + (dx || 0), v * sc + (dy || 0)); return [r.left + x * r.width / PW, r.top + y * r.height / PH]; },
    padRect: () => CC.getBoundingClientRect() };
  const RO = window.ResizeObserver ? new ResizeObserver(() => { const w = WRAP.getBoundingClientRect().width; if (Math.abs(w - (api.lw || 0)) > 2) { api.lw = w; layout(); } }) : null; if (RO) RO.observe(WRAP);
  const onRz = () => layout(); window.addEventListener('resize', onRz);
  layout(); api.lw = WRAP.getBoundingClientRect().width; upd(); __f1Later(layout, () => document.body.contains(PAD)); addEventListener('orientationchange', onRz);
  return { destroy() { destroyed = true; timers.forEach(clearTimeout); if (RO) RO.disconnect(); document.removeEventListener('keydown', kd); window.removeEventListener('resize', onRz); removeEventListener('orientationchange', onRz); } };
}

/* fit1-20261108: fit-to-screen helpers (the whole game fits between the page header and the bottom bar / iPad home bar, no scrolling) */
function __f1SafeB() { let p = document.getElementById('f1SafeB'); if (!p) { p = document.createElement('div'); p.id = 'f1SafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; }
function __f1Lim() { const tab = document.querySelector('.tabbar'), tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, vh = (window.visualViewport && window.visualViewport.height) || window.innerHeight; return vh - Math.max(tabH, __f1SafeB()) - 10; }
function __f1Room(el) { return __f1Lim() - (el.getBoundingClientRect().top + window.scrollY); }   /* px from el's top down to the usable bottom (page scrolled to top) */
function __f1Over(el) { return el.getBoundingClientRect().bottom + window.scrollY - __f1Lim(); }   /* px el's bottom hangs below the usable bottom (<=0 fits) */
function __f1Later(fn, alive) { [60, 300, 900, 2000].forEach(t => setTimeout(() => { if (!alive || alive()) fn(); }, t)); try { document.fonts && document.fonts.ready.then(() => { if (!alive || alive()) fn(); }); } catch (e) { } }
function __f1FitW(stage, el, minW, prop) { prop = prop || 'maxWidth'; el.style[prop] = ''; for (let k = 0; k < 6; k++) { const o = __f1Over(stage); if (o <= 0.5) break; const r = el.getBoundingClientRect(); if (r.width <= minW + 0.5 || r.height < 20) break; el.style[prop] = Math.max(minW, Math.floor(r.width * (1 - (o + 1) / r.height))) + 'px'; } }   /* shrink a width-scaled element (board) until the whole stage fits */
function __f1Fit(stage, apply, lo, hi) { apply(hi); if (__f1Over(stage) <= 0.5) return hi; apply(lo); if (__f1Over(stage) > 0.5) return lo; for (let k = 0; k < 9 && hi - lo > 2; k++) { const m = Math.floor((lo + hi) / 2); apply(m); if (__f1Over(stage) <= 0.5) lo = m; else hi = m; } apply(lo); return lo; }   /* largest size in [lo,hi] whose stage fits */
function __f1Board(stage, el, min, after) { const fit = () => { if (!document.body.contains(el)) return; el.style.minWidth = '0'; el.style.width = ''; const full = Math.floor(el.getBoundingClientRect().width); __f1Fit(stage, w => { el.style.width = w + 'px'; }, Math.min(full, min), full); after && after(); };
  fit(); __f1Later(fit, () => document.body.contains(el)); addEventListener('resize', fit); addEventListener('orientationchange', fit); return () => { removeEventListener('resize', fit); removeEventListener('orientationchange', fit); }; }   /* a square/aspect board takes the width the screen height allows (natural CSS width is the cap) */

// Magnet Tiles for Relaxtay Play (Little kids, Nov 8 2026). Translucent square and triangle tiles that snap edge to edge.
// Drag from the tray, tap a tile to turn it, two-finger twist, drag back to the tray to remove. "Try this" picture cards show a
// ghost to fill. "3D house" stands the flat picture up as the front of a little house (back wall, sides and roof come out of it).
// Just for fun: never calls ctx.win / ctx.lose. Test hook: stage._magtiles.
// build3d-20261108: 3D button (real 3D building on a cube lattice, any side, inside) + full-colour palette (Little kids colours setting).
let __KC = null; try { __KC = await import('../kidscolors.js'); } catch (e) { __KC = null; }
const kidsFull = () => { try { return !(__KC && __KC.kidsBrand && __KC.kidsBrand()); } catch (e) { return true; } };
function littleKit(stage, P, o) {
  const MUTE_KEY = 'rp:little:mute';
  let AC = null; const muted = () => localStorage.getItem(MUTE_KEY) === '1';
  const ac = () => { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } } if (AC && AC.state === 'suspended') AC.resume(); return AC; };
  function tone(f0, f1, dur, type, vol, delay) { const a = ac(); if (!a) return; const t = a.currentTime + (delay || 0); const os = a.createOscillator(), g = a.createGain(); os.type = type || 'sine'; os.frequency.setValueAtTime(f0, t); if (f1) os.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || .18, t + .012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); os.connect(g).connect(a.destination); os.start(t); os.stop(t + dur + .02); }
  function noise(dur, vol, freq, delay) { const a = ac(); if (!a) return; const t = a.currentTime + (delay || 0); const n = Math.floor(a.sampleRate * dur), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2); const s = a.createBufferSource(); s.buffer = b; const f = a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = freq || 900; const g = a.createGain(); g.gain.value = vol || .25; s.connect(f).connect(g).connect(a.destination); s.start(t); }
  const SFX = {
    click: () => tone(900, 600, .06, 'triangle', .12), pop: () => tone(520, 880, .09, 'sine', .16), snap: () => { tone(1400, 900, .035, 'square', .06); tone(700, 500, .05, 'triangle', .1, .01); },
    thud: () => { tone(140, 60, .18, 'sine', .28); noise(.12, .18, 400); }, beep: () => { tone(660, 0, .12, 'square', .07); tone(660, 0, .12, 'square', .07, .16); },
    horn: () => { tone(330, 0, .35, 'sawtooth', .05); tone(415, 0, .35, 'sawtooth', .04); }, chime: () => { [784, 988, 1175].forEach((f, i) => tone(f, 0, .5, 'sine', .1, i * .09)); },
    whoosh: () => noise(.45, .18, 1600), splash: () => { noise(.6, .22, 2200); tone(500, 200, .3, 'sine', .05); },
  };
  const sfx = k => { if (muted() || !SFX[k]) return; try { SFX[k](); } catch (e) { } };
  const css = document.createElement('style'); css.textContent = `
  .${P}-root{position:relative;width:100%;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;font-family:Manrope,system-ui,sans-serif;color:#0d1517}
  .${P}-root *{-webkit-tap-highlight-color:transparent}
  .${P}-bar{display:flex;gap:10px;align-items:center;margin-bottom:10px;flex-wrap:wrap}
  .${P}-btn{min-width:72px;min-height:72px;border-radius:20px;border:0;background:#eef7f8;color:#014b54;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font:800 12px Manrope,system-ui,sans-serif;padding:6px 10px;cursor:pointer;box-shadow:0 2px 0 #b3dde2;touch-action:manipulation}
  .${P}-btn svg{width:32px;height:32px}.${P}-btn:active{transform:translateY(2px);box-shadow:none}
  .${P}-btn.on{background:#017785;color:#fff;box-shadow:0 2px 0 #014b54}.${P}-btn.dk{background:#0d1517;color:#fff;box-shadow:0 2px 0 #555}
  .${P}-sp{flex:1}
  .${P}-ov{position:absolute;inset:0;z-index:20;display:flex;align-items:center;justify-content:center;background:rgba(1,75,84,.55);border-radius:22px;padding:16px}
  .${P}-card{background:#fff;border-radius:26px;padding:26px 22px 22px;max-width:440px;width:100%;text-align:center;box-shadow:0 18px 50px rgba(0,0,0,.25)}
  .${P}-card img{height:30px;margin-bottom:10px}.${P}-card h3{font-family:Gilda,Georgia,serif;font-weight:400;font-size:34px;margin:4px 0 6px;color:#014b54}
  .${P}-card p{margin:0 0 16px;font-size:16px;color:#3c4a4d}.${P}-card .ic{width:110px;height:110px;margin:4px auto 6px}
  .${P}-go{width:150px;height:150px;border-radius:50%;border:0;background:#017785;color:#fff;box-shadow:0 6px 0 #014b54;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}
  .${P}-go svg{width:70px;height:70px}.${P}-go:active{transform:translateY(4px);box-shadow:0 2px 0 #014b54}
  .${P}-tag{display:block;margin-top:10px;font:800 13px Manrope,sans-serif;color:#5d6b6e;letter-spacing:.02em}`;
  const I = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5h4v5"/></svg>',
    snd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h4l5-4v13l-5-4H4z" fill="currentColor"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
    mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h4l5-4v13l-5-4H4z" fill="currentColor"/><path d="M17 9.5l5 5M22 9.5l-5 5"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
  };
  const root = document.createElement('div'); root.className = P + '-root';
  root.innerHTML = `<div class="${P}-bar"><button class="${P}-btn" data-k="home" aria-label="Done">${I.home}<span>Done</span></button><span class="${P}-sp"></span><button class="${P}-btn" data-k="snd" aria-label="Sound on or off">${muted() ? I.mute : I.snd}<span>${muted() ? 'Sound off' : 'Sound'}</span></button></div>
  <div class="${P}-ov"><div class="${P}-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="ic">${o.icon || ''}</div><h3>${o.title}</h3><p>${o.blurb || ''}</p><button class="${P}-go" aria-label="Play">${I.play}</button><span class="${P}-tag">Just for fun · no score</span></div></div>`;
  stage.appendChild(css); stage.appendChild(root);
  const bar = root.querySelector('.' + P + '-bar'), ov = root.querySelector('.' + P + '-ov'), sndB = bar.querySelector('[data-k=snd]');
  bar.querySelector('[data-k=home]').addEventListener('click', () => { sfx('click'); location.hash = '#/'; });
  sndB.addEventListener('click', () => { localStorage.setItem(MUTE_KEY, muted() ? '0' : '1'); sndB.innerHTML = (muted() ? I.mute : I.snd) + `<span>${muted() ? 'Sound off' : 'Sound'}</span>`; sfx('click'); });
  ov.querySelector('.' + P + '-go').addEventListener('click', () => { ac(); ov.style.display = 'none'; sfx('chime'); o.onStart && o.onStart(); });
  // add a button to the bar (before the spacer): K.button({k, icon, label, on})
  function button(b) { const el = document.createElement('button'); el.className = P + '-btn' + (b.dark ? ' dk' : ''); el.dataset.k = b.k; el.setAttribute('aria-label', b.label); el.innerHTML = (b.icon || '') + `<span>${b.label}</span>`; el.addEventListener('click', e => { sfx('click'); b.on && b.on(e, el); }); bar.insertBefore(el, bar.querySelector('.' + P + '-sp')); return el; }
  return { root, bar, ov, sfx, muted, button, ac, destroy() { try { AC && AC.close(); } catch (e) { } } };
}

const H3 = Math.sqrt(3) / 2, TAU = Math.PI * 2;
const COLORS = {
  teal: { f: [1, 119, 133], a: .60, e: '#013f47' }, aqua: { f: [43, 176, 189], a: .55, e: '#01606b' }, mint: { f: [150, 214, 220], a: .62, e: '#01606b' },
  frost: { f: [255, 255, 255], a: .62, e: '#3c4a4d' }, grey: { f: [150, 163, 166], a: .62, e: '#2b3537' }, smoke: { f: [40, 56, 60], a: .62, e: '#0d1517' },
};
const BRAND_COLORS = JSON.parse(JSON.stringify(COLORS));
const FULL_COLORS = { teal: { f: [47, 134, 255], a: .58, e: '#1a4fa8' }, aqua: { f: [46, 204, 90], a: .56, e: '#1b7a37' }, mint: { f: [255, 210, 31], a: .62, e: '#9a7400' }, frost: { f: [255, 59, 59], a: .56, e: '#a51d1d' }, grey: { f: [155, 89, 255], a: .56, e: '#5b2aa8' }, smoke: { f: [255, 138, 31], a: .6, e: '#a55400' } };
function kidsColours(full) { const src = full ? FULL_COLORS : BRAND_COLORS; Object.keys(src).forEach(k => { COLORS[k] = JSON.parse(JSON.stringify(src[k])); }); }
const PALETTE = ['mix', 'teal', 'aqua', 'frost', 'grey', 'smoke'];
const MIXSEQ = ['teal', 'aqua', 'frost', 'mint', 'grey', 'teal', 'smoke', 'aqua', 'mint'];
// local shapes around their centroid, all clockwise on screen (y down)
function cen(v) { let x = 0, y = 0; v.forEach(p => { x += p[0]; y += p[1]; }); return [x / v.length, y / v.length]; }
function local(v) { const c = cen(v); return v.map(p => [p[0] - c[0], p[1] - c[1]]); }
const LOCAL = { sq: local([[0, 0], [1, 0], [1, 1], [0, 1]]), eq: local([[.5, -H3], [1, 0], [0, 0]]), rt: local([[0, 0], [0, -1], [1, 0]].reverse()) };
(function fixWinding() { const ar = v => { let s = 0; for (let i = 0; i < v.length; i++) { const a = v[i], b = v[(i + 1) % v.length]; s += a[0] * b[1] - b[0] * a[1]; } return s; }; for (const k in LOCAL) if (ar(LOCAL[k]) < 0) LOCAL[k].reverse(); })();
const SYM = { sq: Math.PI / 2, eq: TAU / 3, rt: TAU };
const TURN = { sq: Math.PI / 4, eq: Math.PI / 3, rt: Math.PI / 2 };
const nang = a => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };
const rotp = (p, r) => { const c = Math.cos(r), s = Math.sin(r); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; };
function vertsOf(shape, x, y, r) { return LOCAL[shape].map(p => { const q = rotp(p, r); return [q[0] + x, q[1] + y]; }); }
// fit a picture spot (shape + its corner points) to centroid + rotation
function fit(shape, pts, col) {
  const c = cen(pts); let best = 0, bd = 1e9;
  for (let k = 0; k < 24; k++) { const r = k * Math.PI / 12, v = vertsOf(shape, c[0], c[1], r); let d = 0; v.forEach(p => { d += Math.min(...pts.map(q => Math.hypot(p[0] - q[0], p[1] - q[1]))); }); if (d < bd) { bd = d; best = r; } }
  return { shape, x: c[0], y: c[1], rot: best, col };
}
const SQ = (c, r, col) => fit('sq', [[c, r], [c + 1, r], [c + 1, r + 1], [c, r + 1]], col);
function RT(c, r, corner, col) { const K = { tl: [c, r], tr: [c + 1, r], br: [c + 1, r + 1], bl: [c, r + 1] }, A = { tl: ['tr', 'bl'], tr: ['tl', 'br'], br: ['tr', 'bl'], bl: ['br', 'tl'] }; return fit('rt', [K[corner], K[A[corner][0]], K[A[corner][1]]], col); }
const EQ = (pts, col) => fit('eq', pts, col);
const up = (x, y, col) => EQ([[x, y], [x + 1, y], [x + .5, y - H3]], col);       // base on y, pointing up
const dn = (x, y, col) => EQ([[x, y], [x + 1, y], [x + .5, y + H3]], col);       // top edge on y, pointing down
function center(spots) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; spots.forEach(s => vertsOf(s.shape, s.x, s.y, s.rot).forEach(p => { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); })); const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; spots.forEach(s => { s.x -= cx; s.y -= cy; }); spots.w = x1 - x0; spots.h = y1 - y0; return spots; }
function picHouse() { return center([SQ(0, 1, 'frost'), SQ(1, 1, 'smoke'), SQ(2, 1, 'mint'), SQ(3, 1, 'frost'), SQ(0, 0, 'aqua'), SQ(1, 0, 'mint'), SQ(2, 0, 'frost'), SQ(3, 0, 'aqua'),
  RT(0, -1, 'br', 'teal'), SQ(1, -1, 'teal'), SQ(2, -1, 'teal'), RT(3, -1, 'bl', 'teal'), RT(1, -2, 'br', 'teal'), RT(2, -2, 'bl', 'teal')]); }
const PICS = [
  { id: 'house', name: 'House', make: picHouse },
  { id: 'rocket', name: 'Rocket', make: () => center([SQ(0, 2, 'frost'), SQ(0, 1, 'aqua'), SQ(0, 0, 'frost'), up(0, 0, 'teal'), RT(-1, 2, 'br', 'teal'), RT(1, 2, 'bl', 'teal'), dn(0, 3, 'grey')]) },
  { id: 'star', name: 'Star', make: () => { const v = k => [Math.cos(k * Math.PI / 3), Math.sin(k * Math.PI / 3)], s = []; for (let k = 0; k < 6; k++) { const a = v(k), b = v(k + 1); s.push(EQ([[0, 0], a, b], k % 2 ? 'mint' : 'frost')); s.push(EQ([a, b, [a[0] + b[0], a[1] + b[1]]], k % 2 ? 'teal' : 'aqua')); } return center(s); } },
  { id: 'boat', name: 'Boat', make: () => center([RT(0, 0, 'tr', 'teal'), SQ(1, 0, 'smoke'), SQ(2, 0, 'teal'), RT(3, 0, 'tl', 'smoke'), RT(1, -1, 'br', 'frost'), RT(2, -1, 'bl', 'aqua')]) },
  { id: 'fish', name: 'Fish', make: () => center([SQ(0, 0, 'aqua'), SQ(1, 0, 'mint'), EQ([[2, 0], [2, 1], [2 + H3, .5]], 'teal'), RT(-1, 0, 'tr', 'teal'), RT(0, -1, 'bl', 'grey')]) },
  { id: 'tree', name: 'Tree', make: () => { const s = [], cols = ['teal', 'aqua', 'mint']; let i = 0; for (let row = 0; row < 3; row++) { const n = 3 - row, x0 = row * .5, y = -row * H3; for (let k = 0; k < n; k++) { s.push(up(x0 + k, y, cols[i++ % 3])); if (k < n - 1) s.push(dn(x0 + k + .5, y - H3, cols[i++ % 3])); } } s.push(SQ(1, 0, 'grey'), SQ(1, 1, 'smoke')); return center(s); } },
];
// convex polygon overlap (separating axis), polygons shrunk a little so touching edges never count
function shrink(v, k) { const c = cen(v); return v.map(p => [c[0] + (p[0] - c[0]) * k, c[1] + (p[1] - c[1]) * k]); }
function overlap(A, B) {
  for (const P of [A, B]) for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], nx = b[1] - a[1], ny = a[0] - b[0];
    let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9; A.forEach(p => { const d = p[0] * nx + p[1] * ny; a0 = Math.min(a0, d); a1 = Math.max(a1, d); }); B.forEach(p => { const d = p[0] * nx + p[1] * ny; b0 = Math.min(b0, d); b1 = Math.max(b1, d); });
    if (a1 <= b0 + 1e-6 || b1 <= a0 + 1e-6) return false; }
  return true;
}
function inPoly(p, v) { let c = false; for (let i = 0, j = v.length - 1; i < v.length; j = i++) { const a = v[i], b = v[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; }
const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);


// ==== k3d: tiny WebGL 3D kit for the Little kids 3D builders (build3d-20261108) ====
// Hand-written WebGL1: lit meshes, double-sided translucent panels, feature-edge lines, stencil planar shadows,
// an orbit camera (drag / pinch / side buttons) and CPU ray helpers. Shared by magtiles.js and blocks.js (copied in).
const K3 = (() => {
  const V3 = {
    add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
    mul: (a, s) => [a[0] * s, a[1] * s, a[2] * s], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
    cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
    len: a => Math.hypot(a[0], a[1], a[2]), norm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
    lerp: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t],
  };
  const M4 = {
    id: () => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]),
    mul(a, b) { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; },
    persp(fov, asp, n, f) { const t = 1 / Math.tan(fov / 2), o = new Float32Array(16); o[0] = t / asp; o[5] = t; o[10] = (f + n) / (n - f); o[11] = -1; o[14] = 2 * f * n / (n - f); return o; },
    look(e, c, up) { const z = V3.norm(V3.sub(e, c)), x = V3.norm(V3.cross(up, z)), y = V3.cross(z, x); return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -V3.dot(x, e), -V3.dot(y, e), -V3.dot(z, e), 1]); },
    // model from 3 axis columns + origin
    frame(u, v, n, o) { return new Float32Array([u[0], u[1], u[2], 0, v[0], v[1], v[2], 0, n[0], n[1], n[2], 0, o[0], o[1], o[2], 1]); },
    xp(m, p) { const x = p[0], y = p[1], z = p[2]; const w = m[3] * x + m[7] * y + m[11] * z + m[15]; return [(m[0] * x + m[4] * y + m[8] * z + m[12]) / w, (m[1] * x + m[5] * y + m[9] * z + m[13]) / w, (m[2] * x + m[6] * y + m[10] * z + m[14]) / w, w]; },
    inv(m) { const a = m, o = new Float32Array(16);
      const b00 = a[0] * a[5] - a[1] * a[4], b01 = a[0] * a[6] - a[2] * a[4], b02 = a[0] * a[7] - a[3] * a[4], b03 = a[1] * a[6] - a[2] * a[5], b04 = a[1] * a[7] - a[3] * a[5], b05 = a[2] * a[7] - a[3] * a[6], b06 = a[8] * a[13] - a[9] * a[12], b07 = a[8] * a[14] - a[10] * a[12], b08 = a[8] * a[15] - a[11] * a[12], b09 = a[9] * a[14] - a[10] * a[13], b10 = a[9] * a[15] - a[11] * a[13], b11 = a[10] * a[15] - a[11] * a[14];
      let d = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06; if (!d) return M4.id(); d = 1 / d;
      o[0] = (a[5] * b11 - a[6] * b10 + a[7] * b09) * d; o[1] = (a[2] * b10 - a[1] * b11 - a[3] * b09) * d; o[2] = (a[13] * b05 - a[14] * b04 + a[15] * b03) * d; o[3] = (a[10] * b04 - a[9] * b05 - a[11] * b03) * d;
      o[4] = (a[6] * b08 - a[4] * b11 - a[7] * b07) * d; o[5] = (a[0] * b11 - a[2] * b08 + a[3] * b07) * d; o[6] = (a[14] * b02 - a[12] * b05 - a[15] * b01) * d; o[7] = (a[8] * b05 - a[10] * b02 + a[11] * b01) * d;
      o[8] = (a[4] * b10 - a[5] * b08 + a[7] * b06) * d; o[9] = (a[1] * b08 - a[0] * b10 - a[3] * b06) * d; o[10] = (a[12] * b04 - a[13] * b02 + a[15] * b00) * d; o[11] = (a[9] * b02 - a[8] * b04 - a[11] * b00) * d;
      o[12] = (a[5] * b07 - a[4] * b09 - a[6] * b06) * d; o[13] = (a[0] * b09 - a[1] * b07 + a[2] * b06) * d; o[14] = (a[13] * b01 - a[12] * b03 - a[14] * b00) * d; o[15] = (a[8] * b03 - a[9] * b01 + a[10] * b00) * d; return o; },
  };
  // ---- geometry builders: return {p:[], n:[], e:[]} (triangles positions/normals, edge line segments)
  function G() { return { p: [], n: [], e: [] }; }
  function tri(g, a, b, c, n) { if (!n) n = V3.norm(V3.cross(V3.sub(b, a), V3.sub(c, a))); g.p.push(...a, ...b, ...c); g.n.push(...n, ...n, ...n); }
  function quad(g, a, b, c, d, n) { tri(g, a, b, c, n); tri(g, a, c, d, n); }
  function edge(g, a, b) { g.e.push(...a, ...b); }
  function earcut2(pts) { // simple ear clipping for a simple polygon (CCW or CW), returns index triples
    const n = pts.length, idx = [...Array(n).keys()], out = []; let area = 0; for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n]; area += a[0] * b[1] - b[0] * a[1]; }
    const ccw = area > 0; const cr = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    const inT = (p, a, b, c) => { const d1 = cr(a, b, p), d2 = cr(b, c, p), d3 = cr(c, a, p); return ccw ? (d1 > 1e-9 && d2 > 1e-9 && d3 > 1e-9) : (d1 < -1e-9 && d2 < -1e-9 && d3 < -1e-9); };
    let guard = 0;
    while (idx.length > 3 && guard++ < 5000) { let cut = false;
      for (let i = 0; i < idx.length; i++) { const i0 = idx[(i + idx.length - 1) % idx.length], i1 = idx[i], i2 = idx[(i + 1) % idx.length]; const a = pts[i0], b = pts[i1], c = pts[i2]; const c0 = cr(a, b, c); if (ccw ? c0 <= 1e-12 : c0 >= -1e-12) continue;
        if (idx.some(j => j !== i0 && j !== i1 && j !== i2 && inT(pts[j], a, b, c))) continue; out.push([i0, i1, i2]); idx.splice(i, 1); cut = true; break; }
      if (!cut) break; }
    if (idx.length === 3) out.push([idx[0], idx[1], idx[2]]); return { tris: out, ccw };
  }
  // extrude a 2D profile (x,y) along z from z0 to z1; sharp: angle threshold for side edges
  function extrude(g, prof, z0, z1, smooth) {
    const { tris, ccw } = earcut2(prof); const P = prof.length;
    tris.forEach(([a, b, c]) => { const A = prof[a], B = prof[b], C = prof[c];
      const f = ccw ? [A, B, C] : [A, C, B]; tri(g, [f[0][0], f[0][1], z1], [f[1][0], f[1][1], z1], [f[2][0], f[2][1], z1], [0, 0, 1]); tri(g, [f[0][0], f[0][1], z0], [f[2][0], f[2][1], z0], [f[1][0], f[1][1], z0], [0, 0, -1]); });
    const nrm = i => { const a = prof[i], b = prof[(i + 1) % P]; const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return ccw ? [dy / l, -dx / l, 0] : [-dy / l, dx / l, 0]; };
    for (let i = 0; i < P; i++) { const a = prof[i], b = prof[(i + 1) % P]; const n0 = nrm(i);
      let na = n0, nb = n0; if (smooth) { const pa = nrm((i + P - 1) % P), pb = nrm((i + 1) % P); if (V3.dot(pa, n0) > smooth) na = V3.norm(V3.add(pa, n0)); if (V3.dot(pb, n0) > smooth) nb = V3.norm(V3.add(pb, n0)); }
      const A0 = [a[0], a[1], z0], B0 = [b[0], b[1], z0], A1 = [a[0], a[1], z1], B1 = [b[0], b[1], z1];
      g.p.push(...A0, ...B0, ...B1, ...A0, ...B1, ...A1); g.n.push(...na, ...nb, ...nb, ...na, ...nb, ...na);
      edge(g, A0, B0); edge(g, A1, B1); const pv = nrm((i + P - 1) % P); if (!smooth || V3.dot(pv, n0) < (smooth || 2)) edge(g, A0, A1); }
    return g;
  }
  function box(g, x0, y0, z0, x1, y1, z1) { return extrude(g, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z0, z1); }
  function cylY(g, cx, cz, r, y0, y1, seg) { seg = seg || 24; const pts = []; for (let i = 0; i < seg; i++) { const a = i / seg * Math.PI * 2; pts.push([cx + Math.cos(a) * r, cz + Math.sin(a) * r]); }
    for (let i = 0; i < seg; i++) { const a = pts[i], b = pts[(i + 1) % seg]; const na = V3.norm([a[0] - cx, 0, a[1] - cz]), nb = V3.norm([b[0] - cx, 0, b[1] - cz]);
      g.p.push(a[0], y0, a[1], b[0], y1, b[1], b[0], y0, b[1], a[0], y0, a[1], a[0], y1, a[1], b[0], y1, b[1]); g.n.push(...na, ...nb, ...nb, ...na, ...na, ...nb);
      tri(g, [cx, y1, cz], [b[0], y1, b[1]], [a[0], y1, a[1]], [0, 1, 0]); tri(g, [cx, y0, cz], [a[0], y0, a[1]], [b[0], y0, b[1]], [0, -1, 0]);
      edge(g, [a[0], y0, a[1]], [b[0], y0, b[1]]); edge(g, [a[0], y1, a[1]], [b[0], y1, b[1]]); }
    return g; }
  function sphere(g, r, seg) { seg = seg || 18; for (let i = 0; i < seg; i++) for (let j = 0; j < seg * 2; j++) { const P = (a, b) => { const t = a / seg * Math.PI, f = b / (seg * 2) * Math.PI * 2; return [Math.sin(t) * Math.cos(f), Math.cos(t), Math.sin(t) * Math.sin(f)]; };
      const a = P(i, j), b = P(i + 1, j), c = P(i + 1, j + 1), d = P(i, j + 1); [[a, c, b], [a, d, c]].forEach(t => { g.p.push(...t[0].map(v => v * r), ...t[1].map(v => v * r), ...t[2].map(v => v * r)); g.n.push(...t[0], ...t[1], ...t[2]); }); } return g; }
  // flat polygon panel in z=0 plane (double-sided at render), with optional ring (outer, inset)
  function panel(g, poly) { const { tris } = earcut2(poly); tris.forEach(([a, b, c]) => tri(g, [poly[a][0], poly[a][1], 0], [poly[b][0], poly[b][1], 0], [poly[c][0], poly[c][1], 0], [0, 0, 1])); return g; }
  function inset(poly, d) { // inset a convex CCW polygon by d
    const n = poly.length, L = []; for (let i = 0; i < n; i++) { const a = poly[i], b = poly[(i + 1) % n]; const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); const nx = -dy / l, ny = dx / l; L.push([a[0] + nx * d, a[1] + ny * d, dx, dy]); }
    const out = []; for (let i = 0; i < n; i++) { const p = L[(i + n - 1) % n], q = L[i]; const den = p[2] * q[3] - p[3] * q[2]; const t = ((q[0] - p[0]) * q[3] - (q[1] - p[1]) * q[2]) / den; out.push([p[0] + p[2] * t, p[1] + p[3] * t]); } return out; }
  function ring(g, outer, inner, z) { z = z || 0; const n = outer.length; for (let i = 0; i < n; i++) { const a = outer[i], b = outer[(i + 1) % n], c = inner[(i + 1) % n], d = inner[i]; quad(g, [a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], [0, 0, 1]); edge(g, [a[0], a[1], z], [b[0], b[1], z]); } return g; }

  // ---- renderer
  const VS = `attribute vec3 aP;attribute vec3 aN;uniform mat4 uVP;uniform mat4 uM;uniform mat4 uS;varying vec3 vN;varying vec3 vL;varying vec3 vW;
  void main(){vec4 w=uM*vec4(aP,1.0);vL=aP;vN=mat3(uM)*aN;w=uS*w;vW=w.xyz;gl_Position=uVP*w;}`;
  const FS = `precision mediump float;varying vec3 vN;varying vec3 vL;varying vec3 vW;uniform vec4 uC;uniform vec3 uLd;uniform float uEm;uniform float uMode;uniform vec3 uEye;
  void main(){ if(uMode>2.5){gl_FragColor=uC;return;}
    vec3 n=normalize(vN); if(!gl_FrontFacing) n=-n; vec3 base=uC.rgb;
    if(uMode>0.5&&uMode<1.5){ float gr=sin(vL.y*5.0+sin(vL.x*1.7+vL.z*1.3)*2.2)*0.5+0.5; base*=0.95+0.06*gr; }
    if(uMode>1.5){ float a=atan(vL.z,vL.x); float s=floor((a+3.14159)/1.0472); vec3 c1=vec3(0.96,0.25,0.25),c2=vec3(1.0,0.84,0.2),c3=vec3(0.2,0.5,0.95);
      base = mod(s,3.0)<0.5?c1:(mod(s,3.0)<1.5?c2:c3); if(abs(vL.y)>0.82) base=vec3(1.0); if(mod(s,2.0)>0.5 && abs(vL.y)<0.82) base=mix(base,vec3(1.0),0.0); }
    float d=max(dot(n,uLd),0.0); float h=0.5+0.5*n.y; vec3 v=normalize(uEye-vW); float rim=pow(1.0-abs(dot(n,v)),3.0);
    vec3 col=base*(0.40+0.22*h+0.50*d)+uEm*base+rim*0.10; vec3 hv=normalize(uLd+v); col+=pow(max(dot(n,hv),0.0),40.0)*0.18;
    gl_FragColor=vec4(col,uC.a);}`;
  function hex(c, a) { if (Array.isArray(c)) return c; const v = parseInt(c.slice(1), 16); return [(v >> 16 & 255) / 255, (v >> 8 & 255) / 255, (v & 255) / 255, a == null ? 1 : a]; }

  function create(canvas, opt) {
    opt = opt || {};
    const gl = canvas.getContext('webgl', { antialias: true, stencil: true, alpha: true, premultipliedAlpha: false, preserveDrawingBuffer: !!opt.keep }) || canvas.getContext('experimental-webgl', { stencil: true });
    if (!gl) return null;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
    const A = { p: gl.getAttribLocation(pr, 'aP'), n: gl.getAttribLocation(pr, 'aN') };
    const U = {}; ['uVP', 'uM', 'uS', 'uC', 'uLd', 'uEm', 'uMode', 'uEye'].forEach(k => U[k] = gl.getUniformLocation(pr, k));
    gl.enableVertexAttribArray(A.p);
    const LD = V3.norm([0.45, 1, 0.62]);
    gl.uniform3fv(U.uLd, LD);
    const ID = M4.id();
    // planar shadow onto y=0.004 along the light
    const SH = (() => { const l = LD, y0 = 0.004; return new Float32Array([1, 0, 0, 0, -l[0] / l[1], 0, -l[2] / l[1], 0, 0, 0, 1, 0, l[0] / l[1] * y0, y0, l[2] / l[1] * y0, 1]); })();
    const meshes = [];
    function mesh(g) { const m = { n: g.p.length / 3, ne: g.e.length / 3 }; m.vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, m.vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(g.p), gl.STATIC_DRAW);
      m.nb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, m.nb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(g.n), gl.STATIC_DRAW);
      if (m.ne) { m.eb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, m.eb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(g.e), gl.STATIC_DRAW); }
      m.tri = g.p; meshes.push(m); return m; }
    function dyn() { const m = { n: 0, ne: 0, vb: gl.createBuffer(), nb: gl.createBuffer(), eb: gl.createBuffer() }; meshes.push(m); return m; }
    function upd(m, g) { m.n = g.p.length / 3; m.ne = g.e.length / 3; gl.bindBuffer(gl.ARRAY_BUFFER, m.vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(g.p), gl.DYNAMIC_DRAW); gl.bindBuffer(gl.ARRAY_BUFFER, m.nb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(g.n.length ? g.n : g.p), gl.DYNAMIC_DRAW); if (m.ne) { gl.bindBuffer(gl.ARRAY_BUFFER, m.eb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(g.e), gl.DYNAMIC_DRAW); } }
    const cam = { yaw: 0.55, pitch: 0.5, dist: 12, t: [0, 1, 0], fov: 0.8, W: 1, H: 1, vp: ID, eye: [0, 0, 0] };
    let W = 1, H = 1, DPR = 1;
    function resize(w, h) { DPR = Math.min(2, window.devicePixelRatio || 1); W = w; H = h; canvas.width = Math.max(1, Math.round(w * DPR)); canvas.height = Math.max(1, Math.round(h * DPR)); canvas.style.width = w + 'px'; canvas.style.height = h + 'px'; cam.W = w; cam.H = h; }
    function setup() {
      const cp = Math.cos(cam.pitch), e = [cam.t[0] + Math.sin(cam.yaw) * cp * cam.dist, cam.t[1] + Math.sin(cam.pitch) * cam.dist, cam.t[2] + Math.cos(cam.yaw) * cp * cam.dist];
      cam.eye = e; const up = cam.pitch > 1.45 ? [-Math.sin(cam.yaw), 0, -Math.cos(cam.yaw)] : [0, 1, 0];
      cam.view = M4.look(e, cam.t, up); cam.proj = M4.persp(cam.fov, W / H, 0.1, 400); cam.vp = M4.mul(cam.proj, cam.view); cam.ivp = M4.inv(cam.vp);
      cam.right = V3.norm([Math.cos(cam.yaw), 0, -Math.sin(cam.yaw)]); cam.fwd = V3.norm(V3.sub(cam.t, e));
    }
    function begin(bg) {
      setup(); gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clearStencil(0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.CULL_FACE); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.uniformMatrix4fv(U.uVP, false, cam.vp); gl.uniformMatrix4fv(U.uS, false, ID); gl.uniform3fv(U.uEye, cam.eye); gl.depthMask(true);
    }
    function bind(m, lines) { gl.bindBuffer(gl.ARRAY_BUFFER, lines ? m.eb : m.vb); gl.vertexAttribPointer(A.p, 3, gl.FLOAT, false, 0, 0);
      if (lines) { gl.disableVertexAttribArray(A.n); gl.vertexAttrib3f(A.n, 0, 1, 0); } else { gl.enableVertexAttribArray(A.n); gl.bindBuffer(gl.ARRAY_BUFFER, m.nb); gl.vertexAttribPointer(A.n, 3, gl.FLOAT, false, 0, 0); } }
    // draw(mesh, model, color, {mode, em, lines:[r,g,b,a] | false, depth:true, offset})
    function draw(m, M, c, o) { o = o || {}; if (!m.n) return; bind(m, false); gl.uniformMatrix4fv(U.uM, false, M || ID); const C = hex(c, o.a); gl.uniform4f(U.uC, C[0], C[1], C[2], o.a != null ? o.a : (C[3] == null ? 1 : C[3])); gl.uniform1f(U.uMode, o.mode || 0); gl.uniform1f(U.uEm, o.em || 0);
      gl.depthMask(o.depth !== false); if (o.offset !== false) { gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1, 1); }
      gl.drawArrays(gl.TRIANGLES, 0, m.n); gl.disable(gl.POLYGON_OFFSET_FILL);
      if (o.lines && m.ne) lines(m, M, o.lines); gl.depthMask(true); }
    function lines(m, M, c) { if (!m.ne) return; bind(m, true); gl.uniformMatrix4fv(U.uM, false, M || ID); const C = hex(c); gl.uniform4f(U.uC, C[0], C[1], C[2], C[3] == null ? 1 : C[3]); gl.uniform1f(U.uMode, 3); gl.depthMask(false); gl.drawArrays(gl.LINES, 0, m.ne); gl.depthMask(true); }
    // shadows: list of [mesh, model]; drawn once per pixel with the stencil
    function shadows(list, a) { if (!list.length) return; gl.enable(gl.STENCIL_TEST); gl.stencilFunc(gl.EQUAL, 0, 255); gl.stencilOp(gl.KEEP, gl.KEEP, gl.INCR); gl.depthMask(false);
      gl.uniformMatrix4fv(U.uS, false, SH); gl.uniform4f(U.uC, 0.05, 0.12, 0.14, a || 0.16); gl.uniform1f(U.uMode, 3);
      list.forEach(([m, M]) => { if (!m.n) return; bind(m, false); gl.uniformMatrix4fv(U.uM, false, M); gl.drawArrays(gl.TRIANGLES, 0, m.n); });
      gl.uniformMatrix4fv(U.uS, false, ID); gl.disable(gl.STENCIL_TEST); gl.depthMask(true); }
    // screen <-> world
    function project(p) { const q = M4.xp(cam.vp, p); return [(q[0] * 0.5 + 0.5) * W, (0.5 - q[1] * 0.5) * H, q[2], q[3]]; }
    function ray(sx, sy) { const x = sx / W * 2 - 1, y = 1 - sy / H * 2; const a = M4.xp(cam.ivp, [x, y, -1]), b = M4.xp(cam.ivp, [x, y, 1]); return { o: a.slice(0, 3), d: V3.norm(V3.sub(b.slice(0, 3), a.slice(0, 3))) }; }
    function destroy() { try { meshes.forEach(m => { gl.deleteBuffer(m.vb); gl.deleteBuffer(m.nb); m.eb && gl.deleteBuffer(m.eb); }); const ext = gl.getExtension('WEBGL_lose_context'); ext && ext.loseContext(); } catch (e) { } }
    return { gl, cam, mesh, dyn, upd, resize, begin, draw, lines, shadows, project, ray, destroy, setup, LD, get W() { return W; }, get H() { return H; } };
  }
  // ray vs convex/simple polygon (world verts) -> t or -1
  function rayPoly(r, v) { const n = V3.norm(V3.cross(V3.sub(v[1], v[0]), V3.sub(v[2], v[0]))); const den = V3.dot(n, r.d); if (Math.abs(den) < 1e-6) return -1;
    const t = V3.dot(n, V3.sub(v[0], r.o)) / den; if (t <= 0) return -1; const p = V3.add(r.o, V3.mul(r.d, t));
    let s = 0; for (let i = 0; i < v.length; i++) { const a = v[i], b = v[(i + 1) % v.length]; const c = V3.dot(n, V3.cross(V3.sub(b, a), V3.sub(p, a))); if (c < -1e-6) { if (s > 0) return -1; s = -1; } else if (c > 1e-6) { if (s < 0) return -1; s = 1; } } return t; }
  function rayBox(r, mn, mx) { let t0 = 0, t1 = 1e9, ax = -1, sg = 0; for (let i = 0; i < 3; i++) { if (Math.abs(r.d[i]) < 1e-9) { if (r.o[i] < mn[i] || r.o[i] > mx[i]) return null; continue; }
      let a = (mn[i] - r.o[i]) / r.d[i], b = (mx[i] - r.o[i]) / r.d[i], s = -1; if (a > b) { const q = a; a = b; b = q; s = 1; } if (a > t0) { t0 = a; ax = i; sg = s; } if (b < t1) t1 = b; if (t0 > t1) return null; }
    if (ax < 0) return null; const n = [0, 0, 0]; n[ax] = sg; return { t: t0, n }; }
  function pinPoly(p, v) { let c = false; for (let i = 0, j = v.length - 1; i < v.length; j = i++) { if (((v[i][1] > p[1]) !== (v[j][1] > p[1])) && (p[0] < (v[j][0] - v[i][0]) * (p[1] - v[i][1]) / (v[j][1] - v[i][1]) + v[i][0])) c = !c; } return c; }
  function polyArea(v) { let a = 0; for (let i = 0; i < v.length; i++) { const p = v[i], q = v[(i + 1) % v.length]; a += p[0] * q[1] - q[0] * p[1]; } return Math.abs(a) / 2; }
  return { V3, M4, G, tri, quad, edge, extrude, box, cylY, sphere, panel, inset, ring, earcut2, create, rayPoly, rayBox, pinPoly, polyArea, hex };
})();

// ---- shared 3D stage UI: canvas + side view buttons + turn arrows + zoom; orbit by drag on empty space, pinch zoom
// k3dStage(K, P, opts) -> { el, canvas, E, views, layout(), setView(name), onTap, ... }
function k3dStage(K, P, o) {
  const css = document.createElement('style'); css.textContent = `
  .${P}3-wrap{position:relative;width:100%;display:none}
  .${P}3-wrap.on{display:block}
  .${P}3-cvb{position:relative;width:100%;border-radius:22px;overflow:hidden;background:linear-gradient(#cfeefa,#f4fbff 62%,#fff7ea);box-shadow:inset 0 0 0 2px #d9eef0}
  .${P}3-cvb.night{background:linear-gradient(#0d2a3a,#163e4f 60%,#22343a)}
  .${P}3-cv{display:block;width:100%;touch-action:none}
  .${P}3-ov{position:absolute;z-index:3;border:0;border-radius:50%;width:72px;height:72px;background:rgba(255,255,255,.86);color:#014b54;box-shadow:0 3px 10px rgba(1,75,84,.22);display:flex;align-items:center;justify-content:center;cursor:pointer;touch-action:manipulation;padding:0}
  .${P}3-ov svg{width:38px;height:38px}.${P}3-ov:active{transform:scale(.94)}
  .${P}3-L{left:8px;top:50%;margin-top:-36px}.${P}3-R{right:8px;top:50%;margin-top:-36px}
  .${P}3-zi{right:8px;top:8px}.${P}3-zo{right:88px;top:8px}
  .${P}3-views{display:flex;gap:6px;margin-top:8px}
  .${P}3-v{flex:1;min-width:0;min-height:72px;border:0;border-radius:18px;background:#eef7f8;color:#014b54;box-shadow:0 2px 0 #b3dde2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;font:800 12px Manrope,system-ui,sans-serif;cursor:pointer;touch-action:manipulation;padding:4px 2px}
  .${P}3-v svg{width:34px;height:34px}.${P}3-v.on{background:#017785;color:#fff;box-shadow:0 2px 0 #014b54}.${P}3-v:active{transform:translateY(2px);box-shadow:none}
  .${P}3-tray{margin-top:8px;display:flex;flex-direction:column;gap:6px}
  .${P}3-row{display:flex;gap:6px;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding-bottom:2px;touch-action:pan-x}
  .${P}3-row::-webkit-scrollbar{display:none}
  .${P}3-pc{flex:0 0 auto;min-width:76px;height:76px;border:0;border-radius:18px;background:#fff;box-shadow:0 0 0 2px #d9eef0 inset,0 2px 0 #d9eef0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;font:800 11px Manrope,system-ui,sans-serif;color:#014b54;cursor:pointer;touch-action:none;padding:2px 6px}
  .${P}3-pc svg{width:50px;height:46px}.${P}3-pc.on{box-shadow:0 0 0 4px #017785 inset,0 2px 0 #014b54;background:#eef7f8}
  .${P}3-cl{flex:0 0 auto;width:60px;height:60px;border-radius:50%;border:4px solid #fff;box-shadow:0 0 0 2px #d9eef0;cursor:pointer;padding:0;touch-action:manipulation}
  .${P}3-cl.on{box-shadow:0 0 0 4px #017785}
  .${P}3-cl.mix{background:conic-gradient(#ef4444,#f59e0b,#facc15,#22c55e,#3b82f6,#8b5cf6,#ec4899,#ef4444)}
  .${P}3-done{position:absolute;inset:0;z-index:4;pointer-events:none;display:flex;align-items:center;justify-content:center;font-size:90px;opacity:0;transition:opacity .4s}
  .${P}3-done.on{opacity:1}
  .${P}3-tv{left:8px;bottom:8px;width:auto;min-width:72px;border-radius:22px;padding:0 12px;flex-direction:column;font:800 11px Manrope,system-ui,sans-serif;display:none}
  .${P}3-tv svg{width:30px;height:30px}
  .${P}3-side{position:absolute;left:50%;top:12px;transform:translateX(-50%);z-index:3;background:rgba(1,75,84,.78);color:#fff;font:800 15px Manrope,system-ui,sans-serif;padding:6px 14px;border-radius:14px;opacity:0;transition:opacity .3s;pointer-events:none}
  .${P}3-side.on{opacity:1}
  .${P}3-wrap.cmp .${P}3-zi,.${P}3-wrap.cmp .${P}3-zo{display:none}
  .${P}3-wrap.cmp .${P}3-ov{width:60px;height:60px;margin-top:-30px}.${P}3-wrap.cmp .${P}3-ov svg{width:32px;height:32px}
  .${P}3-wrap.cmp .${P}3-tv{margin-top:0;width:auto;height:64px;min-width:64px}
  .${P}3-wrap.cmp .${P}3-ov[data-k3=undo]{margin-top:0}
  .${P}3-wrap.cmp .${P}3-views{display:none}.${P}3-wrap.cmp .${P}3-tv{display:flex}
  .${P}3-wrap.cmp .${P}3-row{flex-wrap:nowrap!important;overflow-x:auto!important;justify-content:flex-start!important}
  .${P}-root.k3on.k3cmp .${P}-bar{flex-wrap:nowrap;gap:4px}
  .${P}-root.k3on.k3cmp .${P}-btn{min-width:0;flex:1 1 0;padding:6px 1px;font-size:10.5px;letter-spacing:-.01em}
  .${P}-root.k3on.k3cmp .${P}-sp{display:none}
  .${P}3-wrap.cmp .${P}3-pc{height:66px}
  @media (max-width:500px){.${P}3-v{font-size:11px}.${P}3-v svg{width:30px;height:30px}.${P}3-pc{min-width:70px;height:72px}.${P}3-pc svg{width:44px;height:40px}.${P}3-cl{width:56px;height:56px}}`;
  K.root.appendChild(css);
  const VI = { // little top-down diagrams: a square build with an eye on the side you look from
    front: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><rect x="9" y="4" width="14" height="14" rx="2" fill="currentColor" fill-opacity=".18"/><path d="M9 18h14" stroke-width="4"/><path d="M8 26c3-3 13-3 16 0-3 3-13 3-16 0z"/><circle cx="16" cy="26" r="2" fill="currentColor"/></svg>',
    top: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M6 20l10-5 10 5-10 5z" fill="currentColor" fill-opacity=".25"/><path d="M8 7c3-3 13-3 16 0-3 3-13 3-16 0z"/><circle cx="16" cy="7" r="2" fill="currentColor"/><path d="M16 11v4" stroke-linecap="round"/></svg>',
    left: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 8a10 10 0 1 0 6 9"/><path d="M14 4l6 4-5 5"/></svg>',
    right: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8a10 10 0 1 1-6 9"/><path d="M18 4l-6 4 5 5"/></svg>',
    zin: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><circle cx="14" cy="14" r="8"/><path d="M20 20l6 6M10.5 14h7M14 10.5v7"/></svg>',
    zout: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><circle cx="14" cy="14" r="8"/><path d="M20 20l6 6M10.5 14h7"/></svg>',
  };
  const side = r => `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><g transform="rotate(${r} 16 16)"><rect x="9" y="6" width="14" height="14" rx="2" fill="currentColor" fill-opacity=".18"/><path d="M9 20h14" stroke-width="4"/><path d="M9.5 27c2.6-2.6 10.4-2.6 13 0-2.6 2.6-10.4 2.6-13 0z"/><circle cx="16" cy="27" r="1.8" fill="currentColor"/></g></svg>`;
  const wrap = document.createElement('div'); wrap.className = P + '3-wrap';
  wrap.innerHTML = `<div class="${P}3-cvb"><canvas class="${P}3-cv"></canvas>
    <button class="${P}3-ov ${P}3-L" data-k3="rotl" aria-label="Turn left">${VI.left}</button><button class="${P}3-ov ${P}3-R" data-k3="rotr" aria-label="Turn right">${VI.right}</button>
    <button class="${P}3-ov ${P}3-zi" data-k3="zin" aria-label="Closer">${VI.zin}</button><button class="${P}3-ov ${P}3-zo" data-k3="zout" aria-label="Farther">${VI.zout}</button><button class="${P}3-ov ${P}3-tv" data-k3="top" aria-label="Top">${VI.top}<span>Top</span></button><div class="${P}3-side"></div><div class="${P}3-done"></div></div>
    <div class="${P}3-views">
      <button class="${P}3-v" data-view="front" aria-label="Front">${side(0)}<span>Front</span></button>
      <button class="${P}3-v" data-view="right" aria-label="Right">${side(-90)}<span>Right</span></button>
      <button class="${P}3-v" data-view="back" aria-label="Back">${side(180)}<span>Back</span></button>
      <button class="${P}3-v" data-view="left" aria-label="Left">${side(90)}<span>Left</span></button>
      <button class="${P}3-v" data-view="top" aria-label="Top">${VI.top}<span>Top</span></button></div>
    <div class="${P}3-tray"></div>`;
  K.root.appendChild(wrap);
  const cvb = wrap.querySelector('.' + P + '3-cvb'), cv = wrap.querySelector('canvas'), tray = wrap.querySelector('.' + P + '3-tray'), doneEl = wrap.querySelector('.' + P + '3-done');
  let E = null; try { E = K3.create(cv, { keep: !!o.keep }); } catch (e) { E = null; }
  const S = { yaw: 0.6, pitch: 0.55, dist: 12, zoom: 1, tY: 0.8, t: [0, 0.8, 0], view: null, dirty: true };
  const VIEWS = { front: [0, 0.32], right: [Math.PI / 2, 0.32], back: [Math.PI, 0.32], left: [-Math.PI / 2, 0.32], top: [null, 1.5] };
  function markView(n) { S.view = n; wrap.querySelectorAll('.' + P + '3-v').forEach(b => b.classList.toggle('on', b.dataset.view === n)); }
  function wrapAng(a) { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; }
  const sideEl = wrap.querySelector('.' + P + '3-side'); let sideT = 0;
  const NAMES = { front: 'Front', right: 'Right', back: 'Back', left: 'Left', top: 'Top' };
  function flash(n) { sideEl.textContent = NAMES[n] || ''; sideEl.classList.add('on'); clearTimeout(sideT); sideT = setTimeout(() => sideEl.classList.remove('on'), 1100); }
  function setView(n) { const v = VIEWS[n]; if (!v) return; if (v[0] != null) S.yaw = S.yaw + wrapAng(v[0] - S.yaw); S.pitch = v[1]; markView(n); flash(n); S.dirty = true; K.sfx('whoosh'); }
  const SIDES = ['front', 'right', 'back', 'left'];
  function turn(d) { // step to the next side (front -> right -> back -> left)
    const q = Math.round(wrapAng(S.yaw) / (Math.PI / 2)); const cur = Math.abs(wrapAng(S.yaw) - q * Math.PI / 2) < 0.05 ? q : (d > 0 ? Math.floor(wrapAng(S.yaw) / (Math.PI / 2)) : Math.ceil(wrapAng(S.yaw) / (Math.PI / 2)));
    const nq = cur + (d > 0 ? 1 : -1); const n = SIDES[((nq % 4) + 4) % 4]; const tgt = nq * Math.PI / 2; S.yaw = S.yaw + wrapAng(tgt - S.yaw); if (S.pitch > 1.2) S.pitch = 0.45; markView(n); flash(n); S.dirty = true; K.sfx('whoosh'); }
  wrap.querySelectorAll('.' + P + '3-v').forEach(b => b.addEventListener('click', () => setView(b.dataset.view)));
  wrap.querySelector('[data-k3=rotl]').addEventListener('click', () => turn(-1));
  wrap.querySelector('[data-k3=rotr]').addEventListener('click', () => turn(1));
  wrap.querySelector('[data-k3=top]').addEventListener('click', () => setView(S.view === 'top' ? 'front' : 'top'));
  wrap.querySelector('[data-k3=zin]').addEventListener('click', () => { S.zoom = Math.max(0.35, S.zoom / 1.25); S.dirty = true; K.sfx('click'); });
  wrap.querySelector('[data-k3=zout]').addEventListener('click', () => { S.zoom = Math.min(2.2, S.zoom * 1.25); S.dirty = true; K.sfx('click'); });
  // camera smoothing
  function camStep(dt, fit) { if (!E) return false; const c = E.cam; const k = 1 - Math.exp(-dt * 9);
    const tgtD = ((fit ? fit.r : 6) * 1.75 + 2) * S.zoom, tgt = fit ? fit.c : [0, 0.8, 0];
    const before = c.yaw + c.pitch + c.dist + c.t[0] + c.t[1] + c.t[2];
    c.yaw += (S.yaw - c.yaw) * k; c.pitch += (S.pitch - c.pitch) * k; c.dist += (tgtD - c.dist) * k; c.t = K3.V3.lerp(c.t, tgt, k);
    const after = c.yaw + c.pitch + c.dist + c.t[0] + c.t[1] + c.t[2]; return Math.abs(after - before) > 1e-4; }
  // pointer handling: the toy gets {down, move, up, tap} with screen coords; empty-space drags orbit
  const ptrs = new Map(); let gest = null;
  const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  cv.addEventListener('pointerdown', e => { e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) { } K.ac(); const p = pos(e); ptrs.set(e.pointerId, p);
    if (ptrs.size === 2) { if (gest && gest.toy) o.cancel && o.cancel(); const [a, b] = [...ptrs.values()]; gest = { two: true, d0: Math.hypot(a[0] - b[0], a[1] - b[1]), z0: S.zoom, m0: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], y0: S.yaw, p0: S.pitch }; return; }
    if (ptrs.size > 2) return;
    const grab = o.down ? o.down(p) : false; gest = { id: e.pointerId, p0: p, moved: false, toy: grab, y0: S.yaw, pi0: S.pitch, t0: performance.now() }; });
  cv.addEventListener('pointermove', e => { if (!ptrs.has(e.pointerId)) { o.hover && o.hover(pos(e)); return; } const p = pos(e); ptrs.set(e.pointerId, p); if (!gest) return;
    if (gest.two) { const [a, b] = [...ptrs.values()]; if (!b) return; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); S.zoom = Math.max(0.35, Math.min(2.2, gest.z0 * gest.d0 / Math.max(20, d)));
      const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; S.yaw = gest.y0 - (m[0] - gest.m0[0]) * 0.008; S.pitch = Math.max(0.05, Math.min(1.5, gest.p0 + (m[1] - gest.m0[1]) * 0.006)); markView(null); S.dirty = true; return; }
    if (e.pointerId !== gest.id) return; const dx = p[0] - gest.p0[0], dy = p[1] - gest.p0[1];
    if (!gest.moved && Math.hypot(dx, dy) > 10) gest.moved = true;
    if (gest.toy) { o.move && o.move(p, gest.moved); return; }
    if (gest.moved) { S.yaw = gest.y0 - dx * 0.009; S.pitch = Math.max(0.05, Math.min(1.5, gest.pi0 + dy * 0.007)); markView(null); S.dirty = true; } });
  const end = e => { if (!ptrs.has(e.pointerId)) return; const p = pos(e); ptrs.delete(e.pointerId); if (!gest) return;
    if (gest.two) { if (ptrs.size === 0) gest = null; return; }
    if (e.pointerId !== gest.id) return; const g = gest; gest = null;
    if (e.type === 'pointercancel') { o.cancel && o.cancel(); return; }
    if (g.toy) { o.up && o.up(p, g.moved); return; }
    if (!g.moved) o.tap && o.tap(p); };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  cv.addEventListener('pointerleave', () => { if (!ptrs.size) o.hover && o.hover(null); });
  cv.addEventListener('wheel', e => { e.preventDefault(); S.zoom = Math.max(0.35, Math.min(2.2, S.zoom * (e.deltaY > 0 ? 1.1 : 0.9))); S.dirty = true; }, { passive: false });
  function layout() {
    if (!wrap.classList.contains('on')) return; const cmp = (K.root.getBoundingClientRect().width || 400) < 600; wrap.classList.toggle('cmp', cmp); K.root.classList.toggle('k3cmp', cmp); const w = Math.round(cvb.getBoundingClientRect().width) || 360;
    const top = cvb.getBoundingClientRect().top + (window.scrollY || 0);
    let tb = 0; const bar = document.querySelector('.tabbar'); if (bar) { const br = bar.getBoundingClientRect(), cs = getComputedStyle(bar); if (cs.display !== 'none' && cs.position === 'fixed' && br.height > 0 && br.top < window.innerHeight) tb = window.innerHeight - br.top; }
    const vw = wrap.querySelector('.' + P + '3-views'); const below = (vw.offsetHeight ? vw.offsetHeight + 8 : 0) + (tray.offsetHeight + 8);
    const MINH = (K.root.getBoundingClientRect().width || 400) < 600 ? 200 : 260; const h = Math.round(Math.max(MINH, Math.min(900, window.innerHeight - top - tb - below - 10)));
    E && E.resize(w, h); cv.style.height = h + 'px';
    const over = document.documentElement.scrollHeight - window.innerHeight; if (over > 0 && h > MINH) { const h2 = Math.max(MINH, h - over - 2); E && E.resize(w, h2); cv.style.height = h2 + 'px'; }
    S.dirty = true; }
  function celebrate(sym) { doneEl.textContent = sym || '⭐'; doneEl.classList.add('on'); setTimeout(() => doneEl.classList.remove('on'), 1300); }
  return { wrap, cvb, canvas: cv, tray, E, S, setView, turn, layout, camStep, markView, celebrate, show(on) { wrap.classList.toggle('on', on); K.root.classList.toggle('k3on', on); if (on) { layout(); requestAnimationFrame(layout); setTimeout(layout, 350); } }, destroy() { E && E.destroy(); } };
}
// SVG helper for little 3D-looking tray icons (isometric box)
function k3dIso(w, h, d, col, dark) {
  const s = 7, cx = 25, cy = 30; const P = (x, y, z) => [cx + (x - z) * s * 0.87, cy + (x + z) * s * 0.5 - y * s];
  const f = pts => pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ');
  const x0 = -w / 2, z0 = -d / 2, x1 = w / 2, z1 = d / 2, y0 = -h / 2 + 0.6, y1 = h / 2 + 0.6;
  return `<polygon points="${f([P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1)])}" fill="${col}"/><polygon points="${f([P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)])}" fill="${col}" style="filter:brightness(.82)"/><polygon points="${f([P(x1, y0, z0), P(x1, y0, z1), P(x1, y1, z1), P(x1, y1, z0)])}" fill="${col}" style="filter:brightness(.68)"/><g fill="none" stroke="${dark || 'rgba(0,0,0,.35)'}" stroke-width="1.2" stroke-linejoin="round"><polygon points="${f([P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1)])}"/><polyline points="${f([P(x0, y1, z1), P(x0, y0, z1), P(x1, y0, z1), P(x1, y0, z0), P(x1, y1, z0)])}"/><line x1="${P(x1, y0, z1)[0]}" y1="${P(x1, y0, z1)[1]}" x2="${P(x1, y1, z1)[0]}" y2="${P(x1, y1, z1)[1]}"/></g>`;
}


// ==== Magnet Tiles 3D (build3d-20261108): see-through magnetic tiles on a cube lattice, build from any side ====
// Every tile sits in a lattice "slot": a unit face of the 1x1x1 grid (square, triangle standing on its base, 2x1 rectangle)
// or a roof slot (a triangle leaning in from one edge of a square, 4 make a pyramid). A new tile can go in any free slot that
// shares an edge with a tile already there (or flat on the floor). The slot under your finger (front-most) gets a glowing ghost;
// let go and it clicks in. Drag a tile to move it, drag it off the bottom to take it away.
function magtiles3d(K, opts) {
  const { V3 } = K3;
  const FULLC = [['red', '#ff3b3b'], ['orange', '#ff8a1f'], ['yellow', '#ffd21f'], ['green', '#2ecc5a'], ['blue', '#2f86ff'], ['purple', '#9b59ff'], ['pink', '#ff5fb0'], ['clear', '#dff3ff']];
  const BRANDC = [['teal', '#2bb0bd'], ['aqua', '#7fd3dc'], ['frost', '#e6f6f8'], ['grey', '#9aa6a9'], ['smoke', '#46565a'], ['deep', '#017785']];
  const COLS = opts.brand ? BRANDC : FULLC; const cHex = n => (COLS.find(c => c[0] === n) || COLS[0])[1];
  const H3 = Math.sqrt(3) / 2, PY = Math.SQRT1_2; // equilateral height, pyramid apex height
  const st = k3dStage(K, 'mt', { down, move, up, tap, cancel });
  const E = st.E; if (!E) return null;
  // ---- meshes in local slot space: u along [0..w], v along [0..h], z=0
  function tileMesh(poly) { const g = K3.G(); const inner = K3.inset(poly, 0.1); K3.ring(g, poly, inner, 0); const pane = K3.G(); K3.panel(pane, inner); inner.forEach((p, i) => K3.edge(pane, [p[0], p[1], 0], [inner[(i + 1) % inner.length][0], inner[(i + 1) % inner.length][1], 0])); return { rim: E.mesh(g), pane: E.mesh(pane) }; }
  const SQ = [[0.02, 0.02], [0.98, 0.02], [0.98, 0.98], [0.02, 0.98]], RE = [[0.02, 0.02], [1.98, 0.02], [1.98, 0.98], [0.02, 0.98]];
  const TRI = [[0.03, 0.02], [0.97, 0.02], [0.5, H3 - 0.02]];
  const MS = { sq: tileMesh(SQ), re: tileMesh(RE), tr: tileMesh(TRI) };
  const glow = E.mesh(K3.panel(K3.G(), [[0, 0], [1, 0], [1, 1], [0, 1]]));
  const FL = 9;
  const floorM = (() => { const g = K3.G(), r = FL + 1.2, pts = []; for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); const k = Math.pow(Math.pow(Math.abs(c), 6) + Math.pow(Math.abs(s), 6), -1 / 6); pts.push([c * r * k, s * r * k]); }
    const pg = K3.G(); K3.panel(pg, pts); for (let i = 0; i < pg.p.length; i += 9) { const P = j => [pg.p[i + j * 3], 0, pg.p[i + j * 3 + 1]]; K3.tri(g, P(0), P(2), P(1), [0, 1, 0]); }
    for (let x = -FL; x <= FL; x++) { K3.edge(g, [x, 0.003, -FL], [x, 0.003, FL]); K3.edge(g, [-FL, 0.003, x], [FL, 0.003, x]); } return E.mesh(g); })();
  // ---- slots. face: {t:'f', a (normal axis 0/1/2), i,j,k (min corner), w (1|2 along u), base (edge index for triangles)}
  // u/v axes for each normal axis: a=0 (x-normal): u=z, v=y ; a=1 (y-normal): u=x, v=z ; a=2 (z-normal): u=x, v=y
  const UV = { 0: [2, 1], 1: [0, 2], 2: [0, 1] };
  function faceFrame(a, i, j, k, rotU) { const o = [i, j, k]; const [ua, va] = UV[a]; const u = [0, 0, 0], v = [0, 0, 0], n = [0, 0, 0]; u[ua] = 1; v[va] = 1; n[a] = 1; return { o, u, v, n }; }
  // slot -> model matrix (columns u, v, n, origin) + world polygon
  function slotFrame(s) {
    if (s.t === 'r') { // roof triangle: base on edge `side` of square (i,j,k) top plane y=j, apex at centre up PY
      const c = [s.i + 0.5, s.j + PY, s.k + 0.5]; const E4 = [[[s.i, s.j, s.k], [s.i + 1, s.j, s.k]], [[s.i + 1, s.j, s.k], [s.i + 1, s.j, s.k + 1]], [[s.i + 1, s.j, s.k + 1], [s.i, s.j, s.k + 1]], [[s.i, s.j, s.k + 1], [s.i, s.j, s.k]]][s.side];
      const o = E4[0], u = V3.sub(E4[1], E4[0]); const mid = V3.mul(V3.add(E4[0], E4[1]), 0.5); const vv = V3.sub(c, mid); const v = V3.mul(vv, 1 / H3 * (V3.len(vv) / V3.len(vv))); const vn = V3.norm(vv); const v2 = V3.mul(vn, V3.len(vv) / H3);
      return { o, u, v: v2, n: V3.norm(V3.cross(u, vn)), poly: [E4[0], E4[1], c] }; }
    const f = faceFrame(s.a, s.i, s.j, s.k); let { o, u, v, n } = f; const w = s.w || 1;
    if (s.kind === 'tr') { // base edge index: 0 bottom(v=0) 1 right(u=1) 2 top(v=1) 3 left(u=0)
      const b = s.base || 0; const C = [o, V3.add(o, u), V3.add(V3.add(o, u), v), V3.add(o, v)]; const p0 = C[b], p1 = C[(b + 1) % 4]; const uu = V3.sub(p1, p0); const vv = V3.sub(C[(b + 3) % 4], C[b]); // inward
        return { o: p0, u: uu, v: vv, n: V3.cross(uu, vv), poly: [p0, p1, V3.add(V3.mul(V3.add(p0, p1), 0.5), V3.mul(vv, H3))] }; }
    const U = V3.mul(u, w); return { o, u, v, n, poly: [o, V3.add(o, U), V3.add(V3.add(o, U), v), V3.add(o, v)] }; }
  function slotKeys(s) { if (s.t === 'r') return ['r' + [s.i, s.j, s.k, s.side]]; const [ua] = UV[s.a]; const ks = []; for (let q = 0; q < (s.w || 1); q++) { const c = [s.i, s.j, s.k]; c[ua] += q; ks.push('f' + [s.a, ...c]); } return ks; }
  function matOf(s, lift) { const f = slotFrame(s); const o = lift ? V3.add(f.o, V3.mul(f.n, lift)) : f.o; return K3.M4.frame(f.u, f.v, f.n, o); }
  // lattice edges of a tile: [p, axis] unit segments
  function tileEdges(s) { const f = slotFrame(s); const out = []; const P = f.poly;
    for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; const d = V3.sub(b, a); const ax = [0, 1, 2].filter(q => Math.abs(d[q]) > 1e-6); if (ax.length !== 1) continue; const q = ax[0]; const L = Math.round(Math.abs(d[q])); const st0 = Math.min(a[q], b[q]);
      for (let t = 0; t < L; t++) { const p = a.slice(); p[q] = st0 + t; out.push([p.map(Math.round), q]); } }
    return out; }
  // ---- state
  const S = { tiles: [], next: 1, kind: 'sq', color: 'mix', mixI: 0, undo: [], light: false, card: null };
  const occ = new Map();
  function rebuild() { occ.clear(); S.tiles.forEach(t => { if (!t.lift) slotKeys(t.s).forEach(k => occ.set(k, t)); }); cands = null; }
  const free = (s, skip) => slotKeys(s).every(k => { const o = occ.get(k); return !o || o === skip; }) && slotOk(s);
  function slotOk(s) { if (s.t === 'r') return s.j >= 0 && Math.abs(s.i) <= FL && Math.abs(s.k) <= FL; const f = slotFrame(s); return f.poly.every(p => p[1] >= -1e-6 && Math.abs(p[0]) <= FL && Math.abs(p[2]) <= FL); }
  // candidate slots for a kind, from every lattice edge of every tile
  let cands = null, candsKind = null;
  function faceAt(a, c) { return { t: 'f', a, i: c[0], j: c[1], k: c[2] }; }
  function genCands(kind, skip) { const out = []; const seen = new Set();
    const add = s => { s.kind = kind; const key = JSON.stringify(s); if (seen.has(key)) return; seen.add(key); if (free(s, skip)) out.push(s); };
    S.tiles.forEach(t => { if (t === skip || t.lift) return; tileEdges(t.s).forEach(([p, d]) => {
      for (const a of [0, 1, 2]) { if (a === d) continue; const b = 3 - a - d; for (const sg of [-1, 0]) { const c = p.slice(); c[b] += sg; // face with normal a containing the edge
          if (kind === 'sq') add(faceAt(a, c));
          else if (kind === 'tr') { // base on the shared edge
            const [ua, va] = UV[a]; const base = (b === va) ? (sg === 0 ? 0 : 2) : (sg === 0 ? 3 : 1); const s = faceAt(a, c); s.base = base; add(s); }
          else if (kind === 're') { const [ua, va] = UV[a]; if (ua === d) { const c1 = c.slice(); add({ ...faceAt(a, c1), w: 2 }); const c2 = c.slice(); c2[ua] -= 1; add({ ...faceAt(a, c2), w: 2 }); } else { const c1 = c.slice(); if (sg === -1) c1[ua] -= 1; add({ ...faceAt(a, c1), w: 2 }); } } } }
      if (kind === 'tr' && d !== 1) { // roof triangles leaning in from this horizontal edge
        for (const sg of [-1, 0]) { const c = p.slice(); const b = d === 0 ? 2 : 0; c[b] += sg; let side; if (d === 0) side = sg === 0 ? 0 : 2; else side = sg === 0 ? 3 : 1; add({ t: 'r', i: c[0], j: c[1], k: c[2], side }); } } }); });
    return out; }
  function floorSlot(sx, sy, kind) { const r = E.ray(sx, sy); if (r.d[1] > -1e-4) return null; const t = -r.o[1] / r.d[1]; const q = V3.add(r.o, V3.mul(r.d, t)); if (Math.abs(q[0]) > FL || Math.abs(q[2]) > FL) return null;
    if (kind === 're') { const fx = q[0] - Math.floor(q[0]); const i = Math.floor(q[0] - (fx < 0.5 ? 1 : 0)); const s = { t: 'f', a: 1, i, j: 0, k: Math.floor(q[2]), w: 2, kind }; return free(s) ? { s, t } : null; }
    const s = { t: 'f', a: 1, i: Math.floor(q[0]), j: 0, k: Math.floor(q[2]), kind }; if (kind === 'tr') s.base = 0; return free(s) ? { s, t } : null; }
  function hitTile(sx, sy, skip) { const r = E.ray(sx, sy); let best = null; S.tiles.forEach(t => { if (t === skip || t.lift) return; const tt = K3.rayPoly(r, slotFrame(t.s).poly); if (tt > 0 && (!best || tt < best.t)) best = { t: tt, tile: t }; }); return best; }
  function pickSlot(sx, sy, kind, skip) { const r = E.ray(sx, sy); const list = genCands(kind, skip); if (S.card) cardLeft().forEach(g => { if (free(g, skip)) list.push({ ...g }); }); let best = null; const front = hitTile(sx, sy, skip);
    for (const s of list) { const P = slotFrame(s).poly; const tt = K3.rayPoly(r, P); let score; const sp = P.map(p => E.project(p)); const cx = sp.reduce((a, p) => a + p[0], 0) / sp.length, cy = sp.reduce((a, p) => a + p[1], 0) / sp.length; const dd = Math.hypot(cx - sx, cy - sy);
      if (tt > 0) { const ar = Math.max(60, K3.polyArea(sp)); score = dd / Math.sqrt(ar) + tt * 0.01; if (front && tt > front.t + 0.05) score += 0.35; } // behind the tile in front: still allowed (see-through, build inside)
      else { if (dd > 34) continue; score = 100 + dd; }
      if (S.card && S.card.some(g => sameSlot(g, s))) score -= 0.25;
      if (!best || score < best.score) best = { s, score }; }
    const fl = (!best || best.score >= 100) && !(front && front.t) ? floorSlot(sx, sy, kind) : null; if (fl) return fl.s;
    if (!S.tiles.filter(t => !t.lift && t !== skip).length) { const f2 = floorSlot(sx, sy, kind); if (f2) return f2.s; }
    return best ? best.s : (front ? null : (floorSlot(sx, sy, kind) || {}).s || null); }
  function sameSlot(a, b) { const ka = slotKeys(a).join('|'), kb = slotKeys(b).join('|'); return ka === kb && (a.kind || 'sq') === (b.kind || 'sq') && (a.kind !== 'tr' || a.t === 'r' || (a.base || 0) === (b.base || 0)); }
  // ---- tiles
  function nextColor() { if (S.color !== 'mix') return S.color; const n = opts.brand ? COLS.length : 6; return COLS[S.mixI % n][0]; }
  const snap = () => JSON.stringify(S.tiles.map(t => [t.s, t.col]));
  function pushUndo() { S.undo.push(snap()); if (S.undo.length > 40) S.undo.shift(); }
  function restore(js) { S.tiles = JSON.parse(js).map(a => ({ id: S.next++, s: a[0], col: a[1], pop: 1 })); rebuild(); save(); }
  function save() { try { localStorage.setItem('rp:magtiles:3d', snap()); } catch (e) { } }
  function load() { try { const a = JSON.parse(localStorage.getItem('rp:magtiles:3d') || 'null'); if (Array.isArray(a)) { S.tiles = a.filter(q => q && q[0] && (q[0].t === 'f' || q[0].t === 'r')).map(q => ({ id: S.next++, s: q[0], col: COLS.some(c => c[0] === q[1]) ? q[1] : COLS[0][0], pop: 1 })); rebuild(); } } catch (e) { } }
  function addTile(s, col) { const t = { id: S.next++, s: { ...s }, col, pop: 0 }; S.tiles.push(t); rebuild(); K.sfx('snap'); save(); checkCard(); return t; }
  // ---- input
  let drag = null, ghost = null;
  function down(p) { const h = hitTile(p[0], p[1]); drag = { start: p, tile: h ? h.tile : null, lifted: false }; ghost = null; const s = pickSlot(p[0], p[1], S.kind); ghost = s ? { s, col: nextColor() } : null; dirty = true; return true; }
  function move(p, moved) { if (!drag || !moved) return;
    if (drag.tile) { if (!drag.lifted) { pushUndo(); drag.lifted = true; drag.tile.lift = true; rebuild(); K.sfx('pop'); } const s = pickSlot(p[0], p[1], drag.tile.s.kind || 'sq', drag.tile); ghost = s ? { s, col: drag.tile.col } : null; dirty = true; return; }
    // drag on empty space: orbit
    if (!drag.orbit) drag.orbit = { y0: st.S.yaw, p0: st.S.pitch }; ghost = null; st.S.yaw = drag.orbit.y0 - (p[0] - drag.start[0]) * 0.009; st.S.pitch = Math.max(0.05, Math.min(1.5, drag.orbit.p0 + (p[1] - drag.start[1]) * 0.007)); st.markView(null); st.S.dirty = true; }
  function up(p, moved) { const d = drag; drag = null; if (!d) return;
    if (d.tile && d.lifted) { const t = d.tile; t.lift = false; const out = p[1] > E.H - 4 || p[1] < 0 || p[0] < 0 || p[0] > E.W;
      if (out || !ghost) { S.tiles = S.tiles.filter(q => q !== t); K.sfx('whoosh'); } else { t.s = { ...ghost.s }; t.pop = 0.3; K.sfx('snap'); } rebuild(); save(); checkCard(); ghost = null; dirty = true; return; }
    if (!moved && ghost) { pushUndo(); const c = ghost.col; if (S.color === 'mix') S.mixI++; addTile(ghost.s, c); paintTray(); }
    ghost = null; dirty = true; }
  function tap(p) { }
  function cancel() { if (drag && drag.tile && drag.lifted) { drag.tile.lift = false; rebuild(); } drag = null; ghost = null; dirty = true; }
  // ---- tray
  const kindsRow = document.createElement('div'); kindsRow.className = 'mt3-row mt3-wr'; const colRow = document.createElement('div'); colRow.className = 'mt3-row mt3-wr';
  st.tray.appendChild(kindsRow); st.tray.appendChild(colRow);
  const xs = document.createElement('style'); xs.textContent = `.mt3-wr{flex-wrap:wrap;overflow:visible;justify-content:center}.mt3-cl.clear{background:linear-gradient(135deg,#fff,#d6eefc)}`; K.root.appendChild(xs);
  const KN = [['sq', 'Square'], ['tr', 'Triangle'], ['re', 'Long']];
  function kIcon(k, c) { const fill = c + 'aa'; if (k === 'sq') return `<svg viewBox="0 0 50 46"><rect x="9" y="7" width="32" height="32" rx="3" fill="${fill}" stroke="${c}" stroke-width="5"/></svg>`;
    if (k === 'tr') return `<svg viewBox="0 0 50 46"><path d="M25 6L44 39H6z" fill="${fill}" stroke="${c}" stroke-width="5" stroke-linejoin="round"/></svg>`;
    return `<svg viewBox="0 0 50 46"><rect x="3" y="13" width="44" height="22" rx="3" fill="${fill}" stroke="${c}" stroke-width="5"/></svg>`; }
  const cyc = document.createElement('button'); cyc.className = 'mt3-pc mt3-cyc'; cyc.setAttribute('aria-label', 'Colour'); cyc.innerHTML = '<i style="display:block;width:40px;height:40px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px #d9eef0"></i><span>Colour</span>';
  cyc.addEventListener('click', () => { const ids = ['mix', ...COLS.map(c => c[0])]; S.color = ids[(ids.indexOf(S.color) + 1) % ids.length]; K.sfx('pop'); paintTray(); }); kindsRow.appendChild(cyc);
  KN.forEach(([k, lab]) => { const b = document.createElement('button'); b.className = 'mt3-pc'; b.dataset.kind = k; b.setAttribute('aria-label', lab); b.innerHTML = `<span class="ic"></span><span>${lab}</span>`; b.addEventListener('click', () => { S.kind = k; K.sfx('click'); paintTray(); }); kindsRow.appendChild(b); });
  ['mix', ...COLS.map(c => c[0])].forEach(id => { const b = document.createElement('button'); b.className = 'mt3-cl' + (id === 'mix' ? ' mix' : id === 'clear' ? ' clear' : ''); b.dataset.col = id; b.setAttribute('aria-label', id === 'mix' ? 'All colours' : id); if (id !== 'mix' && id !== 'clear') b.style.background = cHex(id); b.addEventListener('click', () => { S.color = id; K.sfx('pop'); paintTray(); }); colRow.appendChild(b); });
  function paintTray() { const c = cHex(nextColor()); kindsRow.querySelectorAll('.mt3-pc[data-kind]').forEach(b => { b.querySelector('.ic').innerHTML = kIcon(b.dataset.kind, c === '#dff3ff' ? '#8fc9ea' : c); b.classList.toggle('on', b.dataset.kind === S.kind); });
    colRow.querySelectorAll('.mt3-cl').forEach(b => b.classList.toggle('on', b.dataset.col === S.color)); cyc.querySelector('i').style.background = S.color === 'mix' ? 'conic-gradient(#ef4444,#f59e0b,#facc15,#22c55e,#3b82f6,#8b5cf6,#ec4899,#ef4444)' : cHex(S.color); }
  function trayMode() { const c = (K.root.getBoundingClientRect().width || 400) < 600; colRow.style.display = c ? 'none' : 'flex'; cyc.style.display = c ? 'flex' : 'none'; }
  const ub = document.createElement('button'); ub.className = 'mt3-ov'; ub.style.cssText = 'left:8px;top:8px'; ub.dataset.k3 = 'undo'; ub.setAttribute('aria-label', 'Undo');
  ub.innerHTML = '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 9L5 14l5 5"/><path d="M5 14h13a7 7 0 0 1 0 14h-5"/></svg>';
  ub.addEventListener('click', () => { const js = S.undo.pop(); if (js != null) { restore(js); K.sfx('pop'); dirty = true; } }); st.cvb.appendChild(ub);
  // ---- try this cards (3D): ghost slots to fill
  const F = (a, i, j, k, kind, extra) => ({ t: 'f', a, i, j, k, kind: kind || 'sq', ...(extra || {}) });
  const R = (i, j, k, side) => ({ t: 'r', i, j, k, side, kind: 'tr' });
  const boxWalls = (i, j, k) => [F(2, i, j, k), F(2, i, j, k + 1), F(0, i, j, k), F(0, i + 1, j, k)];
  const pyr = (i, j, k) => [0, 1, 2, 3].map(s => R(i, j, k, s));
  const CARDS = {
    house: { label: 'House', slots: () => [F(1, 0, 0, 0), ...boxWalls(0, 0, 0), ...pyr(0, 1, 0)] },
    tower: { label: 'Tower', slots: () => [F(1, 0, 0, 0), ...boxWalls(0, 0, 0), ...boxWalls(0, 1, 0), ...boxWalls(0, 2, 0), ...pyr(0, 3, 0)] },
    rocket: { label: 'Rocket', slots: () => [F(1, 0, 0, 0), ...boxWalls(0, 0, 0), ...boxWalls(0, 1, 0), ...boxWalls(0, 2, 0), ...boxWalls(0, 3, 0), ...pyr(0, 4, 0), F(2, -1, 0, 0, 'tr', { base: 1 }), F(2, 1, 0, 0, 'tr', { base: 3 }), F(0, 0, 0, -1, 'tr', { base: 1 }), F(0, 0, 0, 1, 'tr', { base: 3 })] },
    castle: { label: 'Castle', slots: () => { const o = [F(1, -1, 0, -1, 're'), F(1, -1, 0, 0, 're')]; o.push(F(2, -1, 0, -1, 're'), F(2, -1, 0, 1, 're'), F(0, -1, 0, -1, 're'), F(0, 1, 0, -1, 're'));
        o.push(F(2, -1, 1, -1, 're'), F(2, -1, 1, 1, 're'), F(0, -1, 1, -1, 're'), F(0, 1, 1, -1, 're'));
        [[-1, -1], [0, -1]].forEach(([i, k]) => o.push(F(2, i, 2, -1, 'tr'))); [[-1, 1], [0, 1]].forEach(([i, k]) => o.push(F(2, i, 2, 1, 'tr'))); o.push(F(0, -1, 2, -1, 'tr'), F(0, -1, 2, 0, 'tr'), F(0, 1, 2, -1, 'tr'), F(0, 1, 2, 0, 'tr')); return o; } },
    box: { label: 'Box', slots: () => [F(1, 0, 0, 0), F(1, 1, 0, 0), ...[F(2, 0, 0, 0), F(2, 1, 0, 0), F(2, 0, 0, 1), F(2, 1, 0, 1), F(0, 0, 0, 0), F(0, 2, 0, 0)], F(1, 0, 1, 0), F(1, 1, 1, 0)] },
    tent: { label: 'Tent', slots: () => [F(1, 0, 0, 0), ...pyr(0, 0, 0)] },
  };
  function openCard(id) { const c = CARDS[id]; if (!c) { S.card = null; S.cardId = null; dirty = true; return; } pushUndo(); S.tiles = []; S.card = c.slots().map(s => ({ ...s })); S.cardId = id; S.cardDone = false; rebuild(); save(); st.setView('front'); st.S.pitch = 0.5; K.sfx('chime'); dirty = true; }
  function cardLeft() { return S.card ? S.card.filter(g => !S.tiles.some(t => !t.lift && sameSlot(t.s, g))) : []; }
  function checkCard() { if (!S.card || S.cardDone) return; if (!cardLeft().length) { S.cardDone = true; K.sfx('chime'); st.celebrate('⭐'); setTimeout(() => { if (S.cardDone) { S.card = null; dirty = true; } }, 1600); } }
  function buildCard(id) { openCard(id); const gs = S.card.slice(); let i = 0; const step = () => { if (S.cardId !== id || i >= gs.length) return; const g = gs[i++]; if (free(g)) { addTile(g, opts.brand ? COLS[i % COLS.length][0] : COLS[i % 6][0]); } setTimeout(step, 140); }; step(); }
  // ---- render loop
  let dirty = true, raf = 0, last = performance.now(), active = false;
  function fit() { const all = S.tiles.filter(t => !t.lift).map(t => slotFrame(t.s).poly).flat().concat(S.card ? S.card.map(g => slotFrame(g).poly).flat() : []); if (!all.length) return { c: [0.5, 0.4, 0.5], r: 1.5 };
    const mn = [0, 1, 2].map(i => Math.min(...all.map(p => p[i]))), mx = [0, 1, 2].map(i => Math.max(...all.map(p => p[i]))); return { c: [(mn[0] + mx[0]) / 2, Math.max(0.8, (mn[1] + mx[1]) / 2), (mn[2] + mx[2]) / 2], r: Math.max(1.5, Math.hypot(mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]) / 2 + 0.3) }; }
  let fitC = fit();
  function frame(t) { raf = requestAnimationFrame(frame); if (!active) return; const dt = Math.min(0.05, (t - last) / 1000); last = t;
    let anim = false; S.tiles.forEach(q => { if (q.pop < 1) { q.pop = Math.min(1, q.pop + dt * 5); anim = true; } });
    if (!drag || !drag.orbit) fitC = fit(); const cm = st.camStep(dt, fitC);
    if (!(dirty || anim || cm || st.S.dirty || ghost || S.card || S.light)) return; dirty = false; st.S.dirty = false; render(t); }
  function render(t) { E.begin(); const night = S.light; st.cvb.classList.toggle('night', night);
    E.draw(floorM, null, night ? '#1f3a40' : (opts.brand ? '#eaf5f6' : '#f5efe4'), { lines: night ? [0.6, 0.9, 1, 0.12] : [0.3, 0.45, 0.5, 0.18] });
    const vis = S.tiles.filter(q => !q.lift);
    // shadows (soft, see-through)
    E.shadows(vis.map(q => [MS[shapeOf(q.s)].pane, matOf(q.s)]), night ? 0.05 : 0.10);
    // ghosts of the card
    if (S.card) { const pulse = 0.35 + 0.25 * Math.sin(t / 260); cardLeft().forEach(g => { const m = MS[shapeOf(g)]; const M = matOf(g); E.lines(m.rim, M, night ? [1, 1, 1, 0.5 + pulse * 0.5] : [0.0, 0.42, 0.48, 0.45 + pulse * 0.5]); E.lines(m.pane, M, [1, 1, 1, 0.5 + pulse * 0.4]); E.draw(m.pane, M, night ? '#ffffff' : '#7fd3dc', { a: 0.10 + pulse * 0.14, depth: false, mode: 3 }); }); }
    // tiles back-to-front
    const eye = E.cam.eye; const ds = vis.map(q => { const P = slotFrame(q.s).poly; const c = P.reduce((a, p) => V3.add(a, p), [0, 0, 0]).map(v => v / P.length); return [V3.len(V3.sub(c, eye)), q]; }).sort((a, b) => b[0] - a[0]);
    ds.forEach(([, q]) => { const m = MS[shapeOf(q.s)]; const sc = q.pop < 1 ? 0.6 + 0.4 * easeOut(q.pop) : 1; let M = matOf(q.s); if (sc !== 1) M = scaleAbout(M, q.s, sc);
      const c = cHex(q.col), clear = q.col === 'clear'; const em = night ? 0.55 : 0.18;
      E.draw(m.pane, M, c, { a: clear ? (night ? 0.35 : 0.25) : (night ? 0.66 : 0.6), depth: false, em: night ? 0.9 : 0.22 });
      E.draw(m.rim, M, clear ? '#bfe6ff' : c, { a: 0.96, em, lines: night ? [1, 1, 1, 0.5] : [0, 0, 0, 0.22] }); });
    if (ghost) { const m = MS[shapeOf(ghost.s)]; const M = matOf(ghost.s, 0.002); const pulse = 0.5 + 0.3 * Math.sin(t / 120); E.draw(m.pane, M, cHex(ghost.col), { a: 0.25 + 0.2 * pulse, depth: false, em: 0.3 }); E.draw(m.rim, M, cHex(ghost.col), { a: 0.55 + 0.3 * pulse, depth: false, em: 0.3 }); E.lines(m.rim, M, [1, 1, 1, 0.95]); }
  }
  const easeOut = x => 1 - Math.pow(1 - x, 3);
  function shapeOf(s) { return s.kind === 'tr' || s.t === 'r' ? 'tr' : (s.w === 2 ? 're' : 'sq'); }
  function scaleAbout(M, s, k) { const P = slotFrame(s).poly; const c = P.reduce((a, p) => V3.add(a, p), [0, 0, 0]).map(v => v / P.length); const o = new Float32Array(M); for (let i = 0; i < 12; i++) if (i % 4 !== 3) o[i] *= k; for (let i = 0; i < 3; i++) o[12 + i] = c[i] + (M[12 + i] - c[i]) * k; return o; }
  load(); paintTray();
  const api = { show(on) { active = on; st.show(on); if (on) { trayMode(); st.layout(); dirty = true; last = performance.now(); } }, layout() { trayMode(); st.layout(); dirty = true; },
    clear() { if (!S.tiles.length && !S.card) return; pushUndo(); S.tiles = []; S.card = null; rebuild(); save(); K.sfx('whoosh'); dirty = true; }, light(on) { S.light = on; dirty = true; },
    openCard, buildCard, CARDS, cardLeft, st, S, pickSlot, slotFrame, project: p => E.project(p), genCands, undo() { ub.click(); },
    slotScreen(s) { const P = slotFrame(s).poly; const sp = P.map(p => E.project(p)); return [sp.reduce((a, p) => a + p[0], 0) / sp.length, sp.reduce((a, p) => a + p[1], 0) / sp.length]; },
    destroy() { cancelAnimationFrame(raf); st.destroy(); } };
  raf = requestAnimationFrame(frame); return api;
}

export function mount(stage, ctx) {
  const FULLK = kidsFull(); kidsColours(FULLK);
  const ICON = '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="44" width="34" height="34" rx="3" fill="rgba(43,176,189,.6)" stroke="#01606b" stroke-width="3"/><rect x="48" y="44" width="34" height="34" rx="3" fill="rgba(255,255,255,.7)" stroke="#3c4a4d" stroke-width="3"/><path d="M14 44L48 10L48 44Z" fill="rgba(1,119,133,.65)" stroke="#013f47" stroke-width="3" stroke-linejoin="round"/><path d="M48 10L82 44L48 44Z" fill="rgba(1,119,133,.45)" stroke="#013f47" stroke-width="3" stroke-linejoin="round"/><rect x="40" y="58" width="16" height="20" fill="rgba(13,21,23,.55)"/></svg>';
  const ICONF = '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="44" width="34" height="34" rx="3" fill="rgba(47,134,255,.6)" stroke="#1a4fa8" stroke-width="3"/><rect x="48" y="44" width="34" height="34" rx="3" fill="rgba(46,204,90,.6)" stroke="#1b7a37" stroke-width="3"/><path d="M14 44L48 10L48 44Z" fill="rgba(255,59,59,.65)" stroke="#a51d1d" stroke-width="3" stroke-linejoin="round"/><path d="M48 10L82 44L48 44Z" fill="rgba(255,210,31,.7)" stroke="#9a7400" stroke-width="3" stroke-linejoin="round"/><rect x="40" y="58" width="16" height="20" fill="rgba(155,89,255,.6)"/></svg>';
  const K = littleKit(stage, 'mt', { title: 'Magnet Tiles', icon: FULLK ? ICONF : ICON, blurb: 'Snap the tiles together. Build a house!', onStart() { started = true; dirty = true; } });
  const sfx = K.sfx; ctx.status && ctx.status('');
  let g = null;
  const IC = {
    house: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 11L12 3.5 20 11z" fill="rgba(1,119,133,.35)"/><rect x="4" y="11" width="8" height="9" fill="rgba(1,119,133,.12)"/><rect x="12" y="11" width="8" height="9" fill="rgba(43,176,189,.35)"/><path d="M19.5 1.8v3.4M17.8 3.5h3.4" stroke-linecap="round"/></svg>',
    cube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 2.8l8.5 4.6v9.2L12 21.2l-8.5-4.6V7.4z" fill="rgba(1,119,133,.15)"/><path d="M3.5 7.4L12 12l8.5-4.6M12 12v9.2"/></svg>',
    flat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="3.5" y="9" width="8" height="8" rx="1" fill="rgba(1,119,133,.2)"/><rect x="12.5" y="9" width="8" height="8" rx="1"/><path d="M3.5 9L7.5 4l4 5"/></svg>',
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M8 15l4-6.5 4 6.5z" stroke-dasharray="2.2 1.8"/></svg>',
    bulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5a6 6 0 1 1 7 0c-.8.6-1.2 1.5-1.2 2.5h-4.6c0-1-.4-1.9-1.2-2.5z" fill="rgba(242,201,76,.35)"/><path d="M9.8 20.5h4.4"/></svg>',
    clear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/><path d="M10.5 11v5.5M13.5 11v5.5"/></svg>',
  };
  const S0 = { tiles: [], ghost: null, pic: null, mode: 'flat', fold: 0, foldDir: 0, yaw: -0.55, pitch: 0.5, light: false, color: 'mix', mixI: 0, nextId: 1, snaps: 0 };
  const state = S0;
  let started = false, dirty = true, raf = 0, lastT = performance.now(), parts = [];
  const css = document.createElement('style'); css.textContent = `
  .mt-wrap{position:relative;width:100%}
  .mt-cv{display:block;width:100%;border-radius:22px;touch-action:none;background:#eef7f8;box-shadow:inset 0 0 0 2px #d9eef0}
  .mt-pick{position:absolute;inset:0;z-index:15;overflow:auto;display:none;align-items:center;justify-content:center;background:rgba(1,75,84,.5);border-radius:22px;padding:12px}
  .mt-pick.on{display:flex}
  .mt-pk{background:#fff;border-radius:26px;padding:16px;width:100%;max-width:560px;box-shadow:0 18px 50px rgba(0,0,0,.25)}
  .mt-pk h3{font-family:Gilda,Georgia,serif;font-weight:400;font-size:28px;color:#014b54;margin:0 0 10px;text-align:center}
  .mt-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
  .mt-c{border:0;border-radius:20px;background:#eef7f8;box-shadow:0 3px 0 #b3dde2;padding:8px 4px 6px;display:flex;flex-direction:column;align-items:center;gap:2px;font:800 14px Manrope,system-ui,sans-serif;color:#014b54;cursor:pointer;min-height:96px}
  .mt-c canvas{width:100%;max-width:120px;aspect-ratio:1;height:auto}
  .mt-c:active{transform:translateY(2px);box-shadow:none}.mt-c.on{background:#017785;color:#fff;box-shadow:0 3px 0 #014b54}
  .mt-row{display:flex;gap:10px;margin-top:10px}.mt-row .mt-c{flex:1;flex-direction:row;justify-content:center;min-height:72px;font-size:15px}
  .mt-row .mt-c svg{width:30px;height:30px}`;
  stage.appendChild(css);
  const wrap = document.createElement('div'); wrap.className = 'mt-wrap';
  wrap.innerHTML = `<canvas class="mt-cv"></canvas><div class="mt-pick"><div class="mt-pk"><h3>Try this</h3><div class="mt-grid"></div><div class="mt-row"><button class="mt-c" data-pic="none">${IC.clear}<span>No picture</span></button><button class="mt-c" data-pic="close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg><span>Back</span></button></div></div></div>`;
  K.root.appendChild(wrap); K.root.appendChild(wrap.querySelector('.mt-pick'));
  const cv = wrap.querySelector('canvas'), pick = K.root.querySelector('.mt-pick'), grid = K.root.querySelector('.mt-grid'); g = cv.getContext('2d');
  // ---- top bar buttons
  const bHouse = K.button({ k: 'house', icon: IC.house, label: 'Make a house', on: () => makeHouse() });
  const b3d = K.button({ k: 'three', icon: IC.cube, label: '3D house', on: () => toggle3D() });
  const bCard = K.button({ k: 'card', icon: IC.card, label: 'Try this', on: () => openPick() });
  const bLight = K.button({ k: 'light', icon: IC.bulb, label: 'Light', on: () => { state.light = !state.light; bLight.classList.toggle('on', state.light); dirty = true; } });
  const bClear = K.button({ k: 'clear', icon: IC.clear, label: 'Clear', on: () => (mode3 && M3 ? M3.clear() : clearAll()) });
  // ---------- real 3D mode (build3d-20261108) ----------
  b3d.style.display = 'none';
  let M3 = null, mode3 = false;
  const b3b = K.button({ k: 'three3', icon: IC.cube, label: '3D', on: () => set3(!mode3) });
  K.bar.insertBefore(b3b, K.bar.children[1]);
  const p3 = document.createElement('div'); p3.className = 'mt-pick mt-p3';
  const CARD_IC = {
    house: '<svg viewBox="0 0 60 60"><path d="M14 30l16-14 16 14z" fill="#ff3b3b" fill-opacity=".75" stroke="#a51d1d" stroke-width="2.5" stroke-linejoin="round"/><rect x="16" y="30" width="28" height="22" fill="#2f86ff" fill-opacity=".6" stroke="#1a4fa8" stroke-width="2.5"/></svg>',
    tower: '<svg viewBox="0 0 60 60"><path d="M22 16l8-10 8 10z" fill="#ffd21f" stroke="#9a7400" stroke-width="2.5" stroke-linejoin="round"/><rect x="22" y="16" width="16" height="12" fill="#2ecc5a" fill-opacity=".7" stroke="#1b7a37" stroke-width="2.5"/><rect x="22" y="28" width="16" height="12" fill="#9b59ff" fill-opacity=".6" stroke="#5b2aa8" stroke-width="2.5"/><rect x="22" y="40" width="16" height="12" fill="#ff8a1f" fill-opacity=".7" stroke="#a55400" stroke-width="2.5"/></svg>',
    rocket: '<svg viewBox="0 0 60 60"><path d="M24 14l6-10 6 10z" fill="#ff3b3b" stroke="#a51d1d" stroke-width="2.5" stroke-linejoin="round"/><rect x="24" y="14" width="12" height="34" fill="#2f86ff" fill-opacity=".6" stroke="#1a4fa8" stroke-width="2.5"/><path d="M24 36l-8 14h8zM36 36l8 14h-8z" fill="#ffd21f" stroke="#9a7400" stroke-width="2.5" stroke-linejoin="round"/></svg>',
    castle: '<svg viewBox="0 0 60 60"><rect x="8" y="26" width="44" height="26" fill="#9b59ff" fill-opacity=".55" stroke="#5b2aa8" stroke-width="2.5"/><path d="M8 26l5-9 5 9zM20 26l5-9 5 9zM32 26l5-9 5 9zM42 26l5-9 5 9z" fill="#ff5fb0" stroke="#a3256a" stroke-width="2" stroke-linejoin="round"/><rect x="25" y="38" width="10" height="14" fill="#ffd21f" stroke="#9a7400" stroke-width="2"/></svg>',
    box: '<svg viewBox="0 0 60 60"><path d="M8 24l22-10 22 10-22 10z" fill="#2ecc5a" fill-opacity=".7" stroke="#1b7a37" stroke-width="2.5" stroke-linejoin="round"/><path d="M8 24v18l22 10V34z" fill="#2f86ff" fill-opacity=".6" stroke="#1a4fa8" stroke-width="2.5" stroke-linejoin="round"/><path d="M52 24v18L30 52V34z" fill="#ff8a1f" fill-opacity=".65" stroke="#a55400" stroke-width="2.5" stroke-linejoin="round"/></svg>',
    tent: '<svg viewBox="0 0 60 60"><path d="M8 50l22-38 22 38z" fill="#ffd21f" fill-opacity=".75" stroke="#9a7400" stroke-width="2.5" stroke-linejoin="round"/><path d="M30 12v38" stroke="#9a7400" stroke-width="2.5"/></svg>' };
  p3.innerHTML = `<div class="mt-pk"><h3>Try this</h3><div class="mt-grid">${['house', 'tower', 'rocket', 'castle', 'box', 'tent'].map(id => `<button class="mt-c" data-c3="${id}">${CARD_IC[id]}<span>${({ house: 'House', tower: 'Tower', rocket: 'Rocket', castle: 'Castle', box: 'Box', tent: 'Tent' })[id]}</span></button>`).join('')}</div><div class="mt-row"><button class="mt-c" data-c3="none">${IC.clear}<span>No picture</span></button><button class="mt-c" data-c3="close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg><span>Back</span></button></div></div>`;
  K.root.appendChild(p3);
  const p3css = document.createElement('style'); p3css.textContent = '.mt-p3 .mt-c svg{width:64px;height:64px}'; K.root.appendChild(p3css);
  p3.addEventListener('click', e => { const b = e.target.closest('[data-c3]'); if (e.target === p3) { p3.classList.remove('on'); return; } if (!b) return; sfx('click'); p3.classList.remove('on'); const id = b.dataset.c3; if (id === 'close') return; M3 && M3.openCard(id === 'none' ? null : id); });
  bCard.addEventListener('click', e => { if (!mode3) return; e.stopImmediatePropagation(); pick.classList.remove('on'); p3.classList.add('on'); }, true);
  bLight.addEventListener('click', () => { M3 && M3.light(state.light); });
  function set3(on) { if (on && !M3) { M3 = magtiles3d(K, { brand: !FULLK }); if (!M3) { sfx('beep'); return; } M3.light(state.light); }
    mode3 = on; wrap.style.display = on ? 'none' : ''; bHouse.style.display = on ? 'none' : ''; M3 && M3.show(on); pick.classList.remove('on'); p3.classList.remove('on');
    b3b.innerHTML = (on ? IC.flat : IC.cube) + `<span>${on ? 'Flat' : '3D'}</span>`; b3b.classList.toggle('on', on); b3b.setAttribute('aria-label', on ? 'Flat' : '3D');
    try { localStorage.setItem('rp:magtiles:mode', on ? '3d' : '2d'); } catch (e) { } if (!on) { layout(); dirty = true; } }
  function set3dBtn() { const on = state.mode !== 'flat'; b3d.innerHTML = (on ? IC.flat : IC.cube) + `<span>${on ? 'Flat' : '3D house'}</span>`; b3d.classList.toggle('on', on); }

  // ---- layout
  let W = 700, H = 600, DPR = 1, trayH = 100, buildH = 500, S = 70, ox = 350, oy = 250, compact = false, slots = [];
  function layout() {
    const w = Math.round(wrap.getBoundingClientRect().width) || 360;
    const top = cv.getBoundingClientRect().top + (window.scrollY || 0);
    let tb = 0; const bar = document.querySelector('.tabbar'); if (bar) { const br = bar.getBoundingClientRect(), cs = getComputedStyle(bar); if (cs.display !== 'none' && cs.position === 'fixed' && br.height > 0 && br.top < window.innerHeight) tb = window.innerHeight - br.top; }
    const h = Math.round(Math.max(300, Math.min(900, window.innerHeight - top - tb - 12)));
    W = w; H = h; DPR = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); cv.style.height = H + 'px';
    compact = W < 600; trayH = compact ? 88 : 104; buildH = H - trayH; ox = W / 2; oy = buildH / 2;
    slots = []; const shapes = ['sq', 'eq', 'rt'], lab = { sq: 'Square', eq: 'Triangle', rt: 'Half' };
    if (compact) { const sw = W / 4; shapes.forEach((s, i) => slots.push({ k: 'shape', shape: s, label: lab[s], x: i * sw, w: sw })); slots.push({ k: 'cycle', label: 'Color', x: 3 * sw, w: sw }); }
    else { const shW = 96, cW = 74, gap = 18, tot = 3 * shW + gap + PALETTE.length * cW, x0 = Math.max(6, (W - tot) / 2); shapes.forEach((s, i) => slots.push({ k: 'shape', shape: s, label: lab[s], x: x0 + i * shW, w: shW })); PALETTE.forEach((c, i) => slots.push({ k: 'color', color: c, x: x0 + 3 * shW + gap + i * cW, w: cW })); }
    slots.forEach(s => { s.y = buildH; s.h = trayH; });
    S = baseS(); if (state.pic) fitPic(); dirty = true;
  }
  function baseS() { return Math.max(44, Math.min(76, W / 10.5, buildH / 7.2)); }
  function fitPic() { const p = state.ghost; if (!p) return; S = Math.min(baseS(), (W - 30) / (p.w + .8), (buildH - 30) / (p.h + .8)); }
  const ws = (x, y) => [ox + x * S, oy + y * S];
  const sw = (sx, sy) => [(sx - ox) / S, (sy - oy) / S];
  const tv = t => vertsOf(t.shape, t.x, t.y, t.rot);
  const tvd = t => vertsOf(t.shape, t.ax, t.ay, t.ar).map(p => { const q = [t.ax + (p[0] - t.ax) * t.sc, t.ay + (p[1] - t.ay) * t.sc]; return ws(q[0], q[1]); });
  function nextColor() { if (state.color !== 'mix') return state.color; const c = MIXSEQ[state.mixI % MIXSEQ.length]; state.mixI++; return c; }
  function newTile(shape, color, x, y, rot, from) { const t = { id: state.nextId++, shape, color, x, y, rot, ax: from ? from[0] : x, ay: from ? from[1] : y, ar: from ? from[2] : rot, sc: from ? .6 : .2 }; state.tiles.push(t); dirty = true; return t; }
  // ---- snapping
  function blocked(shape, x, y, r, skip) { const v = shrink(vertsOf(shape, x, y, r), .9); return state.tiles.some(o => o !== skip && !o.gone && Math.hypot(o.x - x, o.y - y) < 1.6 && overlap(v, shrink(tv(o), .9))); }
  function inside(x, y) { const mx = W / 2 / S - .35, my = buildH / 2 / S - .35; return Math.abs(x) <= mx && Math.abs(y) <= my; }
  function ghostSpot(t, x, y, r, rad) {
    if (!state.ghost) return null; let best = null, bd = rad || .6;
    state.ghost.forEach(s => { if (s.shape !== t.shape) return; if (state.tiles.some(o => o !== t && !o.gone && o.shape === s.shape && Math.hypot(o.x - s.x, o.y - s.y) < .2)) return; const d = Math.hypot(s.x - x, s.y - y); if (d < bd) { bd = d; best = s; } });
    if (!best) return null; const st = SYM[t.shape]; const k = Math.round(nang(r - best.rot) / st); return { x: best.x, y: best.y, rot: best.rot + k * st, spot: best };
  }
  function edgeSnap(t, x, y, r, maxRot, rad) {
    const L = LOCAL[t.shape], vt = vertsOf(t.shape, x, y, r); let best = null;
    for (const o of state.tiles) { if (o === t || o.gone || Math.hypot(o.x - x, o.y - y) > 2.4) continue; const vo = tv(o);
      for (let i = 0; i < vt.length; i++) { const a = vt[i], b = vt[(i + 1) % vt.length], lt = Math.hypot(b[0] - a[0], b[1] - a[1]), mt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        for (let j = 0; j < vo.length; j++) { const c = vo[j], d = vo[(j + 1) % vo.length], lo = Math.hypot(d[0] - c[0], d[1] - c[1]); if (Math.abs(lt - lo) > .05) continue;
          const mo = [(c[0] + d[0]) / 2, (c[1] + d[1]) / 2], dm = Math.hypot(mt[0] - mo[0], mt[1] - mo[1]); if (dm > rad) continue;
          const delta = nang(Math.atan2(c[1] - d[1], c[0] - d[0]) - Math.atan2(b[1] - a[1], b[0] - a[0])); if (Math.abs(delta) > maxRot) continue;
          const nr = r + delta, lm = rotp([(L[i][0] + L[(i + 1) % L.length][0]) / 2, (L[i][1] + L[(i + 1) % L.length][1]) / 2], nr), nx = mo[0] - lm[0], ny = mo[1] - lm[1];
          const score = dm + .25 * Math.abs(delta); if (best && best.score <= score) continue;
          if (blocked(t.shape, nx, ny, nr, t)) continue; best = { x: nx, y: ny, rot: nr, score }; } } }
    return best;
  }
  function snapFor(t, x, y, r) { return ghostSpot(t, x, y, r) || edgeSnap(t, x, y, r, .9, .6); }
  function settle(t, s) {
    if (s) { t.x = s.x; t.y = s.y; t.rot = s.rot; if (s.spot) { if (state.color === 'mix' && s.spot.col) t.color = s.spot.col; sfx('chime'); sparkle(t.x, t.y, 10); } else sfx('snap'); state.snaps++; }
    else { const mx = W / 2 / S - .4, my = buildH / 2 / S - .4; t.x = Math.max(-mx, Math.min(mx, t.x)); t.y = Math.max(-my, Math.min(my, t.y)); sfx('pop'); }
    dirty = true;
  }
  // a tile tapped from the tray finds its own place: the next ghost spot, else next to the last tile
  function autoPlace(shape, color, from) {
    const probe = { shape }; const t0 = state.tiles.filter(t => !t.gone);
    if (state.ghost) { const s = state.ghost.find(s => s.shape === shape && !t0.some(o => o.shape === shape && Math.hypot(o.x - s.x, o.y - s.y) < .2)); if (s) { const t = newTile(shape, state.color === 'mix' ? s.col : color, s.x, s.y, s.rot, from); sfx('chime'); sparkle(s.x, s.y, 10); state.snaps++; return t; } }
    if (!t0.length) { const t = newTile(shape, color, 0, 0, 0, from); sfx('pop'); return t; }
    let best = null; const last = t0[t0.length - 1];
    for (const o of t0.slice().reverse().slice(0, 8)) { const vo = tv(o);
      for (let j = 0; j < vo.length; j++) { const c = vo[j], d = vo[(j + 1) % vo.length], lo = Math.hypot(d[0] - c[0], d[1] - c[1]), L = LOCAL[shape];
        for (let i = 0; i < L.length; i++) { const a = L[i], b = L[(i + 1) % L.length]; if (Math.abs(Math.hypot(b[0] - a[0], b[1] - a[1]) - lo) > .05) continue;
          const r = nang(Math.atan2(c[1] - d[1], c[0] - d[0]) - Math.atan2(b[1] - a[1], b[0] - a[0])), lm = rotp([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], r), mo = [(c[0] + d[0]) / 2, (c[1] + d[1]) / 2], x = mo[0] - lm[0], y = mo[1] - lm[1];
          if (!inside(x, y) || blocked(shape, x, y, r, null)) continue;
          const sc = Math.hypot(x - last.x, y - last.y) + .35 * Math.hypot(x, y * 1.4) + (y > last.y + .2 ? .5 : 0) + Math.random() * .2; if (!best || sc < best.sc) best = { x, y, r, sc }; } } }
    if (!best) { for (let k = 0; k < 40 && !best; k++) { const x = (Math.random() - .5) * (W / S - 1.2), y = (Math.random() - .5) * (buildH / S - 1.2); if (!blocked(shape, x, y, 0, null)) best = { x, y, r: 0 }; } }
    if (!best) best = { x: 0, y: 0, r: 0 };
    const t = newTile(shape, color, best.x, best.y, best.r, from); sfx('snap'); state.snaps++; return t;
  }
  function turnTile(t) {
    const nr = t.rot + TURN[t.shape]; t.rot = nr; const s = ghostSpot(t, t.x, t.y, nr, .25) || edgeSnap(t, t.x, t.y, nr, .12, .65); if (s) { t.x = s.x; t.y = s.y; t.rot = s.rot; }
    sfx('click'); dirty = true;
  }
  function sparkle(x, y, n) { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = .8 + Math.random() * 1.8; parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, s: 2 + Math.random() * 3 }); } dirty = true; }
  function removeTile(t) { state.tiles = state.tiles.filter(o => o !== t); sparkle(t.x, t.y, 6); sfx('pop'); dirty = true; }
  function clearAll() { if (state.mode !== 'flat') { state.mode = 'flat'; state.fold = 0; state.foldDir = 0; set3dBtn(); } state.tiles.forEach(t => sparkle(t.x, t.y, 2)); state.tiles = []; state.mixI = 0; sfx('whoosh'); dirty = true; }
  function setPicture(id) {
    if (state.mode !== 'flat') { state.mode = 'flat'; state.fold = 0; set3dBtn(); }
    const p = PICS.find(p => p.id === id); state.pic = p ? id : null; state.ghost = p ? p.make() : null; state.tiles = []; state.mixI = 0;
    if (p) fitPic(); else S = baseS(); sfx(p ? 'chime' : 'whoosh'); dirty = true;
  }
  let houseTimers = [];
  function makeHouse(then3d) {
    houseTimers.forEach(clearTimeout); houseTimers = [];
    if (state.mode !== 'flat') { state.mode = 'flat'; state.fold = 0; state.foldDir = 0; set3dBtn(); }
    state.pic = 'house'; state.ghost = picHouse(); state.tiles = []; fitPic();
    state.ghost.forEach((s, i) => houseTimers.push(setTimeout(() => { const t = newTile(s.shape, s.col, s.x, s.y + .7, s.rot, null); t.sc = .2; t.y = s.y; t.ay = s.y - 1.2; sfx(i % 3 ? 'snap' : 'pop'); if (i === state.ghost.length - 1) { sfx('chime'); sparkle(0, 0, 18); if (then3d) houseTimers.push(setTimeout(() => toggle3D(true), 450)); } }, 90 * i)));
    dirty = true;
  }
  // ---- 3D model: the flat build is the front of the house; a copy is the back wall; every outside edge is pulled back
  //      into a strip of tiles (sides, roof and floor).
  const DEPTH = 2; let model = null;
  function buildModel() {
    const ts = state.tiles.filter(t => !t.gone); if (!ts.length) return null;
    let x0 = 1e9, x1 = -1e9, base = -1e9, top = 1e9; const polys = ts.map(t => { const v = tv(t); v.forEach(p => { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); base = Math.max(base, p[1]); top = Math.min(top, p[1]); }); return { v, color: t.color }; });
    const cx = (x0 + x1) / 2, P = p => [p[0] - cx, base - p[1]];
    const faces = polys.map(o => ({ pts: o.v.map(P), color: o.color }));
    const edges = [];
    polys.forEach((o, i) => o.v.forEach((a, k) => { const b = o.v[(k + 1) % o.v.length];
      const shared = polys.some((q, j) => j !== i && q.v.some((c, m) => { const d = q.v[(m + 1) % q.v.length]; return Math.hypot(a[0] - d[0], a[1] - d[1]) < .03 && Math.hypot(b[0] - c[0], b[1] - c[1]) < .03; }));
      if (!shared) { const A = P(a), B = P(b); edges.push({ a: A, b: B, color: o.color, floor: Math.abs(A[1]) < .03 && Math.abs(B[1]) < .03 }); } }));
    return { faces, edges, w: x1 - x0, h: base - top };
  }
  function pt3(X, Y, Z) { return [X, Y, Z]; }
  function project(p, cam) { const Z = p[2] - DEPTH / 2, c = Math.cos(cam.yaw), s = Math.sin(cam.yaw), x1 = p[0] * c + Z * s, z1 = -p[0] * s + Z * c, cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
    return [cam.cx + x1 * cam.s, cam.cy - (p[1] * cp + z1 * sp) * cam.s, z1 * cp - p[1] * sp]; }
  function modelFaces(f) {
    const out = []; if (!model) return out; const rise = ease(f / .5) * Math.PI / 2, grow = ease((f - .5) / .5) * DEPTH, sr = Math.sin(rise), cr = Math.cos(rise);
    model.faces.forEach(o => { out.push({ p: o.pts.map(q => pt3(q[0], q[1] * sr, -q[1] * cr)), color: o.color, kind: 'front' }); out.push({ p: o.pts.map(q => pt3(q[0], q[1] * sr, DEPTH + q[1] * cr)), color: o.color, kind: 'back' }); });
    model.edges.forEach(e => { const n = Math.ceil(DEPTH - 1e-6);
      for (let k = 0; k < n; k++) { const z0 = k, z1 = Math.min(k + 1, DEPTH); if (e.floor) { out.push({ p: [pt3(e.a[0], 0, z0), pt3(e.b[0], 0, z0), pt3(e.b[0], 0, z1), pt3(e.a[0], 0, z1)], color: e.color, kind: 'floor' }); continue; }
        if (grow <= z0 + .02) continue; const zz = Math.min(z1, grow);
        out.push({ p: [pt3(e.a[0], e.a[1], z0), pt3(e.b[0], e.b[1], z0), pt3(e.b[0], e.b[1], zz), pt3(e.a[0], e.a[1], zz)], color: e.color, kind: 'side' }); } });
    return out;
  }
  let cam = null;
  function fitCam() {
    const c = { yaw: 0, pitch: state.pitch, cx: 0, cy: 0, s: 1 };
    const fitF = (fs, yaws, pitches) => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const f of fs) for (const yw of yaws) for (const pt of pitches) { c.yaw = yw; c.pitch = pt; modelFaces(f).forEach(o => o.p.forEach(p => { const q = project(p, c); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); })); }
      const s = Math.min((W - 36) / (x1 - x0), (H - 36) / (y1 - y0), 130); return { s, cx: W / 2 - (x0 + x1) / 2 * s, cy: H / 2 - (y0 + y1) / 2 * s }; };
    const all = []; for (let k = 0; k < 12; k++) all.push(k * TAU / 12);
    const a = fitF([0, .25], [state.yaw], [state.pitch]), b = fitF([1], all, [state.pitch, .25]);
    cam = { a, b, s: b.s, cx: b.cx, cy: b.cy };
  }
  let foldSnd = 0;
  function toggle3D(force) {
    houseTimers.forEach(clearTimeout); houseTimers = [];
    if (state.mode === 'flat' || force === true) {
      if (!state.tiles.filter(t => !t.gone).length) { makeHouse(true); return; }
      state.tiles.forEach(t => { t.ax = t.x; t.ay = t.y; t.ar = t.rot; t.sc = 1; });
      model = buildModel(); fitCam(); state.mode = '3d'; state.fold = 0; state.foldDir = 1; foldSnd = 0; sfx('whoosh');
    } else { state.foldDir = -1; sfx('whoosh'); }
    set3dBtn(); dirty = true;
  }
  // ---- drawing
  function poly(v) { g.beginPath(); g.moveTo(v[0][0], v[0][1]); for (let i = 1; i < v.length; i++) g.lineTo(v[i][0], v[i][1]); g.closePath(); }
  function tileArt(v, colKey, o = {}) {
    const C = COLORS[colKey] || COLORS.teal, glow = state.light, sh = o.shade || 0, px = o.px || S;
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; v.forEach(p => { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); });
    g.save(); poly(v);
    if (glow) { g.shadowColor = rgba(C.f.map(c => Math.min(255, c + 90)), .9); g.shadowBlur = px * (o.glowK != null ? o.glowK : .35); }
    const f = C.f.map(c => Math.round(c * (1 - sh) + (sh < 0 ? 255 * -sh : 0)));
    g.fillStyle = rgba(glow ? f.map(c => Math.min(255, c + 60)) : f, (o.alpha || 1) * (glow ? Math.min(.85, C.a + .12) : C.a)); g.fill(); g.shadowBlur = 0;
    g.save(); g.clip(); const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(.42, 'rgba(255,255,255,.08)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.globalAlpha = o.alpha || 1; g.fillRect(x0, y0, x1 - x0, y1 - y0); g.restore();
    const lw = Math.max(1.6, px * .035);
    poly(shrink(v, .78)); g.strokeStyle = glow ? 'rgba(255,255,255,.85)' : 'rgba(255,255,255,.75)'; g.lineWidth = Math.max(1.5, px * .055); g.lineJoin = 'round'; g.globalAlpha = o.alpha || 1; g.stroke();
    poly(v); g.strokeStyle = glow ? rgba(C.f.map(c => Math.min(255, c + 120)), .95) : C.e; g.lineWidth = lw; g.stroke();
    if (!o.noDots) { g.fillStyle = glow ? 'rgba(255,255,255,.9)' : 'rgba(255,255,255,.85)'; shrink(v, .86).forEach(p => { g.beginPath(); g.arc(p[0], p[1], Math.max(1.2, px * .03), 0, TAU); g.fill(); }); }
    g.restore();
  }
  function rr(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function drawBg(h) {
    if (state.light) { const gr = g.createRadialGradient(W / 2, h / 2, 20, W / 2, h / 2, Math.max(W, h) * .7); gr.addColorStop(0, '#1d4c52'); gr.addColorStop(1, '#0b2326'); g.fillStyle = gr; }
    else g.fillStyle = '#eef7f8';
    rr(0, 0, W, H, 22); g.fill();
  }
  function drawGrid() {
    g.save(); rr(0, 0, W, buildH, 22); g.clip(); g.fillStyle = state.light ? 'rgba(179,221,226,.18)' : 'rgba(1,119,133,.13)';
    const x0 = Math.floor(-ox / S) - 1, x1 = Math.ceil((W - ox) / S) + 1, y0 = Math.floor(-oy / S) - 1, y1 = Math.ceil((buildH - oy) / S) + 1;
    for (let i = x0; i <= x1; i++) for (let j = y0; j <= y1; j++) { const p = ws(i, j); g.beginPath(); g.arc(p[0], p[1], 1.8, 0, TAU); g.fill(); }
    g.restore();
  }
  function drawGhost() {
    if (!state.ghost) return; const ts = state.tiles.filter(t => !t.gone);
    state.ghost.forEach(s => { if (ts.some(o => o.shape === s.shape && Math.hypot(o.x - s.x, o.y - s.y) < .2)) return; const v = vertsOf(s.shape, s.x, s.y, s.rot).map(p => ws(p[0], p[1]));
      g.save(); poly(v); g.fillStyle = state.light ? 'rgba(179,221,226,.12)' : rgba(COLORS[s.col].f, .12); g.fill(); g.setLineDash([7, 6]); g.lineWidth = 2.5; g.strokeStyle = state.light ? 'rgba(217,238,240,.7)' : 'rgba(1,96,107,.55)'; g.lineJoin = 'round'; g.stroke(); g.restore(); });
  }
  function shapeIcon(shape, colKey, cx, cy, size, alpha) { const v = LOCAL[shape].map(p => [cx + p[0] * size, cy + p[1] * size + (shape === 'eq' ? size * .06 : 0)]); tileArt(v, colKey, { px: size, alpha }); }
  function drawTray() {
    const y = buildH; g.save(); rr(0, y, W, trayH, 0); g.fillStyle = state.light ? 'rgba(1,75,84,.55)' : '#d9eef0'; g.fillRect(0, y, W, trayH); g.restore();
    g.fillStyle = state.light ? 'rgba(255,255,255,.12)' : '#b3dde2'; g.fillRect(0, y, W, 3);
    const dragging = drag && drag.tile && drag.moved, overTrash = dragging && drag.sy > buildH - 6;
    slots.forEach((s, i) => { const cx = s.x + s.w / 2, cy = y + trayH / 2 - (compact ? 6 : 8);
      if (s.k === 'shape') { const col = state.color === 'mix' ? ['teal', 'aqua', 'frost'][i] : state.color; g.save(); rr(s.x + 6, y + 8, s.w - 12, trayH - 16, 18); g.fillStyle = state.light ? 'rgba(255,255,255,.08)' : '#eef7f8'; g.fill(); g.restore(); shapeIcon(s.shape, col, cx, cy, (s.shape === 'rt' ? 50 : 46) * (compact ? .86 : 1), dragging ? .35 : 1); txt(s.label, cx, y + trayH - (compact ? 10 : 14)); }
      else if (s.k === 'color' || s.k === 'cycle') { const c = s.k === 'cycle' ? state.color : s.color, on = s.k === 'color' && state.color === c; dot(c, cx, cy + (compact ? -2 : 2), compact ? 20 : 22, on, dragging); if (s.k === 'cycle') txt('Color', cx, y + trayH - (compact ? 10 : 14)); }
    });
    if (dragging) { g.save(); g.fillStyle = overTrash ? 'rgba(1,75,84,.88)' : 'rgba(1,75,84,.55)'; g.fillRect(0, y + 3, W, trayH - 3); const cx = W / 2, cy = y + trayH / 2; g.strokeStyle = '#fff'; g.lineWidth = 4; g.lineCap = 'round'; g.lineJoin = 'round';
      const k = overTrash ? 1.15 : 1; g.translate(cx, cy); g.scale(k, k); g.beginPath(); g.moveTo(-20, -16); g.lineTo(20, -16); g.moveTo(-7, -16); g.lineTo(-7, -22); g.lineTo(7, -22); g.lineTo(7, -16); g.moveTo(-15, -16); g.lineTo(-12, 22); g.lineTo(12, 22); g.lineTo(15, -16); g.moveTo(-4, -6); g.lineTo(-4, 12); g.moveTo(4, -6); g.lineTo(4, 12); g.stroke(); g.restore(); }
  }
  function txt(s, x, y) { g.save(); g.font = '800 13px Manrope, system-ui, sans-serif'; g.textAlign = 'center'; g.fillStyle = state.light ? '#d9eef0' : '#014b54'; g.fillText(s, x, y); g.restore(); }
  function dot(c, x, y, r, on, dim) {
    g.save(); g.globalAlpha = dim ? .35 : 1;
    if (c === 'mix') { const ks = ['teal', 'aqua', 'frost', 'grey', 'smoke', 'mint']; ks.forEach((k, i) => { g.beginPath(); g.moveTo(x, y); g.arc(x, y, r, i * TAU / 6 - Math.PI / 2, (i + 1) * TAU / 6 - Math.PI / 2); g.closePath(); g.fillStyle = rgba(COLORS[k].f, .85); g.fill(); }); }
    else { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = rgba(COLORS[c].f, Math.min(1, COLORS[c].a + .25)); g.fill(); }
    g.beginPath(); g.arc(x, y, r, 0, TAU); g.lineWidth = 2.5; g.strokeStyle = c === 'mix' ? '#014b54' : COLORS[c].e; g.stroke();
    g.beginPath(); g.arc(x - r * .3, y - r * .35, r * .28, 0, TAU); g.fillStyle = 'rgba(255,255,255,.6)'; g.fill();
    if (on) { g.beginPath(); g.arc(x, y, r + 7, 0, TAU); g.lineWidth = 4; g.strokeStyle = state.light ? '#fff' : '#017785'; g.stroke(); }
    g.restore();
  }
  function drawFlat() {
    drawGrid(); drawGhost();
    if (drag && drag.tile && drag.prev) { const t = drag.tile, v = vertsOf(t.shape, drag.prev.x, drag.prev.y, drag.prev.rot).map(p => ws(p[0], p[1])); g.save(); poly(v); g.setLineDash([]); g.lineWidth = 4; g.strokeStyle = state.light ? 'rgba(255,255,255,.8)' : 'rgba(1,119,133,.65)'; g.lineJoin = 'round'; g.stroke(); g.restore(); }
    if (state.light) g.globalCompositeOperation = 'screen';
    state.tiles.forEach(t => { const lift = drag && drag.tile === t; if (lift) { g.save(); g.shadowColor = 'rgba(1,40,45,.3)'; g.shadowBlur = 16; g.shadowOffsetY = 8; } tileArt(tvd(t), t.color, { px: S * t.sc }); if (lift) g.restore(); });
    g.globalCompositeOperation = 'source-over';
  }
  function draw3D() {
    const f = state.fold, z = ease((f - .2) / .8), c = { yaw: state.yaw, pitch: state.pitch, cx: cam.a.cx + (cam.b.cx - cam.a.cx) * z, cy: cam.a.cy + (cam.b.cy - cam.a.cy) * z, s: cam.a.s + (cam.b.s - cam.a.s) * z };
    // floor grid + soft shadow
    g.save(); g.strokeStyle = state.light ? 'rgba(179,221,226,.16)' : 'rgba(1,119,133,.14)'; g.lineWidth = 1.5; const R = Math.ceil((model ? model.w : 4) / 2) + 3;
    for (let i = -R; i <= R; i++) { let a = project([i, 0, -R + DEPTH / 2], c), b = project([i, 0, R + DEPTH / 2], c); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); a = project([-R, 0, i + DEPTH / 2], c); b = project([R, 0, i + DEPTH / 2], c); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
    if (model) { const hw = model.w / 2 + .25; const sh = [[-hw, 0, -.25], [hw, 0, -.25], [hw, 0, DEPTH + .25], [-hw, 0, DEPTH + .25]].map(p => project(p, c)); poly(sh); g.fillStyle = state.light ? 'rgba(120,220,230,.18)' : 'rgba(1,60,66,.12)'; g.filter = 'blur(6px)'; g.fill(); g.filter = 'none'; }
    g.restore();
    const fs = modelFaces(f).map(o => { const q = o.p.map(p => project(p, c)); let d = 0; q.forEach(p => d += p[2]); return { q, d: d / q.length, o }; });
    fs.sort((a, b) => b.d - a.d);
    fs.forEach(F => { const o = F.o, sh = o.kind === 'floor' ? .12 : o.kind === 'side' ? .08 : o.kind === 'back' ? .04 : 0; tileArt(F.q.map(p => [p[0], p[1]]), o.color, { px: c.s, shade: sh, alpha: (o.kind === 'floor' ? .7 : 1) * (state.light ? .7 : 1), noDots: o.kind === 'floor', glowK: .1 }); });
  }
  function drawParts(dt) {
    if (!parts.length) return; g.save(); parts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt * 1.6; const q = state.mode === 'flat' ? ws(p.x, p.y) : [W / 2 + p.x * 40, H / 2 + p.y * 40]; g.globalAlpha = Math.max(0, p.life); g.fillStyle = state.light ? '#fff' : '#2bb0bd';
      g.beginPath(); const r = p.s * (1 + (1 - p.life)); g.moveTo(q[0], q[1] - r * 1.6); g.lineTo(q[0] + r * .5, q[1] - r * .5); g.lineTo(q[0] + r * 1.6, q[1]); g.lineTo(q[0] + r * .5, q[1] + r * .5); g.lineTo(q[0], q[1] + r * 1.6); g.lineTo(q[0] - r * .5, q[1] + r * .5); g.lineTo(q[0] - r * 1.6, q[1]); g.lineTo(q[0] - r * .5, q[1] - r * .5); g.closePath(); g.fill(); });
    parts = parts.filter(p => p.life > 0); g.restore();
  }
  function frame(now) {
    raf = requestAnimationFrame(frame); const dt = Math.min(.05, (now - lastT) / 1000); lastT = now;
    let moving = false;
    state.tiles.forEach(t => { if (drag && drag.tile === t) { t.ax = t.x; t.ay = t.y; t.ar = t.rot; } const k = Math.min(1, dt * 16);
      const dx = t.x - t.ax, dy = t.y - t.ay, dr = nang(t.rot - t.ar), ds = 1 - t.sc; if (Math.abs(dx) + Math.abs(dy) + Math.abs(dr) + Math.abs(ds) > .002) { t.ax += dx * k; t.ay += dy * k; t.ar += dr * k; t.sc += ds * Math.min(1, dt * 12); moving = true; } else { t.ax = t.x; t.ay = t.y; t.ar = t.rot; t.sc = 1; } });
    if (state.mode === '3d') {
      if (state.foldDir) { state.fold = Math.max(0, Math.min(1, state.fold + state.foldDir * dt / 1.8)); moving = true; const step = Math.floor(state.fold * 8); if (state.foldDir > 0 && step > foldSnd && state.fold > .5) { foldSnd = step; sfx('snap'); }
        if (state.fold >= 1 && state.foldDir > 0) { state.foldDir = 0; sfx('chime'); } if (state.fold <= 0 && state.foldDir < 0) { state.foldDir = 0; state.mode = 'flat'; set3dBtn(); } }
      if (!spin && state.fold >= 1) { state.t3 = (state.t3 || 0) + dt; state.yaw += Math.sin(state.t3 * .6) * dt * .35; moving = true; }
    }
    if (!dirty && !moving && !parts.length) return; dirty = false;
    g.setTransform(DPR, 0, 0, DPR, 0, 0); g.clearRect(0, 0, W, H); drawBg(H);
    if (state.mode === 'flat') { drawFlat(); drawTray(); } else draw3D();
    drawParts(dt);
  }
  // ---- input
  const pts = new Map(); let drag = null, spin = null;
  function evPt(e) { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  function topTile(sx, sy) { const p = sw(sx, sy); for (let i = state.tiles.length - 1; i >= 0; i--) { const t = state.tiles[i]; if (inPoly(p, shrink(tv(t), 1.12))) return t; } return null; }
  function onDown(e) {
    if (!started) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (_) { } const [sx, sy] = evPt(e); pts.set(e.pointerId, [sx, sy]); K.ac();
    if (state.mode !== 'flat') { if (state.foldDir === 0) spin = { id: e.pointerId, x: sx, y: sy, yaw: state.yaw, pitch: state.pitch }; return; }
    if (drag && drag.tile && drag.id !== e.pointerId && !drag.twist) { const p0 = pts.get(drag.id); drag.twist = { id: e.pointerId, a0: Math.atan2(sy - p0[1], sx - p0[0]), r0: drag.tile.rot }; drag.moved = true; return; }
    if (drag) return;
    if (sy >= buildH) { const s = slots.find(s => sx >= s.x && sx < s.x + s.w); if (!s) return; drag = { id: e.pointerId, slot: s, sx0: sx, sy0: sy, sx, sy, t0: performance.now(), moved: false }; return; }
    const t = topTile(sx, sy); if (!t) return; const p = sw(sx, sy);
    state.tiles = state.tiles.filter(o => o !== t).concat([t]);
    drag = { id: e.pointerId, tile: t, offx: t.x - p[0], offy: t.y - p[1], sx0: sx, sy0: sy, sx, sy, t0: performance.now(), moved: false, x0: t.x, y0: t.y, r0: t.rot }; dirty = true;
  }
  function onMove(e) {
    if (!pts.has(e.pointerId)) return; e.preventDefault(); const [sx, sy] = evPt(e); pts.set(e.pointerId, [sx, sy]);
    if (spin && spin.id === e.pointerId) { state.yaw = spin.yaw + (sx - spin.x) * .012; state.pitch = Math.max(.15, Math.min(1.05, spin.pitch + (sy - spin.y) * .006)); state.t3 = 0; dirty = true; return; }
    if (!drag) return;
    if (drag.twist && drag.twist.id === e.pointerId) { const p0 = pts.get(drag.id); drag.tile.rot = drag.twist.r0 + nang(Math.atan2(sy - p0[1], sx - p0[0]) - drag.twist.a0); dirty = true; preview(); return; }
    if (drag.id !== e.pointerId) return; drag.sx = sx; drag.sy = sy;
    if (!drag.moved && Math.hypot(sx - drag.sx0, sy - drag.sy0) > 9) {
      drag.moved = true;
      if (drag.slot) { const s = drag.slot; if (s.k !== 'shape') { drag = null; return; } const p = sw(sx, sy - (e.pointerType === 'touch' ? 34 : 0)); const t = newTile(s.shape, nextColor(), p[0], p[1], 0, null); t.sc = .7; drag.tile = t; drag.offx = 0; drag.offy = e.pointerType === 'touch' ? -34 / S : 0; drag.slot = null; sfx('pop'); }
    }
    if (drag.tile && drag.moved) { const p = sw(sx, sy); drag.tile.x = p[0] + drag.offx; drag.tile.y = p[1] + drag.offy; preview(); dirty = true; }
  }
  function preview() { const t = drag.tile; drag.prev = drag.sy > buildH - 6 ? null : snapFor(t, t.x, t.y, t.rot); }
  function onUp(e) {
    const had = pts.has(e.pointerId); pts.delete(e.pointerId); if (!had) return; e.preventDefault();
    if (spin && spin.id === e.pointerId) { spin = null; return; }
    if (!drag) return;
    if (drag.twist && (drag.twist.id === e.pointerId)) { drag.twist = null; const p0 = pts.get(drag.id); if (p0) { const p = sw(p0[0], p0[1]); drag.offx = drag.tile.x - p[0]; drag.offy = drag.tile.y - p[1]; } return; }
    if (drag.id !== e.pointerId) return;
    const d = drag; drag = null; dirty = true;
    if (d.slot) { // tap on the tray
      const s = d.slot; if (s.k === 'shape') { const sp = sw(s.x + s.w / 2, s.y + 30); autoPlace(s.shape, nextColor(), [sp[0], sp[1], 0]); }
      else if (s.k === 'color') { state.color = s.color; sfx('click'); }
      else if (s.k === 'cycle') { state.color = PALETTE[(PALETTE.indexOf(state.color) + 1) % PALETTE.length]; sfx('click'); }
      return;
    }
    const t = d.tile; if (!t) return;
    if (!d.moved && performance.now() - d.t0 < 600) { turnTile(t); return; }
    if (d.sy > buildH - 6) { removeTile(t); return; }
    settle(t, snapFor(t, t.x, t.y, t.rot));
  }
  cv.addEventListener('pointerdown', onDown); cv.addEventListener('pointermove', onMove); cv.addEventListener('pointerup', onUp); cv.addEventListener('pointercancel', onUp);
  const noTouch = e => { if (e.touches && e.touches.length > 1 || e.target === cv) e.preventDefault(); };
  K.root.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); cv.addEventListener('touchstart', noTouch, { passive: false });
  const noGest = e => e.preventDefault(); K.root.addEventListener('gesturestart', noGest);
  // ---- picture picker
  PICS.forEach(p => { const b = document.createElement('button'); b.className = 'mt-c'; b.dataset.pic = p.id; b.innerHTML = `<canvas width="240" height="240"></canvas><span>${p.name}</span>`; grid.appendChild(b); });
  function drawThumbs() {
    PICS.forEach(p => { const c = grid.querySelector(`[data-pic="${p.id}"] canvas`), spots = p.make(), k = Math.min(200 / (spots.w + .4), 200 / (spots.h + .4)); const saved = { light: state.light };
      const cx = c.getContext('2d'); cx.clearRect(0, 0, 240, 240); state.light = false;
      spots.forEach(s => { const v = vertsOf(s.shape, s.x, s.y, s.rot).map(q => [120 + q[0] * k, 120 + q[1] * k]); gSwap(cx, () => tileArt(v, s.col, { px: k, noDots: true })); }); state.light = saved.light; });
  }
  function gSwap(c2, fn) { const keep = g; g = c2; try { fn(); } finally { g = keep; } }
  function openPick() { pick.classList.add('on'); grid.querySelectorAll('.mt-c').forEach(b => b.classList.toggle('on', b.dataset.pic === state.pic)); }
  pick.addEventListener('click', e => { const b = e.target.closest('[data-pic]'); if (e.target === pick) { pick.classList.remove('on'); return; } if (!b) return; sfx('click'); pick.classList.remove('on'); const id = b.dataset.pic; if (id === 'close') return; setPicture(id === 'none' ? null : id); });
  // ---- go
  const onResize = () => { if (mode3 && M3) { M3.layout(); return; } layout(); if (state.mode !== 'flat' && model) fitCam(); };
  window.addEventListener('resize', onResize);
  layout(); drawThumbs(); set3dBtn(); raf = requestAnimationFrame(frame);
  requestAnimationFrame(() => { if (!mode3) layout(); });
  try { if (localStorage.getItem('rp:magtiles:mode') === '3d') set3(true); } catch (e) { }
  stage._magtiles = {
    set3, get m3() { return M3; }, get mode3() { return mode3; },
    state, PICS, LOCAL, layout: () => ({ W, H, buildH, trayH, S, ox, oy, slots: slots.map(s => ({ ...s })) }), ws, sw, tv, snapFor, autoPlace: (sh, c) => autoPlace(sh, c || nextColor(), null),
    addTile: (shape, color, x, y, rot) => newTile(shape, color || 'teal', x, y, rot || 0, null), setPicture, makeHouse, toggle3D, clearAll, turnTile, started: () => started,
    ghostLeft: () => state.ghost ? state.ghost.filter(s => !state.tiles.some(o => o.shape === s.shape && Math.hypot(o.x - s.x, o.y - s.y) < .2)).length : null,
  };
  return { destroy() { cancelAnimationFrame(raf); houseTimers.forEach(clearTimeout); window.removeEventListener('resize', onResize); M3 && M3.destroy(); K.destroy(); } };
}

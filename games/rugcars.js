// Play Rug Cars 3D (rugcars4-20261108: the Relaxtay rug is now the MEGA Relaxtay Arizona desert resort (3200 x 1980) with freestyle winding roads, tiled ground layer, full screen when sideways; rugcars2-20261108 + rugcars3-20261108: big rugs 1900x1100 with many more roads, pan + zoom camera, Relaxtay Resort rug), Little kids: a toy play rug in a tilted 3D view with buildings that have height,
// shadows, roofs and lit windows. 7 rugs (Town, Beach Resort, Airport, Farm, Race track, City, Construction), 15 vehicles.
// Drag a vehicle along the roads (it glides onto the nearest lane), tap it to beep, double-tap it to drive a lap.
// Drive into the gas station, car wash, garage, shops...; tap a building for its little animation. Night button, Tidy up.
// Two palettes: full colour (default) or Relaxtay teal/grey, from the admin "Little kids colours" setting (kidscolors.js).
// Just for fun: no score, no win, no timer (never calls ctx.win/ctx.lose).
import { kpick } from '../kidscolors.js';
// ---- Little kids kit (shared look + sound for the Little kids toys; copied into each module, prefix PFX) ----
// Usage inside mount(): const K = littleKit(stage, 'bl', { title:'Play Blocks', icon:'<svg…>', blurb:'Stack, build, knock down!' , onStart(){…} });
// K.sfx('click'|'thud'|'pop'|'beep'|'chime'|'whoosh'|'snap'|'horn'|'splash'), K.muted(), K.bar (top button bar element), K.destroy()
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


export function mount(stage, ctx) {
  const P = 'rc';
  ctx.status && ctx.status('');
  const TAU = Math.PI * 2;
  // ---------- palettes (picked each time the toy opens) ----------
  const FULL = { grass: '#93cf6c', grass2: '#84c45e', grass3: '#a4d97c', rugEdge: '#2f7fd6', rugEdgeD: '#1f5fa8', fringe: '#f6ecd4', road: '#5d646e', roadE: '#474d55', walk: '#dcdde0', curb: '#b4b8be', line: '#ffffff', mid: '#ffd23f',
    sand: '#f3d998', sandD: '#e2c27a', sea: '#45b2e8', seaD: '#2b8fd4', seaL: '#bfe8fb', dirt: '#c9995f', dirtD: '#a97b45', field: '#e0bf55', fieldD: '#c9a23a', crop: '#5fa83a', track: '#52565c', kerb: '#e53935', water: '#55c3f0', park: '#6b717a', rail: '#7b5a3c',
    red: '#e53935', orange: '#fb8c00', yellow: '#fdd835', green: '#43a047', lime: '#9ccc3c', blue: '#1e88e5', navy: '#283593', purple: '#8e24aa', pink: '#f06292', white: '#f6f6f2', cream: '#f2e3c2', brown: '#8d5a3b', grey: '#9aa0a6', dgrey: '#5f6368', ink: '#20262b',
    glass: '#a6d8f2', glassD: '#3f6f8f', lit: '#ffd65a', roofR: '#d6493a', roofB: '#3d6fd6', roofG: '#5d6874', roofO: '#e8833a', brick: '#c8553d', tree: '#3d9f4a', treeL: '#6fc44c', trunk: '#7a4b2a', pine: '#2c7a4c', palm: '#37a456', teal: '#017785', skin: '#f2c49b' };
  const BRAND = { grass: '#d3e6e1', grass2: '#c7ddd7', grass3: '#dcece8', rugEdge: '#017785', rugEdgeD: '#014b54', fringe: '#eef7f8', road: '#6c787a', roadE: '#566163', walk: '#e4e9e9', curb: '#c3cccd', line: '#ffffff', mid: '#ffffff',
    sand: '#ebe6d8', sandD: '#d8d2c0', sea: '#8fcad1', seaD: '#62acb5', seaL: '#d9eef0', dirt: '#b9c4c2', dirtD: '#9aa8a6', field: '#c9dbd6', fieldD: '#aec6c0', crop: '#2c8a80', track: '#5d6b6e', kerb: '#017785', water: '#9fd6dc', park: '#7d898b', rail: '#5d6b6e',
    red: '#017785', orange: '#01606b', yellow: '#b3dde2', green: '#2c8a80', lime: '#7fbfb5', blue: '#014b54', navy: '#0d1517', purple: '#3b5a5e', pink: '#7fbfc7', white: '#f7f9f9', cream: '#eef2f1', brown: '#5d6b6e', grey: '#9aa6a8', dgrey: '#5d6b6e', ink: '#0d1517',
    glass: '#cfe7ea', glassD: '#3c5d63', lit: '#e9f6f7', roofR: '#014b54', roofB: '#017785', roofG: '#5d6b6e', roofO: '#01606b', brick: '#8a979a', tree: '#2c8a80', treeL: '#5fae9f', trunk: '#5d6b6e', pine: '#1f6f68', palm: '#2c8a80', teal: '#017785', skin: '#e9eeee' };
  const BASEC = kpick(FULL, BRAND);
  const BASEBR = BASEC === BRAND;
  // rugcars3-20261108: the Relaxtay Resort rug always uses the Relaxtay brand colours (teal, white, black, grey, sand, pool blue)
  const RELAX = Object.assign({}, BRAND, { grass: '#c2e0d4', grass2: '#b6d9cb', grass3: '#cde8dd', rugEdge: '#017785', rugEdgeD: '#014b54', fringe: '#f3ede2', road: '#4b5557', roadE: '#3b4446', walk: '#efe8da', curb: '#d3cab6', line: '#ffffff', mid: '#ffffff',
    sand: '#efe2c4', sandD: '#e2cfa6', sea: '#5cc3d3', seaD: '#2a9db2', seaL: '#d8f2f6', water: '#63c9d9', park: '#5b6466', white: '#ffffff', cream: '#f4eee3', grey: '#a3adaf', dgrey: '#5b6466', ink: '#111a1c',
    glass: '#bfe2e7', glassD: '#22454b', lit: '#ffeec2', tree: '#2c8a80', treeL: '#5fae9f', trunk: '#9a8a70', pine: '#1f6f68', palm: '#2c8a80', pink: '#8fd3dc', yellow: '#efe2c4', teal: '#017785', pool: '#5fc6d6' });
  // rugcars4-20261108: Relaxtay Arizona palette: Relaxtay teal / white / black with warm desert sand, terracotta and red rock
  const DESERT = Object.assign({}, RELAX, { grass: '#ead6b3', grass2: '#e2caa1', grass3: '#f0dfc0', rugEdge: '#017785', rugEdgeD: '#014b54', fringe: '#f3ede2', road: '#4a5254', roadE: '#3b4446', walk: '#e2cfab', curb: '#c9ad84', mid: '#ffffff', hwy: '#f0c25a',
    sand: '#ead6b3', sandD: '#d9bf93', park: '#545c5e', tree: '#6f8f4e', treeL: '#9db35a', trunk: '#8a7a5c', palm: '#4f8a63', pool: '#4fc3d4', water: '#4fc3d4', rock: '#c0693f', rockD: '#9b4a2a', rockL: '#d9905f', terra: '#d7a27a', wash: '#dcc6a0', washD: '#c9ad82', cactus: '#5e8c56', cactusD: '#46703f', fair: '#a9cc8e', fairD: '#97bd7b', gGreen: '#bfe0a5', bunker: '#f4e7c9' });
  let C = BASEC, BR = BASEBR;
  function usePal(L) { const r = !!(L && L.pal === 'relax'); C = L && L.desert ? DESERT : r ? RELAX : BASEC; BR = r ? true : BASEBR; setDims(L); }
  // ---------- projection: a tilted 3/4 view. World x right, y down the rug (toward you), z up ----------
  let RW = 1900, RD = 1100; // rugcars3: about twice the old 1000 x 1000 rug, wide for landscape; rugcars4: a rug may set its own size (L.rw x L.rd)
  const KY = 0.64, ZY = 0.8, ZX = -0.4;
  const OX = 34, OY = 112;
  let CWL = RW + 68, CHL = Math.round(OY + RD * KY + 34);
  function setDims(L) { RW = (L && L.rw) || 1900; RD = (L && L.rd) || 1100; CWL = RW + 68; CHL = Math.round(OY + RD * KY + 34); CHV = CHL - CY0; }
  const PX = (x, z) => OX + x + ZX * (z || 0), PY = (y, z) => OY + y * KY - ZY * (z || 0);
  const p3 = (x, y, z) => [PX(x, z), PY(y, z)];
  const VIS = (nx, ny) => -ZX * nx + (ZY / KY) * ny > 0.02;
  const LX = -0.45, LY = 0.89;
  const lightF = (nx, ny) => 0.72 + 0.2 * (nx * LX + ny * LY);
  const SHX = 0.55, SHY = -0.28; // shadow offset per unit of height (world)
  const shc = new Map();
  function sh(c, f) {
    const k = c + '|' + f; let r = shc.get(k); if (r) return r;
    let R, G, B; if (c.charAt(0) === 'r') { const m = c.match(/[\d.]+/g); R = +m[0]; G = +m[1]; B = +m[2]; } else { let h = c.charAt(0) === '#' ? c.slice(1) : c; if (h.length === 3) h = h.split('').map(q => q + q).join(''); const n = parseInt(h, 16); R = n >> 16 & 255; G = n >> 8 & 255; B = n & 255; }
    if (f <= 1) { R *= f; G *= f; B *= f; } else { const t = f - 1; R += (255 - R) * t; G += (255 - G) * t; B += (255 - B) * t; }
    r = 'rgb(' + (R | 0) + ',' + (G | 0) + ',' + (B | 0) + ')'; shc.set(k, r); return r;
  }
  let X = null; // current 2D context (logical units)
  function poly(pts, fill, stroke, lw) {
    X.beginPath(); X.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) X.lineTo(pts[i][0], pts[i][1]); X.closePath();
    if (fill) { X.fillStyle = fill; X.fill(); } if (stroke) { X.strokeStyle = stroke; X.lineWidth = lw || 1; X.stroke(); }
  }
  // axis-aligned box: north-west corner (x0,y0), size w (x) by d (y), from z0 up h
  function box(x0, y0, w, d, z0, h, col, top) {
    const x1 = x0 + w, y1 = y0 + d, z1 = z0 + h;
    if (h > 0.01) {
      poly([p3(x0, y1, z0), p3(x1, y1, z0), p3(x1, y1, z1), p3(x0, y1, z1)], sh(col, lightF(0, 1)));
      poly([p3(x1, y1, z0), p3(x1, y0, z0), p3(x1, y0, z1), p3(x1, y1, z1)], sh(col, lightF(1, 0)));
    }
    poly([p3(x0, y0, z1), p3(x1, y0, z1), p3(x1, y1, z1), p3(x0, y1, z1)], top || sh(col, 1.05));
  }
  // rectangle drawn on the south face plane y (u along x, v up z)
  function sq(x0, x1, y, z0, z1, fill) { poly([p3(x0, y, z0), p3(x1, y, z0), p3(x1, y, z1), p3(x0, y, z1)], fill); }
  // rectangle drawn on the east face plane x (from y0 to y1)
  function eq(x, y0, y1, z0, z1, fill) { poly([p3(x, y1, z0), p3(x, y0, z0), p3(x, y0, z1), p3(x, y1, z1)], fill); }
  // flat rectangle at height z
  function flat(x0, y0, w, d, z, fill) { poly([p3(x0, y0, z), p3(x0 + w, y0, z), p3(x0 + w, y0 + d, z), p3(x0, y0 + d, z)], fill); }
  // rotated box: centre (cx,cy), heading a, half-length hl (along a), half-width hw, z0, h
  function rbox(cx, cy, a, hl, hw, z0, h, col, top, skipSides) {
    const c = Math.cos(a), s = Math.sin(a);
    const pts = [[hl, -hw], [hl, hw], [-hl, hw], [-hl, -hw]].map(([u, w]) => [cx + c * u - s * w, cy + s * u + c * w]);
    const z1 = z0 + h;
    if (h > 0.01 && !skipSides) for (let i = 0; i < 4; i++) {
      const A = pts[i], B = pts[(i + 1) % 4]; const ex = B[0] - A[0], ey = B[1] - A[1]; const L = Math.hypot(ex, ey) || 1; const nx = ey / L, ny = -ex / L;
      if (!VIS(nx, ny)) continue;
      poly([p3(A[0], A[1], z0), p3(B[0], B[1], z0), p3(B[0], B[1], z1), p3(A[0], A[1], z1)], sh(col, lightF(nx, ny)));
    }
    if (top !== false) poly(pts.map(p => p3(p[0], p[1], z1)), top || sh(col, 1.05));
  }
  // n-sided prism (round things): centre, radius, z0, h
  function prism(cx, cy, r, z0, h, col, top, n, rot) {
    n = n || 14; rot = rot || 0; const pts = []; for (let i = 0; i < n; i++) { const a = rot + i / n * TAU; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
    const z1 = z0 + h;
    if (h > 0.01) for (let i = 0; i < n; i++) {
      const A = pts[i], B = pts[(i + 1) % n]; const mx = (A[0] + B[0]) / 2 - cx, my = (A[1] + B[1]) / 2 - cy; const L = Math.hypot(mx, my) || 1; const nx = mx / L, ny = my / L;
      if (!VIS(nx, ny)) continue;
      poly([p3(A[0], A[1], z0), p3(B[0], B[1], z0), p3(B[0], B[1], z1), p3(A[0], A[1], z1)], sh(col, lightF(nx, ny)), sh(col, lightF(nx, ny)), 0.6);
    }
    if (top !== false) poly(pts.map(p => p3(p[0], p[1], z1)), top || sh(col, 1.06));
  }
  function cone(cx, cy, r, z0, h, col, n) {
    n = n || 14; const ap = p3(cx, cy, z0 + h); const pts = []; for (let i = 0; i < n; i++) { const a = i / n * TAU; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
    for (let i = 0; i < n; i++) { const A = pts[i], B = pts[(i + 1) % n]; const mx = (A[0] + B[0]) / 2 - cx, my = (A[1] + B[1]) / 2 - cy; const L = Math.hypot(mx, my) || 1; const f = lightF(mx / L, my / L); if (my / L < -0.35) continue; poly([p3(A[0], A[1], z0), p3(B[0], B[1], z0), ap], sh(col, f + 0.04), sh(col, f + 0.04), 0.6); }
  }
  // gable roof over a footprint; ridge along x (ax='x') or along y (ax='y')
  function gable(x0, y0, w, d, z, rh, col, ax, o) {
    o = o == null ? 6 : o; const x1 = x0 + w, y1 = y0 + d;
    if (ax === 'y') {
      const xm = (x0 + x1) / 2;
      poly([p3(x0 - o, y0 - o, z), p3(x0 - o, y1 + o, z), p3(xm, y1 + o, z + rh), p3(xm, y0 - o, z + rh)], sh(col, 1.04)); // west slope
      poly([p3(x1 + o, y0 - o, z), p3(x1 + o, y1 + o, z), p3(xm, y1 + o, z + rh), p3(xm, y0 - o, z + rh)], sh(col, 0.8)); // east slope
      return { tri: [p3(x0, y1, z), p3(x1, y1, z), p3(xm, y1, z + rh)] };
    }
    const ym = (y0 + y1) / 2;
    poly([p3(x0 - o, y0 - o, z), p3(x1 + o, y0 - o, z), p3(x1 + o, ym, z + rh), p3(x0 - o, ym, z + rh)], sh(col, 0.86)); // north slope (seen from above)
    poly([p3(x0 - o, y1 + o, z), p3(x1 + o, y1 + o, z), p3(x1 + o, ym, z + rh), p3(x0 - o, ym, z + rh)], sh(col, 1.0)); // south slope
    return { tri: [p3(x1, y0, z), p3(x1, y1, z), p3(x1, ym, z + rh)] };
  }
  function hip(x0, y0, w, d, z, rh, col, o) {
    o = o == null ? 6 : o; const x1 = x0 + w + o, y1 = y0 + d + o; x0 -= o; y0 -= o; const ap = p3((x0 + x1) / 2, (y0 + y1) / 2, z + rh);
    poly([p3(x0, y0, z), p3(x1, y0, z), ap], sh(col, 0.84)); poly([p3(x0, y0, z), p3(x0, y1, z), ap], sh(col, 0.98));
    poly([p3(x0, y1, z), p3(x1, y1, z), ap], sh(col, 1.02)); poly([p3(x1, y0, z), p3(x1, y1, z), ap], sh(col, 0.76));
  }
  function ell(x, y, z, rx, ry, fill, stroke, lw) { const [sx, sy] = p3(x, y, z); X.beginPath(); X.ellipse(sx, sy, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, TAU); if (fill) { X.fillStyle = fill; X.fill(); } if (stroke) { X.strokeStyle = stroke; X.lineWidth = lw || 1; X.stroke(); } }
  function ball(x, y, z, r, col) { const [sx, sy] = p3(x, y, z); const g = X.createRadialGradient(sx - r * .35, sy - r * .4, r * .1, sx, sy, r); g.addColorStop(0, sh(col, 1.25)); g.addColorStop(.7, col); g.addColorStop(1, sh(col, .72)); X.fillStyle = g; X.beginPath(); X.arc(sx, sy, r, 0, TAU); X.fill(); }
  function line3(a, b, col, lw) { X.beginPath(); X.moveTo(a[0], a[1]); X.lineTo(b[0], b[1]); X.strokeStyle = col; X.lineWidth = lw || 2; X.lineCap = 'round'; X.stroke(); }
  // text painted on a south-facing wall (u = x on the wall, v = height of the text baseline)
  function wallText(x, y, z, txt, size, col, align) { const [sx, sy] = p3(x, y, z); X.save(); X.translate(sx, sy); X.transform(1, 0, -ZX / ZY, 1, 0, 0); X.fillStyle = col; X.font = '800 ' + size + 'px Manrope,system-ui,sans-serif'; X.textAlign = align || 'center'; X.textBaseline = 'middle'; X.fillText(txt, 0, 0); X.restore(); }
  // ---------- shadows (collected per frame, filled once so overlaps do not double up) ----------
  let shadowPath = null;
  function hull(pts) { pts = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); const lo = [], up = []; for (const p of pts) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); } for (let i = pts.length - 1; i >= 0; i--) { const p = pts[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); } up.pop(); lo.pop(); return lo.concat(up); }
  function shadowPoly(foot, h, z0) {
    z0 = z0 || 0; const pts = []; foot.forEach(([x, y]) => { pts.push([x + SHX * z0, y + SHY * z0]); pts.push([x + SHX * (z0 + h), y + SHY * (z0 + h)]); });
    const hp = hull(pts); if (!shadowPath) shadowPath = new Path2D(); const q = hp.map(p => p3(p[0], p[1], 0)); shadowPath.moveTo(q[0][0], q[0][1]); for (let i = 1; i < q.length; i++) shadowPath.lineTo(q[i][0], q[i][1]); shadowPath.closePath();
  }
  const shBox = (x0, y0, w, d, h, z0) => shadowPoly([[x0, y0], [x0 + w, y0], [x0 + w, y0 + d], [x0, y0 + d]], h, z0);
  function shRound(cx, cy, r, h, z0) { const f = []; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; f.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } shadowPoly(f, h, z0); }
  function shRot(cx, cy, a, hl, hw, h, z0) { const c = Math.cos(a), s = Math.sin(a); shadowPoly([[hl, -hw], [hl, hw], [-hl, hw], [-hl, -hw]].map(([u, w]) => [cx + c * u - s * w, cy + s * u + c * w]), h, z0); }
  // seeded random (stable decorations)
  function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
  let T = 0; // seconds since the toy opened (animation clock)
  let night = 0, nightT = 0; // 0 day .. 1 night

  // ---------- vehicles ----------
  const VEH = {
    car: { name: 'Car', L: 92, W: 46, h: 36 }, taxi: { name: 'Taxi', L: 94, W: 46, h: 42 }, police: { name: 'Police car', L: 98, W: 46, h: 42 },
    ambulance: { name: 'Ambulance', L: 110, W: 50, h: 50 }, fire: { name: 'Fire truck', L: 142, W: 52, h: 46 }, bus: { name: 'School bus', L: 152, W: 52, h: 48 },
    garbage: { name: 'Garbage truck', L: 130, W: 54, h: 52 }, tractor: { name: 'Tractor', L: 86, W: 54, h: 52 }, digger: { name: 'Digger', L: 124, W: 56, h: 58 },
    cart: { name: 'Golf cart', L: 76, W: 46, h: 48 }, ice: { name: 'Ice cream van', L: 112, W: 52, h: 66 }, van: { name: 'Delivery van', L: 108, W: 52, h: 54 },
    moto: { name: 'Motorbike', L: 66, W: 26, h: 54 }, plane: { name: 'Plane', L: 156, W: 150, h: 40, fly: 1 }, heli: { name: 'Helicopter', L: 116, W: 46, h: 46, fly: 1 },
  };
  const VORDER = ['car', 'taxi', 'police', 'ambulance', 'fire', 'bus', 'garbage', 'van', 'ice', 'cart', 'moto', 'tractor', 'digger', 'heli', 'plane'];
  let CV_ = null; // current vehicle being drawn
  function wp(u, w) { const v = CV_, c = Math.cos(v.a), s = Math.sin(v.a); return [v.x + c * u - s * w, v.y + s * u + c * w]; }
  function part(u0, u1, w0, w1, z0, h, col, top) { const v = CV_; const [x, y] = wp((u0 + u1) / 2, (w0 + w1) / 2); rbox(x, y, v.a, (u1 - u0) / 2, (w1 - w0) / 2, v.z + z0, h, col, top); }
  function lp(u, w, z) { const [x, y] = wp(u, w); return p3(x, y, CV_.z + z); }
  function wheels(us, W, r, wd) { r = r || 9; wd = wd || 9; const m = W / 2; us.forEach(u => { part(u - r, u + r, -m - 1, -m + wd - 1, 0, r * 1.5, C.ink, '#3a3f44'); part(u - r, u + r, m - wd + 1, m + 1, 0, r * 1.5, C.ink, '#3a3f44'); }); }
  function lightsF(L, W, z) { const m = W / 2; part(L / 2 - 3, L / 2 + 1, -m + 5, -m + 14, z, 6, '#fff6c8', '#fffbe6'); part(L / 2 - 3, L / 2 + 1, m - 14, m - 5, z, 6, '#fff6c8', '#fffbe6'); part(-L / 2 - 1, -L / 2 + 3, -m + 5, -m + 13, z, 5, '#ff6b5b'); part(-L / 2 - 1, -L / 2 + 3, m - 13, m - 5, z, 5, '#ff6b5b'); }
  function beacon(u, w, z, on, colA, colB) { const ph = Math.floor(T * 6) % 2; part(u - 5, u + 5, w - 9, w, z, 5, on && ph ? '#ff3b30' : (colA || '#b03a33')); part(u - 5, u + 5, w, w + 9, z, 5, on && !ph ? '#3b82ff' : (colB || '#2f4f9a')); }
  function carBody(L, W, col, cab0, cab1, cabH, roof) {
    const m = W / 2; wheels([-L * .3, L * .3], W);
    part(-L / 2, L / 2, -m, m, 5, 15, col);
    part(-L / 2 - 2, -L / 2 + 3, -m + 2, m - 2, 6, 6, '#cfd3d6'); part(L / 2 - 3, L / 2 + 2, -m + 2, m - 2, 6, 6, '#cfd3d6');
    part(cab0, cab1, -m + 4, m - 4, 20, cabH, C.glassD, roof || col);
    part(cab0 + 3, cab1 - 3, -m + 6, m - 6, 20 + cabH, 0.01, col, roof || sh(col, 1.08));
    lightsF(L, W, 11);
  }
  function drawVehicle(v) {
    CV_ = v; const t = v.type, D = VEH[t], L = D.L, W = D.W, m = W / 2; const on = v.siren > 0;
    if (t === 'car') { carBody(L, W, v.col || C.red, -24, 16, 15); }
    else if (t === 'taxi') { carBody(L, W, C.yellow, -24, 16, 15); part(-10, 4, -12, 12, 35, 7, C.white, C.ink); part(-L / 2 + 6, L / 2 - 8, -m - .5, m + .5, 13, 3, C.ink, false); }
    else if (t === 'police') { wheels([-L * .3, L * .3], W); part(-L / 2, L / 2, -m, m, 5, 9, C.navy); part(-L / 2, L / 2, -m, m, 14, 7, C.white); part(-24, 16, -m + 4, m - 4, 21, 15, C.glassD, C.white); beacon(-4, 0, 36, on); lightsF(L, W, 11); }
    else if (t === 'ambulance') { wheels([-L * .3, L * .3], W); part(-L / 2, 22, -m, m, 6, 40, C.white); part(-L / 2 - .5, 22.5, -m - .5, m + .5, 22, 6, C.red, false); part(22, L / 2, -m, m, 6, 18, C.white); part(22, 36, -m + 3, m - 3, 24, 14, C.glassD, C.white); part(-30, -6, -4, 4, 46.2, 0.01, C.red, C.red); part(-22, -14, -12, 12, 46.3, 0.01, C.red, C.red); beacon(14, 0, 46, on); lightsF(L, W, 12); }
    else if (t === 'fire') { wheels([-L * .33, -L * .12, L * .3], W, 10); part(-L / 2, 38, -m, m, 6, 26, C.red); part(-L / 2 - .5, 38.5, -m - .5, m + .5, 16, 4, C.white, false); part(38, L / 2, -m, m, 6, 22, C.red); part(38, 56, -m + 3, m - 3, 28, 14, C.glassD, C.red);
      part(-L / 2 + 6, 30, -16, -12, 34, 4, '#cfd3d6'); part(-L / 2 + 6, 30, 12, 16, 34, 4, '#cfd3d6'); for (let u = -L / 2 + 12; u < 28; u += 12) part(u - 1.5, u + 1.5, -12, 12, 36, 1.5, '#e2e5e7'); beacon(48, 0, 42, on); lightsF(L, W, 12); }
    else if (t === 'bus') { wheels([-L * .32, L * .28], W, 10); part(-L / 2, 58, -m, m, 6, 22, C.yellow); part(-L / 2 + 4, 56, -m - .3, m + .3, 28, 12, C.glassD, false); part(-L / 2, 58, -m, m, 40, 6, C.yellow, sh(C.yellow, 1.08)); part(58, L / 2, -m, m, 6, 20, C.yellow); part(-L / 2 - .5, 58.5, -m - .5, m + .5, 18, 2.5, C.ink, false); lightsF(L, W, 14); part(48, 56, -m - 4, -m - 1, 20, 8, C.red); }
    else if (t === 'garbage') { wheels([-L * .32, -L * .1, L * .3], W, 10); part(-L / 2, 30, -m, m, 6, 44, C.green); part(-L / 2 + 6, 26, -m + 6, m - 6, 50, 3, sh(C.green, .8)); part(30, L / 2, -m, m, 6, 30, C.white); part(36, L / 2 - 4, -m + 3, m - 3, 22, 13, C.glassD, C.white); part(-L / 2 - 6, -L / 2, -m + 6, m - 6, 10, 26, C.dgrey); lightsF(L, W, 12); }
    else if (t === 'tractor') { part(-L / 2, -6, -m - 2, -m + 12, 0, 30, C.ink, '#3a3f44'); part(-L / 2, -6, m - 12, m + 2, 0, 30, C.ink, '#3a3f44'); wheels([L * .3], W - 10, 9, 8); part(-14, L / 2, -m + 12, m - 12, 12, 16, C.green); part(-40, -4, -m + 10, m - 10, 14, 34, C.glassD, C.green); part(-38, -6, -m + 9, m - 9, 48, 4, C.green, sh(C.green, 1.1)); prism(wp(24, -8)[0], wp(24, -8)[1], 3, v.z + 28, 18, C.dgrey); lightsF(L, W - 20, 18); }
    else if (t === 'digger') { part(-L / 2, 26, -m, -m + 12, 0, 13, C.ink, '#3a3f44'); part(-L / 2, 26, m - 12, m, 0, 13, C.ink, '#3a3f44'); part(-44, 18, -m + 6, m - 6, 13, 22, C.yellow); part(-20, 10, -m + 8, 4, 35, 22, C.glassD, C.yellow); part(-48, -36, -m + 8, m - 8, 35, 14, C.dgrey);
      const ph = v.dig ? Math.sin(v.dig * 6) : 0; const b0 = lp(14, 10, 34), b1 = lp(48, 10, 70 + ph * 10), b2 = lp(70 + ph * 6, 10, 26 - ph * 14);
      line3(b0, b1, sh(C.yellow, .7), 11); line3(b1, b2, sh(C.yellow, .7), 9); line3(b0, b1, C.yellow, 7); line3(b1, b2, C.yellow, 5); const bc = wp(72 + ph * 6, 10); rbox(bc[0], bc[1], v.a, 9, 12, v.z + 14 - ph * 14, 12, C.dgrey); }
    else if (t === 'cart') { wheels([-L * .3, L * .3], W, 8); part(-L / 2, L / 2, -m, m, 5, 13, C.white); part(-22, -4, -m + 6, m - 6, 18, 12, C.teal); const pp = [[-28, -m + 6], [-28, m - 6], [18, -m + 6], [18, m - 6]]; pp.forEach(([u, w]) => line3(lp(u, w, 18), lp(u, w, 46), '#c9ced2', 3)); part(-32, 22, -m + 2, m - 2, 46, 3, C.green); lightsF(L, W, 10); }
    else if (t === 'ice') { wheels([-L * .3, L * .3], W); part(-L / 2, 34, -m, m, 6, 42, C.white); part(-L / 2 - .5, 34.5, -m - .5, m + .5, 6, 12, C.pink, false); part(34, L / 2, -m, m, 6, 20, C.pink); part(34, 46, -m + 3, m - 3, 26, 12, C.glassD, C.white);
      const c0 = lp(-10, 0, 48), c1 = lp(-10, 0, 62); X.beginPath(); X.moveTo(c0[0], c0[1]); X.lineTo(c1[0] - 9, c1[1]); X.lineTo(c1[0] + 9, c1[1]); X.closePath(); X.fillStyle = BR ? C.yellow : '#e8b26a'; X.fill(); ball(...wp(-10, 0), v.z + 66, 11, C.pink); lightsF(L, W, 12); }
    else if (t === 'van') { wheels([-L * .3, L * .3], W); part(-L / 2, 26, -m, m, 6, 46, BR ? C.white : '#f4f1ea'); part(-L / 2 - .5, 26.5, -m - .5, m + .5, 30, 7, C.orange, false); part(26, L / 2, -m, m, 6, 22, C.orange); part(26, 40, -m + 3, m - 3, 28, 14, C.glassD, C.orange); lightsF(L, W, 12); }
    else if (t === 'moto') { part(-30, -14, -4, 4, 0, 16, C.ink); part(14, 30, -4, 4, 0, 16, C.ink); part(-18, 22, -6, 6, 10, 10, C.red); part(-16, 0, -7, 7, 20, 4, C.ink); part(-10, 4, -8, 8, 24, 18, C.blue); ball(...wp(-2, 0), v.z + 50, 8, C.white); line3(lp(16, -12, 28), lp(16, 12, 28), C.dgrey, 3); }
    else if (t === 'plane') { const wcol = C.white; part(-L / 2, L / 2 - 14, -11, 11, 0, 22, wcol); part(L / 2 - 14, L / 2, -8, 8, 4, 14, wcol); part(L / 2 - 26, L / 2 - 12, -10, 10, 14, 8, C.glassD, wcol); part(-14, 22, -m, m, 8, 4, sh(wcol, .95)); part(-L / 2, -L / 2 + 22, -28, 28, 18, 3, wcol); part(-L / 2, -L / 2 + 20, -2, 2, 22, 32, C.red); part(-L / 2 + 2, L / 2 - 30, -11.5, 11.5, 11, 3, C.blue, false);
      prism(...wp(4, -42), 6, v.z + 2, 6, C.dgrey, null, 8); prism(...wp(4, 42), 6, v.z + 2, 6, C.dgrey, null, 8); if (v.z < 3) { line3(lp(30, 0, 0), lp(30, 0, 4), C.ink, 3); } }
    else if (t === 'heli') { line3(lp(-20, -12, 2), lp(30, -12, 2), C.dgrey, 3); line3(lp(-20, 12, 2), lp(30, 12, 2), C.dgrey, 3); part(-60, -16, -4, 4, 22, 10, C.red); part(-62, -52, -1, 1, 22, 22, C.red); part(-16, 34, -18, 18, 6, 26, C.red); part(14, 36, -14, 14, 12, 18, C.glassD, C.red); part(-10, 6, -4, 4, 32, 8, C.dgrey);
      const ra = (v.rot || 0); const c = lp(-2, 0, 42); for (let k = 0; k < 2; k++) { const a = ra + k * Math.PI / 2; const e1 = lp(-2 + Math.cos(a) * 62, Math.sin(a) * 62, 42), e2 = lp(-2 - Math.cos(a) * 62, -Math.sin(a) * 62, 42); line3(e1, e2, 'rgba(40,44,48,.75)', 4); } X.fillStyle = C.ink; X.beginPath(); X.arc(c[0], c[1], 4, 0, TAU); X.fill(); }
    if (v.shine > 0) { const [sx, sy] = lp(0, 0, D.h + 8); for (let k = 0; k < 3; k++) { const a = T * 3 + k * 2.1; star(sx + Math.cos(a) * L * .4, sy + Math.sin(a) * 12, 6 + 3 * Math.sin(T * 8 + k), '#fff7b0'); } }
    CV_ = null;
  }
  function star(x, y, r, col) { X.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, rr = i % 2 ? r * .38 : r; X.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } X.closePath(); X.fillStyle = col; X.fill(); }

  // ---------- buildings ----------
  let glows = []; // lit windows / lamps (re-drawn bright over the night tint)
  function winS(x0, x1, y, z0, z1, cols, rows, seed, litP) {
    const r = rng(seed || 7); const gw = (x1 - x0) / cols, gh = (z1 - z0) / rows;
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const a = x0 + i * gw + gw * .2, b = a + gw * .6, c = z0 + j * gh + gh * .22, d = c + gh * .56; const lit = r() < (litP == null ? .3 : litP);
      const pts = [p3(a, y + .3, c), p3(b, y + .3, c), p3(b, y + .3, d), p3(a, y + .3, d)];
      poly(pts, lit && night > .4 ? C.lit : (lit ? sh(C.lit, 1.12) : C.glass)); if (!lit) poly([p3(a, y + .3, (c + d) / 2), p3(a + (b - a) * .45, y + .3, (c + d) / 2), p3(a + (b - a) * .45, y + .3, d), p3(a, y + .3, d)], sh(C.glass, 1.12));
      if (lit) glows.push(pts);
    }
  }
  function winE(x, y0, y1, z0, z1, cols, rows, seed, litP) {
    const r = rng((seed || 7) * 3 + 1); const gw = (y1 - y0) / cols, gh = (z1 - z0) / rows;
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const a = y0 + i * gw + gw * .2, b = a + gw * .6, c = z0 + j * gh + gh * .22, d = c + gh * .56; const lit = r() < (litP == null ? .3 : litP);
      const pts = [p3(x + .3, b, c), p3(x + .3, a, c), p3(x + .3, a, d), p3(x + .3, b, d)];
      poly(pts, lit && night > .4 ? C.lit : sh(lit ? C.lit : C.glass, lit ? .98 : .82)); if (lit) glows.push(pts);
    }
  }
  function doorS(cx, y, w, h, col) { sq(cx - w / 2, cx + w / 2, y + .4, 0, h, col || sh(C.brown, .9)); }
  function doorE(x, cy, w, h, col) { eq(x + .4, cy - w / 2, cy + w / 2, 0, h, col || sh(C.brown, .75)); }
  function sign(x, y, z, w, txt, bg, fg) { sq(x - w / 2, x + w / 2, y + .5, z, z + 18, bg); wallText(x, y + .6, z + 9, txt, 13, fg || '#fff'); }
  function flag(x, y, z, col) { line3(p3(x, y, z), p3(x, y, z + 46), '#d9dcdf', 2.5); const [fx, fy] = p3(x, y, z + 44); X.beginPath(); X.moveTo(fx, fy); for (let i = 0; i <= 6; i++) X.lineTo(fx + i * 4.5, fy + 2 + Math.sin(T * 5 + i * .9) * 2.2 * i / 6); for (let i = 6; i >= 0; i--) X.lineTo(fx + i * 4.5, fy + 14 + Math.sin(T * 5 + i * .9) * 2.2 * i / 6); X.closePath(); X.fillStyle = col; X.fill(); }
  function tree(x, y, s, kind) {
    s = s || 1;
    if (kind && DPLANT[kind]) return DPLANT[kind](x, y, s);
    if (kind === 'palm') { const sw = Math.sin(T * 1.3 + x) * 2; const b = p3(x, y, 0), t = p3(x + sw, y, 62 * s); X.beginPath(); X.moveTo(b[0] - 3, b[1]); X.quadraticCurveTo(b[0] + 8, (b[1] + t[1]) / 2, t[0], t[1]); X.lineTo(t[0] + 3, t[1]); X.quadraticCurveTo(b[0] + 12, (b[1] + t[1]) / 2, b[0] + 4, b[1]); X.fillStyle = BR ? C.trunk : '#a87a4c'; X.fill();
      for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + .3; X.beginPath(); X.moveTo(t[0], t[1]); X.quadraticCurveTo(t[0] + Math.cos(a) * 18 * s, t[1] + Math.sin(a) * 7 * s - 10, t[0] + Math.cos(a) * 30 * s, t[1] + Math.sin(a) * 12 * s + 4); X.lineWidth = 6 * s; X.strokeStyle = k % 2 ? C.palm : sh(C.palm, .8); X.lineCap = 'round'; X.stroke(); } return; }
    if (kind === 'pine') { prism(x, y, 3 * s, 0, 10 * s, C.trunk, null, 6); cone(x, y, 17 * s, 8 * s, 30 * s, C.pine, 10); cone(x, y, 13 * s, 24 * s, 26 * s, sh(C.pine, 1.08), 10); return; }
    prism(x, y, 3.5 * s, 0, 16 * s, C.trunk, null, 6);
    ball(x - 4 * s, y + 2, 26 * s, 15 * s, C.tree); ball(x + 6 * s, y, 32 * s, 14 * s, sh(C.tree, 1.06)); ball(x, y, 38 * s, 13 * s, C.treeL);
  }
  function shTree(x, y, s, kind) { s = s || 1; if (kind && DSH[kind]) { const [r, h, z] = DSH[kind]; return shRound(x, y, r * s, h * s, z * s); } shRound(x, y, kind === 'palm' ? 12 * s : 13 * s, kind === 'palm' ? 50 * s : 40 * s, 6); }
  // rugcars4-20261108: Sonoran desert plants and rocks for the Relaxtay Arizona rug (drawn like the trees, baked into the ground layer)
  const DSH = { saguaro: [6, 56, 0], paloverde: [16, 30, 8], shrub: [9, 8, 0], barrel: [6, 8, 0], ocotillo: [5, 34, 0], rock: [14, 12, 0], rocks: [18, 10, 0] };
  const DPLANT = {
    saguaro(x, y, s) { const g = C.cactus || '#5e8c56', H = 54 * s, r = 4.6 * s; const arm = (dx, z0, hh) => { const ax = x + dx; prism(x + dx * .45, y, r * .72, z0, r * 1.5, g, null, 8); prism(ax, y, r * .78, z0, hh, g, null, 8); ball(ax, y, z0 + hh, r * .78, sh(g, 1.06)); };
      const r0 = rng(Math.round(x * 7 + y)); prism(x, y, r, 0, H, g, null, 9); for (let z = 6; z < H; z += 7) { const p = p3(x + r * .2, y + r * .98, z); X.fillStyle = sh(g, .78); X.fillRect(p[0] - .6, p[1] - 3, 1.2, 4); } ball(x, y, H, r, sh(g, 1.08));
      if (r0() < .85) arm(-11 * s, H * (.42 + r0() * .12), H * .3); if (r0() < .7) arm(10 * s, H * (.5 + r0() * .12), H * .26); },
    paloverde(x, y, s) { const tr = '#9db35a'; [[-5, -2], [5, 3], [0, 6]].forEach(([dx, dy]) => line3(p3(x, y, 0), p3(x + dx * s, y + dy * s * .4, 22 * s), sh(tr, .85), 2.6 * s)); const lf = '#b7c46b'; ball(x - 7 * s, y + 1, 24 * s, 11 * s, sh(lf, .9)); ball(x + 8 * s, y - 1, 26 * s, 12 * s, lf); ball(x, y + 2, 31 * s, 11 * s, sh(lf, 1.12)); X.fillStyle = 'rgba(240,214,90,.85)'; for (let k = 0; k < 9; k++) { const p = p3(x + Math.cos(k * 2.4) * 12 * s, y + Math.sin(k * 2.4) * 5 * s, 27 * s + (k % 3) * 3); X.fillRect(p[0] - 1, p[1] - 1, 2.4, 2.4); } },
    shrub(x, y, s) { const c = '#97a160'; ball(x - 5 * s, y, 5 * s, 6 * s, sh(c, .88)); ball(x + 5 * s, y + 1, 5 * s, 5.5 * s, c); ball(x, y + 2, 7 * s, 5 * s, sh(c, 1.1)); },
    barrel(x, y, s) { const c = C.cactus || '#5e8c56'; ball(x, y, 6 * s, 7 * s, c); const p = p3(x, y, 12 * s); X.fillStyle = '#f2b830'; X.beginPath(); X.arc(p[0], p[1], 2.6 * s, 0, TAU); X.fill(); ball(x + 9 * s, y + 3, 4 * s, 4.6 * s, sh(c, 1.05)); },
    ocotillo(x, y, s) { for (let k = 0; k < 7; k++) { const a = -1.1 + k * .37; const t = p3(x + Math.sin(a) * 14 * s, y + Math.cos(k) * 3, 36 * s * (.8 + (k % 3) * .1)); line3(p3(x, y, 0), t, '#6d6046', 1.8 * s); X.fillStyle = '#e0533a'; X.beginPath(); X.arc(t[0], t[1], 1.9 * s, 0, TAU); X.fill(); } },
    rock(x, y, s) { const c = C.rock || '#c0693f'; ball(x, y, 8 * s, 11 * s, c); ball(x + 10 * s, y + 4, 5 * s, 7 * s, sh(c, 1.08)); },
    rocks(x, y, s) { const c = C.rock || '#c0693f'; ball(x - 9 * s, y, 7 * s, 9 * s, sh(c, .92)); ball(x + 6 * s, y - 3, 9 * s, 12 * s, c); ball(x + 3 * s, y + 8, 5 * s, 7 * s, sh(c, 1.1)); DPLANT.shrub(x - 18 * s, y + 6, .8 * s); },
  };
  function lamp(x, y) { line3(p3(x, y, 0), p3(x, y, 50), '#7d858c', 3); const p = p3(x, y, 50); X.fillStyle = night > .3 ? '#fff4b8' : '#e9edf0'; X.beginPath(); X.arc(p[0], p[1], 4.5, 0, TAU); X.fill(); if (night > .05) glows.push({ c: p, r: 26 }); }
  // generic building with walls, windows, door and roof
  function bldg(b, o) {
    const { x, y, w, d } = b; const h = o.h || b.h; const wall = o.wall || C.white;
    box(x, y, w, d, 0, h, wall, o.flatTop);
    if (o.base) { sq(x, x + w, y + d + .2, 0, 6, sh(wall, .7)); }
    if (o.wins !== false) { const wr = o.wr || Math.max(1, Math.round((h - 26) / 30)); winS(x + 8, x + w - 8, y + d, 22, h - 6, o.wc || Math.max(1, Math.round(w / 32)), wr, b.seed, o.lit); winE(x + w, y + 8, y + d - 8, 22, h - 6, Math.max(1, Math.round(d / 34)), wr, b.seed, o.lit); }
    if (o.roof === 'gable') { const g = gable(x, y, w, d, h, o.rh || 34, o.rc || C.roofR, 'x'); poly(g.tri, sh(wall, .66)); }
    else if (o.roof === 'gabley') { const g = gable(x, y, w, d, h, o.rh || 34, o.rc || C.roofR, 'y'); poly(g.tri, sh(wall, .9)); }
    else if (o.roof === 'hip') hip(x, y, w, d, h, o.rh || 28, o.rc || C.roofR);
    else { box(x, y, w, 5, h, 6, sh(wall, .95)); box(x, y + d - 5, w, 5, h, 6, sh(wall, .95)); box(x, y, 5, d, h, 6, sh(wall, .95)); box(x + w - 5, y, 5, d, h, 6, sh(wall, .95)); }
  }
  const BUILD = {
    house(b) { const r = rng(b.seed); const walls = [C.cream, C.white, sh(C.yellow, 1.5), sh(C.blue, 1.6), sh(C.pink, 1.4), sh(C.green, 1.6)], roofs = [C.roofR, C.roofB, C.roofG, C.roofO]; const wall = b.wall || walls[Math.floor(r() * walls.length)]; const rc = b.rc || roofs[Math.floor(r() * roofs.length)];
      bldg(b, { wall, roof: b.w > b.d ? 'gable' : 'gabley', rc, wr: 1, wc: Math.max(1, Math.round(b.w / 30)) }); doorS(b.x + b.w * .7, b.y + b.d, 12, 22, sh(rc, .8)); if (b.chim !== false) box(b.x + b.w * .2, b.y + b.d * .3, 9, 9, b.h, 30, C.brick); if (b.act > 0 && r() < 2) { for (let k = 0; k < 3; k++) { const q = (T * .6 + k / 3) % 1; const p = p3(b.x + b.w * .2 + 4 + q * 14, b.y + b.d * .3, b.h + 34 + q * 40); X.fillStyle = 'rgba(240,240,240,' + (1 - q) * .8 + ')'; X.beginPath(); X.arc(p[0], p[1], 5 + q * 7, 0, TAU); X.fill(); } } },
    tower(b) { const r = rng(b.seed); const walls = [C.white, sh(C.blue, 1.55), sh(C.grey, 1.4), C.cream, sh(C.orange, 1.6)]; const wall = b.wall || walls[Math.floor(r() * walls.length)]; bldg(b, { wall, wr: Math.round(b.h / 26), lit: .4 }); if (r() < .5) { box(b.x + b.w * .3, b.y + b.d * .3, b.w * .3, b.d * .3, b.h, 14, sh(wall, .85)); } else { prism(b.x + b.w * .7, b.y + b.d * .35, 9, b.h, 16, '#9fb3c0'); } if (b.act > 0) { const p = p3(b.x + b.w / 2, b.y + b.d / 2, b.h + 30 + Math.sin(b.act * 20) * 3); star(p[0], p[1], 10, C.yellow); } },
    fire(b) { const { x, y, w, d, h } = b; bldg(b, { wall: C.red, h, wins: false }); const o = b.act > 0 ? Math.min(1, b.act * 4) : 0; [0, 1].forEach(k => { const x0 = x + 12 + k * (w - 24) / 2, x1 = x0 + (w - 24) / 2 - 8; sq(x0, x1, y + d + .4, 0, 50, sh(C.ink, 1.3)); sq(x0, x1, y + d + .5, 50 * o, 50, '#dfe3e6'); for (let z = 50 * o + 6; z < 50; z += 8) line3(p3(x0, y + d + .6, z), p3(x1, y + d + .6, z), '#c2c8cc', 1); });
      winE(x + w, y + 8, y + d - 8, 58, h - 6, 2, 1, b.seed); box(x + w - 34, y + 6, 30, 30, h, 34, C.red); sign(x + w / 2, y + d, h - 20, 70, 'FIRE', '#fff', C.red); const on = b.act > 0 && Math.floor(T * 6) % 2; const bp = p3(x + w - 19, y + 21, h + 40); X.fillStyle = on ? '#ff3b30' : sh(C.red, .7); X.beginPath(); X.arc(bp[0], bp[1], 6, 0, TAU); X.fill(); if (on) glows.push({ c: bp, r: 30, col: 'rgba(255,60,40,.5)' }); },
    police(b) { const { x, y, w, d, h } = b; bldg(b, { wall: BR ? C.white : '#e9eef7', h, wr: 2 }); box(x, y + d - 14, w, 14, 0, 18, C.navy); doorS(x + w / 2, y + d, 22, 30, C.navy); sign(x + w / 2, y + d, h - 18, 82, 'POLICE', C.navy); const ph = Math.floor(T * 5) % 2, on = b.act > 0; box(x + w / 2 - 14, y + d / 2 - 6, 12, 12, h, 8, on && ph ? '#ff3b30' : '#a23a33'); box(x + w / 2 + 2, y + d / 2 - 6, 12, 12, h, 8, on && !ph ? '#3b82ff' : '#2e4a8f'); if (on) glows.push({ c: p3(x + w / 2, y + d / 2, h + 10), r: 34, col: ph ? 'rgba(255,60,40,.5)' : 'rgba(60,120,255,.5)' }); },
    hospital(b) { const { x, y, w, d, h } = b; bldg(b, { wall: C.white, h, wr: 3, lit: .45 }); box(x, y + d - 10, w * .45, 10, 0, 24, sh(C.blue, 1.5)); doorS(x + w * .22, y + d, 26, 22, C.glassD); const [cx, cy] = p3(x + w * .72, y + d + .5, h - 22); X.fillStyle = C.red; const pul = b.act > 0 ? 1 + .15 * Math.sin(T * 10) : 1; X.fillRect(cx - 5 * pul, cy - 14 * pul, 10 * pul, 28 * pul); X.fillRect(cx - 14 * pul, cy - 5 * pul, 28 * pul, 10 * pul);
      flat(x + w * .2, y + d * .2, w * .5, d * .55, h + .5, sh(C.grey, 1.3)); ell(x + w * .45, y + d * .47, h + .6, 16, 10, null, C.yellow, 2.5); wallText(x + w * .45, y + d * .47, h + 1, 'H', 14, C.yellow); },
    school(b) { const { x, y, w, d, h } = b; bldg(b, { wall: C.brick, h, wr: 2, roof: 'gable', rc: C.roofG, rh: 26 }); doorS(x + w / 2, y + d, 24, 26, C.white); box(x + w / 2 - 14, y + d / 2 - 14, 28, 28, h + 13, 26, C.white); hip(x + w / 2 - 14, y + d / 2 - 14, 28, 28, h + 39, 18, C.roofG, 3); const sw = b.act > 0 ? Math.sin(T * 12) * 4 : 0; const bp = p3(x + w / 2 + sw * .3, y + d / 2 + 14, h + 30); X.fillStyle = C.yellow; X.beginPath(); X.arc(bp[0], bp[1], 6, 0, TAU); X.fill(); sign(x + w / 2, y + d, h - 18, 70, 'SCHOOL', C.yellow, C.ink); flag(x + w - 10, y + d + 10, 0, C.blue); },
    shop(b) { const { x, y, w, d, h } = b; bldg(b, { wall: b.wall || C.white, h, wins: false }); sq(x + 10, x + w - 10, y + d + .4, 4, h - 26, C.glass); for (let u = x + 10 + 24; u < x + w - 10; u += 24) line3(p3(u, y + d + .5, 4), p3(u, y + d + .5, h - 26), '#d8dde0', 2); const op = b.act > 0 ? Math.min(1, b.act * 5) : 0; sq(x + w / 2 - 14 - 10 * op, x + w / 2 - op * 10, y + d + .6, 4, h - 26, sh(C.glass, .8)); sq(x + w / 2 + op * 10, x + w / 2 + 14 + 10 * op, y + d + .6, 4, h - 26, sh(C.glass, .8));
      sign(x + w / 2, y + d, h - 22, w - 30, b.label || 'MARKET', b.sc || C.green); for (let k = 0; k < 3; k++) { const ax = x + 20 + k * 14, ay = y + d + 18; box(ax, ay, 12, 8, 2, 10, '#b9c1c7'); } if (b.act > 0) { for (let k = 0; k < 3; k++) { const q = (b.act * 2 + k * .3) % 1; const p = p3(x + w / 2 + (k - 1) * 22, y + d + 10, 30 + q * 50); box(x + w / 2 + (k - 1) * 22 - 6, y + d + 6, 12, 8, 30 + q * 50, 14, [C.orange, C.pink, C.lime][k]); } } },
    bakery(b) { const { x, y, w, d, h } = b; bldg(b, { wall: b.wall || C.cream, h, wins: false }); sq(x + 8, x + w - 8, y + d + .4, 4, 34, C.glass); doorS(x + w - 22, y + d, 16, 30, sh(C.pink, .8));
      for (let i = 0; i < 6; i++) { const a = x + 4 + i * (w - 8) / 6, c = a + (w - 8) / 6; poly([p3(a, y + d, 44), p3(c, y + d, 44), p3(c, y + d + 16, 34), p3(a, y + d + 16, 34)], i % 2 ? C.white : (b.aw || C.pink)); }
      const bob = b.act > 0 ? Math.abs(Math.sin(T * 8)) * 10 : 0; const k = b.cake ? 'cake' : 'cone'; const cx = x + w / 2, cy = y + d / 2;
      if (k === 'cone') { const c0 = p3(cx, cy, h + bob), c1 = p3(cx, cy, h + 30 + bob); X.beginPath(); X.moveTo(c0[0], c0[1]); X.lineTo(c1[0] - 13, c1[1]); X.lineTo(c1[0] + 13, c1[1]); X.closePath(); X.fillStyle = BR ? C.yellow : '#e3a95c'; X.fill(); ball(cx, cy, h + 40 + bob, 15, C.pink); ball(cx, cy, h + 56 + bob, 11, BR ? C.white : '#fff1d6'); }
      else { prism(cx, cy, 22, h, 14 + bob * .2, BR ? C.white : '#f7d9a8', null, 14); prism(cx, cy, 15, h + 14 + bob * .2, 12, C.pink, null, 14); ball(cx, cy, h + 32 + bob * .2, 5, C.red); }
      sign(x + w / 2, y + d, h - 20, w - 20, b.label || 'ICE CREAM', b.sc || C.pink); },
    post(b) { const { x, y, w, d, h } = b; bldg(b, { wall: BR ? C.white : '#fbe9b5', h, wr: 1 }); doorS(x + w / 2, y + d, 18, 26, C.blue); sign(x + w / 2, y + d, h - 18, w - 16, 'POST', C.blue); box(x + w + 6, y + d - 14, 12, 12, 0, 28, C.red); if (b.act > 0) for (let k = 0; k < 3; k++) { const q = (b.act * 1.5 + k * .33) % 1; const p = p3(x + w / 2 + Math.sin(q * 6 + k) * 30, y + d / 2, h + 10 + q * 70); X.fillStyle = '#fff'; X.fillRect(p[0] - 9, p[1] - 6, 18, 12); X.strokeStyle = C.blue; X.lineWidth = 1.5; X.strokeRect(p[0] - 9, p[1] - 6, 18, 12); X.beginPath(); X.moveTo(p[0] - 9, p[1] - 6); X.lineTo(p[0], p[1] + 1); X.lineTo(p[0] + 9, p[1] - 6); X.stroke(); } },
    bank(b) { const { x, y, w, d, h } = b; box(x, y, w, d, 0, 8, '#e3e6e8'); box(x + 6, y + 6, w - 12, d - 12, 8, h - 8, BR ? C.white : '#f1ebdc', null); for (let u = x + 18; u < x + w - 10; u += 22) prism(u, y + d - 10, 5, 8, h - 26, '#fbfbf8', null, 8); box(x, y, w, d, h - 18, 10, '#e9e4d6'); poly([p3(x, y + d, h - 8), p3(x + w, y + d, h - 8), p3(x + w / 2, y + d, h + 20)], '#efe9da'); poly([p3(x + w, y + d, h - 8), p3(x + w, y, h - 8), p3(x + w / 2, y, h + 20), p3(x + w / 2, y + d, h + 20)], sh('#efe9da', .8)); wallText(x + w / 2, y + d + .5, h - 13, 'BANK', 12, C.ink);
      if (b.act > 0) for (let k = 0; k < 4; k++) { const q = (b.act * 2 + k * .25) % 1; ball(x + w / 2 + (k - 1.5) * 16, y + d + 10, 20 + Math.sin(q * Math.PI) * 60, 7, C.yellow); } },
    gas(b) { const { x, y, w, d } = b; const h = 58; const cd = d * .5; flat(x, y, w, d + 20, .3, '#cfd3d6'); [[x + 8, y + 8], [x + w - 16, y + 8]].forEach(([a, c]) => box(a, c, 8, 8, 0, h, '#e8ebee'));
      [[x + w * .28, y + d * .78], [x + w * .72, y + d * .78]].forEach(([a, c], i) => { box(a - 9, c - 7, 18, 14, 0, 34, i ? C.blue : C.red); const fill = b.act > 0 ? Math.min(1, b.act * 1.4) : (b.full || 0); sq(a - 6, a + 6, c + 7.4, 10, 28, '#1d2328'); sq(a - 5, a - 5 + 10 * fill, c + 7.5, 18, 25, C.lime); sq(a - 5, a + 5, c + 7.5, 11, 15, '#fff'); box(a - 11, c - 7, 4, 4, 18, 4, C.ink); });
      box(x - 6, y - 6, w + 12, cd + 12, h, 9, C.white, sh(C.red, 1.05)); sq(x - 6, x + w + 6, y + cd + 6.3, h + 1, h + 8, C.yellow); wallText(x + w / 2, y + cd + 6.5, h + 4.5, 'GAS', 9, C.red); box(x + w + 22, y + d - 4, 8, 8, 0, 70, '#e8ebee'); sq(x + w + 12, x + w + 40, y + d + 4.3, 70, 94, C.red); wallText(x + w + 26, y + d + 4.5, 82, 'GAS', 11, '#fff'); },
    wash(b) { const { x, y, w, d, h } = b; box(x, y, w, d, 0, h, BR ? C.white : '#dff2fb'); sq(x + 14, x + w - 14, y + d + .4, 0, h - 16, '#2e3c47'); const sp = b.act > 0 ? T * 9 : 0; for (let k = 0; k < 2; k++) { const cx = x + 26 + k * (w - 52); for (let z = 6; z < h - 22; z += 8) { const p = p3(cx + Math.sin(sp + z * .3) * 4, y + d + 2, z); X.fillStyle = [C.blue, C.pink, C.yellow][Math.floor(z / 8 + sp) % 3]; X.fillRect(p[0] - 7, p[1] - 3, 14, 6); } }
      sign(x + w / 2, y + d, h - 15, w - 20, 'CAR WASH', C.blue); box(x, y, w, d, h, 6, sh(C.blue, 1.3)); if (b.act > 0) for (let k = 0; k < 8; k++) { const q = (b.act * 1.2 + k / 8) % 1; const p = p3(x + 20 + (k * 37) % (w - 30), y + d + 8, 10 + q * 80); X.strokeStyle = 'rgba(80,170,230,.9)'; X.fillStyle = 'rgba(255,255,255,.75)'; X.lineWidth = 1.5; X.beginPath(); X.arc(p[0], p[1], 5 + (k % 3) * 2, 0, TAU); X.fill(); X.stroke(); } },
    garage(b) { const { x, y, w, d, h } = b; bldg(b, { wall: BR ? '#e4e9e9' : '#d7dadd', h, wins: false, roof: 'gable', rc: C.roofG, rh: 22 }); const o = b.act > 0 ? Math.min(1, b.act * 4) * (b.act > .85 ? (1 - b.act) / .15 : 1) : 0; const x0 = x + 14, x1 = x + w - 14; sq(x0, x1, y + d + .4, 0, 46, '#2e3438'); sq(x0, x1, y + d + .5, 46 * o, 46, C.orange); for (let z = 46 * o + 5; z < 46; z += 6) line3(p3(x0, y + d + .6, z), p3(x1, y + d + .6, z), sh(C.orange, .8), 1);
      sign(x + w / 2, y + d, 50, w - 28, 'GARAGE', C.ink); if (b.act > 0) { const p = p3(x + w / 2 + Math.sin(T * 7) * 16, y + d + 4, 60); star(p[0], p[1], 9, C.yellow); } box(x + w + 6, y + d - 20, 14, 10, 0, 8, C.red); },
    park(b) { const { x, y, w, d } = b; flat(x, y, w, d, .2, C.park); for (let u = x + 6; u <= x + w - 6; u += (w - 12) / (b.n || 4)) line3(p3(u, y + 4, .4), p3(u, y + d * .42, .4), '#fff', 2.5); for (let u = x + 6; u <= x + w - 6; u += (w - 12) / (b.n || 4)) line3(p3(u, y + d * .58, .4), p3(u, y + d - 4, .4), '#fff', 2.5); wallText(x + 16, y + d / 2, .5, 'P', 22, '#fff'); },
    terminal(b) { const { x, y, w, d, h } = b; box(x, y, w, d, 0, h, BR ? '#eef2f1' : '#e9eef2'); sq(x + 6, x + w - 6, y + d + .4, 6, h - 8, C.glass); for (let u = x + 26; u < x + w - 6; u += 20) line3(p3(u, y + d + .5, 6), p3(u, y + d + .5, h - 8), '#e8eef2', 2); eq(x + w + .3, y + 6, y + d - 6, 6, h - 8, sh(C.glass, .8)); poly([p3(x - 10, y - 6, h), p3(x + w + 10, y - 6, h), p3(x + w + 10, y + d + 14, h + 4), p3(x - 10, y + d + 14, h + 4)], '#fafcfd'); sq(x - 10, x + w + 10, y + d + 14, h, h + 4, '#cfd8dd'); sign(x + w / 2, y + d + 14, h + 4, 110, 'AIRPORT', C.blue); },
    ctower(b) { const { x, y } = b; prism(x, y, 14, 0, 110, '#eef1f3', null, 12); prism(x, y, 26, 110, 6, '#cfd5d9', null, 12); prism(x, y, 24, 116, 26, C.glassD, '#f3f5f6', 12); prism(x, y, 26, 142, 5, '#dfe4e7', null, 12); const a = T * (b.act > 0 ? 6 : 1.5); const c = p3(x, y, 156); line3(p3(x, y, 147), c, '#8d969c', 3); line3(p3(x - Math.cos(a) * 16, y - Math.sin(a) * 16, 158), p3(x + Math.cos(a) * 16, y + Math.sin(a) * 16, 158), C.red, 5); if (Math.floor(T * 2) % 2) { X.fillStyle = '#ff5a4f'; X.beginPath(); X.arc(c[0], c[1] - 6, 3, 0, TAU); X.fill(); glows.push({ c: [c[0], c[1] - 6], r: 14, col: 'rgba(255,80,60,.6)' }); } },
    hangar(b) { const { x, y, w, d, h } = b; box(x, y, w, d, 0, h * .55, '#d9dfe3'); const n = 10; const xm = x + w / 2; for (let i = 0; i < n; i++) { const a0 = Math.PI * i / n, a1 = Math.PI * (i + 1) / n; const P0 = [x + w / 2 - Math.cos(a0) * w / 2, h * .55 + Math.sin(a0) * h * .45], P1 = [x + w / 2 - Math.cos(a1) * w / 2, h * .55 + Math.sin(a1) * h * .45]; poly([p3(P0[0], y, P0[1]), p3(P1[0], y, P1[1]), p3(P1[0], y + d, P1[1]), p3(P0[0], y + d, P0[1])], sh('#c9d1d6', .85 + .25 * Math.cos(a0 + .3))); }
      poly([...Array(n + 1)].map((_, i) => { const a = Math.PI * i / n; return p3(xm - Math.cos(a) * w / 2, y + d, h * .55 + Math.sin(a) * h * .45); }).concat([p3(x + w, y + d, 0), p3(x, y + d, 0)]), '#e6eaed'); sq(x + 16, x + w - 16, y + d + .5, 0, h * .7, '#3b4650'); },
    villa(b) { const { x, y, w, d, h } = b; bldg(b, { wall: C.white, h, wr: 1, roof: 'hip', rc: BR ? C.teal : '#d9774a', rh: 24, lit: .5 }); box(x + w * .1, y + d, w * .5, 14, 0, 4, '#e9dcc6'); if (b.logo) wallText(x + w * .75, y + d + .5, h - 12, 'Relaxtay', 11, C.teal); },
    pool(b) { const { x, y, w, d } = b; flat(x - 8, y - 8, w + 16, d + 16, .3, BR ? '#e7eeee' : '#f1e6cf'); flat(x, y, w, d, .5, C.pool || (BR ? '#7fc7cf' : '#3fb6ea')); X.save(); X.globalAlpha = .55; for (let k = 0; k < 4; k++) { const ph = T * 1.6 + k * 1.7; const p = p3(x + w * (.2 + .2 * k), y + d * (.35 + .25 * Math.sin(ph * .7)), .6); X.strokeStyle = '#fff'; X.lineWidth = 2; X.beginPath(); X.ellipse(p[0], p[1], 10 + 4 * Math.sin(ph), 4, 0, 0, TAU); X.stroke(); } X.restore();
      if (b.act > 0) for (let k = 0; k < 10; k++) { const a = k / 10 * TAU, q = b.act; const p = p3(x + w / 2 + Math.cos(a) * q * 40, y + d / 2 + Math.sin(a) * q * 26, Math.sin(q * Math.PI) * 30); X.fillStyle = 'rgba(255,255,255,.9)'; X.beginPath(); X.arc(p[0], p[1], 4, 0, TAU); X.fill(); }
      ball(x + w * .7, y + d * .5, 6 + Math.sin(T * 2) * 1.5, 7, C.pink); ball(x + w * .25, y + d * .6, 6 + Math.sin(T * 2 + 1) * 1.5, 6, C.yellow); },
    umbrella(b) { const { x, y } = b; line3(p3(x, y, 0), p3(x, y, 38), '#eee', 2.5); const c = b.col || C.red; const n = 8; for (let i = 0; i < n; i++) { const a0 = i / n * TAU, a1 = (i + 1) / n * TAU; poly([p3(x, y, 44), p3(x + Math.cos(a0) * 24, y + Math.sin(a0) * 24, 32), p3(x + Math.cos(a1) * 24, y + Math.sin(a1) * 24, 32)], i % 2 ? C.white : c); } box(x + 8, y + 10, 26, 10, 0, 3, b.towel || C.blue); },
    lifeguard(b) { const { x, y } = b; [[-10, -10], [10, -10], [-10, 10], [10, 10]].forEach(([a, c]) => line3(p3(x + a, y + c, 0), p3(x + a * .7, y + c * .7, 36), '#eee', 3)); box(x - 14, y - 14, 28, 28, 36, 22, C.red); hip(x - 14, y - 14, 28, 28, 58, 12, C.white, 4); flag(x + 12, y - 12, 70, C.yellow); },
    boat(b) { const { x, y } = b; const bob = Math.sin(T * 1.8 + x) * 2; rbox(x, y, b.a || 0, 34, 12, bob, 10, C.white, sh(C.white, .95)); rbox(x - 4, y, b.a || 0, 12, 8, bob + 10, 10, b.col || C.blue); line3(p3(x + 8, y, bob + 10), p3(x + 8, y, bob + 60), '#ddd', 2); poly([p3(x + 8, y, bob + 58), p3(x + 8, y, bob + 16), p3(x + 34, y, bob + 18)], '#fff'); },
    barn(b) { const { x, y, w, d, h } = b; bldg(b, { wall: BR ? C.dgrey : '#c0392b', h, wins: false, roof: 'gabley', rc: BR ? C.ink : '#5b6066', rh: 38 }); const o = b.act > 0 ? Math.min(1, b.act * 4) * (b.act > .85 ? (1 - b.act) / .15 : 1) : 0; const cx = x + w / 2, dw = w * .26; sq(cx - dw, cx + dw, y + d + .4, 0, h - 8, '#2b2020'); sq(cx - dw - dw * o, cx - dw * o, y + d + .6, 0, h - 8, '#fff'); sq(cx + dw * o, cx + dw + dw * o, y + d + .6, 0, h - 8, '#fff'); sq(cx - dw - dw * o + 4, cx - dw * o - 4, y + d + .7, 4, h - 12, BR ? C.grey : '#c0392b'); sq(cx + dw * o + 4, cx + dw + dw * o - 4, y + d + .7, 4, h - 12, BR ? C.grey : '#c0392b');
      if (b.act > 0) { for (let k = 0; k < 2; k++) { const q = Math.min(1, b.act * 1.4); const ax = cx - 20 + k * 40, ay = y + d + 10 + q * 40; box(ax - 9, ay - 6, 18, 12, 6 + Math.abs(Math.sin(T * 9 + k)) * 6, 12, k ? '#f5f0e6' : C.pink); } } },
    silo(b) { const { x, y } = b; prism(x, y, 24, 0, 120, BR ? C.grey : '#d8dde0', null, 16); for (let z = 20; z < 120; z += 20) prism(x, y, 24.4, z, 2, BR ? C.dgrey : '#b8c0c5', false, 16); ball(x, y, 120, 25, BR ? C.teal : '#c9d0d4'); },
    farmhouse(b) { BUILD.house(Object.assign({}, b, { wall: BR ? C.white : '#fff6e6', rc: BR ? C.teal : '#b5523b' })); },
    windmill(b) { const { x, y } = b; prism(x, y, 18, 0, 90, BR ? C.white : '#f2e8d8', null, 8); cone(x, y, 20, 90, 22, BR ? C.teal : C.roofR, 8); const hub = p3(x + 2, y + 22, 92); const a = T * (b.act > 0 ? 6 : 1.2); for (let k = 0; k < 4; k++) { const q = a + k * Math.PI / 2; const e = [hub[0] + Math.cos(q) * 60, hub[1] + Math.sin(q) * 60]; X.save(); X.translate(hub[0], hub[1]); X.rotate(q); X.fillStyle = '#fff'; X.fillRect(10, -7, 50, 14); X.strokeStyle = sh(C.brown, 1.1); X.lineWidth = 2; X.strokeRect(10, -7, 50, 14); X.restore(); } X.fillStyle = C.ink; X.beginPath(); X.arc(hub[0], hub[1], 5, 0, TAU); X.fill(); },
    fence(b) { const { x, y, w, d } = b; const col = b.col || (BR ? C.white : '#f2f2ee'); const posts = []; const n = Math.round((w + d) * 2 / 24); for (let i = 0; i <= n; i++) { const s = i / n * (w + d) * 2; let px, py; if (s < w) { px = x + s; py = y; } else if (s < w + d) { px = x + w; py = y + s - w; } else if (s < 2 * w + d) { px = x + w - (s - w - d); py = y + d; } else { px = x; py = y + d - (s - 2 * w - d); } posts.push([px, py]); } posts.forEach(([a, c]) => line3(p3(a, c, 0), p3(a, c, 16), col, 2.5)); [10, 15].forEach(z => { X.beginPath(); posts.forEach(([a, c], i) => { const p = p3(a, c, z); i ? X.lineTo(p[0], p[1]) : X.moveTo(p[0], p[1]); }); X.strokeStyle = col; X.lineWidth = 2; X.stroke(); }); },
    crane(b) { const { x, y } = b; const H = 210; for (let z = 0; z < H; z += 18) { box(x - 8, y - 8, 16, 16, z, 17, BR ? C.dgrey : C.yellow); } box(x - 10, y - 10, 20, 20, H, 16, C.white); const a = (b.act > 0 ? b.act * TAU : 0) + Math.sin(T * .25) * .6 - .4; const L = 190; const e = [x + Math.cos(a) * L, y + Math.sin(a) * L], e2 = [x - Math.cos(a) * 60, y - Math.sin(a) * 60]; const A = p3(x, y, H + 14), B = p3(e[0], e[1], H + 14), Cc = p3(e2[0], e2[1], H + 14); line3(Cc, B, sh(BR ? C.dgrey : C.yellow, .75), 9); line3(Cc, B, BR ? C.grey : C.yellow, 5); box(e2[0] - 10, e2[1] - 10, 20, 20, H + 4, 14, C.dgrey); const hk = [x + Math.cos(a) * L * .75, y + Math.sin(a) * L * .75]; const hz = 70 + Math.sin(T * .7) * 40; line3(p3(hk[0], hk[1], H + 14), p3(hk[0], hk[1], hz + 16), '#333', 1.5); box(hk[0] - 14, hk[1] - 10, 28, 20, hz, 14, C.orange); },
    dirt(b) { const { x, y } = b; for (let k = 0; k < 3; k++) cone(x + k * 26 - 26, y + (k % 2) * 14, 34 - k * 4, 0, 26 - k * 3, C.dirt, 12); },
    cones(b) { const { x, y } = b; for (let k = 0; k < (b.n || 4); k++) { const cx = x + k * 26 * Math.cos(b.a || 0), cy = y + k * 26 * Math.sin(b.a || 0); cone(cx, cy, 6, 0, 16, C.orange, 8); prism(cx, cy, 4.2, 6, 3, '#fff', false, 8); } },
    pipes(b) { const { x, y } = b; for (let k = 0; k < 3; k++) { const z = k < 2 ? 0 : 14; const yy = y + (k === 2 ? 7 : k * 14); line3(p3(x, yy, z + 7), p3(x + 70, yy, z + 7), sh(C.blue, .8), 15); line3(p3(x, yy, z + 9), p3(x + 70, yy, z + 9), C.blue, 9); ell(x + 70, yy, z + 7, 6, 7, sh(C.blue, .6)); } },
    blocks(b) { const { x, y } = b; [[0, 0, 0, C.red], [24, 0, 0, C.blue], [12, 0, 18, C.yellow], [0, 22, 0, C.green]].forEach(([a, c, z, col]) => box(x + a, y + c, 22, 18, z, 18, col)); },
    grand(b) { const { x, y, w, d } = b; for (let k = 0; k < 4; k++) box(x, y + k * d / 4, w, d / 4, 0, 40 - k * 9, '#c9ced2'); const cols = [C.red, C.blue, C.yellow, C.green, C.pink, C.orange]; const r = rng(b.seed); for (let k = 0; k < 4; k++) for (let i = 0; i < Math.floor(w / 16); i++) { const jump = b.act > 0 ? Math.abs(Math.sin(T * 10 + i)) * 6 : 0; ball(x + 8 + i * 16, y + k * d / 4 + d / 8, 40 - k * 9 + 6 + jump, 5, cols[Math.floor(r() * 6)]); } box(x - 4, y - 8, w + 8, 8, 0, 72, '#dfe3e6'); box(x - 4, y - 8, w + 8, d + 16, 72, 4, C.red); },
    gantry(b) { const { x, y, w } = b; box(x - 6, y - 6, 12, 12, 0, 80, '#dfe3e6'); box(x - 6, y + w - 6, 12, 12, 0, 80, '#dfe3e6'); box(x - 8, y - 6, 16, w + 12, 80, 18, C.ink); for (let i = 0; i < 5; i++) { const on = b.act > 0 ? b.act * 5 > i : (Math.floor(T * .5) % 4 === 0); const p = p3(x + 8.5, y + 12 + i * (w - 24) / 4, 89); X.fillStyle = on ? (b.act > .8 ? '#3ddc84' : '#ff3b30') : '#552222'; X.beginPath(); X.arc(p[0], p[1], 5, 0, TAU); X.fill(); }
      for (let i = 0; i < 8; i++) for (let j = 0; j < 2; j++) flat(x - 16 + j * 8, y + i * w / 8, 8, w / 8, .4, (i + j) % 2 ? '#fff' : C.ink); },
    pit(b) { const { x, y, w, d, h } = b; box(x, y, w, d, 0, h, C.white); for (let k = 0; k < 3; k++) { const x0 = x + 8 + k * (w - 16) / 3, x1 = x0 + (w - 16) / 3 - 6; sq(x0, x1, y + d + .4, 0, h - 12, '#2e3438'); } box(x, y, w, d, h, 6, C.red); sign(x + w / 2, y + d, h - 10, w - 40, 'PIT', C.ink); },
    tlight(b) { const { x, y } = b; line3(p3(x, y, 0), p3(x, y, 54), '#5a6168', 3); box(x - 5, y - 4, 10, 8, 52, 26, C.ink); const ph = ((T + (b.off || 0)) % 9); const st = ph < 4 ? 2 : ph < 5 ? 1 : 0; ['#ff3b30', '#ffcc00', '#34c759'].forEach((col, i) => { const p = p3(x, y + 4.5, 72 - i * 8); X.fillStyle = st === i ? col : '#333'; X.beginPath(); X.arc(p[0], p[1], 3.2, 0, TAU); X.fill(); if (st === i) glows.push({ c: p, r: 10, col }); }); },
    fountain(b) { const { x, y } = b; prism(x, y, 46, 0, 8, '#cfd5d9', BR ? C.water : '#7fd3f5', 18); prism(x, y, 8, 8, 18, '#dfe4e7', null, 10); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; const q = (T * 1.5 + k * .13) % 1; const p = p3(x + Math.cos(a) * q * 26, y + Math.sin(a) * q * 26, 26 + Math.sin(q * Math.PI) * 18); X.fillStyle = 'rgba(255,255,255,.9)'; X.beginPath(); X.arc(p[0], p[1], 2.6, 0, TAU); X.fill(); } [[1, 0], [0, 1], [-1, 0], [0, -1]].forEach(([a, c], i) => ball(x + a * 34, y + c * 34, 12, 5, [C.red, C.yellow, C.pink, C.purple][i])); },
    bench(b) { const { x, y } = b; box(x, y, 30, 8, 8, 3, C.brown); box(x, y, 30, 3, 11, 10, C.brown); },
    hydrant(b) { const { x, y } = b; prism(x, y, 5, 0, 14, C.red, null, 8); ball(x, y, 16, 5, C.red); },
    animal(b) { const { x, y } = b; const k = b.k; const t = T + x; const bob = Math.abs(Math.sin(t * 2)) * 1.5; if (k === 'cow') { box(x - 14, y - 7, 28, 14, 10 + bob, 14, '#fff'); flat(x - 6, y - 7, 10, 8, 24.2 + bob, C.ink); box(x + 12, y - 5, 10, 10, 18 + bob, 10, '#fff'); [[-10, -5], [8, -5], [-10, 4], [8, 4]].forEach(([a, c]) => box(x + a, y + c, 3, 3, 0, 10, C.ink)); } else if (k === 'sheep') { ball(x, y, 14 + bob, 10, '#f4f1ea'); ball(x + 9, y, 16 + bob, 5, C.ink); } else if (k === 'pig') { ball(x, y, 9 + bob, 9, BR ? C.pink : '#f6a6b8'); ball(x + 8, y, 10 + bob, 5, BR ? C.pink : '#f39cb0'); } else if (k === 'hen') { ball(x, y, 7 + bob * 2, 5, '#fff'); ball(x + 3, y, 12 + bob * 2, 2.5, C.red); } },
    hay(b) { const { x, y } = b; for (let k = 0; k < (b.n || 3); k++) { const cx = x + k * 30; const yy = y; line3(p3(cx - 10, yy, 11), p3(cx + 10, yy, 11), sh(C.field, .8), 22); line3(p3(cx - 10, yy, 12), p3(cx + 10, yy, 12), C.field, 16); ell(cx + 10, yy, 11, 7, 10, sh(C.field, 1.1), sh(C.fieldD, .9), 1.5); } },
    rails(b) { }, // drawn on the ground layer
    xing(b) { const down = b.down || 0; const L = b.len || 52; [[b.x, b.y, 1], [b.x2, b.y2, -1]].forEach(([a, c, dir], k) => { box(a - 4, c - 4, 8, 8, 0, 30, '#e8ebee'); const on = down > .1 && (Math.floor(T * 4) + k) % 2; const p = p3(a, c + 4, 26); X.fillStyle = on ? '#ff3b30' : '#552222'; X.beginPath(); X.arc(p[0], p[1], 3.5, 0, TAU); X.fill(); if (on) glows.push({ c: p, r: 12, col: 'rgba(255,60,40,.6)' }); const ang = (1 - down) * 1.4; const e = p3(a + dir * Math.cos(ang) * L, c, 22 + Math.sin(ang) * L), s0 = p3(a, c, 22); X.lineCap = 'butt'; X.lineWidth = 5; X.strokeStyle = C.red; X.setLineDash([7, 7]); X.beginPath(); X.moveTo(s0[0], s0[1]); X.lineTo(e[0], e[1]); X.stroke(); X.strokeStyle = '#fff'; X.lineDashOffset = 7; X.beginPath(); X.moveTo(s0[0], s0[1]); X.lineTo(e[0], e[1]); X.stroke(); X.setLineDash([]); X.lineDashOffset = 0; }); },
    frame(b) { const { x, y, w, d } = b; const fl = b.fl || 2; const fh = 34; for (let f = 0; f < fl; f++) { const z = f * fh; [[x + 4, y + 4], [x + w - 12, y + 4], [x + 4, y + d - 12], [x + w - 12, y + d - 12], [x + w / 2 - 4, y + d - 12]].forEach(([a, c]) => box(a, c, 8, 8, z, fh - 6, '#c3c8cc')); box(x, y, w, d, z + fh - 6, 6, '#d9dcdf'); if (f < fl - 1 || fl > 3) winS(x + 10, x + w - 10, y + d, z + 4, z + fh - 8, 3, 1, b.seed + f, 0); }
      const up = b.act > 0 ? Math.min(1, b.act * 1.6) : 1; if (b.act > 0) box(x + 6, y + 6, w - 12, d - 12, fl * fh + 40 * (1 - up), 6, BR ? C.teal : C.orange); for (let z = 0; z < fl * fh; z += 12) { line3(p3(x - 6, y + d + 6, z), p3(x + w + 6, y + d + 6, z), BR ? C.dgrey : C.yellow, 1.5); } [x - 6, x + w / 2, x + w + 6].forEach(a => line3(p3(a, y + d + 6, 0), p3(a, y + d + 6, fl * fh), BR ? C.dgrey : C.yellow, 2)); },
    office(b) { const { x, y, w, d, h } = b; box(x, y, w, d, 0, 6, '#888'); box(x, y, w, d, 6, h - 6, BR ? C.white : C.yellow); winS(x + 8, x + w - 8, y + d, 16, h - 6, 2, 1, b.seed, .5); doorS(x + w - 16, y + d, 12, h - 10, C.dgrey); box(x - 2, y - 2, w + 4, d + 4, h, 4, '#e9ebed'); sign(x + w / 2, y + d, h - 8, 60, 'SITE', C.ink); },
    tyres(b) { const { x, y } = b; for (let k = 0; k < (b.n || 3); k++) for (let z = 0; z < 3; z++) prism(x + k * 22, y, 10, z * 7, 7, k % 2 ? C.ink : '#2b2f33', z === 2 ? '#111' : null, 12); },
    stop(b) { const { x, y } = b; line3(p3(x, y, 0), p3(x, y, 40), '#7d858c', 2.5); box(x - 2, y - 8, 4, 16, 40, 14, C.blue); box(x + 6, y - 16, 30, 6, 0, 30, sh(C.glass, .9)); box(x + 4, y - 18, 34, 22, 30, 3, '#dfe4e7'); },
  };
  // shadow height per building type (for the shadow pass); 0 = no shadow
  const SHH = { gas: 60, wash: 0, frame: 0, office: 40, tyres: 0, stop: 0, park: 0, pool: 0, fence: 0, tlight: 0, cones: 0, dirt: 0, rails: 0, xing: 0, umbrella: 0, bench: 0, hydrant: 0, animal: 0, hay: 0, boat: 0, gantry: 0, blocks: 0, pipes: 0, fountain: 0 };
  const SHC = { // rugcars3 custom shadows
    rvilla: b => { const h = b.h || 46, h1 = Math.round(h * .6), pw = Math.round(b.w * .3), w1 = b.w - pw - 6; shBox(b.x, b.y, w1, b.d, h1 + 4, 0); shBox(b.x + w1 * .3, b.y, w1 * .7, b.d * .66, h + 4, 0); },
    club: b => { shBox(b.x - 14, b.y - 8, b.w + 28, b.d + 33, 8, (b.h || 58) * .55); shBox(b.x, b.y, b.w, b.d, (b.h || 58) + 8, 0); },
    cartport: b => shBox(b.x - 6, b.y - 6, b.w + 12, b.d + 12, 6, 40),
    rgate: b => { shBox(b.x - 11, b.y - 11, 22, 22, 78, 0); shBox(b.x + b.w - 11, b.y - 11, 22, 22, 78, 0); shBox(b.x + 11, b.y - 7, b.w - 22, 14, 22, 52); },
    rsign: b => shBox(b.x, b.y, b.w, b.d, b.h || 56, 0), lounger: () => { }, rpalmc: b => { shRound(b.x - 16, b.y - 6, 12, 55, 6); shRound(b.x + 18, b.y + 8, 11, 48, 6); },
  };
  function bShadow(b) {
    const t = b.t; if (SHC[t]) return SHC[t](b); if (SHH[t] === 0) { if (t === 'umbrella') shRound(b.x, b.y, 22, 6, 34); else if (t === 'tlight') shRound(b.x, b.y, 4, 70, 0); else if (t === 'boat') shRound(b.x, b.y, 22, 4, 0); return; }
    if (t === 'ctower') return shRound(b.x, b.y, 22, 150, 0);
    if (t === 'silo') return shRound(b.x, b.y, 24, 140, 0);
    if (t === 'windmill') return shRound(b.x, b.y, 18, 105, 0);
    if (t === 'crane') { shRound(b.x, b.y, 9, 220, 0); return; }
    if (t === 'frame') return shBox(b.x, b.y, b.w, b.d, (b.fl || 2) * 34, 0);
    if (t === 'lifeguard') return shBox(b.x - 14, b.y - 14, 28, 28, 70, 0);
    const extra = (t === 'house' || t === 'school' || t === 'garage' || t === 'barn' || t === 'farmhouse' || t === 'villa') ? 26 : 6;
    if (b.w) shBox(b.x, b.y, b.w, b.d, (SHH[t] || b.h || 40) + extra, 0);
  }

  // ---------- geometry helpers ----------
  function seg8(pts, ax, ay, bx, by) { const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / 8)); for (let i = 0; i < n; i++) pts.push([ax + (bx - ax) * i / n, ay + (by - ay) * i / n]); }
  function rrectPts(x, y, w, h, r) {
    const pts = []; const arc = (cx, cy, a0, a1) => { const n = Math.max(2, Math.ceil(Math.abs(a1 - a0) * r / 8)); for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * i / n; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } };
    seg8(pts, x + r, y, x + w - r, y); arc(x + w - r, y + r, -Math.PI / 2, 0); seg8(pts, x + w, y + r, x + w, y + h - r); arc(x + w - r, y + h - r, 0, Math.PI / 2);
    seg8(pts, x + w - r, y + h, x + r, y + h); arc(x + r, y + h - r, Math.PI / 2, Math.PI); seg8(pts, x, y + h - r, x, y + r); arc(x + r, y + r, Math.PI, Math.PI * 1.5); return pts;
  }
  function linePts(list) { const pts = []; for (let k = 0; k < list.length - 1; k++) seg8(pts, list[k][0], list[k][1], list[k + 1][0], list[k + 1][1]); pts.push(list[list.length - 1].slice()); return pts; }
  function circlePts(cx, cy, r) { const pts = []; const n = Math.ceil(TAU * r / 8); for (let i = 0; i < n; i++) { const a = i / n * TAU; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return pts; }
  function roundPath(list, r) {
    const out = [list[0]];
    for (let i = 1; i < list.length - 1; i++) { const [px, py] = list[i - 1], [cx, cy] = list[i], [nx, ny] = list[i + 1]; const d1 = Math.hypot(cx - px, cy - py), d2 = Math.hypot(nx - cx, ny - cy); const rr = Math.min(r, d1 / 2, d2 / 2); const ax = cx + (px - cx) / d1 * rr, ay = cy + (py - cy) / d1 * rr, bx = cx + (nx - cx) / d2 * rr, by = cy + (ny - cy) / d2 * rr; out.push([ax, ay]); for (let k = 1; k < 8; k++) { const t = k / 8, u = 1 - t; out.push([u * u * ax + 2 * u * t * cx + t * t * bx, u * u * ay + 2 * u * t * cy + t * t * by]); } out.push([bx, by]); }
    out.push(list[list.length - 1]); return linePts(out);
  }
  function smoothLoop(cp) { const pts = []; const n = cp.length; for (let i = 0; i < n; i++) { const p0 = cp[(i - 1 + n) % n], p1 = cp[i], p2 = cp[(i + 1) % n], p3_ = cp[(i + 2) % n]; const L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]); const m = Math.max(4, Math.ceil(L / 8)); for (let k = 0; k < m; k++) { const t = k / m, t2 = t * t, t3 = t2 * t; pts.push([0, 1].map(j => .5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3_[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3_[j]) * t3))); } } return pts; }
  // rugcars4: an open Catmull-Rom curve through the control points (freestyle winding roads)
  function smoothLine(cp) { const pts = []; const n = cp.length; for (let i = 0; i < n - 1; i++) { const p0 = cp[Math.max(0, i - 1)], p1 = cp[i], p2 = cp[i + 1], p3_ = cp[Math.min(n - 1, i + 2)]; const L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]); const m = Math.max(4, Math.ceil(L / 8)); for (let k = 0; k < m; k++) { const t = k / m, t2 = t * t, t3 = t2 * t; pts.push([0, 1].map(j => .5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3_[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3_[j]) * t3))); } } pts.push(cp[n - 1].slice()); return pts; }
  // building helpers for the layouts: door on the south (s) or east (e) side -> a parking spot in front of it
  const B = (t, x, y, w, d, h, o) => Object.assign({ t, x, y, w, d, h }, o || {});
  const St = (t, x, y, w, d, h, o) => { const b = B(t, x, y, w, d, h, o); b.st = 1; const side = (o && o.door) || 's'; if (!b.spot) b.spot = side === 'e' ? [x + w + 46, y + d / 2, Math.PI] : [x + w / 2, y + d + 48, -Math.PI / 2]; return b; };
  const D = (t, x, y, o) => Object.assign({ t, x, y }, o || {});
  // ---------- the rugs ----------
  const LAYOUTS = [
    { id: 'town', name: 'Town', start: ['car', 'police'], roads: [
      { pts: rrectPts(80, 80, 840, 840, 110), closed: true, w: 80 }, { pts: linePts([[500, 80], [500, 920]]), w: 80 }, { pts: linePts([[80, 500], [920, 500]]), w: 80 }],
      zebra: [[500, 418, 0], [500, 582, 0], [418, 500, 1], [582, 500, 1]],
      items: [St('fire', 140, 278, 150, 116, 76, { spot: [215, 446, -Math.PI / 2] }), St('police', 316, 296, 126, 98, 64, { spot: [379, 446, -Math.PI / 2] }), St('school', 560, 282, 170, 112, 58, { spot: [645, 446, -Math.PI / 2] }), St('bakery', 756, 308, 106, 86, 50, { spot: [809, 446, -Math.PI / 2] }),
        St('gas', 152, 712, 130, 76, 54, { spot: [217, 846, -Math.PI / 2] }), St('wash', 316, 698, 126, 104, 62, { spot: [379, 850, -Math.PI / 2] }), St('hospital', 556, 676, 176, 130, 92, { spot: [644, 852, -Math.PI / 2] }), St('garage', 760, 718, 104, 86, 50, { spot: [812, 852, -Math.PI / 2] }),
        B('house', 150, 140, 96, 70, 44, { seed: 3 }), B('house', 290, 150, 84, 64, 40, { seed: 8 }), B('house', 580, 140, 90, 70, 44, { seed: 11 }), B('house', 726, 150, 120, 66, 42, { seed: 4 }),
        B('house', 160, 562, 92, 70, 42, { seed: 21 }), B('house', 316, 572, 104, 64, 44, { seed: 15 }), B('house', 574, 560, 96, 66, 40, { seed: 31 }), B('house', 742, 566, 110, 64, 42, { seed: 17 }),
        D('tlight', 448, 448, { off: 0 }), D('tlight', 552, 448, { off: 4.5 }), D('tlight', 448, 552, { off: 4.5 }), D('tlight', 552, 552, { off: 0 }), D('lamp', 110, 110), D('lamp', 890, 110), D('hydrant', 300, 432), D('bench', 680, 440), D('stop', 470, 640), D('lamp', 110, 890), D('lamp', 890, 890)],
      trees: 26, seed: 5 },
    { id: 'beach', name: 'Beach Resort', start: ['ice', 'cart'], ground: 'beach', roads: [
      { pts: rrectPts(70, 440, 860, 480, 110), closed: true, w: 80 }, { pts: linePts([[500, 440], [500, 352]]), w: 70 }],
      lots: [[396, 300, 208, 80]],
      items: [St('villa', 142, 520, 140, 92, 48, { logo: 1, seed: 2, spot: [212, 664, -Math.PI / 2] }), St('villa', 314, 528, 128, 84, 44, { seed: 6, spot: [378, 664, -Math.PI / 2] }), St('pool', 170, 712, 250, 96, 0, { spot: [295, 852, -Math.PI / 2] }),
        St('tower', 560, 518, 140, 108, 118, { wall: C.white, seed: 9, spot: [630, 672, -Math.PI / 2], label: 'HOTEL' }), St('bakery', 748, 540, 110, 84, 48, { aw: C.blue, spot: [803, 668, -Math.PI / 2] }),
        St('gas', 566, 740, 126, 70, 54, { spot: [629, 856, -Math.PI / 2] }), St('wash', 744, 726, 118, 100, 60, { spot: [803, 866, -Math.PI / 2] }), St('park', 400, 304, 200, 72, 0, { n: 5, spot: [500, 340, -Math.PI / 2] }),
        D('lifeguard', 170, 300), D('umbrella', 270, 330, { col: C.red, towel: C.yellow }), D('umbrella', 650, 320, { col: C.blue, towel: C.pink }), D('umbrella', 760, 344, { col: C.yellow, towel: C.green }), D('umbrella', 880, 310, { col: C.pink, towel: C.blue }),
        D('boat', 300, 150, { col: C.red }), D('boat', 720, 90, { col: C.yellow, a: .3 }), D('boat', 520, 200, { col: C.green, a: -.2 }), D('lamp', 100, 470), D('lamp', 900, 470), D('bench', 620, 410)],
      trees: 14, treeKind: 'palm', seed: 9 },
    { id: 'airport', name: 'Airport', start: ['plane', 'heli'], roads: [
      { pts: linePts([[40, 150], [960, 150]]), w: 112, runway: true }, { pts: roundPath([[140, 150], [140, 270], [860, 270], [860, 150]], 60), w: 56, taxi: true },
      { pts: rrectPts(70, 540, 860, 380, 100), closed: true, w: 80 }, { pts: linePts([[500, 540], [500, 440]]), w: 70 }],
      lots: [[150, 640, 300, 120]], heli: [770, 455],
      items: [St('terminal', 330, 318, 340, 84, 58, { spot: [400, 474, -Math.PI / 2] }), D('ctower', 214, 420), St('hangar', 720, 312, 170, 96, 74, { spot: [805, 470, -Math.PI / 2] }),
        St('park', 156, 646, 288, 108, 0, { n: 7, spot: [300, 700, -Math.PI / 2] }), St('gas', 520, 660, 126, 70, 54, { spot: [583, 790, -Math.PI / 2] }), St('garage', 720, 652, 120, 90, 50, { spot: [780, 800, -Math.PI / 2] }),
        D('lamp', 120, 580), D('lamp', 880, 580), D('cones', 600, 470, { n: 3 })],
      trees: 16, seed: 13 },
    { id: 'farm', name: 'Farm', start: ['tractor'], ground: 'farm', roads: [
      { pts: smoothLoop([[170, 180], [500, 120], [830, 180], [880, 450], [800, 720], [500, 760], [200, 720], [120, 450]]), closed: true, w: 64, dirt: true },
      { pts: linePts([[124, 450], [340, 450]]), w: 56, dirt: true }, { pts: linePts([[500, 760], [500, 990]]), w: 64 }],
      rail: { y: 905 }, fields: [[560, 230, 180, 120, 0], [560, 380, 180, 90, 1], [200, 540, 140, 120, 2]],
      items: [St('barn', 360, 360, 150, 116, 64, { spot: [435, 524, -Math.PI / 2] }), D('silo', 554, 470), D('silo', 610, 490), St('farmhouse', 196, 226, 120, 80, 46, { t: 'farmhouse', seed: 5, spot: [256, 352, -Math.PI / 2] }), St('windmill', 800, 520, 0, 0, 0, { spot: [800, 590, -Math.PI / 2], t: 'windmill' }),
        St('gas', 640, 600, 110, 60, 54, { spot: [695, 700, -Math.PI / 2] }), D('fence', 210, 410, { w: 120, d: 0 }), D('animal', 380, 600, { k: 'cow' }), D('animal', 440, 640, { k: 'sheep' }), D('animal', 330, 660, { k: 'sheep' }), D('animal', 470, 590, { k: 'pig' }), D('animal', 290, 610, { k: 'hen' }), D('animal', 300, 625, { k: 'hen' }),
        D('fence', 270, 570, { w: 240, d: 110 }), D('hay', 560, 640, { n: 2 }), D('xing', 452, 878, { x2: 548, y2: 932 })],
      trees: 18, seed: 23 },
    { id: 'race', name: 'Race track', start: ['car', 'moto'], roads: [
      { pts: rrectPts(110, 150, 780, 640, 250), closed: true, w: 126, track: true }],
      items: [St('pit', 340, 560, 320, 70, 44, { spot: [500, 680, -Math.PI / 2] }), B('grand', 330, 300, 340, 90, 40, { seed: 4 }), D('gantry', 500, 727, { w: 126 }), D('tyres', 300, 236), D('tyres', 650, 236), D('tyres', 260, 780, { n: 2 }), D('tyres', 700, 780, { n: 2 }), D('lamp', 270, 470), D('lamp', 730, 470)],
      flags: [[350, 470], [650, 470], [430, 470], [570, 470]], trees: 22, seed: 31 },
    { id: 'city', name: 'City', start: ['taxi', 'bus'], ground: 'city', roads: [
      { pts: rrectPts(60, 60, 880, 880, 100), closed: true, w: 80 }, { pts: circlePts(500, 500, 86), closed: true, w: 64, round: true },
      { pts: linePts([[500, 60], [500, 414]]), w: 80 }, { pts: linePts([[500, 586], [500, 940]]), w: 80 }, { pts: linePts([[60, 500], [414, 500]]), w: 80 }, { pts: linePts([[586, 500], [940, 500]]), w: 80 }],
      zebra: [[500, 160, 0], [840, 500, 1], [160, 500, 1], [500, 840, 0]], lots: [[560, 126, 300, 130]], fountain: [500, 500],
      items: [B('tower', 126, 120, 110, 110, 150, { seed: 2 }), B('tower', 260, 126, 160, 96, 104, { seed: 7 }), St('tower', 130, 290, 150, 112, 128, { seed: 12, spot: [205, 448, -Math.PI / 2] }), St('post', 312, 312, 128, 86, 52, { spot: [376, 448, -Math.PI / 2] }),
        St('shop', 560, 290, 300, 106, 58, { spot: [710, 448, -Math.PI / 2] }), St('park', 566, 132, 288, 118, 0, { n: 7, spot: [710, 190, -Math.PI / 2] }),
        B('tower', 130, 560, 150, 110, 140, { seed: 22 }), St('bank', 300, 560, 140, 110, 70, { door: 'e', spot: [300 + 70, 728, -Math.PI / 2] }), St('police', 130, 728, 150, 104, 66, { spot: [205, 876, -Math.PI / 2] }), St('bakery', 318, 744, 124, 90, 48, { cake: 1, label: 'BAKERY', aw: C.yellow, sc: C.orange, spot: [380, 876, -Math.PI / 2] }),
        B('tower', 566, 560, 120, 120, 150, { seed: 5 }), B('tower', 720, 566, 140, 96, 100, { seed: 41 }), St('tower', 560, 720, 164, 116, 118, { seed: 33, spot: [642, 880, -Math.PI / 2] }), St('wash', 750, 730, 116, 98, 58, { spot: [808, 880, -Math.PI / 2] }),
        D('tlight', 448, 108, { off: 0 }), D('tlight', 892, 448, { off: 4 }), D('tlight', 108, 552, { off: 2 }), D('tlight', 552, 892, { off: 6 }), D('stop', 470, 250), D('stop', 470, 700), D('lamp', 452, 452), D('lamp', 548, 548), D('hydrant', 290, 440)],
      trees: 8, seed: 41 },
    { id: 'build', name: 'Construction', start: ['digger', 'garbage'], ground: 'site', roads: [
      { pts: smoothLoop([[160, 160], [500, 110], [840, 160], [880, 500], [840, 840], [500, 890], [160, 840], [120, 500]]), closed: true, w: 76, dirt: true },
      { pts: linePts([[124, 500], [880, 500]]), w: 70 }],
      items: [B('crane', 330, 330, 0, 0, 0, { st: 1, spot: [330, 440, -Math.PI / 2] }), St('frame', 590, 270, 180, 120, 0, { fl: 2, spot: [680, 452, -Math.PI / 2] }), St('dirt', 300, 680, 0, 0, 0, { spot: [300, 610, Math.PI / 2] }), St('office', 600, 610, 130, 70, 50, { spot: [665, 730, -Math.PI / 2] }), St('frame', 150, 730, 130, 90, 0, { fl: 3, spot: [215, 870, -Math.PI / 2] }),
        D('pipes', 700, 790), D('blocks', 420, 740), D('cones', 210, 450, { n: 6 }), D('cones', 560, 548, { n: 6 }), D('fence', 190, 210, { w: 300, d: 230, col: BR ? C.grey : '#ff9d2f' }), D('dirt', 820, 330), D('blocks', 250, 300), D('lamp', 500, 450), D('stop', 820, 450)],
      trees: 8, seed: 51 },
  ];

  // ---------- rugcars3-20261108: bigger rugs (1900 x 1100) with many more roads, and the Relaxtay Resort rug ----------
  const RD_ = (pts, w, o) => Object.assign({ pts, w }, o || {});
  function rowFill(list, xa, xb, yFn) { const tot = list.reduce((s, q) => s + q[1], 0); const gap = Math.max(10, (xb - xa - tot) / (list.length + 1)); let x = xa + gap; const out = []; list.forEach(q => { const [t, w, d, h, o] = q; out.push([t, x, yFn(d), w, d, h, Object.assign({}, o || {})]); x += w + gap; }); return out; }
  function mkItem([t, x, y, w, d, h, o], spotY) {
    if (t === 'park') return St('park', x, y, w, d, 0, Object.assign({ n: Math.max(3, Math.round(w / 44)), spot: [x + w / 2, y + d / 2, -Math.PI / 2] }, o));
    if (spotY == null || o.noSt) { delete o.noSt; return B(t, x, y, w, d, h, o); }
    return St(t, x, y, w, d, h, Object.assign({ spot: [x + w / 2, spotY, -Math.PI / 2] }, o));
  }
  // a block district: x0/x1 west/east road x, y0/y1 north/south road y, a middle cross (xm, ym) with an optional roundabout; blocks NW, NE, SW, SE get a top row (back to the north road) and a bottom row (doors and parking spots on the south road)
  function district(L, c) {
    const w = c.w || 80, rr = c.rr == null ? 86 : c.rr, h = w / 2, e = rr || 0;
    if (rr) { L.roads.push(RD_(circlePts(c.xm, c.ym, rr), Math.round(w * .8), { closed: true, round: true })); (L.fountains = L.fountains || []).push([c.xm, c.ym, rr - w * .4 - 2]); L.items.push(D(c.mid || 'fountain', c.xm, c.ym)); }
    L.roads.push(RD_(linePts([[c.x0, c.ym], [c.xm - e, c.ym]]), w), RD_(linePts([[c.xm + e, c.ym], [c.x1, c.ym]]), w));
    L.roads.push(RD_(linePts([[c.xm, c.y0], [c.xm, c.ym - e]]), w), RD_(linePts([[c.xm, c.ym + e], [c.xm, c.y1]]), w));
    const bl4 = [[c.x0, c.xm, c.y0, c.ym, 0, 1], [c.xm, c.x1, c.y0, c.ym, 1, 0], [c.x0, c.xm, c.ym, c.y1, 0, 1], [c.xm, c.x1, c.ym, c.y1, 1, 0]];
    (c.blocks || []).forEach((bl, i) => { if (!bl) return; const [xa, xb, ya, yb, pl, pr] = bl4[i]; const pad = rr ? 34 : 0; const ix0 = xa + h + 22 + (pl ? pad : 0), ix1 = xb - h - 22 - (pr ? pad : 0);
      if (bl.top) rowFill(bl.top, ix0, ix1, () => ya + h + 22).forEach(a => L.items.push(mkItem(a, null)));
      if (bl.bot) rowFill(bl.bot, ix0, ix1, d => yb - h - 64 - d).forEach(a => L.items.push(mkItem(a, yb - h - 14))); });
  }
  const LBY = id => LAYOUTS.find(l => l.id === id);
  { // Town: one big ring, the old east side becomes a crossing street, a new east district with a roundabout, shops, a bank and two car parks
    const L = LBY('town'); L.roads[0] = RD_(rrectPts(80, 80, 1740, 840, 110), 80, { closed: true }); L.roads.push(RD_(linePts([[920, 80], [920, 920]]), 80));
    L.items = L.items.filter(b => !(b.t === 'lamp' && b.x > 880));
    district(L, { x0: 920, x1: 1820, y0: 80, y1: 920, ym: 500, xm: 1370, blocks: [
      { top: [['house', 92, 70, 44, { seed: 41 }], ['house', 84, 64, 40, { seed: 43 }], ['house', 92, 70, 44, { seed: 47 }]], bot: [['post', 124, 86, 52], ['bank', 128, 100, 66]] },
      { top: [['park', 262, 110, 0]], bot: [['shop', 262, 106, 58]] },
      { top: [['house', 96, 66, 40, { seed: 53 }], ['house', 88, 64, 42, { seed: 57 }], ['house', 92, 70, 44, { seed: 59 }]], bot: [['bakery', 110, 86, 50, { aw: C.pink, cake: 1 }], ['garage', 120, 90, 50]] },
      { top: [['park', 262, 100, 0]], bot: [['gas', 124, 76, 54], ['wash', 120, 104, 62]] }] });
    L.zebra.push([1100, 500, 1], [1640, 500, 1], [920, 300, 0], [920, 700, 0]);
    L.items.push(D('tlight', 868, 448, { off: 2 }), D('tlight', 972, 552, { off: 6 }), D('lamp', 1120, 110), D('lamp', 1620, 110), D('lamp', 1120, 890), D('lamp', 1620, 890), D('bench', 1500, 440), D('hydrant', 1060, 440));
    L.trees = 44; }
  { // City: twice the blocks, a second roundabout, hotel, fire station, hospital, car parks
    const L = LBY('city'); L.roads[0] = RD_(rrectPts(60, 60, 1780, 880, 100), 80, { closed: true }); L.roads.push(RD_(linePts([[940, 60], [940, 940]]), 80));
    district(L, { x0: 940, x1: 1840, y0: 60, y1: 940, ym: 500, xm: 1390, blocks: [
      { top: [['tower', 110, 100, 150, { seed: 61 }], ['tower', 140, 96, 110, { seed: 63 }]], bot: [['tower', 140, 110, 124, { seed: 65, label: 'HOTEL', wall: C.white }], ['post', 116, 86, 52]] },
      { top: [['park', 262, 110, 0]], bot: [['shop', 262, 106, 58]] },
      { top: [['tower', 120, 110, 140, { seed: 67 }], ['tower', 120, 96, 96, { seed: 69 }]], bot: [['fire', 130, 112, 76], ['hospital', 134, 120, 92]] },
      { top: [['park', 262, 100, 0]], bot: [['gas', 124, 76, 54], ['bakery', 116, 90, 48, { cake: 1, label: 'BAKERY', aw: C.yellow, sc: C.orange }]] }] });
    L.zebra.push([1390, 240, 0], [1390, 760, 0], [1150, 500, 1], [1640, 500, 1]);
    L.items.push(D('tlight', 892, 108, { off: 3 }), D('tlight', 988, 892, { off: 5 }), D('lamp', 1340, 452), D('lamp', 1440, 548), D('stop', 1360, 250), D('hydrant', 1300, 440));
    L.trees = 16; }
  { // Beach Resort: the beach ring runs twice as far, two new streets, a second car park, hotel, ice cream, villas and a pool
    const L = LBY('beach'); L.roads[0] = RD_(rrectPts(70, 440, 1760, 480, 110), 80, { closed: true }); L.roads.push(RD_(linePts([[930, 440], [930, 920]]), 80), RD_(linePts([[1390, 440], [1390, 920]]), 80), RD_(linePts([[1390, 440], [1390, 352]]), 70));
    L.lots.push([1286, 300, 208, 80]);
    L.items.push(St('villa', 994, 520, 132, 90, 46, { seed: 12, spot: [1060, 664, -Math.PI / 2] }), St('villa', 1180, 528, 128, 84, 44, { seed: 14, logo: 1, spot: [1244, 664, -Math.PI / 2] }),
      St('tower', 994, 712, 150, 104, 118, { wall: C.white, seed: 19, label: 'HOTEL', spot: [1069, 862, -Math.PI / 2] }), St('bakery', 1196, 736, 116, 84, 48, { aw: C.pink, spot: [1254, 866, -Math.PI / 2] }),
      St('villa', 1456, 520, 130, 90, 46, { seed: 21, spot: [1521, 664, -Math.PI / 2] }), St('villa', 1634, 528, 126, 84, 44, { seed: 23, spot: [1697, 664, -Math.PI / 2] }), St('pool', 1458, 716, 300, 92, 0, { spot: [1608, 856, -Math.PI / 2] }),
      St('park', 1290, 304, 200, 72, 0, { n: 5, spot: [1390, 340, -Math.PI / 2] }), D('lifeguard', 1620, 300), D('umbrella', 1060, 330, { col: C.green, towel: C.yellow }), D('umbrella', 1180, 312, { col: C.purple, towel: C.pink }), D('umbrella', 1520, 336, { col: C.red, towel: C.blue }), D('umbrella', 1760, 318, { col: C.blue, towel: C.yellow }),
      D('boat', 1100, 150, { col: C.blue, a: .2 }), D('boat', 1500, 100, { col: C.red }), D('boat', 1760, 190, { col: C.yellow, a: -.3 }), D('lamp', 960, 470), D('lamp', 1800, 470), D('lamp', 1420, 470), D('bench', 1700, 410));
    L.trees = 24; }
  { // Airport: a runway twice as long, a second terminal and hangar, a big car park and more roads
    const L = LBY('airport'); L.roads[0] = RD_(linePts([[40, 150], [1860, 150]]), 112, { runway: true }); L.roads[1] = RD_(roundPath([[140, 150], [140, 270], [1760, 270], [1760, 150]], 60), 56, { taxi: true });
    L.roads[2] = RD_(rrectPts(70, 540, 1760, 380, 100), 80, { closed: true }); L.roads.push(RD_(linePts([[930, 540], [930, 920]]), 80), RD_(linePts([[1380, 540], [1380, 920]]), 80), RD_(linePts([[1500, 540], [1500, 440]]), 70));
    L.items.push(St('terminal', 1010, 318, 340, 84, 58, { spot: [1180, 474, -Math.PI / 2] }), St('hangar', 1586, 312, 170, 96, 74, { spot: [1671, 470, -Math.PI / 2] }),
      St('park', 996, 606, 320, 220, 0, { n: 7, spot: [1156, 716, -Math.PI / 2] }), St('hangar', 1450, 704, 160, 100, 70, { spot: [1530, 866, -Math.PI / 2] }), St('wash', 1646, 716, 118, 100, 60, { spot: [1705, 866, -Math.PI / 2] }),
      D('lamp', 960, 580), D('lamp', 1800, 580), D('cones', 1440, 470, { n: 3 }), D('cones', 1600, 640, { n: 4 }));
    L.trees = 30; }
  { // Farm: a second farm loop with a dirt lane through it, a red barn, windmill, animals, a farm shop and a second level crossing
    const L = LBY('farm'); L.roads[2] = RD_(linePts([[500, 760], [500, 1078]]), 64);
    L.roads.push(RD_(linePts([[878, 450], [1066, 450]]), 56, { dirt: true }), RD_(smoothLoop([[1150, 180], [1460, 120], [1770, 190], [1810, 450], [1740, 720], [1460, 770], [1170, 720], [1066, 450]]), 64, { closed: true, dirt: true }),
      RD_(linePts([[1066, 450], [1810, 450]]), 56, { dirt: true }), RD_(linePts([[1460, 770], [1460, 1078]]), 64));
    L.fields.push([1160, 250, 230, 110, 0], [1180, 520, 150, 110, 2]);
    L.items.push(St('barn', 1520, 524, 150, 116, 64, { spot: [1595, 690, -Math.PI / 2] }), St('windmill', 1640, 300, 0, 0, 0, { spot: [1640, 372, -Math.PI / 2], t: 'windmill' }), D('silo', 1712, 560), D('hay', 1470, 300, { n: 2 }),
      D('fence', 1350, 540, { w: 140, d: 120 }), D('animal', 1390, 590, { k: 'cow' }), D('animal', 1440, 630, { k: 'sheep' }), D('animal', 1395, 640, { k: 'pig' }), D('animal', 1460, 580, { k: 'sheep' }), D('animal', 1340, 700, { k: 'hen' }), D('animal', 1356, 712, { k: 'hen' }),
      St('bakery', 1290, 956, 110, 76, 48, { label: 'FARM SHOP', aw: C.green, door: 'e', spot: [1440, 994, Math.PI] }), D('xing', 1412, 878, { x2: 1508, y2: 932 }));
    L.trees = 34; }
  { // Race track: a long track twice the size with a twisty kart track in the middle and a second grandstand
    const L = LBY('race'); L.roads[0] = RD_(rrectPts(110, 150, 1680, 640, 250), 126, { closed: true, track: true });
    L.roads.push(RD_(smoothLoop([[1000, 330], [1250, 276], [1500, 330], [1540, 470], [1390, 548], [1190, 500], [1040, 580], [920, 460]]), 70, { closed: true, track: true, nofinish: true }));
    L.items.push(B('grand', 1060, 636, 420, 70, 36, { seed: 9 }), D('tyres', 1620, 300), D('tyres', 1680, 330, { n: 2 }), D('tyres', 860, 300), D('tyres', 1200, 400), D('lamp', 1600, 470), D('lamp', 880, 600), St('gas', 1592, 566, 110, 64, 54, { spot: [1647, 690, -Math.PI / 2] }));
    L.flags.push([1150, 620], [1280, 620], [1410, 620]); L.trees = 34; }
  { // Construction: the site road runs all the way across, a second dirt loop with a crane, house frames, an office and dirt to dig
    const L = LBY('build'); L.roads[1] = RD_(linePts([[124, 500], [1820, 500]]), 70);
    L.roads.push(RD_(smoothLoop([[1100, 160], [1450, 110], [1780, 170], [1820, 500], [1780, 840], [1450, 890], [1100, 840], [1060, 500]]), 76, { closed: true, dirt: true }),
      RD_(linePts([[868, 300], [1076, 300]]), 60, { dirt: true }), RD_(linePts([[864, 700], [1074, 700]]), 60, { dirt: true }), RD_(linePts([[1450, 110], [1450, 890]]), 64, { dirt: true }));
    L.items.push(B('crane', 1270, 320, 0, 0, 0, { st: 1, spot: [1270, 430, -Math.PI / 2] }), St('frame', 1540, 240, 180, 120, 0, { fl: 3, spot: [1630, 452, -Math.PI / 2] }), St('dirt', 1250, 700, 0, 0, 0, { spot: [1250, 630, Math.PI / 2] }),
      St('office', 1500, 594, 120, 70, 50, { spot: [1560, 714, -Math.PI / 2] }), St('frame', 1636, 600, 110, 86, 0, { fl: 1, spot: [1691, 740, -Math.PI / 2] }),
      D('pipes', 1140, 610), D('blocks', 1340, 790), D('cones', 1300, 448, { n: 6 }), D('cones', 1500, 548, { n: 5 }), D('fence', 1520, 210, { w: 240, d: 190, col: BR ? C.grey : '#ff9d2f' }), D('dirt', 1150, 780), D('lamp', 1440, 450), D('stop', 1720, 450));
    L.trees = 16; }

  { // rugcars3: a bottom avenue along the front of the rug, joined to the ring by short streets
    const av = (id, y, xs, ring, o) => { const L = LBY(id); L.roads.push(RD_(linePts([[150, y], [1750, y]]), 70, o)); xs.forEach(x => L.roads.push(RD_(linePts([[x, ring], [x, y]]), 70, o))); return L; };
    let L = av('town', 1030, [500, 1370], 920); L.items.push(D('lamp', 260, 990), D('lamp', 1000, 990), D('lamp', 1640, 990), D('bench', 760, 990), D('stop', 1150, 994)); L.zebra.push([500, 990, 0], [1370, 990, 0]);
    L = av('city', 1040, [500, 1390], 940); L.items.push(D('lamp', 300, 1000), D('lamp', 960, 1000), D('lamp', 1640, 1000), D('hydrant', 1200, 1000));
    L = av('beach', 1030, [930, 1390], 920); L.items.push(D('lamp', 300, 990), D('lamp', 1640, 990), D('bench', 700, 992));
    L = av('airport', 1030, [500, 1380], 920); L.items.push(D('lamp', 300, 990), D('lamp', 1640, 990), D('cones', 1000, 994, { n: 3 }));
    L = LBY('race'); L.roads.push(RD_(linePts([[150, 1010], [1750, 1010]]), 70), RD_(linePts([[900, 853], [900, 1010]]), 60));
    L.items.push(St('park', 220, 880, 520, 70, 0, { n: 12, spot: [480, 915, -Math.PI / 2] }), St('park', 1060, 880, 520, 70, 0, { n: 12, spot: [1320, 915, -Math.PI / 2] }), D('lamp', 820, 970), D('lamp', 980, 970));
    L = LBY('build'); L.roads.push(RD_(linePts([[150, 1020], [1750, 1020]]), 66, { dirt: true }), RD_(linePts([[500, 890], [500, 1020]]), 60, { dirt: true }), RD_(linePts([[1450, 890], [1450, 1020]]), 60, { dirt: true }));
    L.items.push(D('dirt', 320, 970), D('pipes', 1000, 965), D('cones', 760, 980, { n: 5 }), D('blocks', 1620, 960));
  }

  { // rugcars4-20261108: the Relaxtay rug is now RELAXTAY ARIZONA, a MEGA desert resort (3200 x 1980, three times a big rug) with freestyle winding roads:
    // a long desert highway along the front, a welcome-gate drive up to a roundabout, a scenic loop, S-bend drives to villa cul-de-sacs, a golf course with a cart path,
    // red-rock mesas, saguaros, palo verdes, a dry wash with little bridges and desert mountains along the back. Always in the Relaxtay colours.
    const NAMES = ['Bora Bora', 'Serenity Splash', 'Sip & Swim', 'Golden Sands', 'Desert Oasis', 'Paradise', 'Bella Bella', 'Utopia', 'Sunny Haven', 'Dream & Drift', 'Gem Getaway', 'Float & Fun', 'Glow & Go', 'Breeze & Bliss', 'Desert Willow', 'Cactus Cove', 'Red Rock', 'Saguaro Sky'];
    const L = { id: 'relax', name: 'Relaxtay Arizona', pal: 'relax', desert: 1, big: 1, rw: 3200, rd: 1980, start: ['cart', 'car', 'cart'], ground: 'desert', roads: [], lots: [], items: [], zebra: [], palms: [], fountains: [], keep: [],
      trees: 320, treeKinds: ['saguaro', 'shrub', 'paloverde', 'saguaro', 'shrub', 'rocks', 'barrel', 'ocotillo', 'shrub', 'rock'], seed: 61 };
    const nearPt = (pts, x, y) => { let b = pts[0], bd = 1e18; pts.forEach(p => { const d = (p[0] - x) ** 2 + (p[1] - y) ** 2; if (d < bd) { bd = d; b = p; } }); return b.slice(); };
    const R = (cp, w, o) => { const r = RD_(smoothLine(cp), w, o); L.roads.push(r); return r; };
    const circ = (x, y, r, w, o) => { const q = RD_(circlePts(x, y, r), w, Object.assign({ closed: true, round: true }, o)); L.roads.push(q); return q; };
    // the scenic loop through the middle of the resort
    const loop = RD_(smoothLoop([[640, 1000], [800, 720], [1250, 610], [1800, 600], [2330, 650], [2700, 800], [2830, 1030], [2560, 1210], [2050, 1190], [1600, 1170], [1150, 1215], [790, 1160]]), 76, { closed: true }); L.roads.push(loop);
    // the desert highway (yellow centre line) along the front edge
    const hwy = R([[70, 1858], [520, 1806], [1050, 1866], [1600, 1826], [2150, 1874], [2700, 1814], [3130, 1852]], 84, { hwy: 1 });
    // welcome-gate drive from the highway up to the roundabout
    const RX = 1600, RY = 1450, RR = 84; circ(RX, RY, RR, 66); L.fountains.push([RX, RY, RR - 30]); L.items.push(D('cactusc', RX, RY));
    const gate = R([nearPt(hwy.pts, 1600, 1826), [1586, 1730], [1622, 1620], [RX, RY + RR]], 76);
    // north spoke: roundabout, across the loop, to the clubhouse drop-off circle
    R([[RX, RY - RR], [1578, 1300], [1606, 1170], [1600, 990]], 72); circ(1600, 932, 58, 58, { cul: 1 }); L.fountains.push([1600, 932, 26]); L.items.push(D('cactusc', 1600, 932, { s: .7 }));
    // west S-bend drive to a villa cul-de-sac
    R([[RX - RR, RY], [1370, 1494], [1170, 1408], [940, 1496], [730, 1432], [530, 1470]], 70); circ(462, 1470, 68, 58, { cul: 1 }); L.fountains.push([462, 1470, 36]); L.items.push(D('cactusc', 462, 1470, { s: .8 }));
    // east drive: roundabout to the golf course and back to the loop
    R([[RX + RR, RY], [1830, 1418], [1990, 1330], [2110, 1240], nearPt(loop.pts, 2150, 1196)], 70);
    // golf cart path (narrow, light) winding around the course
    const cartp = RD_(smoothLoop([[2160, 1400], [2380, 1300], [2760, 1290], [3060, 1360], [3090, 1560], [2860, 1680], [2480, 1690], [2220, 1590]]), 46, { closed: true, path: 1 }); L.roads.push(cartp);
    R([[1990, 1330], [2080, 1380], nearPt(cartp.pts, 2170, 1420)], 46, { path: 1 });
    // north-west drive: off the loop, up between the rocks, west along the foot of the mountains to a cul-de-sac
    const nwA = nearPt(loop.pts, 1250, 610); R([nwA, [1180, 470], [1010, 372], [760, 352], [520, 384], [330, 352]], 70); circ(264, 354, 66, 58, { cul: 1 }); L.fountains.push([264, 354, 34]); L.items.push(D('cactusc', 264, 354, { s: .8 }));
    // north-east drive: off the loop, winding east under the mountains to a cul-de-sac
    const neA = nearPt(loop.pts, 2330, 650); R([neA, [2420, 500], [2600, 400], [2830, 376], [3010, 420]], 70); circ(3078, 420, 66, 58, { cul: 1 }); L.fountains.push([3078, 420, 34]); L.items.push(D('cactusc', 3078, 420, { s: .8 }));
    // west drive off the loop, down to the guest casitas
    const wA = nearPt(loop.pts, 700, 880); R([wA, [520, 820], [380, 900], [260, 1010]], 66); circ(206, 1060, 60, 54, { cul: 1 }); L.fountains.push([206, 1060, 28]); L.items.push(D('cactusc', 206, 1060, { s: .7 }));
    // the dry wash (sandy creek bed) running from the mountains to the front; little bridges where roads cross it
    L.wash = smoothLine([[1000, 160], [1070, 300], [940, 470], [1050, 660], [960, 860], [1070, 1060], [990, 1280], [1090, 1520], [1010, 1700], [1080, 1960]]);
    // golf course (fairways, greens, bunkers, a pond) inside the cart path
    L.golf = { fair: [[[2250, 1480], [2440, 1420], [2620, 1450]], [[2700, 1380], [2880, 1420], [2980, 1500]], [[2950, 1600], [2760, 1610], [2560, 1600]]], greens: [[2660, 1452, 46, 30], [3000, 1512, 44, 28], [2520, 1598, 42, 28]], bunkers: [[2620, 1490, 22, 12], [2960, 1548, 20, 11], [2470, 1620, 18, 10], [2840, 1400, 18, 10]], pond: [2810, 1520, 70, 34] };
    L.items.push(D('gflag', 2664, 1446), D('gflag', 3004, 1506), D('gflag', 2524, 1594));
    // centre: clubhouse with the logo, resort pool, golf-cart shelter and the guest car park round the drop-off circle
    L.items.push(St('club', 1446, 744, 232, 90, 58, { spot: [1560, 880, -Math.PI / 2] }), St('pool', 1720, 760, 260, 88, 0, { resort: 1, spot: [1700, 904, Math.PI] }), St('cartport', 1250, 776, 150, 76, 40, { spot: [1325, 906, -Math.PI / 2] }));
    L.items.push(St('park', 1690, 1010, 220, 84, 0, { n: 6, spot: [1800, 1052, -Math.PI / 2] }), St('park', 1290, 1000, 220, 84, 0, { n: 6, spot: [1400, 1042, -Math.PI / 2] }));
    // welcome gate across the gate drive, WELCOME sign and the gas station on the highway
    { const gp = nearPt(gate.pts, 1600, 1700); L.items.push(B('rgate', gp[0] - 64, gp[1], 128, 14, 74, { spot: [gp[0], gp[1] + 60, -Math.PI / 2] })); L.items.push(B('rsign', 1712, 1610, 176, 18, 56, {})); }
    L.items.push(St('gas', 1250, 1664, 134, 76, 54, { spot: [1317, 1794, -Math.PI / 2] }));
    // mountains along the back edge, red-rock mesas and buttes
    { const r = rng(913); let x = 30; let k = 0; while (x < 3000) { const w = Math.min(190 + r() * 210, 3150 - x), d = 70 + r() * 60, h = 70 + r() * 46; L.items.push(B('mtn', x, 34 + r() * 30, w, d, h, { seed: 31 + k * 13, back: 1 })); x += w * (.62 + r() * .2); k++; } }
    // villas: modern desert Relaxtay villas (flat roofs, white walls, teal trim, private pools, firepits) along the drives and round the cul-de-sacs
    let vi = 0; const VW = 150, VD = 86;
    const boxFree = (x0, y0, w, d, pad) => { if (x0 < 40 || y0 < 200 || x0 + w > 3160 || y0 + d > 1760) return false; for (const b of L.items) { const bw = b.w || 30, bd = b.d || 30, bx = b.w ? b.x : b.x - 15, by = b.w ? b.y : b.y - 15; if (x0 < bx + bw + pad && x0 + w + pad > bx && y0 < by + bd + pad && y0 + d + pad > by) return false; }
      for (const rd of L.roads) { const hw = rd.w / 2 + 7; for (let i = 0; i < rd.pts.length; i += 2) { const p = rd.pts[i]; if (p[0] > x0 - hw && p[0] < x0 + w + hw && p[1] > y0 - hw && p[1] < y0 + d + hw) return false; } }
      for (let i = 0; i < L.wash.length; i += 3) { const p = L.wash[i]; if (p[0] > x0 - 50 && p[0] < x0 + w + 50 && p[1] > y0 - 46 && p[1] < y0 + d + 46) return false; }
      if (x0 + w > 2120 && x0 < 3130 && y0 + d > 1250 && y0 < 1730) return false; return true; };
    [[470, 1220, 150, 92, 64], [2930, 900, 170, 110, 78], [2190, 960, 96, 64, 92], [360, 1660, 140, 80, 54], [2410, 230, 120, 70, 60], [1820, 300, 150, 76, 54], [3020, 1100, 90, 60, 84], [100, 520, 110, 70, 62]].forEach(([x, y, w, d, h], i) => { if (boxFree(x - 10, y - 10, w + 20, d + 20, 10) || y < 400) L.items.push(B('mesa', x, y, w, d, h, { seed: 7 + i * 11 })); });
    const villaAt = (x, y, spot) => { if (!boxFree(x - 6, y - 6, VW + 30, VD + 46, 10)) return false; const b = St('rvilla', x, y, VW, VD, 46, { seed: 3 + vi * 7, name: NAMES[vi % NAMES.length], logo: vi === 0 ? 1 : 0, spot }); vi++; L.items.push(b); L.items.push(D('firepit', x + VW + 14, y + VD - 6)); return true; };
    // along a road: every `step`, where the road runs roughly east-west, put a villa on its north side (front and drive facing the road), or the south side
    const along = (rd, step, side) => { const p = rd.pts; let acc = step * .5; for (let i = 1; i < p.length - 1; i++) { acc += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (acc < step) continue; const a = Math.atan2(p[i + 1][1] - p[i - 1][1], p[i + 1][0] - p[i - 1][0]); if (Math.abs(Math.sin(a)) > .42) continue; const hw = rd.w / 2;
        const ok = side < 0 ? villaAt(p[i][0] - VW * .52, p[i][1] - hw - 64 - VD, [p[i][0] + VW * .1, p[i][1] - hw - 14, -Math.PI / 2]) : villaAt(p[i][0] - VW * .52, p[i][1] + hw + 34, [p[i][0], p[i][1] + hw + 14, Math.PI / 2]); if (ok) acc = 0; } };
    const cul = (cx, cy, r) => { [[0, -1], [-1, -.35], [1, -.35], [0, 1]].forEach(([ux, uy]) => { const fx = cx + ux * (r + 60), fy = cy + uy * (r + 60); if (uy < -.5) villaAt(fx - VW / 2, cy - r - 36 - 50 - VD, [cx, cy - r + 10, -Math.PI / 2]); else if (uy > .5) villaAt(fx - VW / 2, cy + r + 40, [cx, cy + r - 10, Math.PI / 2]); else villaAt(ux < 0 ? cx - r - 60 - VW : cx + r + 40, cy - VD - 4, [cx + ux * (r - 10), cy, ux < 0 ? Math.PI : 0]); }); };
    cul(264, 354, 66); cul(3078, 420, 66); cul(462, 1470, 68); cul(206, 1060, 60);
    L.roads.forEach(rd => { if (rd === hwy || rd.path || rd.round) return; along(rd, 200, -1); along(rd, 200, 1); });
    // palms at the gate, the clubhouse and the pool; saguaro clusters at the gate posts
    L.palms.push([1500, 846, 1], [1690, 852, 1], [1990, 858, .95], [1720, 1110, .9], [1420, 1110, .9], [1508, 1716, 1.05], [1700, 1716, 1.05], [1236, 856, .9], [1666, 1650, .9], [1876, 1650, .9]);
    // keep the scatter (cacti, shrubs, rocks) off the golf course, the pond and the car parks
    L.keep.push([2620, 1500, 230], [2880, 1480, 240], [2420, 1560, 150]);
    L.items.forEach(b => { if (b.t === 'rvilla') { const w1 = b.w - Math.round(b.w * .3) - 6; if (b.spot[2] === -Math.PI / 2 && Math.abs(b.spot[0] - (b.x + b.w / 2)) < 60) b.spot[0] = b.x + w1 * .86; } });
    L.items.push(D('lamp', 1528, 1560), D('lamp', 1680, 1560), D('lamp', 1500, 960), D('lamp', 1700, 960), D('bench', 1880, 720), D('bench', 1220, 720));
    LAYOUTS.unshift(L);
  }
  const PFX_LOGO = [new Image(), new Image()];
  PFX_LOGO.forEach((im, i) => { im.onload = () => { bgKey = ''; delete thumbs.relax; thumbsDone = false; if (state.rug) drawRugIcon(); }; im.src = '/play-preview/img/' + (i ? 'logo-white.png' : 'logo.png'); });
  function drawLogo(cx, y, zc, wid, white) { const im = PFX_LOGO[white ? 1 : 0]; const hh = wid * (im.naturalHeight || 120) / (im.naturalWidth || 476); const [sx, sy] = p3(cx, y, zc); X.save(); X.translate(sx, sy); X.transform(1, 0, -ZX / ZY, 1, 0, 0);
    if (im.complete && im.naturalWidth) X.drawImage(im, -wid / 2, -hh / 2, wid, hh); else { X.fillStyle = white ? '#fff' : C.teal; X.font = '400 ' + Math.round(hh * .95) + 'px Gilda,Georgia,serif'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('relaxtay', 0, 0); } X.restore(); }
  Object.assign(BUILD, {
    // modern Relaxtay villa: two white volumes with flat roofs and teal trim, big glass, a private pool and a name wall
    rvilla(b) { const { x, y, w, d } = b; const h = b.h || 46, h1 = Math.round(h * .6), pw = Math.round(w * .3), w1 = w - pw - 6; const wt = C.white, tl = C.teal, roofT = '#e6ecec';
      flat(x - 4, y + d - 2, w + 8, 20, .25, '#e3d6bb');
      flat(x + w1 + 2, y + 2, pw + 2, d + 2, .3, '#f4eee2'); flat(x + w1 + 8, y + 10, pw - 10, d - 30, .5, C.pool || C.water); X.save(); X.globalAlpha = .7; line3(p3(x + w1 + 12, y + 22, .6), p3(x + w1 + pw - 8, y + 22, .6), '#fff', 1.6); line3(p3(x + w1 + 14, y + 40, .6), p3(x + w1 + pw - 10, y + 40, .6), '#fff', 1.6); X.restore();
      box(x + w1 + 9, y + d - 16, 9, 18, 0, 4, wt); box(x + w1 + 22, y + d - 16, 9, 18, 0, 4, wt);
      box(x, y, w1, d, 0, h1, wt, roofT);
      box(x - 2, y - 2, w1 + 4, d + 4, h1 - 1, 5, tl, roofT);
      sq(x + 6, x + w1 * .66, y + d + .4, 3, h1 - 6, C.glassD); for (let u = x + 6 + 18; u < x + w1 * .66 - 4; u += 18) line3(p3(u, y + d + .6, 3), p3(u, y + d + .6, h1 - 6), '#f2f6f6', 1.4);
      doorS(x + w1 * .82, y + d, 16, h1 - 8, tl); eq(x + w1 + .4, y + 10, y + d - 12, 6, h1 - 8, sh(C.glassD, 1.15));
      const ux = x + w1 * .3, uw = w1 * .7, ud = d * .66; box(ux, y, uw, ud, h1 + 4, h - h1 - 2, wt, roofT); box(ux - 2, y - 2, uw + 4, ud + 4, h + 1, 4, tl, roofT);
      sq(ux + uw * .42, ux + uw - 6, y + ud + .4, h1 + 8, h - 4, C.glassD); for (let u = ux + uw * .42 + 16; u < ux + uw - 8; u += 16) line3(p3(u, y + ud + .6, h1 + 8), p3(u, y + ud + .6, h - 4), '#f2f6f6', 1.2);
      if (b.logo) drawLogo(ux + uw * .2, y + ud + .5, h1 + 4 + (h - h1) * .45, uw * .34, false);
      const r = rng(b.seed); if (r() < .6) glows.push([p3(x + 8, y + d + .3, 4), p3(x + w1 * .64, y + d + .3, 4), p3(x + w1 * .64, y + d + .3, h1 - 7), p3(x + 8, y + d + .3, h1 - 7)]); if (r() < .6) glows.push([p3(ux + uw * .44, y + ud + .3, h1 + 9), p3(ux + uw - 7, y + ud + .3, h1 + 9), p3(ux + uw - 7, y + ud + .3, h - 5), p3(ux + uw * .44, y + ud + .3, h - 5)]);
      box(x + 2, y + d + 20, w1 * .52, 5, 0, 13, wt); if (b.name) wallText(x + 2 + w1 * .26, y + d + 25.5, 6.8, b.name.toUpperCase(), 7.2, tl);
      if (b.act > 0) { const p = p3(x + w1 / 2, y + d / 2, h + 26 + Math.sin(b.act * 18) * 3); star(p[0], p[1], 9, '#fff'); } },
    club(b) { const { x, y, w, d } = b; const h = b.h || 58, h1 = Math.round(h * .55); const wt = C.white, tl = C.teal;
      flat(x - 16, y + d, w + 32, 34, .25, '#e3d6bb');
      [x - 10, x + w * .33, x + w * .66, x + w + 4].forEach(px => box(px, y + d + 18, 6, 6, 0, h1, wt));
      box(x, y, w, d, 0, h1, wt); sq(x + 10, x + w - 10, y + d + .4, 3, h1 - 6, C.glassD); for (let u = x + 10 + 22; u < x + w - 12; u += 22) line3(p3(u, y + d + .6, 3), p3(u, y + d + .6, h1 - 6), '#f2f6f6', 1.4);
      doorS(x + w / 2, y + d, 26, h1 - 8, sh(C.glassD, 1.3)); glows.push([p3(x + 12, y + d + .3, 4), p3(x + w - 12, y + d + .3, 4), p3(x + w - 12, y + d + .3, h1 - 7), p3(x + 12, y + d + .3, h1 - 7)]);
      box(x - 14, y - 8, w + 28, d + 33, h1, 8, tl, '#eef3f3'); wallText(x + w / 2, y + d + 25.5, h1 + 4, 'CLUBHOUSE', 8.5, '#fff');
      const ux = x + w * .14, uw = w * .54, ud = d * .62; box(ux, y + 4, uw, ud, h1 + 8, h - h1, wt, '#e6ecec'); box(ux - 2, y + 2, uw + 4, ud + 4, h + 7, 4, tl, '#e6ecec');
      drawLogo(ux + uw / 2, y + 4 + ud + .5, h1 + 8 + (h - h1) * .52, uw * .78, false); prism(x + w * .84, y + d * .4, 9, h1 + 8, 14, '#cfd8d9');
      if (b.act > 0) { const p = p3(x + w / 2, y + d / 2, h + 34 + Math.sin(b.act * 18) * 3); star(p[0], p[1], 10, '#fff'); } },
    cartport(b) { const { x, y, w, d } = b; const h = 40, tl = C.teal; flat(x, y, w, d + 10, .3, '#d9dede'); for (let k = 0; k < 3; k++) { line3(p3(x + (k + 1) * w / 3, y + 4, .5), p3(x + (k + 1) * w / 3, y + d, .5), '#fff', 2); }
      [[x + 2, y + 2], [x + w - 8, y + 2], [x + 2, y + d - 4], [x + w - 8, y + d - 4]].forEach(([a, c]) => box(a, c, 6, 6, 0, h, '#f4f6f6'));
      const keep = CV_; for (let k = 0; k < 3; k++) { const v = { type: 'cart', x: x + w / 6 + k * w / 3, y: y + d / 2 + 4, z: 0, a: -Math.PI / 2, rot: 0, siren: 0, shine: 0 }; drawVehicle(v); } CV_ = keep;
      box(x - 6, y - 6, w + 12, d + 12, h, 6, tl, '#eef3f3'); wallText(x + w / 2, y + d + 6.5, h + 3, 'GOLF CARTS', 7.5, '#fff'); },
    rgate(b) { const { x, y, w } = b; const ph = 74, wt = C.white, tl = C.teal;
      [x, x + w].forEach(px => { box(px - 11, y - 11, 22, 22, 0, ph, wt); box(px - 13, y - 13, 26, 26, ph, 5, tl); const p = p3(px, y, ph + 12); X.fillStyle = night > .3 ? '#fff4c8' : '#f6f9f9'; X.beginPath(); X.arc(p[0], p[1], 5, 0, TAU); X.fill(); glows.push({ c: p, r: 30 }); });
      box(x + 11, y - 7, w - 22, 14, ph - 22, 22, wt, '#e9eeee'); sq(x + 11, x + w - 11, y + 7.4, ph - 22, ph - 18, tl);
      drawLogo(x + w / 2, y + 7.6, ph - 9, (w - 30) * .9, false); },
    rsign(b) { const { x, y, w, d } = b; const h = b.h || 56; box(x - 12, y - 8, w + 24, d + 16, 0, 7, '#d8c9a5', '#e6d9bb'); ball(x - 4, y + d + 2, 12, 9, sh(C.tree, 1.05)); ball(x + w + 4, y + d + 2, 12, 9, sh(C.tree, 1.05));
      box(x, y, w, d, 7, h - 7, C.white, '#e9eeee'); box(x - 2, y - 2, w + 4, d + 4, h, 4, C.teal); drawLogo(x + w / 2, y + d + .5, h * .69, w * .62, false); wallText(x + w / 2, y + d + .5, 13.5, 'WELCOME', 9, '#4b5557');
      if (b.act > 0) for (let k = 0; k < 3; k++) { const p = p3(x + w * (.25 + k * .25), y, h + 18 + Math.sin(b.act * 12 + k) * 6); star(p[0], p[1], 8, '#fff'); } },
    rpalmc(b) { tree(b.x - 16, b.y - 6, 1.05, 'palm'); tree(b.x + 18, b.y + 8, .9, 'palm'); tree(b.x + 2, b.y + 18, .8, 'palm'); },
    lounger(b) { const { x, y } = b; box(x - 5, y - 13, 10, 26, 0, 4, C.white, '#f7f9f9'); box(x - 5, y - 13, 10, 7, 4, 6, C.white, '#f2f5f5'); },
  });
  // rugcars4-20261108: Arizona builders (mountains, mesas, firepits, a saguaro roundabout, golf flags, wash bridges)
  Object.assign(BUILD, {
    mtn(b) { const { x, y, w, d, h } = b; const r = rng(b.seed || 5); const cx = x + w / 2, cy = y + d / 2; const n = 9; const base = []; for (let i = 0; i < n; i++) { const a = Math.PI + i / (n - 1) * Math.PI; const rr = .82 + r() * .3; base.push([cx + Math.cos(a) * w / 2 * rr, cy + Math.sin(a) * d * .9 * rr]); }
      base.push([cx + w * .46, cy + d * .5], [cx - w * .46, cy + d * .5]); const ap = [cx + (r() - .5) * w * .25, cy + d * .05, h]; const pk2 = [cx + (r() > .5 ? 1 : -1) * w * .26, cy + d * .2, h * (.62 + r() * .14)];
      const col = C.rock || '#c0693f', far = sh(col, .86); const faces = [];
      for (let i = 0; i < base.length; i++) { const A = base[i], Bq = base[(i + 1) % base.length]; const mx = (A[0] + Bq[0]) / 2, my = (A[1] + Bq[1]) / 2; const pk = Math.hypot(mx - pk2[0], my - pk2[1]) < Math.hypot(mx - ap[0], my - ap[1]) * .7 ? pk2 : ap; const nx = mx - pk[0], ny = my - pk[1]; const L_ = Math.hypot(nx, ny) || 1; faces.push([my, [p3(A[0], A[1], 0), p3(Bq[0], Bq[1], 0), p3(pk[0], pk[1], pk[2])], lightF(nx / L_, ny / L_)]); }
      faces.sort((p, q) => p[0] - q[0]); faces.forEach(([, pts, f]) => poly(pts, sh(far, f * 1.08), sh(far, f * 1.08), .6));
      for (let k = 0; k < 3; k++) { const z = h * (.25 + k * .2); const t = 1 - z / h; X.globalAlpha = .35; line3(p3(cx - w * .42 * t, cy + d * .4 * t, z), p3(cx + w * .42 * t, cy + d * .4 * t, z), sh(col, .7), 2); X.globalAlpha = 1; } },
    mesa(b) { const { x, y, w, d, h } = b; const r = rng(b.seed || 3); const cx = x + w / 2, cy = y + d / 2, n = 10; const bot = [], top = []; for (let i = 0; i < n; i++) { const a = i / n * TAU; const rr = .84 + r() * .22; bot.push([cx + Math.cos(a) * w / 2 * rr, cy + Math.sin(a) * d / 2 * rr]); const tt = .62 + r() * .12; top.push([cx + Math.cos(a) * w / 2 * rr * tt, cy + Math.sin(a) * d / 2 * rr * tt]); }
      const col = C.rock || '#c0693f'; const sides = [];
      for (let i = 0; i < n; i++) { const A = bot[i], Bq = bot[(i + 1) % n], At = top[i], Bt = top[(i + 1) % n]; const mx = (A[0] + Bq[0]) / 2 - cx, my = (A[1] + Bq[1]) / 2 - cy; const L_ = Math.hypot(mx, my) || 1; sides.push([my, i, lightF(mx / L_, my / L_)]); }
      sides.sort((p, q) => p[0] - q[0]); sides.forEach(([, i, f]) => { const A = bot[i], Bq = bot[(i + 1) % n], At = top[i], Bt = top[(i + 1) % n]; const c = sh(col, f); poly([p3(A[0], A[1], 0), p3(Bq[0], Bq[1], 0), p3(Bt[0], Bt[1], h), p3(At[0], At[1], h)], c, c, .6);
        [.3, .55, .78].forEach((q, k) => { const z = h * q; const lerp = (P, Q) => [P[0] + (Q[0] - P[0]) * q, P[1] + (Q[1] - P[1]) * q]; const a1 = lerp(A, At), b1 = lerp(Bq, Bt); line3(p3(a1[0], a1[1], z), p3(b1[0], b1[1], z), sh(col, k === 1 ? 1.16 : .82), 1.6); }); });
      poly(top.map(p => p3(p[0], p[1], h)), C.rockL || '#d9905f'); const g = top.reduce((s_, p) => [s_[0] + p[0] / n, s_[1] + p[1] / n], [0, 0]); DPLANT.shrub(g[0] - 8, g[1], .8); },
    firepit(b) { const { x, y } = b; prism(x, y, 11, 0, 5, '#b9aa8e', '#7a6f60', 12); prism(x, y, 7.5, 5, .4, '#3b3631', '#3b3631', 10); const fl = 1 + Math.sin(T * 9 + x) * .12; const p = p3(x, y, 6); X.fillStyle = '#f39a2e'; X.beginPath(); X.moveTo(p[0] - 5, p[1]); X.quadraticCurveTo(p[0] - 4, p[1] - 9 * fl, p[0], p[1] - 14 * fl); X.quadraticCurveTo(p[0] + 4, p[1] - 9 * fl, p[0] + 5, p[1]); X.closePath(); X.fill(); X.fillStyle = '#ffd36a'; X.beginPath(); X.moveTo(p[0] - 2.5, p[1]); X.quadraticCurveTo(p[0], p[1] - 9 * fl, p[0] + 2.5, p[1]); X.fill(); glows.push({ c: [p[0], p[1] - 4], r: 26 });
      [[-17, -4], [17, -4], [0, -17]].forEach(([dx, dy]) => box(x + dx - 5, y + dy - 5, 10, 10, 0, 7, '#f7f4ee', '#ffffff')); },
    cactusc(b) { const s_ = b.s || 1; DPLANT.rocks(b.x - 18 * s_, b.y + 8 * s_, .9 * s_); DPLANT.saguaro(b.x + 4 * s_, b.y - 4 * s_, 1.05 * s_); DPLANT.barrel(b.x + 20 * s_, b.y + 12 * s_, 1 * s_); DPLANT.shrub(b.x - 6 * s_, b.y + 22 * s_, .9 * s_); },
    gflag(b) { const p = p3(b.x, b.y, 0); X.fillStyle = '#1e2a2c'; X.beginPath(); X.ellipse(p[0], p[1], 3.4, 2, 0, 0, TAU); X.fill(); flag(b.x, b.y, 0, C.teal); },
    bridge(b) { const { x, y, a } = b; const hw = b.w / 2 + 10, c = Math.cos(a), s_ = Math.sin(a); [-1, 1].forEach(k => { const ox = -s_ * hw * k, oy = c * hw * k; rbox(x + ox, y + oy, a, 52, 3.5, 0, 9, '#efe6d6', '#fbf8f2'); [-48, 0, 48].forEach(u => box(x + ox + c * u - 4, y + oy + s_ * u - 4, 8, 8, 0, 12, '#e3d7c2', '#f7f2ea')); }); },
  });
  Object.assign(SHC, { mtn: () => { }, mesa: b => shadowPoly([[b.x + b.w * .2, b.y + b.d * .2], [b.x + b.w * .8, b.y + b.d * .2], [b.x + b.w * .8, b.y + b.d * .8], [b.x + b.w * .2, b.y + b.d * .8]], b.h * .9, 0), firepit: () => { }, cactusc: b => shRound(b.x, b.y, 8, 50 * (b.s || 1), 0), gflag: () => { }, bridge: () => { } });
  // the shared traffic light, lamp, stop ... draw functions live in BUILD (lamp is special)
  BUILD.lamp = b => lamp(b.x, b.y);
  // ---------- decorations scattered away from roads and buildings ----------
  function distToRoads(L, x, y) { let m = 1e9; L.roads.forEach(r => { const pts = r.pts; for (let i = 0; i < pts.length; i += 2) { const d = Math.hypot(pts[i][0] - x, pts[i][1] - y) - r.w / 2; if (d < m) m = d; } }); return m; }
  function freeAt(L, x, y, pad) {
    if (distToRoads(L, x, y) < pad + 14) return false;
    for (const b of L.items) { const w = b.w || 40, d = b.d || 40, x0 = b.w ? b.x : b.x - 20, y0 = b.w ? b.y : b.y - 20; if (x > x0 - pad && x < x0 + w + pad && y > y0 - pad && y < y0 + d + pad + (b.st ? 60 : 0)) return false; }
    if (L.ground === 'beach' && y < 400) return false; if (L.rail && Math.abs(y - L.rail.y) < 40) return false;
    for (const q of (L.lots || [])) if (x > q[0] - pad && x < q[0] + q[2] + pad && y > q[1] - pad && y < q[1] + q[3] + pad) return false;
    for (const q of (L.fields || [])) if (x > q[0] - pad && x < q[0] + q[2] + pad && y > q[1] - pad && y < q[1] + q[3] + pad) return false;
    if (L.heli && Math.hypot(x - L.heli[0], y - L.heli[1]) < 70) return false;
    if (L.wash) { for (let i = 0; i < L.wash.length; i += 2) { const p = L.wash[i]; if (Math.abs(p[0] - x) < 46 && Math.abs(p[1] - y) < 46) return false; } }
    for (const q of (L.keep || [])) if (Math.hypot(x - q[0], y - q[1]) < q[2]) return false;
    if (L.runwayKeep !== false && L.roads.some(r => r.runway) && y < 320) return false;
    return x > 30 && x < RW - 30 && y > 40 && y < RD - 25;
  }
  function prepLayout(L) {
    if (L.ready) return; L.ready = 1;
    L.roads.forEach(r => { let s = 0; r.cum = r.pts.map((p, i) => { if (i) s += Math.hypot(p[0] - r.pts[i - 1][0], p[1] - r.pts[i - 1][1]); return s; }); r.len = s + (r.closed ? Math.hypot(r.pts[0][0] - r.pts[r.pts.length - 1][0], r.pts[0][1] - r.pts[r.pts.length - 1][1]) : 0); });
    if (L.desert) prepDesert(L);
    L.items.forEach((b, i) => { if (b.seed == null) b.seed = i * 7 + 3; });
    const r = rng(L.seed || 1); const kinds = L.treeKinds ? L.treeKinds : L.treeKind ? [L.treeKind] : (L.id === 'farm' ? ['tree', 'pine', 'tree'] : ['tree', 'tree', 'pine']);
    L.deco = []; let tries = 0;
    (L.palms || []).forEach(([x, y, s]) => { if (L.desert && !freeAt(L, x, y, 4)) return; L.deco.push({ t: 'tree', x, y, s: s || 1, k: 'palm' }); });
    const RW_ = L.rw || 1900, RD_h = L.rd || 1100; while (L.deco.length < (L.trees || 10) + (L.desert ? L.palms.length : 0) && tries++ < (L.big ? 30000 : 6000)) { const x = 40 + r() * (RW_ - 80), y = 50 + r() * (RD_h - 80); if (!freeAt(L, x, y, L.desert ? 24 : 26)) continue; if (L.deco.some(q => Math.hypot(q.x - x, q.y - y) < (L.desert ? 40 : 48))) continue; L.deco.push({ t: 'tree', x, y, s: .85 + r() * .4, k: kinds[Math.floor(r() * kinds.length)] }); }
    (L.flags || []).forEach(([x, y], i) => L.deco.push({ t: 'flagp', x, y, col: [C.red, C.blue, C.yellow, C.green][i % 4] }));
    L.stations = L.items.filter(b => b.st);
  }

  // rugcars4-20261108: bridges where roads cross the dry wash, and round junction patches for the freestyle roads (worked out once per rug)
  function prepDesert(L) {
    const plain = L.roads.filter(r => !r.dirt && !r.track && !r.runway && !r.taxi);
    const W_ = L.wash || []; const found = [];
    plain.forEach(rd => { if (rd.path) return; for (let i = 0; i < rd.pts.length; i++) { const p = rd.pts[i]; for (let j = 0; j < W_.length; j++) { const q = W_[j]; if (Math.abs(p[0] - q[0]) < 6 && Math.abs(p[1] - q[1]) < 6) { if (!found.some(f => Math.hypot(f[0] - p[0], f[1] - p[1]) < 90)) { const n = rd.pts.length; const a0 = rd.pts[Math.max(0, i - 2)], a1 = rd.pts[Math.min(n - 1, i + 2)]; found.push([p[0], p[1], Math.atan2(a1[1] - a0[1], a1[0] - a0[0]), rd.w]); } break; } } } });
    found.forEach(([x, y, a, w]) => L.items.push(D('bridge', x, y, { a, w })));
    const P = []; plain.forEach((a, i) => plain.forEach((b, j) => { if (j <= i) return; const lim = Math.min(a.w, b.w) * .5; const hits = []; for (let p = 0; p < a.pts.length; p += 2) { const A = a.pts[p]; for (let q = 0; q < b.pts.length; q += 2) { const Bq = b.pts[q]; if (Math.abs(A[0] - Bq[0]) < lim && Math.abs(A[1] - Bq[1]) < lim) { hits.push(A); break; } } }
      const cl = []; hits.forEach(h => { const c = cl.find(c => Math.hypot(c[0] / c[2] - h[0], c[1] / c[2] - h[1]) < 60); if (c) { c[0] += h[0]; c[1] += h[1]; c[2]++; } else cl.push([h[0], h[1], 1]); });
      cl.forEach(c => { const x = c[0] / c[2], y = c[1] / c[2]; const top = a.path && !b.path ? b : b.path && !a.path ? a : (a.w < b.w ? b : a); P.push([x, y, top.w / 2 + 1, top.path ? 1 : 0]); }); }));
    L._patchC = P;
  }
  // ---------- ground (cached per rug and size) ----------
  function drawGround(G, L, sc, forThumb) {
    const keep = X; X = G;
    G.setTransform(sc, 0, 0, sc, 0, 0);
    G.fillStyle = BR ? '#eef1f1' : '#ead7b4'; G.fillRect(0, 0, CWL, CHL);
    G.strokeStyle = BR ? '#e2e7e7' : '#dcc59c'; G.lineWidth = 2; for (let y = -200; y < RD + 300; y += 70) { const a = p3(-200, y, -14), b = p3(RW + 300, y, -14); G.beginPath(); G.moveTo(a[0], a[1]); G.lineTo(b[0], b[1]); G.stroke(); }
    // rug thickness (front + right edges) and fringe
    poly([p3(0, RD, -14), p3(RW, RD, -14), p3(RW, RD, 0), p3(0, RD, 0)], sh(C.rugEdge, .78)); poly([p3(RW, RD, -14), p3(RW, 0, -14), p3(RW, 0, 0), p3(RW, RD, 0)], sh(C.rugEdge, .62));
    G.strokeStyle = C.fringe; G.lineWidth = 2; for (let x = 6; x < RW; x += 9) { const a = p3(x, RD, -12), b = p3(x + 2, RD + 18, -14); G.beginPath(); G.moveTo(a[0], a[1]); G.lineTo(b[0], b[1]); G.stroke(); const c = p3(x, 0, 0), d = p3(x + 2, -18, 0); G.beginPath(); G.moveTo(c[0], c[1]); G.lineTo(d[0], d[1]); G.stroke(); }
    G.setTransform(sc, 0, 0, sc * KY, sc * OX, sc * OY);
    G.fillStyle = C.rugEdge; G.fillRect(0, 0, RW, RD);
    const base = L.ground === 'city' ? (BR ? '#e1e7e7' : '#d9dcd5') : L.ground === 'site' ? (BR ? '#dfe6e4' : '#e3c48f') : C.grass;
    G.fillStyle = base; G.fillRect(22, 22, RW - 44, RD - 44);
    const r = rng(77 + L.id.length); const tex = L.ground === 'site' ? [C.dirt, sh(base, 1.06)] : L.ground === 'city' ? [sh(base, .97), sh(base, 1.03)] : [C.grass2, C.grass3];
    for (let i = 0, nT = 5400 * (L.big ? 3 : 1); i < nT; i++) { G.fillStyle = tex[i % 2]; G.fillRect(24 + r() * (RW - 50), 24 + r() * (RD - 50), 3 + r() * 5, 2 + r() * 3); }
    if (L.ground === 'city') { G.fillStyle = C.grass; [[110, 250, 120, 30], [310, 250, 140, 26], [600, 640, 60, 60], [720, 680, 140, 30], [140, 690, 130, 24]].forEach(q => G.fillRect(q[0], q[1], q[2], q[3])); }
    if (L.ground === 'desert') {
      const r2 = rng(4242); G.save(); G.beginPath(); G.rect(22, 22, RW - 44, RD - 44); G.clip();
      for (let i = 0; i < 70; i++) { const x = 60 + r2() * (RW - 120), y = 240 + r2() * (RD - 320), rx = 60 + r2() * 160, ry = 30 + r2() * 80; G.globalAlpha = .16 + r2() * .12; G.fillStyle = i % 3 ? C.terra : C.sandD; G.beginPath(); G.ellipse(x, y, rx, ry, r2() * Math.PI, 0, TAU); G.fill(); }
      G.globalAlpha = 1; const fg = G.createLinearGradient(0, 22, 0, 300); fg.addColorStop(0, sh(C.rock, .9)); fg.addColorStop(.45, C.terra); fg.addColorStop(1, 'rgba(215,162,122,0)'); G.fillStyle = fg; G.fillRect(22, 22, RW - 44, 278); G.restore();
      if (L.wash) { const pw = L.wash; const pth = () => { G.beginPath(); G.moveTo(pw[0][0], pw[0][1]); for (let i = 1; i < pw.length; i++) G.lineTo(pw[i][0], pw[i][1]); };
        G.lineJoin = 'round'; G.lineCap = 'round'; pth(); G.strokeStyle = C.washD; G.lineWidth = 78; G.stroke(); pth(); G.strokeStyle = C.wash; G.lineWidth = 62; G.stroke(); pth(); G.strokeStyle = sh(C.wash, 1.08); G.lineWidth = 26; G.stroke();
        const r3 = rng(77); G.fillStyle = sh(C.washD, .92); for (let i = 0; i < pw.length; i += 2) { for (let k = 0; k < 2; k++) { const q = pw[i]; G.beginPath(); G.ellipse(q[0] + (r3() - .5) * 52, q[1] + (r3() - .5) * 30, 2 + r3() * 3, 1.5 + r3() * 2, 0, 0, TAU); G.fill(); } } }
      if (L.golf) { const g = L.golf; G.lineJoin = 'round'; G.lineCap = 'round'; g.fair.forEach(f => { G.beginPath(); G.moveTo(f[0][0], f[0][1]); for (let i = 1; i < f.length; i++) G.lineTo(f[i][0], f[i][1]); G.strokeStyle = C.fairD; G.lineWidth = 122; G.stroke(); G.strokeStyle = C.fair; G.lineWidth = 110; G.stroke(); G.save(); G.globalAlpha = .18; G.strokeStyle = '#fff'; G.lineWidth = 18; G.setLineDash([18, 22]); G.stroke(); G.restore(); });
        const el = (q, c) => { G.fillStyle = c; G.beginPath(); G.ellipse(q[0], q[1], q[2], q[3] / KY * .64, 0, 0, TAU); G.fill(); };
        if (g.pond) { el([g.pond[0], g.pond[1], g.pond[2] + 8, g.pond[3] + 6], '#d9cfb3'); el(g.pond, C.pool); G.save(); G.globalAlpha = .5; G.strokeStyle = '#fff'; G.lineWidth = 2.5; G.beginPath(); G.ellipse(g.pond[0] - 10, g.pond[1] - 4, g.pond[2] * .5, g.pond[3] * .3, 0, 0, TAU); G.stroke(); G.restore(); }
        g.greens.forEach(q => { el([q[0], q[1], q[2] + 6, q[3] + 5], C.fairD); el(q, C.gGreen); }); g.bunkers.forEach(q => { el([q[0], q[1], q[2] + 3, q[3] + 2], '#e3d2ab'); el(q, C.bunker); }); }
    }
    if (L.ground === 'beach') {
      G.fillStyle = C.sand; G.fillRect(22, 22, RW - 44, 400); const sg = G.createLinearGradient(0, 22, 0, 250); sg.addColorStop(0, C.seaD); sg.addColorStop(1, C.sea); G.fillStyle = sg; G.beginPath(); G.moveTo(22, 22); G.lineTo(RW - 22, 22); G.lineTo(RW - 22, 238); for (let x = RW - 22; x >= 22; x -= 20) G.lineTo(x, 238 + Math.sin(x * .03) * 12); G.lineTo(22, 238 + Math.sin(22 * .03) * 12); G.closePath(); G.fill();
      G.strokeStyle = C.seaL; G.lineWidth = 4; for (let k = 0; k < 3; k++) { G.beginPath(); for (let x = 22; x <= RW - 22; x += 20) G.lineTo(x, 236 - k * 50 + Math.sin(x * .03 + k) * 12); G.stroke(); }
      G.fillStyle = C.sandD; for (let i = 0; i < 800; i++) G.fillRect(24 + r() * (RW - 50), 250 + r() * 160, 3, 2);
    }
    (L.fields || []).forEach(([x, y, w, d, k]) => { G.fillStyle = k === 1 ? C.field : sh(C.dirt, 1.05); G.fillRect(x, y, w, d); for (let yy = y + 8; yy < y + d; yy += 16) { G.fillStyle = k === 1 ? C.fieldD : C.crop; for (let xx = x + 6; xx < x + w - 6; xx += 14) { G.beginPath(); G.ellipse(xx, yy, 5, 5, 0, 0, TAU); G.fill(); } } });
    (L.lots || []).forEach(([x, y, w, d]) => { G.fillStyle = C.walk; G.fillRect(x - 8, y - 8, w + 16, d + 16); G.fillStyle = C.park; G.fillRect(x, y, w, d); });
    if (L.rail) { const y = L.rail.y; G.fillStyle = BR ? '#c9d1d2' : '#b9a58c'; G.fillRect(22, y - 26, RW - 44, 52); G.fillStyle = C.rail; for (let x = 26; x < RW - 26; x += 22) G.fillRect(x, y - 20, 9, 40); G.fillStyle = '#9aa1a8'; G.fillRect(22, y - 13, RW - 44, 4); G.fillRect(22, y + 9, RW - 44, 4); }
    if (L.heli) { const [hx, hy] = L.heli; G.fillStyle = '#6a7178'; G.beginPath(); G.arc(hx, hy, 52, 0, TAU); G.fill(); G.strokeStyle = C.yellow; G.lineWidth = 4; G.beginPath(); G.arc(hx, hy, 44, 0, TAU); G.stroke(); G.fillStyle = '#fff'; G.font = '800 54px Manrope,system-ui,sans-serif'; G.textAlign = 'center'; G.textBaseline = 'middle'; G.fillText('H', hx, hy + 2); }
    const path = pts => { G.beginPath(); G.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) G.lineTo(pts[i][0], pts[i][1]); };
    G.lineJoin = 'round'; G.lineCap = 'round';
    const plain = L.roads.filter(r => !r.dirt && !r.track && !r.runway && !r.taxi && !r.path);
    L.roads.forEach(rd => { if (rd.path) { path(rd.pts); if (rd.closed) G.closePath(); G.strokeStyle = '#d6c6a4'; G.lineWidth = rd.w + 10; G.stroke(); G.strokeStyle = '#f4ecdb'; G.lineWidth = rd.w; G.stroke(); } });
    L.roads.forEach(rd => { if (rd.dirt) { path(rd.pts); if (rd.closed) G.closePath(); G.strokeStyle = C.dirtD; G.lineWidth = rd.w + 10; G.stroke(); } });
    L.roads.forEach(rd => { if (rd.dirt) { path(rd.pts); if (rd.closed) G.closePath(); G.strokeStyle = C.dirt; G.lineWidth = rd.w; G.stroke(); G.setLineDash([10, 14]); G.strokeStyle = C.dirtD; G.lineWidth = 3; [-.22, .22].forEach(o => { const pts = rd.pts.map((p, i) => { const q = rd.pts[(i + 1) % rd.pts.length], a = Math.atan2(q[1] - p[1], q[0] - p[0]); return [p[0] - Math.sin(a) * rd.w * o, p[1] + Math.cos(a) * rd.w * o]; }); path(pts); G.stroke(); }); G.setLineDash([]); } });
    plain.forEach(rd => { path(rd.pts); if (rd.closed) G.closePath(); G.strokeStyle = C.curb; G.lineWidth = rd.w + 26; G.stroke(); });
    plain.forEach(rd => { path(rd.pts); if (rd.closed) G.closePath(); G.strokeStyle = C.walk; G.lineWidth = rd.w + 20; G.stroke(); });
    L.roads.forEach(rd => { if (rd.track) { path(rd.pts); G.closePath(); G.strokeStyle = '#fff'; G.lineWidth = rd.w + 18; G.stroke(); G.setLineDash([22, 22]); G.strokeStyle = C.kerb; G.stroke(); G.setLineDash([]); path(rd.pts); G.closePath(); G.strokeStyle = C.track; G.lineWidth = rd.w; G.stroke(); G.strokeStyle = 'rgba(255,255,255,.75)'; G.lineWidth = 2; G.setLineDash([30, 26]); G.stroke(); G.setLineDash([]); } });
    L.roads.forEach(rd => { if (rd.runway || rd.taxi) { path(rd.pts); G.strokeStyle = rd.runway ? '#4c5259' : '#5d646b'; G.lineWidth = rd.w; G.lineCap = rd.runway ? 'butt' : 'round'; G.stroke(); G.lineCap = 'round'; if (rd.runway) { G.strokeStyle = '#fff'; G.lineWidth = 4; G.setLineDash([40, 30]); G.stroke(); G.setLineDash([]); const [a, b] = [rd.pts[0], rd.pts[rd.pts.length - 1]]; G.fillStyle = '#fff'; for (let k = 0; k < 6; k++) { G.fillRect(a[0] + 14, a[1] - rd.w / 2 + 10 + k * 16, 40, 8); G.fillRect(b[0] - 54, b[1] - rd.w / 2 + 10 + k * 16, 40, 8); } G.fillRect(a[0], a[1] - rd.w / 2 + 2, b[0] - a[0], 3); G.fillRect(a[0], a[1] + rd.w / 2 - 5, b[0] - a[0], 3); } else { G.strokeStyle = C.yellow; G.lineWidth = 3; G.stroke(); } } });
    plain.forEach(rd => { path(rd.pts); if (rd.closed) G.closePath(); G.strokeStyle = C.road; G.lineWidth = rd.w; G.stroke(); });
    (L.fountains || (L.fountain ? [L.fountain] : [])).forEach(([fx, fy, fr]) => { fr = fr || 54; G.fillStyle = C.curb; G.beginPath(); G.arc(fx, fy, fr + 4, 0, TAU); G.fill(); G.fillStyle = C.grass; G.beginPath(); G.arc(fx, fy, fr, 0, TAU); G.fill(); });
    plain.forEach(rd => { if (rd.cul) return; path(rd.pts); if (rd.closed) G.closePath(); G.strokeStyle = rd.hwy ? C.hwy : rd.round ? '#fff' : C.mid; G.lineWidth = rd.hwy ? 4 : 3.5; G.setLineDash(rd.hwy ? [34, 22] : [24, 20]); G.stroke(); G.setLineDash([]); });
    // junction patches: re-pave where plain roads cross, so the dashes do not run through the crossing
    if (L._patchC) L._patchC.forEach(([x, y, r, k]) => { G.fillStyle = k ? '#f4ecdb' : C.road; G.beginPath(); G.arc(x, y, r, 0, TAU); G.fill(); });
    else plain.forEach((a, i) => plain.forEach((b, j) => { if (j <= i) return; for (let p = 0; p < a.pts.length; p += 2) for (let q = 0; q < b.pts.length; q += 2) { const P = a.pts[p], Q = b.pts[q]; if (Math.abs(P[0] - Q[0]) < 5 && Math.abs(P[1] - Q[1]) < 5) { G.fillStyle = C.road; G.fillRect(P[0] - a.w / 2 - 2, P[1] - a.w / 2 - 2, a.w + 4, a.w + 4); } } }));
    (L.zebra || []).forEach(([x, y, o]) => { G.fillStyle = '#fff'; for (let k = -3; k <= 3; k++) { if (o) G.fillRect(x - 14, y + k * 11 - 4, 28, 7); else G.fillRect(x + k * 11 - 4, y - 14, 7, 28); } });
    if (L.rail) { const y = L.rail.y; plain.forEach(rd => { rd.pts.forEach(p => { if (Math.abs(p[1] - y) < 4) { G.fillStyle = '#9aa1a8'; G.fillRect(p[0] - rd.w / 2, y - 13, rd.w, 4); G.fillRect(p[0] - rd.w / 2, y + 9, rd.w, 4); G.fillStyle = '#fff'; G.fillRect(p[0] - rd.w / 2, y - 40, rd.w, 4); G.fillRect(p[0] - rd.w / 2, y + 36, rd.w, 4); } }); }); }
    (L.roads.filter(r => r.track && !r.nofinish)).forEach(rd => { const y = rd.finish ? rd.finish[1] : 727, fx0 = rd.finish ? rd.finish[0] - 14 : 486; for (let i = 0; i < 12; i++) for (let j = 0; j < 2; j++) { G.fillStyle = (i + j) % 2 ? '#fff' : C.ink; G.fillRect(fx0 + j * 14, y - rd.w / 2 + i * rd.w / 12, 14, rd.w / 12); } });
    G.strokeStyle = sh(C.rugEdge, 1.45); G.lineWidth = 2.5; G.setLineDash([12, 9]); G.strokeRect(11, 11, RW - 22, RD - 22); G.setLineDash([]);
    // static shadows
    G.setTransform(sc, 0, 0, sc, 0, 0); shadowPath = null;
    L.items.forEach(b => { if (!DYN.has(b.t)) bShadow(b); }); L.deco.forEach(d => { if (d.t === 'tree') shTree(d.x, d.y, d.s, d.k); });
    if (shadowPath) { G.fillStyle = 'rgba(20,40,30,.2)'; G.fill(shadowPath); } shadowPath = null;
    X = keep; if (!forThumb) bakeStatic(G, L, sc);
  }
  const DYN = new Set(['crane']);
  // ---------- one frame ----------
  function itemKey(b) { return b.w ? (b.x + b.w) * .25 + b.y + (b.d || 0) : b.x * .25 + b.y + 8; }
  function drawItem(b) { const f = BUILD[b.t]; if (f) f(b); if (b.label && b.t === 'tower') sign(b.x + b.w / 2, b.y + b.d, 24, Math.min(b.w - 20, 90), b.label, C.blue); }
  function drawDeco(d) { if (d.t === 'tree') { if (d.jump > 0) { X.save(); X.translate(0, -Math.sin(d.jump * Math.PI) * 10); tree(d.x, d.y, d.s, d.k); X.restore(); } else tree(d.x, d.y, d.s, d.k); } else if (d.t === 'flagp') flag(d.x, d.y, 0, d.col); }
  function drawTrain(tr) {
    const cars = [{ u: 0, k: 'eng' }, { u: -112, k: 0 }, { u: -212, k: 1 }, { u: -312, k: 2 }]; const y = state.rug.rail.y;
    cars.forEach(c => { const x = tr.x + c.u; if (x < -120 || x > RW + 120) return; const v = { x, y, a: 0, z: 0 }; CV_ = v;
      part(-46, 46, -22, 22, 4, 6, C.ink); [-30, 30].forEach(u => { part(u - 9, u + 9, -24, -18, 0, 12, '#333'); part(u - 9, u + 9, 18, 24, 0, 12, '#333'); });
      if (c.k === 'eng') { part(-46, 6, -20, 20, 10, 46, BR ? C.teal : C.red, BR ? C.white : C.ink); part(-40, 0, -21, 21, 32, 14, C.glassD); prism(...wp(24, 0), 19, 10, 26, BR ? C.dgrey : C.green, null, 14); prism(...wp(34, 0), 6, 30, 22, C.ink, null, 10); part(40, 50, -20, 20, 2, 10, C.red); for (let k = 0; k < 4; k++) { const q = (T * .8 + k / 4) % 1; const p = lp(34 - q * 60, 0, 56 + q * 50); X.fillStyle = 'rgba(245,245,245,' + (1 - q) * .8 + ')'; X.beginPath(); X.arc(p[0], p[1], 6 + q * 12, 0, TAU); X.fill(); } }
      else { const cols = [C.yellow, C.blue, C.green]; part(-44, 44, -20, 20, 10, 38, cols[c.k], sh(cols[c.k], 1.15)); part(-36, 36, -20.5, 20.5, 26, 14, C.glass, false); }
      CV_ = null; });
  }
  // animated things are drawn every frame; everything else is baked into the background once per rug and size
  const LIVE = new Set(['crane', 'windmill', 'ctower', 'tlight', 'pool', 'boat', 'xing', 'fountain', 'gantry', 'lifeguard', 'school', 'animal', 'lamp', 'house']);
  const isLive = b => LIVE.has(b.t) && !(b.t === 'house' && !(b.act > 0)) || b.act > 0 || b.jump > 0;
  let bakedGlows = [];
  const decoKey = d => d.x * .25 + d.y + 4;
  function decoBox(d) { const r = 22 * (d.s || 1); return [PX(d.x - r, 70), PY(d.y - r, 70), PX(d.x + r, 0), PY(d.y + r, 0)]; }
  function vehBox(v) { const D_ = VEH[v.type]; const r = (D_.L + D_.W) / 2 * .55 + 6; const h = D_.h + v.z + 20; return [PX(v.x - r, h), PY(v.y - r, h), PX(v.x + r, v.z), PY(v.y + r, v.z)]; }
  const overlap = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
  function bakeStatic(G, L, sc) {
    const keep = X, g0 = glows; X = G; glows = []; G.setTransform(sc, 0, 0, sc, 0, 0);
    const list = []; L.items.forEach(b => { if (!LIVE.has(b.t) || b.t === 'house') list.push([itemKey(b), 0, b]); }); L.deco.forEach(d => { if (d.t === 'tree') list.push([decoKey(d), 1, d]); });
    list.sort((a, b) => a[0] - b[0]); list.forEach(([, k, o]) => { const a0 = o.act, j0 = o.jump; o.act = 0; o.jump = 0; k ? drawDeco(o) : drawItem(o); o.act = a0; o.jump = j0; });
    bakedGlows = glows; glows = g0; X = keep;
    L.items.forEach(b => { b._bb = itemBox(b); }); L.deco.forEach(d => { d._bb = decoBox(d); });
  }
  function frame(dt) {
    if (!state.rug || !cw) return;
    T += dt; night += ((nightT ? 1 : 0) - night) * Math.min(1, dt * 3);
    update(dt);
    const L = state.rug; edgePan(dt);
    if (bgKey !== L.id) rebuildBg(); else if (Math.abs(wantBk() / bk - 1) > .22 && performance.now() - zoomT > 280) rebuildBg();
    X = CX; X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = BR ? '#eef1f1' : '#ead7b4'; X.fillRect(0, 0, CV.width, CV.height);
    const kk = cam.s * dpr; X.setTransform(kk, 0, 0, kk, -cam.x * kk, -cam.y * kk);
    const VW = cw / cam.s, VH = chh / cam.s; VIEW = [cam.x - 40, cam.y - 40, cam.x + VW + 40, cam.y + VH + 40];
    tiles.forEach(t => { const sx = Math.max(t.x0, cam.x), sy = Math.max(t.y0, cam.y), ex = Math.min(t.x1, cam.x + VW), ey = Math.min(t.y1, cam.y + VH); if (ex > sx && ey > sy) X.drawImage(t.c, (sx - t.ox) * bk, (sy - t.oy) * bk, Math.min(t.c.width - (sx - t.ox) * bk, (ex - sx) * bk), Math.min(t.c.height - (sy - t.oy) * bk, (ey - sy) * bk), sx, sy, ex - sx, ey - sy); });
    glows = bakedGlows.slice(); shadowPath = null;
    // dynamic shadows
    state.vehicles.forEach(v => { const D_ = VEH[v.type]; shRot(v.x, v.y, v.a, D_.L / 2 * (v.type === 'plane' ? .9 : .95), D_.W / 2 * (v.type === 'plane' ? .5 : .9), v.type === 'plane' ? 8 : D_.h * .8, v.z); });
    L.items.forEach(b => { if (DYN.has(b.t)) bShadow(b); });
    if (state.train && state.train.x > -400 && state.train.x < RW + 500) shadowPoly([[state.train.x - 360, L.rail.y - 22], [state.train.x + 50, L.rail.y - 22], [state.train.x + 50, L.rail.y + 22], [state.train.x - 360, L.rail.y + 22]], 50, 0);
    if (shadowPath) { X.fillStyle = 'rgba(20,40,30,.2)'; X.fill(shadowPath); }
    const list = [], seen = new Set();
    L.items.forEach(b => { if (isLive(b)) { seen.add(b); if (b._bb && !overlap(b._bb, VIEW)) return; list.push([itemKey(b), 0, b]); } }); L.deco.forEach(d => { if (d.t === 'flagp' || d.jump > 0) { list.push([decoKey(d), 1, d]); seen.add(d); } });
    const movers = [];
    state.vehicles.forEach(v => { const k = v.z > 30 ? 5000 + v.z : v.x * .25 + v.y + 20; const vb = vehBox(v); if (!overlap(vb, VIEW)) return; list.push([k, 2, v]); movers.push([k, vb]); });
    if (state.train) { const k = state.train.x * .25 + L.rail.y + 30; list.push([k, 3, state.train]); movers.push([k, [PX(state.train.x - 360, 80), PY(L.rail.y - 30, 80), PX(state.train.x + 60, 0), PY(L.rail.y + 30, 0)]]); }
    // baked things standing in front of a moving vehicle are drawn again on top of it
    movers.forEach(([k, bb]) => { L.items.forEach(b => { if (seen.has(b) || !b._bb) return; const kb = itemKey(b); if (kb > k && overlap(bb, b._bb)) { list.push([kb, 0, b]); seen.add(b); } }); L.deco.forEach(d => { if (seen.has(d) || d.t !== 'tree' || !d._bb) return; const kd = decoKey(d); if (kd > k && overlap(bb, d._bb)) { list.push([kd, 1, d]); seen.add(d); } }); });
    list.sort((a, b) => a[0] - b[0]);
    const gl = glows.length;
    for (const [, k, o] of list) {
      if (k === 0) drawItem(o); else if (k === 1) drawDeco(o); else if (k === 3) drawTrain(o);
      else { X.globalAlpha = Math.max(0, Math.min(1, o.alpha)); if (o.bounce > 0) { X.save(); const p = p3(o.x, o.y, o.z); X.translate(p[0], p[1]); const s = 1 + Math.sin(o.bounce * Math.PI) * .12; X.scale(s, s); X.translate(-p[0], -p[1] - Math.sin(o.bounce * Math.PI) * 8); drawVehicle(o); X.restore(); } else drawVehicle(o); X.globalAlpha = 1; }
    }
    if (night > .02) {
      X.fillStyle = 'rgba(16,24,64,' + (night * .52).toFixed(3) + ')'; X.fillRect(cam.x - 2, cam.y - 2, VW + 4, VH + 4);
      X.save(); X.globalCompositeOperation = 'lighter';
      glows.forEach(g => { if (Array.isArray(g)) { if (!g.some(q => q[0] > VIEW[0] && q[0] < VIEW[2] && q[1] > VIEW[1] && q[1] < VIEW[3])) return; X.globalAlpha = night * .9; poly(g, C.lit); } else { X.globalAlpha = night * .8; const gr = X.createRadialGradient(g.c[0], g.c[1], 0, g.c[0], g.c[1], g.r); gr.addColorStop(0, g.col || 'rgba(255,230,150,.75)'); gr.addColorStop(1, 'rgba(255,230,150,0)'); X.fillStyle = gr; X.beginPath(); X.arc(g.c[0], g.c[1], g.r, 0, TAU); X.fill(); } });
      state.vehicles.forEach(v => { if (VEH[v.type].fly && v.z > 5) return; const D_ = VEH[v.type]; const c = Math.cos(v.a), s = Math.sin(v.a); const hx = v.x + c * (D_.L / 2 + 40), hy = v.y + s * (D_.L / 2 + 40); const p = p3(hx, hy, 0); X.globalAlpha = night * .5; const gr = X.createRadialGradient(p[0], p[1], 0, p[0], p[1], 40); gr.addColorStop(0, 'rgba(255,240,180,.8)'); gr.addColorStop(1, 'rgba(255,240,180,0)'); X.fillStyle = gr; X.beginPath(); X.arc(p[0], p[1], 40, 0, TAU); X.fill(); });
      X.restore(); X.globalAlpha = 1;
    }
    // effects: notes, sparkles, words
    state.fx = state.fx.filter(f => (f.t += dt) < f.d);
    state.fx.forEach(f => { const q = f.t / f.d; const p = p3(f.x, f.y, f.z + q * 60); X.globalAlpha = 1 - q; if (f.k === 'star') star(p[0] + Math.sin(q * 9) * 8, p[1], 10, C.yellow); else if (f.k === 'heart') { X.fillStyle = C.pink; X.font = '28px system-ui'; X.textAlign = 'center'; X.fillText('♥', p[0], p[1]); } else if (f.k === 'note') { X.fillStyle = BR ? C.teal : C.purple; X.font = '800 30px system-ui'; X.textAlign = 'center'; X.fillText('♪', p[0] + Math.sin(q * 7) * 10, p[1]); } X.globalAlpha = 1; });
  }

  // ---------- state ----------
  const state = { rug: null, vehicles: [], fx: [], nid: 1, beeps: 0, visits: 0, drives: 0, flights: 0, taps: 0, train: null, spawns: 0 };
  function angDiff(a, b) { let d = (a - b) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; }
  function nearestRoad(x, y, maxD, filt) {
    let best = null, bd = (maxD || 1e9) ** 2; const L = state.rug; if (!L) return null;
    L.roads.forEach((r, ri) => { if (filt && !filt(r)) return; const pts = r.pts; for (let i = 0; i < pts.length; i++) { const dx = pts[i][0] - x, dy = pts[i][1] - y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = { r, ri, i, d: Math.sqrt(d) }; } } });
    if (best) { const r = best.r, n = r.pts.length, i = best.i; const a = r.pts[i > 0 ? i - 1 : (r.closed ? n - 1 : 0)], b = r.pts[i < n - 1 ? i + 1 : (r.closed ? 0 : n - 1)]; best.tan = Math.atan2(b[1] - a[1], b[0] - a[0]); best.p = r.pts[i]; }
    return best;
  }
  function laneOff(r) { return r.runway || r.taxi ? 0 : r.track ? r.w * .2 : r.w * .23; }
  // rugroads-20261108: wheels stay on the road. GR = roads a car may use (not the runway or taxiway); roadClamp keeps a point on the asphalt (the edge if the finger is off it)
  const GR = r => !r.runway && !r.taxi;
  function nearGround(x, y) { return nearestRoad(x, y, 0, GR) || nearestRoad(x, y); }
  function roadClamp(n, x, y) { const lim = Math.max(6, n.r.w / 2 - 10); if (n.d <= lim) return [x, y, false]; const k = lim / n.d; return [n.p[0] + (x - n.p[0]) * k, n.p[1] + (y - n.p[1]) * k, true]; }
  function laneNear(x, y, heading) { const n = nearGround(x, y); return n ? lanePoint(n, heading != null ? heading : n.tan) : null; }
  function lanePoint(n, heading) { let tan = n.tan; if (Math.abs(angDiff(heading, tan)) > Math.PI / 2) tan += Math.PI; const o = laneOff(n.r); return [n.p[0] - Math.sin(tan) * o, n.p[1] + Math.cos(tan) * o, tan]; }
  function roadAt(r, s) { const L = r.len; if (r.closed) s = ((s % L) + L) % L; else s = Math.max(0, Math.min(L, s)); const c = r.cum; let lo = 0, hi = c.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (c[m] <= s) lo = m; else hi = m - 1; } const p = r.pts[lo], q = lo + 1 < r.pts.length ? r.pts[lo + 1] : (r.closed ? r.pts[0] : p); const sg = Math.max(1e-6, (lo + 1 < c.length ? c[lo + 1] : L) - c[lo]); const t = Math.min(1, (s - c[lo]) / sg); return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, Math.atan2(q[1] - p[1], q[0] - p[0])]; }
  function mainRoad(L) { return L.roads.find(q => q.closed && !q.runway && !q.round) || L.roads.find(q => !q.runway && !q.taxi) || L.roads[0]; }
  function freeRoadSpot(r) { const n = r.pts.length; let bestI = 0, bestD = -1; for (let k = 0; k < 40; k++) { const i = Math.floor((k / 40) * n); const p = r.pts[i]; let md = 1e9; state.vehicles.forEach(v => { if (!v.leaving) md = Math.min(md, Math.hypot(v.x - p[0], v.y - p[1])); }); state.rug.stations.forEach(s => md = Math.min(md, Math.hypot(s.spot[0] - p[0], s.spot[1] - p[1]) + 40)); if (p[1] > RD - 40 || p[1] < 40) md -= 200; if (!inView(p[0], p[1], 40)) md -= 2000; if (md > bestD) { bestD = md; bestI = i; } } const p = r.pts[bestI], q = r.pts[(bestI + 1) % n]; const a = Math.atan2(q[1] - p[1], q[0] - p[0]); return lanePoint({ p, tan: a, r }, a); }
  function addVehicle(type, x, y, a) {
    if (!state.rug) setRug('town');
    const L = state.rug; const D_ = VEH[type]; let placed = x != null;
    if (!placed) {
      if (D_.fly) { if (type === 'heli' && L.heli && !state.vehicles.some(v => v.type === 'heli' && !v.leaving && Math.hypot(v.x - L.heli[0], v.y - L.heli[1]) < 40)) { x = L.heli[0]; y = L.heli[1]; a = -.4; } else if (type === 'plane' && L.roads.some(r => r.taxi)) { const vr = viewWorld(); x = Math.max(260, Math.min(RW - 300, (vr[0] + vr[2]) / 2)) + (state.vehicles.filter(v => v.type === 'plane').length % 3 - 1) * 200; y = 270; a = 0; } else { const r = rng(state.nid * 31 + 7); let tries = 0; do { const vr = viewWorld(); x = Math.max(150, vr[0] + 80) + r() * Math.max(10, Math.min(RW - 150, vr[2] - 80) - Math.max(150, vr[0] + 80)); y = Math.max(200, vr[1] + 80) + r() * Math.max(10, Math.min(RD - 120, vr[3] - 60) - Math.max(200, vr[1] + 80)); } while (tries++ < 60 && (distToRoads(L, x, y) < 10 || L.items.some(b => b.w && x > b.x - 60 && x < b.x + b.w + 60 && y > b.y - 60 && y < b.y + b.d + 60))); a = -.3; } }
      else { const lp = freeRoadSpot(viewRoad(L)); x = lp[0]; y = lp[1]; a = lp[2]; }
    }
    if (a == null) a = 0;
    const v = { id: state.nid++, type, x, y, z: 0, tz: 0, a, ta: a, tx: x, ty: y, bounce: 0, drive: null, path: null, inSt: null, shine: 0, siren: 0, leaving: 0, alpha: placed ? 1 : 0.01, spawn: placed ? 0 : 1, snapK: .3, rot: 0, dig: 0 };
    if (type === 'car') { const cols = L.pal === 'relax' ? [C.white, C.teal, C.ink, '#9aa6a8'] : BR ? [C.teal] : [C.red, C.blue, C.green, C.purple, C.orange]; v.col = cols[state.vehicles.filter(q => q.type === 'car').length % cols.length]; }
    state.vehicles.push(v);
    const live = state.vehicles.filter(q => !q.leaving); if (live.length > 10) live[0].leaving = 1;
    return v;
  }
  // ---------- sounds ----------
  function tone(f0, f1, dur, type, vol, delay) { if (K.muted()) return; const a = K.ac(); if (!a) return; try { const t = a.currentTime + (delay || 0); const os = a.createOscillator(), g = a.createGain(); os.type = type || 'sine'; os.frequency.setValueAtTime(f0, t); if (f1) os.frequency.linearRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || .1, t + .02); g.gain.setValueAtTime(vol || .1, t + dur * .7); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); os.connect(g).connect(a.destination); os.start(t); os.stop(t + dur + .05); } catch (e) { } }
  function siren(hi, lo, n) { for (let i = 0; i < n; i++) { tone(hi, 0, .26, 'triangle', .07, i * .56); tone(lo, 0, .26, 'triangle', .07, i * .56 + .28); } }
  function voice(type) {
    if (type === 'car' || type === 'taxi') K.sfx('beep');
    else if (type === 'police') siren(880, 660, 2); else if (type === 'ambulance') siren(760, 560, 2); else if (type === 'fire') siren(620, 820, 2);
    else if (type === 'bus' || type === 'van') K.sfx('horn');
    else if (type === 'garbage') { tone(196, 0, .42, 'sawtooth', .045); tone(247, 0, .42, 'sawtooth', .035); }
    else if (type === 'tractor' || type === 'digger') { for (let i = 0; i < 5; i++) tone(90, 70, .08, 'square', .06, i * .1); }
    else if (type === 'cart') { tone(1050, 0, .09, 'square', .045); tone(1050, 0, .09, 'square', .045, .13); }
    else if (type === 'ice') { [784, 659, 784, 880, 988].forEach((f, i) => tone(f, 0, .16, 'sine', .09, i * .14)); }
    else if (type === 'moto') { tone(140, 420, .5, 'sawtooth', .05); }
    else if (type === 'plane') K.sfx('whoosh');
    else if (type === 'heli') { for (let i = 0; i < 6; i++) tone(70, 60, .06, 'square', .07, i * .09); }
  }
  // ---------- rugs ----------
  function setRug(id) {
    const L = LAYOUTS.find(l => l.id === id) || LAYOUTS[0]; usePal(L); prepLayout(L); state.rug = L; bgKey = ''; camUser = false; camReset();
    L.items.forEach(b => { b.act = 0; }); state.train = L.rail ? { x: -380, wait: 0 } : null;
    const live = state.vehicles.filter(v => !v.leaving);
    live.forEach(v => { v.leaving = 1; });
    (L.start || []).forEach((t, i) => setTimeout(() => { if (state.rug === L) { const v = addVehicle(t); v.bounce = 1; } }, 250 + i * 260));
    drawRugIcon();
  }
  function drawRugIcon() { const c = rugBtn.querySelector('canvas'); const g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); const im = rugThumb(state.rug || LAYOUTS[0]); g.drawImage(im, 0, 0, c.width, c.height); }
  const thumbs = {};
  function rugThumb(L, TW) { if (!TW && thumbs[L.id]) return thumbs[L.id]; usePal(L); prepLayout(L); const c = document.createElement('canvas'); const sc = (TW || 300) / CWL; c.width = TW || 300; c.height = Math.round(CHL * sc); drawGround(c.getContext('2d'), L, sc, true); const keep = X; X = c.getContext('2d'); X.setTransform(sc, 0, 0, sc, 0, 0); const t0 = T; const g0 = glows; const list = []; L.items.forEach(b => list.push([itemKey(b), b, 0])); L.deco.forEach(d => list.push([d.x * .25 + d.y + 4, d, 1])); list.sort((a, b) => a[0] - b[0]); list.forEach(([, o, k]) => k ? drawDeco(o) : drawItem(o)); glows = g0; X = keep; if (!TW) thumbs[L.id] = c; usePal(state.rug); return c; }
  // ---------- stations and buildings ----------
  function stationNear(x, y, r) { const L = state.rug; let best = null, bd = r || 70; L.stations.forEach(s => { const d = Math.hypot(x - s.spot[0], y - s.spot[1]); if (d < bd) { bd = d; best = s; } }); return best; }
  function enterStation(v, s) { if (v.inSt === s) return; v.inSt = s; s.act = .001; s.car = v; state.visits++; v.bounce = 1;
    const t = s.t; if (t === 'gas') { s.full = 0; tone(300, 600, 1.2, 'sine', .05); } else if (t === 'wash') K.sfx('splash'); else if (t === 'garage') { K.sfx('snap'); setTimeout(() => K.sfx('snap'), 300); } else if (t === 'pool') K.sfx('splash'); else if (t === 'dirt' && v.type === 'digger') { v.dig = 2.5; K.sfx('thud'); } else K.sfx('chime');
    if (t === 'fire' || t === 'police' || t === 'hospital') v.siren = 2; for (let k = 0; k < 3; k++) state.fx.push({ k: 'star', x: s.spot[0] + (k - 1) * 20, y: s.spot[1] - 30, z: 40, t: -k * .15, d: 1 }); }
  function leaveStation(v) { if (v.inSt) { if (v.inSt.car === v) v.inSt.car = null; v.inSt = null; } }
  const SPAWN = { rvilla: 'cart', club: 'cart', cartport: 'cart', rgate: 'car', fire: 'fire', police: 'police', hospital: 'ambulance', school: 'bus', bakery: 'ice', farmhouse: 'tractor', barn: 'tractor', garage: 'car', hangar: 'plane', terminal: 'taxi', shop: 'van', post: 'van', office: 'digger', pit: 'car', tower: 'taxi', villa: 'cart', frame: 'garbage', park: 'car' };
  function tapBuilding(b) {
    state.taps++; b.act = .001; const t = b.t;
    if (t === 'fire' || t === 'police' || t === 'hospital') voice(t === 'hospital' ? 'ambulance' : t); else if (t === 'school') { [988, 784, 988, 784].forEach((f, i) => tone(f, 0, .18, 'sine', .09, i * .2)); } else if (t === 'pool' || t === 'boat') K.sfx('splash'); else if (t === 'animal') { b.jump = 1; if (b.k === 'cow') tone(160, 120, .7, 'sawtooth', .05); else if (b.k === 'sheep') tone(420, 380, .5, 'triangle', .07); else if (b.k === 'pig') tone(300, 200, .3, 'square', .05); else tone(1200, 900, .12, 'sine', .07); } else if (t === 'frame') { b.fl = (b.fl || 2) >= 5 ? 1 : (b.fl || 2) + 1; K.sfx('thud'); } else if (t === 'bank') { [1319, 1568, 2093].forEach((f, i) => tone(f, 0, .2, 'sine', .07, i * .1)); } else K.sfx('chime');
    const sp = SPAWN[t]; if (sp && b.spot && state.vehicles.filter(v => !v.leaving && v.type === sp).length < 3 && !state.vehicles.some(v => !v.leaving && Math.hypot(v.x - b.spot[0], v.y - b.spot[1]) < 50)) {
      const lp = VEH[sp].fly ? null : laneNear(b.spot[0], b.spot[1], b.spot[2]); /* rugroads-20261108: a new car appears on the road in front of the building */ const v = lp ? addVehicle(sp, lp[0], lp[1], lp[2]) : addVehicle(sp, b.spot[0], b.spot[1] - 20, b.spot[2]); v.alpha = .05; v.spawn = 1; state.spawns++; v.tx = lp ? lp[0] : b.spot[0]; v.ty = lp ? lp[1] : b.spot[1] + 8; v.snapK = .08; if (sp === 'fire' || sp === 'police' || sp === 'ambulance') v.siren = 3;
      setTimeout(() => { if (state.vehicles.includes(v) && !v.leaving && !drags.size) { if (VEH[sp].fly) startFlight(v); else startDrive(v); } }, 900);
    }
    for (let k = 0; k < 4; k++) state.fx.push({ k: t === 'school' || t === 'bakery' ? 'note' : (t === 'animal' || t === 'villa' || t === 'pool' ? 'heart' : 'star'), x: (b.w ? b.x + b.w / 2 : b.x) + (k - 1.5) * 18, y: b.w ? b.y + b.d / 2 : b.y, z: (b.h || 30) + 20, t: -k * .12, d: 1.2 });
  }
  // ---------- driving and flying ----------
  function startDrive(v) {
    if (VEH[v.type].fly) return startFlight(v);
    const n = nearestRoad(v.x, v.y); if (!n) return; leaveStation(v);
    const r = n.r; let dir = Math.abs(angDiff(v.a, n.tan)) < Math.PI / 2 ? 1 : -1; const startS = r.cum[n.i]; let dist = r.closed ? r.len : (dir > 0 ? r.len - startS : startS);
    if (!r.closed && dist < 140) { dir = -dir; dist = dir > 0 ? r.len - startS : startS; }
    v.drive = { r, s: startS, dir, left: Math.max(60, dist - 30), v: 0, max: r.track ? 560 : r.runway ? 420 : 320 }; state.drives++;
    if (r.track) K.sfx('whoosh'); voice(v.type);
  }
  function startFlight(v) {
    leaveStation(v); v.drive = null; state.flights++; voice(v.type); const L = state.rug; const x0 = v.x, y0 = v.y, a0 = v.a;
    const rw = L.roads.find(r => r.runway);
    if (v.type === 'plane' && rw) { const ry = rw.pts[0][1]; v.path = { t: 0, d: 11, pts: [[x0, y0, 0, a0], [Math.max(110, Math.min(300, x0)), ry, 0, 0], [420, ry, 0, 0], [760, ry, 18, -.0], [RW + 180, ry - 60, 150, -.15], [RW + 500, RD * .5, 260, Math.PI / 2], [-300, RD * .6, 260, Math.PI * 1.5], [-200, ry, 90, 0], [140, ry, 20, 0], [400, ry, 0, 0], [600, ry, 0, 0], [Math.max(150, Math.min(RW - 150, x0)), y0, 0, a0]] }; return; }
    const cx = Math.max(380, Math.min(RW - 380, x0)), cy = Math.max(400, Math.min(RD - 380, y0)), R = 300; const pts = [[x0, y0, 0, a0], [x0, y0, 110, a0]]; const st = Math.atan2(y0 - cy, x0 - cx);
    for (let k = 0; k <= 8; k++) { const a = st + k / 8 * TAU; pts.push([cx + Math.cos(a) * R, cy + Math.sin(a) * R * .8, 150, a + Math.PI / 2]); } pts.push([x0, y0, 110, a0]); pts.push([x0, y0, 0, a0]);
    v.path = { t: 0, d: v.type === 'plane' ? 9 : 8, pts };
  }
  function pathAt(P, q) { const n = P.pts.length - 1; const f = Math.max(0, Math.min(n - 1e-6, q * n)); const i = Math.floor(f), t = f - i; const A = P.pts[i], Bp = P.pts[i + 1]; const s = t * t * (3 - 2 * t); const a = A[3] + angDiff(Bp[3], A[3]) * s; return [A[0] + (Bp[0] - A[0]) * s, A[1] + (Bp[1] - A[1]) * s, A[2] + (Bp[2] - A[2]) * s, a]; }
  function update(dt) {
    const L = state.rug;
    L.items.forEach(b => { if (b.act > 0) { b.act += dt / (b.t === 'crane' ? 6 : 3); if (b.act >= 1) { b.act = 0; if (b.t === 'gas') b.full = 1; if (b.t === 'wash' && b.car) b.car.shine = 3; } } if (b.jump > 0) b.jump = Math.max(0, b.jump - dt * 2.5); });
    L.deco.forEach(d => { if (d.jump > 0) d.jump = Math.max(0, d.jump - dt * 2.5); });
    if (state.train) { const tr = state.train; if (tr.wait > 0) tr.wait -= dt; else { tr.x += 140 * dt; if (tr.x > RW + 450) { tr.x = -380; tr.wait = 9; } } L.items.forEach(b => { if (b.t === 'xing') { const near = tr.wait <= 0 && tr.x > b.x - 300 && tr.x - 330 < b.x + 120; b.down = Math.max(0, Math.min(1, (b.down || 0) + (near ? dt * 1.5 : -dt * 1.2))); } }); }
    for (let i = state.vehicles.length - 1; i >= 0; i--) {
      const v = state.vehicles[i]; const D_ = VEH[v.type];
      if (v.leaving) { v.alpha -= dt * 3; if (v.alpha <= 0) { leaveStation(v); state.vehicles.splice(i, 1); } continue; }
      if (v.alpha < 1) v.alpha = Math.min(1, v.alpha + dt * 4);
      if (v.bounce > 0) v.bounce = Math.max(0, v.bounce - dt * 3); if (v.siren > 0) v.siren -= dt; if (v.shine > 0) v.shine -= dt; if (v.dig > 0) v.dig -= dt;
      if (v.type === 'heli') v.rot += dt * (v.z > 1 || v.path ? 26 : 3);
      if (v.path) { v.path.t += dt; const q = v.path.t / v.path.d; const [x, y, z, a] = pathAt(v.path, q); v.x = x; v.y = y; v.z = z; v.a = a; v.tx = x; v.ty = y; v.ta = a; v.tz = 0; if (q >= 1) v.path = null; continue; }
      if (v.drive) { const d = v.drive; d.v = Math.min(d.max, d.v + dt * 420); const ds = d.v * dt; d.s += ds * d.dir; d.left -= ds; const [x, y, tan] = roadAt(d.r, d.s); const a = d.dir > 0 ? tan : tan + Math.PI; const o = laneOff(d.r); v.tx = x - Math.sin(a) * o; v.ty = y + Math.cos(a) * o; v.ta = a; v.snapK = 1; if (d.left <= 0) { v.drive = null; v.snapK = .2; const s = stationNear(v.tx, v.ty, 60); if (s) enterStation(v, s); } }
      if (!D_.fly && !v.drive && !v.off && (v.roadT = (v.roadT || 0) - dt) <= 0) { v.roadT = .4; if (!(v.heldT && performance.now() - v.heldT < 400)) { const n = nearGround(v.tx, v.ty); if (n && n.d > Math.max(10, n.r.w / 2 - 4)) { const lp = lanePoint(n, v.ta != null ? v.ta : v.a); v.tx = lp[0]; v.ty = lp[1]; v.ta = lp[2]; v.snapK = Math.min(v.snapK || .16, .16); if (v.inSt && Math.hypot(lp[0] - v.inSt.spot[0], lp[1] - v.inSt.spot[1]) > 80) leaveStation(v); } } } // rugroads-20261108: any car that ends up off the road rolls back onto it
      const k = 1 - Math.pow(1 - Math.min(.95, v.snapK), dt * 60); v.x += (v.tx - v.x) * k; v.y += (v.ty - v.y) * k; v.a += angDiff(v.ta, v.a) * Math.min(1, k * 1.3);
      v.z += ((v.tz || 0) - v.z) * Math.min(1, dt * 6);
    }
  }
  // ---------- UI ----------
  const IC = {
    tidy: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 26h20"/><path d="M19 5l7 7-9 9h-5l-4-4z" fill="currentColor" fill-opacity=".18"/><path d="M12.5 11.5l7 7"/></svg>',
    moon: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M24 20.5A10 10 0 0 1 12 8a10 10 0 1 0 12 12.5z" fill="currentColor" fill-opacity=".2"/></svg>',
    sun: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="16" cy="16" r="6" fill="currentColor" fill-opacity=".2"/><path d="M16 3v4M16 25v4M3 16h4M25 16h4M6.8 6.8l2.8 2.8M22.4 22.4l2.8 2.8M6.8 25.2l2.8-2.8M22.4 9.6l2.8-2.8"/></svg>',
  };
  const FSI = { on: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12V5h7M20 5h7v7M27 20v7h-7M12 27H5v-7"/></svg>', off: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v7H5M27 12h-7V5M20 27v-7h7M5 20h7v7"/></svg>' };
  let started = false;
  const titleIcon = `<canvas class="rc-ti" width="220" height="220" style="width:110px;height:110px"></canvas>`;
  const K = littleKit(stage, P, { title: 'Play Rug Cars', icon: titleIcon, blurb: 'Pick a rug and drive your cars around a little 3D town!', onStart() { started = true; fit(); showPicker(true); } });
  const st = document.createElement('style'); st.textContent = `
  .rc-boxEl{position:relative;width:100%;height:420px;margin:0 auto;border-radius:22px;overflow:hidden;touch-action:none;boxEl-shadow:0 10px 24px rgba(1,75,84,.16);background:${BR ? '#eef1f1' : '#ead7b4'}}
  .rc-c{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
  .rc-tray{display:flex;gap:10px;margin:12px auto 0;overflow-x:auto;overflow-y:hidden;padding:4px 2px 8px;touch-action:pan-x;scrollbar-width:none;-webkit-overflow-scrolling:touch}
  .rc-tray::-webkit-scrollbar{display:none}
  .rc-t{flex:0 0 96px;min-width:96px;height:96px;border-radius:20px;border:0;background:#eef7f8;boxEl-shadow:0 2px 0 #b3dde2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font:800 11.5px Manrope,system-ui,sans-serif;color:#014b54;touch-action:pan-x;cursor:grab;padding:0;line-height:1.1}
  .rc-t canvas{width:84px;height:60px;pointer-events:none}.rc-t span{pointer-events:none;white-space:nowrap}.rc-t:active{background:#d9eef0}
  .rc-pick{position:absolute;inset:0;z-index:15;display:none;align-items:center;justify-content:center;background:rgba(1,75,84,.5);border-radius:22px;padding:10px;overflow:auto}
  .rc-pick.on{display:flex}
  .rc-pk{background:#fff;border-radius:26px;padding:16px;boxEl-shadow:0 18px 50px rgba(0,0,0,.25);display:flex;flex-wrap:wrap;gap:10px;justify-content:center;max-width:820px}
  .rc-zm{position:absolute;right:10px;bottom:10px;z-index:6;display:flex;flex-direction:column;gap:8px}
  .rc-zm button{width:56px;height:56px;border-radius:18px;border:0;background:rgba(255,255,255,.92);color:#014b54;box-shadow:0 3px 10px rgba(1,75,84,.22);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;touch-action:manipulation}
  .rc-zm button svg{width:30px;height:30px;pointer-events:none}.rc-zm button:active{background:#d9eef0}.rc-zm button[disabled]{opacity:.4}
  .rc-hint{position:absolute;left:50%;top:12px;transform:translateX(-50%);z-index:6;background:rgba(1,75,84,.88);color:#fff;font:800 15px Manrope,system-ui,sans-serif;padding:10px 16px;border-radius:16px;pointer-events:none;white-space:nowrap;transition:opacity .6s;opacity:0}
  .rc-hint.on{opacity:1}
  .rc-pk h4{width:100%;margin:0 0 2px;text-align:center;font:400 30px Gilda,Georgia,serif;color:#014b54}
  .rc-rb{width:178px;border:0;border-radius:20px;background:#eef7f8;boxEl-shadow:0 2px 0 #b3dde2;padding:8px 6px 7px;display:flex;flex-direction:column;align-items:center;gap:5px;font:800 14px Manrope,system-ui,sans-serif;color:#014b54;cursor:pointer}
  .rc-rb canvas{width:164px;height:${Math.round(164 * CHL / CWL)}px;border-radius:12px;pointer-events:none}.rc-rb.on{background:#017785;color:#fff;boxEl-shadow:0 2px 0 #014b54}
  .rc-btn.rc-bar-rug canvas{width:46px;height:${Math.round(46 * CHL / CWL)}px;border-radius:7px}
  @media (max-width:500px){.rc-root .rc-btn{min-width:60px;min-height:62px;padding:4px 6px;border-radius:17px}.rc-root .rc-btn svg{width:28px;height:28px}.rc-root .rc-bar{gap:7px}.rc-rb{width:108px;padding:6px 4px 5px;font-size:12px}.rc-rb canvas{width:98px;height:${Math.round(98 * CHL / CWL)}px}.rc-zm button{width:48px;height:48px;border-radius:15px}.rc-zm{right:7px;bottom:7px;gap:6px}.rc-hint{font-size:13px;padding:8px 12px}.rc-pk{padding:10px;gap:6px}.rc-pk h4{font-size:22px}.rc-t{flex-basis:84px;min-width:84px;height:84px}.rc-t canvas{width:72px;height:52px}}
  /* rugcars4-20261108: turned sideways (landscape) the rug goes full screen: the site header and tabs are covered, the buttons and the car tray float over the rug */
  html.rc-fs-on,html.rc-fs-on body{overflow:hidden!important;overscroll-behavior:none}
  .rc-root.rc-fs{position:fixed;left:0;top:0;right:0;bottom:0;z-index:50;width:auto;height:auto;max-width:none;margin:0;background:${BR ? '#eef1f1' : '#ead7b4'}}
  .rc-fs .rc-boxEl{position:absolute;left:0;top:0;right:0;bottom:0;width:100%!important;height:100%!important;max-width:none;margin:0;border-radius:0;box-shadow:none}
  /* rugfull-20261108: the box is sized by CSS (never a px width), so a rotate can't leave it at the old size or make the page wider than the screen */
  .rc-boxEl{max-width:100%}
  .rc-fs .rc-bar{position:absolute;z-index:8;top:max(10px,env(safe-area-inset-top,0px));left:max(10px,env(safe-area-inset-left,0px));margin:0;flex-wrap:nowrap;gap:8px;pointer-events:none}
  .rc-fs .rc-bar>*{pointer-events:auto}.rc-fs .rc-sp{display:none}
  .rc-fs .rc-btn{min-width:60px;min-height:60px;padding:4px 6px;border-radius:18px;background:rgba(255,255,255,.93);box-shadow:0 3px 12px rgba(1,40,45,.22)}.rc-fs .rc-btn svg{width:27px;height:27px}.rc-fs .rc-btn.on{background:#017785}
  .rc-fs .rc-tray{position:absolute;z-index:7;left:max(10px,env(safe-area-inset-left,0px));right:calc(max(10px,env(safe-area-inset-right,0px)) + 70px);bottom:max(10px,env(safe-area-inset-bottom,0px));margin:0;max-width:none!important;padding:6px;gap:7px;border-radius:22px;background:rgba(255,255,255,.78);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);box-shadow:0 4px 16px rgba(1,40,45,.18)}
  .rc-fs .rc-t{flex-basis:74px;min-width:74px;height:74px;border-radius:17px;font-size:10.5px}.rc-fs .rc-t canvas{width:64px;height:46px}
  .rc-fs .rc-zm{right:max(10px,env(safe-area-inset-right,0px));bottom:max(10px,env(safe-area-inset-bottom,0px))}
  .rc-fs .rc-pick{border-radius:0}.rc-fs .rc-hint{top:max(84px,calc(env(safe-area-inset-top,0px) + 80px))}
  .rc-btn[data-k=fs]{display:none}.rc-land .rc-btn[data-k=fs]{display:inline-flex}
  @media (max-height:500px){.rc-fs .rc-btn{min-width:50px;min-height:50px;border-radius:15px;font-size:10.5px}.rc-fs .rc-btn svg{width:23px;height:23px}.rc-fs .rc-bar{gap:6px;top:max(7px,env(safe-area-inset-top,0px))}.rc-fs .rc-t{flex-basis:62px;min-width:62px;height:62px}.rc-fs .rc-t canvas{width:54px;height:38px}.rc-fs .rc-tray{padding:4px;bottom:max(6px,env(safe-area-inset-bottom,0px));right:calc(max(10px,env(safe-area-inset-right,0px)) + 58px)}.rc-fs .rc-zm{gap:5px}.rc-fs .rc-zm button{width:44px;height:44px;border-radius:14px}.rc-fs .rc-zm button svg{width:24px;height:24px}.rc-fs .rc-rb{width:128px}.rc-fs .rc-rb canvas{width:118px;height:${Math.round(118 * CHL / CWL)}px}.rc-fs .rc-pk{padding:10px;gap:7px}.rc-fs .rc-pk h4{font-size:22px}}`;
  stage.appendChild(st);
  const boxEl = document.createElement('div'); boxEl.className = 'rc-boxEl'; boxEl.innerHTML = '<canvas class="rc-c" aria-label="Play rug with roads and buildings. Drag cars along the roads. Drag the rug to move around, pinch or use plus and minus to zoom."></canvas>'
    + '<div class="rc-zm"><button data-z="in" aria-label="Zoom in"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><path d="M16 7v18M7 16h18"/></svg></button><button data-z="out" aria-label="Zoom out"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><path d="M7 16h18"/></svg></button><button data-z="all" aria-label="Fit the rug to the screen"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 11V5h6M21 5h6v6M27 21v6h-6M11 27H5v-6"/><rect x="10" y="10" width="12" height="12" rx="2" fill="currentColor" fill-opacity=".18"/></svg></button></div><div class="rc-hint">Drag the rug to move around · pinch to zoom</div>';
  const tray = document.createElement('div'); tray.className = 'rc-tray'; tray.setAttribute('aria-label', 'Vehicles');
  const pick = document.createElement('div'); pick.className = 'rc-pick'; pick.innerHTML = '<div class="rc-pk"><h4>Pick a rug</h4></div>';
  K.root.appendChild(boxEl); K.root.appendChild(tray); K.root.appendChild(pick);
  const CV = boxEl.querySelector('canvas'), CX = CV.getContext('2d');
  const zmEl = boxEl.querySelector('.rc-zm'), hintEl = boxEl.querySelector('.rc-hint');
  function updZoomBtns() { if (!zmEl) return; const a = zmEl.querySelector('[data-z=in]'), b = zmEl.querySelector('[data-z=out]'), c = zmEl.querySelector('[data-z=all]'); a.disabled = cam.s >= sMax() - 1e-3; b.disabled = cam.s <= sWhole() + 1e-3; c.dataset.whole = ''; c.setAttribute('aria-label', 'Fit the rug to the screen'); }
  zmEl.addEventListener('pointerdown', e => e.stopPropagation());
  zmEl.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || !started) return; K.sfx('click'); const z = b.dataset.z;
    if (z === 'in') zoomBy(1.3); else if (z === 'out') zoomBy(1 / 1.3); else { camUser = false; camReset(); } }); // rugfull-20261108: the fit button fits the rug to the full screen (and centres it)
  boxEl.addEventListener('wheel', e => { if (!started || !state.rug) return; e.preventDefault(); const r = CV.getBoundingClientRect(); if (e.ctrlKey || Math.abs(e.deltaY) > Math.abs(e.deltaX) && !e.shiftKey) zoomAt(cam.s * Math.exp(-e.deltaY * .0025), e.clientX - r.left, e.clientY - r.top); else { cam.x += (e.deltaX || e.deltaY) / cam.s; camClamp(); camUser = true; } }, { passive: false });
  ['gesturestart', 'gesturechange'].forEach(t => boxEl.addEventListener(t, e => e.preventDefault()));
  let hintDone = false; function showHint() { if (hintDone) return; hintDone = true; try { if (sessionStorage.getItem('rp:rugcars:hint')) return; sessionStorage.setItem('rp:rugcars:hint', '1'); } catch (e) { } setTimeout(() => { hintEl.classList.add('on'); setTimeout(() => hintEl.classList.remove('on'), 3600); }, 900); }
  const rugBtn = K.button({ k: 'rug', icon: `<canvas width="92" height="${Math.round(92 * CHL / CWL)}"></canvas>`, label: 'Rugs', on() { showPicker(!pick.classList.contains('on')); } }); rugBtn.classList.add('rc-bar-rug');
  const nightBtn = K.button({ k: 'night', icon: IC.moon, label: 'Night', on() { nightT = nightT ? 0 : 1; nightBtn.innerHTML = (nightT ? IC.sun : IC.moon) + `<span>${nightT ? 'Day' : 'Night'}</span>`; nightBtn.classList.toggle('on', !!nightT); } });
  K.button({ k: 'tidy', icon: IC.tidy, label: 'Tidy up', on() { state.vehicles.forEach(v => { v.leaving = 1; }); K.sfx('whoosh'); } });
  const fsBtn = K.button({ k: 'fs', icon: FSI.on, label: 'Full screen', on() { fsOff = fsOn; if (!fsOn) fsOff = false; camUser = false; fit(); } });
  function thumbVehicle(c, type) { const g = c.getContext('2d'); const D_ = VEH[type]; const keep = X; X = g; const sc = Math.min(1.25, (c.width * .78) / (D_.L * .95 + D_.W * .5)); g.setTransform(sc, 0, 0, sc, c.width / 2 - (OX) * sc, c.height * .62 - OY * sc); const t0 = T; T = .2; const v = { type, x: 0, y: 0, z: 0, a: -.5, rot: .5, siren: 0, shine: 0, col: C.red }; drawVehicle(v); T = t0; X = keep; }
  VORDER.forEach(type => { const b = document.createElement('button'); b.className = 'rc-t'; b.dataset.v = type; b.setAttribute('aria-label', VEH[type].name); b.innerHTML = `<canvas width="168" height="120"></canvas><span>${VEH[type].name}</span>`; tray.appendChild(b); thumbVehicle(b.querySelector('canvas'), type); trayDrag(b, type); });
  const pk = pick.querySelector('.rc-pk');
  LAYOUTS.forEach(L => { const b = document.createElement('button'); b.className = 'rc-rb'; b.dataset.rug = L.id; b.setAttribute('aria-label', L.name + ' rug'); b.innerHTML = `<canvas width="264" height="${Math.round(264 * CHL / CWL)}"></canvas><span>${L.name}</span>`; pk.appendChild(b); b.addEventListener('click', () => { K.sfx('pop'); setRug(L.id); showPicker(false); showHint(); }); });
  let thumbsDone = false;
  function paintThumbs() { if (thumbsDone) return; thumbsDone = true; pk.querySelectorAll('.rc-rb').forEach(b => { const L = LAYOUTS.find(l => l.id === b.dataset.rug); const c = b.querySelector('canvas'); c.getContext('2d').drawImage(rugThumb(L), 0, 0, c.width, c.height); }); }
  pick.addEventListener('click', e => { if (e.target === pick && state.rug) showPicker(false); });
  function showPicker(on) { if (on) paintThumbs(); pick.classList.toggle('on', !!on); pk.querySelectorAll('.rc-rb').forEach(b => b.classList.toggle('on', !!state.rug && b.dataset.rug === state.rug.id)); }
  { const tc = K.ov.querySelector('.rc-ti'); if (tc) { const keep = X; X = tc.getContext('2d'); X.setTransform(1, 0, 0, 1, 0, 0); X.fillStyle = BR ? '#d3e6e1' : '#93cf6c'; X.beginPath(); X.roundRect ? X.roundRect(10, 30, 200, 170, 26) : X.rect(10, 30, 200, 170); X.fill(); X.strokeStyle = BR ? '#017785' : '#2f7fd6'; X.lineWidth = 10; X.stroke(); X.setTransform(1.15, 0, 0, 1.15, 110 - OX * 1.15 - 34, 150 - OY * 1.15 - 40); const v = { type: 'fire', x: 70, y: 40, z: 0, a: -.45, rot: 0, siren: 0, shine: 0 }; const v2 = { type: 'car', x: 40, y: 110, z: 0, a: -.45, col: C.red, siren: 0, shine: 0 }; BUILD.house({ x: -10, y: -60, w: 60, d: 46, h: 34, seed: 3 }); tree(110, -20, .9); drawVehicle(v); drawVehicle(v2); X = keep; } }
  // ---------- sizing ----------
  let cw = 0, chh = 0, dpr = 1, bg = null, bgKey = '', bk = 1, zoomT = 0, VIEW = [0, 0, CWL, CHL];
  // rugcars3-20261108: camera over the big rug. cam.s = CSS px per logical unit, (cam.x, cam.y) = logical point at the top-left of the view
  const cam = { s: 1, x: 0, y: 0 }; let camUser = false;
  const CY0 = 56; let CHV = CHL - CY0; // logical rows above CY0 are empty floor (only the tallest top-row towers reach that high)
  // rugcars4: in full screen the floating bar (top) and car tray (bottom) cover the edges, so the camera may look a little past the rug's back and front edges to bring them clear
  let insT = 0, insB = 0; function measureIns() { if (!fsOn) { insT = insB = 0; return; } const r = boxEl.getBoundingClientRect(); const bb = K.bar.getBoundingClientRect(), tb = tray.getBoundingClientRect(); insT = Math.max(0, Math.min(140, bb.bottom - r.top + 6 - CY0 * 0)); insB = Math.max(0, Math.min(160, r.bottom - tb.top + 6)); }
  const sCover = () => Math.max(cw / CWL, chh / CHV), sWhole = () => sCover() /* rugfull-20261108: the rug always fills the screen; zooming out stops there */, sMax = () => Math.max(1.45, sCover() * 1.6);
  function camClamp() {
    cam.s = Math.max(sWhole(), Math.min(sMax(), cam.s)); const vw = cw / cam.s, vh = chh / cam.s;
    const pT = insT / cam.s, pB = insB / cam.s; cam.x = vw >= CWL ? (CWL - vw) / 2 : Math.max(0, Math.min(CWL - vw, cam.x)); cam.y = vh >= CHV + pT + pB ? CY0 - pT + (CHV + pT + pB - vh) / 2 : Math.max(CY0 - pT, Math.min(CHL + pB - vh, cam.y));
  }
  function camReset() { if (!cw) return; cam.s = sCover(); cam.x = (CWL - cw / cam.s) / 2; cam.y = CY0 + (CHV - chh / cam.s) / 2; camClamp(); updZoomBtns(); }
  function zoomAt(ns, px, py) { // px,py: CSS px inside the box
    const lx = px / cam.s + cam.x, ly = py / cam.s + cam.y; cam.s = Math.max(sWhole(), Math.min(sMax(), ns)); cam.x = lx - px / cam.s; cam.y = ly - py / cam.s; camClamp(); camUser = true; zoomT = performance.now(); updZoomBtns();
  }
  function zoomBy(f) { zoomAt(cam.s * f, cw / 2, chh / 2); }
  function viewWorld() { const x0 = cam.x - OX, x1 = cam.x + cw / cam.s - OX; const y0 = (cam.y - OY) / KY, y1 = (cam.y + chh / cam.s - OY) / KY; return [Math.max(0, x0), Math.max(0, y0), Math.min(RW, x1), Math.min(RD, y1)]; }
  function inView(x, y, m) { const v = viewWorld(); m = m || 0; return x > v[0] + m && x < v[2] - m && y > v[1] + m && y < v[3] - m; }
  function viewRoad(L) { const ok = L.roads.filter(r => !r.runway && !r.taxi); let best = null, bn = 0; ok.forEach(r => { let n = 0; for (let i = 0; i < r.pts.length; i += 3) if (inView(r.pts[i][0], r.pts[i][1], 60)) n++; if (n > bn) { bn = n; best = r; } }); return best || mainRoad(L); }
  // rugcars4: the ground layer is baked in tiles (each under 4000 px), so the mega rug stays sharp; it is baked once at its top sharpness and never re-baked on zoom
  function wantBk() { const L = state.rug; if (L && L.big) return Math.max(.5, Math.min(dpr * sMax(), 2, Math.sqrt(1.3e7 / (CWL * CHL)))); return Math.max(.5, Math.min(cam.s * dpr, 4096 / CWL, Math.sqrt(8.4e6 / (CWL * CHL)))); }
  // rugcars4-20261108 + rugfull-20261108: full screen when the device is sideways (all rugs); the Exit full screen button keeps it small until the next time the toy opens sideways
  let fsOn = false, fsOff = false;
  // rugfull-20261108: iPad Safari can report the old innerWidth/innerHeight for a while after a rotate; the orientation media query and the page width are read too
  const mqLand = window.matchMedia ? window.matchMedia('(orientation: landscape)') : null;
  const isLand = () => { const de = document.documentElement, vw = Math.max(window.innerWidth || 0, de.clientWidth || 0), vh = window.innerHeight || de.clientHeight || 0; const land = mqLand ? mqLand.matches : vw > vh; return land && vw >= 560; };
  function setFs(on) { K.root.classList.toggle('rc-land', started && isLand()); if (on === fsOn) return; fsOn = on; K.root.classList.toggle('rc-fs', on); document.documentElement.classList.toggle('rc-fs-on', on); fsBtn.innerHTML = (on ? FSI.off : FSI.on) + `<span>${on ? 'Small' : 'Full screen'}</span>`; fsBtn.setAttribute('aria-label', on ? 'Exit full screen' : 'Full screen'); }
  function fit() {
    if (!document.body.contains(K.root)) { document.documentElement.classList.remove('rc-fs-on'); return; }
    if (!isLand()) fsOff = false;
    setFs(started && isLand() && !fsOff);
    if (fsOn) { boxEl.style.width = ''; boxEl.style.height = ''; tray.style.maxWidth = ''; measureIns(); size(); return; }
    insT = insB = 0;
    const r0 = K.root.getBoundingClientRect(); const vh = window.innerHeight; const hd = document.querySelector('header.top'); const hh = hd && /sticky|fixed/.test(getComputedStyle(hd).position) ? hd.offsetHeight : 0;
    const rootTop = r0.top + window.scrollY, boxOff = boxEl.getBoundingClientRect().top - r0.top; const top = started ? hh + 8 + boxOff + window.scrollY : boxEl.getBoundingClientRect().top + window.scrollY;
    if (started) { const want = Math.max(0, rootTop - hh - 8); if (Math.abs(window.scrollY - want) > 2) window.scrollTo(0, want); } const tb = document.querySelector('.tabbar'); let tbH = 0; if (tb) { const cs = getComputedStyle(tb); if (cs.display !== 'none' && cs.visibility !== 'hidden') tbH = tb.getBoundingClientRect().height; }
    const trayH = tray.getBoundingClientRect().height + 14; const avail = vh - top - trayH - tbH - 34; const maxW = r0.width || stage.clientWidth || 360;
    const w = Math.floor(Math.max(260, maxW)); const s0 = Math.max(w / CWL, Math.min(avail / CHV, .8)); const h = Math.floor(Math.max(230, Math.min(avail, CHV * s0)));
    boxEl.style.width = '100%'; boxEl.style.height = h + 'px'; tray.style.maxWidth = maxW + 'px'; size();
  }
  function size() { const r = boxEl.getBoundingClientRect(); if (!r.width) return; dpr = Math.min(2, window.devicePixelRatio || 1); cw = r.width; chh = r.height; CV.width = Math.round(cw * dpr); CV.height = Math.round(chh * dpr); if (!camUser) camReset(); else { camClamp(); updZoomBtns(); } }
  let tiles = [];
  function rebuildBg() { const L = state.rug; bgKey = L.id; bk = wantBk(); const TW = Math.ceil(CWL * bk), TH = Math.ceil(CHL * bk); const nx = Math.ceil(TW / 3900), ny = Math.ceil(TH / 3900); const M = 3;
    const keepC = tiles.map(t => t.c); if (bg && !keepC.includes(bg)) keepC.unshift(bg); bg = null; tiles = [];
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x0 = Math.floor(TW * i / nx) / bk, x1 = Math.floor(TW * (i + 1) / nx) / bk, y0 = Math.floor(TH * j / ny) / bk, y1 = Math.floor(TH * (j + 1) / ny) / bk;
      const c = keepC.shift() || document.createElement('canvas'); const ox = Math.max(0, x0 - M), oy = Math.max(0, y0 - M); c.width = Math.ceil((Math.min(CWL, x1 + M) - ox) * bk); c.height = Math.ceil((Math.min(CHL, y1 + M) - oy) * bk);
      const g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); const st0 = g.setTransform.bind(g); g.setTransform = (a, b_, c_, d, e, f) => st0(a, b_, c_, d, e - ox * bk, f - oy * bk);
      drawGround(g, L, bk, false); g.setTransform = st0; tiles.push({ c, ox, oy, x0, y0, x1: i === nx - 1 ? CWL : x1 + .75, y1: j === ny - 1 ? CHL : y1 + .75 }); }
    bg = tiles[0].c; }
  // ---------- input ----------
  const drags = new Map(); let lastTap = { id: 0, t: 0 };
  const toLog = (cx, cy) => { const r = CV.getBoundingClientRect(); return [(cx - r.left) / cam.s + cam.x, (cy - r.top) / cam.s + cam.y]; };
  const toWorld = (cx, cy, z) => { const [lx, ly] = toLog(cx, cy); z = z || 0; return [lx - OX - ZX * z, (ly - OY + ZY * z) / KY]; };
  const toClient = (x, y, z) => { const r = CV.getBoundingClientRect(); return [r.left + (PX(x, z || 0) - cam.x) * cam.s, r.top + (PY(y, z || 0) - cam.y) * cam.s]; };
  function hitVehicle(cx, cy) { const pxS = cam.s || 1; const pad = Math.max(10, 16 / pxS); let best = null, bk = -1e9; state.vehicles.forEach(v => { if (v.leaving) return; const D_ = VEH[v.type]; const [x, y] = toWorld(cx, cy, v.z + D_.h * .45); const dx = x - v.x, dy = y - v.y; const c = Math.cos(-v.a), s = Math.sin(-v.a); const lx = dx * c - dy * s, ly = dx * s + dy * c; const hw = v.type === 'plane' ? 30 : D_.W / 2; if (Math.abs(lx) < D_.L / 2 + pad && Math.abs(ly) < hw + pad * 1.2) { const k = v.z > 30 ? 5000 : v.x * .25 + v.y; if (k > bk) { bk = k; best = v; } } }); return best; }
  function itemBox(b) { if (b.w) { const h = (b.h || 20) + (['house', 'school', 'garage', 'barn', 'farmhouse', 'villa'].includes(b.t) ? 30 : 6) + (b.t === 'bakery' ? 50 : 0); const xs = [], ys = []; [[b.x, b.y], [b.x + b.w, b.y], [b.x, b.y + b.d], [b.x + b.w, b.y + b.d]].forEach(([x, y]) => [0, h].forEach(z => { xs.push(PX(x, z)); ys.push(PY(y, z)); })); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; } const H = { ctower: 160, silo: 140, windmill: 120, crane: 230, lifeguard: 70, tlight: 75, umbrella: 45, boat: 50, dirt: 30, animal: 26, xing: 30, lamp: 52 }[b.t] || 30; const r = { ctower: 26, silo: 26, windmill: 30, crane: 22, dirt: 50, boat: 36, animal: 18 }[b.t] || 22; return [PX(b.x - r, H), PY(b.y - r, H), PX(b.x + r, 0), PY(b.y + r, 0)]; }
  function hitItem(cx, cy) { const [lx, ly] = toLog(cx, cy); const L = state.rug; let best = null, bk = -1e9; L.items.forEach(b => { if (['fence', 'cones', 'rails', 'stop', 'hydrant', 'bench', 'lounger'].includes(b.t)) return; const [x0, y0, x1, y1] = itemBox(b); if (lx > x0 - 6 && lx < x1 + 6 && ly > y0 - 6 && ly < y1 + 6) { const k = itemKey(b); if (k > bk) { bk = k; best = b; } } }); L.deco.forEach(d => { if (d.t !== 'tree') return; const p = p3(d.x, d.y, 26 * d.s); if (Math.hypot(lx - p[0], ly - p[1]) < 20 * d.s) { const k = d.x * .25 + d.y + 4; if (k > bk) { bk = k; best = d; } } }); return best; }
  function onDown(e) {
    if (!started || !state.rug || pick.classList.contains('on')) return; e.preventDefault(); K.ac();
    const v = hitVehicle(e.clientX, e.clientY);
    if (v && ![...drags.values()].some(d => d.v === v)) { try { CV.setPointerCapture(e.pointerId); } catch (er) { } const D_ = VEH[v.type]; const [x, y] = toWorld(e.clientX, e.clientY, v.z); v.drive = null; drags.set(e.pointerId, { v, ox: v.x - x, oy: v.y - y, sx: e.clientX, sy: e.clientY, t: performance.now(), moved: false, lx: x, ly: y }); return; }
    const b = hitItem(e.clientX, e.clientY); try { CV.setPointerCapture(e.pointerId); } catch (er) { }
    pans.set(e.pointerId, { b, sx: e.clientX, sy: e.clientY, x: e.clientX, y: e.clientY, t: performance.now(), moved: false });
    if (pans.size === 2) { const [p, q] = [...pans.values()]; pinch = { d: Math.hypot(p.x - q.x, p.y - q.y) || 1, s: cam.s, mx: (p.x + q.x) / 2, my: (p.y + q.y) / 2 }; pans.forEach(o => { o.b = null; o.moved = true; }); }
  }
  // rugcars3: drag empty rug = move around, two fingers = pinch zoom
  const pans = new Map(); let pinch = null;
  function panMove(e) {
    const o = pans.get(e.pointerId); if (!o) return false; e.preventDefault(); const dx = e.clientX - o.x, dy = e.clientY - o.y; o.x = e.clientX; o.y = e.clientY;
    if (!o.moved && Math.hypot(e.clientX - o.sx, e.clientY - o.sy) > 10) { o.moved = true; o.b = null; }
    if (pans.size >= 2 && pinch) { const [p, q] = [...pans.values()]; const d = Math.hypot(p.x - q.x, p.y - q.y) || 1, mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2; const r = CV.getBoundingClientRect();
      cam.x -= (mx - pinch.mx) / cam.s; cam.y -= (my - pinch.my) / cam.s; pinch.mx = mx; pinch.my = my; zoomAt(pinch.s * d / pinch.d, mx - r.left, my - r.top); return true; }
    if (o.moved) { cam.x -= dx / cam.s; cam.y -= dy / cam.s; camClamp(); camUser = true; }
    return true;
  }
  function panUp(e) { const o = pans.get(e.pointerId); if (!o) return false; pans.delete(e.pointerId); if (pans.size < 2) pinch = null; if (o.b && !o.moved && Math.hypot(e.clientX - o.sx, e.clientY - o.sy) < 16) tapBuilding(o.b); return true; }
  // while a car is dragged near the edge of the view, the view follows it
  const edgeDr = new Set();
  function edgePan(dt) {
    edgeDr.forEach(d => { if (!d.v || d.v.leaving || !state.vehicles.includes(d.v)) { edgeDr.delete(d); return; } const r = CV.getBoundingClientRect(); const m = Math.min(70, cw * .09);
      const fx = d.cx < r.left + m ? -(1 - (d.cx - r.left) / m) : d.cx > r.right - m ? (1 - (r.right - d.cx) / m) : 0; const fy = d.cy < r.top + m ? -(1 - (d.cy - r.top) / m) : d.cy > r.bottom - m ? (1 - (r.bottom - d.cy) / m) : 0;
      if (!fx && !fy) return; const ox = cam.x, oy = cam.y; cam.x += Math.max(-1, Math.min(1, fx)) * 520 * dt / cam.s; cam.y += Math.max(-1, Math.min(1, fy)) * 420 * dt / cam.s; camClamp();
      if (cam.x !== ox || cam.y !== oy) { camUser = true; d.follow && d.follow(); } });
  }
  function onMove(e) {
    if (panMove(e)) return;
    const d = drags.get(e.pointerId); if (!d || !d.v) return; e.preventDefault(); d.cx = e.clientX; d.cy = e.clientY; if (!d.follow) { d.follow = () => { const z = VEH[d.v.type].fly ? d.v.z : 0; const [x, y] = toWorld(d.cx, d.cy, z); moveCar(d.v, x + d.ox, y + d.oy, x - d.lx, y - d.ly); d.lx = x; d.ly = y; }; } edgeDr.add(d);
    if (!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) > 9) { d.moved = true; if (d.v.path) d.v.path = null; if (VEH[d.v.type].fly) { d.v.tz = 55; } leaveStation(d.v); }
    if (!d.moved) return; const z = VEH[d.v.type].fly ? d.v.z : 0; const [x, y] = toWorld(e.clientX, e.clientY, z);
    moveCar(d.v, x + d.ox, y + d.oy, x - d.lx, y - d.ly); d.lx = x; d.ly = y;
  }
  function moveCar(v, fx, fy, mdx, mdy) {
    fx = Math.max(30, Math.min(RW - 30, fx)); fy = Math.max(30, Math.min(RD + 120, fy));
    if (Math.hypot(mdx, mdy) > 1.2) v.head = Math.atan2(mdy, mdx);
    const heading = v.head != null ? v.head : v.a;
    if (VEH[v.type].fly) { v.tx = fx; v.ty = Math.min(RD - 30, fy); v.ta = heading; v.snapK = .5; v.off = fy > RD - 10; return; }
    v.heldT = performance.now();
    // rugroads-20261108: dragged past the front edge of the rug = take the car away (as before); anywhere else the car stays on the road, sliding along the edge when the finger leaves it
    if (fy > RD + 40) { v.tx = fx; v.ty = Math.min(RD + 60, fy); v.ta = heading; v.snapK = .5; v.off = true; return; }
    v.off = false;
    const n = nearGround(fx, Math.min(RD, fy)); if (!n) { v.tx = fx; v.ty = Math.min(RD - 26, fy); v.ta = heading; v.snapK = .5; return; }
    const s = stationNear(fx, fy, 64);
    if (s) { const sn = nearGround(s.spot[0], s.spot[1]); if (sn && sn.d - sn.r.w / 2 < 45) { const lp = lanePoint(sn, s.spot[2] != null ? s.spot[2] : heading); v.tx = lp[0]; v.ty = lp[1]; v.ta = lp[2]; v.snapK = .3; v.edge = false; if (v.inSt !== s) enterStation(v, s); return; } }
    if (v.inSt) leaveStation(v);
    const c = roadClamp(n, fx, Math.min(RD, fy)); let tan = n.tan; if (Math.abs(angDiff(heading, tan)) > Math.PI / 2) tan += Math.PI;
    v.tx = c[0]; v.ty = c[1]; v.ta = c[2] || n.d > n.r.w * .3 ? tan : heading; v.snapK = .5;
    if (c[2] && !v.edge) { v.bounce = Math.max(v.bounce || 0, .45); } v.edge = c[2];
  }
  function settle(v) { if (v.off) { v.leaving = 1; K.sfx('pop'); return; } if (VEH[v.type].fly) { v.tz = 0; const L = state.rug; if (v.type === 'heli' && L.heli && Math.hypot(v.tx - L.heli[0], v.ty - L.heli[1]) < 80) { v.tx = L.heli[0]; v.ty = L.heli[1]; } return; } v.edge = false; if (!v.inSt) { const lp = laneNear(v.tx, v.ty, v.ta != null ? v.ta : v.a); if (lp) { v.tx = lp[0]; v.ty = lp[1]; v.ta = lp[2]; v.snapK = .16; } } }
  function onUp(e) {
    if (panUp(e)) return;
    const d = drags.get(e.pointerId); if (!d) return; drags.delete(e.pointerId); edgeDr.delete(d);
    if (d.b) { if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 16) tapBuilding(d.b); return; }
    const v = d.v;
    if (!d.moved && performance.now() - d.t < 500) {
      const now = performance.now();
      if (lastTap.id === v.id && now - lastTap.t < 450) { lastTap = { id: 0, t: 0 }; startDrive(v); }
      else { lastTap = { id: v.id, t: now }; v.bounce = 1; state.beeps++; voice(v.type); if (['fire', 'police', 'ambulance'].includes(v.type)) v.siren = 2.2; if (v.type === 'digger') v.dig = 2; if (v.type === 'heli' && !v.path) { v.tz = v.z > 5 ? 0 : 40; } }
      return;
    }
    settle(v);
  }
  CV.addEventListener('pointerdown', onDown); CV.addEventListener('pointermove', onMove); CV.addEventListener('pointerup', onUp); CV.addEventListener('pointercancel', onUp);
  let trayDragging = 0;
  const stopTouch = e => { if (e.target.closest && e.target.closest('.rc-tray') && !trayDragging) return; if (e.target.closest && e.target.closest('.rc-pick')) return; if (e.cancelable) e.preventDefault(); };
  K.root.addEventListener('touchmove', stopTouch, { passive: false });
  function trayDrag(b, type) {
    let td = null;
    b.addEventListener('pointerdown', e => { td = { id: e.pointerId, sx: e.clientX, sy: e.clientY, v: null }; });
    b.addEventListener('pointermove', e => {
      if (!td || td.id !== e.pointerId) return;
      const dy = e.clientY - td.sy, dx = e.clientX - td.sx;
      if (!td.v && dy < -14 && Math.abs(dy) > Math.abs(dx)) { if (!started) return; if (!state.rug) setRug('town'); showPicker(false); try { b.setPointerCapture(e.pointerId); } catch (er) { } const [x, y] = toWorld(e.clientX, e.clientY); td.v = addVehicle(type, x, Math.min(RD - 60, y), -Math.PI / 2); td.v.alpha = 1; if (VEH[type].fly) td.v.tz = 55; td.lx = x; td.ly = y; b._dragged = 1; trayDragging++; K.sfx('pop'); }
      if (td.v) { e.preventDefault(); const z = VEH[type].fly ? td.v.z : 0; const [x, y] = toWorld(e.clientX, e.clientY, z); moveCar(td.v, x, y, x - td.lx, y - td.ly); td.lx = x; td.ly = y; td.cx = e.clientX; td.cy = e.clientY; if (!td.follow) { const t_ = td; td.follow = () => { const z2 = VEH[type].fly ? t_.v.z : 0; const [x2, y2] = toWorld(t_.cx, t_.cy, z2); moveCar(t_.v, x2, y2, x2 - t_.lx, y2 - t_.ly); t_.lx = x2; t_.ly = y2; }; } if (e.clientY < CV.getBoundingClientRect().bottom - 4) edgeDr.add(td); }
    });
    const end = e => { if (!td || td.id !== e.pointerId) return; const v = td.v; edgeDr.delete(td); td = null; if (v) { trayDragging = Math.max(0, trayDragging - 1); settle(v); setTimeout(() => { b._dragged = 0; }, 60); } };
    b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end);
    b.addEventListener('click', () => { if (b._dragged) { b._dragged = 0; return; } if (!started) return; if (!state.rug) setRug('town'); showPicker(false); const v = addVehicle(type); K.sfx('pop'); setTimeout(() => voice(type), 140); v.bounce = 1; });
  }
  // ---------- loop ----------
  let raf = 0, lt = 0, alive = true;
  let fcN = 0; function sizeGuard() { // rugfull-20261108: twice a second, make sure full screen matches the way the device is held and the canvas matches the box
    if (!started) return; const want = isLand() && !fsOff; if (want !== fsOn || (!isLand() && fsOff)) { fit(); return; } const bw = boxEl.clientWidth, bh = boxEl.clientHeight; if (bw && (Math.abs(bw - cw) > 1 || Math.abs(bh - chh) > 1)) size(); }
  function loop(t) { if (!alive) return; if ((++fcN % 30) === 0) { try { sizeGuard(); } catch (e) { } } const dt = Math.min(.05, lt ? (t - lt) / 1000 : .016); lt = t; try { frame(dt); } catch (e) { console.error(e); alive = false; return; } raf = requestAnimationFrame(loop); }
  let rzT = []; const onResize = () => { fit(); rzT.forEach(clearTimeout); rzT = [120, 350, 800, 1500].map(ms => setTimeout(() => { if (alive) fit(); }, ms)); }; // rugfull-20261108: refit a few times while the rotate settles
  window.addEventListener('resize', onResize); window.addEventListener('orientationchange', onResize); const vv = window.visualViewport; if (vv) vv.addEventListener('resize', onResize); if (mqLand) { if (mqLand.addEventListener) mqLand.addEventListener('change', onResize); else if (mqLand.addListener) mqLand.addListener(onResize); }
  // rugcars4: refit whenever the page area changes width (rotation in the iPad app, split view, a late layout), so the rug never stays stuck at an old width
  let roW = 0; const ro = 'ResizeObserver' in window ? new ResizeObserver(() => { const w = Math.round(stage.getBoundingClientRect().width); if (w && Math.abs(w - roW) > 1) { roW = w; fit(); } }) : null; if (ro) ro.observe(stage);
  // rugfull-20261108: the canvas follows the box's real size, whatever changed it
  const ro2 = 'ResizeObserver' in window ? new ResizeObserver(() => { const r = boxEl.getBoundingClientRect(); if (r.width && (Math.abs(r.width - cw) > 1 || Math.abs(r.height - chh) > 1)) size(); }) : null; if (ro2) ro2.observe(boxEl);
  setRug('town'); state.vehicles.forEach(v => v.leaving = 0);
  requestAnimationFrame(() => { fit(); raf = requestAnimationFrame(loop); });
  stage._rugcars = { roadGap: v => { const n = nearGround(v.x, v.y); return n ? n.d - n.r.w / 2 : null; }, get fs() { return fsOn; }, fit, state, cam, camReset, zoomBy, zoomAt, viewWorld, sWhole, sCover, get bgk() { return bk; }, snap: (id, w) => rugThumb(LAYOUTS.find(l => l.id === id), w).toDataURL('image/png'), toClient, toWorld, setRug, addVehicle, startDrive, tapBuilding, layouts: LAYOUTS, palette: BR ? 'brand' : 'full', itemBox, stationOf: id => state.rug.stations.find(s => s.t === id), get night() { return night; } };
  return { destroy() { alive = false; cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); window.removeEventListener('orientationchange', onResize); rzT.forEach(clearTimeout); if (vv) vv.removeEventListener('resize', onResize); if (mqLand) { if (mqLand.removeEventListener) mqLand.removeEventListener('change', onResize); else if (mqLand.removeListener) mqLand.removeListener(onResize); } if (ro) ro.disconnect(); if (ro2) ro2.disconnect(); document.documentElement.classList.remove('rc-fs-on'); K.destroy(); } };
}

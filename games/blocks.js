// Play Blocks (Little kids): drag chunky painted wooden blocks from the tray onto the floor and stack them. Towers topple
// gently with a soft thud. Tap a block to turn it, or twist it with two fingers. "Knock it down" rolls a beach ball through,
// "Clear" tidies up. Just for fun: no score, no win, no timer (never calls ctx.win/ctx.lose).
// Physics: a small rigid-body solver written for this toy (convex parts, SAT + clipping contacts, sequential impulses with
// warm starting, island sleeping) so stacks stand still and fall softly.
// build3d-20261108: 3D button (real 3D building, any side, gentle physics) + full-colour palette (Little kids colours setting).
let __KC = null; try { __KC = await import('../kidscolors.js'); } catch (e) { __KC = null; }
const kidsFull = () => { try { return !(__KC && __KC.kidsBrand && __KC.kidsBrand()); } catch (e) { return true; } };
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
  .${P}-tag{display:block;margin-top:10px;font:800 13px Manrope,sans-serif;color:#5d6b6e;letter-spacing:.02em}
  @media (max-width:500px){.${P}-bar{gap:6px;flex-wrap:nowrap}.${P}-btn{min-width:68px;min-height:72px;padding:6px 6px;font-size:11px;border-radius:18px}.${P}-btn svg{width:28px;height:28px}.${P}-sp{flex:1 1 0;min-width:0}}`;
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

const BRAND_PAL = [['#017785', '#01606b', '#2a9aa7'], ['#ffffff', '#c9d3d5', '#ffffff'], ['#b3dde2', '#86c2ca', '#d6eff2'], ['#8a979a', '#6b777a', '#a9b4b6'], ['#0d1517', '#000000', '#3a4547'], ['#d9eef0', '#a9cfd4', '#eef8f9'], ['#01606b', '#014b54', '#127c88']];
const FULL_PAL = [['#e5483f', '#b9302a', '#f2776f'], ['#f6c935', '#d39f12', '#fbe17f'], ['#2f7fe0', '#1f5fb0', '#6aa6ef'], ['#3db35a', '#2a8a42', '#73cf8b'], ['#f58a2c', '#c9661a', '#f9b06e'], ['#8a5cd6', '#6a3fb3', '#b292e6'], ['#ee6ea6', '#c94a83', '#f5a0c6'], ['#dcb27a', '#b38652', '#ecd0a6']];
let PAL = BRAND_PAL;
const R = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
// shape kinds: parts in local units (y down), drawn outline 'look'
export const KINDS = {
  cube: { label: 'Cube', parts: [R(-0.8, -0.8, 1.6, 1.6)] },
  brick: { label: 'Brick', parts: [R(-1.6, -0.6, 3.2, 1.2)] },
  plank: { label: 'Long', parts: [R(-2.6, -0.32, 5.2, 0.64)] },
  arch: { label: 'Arch', parts: [R(-1.6, -1.0, 3.2, 0.8), R(-1.6, -0.2, 0.8, 1.2), R(0.8, -0.2, 0.8, 1.2), [[-0.8, -0.2], [-0.35, -0.2], [-0.8, 0.25]], [[0.35, -0.2], [0.8, -0.2], [0.8, 0.25]]], look: 'arch' },
  tri: { label: 'Roof', parts: [[[-1.4, 0.7], [0, -0.9], [1.4, 0.7]]] },
  cyl: { label: 'Tube', parts: [R(-0.6, -1.25, 1.2, 2.5)], look: 'cyl' },
  bridge: { label: 'Bridge', parts: [R(-2.4, -0.7, 4.8, 0.6), R(-2.4, -0.1, 0.7, 0.8), R(1.7, -0.1, 0.7, 0.8), [[-1.7, -0.1], [-1.1, -0.1], [-1.7, 0.3]], [[1.1, -0.1], [1.7, -0.1], [1.7, 0.3]]], look: 'bridge' },
};
const TRAY = ['cube', 'brick', 'arch', 'tri', 'cyl', 'plank', 'bridge'];
const BALL = (() => { const p = []; for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; p.push([Math.cos(a) * 1.15, Math.sin(a) * 1.15]); } return p; })();

// ---------- physics ----------
const G = 24, SLOP = 0.01, BETA = 0.18, ITER = 12, SUB = 2;
function polyMass(v) { let A = 0, cx = 0, cy = 0, I = 0; for (let i = 0; i < v.length; i++) { const [x1, y1] = v[i], [x2, y2] = v[(i + 1) % v.length]; const c = x1 * y2 - x2 * y1; A += c; cx += (x1 + x2) * c; cy += (y1 + y2) * c; I += c * (x1 * x1 + x1 * x2 + x2 * x2 + y1 * y1 + y1 * y2 + y2 * y2); } A /= 2; return { A: Math.abs(A), cx: cx / (6 * A), cy: cy / (6 * A), I: Math.abs(I / 12) }; }
function makeBody(parts, density, opts) {
  parts = parts.map(p => { const m = polyMass(p); const ccw = (() => { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return s; })(); return ccw < 0 ? p.slice().reverse() : p.slice(); });
  // y-down coords: "ccw" by the formula above means clockwise on screen; normals below assume this winding
  let M = 0, cx = 0, cy = 0; parts.forEach(p => { const m = polyMass(p); M += m.A; cx += m.cx * m.A; cy += m.cy * m.A; }); cx /= M; cy /= M;
  parts = parts.map(p => p.map(([x, y]) => [x - cx, y - cy]));
  let I = 0; parts.forEach(p => { const m = polyMass(p); I += m.I; }); // about the new origin (polyMass I is about origin)
  const mass = M * density, inertia = I * density;
  const b = { x: 0, y: 0, a: 0, vx: 0, vy: 0, w: 0, invM: density ? 1 / mass : 0, invI: density ? 1 / inertia : 0, m0: density ? 1 / mass : 0, i0: density ? 1 / inertia : 0, parts, com: [cx, cy], wv: [], sleep: false, st: 0, id: 0, r: 0, ...opts };
  parts.forEach(p => p.forEach(([x, y]) => b.r = Math.max(b.r, Math.hypot(x, y))));
  b.norms = parts.map(p => p.map((v, i) => { const q = p[(i + 1) % p.length]; const ex = q[0] - v[0], ey = q[1] - v[1], l = Math.hypot(ex, ey); return [ey / l, -ex / l]; }));
  return b;
}
function xf(b) { const c = Math.cos(b.a), s = Math.sin(b.a); b.wp = b.parts.map(p => p.map(([x, y]) => [b.x + c * x - s * y, b.y + s * x + c * y])); b.wn = b.norms.map(p => p.map(([x, y]) => [c * x - s * y, s * x + c * y])); }
function maxSep(va, na, vb) { let best = -1e9, bi = 0; for (let i = 0; i < va.length; i++) { const n = na[i], v = va[i]; let mn = 1e9; for (const w of vb) { const d = n[0] * (w[0] - v[0]) + n[1] * (w[1] - v[1]); if (d < mn) mn = d; } if (mn > best) { best = mn; bi = i; } } return [best, bi]; }
function collidePoly(va, na, vb, nb) {
  const [sa, ia] = maxSep(va, na, vb); if (sa > 0.02) return null;
  const [sb, ib] = maxSep(vb, nb, va); if (sb > 0.02) return null;
  let ref, refN, inc, incN, ri, flip;
  if (sb > sa + 0.005) { ref = vb; refN = nb; inc = va; incN = na; ri = ib; flip = true; } else { ref = va; refN = na; inc = vb; incN = nb; ri = ia; flip = false; }
  const n = refN[ri]; let ii = 0, mn = 1e9; for (let i = 0; i < incN.length; i++) { const d = n[0] * incN[i][0] + n[1] * incN[i][1]; if (d < mn) { mn = d; ii = i; } }
  let c1 = inc[ii], c2 = inc[(ii + 1) % inc.length];
  const v1 = ref[ri], v2 = ref[(ri + 1) % ref.length]; const tx = v2[0] - v1[0], ty = v2[1] - v1[1], tl = Math.hypot(tx, ty), t = [tx / tl, ty / tl];
  const clip = (p1, p2, nx, ny, off) => { const d1 = nx * p1[0] + ny * p1[1] - off, d2 = nx * p2[0] + ny * p2[1] - off; const out = []; if (d1 <= 0) out.push([p1, 0]); if (d2 <= 0) out.push([p2, 1]); if (d1 * d2 < 0) { const k = d1 / (d1 - d2); out.push([[p1[0] + k * (p2[0] - p1[0]), p1[1] + k * (p2[1] - p1[1])], 2]); } return out; };
  let cl = clip(c1, c2, -t[0], -t[1], -(t[0] * v1[0] + t[1] * v1[1])); if (cl.length < 2) return null;
  cl = clip(cl[0][0], cl[1][0], t[0], t[1], t[0] * v2[0] + t[1] * v2[1]); if (cl.length < 2) return null;
  const front = n[0] * v1[0] + n[1] * v1[1]; const pts = [];
  cl.forEach(([p], k) => { const sep = n[0] * p[0] + n[1] * p[1] - front; if (sep <= 0.02) pts.push({ p, pen: -sep, f: (flip ? 1000 : 0) + ri * 50 + ii * 5 + k }); });
  if (!pts.length) return null;
  return { n: flip ? [-n[0], -n[1]] : n, pts };
}
export function createWorld() {
  const W = { bodies: [], statics: [], cache: new Map(), nextId: 1, w: 16, h: 12, events: [] };
  W.setSize = (w, h) => { W.w = w; W.h = h; W.statics = [makeBody([R(-40, 0, 80 + w, 6)], 0, { st: 1, kind: 'floor' }), makeBody([R(-6, -60, 6, 66)], 0, { kind: 'wall' }), makeBody([R(w, -60, 6, 66)], 0, { kind: 'wall' }), makeBody([R(-6, -h - 6, w + 12, 6)], 0, { kind: 'wall' })]; W.statics.forEach((b, i) => { b.id = -(i + 1); b.x = b.com[0]; b.y = b.com[1]; xf(b); }); W.bodies.forEach(wake); };
  W.add = (kind, x, y, a, extra) => { const K = kind === 'ball' ? { parts: [BALL] } : KINDS[kind]; const b = makeBody(K.parts, kind === 'ball' ? 5 : 1, { kind, ...extra }); b.x = x; b.y = y; b.a = a || 0; b.id = W.nextId++; xf(b); W.bodies.push(b); return b; };
  function wake(b) { b.sleep = false; b.st = 0; }
  W.wake = wake;
  W.remove = b => { W.bodies = W.bodies.filter(x => x !== b); };
  function step(h) {
    const B = W.bodies;
    for (const b of B) { if (b.sleep || b.kin) continue; if (b.drive) { b.vx += (b.drive - b.vx) * Math.min(1, 8 * h); b.w = b.drive / 1.15; } b.vy += G * h; b.vx *= 1 - 0.15 * h; b.vy *= 1 - 0.05 * h; b.w *= 1 - 1.2 * h; }
    // contacts
    const cons = [], live = new Set();
    const all = B.concat(W.statics);
    for (let i = 0; i < B.length; i++) for (let j = i + 1; j < all.length; j++) {
      const a = B[i], b = all[j]; if (b.invM === 0 && !b.kin && j >= B.length) { /* static */ } 
      if (a.sleep && (j >= B.length || b.sleep)) continue;
      if ((a.kind === 'ball' || b.kind === 'ball') && (a.kind === 'wall' || b.kind === 'wall')) continue;
      if (j < B.length) { const dx = a.x - b.x, dy = a.y - b.y, rr = a.r + b.r + 0.05; if (dx * dx + dy * dy > rr * rr) continue; }
      else if (b.kind === 'floor') { if (a.y + a.r < -0.05) continue; } else if (b.kind === 'wall') { if (a.x - a.r > 0.05 && a.x + a.r < W.w - 0.05 && a.y - a.r > -W.h + 0.05) continue; }
      for (let pa = 0; pa < a.wp.length; pa++) for (let pb = 0; pb < b.wp.length; pb++) {
        const m = collidePoly(a.wp[pa], a.wn[pa], b.wp[pb], b.wn[pb]); if (!m) continue;
        for (const c of m.pts) {
          const key = a.id + ':' + b.id + ':' + pa + ':' + pb + ':' + c.f; live.add(key);
          const old = W.cache.get(key); const ct = { a, b, n: m.n, p: c.p, pen: c.pen, key, Pn: old ? old.Pn : 0, Pt: old ? old.Pt : 0, fresh: !old };
          cons.push(ct);
        }
      }
    }
    // islands (union-find) for sleeping / waking
    const par = new Map(); const f = x => { while (par.get(x) !== x) { par.set(x, par.get(par.get(x))); x = par.get(x); } return x; };
    B.forEach(b => par.set(b, b)); cons.forEach(c => { if (c.b.invM || c.b.kin || B.includes(c.b) && par.has(c.b)) { if (par.has(c.b)) { const ra = f(c.a), rb = f(c.b); if (ra !== rb) par.set(ra, rb); } } });
    const isl = new Map(); B.forEach(b => { const r = f(b); if (!isl.has(r)) isl.set(r, []); isl.get(r).push(b); });
    for (const g of isl.values()) {
      const active = g.some(b => b.kin || (!b.sleep && (b.vx * b.vx + b.vy * b.vy > 0.04 || b.w * b.w > 0.04)));
      if (g.some(b => b.sleep) && g.some(b => !b.sleep && (b.kin || b.vx * b.vx + b.vy * b.vy > 0.25 || b.w * b.w > 0.25))) g.forEach(wake);
      if (active) g.forEach(b => b.st = 0); else { g.forEach(b => b.st += h); if (g.every(b => b.st > 0.6)) g.forEach(b => { b.sleep = true; b.vx = b.vy = b.w = 0; }); }
    }
    const act = cons.filter(c => !(c.a.sleep && (c.b.sleep || !c.b.invM)) );
    // prepare
    for (const c of act) {
      const { a, b, n } = c; const ra = [c.p[0] - a.x, c.p[1] - a.y], rb = [c.p[0] - b.x, c.p[1] - b.y];
      const iMa = a.sleep ? 0 : a.invM, iIa = a.sleep ? 0 : a.invI, iMb = b.sleep ? 0 : b.invM, iIb = b.sleep ? 0 : b.invI; c.iMa = iMa; c.iIa = iIa; c.iMb = iMb; c.iIb = iIb;
      const rna = ra[0] * n[1] - ra[1] * n[0], rnb = rb[0] * n[1] - rb[1] * n[0]; c.mn = 1 / (iMa + iMb + iIa * rna * rna + iIb * rnb * rnb || 1e9);
      const t = [-n[1], n[0]]; const rta = ra[0] * t[1] - ra[1] * t[0], rtb = rb[0] * t[1] - rb[1] * t[0]; c.mt = 1 / (iMa + iMb + iIa * rta * rta + iIb * rtb * rtb || 1e9);
      c.ra = ra; c.rb = rb; c.t = t; c.bias = Math.min(4, BETA / h * Math.max(0, c.pen - SLOP));
      // impact sound
      const rv = vel(b, rb)[0] * n[0] + vel(b, rb)[1] * n[1] - (vel(a, ra)[0] * n[0] + vel(a, ra)[1] * n[1]);
      if (c.fresh && rv < -2.2) W.events.push({ t: 'hit', v: -rv });
      // warm start
      const Px = n[0] * c.Pn + t[0] * c.Pt, Py = n[1] * c.Pn + t[1] * c.Pt; apply(c, Px, Py);
    }
    for (let it = 0; it < ITER; it++) for (const c of act) {
      const { a, b, n, t } = c; const va = vel(a, c.ra), vb = vel(b, c.rb); const dvx = vb[0] - va[0], dvy = vb[1] - va[1];
      const vn = dvx * n[0] + dvy * n[1]; let dPn = c.mn * (-vn + c.bias); const P0 = c.Pn; c.Pn = Math.max(P0 + dPn, 0); dPn = c.Pn - P0;
      apply(c, n[0] * dPn, n[1] * dPn);
      const va2 = vel(a, c.ra), vb2 = vel(b, c.rb); const vt = (vb2[0] - va2[0]) * t[0] + (vb2[1] - va2[1]) * t[1];
      let dPt = c.mt * -vt; const mu = 0.7 * c.Pn; const T0 = c.Pt; c.Pt = Math.max(-mu, Math.min(mu, T0 + dPt)); dPt = c.Pt - T0; apply(c, t[0] * dPt, t[1] * dPt);
    }
    W.cache = new Map(); for (const c of act) W.cache.set(c.key, { Pn: c.Pn, Pt: c.Pt }); for (const c of cons) if (!W.cache.has(c.key)) W.cache.set(c.key, { Pn: 0, Pt: 0 });
    for (const b of B) { if (b.sleep) continue; if (!b.kin && !b.drive) { const sp = Math.hypot(b.vx, b.vy); if (sp > 22) { b.vx *= 22 / sp; b.vy *= 22 / sp; } b.w = Math.max(-10, Math.min(10, b.w)); } b.x += b.vx * h; b.y += b.vy * h; b.a += b.w * h; xf(b); }
  }
  function vel(b, r) { if (b.sleep) return [0, 0]; return [b.vx - b.w * r[1], b.vy + b.w * r[0]]; }
  function apply(c, Px, Py) { const { a, b } = c; a.vx -= c.iMa * Px; a.vy -= c.iMa * Py; a.w -= c.iIa * (c.ra[0] * Py - c.ra[1] * Px); b.vx += c.iMb * Px; b.vy += c.iMb * Py; b.w += c.iIb * (c.rb[0] * Py - c.rb[1] * Px); }
  W.step = dt => { const h = dt / SUB; for (let i = 0; i < SUB; i++) step(h); };
  return W;
}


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


// ==== Play Blocks 3D (build3d-20261108): wooden blocks on a 3D floor, build from any side, gentle physics ====
// Grid of half-size cells (a cube block is 2x2x2 cells). Tap a face (or the floor) to drop the chosen block there; it
// slides down onto whatever is below it. Drag a block to move it, drag it off the floor (down to the tray) to take it away.
// Knock it down rolls a beach ball through: blocks become little rigid bodies (cell-sphere clusters), tumble, then settle
// back onto the grid so you can keep building.
function blocks3d(K, opts) {
  const { V3, M4 } = K3;
  const FULLC = [['red', '#e5483f'], ['orange', '#f58a2c'], ['yellow', '#f6c935'], ['green', '#3db35a'], ['blue', '#2f7fe0'], ['purple', '#8a5cd6'], ['pink', '#ee6ea6'], ['wood', '#dcb27a'], ['white', '#f6f1e7']];
  const BRANDC = [['teal', '#017785'], ['white', '#f4f7f7'], ['aqua', '#7cc6cf'], ['grey', '#8a979a'], ['black', '#1d2628'], ['frost', '#cfe8eb'], ['deep', '#01606b']];
  const COLS = opts.brand ? BRANDC : FULLC;
  const cHex = n => (COLS.find(c => c[0] === n) || COLS[0])[1];
  // kinds: size in cells (x,y,z) + 2D profile in x/y (extruded along z) or special mesh
  const ell = (cx, cy, rx, ry, a0, a1, n) => { const o = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; o.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); } return o; };
  const KD = {
    cube: { label: 'Cube', s: [2, 2, 2], prof: [[0, 0], [2, 0], [2, 2], [0, 2]] },
    brick: { label: 'Brick', s: [4, 2, 2], prof: [[0, 0], [4, 0], [4, 2], [0, 2]] },
    long: { label: 'Long', s: [8, 1, 2], prof: [[0, 0], [8, 0], [8, 1], [0, 1]] },
    arch: { label: 'Arch', s: [6, 3, 2], prof: [[0, 0], [2, 0], ...ell(3, 0.9, 1, 1.05, Math.PI, 0, 10).slice(0).map(p => [p[0], Math.max(0, p[1])]).filter((p, i) => i > 0 && i < 10), [4, 0], [6, 0], [6, 3], [0, 3]] },
    roof: { label: 'Roof', s: [4, 2, 2], prof: [[0, 0], [4, 0], [2, 2]] },
    tube: { label: 'Tube', s: [2, 4, 2], cyl: true },
    bridge: { label: 'Bridge', s: [8, 3, 2], prof: [[0, 0], [1.3, 0], ...ell(4, 0, 2.7, 2.15, Math.PI, 0, 16).slice(1, 16).map(p => [p[0], -p[1] + 0 + 4.3 - 2.15]).map(p => [p[0], p[1]]), [6.7, 0], [8, 0], [8, 3], [0, 3]] },
    cone: { label: 'Top', s: [2, 2, 2], pyr: true },
  };
  // fix bridge arc: make a proper upward arc
  KD.bridge.prof = [[0, 0], [1.4, 0], ...ell(4, 0, 2.6, 2.05, Math.PI, 0, 16).slice(1, 16).map(p => [p[0], 0 - (p[1] - 0) * -1]).map(p => [p[0], Math.abs(p[1])]), [6.6, 0], [8, 0], [8, 3], [0, 3]];
  KD.bridge.prof = [[0, 0], [1.4, 0]].concat((() => { const o = []; for (let i = 1; i < 16; i++) { const a = Math.PI - Math.PI * i / 16; o.push([4 + Math.cos(a) * 2.6, Math.sin(a) * 2.05]); } return o; })(), [[6.6, 0], [8, 0], [8, 3], [0, 3]]);
  KD.arch.prof = [[0, 0], [2, 0]].concat((() => { const o = []; for (let i = 0; i <= 12; i++) { const a = Math.PI - Math.PI * i / 12; o.push([3 + Math.cos(a) * 1, 1 + Math.sin(a) * 0.95]); } return o; })(), [[4, 0], [6, 0], [6, 3], [0, 3]]);
  KD.arch.prof = [[0, 0], [2, 0], [2, 1]].concat((() => { const o = []; for (let i = 1; i < 12; i++) { const a = Math.PI - Math.PI * i / 12; o.push([3 + Math.cos(a) * 1, 1 + Math.sin(a) * 0.95]); } return o; })(), [[4, 1], [4, 0], [6, 0], [6, 3], [0, 3]]);
  const ORDER = ['cube', 'brick', 'arch', 'roof', 'tube', 'long', 'bridge', 'cone'];
  // occupancy cells (local) from the profile: a cell is solid when its centre is inside
  Object.entries(KD).forEach(([k, d]) => { const c = []; for (let x = 0; x < d.s[0]; x++) for (let y = 0; y < d.s[1]; y++) for (let z = 0; z < d.s[2]; z++) {
      const px = x + 0.5, py = y + 0.5; let ok = true;
      if (d.prof) { let n = 0; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) if (K3.pinPoly([x + 0.17 + a / 3, y + 0.17 + b / 3], d.prof)) n++; ok = n >= 4; } else if (d.pyr) ok = y === 0;
      if (ok) c.push([x, y, z]); } d.cells = c; });
  // 24 rotations (signed permutation matrices, det +1), as row-major 3x3
  const ROTS = []; (() => { const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]; for (const p of perms) for (let s = 0; s < 8; s++) { const m = [0, 0, 0, 0, 0, 0, 0, 0, 0]; for (let r = 0; r < 3; r++) m[r * 3 + p[r]] = (s >> r & 1) ? -1 : 1;
      const det = m[0] * (m[4] * m[8] - m[5] * m[7]) - m[1] * (m[3] * m[8] - m[5] * m[6]) + m[2] * (m[3] * m[7] - m[4] * m[6]); if (det > 0) ROTS.push(m); } })();
  const rotY = q => { const c = [1, 0, -1, 0][q & 3], s = [0, 1, 0, -1][q & 3]; const m = [c, 0, s, 0, 1, 0, -s, 0, c]; return ROTS.findIndex(r => r.every((v, i) => v === m[i])); };
  const RY = [0, 1, 2, 3].map(rotY);
  const mv = (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
  // rotated cell list normalised to min 0 + the shift applied to the mesh
  const RC = {}; function rcells(kind, ri) { const key = kind + ':' + ri; if (RC[key]) return RC[key]; const m = ROTS[ri], d = KD[kind];
    const corners = []; for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < 2; c++) corners.push(mv(m, [a * d.s[0], b * d.s[1], c * d.s[2]]));
    const sh = [0, 1, 2].map(i => -Math.min(...corners.map(p => p[i]))); const size = [0, 1, 2].map(i => Math.round(Math.max(...corners.map(p => p[i])) + sh[i]));
    const cells = d.cells.map(c => mv(m, [c[0] + 0.5, c[1] + 0.5, c[2] + 0.5]).map((v, i) => Math.round(v + sh[i] - 0.5)));
    return RC[key] = { cells, size, shift: sh, m }; }

  const st = k3dStage(K, 'bl', { down, move, up, tap, cancel, hover: null });
  const E = st.E; if (!E) return null;
  // meshes
  const ME = {}; const shrink = (g, s) => { const mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9]; for (let i = 0; i < g.p.length; i += 3) for (let k = 0; k < 3; k++) { mn[k] = Math.min(mn[k], g.p[i + k]); mx[k] = Math.max(mx[k], g.p[i + k]); }
    const f = arr => { for (let i = 0; i < arr.length; i += 3) for (let k = 0; k < 3; k++) { const c = (mn[k] + mx[k]) / 2, h = (mx[k] - mn[k]) / 2; arr[i + k] = c + (arr[i + k] - c) * (h - s) / h; } }; f(g.p); f(g.e); return g; };
  Object.entries(KD).forEach(([k, d]) => { let g = K3.G();
    if (d.prof) K3.extrude(g, d.prof, 0, d.s[2], k === 'arch' || k === 'bridge' ? 0.8 : 0);
    else if (d.cyl) K3.cylY(g, 1, 1, 0.98, 0, d.s[1], 28);
    else if (d.pyr) { const a = [0, 0, 0], b = [2, 0, 0], c = [2, 0, 2], e = [0, 0, 2], t = [1, 1.9, 1]; K3.tri(g, a, t, b); K3.tri(g, b, t, c); K3.tri(g, c, t, e); K3.tri(g, e, t, a); K3.quad(g, a, b, c, e, [0, -1, 0]); [a, b, c, e].forEach((p, i, A) => { K3.edge(g, p, A[(i + 1) % 4]); K3.edge(g, p, t); }); }
    ME[k] = E.mesh(shrink(g, 0.035)); });
  const ball = E.mesh(K3.sphere(K3.G(), 1, 18));
  const FLOOR = 15; // cells from the centre
  const floorM = (() => { const g = K3.G(), r = FLOOR + 1.5, pts = []; for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); const k = Math.pow(Math.pow(Math.abs(c), 6) + Math.pow(Math.abs(s), 6), -1 / 6); pts.push([c * r * k, s * r * k]); }
    K3.panel(g, pts); g.p = g.p.map((v, i) => i % 3 === 1 ? 0 : v); const out = K3.G(); for (let i = 0; i < g.p.length; i += 9) { const P = j => [g.p[i + j * 3], 0, g.p[i + j * 3 + 2]]; K3.tri(out, P(0), P(2), P(1), [0, 1, 0]); }
    for (let x = -FLOOR + 1; x < FLOOR; x += 2) { K3.edge(out, [x, 0.01, -FLOOR], [x, 0.01, FLOOR]); K3.edge(out, [-FLOOR, 0.01, x], [FLOOR, 0.01, x]); } return E.mesh(out); })();

  // ---- state
  const S = { pieces: [], next: 1, kind: 'cube', turn: 0, color: 'mix', mixI: 0, undo: [], bodies: null, ball: null, knockT: 0, snap: null };
  const occ = new Map(); const key = (x, y, z) => x + ',' + y + ',' + z;
  function cellsOf(p) { const r = rcells(p.kind, p.r); return r.cells.map(c => [c[0] + p.x, c[1] + p.y, c[2] + p.z]); }
  function rebuildOcc() { occ.clear(); S.pieces.forEach(p => { if (p.lift) return; cellsOf(p).forEach(c => occ.set(key(...c), p)); }); }
  function fits(kind, r, x, y, z, skip) { const rc = rcells(kind, r); for (const c of rc.cells) { const X = c[0] + x, Y = c[1] + y, Z = c[2] + z; if (Y < 0 || X < -FLOOR || X >= FLOOR || Z < -FLOOR || Z >= FLOOR) return false; const o = occ.get(key(X, Y, Z)); if (o && o !== skip) return false; } return true; }
  function supported(kind, r, x, y, z, skip) { if (y <= 0) return true; const rc = rcells(kind, r); const own = new Set(rc.cells.map(c => key(...c)));
    for (const c of rc.cells) { if (own.has(key(c[0], c[1] - 1, c[2]))) continue; const o = occ.get(key(c[0] + x, c[1] + y - 1, c[2] + z)); if (o && o !== skip) return true; } return false; }
  function dropY(kind, r, x, y, z, skip) { while (y > 0 && !supported(kind, r, x, y, z, skip) && fits(kind, r, x, y - 1, z, skip)) y--; return y; }
  function nextColor() { if (S.color !== 'mix') return S.color; const c = COLS[S.mixI % Math.min(COLS.length, opts.brand ? 7 : 8)][0]; return c; }
  function bumpColor() { if (S.color === 'mix') S.mixI++; }
  // ---- picking
  function hitScene(sx, sy, skip) { const r = E.ray(sx, sy); let best = null;
    S.pieces.forEach(p => { if (p === skip || p.lift) return; const cs = cellsOf(p); if (p.anim) return;
      const rc = rcells(p.kind, p.r); const mn = [p.x, p.y, p.z], mx = [p.x + rc.size[0], p.y + rc.size[1], p.z + rc.size[2]]; if (!K3.rayBox(r, mn, mx)) return;
      cs.forEach(c => { const h = K3.rayBox(r, c, [c[0] + 1, c[1] + 1, c[2] + 1]); if (h && (!best || h.t < best.t)) best = { t: h.t, n: h.n, cell: c, piece: p }; }); });
    if (r.d[1] < -1e-4) { const t = -r.o[1] / r.d[1]; if (!best || t < best.t) { const q = V3.add(r.o, V3.mul(r.d, t)); if (Math.abs(q[0]) <= FLOOR + 1 && Math.abs(q[2]) <= FLOOR + 1) best = { t, n: [0, 1, 0], floor: true, p: q }; } }
    if (best) best.p = best.p || V3.add(r.o, V3.mul(r.d, best.t)); return best; }
  function autoRot() { const rt = E.cam.right; const base = Math.abs(rt[0]) >= Math.abs(rt[2]) ? 0 : 1; return (base + S.turn) & 3; }
  function placement(kind, sx, sy, skip, rq) { const h = hitScene(sx, sy, skip); if (!h) return null; const q = rq != null ? rq : RY[autoRot()]; const rc = rcells(kind, q), sz = rc.size;
    let x, y, z; const P = h.p;
    if (h.floor || (h.n[1] === 1)) { x = Math.round(P[0] - sz[0] / 2); z = Math.round(P[2] - sz[2] / 2); y = h.floor ? 0 : h.cell[1] + 1; }
    else if (h.n[1] === -1) { x = Math.round(P[0] - sz[0] / 2); z = Math.round(P[2] - sz[2] / 2); y = Math.max(0, h.cell[1] - sz[1]); }
    else { const a = h.n[0] !== 0 ? 0 : 2, b = a === 0 ? 2 : 0; const v = [0, 0, 0]; v[a] = h.n[a] > 0 ? h.cell[a] + 1 : h.cell[a] - sz[a]; v[b] = Math.round(P[b] - sz[b] / 2); v[1] = h.cell[1] - Math.floor((sz[1] - 1) / 2); x = v[0]; z = v[2]; y = Math.max(0, Math.min(h.cell[1], v[1])); }
    x = Math.max(-FLOOR, Math.min(FLOOR - sz[0], x)); z = Math.max(-FLOOR, Math.min(FLOOR - sz[2], z));
    let k = 0; while (!fits(kind, q, x, y, z, skip) && k++ < 24) y++; if (!fits(kind, q, x, y, z, skip)) return null;
    y = dropY(kind, q, x, y, z, skip); return { kind, r: q, x, y, z, from: h }; }
  // ---- pieces
  function snapshot() { return JSON.stringify(S.pieces.map(p => [p.kind, p.r, p.x, p.y, p.z, p.col])); }
  function pushUndo() { S.undo.push(snapshot()); if (S.undo.length > 40) S.undo.shift(); }
  function restore(js) { S.pieces = JSON.parse(js).map(a => ({ id: S.next++, kind: a[0], r: a[1], x: a[2], y: a[3], z: a[4], col: a[5] })); rebuildOcc(); save(); }
  function addPiece(pl, col, fromY) { const p = { id: S.next++, kind: pl.kind, r: pl.r, x: pl.x, y: pl.y, z: pl.z, col }; S.pieces.push(p); rebuildOcc(); startDrop(p, fromY != null ? fromY : pl.y + 3); save(); return p; }
  function startDrop(p, fy) { if (fy <= p.y + 0.01) { p.anim = null; return; } p.anim = { y: fy, v: 0 }; }
  function settleAll() { // gravity for everything after a removal/move; returns true if something fell
    let moved = false, guard = 0; const ps = S.pieces.slice().sort((a, b) => a.y - b.y);
    for (const p of ps) { if (p.lift) continue; const y0 = p.y; const ny = dropY(p.kind, p.r, p.x, p.y, p.z, p); if (ny < y0) { occ.forEach((v, k) => { if (v === p) occ.delete(k); }); p.y = ny; cellsOf(p).forEach(c => occ.set(key(...c), p)); startDrop(p, y0 + (p.anim ? p.anim.y - y0 : 0)); moved = true; } if (guard++ > 400) break; }
    if (moved) { rebuildOcc(); save(); } return moved; }
  function save() { try { localStorage.setItem('rp:blocks:3d', snapshot()); } catch (e) { } }
  function load() { try { const js = localStorage.getItem('rp:blocks:3d'); if (js) { const a = JSON.parse(js); if (Array.isArray(a)) { S.pieces = a.filter(q => KD[q[0]] && ROTS[q[1]]).map(q => ({ id: S.next++, kind: q[0], r: q[1], x: q[2], y: q[3], z: q[4], col: COLS.some(c => c[0] === q[5]) ? q[5] : COLS[0][0] })); rebuildOcc(); } } } catch (e) { } }
  // ---- input
  let drag = null, ghost = null; // ghost: {kind,r,x,y,z,col}
  function down(p) { if (S.bodies) return true; const h = hitScene(p[0], p[1]); if (h && h.piece) { drag = { piece: h.piece, start: p, lifted: false }; return true; } drag = { tapOnly: true, start: p }; return !!h; }
  function move(p, moved) { if (!drag || !moved || S.bodies) return; if (drag.piece) { if (!drag.lifted) { pushUndo(); drag.lifted = true; drag.piece.lift = true; rebuildOcc(); K.sfx('pop'); }
      const pl = placement(drag.piece.kind, p[0], p[1], drag.piece, drag.piece.r); ghost = pl ? { ...pl, col: drag.piece.col } : null; drag.last = p; dirty = true; return; }
    // tap-only drag on the floor turns into orbiting: emulate
    if (drag.tapOnly) { if (!drag.orbit) drag.orbit = { y0: st.S.yaw, p0: st.S.pitch }; st.S.yaw = drag.orbit.y0 - (p[0] - drag.start[0]) * 0.009; st.S.pitch = Math.max(0.05, Math.min(1.5, drag.orbit.p0 + (p[1] - drag.start[1]) * 0.007)); st.markView(null); dirty = true; } }
  function up(p, moved) { const d = drag; drag = null; if (!d) return; if (S.bodies) return;
    if (d.piece && d.lifted) { const pc = d.piece; pc.lift = false; const outside = p[1] > E.H - 4 || p[1] < 0 || p[0] < 0 || p[0] > E.W;
      if (outside || !ghost) { S.pieces = S.pieces.filter(q => q !== pc); rebuildOcc(); K.sfx('whoosh'); settleAll(); save(); }
      else { const fy = pc.y; pc.x = ghost.x; pc.y = ghost.y; pc.z = ghost.z; rebuildOcc(); startDrop(pc, ghost.y + 1.5); K.sfx('click'); settleAll(); save(); }
      ghost = null; dirty = true; return; }
    if (!moved) tap(p); }
  function tap(p) { if (S.bodies) return; const pl = placement(S.kind, p[0], p[1]); if (!pl) return; pushUndo(); const c = nextColor(); bumpColor(); addPiece(pl, c, pl.y + 4); paintTray(); dirty = true; }
  function cancel() { if (drag && drag.piece && drag.lifted) { drag.piece.lift = false; rebuildOcc(); } drag = null; ghost = null; dirty = true; }
  // ---- tray
  const ICONS = { cube: [2, 2, 2], brick: [4, 2, 2], long: [5, 0.8, 2], arch: [4.5, 2.4, 1.6], roof: [3.6, 1.8, 2], tube: [1.8, 3.4, 1.8], bridge: [5.2, 1.8, 1.6], cone: [2.2, 2, 2.2] };
  function icon(k, col) { const d = ICONS[k]; let s = '<svg viewBox="0 0 50 46">';
    if (k === 'roof') s += `<polygon points="8,34 25,12 42,34" fill="${col}"/><polygon points="25,12 42,34 46,30 30,8" fill="${col}" style="filter:brightness(.75)"/><path d="M8 34L25 12 42 34z M25 12L30 8 46 30 42 34" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1.2" stroke-linejoin="round"/>`;
    else if (k === 'arch') s += `<path d="M6 38V16h34v22h-9v-8a8 8 0 0 0-16 0v8z" fill="${col}"/><path d="M40 16l5-4v22l-5 4z" fill="${col}" style="filter:brightness(.72)"/><path d="M6 16l5-4h34l-5 4z" fill="${col}" style="filter:brightness(1.12)"/><path d="M6 38V16h34v22h-9v-8a8 8 0 0 0-16 0v8zM40 16l5-4v22l-5 4M6 16l5-4h34" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1.2" stroke-linejoin="round"/>`;
    else if (k === 'bridge') s += `<path d="M3 36V20h40v16h-6a14 10 0 0 0-28 0z" fill="${col}"/><path d="M43 20l4-3v16l-4 3z" fill="${col}" style="filter:brightness(.72)"/><path d="M3 20l4-3h40l-4 3z" fill="${col}" style="filter:brightness(1.12)"/><path d="M3 36V20h40v16h-6a14 10 0 0 0-28 0zM43 20l4-3v16l-4 3M3 20l4-3h40" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1.2" stroke-linejoin="round"/>`;
    else if (k === 'tube') s += `<rect x="15" y="9" width="20" height="30" fill="${col}"/><rect x="25" y="9" width="10" height="30" fill="${col}" style="filter:brightness(.8)"/><ellipse cx="25" cy="9" rx="10" ry="4" fill="${col}" style="filter:brightness(1.12)"/><ellipse cx="25" cy="39" rx="10" ry="4" fill="${col}" style="filter:brightness(.8)"/><path d="M15 9v30M35 9v30" stroke="rgba(0,0,0,.35)" stroke-width="1.2"/><ellipse cx="25" cy="9" rx="10" ry="4" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1.2"/>`;
    else if (k === 'cone') s += `<polygon points="10,34 25,6 25,40" fill="${col}"/><polygon points="25,6 40,34 25,40" fill="${col}" style="filter:brightness(.75)"/><path d="M10 34L25 6 40 34 25 40zM25 6v34" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1.2" stroke-linejoin="round"/>`;
    else s += k3dIso(d[0], d[1], d[2], col);
    return s + '</svg>'; }
  const kindsRow = document.createElement('div'); kindsRow.className = 'bl3-row bl3-wr';
  const colRow = document.createElement('div'); colRow.className = 'bl3-row bl3-wr';
  st.tray.appendChild(kindsRow); st.tray.appendChild(colRow);
  const xs = document.createElement('style'); xs.textContent = `.bl3-wr{flex-wrap:wrap;overflow:visible;justify-content:center}.bl3-pc.turned svg{transform:rotate(90deg)}.bl3-cyc{position:relative}`; K.root.appendChild(xs);
  function paintTray() { const c = S.color === 'mix' ? cHex(nextColor()) : cHex(S.color);
    kindsRow.querySelectorAll('.bl3-pc[data-kind]').forEach(b => { const k = b.dataset.kind; b.querySelector('.ic').innerHTML = icon(k, c); b.classList.toggle('on', k === S.kind); });
    colRow.querySelectorAll('.bl3-cl').forEach(b => b.classList.toggle('on', b.dataset.col === S.color)); const cy = kindsRow.querySelector('.bl3-cyc'); if (cy) cy.querySelector('i').style.background = S.color === 'mix' ? 'conic-gradient(#ef4444,#f59e0b,#facc15,#22c55e,#3b82f6,#8b5cf6,#ec4899,#ef4444)' : cHex(S.color); }
  ORDER.forEach(k => { const b = document.createElement('button'); b.className = 'bl3-pc'; b.dataset.kind = k; b.setAttribute('aria-label', KD[k].label); b.innerHTML = `<span class="ic"></span><span>${KD[k].label}</span>`; kindsRow.appendChild(b); trayDrag(b, k); });
  const compact = () => (K.root.getBoundingClientRect().width || 400) < 600;
  const cyc = document.createElement('button'); cyc.className = 'bl3-pc bl3-cyc'; cyc.setAttribute('aria-label', 'Colour'); cyc.innerHTML = '<i style="display:block;width:40px;height:40px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px #d9eef0"></i><span>Colour</span>';
  cyc.addEventListener('click', () => { const ids = ['mix', ...COLS.map(c => c[0])]; S.color = ids[(ids.indexOf(S.color) + 1) % ids.length]; K.sfx('pop'); paintTray(); });
  kindsRow.insertBefore(cyc, kindsRow.firstChild);
  ['mix', ...COLS.map(c => c[0])].forEach(id => { const b = document.createElement('button'); b.className = 'bl3-cl' + (id === 'mix' ? ' mix' : ''); b.dataset.col = id; b.setAttribute('aria-label', id === 'mix' ? 'All colours' : id); if (id !== 'mix') b.style.background = cHex(id); b.addEventListener('click', () => { S.color = id; K.sfx('pop'); paintTray(); }); colRow.appendChild(b); });
  function trayMode() { const c = compact(); colRow.style.display = c ? 'none' : 'flex'; cyc.style.display = c ? 'flex' : 'none'; }
  let tdrag = null;
  function trayDrag(b, k) {
    b.addEventListener('pointerdown', e => { e.preventDefault(); K.ac(); tdrag = { k, b, x0: e.clientX, y0: e.clientY, id: e.pointerId, on: false }; });
  }
  const tmove = e => { if (!tdrag || e.pointerId !== tdrag.id) return; const dx = e.clientX - tdrag.x0, dy = e.clientY - tdrag.y0; if (!tdrag.on && Math.hypot(dx, dy) > 12) { tdrag.on = true; S.kind = tdrag.k; paintTray(); }
    if (!tdrag.on) return; const r = st.canvas.getBoundingClientRect(); const p = [e.clientX - r.left, e.clientY - r.top - (e.pointerType === 'touch' ? 40 : 0)];
    if (p[1] < r.height && p[1] > 0 && p[0] > 0 && p[0] < r.width) { const pl = placement(tdrag.k, p[0], p[1]); ghost = pl ? { ...pl, col: nextColor() } : null; } else ghost = null; dirty = true; };
  const tup = e => { if (!tdrag || e.pointerId !== tdrag.id) return; const t = tdrag; tdrag = null;
    if (!t.on) { if (S.kind === t.k) { S.turn = (S.turn + 1) & 3; t.b.classList.toggle('turned', S.turn & 1); } else { S.kind = t.k; kindsRow.querySelectorAll('.bl3-pc').forEach(x => x.classList.remove('turned')); S.turn = 0; } K.sfx('click'); paintTray(); return; }
    if (ghost && e.type !== 'pointercancel') { pushUndo(); const c = ghost.col; bumpColor(); addPiece(ghost, c, ghost.y + 2.5); }
    ghost = null; paintTray(); dirty = true; };
  window.addEventListener('pointermove', tmove); window.addEventListener('pointerup', tup); window.addEventListener('pointercancel', tup);
  // overlay buttons (undo)
  const ub = document.createElement('button'); ub.className = 'bl3-ov'; ub.style.cssText = 'left:8px;top:8px'; ub.dataset.k3 = 'undo'; ub.setAttribute('aria-label', 'Undo');
  ub.innerHTML = '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 9L5 14l5 5"/><path d="M5 14h13a7 7 0 0 1 0 14h-5"/></svg>';
  ub.addEventListener('click', () => { if (S.bodies) return; const js = S.undo.pop(); if (js != null) { restore(js); K.sfx('pop'); dirty = true; } }); st.cvb.appendChild(ub);

  // ---- knock it down: cell-sphere rigid bodies
  const GRAV = 34;
  function knock() { if (S.bodies || !S.pieces.length) { if (!S.pieces.length) K.sfx('pop'); return; } pushUndo(); K.sfx('whoosh');
    const rt = E.cam.right; let mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9]; S.pieces.forEach(p => cellsOf(p).forEach(c => { for (let i = 0; i < 3; i++) { mn[i] = Math.min(mn[i], c[i]); mx[i] = Math.max(mx[i], c[i] + 1); } }));
    const cen = [(mn[0] + mx[0]) / 2, 0, (mn[2] + mx[2]) / 2], rad = Math.hypot(mx[0] - mn[0], mx[2] - mn[2]) / 2 + 4;
    const R = 1.7; S.ball = { c: [cen[0] - rt[0] * rad, R, cen[2] - rt[2] * rad], v: [rt[0] * 15, 0, rt[2] * 15], r: R, roll: 0, ax: [0, 0, 0], m: 6, t: 0 };
    S.bodies = S.pieces.map(p => { const rc = rcells(p.kind, p.r); const cl = rc.cells.map(c => [c[0] + 0.5, c[1] + 0.5, c[2] + 0.5]); const lc = [0, 1, 2].map(i => cl.reduce((s, c) => s + c[i], 0) / cl.length);
      const loc = cl.map(c => V3.sub(c, lc)); const I = loc.reduce((s, c) => s + V3.dot(c, c) * 0.67 + 0.15, 0);
      return { p, c: [p.x + lc[0], p.y + lc[1], p.z + lc[2]], lc, loc, R: [1, 0, 0, 0, 1, 0, 0, 0, 1], v: [0, 0, 0], w: [0, 0, 0], m: loc.length, I, awake: false, still: 0 }; });
    S.knockT = 0; dirty = true; }
  const mm3 = (a, b) => { const o = new Array(9); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) o[r * 3 + c] = a[r * 3] * b[c] + a[r * 3 + 1] * b[3 + c] + a[r * 3 + 2] * b[6 + c]; return o; };
  function orth(m) { let x = [m[0], m[3], m[6]], y = [m[1], m[4], m[7]]; x = V3.norm(x); let z = V3.norm(V3.cross(x, y)); y = V3.cross(z, x); return [x[0], y[0], z[0], x[1], y[1], z[1], x[2], y[2], z[2]]; }
  function applyImp(b, pt, J) { b.v = V3.add(b.v, V3.mul(J, 1 / b.m)); b.w = V3.add(b.w, V3.mul(V3.cross(V3.sub(pt, b.c), J), 1 / b.I)); }
  function velAt(b, pt) { return V3.add(b.v, V3.cross(b.w, V3.sub(pt, b.c))); }
  function spheres(b) { return b.loc.map(l => V3.add(b.c, mv(b.R, l))); }
  function physStep(h) { const B = S.bodies, bl = S.ball; const RS = 0.5;
    if (bl) { bl.t += h; bl.c = V3.add(bl.c, V3.mul(bl.v, h)); const sp = Math.hypot(bl.v[0], bl.v[2]); bl.roll += sp * h / bl.r; bl.ax = V3.norm(V3.cross([0, 1, 0], bl.v)); bl.v = V3.mul(bl.v, 1 - 0.25 * h); }
    const sph = B.map(b => spheres(b));
    for (let i = 0; i < B.length; i++) { const b = B[i]; if (!b.awake) continue; b.v[1] -= GRAV * h; b.v = V3.mul(b.v, 1 - 0.4 * h); b.w = V3.mul(b.w, 1 - 1.6 * h); }
    // ball vs bodies
    if (bl) for (let i = 0; i < B.length; i++) { const b = B[i]; sph[i].forEach(s => { const d = V3.sub(s, bl.c), L = V3.len(d), m = bl.r + RS; if (L < m && L > 1e-6) { const n = V3.mul(d, 1 / L); if (!b.awake) { b.awake = true; }
          const rv = V3.sub(velAt(b, s), bl.v), vn = V3.dot(rv, n); if (vn < 0) { const J = V3.mul(n, -vn * 1.25 / (1 / b.m + 1 / bl.m)); applyImp(b, s, J); bl.v = V3.sub(bl.v, V3.mul(J, 1 / bl.m)); }
          b.c = V3.add(b.c, V3.mul(n, (m - L) * 0.6)); } }); }
    for (let it = 0; it < 3; it++) {
      for (let i = 0; i < B.length; i++) { const b = B[i]; if (!b.awake) continue; const ss = spheres(b);
        // floor
        ss.forEach(s => { const pen = RS - s[1]; if (pen > 0) { const n = [0, 1, 0], rv = velAt(b, s), vn = rv[1]; if (vn < 0) { const r = V3.sub(s, b.c), rn = V3.cross(r, n); const k = 1 / b.m + V3.dot(rn, rn) / b.I; applyImp(b, s, V3.mul(n, -vn * 1.15 / k)); const rv2 = velAt(b, s); const vt = [rv2[0], 0, rv2[2]]; const tl = V3.len(vt); if (tl > 1e-4) { const t = V3.mul(vt, 1 / tl); const rt2 = V3.cross(r, t); const kt = 1 / b.m + V3.dot(rt2, rt2) / b.I; applyImp(b, s, V3.mul(t, -Math.min(tl / kt, 0.5 * Math.abs(vn) / k * 1.2 + tl * 0.02 / kt))); } }
            b.c[1] += pen * 0.5; } });
        // bodies
        for (let j = 0; j < B.length; j++) { if (j === i) continue; const o = B[j]; if (V3.len(V3.sub(o.c, b.c)) > 8) continue; const so = spheres(o);
          ss.forEach(s => so.forEach(q => { const d = V3.sub(s, q), L = V3.len(d); if (L < 2 * RS * 0.98 && L > 1e-6) { const n = V3.mul(d, 1 / L);
              const rv = V3.sub(velAt(b, s), o.awake ? velAt(o, q) : [0, 0, 0]); const vn = V3.dot(rv, n);
              if (!o.awake && (vn < -1.2 || V3.len(b.v) > 2.5)) o.awake = true;
              if (vn < 0) { const ib = 1 / b.m + V3.dot(V3.cross(V3.sub(s, b.c), n), V3.cross(V3.sub(s, b.c), n)) / b.I, io = o.awake ? 1 / o.m + V3.dot(V3.cross(V3.sub(q, o.c), n), V3.cross(V3.sub(q, o.c), n)) / o.I : 0;
                const J = V3.mul(n, -vn * 1.05 / (ib + io)); applyImp(b, s, J); if (o.awake) applyImp(o, q, V3.mul(J, -1)); }
              const pc = (2 * RS * 0.98 - L) * (o.awake ? 0.25 : 0.5); b.c = V3.add(b.c, V3.mul(n, pc)); if (o.awake) o.c = V3.sub(o.c, V3.mul(n, pc)); } })); }
      } }
    // integrate
    for (const b of B) { if (!b.awake) continue; b.c = V3.add(b.c, V3.mul(b.v, h)); const wl = V3.len(b.w); if (wl > 1e-5) { const a = wl * h, k = V3.mul(b.w, 1 / wl), c = Math.cos(a), s = Math.sin(a), t = 1 - c;
        const Rr = [t * k[0] * k[0] + c, t * k[0] * k[1] - s * k[2], t * k[0] * k[2] + s * k[1], t * k[0] * k[1] + s * k[2], t * k[1] * k[1] + c, t * k[1] * k[2] - s * k[0], t * k[0] * k[2] - s * k[1], t * k[1] * k[2] + s * k[0], t * k[2] * k[2] + c]; b.R = orth(mm3(Rr, b.R)); }
      b.c[0] = Math.max(-FLOOR - 2, Math.min(FLOOR + 2, b.c[0])); b.c[2] = Math.max(-FLOOR - 2, Math.min(FLOOR + 2, b.c[2]));
      // support lost: wake bodies resting on a body that moved
    }
    for (const b of B) { if (b.awake) continue; const ss = spheres(b); for (const o of B) { if (!o.awake || o === b) continue; if (V3.len(o.v) < 0.6) continue; if (Math.abs(o.c[0] - b.c[0]) < 6 && Math.abs(o.c[2] - b.c[2]) < 6 && o.c[1] < b.c[1]) { const so = spheres(o); if (ss.some(s => so.some(q => Math.abs(q[0] - s[0]) < 1.05 && Math.abs(q[2] - s[2]) < 1.05 && s[1] - q[1] > 0.5 && s[1] - q[1] < 1.6))) { b.awake = true; break; } } } }
  }
  function finishKnock() { // snap every body back onto the grid
    const B = S.bodies; S.bodies = null; S.ball = null; occ.clear(); const out = [];
    B.sort((a, b) => a.c[1] - b.c[1]).forEach(b => { let bi = 0, bs = -9; ROTS.forEach((r, i) => { let s = 0; for (let k = 0; k < 9; k++) s += r[k] * b.R[k]; if (s > bs) { bs = s; bi = i; } });
      const rc = rcells(b.p.kind, bi); const cl = rc.cells.map(c => [c[0] + 0.5, c[1] + 0.5, c[2] + 0.5]); const lc = [0, 1, 2].map(i => cl.reduce((s, c) => s + c[i], 0) / cl.length);
      let x = Math.round(b.c[0] - lc[0]), y = Math.max(0, Math.round(b.c[1] - lc[1])), z = Math.round(b.c[2] - lc[2]); x = Math.max(-FLOOR, Math.min(FLOOR - rc.size[0], x)); z = Math.max(-FLOOR, Math.min(FLOOR - rc.size[2], z));
      let k = 0; while (!fits(b.p.kind, bi, x, y, z) && k++ < 40) y++; y = dropY(b.p.kind, bi, x, y, z);
      const p = b.p; p.r = bi; p.x = x; p.y = y; p.z = z; const from = { M: bodyM(b) }; p.snap = { from, t: 0 }; cellsOf(p).forEach(c => occ.set(key(...c), p)); out.push(p); });
    rebuildOcc(); save(); dirty = true; }
  function bodyM(b) { const R = b.R, lc = b.lc; // world = c + R*(local - lc)
    const o = V3.sub(b.c, mv(R, lc)); return new Float32Array([R[0], R[3], R[6], 0, R[1], R[4], R[7], 0, R[2], R[5], R[8], 0, o[0], o[1], o[2], 1]); }
  function pieceM(p, yOff) { const rc = rcells(p.kind, p.r), R = rc.m, sh = rc.shift; const y = (p.anim ? p.anim.y : p.y) + (yOff || 0);
    return new Float32Array([R[0], R[3], R[6], 0, R[1], R[4], R[7], 0, R[2], R[5], R[8], 0, p.x + sh[0], y + sh[1], p.z + sh[2], 1]); }
  function lerpM(a, b, t) { const o = new Float32Array(16); for (let i = 0; i < 16; i++) o[i] = a[i] + (b[i] - a[i]) * t; return o; }

  // ---- loop
  let dirty = true, raf = 0, last = performance.now(), active = false, acc = 0;
  function fit() { if (!S.pieces.length) return { c: [0, 1.5, 0], r: 6 }; let mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
    S.pieces.forEach(p => { const rc = rcells(p.kind, p.r); mn = [Math.min(mn[0], p.x), Math.min(mn[1], p.y), Math.min(mn[2], p.z)]; mx = [Math.max(mx[0], p.x + rc.size[0]), Math.max(mx[1], p.y + rc.size[1]), Math.max(mx[2], p.z + rc.size[2])]; });
    const c = [(mn[0] + mx[0]) / 2, Math.max(1.5, (mn[1] + mx[1]) / 2), (mn[2] + mx[2]) / 2]; const r = Math.max(6, Math.hypot(mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]) / 2 + 1); return { c, r }; }
  let fitC = null; function frame(t) { raf = requestAnimationFrame(frame); if (!active) return; const dt = Math.min(0.05, (t - last) / 1000); last = t;
    // animations
    let anim = false; S.pieces.forEach(p => { if (p.anim) { anim = true; p.anim.v -= GRAV * dt; p.anim.y += p.anim.v * dt; if (p.anim.y <= p.y) { if (p.anim.v < -6) { p.anim.y = p.y; p.anim.v = -p.anim.v * 0.22; K.sfx(p.anim.thud ? 'click' : 'thud'); p.anim.thud = 1; } else p.anim = null; } }
      if (p.snap) { anim = true; p.snap.t += dt / 0.35; if (p.snap.t >= 1) p.snap = null; } });
    if (S.bodies) { anim = true; acc += dt; let n = 0; while (acc > 1 / 120 && n++ < 6) { physStep(1 / 120); acc -= 1 / 120; } S.knockT += dt;
      const moving = S.bodies.some(b => b.awake && (V3.len(b.v) > 0.5 || V3.len(b.w) > 0.7)); const ballGone = !S.ball || S.ball.t > 2.2;
      if (S.ball && S.ball.t > 2.6) S.ball = null; if ((ballGone && !moving && S.knockT > 1.6) || S.knockT > 5) finishKnock(); }
    if (!fitC || !S.bodies) fitC = fit();
    const cm = st.camStep(dt, fitC);
    if (!(dirty || anim || cm || st.S.dirty)) return; dirty = false; st.S.dirty = false; render(t); }
  function render(t) {
    E.begin(); const gl = E.gl;
    E.draw(floorM, null, opts.brand ? '#e3f1f2' : '#f3dfba', { lines: [0.45, 0.32, 0.18, 0.18] });
    const list = [];
    S.pieces.forEach(p => { if (p.lift && !S.bodies) return; let M; if (S.bodies) { const b = S.bodies.find(q => q.p === p); M = bodyM(b); } else { M = pieceM(p); if (p.snap) M = lerpM(p.snap.from.M, M, 1 - Math.pow(1 - p.snap.t, 3)); } list.push([ME[p.kind], M, p]); });
    const shs = list.map(l => [l[0], l[1]]); if (S.ball) shs.push([ball, ballM()]); if (ghost) shs.push([ME[ghost.kind], pieceM(ghost)]);
    E.shadows(shs, 0.24);
    list.forEach(([m, M, p]) => E.draw(m, M, cHex(p.col), { mode: 1, lines: [0.12, 0.1, 0.08, 0.35] }));
    if (S.ball) E.draw(ball, ballM(), '#ffffff', { mode: 2 });
    if (ghost) { const pulse = 0.45 + 0.15 * Math.sin(t / 140); E.draw(ME[ghost.kind], pieceM(ghost), cHex(ghost.col), { a: pulse, depth: false, lines: [1, 1, 1, 0.95] }); dirty = true; }
  }
  function ballM() { const b = S.ball; const r = b.r; const a = b.roll, k = b.ax, c = Math.cos(a), s = Math.sin(a), t = 1 - c;
    const R = [t * k[0] * k[0] + c, t * k[0] * k[1] - s * k[2], t * k[0] * k[2] + s * k[1], t * k[0] * k[1] + s * k[2], t * k[1] * k[1] + c, t * k[1] * k[2] - s * k[0], t * k[0] * k[2] - s * k[1], t * k[1] * k[2] + s * k[0], t * k[2] * k[2] + c];
    return new Float32Array([R[0] * r, R[3] * r, R[6] * r, 0, R[1] * r, R[4] * r, R[7] * r, 0, R[2] * r, R[5] * r, R[8] * r, 0, b.c[0], b.c[1], b.c[2], 1]); }
  load(); paintTray();
  const api = {
    show(on) { active = on; st.show(on); if (on) { trayMode(); st.layout(); dirty = true; last = performance.now(); if (!st.S.view) st.markView(null); } },
    layout() { trayMode(); st.layout(); dirty = true; }, knock, clear() { if (!S.pieces.length) return; pushUndo(); S.pieces = []; S.bodies = null; S.ball = null; rebuildOcc(); save(); K.sfx('whoosh'); dirty = true; },
    undo() { ub.click(); }, st, S, KD, ORDER, placement, hitScene, rcells, project: p => E.project(p), cellsOf, settleAll,
    // test helpers
    pieceScreen(p) { const rc = rcells(p.kind, p.r); return E.project([p.x + rc.size[0] / 2, p.y + rc.size[1] / 2, p.z + rc.size[2] / 2]); },
    destroy() { cancelAnimationFrame(raf); window.removeEventListener('pointermove', tmove); window.removeEventListener('pointerup', tup); window.removeEventListener('pointercancel', tup); st.destroy(); },
  };
  raf = requestAnimationFrame(frame);
  return api;
}

export function mount(stage, ctx) {
  const BX = 'bl';
  const FULLK = kidsFull(); PAL = FULLK ? FULL_PAL : BRAND_PAL;
  ctx.status && ctx.status('');
  const IC = {
    knock: '<svg viewBox="0 0 32 32" fill="none"><circle cx="11" cy="21" r="7" fill="currentColor" opacity=".9"/><path d="M6.5 18.5c3 1 6 1 9 0M11 14c-1.5 2.5-1.5 11.5 0 14" stroke="#fff" stroke-width="1.6" opacity=".8"/><rect x="20" y="6" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="2.2" transform="rotate(18 23 9)"/><rect x="21" y="15" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="2.2" transform="rotate(-10 24 18)"/><path d="M2 11h5M3 6l4 3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    clear: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 26h20"/><path d="M19 5l7 7-9 9h-5l-4-4z" fill="currentColor" fill-opacity=".18"/><path d="M12.5 11.5l7 7"/></svg>',
    blocks: '<svg viewBox="0 0 110 110"><rect x="18" y="62" width="34" height="34" rx="6" fill="#017785"/><rect x="58" y="62" width="34" height="34" rx="6" fill="#0d1517"/><rect x="24" y="36" width="62" height="24" rx="6" fill="#b3dde2"/><path d="M28 34L55 10l27 24z" fill="#8a979a" stroke="#6b777a" stroke-width="2" stroke-linejoin="round"/><rect x="18" y="62" width="34" height="9" rx="4" fill="#fff" opacity=".25"/></svg>',
  };
  if (FULLK) IC.blocks = '<svg viewBox="0 0 110 110"><rect x="18" y="62" width="34" height="34" rx="6" fill="#e5483f"/><rect x="58" y="62" width="34" height="34" rx="6" fill="#2f7fe0"/><rect x="24" y="36" width="62" height="24" rx="6" fill="#f6c935"/><path d="M28 34L55 10l27 24z" fill="#3db35a" stroke="#2a8a42" stroke-width="2" stroke-linejoin="round"/><rect x="18" y="62" width="34" height="9" rx="4" fill="#fff" opacity=".25"/></svg>';
  const K = littleKit(stage, BX, { title: 'Play Blocks', icon: IC.blocks, blurb: 'Stack them up, knock them down!', onStart() { started = true; } });
  let started = false;
  const st = document.createElement('style'); st.textContent = `
  .bl-box{position:relative;width:100%;height:min(calc(100vh - 500px),860px);min-height:300px;border-radius:22px;overflow:hidden;background:linear-gradient(#f7fbfb,#e6f2f3);touch-action:none}
  .bl-c{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
  .bl-tray{display:flex;gap:10px;margin-top:10px;overflow-x:auto;overflow-y:hidden;padding:4px 2px 8px;touch-action:pan-x;scrollbar-width:none;-webkit-overflow-scrolling:touch}
  .bl-tray::-webkit-scrollbar{display:none}
  .bl-t{flex:1 0 84px;min-width:84px;height:92px;border-radius:20px;border:0;background:#eef7f8;box-shadow:0 2px 0 #b3dde2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font:800 12px Manrope,system-ui,sans-serif;color:#014b54;touch-action:pan-x;cursor:grab}
  .bl-t canvas{width:64px;height:56px;pointer-events:none}.bl-t span{pointer-events:none}.bl-t:active{background:#d9eef0}
  @media (max-width:500px){.bl-box{height:max(280px,calc(100vh - 545px))}.bl-t{flex:0 0 78px;min-width:78px;height:86px}}`;
  stage.appendChild(st);
  const box = document.createElement('div'); box.className = 'bl-box'; box.innerHTML = '<canvas class="bl-c" aria-label="Play floor. Drag blocks here and stack them."></canvas>';
  const tray = document.createElement('div'); tray.className = 'bl-tray'; tray.setAttribute('aria-label', 'Blocks');
  K.root.appendChild(box); K.root.appendChild(tray);
  const C = box.querySelector('canvas'), X = C.getContext('2d');
  const W = createWorld();
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo.png';
  let cw = 0, chh = 0, dpr = 1, sc = 40, floorPx = 0, colorIx = 0;
  const nextColor = () => { const c = PAL[colorIx % PAL.length]; colorIx++; return c; };
  function size() { const r = box.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); cw = r.width; chh = r.height; C.width = Math.round(cw * dpr); C.height = Math.round(chh * dpr); const units = Math.max(8, Math.min(12.5, cw / 62)); sc = cw / units; floorPx = Math.min(70, chh * 0.12); const wh = (chh - floorPx) / sc; W.setSize(units, wh); W.bodies.forEach(b => { b.x = Math.max(b.r * .6, Math.min(units - b.r * .6, b.x)); xf(b); }); }
  // world (floor top at y=0, up is negative) -> screen
  const toS = (x, y) => [x * sc, chh - floorPx + y * sc];
  const toW = (px, py) => [px / sc, (py - (chh - floorPx)) / sc];
  // ---------- tray ----------
  TRAY.forEach((k, i) => { const b = document.createElement('button'); b.className = 'bl-t'; b.dataset.kind = k; b.setAttribute('aria-label', KINDS[k].label); b.innerHTML = `<canvas width="128" height="112"></canvas><span>${KINDS[k].label}</span>`; tray.appendChild(b); });
  function paintTray(only) { [...tray.children].forEach((el, i) => { const k = el.dataset.kind; if (only && k !== only) return; const cv = el.querySelector('canvas'), x = cv.getContext('2d'); x.clearRect(0, 0, 128, 112); const tmp = makeBody(KINDS[k].parts, 1, { kind: k, col: PAL[trayCol[k] || 0] }); tmp.x = 0; tmp.y = 0; xf(tmp); const ext = Math.max(...tmp.wp.flat().map(p => Math.abs(p[0]))) , exy = Math.max(...tmp.wp.flat().map(p => Math.abs(p[1]))); const s = Math.min(54 / ext, 46 / exy); x.save(); x.translate(64, 58); x.scale(s, s); drawBody(x, tmp, 1 / s); x.restore(); }); }
  // ---------- drawing ----------
  function rr(x, pts, rad) { const n = pts.length; x.beginPath(); for (let i = 0; i < n; i++) { const p0 = pts[(i + n - 1) % n], p1 = pts[i], p2 = pts[(i + 1) % n]; const d1 = Math.hypot(p0[0] - p1[0], p0[1] - p1[1]), d2 = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]); const r_ = Math.min(rad, d1 / 2.2, d2 / 2.2); const a = [p1[0] + (p0[0] - p1[0]) / d1 * r_, p1[1] + (p0[1] - p1[1]) / d1 * r_], b = [p1[0] + (p2[0] - p1[0]) / d2 * r_, p1[1] + (p2[1] - p1[1]) / d2 * r_]; if (i === 0) x.moveTo(a[0], a[1]); else x.lineTo(a[0], a[1]); x.quadraticCurveTo(p1[0], p1[1], b[0], b[1]); } x.closePath(); }
  function outline(x, b) { // local-space path of the visible silhouette (units)
    const L = b.look || (b.kind && KINDS[b.kind] && KINDS[b.kind].look), cx = -b.com[0], cy = -b.com[1];
    if (b.kind === 'ball') { x.beginPath(); x.arc(0, 0, 1.15, 0, Math.PI * 2); return; }
    if (L === 'arch') { x.beginPath(); const R0 = 0.16; x.moveTo(cx - 1.6 + R0, cy - 1); x.lineTo(cx + 1.6 - R0, cy - 1); x.quadraticCurveTo(cx + 1.6, cy - 1, cx + 1.6, cy - 1 + R0); x.lineTo(cx + 1.6, cy + 1); x.lineTo(cx + 0.8, cy + 1); x.lineTo(cx + 0.8, cy + 0.6); x.arc(cx, cy + 0.6, 0.8, 0, Math.PI, true); x.lineTo(cx - 0.8, cy + 1); x.lineTo(cx - 1.6, cy + 1); x.lineTo(cx - 1.6, cy - 1 + R0); x.quadraticCurveTo(cx - 1.6, cy - 1, cx - 1.6 + R0, cy - 1); x.closePath(); return; }
    if (L === 'bridge') { x.beginPath(); const R0 = 0.14; x.moveTo(cx - 2.4 + R0, cy - 0.7); x.lineTo(cx + 2.4 - R0, cy - 0.7); x.quadraticCurveTo(cx + 2.4, cy - 0.7, cx + 2.4, cy - 0.7 + R0); x.lineTo(cx + 2.4, cy + 0.7); x.lineTo(cx + 1.7, cy + 0.7); x.quadraticCurveTo(cx + 1.6, cy - 0.06, cx, cy - 0.1); x.quadraticCurveTo(cx - 1.6, cy - 0.06, cx - 1.7, cy + 0.7); x.lineTo(cx - 2.4, cy + 0.7); x.lineTo(cx - 2.4, cy - 0.7 + R0); x.quadraticCurveTo(cx - 2.4, cy - 0.7, cx - 2.4 + R0, cy - 0.7); x.closePath(); return; }
    rr(x, b.parts[0], 0.16);
  }
  function drawBody(x, b, px) {
    const col = b.col || PAL[0]; x.save(); x.translate(b.x, b.y); x.rotate(b.a);
    if (b.kind === 'ball') { // beach ball in brand colours
      x.beginPath(); x.arc(0, 0, 1.15, 0, Math.PI * 2); x.fillStyle = '#fff'; x.fill(); x.save(); x.clip();
      for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, 1.2, i * Math.PI / 3, (i + .5) * Math.PI / 3); x.closePath(); x.fillStyle = i % 2 ? '#0d1517' : '#017785'; x.fill(); }
      x.beginPath(); x.arc(0, 0, 0.25, 0, 7); x.fillStyle = '#fff'; x.fill(); x.restore();
      x.beginPath(); x.arc(0, 0, 1.15, 0, Math.PI * 2); x.lineWidth = 2 * px; x.strokeStyle = 'rgba(0,0,0,.35)'; x.stroke(); x.restore(); return;
    }
    outline(x, b);
    const ext = b.r;
    if ((b.look || KINDS[b.kind].look) === 'cyl') { const g = x.createLinearGradient(-0.6 - b.com[0], 0, 0.6 - b.com[0], 0); g.addColorStop(0, col[1]); g.addColorStop(.35, col[2]); g.addColorStop(.6, col[0]); g.addColorStop(1, col[1]); x.fillStyle = g; }
    else { const g = x.createLinearGradient(0, -ext, 0, ext); g.addColorStop(0, col[2]); g.addColorStop(.45, col[0]); g.addColorStop(1, col[1]); x.fillStyle = g; }
    x.fill();
    // wood grain (subtle) clipped
    x.save(); x.clip(); x.strokeStyle = col[0] === '#0d1517' ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.06)'; x.lineWidth = 1.2 * px;
    const s = b.seed || 1; for (let i = -3; i <= 3; i++) { x.beginPath(); const yy = i * 0.33 + (s % 7) * 0.03; x.moveTo(-3, yy); x.bezierCurveTo(-1, yy + 0.12 * Math.sin(s + i), 1, yy - 0.12 * Math.cos(s * 2 + i), 3, yy + 0.05); x.stroke(); }
    if ((b.look || KINDS[b.kind].look) === 'cyl') { x.fillStyle = 'rgba(255,255,255,.18)'; x.beginPath(); x.ellipse(-b.com[0], -1.25 - b.com[1] + 0.02, 0.6, 0.2, 0, 0, Math.PI * 2); x.fill(); }
    x.restore();
    x.lineWidth = 2 * px; x.lineJoin = 'round'; x.strokeStyle = col[0] === '#ffffff' || col[0] === '#d9eef0' ? '#9fb3b6' : 'rgba(0,0,0,.28)'; outline(x, b); x.stroke();
    // painted-wood bevel: light inner edge top-left, soft shade bottom-right
    x.save(); outline(x, b); x.clip(); x.lineWidth = 0.16; x.save(); x.translate(0.08, 0.08); outline(x, b); x.strokeStyle = col[0] === '#0d1517' ? 'rgba(255,255,255,.16)' : 'rgba(255,255,255,.42)'; x.stroke(); x.restore(); x.translate(-0.08, -0.08); outline(x, b); x.strokeStyle = 'rgba(0,0,0,.10)'; x.stroke(); x.restore();
    x.restore();
  }
  function draw() {
    X.setTransform(dpr, 0, 0, dpr, 0, 0); X.clearRect(0, 0, cw, chh);
    // wall + soft logo watermark-free backdrop
    const fy = chh - floorPx; const g = X.createLinearGradient(0, 0, 0, fy); g.addColorStop(0, '#f8fcfc'); g.addColorStop(1, '#e3f1f2'); X.fillStyle = g; X.fillRect(0, 0, cw, fy);
    if (LOGO.complete && LOGO.naturalWidth) { const lw = Math.min(cw * 0.42, 300), lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.globalAlpha = 0.09; X.drawImage(LOGO, (cw - lw) / 2, Math.max(18, fy * 0.12), lw, lh); X.globalAlpha = 1; }
    X.fillStyle = 'rgba(1,96,107,.07)'; X.fillRect(0, fy - 16, cw, 16);
    // play mat floor
    const fg = X.createLinearGradient(0, fy, 0, chh); fg.addColorStop(0, '#b3dde2'); fg.addColorStop(1, '#8cc8d0'); X.fillStyle = fg; X.fillRect(0, fy, cw, floorPx);
    X.fillStyle = 'rgba(255,255,255,.35)'; for (let x0 = 0; x0 < cw; x0 += 46) X.fillRect(x0, fy + 6, 22, 3);
    X.fillStyle = 'rgba(1,96,107,.25)'; X.fillRect(0, fy, cw, 2);
    X.save(); X.translate(0, fy); X.scale(sc, sc);
    // shadows on the floor
    for (const b of W.bodies) { const h_ = -(b.y + b.r * 0.2); const k = Math.max(0, 1 - h_ / 8); if (k <= 0) continue; X.fillStyle = `rgba(1,75,84,${0.16 * k})`; X.beginPath(); X.ellipse(b.x, 0.08, b.r * (0.75 + 0.2 * (1 - k)), 0.16, 0, 0, Math.PI * 2); X.fill(); }
    const order = W.bodies.slice().sort((a, b) => (a === drag?.b) - (b === drag?.b));
    for (const b of order) { if (b.pop) { X.save(); X.translate(b.x, b.y); const s = Math.max(0.01, 1 - b.pop); X.scale(s, s); X.translate(-b.x, -b.y); drawBody(X, b, 1 / sc); X.restore(); } else drawBody(X, b, 1 / sc); }
    if (drag && drag.b) { X.save(); X.translate(drag.b.x, drag.b.y); X.rotate(drag.b.a); outline(X, drag.b); X.lineWidth = 4 / sc; X.strokeStyle = 'rgba(1,119,133,.55)'; X.stroke(); X.restore(); }
    X.restore();
  }
  // ---------- input ----------
  let drag = null; const ptrs = new Map();
  const hit = (wx, wy) => { for (let i = W.bodies.length - 1; i >= 0; i--) { const b = W.bodies[i]; if (b.kind === 'ball' || b.pop) continue; for (const p of b.wp) { let ins = true; for (let k = 0; k < p.length; k++) { const a = p[k], c = p[(k + 1) % p.length]; if ((c[0] - a[0]) * (wy - a[1]) - (c[1] - a[1]) * (wx - a[0]) < 0) { ins = false; break; } } if (ins) return b; } const dx = wx - b.x, dy = wy - b.y; if (dx * dx + dy * dy < 0.35) return b; } return null; };
  function local(e) { const r = C.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  function grab(b, wx, wy, pid) { const c = Math.cos(-b.a), s = Math.sin(-b.a), dx = wx - b.x, dy = wy - b.y; drag = { b, off: [c * dx - s * dy, s * dx + c * dy], tx: wx, ty: wy, ta: b.a, pid, t0: performance.now(), moved: 0, sx: wx, sy: wy }; b.kin = true; b.invM = 0; b.invI = 0; W.wake(b); b.sleep = false; K.sfx('pop'); }
  function release() { if (!drag) return; const b = drag.b; b.kin = false; b.invM = b.m0; b.invI = b.i0; b.vx *= 0.35; b.vy *= 0.35; b.w = 0; W.wake(b); drag = null; }
  function down(e) { if (!started) return; e.preventDefault(); const [px, py] = local(e); const [wx, wy] = toW(px, py); ptrs.set(e.pointerId, { x: wx, y: wy });
    if (drag && ptrs.size === 2) { const [a, b] = [...ptrs.values()]; drag.twist = { a0: Math.atan2(b.y - a.y, b.x - a.x), ta: drag.ta }; return; }
    if (drag) return; const b = hit(wx, wy); if (b) { try { C.setPointerCapture(e.pointerId); } catch (_) { } grab(b, wx, wy, e.pointerId); }
    else if (ptrs.size === 1) { // two-finger twist on a block: first finger on empty floor, second on block also works
    } }
  function move(e) { if (!ptrs.has(e.pointerId)) return; e.preventDefault(); const [px, py] = local(e); const [wx, wy] = toW(px, py); ptrs.set(e.pointerId, { x: wx, y: wy });
    if (!drag) return;
    if (drag.twist && ptrs.size >= 2) { const [a, b] = [...ptrs.values()]; drag.ta = drag.twist.ta + (Math.atan2(b.y - a.y, b.x - a.x) - drag.twist.a0); drag.moved = 99; return; }
    if (e.pointerId === drag.pid) { drag.tx = wx; drag.ty = wy; drag.moved = Math.max(drag.moved, Math.hypot(wx - drag.sx, wy - drag.sy)); } }
  function up(e) { if (!ptrs.has(e.pointerId)) return; ptrs.delete(e.pointerId);
    if (!drag) return; if (drag.twist) { if (ptrs.size < 2) { drag.twist = null; if (e.pointerId === drag.pid) release(); } return; }
    if (e.pointerId !== drag.pid) return;
    const tap = drag.moved < 0.35 && performance.now() - drag.t0 < 350 && !drag.fromTray;
    if (tap) { const b = drag.b; drag.turn = { until: performance.now() + 260 }; drag.ta = Math.round((b.a + Math.PI / 2) / (Math.PI / 4)) * (Math.PI / 4); drag.ty = Math.min(drag.ty, drag.ty - 0.15); return; }
    release(); }
  C.addEventListener('pointerdown', down); C.addEventListener('pointermove', move); C.addEventListener('pointerup', up); C.addEventListener('pointercancel', up);
  const noScroll = e => { if (e.target === C) e.preventDefault(); }; box.addEventListener('touchmove', noScroll, { passive: false }); box.addEventListener('touchstart', noScroll, { passive: false });
  // tray: tap = drop the block in from above; drag up = carry it out
  let td = null;
  tray.addEventListener('pointerdown', e => { const t = e.target.closest('.bl-t'); if (!t || !started) return; td = { kind: t.dataset.kind, x: e.clientX, y: e.clientY, id: e.pointerId, el: t, t0: performance.now(), out: false }; });
  const trayMove = e => { if (!td || e.pointerId !== td.id) return; const dy = td.y - e.clientY, dx = Math.abs(e.clientX - td.x);
    if (!td.out && dy > 18 && dy > dx * 0.8) { td.out = true; const [px, py] = local(e); const [wx, wy] = toW(px, py); const b = spawn(td.kind, wx, Math.min(wy, -1)); grab(b, b.x, b.y, e.pointerId); drag.fromTray = true; ptrs.set(e.pointerId, { x: wx, y: wy }); try { td.el.releasePointerCapture && td.el.releasePointerCapture(e.pointerId); } catch (_) { } }
    if (td.out) { e.preventDefault(); move(e); } };
  window.addEventListener('pointermove', trayMove, { passive: false });
  const trayUp = e => { if (!td || e.pointerId !== td.id) return; const t = td; td = null; if (t.out) { up(e); return; } if (e.type === 'pointerup' && Math.hypot(e.clientX - t.x, e.clientY - t.y) < 14) { dropIn(t.kind); } };
  window.addEventListener('pointerup', trayUp); window.addEventListener('pointercancel', trayUp);
  tray.addEventListener('touchmove', e => { if (td && td.out) e.preventDefault(); }, { passive: false });
  // a tapped tray block lands gently on the lowest free spot
  function ext(b) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; b.wp.forEach(p => p.forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); })); return [x0, x1, y0, y1]; }
  function dropIn(kind) { const b = spawn(kind, W.w / 2, -3); const [x0, x1, y0, y1] = ext(b); const hw = (x1 - x0) / 2, hh = y1 - b.y; let best = null;
    const n = 9; for (let i = 0; i < n; i++) { const x = hw + 0.15 + (W.w - 2 * hw - 0.3) * (i / (n - 1)); let top = 0; for (const q of W.bodies) { if (q === b || q.pop || q.kind === 'ball') continue; const e = ext(q); if (e[1] > x - hw && e[0] < x + hw) top = Math.min(top, e[2]); } const sc_ = top + (Math.abs(x - W.w / 2) / W.w) * 0.8 - (i === lastDrop ? 0 : 0) ; if (!best || sc_ > best.s + 0.01 || (Math.abs(sc_ - best.s) < 0.01 && Math.random() < 0.4)) best = { s: sc_, x, top, i }; }
    lastDrop = best.i; b.x = best.x; b.y = Math.max(-W.h + (b.y - y0) + 0.05, best.top - hh - 0.25); b.vy = 1; xf(b); W.wake(b); K.sfx('pop'); return b; }
  let lastDrop = -1;
  const trayCol = {}; TRAY.forEach((k, i) => trayCol[k] = (i * 2) % PAL.length);
  function spawn(kind, x, y) { const ci = trayCol[kind] != null ? trayCol[kind] : 0; trayCol[kind] = (ci + 1 + (kind.length % 2)) % PAL.length; paintTray(kind); const b = W.add(kind, x, y, 0, { col: PAL[ci], seed: Math.random() * 100 }); const ext = b.r; b.x = Math.max(ext * 0.7, Math.min(W.w - ext * 0.7, b.x)); xf(b); while (W.bodies.filter(q => q.kind !== 'ball' && !q.pop).length > 40) { const old = W.bodies.find(q => q.kind !== 'ball' && !q.pop); old.pop = 0.001; } return b; }
  // ---------- buttons ----------
  function knock() { if (!started) return; const fromLeft = Math.random() < 0.5 || true; const b = W.add('ball', fromLeft ? -1.3 : W.w + 1.3, -1.16, 0, { drive: fromLeft ? 9 : -9 }); b.vx = b.drive; K.sfx('whoosh'); W.bodies.forEach(W.wake); }
  function clear() { if (!started) return; W.bodies.forEach(b => { if (!b.pop) b.pop = 0.001; }); K.sfx('chime'); }
  K.button({ k: 'knock', label: window.innerWidth < 500 ? 'Knock down' : 'Knock it down', icon: IC.knock, on: () => (mode3 && B3 ? B3.knock() : knock()) });
  K.button({ k: 'clear', label: 'Clear', icon: IC.clear, on: () => (mode3 && B3 ? B3.clear() : clear()) });
  // ---------- 3D mode (build3d-20261108) ----------
  const IC3 = { cube: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M16 3.5l11 6v13l-11 6-11-6v-13z" fill="currentColor" fill-opacity=".16"/><path d="M5 9.5l11 6 11-6M16 15.5v13"/></svg>',
    flat: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><rect x="4" y="13" width="11" height="11" rx="2" fill="currentColor" fill-opacity=".2"/><rect x="17" y="13" width="11" height="11" rx="2"/><path d="M8 13l4-6h8l4 6"/></svg>' };
  let B3 = null, mode3 = false;
  const b3b = K.button({ k: 'three', label: '3D', icon: IC3.cube, on: () => set3(!mode3) });
  K.bar.insertBefore(b3b, K.bar.children[1]);
  function set3(on) { if (on && !B3) { B3 = blocks3d(K, { brand: !FULLK }); if (!B3) { K.sfx('beep'); return; } }
    mode3 = on; box.style.display = on ? 'none' : ''; tray.style.display = on ? 'none' : ''; B3 && B3.show(on);
    b3b.innerHTML = (on ? IC3.flat : IC3.cube) + `<span>${on ? 'Flat' : '3D'}</span>`; b3b.classList.toggle('on', on); b3b.setAttribute('aria-label', on ? 'Flat' : '3D');
    try { localStorage.setItem('rp:blocks:mode', on ? '3d' : '2d'); } catch (e) { } if (!on) { size(); draw(); } }
  const onRs3 = () => { if (mode3 && B3) B3.layout(); }; window.addEventListener('resize', onRs3);
  // ---------- loop ----------
  let raf = 0, last = 0, lastHit = 0; const fps = { n: 0, t: 0 };
  function loop(t) { const dt = Math.min(1 / 30, last ? (t - last) / 1000 : 1 / 60); last = t; fps.n++; fps.t += dt; if (fps.t > 1) { api.fps = Math.round(fps.n / fps.t); fps.n = fps.t = 0; }
    if (drag) { const b = drag.b; const c = Math.cos(b.a), s = Math.sin(b.a); // keep the grabbed point under the finger
      if (drag.turn && performance.now() > drag.turn.until) { const keep = drag.turn; drag.turn = null; release(); }
      else { let gx = drag.tx - (c * drag.off[0] - s * drag.off[1]), gy = drag.ty - (s * drag.off[0] + c * drag.off[1]);
        // stay inside the room and above the floor
        let minY = 1e9, maxY = -1e9, minX = 1e9, maxX = -1e9; b.wp.forEach(p => p.forEach(([x, y]) => { minY = Math.min(minY, y - b.y); maxY = Math.max(maxY, y - b.y); minX = Math.min(minX, x - b.x); maxX = Math.max(maxX, x - b.x); }));
        gy = Math.min(gy, -maxY - 0.01); gy = Math.max(gy, -W.h - minY + 0.2); gx = Math.max(-minX + 0.02, Math.min(W.w - maxX - 0.02, gx));
        const mx = 30; b.vx = Math.max(-mx, Math.min(mx, (gx - b.x) / dt * 0.6)); b.vy = Math.max(-mx, Math.min(mx, (gy - b.y) / dt * 0.6)); let da = drag.ta - b.a; b.w = Math.max(-14, Math.min(14, da / dt * 0.5)); } }
    W.step(dt);
    for (const b of W.bodies) if (b.pop) b.pop += dt * 4;
    const before = W.bodies.length; W.bodies = W.bodies.filter(b => !(b.pop && b.pop >= 1) && !(b.kind === 'ball' && (b.x < -4 || b.x > W.w + 4)) && b.y < 20);
    if (W.bodies.length < before && drag && !W.bodies.includes(drag.b)) drag = null;
    if (W.events.length) { const v = Math.max(...W.events.map(e => e.v)); W.events.length = 0; if (t - lastHit > 90) { lastHit = t; K.sfx(v > 6 ? 'thud' : 'click'); } }
    // ball leaves on the far side
    for (const b of W.bodies) if (b.kind === 'ball' && b.x > W.w - b.r && b.vx > 0) { b.noWall = true; }
    draw(); raf = requestAnimationFrame(loop); }
  const ro = new ResizeObserver(() => { if (!mode3) { size(); draw(); } }); ro.observe(box);
  size(); paintTray(); raf = requestAnimationFrame(loop);
  try { if (localStorage.getItem('rp:blocks:mode') === '3d') set3(true); } catch (e) { }
  const api = { world: W, KINDS, spawn, knock, clear, get started() { return started; }, count: () => W.bodies.filter(b => b.kind !== 'ball' && !b.pop).length, sleeping: () => W.bodies.filter(b => b.sleep).length, toS, toW, fps: 0,
    tower: n => { for (let i = 0; i < n; i++) { const b = spawn('cube', W.w / 2, -0.8 - i * 1.6); b.sleep = false; } }, set3, get b3() { return B3; }, get mode3() { return mode3; } };
  stage._blocks = api;
  return { destroy() { cancelAnimationFrame(raf); ro.disconnect(); window.removeEventListener('pointermove', trayMove); window.removeEventListener('pointerup', trayUp); window.removeEventListener('pointercancel', trayUp); window.removeEventListener('resize', onRs3); B3 && B3.destroy(); K.destroy(); } };
}

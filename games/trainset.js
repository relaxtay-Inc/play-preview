// Train Set (Little kids): drag wooden track pieces (straight, curve, bridge, tunnel, station) from the tray onto a grid table;
// they snap into the grid and turn themselves to join the track; tap a piece to turn it. Make a loop lays a ready loop. Go runs the
// train along the track (over the bridge, through the tunnel); at an open end it gently stops and backs up. Tap a station for
// passengers: they hop on, and hop off at the next station. Toot is a soft whistle. Just for fun: never calls ctx.win/ctx.lose.
// ---- Little kids kit (shared look + sound for the Little kids toys; copied into each module, prefix PFX) ----
// Usage inside mount(): const K = littleKit(stage, 'bl', { title:'Play Blocks', icon:'<svg…>', blurb:'Stack, build, knock down!' , onStart(){…} });
// K.sfx('click'|'thud'|'pop'|'beep'|'chime'|'whoosh'|'snap'|'horn'|'splash'), K.muted(), K.bar (top button bar element), K.destroy()
import { kidsPalette, kidsBrand, kpick } from '../kidscolors.js'; // colour-20261108: Little kids colours (full | brand)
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
  .${P}-tag{display:block;margin-top:10px;font:800 13px Manrope,sans-serif;color:#5d6b6e;letter-spacing:.02em}${kidsBrand() ? '' : `
  /* colour-20261108: playful full-colour start card + toy buttons */
  .${P}-ov{background:linear-gradient(135deg,rgba(255,82,82,.62),rgba(255,193,7,.58) 30%,rgba(76,175,80,.58) 55%,rgba(33,150,243,.62) 78%,rgba(156,39,176,.62))}
  .${P}-card{position:relative;overflow:hidden}
  .${P}-card>*{position:relative}
  .${P}-card::before{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 7% 14%,#ff5252 0 7px,transparent 8px),radial-gradient(circle at 93% 12%,#ffc107 0 9px,transparent 10px),radial-gradient(circle at 12% 86%,#2196f3 0 8px,transparent 9px),radial-gradient(circle at 89% 82%,#4caf50 0 8px,transparent 9px),radial-gradient(circle at 96% 48%,#e040fb 0 5px,transparent 6px),radial-gradient(circle at 4% 50%,#ff9800 0 5px,transparent 6px),radial-gradient(circle at 26% 6%,#00bcd4 0 4px,transparent 5px),radial-gradient(circle at 72% 95%,#ff4081 0 5px,transparent 6px),radial-gradient(circle at 80% 30%,#8bc34a 0 4px,transparent 5px),radial-gradient(circle at 20% 34%,#ffeb3b 0 4px,transparent 5px)}
  .${P}-card::after{content:'';position:absolute;left:0;right:0;top:0;height:9px;background:linear-gradient(90deg,#f44336,#ff9800,#ffc107,#4caf50,#2196f3,#9c27b0)}
  .${P}-go{margin:12px 0 8px;background:radial-gradient(circle at 35% 30%,#ff8a80,#f44336 58%,#d32f2f);box-shadow:0 6px 0 #b71c1c,0 0 0 9px #ffd54f,0 0 0 17px #81d4fa}
  .${P}-go:active{box-shadow:0 2px 0 #b71c1c,0 0 0 9px #ffd54f,0 0 0 17px #81d4fa}
  .${P}-tag{color:#7e57c2}
  .${P}-bar .${P}-btn:nth-child(2){--b:#d7f5d3;--f:#1d6b25;--s:#a5dd9d;--B:#2e9d3a;--S:#1d6b25;--F:#fff}
  .${P}-bar .${P}-btn:nth-child(3){--b:#fff1b8;--f:#7a4b00;--s:#f2cf5b;--B:#ffc107;--S:#c79100;--F:#3d2800}
  .${P}-bar .${P}-btn:nth-child(4){--b:#d4ebff;--f:#0b4f8a;--s:#9ccaf3;--B:#1e88e5;--S:#0b4f8a;--F:#fff}
  .${P}-bar .${P}-btn:nth-child(5){--b:#ffd6e3;--f:#9b1d4a;--s:#f5a3bd;--B:#e91e63;--S:#9b1d4a;--F:#fff}
  .${P}-bar .${P}-btn:nth-child(6){--b:#e8dcff;--f:#4f2a99;--s:#c3acf5;--B:#7e57c2;--S:#4f2a99;--F:#fff}
  .${P}-bar .${P}-btn:nth-child(7){--b:#ffe0c2;--f:#8a3b00;--s:#f6b98a;--B:#ef6c00;--S:#8a3b00;--F:#fff}
  .${P}-bar .${P}-btn:nth-child(8){--b:#d3f4f7;--f:#00606b;--s:#93dbe3;--B:#00acc1;--S:#00606b;--F:#fff}
  .${P}-bar .${P}-btn[data-k=snd]{--b:#eef7f8;--f:#014b54;--s:#b3dde2}
  .${P}-bar .${P}-btn:not(.dk){background:var(--b,#eef7f8);color:var(--f,#014b54);box-shadow:0 2px 0 var(--s,#b3dde2)}
  .${P}-bar .${P}-btn.on:not(.dk){background:var(--B,#017785);color:var(--F,#fff);box-shadow:0 2px 0 var(--S,#014b54)}
  .${P}-bar .${P}-btn:active{box-shadow:none}`}`;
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
  const P = 'ts';
  const FULL = !kidsBrand();
  ctx.status && ctx.status('');
  const COLS = 6, ROWS = 5, CELL = 120, M = 20, TW = COLS * CELL + 2 * M, TH = ROWS * CELL + 2 * M;
  const TAU = Math.PI * 2;
  const C = { teal: '#017785', td: '#01606b', tdd: '#014b54', t50: '#eef7f8', t100: '#d9eef0', t200: '#b3dde2', ink: '#0d1517', g1: '#f3f5f5', g2: '#c9d1d2', g3: '#8a979a', g4: '#5d6b6e', wood: '#e2c79d', woodD: '#c9a874', woodL: '#efdcbc', groove: '#a7834f' };
  const OPP = e => (e + 2) % 4;
  const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];
  const MID = [[.5, 0], [1, .5], [.5, 1], [0, .5]];
  const STRAIGHTS = { straight: 1, bridge: 1, tunnel: 1, station: 1 };
  const PIECES = ['straight', 'curve', 'bridge', 'tunnel', 'station'];
  const PNAME = { straight: 'Straight', curve: 'Curve', bridge: 'Bridge', tunnel: 'Tunnel', station: 'Station' };
  function edges(p) { if (!p) return []; if (p.type === 'curve') return [p.rot % 4, (p.rot + 1) % 4]; return p.rot % 2 ? [0, 2] : [1, 3]; }
  function other(p, e) { const es = edges(p); return es[0] === e ? es[1] : es[1] === e ? es[0] : -1; }
  function hasE(p, e) { return edges(p).includes(e); }
  function plen(p) { return p.type === 'curve' ? Math.PI / 4 : 1; }
  const rr = (X, x, y, w, h, r) => { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); };
  // point + heading on a piece, cell-local (0..1), path from edge a to edge b, t in [0,1]
  function ptOn(p, a, b, t) {
    if (p.type !== 'curve') { const A = MID[a], B = MID[b]; return [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, Math.atan2(B[1] - A[1], B[0] - A[0])]; }
    const A = MID[a], B = MID[b]; const cx = (a === 1 || b === 1) ? 1 : 0, cy = (a === 2 || b === 2) ? 1 : 0;
    const ta = Math.atan2(A[1] - cy, A[0] - cx), tb = Math.atan2(B[1] - cy, B[0] - cx); let d = tb - ta; while (d > Math.PI) d -= TAU; while (d < -Math.PI) d += TAU;
    const th = ta + d * t; return [cx + Math.cos(th) * .5, cy + Math.sin(th) * .5, th + Math.sign(d) * Math.PI / 2];
  }
  // ---------- drawing pieces ----------
  function woodBand(X, draw, w) { X.lineCap = 'butt'; draw(); X.strokeStyle = C.woodD; X.lineWidth = w + 6; X.stroke(); draw(); X.strokeStyle = C.wood; X.lineWidth = w; X.stroke(); }
  function drawPiece(X, p, x, y, s, opt) { // x,y top-left in px, s = cell size px
    opt = opt || {}; X.save(); X.translate(x, y); X.scale(s / CELL, s / CELL);
    const W = 66, G = 15;
    if (p.type === 'curve') {
      const r = p.rot % 4; const cx = (r === 0 || r === 1) ? CELL : 0, cy = (r === 1 || r === 2) ? CELL : 0; const a0 = [Math.PI / 2, Math.PI, -Math.PI / 2, 0][r];
      X.save(); X.beginPath(); X.rect(0, 0, CELL, CELL); X.clip();
      X.fillStyle = 'rgba(13,21,23,.14)'; X.beginPath(); X.arc(cx + 4, cy + 5, 60 + W / 2 + 3, a0, a0 + Math.PI / 2); X.arc(cx + 4, cy + 5, 60 - W / 2 - 3, a0 + Math.PI / 2, a0, true); X.closePath(); X.fill();
      woodBand(X, () => { X.beginPath(); X.arc(cx, cy, 60, a0 - .02, a0 + Math.PI / 2 + .02); }, W);
      X.strokeStyle = 'rgba(255,255,255,.25)'; X.lineWidth = 2; for (let k = 0; k < 3; k++) { X.beginPath(); X.arc(cx, cy, 36 + k * 22, a0, a0 + Math.PI / 2); X.stroke(); }
      X.strokeStyle = C.groove; X.lineWidth = 5; [60 - G, 60 + G].forEach(rad => { X.beginPath(); X.arc(cx, cy, rad, a0 - .02, a0 + Math.PI / 2 + .02); X.stroke(); });
      X.restore();
    } else {
      X.save(); X.translate(CELL / 2, CELL / 2); if (p.rot % 2) X.rotate(Math.PI / 2); X.translate(-CELL / 2, -CELL / 2);
      const y0 = CELL / 2 - W / 2;
      if (p.type === 'station') { X.fillStyle = 'rgba(13,21,23,.14)'; rr(X, 6, 8, CELL - 8, 30, 6); X.fill(); X.fillStyle = '#f4f6f6'; rr(X, 4, 4, CELL - 8, 26, 6); X.fill(); X.strokeStyle = C.g2; X.lineWidth = 2; X.stroke(); X.fillStyle = kpick('#e53935', C.teal); X.fillRect(4, 26, CELL - 8, 4); if (FULL) { ['#e53935', '#ffc107', '#43a047', '#1e88e5'].forEach((c, i) => { X.fillStyle = c; X.fillRect(4 + i * (CELL - 8) / 4, 4, (CELL - 8) / 4, 5); }); } }
      if (p.type === 'bridge') { X.fillStyle = 'rgba(13,21,23,.22)'; X.fillRect(0, y0 + 10, CELL, W + 8); X.fillStyle = kpick('#1e88e5', C.g3); [18, CELL - 26].forEach(px => { rr(X, px, y0 - 12, 8, W + 24, 3); X.fill(); }); }
      else { X.fillStyle = 'rgba(13,21,23,.14)'; X.fillRect(0, y0 + 5, CELL, W + 3); }
      X.fillStyle = C.woodD; X.fillRect(0, y0 - 3, CELL, W + 6); X.fillStyle = p.type === 'bridge' ? C.woodL : C.wood; X.fillRect(0, y0, CELL, W);
      X.strokeStyle = 'rgba(255,255,255,.25)'; X.lineWidth = 2; for (let k = 0; k < 3; k++) { X.beginPath(); X.moveTo(0, y0 + 10 + k * 22); X.lineTo(CELL, y0 + 10 + k * 22); X.stroke(); }
      X.strokeStyle = C.groove; X.lineWidth = 5; [CELL / 2 - G, CELL / 2 + G].forEach(yy => { X.beginPath(); X.moveTo(0, yy); X.lineTo(CELL, yy); X.stroke(); });
      if (p.type === 'bridge') { [y0 - 9, y0 + W + 1].forEach(yy => { X.fillStyle = kpick('#e53935', C.tdd); rr(X, 2, yy, CELL - 4, 8, 4); X.fill(); X.fillStyle = 'rgba(255,255,255,.35)'; rr(X, 4, yy + 1, CELL - 8, 3, 2); X.fill(); X.fillStyle = '#fff'; [14, CELL / 2, CELL - 14].forEach(px => { X.beginPath(); X.arc(px, yy + 4, 3, 0, TAU); X.fill(); }); }); }
      if (p.type === 'station') { X.fillStyle = kpick('#1e88e5', C.tdd); rr(X, CELL - 34, 6, 26, 18, 4); X.fill(); X.fillStyle = '#fff'; X.font = '800 13px Manrope,sans-serif'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('R', CELL - 21, 15.5); }
      X.restore();
    }
    X.restore();
  }
  function drawTunnelTop(X, p, x, y, s) {
    X.save(); X.translate(x, y); X.scale(s / CELL, s / CELL); X.translate(CELL / 2, CELL / 2); if (p.rot % 2) X.rotate(Math.PI / 2);
    X.fillStyle = 'rgba(13,21,23,.18)'; rr(X, -38, -50, 84, 108, 26); X.fill();
    const g = X.createLinearGradient(0, -52, 0, 52); g.addColorStop(0, kpick('#ff8a65', '#9fb4b0')); g.addColorStop(1, kpick('#e64a19', '#6f8783')); X.fillStyle = g; rr(X, -42, -54, 84, 108, 26); X.fill();
    X.fillStyle = kpick('#4caf50', '#7fb59a'); X.beginPath(); X.ellipse(0, -10, 36, 30, 0, 0, TAU); X.fill(); X.fillStyle = kpick('#8bd36b', '#9cc9b0'); X.beginPath(); X.ellipse(-8, -18, 16, 12, 0, 0, TAU); X.fill();
    X.fillStyle = C.ink; [-42, 42].forEach(px => { X.beginPath(); X.ellipse(px, 0, 7, 30, 0, 0, TAU); X.fill(); });
    X.strokeStyle = kpick('#ffd54f', '#d5dcda'); X.lineWidth = 4; [-42, 42].forEach(px => { X.beginPath(); X.ellipse(px, 0, 9, 33, 0, 0, TAU); X.stroke(); });
    X.restore();
  }
  function person(X, x, y, k, s) { const skins = ['#f1c9a5', '#c68e62', '#8d5a3b', '#e8b88f'], shirts = kpick(['#e53935', '#1e88e5', '#fdd835', '#43a047', '#8e24aa', '#fb8c00'], [C.teal, '#fff', C.ink, C.t200]); s = s || 1; X.fillStyle = shirts[k % shirts.length]; X.strokeStyle = 'rgba(13,21,23,.35)'; X.lineWidth = 1.2; X.beginPath(); X.arc(x, y + 3 * s, 8 * s, 0, TAU); X.fill(); X.stroke(); X.fillStyle = skins[k % 4]; X.beginPath(); X.arc(x, y - 2 * s, 5.5 * s, 0, TAU); X.fill(); X.fillStyle = ['#3a2a1e', '#0d1517', '#7a5a36', '#d8b36a'][(k + 1) % 4]; X.beginPath(); X.arc(x, y - 4 * s, 5.5 * s, Math.PI, TAU); X.fill(); }
  function drawEngine(X) {
    X.fillStyle = 'rgba(13,21,23,.2)'; rr(X, -34, -17, 70, 38, 12); X.fill();
    X.fillStyle = C.ink; [-20, 0, 20].forEach(px => { rr(X, px - 7, -21, 14, 6, 2); X.fill(); rr(X, px - 7, 15, 14, 6, 2); X.fill(); });
    X.fillStyle = kpick('#e53935', C.teal); rr(X, -36, -18, 72, 36, 12); X.fill();
    X.fillStyle = 'rgba(255,255,255,.2)'; rr(X, -32, -15, 64, 9, 5); X.fill();
    X.fillStyle = kpick('#b71c1c', C.tdd); rr(X, -36, -18, 26, 36, 10); X.fill(); X.fillStyle = kpick('#1e88e5', '#24343a'); rr(X, -31, -12, 14, 24, 4); X.fill();
    X.fillStyle = kpick('#ffd600', '#fff'); X.fillRect(-8, -2.5, 38, 5);
    X.fillStyle = C.ink; X.beginPath(); X.arc(18, 0, 7, 0, TAU); X.fill(); X.fillStyle = '#3a4a4f'; X.beginPath(); X.arc(18, 0, 4, 0, TAU); X.fill();
    X.fillStyle = '#fffbe6'; X.beginPath(); X.arc(35, 0, 4, 0, TAU); X.fill();
  }
  function drawCar(X, k, riders) {
    const body = FULL ? ['#fdd835', '#1e88e5', '#43a047', '#8e24aa'][k % 4] : k % 2 ? C.ink : '#fff', trim = FULL ? ['#e53935', '#fff', '#fff', '#fff'][k % 4] : k % 2 ? '#fff' : C.ink;
    X.fillStyle = 'rgba(13,21,23,.18)'; rr(X, -27, -15, 56, 34, 9); X.fill();
    X.fillStyle = C.ink; [-14, 14].forEach(px => { rr(X, px - 7, -20, 14, 6, 2); X.fill(); rr(X, px - 7, 14, 14, 6, 2); X.fill(); });
    X.fillStyle = body; rr(X, -28, -17, 56, 34, 9); X.fill(); X.strokeStyle = trim; X.lineWidth = 2.5; rr(X, -24, -13, 48, 26, 6); X.stroke();
    X.fillStyle = kpick('#e53935', C.teal); X.fillRect(-32, -2, 4, 4); X.fillRect(28, -2, 4, 4);
    (riders || []).forEach((r, i) => person(X, -11 + i * 22, 0, r.k, .95));
  }

  // ---------- UI ----------
  const IC = {
    go: '<svg viewBox="0 0 32 32" fill="currentColor"><path d="M10 6.5v19l16-9.5z"/></svg>',
    stop: '<svg viewBox="0 0 32 32" fill="currentColor"><rect x="8" y="8" width="16" height="16" rx="3"/></svg>',
    horn: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13h5l9-6v18l-9-6H5z" fill="currentColor" fill-opacity=".2"/><path d="M23 11c2 2.5 2 7.5 0 10M26.5 8c3.5 4.5 3.5 11.5 0 16"/></svg>',
    loop: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"><rect x="6" y="8" width="20" height="16" rx="8"/><path d="M6 16h0" /></svg>',
    clear: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 26h20"/><path d="M19 5l7 7-9 9h-5l-4-4z" fill="currentColor" fill-opacity=".18"/><path d="M12.5 11.5l7 7"/></svg>',
    title: '<svg viewBox="0 0 110 110"><rect x="10" y="20" width="90" height="70" rx="35" fill="none" stroke="#c9a874" stroke-width="22"/><rect x="10" y="20" width="90" height="70" rx="35" fill="none" stroke="#e2c79d" stroke-width="16"/><rect x="10" y="20" width="90" height="70" rx="35" fill="none" stroke="#a7834f" stroke-width="2" stroke-dasharray="0" transform="translate(0 0)"/><g transform="translate(55 20)">' + kpick('<rect x="-56" y="-10" width="22" height="20" rx="5" fill="#43a047" stroke="#0d1517" stroke-width="2"/><rect x="-30" y="-10" width="22" height="20" rx="5" fill="#fdd835" stroke="#0d1517" stroke-width="2"/><rect x="-6" y="-11" width="34" height="22" rx="7" fill="#e53935"/><rect x="-6" y="-11" width="12" height="22" rx="5" fill="#b71c1c"/><rect x="0" y="-2.5" width="26" height="5" fill="#ffd600"/>', '<rect x="-30" y="-10" width="22" height="20" rx="5" fill="#fff" stroke="#0d1517" stroke-width="2"/><rect x="-6" y="-11" width="34" height="22" rx="7" fill="#017785"/><rect x="-6" y="-11" width="12" height="22" rx="5" fill="#014b54"/>') + '<circle cx="17" cy="0" r="4" fill="#0d1517"/></g><circle cx="78" cy="9" r="5" fill="#fff" opacity=".9"/><circle cx="88" cy="4" r="3.5" fill="#fff" opacity=".7"/></svg>',
  };
  let started = false;
  const K = littleKit(stage, P, { title: 'Train Set', icon: IC.title, blurb: 'Build a track, then tap Go!', onStart() { started = true; if (!state.grid.some(Boolean)) pulse(loopBtn); } });
  const st = document.createElement('style'); st.textContent = `
  .ts-box{position:relative;width:min(100%,calc((100vh - 440px) * 1.1875));aspect-ratio:${TW}/${TH};margin:0 auto;border-radius:24px;touch-action:none;box-shadow:0 10px 24px rgba(1,75,84,.16)}
  .ts-c{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;border-radius:24px}
  .ts-tray{display:flex;gap:10px;margin-top:12px;overflow-x:auto;overflow-y:hidden;padding:4px 2px 8px;touch-action:pan-x;scrollbar-width:none;-webkit-overflow-scrolling:touch}
  .ts-tray::-webkit-scrollbar{display:none}
  .ts-t{flex:1 0 92px;min-width:92px;height:96px;border-radius:20px;border:0;background:#eef7f8;box-shadow:0 2px 0 #b3dde2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font:800 12px Manrope,system-ui,sans-serif;color:#014b54;touch-action:pan-x;cursor:grab;padding:0}
  ${kpick(`.ts-t canvas{width:60px;height:60px;pointer-events:none}.ts-t[data-p=straight]{background:#fff1b8;color:#7a4b00;box-shadow:0 2px 0 #f2cf5b}.ts-t[data-p=curve]{background:#ffd6e3;color:#9b1d4a;box-shadow:0 2px 0 #f5a3bd}.ts-t[data-p=bridge]{background:#d4ebff;color:#0b4f8a;box-shadow:0 2px 0 #9ccaf3}.ts-t[data-p=tunnel]{background:#ffe0c2;color:#8a3b00;box-shadow:0 2px 0 #f6b98a}.ts-t[data-p=station]{background:#d7f5d3;color:#1d6b25;box-shadow:0 2px 0 #a5dd9d}.ts-t:active{filter:brightness(.95)}`, `.ts-t canvas{width:60px;height:60px;pointer-events:none}`)}.ts-t span{pointer-events:none}.ts-t:active{background:#d9eef0}
  .ts-btn.pulse{animation:tsPulse 1s ease-in-out 3}
  @keyframes tsPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.12);box-shadow:0 0 0 6px rgba(1,119,133,.25)}}
  @media (max-width:500px){.ts-box{width:min(100%,calc((100vh - 600px) * 1.1875))}.ts-tray{margin-top:8px;padding-bottom:4px}.ts-t{flex-basis:76px;min-width:76px;height:76px;gap:1px}.ts-t canvas{width:44px;height:44px}}`;
  stage.appendChild(st);
  const box = document.createElement('div'); box.className = 'ts-box'; box.innerHTML = '<canvas class="ts-c" aria-label="Train table. Drag track pieces here."></canvas>';
  const tray = document.createElement('div'); tray.className = 'ts-tray'; tray.setAttribute('aria-label', 'Track pieces');
  K.root.appendChild(box); K.root.appendChild(tray);
  const CV = box.querySelector('canvas'), X = CV.getContext('2d');
  const goBtn = K.button({ k: 'go', icon: IC.go, label: 'Go', on() { state.running ? stopTrain() : goTrain(); } }); goBtn.classList.add('on');
  const hornBtn = K.button({ k: 'horn', icon: IC.horn, label: 'Toot', on() { toot(); } });
  const loopBtn = K.button({ k: 'loop', icon: IC.loop, label: 'Make a loop', on() { makeLoop(); } });
  K.button({ k: 'clear', icon: IC.clear, label: 'Clear', on() { clearAll(); K.sfx('whoosh'); } });
  function pulse(b) { b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse'); }
  function setGoBtn() { goBtn.innerHTML = (state.running ? IC.stop : IC.go) + `<span>${state.running ? 'Stop' : 'Go'}</span>`; goBtn.setAttribute('aria-label', state.running ? 'Stop' : 'Go'); }
  // ---------- state ----------
  const state = { grid: new Array(COLS * ROWS).fill(null), train: null, running: false, people: [], stops: 0, toots: 0, placed: 0, rotations: 0, boarded: 0, dropped: 0, reversals: 0, distance: 0, smoke: [], fx: [] };
  const G = (cx, cy) => (cx < 0 || cy < 0 || cx >= COLS || cy >= ROWS) ? null : state.grid[cy * COLS + cx];
  const setG = (cx, cy, p) => { state.grid[cy * COLS + cx] = p; };
  let nid = 1;
  function connCount(cx, cy, p) { let n = 0; edges(p).forEach(e => { const q = G(cx + DX[e], cy + DY[e]); if (q && hasE(q, OPP(e))) n++; }); return n; }
  function bestRot(cx, cy, p) { const nR = p.type === 'curve' ? 4 : 2; let best = p.rot % nR, bs = connCount(cx, cy, p); for (let r = 0; r < nR; r++) { const q = { type: p.type, rot: r }; const s = connCount(cx, cy, q); if (s > bs) { bs = s; best = r; } } return best; }
  function place(type, cx, cy, rot, noAuto) { if (cx < 0 || cy < 0 || cx >= COLS || cy >= ROWS || G(cx, cy)) return null; const p = { id: nid++, type, rot: rot || 0, pop: 1, people: 0 }; if (!noAuto) p.rot = bestRot(cx, cy, p); setG(cx, cy, p); state.placed++; K.sfx('snap'); trainCheck(); return p; }
  function smartSpot(type) {
    let best = null, bs = -1;
    for (let cy = 0; cy < ROWS; cy++) for (let cx = 0; cx < COLS; cx++) { const p = G(cx, cy); if (!p) continue; edges(p).forEach(e => { const nx = cx + DX[e], ny = cy + DY[e]; if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS || G(nx, ny)) return; const q = { type, rot: 0 }; q.rot = bestRot(nx, ny, q); const s = connCount(nx, ny, q); if (s > bs) { bs = s; best = [nx, ny]; } }); }
    if (best) return best; const order = [[2, 2], [3, 2], [2, 1], [3, 1], [1, 2], [4, 2], [2, 3], [3, 3]]; for (const c of order) if (!G(c[0], c[1])) return c;
    for (let i = 0; i < COLS * ROWS; i++) if (!state.grid[i]) return [i % COLS, Math.floor(i / COLS)]; return null;
  }
  function rotatePiece(cx, cy) { const p = G(cx, cy); if (!p) return; p.rot = (p.rot + 1) % (p.type === 'curve' ? 4 : 2); p.spin = 1; state.rotations++; K.sfx('click'); trainCheck(); }
  function removePiece(cx, cy) { const p = G(cx, cy); if (!p) return; setG(cx, cy, null); state.people = state.people.filter(h => !(h.st === p && h.s === 'wait')); trainCheck(); }
  function clearAll() { loopGen++; state.grid.fill(null); state.train = null; state.running = false; state.people = []; setGoBtn(); }
  let loopGen = 0;
  function makeLoop() {
    clearAll();
    const L = [[0, 0, 'curve', 1], [1, 0, 'straight', 0], [2, 0, 'straight', 0], [3, 0, 'bridge', 0], [4, 0, 'straight', 0], [5, 0, 'curve', 2], [5, 1, 'straight', 1], [5, 2, 'straight', 1], [5, 3, 'curve', 3], [4, 3, 'straight', 0], [3, 3, 'tunnel', 0], [2, 3, 'station', 0], [1, 3, 'straight', 0], [0, 3, 'curve', 0], [0, 2, 'straight', 1], [0, 1, 'straight', 1]];
    const gen = (loopGen = (loopGen || 0) + 1);
    L.forEach((q, i) => setTimeout(() => { if (gen !== loopGen) return; if (!G(q[0], q[1])) { const p = place(q[2], q[0], q[1], q[3], true); if (p) p.pop = 1; } if (i === L.length - 1) { placeTrain(); pulse(goBtn); } }, i * 60));
  }
  // ---------- sound ----------
  function tone(f0, f1, dur, type, vol, delay) { if (K.muted()) return; const a = K.ac(); if (!a) return; try { const t = a.currentTime + (delay || 0); const os = a.createOscillator(), g = a.createGain(); os.type = type || 'sine'; os.frequency.setValueAtTime(f0, t); if (f1) os.frequency.linearRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || .1, t + .05); g.gain.setValueAtTime(vol || .1, t + dur * .75); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); const lfo = a.createOscillator(), lg = a.createGain(); lfo.frequency.value = 6; lg.gain.value = f0 * .006; lfo.connect(lg).connect(os.frequency); lfo.start(t); lfo.stop(t + dur + .05); os.connect(g).connect(a.destination); os.start(t); os.stop(t + dur + .05); } catch (e) { } }
  function toot() { state.toots++; tone(587, 0, .55, 'sine', .09); tone(740, 0, .55, 'sine', .07); tone(880, 0, .55, 'triangle', .03); tone(587, 0, .38, 'sine', .08, .66); tone(740, 0, .38, 'sine', .06, .66); if (state.train) { for (let i = 0; i < 5; i++) state.smoke.push(Object.assign(trainPt(state.train.pos), { t: -i * .06, life: 1.4, big: 1 })); } }

  // ---------- train ----------
  const SP = 0.6, NCARS = 2, VMAX = 1.05, ACC = 1.5;
  function advance(pos, ds) {
    let { cx, cy, a, b, t } = pos; let p = G(cx, cy); if (!p) return { pos, blocked: true };
    let guard = 0;
    while (Math.abs(ds) > 1e-9 && guard++ < 60) {
      const len = plen(p);
      if (ds > 0) { const room = (1 - t) * len; if (ds <= room) { t += ds / len; ds = 0; break; } ds -= room; t = 1; const nx = cx + DX[b], ny = cy + DY[b], q = G(nx, ny); if (!q || !hasE(q, OPP(b))) return { pos: { cx, cy, a, b, t }, blocked: true, rem: ds }; const na = OPP(b); cx = nx; cy = ny; p = q; a = na; b = other(q, na); t = 0; }
      else { const room = t * len; if (-ds <= room) { t += ds / len; ds = 0; break; } ds += room; t = 0; const nx = cx + DX[a], ny = cy + DY[a], q = G(nx, ny); if (!q || !hasE(q, OPP(a))) return { pos: { cx, cy, a, b, t }, blocked: true, rem: ds }; const nb = OPP(a); cx = nx; cy = ny; p = q; b = nb; a = other(q, nb); t = 1; }
    }
    return { pos: { cx, cy, a, b, t }, blocked: false };
  }
  function trainPt(pos) { const p = G(pos.cx, pos.cy); if (!p) return { x: 0, y: 0, a: 0, type: '' }; const [u, v, h] = ptOn(p, pos.a, pos.b, pos.t); return { x: M + (pos.cx + u) * CELL, y: M + (pos.cy + v) * CELL, a: h, type: p.type }; }
  function placeTrain() {
    let cand = null;
    for (let i = 0; i < state.grid.length && !cand; i++) { const p = state.grid[i]; if (p && p.type === 'station' && connCount(i % COLS, Math.floor(i / COLS), p) === 2) cand = i; }
    for (let i = 0; i < state.grid.length && cand == null; i++) { const p = state.grid[i]; if (p && p.type !== 'tunnel' && connCount(i % COLS, Math.floor(i / COLS), p) === 2) cand = i; }
    for (let i = 0; i < state.grid.length && cand == null; i++) if (state.grid[i]) cand = i;
    if (cand == null) { state.train = null; return null; }
    const cx = cand % COLS, cy = Math.floor(cand / COLS), p = state.grid[cand], es = edges(p);
    state.train = { pos: { cx, cy, a: es[0], b: es[1], t: .55 }, v: 0, dir: 1, wait: 0, served: p.type === 'station' ? p.id : null, riders: [[], []], puff: 0 };
    return state.train;
  }
  function trainCheck() { const tr = state.train; if (!tr) return; const p = G(tr.pos.cx, tr.pos.cy); if (!p) { state.train = null; if (state.running) { state.running = false; setGoBtn(); } state.people = state.people.filter(h => h.s === 'wait'); return; } if (!(hasE(p, tr.pos.a) && hasE(p, tr.pos.b))) { const es = edges(p); tr.pos.a = es[0]; tr.pos.b = es[1]; } }
  function goTrain() { if (!state.train) placeTrain(); if (!state.train) { pulse(loopBtn); K.sfx('pop'); return; } state.running = true; state.train.dir = state.train.dir || 1; setGoBtn(); tone(587, 0, .3, 'sine', .07); tone(740, 0, .3, 'sine', .05); }
  function stopTrain() { state.running = false; setGoBtn(); K.sfx('click'); }
  function stationAhead(tr) {
    const pos = tr.pos, p = G(pos.cx, pos.cy); if (!p) return null; const dir = tr.dir;
    if (p.type === 'station') { if (dir > 0 && pos.t <= .5) return { d: .5 - pos.t, p }; if (dir < 0 && pos.t >= .5) return { d: pos.t - .5, p }; }
    const e = dir > 0 ? pos.b : pos.a, rest = (dir > 0 ? 1 - pos.t : pos.t) * plen(p); const q = G(pos.cx + DX[e], pos.cy + DY[e]);
    if (q && q.type === 'station' && hasE(q, OPP(e))) return { d: rest + .5, p: q }; return null;
  }
  function business(st) { return state.people.some(h => h.s === 'wait' && h.st === st) || state.train.riders.some(c => c.some(r => r.boardStop < state.stops + 1)); }
  function slotPos(st, slot) { for (let i = 0; i < state.grid.length; i++) if (state.grid[i] === st) { const cx = i % COLS, cy = Math.floor(i / COLS); const sx = 26 + slot * 30, sy = 17; let lx = sx, ly = sy; if (st.rot % 2) { lx = 120 - sy; ly = sx; } return [M + cx * CELL + lx, M + cy * CELL + ly]; } return null; }
  function carSeatPt(ci, seat) { const tr = state.train; const r = advance(tr.pos, -(ci + 1) * SP); const q = trainPt(r.pos); const off = -11 + seat * 22; return [q.x + Math.cos(q.a) * off, q.y + Math.sin(q.a) * off]; }
  function doStop(st) {
    const tr = state.train; state.stops++; const sid = state.stops; tr.served = st.id; tr.wait = 1.7; K.sfx('chime');
    let dropped = 0; tr.riders.forEach((car, ci) => { for (let s = car.length - 1; s >= 0; s--) { const r = car[s]; if (r.boardStop < sid) { car.splice(s, 1); const from = carSeatPt(ci, s); const slot = 3 + (dropped % 3); const to = slotPos(st, dropped % 3) || from; state.people.push({ k: r.k, s: 'off', t: 0, from, to }); dropped++; } } });
    state.dropped += dropped;
    const waiting = state.people.filter(h => h.s === 'wait' && h.st === st);
    waiting.forEach((h, i) => { const ci = tr.riders.findIndex(c => c.length < 2); if (ci < 0) return; const seat = tr.riders[ci].length; const r = { k: h.k, boardStop: sid, hop: 1 }; tr.riders[ci].push(r); h.s = 'hop'; h.t = -i * .15 - (dropped ? .5 : 0); h.from = slotPos(st, h.slot); h.ci = ci; h.seat = seat; h.rider = r; state.boarded++; });
    setTimeout(() => K.sfx('pop'), 300);
  }
  function addPeople(st) { const w = state.people.filter(h => h.s === 'wait' && h.st === st); if (w.length >= 3) { K.sfx('click'); return; } const used = new Set(w.map(h => h.slot)); let slot = 0; while (used.has(slot)) slot++; state.people.push({ k: Math.floor(Math.random() * 8), s: 'wait', st, slot, t: 0, pop: 1 }); K.sfx('pop'); if (state.train) state.train.served = state.train.served === st.id && !state.running ? null : state.train.served; }
  // ---------- input ----------
  const toT = (cx, cy) => { const r = CV.getBoundingClientRect(); return [(cx - r.left) / r.width * TW, (cy - r.top) / r.height * TH]; };
  const cellAt = (x, y) => [Math.floor((x - M) / CELL), Math.floor((y - M) / CELL)];
  let drag = null, floating = null;
  CV.addEventListener('pointerdown', e => {
    if (!started) return; e.preventDefault(); const [x, y] = toT(e.clientX, e.clientY);
    const [cx, cy] = cellAt(x, y); const p = G(cx, cy);
    if (state.train && !(p && p.type === 'station')) { const q = trainPt(state.train.pos); if (Math.hypot(x - q.x, y - q.y) < 46) { drag = { id: e.pointerId, train: 1, sx: e.clientX, sy: e.clientY }; return; } }
    if (!p) return;
    try { CV.setPointerCapture(e.pointerId); } catch (er) { } drag = { id: e.pointerId, p, cx, cy, sx: e.clientX, sy: e.clientY, moved: false };
  });
  CV.addEventListener('pointermove', e => {
    if (!drag || drag.id !== e.pointerId || drag.train) return; e.preventDefault(); const [x, y] = toT(e.clientX, e.clientY);
    if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 10) { drag.moved = true; setG(drag.cx, drag.cy, null); trainCheck(); floating = { p: drag.p, x, y, from: [drag.cx, drag.cy] }; K.sfx('pop'); }
    if (floating) { floating.x = x; floating.y = y; }
  });
  function dropFloating(x, y) {
    const f = floating; floating = null; if (!f) return; const [cx, cy] = cellAt(x, y);
    if (x < -10 || y < -10 || x > TW + 10 || y > TH + 10 || (cx < 0 || cy < 0 || cx >= COLS || cy >= ROWS) && y > TH - 4) { K.sfx('whoosh'); state.people = state.people.filter(h => h.st !== f.p); return; }
    const tx = Math.max(0, Math.min(COLS - 1, cx)), ty = Math.max(0, Math.min(ROWS - 1, cy));
    if (G(tx, ty)) { if (f.from) { setG(f.from[0], f.from[1], f.p); f.p.pop = 1; K.sfx('click'); } return; }
    f.p.rot = bestRot(tx, ty, f.p); f.p.pop = 1; setG(tx, ty, f.p); state.placed++; K.sfx('snap'); trainCheck();
  }
  const up = e => {
    if (!drag || drag.id !== e.pointerId) return; const d = drag; drag = null;
    if (d.train) { if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 14) toot(); return; }
    if (!d.moved) { if (d.p.type === 'station' && connCount(d.cx, d.cy, d.p) === 2) addPeople(d.p); else rotatePiece(d.cx, d.cy); return; }
    const [x, y] = toT(e.clientX, e.clientY); dropFloating(x, y);
  };
  CV.addEventListener('pointerup', up); CV.addEventListener('pointercancel', up);
  let trayDragging = 0;
  const stopTouch = e => { if (e.target.closest && e.target.closest('.ts-tray') && !trayDragging) return; if (e.cancelable) e.preventDefault(); };
  K.root.addEventListener('touchmove', stopTouch, { passive: false });
  PIECES.forEach(type => {
    const b = document.createElement('button'); b.className = 'ts-t'; b.dataset.p = type; b.setAttribute('aria-label', PNAME[type]); b.innerHTML = `<canvas width="120" height="120"></canvas><span>${PNAME[type]}</span>`; tray.appendChild(b);
    const c = b.querySelector('canvas').getContext('2d'); const pp = { type, rot: type === 'curve' ? 1 : 0 }; drawPiece(c, pp, 6, 6, 108); if (type === 'tunnel') drawTunnelTop(c, pp, 6, 6, 108);
    let td = null;
    b.addEventListener('pointerdown', e => { td = { id: e.pointerId, sx: e.clientX, sy: e.clientY, f: false }; });
    b.addEventListener('pointermove', e => { if (!td || td.id !== e.pointerId) return; const dy = e.clientY - td.sy, dx = e.clientX - td.sx; if (!td.f && started && dy < -14 && Math.abs(dy) > Math.abs(dx)) { td.f = true; trayDragging++; b._dragged = 1; try { b.setPointerCapture(e.pointerId); } catch (er) { } const [x, y] = toT(e.clientX, e.clientY); floating = { p: { id: nid++, type, rot: type === 'curve' ? 1 : 0, pop: 0, people: 0 }, x, y, from: null }; K.sfx('pop'); } if (td.f && floating) { e.preventDefault(); const [x, y] = toT(e.clientX, e.clientY); floating.x = x; floating.y = y; } });
    const end = e => { if (!td || td.id !== e.pointerId) return; const f = td.f; td = null; if (f) { trayDragging = Math.max(0, trayDragging - 1); const [x, y] = toT(e.clientX, e.clientY); dropFloating(x, Math.min(y, TH - 30)); setTimeout(() => { b._dragged = 0; }, 60); } };
    b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end);
    b.addEventListener('click', () => { if (b._dragged) { b._dragged = 0; return; } if (!started) return; const s = smartSpot(type); if (!s) { K.sfx('click'); return; } place(type, s[0], s[1], type === 'curve' ? 1 : 0); });
  });

  // ---------- loop ----------
  let cw = 0, dpr = 1, S = 1, bg = null, bgKey = '', raf = 0, last = performance.now(), T = 0;
  function size() { const r = box.getBoundingClientRect(); if (!r.width) return; dpr = Math.min(2, window.devicePixelRatio || 1); cw = r.width; CV.width = Math.round(r.width * dpr); CV.height = Math.round(r.height * dpr); S = CV.width / TW; bgKey = ''; }
  function buildBg() { const k = CV.width + 'x' + CV.height; if (k === bgKey) return; bgKey = k; bg = document.createElement('canvas'); bg.width = CV.width; bg.height = CV.height; const x = bg.getContext('2d'); x.scale(S, S);
    const g = x.createLinearGradient(0, 0, 0, TH); g.addColorStop(0, kpick('#e6f7da', '#e9f2f0')); g.addColorStop(1, kpick('#cfecbf', '#dbe9e6')); x.fillStyle = g; rr(x, 0, 0, TW, TH, 30); x.fill();
    x.fillStyle = 'rgba(255,255,255,.5)'; rr(x, M - 6, M - 6, COLS * CELL + 12, ROWS * CELL + 12, 18); x.fill();
    x.fillStyle = kpick('rgba(46,125,50,.25)', 'rgba(1,96,107,.16)'); for (let i = 0; i <= COLS; i++) for (let j = 0; j <= ROWS; j++) { x.beginPath(); x.arc(M + i * CELL, M + j * CELL, 3.5, 0, TAU); x.fill(); }
    x.strokeStyle = kpick('rgba(46,125,50,.12)', 'rgba(1,96,107,.08)'); x.lineWidth = 2; x.setLineDash([6, 10]); for (let i = 1; i < COLS; i++) { x.beginPath(); x.moveTo(M + i * CELL, M); x.lineTo(M + i * CELL, M + ROWS * CELL); x.stroke(); } for (let j = 1; j < ROWS; j++) { x.beginPath(); x.moveTo(M, M + j * CELL); x.lineTo(M + COLS * CELL, M + j * CELL); x.stroke(); } x.setLineDash([]);
    x.lineWidth = 10; x.strokeStyle = kpick('#f2b45a', 'rgba(1,75,84,.18)'); rr(x, 5, 5, TW - 10, TH - 10, 26); x.stroke(); }
  function frame(now) {
    raf = requestAnimationFrame(frame); const dt = Math.min(.05, Math.max(0, (now - last) / 1000)); last = now; T += dt;
    if (!cw || Math.abs(box.getBoundingClientRect().width - cw) > 1) size(); if (!cw) return; buildBg(); update(dt); render();
  }
  function update(dt) {
    state.grid.forEach(p => { if (p) { p.pop = Math.max(0, (p.pop || 0) - dt * 3); } });
    const tr = state.train;
    if (tr && state.running) {
      if (tr.wait > 0) { tr.wait -= dt; tr.v = 0; }
      else {
        let desired = tr.dir * VMAX, endAhead = false; const L = .08 + tr.v * tr.v / (2 * ACC);
        if (tr.dir > 0) { if (advance(tr.pos, L).blocked) endAhead = true; } else { if (advance(tr.pos, -(NCARS * SP + .42 + L)).blocked) endAhead = true; }
        if (endAhead) desired = 0;
        const sa = stationAhead(tr); if (sa && tr.served !== sa.p.id && business(sa.p) && sa.d < L + .03) { desired = 0; if (Math.abs(tr.v) < .06 || sa.d < .02) { tr.v = 0; doStop(sa.p); } }
        const dv = desired - tr.v; tr.v += Math.max(-ACC * dt, Math.min(ACC * dt, dv));
        if (endAhead && Math.abs(tr.v) < .03) { tr.dir = -tr.dir; tr.v = 0; state.reversals++; }
        if (tr.wait <= 0) { const prevCell = tr.pos.cx + ',' + tr.pos.cy; const r = advance(tr.pos, tr.v * dt); tr.pos = r.pos; state.distance += Math.abs(tr.v * dt); if (r.blocked) tr.v = 0; const p = G(tr.pos.cx, tr.pos.cy); if (tr.served && p && p.id !== tr.served && prevCell !== tr.pos.cx + ',' + tr.pos.cy) { const sp = state.grid.find(q => q && q.id === tr.served); if (!sp || p !== sp) tr.served = null; } }
      }
      tr.puff -= dt; if (Math.abs(tr.v) > .25 && tr.puff <= 0) { tr.puff = .28; const q = trainPt(tr.pos); if (q.type !== 'tunnel') state.smoke.push({ x: q.x + Math.cos(q.a) * 18, y: q.y + Math.sin(q.a) * 18, t: 0, life: 1.1 }); }
    }
    state.smoke.forEach(s => s.t += dt); state.smoke = state.smoke.filter(s => s.t < s.life);
    state.people.forEach(h => { h.t += dt; if (h.pop) h.pop = Math.max(0, h.pop - dt * 3); if (h.s === 'hop' && h.t >= .55) { h.s = 'gone'; if (h.rider) h.rider.hop = 0; } if (h.s === 'off' && h.t > 1.5) h.s = 'gone'; });
    state.people = state.people.filter(h => h.s !== 'gone');
  }
  function cellXY(i) { return [M + (i % COLS) * CELL, M + Math.floor(i / COLS) * CELL]; }
  function render() {
    X.setTransform(1, 0, 0, 1, 0, 0); X.clearRect(0, 0, CV.width, CV.height); if (bg) X.drawImage(bg, 0, 0);
    X.setTransform(S, 0, 0, S, 0, 0);
    // target highlight for a floating piece
    if (floating) { const [cx, cy] = cellAt(floating.x, floating.y); if (cx >= 0 && cy >= 0 && cx < COLS && cy < ROWS && !G(cx, cy)) { X.fillStyle = kpick('rgba(255,193,7,.22)', 'rgba(1,119,133,.14)'); X.strokeStyle = kpick('#ff9800', C.teal); X.lineWidth = 3; rr(X, M + cx * CELL + 4, M + cy * CELL + 4, CELL - 8, CELL - 8, 14); X.fill(); X.stroke(); } }
    state.grid.forEach((p, i) => { if (!p) return; const [x, y] = cellXY(i); const s = 1 + Math.sin((p.pop || 0) * Math.PI) * .12; X.save(); X.translate(x + CELL / 2, y + CELL / 2); X.scale(s, s); X.translate(-CELL / 2, -CELL / 2); drawPiece(X, p, 0, 0, CELL); X.restore(); });
    // waiting people
    state.people.forEach(h => { if (h.s !== 'wait') return; const q = slotPos(h.st, h.slot); if (!q) return; const s = 1 + Math.sin((h.pop || 0) * Math.PI) * .4; const bob = Math.sin(T * 3 + h.slot) * 1.2; person(X, q[0], q[1] + bob, h.k, s); });
    // train
    const tr = state.train;
    if (tr) {
      const parts = [{ pos: tr.pos, eng: 1 }]; for (let k = 1; k <= NCARS; k++) parts.push({ pos: advance(tr.pos, -k * SP).pos, car: k - 1 });
      for (let i = parts.length - 1; i >= 0; i--) { const q = trainPt(parts[i].pos); X.save(); X.translate(q.x, q.y); X.rotate(q.a); const sc = q.type === 'bridge' ? 1.22 : 1.14; X.scale(sc, sc); if (parts[i].eng) drawEngine(X); else drawCar(X, parts[i].car, tr.riders[parts[i].car].filter(r => !r.hop)); X.restore(); }
    }
    // hopping people (on top of train)
    state.people.forEach(h => { if (h.s === 'hop' && h.t >= 0) { const k = Math.min(1, h.t / .55); const to = carSeatPt(h.ci, h.seat); const f = h.from || to; const x = f[0] + (to[0] - f[0]) * k, y = f[1] + (to[1] - f[1]) * k - Math.sin(k * Math.PI) * 26; person(X, x, y, h.k, 1.1); }
      if (h.s === 'off') { const k = Math.min(1, h.t / .55); const x = h.from[0] + (h.to[0] - h.from[0]) * k, y = h.from[1] + (h.to[1] - h.from[1]) * k - Math.sin(k * Math.PI) * 26; X.globalAlpha = h.t < .9 ? 1 : Math.max(0, 1 - (h.t - .9) / .6); person(X, x, y - (h.t > .6 ? Math.abs(Math.sin((h.t - .6) * 10)) * 5 : 0), h.k, 1.1); X.globalAlpha = 1; } });
    // tunnel tops cover the train
    state.grid.forEach((p, i) => { if (p && p.type === 'tunnel') { const [x, y] = cellXY(i); drawTunnelTop(X, p, x, y, CELL); } });
    // smoke
    state.smoke.forEach(s => { if (s.t < 0) return; const k = s.t / s.life; X.globalAlpha = (1 - k) * .8; X.fillStyle = '#fff'; X.beginPath(); X.arc(s.x + k * 10, s.y - k * 20, (s.big ? 9 : 6) + k * 12, 0, TAU); X.fill(); X.globalAlpha = 1; });
    // floating piece
    if (floating) { X.save(); X.translate(floating.x, floating.y); X.scale(1.08, 1.08); X.fillStyle = 'rgba(13,21,23,.15)'; rr(X, -CELL / 2 + 8, -CELL / 2 + 12, CELL, CELL, 16); X.fill(); drawPiece(X, floating.p, -CELL / 2, -CELL / 2, CELL); if (floating.p.type === 'tunnel') drawTunnelTop(X, floating.p, -CELL / 2, -CELL / 2, CELL); X.restore(); }
  }
  const ro = (typeof ResizeObserver !== 'undefined') ? new ResizeObserver(() => size()) : null; if (ro) ro.observe(box);
  raf = requestAnimationFrame(frame);
  const toClient = (x, y) => { const r = CV.getBoundingClientRect(); return [r.left + x / TW * r.width, r.top + y / TH * r.height]; };
  const cellClient = (cx, cy) => toClient(M + (cx + .5) * CELL, M + (cy + .5) * CELL);
  stage._trainset = { state, G, place, makeLoop, goTrain, stopTrain, placeTrain, toClient, cellClient, trainPt, edges, connCount, isStarted: () => started };
  return { destroy() { cancelAnimationFrame(raf); if (ro) ro.disconnect(); K.root.removeEventListener('touchmove', stopTouch); K.destroy(); } };
}

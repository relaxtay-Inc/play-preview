// Shape Sorter: drag chunky shapes into the matching holes of the box, with a pop and a sparkle. Endless, no score (little2-20261108).
// Easy has 3 big shapes at a time; More shapes has up to 6. Tap a shape and its hole glows. A wrong hole just bounces it back.

import { kidsBrand, kpick } from '../kidscolors.js';   // colour-20261108: admin 'Little kids colours' (full / brand)
let KFULL = !kidsBrand();   // re-read each time the toy opens (inside mount)
// ---------- toy kit (shared look and sound for the Little kids toys, little2-20261108) ----------
const TC = { brand: '#017785', d: '#01606b', dd: '#014b54', sea: '#3fa9b5', t300: '#80c6ce', t200: '#b3dde2', t100: '#d9eef0', t50: '#eef7f8', ink: '#0d1517', slate: '#4b5759', grey: '#9aa6a8', lgrey: '#d5dcdd', white: '#ffffff', black: '#1b2224' };
const PAL = ['#017785', '#014b54', '#3fa9b5', '#80c6ce', '#d9eef0', '#ffffff', '#d5dcdd', '#9aa6a8', '#4b5759', '#1b2224'];
function shade(hex, f) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = n >> 8 & 255, b = n & 255; if (f < 0) { r *= 1 + f; g *= 1 + f; b *= 1 + f; } else { r += (255 - r) * f; g += (255 - g) * f; b += (255 - b) * f; } return '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join(''); }
function tkSound() {
  let AC = null, muted = localStorage.getItem('rp:toymute') === '1';
  const ac = () => { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = null; } } if (AC && AC.state === 'suspended') AC.resume().catch(() => { }); return AC; };
  function tone(f, d = .25, type = 'sine', v = .16, when = 0, glide = 0, attack = .012) {
    if (muted) return; const a = ac(); if (!a) return; const t = a.currentTime + when, o = a.createOscillator(), g = a.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (glide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f * glide), t + d);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + attack); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + d + .05);
  }
  function noise(d = .1, v = .08, f = 900, when = 0) {
    if (muted) return; const a = ac(); if (!a) return; const t = a.currentTime + when, n = Math.ceil(a.sampleRate * d), buf = a.createBuffer(1, n, a.sampleRate), ch = buf.getChannelData(0);
    for (let i = 0; i < n; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
    const s = a.createBufferSource(), fl = a.createBiquadFilter(), g = a.createGain(); s.buffer = buf; fl.type = 'bandpass'; fl.frequency.value = f; fl.Q.value = .8; g.gain.value = v;
    s.connect(fl); fl.connect(g); g.connect(a.destination); s.start(t);
  }
  return {
    unlock: ac, tone, noise, get muted() { return muted; }, set muted(m) { muted = !!m; localStorage.setItem('rp:toymute', muted ? '1' : '0'); },
    click() { tone(1500, .035, 'triangle', .07); tone(820, .07, 'sine', .14, .008); noise(.03, .05, 3000); },
    snap() { tone(980, .05, 'triangle', .09); tone(660, .09, 'sine', .14, .02); noise(.04, .06, 2400); },
    pop(p = 1) { tone(420 * p, .14, 'sine', .2, 0, 2.4); noise(.05, .06, 2600 * p); },
    thud() { tone(140, .22, 'sine', .22, 0, .55); noise(.09, .07, 320); },
    boing() { tone(260, .32, 'sine', .13, 0, 1.7); },
    whoosh() { noise(.28, .06, 700); },
    chime() { [0, 4, 7, 12].forEach((s, i) => tone(660 * 2 ** (s / 12), .7, 'sine', .1, i * .09)); },
    sparkle() { [0, 7, 12, 19].forEach((s, i) => tone(1046 * 2 ** (s / 12), .3, 'sine', .05, i * .05)); },
  };
}
const TKI = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 11 12 4l8.5 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5.5h4V20"/></svg>',
  on: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>',
  off: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/></svg>',
  undo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M8 5 4 9l4 4"/><path d="M4.5 9H14a5.5 5.5 0 0 1 0 11h-3"/></svg>',
  spin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3"/><path d="M19.8 4.5v3.8H16"/></svg>',
  save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z"/></svg>',
  saved: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z"/></svg>',
  gallery: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="m6.5 16 4-4.5 3 3 2-2 2.5 3.5" stroke-linecap="round"/><circle cx="15.5" cy="9" r="1.4" fill="currentColor"/></svg>',
  idea: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 17.5h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.3 1 2.1V17h5.2v-1.1c0-.8.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l10.5-6.5z"/></svg>',
  prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg>',
  next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 5.5 16 12l-6.5 6.5"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.7 6.6 19.6l1.1-6L3.2 9.4l6.1-.8z"/></svg>',
  turn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12a7.5 7.5 0 0 1 12.8-5.3L19.5 9"/><path d="M19.8 4.5V9H15.3"/><path d="M19.5 12a7.5 7.5 0 0 1-12.8 5.3L4.5 15"/><path d="M4.2 19.5V15h4.5"/></svg>',
};
const KC_START_CSS = `
/* colour-20261108: playful start card (Little kids go full colour) */
.tk-start{background:radial-gradient(circle at 7% 10%,#ff5a5f 0 9px,transparent 10px),radial-gradient(circle at 93% 8%,#ffc93c 0 11px,transparent 12px),radial-gradient(circle at 15% 88%,#3ec46d 0 10px,transparent 11px),radial-gradient(circle at 88% 82%,#3d8bfd 0 12px,transparent 13px),radial-gradient(circle at 50% 4%,#a66cff 0 7px,transparent 8px),radial-gradient(circle at 4% 52%,#ff8fc7 0 8px,transparent 9px),radial-gradient(circle at 97% 46%,#ff9f1c 0 8px,transparent 9px),radial-gradient(circle at 30% 96%,#ffc93c 0 7px,transparent 8px),radial-gradient(circle at 72% 97%,#ff5a5f 0 6px,transparent 7px),linear-gradient(160deg,#fff8ec,#eaf6ff)}
.tk-mode{border-width:4px}
.tk-mode:nth-child(6n+1){border-color:#ff5a5f;color:#d93036}.tk-mode:nth-child(6n+2){border-color:#3d8bfd;color:#1d63d6}.tk-mode:nth-child(6n+3){border-color:#3ec46d;color:#1f8f48}.tk-mode:nth-child(6n+4){border-color:#ff9f1c;color:#c76a00}.tk-mode:nth-child(6n+5){border-color:#a66cff;color:#7a3fe0}.tk-mode:nth-child(6n+6){border-color:#ff5fa2;color:#d6337a}
`;
const TK_CSS = `
.tk{position:relative;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;font-family:Manrope,system-ui,sans-serif;color:#0d1517;background:#eef7f8;border-radius:22px;overflow:hidden;display:flex;flex-direction:column;-webkit-tap-highlight-color:transparent}
.tk *{-webkit-tap-highlight-color:transparent;box-sizing:border-box}
.tk-bar{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px;background:#fff;border-bottom:1px solid #d9eef0}
.tk-b{width:72px;height:72px;border-radius:20px;border:2px solid #d9eef0;background:#fff;color:#017785;display:inline-flex;align-items:center;justify-content:center;padding:0;cursor:pointer;flex:none;transition:transform .12s}
.tk-b svg{width:36px;height:36px}.tk-b:active{transform:scale(.92)}.tk-b.on{background:#017785;border-color:#017785;color:#fff}
.tk-b.soft{background:#eef7f8;border-color:#eef7f8}
.tk-sp{flex:1}
.tk-body{position:relative;flex:1;min-height:0}
.tk-start{position:absolute;inset:0;z-index:30;display:flex;overflow:auto;padding:20px;background:linear-gradient(160deg,#eef7f8,#d9eef0)}.tk-si{margin:auto;display:flex;flex-direction:column;align-items:center;gap:18px}.tk-start.top .tk-si{margin:0 auto auto;gap:10px}.tk-start.top img{width:110px}
.tk-start img{width:150px;height:auto}
.tk-start h3{font-family:Gilda,Georgia,serif;font-weight:400;font-size:40px;margin:0;color:#014b54;text-align:center}
.tk-modes{display:flex;flex-wrap:wrap;gap:18px;justify-content:center}
.tk-mode{width:200px;min-height:200px;border-radius:30px;border:3px solid #fff;background:#fff;box-shadow:0 6px 22px rgba(1,60,68,.14);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:14px;cursor:pointer;color:#014b54;font:700 20px Manrope,sans-serif;transition:transform .12s}
.tk-mode:active{transform:scale(.95)}.tk-mode svg,.tk-mode canvas{width:120px;height:120px}
.tk-sheet{position:absolute;inset:0;z-index:40;background:rgba(1,40,46,.35);display:flex;align-items:center;justify-content:center;padding:16px}
.tk-card{background:#fff;border-radius:28px;padding:18px;max-width:100%;max-height:100%;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;touch-action:pan-y;box-shadow:0 10px 40px rgba(0,0,0,.25);position:relative}
.tk-card h4{font-family:Gilda,Georgia,serif;font-weight:400;font-size:28px;margin:2px 64px 14px 4px;color:#014b54}
.tk-card .tk-close{position:absolute;top:12px;right:12px}
.tk-flash{position:absolute;left:50%;top:42%;transform:translateX(-50%);z-index:35;background:#014b54;color:#fff;border-radius:40px;padding:12px 22px;font:700 19px Manrope,sans-serif;display:flex;gap:10px;align-items:center;pointer-events:none;opacity:0;transition:opacity .25s}
.tk-flash svg{width:26px;height:26px}.tk-flash.show{opacity:1}
@media (max-width:480px){.tk-card{padding:12px;border-radius:22px}.tk-card h4{font-size:24px;margin-bottom:8px}.tk-sheet{padding:8px}.tk-bar{flex-wrap:nowrap;gap:4px!important;padding:6px!important}.tk-sp{min-width:0}.tk-b{width:46px;height:52px;border-radius:15px}.tk-b svg{width:28px;height:28px}.tk-modes{gap:12px}.tk-start{padding:12px}.tk-mode{width:138px;min-height:150px;font-size:17px}.tk-mode svg,.tk-mode canvas{width:88px;height:88px}.tk-start h3{font-size:32px}.tk-bar{gap:6px;padding:8px}}
`;
function tkShell(stage, o) {
  const S = tkSound();
  stage.innerHTML = `<style>${TK_CSS}${KFULL ? KC_START_CSS : ''}${o.css || ''}</style><div class="tk tk-${o.id}"><div class="tk-bar"><button class="tk-b soft" data-k="home" aria-label="Home">${TKI.home}</button><button class="tk-b soft" data-k="modes" aria-label="Choose">${TKI.grid}</button><span class="tk-sp"></span><span class="tk-extra" style="display:contents"></span><button class="tk-b soft" data-k="mute" aria-label="Sound on or off">${S.muted ? TKI.off : TKI.on}</button></div><div class="tk-body"></div><div class="tk-flash"></div></div>`;
  const root = stage.querySelector('.tk'), bar = root.querySelector('.tk-bar'), body = root.querySelector('.tk-body'), extra = root.querySelector('.tk-extra'), flashEl = root.querySelector('.tk-flash');
  root.style.touchAction = 'none'; stage.style.touchAction = 'none';
  const unl = () => S.unlock(); root.addEventListener('pointerdown', unl, true);
  const block = e => { if (e.touches && e.touches.length > 1) e.preventDefault(); }; root.addEventListener('touchmove', block, { passive: false });
  const ge = e => e.preventDefault(); root.addEventListener('gesturestart', ge);
  bar.querySelector('[data-k=home]').onclick = () => { S.click(); location.hash = '#/'; };
  const mb = bar.querySelector('[data-k=mute]'); mb.onclick = () => { S.muted = !S.muted; mb.innerHTML = S.muted ? TKI.off : TKI.on; if (!S.muted) S.click(); };
  let startEl = null;
  function showStart() {
    if (startEl) startEl.remove(); startEl = document.createElement('div'); startEl.className = 'tk-start';
    startEl.innerHTML = `<div class="tk-si"><img src="/play-preview/img/logo.png" alt="Relaxtay"><h3>${o.title}</h3><div class="tk-modes">${o.modes.map(m => `<button class="tk-mode" data-m="${m.id}" aria-label="${m.label}">${m.icon}<span>${m.label}</span></button>`).join('')}</div></div>`;
    body.appendChild(startEl); if (SCROLL) startEl.classList.add('top');
    startEl.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { S.click(); startEl.remove(); startEl = null; if (scrolled()) { const y = root.getBoundingClientRect().top + window.scrollY - hdH() - 4; window.scrollTo(0, y); } o.onStart(b.dataset.m); });
  }
  bar.querySelector('[data-k=modes]').onclick = () => { S.click(); if (o.onModes) o.onModes(); showStart(); };
  function button(icon, label, fn, cls) { const b = document.createElement('button'); b.className = 'tk-b' + (cls ? ' ' + cls : ''); b.setAttribute('aria-label', label); b.innerHTML = icon; b.onclick = e => { S.click(); fn(e, b); }; extra.appendChild(b); return b; }
  const tabH = () => { const t = document.querySelector('.tabbar'); if (!t) return 0; const r = t.getBoundingClientRect(); return r.height && getComputedStyle(t).display !== 'none' && r.top < window.innerHeight ? window.innerHeight - r.top : 0; };
  const hdH = () => { const t = document.querySelector('header.top'); if (!t) return 0; const cs = getComputedStyle(t); return cs.position === 'sticky' || cs.position === 'fixed' ? t.getBoundingClientRect().height : 0; };
  let SCROLL = false; const scrolled = () => SCROLL;
  function fit() {   // fill the screen below the game header; on short screens take the whole screen and scroll the toy into view
    const vh = window.innerHeight, top = root.getBoundingClientRect().top + (window.scrollY || 0), tb = tabH();
    let h = vh - top - tb - 12; SCROLL = false;
    if (h < (o.minH || 560)) { h = vh - tb - hdH() - 10; SCROLL = true; }
    root.style.height = Math.max(380, Math.min(o.maxH || 1100, h)) + 'px';
  }
  let ft = 0; const onR = () => { clearTimeout(ft); ft = setTimeout(() => { fit(); o.onResize && o.onResize(); }, 60); };
  fit(); window.addEventListener('resize', onR);
  let fl = 0; function flash(html, ms = 1400) { flashEl.innerHTML = html; flashEl.classList.add('show'); clearTimeout(fl); fl = setTimeout(() => flashEl.classList.remove('show'), ms); }
  function sheet(title, html, onOpen) {
    const sh = document.createElement('div'); sh.className = 'tk-sheet'; sh.innerHTML = `<div class="tk-card"><button class="tk-b soft tk-close" aria-label="Close">${TKI.x}</button>${title ? `<h4>${title}</h4>` : ''}${html}</div>`;
    root.appendChild(sh); const close = () => { sh.querySelectorAll('canvas').forEach(c => { c.width = 0; c.height = 0; }); sh.remove(); }; sh.querySelector('.tk-close').onclick = () => { S.click(); close(); }; sh.addEventListener('pointerdown', e => { if (e.target === sh) close(); });
    onOpen && onOpen(sh.querySelector('.tk-card'), close); return close;
  }
  return { S, root, bar, body, button, showStart, fit, flash, sheet, scrolled, destroy() { window.removeEventListener('resize', onR); clearTimeout(ft); clearTimeout(fl); } };
}
// little sparkle bursts on any 2D canvas context
function tkBursts() {
  const P = [];
  return {
    add(x, y, col = '#80c6ce', n = 14, sp = 1) { for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, v = (1.5 + Math.random() * 3.5) * sp; P.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1, life: 1, r: 3 + Math.random() * 5, col: Math.random() < .35 ? '#ffffff' : col, star: Math.random() < .4 }); } },
    get n() { return P.length; },
    step(g, dt = 1) {
      for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += .12 * dt; p.vx *= .98; p.life -= .022 * dt; if (p.life <= 0) { P.splice(i, 1); continue; }
        g.globalAlpha = Math.min(1, p.life * 1.4); g.fillStyle = p.col;
        if (p.star) { const r = p.r * 1.4; g.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, rr = k % 2 ? r * .35 : r; g.lineTo(p.x + Math.cos(a) * rr, p.y + Math.sin(a) * rr); } g.fill(); }
        else { g.beginPath(); g.arc(p.x, p.y, p.r * p.life, 0, 7); g.fill(); } }
      g.globalAlpha = 1;
    },
  };
}
function tkCanvas(parent) { const c = document.createElement('canvas'); c.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none'; parent.appendChild(c); const g = c.getContext('2d'); let W = 0, H = 0, dpr = 1;
  return { c, g, get W() { return W; }, get H() { return H; }, get dpr() { return dpr; }, size() { const r = parent.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(10, r.width); H = Math.max(10, r.height); c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0); return { W, H }; },
    pt(e) { const r = c.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; } };
}
// ---------- end toy kit ----------

const SHAPES = ['circle', 'square', 'triangle', 'star', 'heart', 'hexagon', 'moon', 'diamond', 'oval', 'cross', 'rect', 'pentagon'];
const SCOL = ['#017785', '#3fa9b5', '#80c6ce', '#ffffff', '#4b5759', '#014b54', '#9aa6a8', '#1b2224'];   // brand (Relaxtay colours)
// colour-20261108: full colour, each shape always its own bright colour, like a real toy
const SHAPE_COL = { circle: '#ff3b30', square: '#2f80ed', triangle: '#ffc400', star: '#ff8a00', heart: '#ff4fa3', hexagon: '#34c759', moon: '#8e5cf7', diamond: '#00bcd4', oval: '#ff6f61', cross: '#7cb342', rect: '#00897b', pentagon: '#c13cff' };
function shapePath(g, t, x, y, r, rot = 0) {
  g.beginPath(); const P = (a, rr) => [x + Math.cos(a + rot) * rr, y + Math.sin(a + rot) * rr];
  const poly = (n, rr, off = -Math.PI / 2) => { for (let i = 0; i < n; i++) { const [px, py] = P(off + i * 2 * Math.PI / n, rr); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.closePath(); };
  if (t === 'circle') g.arc(x, y, r, 0, Math.PI * 2);
  else if (t === 'square') { const s = r * .86; g.save(); g.translate(x, y); g.rotate(rot); g.roundRect ? g.roundRect(-s, -s, 2 * s, 2 * s, r * .16) : g.rect(-s, -s, 2 * s, 2 * s); g.restore(); }
  else if (t === 'rect') { const w = r * 1.05, h = r * .62; g.save(); g.translate(x, y); g.rotate(rot); g.roundRect ? g.roundRect(-w, -h, 2 * w, 2 * h, r * .14) : g.rect(-w, -h, 2 * w, 2 * h); g.restore(); }
  else if (t === 'triangle') { const [ax, ay] = P(-Math.PI / 2, r * 1.12), [bx, by] = P(Math.PI / 6, r * 1.12), [cx, cy] = P(5 * Math.PI / 6, r * 1.12); g.moveTo(ax, ay + r * .14); g.lineTo(bx, by + r * .14); g.lineTo(cx, cy + r * .14); g.closePath(); }
  else if (t === 'hexagon') poly(6, r, 0);
  else if (t === 'pentagon') poly(5, r * 1.02);
  else if (t === 'diamond') { g.moveTo(...P(-Math.PI / 2, r * 1.12)); g.lineTo(...P(0, r * .78)); g.lineTo(...P(Math.PI / 2, r * 1.12)); g.lineTo(...P(Math.PI, r * .78)); g.closePath(); }
  else if (t === 'star') { for (let i = 0; i < 10; i++) { const [px, py] = P(-Math.PI / 2 + i * Math.PI / 5, i % 2 ? r * .5 : r * 1.1); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.closePath(); }
  else if (t === 'oval') g.ellipse(x, y, r * 1.08, r * .7, rot, 0, Math.PI * 2);
  else if (t === 'cross') { const a = r * .36, b = r * .98; g.save(); g.translate(x, y); g.rotate(rot); g.moveTo(-a, -b); g.lineTo(a, -b); g.lineTo(a, -a); g.lineTo(b, -a); g.lineTo(b, a); g.lineTo(a, a); g.lineTo(a, b); g.lineTo(-a, b); g.lineTo(-a, a); g.lineTo(-b, a); g.lineTo(-b, -a); g.lineTo(-a, -a); g.closePath(); g.restore(); }
  else if (t === 'heart') { g.save(); g.translate(x, y + r * .08); g.rotate(rot); const s = r * 1.05; g.moveTo(0, s * .85); g.bezierCurveTo(-s * 1.25, s * .05, -s * .75, -s * .95, 0, -s * .38); g.bezierCurveTo(s * .75, -s * .95, s * 1.25, s * .05, 0, s * .85); g.closePath(); g.restore(); }
  else if (t === 'moon') { g.arc(x, y, r, Math.PI * .25, Math.PI * 1.75, false); g.arc(x + r * .55, y, r * .78, Math.PI * 1.62, Math.PI * .38, true); g.closePath(); }
}
export function mount(stage, ctx) {
  KFULL = !kidsBrand();   // colour-20261108: admin 'Little kids colours', read when the toy opens
  let MODE = 'easy', alive = true, raf = 0, shapes = [], holes = [], round = 0, drag = null, boxWob = 0, opening = 0, glow = null, last = performance.now();
  const K = tkShell(stage, { id: 'shapesort', title: 'Shape Sorter', modes: [
    { id: 'easy', label: '3 shapes', icon: KFULL ? `<svg viewBox="0 0 120 120"><rect x="10" y="40" width="100" height="70" rx="14" fill="#fff1d6" stroke="#e2b97a" stroke-width="3"/><rect x="10" y="40" width="34" height="9" fill="#ff3b30"/><rect x="43" y="40" width="34" height="9" fill="#ffc400"/><rect x="76" y="40" width="34" height="9" fill="#2f80ed"/><circle cx="34" cy="74" r="13" fill="#4a2e12"/><rect x="50" y="62" width="22" height="22" rx="4" fill="#4a2e12"/><path d="M90 60l13 24H77z" fill="#4a2e12"/><circle cx="40" cy="22" r="13" fill="#ff3b30"/><path d="M84 8l13 24H71z" fill="#ffc400"/></svg>` : `<svg viewBox="0 0 120 120"><rect x="10" y="40" width="100" height="70" rx="14" fill="#017785"/><circle cx="34" cy="74" r="13" fill="#014b54"/><rect x="50" y="62" width="22" height="22" rx="4" fill="#014b54"/><path d="M90 60l13 24H77z" fill="#014b54"/><circle cx="40" cy="22" r="13" fill="#80c6ce"/></svg>` },
    { id: 'more', label: 'More shapes', icon: KFULL ? `<svg viewBox="0 0 120 120"><rect x="6" y="40" width="108" height="72" rx="14" fill="#fff1d6" stroke="#e2b97a" stroke-width="3"/><rect x="6" y="40" width="27" height="8" fill="#ff3b30"/><rect x="33" y="40" width="27" height="8" fill="#ffc400"/><rect x="60" y="40" width="27" height="8" fill="#34c759"/><rect x="87" y="40" width="27" height="8" fill="#8e5cf7"/><g fill="#4a2e12"><circle cx="26" cy="62" r="9"/><rect x="50" y="53" width="18" height="18" rx="3"/><path d="M94 52l10 19H84z"/><path d="M26 82l3 7 7 .5-5.5 4.5 2 7-6.5-4-6.5 4 2-7L16 89.5l7-.5z"/><path d="M60 102c-9-6-11-10-11-13a5.5 5.5 0 0 1 11-1 5.5 5.5 0 0 1 11 1c0 3-2 7-11 13z"/><path d="M94 82l8 5v9l-8 5-8-5v-9z"/></g><path d="M40 10l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#ff8a00"/><path d="M80 34c-9-6-11-10-11-13a5.5 5.5 0 0 1 11-1 5.5 5.5 0 0 1 11 1c0 3-2 7-11 13z" fill="#ff4fa3"/></svg>` : `<svg viewBox="0 0 120 120"><rect x="6" y="40" width="108" height="72" rx="14" fill="#017785"/><g fill="#014b54"><circle cx="26" cy="62" r="9"/><rect x="50" y="53" width="18" height="18" rx="3"/><path d="M94 52l10 19H84z"/><path d="M26 82l3 7 7 .5-5.5 4.5 2 7-6.5-4-6.5 4 2-7L16 89.5l7-.5z"/><path d="M60 102c-9-6-11-10-11-13a5.5 5.5 0 0 1 11-1 5.5 5.5 0 0 1 11 1c0 3-2 7-11 13z"/><path d="M94 82l8 5v9l-8 5-8-5v-9z"/></g><path d="M40 10l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#ffffff"/></svg>` }],
    onStart: m => { MODE = m; localStorage.setItem('rp:shapesort:mode', m); round = 0; newRound(); }, onResize: () => { size(); layout(); } });
  const S = K.S, CV = tkCanvas(K.body), g = CV.g, FX = tkBursts();
  let W = 0, H = 0, R = 60, box = { x: 0, y: 0, w: 0, h: 0 };
  function size() { CV.size(); W = CV.W; H = CV.H; }
  function layout() {
    const n = shapes.length || (MODE === 'easy' ? 3 : 6), cols = W < 520 ? Math.min(n, 2) : n <= 4 ? n : 3, rows = Math.ceil(n / cols);
    R = Math.max(30, Math.min((W - 24) / (cols * 2.75 + .7), (H - 30) / (rows * 5.3 + 2.2), MODE === 'easy' ? 100 : 84));
    box.w = cols * R * 2.75 + R * .7; box.h = rows * R * 2.65 + R * .55; box.x = (W - box.w) / 2; box.y = Math.max(R * .7, (H - (box.h + R * 1.3 + rows * R * 2.65)) * .32);
    holes.forEach((h, i) => { const r = Math.floor(i / cols), c = i % cols, inRow = Math.min(cols, n - r * cols); h.x = W / 2 + (c - (inRow - 1) / 2) * R * 2.75; h.y = box.y + R * .55 + R * 1.32 + r * R * 2.65; });
    const fy = box.y + box.h + R * 1.3, rest = H - fy, rh = rest / rows;
    shapes.forEach((s, i) => { const r = Math.floor(i / cols), c = i % cols, inRow = Math.min(cols, n - r * cols); s.hx = W / 2 + (c - (inRow - 1) / 2) * Math.min(R * 3, (W - R * 2) / Math.max(1, inRow - 1) || 0); s.hy = fy + rh * (r + .5) - R * .15; if (!s.drag && !s.done && !s.anim) { s.x = s.hx; s.y = s.hy; } });
  }
  function pick(n) { const a = SHAPES.slice(0, MODE === 'easy' ? 6 : 12).sort(() => Math.random() - .5); return a.slice(0, n); }
  function newRound() {
    round++; const n = MODE === 'easy' ? 3 : Math.min(6, 3 + Math.floor((round + 1) / 2)), types = pick(n);
    const cols = SCOL.slice().sort(() => Math.random() - .5);
    holes = types.map(t => ({ t, x: 0, y: 0 })).sort(() => Math.random() - .5);
    shapes = types.map((t, i) => ({ t, col: KFULL ? SHAPE_COL[t] : cols[i % cols.length], x: 0, y: 0, hx: 0, hy: 0, done: false, rot: (Math.random() - .5) * .5, wob: 0, sc: 1, enter: 1 + i * .12 }));
    layout(); shapes.forEach(s => { s.y = H + R * 2 + Math.random() * R; s.anim = { kind: 'home', t: 0 }; }); S.whoosh(); kick();
  }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }
  function loop(now) {
    raf = 0; if (!alive) return; const dt = Math.min(3, (now - last) / 16.67); last = now;
    for (const s of shapes) {
      if (s.wob) { s.wob = Math.max(0, s.wob - .03 * dt); }
      if (s.anim && s.anim.kind === 'home') { s.x += (s.hx - s.x) * .16 * dt; s.y += (s.hy - s.y) * .16 * dt; s.rot *= .9; if (Math.hypot(s.hx - s.x, s.hy - s.y) < .8) { s.x = s.hx; s.y = s.hy; s.anim = null; } }
      if (s.anim && s.anim.kind === 'in') { const h = s.anim.h; s.x += (h.x - s.x) * .3 * dt; s.y += (h.y - s.y) * .3 * dt; s.rot *= .7; s.anim.t += dt / 26; if (s.anim.t > .35) s.sc = Math.max(0, 1 - (s.anim.t - .35) * 1.9); if (s.sc <= 0) { s.anim = null; s.done = true; h.filled = 1; } }
    }
    if (boxWob) boxWob = Math.max(0, boxWob - .02 * dt);
    if (opening) { opening += dt / 60; if (opening > 1.6) { opening = 0; newRound(); } }
    draw(now); raf = requestAnimationFrame(loop);
  }
  function draw(now) {
    g.setTransform(CV.dpr, 0, 0, CV.dpr, 0, 0); g.clearRect(0, 0, W, H);
    // floor
    const fl = box.y + box.h + R * .45; const grd = g.createLinearGradient(0, fl, 0, H); grd.addColorStop(0, kpick('#ffe7b8', '#d9eef0')); grd.addColorStop(1, kpick('#fff6e3', '#eef7f8')); g.fillStyle = grd; g.fillRect(0, fl, W, H - fl);
    // the box (front face with a lid band), it wiggles when a round is done
    const wob = Math.sin(now / 40) * boxWob * 6, lift = opening ? Math.sin(Math.min(1, opening) * Math.PI) * R * .8 : 0;
    g.save(); g.translate(W / 2, box.y + box.h); g.rotate(wob * .01); g.translate(-W / 2, -(box.y + box.h));
    g.fillStyle = kpick('rgba(90,50,0,.16)', 'rgba(1,60,68,.16)'); g.beginPath(); g.ellipse(W / 2, box.y + box.h + R * .35, box.w * .55, R * .4, 0, 0, 7); g.fill();
    g.fillStyle = kpick('#e2b97a', '#01606b'); rr(box.x, box.y + box.h * .12, box.w, box.h * .88 + R * .2, R * .5); g.fill();
    g.fillStyle = kpick('#fff1d6', '#017785'); rr(box.x, box.y - lift, box.w, box.h, R * .5); g.fill();
    if (KFULL) { g.save(); rr(box.x, box.y - lift, box.w, box.h, R * .5); g.clip(); const bandC = ['#ff3b30', '#ff8a00', '#ffc400', '#34c759', '#00bcd4', '#8e5cf7', '#ff4fa3']; const bw = box.w / bandC.length; bandC.forEach((c, i) => { g.fillStyle = c; g.fillRect(box.x + i * bw, box.y - lift, bw + 1, R * .32); g.fillRect(box.x + i * bw, box.y - lift + box.h - R * .32, bw + 1, R * .32); }); g.restore(); }
    g.fillStyle = 'rgba(255,255,255,.12)'; rr(box.x + R * .3, box.y + R * .25 - lift, box.w - R * .6, R * .35, R * .2); g.fill();
    for (const h of holes) { const gl = glow && glow.t === h.t ? .5 + .5 * Math.sin(now / 120) : 0;
      if (KFULL) { shapePath(g, h.t, h.x, h.y - lift, R * 1.14); g.fillStyle = 'rgba(200,150,80,.35)'; g.fill(); }
      shapePath(g, h.t, h.x, h.y - lift, R * 1.04); g.fillStyle = kpick('#4a2e12', '#012f35'); g.fill();
      shapePath(g, h.t, h.x, h.y - lift + R * .06, R * .96); g.fillStyle = kpick('#6b4420', '#014b54'); g.fill();
      if (gl) { shapePath(g, h.t, h.x, h.y - lift, R * 1.1); g.strokeStyle = `rgba(255,255,255,${.4 + gl * .6})`; g.lineWidth = 6; g.stroke(); }
      if (h.filled) { h.filled = Math.min(2, h.filled + .02); shapePath(g, h.t, h.x, h.y - lift, R * .98); g.fillStyle = `rgba(255,255,255,${Math.max(0, .5 - (h.filled - 1) * .5)})`; g.fill(); } }
    g.restore();
    if (glow && now - glow.at > 2200) glow = null;
    // shapes (the dragged one on top)
    const list = shapes.filter(s => !s.done).sort((a, b) => (a === drag?.s) - (b === drag?.s));
    for (const s of list) {
      const wob2 = s.wob ? Math.sin(now / 35) * s.wob * .35 : 0, sc = s.sc * (drag && drag.s === s ? 1.08 : 1);
      g.save(); g.translate(s.x, s.y); g.scale(sc, sc); g.translate(-s.x, -s.y);
      if (!(s.anim && s.anim.kind === 'in')) { g.fillStyle = kpick('rgba(90,50,0,.18)', 'rgba(1,60,68,.18)'); g.beginPath(); g.ellipse(s.x, s.y + R * 1.05, R * .85, R * .2, 0, 0, 7); g.fill(); }
      shapePath(g, s.t, s.x, s.y + R * .1, R * .92, s.rot + wob2); g.fillStyle = shade(s.col, -.28); g.fill();
      shapePath(g, s.t, s.x, s.y, R * .92, s.rot + wob2); g.fillStyle = s.col; g.fill(); g.strokeStyle = s.col === '#ffffff' ? '#b3dde2' : 'rgba(13,21,23,.2)'; g.lineWidth = 2; g.stroke();
      shapePath(g, s.t, s.x - R * .12, s.y - R * .12, R * .45, s.rot + wob2); g.fillStyle = kpick('rgba(255,255,255,.26)', 'rgba(255,255,255,.18)'); g.fill();
      g.restore();
    }
    FX.step(g);
  }
  function rr(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  const hit = p => { for (let i = shapes.length - 1; i >= 0; i--) { const s = shapes[i]; if (!s.done && !(s.anim && s.anim.kind === 'in') && Math.hypot(p.x - s.x, p.y - s.y) < R * 1.25) return s; } return null; };
  CV.c.addEventListener('pointerdown', e => { if (drag || opening) return; e.preventDefault(); const p = CV.pt(e), s = hit(p); if (!s) return; try { CV.c.setPointerCapture(e.pointerId); } catch (_) { }
    drag = { s, id: e.pointerId, dx: s.x - p.x, dy: s.y - p.y, x0: p.x, y0: p.y, moved: false }; s.anim = null; S.tone(520, .1, 'sine', .1); });
  CV.c.addEventListener('pointermove', e => { if (!drag || e.pointerId !== drag.id) return; const p = CV.pt(e); if (Math.hypot(p.x - drag.x0, p.y - drag.y0) > 8) drag.moved = true; drag.s.x = Math.max(R * .5, Math.min(W - R * .5, p.x + drag.dx)); drag.s.y = Math.max(R * .5, Math.min(H - R * .4, p.y + drag.dy)); });
  function up(e) {
    if (!drag || e.pointerId !== drag.id) return; const s = drag.s, moved = drag.moved; drag = null;
    if (!moved) { s.wob = 1; s.anim = { kind: 'home' }; glow = { t: s.t, at: performance.now() }; S.tone(660, .18, 'sine', .12); S.tone(880, .2, 'sine', .08, .08); return; }
    let best = null, bd = 1e9; for (const h of holes) { if (h.filled) continue; const d = Math.hypot(h.x - s.x, h.y - s.y); if (d < bd) { bd = d; best = h; } }
    if (best && bd < R * 1.5 && best.t === s.t) { s.anim = { kind: 'in', h: best, t: 0 }; S.pop(1 + Math.random() * .3); setTimeout(() => { if (alive) { S.sparkle(); FX.add(best.x, best.y, KFULL ? s.col : '#80c6ce', 22, 1.1); } }, 260);
      setTimeout(() => { if (alive && shapes.every(x => x.done || (x.anim && x.anim.kind === 'in'))) { S.chime(); boxWob = 1; opening = .001; if (KFULL) ['#ff3b30', '#ffc400', '#34c759', '#2f80ed', '#ff4fa3'].forEach(c => FX.add(W / 2, box.y, c, 10, 1.6)); else FX.add(W / 2, box.y, '#ffffff', 40, 1.6); } }, 700); }
    else { s.anim = { kind: 'home' }; s.wob = 1; if (best && bd < R * 1.5) { S.boing(); glow = { t: s.t, at: performance.now() }; } else S.tone(440, .12, 'sine', .08); }
  }
  CV.c.addEventListener('pointerup', up); CV.c.addEventListener('pointercancel', up);
  size(); MODE = localStorage.getItem('rp:shapesort:mode') === 'more' ? 'more' : 'easy'; K.showStart(); kick();
  stage._shapesort = { get shapes() { return shapes; }, get holes() { return holes; }, get round() { return round; }, start: m => { MODE = m; round = 0; newRound(); } , canvas: CV.c };
  return { destroy() { alive = false; cancelAnimationFrame(raf); K.destroy(); } };
}

// Colour Me: tap-to-fill colouring pages in the Relaxtay tints. 12 original line drawings (house, beach, pool, palm, car, boat, sun,
// train, ice cream, hot-air balloon, sandcastle, Relaxtay villa). Tap a colour, tap a space, it fills. Every page keeps its colours on
// this device, and the heart saves the picture to the device (share sheet or download). No score. little2-20261108.

import { kidsBrand } from '../kidscolors.js';   // colour-20261108: 'full' (default) or 'brand' Relaxtay colours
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
  stage.innerHTML = `<style>${TK_CSS}${o.css || ''}</style><div class="tk tk-${o.id}"><div class="tk-bar"><button class="tk-b soft" data-k="home" aria-label="Home">${TKI.home}</button><button class="tk-b soft" data-k="modes" aria-label="Choose">${TKI.grid}</button><span class="tk-sp"></span><span class="tk-extra" style="display:contents"></span><button class="tk-b soft" data-k="mute" aria-label="Sound on or off">${S.muted ? TKI.off : TKI.on}</button></div><div class="tk-body"></div><div class="tk-flash"></div></div>`;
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

const RES = 800;
// colour-20261108: saved pages store [region, colour] where colour is an index into PAL (the 10 brand tints, as before)
// or, for the new crayon colours, the hex string itself. Both load in either look; brand mode shows PAL exactly as before.
let KB = false, SW = PAL;   // set in mount: the admin colour choice is read each time the toy opens
const CRAYONS = ['#ee2a2a', '#ff7a1a', '#ffb21a', '#ffe02e', '#b5e02e', '#2fb34a', '#1c7a3a', '#3fd6b0', '#4cc3f5', '#2a6de8',
  '#1c3a9e', '#8a46d6', '#c39bf2', '#d63ab0', '#ff6fb5', '#ffc2dc', '#ffc08a', '#d9a86c', '#8a5a2b', '#f4dca0'];
const colHex = c => typeof c === 'number' ? PAL[c] : (typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c) ? c : PAL[0]);
const colKey = hex => { const i = PAL.indexOf(hex); return i >= 0 ? i : hex; };   // what a fill saves
function A(s) { const o = { c(x, y, r) { s.beginPath(); s.arc(x, y, r, 0, Math.PI * 2); s.stroke(); }, e(x, y, rx, ry, rot = 0) { s.beginPath(); s.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); s.stroke(); },
  r(x, y, w, h, rr = 0) { s.beginPath(); if (rr && s.roundRect) s.roundRect(x, y, w, h, rr); else s.rect(x, y, w, h); s.stroke(); }, p(...a) { s.beginPath(); for (let i = 0; i < a.length; i += 2) i ? s.lineTo(a[i], a[i + 1]) : s.moveTo(a[i], a[i + 1]); s.closePath(); s.stroke(); },
  l(...a) { s.beginPath(); for (let i = 0; i < a.length; i += 2) i ? s.lineTo(a[i], a[i + 1]) : s.moveTo(a[i], a[i + 1]); s.stroke(); }, d(str) { s.stroke(new Path2D(str)); } }; return o; }
const cloud = (o, x, y, k = 1) => o.d(`M${x - 90 * k} ${y + 30 * k} a${40 * k} ${40 * k} 0 0 1 ${30 * k}-${66 * k} a${55 * k} ${55 * k} 0 0 1 ${100 * k}-${20 * k} a${45 * k} ${45 * k} 0 0 1 ${70 * k} ${50 * k} a${36 * k} ${36 * k} 0 0 1 -${10 * k} ${36 * k} z`);
const sun = (o, x, y, r) => { o.c(x, y, r); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, c = Math.cos(a), s = Math.sin(a); o.p(x + c * (r + 18) - s * 14, y + s * (r + 18) + c * 14, x + c * (r + 58), y + s * (r + 58), x + c * (r + 18) + s * 14, y + s * (r + 18) - c * 14); } };
const palm = (o, x, y, k = 1) => { o.d(`M${x - 18 * k} ${y} C${x - 10 * k} ${y - 150 * k} ${x + 10 * k} ${y - 260 * k} ${x + 30 * k} ${y - 330 * k} L${x + 58 * k} ${y - 326 * k} C${x + 36 * k} ${y - 250 * k} ${x + 20 * k} ${y - 150 * k} ${x + 22 * k} ${y} Z`);
  const tx = x + 44 * k, ty = y - 330 * k; [[-1, -.2], [-1, .45], [1, -.25], [1, .4], [.1, -1]].forEach(([dx, dy]) => { const ex = tx + dx * 180 * k, ey = ty + dy * 120 * k + 40 * k; o.d(`M${tx} ${ty} Q${(tx + ex) / 2 + dy * 30 * k} ${(ty + ey) / 2 - 70 * k} ${ex} ${ey} Q${(tx + ex) / 2} ${(ty + ey) / 2 - 10 * k} ${tx} ${ty} Z`); });
  o.c(tx - 22 * k, ty + 22 * k, 20 * k); o.c(tx + 18 * k, ty + 26 * k, 20 * k); };
const PAGES = [
  { id: 'house', draw(o) { o.l(0, 820, 1000, 820); o.r(250, 450, 500, 370); o.p(205, 470, 500, 210, 795, 470); o.r(445, 640, 110, 180, 8); o.c(530, 735, 9); o.r(300, 520, 100, 90); o.l(350, 520, 350, 610); o.l(300, 565, 400, 565); o.r(600, 520, 100, 90); o.l(650, 520, 650, 610); o.l(600, 565, 700, 565); o.r(610, 250, 60, 110); sun(o, 140, 140, 60); cloud(o, 800, 140); o.l(80, 880, 140, 860, 200, 880); o.l(820, 900, 880, 875, 940, 900); } },
  { id: 'beach', draw(o) { o.l(0, 470, 1000, 470); o.d('M0 640 C150 600 300 690 500 640 S850 600 1000 650'); sun(o, 790, 190, 70); o.d('M120 560 A220 150 0 0 1 560 560 Q505 520 450 560 Q395 520 340 560 Q285 520 230 560 Q175 520 120 560 Z'); o.r(334, 560, 12, 320); o.c(730, 800, 80); o.d('M650 800 Q730 740 810 800'); o.d('M730 720 Q690 800 730 880'); o.d('M730 720 Q770 800 730 880'); o.p(120, 760, 230, 760, 215, 880, 135, 880); o.d('M130 760 Q175 690 220 760'); o.p(860, 440, 900, 330, 900, 440); o.l(830, 448, 930, 448); cloud(o, 260, 160, .8); } },
  { id: 'pool', draw(o) { o.l(0, 300, 1000, 300); o.r(110, 380, 780, 520, 50); o.r(160, 430, 680, 420, 30); o.c(470, 640, 120); o.c(470, 640, 48); o.l(470, 520, 470, 592); o.l(470, 688, 470, 760); o.l(350, 640, 422, 640); o.l(518, 640, 590, 640); o.l(745, 350, 745, 520); o.l(810, 350, 810, 520); o.l(745, 390, 810, 390); o.l(745, 440, 810, 440); o.d('M200 520 Q260 500 320 520 T440 520'); o.d('M600 760 Q660 740 720 760 T840 760'); sun(o, 860, 140, 55); o.r(70, 180, 260, 70, 20); o.l(90, 250, 80, 300); o.l(310, 250, 320, 300); palm(o, 520, 300, .55); } },
  { id: 'palm', draw(o) { o.l(0, 700, 1000, 700); o.e(500, 820, 360, 110); palm(o, 470, 800, 1.35); sun(o, 160, 160, 60); cloud(o, 820, 200); o.d('M0 760 Q60 740 120 760'); o.d('M880 760 Q940 740 1000 760'); } },
  { id: 'car', draw(o) { o.l(0, 790, 1000, 790); o.d('M120 700 L120 590 Q130 540 200 530 L300 520 L380 400 Q400 375 440 375 L640 375 Q680 375 700 405 L780 520 L860 535 Q900 545 900 600 L900 700 Z'); o.d('M400 515 L455 410 L545 410 L545 515 Z'); o.d('M580 515 L580 410 L655 410 L715 515 Z'); o.c(280, 710, 78); o.c(280, 710, 32); o.c(730, 710, 78); o.c(730, 710, 32); o.r(840, 570, 50, 34, 10); o.l(560, 520, 560, 690); sun(o, 140, 150, 55); cloud(o, 760, 160); } },
  { id: 'boat', draw(o) { o.d('M140 600 L860 600 L760 740 L240 740 Z'); o.r(486, 160, 16, 440); o.p(510, 190, 820, 560, 510, 560); o.p(478, 230, 230, 560, 478, 560); o.p(502, 160, 600, 130, 502, 100); o.c(330, 670, 24); o.c(500, 670, 24); o.c(670, 670, 24); o.d('M0 780 Q60 750 120 780 T240 780 T360 780 T480 780 T600 780 T720 780 T840 780 T960 780 T1080 780'); o.d('M0 880 Q70 850 140 880 T280 880 T420 880 T560 880 T700 880 T840 880 T980 880'); sun(o, 150, 150, 55); cloud(o, 820, 150, .8); } },
  { id: 'sun', draw(o) { sun(o, 500, 470, 190); o.c(500, 470, 120); cloud(o, 210, 820, 1.1); cloud(o, 790, 830, 1); cloud(o, 170, 160, .7); o.p(860, 120, 872, 150, 905, 152, 880, 172, 888, 204, 860, 186, 832, 204, 840, 172, 815, 152, 848, 150); } },
  { id: 'train', draw(o) { o.l(0, 800, 1000, 800); o.l(0, 830, 1000, 830); for (let x = 30; x < 1000; x += 80) o.l(x, 800, x - 10, 830); o.r(560, 470, 300, 250, 16); o.r(600, 510, 100, 90, 8); o.r(730, 510, 100, 90, 8); o.r(100, 560, 300, 160, 16); o.r(380, 420, 160, 300, 12); o.r(400, 450, 120, 100, 8); o.p(150, 560, 140, 430, 230, 430, 220, 560); o.r(90, 400, 200, 40, 14); o.c(170, 755, 52); o.c(320, 755, 52); o.c(470, 755, 40); o.c(640, 755, 52); o.c(790, 755, 52); o.l(400, 720, 560, 720); o.c(200, 320, 50); o.c(270, 250, 66); o.c(360, 180, 80); } },
  { id: 'icecream', draw(o) { o.p(360, 520, 640, 520, 500, 920); o.l(400, 580, 580, 760); o.l(450, 540, 600, 700); o.l(600, 580, 420, 760); o.l(550, 540, 400, 700); o.c(420, 440, 120); o.c(580, 440, 120); o.c(500, 300, 130); o.d('M470 170 Q520 100 560 90'); o.c(500, 160, 34); sun(o, 150, 150, 55); o.c(820, 200, 40); o.c(870, 330, 26); o.c(160, 700, 30); o.c(860, 720, 34); } },
  { id: 'balloon', draw(o) { o.e(500, 360, 260, 300); o.d('M500 60 Q360 360 440 640'); o.d('M500 60 Q640 360 560 640'); o.d('M500 60 Q240 300 330 600'); o.d('M500 60 Q760 300 670 600'); o.l(420, 650, 440, 760); o.l(580, 650, 560, 760); o.r(410, 760, 180, 130, 16); o.l(410, 800, 590, 800); cloud(o, 180, 320, .9); cloud(o, 840, 520, .8); cloud(o, 160, 820, .7); sun(o, 860, 150, 50); } },
  { id: 'castle', draw(o) { o.l(0, 520, 1000, 520); o.d('M0 600 Q200 570 400 600 T800 600 T1200 600'); o.r(300, 560, 400, 300); o.r(240, 440, 120, 420); o.r(640, 440, 120, 420); [0, 1, 2].forEach(i => { o.r(240 + i * 44, 400, 32, 40); o.r(640 + i * 44, 400, 32, 40); }); [0, 1, 2, 3, 4].forEach(i => o.r(318 + i * 76, 525, 50, 35)); o.d('M440 860 L440 730 A60 60 0 0 1 560 730 L560 860 Z'); o.c(300, 520, 26); o.c(700, 520, 26); o.l(300, 400, 300, 290); o.p(300, 290, 380, 315, 300, 340); o.p(90, 760, 200, 760, 185, 880, 105, 880); o.d('M100 760 Q145 690 190 760'); o.l(850, 880, 900, 700); o.p(880, 620, 950, 640, 920, 720, 870, 705); sun(o, 150, 150, 55); } },
  { id: 'villa', draw(o) { o.l(0, 640, 1000, 640); o.r(110, 300, 520, 340); o.r(70, 270, 600, 40, 10); o.r(380, 180, 260, 130); o.r(350, 160, 320, 30, 10); o.r(150, 360, 180, 160); o.l(240, 360, 240, 520); o.r(370, 360, 220, 280); o.l(480, 360, 480, 640); o.r(420, 210, 160, 70); o.r(600, 650, 360, 210, 26); o.r(630, 680, 300, 150, 18); o.d('M660 740 Q700 720 740 740 T820 740 T900 740'); o.r(110, 700, 220, 60, 18); o.l(130, 760, 120, 820); o.l(310, 760, 320, 820); palm(o, 790, 640, .8); sun(o, 140, 140, 50); o.p(140, 560, 330, 560, 330, 600, 140, 600); } },
];
export function mount(stage, ctx) {
  KB = kidsBrand(); SW = KB ? PAL.slice() : CRAYONS.concat(PAL);   // the swatches shown
  let alive = true, page = null, ops = [], col = SW[0], labels = null, nl = 0, mask = null, colImg = null, raf = 0;
  const thumbs = {};
  const css = `
  .tk-colorme .tk-mode{width:132px;min-height:0;padding:8px;border-radius:24px;font-size:14px;gap:4px}
  .tk-colorme .tk-mode img{width:112px;height:112px;border-radius:14px;background:#fff;display:block}
  .tk-colorme .tk-modes{gap:12px;max-width:760px}
  .tk-colorme .tk-start{touch-action:pan-y}
  .tk-colorme .cm-wrap{position:absolute;inset:0;display:flex;flex-direction:column}
  .tk-colorme .cm-cv{position:relative;flex:1;min-height:0}
  .tk-colorme .cm-pal{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;padding:10px 10px 14px;background:#fff;border-top:1px solid #d9eef0}
  .tk-colorme .cm-sw{width:64px;height:64px;border-radius:32px;border:4px solid #fff;box-shadow:0 0 0 2px #b3dde2,0 3px 8px rgba(1,60,68,.18);padding:0;cursor:pointer;transition:transform .12s}
  .tk-colorme .cm-sw.on{transform:scale(1.12);box-shadow:0 0 0 5px #017785,0 4px 12px rgba(1,60,68,.25)}
  .tk-colorme .cm-pal.full{gap:8px;padding:8px 8px 12px;max-width:none}
  .tk-colorme .cm-pal.full .cm-sw{width:62px;height:62px;border-width:3px}
  .tk-colorme .cm-pal.full .cm-sw.on{box-shadow:0 0 0 5px #1b2224,0 4px 12px rgba(0,0,0,.28)}
  .tk-colorme.kfull .tk-start{background:radial-gradient(circle at 10% 14%,#ffe02e 0 8px,transparent 9px),radial-gradient(circle at 88% 10%,#ff6fb5 0 9px,transparent 10px),radial-gradient(circle at 6% 70%,#2fb34a 0 8px,transparent 9px),radial-gradient(circle at 94% 64%,#4cc3f5 0 8px,transparent 9px),radial-gradient(circle at 20% 96%,#ff7a1a 0 7px,transparent 8px),radial-gradient(circle at 80% 95%,#8a46d6 0 8px,transparent 9px),radial-gradient(circle at 52% 3%,#ee2a2a 0 6px,transparent 7px),linear-gradient(160deg,#fff7e0,#e8f4ff)}
  .tk-colorme.kfull .tk-start h3{color:#ee2a2a;text-shadow:0 2px 0 #ffe02e}
  .tk-colorme.kfull .tk-mode:nth-child(5n+1){border-color:#ee2a2a}.tk-colorme.kfull .tk-mode:nth-child(5n+2){border-color:#ffb21a}.tk-colorme.kfull .tk-mode:nth-child(5n+3){border-color:#2fb34a}.tk-colorme.kfull .tk-mode:nth-child(5n+4){border-color:#2a6de8}.tk-colorme.kfull .tk-mode:nth-child(5n){border-color:#8a46d6}
  @media (max-width:480px){.tk-colorme .cm-sw{width:52px;height:52px}.tk-colorme .cm-pal{gap:7px}.tk-colorme .cm-pal.full{gap:6px;padding:6px 4px 10px}.tk-colorme .cm-pal.full .cm-sw{width:48px;height:48px}.tk-colorme .tk-mode{width:98px;padding:6px;border-radius:18px}.tk-colorme .tk-mode img{width:84px;height:84px}.tk-colorme .tk-modes{gap:8px}.tk-colorme .tk-start img:not([data-th]){width:96px}.tk-colorme .tk-start h3{font-size:28px}}
  `;
  const K = tkShell(stage, { id: 'colorme', title: 'Colour Me', css, modes: PAGES.map(p => ({ id: p.id, label: '', icon: `<img data-th="${p.id}" alt="">` })), onStart: openPage, onModes: () => setTimeout(fillThumbs, 0), onResize: () => { size(); show(); } });
  const S = K.S, ROOT = K.root; ROOT.classList.add('tk-colorme'); if (!KB) ROOT.classList.add('kfull');
  K.body.innerHTML = `<div class="cm-wrap"><div class="cm-cv"></div><div class="cm-pal"></div></div>`;
  const cvBox = K.body.querySelector('.cm-cv'), palEl = K.body.querySelector('.cm-pal'); if (!KB) palEl.classList.add('full');
  const CV = tkCanvas(cvBox), g = CV.g, FX = tkBursts();
  const lineC = document.createElement('canvas'), colC = document.createElement('canvas'); lineC.width = lineC.height = colC.width = colC.height = RES;
  const lg = lineC.getContext('2d'), cg = colC.getContext('2d', { willReadFrequently: true });
  K.button(TKI.undo, 'Undo', () => { if (!ops.length) { S.boing(); return; } ops.pop(); replay(); persist(); show(); });
  K.button(TKI.trash, 'Start over', () => { if (!ops.length) return; S.whoosh(); ops = []; replay(); persist(); show(); });
  K.button(TKI.save, 'Save the picture', savePic);
  palEl.innerHTML = SW.map(c => `<button class="cm-sw${c === col ? ' on' : ''}" data-c="${c}" style="background:${c}" aria-label="colour"></button>`).join('');
  palEl.querySelectorAll('.cm-sw').forEach(b => b.onclick = () => { col = b.dataset.c; S.tone(500 + (SW.indexOf(col) % 10) * 60 + (SW.indexOf(col) >= 10 ? 30 : 0), .12, 'sine', .1); palEl.querySelectorAll('.cm-sw').forEach(x => x.classList.toggle('on', x === b)); });
  function drawLines(G, p, scale = RES / 1000) { G.save(); G.setTransform(1, 0, 0, 1, 0, 0); G.clearRect(0, 0, G.canvas.width, G.canvas.height); G.scale(scale, scale); G.lineWidth = 11; G.lineJoin = 'round'; G.lineCap = 'round'; G.strokeStyle = '#0d1517'; G.strokeRect(0, 0, 0, 0); p.draw(A(G)); G.restore(); }
  function prep(p) {   // line art, wall mask and region labels for a page
    drawLines(lg, p); const d = lg.getImageData(0, 0, RES, RES).data; const N = RES * RES; mask = new Uint8Array(N); for (let i = 0; i < N; i++) mask[i] = d[i * 4 + 3] > 96 ? 1 : 0;
    labels = new Int32Array(N); nl = 0; const st = new Int32Array(N);
    for (let i = 0; i < N; i++) { if (mask[i] || labels[i]) continue; nl++; let sp = 0; st[sp++] = i; labels[i] = nl;
      while (sp) { const j = st[--sp], x = j % RES; const nb = [x > 0 ? j - 1 : -1, x < RES - 1 ? j + 1 : -1, j - RES, j + RES];
        for (const k of nb) if (k >= 0 && k < N && !mask[k] && !labels[k]) { labels[k] = nl; st[sp++] = k; } } }
  }
  function rgb(h) { const n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }
  function replay() { cg.fillStyle = '#ffffff'; cg.fillRect(0, 0, RES, RES); colImg = cg.getImageData(0, 0, RES, RES); for (const [i, c] of ops) applyFill(i, c, true); cg.putImageData(colImg, 0, 0); }
  function applyFill(idx, c, quiet) {
    const L = labels[idx]; if (!L) return; const [r, gg, b] = rgb(colHex(c)), D = colImg.data, N = RES * RES;
    for (let i = 0; i < N; i++) if (labels[i] === L) { D[i * 4] = r; D[i * 4 + 1] = gg; D[i * 4 + 2] = b; D[i * 4 + 3] = 255; }
    // spread the colour 3 px under the lines so no white halo shows at their soft edges
    for (let pass = 0; pass < 3; pass++) for (let i = 0; i < N; i++) { if (!mask[i]) continue; const x = i % RES; const nb = [x > 0 ? i - 1 : -1, x < RES - 1 ? i + 1 : -1, i - RES, i + RES];
      for (const k of nb) if (k >= 0 && k < N && (labels[k] === L || (mask[k] && D[k * 4 + 3] === 254 && D[k * 4] === r && D[k * 4 + 1] === gg && D[k * 4 + 2] === b && pass))) { D[i * 4] = r; D[i * 4 + 1] = gg; D[i * 4 + 2] = b; D[i * 4 + 3] = 254; break; } }
  }
  let box = { x: 0, y: 0, s: 1 };
  function size() { CV.size(); const W = CV.W, H = CV.H, s = Math.min(W - 16, H - 16); box = { x: (W - s) / 2, y: (H - s) / 2, s }; }
  function show() {
    if (!page) return; const G = g; G.setTransform(CV.dpr, 0, 0, CV.dpr, 0, 0); G.clearRect(0, 0, CV.W, CV.H);
    G.fillStyle = 'rgba(1,60,68,.10)'; G.fillRect(box.x + 4, box.y + 6, box.s, box.s); G.imageSmoothingEnabled = true; G.drawImage(colC, box.x, box.y, box.s, box.s); G.drawImage(lineC, box.x, box.y, box.s, box.s);
    FX.step(G); if (FX.n) { if (!raf) raf = requestAnimationFrame(() => { raf = 0; show(); }); }
  }
  function openPage(id) {
    page = PAGES.find(p => p.id === id) || PAGES[0]; localStorage.setItem('rp:colorme:last', page.id);
    try { ops = JSON.parse(localStorage.getItem('rp:colorme:p:' + page.id) || '[]'); } catch (e) { ops = []; }
    size(); prep(page); replay(); show();
  }
  function persist() { try { localStorage.setItem('rp:colorme:p:' + page.id, JSON.stringify(ops)); } catch (e) { } delete thumbs[page.id]; }
  CV.c.addEventListener('pointerdown', e => {
    if (!page) return; e.preventDefault(); const p = CV.pt(e); const x = Math.floor((p.x - box.x) / box.s * RES), y = Math.floor((p.y - box.y) / box.s * RES);
    if (x < 0 || y < 0 || x >= RES || y >= RES) return;
    let idx = y * RES + x; if (mask[idx]) { let best = -1; for (let r = 1; r < 14 && best < 0; r++) for (let dy = -r; dy <= r && best < 0; dy++) for (let dx = -r; dx <= r; dx++) { const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= RES || yy >= RES) continue; const k = yy * RES + xx; if (!mask[k]) { best = k; break; } } if (best < 0) return; idx = best; }
    const ci = colKey(col), si = Math.max(0, SW.indexOf(col)) % 10; const D = colImg.data, [r, gg, b] = rgb(col); if (D[idx * 4] === r && D[idx * 4 + 1] === gg && D[idx * 4 + 2] === b) { S.tone(330, .12, 'sine', .06); return; }
    ops.push([idx, ci]); applyFill(idx, ci); cg.putImageData(colImg, 0, 0); persist();
    S.pop(.8 + si * .06); FX.add(p.x, p.y, col === '#ffffff' ? '#b3dde2' : col, 12, .8); show();
  });
  function composite(size) { const c = document.createElement('canvas'); c.width = c.height = size; const G = c.getContext('2d'); G.fillStyle = '#fff'; G.fillRect(0, 0, size, size); G.drawImage(colC, 0, 0, size, size); G.drawImage(lineC, 0, 0, size, size); return c; }
  function savePic() {
    if (!page) return; S.chime(); const c = composite(1000), name = 'relaxtay-colour-' + page.id + '.png';
    c.toBlob(async blob => { c.width = c.height = 0; if (!blob) return; const f = typeof File === 'function' ? new File([blob], name, { type: 'image/png' }) : null;
      try { if (f && navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: 'My picture' }); K.flash(TKI.saved + ' Saved'); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); K.flash(TKI.saved + ' Saved'); }, 'image/png');
  }
  function fillThumbs() {   // the page picker shows each page with the colours it has so far
    const cur = page, curOps = ops, imgs = [...ROOT.querySelectorAll('[data-th]')]; let i = 0;
    const tc = document.createElement('canvas'); tc.width = tc.height = 224; const tg = tc.getContext('2d');
    const step = () => { if (!alive || i >= imgs.length) { tc.width = tc.height = 0; if (cur) { page = cur; ops = curOps; prep(page); replay(); show(); } return; } const im = imgs[i++], id = im.dataset.th, p = PAGES.find(x => x.id === id);
      if (!thumbs[id]) { let o = []; try { o = JSON.parse(localStorage.getItem('rp:colorme:p:' + id) || '[]'); } catch (e) { }
        if (o.length) { page = p; ops = o; prep(p); replay(); tg.fillStyle = '#fff'; tg.fillRect(0, 0, 224, 224); tg.drawImage(colC, 0, 0, 224, 224); tg.drawImage(lineC, 0, 0, 224, 224); }
        else { tg.fillStyle = '#fff'; tg.fillRect(0, 0, 224, 224); const L = document.createElement('canvas'); L.width = L.height = 224; drawLines(L.getContext('2d'), p, 224 / 1000); tg.drawImage(L, 0, 0); L.width = L.height = 0; }
        thumbs[id] = tc.toDataURL('image/png'); }
      im.src = thumbs[id]; setTimeout(step, 0); };
    step();
  }
  const _show = K.showStart; K.showStart = () => { _show(); fillThumbs(); };
  size(); K.showStart();
  stage._colorme = { get page() { return page && page.id; }, get ops() { return ops; }, PAGES: PAGES.map(p => p.id), open: openPage, box: () => box, mask: () => mask, labels: () => labels, nl: () => nl };
  return { destroy() { alive = false; cancelAnimationFrame(raf); K.destroy(); lineC.width = lineC.height = colC.width = colC.height = 0; } };
}

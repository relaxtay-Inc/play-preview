// Little Piano: 8 big keys, as a xylophone or a piano. Tap a key to play a note (more fingers play together, sliding plays a run).
// Play along: pick a song and the next key lights up; tap it to go on. Listen plays the tune with the lights. All tunes are traditional
// public-domain melodies (scales, the "twinkle" star tune, Row your boat, Mary's lamb, Hot cross buns, Jingle bells, Ode to joy). little2-20261108.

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

const NOTES = [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88, 523.25];   // C D E F G A B C
const NAMES = ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C'];
const S_ = s => s.trim().split(/\s+/).map(n => n === "C'" ? 7 : NAMES.indexOf(n));
const SONGS = [
  { id: 'up', name: 'Up', notes: S_("C D E F G A B C'"), beat: 1, icon: '<path d="M14 84h20V66h18V48h18V30h20V14" fill="none" stroke="currentColor" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><path d="M78 14h14v14" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>' },
  { id: 'down', name: 'Down', notes: S_("C' B A G F E D C"), beat: 1, icon: '<path d="M14 16h20v18h18v18h18v18h20v16" fill="none" stroke="currentColor" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><path d="M78 86h14V72" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>' },
  { id: 'star', name: 'Little star', notes: S_("C C G G A A G F F E E D D C G G F F E E D G G F F E E D C C G G A A G F F E E D D C"), beats: [1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 2], icon: '<path d="M50 8l11 24 26 3-19 18 5 26-23-13-23 13 5-26-19-18 26-3z" fill="currentColor"/>' },
  { id: 'boat', name: 'Row the boat', notes: S_("C C C D E E D E F G C' C' C' G G G E E E C C C G F E D C"), beats: [1.5, 1.5, 1, .5, 1.5, 1, .5, 1, .5, 3, .5, .5, .5, .5, .5, .5, .5, .5, .5, .5, .5, .5, 1, .5, 1, .5, 3], icon: '<path d="M10 58h80l-14 22H24z" fill="currentColor"/><path d="M50 14v40M50 18l26 32H50" fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="round"/>' },
  { id: 'lamb', name: 'Little lamb', notes: S_("E D C D E E E D D D E G G E D C D E E E E D D E D C"), beats: [1.5, .5, 1, 1, 1, 1, 2, 1, 1, 2, 1, 1, 2, 1.5, .5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 4], icon: '<g fill="currentColor"><circle cx="38" cy="50" r="14"/><circle cx="54" cy="44" r="15"/><circle cx="68" cy="52" r="14"/><circle cx="52" cy="60" r="15"/><rect x="36" y="66" width="7" height="18" rx="3"/><rect x="60" y="66" width="7" height="18" rx="3"/><ellipse cx="80" cy="42" rx="10" ry="8"/></g>' },
  { id: 'buns', name: 'Hot buns', notes: S_("E D C E D C C C C C D D D D E D C"), beats: [1, 1, 2, 1, 1, 2, .5, .5, .5, .5, .5, .5, .5, .5, 1, 1, 2], icon: '<ellipse cx="50" cy="56" rx="38" ry="26" fill="currentColor"/><path d="M50 34v44M24 56h52" stroke="#fff" stroke-width="7" stroke-linecap="round"/>' },
  { id: 'bells', name: 'Bells', notes: S_("E E E E E E E G C D E F F F F F E E E E D D E D G"), beats: [1, 1, 2, 1, 1, 2, 1, 1, 1.5, .5, 4, 1, 1, 1.5, .5, 1, 1, 1, .5, .5, 1, 1, 1, 1, 2, 2], icon: '<path d="M50 14c-15 0-24 12-24 28v16l-8 12h64l-8-12V42c0-16-9-28-24-28z" fill="currentColor"/><circle cx="50" cy="80" r="8" fill="currentColor"/>' },
  { id: 'joy', name: 'Joy', notes: S_("E E F G G F E D C C D E E D D E E F G G F E D C C D E D C C"), beats: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5, .5, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5, .5, 2], icon: '<path d="M38 70V22l40-8v48" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round"/><ellipse cx="28" cy="72" rx="12" ry="9" fill="currentColor"/><ellipse cx="68" cy="64" rx="12" ry="9" fill="currentColor"/>' },
];
const PIANO_FULL_CSS = `
  /* colour-20261108: full colour look */
  .tk-piano.kfull .pn-wrap{background:linear-gradient(#fff8ec,#eaf6ff)}
  .tk-piano.kfull .pn-s{border-width:3px;border-color:var(--sc);color:var(--sc);background:#fff}
  .tk-piano.kfull .pn-s.on{background:var(--sc);border-color:var(--sc);color:#fff}
  .tk-piano.kfull .pn-k b{opacity:.9;text-shadow:0 1px 0 rgba(0,0,0,.18)}
  .tk-piano.kfull .pn-k .glow{box-shadow:0 0 18px 4px rgba(255,255,255,.9),0 0 0 4px #ffb300}
  .tk-piano.kfull.xylo .pn-rail{background:#8a5a34}
  .tk-piano.kfull .pn-done{color:#ffb300}
  .tk-piano.kfull.pianom .pn-k b{color:var(--kc);opacity:1;text-shadow:none;font-size:22px}
  .tk-piano.kfull.pianom .pn-k::after{content:'';position:absolute;left:50%;top:14px;width:16px;height:16px;margin-left:-8px;border-radius:8px;background:var(--kc);pointer-events:none}
  .tk-piano.kfull.vert.pianom .pn-k::after{left:auto;right:16px;top:50%;margin:-8px 0 0}
  .tk-piano.kfull.pianom .pn-k.hit{background:var(--kl)}
  .tk-piano.kfull .pn-lid::after{background:linear-gradient(90deg,#ff3b30,#ff9500,#ffcc00,#34c759,#00c2b8,#2f80ed,#8e5cf7,#ff4fa3)}
  .tk-piano.kfull .pn-lid{background:#2a2f45}
`;
const XCOL_FULL = ['#ff3b30', '#ff9500', '#ffcc00', '#34c759', '#00c2b8', '#2f80ed', '#8e5cf7', '#ff4fa3'], XCOL_BRAND = ['#014b54', '#01606b', '#017785', '#2a8f9b', '#3fa9b5', '#80c6ce', '#b3dde2', '#d9eef0'];
let XCOL = XCOL_BRAND, XTX = null;   // colour-20261108: rainbow bars (full) / teal (brand)
const SCOLS = ['#ff3b30', '#ff9500', '#e0a800', '#34c759', '#00a99f', '#2f80ed', '#8e5cf7', '#ff4fa3'];   // song button colours (full)
export function mount(stage, ctx) {
  KFULL = !kidsBrand();   // colour-20261108: admin 'Little kids colours', read when the toy opens
  XCOL = KFULL ? XCOL_FULL : XCOL_BRAND; XTX = KFULL ? ['#fff', '#fff', '#5c4300', '#fff', '#fff', '#fff', '#fff', '#fff'] : null;   // rainbow bars + key letter colours
  let MODE = 'xylo', alive = true, song = null, pos = 0, listen = null, timers = [];
  const css = `
  .tk-piano .pn-wrap{position:absolute;inset:0;display:flex;flex-direction:column;background:linear-gradient(#eef7f8,#d9eef0)}
  .tk-piano .pn-songs{display:flex;gap:8px;padding:10px;overflow:hidden;flex-wrap:wrap;justify-content:center;background:#fff;border-bottom:1px solid #d9eef0}
  .tk-piano .pn-s{width:80px;height:80px;border-radius:22px;border:2px solid #d9eef0;background:#f6f9f9;color:#017785;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font:700 11.5px Manrope,sans-serif;padding:4px;cursor:pointer}
  .tk-piano .pn-s svg{width:40px;height:40px}.tk-piano .pn-s.on{background:#017785;border-color:#017785;color:#fff}
  .tk-piano .pn-play{display:flex;align-items:center;gap:10px;padding:8px 12px;min-height:0}
  .tk-piano .pn-prog{flex:1;display:flex;gap:5px;flex-wrap:wrap;align-items:center}
  .tk-piano .pn-prog i{width:14px;height:14px;border-radius:7px;background:#b3dde2}.tk-piano .pn-prog i.d{background:#017785}.tk-piano .pn-prog i.n{background:#fff;box-shadow:0 0 0 3px #017785}
  .tk-piano .pn-keys{flex:1;position:relative;display:flex;gap:10px;padding:16px 16px 22px;align-items:flex-end;justify-content:center;touch-action:none}
  .tk-piano .pn-k{position:relative;flex:1;border-radius:18px;border:0;padding:0;cursor:pointer;touch-action:none;transition:transform .08s,filter .08s;box-shadow:0 6px 0 rgba(1,40,46,.28),0 10px 22px rgba(1,60,68,.16);display:flex;align-items:flex-end;justify-content:center}
  .tk-piano .pn-k b{font:800 20px Manrope,sans-serif;opacity:.55;margin-bottom:14px;pointer-events:none}
  .tk-piano .pn-k.hit{transform:translateY(5px);box-shadow:0 1px 0 rgba(1,40,46,.28),0 4px 10px rgba(1,60,68,.14);filter:brightness(1.12)}
  .tk-piano .pn-k .glow{position:absolute;inset:-7px;border-radius:24px;border:6px solid #fff;box-shadow:0 0 18px 4px rgba(255,255,255,.9),0 0 0 3px #017785;opacity:0;pointer-events:none}
  .tk-piano .pn-k.next .glow{opacity:1;animation:pnG .9s infinite}
  @keyframes pnG{50%{transform:scale(1.04);opacity:.55}}
  .tk-piano .pn-k .peg{position:absolute;left:50%;width:14px;height:14px;margin-left:-7px;border-radius:7px;background:rgba(255,255,255,.6);pointer-events:none}
  .tk-piano .pn-k{z-index:1}.tk-piano.xylo .pn-rail{z-index:0;position:absolute;left:10px;right:10px;height:14px;border-radius:7px;background:#4b5759;pointer-events:none}
  .tk-piano.pianom .pn-keys{gap:6px;align-items:stretch;padding-top:10px}
  .tk-piano.pianom .pn-k{border-radius:0 0 16px 16px;background:#fff;box-shadow:0 6px 0 #b3c2c4,0 10px 20px rgba(1,60,68,.14);color:#4b5759}
  .tk-piano.pianom .pn-k.hit{background:#d9eef0}
  .tk-piano .pn-lid{height:30px;margin:0 16px;background:#1b2224;border-radius:14px 14px 0 0;position:relative}
  .tk-piano .pn-lid::after{content:'';position:absolute;left:16px;right:16px;bottom:6px;height:4px;border-radius:2px;background:#017785}
  .tk-piano.xylo .pn-lid{display:none}
  .tk-piano .pn-done{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;color:#017785}
  .tk-piano .pn-done svg{width:160px;height:160px;filter:drop-shadow(0 6px 14px rgba(1,60,68,.25));animation:pnD 1.6s ease-out forwards}
  @keyframes pnD{0%{transform:scale(.2);opacity:0}25%{transform:scale(1.1);opacity:1}80%{opacity:1}100%{transform:scale(1);opacity:0}}
  .tk-piano.vert .pn-keys{flex-direction:column;align-items:center;gap:8px;padding:12px 14px 16px}
  .tk-piano.vert .pn-k{width:100%;flex:1;align-items:center;justify-content:flex-start;padding-left:16px}
  .tk-piano.vert .pn-k b{margin:0}
  .tk-piano.vert.pianom .pn-k{border-radius:0 16px 16px 0}
  .tk-piano.vert .pn-lid{display:none}
  ${KFULL ? PIANO_FULL_CSS : ''}
  @media (max-width:480px){.tk-piano .pn-s{width:62px;height:66px;border-radius:18px;font-size:10px}.tk-piano .pn-s svg{width:30px;height:30px}.tk-piano .pn-songs{gap:5px;padding:6px}}
  `;
  const K = tkShell(stage, { id: 'piano', title: 'Little Piano', css, modes: [
    { id: 'xylo', label: 'Xylophone', icon: `<svg viewBox="0 0 120 120"><g transform="rotate(-8 60 60)">${XCOL.slice(0, 6).map((c, i) => `<rect x="${12 + i * 17}" y="${22 + i * 5}" width="14" height="${78 - i * 10}" rx="5" fill="${c}"/>`).join('')}<rect x="8" y="40" width="104" height="5" rx="2.5" fill="#4b5759"/></g><circle cx="98" cy="22" r="9" fill="#4b5759"/><path d="M92 28 70 56" stroke="#4b5759" stroke-width="5" stroke-linecap="round"/></svg>` },
    { id: 'piano', label: 'Piano', icon: `<svg viewBox="0 0 120 120"><rect x="8" y="22" width="104" height="20" rx="6" fill="#1b2224"/><rect x="8" y="40" width="104" height="58" rx="6" fill="#fff" stroke="#b3c2c4" stroke-width="3"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${25 + i * 15} 42v54" stroke="#b3c2c4" stroke-width="3"/>`).join('')}<rect x="8" y="42" width="104" height="4" fill="${KFULL ? '#ff9500' : '#017785'}"/>${KFULL ? XCOL.slice(0, 7).map((c, i) => `<circle cx="${17 + i * 15}" cy="58" r="4.5" fill="${c}"/>`).join('') : ''}</svg>` }],
    onStart: m => { MODE = m; localStorage.setItem('rp:piano:mode', m); build(); }, onResize: () => orient() });
  const S = K.S, ROOT = K.root; ROOT.classList.add('tk-piano'); if (KFULL) ROOT.classList.add('kfull');
  K.body.innerHTML = `<div class="pn-wrap"><div class="pn-songs"></div><div class="pn-play" style="display:none"></div><div class="pn-lid"></div><div class="pn-keys"></div></div>`;
  const songsEl = K.body.querySelector('.pn-songs'), playEl = K.body.querySelector('.pn-play'), keysEl = K.body.querySelector('.pn-keys');
  songsEl.innerHTML = SONGS.map((s, si) => `<button class="pn-s" data-s="${s.id}" aria-label="${s.name}"${KFULL ? ` style="--sc:${SCOLS[si % SCOLS.length]}"` : ''}><svg viewBox="0 0 100 100">${s.icon}</svg><span>${s.name}</span></button>`).join('');
  songsEl.querySelectorAll('.pn-s').forEach(b => b.onclick = () => { S.click(); const s = SONGS.find(x => x.id === b.dataset.s); if (song === s) { stopSong(); return; } startSong(s); });
  function note(i, vol = 1) {
    const f = NOTES[i];
    if (MODE === 'xylo') { S.tone(f * 2, 1.1, 'sine', .22 * vol, 0, 0, .004); S.tone(f * 8, .18, 'sine', .05 * vol, 0, 0, .002); S.tone(f * 5.4, .35, 'sine', .03 * vol, 0, 0, .003); }
    else { S.tone(f, 1.5, 'triangle', .2 * vol, 0, 0, .006); S.tone(f * 2, .9, 'sine', .07 * vol, 0, 0, .006); S.tone(f * 3, .4, 'sine', .03 * vol, 0, 0, .004); }
    const k = keysEl.querySelectorAll('.pn-k')[i]; if (k) { k.classList.add('hit'); clearTimeout(k._t); k._t = setTimeout(() => k.classList.remove('hit'), 160); }
  }
  function build() {
    ROOT.classList.toggle('xylo', MODE === 'xylo'); ROOT.classList.toggle('pianom', MODE !== 'xylo');
    keysEl.innerHTML = (MODE === 'xylo' ? '<span class="pn-rail" style="top:28%"></span><span class="pn-rail" style="bottom:24%"></span>' : '') + NOTES.map((_, i) => `<button class="pn-k" data-i="${i}" aria-label="Note ${NAMES[i]}" style="${MODE === 'xylo' ? `background:linear-gradient(${XCOL[i]},${shade(XCOL[i], -.12)});color:${XTX ? XTX[i] : i < 5 ? '#fff' : '#014b54'}` : KFULL ? `--kc:${SCOLS[i]};--kl:${shade(XCOL[i], .78)}` : ''}"><span class="glow"></span><b>${NAMES[i]}</b></button>`).join('');
    orient(); markNext();
  }
  function orient() {
    const vert = keysEl.clientWidth < 560; ROOT.classList.toggle('vert', vert);
    [...keysEl.querySelectorAll('.pn-k')].forEach((k, i) => { if (MODE === 'xylo') { const s = 100 - i * 6.5; if (vert) { k.style.height = ''; k.style.width = s + '%'; } else { k.style.width = ''; k.style.height = s + '%'; } } else { k.style.height = ''; k.style.width = ''; } });
    keysEl.querySelectorAll('.pn-rail').forEach(r => { r.style.display = vert ? 'none' : ''; });
  }
  // touch: every finger plays, sliding across keys plays each one it enters
  const fingers = new Map();
  const keyAt = (x, y) => { const el = document.elementFromPoint(x, y); const k = el && el.closest && el.closest('.pn-k'); return k && keysEl.contains(k) ? +k.dataset.i : -1; };
  keysEl.addEventListener('pointerdown', e => { e.preventDefault(); const i = keyAt(e.clientX, e.clientY); fingers.set(e.pointerId, i); try { keysEl.releasePointerCapture && keysEl.releasePointerCapture(e.pointerId); } catch (_) { } if (i >= 0) press(i); });
  keysEl.addEventListener('pointermove', e => { if (!fingers.has(e.pointerId)) return; const i = keyAt(e.clientX, e.clientY); if (i !== fingers.get(e.pointerId)) { fingers.set(e.pointerId, i); if (i >= 0) press(i, .8); } });
  const lift = e => fingers.delete(e.pointerId); keysEl.addEventListener('pointerup', lift); keysEl.addEventListener('pointercancel', lift); keysEl.addEventListener('pointerleave', lift);
  function press(i, v) { note(i, v); if (song && !listen && song.notes[pos] === i) { pos++; drawProg(); if (pos >= song.notes.length) finish(); else markNext(); } }
  function markNext() { [...keysEl.querySelectorAll('.pn-k')].forEach((k, i) => k.classList.toggle('next', !!song && !listen && pos < song.notes.length && song.notes[pos] === i)); }
  function drawProg() {
    if (!song) { playEl.style.display = 'none'; return; } playEl.style.display = '';
    const n = song.notes.length, show = Math.min(n, keysEl.clientWidth < 560 ? 14 : 30), from = Math.max(0, Math.min(pos - 10, n - show));
    playEl.innerHTML = `<button class="tk-b soft" data-p="listen" aria-label="Listen">${listen ? TKI.x : TKI.play}</button><span class="pn-prog">${song.notes.slice(from, from + show).map((nn, j) => `<i class="${from + j < pos ? 'd' : from + j === pos ? 'n' : ''}"${KFULL ? ` style="${from + j < pos ? `background:${XCOL[nn]}` : from + j === pos ? `box-shadow:0 0 0 3px ${XCOL[nn]}` : `background:${shade(XCOL[nn], .7)}`}"` : ''}></i>`).join('')}</span><button class="tk-b soft" data-p="again" aria-label="Start again">${TKI.undo}</button>`;
    playEl.querySelector('[data-p=listen]').onclick = () => { S.click(); listen ? stopListen() : doListen(); };
    playEl.querySelector('[data-p=again]').onclick = () => { S.click(); stopListen(); pos = 0; drawProg(); markNext(); };
  }
  function startSong(s) { stopListen(); song = s; pos = 0; songsEl.querySelectorAll('.pn-s').forEach(b => b.classList.toggle('on', b.dataset.s === s.id)); drawProg(); markNext(); }
  function stopSong() { stopListen(); song = null; pos = 0; songsEl.querySelectorAll('.pn-s').forEach(b => b.classList.remove('on')); drawProg(); markNext(); }
  function doListen() {
    if (!song) return; listen = true; pos = 0; drawProg(); markNext(); const beat = 420; let t = 300;
    song.notes.forEach((n, j) => { timers.push(setTimeout(() => { if (!alive || !listen) return; note(n); const k = keysEl.querySelectorAll('.pn-k')[n]; k.classList.add('next'); setTimeout(() => k.classList.remove('next'), beat * .8); }, t)); t += beat * ((song.beats && song.beats[j]) || 1); });
    timers.push(setTimeout(() => { if (alive) stopListen(); }, t + 200));
  }
  function stopListen() { timers.forEach(clearTimeout); timers = []; if (listen) { listen = null; pos = 0; drawProg(); markNext(); } }
  function finish() { S.chime(); markNext(); const d = document.createElement('div'); d.className = 'pn-done'; d.innerHTML = TKI.star; keysEl.appendChild(d); setTimeout(() => { d.remove(); if (song) { pos = 0; drawProg(); markNext(); } }, 1700); }
  MODE = localStorage.getItem('rp:piano:mode') === 'piano' ? 'piano' : 'xylo'; build(); K.showStart();
  stage._piano = { get mode() { return MODE; }, get song() { return song && song.id; }, get pos() { return pos; }, SONGS, press };
  return { destroy() { alive = false; timers.forEach(clearTimeout); K.destroy(); } };
}

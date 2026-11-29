// Pop & Play: tap to pop bubbles, balloons and pool floats. Big, calm and endless, no score shown (little2-20261108).
// Bubbles rise over the pool, balloons float up into the sky, floats bob on the water. Drag on the water to blow more bubbles.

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

export function mount(stage, ctx) {
  KFULL = !kidsBrand();   // colour-20261108: admin 'Little kids colours', read when the toy opens
  let MODE = 'bubbles', alive = true, raf = 0, items = [], rings = [], last = performance.now(), t0 = performance.now(), spawnT = 0;
  const ic = (body) => `<svg viewBox="0 0 120 120">${body}</svg>`;
  const K = tkShell(stage, { id: 'popplay', title: 'Pop & Play', modes: [
    { id: 'bubbles', label: 'Bubbles', icon: ic(kpick('<rect width="120" height="120" rx="24" fill="#9fdcff"/><circle cx="48" cy="62" r="26" fill="rgba(255,255,255,.35)" stroke="#fff" stroke-width="3"/><path d="M26 54a26 26 0 0 1 14-16" stroke="#ff5fa2" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M70 70a26 26 0 0 1-14 16" stroke="#3ecf6e" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M60 39a26 26 0 0 1 12 12" stroke="#ffd23f" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="84" cy="36" r="15" fill="rgba(255,255,255,.35)" stroke="#fff" stroke-width="3"/><path d="M90 24a15 15 0 0 1 8 10" stroke="#9b5de5" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="82" cy="88" r="10" fill="rgba(255,255,255,.35)" stroke="#fff" stroke-width="3"/><path d="M75 94a10 10 0 0 1-2-8" stroke="#2f8cff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M36 50a14 14 0 0 1 12-8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>', '<rect width="120" height="120" rx="24" fill="#b3dde2"/><circle cx="48" cy="62" r="26" fill="rgba(255,255,255,.35)" stroke="#fff" stroke-width="3"/><circle cx="84" cy="36" r="15" fill="rgba(255,255,255,.35)" stroke="#fff" stroke-width="3"/><circle cx="82" cy="88" r="10" fill="rgba(255,255,255,.35)" stroke="#fff" stroke-width="3"/><path d="M36 50a14 14 0 0 1 12-8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>')) },
    { id: 'balloons', label: 'Balloons', icon: ic(kpick('<rect width="120" height="120" rx="24" fill="#eaf8ff"/><path d="M36 70c0 10 6 20 4 38" stroke="#7a8a8c" stroke-width="2" fill="none"/><ellipse cx="36" cy="46" rx="18" ry="23" fill="#ff4d4d"/><path d="M32 68h8l-4 5z" fill="#ff4d4d"/><path d="M62 62c0 10 -4 24 0 46" stroke="#7a8a8c" stroke-width="2" fill="none"/><ellipse cx="62" cy="38" rx="16" ry="21" fill="#ffd23f"/><path d="M58 58h8l-4 4z" fill="#ffd23f"/><path d="M88 80c0 8 4 16 2 28" stroke="#7a8a8c" stroke-width="2" fill="none"/><ellipse cx="88" cy="58" rx="16" ry="21" fill="#2f8cff"/><path d="M84 78h8l-4 4z" fill="#2f8cff"/><ellipse cx="30" cy="37" rx="5" ry="8" fill="#fff" opacity=".45"/><ellipse cx="57" cy="30" rx="4" ry="7" fill="#fff" opacity=".5"/>', '<rect width="120" height="120" rx="24" fill="#eef7f8"/><path d="M44 74c0 10 6 20 4 34" stroke="#4b5759" stroke-width="2" fill="none"/><ellipse cx="44" cy="48" rx="20" ry="25" fill="#017785"/><path d="M40 72h8l-4 5z" fill="#017785"/><path d="M80 82c0 8 4 16 2 26" stroke="#4b5759" stroke-width="2" fill="none"/><ellipse cx="80" cy="60" rx="17" ry="21" fill="#80c6ce"/><path d="M76 80h8l-4 4z" fill="#80c6ce"/><ellipse cx="37" cy="38" rx="5" ry="8" fill="#fff" opacity=".45"/>')) },
    { id: 'floats', label: 'Pool floats', icon: ic(kpick('<rect width="120" height="120" rx="24" fill="#1e9be0"/><path d="M0 70q15-8 30 0t30 0 30 0 30 0V120H0z" fill="#6fd6f2" opacity=".5"/><circle cx="50" cy="62" r="28" fill="#fff"/><circle cx="50" cy="62" r="12" fill="#1e9be0"/><path d="M50 34a28 28 0 0 1 26 18L61 57a12 12 0 0 0-11-7zM24 72l15-5a12 12 0 0 0 11 7v16a28 28 0 0 1-26-18z" fill="#ff4d4d"/><path d="M78 62a28 28 0 0 1-12 22l-8-12a12 12 0 0 0 4-8zM22 62a28 28 0 0 1 12-22l8 12a12 12 0 0 0-4 8z" fill="#ffd23f"/>', '<rect width="120" height="120" rx="24" fill="#3fa9b5"/><path d="M0 70q15-8 30 0t30 0 30 0 30 0V120H0z" fill="#80c6ce" opacity=".5"/><circle cx="50" cy="62" r="28" fill="#fff"/><circle cx="50" cy="62" r="12" fill="#3fa9b5"/><path d="M50 34a28 28 0 0 1 26 18L61 57a12 12 0 0 0-11-7zM24 72l15-5a12 12 0 0 0 11 7v16a28 28 0 0 1-26-18z" fill="#017785"/>')) },
    { id: 'mix', label: 'Everything', icon: ic(kpick('<rect width="120" height="120" rx="24" fill="#fff4d6"/><ellipse cx="40" cy="42" rx="17" ry="21" fill="#9b5de5"/><path d="M40 63c0 8 3 14 1 22" stroke="#7a8a8c" stroke-width="2" fill="none"/><circle cx="82" cy="40" r="16" fill="rgba(255,255,255,.5)" stroke="#ff5fa2" stroke-width="3"/><circle cx="62" cy="84" r="22" fill="#fff"/><circle cx="62" cy="84" r="9" fill="#fff4d6"/><path d="M62 62a22 22 0 0 1 20 13l-12 4a9 9 0 0 0-8-4z" fill="#3ecf6e"/><path d="M42 93a22 22 0 0 1-2-17l12 3a9 9 0 0 0 1 7z" fill="#2f8cff"/>', '<rect width="120" height="120" rx="24" fill="#d9eef0"/><ellipse cx="40" cy="42" rx="17" ry="21" fill="#017785"/><circle cx="82" cy="40" r="16" fill="rgba(255,255,255,.4)" stroke="#fff" stroke-width="3"/><circle cx="62" cy="84" r="22" fill="#fff"/><circle cx="62" cy="84" r="9" fill="#d9eef0"/><path d="M62 62a22 22 0 0 1 20 13l-12 4a9 9 0 0 0-8-4z" fill="#4b5759"/>')) }],
    onStart: m => { MODE = m; localStorage.setItem('rp:popplay:mode', m); items = []; for (let i = 0; i < target() - 1; i++) spawn(true); }, onResize: () => size() });
  const S = K.S, CV = tkCanvas(K.body), g = CV.g, FX = tkBursts();
  let W = 0, H = 0, U = 1;
  function size() { CV.size(); W = CV.W; H = CV.H; U = Math.min(W, H * .8) / 600; }
  const COLS = kpick(['#ff4d4d', '#ff9f1c', '#ffd23f', '#3ecf6e', '#2f8cff', '#9b5de5', '#ff5fa2', '#00bcd4'], ['#017785', '#3fa9b5', '#80c6ce', '#014b54', '#9aa6a8', '#4b5759', '#ffffff', '#1b2224']);   // colour-20261108: rainbow (full) / Relaxtay (brand)
  const pickC = () => COLS[Math.floor(Math.random() * COLS.length)];
  const waterY = () => MODE === 'balloons' ? H + 10 : MODE === 'floats' ? H * .28 : MODE === 'mix' ? H * .55 : H * .12;
  function kindFor() { if (MODE === 'mix') { const r = Math.random(); return r < .4 ? 'bubble' : r < .7 ? 'balloon' : 'float'; } return MODE === 'bubbles' ? 'bubble' : MODE === 'balloons' ? 'balloon' : 'float'; }
  function spawn(initial, kind, x, y, r) {
    kind = kind || kindFor(); const big = (MODE === 'mix' ? 46 : 58) * U;
    const it = { kind, t: Math.random() * 100, col: pickC(), r: r || big * (.75 + Math.random() * .6), vx: 0, vy: 0, sc: initial ? 1 : 0, pop: 0, style: Math.floor(Math.random() * 4) };
    if (kind === 'bubble') { it.x = x != null ? x : W * (.12 + Math.random() * .76); it.y = y != null ? y : (initial ? H * (.3 + Math.random() * .6) : H + it.r); it.vy = -(.45 + Math.random() * .5) * U * 1.6; it.col = '#ffffff'; it.hue = Math.random() * 360; }
    else if (kind === 'balloon') { it.x = W * (.12 + Math.random() * .76); it.y = initial ? H * (.35 + Math.random() * .55) : H + it.r * 2.6; it.vy = -(.35 + Math.random() * .35) * U * 1.5; it.r *= 1.05; if (it.col === '#ffffff') it.col = '#d9eef0'; }
    else { const wy = waterY(); it.y = wy + (H - wy) * (.15 + Math.random() * .75); const fromL = Math.random() < .5; it.x = initial ? W * (.15 + Math.random() * .7) : fromL ? -it.r * 1.4 : W + it.r * 1.4; it.vx = (fromL ? 1 : -1) * (.25 + Math.random() * .35) * U * 1.6; if (initial) it.vx *= Math.random() < .5 ? 1 : -1; it.r *= 1.05; }
    items.push(it); return it;
  }
  function target() { return MODE === 'mix' ? 11 : MODE === 'floats' ? 7 : 9; }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }
  function loop(now) {
    raf = 0; if (!alive) return; const dt = Math.min(3, (now - last) / 16.67); last = now;
    spawnT -= dt; if (items.filter(i => !i.pop).length < target() && spawnT <= 0) { spawn(false); spawnT = 14 + Math.random() * 22; }
    for (let i = items.length - 1; i >= 0; i--) { const it = items[i]; it.t += dt; if (it.sc < 1) it.sc = Math.min(1, it.sc + .05 * dt);
      if (it.pop) { it.pop += dt; if (it.pop > 14) items.splice(i, 1); continue; }
      if (it.kind === 'bubble') { it.x += Math.sin(it.t / 40) * .5 * U * dt; it.y += it.vy * dt; if (it.y < -it.r * 2) items.splice(i, 1); }
      else if (it.kind === 'balloon') { it.x += Math.sin(it.t / 70) * .35 * U * dt; it.y += it.vy * dt; if (it.y < -it.r * 2.5) items.splice(i, 1); }
      else { it.x += it.vx * dt; it.y += Math.sin(it.t / 45) * .25 * U * dt; if (it.x < -it.r * 2 || it.x > W + it.r * 2) items.splice(i, 1); } }
    for (let i = rings.length - 1; i >= 0; i--) { rings[i].t += dt; if (rings[i].t > 40) rings.splice(i, 1); }
    draw(now); raf = requestAnimationFrame(loop);
  }
  function bg(now) {
    const wy = waterY();
    const sky = g.createLinearGradient(0, 0, 0, Math.max(1, wy)); sky.addColorStop(0, kpick('#9fdcff', '#d9eef0')); sky.addColorStop(1, kpick('#eaf8ff', '#f6fbfb')); g.fillStyle = sky; g.fillRect(0, 0, W, wy);
    // soft clouds and a pale sun
    if (KFULL) { g.fillStyle = 'rgba(255,240,150,.55)'; g.beginPath(); g.arc(W * .82, Math.min(wy * .3, 90 * U), 44 * U, 0, 7); g.fill(); }
    g.fillStyle = kpick('rgba(255,214,64,.95)', 'rgba(255,255,255,.9)'); g.beginPath(); g.arc(W * .82, Math.min(wy * .3, 90 * U), 34 * U, 0, 7); g.fill();
    const cl = (x, y, s) => { g.beginPath(); g.ellipse(x, y, 60 * s, 18 * s, 0, 0, 7); g.ellipse(x - 26 * s, y - 8 * s, 30 * s, 20 * s, 0, 0, 7); g.ellipse(x + 18 * s, y - 14 * s, 36 * s, 24 * s, 0, 0, 7); g.fill(); };
    const drift = (now - t0) / 1000 * 6 * U; g.fillStyle = 'rgba(255,255,255,.85)';
    if (wy > 140 * U) { cl((W * .25 + drift) % (W + 200) - 100, wy * .22 + 20 * U, U * 1.1); cl((W * .7 + drift * .6) % (W + 200) - 100, wy * .5, U * .8); }
    if (wy < H) { const wg = g.createLinearGradient(0, wy, 0, H); wg.addColorStop(0, kpick('#6fd6f2', '#80c6ce')); wg.addColorStop(1, kpick('#1e9be0', '#3fa9b5')); g.fillStyle = wg; g.fillRect(0, wy, W, H - wy);
      g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3 * U; const ph = (now - t0) / 900;
      for (let k = 0; k < 7; k++) { const yy = wy + (H - wy) * (k + .5) / 7; g.beginPath(); for (let x = 0; x <= W; x += 18) { const y2 = yy + Math.sin(x / (60 * U) + ph + k) * 5 * U; x ? g.lineTo(x, y2) : g.moveTo(x, y2); } g.stroke(); }
      g.fillStyle = '#ffffff'; g.fillRect(0, wy - 6 * U, W, 8 * U); g.fillStyle = '#d5dcdd'; g.fillRect(0, wy + 2 * U, W, 4 * U); }
  }
  function draw(now) {
    g.setTransform(CV.dpr, 0, 0, CV.dpr, 0, 0); bg(now);
    for (const r of rings) { g.strokeStyle = `rgba(255,255,255,${.7 * (1 - r.t / 40)})`; g.lineWidth = 4 * U; g.beginPath(); g.ellipse(r.x, r.y, r.r + r.t * 3 * U, (r.r + r.t * 3 * U) * (r.flat ? .35 : 1), 0, 0, 7); g.stroke(); }
    for (const it of items) { if (it.pop) continue; g.save(); g.translate(it.x, it.y); g.scale(it.sc, it.sc);
      if (it.kind === 'bubble') drawBubble(it); else if (it.kind === 'balloon') drawBalloon(it); else drawFloat(it); g.restore(); }
    FX.step(g);
  }
  function drawBubbleFull(it) { const r = it.r * (1 + Math.sin(it.t / 12) * .03), h = ((it.hue || 0) + it.t * .6) % 360; const gr = g.createRadialGradient(-r * .3, -r * .35, r * .1, 0, 0, r); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(.62, `hsla(${h},90%,75%,.16)`); gr.addColorStop(.86, `hsla(${(h + 120) % 360},95%,65%,.32)`); gr.addColorStop(1, `hsla(${(h + 220) % 360},95%,60%,.55)`);
    g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill();
    // colourful soap-film sheen: thin rainbow arcs around the rim (colour-20261108)
    g.lineCap = 'round'; for (let k = 0; k < 6; k++) { g.strokeStyle = `hsla(${(h + k * 60) % 360},100%,62%,.55)`; g.lineWidth = r * .07; g.beginPath(); g.arc(0, 0, r * .9, k * Math.PI / 3 + it.t / 70, k * Math.PI / 3 + it.t / 70 + Math.PI / 4); g.stroke(); }
    g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 2.5 * U; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = r * .12; g.beginPath(); g.arc(0, 0, r * .68, Math.PI * 1.08, Math.PI * 1.42); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(r * .38, r * .42, r * .07, 0, 7); g.fill(); }
  function drawBubble(it) { if (KFULL) return drawBubbleFull(it); const r = it.r * (1 + Math.sin(it.t / 12) * .03); const gr = g.createRadialGradient(-r * .3, -r * .35, r * .1, 0, 0, r); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(.7, 'rgba(217,238,240,.18)'); gr.addColorStop(1, 'rgba(128,198,206,.45)');
    g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 2.5 * U; g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = r * .12; g.lineCap = 'round'; g.beginPath(); g.arc(0, 0, r * .68, Math.PI * 1.08, Math.PI * 1.42); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(r * .38, r * .42, r * .07, 0, 7); g.fill(); }
  function drawBalloon(it) { const r = it.r, sw = Math.sin(it.t / 50) * .06; g.rotate(sw);
    g.strokeStyle = kpick('#7a8a8c', '#4b5759'); g.lineWidth = 2 * U; g.beginPath(); g.moveTo(0, r * 1.25); g.bezierCurveTo(r * .3, r * 1.8, -r * .3, r * 2.2, r * .1, r * 2.8); g.stroke();
    g.fillStyle = shade(it.col, -.12); g.beginPath(); g.moveTo(-r * .14, r * 1.28); g.lineTo(r * .14, r * 1.28); g.lineTo(0, r * 1.12); g.fill();
    g.fillStyle = it.col; g.beginPath(); g.ellipse(0, 0, r * .9, r * 1.15, 0, 0, 7); g.fill(); if (!KFULL && it.col === '#d9eef0') { g.strokeStyle = '#b3dde2'; g.lineWidth = 2; g.stroke(); }
    g.fillStyle = 'rgba(255,255,255,.4)'; g.beginPath(); g.ellipse(-r * .35, -r * .45, r * .17, r * .32, -.4, 0, 7); g.fill(); }
  function drawFloat(it) { const r = it.r, rot = Math.sin(it.t / 60) * .15; g.rotate(rot);
    g.fillStyle = kpick('rgba(0,60,110,.22)', 'rgba(1,75,84,.22)'); g.beginPath(); g.ellipse(0, r * .25, r * 1.08, r * .5, 0, 0, 7); g.fill();
    const c = it.col === '#ffffff' ? '#017785' : it.col;   // (full palette has no white)
    if (it.style === 0 || it.style === 3) {   // ring float with stripes
      g.save(); g.scale(1, .62); g.beginPath(); g.arc(0, 0, r, 0, 7); g.arc(0, 0, r * .45, 0, 7, true); g.fillStyle = '#ffffff'; g.fill('evenodd');
      for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(0, 0, r, k * Math.PI / 2, k * Math.PI / 2 + Math.PI / 4); g.arc(0, 0, r * .45, k * Math.PI / 2 + Math.PI / 4, k * Math.PI / 2, true); g.closePath(); g.fillStyle = c; g.fill(); }
      g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(-r * .5, -r * .5, r * .25, r * .12, -.5, 0, 7); g.fill(); g.restore();
    } else if (it.style === 1) {   // beach ball
      g.beginPath(); g.arc(0, 0, r * .82, 0, 7); g.fillStyle = '#fff'; g.fill(); const cs = KFULL ? ['#ff4d4d', '#ffffff', '#2f8cff', '#ffd23f', '#3ecf6e', '#ffffff'] : [c, '#ffffff', '#4b5759', '#ffffff', '#80c6ce', '#ffffff'];
      for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, r * .82, k * Math.PI / 3 + it.t / 90, (k + 1) * Math.PI / 3 + it.t / 90); g.closePath(); g.fillStyle = cs[k]; g.fill(); }
      g.beginPath(); g.arc(0, 0, r * .16, 0, 7); g.fillStyle = '#fff'; g.fill(); g.fillStyle = 'rgba(255,255,255,.4)'; g.beginPath(); g.ellipse(-r * .32, -r * .38, r * .2, r * .12, -.6, 0, 7); g.fill();
    } else {   // star float
      g.save(); g.scale(1, .7); g.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * .5 : r; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } g.closePath(); g.fillStyle = c; g.fill(); g.strokeStyle = '#ffffff'; g.lineWidth = 4 * U; g.stroke(); g.restore();
      g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(-r * .2, -r * .3, r * .2, r * .08, -.4, 0, 7); g.fill();
    } }
  function popIt(it) { it.pop = 1; const size = it.r / (58 * U); S.pop(1.5 / Math.max(.6, size));
    if (it.kind === 'bubble') { FX.add(it.x, it.y, KFULL ? `hsl(${(it.hue || 0) % 360},95%,62%)` : '#ffffff', 14, .9); rings.push({ x: it.x, y: it.y, r: it.r * .6, t: 0 }); }
    else if (it.kind === 'balloon') { FX.add(it.x, it.y, it.col, 18, 1.3); S.noise(.08, .08, 1800); }
    else { FX.add(it.x, it.y, KFULL ? it.col : '#ffffff', 16, 1.1); rings.push({ x: it.x, y: it.y + it.r * .2, r: it.r * .8, t: 0, flat: 1 }); S.noise(.18, .06, 600, .03); }
  }
  let drag = null;
  CV.c.addEventListener('pointerdown', e => { e.preventDefault(); const p = CV.pt(e);
    let hit = null, hd = 1e9; for (const it of items) { if (it.pop) continue; const dy = it.kind === 'balloon' ? p.y - it.y : p.y - it.y, d = Math.hypot(p.x - it.x, dy * (it.kind === 'float' ? 1.4 : 1)); const rr = Math.max(it.r * 1.15, 40); if (d < rr && d < hd) { hd = d; hit = it; } }
    if (hit) { popIt(hit); return; }
    drag = { id: e.pointerId, x: p.x, y: p.y, n: 0 }; try { CV.c.setPointerCapture(e.pointerId); } catch (_) { }
    S.tone(300 + Math.random() * 80, .12, 'sine', .05); rings.push({ x: p.x, y: p.y, r: 10 * U, t: 0, flat: p.y > waterY() ? 1 : 0 }); });
  CV.c.addEventListener('pointermove', e => { if (!drag || e.pointerId !== drag.id) return; const p = CV.pt(e); if (Math.hypot(p.x - drag.x, p.y - drag.y) > 46 * U && items.length < 22) { drag.x = p.x; drag.y = p.y; const b = spawn(false, 'bubble', p.x, p.y, (16 + Math.random() * 22) * U); b.sc = .2; S.tone(900 + Math.random() * 400, .06, 'sine', .03); } });
  const up = e => { if (drag && e.pointerId === drag.id) drag = null; }; CV.c.addEventListener('pointerup', up); CV.c.addEventListener('pointercancel', up);
  size(); MODE = localStorage.getItem('rp:popplay:mode') || 'bubbles'; items = []; for (let i = 0; i < 5; i++) spawn(true); K.showStart(); kick();
  stage._popplay = { get items() { return items; }, get mode() { return MODE; }, canvas: CV.c };
  return { destroy() { alive = false; cancelAnimationFrame(raf); K.destroy(); } };
}

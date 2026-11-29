// Stack Rings: put the rings on the peg in any order (biggest to smallest gets a happy chime), then tap Topple and they wobble off.
// Endless, nothing to win (little2-20261108). Drag a ring onto the peg and it slides down. Drag the top ring off to take it back.

import { kidsBrand, kpick } from '../kidscolors.js';   // colour-20261108: 'full' (default) or 'brand' Relaxtay colours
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

const BRAND_RCOL = ['#014b54', '#017785', '#3fa9b5', '#80c6ce', '#b3dde2', '#ffffff', '#9aa6a8', '#4b5759'];
// colour-20261108 'full': classic rainbow rings, red biggest down to purple smallest
let KB, RB, RCOL7, RCOL5, RCOL, RSET2, PEGC;
function kcInit() {   // read the admin colour choice each time the toy opens
  KB = kidsBrand();
  RB = { red: '#ef3b36', orange: '#ff8a1f', yellow: '#ffd23f', green: '#38b84c', sky: '#2bb3ea', blue: '#2f6be4', purple: '#9b4fd6', pink: '#ff5fa8' };
  RCOL7 = kpick([RB.red, RB.orange, RB.yellow, RB.green, RB.sky, RB.blue, RB.purple], BRAND_RCOL);
  RCOL5 = kpick([RB.red, RB.orange, RB.yellow, RB.green, RB.purple], BRAND_RCOL);
  RCOL = kpick(RCOL7.concat([RB.pink]), BRAND_RCOL);
  RSET2 = kpick([[RB.red, RB.orange, RB.yellow, RB.pink], [RB.green, RB.sky, RB.blue, RB.purple]], [['#014b54', '#017785', '#3fa9b5', '#80c6ce'], ['#1b2224', '#4b5759', '#9aa6a8', '#d5dcdd']]);
  PEGC = kpick({ base: '#2f6be4', base2: '#5a8cf0', stripe: '#ff5fa8', pole: '#f2c58a', cap: ['#ff5fa8', '#2bb3ea'], bg: ['#e6f4ff', '#fff7e0'], mat: '#bfe8c6', sh: 'rgba(30,60,40,' },
    { base: '#4b5759', base2: '#4b5759', stripe: null, pole: '#9aa6a8', cap: ['#017785', '#014b54'], bg: ['#eef7f8', '#d9eef0'], mat: '#c9e6ea', sh: 'rgba(1,60,68,' });
}
export function mount(stage, ctx) {
  kcInit();
  let MODE = 'five', alive = true, raf = 0, rings = [], pegs = [], drag = null, wob = 0, last = performance.now(), happy = 0;
  const ic = n => { const C = n > 5 ? RCOL7 : RCOL5; return `<svg viewBox="0 0 120 120"><rect x="20" y="100" width="80" height="12" rx="6" fill="${PEGC.base}"/><rect x="56" y="18" width="8" height="84" rx="4" fill="${PEGC.pole}"/><circle cx="60" cy="16" r="9" fill="${PEGC.cap[0]}"/>${Array.from({ length: n }, (_, i) => { const w = 76 - i * (n > 5 ? 8 : 11), h = n > 5 ? 10 : 13; return `<rect x="${60 - w / 2}" y="${98 - (i + 1) * (h + 1)}" width="${w}" height="${h}" rx="${h / 2}" fill="${C[i]}" stroke="${C[i] === '#ffffff' ? '#b3dde2' : 'none'}"/>`; }).join('')}</svg>`; };
  const K = tkShell(stage, { id: 'stackrings', title: 'Stack Rings', modes: [{ id: 'five', label: '5 rings', icon: ic(5) }, { id: 'seven', label: '7 rings', icon: ic(7) }, { id: 'two', label: 'Two pegs', icon: KB ? `<svg viewBox="0 0 120 120"><rect x="8" y="100" width="104" height="12" rx="6" fill="#4b5759"/><rect x="31" y="34" width="7" height="68" rx="3.5" fill="#9aa6a8"/><rect x="82" y="34" width="7" height="68" rx="3.5" fill="#9aa6a8"/><circle cx="34.5" cy="32" r="8" fill="#017785"/><circle cx="85.5" cy="32" r="8" fill="#014b54"/><rect x="12" y="86" width="45" height="13" rx="6.5" fill="#014b54"/><rect x="17" y="72" width="35" height="13" rx="6.5" fill="#3fa9b5"/><rect x="63" y="86" width="45" height="13" rx="6.5" fill="#80c6ce"/></svg>`
      : `<svg viewBox="0 0 120 120"><rect x="8" y="100" width="104" height="12" rx="6" fill="${PEGC.base}"/><rect x="31" y="34" width="7" height="68" rx="3.5" fill="${PEGC.pole}"/><rect x="82" y="34" width="7" height="68" rx="3.5" fill="${PEGC.pole}"/><circle cx="34.5" cy="32" r="8" fill="${PEGC.cap[0]}"/><circle cx="85.5" cy="32" r="8" fill="${PEGC.cap[1]}"/><rect x="12" y="86" width="45" height="13" rx="6.5" fill="${RSET2[0][0]}"/><rect x="17" y="72" width="35" height="13" rx="6.5" fill="${RSET2[0][1]}"/><rect x="63" y="86" width="45" height="13" rx="6.5" fill="${RSET2[1][0]}"/><rect x="68" y="72" width="35" height="13" rx="6.5" fill="${RSET2[1][1]}"/></svg>` }],
    css: KB ? '' : `.tk-stackrings .tk-start{background:radial-gradient(circle at 12% 18%,#ffd23f 0 7px,transparent 8px),radial-gradient(circle at 86% 14%,#ff5fa8 0 9px,transparent 10px),radial-gradient(circle at 8% 78%,#38b84c 0 8px,transparent 9px),radial-gradient(circle at 92% 70%,#2bb3ea 0 7px,transparent 8px),radial-gradient(circle at 24% 92%,#ff8a1f 0 6px,transparent 7px),radial-gradient(circle at 76% 90%,#9b4fd6 0 8px,transparent 9px),radial-gradient(circle at 50% 6%,#ef3b36 0 6px,transparent 7px),linear-gradient(160deg,#fff7e0,#e6f4ff)}
.tk-stackrings .tk-start h3{color:#ef3b36;text-shadow:0 2px 0 #ffd23f}
.tk-stackrings .tk-mode:nth-child(1){border-color:#ff8a1f;color:#c24e08}.tk-stackrings .tk-mode:nth-child(2){border-color:#38b84c;color:#1f7d30}.tk-stackrings .tk-mode:nth-child(3){border-color:#9b4fd6;color:#7032a8}
.tk-stackrings .tk-b[aria-label=Topple]{background:#ff8a1f;border-color:#ff8a1f;color:#fff}`,
    onStart: m => { MODE = m; localStorage.setItem('rp:stackrings:mode', m); setup(); }, onResize: () => { size(); layout(true); } });
  const S = K.S, CV = tkCanvas(K.body), g = CV.g, FX = tkBursts();
  K.button(TKI.turn, 'Topple', topple);
  let W = 0, H = 0, U = 1, floorY = 0, baseY = 0;
  function size() { CV.size(); W = CV.W; H = CV.H; U = Math.min(W / 760, H / 820); floorY = H - 26 * U; }
  function ringW(i, n) { const max = (pegs.length > 1 ? 210 : 300) * U, min = (pegs.length > 1 ? 110 : 120) * U; return max - (max - min) * i / Math.max(1, n - 1); }
  function ringH() { const n = MODE === 'two' ? 4 : rings.length; return Math.min(56 * U, (H * .44) / (n + 1.4)); }
  function setup() {
    const n = MODE === 'seven' ? 7 : MODE === 'two' ? 8 : 5; pegs = MODE === 'two' ? [{ x: 0, stack: [] }, { x: 0, stack: [] }] : [{ x: 0, stack: [] }];
    rings = Array.from({ length: n }, (_, i) => ({ i, size: MODE === 'two' ? i % 4 : i, col: KB ? RCOL[i] : (n === 5 ? RCOL5 : RCOL7)[i], x: 0, y: 0, vx: 0, vy: 0, rot: 0, vr: 0, on: null, slot: 0, anim: null, wob: 0 }));
    if (MODE === 'two') rings.forEach((r, k) => { r.col = k < 4 ? RSET2[0][k] : RSET2[1][k - 4]; });
    const order = rings.slice().sort(() => Math.random() - .5); order.forEach((r, k) => { r.slot = k; }); layout(); order.forEach((r, k) => { r.x = r.hx; r.y = -60 - k * 40; r.anim = 'fall'; r.vy = 0; }); S.whoosh(); kick();
  }
  function wOf(r) { const n = MODE === 'two' ? 4 : rings.length; return ringW(r.size, n); }
  function layout(keep) {
    pegs.forEach((p, k) => { p.x = pegs.length > 1 ? W * (k ? .74 : .26) : W * .5; });
    const h = ringH(), n = rings.length, cols = Math.max(2, Math.floor((W - 20 * U) / (wOf(rings[0]) + 14 * U))), rows = Math.ceil(n / cols);
    floorY = H - 12 * U; baseY = Math.min(H * .66, floorY - rows * h * 1.25 - 54 * U);
    // floor spots for rings that are not on a peg: rows in front of the peg
    rings.forEach(r => { const k = r.slot, row = Math.floor(k / cols), c = k % cols, inRow = Math.min(cols, n - row * cols); r.hx = W / 2 + (c - (inRow - 1) / 2) * (W - 20 * U) / cols; r.hy = floorY - h * .6 - (rows - 1 - row) * h * 1.25; });
    if (keep) rings.forEach(r => { if (r.on) { r.x = r.on.x; r.y = stackY(r.on, r.on.stack.indexOf(r)); } else if (!r.anim) { r.x = r.hx; r.y = r.hy; } });
  }
  function stackY(p, k) { return baseY - ringH() * (k + .5) - 2 * U; }
  function pegTop() { return baseY - ringH() * ((MODE === 'two' ? 4 : rings.length) + .7) - 30 * U; }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }
  function loop(now) {
    raf = 0; if (!alive) return; const dt = Math.min(3, (now - last) / 16.67); last = now;
    for (const r of rings) {
      if (r === (drag && drag.r)) continue;
      if (r.anim === 'fall' || r.anim === 'fly') { r.vy += .9 * U * dt; r.x += r.vx * dt; r.y += r.vy * dt; r.rot += r.vr * dt; r.vx *= .992;
        const gy = r.hy; if (r.y > gy) { r.y = gy; if (Math.abs(r.vy) > 3 * U) { r.vy *= -.35; r.vr *= .5; if (r.vy < -2 * U) S.tone(180 + r.size * 30, .1, 'sine', .08); } else { r.vy = 0; r.anim = 'home'; } }
        if (r.x < wOf(r) / 2) { r.x = wOf(r) / 2; r.vx = Math.abs(r.vx) * .5; } if (r.x > W - wOf(r) / 2) { r.x = W - wOf(r) / 2; r.vx = -Math.abs(r.vx) * .5; } }
      else if (r.anim === 'home') { r.x += (r.hx - r.x) * .12 * dt; r.y += (r.hy - r.y) * .2 * dt; r.rot *= .85; if (Math.abs(r.hx - r.x) < .6 && Math.abs(r.rot) < .01) { r.x = r.hx; r.y = r.hy; r.rot = 0; r.anim = null; } }
      else if (r.anim === 'slide') { const ty = stackY(r.on, r.on.stack.indexOf(r)); r.x += (r.on.x - r.x) * .35 * dt; r.vy += 1.4 * U * dt; r.y += r.vy * dt; r.rot *= .7;
        if (r.y >= ty) { r.y = ty; if (r.vy > 4 * U) { r.vy *= -.25; S.snap(); } else { r.vy = 0; r.anim = null; r.x = r.on.x; checkHappy(r.on); } } }
      if (r.wob) r.wob = Math.max(0, r.wob - .03 * dt);
    }
    if (wob) { wob += dt; if (wob > 40) { wob = 0; fling(); } }
    if (happy) happy = Math.max(0, happy - .012 * dt);
    draw(now); raf = requestAnimationFrame(loop);
  }
  function draw(now) {
    g.setTransform(CV.dpr, 0, 0, CV.dpr, 0, 0); g.clearRect(0, 0, W, H);
    const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, PEGC.bg[0]); bg.addColorStop(1, PEGC.bg[1]); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const mat = baseY + 40 * U; g.fillStyle = PEGC.mat; g.fillRect(0, mat, W, H); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(0, mat, W, 3 * U); if (!KB) rugDots(mat);
    const sway = wob ? Math.sin(wob / 2.2) * Math.min(1, wob / 14) * .09 : 0;
    for (const p of pegs) {
      g.save(); g.translate(p.x, baseY); g.rotate(sway);
      const top = pegTop() - baseY, bw = (pegs.length > 1 ? 280 : 400) * U;
      g.fillStyle = PEGC.sh + '.18)'; g.beginPath(); g.ellipse(0, 34 * U, bw * .55, 10 * U, 0, 0, 7); g.fill();
      if (KB) g.fillStyle = PEGC.base; else { const bgr = g.createLinearGradient(-bw / 2, 0, bw / 2, 0); bgr.addColorStop(0, PEGC.base); bgr.addColorStop(1, PEGC.base2); g.fillStyle = bgr; } rr(-bw / 2, 0, bw, 32 * U, 16 * U); g.fill(); if (PEGC.stripe) { g.fillStyle = PEGC.stripe; rr(-bw / 2 + 6 * U, 23 * U, bw - 12 * U, 6 * U, 3 * U); g.fill(); } g.fillStyle = 'rgba(255,255,255,.18)'; rr(-bw / 2 + 12 * U, 5 * U, bw - 24 * U, 7 * U, 4 * U); g.fill();
      g.fillStyle = PEGC.pole; rr(-11 * U, top, 22 * U, -top + 4 * U, 11 * U); g.fill(); g.fillStyle = 'rgba(255,255,255,.35)'; rr(-6 * U, top + 8 * U, 5 * U, -top - 16 * U, 3 * U); g.fill();
      // the cap is a little face that smiles when the rings go biggest to smallest
      const cy = top - 14 * U, cr = 26 * U; g.fillStyle = PEGC.cap[pegs.indexOf(p) ? 1 : 0]; g.beginPath(); g.arc(0, cy, cr, 0, 7); g.fill();
      g.fillStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.arc(-8 * U, cy - 9 * U, 8 * U, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(-9 * U, cy - 2 * U, 3.6 * U, 0, 7); g.arc(9 * U, cy - 2 * U, 3.6 * U, 0, 7); g.fill();
      g.strokeStyle = '#fff'; g.lineWidth = 3.2 * U; g.lineCap = 'round'; g.beginPath(); const sm = p.happy ? 1 : .35; g.arc(0, cy + 4 * U, 10 * U, Math.PI * (.5 - .38 * sm), Math.PI * (.5 + .38 * sm)); g.stroke();
      for (const r of p.stack) if (r !== (drag && drag.r)) { g.save(); g.translate(-p.x, -baseY); drawRing(r, now); g.restore(); }
      g.restore();
    }
    for (const r of rings) if (!r.on && r !== (drag && drag.r)) drawRing(r, now);
    if (drag) drawRing(drag.r, now, true);
    FX.step(g);
  }
  function drawRing(r, now, lifted) {
    const w = wOf(r), h = ringH(), x = r.x, y = r.y, wb = r.wob ? Math.sin(now / 30) * r.wob * .12 : 0;
    g.save(); g.translate(x, y); g.rotate(r.rot + wb); if (lifted) g.scale(1.06, 1.06);
    if (!r.on && !lifted) { g.fillStyle = PEGC.sh + '.14)'; g.beginPath(); g.ellipse(0, h * .5, w * .5, h * .18, 0, 0, 7); g.fill(); }
    g.fillStyle = shade(r.col, -.22); rr(-w / 2, -h / 2 + 3 * U, w, h, h / 2); g.fill();
    g.fillStyle = r.col; rr(-w / 2, -h / 2, w, h - 2 * U, h / 2); g.fill(); if (r.col === '#ffffff' || r.col === '#d5dcdd') { g.strokeStyle = '#b3dde2'; g.lineWidth = 2; g.stroke(); }
    g.fillStyle = KB ? 'rgba(255,255,255,.28)' : 'rgba(255,255,255,.38)'; rr(-w / 2 + h * .4, -h / 2 + h * .16, w - h * .8, h * .22, h * .11); g.fill();
    g.restore();
  }
  function rr(x, y, w, h, r) { if (h < 0) { y += h; h = -h; } r = Math.min(r, h / 2, w / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function rugDots(mat) {   // little confetti dots on the play rug ('full' colours only, colour-20261108)
    const C = [RB.red, RB.yellow, RB.blue, RB.pink, RB.orange, RB.purple], step = 64 * U; g.globalAlpha = .3;
    for (let yy = mat + 22 * U, row = 0; yy < H; yy += step * .7, row++) for (let xx = (row % 2) * step / 2 + 18 * U, k = row; xx < W; xx += step, k++) { g.fillStyle = C[k % C.length]; g.beginPath(); g.arc(xx, yy, 5 * U, 0, 7); g.fill(); }
    g.globalAlpha = 1;
  }
  function checkHappy(p) {
    const s = p.stack, need = MODE === 'two' ? 4 : rings.length; const ok = s.length >= need && s.every((r, k) => k === 0 || wOf(r) <= wOf(s[k - 1]) + .5) && (MODE !== 'two' || new Set(s.map(r => r.col)).size === s.length);
    if (ok && !p.happy) { p.happy = true; S.chime(); if (KB) FX.add(p.x, pegTop() - 14 * U, '#80c6ce', 30, 1.3); else RCOL7.forEach(c => FX.add(p.x, pegTop() - 14 * U, c, 5, 1.3)); }
    else if (!ok) p.happy = false;
  }
  function topple() { if (wob || !pegs.some(p => p.stack.length)) { S.boing(); return; } wob = .01; S.tone(200, .5, 'sine', .1, 0, 1.6); kick(); }
  function fling() {
    S.thud(); const all = []; pegs.forEach(p => { p.stack.forEach((r, k) => all.push([r, p, k])); p.stack = []; p.happy = false; });
    let slot = 0; const used = new Set(rings.filter(r => !r.on).map(r => r.slot));
    all.forEach(([r, p, k]) => { r.on = null; r.anim = 'fly'; const dir = Math.random() < .5 ? -1 : 1; r.vx = dir * (3 + Math.random() * 5 + k * .6) * U; r.vy = -(6 + k * 1.4 + Math.random() * 4) * U; r.vr = dir * (.05 + Math.random() * .08);
      while (used.has(slot)) slot++; r.slot = slot; used.add(slot); });
    layout(); setTimeout(() => { if (alive) S.tone(240, .2, 'sine', .08); }, 400);
  }
  function hit(p) {
    for (const pg of pegs) { const top = pg.stack[pg.stack.length - 1]; if (top && Math.abs(p.x - pg.x) < wOf(top) / 2 + 16 * U && Math.abs(p.y - top.y) < ringH() * .8 + 10 * U) return top; }
    let best = null, bd = 1e9; for (const r of rings) { if (r.on) continue; const d = Math.abs(p.y - r.y); if (Math.abs(p.x - r.x) < wOf(r) / 2 + 12 * U && d < ringH() * .75 + 12 * U && d < bd) { bd = d; best = r; } } return best;
  }
  CV.c.addEventListener('pointerdown', e => { if (drag || wob) return; e.preventDefault(); const p = CV.pt(e); const r = hit(p);
    if (!r) { for (const pg of pegs) if (Math.abs(p.x - pg.x) < 40 * U && p.y < pegTop() + 10 * U && p.y > pegTop() - 60 * U) { topple(); return; } return; }
    try { CV.c.setPointerCapture(e.pointerId); } catch (_) { }
    if (r.on) { r.on.stack.pop(); r.on.happy = false; r.on = null; }
    drag = { r, id: e.pointerId, dx: r.x - p.x, dy: r.y - p.y, x0: p.x, y0: p.y, moved: false }; r.anim = null; r.rot = 0; S.tone(420 + r.size * 40, .08, 'sine', .08); });
  CV.c.addEventListener('pointermove', e => { if (!drag || e.pointerId !== drag.id) return; const p = CV.pt(e); if (Math.hypot(p.x - drag.x0, p.y - drag.y0) > 6) drag.moved = true; drag.r.x = p.x + drag.dx; drag.r.y = Math.min(floorY - ringH() / 2, p.y + drag.dy); });
  function up(e) {
    if (!drag || e.pointerId !== drag.id) return; const r = drag.r, moved = drag.moved; drag = null;
    let best = null, bd = 1e9; for (const pg of pegs) { const d = Math.abs(r.x - pg.x); if (d < bd) { bd = d; best = pg; } }
    const near = best && bd < Math.max(wOf(r) * .55, 70 * U) && r.y < baseY;
    if ((near && moved) || (!moved && best && pegs.length === 1)) { r.on = best; best.stack.push(r); r.anim = 'slide'; r.vy = 0; S.tone(600 + r.size * 50, .12, 'sine', .08); }
    else { r.anim = 'home'; r.wob = 1; S.boing(); }
    layout();
  }
  CV.c.addEventListener('pointerup', up); CV.c.addEventListener('pointercancel', up);
  size(); MODE = localStorage.getItem('rp:stackrings:mode') || 'five'; setup(); K.showStart(); kick();
  stage._stackrings = { get rings() { return rings; }, get pegs() { return pegs; }, get wob() { return wob; }, start: m => { MODE = m; setup(); }, topple };
  return { destroy() { alive = false; cancelAnimationFrame(raf); K.destroy(); } };
}

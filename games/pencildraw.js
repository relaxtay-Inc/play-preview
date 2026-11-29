// Pencil Draw: colour a picture or blank paper with coloured pencils. Fine strokes with paper grain that get darker as you go over them
// again or press harder (Apple Pencil). 36 pencils at the bottom, fine or medium tip, eraser, undo, start over, save. Pictures from
// Colour Me plus blank paper; every page keeps its drawing on this device (rp:pencildraw:p:<id>). No score. crayon-20261108.

import { kidsBrand, kpick } from '../kidscolors.js';
const CFG = { id: 'pencildraw', title: 'Pencil Draw', kind: 'pencil' };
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

const BLANK = { id: 'blank', blank: true, draw() { } };
const ALLP = [...PAGES, BLANK];
const CRES = 1200, KU = CRES / 1000, LK = RES / 1000;   // colour layer px per unit; region-label px per unit
function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
function makeGrain(kind) {   // paper tooth, fixed to the paper so going over a spot again fills it in
  const N = 256, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'), im = g.createImageData(N, N), d = im.data, r = rng(kind === 'pencil' ? 777 : 4242);
  if (kind === 'pencil') { for (let i = 0; i < N * N; i++) { const v = r(); d[i * 4 + 3] = v < .42 ? 150 + r() * 105 : v < .7 ? 60 * r() : 0; } }
  else { const h = new Float32Array(N * N); for (let i = 0; i < N * N; i++) h[i] = r();
    for (let p = 0; p < 2; p++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x; h[i] = (h[i] * 2 + h[y * N + (x + 1) % N] + h[((y + 1) % N) * N + x]) / 4; }
    for (let i = 0; i < N * N; i++) { const v = h[i]; d[i * 4 + 3] = v < .42 ? 235 : v < .5 ? 120 : 0; } }
  g.putImageData(im, 0, 0); return c;
}
function hexA(h, a) { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; }
function crayonSvg(col) { const d = shade(col, -.28), l = shade(col, .35), w = shade(col, -.12);
  return `<svg viewBox="0 0 44 150" aria-hidden="true"><path d="M13 32 L19 6 Q22 1 25 6 L31 32 Z" fill="${col}"/><path d="M19 6 Q22 1 25 6 L23 9 Q22 7 21 9 Z" fill="${d}"/><path d="M13 32 L22 6 L19 32 Z" fill="${l}" opacity=".45"/><rect x="7" y="30" width="30" height="124" rx="5" fill="${col}"/><rect x="7" y="48" width="30" height="96" fill="${w}"/><rect x="7" y="52" width="30" height="3" fill="${d}"/><rect x="7" y="137" width="30" height="3" fill="${d}"/><path d="M12 70 q5 -6 10 0 t10 0 M12 82 q5 -6 10 0 t10 0" stroke="${l}" stroke-width="2.4" fill="none" opacity=".8"/><rect x="11" y="32" width="5" height="122" rx="2.5" fill="#fff" opacity=".22"/></svg>`; }
function pencilSvg(col) { const d = shade(col, -.3), l = shade(col, .3);
  return `<svg viewBox="0 0 30 170" aria-hidden="true"><path d="M4 40 L15 3 L26 40 Z" fill="#f0d2a4"/><path d="M4 40 L15 3 L11 40 Z" fill="#dcb47e"/><path d="M11.3 15 L15 3 L18.7 15 Q15 17 11.3 15 Z" fill="${col}"/><path d="M4 40 q2.75 4 5.5 0 q2.75 4 5.5 0 q2.75 4 5.5 0 q2.75 4 5.5 0 V175 H4 Z" fill="${col}"/><rect x="4" y="43" width="7" height="132" fill="${l}" opacity=".55"/><rect x="19" y="43" width="7" height="132" fill="${d}" opacity=".55"/></svg>`; }
const FULL_C = ['#e53935', '#b71c1c', '#f4511e', '#fb8c00', '#ffb300', '#fdd835', '#fff176', '#c0ca33', '#7cb342', '#2e7d32', '#00897b', '#017785', '#26c6da', '#80c6ce', '#42a5f5', '#1e5bd8', '#283593', '#7e57c2', '#7b1fa2', '#d81b60', '#f06292', '#f8bbd0', '#f5cba7', '#e0ac69', '#c68642', '#8d5524', '#6d4c41', '#9e9e9e', '#212121', '#ffffff'];
const FULL_P = ['#ffeb3b', '#ffd54f', '#ffb300', '#ff9800', '#ff7043', '#f4511e', '#e53935', '#c62828', '#880e4f', '#d81b60', '#f06292', '#f8bbd0', '#ce93d8', '#8e24aa', '#5e35b1', '#3949ab', '#1e5bd8', '#42a5f5', '#81d4fa', '#26c6da', '#80c6ce', '#017785', '#00897b', '#2e7d32', '#43a047', '#9ccc65', '#d4e157', '#827717', '#f5cba7', '#e0ac69', '#c68642', '#8d5524', '#5d4037', '#9e9e9e', '#546e7a', '#212121'];
const BRAND_C = ['#017785', '#01606b', '#014b54', '#3fa9b5', '#80c6ce', '#b3dde2', '#d9eef0', '#ffffff', '#d5dcdd', '#9aa6a8', '#4b5759', '#1b2224'];
export function mount(stage, ctx) {
  const PEN = CFG.kind === 'pencil', GID = CFG.id, LS = 'rp:' + GID;
  const COLS = kpick(PEN ? FULL_P : FULL_C, BRAND_C), BRAND = kidsBrand();
  const SIZES = PEN ? [{ id: 'fine', w: 7, dot: 9, label: 'Fine tip' }, { id: 'med', w: 15, dot: 17, label: 'Medium tip' }] : [{ id: 'thin', w: 18, dot: 12, label: 'Thin crayon' }, { id: 'fat', w: 46, dot: 26, label: 'Fat crayon' }];
  let alive = true, page = null, strokes = [], base = null, baseC = null, baseIdx = 0, raf = 0, dirty = false;
  let col = COLS.includes(localStorage.getItem(LS + ':col')) ? localStorage.getItem(LS + ':col') : COLS[PEN ? 6 : 0];
  let sz = Math.min(SIZES.length - 1, Math.max(0, +(localStorage.getItem(LS + ':sz') || 1))), eraser = false;
  let inside = localStorage.getItem(LS + ':inside') !== '0';
  let mask = null, labels = null, regionCache = new Map();
  const css = `
  .tk-${GID} .tk-mode{width:132px;min-height:0;padding:8px;border-radius:24px;font-size:14px;gap:4px}
  .tk-${GID} .tk-mode img{width:112px;height:112px;border-radius:14px;background:#fff;display:block}
  .tk-${GID} .tk-modes{gap:12px;max-width:820px}
  .tk-${GID} .tk-start{touch-action:pan-y}
  .tk-${GID} .dr-wrap{position:absolute;inset:0;display:flex;flex-direction:column}
  .tk-${GID} .dr-cv{position:relative;flex:1;min-height:0}
  .tk-${GID} .dr-bot{background:#fff;border-top:1px solid #d9eef0}
  .tk-${GID} .dr-tools{display:flex;justify-content:center;gap:10px;padding:8px 8px 2px}
  .tk-${GID} .dr-t{width:58px;height:52px;border-radius:18px;border:3px solid #d9eef0;background:#fff;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;color:#014b54}
  .tk-${GID} .dr-t svg{width:30px;height:30px}
  .tk-${GID} .dr-t.on{border-color:#017785;background:#eef7f8;box-shadow:0 0 0 2px #017785 inset}
  .tk-${GID} .dr-t .dot{border-radius:50%;display:block;box-shadow:0 0 0 1.5px rgba(0,0,0,.15)}
  .tk-${GID} .dr-gap{width:10px}
  .tk-${GID} .dr-tray{position:relative;display:flex;gap:${PEN ? 4 : 6}px;overflow-x:auto;overflow-y:hidden;height:${PEN ? 112 : 104}px;padding:0 14px;touch-action:pan-x;-webkit-overflow-scrolling:touch;scrollbar-width:none;background:linear-gradient(#fff 0,#fff 62%,${PEN ? '#f3ead9' : '#e9f4f5'} 62%)}
  .tk-${GID} .dr-tray::-webkit-scrollbar{display:none}
  .tk-${GID} .dr-cr{flex:0 0 auto;width:${PEN ? 34 : 46}px;height:${PEN ? 150 : 140}px;padding:0;border:0;background:none;margin-top:${PEN ? 26 : 24}px;transition:transform .16s cubic-bezier(.3,1.6,.5,1);cursor:pointer;filter:drop-shadow(0 2px 2px rgba(0,0,0,.18))}
  .tk-${GID} .dr-cr svg{width:100%;height:100%;display:block}
  .tk-${GID} .dr-cr.on{transform:translateY(-22px)}
  .tk-${GID} .dr-cr.on::after{content:'';position:absolute}
  @media (max-width:480px){.tk-${GID} .tk-mode{width:98px;padding:6px;border-radius:18px}.tk-${GID} .tk-mode img{width:84px;height:84px}.tk-${GID} .tk-modes{gap:8px}.tk-${GID} .tk-start img:not([data-th]){width:96px}.tk-${GID} .tk-start h3{font-size:28px}.tk-${GID} .dr-t{width:52px;height:48px}.tk-${GID} .dr-tools{gap:7px}.tk-${GID} .dr-gap{width:4px}}
  `;
  const K = tkShell(stage, { id: GID, title: CFG.title, css, modes: ALLP.map(p => ({ id: p.id, label: p.blank ? 'Blank paper' : '', icon: `<img data-th="${p.id}" alt="">` })), onStart: openPage, onModes: () => { flushSave(); setTimeout(fillThumbs, 0); }, onResize: () => { size(); dirty = true; show(); } });
  const S = K.S, ROOT = K.root; ROOT.classList.add('tk-' + GID);
  K.body.innerHTML = `<div class="dr-wrap"><div class="dr-cv"></div><div class="dr-bot"><div class="dr-tools"></div><div class="dr-tray"></div></div></div>`;
  const cvBox = K.body.querySelector('.dr-cv'), toolsEl = K.body.querySelector('.dr-tools'), trayEl = K.body.querySelector('.dr-tray');
  const CV = tkCanvas(cvBox), g = CV.g, FX = tkBursts();
  const colC = document.createElement('canvas'); colC.width = colC.height = CRES; const cg = colC.getContext('2d');
  const lineC = document.createElement('canvas'), lg = lineC.getContext('2d');
  const tmp = document.createElement('canvas'); tmp.width = tmp.height = 360; const tg = tmp.getContext('2d');
  const maskC = document.createElement('canvas'); maskC.width = maskC.height = RES; const mg = maskC.getContext('2d');
  const grain = makeGrain(CFG.kind), gpat = tg.createPattern(grain, 'repeat');
  K.button(TKI.undo, 'Undo', () => { if (!strokes.length) { S.boing(); return; } strokes.pop(); rebuildTail(); persist(); dirty = true; show(); });
  K.button(TKI.trash, 'Start over', () => { if (!strokes.length && !base) return; S.whoosh(); strokes = []; base = null; fullRebuild(); persist(); dirty = true; show(); });
  K.button(TKI.save, 'Save the picture', savePic);
  // ---- tools: sizes, eraser, stay inside the lines
  const ERASE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3.5 15.5 13 6l6 6-7.5 7.5H7z" fill="#f8bbd0"/><path d="M8 11l6 6" /><path d="M11.5 19.5H20" stroke-linecap="round"/></svg>';
  const INSIDE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 3.5 20 10v10.5H4V10z"/><path d="M8.5 13.5c1.5-1 2.5 1 4 0s2.5 1 3-.2" stroke="#e53935" stroke-width="2.6" stroke-linecap="round"/></svg>';
  toolsEl.innerHTML = SIZES.map((s, i) => `<button class="dr-t" data-s="${i}" aria-label="${s.label}"><span class="dot" style="width:${s.dot}px;height:${s.dot}px"></span></button>`).join('') + `<span class="dr-gap"></span><button class="dr-t" data-k="erase" aria-label="Eraser">${ERASE}</button><button class="dr-t" data-k="inside" aria-label="Stay inside the lines">${INSIDE}</button>`;
  function syncTools() {
    toolsEl.querySelectorAll('[data-s]').forEach(b => { b.classList.toggle('on', !eraser && +b.dataset.s === sz); b.querySelector('.dot').style.background = eraser ? '#9aa6a8' : col; });
    toolsEl.querySelector('[data-k=erase]').classList.toggle('on', eraser); toolsEl.querySelector('[data-k=inside]').classList.toggle('on', inside);
    trayEl.querySelectorAll('.dr-cr').forEach(b => b.classList.toggle('on', !eraser && b.dataset.c === col));
  }
  toolsEl.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { S.click(); sz = +b.dataset.s; eraser = false; localStorage.setItem(LS + ':sz', sz); syncTools(); });
  toolsEl.querySelector('[data-k=erase]').onclick = () => { S.click(); eraser = !eraser; syncTools(); };
  toolsEl.querySelector('[data-k=inside]').onclick = () => { inside = !inside; S.tone(inside ? 880 : 520, .14, 'sine', .1); localStorage.setItem(LS + ':inside', inside ? '1' : '0'); K.flash(inside ? 'Stay inside the lines: on' : 'Stay inside the lines: off'); syncTools(); };
  trayEl.innerHTML = COLS.map(c => `<button class="dr-cr" data-c="${c}" aria-label="${PEN ? 'pencil' : 'crayon'}">${PEN ? pencilSvg(c) : crayonSvg(c)}</button>`).join('');
  trayEl.querySelectorAll('.dr-cr').forEach((b, i) => b.onclick = () => { col = b.dataset.c; eraser = false; localStorage.setItem(LS + ':col', col); S.tone(440 + (i % 12) * 45, .12, 'sine', .1); syncTools(); });
  syncTools();
  // ---- region masks (stay inside the lines)
  function prep(p) {
    regionCache = new Map(); labels = null; mask = null; if (p.blank) return;
    const L = document.createElement('canvas'); L.width = L.height = RES; const G = L.getContext('2d'); drawLines(G, p, RES / 1000);
    const d = G.getImageData(0, 0, RES, RES).data, N = RES * RES; mask = new Uint8Array(N); for (let i = 0; i < N; i++) mask[i] = d[i * 4 + 3] > 96 ? 1 : 0; L.width = L.height = 0;
    labels = new Int32Array(N); let nl = 0; const st = new Int32Array(N);
    for (let i = 0; i < N; i++) { if (mask[i] || labels[i]) continue; nl++; let sp = 0; st[sp++] = i; labels[i] = nl;
      while (sp) { const j = st[--sp], x = j % RES; if (x > 0 && !mask[j - 1] && !labels[j - 1]) { labels[j - 1] = nl; st[sp++] = j - 1; } if (x < RES - 1 && !mask[j + 1] && !labels[j + 1]) { labels[j + 1] = nl; st[sp++] = j + 1; }
        if (j >= RES && !mask[j - RES] && !labels[j - RES]) { labels[j - RES] = nl; st[sp++] = j - RES; } if (j + RES < N && !mask[j + RES] && !labels[j + RES]) { labels[j + RES] = nl; st[sp++] = j + RES; } } }
  }
  function regionAt(ux, uy) {   // label of the space under a point (nearest space when on a line)
    if (!labels) return 0; let x = Math.max(0, Math.min(RES - 1, Math.floor(ux * LK))), y = Math.max(0, Math.min(RES - 1, Math.floor(uy * LK))), i = y * RES + x;
    if (!mask[i]) return labels[i];
    for (let r = 1; r < 16; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= RES || yy >= RES) continue; const k = yy * RES + xx; if (!mask[k]) return labels[k]; }
    return 0;
  }
  function regionMask(L) {   // the space plus a few px under its lines, as alpha
    if (regionCache.has(L)) return regionCache.get(L);
    const N = RES * RES, m = new Uint8Array(N); for (let i = 0; i < N; i++) if (labels[i] === L) m[i] = 1;
    for (let pass = 2; pass < 7; pass++) for (let i = 0; i < N; i++) { if (m[i] || !mask[i]) continue; const x = i % RES;
      if ((x > 0 && m[i - 1] && m[i - 1] < pass) || (x < RES - 1 && m[i + 1] && m[i + 1] < pass) || (i >= RES && m[i - RES] && m[i - RES] < pass) || (i + RES < N && m[i + RES] && m[i + RES] < pass)) m[i] = pass; }
    const im = new ImageData(RES, RES), d = im.data; for (let i = 0; i < N; i++) if (m[i]) d[i * 4 + 3] = 255;
    if (regionCache.size > 6) regionCache.delete(regionCache.keys().next().value);
    regionCache.set(L, im); return im;
  }
  // ---- the stroke engine: soft stamps on a scratch canvas, paper tooth cut out, clipped to the space, then laid on the paper
  function strokeDrawer(st) {   // st: {c, w, e (eraser), k (region label or 0), s (seed), p:[x,y,pr,...]} in 1000-unit space
    const R = rng(st.s), er = !!st.e, region = st.k ? regionMask(st.k) : null; if (region) mg.putImageData(region, 0, 0);
    let carry = 0, last = null;
    const r0 = st.w / 2, spacing = er ? r0 * .3 : PEN ? Math.max(.6, r0 * .32) : r0 * .2;
    function stampAlpha(pr) { return er ? 1 : PEN ? .09 + .26 * pr : .28; }
    function seg(a, b) {
      const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy);
      if (len > 80) { const n = Math.ceil(len / 80); let p = a; for (let i = 1; i <= n; i++) { const q = [a[0] + dx * i / n, a[1] + dy * i / n, a[2] + (b[2] - a[2]) * i / n]; seg(p, q); p = q; } return; }
      const rMax = r0 * (PEN ? 1.25 : 1.15) + 2, bx = Math.floor((Math.min(a[0], b[0]) - rMax) * KU), by = Math.floor((Math.min(a[1], b[1]) - rMax) * KU);
      const bw = Math.ceil((Math.abs(dx) + rMax * 2) * KU) + 2, bh = Math.ceil((Math.abs(dy) + rMax * 2) * KU) + 2;
      if (bw > tmp.width || bh > tmp.height) { tmp.width = Math.max(tmp.width, bw); tmp.height = Math.max(tmp.height, bh); }
      tg.setTransform(1, 0, 0, 1, 0, 0); tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, bw, bh);
      tg.fillStyle = er ? '#ffffff' : st.c;
      let t = len ? carry / len : 1, drew = false;
      while (t <= 1) {
        const x = a[0] + dx * t, y = a[1] + dy * t, pr = a[2] + (b[2] - a[2]) * t;
        const rr = r0 * (PEN ? .75 + .5 * pr : 1) * (er ? 1 : 1 + (R() - .5) * (PEN ? .1 : .16));
        const jx = er ? 0 : (R() - .5) * r0 * (PEN ? .08 : .14), jy = er ? 0 : (R() - .5) * r0 * (PEN ? .08 : .14);
        tg.globalAlpha = stampAlpha(pr); tg.beginPath(); tg.arc((x + jx) * KU - bx, (y + jy) * KU - by, Math.max(.6, rr * KU), 0, 6.2832); tg.fill(); drew = true;
        if (!len) break; t += spacing / len;
      }
      carry = len ? (t - 1) * len : 0; tg.globalAlpha = 1;
      if (!drew) return;
      if (!er) { tg.globalCompositeOperation = 'destination-out'; tg.translate(-bx, -by); tg.fillStyle = gpat; tg.globalAlpha = PEN ? .55 : .8; tg.fillRect(bx, by, bw, bh); tg.setTransform(1, 0, 0, 1, 0, 0); tg.globalAlpha = 1; }
      if (region) { tg.globalCompositeOperation = 'destination-in'; tg.imageSmoothingEnabled = true; tg.drawImage(maskC, bx / KU * LK, by / KU * LK, bw / KU * LK, bh / KU * LK, 0, 0, bw, bh); }
      tg.globalCompositeOperation = 'source-over';
      cg.drawImage(tmp, 0, 0, bw, bh, bx, by, bw, bh);
    }
    return { add(pt) { if (!last) { seg(pt, pt); last = pt; return; } seg(last, pt); last = pt; } };
  }
  function drawStroke(st) { const D = strokeDrawer(st), p = st.p; for (let i = 0; i < p.length; i += 3) D.add([p[i] / 2, p[i + 1] / 2, p[i + 2] / 9]); }
  // ---- history: a base image (when old strokes were flattened), a checkpoint, and the strokes since
  function paintBase(G) { G.globalCompositeOperation = 'source-over'; G.fillStyle = '#fff'; G.fillRect(0, 0, CRES, CRES); if (base) G.drawImage(base, 0, 0, CRES, CRES); }
  function fullRebuild() { if (!baseC) { baseC = document.createElement('canvas'); baseC.width = baseC.height = CRES; } const bg = baseC.getContext('2d'); paintBase(cg); for (const s of strokes) drawStroke(s); bg.drawImage(colC, 0, 0); baseIdx = strokes.length; }
  function rebuildTail() { if (strokes.length < baseIdx || !baseC) { paintBase(cg); const keep = Math.max(0, strokes.length - 10); for (let i = 0; i < keep; i++) drawStroke(strokes[i]); baseC.getContext('2d').drawImage(colC, 0, 0); baseIdx = keep; for (let i = keep; i < strokes.length; i++) drawStroke(strokes[i]); return; }
    cg.globalCompositeOperation = 'source-over'; cg.drawImage(baseC, 0, 0); for (let i = baseIdx; i < strokes.length; i++) drawStroke(strokes[i]); }
  function advanceCheckpoint() { if (strokes.length - baseIdx <= 30) return; const bg = baseC.getContext('2d'), keep = colC; const tmpC = colC; // replay the oldest 15 of the tail onto the checkpoint
    const sc = document.createElement('canvas'); sc.width = sc.height = CRES; const sg = sc.getContext('2d'); sg.drawImage(colC, 0, 0);
    cg.drawImage(baseC, 0, 0); for (let i = baseIdx; i < baseIdx + 15; i++) drawStroke(strokes[i]); bg.drawImage(colC, 0, 0); baseIdx += 15; cg.drawImage(sc, 0, 0); sc.width = sc.height = 0; }
  let saveT = 0;
  function persist() { clearTimeout(saveT); saveT = setTimeout(flushSave, 400); }
  function flushSave() {
    if (!page) return; clearTimeout(saveT); saveT = 0;
    let data = { v: 1, b: base ? base.src || null : null, s: strokes }, js = JSON.stringify(data);
    if (js.length > 320000) { const c = document.createElement('canvas'); c.width = c.height = 800; c.getContext('2d').drawImage(colC, 0, 0, 800, 800); const url = c.toDataURL('image/jpeg', .86); c.width = c.height = 0;
      const im = new Image(); im.src = url; base = im; strokes = []; baseIdx = 0; if (baseC) baseC.getContext('2d').drawImage(colC, 0, 0); data = { v: 1, b: url, s: [] }; js = JSON.stringify(data); }
    try { localStorage.setItem(LS + ':p:' + page.id, js); } catch (e) { }
    try { const t = document.createElement('canvas'); t.width = t.height = 224; const G = t.getContext('2d'); G.drawImage(colC, 0, 0, 224, 224); if (!page.blank) { const L = document.createElement('canvas'); L.width = L.height = 224; drawLines(L.getContext('2d'), page, 224 / 1000); G.drawImage(L, 0, 0); L.width = L.height = 0; }
      localStorage.setItem(LS + ':t:' + page.id, t.toDataURL('image/jpeg', .8)); t.width = t.height = 0; } catch (e) { }
  }
  function drawLines(G, p, scale) { G.save(); G.setTransform(1, 0, 0, 1, 0, 0); G.clearRect(0, 0, G.canvas.width, G.canvas.height); G.scale(scale, scale); G.lineWidth = PEN ? 9 : 11; G.lineJoin = 'round'; G.lineCap = 'round'; G.strokeStyle = '#0d1517'; p.draw(A(G)); G.restore(); }
  let box = { x: 0, y: 0, s: 1 };
  function size() { CV.size(); const W = CV.W, H = CV.H, s = Math.max(40, Math.min(W - 16, H - 16)); box = { x: (W - s) / 2, y: (H - s) / 2, s }; if (page) { lineC.width = lineC.height = Math.round(s * CV.dpr); if (!page.blank) drawLines(lg, page, lineC.width / 1000); else lg.clearRect(0, 0, lineC.width, lineC.height); } }
  function show() {
    if (!page || !alive) return; const G = g; G.setTransform(CV.dpr, 0, 0, CV.dpr, 0, 0); G.clearRect(0, 0, CV.W, CV.H);
    G.fillStyle = 'rgba(1,60,68,.10)'; G.fillRect(box.x + 4, box.y + 6, box.s, box.s); G.imageSmoothingEnabled = true; G.imageSmoothingQuality = 'high'; G.drawImage(colC, box.x, box.y, box.s, box.s);
    if (!page.blank) G.drawImage(lineC, box.x, box.y, box.s, box.s); else { G.strokeStyle = '#d9eef0'; G.lineWidth = 1; G.strokeRect(box.x + .5, box.y + .5, box.s - 1, box.s - 1); }
    FX.step(G); dirty = false; if (FX.n) req();
  }
  function req() { if (!raf) raf = requestAnimationFrame(() => { raf = 0; show(); }); }
  function openPage(id) {
    flushSave(); page = ALLP.find(p => p.id === id) || ALLP[0]; localStorage.setItem(LS + ':last', page.id);
    let data = null; try { data = JSON.parse(localStorage.getItem(LS + ':p:' + page.id) || 'null'); } catch (e) { data = null; }
    strokes = data && Array.isArray(data.s) ? data.s.filter(s => s && Array.isArray(s.p)) : []; base = null;
    size(); prep(page); fullRebuild(); show();
    if (data && data.b) { const im = new Image(); im.onload = () => { if (!alive || !page || page.id !== id) return; base = im; fullRebuild(); show(); }; im.src = data.b; }
  }
  // ---- drawing with a finger, a pencil or a mouse (one at a time; extra fingers are ignored)
  let active = null, lastSound = 0;
  function toUnits(e) { const r = CV.c.getBoundingClientRect(); return [(e.clientX - r.left - box.x) / box.s * 1000, (e.clientY - r.top - box.y) / box.s * 1000]; }
  function prOf(e) { return e.pointerType === 'pen' && e.pressure > 0 ? Math.max(.08, Math.min(1, e.pressure)) : .5; }
  function addPt(e) {
    const [x, y] = toUnits(e), qx = Math.round(Math.max(-60, Math.min(1060, x)) * 2), qy = Math.round(Math.max(-60, Math.min(1060, y)) * 2), qp = Math.round(prOf(e) * 9);
    const p = active.st.p, n = p.length; if (n && Math.hypot(qx - p[n - 3], qy - p[n - 2]) < (PEN ? 1.6 : 3)) return false;
    p.push(qx, qy, qp); active.D.add([qx / 2, qy / 2, qp / 9]); return true;
  }
  CV.c.addEventListener('pointerdown', e => {
    if (!page) return; e.preventDefault(); if (active) return;
    const [x, y] = toUnits(e); if (x < -20 || y < -20 || x > 1020 || y > 1020) return;
    try { CV.c.setPointerCapture(e.pointerId); } catch (er) { }
    const k = !eraser && inside && labels ? regionAt(Math.max(0, Math.min(999, x)), Math.max(0, Math.min(999, y))) : 0;
    const st = { c: eraser ? '#ffffff' : col, w: eraser ? (PEN ? 26 : 50) : SIZES[sz].w, e: eraser ? 1 : 0, k, s: (Math.random() * 1e9) | 0, p: [] };
    active = { id: e.pointerId, st, D: strokeDrawer(st) }; addPt(e); req();
  });
  CV.c.addEventListener('pointermove', e => {
    if (!active || e.pointerId !== active.id) return; e.preventDefault();
    const list = e.getCoalescedEvents ? e.getCoalescedEvents() : null; let moved = false;
    for (const ev of (list && list.length ? list : [e])) moved = addPt(ev) || moved;
    if (moved) { req(); const now = performance.now(); if (now - lastSound > 90) { lastSound = now; S.noise(PEN ? .05 : .08, PEN ? .018 : .03, PEN ? 3400 : 1500); } }
  });
  function end(e) { if (!active || e.pointerId !== active.id) return; const st = active.st; active = null; if (st.p.length) { strokes.push(st); advanceCheckpoint(); persist(); } req(); }
  CV.c.addEventListener('pointerup', end); CV.c.addEventListener('pointercancel', end); CV.c.addEventListener('lostpointercapture', end);
  CV.c.addEventListener('touchstart', e => e.preventDefault(), { passive: false }); CV.c.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
  function composite(n) { const c = document.createElement('canvas'); c.width = c.height = n; const G = c.getContext('2d'); G.drawImage(colC, 0, 0, n, n); if (!page.blank) { const L = document.createElement('canvas'); L.width = L.height = n; drawLines(L.getContext('2d'), page, n / 1000); G.drawImage(L, 0, 0); L.width = L.height = 0; } return c; }
  function savePic() {
    if (!page) return; flushSave(); S.chime(); FX.add(box.x + box.s / 2, box.y + box.s / 2, BRAND ? '#80c6ce' : '#ffb300', 22, 1.2); req(); const c = composite(CRES), name = 'relaxtay-' + (PEN ? 'pencil' : 'crayon') + '-' + page.id + '.png';
    c.toBlob(async blob => { c.width = c.height = 0; if (!blob) return; const f = typeof File === 'function' ? new File([blob], name, { type: 'image/png' }) : null;
      try { if (f && navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: 'My picture' }); K.flash(TKI.saved + ' Saved'); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); K.flash(TKI.saved + ' Saved'); }, 'image/png');
  }
  function fillThumbs() {
    ROOT.querySelectorAll('[data-th]').forEach(im => { const id = im.dataset.th, p = ALLP.find(x => x.id === id); const t = localStorage.getItem(LS + ':t:' + id);
      if (t) { im.src = t; return; }
      const c = document.createElement('canvas'); c.width = c.height = 224; const G = c.getContext('2d'); G.fillStyle = '#fff'; G.fillRect(0, 0, 224, 224);
      if (p.blank) { G.strokeStyle = '#b3dde2'; G.lineWidth = 4; G.setLineDash([10, 8]); G.strokeRect(14, 14, 196, 196); G.setLineDash([]); G.save(); G.translate(112, 112); G.rotate(-.6); G.fillStyle = PEN ? '#f06292' : '#ffb300'; G.fillRect(-60, -9, 100, 18); G.fillStyle = '#f0d2a4'; G.beginPath(); G.moveTo(40, -9); G.lineTo(66, 0); G.lineTo(40, 9); G.fill(); G.restore(); }
      else { const L = document.createElement('canvas'); L.width = L.height = 224; drawLines(L.getContext('2d'), p, 224 / 1000); G.drawImage(L, 0, 0); L.width = L.height = 0; }
      im.src = c.toDataURL('image/png'); c.width = c.height = 0; });
  }
  const _show = K.showStart; K.showStart = () => { _show(); fillThumbs(); };
  const onVis = () => { if (document.hidden) flushSave(); }; document.addEventListener('visibilitychange', onVis);
  size(); K.showStart();
  stage['_' + GID] = { get page() { return page && page.id; }, get strokes() { return strokes; }, PAGES: ALLP.map(p => p.id), COLS, open: openPage, box: () => box, get col() { return col; }, get inside() { return inside; }, get eraser() { return eraser; }, colC, flush: flushSave, regionAt };
  return { destroy() { alive = false; flushSave(); cancelAnimationFrame(raf); document.removeEventListener('visibilitychange', onVis); K.destroy(); colC.width = colC.height = lineC.width = lineC.height = tmp.width = tmp.height = maskC.width = maskC.height = 0; if (baseC) baseC.width = baseC.height = 0; } };
}

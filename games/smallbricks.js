import { kidsBrand } from '../kidscolors.js';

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

// ===================== 3D brick engine (bricks2-20261108): hand-written WebGL, no libraries =====================
// world: X = stud x, Z = stud y (depth), Y = up. One stud pitch = 1. Heights in "units" (ZU world each).
const BM = {
  persp(fov, asp, n, f) { const t = 1 / Math.tan(fov / 2), m = new Float32Array(16); m[0] = t / asp; m[5] = t; m[10] = (f + n) / (n - f); m[11] = -1; m[14] = 2 * f * n / (n - f); return m; },
  ortho(l, r, b, t, n, f) { const m = new Float32Array(16); m[0] = 2 / (r - l); m[5] = 2 / (t - b); m[10] = -2 / (f - n); m[12] = -(r + l) / (r - l); m[13] = -(t + b) / (t - b); m[14] = -(f + n) / (f - n); m[15] = 1; return m; },
  look(e, t, u = [0, 1, 0]) {
    let zx = e[0] - t[0], zy = e[1] - t[1], zz = e[2] - t[2]; let l = Math.hypot(zx, zy, zz); zx /= l; zy /= l; zz /= l;
    let xx = u[1] * zz - u[2] * zy, xy = u[2] * zx - u[0] * zz, xz = u[0] * zy - u[1] * zx; l = Math.hypot(xx, xy, xz) || 1; xx /= l; xy /= l; xz /= l;
    const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
    const m = new Float32Array(16); m[0] = xx; m[1] = yx; m[2] = zx; m[4] = xy; m[5] = yy; m[6] = zy; m[8] = xz; m[9] = yz; m[10] = zz;
    m[12] = -(xx * e[0] + xy * e[1] + xz * e[2]); m[13] = -(yx * e[0] + yy * e[1] + yz * e[2]); m[14] = -(zx * e[0] + zy * e[1] + zz * e[2]); m[15] = 1; return m;
  },
  mul(a, b) { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; },
  inv(m) {
    const a = m, o = new Float32Array(16);
    const b00 = a[0] * a[5] - a[1] * a[4], b01 = a[0] * a[6] - a[2] * a[4], b02 = a[0] * a[7] - a[3] * a[4], b03 = a[1] * a[6] - a[2] * a[5], b04 = a[1] * a[7] - a[3] * a[5], b05 = a[2] * a[7] - a[3] * a[6];
    const b06 = a[8] * a[13] - a[9] * a[12], b07 = a[8] * a[14] - a[10] * a[12], b08 = a[8] * a[15] - a[11] * a[12], b09 = a[9] * a[14] - a[10] * a[13], b10 = a[9] * a[15] - a[11] * a[13], b11 = a[10] * a[15] - a[11] * a[14];
    let d = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06; if (!d) return o; d = 1 / d;
    o[0] = (a[5] * b11 - a[6] * b10 + a[7] * b09) * d; o[1] = (a[2] * b10 - a[1] * b11 - a[3] * b09) * d; o[2] = (a[13] * b05 - a[14] * b04 + a[15] * b03) * d; o[3] = (a[10] * b04 - a[9] * b05 - a[11] * b03) * d;
    o[4] = (a[6] * b08 - a[4] * b11 - a[7] * b07) * d; o[5] = (a[0] * b11 - a[2] * b08 + a[3] * b07) * d; o[6] = (a[14] * b02 - a[12] * b05 - a[15] * b01) * d; o[7] = (a[8] * b05 - a[10] * b02 + a[11] * b01) * d;
    o[8] = (a[4] * b10 - a[5] * b08 + a[7] * b06) * d; o[9] = (a[1] * b08 - a[0] * b10 - a[3] * b06) * d; o[10] = (a[12] * b04 - a[13] * b02 + a[15] * b00) * d; o[11] = (a[9] * b02 - a[8] * b04 - a[11] * b00) * d;
    o[12] = (a[5] * b07 - a[4] * b09 - a[6] * b06) * d; o[13] = (a[0] * b09 - a[1] * b07 + a[2] * b06) * d; o[14] = (a[13] * b01 - a[12] * b03 - a[14] * b00) * d; o[15] = (a[8] * b03 - a[9] * b01 + a[10] * b00) * d; return o;
  },
  xf(m, p) { const x = p[0], y = p[1], z = p[2]; const w = m[3] * x + m[7] * y + m[11] * z + m[15]; return [(m[0] * x + m[4] * y + m[8] * z + m[12]) / w, (m[1] * x + m[5] * y + m[9] * z + m[13]) / w, (m[2] * x + m[6] * y + m[10] * z + m[14]) / w]; },
};
const hex3 = h => { const n = parseInt(h.slice(1, 7), 16); return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };

// ---------- mesh builder: local piece coords X in [0,w], Z in [0,d], Y up (world units). Colour per vertex: [r,g,b,mode]
// mode 0 = piece colour times rgb, 1 = fixed rgb, 2 = glass (drawn see-through), 3 = decal texture over the piece colour
function MeshB() {
  const V = [], I = [], G = []; let n = 0, glass = false, T = null;   // T = 3x4 affine [a b c tx; d e f ty; g h i tz]
  const PC = [1, 1, 1, 0];
  const tp = p => T ? [T[0] * p[0] + T[1] * p[1] + T[2] * p[2] + T[3], T[4] * p[0] + T[5] * p[1] + T[6] * p[2] + T[7], T[8] * p[0] + T[9] * p[1] + T[10] * p[2] + T[11]] : p;
  const tn = q => { if (!T) return q; const x = T[0] * q[0] + T[1] * q[1] + T[2] * q[2], y = T[4] * q[0] + T[5] * q[1] + T[6] * q[2], z = T[8] * q[0] + T[9] * q[1] + T[10] * q[2]; const l = Math.hypot(x, y, z) || 1; return [x / l, y / l, z / l]; };
  const col = c => !c ? PC : typeof c === 'string' ? [...hex3(c), 1] : c.length === 1 ? [c[0], c[0], c[0], 0] : c;
  function vert(p, q, c, uv) { p = tp(p); q = tn(q); V.push(p[0], p[1], p[2], q[0], q[1], q[2], c[0], c[1], c[2], c[3], uv ? uv[0] : 0, uv ? uv[1] : 0); return n++; }
  function tri(a, b, c) { (glass ? G : I).push(a, b, c); }
  function quad(p0, p1, p2, p3, q, c, uv) { c = col(c); const a = vert(p0, q, c, uv && uv[0]), b = vert(p1, q, c, uv && uv[1]), d = vert(p2, q, c, uv && uv[2]), e = vert(p3, q, c, uv && uv[3]); tri(a, b, d); tri(a, d, e); }
  function poly(pts, q, c) { c = col(c); const ix = pts.map(p => vert(p, q, c)); for (let i = 1; i < ix.length - 1; i++) tri(ix[0], ix[i], ix[i + 1]); }
  const B = {
    get n() { return n; },
    glass(on) { glass = on; },
    // affine transform for the next primitives (null resets). rot about Y by deg, then translate
    at(tx, ty, tz, ry = 0, rx = 0, s = 1, rz = 0) {
      const cy = Math.cos(ry * Math.PI / 180), sy = Math.sin(ry * Math.PI / 180), cx = Math.cos(rx * Math.PI / 180), sx = Math.sin(rx * Math.PI / 180), cz = Math.cos(rz * Math.PI / 180), sz = Math.sin(rz * Math.PI / 180);
      // R = Ry * Rx * Rz
      const Rz = [cz, -sz, 0, sz, cz, 0, 0, 0, 1], Rx = [1, 0, 0, 0, cx, -sx, 0, sx, cx], Ry = [cy, 0, sy, 0, 1, 0, -sy, 0, cy];
      const m3 = (a, b) => { const o = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) o.push(a[r * 3] * b[c] + a[r * 3 + 1] * b[3 + c] + a[r * 3 + 2] * b[6 + c]); return o; };
      const R = m3(m3(Ry, Rx), Rz);
      T = [R[0] * s, R[1] * s, R[2] * s, tx, R[3] * s, R[4] * s, R[5] * s, ty, R[6] * s, R[7] * s, R[8] * s, tz];
    },
    reset() { T = null; },
    quad, poly,
    box(x0, y0, z0, x1, y1, z1, c, skip = '') {
      if (!skip.includes('t')) quad([x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [0, 1, 0], c);
      if (!skip.includes('b')) quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0], c);
      if (!skip.includes('f')) quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1], c);
      if (!skip.includes('k')) quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, -1], c);
      if (!skip.includes('r')) quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [1, 0, 0], c);
      if (!skip.includes('l')) quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0], c);
    },
    // vertical cylinder / cone, smooth sides
    cyl(cx, cz, y0, y1, r0, r1, seg, c, caps = 'tb', c2) {
      const cc = col(c), ct = c2 ? col(c2) : cc, slope = (r0 - r1) / Math.max(1e-6, y1 - y0); const ring = [];
      for (let i = 0; i <= seg; i++) { const a = i / seg * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a); const nl = Math.hypot(1, slope); const q = [ca / nl, slope / nl, sa / nl];
        ring.push([vert([cx + ca * r0, y0, cz + sa * r0], q, cc), vert([cx + ca * r1, y1, cz + sa * r1], q, cc)]); }
      for (let i = 0; i < seg; i++) { tri(ring[i][0], ring[i + 1][0], ring[i + 1][1]); tri(ring[i][0], ring[i + 1][1], ring[i][1]); }
      if (caps.includes('t') && r1 > 0) { const m = vert([cx, y1, cz], [0, 1, 0], ct); const rr = []; for (let i = 0; i <= seg; i++) { const a = i / seg * Math.PI * 2; rr.push(vert([cx + Math.cos(a) * r1, y1, cz + Math.sin(a) * r1], [0, 1, 0], ct)); } for (let i = 0; i < seg; i++) tri(m, rr[i], rr[i + 1]); }
      if (caps.includes('b') && r0 > 0) { const m = vert([cx, y0, cz], [0, -1, 0], cc); const rr = []; for (let i = 0; i <= seg; i++) { const a = i / seg * Math.PI * 2; rr.push(vert([cx + Math.cos(a) * r0, y0, cz + Math.sin(a) * r0], [0, -1, 0], cc)); } for (let i = 0; i < seg; i++) tri(m, rr[i + 1], rr[i]); }
    },
    sphere(cx, cy, cz, rx, ry, rz, seg, c, half = false) {
      c = col(c); const st = half ? Math.ceil(seg / 4) : Math.ceil(seg / 2), rows = [];
      for (let j = 0; j <= st; j++) { const v = half ? j / st * Math.PI / 2 : j / st * Math.PI, row = []; for (let i = 0; i <= seg; i++) { const u = i / seg * Math.PI * 2; const nx = Math.sin(v) * Math.cos(u), ny = Math.cos(v), nz = Math.sin(v) * Math.sin(u);
        const q = [nx / rx, ny / ry, nz / rz], l = Math.hypot(...q); row.push(vert([cx + nx * rx, cy + ny * ry, cz + nz * rz], [q[0] / l, q[1] / l, q[2] / l], c)); } rows.push(row); }
      for (let j = 0; j < st; j++) for (let i = 0; i < seg; i++) { tri(rows[j][i], rows[j + 1][i], rows[j + 1][i + 1]); tri(rows[j][i], rows[j + 1][i + 1], rows[j][i + 1]); }
    },
    // extrude a convex polygon given in the (Z,Y) plane along X from x0 to x1
    prismX(x0, x1, pts, c, caps = true) {
      const mz = pts.reduce((s, p) => s + p[0], 0) / pts.length, my = pts.reduce((s, p) => s + p[1], 0) / pts.length;
      for (let i = 0; i < pts.length; i++) { const [z0, y0] = pts[i], [z1, y1] = pts[(i + 1) % pts.length]; let nz = (y1 - y0), ny = -(z1 - z0); const l = Math.hypot(nz, ny) || 1; nz /= l; ny /= l; if (nz * ((z0 + z1) / 2 - mz) + ny * ((y0 + y1) / 2 - my) < 0) { nz = -nz; ny = -ny; }
        quad([x0, y0, z0], [x0, y1, z1], [x1, y1, z1], [x1, y0, z0], [0, ny, nz], c); }
      if (caps) { poly(pts.map(([z, y]) => [x1, y, z]), [1, 0, 0], c); poly(pts.map(([z, y]) => [x0, y, z]).reverse(), [-1, 0, 0], c); }
    },
    // extrude a convex polygon in the (X,Y) plane along Z
    prismZ(z0, z1, pts, c, caps = true) {
      const mx = pts.reduce((s, p) => s + p[0], 0) / pts.length, my = pts.reduce((s, p) => s + p[1], 0) / pts.length;
      for (let i = 0; i < pts.length; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[(i + 1) % pts.length]; let nx = (y1 - y0), ny = -(x1 - x0); const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l; if (nx * ((x0 + x1) / 2 - mx) + ny * ((y0 + y1) / 2 - my) < 0) { nx = -nx; ny = -ny; }
        quad([x0, y0, z1], [x1, y1, z1], [x1, y1, z0], [x0, y0, z0], [nx, ny, 0], c); }
      if (caps) { poly(pts.map(([x, y]) => [x, y, z1]), [0, 0, 1], c); poly(pts.map(([x, y]) => [x, y, z0]).reverse(), [0, 0, -1], c); }
    },
    // extrude a convex polygon in the (X,Z) plane upward from y0 to y1
    prismY(y0, y1, pts, c, caps = 'tb') {
      const mx = pts.reduce((s, p) => s + p[0], 0) / pts.length, mz = pts.reduce((s, p) => s + p[1], 0) / pts.length;
      for (let i = 0; i < pts.length; i++) { const [x0, z0] = pts[i], [x1, z1] = pts[(i + 1) % pts.length]; let nx = (z1 - z0), nz = -(x1 - x0); const l = Math.hypot(nx, nz) || 1; nx /= l; nz /= l; if (nx * ((x0 + x1) / 2 - mx) + nz * ((z0 + z1) / 2 - mz) < 0) { nx = -nx; nz = -nz; }
        quad([x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0], [nx, 0, nz], c); }
      if (caps.includes('t')) poly(pts.map(([x, z]) => [x, y1, z]), [0, 1, 0], c);
      if (caps.includes('b')) poly(pts.map(([x, z]) => [x, y0, z]).reverse(), [0, -1, 0], c);
    },
    data() { return { v: new Float32Array(V), i: I.length + G.length > 65000 || n > 65000 ? new Uint32Array(I.concat(G)) : new Uint16Array(I.concat(G)), n: I.length, g: G.length, verts: n }; },
  };
  return B;
}

// ---------- WebGL renderer ----------
function GLR(canvas) {
  const gl = canvas.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: false, preserveDrawingBuffer: false }) || canvas.getContext('experimental-webgl');
  if (!gl) return null;
  const U32 = gl.getExtension('OES_element_index_uint');
  const vs = `attribute vec3 aP;attribute vec3 aN;attribute vec4 aC;attribute vec2 aT;uniform mat4 uVP;uniform mat4 uM;varying vec3 vN;varying vec4 vC;varying vec2 vT;varying vec3 vW;
  void main(){vec4 w=uM*vec4(aP,1.);vW=w.xyz;vN=mat3(uM)*aN;vC=aC;vT=aT;gl_Position=uVP*w;}`;
  const fs = `precision mediump float;uniform vec3 uCol;uniform float uA;uniform float uGlow;uniform vec3 uEye;uniform sampler2D uTex;uniform float uGlass;varying vec3 vN;varying vec4 vC;varying vec2 vT;varying vec3 vW;
  void main(){vec3 base;float a=uA;float m=vC.a;
   if(m<.5)base=uCol*vC.rgb;else if(m<1.5)base=vC.rgb;else if(m<2.5){base=vec3(.74,.89,.98);a*=.45;}else{vec4 t=texture2D(uTex,vT);base=mix(uCol*vC.rgb,t.rgb,t.a);}
   vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;vec3 L=normalize(vec3(.38,.86,.34));vec3 V=normalize(uEye-vW);
   float d=max(dot(n,L),0.);float hemi=.5+.5*n.y;vec3 c=base*(.36+.2*hemi+.52*d);
   vec3 H=normalize(L+V);c+=vec3(pow(max(dot(n,H),0.),30.)*(m>1.5&&m<2.5?.6:.22));
   float rim=1.-max(dot(n,V),0.);c+=base*rim*rim*.12;
   c=mix(c,vec3(1.),uGlow);gl_FragColor=vec4(c,a);}`;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(o)); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); gl.useProgram(pr);
  const A = {}, Un = {}; ['aP', 'aN', 'aC', 'aT'].forEach(k => A[k] = gl.getAttribLocation(pr, k)); ['uVP', 'uM', 'uCol', 'uA', 'uGlow', 'uEye', 'uTex'].forEach(k => Un[k] = gl.getUniformLocation(pr, k));
  Object.values(A).forEach(l => l >= 0 && gl.enableVertexAttribArray(l));
  gl.enable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  // decal atlas: 4 x 2 cells of 128x64
  const tex = gl.createTexture(); const tc = document.createElement('canvas'); tc.width = 512; tc.height = 128;
  function atlas(words) {
    const g = tc.getContext('2d'); g.clearRect(0, 0, 512, 128);
    words.forEach((w, i) => { const x = (i % 4) * 128, y = Math.floor(i / 4) * 64; g.fillStyle = w.bg || '#ffffff'; g.fillRect(x + 2, y + 2, 124, 60); g.fillStyle = w.fg || '#017785'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = (w.font || '700 30px Manrope, sans-serif'); g.fillText(w.t, x + 64, y + 34, 116); if (w.dot) { g.beginPath(); g.arc(x + 64, y + 12, 5, 0, 7); g.fill(); } });
    gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, tc);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  function upload(d) {
    const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, d.v, gl.STATIC_DRAW);
    const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, d.i, gl.STATIC_DRAW);
    return { vb, ib, n: d.n, g: d.g, u32: d.i instanceof Uint32Array, tris: (d.n + d.g) / 3 };
  }
  function free(m) { if (m) { gl.deleteBuffer(m.vb); gl.deleteBuffer(m.ib); } }
  let cur = null;
  function bind(m) { if (cur === m) return; cur = m; gl.bindBuffer(gl.ARRAY_BUFFER, m.vb); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.ib);
    gl.vertexAttribPointer(A.aP, 3, gl.FLOAT, false, 48, 0); gl.vertexAttribPointer(A.aN, 3, gl.FLOAT, false, 48, 12); gl.vertexAttribPointer(A.aC, 4, gl.FLOAT, false, 48, 24); if (A.aT >= 0) gl.vertexAttribPointer(A.aT, 2, gl.FLOAT, false, 48, 40); }
  function drawMesh(m, M, col, a = 1, glow = 0, part = 0) {   // part 0 = opaque indices, 1 = glass indices
    const cnt = part ? m.g : m.n; if (!cnt) return; bind(m);
    gl.uniformMatrix4fv(Un.uM, false, M); gl.uniform3fv(Un.uCol, col); gl.uniform1f(Un.uA, a); gl.uniform1f(Un.uGlow, glow);
    gl.drawElements(gl.TRIANGLES, cnt, m.u32 ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT, part ? m.n * (m.u32 ? 4 : 2) : 0);
  }
  function frame(w, h, VP, eye, clear) { gl.viewport(0, 0, w, h); if (clear) { gl.clearColor(clear[0], clear[1], clear[2], clear[3]); } gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniformMatrix4fv(Un.uVP, false, VP); gl.uniform3fv(Un.uEye, eye); gl.uniform1i(Un.uTex, 0); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); cur = null; }
  function opaque() { gl.disable(gl.BLEND); gl.depthMask(true); }
  function trans() { gl.enable(gl.BLEND); gl.depthMask(false); }
  // offscreen target for icons and thumbnails
  let fb = null, fbW = 0, fbH = 0, rb = null, ct = null;
  function target(w, h) {
    if (!fb) { fb = gl.createFramebuffer(); ct = gl.createTexture(); rb = gl.createRenderbuffer(); }
    if (w !== fbW || h !== fbH) { fbW = w; fbH = h; gl.bindTexture(gl.TEXTURE_2D, ct); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.bindRenderbuffer(gl.RENDERBUFFER, rb); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, w, h); gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, ct, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rb); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  }
  function screen() { gl.bindFramebuffer(gl.FRAMEBUFFER, null); }
  const px = { buf: null };
  function readTo(c2, w, h) {   // copy the offscreen target into a 2D canvas (flipped)
    if (!px.buf || px.buf.length !== w * h * 4) px.buf = new Uint8Array(w * h * 4);
    gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px.buf); const g = c2.getContext('2d'); const id = g.createImageData(w, h), row = w * 4;
    for (let y = 0; y < h; y++) id.data.set(px.buf.subarray((h - 1 - y) * row, (h - y) * row), y * row);
    g.putImageData(id, 0, 0);
  }
  return { gl, upload, free, drawMesh, frame, opaque, trans, target, screen, readTo, atlas, lost: () => gl.isContextLost() };
}
// model matrix: brick at stud (x,y), height z units, rotation r (0..3), piece local size w x d
function brickM(x, y, zw, r, w, d) {
  const W = r & 1 ? d : w, D = r & 1 ? w : d, a = (r & 3) * Math.PI / 2, c = Math.round(Math.cos(a)), s = Math.round(Math.sin(a));
  // M = T(x+W/2, zw, y+D/2) * Ry(a) * T(-w/2, 0, -d/2)
  const tx = x + W / 2 + (-w / 2) * c + (-d / 2) * s, tz = y + D / 2 + (w / 2) * s + (-d / 2) * c;
  const m = new Float32Array(16); m[0] = c; m[2] = -s; m[5] = 1; m[8] = s; m[10] = c; m[12] = tx; m[13] = zw; m[14] = tz; m[15] = 1; return m;
}

// ---------- piece library ----------
const FIX = { skin: [0.95, 0.79, 0.62, 1], hair: [0.36, 0.23, 0.13, 1], tyre: [0.15, 0.16, 0.17, 1], hub: [0.80, 0.82, 0.84, 1], wood: [0.55, 0.36, 0.2, 1], leaf: [0.2, 0.62, 0.28, 1], dleaf: [0.12, 0.45, 0.22, 1], gold: [0.93, 0.72, 0.2, 1], water: [0.24, 0.7, 0.92, 1],
  ink: [0.1, 0.11, 0.12, 1], white: [1, 1, 1, 1], red: [0.88, 0.16, 0.18, 1], sand: [0.93, 0.84, 0.62, 1], orange: [1, 0.55, 0.12, 1], yellow: [1, 0.85, 0.2, 1], dark: [0.8], dk: [0.68], lt: [1.12], grey: [0.62, 0.66, 0.68, 1], pink: [1, 0.62, 0.75, 1] };
function makeLib(K) {   // K: { ZU, sr (stud radius), sh (stud height), seg, big }
  const ZU = K.ZU, SEG = K.seg || 14, E = .018;
  const lib = {}, order = [];
  const stud = (m, cx, cz, y, col) => { m.cyl(cx, cz, y - .01, y + K.sh, K.sr, K.sr, SEG, col, 't'); if (K.big) m.cyl(cx, cz, y + K.sh + .002, y + K.sh + .003, K.sr * .62, K.sr * .62, SEG, col === undefined || col === null ? FIX.dk : col, 't'); else m.cyl(cx, cz, y + K.sh + .001, y + K.sh + .002, K.sr * .55, K.sr * .55, 10, [1.05], 't'); };
  const studs = (m, w, d, y, x0 = 0, z0 = 0, col) => { for (let i = 0; i < w; i++) for (let j = 0; j < d; j++) stud(m, x0 + i + .5, z0 + j + .5, y, col); };
  const body = (m, x0, y0, z0, x1, y1, z1, c) => m.box(x0 + E, y0, z0 + E, x1 - E, y1, z1 - E, c);
  const ASYM = /^(sl|is|cv|dr|gar|fig|kid|chef|capf|fire|dog|cat|duck|sg|stw|wsh|st24|lng|chr|sofa|tv|kit|bed|tub|shelf|flag|shut|wp22c|S22|S42|I22|D21|KID|MOM|DOG|CAT|DCK|SGN|PLM)/;
  function def(id, name, cat, w, d, h, mk, o = {}) { lib[id] = { id, name, cat, w, d, h, mk, sym: !ASYM.test(id), ...o }; order.push(id); }
  // ---- generic makers ----
  const brick = (w, d, h, top = 'studs') => m => { const H = h * ZU; body(m, 0, 0, 0, w, H, d); if (top === 'studs') studs(m, w, d, H); };
  const slope = (w, d, h, inv, flat = 1) => m => { const H = h * ZU, lip = Math.min(H * .3, ZU); const P = inv ? [[0, 0], [flat, 0], [d - E, H - lip], [d - E, H], [E, H], [E, 0]] : [[E, 0], [d - E, 0], [d - E, lip], [flat, H], [E, H]];
    m.prismX(E, w - E, inv ? [[E, 0], [flat, 0], [d - E, H - lip], [d - E, H], [E, H]] : P, null); studs(m, w, inv ? d : flat, H); };
  const ridge = (w, h) => m => { const H = h * ZU, lip = ZU * .8; m.prismX(E, w - E, [[E, 0], [2 - E, 0], [2 - E, lip], [1, H], [E, lip]], null); };
  const curve = (w, d, h) => m => { const H = h * ZU, pts = [[E, 0], [d - E, 0], [d - E, ZU * .5]]; for (let i = 1; i <= 6; i++) { const t = i / 6; pts.push([d - E - (d - 1) * t, ZU * .5 + (H - ZU * .5) * Math.sin(t * Math.PI / 2)]); } pts.push([E, H]); m.prismX(E, w - E, pts.filter((p, i, a) => i === 0 || p[0] !== a[i - 1][0] || p[1] !== a[i - 1][1]), null); studs(m, w, 1, H); };
  const arch = (w, d, h, leg = 1, rise = .8) => m => { const H = h * ZU, top = H - ZU * (K.big ? .9 : 1), span = w - 2 * leg, cy = top - span / 2 * rise; body(m, 0, 0, 0, leg, H, d); body(m, w - leg, 0, 0, w, H, d);
    const N = 10, pts = []; for (let i = 0; i <= N; i++) { const a = Math.PI * i / N; pts.push([leg + span / 2 - Math.cos(a) * span / 2, Math.max(0, cy) + Math.sin(a) * (top - Math.max(0, cy))]); }
    for (let i = 0; i < N; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1]; m.quad([x0, y0, d - E], [x1, y1, d - E], [x1, H, d - E], [x0, H, d - E], [0, 0, 1], null); m.quad([x1, y1, E], [x0, y0, E], [x0, H, E], [x1, H, E], [0, 0, -1], null);
      const nx = -(y1 - y0), ny = (x1 - x0), l = Math.hypot(nx, ny); m.quad([x0, y0, E], [x1, y1, E], [x1, y1, d - E], [x0, y0, d - E], [nx / l, -Math.abs(ny / l), 0], [0.85]); }
    m.box(leg, H - .001, E, w - leg, H, d - E, null, 'bfklr'); studs(m, w, d, H); };
  const round = (r, h, top = 'stud', cone = 0) => m => { const H = h * ZU, c = r; m.cyl(c, c, 0, H, r - E, cone ? r * cone : r - E, 22, null, 'tb'); if (top === 'stud') stud(m, c, c, H); if (top === 'studs4') studs(m, 2, 2, H); };
  // windows / panels / doors: thin along d (=1), facing +Z
  const panel = (w, h, kind) => m => { const H = h * ZU, t0 = .38, t1 = .62; m.box(E, 0, E, w - E, ZU * .5, 1 - E, null); m.box(E, H - ZU * .5, E, w - E, H, 1 - E, null); studs(m, w, 1, H);
    if (kind === 'wall') { m.box(E, 0, t0, w - E, H, t1, null); m.box(E, 0, E, .25, H, 1 - E, null); m.box(w - .25, 0, E, w - E, H, 1 - E, null); }
    else { m.box(E, 0, E, .2, H, 1 - E, null); m.box(w - .2, 0, E, w - E, H, 1 - E, null); m.glass(true); m.box(.2, ZU * .5, .46, w - .2, H - ZU * .5, .54, FIX.white); m.glass(false);
      if (kind === 'mull') { m.box(w / 2 - .06, ZU * .5, .42, w / 2 + .06, H - ZU * .5, .58, null); m.box(.2, H / 2 - .05, .42, w - .2, H / 2 + .05, .58, null); }
      if (kind === 'cross') { m.box(w / 2 - .05, ZU * .5, .42, w / 2 + .05, H - ZU * .5, .58, null); } }
  };
  const door = (w, h, kind) => m => { const H = h * ZU; m.box(E, 0, E, .22, H, 1 - E, null); m.box(w - .22, 0, E, w - E, H, 1 - E, null); m.box(E, H - ZU * .7, E, w - E, H, 1 - E, null); studs(m, w, 1, H);
    if (kind === 'garage') { for (let i = 0; i < 8; i++) { const y0 = i * (H - ZU * .7) / 8; m.box(.22, y0 + .01, .4, w - .22, y0 + (H - ZU * .7) / 8 - .02, .58, [0.92]); } return; }
    m.box(.22, 0, .44, w - .22, H - ZU * .7, .58, [0.84]); m.cyl(w - .5, .62, H * .45, H * .45 + .02, .1, .1, 10, FIX.gold, 'tb');
    m.at(w - .5, H * .45, .62, 0, 90); m.cyl(0, 0, 0, .14, .07, .07, 10, FIX.gold, 't'); m.reset();
    if (kind !== 'plain') { m.glass(true); m.box(.6, H * .62, .41, w - .6, H - ZU * 1.2, .61, FIX.white); m.glass(false); } };
  const fence = (w, h, kind) => m => { const H = h * ZU; m.box(E, 0, E, w - E, ZU * .4, 1 - E, null); studs(m, w, 1, ZU * .4);
    if (kind === 'picket') { for (let i = 0; i < w * 2; i++) { const x = i * .5 + .1; m.prismZ(.42, .58, [[x, ZU * .4], [x + .3, ZU * .4], [x + .3, H - .2], [x + .15, H], [x, H - .2]], null); } m.box(E, H * .55, .58, w - E, H * .55 + .14, .66, null); return; }
    if (kind === 'rail') { for (let i = 0; i <= w; i++) { const x = Math.min(w - .12, Math.max(.12, i)); m.cyl(x, .5, ZU * .4, H, .07, .07, 8, null, 't'); } m.box(E, H - .12, .4, w - E, H, .6, null); return; }
    for (let i = 0; i < w; i++) m.box(i + .38, ZU * .4, .4, i + .62, H, .6, null); m.box(E, H * .45, .44, w - E, H * .45 + .16, .56, null); m.box(E, H * .8, .44, w - E, H * .8 + .16, .56, null); };
  const wheels = (w, d, rr) => m => { const H = ZU; m.box(E + .2, H * .2, E, w - E - .2, H, d - E, null); studs(m, w, d, H); for (const zc of [.5 * d - (d > 2 ? d / 4 : 0), d > 2 ? .5 * d + d / 4 : -1]) { if (zc < 0) continue; for (const xs of [0, 1]) { const x0 = xs ? w - .05 : .05; m.at(x0 + (xs ? -.22 : .22), rr, zc, 0, 0, 1, 90); m.cyl(0, 0, -.22, .22, rr, rr, 18, FIX.tyre, 'tb'); m.cyl(0, 0, -.235, .235, rr * .55, rr * .55, 14, FIX.hub, 'tb'); m.reset(); } } };
  const figure = (h, opt = {}) => m => { const H = h * ZU, s = H / 4.8; m.box(.15, 0, .25, .95, s * 1.6, .75, [0.7]); m.box(1.05, 0, .25, 1.85, s * 1.6, .75, [0.7]); m.box(.12, s * 1.6, .2, 1.88, s * 1.8, .8, [0.75]);
    m.prismZ(.22, .78, [[.15, s * 1.8], [1.85, s * 1.8], [1.65, s * 3.25], [.35, s * 3.25]], null); m.box(-.05, s * 2.2, .3, .25, s * 3.15, .7, null); m.box(1.75, s * 2.2, .3, 2.05, s * 3.15, .7, null);
    m.sphere(.1, s * 2.05, .5, .17, .17, .17, 10, FIX.skin); m.sphere(1.9, s * 2.05, .5, .17, .17, .17, 10, FIX.skin);
    m.cyl(1, .5, s * 3.25, s * 3.4, .2, .2, 12, FIX.skin, ''); m.cyl(1, .5, s * 3.4, s * 4.45, .48, .48, 18, FIX.skin, 't'); m.box(.78, s * 3.85, .95, .9, s * 4.0, .99, FIX.ink); m.box(1.1, s * 3.85, .95, 1.22, s * 4.0, .99, FIX.ink); m.box(.85, s * 3.55, .96, 1.15, s * 3.62, .99, FIX.ink);
    if (opt.hat === 'chef') { m.cyl(1, .5, s * 4.4, s * 4.9, .5, .55, 16, FIX.white, 't'); m.sphere(1, s * 4.95, .5, .6, .3, .6, 12, FIX.white); }
    else if (opt.hat === 'cap') { m.sphere(1, s * 4.35, .5, .52, .35, .52, 14, null, true); m.box(.75, s * 4.35, .5, 1.25, s * 4.42, 1.15, null); }
    else if (opt.hat === 'helmet') { m.sphere(1, s * 4.3, .5, .56, .5, .56, 14, FIX.red, true); }
    else { m.sphere(1, s * 4.35, .48, .52, .32, .54, 14, opt.hair || FIX.hair, true); if (opt.long) m.box(.5, s * 3.5, .02, 1.5, s * 4.4, .3, opt.hair || FIX.hair); } };
  const animal = (kind) => m => {
    if (kind === 'dog') { m.box(.25, .5, .3, .75, 1.1, 2.3, null); for (const [x, z] of [[.3, .4], [.6, .4], [.3, 2.1], [.6, 2.1]]) m.box(x - .1, 0, z - .1, x + .1, .55, z + .1, null); m.box(.2, .9, 2.2, .8, 1.5, 2.95, null); m.box(.3, .9, 2.85, .7, 1.2, 3.0, FIX.ink); m.box(.12, 1.1, 2.4, .24, 1.55, 2.7, [0.7]); m.box(.76, 1.1, 2.4, .88, 1.55, 2.7, [0.7]); m.at(.5, 1.0, .35, 0, -40); m.box(-.06, 0, -.5, .06, .1, 0, null); m.reset(); m.box(.3, 1.25, 2.96, .4, 1.35, 3.0, FIX.white); m.box(.6, 1.25, 2.96, .7, 1.35, 3.0, FIX.white); }
    if (kind === 'cat') { m.box(.25, .45, .3, .75, .95, 1.6, null); for (const [x, z] of [[.32, .4], [.68, .4], [.32, 1.5], [.68, 1.5]]) m.box(x - .08, 0, z - .08, x + .08, .5, z + .08, null); m.box(.22, .8, 1.4, .78, 1.3, 1.95, null); m.prismZ(1.5, 1.7, [[.22, 1.3], [.4, 1.3], [.3, 1.55]], null); m.prismZ(1.5, 1.7, [[.6, 1.3], [.78, 1.3], [.7, 1.55]], null); m.at(.5, .8, .35, 0, 30); m.box(-.05, 0, -.05, .05, .9, .05, null); m.reset(); m.box(.32, 1.08, 1.94, .42, 1.18, 1.97, FIX.ink); m.box(.58, 1.08, 1.94, .68, 1.18, 1.97, FIX.ink); }
    if (kind === 'duck') { m.sphere(.5, .45, .9, .45, .4, .7, 14, null); m.sphere(.5, 1.05, 1.4, .3, .3, .3, 12, null); m.prismZ(1.6, 1.95, [[.35, .95], [.65, .95], [.5, 1.08]], FIX.orange); m.box(.33, 1.1, 1.62, .4, 1.18, 1.68, FIX.ink); m.box(.6, 1.1, 1.62, .67, 1.18, 1.68, FIX.ink); }
  };
  const flower = (kind) => m => { m.box(E, 0, E, 1 - E, ZU * .5, 1 - E, FIX.leaf); m.cyl(.5, .5, ZU * .5, 1.6, .05, .05, 6, FIX.leaf, ''); m.at(.5, 1.0, .5, 30, 0, 1, 50); m.sphere(0, 0, .18, .16, .05, .1, 8, FIX.leaf); m.reset();
    if (kind === 'tulip') { m.sphere(.5, 1.75, .5, .22, .28, .22, 12, null); m.cyl(.5, .5, 1.75, 2.0, .2, .26, 10, null, ''); }
    else { for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; m.sphere(.5 + Math.cos(a) * .2, 1.7, .5 + Math.sin(a) * .2, .17, .07, .17, 10, null); } m.sphere(.5, 1.73, .5, .12, .08, .12, 10, FIX.yellow); } };
  const tree = (kind, w, h) => m => { const H = h * ZU, c = w / 2; m.box(E, 0, E, w - E, ZU * .5, w - E, FIX.leaf);
    if (kind === 'palm') { let x = c, y = ZU * .5; for (let i = 0; i < 7; i++) { const nx = c + Math.sin(i / 7) * .55; m.at(x, y, c, 0, 0, 1, -(nx - x) * 60); m.cyl(0, 0, 0, H * .12, .18, .15, 10, FIX.wood, 't'); m.reset(); x = nx; y += H * .115; }
      for (let i = 0; i < 7; i++) { const a = i / 7 * 360; m.at(x, y - .05, c, a, 0, 1, -20); m.prismY(-.04, .04, [[0, -.25], [1.7, -.1], [2.1, 0], [1.7, .1], [0, .25]], null); m.reset(); }
      m.sphere(x, y, c, .25, .2, .25, 10, FIX.wood); return; }
    m.cyl(c, c, ZU * .5, H * .45, w * .09, w * .07, 10, FIX.wood, '');
    if (kind === 'pine') { for (let i = 0; i < 3; i++) m.cyl(c, c, H * (.32 + i * .2), H * (.6 + i * .2), w * (.48 - i * .1), 0.02, 16, null, 'b'); return; }
    m.sphere(c, H * .62, c, w * .42, H * .28, w * .42, 16, null); m.sphere(c - w * .18, H * .75, c + w * .1, w * .28, H * .2, w * .28, 12, null); m.sphere(c + w * .15, H * .82, c - w * .1, w * .25, H * .18, w * .25, 12, [1.1]); };
  const sign = (w, h, cell, post = true) => m => { const H = h * ZU; m.box(E, 0, E, w - E, ZU * .4, 1 - E, null); studs(m, w, 1, ZU * .4); if (post) { m.box(.4, ZU * .4, .42, .6, H * .5, .58, FIX.grey); m.box(w - .6, ZU * .4, .42, w - .4, H * .5, .58, FIX.grey); }
    const y0 = post ? H * .45 : ZU * .4, y1 = H; m.box(.05, y0, .38, w - .05, y1, .62, null);
    const u0 = (cell % 4) * .25, v0 = Math.floor(cell / 4) * .5, du = .25, dv = .5; const C3 = [1, 1, 1, 3];
    m.quad([.12, y0 + .06, .63], [w - .12, y0 + .06, .63], [w - .12, y1 - .06, .63], [.12, y1 - .06, .63], [0, 0, 1], C3, [[u0, v0 + dv], [u0 + du, v0 + dv], [u0 + du, v0], [u0, v0]]);
    m.quad([w - .12, y0 + .06, .37], [.12, y0 + .06, .37], [.12, y1 - .06, .37], [w - .12, y1 - .06, .37], [0, 0, -1], C3, [[u0, v0 + dv], [u0 + du, v0 + dv], [u0 + du, v0], [u0, v0]]); };
  return { lib, order, def, brick, slope, ridge, curve, arch, round, panel, door, fence, wheels, figure, animal, flower, tree, sign, studs, stud, body, E, ZU };
}

// ---------- model kit: walls, roofs and floors compiled into real pieces ----------
function modelKit(keyc, big) {
  const st = [], col = c => keyc[c] || c;
  const B = big ? { 4: 'B14', 2: 'B12', 1: 'B11' } : { 8: 'b18', 6: 'b16', 4: 'b14', 3: 'b13', 2: 'b12', 1: 'b11' }, BH = big ? 2 : 3;
  const sizes = Object.keys(B).map(Number).sort((a, b) => b - a);
  const add = (t, x, y, z, r, c) => { st.push({ t, x, y, z, r: r || 0, c: col(c) }); };
  function chop(len, odd, max = 4) { const out = []; let left = len; if (odd && len >= 3 && B[2]) { out.push(2); left -= 2; } while (left > 0) { const s = sizes.find(s => s <= Math.min(left, max)) || 1; out.push(s); left -= s; } return out; }
  function run(x, y, z, len, dir, c, odd, max) { let p = 0; for (const s of chop(len, odd, max)) { if (dir === 'x') add(B[s], x + p, y, z, 0, c); else add(B[s], x, y + p, z, 1, c); p += s; } }
  // walls: holes [{side, at, w, from, to}] (from/to in layers)
  function walls(x0, y0, W, D, z0, layers, c, o = {}) {
    const holes = o.holes || [], open = o.open || '';
    for (let L = 0; L < layers; L++) { const odd = L % 2 === 1, z = z0 + L * BH;
      const sides = [];
      const xOwn = !odd; // even layers: front/back own the corners
      if (!open.includes('front')) sides.push({ s: 'front', x: x0 + (xOwn ? 0 : 1), y: y0 + D - 1, len: W - (xOwn ? 0 : 2), dir: 'x' });
      if (!open.includes('back')) sides.push({ s: 'back', x: x0 + (xOwn ? 0 : 1), y: y0, len: W - (xOwn ? 0 : 2), dir: 'x' });
      const ys = open.includes('back') ? 0 : (xOwn ? 1 : 0), ye = open.includes('front') ? 0 : (xOwn ? 1 : 0);
      if (!open.includes('left')) sides.push({ s: 'left', x: x0, y: y0 + ys, len: D - ys - ye, dir: 'y' });
      if (!open.includes('right')) sides.push({ s: 'right', x: x0 + W - 1, y: y0 + ys, len: D - ys - ye, dir: 'y' });
      for (const sd of sides) { const base = sd.dir === 'x' ? x0 : y0, start = (sd.dir === 'x' ? sd.x : sd.y) - base; const cells = []; for (let i = 0; i < sd.len; i++) cells.push(start + i);
        const blocked = i => holes.some(h => h.side === sd.s && L >= h.from && L < h.to && i >= h.at && i < h.at + h.w);
        let i = 0; while (i < cells.length) { if (blocked(cells[i])) { i++; continue; } let j = i; while (j < cells.length && !blocked(cells[j])) j++;
          const a = cells[i], n = j - i; if (sd.dir === 'x') run(x0 + a, sd.y, z, n, 'x', c, odd); else run(sd.x, y0 + a, z, n, 'y', c, odd); i = j; } }
    }
    return z0 + layers * BH;
  }
  // a window/door piece set into a wall side; returns a hole
  const SIDE_R = { front: 0, right: 1, back: 2, left: 3 };
  function opening(t, side, at, layer, x0, y0, W, D, z0, c, w, layers) {
    const r = SIDE_R[side]; let x, y; if (side === 'front') { x = x0 + at; y = y0 + D - 1; } else if (side === 'back') { x = x0 + at; y = y0; } else if (side === 'left') { x = x0; y = y0 + at; } else { x = x0 + W - 1; y = y0 + at; }
    add(t, x, y, z0 + layer * BH, r, c); return { side, at, w, from: layer, to: layer + layers };
  }
  // a gable roof with its ridge along x, from z, over x0..x0+W-1, y0..y0+D-1 (D even)
  function gable(x0, y0, W, D, z, c, endC) {
    const S = big ? { 4: 'S42', 2: 'S22' } : { 4: 'sl42', 2: 'sl22', 1: 'sl12' }, RG = big ? { 4: 'R42' } : { 4: 'rg42', 2: 'rg22', 1: 'rg12' }, H = BH;
    const chopS = (len, map) => { const ks = Object.keys(map).map(Number).sort((a, b) => b - a), out = []; let l = len; while (l > 0) { const s = ks.find(k => k <= l) || ks[ks.length - 1]; out.push(s); l -= s; } return out; };
    let k = 0;
    for (; ; k++) { const rem = D - 2 * k, zz = z + k * H;
      if (rem <= 2) { let p = 0; for (const s of chopS(W, RG)) { add(RG[s], x0 + p, y0 + k, zz, 0, c); p += s; } return zz + H; }
      let p = 0; for (const s of chopS(W, S)) { add(S[s], x0 + p, y0 + D - 2 - k, zz, 0, c); add(S[s], x0 + p, y0 + k, zz, 2, c); p += s; }
      const a = y0 + k + 2, b = y0 + D - 3 - k; if (endC && b >= a) { run(x0, a, zz, b - a + 1, 'y', endC, k % 2); run(x0 + W - 1, a, zz, b - a + 1, 'y', endC, k % 2); }
      if (rem === 4) { k++; let q = 0; for (const s of chopS(W, RG)) { add(RG[s], x0 + q, y0 + k, z + k * H, 0, c); q += s; } return z + (k + 1) * H; }
    }
  }
  // cover a rectangle with plates (or tiles)
  function cover(x0, y0, W, D, z, c, kind = 'plate', skip) {
    const pl = big ? [['H24', 4, 2], ['H22', 2, 2]] : kind === 'tile' ? [['t24', 4, 2], ['t22', 2, 2], ['t14', 4, 1], ['t12', 2, 1], ['t11', 1, 1]] : [['p48', 8, 4], ['p66', 6, 6], ['p44', 4, 4], ['p28', 8, 2], ['p26', 6, 2], ['p24', 4, 2], ['p18', 8, 1], ['p23', 3, 2], ['p16', 6, 1], ['p22', 2, 2], ['p14', 4, 1], ['p13', 3, 1], ['p12', 2, 1], ['p11', 1, 1]];
    if (big) pl.push(['B12x', 2, 1]);
    const used = new Set(), free = (x, y) => x >= x0 && y >= y0 && x < x0 + W && y < y0 + D && !used.has(x + ',' + y) && !(skip && skip(x, y));
    for (let y = y0; y < y0 + D; y++) for (let x = x0; x < x0 + W; x++) { if (!free(x, y)) continue; let done = false;
      for (const [t, w, d] of pl) { for (const r of [0, 1]) { const ww = r ? d : w, dd = r ? w : d; let ok = true; for (let i = 0; i < ww && ok; i++) for (let j = 0; j < dd && ok; j++) if (!free(x + i, y + j)) ok = false;
        if (ok) { for (let i = 0; i < ww; i++) for (let j = 0; j < dd; j++) used.add((x + i) + ',' + (y + j)); add(t === 'B12x' ? 'B12' : t, x, y, z, r, c); done = true; break; } } if (done) break; } }
    return z + 1;
  }
  return { st, add, run, walls, opening, gable, cover, BH, done: () => { st.forEach((s, i) => s.i = i); st.sort((a, b) => a.z - b.z || a.i - b.i); st.forEach(s => delete s.i); return st; } };
}

// ---------- colours ----------
const FULL_KEY = { R: '#e3242b', O: '#ff8a1c', Y: '#ffd21f', L: '#9fd23a', G: '#21a04f', g: '#17663a', S: '#5cc5f2', B: '#1f5fd6', N: '#1c2e6b', P: '#7b3fbf', K: '#ff7eb6', W: '#ffffff', w: '#c6cbce', D: '#6a7175', X: '#24282b', T: '#e2c48c', M: '#7b4a27', Q: '#017785', c: '#d8f1ff', b: '#4fb0ff', y: '#ffe16a' };
const BRAND_KEY = { R: '#017785', O: '#3fa9b5', Y: '#80c6ce', L: '#80c6ce', G: '#3fa9b5', g: '#014b54', S: '#b3dde2', B: '#01606b', N: '#014b54', P: '#014b54', K: '#d9eef0', W: '#ffffff', w: '#d5dcdd', D: '#9aa6a8', X: '#1b2224', T: '#eef7f8', M: '#4b5759', Q: '#017785', c: '#d8f1ff', b: '#7fd6df', y: '#e9f7f9' };
const nm = { R: 'Red', O: 'Orange', Y: 'Yellow', L: 'Lime', G: 'Green', g: 'Dark green', S: 'Sky blue', B: 'Blue', N: 'Navy', P: 'Purple', K: 'Pink', W: 'White', w: 'Light grey', D: 'Dark grey', X: 'Black', T: 'Sand', M: 'Brown', Q: 'Teal', c: 'Clear', b: 'See-through blue', y: 'See-through yellow' };
const palOf = (key, ks) => ks.split('').map(k => ({ c: key[k], n: nm[k], t: 'cby'.includes(k) ? 1 : 0 }));
const BRAND_PAL = [{ c: '#017785', n: 'Teal' }, { c: '#01606b', n: 'Deep teal' }, { c: '#014b54', n: 'Dark teal' }, { c: '#3fa9b5', n: 'Sea' }, { c: '#80c6ce', n: 'Light teal' }, { c: '#b3dde2', n: 'Pale teal' }, { c: '#d9eef0', n: 'Mist' }, { c: '#ffffff', n: 'White' }, { c: '#d5dcdd', n: 'Light grey' }, { c: '#9aa6a8', n: 'Grey' }, { c: '#4b5759', n: 'Slate' }, { c: '#1b2224', n: 'Black' }];

// ---------- the game ----------
const IC3D = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 2.8 20.5 7.5v9L12 21.2 3.5 16.5v-9z"/><path d="M3.5 7.5 12 12.2l8.5-4.7M12 12.2v9"/></svg>';
const ICL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg>', ICR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 5.5 16 12l-6.5 6.5"/></svg>';
const ICP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>', ICM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M5 12h14"/></svg>';
const ICUP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 14.5 12 8l6.5 6.5"/></svg>', ICDN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 9.5 12 16l6.5-6.5"/></svg>';
const SIDES = [{ id: 'front', name: 'Front', yaw: 0, pitch: 16 }, { id: 'right', name: 'Right', yaw: 90, pitch: 16 }, { id: 'back', name: 'Back', yaw: 180, pitch: 16 }, { id: 'left', name: 'Left', yaw: 270, pitch: 16 }, { id: 'top', name: 'Top', yaw: 0, pitch: 89 }];
const sideIcon = s => s === 'top' ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="5" y="5" width="14" height="14" rx="2"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/></svg>'
  : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" style="transform:rotate(${{ front: 0, right: -90, back: 180, left: 90 }[s]}deg)"><rect x="5" y="4" width="14" height="10" rx="1.5"/><path d="M12 22v-5M9 19.5l3-3 3 3" stroke-linecap="round"/></svg>`;

function brickGame(stage, ctx, CFG) {
  const BRAND = kidsBrand(), BIG = !!CFG.big;
  const COLS = BRAND ? CFG.brandCols : CFG.fullCols, KEYC = BRAND ? CFG.brandKey : CFG.fullKey;
  const TRANS = new Set([...CFG.fullCols, ...CFG.brandCols].filter(c => c.t).map(c => c.c));
  const LIB = CFG.lib(), P = LIB.lib, ZU = LIB.ZU, MAXZ = CFG.maxZ;
  const isPhone = () => window.innerWidth < 560;
  let N = CFG.plates.includes(+localStorage.getItem(`rp:${CFG.id}:plate`)) ? +localStorage.getItem(`rp:${CFG.id}:plate`) : CFG.plates[0];
  let bricks = [], uid = 1, color = COLS[0].c, armed = null, trayRot = 0, cat = CFG.cats ? CFG.cats[0].id : 'all', guide = null, undoS = [], mode3d = false, alive = true, raf = 0, dirtyT = 0, lastB = null;
  const S0 = { yaw: 30, pitch: 40 };
  const cam = { yaw: 30, pitch: 40, zoom: 1, tx: 0, tz: 0, ty: 0 }, camT = { ...cam };
  let spinN = 0;
  // ---- css ----
  const css = `
  .tk-${CFG.id} .bq-wrap{position:absolute;inset:0;display:flex;flex-direction:column}
  .tk-${CFG.id} .bq-cv{position:relative;flex:1;min-height:200px;background:radial-gradient(ellipse at 50% 35%,#ffffff 0%,${BRAND ? '#e3f1f3' : '#e8f3ff'} 75%);overflow:hidden}
  .tk-${CFG.id} .bq-cv canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
  .tk-${CFG.id} .bq-side{position:absolute;right:8px;top:8px;bottom:8px;display:flex;flex-direction:column;gap:8px;justify-content:flex-end;z-index:4;pointer-events:none}
  .tk-${CFG.id} .bq-side>*{pointer-events:auto}
  .tk-${CFG.id} .bq-b{width:60px;height:60px;border-radius:18px;border:2px solid #d9eef0;background:rgba(255,255,255,.94);color:#017785;display:flex;align-items:center;justify-content:center;padding:0;font:800 17px Manrope,sans-serif;cursor:pointer;box-shadow:0 2px 8px rgba(1,60,68,.1)}
  .tk-${CFG.id} .bq-b svg{width:30px;height:30px}.tk-${CFG.id} .bq-b:active{transform:scale(.92)}.tk-${CFG.id} .bq-b.on{background:#017785;color:#fff;border-color:#017785}
  .tk-${CFG.id} .bq-3d{position:absolute;left:8px;bottom:8px;right:80px;display:none;gap:8px;z-index:4;flex-wrap:wrap}
  .tk-${CFG.id}.in3d .bq-3d{display:flex}.tk-${CFG.id} .bq-3d .bq-b{width:auto;min-width:64px;height:62px;padding:0 10px;flex-direction:column;gap:0;font-size:14px}.tk-${CFG.id} .bq-3d .bq-b svg{width:26px;height:26px}
  .tk-${CFG.id} .bq-orb{display:none}.tk-${CFG.id}.in3d .bq-orb{display:flex}.tk-${CFG.id}.in3d .bq-flat{display:none}
  .tk-${CFG.id} .bq-pal{display:flex;gap:7px;padding:8px 10px 6px;background:#fff;border-top:1px solid #d9eef0;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;touch-action:pan-x;scrollbar-width:none;flex:none}
  .tk-${CFG.id} .bq-pal::-webkit-scrollbar,.tk-${CFG.id} .bq-tray::-webkit-scrollbar,.tk-${CFG.id} .bq-cats::-webkit-scrollbar{display:none}
  .tk-${CFG.id} .bq-sw{flex:none;width:${BIG ? 64 : 48}px;height:${BIG ? 56 : 46}px;border-radius:${BIG ? 18 : 14}px;border:3px solid #fff;box-shadow:0 0 0 1.5px #b3dde2;padding:0;cursor:pointer;position:relative;overflow:hidden}
  .tk-${CFG.id} .bq-sw.tr::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,255,255,.75) 0 30%,transparent 30% 55%,rgba(255,255,255,.55) 55% 65%,transparent 65%)}
  .tk-${CFG.id} .bq-sw.on{box-shadow:0 0 0 4px #017785}
  .tk-${CFG.id} .bq-cats{display:flex;gap:6px;padding:4px 10px 4px;background:#fff;overflow-x:auto;-webkit-overflow-scrolling:touch;touch-action:pan-x;scrollbar-width:none;flex:none}
  .tk-${CFG.id} .bq-cat{flex:none;height:58px;min-width:58px;border-radius:16px;border:2px solid #d9eef0;background:#f6f9f9;color:#014b54;font:700 14px Manrope,sans-serif;display:flex;align-items:center;gap:6px;padding:0 12px 0 6px;cursor:pointer;white-space:nowrap}
  .tk-${CFG.id} .bq-cat canvas{width:44px;height:44px}.tk-${CFG.id} .bq-cat.on{border-color:#017785;background:#d9eef0}
  .tk-${CFG.id} .bq-tray{display:grid;grid-auto-flow:column;grid-template-rows:repeat(var(--rows,2),var(--it));grid-auto-columns:var(--it);gap:7px;padding:4px 10px 10px;background:#fff;overflow-x:auto;overflow-y:hidden;-webkit-overflow-scrolling:touch;touch-action:pan-x;scrollbar-width:none;flex:none;--it:${BIG ? 96 : 74}px}
  .tk-${CFG.id} .bq-it{width:var(--it);height:var(--it);border-radius:18px;border:2px solid #d9eef0;background:#f6f9f9;padding:0;cursor:grab;touch-action:pan-x;position:relative}
  .tk-${CFG.id} .bq-it canvas{width:100%;height:100%;pointer-events:none;display:block}
  .tk-${CFG.id} .bq-it.on{border-color:#017785;background:#d9eef0;box-shadow:0 0 0 3px #017785}
  .tk-${CFG.id} .bq-it.want{animation:bqp 1s infinite}@keyframes bqp{50%{box-shadow:0 0 0 7px rgba(1,119,133,.4)}}
  .tk-${CFG.id} .bq-float{position:fixed;width:84px;height:84px;margin:-42px 0 0 -42px;pointer-events:none;z-index:9999;opacity:.9;display:none}
  .tk-${CFG.id} .bq-guide{position:absolute;left:8px;right:8px;top:8px;display:flex;align-items:center;gap:8px;z-index:5;pointer-events:none}
  .tk-${CFG.id} .bq-guide>*{pointer-events:auto}
  .tk-${CFG.id} .bq-gi{flex:1;min-width:0;display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.95);border-radius:20px;padding:6px 12px;box-shadow:0 2px 10px rgba(1,60,68,.12);font:800 18px Manrope,sans-serif;color:#014b54;min-height:64px}
  .tk-${CFG.id} .bq-gi canvas{width:56px;height:56px;flex:none}.tk-${CFG.id} .bq-gi>svg{width:40px;height:40px;flex:none;color:#f2a93b}.tk-${CFG.id} .bq-gi .nm{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:40%}
  .tk-${CFG.id} .bq-prog{flex:1;height:14px;border-radius:7px;background:#d9eef0;overflow:hidden;min-width:40px}.tk-${CFG.id} .bq-prog i{display:block;height:100%;background:#017785;border-radius:7px;transition:width .3s}
  .tk-${CFG.id} .bq-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;width:min(720px,calc(100vw - 90px))}
  .tk-${CFG.id} .bq-card{border:2px solid #d9eef0;border-radius:20px;background:#f6f9f9;padding:6px;display:flex;flex-direction:column;align-items:center;gap:2px;font:700 16px Manrope,sans-serif;color:#014b54;cursor:pointer;position:relative;text-align:center}
  .tk-${CFG.id} .bq-card canvas{width:100%;height:auto;aspect-ratio:4/3;display:block}.tk-${CFG.id} .bq-card small{font:600 13px Manrope,sans-serif;color:#647275}
  .tk-${CFG.id} .bq-card .del{position:absolute;top:6px;right:6px;width:44px;height:44px;border-radius:14px;border:0;background:#fff;color:#4b5759;display:flex;align-items:center;justify-content:center}.tk-${CFG.id} .bq-card .del svg{width:22px;height:22px}
  .tk-${CFG.id} .bq-add{justify-content:center;border-style:dashed;border-color:#80c6ce;background:#fff;color:#017785;min-height:150px}.tk-${CFG.id} .bq-add svg{width:54px;height:54px}
  .tk-${CFG.id} .bq-sec{grid-column:1/-1;font:800 17px Manrope,sans-serif;color:#017785;margin:6px 2px -4px}
  .tk-${CFG.id} .bq-hint{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);background:rgba(1,75,84,.88);color:#fff;border-radius:30px;padding:8px 16px;font:700 15px Manrope,sans-serif;z-index:3;pointer-events:none;white-space:nowrap;transition:opacity .4s}
  .tk-${CFG.id}.in3d .bq-hint{bottom:84px}
  .tk-${CFG.id} .bq-trash{position:absolute;left:12px;top:12px;width:64px;height:64px;border-radius:20px;background:rgba(255,90,95,.15);color:#c43c40;display:none;align-items:center;justify-content:center;z-index:4}.tk-${CFG.id} .bq-trash svg{width:34px;height:34px}.tk-${CFG.id} .bq-trash.show{display:flex}
  .tk-${CFG.id} .bq-next{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:6;display:none;align-items:center;justify-content:center;gap:10px;height:88px;min-width:220px;padding:0 30px 0 40px;border-radius:44px;border:4px solid #fff;background:#017785;color:#fff;font:800 32px Manrope,sans-serif;box-shadow:0 6px 22px rgba(1,75,84,.38);cursor:pointer;animation:bqn 1.4s ease-in-out infinite;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .tk-${CFG.id} .bq-next svg{width:40px;height:40px}.tk-${CFG.id} .bq-next:active{background:#014b54}
  @keyframes bqn{50%{box-shadow:0 6px 22px rgba(1,75,84,.38),0 0 0 12px rgba(1,119,133,.2)}}
  .tk-${CFG.id}.easy .bq-next{display:flex}.tk-${CFG.id}.easy.in3d .bq-next{bottom:84px}.tk-${CFG.id}.easy .bq-hint{bottom:118px}.tk-${CFG.id}.easy.in3d .bq-hint{bottom:186px}
  .tk-${CFG.id}.easy .bq-pal,.tk-${CFG.id}.easy .bq-cats,.tk-${CFG.id}.easy .bq-tray{display:none}
  .tk-${CFG.id} .bq-gi .stp{white-space:nowrap;flex:none}
  .tk-${CFG.id} .bq-cv .bq-gi canvas{position:static;inset:auto}.tk-${CFG.id} .bq-hint:empty{display:none}
  .tk-${CFG.id} .bq-how{display:flex;gap:10px;margin:0 0 14px;width:min(720px,calc(100vw - 90px))}
  .tk-${CFG.id} .bq-how button{flex:1;min-width:0;display:flex;align-items:center;gap:10px;border:2px solid #d9eef0;background:#f6f9f9;border-radius:20px;padding:10px 14px;font:800 18px Manrope,sans-serif;color:#014b54;text-align:left;min-height:76px;cursor:pointer}
  .tk-${CFG.id} .bq-how button small{display:block;font:600 13px Manrope,sans-serif;color:#647275;margin-top:2px}
  .tk-${CFG.id} .bq-how button.on{border-color:#017785;background:#d9eef0;box-shadow:0 0 0 2px #017785}
  .tk-${CFG.id} .bq-how svg{width:34px;height:34px;flex:none;color:#017785}
  @media (max-width:560px){.tk-${CFG.id} .tk-bar .tk-b{width:42px}.tk-${CFG.id} .bq-b{width:50px;height:50px;border-radius:15px}.tk-${CFG.id} .bq-b svg{width:26px;height:26px}.tk-${CFG.id} .bq-3d{right:62px;gap:5px}.tk-${CFG.id} .bq-3d .bq-b{min-width:52px;height:56px;padding:0 4px;font-size:12px}.tk-${CFG.id} .bq-3d [data-o]{display:none}
    .tk-${CFG.id} .bq-tray{--it:${BIG ? 78 : 64}px;--rows:1}.tk-${CFG.id} .bq-cat{height:56px;font-size:13px;padding:0 9px 0 4px}.tk-${CFG.id} .bq-cat canvas{width:40px;height:40px}.tk-${CFG.id} .bq-sw{width:${BIG ? 52 : 42}px;height:${BIG ? 46 : 40}px}
    .tk-${CFG.id} .bq-gi{min-height:54px;font-size:15px;padding:4px 8px;gap:6px}.tk-${CFG.id} .bq-gi canvas{width:44px;height:44px}.tk-${CFG.id} .bq-guide .tk-b{width:50px;height:54px}.tk-${CFG.id} .bq-cards{grid-template-columns:1fr 1fr;gap:8px;width:calc(100vw - 60px)}.tk-${CFG.id} .bq-next{height:70px;min-width:170px;font-size:26px;padding:0 22px 0 30px;bottom:12px}.tk-${CFG.id} .bq-next svg{width:32px;height:32px}.tk-${CFG.id}.easy.in3d .bq-next{bottom:76px}.tk-${CFG.id}.easy .bq-hint{bottom:96px}.tk-${CFG.id} .bq-how{width:calc(100vw - 60px);gap:8px}.tk-${CFG.id} .bq-how button{font-size:15px;padding:8px 10px;gap:6px;min-height:70px}.tk-${CFG.id} .bq-how svg{width:26px;height:26px}.tk-${CFG.id} .bq-how button small{font-size:12px}.tk-${CFG.id}.easy .bq-gi .nm{display:none}}
  
  /* rotate + placed-piece menu (bricks4-20261108) */
  .tk-${CFG.id} .bq-rot{position:absolute;left:10px;bottom:12px;z-index:6;display:flex;align-items:center;gap:8px;height:78px;min-width:150px;padding:0 22px 0 16px;border-radius:26px;border:3px solid #fff;background:#017785;color:#fff;font:800 22px Manrope,sans-serif;box-shadow:0 5px 18px rgba(1,75,84,.32);cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .tk-${CFG.id} .bq-rot svg{width:36px;height:36px;transition:transform .25s}.tk-${CFG.id} .bq-rot:active{transform:scale(.94)}.tk-${CFG.id} .bq-rot.spin svg{transform:rotate(90deg)}
  .tk-${CFG.id} .bq-rot.idle{background:rgba(255,255,255,.94);color:#017785;border-color:#d9eef0;box-shadow:0 2px 10px rgba(1,60,68,.12)}
  .tk-${CFG.id}.in3d .bq-rot{bottom:84px}.tk-${CFG.id}.easy .bq-rot,.tk-${CFG.id}.bqmenu .bq-rot{display:none}
  .tk-${CFG.id}:not(.easy) .bq-hint{bottom:104px}.tk-${CFG.id}.in3d:not(.easy) .bq-hint{bottom:174px}
  .tk-${CFG.id} .bq-menu{position:absolute;z-index:7;display:none;gap:6px;padding:7px;background:#fff;border-radius:24px;border:2px solid #d9eef0;box-shadow:0 8px 26px rgba(1,60,68,.28);transform:translate(-50%,calc(-100% - 14px))}
  .tk-${CFG.id} .bq-menu.show{display:flex}.tk-${CFG.id} .bq-menu.below{transform:translate(-50%,14px)}
  .tk-${CFG.id} .bq-menu button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-width:78px;height:72px;border:0;border-radius:18px;background:#e9f5f6;color:#017785;font:800 15px Manrope,sans-serif;cursor:pointer;touch-action:manipulation;padding:0 8px}
  .tk-${CFG.id} .bq-menu button svg{width:30px;height:30px}.tk-${CFG.id} .bq-menu button:active{transform:scale(.93)}
  .tk-${CFG.id} .bq-menu [data-mm=rot]{background:#017785;color:#fff}.tk-${CFG.id} .bq-menu [data-mm=del]{background:#fdecec;color:#c43c40}.tk-${CFG.id} .bq-menu [data-mm=x]{min-width:48px;background:#f6f9f9;color:#4b5759}
  @media (max-width:560px){.tk-${CFG.id} .bq-rot{height:62px;min-width:118px;padding:0 16px 0 12px;font-size:18px;border-radius:21px;bottom:10px}.tk-${CFG.id} .bq-rot svg{width:30px;height:30px}.tk-${CFG.id}.in3d .bq-rot{bottom:74px}.tk-${CFG.id}:not(.easy) .bq-hint{bottom:82px;font-size:13px}.tk-${CFG.id}.in3d:not(.easy) .bq-hint{bottom:142px}.tk-${CFG.id} .bq-menu button{min-width:64px;height:62px;font-size:13px}.tk-${CFG.id} .bq-menu button svg{width:26px;height:26px}.tk-${CFG.id} .bq-menu [data-mm=x]{min-width:40px}}
`;
  const K = tkShell(stage, { id: CFG.id, title: CFG.title, css, modes: [{ id: 'free', label: 'Just play', icon: '<canvas data-ic="free" width="240" height="240"></canvas>' }, { id: 'model', label: 'Build a model', icon: '<canvas data-ic="model" width="240" height="240"></canvas>' }], onStart: start, onModes: () => setTimeout(drawStartIcons, 40), onResize: () => { size(); trayIcons(); }, minH: 440 });
  const S = K.S, ROOT = K.root;
  K.body.innerHTML = `<div class="bq-wrap"><div class="bq-cv"><canvas class="gl"></canvas><canvas class="fx"></canvas>
    <div class="bq-side"><button class="bq-b bq-orb" data-o="up" aria-label="Look from higher">${ICUP}</button><button class="bq-b bq-orb" data-o="dn" aria-label="Look from lower">${ICDN}</button><button class="bq-b bq-orb" data-o="zin" aria-label="Zoom in">${ICP}</button><button class="bq-b bq-orb" data-o="zout" aria-label="Zoom out">${ICM}</button>
      ${CFG.plates.length > 1 ? `<button class="bq-b" data-o="plate" aria-label="Plate size">${N}</button>` : ''}<button class="bq-b bq-flat" data-o="spin" aria-label="Spin the view">${TKI.spin}</button><button class="bq-b" data-o="undo" aria-label="Undo">${TKI.undo}</button></div>
    <div class="bq-3d"><button class="bq-b" data-o="left2" aria-label="Turn left">${ICL}<span>Turn</span></button>${SIDES.map(s => `<button class="bq-b" data-side="${s.id}" aria-label="${s.name}">${sideIcon(s.id)}<span>${s.name}</span></button>`).join('')}<button class="bq-b" data-o="right2" aria-label="Turn right">${ICR}<span>Turn</span></button></div>
    <div class="bq-trash">${TKI.trash}</div><button class="bq-rot" aria-label="Rotate">${TKI.turn}<span>Rotate</span></button><div class="bq-menu"></div><div class="bq-hint"></div><button class="bq-next" aria-label="Next piece">Next${TKI.next}</button></div>
    <div class="bq-pal"></div>${CFG.cats ? '<div class="bq-cats"></div>' : ''}<div class="bq-tray"></div></div><canvas class="bq-float" width="168" height="168"></canvas>`;
  ROOT.classList.add('tk-' + CFG.id);
  const cvBox = K.body.querySelector('.bq-cv'), glc = cvBox.querySelector('canvas.gl'), fxc = cvBox.querySelector('canvas.fx'), palEl = K.body.querySelector('.bq-pal'), catEl = K.body.querySelector('.bq-cats'), trayEl = K.body.querySelector('.bq-tray');
  const floatEl = K.body.querySelector('.bq-float'), hintEl = cvBox.querySelector('.bq-hint'), trashEl = cvBox.querySelector('.bq-trash');
  fxc.style.pointerEvents = 'none';
  const fxg = fxc.getContext('2d'), FX = tkBursts();
  const R = GLR(glc);
  if (!R) { cvBox.innerHTML = '<div style="padding:30px;font:700 20px Manrope;color:#014b54;text-align:center">This device cannot show 3D. Please try another browser.</div>'; }
  const atlasWords = [{ t: 'relaxtay', fg: '#017785', font: '400 34px Gilda, Georgia, serif', dot: 1 }, { t: 'SHOP', fg: '#e3242b' }, { t: 'CAFE', fg: '#7a4a26' }, { t: 'FIRE', fg: '#ffffff', bg: '#e3242b' }];
  R && R.atlas(atlasWords);
  if (document.fonts && document.fonts.load) document.fonts.load('400 34px Gilda').then(() => { if (alive && R) { R.atlas(atlasWords); kick(); } }).catch(() => { });
  const bIdea = K.button(TKI.idea, 'Build a model', () => openModels()), b3d = K.button(IC3D, '3D view', () => set3d(!mode3d)), bGal = K.button(TKI.gallery, 'My builds', openGallery), bClr = K.button(TKI.trash, 'Clear the plate', clearAll);

  // ---- meshes ----
  const MESH = {}; let plateMesh = null, plateN = 0;
  function mesh(id) { if (MESH[id]) return MESH[id]; const m = MeshB(); P[id].mk(m); return MESH[id] = R.upload(m.data()); }
  const plateCol = BRAND ? '#d5dcdd' : CFG.plateCol;
  function buildPlate() { if (plateMesh) R.free(plateMesh); const m = MeshB(), pc = [...hex3(plateCol), 1], th = BIG ? .5 : .35; m.box(0, -th, 0, N, 0, N, pc); m.box(-.001, -th - .002, -.001, N + .001, -th, N + .001, [...hex3(shade(plateCol, -.3)), 1], 'tfklr');
    const sr = BIG ? .3 : .3, shh = BIG ? .2 : .17, seg = BIG ? 14 : (N > 24 ? 8 : 10), top = [...hex3(shade(plateCol, .1)), 1], side = [...hex3(shade(plateCol, -.06)), 1];
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) m.cyl(i + .5, j + .5, 0, shh, sr, sr, seg, side, 't', top);
    plateMesh = R.upload(m.data()); plateN = N; }
  // ---- occupancy ----
  let occ = new Map(); const kk = (x, y, z) => x + y * 128 + z * 16384;
  const dimsOf = (t, r) => r & 1 ? [P[t].d, P[t].w] : [P[t].w, P[t].d];
  function reindex() { occ = new Map(); for (const b of bricks) mark(b, b); }
  function mark(b, v) { const [W, D] = dimsOf(b.t, b.r), h = P[b.t].h; for (let i = 0; i < W; i++) for (let j = 0; j < D; j++) for (let k = 0; k < h; k++) { const key = kk(b.x + i, b.y + j, b.z + k); if (v) occ.set(key, v); else if (occ.get(key) === b) occ.delete(key); } }
  function overlaps(W, D, h, x, y, z, skip) { if (x < 0 || y < 0 || x + W > N || y + D > N || z < 0 || z + h > MAXZ) return true; for (let i = 0; i < W; i++) for (let j = 0; j < D; j++) for (let k = 0; k < h; k++) { const o = occ.get(kk(x + i, y + j, z + k)); if (o && o !== skip) return true; } return false; }
  function supported(W, D, x, y, z, skip) { if (z === 0) return true; for (let i = 0; i < W; i++) for (let j = 0; j < D; j++) { const o = occ.get(kk(x + i, y + j, z - 1)); if (o && o !== skip) return true; } return false; }
  // ---- undo + autosave ----
  const snap = () => bricks.map(b => [b.t, b.x, b.y, b.z, b.r, b.c]);
  const unsnap = a => a.filter(q => P[q[0]]).map(q => ({ id: uid++, t: q[0], x: q[1], y: q[2], z: q[3], r: q[4], c: q[5] }));
  function pushUndo() { undoS.push(snap()); if (undoS.length > 60) undoS.shift(); }
  function changed() { clearTimeout(dirtyT); dirtyT = setTimeout(() => { try { localStorage.setItem(`rp:${CFG.id}:cur`, JSON.stringify({ n: N, b: snap() })); } catch (e) { } }, 400); }
  function undo() { if (moveTap) { cancelMoveTap(); S.whoosh(); return; } closeMenu(); if (!undoS.length) { S.boing(); return; } bricks = unsnap(undoS.pop()); reindex(); S.whoosh(); if (guide) syncGuide(); changed(); kick(); }

  // ---- camera ----
  let VP = null, IVP = null, EYE = [0, 0, 0], CW = 10, CH = 10, DPR = 1;
  function size() { const r = cvBox.getBoundingClientRect(); DPR = Math.min(2, window.devicePixelRatio || 1); CW = Math.max(10, r.width); CH = Math.max(10, r.height);
    glc.width = Math.round(CW * DPR); glc.height = Math.round(CH * DPR); fxc.width = glc.width; fxc.height = glc.height; fxg.setTransform(DPR, 0, 0, DPR, 0, 0); kick(); }
  function baseDist() { const asp = CW / CH, t = Math.tan(15 * Math.PI / 180); return Math.max(N * .7 / (t * asp), (N * .4 + 2) / t) * (BIG ? 1.12 : 1); }
  function camMats(c = cam, w = CW, h = CH) {
    const yaw = c.yaw * Math.PI / 180, pit = c.pitch * Math.PI / 180, dist = baseDist() / c.zoom, tgt = [N / 2 + c.tx, c.ty + (BIG ? 1.2 : .9), N / 2 + c.tz];
    const e = [tgt[0] + dist * Math.cos(pit) * Math.sin(yaw), tgt[1] + dist * Math.sin(pit), tgt[2] + dist * Math.cos(pit) * Math.cos(yaw)];
    const up = c.pitch > 88 ? [-Math.sin(yaw), 0, -Math.cos(yaw)] : [0, 1, 0];
    const V = BM.look(e, tgt, up), Pm = BM.persp(30 * Math.PI / 180, w / h, Math.max(.5, dist * .1), dist * 3 + N * 3); return { VP: BM.mul(Pm, V), eye: e };
  }
  function toScreen(p) { const q = BM.xf(VP, p); return [(q[0] * .5 + .5) * CW, (1 - (q[1] * .5 + .5)) * CH]; }
  function ray(px, py) { const nx = px / CW * 2 - 1, ny = 1 - py / CH * 2; const a = BM.xf(IVP, [nx, ny, -1]), b = BM.xf(IVP, [nx, ny, 1]); const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d); return { o: a, d: d.map(v => v / l) }; }
  function boxHit(o, d, mn, mx) { let t0 = -1e9, t1 = 1e9, ax = -1, sg = 0; for (let i = 0; i < 3; i++) { if (Math.abs(d[i]) < 1e-9) { if (o[i] < mn[i] || o[i] > mx[i]) return null; continue; } let a = (mn[i] - o[i]) / d[i], b = (mx[i] - o[i]) / d[i], s = -1; if (a > b) { [a, b] = [b, a]; s = 1; } if (a > t0) { t0 = a; ax = i; sg = s; } if (b < t1) t1 = b; if (t0 > t1) return null; } return t0 > 0 ? { t: t0, ax, sg } : null; }
  const aabb = b => { const [W, D] = dimsOf(b.t, b.r); return [[b.x, b.z * ZU, b.y], [b.x + W, (b.z + P[b.t].h) * ZU, b.y + D]]; };
  function hitAt(px, py, skip) {
    const { o, d } = ray(px, py); let best = null;
    for (const b of bricks) { if (b === skip) continue; const [mn, mx] = aabb(b); const h = boxHit(o, d, mn, mx); if (h && (!best || h.t < best.t)) best = { ...h, kind: 'brick', b }; }
    if (d[1] < 0) { const t = -o[1] / d[1], x = o[0] + d[0] * t, z = o[2] + d[2] * t; if (x >= 0 && z >= 0 && x < N && z < N && (!best || t < best.t)) best = { t, kind: 'plate', ax: 1, sg: 1 }; }
    if (best) best.p = [o[0] + d[0] * best.t, o[1] + d[1] * best.t, o[2] + d[2] * best.t];
    return best;
  }
  function spotFor(t, r, hit, skip) {
    if (!hit) return null; const [W, D] = dimsOf(t, r), h = P[t].h, p = hit.p; let cx, cy, z0, nx = 0, nz = 0;
    if (hit.kind === 'plate') { cx = Math.floor(p[0]); cy = Math.floor(p[2]); z0 = 0; }
    else if (hit.ax === 1) { cx = Math.floor(Math.min(N - .01, Math.max(0, p[0]))); cy = Math.floor(Math.min(N - .01, Math.max(0, p[2]))); z0 = hit.sg > 0 ? hit.b.z + P[hit.b.t].h : Math.max(0, hit.b.z - h); }
    else { if (hit.ax === 0) nx = hit.sg; else nz = hit.sg; cx = Math.floor(p[0] + nx * .5); cy = Math.floor(p[2] + nz * .5); z0 = Math.max(hit.b.z, Math.min(hit.b.z + P[hit.b.t].h - 1, Math.floor(p[1] / ZU + 1e-6))); }
    let x = cx - Math.floor((W - 1) / 2), y = cy - Math.floor((D - 1) / 2);
    if (nx > 0) x = cx; if (nx < 0) x = cx - W + 1; if (nz > 0) y = cy; if (nz < 0) y = cy - D + 1;
    x = Math.max(0, Math.min(N - W, x)); y = Math.max(0, Math.min(N - D, y));
    let z = z0, found = !overlaps(W, D, h, x, y, z, skip);
    if (!found) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1], [2, 0], [-2, 0], [0, 2], [0, -2]]) { const xx = x + dx, yy = y + dy; if (!overlaps(W, D, h, xx, yy, z, skip)) { x = xx; y = yy; found = true; break; } }
    if (!found) { z = z0; while (z + h <= MAXZ && overlaps(W, D, h, x, y, z, skip)) z++; if (z + h > MAXZ) return null; }
    while (z > 0 && !supported(W, D, x, y, z, skip) && !overlaps(W, D, h, x, y, z - 1, skip)) z--;
    return { t, r, x, y, z };
  }

  // ---- drawing ----
  let held = null, ghost = null, sel = null, moveTap = false, aimOn = false, aimHit = null, lpT = 0;   // sel: placed piece with the menu open; aimOn: show where the picked piece goes (bricks4)   // held: {t,r,c,from}; ghost: spot to show while dragging
  const colv = c => hex3(c);
  function drawScene(list, opt = {}) {
    R.opaque(); if (opt.plate !== false) R.drawMesh(plateMesh, opt.I || I16, [1, 1, 1]);
    const now = performance.now(), tr = [];
    for (const b of list) {
      const p = P[b.t]; let y = b.z * ZU; if (b.t0) { const k = Math.min(1, (now - b.t0) / 170); y += (1 - k) * (1 - k) * ZU * 4; if (k >= 1) b.t0 = 0; }
      const M = brickM(b.x, b.y, y, b.r, p.w, p.d), m = mesh(b.t), cv = colv(b.c), glow = b === sel ? .26 + .12 * Math.sin(now / 160) : b === flashB ? .35 * Math.max(0, 1 - (now - flashT) / 350) : 0;
      if (TRANS.has(b.c)) tr.push({ m, M, cv, a: .58, part: 0, d: b }); else R.drawMesh(m, M, cv, 1, glow);
      if (m.g) tr.push({ m, M, cv, a: 1, part: 1, d: b });
    }
    const gs = opt.ghosts || [];
    for (const g of gs) { const p = P[g.t], M = brickM(g.x, g.y, g.z * ZU + .02, g.r, p.w, p.d), m = mesh(g.t); tr.push({ m, M, cv: colv(g.c), a: g.a, glow: g.glow, part: 0, d: g, top: 1 }); if (m.g) tr.push({ m, M, cv: colv(g.c), a: g.a, part: 1, d: g, top: 1 }); }
    if (tr.length) { const e = opt.eye || EYE; for (const q of tr) { const [mn, mx] = q.d.x !== undefined ? aabbOf(q.d) : [[0, 0, 0], [0, 0, 0]]; q.dist = -Math.hypot((mn[0] + mx[0]) / 2 - e[0], (mn[1] + mx[1]) / 2 - e[1], (mn[2] + mx[2]) / 2 - e[2]) - (q.top ? 1e4 : 0); } tr.sort((a, b) => a.dist - b.dist);
      R.trans(); for (const q of tr) R.drawMesh(q.m, q.M, q.cv, q.a, q.glow || 0, q.part); R.opaque(); }
  }
  const aabbOf = g => { const [W, D] = dimsOf(g.t, g.r); return [[g.x, g.z * ZU, g.y], [g.x + W, (g.z + P[g.t].h) * ZU, g.y + D]]; };
  const I16 = (() => { const m = new Float32Array(16); m[0] = m[5] = m[10] = m[15] = 1; return m; })();
  let flashB = null, flashT = 0;
  function frame() {
    raf = 0; if (!alive || !R) return; if (R.lost()) return;
    let moving = false; for (const k of ['yaw', 'pitch', 'zoom', 'tx', 'tz', 'ty']) { const d = camT[k] - cam[k]; if (Math.abs(d) > (k === 'zoom' ? .002 : .05)) { cam[k] += d * .22; moving = true; } else cam[k] = camT[k]; }
    if (plateN !== N) buildPlate();
    { let top = 0; for (const b of bricks) top = Math.max(top, (b.z + P[b.t].h) * ZU); const want = Math.min(top * .42, N * .3); if (Math.abs(want - camT.ty) > .05) { camT.ty = want; } }
    const m = camMats(); VP = m.VP; IVP = BM.inv(VP); EYE = m.eye;
    R.screen(); R.frame(glc.width, glc.height, VP, EYE, [0, 0, 0, 0]);
    const gs = []; const now = performance.now();
    if (guide && guide.steps[guide.i]) { const s = guide.steps[guide.i]; gs.push({ ...s, a: .42 + .2 * Math.sin(now / 200), glow: .25 + .15 * Math.sin(now / 200) }); }
    if (ghost) gs.push({ ...ghost, c: held.c, a: .55, glow: .15 });
    const ag = aimGhost(); if (ag) gs.push({ ...ag, c: color, a: .5 + .12 * Math.sin(now / 220), glow: .2 });
    drawScene(bricks, { ghosts: gs });
    fxg.clearRect(0, 0, CW, CH); if (FX.n) FX.step(fxg);
    if (sel && !bricks.includes(sel)) closeMenu(); else if (sel) placeMenu();
    syncRot();
    if (moving || sel || ag || FX.n || guide || bricks.some(b => b.t0) || (flashB && now - flashT < 400)) kick();
  }
  function kick() { if (!raf && alive) raf = requestAnimationFrame(frame); }
  function burst(b, n = 8) { if (!VP) return; const [mn, mx] = aabbOf(b); const s = toScreen([(mn[0] + mx[0]) / 2, mx[1], (mn[2] + mx[2]) / 2]); FX.add(s[0], s[1], TRANS.has(b.c) ? '#80c6ce' : b.c === '#ffffff' ? '#b3dde2' : b.c, n, BIG ? 1 : .7); }
  function hint(t, ms = 1800) { hintEl.textContent = t; hintEl.style.opacity = t ? 1 : 0; clearTimeout(hint.t); if (t) hint.t = setTimeout(() => hintEl.style.opacity = 0, ms); }

  // ---- actions ----
  function addBrick(s, c, undoable = true) { if (overlaps(...dimsOf(s.t, s.r), P[s.t].h, s.x, s.y, s.z)) { S.boing(); return null; } if (undoable) pushUndo(); const b = { id: uid++, t: s.t, x: s.x, y: s.y, z: s.z, r: s.r, c, t0: performance.now() }; bricks.push(b); mark(b, b); lastB = b; S.snap(); burst(b); changed(); checkGuide(b); kick(); return b; }
  function removeBrick(b, undoable = true) { if (undoable) pushUndo(); mark(b, null); bricks = bricks.filter(x => x !== b); if (lastB === b) lastB = null; changed(); kick(); }
  function rotateBrick(b) { const [W0, D0] = dimsOf(b.t, b.r); mark(b, null); for (let k = 1; k <= 3; k++) { if (k === 2 && P[b.t].sym) continue; const r = (b.r + k) & 3, [W, D] = dimsOf(b.t, r); let x = b.x + Math.trunc((W0 - W) / 2), y = b.y + Math.trunc((D0 - D) / 2); x = Math.max(0, Math.min(N - W, x)); y = Math.max(0, Math.min(N - D, y)); if (!overlaps(W, D, P[b.t].h, x, y, b.z)) { pushUndo(); b.r = r; b.x = x; b.y = y; mark(b, b); flashB = b; flashT = performance.now(); S.click(); changed(); checkGuide(b); kick(); return true; } } mark(b, b); S.boing(); return false; }
  function clearAll() { cancelMoveTap(); closeMenu(); if (!bricks.length) return; pushUndo(); S.thud(); for (const b of bricks.slice(0, 40)) burst(b, 3); bricks = []; reindex(); lastB = null; changed(); if (guide) { guide.i = 0; syncGuide(); } kick(); }

  // ---- rotate + placed-piece menu (bricks4-20261108) ----
  const ICMOVE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/></svg>';
  const ICX = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  const rotEl = cvBox.querySelector('.bq-rot'), menuEl = cvBox.querySelector('.bq-menu');
  menuEl.innerHTML = `<button data-mm="rot" aria-label="Rotate this piece">${TKI.turn}Rotate</button><button data-mm="move" aria-label="Move this piece">${ICMOVE}Move</button><button data-mm="del" aria-label="Remove this piece">${TKI.trash}Remove</button><button data-mm="x" aria-label="Close">${ICX}</button>`;
  menuEl.addEventListener('pointerdown', e => e.stopPropagation());
  menuEl.querySelector('[data-mm=rot]').onclick = () => doRotate();
  menuEl.querySelector('[data-mm=move]').onclick = () => { if (sel) startMoveTap(sel); };
  menuEl.querySelector('[data-mm=del]').onclick = () => { const b = sel; if (!b) return; closeMenu(); burst(b, 12); S.whoosh(); removeBrick(b); if (guide) syncGuide(); };
  menuEl.querySelector('[data-mm=x]').onclick = () => { S.click(); closeMenu(); };
  rotEl.onclick = () => doRotate();
  function viewHit() { const h = hitAt(CW / 2, CH * .52); return h || { kind: 'plate', p: [N / 2, 0, N / 2], ax: 1, sg: 1 }; }
  function freeSpot(t, r) { const { o, d } = ray(CW / 2, CH * .55); let cx = N / 2, cy = N / 2; if (d[1] < -1e-6) { const k = -o[1] / d[1]; cx = o[0] + d[0] * k; cy = o[2] + d[2] * k; } const [W, D] = dimsOf(t, r), h = P[t].h; cx = Math.round(Math.max(0, Math.min(N - W, cx - W / 2))); cy = Math.round(Math.max(0, Math.min(N - D, cy - D / 2)));
    for (let rad = 0; rad < N; rad++) for (let i = -rad; i <= rad; i++) for (let j = -rad; j <= rad; j++) { if (Math.max(Math.abs(i), Math.abs(j)) !== rad) continue; const x = cx + i, y = cy + j; if (!overlaps(W, D, h, x, y, 0)) return { t, r, x, y, z: 0 }; } return null; }
  function aimGhost() { if (!armed || !aimOn || held || ROOT.classList.contains('easy') || !P[armed] || !VP) return null; let g = aimHit ? spotFor(armed, trayRot, aimHit, null) : freeSpot(armed, trayRot); if (g && guide) g = snapToStep(g, 1); return g; }
  function spinRot() { rotEl.classList.add('spin'); clearTimeout(spinRot.t); spinRot.t = setTimeout(() => rotEl.classList.remove('spin'), 260); }
  function doRotate() {
    if (moveTap && held) { held.r = (held.r + 1) & 3; const g = ghost ? spotFor(held.t, held.r, { kind: 'plate', p: [ghost.x + .5, 0, ghost.y + .5], ax: 1, sg: 1 }, null) : null; if (g) ghost = g; S.click(); spinRot(); kick(); return; }
    if (sel && bricks.includes(sel)) { rotateBrick(sel); spinRot(); kick(); return; }
    if (armed) { trayRot = (trayRot + 1) & 3; aimOn = true; S.click(); spinRot(); markTray(); drawFloat(); kick(); return; }
    if (lastB && bricks.includes(lastB)) { openMenu(lastB); rotateBrick(lastB); spinRot(); return; }
    S.boing(); hint(CFG.rotIdleHint || 'Pick a piece below, or tap a piece on the plate', 2200);
  }
  function openMenu(b) { if (!b || !bricks.includes(b)) return; if (moveTap) cancelMoveTap(); sel = b; S.click(); menuEl.classList.add('show'); ROOT.classList.add('bqmenu'); placeMenu(); kick(); }
  function closeMenu() { if (!sel && !menuEl.classList.contains('show')) return; sel = null; menuEl.classList.remove('show'); ROOT.classList.remove('bqmenu'); kick(); }
  function placeMenu() { if (!sel || !VP) return; const [mn, mx] = aabbOf(sel), s = toScreen([(mn[0] + mx[0]) / 2, mx[1], (mn[2] + mx[2]) / 2]); const w = menuEl.offsetWidth || 300, hh = menuEl.offsetHeight || 80;
    const x = Math.max(w / 2 + 6, Math.min(CW - w / 2 - 6, s[0])), below = s[1] - hh - 20 < 70; menuEl.classList.toggle('below', below); const y = below ? Math.min(CH - hh - 20, toScreen([(mn[0] + mx[0]) / 2, mn[1], (mn[2] + mx[2]) / 2])[1]) : s[1];
    menuEl.style.left = x + 'px'; menuEl.style.top = y + 'px'; }
  function syncRot() { const on = !!(armed || sel || moveTap); if (rotEl.classList.contains('idle') === on) rotEl.classList.toggle('idle', !on); }
  function startMoveTap(b) { closeMenu(); pushUndo(); mark(b, null); bricks = bricks.filter(q => q !== b); held = { t: b.t, r: b.r, c: b.c, from: b }; ghost = { t: b.t, r: b.r, x: b.x, y: b.y, z: b.z }; moveTap = true; S.click(); hint(CFG.moveHint || 'Tap where it should go', 2600); kick(); }
  function finishMove(sp) { const b = held.from; b.x = sp.x; b.y = sp.y; b.z = sp.z; b.r = sp.r; b.t0 = performance.now(); bricks.push(b); mark(b, b); lastB = b; S.snap(); burst(b); changed(); held = null; ghost = null; moveTap = false; checkGuide(b); kick(); }
  function cancelMoveTap() { if (!moveTap) return; const b = held && held.from; if (b) { bricks.push(b); mark(b, b); undoS.pop(); } held = null; ghost = null; moveTap = false; kick(); }
  // ---- input on the scene ----
  const ptr = new Map(); let press = null, gest = null;
  const pos = e => { const r = glc.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const LIFT = e => e.pointerType === 'mouse' ? 0 : (BIG ? 44 : 36);
  glc.addEventListener('pointerdown', e => {
    if (!R) return; try { glc.setPointerCapture && glc.setPointerCapture(e.pointerId); } catch (er) { } const [x, y] = pos(e); ptr.set(e.pointerId, { x, y });
    if (ptr.size === 2) { if (press && press.mode === 'move') cancelMove(); press = null; const [a, b] = [...ptr.values()]; gest = { d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2, zoom: camT.zoom, tx: camT.tx, tz: camT.tz, yaw: camT.yaw, ang: Math.atan2(b.y - a.y, b.x - a.x) }; clearTimeout(lpT); return; }
    if (ptr.size > 2) return;
    const h = hitAt(x, y); press = { x, y, id: e.pointerId, hit: h, b: h && h.kind === 'brick' ? h.b : null, mode: null, lift: LIFT(e), ghostHit: guideHit(x, y) };
    clearTimeout(lpT); if (press.b && !moveTap) { const pr0 = press; lpT = setTimeout(() => { if (press === pr0 && !pr0.mode && alive) { pr0.lp = true; openMenu(pr0.b); } }, 480); }
  });
  glc.addEventListener('pointermove', e => {
    const p = ptr.get(e.pointerId); if (!p) return; const [x, y] = pos(e); p.x = x; p.y = y;
    if (gest && ptr.size >= 2) { const [a, b] = [...ptr.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      { const an = Math.atan2(b.y - a.y, b.x - a.x); let da = an - gest.ang; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI; if (Math.abs(da) > .85 && (armed || sel || moveTap)) { gest.ang = an; doRotate(); } }
      camT.zoom = cam.zoom = Math.max(.55, Math.min(4, gest.zoom * d / Math.max(20, gest.d)));
      if (mode3d) { camT.yaw = cam.yaw = gest.yaw - (mx - gest.mx) * .35; }
      else { const s = baseDist() / cam.zoom / CH * .55, yaw = cam.yaw * Math.PI / 180, dx = (mx - gest.mx) * s, dy = (my - gest.my) * s;
        camT.tx = cam.tx = Math.max(-N / 2, Math.min(N / 2, gest.tx - dx * Math.cos(yaw) - dy * Math.sin(yaw))); camT.tz = cam.tz = Math.max(-N / 2, Math.min(N / 2, gest.tz + dx * Math.sin(yaw) - dy * Math.cos(yaw))); }
      kick(); return; }
    if (!press || press.id !== e.pointerId) return;
    if (!press.mode && Math.hypot(x - press.x, y - press.y) > 10) {
      clearTimeout(lpT);
      if (press.lp) press.mode = 'none';
      else if (moveTap) press.mode = 'aimmove';
      else if (press.b) { closeMenu(); const b = press.b; held = { t: b.t, r: b.r, c: b.c, from: b }; pushUndo(); mark(b, null); bricks = bricks.filter(q => q !== b); press.mode = 'move'; trashEl.classList.add('show'); S.click(); }
      else if (mode3d) press.mode = 'orbit'; else if (armed) { press.mode = 'aim'; closeMenu(); } else press.mode = 'none';
      press.lx = press.x; press.ly = press.y;
    }
    if (press.mode === 'move' || press.mode === 'aimmove') { ghost = spotFor(held.t, held.r, hitAt(x, y - press.lift), null); kick(); }
    if (press.mode === 'aim') { aimOn = true; aimHit = hitAt(x, y - press.lift); kick(); }
    if (press.mode === 'orbit') { camT.yaw = cam.yaw = cam.yaw - (x - press.lx) * .4; camT.pitch = cam.pitch = Math.max(6, Math.min(89, cam.pitch + (y - press.ly) * .3)); press.lx = x; press.ly = y; kick(); }
  });
  function cancelMove() { if (held && held.from) { const b = held.from; bricks.push(b); mark(b, b); undoS.pop(); } held = null; ghost = null; trashEl.classList.remove('show'); kick(); }
  function endPtr(e, cancel) {
    if (!ptr.has(e.pointerId)) return; ptr.delete(e.pointerId); if (ptr.size < 2) gest = null;
    if (!press || press.id !== e.pointerId) return; const pr = press; press = null; clearTimeout(lpT); const [x, y] = pos(e);
    if (pr.lp) return;
    if (pr.mode === 'aimmove' || (moveTap && !pr.mode && !cancel)) { const sp = cancel ? null : spotFor(held.t, held.r, pr.mode ? hitAt(x, y - pr.lift) : pr.hit, null); if (sp) finishMove(sp); else { S.boing(); } kick(); return; }
    if (pr.mode === 'aim') { if (cancel) return; let sp = spotFor(armed, trayRot, hitAt(x, y - pr.lift), null); if (sp && guide) sp = snapToStep(sp, 1); if (sp) { addBrick(sp, color); aimOn = false; } else S.boing(); kick(); return; }
    if (pr.mode === 'move') { trashEl.classList.remove('show'); const b = held.from; const sp = cancel ? null : spotFor(held.t, held.r, hitAt(x, y - pr.lift), null);
      if (sp) { b.x = sp.x; b.y = sp.y; b.z = sp.z; b.t0 = performance.now(); bricks.push(b); mark(b, b); lastB = b; S.snap(); burst(b); changed(); checkGuide(b); }
      else if (!cancel && !hitAt(x, y)) { S.whoosh(); const s = toScreen([b.x + .5, b.z * ZU, b.y + .5]); FX.add(x, y, b.c, 10, 1); changed(); if (lastB === b) lastB = null; }
      else { bricks.push(b); mark(b, b); undoS.pop(); S.boing(); }
      held = null; ghost = null; kick(); return; }
    if (cancel || pr.mode) return;
    // a tap
    if (sel) { if (pr.b === sel) { doRotate(); return; } if (pr.b && !armed) { openMenu(pr.b); return; } closeMenu(); return; }
    if (guide && pr.ghostHit) { placeStep(); aimOn = false; return; }
    if (armed) { let sp = spotFor(armed, trayRot, pr.hit, null); if (sp && guide) sp = snapToStep(sp, 1); if (sp) { const s = guide && guide.steps[guide.i]; const b = addBrick(sp, color); aimOn = false; if (b && s && s.t === b.t && guide.steps[guide.i] === s && Math.abs(b.x - s.x) <= 1 && Math.abs(b.y - s.y) <= 1 && b.z === s.z) hint(CFG.rotHint || 'Tap Rotate to turn it like the glow', 2200); } else S.boing(); return; }
    if (pr.b) { openMenu(pr.b); return; }
    hint(CFG.tapHint);
  }
  glc.addEventListener('pointerup', e => endPtr(e, false)); glc.addEventListener('pointercancel', e => endPtr(e, true));
  glc.addEventListener('wheel', e => { e.preventDefault(); camT.zoom = Math.max(.55, Math.min(4, camT.zoom * (e.deltaY < 0 ? 1.12 : 1 / 1.12))); kick(); }, { passive: false });
  // ---- tray: tap to pick (then tap the plate), or drag a piece up onto the plate ----
  let tp = null;
  function onTrayDown(e, t) { tp = { t, x: e.clientX, y: e.clientY, id: e.pointerId, drag: false }; }
  function trayMove(e) {
    if (!tp || e.pointerId !== tp.id) return;
    if (!tp.drag && (tp.y - e.clientY > 14 || Math.hypot(e.clientX - tp.x, e.clientY - tp.y) > 40 && Math.abs(tp.y - e.clientY) > Math.abs(e.clientX - tp.x) * .7)) { tp.drag = true; closeMenu(); if (moveTap) cancelMoveTap(); held = { t: tp.t, r: trayRot, c: color, from: null }; drawFloat(); S.click(); }
    if (!tp.drag) return; e.preventDefault && e.preventDefault();
    const r = glc.getBoundingClientRect(), lift = LIFT(e), inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    ghost = inside ? spotFor(held.t, held.r, hitAt(e.clientX - r.left, e.clientY - r.top - lift), null) : null; if (ghost && guide) ghost = snapToStep(ghost);
    floatEl.style.display = inside && ghost ? 'none' : 'block'; floatEl.style.left = e.clientX + 'px'; floatEl.style.top = (e.clientY - lift) + 'px'; kick();
  }
  function trayUp(e, cancel) {
    if (!tp || e.pointerId !== tp.id) return; const T = tp; tp = null; floatEl.style.display = 'none';
    if (T.drag) { const g = ghost; ghost = null; held = null; if (g && !cancel) addBrick(g, color); kick(); return; }
    if (cancel) return;
    // tap: pick or unpick
    closeMenu(); if (armed === T.t) { armed = null; aimOn = false; } else { armed = T.t; aimOn = true; aimHit = null; if (guide && guide.steps[guide.i] && guide.steps[guide.i].t === T.t) trayRot = guide.steps[guide.i].r; hint(CFG.armHint, 2200); }
    S.click(); markTray(); drawFloat();
  }
  const winMove = e => trayMove(e), winUp = e => trayUp(e, false), winCancel = e => { if (tp && tp.drag) trayUp(e, true); else tp = null; };
  window.addEventListener('pointermove', winMove, { passive: false }); window.addEventListener('pointerup', winUp); window.addEventListener('pointercancel', winCancel);
  function drawFloat() { if (!held) return; renderThumb(floatEl, [{ t: held.t, x: 0, y: 0, z: 0, r: held.r, c: held.c }], { plate: false, pitch: 32 }); }

  // ---- thumbnails (rendered with the same GL context into an offscreen target) ----
  function renderThumb(cnv, list, o = {}) {
    if (!R || !list.length && o.plate === false) return; const w = cnv.width, h = cnv.height; R.target(w, h);
    let mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9]; for (const b of list) { const [a, c] = aabbOf(b); for (let i = 0; i < 3; i++) { mn[i] = Math.min(mn[i], a[i]); mx[i] = Math.max(mx[i], c[i]); } }
    const nn = o.n || N; if (o.plate !== false) { if (o.fit && list.length) { const m = 2; mn = [Math.max(0, mn[0] - m), -.4, Math.max(0, mn[2] - m)]; mx = [Math.min(nn, mx[0] + m), Math.max(1.5, mx[1]), Math.min(nn, mx[2] + m)]; } else { mn = [0, -.4, 0]; mx = [nn, Math.max(1.5, mx[1] || 0), nn]; } }
    const c = [(mn[0] + mx[0]) / 2, (mn[1] + mx[1]) / 2, (mn[2] + mx[2]) / 2], yaw = (o.yaw ?? 32) * Math.PI / 180, pit = (o.pitch ?? 30) * Math.PI / 180, dd = 80;
    const e = [c[0] + dd * Math.cos(pit) * Math.sin(yaw), c[1] + dd * Math.sin(pit), c[2] + dd * Math.cos(pit) * Math.cos(yaw)], V = BM.look(e, c);
    let l = 1e9, rr = -1e9, bb = 1e9, tt = -1e9; for (const X of [mn[0], mx[0]]) for (const Y of [mn[1], mx[1]]) for (const Z of [mn[2], mx[2]]) { const q = BM.xf(V, [X, Y, Z]); l = Math.min(l, q[0]); rr = Math.max(rr, q[0]); bb = Math.min(bb, q[1]); tt = Math.max(tt, q[1]); }
    const pad = o.pad ?? 1.1, cx = (l + rr) / 2, cy = (bb + tt) / 2; let hw = (rr - l) / 2 * pad, hh = (tt - bb) / 2 * pad; if (hw / hh > w / h) hh = hw * h / w; else hw = hh * w / h;
    const VPt = BM.mul(BM.ortho(cx - hw, cx + hw, cy - hh, cy + hh, 1, 200), V);
    R.frame(w, h, VPt, e, o.bg || [0, 0, 0, 0]);
    const keepN = N; if (o.plate !== false && nn !== N) { N = nn; buildPlate(); }
    drawScene(list, { plate: o.plate !== false, eye: e });
    if (o.plate !== false && keepN !== N) { N = keepN; buildPlate(); }
    R.readTo(cnv, w, h); R.screen();
  }
  // ---- palette, categories, tray ----
  function buildPal() { palEl.innerHTML = COLS.map(c => `<button class="bq-sw${c.t ? ' tr' : ''}${c.c === color ? ' on' : ''}" data-c="${c.c}" style="background:${c.c}${c.t ? ';opacity:.8' : ''}" aria-label="${c.n}"></button>`).join('');
    palEl.querySelectorAll('.bq-sw').forEach(b => b.onclick = () => { color = b.dataset.c; S.click(); palEl.querySelectorAll('.bq-sw').forEach(x => x.classList.toggle('on', x === b)); trayIcons(); if (held) drawFloat(); }); }
  function buildCats() { if (!catEl) return; catEl.innerHTML = CFG.cats.map(c => `<button class="bq-cat${c.id === cat ? ' on' : ''}" data-cat="${c.id}" aria-label="${c.name}"><canvas width="88" height="88"></canvas>${c.name}</button>`).join('');
    catEl.querySelectorAll('.bq-cat').forEach(b => { const c = CFG.cats.find(x => x.id === b.dataset.cat); renderThumb(b.querySelector('canvas'), [{ t: c.ic, x: 0, y: 0, z: 0, r: 0, c: BRAND ? '#3fa9b5' : (CFG.catCol[c.id] || '#e3242b') }], { plate: false });
      b.onclick = () => { setCat(c.id); S.click(); }; }); }
  function setCat(id) { cat = id; if (catEl) catEl.querySelectorAll('.bq-cat').forEach(x => x.classList.toggle('on', x.dataset.cat === id)); buildTray(); trayEl.scrollLeft = 0; }
  function buildTray() { const ids = LIB.order.filter(id => cat === 'all' || P[id].cat === cat); const it = BIG ? 96 : 74;
    trayEl.innerHTML = ids.map(id => `<button class="bq-it${armed === id ? ' on' : ''}" data-t="${id}" aria-label="${P[id].name}"><canvas width="${it * 2}" height="${it * 2}"></canvas></button>`).join('');
    trayEl.querySelectorAll('.bq-it').forEach(b => { b.addEventListener('pointerdown', e => onTrayDown(e, b.dataset.t)); b.addEventListener('contextmenu', e => e.preventDefault()); });
    trayIcons(); markWant(); }
  function trayIcons() { if (!R) return; trayEl.querySelectorAll('.bq-it').forEach(b => { const t = b.dataset.t, c = b.querySelector('canvas'); const big = P[t].h * ZU > 3.5 ? 26 : 32; renderThumb(c, [{ t, x: 0, y: 0, z: 0, r: armed === t ? trayRot : 0, c: color }], { plate: false, pitch: big }); }); }
  function markTray() { trayEl.querySelectorAll('.bq-it').forEach(b => b.classList.toggle('on', b.dataset.t === armed)); trayIcons(); }
  function markWant() { const s = guide && guide.steps[guide.i]; trayEl.querySelectorAll('.bq-it').forEach(b => b.classList.toggle('want', !!s && b.dataset.t === s.t)); }
  // side buttons
  const sideEl = cvBox.querySelector('.bq-side'), d3El = cvBox.querySelector('.bq-3d');
  sideEl.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { S.click(); const o = b.dataset.o;
    if (o === 'turn') doRotate();
    if (o === 'undo') undo();
    if (o === 'spin') { spinN++; camT.yaw = S0.yaw + spinN * 90; S.whoosh(); kick(); }
    if (o === 'zin') { camT.zoom = Math.min(4, camT.zoom * 1.25); kick(); } if (o === 'zout') { camT.zoom = Math.max(.55, camT.zoom / 1.25); kick(); }
    if (o === 'up') { camT.pitch = Math.min(89, camT.pitch + 15); kick(); } if (o === 'dn') { camT.pitch = Math.max(6, camT.pitch - 15); kick(); }
    if (o === 'plate') { const i = CFG.plates.indexOf(N), nx = CFG.plates[(i + 1) % CFG.plates.length]; if (bricks.some(q => { const [W, D] = dimsOf(q.t, q.r); return q.x + W > nx || q.y + D > nx; })) { S.boing(); hint(CFG.plateHint, 2400); return; } setPlate(nx); }
  });
  d3El.querySelectorAll('[data-side]').forEach(b => b.onclick = () => { S.whoosh(); const s = SIDES.find(x => x.id === b.dataset.side); let y = s.yaw; while (y - camT.yaw > 180) y -= 360; while (camT.yaw - y > 180) y += 360; camT.yaw = y; camT.pitch = s.pitch; camT.tx = camT.tz = 0; kick(); });
  d3El.querySelector('[data-o=left2]').onclick = () => { S.click(); camT.yaw -= 45; kick(); }; d3El.querySelector('[data-o=right2]').onclick = () => { S.click(); camT.yaw += 45; kick(); };
  function setPlate(n) { N = n; localStorage.setItem(`rp:${CFG.id}:plate`, n); const pb = sideEl.querySelector('[data-o=plate]'); if (pb) pb.textContent = n; camT.tx = camT.tz = 0; changed(); kick(); }
  function set3d(on) { mode3d = on; ROOT.classList.toggle('in3d', on); b3d.classList.toggle('on', on);
    if (on) { camT.pitch = 22; camT.yaw = cam.yaw; hint(CFG.hint3d, 2600); } else { camT.yaw = S0.yaw + spinN * 90; camT.pitch = S0.pitch; camT.tx = camT.tz = 0; camT.zoom = 1; } S.whoosh(); kick(); }

  // ---- build a model: step-by-step glowing guide ----
  let gEl = null;
  // easy build (bricks3-20261108): tap Next and the next piece goes on by itself; remembered on this device
  const EK = `rp:${CFG.id}:easy`; let easy = false; try { easy = localStorage.getItem(EK) === '1'; } catch (e) { }
  function setEasy(v) { easy = !!v; try { localStorage.setItem(EK, easy ? '1' : '0'); } catch (e) { } }
  const ICSELF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11V5a1.5 1.5 0 0 1 3 0v5m0-1a1.5 1.5 0 0 1 3 0v1m0 0a1.5 1.5 0 0 1 3 0v4a6 6 0 0 1-6 6h-1a6 6 0 0 1-4.7-2.3L4.6 15a1.5 1.5 0 0 1 2.3-1.9L9 15"/></svg>';
  const nextEl = cvBox.querySelector('.bq-next');
  if (nextEl) nextEl.onclick = () => { if (!guide || !guide.easy || !guide.steps[guide.i]) return; placeStep(); };
  function setEasyCls(on) { if (ROOT.classList.contains('easy') !== on) { ROOT.classList.toggle('easy', on); if (!on) { camT.zoom = 1; camT.tx = camT.tz = 0; if (!mode3d) camT.pitch = S0.pitch; } size(); if (!on) trayIcons(); } }
  function stepSeen(s, c) { const { eye } = camMats(c); const [mn, mx] = aabbOf(s);
    for (const p of [[(mn[0] + mx[0]) / 2, (mn[1] + mx[1]) / 2, (mn[2] + mx[2]) / 2], [(mn[0] + mx[0]) / 2, mx[1] - .02, (mn[2] + mx[2]) / 2]]) {
      const d0 = [p[0] - eye[0], p[1] - eye[1], p[2] - eye[2]], Ln = Math.hypot(...d0), d = d0.map(v => v / Ln); let hid = false;
      for (const b of bricks) { const [a, z] = aabb(b), h = boxHit(eye, d, a, z); if (h && h.t < Ln - .3) { hid = true; break; } }
      if (!hid) return true; }
    return false; }
  function easyCam() { if (!guide || !guide.easy) return; const s = guide.steps[guide.i]; if (!s || stepSeen(s, camT)) return;
    for (const dy of [90, -90, 180]) { const c = { ...camT, yaw: camT.yaw + dy }; if (stepSeen(s, c)) { camT.yaw = c.yaw; spinN += dy / 90; kick(); return; } }
    for (const p of [62, 80]) for (const dy of [0, 90, -90, 180]) { const c = { ...camT, pitch: p, yaw: camT.yaw + dy }; if (stepSeen(s, c)) { camT.pitch = p; camT.yaw = c.yaw; spinN += dy / 90; kick(); return; } } }
  function fitModel(st) { if (!st.length) return; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, top = 0;
    for (const s of st) { const [mn, mx] = aabbOf(s); x0 = Math.min(x0, mn[0]); x1 = Math.max(x1, mx[0]); y0 = Math.min(y0, mn[2]); y1 = Math.max(y1, mx[2]); top = Math.max(top, mx[1]); }
    const ext = Math.max(x1 - x0, y1 - y0, top * 1.2); camT.zoom = Math.max(1, Math.min(2.4, N * .9 / (ext + 3))); camT.tx = (x0 + x1) / 2 - N / 2; camT.tz = (y0 + y1) / 2 - N / 2; kick(); }
  function easyDone(g0) { const y0 = camT.yaw, t0 = performance.now(), D = 2600;
    (function sp() { if (!alive || guide !== g0) return; const k = Math.min(1, (performance.now() - t0) / D), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; camT.yaw = y0 + 360 * e; kick(); if (k < 1) requestAnimationFrame(sp); })();
    setTimeout(() => { if (alive) for (const b of bricks) if (Math.random() < .5) burst(b, 5); }, 800); }
  const sameSpot = (b, s) => b.t === s.t && b.x === s.x && b.y === s.y && b.z === s.z && (P[s.t].sym ? (b.r & 1) === (s.r & 1) : b.r === s.r);
  function guideHit(x, y) { if (!guide || !guide.steps[guide.i] || !VP) return false; const s = guide.steps[guide.i]; const { o, d } = ray(x, y); const [mn, mx] = aabbOf(s); const pad = .25; const h = boxHit(o, d, mn.map(v => v - pad), mx.map(v => v + pad)); if (!h) return false; const hb = hitAt(x, y); return !hb || hb.kind === 'plate' || h.t <= hb.t + .5; }
  function snapToStep(g, keepR) { const s = guide.steps[guide.i]; if (!s || g.t !== s.t) return g; if (keepR && !(P[s.t].sym ? (g.r & 1) === (s.r & 1) : g.r === s.r)) return g; if (Math.abs(g.x - s.x) <= 1 && Math.abs(g.y - s.y) <= 1 && Math.abs(g.z - s.z) <= P[s.t].h) return { ...g, x: s.x, y: s.y, z: s.z, r: s.r }; return g; }
  function checkGuide(b) { if (!guide) return; const s = guide.steps[guide.i]; if (s && sameSpot(b, s)) { b.c = b.c || s.c; advance(); } }
  function placeStep() { const s = guide.steps[guide.i]; if (!s) return; const W = dimsOf(s.t, s.r); if (overlaps(W[0], W[1], P[s.t].h, s.x, s.y, s.z)) { // something is in the way: lift it off
      const inWay = bricks.filter(b => { const [a, c] = aabbOf(b), [e, f] = aabbOf(s); return a[0] < f[0] && c[0] > e[0] && a[1] < f[1] - 1e-6 && c[1] > e[1] + 1e-6 && a[2] < f[2] && c[2] > e[2]; }); pushUndo(); for (const b of inWay) { mark(b, null); bricks = bricks.filter(q => q !== b); } }
    const b = { id: uid++, t: s.t, x: s.x, y: s.y, z: s.z, r: s.r, c: s.c, t0: performance.now() }; pushUndo(); bricks.push(b); mark(b, b); lastB = b; S.snap(); burst(b); changed(); advance(); }
  function advance() { guide.i++; while (guide.steps[guide.i] && bricks.some(b => sameSpot(b, guide.steps[guide.i]))) guide.i++; syncGuide(); if (guide.i >= guide.steps.length) { S.chime(); for (const b of bricks) if (Math.random() < .3) burst(b, 4); K.flash(TKI.star + ' ' + CFG.doneWord, 2200); const g0 = guide; if (g0.easy) easyDone(g0); setTimeout(() => { if (alive && guide === g0) { guide = null; syncGuide(); if (g0.easy && !mode3d) camT.pitch = S0.pitch; } }, 3000); } }
  function syncGuide() { if (!guide) { if (gEl) gEl.remove(); gEl = null; setEasyCls(false); markWant(); kick(); return; }
    while (guide.i > 0 && !bricks.some(b => sameSpot(b, guide.steps[guide.i - 1]))) guide.i--;
    while (guide.steps[guide.i] && bricks.some(b => sameSpot(b, guide.steps[guide.i]))) guide.i++;
    const s = guide.steps[guide.i], n = guide.steps.length, done = guide.i >= n, ez = !!guide.easy;
    setEasyCls(ez); if (nextEl) nextEl.style.visibility = done ? 'hidden' : '';
    if (!gEl) { gEl = document.createElement('div'); gEl.className = 'bq-guide'; cvBox.appendChild(gEl); }
    gEl.innerHTML = `<button class="tk-b soft" data-g="prev" aria-label="Step back">${TKI.prev}</button><div class="bq-gi">${done ? TKI.star : '<canvas width="112" height="112"></canvas>'}<span class="nm">${done ? CFG.doneWord : guide.name}</span><span class="bq-prog"><i style="width:${Math.round(100 * Math.min(guide.i, n) / n)}%"></i></span>${ez ? `<span class="stp">${done ? n + ' of ' + n : 'Step ' + (guide.i + 1) + ' of ' + n}</span>` : `<span>${Math.min(guide.i + (done ? 0 : 1), n)}/${n}</span>`}</div>${done || ez ? '' : `<button class="tk-b soft" data-g="next" aria-label="Next step">${TKI.next}</button>`}<button class="tk-b soft" data-g="x" aria-label="Stop the guide">${TKI.x}</button>`;
    if (s) { renderThumb(gEl.querySelector('canvas'), [{ ...s, x: 0, y: 0, z: 0 }], { plate: false }); if (P[s.t].cat !== cat && CFG.cats) setCat(P[s.t].cat); if (s.c !== color && COLS.some(c => c.c === s.c)) { color = s.c; buildPal(); trayIcons(); } if (armed && armed !== s.t) { armed = null; markTray(); } if (armed === s.t) trayRot = s.r;
      const it = trayEl.querySelector(`[data-t="${s.t}"]`); if (it) { const r = it.getBoundingClientRect(), rr = trayEl.getBoundingClientRect(); if (r.left < rr.left || r.right > rr.right) trayEl.scrollLeft += r.left - rr.left - 20; } }
    gEl.querySelector('[data-g=prev]').onclick = () => { S.click(); const st = guide.steps[guide.i - 1]; if (!st) return; const b = bricks.find(q => sameSpot(q, st)); if (b) removeBrick(b); guide.i = Math.max(0, guide.i - 1); syncGuide(); };
    const nx = gEl.querySelector('[data-g=next]'); if (nx) nx.onclick = () => { S.click(); placeStep(); };
    gEl.querySelector('[data-g=x]').onclick = () => { S.click(); guide = null; syncGuide(); };
    markWant(); kick(); if (ez && !done) easyCam(); }
  const MODELS = CFG.models(KEYC).map(m => ({ ...m, steps: m.steps.filter(s => P[s.t]) }));
  function startModel(id) { const md = MODELS.find(m => m.id === id); if (!md) return; cancelMoveTap(); closeMenu(); if (bricks.length) pushUndo(); bricks = []; reindex(); lastB = null; if (md.n && md.n !== N && CFG.plates.includes(md.n)) setPlate(md.n); else if (md.n > N) setPlate(CFG.plates[CFG.plates.length - 1]);
    guide = { id: md.id, name: md.name, steps: md.steps, i: 0, easy }; armed = null; markTray(); camT.tx = camT.tz = 0; if (easy) fitModel(md.steps); syncGuide(); changed(); kick(); }
  function openModels() {
    const groups = CFG.groups || [{ id: 'all', name: '' }];
    const html = `<div class="bq-cards">${groups.map(g => `${g.name ? `<div class="bq-sec">${g.name}</div>` : ''}${MODELS.filter(m => (m.g || 'all') === g.id).map(m => `<button class="bq-card" data-m="${m.id}" aria-label="${m.name}"><canvas width="320" height="240"></canvas>${m.name}<small>${m.steps.length} ${CFG.pieceWord}</small></button>`).join('')}`).join('')}</div>`;
    const how = `<div class="bq-how"><button data-how="0" class="${easy ? '' : 'on'}" aria-label="Build it myself">${ICSELF}<span>Build it myself<small>Pick each piece and put it on</small></span></button><button data-how="1" class="${easy ? 'on' : ''}" aria-label="Easy build">${TKI.play}<span>Easy build<small>Tap Next, the piece goes on by itself</small></span></button></div>`;
    K.sheet(CFG.modelsTitle, how + html, (card, close) => { const list = [...card.querySelectorAll('[data-m]')]; let i = 0;
      card.querySelectorAll('[data-how]').forEach(b => b.onclick = () => { S.click(); setEasy(b.dataset.how === '1'); card.querySelectorAll('[data-how]').forEach(q => q.classList.toggle('on', q === b)); });
      const step = () => { if (!alive || !card.isConnected) return; for (let k = 0; k < 3 && i < list.length; k++, i++) { const el = list[i], md = MODELS.find(m => m.id === el.dataset.m); renderThumb(el.querySelector('canvas'), md.steps, { n: md.n || N, bg: [0.965, 0.976, 0.976, 1], pad: 1.04, fit: 1 }); } if (i < list.length) requestAnimationFrame(step); };
      step(); list.forEach(el => el.onclick = () => { S.click(); close(); startModel(el.dataset.m); }); });
  }
  // ---- saves (up to 6 on this device) ----
  const SK = `rp:${CFG.id}:saves`; let saves = []; try { saves = JSON.parse(localStorage.getItem(SK) || '[]'); } catch (e) { saves = []; }
  const persist = () => { try { localStorage.setItem(SK, JSON.stringify(saves)); } catch (e) { } };
  function openGallery() {
    const html = `<div class="bq-cards"><button class="bq-card bq-add" data-add aria-label="Save my build">${TKI.save}Save this build</button>${saves.map((s, i) => `<div class="bq-card" data-s="${i}" role="button" aria-label="Open build"><canvas width="320" height="240"></canvas><button class="del" data-del="${i}" aria-label="Delete">${TKI.trash}</button></div>`).join('')}</div>`;
    K.sheet('My builds', html, (card, close) => {
      card.querySelector('[data-add]').onclick = () => { if (!bricks.length) { S.boing(); K.flash(TKI.save + ' ' + CFG.emptyWord); return; } saves.unshift({ v: 2, n: N, at: Date.now(), b: snap() }); if (saves.length > 6) saves.length = 6; persist(); S.chime(); K.flash(TKI.saved + ' Saved'); close(); openGallery(); };
      card.querySelectorAll('[data-s]').forEach(el => { const s = saves[+el.dataset.s]; renderThumb(el.querySelector('canvas'), unsnap(s.b), { n: s.n || N, bg: [0.965, 0.976, 0.976, 1], pad: 1.04, fit: 1 }); el.onclick = ev => { if (ev.target.closest('[data-del]')) return; S.click(); close(); pushUndo(); if (s.n && s.n !== N) setPlate(s.n); guide = null; syncGuide(); bricks = unsnap(s.b); reindex(); changed(); kick(); }; });
      card.querySelectorAll('[data-del]').forEach(el => el.onclick = ev => { ev.stopPropagation(); S.whoosh(); saves.splice(+el.dataset.del, 1); persist(); close(); openGallery(); });
    });
  }
  // ---- start ----
  function start(m) {
    cancelMoveTap(); closeMenu(); guide = null; syncGuide(); if (mode3d) set3d(false); spinN = 0; camT.yaw = S0.yaw; camT.pitch = S0.pitch; camT.zoom = 1; camT.tx = camT.tz = 0; Object.assign(cam, camT);
    if (!bricks.length) { try { const cur = JSON.parse(localStorage.getItem(`rp:${CFG.id}:cur`) || 'null'); if (cur && cur.b && cur.b.length) { if (cur.n && CFG.plates.includes(cur.n)) N = cur.n; bricks = unsnap(cur.b); reindex(); } } catch (e) { } }
    size(); kick(); if (m === 'model') setTimeout(openModels, 60); else if (!bricks.length) hint(CFG.startHint, 2600);
  }
  function drawStartIcons() { const s = ROOT.querySelector('.tk-start'); if (!s || !R) return;
    const f = s.querySelector('[data-ic=free]'), md = s.querySelector('[data-ic=model]'); if (f) renderThumb(f, CFG.iconFree(KEYC), { n: CFG.iconN, pad: 1.0 }); if (md) { const m0 = MODELS.find(m => m.id === CFG.iconModel) || MODELS[0]; renderThumb(md, m0.steps, { n: m0.n || N, pad: 1.0, fit: 1 }); } }
  const _ss = K.showStart; K.showStart = () => { _ss(); drawStartIcons(); };
  if (R) { buildPlate(); size(); buildPal(); buildCats(); buildTray(); }
  K.showStart(); drawStartIcons();
  const onLost = e => { e.preventDefault(); }, onRest = () => { for (const k in MESH) delete MESH[k]; plateMesh = null; plateN = 0; kick(); };
  glc.addEventListener('webglcontextlost', onLost); glc.addEventListener('webglcontextrestored', onRest);
  // test hooks
  stage._bricks = { get bricks() { return bricks; }, get N() { return N; }, get guide() { return guide; }, get cam() { return cam; }, get mode3d() { return mode3d; }, get armed() { return armed; }, get easy() { return easy; }, setEasy, easyNext: () => nextEl && nextEl.click(), get color() { return color; }, LIB, MODELS, COLS,
    P: (x, y, z) => { if (!VP) frame(); return toScreen([x, z * ZU, y]); }, spotFor, hitAt, place: (t, r, x, y, z, c) => addBrick({ t, r, x, y, z }, c || color), startModel, placeStep, set3d, setPlate, frame: () => { raf = 0; frame(); },
    side: id => d3El.querySelector(`[data-side=${id}]`).click(), arm: t => { armed = t; aimOn = true; aimHit = null; markTray(); }, rot: () => trayRot, rotate: doRotate, get sel() { return sel; }, get moveTap() { return moveTap; }, aim: () => aimGhost(), setAim: (x, y) => { aimOn = true; aimHit = { kind: 'plate', p: [x, 0, y], ax: 1, sg: 1 }; kick(); }, openMenu, closeMenu, setCat, undo, clear: clearAll, saves: () => saves };
  return { destroy() { alive = false; cancelAnimationFrame(raf); K.destroy(); window.removeEventListener('pointermove', winMove); window.removeEventListener('pointerup', winUp); window.removeEventListener('pointercancel', winCancel); clearTimeout(dirtyT); try { const lx = R && R.gl.getExtension('WEBGL_lose_context'); lx && lx.loseContext(); } catch (e) { } } };
}

// ---------- Small Bricks pieces (bricks2-20261108): about 100 generic pieces ----------
function smallPieces() {
  const L = makeLib({ ZU: .4, sr: .3, sh: .2, seg: 12 }), { def, brick, slope, ridge, curve, arch, round, panel, door, fence, wheels, figure, animal, flower, tree, sign, studs, body, E } = L, ZU = .4;
  const BR = [[1, 1], [1, 2], [1, 3], [1, 4], [1, 6], [1, 8], [2, 2], [2, 3], [2, 4], [2, 6], [2, 8]];
  for (const [a, b] of BR) def(`b${a}${b}`, `Brick ${a}x${b}`, 'bricks', b, a, 3, brick(b, a, 3));
  def('b44', 'Brick 4x4', 'bricks', 4, 4, 3, brick(4, 4, 3)); def('b116', 'Tall brick 1x1', 'bricks', 1, 1, 9, brick(1, 1, 9)); def('b126', 'Tall brick 1x2', 'bricks', 2, 1, 9, brick(2, 1, 9));
  for (const [a, b] of BR) def(`p${a}${b}`, `Plate ${a}x${b}`, 'plates', b, a, 1, brick(b, a, 1));
  def('p44', 'Plate 4x4', 'plates', 4, 4, 1, brick(4, 4, 1)); def('p66', 'Plate 6x6', 'plates', 6, 6, 1, brick(6, 6, 1)); def('p48', 'Plate 4x8', 'plates', 8, 4, 1, brick(8, 4, 1));
  for (const [a, b] of [[1, 1], [1, 2], [1, 4], [1, 6], [2, 2], [2, 4]]) def(`t${a}${b}`, `Smooth tile ${a}x${b}`, 'plates', b, a, 1, brick(b, a, 1, 'none'));
  def('sl12', 'Slope 1x2', 'slopes', 1, 2, 3, slope(1, 2, 3)); def('sl22', 'Slope 2x2', 'slopes', 2, 2, 3, slope(2, 2, 3)); def('sl42', 'Slope 2x4', 'slopes', 4, 2, 3, slope(4, 2, 3)); def('sl23', 'Gentle slope 2x3', 'slopes', 2, 3, 3, slope(2, 3, 3));
  def('is12', 'Upside-down slope 1x2', 'slopes', 1, 2, 3, slope(1, 2, 3, true)); def('is22', 'Upside-down slope 2x2', 'slopes', 2, 2, 3, slope(2, 2, 3, true)); def('is42', 'Upside-down slope 2x4', 'slopes', 4, 2, 3, slope(4, 2, 3, true));
  def('rg12', 'Roof top 1x2', 'slopes', 1, 2, 3, ridge(1, 3)); def('rg22', 'Roof top 2x2', 'slopes', 2, 2, 3, ridge(2, 3)); def('rg42', 'Roof top 2x4', 'slopes', 4, 2, 3, ridge(4, 3));
  def('cv12', 'Curved slope 1x2', 'slopes', 1, 2, 3, curve(1, 2, 3)); def('cv42', 'Curved slope 2x4', 'slopes', 4, 2, 3, curve(4, 2, 3));
  def('ar13', 'Arch 1x3', 'slopes', 3, 1, 3, arch(3, 1, 3, 1, .9)); def('ar14', 'Arch 1x4', 'slopes', 4, 1, 3, arch(4, 1, 3)); def('ar16', 'Tall arch 1x6', 'slopes', 6, 1, 6, arch(6, 1, 6, 1, 1));
  def('rb11', 'Round brick 1x1', 'bricks', 1, 1, 3, round(.5, 3)); def('rb22', 'Round brick 2x2', 'bricks', 2, 2, 3, round(1, 3, 'studs4')); def('rp22', 'Round plate 2x2', 'plates', 2, 2, 1, round(1, 1, 'studs4'));
  def('cn11', 'Cone 1x1', 'slopes', 1, 1, 3, round(.5, 3, 'stud', .5)); def('cn22', 'Cone 2x2', 'slopes', 2, 2, 6, m => { m.cyl(1, 1, 0, 2.4, .98, .2, 22, null, 'b'); L.stud(m, 1, 1, 2.4); });
  def('dm22', 'Dome 2x2', 'slopes', 2, 2, 3, m => { m.sphere(1, 0, 1, .98, 1.2, .98, 20, null, true); });
  def('wp12', 'Wall panel 1x2x3', 'walls', 2, 1, 9, panel(2, 9, 'wall')); def('wp14', 'Wall panel 1x4x3', 'walls', 4, 1, 9, panel(4, 9, 'wall')); def('wp16', 'Wall panel 1x6x5', 'walls', 6, 1, 15, panel(6, 15, 'wall'));
  def('wn22', 'Window 1x2x2', 'walls', 2, 1, 6, panel(2, 6, 'win')); def('wn23', 'Window 1x2x3', 'walls', 2, 1, 9, panel(2, 9, 'cross')); def('wn42', 'Wide window 1x4x2', 'walls', 4, 1, 6, panel(4, 6, 'mull')); def('wn43', 'Big window 1x4x3', 'walls', 4, 1, 9, panel(4, 9, 'mull'));
  def('rwin', 'Round window 1x2x2', 'walls', 2, 1, 6, m => { const H = 6 * ZU; m.box(E, 0, .3, 2 - E, H, .7, null, 'fk'); m.box(E, 0, .3, 2 - E, .35, .7, null); m.box(E, H - .35, .3, 2 - E, H, .7, null); m.box(E, 0, .3, .3, H, .7, null); m.box(1.7, 0, .3, 2 - E, H, .7, null);
    m.at(1, H / 2, .5, 0, 90); m.cyl(0, 0, -.2, .2, .82, .82, 20, [0.85], ''); m.glass(true); m.cyl(0, 0, -.04, .04, .8, .8, 20, FIX.white, 'tb'); m.glass(false); m.reset();
    m.box(.3, .35, .3, .5, H - .35, .7, null); m.box(1.5, .35, .3, 1.7, H - .35, .7, null); L.studs(m, 2, 1, H); });
  def('shut', 'Shutter', 'walls', 1, 1, 6, m => { const H = 6 * ZU; m.box(.05, 0, .7, .95, H, .9, null); for (let i = 1; i < 8; i++) m.box(.12, i * H / 8 - .04, .88, .88, i * H / 8 + .04, .96, [0.8]); });
  def('gl43', 'Glass panel 1x4x3', 'walls', 4, 1, 9, m => { const H = 9 * ZU; m.box(E, 0, E, 4 - E, .2, 1 - E, null); m.box(E, H - .2, E, 4 - E, H, 1 - E, null); L.studs(m, 4, 1, H); m.glass(true); m.box(.05, .2, .45, 3.95, H - .2, .55, FIX.white); m.glass(false); });
  def('wp22c', 'Corner wall 2x2x3', 'walls', 2, 2, 9, m => { const H = 9 * ZU; m.box(E, 0, E, 2 - E, H, .95, null); m.box(1.05, 0, .95, 2 - E, H, 2 - E, null); L.studs(m, 2, 1, H); L.stud(m, 1.5, 1.5, H); });
  def('dr46', 'Front door 1x4x6', 'doors', 4, 1, 18, door(4, 18)); def('dr23', 'Small door 1x2x3', 'doors', 2, 1, 9, door(2, 9, 'plain')); def('gar4', 'Garage door 1x4x4', 'doors', 4, 1, 12, door(4, 12, 'garage'));
  def('gate', 'Garden gate 1x4x2', 'doors', 4, 1, 6, m => { const H = 6 * ZU; m.box(E, 0, E, .3, H, 1 - E, null); m.box(3.7, 0, E, 4 - E, H, 1 - E, null); for (let i = 0; i < 6; i++) m.box(.45 + i * .55, .15, .45, .7 + i * .55, H - .2, .58, null); m.box(.3, .3, .58, 3.7, .45, .66, null); m.box(.3, H - .6, .58, 3.7, H - .45, .66, null); });
  def('fn14', 'Fence 1x4x2', 'doors', 4, 1, 6, fence(4, 6)); def('pk14', 'Picket fence 1x4x2', 'doors', 4, 1, 6, fence(4, 6, 'picket')); def('rl14', 'Railing 1x4x1', 'doors', 4, 1, 3, fence(4, 3, 'rail'));
  def('st24', 'Stairs 2x4', 'doors', 2, 4, 12, m => { for (let i = 0; i < 4; i++) { const y = (i + 1) * 3 * ZU; m.box(E, 0, E + i, 2 - E, y, i + 1 - E, null); L.studs(m, 2, 1, y, 0, i); } });
  def('ladr', 'Ladder', 'doors', 2, 1, 15, m => { const H = 15 * ZU; m.box(.1, 0, .4, .3, H, .6, null); m.box(1.7, 0, .4, 1.9, H, .6, null); for (let i = 1; i < 8; i++) m.box(.3, i * H / 8 - .05, .45, 1.7, i * H / 8 + .05, .55, null); });
  def('pl11', 'Round pillar', 'doors', 1, 1, 18, m => { const H = 18 * ZU; m.box(E, 0, E, 1 - E, ZU, 1 - E, null); m.cyl(.5, .5, ZU, H - ZU, .32, .32, 16, null, ''); m.box(E, H - ZU, E, 1 - E, H, 1 - E, null); L.stud(m, .5, .5, H); });
  def('cl22', 'Column 2x2', 'doors', 2, 2, 18, m => { const H = 18 * ZU; m.box(E, 0, E, 2 - E, ZU, 2 - E, null); m.cyl(1, 1, ZU, H - ZU, .62, .62, 18, null, ''); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; m.cyl(1 + Math.cos(a) * .6, 1 + Math.sin(a) * .6, ZU, H - ZU, .07, .07, 6, [0.85], ''); } m.box(E, H - ZU, E, 2 - E, H, 2 - E, null); L.studs(m, 2, 2, H); });
  def('wh22', 'Small wheels', 'wheels', 2, 2, 3, wheels(2, 2, .48)); def('wh24', 'Big wheels', 'wheels', 2, 4, 4, wheels(2, 4, .7));
  def('cb48', 'Car base 4x8', 'wheels', 4, 8, 3, m => { const H = 3 * ZU; m.box(E, .55, E, 4 - E, H, 8 - E, null); L.studs(m, 4, 8, H); for (const z of [1.5, 6.5]) for (const xs of [0, 1]) { m.at(xs ? 3.9 : .1, .58, z, 0, 0, 1, 90); m.cyl(0, 0, -.3, .3, .58, .58, 18, FIX.tyre, 'tb'); m.cyl(0, 0, -.32, .32, .3, .3, 14, FIX.hub, 'tb'); m.reset(); } });
  def('cb412', 'Truck base 4x12', 'wheels', 4, 12, 3, m => { const H = 3 * ZU; m.box(E, .55, E, 4 - E, H, 12 - E, null); L.studs(m, 4, 12, H); for (const z of [1.6, 7.5, 10.4]) for (const xs of [0, 1]) { m.at(xs ? 3.9 : .1, .58, z, 0, 0, 1, 90); m.cyl(0, 0, -.3, .3, .58, .58, 18, FIX.tyre, 'tb'); m.cyl(0, 0, -.32, .32, .3, .3, 14, FIX.hub, 'tb'); m.reset(); } });
  const hull = (w, d, h) => m => { const H = h * ZU, bw = w / 2, P = []; for (let i = 0; i <= 8; i++) { const t = i / 8, a = t * Math.PI / 2; P.push([bw + Math.sin(a) * (bw - E), d * .62 + Math.cos(a) * 0 + (d * .38 - E) * Math.sin(a) ** 0 * (1 - Math.cos(a)) * 0 + (d * .38 - E) * t]); }
    const out = [[E, E], [w - E, E], [w - E, d * .6]]; for (let i = 1; i <= 7; i++) { const t = i / 8, a = t * Math.PI / 2; out.push([bw + (bw - E) * Math.cos(a), d * .6 + (d * .4 - E) * Math.sin(a)]); } out.push([bw, d - E]); for (let i = 7; i >= 1; i--) { const t = i / 8, a = t * Math.PI / 2; out.push([bw - (bw - E) * Math.cos(a), d * .6 + (d * .4 - E) * Math.sin(a)]); } out.push([E, d * .6]);
    const inn = out.map(([x, z]) => [bw + (x - bw) * .82, d * .5 + (z - d * .5) * .9]); m.prismY(ZU, H, out, null, 't'); m.prismY(.05, ZU, out.map(([x, z]) => [bw + (x - bw) * .8, d * .5 + (z - d * .5) * .92]), [0.8], 'b'); m.prismY(H - .01, H + .005, inn, [0.75], 't');
    for (let i = 1; i < w - 1; i++) for (let j = 1; j < d * .7; j++) L.stud(m, i + .5, j + .5, H); };
  def('hl48', 'Boat 4x8', 'wheels', 4, 8, 6, hull(4, 8, 6)); def('hl612', 'Big boat 6x12', 'wheels', 6, 12, 6, hull(6, 12, 6));
  def('stw', 'Steering wheel', 'wheels', 2, 1, 4, m => { m.box(E, 0, E, 2 - E, ZU, 1 - E, null); m.box(.85, ZU, .4, 1.15, 1.2, .6, FIX.grey); m.at(1, 1.25, .55, 0, 70); m.cyl(0, 0, -.05, .05, .42, .42, 18, FIX.ink, 'tb'); m.reset(); });
  def('wsh', 'Windshield', 'wheels', 4, 2, 6, m => { const H = 6 * ZU; m.box(E, 0, E, 4 - E, ZU, 2 - E, null); m.box(E, ZU, 1.6, .2, H, 1.9, null); m.box(3.8, ZU, 1.6, 4 - E, H, 1.9, null); m.glass(true); m.prismX(.2, 3.8, [[.2, ZU], [.5, ZU], [1.85, H], [1.6, H]], FIX.white); m.glass(false); });
  def('wing', 'Wing 4x8', 'wheels', 8, 4, 1, m => { m.prismY(0, ZU, [[E, E], [8 - E, E], [8 - E, 1.4], [4, 4 - E], [E, 1.4]], null); for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) { const x = i + .5, z = j + .5; if (z < 1.4 || z < 1.4 + (4 - 1.4) * (1 - Math.abs(x - 4) / 4) - .5) L.stud(m, x, z, ZU); } });
  def('prop', 'Propeller', 'wheels', 1, 1, 3, m => { m.cyl(.5, .5, 0, ZU, .45, .45, 14, null, 't'); m.at(.5, ZU + .1, .5, 0, 0, 1, 0); m.box(-1.2, 0, -.1, 1.2, .08, .1, FIX.ink); m.box(-.1, 0, -1.2, .1, .08, 1.2, FIX.ink); m.reset(); m.cyl(.5, .5, ZU, ZU + .35, .2, .1, 10, FIX.red, 't'); });
  def('flw', 'Flower', 'nature', 1, 1, 3, flower()); def('tlp', 'Tulip', 'nature', 1, 1, 3, flower('tulip'));
  def('bush', 'Bush', 'nature', 2, 2, 3, m => { m.box(E, 0, E, 2 - E, ZU * .5, 2 - E, FIX.leaf); m.sphere(.7, .7, .8, .62, .6, .62, 12, null); m.sphere(1.3, .65, 1.2, .6, .55, .6, 12, null); m.sphere(1.05, 1.0, .9, .5, .5, .5, 12, [1.12]); });
  def('tree', 'Tree', 'nature', 4, 4, 24, tree('tree', 4, 24)); def('pine', 'Pine tree', 'nature', 2, 2, 18, tree('pine', 2, 18)); def('palm', 'Palm tree', 'nature', 2, 2, 24, tree('palm', 2, 24));
  def('rock', 'Rock', 'nature', 2, 2, 3, m => { m.sphere(1, .3, 1, .95, .9, .9, 9, null, true); m.sphere(.6, .55, .7, .45, .45, .45, 7, [0.9]); });
  def('lvs', 'Leaves', 'nature', 2, 2, 3, m => { m.box(E, 0, E, 2 - E, ZU * .5, 2 - E, null); for (let i = 0; i < 6; i++) { const a = i / 6 * 360; m.at(1, .25, 1, a, 0, 1, 35); m.prismY(-.03, .03, [[0, -.25], [.9, -.15], [1.1, 0], [.9, .15], [0, .25]], null); m.reset(); } });
  def('wat', 'Water tile 2x2', 'nature', 2, 2, 1, m => { m.box(E, 0, E, 2 - E, ZU, 2 - E, FIX.water); m.box(.2, ZU, .3, .9, ZU + .005, .45, [0.7, 0.9, 1, 1]); m.box(1.0, ZU, 1.3, 1.7, ZU + .005, 1.45, [0.7, 0.9, 1, 1]); });
  def('fig', 'Person', 'people', 2, 1, 12, figure(12)); def('figL', 'Person with long hair', 'people', 2, 1, 12, figure(12, { long: 1, hair: [0.85, 0.6, 0.25, 1] })); def('kid', 'Kid', 'people', 2, 1, 9, figure(9, { hair: [0.2, 0.13, 0.08, 1] }));
  def('chef', 'Chef', 'people', 2, 1, 12, figure(12, { hat: 'chef' })); def('capf', 'Person with cap', 'people', 2, 1, 12, figure(12, { hat: 'cap' })); def('fire', 'Firefighter', 'people', 2, 1, 12, figure(12, { hat: 'helmet' }));
  def('dog', 'Dog', 'people', 1, 3, 3, animal('dog')); def('cat', 'Cat', 'people', 1, 2, 3, animal('cat')); def('duck', 'Duck', 'people', 1, 2, 3, animal('duck'));
  def('sgR', 'Relaxtay sign', 'people', 4, 1, 9, sign(4, 9, 0)); def('sgS', 'Shop sign', 'people', 4, 1, 3, sign(4, 3, 1, false)); def('sgC', 'Cafe sign', 'people', 4, 1, 3, sign(4, 3, 2, false)); def('sgF', 'Fire station sign', 'people', 4, 1, 3, sign(4, 3, 3, false));
  def('flag', 'Flag', 'people', 1, 1, 18, m => { const H = 18 * ZU; m.box(E, 0, E, 1 - E, ZU, 1 - E, FIX.grey); m.cyl(.5, .5, ZU, H, .06, .06, 8, FIX.white, 't'); m.box(.55, H - 1.6, .45, 2.6, H - .2, .55, null); });
  def('lamp', 'Street lamp', 'people', 1, 1, 21, m => { const H = 21 * ZU; m.box(E, 0, E, 1 - E, ZU, 1 - E, null); m.cyl(.5, .5, ZU, H - .5, .1, .08, 10, null, ''); m.cyl(.5, .5, H - .7, H - .25, .3, .2, 12, [1.2, 1.15, .8, 1], 'b'); m.cyl(.5, .5, H - .3, H, .36, .1, 12, null, 't'); });
  def('umb', 'Beach umbrella', 'people', 1, 1, 18, m => { const H = 18 * ZU; m.box(E, 0, E, 1 - E, ZU, 1 - E, FIX.grey); m.cyl(.5, .5, ZU, H, .06, .06, 8, FIX.white, 't'); for (let i = 0; i < 8; i++) { const a0 = i / 8 * Math.PI * 2, a1 = (i + 1) / 8 * Math.PI * 2; const p = a => [.5 + Math.cos(a) * 2.1, H - .9, .5 + Math.sin(a) * 2.1]; m.poly([[.5, H, .5], p(a1), p(a0)], [0, 1, 0], i % 2 ? FIX.white : null); } });
  def('lng', 'Sun lounger', 'people', 2, 4, 3, m => { m.box(E, .3, E, 2 - E, .5, 4 - E, FIX.white); for (const [x, z] of [[.2, .3], [1.8, .3], [.2, 3.7], [1.8, 3.7]]) m.box(x - .08, 0, z - .08, x + .08, .3, z + .08, FIX.grey); m.box(.1, .5, 1.1, 1.9, .62, 3.9, null); m.at(1, .55, 1.15, 0, -55); m.box(-.9, 0, -1.1, .9, .12, 0, null); m.reset(); });
  def('pool', 'Pool 6x8', 'people', 8, 6, 3, m => { const H = 3 * ZU; m.box(E, 0, E, 8 - E, H, .6, FIX.white); m.box(E, 0, 5.4, 8 - E, H, 6 - E, FIX.white); m.box(E, 0, .6, .6, H, 5.4, FIX.white); m.box(7.4, 0, .6, 8 - E, H, 5.4, FIX.white); m.box(.6, 0, .6, 7.4, H * .7, 5.4, FIX.water, 'bfklr');
    m.box(1.2, H * .7 + .003, 1.4, 3.2, H * .7 + .006, 1.55, [0.75, 0.93, 1, 1]); m.box(4.2, H * .7 + .003, 3.6, 6.4, H * .7 + .006, 3.75, [0.75, 0.93, 1, 1]); m.box(.6, H - .1, .6, 7.4, H, .75, null); m.box(.6, H - .1, 5.25, 7.4, H, 5.4, null); m.box(.6, H - .1, .6, .75, H, 5.4, null); m.box(7.25, H - .1, .6, 7.4, H, 5.4, null); });
  def('tbl', 'Table', 'home', 2, 2, 6, m => { const H = 6 * ZU; m.box(E, H - ZU, E, 2 - E, H, 2 - E, null); for (const [x, z] of [[.2, .2], [1.8, .2], [.2, 1.8], [1.8, 1.8]]) m.box(x - .12, 0, z - .12, x + .12, H - ZU, z + .12, [0.8]); });
  def('chr', 'Chair', 'home', 1, 1, 6, m => { const H = 3 * ZU; m.box(E, H - ZU * .6, E, 1 - E, H, 1 - E, null); for (const [x, z] of [[.15, .15], [.85, .15], [.15, .85], [.85, .85]]) m.box(x - .07, 0, z - .07, x + .07, H, z + .07, [0.8]); m.box(E, H, E, 1 - E, 6 * ZU, .15, null); });
  def('bed', 'Bed', 'home', 2, 4, 3, m => { m.box(E, 0, E, 2 - E, .55, 4 - E, FIX.wood); m.box(.06, .55, .06, 1.94, .8, 3.94, FIX.white); m.box(.06, .8, 1.3, 1.94, .85, 3.94, null); m.box(.3, .8, .2, 1.7, 1.0, 1.0, FIX.white); m.box(E, 0, E, 2 - E, 1.5, .25, FIX.wood); });
  def('sofa', 'Sofa', 'home', 4, 2, 6, m => { m.box(E, 0, E, 4 - E, .7, 2 - E, null); m.box(E, .7, E, 4 - E, 1.9, .55, null); m.box(E, .7, .55, .45, 1.2, 2 - E, null); m.box(3.55, .7, .55, 4 - E, 1.2, 2 - E, null); m.box(.5, .7, .6, 1.97, .95, 1.95, [1.1]); m.box(2.03, .7, .6, 3.5, .95, 1.95, [1.1]); });
  def('tv', 'TV', 'home', 2, 1, 6, m => { m.box(.4, 0, .3, 1.6, .15, .7, FIX.ink); m.box(.9, .15, .45, 1.1, .5, .55, FIX.ink); m.box(E, .5, .38, 2 - E, 2.3, .62, FIX.ink); m.box(.1, .6, .62, 1.9, 2.2, .64, [0.25, 0.5, 0.8, 1]); m.box(.2, .7, .645, .9, 1.2, .65, [0.5, 0.8, 0.95, 1]); });
  def('kit', 'Kitchen', 'home', 2, 1, 6, m => { const H = 6 * ZU; m.box(E, 0, E, 2 - E, H - .1, 1 - E, FIX.white); m.box(E, H - .1, E, 2 - E, H, 1 - E, null); m.box(.15, H - .05, .2, .9, H + .001, .8, FIX.grey); for (const x of [1.3, 1.65]) m.cyl(x, .5, H, H + .01, .14, .14, 12, FIX.ink, 't'); m.box(.1, .2, 1 - E, .95, H - .3, 1.0, [0.92, 0.92, 0.92, 1]); m.box(1.05, .2, 1 - E, 1.9, H - .3, 1.0, [0.92, 0.92, 0.92, 1]); });
  def('tub', 'Bathtub', 'home', 2, 4, 3, m => { const H = 3 * ZU; m.box(E, 0, E, 2 - E, H, .2, FIX.white); m.box(E, 0, 3.8, 2 - E, H, 4 - E, FIX.white); m.box(E, 0, .2, .2, H, 3.8, FIX.white); m.box(1.8, 0, .2, 2 - E, H, 3.8, FIX.white); m.box(.2, 0, .2, 1.8, H * .6, 3.8, FIX.water, 'bfklr'); for (let i = 0; i < 5; i++) m.sphere(.5 + (i % 3) * .45, H * .62, 1 + i * .55, .25, .18, .25, 8, FIX.white); });
  def('shelf', 'Book shelf', 'home', 2, 1, 9, m => { const H = 9 * ZU; m.box(E, 0, E, .12, H, 1 - E, null); m.box(1.88, 0, E, 2 - E, H, 1 - E, null); for (let i = 0; i < 4; i++) m.box(E, i * H / 3.2, E, 2 - E, i * H / 3.2 + .1, 1 - E, null); const BC = [FIX.red, FIX.yellow, [0.2, 0.5, 0.9, 1], FIX.leaf, FIX.pink]; for (let s = 0; s < 3; s++) for (let i = 0; i < 6; i++) m.box(.16 + i * .28, s * H / 3.2 + .1, .2, .4 + i * .28, s * H / 3.2 + .1 + .6 + (i % 2) * .15, .85, BC[(i + s) % 5]); });
  def('pot', 'Plant pot', 'home', 1, 1, 3, m => { m.cyl(.5, .5, 0, .8, .32, .45, 14, null, 'tb'); m.sphere(.5, 1.05, .5, .35, .35, .35, 10, FIX.leaf); m.sphere(.4, 1.3, .55, .2, .25, .2, 8, FIX.leaf); });
  return L;
}
const SMALL_CATS = [
  { id: 'bricks', name: 'Bricks', ic: 'b24' }, { id: 'plates', name: 'Plates', ic: 'p24' }, { id: 'slopes', name: 'Slopes & roofs', ic: 'sl22' }, { id: 'walls', name: 'Walls & windows', ic: 'wn23' },
  { id: 'doors', name: 'Doors & fences', ic: 'dr46' }, { id: 'wheels', name: 'Wheels', ic: 'wh22' }, { id: 'nature', name: 'Nature', ic: 'tree' }, { id: 'people', name: 'People & signs', ic: 'fig' }, { id: 'home', name: 'Home', ic: 'sofa' },
];

// ---------- Small Bricks models (generic small-brick sets: houses, vehicles, animals) ----------
function smallModels(keyc) {
  const out = [];
  const M = (id, name, g, n, fn) => { const k = modelKit(keyc, false); fn(k); out.push({ id, name, g, n, steps: k.done() }); };
  // Doll house: two floors, open at the back so you can play inside
  M('doll', 'Doll house', 'houses', 32, k => { const x0 = 10, y0 = 10, W = 12, D = 8;
    k.cover(x0, y0, W, D, 0, 'T', 'tile'); const z1 = 1;
    const h1 = [k.opening('dr23', 'front', 5, 0, x0, y0, W, D, z1, 'W', 2, 3), k.opening('wn22', 'front', 1, 1, x0, y0, W, D, z1, 'W', 2, 2), k.opening('wn22', 'front', 9, 1, x0, y0, W, D, z1, 'W', 2, 2), k.opening('wn22', 'left', 3, 1, x0, y0, W, D, z1, 'W', 2, 2), k.opening('wn22', 'right', 3, 1, x0, y0, W, D, z1, 'W', 2, 2)];
    let z = k.walls(x0, y0, W, D, z1, 4, 'K', { open: 'back', holes: h1 });
    k.cover(x0, y0, W, D, z, 'T'); z += 1;
    const h2 = [k.opening('wn23', 'front', 2, 0, x0, y0, W, D, z, 'W', 2, 3), k.opening('wn23', 'front', 8, 0, x0, y0, W, D, z, 'W', 2, 3), k.opening('rwin', 'left', 3, 1, x0, y0, W, D, z, 'W', 2, 2), k.opening('rwin', 'right', 3, 1, x0, y0, W, D, z, 'W', 2, 2)];
    const z2 = z; z = k.walls(x0, y0, W, D, z, 4, 'K', { open: 'back', holes: h2 });
    k.gable(x0, y0, W, D, z, 'P', 'K');
    k.add('sofa', x0 + 1, y0 + 2, 1, 0, 'B'); k.add('tv', x0 + 2, y0 + 0, 1, 2, 'X'); k.add('kit', x0 + 7, y0 + 6, 1, 2, 'W'); k.add('tbl', x0 + 7, y0 + 2, 1, 0, 'M'); k.add('chr', x0 + 6, y0 + 2, 1, 1, 'R'); k.add('chr', x0 + 9, y0 + 3, 1, 3, 'R');
    k.add('fig', x0 + 4, y0 + 4, 1, 0, 'R'); k.add('dog', x0 + 10, y0 + 1, 1, 0, 'M');
    k.add('bed', x0 + 1, y0 + 2, z2, 0, 'K'); k.add('tub', x0 + 9, y0 + 2, z2, 0, 'W'); k.add('shelf', x0 + 5, y0 + 6, z2, 2, 'M'); k.add('kid', x0 + 6, y0 + 3, z2, 0, 'Y'); k.add('pot', x0 + 4, y0 + 6, z2, 0, 'O');
    k.add('flw', x0 + 1, y0 + 9, 0, 0, 'R'); k.add('tlp', x0 + 3, y0 + 9, 0, 0, 'Y'); k.add('flw', x0 + 8, y0 + 9, 0, 0, 'P'); k.add('tlp', x0 + 10, y0 + 9, 0, 0, 'K'); k.add('pk14', x0 + 0, y0 + 11, 0, 0, 'W'); k.add('pk14', x0 + 8, y0 + 11, 0, 0, 'W'); });
  // Beach house on stilts
  M('beach', 'Beach house', 'houses', 32, k => { const x0 = 9, y0 = 9, W = 12, D = 8;
    k.cover(0, 0, 32, 4, 0, 'T', 'plate'); for (let x = 0; x < 32; x += 2) k.add('wat', x, 26, 0, 0, 'S'), k.add('wat', x, 28, 0, 0, 'S'), k.add('wat', x, 30, 0, 0, 'S');
    for (const [x, y] of [[0, 0], [W - 1, 0], [0, D + 2], [W - 1, D + 2], [5, 0], [6, D + 2]]) k.add('pl11', x0 + x, y0 + y, 0, 0, 'W');
    k.cover(x0, y0, W, D + 3, 18, 'M'); let z = 19;
    const h = [k.opening('dr23', 'front', 5, 0, x0, y0, W, D, z, 'W', 2, 3), k.opening('wn43', 'front', 1, 0, x0, y0, W, D, z, 'W', 4, 3), k.opening('wn43', 'front', 7, 0, x0, y0, W, D, z, 'W', 4, 3), k.opening('wn22', 'left', 3, 1, x0, y0, W, D, z, 'W', 2, 2), k.opening('wn22', 'right', 3, 1, x0, y0, W, D, z, 'W', 2, 2)];
    z = k.walls(x0, y0, W, D, z, 4, 'S', { holes: h }); k.gable(x0, y0, W, D, z, 'W', 'S');
    for (const x of [0, 4, 8]) k.add('rl14', x0 + x, y0 + D + 2, 19, 0, 'W');
    k.add('ladr', x0 + 12, y0 + 9, 0, 1, 'M'); k.add('ladr', x0 + 12, y0 + 9, 15, 1, 'M');
    k.add('palm', 3, 14, 0, 0, 'G'); k.add('palm', 26, 12, 0, 0, 'g'); k.add('umb', 16, 23, 0, 0, 'R'); k.add('lng', 13, 21, 0, 0, 'Y'); k.add('lng', 18, 21, 0, 0, 'B'); k.add('fig', 24, 22, 0, 0, 'O'); k.add('duck', 6, 27, 1, 0, 'Y'); });
  // Relaxtay villa with a pool
  M('villa', 'Relaxtay villa', 'houses', 32, k => { const x0 = 4, y0 = 3, W = 16, D = 10;
    k.cover(x0, y0, W, D, 0, 'w', 'tile'); let z = 1;
    const h = [k.opening('dr46', 'front', 6, 0, x0, y0, W, D, z, 'Q', 4, 6), k.opening('gl43', 'front', 1, 0, x0, y0, W, D, z, 'W', 4, 3), k.opening('gl43', 'front', 11, 0, x0, y0, W, D, z, 'W', 4, 3), k.opening('wn43', 'right', 3, 1, x0, y0, W, D, z, 'W', 4, 3), k.opening('wn43', 'left', 3, 1, x0, y0, W, D, z, 'W', 4, 3), k.opening('wn42', 'front', 1, 4, x0, y0, W, D, z, 'W', 4, 2), k.opening('wn42', 'front', 11, 4, x0, y0, W, D, z, 'W', 4, 2)];
    z = k.walls(x0, y0, W, D, z, 6, 'W', { holes: h }); k.cover(x0 - 1, y0 - 1, W + 2, D + 2, z, 'D'); z++;
    for (let x = x0 - 1; x < x0 + W + 1; x += 4) { k.add('t14', x, y0 - 1, z, 0, 'Q'); k.add('t14', x, y0 + D, z, 0, 'Q'); }
    k.add('sgR', x0 + 6, y0 + D - 1, z, 0, 'W');
    k.cover(2, 15, 28, 13, 0, 'T', 'tile', (x, y) => x >= 6 && x < 14 && y >= 18 && y < 24); k.add('pool', 6, 18, 0, 0, 'W');
    k.add('lng', 16, 19, 1, 0, 'Q'); k.add('lng', 19, 19, 1, 0, 'Q'); k.add('umb', 23, 20, 1, 0, 'Q'); k.add('tbl', 24, 23, 1, 0, 'W'); k.add('chr', 23, 25, 1, 0, 'W');
    k.add('palm', 2, 25, 1, 0, 'G'); k.add('palm', 27, 15, 1, 0, 'G'); k.add('palm', 26, 25, 1, 0, 'g'); k.add('fig', 14, 25, 1, 0, 'O'); k.add('kid', 9, 25, 1, 0, 'R');
    for (const x of [21, 23, 25, 27]) k.add('flw', x, y0 + 1, 0, 0, x % 4 === 1 ? 'K' : 'Y'); k.add('bush', 22, y0 + 5, 0, 0, 'G'); k.add('bush', 25, y0 + 5, 0, 0, 'g'); });
  // Log cabin in the woods
  M('cabin', 'Forest cabin', 'houses', 32, k => { const x0 = 10, y0 = 10, W = 10, D = 8; let z = 0;
    const h = [k.opening('dr23', 'front', 4, 0, x0, y0, W, D, z, 'M', 2, 3), k.opening('wn22', 'front', 1, 1, x0, y0, W, D, z, 'Y', 2, 2), k.opening('wn22', 'front', 7, 1, x0, y0, W, D, z, 'Y', 2, 2), k.opening('wn22', 'right', 3, 1, x0, y0, W, D, z, 'Y', 2, 2)];
    z = k.walls(x0, y0, W, D, z, 4, 'M', { holes: h }); z = k.gable(x0, y0, W, D, z, 'R', 'M');
    for (const [x, y] of [[3, 3], [25, 5], [5, 22], [24, 22], [27, 13], [2, 13]]) k.add('pine', x, y, 0, 0, 'g'); k.add('rock', 14, 23, 0, 0, 'w'); k.add('rock', 19, 25, 0, 0, 'D');
    k.add('fn14', 9, 21, 0, 0, 'M'); k.add('fn14', 17, 21, 0, 0, 'M'); k.add('capf', 15, 22, 0, 0, 'B'); k.add('dog', 18, 23, 0, 1, 'T'); });
  // Castle with towers
  M('castle', 'Castle', 'houses', 32, k => { const x0 = 7, y0 = 7, W = 18, D = 18; let z = 0;
    const h = [k.opening('ar16', 'front', 6, 0, x0, y0, W, D, z, 'D', 6, 2)]; z = k.walls(x0, y0, W, D, z, 5, 'w', { holes: h });
    for (let x = x0; x < x0 + W; x += 2) { k.add('b11', x, y0, z, 0, 'w'); k.add('b11', x, y0 + D - 1, z, 0, 'w'); } for (let y = y0 + 2; y < y0 + D - 2; y += 2) { k.add('b11', x0, y, z, 0, 'w'); k.add('b11', x0 + W - 1, y, z, 0, 'w'); }
    for (const [x, y] of [[x0 - 2, y0 - 2], [x0 + W, y0 - 2], [x0 - 2, y0 + D], [x0 + W, y0 + D]]) { for (let L = 0; L < 7; L++) k.add('rb22', x, y, L * 3, 0, L % 2 ? 'D' : 'w'); k.add('cn22', x, y, 21, 0, 'B'); k.add('flag', x, y, 27, 0, 'R'); }
    for (let L = 0; L < 8; L++) k.add('b22', 15, 15, L * 3, 0, 'D'); k.add('cn22', 15, 15, 24, 0, 'P'); k.add('dr23', 15, 17, 0, 0, 'M');
    k.add('fig', 12, 27, 0, 0, 'Y'); k.add('fig', 19, 27, 0, 0, 'B'); k.add('tree', 1, 26, 0, 0, 'G'); k.add('tree', 27, 1, 0, 0, 'G'); });
  // Corner shop
  M('shop', 'Corner shop', 'houses', 32, k => { const x0 = 8, y0 = 8, W = 14, D = 8; k.cover(x0, y0, W, D + 4, 0, 'w', 'tile'); let z = 1;
    const h = [k.opening('dr46', 'front', 5, 0, x0, y0, W, D, z, 'B', 4, 6), k.opening('gl43', 'front', 1, 0, x0, y0, W, D, z, 'W', 4, 3), k.opening('gl43', 'front', 9, 0, x0, y0, W, D, z, 'W', 4, 3), k.opening('wn42', 'right', 3, 3, x0, y0, W, D, z, 'W', 4, 2)];
    z = k.walls(x0, y0, W, D, z, 6, 'Y', { holes: h }); k.cover(x0, y0, W, D, z, 'B'); z++;
    for (let x = x0; x < x0 + W; x += 4) k.add(x + 4 <= x0 + W ? 'sl42' : 'sl22', x, y0 + D, 10, 0, x % 8 ? 'R' : 'W');
    k.add('sgS', x0 + 5, y0 + D - 1, z, 0, 'W'); k.add('tlp', x0, y0 + D + 2, 1, 0, 'R'); k.add('flw', x0 + 2, y0 + D + 2, 1, 0, 'Y'); k.add('flw', x0 + 11, y0 + D + 2, 1, 0, 'P'); k.add('tlp', x0 + 13, y0 + D + 2, 1, 0, 'K');
    k.add('fig', x0 + 9, y0 + D + 2, 1, 0, 'G'); k.add('kid', x0 + 3, y0 + D + 2, 1, 0, 'O'); k.add('lamp', x0 - 2, y0 + D + 3, 0, 0, 'X'); });
  // Fire station
  M('firest', 'Fire station', 'houses', 32, k => { const x0 = 6, y0 = 6, W = 16, D = 10; k.cover(x0, y0, W, D + 6, 0, 'D', 'tile'); let z = 1;
    const h = [k.opening('gar4', 'front', 1, 0, x0, y0, W, D, z, 'R', 4, 4), k.opening('gar4', 'front', 6, 0, x0, y0, W, D, z, 'R', 4, 4), k.opening('dr23', 'front', 12, 0, x0, y0, W, D, z, 'W', 2, 3), k.opening('wn42', 'front', 6, 5, x0, y0, W, D, z, 'W', 4, 2), k.opening('wn22', 'front', 12, 5, x0, y0, W, D, z, 'W', 2, 2), k.opening('wn22', 'right', 4, 5, x0, y0, W, D, z, 'W', 2, 2)];
    z = k.walls(x0, y0, W, D, z, 7, 'R', { holes: h }); k.cover(x0, y0, W, D, z, 'w'); z++;
    k.add('sgF', x0 + 6, y0 + D - 1, z, 0, 'W'); for (let L = 0; L < 4; L++) k.add('b22', x0 + 13, y0 + 1, z + L * 3, 0, 'R'); k.add('flag', x0 + 13, y0 + 1, z + 12, 0, 'Y');
    k.add('fire', x0 + 2, y0 + D + 2, 1, 0, 'Y'); k.add('fire', x0 + 9, y0 + D + 3, 1, 0, 'Y'); k.add('dog', x0 + 13, y0 + D + 2, 1, 0, 'W'); });
  // Tree house
  M('treeh', 'Tree house', 'houses', 32, k => { const c = 15; for (let L = 0; L < 6; L++) k.add('rb22', c, c, L * 3, 0, 'M');
    k.add('bush', c - 2, c, 0, 0, 'G'); k.add('bush', c + 2, c, 0, 0, 'g'); k.add('rock', c, c + 3, 0, 0, 'w');
    const x0 = c - 4, y0 = c - 4; k.cover(x0, y0, 10, 10, 18, 'M'); let z = 19;
    const W = 8, D = 6, hx = x0 + 1, hy = y0 + 1; const h = [k.opening('dr23', 'front', 3, 0, hx, hy, W, D, z, 'Y', 2, 3), k.opening('wn22', 'left', 2, 1, hx, hy, W, D, z, 'W', 2, 2), k.opening('wn22', 'right', 2, 1, hx, hy, W, D, z, 'W', 2, 2)];
    z = k.walls(hx, hy, W, D, z, 3, 'T', { holes: h }); k.gable(hx, hy, W, D, z, 'G', 'T');
    for (const x of [x0, x0 + 4]) k.add('rl14', x, y0 + 9, 19, 0, 'M'); k.add('ladr', x0 + 8, y0 + 10, 3, 0, 'M'); k.add('b12', x0 + 8, y0 + 10, 0, 0, 'M');
    k.add('kid', x0 + 2, y0 + 8, 19, 0, 'R'); k.add('flag', x0 + 9, y0, 19, 0, 'O');
    k.add('lvs', x0 + 8, y0 + 8, 19, 0, 'G'); });
  // Lighthouse
  M('light', 'Lighthouse', 'houses', 16, k => { k.cover(2, 2, 12, 12, 0, 'w'); k.add('rock', 2, 2, 1, 0, 'D'); k.add('rock', 12, 3, 1, 0, 'w'); k.add('rock', 3, 12, 1, 0, 'D');
    for (let L = 0; L < 6; L++) for (const [x, y] of [[6, 6], [8, 6], [6, 8], [8, 8]]) k.add('rb22', x, y, 1 + L * 3, 0, L % 2 ? 'W' : 'R');
    k.add('dr23', 7, 10, 1, 0, 'B'); k.cover(5, 5, 6, 6, 19, 'D'); k.add('rl14', 5, 5, 20, 0, 'W'); k.add('rl14', 7, 10, 20, 0, 'W');
    k.add('rb22', 7, 7, 20, 0, 'y'); k.add('rb22', 7, 7, 23, 0, 'y'); k.add('dm22', 7, 7, 26, 0, 'R'); k.add('fig', 9, 9, 20, 0, 'B'); });
  // Seaside cafe
  M('cafe', 'Seaside cafe', 'houses', 32, k => { const x0 = 8, y0 = 6, W = 12, D = 8; k.cover(4, 4, 24, 22, 0, 'T', 'tile'); let z = 1;
    const h = [k.opening('dr23', 'front', 5, 0, x0, y0, W, D, z, 'W', 2, 3), k.opening('wn43', 'front', 1, 0, x0, y0, W, D, z, 'W', 4, 3), k.opening('wn43', 'front', 7, 0, x0, y0, W, D, z, 'W', 4, 3), k.opening('wn22', 'left', 3, 1, x0, y0, W, D, z, 'W', 2, 2)];
    z = k.walls(x0, y0, W, D, z, 4, 'O', { holes: h }); z = k.gable(x0, y0, W, D, z, 'W', 'O'); k.add('sgC', x0 + 4, y0 + D, 1, 0, 'W');
    for (const [x, y] of [[8, 17], [14, 17], [20, 17], [11, 21]]) { k.add('umb', x + 1, y + 1, 1, 0, x % 2 ? 'R' : 'S'); k.add('chr', x, y + 1, 1, 0, 'W'); k.add('chr', x + 2, y + 1, 1, 0, 'W'); }
    k.add('chef', x0 + 10, y0 + D + 1, 1, 0, 'W'); k.add('fig', 18, 22, 1, 0, 'P'); k.add('palm', 24, 8, 1, 0, 'G'); k.add('palm', 4, 20, 1, 0, 'G'); });
  // ---- vehicles ----
  M('car', 'Red car', 'vehicles', 16, k => { k.add('cb48', 6, 4, 0, 0, 'X'); k.add('sl22', 6, 10, 3, 0, 'R'); k.add('sl22', 8, 10, 3, 0, 'R'); k.add('b14', 6, 6, 3, 1, 'R'); k.add('b14', 9, 6, 3, 1, 'R'); k.add('b24', 6, 4, 3, 0, 'R');
    k.add('stw', 7, 9, 3, 0, 'X'); k.add('fig', 7, 7, 3, 0, 'B'); k.add('wsh', 6, 10, 6, 0, 'R'); k.add('t24', 6, 4, 6, 0, 'X'); });
  M('ftruck', 'Fire truck', 'vehicles', 16, k => { k.add('cb412', 6, 2, 0, 0, 'X'); k.cover(6, 2, 4, 12, 3, 'R'); for (const y of [2, 6]) { k.add('b14', 6, y, 4, 1, 'R'); k.add('b14', 9, y, 4, 1, 'R'); k.add('b24', 7, y, 4, 1, 'w'); }
    k.cover(6, 2, 4, 8, 7, 'R'); k.add('rb22', 7, 3, 8, 0, 'Y'); k.add('rb22', 7, 6, 8, 0, 'w'); k.add('b12', 6, 10, 4, 1, 'R'); k.add('b12', 9, 10, 4, 1, 'R'); k.add('fire', 7, 10, 4, 0, 'Y'); k.add('wsh', 6, 12, 4, 0, 'R'); k.add('rb11', 6, 13, 10, 0, 'b'); k.add('rb11', 9, 13, 10, 0, 'b'); });
  M('bus', 'Holiday bus', 'vehicles', 16, k => { k.add('cb412', 6, 2, 0, 0, 'X'); k.cover(6, 2, 4, 12, 3, 'Y');
    for (const x of [6, 9]) { for (const z of [4, 7]) { k.add('b12', x, 2, z, 1, 'Y'); k.add('b11', x, 12, z, 0, 'Y'); } for (const y of [4, 6, 8, 10]) k.add('wn22', x, y, 4, x === 6 ? 3 : 1, 'Y'); }
    k.add('b12', 7, 2, 4, 0, 'Y'); k.add('b12', 7, 2, 7, 0, 'Y'); k.add('wn42', 6, 13, 4, 0, 'Y'); k.add('stw', 7, 12, 4, 0, 'X'); for (const y of [5, 8]) { k.add('chr', 7, y, 4, 0, 'R'); k.add('chr', 8, y, 4, 0, 'B'); }
    k.cover(6, 2, 4, 12, 10, 'W'); k.add('rl14', 6, 4, 11, 1, 'X'); k.add('rl14', 9, 4, 11, 1, 'X'); });
  M('boat', 'Sail boat', 'vehicles', 16, k => { k.add('hl612', 5, 2, 0, 0, 'W'); for (let L = 0; L < 7; L++) k.add('rb11', 8, 6, 6 + L * 3, 0, 'M'); k.add('flag', 8, 6, 27, 0, 'R'); k.add('wp16', 6, 7, 6, 0, 'W');
    k.add('b14', 6, 9, 6, 1, 'B'); k.add('b14', 9, 9, 6, 1, 'B'); k.add('stw', 7, 11, 6, 0, 'X'); k.add('fig', 7, 3, 6, 0, 'O'); });
  M('plane', 'Little plane', 'vehicles', 16, k => { k.add('wh22', 7, 4, 0, 0, 'X'); k.add('wh22', 7, 10, 0, 0, 'X'); for (const y of [3, 7, 11]) k.add('b24', 7, y, 3, 1, 'B'); k.add('b12', 7, 1, 3, 1, 'B'); k.add('b12', 8, 1, 3, 1, 'B');
    k.add('b24', 7, 3, 6, 1, 'W'); k.add('b24', 7, 11, 6, 1, 'W'); k.add('stw', 7, 10, 6, 2, 'X'); k.add('fig', 7, 7, 6, 0, 'O'); k.add('p24', 3, 6, 6, 0, 'R'); k.add('p24', 9, 6, 6, 0, 'R'); k.add('p14', 3, 8, 6, 0, 'R'); k.add('p14', 9, 8, 6, 0, 'R');
    k.add('sl12', 7, 1, 6, 2, 'R'); k.add('sl12', 8, 1, 6, 2, 'R'); k.add('p12', 5, 1, 6, 0, 'R'); k.add('p12', 9, 1, 6, 0, 'R'); k.add('t24', 7, 11, 9, 1, 'S'); k.add('prop', 7, 15, 3, 0, 'X'); });
  M('rocket', 'Space rocket', 'vehicles', 16, k => { for (const [x, y] of [[4, 6], [10, 6], [7, 3], [7, 10]]) { k.add('sl22', x, y, 0, x === 4 ? 3 : x === 10 ? 1 : y === 3 ? 2 : 0, 'R'); }
    for (let L = 0; L < 8; L++) for (const [x, y] of [[6, 6], [8, 6], [6, 8], [8, 8]]) k.add('rb22', x, y, L * 3, 0, L === 3 ? 'B' : 'W'); k.cover(6, 6, 4, 4, 24, 'W'); k.add('cn22', 7, 7, 25, 0, 'R'); });
  // ---- animals and more ----
  M('duckm', 'Big duck', 'animals', 16, k => { k.cover(4, 4, 8, 8, 0, 'S'); for (let L = 0; L < 2; L++) { k.add('b24', 5, 5, 1 + L * 3, 0, 'Y'); k.add('b24', 5, 7, 1 + L * 3, 0, 'Y'); k.add('b24', 9, 5, 1 + L * 3, 1, 'Y'); k.add('b22', 7, 9, 1 + L * 3, 0, 'Y'); }
    k.add('sl22', 5, 9, 1, 0, 'Y'); k.add('sl22', 5, 3, 1, 2, 'Y'); k.add('b22', 7, 7, 7, 0, 'Y'); k.add('b22', 7, 7, 10, 0, 'Y'); k.add('b12', 7, 9, 7, 0, 'Y'); k.add('sl12', 7, 9, 10, 0, 'O'); k.add('sl12', 8, 9, 10, 0, 'O'); k.add('p12', 7, 7, 13, 0, 'Y'); k.add('rb11', 7, 8, 13, 0, 'X'); k.add('rb11', 8, 8, 13, 0, 'X'); k.add('sl42', 5, 5, 7, 2, 'Y'); });
  M('giraffe', 'Giraffe', 'animals', 16, k => { for (const [x, y] of [[5, 5], [5, 9], [9, 5], [9, 9]]) for (let L = 0; L < 3; L++) k.add('b22', x, y, L * 3, 0, 'Y'); k.cover(5, 5, 6, 6, 9, 'O'); for (let L = 0; L < 2; L++) k.add('b44', 6, 6, 10 + L * 3, 0, L ? 'Y' : 'O');
    for (let L = 0; L < 5; L++) k.add('b22', 8, 8, 16 + L * 3, 0, L % 2 ? 'O' : 'Y'); k.add('b24', 8, 8, 31, 1, 'Y'); k.add('sl22', 8, 12, 31, 0, 'Y'); k.add('rb11', 8, 8, 34, 0, 'M'); k.add('rb11', 9, 8, 34, 0, 'M'); k.add('t11', 8, 10, 34, 0, 'X'); k.add('t11', 9, 10, 34, 0, 'X'); });
  M('turtle', 'Sea turtle', 'animals', 16, k => { k.cover(2, 2, 12, 12, 0, 'T'); for (const [x, y] of [[3, 3], [11, 3], [3, 11], [11, 11]]) k.add('p22', x, y, 1, 0, 'G'); k.cover(5, 5, 6, 6, 1, 'G'); k.add('b44', 6, 6, 2, 0, 'g'); k.add('dm22', 7, 7, 5, 0, 'g');
    k.add('b22', 7, 11, 1, 0, 'G'); k.add('rb11', 7, 12, 4, 0, 'X'); k.add('rb11', 8, 12, 4, 0, 'X'); k.add('sl12', 7, 3, 1, 2, 'G'); k.add('flw', 2, 13, 1, 0, 'K'); k.add('palm', 13, 1, 1, 0, 'G'); });
  M('tower', 'Rainbow tower', 'animals', 16, k => { const C = ['R', 'O', 'Y', 'L', 'G', 'S', 'B', 'P', 'K']; for (let L = 0; L < 9; L++) { const c = C[L], r = L % 2; if (r) { k.add('b24', 6, 6, L * 3, 1, c); k.add('b24', 8, 6, L * 3, 1, c); } else { k.add('b24', 6, 6, L * 3, 0, c); k.add('b24', 6, 8, L * 3, 0, c); } } k.add('rg22', 7, 7, 27, 0, 'W'); });
  return out;
}

// Small Bricks (smallbricks-20261108, worker bricks2): a real small-brick builder in 3D (hand-written WebGL). Just for fun, no score.
// ~120 pieces in 9 trays, 18+3 colours, 16x16 or 32x32 plate, 3D view (orbit, Front/Right/Back/Left/Top) that you can build in,
// "Build a model" with 20 step-by-step models (houses, vehicles, animals), undo, up to 6 saves on the device.
const SMALL_CFG = {
  id: 'smallbricks', title: 'Small Bricks', big: false, lib: smallPieces, cats: SMALL_CATS, plates: [16, 32], maxZ: 90, plateCol: '#3fae4f',
  catCol: { bricks: '#e3242b', plates: '#1f5fd6', slopes: '#ff8a1c', walls: '#ffd21f', doors: '#7b4a27', wheels: '#24282b', nature: '#21a04f', people: '#ff7eb6', home: '#7b3fbf' },
  fullCols: palOf(FULL_KEY, 'RQOYLGgSBNPKWwDXTMcby'), brandCols: [...BRAND_PAL, { c: '#d8f1ff', n: 'Clear', t: 1 }, { c: '#7fd6df', n: 'See-through teal', t: 1 }],
  fullKey: FULL_KEY, brandKey: BRAND_KEY, models: smallModels, groups: [{ id: 'houses', name: 'Houses' }, { id: 'vehicles', name: 'Cars, boats and planes' }, { id: 'animals', name: 'Animals and more' }],
  modelsTitle: 'Build a model', pieceWord: 'pieces', doneWord: 'You built it!', emptyWord: 'Add some pieces first', iconModel: 'villa', iconN: 16,
  iconFree: k => [{ t: 'b24', x: 3, y: 6, z: 0, r: 0, c: k.R }, { t: 'b24', x: 9, y: 5, z: 0, r: 1, c: k.B }, { t: 'b22', x: 5, y: 6, z: 3, r: 0, c: k.Y }, { t: 'sl22', x: 5, y: 6, z: 6, r: 0, c: k.G }, { t: 'fig', x: 11, y: 10, z: 0, r: 0, c: k.O }, { t: 'flw', x: 3, y: 11, z: 0, r: 0, c: k.K }, { t: 'palm', x: 12, y: 2, z: 0, r: 0, c: k.G }],
  tapHint: 'Pick a piece below, then tap here', armHint: 'Tap the plate to add it. Rotate turns it.', rotHint: 'Tap Rotate to turn it like the glow', moveHint: 'Tap where it should go', rotIdleHint: 'Pick a piece below, or tap a piece on the plate', startHint: 'Drag a piece up onto the plate', plateHint: 'Move the pieces in first', hint3d: 'Drag to look around. Build on any side!',
};
export function mount(stage, ctx) { return brickGame(stage, ctx, SMALL_CFG); }

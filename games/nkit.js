// New-game kit for Relaxtay Play (Nov 27 2026): small shared helpers for the games added in the "more games" update.
// Canvas setup with sharp DPR scaling, a tiny WebAudio sound maker, a rAF loop, swipes and a seeded random.
export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, k) => a + (b - a) * k;
export const pick = (r, a) => a[Math.floor(r() * a.length)];
export function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function shuffle(r, a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
export function css(id, text) { if (!document.getElementById(id)) { const st = document.createElement('style'); st.id = id; st.textContent = text; document.head.appendChild(st); } }
// Canvas that fits the stage the same way the older games do: DPR-sharp, sized to the free space above the tab bar.
export function canvasBox(stage, W, H, maxW = 600) {
  const cv = document.createElement('canvas'); cv.style.display = 'block'; cv.style.borderRadius = '18px'; cv.style.touchAction = 'none';
  cv.style.boxShadow = '0 0 0 4px #017785, var(--sh)'; cv.style.background = '#0d1517'; cv.style.maxWidth = '100%';
  const X = cv.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.width = W * dpr; cv.height = H * dpr; X.setTransform(dpr, 0, 0, dpr, 0, 0);
  function fit() {
    const top = cv.getBoundingClientRect().top + (window.scrollY || 0), tb = document.querySelector('.tabbar');
    const tbH = tb && getComputedStyle(tb).display !== 'none' && getComputedStyle(tb).position === 'fixed' ? tb.offsetHeight : 0;
    const availH = window.innerHeight - tbH - Math.min(top, 380) - 16, availW = stage.clientWidth || 360;
    const w = Math.max(240, Math.floor(Math.min(availW, maxW, availH * W / H)));
    cv.style.width = w + 'px'; cv.style.height = Math.round(w * H / W) + 'px';
  }
  return { cv, X, fit };
}
// rAF loop with a clamped dt and a paused flag you can flip; returns stop().
export function loop(fn) {
  let raf = 0, last = 0, stopped = false; const st = { paused: false };
  const tick = t => { raf = 0; if (stopped || st.paused) { last = 0; return; } const dt = Math.min(.05, last ? (t - last) / 1000 : .016); last = t; fn(dt); if (!stopped) kick(); };
  const kick = () => { if (!raf && !stopped && !st.paused) raf = requestAnimationFrame(tick); };
  kick(); st.kick = kick;
  st.stop = () => { stopped = true; cancelAnimationFrame(raf); };
  return st;
}
// Tiny WebAudio sounds; the context is made on the first real tap so browsers allow it.
let AC = null;
function ac() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } } if (AC && AC.state === 'suspended') AC.resume().catch(() => { }); return AC; }
export function tone(freq, dur = .12, type = 'sine', gain = .16, slide = 0) {
  const A = ac(); if (!A) return; try {
    const t = A.currentTime, o = A.createOscillator(), g = A.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(gain, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(A.destination); o.start(t); o.stop(t + dur + .05);
  } catch (e) { }
}
export const pop = () => tone(660, .07, 'sine', .14, 220);
export const good = () => { tone(523, .09, 'sine', .14); setTimeout(() => tone(784, .12, 'sine', .14), 80); };
export const bad = () => tone(180, .18, 'square', .07, -60);
export function fanfare() { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, .16, 'sine', .15), i * 95)); }
// Swipe (or big drag) on an element: cb('up'|'down'|'left'|'right', startEvent). Small taps are ignored.
export function onSwipe(el, cb) {
  let s = null;
  const dn = e => { s = { x: e.clientX, y: e.clientY, id: e.pointerId }; };
  const up = e => { if (!s || (e.pointerId != null && s.id !== e.pointerId)) return; const dx = e.clientX - s.x, dy = e.clientY - s.y; s = null;
    if (Math.hypot(dx, dy) < 24) return; cb(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'), e); };
  el.addEventListener('pointerdown', dn); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', () => { s = null; });
  return () => { el.removeEventListener('pointerdown', dn); el.removeEventListener('pointerup', up); };
}
// Arrow keys -> same directions; returns an unsubscribe.
export function onArrows(cb) {
  const kd = e => { const d = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }[e.key]; if (d) { e.preventDefault(); cb(d, e); } };
  document.addEventListener('keydown', kd); return () => document.removeEventListener('keydown', kd);
}
// Auto-pause a loop when the tab hides; shows `el` (an overlay) while paused.
export function pauseOnHide(st, show) {
  const vis = () => { if (document.hidden && !st.paused) { st.paused = true; show && show(true); } };
  document.addEventListener('visibilitychange', vis);
  return { resume() { st.paused = false; show && show(false); st.last = 0; st.kick(); }, off() { document.removeEventListener('visibilitychange', vis); } };
}

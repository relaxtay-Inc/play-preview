// Spot the Difference for Relaxtay Play: two copies of a real Relaxtay house photo. The second copy has 5 to 7 changes made by code
// (something added, removed, recoloured, or a small patch mirrored). Tap either photo where they differ. Pairs and change regions are
// pre-generated: /img/spotdiff/index.json (+ the changed copies as webp; the original is the Jigsaw photo). Nov 8 2026 (worker G, newg-spotdiff).
export const LEVELS = { easy: { lv: 'easy', time: 180 }, medium: { lv: 'medium', time: 150 }, hard: { lv: 'hard', time: 120 } };
const KINDS = { kitchen: 'Kitchen', pool: 'Pool', game: 'Game room', living: 'Living room', bedroom: 'Bedroom', hottub: 'Hot tub', outdoor: 'Outdoors', house: '' };
let DATA = null;
async function load() { if (!DATA) DATA = await fetch('/play-preview/img/spotdiff/index.json').then(r => { if (!r.ok) throw new Error('index'); return r.json(); }); return DATA; }
function img(src) { return new Promise((ok, no) => { const i = new Image(); i.decoding = 'async'; i.onload = () => ok(i); i.onerror = no; i.src = src; }); }
export function mount(stage, ctx) {
  const V = ctx.variant || {}, L = { ...(LEVELS[V.lv || V.diff] || LEVELS.medium) }; if (V.time != null) L.time = V.time; const ZEN = !L.time;
  stage.innerHTML = `<style>
  .sd-wrap{display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .sd-hud{display:flex;gap:8px;align-items:stretch}.sd-hud>div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .sd-hud b{font-size:19px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.sd-hud small{font-weight:700;color:var(--muted);font-size:12px}.sd-hud b.warn{color:var(--win)}
  .sd-hint{flex:0 0 auto;min-width:112px;min-height:56px;border:0;border-radius:14px;background:var(--brand);color:#fff;font:800 16px Manrope,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.1;padding:0 14px;touch-action:manipulation}
  .sd-hint small{font-weight:700;font-size:11.5px;opacity:.95}.sd-hint:disabled{background:var(--t200);color:var(--brand-dd)}
  .sd-name{font:800 14px Manrope,system-ui,sans-serif;color:var(--brand-dd);display:flex;align-items:center;gap:8px;min-height:22px}.sd-name span{color:var(--muted);font-weight:700}
  .sd-pics{position:relative;display:flex;gap:8px;justify-content:center;touch-action:none}.sd-pics.stack{flex-direction:column;align-items:center}
  .sd-p{position:relative;border-radius:16px;overflow:hidden;box-shadow:var(--sh);background:#1d2527;touch-action:none;flex:0 0 auto}
  .sd-p canvas{display:block;width:100%;height:100%;touch-action:none}
  .sd-tag{position:absolute;left:8px;top:8px;background:rgba(13,21,23,.72);color:#fff;border-radius:999px;padding:4px 10px;font:800 12px Manrope,system-ui,sans-serif;pointer-events:none}
  .sd-msg{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:var(--brand);color:#fff;border-radius:999px;padding:8px 16px;font:800 15px Manrope,system-ui,sans-serif;pointer-events:none;opacity:0;transition:opacity .2s;white-space:nowrap;z-index:3}
  .sd-ov{position:absolute;inset:0;display:flex;align-items:flex-start;justify-content:center;padding:18px 14px;background:rgba(13,21,23,.42);z-index:4;border-radius:16px}
  .sd-card{background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 10px 40px rgba(13,21,23,.3);text-align:center;width:min(94%,430px)}
  .sd-band{background:var(--brand);padding:14px 0 12px}.sd-band img{width:min(52%,190px);height:auto;display:block;margin:0 auto}
  .sd-in{padding:14px 20px 18px}.sd-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:2px 0 6px;font-weight:400}.sd-card p{margin:0 0 14px;color:var(--ink2);font-size:15px;line-height:1.4}
  .sd-card .k{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--brand);margin-bottom:2px}
  .sd-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation}
  .sd-dots{display:flex;gap:6px;justify-content:center}.sd-dots i{width:14px;height:14px;border-radius:50%;border:2px solid var(--brand);display:block}.sd-dots i.on{background:var(--brand)}
  @media (max-width:600px){.sd-hud b{font-size:16px}.sd-hud>div{padding:5px 8px;flex-direction:column;gap:0}.sd-hint{min-width:88px}.sd-card h3{font-size:22px}.sd-card p{font-size:14px;margin-bottom:10px}.sd-band{padding:10px 0 8px}.sd-in{padding:10px 14px 14px}}
  </style><div class="sd-wrap"><div class="sd-hud"><div><small>Found</small><b id="sdF">0/0</b></div><div><small>${ZEN ? 'Time' : 'Time left'}</small><b id="sdT">${ZEN ? '0:00' : fmtT(L.time)}</b></div><div><small>Score</small><b id="sdS">0</b></div><button class="sd-hint" id="sdH" disabled>Hint<small>−150 · 3 left</small></button></div>
  <div class="sd-name" id="sdN">Loading…</div>
  <div class="sd-pics" id="sdP"><div class="sd-p" id="sdA"><canvas id="sdCA" aria-label="The original photo"></canvas><div class="sd-tag">Original</div></div><div class="sd-p" id="sdB"><canvas id="sdCB" aria-label="The changed photo. Tap where it is different."></canvas><div class="sd-tag">Spot the changes</div></div><div class="sd-msg" id="sdM"></div>
  <div class="sd-ov" id="sdO"><div class="sd-card"><div class="sd-band"><img src="/play-preview/img/logo-white.png" alt="Relaxtay"></div><div class="sd-in"><div class="k" id="sdK">Loading photos…</div><h3>Spot the Difference</h3><p id="sdIntro">Two photos of a Relaxtay house. The second one has a few changes. Tap a change on either photo when you see it.</p><button class="sd-go" id="sdGo" disabled>Start</button></div></div></div></div>
  <div class="sd-dots" id="sdD"></div></div>`;
  const $ = s => stage.querySelector(s), PICS = $('#sdP'), CA = $('#sdCA'), CB = $('#sdCB'), OV = $('#sdO'), HB = $('#sdH');
  const S = { state: 'load', pair: null, diffs: [], found: 0, score: 0, hints: 3, left: L.time, el: 0, t0: 0, pen: 0, miss: [], hint: null, lock: 0, recent: [], misses: 0 };
  let IA = null, IB = null, w = 0, h = 0, dpr = 1, dirty = true, raf = 0, destroyed = false;
  function fmtT(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  function layout() { const cw = PICS.getBoundingClientRect().width || stage.getBoundingClientRect().width, top = document.querySelector('.top'), tab = document.querySelector('.tabbar');
    const topH = top ? top.getBoundingClientRect().height : 0, tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0;
    const hud = $('.sd-hud').getBoundingClientRect().height + $('#sdN').getBoundingClientRect().height + 52, pr = PICS.getBoundingClientRect(), below = Math.max(0, stage.getBoundingClientRect().bottom - pr.bottom), ah = Math.max(200, __fit2Limit() - (pr.top + window.scrollY) - below - 4);   /* fit2-20261108: room actually left under the page header (was innerHeight - .top only, so it overflowed on iPad portrait/phone) */
    const ws = Math.min(cw, (ah - 8) / 2 * 4 / 3), wb = Math.min((cw - 8) / 2, ah * 4 / 3);
    const stack = ws >= wb; w = Math.floor(stack ? ws : wb); h = Math.round(w * 3 / 4); PICS.classList.toggle('stack', stack);
    for (const id of ['#sdA', '#sdB']) { const e = $(id); e.style.width = w + 'px'; e.style.height = h + 'px'; }
    dpr = Math.min(2, window.devicePixelRatio || 1); for (const c of [CA, CB]) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); } dirty = true; }
  function drawOne(C, I) { const X = C.getContext('2d'); X.setTransform(dpr, 0, 0, dpr, 0, 0); X.fillStyle = '#1d2527'; X.fillRect(0, 0, w, h); if (I) X.drawImage(I, 0, 0, w, h);
    const now = performance.now();
    for (const d of S.diffs) if (d.got || S.state === 'over') { const a = d.got ? Math.min(1, (now - d.got) / 260) : 1, R = Math.max(14, d.r * w * 1.12) * (1 + (1 - a) * .5);
      X.beginPath(); X.arc(d.x * w, d.y * h, R, 0, 7); X.lineWidth = 5; X.strokeStyle = 'rgba(255,255,255,.95)'; X.stroke(); X.lineWidth = 3; X.strokeStyle = d.got ? '#017785' : '#0d1517'; X.stroke();
      if (!d.got) { X.setLineDash([6, 5]); X.lineWidth = 2; X.strokeStyle = '#fff'; X.stroke(); X.setLineDash([]); } }
    for (const m of S.miss) if (m.c === C) { const a = Math.max(0, 1 - (now - m.t) / 700), q = 11; X.globalAlpha = a; X.lineCap = 'round'; X.beginPath(); X.moveTo(m.x * w - q, m.y * h - q); X.lineTo(m.x * w + q, m.y * h + q); X.moveTo(m.x * w + q, m.y * h - q); X.lineTo(m.x * w - q, m.y * h + q); X.lineWidth = 6; X.strokeStyle = '#fff'; X.stroke(); X.lineWidth = 3; X.strokeStyle = '#0d1517'; X.stroke(); X.globalAlpha = 1; }
    if (S.hint) { const a = (now - S.hint.t) / 2600, p = .5 + .5 * Math.sin(now / 130); X.beginPath(); X.arc(S.hint.x * w, S.hint.y * h, S.hint.r * w * (1 + .08 * p), 0, 7); X.lineWidth = 5; X.strokeStyle = `rgba(255,255,255,${.9 * (1 - a * .6)})`; X.stroke(); X.lineWidth = 3; X.strokeStyle = `rgba(1,119,133,${1 - a * .6})`; X.stroke(); } }
  function draw() { if (!w) return; drawOne(CA, IA); drawOne(CB, IB); }
  function animating() { const now = performance.now(); S.miss = S.miss.filter(m => now - m.t < 700); if (S.hint && now - S.hint.t > 2600) { S.hint = null; return true; } return S.miss.length || S.hint || S.diffs.some(d => d.got && now - d.got < 300); }
  function loop() { raf = 0; if (destroyed) return; if (S.state === 'play') { const el = (performance.now() - S.t0) / 1000 + S.pen, old = ZEN ? Math.floor(S.el) : Math.ceil(S.left); S.el = el; S.left = L.time - el;
      if ((ZEN ? Math.floor(S.el) : Math.ceil(S.left)) !== old) hud(); if (!ZEN && S.left <= 0) { S.left = 0; hud(); end(false); } }
    if (dirty || animating()) { draw(); dirty = false; } raf = requestAnimationFrame(loop); }
  function hud() { $('#sdF').textContent = S.found + '/' + S.diffs.length; const tb = $('#sdT'); tb.textContent = ZEN ? fmtT(S.el) : fmtT(S.left); tb.classList.toggle('warn', !ZEN && S.state === 'play' && S.left <= 15);
    $('#sdS').textContent = Math.max(0, S.score); HB.innerHTML = `Hint<small>−150 · ${S.hints} left</small>`; HB.disabled = S.state !== 'play' || S.hints <= 0;
    $('#sdD').innerHTML = S.diffs.map(d => `<i class="${d.got ? 'on' : ''}"></i>`).join(''); }
  function say(t, ms = 1000) { const m = $('#sdM'); m.textContent = t; m.style.opacity = 1; clearTimeout(say.t); say.t = setTimeout(() => m.style.opacity = 0, ms); }
  async function setup() { let all; try { all = await load(); } catch (e) { $('#sdK').textContent = 'Could not load the photos. Check the connection.'; return; } if (destroyed) return;
    const pool = all.filter(p => p.lv === L.lv), key = 'rp:spotdiff:last', last = (() => { try { return JSON.parse(localStorage.getItem(key)) || []; } catch (_) { return []; } })();
    const fresh = pool.filter(p => !last.includes(p.slug + p.kind)), from = fresh.length ? fresh : pool, pr = from[Math.floor(Math.random() * from.length)];
    try { localStorage.setItem(key, JSON.stringify([pr.slug + pr.kind, ...last].slice(0, 24))); } catch (_) { }
    try { [IA, IB] = await Promise.all([img(pr.a), img(pr.b)]); } catch (e) { $('#sdK').textContent = 'Could not load the photos. Check the connection.'; return; } if (destroyed) return;
    S.pair = pr; S.diffs = pr.d.map(d => ({ ...d, got: 0 })); const room = KINDS[pr.kind] || ''; $('#sdN').innerHTML = `${pr.name}${room ? ' <span>· ' + room + '</span>' : ''}`;
    $('#sdK').textContent = (room ? room + ' at ' : '') + pr.name; $('#sdIntro').textContent = `The second photo has ${S.diffs.length} changes. Tap a change on either photo when you see it.${ZEN ? ' No clock: take your time.' : ` You have ${fmtT(L.time)}.`}`;
    S.state = 'ready'; $('#sdGo').disabled = false; layout(); hud(); ctx.status(`Find ${S.diffs.length} differences at ${pr.name}. Tap Start.`); }
  function fit() { const top = document.querySelector('.top'), topH = top ? top.getBoundingClientRect().height : 0, r = stage.querySelector('.sd-wrap').getBoundingClientRect();
    if (r.top < topH || r.bottom > window.innerHeight + 2) window.scrollTo({ top: Math.max(0, window.scrollY + r.top - topH - 6), behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' }); }
  function start() { if (S.state !== 'ready') return; OV.style.display = 'none'; fit(); S.state = 'play'; S.t0 = performance.now(); S.pen = 0; hud(); ctx.status(`Find the ${S.diffs.length} differences. Tap either photo.`); dirty = true; }
  function card(k2, title, text) { OV.innerHTML = `<div class="sd-card"><div class="sd-band"><img src="/play-preview/img/logo-white.png" alt="Relaxtay"></div><div class="sd-in"><div class="k">${k2}</div><h3>${title}</h3><p>${text}</p></div></div>`; OV.style.display = ''; OV.style.background = 'rgba(13,21,23,.18)'; OV.style.pointerEvents = 'none'; }
  function end(won) { if (S.state !== 'play') return; S.state = 'over'; hud(); dirty = true; const nm = S.pair.name, left = Math.max(0, Math.round(S.left)), n = S.diffs.length;
    if (won) { const bonus = ZEN ? Math.max(0, 300 - Math.round(S.el)) : left * 4; S.score = Math.max(0, S.score) + bonus; hud(); card(nm, 'You spotted them all!', ZEN ? `All ${n} in ${fmtT(S.el)}.` : `${fmtT(left)} left on the clock. Time bonus +${bonus}.`);
      ctx.status(`All ${n} found! Score ${S.score}.`); setTimeout(() => !destroyed && ctx.win({ text: `You spotted all ${n} differences at ${nm}${ZEN ? ` in ${fmtT(S.el)}` : ` with ${fmtT(left)} to spare`}. Score ${S.score}.`, score: S.score }), 1300); }
    else { card(nm, "Time's up", `You found ${S.found} of ${n}. The rest are circled.`); ctx.status(`Time's up: ${S.found} of ${n} found.`);
      setTimeout(() => !destroyed && ctx.lose({ title: "Time's up", text: `You found ${S.found} of ${n} differences at ${nm}. Look from one photo to the other, part by part: colours, things that moved or vanished, and shapes that are flipped.` }), 1500); } }
  function tapAt(C, cx, cy) { if (S.state !== 'play') return; const now = performance.now(); if (now < S.lock) { say('Slow down a little…'); return; }
    const r = C.getBoundingClientRect(), u = (cx - r.left) / r.width, v = (cy - r.top) / r.height; if (u < 0 || v < 0 || u > 1 || v > 1) return;
    let hit = null, hd = 1e9; for (const d of S.diffs) { if (d.got) continue; const dist = Math.hypot(u - d.x, (v - d.y) * .75); if (dist < d.r * 1.2 + 14 / r.width && dist < hd) { hit = d; hd = dist; } }
    if (hit) { hit.got = now; S.found++; S.score += 100; if (S.hint && S.hint.d === hit) S.hint = null; say(['Nice!', 'Got it!', 'Spotted!', 'Yes!'][S.found % 4], 700); hud(); dirty = true; ctx.status(`${S.found} of ${S.diffs.length} found.`); if (S.found >= S.diffs.length) end(true); return; }
    S.miss.push({ c: C, x: u, y: v, t: now }); S.score -= 25; S.misses++; S.recent = S.recent.filter(t => now - t < 2500).concat(now); hud(); dirty = true;
    if (S.recent.length >= 4) { S.lock = now + 2000; S.recent = []; if (!ZEN) S.pen += 5; say(ZEN ? 'Too many wild taps' : 'Too many wild taps: −5 s', 1400); } }
  function hint() { if (S.state !== 'play' || S.hints <= 0) return; const left = S.diffs.filter(d => !d.got); if (!left.length) return; const d = left[Math.floor(Math.random() * left.length)], a = Math.random() * 7, o = d.r * .7;
    S.hint = { d, x: d.x + Math.cos(a) * o, y: d.y + Math.sin(a) * o * 1.33, r: Math.max(.11, d.r * 2.6), t: performance.now() }; S.hints--; S.score -= 150; hud(); dirty = true; say('Look inside the circle', 1500); }
  for (const C of [CA, CB]) { let g = null;
    C.addEventListener('pointerdown', e => { e.preventDefault(); if (g) { g.multi = true; return; } g = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), moved: false }; });
    C.addEventListener('pointermove', e => { if (g && e.pointerId === g.id && Math.hypot(e.clientX - g.x, e.clientY - g.y) > 14) g.moved = true; });
    const up = e => { if (!g || e.pointerId !== g.id) return; const gg = g; g = null; if (!gg.moved && !gg.multi && performance.now() - gg.t < 800) tapAt(C, gg.x, gg.y); };
    C.addEventListener('pointerup', up); C.addEventListener('pointercancel', () => { g = null; }); }
  PICS.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); PICS.addEventListener('gesturestart', e => e.preventDefault());
  HB.addEventListener('click', hint); $('#sdGo').addEventListener('click', start);
  stage._spotdiff = { S, L, start, tapAt, hint, toScreen: (which, u, v) => { const r = (which ? CB : CA).getBoundingClientRect(); return [r.left + u * r.width, r.top + v * r.height]; } };
  ctx.status('Loading the photos…'); layout(); setup(); raf = requestAnimationFrame(loop);
  const onRz = () => layout(); window.addEventListener('resize', onRz);
  const __F2 = { off() { window.removeEventListener('orientationchange', onRz); if (window.visualViewport) visualViewport.removeEventListener('resize', onRz); } }; window.addEventListener('orientationchange', onRz); setTimeout(onRz, 400); setTimeout(onRz, 1200); return { destroy() { if (__F2) __F2.off(); destroyed = true; cancelAnimationFrame(raf); window.removeEventListener('resize', onRz); clearTimeout(say.t); } };
}

/* fit2-20261108: size the board from the room left on screen (below the page header, above the phone tab bar / iPad home bar) so the whole game fits with no scrolling; re-fits on rotate/resize. Short stacked screens (phones) get a compact side panel (class fit2t). */
function __fit2SafeB() { try { let p = document.getElementById('fit2SafeB'); if (!p) { p = document.createElement('div'); p.id = 'fit2SafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }
function __fit2Limit() { const tab = document.querySelector('.tabbar'), tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0; return window.innerHeight - Math.max(tabH, __fit2SafeB()) - 8; }
function __fit2(stage, getBoard, o = {}) {
  let raf = 0, off = false, n = 0, t0 = 0;
  if (o.css) { const st = document.createElement('style'); st.textContent = o.css; stage.appendChild(st); }
  const bottomOf = (tight) => { let b = -1e9; const sk = (tight || o.skipAlways) && o.skip; for (const e of stage.querySelectorAll('*')) { const t = e.tagName; if (t === 'STYLE' || t === 'SCRIPT') continue; if (sk && e.closest(sk)) continue; const r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2 || r.bottom <= b) continue; const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || +cs.opacity < 0.05 || cs.position === 'fixed') continue; b = r.bottom; } return b + window.scrollY; };
  const run = () => { raf = 0; if (off) return; const B = getBoard(); if (!B || !B.isConnected) return;
    const now = performance.now(); if (now - t0 > 1000) { t0 = now; n = 0; } if (++n > 8) return;   // never loop
    const wrap = B.parentElement, ratio = o.ratio ? o.ratio() : 1, max = typeof o.max === 'function' ? o.max() : (o.max || 980), limit = __fit2Limit();
    const __b = () => typeof o.below === 'function' ? o.below(B) : (o.below || 0);
    const isStacked = () => { const side = o.side ? o.side() : null, sr = side && side.getBoundingClientRect(); return !sr || !sr.height || sr.top >= B.getBoundingClientRect().bottom - 4; };
    const fitOnce = (tight) => {
      B.style.minWidth = '0'; B.style.maxWidth = 'none'; const W = o.width ? o.width(B) : wrap.clientWidth, full = Math.min(W, max), min = Math.min(o.min || 220, W);
      B.style.width = Math.floor(full) + 'px';
      const roomB = limit - (B.getBoundingClientRect().top + window.scrollY) - __b();
      let S = Math.max(min, Math.min(full, roomB * ratio)); B.style.width = Math.floor(S) + 'px';
      for (let i = 0; i < 6; i++) {
        const st = isStacked(), bot = st ? bottomOf(tight) : B.getBoundingClientRect().bottom + window.scrollY + __b();
        const over = bot - limit; if (over <= 1) break;
        const S2 = Math.max(min, S - over * ratio); if (S2 >= S - 0.5) break; S = S2; B.style.width = Math.floor(S) + 'px';
      }
      return { S, full };
    };
    wrap.classList.remove('fit2t'); let r = fitOnce(false);
    if (o.tight !== false && o.side && (o.tightAny || isStacked()) && r.S < r.full * 0.97) { wrap.classList.add('fit2t'); r = fitOnce(true); }
    if (o.center !== false) B.style.marginLeft = B.style.marginRight = isStacked() ? 'auto' : '';
    if (o.post) o.post(B, r.S);
  };
  const go = () => { if (!raf && !off) raf = requestAnimationFrame(run); };
  const onRz = () => { n = 0; go(); };
  window.addEventListener('resize', onRz); window.addEventListener('orientationchange', onRz);
  let RO = null; try { RO = new ResizeObserver(go); RO.observe(stage); } catch (e) { }
  run(); setTimeout(onRz, 60); setTimeout(onRz, 400); setTimeout(onRz, 1200);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(onRz);
  return { fit: onRz, off() { off = true; cancelAnimationFrame(raf); window.removeEventListener('resize', onRz); window.removeEventListener('orientationchange', onRz); if (RO) RO.disconnect(); } };
}

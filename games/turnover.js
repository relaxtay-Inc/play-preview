// Turnover Rush (Relaxtay Play, Nov 8 2026, worker ngd): the guests arrive soon. Tap every mess to clean the house room by
// room (scrub spills 3 times, make the bed), but don't tap the fresh welcome things. Modes: kids, easy, medium, hard (messes
// keep coming), race the Relaxtay cleaning crew, and 2 players side by side. Tests read stage._turnover.
export const ROOMS = ['Living room', 'Kitchen', 'Bedroom', 'Bathroom', 'Pool deck', 'Game room'];
const MESS = { trash: 1, dish: 1, towel: 1, crumbs: 1, spill: 3, sock: 1, leaf: 1, can: 1, bed: 2 };
const KINDS = { 'Living room': ['trash', 'can', 'sock', 'crumbs', 'spill', 'dish'], 'Kitchen': ['dish', 'crumbs', 'spill', 'can', 'trash'], 'Bedroom': ['sock', 'towel', 'trash', 'crumbs'],
  'Bathroom': ['towel', 'spill', 'trash', 'towel'], 'Pool deck': ['leaf', 'leaf', 'can', 'towel', 'trash'], 'Game room': ['can', 'trash', 'crumbs', 'sock', 'spill'] };
const GOOD = ['basket', 'flowers', 'towels'];
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
// a room's messes in 0..1 room coordinates (same seed = same house for both players)
export function makeRoom(name, seed, n, decoys) { const rnd = mulberry(seed), items = [], kinds = KINDS[name];
  const free = (x, y, r) => items.every(o => Math.hypot(o.x - x, o.y - y) > r + o.r) && !(name === 'Pool deck' && x > .3 && x < .92 && y > .3 && y < .72 && false);
  if (name === 'Bedroom') items.push({ kind: 'bed', x: .5, y: .38, r: .17, hp: 2, max: 2 });
  let tries = 0; while (items.filter(o => !o.good).length < n && tries++ < 400) { const k = kinds[Math.floor(rnd() * kinds.length)], r = k === 'spill' ? .075 : .06, x = .1 + rnd() * .8, y = .14 + rnd() * .76;
    if (name === 'Pool deck' && k === 'leaf') { const px = .3 + rnd() * .55, py = .34 + rnd() * .34; if (free(px, py, r)) items.push({ kind: k, x: px, y: py, r, hp: 1, max: 1, drift: rnd() * 6 }); continue; }
    if (name === 'Pool deck' && x > .26 && x < .9 && y > .28 && y < .74) continue;
    if (free(x, y, r)) items.push({ kind: k, x, y, r, hp: MESS[k], max: MESS[k] }); }
  for (let i = 0; i < decoys; i++) { for (let j = 0; j < 60; j++) { const x = .12 + rnd() * .76, y = .16 + rnd() * .72; if (name === 'Pool deck' && x > .26 && x < .9 && y > .28 && y < .74) continue; if (free(x, y, .065)) { items.push({ kind: GOOD[Math.floor(rnd() * GOOD.length)], x, y, r: .06, good: true }); break; } } }
  return { name, items }; }
export function mount(stage, ctx) {
  const V = ctx.variant || {}, mode = V.mode || 'medium', two = mode === 'two', vs = mode === 'vs';
  const NROOMS = V.rooms || 5, TIME = V.time || 90, PER = V.per || 7, DECOYS = V.decoys == null ? 2 : V.decoys, RESPAWN = !!V.respawn, CREW = V.crew || 1.1;
  const SEED = Math.floor(Math.random() * 1e9), timers = []; let names = two ? ['Player 1', 'Player 2'] : ['You', 'Relaxtay'];
  const order = (() => { const r = mulberry(SEED), a = ROOMS.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, NROOMS); })();
  const P = two ? 2 : 1;
  stage.innerHTML = `<style>
  .tr-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;-webkit-user-select:none;user-select:none}
  .tr-hud{display:flex;gap:8px;width:min(100%,900px)}.tr-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}.tr-hud b{font-size:18px;color:var(--brand-dd)}.tr-hud small{font-weight:700;color:var(--muted);font-size:12px;overflow:hidden;text-overflow:ellipsis}
  .tr-hud .low b{color:#c4323a}
  .tr-bar{width:min(100%,900px);height:10px;border-radius:99px;background:var(--t100);overflow:hidden;position:relative}.tr-bar i{position:absolute;left:0;top:0;bottom:0;background:var(--brand);border-radius:99px;transition:width .3s}.tr-bar u{position:absolute;left:0;top:0;bottom:0;background:#0d1517;opacity:.35;border-radius:99px;transition:width .3s}
  .tr-arena{display:flex;gap:12px;justify-content:center;width:100%}
  .tr-p{position:relative;flex:1;max-width:900px;min-width:0}
  .tr-name{position:absolute;left:10px;top:8px;z-index:2;background:rgba(255,255,255,.92);border-radius:99px;padding:4px 10px;font-weight:800;font-size:13px;pointer-events:auto}
  .tr-c{display:block;width:100%;border-radius:20px;touch-action:none;box-shadow:var(--sh);background:#eef7f8}
  .tr-ov{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;pointer-events:none;text-align:center;padding:16px}
  .tr-ov span{background:rgba(13,21,23,.9);color:#fff;font-weight:800;border-radius:99px;padding:10px 18px;font-size:15px;max-width:90%}
  .tr-ov .big{font-family:Gilda,Georgia,serif;font-size:60px;color:var(--brand-dd);background:none;padding:0}
  .tr-go{pointer-events:auto;border:0;border-radius:99px;background:var(--brand);color:#fff;font:800 18px Manrope,system-ui,sans-serif;padding:14px 34px;box-shadow:0 6px 18px rgba(1,119,133,.4)}
  @media (orientation:portrait),(max-width:700px){.tr-two .tr-arena{flex-direction:column;align-items:center}.tr-two .tr-p{width:100%}}
  </style><div class="tr-wrap${two ? ' tr-two' : ''}"><div class="tr-hud" id="trH"></div><div class="tr-bar" id="trB"><u></u><i></i></div><div class="tr-arena">${[...Array(P).keys()].map(p => `<div class="tr-p">${two ? `<div class="tr-name" data-pname="${p}"><span class="nm-t">${names[p]}</span></div>` : ''}<canvas class="tr-c" data-c="${p}" aria-label="Tap the messes to clean them"></canvas><div class="tr-ov" data-o="${p}"></div></div>`).join('')}</div></div>`;
  const HUD = stage.querySelector('#trH'), BAR = stage.querySelector('#trB'), ARENA = stage.querySelector('.tr-arena');
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo.png';
  const boards = [...Array(P).keys()].map(p => ({ p, C: stage.querySelector(`[data-c="${p}"]`), O: stage.querySelector(`[data-o="${p}"]`), ri: 0, room: null, cleaned: 0, fx: [], slide: 0, penalty: 0, done: false, finishT: 0, nextSpawn: 4 }));
  const totalMess = order.reduce((s, n, i) => s + makeRoom(n, SEED + i * 101, PER + (n === 'Bedroom' ? 0 : 0), DECOYS).items.filter(o => !o.good).length, 0);
  for (const b of boards) { b.room = makeRoom(order[0], SEED, PER, DECOYS); }
  let w = 600, h = 420, started = false, paused = false, done = false, raf = 0, lastT = 0, t = 0, left = TIME, crew = 0;
  function fit() { const land = matchMedia('(orientation:landscape) and (min-width:700px)').matches, top = ARENA.getBoundingClientRect().top + (window.scrollY || 0), tb = document.querySelector('.tabbar'), tbH = tb && getComputedStyle(tb).display !== 'none' && getComputedStyle(tb).position === 'fixed' ? tb.offsetHeight : 0;
    let availH = window.innerHeight - tbH - Math.min(top, 380) - 14; const aw = ARENA.clientWidth || 360; const stack = two && !land;
    if (stack) availH = (availH - 12) / 2; const cw = two && !stack ? (aw - 12) / 2 : aw;
    const port = !land && !two; let bw = Math.min(cw, 900), bh = bw * (port ? 1.2 : .72); if (bh > availH) { bh = Math.max(220, availH); bw = Math.min(bw, bh / .62); } bh = Math.min(bh, bw * (port ? 1.3 : .9));
    const dpr = Math.min(2, window.devicePixelRatio || 1); w = Math.round(bw); h = Math.round(bh);
    for (const b of boards) { b.C.parentNode.style.maxWidth = w + 'px'; b.C.parentNode.style.width = w + 'px'; b.C.style.height = h + 'px'; b.C.width = w * dpr; b.C.height = h * dpr; b.C.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0); } }
  // ---- drawing helpers
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  function rr(X, x, y, ww, hh, r) { r = Math.max(0, Math.min(r, Math.abs(ww) / 2, Math.abs(hh) / 2)); X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + ww, y, x + ww, y + hh, r); X.arcTo(x + ww, y + hh, x, y + hh, r); X.arcTo(x, y + hh, x, y, r); X.arcTo(x, y, x + ww, y, r); X.closePath(); }
  function fill(X, c, x, y, ww, hh, r = 8) { X.fillStyle = c; rr(X, x, y, ww, hh, r); X.fill(); }
  function roomArt(X, name) { const W_ = w, H_ = h;
    if (name === 'Bathroom' || name === 'Kitchen') { X.fillStyle = '#f6f9f9'; X.fillRect(0, 0, W_, H_); X.strokeStyle = '#e4eced'; X.lineWidth = 1; const s = Math.max(24, W_ / 16); for (let x = 0; x < W_; x += s) { X.beginPath(); X.moveTo(x, 0); X.lineTo(x, H_); X.stroke(); } for (let y = 0; y < H_; y += s) { X.beginPath(); X.moveTo(0, y); X.lineTo(W_, y); X.stroke(); } }
    else if (name === 'Pool deck') { X.fillStyle = '#efe6d6'; X.fillRect(0, 0, W_, H_); X.strokeStyle = 'rgba(0,0,0,.05)'; for (let y = 0; y < H_; y += 18) { X.beginPath(); X.moveTo(0, y); X.lineTo(W_, y); X.stroke(); } }
    else { X.fillStyle = '#f3efe8'; X.fillRect(0, 0, W_, H_); X.strokeStyle = 'rgba(120,90,60,.08)'; X.lineWidth = 1; for (let y = 0; y < H_; y += 22) { X.beginPath(); X.moveTo(0, y); X.lineTo(W_, y); X.stroke(); for (let x = ((y / 22) % 2) * 60; x < W_; x += 120) { X.beginPath(); X.moveTo(x, y); X.lineTo(x, y + 22); X.stroke(); } } }
    const u = W_ / 100, v = H_ / 100;
    if (name === 'Living room') { fill(X, '#d9eef0', 22 * u, 30 * v, 56 * u, 44 * v, 14); fill(X, '#017785', 18 * u, 6 * v, 64 * u, 16 * v, 12); fill(X, '#01606b', 20 * u, 18 * v, 60 * u, 6 * v, 6); fill(X, '#ffffff', 36 * u, 42 * v, 28 * u, 18 * v, 8); X.strokeStyle = '#c3cdcf'; X.lineWidth = 2; rr(X, 36 * u, 42 * v, 28 * u, 18 * v, 8); X.stroke(); fill(X, '#0d1517', 30 * u, 93 * v, 40 * u, 5 * v, 3); fill(X, '#2fa36b', 88 * u, 8 * v, 8 * u, 8 * u, 99); }
    if (name === 'Kitchen') { fill(X, '#c3cdcf', 0, 0, W_, 14 * v, 0); fill(X, '#ffffff', 4 * u, 2 * v, 56 * u, 10 * v, 4); fill(X, '#0d1517', 64 * u, 2 * v, 18 * u, 10 * v, 4); X.strokeStyle = '#4a5759'; X.lineWidth = 2; for (const cx of [68, 77]) { X.beginPath(); X.arc(cx * u, 7 * v, 2.4 * u, 0, 7); X.stroke(); } fill(X, '#e4eced', 86 * u, 0, 14 * u, 22 * v, 4); fill(X, '#ffffff', 30 * u, 42 * v, 40 * u, 20 * v, 10); X.strokeStyle = '#c3cdcf'; rr(X, 30 * u, 42 * v, 40 * u, 20 * v, 10); X.stroke(); for (const sx of [34, 46, 58]) fill(X, '#017785', sx * u, 66 * v, 7 * u, 7 * u, 99); }
    if (name === 'Bedroom') { fill(X, '#d9eef0', 14 * u, 62 * v, 72 * u, 30 * v, 14); fill(X, '#ffffff', 30 * u, 8 * v, 40 * u, 56 * v, 10); X.strokeStyle = '#c3cdcf'; X.lineWidth = 2; rr(X, 30 * u, 8 * v, 40 * u, 56 * v, 10); X.stroke(); fill(X, '#ffffff', 33 * u, 11 * v, 15 * u, 9 * v, 6); fill(X, '#ffffff', 52 * u, 11 * v, 15 * u, 9 * v, 6); X.strokeStyle = '#e4eced'; rr(X, 33 * u, 11 * v, 15 * u, 9 * v, 6); X.stroke(); rr(X, 52 * u, 11 * v, 15 * u, 9 * v, 6); X.stroke(); fill(X, '#0d1517', 20 * u, 10 * v, 8 * u, 10 * v, 4); fill(X, '#0d1517', 72 * u, 10 * v, 8 * u, 10 * v, 4); }
    if (name === 'Bathroom') { fill(X, '#ffffff', 6 * u, 8 * v, 34 * u, 30 * v, 22); X.strokeStyle = '#c3cdcf'; X.lineWidth = 2; rr(X, 6 * u, 8 * v, 34 * u, 30 * v, 22); X.stroke(); fill(X, '#b3dde2', 9 * u, 12 * v, 28 * u, 22 * v, 18); fill(X, '#ffffff', 60 * u, 4 * v, 22 * u, 14 * v, 8); X.strokeStyle = '#c3cdcf'; rr(X, 60 * u, 4 * v, 22 * u, 14 * v, 8); X.stroke(); fill(X, '#e4eced', 86 * u, 40 * v, 10 * u, 18 * v, 6); fill(X, '#017785', 40 * u, 70 * v, 22 * u, 14 * v, 8); }
    if (name === 'Pool deck') { fill(X, '#ffffff', 26 * u, 26 * v, 66 * u, 50 * v, 14); const gr = X.createLinearGradient(0, 30 * v, 0, 72 * v); gr.addColorStop(0, '#1fb3c2'); gr.addColorStop(1, '#0f8d9b'); X.fillStyle = gr; rr(X, 28 * u, 28 * v, 62 * u, 46 * v, 12); X.fill(); X.strokeStyle = 'rgba(255,255,255,.3)'; X.lineWidth = 2; for (let k = 0; k < 4; k++) { X.beginPath(); for (let x = 30 * u; x < 88 * u; x += 6) X.lineTo(x, (34 + k * 11) * v + Math.sin(x / 15 + t * 2 + k) * 2); X.stroke(); } for (const ly of [10, 84]) { fill(X, '#ffffff', 4 * u, ly * v, 16 * u, 8 * v, 4); fill(X, '#017785', 5 * u, (ly + 1) * v, 5 * u, 6 * v, 3); } }
    if (name === 'Game room') { fill(X, '#014b54', 22 * u, 26 * v, 56 * u, 40 * v, 10); fill(X, '#017785', 25 * u, 30 * v, 50 * u, 32 * v, 8); X.fillStyle = '#0d1517'; for (const [px, py] of [[25, 30], [50, 30], [75, 30], [25, 62], [50, 62], [75, 62]]) { X.beginPath(); X.arc(px * u, py * v, 1.6 * u, 0, 7); X.fill(); } fill(X, '#0d1517', 4 * u, 6 * v, 12 * u, 20 * v, 4); fill(X, '#1fb3c2', 6 * u, 8 * v, 8 * u, 7 * v, 2); fill(X, '#0d1517', 84 * u, 6 * v, 12 * u, 20 * v, 4); fill(X, '#f2b84b', 86 * u, 8 * v, 8 * u, 7 * v, 2); }
    if (LOGO.complete && LOGO.naturalWidth) { const lw = Math.min(120, W_ * .2), lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.globalAlpha = .5; X.drawImage(LOGO, W_ - lw - 10, H_ - lh - 8, lw, lh); X.globalAlpha = 1; } }
  function item(X, o) { const s = Math.min(w, h) * 1.2, r = o.r * s, x = o.x * w, y = o.y * h + (o.kind === 'leaf' ? Math.sin(t * 1.5 + o.drift) * 4 : 0);
    X.save(); X.translate(x, y); if (o.pop) { const k = 1 + o.pop * .3; X.scale(k, k); }
    if (!o.good) { X.fillStyle = 'rgba(1,119,133,.12)'; X.beginPath(); X.arc(0, 0, r * 1.25, 0, 7); X.fill(); }
    switch (o.kind) {
      case 'trash': X.fillStyle = '#e4eced'; X.beginPath(); for (let k = 0; k < 9; k++) { const a = k / 9 * 6.28, q = r * (.62 + (k % 2) * .22); X.lineTo(Math.cos(a) * q, Math.sin(a) * q); } X.closePath(); X.fill(); X.strokeStyle = '#0d1517'; X.lineWidth = 2; X.stroke(); X.beginPath(); X.moveTo(-r * .3, -r * .1); X.lineTo(r * .2, r * .2); X.moveTo(-r * .1, r * .3); X.lineTo(r * .3, -r * .2); X.stroke(); break;
      case 'can': X.rotate(.9); fill(X, '#c3cdcf', -r * .38, -r * .7, r * .76, r * 1.4, r * .2); fill(X, '#017785', -r * .38, -r * .35, r * .76, r * .7, 2); fill(X, '#4a5759', -r * .3, -r * .75, r * .6, r * .12, 2); break;
      case 'dish': X.fillStyle = '#ffffff'; X.beginPath(); X.arc(0, 0, r * .85, 0, 7); X.fill(); X.strokeStyle = '#c3cdcf'; X.lineWidth = 2; X.stroke(); X.beginPath(); X.arc(0, 0, r * .55, 0, 7); X.stroke(); X.fillStyle = '#c98a1c'; for (const [a, b] of [[-.2, -.1], [.15, .1], [0, .25], [.25, -.2]]) { X.beginPath(); X.arc(a * r, b * r, r * .09, 0, 7); X.fill(); } break;
      case 'towel': X.rotate(-.4); fill(X, '#ffffff', -r * .9, -r * .5, r * 1.8, r, r * .3); X.strokeStyle = '#c3cdcf'; X.lineWidth = 1.5; rr(X, -r * .9, -r * .5, r * 1.8, r, r * .3); X.stroke(); X.fillStyle = '#017785'; X.fillRect(-r * .9, -r * .2, r * 1.8, r * .14); X.fillRect(-r * .9, r * .1, r * 1.8, r * .08); break;
      case 'crumbs': X.fillStyle = '#c98a1c'; for (let k = 0; k < 12; k++) { const a = k * 2.4, q = r * (.2 + (k % 4) * .18); X.beginPath(); X.arc(Math.cos(a) * q, Math.sin(a) * q, r * (.07 + (k % 3) * .03), 0, 7); X.fill(); } break;
      case 'sock': X.rotate(.5); X.fillStyle = '#0d1517'; rr(X, -r * .25, -r * .8, r * .5, r * 1.1, r * .2); X.fill(); rr(X, -r * .25, r * .05, r * .9, r * .45, r * .22); X.fill(); X.fillStyle = '#ffffff'; X.fillRect(-r * .25, -r * .8, r * .5, r * .18); break;
      case 'leaf': X.rotate(o.drift); X.fillStyle = '#2fa36b'; X.beginPath(); X.ellipse(0, 0, r * .8, r * .4, 0, 0, 7); X.fill(); X.strokeStyle = '#1d6f47'; X.lineWidth = 1.5; X.beginPath(); X.moveTo(-r * .8, 0); X.lineTo(r * .8, 0); X.stroke(); break;
      case 'spill': { const k = o.hp / o.max; X.globalAlpha = .4 + .6 * k; X.fillStyle = '#8a6a4a'; X.beginPath(); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28, q = r * (.55 + .3 * Math.sin(i * 1.9)) * (.5 + .5 * k); X.lineTo(Math.cos(a) * q, Math.sin(a) * q); } X.closePath(); X.fill(); X.globalAlpha = 1;
        X.fillStyle = '#fff'; X.font = `800 ${Math.round(r * .5)}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('×' + o.hp, 0, 0); break; }
      case 'bed': { const bw = r * 2.3, bh = r * 2.2; X.fillStyle = 'rgba(1,119,133,.85)'; X.beginPath(); X.moveTo(-bw / 2, -bh * .05); X.quadraticCurveTo(-bw * .1, -bh * .35, bw * .3, -bh * .1); X.lineTo(bw / 2, bh * .1); X.quadraticCurveTo(bw * .1, bh * .55, -bw * .45, bh * .45); X.closePath(); X.fill();
        X.fillStyle = '#fff'; X.font = `800 ${Math.round(r * .32)}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(o.hp === 2 ? 'Make the bed ×2' : 'Once more!', 0, bh * .12); break; }
      case 'basket': fill(X, '#c98a1c', -r * .8, -r * .2, r * 1.6, r * .9, r * .3); X.fillStyle = '#f2b84b'; X.beginPath(); X.arc(-r * .3, -r * .3, r * .3, 0, 7); X.arc(r * .3, -r * .35, r * .28, 0, 7); X.fill(); X.fillStyle = '#2fa36b'; X.beginPath(); X.arc(0, -r * .5, r * .25, 0, 7); X.fill(); X.strokeStyle = '#8a6a4a'; X.lineWidth = 2; X.beginPath(); X.arc(0, -r * .2, r * .7, Math.PI, 0); X.stroke(); tag(X, r); break;
      case 'flowers': fill(X, '#ffffff', -r * .3, 0, r * .6, r * .7, r * .15); X.strokeStyle = '#2fa36b'; X.lineWidth = 2; for (const a of [-.5, 0, .5]) { X.beginPath(); X.moveTo(0, 0); X.lineTo(Math.sin(a) * r * .7, -r * .6); X.stroke(); X.fillStyle = a ? '#ffffff' : '#f2b84b'; X.beginPath(); X.arc(Math.sin(a) * r * .7, -r * .68, r * .2, 0, 7); X.fill(); X.strokeStyle = '#c3cdcf'; X.stroke(); X.strokeStyle = '#2fa36b'; } tag(X, r); break;
      case 'towels': for (let k = 0; k < 3; k++) { fill(X, k % 2 ? '#017785' : '#ffffff', -r * .7, r * (.3 - k * .3), r * 1.4, r * .3, r * .12); X.strokeStyle = '#c3cdcf'; X.lineWidth = 1; rr(X, -r * .7, r * (.3 - k * .3), r * 1.4, r * .3, r * .12); X.stroke(); } tag(X, r); break; }
    X.restore(); }
  function tag(X, r) { X.fillStyle = '#0d1517'; rr(X, -r * .55, r * .7, r * 1.1, r * .36, r * .18); X.fill(); X.fillStyle = '#fff'; X.font = `800 ${Math.max(8, Math.round(r * .24))}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('KEEP', 0, r * .89); }
  function draw(b) { const X = b.C.getContext('2d'); X.clearRect(0, 0, w, h); X.save(); if (b.slide > 0) X.translate(-w * (1 - b.slide) * 0, 0);
    roomArt(X, b.room.name); for (const o of b.room.items) if (!o.gone) item(X, o);
    for (const f of b.fx) { X.globalAlpha = Math.max(0, 1 - f.t / .7); if (f.txt) { X.fillStyle = f.c || '#017785'; X.font = `900 ${Math.round(Math.max(16, w * .035))}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.strokeStyle = '#fff'; X.lineWidth = 4; X.strokeText(f.txt, f.x, f.y - f.t * 40); X.fillText(f.txt, f.x, f.y - f.t * 40); }
      else { X.strokeStyle = '#1fb3c2'; X.lineWidth = 2; for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28 + f.t * 3, q = 8 + f.t * 40; X.beginPath(); X.moveTo(f.x + Math.cos(a) * q * .5, f.y + Math.sin(a) * q * .5); X.lineTo(f.x + Math.cos(a) * q, f.y + Math.sin(a) * q); X.stroke(); } } } X.globalAlpha = 1;
    // room label
    X.fillStyle = 'rgba(13,21,23,.82)'; const lab = `${b.room.name} · room ${b.ri + 1} of ${NROOMS}`; X.font = `800 ${Math.round(Math.max(12, Math.min(16, w * .03)))}px Manrope,system-ui,sans-serif`; const tw = X.measureText(lab).width + 22; rr(X, (w - tw) / 2, h - 34, tw, 26, 13); X.fill(); X.fillStyle = '#fff'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(lab, w / 2, h - 21);
    if (b.penalty > 0) { X.fillStyle = `rgba(196,50,58,${b.penalty * .25})`; X.fillRect(0, 0, w, h); }
    X.restore(); }
  const left_ = b => b.room.items.filter(o => !o.good && !o.gone).length;
  function hud() { const lt = Math.max(0, left), low = lt < 10;
    const doneMess = boards[0].cleaned; BAR.querySelector('i').style.width = Math.min(100, doneMess / totalMess * 100) + '%';
    BAR.querySelector('u').style.width = (vs ? Math.min(100, crew / totalMess * 100) : two ? Math.min(100, boards[1].cleaned / totalMess * 100) : 0) + '%';
    if (two) HUD.innerHTML = `<div class="${low ? 'low' : ''}"><b>${fmt(lt)}</b><small>left</small></div>${boards.map((b, i) => `<div data-pname="${i}"><b>${Math.min(b.ri + (b.done ? 0 : 0), NROOMS)}${b.done ? '' : ''}/${NROOMS}</b><small><span class="nm-t">${names[i]}</span> rooms</small></div>`).join('')}`;
    else if (vs) HUD.innerHTML = `<div class="${low ? 'low' : ''}"><b>${fmt(lt)}</b><small>left</small></div><div><b>${boards[0].ri}/${NROOMS}</b><small>yours</small></div><div><b>${Math.min(NROOMS, crewRooms())}/${NROOMS}</b><small>Relaxtay</small></div>`;
    else HUD.innerHTML = `<div class="${low ? 'low' : ''}"><b>${fmt(lt)}</b><small>left</small></div><div><b>${boards[0].ri}/${NROOMS}</b><small>rooms done</small></div><div><b>${left_(boards[0])}</b><small>messes</small></div>`; }
  function crewRooms() { let s = 0, n = 0; for (let i = 0; i < NROOMS; i++) { const k = makeRoomCount[i]; if (crew >= s + k) { n++; s += k; } else break; } return n; }
  const makeRoomCount = order.map((n, i) => makeRoom(n, SEED + i * 101, PER, DECOYS).items.filter(o => !o.good).length);
  // ---- taps
  function tapAt(b, px, py) { if (!started || done || paused || b.done || b.slide > 0) return; const s = Math.min(w, h) * 1.2; let hit = null, bd = 1e9;
    for (const o of b.room.items) { if (o.gone) continue; const oy = o.y * h + (o.kind === 'leaf' ? Math.sin(t * 1.5 + o.drift) * 4 : 0), d = Math.hypot(o.x * w - px, oy - py), rad = o.r * s * (o.kind === 'bed' ? 1.25 : 1.35) + 6; if (d < rad && d < bd) { bd = d; hit = o; } }
    if (!hit) return; if (hit.good) { left -= 3; b.penalty = 1; b.fx.push({ x: px, y: py, t: 0, txt: '−3 s  keep it!', c: '#c4323a' }); ctx.status('That one is for the guests! Leave the welcome things out. −3 seconds.'); hud(); return; }
    hit.hp--; hit.pop = 1; b.fx.push({ x: px, y: py, t: 0 });
    if (hit.hp <= 0) { hit.gone = true; b.cleaned++; b.fx.push({ x: px, y: py - 10, t: 0, txt: '✓' }); if (!left_(b)) roomDone(b); }
    hud(); }
  function roomDone(b) { b.fx.push({ x: w / 2, y: h / 2, t: 0, txt: `${b.room.name} clean!` }); if (b.ri + 1 >= NROOMS) { b.ri = NROOMS; b.done = true; b.finishT = t; hud(); return check(); }
    b.slide = 1; timers.push(setTimeout(() => { b.ri++; b.room = makeRoom(order[b.ri], SEED + b.ri * 101, PER, DECOYS); b.slide = 0; b.nextSpawn = t + 4; hud(); }, 450)); }
  for (const b of boards) { b.C.addEventListener('pointerdown', e => { e.preventDefault(); const r = b.C.getBoundingClientRect(); tapAt(b, (e.clientX - r.left) * w / r.width, (e.clientY - r.top) * h / r.height); }); }
  function check() { if (done) return;
    if (two) { const fin = boards.filter(b => b.done); if (fin.length) { const wnr = fin.length === 2 ? (boards[0].finishT <= boards[1].finishT ? 0 : 1) : fin[0].p; return end(true, '', `${names[wnr]} cleaned the whole house first, with ${fmt(Math.max(0, left))} to spare!`); }
      if (left <= 0) { const [a, c] = boards; return end(true, '', a.cleaned === c.cleaned ? `Time’s up and it’s a tie: ${a.cleaned} messes each.` : `Time’s up! ${a.cleaned > c.cleaned ? names[0] : names[1]} cleaned more: ${Math.max(a.cleaned, c.cleaned)} to ${Math.min(a.cleaned, c.cleaned)}.`); } return; }
    const b = boards[0];
    if (b.done) return end(true, '', vs ? `You beat the Relaxtay crew with ${fmt(Math.max(0, left))} to spare!` : `The house is spotless with ${fmt(Math.max(0, left))} to spare. The guests will love it!`, Math.round(left * 20 + b.cleaned * 10));
    if (vs && crew >= totalMess) return end(false, 'The crew won', `The Relaxtay crew finished first. You cleaned ${b.ri} of ${NROOMS} rooms.`);
    if (left <= 0) return end(false, 'The guests are here!', `Ding dong! You cleaned ${b.ri} of ${NROOMS} rooms. Try again, a bit faster?`); }
  function update(dt) { const s = dt / 1000; t += s; left -= s; if (vs) crew += CREW * s;
    for (const b of boards) { b.penalty = Math.max(0, b.penalty - s * 2.5); for (const f of b.fx) f.t += s; b.fx = b.fx.filter(f => f.t < .7); for (const o of b.room.items) if (o.pop) o.pop = Math.max(0, o.pop - s * 6);
      if (RESPAWN && !b.done && t > b.nextSpawn && left_(b) > 0 && left_(b) < PER + 2) { b.nextSpawn = t + 3.5 + Math.random() * 2; const kinds = KINDS[b.room.name], k = kinds[Math.floor(Math.random() * kinds.length)];
        for (let j = 0; j < 30; j++) { const x = .1 + Math.random() * .8, y = .14 + Math.random() * .74; if (b.room.name === 'Pool deck' && x > .26 && x < .9 && y > .28 && y < .74) continue; if (b.room.items.every(o => o.gone || Math.hypot(o.x - x, o.y - y) > .14)) { b.room.items.push({ kind: k === 'leaf' ? 'trash' : k, x, y, r: .06, hp: k === 'spill' ? 3 : 1, max: k === 'spill' ? 3 : 1, fresh: 1 }); b.fx.push({ x: x * w, y: y * h - 20, t: 0, txt: 'Oops!', c: '#4a5759' }); break; } } } }
    check(); }
  function loop(ts) { raf = 0; if (done || paused || !started) return; const dt = Math.min(80, ts - (lastT || ts)); lastT = ts;
    if (stage._turnover.beforeFrame) try { stage._turnover.beforeFrame(); } catch (e) { }
    update(dt); for (const b of boards) draw(b); if (Math.floor(t * 4) !== loop.q) { loop.q = Math.floor(t * 4); hud(); } if (!done) raf = requestAnimationFrame(loop); }
  const msg = (p, hh) => { boards[p].O.innerHTML = hh; };
  function end(ok, title, text, score) { done = true; cancelAnimationFrame(raf); for (const b of boards) draw(b); hud(); ctx.status(text);
    if (ok) timers.push(setTimeout(() => ctx.win({ text, score }), 900)); else { msg(0, `<span>${title}</span>`); timers.push(setTimeout(() => ctx.lose({ title, text }), 1100)); } }
  function begin() { if (started || done) return; started = true; boards.forEach((b, i) => msg(i, '')); lastT = 0; ctx.status(vs ? 'Clean every room before the Relaxtay crew does!' : two ? 'Race! Clean every room of your house first.' : `Clean all ${NROOMS} rooms before the guests arrive!`); raf = requestAnimationFrame(loop); }
  let counting = false; function countdown() { if (counting) return; counting = true; let n = 3; const t1 = () => { if (done) return; if (!n) { counting = false; begin(); return; } boards.forEach((b, i) => msg(i, `<span class="big">${n}</span>`)); n--; timers.push(setTimeout(t1, 600)); }; t1(); }
  function startCard() { msg(0, `<span>${DECOYS ? 'Tap the messes. Leave the “KEEP” welcome things!' : 'Tap every mess to clean it!'}</span><button class="tr-go" id="trGo">Start</button>`); if (two) msg(1, '<span>Get ready!</span>'); stage.querySelector('#trGo').addEventListener('click', () => (two || vs ? countdown() : begin())); }
  const pauseNow = () => { if (started && !done && !paused) { paused = true; cancelAnimationFrame(raf); raf = 0; msg(0, '<span>Paused</span><button class="tr-go" id="trRes">Keep cleaning</button>'); stage.querySelector('#trRes').addEventListener('click', resume); } };
  const resume = () => { if (!paused) return; paused = false; msg(0, ''); lastT = 0; raf = raf || requestAnimationFrame(loop); };
  const vis = () => { if (document.hidden) pauseNow(); }; document.addEventListener('visibilitychange', vis);
  const onRs = () => { fit(); boards.forEach(draw); }; window.addEventListener('resize', onRs);
  fit(); hud(); boards.forEach(draw); startCard(); LOGO.onload = () => boards.forEach(draw);
  ctx.status(vs ? `Race the Relaxtay cleaning crew through ${NROOMS} rooms.` : two ? `2 players: each cleans the same ${NROOMS} rooms. First to finish wins.` : `The guests arrive in ${fmt(TIME)}. Clean ${NROOMS} rooms!`);
  if (two) import('../names.js' + new URL(import.meta.url).search).then(m => { if (done) return; m.players(stage, { game: 'turnover', variant: V.id, seats: [{ name: 'Player 1', color: '#017785', label: 'Left / top house' }, { name: 'Player 2', color: '#0d1517', label: 'Right / bottom house' }], onNames: n => { names = n; m.paint(stage, n); hud(); } }); }).catch(() => { });
  stage._turnover = { get boards() { return boards; }, get started() { return started; }, get done() { return done; }, get size() { return [w, h]; }, get t() { return t; }, beforeFrame: null, tapAt };
  requestAnimationFrame(() => { fit(); boards.forEach(draw); });
  return { pause: pauseNow, resume, destroy() { done = true; cancelAnimationFrame(raf); timers.forEach(clearTimeout); window.removeEventListener('resize', onRs); document.removeEventListener('visibilitychange', vis); } };
}

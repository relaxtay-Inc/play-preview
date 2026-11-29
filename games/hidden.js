// Hidden Object for Relaxtay Play: real Relaxtay room photos (the Jigsaw photo sets, /img/jigsaw/index.json) with 8 to 12 small
// drawn objects hidden in them (beach ball, sunglasses, key, rubber duck, flip-flop, Relaxtay coin ...). Each object takes on a little
// of the photo's own colour where it sits, so it blends in. Tap an object to find it. Pinch (or the + and − buttons) to zoom, drag to look
// around. Hints cost score. Find them all before the clock runs out. Nov 8 2026 (worker G, newg-hidden).
const IW = 1000, IH = 750;
export const LEVELS = { easy: { n: 8, r: [38, 44], blend: .26, alpha: .92, time: 240 }, medium: { n: 10, r: [29, 34], blend: .4, alpha: .86, time: 210 }, hard: { n: 12, r: [22, 26], blend: .5, alpha: .8, time: 180 } };
const KINDS = { kitchen: 'Kitchen', pool: 'Pool', game: 'Game room', living: 'Living room', bedroom: 'Bedroom', hottub: 'Hot tub', outdoor: 'Outdoors', house: '' };
// ---- the objects: each draws itself inside a box from -1..1, with p(name) giving its (blended) colours
const T = '#017785', TL = '#5fb6bf', TD = '#014b54', K = '#0d1517', G = '#8a9597', GL = '#cfd6d7', W = '#ffffff';
function circ(X, x, y, r) { X.beginPath(); X.arc(x, y, r, 0, Math.PI * 2); }
function ell(X, x, y, rx, ry, a = 0) { X.beginPath(); X.ellipse(x, y, rx, ry, a, 0, Math.PI * 2); }
function rrect(X, x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
function fs(X, f, s, lw = .08) { if (f) { X.fillStyle = f; X.fill(); } if (s) { X.lineWidth = lw; X.strokeStyle = s; X.stroke(); } }
export const OBJ = {
  ball: { name: 'Beach ball', draw(X, p) { const c = [p(T), p(W), p(G), p(W), p(TL), p(W)]; for (let i = 0; i < 6; i++) { X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, .95, i * Math.PI / 3, (i + 1) * Math.PI / 3); X.closePath(); X.fillStyle = c[i]; X.fill(); }
    circ(X, 0, 0, .95); fs(X, null, p(K), .07); circ(X, 0, 0, .16); fs(X, p(W), p(K), .05); X.fillStyle = 'rgba(255,255,255,.35)'; ell(X, -.38, -.42, .26, .14, -.7); X.fill(); } },
  shades: { name: 'Sunglasses', draw(X, p) { X.lineCap = 'round'; X.beginPath(); X.moveTo(-.95, -.25); X.lineTo(-.82, -.32); X.moveTo(.95, -.25); X.lineTo(.82, -.32); X.lineWidth = .1; X.strokeStyle = p(K); X.stroke();
    for (const s of [-1, 1]) { rrect(X, s > 0 ? .08 : -.82, -.32, .74, .52, .22); fs(X, p(K), p(K), .07); X.fillStyle = 'rgba(255,255,255,.28)'; ell(X, s * .55, -.15, .14, .07, -.4); X.fill(); }
    X.beginPath(); X.moveTo(-.1, -.2); X.quadraticCurveTo(0, -.32, .1, -.2); X.lineWidth = .09; X.strokeStyle = p(K); X.stroke(); } },
  key: { name: 'Key', draw(X, p) { circ(X, -.55, 0, .38); fs(X, p(GL), p(K), .07); circ(X, -.55, 0, .15); fs(X, p(W), p(K), .05);
    X.beginPath(); X.rect(-.2, -.1, 1.1, .2); fs(X, p(GL), p(K), .06); X.beginPath(); X.rect(.48, .1, .14, .24); X.rect(.72, .1, .14, .32); fs(X, p(GL), p(K), .05); } },
  duck: { name: 'Rubber duck', draw(X, p) { ell(X, .05, .32, .78, .5); fs(X, p(GL), p(K), .07); circ(X, -.32, -.32, .4); fs(X, p(GL), p(K), .07);
    X.beginPath(); X.moveTo(-.68, -.36); X.quadraticCurveTo(-1, -.3, -.98, -.18); X.quadraticCurveTo(-.82, -.12, -.66, -.2); X.closePath(); fs(X, p(T), p(K), .05); circ(X, -.36, -.42, .07); fs(X, p(K));
    X.beginPath(); X.moveTo(.0, .2); X.quadraticCurveTo(.35, .0, .62, .22); X.lineWidth = .07; X.strokeStyle = p(G); X.stroke(); } },
  flipflop: { name: 'Flip-flop', draw(X, p) { X.beginPath(); X.moveTo(0, -.95); X.bezierCurveTo(.5, -.95, .5, -.2, .38, .3); X.bezierCurveTo(.3, .8, .2, .95, 0, .95); X.bezierCurveTo(-.25, .95, -.32, .7, -.36, .3); X.bezierCurveTo(-.45, -.3, -.5, -.95, 0, -.95); fs(X, p(T), p(K), .07);
    X.beginPath(); X.moveTo(-.38, .05); X.quadraticCurveTo(-.1, -.3, 0, -.55); X.quadraticCurveTo(.1, -.3, .4, .05); X.lineWidth = .14; X.lineCap = 'round'; X.strokeStyle = p(W); X.stroke(); circ(X, 0, -.55, .08); fs(X, p(W), p(K), .04); } },
  coin: { name: 'Relaxtay coin', draw(X, p) { circ(X, 0, 0, .92); fs(X, p(GL), p(K), .07); circ(X, 0, 0, .72); fs(X, p(T), p(TD), .05);
    X.fillStyle = p(W); X.font = '800 1.05px Gilda, Georgia, serif'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('R', 0, .06); } },
  shell: { name: 'Seashell', draw(X, p) { X.beginPath(); X.moveTo(0, .85); X.bezierCurveTo(-1.1, .2, -.9, -.9, 0, -.9); X.bezierCurveTo(.9, -.9, 1.1, .2, 0, .85); fs(X, p(W), p(K), .07);
    X.beginPath(); for (let i = -2; i <= 2; i++) { X.moveTo(0, .78); X.quadraticCurveTo(i * .3, -.1, i * .3, -.82 + Math.abs(i) * .1); } X.lineWidth = .06; X.strokeStyle = p(G); X.stroke(); rrect(X, -.25, .7, .5, .22, .06); fs(X, p(GL), p(K), .05); } },
  icecream: { name: 'Ice cream', draw(X, p) { X.beginPath(); X.moveTo(-.48, -.05); X.lineTo(.48, -.05); X.lineTo(0, .98); X.closePath(); fs(X, p(GL), p(K), .07);
    X.beginPath(); X.moveTo(-.3, .15); X.lineTo(.2, .6); X.moveTo(.3, .15); X.lineTo(-.2, .6); X.lineWidth = .05; X.strokeStyle = p(G); X.stroke();
    circ(X, 0, -.42, .5); fs(X, p(TL), p(K), .07); circ(X, -.18, -.55, .14); fs(X, p(W)); } },
  pineapple: { name: 'Pineapple', draw(X, p) { for (const a of [-.5, 0, .5]) { X.beginPath(); X.moveTo(0, -.3); X.quadraticCurveTo(a * .9, -.75, a * .6, -1); X.quadraticCurveTo(a * .2, -.6, 0, -.3); fs(X, p(T), p(TD), .05); }
    ell(X, 0, .32, .5, .62); fs(X, p(GL), p(K), .07); X.save(); ell(X, 0, .32, .5, .62); X.clip(); X.beginPath(); for (let i = -4; i <= 4; i++) { X.moveTo(i * .22 - .6, -.4); X.lineTo(i * .22 + .6, 1); X.moveTo(i * .22 + .6, -.4); X.lineTo(i * .22 - .6, 1); } X.lineWidth = .05; X.strokeStyle = p(G); X.stroke(); X.restore(); } },
  umbrella: { name: 'Beach umbrella', draw(X, p) { X.beginPath(); X.moveTo(0, -.3); X.lineTo(.06, .98); X.lineWidth = .09; X.strokeStyle = p(K); X.stroke();
    const cs = [p(T), p(W), p(T), p(W)]; for (let i = 0; i < 4; i++) { X.beginPath(); X.moveTo(0, -.9); X.arc(0, -.05, .95, Math.PI + i * Math.PI / 4, Math.PI + (i + 1) * Math.PI / 4); X.closePath(); X.fillStyle = cs[i]; X.fill(); }
    X.beginPath(); X.arc(0, -.05, .95, Math.PI, 0); X.closePath(); fs(X, null, p(K), .07); } },
  hat: { name: 'Sun hat', draw(X, p) { ell(X, 0, .3, .98, .34); fs(X, p(GL), p(K), .07); X.beginPath(); X.moveTo(-.5, .28); X.bezierCurveTo(-.5, -.55, .5, -.55, .5, .28); X.closePath(); fs(X, p(GL), p(K), .07);
    X.beginPath(); X.rect(-.5, .02, 1, .2); fs(X, p(T)); } },
  anchor: { name: 'Anchor', draw(X, p) { X.lineCap = 'round'; X.lineWidth = .17; X.strokeStyle = p(K); X.beginPath(); X.moveTo(0, -.55); X.lineTo(0, .85); X.moveTo(-.4, -.3); X.lineTo(.4, -.3); X.moveTo(-.75, .3); X.quadraticCurveTo(-.6, .9, 0, .9); X.quadraticCurveTo(.6, .9, .75, .3); X.stroke();
    circ(X, 0, -.75, .2); fs(X, null, p(K), .13); X.lineWidth = .09; X.strokeStyle = p(G); X.beginPath(); X.moveTo(0, -.5); X.lineTo(0, .8); X.stroke(); } },
  ring: { name: 'Swim ring', draw(X, p) { for (let i = 0; i < 8; i++) { X.beginPath(); X.arc(0, 0, .95, i * Math.PI / 4, (i + 1) * Math.PI / 4); X.arc(0, 0, .45, (i + 1) * Math.PI / 4, i * Math.PI / 4, true); X.closePath(); X.fillStyle = i % 2 ? p(W) : p(T); X.fill(); }
    circ(X, 0, 0, .95); fs(X, null, p(K), .07); circ(X, 0, 0, .45); fs(X, null, p(K), .07); } },
  star: { name: 'Star', draw(X, p) { X.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? .42 : .98; X.lineTo(Math.cos(a) * r, Math.sin(a) * r + .06); } X.closePath(); fs(X, p(TL), p(K), .07); } },
  camera: { name: 'Camera', draw(X, p) { rrect(X, -.95, -.45, 1.9, 1.2, .18); fs(X, p(K), p(K), .05); rrect(X, -.35, -.7, .7, .3, .08); fs(X, p(K)); circ(X, .05, .14, .44); fs(X, p(G), p(W), .07); circ(X, .05, .14, .22); fs(X, p(K));
    X.beginPath(); X.rect(-.82, -.32, .3, .14); fs(X, p(T)); } },
  glass: { name: 'Lemonade', draw(X, p) { X.beginPath(); X.moveTo(-.5, -.55); X.lineTo(.5, -.55); X.lineTo(.38, .95); X.lineTo(-.38, .95); X.closePath(); fs(X, p(W), p(K), .07);
    X.beginPath(); X.moveTo(-.46, -.2); X.lineTo(.46, -.2); X.lineTo(.37, .9); X.lineTo(-.37, .9); X.closePath(); fs(X, p(TL)); X.beginPath(); X.moveTo(.15, .3); X.lineTo(.35, -1); X.lineTo(.6, -1); X.lineWidth = .1; X.lineCap = 'round'; X.strokeStyle = p(K); X.stroke();
    circ(X, -.5, -.55, .26); fs(X, p(GL), p(K), .05); } },
  palm: { name: 'Palm tree', draw(X, p) { X.beginPath(); X.moveTo(.05, -.35); X.quadraticCurveTo(.35, .3, .1, .98); X.lineWidth = .17; X.lineCap = 'round'; X.strokeStyle = p(G); X.stroke();
    for (const a of [-2.7, -2.0, -1.2, -.4, .3]) { X.beginPath(); X.moveTo(.05, -.4); X.quadraticCurveTo(.05 + Math.cos(a) * .55, -.4 + Math.sin(a) * .55 - .2, .05 + Math.cos(a) * .95, -.4 + Math.sin(a) * .6 + .15); X.lineWidth = .16; X.strokeStyle = p(T); X.stroke(); } } },
  sandal: { name: 'Bucket', draw(X, p) { X.beginPath(); X.moveTo(-.62, -.35); X.lineTo(.62, -.35); X.lineTo(.48, .92); X.lineTo(-.48, .92); X.closePath(); fs(X, p(T), p(K), .07); X.beginPath(); X.rect(-.62, -.35, 1.24, .22); fs(X, p(TL), p(K), .05);
    X.beginPath(); X.arc(0, -.35, .6, Math.PI, 0); X.lineWidth = .07; X.strokeStyle = p(K); X.stroke(); } },
};
const NAMES = Object.keys(OBJ);
function hex(h) { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function mixer(avg, f) { return h => { const c = hex(h); return `rgb(${c.map((v, i) => Math.round(v * (1 - f) + avg[i] * f)).join(',')})`; }; }
let DATA = null;
async function loadPhotos() { if (DATA) return DATA; const [a, b] = await Promise.all([fetch('/play-preview/img/jigsaw/index.json').then(r => r.json()), fetch('/play-preview/img/houses-lg/index.json').then(r => r.json()).catch(() => ({}))]);
  const big = new Set(Object.values(b || {}).map(s => s.split('/').pop())); DATA = a.map(e => { const f = e.photo.split('/').pop(); return { ...e, src: big.has(f) ? '/play-preview/img/houses-lg/' + f : e.photo }; }); return DATA; }
export function mount(stage, ctx) {
  const V = ctx.variant || {}, L = { ...(LEVELS[V.diff] || LEVELS.medium) }; if (V.n) L.n = V.n; if (V.time) L.time = V.time; const KIND = V.kind || 'mix';
  stage.innerHTML = `<style>
  .ho-wrap{display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .ho-hud{display:flex;gap:8px;align-items:stretch}.ho-hud>div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .ho-hud b{font-size:19px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.ho-hud small{font-weight:700;color:var(--muted);font-size:12px}
  .ho-hud b.warn{color:var(--win)}
  .ho-hint{flex:0 0 auto;min-width:112px;min-height:56px;border:0;border-radius:14px;background:var(--brand);color:#fff;font:800 16px Manrope,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.1;padding:0 14px;touch-action:manipulation}
  .ho-hint small{font-weight:700;font-size:11.5px;opacity:.95}.ho-hint:disabled{background:var(--t200);color:var(--brand-dd)}
  .ho-box{position:relative;width:100%;aspect-ratio:4/3;border-radius:18px;overflow:hidden;box-shadow:var(--sh);background:#1d2527;touch-action:none}
  .ho-c{display:block;width:100%;height:100%;touch-action:none}
  .ho-name{position:absolute;left:10px;top:10px;background:rgba(13,21,23,.72);color:#fff;border-radius:999px;padding:6px 12px;font:800 13px Manrope,system-ui,sans-serif;pointer-events:none;max-width:70%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .ho-zoom{position:absolute;right:10px;bottom:10px;display:flex;flex-direction:column;gap:8px}
  .ho-zoom button{width:56px;height:56px;border:0;border-radius:16px;background:rgba(255,255,255,.92);color:var(--brand-dd);font:800 28px/1 Manrope,system-ui,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.25);touch-action:manipulation;display:flex;align-items:center;justify-content:center}
  .ho-zoom button:disabled{opacity:.45}
  .ho-msg{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);background:var(--brand);color:#fff;border-radius:999px;padding:7px 14px;font:800 14px Manrope,system-ui,sans-serif;pointer-events:none;opacity:0;transition:opacity .2s;white-space:nowrap}
  .ho-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px}
  .ho-it{display:flex;align-items:center;gap:8px;min-height:56px;border-radius:14px;background:var(--soft);border:2px solid var(--line);padding:4px 10px 4px 6px;font:700 15px Manrope,system-ui,sans-serif;color:var(--ink);transition:background .2s,border-color .2s}
  .ho-it img{width:42px;height:42px;flex:0 0 42px}.ho-it span{min-width:0;line-height:1.15}
  .ho-it.got{background:var(--t50);border-color:var(--brand);color:var(--brand-dd)}.ho-it.got span{text-decoration:line-through;text-decoration-thickness:2px}
  .ho-it.got::after{content:'✓';margin-left:auto;font-weight:800;color:var(--brand);font-size:18px}
  .ho-it.flash{border-color:var(--brand);box-shadow:0 0 0 3px var(--t200)}
  .ho-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:14px;background:rgba(13,21,23,.42)}
  .ho-card{background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 10px 40px rgba(13,21,23,.3);text-align:center;width:min(94%,430px)}
  .ho-band{background:var(--brand);padding:14px 0 12px}.ho-band img{width:min(52%,190px);height:auto;display:block;margin:0 auto}
  .ho-in{padding:14px 20px 18px}.ho-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:2px 0 6px;font-weight:400}.ho-card p{margin:0 0 14px;color:var(--ink2);font-size:15px;line-height:1.4}
  .ho-card .k{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--brand);margin-bottom:2px}
  .ho-side{display:grid;grid-template-columns:auto minmax(280px,1fr);column-gap:12px;row-gap:10px;align-items:start}.ho-side .ho-hud{grid-column:1/-1}.ho-side .ho-list{grid-template-columns:repeat(2,minmax(0,1fr));align-content:start}.ho-side .ho-it{font-size:14px}
  .ho-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation}
  @media (max-width:600px){.ho-list{grid-template-columns:repeat(4,1fr);gap:5px}.ho-it{flex-direction:column;gap:0;padding:3px 2px;min-height:56px;font-size:10.5px;justify-content:center;text-align:center;border-radius:12px}.ho-it img{width:30px;height:30px;flex:0 0 30px}.ho-it span{max-width:100%}
    .ho-it.got::after{position:absolute;content:'';}.ho-it{position:relative}.ho-hud b{font-size:16px}.ho-hud>div{padding:5px 8px;flex-direction:column;gap:0}.ho-hint{min-width:88px}.ho-card h3{font-size:22px}.ho-card p{font-size:14px;margin-bottom:10px}.ho-band{padding:10px 0 8px}.ho-in{padding:10px 14px 14px}}
  </style><div class="ho-wrap"><div class="ho-hud"><div><small>Found</small><b id="hoF">0/${L.n}</b></div><div><small>Time</small><b id="hoT">${fmtT(L.time)}</b></div><div><small>Score</small><b id="hoS">0</b></div><button class="ho-hint" id="hoH" disabled>Hint<small>−150 · 3 left</small></button></div>
  <div class="ho-box" id="hoBox"><canvas class="ho-c" id="hoC" aria-label="A photo of a Relaxtay house with hidden objects. Tap an object to find it. Pinch to zoom."></canvas><div class="ho-name" id="hoN"></div>
  <div class="ho-zoom"><button id="hoZi" aria-label="Zoom in">+</button><button id="hoZo" aria-label="Zoom out" disabled>−</button></div><div class="ho-msg" id="hoM"></div>
  <div class="ho-ov" id="hoO"><div class="ho-card"><div class="ho-band"><img src="/play-preview/img/logo-white.png" alt="Relaxtay"></div><div class="ho-in"><div class="k" id="hoK">Loading photo…</div><h3>Hidden Objects</h3><p>Find the ${L.n} hidden things listed under the photo before the time runs out. Tap one when you see it. Pinch or use + to zoom in.</p><button class="ho-go" id="hoGo" disabled>Start</button></div></div></div></div>
  <div class="ho-list" id="hoL"></div></div>`;
  const $ = s => stage.querySelector(s), C = $('#hoC'), X = C.getContext('2d'), BOX = $('#hoBox'), OV = $('#hoO'), LIST = $('#hoL'), HB = $('#hoH');
  const S = { state: 'load', objs: [], found: 0, score: 0, hints: 3, left: L.time, t0: 0, miss: [], marks: [], hint: null, photo: null, view: { z: 1, x: 0, y: 0 }, lock: 0, misses: 0 };
  const PC = document.createElement('canvas'); PC.width = IW; PC.height = IH; const PX = PC.getContext('2d');
  let W = 0, H = 0, dpr = 1, k = 1, dirty = true, destroyed = false, raf = 0;
  function fmtT(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  function size() { const r = C.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(100, r.width); H = Math.max(75, r.height); C.width = Math.round(W * dpr); C.height = Math.round(H * dpr); k = W / IW; clampView(); dirty = true; }
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(C); let fit1n = -1;
  const WR1 = stage.querySelector('.ho-wrap'), fit1 = () => { if (destroyed || !document.body.contains(BOX)) return; const ww = WR1.clientWidth, side = ww >= 860 && innerWidth > innerHeight * 1.1; WR1.classList.toggle('ho-side', side); BOX.style.width = ''; BOX.style.alignSelf = '';
    const full = side ? ww - 292 : ww; __f1Fit(stage, w => { BOX.style.width = w + 'px'; }, Math.min(full, 300), full); if (!side) BOX.style.alignSelf = 'center'; size(); };  /* fit1-20261108: the photo takes the size the screen height allows; on a wide screen the list sits beside it */
  fit1(); __f1Later(fit1); addEventListener('orientationchange', fit1);
  function clampView() { const v = S.view; v.z = Math.max(1, Math.min(4, v.z)); v.x = Math.max(0, Math.min(IW - IW / v.z, v.x)); v.y = Math.max(0, Math.min(IH - IH / v.z, v.y)); $('#hoZo').disabled = v.z <= 1.01; $('#hoZi').disabled = v.z >= 3.99; }
  const toImg = (cx, cy) => { const r = C.getBoundingClientRect(), v = S.view; return [v.x + (cx - r.left) / (k * v.z), v.y + (cy - r.top) / (k * v.z)]; };
  const toScreen = (ix, iy) => { const r = C.getBoundingClientRect(), v = S.view; return [r.left + (ix - v.x) * k * v.z, r.top + (iy - v.y) * k * v.z]; };
  function zoomAt(z, cx, cy) { const [ix, iy] = toImg(cx, cy), r = C.getBoundingClientRect(), v = S.view; v.z = Math.max(1, Math.min(4, z)); v.x = ix - (cx - r.left) / (k * v.z); v.y = iy - (cy - r.top) / (k * v.z); clampView(); dirty = true; }
  function drawObj(Xc, o, plain) { Xc.save(); Xc.translate(o.x, o.y); Xc.rotate(o.rot); Xc.scale(o.r * (o.flip ? -1 : 1), o.r); Xc.globalAlpha = plain ? 1 : L.alpha; Xc.lineJoin = 'round'; OBJ[o.type].draw(Xc, plain ? (h => h) : o.pal); Xc.restore(); }
  function icon(type) { const c = document.createElement('canvas'); c.width = c.height = 96; const x = c.getContext('2d'); drawObj(x, { type, x: 48, y: 48, r: 40, rot: 0 }, true); return c.toDataURL(); }
  function draw() { if (!W) return; const v = S.view, s = k * v.z; X.setTransform(dpr, 0, 0, dpr, 0, 0); X.fillStyle = '#1d2527'; X.fillRect(0, 0, W, H);
    X.setTransform(dpr * s, 0, 0, dpr * s, -v.x * s * dpr, -v.y * s * dpr); if (S.photo) X.drawImage(PC, 0, 0);
    for (const o of S.objs) drawObj(X, o, false);
    const now = performance.now(), px = 1 / s;
    for (const o of S.objs) if (o.got || S.state === 'over') { const a = o.got ? Math.min(1, (now - o.got) / 260) : 1; X.beginPath(); X.arc(o.x, o.y, o.r * (1.25 + (1 - a) * .6), 0, 7); X.lineWidth = 4 * px; X.strokeStyle = o.got ? 'rgba(255,255,255,.95)' : 'rgba(255,255,255,.8)'; X.stroke(); X.lineWidth = 2.5 * px; X.strokeStyle = o.got ? '#017785' : '#0d1517'; X.stroke();
      if (!o.got) { X.setLineDash([6 * px, 5 * px]); X.lineWidth = 2 * px; X.strokeStyle = '#fff'; X.stroke(); X.setLineDash([]); } }
    S.miss = S.miss.filter(m => now - m.t < 700); for (const m of S.miss) { const a = 1 - (now - m.t) / 700, q = 11 * px; X.globalAlpha = a; X.lineCap = 'round'; X.beginPath(); X.moveTo(m.x - q, m.y - q); X.lineTo(m.x + q, m.y + q); X.moveTo(m.x + q, m.y - q); X.lineTo(m.x - q, m.y + q); X.lineWidth = 6 * px; X.strokeStyle = '#fff'; X.stroke(); X.lineWidth = 3 * px; X.strokeStyle = '#0d1517'; X.stroke(); X.globalAlpha = 1; }
    if (S.hint && now - S.hint.t < 2600) { const a = (now - S.hint.t) / 2600, pulse = .5 + .5 * Math.sin(now / 130); X.beginPath(); X.arc(S.hint.x, S.hint.y, S.hint.r * (1 + .08 * pulse), 0, 7); X.lineWidth = 5 * px; X.strokeStyle = `rgba(255,255,255,${.9 * (1 - a * .6)})`; X.stroke(); X.lineWidth = 3 * px; X.strokeStyle = `rgba(1,119,133,${1 - a * .6})`; X.stroke(); }
    else S.hint = null; }
  function animating() { const now = performance.now(); return S.miss.length || S.hint || S.objs.some(o => o.got && now - o.got < 300); }
  function loop() { raf = 0; if (destroyed) return; if (S.state === 'play') { const left = L.time - (performance.now() - S.t0) / 1000 - S.pen; if (Math.ceil(left) !== Math.ceil(S.left)) { S.left = left; hud(); } S.left = left; if (left <= 0) { S.left = 0; hud(); end(false); } }
    if (dirty || animating()) { draw(); dirty = false; } raf = requestAnimationFrame(loop); }
  function hud() { $('#hoF').textContent = S.found + '/' + L.n; const tb = $('#hoT'); tb.textContent = fmtT(S.left); tb.classList.toggle('warn', S.state === 'play' && S.left <= 20); $('#hoS').textContent = Math.max(0, S.score);
    HB.innerHTML = `Hint<small>−150 · ${S.hints} left</small>`; HB.disabled = S.state !== 'play' || S.hints <= 0; }
  function say(t, ms = 1100) { const m = $('#hoM'); m.textContent = t; m.style.opacity = 1; clearTimeout(say.t); say.t = setTimeout(() => m.style.opacity = 0, ms); }
  function avgAt(x, y, r) { const x0 = Math.max(0, Math.round(x - r)), y0 = Math.max(0, Math.round(y - r)), w = Math.min(IW - x0, Math.round(r * 2)), h = Math.min(IH - y0, Math.round(r * 2)); const d = PX.getImageData(x0, y0, w, h).data; let a = [0, 0, 0], n = 0;
    for (let i = 0; i < d.length; i += 16) { a[0] += d[i]; a[1] += d[i + 1]; a[2] += d[i + 2]; n++; } return a.map(v => v / Math.max(1, n)); }
  function place() { const types = NAMES.slice().sort(() => Math.random() - .5).slice(0, L.n), objs = [];
    for (const type of types) { let best = null;
      for (let tries = 0; tries < 400 && !best; tries++) { const r = L.r[0] + Math.random() * (L.r[1] - L.r[0]), x = r + 20 + Math.random() * (IW - 2 * r - 40), y = r + 20 + Math.random() * (IH - 2 * r - 40);
        if (x < 420 && y < 90 + r) continue; if (x > IW - 150 && y > IH - 220) continue;   // keep clear of the house name and the zoom buttons
        if (objs.some(o => Math.hypot(o.x - x, o.y - y) < o.r + r + 46)) continue; best = { x, y, r }; }
      if (!best) continue; const avg = avgAt(best.x, best.y, best.r * 1.4);
      objs.push({ type, name: OBJ[type].name, ...best, rot: (Math.random() - .5) * (type === 'camera' || type === 'glass' ? .5 : 1.3), flip: Math.random() < .5, pal: mixer(avg, L.blend), got: 0 }); }
    return objs; }
  function list() { LIST.innerHTML = S.objs.map((o, i) => `<div class="ho-it${o.got ? ' got' : ''}" data-i="${i}"><img src="${o.icon}" alt=""><span>${o.name}</span></div>`).join(''); if (fit1n !== S.objs.length) { fit1n = S.objs.length; fit1(); } }
  async function setup() { let all; try { all = await loadPhotos(); } catch (e) { $('#hoK').textContent = 'Could not load the photos. Check the connection.'; return; } if (destroyed) return;
    const pool = all.filter(e => KIND === 'mix' ? !e.nomix : e.kind === KIND), key = 'rp:hidden:last', last = (() => { try { return JSON.parse(localStorage.getItem(key)) || []; } catch (_) { return []; } })();
    const fresh = pool.filter(e => !last.includes(e.photo)), ph = (fresh.length ? fresh : pool)[Math.floor(Math.random() * (fresh.length ? fresh : pool).length)];
    try { localStorage.setItem(key, JSON.stringify([ph.photo, ...last].slice(0, 30))); } catch (_) { }
    const img = new Image(); img.decoding = 'async'; img.src = ph.src; await new Promise((ok, no) => { img.onload = ok; img.onerror = () => { if (img.src.indexOf(ph.photo) < 0) { img.src = ph.photo; } else no(); }; }).catch(() => null); if (destroyed) return;
    const sc = Math.max(IW / img.naturalWidth, IH / img.naturalHeight), dw = img.naturalWidth * sc, dh = img.naturalHeight * sc; PX.drawImage(img, (IW - dw) / 2, (IH - dh) / 2, dw, dh);
    S.photo = ph; S.objs = place(); for (const o of S.objs) o.icon = icon(o.type); L.n = S.objs.length; list(); hud();
    const room = KINDS[ph.kind] || ''; $('#hoN').textContent = ph.name + (room ? ' · ' + room : ''); $('#hoK').textContent = (room ? room + ' at ' : '') + ph.name;
    S.state = 'ready'; $('#hoGo').disabled = false; dirty = true; ctx.status(`Find ${L.n} hidden things at ${ph.name}. Tap Start.`); }
  function fit() { const top = document.querySelector('.top'), tab = document.querySelector('.tabbar'), topH = top ? top.getBoundingClientRect().height : 0, tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, w = stage.querySelector('.ho-wrap').getBoundingClientRect();
    if (w.top < topH || w.bottom > window.innerHeight - tabH + 2) window.scrollTo({ top: Math.max(0, window.scrollY + w.top - topH - 6), behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' }); }
  function start() { if (S.state !== 'ready') return; OV.style.display = 'none'; fit(); S.state = 'play'; S.t0 = performance.now(); S.pen = 0; hud(); ctx.status(`Find ${L.n} things. Tap one when you see it.`); dirty = true; }
  function card(k2, title, text) { OV.innerHTML = `<div class="ho-card"><div class="ho-band"><img src="/play-preview/img/logo-white.png" alt="Relaxtay"></div><div class="ho-in"><div class="k">${k2}</div><h3>${title}</h3><p>${text}</p></div></div>`; OV.style.display = ''; OV.style.background = 'rgba(13,21,23,.2)'; OV.style.alignItems = 'flex-end'; OV.style.pointerEvents = 'none'; }
  function end(won) { if (S.state !== 'play') return; S.state = 'over'; hud(); dirty = true; const where = $('#hoN').textContent, left = Math.max(0, Math.round(S.left));
    if (won) { const bonus = left * 5; S.score = Math.max(0, S.score) + bonus; hud(); card(where, 'You found them all!', `${fmtT(left)} left on the clock. Time bonus +${bonus}.`); ctx.status(`You found all ${L.n}! Score ${S.score}.`);
      setTimeout(() => !destroyed && ctx.win({ text: `You found all ${L.n} hidden things at ${S.photo.name} with ${fmtT(left)} to spare. Score ${S.score}.`, score: S.score }), 1300); }
    else { card(where, "Time's up", `You found ${S.found} of ${L.n}. The rest are circled.`); ctx.status(`Time's up: ${S.found} of ${L.n} found.`);
      setTimeout(() => !destroyed && ctx.lose({ title: "Time's up", text: `You found ${S.found} of ${L.n} at ${S.photo.name}. Zoom in and sweep the photo corner by corner. Things like to hide on busy shelves and by the edges.` }), 1500); } }
  function tapAt(cx, cy) { if (S.state !== 'play') return; const now = performance.now(); if (now < S.lock) { say('Slow down a little…'); return; }
    const [ix, iy] = toImg(cx, cy), tol = 16 / (k * S.view.z); let hit = null, hd = 1e9;
    for (const o of S.objs) { if (o.got) continue; const d = Math.hypot(o.x - ix, o.y - iy); if (d < o.r * 1.2 + tol && d < hd) { hit = o; hd = d; } }
    if (hit) { hit.got = now; S.found++; S.score += 100; if (S.hint && S.hint.o === hit) S.hint = null; const el = LIST.querySelector(`[data-i="${S.objs.indexOf(hit)}"]`); if (el) el.classList.add('got');
      say(hit.name + '!', 900); hud(); dirty = true; ctx.status(`${S.found} of ${L.n} found.`); if (S.found >= L.n) end(true); return; }
    S.miss.push({ x: ix, y: iy, t: now }); S.score -= 20; S.misses++; S.recent = (S.recent || []).filter(t => now - t < 2500).concat(now); hud(); dirty = true;
    if (S.recent.length >= 4) { S.lock = now + 2000; S.recent = []; S.pen += 3; say('Too many wild taps: −3 s'); } }
  function hint() { if (S.state !== 'play' || S.hints <= 0) return; const left = S.objs.filter(o => !o.got); if (!left.length) return; const o = left[Math.floor(Math.random() * left.length)];
    const a = Math.random() * 7, d = o.r * (.3 + Math.random() * .6); S.hint = { o, x: o.x + Math.cos(a) * d, y: o.y + Math.sin(a) * d, r: Math.max(90, o.r * 3.4), t: performance.now() }; S.hints--; S.score -= 150; hud(); dirty = true;
    const el = LIST.querySelector(`[data-i="${S.objs.indexOf(o)}"]`); if (el) { el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 2600); } say('Look inside the circle: ' + o.name, 2200); }
  // ---- input: tap to find, pinch to zoom, drag to pan when zoomed
  const P = new Map(); let g = null;
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('button') || e.target.closest('.ho-card')) return; e.preventDefault(); try { BOX.setPointerCapture(e.pointerId); } catch (_) { }
    P.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (P.size === 1) g = { x: e.clientX, y: e.clientY, t: performance.now(), moved: false, pinch: false, vx: S.view.x, vy: S.view.y };
    if (P.size === 2 && g) { const [a, b] = [...P.values()]; g.pinch = true; g.d0 = Math.hypot(a.x - b.x, a.y - b.y) || 1; g.z0 = S.view.z; const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2; g.anchor = toImg(mx, my); } });
  BOX.addEventListener('pointermove', e => { if (!P.has(e.pointerId) || !g) return; P.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (P.size >= 2 && g.pinch) { const [a, b] = [...P.values()], d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, r = C.getBoundingClientRect(), v = S.view;
      v.z = Math.max(1, Math.min(4, g.z0 * d / g.d0)); v.x = g.anchor[0] - (mx - r.left) / (k * v.z); v.y = g.anchor[1] - (my - r.top) / (k * v.z); clampView(); dirty = true; return; }
    const dx = e.clientX - g.x, dy = e.clientY - g.y; if (Math.hypot(dx, dy) > 10) g.moved = true;
    if (g.moved && !g.pinch && S.view.z > 1) { S.view.x = g.vx - dx / (k * S.view.z); S.view.y = g.vy - dy / (k * S.view.z); clampView(); dirty = true; } });
  const up = e => { if (!P.has(e.pointerId)) return; P.delete(e.pointerId); if (!g) return;
    if (P.size === 0) { if (!g.moved && !g.pinch && performance.now() - g.t < 700) tapAt(g.x, g.y); g = null; }
    else if (g.pinch) { const [a] = [...P.values()]; g = { x: a.x, y: a.y, t: 0, moved: true, pinch: true, vx: S.view.x, vy: S.view.y }; } };
  BOX.addEventListener('pointerup', up); BOX.addEventListener('pointercancel', up);
  BOX.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); BOX.addEventListener('gesturestart', e => e.preventDefault());
  BOX.addEventListener('wheel', e => { e.preventDefault(); zoomAt(S.view.z * (e.deltaY < 0 ? 1.15 : 1 / 1.15), e.clientX, e.clientY); }, { passive: false });
  const zc = f => { const r = C.getBoundingClientRect(); zoomAt(S.view.z * f, r.left + r.width / 2, r.top + r.height / 2); };
  $('#hoZi').addEventListener('click', () => zc(1.6)); $('#hoZo').addEventListener('click', () => zc(1 / 1.6)); HB.addEventListener('click', hint); $('#hoGo').addEventListener('click', start);
  stage.querySelector('.ho-wrap').addEventListener('touchmove', e => { if (e.target.closest('.ho-box')) e.preventDefault(); }, { passive: false });
  const api = stage._hidden = { S, L, start, tapAt, hint, toScreen, toImg, zoomAt, centerOn: (x, y) => { const v = S.view; v.x = x - IW / 2 / v.z; v.y = y - IH / 2 / v.z; clampView(); dirty = true; }, ready: () => S.state !== 'load' };
  ctx.status('Loading a Relaxtay photo…'); size(); setup(); raf = requestAnimationFrame(loop);
  const onRz = () => fit1(); window.addEventListener('resize', onRz);
  return { destroy() { destroyed = true; cancelAnimationFrame(raf); if (RO) RO.disconnect(); window.removeEventListener('resize', onRz); removeEventListener('orientationchange', fit1); clearTimeout(say.t); } };
}

/* fit1-20261108: fit-to-screen helpers (the whole game fits between the page header and the bottom bar / iPad home bar, no scrolling) */
function __f1SafeB() { let p = document.getElementById('f1SafeB'); if (!p) { p = document.createElement('div'); p.id = 'f1SafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; }
function __f1Lim() { const tab = document.querySelector('.tabbar'), tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, vh = (window.visualViewport && window.visualViewport.height) || window.innerHeight; return vh - Math.max(tabH, __f1SafeB()) - 10; }
function __f1Room(el) { return __f1Lim() - (el.getBoundingClientRect().top + window.scrollY); }   /* px from el's top down to the usable bottom (page scrolled to top) */
function __f1Over(el) { return el.getBoundingClientRect().bottom + window.scrollY - __f1Lim(); }   /* px el's bottom hangs below the usable bottom (<=0 fits) */
function __f1Later(fn, alive) { [60, 300, 900, 2000].forEach(t => setTimeout(() => { if (!alive || alive()) fn(); }, t)); try { document.fonts && document.fonts.ready.then(() => { if (!alive || alive()) fn(); }); } catch (e) { } }
function __f1FitW(stage, el, minW, prop) { prop = prop || 'maxWidth'; el.style[prop] = ''; for (let k = 0; k < 6; k++) { const o = __f1Over(stage); if (o <= 0.5) break; const r = el.getBoundingClientRect(); if (r.width <= minW + 0.5 || r.height < 20) break; el.style[prop] = Math.max(minW, Math.floor(r.width * (1 - (o + 1) / r.height))) + 'px'; } }   /* shrink a width-scaled element (board) until the whole stage fits */
function __f1Fit(stage, apply, lo, hi) { apply(hi); if (__f1Over(stage) <= 0.5) return hi; apply(lo); if (__f1Over(stage) > 0.5) return lo; for (let k = 0; k < 9 && hi - lo > 2; k++) { const m = Math.floor((lo + hi) / 2); apply(m); if (__f1Over(stage) <= 0.5) lo = m; else hi = m; } apply(lo); return lo; }   /* largest size in [lo,hi] whose stage fits */
function __f1Board(stage, el, min, after) { const fit = () => { if (!document.body.contains(el)) return; el.style.minWidth = '0'; el.style.width = ''; const full = Math.floor(el.getBoundingClientRect().width); __f1Fit(stage, w => { el.style.width = w + 'px'; }, Math.min(full, min), full); after && after(); };
  fit(); __f1Later(fit, () => document.body.contains(el)); addEventListener('resize', fit); addEventListener('orientationchange', fit); return () => { removeEventListener('resize', fit); removeEventListener('orientationchange', fit); }; }   /* a square/aspect board takes the width the screen height allows (natural CSS width is the cap) */

// Magnet Rings (Relaxtay Play): copy the pattern card by stacking magnetic rings on the poles.
// Each ring has a color (with a symbol) and a way up: touching (snaps tight) or floating (the magnets push it up, leaving a gap).
// Modes: race Relaxtay (best of 7), solo time attack (10 cards), Kids (colors only, 3 poles), 2 players on one tablet. Engine on stage._mr.
export const COLORS = [
  { name: 'Teal', fill: '#017785', side: '#015f6a', top: '#2b98a4', hole: '#013a41', ink: '#ffffff', sym: 'wave' },
  { name: 'Black', fill: '#1d2729', side: '#0b1112', top: '#3d4a4d', hole: '#000000', ink: '#ffffff', sym: 'star' },
  { name: 'White', fill: '#ffffff', side: '#dfe7e8', top: '#ffffff', hole: '#8a9799', ink: '#0d1517', sym: 'dot', edge: '#7d8b8e' },
  { name: 'Grey', fill: '#9aa6a8', side: '#7b8789', top: '#bcc6c8', hole: '#4d5759', ink: '#0d1517', sym: 'diamond' }];
const GAP = 0.85, MAXR = 4;
export const LEVELS = {
  kids: { np: 3, tot: [4, 6], maxR: 3, pf: 0, ai: 2.5, to: 3 },
  easy: { np: 4, tot: [5, 7], maxR: 3, pf: .3, ai: 2.15, to: 4 },
  medium: { np: 4, tot: [7, 10], maxR: 4, pf: .4, ai: 1.45, to: 4 },
  hard: { np: 4, tot: [9, 12], maxR: 4, pf: .5, ai: 1.1, to: 4 },
  solo: { np: 4, tot: [6, 9], maxR: 4, pf: .35, cards: 10, limit: 240 } };
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export function makeCard(L, prev) {
  for (let tries = 0; tries < 40; tries++) {
    const T = ri(L.tot[0], L.tot[1]), n = new Array(L.np).fill(1); let left = T - L.np;
    while (left > 0) { const p = ri(0, L.np - 1); if (n[p] < L.maxR) { n[p]++; left--; } }
    const poles = n.map(k => Array.from({ length: k }, () => ({ c: ri(0, 3), f: L.pf > 0 && Math.random() < L.pf })));
    if (L.pf > 0 && !poles.some(p => p.some(r => r.f))) poles[ri(0, L.np - 1)][0].f = true;
    const key = JSON.stringify(poles); if (prev && prev === key) continue;
    return { poles, key };
  }
}
export const sameRing = (a, b) => a.c === b.c && !!a.f === !!b.f;
export const poleOk = (s, c) => s.length === c.length && s.every((r, i) => sameRing(r, c[i]));
export const matches = (poles, card) => card.poles.every((c, p) => poleOk(poles[p], c));
// The shortest way to build the card from the stand as it is now: lift wrong rings off, drop the missing ones, flip floats.
export function plan(poles, card) {
  const out = [];
  card.poles.forEach((want, p) => { const have = poles[p]; let k = 0;
    while (k < have.length && k < want.length && have[k].c === want[k].c) k++;
    for (let i = have.length - 1; i >= k; i--) out.push({ t: 'lift', p });
    for (let i = 0; i < k; i++) if (!!have[i].f !== !!want[i].f) out.push({ t: 'flip', p, i });
    for (let i = k; i < want.length; i++) { out.push({ t: 'drop', p, c: want[i].c }); if (want[i].f) out.push({ t: 'flip', p, i }); } });
  return out;
}
function symPath(X, sym, x, y, s, ink) {
  X.save(); X.translate(x, y); X.fillStyle = ink; X.strokeStyle = ink; X.lineCap = 'round'; X.lineJoin = 'round';
  if (sym === 'wave') { X.lineWidth = s * .34; X.beginPath(); X.moveTo(-s, s * .1); X.bezierCurveTo(-s * .55, -s * .75, -s * .2, -s * .75, 0, s * .05); X.bezierCurveTo(s * .2, s * .8, s * .55, s * .8, s, -s * .1); X.stroke(); }
  else if (sym === 'star') { X.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, r = k % 2 ? s * .45 : s * 1.05; X.lineTo(Math.cos(a) * r, Math.sin(a) * r); } X.closePath(); X.fill(); }
  else if (sym === 'dot') { X.beginPath(); X.arc(0, 0, s * .62, 0, Math.PI * 2); X.fill(); }
  else { X.beginPath(); X.moveTo(0, -s); X.lineTo(s * .78, 0); X.lineTo(0, s); X.lineTo(-s * .78, 0); X.closePath(); X.fill(); }
  X.restore();
}
// One ring seen from the side, a little from above. (cx, yb) = middle of its bottom edge; w = width; u = height.
function drawRing(X, cx, yb, w, u, col, flipS = 1, poleW = 0, alpha = 1, symbols = true) {
  const C = COLORS[col], ry = u * .3, rx = w / 2, yt = yb - u;
  X.save(); X.globalAlpha = alpha; X.translate(cx, yb - u / 2); X.scale(1, Math.max(.08, Math.abs(flipS))); X.translate(-cx, -(yb - u / 2));
  // side band
  const g = X.createLinearGradient(cx - rx, 0, cx + rx, 0); g.addColorStop(0, C.side); g.addColorStop(.3, C.fill); g.addColorStop(.62, C.fill); g.addColorStop(1, C.side);
  X.beginPath(); X.ellipse(cx, yt + ry, rx, ry, 0, Math.PI, 0); X.lineTo(cx + rx, yb - ry); X.ellipse(cx, yb - ry, rx, ry, 0, 0, Math.PI); X.closePath(); X.fillStyle = g; X.fill();
  if (C.edge) { X.lineWidth = Math.max(1, u * .045); X.strokeStyle = C.edge; X.stroke(); }
  // top face + hole with the pole through it
  X.beginPath(); X.ellipse(cx, yt + ry, rx, ry, 0, 0, Math.PI * 2); X.fillStyle = C.top; X.fill(); if (C.edge) X.stroke();
  X.beginPath(); X.ellipse(cx, yt + ry, rx * .34, ry * .36, 0, 0, Math.PI * 2); X.fillStyle = C.hole; X.fill();
  if (poleW) { X.save(); X.clip(); X.fillStyle = '#c6d0d2'; X.fillRect(cx - poleW / 2, yt, poleW, ry * 2); X.restore(); }
  if (symbols) { const bh = u - ry * 2 + ry * .9; symPath(X, C.sym, cx, yt + ry * 2 + (bh - ry * .9) / 2 + ry * .05, Math.min(bh * .36, w * .1), C.ink); }
  X.restore();
}
function field(X, cx, y0, y1, w, a = .55) { // little magnet-field arcs in a gap
  const h = y1 - y0; if (h < 3) return; X.save(); X.globalAlpha = a; X.strokeStyle = '#3fb1bd'; X.lineWidth = Math.max(1.2, h * .12); X.lineCap = 'round';
  for (const s of [-1, 1]) for (const k of [.18, .3]) { X.beginPath(); const x = cx + s * w * k; X.moveTo(x, y0 + h * .15); X.quadraticCurveTo(x + s * h * .35, (y0 + y1) / 2, x, y1 - h * .15); X.stroke(); }
  X.restore();
}
// geometry of a stand drawn in rect R with np poles and room for `units` of stacking
function geom(R, np, units, liftH) {
  const colW = R.w / np, baseH0 = .9; let u = Math.min(colW * .84 * .3, (R.h - liftH) / (units + baseH0 + .7));
  u = Math.max(6, u); const rw = Math.min(colW * .84, u / .3), baseTop = R.y + R.h - liftH - u * baseH0;
  return { u, rw, colW, baseTop, cx: p => R.x + colW * (p + .5), poleTop: baseTop - u * (units + .35), liftY: R.y + R.h - liftH };
}
export function mount(stage, ctx) {
  const V = ctx.variant || {}, MODE = V.mode || 'race', LVK = V.level || 'medium', L = LEVELS[LVK] || LEVELS.medium, NP = L.np, KIDS = LVK === 'kids', TWO = MODE === 'two', SOLO = MODE === 'solo';
  const TO = V.to || L.to || 4, NCARDS = SOLO ? (V.cards || L.cards || 10) : TO * 2 - 1, LIMIT = V.limit || L.limit || 240;
  let SP = 1, alive = true, phase = 'intro', card = null, cardN = 0, t0 = 0, raf = 0, lastT = 0, clock = 0, cardAt = 0;
  const timers = new Set(); const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); if (alive) fn(); }, ms * SP); timers.add(t); return t; };
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo-white.png';
  const seatHTML = (k, rot) => `<div class="mr-seat${rot ? ' rot' : ''}" data-seat="${k}">${TWO ? `<div class="mr-hud"><div><small data-pname="${k}"><span class="nm-t">Player ${k + 1}</span></small><b class="mr-sc">0</b></div><div><small>Cards to win</small><b>${TO}</b></div></div>` : ''}
    <div class="mr-box"><canvas class="mr-cv" aria-label="Your stand with ${NP} poles. Tap a ring color below, then tap a pole to drop it. Tap a ring to flip it."></canvas></div>
    <div class="mr-tray">${COLORS.map((c, i) => `<button class="mr-c" data-c="${i}" aria-label="${c.name} ring">${ringSVG(i)}<span>${c.name}</span></button>`).join('')}<button class="mr-u" data-undo="1" aria-label="Undo">${UNDO}<span>Undo</span></button></div></div>`;
  const hudH = TWO ? '' : SOLO ? `<div class="mr-hud"><div><small>Cards</small><b id="mrA">0/${NCARDS}</b></div><div><small>Time left</small><b id="mrT">${fmtT(LIMIT)}</b></div></div>`
    : `<div class="mr-hud"><div><small>You</small><b id="mrA">0</b></div><div><small>Relaxtay</small><b id="mrB">0</b></div><div><small>First to</small><b>${TO}</b></div></div>`;
  stage.innerHTML = `<style>
  .mr-wrap{display:flex;flex-direction:column;gap:8px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;position:relative}
  .mr-hud{display:flex;gap:8px}.mr-hud div{flex:1;background:var(--t50,#eef7f8);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .mr-hud b{font-size:18px;color:var(--brand-dd,#014b54);font-variant-numeric:tabular-nums}.mr-hud small{font-weight:700;color:var(--muted,#5b6b6e);font-size:12px}
  .mr-seat{display:flex;flex-direction:column;gap:8px;min-height:0}.mr-seat.rot{transform:rotate(180deg)}
  .mr-two{display:flex;flex-direction:column;gap:10px}.mr-two .mr-seat{flex:1}.mr-two .mr-mid{height:3px;border-radius:3px;background:var(--brand,#017785);opacity:.35}
  .mr-box{position:relative;width:100%;height:clamp(300px,calc(100svh - 360px),1000px);border-radius:20px;overflow:hidden;box-shadow:var(--sh,0 2px 10px rgba(0,0,0,.12));background:#eef7f8;touch-action:none}
  .mr-two .mr-box{height:auto;flex:1;min-height:200px}
  .mr-cv{display:block;width:100%;height:100%;touch-action:none}
  .mr-tray{display:flex;gap:8px;justify-content:center}
  .mr-c,.mr-u{flex:1;max-width:150px;min-height:64px;border:2px solid var(--t200,#b3dde2);background:#fff;border-radius:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:4px 2px;font:800 13px Manrope,system-ui,sans-serif;color:var(--ink,#0d1517);touch-action:none;-webkit-tap-highlight-color:transparent;transition:transform .12s,box-shadow .12s,background .12s}
  .mr-c svg{width:58px;height:30px}.mr-u svg{width:26px;height:26px}.mr-u{max-width:110px;color:var(--brand-dd,#014b54)}
  .mr-c.on{border-color:var(--brand,#017785);background:var(--t100,#d9eef0);box-shadow:0 0 0 3px var(--brand,#017785);transform:translateY(-3px)}
  .mr-c.tdov,.mr-u.tdov{transform:scale(.95)}
  .mr-kids .mr-u{max-width:120px}
  .mr-ov{position:absolute;inset:0;display:flex;align-items:flex-start;overflow:auto;justify-content:center;padding:18px;background:rgba(13,21,23,.35);z-index:5;border-radius:20px}
  .mr-card{margin:min(6vh,60px) auto 0;background:#fff;border-radius:22px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(13,21,23,.3);text-align:center;width:min(92%,440px)}
  .mr-card img{width:min(60%,210px);height:auto;display:block;margin:0 auto 10px}
  .mr-card h3{font-family:Gilda,Georgia,serif;font-size:27px;color:var(--ink,#0d1517);margin:4px 0 6px}.mr-card p{margin:0 0 14px;color:var(--ink2,#33464a);font-size:15px;line-height:1.42}
  .mr-card .k{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--brand,#017785);margin-bottom:2px}
  .mr-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand,#017785);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:none}
  @media (max-width:600px){.mr-card{padding:16px 16px 14px;margin-top:4px}.mr-card img{width:130px}.mr-card h3{font-size:23px}.mr-card p{font-size:14px;margin-bottom:10px}.mr-ov{padding:10px}.mr-c,.mr-u{min-height:60px;font-size:12px;border-radius:14px}.mr-c svg{width:46px;height:26px}.mr-tray{gap:6px}.mr-hud b{font-size:16px}}
  </style><div class="mr-wrap${KIDS ? ' mr-kids' : ''}" id="mrW">${hudH}${TWO ? `<div class="mr-two" id="mrTwo">${seatHTML(1, true)}<div class="mr-mid"></div>${seatHTML(0, false)}</div>` : seatHTML(0, false)}
  <div class="mr-ov" id="mrO"><div class="mr-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="k">${TWO ? '2 players · one tablet' : SOLO ? 'Time attack · ' + NCARDS + ' cards' : KIDS ? 'Kids · colors only' : 'vs Relaxtay · ' + LVK}</div><h3>Magnet Rings</h3>
  <p>${KIDS ? 'Copy the card: tap a ring color, then tap a pole to drop it on. Put the same colors on the same poles, in the same order.' : 'Copy the card: tap a ring color, then tap a pole to drop it on. Tap a ring to flip it. Flipped rings float on their magnets, the rest snap tight.'}<br>${TWO ? `Both players build the same card at once. First to copy it takes the card. First to ${TO} cards wins.` : SOLO ? `Build ${NCARDS} cards before the ${fmtT(LIMIT)} clock runs out.` : `Race Relaxtay: whoever builds the card first takes it. First to ${TO} cards wins.`}</p>
  <button class="mr-go" id="mrGo">Start</button></div></div></div>`;
  const $ = s => stage.querySelector(s), WRAP = $('#mrW');
  // ---- seats ----
  const seats = [...stage.querySelectorAll('.mr-seat')].sort((a, b) => a.dataset.seat - b.dataset.seat).map(el => ({ el, k: +el.dataset.seat, rot: el.classList.contains('rot'), cv: el.querySelector('.mr-cv'), box: el.querySelector('.mr-box'),
    poles: Array.from({ length: NP }, () => []), hist: [], fly: [], armed: -1, score: 0, flash: null, W: 0, H: 0, dpr: 1, G: null, name: TWO ? 'Player ' + (+el.dataset.seat + 1) : 'You' }));
  seats.forEach(s => { s.X = s.cv.getContext('2d'); });
  const ai = TWO || SOLO ? null : { poles: Array.from({ length: NP }, () => []), fly: [], score: 0, flash: null, busy: false, name: 'Relaxtay' };
  const NM = []; let NMC = null;
  if (TWO) import('../names.js' + new URL(import.meta.url).search).then(m => { if (!alive) return; NMC = m.players(stage, { game: 'magnetrings', variant: V.id || 'two', seats: [{ name: 'Player 1', color: '#017785', label: 'Bottom stand' }, { name: 'Player 2', color: '#1d2729', label: 'Top stand (across the table)' }],
    onNames: n => { n.forEach((x, i) => { NM[i] = x; if (seats[i]) seats[i].name = x; }); m.paint(stage, n); } }); }).catch(e => console.error(e));
  // ---- layout ----
  function size() { for (const s of seats) { const r = s.cv.getBoundingClientRect(); s.dpr = Math.min(2, window.devicePixelRatio || 1); s.W = Math.max(200, r.width); s.H = Math.max(160, r.height); s.cv.width = Math.round(s.W * s.dpr); s.cv.height = Math.round(s.H * s.dpr); s.G = layout(s); } }
  function layout(s) { const W = s.W, H = s.H, pad = Math.max(8, Math.min(16, W * .02)), narrow = W < 560, side = !!ai;
    let cardR, sideR, topH;
    if (side && narrow) { const ch = Math.round(Math.min(H * .3, W * .5)), sh = Math.round(Math.min(96, H * .15)); cardR = { x: pad, y: pad, w: W - pad * 2, h: ch }; sideR = { x: pad, y: pad * 1.6 + ch, w: W - pad * 2, h: sh }; topH = pad * 1.6 + ch + sh; }
    else { topH = Math.round(Math.min(H * (TWO ? .42 : .37), W * (side ? .52 : .4))); const sideW = side ? Math.round(W * .34) : 0;
      cardR = { x: pad, y: pad, w: W - pad * 2 - (sideW ? sideW + pad : 0), h: topH - pad }; sideR = { x: W - pad - sideW, y: pad, w: sideW, h: topH - pad }; }
    const liftH = Math.max(40, Math.min(58, H * .085)), standR = { x: pad, y: topH + pad, w: W - pad * 2, h: H - topH - pad * 2 };
    return { cardR, sideR, standR, liftH, narrow, sg: geom(standR, NP, MAXR + MAXR * GAP, liftH) }; }
  function fitBox() { if (!alive) return; const top = document.querySelector('.top'), tab = document.querySelector('.tabbar'), topH = top ? top.getBoundingClientRect().height : 0,
      tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, vh = window.innerHeight;
    const fixedOther = TWO ? 0 : (WRAP.querySelector(':scope > .mr-hud') ? WRAP.querySelector(':scope > .mr-hud').getBoundingClientRect().height + 8 : 0) + seats[0].el.querySelector('.mr-tray').getBoundingClientRect().height + 8;
    const STE = document.getElementById('status'), stOff = STE ? Math.max(0, Math.min(80, WRAP.getBoundingClientRect().top - STE.getBoundingClientRect().top)) : 0;
    const avail = vh - Math.max(tabH, __rpSafeB()) - (WRAP.getBoundingClientRect().top + window.scrollY) - 14;
    if (TWO) { const h = Math.max(560, avail); $('#mrTwo').style.height = Math.round(h) + 'px'; }
    else { const h = Math.max(320, Math.min(1000, avail - fixedOther)); seats[0].box.style.height = Math.round(h) + 'px'; }
    size(); }
  function scrollIn() { const top = document.querySelector('.top'), topH = top ? top.getBoundingClientRect().height : 0, STE = document.getElementById('status');
    const ref = STE && STE.getBoundingClientRect().bottom < WRAP.getBoundingClientRect().top + 2 && WRAP.getBoundingClientRect().top - STE.getBoundingClientRect().top < 80 ? STE : WRAP;
    const y = window.scrollY + ref.getBoundingClientRect().top - topH - 4; if (Math.abs(y - window.scrollY) > 4) window.scrollTo(0, Math.max(0, y)); }
  const RO = window.ResizeObserver ? new ResizeObserver(() => size()) : null; seats.forEach(s => RO && RO.observe(s.cv));
  const onResize = () => fitBox(); window.addEventListener('resize', onResize);
  // ---- ring physics ----
  const tgtOf = (pole, i) => { let y = 0; for (let j = 0; j <= i; j++) y += (pole[j].f ? GAP : 0) + (j ? 1 : 0); return y; };
  function newRing(c, pole) { const r = { c, f: false, y: 0, vy: 0, flipT: 1 }; pole.push(r); r.y = tgtOf(pole, pole.length - 1) + 4.2; r.vy = -3; return r; }
  function step(poles, dt) { for (const pole of poles) for (let i = 0; i < pole.length; i++) { const r = pole[i], t = tgtOf(pole, i), K = r.f ? 150 : 430, C = r.f ? 7 : 19;
      r.vy += (K * (t - r.y) - C * r.vy) * dt; r.y += r.vy * dt; const floor = i ? pole[i - 1].y + 1 : 0; if (r.y < floor) { r.y = floor; if (r.vy < 0) r.vy = -r.vy * .25; }
      if (r.flipT < 1) r.flipT = Math.min(1, r.flipT + dt / .38); } }
  const settled = poles => poles.every(p => p.every((r, i) => Math.abs(r.y - tgtOf(p, i)) < .05 && Math.abs(r.vy) < .3 && r.flipT >= 1));
  // ---- actions ----
  function act(S, a, who) { const pole = S.poles[a.p]; if (!pole) return false;
    if (a.t === 'drop') { if (pole.length >= MAXR) return false; newRing(a.c, pole); (S.hist || []).push({ t: 'drop', p: a.p }); }
    else if (a.t === 'flip') { const r = pole[a.i]; if (!r || KIDS) return false; r.f = !r.f; r.flipT = 0; r.vy += r.f ? 2.5 : -1.5; (S.hist || []).push({ t: 'flip', p: a.p, i: a.i }); }
    else if (a.t === 'lift') { const r = pole.pop(); if (!r) return false; S.fly.push({ ...r, p: a.p, i: pole.length, vy: 7, a: 1 }); (S.hist || []).push({ t: 'lift', p: a.p, c: r.c, f: r.f }); }
    return true; }
  function undo(S) { const h = S.hist.pop(); if (!h) return false; const pole = S.poles[h.p];
    if (h.t === 'drop') { const r = pole.pop(); if (r) S.fly.push({ ...r, p: h.p, i: pole.length, vy: 7, a: 1 }); }
    else if (h.t === 'flip') { const r = pole[h.i]; if (r) { r.f = !r.f; r.flipT = 0; } }
    else if (h.t === 'lift') { const r = newRing(h.c, pole); r.f = h.f; }
    return true; }
  // ---- rounds ----
  function nextCard() { const prev = card && card.key; card = makeCard(L, prev); cardN++; cardAt = clock;
    for (const S of [...seats, ...(ai ? [ai] : [])]) { S.poles.forEach((pole, p) => { pole.forEach((r, i) => S.fly.push({ ...r, p, i, vy: 4 + i, a: 1 })); pole.length = 0; }); if (S.hist) S.hist.length = 0; S.flash = null; if (S.armed != null) setArmed(S, -1); }
    phase = 'play'; hint(); if (ai) { ai.busy = true; aiGo(card, cardN); } }
  function hint() { if (phase !== 'play') return; if (TWO) { ctx.status(`Card ${cardN}: both build it. ${seats[0].name} ${seats[0].score} · ${seats[1].name} ${seats[1].score}`); return; }
    const S = seats[0]; ctx.status(S.armed >= 0 ? `${COLORS[S.armed].name} ring: tap a pole to drop it on` : KIDS ? 'Tap a ring color, then tap a pole' : 'Tap a ring color, then a pole. Tap a ring to flip it'); }
  function check(S) { if (phase !== 'play' || !matches(S.poles, card)) return; take(S); }
  function take(S) { phase = 'taken'; S.score++; S.flash = { t: clock, win: true };
    if (ai && S === ai) seats[0].flash = { t: clock, win: false }; else if (ai) ai.flash = { t: clock, win: false };
    if (TWO) seats.forEach(o => { if (o !== S) o.flash = { t: clock, win: false, by: S.name }; });
    seats.forEach(o => setArmed(o, -1)); hud();
    if (SOLO) { ctx.status(`Card ${cardN} done!`); if (S.score >= NCARDS) return later(() => end(true), 900); return later(nextCard, 950); }
    ctx.status(S === ai ? 'Relaxtay built it first and takes the card.' : TWO ? `${S.name} takes the card!` : 'You got it first! The card is yours.');
    if (S.score >= TO) return later(() => end(S !== ai, S), 1200);
    later(nextCard, 1350); }
  function end(won, S) { if (phase === 'over') return; phase = 'over'; const sc = seats[0].score;
    if (SOLO) { const left = Math.max(0, Math.round(LIMIT - (clock - t0))); if (won) { ctx.status('All cards built!'); ctx.win({ text: `You built all ${NCARDS} cards with ${fmtT(left)} to spare.`, score: left }); } else { ctx.status('Time is up.'); ctx.lose({ title: 'Time is up', text: `You built ${sc} of ${NCARDS} cards. Tap New game to try again.` }); } return; }
    if (TWO) { ctx.status(`${S.name} wins!`); ctx.win({ title: `${S.name} won!`, text: `${S.name} took ${S.score} cards to ${seats.find(o => o !== S).score}.` }); return; }
    if (won) { ctx.status('You win!'); ctx.win({ text: `You took ${sc} cards to Relaxtay’s ${ai.score}.`, score: sc }); }
    else { ctx.status('Relaxtay wins.'); ctx.lose({ title: 'Relaxtay wins', text: `Relaxtay took ${ai.score} cards to your ${sc}. Tap New game to try again.` }); } }
  function hud() { if (TWO) { seats.forEach(s => { s.el.querySelector('.mr-sc').textContent = s.score; }); return; }
    const A = $('#mrA'), B = $('#mrB'); if (SOLO) A.textContent = seats[0].score + '/' + NCARDS; else { A.textContent = seats[0].score; B.textContent = ai.score; } }
  // ---- Relaxtay ----
  let aiStop = false;
  function aiGo(cd, n) { const T = L.ai * 1000; let first = true;
    const go = () => { if (phase !== 'play' || card !== cd || aiStop) { if (aiStop && phase === 'play' && card === cd) later(go, 300); return; }
      let A = plan(ai.poles, cd); if (!A.length) return;
      let a = A[0];
      const slip = LVK === 'kids' ? .05 : LVK === 'easy' ? .12 : LVK === 'medium' ? .06 : .025;
      if (a.t === 'drop' && Math.random() < slip) a = { ...a, c: (a.c + ri(1, 3)) % 4 };
      act(ai, a); check(ai);
      if (phase === 'play' && card === cd) later(go, T * (a.t === 'flip' ? .6 : 1) * (.8 + Math.random() * .45)); };
    later(go, T * 1.1 + 500); }
  // ---- input ----
  function setArmed(S, c) { S.armed = c; S.el.querySelectorAll('.mr-c').forEach(b => b.classList.toggle('on', +b.dataset.c === c)); }
  function local(S, x, y) { const r = S.cv.getBoundingClientRect(); return S.rot ? [r.right - x, r.bottom - y] : [x - r.left, y - r.top]; }
  function screen(S, x, y) { const r = S.cv.getBoundingClientRect(); return S.rot ? [r.right - x, r.bottom - y] : [r.left + x, r.top + y]; }
  function hitStand(S, lx, ly) { const g = S.G.sg, R = S.G.standR; if (lx < R.x || lx > R.x + R.w || ly < R.y - 6 || ly > R.y + R.h + 6) return null;
    const p = Math.max(0, Math.min(NP - 1, Math.floor((lx - R.x) / g.colW)));
    if (ly >= g.liftY - 2) return { t: 'lift', p };
    const pole = S.poles[p]; let best = -1, bd = 1e9;
    pole.forEach((r, i) => { const yb = g.baseTop - r.y * g.u, yc = yb - g.u / 2, d = Math.abs(ly - yc); if (d < bd) { bd = d; best = i; } });
    return { t: 'pole', p, ring: best, near: best >= 0 && bd < Math.max(g.u * .9, 26) }; }
  function tapCanvas(S, cx, cy) { if (phase !== 'play') return; const [lx, ly] = local(S, cx, cy), h = hitStand(S, lx, ly); if (!h) return;
    if (h.t === 'lift') { if (act(S, { t: 'lift', p: h.p })) check(S); return; }
    if (S.armed >= 0) { if (S.poles[h.p].length >= MAXR) { if (!TWO) ctx.status('That pole is full. Tap Take off to lift the top ring.'); return; } act(S, { t: 'drop', p: h.p, c: S.armed }); setArmed(S, -1); hint(); check(S); return; }
    if (h.near && !KIDS) { act(S, { t: 'flip', p: h.p, i: h.ring }); check(S); return; }
    if (!TWO) ctx.status(KIDS ? 'Tap a ring color below first' : 'Tap a ring color below first, or tap right on a ring to flip it'); }
  function tapBtn(S, b) { if (phase !== 'play') return; if (b.dataset.undo) { if (undo(S)) check(S); return; } const c = +b.dataset.c; setArmed(S, S.armed === c ? -1 : c); if (!TWO) hint(); }
  const press = new Map(); let GU = 0;
  const ghost = e => { if (performance.now() < GU && !stage.contains(e.target)) { e.preventDefault(); e.stopPropagation(); } }; document.addEventListener('click', ghost, true);
  const onDown = e => { if (e.button > 0) return; const b = e.target.closest && e.target.closest('button'), cvEl = !b && e.target.closest && e.target.closest('.mr-cv');
    if (!b && !cvEl) return; if (b && b.closest('[data-pname]')) return; e.preventDefault(); press.set(e.pointerId, { b, cvEl, x: e.clientX, y: e.clientY }); b && b.classList.add('tdov'); };
  const onUp = e => { const p = press.get(e.pointerId); if (!p) return; press.delete(e.pointerId); GU = performance.now() + 600; p.b && p.b.classList.remove('tdov');
    if (e.type === 'pointercancel' || Math.hypot(e.clientX - p.x, e.clientY - p.y) > 32) return;
    if (p.b && p.b.id === 'mrGo') { start(); return; }
    const S = seats.find(s => s.el.contains(p.b || p.cvEl)); if (!S) return;
    if (p.b) tapBtn(S, p.b); else tapCanvas(S, p.x, p.y); };
  stage.addEventListener('pointerdown', onDown); window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onUp);
  function start() { const o = $('#mrO'); if (o) o.remove(); fitBox(); scrollIn(); t0 = clock; seats.forEach(s => { s.score = 0; }); if (ai) ai.score = 0; hud(); nextCard(); }
  // ---- drawing ----
  function drawStand(X, S, R, g, opts = {}) { const { u, rw } = g, pw = Math.max(3, rw * .1);
    // base
    const bx = R.x + 2, bw = R.w - 4, bh = u * .9; X.fillStyle = '#014b54'; rr(X, bx, g.baseTop, bw, bh, Math.min(14, bh * .45)); X.fill();
    X.fillStyle = '#01606b'; rr(X, bx, g.baseTop, bw, bh * .38, Math.min(10, bh * .3)); X.fill();
    if (LOGO.complete && LOGO.naturalWidth && bh > 18) { const lh = bh * .42, lw = lh * LOGO.naturalWidth / LOGO.naturalHeight; X.globalAlpha = .55; X.drawImage(LOGO, R.x + R.w / 2 - lw / 2, g.baseTop + bh * .5 - lh / 2 + bh * .08, lw, lh); X.globalAlpha = 1; }
    for (let p = 0; p < NP; p++) { const cx = g.cx(p), pole = S.poles[p];
      const pg = X.createLinearGradient(cx - pw / 2, 0, cx + pw / 2, 0); pg.addColorStop(0, '#aab6b8'); pg.addColorStop(.5, '#e6eced'); pg.addColorStop(1, '#9aa6a8');
      X.fillStyle = pg; rr(X, cx - pw / 2, g.poleTop, pw, g.baseTop - g.poleTop + 2, pw / 2); X.fill();
      if (opts.check && card && poleOk(pole, card.poles[p]) && pole.length) { X.fillStyle = '#017785'; X.beginPath(); X.arc(cx, g.poleTop - Math.min(14, u * .5) - 2, Math.min(13, u * .5), 0, Math.PI * 2); X.fill(); X.strokeStyle = '#fff'; X.lineWidth = Math.max(2, u * .12); X.lineCap = 'round'; X.lineJoin = 'round'; const s = Math.min(13, u * .5) * .5, yy = g.poleTop - Math.min(14, u * .5) - 2; X.beginPath(); X.moveTo(cx - s, yy); X.lineTo(cx - s * .2, yy + s * .75); X.lineTo(cx + s, yy - s * .6); X.stroke(); }
      if (opts.ghost && S.armed >= 0 && pole.length < MAXR) { const yb = g.baseTop - (pole.length ? pole[pole.length - 1].y + 1 + .25 : 0) * u - (Math.sin(clock * 5) * .5 + .5) * u * .25; drawRing(X, cx, yb, rw, u, S.armed, 1, pw, .28, false); }
      let prevTop = g.baseTop;
      pole.forEach((r, i) => { const bob = r.f ? Math.sin(clock * 2.6 + p * 1.7 + i) * .045 : 0, yb = g.baseTop - (r.y + bob) * u;
        if (r.f && prevTop - yb > 3) field(X, cx, yb, prevTop, rw);
        drawRing(X, cx, yb, rw, u, r.c, Math.cos(r.flipT * Math.PI * 2) * .5 + .5 > 0 ? Math.cos(r.flipT * Math.PI) : 1, pw, 1, u > 9); prevTop = yb - u; }); }
    for (const f of S.fly) drawRing(X, g.cx(f.p), g.baseTop - f.y * u, rw, u, f.c, 1, pw, Math.max(0, f.a), u > 9);
    if (opts.lift) { const y = g.liftY + 4, h = R.y + R.h - y; for (let p = 0; p < NP; p++) { const x = R.x + g.colW * p + 5, w = g.colW - 10, has = S.poles[p].length > 0;
        X.fillStyle = has ? '#ffffff' : 'rgba(255,255,255,.55)'; X.strokeStyle = has ? '#b3dde2' : '#d9eef0'; X.lineWidth = 2; rr(X, x, y, w, h - 2, 12); X.fill(); X.stroke();
        X.fillStyle = has ? '#014b54' : '#9aa6a8'; X.font = `800 ${Math.round(Math.min(15, h * .32, w * .15))}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle';
        X.fillText((w > 86 ? '↑ ' : '↑') + 'Take off', x + w / 2, y + (h - 2) / 2); } } }
  function drawCard(X, R, label) { if (!card) return; const k = Math.min(1, (clock - cardAt) / .35), e = 1 - Math.pow(1 - k, 3);
    X.save(); X.translate(0, (1 - e) * -R.h * .25); X.globalAlpha = e;
    X.fillStyle = 'rgba(13,21,23,.12)'; rr(X, R.x + 2, R.y + 4, R.w, R.h, 16); X.fill(); X.fillStyle = '#fff'; rr(X, R.x, R.y, R.w, R.h, 16); X.fill(); X.strokeStyle = '#017785'; X.lineWidth = 3; rr(X, R.x + 5, R.y + 5, R.w - 10, R.h - 10, 12); X.stroke();
    const fs = Math.round(Math.max(11, Math.min(15, R.h * .075))); X.fillStyle = '#017785'; X.font = `800 ${fs}px Manrope,system-ui,sans-serif`; X.textAlign = 'left'; X.textBaseline = 'top'; X.fillText(label, R.x + 14, R.y + 12);
    const maxU = Math.max(...card.poles.map(p => p.length + p.reduce((s, r) => s + (r.f ? GAP : 0), 0)), 2.5);
    const inner = { x: R.x + 10, y: R.y + 14 + fs, w: R.w - 20, h: R.h - 22 - fs }, g = geom(inner, NP, maxU, 0), pw = Math.max(2, g.rw * .1);
    { const top = g.baseTop - g.u * (maxU + .2), bot = g.baseTop + g.u * .5, sh = (top + bot) / 2 - (inner.y + inner.h / 2); X.translate(0, -Math.max(0, sh)); }
    X.fillStyle = '#d9eef0'; rr(X, inner.x + 4, g.baseTop, inner.w - 8, g.u * .5, 6); X.fill();
    card.poles.forEach((pole, p) => { const cx = g.cx(p); X.fillStyle = '#c6d0d2'; X.fillRect(cx - pw / 2, g.baseTop - g.u * (maxU + .2), pw, g.u * (maxU + .2));
      let y = 0, prevTop = g.baseTop; pole.forEach((r, i) => { y += (r.f ? GAP : 0) + (i ? 1 : 0); const yb = g.baseTop - y * g.u; if (r.f) field(X, cx, yb, prevTop, g.rw, .9); drawRing(X, cx, yb, g.rw, g.u, r.c, 1, pw, 1, g.u > 7); prevTop = yb - g.u; }); });
    X.restore(); }
  function drawSide(X, R, S, flat) { X.fillStyle = 'rgba(255,255,255,.7)'; rr(X, R.x, R.y, R.w, R.h, 16); X.fill();
    const fs = Math.round(Math.max(11, Math.min(15, R.h * .075))); X.fillStyle = '#0d1517'; X.font = `800 ${fs}px Manrope,system-ui,sans-serif`; X.textAlign = 'left'; X.textBaseline = 'top';
    const nm = S.name.length > 10 && R.w < 170 ? S.name.slice(0, 9) + '…' : S.name; X.fillText(nm, R.x + 10, R.y + 10); X.textAlign = 'right'; X.fillStyle = '#017785'; if (flat) { X.textAlign = 'left'; X.font = `800 ${fs + 6}px Manrope,system-ui,sans-serif`; X.fillText(S.score + (S.score === 1 ? ' card' : ' cards'), R.x + 10, R.y + 14 + fs); } else X.fillText(String(S.score), R.x + R.w - 10, R.y + 10);
    const inner = flat ? { x: R.x + R.w * .3, y: R.y + 6, w: R.w * .7 - 8, h: R.h - 10 } : { x: R.x + 6, y: R.y + 16 + fs, w: R.w - 12, h: R.h - 22 - fs }; const g = geom(inner, NP, MAXR + MAXR * GAP, 0); drawStand(X, S, inner, g, {});
    if (S.flash) flashOver(X, inner, S.flash, true); }
  function flashOver(X, R, F, small) { const k = clock - F.t; if (k > 1.6) return; const a = Math.min(1, k * 6) * (k > 1.2 ? Math.max(0, (1.6 - k) / .4) : 1);
    X.save(); X.globalAlpha = a * .9; X.fillStyle = F.win ? 'rgba(1,119,133,.88)' : 'rgba(13,21,23,.72)'; rr(X, R.x, R.y, R.w, R.h, 16); X.fill(); X.globalAlpha = a; X.fillStyle = '#fff'; X.textAlign = 'center'; X.textBaseline = 'middle';
    const sc = 1 + Math.max(0, .25 - k) * 1.6; X.font = `800 ${Math.round(Math.min(small ? 20 : 40, R.w * .08) * sc)}px Manrope,system-ui,sans-serif`;
    X.fillText(F.win ? (small ? 'Took it!' : 'Got it! Card taken') : (F.by ? F.by + ' was faster' : 'Relaxtay was faster'), R.x + R.w / 2, R.y + R.h / 2);
    if (F.win && !small) { for (let q = 0; q < 14; q++) { const ang = q / 14 * Math.PI * 2, rad = Math.min(R.w, R.h) * (.18 + k * .5); X.globalAlpha = a * Math.max(0, 1 - k); X.beginPath(); X.ellipse(R.x + R.w / 2 + Math.cos(ang) * rad, R.y + R.h / 2 + Math.sin(ang) * rad * .7, 10, 4, 0, 0, Math.PI * 2); X.strokeStyle = q % 2 ? '#fff' : '#b3dde2'; X.lineWidth = 3; X.stroke(); } }
    X.restore(); }
  function drawSeat(S) { const X = S.X, G = S.G; if (!G) return; X.setTransform(S.dpr, 0, 0, S.dpr, 0, 0); X.clearRect(0, 0, S.W, S.H);
    const bg = X.createLinearGradient(0, 0, 0, S.H); bg.addColorStop(0, '#eef7f8'); bg.addColorStop(1, '#d9eef0'); X.fillStyle = bg; X.fillRect(0, 0, S.W, S.H);
    drawCard(X, G.cardR, SOLO ? `CARD ${Math.min(cardN, NCARDS)} OF ${NCARDS}` : `CARD ${cardN || 1}` + (cardN ? '' : ''));
    if (ai) drawSide(X, G.sideR, ai, G.narrow);
    drawStand(X, S, G.standR, G.sg, { lift: true, ghost: true, check: true });
    if (S.flash) flashOver(X, { x: G.standR.x, y: G.standR.y, w: G.standR.w, h: G.liftY - G.standR.y }, S.flash, false); }
  function stepFly(S, dt) { S.fly = S.fly.filter(f => { f.y += f.vy * dt; f.vy += 6 * dt; f.a -= dt * 2.2; return f.a > 0; }); }
  function frame(t) { if (!alive) return; const dt = Math.min(.05, lastT ? (t - lastT) / 1000 : .016); lastT = t; clock += dt / SP;
    for (const S of [...seats, ...(ai ? [ai] : [])]) { step(S.poles, dt / SP); stepFly(S, dt / SP); }
    if (SOLO && phase === 'play' || SOLO && phase === 'taken') { const left = LIMIT - (clock - t0); const T = $('#mrT'); if (T) T.textContent = fmtT(Math.max(0, Math.ceil(left))); if (left <= 0 && phase === 'play') end(false); }
    seats.forEach(drawSeat); raf = requestAnimationFrame(frame); }
  fitBox(); raf = requestAnimationFrame(frame); ctx.status('Tap Start to play');
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => alive && size());
  // ---- test API ----
  stage._mr = { get card() { return card; }, get phase() { return phase; }, seats, ai, speed(x) { SP = x; }, pauseAI(b) { aiStop = !!b; },
    plan: (k = 0) => card ? plan(seats[k].poles, card) : [], matches: (k = 0) => !!card && matches(seats[k].poles, card), settled: (k = 0) => settled(seats[k].poles),
    // screen points to tap for one action of seat k: [[x,y], ...] (a tray button first for a drop)
    taps(a, k = 0) { const S = seats[k], g = S.G.sg; const btn = sel => { const r = S.el.querySelector(sel).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
      if (a.t === 'drop') { const pole = S.poles[a.p], top = pole.length ? pole[pole.length - 1].y + 1 : 0, ly = g.baseTop - (top + 2.2) * g.u; return [btn(`.mr-c[data-c="${a.c}"]`), screen(S, g.cx(a.p), Math.max(S.G.standR.y + 8, ly))]; }
      if (a.t === 'flip') { const r = S.poles[a.p][a.i]; return [screen(S, g.cx(a.p) + g.rw * .25, g.baseTop - (r.y + .5) * g.u)]; }
      if (a.t === 'lift') return [screen(S, g.cx(a.p), (g.liftY + S.G.standR.y + S.G.standR.h) / 2 + 2)];
      if (a.t === 'undo') return [btn('[data-undo]')]; } };
  return { destroy() { alive = false; cancelAnimationFrame(raf); timers.forEach(clearTimeout); timers.clear(); if (RO) RO.disconnect(); if (NMC) NMC.destroy();
    document.removeEventListener('click', ghost, true); window.removeEventListener('resize', onResize); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onUp); } };
}
function rr(X, x, y, w, h, r) { r = Math.max(0, Math.min(r, w / 2, h / 2)); X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
function fmtT(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
const UNDO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7H5V3M5.4 7.2A8 8 0 1 1 4 12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function ringSVG(i) { const C = COLORS[i], e = C.edge ? ` stroke="${C.edge}" stroke-width="1.2"` : '';
  const sym = { wave: `<path d="M22 21.5c3-6 6-6 8 0s5 6 8 0" fill="none" stroke="${C.ink}" stroke-width="2.6" stroke-linecap="round"/>`, star: `<path d="M30 15.5l1.6 3.6 3.9.4-2.9 2.6.8 3.8-3.4-2-3.4 2 .8-3.8-2.9-2.6 3.9-.4z" fill="${C.ink}"/>`,
    dot: `<circle cx="30" cy="21" r="3.6" fill="${C.ink}"/>`, diamond: `<path d="M30 15.5l4.2 5.5-4.2 5.5-4.2-5.5z" fill="${C.ink}"/>` }[C.sym];
  return `<svg viewBox="0 0 60 32" aria-hidden="true"><path d="M4 11v11c0 4.4 11.6 8 26 8s26-3.6 26-8V11z" fill="${C.side}"${e}/><path d="M4 11v11c0 4.4 11.6 8 26 8s26-3.6 26-8V11" fill="${C.fill}" opacity=".55"/><ellipse cx="30" cy="11" rx="26" ry="8" fill="${C.top}"${e}/><ellipse cx="30" cy="11" rx="8.5" ry="2.8" fill="${C.hole}"/>${sym}</svg>`; }

function __rpSafeB() { /* fitscreen-20261108 */ try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }

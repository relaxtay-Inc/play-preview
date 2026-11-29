// Clay Shoot: clay discs fly across a desert sunset. Tap a disc to hit it. Each pair of discs gives you 2 shots; 25 discs a round.
// Relaxtay shoots the same discs beside you, and its tally shows after each pair. Hit more discs than Relaxtay to win.
export const GW = 100, GH = 140;
export const LEVELS = {
  kids:   { spd: .62, r: 5.2, gap: 1, both: .0, ai: 0, goal: 12 },
  easy:   { spd: .8, r: 4.3, gap: .75, both: .2, ai: .5 },
  medium: { spd: 1, r: 3.7, gap: .45, both: .5, ai: .74 },
  hard:   { spd: 1.22, r: 3.3, gap: .2, both: .85, ai: .86 },
};
export function mount(stage, ctx) {
  const V = ctx.variant || {}, LV = V.level || 'medium', L = LEVELS[LV] || LEVELS.medium, HOUSE = V.house || 'Pinnacle Pointe', N = V.discs || 25, SOLO = !L.ai, GOAL = L.goal || 0;
  stage.innerHTML = `<style>
  .cs-wrap{display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none}
  .cs-hud{display:flex;gap:8px}.cs-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .cs-hud b{font-size:18px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.cs-hud small{font-weight:700;color:var(--muted);font-size:12px}
  .cs-box{position:relative;width:100%;height:clamp(320px,calc(100svh - 330px),1180px);border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#0d1517;touch-action:none}
  .cs-c{display:block;width:100%;height:100%;touch-action:none}
  .cs-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(13,21,23,.35)}
  .cs-card{background:#fff;border-radius:22px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(13,21,23,.3);text-align:center;width:min(92%,430px)}
  .cs-card img{width:min(62%,220px);height:auto;display:block;margin:0 auto 10px}
  .cs-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:4px 0 6px}.cs-card p{margin:0 0 14px;color:var(--ink2);font-size:15px;line-height:1.4}
  .cs-card .k{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--brand);margin-bottom:2px}
  .cs-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  @media (max-width:600px){.cs-hud b{font-size:16px}.cs-hud div{padding:5px 8px}.cs-hud small{font-size:11px}}
  </style><div class="cs-wrap"><div class="cs-hud"><div><small>You</small><b id="csA">0</b></div><div><small>${SOLO ? 'Goal' : 'Relaxtay'}</small><b id="csB">${SOLO ? GOAL : 0}</b></div><div><small>Discs</small><b id="csD">0/${N}</b></div></div>
  <div class="cs-box" id="csBox"><canvas class="cs-c" id="csC" aria-label="Clay discs fly across a desert sky. Tap a disc to hit it."></canvas>
  <div class="cs-ov" id="csO"><div class="cs-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="k">${HOUSE} range</div><h3>Clay Shoot</h3><p>Clay discs fly up from the left and right. Tap a disc to hit it.<br>Discs come in pairs and you get 2 shots per pair, ${N} discs in all.<br>${SOLO ? `Hit ${GOAL} of ${N} to win.` : 'Relaxtay shoots the same discs. Hit more than Relaxtay to win.'}</p><button class="cs-go" id="csGo">Pull!</button></div></div></div></div>`;
  const C = stage.querySelector('#csC'), X = C.getContext('2d'), OV = stage.querySelector('#csO'), BOX = stage.querySelector('#csBox');
  const LOGOW = new Image(); LOGOW.src = '/play-preview/img/logo-white.png';
  let W = 0, H = 0, dpr = 1, sc = 6, ox = 0, oy = 0;
  function layout() { sc = Math.min(W / GW, H / GH); ox = (W - GW * sc) / 2; oy = (H - GH * sc) / 2; }
  function size() { const r = C.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, r.width); H = Math.max(200, r.height); C.width = Math.round(W * dpr); C.height = Math.round(H * dpr); layout(); bake(); draw(); }
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(C);
  function fitBox(scrollNow) { const top = document.querySelector('.top'), tab = document.querySelector('.tabbar'), topH = top ? top.getBoundingClientRect().height : 0,
      tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, wrap = BOX.parentElement, hudH = wrap.firstElementChild.getBoundingClientRect().height, vh = window.innerHeight, STE = document.getElementById('status'), stOff = STE ? Math.max(0, Math.min(80, wrap.getBoundingClientRect().top - STE.getBoundingClientRect().top)) : 0, fixed = stOff + hudH + 10 + 14;
    const bw = BOX.getBoundingClientRect().width, want = bw * GH / GW;
    const avail = vh - topH - tabH - fixed, natural = vh - Math.max(tabH, __rpSafeB()) - (wrap.getBoundingClientRect().top + window.scrollY) - fixed + stOff, cap = Math.min(1180, want);
    const h = Math.max(300, Math.min(cap, natural)); BOX.style.height = Math.round(h) + 'px';
    if (scrollNow) { const wt = wrap.getBoundingClientRect().top; if (wt + fixed + h > vh - tabH + 2 || wt - stOff < topH) window.scrollTo({ top: Math.max(0, window.scrollY + wt - stOff - topH - 6), behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' }); } }
  const rnd = (a, b) => a + Math.random() * (b - a);
  // the round: 12 pairs + 1 single = 25 discs (or N)
  const PLAN = []; { let left = N; while (left > 0) { const two = left >= 2; PLAN.push(two ? 2 : 1); left -= two ? 2 : 1; } }
  const S = { state: 'ready', you: 0, rx: 0, thrown: 0, station: -1, shells: 2, discs: [], fx: [], floats: [], shots: [], t: 0, wait: 0, msg: '', msgT: 0, aim: [50, 60], recoil: 0, rxLog: [] };
  const tx = x => ox + x * sc, ty = y => oy + y * sc;
  function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
  let BG = null;
  function bake() { if (!W) return; BG = document.createElement('canvas'); BG.width = C.width; BG.height = C.height; const B = BG.getContext('2d'); B.setTransform(dpr, 0, 0, dpr, 0, 0);
    const by = y => oy + y * sc;
    let g = B.createLinearGradient(0, 0, 0, by(112)); g.addColorStop(0, '#014b54'); g.addColorStop(.45, '#1a8f9c'); g.addColorStop(.8, '#b3dde2'); g.addColorStop(1, '#f7fafa'); B.fillStyle = g; B.fillRect(0, 0, W, by(112));
    // low sun on the horizon
    const sx = W / 2 + sc * 18, sy = by(104); B.fillStyle = 'rgba(255,255,255,.35)'; B.beginPath(); B.arc(sx, sy, sc * 16, 0, 7); B.fill(); B.fillStyle = '#ffffff'; B.beginPath(); B.arc(sx, sy, sc * 9, 0, 7); B.fill();
    // thin clouds
    B.fillStyle = 'rgba(255,255,255,.28)'; for (const [cx, cy, w] of [[24, 30, 22], [70, 18, 30], [40, 62, 26], [86, 74, 18]]) { B.beginPath(); B.ellipse(W / 2 + (cx - 50) * sc, by(cy), w * sc, sc * 1.6, 0, 0, 7); B.fill(); }
    // mesas
    B.fillStyle = '#6b7679'; B.beginPath(); B.moveTo(0, by(112)); const m1 = [[-60, 112], [-52, 96], [-30, 95], [-24, 104], [-6, 104], [0, 112]]; for (const [x, y] of m1) B.lineTo(W / 2 + (x + 50 - 50) * sc + (x < 0 ? 0 : 0), by(y)); B.lineTo(W / 2 + 6 * sc, by(112)); B.fill();
    B.fillStyle = '#4b5659'; B.beginPath(); B.moveTo(W / 2 + 8 * sc, by(112)); for (const [x, y] of [[14, 100], [22, 99], [26, 93], [38, 92], [44, 104], [70, 104]]) B.lineTo(W / 2 + x * sc, by(y)); B.lineTo(W, by(104)); B.lineTo(W, by(112)); B.fill();
    // ground
    g = B.createLinearGradient(0, by(112), 0, H); g.addColorStop(0, '#2b3437'); g.addColorStop(1, '#0d1517'); B.fillStyle = g; B.fillRect(0, by(112), W, H - by(112));
    // trap houses left and right
    for (const side of [-1, 1]) { const hx = W / 2 + side * 46 * sc; B.fillStyle = '#e8eeef'; B.fillRect(hx - sc * 6, by(117), sc * 12, sc * 6); B.fillStyle = '#017785'; B.fillRect(hx - sc * 6.6, by(116), sc * 13.2, sc * 1.6); B.fillStyle = '#0d1517'; B.fillRect(hx - sc * 2.5, by(119), sc * 5, sc * 3); }
    // shooting station mat
    B.fillStyle = '#4b5659'; B.fillRect(W / 2 - sc * 13, by(129), sc * 26, sc * 9);
    B.fillStyle = '#ffffff'; B.font = `800 ${Math.max(9, sc * 2.2)}px Manrope,system-ui,sans-serif`; B.textAlign = 'center'; B.textBaseline = 'middle'; B.globalAlpha = .85; B.fillText((HOUSE + ' range').toUpperCase(), W / 2, by(5) + Math.min(W * .26, 180) * .32 + sc * 3); B.globalAlpha = 1;
    if (LOGOW.complete && LOGOW.naturalWidth) { const lw = Math.min(W * .26, 180), lh = lw * LOGOW.naturalHeight / LOGOW.naturalWidth; B.globalAlpha = .8; B.drawImage(LOGOW, W / 2 - lw / 2, by(5), lw, lh); B.globalAlpha = 1; } }
  function launch(i, delay) { const side = Math.random() < .5 ? -1 : 1, sp = L.spd, edge = GW / 2 + ox / sc + 2, x0 = 50 - side * Math.min(edge, 54), vy = -rnd(104, 118) * sp, vx = side * rnd(26, 38) * sp;
    S.discs.push({ x: x0, y: 117, vx, vy, g: 80 * sp * sp, r: L.r, delay, live: delay <= 0, hit: false, gone: false, rot: Math.random() * 7, vr: rnd(5, 9) * side, id: i }); }
  function nextStation() { S.station++; if (S.station >= PLAN.length) return end(); const n = PLAN[S.station]; S.shells = 2; S.discs = [];
    const both = Math.random() < L.both; for (let i = 0; i < n; i++) launch(S.thrown + i, i === 0 ? 0 : both ? 0 : L.gap + rnd(0, .25));
    S.thrown += n; hud(); say(n === 2 ? (S.discs[1].delay > 0 ? 'Pull! Pair' : 'Pull! Pair together') : 'Pull! Last disc', .7); }
  function say(m, t = 1.1) { S.msg = m; S.msgT = t; }
  function hud() { stage.querySelector('#csA').textContent = S.you; if (!SOLO) stage.querySelector('#csB').textContent = S.rx; stage.querySelector('#csD').textContent = S.thrown + '/' + N; }
  function shatter(d) { const x = d.x, y = d.y; for (let i = 0; i < 16; i++) { const a = Math.random() * 7, v = rnd(10, 34); S.fx.push({ x, y, vx: Math.cos(a) * v + d.vx * .3, vy: Math.sin(a) * v + d.vy * .2, g: 70, r: rnd(.5, 1.2), life: rnd(.5, .9), max: .9, c: Math.random() < .5 ? '#ffffff' : (Math.random() < .5 ? '#017785' : '#c9d1d3'), shard: true, rot: Math.random() * 7 }); }
    for (let i = 0; i < 8; i++) S.fx.push({ x, y, vx: rnd(-6, 6), vy: rnd(-6, 2), g: -2, r: rnd(1.6, 3), life: .7, max: .7, c: 'rgba(255,255,255,.55)' }); }
  function fire(x, y) { if (S.state !== 'play') return; S.aim = [x, y]; if (S.shells <= 0 || !S.discs.some(d => d.live && !d.hit && !d.gone)) return;
    S.shells--; S.recoil = 1; S.shots.push({ x, y, t: 0 });
    let best = null, bd = 1e9; for (const d of S.discs) { if (!d.live || d.hit || d.gone) continue; const dd = Math.hypot(d.x - x, d.y - y); if (dd < d.r + 2.6 && dd < bd) { bd = dd; best = d; } }
    if (best) { best.hit = true; S.you++; shatter(best); S.floats.push({ x: best.x, y: best.y - 6, txt: 'Hit!', life: .8 }); hud(); }
    else { S.floats.push({ x, y: y - 5, txt: 'Miss', life: .6, dim: true }); } }
  function stationDone() { const ds = S.discs; return ds.every(d => d.hit || d.gone) || (S.shells <= 0 && ds.every(d => d.hit || d.gone || d.live)) && ds.every(d => d.hit || d.gone || d.y > 70 && d.vy > 0); }
  function update(dt) { S.msgT = Math.max(0, S.msgT - dt); S.recoil = Math.max(0, S.recoil - dt * 5);
    for (const p of S.fx) { p.life -= dt; p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.rot != null) p.rot += dt * 8; } S.fx = S.fx.filter(p => p.life > 0);
    for (const f of S.floats) { f.life -= dt; f.y -= 8 * dt; } S.floats = S.floats.filter(f => f.life > 0);
    for (const s of S.shots) s.t += dt; S.shots = S.shots.filter(s => s.t < .35);
    if (S.state !== 'play') return; S.t += dt;
    if (S.wait > 0) { S.wait -= dt; if (S.wait <= 0) nextStation(); return; }
    for (const d of S.discs) { if (!d.live) { d.delay -= dt; if (d.delay <= 0) d.live = true; continue; } if (d.hit || d.gone) continue; d.vy += d.g * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.rot += d.vr * dt; if (d.y > 118 && d.vy > 0) { d.gone = true; S.fx.push({ x: d.x, y: 112, vx: 0, vy: -4, g: 0, r: 2.4, life: .5, max: .5, c: 'rgba(201,209,211,.6)' }); } }
    if (S.discs.length && S.discs.every(d => d.live) && (S.discs.every(d => d.hit || d.gone) || (S.shells <= 0 && !S.discs.some(d => !d.hit && !d.gone && d.y < 116)))) {
      // the pair is over; Relaxtay shoots the same pair
      if (S.shells <= 0) for (const d of S.discs) if (!d.hit && !d.gone) d.gone = true;
      const n = S.discs.length; let r = 0; if (!SOLO) { for (let i = 0; i < n; i++) if (Math.random() < L.ai) r++; S.rx += r; S.rxLog.push(r); }
      const mine = S.discs.filter(d => d.hit).length;
      say(SOLO ? `${mine} of ${n}` : `You ${mine} of ${n} · Relaxtay ${r} of ${n}`, 1.2); hud();
      S.discs = S.discs.filter(d => false); S.wait = 1.35; if (S.station >= PLAN.length - 1) { S.wait = 0; return end(); } } }
  function drawDisc(d) { const x = tx(d.x), y = ty(d.y), r = d.r * sc, sq = .42 + Math.abs(Math.sin(d.rot)) * .2;
    X.fillStyle = 'rgba(13,21,23,.25)'; X.beginPath(); X.ellipse(x + 2, y + 3, r, r * sq, 0, 0, 7); X.fill();
    X.fillStyle = '#ffffff'; X.strokeStyle = '#0d1517'; X.lineWidth = Math.max(1.2, sc * .35); X.beginPath(); X.ellipse(x, y, r, r * sq, 0, 0, 7); X.fill(); X.stroke();
    X.strokeStyle = '#017785'; X.lineWidth = Math.max(1.5, sc * .6); X.beginPath(); X.ellipse(x, y, r * .62, r * sq * .62, 0, 0, 7); X.stroke(); }
  function draw() { if (!W) return; X.setTransform(1, 0, 0, 1, 0, 0); if (BG) X.drawImage(BG, 0, 0); X.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (const d of S.discs) if (d.live && !d.hit && !d.gone) drawDisc(d);
    for (const p of S.fx) { X.globalAlpha = Math.max(0, p.life / p.max); X.fillStyle = p.c; if (p.shard) { X.save(); X.translate(tx(p.x), ty(p.y)); X.rotate(p.rot); X.fillRect(-p.r * sc, -p.r * sc * .4, p.r * sc * 2, p.r * sc * .8); X.restore(); } else { X.beginPath(); X.arc(tx(p.x), ty(p.y), p.r * sc, 0, 7); X.fill(); } } X.globalAlpha = 1;
    for (const s of S.shots) { const x = tx(s.x), y = ty(s.y), k = s.t / .35; X.strokeStyle = `rgba(255,255,255,${1 - k})`; X.lineWidth = Math.max(2, sc * .5); X.beginPath(); X.arc(x, y, sc * (2 + k * 6), 0, 7); X.stroke(); X.beginPath(); X.moveTo(x - sc * 4, y); X.lineTo(x + sc * 4, y); X.moveTo(x, y - sc * 4); X.lineTo(x, y + sc * 4); X.stroke(); }
    // the barrel at the station, pointing at your last tap
    { const bx = W / 2, by = ty(136), a = Math.atan2(ty(S.aim[1]) - by, tx(S.aim[0]) - bx), k = S.recoil * sc * 1.6; X.save(); X.translate(bx, by); X.rotate(a);
      X.fillStyle = '#0d1517'; X.strokeStyle = '#a7b1b3'; X.lineWidth = Math.max(1, sc * .3); rr(-k - sc * 2, -sc * 1.6, sc * 16, sc * 3.2, sc * 1.2); X.fill(); X.stroke(); X.fillStyle = '#017785'; rr(-k - sc * 5, -sc * 2.2, sc * 6, sc * 4.4, sc * 1.6); X.fill(); X.restore(); }
    // shells left
    if (S.state === 'play') for (let i = 0; i < 2; i++) { const x = W / 2 + (i ? 1 : -1) * sc * 20, y = ty(133); X.globalAlpha = i < S.shells ? 1 : .25; X.fillStyle = '#ffffff'; rr(x - sc * 1.4, y - sc * 3.4, sc * 2.8, sc * 5.2, sc * 1.2); X.fill(); X.fillStyle = '#017785'; X.fillRect(x - sc * 1.4, y + sc * .8, sc * 2.8, sc * 1.6); X.globalAlpha = 1; }
    X.textAlign = 'center'; X.textBaseline = 'middle';
    for (const f of S.floats) { X.globalAlpha = Math.min(1, f.life * 2); X.font = `800 ${Math.max(12, sc * 3)}px Manrope,system-ui,sans-serif`; X.lineWidth = 4; X.strokeStyle = 'rgba(13,21,23,.7)'; X.strokeText(f.txt, tx(f.x), ty(f.y)); X.fillStyle = f.dim ? '#d9eef0' : '#ffffff'; X.fillText(f.txt, tx(f.x), ty(f.y)); } X.globalAlpha = 1;
    if (S.msgT > 0 && S.msg) { X.font = `800 ${W < 500 ? 15 : 20}px Manrope,system-ui,sans-serif`; const mw = X.measureText(S.msg).width + 36, mh = W < 500 ? 38 : 46, my = ty(80) - mh / 2; X.globalAlpha = Math.min(1, S.msgT * 3); X.fillStyle = 'rgba(13,21,23,.86)'; rr(W / 2 - mw / 2, my, mw, mh, mh / 2); X.fill(); X.fillStyle = '#fff'; X.fillText(S.msg, W / 2, my + mh / 2 + 1); X.globalAlpha = 1; } }
  let raf = 0, lastT = 0, done = false, destroyed = false; const fps = { n: 0, t: 0, frames: 0, slow: 0, last: 0, cost: 0 };
  function loop(t) { raf = 0; if (done) return; const dtr = lastT ? (t - lastT) / 1000 : 1 / 60; lastT = t; const dt = Math.min(1 / 30, dtr);
    fps.frames++; if (fps.last && t - fps.last > 25) fps.slow++; fps.last = t; fps.n++; fps.t += dtr; if (fps.t >= 1) { api.fps = Math.round(fps.n / fps.t); fps.n = 0; fps.t = 0; }
    const c0 = performance.now(); update(dt); draw(); fps.cost = fps.cost * .95 + (performance.now() - c0) * .05; raf = requestAnimationFrame(loop); }
  function card(title, text) { OV.innerHTML = `<div class="cs-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="k">${HOUSE} range</div><h3>${title}</h3><p>${text}</p></div>`; OV.style.display = ''; }
  function end() { if (S.state === 'over') return; S.state = 'over'; hud(); draw();
    const won = SOLO ? S.you >= GOAL : S.you > S.rx, draw2 = !SOLO && S.you === S.rx;
    if (won) { card(SOLO ? 'Great shooting!' : 'You beat Relaxtay!', SOLO ? `You hit ${S.you} of ${N} discs.` : `You hit ${S.you} of ${N}. Relaxtay hit ${S.rx}.`); ctx.status(SOLO ? `You hit ${S.you} of ${N}!` : `You won ${S.you} to ${S.rx}!`);
      setTimeout(() => !destroyed && ctx.win({ text: SOLO ? `You hit ${S.you} of ${N} clay discs at the ${HOUSE} range!` : `You beat Relaxtay ${S.you} to ${S.rx} at Clay Shoot on the ${HOUSE} range!`, score: S.you * 100 - (SOLO ? 0 : S.rx * 20) }), 1100); }
    else { const t = draw2 ? 'Draw' : SOLO ? 'Not this time' : 'Relaxtay won'; card(t, SOLO ? `You hit ${S.you} of ${N}. The goal was ${GOAL}.` : `You hit ${S.you} of ${N}. Relaxtay hit ${S.rx}.`); ctx.status(SOLO ? `You hit ${S.you} of ${N}.` : `You ${S.you} · Relaxtay ${S.rx}.`);
      setTimeout(() => !destroyed && ctx.lose({ title: t, text: (SOLO ? `You hit ${S.you} of ${N}; the goal was ${GOAL}. ` : `You hit ${S.you}, Relaxtay hit ${S.rx}. `) + 'Tap a little ahead of the disc, and use your first shot early while it is still high and slow.' }), 1100); } }
  function start() { if (S.state !== 'ready') return; fitBox(true); OV.style.display = 'none'; S.state = 'play'; lastT = 0; S.wait = .7; hud(); ctx.status(SOLO ? `Hit ${GOAL} of ${N} discs. Tap a disc to shoot.` : `Hit more discs than Relaxtay. Tap a disc to shoot.`); raf = raf || requestAnimationFrame(loop); }
  stage.querySelector('#csGo').addEventListener('click', start);
  const toField = (cx, cy) => { const r = C.getBoundingClientRect(); return [(cx - r.left - ox) / sc, (cy - r.top - oy) / sc]; };
  let lastTouch = 0;
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('.cs-card')) return; e.preventDefault(); if (e.pointerType === 'touch') lastTouch = performance.now(); const [x, y] = toField(e.clientX, e.clientY); fire(x, y); });
  BOX.addEventListener('touchstart', e => { if (e.target.closest('.cs-card')) return; e.preventDefault(); if (performance.now() - lastTouch < 400) return; for (const t of e.changedTouches) { const [x, y] = toField(t.clientX, t.clientY); fire(x, y); } }, { passive: false });
  BOX.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
  const kd = e => { if ((e.key === 'Enter' || e.key === ' ') && S.state === 'ready') { e.preventDefault(); start(); } };
  document.addEventListener('keydown', kd);
  ctx.status(`Clay Shoot at the ${HOUSE} range. Tap Pull!`);
  const api = stage._clayshoot = { S, L, N, start, fire, tick: n => { for (let i = 0; i < n && S.state === 'play'; i++) update(1 / 60); }, toScreen: (x, y) => { const r = C.getBoundingClientRect(); return [r.left + ox + x * sc, r.top + oy + y * sc]; }, fps: 0, fpsStats: fps };
  LOGOW.onload = () => { bake(); draw(); }; fitBox(false); size(); const onRz = () => fitBox(false); window.addEventListener('resize', onRz);
  raf = requestAnimationFrame(loop);
  return { destroy() { destroyed = true; done = true; cancelAnimationFrame(raf); if (RO) RO.disconnect(); document.removeEventListener('keydown', kd); window.removeEventListener('resize', onRz); } };
}

function __rpSafeB() { /* fitscreen-20261108 */ try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }

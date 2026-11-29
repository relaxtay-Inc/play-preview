// Arcade Air Hockey: you against Relaxtay on a game-room table. Drag your mallet around your half, knock the puck into Relaxtay's goal.
// First to the target (7, or 3 in Quick) wins. Relaxtay defends by reading the puck's bounces; harder levels move faster and read further ahead.
export const TW = 68, TH = 100, PR = 3.1, MR = 4.8, GW = 26, DT = 1 / 240, PMAX = 190;
export const LEVELS = { easy: { speed: 50, look: .3, lag: .22, aim: .4, err: 10 }, medium: { speed: 82, look: .78, lag: .09, aim: .85, err: 5 }, hard: { speed: 100, look: .9, lag: .05, aim: 1, err: 4 } };
export function mount(stage, ctx) {
  if (ctx.variant && ctx.variant.friend) { let F = null, dead = false; import('./airhockey-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev3-airhockey: Play on 2 devices (airhockey-friend.js)
  const V = ctx.variant || {}, level = V.ai || 'medium', L = LEVELS[level] || LEVELS.medium, TO = V.to || 7, ROOM = V.room || 'Bounce & Beyond';
  const TWO = !!V.two, PN = ['Player 1', 'Player 2']; let NMC = null;   // two-20261108: 2 players, split screen, one finger each
  const NA = () => TWO ? PN[0] : 'You', NB = () => TWO ? PN[1] : 'Relaxtay';
  stage.innerHTML = `<style>
  .ah-wrap{display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none}
  .ah-hud{display:flex;gap:8px}.ah-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .ah-hud b{font-size:18px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.ah-hud small{font-weight:700;color:var(--muted);font-size:12px}
  .ah-box{position:relative;width:100%;height:clamp(320px,calc(100svh - 330px),1060px);border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#1d2527;touch-action:none}
  .ah-c{display:block;width:100%;height:100%;touch-action:none}
  .ah-ov{position:absolute;inset:0;display:flex;align-items:flex-start;justify-content:center;padding:18px;padding-top:max(18px,min(14%,90px));background:rgba(13,21,23,.35)}
  .ah-card{background:#fff;border-radius:22px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(13,21,23,.3);text-align:center;width:min(92%,420px)}
  .ah-card img{width:min(62%,220px);height:auto;display:block;margin:0 auto 10px}
  .ah-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:4px 0 6px}.ah-card p{margin:0 0 14px;color:var(--ink2);font-size:15px;line-height:1.4}
  .ah-card .k{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--brand);margin-bottom:2px}
  .ah-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  @media (max-width:600px){.ah-hud b{font-size:16px}.ah-hud div{padding:5px 8px}}
  </style><div class="ah-wrap"><div class="ah-hud"><div><small>${TWO ? '<span data-pname="0" class="nm-tag"><span class="nm-t">Player 1</span></span> · bottom' : 'You'}</small><b id="ahA">0</b></div><div><small>${TWO ? '<span data-pname="1" class="nm-tag"><span class="nm-t">Player 2</span></span> · top' : 'Relaxtay'}</small><b id="ahB">0</b></div><div><small>First to</small><b>${TO}</b></div></div>
  <div class="ah-box" id="ahBox"><canvas class="ah-c" id="ahC" aria-label="An air hockey table. Drag your teal mallet in the bottom half to hit the puck."></canvas>
  <div class="ah-ov" id="ahO"><div class="ah-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="k">${ROOM} game room</div><h3>Arcade Air Hockey</h3><p>${TWO ? `Two players, one tablet. Lay it flat between you. First to ${TO} goals wins.<br>Player 1 drags the teal mallet on the bottom half, Player 2 the black mallet on the top half. Just for fun.` : `You against Relaxtay${level === 'hard' ? ' (hard)' : level === 'easy' ? ' (easy)' : ''}. First to ${TO} goals wins.<br>Put your finger on the bottom half and drag: your teal mallet follows. Knock the puck into the goal at the top.`}</p><button class="ah-go" id="ahGo">Face off</button></div></div></div></div>`;
  const C = stage.querySelector('#ahC'), X = C.getContext('2d'), OV = stage.querySelector('#ahO'), BOX = stage.querySelector('#ahBox');
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo.png';
  let W = 0, H = 0, dpr = 1, sc = 6, ox = 0, oy = 0; const RAIL = 3;
  function layout() { const m = 8; sc = Math.min((W - m * 2) / (TW + RAIL * 2), (H - m * 2) / (TH + RAIL * 2)); ox = (W - TW * sc) / 2; oy = (H - TH * sc) / 2; }
  function size() { const r = C.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, r.width); H = Math.max(200, r.height); C.width = Math.round(W * dpr); C.height = Math.round(H * dpr); layout(); draw(); }
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(C);
  function fitBox(scrollNow) { const top = document.querySelector('.top'), tab = document.querySelector('.tabbar'), topH = top ? top.getBoundingClientRect().height : 0,
      tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, wrap = BOX.parentElement, hudH = wrap.firstElementChild.getBoundingClientRect().height, vh = window.innerHeight, STE = document.getElementById('status'), stOff = STE ? Math.max(0, Math.min(80, wrap.getBoundingClientRect().top - STE.getBoundingClientRect().top)) : 0, fixed = stOff + hudH + 10 + 14;
    const bw = BOX.getBoundingClientRect().width, want = bw * (TH + RAIL * 2) / (TW + RAIL * 2) + 16;
    const avail = vh - topH - tabH - fixed, natural = vh - Math.max(tabH, __rpSafeB()) - (wrap.getBoundingClientRect().top + window.scrollY) - fixed + stOff, cap = Math.min(1060, want);
    const h = Math.max(300, Math.min(cap, natural)); BOX.style.height = Math.round(h) + 'px';
    if (scrollNow) { const wt = wrap.getBoundingClientRect().top; if (wt + fixed + h > vh - tabH + 2 || wt - stOff < topH) window.scrollTo({ top: Math.max(0, window.scrollY + wt - stOff - topH - 6), behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' }); } }
  const S = { state: 'ready', you: 0, rx: 0, puck: { x: TW / 2, y: TH * .62, vx: 0, vy: 0 }, me: { x: TW / 2, y: TH * .86, vx: 0, vy: 0, tx: TW / 2, ty: TH * .86 }, ai: { x: TW / 2, y: TH * .12, vx: 0, vy: 0, tx: TW / 2, ty: TH * .12 },
    pause: 0, serve: 'you', msg: '', msgT: 0, flash: 0, flashWho: '', aiT: 0, stuck: 0, hits: 0, speed: 1, t: 0, trail: [] };
  const tx = x => ox + x * sc, ty = y => oy + y * sc;
  function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
  function mallet(m, mine) { const x = tx(m.x), y = ty(m.y), r = MR * sc; X.fillStyle = 'rgba(0,0,0,.22)'; X.beginPath(); X.arc(x + r * .12, y + r * .2, r, 0, 7); X.fill();
    X.fillStyle = mine ? '#017785' : '#2b3437'; X.beginPath(); X.arc(x, y, r, 0, 7); X.fill(); X.lineWidth = Math.max(1.5, r * .12); X.strokeStyle = mine ? '#014b54' : '#0d1517'; X.stroke();
    X.fillStyle = mine ? '#1a8f9c' : '#4b5659'; X.beginPath(); X.arc(x, y, r * .62, 0, 7); X.fill();
    X.fillStyle = mine ? '#ffffff' : '#c9d1d3'; X.beginPath(); X.arc(x, y, r * .36, 0, 7); X.fill(); X.fillStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.arc(x - r * .3, y - r * .35, r * .22, 0, 7); X.fill(); }
  function draw() { if (!W) return; X.setTransform(dpr, 0, 0, dpr, 0, 0);
    const bg = X.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, Math.max(W, H) * .7); bg.addColorStop(0, '#2e383b'); bg.addColorStop(1, '#151c1e'); X.fillStyle = bg; X.fillRect(0, 0, W, H);
    const rx = tx(-RAIL), ry = ty(-RAIL), rw = (TW + RAIL * 2) * sc, rh = (TH + RAIL * 2) * sc;
    X.fillStyle = 'rgba(0,0,0,.35)'; rr(rx + 4, ry + 8, rw, rh, sc * 3); X.fill(); X.fillStyle = '#017785'; rr(rx, ry, rw, rh, sc * 3); X.fill();
    X.fillStyle = '#014b54'; rr(rx + sc * .6, ry + sc * .6, rw - sc * 1.2, rh - sc * 1.2, sc * 2.5); X.fill();
    X.fillStyle = '#f7fafa'; X.fillRect(tx(0), ty(0), TW * sc, TH * sc);
    // air holes
    X.fillStyle = 'rgba(13,21,23,.09)'; const st = 5; for (let yy = st / 2; yy < TH; yy += st) for (let xx = st / 2; xx < TW; xx += st) X.fillRect(tx(xx) - .8, ty(yy) - .8, 1.6, 1.6);
    if (LOGO.complete && LOGO.naturalWidth) { const lw = TW * sc * .42, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.globalAlpha = .1; X.drawImage(LOGO, tx(TW / 2) - lw / 2, ty(TH * .75) - lh / 2, lw, lh); X.save(); X.translate(tx(TW / 2), ty(TH * .25)); X.rotate(Math.PI); X.drawImage(LOGO, -lw / 2, -lh / 2, lw, lh); X.restore(); X.globalAlpha = 1; }
    X.strokeStyle = 'rgba(1,119,133,.55)'; X.lineWidth = Math.max(2, sc * .45); X.beginPath(); X.moveTo(tx(0), ty(TH / 2)); X.lineTo(tx(TW), ty(TH / 2)); X.stroke();
    X.beginPath(); X.arc(tx(TW / 2), ty(TH / 2), 9 * sc, 0, 7); X.stroke();
    X.strokeStyle = 'rgba(13,21,23,.18)'; X.lineWidth = Math.max(1.5, sc * .3); X.beginPath(); X.arc(tx(TW / 2), ty(0), GW / 2 * sc + 4 * sc, 0, Math.PI); X.stroke(); X.beginPath(); X.arc(tx(TW / 2), ty(TH), GW / 2 * sc + 4 * sc, Math.PI, 0); X.stroke();
    // big faint scores
    X.fillStyle = 'rgba(1,119,133,.13)'; X.font = `800 ${Math.round(sc * 16)}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(String(S.rx), tx(TW / 2), ty(TH * .25) + sc * 12); X.fillText(String(S.you), tx(TW / 2), ty(TH * .75) - sc * 12);
    // goals
    X.fillStyle = '#05090a'; X.fillRect(tx(TW / 2 - GW / 2), ty(0) - RAIL * sc * .85, GW * sc, RAIL * sc * .85 + 1); X.fillRect(tx(TW / 2 - GW / 2), ty(TH) - 1, GW * sc, RAIL * sc * .85 + 1);
    if (S.flash > 0) { X.fillStyle = `rgba(1,119,133,${S.flash * .25})`; X.fillRect(tx(0), S.flashWho === 'you' ? ty(0) : ty(TH / 2), TW * sc, TH / 2 * sc); }
    // trail + puck
    for (let i = 0; i < S.trail.length; i++) { const p = S.trail[i]; X.fillStyle = `rgba(13,21,23,${.05 + i * .012})`; X.beginPath(); X.arc(tx(p[0]), ty(p[1]), PR * sc * (.5 + i * .04), 0, 7); X.fill(); }
    const p = S.puck; X.fillStyle = 'rgba(0,0,0,.25)'; X.beginPath(); X.arc(tx(p.x) + 2, ty(p.y) + 3, PR * sc, 0, 7); X.fill();
    X.fillStyle = '#0d1517'; X.beginPath(); X.arc(tx(p.x), ty(p.y), PR * sc, 0, 7); X.fill(); X.strokeStyle = '#017785'; X.lineWidth = Math.max(1.5, sc * .5); X.beginPath(); X.arc(tx(p.x), ty(p.y), PR * sc * .62, 0, 7); X.stroke();
    mallet(S.ai, false); mallet(S.me, true);
    X.fillStyle = 'rgba(255,255,255,.75)'; X.font = `800 ${Math.max(10, Math.round(sc * 1.6))}px Manrope,system-ui,sans-serif`; X.fillText(TWO ? PN[1].toUpperCase() : 'RELAXTAY', tx(TW / 2), ty(-RAIL / 2) - sc * .1); X.fillText(TWO ? PN[0].toUpperCase() : ROOM.toUpperCase(), tx(TW / 2), ty(TH + RAIL / 2) + sc * .2);
    if (S.msgT > 0 && S.msg) { X.font = `800 ${W < 500 ? 16 : 20}px Manrope,system-ui,sans-serif`; const mw = X.measureText(S.msg).width + 36, mh = W < 500 ? 38 : 46, my = ty(TH / 2) - mh / 2; X.globalAlpha = Math.min(1, S.msgT * 3); X.fillStyle = 'rgba(13,21,23,.86)'; rr(W / 2 - mw / 2, my, mw, mh, mh / 2); X.fill(); X.fillStyle = '#fff'; X.textBaseline = 'middle'; X.fillText(S.msg, W / 2, my + mh / 2 + 1); X.globalAlpha = 1; } }
  function say(m, t = 1.2) { S.msg = m; S.msgT = t; }
  function hud() { stage.querySelector('#ahA').textContent = S.you; stage.querySelector('#ahB').textContent = S.rx; }
  // ---- physics
  function moveMallet(m, maxV, ylo, yhi, dt) { const dx = m.tx - m.x, dy = m.ty - m.y, d = Math.hypot(dx, dy), step = maxV * dt; let nx = m.x, ny = m.y;
    if (d <= step) { nx = m.tx; ny = m.ty; } else { nx += dx / d * step; ny += dy / d * step; }
    nx = Math.max(MR, Math.min(TW - MR, nx)); ny = Math.max(ylo, Math.min(yhi, ny)); m.vx = (nx - m.x) / dt; m.vy = (ny - m.y) / dt; m.x = nx; m.y = ny; }
  function hitMallet(m, who) { const p = S.puck, dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy), md = PR + MR; if (d >= md || d < 1e-6) return;
    const nx = dx / d, ny = dy / d, vn = (p.vx - m.vx) * nx + (p.vy - m.vy) * ny;
    if (vn < 0) { p.vx -= 1.9 * vn * nx; p.vy -= 1.9 * vn * ny; S.hits++; S.lastHit = who; }
    p.x = m.x + nx * md; p.y = m.y + ny * md; const s = Math.hypot(p.vx, p.vy); if (s > PMAX) { p.vx *= PMAX / s; p.vy *= PMAX / s; } }
  function walls() { const p = S.puck, inMouth = p.x > TW / 2 - GW / 2 + PR * .3 && p.x < TW / 2 + GW / 2 - PR * .3;
    if (p.x < PR) { p.x = PR; p.vx = Math.abs(p.vx) * .9; } if (p.x > TW - PR) { p.x = TW - PR; p.vx = -Math.abs(p.vx) * .9; }
    if (!inMouth) { if (p.y < PR) { p.y = PR; p.vy = Math.abs(p.vy) * .9; } if (p.y > TH - PR) { p.y = TH - PR; p.vy = -Math.abs(p.vy) * .9; } }
    for (const [px, py] of [[TW / 2 - GW / 2, 0], [TW / 2 + GW / 2, 0], [TW / 2 - GW / 2, TH], [TW / 2 + GW / 2, TH]]) { const dx = p.x - px, dy = p.y - py, d = Math.hypot(dx, dy); if (d < PR && d > 1e-6) { const nx = dx / d, ny = dy / d, vn = p.vx * nx + p.vy * ny; if (vn < 0) { p.vx -= 1.85 * vn * nx; p.vy -= 1.85 * vn * ny; } p.x = px + nx * PR; p.y = py + ny * PR; } }
    if (p.y < -PR * 1.2) return 'you'; if (p.y > TH + PR * 1.2) return 'rx'; return null; }
  // where the puck crosses y = line, following its wall bounces
  function predictX(line, look) { const p = S.puck; if (Math.abs(p.vy) < 1) return p.x; const t = (line - p.y) / p.vy; if (t < 0) return p.x; let x = p.x + p.vx * t * look + (1 - look) * 0; const lo = PR, hi = TW - PR, span = hi - lo;
    let u = ((x - lo) % (2 * span) + 2 * span) % (2 * span); x = u > span ? lo + 2 * span - u : lo + u; return x * look + p.x * (1 - look); }
  function aiThink(dt) { S.aiT -= dt; if (S.aiT > 0) return; S.aiT = L.lag; const p = S.puck, a = S.ai, home = [TW / 2, TH * .1];
    const mine = p.y < TH / 2 + 2, slow = Math.hypot(p.vx, p.vy) < 25;
    if (mine && (p.vy > -40 || slow)) {
      if (p.y > a.y + 1.5) { // behind the puck: strike toward the player's goal, straight or banked off a side wall
        if (!S.aim || S.aim.t < S.t) { const r = Math.random(), gx0 = TW / 2 + (Math.random() - .5) * GW * .7; S.aim = { t: S.t + 1.2, gx: r < L.aim * .45 ? (p.x < TW / 2 ? 2 * TW - gx0 : -gx0) : gx0 }; }
        const gx = S.aim.gx, gy = TH + 4, ux = gx - p.x, uy = gy - p.y, ud = Math.hypot(ux, uy), d = Math.hypot(p.x - a.x, p.y - a.y);
        if (d > PR + MR + 3) { a.tx = p.x - ux / ud * (PR + MR + 1.5) + p.vx * .08; a.ty = p.y - uy / ud * (PR + MR + 1.5) + p.vy * .08; }
        else { a.tx = p.x + ux / ud * 9; a.ty = p.y + uy / ud * 9; } }
      else { const side = a.x < p.x ? -1 : 1, level = Math.abs(a.y - Math.max(MR, p.y)) < 2.2 && Math.abs(a.x - p.x) < PR + MR + 5;
        if (level || S.stuckAi > 1.6) { a.tx = p.x - side * 10; a.ty = Math.max(MR, p.y + 1.5); } // level with it: sweep it sideways, out of the goal mouth
        else { a.tx = p.x + side * (PR + MR + 2.5); a.ty = Math.max(MR, p.y); } } }
    else if (p.vy < 0) { const line = TH * .1 + (level === 'easy' ? 4 : 2); a.tx = predictX(line, L.look) + (Math.random() - .5) * L.err; a.ty = line; }
    else { a.tx = TW / 2 + (p.x - TW / 2) * .45; a.ty = home[1]; } }
  function physics(dt) { const sub = 4, h = dt / sub;
    for (let k = 0; k < sub; k++) {
      moveMallet(S.me, 420, TH / 2 + MR, TH - MR, h); moveMallet(S.ai, TWO ? 420 : L.speed, MR, TH / 2 - MR, h);
      const p = S.puck; const f = Math.pow(.985, h * 60); p.vx *= f; p.vy *= f; p.x += p.vx * h; p.y += p.vy * h;
      hitMallet(S.me, 'you'); hitMallet(S.ai, 'rx'); const g = walls();
      // a puck pinned against a wall pushes the mallet back instead
      for (const m of [S.me, S.ai]) { const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy); if (d < PR + MR - .05 && d > 1e-6) { m.x = p.x - dx / d * (PR + MR); m.y = p.y - dy / d * (PR + MR); } }
      if (g) return goal(g); } }
  function goal(who) { if (who === 'you') { S.you++; say(TWO ? 'Goal for ' + PN[0] + '!' : 'Goal!', 1.1); } else { S.rx++; say(TWO ? 'Goal for ' + PN[1] + '!' : 'Relaxtay scores', 1.1); } S.flash = 1; S.flashWho = who; hud();
    if (S.you >= TO || S.rx >= TO) return end(S.you >= TO);
    S.serve = who === 'you' ? 'rx' : 'you'; S.pause = 1.1; Object.assign(S.puck, { x: TW / 2, y: S.serve === 'you' ? TH * .64 : TH * .36, vx: 0, vy: 0 }); S.trail = [];
    ctx.status(`${NA()} ${S.you} · ${NB()} ${S.rx}. First to ${TO}.`); }
  function update(dt) { S.msgT = Math.max(0, S.msgT - dt); S.flash = Math.max(0, S.flash - dt * 1.5); if (S.state !== 'play') return; S.t += dt;
    if (S.pause > 0) { S.pause -= dt; if (!TWO) { S.ai.tx = TW / 2; S.ai.ty = TH * .1; } moveMallet(S.ai, TWO ? 420 : L.speed, MR, TH / 2 - MR, dt); moveMallet(S.me, 420, TH / 2 + MR, TH - MR, dt); return; }
    if (!TWO) aiThink(dt); physics(dt); if (S.state !== 'play') return;
    const p = S.puck; S.trail.push([p.x, p.y]); if (S.trail.length > 8) S.trail.shift();
    if (Math.hypot(p.vx, p.vy) < 4) S.stuck += dt; else S.stuck = 0; S.stuckAi = p.y < TH / 2 && Math.hypot(p.vx, p.vy) < 12 ? (S.stuckAi || 0) + dt : 0;
    if (S.stuck > 4 && p.y > TH / 2) { say(TWO ? PN[0] + ', hit it!' : 'Your puck! Hit it', .9); S.stuck = 1.5; } if (TWO && S.stuck > 4 && p.y < TH / 2) { say(PN[1] + ', hit it!', .9); S.stuck = 1.5; }
    if (TWO && S.stuck > 2.5 && Math.abs(p.y - TH / 2) < PR + MR + 1) { say('Face off!', .9); Object.assign(p, { x: TW / 2, y: TH / 2, vx: (Math.random() - .5) * 24, vy: (Math.random() < .5 ? -1 : 1) * 22 }); S.trail = []; S.stuck = 0; } }
  let raf = 0, lastT = 0, done = false, destroyed = false; const fps = { n: 0, t: 0, frames: 0, slow: 0, last: 0, cost: 0 };
  function loop(t) { raf = 0; if (done) return; const dtr = lastT ? (t - lastT) / 1000 : 1 / 60; lastT = t; const dt = Math.min(1 / 30, dtr) * S.speed;
    fps.frames++; if (fps.last && t - fps.last > 25) fps.slow++; fps.last = t; fps.n++; fps.t += dtr; if (fps.t >= 1) { api.fps = Math.round(fps.n / fps.t); fps.n = 0; fps.t = 0; }
    const c0 = performance.now(); update(dt); draw(); fps.cost = fps.cost * .95 + (performance.now() - c0) * .05; raf = requestAnimationFrame(loop); }
  function card(title, text) { OV.innerHTML = `<div class="ah-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="k">${ROOM} game room</div><h3>${title}</h3><p>${text}</p></div>`; OV.style.display = ''; }
  function end(won) { if (S.state === 'over') return; S.state = 'over'; hud(); draw();
    if (TWO) { const w = won ? PN[0] : PN[1], hi = Math.max(S.you, S.rx), lo = Math.min(S.you, S.rx); card(`${w} wins!`, `${hi} to ${lo}. 2 players · just for fun.`); ctx.status(`${w} won ${hi} to ${lo}!`); setTimeout(() => !destroyed && ctx.win({ title: `${w} wins!`, text: `${w} won ${hi} to ${lo} at Arcade Air Hockey. 2 players · just for fun.` }), 1100); return; }
    if (won) { card('You beat Relaxtay!', `${S.you} to ${S.rx}.`); ctx.status(`You won ${S.you} to ${S.rx}!`); setTimeout(() => !destroyed && ctx.win({ text: `You beat Relaxtay ${S.you} to ${S.rx} at Arcade Air Hockey in the ${ROOM} game room!`, score: S.you * 100 + (TO - S.rx) * 60 }), 1100); }
    else { card('Relaxtay won', `${S.rx} to ${S.you}.`); ctx.status(`Relaxtay won ${S.rx} to ${S.you}.`); setTimeout(() => !destroyed && ctx.lose({ title: 'Relaxtay won', text: `Relaxtay won ${S.rx} to ${S.you}. Stay between the puck and your goal, then hit it hard when it slows down in your half.` }), 1100); } }
  function start() { if (S.state !== 'ready') return; fitBox(true); OV.style.display = 'none'; S.state = 'play'; lastT = 0; S.pause = .6; say('Go!', .8); ctx.status(TWO ? `First to ${TO}. ${PN[0]}: teal mallet, bottom. ${PN[1]}: black mallet, top.` : `First to ${TO}. Drag your teal mallet.`); raf = raf || requestAnimationFrame(loop); }
  stage.querySelector('#ahGo').addEventListener('click', start);
  // ---- input: the mallet follows your finger in your half
  const toTable = e => { const r = C.getBoundingClientRect(); return [(e.clientX - r.left - ox) / sc, (e.clientY - r.top - oy) / sc]; };
  let pid = null; const PT = new Map();   // two-20261108: every finger drives the mallet of the half it started on
  const steer = (who, x, y) => { const m = who === 'ai' ? S.ai : S.me; m.tx = x; m.ty = y; };
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('.ah-card')) return; e.preventDefault(); const [x, y] = toTable(e);
    if (TWO) { const who = y < TH / 2 ? 'ai' : 'me'; for (const [k, v] of PT) if (v === who) PT.delete(k); PT.set(e.pointerId, who); steer(who, x, y); }
    else { pid = e.pointerId; S.me.tx = x; S.me.ty = y; } try { BOX.setPointerCapture(e.pointerId); } catch (_) { } });
  BOX.addEventListener('pointermove', e => { if (TWO) { const who = PT.get(e.pointerId); if (!who) return; const [x, y] = toTable(e); steer(who, x, y); return; }
    if (pid !== e.pointerId && e.pointerType !== 'mouse') return; if (e.pointerType === 'mouse' && !e.buttons && pid == null) return; const [x, y] = toTable(e); S.me.tx = x; S.me.ty = y; });
  const up = e => { if (e.pointerId === pid) pid = null; PT.delete(e.pointerId); }; BOX.addEventListener('pointerup', up); BOX.addEventListener('pointercancel', up);
  BOX.addEventListener('touchmove', e => { if (S.state !== 'ready') e.preventDefault(); }, { passive: false });
  const kd = e => { if ((e.key === 'Enter' || e.key === ' ') && S.state === 'ready') { e.preventDefault(); start(); } };
  document.addEventListener('keydown', kd);
  ctx.status(TWO ? `2 players · first to ${TO}. Tap Face off.` : `First to ${TO} goals against Relaxtay. Tap Face off.`);
  if (TWO) import('../names.js' + new URL(import.meta.url).search).then(m => { if (destroyed) return; NMC = m.players(stage, { game: 'airhockey', variant: V.id, seats: [{ name: PN[0], label: 'Teal mallet · bottom', color: '#017785' }, { name: PN[1], label: 'Black mallet · top', color: '#2b3437' }],
    onNames: n => { PN[0] = n[0]; PN[1] = n[1]; m.paint(stage, PN); draw(); } }); });
  const api = stage._airhockey = { S, start, two: TWO, names: PN, pointers: PT, tick: n => { for (let i = 0; i < n && S.state === 'play'; i++) update(1 / 60); }, toScreen: (x, y) => { const r = C.getBoundingClientRect(); return [r.left + ox + x * sc, r.top + oy + y * sc]; }, fps: 0, fpsStats: fps };
  LOGO.onload = draw; fitBox(false); size(); const onRz = () => fitBox(false); window.addEventListener('resize', onRz);
  raf = requestAnimationFrame(loop);
  return { destroy() { destroyed = true; done = true; if (NMC) NMC.destroy(); cancelAnimationFrame(raf); if (RO) RO.disconnect(); document.removeEventListener('keydown', kd); window.removeEventListener('resize', onRz); } };
}

function __rpSafeB() { /* fitscreen-20261108 */ try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }

// Arcade Air Hockey on 2 phones (twodev3-airhockey-20261109, Tab for Ushey): one phone hosts, the other joins with the code.
// The server (rooms-airhockey.mjs) runs the puck with the solo game's physics and streams 30 frames a second (rtkit.js). Your own
// mallet is drawn right under your finger; the puck is the server's, carried forward to "now" with the same physics (including a hit
// from your mallet) so it feels instant, then eased onto each new frame. Your friend's mallet is drawn from the frames, smoothed.
// Every phone sees its own goal at the bottom. Loaded by airhockey.js for the variant { friend: true }; same table look as solo.
const Q = new URL(import.meta.url).search;
const KIT = import('./b3kit.js' + Q), RT = import('/play-preview/rtkit.js' + Q);
const TW = 68, TH = 100, PR = 3.1, MR = 4.8, GW = 26, PMAX = 190, RAIL = 3, LEAD = 30;
export function mountFriend(stage, ctx) {
  let inner = null, dead = false;
  Promise.all([KIT, RT]).then(([K, R]) => { if (dead) return; inner = K.shell(stage, ctx, { game: 'airhockey', gameName: 'Arcade Air Hockey', sizes: [2], roomOpts: () => ({ to: (ctx.variant && ctx.variant.to) || 7 }), make: (el, c, cl) => game(el, c, cl, K, R) }); })
    .catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; });
  return { destroy() { dead = true; inner && inner.destroy(); } };
}
function game(stage, ctx, client, K, R) {
  const { esc } = K, ROOM = (ctx.variant && ctx.variant.room) || 'Acres & Arcades';
  let room = null, v = null, me = 0, gid = null, L = null, code = null, dead = false, raf = 0, lastT = 0, evN = -1, msg = '', msgT = 0, flash = 0, flashMine = false, hideP = 0;
  const buf = R.frameBuffer(30), loc = { x: TW / 2, y: TH * .86, vx: 0, vy: 0, set: false, t: 0, px: TW / 2, py: TH * .86 }, opp = { x: TW / 2, y: TH * .14 }, disp = { x: TW / 2, y: TH / 2 }; let trail = [];
  const st = { frames: 0, fps: 0, n: 0, t0: 0, gaps: [], lastAt: 0, inputs: 0 };
  stage.innerHTML = `<style>
  .ahf-wrap{display:flex;flex-direction:column;gap:10px;width:100%;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .ahf-hud{display:flex;gap:8px}.ahf-hud>div{flex:1;background:var(--t50,#eef7f8);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .ahf-hud>div.to{flex:.7}.ahf-hud b{font-size:18px;color:var(--brand-dd,#014b54);font-variant-numeric:tabular-nums}.ahf-hud small{font-weight:700;color:var(--muted);font-size:12px;overflow:hidden;text-overflow:ellipsis}
  .ahf-hud i{flex:none;width:12px;height:12px;border-radius:50%;display:inline-block;align-self:center}
  .ahf-box{position:relative;width:100%;height:420px;border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#1d2527;touch-action:none}
  .ahf-c{display:block;width:100%;height:100%;touch-action:none}
  .ahf-nudge{display:none;margin:0 auto;max-width:420px;width:100%}
  @media (max-width:600px){.ahf-hud b{font-size:16px}.ahf-hud>div{padding:5px 8px}}
  </style><div id="ahfE"></div><div class="ahf-wrap"><div class="ahf-hud"><div><i style="background:#017785"></i><small id="ahfN0">You</small><b id="ahfS0">0</b></div><div><i style="background:#2b3437"></i><small id="ahfN1">Friend</small><b id="ahfS1">0</b></div><div class="to"><small>First to</small><b id="ahfTo">7</b></div></div>
  <div class="ahf-box" id="ahfBox"><canvas class="ahf-c" id="ahfC" aria-label="An air hockey table. Drag your teal mallet in the bottom half to hit the puck into your friend's goal at the top."></canvas></div>
  <button class="btn line ahf-nudge" id="ahfNg"></button></div>${K.footHTML('ahf')}`;
  const $ = s => stage.querySelector(s), C = $('#ahfC'), X = C.getContext('2d'), BOX = $('#ahfBox');
  K.leaveButton($('#ahfL'), client);
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo.png';
  let W = 0, H = 0, dpr = 1, sc = 6, ox = 0, oy = 0;
  function layout() { const m = 8; sc = Math.min((W - m * 2) / (TW + RAIL * 2), (H - m * 2) / (TH + RAIL * 2)); ox = (W - TW * sc) / 2; oy = (H - TH * sc) / 2; }
  function size() { const r = C.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, r.width); H = Math.max(200, r.height); C.width = Math.round(W * dpr); C.height = Math.round(H * dpr); layout(); }
  function fitBox() { const tab = document.querySelector('.tabbar'), tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0;
    const bw = BOX.getBoundingClientRect().width, want = bw * (TH + RAIL * 2) / (TW + RAIL * 2) + 16, y0 = BOX.getBoundingClientRect().top + window.scrollY;
    const h = Math.max(300, Math.min(1060, want, window.innerHeight - tabH - y0 - 64)); BOX.style.height = Math.round(h) + 'px'; }
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(C);
  const onRz = () => fitBox(); window.addEventListener('resize', onRz);
  const tx = x => ox + x * sc, ty = y => oy + y * sc;
  const nmr = () => K.namer(room, v), fname = () => v ? nmr().plain(1 - me) : 'Friend', myName = () => { const p = room && room.players.find(x => x.seat === me); return p ? p.name : 'You'; };
  // ---- the solo game's physics (airhockey.js), for carrying the puck forward to now
  function hit(p, m) { const dx = p.x - m.x, dy = p.y - m.y, d = Math.hypot(dx, dy), md = PR + MR; if (d >= md || d < 1e-6) return;
    const nx = dx / d, ny = dy / d, vn = (p.vx - m.vx) * nx + (p.vy - m.vy) * ny; if (vn < 0) { p.vx -= 1.9 * vn * nx; p.vy -= 1.9 * vn * ny; }
    p.x = m.x + nx * md; p.y = m.y + ny * md; const s = Math.hypot(p.vx, p.vy); if (s > PMAX) { p.vx *= PMAX / s; p.vy *= PMAX / s; } }
  function walls(p) { const inMouth = p.x > TW / 2 - GW / 2 + PR * .3 && p.x < TW / 2 + GW / 2 - PR * .3;
    if (p.x < PR) { p.x = PR; p.vx = Math.abs(p.vx) * .9; } if (p.x > TW - PR) { p.x = TW - PR; p.vx = -Math.abs(p.vx) * .9; }
    if (!inMouth) { if (p.y < PR) { p.y = PR; p.vy = Math.abs(p.vy) * .9; } if (p.y > TH - PR) { p.y = TH - PR; p.vy = -Math.abs(p.vy) * .9; } }
    for (const [px, py] of [[TW / 2 - GW / 2, 0], [TW / 2 + GW / 2, 0], [TW / 2 - GW / 2, TH], [TW / 2 + GW / 2, TH]]) { const dx = p.x - px, dy = p.y - py, d = Math.hypot(dx, dy); if (d < PR && d > 1e-6) { const nx = dx / d, ny = dy / d, vn = p.vx * nx + p.vy * ny; if (vn < 0) { p.vx -= 1.85 * vn * nx; p.vy -= 1.85 * vn * ny; } p.x = px + nx * PR; p.y = py + ny * PR; } }
    return p.y < -PR * 1.2 || p.y > TH + PR * 1.2; }
  function ahead(f, ms) { const fv = f.view, p = { x: fv.p[0], y: fv.p[1], vx: fv.p[2], vy: fv.p[3] }; const n = Math.min(60, Math.round(ms / 1000 * 240)), h = 1 / 240;
    const mine = { x: loc.x, y: loc.y, vx: loc.vx, vy: loc.vy }, o = fv.m[1 - me], ov = fv.mv[1 - me], om = { x: o[0], y: o[1], vx: ov[0], vy: ov[1] };
    for (let i = 0; i < n; i++) { const fr = Math.pow(.985, h * 60); p.vx *= fr; p.vy *= fr; p.x += p.vx * h; p.y += p.vy * h; hit(p, mine); hit(p, om); if (walls(p)) break; }
    return p; }
  // ---- drawing (the same table as airhockey.js)
  function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
  function mallet(m, mine, alpha = 1) { const x = tx(m.x), y = ty(m.y), r = MR * sc; X.globalAlpha = alpha; X.fillStyle = 'rgba(0,0,0,.22)'; X.beginPath(); X.arc(x + r * .12, y + r * .2, r, 0, 7); X.fill();
    X.fillStyle = mine ? '#017785' : '#2b3437'; X.beginPath(); X.arc(x, y, r, 0, 7); X.fill(); X.lineWidth = Math.max(1.5, r * .12); X.strokeStyle = mine ? '#014b54' : '#0d1517'; X.stroke();
    X.fillStyle = mine ? '#1a8f9c' : '#4b5659'; X.beginPath(); X.arc(x, y, r * .62, 0, 7); X.fill();
    X.fillStyle = mine ? '#ffffff' : '#c9d1d3'; X.beginPath(); X.arc(x, y, r * .36, 0, 7); X.fill(); X.fillStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.arc(x - r * .3, y - r * .35, r * .22, 0, 7); X.fill(); X.globalAlpha = 1; }
  function pill(text, big) { X.font = `800 ${big ? (W < 500 ? 34 : 44) : (W < 500 ? 16 : 20)}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle';
    const mw = Math.min(W - 24, X.measureText(text).width + 40), mh = big ? (W < 500 ? 62 : 76) : (W < 500 ? 38 : 46), my = ty(TH / 2) - mh / 2;
    X.fillStyle = 'rgba(13,21,23,.86)'; rr(W / 2 - mw / 2, my, mw, mh, mh / 2); X.fill(); X.fillStyle = '#fff'; X.fillText(text, W / 2, my + mh / 2 + 1, mw - 24); }
  function draw() { if (!W) return; X.setTransform(dpr, 0, 0, dpr, 0, 0);
    const bg = X.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, Math.max(W, H) * .7); bg.addColorStop(0, '#2e383b'); bg.addColorStop(1, '#151c1e'); X.fillStyle = bg; X.fillRect(0, 0, W, H);
    const rx = tx(-RAIL), ry = ty(-RAIL), rw = (TW + RAIL * 2) * sc, rh = (TH + RAIL * 2) * sc;
    X.fillStyle = 'rgba(0,0,0,.35)'; rr(rx + 4, ry + 8, rw, rh, sc * 3); X.fill(); X.fillStyle = '#017785'; rr(rx, ry, rw, rh, sc * 3); X.fill();
    X.fillStyle = '#014b54'; rr(rx + sc * .6, ry + sc * .6, rw - sc * 1.2, rh - sc * 1.2, sc * 2.5); X.fill();
    X.fillStyle = '#f7fafa'; X.fillRect(tx(0), ty(0), TW * sc, TH * sc);
    X.fillStyle = 'rgba(13,21,23,.09)'; const s5 = 5; for (let yy = s5 / 2; yy < TH; yy += s5) for (let xx = s5 / 2; xx < TW; xx += s5) X.fillRect(tx(xx) - .8, ty(yy) - .8, 1.6, 1.6);
    if (LOGO.complete && LOGO.naturalWidth) { const lw = TW * sc * .42, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.globalAlpha = .1; X.drawImage(LOGO, tx(TW / 2) - lw / 2, ty(TH * .75) - lh / 2, lw, lh); X.save(); X.translate(tx(TW / 2), ty(TH * .25)); X.rotate(Math.PI); X.drawImage(LOGO, -lw / 2, -lh / 2, lw, lh); X.restore(); X.globalAlpha = 1; }
    X.strokeStyle = 'rgba(1,119,133,.55)'; X.lineWidth = Math.max(2, sc * .45); X.beginPath(); X.moveTo(tx(0), ty(TH / 2)); X.lineTo(tx(TW), ty(TH / 2)); X.stroke();
    X.beginPath(); X.arc(tx(TW / 2), ty(TH / 2), 9 * sc, 0, 7); X.stroke();
    X.strokeStyle = 'rgba(13,21,23,.18)'; X.lineWidth = Math.max(1.5, sc * .3); X.beginPath(); X.arc(tx(TW / 2), ty(0), GW / 2 * sc + 4 * sc, 0, Math.PI); X.stroke(); X.beginPath(); X.arc(tx(TW / 2), ty(TH), GW / 2 * sc + 4 * sc, Math.PI, 0); X.stroke();
    const S = v ? v.sc : [0, 0]; X.fillStyle = 'rgba(1,119,133,.13)'; X.font = `800 ${Math.round(sc * 16)}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(String(S[1 - me]), tx(TW / 2), ty(TH * .25) + sc * 12); X.fillText(String(S[me]), tx(TW / 2), ty(TH * .75) - sc * 12);
    X.fillStyle = '#05090a'; X.fillRect(tx(TW / 2 - GW / 2), ty(0) - RAIL * sc * .85, GW * sc, RAIL * sc * .85 + 1); X.fillRect(tx(TW / 2 - GW / 2), ty(TH) - 1, GW * sc, RAIL * sc * .85 + 1);
    if (flash > 0) { X.fillStyle = `rgba(1,119,133,${flash * .25})`; X.fillRect(tx(0), flashMine ? ty(0) : ty(TH / 2), TW * sc, TH / 2 * sc); }
    if (v && hideP <= 0) { for (let i = 0; i < trail.length; i++) { const q = trail[i]; X.fillStyle = `rgba(13,21,23,${.05 + i * .012})`; X.beginPath(); X.arc(tx(q[0]), ty(q[1]), PR * sc * (.5 + i * .04), 0, 7); X.fill(); }
      const p = disp; X.fillStyle = 'rgba(0,0,0,.25)'; X.beginPath(); X.arc(tx(p.x) + 2, ty(p.y) + 3, PR * sc, 0, 7); X.fill();
      X.fillStyle = '#0d1517'; X.beginPath(); X.arc(tx(p.x), ty(p.y), PR * sc, 0, 7); X.fill(); X.strokeStyle = '#017785'; X.lineWidth = Math.max(1.5, sc * .5); X.beginPath(); X.arc(tx(p.x), ty(p.y), PR * sc * .62, 0, 7); X.stroke(); }
    const oaway = v && (v.away[1 - me]); mallet(opp, false, oaway ? .45 : 1); mallet(loc, true);
    X.fillStyle = 'rgba(255,255,255,.8)'; X.font = `800 ${Math.max(10, Math.round(sc * 1.6))}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle';
    X.fillText(fname().toUpperCase(), tx(TW / 2), ty(-RAIL / 2) - sc * .1, GW * sc * 1.6); X.fillText(myName().toUpperCase(), tx(TW / 2), ty(TH + RAIL / 2) + sc * .2, GW * sc * 1.6);
    if (v && room && room.status === 'playing') {
      if (v.ph === 'wait') { const s = v.away[1 - me] ? 1 - me : me; pill(s === me ? 'Reconnecting…' : `Waiting for ${fname()}…`); }
      else if (v.ph === 'cd') pill(String(Math.max(1, Math.ceil(curPt()))), true);
      else if (msgT > 0 && msg) { X.globalAlpha = Math.min(1, msgT * 3); pill(msg); X.globalAlpha = 1; } }
    else if (msgT > 0 && msg) { X.globalAlpha = Math.min(1, msgT * 3); pill(msg); X.globalAlpha = 1; } }
  let ptAt = 0, ptV = 0; const curPt = () => Math.max(0, ptV - (performance.now() - ptAt) / 1000);
  function say(m, t = 1.2) { msg = m; msgT = t; }
  // ---- each frame
  function loop(t) { raf = 0; if (dead) return; const dt = lastT ? Math.min(.05, (t - lastT) / 1000) : 1 / 60; lastT = t;
    msgT = Math.max(0, msgT - dt); flash = Math.max(0, flash - dt * 1.5); hideP = Math.max(0, hideP - dt);
    loc.vx *= Math.pow(.02, dt); loc.vy *= Math.pow(.02, dt);
    const f = buf.last();
    if (f && v) { const now = L ? L.serverNow() : Date.now();
      if (!loc.set || (performance.now() - loc.t > 1500)) { const m = f.view.m[me]; loc.x += (m[0] - loc.x) * Math.min(1, dt * 10); loc.y += (m[1] - loc.y) * Math.min(1, dt * 10); }
      const [a, b, k] = buf.at(now - 70); if (a) { const ma = a.view.m[1 - me], mb = b.view.m[1 - me], tx2 = R.lerp(ma[0], mb[0], k), ty2 = R.lerp(ma[1], mb[1], k); opp.x += (tx2 - opp.x) * Math.min(1, dt * 30); opp.y += (ty2 - opp.y) * Math.min(1, dt * 30); }
      let q; if (f.view.ph === 'play') q = ahead(f, Math.max(0, Math.min(200, now + LEAD - f.t))); else q = { x: f.view.p[0], y: f.view.p[1] };
      const ex = q.x - disp.x, ey = q.y - disp.y; if (Math.hypot(ex, ey) > 14 || f.view.ph !== 'play') { disp.x = q.x; disp.y = q.y; } else { const kk = 1 - Math.exp(-dt / .03); disp.x += ex * kk; disp.y += ey * kk; }
      disp.x = Math.max(PR, Math.min(TW - PR, disp.x)); disp.y = Math.max(-PR, Math.min(TH + PR, disp.y));
      if (f.view.ph === 'play') { trail.push([disp.x, disp.y]); if (trail.length > 8) trail.shift(); } else trail = []; }
    draw(); raf = requestAnimationFrame(loop); }
  // ---- your finger moves your mallet (your half only)
  const toTable = e => { const r = C.getBoundingClientRect(); return [(e.clientX - r.left - ox) / sc, (e.clientY - r.top - oy) / sc]; };
  let pid = null, lastIn = 0;
  function steer(e) { let [x, y] = toTable(e); x = Math.max(MR, Math.min(TW - MR, x)); y = Math.max(TH / 2 + MR, Math.min(TH - MR, y)); const t = performance.now(), d = Math.max(8, t - loc.t) / 1000;
    if (loc.set && t - loc.t < 120) { loc.vx = loc.vx * .4 + (x - loc.x) / d * .6; loc.vy = loc.vy * .4 + (y - loc.y) / d * .6; } loc.x = x; loc.y = y; loc.set = true; loc.t = t;
    if (L && room && room.status === 'playing') { L.input({ x: +x.toFixed(2), y: +y.toFixed(2) }); st.inputs++; lastIn = t; } }
  BOX.addEventListener('pointerdown', e => { e.preventDefault(); pid = e.pointerId; steer(e); try { BOX.setPointerCapture(e.pointerId); } catch (_) { } });
  BOX.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' ? !(e.buttons & 1) && pid !== e.pointerId : pid !== e.pointerId) return; steer(e); });
  const up = e => { if (e.pointerId === pid) pid = null; }; BOX.addEventListener('pointerup', up); BOX.addEventListener('pointercancel', up);
  BOX.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
  const hb = setInterval(() => { if (L && room && room.status === 'playing' && document.visibilityState === 'visible' && performance.now() - lastIn > 800) { L.input({ h: 1 }); lastIn = performance.now(); } }, 1000);
  $('#ahfNg').onclick = async () => { $('#ahfNg').disabled = true; const r = await client.act({ type: 'nudge' }); $('#ahfNg').disabled = false; if (r && !r.ok && r.msg) ctx.status(r.msg); };
  function onEvent(e) { if (!e || !v) return; const n = nmr();
    if (e.k === 'goal') { const mine = e.s === me; say(mine ? 'Goal!' : `${n.plain(e.s)} scores`, 1.3); flash = 1; flashMine = mine; hideP = .45; }
    else if (e.k === 'go') say('Go!', .8); else if (e.k === 'faceoff') say('Face off!', .9);
    else if (e.k === 'hitit') { if (e.s === me) say('Your puck! Hit it', .9); }
    else if (e.k === 'sub') say(`Relaxtay plays for ${room.players.find(p => p.seat === e.s)?.name || 'your friend'}`, 1.8);
    else if (e.k === 'left') { if (e.s !== me) say(`Relaxtay takes ${room.players.find(p => p.seat === e.s)?.name || 'your friend'}’s mallet`, 2); }
    else if (e.k === 'back') say(e.s === me ? 'You’re back' : `${n.plain(e.s)} is back`, 1.2); }
  function hud() { if (!v || !room) return; const n = nmr(); $('#ahfN0').innerHTML = 'You'; $('#ahfS0').textContent = v.sc[me];
    $('#ahfN1').innerHTML = esc(n.plain(1 - me)) + (n.off(1 - me) || v.away[1 - me] ? '<span class="fk-off" title="not connected"></span>' : ''); $('#ahfS1').textContent = v.sc[1 - me]; $('#ahfTo').textContent = v.to; }
  let lastPh = null, lastStatus = null;
  function settle() { if (!v || !room) return; hud(); K.footText($('#ahfC'), room);
    const N = $('#ahfNg'), n = nmr();
    if (room.status === 'over') { N.style.display = 'none'; if (lastStatus !== 'over') endPanel(); lastStatus = 'over'; return; }
    if (lastStatus === 'over' || $('#ahfE').innerHTML) { $('#ahfE').innerHTML = ''; $('#ahfL').style.display = ''; fitBox(); } lastStatus = room.status;
    const away = v.ph === 'wait' && v.away[1 - me], showN = away && v.wait >= 20 && v.human[1 - me];
    N.style.display = showN ? 'block' : 'none'; if (showN) N.textContent = `Let Relaxtay play for ${n.plain(1 - me)}`;
    if (v.ph !== lastPh) { lastPh = v.ph;
      ctx.status(v.ph === 'wait' ? (away ? `Waiting for ${n.plain(1 - me)} to come back…` : 'Reconnecting…') : v.ph === 'cd' ? 'Get ready…' : `First to ${v.to}. Drag your teal mallet, score in the top goal.`); } }
  function endPanel() { const res = room.result || {}, n = nmr(), w = res.winners ? res.winners[0] : null, iw = w === me, sc = res.score || v.sc;
    const text = res.why === 'left' ? `${K.leaverName(room)} left the game.` : `${iw ? 'You' : n.plain(w)} won ${Math.max(sc[0], sc[1])} to ${Math.min(sc[0], sc[1])}.`;
    K.endCard($('#ahfE'), room, client, res.why === 'left' ? 'Game over' : iw ? 'You win!' : `${n.plain(w)} wins!`, text);
    ctx.status((iw ? 'You win! ' : res.why === 'left' ? 'Game over. ' : `${n.plain(w)} wins. `) + 'Just for fun, no points.');
    $('#ahfL').style.display = 'none'; fitBox(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  function onFrame(f) { if (dead) return; if (!f || f.ok === false) return; const t = performance.now();
    st.frames++; st.n++; if (!st.t0) st.t0 = t; if (t - st.t0 >= 1000) { st.fps = Math.round(st.n * 1000 / (t - st.t0)); st.n = 0; st.t0 = t; } if (st.lastAt) { st.gaps.push(t - st.lastAt); if (st.gaps.length > 300) st.gaps.shift(); } st.lastAt = t;
    if (f.view && f.status !== 'waiting') { if (f.view.gid !== gid) buf.clear(); buf.push(f); }
    take(f); }
  function take(r) { room = r; if (!r.view) return; const nv = r.view, fresh = nv.gid !== gid; v = nv; me = v.me;
    if (fresh) { gid = v.gid; evN = v.ev.n; const m = v.m[me]; loc.x = m[0]; loc.y = m[1]; loc.set = false; opp.x = v.m[1 - me][0]; opp.y = v.m[1 - me][1]; disp.x = v.p[0]; disp.y = v.p[1]; trail = []; lastStatus = null; lastPh = null; $('#ahfE').innerHTML = ''; $('#ahfL').style.display = ''; fitBox(); size(); }
    if (v.ph === 'cd') { const want = v.pt; if (Math.abs(curPt() - want) > .25) { ptV = want; ptAt = performance.now(); } }
    if (v.ev.n !== evN) { evN = v.ev.n; if (!fresh) onEvent(v.ev); }
    settle(); }
  function update(r) { if (!r || !r.view) { room = r; return; }
    if (!L && r.code) { code = r.code; L = R.rtLink(code, onFrame, { every: 40 }); }
    if (r.status !== 'playing' || !v || r.view.gid !== gid || (room && room.status !== r.status)) take(r); else { room = Object.assign({}, room, { players: r.players, result: r.result, status: r.status }); settle(); } }
  LOGO.onload = () => draw(); fitBox(); size(); raf = requestAnimationFrame(loop);
  const api = { update, destroy() { dead = true; cancelAnimationFrame(raf); clearInterval(hb); L && L.close(); RO && RO.disconnect(); window.removeEventListener('resize', onRz); },
    room: () => room, view: () => v, stats: st, disp, loc, opp, link: () => L, me: () => me,
    toScreen: (x, y) => { const r = C.getBoundingClientRect(); return [r.left + tx(x), r.top + ty(y)]; } };
  stage._ahf = api; return api;
}

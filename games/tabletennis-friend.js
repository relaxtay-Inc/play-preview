// Table Tennis on 2 phones (twodev3-tabletennis-20261109, Tab for Ushey): one phone hosts, the other joins with the code.
// The server (rooms-tabletennis.mjs) runs the ball with the solo game's flight and rules and streams 30 frames a second (rtkit.js).
// Your paddle is drawn right under your finger; the ball is the server's, carried forward to "now" with the same flight (held at a
// paddle until the server says it was hit), then eased onto each new frame. Every phone sees itself at the near end. Serves alternate
// as in the solo game. Loaded by tabletennis.js for the variant { friend: true }; same table look as the solo game.
const Q = new URL(import.meta.url).search;
const KIT = import('./b3kit.js' + Q), RT = import('/play-preview/rtkit.js' + Q);
const TW = 72, TL = 100, NET = 2.6, G = 70, BR = 1.15, PR = 7.4, YMIN = -18, YMAX = TL + 18, XM = 12, LEAD = 30;
export function mountFriend(stage, ctx) {
  let inner = null, dead = false;
  Promise.all([KIT, RT]).then(([K, R]) => { if (dead) return; inner = K.shell(stage, ctx, { game: 'tabletennis', gameName: 'Table Tennis', sizes: [2], roomOpts: () => ({ to: (ctx.variant && ctx.variant.to) || 11 }), make: (el, c, cl) => game(el, c, cl, K, R) }); })
    .catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; });
  return { destroy() { dead = true; inner && inner.destroy(); } };
}
function game(stage, ctx, client, K, R) {
  const { esc } = K, ROOM = (ctx.variant && ctx.variant.room) || 'Acres & Arcades';
  let room = null, v = null, me = 0, gid = null, L = null, dead = false, raf = 0, lastT = 0, evN = -1, msg = '', msgT = 0;
  const buf = R.frameBuffer(30), loc = { x: TW / 2, y: TL + 12, vx: 0, vy: 0, set: false, t: 0 }, opp = { x: TW / 2, y: -12 }, disp = { x: TW / 2, y: TL / 2, z: 0, on: false };
  const st = { frames: 0, fps: 0, n: 0, t0: 0, gaps: [], lastAt: 0, inputs: 0 };
  stage.innerHTML = `<style>
  .ttf-wrap{display:flex;flex-direction:column;gap:10px;width:100%;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .ttf-hud{display:flex;gap:8px}.ttf-hud>div{flex:1;background:var(--t50,#eef7f8);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .ttf-hud b{font-size:18px;color:var(--brand-dd,#014b54);font-variant-numeric:tabular-nums;overflow:hidden;text-overflow:ellipsis}.ttf-hud small{font-weight:700;color:var(--muted);font-size:12px;overflow:hidden;text-overflow:ellipsis}
  .ttf-hud i{flex:none;width:12px;height:12px;border-radius:50%;display:inline-block;align-self:center}
  .ttf-box{position:relative;width:100%;height:420px;border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#1d2527;touch-action:none}
  .ttf-c{display:block;width:100%;height:100%;touch-action:none}
  .ttf-nudge{display:none;margin:0 auto;max-width:420px;width:100%}
  @media (max-width:600px){.ttf-hud b{font-size:16px}.ttf-hud>div{padding:5px 8px}}
  </style><div id="ttfE"></div><div class="ttf-wrap"><div class="ttf-hud"><div><i style="background:#017785"></i><small>You</small><b id="ttfS0">0</b></div><div><i style="background:#0d1517"></i><small id="ttfN1">Friend</small><b id="ttfS1">0</b></div><div><small>Serve</small><b id="ttfSv">You</b></div></div>
  <div class="ttf-box" id="ttfBox"><canvas class="ttf-c" id="ttfC" aria-label="A table tennis table. Drag your teal paddle at the bottom to return the ball after it bounces on your side."></canvas></div>
  <button class="btn line ttf-nudge" id="ttfNg"></button></div>${K.footHTML('ttf')}`;
  const $ = s => stage.querySelector(s), C = $('#ttfC'), X = C.getContext('2d'), BOX = $('#ttfBox');
  K.leaveButton($('#ttfL'), client);
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo-white.png';
  let W = 0, H = 0, dpr = 1, sc = 4, ox = 0, oy = 0;
  function layout() { sc = Math.min((W - 12) / (TW + XM * 2), (H - 12) / (YMAX - YMIN)); ox = (W - TW * sc) / 2; oy = (H - (YMAX - YMIN) * sc) / 2 - YMIN * sc; }
  function size() { const r = C.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, r.width); H = Math.max(200, r.height); C.width = Math.round(W * dpr); C.height = Math.round(H * dpr); layout(); }
  function fitBox() { const tab = document.querySelector('.tabbar'), tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0;
    const bw = BOX.getBoundingClientRect().width, want = bw * (YMAX - YMIN) / (TW + XM * 2) + 12, y0 = BOX.getBoundingClientRect().top + window.scrollY;
    const h = Math.max(300, Math.min(1060, want, window.innerHeight - tabH - y0 - 64)); BOX.style.height = Math.round(h) + 'px'; }
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(C);
  const onRz = () => fitBox(); window.addEventListener('resize', onRz);
  const tx = x => ox + x * sc, ty = y => oy + y * sc;
  const nmr = () => K.namer(room, v), fname = () => v ? nmr().plain(1 - me) : 'Friend', pname = s => (room && room.players.find(p => p.seat === s) || {}).name || 'your friend';
  // ---- the solo game's ball flight (tabletennis.js), to carry the ball forward to now; it stops at a paddle that could hit it
  function ahead(f, ms) { const a = f.view.b; if (!a) return null; const b = { x: a[0], y: a[1], z: a[2], vx: a[3], vy: a[4], vz: a[5], by: a[6], bounces: a[7], net: !!a[8] };
    const n = Math.min(150, Math.round(ms / 1000 * 720)), h = 1 / 720, P = [loc, opp], mineBy = me;   // by in seats; me = near end (+y)
    for (let i = 0; i < n; i++) { const py = b.y; b.vz -= G * h; b.x += b.vx * h; b.y += b.vy * h; b.z += b.vz * h;
      if (!b.net && (py - TL / 2) * (b.y - TL / 2) <= 0 && b.z < NET) { b.net = true; b.vy *= -.15; b.vx *= .3; b.y = TL / 2 + (py < TL / 2 ? -.5 : .5); }
      if (b.z <= 0) { const onT = b.x >= 0 && b.x <= TW && b.y >= 0 && b.y <= TL; if (!onT || b.bounces >= 1) { b.z = 0; break; } b.bounces++; b.z = 0; b.vz = Math.abs(b.vz) * .82; }
      const toMe = b.by !== mineBy, p = toMe ? loc : opp;
      if (b.bounces === 1 && (toMe ? b.vy > 0 : b.vy < 0) && b.z < 16 && Math.abs(b.y - p.y) < 2.4 && Math.abs(b.x - p.x) < PR + BR + 1) break; }
    return b; }
  // ---- drawing (the same table as tabletennis.js)
  function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
  function paddle(p, mine, alpha = 1) { const x = tx(p.x), y = ty(p.y), r = PR * sc; X.save(); X.globalAlpha = alpha; X.translate(x, y);
    X.fillStyle = 'rgba(0,0,0,.25)'; X.beginPath(); X.ellipse(r * .1, r * .25, r * 1.02, r * .95, 0, 0, 7); X.fill();
    X.fillStyle = mine ? '#cfd8da' : '#59666a'; X.fillRect(-r * .16, mine ? r * .7 : -r * 1.45, r * .32, r * .75);
    X.fillStyle = mine ? '#017785' : '#0d1517'; X.beginPath(); X.ellipse(0, 0, r, r * .9, 0, 0, 7); X.fill(); X.lineWidth = Math.max(1.5, r * .08); X.strokeStyle = mine ? '#014b54' : '#3d4548'; X.stroke();
    X.strokeStyle = 'rgba(255,255,255,.35)'; X.lineWidth = 1; X.beginPath(); X.ellipse(0, 0, r * .35, r * .3, 0, 0, 7); X.stroke(); X.restore(); }
  function pill(text, big, y) { X.font = `800 ${big ? (W < 500 ? 34 : 44) : (W < 500 ? 16 : 20)}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle';
    const mw = Math.min(W - 24, X.measureText(text).width + 40), mh = big ? (W < 500 ? 62 : 76) : (W < 500 ? 38 : 46), my = y != null ? y : ty(TL / 2) - mh - sc * 4;
    X.fillStyle = 'rgba(13,21,23,.86)'; rr(W / 2 - mw / 2, my, mw, mh, mh / 2); X.fill(); X.fillStyle = '#fff'; X.fillText(text, W / 2, my + mh / 2 + 1, mw - 24); }
  function draw() { if (!W) return; X.setTransform(dpr, 0, 0, dpr, 0, 0);
    const bg = X.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, Math.max(W, H) * .7); bg.addColorStop(0, '#3a4548'); bg.addColorStop(1, '#151c1e'); X.fillStyle = bg; X.fillRect(0, 0, W, H);
    X.fillStyle = 'rgba(255,255,255,.04)'; for (let i = -10; i < 30; i++) X.fillRect(0, ty(i * 8), W, sc * 4);
    X.fillStyle = 'rgba(0,0,0,.35)'; X.fillRect(tx(0) + 6, ty(0) + 10, TW * sc, TL * sc);
    X.fillStyle = '#017785'; X.fillRect(tx(0), ty(0), TW * sc, TL * sc);
    X.strokeStyle = '#ffffff'; X.lineWidth = Math.max(2, sc * .55); X.strokeRect(tx(0) + X.lineWidth / 2, ty(0) + X.lineWidth / 2, TW * sc - X.lineWidth, TL * sc - X.lineWidth);
    X.lineWidth = Math.max(1, sc * .25); X.beginPath(); X.moveTo(tx(TW / 2), ty(0)); X.lineTo(tx(TW / 2), ty(TL)); X.stroke();
    if (LOGO.complete && LOGO.naturalWidth) { const lw = TW * sc * .46, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.globalAlpha = .2; X.drawImage(LOGO, tx(TW / 2) - lw / 2, ty(TL * .75) - lh / 2, lw, lh); X.save(); X.translate(tx(TW / 2), ty(TL * .25)); X.rotate(Math.PI); X.drawImage(LOGO, -lw / 2, -lh / 2, lw, lh); X.restore(); X.globalAlpha = 1; }
    X.fillStyle = 'rgba(0,0,0,.3)'; X.fillRect(tx(-3), ty(TL / 2) + sc * .4, (TW + 6) * sc, sc * 1.4);
    X.fillStyle = '#0d1517'; X.fillRect(tx(-3), ty(TL / 2) - sc * .5, (TW + 6) * sc, sc * 1.1); X.fillStyle = '#ffffff'; X.fillRect(tx(-3), ty(TL / 2) - sc * .5, (TW + 6) * sc, sc * .35);
    X.fillStyle = '#3d4548'; X.fillRect(tx(-3.6), ty(TL / 2) - sc * 1.2, sc * 1.2, sc * 2.4); X.fillRect(tx(TW + 2.4), ty(TL / 2) - sc * 1.2, sc * 1.2, sc * 2.4);
    X.fillStyle = 'rgba(255,255,255,.65)'; X.font = `800 ${Math.max(9, Math.round(sc * 2.6))}px Manrope,system-ui,sans-serif`; X.textBaseline = 'middle'; X.textAlign = 'left';
    X.fillText(fname().toUpperCase(), 12, ty(YMIN) + sc * 2.2, W * .45); X.fillText('YOU', 12, ty(YMAX) - sc * 2.2); X.textAlign = 'right'; X.fillText(ROOM.toUpperCase(), W - 12, ty(YMIN) + sc * 2.2, W * .45); X.textAlign = 'center';
    const oaway = v && v.away[1 - me]; paddle(opp, false, oaway ? .45 : 1);
    if (disp.on) { const b = disp; X.fillStyle = 'rgba(0,0,0,.3)'; X.beginPath(); X.ellipse(tx(b.x), ty(b.y), BR * sc * 1.1, BR * sc * .8, 0, 0, 7); X.fill();
      const lift = b.z * sc * .55, r = BR * sc * (1 + b.z * .025); X.fillStyle = '#ffffff'; X.beginPath(); X.arc(tx(b.x), ty(b.y) - lift, r, 0, 7); X.fill(); X.strokeStyle = 'rgba(13,21,23,.35)'; X.lineWidth = 1; X.stroke(); }
    paddle(loc, true);
    if (v && room && room.status === 'playing') {
      if (v.ph === 'wait') pill(v.away[1 - me] ? `Waiting for ${fname()}…` : 'Reconnecting…', false, ty(TL / 2) - (W < 500 ? 19 : 23));
      else if (v.ph === 'cd') pill(String(Math.max(1, Math.ceil(curPt()))), true, ty(TL / 2) - (W < 500 ? 31 : 38));
      else if (msgT > 0 && msg) { X.globalAlpha = Math.min(1, msgT * 3); pill(msg); X.globalAlpha = 1; } }
    else if (msgT > 0 && msg) { X.globalAlpha = Math.min(1, msgT * 3); pill(msg); X.globalAlpha = 1; } }
  let ptAt = 0, ptV = 0; const curPt = () => Math.max(0, ptV - (performance.now() - ptAt) / 1000);
  function say(m, t = 1.1) { msg = m; msgT = t; }
  function loop(t) { raf = 0; if (dead) return; const dt = lastT ? Math.min(.05, (t - lastT) / 1000) : 1 / 60; lastT = t; msgT = Math.max(0, msgT - dt);
    const f = buf.last();
    if (f && v) { const now = L ? L.serverNow() : Date.now();
      if (!loc.set || performance.now() - loc.t > 1500) { const m = f.view.pd[me]; loc.x += (m[0] - loc.x) * Math.min(1, dt * 10); loc.y += (m[1] - loc.y) * Math.min(1, dt * 10); }
      const [a, b, k] = buf.at(now - 70); if (a) { const ma = a.view.pd[1 - me], mb = b.view.pd[1 - me], x2 = R.lerp(ma[0], mb[0], k), y2 = R.lerp(ma[1], mb[1], k); opp.x += (x2 - opp.x) * Math.min(1, dt * 30); opp.y += (y2 - opp.y) * Math.min(1, dt * 30); }
      const q = f.view.b ? (f.view.ph === 'play' ? ahead(f, Math.max(0, Math.min(200, now + LEAD - f.t))) : ahead(f, 0)) : null;
      if (!q) disp.on = false;
      else { const ex = q.x - disp.x, ey = q.y - disp.y; if (!disp.on || Math.hypot(ex, ey) > 12) { disp.x = q.x; disp.y = q.y; disp.z = q.z; } else { const kk = 1 - Math.exp(-dt / .03); disp.x += ex * kk; disp.y += ey * kk; disp.z += (q.z - disp.z) * kk; } disp.on = true; } }
    draw(); raf = requestAnimationFrame(loop); }
  // ---- your finger moves your paddle (your end only)
  const toW = e => { const r = C.getBoundingClientRect(); return [(e.clientX - r.left - ox) / sc, (e.clientY - r.top - oy) / sc]; };
  let pid = null, lastIn = 0;
  function steer(e) { let [x, y] = toW(e); x = Math.max(-XM + 2, Math.min(TW + XM - 2, x)); y = Math.max(TL + 3, Math.min(YMAX - 3, y)); const t = performance.now();
    loc.x = x; loc.y = y; loc.set = true; loc.t = t; if (L && room && room.status === 'playing') { L.input({ x: +x.toFixed(2), y: +y.toFixed(2) }); st.inputs++; lastIn = t; } }
  BOX.addEventListener('pointerdown', e => { e.preventDefault(); pid = e.pointerId; steer(e); try { BOX.setPointerCapture(e.pointerId); } catch (_) { } });
  BOX.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' ? !(e.buttons & 1) && pid !== e.pointerId : pid !== e.pointerId) return; steer(e); });
  const up = e => { if (e.pointerId === pid) pid = null; }; BOX.addEventListener('pointerup', up); BOX.addEventListener('pointercancel', up);
  BOX.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
  const hb = setInterval(() => { if (L && room && room.status === 'playing' && document.visibilityState === 'visible' && performance.now() - lastIn > 800) { L.input({ h: 1 }); lastIn = performance.now(); } }, 1000);
  $('#ttfNg').onclick = async () => { $('#ttfNg').disabled = true; const r = await client.act({ type: 'nudge' }); $('#ttfNg').disabled = false; if (r && !r.ok && r.msg) ctx.status(r.msg); };
  function onEvent(e) { if (!e || !v) return; const n = nmr(), o = n.plain(1 - me);
    if (e.k === 'point') { const lost = 1 - e.to, mine = lost === me;
      const t = mine ? { miss: 'Missed it', out: 'Out', fault: 'Fault', net: 'Into the net' }[e.why] : { miss: `${o} missed`, out: `${o} hit it out`, fault: `${o}: fault`, net: `${o} hit the net` }[e.why];
      say(e.to === me ? `Your point · ${t || ''}`.replace(/ · $/, '') : (t || `${o}’s point`), 1.3);
      ctx.status(`You ${v.sc[me]} · ${o} ${v.sc[1 - me]}. ${v.server === me ? 'Your serve.' : `${o} serves.`}`); }
    else if (e.k === 'serve') say(e.s === me ? 'Your serve' : `${o} serves`, .8);
    else if (e.k === 'net') say('Net!', .7); else if (e.k === 'go') say('Go!', .7);
    else if (e.k === 'sub') say(`Relaxtay plays for ${pname(e.s)}`, 1.8);
    else if (e.k === 'left') { if (e.s !== me) say(`Relaxtay takes ${pname(e.s)}’s paddle`, 2); }
    else if (e.k === 'back') say(e.s === me ? 'You’re back' : `${o} is back`, 1.2); }
  function hud() { if (!v || !room) return; const n = nmr(); $('#ttfS0').textContent = v.sc[me];
    $('#ttfN1').innerHTML = esc(n.plain(1 - me)) + (n.off(1 - me) || v.away[1 - me] ? '<span class="fk-off" title="not connected"></span>' : ''); $('#ttfS1').textContent = v.sc[1 - me];
    $('#ttfSv').textContent = v.server === me ? 'You' : n.plain(1 - me); }
  let lastPh = null, lastStatus = null;
  function settle() { if (!v || !room) return; hud(); K.footText($('#ttfC'), room);
    const N = $('#ttfNg'), n = nmr();
    if (room.status === 'over') { N.style.display = 'none'; if (lastStatus !== 'over') endPanel(); lastStatus = 'over'; return; }
    if (lastStatus === 'over' || $('#ttfE').innerHTML) { $('#ttfE').innerHTML = ''; $('#ttfL').style.display = ''; fitBox(); } lastStatus = room.status;
    const away = v.ph === 'wait' && v.away[1 - me], showN = away && v.wait >= 20 && v.human[1 - me];
    N.style.display = showN ? 'block' : 'none'; if (showN) N.textContent = `Let Relaxtay play for ${n.plain(1 - me)}`;
    if (v.ph !== lastPh) { const was = lastPh; lastPh = v.ph;
      if (v.ph === 'wait') ctx.status(away ? `Waiting for ${n.plain(1 - me)} to come back…` : 'Reconnecting…');
      else if (v.ph === 'cd') ctx.status('Get ready…');
      else if (was === 'cd' || was === null) ctx.status(`First to ${v.to}, win by 2. ${v.server === me ? 'Your serve.' : `${n.plain(1 - me)} serves.`} Drag your teal paddle and meet the ball after it bounces.`); } }
  function endPanel() { const res = room.result || {}, n = nmr(), w = res.winners ? res.winners[0] : null, iw = w === me, sc = res.score || v.sc;
    const text = res.why === 'left' ? `${K.leaverName(room)} left the game.` : `${iw ? 'You' : n.plain(w)} won ${Math.max(sc[0], sc[1])} to ${Math.min(sc[0], sc[1])}.${res.longest ? ` Longest rally: ${res.longest} hits.` : ''}`;
    K.endCard($('#ttfE'), room, client, res.why === 'left' ? 'Game over' : iw ? 'You win!' : `${n.plain(w)} wins!`, text);
    ctx.status((iw ? 'You win! ' : res.why === 'left' ? 'Game over. ' : `${n.plain(w)} wins. `) + 'Just for fun, no points.');
    $('#ttfL').style.display = 'none'; fitBox(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  function onFrame(f) { if (dead || !f || f.ok === false) return; const t = performance.now();
    st.frames++; st.n++; if (!st.t0) st.t0 = t; if (t - st.t0 >= 1000) { st.fps = Math.round(st.n * 1000 / (t - st.t0)); st.n = 0; st.t0 = t; } if (st.lastAt) { st.gaps.push(t - st.lastAt); if (st.gaps.length > 300) st.gaps.shift(); } st.lastAt = t;
    if (f.view && f.status !== 'waiting') { if (f.view.gid !== gid) buf.clear(); buf.push(f); }
    take(f); }
  function take(r) { room = r; if (!r.view) return; const nv = r.view, fresh = nv.gid !== gid; v = nv; me = v.me;
    if (fresh) { gid = v.gid; evN = v.ev.n; const m = v.pd[me]; loc.x = m[0]; loc.y = m[1]; loc.set = false; opp.x = v.pd[1 - me][0]; opp.y = v.pd[1 - me][1]; disp.on = false; lastStatus = null; lastPh = null; $('#ttfE').innerHTML = ''; $('#ttfL').style.display = ''; fitBox(); size(); }
    if (v.ph === 'cd') { if (Math.abs(curPt() - v.pt) > .25) { ptV = v.pt; ptAt = performance.now(); } }
    if (v.ev.n !== evN) { evN = v.ev.n; if (!fresh) onEvent(v.ev); }
    settle(); }
  function update(r) { if (!r || !r.view) { room = r; return; }
    if (!L && r.code) L = R.rtLink(r.code, onFrame, { every: 40 });
    if (r.status !== 'playing' || !v || r.view.gid !== gid || (room && room.status !== r.status)) take(r); else { room = Object.assign({}, room, { players: r.players, result: r.result, status: r.status }); settle(); } }
  LOGO.onload = () => draw(); fitBox(); size(); raf = requestAnimationFrame(loop);
  const api = { update, destroy() { dead = true; cancelAnimationFrame(raf); clearInterval(hb); L && L.close(); RO && RO.disconnect(); window.removeEventListener('resize', onRz); },
    room: () => room, view: () => v, stats: st, disp, loc, opp, link: () => L, me: () => me,
    toScreen: (x, y) => { const r = C.getBoundingClientRect(); return [r.left + tx(x), r.top + ty(y)]; } };
  stage._ttf = api; return api;
}

// Resort Soccer on 2 phones (twodev3-soccer-20261109, Tab for Ushey): real-time "Play with a friend · 2 devices".
// One phone hosts (teal), the other joins with the code (black). The server (rooms-soccer.mjs) runs the match with the solo
// game's own engine and streams 30 frames a second; each phone sends only its stick and its Pass/Shoot taps. Your own player is
// drawn straight from your finger (predicted here, gently pulled to the server's), everything else from the server's frames
// about 90 ms behind, smoothed. Each phone attacks up the screen (the guest's phone draws the field upside down).
// Loaded by soccer.js for the variant { friend: true }; the field is drawn the same way as the solo game.
const Q = new URL(import.meta.url).search;
const KIT = import('./b3kit.js' + Q), RT = import('/play-preview/rtkit.js' + Q);
const TAU = Math.PI * 2, PW = 600, PH = 900, GW = 190, GX0 = (PW - GW) / 2, GX1 = (PW + GW) / 2, RUN = 235, PR = 16, BR = 8, DELAY = 90;
const TEAM = [{ c: '#017785', gk: '#ffffff', edge: '#014b54', num: '#ffffff', gkNum: '#017785', name: 'teal' }, { c: '#0d1517', gk: '#8d999c', edge: '#0d1517', num: '#ffffff', gkNum: '#ffffff', name: 'black' }];
const LENS = [[60, '1 minute'], [120, '2 minutes']];
const esc0 = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export function mountFriend(stage, ctx) {
  let inner = null, dead = false, mo = null, OP = null;
  const OK = 'rp:soccer2:secs'; let secs = '120'; try { secs = localStorage.getItem(OK) || '120'; } catch (e) { } if (!LENS.some(l => String(l[0]) === secs)) secs = '120';
  Promise.all([KIT, RT]).then(([K, R]) => { if (dead) return;
    inner = K.shell(stage, ctx, { game: 'soccer', gameName: 'Resort Soccer', sizes: [2], roomOpts: () => ({ secs: +secs }), make: (el, c, cl) => game(el, c, cl, K, R) });
    OP = document.createElement('div'); OP.className = 'sf-optwrap'; stage.insertBefore(OP, stage.firstChild);
    const LB = stage.querySelector('.fkLobby');
    const drawOpts = () => { const show = LB && LB.style.display !== 'none' && LB.querySelector('#rmHost') && stage.querySelector('.fkGame').style.display === 'none';
      if (!show) { if (OP.innerHTML) OP.innerHTML = ''; return; } if (OP.querySelector('.sf-opts')) return;
      OP.innerHTML = `<style>.sf-opts{max-width:760px;margin:0 auto 12px;background:#fff;border:1px solid var(--line);border-radius:18px;padding:12px 16px;display:flex;align-items:center;gap:8px 12px;flex-wrap:wrap;box-shadow:0 1px 2px rgba(1,60,68,.06)}
        .sf-opts b{font-weight:800;font-size:14px;color:var(--ink2)}.sf-opts small{flex-basis:100%;color:var(--muted);font-weight:600;font-size:12.5px}
        .sf-seg{display:flex;gap:6px;flex-wrap:wrap}.sf-seg button{font:inherit;font-weight:800;font-size:14px;min-height:42px;padding:0 14px;border-radius:12px;border:1.5px solid var(--t200);background:var(--soft);color:var(--ink2);cursor:pointer}.sf-seg button.on{background:var(--brand);border-color:var(--brand);color:#fff}</style>
        <div class="sf-opts"><b>Match length</b><div class="sf-seg" role="group" aria-label="Match length">${LENS.map(l => `<button data-o="${l[0]}" class="${String(l[0]) === secs ? 'on' : ''}">${esc0(l[1])}</button>`).join('')}</div><small>The host picks. Level at the end? The next goal wins.</small></div>`;
      OP.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { secs = b.dataset.o; try { localStorage.setItem(OK, secs); } catch (e) { } OP.querySelectorAll('[data-o]').forEach(x => x.classList.toggle('on', x === b)); }); };
    mo = new MutationObserver(drawOpts); mo.observe(stage, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] }); drawOpts();
  }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; });
  return { destroy() { dead = true; mo && mo.disconnect(); inner && inner.destroy(); } };
}
function game(stage, ctx, client, K, R) {
  const { esc } = K; let room = null, v = null, me = 0, gid = null, dead = false, link = null, fb = R.frameBuffer(48), last = null, lastEv = -1, endShown = false;
  stage.innerHTML = `<style>
  .sf-wrap{display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .sf-hud{display:flex;gap:8px}.sf-hud>div{background:var(--t50);border-radius:12px;padding:6px 12px;display:flex;align-items:center;gap:8px;white-space:nowrap;min-width:0;overflow:hidden;min-height:40px;box-sizing:border-box}
  .sf-hud .sf-s{flex:1;justify-content:center}.sf-hud b{font-size:20px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.sf-hud small{font-weight:800;color:var(--ink2);font-size:13px;overflow:hidden;text-overflow:ellipsis;min-width:0}
  .sf-hud i{display:inline-block;width:12px;height:12px;border-radius:50%;flex:none;box-shadow:inset 0 0 0 1.5px rgba(13,21,23,.5)}.sf-hud .sf-t{flex:none}
  .sf-box{position:relative;width:100%;height:420px;border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#f4f6f6;touch-action:none}
  .sf-c{display:block;width:100%;height:100%;touch-action:none}
  .sf-ov{position:absolute;inset:0;display:none;align-items:center;justify-content:center;padding:18px;background:rgba(255,255,255,.4)}
  .sf-card{background:#fff;border-radius:22px;padding:20px 20px 16px;box-shadow:0 10px 40px rgba(13,21,23,.22);text-align:center;width:min(92%,400px)}
  .sf-card h3{font-family:Gilda,Georgia,serif;font-size:24px;color:var(--ink);margin:2px 0 6px;font-weight:400}.sf-card p{margin:0 0 12px;color:var(--ink2);font-size:15px;line-height:1.4}
  .sf-card .btn{width:100%}
  .sf-ctl{display:grid;grid-template-columns:1fr 1fr;gap:10px;touch-action:none}
  .sf-ctl button{min-height:72px;border:0;border-radius:18px;font:800 19px Manrope,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;gap:10px;touch-action:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;background:var(--t100);color:var(--brand-dd);box-shadow:0 3px 0 var(--t200)}
  .sf-ctl button svg{width:30px;height:30px;pointer-events:none}.sf-ctl button span{pointer-events:none}
  .sf-ctl button.on{transform:translateY(2px);box-shadow:0 1px 0 var(--t200)}
  .sf-ctl .sh{background:var(--brand);color:#fff;box-shadow:0 3px 0 var(--brand-dd)}.sf-ctl .sh.on{background:var(--brand-d);box-shadow:0 1px 0 var(--brand-dd)}
  @media (max-width:600px){.sf-ctl button{min-height:60px;font-size:17px}.sf-hud b{font-size:17px}.sf-hud>div{padding:5px 8px;gap:5px}.sf-hud small{font-size:12px}}
  </style><div id="sfE"></div><div class="sf-wrap"><div class="sf-hud"><div class="sf-s"><i id="sfIA"></i><small id="sfNA">You</small><b id="sfA">0</b><small>–</small><b id="sfB">0</b><small id="sfNB"></small><i id="sfIB"></i></div><div class="sf-t"><b id="sfT">2:00</b></div></div>
  <div class="sf-box" id="sfBox"><canvas class="sf-c" id="sfCv" aria-label="The soccer field. Drag to run, tap to pass, swipe to shoot."></canvas><div class="sf-ov" id="sfOv"></div></div>
  <div class="sf-ctl" id="sfCtl">
   <button data-k="p" aria-label="Pass"><svg viewBox="0 0 24 24"><path d="M4 16c4-7 10-9 16-8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M16 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Pass</span></button>
   <button data-k="s" class="sh" aria-label="Shoot at the goal"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 7.5l3.5 2.5-1.3 4h-4.4l-1.3-4z" fill="currentColor"/></svg><span>Shoot</span></button></div></div>${K.footHTML('sf')}`;
  const $ = s => stage.querySelector(s), BOX = $('#sfBox'), CV = $('#sfCv'), X = CV.getContext('2d'), OV = $('#sfOv'), CTL = $('#sfCtl');
  K.leaveButton($('#sfL'), client);
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo.png';
  let W = 0, H = 0, Z = 1, DPR = 1, camY = PH / 2, camX = PW / 2, OX = 0;
  function size() { const r = BOX.getBoundingClientRect(); DPR = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, r.width); H = Math.max(200, r.height); CV.width = Math.round(W * DPR); CV.height = Math.round(H * DPR); Z = Math.min(W / 660, H / (.62 * 980)); if (W < 560) Z = Math.max(Z, W / 470); OX = (W - PW * Z) / 2; }
  function fitBox() { const tab = document.querySelector('.tabbar'), tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0;
    const y0 = BOX.getBoundingClientRect().top + window.scrollY, below = CTL.getBoundingClientRect().height + 10 + 52;
    const h = Math.max(280, Math.min(980, window.innerHeight - tabH - y0 - below - 10)); BOX.style.height = Math.round(h) + 'px'; size(); }
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(BOX);
  const onRz = () => fitBox(); window.addEventListener('resize', onRz);
  // ---- input: drag = run (a stick appears under your finger), tap = pass, quick swipe = shoot (or dash with no ball)
  const stick = { mx: 0, my: 0 }; let joy = null, kN = 0, kk = null, kAt = 0, sentKey = '', lastSent = 0, kickT = 0;
  const fl = () => (me === 1 ? -1 : 1);   // the guest's screen is upside down: flip directions back to field coordinates
  const quant = (mx, my) => { const m = Math.min(1, Math.hypot(mx, my)); if (m < .1) return [0, 0]; const q = m < .45 ? .4 : m < .8 ? .7 : 1, a = Math.round(Math.atan2(my, mx) / (TAU / 32)) * (TAU / 32); return [Math.round(Math.cos(a) * q * 1000) / 1000, Math.round(Math.sin(a) * q * 1000) / 1000]; };
  function send(now) { if (!link || dead || document.hidden) return; const [qx, qy] = quant(stick.mx, stick.my), t = Date.now();
    const o = { mx: qx * fl(), my: qy * fl() }; if (kk && t - kAt < 600) { o.k = kN; o.kk = kk; } else kk = null;
    const key = o.mx + ',' + o.my + ',' + (o.k || 0); if (!now && key === sentKey && t - lastSent < 1000) return; sentKey = key; lastSent = t;
    if (now) link.now(o); else link.input(o); }
  const hb = setInterval(() => send(false), 250);
  function kick(kind) { if (!playable()) return; kN = Math.max(kN + 1, Date.now() % 1e9); kk = kind; kAt = Date.now(); kickT = performance.now(); kickFrom = curBallOwner();
    if (kind && typeof kind === 'object' && pred && curBallOwner() !== pred.i) { const d = Math.hypot(kind.x, kind.y) || 1; pred.vx = kind.x / d * fl() * fl() * RUN * 1.7; pred.vy = kind.y / d * RUN * 1.7; pred.dash = .35; }
    if (kind && typeof kind === 'object') kk = { x: Math.round(kind.x * fl()), y: Math.round(kind.y * fl()) };
    send(true); }
  const playable = () => v && room && room.status === 'playing' && !v.wait && !(v.rs > 0) && v.human[me] !== false;
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('.sf-card')) return; e.preventDefault(); if (!playable()) return; const r = BOX.getBoundingClientRect(); joy = { id: e.pointerId, x0: e.clientX - r.left, y0: e.clientY - r.top, t0: performance.now(), mx: 0 }; try { BOX.setPointerCapture(e.pointerId); } catch (_) { } });
  BOX.addEventListener('pointermove', e => { if (!joy || joy.id !== e.pointerId) return; const r = BOX.getBoundingClientRect(), dx = e.clientX - r.left - joy.x0, dy = e.clientY - r.top - joy.y0, d = Math.hypot(dx, dy); joy.mx = Math.max(joy.mx, d); joy.lx = dx; joy.ly = dy;
    if (d > 6) { const k = Math.min(1, d / 50) / d; stick.mx = dx * k; stick.my = dy * k; send(false); } });
  const endJoy = e => { if (!joy || joy.id !== e.pointerId) return; const dt = performance.now() - joy.t0, d = Math.hypot(joy.lx || 0, joy.ly || 0), j = joy; joy = null; stick.mx = stick.my = 0;
    if (e.type === 'pointerup' && playable()) { if (dt < 260 && j.mx < 14) { kick('p'); return; } else if (dt < 340 && d > 40 && d / dt > .3) { kick({ x: j.lx, y: j.ly }); return; } }
    send(true); };
  BOX.addEventListener('pointerup', endJoy); BOX.addEventListener('pointercancel', endJoy); BOX.addEventListener('lostpointercapture', endJoy);
  CTL.addEventListener('pointerdown', e => { const b = e.target.closest('button[data-k]'); if (!b) return; e.preventDefault(); if (!playable()) return; kick(b.dataset.k === 'p' ? 'p' : 's'); b.classList.add('on'); setTimeout(() => b.classList.remove('on'), 140); });
  for (const el of [CTL, BOX]) { el.addEventListener('contextmenu', e => e.preventDefault()); el.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); }
  const keys = {}; const kmove = () => { const x = (keys.ArrowRight || keys.d ? 1 : 0) - (keys.ArrowLeft || keys.a ? 1 : 0), y = (keys.ArrowDown || keys.s ? 1 : 0) - (keys.ArrowUp || keys.w ? 1 : 0); if (!joy) { const d = Math.hypot(x, y) || 1; stick.mx = x / d; stick.my = y / d; send(false); } };
  const kd = e => { if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return; if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'w', 'a', 's', 'd'].includes(e.key)) { e.preventDefault(); keys[e.key] = 1; kmove(); } else if (e.key === ' ') { e.preventDefault(); kick('s'); } else if (e.key === 'Enter' || e.key === 'p') kick('p'); };
  const ku = e => { if (keys[e.key]) { keys[e.key] = 0; kmove(); } };
  document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
  // ---- frames: interpolate the server's frames ~90 ms behind; predict your own player from your stick
  let pred = null, pOff = { x: 0, y: 0 }, bOff = { x: 0, y: 0 }, prevBall = null, kickFrom = -1, fps = { n: 0, t0: 0, rate: 0, list: [] }, lat = [], prevOwnerDrawn = -2;
  const F = p => (me === 1 ? [PW - p[0], PH - p[1], -p[2], -p[3], -p[4], -p[5], p[6]] : p);   // field -> this screen
  const curBallOwner = () => (last ? last.view.b[3] : -1);
  function onFrame(f) { if (dead) return; if (f.gone) return;
    if (!f.view) { return; } const nv = f.view;
    if (nv.gid !== gid) { gid = nv.gid; fb.clear(); pred = null; lastEv = nv.evn; endShown = false; $('#sfE').innerHTML = ''; }
    fb.push(f); last = f; v = nv; me = nv.me; if (f.players) room = Object.assign({}, room || {}, { players: f.players, status: f.status, result: f.result, seat: f.seat, code: f.code });
    const t = performance.now(); fps.n++; fps.list.push(t); while (fps.list.length && t - fps.list[0] > 3000) fps.list.shift(); fps.rate = fps.list.length / Math.min(3, Math.max(.5, (t - fps.list[0]) / 1000 || 1));
    if (kickT && nv.b[3] !== kickFrom) { lat.push(t - kickT); if (lat.length > 40) lat.shift(); kickT = 0; }
    if (kickT && t - kickT > 1500) kickT = 0;
    for (const e of nv.evs) if (e.n > lastEv) { lastEv = e.n; onEvent(e, nv); }
    hud(); overlay(); }
  function onEvent(e, nv) { const n = K.namer(room, nv), mine = e.team === me, other = n.plain(1 - me);
    if (e.e === 'goal') { flash = 1; const s = nv.score; say(mine ? `GOAL! ${s[me]} – ${s[1 - me]}` : `${other} scores. ${s[me]} – ${s[1 - me]}`, 1.8); ctx.status(`You ${s[me]}, ${other} ${s[1 - me]}`); }
    else if (e.e === 'save') say(mine ? 'Great save!' : `Saved by ${other}!`, 1);
    else if (e.e === 'parry') say(mine ? 'Pushed away!' : `${other} pushes it away!`, .9);
    else if ((e.e === 'tackle' || e.e === 'win') && mine) say('Ball won!', .7);
    else if (e.e === 'golden') { say('Level! Golden goal: next goal wins', 2.2); ctx.status('Golden goal: the next goal wins.'); } }
  // ---- drawing (the same field as soccer.js)
  let msg = '', msgT = 0, flash = 0;
  const say = (m, t = 1.4) => { msg = m; msgT = t; };
  const wx = x => (PW * Z + 80 * Z > W ? W / 2 + (x - camX) * Z : OX + x * Z), wy = y => H / 2 + (y - camY) * Z;
  const rr = (x, y, w, h, r) => { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); };
  function palm(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = 'rgba(13,21,23,.1)'; X.beginPath(); X.arc(6, 6, 34, 0, TAU); X.fill(); X.fillStyle = '#01606b'; for (let k = 0; k < 7; k++) { X.save(); X.rotate(k * TAU / 7 + .3); X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(18, -12, 38, 0); X.quadraticCurveTo(18, 10, 0, 0); X.fill(); X.restore(); } X.fillStyle = '#5b676a'; X.beginPath(); X.arc(0, 0, 6, 0, TAU); X.fill(); X.restore(); }
  function pitch() { X.fillStyle = '#f4f6f6'; X.fillRect(0, 0, W, H);
    X.strokeStyle = '#e1e6e7'; X.lineWidth = 1; const g = 40 * Z; X.beginPath(); for (let x = ((wx(0) % g) + g) % g; x < W; x += g) { X.moveTo(x, 0); X.lineTo(x, H); } for (let y = ((H / 2 - camY * Z) % g + g) % g; y < H; y += g) { X.moveTo(0, y); X.lineTo(W, y); } X.stroke();
    for (let k = -1; k < 12; k++) { const y = k * 150 + 40; palm(wx(-40), wy(y), Z * .9); palm(wx(PW + 40), wy(y + 75), Z * .9); }
    for (let i = 0; i < 12; i++) { X.fillStyle = i % 2 ? '#d9eef0' : '#cbe6e9'; X.fillRect(wx(0), wy(i * PH / 12), PW * Z, PH / 12 * Z + 1); }
    X.strokeStyle = '#ffffff'; X.lineWidth = Math.max(2, 3.5 * Z); X.strokeRect(wx(0), wy(0), PW * Z, PH * Z);
    X.beginPath(); X.moveTo(wx(0), wy(PH / 2)); X.lineTo(wx(PW), wy(PH / 2)); X.stroke(); X.beginPath(); X.arc(wx(PW / 2), wy(PH / 2), 80 * Z, 0, TAU); X.stroke();
    for (const top of [true, false]) { const y0 = top ? 0 : PH, s = top ? 1 : -1; X.strokeRect(wx(PW / 2 - 150), wy(top ? 0 : PH - 130), 300 * Z, 130 * Z); X.strokeRect(wx(PW / 2 - 75), wy(top ? 0 : PH - 50), 150 * Z, 50 * Z);
      X.beginPath(); X.arc(wx(PW / 2), wy(y0 + s * 130), 50 * Z, top ? 0 : Math.PI, top ? Math.PI : TAU); X.stroke(); X.fillStyle = '#fff'; X.beginPath(); X.arc(wx(PW / 2), wy(y0 + s * 92), 3.5 * Z, 0, TAU); X.fill(); }
    if (LOGO.complete && LOGO.naturalWidth) { const lw = 120 * Z, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.globalAlpha = .28; X.drawImage(LOGO, wx(PW / 2) - lw / 2, wy(PH / 2) - lh / 2, lw, lh); X.globalAlpha = 1; }
    // goals with nets: the top one is your friend's (their colour), the bottom one is yours
    for (const top of [true, false]) { const y = top ? wy(-30) : wy(PH), h = 30 * Z; X.fillStyle = 'rgba(255,255,255,.75)'; X.fillRect(wx(GX0), y, GW * Z, h); X.strokeStyle = '#b9c1c3'; X.lineWidth = 1; X.beginPath();
      for (let i = 1; i < 12; i++) { X.moveTo(wx(GX0 + i * GW / 12), y); X.lineTo(wx(GX0 + i * GW / 12), y + h); } for (let j = 1; j < 3; j++) { X.moveTo(wx(GX0), y + j * h / 3); X.lineTo(wx(GX1), y + j * h / 3); } X.stroke();
      X.strokeStyle = TEAM[top ? 1 - me : me].c; X.lineWidth = Math.max(3, 5 * Z); X.beginPath(); X.moveTo(wx(GX0), wy(top ? 0 : PH)); X.lineTo(wx(GX0), top ? y : y + h); X.lineTo(wx(GX1), top ? y : y + h); X.lineTo(wx(GX1), wy(top ? 0 : PH)); X.stroke(); } }
  function label(x, y, r, text, bg, fg, below) { const fs = Math.max(10, Math.round(11 * Z)); X.font = `800 ${fs}px Manrope, system-ui, sans-serif`; const tw = X.measureText(text).width + 10, ly = below ? y + r + 18 * Z : y - r - 18 * Z; X.fillStyle = bg; rr(x - tw / 2, ly - fs * .75, tw, fs * 1.5, fs * .75); X.fill(); X.fillStyle = fg; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(text, x, ly + 1); }
  function players(P, ctl, nm) { const tags = [], order = P.map((p, i) => i).sort((a, c) => (a === ctl[me]) - (c === ctl[me]));
    for (const i of order) { const p = P[i], team = i < 3 ? 0 : 1, gk = i % 3 === 0, x = wx(p.x), y = wy(p.y), r = 16 * Z, T = TEAM[team], mine = team === me, act = v.human[team] !== false && i === ctl[team];
      X.fillStyle = 'rgba(13,21,23,.16)'; X.beginPath(); X.ellipse(x + 3 * Z, y + 5 * Z, r, r * .8, 0, 0, TAU); X.fill();
      if (act) { X.strokeStyle = '#ffffff'; X.lineWidth = 4 * Z; X.beginPath(); X.arc(x, y, r + 7 * Z, 0, TAU); X.stroke(); X.strokeStyle = T.c; X.lineWidth = 2 * Z; X.beginPath(); X.arc(x, y, r + 7 * Z, 0, TAU); X.stroke();
        if (mine) { X.fillStyle = T.c; X.beginPath(); X.moveTo(x + p.dx * (r + 18 * Z), y + p.dy * (r + 18 * Z)); X.lineTo(x + p.dx * (r + 9 * Z) - p.dy * 7 * Z, y + p.dy * (r + 9 * Z) + p.dx * 7 * Z); X.lineTo(x + p.dx * (r + 9 * Z) + p.dy * 7 * Z, y + p.dy * (r + 9 * Z) - p.dx * 7 * Z); X.fill(); } }
      X.fillStyle = gk ? T.gk : T.c; X.beginPath(); X.arc(x, y, r, 0, TAU); X.fill(); X.strokeStyle = T.edge; X.lineWidth = 2 * Z; X.stroke();
      X.fillStyle = gk ? T.gkNum : T.num; X.font = `800 ${Math.round(15 * Z)}px Manrope, system-ui, sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(String([1, 7, 9][i % 3]), x, y + 1);
      if (act) tags.push([x, y, r, mine, team]); }
    for (const [x, y, r, mine, team] of tags) { const T = TEAM[team]; if (mine) label(x, y, r, 'YOU', '#ffffff', T.c); else { let t = nm.plain(team); if (t.length > 10) t = t.slice(0, 9) + '…'; label(x, y, r, t.toUpperCase(), T.c, '#ffffff', true); } } }
  function ballAt(b) { const x = wx(b[0]), y = wy(b[1]), z = b[2], r = 8 * Z; X.fillStyle = 'rgba(13,21,23,.22)'; X.beginPath(); X.ellipse(x + z * .3 * Z, y + (4 + z * .5) * Z, r, r * .7, 0, 0, TAU); X.fill();
    const by = y - z * Z; X.fillStyle = '#fff'; X.beginPath(); X.arc(x, by, r * (1 + z / 160), 0, TAU); X.fill(); X.strokeStyle = '#0d1517'; X.lineWidth = 1.4 * Z; X.stroke(); X.fillStyle = '#0d1517'; X.beginPath(); X.arc(x, by, r * .38, 0, TAU); X.fill(); }
  function scene(dt) {   // the positions to draw now
    const [a, b, k] = fb.at(link.serverNow() - DELAY); if (!a) return null; const A = a.view, B = b.view, n = A.gid === B.gid ? k : 0, Bv = n ? B : A;
    const P = A.P.map((p, i) => { const q = Bv.P[i], pa = F(p), pb = F(q); return { x: R.lerp(pa[0], pb[0], n), y: R.lerp(pa[1], pb[1], n), dx: R.lerp(pa[2], pb[2], n), dy: R.lerp(pa[3], pb[3], n) }; });
    const fa = F(A.b), fbb = F(Bv.b), jump = Math.hypot(A.b[0] - Bv.b[0], A.b[1] - Bv.b[1]) > 120;   // a kick-off: no sweep across the field
    const ball = [jump ? fbb[0] : R.lerp(fa[0], fbb[0], n), jump ? fbb[1] : R.lerp(fa[1], fbb[1], n), R.lerp(A.b[2], Bv.b[2], n)], owner = Bv.b[3];
    // your own player: from your stick, pulled softly toward where the server will have it
    const L = last.view, ci = L.ctl[me], live = L.human[me] !== false && !L.wait && !(L.rs > 0) && !(L.pause > 0) && room.status === 'playing';
    if (live && ci >= 0) { const s = F(L.P[ci]), age = Math.max(0, link.serverNow() - last.t + 60) / 1000, rx = s[0] + s[4] * age, ry = s[1] + s[5] * age;
      if (!pred || pred.i !== ci || Math.hypot(pred.x - rx, pred.y - ry) > 70) { if (pred && pred.i !== ci) { /* switched player */ } pred = { i: ci, x: rx, y: ry, vx: s[4], vy: s[5], dx: s[2], dy: s[3], dash: 0 }; }
      else { const own = L.b[3] === ci, sp = RUN * (own ? .9 : 1) * (pred.dash > 0 ? 1.7 : 1), [qx, qy] = quant(stick.mx, stick.my), m = Math.min(1, Math.hypot(qx, qy));
        if (pred.dash > 0) pred.dash -= dt;
        if (m > .08) { const ux = qx / Math.hypot(qx, qy), uy = qy / Math.hypot(qx, qy); pred.vx += (ux * sp * m - pred.vx) * Math.min(1, dt * 12); pred.vy += (uy * sp * m - pred.vy) * Math.min(1, dt * 12); pred.dx = ux; pred.dy = uy; }
        else if (pred.dash > 0) { const s2 = Math.hypot(pred.vx, pred.vy) || 1; pred.vx = pred.vx / s2 * sp; pred.vy = pred.vy / s2 * sp; }
        else { pred.vx *= Math.pow(.002, dt); pred.vy *= Math.pow(.002, dt); }
        pred.x = Math.max(PR, Math.min(PW - PR, pred.x + pred.vx * dt)); pred.y = Math.max(PR, Math.min(PH - PR, pred.y + pred.vy * dt));
        const kk2 = Math.min(1, dt * 4); pred.x += (rx - pred.x) * kk2; pred.y += (ry - pred.y) * kk2; const sv = Math.hypot(pred.vx, pred.vy); if (sv > 20) { pred.dx = pred.vx / sv; pred.dy = pred.vy / sv; } }
      P[ci] = { x: pred.x, y: pred.y, dx: pred.dx, dy: pred.dy };
      if (owner === ci && L.b[3] === ci) { ball[0] = pred.x + pred.dx * (PR + BR + 2); ball[1] = pred.y + pred.dy * (PR + BR + 2); ball[2] = 0; } }
    else pred = null;
    // smooth the hand-over when the ball leaves your feet (or arrives), instead of a jump
    const ownerDrawn = pred && owner === pred.i && L.b[3] === pred.i ? pred.i : -1;
    if (prevBall && ownerDrawn !== prevOwnerDrawn && !jump) { bOff.x = prevBall[0] - ball[0]; bOff.y = prevBall[1] - ball[1]; if (Math.hypot(bOff.x, bOff.y) > 90) bOff.x = bOff.y = 0; }
    prevOwnerDrawn = ownerDrawn; const dk = Math.pow(.0005, dt); bOff.x *= dk; bOff.y *= dk; ball[0] += bOff.x; ball[1] += bOff.y; prevBall = ball.slice();
    return { P, ball, ctl: Bv.ctl }; }
  let raf = 0, lastT = 0, Sc = null;
  function draw(t) { raf = 0; if (dead) return; const dt = Math.min(.05, lastT ? (t - lastT) / 1000 : 1 / 60); lastT = t;
    if (W && v && link) { Sc = scene(dt) || Sc; if (Sc) {
      const ty = Math.max(H / 2 / Z - 40, Math.min(PH + 40 - H / 2 / Z, Sc.ball[1])); camY += (ty - camY) * Math.min(1, dt * 4); const tx = Math.max(W / 2 / Z - 50, Math.min(PW + 50 - W / 2 / Z, Sc.ball[0])); camX += (tx - camX) * Math.min(1, dt * 4);
      X.setTransform(DPR, 0, 0, DPR, 0, 0); pitch(); players(Sc.P, Sc.ctl, K.namer(room, v)); ballAt(Sc.ball);
      if (joy) { X.strokeStyle = 'rgba(13,21,23,.25)'; X.lineWidth = 3; X.beginPath(); X.arc(joy.x0, joy.y0, 50, 0, TAU); X.stroke(); X.fillStyle = 'rgba(1,119,133,.45)'; X.beginPath(); X.arc(joy.x0 + stick.mx * 50, joy.y0 + stick.my * 50, 20, 0, TAU); X.fill(); }
      if (flash > 0) { X.fillStyle = `rgba(255,255,255,${flash * .6})`; X.fillRect(0, 0, W, H); }
      const cd = v.rs > 0 && !v.wait && room.status === 'playing' ? Math.ceil(v.rs - Math.max(0, (link.serverNow() - last.t) / 1000)) : 0;
      if (cd > 0) { X.save(); X.font = `800 ${Math.round(Math.min(110, W * .22))}px Manrope, system-ui, sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillStyle = 'rgba(13,21,23,.82)'; X.beginPath(); X.arc(W / 2, H / 2, Math.min(80, W * .16), 0, TAU); X.fill(); X.fillStyle = '#fff'; X.fillText(String(cd), W / 2, H / 2 + 4); X.restore(); if (cdLast !== cd) { cdLast = cd; } }
      else if (cdLast > 0) { cdLast = 0; if (room.status === 'playing' && !v.wait) say(v.clock >= v.secs - .5 ? 'Kick off!' : 'Play on!', 1); }
      if (msgT > 0 && msg) { X.save(); X.globalAlpha = Math.min(1, msgT * 2); X.font = `800 ${Math.round(Math.max(16, Math.min(26, W * .05)))}px Manrope, system-ui, sans-serif`; const tw = Math.min(W - 16, X.measureText(msg).width + 36), bh = 46, y = H * .16; X.fillStyle = 'rgba(13,21,23,.82)'; rr((W - tw) / 2, y, tw, bh, 23); X.fill(); X.fillStyle = '#fff'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(msg, W / 2, y + bh / 2 + 1, W - 30); X.restore(); } } }
    if (flash > 0) flash = Math.max(0, flash - dt * 2); if (msgT > 0) msgT -= dt; clockText();
    raf = requestAnimationFrame(draw); }
  let cdLast = 0;
  const fmt = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  let hk = '';
  function clockText() { if (!v || !last) return; const run = room && room.status === 'playing' && !v.wait && !(v.rs > 0) && !(v.pause > 0), c = run ? Math.max(0, v.clock - Math.max(0, (link.serverNow() - last.t) / 1000)) : v.clock, s = (v.golden ? 'Golden goal ' : '') + fmt(c); if (s !== hk) { hk = s; $('#sfT').textContent = s; } }
  function hud() { if (!v || !room) return; const n = K.namer(room, v), o = 1 - me;
    $('#sfA').textContent = v.score[me]; $('#sfB').textContent = v.score[o]; $('#sfIA').style.background = TEAM[me].c; $('#sfIB').style.background = TEAM[o].c;
    $('#sfNA').textContent = 'You'; $('#sfNB').innerHTML = esc(n.plain(o)) + (n.off(o) ? '<span class="fk-off" title="not connected"></span>' : ''); K.footText($('#sfC'), room); }
  function overlay() { if (!v || !room) return; const n = K.namer(room, v);
    if (room.status === 'playing' && v.wait) { const who = n.plain(v.wait.seat), mine = v.wait.seat === me;
      const waited = (link.serverNow() - v.wait.since) / 1000, can = !mine && waited >= 30;
      const key = 'w' + v.wait.seat + (can ? 'n' : ''); if (joy) { try { BOX.releasePointerCapture(joy.id); } catch (_) { } joy = null; stick.mx = stick.my = 0; }
      if (OV.dataset.k !== key) { OV.dataset.k = key; OV.innerHTML = `<div class="sf-card"><h3>${mine ? 'Reconnecting…' : `Waiting for ${esc(who)}…`}</h3><p>${mine ? 'Hang on, your phone is getting back in the game.' : `The match is paused until ${esc(who)}’s phone is back.`}</p>${can ? `<button class="btn line" id="sfNudge">Let Relaxtay play for ${esc(who)}</button>` : ''}</div>`; OV.style.display = 'flex';
        const nb = $('#sfNudge'); if (nb) nb.onclick = async () => { nb.disabled = true; const r = await client.act({ type: 'nudge' }); if (r && !r.ok && r.msg) ctx.status(r.msg); }; }
      if (!can && !mine) { clearTimeout(ovT); ovT = setTimeout(overlay, 1000); }
      ctx.status(mine ? 'Reconnecting…' : `Paused: waiting for ${who} to come back.`); return; }
    if (OV.dataset.k) { OV.dataset.k = ''; OV.style.display = 'none'; OV.innerHTML = ''; if (room.status === 'playing') ctx.status(statusLine()); } }
  let ovT = null;
  const statusLine = () => `You are ${TEAM[me].name} and you shoot up the field. Drag to run, tap to pass, swipe to shoot.`;
  function endPanel() { if (endShown) return; endShown = true; const res = room.result || {}, n = K.namer(room, v), sc = res.score || v.score, a = sc[me], c = sc[1 - me], w = res.winners && res.winners.length ? res.winners[0] : null, iw = w === me, other = n.plain(1 - me);
    let title, text; if (res.why === 'left') { title = 'Game over'; text = `${K.leaverName(room)} left the game.`; }
    else if (w == null) { title = 'A draw'; text = `${a}–${c} with ${other}, even after golden goal time.`; }
    else { title = iw ? 'You won the match!' : `${other} won`; text = iw ? `You ${a}, ${other} ${c}${res.why === 'golden' ? ', with a golden goal' : ''}.` : `${other} ${c}, You ${a}${res.why === 'golden' ? ', with a golden goal' : ''}.`; }
    K.endCard($('#sfE'), room, client, title, text); ctx.status((iw ? `You won ${a}–${c}! ` : w == null ? `A draw, ${a}–${c}. ` : `${other} won ${c}–${a}. `) + 'Just for fun, no points.');
    $('#sfL').style.display = 'none'; CTL.style.visibility = 'hidden'; window.scrollTo({ top: 0, behavior: 'smooth' }); }
  function update(r) { room = r; if (!r.view) return; const nv = r.view;
    if (!link) { me = nv.me; link = R.rtLink(r.code, onFrame); }
    if (nv.gid !== gid) { gid = nv.gid; fb.clear(); pred = null; lastEv = nv.evn; endShown = false; $('#sfE').innerHTML = ''; $('#sfL').style.display = ''; CTL.style.visibility = ''; v = nv; me = nv.me; fitBox(); ctx.status(statusLine()); }
    if (!v || (r.status === 'over')) v = nv;
    if (!last) { last = { view: nv, t: link.serverNow() }; fb.push({ view: nv, t: link.serverNow() - 200 }); }
    if (r.status === 'over') endPanel(); else { if (endShown) { endShown = false; $('#sfE').innerHTML = ''; } $('#sfL').style.display = ''; CTL.style.visibility = ''; }
    hud(); overlay(); }
  raf = requestAnimationFrame(draw); setTimeout(fitBox, 50);
  const onVis = () => { if (!document.hidden) { send(true); } else { joy = null; stick.mx = stick.my = 0; } }; document.addEventListener('visibilitychange', onVis);
  const api = { update, destroy() { dead = true; cancelAnimationFrame(raf); clearInterval(hb); clearTimeout(ovT); link && link.close(); RO && RO.disconnect(); window.removeEventListener('resize', onRz); document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); document.removeEventListener('visibilitychange', onVis); },
    room: () => room, view: () => v, me: () => me, stats: () => ({ fps: Math.round(fps.rate * 10) / 10, frames: fps.n, lat: lat.slice() }), pred: () => pred, scene: () => Sc,
    toScreen: (x, y) => { const r = CV.getBoundingClientRect(); const p = me === 1 ? [PW - x, PH - y] : [x, y]; return [r.left + wx(p[0]), r.top + wy(p[1])]; }, box: () => BOX.getBoundingClientRect() };
  stage._sf = api; return api;
}

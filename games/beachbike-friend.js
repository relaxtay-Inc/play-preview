// Beach Bike Sprint on 2 phones (twodev3-beachbike-20261109, Tab for Ushey): a live head-to-head race on the same boardwalk.
// The server (rooms-beachbike.mjs) runs both bikes with the solo game's physics and keeps the race clock and finish order; it streams
// the race 30 times a second. This phone sends its pedal taps and lane right away and draws your bike's lane change and pedal stroke at
// once; both bikes are drawn from the server's race, a few ms ahead-predicted so they glide. The boardwalk, riders, beach balls, sand
// castles and coolers are drawn exactly like beachbike.js; both phones get the same course (same seed).
const Q = new URL(import.meta.url).search;
const KIT = import('./b3kit.js' + Q), BK = import('./beachbike.js' + Q), RTK = import('/play-preview/rtkit.js' + Q);
export function mountFriend(stage, ctx) {
  let inner = null, dead = false;
  Promise.all([KIT, BK, RTK]).then(([K, G, RT]) => { if (dead) return; inner = K.shell(stage, ctx, { game: 'beachbike', gameName: 'Beach Bike Sprint', sizes: [2], make: (el, c, cl) => game(el, c, cl, K, G, RT) }); })
    .catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; });
  return { destroy() { dead = true; inner && inner.destroy(); } };
}
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function game(stage, ctx, client, K, G, RT) {
  const TAU = Math.PI * 2, LANES = 3, OBST = G.MODES.vs.obst, esc = K.esc, PLACE = 'Golden Sands Villa';
  let room = null, v = null, me = 0, L = null, dead = false, ended = false, gid = null, seenEv = -1, lastF = null, target = 360;
  const COL = [{ shirt: '#017785', bike: '#ffffff', num: '' }, { shirt: '#0d1517', bike: '#8d999c', num: '' }];
  const P = { d: 0, v: 0, lane: 0, x: 0, tilt: 0, stun: 0, crank: 0, me: true, k: 0 }, F = { d: 0, v: 0, lane: 2, x: 2, tilt: 0, stun: 0, crank: 1, me: false, k: 1 }, AI = [F];
  const S = { state: 'count', t: 0, cd: 3, things: [], deco: [], msg: '', msgT: 0, bad: false };
  let myLane = 0, laneSeq = 0, tapSeq = 0, taps = [], streak = 0, tapTimes = [], seeded = null;
  const stat = { rx: 0, rxN: 0, rxT: 0, lat: [], sentTap: null, sentLane: null };
  stage.innerHTML = `<style>
  .bk-wrap{display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none}
  .bk-hud{display:flex;gap:8px}.bk-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .bk-hud b{font-size:18px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.bk-hud small{font-weight:700;color:var(--muted);font-size:12px}
  .bk-box{position:relative;width:100%;height:clamp(300px,calc(100vh - 420px),980px);height:clamp(300px,calc(100svh - 420px),980px);border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#e8e5de;touch-action:none}
  .bk-c{display:block;width:100%;height:100%;touch-action:none}
  .bk-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(255,255,255,.3)}
  .bk-card{background:#fff;border-radius:22px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(13,21,23,.22);text-align:center;width:min(92%,420px)}
  .bk-card img{width:min(62%,220px);height:auto;display:block;margin:0 auto 10px}
  .bk-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:4px 0 6px}.bk-card p{margin:0 0 14px;color:var(--ink2);font-size:15px;line-height:1.4}
  .bk-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .bk-ctl{display:grid;grid-template-columns:1fr 1.6fr 1fr;gap:10px;touch-action:none}
  .bk-ctl button{min-height:84px;border:0;border-radius:18px;background:var(--t100);color:var(--brand-dd);font:800 17px Manrope,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;touch-action:none;-webkit-tap-highlight-color:transparent;box-shadow:0 3px 0 var(--t200);-webkit-user-select:none;user-select:none}
  .bk-ctl button svg{width:32px;height:32px;pointer-events:none}.bk-ctl button span{pointer-events:none}
  .bk-ctl button.on{background:var(--brand);color:#fff;box-shadow:0 1px 0 var(--brand-dd);transform:translateY(2px)}
  .bk-ctl .pd{background:#0d1517;color:#fff;box-shadow:0 3px 0 #000;font-size:21px;flex-direction:column;gap:0}.bk-ctl .pd small{font-size:12px;font-weight:700;color:#b3dde2;pointer-events:none}
  .bk-ctl .pd.on{background:var(--brand);box-shadow:0 1px 0 var(--brand-dd)}
  @media (max-width:600px){.bk-ctl button{min-height:72px;font-size:15px}.bk-ctl .pd{font-size:18px}.bk-hud b{font-size:16px}.bk-hud div{padding:5px 8px}.bk-box{height:clamp(280px,calc(100svh - 400px),900px)}}
  
  .bk-box{height:420px}.bk-nm{position:absolute;left:0;top:0;pointer-events:none}
  </style><div id="bfE"></div><div class="bk-wrap"><div class="bk-hud"><div><b id="bkD">0</b><small id="bkDl">/ 360 m</small></div><div><small>Place</small><b id="bkP">-</b></div><div><b id="bkS">0</b><small>km/h</small></div></div>
  <div class="bk-box" id="bkBox"><canvas class="bk-c" id="bkCv" aria-label="The boardwalk. Tap to pedal, swipe left or right to change lanes."></canvas>
  <div class="bk-ov" id="bkO" style="display:none"></div></div>
  <div class="bk-ctl" id="bkK"><button data-k="l" aria-label="Move left"><svg viewBox="0 0 24 24"><path d="M15 4L7 12l8 8" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Left</span></button>
  <button class="pd" data-k="p" aria-label="Pedal"><span>Pedal</span><small id="bkR">tap fast</small></button>
  <button data-k="r" aria-label="Move right"><span>Right</span><svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div></div>${K.footHTML('bb')}`;
  const $ = q => stage.querySelector(q), C = $('#bkCv'), X = C.getContext('2d'), OV = $('#bkO'), BOX = $('#bkBox'), KB = $('#bkK');
  K.leaveButton($('#bbL'), client);
  const LOGOW = new Image(); LOGOW.src = '/play-preview/img/logo-light.png';
  let W = 0, H = 0, dpr = 1, PPM = 20, walkX = 0, walkW = 0, laneW = 0;
  const nmr = () => K.namer(room, v), fname = () => room && v ? nmr().plain(1 - me) : 'Friend';
  function size() { const r = C.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, r.width); H = Math.max(200, r.height); C.width = Math.round(W * dpr); C.height = Math.round(H * dpr);
    PPM = H / 24; walkW = Math.min(W * (W > 600 ? .56 : .62), PPM * 9.5); walkX = W * .4 - walkW / 2 + (W > 600 ? 0 : W * .04); laneW = walkW / LANES; frame(); }
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(C);
  function fitBox() { const tab = document.querySelector('.tabbar'), tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0;
    const top = BOX.getBoundingClientRect().top + window.scrollY, ctlH = KB.getBoundingClientRect().height, bw = BOX.getBoundingClientRect().width;
    const h = Math.max(260, Math.min(980, bw * 1.25, window.innerHeight - tabH - top - ctlH - 70)); BOX.style.height = Math.round(h) + 'px'; }
  const onRz = () => fitBox(); window.addEventListener('resize', onRz);
  function course(seed) { const R = rng(seed), deco = [], things = []; for (let d = 4; d < target + 40; d += 5 + R() * 9) deco.push({ d, side: R() < .5 ? -1 : 1, kind: R(), s: R() });
    let next = 20; while (next < target - 10) { const n = R() < .3 * OBST ? 2 : 1, used = new Set(); while (used.size < n) used.add(Math.floor(R() * LANES)); for (const ln of used) things.push({ d: next, lane: ln, kind: Math.floor(R() * 3), hit: false }); next += (16 + R() * 14) / OBST; }
    S.deco = deco; S.things = things; }
  // ---- the solo game's drawing (boardwalk, sea, deco, obstacles, riders, progress strip, big countdown)
  const yOf = d => H - (d - P.d + 7) * PPM, laneX = l => walkX + (l + .5) * laneW;
  function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
  function draw() {
    if (!W) return; X.setTransform(dpr, 0, 0, dpr, 0, 0);
    X.fillStyle = '#e8e5de'; X.fillRect(0, 0, W, H);
    // the sea on the right with a white surf line
    const seaX = walkX + walkW + Math.max(40, W * .1); const sg = X.createLinearGradient(seaX, 0, W, 0); sg.addColorStop(0, '#7fd0d8'); sg.addColorStop(.35, '#2bb3c0'); sg.addColorStop(1, '#017785'); X.fillStyle = sg; X.fillRect(seaX, 0, W - seaX, H);
    X.strokeStyle = 'rgba(255,255,255,.9)'; X.lineWidth = 4; X.beginPath(); const off = (P.d * PPM) % 60; for (let y = -60 + off; y < H + 60; y += 6) X.lineTo(seaX + Math.sin((y - off) / 26 + S.t * 1.5) * 5, y); X.stroke();
    X.strokeStyle = 'rgba(255,255,255,.3)'; X.lineWidth = 2; for (let y = -80 + (P.d * PPM * .9) % 80; y < H; y += 80) { X.beginPath(); for (let x = seaX + 24; x < W - 6; x += 22) { X.moveTo(x, y); X.quadraticCurveTo(x + 6, y - 5, x + 12, y); } X.stroke(); }
    // boardwalk planks
    X.fillStyle = 'rgba(0,0,0,.08)'; X.fillRect(walkX + 5, 0, walkW, H); X.fillStyle = '#f4f2ee'; X.fillRect(walkX, 0, walkW, H);
    X.strokeStyle = '#d6d1c6'; X.lineWidth = 1.5; const pl = PPM * .8, po = (P.d * PPM) % pl; for (let y = -pl + po; y < H; y += pl) { X.beginPath(); X.moveTo(walkX, y); X.lineTo(walkX + walkW, y); X.stroke(); }
    X.fillStyle = '#5b676a'; X.fillRect(walkX - 4, 0, 4, H); X.fillRect(walkX + walkW, 0, 4, H);
    X.strokeStyle = 'rgba(1,119,133,.35)'; X.lineWidth = 3; X.setLineDash([PPM * .9, PPM * .9]); X.lineDashOffset = -(P.d * PPM) % (PPM * 1.8); for (let l = 1; l < LANES; l++) { X.beginPath(); X.moveTo(walkX + l * laneW, 0); X.lineTo(walkX + l * laneW, H); X.stroke(); } X.setLineDash([]);
    // start line with the logo, finish line
    { const y = yOf(0); if (y > -60 && y < H + 120) { X.fillStyle = '#0d1517'; X.fillRect(walkX, y, walkW, PPM * 1.4); if (LOGOW.complete && LOGOW.naturalWidth) { const lw = Math.min(walkW * .6, 200), lh = lw * LOGOW.naturalHeight / LOGOW.naturalWidth; X.drawImage(LOGOW, walkX + walkW / 2 - lw / 2, y + PPM * .7 - lh / 2, lw, lh); } } }
    { const y = yOf(target); if (y > -40 && y < H + 40) { const sq = laneW / 5; for (let r = 0; r < 2; r++) for (let k = 0; k < LANES * 5; k++) { X.fillStyle = (r + k) % 2 ? '#0d1517' : '#fff'; X.fillRect(walkX + k * sq, y - r * sq, sq, sq); }
      for (const sx2 of [walkX - 10, walkX + walkW + 4]) { X.fillStyle = '#0d1517'; X.fillRect(sx2, y - PPM * 2.4, 6, PPM * 2.4); } X.fillStyle = '#017785'; rr(walkX + walkW / 2 - 60, y - PPM * 3.2, 120, PPM * .9, 8); X.fill(); X.fillStyle = '#fff'; X.font = `800 ${Math.round(PPM * .5)}px Manrope, system-ui, sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('FINISH', walkX + walkW / 2, y - PPM * 2.75); } }
    // distance marks on the sand
    X.font = `800 ${Math.round(Math.max(11, PPM * .42))}px Manrope, system-ui, sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle';
    for (let m = 50; m < target; m += 50) { const y = yOf(m); if (y < -20 || y > H + 20) continue; X.fillStyle = '#fff'; rr(walkX - 58, y - 12, 46, 24, 7); X.fill(); X.fillStyle = '#0d1517'; X.fillText(m + ' m', walkX - 35, y); }
    for (const o of S.deco) { const y = yOf(o.d); if (y < -90 || y > H + 90) continue; drawDeco(o, y); }
    for (const t of S.things) { const y = yOf(t.d); if (y < -60 || y > H + 60 || t.hit) continue; drawThing(t, laneX(t.lane), y); }
    for (const b of [...AI, P].sort((a, b2) => b2.d - a.d)) { const y = yOf(b.d); if (y < -80 || y > H + 80) continue; drawRider(walkX + (b.x + .5) * laneW, y, COL[b.k], b); }
    drawStrip();
    if (S.state === 'count') big(String(Math.max(1, Math.ceil(S.cd)))); else if (S.state === 'run' && S.t < .9) big('Go!', 1 - S.t / .9);
    if (S.msgT > 0 && S.msg) { X.save(); X.globalAlpha = Math.min(1, S.msgT * 2); X.font = '800 19px Manrope, system-ui, sans-serif'; const w = X.measureText(S.msg).width + 34; X.fillStyle = S.bad ? 'rgba(13,21,23,.85)' : 'rgba(1,119,133,.92)'; rr(walkX + walkW / 2 - w / 2, 14, w, 42, 21); X.fill(); X.fillStyle = '#fff'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(S.msg, walkX + walkW / 2, 35); X.restore(); }
  }
  function drawDeco(o, y) { const left = o.side < 0, x = left ? walkX / 2 : walkX + walkW + Math.max(40, W * .1) * .5; if (!left && W - (walkX + walkW) < 40) return; X.save(); X.translate(x, y); const s = Math.min(1.5, Math.max(.7, PPM / 30)) * (.85 + o.s * .3); X.scale(s, s);
    if (!left) { X.fillStyle = 'rgba(0,0,0,.12)'; X.fillRect(-4, -14, 10, 28); X.restore(); return; }
    if (o.kind < .4) { X.fillStyle = 'rgba(0,0,0,.13)'; X.beginPath(); X.ellipse(8, 8, 26, 20, 0, 0, TAU); X.fill(); X.fillStyle = '#01606b'; for (let k = 0; k < 6; k++) { X.save(); X.rotate(k * TAU / 6 + o.s * 3); X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(14, -10, 30, 0); X.quadraticCurveTo(14, 9, 0, 0); X.fill(); X.restore(); } X.fillStyle = '#0d1517'; X.beginPath(); X.arc(0, 0, 4.5, 0, TAU); X.fill(); }
    else if (o.kind < .75) { X.fillStyle = '#fff'; rr(-11, 12, 22, 34, 4); X.fill(); X.strokeStyle = '#c9d1d2'; X.lineWidth = 1.5; X.stroke(); X.fillStyle = o.s > .5 ? '#017785' : '#0d1517'; X.beginPath(); X.arc(0, 0, 18, 0, TAU); X.fill(); X.strokeStyle = '#fff'; X.lineWidth = 2; for (let k = 0; k < 4; k++) { X.beginPath(); X.moveTo(-Math.cos(k * TAU / 8) * 18, -Math.sin(k * TAU / 8) * 18); X.lineTo(Math.cos(k * TAU / 8) * 18, Math.sin(k * TAU / 8) * 18); X.stroke(); } }
    else { X.fillStyle = '#fff'; X.fillRect(-26, -20, 52, 40); X.fillStyle = '#48555a'; X.fillRect(-22, -16, 44, 30); X.fillStyle = '#7fd0d8'; rr(-24, 22, 48, 14, 4); X.fill(); }
    X.restore(); }
  function drawThing(t, x, y) { const r = Math.min(laneW * .3, PPM * .75);
    X.fillStyle = 'rgba(0,0,0,.14)'; X.beginPath(); X.ellipse(x + 4, y + 5, r * 1.05, r * .75, 0, 0, TAU); X.fill();
    if (t.kind === 0) { for (let k = 0; k < 6; k++) { X.fillStyle = k % 2 ? '#ffffff' : '#017785'; X.beginPath(); X.moveTo(x, y); X.arc(x, y, r, k * TAU / 6 + S.t, (k + 1) * TAU / 6 + S.t); X.closePath(); X.fill(); } X.strokeStyle = '#0d1517'; X.lineWidth = 1.5; X.beginPath(); X.arc(x, y, r, 0, TAU); X.stroke(); X.fillStyle = '#fff'; X.beginPath(); X.arc(x, y, r * .22, 0, TAU); X.fill(); }
    else if (t.kind === 1) { X.fillStyle = '#b9c1c3'; rr(x - r, y - r * .5, r * 2, r * 1.1, 4); X.fill(); X.fillStyle = '#9aa4a6'; rr(x - r * .55, y - r * 1, r * 1.1, r * .7, 3); X.fill(); X.fillStyle = '#8d999c'; for (let k = -1; k <= 1; k++) X.fillRect(x + k * r * .6 - r * .14, y - r * .75, r * .28, r * .3); X.fillStyle = '#0d1517'; X.fillRect(x - 1, y - r * 1.5, 2, r * .6); X.fillStyle = '#017785'; X.beginPath(); X.moveTo(x + 1, y - r * 1.5); X.lineTo(x + r * .5, y - r * 1.35); X.lineTo(x + 1, y - r * 1.2); X.fill(); }
    else { X.fillStyle = '#0d1517'; rr(x - r * .95, y - r * .65, r * 1.9, r * 1.3, 6); X.fill(); X.fillStyle = '#fff'; rr(x - r * .95, y - r * .65, r * 1.9, r * .38, 6); X.fill(); X.fillStyle = '#017785'; X.fillRect(x - r * .3, y - r * .12, r * .6, r * .2); }
  }
  function drawRider(x, y, c, b) { const s = Math.min(laneW * .26, PPM * .8);
    X.save(); X.translate(x, y); X.rotate((b.tilt || 0) * .25); if (b.stun > 0 && Math.floor(b.stun * 10) % 2) X.globalAlpha = .45;
    X.fillStyle = 'rgba(0,0,0,.18)'; X.beginPath(); X.ellipse(4, 6, s * .55, s * 1.6, 0, 0, TAU); X.fill();
    // wheels and frame
    X.fillStyle = '#0d1517'; rr(-s * .12, -s * 1.7, s * .24, s * .9, s * .1); X.fill(); rr(-s * .12, s * .8, s * .24, s * .9, s * .1); X.fill();
    X.fillStyle = c.bike; X.strokeStyle = '#0d1517'; X.lineWidth = 1.2; rr(-s * .1, -s * 1.0, s * .2, s * 2.0, s * .1); X.fill(); X.stroke();
    X.strokeStyle = '#0d1517'; X.lineWidth = Math.max(2, s * .14); X.lineCap = 'round'; X.beginPath(); X.moveTo(-s * .62, -s * .95); X.lineTo(s * .62, -s * .95); X.stroke();
    // legs pedalling
    const cr = b.crank || 0; X.strokeStyle = '#3d4548'; X.lineWidth = Math.max(3, s * .2); X.beginPath(); X.moveTo(-s * .28, 0); X.lineTo(-s * .34, s * .15 + Math.sin(cr) * s * .32); X.moveTo(s * .28, 0); X.lineTo(s * .34, s * .15 - Math.sin(cr) * s * .32); X.stroke();
    // body + arms + head
    X.fillStyle = c.shirt; X.strokeStyle = '#0d1517'; X.lineWidth = 1.5; X.beginPath(); X.ellipse(0, -s * .1, s * .5, s * .62, 0, 0, TAU); X.fill(); X.stroke();
    X.strokeStyle = c.shirt === '#ffffff' ? '#c9d1d2' : c.shirt; X.lineWidth = Math.max(3, s * .18); X.beginPath(); X.moveTo(-s * .4, -s * .3); X.lineTo(-s * .58, -s * .9); X.moveTo(s * .4, -s * .3); X.lineTo(s * .58, -s * .9); X.stroke();
    X.fillStyle = '#ffffff'; X.beginPath(); X.arc(0, -s * .68, s * .34, 0, TAU); X.fill(); X.strokeStyle = '#0d1517'; X.lineWidth = 1.5; X.stroke(); X.fillStyle = b.me ? '#017785' : '#0d1517'; X.beginPath(); X.arc(0, -s * .68, s * .34, Math.PI * .9, Math.PI * 2.1); X.fill();
    if (c.num) { X.fillStyle = c.shirt === '#ffffff' ? '#0d1517' : '#fff'; X.font = `800 ${Math.round(s * .55)}px Manrope, system-ui, sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(c.num, 0, -s * .02); }
    X.restore();
    if (b.me) { X.fillStyle = '#017785'; X.beginPath(); X.moveTo(x, y + s * 2.25); X.lineTo(x - 8, y + s * 2.25 + 11); X.lineTo(x + 8, y + s * 2.25 + 11); X.closePath(); X.fill(); }
  }
  function drawStrip() { const x = W - 22, y0 = 16, y1 = H - 16; if (W - (walkX + walkW) < 70) return; X.fillStyle = 'rgba(255,255,255,.9)'; rr(x - 9, y0 - 6, 18, y1 - y0 + 12, 9); X.fill();
    X.fillStyle = '#0d1517'; X.fillRect(x - 6, y0, 12, 4); for (const b of [...AI, P]) { const p = Math.max(0, Math.min(1, b.d / target)), y = y1 - (y1 - y0) * p; X.fillStyle = COL[b.k].shirt; X.strokeStyle = b.me ? '#fff' : '#0d1517'; X.lineWidth = b.me ? 3 : 1.5; X.beginPath(); X.arc(x, y, b.me ? 7 : 5.5, 0, TAU); X.fill(); X.stroke(); } }
  function big(s, alpha = 1) { X.save(); X.globalAlpha = Math.max(0, Math.min(1, alpha)); X.font = `400 ${Math.round(Math.min(W, H) * .22)}px Gilda, Georgia, serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineWidth = 10; X.strokeStyle = 'rgba(13,21,23,.55)'; X.strokeText(s, W / 2, H * .38); X.fillStyle = '#fff'; X.fillText(s, W / 2, H * .38); X.restore(); }
  const say = (m, bad, t = 1.3) => { S.msg = m; S.bad = !!bad; S.msgT = t; };
  function nameTag() { const y = H - (F.d - P.d + 7) * PPM, s = Math.min(laneW * .26, PPM * .8); if (y < -60 || y > H + 60) return; const x = walkX + (F.x + .5) * laneW, txt = fname();
    X.font = '800 12px Manrope, system-ui, sans-serif'; const w = X.measureText(txt).width + 14, ty = y - s * 2.2 - 12; X.fillStyle = 'rgba(13,21,23,.82)'; rr(x - w / 2, ty - 10, w, 20, 10); X.fill(); X.fillStyle = '#fff'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(txt, x, ty); }
  function frame() { draw(); if (v && S.state !== 'over') nameTag(); }
  // ---- server frames -> what to draw
  const place = () => { if (!v) return '-'; const a = v.r[me], b = v.r[1 - me]; if (a[6] && b[6]) return a[7] <= b[7] ? 1 : 2; if (a[6]) return 1; if (b[6]) return 2; return P.d >= F.d ? 1 : 2; };
  let hudKey = '';
  function hud() { const pos = place(), k = Math.floor(P.d) + '|' + pos + '|' + Math.round(P.v * 3.6) + '|' + (streak >= 3); if (k === hudKey) return; hudKey = k;
    $('#bkD').textContent = Math.max(0, Math.min(target, Math.floor(P.d))); $('#bkDl').textContent = `/ ${target} m`; $('#bkP').textContent = pos === '-' ? '-' : pos + (pos === 1 ? 'st' : 'nd'); $('#bkS').textContent = Math.round(P.v * 3.6);
    $('#bkR').textContent = streak >= 3 ? 'in rhythm!' : 'tap fast'; }
  function onEvent(e) { const mine = e.s === me;
    if (e.k === 'bump') { if (mine) { say(['Bump! Beach ball', 'Oops! Sand castle', 'Bump! Cooler'][e.kind], true); if (navigator.vibrate) try { navigator.vibrate(50); } catch (_) { } } else if (S.msgT <= 0) say(`${fname()} hit a ${['beach ball', 'sand castle', 'cooler'][e.kind]}!`, false, 1.1); }
    else if (e.k === 'fin') { if (mine) say(place() === 1 ? 'Across the line 1st!' : 'Across the line!', false, 2.5); else say(`${fname()} crossed the line!`, true, 2); }
    else if (e.k === 'back') say(mine ? 'You’re back. Relaxtay kept your bike rolling.' : `${fname()} is back.`, false, 2); }
  function onFrame(f) {
    if (dead || !f || f.gone || !f.view) return; const nv = f.view, now = performance.now();
    stat.rxN++; if (now - stat.rxT >= 1000) { stat.rx = Math.round(stat.rxN * 1000 / (now - stat.rxT || 1)); stat.rxN = 0; stat.rxT = now; }
    if (nv.gid !== gid) { gid = nv.gid; target = nv.len; course(nv.seed); seeded = nv.seed; seenEv = nv.evn; const a = nv.r[nv.me], b = nv.r[1 - nv.me]; P.d = a[0]; P.x = a[2]; myLane = a[3]; F.d = b[0]; F.x = b[2]; S.msgT = 0; hudKey = ''; }
    for (const e of nv.ev) if (e.n > seenEv) { seenEv = e.n; onEvent(e); }
    const a = nv.r[nv.me];
    if (stat.sentTap && a[9] >= stat.sentTap.seq) { stat.lat.push(Math.round(now - stat.sentTap.at)); if (stat.lat.length > 60) stat.lat.shift(); stat.sentTap = null; }
    if (a[10] >= laneSeq && a[3] !== myLane && !(stat.sentLane && now - stat.sentLane < 400)) myLane = a[3];
    nv.hit.forEach((h, i) => { if (S.things[i]) S.things[i].hit = !!(h & (nv.me ? 2 : 1)); });
    lastF = f; v = nv; me = nv.me; room = { ...(room || {}), ...f, view: nv };
    S.state = nv.state; S.cd = nv.cd; overlay();
  }
  function step(dt) {
    S.msgT = Math.max(0, S.msgT - dt); if (!lastF || !v) return;
    const lag = Math.max(0, Math.min(.25, (L.serverNow() - lastF.t) / 1000)), run = v.state === 'run' && v.pause < 0;
    S.t = run ? v.t + lag : v.t;
    for (const [o, r] of [[P, v.r[me]], [F, v.r[1 - me]]]) {
      const tgt = r[0] + (run ? r[1] * lag : 0); o.v = r[1]; o.stun = r[4] ? .5 : 0;
      if (run) o.d += o.v * dt; o.d += (tgt - o.d) * Math.min(1, dt * 8); if (Math.abs(tgt - o.d) > 4 || !run) o.d = run ? o.d : tgt;
      const lane = o === P ? myLane : r[3], dx = lane - o.x; o.x += Math.sign(dx) * Math.min(Math.abs(dx), dt * 8); if (o !== P && Math.abs(r[2] - o.x) > 1.2) o.x = r[2];
      o.tilt += ((dx > .02 ? 1 : dx < -.02 ? -1 : 0) - o.tilt) * Math.min(1, dt * 12); o.crank += o.v * dt * 1.4; }
    if (v.state === 'run' && Date.now() / 1000 - (tapTimes[tapTimes.length - 1] || -9) > .6) streak = 0;
  }
  function overlay() { if (!v || !room) return; let h = '';
    if (room.status === 'playing' && v.pause >= 0 && v.pause !== me) h = `<div class="bk-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><h3>Waiting for ${esc(fname())}…</h3><p>The race is stopped until they’re back.</p>${v.wait >= 30 ? `<button class="bk-go" id="bbN">Let Relaxtay ride for ${esc(fname())}</button>` : ''}</div>`;
    if (h) { if (OV.innerHTML !== h) { OV.innerHTML = h; const nb = OV.querySelector('#bbN'); if (nb) nb.onclick = async () => { nb.disabled = true; const r = await client.act({ type: 'nudge' }); if (r && !r.ok && r.msg) ctx.status(r.msg); }; } OV.style.display = ''; } else OV.style.display = 'none'; }
  // ---- input: Pedal / Left / Right buttons, tap = pedal and swipe = lane on the boardwalk (like the solo game)
  const running = () => v && room && room.status === 'playing' && v.pause < 0 && (v.state === 'run' || v.state === 'count') && !v.r[me][6];
  function send() { if (L) L.now({ tp: taps.slice(-6), ln: myLane, ls: laneSeq }); }
  function pedal() { if (!running() || v.state !== 'run') return; const ct = Date.now(); tapSeq = Math.max(tapSeq + 1, ct); taps.push([tapSeq, ct]); if (taps.length > 6) taps.shift();
    const t = ct / 1000, last = tapTimes[tapTimes.length - 1]; if (last != null) { const gap = t - last, prev = tapTimes.length > 1 ? last - tapTimes[tapTimes.length - 2] : gap; streak = gap < .45 && Math.abs(gap - prev) < Math.max(.05, prev * .3) ? streak + 1 : 0; }
    tapTimes.push(t); if (tapTimes.length > 8) tapTimes.shift(); P.crank += 1.4; stat.sentTap = { seq: tapSeq, at: performance.now() }; send(); hudKey = ''; }
  function move(d) { if (!running()) return; const nl = Math.max(0, Math.min(LANES - 1, myLane + d)); if (nl === myLane) return; myLane = nl; laneSeq = Math.max(laneSeq + 1, Date.now()); stat.sentLane = performance.now(); send(); }
  KB.addEventListener('pointerdown', e => { const b = e.target.closest('button[data-k]'); if (!b) return; e.preventDefault(); b.classList.add('on'); setTimeout(() => b.classList.remove('on'), 110);
    if (b.dataset.k === 'p') pedal(); else move(b.dataset.k === 'l' ? -1 : 1); });
  KB.addEventListener('contextmenu', e => e.preventDefault());
  const sw = new Map();
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('.bk-card')) return; e.preventDefault(); sw.set(e.pointerId, { x: e.clientX, y: e.clientY, used: false }); });
  BOX.addEventListener('pointermove', e => { const s = sw.get(e.pointerId); if (!s || s.used) return; const dx = e.clientX - s.x; if (Math.abs(dx) > 26 && Math.abs(dx) > Math.abs(e.clientY - s.y)) { s.used = true; move(dx > 0 ? 1 : -1); } });
  BOX.addEventListener('pointerup', e => { const s = sw.get(e.pointerId); sw.delete(e.pointerId); if (s && !s.used) pedal(); });
  BOX.addEventListener('pointercancel', e => sw.delete(e.pointerId));
  BOX.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); KB.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
  const kd = e => { if (e.repeat) return; if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return; const k = { ArrowLeft: -1, a: -1, A: -1, ArrowRight: 1, d: 1, D: 1 }[e.key]; if (k) { e.preventDefault(); move(k); } else if (e.key === ' ' || e.key === 'ArrowUp') { e.preventDefault(); pedal(); } };
  document.addEventListener('keydown', kd);
  let raf = 0, lastT = 0;
  function loop(t) { raf = requestAnimationFrame(loop); if (dead) { cancelAnimationFrame(raf); return; } const dt = lastT ? Math.min(.05, (t - lastT) / 1000) : 0; lastT = t; step(dt); hud(); frame(); }
  const fmtT = s => { const m = Math.floor(s / 60), q = s - m * 60; return m + ':' + (q < 10 ? '0' : '') + q.toFixed(1); };
  function endPanel() { const res = room.result || {}, n = nmr(), w = res.winners ? res.winners[0] : null, iw = w === me, o = 1 - me;
    let title, text;
    if (res.why === 'left') { title = 'Race over'; text = `${K.leaverName(room)} left the race.`; }
    else { title = iw ? 'You win!' : `${n.plain(w)} wins!`; const fin = res.fin || [], dist = res.dist || [];
      const part = s => fin[s] != null ? fmtT(fin[s]) : `${dist[s]} of ${target} m`;
      text = `You ${part(me)} · ${n.plain(o)} ${part(o)}. ${(res.hits || [])[me] ? res.hits[me] + ((res.hits[me] === 1) ? ' bump' : ' bumps') : 'No bumps'} for you on the way.`; }
    K.endCard($('#bfE'), room, client, title, text); ctx.status(title + ' Just for fun, no points.'); $('#bbL').style.display = 'none'; window.scrollTo({ top: 0, behavior: 'smooth' }); }
  function update(r) {
    const first = !room; room = { ...r, view: r.view || (room && room.view) };
    if (!L && r.code) { L = RT.rtLink(r.code, onFrame); }
    if (r.view && r.view.gid !== gid) onFrame({ ...r, t: Date.now(), view: r.view });
    if (r.status === 'over') { if (!ended) { ended = true; endPanel(); } }
    else if (ended) { ended = false; $('#bfE').innerHTML = ''; $('#bbL').style.display = ''; taps = []; tapTimes = []; streak = 0; fitBox(); size(); ctx.status(`New race with ${fname()}. Pedal on Go!`); }
    K.footText($('#bbC'), r);
    if (first) { fitBox(); size(); ctx.status(`Race ${fname()}: ${target} m along the boardwalk at ${PLACE}. Tap Pedal fast and steady, swipe or use Left and Right to dodge.`); if (!raf) raf = requestAnimationFrame(loop); }
    overlay();
  }
  LOGOW.onload = () => frame();
  const api = { update, destroy() { dead = true; cancelAnimationFrame(raf); RO && RO.disconnect(); window.removeEventListener('resize', onRz); document.removeEventListener('keydown', kd); L && L.close(); },
    room: () => room, view: () => v, stat, me: () => me, P, F, S, lane: () => myLane };
  stage._bb = api; return api;
}

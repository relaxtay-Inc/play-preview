// Beach Bike Sprint: a bike race along a Relaxtay beach boardwalk against Relaxtay riders (Nov 8 2026, newracing-beachbike).
// Tap Pedal (or tap the boardwalk) to pedal: the faster and steadier you tap, the faster you go. Swipe left/right, or use the
// Left / Right buttons, to switch lanes and dodge beach balls, sand castles and coolers. Cross the finish line 1st to win.
export const MODES = {
  short: { name: 'Short sprint', len: 260, riders: [0.78, 0.83, 0.88], obst: 1.25, hits: .25 },
  long: { name: 'Long ride', len: 520, riders: [0.86, 0.9, 0.94], obst: 1, hits: .12 },
  vs: { name: 'Head to head', len: 360, riders: [1.06], obst: .9, hits: .06 },
};
export const PHYS = { kick: 1.55, drag: .5, vmax: 15, base: 8.2, rhythm: 1.25 };
const TAU = Math.PI * 2;
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function mount(stage, ctx) {
  if (ctx.variant && ctx.variant.friend) { let F = null, dead = false; import('./beachbike-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev3-beachbike: Play on 2 devices (beachbike-friend.js)
  const V = ctx.variant || {}, M = { ...(MODES[V.mode || 'short'] || MODES.short) }, LANES = 3, target = V.len || M.len, R = rng((Date.now() & 0xffff) ^ 0xb1ce);
  const PLACE = V.place || 'Golden Sands Villa';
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
  </style><div class="bk-wrap"><div class="bk-hud"><div><b id="bkD">0</b><small>/ ${target} m</small></div><div><small>Place</small><b id="bkP">-</b></div><div><b id="bkS">0</b><small>km/h</small></div></div>
  <div class="bk-box" id="bkBox"><canvas class="bk-c" id="bkC" aria-label="The boardwalk. Tap to pedal, swipe left or right to change lanes."></canvas>
  <div class="bk-ov" id="bkO"><div class="bk-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><h3>${M.name}</h3><p>${target} m along the boardwalk at ${PLACE}, against ${M.riders.length > 1 ? 'Relaxtay 1, 2 and 3' : 'Relaxtay'}. Tap Pedal fast and steady to go faster. Swipe or use Left and Right to dodge. Cross the line 1st to win.</p><button class="bk-go" id="bkGo">Start</button></div></div></div>
  <div class="bk-ctl" id="bkK"><button data-k="l" aria-label="Move left"><svg viewBox="0 0 24 24"><path d="M15 4L7 12l8 8" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Left</span></button>
  <button class="pd" data-k="p" aria-label="Pedal"><span>Pedal</span><small id="bkR">tap fast</small></button>
  <button data-k="r" aria-label="Move right"><span>Right</span><svg viewBox="0 0 24 24"><path d="M9 4l8 8-8 8" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div></div>`;
  const C = stage.querySelector('#bkC'), X = C.getContext('2d'), OV = stage.querySelector('#bkO'), BOX = stage.querySelector('#bkBox'), PD = stage.querySelector('.bk-ctl .pd');
  const LOGOW = new Image(); LOGOW.src = '/play-preview/img/logo-light.png';
  let W = 0, H = 0, dpr = 1, PPM = 20, walkX = 0, walkW = 0, laneW = 0;
  function size() { const r = C.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, r.width); H = Math.max(200, r.height); C.width = Math.round(W * dpr); C.height = Math.round(H * dpr);
    PPM = H / 24; walkW = Math.min(W * (W > 600 ? .56 : .62), PPM * 9.5); walkX = W * .4 - walkW / 2 + (W > 600 ? 0 : W * .04); laneW = walkW / LANES; draw(); }
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(C);
  function fitBox(scrollNow) { const top = document.querySelector('.top'), tab = document.querySelector('.tabbar'), topH = top ? top.getBoundingClientRect().height : 0,
      tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, wrap = BOX.parentElement, hudH = wrap.firstElementChild.getBoundingClientRect().height,
      ctlH = wrap.lastElementChild.getBoundingClientRect().height, vh = window.innerHeight, STE = document.getElementById('status'), stOff = STE ? Math.max(0, Math.min(80, wrap.getBoundingClientRect().top - STE.getBoundingClientRect().top)) : 0, fixed = stOff + hudH + ctlH + 20 + 14;
    const avail = vh - topH - tabH - fixed, natural = vh - Math.max(tabH, __rpSafeB()) - (wrap.getBoundingClientRect().top + window.scrollY) - fixed + stOff, cap = Math.min(980, BOX.getBoundingClientRect().width * 1.25);
    const h = Math.max(240, Math.min(cap, natural)); BOX.style.height = Math.round(h) + 'px';
    if (scrollNow) { const wt = wrap.getBoundingClientRect().top; if (wt + fixed + h > vh - tabH + 2 || wt - stOff < topH) window.scrollTo({ top: Math.max(0, window.scrollY + wt - stOff - topH - 6), behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' }); } }
  // ---- state (metres along the boardwalk)
  const COL = [{ shirt: '#017785', bike: '#ffffff', num: '' }, { shirt: '#0d1517', bike: '#8d999c', num: '1' }, { shirt: '#8d999c', bike: '#0d1517', num: '2' }, { shirt: '#ffffff', bike: '#0d1517', num: '3' }];
  const P = { d: 0, v: 0, lane: 1, x: 1, tilt: 0, stun: 0, crank: 0, taps: [], streak: 0, hits: 0, done: false, finT: 0, me: true, k: 0 };
  const AI = M.riders.map((sk, i) => ({ k: M.riders.length === 1 ? 1 : i + 1, d: 0, v: 0, lane: M.riders.length === 1 ? 0 : [0, 2, 0][i], x: 0, sk, stun: 0, crank: R() * TAU, done: false, finT: 0, ph: R() * TAU, think: 0 }));
  AI.forEach(b => { b.x = b.lane; if (M.riders.length > 1) b.d = [1.6, 1.6, -1.8][b.k - 1]; else b.d = 0; });
  if (M.riders.length > 1) P.d = -1.8;
  const S = { state: 'ready', t: 0, cd: 0, things: [], deco: [], next: 20, msg: '', msgT: 0, bad: false };
  for (let d = 4; d < target + 40; d += 5 + R() * 9) S.deco.push({ d, side: R() < .5 ? -1 : 1, kind: R(), s: R() });
  // obstacles: rows of 1-2 things, never all three lanes, spaced so there is always time to switch
  while (S.next < target - 10) { const n = R() < .3 * M.obst ? 2 : 1, used = new Set(); while (used.size < n) used.add(Math.floor(R() * LANES)); for (const ln of used) S.things.push({ d: S.next, lane: ln, kind: Math.floor(R() * 3), hit: false });
    S.next += (16 + R() * 14) / M.obst; }
  // ---- drawing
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
  const say = (m, bad) => { S.msg = m; S.bad = !!bad; S.msgT = 1.3; };
  // ---- simulation
  const standing = () => 1 + AI.filter(b => b.done ? !P.done || b.finT < P.finT : b.d > P.d).length;
  let hudKey = '';
  function hud() { const pos = S.state === 'ready' ? '-' : standing(), k = Math.floor(P.d) + '|' + pos + '|' + Math.round(P.v * 3.6) + '|' + (P.streak >= 3); if (k === hudKey) return; hudKey = k;
    stage.querySelector('#bkD').textContent = Math.max(0, Math.min(target, Math.floor(P.d))); stage.querySelector('#bkP').textContent = pos === '-' ? '-' : pos + (['th', 'st', 'nd', 'rd'][pos] || 'th'); stage.querySelector('#bkS').textContent = Math.round(P.v * 3.6);
    stage.querySelector('#bkR').textContent = P.streak >= 3 ? 'in rhythm!' : 'tap fast'; }
  function pedal() { if (S.state === 'ready') { start(); return; } if (S.state !== 'run') return; const now = S.t;
    const last = P.taps[P.taps.length - 1]; if (last != null) { const gap = now - last, prev = P.taps.length > 1 ? last - P.taps[P.taps.length - 2] : gap; P.streak = gap < .45 && Math.abs(gap - prev) < Math.max(.05, prev * .3) ? P.streak + 1 : 0; }
    P.taps.push(now); if (P.taps.length > 8) P.taps.shift(); if (P.stun > 0) return;
    const k = PHYS.kick * (P.streak >= 3 ? PHYS.rhythm : 1); P.v += k * Math.max(0, 1 - P.v / PHYS.vmax); P.crank += 1.4; }
  function update(dt) {
    if (S.state === 'count') { S.cd -= dt; if (S.cd <= 0) { S.state = 'run'; S.t = 0; ctx.status(`Tap Pedal fast! ${target} m to the finish.`); } return; }
    if (S.state !== 'run') return;
    S.t += dt; S.msgT = Math.max(0, S.msgT - dt);
    if (S.t - (P.taps[P.taps.length - 1] ?? -9) > .6) P.streak = 0;
    P.v = Math.max(0, P.v - PHYS.drag * P.v * dt - (P.stun > 0 ? 6 * dt : 0)); P.stun = Math.max(0, P.stun - dt);
    // can't ride through the rider in front of you in the same lane
    for (const b of AI) if (Math.abs(b.x - P.x) < .6 && b.d > P.d && b.d - P.d < 1.9) { P.v = Math.min(P.v, b.v * .97); if (b.d - P.d < 1.4) P.d = b.d - 1.4; }
    P.d += P.v * dt; P.crank += P.v * dt * 1.4;
    const dx = P.lane - P.x; P.x += Math.sign(dx) * Math.min(Math.abs(dx), dt * 8); P.tilt += ((dx > .02 ? 1 : dx < -.02 ? -1 : 0) - P.tilt) * Math.min(1, dt * 12);
    for (const t of S.things) { if (t.hit) continue; const dd = t.d - P.d; if (dd < 1.1 && dd > -.6 && Math.abs(t.lane - P.x) < .5) { t.hit = true; P.hits++; P.stun = .7; P.v *= .45; say(['Bump! Beach ball', 'Oops! Sand castle', 'Bump! Cooler'][t.kind], true); if (navigator.vibrate) try { navigator.vibrate(50); } catch (_) { } } }
    if (P.d >= target && !P.done) { P.done = true; P.finT = S.t; }
    // Relaxtay riders: pedal at their own steady pace, look ahead and switch lanes around things
    for (const b of AI) { if (b.done) { b.v *= Math.pow(.4, dt); b.d += b.v * dt; continue; }
      const gap = b.d - P.d, band = gap > 30 ? .95 : gap < -30 ? 1.05 : 1, want = PHYS.base * b.sk * band * (1 + .04 * Math.sin(S.t * 1.3 + b.ph));
      if (b.stun > 0) { b.stun -= dt; b.v = Math.max(0, b.v - 6 * dt); } else b.v += Math.max(-4 * dt, Math.min(3.2 * dt, want - b.v));
      b.think -= dt; if (b.think <= 0) { b.think = .25; const ahead = S.things.filter(t => !t.hit && t.d > b.d && t.d - b.d < 9);
        if (ahead.some(t => t.lane === b.lane)) { const free = [0, 1, 2].filter(l => Math.abs(l - b.lane) === 1 && !ahead.some(t => t.lane === l && t.d - b.d < 6)); if (free.length && R() > M.hits) b.lane = free[Math.floor(R() * free.length)]; } }
      const ddx = b.lane - b.x; b.x += Math.sign(ddx) * Math.min(Math.abs(ddx), dt * 6); b.tilt = Math.sign(ddx) * Math.min(1, Math.abs(ddx) * 3);
      for (const t of S.things) if (!t.hit && Math.abs(t.d - b.d) < .5 && Math.abs(t.lane - b.x) < .4) { t.hit = true; b.stun = .7; b.v *= .5; }
      b.d += b.v * dt; b.crank += b.v * dt * 1.4; if (b.d >= target) { b.done = true; b.finT = S.t; } }
    if (P.done) return end(standing() === 1);
    if (AI.some(b => b.done)) return end(false);
  }
  let raf = 0, lastT = 0, done = false, destroyed = false, paused = false; const fps = { n: 0, t: 0, frames: 0, slow: 0, worst: 0, last: 0 };
  function loop(t) { raf = 0; if (done || paused) return; const dtr = lastT ? (t - lastT) / 1000 : 1 / 60; lastT = t; const dt = Math.min(1 / 30, dtr);
    fps.frames++; if (fps.last) { const g = t - fps.last; fps.worst = Math.max(fps.worst, g); if (g > 25) fps.slow++; } fps.last = t; fps.n++; fps.t += dtr; if (fps.t >= 1) { API.fps = Math.round(fps.n / fps.t); fps.n = 0; fps.t = 0; }
    if (!API.sim) update(S.state === 'count' ? dtr : dt); hud(); draw(); if (!done) raf = requestAnimationFrame(loop); }
  function card(title, text, btn) { OV.innerHTML = `<div class="bk-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><h3>${title}</h3><p>${text}</p>${btn ? `<button class="bk-go" id="bkRes">${btn}</button>` : ''}</div>`; OV.style.display = ''; }
  const fmtT = s => { const m = Math.floor(s / 60), q = s - m * 60; return m + ':' + (q < 10 ? '0' : '') + q.toFixed(1); };
  function end(won) {
    if (S.state === 'over') return; S.state = 'over'; hud(); draw(); done = true;
    const who = M.riders.length > 1 ? 'Relaxtay 1, 2 and 3' : 'Relaxtay';
    if (won) { const t1 = `1st across the line in ${fmtT(P.finT)}!`; card('You won!', `${t1}<br>${P.hits ? P.hits + (P.hits === 1 ? ' bump' : ' bumps') : 'No bumps'} on the way.`); ctx.status(t1);
      setTimeout(() => !destroyed && ctx.win({ text: `You beat ${who} on the ${target} m boardwalk sprint in ${fmtT(P.finT)}!`, score: Math.max(1, Math.round(target * 100 / Math.max(5, P.finT))) }), 1200); }
    else { const first = AI.filter(b => b.done).sort((a, b) => a.finT - b.finT)[0], name = M.riders.length > 1 ? 'Relaxtay ' + first.k : 'Relaxtay', m = Math.floor(Math.min(P.d, target)), t1 = `${name} crossed the line first. You were at ${m} of ${target} m.`;
      card('So close!', t1); ctx.status(t1); setTimeout(() => !destroyed && ctx.lose({ title: 'Relaxtay won', text: `${t1} Tap in a steady quick beat to stay "in rhythm" for extra speed, and switch lanes early.` }), 1200); }
  }
  function start() { if (S.state !== 'ready') return; fitBox(true); OV.style.display = 'none'; S.state = 'count'; S.cd = 3; lastT = 0; ctx.status('Get ready…'); raf = raf || requestAnimationFrame(loop); }
  function move(d) { if (S.state !== 'run' && S.state !== 'count') return; P.lane = Math.max(0, Math.min(LANES - 1, P.lane + d)); }
  stage.querySelector('#bkGo').addEventListener('click', start);
  const K = stage.querySelector('#bkK');
  K.addEventListener('pointerdown', e => { const b = e.target.closest('button[data-k]'); if (!b) return; e.preventDefault(); b.classList.add('on'); setTimeout(() => b.classList.remove('on'), 110);
    if (b.dataset.k === 'p') pedal(); else if (S.state === 'ready') start(); else move(b.dataset.k === 'l' ? -1 : 1); });
  K.addEventListener('contextmenu', e => e.preventDefault());
  // on the boardwalk: a tap pedals, a swipe left / right changes lane (each finger on its own)
  const sw = new Map();
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('.bk-card')) return; e.preventDefault(); sw.set(e.pointerId, { x: e.clientX, y: e.clientY, used: false }); });
  BOX.addEventListener('pointermove', e => { const s = sw.get(e.pointerId); if (!s || s.used) return; const dx = e.clientX - s.x; if (Math.abs(dx) > 26 && Math.abs(dx) > Math.abs(e.clientY - s.y)) { s.used = true; move(dx > 0 ? 1 : -1); } });
  BOX.addEventListener('pointerup', e => { const s = sw.get(e.pointerId); sw.delete(e.pointerId); if (s && !s.used) pedal(); });
  BOX.addEventListener('pointercancel', e => sw.delete(e.pointerId));
  BOX.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); K.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
  const kd = e => { if (e.repeat) return; const k = { ArrowLeft: -1, a: -1, A: -1, ArrowRight: 1, d: 1, D: 1 }[e.key]; if (k) { e.preventDefault(); move(k); } else if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'Enter') { e.preventDefault(); pedal(); } };
  document.addEventListener('keydown', kd);
  const vis = () => { if (document.hidden && (S.state === 'run' || S.state === 'count')) { paused = true; card('Paused', 'Ready when you are.', 'Keep riding'); OV.querySelector('#bkRes').addEventListener('click', () => { paused = false; OV.style.display = 'none'; lastT = 0; raf = raf || requestAnimationFrame(loop); }); } };
  document.addEventListener('visibilitychange', vis);
  ctx.status(`${target} m along the boardwalk against ${M.riders.length > 1 ? 'Relaxtay 1, 2 and 3' : 'Relaxtay'}. Tap Start.`);
  const API = { S, P, AI, M, target, LANES, start, pedal, move, update, standing, fps: 0, fpsStats: fps, sim: false };
  stage._beachbike = API;
  LOGOW.onload = draw; fitBox(false); size(); const onRz = () => fitBox(false); window.addEventListener('resize', onRz);
  return { destroy() { destroyed = true; done = true; cancelAnimationFrame(raf); if (RO) RO.disconnect(); document.removeEventListener('keydown', kd); document.removeEventListener('visibilitychange', vis); window.removeEventListener('resize', onRz); } };
}

function __rpSafeB() { /* fitscreen-20261108 */ try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }

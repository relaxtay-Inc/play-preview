// Lake Fishing on 2 phones (twodev3-fishing-20261109, Tab for Ushey): both phones fish the same lake, live. The server
// (rooms-fishing.mjs) runs the fish, bites and line tension with the solo game's own rules and streams the lake 30 times a second;
// this phone sends taps (cast here, reel in, Reel held). You always fish from the dock; your friend fishes from the boat across the
// lake (the server's lake is mirrored on the boat phone). The lake, fish, dock and boat are drawn exactly like fishing.js.
const Q = new URL(import.meta.url).search;
const KIT = import('./b3kit.js' + Q), FI = import('./fishing.js' + Q), RTK = import('/play-preview/rtkit.js' + Q);
export function mountFriend(stage, ctx) {
  let inner = null, dead = false;
  Promise.all([KIT, FI, RTK]).then(([K, F, RT]) => { if (dead) return; inner = K.shell(stage, ctx, { game: 'fishing', gameName: 'Lake Fishing', sizes: [2], make: (el, c, cl) => game(el, c, cl, K, F, RT) }); })
    .catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; });
  return { destroy() { dead = true; inner && inner.destroy(); } };
}
function game(stage, ctx, client, K, F, RT) {
  const { SPECIES } = F, D = F.DIFF.medium, TAU = Math.PI * 2, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), esc = K.esc;
  const SURF = 0.3, BOT = 0.97, TIP = { x: 0.2, y: 0.17 }, SHORE = { x: 0.25, d: 0.02 };
  let room = null, v = null, me = 0, gid = null, L = null, code = null, dead = false, seenEv = -1, LAKE = 'Lake Luxe Equine', ended = false;
  const buf = RT.frameBuffer(30), wig = new Map(), pops = [], splash = [], prevFly = [0, 0];
  let msg = '', msgT = 0, rel = null, tAnim = 0, lastAct = null, seq = 0, holdIds = new Set(), holding = false;
  const stat = { rx: 0, rxN: 0, rxT: 0, lat: [], sent: null };
  stage.innerHTML = `<style>
  .fi-wrap{display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none}
  .fi-hud{display:flex;gap:8px}.fi-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .fi-hud b{font-size:18px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.fi-hud small{font-weight:700;color:var(--muted);font-size:12px}
  .fi-hud .ai b{color:#0d1517}
  .fi-box{position:relative;width:100%;height:clamp(300px,calc(100svh - 420px),980px);border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#1f8f9b;touch-action:none}
  .fi-c{display:block;width:100%;height:100%;touch-action:none}
  .fi-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(1,40,45,.28)}
  .fi-card{background:#014b54;color:#fff;border-radius:22px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(13,21,23,.3);text-align:center;width:min(92%,430px)}
  .fi-card img{width:min(56%,200px);height:auto;display:block;margin:0 auto 12px}
  .fi-card h3{font-family:Gilda,Georgia,serif;font-weight:400;font-size:27px;margin:2px 0 8px;color:#fff}.fi-card p{margin:0 0 16px;color:#d9eef0;font-size:15px;line-height:1.45}
  .fi-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:#fff;color:#014b54;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .fi-go:active{background:#d9eef0}
  .fi-ctl{display:grid;grid-template-columns:1fr;gap:8px;touch-action:none}
  .fi-reel{position:relative;min-height:80px;border:0;border-radius:18px;background:var(--brand);color:#fff;font:800 20px Manrope,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;gap:10px;touch-action:none;-webkit-tap-highlight-color:transparent;box-shadow:0 4px 0 var(--brand-dd);-webkit-user-select:none;user-select:none}
  .fi-reel svg{width:34px;height:34px;pointer-events:none}.fi-reel span{pointer-events:none}
  .fi-reel.on{background:var(--brand-dd);transform:translateY(3px);box-shadow:0 1px 0 #013a41}
  .fi-reel.wait{background:#e9eded;color:#5b676a;box-shadow:0 4px 0 #c9d1d2}
  .fi-reel.bite{background:#0d1517;color:#fff;box-shadow:0 4px 0 #000;animation:fiP .35s ease-in-out infinite alternate}
  @keyframes fiP{from{transform:scale(1)}to{transform:scale(1.025)}}
  @media (max-width:600px){.fi-reel{min-height:70px;font-size:18px}.fi-hud b{font-size:16px}.fi-hud div{padding:5px 8px}}
  
  .fp-hud .fr b{color:#0d1517}.fp-hud div.lead{box-shadow:inset 0 0 0 2px var(--brand,#017785);background:#fff}
  .fi-card .big{font:800 64px Manrope,system-ui,sans-serif;color:#fff;margin:4px 0 6px;line-height:1}
  </style><div id="fpE"></div><div class="fi-wrap"><div class="fi-hud fp-hud"><div><small>Time</small><b id="fpT">2:00</b></div><div id="fpYb"><small>You</small><b id="fpY">0</b></div><div class="fr" id="fpAb"><small id="fpAn">Friend</small><b id="fpA">0</b></div></div>
  <div class="fi-box" id="fpBox"><canvas class="fi-c" id="fpCv" aria-label="The lake. Tap the water to cast there."></canvas><div class="fi-ov" id="fpO" style="display:none"></div></div>
  <div class="fi-ctl"><button class="fi-reel wait" id="fpR" aria-label="Reel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M12 4v3M20 12h-3"/></svg><span id="fpRl">Tap the water to cast</span></button></div></div>${K.footHTML('fp')}`;
  const $ = q => stage.querySelector(q), C = $('#fpCv'), X = C.getContext('2d'), BOX = $('#fpBox'), OV = $('#fpO'), RB = $('#fpR'), RL = $('#fpRl');
  K.leaveButton($('#fpL'), client);
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo.png';
  let W = 0, H = 0, dpr = 1;
  const wy = d => (SURF + d * (BOT - SURF)) * H, wx = x => x * W, mx = x => me === 1 ? 1 - x : x, mdir = d => me === 1 ? -d : d;
  const nmr = () => K.namer(room, v), fname = () => room && v ? nmr().plain(1 - me) : 'Friend';
  function fmt(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  function say(m, t = 1.6) { msg = m; msgT = t; }
  function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
  function fishShape(f, x, y, sc) {
    const s = f.s, L = s.len * W * sc, h = L * .42, dir = f.dir, wag = Math.sin(f.wig) * (f.st === 'hooked' ? .5 : .25);
    X.save(); X.translate(x, y); X.scale(dir, 1);
    if (s.glow) { X.shadowColor = 'rgba(217,238,240,.9)'; X.shadowBlur = 10; }
    X.fillStyle = s.fin; X.beginPath(); X.moveTo(-L * .42, 0); X.lineTo(-L * .7, -h * .7 + wag * h); X.lineTo(-L * .62, wag * h * .3); X.lineTo(-L * .7, h * .7 + wag * h); X.closePath(); X.fill();
    X.beginPath(); X.moveTo(-L * .05, -h * .45); X.quadraticCurveTo(L * .05, -h * 1.05, L * .2, -h * .42); X.fill();
    X.fillStyle = s.body; X.beginPath(); X.ellipse(0, 0, L * .5, h * .5, 0, 0, TAU); X.fill(); X.shadowBlur = 0;
    if (s.belly) { X.fillStyle = s.belly; X.beginPath(); X.ellipse(L * .02, h * .2, L * .36, h * .2, 0, 0, TAU); X.fill(); }
    if (s.stripe) { X.strokeStyle = s.stripe; X.lineWidth = Math.max(1.5, L * .045); for (let k = -1; k <= 1; k++) { X.beginPath(); X.moveTo(k * L * .14, -h * .42); X.lineTo(k * L * .14 - L * .03, h * .38); X.stroke(); } }
    if (s.spot) { X.fillStyle = s.spot; for (let k = 0; k < 5; k++) { X.beginPath(); X.arc(-L * .25 + k * L * .1, -h * .12 + (k % 2) * h * .14, Math.max(1.2, L * .022), 0, TAU); X.fill(); } }
    X.strokeStyle = 'rgba(13,21,23,.55)'; X.lineWidth = 1.2; X.beginPath(); X.ellipse(0, 0, L * .5, h * .5, 0, 0, TAU); X.stroke();
    X.fillStyle = '#fff'; X.beginPath(); X.arc(L * .3, -h * .1, Math.max(2, L * .06), 0, TAU); X.fill(); X.fillStyle = '#0d1517'; X.beginPath(); X.arc(L * .32, -h * .1, Math.max(1.2, L * .032), 0, TAU); X.fill();
    if (s.whisk) { X.strokeStyle = '#0d1517'; X.lineWidth = 1.4; X.beginPath(); X.moveTo(L * .46, h * .05); X.quadraticCurveTo(L * .62, h * .2, L * .66, h * .45); X.moveTo(L * .46, h * .05); X.quadraticCurveTo(L * .66, 0, L * .74, h * .18); X.stroke(); }
    X.strokeStyle = 'rgba(13,21,23,.6)'; X.lineWidth = 1.3; X.beginPath(); X.arc(L * .44, h * .1, L * .05, .2, 1.5); X.stroke();
    X.restore(); }
  function person(x, y, s, shirt, cap) { X.save(); X.translate(x, y); X.fillStyle = shirt; rr(-s * .32, -s * 1.15, s * .64, s * .8, s * .2); X.fill(); X.fillStyle = '#f0e2d6'; X.beginPath(); X.arc(0, -s * 1.42, s * .27, 0, TAU); X.fill(); X.fillStyle = cap; X.beginPath(); X.ellipse(0, -s * 1.58, s * .3, s * .13, 0, Math.PI, TAU); X.fill(); X.fillRect(0, -s * 1.6, s * .42, s * .07); X.fillStyle = '#3d4548'; X.fillRect(-s * .28, -s * .38, s * .22, s * .38); X.fillRect(s * .06, -s * .38, s * .22, s * .38); X.restore(); }
  function bobber(x, y, s, hot) { X.fillStyle = hot ? '#0d1517' : '#ffffff'; X.beginPath(); X.arc(x, y, 6 * s, Math.PI, TAU); X.fill(); X.fillStyle = '#017785'; X.beginPath(); X.arc(x, y, 6 * s, 0, Math.PI); X.fill(); X.strokeStyle = '#0d1517'; X.lineWidth = 1.2; X.beginPath(); X.arc(x, y, 6 * s, 0, TAU); X.stroke(); X.beginPath(); X.moveTo(x, y - 6 * s); X.lineTo(x, y - 11 * s); X.stroke(); }
  // ---- the frame to draw: two server frames ~80 ms behind, blended
  function scene() {
    const [a, b, k] = buf.at(L ? L.serverNow() - 80 : 0); if (!b || !b.view) return null; const va = a.view, vb = b.view;
    const fa = new Map(); if (va.gid === vb.gid) for (const f of va.f) fa.set(f[0], f);
    const fish = vb.f.map(f => { const o = fa.get(f[0]); const x = o ? o[2] + (f[2] - o[2]) * k : f[2], d = o ? o[3] + (f[3] - o[3]) * k : f[3];
      return { id: f[0], sp: f[1], s: SPECIES[f[1]], x: mx(x), d, dir: mdir(f[4]), st: ['swim', 'go', 'nib', 'hooked'][f[5]], own: f[6], wig: wig.get(f[0]) || 0 }; });
    const an = vb.a.map((p, i) => { const q = va.gid === vb.gid ? va.a[i] : p; const l = p.l && q.l ? p.l.map((z, j) => q.l[j] + (z - q.l[j]) * k) : p.l;
      return { ph: p.ph, l: l ? { x: mx(l[0]), d: l[1], fly: l[2], sink: l[3] } : null, ten: q.ten + (p.ten - q.ten) * k, dist: p.dist, hk: p.hk, run: p.run, hold: p.hold }; });
    return { fish, an, v: vb };
  }
  function lineOf(A, tip, bend, sy, fish, mine) {
    const Lr = A.l; if (!Lr) return;
    const lx = tip.x + (wx(Lr.x) - tip.x) * Lr.fly, arc = Math.sin(Lr.fly * Math.PI) * H * .14, ly0 = tip.y + (sy - tip.y) * Lr.fly - arc;
    if (Lr.fly < 1) { X.strokeStyle = 'rgba(13,21,23,.6)'; X.lineWidth = 1.2; X.beginPath(); X.moveTo(tip.x, tip.y); X.lineTo(lx, ly0); X.stroke(); bobber(lx, ly0, mine ? 1 : .85); return; }
    const hf = A.ph === 'fight' ? fish.find(f => f.id === A.hk) : null;
    let fx = wx(Lr.x), fd = Lr.d * Lr.sink; if (hf) { fx = wx(hf.x) + hf.dir * hf.s.len * W * .5; fd = hf.d - .02; }
    const dip = A.ph === 'bite' ? 12 : A.ph === 'nibble' ? Math.max(0, Math.sin(tAnim * 14)) * 4 : A.ph === 'fight' ? 8 : 0;
    const fly = sy - 4 + dip + Math.sin(tAnim * 2.2) * 1.5, flx = hf ? fx : wx(Lr.x);
    X.strokeStyle = hf && A.ten > D.red ? '#e5484d' : 'rgba(13,21,23,.65)'; X.lineWidth = hf ? 1.4 + A.ten * 1.4 : 1.2;
    X.beginPath(); X.moveTo(tip.x, tip.y + bend); X.quadraticCurveTo((tip.x + flx) / 2, Math.min(fly, tip.y + bend) + (hf ? (1 - A.ten) * 30 : 30), flx, fly); X.stroke();
    X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = 1; X.beginPath(); X.moveTo(flx, fly); X.lineTo(fx, wy(fd)); X.stroke();
    if (!hf) { X.fillStyle = '#ffffff'; X.beginPath(); X.arc(fx, wy(fd), 4, 0, TAU); X.fill(); X.strokeStyle = '#0d1517'; X.lineWidth = 1.5; X.beginPath(); X.arc(fx + 3, wy(fd) + 4, 4, 0, Math.PI); X.stroke(); }
    if (!hf || A.ten < .9) bobber(flx, fly, mine ? 1 : .85, A.ph === 'bite');
    if (A.ph === 'bite' && mine) { X.strokeStyle = 'rgba(255,255,255,.9)'; X.lineWidth = 2.5; for (let q = 0; q < 2; q++) { const rr2 = 10 + ((tAnim * 40 + q * 14) % 28); X.globalAlpha = 1 - rr2 / 40; X.beginPath(); X.ellipse(flx, sy, rr2 * 1.6, rr2 * .45, 0, 0, TAU); X.stroke(); } X.globalAlpha = 1; }
  }
  function pill(txt, x, y, dark) { X.font = `800 ${Math.max(11, Math.min(13, W / 52))}px Manrope,system-ui,sans-serif`; const tw = X.measureText(txt).width + 18, px = clamp(x, 8 + tw / 2, W - 8 - tw / 2);
    X.fillStyle = dark ? 'rgba(13,21,23,.82)' : 'rgba(255,255,255,.92)'; rr(px - tw / 2, y - 13, tw, 24, 12); X.fill(); X.fillStyle = dark ? '#fff' : '#014b54'; X.textAlign = 'center'; X.fillText(txt, px, y + 4); }
  function draw() {
    if (!W) return; X.setTransform(dpr, 0, 0, dpr, 0, 0);
    const sc = scene(); const sy = SURF * H;
    // sky + far shore
    let g = X.createLinearGradient(0, 0, 0, sy); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#d9eef0'); X.fillStyle = g; X.fillRect(0, 0, W, sy);
    X.fillStyle = '#b3dde2'; X.beginPath(); X.moveTo(0, sy * .78); for (let i = 0; i <= 12; i++) X.lineTo(W * i / 12, sy * (.62 + .1 * Math.sin(i * 1.7))); X.lineTo(W, sy); X.lineTo(0, sy); X.fill();
    // trees + a Relaxtay house on the far shore
    X.fillStyle = '#5b9aa1'; for (let i = 0; i < 14; i++) { const tx = W * (.04 + i * .072 + (i % 3) * .01), th = sy * (.18 + (i * 37 % 10) / 70); X.beginPath(); X.moveTo(tx, sy * .9 - th); X.lineTo(tx - th * .3, sy * .9); X.lineTo(tx + th * .3, sy * .9); X.fill(); }
    const hx = W * .52, hw = Math.min(W * .16, 150), hh = hw * .42, hy = sy * .9; X.fillStyle = '#ffffff'; X.fillRect(hx - hw / 2, hy - hh, hw, hh); X.fillStyle = '#0d1517'; X.beginPath(); X.moveTo(hx - hw * .6, hy - hh); X.lineTo(hx, hy - hh * 1.8); X.lineTo(hx + hw * .6, hy - hh); X.fill();
    X.fillStyle = '#017785'; X.fillRect(hx - hw * .36, hy - hh * .7, hw * .18, hh * .32); X.fillRect(hx + hw * .18, hy - hh * .7, hw * .18, hh * .32); X.fillStyle = '#3d4548'; X.fillRect(hx - hw * .07, hy - hh * .62, hw * .14, hh * .62);
    // lake
    g = X.createLinearGradient(0, sy, 0, H); g.addColorStop(0, '#5fb6bf'); g.addColorStop(.35, '#1f8f9b'); g.addColorStop(1, '#014b54'); X.fillStyle = g; X.fillRect(0, sy, W, H - sy);
    X.strokeStyle = 'rgba(255,255,255,.35)'; X.lineWidth = 2; for (let i = 0; i < 9; i++) { const yy = sy + 6 + i * 9, ph = tAnim * .6 + i; X.beginPath(); for (let x = (i * 37) % 60; x < W; x += 60) { X.moveTo(x + Math.sin(ph) * 8, yy); X.lineTo(x + 22 + Math.sin(ph) * 8, yy); } X.globalAlpha = .9 - i * .09; X.stroke(); } X.globalAlpha = 1;
    // depth marks
    X.fillStyle = 'rgba(255,255,255,.45)'; X.font = `700 ${Math.max(10, Math.min(13, W / 60))}px Manrope,system-ui,sans-serif`; X.textAlign = 'right'; X.fillText('shallow', W - 10, wy(.12)); X.fillText('deep: bigger fish', W - 10, wy(.88));
    // weeds + stones on the bottom
    X.fillStyle = '#013a41'; X.beginPath(); X.moveTo(0, H); for (let i = 0; i <= 20; i++) X.lineTo(W * i / 20, H - 10 - 8 * Math.abs(Math.sin(i * 2.3))); X.lineTo(W, H); X.fill();
    X.strokeStyle = '#2a6f76'; X.lineWidth = 3; for (let i = 0; i < 9; i++) { const bx = W * (.33 + i * .075), bh = H * (.07 + (i % 3) * .03); X.beginPath(); X.moveTo(bx, H - 6); X.quadraticCurveTo(bx + Math.sin(tAnim + i) * 10, H - 6 - bh / 2, bx + Math.sin(tAnim * 1.2 + i) * 6, H - 6 - bh); X.stroke(); }
    if (!sc) return;
    const mine = sc.an[me], fr = sc.an[1 - me];
    for (const f of sc.fish) fishShape(f, wx(f.x), wy(f.d), Math.max(.9, Math.min(1.25, 700 / Math.max(400, W))));
    // dock + you
    const dw = W * .24, dy = sy - 4; X.fillStyle = '#3d4548'; for (let i = 0; i < 3; i++) X.fillRect(W * (.04 + i * .085), dy, Math.max(6, W * .012), H * .16);
    X.fillStyle = '#8d999c'; X.fillRect(0, dy - 10, dw, 12); X.fillStyle = '#5b676a'; for (let i = 0; i < 8; i++) X.fillRect(i * dw / 8, dy - 10, 2, 12);
    const ps = Math.max(26, Math.min(48, H * .07)); person(W * .13, dy - 10, ps, '#017785', '#ffffff');
    const tip = { x: wx(TIP.x), y: TIP.y * H }; const bend = mine.ph === 'fight' ? mine.ten * 26 : 0;
    X.strokeStyle = '#0d1517'; X.lineWidth = 3.2; X.lineCap = 'round'; X.beginPath(); X.moveTo(W * .135, dy - 10 - ps * .7); X.quadraticCurveTo(tip.x - 20, tip.y - 6 + bend * .4, tip.x, tip.y + bend); X.stroke();
    // your friend's boat on the right (Relaxtay's boat in the solo game), with their name on it
    const bx = wx(.83), byy = sy + 4 + Math.sin(tAnim * 1.3) * 2; X.fillStyle = '#0d1517'; X.beginPath(); X.moveTo(bx - W * .07, byy - 10); X.lineTo(bx + W * .08, byy - 10); X.lineTo(bx + W * .06, byy + 8); X.lineTo(bx - W * .055, byy + 8); X.fill();
    let bn = fname().toUpperCase(); if (bn.length > 11) bn = bn.slice(0, 10) + '…'; X.fillStyle = '#fff'; X.font = `800 ${Math.max(8, Math.min(12, W / 70, W * .13 / Math.max(4, bn.length) * 1.5))}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.fillText(bn, bx, byy + 3);
    person(bx - W * .01, byy - 10, ps * .8, '#3d4548', '#0d1517');
    const fb = fr.ph === 'fight' ? fr.ten * 18 : 0, at = { x: bx - W * .09, y: byy - ps * 1.5 };
    X.strokeStyle = '#0d1517'; X.lineWidth = 2.6; X.beginPath(); X.moveTo(bx - W * .005, byy - 10 - ps * .55); X.quadraticCurveTo(at.x + 10, at.y - 4 + fb * .4, at.x, at.y + fb); X.stroke();
    lineOf(fr, at, fb, sy, sc.fish, false); lineOf(mine, tip, bend, sy, sc.fish, true);
    for (let i = 0; i < 2; i++) { const A = sc.an[i]; if (A.l && A.l.fly >= 1 && prevFly[i] < 1) splash.push({ x: A.l.x, t: 0 }); prevFly[i] = A.l ? A.l.fly : 0; }
    for (const p of splash) { X.strokeStyle = `rgba(255,255,255,${1 - p.t / .8})`; X.lineWidth = 2.5; const r = 6 + p.t * 40; X.beginPath(); X.ellipse(wx(p.x), sy, r * 1.5, r * .4, 0, 0, TAU); X.stroke(); }
    if (fr.ph === 'fight') { const hf = sc.fish.find(f => f.id === fr.hk); if (hf) pill(`${fname()}: ${hf.s.name} on the line!`, bx - W * .05, byy - ps * 2.1, true); }
    else if (fr.ph === 'bite') pill(`${fname()} has a bite!`, bx - W * .05, byy - ps * 2.1, true);
    // your tension bar
    if (mine.ph === 'fight') { const hf = sc.fish.find(f => f.id === mine.hk);
      const bw = Math.min(W * .62, 460), bh2 = 22, bxx = (W - bw) / 2, byy2 = H - 44;
      X.fillStyle = 'rgba(255,255,255,.92)'; rr(bxx - 8, byy2 - 26, bw + 16, bh2 + 34, 14); X.fill();
      X.fillStyle = '#0d1517'; X.font = `800 13px Manrope,system-ui,sans-serif`; X.textAlign = 'left'; X.fillText('LINE TENSION', bxx, byy2 - 9); X.textAlign = 'right'; X.fillStyle = mine.ten > D.red ? '#e5484d' : '#5b676a'; X.fillText(mine.ten > D.red ? 'too tight!' : mine.run > 0 ? 'it is running' : 'ok', bxx + bw, byy2 - 9);
      X.fillStyle = '#e9eded'; rr(bxx, byy2, bw, bh2, 9); X.fill(); X.fillStyle = 'rgba(229,72,77,.25)'; X.fillRect(bxx + bw * D.red, byy2, bw * (1 - D.red), bh2);
      const red = mine.ten > D.red; X.fillStyle = red ? '#e5484d' : '#017785'; rr(bxx, byy2, Math.max(10, bw * clamp(mine.ten, 0, 1)), bh2, 9); X.fill();
      X.strokeStyle = '#e5484d'; X.lineWidth = 2; X.beginPath(); X.moveTo(bxx + bw * D.red, byy2 - 3); X.lineTo(bxx + bw * D.red, byy2 + bh2 + 3); X.stroke();
      if (hf) { X.fillStyle = '#ffffff'; X.font = `800 13px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.fillText(`${hf.s.name}${hf.s.pull > .6 ? ' (big one!)' : ''} · ${Math.max(0, Math.round(mine.dist * 60))} m to the dock`, W / 2, byy2 - 36); } }
    for (const p of pops) { X.globalAlpha = Math.max(0, 1 - p.t / 1.6); X.fillStyle = p.ai ? '#0d1517' : '#ffffff'; X.strokeStyle = p.ai ? '#ffffff' : '#014b54'; X.lineWidth = 4; X.font = `800 ${Math.max(18, W / 30)}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; const yy = p.y * H - p.t * 40; X.strokeText(p.txt, wx(p.x), yy); X.fillText(p.txt, wx(p.x), yy); } X.globalAlpha = 1;
    if (msgT > 0 && msg) { X.font = `800 ${Math.max(13, Math.min(19, W / 36))}px Manrope,system-ui,sans-serif`; let m = msg; while (X.measureText(m).width > W - 52 && m.length > 8) m = m.slice(0, -2); if (m !== msg) m += '…';
      const tw = X.measureText(m).width + 28, mxp = Math.min(W - 12 - tw / 2, Math.max(12 + tw / 2, W / 2)); X.globalAlpha = Math.min(1, msgT * 3); X.fillStyle = 'rgba(13,21,23,.82)'; rr(mxp - tw / 2, sy + 14, tw, 38, 19); X.fill(); X.fillStyle = '#fff'; X.textAlign = 'center'; X.fillText(m, mxp, sy + 39); X.globalAlpha = 1; }
    if (rel) { const t = rel.t, k = Math.min(1, t / 1.1), x = wx(rel.x0 + k * rel.dx), y = sy - Math.sin(k * Math.PI) * H * .12; if (t < 1.2) fishShape({ s: rel.s, dir: rel.dx > 0 ? 1 : -1, wig: t * 10, st: 'swim' }, x, y, rel.mine ? 1 : .8); }
    if (LOGO.complete && LOGO.naturalWidth) { const lw = Math.min(104, W * .2), lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.drawImage(LOGO, W - lw - 12, 12, lw, lh); }
    X.fillStyle = '#014b54'; X.font = `400 ${Math.max(15, Math.min(22, W / 34))}px Gilda,Georgia,serif`; X.textAlign = 'left'; X.fillText(LAKE, 12, 26);
  }
  // ---- events from the server (catches, snaps, misses) -> messages, pops, the released fish jumping back in
  function onEvent(e) { const mine = e.s === me, s = SPECIES[e.sp] || null, who = mine ? '' : fname() + ': ';
    const shoreX = mine ? SHORE.x : .75;
    if (e.k === 'catch') { pops.push({ x: mine ? SHORE.x + .05 : .8, y: SURF * (mine ? .95 : .85), t: 0, txt: '+' + e.pts, ai: !mine }); splash.push({ x: mine ? SHORE.x + .02 : .74, t: 0 });
      rel = { s, t: 0, x0: mine ? SHORE.x + .03 : .74, dx: mine ? .16 : -.16, mine };
      if (mine) say(`${s.name} · ${e.lb} lb · +${e.pts}. Released!`, 2.4); else if (msgT <= 0.3) say(`${fname()} caught a ${s.name} · ${e.lb} lb`, 2); }
    else if (!mine) { if (e.k === 'back') say(`${fname()} is back.`, 1.8); if (e.k === 'snap') pops.push({ x: .8, y: SURF * .85, t: 0, txt: 'snap!', ai: 1 }); }
    else if (e.k === 'early') say('Too early! Wait for the float to dip.');
    else if (e.k === 'slow') say('Too slow, it swam off. Hold Reel as soon as the float dips.', 2.2);
    else if (e.k === 'snap') say('Snap! The line was too tight. Let go when it turns red.', 2.4);
    else if (e.k === 'away') say('It got away! Keep reeling when the line is loose.', 2.4);
    else if (e.k === 'hook') say('Hooked! Hold Reel', 1);
    else if (e.k === 'back') say('You’re back. Relaxtay kept your boat busy.', 2.2);
  }
  function onFrame(f) {
    if (dead || !f || f.gone || !f.view) return; const nv = f.view; const now = performance.now();
    stat.rxN++; if (now - stat.rxT >= 1000) { stat.rx = Math.round(stat.rxN * 1000 / (now - stat.rxT || 1)); stat.rxN = 0; stat.rxT = now; }
    if (nv.gid !== (v && v.gid) || seenEv < 0 || nv.evn < seenEv) { buf.clear(); seenEv = nv.evn; pops.length = 0; splash.length = 0; rel = null; msgT = 0; }
    for (const e of nv.ev) if (e.n > seenEv) { seenEv = e.n; onEvent(e); }
    if (stat.sent && nv.a[nv.me].aseq >= stat.sent.seq) { stat.lat.push(Math.round(now - stat.sent.at)); if (stat.lat.length > 50) stat.lat.shift(); stat.sent = null; }
    buf.push(f); v = nv; me = nv.me; LAKE = nv.lake || LAKE;
    room = { ...(room || {}), ...f, view: nv };
    hud(); setBtn(); overlay();
  }
  function hud() { if (!v) return; $('#fpT').textContent = fmt(v.t); $('#fpY').textContent = v.sc[me]; $('#fpA').textContent = v.sc[1 - me]; $('#fpAn').textContent = fname();
    $('#fpYb').classList.toggle('lead', v.sc[me] > v.sc[1 - me]); $('#fpAb').classList.toggle('lead', v.sc[1 - me] > v.sc[me]); }
  function phase() { return v ? v.a[me].ph : 'idle'; }
  const running = () => v && room && room.status === 'playing' && v.cd <= 0 && v.pause < 0;
  function setBtn() { const p = phase(), run = running(), A = v ? v.a[me] : null;
    RB.classList.toggle('wait', !run || p === 'idle' || p === 'cast' || p === 'nibble'); RB.classList.toggle('bite', run && p === 'bite'); RB.classList.toggle('on', holding && p === 'fight');
    RL.textContent = !run ? (v && v.cd > 0 ? 'Get ready…' : v && v.pause >= 0 ? 'Waiting…' : 'Tap the water to cast') : p === 'idle' ? 'Tap the water to cast' : p === 'cast' ? 'Casting…' : p === 'wait' ? 'Waiting… tap to reel in' : p === 'nibble' ? 'Nibble… wait for the dip' : p === 'bite' ? 'Bite! Hold Reel' : p === 'fight' ? (A.ten > D.red ? 'Too tight! Let go' : holding ? 'Reeling…' : 'Hold to reel') : 'Nice!'; }
  function overlay() { if (!v || !room) return; let h = '';
    if (room.status === 'playing' && v.pause >= 0 && v.pause !== me) h = `<div class="fi-card"><img src="/play-preview/img/logo-white.png" alt="Relaxtay"><h3>Waiting for ${esc(fname())}…</h3><p>The clock is stopped until they’re back.</p>${v.wait >= 30 ? `<button class="fi-go" id="fpN">Let Relaxtay fish for ${esc(fname())}</button>` : ''}</div>`;
    else if (room.status === 'playing' && v.cd > 0) h = `<div class="fi-card"><img src="/play-preview/img/logo-white.png" alt="Relaxtay"><h3>${esc(LAKE)}</h3><div class="big">${Math.ceil(v.cd)}</div><p>You fish from the dock, ${esc(fname())} from the boat. First to ${v.tgt} points, or the most when the ${fmt(v.round)} runs out.</p></div>`;
    if (h) { if (OV.innerHTML !== h) { OV.innerHTML = h; const nb = OV.querySelector('#fpN'); if (nb) nb.onclick = async () => { nb.disabled = true; const r = await client.act({ type: 'nudge' }); if (r && !r.ok && r.msg) ctx.status(r.msg); }; } OV.style.display = ''; } else OV.style.display = 'none'; }
  // ---- input: the same taps as the solo game
  function send(kind, x, d) { seq = Math.max(seq + 1, Date.now()); lastAct = kind ? [seq, kind, x, d] : lastAct; if (kind) stat.sent = { seq, at: performance.now() }; if (L) L.now({ h: holding ? 1 : 0, a: lastAct }); }
  const pos = e => { const r = C.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }; };
  const press = id => { holdIds.add(id); holding = true; send(null); setBtn(); };
  const release = id => { if (!holdIds.delete(id)) return; holding = holdIds.size > 0; send(null); setBtn(); };
  RB.addEventListener('pointerdown', e => { e.preventDefault(); if (!running()) return; try { RB.setPointerCapture(e.pointerId); } catch (_) { } const p = phase();
    if (p === 'idle') { send('rnd'); return; } if (p === 'wait' || p === 'nibble') { send('in'); return; } press('b' + e.pointerId); });
  const rbUp = e => release('b' + e.pointerId); RB.addEventListener('pointerup', rbUp); RB.addEventListener('pointercancel', rbUp); RB.addEventListener('lostpointercapture', rbUp);
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('.fi-card')) return; e.preventDefault(); if (!running()) return; const p = pos(e), ph = phase();
    if ((ph === 'idle' || ph === 'wait') && p.y > SURF + .02) { const wxp = me === 1 ? 1 - p.x : p.x; send('cast', +wxp.toFixed(3), +((p.y - SURF) / (BOT - SURF)).toFixed(3)); return; }
    try { BOX.setPointerCapture(e.pointerId); } catch (_) { } press('w' + e.pointerId); });
  const bxUp = e => release('w' + e.pointerId); BOX.addEventListener('pointerup', bxUp); BOX.addEventListener('pointercancel', bxUp);
  BOX.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); RB.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); RB.addEventListener('contextmenu', e => e.preventDefault());
  const kd = e => { if (e.key !== ' ' && e.key !== 'Enter') return; if (e.target && /INPUT|TEXTAREA|BUTTON/.test(e.target.tagName) && e.target !== RB) return; e.preventDefault(); if (e.repeat || !running()) return; const p = phase(); if (p === 'idle') send('rnd'); else if (p === 'wait') send('in'); else press('k'); };
  const ku = e => { if (e.key === ' ' || e.key === 'Enter') release('k'); };
  document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
  const vis = () => { if (document.hidden && holdIds.size) { holdIds.clear(); holding = false; send(null); setBtn(); } };
  document.addEventListener('visibilitychange', vis);
  // ---- size + loop
  function size() { const r = C.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, r.width); H = Math.max(200, r.height); C.width = Math.round(W * dpr); C.height = Math.round(H * dpr); draw(); }
  function fitBox() { const tab = document.querySelector('.tabbar'), tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0;
    const top = BOX.getBoundingClientRect().top + window.scrollY, ctlH = RB.getBoundingClientRect().height, bw = BOX.getBoundingClientRect().width;
    const h = Math.max(280, Math.min(980, bw * 1.25, window.innerHeight - tabH - top - ctlH - 70)); BOX.style.height = Math.round(h) + 'px'; }
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(C);
  const onRz = () => fitBox(); window.addEventListener('resize', onRz);
  let raf = 0, lastT = 0;
  function loop(t) { raf = 0; if (dead) return; const dt = lastT ? Math.min(.05, (t - lastT) / 1000) : 0; lastT = t; tAnim += dt;
    if (msgT > 0) msgT -= dt; for (const p of pops) p.t += dt; for (let i = pops.length - 1; i >= 0; i--) if (pops[i].t > 1.6) pops.splice(i, 1);
    for (const p of splash) p.t += dt; for (let i = splash.length - 1; i >= 0; i--) if (splash[i].t > .8) splash.splice(i, 1); if (rel) { rel.t += dt; if (rel.t > 2.4) rel = null; }
    if (v) for (const f of v.f) wig.set(f[0], (wig.get(f[0]) || Math.random() * 6) + dt * (f[5] === 3 ? 18 : 6));
    if (v && room && room.status === 'playing' && v.cd <= 0 && v.pause < 0) { const k = Math.max(0, v.t); $('#fpT').textContent = fmt(k); }
    draw(); raf = requestAnimationFrame(loop); }
  function endPanel() { const res = room.result || {}, n = nmr(), sc = res.sc || (v ? v.sc : [0, 0]), w = res.winners ? res.winners : [], iw = w.length === 1 && w[0] === me;
    const line = `You ${sc[me]} · ${n.plain(1 - me)} ${sc[1 - me]}.`, cnt = res.n ? res.n[0] + res.n[1] : 0;
    let title, text;
    if (res.why === 'left') { title = 'Game over'; text = `${K.leaverName(room)} left the game.`; }
    else { title = res.tie ? 'A tie!' : iw ? 'You win!' : `${n.plain(w[0])} wins!`; text = `${res.why === 'target' ? (iw ? `You reached ${v ? v.tgt : 500} points first. ` : `${n.plain(w[0])} reached ${v ? v.tgt : 500} points first. `) : 'Time’s up. '}${line} ${cnt} fish caught, all back in the lake.`; }
    K.endCard($('#fpE'), room, client, title, text); ctx.status(title + ' Just for fun, no points.'); $('#fpL').style.display = 'none'; holdIds.clear(); holding = false; setBtn(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  function update(r) {
    const first = !room; room = { ...r, view: r.view || (room && room.view) }; if (r.view) { if (!v || r.view.gid !== v.gid) { v = r.view; me = v.me; } }
    if (!L && r.code) { code = r.code; L = RT.rtLink(code, onFrame); L.input({ h: 0, a: null }); }
    if (r.status === 'over') { if (!ended) { ended = true; endPanel(); } }
    else if (ended) { ended = false; $('#fpE').innerHTML = ''; $('#fpL').style.display = ''; buf.clear(); seenEv = -1; fitBox(); size(); ctx.status(`New round with ${fname()}. Tap the water to cast.`); }
    K.footText($('#fpC'), r);
    if (first) { fitBox(); size(); ctx.status(`Lake Fishing with ${fname()}. Tap the water to cast, hold Reel when the float dips.`); if (!raf) raf = requestAnimationFrame(loop); }
    hud(); setBtn(); overlay();
  }
  LOGO.onload = () => draw();
  const api = { update, destroy() { dead = true; cancelAnimationFrame(raf); RO && RO.disconnect(); window.removeEventListener('resize', onRz); document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); document.removeEventListener('visibilitychange', vis); L && L.close(); },
    room: () => room, view: () => v, stat, phase, me: () => me,
    toScreen: (x, d) => { const r = C.getBoundingClientRect(); const xx = me === 1 ? 1 - x : x; return [r.left + xx * r.width, r.top + (SURF + d * (BOT - SURF)) * r.height]; },
    reelBox: () => { const b = RB.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; } };
  stage._fp = api; return api;
}

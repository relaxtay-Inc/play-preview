// Penalty Kick: swipe the ball past Relaxtay's keeper. Direction aims left/right, length lifts the shot (too long sails over the bar).
// Shootout vs Relaxtay: take turns shooting and diving. Kids, Target practice and Pro keeper are shooting-only.
export const MODES = { kids: { kicks: 5, need: 3, read: .1 }, vs: { kicks: 5, read: .25 }, targets: { kicks: 8, need: 4, read: .25, targets: 1 }, pro: { kicks: 5, need: 4, read: .35 } };
// u: -1..1 across the goal mouth (posts at ±1), v: 0 ground .. 1 crossbar. uk: where the keeper dives.
export function outcome(u, v, uk, read) {
  if (v > 1.04) return 'over'; if (Math.abs(u) > 1.04) return 'wide';
  if (Math.abs(u) > .96 || v > .97) return 'post';
  const corner = Math.abs(u) > .7 && v > .58, reach = corner ? .2 : (Math.abs(u) > .7 ? .3 : .42);
  return Math.abs(u - uk) < reach ? 'saved' : 'goal';
}
export function keeperPick(u, read, rnd = Math.random) { if (rnd() < read) return u + (rnd() - .5) * .3; const r = rnd(); return r < .38 ? -.62 : r < .76 ? .62 : 0; }
export function mount(stage, ctx) {
  const V = ctx.variant || {}, mode = V.mode || 'vs', M = MODES[mode] || MODES.vs, TWO = !!V.two, vs = mode === 'vs', PN = ['Player 1', 'Player 2'];   // two-20261108: both players shoot at Relaxtay's keeper, turn about
  let NMC = null; const KICKS = M.kicks, NEED = M.need || 0;
  stage.innerHTML = `<style>
  .pk-wrap{display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none}
  .pk-hud{display:flex;gap:8px}.pk-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .pk-hud b{font-size:18px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.pk-hud small{font-weight:700;color:var(--muted);font-size:12px}
  .pk-box{position:relative;width:100%;height:clamp(320px,calc(100svh - 400px),980px);border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#1a8f9c;touch-action:none}
  .pk-c{display:block;width:100%;height:100%;touch-action:none}
  .pk-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(255,255,255,.3)}
  .pk-card{background:#fff;border-radius:22px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(13,21,23,.22);text-align:center;width:min(92%,420px)}
  .pk-card img{width:min(62%,220px);height:auto;display:block;margin:0 auto 10px}
  .pk-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:4px 0 6px}.pk-card p{margin:0 0 14px;color:var(--ink2);font-size:15px;line-height:1.4}
  .pk-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .pk-ctl{display:${vs && !TWO ? 'grid' : 'none'};grid-template-columns:1fr 1fr 1fr;gap:10px}
  .pk-ctl button{min-height:72px;border:0;border-radius:18px;background:var(--t50);color:var(--brand-dd);font:800 17px Manrope,system-ui,sans-serif;touch-action:none;-webkit-tap-highlight-color:transparent;box-shadow:0 3px 0 var(--t100,#d3eaec)}
  .pk-ctl button:disabled{opacity:.4}.pk-ctl button.on{background:var(--brand);color:#fff}
  @media (max-width:600px){.pk-hud b{font-size:16px}.pk-hud div{padding:5px 8px}.pk-ctl button{min-height:62px;font-size:15px}}
  </style><div class="pk-wrap"><div class="pk-hud">${vs ? `<div><small>${TWO ? '<span data-pname="0" class="nm-tag"><span class="nm-t">Player 1</span></span>' : 'You'}</small><b id="pkA">0</b></div><div><small>${TWO ? '<span data-pname="1" class="nm-tag"><span class="nm-t">Player 2</span></span>' : 'Relaxtay'}</small><b id="pkB">0</b></div><div><small>Round</small><b id="pkN">1/${KICKS}</b></div>` : `<div><b id="pkA">0</b><small>/ ${NEED} goals</small></div><div><small>Kick</small><b id="pkN">1/${KICKS}</b></div>`}</div>
  <div class="pk-box" id="pkBox"><canvas class="pk-c" id="pkC" aria-label="Penalty spot facing the goal and Relaxtay's keeper. Swipe the ball to shoot."></canvas>
  <div class="pk-ov" id="pkO"><div class="pk-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><h3>Penalty Kick</h3><p>${TWO ? `2 players on one tablet: take turns shooting at Relaxtay’s keeper, ${KICKS} kicks each. Swipe the ball to shoot. Most goals wins. Just for fun.` : vs ? `A shootout with Relaxtay, ${KICKS} kicks each. Swipe the ball to shoot. When Relaxtay shoots, tap Left, Middle or Right to dive.` : mode === 'targets' ? `Hit ${NEED} of the glowing targets in ${KICKS} kicks, past Relaxtay's keeper.` : `Score ${NEED} of ${KICKS} past Relaxtay's keeper.`}<br>Swipe toward a corner: a longer swipe lifts the ball higher, too long goes over the bar.</p><button class="pk-go" id="pkGo">Kick off</button></div></div></div>
  <div class="pk-ctl" id="pkCtl"><button data-d="-1" disabled>◀ Left</button><button data-d="0" disabled>Middle</button><button data-d="1" disabled>Right ▶</button></div></div>`;
  const C = stage.querySelector('#pkC'), X = C.getContext('2d'), OV = stage.querySelector('#pkO'), BOX = stage.querySelector('#pkBox'), CTL = stage.querySelector('#pkCtl');
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo.png'; const LOGOW = new Image(); LOGOW.src = '/play-preview/img/logo-light.png';
  let W = 0, H = 0, dpr = 1;
  function size() { const r = C.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, r.width); H = Math.max(200, r.height); C.width = Math.round(W * dpr); C.height = Math.round(H * dpr); draw(); }
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(C);
  function fitBox(scrollNow) { const top = document.querySelector('.top'), tab = document.querySelector('.tabbar'), topH = top ? top.getBoundingClientRect().height : 0,
      tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, wrap = BOX.parentElement, hudH = wrap.firstElementChild.getBoundingClientRect().height, ctlH = vs ? wrap.lastElementChild.getBoundingClientRect().height + 10 : 0, vh = window.innerHeight, STE = document.getElementById('status'), stOff = STE ? Math.max(0, Math.min(80, wrap.getBoundingClientRect().top - STE.getBoundingClientRect().top)) : 0, fixed = stOff + hudH + 10 + ctlH + 14;
    const avail = vh - topH - tabH - fixed, natural = vh - Math.max(tabH, __rpSafeB()) - (wrap.getBoundingClientRect().top + window.scrollY) - fixed + stOff, cap = Math.min(980, BOX.getBoundingClientRect().width * 1.3);
    const h = Math.max(300, Math.min(cap, natural)); BOX.style.height = Math.round(h) + 'px';
    if (scrollNow) { const wt = wrap.getBoundingClientRect().top; if (wt + fixed + h > vh - tabH + 2 || wt - stOff < topH) window.scrollTo({ top: Math.max(0, window.scrollY + wt - stOff - topH - 6), behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' }); } }
  // goal geometry (screen space)
  const G = { gx0: () => W * .12, gx1: () => W * .88, top: () => H * .22, base: () => H * .49, bx: () => W / 2, by: () => H * .83, br: () => Math.min(W, H) * .05 };
  const U2X = u => W / 2 + u * (G.gx1() - G.gx0()) / 2, V2Y = v => G.base() - v * (G.base() - G.top());
  const S = { state: 'ready', phase: 'aim', t: 0, you: 0, rx: 0, kicks: 0, rkicks: 0, turn: 'you', ball: null, keeper: { u: 0, v: 0, tu: 0, tv: 0, who: 'rx', t: 0 }, shooter: null, msg: '', msgT: 0, target: null, hits: 0, dive: null, net: 0, log: [] };
  const TGT = [[-.78, .78], [.78, .78], [-.78, .2], [.78, .2]];
  function newTarget() { if (mode !== 'targets') return; S.target = TGT[(S.kicks + Math.floor(Math.random() * 2)) % 4]; }
  // ---- drawing
  function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
  function person(x, y, s, kit, trim, pose, gloves) {   // pose: {lean, arms, dive (-1..1), up}
    X.save(); X.translate(x, y); const dv = pose.dive || 0; X.rotate(dv * 1.15);
    X.fillStyle = 'rgba(0,0,0,.18)'; X.beginPath(); X.ellipse(0, s * .02, s * .35, s * .07, 0, 0, 7); X.fill();
    X.strokeStyle = '#0d1517'; X.lineCap = 'round'; X.lineWidth = s * .13; X.beginPath(); X.moveTo(-s * .1, -s * .45); X.lineTo(-s * .16 - dv * s * .1, 0); X.moveTo(s * .1, -s * .45); X.lineTo(s * .16 - dv * s * .1, 0); X.stroke();
    X.fillStyle = '#ffffff'; X.fillRect(-s * .19, -s * .6, s * .38, s * .17);   // shorts
    X.fillStyle = kit; rr(-s * .22, -s * 1.05, s * .44, s * .5, s * .1); X.fill(); X.fillStyle = trim; X.fillRect(-s * .22, -s * .82, s * .44, s * .06);
    const ar = pose.arms || 0; X.strokeStyle = kit; X.lineWidth = s * .11; X.beginPath(); X.moveTo(-s * .2, -s * .98); X.lineTo(-s * .45, -s * (.75 + ar * .6)); X.moveTo(s * .2, -s * .98); X.lineTo(s * .45, -s * (.75 + ar * .6)); X.stroke();
    if (gloves) { X.fillStyle = gloves; for (const sx of [-1, 1]) { X.beginPath(); X.arc(sx * s * .47, -s * (.75 + ar * .6), s * .08, 0, 7); X.fill(); } }
    X.fillStyle = '#d9c3a5'; X.beginPath(); X.arc(0, -s * 1.17, s * .13, 0, 7); X.fill(); X.fillStyle = '#0d1517'; X.beginPath(); X.arc(0, -s * 1.21, s * .13, Math.PI, 0); X.fill();
    X.restore(); }
  function ballArt(x, y, r) { X.fillStyle = '#ffffff'; X.beginPath(); X.arc(x, y, r, 0, 7); X.fill(); X.strokeStyle = 'rgba(13,21,23,.6)'; X.lineWidth = Math.max(1, r * .08); X.stroke(); X.fillStyle = '#0d1517';
    X.beginPath(); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * Math.PI * 2 / 5; X.lineTo(x + Math.cos(a) * r * .38, y + Math.sin(a) * r * .38); } X.fill();
    for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * Math.PI * 2 / 5 + Math.PI / 5; X.beginPath(); X.arc(x + Math.cos(a) * r * .86, y + Math.sin(a) * r * .86, r * .2, 0, 7); X.fill(); } }
  function draw() {
    if (!W) return; X.setTransform(dpr, 0, 0, dpr, 0, 0);
    // villa wall and the Relaxtay board behind the goal
    const sky = X.createLinearGradient(0, 0, 0, H * .2); sky.addColorStop(0, '#bfe6ec'); sky.addColorStop(1, '#eef7f8'); X.fillStyle = sky; X.fillRect(0, 0, W, H * .2);
    X.fillStyle = '#ffffff'; X.fillRect(0, H * .05, W, H * .15); X.fillStyle = '#48555a'; X.fillRect(0, H * .035, W, H * .02); X.fillStyle = '#d9eef0'; for (let x = W * .03; x < W; x += W * .16) X.fillRect(x, H * .08, W * .09, H * .07);
    X.fillStyle = '#0d1517'; X.fillRect(0, H * .2, W, H * .1); if (LOGOW.complete && LOGOW.naturalWidth) { const lh = H * .055, lw = lh * LOGOW.naturalWidth / LOGOW.naturalHeight; for (let x = W * .02; x < W; x += lw + W * .1) X.drawImage(LOGOW, x, H * .222, lw, lh); }
    // pitch: teal stripes
    for (let k = 0; k < 12; k++) { const y0 = H * .3 + k * H * .06; X.fillStyle = k % 2 ? '#1a8f9c' : '#17828e'; X.fillRect(0, y0, W, H * .06); }
    X.strokeStyle = 'rgba(255,255,255,.85)'; X.lineWidth = 2.5; X.beginPath(); X.moveTo(0, G.base()); X.lineTo(W, G.base()); X.stroke();
    X.beginPath(); X.moveTo(W * .02, H * .64); X.lineTo(W * .98, H * .64); X.stroke(); X.beginPath(); X.ellipse(W / 2, H * .64, W * .16, H * .05, 0, 0, Math.PI); X.stroke();
    X.fillStyle = '#fff'; X.beginPath(); X.ellipse(G.bx(), G.by() + G.br() * .7, 6, 3, 0, 0, 7); X.fill();
    // goal: net then posts
    const x0 = G.gx0(), x1 = G.gx1(), yt = G.top(), yb = G.base(); X.fillStyle = 'rgba(255,255,255,.12)'; X.fillRect(x0, yt, x1 - x0, yb - yt);
    X.strokeStyle = 'rgba(255,255,255,.45)'; X.lineWidth = 1; const sw = S.net > 0 ? Math.sin(S.net * 30) * S.net * 6 : 0;
    for (let x = x0; x <= x1; x += (x1 - x0) / 18) { X.beginPath(); X.moveTo(x, yt); X.quadraticCurveTo(x + sw, (yt + yb) / 2, x, yb); X.stroke(); } for (let y = yt; y <= yb; y += (yb - yt) / 8) { X.beginPath(); X.moveTo(x0, y); X.quadraticCurveTo((x0 + x1) / 2, y + sw, x1, y); X.stroke(); }
    if (S.target && S.state === 'play') { const tx = U2X(S.target[0]), ty = V2Y(S.target[1]), tr = (x1 - x0) * .08; X.save(); X.globalAlpha = .6 + .3 * Math.sin(S.t * 6); X.strokeStyle = '#ffffff'; X.lineWidth = 4; X.beginPath(); X.arc(tx, ty, tr, 0, 7); X.stroke(); X.beginPath(); X.arc(tx, ty, tr * .5, 0, 7); X.stroke(); X.fillStyle = '#ffffff'; X.beginPath(); X.arc(tx, ty, tr * .18, 0, 7); X.fill(); X.restore(); }
    X.strokeStyle = '#ffffff'; X.lineWidth = Math.max(5, W * .012); X.lineCap = 'square'; X.beginPath(); X.moveTo(x0, yb); X.lineTo(x0, yt); X.lineTo(x1, yt); X.lineTo(x1, yb); X.stroke(); X.lineCap = 'butt';
    // keeper
    const k = S.keeper, ks = (yb - yt) * .6, kx = U2X(k.u), ky = yb - k.v * (yb - yt) * .4; const youKeep = k.who === 'you';
    person(kx, ky, ks, youKeep ? '#017785' : '#0d1517', youKeep ? '#ffffff' : '#017785', { dive: k.u * (k.t > 0 ? 1 : 0) * .9, arms: k.t > 0 ? 1 : .2 }, youKeep ? '#0d1517' : '#2bb3c0');
    // the shooter (Relaxtay or you) behind the ball
    if (S.shooter) { const sh = S.shooter, f = Math.min(1, sh.t / sh.run), ss = H * .13, sx = G.bx() - W * .06 - W * .14 * (1 - f), sy = G.by() + G.br() * .9 + (1 - f) * H * .05;
      person(sx, Math.min(H + ss * .3, sy), ss, sh.who === 'rx' ? '#0d1517' : '#017785', sh.who === 'rx' ? '#ffffff' : '#ffffff', { dive: (sh.lean || 0) * .08 }, null); }
    // ball in flight goes over or under the keeper by depth; on the spot it sits in front
    const b = S.ball;
    if (b) { const f = Math.min(1, b.t / b.dur), e = 1 - Math.pow(1 - f, 2), x = G.bx() + (b.tx - G.bx()) * e, y = G.by() + (b.ty - G.by()) * e - Math.sin(Math.PI * e) * H * .04 * b.v, r = G.br() * (1 - .55 * e);
      X.fillStyle = 'rgba(0,0,0,.18)'; X.beginPath(); X.ellipse(x, G.by() + (yb - G.by()) * e + r * .6, r, r * .3, 0, 0, 7); X.fill(); ballArt(x, y, r); }
    if (!b && S.state !== 'over') { X.fillStyle = 'rgba(0,0,0,.18)'; X.beginPath(); X.ellipse(G.bx(), G.by() + G.br() * .8, G.br(), G.br() * .3, 0, 0, 7); X.fill(); ballArt(G.bx() + (S.drag ? S.drag.dx * .05 : 0), G.by(), G.br()); }
    if (S.state === 'play' && S.phase === 'aim' && (S.turn === 'you' || TWO) && !S.drag) { X.save(); X.globalAlpha = .45 + .25 * Math.sin(S.t * 4); X.strokeStyle = '#fff'; X.lineWidth = 3; X.setLineDash([6, 8]); const ay = G.by() - G.br() - H * .12; X.beginPath(); X.moveTo(G.bx(), G.by() - G.br() - 8); X.lineTo(G.bx(), ay); X.stroke(); X.setLineDash([]); X.fillStyle = '#fff'; X.beginPath(); X.moveTo(G.bx(), ay - 12); X.lineTo(G.bx() - 10, ay + 4); X.lineTo(G.bx() + 10, ay + 4); X.fill(); X.restore(); }
    if (S.drag && S.drag.len > 10) { const p = Math.min(1.25, S.drag.len / ideal()); X.save(); const bw = Math.min(W * .5, 220), bx = W / 2 - bw / 2, by = H - 26; X.fillStyle = 'rgba(13,21,23,.75)'; rr(bx - 4, by - 4, bw + 8, 18, 9); X.fill(); X.fillStyle = p > 1 ? '#ffffff' : '#2bb3c0'; rr(bx, by, Math.max(10, bw * Math.min(1, p / 1.1)), 10, 5); X.fill(); X.restore(); }
    if (vs && S.state === 'play') { X.save(); X.font = '800 15px Manrope, system-ui, sans-serif'; const s = TWO ? PN[S.turn === 'you' ? 0 : 1] + '’s kick' : S.turn === 'you' ? 'Your kick' : 'Relaxtay shoots: tap a side to dive'; const w = X.measureText(s).width + 30; X.fillStyle = S.turn === 'you' ? '#017785' : '#0d1517'; rr(W / 2 - w / 2, H * .5, w, 34, 17); X.fill(); X.fillStyle = '#fff'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(s, W / 2, H * .5 + 17); X.restore(); }
    if (S.msgT > 0) { X.save(); X.globalAlpha = Math.min(1, S.msgT * 2); X.font = `400 ${Math.round(Math.min(W, H) * .11)}px Gilda, Georgia, serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineWidth = 7; X.strokeStyle = 'rgba(13,21,23,.5)'; X.strokeText(S.msg, W / 2, H * .66); X.fillStyle = '#fff'; X.fillText(S.msg, W / 2, H * .66); X.restore(); }
  }
  const ideal = () => H * .42;
  function say(m) { S.msg = m; S.msgT = 1.2; }
  let hudKey = '';
  function hud() { const k = [S.you, S.rx, S.kicks, S.rkicks, S.turn].join('|'); if (k === hudKey) return; hudKey = k; stage.querySelector('#pkA').textContent = mode === 'targets' ? S.hits : S.you;
    if (vs) { stage.querySelector('#pkB').textContent = S.rx; const n = Math.max(S.kicks + (S.turn === 'you' ? 1 : 0), S.rkicks + 1); stage.querySelector('#pkN').textContent = n > KICKS ? 'Extra' : n + '/' + KICKS; }
    else stage.querySelector('#pkN').textContent = Math.min(KICKS, S.kicks + 1) + '/' + KICKS; }
  // ---- your kick
  function kick(u, v) {
    const res0 = outcome(u, v, 0, 0), uk = keeperPick(u, M.read), res = res0 === 'goal' || res0 === 'saved' ? outcome(u, v, uk, M.read) : res0;
    const tu = res === 'wide' ? u : Math.max(-1.25, Math.min(1.25, u)), tv = res === 'over' ? Math.min(1.5, v) : v;
    const who = TWO ? S.turn : 'you'; S.ball = { t: 0, dur: .5, tx: U2X(tu), ty: V2Y(Math.min(tv, 1.4)), v: tv, res, who, u, uk };
    S.keeper = { u: 0, v: 0, tu: Math.max(-.95, Math.min(.95, uk)), tv: Math.min(.8, Math.max(0, v - .1)), who: 'rx', t: 0 }; S.phase = 'fly'; if (who === 'you') S.kicks++;
    let hitT = false; if (mode === 'targets' && S.target && res === 'goal') hitT = Math.hypot(u - S.target[0], v - S.target[1]) < .3;
    S.ball.hitT = hitT; stage._penalty.last = { u, v, uk, res, hitT }; hud(); }
  function resolveYou() { const b = S.ball;
    if (b.res === 'goal') { if (mode === 'targets') { if (b.hitT) { S.hits++; say('Target!'); } else say('Goal, missed the target'); } else { S.you++; say('Goal!'); } S.net = 1; }
    else { say(b.res === 'saved' ? 'Saved by Relaxtay' : b.res === 'over' ? 'Over the bar' : b.res === 'wide' ? 'Wide' : 'Off the post'); }
    S.log.push(['you', b.res]); hud(); }
  // ---- Relaxtay's kick (you dive)
  function rxRunUp() { const r = Math.random(), side = r < .4 ? -1 : r < .8 ? 1 : 0, tell = Math.random() < .6 ? side : (Math.random() < .5 ? -1 : 1);
    S.shooter = { who: 'rx', t: 0, run: 1.3, side, lean: tell }; S.phase = 'runup'; S.dive = null; S.keeper = { u: 0, v: 0, tu: 0, tv: 0, who: 'you', t: 0 }; setBtns(true); }
  function rxStrike() { const sh = S.shooter, miss = Math.random() < .12, u = sh.side * (.55 + Math.random() * .3) + (sh.side === 0 ? (Math.random() - .5) * .3 : 0), v = .15 + Math.random() * .65;
    const res = miss ? (Math.random() < .5 ? 'wide' : 'over') : (S.dive !== null && S.dive === sh.side ? 'saved' : 'goal');
    S.ball = { t: 0, dur: .5, tx: U2X(miss && res === 'wide' ? (sh.side || 1) * 1.15 : u), ty: V2Y(res === 'over' ? 1.25 : v), v, res, who: 'rx' }; S.phase = 'fly';
    if (S.dive === null) S.dive = 0; S.keeper.tu = S.dive * .62; S.keeper.tv = .3; }
  function resolveRx() { const b = S.ball; if (b.res === 'goal') { S.rx++; say(TWO ? 'Goal!' : 'Relaxtay scores'); S.net = 1; } else say(TWO ? (b.res === 'saved' ? 'Saved by Relaxtay' : b.res === 'over' ? 'Over the bar' : b.res === 'wide' ? 'Wide' : 'Off the post') : b.res === 'saved' ? 'You saved it!' : 'Relaxtay missed!'); S.rkicks++; S.log.push(['rx', b.res]); hud(); }
  function setBtns(on) { CTL.querySelectorAll('button').forEach(b => { b.disabled = !on; b.classList.remove('on'); }); }
  function dive(d) { if (S.state !== 'play' || S.turn !== 'rx' || S.phase !== 'runup' || S.dive !== null) return; S.dive = d; S.keeper.t = .001; S.keeper.tu = d * .62; S.keeper.tv = .3; CTL.querySelector(`[data-d="${d}"]`).classList.add('on'); }
  CTL.addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (!b) return; e.preventDefault(); dive(+b.dataset.d); });
  // ---- flow
  function after() { S.ball = null; S.shooter = null;
    if (vs) {
      if (S.turn === 'you' && TWO) { S.turn = 'rx'; S.phase = 'aim'; S.keeper = { u: 0, v: 0, tu: 0, tv: 0, who: 'rx', t: 0 }; ctx.status(`Pass to ${PN[1]}: ${PN[1]}’s kick (${S.rkicks + 1} of ${KICKS}).`); }
      else if (S.turn === 'you') { S.turn = 'rx'; S.wait = .9; S.phase = 'wait'; ctx.status('Relaxtay shoots. Tap a side to dive.'); }
      else { S.turn = 'you'; setBtns(false); const r = S.kicks, rr_ = S.rkicks;
        if (r <= KICKS) { const leftY = KICKS - r, leftR = KICKS - rr_; if (S.you > S.rx + leftR || S.rx > S.you + leftY) return end(S.you > S.rx); if (r === KICKS && S.you !== S.rx) return end(S.you > S.rx); }
        else if (S.you !== S.rx) return end(S.you > S.rx);
        if (r >= KICKS + 5) return end(TWO ? null : false);
        S.phase = 'aim'; S.keeper = { u: 0, v: 0, tu: 0, tv: 0, who: 'rx', t: 0 }; ctx.status(TWO ? (r >= KICKS ? `Sudden death: ${PN[0]} kicks, then ${PN[1]}.` : `Pass to ${PN[0]}: ${PN[0]}’s kick (${r + 1} of ${KICKS}).`) : r >= KICKS ? 'Sudden death: score and hope Relaxtay misses.' : `Your kick (${r + 1} of ${KICKS}).`); }
      hud(); return; }
    const got = mode === 'targets' ? S.hits : S.you; if (got >= NEED) return end(true); if (got + (KICKS - S.kicks) < NEED) return end(false);
    S.phase = 'aim'; S.keeper = { u: 0, v: 0, tu: 0, tv: 0, who: 'rx', t: 0 }; newTarget(); ctx.status(`Kick ${S.kicks + 1} of ${KICKS}.`); hud(); }
  function update(dt) { S.t += dt; S.msgT = Math.max(0, S.msgT - dt); S.net = Math.max(0, S.net - dt * 1.5);
    const k = S.keeper; if (k.t > 0 || S.phase === 'fly') { k.t += dt; const a = Math.min(1, dt * 7); k.u += (k.tu - k.u) * a; k.v += (k.tv - k.v) * a; }
    if (S.state !== 'play') return;
    if (S.phase === 'wait') { S.wait -= dt; if (S.wait <= 0) rxRunUp(); }
    else if (S.phase === 'runup') { S.shooter.t += dt; if (S.shooter.t >= S.shooter.run) rxStrike(); }
    else if (S.phase === 'fly') { const b = S.ball; b.t += dt; if (b.t >= b.dur && !b.done) { b.done = true; b.hold = .9; b.who === 'you' ? resolveYou() : resolveRx(); } if (b.done) { b.hold -= dt; if (b.hold <= 0) after(); } } }
  let raf = 0, lastT = 0, done = false, destroyed = false; const fps = { n: 0, t: 0, frames: 0, slow: 0, last: 0, cost: 0 };
  function loop(t) { raf = 0; if (done) return; const dtr = lastT ? (t - lastT) / 1000 : 1 / 60; lastT = t; const dt = Math.min(1 / 30, dtr);
    fps.frames++; if (fps.last && t - fps.last > 25) fps.slow++; fps.last = t; fps.n++; fps.t += dtr; if (fps.t >= 1) { stage._penalty.fps = Math.round(fps.n / fps.t); fps.n = 0; fps.t = 0; }
    const c0 = performance.now(); update(dt); draw(); fps.cost = fps.cost * .95 + (performance.now() - c0) * .05; raf = requestAnimationFrame(loop); }
  function card(title, text) { OV.innerHTML = `<div class="pk-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><h3>${title}</h3><p>${text}</p></div>`; OV.style.display = ''; }
  function end(won) { if (S.state === 'over') return; S.state = 'over'; setBtns(false); hud(); const sc = (mode === 'targets' ? S.hits : S.you) * 100 + (vs ? (S.you - S.rx) * 50 : 0);
    if (TWO) { const tie = won === null || S.you === S.rx, w = S.you > S.rx ? PN[0] : PN[1], hi = Math.max(S.you, S.rx), lo = Math.min(S.you, S.rx); card(tie ? 'Draw' : w + ' wins!', `${hi} to ${lo}.`); ctx.status(tie ? `Draw, ${hi} to ${lo}.` : `${w} won the shootout ${hi} to ${lo}!`); setTimeout(() => !destroyed && (tie ? ctx.lose({ title: 'Draw', text: `${hi} to ${lo} after sudden death.` }) : ctx.win({ title: w + ' wins!', text: `${w} won the penalty shootout ${hi} to ${lo}. 2 players · just for fun.` })), 1100); return; }
    if (vs) { if (won) { card('You won the shootout!', `${S.you} to ${S.rx} against Relaxtay.`); ctx.status(`You won ${S.you} to ${S.rx}!`); setTimeout(() => !destroyed && ctx.win({ text: `You beat Relaxtay ${S.you} to ${S.rx} in the penalty shootout!`, score: sc }), 1100); }
      else { card('Relaxtay won', `${S.rx} to ${S.you}.`); ctx.status(`Relaxtay won ${S.rx} to ${S.you}.`); setTimeout(() => !destroyed && ctx.lose({ title: 'Relaxtay won', text: `Relaxtay won the shootout ${S.rx} to ${S.you}. Aim for the top corners, and watch which way Relaxtay leans before you dive.` }), 1100); } return; }
    const got = mode === 'targets' ? S.hits : S.you, what = mode === 'targets' ? 'targets' : 'goals';
    if (won) { card('Back of the net!', `${got} ${what} from ${S.kicks} kicks.`); ctx.status(`${got} ${what}!`); setTimeout(() => !destroyed && ctx.win({ text: `You scored ${got} ${what} past Relaxtay's keeper in ${S.kicks} kicks!`, score: sc }), 1100); }
    else { card('Not this time', `${got} of ${NEED} ${what}.`); ctx.status(`${got} of ${NEED} ${what}.`); setTimeout(() => !destroyed && ctx.lose({ title: 'Not this time', text: `You got ${got} of the ${NEED} ${what} you needed. Aim for the top corners: a medium-long swipe toward a post.` }), 1100); } }
  function start() { if (S.state !== 'ready') return; fitBox(true); OV.style.display = 'none'; S.state = 'play'; S.phase = 'aim'; lastT = 0; newTarget(); hud(); ctx.status(TWO ? `${PN[0]}’s kick (1 of ${KICKS}).` : vs ? `Your kick (1 of ${KICKS}).` : `Kick 1 of ${KICKS}.`); }
  stage.querySelector('#pkGo').addEventListener('click', start);
  // ---- swipe to shoot
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('.pk-card')) return; e.preventDefault(); if (S.state !== 'play') return;
    if (S.turn === 'rx' && !TWO) { const r = BOX.getBoundingClientRect(), x = (e.clientX - r.left) / r.width; dive(x < .36 ? -1 : x > .64 ? 1 : 0); return; }
    if (S.phase !== 'aim') return; S.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0, len: 0 }; try { BOX.setPointerCapture(e.pointerId); } catch (_) { } });
  BOX.addEventListener('pointermove', e => { const d = S.drag; if (!d || d.id !== e.pointerId) return; const sc = H / BOX.getBoundingClientRect().height; d.dx = (e.clientX - d.x) * sc; d.dy = (d.y - e.clientY) * sc; d.len = Math.hypot(d.dx, d.dy); });
  BOX.addEventListener('pointerup', e => { const d = S.drag; if (!d || d.id !== e.pointerId) return; S.drag = null; const sc = H / BOX.getBoundingClientRect().height, dx = (e.clientX - d.x) * sc, dy = (d.y - e.clientY) * sc;
    if (dy < 20) { if (Math.abs(dx) > 20 || dy < -20) say('Swipe up'); return; }
    const travel = G.by() - (G.top() + G.base()) / 2, aimX = G.bx() + dx / dy * travel, u = (aimX - W / 2) / ((G.gx1() - G.gx0()) / 2), v = Math.hypot(dx, dy) / ideal();
    kick(u, v); });
  BOX.addEventListener('pointercancel', () => { S.drag = null; });
  BOX.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
  const kd = e => { if ((e.key === 'Enter' || e.key === ' ') && S.state === 'ready') { e.preventDefault(); start(); }
    if (S.turn === 'rx') { if (e.key === 'ArrowLeft') dive(-1); else if (e.key === 'ArrowRight') dive(1); else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') dive(0); } };
  document.addEventListener('keydown', kd);
  ctx.status(TWO ? `A 2-player penalty shootout. Tap Kick off.` : vs ? `A penalty shootout with Relaxtay. Tap Kick off.` : `Score ${NEED} of ${KICKS}. Tap Kick off.`);
  if (TWO) import('../names.js' + new URL(import.meta.url).search).then(m => { if (destroyed) return; NMC = m.players(stage, { game: 'penalty', variant: V.id, seats: [{ name: PN[0], label: 'Kicks first', color: '#017785' }, { name: PN[1], label: 'Kicks second', color: '#0d1517' }], onNames: n => { PN[0] = n[0]; PN[1] = n[1]; m.paint(stage, PN); } }); });
  stage._penalty = { S, G, M, start, two: TWO, names: PN, dive, outcome, get W() { return W; }, get H() { return H; }, ideal, fps: 0, fpsStats: fps };
  LOGO.onload = draw; LOGOW.onload = draw; fitBox(false); size(); const onRz = () => fitBox(false); window.addEventListener('resize', onRz);
  raf = requestAnimationFrame(loop);
  return { destroy() { destroyed = true; done = true; if (NMC) NMC.destroy(); cancelAnimationFrame(raf); if (RO) RO.disconnect(); document.removeEventListener('keydown', kd); window.removeEventListener('resize', onRz); } };
}

function __rpSafeB() { /* fitscreen-20261108 */ try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }

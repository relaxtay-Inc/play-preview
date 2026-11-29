// Lake Fishing: cast into a Relaxtay lake, wait for a bite, then hold Reel without snapping the line (Nov 8 2026, newh-fishing).
// Catch and release: every fish goes back in the lake. A timed round against Relaxtay, who fishes from the boat across the lake.
// Normal rounds: catch more points than Relaxtay. Biggest catch: land a heavier fish than Relaxtay's biggest.
export const SPECIES = [
  { id: 'darter', name: 'Pond Darter', lb: [0.2, 0.5], pts: 10, d: [0.08, 0.38], pull: 0.22, len: 0.045, body: '#c9d1d2', fin: '#8d999c', w: 1 },
  { id: 'perch', name: 'Striped Perch', lb: [0.6, 1.3], pts: 20, d: [0.18, 0.52], pull: 0.34, len: 0.06, body: '#7cc4cc', fin: '#01606b', stripe: '#014b54', w: 1 },
  { id: 'trout', name: 'Silver Trout', lb: [1.5, 3.2], pts: 35, d: [0.32, 0.68], pull: 0.5, len: 0.08, body: '#eef2f3', fin: '#8d999c', spot: '#017785', w: 0.9 },
  { id: 'bass', name: 'Lake Bass', lb: [3.2, 5.4], pts: 55, d: [0.45, 0.82], pull: 0.64, len: 0.095, body: '#01606b', fin: '#014b54', belly: '#b3dde2', w: 0.7 },
  { id: 'cat', name: 'Whisker Catfish', lb: [5.5, 9.5], pts: 80, d: [0.66, 0.94], pull: 0.8, len: 0.12, body: '#3d4548', fin: '#0d1517', belly: '#8d999c', whisk: true, w: 0.5 },
  { id: 'legend', name: 'Lake Legend', lb: [10.5, 14.5], pts: 130, d: [0.8, 0.97], pull: 0.95, len: 0.15, body: '#d9eef0', fin: '#017785', spot: '#014b54', belly: '#ffffff', glow: true, w: 0.16 },
];
export const DIFF = {
  easy: { win: 1.7, run: 0.35, k: 1.5, reel: 0.25, ai: [12, 17], aiW: [3, 3, 2, 0.6, 0.2, 0], esc: 0.11, red: 0.8 },
  medium: { win: 1.3, run: 0.5, k: 2.0, reel: 0.21, ai: [11, 15], aiW: [2, 3, 3, 1.2, 0.4, 0.04], esc: 0.13, red: 0.82 },
  hard: { win: 1.0, run: 0.55, k: 2.3, reel: 0.23, ai: [9.5, 13], aiW: [1, 2, 3, 2, 0.8, 0.1], esc: 0.15, red: 0.84 },
};
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const TAU = Math.PI * 2, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export function mount(stage, ctx) {
  if (ctx.variant && ctx.variant.friend) { let F = null, dead = false; import('./fishing-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev3-fishing: Play on 2 devices (fishing-friend.js)
  const V = ctx.variant || {}, D = DIFF[V.diff] || DIFF.medium, BIG = V.mode === 'big', LAKE = V.lake || 'Lake Luxe Equine', ROUND = V.time || 90;
  const R = rng((Date.now() ^ (Math.random() * 1e9)) >>> 0);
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
  </style><div class="fi-wrap"><div class="fi-hud"><div><small>Time</small><b id="fiT">${fmt(ROUND)}</b></div><div><small>${BIG ? 'Your biggest' : 'You'}</small><b id="fiY">${BIG ? '-' : '0'}</b></div><div class="ai"><small>${BIG ? 'Relaxtay biggest' : 'Relaxtay'}</small><b id="fiA">${BIG ? '-' : '0'}</b></div></div>
  <div class="fi-box" id="fiBox"><canvas class="fi-c" id="fiC" aria-label="The lake. Tap the water to cast there."></canvas>
  <div class="fi-ov" id="fiO"><div class="fi-card"><img src="/play-preview/img/logo-white.png" alt="Relaxtay"><h3>${LAKE}</h3><p>${BIG ? `${fmt(ROUND)} to land a bigger fish than Relaxtay's biggest.` : `${fmt(ROUND)} to catch more points than Relaxtay.`}<br>Tap the water to cast. When the float dips, hold Reel. Let go when the line gets tight, or it snaps.</p><button class="fi-go" id="fiGo">Start fishing</button></div></div></div>
  <div class="fi-ctl"><button class="fi-reel wait" id="fiR" aria-label="Reel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M12 4v3M20 12h-3"/></svg><span id="fiRl">Tap the water to cast</span></button></div></div>`;
  function fmt(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  const C = stage.querySelector('#fiC'), X = C.getContext('2d'), OV = stage.querySelector('#fiO'), BOX = stage.querySelector('#fiBox'), RB = stage.querySelector('#fiR'), RL = stage.querySelector('#fiRl');
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo.png';
  let W = 0, H = 0, dpr = 1;
  const SURF = 0.3, BOT = 0.97, TIP = { x: 0.2, y: 0.17 }, SHORE = { x: 0.25, d: 0.02 }, AIT = { x: 0.83, y: 0.215 };
  const wy = d => (SURF + d * (BOT - SURF)) * H, wx = x => x * W;
  // ---- state
  const S = { state: 'ready', t: ROUND, you: 0, ai: 0, youBig: 0, aiBig: 0, caught: [], aiCaught: [], phase: 'idle', lure: null, fish: [], hooked: null, tension: 0, dist: 0, dist0: 1, run: 0, runT: 0, holding: false, msg: '', msgT: 0, pops: [], aiNext: 0, aiBob: 0, biteT: 0, nib: 0, waitT: 0, snaps: 0, lost: 0, splash: [] };
  const pick = ws => { let tot = ws.reduce((a, b) => a + b, 0), r = R() * tot; for (let i = 0; i < ws.length; i++) { r -= ws[i]; if (r <= 0) return i; } return 0; };
  function newFish(sp, x) { const s = SPECIES[sp], dir = R() < .5 ? -1 : 1; return { sp, s, x: x ?? (0.3 + R() * 0.68), d: s.d[0] + R() * (s.d[1] - s.d[0]), dir, v: 0.025 + R() * 0.03, wig: R() * TAU, st: 'swim', cool: 0, lb: +(s.lb[0] + R() * (s.lb[1] - s.lb[0])).toFixed(1) }; }
  function stock() { const want = [3, 3, 2, 2, 1, V.diff === 'easy' ? 0 : 1]; S.fish = []; want.forEach((n, sp) => { for (let i = 0; i < n; i++) S.fish.push(newFish(sp)); }); if (V.diff === 'easy' || R() < .5) S.fish.push(newFish(5)); }
  stock();
  S.aiNext = D.ai[0] * .6 + R() * 2;
  function say(m, t = 1.6) { S.msg = m; S.msgT = t; }
  function setBtn() {
    const p = S.phase; RB.classList.toggle('wait', p === 'idle' || p === 'cast' || p === 'nibble' || S.state !== 'run'); RB.classList.toggle('bite', p === 'bite'); RB.classList.toggle('on', S.holding && p === 'fight');
    RL.textContent = S.state !== 'run' ? 'Tap the water to cast' : p === 'idle' ? 'Tap the water to cast' : p === 'cast' ? 'Casting…' : p === 'wait' ? 'Waiting… tap to reel in' : p === 'nibble' ? 'Nibble… wait for the dip' : p === 'bite' ? 'Bite! Hold Reel' : p === 'fight' ? (S.tension > D.red ? 'Too tight! Let go' : S.holding ? 'Reeling…' : 'Hold to reel') : 'Nice!'; }
  function cast(x, d) {
    if (S.state !== 'run' || (S.phase !== 'idle' && S.phase !== 'wait')) return false;
    x = clamp(x, 0.32, 0.72); d = clamp(d, 0.05, 0.95);
    S.lure = { x, d, sx: TIP.x, fly: 0, sink: 0, bob: 0 }; S.phase = 'cast'; S.waitT = 0; S.fish.forEach(f => { if (f.st !== 'swim') f.st = 'swim'; }); setBtn(); return true; }
  function reelIn() { if (S.phase === 'wait' || S.phase === 'nibble') { if (S.phase === 'nibble') { say('Too early! Wait for the float to dip.'); spook(); } S.phase = 'idle'; S.lure = null; setBtn(); } }
  function spook() { S.fish.forEach(f => { if (f.st === 'nib' || f.st === 'go') { f.st = 'swim'; f.cool = 3; f.dir = R() < .5 ? -1 : 1; } }); }
  function hook() { const f = S.fish.find(f => f.st === 'nib'); if (!f) return; f.st = 'hooked'; S.hooked = f; S.phase = 'fight'; S.tension = .25; S.run = 0; S.runT = 1 + R() * 1.5; S.dist0 = Math.hypot(S.lure.x - SHORE.x, (S.lure.d - SHORE.d) * .8); S.dist = S.dist0; say('Hooked! Hold Reel', 1); setBtn(); }
  function landed() { const f = S.hooked, s = f.s, pts = s.pts + Math.round(f.lb * 2); S.you += pts; S.youBig = Math.max(S.youBig, f.lb); S.caught.push({ sp: s.name, lb: f.lb, pts }); S.pops.push({ x: SHORE.x + .05, y: SURF * .95, t: 0, txt: BIG ? f.lb + ' lb' : '+' + pts });
    say(`${s.name} · ${f.lb} lb${BIG ? '' : ' · +' + pts}. Released!`, 2.4); S.splash.push({ x: SHORE.x + .02, t: 0 }); S.rel = { s, lb: f.lb, t: 0 };
    const i = S.fish.indexOf(f); S.fish.splice(i, 1); S.fish.push(newFish(f.sp, R() < .5 ? .95 : .4)); S.hooked = null; S.lure = null; S.phase = 'idle'; S.tension = 0; setBtn(); }
  function lostFish(why) { const f = S.hooked; if (f) { f.st = 'swim'; f.cool = 4; f.dir = 1; f.d = clamp(f.d, f.s.d[0], f.s.d[1]); } S.hooked = null; S.lure = null; S.phase = 'idle'; S.tension = 0; S.lost++; if (why === 'snap') S.snaps++; say(why === 'snap' ? 'Snap! The line was too tight. Let go when it turns red.' : 'It got away! Keep reeling when the line is loose.', 2.4); setBtn(); }
  function aiCatch() { const sp = pick(D.aiW), s = SPECIES[sp], lb = +(s.lb[0] + R() * (s.lb[1] - s.lb[0])).toFixed(1), pts = s.pts + Math.round(lb * 2); S.ai += pts; S.aiBig = Math.max(S.aiBig, lb); S.aiCaught.push({ sp: s.name, lb, pts }); S.pops.push({ x: AIT.x + .02, y: SURF * .9, t: 0, txt: BIG ? lb + ' lb' : '+' + pts, ai: 1 }); S.splash.push({ x: AIT.x + .04, t: 0 }); S.aiBob = 1; }
  // ---- update
  function update(dt) {
    if (S.state !== 'run') return;
    S.t -= dt; if (S.t <= 0) { S.t = 0; return end(); }
    if (S.msgT > 0) S.msgT -= dt;
    S.aiNext -= dt; if (S.aiNext <= 0) { aiCatch(); S.aiNext = D.ai[0] + R() * (D.ai[1] - D.ai[0]); }
    if (S.aiBob > 0) S.aiBob = Math.max(0, S.aiBob - dt * 1.2);
    for (const p of S.pops) p.t += dt; S.pops = S.pops.filter(p => p.t < 1.6); for (const p of S.splash) p.t += dt; S.splash = S.splash.filter(p => p.t < .8);
    if (S.rel) { S.rel.t += dt; if (S.rel.t > 2.4) S.rel = null; }
    const L = S.lure;
    if (S.phase === 'cast') { L.fly += dt / .55; if (L.fly >= 1) { L.fly = 1; L.sink += dt / .7; if (L.fly === 1 && L.sink - dt / .7 <= 0) S.splash.push({ x: L.x, t: 0 }); if (L.sink >= 1) { L.sink = 1; S.phase = 'wait'; setBtn(); } } }
    if (S.phase === 'wait' || S.phase === 'nibble') { S.waitT += dt; L.bob += dt; }
    // fish swim, notice the lure, nibble, bite
    for (const f of S.fish) {
      f.wig += dt * (f.st === 'hooked' ? 18 : 6); if (f.cool > 0) f.cool -= dt;
      if (f.st === 'swim') { f.x += f.dir * f.v * dt; if (f.x < 0.3) f.dir = 1; if (f.x > 0.99) f.dir = -1; f.d += Math.sin(f.wig * .21) * .004 * dt * 10; f.d = clamp(f.d, f.s.d[0], f.s.d[1]);
        if (S.phase === 'wait' && f.cool <= 0 && !S.fish.some(o => o.st === 'go' || o.st === 'nib')) { const dd = Math.hypot(f.x - L.x, (f.d - L.d) * .8), near = .1 + f.s.len, chance = dd < near ? 2.2 : (S.waitT > 2 && dd < .36 ? 1.2 : S.waitT > 4 ? 1 : 0); if (chance && R() < chance * dt) f.st = 'go'; } }
      else if (f.st === 'go') { const dx = L.x - f.x, dd = (L.d - f.d); f.dir = dx < 0 ? -1 : 1; const m = Math.hypot(dx, dd); if (m < .012 + f.s.len * .45) { f.st = 'nib'; S.phase = 'nibble'; S.nib = .5 + R() * 1.0; setBtn(); } else { f.x += dx / m * .14 * dt; f.d += dd / m * .14 * dt; } }
      else if (f.st === 'nib') { f.x = L.x - f.dir * f.s.len * .45; f.d = L.d + Math.sin(f.wig) * .004;
        if (S.phase === 'nibble') { S.nib -= dt; if (S.nib <= 0) { S.phase = 'bite'; S.biteT = D.win; setBtn(); } }
        else if (S.phase === 'bite') { S.biteT -= dt; if (S.biteT <= 0) { f.st = 'swim'; f.cool = 3; S.phase = 'wait'; S.waitT = 0; say('Too slow, it swam off. Hold Reel as soon as the float dips.', 2.2); setBtn(); } } }
    }
    if (S.phase === 'fight') {
      const f = S.hooked, pull = f.s.pull; S.runT -= dt;
      if (S.run > 0) { S.run -= dt; if (S.run <= 0) { S.runT = (2.6 - pull) * (0.7 + R() * .9); } } else if (S.runT <= 0) { S.run = .6 + R() * (.5 + pull * .9); say(f.s.pull > .45 ? 'It is running! Let go!' : 'It is pulling!', 1); }
      const runK = S.run > 0 ? D.run * (0.5 + pull) : 0;
      const target = S.holding ? .22 + .5 * pull + runK : .04 + runK * .25;
      const k = target > S.tension ? D.k : 3.4; S.tension += (target - S.tension) * Math.min(1, k * dt);
      if (S.holding) S.dist -= D.reel * (1 - pull * .45) * (S.run > 0 ? .25 : 1) * dt; else S.dist += (.03 + pull * D.esc + (S.run > 0 ? .1 : 0)) * dt;
      if (S.tension >= 1) return lostFish('snap');
      if (S.dist > S.dist0 + .14 || S.dist > .85) return lostFish('away');
      if (S.dist <= .045) return landed();
      const fr = S.dist / S.dist0; f.x = SHORE.x + (L.x - SHORE.x) * fr + Math.sin(f.wig * .5) * .01; f.d = SHORE.d + (L.d - SHORE.d) * fr + .02; f.dir = -1;
      setBtn();
    }
  }
  // ---- drawing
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
  let tAnim = 0;
  function draw() {
    if (!W) return; X.setTransform(dpr, 0, 0, dpr, 0, 0);
    const sy = SURF * H;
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
    // fish
    for (const f of S.fish) fishShape(f, wx(f.x), wy(f.d), Math.max(.9, Math.min(1.25, 700 / Math.max(400, W))));
    // dock + you
    const dw = W * .24, dy = sy - 4; X.fillStyle = '#3d4548'; for (let i = 0; i < 3; i++) X.fillRect(W * (.04 + i * .085), dy, Math.max(6, W * .012), H * .16);
    X.fillStyle = '#8d999c'; X.fillRect(0, dy - 10, dw, 12); X.fillStyle = '#5b676a'; for (let i = 0; i < 8; i++) X.fillRect(i * dw / 8, dy - 10, 2, 12);
    const ps = Math.max(26, Math.min(48, H * .07)); person(W * .13, dy - 10, ps, '#017785', '#ffffff');
    // rod
    const tip = { x: wx(TIP.x), y: TIP.y * H }; const bend = S.phase === 'fight' ? S.tension * 26 : 0;
    X.strokeStyle = '#0d1517'; X.lineWidth = 3.2; X.lineCap = 'round'; X.beginPath(); X.moveTo(W * .135, dy - 10 - ps * .7); X.quadraticCurveTo(tip.x - 20, tip.y - 6 + bend * .4, tip.x, tip.y + bend); X.stroke();
    // Relaxtay's boat on the right
    const bx = wx(AIT.x), byy = sy + 4 + Math.sin(tAnim * 1.3) * 2; X.fillStyle = '#0d1517'; X.beginPath(); X.moveTo(bx - W * .07, byy - 10); X.lineTo(bx + W * .08, byy - 10); X.lineTo(bx + W * .06, byy + 8); X.lineTo(bx - W * .055, byy + 8); X.fill();
    X.fillStyle = '#fff'; X.font = `800 ${Math.max(9, Math.min(12, W / 70))}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.fillText('RELAXTAY', bx, byy + 3);
    person(bx - W * .01, byy - 10, ps * .8, '#3d4548', '#0d1517');
    const at = { x: bx - W * .09, y: byy - ps * 1.5 }; X.strokeStyle = '#0d1517'; X.lineWidth = 2.6; X.beginPath(); X.moveTo(bx - W * .005, byy - 10 - ps * .55); X.lineTo(at.x, at.y + S.aiBob * 14); X.stroke();
    const abx = bx - W * .15, aby = sy + 2 + Math.sin(tAnim * 2) * 1.5 + S.aiBob * 8; X.strokeStyle = 'rgba(13,21,23,.55)'; X.lineWidth = 1; X.beginPath(); X.moveTo(at.x, at.y + S.aiBob * 14); X.lineTo(abx, aby); X.stroke(); bobber(abx, aby, .8);
    // your line, float and lure
    const Lr = S.lure;
    if (Lr) {
      const lx = wx(TIP.x + (Lr.x - TIP.x) * Lr.fly), arc = Math.sin(Lr.fly * Math.PI) * H * .14, ly0 = TIP.y * H + (sy - TIP.y * H) * Lr.fly - arc;
      if (Lr.fly < 1) { X.strokeStyle = 'rgba(13,21,23,.6)'; X.lineWidth = 1.2; X.beginPath(); X.moveTo(tip.x, tip.y); X.lineTo(lx, ly0); X.stroke(); bobber(lx, ly0, 1); }
      else {
        let fx = wx(Lr.x), fd = Lr.d * Lr.sink; if (S.phase === 'fight' && S.hooked) { fx = wx(S.hooked.x) + S.hooked.dir * S.hooked.s.len * W * .5; fd = S.hooked.d - .02; }
        const dip = S.phase === 'bite' ? 12 : S.phase === 'nibble' ? Math.max(0, Math.sin(tAnim * 14)) * 4 : S.phase === 'fight' ? 8 : 0;
        const fly = sy - 4 + dip + Math.sin(tAnim * 2.2) * 1.5, flx = S.phase === 'fight' ? fx : wx(Lr.x);
        X.strokeStyle = S.phase === 'fight' && S.tension > D.red ? '#e5484d' : 'rgba(13,21,23,.65)'; X.lineWidth = S.phase === 'fight' ? 1.4 + S.tension * 1.4 : 1.2;
        X.beginPath(); X.moveTo(tip.x, tip.y + bend); X.quadraticCurveTo((tip.x + flx) / 2, Math.min(fly, tip.y + bend) + (S.phase === 'fight' ? (1 - S.tension) * 30 : 30), flx, fly); X.stroke();
        X.strokeStyle = 'rgba(255,255,255,.7)'; X.lineWidth = 1; X.beginPath(); X.moveTo(flx, fly); X.lineTo(fx, wy(fd)); X.stroke();
        if (S.phase !== 'fight') { X.fillStyle = '#ffffff'; X.beginPath(); X.arc(fx, wy(fd), 4, 0, TAU); X.fill(); X.strokeStyle = '#0d1517'; X.lineWidth = 1.5; X.beginPath(); X.arc(fx + 3, wy(fd) + 4, 4, 0, Math.PI); X.stroke(); }
        if (S.phase !== 'fight' || S.tension < .9) bobber(flx, fly, 1, S.phase === 'bite');
        if (S.phase === 'bite') { X.strokeStyle = 'rgba(255,255,255,.9)'; X.lineWidth = 2.5; for (let k = 0; k < 2; k++) { const rr2 = 10 + ((tAnim * 40 + k * 14) % 28); X.globalAlpha = 1 - rr2 / 40; X.beginPath(); X.ellipse(flx, sy, rr2 * 1.6, rr2 * .45, 0, 0, TAU); X.stroke(); } X.globalAlpha = 1; }
      }
    }
    for (const p of S.splash) { X.strokeStyle = `rgba(255,255,255,${1 - p.t / .8})`; X.lineWidth = 2.5; const r = 6 + p.t * 40; X.beginPath(); X.ellipse(wx(p.x), sy, r * 1.5, r * .4, 0, 0, TAU); X.stroke(); }
    // tension bar
    if (S.phase === 'fight') {
      const bw = Math.min(W * .62, 460), bh2 = 22, bxx = (W - bw) / 2, byy2 = H - 44;
      X.fillStyle = 'rgba(255,255,255,.92)'; rr(bxx - 8, byy2 - 26, bw + 16, bh2 + 34, 14); X.fill();
      X.fillStyle = '#0d1517'; X.font = `800 13px Manrope,system-ui,sans-serif`; X.textAlign = 'left'; X.fillText('LINE TENSION', bxx, byy2 - 9); X.textAlign = 'right'; X.fillStyle = S.tension > D.red ? '#e5484d' : '#5b676a'; X.fillText(S.tension > D.red ? 'too tight!' : S.run > 0 ? 'it is running' : 'ok', bxx + bw, byy2 - 9);
      X.fillStyle = '#e9eded'; rr(bxx, byy2, bw, bh2, 9); X.fill(); X.fillStyle = 'rgba(229,72,77,.25)'; X.fillRect(bxx + bw * D.red, byy2, bw * (1 - D.red), bh2);
      const red = S.tension > D.red; X.fillStyle = red ? '#e5484d' : '#017785'; rr(bxx, byy2, Math.max(10, bw * clamp(S.tension, 0, 1)), bh2, 9); X.fill();
      X.strokeStyle = '#e5484d'; X.lineWidth = 2; X.beginPath(); X.moveTo(bxx + bw * D.red, byy2 - 3); X.lineTo(bxx + bw * D.red, byy2 + bh2 + 3); X.stroke();
      // distance meter (how far the fish still is)
      X.fillStyle = '#ffffff'; X.font = `800 13px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.fillText(`${S.hooked.s.name}${S.hooked.s.pull > .6 ? ' (big one!)' : ''} · ${Math.max(0, Math.round(S.dist * 60))} m to the dock`, W / 2, byy2 - 36);
    }
    // pops
    for (const p of S.pops) { X.globalAlpha = 1 - p.t / 1.6; X.fillStyle = p.ai ? '#0d1517' : '#ffffff'; X.strokeStyle = p.ai ? '#ffffff' : '#014b54'; X.lineWidth = 4; X.font = `800 ${Math.max(18, W / 30)}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; const yy = p.y * H - p.t * 40; X.strokeText(p.txt, wx(p.x), yy); X.fillText(p.txt, wx(p.x), yy); } X.globalAlpha = 1;
    // message
    if (S.msgT > 0 && S.msg) { X.font = `800 ${Math.max(14, Math.min(19, W / 36))}px Manrope,system-ui,sans-serif`; const tw = X.measureText(S.msg).width + 28, mx = Math.min(W - 12 - tw / 2, Math.max(12 + tw / 2, W / 2)); X.globalAlpha = Math.min(1, S.msgT * 3); X.fillStyle = 'rgba(13,21,23,.82)'; rr(mx - tw / 2, sy + 14, tw, 38, 19); X.fill(); X.fillStyle = '#fff'; X.textAlign = 'center'; X.fillText(S.msg, mx, sy + 39); X.globalAlpha = 1; }
    // released fish jumping back in
    if (S.rel) { const t = S.rel.t, k = Math.min(1, t / 1.1), x = wx(SHORE.x + .03 + k * .16), y = sy - Math.sin(k * Math.PI) * H * .12; if (t < 1.2) { fishShape({ s: S.rel.s, dir: 1, wig: t * 10, st: 'swim' }, x, y, 1); } }
    // small logo in the corner + lake name
    if (LOGO.complete && LOGO.naturalWidth) { const lw = Math.min(104, W * .2), lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.drawImage(LOGO, W - lw - 12, 12, lw, lh); }
    X.fillStyle = '#014b54'; X.font = `400 ${Math.max(15, Math.min(22, W / 34))}px Gilda,Georgia,serif`; X.textAlign = 'left'; X.fillText(LAKE, 12, 26);
  }
  function bobber(x, y, s, hot) { X.fillStyle = hot ? '#0d1517' : '#ffffff'; X.beginPath(); X.arc(x, y, 6 * s, Math.PI, TAU); X.fill(); X.fillStyle = '#017785'; X.beginPath(); X.arc(x, y, 6 * s, 0, Math.PI); X.fill(); X.strokeStyle = '#0d1517'; X.lineWidth = 1.2; X.beginPath(); X.arc(x, y, 6 * s, 0, TAU); X.stroke(); X.beginPath(); X.moveTo(x, y - 6 * s); X.lineTo(x, y - 11 * s); X.stroke(); }
  function hud() { stage.querySelector('#fiT').textContent = fmt(S.t); stage.querySelector('#fiY').textContent = BIG ? (S.youBig ? S.youBig + ' lb' : '-') : S.you; stage.querySelector('#fiA').textContent = BIG ? (S.aiBig ? S.aiBig + ' lb' : '-') : S.ai; }
  function size() { const r = C.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, r.width); H = Math.max(200, r.height); C.width = Math.round(W * dpr); C.height = Math.round(H * dpr); draw(); }
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(C);
  function fitBox(scrollNow) { const top = document.querySelector('.top'), tab = document.querySelector('.tabbar'), topH = top ? top.getBoundingClientRect().height : 0,
      tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, wrap = BOX.parentElement, hudH = wrap.firstElementChild.getBoundingClientRect().height,
      ctlH = wrap.lastElementChild.getBoundingClientRect().height, vh = window.innerHeight, STE = document.getElementById('status'), stOff = STE ? Math.max(0, Math.min(80, wrap.getBoundingClientRect().top - STE.getBoundingClientRect().top)) : 0, fixed = stOff + hudH + ctlH + 20 + 14;
    const avail = vh - topH - tabH - fixed, natural = vh - Math.max(tabH, __rpSafeB()) - (wrap.getBoundingClientRect().top + window.scrollY) - fixed + stOff, cap = Math.min(980, BOX.getBoundingClientRect().width * 1.25);
    const h = Math.max(260, Math.min(cap, natural)); BOX.style.height = Math.round(h) + 'px';
    if (scrollNow) { const wt = wrap.getBoundingClientRect().top; if (wt + fixed + h > vh - tabH + 2 || wt - stOff < topH) window.scrollTo({ top: Math.max(0, window.scrollY + wt - stOff - topH - 6), behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' }); } }
  let raf = 0, lastT = 0, done = false, done2 = false, paused = false;
  const fps = { n: 0, t: 0, last: 0, worst: 0, slow: 0 };
  function loop(t) { raf = 0; if (done || paused) return; const dtr = lastT ? Math.min(.05, (t - lastT) / 1000) : 0; lastT = t; tAnim += dtr;
    if (fps.last) { const gap = t - fps.last; fps.worst = Math.max(fps.worst, gap); if (gap > 25) fps.slow++; } fps.last = t; fps.n++; fps.t += dtr; if (fps.t >= 1) { API.fps = Math.round(fps.n / fps.t); fps.n = 0; fps.t = 0; }
    if (!API.sim) update(dtr); hud(); draw(); if (!done) raf = requestAnimationFrame(loop); }
  function card(title, text, btn) { OV.innerHTML = `<div class="fi-card"><img src="/play-preview/img/logo-white.png" alt="Relaxtay"><h3>${title}</h3><p>${text}</p>${btn ? `<button class="fi-go" id="fiRes">${btn}</button>` : ''}</div>`; OV.style.display = ''; }
  function end() {
    if (S.state === 'over') return; S.state = 'over'; S.phase = 'idle'; S.holding = false; setBtn(); hud(); draw();
    const n = S.caught.length, list = n ? `${n} fish caught and released` : 'No fish this time';
    const won = BIG ? S.youBig > S.aiBig : S.you > S.ai, tie = BIG ? S.youBig === S.aiBig : S.you === S.ai;
    const line = BIG ? `Your biggest ${S.youBig || 0} lb vs Relaxtay's ${S.aiBig} lb.` : `You ${S.you} points, Relaxtay ${S.ai}.`;
    if (won) { card('You won!', `${line}<br>${list}.`); ctx.status(line);
      setTimeout(() => !done2 && ctx.win({ text: `You out-fished Relaxtay at ${LAKE}! ${line} ${list}, all back in the lake.`, score: BIG ? Math.round(S.youBig * 10) : S.you }), 1300); }
    else { const tt = tie ? 'A tie!' : 'Relaxtay wins'; card(tie ? 'A tie!' : 'So close!', `${line}<br>${list}.`); ctx.status(line);
      setTimeout(() => !done2 && ctx.lose({ title: tie ? 'Draw' : tt, text: `${line} Cast deep for bigger fish, hold Reel when the float dips, and let go when the line turns red.` }), 1300); }
    done = true; }
  function start() { if (S.state !== 'ready') return; fitBox(true); OV.style.display = 'none'; S.state = 'run'; lastT = 0; ctx.status(BIG ? 'Land the biggest fish before time runs out.' : 'Catch more points than Relaxtay before time runs out.'); setBtn(); raf = raf || requestAnimationFrame(loop); }
  stage.querySelector('#fiGo').addEventListener('click', start);
  // ---- input
  const pos = e => { const r = C.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }; };
  const holds = new Set();
  const press = id => { holds.add(id); if (S.phase === 'bite') hook(); S.holding = S.phase === 'fight' && holds.size > 0; setBtn(); };
  const release = id => { holds.delete(id); S.holding = S.phase === 'fight' && holds.size > 0; setBtn(); };
  RB.addEventListener('pointerdown', e => { e.preventDefault(); if (S.state === 'ready') return start(); if (S.state !== 'run') return; try { RB.setPointerCapture(e.pointerId); } catch (_) { }
    if (S.phase === 'idle') { cast(.45 + R() * .2, .35 + R() * .3); return; } if (S.phase === 'wait' || S.phase === 'nibble') { reelIn(); return; } press('b' + e.pointerId); });
  const rbUp = e => release('b' + e.pointerId); RB.addEventListener('pointerup', rbUp); RB.addEventListener('pointercancel', rbUp); RB.addEventListener('lostpointercapture', rbUp);
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('.fi-card')) return; e.preventDefault(); if (S.state !== 'run') return; const p = pos(e);
    if ((S.phase === 'idle' || S.phase === 'wait') && p.y > SURF + .02) { cast(p.x, (p.y - SURF) / (BOT - SURF)); return; }
    try { BOX.setPointerCapture(e.pointerId); } catch (_) { } press('w' + e.pointerId); });
  const bxUp = e => release('w' + e.pointerId); BOX.addEventListener('pointerup', bxUp); BOX.addEventListener('pointercancel', bxUp);
  BOX.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); RB.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); RB.addEventListener('contextmenu', e => e.preventDefault());
  const kd = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (e.repeat) return; if (S.state === 'ready') return start(); if (S.phase === 'idle') cast(.5, .5); else if (S.phase === 'wait') reelIn(); else press('k'); } };
  const ku = e => { if (e.key === ' ' || e.key === 'Enter') release('k'); };
  document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
  const vis = () => { if (document.hidden && S.state === 'run') { paused = true; holds.clear(); S.holding = false; card('Paused', 'The fish will wait for you.', 'Keep fishing'); OV.querySelector('#fiRes').addEventListener('click', () => { paused = false; OV.style.display = 'none'; lastT = 0; raf = raf || requestAnimationFrame(loop); }); } };
  document.addEventListener('visibilitychange', vis);
  ctx.status(BIG ? `Biggest catch at ${LAKE}: land a heavier fish than Relaxtay. Tap Start fishing.` : `Fish ${LAKE} against Relaxtay for ${fmt(ROUND)}. Tap Start fishing.`);
  const API = { S, D, SPECIES, cast, reelIn, start, update, press, release, sim: false, get state() { return S.state; }, get phase() { return S.phase; }, fps: 0, fpsStats: fps, TIP, SURF, BOT };
  stage._fishing = API;
  LOGO.onload = draw; fitBox(false); size(); const onRz = () => fitBox(false); window.addEventListener('resize', onRz);
  return { destroy() { done = true; done2 = true; cancelAnimationFrame(raf); if (RO) RO.disconnect(); document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); document.removeEventListener('visibilitychange', vis); window.removeEventListener('resize', onRz); } };
}

function __rpSafeB() { /* fitscreen-20261108 */ try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }

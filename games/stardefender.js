// Star Defender: a vertical space shooter over the desert at night. Drag anywhere to fly your teal ship; it fires by itself.
// Clear waves of geometric drones and drifting rocks, catch power-ups, and beat the Relaxtay mothership that comes every 3rd wave.
export const GW = 100, GH = 150;
export const LEVELS = {
  quick:  { waves: 3, lives: 4, eSpeed: .8, eFire: .55, bSpeed: 34, hp: .8, boss: 60 },
  easy:   { waves: 6, lives: 4, eSpeed: .85, eFire: .6, bSpeed: 36, hp: .9, boss: 70 },
  medium: { waves: 6, lives: 3, eSpeed: 1, eFire: 1, bSpeed: 47, hp: 1, boss: 95 },
  hard:   { waves: 9, lives: 3, eSpeed: 1.2, eFire: 1.25, bSpeed: 52, hp: 1.25, boss: 120 },
};
export function mount(stage, ctx) {
  const V = ctx.variant || {}, LV = V.level || 'medium', L = LEVELS[LV] || LEVELS.medium, HOUSE = V.house || 'Desert Dunes', NW = V.waves || L.waves;
  stage.innerHTML = `<style>
  .sd-wrap{display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none}
  .sd-hud{display:flex;gap:8px}.sd-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .sd-hud b{font-size:18px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.sd-hud small{font-weight:700;color:var(--muted);font-size:12px}
  .sd-box{position:relative;width:100%;height:clamp(320px,calc(100svh - 330px),1180px);border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#0d1517;touch-action:none}
  .sd-c{display:block;width:100%;height:100%;touch-action:none}
  .sd-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(13,21,23,.45)}
  .sd-card{background:#fff;border-radius:22px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(0,0,0,.4);text-align:center;width:min(92%,430px)}
  .sd-card img{width:min(62%,220px);height:auto;display:block;margin:0 auto 10px}
  .sd-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:4px 0 6px}.sd-card p{margin:0 0 14px;color:var(--ink2);font-size:15px;line-height:1.4}
  .sd-card .k{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--brand);margin-bottom:2px}
  .sd-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  @media (max-width:600px){.sd-hud b{font-size:16px}.sd-hud div{padding:5px 8px}.sd-hud small{font-size:11px}}
  </style><div class="sd-wrap"><div class="sd-hud"><div><small>Score</small><b id="sdS">0</b></div><div><small>Wave</small><b id="sdW">1/${NW}</b></div><div><small>Ships</small><b id="sdL"></b></div></div>
  <div class="sd-box" id="sdBox"><canvas class="sd-c" id="sdC" aria-label="Night sky over the desert. Drag anywhere to fly your teal ship. It fires by itself."></canvas>
  <div class="sd-ov" id="sdO"><div class="sd-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="k">Night sky over ${HOUSE}</div><h3>Star Defender</h3><p>Put your finger anywhere and drag: your teal ship follows and fires by itself.<br>Clear ${NW} waves of drones and space rocks. Every 3rd wave the big Relaxtay mothership arrives. Catch the power-ups and dodge the shots.</p><button class="sd-go" id="sdGo">Launch</button></div></div></div></div>`;
  const C = stage.querySelector('#sdC'), X = C.getContext('2d'), OV = stage.querySelector('#sdO'), BOX = stage.querySelector('#sdBox');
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
  const STARS = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), z: Math.random() }));
  const S = { state: 'ready', score: 0, wave: 0, lives: L.lives, t: 0, ship: { x: 50, y: 130, inv: 0, shield: 0, dbl: 0, rapid: 0 }, fireT: 0, bullets: [], eb: [], foes: [], pups: [], fx: [], floats: [], queue: [], waveT: 0, msg: '', msgT: 0, boss: null, kills: 0, hitsTaken: 0, between: 0, scroll: 0 };
  const tx = x => ox + x * sc, ty = y => oy + y * sc;
  function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
  let BG = null;
  function bake() { if (!W) return; BG = document.createElement('canvas'); BG.width = C.width; BG.height = C.height; const B = BG.getContext('2d'); B.setTransform(dpr, 0, 0, dpr, 0, 0);
    const g = B.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#05090a'); g.addColorStop(.6, '#0d1517'); g.addColorStop(1, '#014b54'); B.fillStyle = g; B.fillRect(0, 0, W, H);
    // moon
    const mx = tx(78), my = ty(22), mr = sc * 7; B.fillStyle = 'rgba(255,255,255,.06)'; B.beginPath(); B.arc(mx, my, mr * 1.9, 0, 7); B.fill(); B.fillStyle = '#e8eeef'; B.beginPath(); B.arc(mx, my, mr, 0, 7); B.fill(); B.fillStyle = '#c9d1d3'; for (const [a, b, c] of [[-.3, -.2, .18], [.35, .25, .14], [.05, .45, .1]]) { B.beginPath(); B.arc(mx + a * mr, my + b * mr, c * mr, 0, 7); B.fill(); }
    // desert ridge silhouettes
    B.fillStyle = '#014b54'; B.beginPath(); B.moveTo(0, H); for (let x = 0; x <= W; x += 8) B.lineTo(x, ty(138) + Math.sin(x / sc * .09) * sc * 3 + Math.sin(x / sc * .23) * sc * 1.2); B.lineTo(W, H); B.fill();
    B.fillStyle = '#05090a'; B.beginPath(); B.moveTo(0, H); for (let x = 0; x <= W; x += 8) B.lineTo(x, ty(144) + Math.sin(x / sc * .13 + 2) * sc * 2.4); B.lineTo(W, H); B.fill();
    // saguaro cacti on the ridge
    B.strokeStyle = '#05090a'; B.lineCap = 'round'; for (const cx of [14, 63, 90]) { const bx = tx(cx), by = ty(143); B.lineWidth = sc * 1.6; B.beginPath(); B.moveTo(bx, by); B.lineTo(bx, by - sc * 9); B.stroke(); B.lineWidth = sc * 1.1; B.beginPath(); B.moveTo(bx, by - sc * 4); B.lineTo(bx - sc * 2.6, by - sc * 4); B.lineTo(bx - sc * 2.6, by - sc * 7); B.moveTo(bx, by - sc * 5.5); B.lineTo(bx + sc * 2.4, by - sc * 5.5); B.lineTo(bx + sc * 2.4, by - sc * 8); B.stroke(); }
    if (LOGOW.complete && LOGOW.naturalWidth) { const lw = Math.min(W * .3, 200), lh = lw * LOGOW.naturalHeight / LOGOW.naturalWidth; B.globalAlpha = .55; B.drawImage(LOGOW, W / 2 - lw / 2, H - lh - sc * 1.2, lw, lh); B.globalAlpha = 1; } }
  // ---- waves: a list of spawn events (time, kind, x, pattern)
  function buildWave(n) { const q = [], k = n % 3 === 0; let t = .8;
    if (k) { q.push({ t: 1.2, boss: true }); return q; }
    const lv = Math.ceil(n / 3), rows = 2 + Math.min(3, lv);
    for (let r = 0; r < rows; r++) { const kind = r === 0 && n > 1 ? 'hex' : ['dart', 'dart', 'diamond', 'hex'][Math.floor(Math.random() * (2 + Math.min(2, lv)))], cnt = kind === 'hex' ? 3 + Math.min(2, lv - 1) : 4 + Math.min(2, lv);
      const side = Math.random() < .5 ? -1 : 1;
      for (let i = 0; i < cnt; i++) q.push({ t: t + i * .32, kind, x: 14 + (72 / (cnt - 1)) * i, side, row: r, slot: 18 + r * 13 });
      t += cnt * .32 + 1.4; if (Math.random() < .55 + lv * .1) { const rx = rnd(12, 88); q.push({ t: t - .7, kind: 'rock', x: rx }); } }
    for (let i = 0; i < 1 + lv; i++) q.push({ t: rnd(2, t), kind: 'rock', x: rnd(10, 90) });
    return q.sort((a, b) => a.t - b.t); }
  function spawnFoe(e) { const sp = L.eSpeed;
    if (e.boss) { const hp = Math.round(L.boss * (1 + (S.wave / 3 - 1) * .35)); S.boss = { x: 50, y: -24, ty: 26, r: 15, hp, max: hp, pts: 0, t: 0, fire: 1.6, phase: 0, dir: 1, kind: 'boss', flash: 0 }; S.foes.push(S.boss); say('The Relaxtay mothership!', 1.6); return; }
    const base = { dart: { r: 3.6, hp: 1, pts: 50 }, diamond: { r: 3.8, hp: 2, pts: 80 }, hex: { r: 4.4, hp: 3, pts: 120 }, rock: { r: rnd(3.8, 6), hp: 0, pts: 60 } }[e.kind];
    const hp = e.kind === 'rock' ? Math.round(base.r / 1.6) : Math.max(1, Math.round(base.hp * L.hp));
    const f = { kind: e.kind, x: e.x, y: -8, hx: e.x, slotY: e.slot || 30, r: base.r, hp, max: hp, pts: base.pts, t: 0, sp, side: e.side || 1, fire: rnd(1.2, 3.2) / L.eFire, rot: Math.random() * 7, vr: rnd(-1.2, 1.2), flash: 0, dive: 0, vx: rnd(-4, 4), state: 'in' };
    S.foes.push(f); }
  function nextWave() { S.wave++; if (S.wave > NW) return; S.queue = buildWave(S.wave); S.waveT = 0; hud(); say(S.wave % 3 === 0 ? `Wave ${S.wave}: mothership` : `Wave ${S.wave}`, 1.2); ctx.status(S.wave % 3 === 0 ? 'The mothership! Watch its shots and keep firing.' : `Wave ${S.wave} of ${NW}. Drag to fly, your ship fires by itself.`); }
  function say(m, t = 1.1) { S.msg = m; S.msgT = t; }
  function hud() { stage.querySelector('#sdS').textContent = S.score.toLocaleString('en-US'); stage.querySelector('#sdW').textContent = Math.min(NW, Math.max(1, S.wave)) + '/' + NW; stage.querySelector('#sdL').textContent = '▲'.repeat(Math.max(0, S.lives)) || '–'; }
  function burst(x, y, n, c, v = 30) { for (let i = 0; i < n; i++) { const a = Math.random() * 7, s = rnd(v * .3, v); S.fx.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, r: rnd(.4, 1.1), life: rnd(.3, .7), max: .7, c: c || (Math.random() < .5 ? '#ffffff' : '#2bb3c0') }); } }
  function shotAt(f, ang, spd) { S.eb.push({ x: f.x, y: f.y + f.r * .6, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, r: 1.25 }); }
  function hitShip() { const s = S.ship; if (s.inv > 0) return; if (s.shield > 0) { s.shield = 0; s.inv = .8; burst(s.x, s.y, 14, '#2bb3c0'); say('Shield used', .7); return; }
    S.lives--; S.hitsTaken++; s.inv = 2.2; s.dbl = 0; s.rapid = 0; burst(s.x, s.y, 26, '#ffffff', 40); hud(); if (S.lives <= 0) return end(false); say(S.lives === 1 ? 'Last ship!' : 'Ship hit', .9); }
  function kill(f) { f.dead = true; S.kills++; S.score += f.pts * (S.ship.dbl > 0 ? 1 : 1); burst(f.x, f.y, f.kind === 'boss' ? 60 : 16, null, f.kind === 'boss' ? 60 : 30); if (f.pts) S.floats.push({ x: f.x, y: f.y, txt: '+' + f.pts, life: .8 });
    if (f.kind !== 'rock' && f.kind !== 'boss' && Math.random() < (f.kind === 'hex' ? .3 : .08)) S.pups.push({ x: f.x, y: f.y, k: ['dbl', 'shield', 'rapid'][Math.floor(Math.random() * 3)], t: 0 });
    hud(); }
  function update(dt) { S.msgT = Math.max(0, S.msgT - dt); S.scroll += dt;
    for (const p of S.fx) { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .96; p.vy *= .96; } S.fx = S.fx.filter(p => p.life > 0);
    for (const f of S.floats) { f.life -= dt; f.y -= 10 * dt; } S.floats = S.floats.filter(f => f.life > 0);
    if (S.state !== 'play') return; S.t += dt; const s = S.ship;
    s.inv = Math.max(0, s.inv - dt); s.dbl = Math.max(0, s.dbl - dt); s.rapid = Math.max(0, s.rapid - dt);
    // ship eases toward the finger target
    s.x += (s.tx - s.x) * Math.min(1, dt * 22); s.y += (s.ty - s.y) * Math.min(1, dt * 22); s.x = Math.max(4, Math.min(GW - 4, s.x)); s.y = Math.max(60, Math.min(GH - 8, s.y));
    // auto fire
    S.fireT -= dt; if (S.fireT <= 0) { S.fireT = s.rapid > 0 ? .1 : .17; const d = s.dbl > 0; if (d) { S.bullets.push({ x: s.x - 2.6, y: s.y - 4, vx: -6 }, { x: s.x + 2.6, y: s.y - 4, vx: 6 }); } S.bullets.push({ x: s.x, y: s.y - 5, vx: 0 }); }
    for (const b of S.bullets) { b.y -= 150 * dt; b.x += b.vx * dt; } S.bullets = S.bullets.filter(b => b.y > -6 && !b.dead);
    // spawns
    if (S.between > 0) { S.between -= dt; if (S.between <= 0) nextWave(); }
    else { S.waveT += dt; while (S.queue.length && S.queue[0].t <= S.waveT) spawnFoe(S.queue.shift()); }
    // foes
    for (const f of S.foes) { f.t += dt; f.flash = Math.max(0, f.flash - dt * 4);
      if (f.kind === 'boss') { if (f.y < f.ty) f.y += 18 * dt; else { f.x += f.dir * (12 + S.wave) * dt * L.eSpeed; if (f.x > 80) f.dir = -1; if (f.x < 20) f.dir = 1; f.y = f.ty + Math.sin(f.t * .8) * 4; }
        f.fire -= dt * L.eFire; if (f.fire <= 0 && f.y >= f.ty - 1) { f.phase++; const n = f.phase % 3;
          if (n === 0) { for (let i = 0; i < 10; i++) shotAt(f, Math.PI * (.12 + .76 * i / 9), L.bSpeed * .8); f.fire = 1.8; }
          else if (n === 1) { const a = Math.atan2(s.y - f.y, s.x - f.x); for (const o of [-.22, 0, .22]) shotAt(f, a + o, L.bSpeed * 1.05); f.fire = 1.2; }
          else { for (let i = 0; i < 6; i++) shotAt(f, Math.PI / 2 + Math.sin(f.t * 3 + i) * .7, L.bSpeed * .9); f.fire = 1.5; } }
        continue; }
      if (f.kind === 'rock') { f.y += (12 + f.r * .5) * f.sp * dt; f.x += f.vx * dt; f.rot += f.vr * dt; if (f.x < f.r || f.x > GW - f.r) f.vx *= -1; continue; }
      if (f.state === 'in') { f.y += 40 * f.sp * dt; f.x = f.hx + Math.sin(f.t * 3) * 6 * f.side; if (f.y >= f.slotY) { f.state = 'hold'; f.t = 0; } }
      else if (f.state === 'hold') { f.y = f.slotY + Math.sin(f.t * 1.6 + f.hx) * 2.5; f.x = f.hx + Math.sin(f.t * .9) * 9 * f.side;
        if (f.kind === 'dart' && f.t > rnd(4, 9)) f.state = 'swoop'; if (f.kind === 'diamond' && f.t > rnd(2.5, 6)) { f.state = 'dive'; f.dvx = (s.x - f.x) / 3; } }
      else if (f.state === 'swoop') { f.y += 34 * f.sp * dt; f.x += Math.sin(f.t * 4) * 30 * dt; }
      else if (f.state === 'dive') { f.y += 52 * f.sp * dt; f.x += f.dvx * dt; }
      if (f.y > GH + 8) { f.dead = true; continue; }
      if (f.state !== 'in' && (f.kind === 'hex' || f.kind === 'diamond')) { f.fire -= dt; if (f.fire <= 0) { f.fire = rnd(1.8, 4) / L.eFire; shotAt(f, Math.atan2(s.y - f.y, s.x - f.x) + rnd(-.12, .12), L.bSpeed); } } }
    for (const f of S.foes) if (f.kind === 'rock' && f.y > GH + 8) f.dead = true;
    // bullets vs foes
    for (const b of S.bullets) for (const f of S.foes) { if (f.dead || b.dead) continue; const r = f.r + 1; if (Math.abs(b.x - f.x) < r && Math.abs(b.y - f.y) < r && Math.hypot(b.x - f.x, b.y - f.y) < r) { b.dead = true; if (f.y < 2 && f.kind !== 'boss') continue; f.hp--; f.flash = 1; burst(b.x, b.y, 3, '#ffffff', 14); if (f.hp <= 0) { kill(f); if (f.kind === 'boss') { S.boss = null; S.score += 1000; S.floats.push({ x: f.x, y: f.y + 8, txt: '+1,000 mothership', life: 1.4 }); hud(); } } } }
    // enemy shots
    for (const b of S.eb) { b.x += b.vx * dt; b.y += b.vy * dt; if (Math.hypot(b.x - s.x, b.y - s.y) < b.r + 2.2) { b.dead = true; hitShip(); if (S.state !== 'play') return; } }
    S.eb = S.eb.filter(b => !b.dead && b.y < GH + 4 && b.y > -6 && b.x > -6 && b.x < GW + 6);
    for (const f of S.foes) { if (f.dead) continue; if (Math.hypot(f.x - s.x, f.y - s.y) < f.r + 2.6) { if (f.kind !== 'boss') { f.hp = 0; kill(f); } hitShip(); if (S.state !== 'play') return; } }
    S.foes = S.foes.filter(f => !f.dead);
    for (const p of S.pups) { p.t += dt; p.y += 16 * dt; if (Math.hypot(p.x - s.x, p.y - s.y) < 5.5) { p.dead = true; if (p.k === 'dbl') { s.dbl = 12; say('Double shot', .8); } else if (p.k === 'rapid') { s.rapid = 9; say('Rapid fire', .8); } else { s.shield = 1; say('Shield on', .8); } S.score += 50; hud(); } }
    S.pups = S.pups.filter(p => !p.dead && p.y < GH + 4);
    // wave cleared?
    if (S.between <= 0 && !S.queue.length && !S.foes.length) { S.score += 200; S.floats.push({ x: 50, y: 70, txt: 'Wave clear +200', life: 1.2 }); hud();
      if (S.wave >= NW) return end(true); S.between = 1.6; }
  }
  function poly(x, y, r, n, rot) { X.beginPath(); for (let i = 0; i < n; i++) { const a = rot + i / n * Math.PI * 2; i ? X.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r) : X.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } X.closePath(); }
  function drawShip() { const s = S.ship; if (s.inv > 0 && Math.floor(s.inv * 10) % 2) return; const x = tx(s.x), y = ty(s.y), u = sc;
    const fl = 1 + Math.sin(S.t * 40) * .25; X.fillStyle = 'rgba(43,179,192,.6)'; X.beginPath(); X.moveTo(x - u * 1.4, y + u * 3.4); X.lineTo(x, y + u * (6 + 2.4 * fl)); X.lineTo(x + u * 1.4, y + u * 3.4); X.fill();
    X.fillStyle = '#017785'; X.strokeStyle = '#ffffff'; X.lineWidth = Math.max(1.2, u * .35);
    X.beginPath(); X.moveTo(x, y - u * 5.2); X.lineTo(x + u * 4.6, y + u * 3.6); X.lineTo(x + u * 1.6, y + u * 2.6); X.lineTo(x, y + u * 3.8); X.lineTo(x - u * 1.6, y + u * 2.6); X.lineTo(x - u * 4.6, y + u * 3.6); X.closePath(); X.fill(); X.stroke();
    X.fillStyle = '#ffffff'; X.beginPath(); X.ellipse(x, y - u * .6, u * 1.1, u * 2, 0, 0, 7); X.fill();
    if (s.dbl > 0 || s.rapid > 0) { X.fillStyle = '#2bb3c0'; X.fillRect(x - u * 4.2, y + u * 1.6, u * 1, u * 1.6); X.fillRect(x + u * 3.2, y + u * 1.6, u * 1, u * 1.6); }
    if (s.shield > 0) { X.strokeStyle = 'rgba(43,179,192,.85)'; X.lineWidth = Math.max(1.5, u * .5); X.beginPath(); X.arc(x, y, u * 7, 0, 7); X.stroke(); X.fillStyle = 'rgba(43,179,192,.12)'; X.fill(); } }
  function drawFoe(f) { const x = tx(f.x), y = ty(f.y), r = f.r * sc, wf = f.flash > .3;
    if (f.kind === 'rock') { X.fillStyle = wf ? '#ffffff' : '#6b7679'; X.strokeStyle = '#2b3437'; X.lineWidth = Math.max(1, sc * .35); X.beginPath(); for (let i = 0; i < 9; i++) { const a = f.rot + i / 9 * 7, rr2 = r * (.78 + ((i * 37) % 10) / 40); i ? X.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2) : X.moveTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } X.closePath(); X.fill(); X.stroke();
      X.fillStyle = 'rgba(13,21,23,.35)'; X.beginPath(); X.arc(x + Math.cos(f.rot) * r * .3, y + Math.sin(f.rot) * r * .3, r * .22, 0, 7); X.fill(); return; }
    if (f.kind === 'dart') { X.fillStyle = wf ? '#ffffff' : '#a7b1b3'; X.strokeStyle = '#ffffff'; X.lineWidth = Math.max(1, sc * .3); X.beginPath(); X.moveTo(x, y + r); X.lineTo(x + r, y - r * .8); X.lineTo(x, y - r * .3); X.lineTo(x - r, y - r * .8); X.closePath(); X.fill(); X.stroke(); X.fillStyle = '#0d1517'; X.beginPath(); X.arc(x, y - r * .1, r * .25, 0, 7); X.fill(); return; }
    if (f.kind === 'diamond') { X.fillStyle = wf ? '#ffffff' : '#0d1517'; X.strokeStyle = '#2bb3c0'; X.lineWidth = Math.max(1.4, sc * .45); poly(x, y, r, 4, f.t * 2); X.fill(); X.stroke(); X.fillStyle = '#2bb3c0'; X.beginPath(); X.arc(x, y, r * .25, 0, 7); X.fill(); return; }
    if (f.kind === 'hex') { X.fillStyle = wf ? '#ffffff' : '#014b54'; X.strokeStyle = '#ffffff'; X.lineWidth = Math.max(1.4, sc * .45); poly(x, y, r, 6, Math.PI / 6); X.fill(); X.stroke(); X.strokeStyle = '#2bb3c0'; poly(x, y, r * .5, 6, Math.PI / 6 + f.t); X.stroke();
      if (f.max > 1) { X.fillStyle = 'rgba(255,255,255,.25)'; X.fillRect(x - r, y - r - sc * 1.6, r * 2, sc * .7); X.fillStyle = '#ffffff'; X.fillRect(x - r, y - r - sc * 1.6, r * 2 * f.hp / f.max, sc * .7); } return; }
    if (f.kind === 'boss') { X.save(); X.translate(x, y); X.fillStyle = 'rgba(43,179,192,.10)'; X.beginPath(); X.arc(0, 0, r * 1.5, 0, 7); X.fill();
      X.fillStyle = wf ? '#ffffff' : '#0d1517'; X.strokeStyle = '#ffffff'; X.lineWidth = Math.max(2, sc * .6); poly(0, 0, r, 6, Math.PI / 6); X.fill(); X.stroke();
      X.strokeStyle = '#2bb3c0'; X.lineWidth = Math.max(1.5, sc * .45); poly(0, 0, r * .72, 6, Math.PI / 6 + f.t * .6); X.stroke();
      for (let i = 0; i < 6; i++) { const a = f.t * .6 + i / 6 * 7; X.fillStyle = '#017785'; X.beginPath(); X.arc(Math.cos(a) * r * .86, Math.sin(a) * r * .86, sc * 1.2, 0, 7); X.fill(); }
      X.fillStyle = '#017785'; X.beginPath(); X.arc(0, 0, r * .42, 0, 7); X.fill();
      if (LOGOW.complete && LOGOW.naturalWidth) { const lw = r * .74, lh = lw * LOGOW.naturalHeight / LOGOW.naturalWidth; X.drawImage(LOGOW, -lw / 2, -lh / 2, lw, lh); }
      X.restore(); } }
  function drawPup(p) { const x = tx(p.x), y = ty(p.y), r = sc * 2.8, k = { dbl: '2×', rapid: 'R', shield: 'S' }[p.k]; X.fillStyle = 'rgba(43,179,192,.25)'; X.beginPath(); X.arc(x, y, r * (1.5 + Math.sin(p.t * 6) * .2), 0, 7); X.fill();
    X.fillStyle = '#ffffff'; X.strokeStyle = '#017785'; X.lineWidth = Math.max(1.5, sc * .5); X.beginPath(); X.arc(x, y, r, 0, 7); X.fill(); X.stroke(); X.fillStyle = '#017785'; X.font = `800 ${Math.max(10, sc * 2.6)}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(k, x, y + 1); }
  function draw() { if (!W) return; X.setTransform(1, 0, 0, 1, 0, 0); if (BG) X.drawImage(BG, 0, 0); X.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (const st of STARS) { const y = ((st.y * H + S.scroll * (8 + st.z * 30) * sc * .4) % (H * .92)); X.fillStyle = `rgba(255,255,255,${.25 + st.z * .6})`; X.fillRect(st.x * W, y, 1 + st.z * 1.5, 1 + st.z * 1.5); }
    for (const p of S.pups) drawPup(p);
    for (const f of S.foes) drawFoe(f);
    X.fillStyle = '#ffffff'; for (const b of S.bullets) { X.fillRect(tx(b.x) - sc * .35, ty(b.y) - sc * 1.6, sc * .7, sc * 3.2); }
    X.fillStyle = '#2bb3c0'; for (const b of S.bullets) { X.fillRect(tx(b.x) - sc * .18, ty(b.y) - sc * 1.2, sc * .36, sc * 1.4); }
    for (const b of S.eb) { X.fillStyle = 'rgba(255,255,255,.22)'; X.beginPath(); X.arc(tx(b.x), ty(b.y), b.r * sc * 1.9, 0, 7); X.fill(); X.fillStyle = '#ffffff'; X.beginPath(); X.arc(tx(b.x), ty(b.y), b.r * sc, 0, 7); X.fill(); X.fillStyle = '#a7b1b3'; X.beginPath(); X.arc(tx(b.x), ty(b.y), b.r * sc * .45, 0, 7); X.fill(); }
    if (S.state !== 'ready') drawShip();
    for (const p of S.fx) { X.globalAlpha = Math.max(0, p.life / p.max); X.fillStyle = p.c; X.beginPath(); X.arc(tx(p.x), ty(p.y), p.r * sc, 0, 7); X.fill(); } X.globalAlpha = 1;
    X.textAlign = 'center'; X.textBaseline = 'middle';
    for (const f of S.floats) { X.globalAlpha = Math.min(1, f.life * 2); X.font = `800 ${Math.max(11, sc * 2.8)}px Manrope,system-ui,sans-serif`; X.lineWidth = 4; X.strokeStyle = 'rgba(5,9,10,.85)'; X.strokeText(f.txt, tx(f.x), ty(f.y)); X.fillStyle = '#ffffff'; X.fillText(f.txt, tx(f.x), ty(f.y)); } X.globalAlpha = 1;
    if (S.boss) { const b = S.boss, bw = GW * sc * .6; X.fillStyle = 'rgba(255,255,255,.18)'; rr(W / 2 - bw / 2, ty(4), bw, sc * 1.8, sc * .9); X.fill(); X.fillStyle = '#2bb3c0'; rr(W / 2 - bw / 2, ty(4), bw * Math.max(0, b.hp) / b.max, sc * 1.8, sc * .9); X.fill();
      X.font = `800 ${Math.max(10, sc * 2.2)}px Manrope,system-ui,sans-serif`; X.fillStyle = '#ffffff'; X.fillText('RELAXTAY MOTHERSHIP', W / 2, ty(8.6)); }
    const s = S.ship; if (S.state === 'play' && (s.dbl > 0 || s.rapid > 0)) { X.font = `800 ${Math.max(10, sc * 2.4)}px Manrope,system-ui,sans-serif`; X.fillStyle = '#2bb3c0'; X.textAlign = 'left'; X.fillText((s.dbl > 0 ? 'Double ' + Math.ceil(s.dbl) + 's  ' : '') + (s.rapid > 0 ? 'Rapid ' + Math.ceil(s.rapid) + 's' : ''), tx(3), ty(GH - 3)); X.textAlign = 'center'; }
    if (S.msgT > 0 && S.msg) { X.font = `800 ${W < 500 ? 16 : 20}px Manrope,system-ui,sans-serif`; const mw = X.measureText(S.msg).width + 36, mh = W < 500 ? 38 : 46, my = ty(56) - mh / 2; X.globalAlpha = Math.min(1, S.msgT * 3); X.fillStyle = 'rgba(255,255,255,.92)'; rr(W / 2 - mw / 2, my, mw, mh, mh / 2); X.fill(); X.fillStyle = '#0d1517'; X.fillText(S.msg, W / 2, my + mh / 2 + 1); X.globalAlpha = 1; } }
  let raf = 0, lastT = 0, done = false, destroyed = false; const fps = { n: 0, t: 0, frames: 0, slow: 0, last: 0, cost: 0 };
  function loop(t) { raf = 0; if (done) return; const dtr = lastT ? (t - lastT) / 1000 : 1 / 60; lastT = t; const dt = Math.min(1 / 30, dtr);
    fps.frames++; if (fps.last && t - fps.last > 25) fps.slow++; fps.last = t; fps.n++; fps.t += dtr; if (fps.t >= 1) { api.fps = Math.round(fps.n / fps.t); fps.n = 0; fps.t = 0; }
    const c0 = performance.now(); update(dt); draw(); fps.cost = fps.cost * .95 + (performance.now() - c0) * .05; raf = requestAnimationFrame(loop); }
  function card(title, text) { OV.innerHTML = `<div class="sd-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="k">Night sky over ${HOUSE}</div><h3>${title}</h3><p>${text}</p></div>`; OV.style.display = ''; }
  function end(won) { if (S.state === 'over') return; S.state = 'over'; hud(); draw(); const sc2 = S.score.toLocaleString('en-US');
    if (won) { card('The sky is safe!', `You cleared all ${NW} waves with ${sc2} points.`); ctx.status(`You cleared all ${NW} waves! ${sc2} points.`);
      setTimeout(() => !destroyed && ctx.win({ text: `You cleared all ${NW} waves of Star Defender over ${HOUSE} with ${sc2} points and ${S.lives} ship${S.lives === 1 ? '' : 's'} left!`, score: S.score }), 1100); }
    else { card('Out of ships', `You reached wave ${S.wave} of ${NW} with ${sc2} points.`); ctx.status(`Out of ships on wave ${S.wave}.`);
      setTimeout(() => !destroyed && ctx.lose({ title: 'Out of ships', text: `You reached wave ${S.wave} of ${NW}. Keep moving side to side, stay low on the screen, and grab the shield (S) when it drops.` }), 1100); } }
  function start() { if (S.state !== 'ready') return; fitBox(true); OV.style.display = 'none'; S.state = 'play'; lastT = 0; S.ship.tx = S.ship.x; S.ship.ty = S.ship.y; S.between = .9; hud(); ctx.status('Drag anywhere to fly. Your ship fires by itself.'); raf = raf || requestAnimationFrame(loop); }
  stage.querySelector('#sdGo').addEventListener('click', start);
  // ---- input: drag anywhere; the ship moves with your finger (offset, so your finger never hides it)
  let pid = null, d0 = null; const pt = (cx, cy) => { const r = C.getBoundingClientRect(); return [(cx - r.left - ox) / sc, (cy - r.top - oy) / sc]; };
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('.sd-card')) return; e.preventDefault(); pid = e.pointerId; const [x, y] = pt(e.clientX, e.clientY); d0 = { x, y, sx: S.ship.tx ?? S.ship.x, sy: S.ship.ty ?? S.ship.y }; try { BOX.setPointerCapture(e.pointerId); } catch (_) { } });
  BOX.addEventListener('pointermove', e => { if (pid !== e.pointerId || !d0) return; const [x, y] = pt(e.clientX, e.clientY); S.ship.tx = Math.max(4, Math.min(GW - 4, d0.sx + (x - d0.x) * 1.15)); S.ship.ty = Math.max(60, Math.min(GH - 8, d0.sy + (y - d0.y) * 1.15)); });
  const up = e => { if (e.pointerId === pid) { pid = null; d0 = null; } }; BOX.addEventListener('pointerup', up); BOX.addEventListener('pointercancel', up);
  BOX.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); BOX.addEventListener('touchstart', e => { if (!e.target.closest('.sd-card')) e.preventDefault(); }, { passive: false });
  const keys = {}; const kd = e => { if ((e.key === 'Enter' || e.key === ' ') && S.state === 'ready') { e.preventDefault(); start(); } if (e.key.startsWith('Arrow')) { keys[e.key] = 1; e.preventDefault(); } }, ku = e => { delete keys[e.key]; };
  document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
  setInterval(() => { if (S.state !== 'play') return; const k = 2.2; if (keys.ArrowLeft) S.ship.tx -= k; if (keys.ArrowRight) S.ship.tx += k; if (keys.ArrowUp) S.ship.ty -= k; if (keys.ArrowDown) S.ship.ty += k; S.ship.tx = Math.max(4, Math.min(GW - 4, S.ship.tx)); S.ship.ty = Math.max(60, Math.min(GH - 8, S.ship.ty)); }, 30);
  ctx.status(`Star Defender: ${NW} waves over ${HOUSE}. Tap Launch.`);
  S.ship.tx = S.ship.x; S.ship.ty = S.ship.y;
  const api = stage._stardefender = { S, L, NW, start, tick: n => { for (let i = 0; i < n && S.state === 'play'; i++) update(1 / 60); }, toScreen: (x, y) => { const r = C.getBoundingClientRect(); return [r.left + ox + x * sc, r.top + oy + y * sc]; }, fps: 0, fpsStats: fps };
  LOGOW.onload = () => { bake(); draw(); }; fitBox(false); size(); const onRz = () => fitBox(false); window.addEventListener('resize', onRz);
  raf = requestAnimationFrame(loop);
  return { destroy() { destroyed = true; done = true; cancelAnimationFrame(raf); if (RO) RO.disconnect(); document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); window.removeEventListener('resize', onRz); } };
}

function __rpSafeB() { /* fitscreen-20261108 */ try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }

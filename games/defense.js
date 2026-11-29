// Resort Defense: keep the cartoon trouble away from a Relaxtay house (Nov 8 2026, newh-defense). Tap a lawn square to place
// sprinklers, fans or umbrellas, tap a tower to upgrade it. 10 waves per map: bouncing beach balls, tumbleweeds, rain clouds and
// mischievous little robots. No animals. Win by getting through all 10 waves with at least one heart left.
export const MAPS = {
  oasis: { name: 'Desert Oasis', path: [[1, -1], [1, 3], [7, 3], [7, 7], [2, 7], [2, 10], [4, 10], [4, 11.4]], pool: [[4, 0, 3, 2]], palms: [[0, 0], [8, 1], [0, 9], [8, 10], [5, 5]] },
  fantasy: { name: 'Fantasy Resort', path: [[7, -1], [7, 2], [1, 2], [1, 5], [6, 5], [6, 8], [2, 8], [2, 10], [4, 10], [4, 11.4]], pool: [[2, 3, 3, 1]], palms: [[0, 0], [8, 6], [0, 10], [8, 10], [4, 7]] },
  mirage: { name: 'Mirage Peak Manor', path: [[-1, 2], [6, 2], [6, 6], [2, 6], [2, 9], [4, 9], [4, 11.4]], pool: [[0, 4, 1, 1], [7, 8, 2, 2]], palms: [[8, 0], [0, 0], [8, 4], [4, 4], [0, 10]] },
};
export const TOWERS = {
  sprinkler: { name: 'Sprinkler', cost: 50, up: [60, 90], range: 1.55, dmg: 5, rate: 1.0, area: true, slow: 0.5, strong: ['robot', 'weed'] },
  fan: { name: 'Fan', cost: 70, up: [70, 110], range: 2.9, dmg: 7, rate: 1.35, push: 0.12, strong: ['cloud', 'storm'] },
  umbrella: { name: 'Umbrella', cost: 60, up: [65, 100], range: 1.3, dmg: 17, rate: 0.9, strong: ['ball', 'bigball'] },
};
const LV = { dmg: [1, 1.75, 2.7], range: [0, 0.25, 0.5], rate: [1, 1.15, 1.3] };
export const FOES = {
  ball: { name: 'Beach ball', sp: 1.25, hp: 14, gold: 6, r: .3 },
  weed: { name: 'Tumbleweed', sp: 1.9, hp: 8, gold: 5, r: .27 },
  cloud: { name: 'Rain cloud', sp: 0.8, hp: 34, gold: 9, r: .36 },
  robot: { name: 'Little robot', sp: 1.05, hp: 26, gold: 8, r: .3, armor: 2 },
  bigball: { name: 'Giant beach ball', sp: 0.8, hp: 170, gold: 40, r: .48, hearts: 3 },
  storm: { name: 'Big storm cloud', sp: 0.55, hp: 440, gold: 80, r: .55, hearts: 4 },
};
export const WAVES = [
  [['ball', 8, .9]], [['ball', 6, .9], ['weed', 4, .6]], [['weed', 10, .5], ['ball', 3, .9]], [['cloud', 6, 1.2], ['ball', 4, .8]],
  [['bigball', 1, 1], ['ball', 4, .8], ['weed', 4, .5]], [['robot', 6, 1], ['weed', 6, .5]], [['cloud', 8, 1.1], ['robot', 6, .9]],
  [['weed', 8, .45], ['ball', 6, .6], ['robot', 4, .8]], [['robot', 10, .8], ['cloud', 8, 1]], [['storm', 1, 1], ['robot', 6, .9], ['cloud', 6, 1], ['bigball', 1, 1]],
];
export const DIFFS = { kids: { hearts: 20, coins: 170, hp: 0.85, gold: 1.1 }, easy: { hearts: 15, coins: 150, hp: 1.05, gold: 1 }, medium: { hearts: 12, coins: 130, hp: 1.25, gold: 0.95 }, hard: { hearts: 12, coins: 140, hp: 1.3, gold: 0.95 } };
const COLS = 9, ROWS = 12, TAU = Math.PI * 2, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export function buildMap(M) {
  const P = M.path, segs = []; let total = 0;
  for (let i = 0; i < P.length - 1; i++) { const [x0, y0] = P[i], [x1, y1] = P[i + 1], L = Math.hypot(x1 - x0, y1 - y0); segs.push({ x0, y0, x1, y1, L, s: total }); total += L; }
  const grid = []; for (let r = 0; r < ROWS; r++) { grid.push(new Array(COLS).fill(0)); }
  for (const s of segs) { const n = Math.ceil(s.L * 4); for (let k = 0; k <= n; k++) { const x = Math.round(s.x0 + (s.x1 - s.x0) * k / n), y = Math.round(s.y0 + (s.y1 - s.y0) * k / n); if (y >= 0 && y < ROWS && x >= 0 && x < COLS) grid[y][x] = 1; } }
  for (const [x, y, w, h] of M.pool || []) for (let r = y; r < y + h; r++) for (let c = x; c < x + w; c++) if (grid[r] && grid[r][c] === 0) grid[r][c] = 2;
  for (const [x, y] of M.palms || []) if (grid[y] && grid[y][x] === 0) grid[y][x] = 3;
  for (let c = 3; c <= 5; c++) grid[11][c] = 4;   // the house
  const at = d => { d = clamp(d, 0, total); let s = segs[segs.length - 1]; for (const g of segs) if (d <= g.s + g.L) { s = g; break; } const f = (d - s.s) / (s.L || 1); return [s.x0 + (s.x1 - s.x0) * f, s.y0 + (s.y1 - s.y0) * f]; };
  // how much path each lawn square can cover (used for hints and by the test player)
  const spots = []; for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (grid[r][c] === 0) { let cov = 0; for (let d = 0; d < total; d += .25) { const [x, y] = at(d); if (Math.hypot(x - c, y - r) < 1.6) cov++; } spots.push({ c, r, cov }); }
  spots.sort((a, b) => b.cov - a.cov);
  return { segs, total, grid, at, spots };
}
export function mount(stage, ctx) {
  const V = ctx.variant || {}, M = MAPS[V.map] || MAPS.oasis, DF = DIFFS[V.diff] || DIFFS.medium, MAP = buildMap(M), NW = WAVES.length;
  stage.innerHTML = `<style>
  .td-wrap{display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none}
  .td-hud{display:flex;gap:8px}.td-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .td-hud b{font-size:18px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.td-hud small{font-weight:700;color:var(--muted);font-size:12px}
  .td-hud .hl b{color:#0d1517}.td-hud .hl.low b{color:#e5484d}
  .td-box{position:relative;width:100%;height:clamp(320px,calc(100svh - 430px),980px);border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#d9eef0;touch-action:none}
  .td-c{display:block;width:100%;height:100%;touch-action:none}
  .td-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(1,40,45,.3)}
  .td-card{background:#014b54;color:#fff;border-radius:22px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(13,21,23,.3);text-align:center;width:min(92%,440px)}
  .td-card img{width:min(56%,200px);height:auto;display:block;margin:0 auto 12px}
  .td-card h3{font-family:Gilda,Georgia,serif;font-weight:400;font-size:27px;margin:2px 0 8px;color:#fff}.td-card p{margin:0 0 16px;color:#d9eef0;font-size:15px;line-height:1.45}
  .td-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:#fff;color:#014b54;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .td-ctl{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;touch-action:none;min-height:76px}
  .td-ctl button{position:relative;min-height:76px;border:0;border-radius:16px;background:var(--t100);color:var(--brand-dd);font:800 15px Manrope,system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;touch-action:manipulation;-webkit-tap-highlight-color:transparent;box-shadow:0 3px 0 var(--t200);padding:4px}
  .td-ctl button small{font-size:12.5px;font-weight:700;opacity:.8;pointer-events:none}.td-ctl button svg{width:30px;height:30px;pointer-events:none}.td-ctl button span{pointer-events:none}
  .td-ctl button.p{background:var(--brand);color:#fff;box-shadow:0 3px 0 var(--brand-dd)}
  .td-ctl button.k{background:#0d1517;color:#fff;box-shadow:0 3px 0 #000}
  .td-ctl button:disabled{background:#e9eded;color:#8d999c;box-shadow:0 3px 0 #c9d1d2}
  .td-ctl button:active:not(:disabled){transform:translateY(2px)}
  .td-ctl .w2{grid-column:span 2}.td-ctl .w3{grid-column:span 3}
  .td-tip{grid-column:span 3;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:700;font-size:14px;color:var(--ink2);background:var(--t50);border-radius:16px;padding:6px 10px}
  @media (max-width:600px){.td-ctl{gap:6px}.td-ctl button{font-size:13.5px;min-height:70px}.td-ctl button small{font-size:11.5px}.td-hud b{font-size:16px}.td-hud div{padding:5px 8px}}
  </style><div class="td-wrap"><div class="td-hud"><div><small>Wave</small><b id="tdW">0/${NW}</b></div><div><small>Coins</small><b id="tdG">${DF.coins}</b></div><div class="hl" id="tdHb"><small>Hearts</small><b id="tdH">${DF.hearts}</b></div></div>
  <div class="td-box" id="tdBox"><canvas class="td-c" id="tdC" aria-label="The garden. Tap a lawn square to build."></canvas>
  <div class="td-ov" id="tdO"><div class="td-card"><img src="/play-preview/img/logo-white.png" alt="Relaxtay"><h3>${M.name}</h3><p>Keep the trouble away from the house for ${NW} waves.<br>Tap a lawn square to put down a Sprinkler, Fan or Umbrella. Tap a tower to upgrade it.</p><button class="td-go" id="tdGo">Let's defend</button></div></div></div>
  <div class="td-ctl" id="tdK"></div></div>`;
  const C = stage.querySelector('#tdC'), X = C.getContext('2d'), OV = stage.querySelector('#tdO'), BOX = stage.querySelector('#tdBox'), K = stage.querySelector('#tdK');
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo.png';
  const S = { state: 'ready', wave: 0, coins: DF.coins, hearts: DF.hearts, foes: [], towers: [], fx: [], spawn: [], between: true, auto: 0, sel: null, speed: 1, t: 0, kills: 0, leaks: 0, msg: '', msgT: 0 };
  const occupied = (c, r) => S.towers.find(t => t.c === c && t.r === r);
  const canBuild = (c, r) => r >= 0 && r < ROWS && c >= 0 && c < COLS && MAP.grid[r][c] === 0 && !occupied(c, r);
  const stat = (t, k) => { const T = TOWERS[t.type]; return k === 'range' ? T.range + LV.range[t.lv] : k === 'dmg' ? T.dmg * LV.dmg[t.lv] : T.rate * LV.rate[t.lv]; };
  function say(m, t = 2) { S.msg = m; S.msgT = t; }
  function build(c, r, type) { const T = TOWERS[type]; if (!canBuild(c, r) || S.coins < T.cost || S.state !== 'run') return false; S.coins -= T.cost; S.towers.push({ c, r, type, lv: 0, cd: 0, ang: 0, spent: T.cost, spin: 0 }); S.sel = null; S.fx.push({ k: 'puff', x: c, y: r, t: .4 }); panel(); return true; }
  function upgrade(t) { if (!t || t.lv >= 2) return false; const cost = TOWERS[t.type].up[t.lv]; if (S.coins < cost) return false; S.coins -= cost; t.spent += cost; t.lv++; S.fx.push({ k: 'puff', x: t.c, y: t.r, t: .4 }); panel(); return true; }
  function sell(t) { const i = S.towers.indexOf(t); if (i < 0) return; S.coins += Math.floor(t.spent * .6); S.towers.splice(i, 1); S.sel = null; panel(); }
  function startWave() { if (S.state !== 'run' || !S.between || S.wave >= NW) return false; S.wave++; S.between = false; S.spawn = []; let t = 0;
    const hpk = DF.hp * (1 + .3 * (S.wave - 1)) * 1.5;
    for (const [k, n, gap] of WAVES[S.wave - 1]) { for (let i = 0; i < n; i++) { S.spawn.push({ t, k, hp: FOES[k].hp * hpk }); t += gap; } t += .6; }
    S.spawn.sort((a, b) => a.t - b.t); S.wt = 0; ctx.status(S.wave === NW ? `Last wave at ${M.name}: the big storm cloud!` : `Wave ${S.wave} of ${NW} at ${M.name}`); say(S.wave === NW ? 'Last wave: a big storm is coming!' : S.wave === 5 ? 'Wave 5: watch out for the giant beach ball!' : `Wave ${S.wave}`, 1.8); panel(); return true; }
  // ---- update
  function damage(f, t, base) { const T = TOWERS[t.type]; let d = base * (T.strong.includes(f.k) ? 2 : 1); if (FOES[f.k].armor && t.type !== 'sprinkler') d = Math.max(1, d - FOES[f.k].armor); f.hp -= d; f.hit = .12;
    if (f.hp <= 0 && !f.dead) { f.dead = true; S.coins += Math.round(FOES[f.k].gold * DF.gold); S.kills++; S.fx.push({ k: 'pop', x: f.x, y: f.y, t: .45, kind: f.k }); } }
  function update(dt) {
    if (S.state !== 'run') return; S.t += dt; if (S.msgT > 0) S.msgT -= dt;
    if (!S.between) { S.wt += dt; while (S.spawn.length && S.spawn[0].t <= S.wt) { const s = S.spawn.shift(), F = FOES[s.k]; const [x, y] = MAP.at(0); S.foes.push({ k: s.k, d: 0, x, y, hp: s.hp, max: s.hp, slow: 0, hit: 0, ph: Math.random() * TAU }); } }
    for (const f of S.foes) { if (f.dead) continue; const sp = FOES[f.k].sp * (f.slow > 0 ? .55 : 1); f.slow = Math.max(0, f.slow - dt); f.hit = Math.max(0, f.hit - dt); f.d += sp * dt; f.ph += dt * sp * 3; const p = MAP.at(f.d); f.x = p[0]; f.y = p[1];
      if (f.d >= MAP.total) { f.dead = true; f.leak = true; const h = FOES[f.k].hearts || 1; S.hearts = Math.max(0, S.hearts - h); S.leaks++; S.fx.push({ k: 'leak', x: 4, y: 11, t: .6 }); say(h > 1 ? `Ouch! The ${FOES[f.k].name.toLowerCase()} hit the house (−${h} hearts)` : 'Ouch! Something reached the house', 1.4); } }
    for (const t of S.towers) { t.cd -= dt; t.spin += dt * (t.type === 'fan' ? 14 : 3); const R = stat(t, 'range');
      let tgt = null, best = -1; for (const f of S.foes) { if (f.dead) continue; const dd = Math.hypot(f.x - t.c, f.y - t.r); if (dd <= R && f.d > best) { best = f.d; tgt = f; } }
      if (!tgt) continue; t.ang = Math.atan2(tgt.y - t.r, tgt.x - t.c);
      if (t.cd <= 0) { t.cd = 1 / stat(t, 'rate'); const dmg = stat(t, 'dmg');
        if (t.type === 'sprinkler') { S.fx.push({ k: 'ring', x: t.c, y: t.r, R, t: .35 }); for (const f of S.foes) if (!f.dead && Math.hypot(f.x - t.c, f.y - t.r) <= R) { damage(f, t, dmg); f.slow = TOWERS.sprinkler.slow * 2.4; } }
        else if (t.type === 'fan') { damage(tgt, t, dmg); if (!tgt.dead && !FOES[tgt.k].hearts) tgt.d = Math.max(0, tgt.d - TOWERS.fan.push); S.fx.push({ k: 'gust', x: t.c, y: t.r, x2: tgt.x, y2: tgt.y, t: .22 }); }
        else { damage(tgt, t, dmg); S.fx.push({ k: 'poke', x: tgt.x, y: tgt.y, t: .2 }); } } }
    S.foes = S.foes.filter(f => !f.dead);
    for (const e of S.fx) e.t -= dt; S.fx = S.fx.filter(e => e.t > 0);
    if (S.hearts <= 0) return end(false);
    if (!S.between && !S.spawn.length && !S.foes.length) { const bonus = 20 + 5 * S.wave; S.coins += bonus; S.between = true;
      if (S.wave >= NW) return end(true); S.auto = 14; ctx.status(`Wave ${S.wave} cleared. Build or upgrade, then start wave ${S.wave + 1}.`); say(`Wave ${S.wave} cleared! +${bonus} coins`, 2.2); panel(); }
    if (S.between && S.wave > 0) { S.auto -= dt; if (S.auto <= 0) startWave(); }
  }
  // ---- drawing
  let W = 0, H = 0, dpr = 1, cw = 1, ch = 1, sz = 1, anim = 0;
  const px = x => (x + .5) * cw, py = y => (y + .5) * ch;
  function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
  function palm(x, y, s) { X.fillStyle = 'rgba(13,21,23,.15)'; X.beginPath(); X.ellipse(x + s * .1, y + s * .12, s * .4, s * .16, 0, 0, TAU); X.fill(); X.strokeStyle = '#014b54'; X.lineWidth = s * .1; X.lineCap = 'round';
    for (let k = 0; k < 6; k++) { const a = k * TAU / 6 + .3; X.beginPath(); X.moveTo(x, y); X.quadraticCurveTo(x + Math.cos(a) * s * .3, y + Math.sin(a) * s * .3 - s * .1, x + Math.cos(a) * s * .48, y + Math.sin(a) * s * .48); X.stroke(); }
    X.fillStyle = '#3d4548'; X.beginPath(); X.arc(x, y, s * .08, 0, TAU); X.fill(); }
  function drawFoe(f) { const x = px(f.x), y = py(f.y), F = FOES[f.k], r = F.r * sz, bob = Math.sin(f.ph * 2) * r * .12;
    X.fillStyle = 'rgba(13,21,23,.18)'; X.beginPath(); X.ellipse(x, y + r * .8, r * .8, r * .25, 0, 0, TAU); X.fill();
    X.save(); X.translate(x, y + (f.k === 'ball' || f.k === 'bigball' ? -Math.abs(Math.sin(f.ph * 2)) * r * .5 : f.k.includes('cloud') || f.k === 'storm' ? -r * .45 + bob : 0));
    if (f.hit > 0) X.globalAlpha = .65;
    if (f.k === 'ball' || f.k === 'bigball') { X.rotate(f.ph); const cols = ['#ffffff', '#017785', '#ffffff', '#0d1517', '#ffffff', '#5fb6bf']; for (let k = 0; k < 6; k++) { X.fillStyle = cols[k]; X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, r, k * TAU / 6, (k + 1) * TAU / 6); X.fill(); } X.strokeStyle = '#0d1517'; X.lineWidth = 1.5; X.beginPath(); X.arc(0, 0, r, 0, TAU); X.stroke(); X.fillStyle = '#fff'; X.beginPath(); X.arc(0, 0, r * .22, 0, TAU); X.fill(); }
    else if (f.k === 'weed') { X.rotate(f.ph * 1.5); X.strokeStyle = '#5b676a'; X.lineWidth = Math.max(1.5, r * .12); for (let k = 0; k < 7; k++) { X.beginPath(); X.ellipse(0, 0, r, r * .55, k * .45, 0, TAU); X.stroke(); } X.strokeStyle = '#8d999c'; X.beginPath(); X.arc(0, 0, r * .6, 0, TAU); X.stroke(); }
    else if (f.k === 'cloud' || f.k === 'storm') { const dark = f.k === 'storm'; X.fillStyle = dark ? '#3d4548' : '#8d999c'; for (const [dx, dy, rr2] of [[-.45, .1, .5], [0, -.15, .62], [.45, .1, .5], [0, .2, .5]]) { X.beginPath(); X.arc(dx * r, dy * r, rr2 * r, 0, TAU); X.fill(); }
      X.fillStyle = '#ffffff'; X.beginPath(); X.arc(-r * .2, -r * .05, r * .09, 0, TAU); X.arc(r * .2, -r * .05, r * .09, 0, TAU); X.fill(); X.fillStyle = '#0d1517'; X.beginPath(); X.arc(-r * .2, -r * .03, r * .045, 0, TAU); X.arc(r * .2, -r * .03, r * .045, 0, TAU); X.fill();
      X.strokeStyle = '#017785'; X.lineWidth = Math.max(1.5, r * .08); for (let k = 0; k < 3; k++) { const yy = r * .55 + ((anim * 60 + k * 9) % 18) / 18 * r * .7; X.beginPath(); X.moveTo((k - 1) * r * .4, yy); X.lineTo((k - 1) * r * .4 - r * .08, yy + r * .2); X.stroke(); }
      if (dark) { X.strokeStyle = '#ffffff'; X.lineWidth = 2; X.beginPath(); X.moveTo(r * .1, r * .3); X.lineTo(-r * .1, r * .62); X.lineTo(r * .12, r * .62); X.lineTo(-r * .08, r * .95); X.stroke(); } }
    else if (f.k === 'robot') { X.fillStyle = '#0d1517'; rr(-r * .7, -r * .65, r * 1.4, r * 1.25, r * .3); X.fill(); X.fillStyle = '#017785'; rr(-r * .45, -r * .4, r * .9, r * .45, r * .2); X.fill(); X.fillStyle = '#ffffff'; X.beginPath(); X.arc(-r * .2 + Math.sin(f.ph) * r * .08, -r * .18, r * .1, 0, TAU); X.arc(r * .2 + Math.sin(f.ph) * r * .08, -r * .18, r * .1, 0, TAU); X.fill();
      X.strokeStyle = '#0d1517'; X.lineWidth = 2; X.beginPath(); X.moveTo(0, -r * .65); X.lineTo(0, -r * .95); X.stroke(); X.fillStyle = '#5fb6bf'; X.beginPath(); X.arc(0, -r * .98, r * .1, 0, TAU); X.fill(); X.fillStyle = '#3d4548'; X.fillRect(-r * .6, r * .6, r * .4, r * .2); X.fillRect(r * .2, r * .6, r * .4, r * .2); }
    X.restore(); X.globalAlpha = 1;
    if (f.hp < f.max) { const w = Math.max(18, r * 1.6); X.fillStyle = 'rgba(13,21,23,.55)'; X.fillRect(x - w / 2, y - r * 1.5 - 4, w, 5); X.fillStyle = '#017785'; X.fillRect(x - w / 2, y - r * 1.5 - 4, w * clamp(f.hp / f.max, 0, 1), 5); }
    if (f.slow > 0) { X.fillStyle = 'rgba(95,182,191,.35)'; X.beginPath(); X.arc(x, y, r * 1.15, 0, TAU); X.fill(); } }
  function drawTower(t) { const x = px(t.c), y = py(t.r), s = sz * .42;
    X.fillStyle = 'rgba(13,21,23,.16)'; X.beginPath(); X.ellipse(x, y + s * .7, s * .9, s * .3, 0, 0, TAU); X.fill();
    if (t.type === 'sprinkler') { X.fillStyle = '#5b676a'; X.beginPath(); X.arc(x, y, s * .75, 0, TAU); X.fill(); X.fillStyle = '#017785'; X.beginPath(); X.arc(x, y, s * .5, 0, TAU); X.fill(); X.save(); X.translate(x, y); X.rotate(t.spin); X.fillStyle = '#ffffff'; X.fillRect(-s * .08, -s * .62, s * .16, s * .5); X.restore(); X.fillStyle = '#fff'; X.beginPath(); X.arc(x, y, s * .14, 0, TAU); X.fill(); }
    else if (t.type === 'fan') { X.fillStyle = '#0d1517'; X.beginPath(); X.arc(x, y, s * .8, 0, TAU); X.fill(); X.fillStyle = '#ffffff'; X.beginPath(); X.arc(x, y, s * .68, 0, TAU); X.fill(); X.save(); X.translate(x, y); X.rotate(t.spin); X.fillStyle = '#017785'; for (let k = 0; k < 3; k++) { X.rotate(TAU / 3); X.beginPath(); X.ellipse(0, -s * .32, s * .17, s * .32, 0, 0, TAU); X.fill(); } X.restore(); X.fillStyle = '#0d1517'; X.beginPath(); X.arc(x, y, s * .13, 0, TAU); X.fill(); }
    else { X.save(); X.translate(x, y); X.rotate(t.ang); X.fillStyle = '#014b54'; X.beginPath(); for (let k = 0; k < 8; k++) { const a0 = k * TAU / 8, a1 = (k + 1) * TAU / 8, am = (a0 + a1) / 2; X.lineTo(Math.cos(a0) * s * .9, Math.sin(a0) * s * .9); X.quadraticCurveTo(Math.cos(am) * s * .7, Math.sin(am) * s * .7, Math.cos(a1) * s * .9, Math.sin(a1) * s * .9); } X.closePath(); X.fill();
      X.fillStyle = '#017785'; X.beginPath(); X.arc(0, 0, s * .66, 0, TAU); X.fill(); X.strokeStyle = '#ffffff'; X.lineWidth = Math.max(1.5, s * .07); X.beginPath(); for (let k = 0; k < 8; k++) { const a = k * TAU / 8; X.moveTo(0, 0); X.lineTo(Math.cos(a) * s * .86, Math.sin(a) * s * .86); } X.stroke(); X.fillStyle = '#0d1517'; X.beginPath(); X.arc(0, 0, s * .14, 0, TAU); X.fill(); X.restore(); }
    for (let k = 0; k < t.lv + 1; k++) { X.fillStyle = '#0d1517'; X.beginPath(); X.arc(x - s * .4 + k * s * .4, y + s * .98, s * .14, 0, TAU); X.fill(); X.fillStyle = '#ffffff'; X.beginPath(); X.arc(x - s * .4 + k * s * .4, y + s * .98, s * .08, 0, TAU); X.fill(); } }
  function draw() {
    if (!W) return; X.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) { const v = MAP.grid[r][c], x = c * cw, y = r * ch;
      X.fillStyle = v === 1 ? '#ffffff' : (r + c) % 2 ? '#d9eef0' : '#cfe8eb'; X.fillRect(x, y, cw + .5, ch + .5); }
    // path edging
    X.strokeStyle = '#b3dde2'; X.lineWidth = Math.max(2, sz * .06); X.lineJoin = 'round'; X.beginPath(); M.path.forEach(([x, y], i) => { const xx = px(x), yy = py(y); i ? X.lineTo(xx, yy) : X.moveTo(xx, yy); }); X.save(); X.lineWidth = Math.min(cw, ch) * 1.02; X.strokeStyle = 'rgba(141,153,156,.25)'; X.stroke(); X.lineWidth = Math.min(cw, ch) * .92; X.strokeStyle = '#ffffff'; X.stroke(); X.restore();
    X.setLineDash([sz * .12, sz * .22]); X.strokeStyle = '#c9d1d2'; X.lineWidth = 2; X.stroke(); X.setLineDash([]);
    for (const [x, y, w, h] of M.pool || []) { X.fillStyle = '#ffffff'; rr(x * cw + 3, y * ch + 3, w * cw - 6, h * ch - 6, sz * .25); X.fill(); X.fillStyle = '#5fb6bf'; rr(x * cw + 8, y * ch + 8, w * cw - 16, h * ch - 16, sz * .2); X.fill(); X.strokeStyle = 'rgba(255,255,255,.6)'; X.lineWidth = 2; X.beginPath(); for (let k = 0; k < 3; k++) { const yy = y * ch + 14 + k * (h * ch - 28) / 2; X.moveTo(x * cw + 16, yy); X.quadraticCurveTo(x * cw + w * cw / 2, yy + Math.sin(anim * 2 + k) * 4, x * cw + w * cw - 16, yy); } X.stroke(); }
    for (const [x, y] of M.palms || []) if (MAP.grid[y] && MAP.grid[y][x] === 3) palm(px(x), py(y), sz);
    // start sign
    const [sx0, sy0] = M.path[1]; X.fillStyle = 'rgba(13,21,23,.75)'; const lbx = px(clamp(M.path[0][0], 0, COLS - 1)), lby = py(clamp(M.path[0][1], 0, ROWS - 1)); rr(lbx - sz * .5, lby - sz * .22, sz, sz * .44, sz * .2); X.fill(); X.fillStyle = '#fff'; X.font = `800 ${Math.max(10, sz * .2)}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.fillText('START', lbx, lby + sz * .07);
    // the house
    const hx = px(4), hy = py(11), hw = cw * 3.2, hh = ch * .95; X.fillStyle = 'rgba(13,21,23,.18)'; X.fillRect(hx - hw / 2 + 6, hy - hh / 2 + 8, hw, hh); X.fillStyle = '#ffffff'; X.fillRect(hx - hw / 2, hy - hh * .3, hw, hh * .8); X.fillStyle = '#0d1517'; X.beginPath(); X.moveTo(hx - hw * .56, hy - hh * .3); X.lineTo(hx - hw * .3, hy - hh * .62); X.lineTo(hx + hw * .3, hy - hh * .62); X.lineTo(hx + hw * .56, hy - hh * .3); X.fill();
    X.fillStyle = '#017785'; X.fillRect(hx - hw * .07, hy - hh * .05, hw * .14, hh * .55); X.fillStyle = '#5fb6bf'; X.fillRect(hx - hw * .36, hy - hh * .1, hw * .16, hh * .26); X.fillRect(hx + hw * .2, hy - hh * .1, hw * .16, hh * .26);
    if (LOGO.complete && LOGO.naturalWidth) { const lw = Math.min(hw * .5, 120), lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.fillStyle = '#ffffff'; X.drawImage(LOGO, hx - lw / 2, hy - hh * .6 - lh - 4, lw, lh); }
    // selection + range
    if (S.sel) { const t = S.sel.tower; const c = t ? t.c : S.sel.c, r = t ? t.r : S.sel.r; X.strokeStyle = '#017785'; X.lineWidth = 3; X.strokeRect(c * cw + 2, r * ch + 2, cw - 4, ch - 4);
      const R = t ? stat(t, 'range') : S.sel.preview ? TOWERS[S.sel.preview].range : 0; if (R) { X.fillStyle = 'rgba(1,119,133,.12)'; X.strokeStyle = 'rgba(1,119,133,.6)'; X.lineWidth = 2; X.beginPath(); X.ellipse(px(c), py(r), R * cw, R * ch, 0, 0, TAU); X.fill(); X.stroke(); } }
    for (const t of S.towers) drawTower(t);
    for (const f of [...S.foes].sort((a, b) => a.y - b.y)) drawFoe(f);
    for (const e of S.fx) { const a = clamp(e.t * 3, 0, 1);
      if (e.k === 'ring') { X.strokeStyle = `rgba(95,182,191,${a})`; X.lineWidth = 3; const k = 1 - e.t / .35; X.beginPath(); X.ellipse(px(e.x), py(e.y), e.R * cw * k, e.R * ch * k, 0, 0, TAU); X.stroke(); for (let q = 0; q < 8; q++) { const an = q * TAU / 8 + anim; X.fillStyle = `rgba(95,182,191,${a})`; X.beginPath(); X.arc(px(e.x) + Math.cos(an) * e.R * cw * k, py(e.y) + Math.sin(an) * e.R * ch * k, 3, 0, TAU); X.fill(); } }
      else if (e.k === 'gust') { X.strokeStyle = `rgba(255,255,255,${a})`; X.lineWidth = 3; for (let q = -1; q <= 1; q++) { X.beginPath(); X.moveTo(px(e.x), py(e.y) + q * 5); X.lineTo(px(e.x2), py(e.y2) + q * 5); X.stroke(); } X.strokeStyle = `rgba(1,119,133,${a})`; X.lineWidth = 1.5; X.beginPath(); X.moveTo(px(e.x), py(e.y)); X.lineTo(px(e.x2), py(e.y2)); X.stroke(); }
      else if (e.k === 'poke') { X.strokeStyle = `rgba(13,21,23,${a})`; X.lineWidth = 3; for (let q = 0; q < 6; q++) { const an = q * TAU / 6; X.beginPath(); X.moveTo(px(e.x) + Math.cos(an) * sz * .15, py(e.y) + Math.sin(an) * sz * .15); X.lineTo(px(e.x) + Math.cos(an) * sz * .32, py(e.y) + Math.sin(an) * sz * .32); X.stroke(); } }
      else if (e.k === 'pop') { const k = 1 - e.t / .45; X.fillStyle = `rgba(255,255,255,${a})`; for (let q = 0; q < 8; q++) { const an = q * TAU / 8; X.beginPath(); X.arc(px(e.x) + Math.cos(an) * sz * .45 * k, py(e.y) + Math.sin(an) * sz * .45 * k, sz * .06, 0, TAU); X.fill(); } X.fillStyle = `rgba(1,75,84,${a})`; X.font = `800 ${Math.max(11, sz * .26)}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.fillText('+' + Math.round(FOES[e.kind].gold * DF.gold), px(e.x), py(e.y) - sz * .4 - k * 14); }
      else if (e.k === 'puff') { X.strokeStyle = `rgba(1,119,133,${a})`; X.lineWidth = 3; X.beginPath(); X.arc(px(e.x), py(e.y), sz * (.5 + (.4 - e.t)), 0, TAU); X.stroke(); }
      else if (e.k === 'leak') { X.fillStyle = `rgba(229,72,77,${a * .35})`; X.fillRect(0, 0, W, H); } }
    if (S.msgT > 0 && S.msg) { X.font = `800 ${Math.max(14, Math.min(19, W / 36))}px Manrope,system-ui,sans-serif`; const tw = X.measureText(S.msg).width + 28; X.globalAlpha = Math.min(1, S.msgT * 3); X.fillStyle = 'rgba(13,21,23,.82)'; rr(W / 2 - tw / 2, 12, tw, 38, 19); X.fill(); X.fillStyle = '#fff'; X.textAlign = 'center'; X.fillText(S.msg, W / 2, 37); X.globalAlpha = 1; }
    if (S.state === 'run' && S.between && S.wave > 0 && S.wave < NW) { X.font = `800 13px Manrope,system-ui,sans-serif`; X.fillStyle = 'rgba(13,21,23,.7)'; X.textAlign = 'right'; X.fillText(`next wave in ${Math.ceil(S.auto)}`, W - 12, H - 12); }
  }
  // ---- control panel (always 4 slots, so nothing jumps)
  const ICON = { sprinkler: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="15" r="4"/><path d="M12 11V6M8 5c-2 1-3 3-3 5M16 5c2 1 3 3 3 5M12 3v0M5 13h0M19 13h0"/></svg>', fan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 12c0-4 2-6 4-5s0 5-4 5zM12 12c-3.5 2-6 1.5-6-.6s4-3 6 .6zM12 12c3.5 2 3.6 5 1.6 5.6S11 16 12 12z" fill="currentColor"/></svg>', umbrella: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 18 0zM12 12v7a2 2 0 0 1-4 0M12 3v0"/></svg>' };
  function panel() {
    const sel = S.sel, b = [];
    if (S.state !== 'run') { K.innerHTML = `<div class="td-tip" style="grid-column:span 4">Tap Let's defend to start</div>`; return; }
    if (sel && sel.tower) { const t = sel.tower, T = TOWERS[t.type], up = t.lv < 2 ? T.up[t.lv] : 0;
      b.push(`<button class="p" data-a="up" ${!up || S.coins < up ? 'disabled' : ''}><span>${up ? 'Upgrade' : 'Max level'}</span><small>${up ? up + ' coins' : 'level 3'}</small></button>`);
      b.push(`<button data-a="sell"><span>Sell</span><small>+${Math.floor(t.spent * .6)} coins</small></button>`);
      b.push(`<div class="td-tip" style="grid-column:span 1">${T.name}<br>level ${t.lv + 1}</div>`);
      b.push(`<button data-a="x" class="k"><span>Done</span></button>`); }
    else if (sel) { for (const k of ['sprinkler', 'fan', 'umbrella']) { const T = TOWERS[k]; b.push(`<button data-a="b" data-t="${k}" ${S.coins < T.cost ? 'disabled' : ''}>${ICON[k]}<span>${T.name}</span><small>${T.cost} coins</small></button>`); } b.push(`<button data-a="x" class="k"><span>Cancel</span></button>`); }
    else { const can = S.between && S.wave < NW; b.push(can ? `<button class="p w3" data-a="w"><span>${S.wave ? 'Start wave ' + (S.wave + 1) + ' now' : 'Start wave 1'}</span><small>${S.wave ? 'or wait for it' : 'build a tower first if you like'}</small></button>` : `<div class="td-tip">Tap a lawn square to build. Tap a tower to upgrade it.</div>`); b.push(`<button data-a="sp" class="k"><span>${S.speed === 1 ? 'Speed 1×' : 'Speed 2×'}</span><small>tap to change</small></button>`); }
    K.innerHTML = b.join(''); }
  K.addEventListener('click', e => { const bt = e.target.closest('button[data-a]'); if (!bt || bt.disabled) return; const a = bt.dataset.a;
    if (a === 'b' && S.sel) build(S.sel.c, S.sel.r, bt.dataset.t); else if (a === 'up' && S.sel) upgrade(S.sel.tower); else if (a === 'sell' && S.sel) sell(S.sel.tower);
    else if (a === 'x') { S.sel = null; panel(); } else if (a === 'w') startWave(); else if (a === 'sp') { S.speed = S.speed === 1 ? 2 : 1; panel(); } draw(); });
  K.addEventListener('pointerdown', e => { const bt = e.target.closest('button[data-a="b"]'); if (bt && S.sel && !S.sel.tower) { S.sel.preview = bt.dataset.t; draw(); } });
  function tapAt(cx, cy) { if (S.state !== 'run') return; const r = C.getBoundingClientRect(), c = Math.floor((cx - r.left) / cw), rw = Math.floor((cy - r.top) / ch);
    const t = occupied(c, rw); if (t) { S.sel = { tower: t }; panel(); draw(); return; }
    if (canBuild(c, rw)) { S.sel = { c, r: rw }; panel(); draw(); return; }
    S.sel = null; if (rw >= 0 && rw < ROWS && c >= 0 && c < COLS && MAP.grid[rw][c] === 1) say('That is the path: build on the lawn', 1.2); panel(); draw(); }
  let down = null;
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('.td-card')) return; e.preventDefault(); down = { id: e.pointerId, x: e.clientX, y: e.clientY }; });
  BOX.addEventListener('pointerup', e => { if (!down || down.id !== e.pointerId) return; const d = Math.hypot(e.clientX - down.x, e.clientY - down.y); down = null; if (d < 30) tapAt(e.clientX, e.clientY); });
  BOX.addEventListener('pointercancel', () => { down = null; });
  BOX.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); K.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
  function hud() { stage.querySelector('#tdW').textContent = `${S.wave}/${NW}`; stage.querySelector('#tdG').textContent = S.coins; stage.querySelector('#tdH').textContent = S.hearts; stage.querySelector('#tdHb').classList.toggle('low', S.hearts <= 3);
    // keep the build buttons' enabled state in step with your coins
    K.querySelectorAll('button[data-a="b"]').forEach(b => { b.disabled = S.coins < TOWERS[b.dataset.t].cost; }); const ub = K.querySelector('button[data-a="up"]'); if (ub && S.sel && S.sel.tower) { const t = S.sel.tower; ub.disabled = t.lv >= 2 || S.coins < TOWERS[t.type].up[t.lv]; } }
  let lastBetween = true;
  function size() { const r = C.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, r.width); H = Math.max(200, r.height); C.width = Math.round(W * dpr); C.height = Math.round(H * dpr); cw = W / COLS; ch = H / ROWS; sz = Math.min(cw, ch); draw(); }
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(C);
  function fitBox(scrollNow) { const top = document.querySelector('.top'), tab = document.querySelector('.tabbar'), topH = top ? top.getBoundingClientRect().height : 0,
      tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, wrap = BOX.parentElement, hudH = wrap.firstElementChild.getBoundingClientRect().height,
      ctlH = wrap.lastElementChild.getBoundingClientRect().height, vh = window.innerHeight, STE = document.getElementById('status'), stOff = STE ? Math.max(0, Math.min(80, wrap.getBoundingClientRect().top - STE.getBoundingClientRect().top)) : 0, fixed = stOff + hudH + ctlH + 20 + 14;
    const avail = vh - topH - tabH - fixed, natural = vh - Math.max(tabH, __rpSafeB()) - (wrap.getBoundingClientRect().top + window.scrollY) - fixed + stOff, cap = Math.min(980, BOX.getBoundingClientRect().width * 1.45);
    const h = Math.max(340, Math.min(cap, natural)); BOX.style.height = Math.round(h) + 'px';
    if (scrollNow) { const wt = wrap.getBoundingClientRect().top; if (wt + fixed + h > vh - tabH + 2 || wt - stOff < topH) window.scrollTo({ top: Math.max(0, window.scrollY + wt - stOff - topH - 6), behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' }); } }
  let raf = 0, lastT = 0, done = false, done2 = false, paused = false;
  const fps = { n: 0, t: 0, last: 0, worst: 0, slow: 0 };
  function loop(t) { raf = 0; if (done || paused) return; const dtr = lastT ? Math.min(.05, (t - lastT) / 1000) : 0; lastT = t; anim += dtr;
    if (fps.last) { const gap = t - fps.last; fps.worst = Math.max(fps.worst, gap); if (gap > 25) fps.slow++; } fps.last = t; fps.n++; fps.t += dtr; if (fps.t >= 1) { API.fps = Math.round(fps.n / fps.t); fps.n = 0; fps.t = 0; }
    if (!API.sim) { const steps = S.speed; for (let i = 0; i < steps; i++) update(dtr); }
    if (S.between !== lastBetween) { lastBetween = S.between; panel(); }
    hud(); draw(); if (!done) raf = requestAnimationFrame(loop); }
  function card(title, text, btn) { OV.innerHTML = `<div class="td-card"><img src="/play-preview/img/logo-white.png" alt="Relaxtay"><h3>${title}</h3><p>${text}</p>${btn ? `<button class="td-go" id="tdRes">${btn}</button>` : ''}</div>`; OV.style.display = ''; }
  function end(won) {
    if (S.state === 'over') return; S.state = 'over'; S.sel = null; panel(); hud(); draw();
    const line = `${S.kills} troublemakers stopped, ${S.towers.length} towers, ${S.hearts} of ${DF.hearts} hearts left.`;
    if (won) { card('The house is safe!', `All ${NW} waves at ${M.name}.<br>${line}`); ctx.status(`All ${NW} waves done at ${M.name}!`);
      setTimeout(() => !done2 && ctx.win({ text: `You kept ${M.name} safe through all ${NW} waves! ${line}`, score: S.hearts * 100 + S.coins }), 1300); }
    else { card('Trouble got in!', `They reached the house on wave ${S.wave} of ${NW}.<br>${line}`); ctx.status(`Wave ${S.wave} of ${NW}`);
      setTimeout(() => !done2 && ctx.lose({ title: 'The house got soaked', text: `You made it to wave ${S.wave} of ${NW} at ${M.name}. Umbrellas pop beach balls, fans blow clouds away, and sprinklers slow everything and short out robots. Build near the bends.` }), 1300); }
    done = true; }
  function start() { if (S.state !== 'ready') return; fitBox(true); OV.style.display = 'none'; S.state = 'run'; S.between = true; S.wave = 0; ctx.status(`Protect the house at ${M.name}: build towers, then start wave 1.`); panel(); lastT = 0; raf = raf || requestAnimationFrame(loop); }
  stage.querySelector('#tdGo').addEventListener('click', start);
  const vis = () => { if (document.hidden && S.state === 'run') { paused = true; card('Paused', 'The trouble is waiting too.', 'Keep defending'); OV.querySelector('#tdRes').addEventListener('click', () => { paused = false; OV.style.display = 'none'; lastT = 0; raf = raf || requestAnimationFrame(loop); }); } };
  document.addEventListener('visibilitychange', vis);
  ctx.status(`${M.name}: keep the trouble away from the house for ${NW} waves. Tap Let's defend.`);
  const API = { S, MAP, TOWERS, FOES, build, upgrade, sell, startWave, update, sim: false, tile: (c, r) => { const b = C.getBoundingClientRect(); return [b.left + (c + .5) * cw, b.top + (r + .5) * ch]; }, get state() { return S.state; }, fps: 0, fpsStats: fps };
  stage._defense = API;
  panel(); LOGO.onload = draw; fitBox(false); size(); const onRz = () => fitBox(false); window.addEventListener('resize', onRz);
  return { destroy() { done = true; done2 = true; cancelAnimationFrame(raf); if (RO) RO.disconnect(); document.removeEventListener('visibilitychange', vis); window.removeEventListener('resize', onRz); } };
}

function __rpSafeB() { /* fitscreen-20261108 */ try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }

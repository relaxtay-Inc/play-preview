// Resort Run: an original side-scrolling jump-and-run through Relaxtay houses (Nov 8 2026, console-resortrun).
// Run with Left / Right, Jump over pool gaps, cacti and rolling beach balls, find every key and reach the front door.
// Jump on a beach ball to pop it. 3 lives; touch an umbrella flag to save your spot. Pure engine below (buildLevel / step),
// so the level can be checked and played by a test bot without the page.
export const T = 40, ROWS = 12;
export const PHYS = { g: 2300, jump: 860, cut: 330, acc: 2600, air: 1700, max: 285, fric: 2800, coyote: .09, buffer: .12, pw: 26, ph: 46 };
const TAU = Math.PI * 2;
// ---- level builder: columns of 12 tiles. '#' solid, '=' one-way ledge, 'w' water, 'C' cactus. Items and movers are entities.
function LB(theme) {
  const cols = [], items = [], balls = [], movers = [], checks = [], deco = []; let g = 9; const B = {};
  const blank = () => Array(ROWS).fill('.');
  B.ground = (n, o = {}) => { for (let i = 0; i < n; i++) { const c = blank(); for (let r = g; r < ROWS; r++) c[r] = '#'; cols.push(c);
      if (o.coins && i % 1 === 0 && i > 0 && i < n - 1) items.push({ k: 'coin', c: cols.length - 1, r: g - 1 - (o.high ? 2 : 0) });
      if (o.deco && i === Math.floor(n / 2)) deco.push({ c: cols.length - 1, r: g, kind: o.deco }); }
    return B; };
  B.gap = (n, o = {}) => { const s = cols.length; for (let i = 0; i < n; i++) { const c = blank(); if (theme !== 'roof') for (let r = g; r < ROWS; r++) c[r] = 'w'; cols.push(c); }
    if (o.coins !== false) for (let i = 0; i < n; i++) items.push({ k: 'coin', c: s + i, r: g - 3 - (i > 0 && i < n - 1 ? 1 : 0) });
    return B; };
  B.h = k => { g = Math.max(4, Math.min(10, g - k)); return B; };          // raise (+) or lower (-) the ground
  B.cactus = () => { B.ground(1); cols[cols.length - 1][g - 1] = 'C'; return B; };
  B.ledge = (c0, n, r, o = {}) => { for (let i = 0; i < n; i++) cols[c0 + i][r] = '='; if (o.coins) for (let i = 0; i < n; i++) items.push({ k: 'coin', c: c0 + i, r: r - 1 }); if (o.key) items.push({ k: 'key', c: c0 + Math.floor(n / 2), r: r - 1 }); return B; };
  B.block = (c0, r) => { cols[c0][r] = '#'; return B; };
  B.key = (dc = 0, dr = 1) => { items.push({ k: 'key', c: cols.length - 1 + dc, r: g - dr }); return B; };
  B.ball = (dc = 0, sp = 1) => { balls.push({ c: cols.length - 1 + dc, sp }); return B; };
  B.mover = (c0, c1, r, sp = 1, w = 3) => { movers.push({ c0, c1, r, sp, w }); return B; };
  B.check = () => { checks.push({ c: cols.length - 1, r: g }); return B; };
  B.at = () => cols.length; B.gnd = () => g;
  B.done = () => ({ cols, items, balls, movers, checks, deco, g });
  return B;
}
const LEVELS = {
  easy: { name: 'Desert Oasis', sub: 'pool deck', theme: 'deck', build(B) {
    B.ground(9, { deco: 'chair' }).ground(5, { coins: true }).gap(2).ground(6).cactus().ground(5, { coins: true }).key(-2, 2)
     .gap(3).ground(4).h(1).ground(3).h(1).ground(4, { coins: true }).h(-2).ground(5).ball(0, .8).ground(5, { deco: 'palm' }).check()
     .ground(3); const c = B.at(); B.gap(4, { coins: false }).ledge(c + 1, 2, B.gnd() - 3, { coins: true }); B.ground(6).cactus().ground(3).cactus().ground(5, { coins: true })
     .key(-1, 4); const c2 = B.at() - 3; B.ledge(c2, 3, B.gnd() - 2); B.gap(2).ground(4).h(2).ground(3).ball(0, .9).ground(6).h(-2).ground(4, { coins: true }).key(0, 1).ground(8, { deco: 'chair' });
  } },
  medium: { name: 'Sunlit Sandscape', sub: 'desert dunes', theme: 'dune', build(B) {
    B.ground(8, { deco: 'palm' }).ground(4, { coins: true }).cactus().ground(4).h(2).ground(3).h(1).ground(4, { coins: true }).key(-1, 3).h(-3).ground(4).ball(0, 1.1).ground(4)
     .gap(3).ground(3).cactus().ground(2).cactus().ground(4).check().ground(3);
    let c = B.at(); B.gap(5, { coins: false }).ledge(c + 1, 3, B.gnd() - 3, { coins: true });
    B.ground(4).ball(0, 1.2).ground(4).h(2).ground(2).h(2).ground(4, { coins: true }).key(0, 2).h(-4).ground(5).cactus().ground(4).ball(0, 1.1).ground(3).check();
    c = B.at(); B.gap(6, { coins: false }); B.mover(c, c + 6, B.gnd(), .9, 3); B.ground(4, { coins: true }).cactus().ground(3).h(1).ground(3).ball(0, 1.3).ground(4).key(-1, 1).h(-1).gap(3).ground(10, { deco: 'cactus2' });
  } },
  hard: { name: 'Pinnacle Pointe', sub: 'rooftops', theme: 'roof', build(B) {
    B.h(-1).ground(8).ground(4, { coins: true }).gap(3).h(2).ground(4).ball(0, 1.3).ground(3).gap(3).h(-1).ground(5, { coins: true }).key(-1, 1).h(2).ground(5).gap(4).h(-2).ground(6).ball(0, 1.4).ground(3).check();
    let c = B.at(); B.gap(7, { coins: false }); B.mover(c, c + 7, B.gnd(), 1.1, 3); B.ground(5).ball(0, 1.5).ground(4).h(2).ground(5);
    c = B.at(); B.gap(5, { coins: false }).ledge(c + 2, 1, B.gnd() - 3, { key: true }); B.ground(5).check().ground(2);
    c = B.at(); B.gap(8, { coins: false }); B.mover(c - 1, c + 4, B.gnd() - 1, 1.2, 3); B.mover(c + 3, c + 8, B.gnd() + 1, 1.0, 3);
    B.h(1).ground(4, { coins: true }).ball(0, 1.6).ground(3).h(-1).gap(3).ground(4).h(2).gap(2).ground(5).ball(0, 1.5).key(-3, 1).h(-2).ground(4).gap(4).ground(10);
  } },
};
export const LEVEL_IDS = Object.keys(LEVELS);
export function buildLevel(id) {
  const L = LEVELS[id], B = LB(L.theme); L.build(B); const d = B.done(); const W = d.cols.length + 4;
  for (let i = 0; i < 4; i++) { const c = Array(ROWS).fill('.'); for (let r = d.g; r < ROWS; r++) c[r] = '#'; d.cols.push(c); }
  // a wall at both ends so nobody runs off the map
  for (let r = 0; r < ROWS; r++) { d.cols[0][r] = d.cols[0][r] === '.' ? '|' : d.cols[0][r]; d.cols[W - 1][r] = '|'; }
  const door = { c: W - 6, r: d.g };
  const items = d.items.filter(it => d.cols[it.c] && d.cols[it.c][it.r] === '.').map((it, i) => ({ ...it, id: i, x: it.c * T + T / 2, y: it.r * T + T / 2 }));
  return { id, name: L.name, sub: L.sub, theme: L.theme, W, cols: d.cols, items, keys: items.filter(i => i.k === 'key').length,
    ballSpawns: d.balls.map(b => ({ x: b.c * T + T / 2, sp: b.sp })), movers: d.movers.map(m => ({ x0: m.c0 * T, x1: (m.c1 - m.w + 1) * T, y: m.r * T, w: m.w * T, sp: m.sp })),
    checks: d.checks.map(c => ({ x: c.c * T + T / 2, y: c.r * T })), deco: d.deco, door: { x: door.c * T, y: door.r * T, w: 2 * T }, start: { x: 2.5 * T, y: d.cols[2].indexOf('#') * T } };
}
export const tileAt = (L, c, r) => (c < 0 || c >= L.W) ? '|' : (r < 0 ? '.' : r >= ROWS ? '.' : L.cols[c][r]);
const solid = ch => ch === '#' || ch === '|';
export function moverPos(m, t) { const span = m.x1 - m.x0, per = (span / (70 * m.sp)) * 2, u = (t % per) / per, f = u < .5 ? u * 2 : 2 - u * 2; return m.x0 + span * (.5 - .5 * Math.cos(f * Math.PI)); }
export function newState(L, lives = 3) {
  return { t: 0, p: { x: L.start.x, y: L.start.y - PHYS.ph, vx: 0, vy: 0, on: false, coy: 0, buf: 0, jh: false, face: 1, inv: 1.2, mover: -1 },
    balls: L.ballSpawns.map((b, i) => ({ i, x: b.x, y: 0, vx: -60 * b.sp, vy: 0, alive: true, live: false, sp: b.sp, rot: 0 })),
    got: [], keys: 0, coins: 0, lives, chk: { x: L.start.x, y: L.start.y }, chkI: -1, dead: 0, ev: [], over: '', pops: 0, falls: 0 };
}
function hurt(S, L, why) { if (S.dead > 0 || S.p.inv > 0) return; S.dead = .9; S.ev.push(why); S.falls++; }
function respawn(S, L) { S.lives--; if (S.lives <= 0) { S.over = 'lose'; return; } S.p.x = S.chk.x; S.p.y = S.chk.y - PHYS.ph; S.p.vx = S.p.vy = 0; S.p.inv = 1.5; S.dead = 0;
  // beach balls behind the checkpoint come back so the way stays the same
  for (const b of S.balls) if (!b.alive || b.live) { const sp = L.ballSpawns[b.i]; if (sp.x > S.chk.x + 6 * T) { b.x = sp.x; b.y = 0; b.vx = -60 * b.sp; b.vy = 0; b.alive = true; b.live = false; } } }
// one fixed 1/60 s step. inp = { l, r, j } (j = jump held)
export function step(S, L, inp, dt = 1 / 60) {
  if (S.over) return S; S.t += dt; const p = S.p, P = PHYS;
  if (S.dead > 0) { S.dead -= dt; p.vy += P.g * dt * .6; p.y += p.vy * dt * .5; if (S.dead <= 0) respawn(S, L); return S; }
  if (p.inv > 0) p.inv -= dt;
  // movers first, so standing on one carries the runner
  const mp = L.movers.map(m => moverPos(m, S.t)), mprev = L.movers.map(m => moverPos(m, S.t - dt));
  if (p.mover >= 0 && p.on) p.x += mp[p.mover] - mprev[p.mover];
  const dir = (inp.r ? 1 : 0) - (inp.l ? 1 : 0); if (dir) p.face = dir;
  const a = p.on ? P.acc : P.air;
  if (dir) { p.vx += dir * a * dt; if (Math.abs(p.vx) > P.max) p.vx = Math.sign(p.vx) * P.max; }
  else if (p.on) { const f = P.fric * dt; p.vx = Math.abs(p.vx) <= f ? 0 : p.vx - Math.sign(p.vx) * f; }
  else p.vx *= .985;
  // jump: buffered press, coyote time, release early for a short hop
  const press = inp.j && !p.jh; p.jh = !!inp.j; if (press) p.buf = P.buffer; else p.buf = Math.max(0, p.buf - dt);
  p.coy = p.on ? P.coyote : Math.max(0, p.coy - dt);
  if (p.buf > 0 && p.coy > 0) { p.vy = -P.jump; p.on = false; p.coy = 0; p.buf = 0; p.mover = -1; S.ev.push('jump'); }
  if (!inp.j && p.vy < -P.cut) p.vy = -P.cut;
  p.vy = Math.min(1100, p.vy + P.g * dt);
  // move x, then y, against the tiles
  const hw = P.pw / 2;
  p.x += p.vx * dt;
  { const r0 = Math.floor((p.y + 2) / T), r1 = Math.floor((p.y + P.ph - 3) / T);
    if (p.vx > 0 || dir > 0) { const c = Math.floor((p.x + hw) / T); for (let r = r0; r <= r1; r++) if (solid(tileAt(L, c, r))) { p.x = c * T - hw - .01; p.vx = 0; break; } }
    if (p.vx < 0 || dir < 0) { const c = Math.floor((p.x - hw) / T); for (let r = r0; r <= r1; r++) if (solid(tileAt(L, c, r))) { p.x = (c + 1) * T + hw + .01; p.vx = 0; break; } } }
  const oy = p.y; p.y += p.vy * dt; const wasOn = p.on; p.on = false; p.mover = -1;
  { const c0 = Math.floor((p.x - hw + 1) / T), c1 = Math.floor((p.x + hw - 1) / T);
    if (p.vy >= 0) { const rb = Math.floor((p.y + P.ph) / T), ob = oy + P.ph;
      for (let c = c0; c <= c1; c++) { const ch = tileAt(L, c, rb); if (solid(ch) || (ch === '=' && ob <= rb * T + 1)) { p.y = rb * T - P.ph; p.vy = 0; p.on = true; break; } }
      if (!p.on) for (let i = 0; i < L.movers.length; i++) { const m = L.movers[i], mx = mp[i]; if (p.x + hw > mx + 2 && p.x - hw < mx + m.w - 2 && ob <= m.y + 1 && p.y + P.ph >= m.y) { p.y = m.y - P.ph; p.vy = 0; p.on = true; p.mover = i; break; } } }
    else { const rt = Math.floor(p.y / T); for (let c = c0; c <= c1; c++) if (solid(tileAt(L, c, rt))) { p.y = (rt + 1) * T; p.vy = 0; break; } } }
  if (p.on && !wasOn) S.ev.push('land');
  // hazards: water, cactus, falling off the roofs
  { const c0 = Math.floor((p.x - hw + 4) / T), c1 = Math.floor((p.x + hw - 4) / T), r0 = Math.floor((p.y + 6) / T), r1 = Math.floor((p.y + P.ph - 4) / T);
    for (let c = c0; c <= c1; c++) for (let r = r0; r <= r1; r++) { const ch = tileAt(L, c, r);
      if (ch === 'w') { hurt(S, L, 'splash'); return S; }
      if (ch === 'C') { const cx = c * T + T / 2; if (Math.abs(p.x - cx) < hw + 9 && p.y + P.ph > r * T + 8) { hurt(S, L, 'cactus'); return S; } } } }
  if (p.y > ROWS * T + 40) { S.dead = 0; S.p.inv = 0; hurt(S, L, 'fall'); return S; }
  // beach balls: they roll, bounce off walls, fall into pools; jump on one to pop it
  for (const b of S.balls) { if (!b.alive) continue;
    if (!b.live) { if (b.x - p.x < 15 * T) { b.live = true; b.y = 0; for (let r = 0; r < ROWS; r++) if (solid(tileAt(L, Math.floor(b.x / T), r))) { b.y = r * T - 17; break; } } else continue; }
    b.vy = Math.min(1000, b.vy + P.g * .8 * dt); b.x += b.vx * dt; b.rot += b.vx * dt / 17;
    { const c = Math.floor((b.x + Math.sign(b.vx) * 17) / T), r = Math.floor(b.y / T), ch = tileAt(L, c, r); if (solid(ch) || ch === 'C') b.vx = -b.vx; }
    b.y += b.vy * dt; { const r = Math.floor((b.y + 17) / T), c = Math.floor(b.x / T), ch = tileAt(L, c, r); if (solid(ch)) { b.y = r * T - 17; b.vy = b.vy > 300 ? -b.vy * .35 : 0; } if (ch === 'w' || b.y > ROWS * T + 60) b.alive = false; }
    const dx = p.x - b.x, dy = (p.y + P.ph / 2) - b.y;
    if (Math.abs(dx) < hw + 15 && Math.abs(dy) < P.ph / 2 + 15) {
      if (p.vy > 60 && p.y + P.ph - b.y < 6) { b.alive = false; p.vy = -620; S.pops++; S.ev.push('pop'); }
      else { hurt(S, L, 'ball'); return S; } } }
  // coins and keys
  for (const it of L.items) { if (S.got[it.id]) continue; if (Math.abs(p.x - it.x) < 24 && Math.abs(p.y + P.ph / 2 - it.y) < 34) { S.got[it.id] = 1; if (it.k === 'key') { S.keys++; S.ev.push('key'); } else { S.coins++; S.ev.push('coin'); } } }
  // umbrella flags save your spot
  L.checks.forEach((c, i) => { if (i > S.chkI && p.x > c.x - 10) { S.chkI = i; S.chk = { x: c.x, y: c.y }; S.ev.push('check'); } });
  // the front door
  if (p.x > L.door.x + 18 && p.on) { if (S.keys >= L.keys) S.over = 'win'; else if (!S.needKeys) { S.needKeys = 1; S.ev.push('locked'); } }
  else S.needKeys = 0;
  return S;
}
export const clone = S => ({ ...S, p: { ...S.p }, balls: S.balls.map(b => ({ ...b })), got: S.got.slice(), chk: { ...S.chk }, ev: [] });

const TOUR = ['easy', 'medium', 'hard'];
const THEME = {
  deck: { sky0: '#d9eef0', sky1: '#ffffff', far: '#b3dde2', fill: '#f4f6f6', line: '#d5dcdd', cap: '#017785', capHi: '#ffffff', ledge: '#ffffff', ledgeEdge: '#017785' },
  dune: { sky0: '#eef7f8', sky1: '#ffffff', far: '#d5dcdd', fill: '#e5e1d8', line: '#d2ccbf', cap: '#cfc8b9', capHi: '#f4f1ea', ledge: '#9aa4a6', ledgeEdge: '#5b676a' },
  roof: { sky0: '#014b54', sky1: '#017785', far: '#01606b', fill: '#3d4548', line: '#2c3335', cap: '#ffffff', capHi: '#e9eded', ledge: '#8d999c', ledgeEdge: '#0d1517' },
};
export function mount(stage, ctx) {
  const V = ctx.variant || {}, order = V.tour ? TOUR : [V.level || 'easy'];
  let li = 0, L = buildLevel(order[0]), S = newState(L, 3), totals = { coins: 0, keys: 0, t: 0 };
  stage.innerHTML = `<style>
  .rr-wrap{display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none}
  .rr-hud{display:flex;gap:8px}.rr-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:center;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .rr-hud b{font-size:18px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.rr-hud small{font-weight:700;color:var(--muted);font-size:12px;overflow:hidden;text-overflow:ellipsis}
  .rr-hud svg{width:20px;height:20px;flex:none}.rr-hud .lv{flex:1.6}
  .rr-box{position:relative;width:100%;height:clamp(280px,min(calc(100vh - 420px),80vw),900px);height:clamp(280px,min(calc(100svh - 420px),80vw),900px);border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#eef7f8;touch-action:none}
  .rr-c{display:block;width:100%;height:100%;touch-action:none}
  .rr-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(255,255,255,.35)}
  .rr-card{background:#fff;border-radius:22px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(13,21,23,.22);text-align:center;width:min(92%,420px)}
  .rr-card img{width:min(62%,220px);height:auto;display:block;margin:0 auto 10px}
  .rr-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:4px 0 6px;font-weight:400}.rr-card p{margin:0 0 14px;color:var(--ink2);font-size:15px;line-height:1.4}
  .rr-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .rr-go:active{background:var(--brand-d)}
  .rr-ctl{display:grid;grid-template-columns:1fr 1fr 1.5fr;gap:10px;touch-action:none}
  .rr-ctl button{min-height:84px;border:0;border-radius:18px;font:800 19px Manrope,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;touch-action:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;background:var(--t100);color:var(--brand-dd);box-shadow:0 3px 0 var(--t200)}
  .rr-ctl button svg{width:34px;height:34px;pointer-events:none}.rr-ctl button span{pointer-events:none}
  .rr-ctl button.on{background:var(--brand);color:#fff;box-shadow:0 1px 0 var(--brand-dd);transform:translateY(2px)}
  .rr-ctl .jp{background:#0d1517;color:#fff;box-shadow:0 3px 0 #000}.rr-ctl .jp.on{background:#2c3335;box-shadow:0 1px 0 #000}
  @media (max-width:600px){.rr-ctl button{min-height:64px;font-size:16px}.rr-ctl button svg{width:28px;height:28px}.rr-hud b{font-size:16px}.rr-hud div{padding:5px 7px;gap:4px}.rr-hud .lv small{font-size:11px}.rr-box{height:clamp(230px,min(calc(100vh - 560px),80vw),800px);height:clamp(230px,min(calc(100svh - 560px),80vw),800px)}.rr-hud .lv{display:none}}
  </style><div class="rr-wrap"><div class="rr-hud"><div class="lv"><small id="rrLv"></small></div>
  <div><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="12" r="5" fill="none" stroke="#017785" stroke-width="2.6"/><path d="M13 12h9M18 12v4M21 12v3" stroke="#017785" stroke-width="2.6" stroke-linecap="round"/></svg><b id="rrK">0/3</b></div>
  <div><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="#017785"/><circle cx="12" cy="12" r="5.5" fill="none" stroke="#fff" stroke-width="2"/></svg><b id="rrCo">0</b></div>
  <div id="rrLi" aria-label="Lives"></div></div>
  <div class="rr-box" id="rrBox"><canvas class="rr-c" id="rrCv" aria-label="The level. Use the buttons below to run and jump."></canvas><div class="rr-ov" id="rrOv"></div></div>
  <div class="rr-ctl" id="rrCtl">
   <button data-k="l" aria-label="Run left"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Left</span></button>
   <button data-k="r" aria-label="Run right"><span>Right</span><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
   <button data-k="j" class="jp" aria-label="Jump"><svg viewBox="0 0 24 24"><path d="M5 15l7-7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Jump</span></button></div></div>`;
  const $ = s => stage.querySelector(s), BOX = $('#rrBox'), CV = $('#rrCv'), X = CV.getContext('2d'), OV = $('#rrOv'), CTL = $('#rrCtl');
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo.png';
  let W = 0, H = 0, Z = 1, DPR = 1, camX = 0;
  function size() { const r = BOX.getBoundingClientRect(); DPR = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, r.width); H = Math.max(200, r.height); CV.width = Math.round(W * DPR); CV.height = Math.round(H * DPR); Z = H / (ROWS * T); draw(); }
  const RO = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(size) : null; if (RO) RO.observe(BOX);
  const input = { l: false, r: false, j: false };
  let state = 'ready', raf = 0, lastT = 0, acc = 0, done = false, destroyed = false, paused = false, flash = 0, msg = '', msgT = 0, parts = [];
  const fx = (x, y, n, col) => { for (let i = 0; i < n; i++) parts.push({ x, y, vx: (Math.random() - .5) * 300, vy: -Math.random() * 320 - 60, t: .6 + Math.random() * .3, col }); };
  const say = (m, t = 1.6) => { msg = m; msgT = t; };
  // ---- drawing
  const rr = (x, y, w, h, r) => { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); };
  function sky(th) { const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, th.sky0); g.addColorStop(1, th.sky1); X.fillStyle = g; X.fillRect(0, 0, W, H);
    const sx = W * .78 - camX * .05 * Z; X.fillStyle = L.theme === 'roof' ? 'rgba(255,255,255,.85)' : 'rgba(255,255,255,.95)'; X.beginPath(); X.arc(sx, H * .16, H * .07, 0, TAU); X.fill();
    if (L.theme === 'roof') { X.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 30; i++) { const x = ((i * 137.5 - camX * .08 * Z) % (W + 40) + W + 40) % (W + 40) - 20, y = (i * 53) % (H * .45); X.fillRect(x, y, 2, 2); } }
    // far houses (parallax)
    const par = .3, base = H * .72; X.fillStyle = th.far;
    for (let i = -1; i < 14; i++) { const wx = i * 260 * Z - (camX * par * Z) % (260 * Z), hgt = (70 + ((i * 7919 + Math.floor(camX * par / 260) * 13) % 5) * 22) * Z;
      X.fillRect(wx, base - hgt, 150 * Z, hgt + H); X.beginPath(); X.moveTo(wx - 12 * Z, base - hgt); X.lineTo(wx + 75 * Z, base - hgt - 40 * Z); X.lineTo(wx + 162 * Z, base - hgt); X.fill();
      if (L.theme !== 'roof') { X.fillStyle = 'rgba(255,255,255,.55)'; X.fillRect(wx + 24 * Z, base - hgt + 22 * Z, 30 * Z, 24 * Z); X.fillRect(wx + 92 * Z, base - hgt + 22 * Z, 30 * Z, 24 * Z); X.fillStyle = th.far; }
      else { X.fillStyle = 'rgba(179,221,226,.5)'; for (let k = 0; k < 3; k++) X.fillRect(wx + (18 + k * 44) * Z, base - hgt + 20 * Z, 22 * Z, 16 * Z); X.fillStyle = th.far; } }
    if (L.theme !== 'roof') { X.fillStyle = 'rgba(1,96,107,.35)'; for (let i = -1; i < 10; i++) { const px = i * 380 * Z - (camX * .5 * Z) % (380 * Z) + 120 * Z; palm(px, H * .78, .9 * Z, 'rgba(1,96,107,.35)'); } } }
  function palm(x, y, s, col) { X.save(); X.translate(x, y); X.scale(s, s); X.strokeStyle = col; X.lineWidth = 7; X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(10, -50, 2, -100); X.stroke(); X.fillStyle = col; for (let k = 0; k < 5; k++) { X.save(); X.translate(2, -100); X.rotate(-Math.PI / 2 + (k - 2) * .62); X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(22, -14, 48, 6); X.quadraticCurveTo(22, 2, 0, 0); X.fill(); X.restore(); } X.restore(); }
  const sx = x => (x - camX) * Z, sy = y => y * Z;
  function tiles(th) { const c0 = Math.max(0, Math.floor(camX / T) - 1), c1 = Math.min(L.W - 1, Math.ceil((camX + W / Z) / T) + 1), s = T * Z + .6;
    for (let c = c0; c <= c1; c++) for (let r = 0; r < ROWS; r++) { const ch = L.cols[c][r], x = sx(c * T), y = sy(r * T);
      if (ch === '#') { X.fillStyle = th.fill; X.fillRect(x, y, s, s); const top = r === 0 || L.cols[c][r - 1] !== '#';
        if (L.theme === 'deck') { X.fillStyle = th.line; X.fillRect(x, y + s * .5, s, 1.5 * Z); if ((c + r) % 2) X.fillRect(x + s * .5, y, 1.5 * Z, s * .5); else X.fillRect(x + s * .2, y + s * .5, 1.5 * Z, s * .5); }
        else if (L.theme === 'dune') { X.fillStyle = th.line; X.fillRect(x + s * ((c * 7 + r * 3) % 5) / 6, y + s * ((c * 3 + r * 5) % 4) / 5 + 6 * Z, 3 * Z, 3 * Z); }
        else { X.fillStyle = th.line; X.fillRect(x, y, 1.5 * Z, s); if (!top && r % 2 === 0) { X.fillStyle = (c * 5 + r) % 3 ? '#b3dde2' : '#5b676a'; X.fillRect(x + s * .25, y + s * .25, s * .5, s * .45); } }
        if (top) { X.fillStyle = th.cap; X.fillRect(x, y, s, 8 * Z); X.fillStyle = th.capHi; X.fillRect(x, y, s, 2.5 * Z); } }
      else if (ch === '=') { X.fillStyle = th.ledge; rr(x + 1, y, s - 2, 12 * Z, 4 * Z); X.fill(); X.fillStyle = th.ledgeEdge; X.fillRect(x + 1, y + 9 * Z, s - 2, 3 * Z); }
      else if (ch === 'w') { if (L.cols[c][r - 1] !== 'w') { const gw = X.createLinearGradient(0, y, 0, y + (ROWS - r) * s); gw.addColorStop(0, '#2bb3c0'); gw.addColorStop(1, '#014b54'); X.fillStyle = gw; X.fillRect(x, y + 8 * Z, s, (ROWS - r) * s);
          X.strokeStyle = 'rgba(255,255,255,.85)'; X.lineWidth = 2 * Z; X.beginPath(); for (let k = 0; k <= 8; k++) { const xx = x + k * s / 8, yy = y + 9 * Z + Math.sin(k * .8 + S.t * 4 + c) * 2.5 * Z; k ? X.lineTo(xx, yy) : X.moveTo(xx, yy); } X.stroke(); } }
      else if (ch === 'C') cactus(x + s / 2, y + s, Z); } }
  function cactus(x, y, z) { X.save(); X.translate(x, y); X.scale(z, z); X.fillStyle = '#01606b'; rr(-7, -40, 14, 40, 7); X.fill(); rr(-19, -30, 9, 18, 4.5); X.fill(); rr(-19, -16, 18, 7, 3.5); X.fill(); rr(10, -34, 9, 16, 4.5); X.fill(); rr(1, -22, 18, 7, 3.5); X.fill();
    X.strokeStyle = 'rgba(255,255,255,.5)'; X.lineWidth = 1.4; X.beginPath(); X.moveTo(0, -36); X.lineTo(0, -4); X.stroke(); X.restore(); }
  function deco() { for (const d of L.deco) { const x = sx(d.c * T + T / 2), y = sy(d.r * T);
      if (d.kind === 'palm') palm(x, y, .8 * Z, '#01606b');
      else if (d.kind === 'cactus2') cactus(x, y, 1.3 * Z);
      else if (d.kind === 'chair') { X.save(); X.translate(x, y); X.scale(Z, Z); X.strokeStyle = '#5b676a'; X.lineWidth = 3; X.beginPath(); X.moveTo(-26, 0); X.lineTo(-20, -10); X.lineTo(22, -10); X.lineTo(28, 0); X.moveTo(14, -10); X.lineTo(26, -30); X.stroke(); X.fillStyle = '#017785'; X.beginPath(); X.moveTo(-22, -13); X.lineTo(15, -13); X.lineTo(26, -33); X.lineTo(22, -35); X.lineTo(11, -17); X.lineTo(-22, -17); X.fill();
        X.strokeStyle = '#0d1517'; X.lineWidth = 2.5; X.beginPath(); X.moveTo(-34, 0); X.lineTo(-34, -70); X.stroke(); X.fillStyle = '#fff'; X.beginPath(); X.moveTo(-74, -66); X.quadraticCurveTo(-34, -96, 6, -66); X.closePath(); X.fill(); X.fillStyle = '#017785'; X.beginPath(); X.moveTo(-48, -66); X.quadraticCurveTo(-34, -92, -20, -66); X.closePath(); X.fill(); X.restore(); } } }
  function items() { for (const it of L.items) { if (S.got[it.id]) continue; const x = sx(it.x), y = sy(it.y + Math.sin(S.t * 3 + it.id) * 3); if (x < -40 || x > W + 40) continue;
      if (it.k === 'coin') { const w = Math.abs(Math.cos(S.t * 3 + it.id * .7)) * 11 * Z + 2 * Z; X.fillStyle = '#017785'; X.beginPath(); X.ellipse(x, y, w, 11 * Z, 0, 0, TAU); X.fill(); X.strokeStyle = '#fff'; X.lineWidth = 2 * Z; X.beginPath(); X.ellipse(x, y, w * .55, 6.5 * Z, 0, 0, TAU); X.stroke(); }
      else { X.save(); X.translate(x, y); X.scale(Z, Z); X.fillStyle = 'rgba(1,119,133,.18)'; X.beginPath(); X.arc(0, 0, 22, 0, TAU); X.fill(); X.rotate(-.5); X.strokeStyle = '#0d1517'; X.lineWidth = 7; X.lineCap = 'round'; X.beginPath(); X.arc(-7, 0, 8, 0, TAU); X.moveTo(1, 0); X.lineTo(18, 0); X.moveTo(13, 0); X.lineTo(13, 7); X.moveTo(18, 0); X.lineTo(18, 6); X.stroke();
        X.strokeStyle = '#fff'; X.lineWidth = 3; X.beginPath(); X.arc(-7, 0, 8, 0, TAU); X.moveTo(1, 0); X.lineTo(18, 0); X.moveTo(13, 0); X.lineTo(13, 7); X.moveTo(18, 0); X.lineTo(18, 6); X.stroke(); X.restore(); } } }
  function balls() { for (const b of S.balls) { if (!b.alive || !b.live) continue; const x = sx(b.x), y = sy(b.y), r = 17 * Z; X.save(); X.translate(x, y); X.rotate(b.rot); X.fillStyle = '#fff'; X.beginPath(); X.arc(0, 0, r, 0, TAU); X.fill();
      for (let k = 0; k < 3; k++) { X.fillStyle = k === 0 ? '#017785' : k === 1 ? '#8d999c' : '#0d1517'; X.beginPath(); X.moveTo(0, 0); X.arc(0, 0, r, k * TAU / 3, k * TAU / 3 + TAU / 6); X.closePath(); X.fill(); }
      X.fillStyle = '#fff'; X.beginPath(); X.arc(0, 0, r * .22, 0, TAU); X.fill(); X.restore(); X.strokeStyle = '#0d1517'; X.lineWidth = 1.6 * Z; X.beginPath(); X.arc(x, y, r, 0, TAU); X.stroke(); } }
  function movers() { L.movers.forEach(m => { const x = sx(moverPos(m, S.t)), y = sy(m.y), w = m.w * Z;
      if (L.theme === 'roof') { X.strokeStyle = '#8d999c'; X.lineWidth = 2 * Z; X.beginPath(); X.moveTo(x + 8 * Z, y); X.lineTo(x + 8 * Z, 0); X.moveTo(x + w - 8 * Z, y); X.lineTo(x + w - 8 * Z, 0); X.stroke(); X.fillStyle = '#e9eded'; rr(x, y, w, 14 * Z, 3 * Z); X.fill(); X.fillStyle = '#017785'; X.fillRect(x, y + 10 * Z, w, 4 * Z); }
      else { X.fillStyle = '#fff'; rr(x, y - 2 * Z, w, 16 * Z, 8 * Z); X.fill(); X.fillStyle = '#017785'; for (let k = 1; k < 6; k += 2) X.fillRect(x + k * w / 6, y - 2 * Z, w / 6, 16 * Z); X.strokeStyle = '#01606b'; X.lineWidth = 1.5 * Z; rr(x, y - 2 * Z, w, 16 * Z, 8 * Z); X.stroke(); } }); }
  function flags() { L.checks.forEach((c, i) => { const x = sx(c.x), y = sy(c.y), on = i <= S.chkI; X.strokeStyle = '#0d1517'; X.lineWidth = 3 * Z; X.beginPath(); X.moveTo(x, y); X.lineTo(x, y - 74 * Z); X.stroke();
      X.fillStyle = on ? '#017785' : '#fff'; X.beginPath(); X.moveTo(x - 34 * Z, y - 66 * Z); X.quadraticCurveTo(x, y - 98 * Z, x + 34 * Z, y - 66 * Z); X.closePath(); X.fill(); X.strokeStyle = on ? '#014b54' : '#8d999c'; X.lineWidth = 1.5 * Z; X.stroke();
      X.fillStyle = on ? '#fff' : '#017785'; X.beginPath(); X.moveTo(x - 10 * Z, y - 66 * Z); X.quadraticCurveTo(x, y - 94 * Z, x + 10 * Z, y - 66 * Z); X.closePath(); X.fill(); }); }
  function door() { const d = L.door, x = sx(d.x), y = sy(d.y), w = d.w * Z, h = 2.6 * T * Z, open = S.keys >= L.keys;
    X.fillStyle = '#fff'; X.fillRect(x, y - h, w, h); X.strokeStyle = '#8d999c'; X.lineWidth = 1.5 * Z; X.strokeRect(x, y - h, w, h);
    X.fillStyle = '#017785'; X.beginPath(); X.moveTo(x - 12 * Z, y - h); X.lineTo(x + w / 2, y - h - 36 * Z); X.lineTo(x + w + 12 * Z, y - h); X.closePath(); X.fill();
    const dw = w * .42, dh = h * .62, dx = x + (w - dw) / 2, dy = y - dh; X.fillStyle = '#0d1517'; X.fillRect(dx, dy, dw, dh);
    if (open) { X.fillStyle = '#b3dde2'; X.fillRect(dx + 3 * Z, dy + 3 * Z, dw - 6 * Z, dh - 3 * Z); X.fillStyle = '#0d1517'; X.beginPath(); X.moveTo(dx, dy); X.lineTo(dx + dw * .45, dy + 6 * Z); X.lineTo(dx + dw * .45, y); X.lineTo(dx, y); X.fill(); }
    else { X.fillStyle = '#fff'; X.beginPath(); X.arc(dx + dw / 2, dy + dh * .45, 6 * Z, 0, TAU); X.fill(); X.fillRect(dx + dw / 2 - 2.5 * Z, dy + dh * .45, 5 * Z, 12 * Z); }
    X.fillStyle = '#017785'; X.font = `800 ${Math.round(11 * Z)}px Manrope, system-ui, sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(open ? 'WELCOME' : `${S.keys}/${L.keys} KEYS`, x + w / 2, y - h + 14 * Z);
    if (LOGO.complete && LOGO.naturalWidth) { const lw = w * .7, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.drawImage(LOGO, x + (w - lw) / 2, y - h + 24 * Z, lw, lh); } }
  function runner() { const p = S.p; if (S.dead <= 0 && p.inv > 0 && Math.floor(p.inv * 10) % 2) return; const x = sx(p.x), y = sy(p.y + PHYS.ph); X.save(); X.translate(x, y); X.scale(Z * p.face, Z);
    const run = p.on && Math.abs(p.vx) > 20, ph = S.t * 16, lg = run ? Math.sin(ph) * 9 : 0, air = !p.on;
    X.strokeStyle = '#0d1517'; X.lineWidth = 6; X.lineCap = 'round'; X.beginPath(); X.moveTo(-5, -16); X.lineTo(-5 + (air ? -6 : lg), air ? -6 : 0); X.moveTo(5, -16); X.lineTo(5 + (air ? 8 : -lg), air ? -9 : 0); X.stroke();
    X.fillStyle = '#017785'; rr(-12, -36, 24, 23, 8); X.fill(); X.fillStyle = '#fff'; X.fillRect(-12, -22, 24, 3);
    X.strokeStyle = '#0d1517'; X.lineWidth = 5; X.beginPath(); X.moveTo(-9, -31); X.lineTo(-16 - (run ? lg * .4 : 0), air ? -44 : -20); X.moveTo(9, -31); X.lineTo(16 + (run ? lg * .4 : 0), air ? -44 : -20); X.stroke();
    X.fillStyle = '#fff'; X.beginPath(); X.arc(0, -44, 10, 0, TAU); X.fill(); X.strokeStyle = '#0d1517'; X.lineWidth = 1.6; X.stroke();
    X.fillStyle = '#0d1517'; rr(-1, -48, 11, 5, 2); X.fill();
    X.fillStyle = '#fff'; X.beginPath(); X.ellipse(0, -52, 16, 4, 0, 0, TAU); X.fill(); X.stroke(); rr(-9, -62, 18, 10, 5); X.fill(); X.stroke(); X.fillStyle = '#017785'; X.fillRect(-9, -55, 18, 3);
    X.restore(); }
  function draw() { if (!W) return; X.setTransform(DPR, 0, 0, DPR, 0, 0); const th = THEME[L.theme]; const vw = W / Z; camX = Math.max(0, Math.min(L.W * T - vw, S.p.x - vw * .36));
    sky(th); deco(); flags(); door(); tiles(th); movers(); items(); balls(); runner();
    for (const q of parts) { X.globalAlpha = Math.max(0, Math.min(1, q.t * 2)); X.fillStyle = q.col; X.beginPath(); X.arc(sx(q.x), sy(q.y), 4 * Z, 0, TAU); X.fill(); } X.globalAlpha = 1;
    if (flash > 0) { X.fillStyle = `rgba(255,255,255,${flash})`; X.fillRect(0, 0, W, H); }
    if (msgT > 0 && msg) { X.save(); X.globalAlpha = Math.min(1, msgT * 2); X.font = `800 ${Math.round(Math.max(16, Math.min(26, W * .045)))}px Manrope, system-ui, sans-serif`; const tw = X.measureText(msg).width + 34, bh = 44; X.fillStyle = 'rgba(13,21,23,.82)'; rr((W - tw) / 2, 14, tw, bh, 22); X.fill(); X.fillStyle = '#fff'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(msg, W / 2, 14 + bh / 2 + 1); X.restore(); }
    if (state === 'count') { const n = Math.ceil(cd); X.save(); X.font = `400 ${Math.round(H * .22)}px Gilda, Georgia, serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineWidth = 10; X.strokeStyle = 'rgba(13,21,23,.5)'; const s2 = n > 0 ? String(n) : 'Go!'; X.strokeText(s2, W / 2, H * .42); X.fillStyle = '#fff'; X.fillText(s2, W / 2, H * .42); X.restore(); } }
  // ---- hud
  let hk = '';
  const heart = on => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" fill="${on ? '#017785' : 'none'}" stroke="${on ? '#017785' : '#b9c1c3'}" stroke-width="2"/></svg>`;
  function hud() { const k = [li, S.keys, S.coins, S.lives].join('|'); if (k === hk) return; hk = k; $('#rrLv').textContent = (order.length > 1 ? `${li + 1}/${order.length} · ` : '') + L.name + ' · ' + L.sub; $('#rrK').textContent = S.keys + '/' + L.keys; $('#rrCo').textContent = totals.coins + S.coins;
    $('#rrLi').innerHTML = [0, 1, 2].map(i => heart(i < S.lives)).join(''); }
  // ---- loop
  let cd = 0;
  function events() { for (const e of S.ev) {
      if (e === 'coin') { const it = S.p; fx(it.x, it.y, 3, '#017785'); }
      else if (e === 'key') { say(S.keys >= L.keys ? 'All keys! Run to the front door' : `Key ${S.keys} of ${L.keys}`); fx(S.p.x, S.p.y, 10, '#0d1517'); }
      else if (e === 'pop') { say('Pop!', .8); fx(S.p.x, S.p.y + PHYS.ph, 12, '#8d999c'); }
      else if (e === 'splash') { say('Splash! Into the pool'); fx(S.p.x, S.p.y + PHYS.ph, 18, '#2bb3c0'); }
      else if (e === 'cactus') { say('Ouch, a cactus!'); flash = .5; }
      else if (e === 'ball') { say('Bonk! A beach ball'); flash = .5; }
      else if (e === 'fall') { say('Whoops, a long drop!'); }
      else if (e === 'check') say('Spot saved');
      else if (e === 'locked') say(`Find all ${L.keys} keys to open the door`, 2.2); }
    S.ev.length = 0; }
  function tick(dt) { for (const q of parts) { q.t -= dt; q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 900 * dt; } parts = parts.filter(q => q.t > 0); if (flash > 0) flash = Math.max(0, flash - dt * 2); if (msgT > 0) msgT -= dt; }
  function loop(t) { raf = 0; if (done || paused) return; const fr = lastT ? Math.min(.1, (t - lastT) / 1000) : 1 / 60; lastT = t; API.frames++;
    if (state === 'count') { cd -= fr; if (cd <= -.4) { state = 'run'; ctx.status(`${L.name}: find ${L.keys} keys and reach the front door.`); } }
    else if (state === 'run' && !API.sim) { acc += fr; let n = 0; while (acc >= 1 / 60 && n < 6) { step(S, L, input); acc -= 1 / 60; n++; events(); if (S.over) break; } if (S.over) finish(); }
    tick(fr); hud(); draw(); if (!done) raf = requestAnimationFrame(loop); }
  function card(title, text, btn, id = 'rrGo') { OV.innerHTML = `<div class="rr-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><h3>${title}</h3><p>${text}</p>${btn ? `<button class="rr-go" id="${id}">${btn}</button>` : ''}</div>`; OV.style.display = ''; }
  const fmtT = s => { const m = Math.floor(s / 60), q = Math.floor(s - m * 60); return m + ':' + (q < 10 ? '0' : '') + q; };
  function finish() { if (S.over === 'win') { totals.coins += S.coins; totals.keys += S.keys; totals.t += S.t; draw();
      if (li < order.length - 1) { li++; const lives = S.lives; state = 'between'; card(`${L.name} done!`, `Next: ${LEVELS[order[li]].name} (${LEVELS[order[li]].sub}). Your lives carry over.`, 'Next level', 'rrNext');
        OV.querySelector('#rrNext').addEventListener('click', () => { L = buildLevel(order[li]); S = newState(L, lives); API.S = S; API.L = L; hk = ''; parts = []; OV.style.display = 'none'; state = 'count'; cd = 1.6; lastT = 0; ctx.status('Get ready…'); });
        ctx.status(`${L.name} done! Tap Next level.`); return; }
      done = true; state = 'over'; const score = totals.coins * 10 + order.length * L.keys * 50 + S.lives * 100 + Math.max(0, Math.round(order.length * 120 - totals.t));
      card('Welcome home!', `You reached the front door${order.length > 1 ? ' of every house' : ' of ' + L.name} in ${fmtT(totals.t)} with ${totals.coins} coins.`);
      ctx.status(`You made it! ${totals.coins} coins, ${S.lives} ${S.lives === 1 ? 'life' : 'lives'} left.`);
      setTimeout(() => !destroyed && ctx.win({ text: `You ran ${order.length > 1 ? 'all ' + order.length + ' levels' : L.name + ' (' + L.sub + ')'} in ${fmtT(totals.t)}, found every key and picked up ${totals.coins} coins!`, score }), 1100); }
    else { done = true; state = 'over'; draw(); const where = Math.round(Math.max(0, Math.min(1, S.p.x / L.door.x)) * 100);
      card('Out of lives', `You got ${where}% of the way through ${L.name}.`); ctx.status(`Out of lives, ${where}% of the way through ${L.name}.`);
      setTimeout(() => !destroyed && ctx.lose({ title: 'Out of lives', text: `You got ${where}% of the way through ${L.name}. Jump on beach balls from above to pop them, and look for the umbrella flags: they save your spot.` }), 1100); } }
  function start() { if (state !== 'ready') return; OV.style.display = 'none'; state = 'count'; cd = 1.6; lastT = 0; ctx.status('Get ready…'); raf = raf || requestAnimationFrame(loop); }
  const L0 = LEVELS[order[0]];
  card('Resort Run', order.length > 1 ? 'Run through all 3 houses: Desert Oasis, Sunlit Sandscape and Pinnacle Pointe. Find the keys in each one and reach the front door.' : `Run to the front door at ${L0.name} (${L0.sub}). Find all 3 keys on the way. Jump over pools and cacti, and jump on beach balls to pop them.`, 'Start');
  $('#rrGo').addEventListener('click', start);
  // ---- input: hold the buttons (several fingers at once), or the keyboard
  const held = new Map();
  const sync = () => { const v = [...held.values()]; input.l = v.includes('l'); input.r = v.includes('r'); input.j = v.includes('j'); CTL.querySelectorAll('button').forEach(b => b.classList.toggle('on', v.includes(b.dataset.k))); };
  CTL.addEventListener('pointerdown', e => { const b = e.target.closest('button[data-k]'); if (!b) return; e.preventDefault(); if (state === 'ready') start(); held.set(e.pointerId, b.dataset.k); try { b.setPointerCapture(e.pointerId); } catch (_) { } sync(); });
  const rel = e => { if (held.delete(e.pointerId)) sync(); };
  for (const el of [CTL, BOX]) { el.addEventListener('pointerup', rel); el.addEventListener('pointercancel', rel); el.addEventListener('lostpointercapture', rel); el.addEventListener('contextmenu', e => e.preventDefault()); el.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); }
  const keys = { ArrowRight: 'r', d: 'r', D: 'r', ArrowLeft: 'l', a: 'l', A: 'l', ArrowUp: 'j', w: 'j', W: 'j', ' ': 'j' };
  const kd = e => { const k = keys[e.key]; if (k) { e.preventDefault(); if (state === 'ready') start(); held.set('k' + k, k); sync(); } else if (e.key === 'Enter' && state === 'ready') { e.preventDefault(); start(); } };
  const ku = e => { const k = keys[e.key]; if (k) { held.delete('k' + k); sync(); } };
  document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
  const vis = () => { if (document.hidden && (state === 'run' || state === 'count')) { paused = true; held.clear(); sync(); card('Paused', 'Ready when you are.', 'Keep running', 'rrRes'); OV.querySelector('#rrRes').addEventListener('click', () => { paused = false; OV.style.display = 'none'; lastT = 0; raf = raf || requestAnimationFrame(loop); }); } };
  document.addEventListener('visibilitychange', vis);
  ctx.status(`${L.name}: find ${L.keys} keys and reach the front door. Tap Start.`);
  const API = { get S() { return S; }, set S(v) { S = v; }, get L() { return L; }, set L(v) { L = v; }, get state() { return state; }, input, start, step, clone, T, PHYS, frames: 0, sim: false };
  stage._resortrun = API;
  LOGO.onload = draw; size(); hud(); const onRz = () => size(); window.addEventListener('resize', onRz);
  return { destroy() { destroyed = true; done = true; cancelAnimationFrame(raf); if (RO) RO.disconnect(); document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); document.removeEventListener('visibilitychange', vis); window.removeEventListener('resize', onRz); } };
}

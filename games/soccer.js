// Resort Soccer: a quick 3-a-side arcade soccer match vs Relaxtay on a resort lawn (Nov 8 2026, console-soccer).
// Drag on the field to run with the player nearest the ball (it switches by itself). Tap or press Pass to pass,
// swipe or press Shoot to shoot. No ball? A swipe is a quick dash to win the ball back. Most goals when the clock runs out wins.
// Pure engine first (newMatch / step), so a match can be checked without the page.
const TAU = Math.PI * 2;
export const PW = 600, PH = 900, GW = 190, GX0 = (PW - GW) / 2, GX1 = (PW + GW) / 2;
export const LEVELS = {
  easy: { ai: .84, keep: 190, save: .55, tackle: 2.0, aim: 70, shootR: 240, think: .5, mySave: .7 },
  medium: { ai: .95, keep: 230, save: .7, tackle: 3.2, aim: 44, shootR: 280, think: .3, mySave: .6 },
  hard: { ai: 1.03, keep: 270, save: .82, tackle: 4.4, aim: 26, shootR: 320, think: .18, mySave: .5 },
};
const RUN = 235, PR = 16, BR = 8;
export function newMatch(o = {}) {
  const L = LEVELS[o.level || 'medium'];
  const mk = (team, role, x, y, n) => ({ team, role, x, y, hx: x, hy: y, vx: 0, vy: 0, n, cd: 0, dash: 0, dx: 0, dy: team ? 1 : -1, tk: 0 });
  const P = [mk(0, 'gk', PW / 2, PH - 34, 1), mk(0, 'f', PW * .3, PH * .62, 7), mk(0, 'f', PW * .7, PH * .62, 9),
             mk(1, 'gk', PW / 2, 34, 1), mk(1, 'f', PW * .3, PH * .38, 7), mk(1, 'f', PW * .7, PH * .38, 9)];
  const M = { t: 0, clock: o.secs || 120, secs: o.secs || 120, L, level: o.level || 'medium', P, ball: { x: PW / 2, y: PH / 2, vx: 0, vy: 0, z: 0, vz: 0, owner: -1, last: -1 }, score: [0, 0], ctl: 1, ev: [], over: '', pause: 0, golden: false, seed: o.seed || 3, aiT: 0, kick: 0 };
  kickoff(M, 0); return M;
}
function rnd(M) { M.seed = (M.seed * 16807) % 2147483647; return M.seed / 2147483647; }
export function kickoff(M, team) { const b = M.ball; b.x = PW / 2; b.y = PH / 2; b.vx = b.vy = b.vz = b.z = 0; b.owner = -1;
  for (const p of M.P) { p.vx = p.vy = 0; p.dash = 0; p.cd = 0; if (p.role === 'gk') { p.x = PW / 2; p.y = p.team ? 34 : PH - 34; } else { p.x = p.hx; p.y = p.hy; } }
  // the kicking-off team's first player starts on the ball
  const k = M.P.find(p => p.team === team && p.role === 'f'); k.x = PW / 2 - 4; k.y = PH / 2 + (team ? -22 : 22); M.pause = 1.1; M.kick = team; }
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function kickBall(M, p, tx, ty, speed, lift = 0) { const b = M.ball, dx = tx - b.x, dy = ty - b.y, d = Math.hypot(dx, dy) || 1; b.owner = -1; b.vx = dx / d * speed; b.vy = dy / d * speed; b.vz = lift; b.last = M.P.indexOf(p); p.cd = .3; }
export function shoot(M, p, dir) { const L = M.L, gy = p.team ? PH : 0, keeper = M.P.find(q => q.team !== p.team && q.role === 'gk');
  let tx, ty = gy;
  if (dir) { const s = (gy - p.y) / (dir.y || -1e-6); tx = s > 0 ? p.x + dir.x * s : p.x + dir.x * 400; if (s <= 0) ty = p.y + dir.y * 400; }
  else tx = keeper.x < PW / 2 ? GX1 - 26 : GX0 + 26;
  const far = Math.max(0, Math.hypot(tx - p.x, ty - p.y) - 160), err = (p.team ? L.aim : 24) + far * .35; tx += (rnd(M) - .5) * 2 * err;
  kickBall(M, p, tx, ty, 700, 120); M.ev.push({ e: 'shot', team: p.team }); }
export function pass(M, p, to) { const lead = .35; kickBall(M, p, to.x + to.vx * lead, to.y + to.vy * lead, Math.min(620, 300 + dist(p, to) * 1.1)); M.ev.push({ e: 'pass', team: p.team }); }
// the player you control: the one with the ball, else your outfield player nearest to it
export function pickCtl(M) { const b = M.ball, own = M.P[b.owner]; if (own && own.team === 0 && own.role === 'f') return b.owner;
  let best = -1, bd = 1e9; M.P.forEach((p, i) => { if (p.team === 0 && p.role === 'f') { const d = dist(p, b) - (i === M.ctl ? 30 : 0); if (d < bd) { bd = d; best = i; } } }); return best; }
function moveTo(p, tx, ty, sp, dt) { const dx = tx - p.x, dy = ty - p.y, d = Math.hypot(dx, dy); if (d < 3) { p.vx *= .8; p.vy *= .8; return; } const s = Math.min(sp, d * 4); p.vx += (dx / d * s - p.vx) * Math.min(1, dt * 10); p.vy += (dy / d * s - p.vy) * Math.min(1, dt * 10); }
function aiThink(M, p, i, dt) {
  const b = M.ball, L = M.L, mine = b.owner === i, sp = (p.team ? RUN * L.ai : RUN * .95) * (mine ? .95 : 1), goalY = p.team ? PH : 0, ownY = p.team ? 0 : PH, fwd = p.team ? 1 : -1;
  const mates = M.P.filter(q => q.team === p.team && q !== p), foes = M.P.filter(q => q.team !== p.team);
  if (p.role === 'gk') { // stay on the line, slide across with the ball, come for a loose ball close by
    const lineY = p.team ? 34 : PH - 34, gs = p.team ? L.keep : 215;
    let tx = Math.max(GX0 + 12, Math.min(GX1 - 12, PW / 2 + (b.x - PW / 2) * .55));
    const toward = p.team ? b.vy < -150 : b.vy > 150; let dive = 1; if (b.owner < 0 && toward) { const t = (lineY - b.y) / b.vy; if (t > 0 && t < 1.5) { tx = Math.max(GX0 - 10, Math.min(GX1 + 10, b.x + b.vx * t)); dive = 1.5; } }
    let ty = lineY; if (b.owner < 0 && Math.abs(b.y - lineY) < 120 && Math.abs(b.x - PW / 2) < GW / 2 + 40 && Math.hypot(b.vx, b.vy) < 260) { tx = b.x; ty = b.y; }
    if (mine) { p.hold = (p.hold || 0) + dt; tx = p.x; ty = lineY; if (p.hold > .8) { p.hold = 0; const to = mates.filter(q => q.role === 'f').sort((a, c) => (foes.filter(f => dist(f, a) < 70).length - foes.filter(f => dist(f, c) < 70).length) || (dist(a, p) - dist(c, p)))[0]; pass(M, p, to); } }
    const dx = tx - p.x, dy = ty - p.y, d = Math.hypot(dx, dy), s = Math.min(gs * dive, d * 5); p.vx = d ? dx / d * s : 0; p.vy = d ? dy / d * s : 0; return; }
  if (mine) { // dribble toward goal, pass when pressed, shoot in range
    const gx = PW / 2 + (p.x < PW / 2 ? 40 : -40), dg = Math.hypot(gx - p.x, goalY - p.y);
    const press = foes.filter(f => f.role === 'f' && dist(f, p) < 85).length;
    p.thinkT = (p.thinkT || 0) - dt;
    if (dg < (p.team ? L.shootR : 260) && p.thinkT <= 0) { shoot(M, p); return; }
    if (press && p.thinkT <= 0) { p.thinkT = L.think + .2; const m = mates.find(q => q.role === 'f'); if (m && foes.filter(f => dist(f, m) < 70).length === 0 && (m.y - p.y) * fwd > -90 && rnd(M) < .75) { pass(M, p, m); return; } }
    // steer around the nearest defender in front
    let tx = gx, ty = goalY; const ahead = foes.filter(f => f.role === 'f' && (f.y - p.y) * fwd > 0 && dist(f, p) < 120).sort((a, c) => dist(a, p) - dist(c, p))[0];
    if (ahead) tx = p.x + (p.x < ahead.x ? -140 : 140); tx = Math.max(40, Math.min(PW - 40, tx));
    moveTo(p, tx, ty, sp, dt); return; }
  const owner = M.P[b.owner], weHave = owner && owner.team === p.team;
  const chaser = (b.owner < 0 || !weHave) && mates.filter(q => q.role === 'f').every(q => dist(q, b) >= dist(p, b) - 8);
  if (chaser) { const t = Math.min(.5, dist(p, b) / 400); if (owner && !weHave && dist(p, b) > 40) { const gx = PW / 2 - b.x, gy = ownY - b.y, gd = Math.hypot(gx, gy) || 1; moveTo(p, b.x + b.vx * t + gx / gd * 34, b.y + b.vy * t + gy / gd * 34, sp, dt); } else moveTo(p, b.x + b.vx * t, b.y + b.vy * t, sp, dt); return; }
  if (weHave) { // get open further up the field
    const tx = owner.x < PW / 2 ? PW * .72 : PW * .28, ty = Math.max(90, Math.min(PH - 90, owner.y + fwd * 170)); moveTo(p, tx, ty, sp * .9, dt); return; }
  if (owner && !weHave && Math.abs(owner.y - ownY) < 340) { const gx = PW / 2 - owner.x, gy = ownY - owner.y, gd = Math.hypot(gx, gy) || 1; moveTo(p, owner.x + gx / gd * 70, owner.y + gy / gd * 70, sp, dt); return; }
  // defend: stand between the ball and our goal, near the other attacker
  const att = foes.filter(f => f.role === 'f' && f !== owner).sort((a, c) => Math.abs(a.y - ownY) - Math.abs(c.y - ownY))[0] || b;
  moveTo(p, (att.x + PW / 2) / 2, att.y + (ownY - att.y) * .25, sp * .9, dt); }
export function step(M, inp, dt = 1 / 60) {
  if (M.over) return M; M.ev.length && M.ev.splice(0, M.ev.length - 20);
  const b = M.ball, L = M.L;
  if (M.pause > 0) { M.pause -= dt; return M; }
  M.t += dt; M.clock -= dt;
  M.ctl = pickCtl(M); const me = M.P[M.ctl];
  for (let i = 0; i < M.P.length; i++) { const p = M.P[i]; if (p.cd > 0) p.cd -= dt; if (p.dash > 0) p.dash -= dt;
    if (i === M.ctl) { // you
      const mx = inp.mx || 0, my = inp.my || 0, m = Math.min(1, Math.hypot(mx, my)), sp = RUN * (b.owner === i ? .9 : 1) * (p.dash > 0 ? 1.7 : 1);
      if (m > .08) { const ux = mx / Math.hypot(mx, my), uy = my / Math.hypot(mx, my); p.vx += (ux * sp * m - p.vx) * Math.min(1, dt * 12); p.vy += (uy * sp * m - p.vy) * Math.min(1, dt * 12); p.dx = ux; p.dy = uy; }
      else if (p.dash > 0) { const s = Math.hypot(p.vx, p.vy) || 1; p.vx = p.vx / s * sp; p.vy = p.vy / s * sp; }
      else { p.vx *= Math.pow(.002, dt); p.vy *= Math.pow(.002, dt); }
      if (b.owner === i) { if (inp.shoot) shoot(M, p, inp.shoot === true ? null : inp.shoot); else if (inp.pass) { const to = M.P.find(q => q.team === 0 && q.role === 'f' && q !== p); pass(M, p, to); } }
      else if (inp.shoot && inp.shoot !== true) { p.dash = .35; const d = Math.hypot(inp.shoot.x, inp.shoot.y) || 1; p.vx = inp.shoot.x / d * RUN * 1.7; p.vy = inp.shoot.y / d * RUN * 1.7; M.ev.push({ e: 'dash' }); }
      else if (inp.pass && b.owner < 0 && dist(p, b) < 60) { /* tap near a loose ball: nothing special */ }
    } else aiThink(M, p, i, dt);
    p.x = Math.max(PR, Math.min(PW - PR, p.x + p.vx * dt)); p.y = Math.max(PR, Math.min(PH - PR, p.y + p.vy * dt));
    const s = Math.hypot(p.vx, p.vy); if (s > 20) { p.dx = p.vx / s; p.dy = p.vy / s; } }
  // players don't overlap
  for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) { const a = M.P[i], c = M.P[j], dx = c.x - a.x, dy = c.y - a.y, d = Math.hypot(dx, dy); if (d < PR * 2 && d > .01) { const k = (PR * 2 - d) / 2; a.x -= dx / d * k; a.y -= dy / d * k; c.x += dx / d * k; c.y += dy / d * k; } }
  // ball
  if (b.owner >= 0) { const o = M.P[b.owner]; b.x = o.x + o.dx * (PR + BR + 2); b.y = o.y + o.dy * (PR + BR + 2); b.vx = o.vx; b.vy = o.vy; b.z = 0;
    // tackles: touching the player with the ball can win it
    for (let i = 0; i < 6; i++) { const q = M.P[i]; if (q.team === o.team || q.cd > 0) continue; if (dist(q, o) < PR * 2 + 8) { const rate = q.role === 'gk' ? 4 : q.team === 1 ? L.tackle : (q.dash > 0 ? 7 : 1.7);
        if (o.role === 'gk' && q.team !== o.team) continue;
        const front = ((q.x - o.x) * o.dx + (q.y - o.y) * o.dy) / (dist(q, o) || 1) > -.2; if (rnd(M) < rate * (front ? 1 : .35) * dt) { b.owner = -1; const dx = b.x - o.x, dy = b.y - o.y, d = Math.hypot(dx, dy) || 1; b.vx = (q.vx + dx / d * 120); b.vy = (q.vy + dy / d * 120); o.cd = .55; M.ev.push({ e: 'tackle', team: q.team }); break; } } } }
  else { b.x += b.vx * dt; b.y += b.vy * dt; b.vz -= 900 * dt; b.z = Math.max(0, b.z + b.vz * dt); if (b.z === 0) b.vz = 0;
    const f = Math.pow(.42, dt); b.vx *= f; b.vy *= f;
    // walls bounce, except into the goal mouths
    if (b.x < BR) { b.x = BR; b.vx = Math.abs(b.vx) * .7; } if (b.x > PW - BR) { b.x = PW - BR; b.vx = -Math.abs(b.vx) * .7; }
    const inMouth = b.x > GX0 && b.x < GX1;
    if (b.y < 0) { if (inMouth) { goal(M, 0); return M; } b.y = 0; b.vy = Math.abs(b.vy) * .7; }
    if (b.y > PH) { if (inMouth) { goal(M, 1); return M; } b.y = PH; b.vy = -Math.abs(b.vy) * .7; }
    // pick up a loose ball (keepers can catch a fast one)
    let best = -1, bd = 1e9; for (let i = 0; i < 6; i++) { const p = M.P[i]; if (p.cd > 0) continue; const d = dist(p, b), sp = Math.hypot(b.vx, b.vy), reach = p.role === 'gk' ? 34 : PR + BR + 6;
      if (d < reach && (sp < 560 || p.role === 'gk') && b.z < 30 && d < bd) { bd = d; best = i; } }
    if (best >= 0) { const p = M.P[best]; let take = true;
      if (p.role === 'gk' && Math.hypot(b.vx, b.vy) > 380 && b.last >= 0 && M.P[b.last].team !== p.team) { const ok = rnd(M) < (p.team ? L.save : L.mySave);
        if (ok) M.ev.push({ e: 'save', team: p.team }); else { take = false; p.cd = .5; if (rnd(M) < .45) { b.vy = -b.vy * .35; b.vx = (rnd(M) - .5) * 360; M.ev.push({ e: 'parry', team: p.team }); } } }
      if (take) { b.owner = best; p.hold = 0; } } }
  if (M.clock <= 0) { if (M.score[0] !== M.score[1]) M.over = M.score[0] > M.score[1] ? 'win' : 'lose'; else if (!M.golden) { M.golden = true; M.clock = 45; M.ev.push({ e: 'golden' }); } else M.over = 'draw'; }
  return M; }
function goal(M, team) { M.score[team]++; M.ev.push({ e: 'goal', team }); if (M.golden) { M.over = team === 0 ? 'win' : 'lose'; return; } kickoff(M, 1 - team); M.pause = 1.6; }

const FIELD = { easy: 'Sunny Haven Retreat', medium: 'Paradise Retreat', hard: 'Regal Manor' };
export function mount(stage, ctx) {
  if (ctx.variant && ctx.variant.friend) { let F = null, dead = false; import('./soccer-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev3-soccer: Play on 2 devices (soccer-friend.js)
  const V = ctx.variant || {}, level = V.level || 'medium', secs = V.secs || 120, field = V.field || FIELD[level] || 'Paradise Retreat';
  let M = newMatch({ level, secs, seed: 1 + Math.floor(Math.random() * 1e6) });
  stage.innerHTML = `<style>
  .sc-wrap{display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none}
  .sc-hud{display:flex;gap:8px}.sc-hud div{background:var(--t50);border-radius:12px;padding:6px 12px;display:flex;align-items:center;gap:8px;white-space:nowrap;min-width:0;overflow:hidden}
  .sc-hud .sc-s{flex:1;justify-content:center}.sc-hud b{font-size:20px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.sc-hud small{font-weight:800;color:var(--ink2);font-size:13px}
  .sc-hud i{display:inline-block;width:12px;height:12px;border-radius:50%;flex:none}.sc-hud .tc{flex:none}
  .sc-box{position:relative;width:100%;height:clamp(300px,calc(100vh - 420px),980px);height:clamp(300px,calc(100svh - 420px),980px);border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#f4f6f6;touch-action:none}
  .sc-c{display:block;width:100%;height:100%;touch-action:none}
  .sc-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(255,255,255,.35)}
  .sc-card{background:#fff;border-radius:22px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(13,21,23,.22);text-align:center;width:min(92%,430px)}
  .sc-card img{width:min(62%,220px);height:auto;display:block;margin:0 auto 10px}
  .sc-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:4px 0 6px;font-weight:400}.sc-card p{margin:0 0 14px;color:var(--ink2);font-size:15px;line-height:1.4}
  .sc-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .sc-go:active{background:var(--brand-d)}
  .sc-ctl{display:grid;grid-template-columns:1fr 1fr;gap:10px;touch-action:none}
  .sc-ctl button{min-height:78px;border:0;border-radius:18px;font:800 19px Manrope,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;gap:10px;touch-action:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;background:var(--t100);color:var(--brand-dd);box-shadow:0 3px 0 var(--t200)}
  .sc-ctl button svg{width:30px;height:30px;pointer-events:none}.sc-ctl button span{pointer-events:none}
  .sc-ctl button.on{transform:translateY(2px);box-shadow:0 1px 0 var(--t200)}
  .sc-ctl .sh{background:var(--brand);color:#fff;box-shadow:0 3px 0 var(--brand-dd)}.sc-ctl .sh.on{background:var(--brand-d);box-shadow:0 1px 0 var(--brand-dd)}
  @media (max-width:600px){.sc-ctl button{min-height:64px;font-size:17px}.sc-hud b{font-size:17px}.sc-hud div{padding:5px 8px;gap:5px}.sc-hud small{font-size:12px}.sc-box{height:clamp(250px,calc(100vh - 560px),800px);height:clamp(250px,calc(100svh - 560px),800px)}}
  </style><div class="sc-wrap"><div class="sc-hud"><div class="sc-s"><i style="background:#017785"></i><small>You</small><b id="scA">0</b><small>–</small><b id="scB">0</b><small>Relaxtay</small><i style="background:#0d1517"></i></div><div class="tc"><b id="scT">2:00</b></div></div>
  <div class="sc-box" id="scBox"><canvas class="sc-c" id="scCv" aria-label="The soccer field. Drag to run, tap to pass, swipe to shoot."></canvas><div class="sc-ov" id="scOv"></div></div>
  <div class="sc-ctl" id="scCtl">
   <button data-k="p" aria-label="Pass"><svg viewBox="0 0 24 24"><path d="M4 16c4-7 10-9 16-8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M16 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Pass</span></button>
   <button data-k="s" class="sh" aria-label="Shoot at the goal"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 7.5l3.5 2.5-1.3 4h-4.4l-1.3-4z" fill="currentColor"/></svg><span>Shoot</span></button></div></div>`;
  const $ = s => stage.querySelector(s), BOX = $('#scBox'), CV = $('#scCv'), X = CV.getContext('2d'), OV = $('#scOv'), CTL = $('#scCtl');
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo.png';
  let W = 0, H = 0, Z = 1, DPR = 1, camY = PH / 2, camX = PW / 2, OX = 0;
  function size() { const r = BOX.getBoundingClientRect(); DPR = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, r.width); H = Math.max(200, r.height); CV.width = Math.round(W * DPR); CV.height = Math.round(H * DPR); Z = Math.min(W / 660, H / (.62 * 980)); if (W < 560) Z = Math.max(Z, W / 470); OX = (W - PW * Z) / 2; draw(); }
  const RO = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(size) : null; if (RO) RO.observe(BOX);
  const inp = { mx: 0, my: 0, pass: false, shoot: false };
  let state = 'ready', raf = 0, lastT = 0, acc = 0, done = false, destroyed = false, paused = false, msg = '', msgT = 0, joy = null, flash = 0;
  const say = (m, t = 1.4) => { msg = m; msgT = t; };
  const wx = x => (PW * Z + 80 * Z > W ? W / 2 + (x - camX) * Z : OX + x * Z), wy = y => H / 2 + (y - camY) * Z;
  const rr = (x, y, w, h, r) => { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); };
  function palm(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = 'rgba(13,21,23,.1)'; X.beginPath(); X.arc(6, 6, 34, 0, TAU); X.fill(); X.fillStyle = '#01606b'; for (let k = 0; k < 7; k++) { X.save(); X.rotate(k * TAU / 7 + .3); X.beginPath(); X.moveTo(0, 0); X.quadraticCurveTo(18, -12, 38, 0); X.quadraticCurveTo(18, 10, 0, 0); X.fill(); X.restore(); } X.fillStyle = '#5b676a'; X.beginPath(); X.arc(0, 0, 6, 0, TAU); X.fill(); X.restore(); }
  function pitch() { X.fillStyle = '#f4f6f6'; X.fillRect(0, 0, W, H);
    // pool deck tiles + palms beside the field
    X.strokeStyle = '#e1e6e7'; X.lineWidth = 1; const g = 40 * Z; X.beginPath(); for (let x = ((wx(0) % g) + g) % g; x < W; x += g) { X.moveTo(x, 0); X.lineTo(x, H); } for (let y = ((H / 2 - camY * Z) % g + g) % g; y < H; y += g) { X.moveTo(0, y); X.lineTo(W, y); } X.stroke();
    for (let k = -1; k < 12; k++) { const y = k * 150 + 40; palm(wx(-40), wy(y), Z * .9); palm(wx(PW + 40), wy(y + 75), Z * .9); }
    // the lawn, in teal stripes
    for (let i = 0; i < 12; i++) { X.fillStyle = i % 2 ? '#d9eef0' : '#cbe6e9'; X.fillRect(wx(0), wy(i * PH / 12), PW * Z, PH / 12 * Z + 1); }
    X.strokeStyle = '#ffffff'; X.lineWidth = Math.max(2, 3.5 * Z); X.strokeRect(wx(0), wy(0), PW * Z, PH * Z);
    X.beginPath(); X.moveTo(wx(0), wy(PH / 2)); X.lineTo(wx(PW), wy(PH / 2)); X.stroke(); X.beginPath(); X.arc(wx(PW / 2), wy(PH / 2), 80 * Z, 0, TAU); X.stroke();
    for (const top of [true, false]) { const y0 = top ? 0 : PH, s = top ? 1 : -1; X.strokeRect(wx(PW / 2 - 150), wy(top ? 0 : PH - 130), 300 * Z, 130 * Z); X.strokeRect(wx(PW / 2 - 75), wy(top ? 0 : PH - 50), 150 * Z, 50 * Z);
      X.beginPath(); X.arc(wx(PW / 2), wy(y0 + s * 130), 50 * Z, top ? 0 : Math.PI, top ? Math.PI : TAU); X.stroke(); X.fillStyle = '#fff'; X.beginPath(); X.arc(wx(PW / 2), wy(y0 + s * 92), 3.5 * Z, 0, TAU); X.fill(); }
    if (LOGO.complete && LOGO.naturalWidth) { const lw = 120 * Z, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.globalAlpha = .28; X.drawImage(LOGO, wx(PW / 2) - lw / 2, wy(PH / 2) - lh / 2, lw, lh); X.globalAlpha = 1; }
    // goals with nets
    for (const top of [true, false]) { const y = top ? wy(-30) : wy(PH), h = 30 * Z; X.fillStyle = 'rgba(255,255,255,.75)'; X.fillRect(wx(GX0), y, GW * Z, h); X.strokeStyle = '#b9c1c3'; X.lineWidth = 1; X.beginPath();
      for (let i = 1; i < 12; i++) { X.moveTo(wx(GX0 + i * GW / 12), y); X.lineTo(wx(GX0 + i * GW / 12), y + h); } for (let j = 1; j < 3; j++) { X.moveTo(wx(GX0), y + j * h / 3); X.lineTo(wx(GX1), y + j * h / 3); } X.stroke();
      X.strokeStyle = top ? '#0d1517' : '#017785'; X.lineWidth = Math.max(3, 5 * Z); X.beginPath(); X.moveTo(wx(GX0), wy(top ? 0 : PH)); X.lineTo(wx(GX0), top ? y : y + h); X.lineTo(wx(GX1), top ? y : y + h); X.lineTo(wx(GX1), wy(top ? 0 : PH)); X.stroke(); } }
  function players() { M.P.map((p, i) => [p, i]).sort((a, c) => (a[1] === M.ctl) - (c[1] === M.ctl)).forEach(([p, i]) => { const x = wx(p.x), y = wy(p.y), r = 16 * Z, me = i === M.ctl;
      X.fillStyle = 'rgba(13,21,23,.16)'; X.beginPath(); X.ellipse(x + 3 * Z, y + 5 * Z, r, r * .8, 0, 0, TAU); X.fill();
      if (me) { X.strokeStyle = '#ffffff'; X.lineWidth = 4 * Z; X.beginPath(); X.arc(x, y, r + 7 * Z, 0, TAU); X.stroke(); X.strokeStyle = '#017785'; X.lineWidth = 2 * Z; X.beginPath(); X.arc(x, y, r + 7 * Z, 0, TAU); X.stroke();
        X.fillStyle = '#017785'; X.beginPath(); X.moveTo(x + p.dx * (r + 18 * Z), y + p.dy * (r + 18 * Z)); X.lineTo(x + p.dx * (r + 9 * Z) - p.dy * 7 * Z, y + p.dy * (r + 9 * Z) + p.dx * 7 * Z); X.lineTo(x + p.dx * (r + 9 * Z) + p.dy * 7 * Z, y + p.dy * (r + 9 * Z) - p.dx * 7 * Z); X.fill(); }
      const gk = p.role === 'gk'; X.fillStyle = p.team ? (gk ? '#8d999c' : '#0d1517') : (gk ? '#ffffff' : '#017785'); X.beginPath(); X.arc(x, y, r, 0, TAU); X.fill(); X.strokeStyle = p.team ? '#0d1517' : '#014b54'; X.lineWidth = 2 * Z; X.stroke();
      X.fillStyle = p.team ? '#ffffff' : (gk ? '#017785' : '#ffffff'); X.font = `800 ${Math.round(15 * Z)}px Manrope, system-ui, sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(String(p.n), x, y + 1);
      if (me) { const fs = Math.max(10, Math.round(11 * Z)); X.font = `800 ${fs}px Manrope, system-ui, sans-serif`; const tw = X.measureText('YOU').width + 10, ly = y - r - 18 * Z; X.fillStyle = '#ffffff'; rr(x - tw / 2, ly - fs * .75, tw, fs * 1.5, fs * .75); X.fill(); X.fillStyle = '#017785'; X.fillText('YOU', x, ly + 1); } }); }
  function ball() { const b = M.ball, x = wx(b.x), y = wy(b.y), r = 8 * Z; X.fillStyle = 'rgba(13,21,23,.22)'; X.beginPath(); X.ellipse(x + b.z * .3 * Z, y + (4 + b.z * .5) * Z, r, r * .7, 0, 0, TAU); X.fill();
    const by = y - b.z * Z; X.fillStyle = '#fff'; X.beginPath(); X.arc(x, by, r * (1 + b.z / 160), 0, TAU); X.fill(); X.strokeStyle = '#0d1517'; X.lineWidth = 1.4 * Z; X.stroke(); X.fillStyle = '#0d1517'; X.beginPath(); X.arc(x, by, r * .38, 0, TAU); X.fill(); }
  function draw() { if (!W) return; X.setTransform(DPR, 0, 0, DPR, 0, 0); pitch(); players(); ball();
    if (joy) { X.strokeStyle = 'rgba(13,21,23,.25)'; X.lineWidth = 3; X.beginPath(); X.arc(joy.x0, joy.y0, 50, 0, TAU); X.stroke(); X.fillStyle = 'rgba(1,119,133,.45)'; X.beginPath(); X.arc(joy.x0 + inp.mx * 50, joy.y0 + inp.my * 50, 20, 0, TAU); X.fill(); }
    if (flash > 0) { X.fillStyle = `rgba(255,255,255,${flash * .6})`; X.fillRect(0, 0, W, H); }
    if (msgT > 0 && msg) { X.save(); X.globalAlpha = Math.min(1, msgT * 2); X.font = `800 ${Math.round(Math.max(16, Math.min(26, W * .05)))}px Manrope, system-ui, sans-serif`; const tw = X.measureText(msg).width + 36, bh = 46, y = H * .16; X.fillStyle = 'rgba(13,21,23,.82)'; rr((W - tw) / 2, y, tw, bh, 23); X.fill(); X.fillStyle = '#fff'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(msg, W / 2, y + bh / 2 + 1); X.restore(); } }
  let hk = '';
  const fmt = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  function hud() { const k = M.score.join('-') + '|' + Math.ceil(M.clock) + M.golden; if (k === hk) return; hk = k; $('#scA').textContent = M.score[0]; $('#scB').textContent = M.score[1]; $('#scT').textContent = (M.golden ? 'Golden goal ' : '') + fmt(M.clock); }
  function events() { for (const e of M.ev) {
      if (e.e === 'goal') { flash = 1; say(e.team === 0 ? 'GOAL! ' + M.score.join(' – ') : `Relaxtay scores. ${M.score.join(' – ')}`, 1.6); ctx.status(`You ${M.score[0]}, Relaxtay ${M.score[1]}`); }
      else if (e.e === 'save') say(e.team === 1 ? 'Saved by Relaxtay!' : 'Great save!', 1);
      else if (e.e === 'parry') say(e.team === 1 ? 'Relaxtay pushes it away!' : 'Pushed away!', .9);
      else if (e.e === 'tackle' && e.team === 0) say('Ball won!', .7);
      else if (e.e === 'golden') { say('Level! Golden goal: next goal wins', 2.2); ctx.status('Golden goal: the next goal wins.'); } }
    M.ev.length = 0; }
  function loop(t) { raf = 0; if (done || paused) return; const fr = lastT ? Math.min(.1, (t - lastT) / 1000) : 1 / 60; lastT = t; API.frames++;
    if (state === 'run' && !API.sim) { acc += fr; let n = 0; while (acc >= 1 / 60 && n < 6) { step(M, inp); inp.pass = false; inp.shoot = false; acc -= 1 / 60; n++; if (M.over) break; } events(); if (M.over) finish(); }
    const ty = Math.max(H / 2 / Z - 40, Math.min(PH + 40 - H / 2 / Z, M.ball.y)); camY += (ty - camY) * Math.min(1, fr * 4); const tx = Math.max(W / 2 / Z - 50, Math.min(PW + 50 - W / 2 / Z, M.ball.x)); camX += (tx - camX) * Math.min(1, fr * 4);
    if (flash > 0) flash = Math.max(0, flash - fr * 2); if (msgT > 0) msgT -= fr; hud(); draw(); if (!done) raf = requestAnimationFrame(loop); }
  function card(title, text, btn, id = 'scGo') { OV.innerHTML = `<div class="sc-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><h3>${title}</h3><p>${text}</p>${btn ? `<button class="sc-go" id="${id}">${btn}</button>` : ''}</div>`; OV.style.display = ''; }
  function finish() { if (done) return; done = true; state = 'over'; hud(); draw(); const [a, c] = M.score;
    if (M.over === 'win') { card('You won the match!', `You ${a}, Relaxtay ${c} at ${field}.`); ctx.status(`You won ${a}–${c}!`); setTimeout(() => !destroyed && ctx.win({ text: `You beat Relaxtay ${a}–${c} at ${field}${M.golden ? ' with a golden goal' : ''}!`, score: a * 100 - c * 30 + 500 }), 1300); }
    else if (M.over === 'draw') { card('A draw', `${a}–${a} after golden goal time.`); ctx.status(`A draw, ${a}–${a}.`); setTimeout(() => !destroyed && ctx.lose({ title: 'Draw', text: `${a}–${a} with Relaxtay, even after golden goal time. Shoot from closer in and aim away from the keeper.` }), 1300); }
    else { card('Relaxtay won', `Relaxtay ${c}, You ${a}.`); ctx.status(`Relaxtay won ${c}–${a}.`); setTimeout(() => !destroyed && ctx.lose({ title: 'Relaxtay won', text: `Relaxtay won ${c}–${a}. Swipe toward a player with the ball to dash in and win it back, and shoot from inside the big box.` }), 1300); } }
  function start() { if (state !== 'ready') return; OV.style.display = 'none'; state = 'run'; lastT = 0; say('Kick off!', 1); ctx.status(`Drag to run, tap or Pass to pass, swipe or Shoot to shoot. ${fmt(secs)} match.`); raf = raf || requestAnimationFrame(loop); }
  card('Resort Soccer', `A ${fmt(secs)} three-a-side match against Relaxtay at ${field}. You are teal and you shoot up the field. Drag to run, tap to pass, swipe to shoot.`, 'Kick off');
  $('#scGo').addEventListener('click', start);
  // ---- input: drag = run (a joystick appears under your finger), tap = pass, quick swipe = shoot (or dash with no ball)
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('.sc-card')) return; e.preventDefault(); if (state !== 'run') return; const r = BOX.getBoundingClientRect(); joy = { id: e.pointerId, x0: e.clientX - r.left, y0: e.clientY - r.top, t0: performance.now(), mx: 0 }; try { BOX.setPointerCapture(e.pointerId); } catch (_) { } });
  BOX.addEventListener('pointermove', e => { if (!joy || joy.id !== e.pointerId) return; const r = BOX.getBoundingClientRect(), dx = e.clientX - r.left - joy.x0, dy = e.clientY - r.top - joy.y0, d = Math.hypot(dx, dy); joy.mx = Math.max(joy.mx, d); joy.lx = dx; joy.ly = dy;
    if (d > 6) { const k = Math.min(1, d / 50) / d; inp.mx = dx * k; inp.my = dy * k; } });
  const endJoy = e => { if (!joy || joy.id !== e.pointerId) return; const dt = performance.now() - joy.t0, d = Math.hypot(joy.lx || 0, joy.ly || 0);
    if (e.type === 'pointerup' && state === 'run') { if (dt < 260 && joy.mx < 14) inp.pass = true; else if (dt < 340 && d > 40 && d / dt > .3) inp.shoot = { x: joy.lx, y: joy.ly }; }
    joy = null; inp.mx = inp.my = 0; };
  BOX.addEventListener('pointerup', endJoy); BOX.addEventListener('pointercancel', endJoy); BOX.addEventListener('lostpointercapture', endJoy);
  CTL.addEventListener('pointerdown', e => { const b = e.target.closest('button[data-k]'); if (!b) return; e.preventDefault(); if (state === 'ready') { start(); return; } if (state !== 'run') return; if (b.dataset.k === 'p') inp.pass = true; else inp.shoot = true; b.classList.add('on'); setTimeout(() => b.classList.remove('on'), 140); });
  for (const el of [CTL, BOX]) { el.addEventListener('contextmenu', e => e.preventDefault()); el.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); }
  const keys = {}; const kmove = () => { const x = (keys.ArrowRight || keys.d ? 1 : 0) - (keys.ArrowLeft || keys.a ? 1 : 0), y = (keys.ArrowDown || keys.s ? 1 : 0) - (keys.ArrowUp || keys.w ? 1 : 0); if (!joy) { const d = Math.hypot(x, y) || 1; inp.mx = x / d; inp.my = y / d; } };
  const kd = e => { if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'w', 'a', 's', 'd'].includes(e.key)) { e.preventDefault(); keys[e.key] = 1; kmove(); } else if (e.key === ' ') { e.preventDefault(); if (state === 'ready') start(); else inp.shoot = true; } else if (e.key === 'Enter' || e.key === 'p') { if (state === 'ready') start(); else inp.pass = true; } };
  const ku = e => { if (keys[e.key]) { keys[e.key] = 0; kmove(); } };
  document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
  const vis = () => { if (document.hidden && state === 'run') { paused = true; joy = null; inp.mx = inp.my = 0; card('Paused', 'Ready when you are.', 'Keep playing', 'scRes'); OV.querySelector('#scRes').addEventListener('click', () => { paused = false; OV.style.display = 'none'; lastT = 0; raf = raf || requestAnimationFrame(loop); }); } };
  document.addEventListener('visibilitychange', vis);
  ctx.status(`${fmt(secs)} match against Relaxtay at ${field}. Tap Kick off.`);
  const API = { get M() { return M; }, inp, get state() { return state; }, start, step, frames: 0, sim: false, view: () => ({ W, H, Z, OX, camY }) };
  stage._soccer = API;
  LOGO.onload = draw; size(); hud(); const onRz = () => size(); window.addEventListener('resize', onRz);
  return { destroy() { destroyed = true; done = true; cancelAnimationFrame(raf); if (RO) RO.disconnect(); document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); document.removeEventListener('visibilitychange', vis); window.removeEventListener('resize', onRz); } };
}

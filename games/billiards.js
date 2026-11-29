// Game Room Billiards: 8-ball against Relaxtay on a teal table in a Relaxtay game room, plus solo "clear the table" modes.
// Drag back anywhere on the table (like a slingshot) to aim: the dashed line shows where the cue ball goes, the length sets the power. Let go to shoot.
// Fouls are kept simple: a scratch, missing every ball, or hitting the wrong group first hands the turn over (a scratched cue ball goes back to the spot).
export const TW = 50, TH = 76, BR = 1.5, RAIL = 3.6, VMAX = 165, DT = 1 / 240;
const MU = 26, KF = .55, E_RAIL = .74, E_BALL = .95, CG = 3.4, SG = 2.6;
export const POCKETS = [[-.7, -.7, 2.8], [TW + .7, -.7, 2.8], [-1.05, TH / 2, 2.5], [TW + 1.05, TH / 2, 2.5], [-.7, TH + .7, 2.8], [TW + .7, TH + .7, 2.8]];
const SEGS = [ // [x1,y1,x2,y2,nx,ny] cushion lines the ball centre may not cross (offset by BR in the test)
  [CG, 0, TW - CG, 0, 0, 1], [CG, TH, TW - CG, TH, 0, -1],
  [0, CG, 0, TH / 2 - SG, 1, 0], [0, TH / 2 + SG, 0, TH - CG, 1, 0], [TW, CG, TW, TH / 2 - SG, -1, 0], [TW, TH / 2 + SG, TW, TH - CG, -1, 0]];
const JAWS = []; for (const s of SEGS) JAWS.push([s[0], s[1]], [s[2], s[3]]);
export const HEAD = [TW / 2, TH * .79], FOOT = [TW / 2, TH * .27];
export const group = n => n === 0 ? 'cue' : n === 8 ? 'eight' : n < 8 ? 'solids' : 'stripes';
export function rack(count, rnd = Math.random) {
  const balls = [{ n: 0, x: HEAD[0], y: HEAD[1], vx: 0, vy: 0, on: true }];
  let nums;
  if (count >= 15) { // back corners: one of each group; the 8 in the middle of row 3
    const sol = [1, 2, 3, 4, 5, 6, 7], str = [9, 10, 11, 12, 13, 14, 15]; shuffle(sol, rnd); shuffle(str, rnd);
    const cs = sol.pop(), ct = str.pop(), rest = shuffle(sol.concat(str), rnd);
    nums = []; let k = 0; for (let i = 0; i < 15; i++) nums.push(i === 4 ? 8 : i === 10 ? cs : i === 14 ? ct : rest[k++]);
  } else nums = shuffle([1, 2, 3, 4, 5, 6, 7, 9, 10, 11].slice(0, count), rnd);
  const rows = count >= 15 ? 5 : 4, dy = BR * 2 * .866 + .03, dx = BR * 2 + .03; let k = 0;
  for (let i = 0; i < rows; i++) for (let j = 0; j <= i; j++) { if (k >= nums.length) break; balls.push({ n: nums[k++], x: FOOT[0] + (j - i / 2) * dx, y: FOOT[1] - i * dy, vx: 0, vy: 0, on: true }); }
  return balls;
}
function shuffle(a, rnd) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
export const clone = bs => bs.map(b => ({ n: b.n, x: b.x, y: b.y, vx: b.vx, vy: b.vy, on: b.on }));
// one fixed physics step; ev collects {first, pocketed[], rails}
export function step(bs, ev) {
  let moving = false;
  for (const b of bs) { if (!b.on) continue; const s = Math.hypot(b.vx, b.vy); if (s === 0) continue;
    const ns = s - (MU + KF * s) * DT; if (ns < .5) { b.vx = b.vy = 0; continue; } const f = ns / s; b.vx *= f; b.vy *= f; b.x += b.vx * DT; b.y += b.vy * DT; moving = true; }
  if (!moving) return false;
  for (const b of bs) { if (!b.on || (b.vx === 0 && b.vy === 0)) continue;
    for (const p of POCKETS) { const dx = b.x - p[0], dy = b.y - p[1]; if (dx * dx + dy * dy < p[2] * p[2]) { b.on = false; b.vx = b.vy = 0; ev.pocketed.push(b.n); break; } }
    if (!b.on) continue;
    if (b.x < -2.5 || b.x > TW + 2.5 || b.y < -2.5 || b.y > TH + 2.5) { b.on = false; b.vx = b.vy = 0; ev.pocketed.push(b.n); continue; }
    if (b.x > BR && b.x < TW - BR && b.y > BR && b.y < TH - BR) continue;
    for (const s of SEGS) { const nx = s[4], ny = s[5];
      if (ny) { if (b.x < s[0] || b.x > s[2]) continue; const d = ny > 0 ? b.y - s[1] : s[1] - b.y; if (d < BR && d > -BR && b.vy * ny < 0) { b.vy = -b.vy * E_RAIL; b.vx *= .96; b.y = s[1] + ny * BR; ev.rails++; } }
      else { if (b.y < s[1] || b.y > s[3]) continue; const d = nx > 0 ? b.x - s[0] : s[0] - b.x; if (d < BR && d > -BR && b.vx * nx < 0) { b.vx = -b.vx * E_RAIL; b.vy *= .96; b.x = s[0] + nx * BR; ev.rails++; } } }
    for (const j of JAWS) { const dx = b.x - j[0], dy = b.y - j[1], d2 = dx * dx + dy * dy; if (d2 < BR * BR && d2 > 1e-9) { const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, vn = b.vx * nx + b.vy * ny; if (vn < 0) { b.vx -= (1 + E_RAIL) * vn * nx; b.vy -= (1 + E_RAIL) * vn * ny; } b.x = j[0] + nx * BR; b.y = j[1] + ny * BR; } } }
  const D2 = 4 * BR * BR;
  for (let i = 0; i < bs.length; i++) { const a = bs[i]; if (!a.on) continue;
    for (let k = i + 1; k < bs.length; k++) { const c = bs[k]; if (!c.on) continue; const dx = c.x - a.x, dy = c.y - a.y; if (dx > 2 * BR || dx < -2 * BR) continue; const d2 = dx * dx + dy * dy; if (d2 >= D2 || d2 < 1e-12) continue;
      const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, vn = (a.vx - c.vx) * nx + (a.vy - c.vy) * ny;
      if (vn > 0) { const j = (1 + E_BALL) / 2 * vn; a.vx -= j * nx; a.vy -= j * ny; c.vx += j * nx; c.vy += j * ny; if (ev.first == null) { if (a.n === 0) ev.first = c.n; else if (c.n === 0) ev.first = a.n; } }
      const o = (2 * BR - d) / 2 + 1e-4; a.x -= nx * o; a.y -= ny * o; c.x += nx * o; c.y += ny * o; } }
  return true;
}
export function newEv() { return { first: null, pocketed: [], rails: 0, t: 0 }; }
export function simulate(bs0, ang, pow, maxT = 14) { const bs = clone(bs0), cue = bs.find(b => b.n === 0); cue.vx = Math.cos(ang) * pow * VMAX; cue.vy = Math.sin(ang) * pow * VMAX;
  const ev = newEv(); let n = 0, lim = maxT / DT; while (step(bs, ev) && n < lim) n++; ev.t = n * DT; return { bs, ev }; }
// ---- rules
// G: {mode:'vs'|'solo', turn:'you'|'rx', groups:{you,rx}|null, broke:bool, eightLast:bool}
export function legalTargets(bs, G, who) { const on = bs.filter(b => b.on && b.n !== 0);
  if (G.mode === 'solo') { const o = on.filter(b => b.n !== 8); return o.length || !G.eightLast ? (o.length ? o : on) : on; }
  const g = G.groups && G.groups[who]; if (!g) return on.filter(b => b.n !== 8);
  const mine = on.filter(b => group(b.n) === g); return mine.length ? mine : on.filter(b => b.n === 8); }
export function judge(bsBefore, bsAfter, ev, G, who) {
  const scratch = ev.pocketed.includes(0), pots = ev.pocketed.filter(n => n !== 0), eight = pots.includes(8);
  const legal = legalTargets(bsBefore, G, who).map(b => b.n), onEight = legal.length === 1 && legal[0] === 8;
  const r = { scratch, pots, foul: false, why: '', win: false, lose: false, cont: false, assign: null, respot8: false };
  if (G.mode === 'solo') {
    const left = bsAfter.filter(b => b.on && b.n !== 0).length;
    if (eight && G.eightLast && (left > 0 || scratch)) { r.lose = true; r.why = scratch ? 'The cue ball fell with the 8.' : 'The 8 went down before the other balls.'; return r; }
    if (scratch) { r.foul = true; r.why = 'Scratch: the cue ball fell in.'; }
    if (left === 0) r.win = true; r.cont = !r.win; return r; }
  if (ev.first == null) { r.foul = true; r.why = 'No ball was hit.'; }
  else if (!legal.includes(ev.first)) { r.foul = true; r.why = ev.first === 8 ? 'The 8 was hit first.' : 'The other group was hit first.'; }
  if (scratch) { r.foul = true; r.why = 'Scratch: the cue ball fell in.'; }
  if (eight) {
    if (!G.broke) { r.respot8 = true; }
    else if (onEight && !r.foul) { r.win = true; return r; }
    else { r.lose = true; r.why = r.foul ? r.why + ' The 8 went down on a foul.' : 'The 8 went down too early.'; return r; } }
  if (!G.groups && G.broke && !r.foul) { const f = pots.find(n => n !== 8); if (f) r.assign = group(f); }
  const myG = r.assign || (G.groups && G.groups[who]);
  if (!r.foul) r.cont = !G.broke ? pots.some(n => n !== 8) : myG ? pots.some(n => group(n) === myG) : false;
  return r; }
// ---- Relaxtay's shot search (simulates every candidate with the same physics the table runs)
function clearPath(bs, x0, y0, x1, y1, skip) { const dx = x1 - x0, dy = y1 - y0, L2 = dx * dx + dy * dy; if (L2 < 1e-6) return true;
  for (const b of bs) { if (!b.on || skip.includes(b.n)) continue; const t = Math.max(0, Math.min(1, ((b.x - x0) * dx + (b.y - y0) * dy) / L2)), px = x0 + dx * t - b.x, py = y0 + dy * t - b.y; if (px * px + py * py < 4 * BR * BR * .98) return false; } return true; }
export function easyShots(bs, targets) { const cue = bs.find(b => b.n === 0); if (!cue || !cue.on) return [];
  const out = []; for (const t of targets) for (let pi = 0; pi < 6; pi++) { const p = POCKETS[pi], px = p[0] - t.x, py = p[1] - t.y, pd = Math.hypot(px, py), ux = px / pd, uy = py / pd;
    if (pi === 2 || pi === 3) { if (Math.abs(ux) < .45) continue; }
    const gx = t.x - ux * 2 * BR, gy = t.y - uy * 2 * BR, ax = gx - cue.x, ay = gy - cue.y, ad = Math.hypot(ax, ay); if (ad < .5) continue;
    const cut = Math.acos(Math.max(-1, Math.min(1, (ax * ux + ay * uy) / ad))); if (cut > 1.32) continue;
    if (!clearPath(bs, cue.x, cue.y, gx, gy, [0, t.n]) || !clearPath(bs, t.x, t.y, p[0], p[1], [0, t.n])) continue;
    out.push({ t: t.n, pi, ang: Math.atan2(ay, ax), cut, ad, pd, q: Math.cos(cut) * 60 - ad * .25 - pd * .35 }); }
  return out.sort((a, b) => b.q - a.q); }
export const LEVELS = { easy: { noise: .042, pnoise: .18, maxCut: .95, top: 3, offs: [0], pows: [.45, .7], pos: 0 }, medium: { noise: .014, pnoise: .08, maxCut: 1.2, top: 6, offs: [0, -.004, .004], pows: [.35, .5, .7, .9], pos: .5 }, hard: { noise: .0045, pnoise: .04, maxCut: 1.32, top: 10, offs: [0, -.003, .003, -.007, .007], pows: [.3, .42, .56, .72, .9], pos: 1 } };
export function* planGen(bs, G, who, level) { const L = LEVELS[level] || LEVELS.medium, other = who === 'you' ? 'rx' : 'you';
  const cue = bs.find(b => b.n === 0);
  if (!G.broke) { const apex = bs.filter(b => b.on && b.n).sort((a, b) => b.y - a.y)[0]; return { ang: Math.atan2(apex.y - cue.y, apex.x - cue.x) + (Math.random() - .5) * .01, pow: 1, kind: 'break' }; }
  const targets = legalTargets(bs, G, who), cands = easyShots(bs, targets).filter(c => c.cut <= L.maxCut).slice(0, L.top);
  let best = null, n = 0;
  const score = (sim, c) => { const j = judge(bs, sim.bs, sim.ev, G, who); let s;
    if (j.win) s = 1e6; else if (j.lose) s = -1e6; else if (j.foul) s = -800; else { const myG = j.assign || (G.groups && G.groups[who]);
      const mine = myG ? j.pots.filter(x => group(x) === myG).length : j.pots.filter(x => x !== 8).length; s = mine * 120 + (j.cont ? 60 : 0);
      if (L.pos) { const G2 = { ...G, groups: G.groups || (j.assign ? { [who]: j.assign, [other]: j.assign === 'solids' ? 'stripes' : 'solids' } : null) };
        if (j.cont) s += Math.min(3, easyShots(sim.bs, legalTargets(sim.bs, G2, who)).filter(e => e.cut < 1).length) * 14 * L.pos;
        else s -= Math.min(3, easyShots(sim.bs, legalTargets(sim.bs, G2, other)).filter(e => e.cut < 1).length) * 18 * L.pos; } }
    return { s, j }; };
  for (const c of cands) for (const o of L.offs) for (const p of L.pows) { const sim = simulate(bs, c.ang + o, p), r = score(sim, c); n++;
    if (!best || r.s > best.s) best = { ang: c.ang + o, pow: p, s: r.s, kind: 'pot', t: c.t }; if (n % 6 === 0) yield n; }
  if (!best || best.s < 100) { // no good pot: a safe touch on one of our own balls
    for (let k = 0; k < (level === 'easy' ? 8 : 22); k++) { const t = targets[k % targets.length]; if (!t) break; const a = Math.atan2(t.y - cue.y, t.x - cue.x) + (Math.random() - .5) * .5, p = .25 + Math.random() * .45;
      const sim = simulate(bs, a, p), r = score(sim, null); n++; if (!best || r.s > best.s) best = { ang: a, pow: p, s: r.s, kind: 'safe' }; if (n % 6 === 0) yield n; } }
  if (!best) best = { ang: -Math.PI / 2, pow: .5, s: -1, kind: 'none' };
  return best; }
export function planNow(bs, G, who, level) { const g = planGen(bs, G, who, level); let r; do { r = g.next(); } while (!r.done); return r.value; }

export function mount(stage, ctx) {
  if (ctx.variant && ctx.variant.friend) { let F = null, dead = false; import('./billiards-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-8ball: Play on 2 devices (billiards-friend.js)
  const V = ctx.variant || {}, solo = V.mode === 'solo', level = V.ai || 'medium', COUNT = solo ? (V.balls || 15) : 15, SHOTS = V.shots || 36;
  const ROOM = V.room || 'Acres & Arcades';
  stage.innerHTML = `<style>
  .bl-wrap{display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none}
  .bl-hud{display:flex;gap:8px}.bl-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:center;gap:6px;white-space:nowrap;min-width:0;overflow:hidden;border:2px solid transparent}
  .bl-hud div.on{border-color:var(--brand);background:#fff}
  .bl-hud b{font-size:17px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.bl-hud small{font-weight:700;color:var(--muted);font-size:12px;overflow:hidden;text-overflow:ellipsis}
  .bl-hud i{flex:none;width:16px;height:16px;border-radius:50%;display:inline-block;box-shadow:inset 0 0 0 1.5px #0d1517}
  .bl-box{position:relative;width:100%;height:clamp(320px,calc(100svh - 330px),1060px);border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#1d2527;touch-action:none}
  .bl-c{display:block;width:100%;height:100%;touch-action:none}
  .bl-ov{position:absolute;inset:0;display:flex;align-items:flex-start;justify-content:center;padding:18px;padding-top:max(18px,min(14%,90px));background:rgba(13,21,23,.35)}
  .bl-card{background:#fff;border-radius:22px;padding:22px 22px 18px;box-shadow:0 10px 40px rgba(13,21,23,.3);text-align:center;width:min(92%,420px)}
  .bl-card img{width:min(62%,220px);height:auto;display:block;margin:0 auto 10px}
  .bl-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:4px 0 6px}.bl-card p{margin:0 0 14px;color:var(--ink2);font-size:15px;line-height:1.4}
  .bl-card .k{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--brand);margin-bottom:2px}
  .bl-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  @media (max-width:600px){.bl-hud b{font-size:15px}.bl-hud div{padding:5px 7px}.bl-hud small{font-size:11px}}
  </style><div class="bl-wrap"><div class="bl-hud">${solo ? `<div><b id="blA">${COUNT}</b><small>balls left</small></div><div><b id="blS">${SHOTS}</b><small>shots left</small></div>` : `<div id="blYou"><i id="blYi" style="display:none"></i><small id="blYt">You · open table</small></div><div id="blRx"><i id="blRi" style="display:none"></i><small id="blRt">Relaxtay</small></div>`}</div>
  <div class="bl-box" id="blBox"><canvas class="bl-c" id="blC" aria-label="A pool table. Drag back anywhere to aim, let go to shoot."></canvas>
  <div class="bl-ov" id="blO"><div class="bl-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="k">${ROOM} game room</div><h3>Game Room Billiards</h3><p>${solo ? `Clear all ${COUNT} balls in ${SHOTS} shots${COUNT >= 15 ? ', with the 8 ball last' : ''}. A scratch costs an extra shot.` : `8-ball against Relaxtay${level === 'hard' ? ' (hard)' : level === 'easy' ? ' (easy)' : ''}. Sink your group (solids or stripes), then the grey 8 ball to win.`}<br>Drag back anywhere on the table to aim, like a slingshot. Let go to shoot.</p><button class="bl-go" id="blGo">Break</button></div></div></div></div>`;
  const C = stage.querySelector('#blC'), X = C.getContext('2d'), OV = stage.querySelector('#blO'), BOX = stage.querySelector('#blBox');
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo-white.png';
  let W = 0, H = 0, dpr = 1, sc = 10, ox = 0, oy = 0;
  function layout() { const tw = TW + RAIL * 2, th = TH + RAIL * 2, m = 10; sc = Math.min((W - m * 2) / tw, (H - m * 2) / th); ox = (W - TW * sc) / 2; oy = (H - TH * sc) / 2; }
  function size() { const r = C.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, r.width); H = Math.max(200, r.height); C.width = Math.round(W * dpr); C.height = Math.round(H * dpr); layout(); draw(); }
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(C);
  function fitBox(scrollNow) { const top = document.querySelector('.top'), tab = document.querySelector('.tabbar'), topH = top ? top.getBoundingClientRect().height : 0,
      tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, wrap = BOX.parentElement, hudH = wrap.firstElementChild.getBoundingClientRect().height, vh = window.innerHeight, STE = document.getElementById('status'), stOff = STE ? Math.max(0, Math.min(80, wrap.getBoundingClientRect().top - STE.getBoundingClientRect().top)) : 0, fixed = stOff + hudH + 10 + 14;
    const bw = BOX.getBoundingClientRect().width, want = bw * (TH + RAIL * 2) / (TW + RAIL * 2) + 20;
    const avail = vh - topH - tabH - fixed, natural = vh - Math.max(tabH, __rpSafeB()) - (wrap.getBoundingClientRect().top + window.scrollY) - fixed + stOff, cap = Math.min(1060, want);
    const h = Math.max(300, Math.min(cap, natural)); BOX.style.height = Math.round(h) + 'px';
    if (scrollNow) { const wt = wrap.getBoundingClientRect().top; if (wt + fixed + h > vh - tabH + 2 || wt - stOff < topH) window.scrollTo({ top: Math.max(0, window.scrollY + wt - stOff - topH - 6), behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' }); } }
  const S = { state: 'ready', bs: rack(COUNT), G: { mode: solo ? 'solo' : 'vs', turn: 'you', groups: null, broke: false, eightLast: COUNT >= 15 }, rolling: false, ev: null, before: null, drag: null, shots: SHOTS, think: null, cueAnim: 0, msg: '', msgT: 0, speed: 1, aimA: -Math.PI / 2, shotsTaken: 0, pottedYou: 0, pottedRx: 0, fouls: 0 };
  const PULL = () => Math.min(W, H) * .42;
  // ---- drawing
  const tx = x => ox + x * sc, ty = y => oy + y * sc;
  function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
  function ball(n, x, y, r, alpha = 1) { X.save(); X.globalAlpha = alpha;
    X.fillStyle = 'rgba(0,0,0,.28)'; X.beginPath(); X.arc(x + r * .18, y + r * .24, r, 0, 7); X.fill();
    const g = group(n); X.beginPath(); X.arc(x, y, r, 0, 7); X.fillStyle = g === 'solids' ? '#141c1e' : g === 'eight' ? '#a7b1b3' : '#ffffff'; X.fill();
    if (g === 'stripes') { X.save(); X.beginPath(); X.arc(x, y, r, 0, 7); X.clip(); X.fillStyle = '#017785'; X.fillRect(x - r, y - r * .52, r * 2, r * 1.04); X.restore(); }
    if (n) { X.beginPath(); X.arc(x, y, r * .5, 0, 7); X.fillStyle = '#fff'; X.fill(); if (g !== 'stripes') { X.lineWidth = Math.max(1, r * .08); X.strokeStyle = g === 'eight' ? '#0d1517' : '#017785'; X.stroke(); }
      X.fillStyle = '#0d1517'; X.font = `800 ${Math.round(r * (n > 9 ? .62 : .72))}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(String(n), x, y + r * .04); }
    X.beginPath(); X.arc(x, y, r, 0, 7); X.lineWidth = Math.max(1, r * .07); X.strokeStyle = 'rgba(13,21,23,.55)'; X.stroke();
    X.beginPath(); X.arc(x - r * .35, y - r * .38, r * .3, 0, 7); X.fillStyle = 'rgba(255,255,255,.45)'; X.fill(); X.restore(); }
  function aimRay(cue, ang) { const dx = Math.cos(ang), dy = Math.sin(ang); let best = 1e9, hit = null;
    for (const b of S.bs) { if (!b.on || b.n === 0) continue; const fx = cue.x - b.x, fy = cue.y - b.y, bq = fx * dx + fy * dy, cq = fx * fx + fy * fy - 4 * BR * BR, disc = bq * bq - cq; if (disc < 0) continue; const t = -bq - Math.sqrt(disc); if (t > 0 && t < best) { best = t; hit = b; } }
    const tw = Math.min(dx > 0 ? (TW - BR - cue.x) / dx : dx < 0 ? (BR - cue.x) / dx : 1e9, dy > 0 ? (TH - BR - cue.y) / dy : dy < 0 ? (BR - cue.y) / dy : 1e9);
    if (tw < best) return { t: tw, hit: null }; return { t: best, hit }; }
  function draw() { if (!W) return; X.setTransform(dpr, 0, 0, dpr, 0, 0);
    const bg = X.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, Math.max(W, H) * .7); bg.addColorStop(0, '#2e383b'); bg.addColorStop(1, '#151c1e'); X.fillStyle = bg; X.fillRect(0, 0, W, H);
    // rails
    const rx = tx(-RAIL), ry = ty(-RAIL), rw = (TW + RAIL * 2) * sc, rh = (TH + RAIL * 2) * sc;
    X.fillStyle = 'rgba(0,0,0,.35)'; rr(rx + 4, ry + 8, rw, rh, sc * 2.2); X.fill();
    const rg = X.createLinearGradient(rx, ry, rx + rw, ry); rg.addColorStop(0, '#0d1517'); rg.addColorStop(.5, '#263033'); rg.addColorStop(1, '#0d1517'); X.fillStyle = rg; rr(rx, ry, rw, rh, sc * 2.2); X.fill();
    X.strokeStyle = '#017785'; X.lineWidth = Math.max(1.5, sc * .25); rr(rx + sc * .5, ry + sc * .5, rw - sc, rh - sc, sc * 1.8); X.stroke();
    // diamonds
    X.fillStyle = '#e8eef0'; const dia = (x, y) => { X.beginPath(); X.moveTo(x, y - sc * .45); X.lineTo(x + sc * .3, y); X.lineTo(x, y + sc * .45); X.lineTo(x - sc * .3, y); X.closePath(); X.fill(); };
    for (let i = 1; i < 4; i++) { dia(tx(TW * i / 4), ty(-RAIL / 2)); dia(tx(TW * i / 4), ty(TH + RAIL / 2)); }
    for (const f of [1, 2, 3, 5, 6, 7]) { dia(tx(-RAIL / 2), ty(TH * f / 8)); dia(tx(TW + RAIL / 2), ty(TH * f / 8)); }
    X.fillStyle = 'rgba(255,255,255,.6)'; X.font = `700 ${Math.max(9, Math.round(sc * 1.25))}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(ROOM.toUpperCase() + ' · RELAXTAY', tx(TW / 2), ty(TH + RAIL * .5) + sc * 1.25);
    // felt
    const fg = X.createRadialGradient(tx(TW / 2), ty(TH / 2), sc * 4, tx(TW / 2), ty(TH / 2), TH * sc * .65); fg.addColorStop(0, '#1b8f9b'); fg.addColorStop(1, '#016470');
    X.fillStyle = fg; X.fillRect(tx(0) - sc * .2, ty(0) - sc * .2, TW * sc + sc * .4, TH * sc + sc * .4);
    X.strokeStyle = 'rgba(0,0,0,.25)'; X.lineWidth = sc * .5; X.strokeRect(tx(0), ty(0), TW * sc, TH * sc);
    if (LOGO.complete && LOGO.naturalWidth) { const lw = TW * sc * .5, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.globalAlpha = .13; X.drawImage(LOGO, tx(TW / 2) - lw / 2, ty(TH / 2) - lh / 2, lw, lh); X.globalAlpha = 1; }
    X.strokeStyle = 'rgba(255,255,255,.14)'; X.lineWidth = 1; X.beginPath(); X.moveTo(tx(0), ty(HEAD[1] - 2.5)); X.lineTo(tx(TW), ty(HEAD[1] - 2.5)); X.stroke();
    X.fillStyle = 'rgba(255,255,255,.3)'; for (const p of [HEAD, FOOT]) { X.beginPath(); X.arc(tx(p[0]), ty(p[1]), Math.max(1.5, sc * .25), 0, 7); X.fill(); }
    // pockets
    for (const p of POCKETS) { const x = tx(Math.max(0, Math.min(TW, p[0]))), y = ty(Math.max(0, Math.min(TH, p[1]))), r = p[2] * sc * .8; X.fillStyle = '#05090a'; X.beginPath(); X.arc(x, y, r, 0, 7); X.fill(); X.strokeStyle = '#4b5659'; X.lineWidth = Math.max(1, sc * .3); X.stroke(); }
    const cue = S.bs[0];
    // aim
    const aiming = S.state === 'play' && !S.rolling && cue.on && ((S.G.turn === 'you' && S.drag && S.drag.pow > .02) || (S.think && S.think.show));
    if (aiming) { const ang = S.drag && S.G.turn === 'you' ? S.drag.ang : S.think.ang, pow = S.drag && S.G.turn === 'you' ? S.drag.pow : S.think.pow, ray = aimRay(cue, ang), dx = Math.cos(ang), dy = Math.sin(ang);
      const ex = cue.x + dx * ray.t, ey = cue.y + dy * ray.t;
      if (S.G.turn === 'you') { X.setLineDash([sc * 1.1, sc * .9]); X.strokeStyle = 'rgba(255,255,255,.85)'; X.lineWidth = Math.max(1.5, sc * .22); X.beginPath(); X.moveTo(tx(cue.x), ty(cue.y)); X.lineTo(tx(ex), ty(ey)); X.stroke(); X.setLineDash([]);
        X.beginPath(); X.arc(tx(ex), ty(ey), BR * sc, 0, 7); X.strokeStyle = 'rgba(255,255,255,.9)'; X.lineWidth = Math.max(1.5, sc * .2); X.stroke();
        if (ray.hit) { const nx = ray.hit.x - ex, ny = ray.hit.y - ey, nd = Math.hypot(nx, ny) || 1; X.strokeStyle = 'rgba(255,255,255,.55)'; X.lineWidth = Math.max(2, sc * .3); X.beginPath(); X.moveTo(tx(ray.hit.x), ty(ray.hit.y)); X.lineTo(tx(ray.hit.x + nx / nd * 9), ty(ray.hit.y + ny / nd * 9)); X.stroke(); } }
      // cue stick
      const back = BR * 1.15 + pow * 5, L = 34; X.lineCap = 'round';
      X.strokeStyle = '#59666a'; X.lineWidth = sc * 1.05; X.beginPath(); X.moveTo(tx(cue.x - dx * (back + L * .45)), ty(cue.y - dy * (back + L * .45))); X.lineTo(tx(cue.x - dx * (back + L)), ty(cue.y - dy * (back + L))); X.stroke();
      X.strokeStyle = '#d9e2e4'; X.lineWidth = sc * .7; X.beginPath(); X.moveTo(tx(cue.x - dx * back), ty(cue.y - dy * back)); X.lineTo(tx(cue.x - dx * (back + L * .45)), ty(cue.y - dy * (back + L * .45))); X.stroke();
      X.strokeStyle = '#017785'; X.lineWidth = sc * .75; X.beginPath(); X.moveTo(tx(cue.x - dx * back), ty(cue.y - dy * back)); X.lineTo(tx(cue.x - dx * (back + .9)), ty(cue.y - dy * (back + .9))); X.stroke(); X.lineCap = 'butt';
      if (S.G.turn === 'you') { const bw = Math.min(W * .5, 220), bh = 12, bx = W / 2 - bw / 2, by = 14; X.fillStyle = 'rgba(13,21,23,.7)'; rr(bx - 8, by - 6, bw + 16, bh + 26, 10); X.fill(); X.fillStyle = 'rgba(255,255,255,.18)'; rr(bx, by, bw, bh, 6); X.fill(); X.fillStyle = pow > .9 ? '#ffffff' : '#7fd0d8'; rr(bx, by, Math.max(bh, bw * pow), bh, 6); X.fill();
        X.fillStyle = '#fff'; X.font = '800 11px Manrope,system-ui,sans-serif'; X.textAlign = 'center'; X.fillText('POWER ' + Math.round(pow * 100) + '%', W / 2, by + bh + 11); } }
    for (const b of S.bs) if (b.on) ball(b.n, tx(b.x), ty(b.y), BR * sc);
    // message
    if (S.msgT > 0 && S.msg) { X.font = `800 ${W < 500 ? 15 : 18}px Manrope,system-ui,sans-serif`; const mw = X.measureText(S.msg).width + 34, mh = W < 500 ? 36 : 42, my = Math.min(H - mh - 16, ty(TH) - mh - sc * 3); X.globalAlpha = Math.min(1, S.msgT * 3); X.fillStyle = 'rgba(13,21,23,.86)'; rr(W / 2 - mw / 2, my, mw, mh, mh / 2); X.fill(); X.fillStyle = '#fff'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(S.msg, W / 2, my + mh / 2 + 1); X.globalAlpha = 1; }
  }
  function say(m, t = 1.8) { S.msg = m; S.msgT = t; }
  // ---- HUD
  function hud() {
    if (solo) { stage.querySelector('#blA').textContent = S.bs.filter(b => b.on && b.n).length; stage.querySelector('#blS').textContent = Math.max(0, S.shots); return; }
    const gs = S.G.groups, left = g => S.bs.filter(b => b.on && group(b.n) === g).length;
    const lab = (who, el, ic, txt, name) => { const g = gs && gs[who]; el.classList.toggle('on', S.state === 'play' && S.G.turn === who);
      if (g) { ic.style.display = ''; ic.style.background = g === 'solids' ? '#141c1e' : 'linear-gradient(#fff 0 26%,#017785 26% 74%,#fff 74%)'; const l = left(g); txt.textContent = `${name} · ${l ? (g === 'solids' ? 'solids' : 'stripes') + ' ' + l + ' left' : 'on the 8'}`; }
      else { ic.style.display = 'none'; txt.textContent = `${name} · open table`; } };
    lab('you', stage.querySelector('#blYou'), stage.querySelector('#blYi'), stage.querySelector('#blYt'), 'You');
    lab('rx', stage.querySelector('#blRx'), stage.querySelector('#blRi'), stage.querySelector('#blRt'), 'Relaxtay'); }
  // ---- shooting
  function shoot(ang, pow) { if (S.rolling || S.state !== 'play') return; const cue = S.bs[0]; S.before = clone(S.bs); S.ev = newEv(); cue.vx = Math.cos(ang) * pow * VMAX; cue.vy = Math.sin(ang) * pow * VMAX; S.rolling = true; S.shotsTaken++; S.aimA = ang;
    if (solo) S.shots--; hud(); }
  function freeSpot(x, y) { const ok = (px, py) => S.bs.every(b => !b.on || b.n === 0 || Math.hypot(b.x - px, b.y - py) > 2 * BR + .1); if (ok(x, y)) return [x, y];
    for (let r = 1; r < 30; r += 1) for (let a = 0; a < 6.28; a += .4) { const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r; if (px > BR && px < TW - BR && py > BR && py < TH - BR && ok(px, py)) return [px, py]; } return [x, y]; }
  function settle() { S.rolling = false; const who = S.G.turn, other = who === 'you' ? 'rx' : 'you', j = judge(S.before, S.bs, S.ev, S.G, who);
    const mine = n => !S.G.groups ? n !== 8 : group(n) === (S.G.groups[who]);
    if (j.assign) { S.G.groups = { [who]: j.assign, [other]: j.assign === 'solids' ? 'stripes' : 'solids' }; }
    for (const n of j.pots) if (n !== 8) { if (who === 'you') S.pottedYou++; else S.pottedRx++; }
    if (j.respot8) { const b = S.bs.find(b => b.n === 8); const [x, y] = freeSpot(FOOT[0], FOOT[1]); Object.assign(b, { on: true, x, y, vx: 0, vy: 0 }); }
    if (j.scratch && !j.lose) { const c = S.bs[0]; const [x, y] = freeSpot(HEAD[0], HEAD[1]); Object.assign(c, { on: true, x, y, vx: 0, vy: 0 }); }
    const wasBreak = !S.G.broke; S.G.broke = true;
    if (solo) { if (j.lose) return end(false, j.why); if (j.win) return end(true); if (j.scratch) { S.shots--; S.fouls++; say('Scratch! That costs an extra shot.'); } else if (j.pots.length) say(j.pots.length > 1 ? `${j.pots.length} balls down!` : 'Nice shot!', 1.1);
      if (S.shots <= 0) return end(false, `The shots ran out with ${S.bs.filter(b => b.on && b.n).length} balls still on the table.`);
      hud(); ctx.status(`${S.bs.filter(b => b.on && b.n).length} balls left, ${S.shots} shots left.`); return; }
    if (j.win) return end(who === 'you');
    if (j.lose) return end(who !== 'you', j.why);
    if (j.foul) { S.fouls += who === 'you' ? 1 : 0; S.G.turn = other; say((who === 'you' ? 'Foul: ' : 'Relaxtay fouled: ') + j.why.replace(/^Scratch: /, 'scratch, ').replace(/\.$/, '').toLowerCase().replace(/^./, c => c.toUpperCase()), 2.2); }
    else if (j.cont) { say(j.assign ? `${who === 'you' ? 'You are' : 'Relaxtay is'} ${j.assign}` : wasBreak ? 'Good break!' : who === 'you' ? 'In! Shoot again.' : 'Relaxtay sinks one', 1.4); }
    else { S.G.turn = other; if (wasBreak) say('Nothing dropped on the break', 1.4); }
    turnStart(); }
  function turnStart() { hud(); if (S.state !== 'play') return;
    if (S.G.turn === 'you') { const gs = S.G.groups && S.G.groups.you, on8 = gs && !S.bs.some(b => b.on && group(b.n) === gs); ctx.status(on8 ? 'Your shot: sink the grey 8 to win.' : gs ? `Your shot: aim for the ${gs}.` : 'Your shot.'); S.think = null; }
    else { ctx.status('Relaxtay is lining up a shot…'); S.think = { gen: planGen(S.bs, S.G, 'rx', level), t: 0, show: false, ang: S.aimA, pow: 0 }; } }
  function thinkTick(dt) { const T = S.think; if (!T) return; T.t += dt;
    if (T.gen) { const t0 = performance.now(); while (performance.now() - t0 < 6) { const r = T.gen.next(); if (r.done) { T.plan = r.value; T.gen = null; break; } } return; }
    if (!T.plan) return; const L = LEVELS[level] || LEVELS.medium, P = T.plan;
    if (!T.final) { const g = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.283 * v); };
      T.final = { ang: P.ang + (P.kind === 'break' ? 0 : g() * L.noise), pow: Math.max(.12, Math.min(1, P.pow * (1 + (P.kind === 'break' ? 0 : g() * L.pnoise)))) }; T.t0 = T.t; T.fromA = S.aimA; T.show = true; }
    const k = Math.min(1, (T.t - T.t0) / .8), e = k * k * (3 - 2 * k); let da = T.final.ang - T.fromA; da = Math.atan2(Math.sin(da), Math.cos(da));
    T.ang = T.fromA + da * e; T.pow = T.final.pow * Math.min(1, Math.max(0, (T.t - T.t0 - .6) / .5));
    if (T.t - T.t0 > 1.25 && T.t > 1.2 / S.speed) { S.think = null; shoot(T.final.ang, T.final.pow); } }
  // ---- loop
  let raf = 0, lastT = 0, done = false, destroyed = false; const fps = { n: 0, t: 0, frames: 0, slow: 0, last: 0, cost: 0 };
  let acc = 0;
  function update(dt) { S.msgT = Math.max(0, S.msgT - dt); if (S.state !== 'play') return;
    if (S.rolling) { acc += dt * S.speed; let n = 0; while (acc >= DT && n < 80 * S.speed) { acc -= DT; n++; S.ev.t += DT; const mv = step(S.bs, S.ev); if (!mv || S.ev.t > 16) { for (const b of S.bs) b.vx = b.vy = 0; acc = 0; settle(); return; } } }
    else if (S.G.turn === 'rx' && !solo) thinkTick(dt * S.speed); }
  function loop(t) { raf = 0; if (done) return; const dtr = lastT ? (t - lastT) / 1000 : 1 / 60; lastT = t; const dt = Math.min(1 / 20, dtr);
    fps.frames++; if (fps.last && t - fps.last > 25) fps.slow++; fps.last = t; fps.n++; fps.t += dtr; if (fps.t >= 1) { api.fps = Math.round(fps.n / fps.t); fps.n = 0; fps.t = 0; }
    const c0 = performance.now(); update(dt); draw(); fps.cost = fps.cost * .95 + (performance.now() - c0) * .05; raf = requestAnimationFrame(loop); }
  function card(title, text, k) { OV.innerHTML = `<div class="bl-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="k">${k || ROOM + ' game room'}</div><h3>${title}</h3><p>${text}</p></div>`; OV.style.display = ''; }
  function end(won, why) { if (S.state === 'over') return; S.state = 'over'; S.think = null; hud(); draw();
    if (solo) { const used = SHOTS - S.shots;
      if (won) { card('Table cleared!', `All ${COUNT} balls in ${used} shots.`); ctx.status(`Cleared in ${used} shots!`); setTimeout(() => !destroyed && ctx.win({ text: `You cleared all ${COUNT} balls in ${used} shots in the ${ROOM} game room!`, score: COUNT * 100 + Math.max(0, S.shots) * 50 }), 1100); }
      else { card('Not this time', why || 'Out of shots.'); ctx.status(why || 'Out of shots.'); setTimeout(() => !destroyed && ctx.lose({ title: 'Not cleared', text: (why || 'Out of shots.') + ' Line up the dashed line with the ball, and use soft shots near the pockets.' }), 1100); }
      return; }
    if (won) { card('You beat Relaxtay!', why ? `${why} That hands you the game.` : 'You sank the 8 ball.'); ctx.status('You won!'); setTimeout(() => !destroyed && ctx.win({ text: why ? `Relaxtay slipped up (${why.replace(/\.$/, '').toLowerCase()}), so you win at Game Room Billiards!` : `You sank the 8 and beat Relaxtay at Game Room Billiards in the ${ROOM} game room!`, score: 1000 + S.pottedYou * 60 - S.fouls * 50 }), 1100); }
    else { card('Relaxtay won', why ? why : 'Relaxtay sank the 8 ball.'); ctx.status('Relaxtay won.'); setTimeout(() => !destroyed && ctx.lose({ title: 'Relaxtay won', text: (why ? why + ' ' : 'Relaxtay sank the 8 first. ') + 'Sink all of your group before you go for the 8.' }), 1100); } }
  function start() { if (S.state !== 'ready') return; fitBox(true); OV.style.display = 'none'; S.state = 'play'; lastT = 0; turnStart(); ctx.status(solo ? `Break! Clear ${COUNT} balls in ${SHOTS} shots.` : 'You break. Drag back anywhere, then let go.'); raf = raf || requestAnimationFrame(loop); }
  stage.querySelector('#blGo').addEventListener('click', start);
  // ---- input: drag back anywhere (slingshot)
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('.bl-card')) return; e.preventDefault(); if (S.state !== 'play' || S.rolling || S.G.turn !== 'you') return;
    S.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, ang: S.aimA, pow: 0 }; try { BOX.setPointerCapture(e.pointerId); } catch (_) { } });
  BOX.addEventListener('pointermove', e => { const d = S.drag; if (!d || d.id !== e.pointerId) return; const dx = d.x - e.clientX, dy = d.y - e.clientY, L = Math.hypot(dx, dy);
    if (L > 6) { d.ang = Math.atan2(dy, dx); d.pow = Math.min(1, L / PULL()); } else d.pow = 0; });
  BOX.addEventListener('pointerup', e => { const d = S.drag; if (!d || d.id !== e.pointerId) return; S.drag = null; if (d.pow < .04) { say('Drag back further to shoot', 1.2); return; } shoot(d.ang, d.pow); });
  BOX.addEventListener('pointercancel', () => { S.drag = null; });
  BOX.addEventListener('touchmove', e => { if (S.state !== 'ready') e.preventDefault(); }, { passive: false });
  const kd = e => { if ((e.key === 'Enter' || e.key === ' ') && S.state === 'ready') { e.preventDefault(); start(); } };
  document.addEventListener('keydown', kd);
  ctx.status(solo ? `Clear ${COUNT} balls in ${SHOTS} shots. Tap Break.` : '8-ball against Relaxtay. Tap Break.');
  const api = stage._billiards = { S, start, shoot, planNow: (who = 'you', lv = 'hard') => planNow(S.bs, S.G, who, lv), simulate, judge, PULL, toScreen: (x, y) => { const r = C.getBoundingClientRect(); return [r.left + tx(x), r.top + ty(y)]; }, fps: 0, fpsStats: fps };
  LOGO.onload = draw; fitBox(false); size(); const onRz = () => fitBox(false); window.addEventListener('resize', onRz);
  raf = requestAnimationFrame(loop);
  return { destroy() { destroyed = true; done = true; cancelAnimationFrame(raf); if (RO) RO.disconnect(); document.removeEventListener('keydown', kd); window.removeEventListener('resize', onRz); } };
}

function __rpSafeB() { /* fitscreen-20261108 */ try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }

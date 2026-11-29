// Star Hop (Relaxtay Play): a star-board hop-over race. Move all your pegs into the point across the star.
// Step to a next-door hole, or hop over any one peg into the empty hole behind it, and keep hopping as far as you can.
// You vs Relaxtay 1 (2 players) or Relaxtay 1 & 2 (3 players). Original art, brand colors only; engine on stage._st.
const DIRS = [[1, -1, 0], [1, 0, -1], [0, 1, -1], [-1, 1, 0], [-1, 0, 1], [0, -1, 1]];
// A star of size n: the union of two big triangles. Its six points are named by the coordinate that leaves the middle hexagon.
export function makeBoard(n) {
  const cells = [], key = new Map();
  for (let x = -2 * n; x <= 2 * n; x++) for (let y = -2 * n; y <= 2 * n; y++) { const z = -x - y; if (z < -2 * n || z > 2 * n) continue;
    if (Math.min(x, y, z) >= -n || Math.max(x, y, z) <= n) { key.set(x + ',' + y, cells.length); cells.push([x, y, z]); } }
  const nb = cells.map(([x, y, z]) => DIRS.map(([a, b]) => key.has((x + a) + ',' + (y + b)) ? key.get((x + a) + ',' + (y + b)) : -1));
  const jp = cells.map(([x, y, z]) => DIRS.map(([a, b]) => key.has((x + 2 * a) + ',' + (y + 2 * b)) ? key.get((x + 2 * a) + ',' + (y + 2 * b)) : -1));
  const point = (ax, sg) => cells.map((c, i) => sg > 0 ? (c[ax] > n ? i : -1) : (c[ax] < -n ? i : -1)).filter(i => i >= 0);
  return { n, cells, nb, jp, point };
}
const AX = { x: 0, y: 1, z: 2 };
// Players: [home point, target point] as [axis, sign]
const SETUPS = { 2: [[['z', 1], ['z', -1]], [['z', -1], ['z', 1]]], 3: [[['z', 1], ['z', -1]], [['x', 1], ['x', -1]], [['y', 1], ['y', -1]]],   // nga-6p: 4 and 6 players (Nov 8 2026)
  4: [[['z', 1], ['z', -1]], [['x', 1], ['x', -1]], [['z', -1], ['z', 1]], [['x', -1], ['x', 1]]],
  6: [[['z', 1], ['z', -1]], [['y', -1], ['y', 1]], [['x', 1], ['x', -1]], [['z', -1], ['z', 1]], [['y', 1], ['y', -1]], [['x', -1], ['x', 1]]] };
export function newGame(n = 4, np = 2) {
  const B = makeBoard(n), own = new Int8Array(B.cells.length), pl = SETUPS[np].map(([h, t]) => ({ home: B.point(AX[h[0]], h[1]), target: B.point(AX[t[0]], t[1]), tax: AX[t[0]], tsg: t[1] }));
  pl.forEach((p, i) => p.home.forEach(c => { own[c] = i + 1; }));
  return { B, own, pl, np, turn: 0, winner: -1, moves: Array(np).fill(0), last: null };
}
export function movesFrom(g, i) {
  const { B, own } = g, out = [], seen = new Set([i]);
  for (let d = 0; d < 6; d++) { const j = B.nb[i][d]; if (j >= 0 && !own[j]) { out.push({ from: i, to: j, path: [i, j] }); seen.add(j); } }
  const q = [[i, [i]]]; const jumpSeen = new Set([i]);
  while (q.length) { const [c, path] = q.shift();
    for (let d = 0; d < 6; d++) { const m = B.nb[c][d], l = B.jp[c][d]; if (m < 0 || l < 0) continue; if (!(own[m] && m !== i) || (own[l] && l !== i) || jumpSeen.has(l)) continue;
      jumpSeen.add(l); const p2 = path.concat(l); q.push([l, p2]); if (!seen.has(l)) { seen.add(l); out.push({ from: i, to: l, path: p2 }); } } }
  return out;
}
export function allMoves(g, p) { const r = []; for (let i = 0; i < g.own.length; i++) if (g.own[i] === p + 1) r.push(...movesFrom(g, i)); return r; }
// Distance of a hole from player p's target tip, plus a small pull toward the middle line.
function dist(g, p, i) { const c = g.B.cells[i], P = g.pl[p], n = g.B.n, d = P.tsg < 0 ? c[P.tax] + 2 * n : 2 * n - c[P.tax]; const o = [0, 1, 2].filter(k => k !== P.tax); return d + Math.abs(c[o[0]] - c[o[1]]) * .12; }
export function evalP(g, p) { let s = 0, mx = 0; for (let i = 0; i < g.own.length; i++) if (g.own[i] === p + 1) { const d = dist(g, p, i); s += d + d * d * .035; if (d > mx) mx = d; } return s + mx * .6; }
export function won(g, p) { const T = g.pl[p].target; let mine = 0; for (const c of T) { if (!g.own[c]) return false; if (g.own[c] === p + 1) mine++; } return mine > 0; }
function doMove(g, m) { g.own[m.to] = g.own[m.from]; g.own[m.from] = 0; }
function undo(g, m) { g.own[m.from] = g.own[m.to]; g.own[m.to] = 0; }
export function bestMove(g, p, level = 'medium') {
  const M = allMoves(g, p); if (!M.length) return null; const base = evalP(g, p);
  const T = new Set(g.pl[p].target);
  const sc = m => { doMove(g, m); let v = base - evalP(g, p); if (won(g, p)) v += 1e4; if (T.has(m.from) && !T.has(m.to)) v -= 3;
    if (level === 'hard') { let f = 0; for (const m2 of allMoves(g, p)) { doMove(g, m2); const v2 = base - evalP(g, p); undo(g, m2); if (v2 > f) f = v2; } v += (f - v) * .35;
      let opp = 0; for (let o = 0; o < g.np; o++) if (o !== p && (g.np < 4 || o === (p + 1) % g.np)) { const ob = evalP(g, o); for (const m3 of allMoves(g, o)) { doMove(g, m3); const v3 = ob - evalP(g, o); undo(g, m3); if (v3 > opp) opp = v3; } } v -= opp * .25; }
    undo(g, m); return v; };
  if (level === 'easy' && Math.random() < .4) { const fw = M.filter(m => dist(g, p, m.to) < dist(g, p, m.from)); const L = fw.length ? fw : M; return L[Math.floor(Math.random() * L.length)]; }
  let b = M[0], bv = -1e9; for (const m of M) { const v = sc(m) + Math.random() * (level === 'easy' ? 1.5 : .05); if (v > bv) { bv = v; b = m; } } return b;
}
const NAMES = ['You', 'Relaxtay 1', 'Relaxtay 2', 'Relaxtay 3', 'Relaxtay 4', 'Relaxtay 5'];
const PEG = [(r) => `<circle r="${r}" fill="#017785" stroke="#fff" stroke-width="${r * .22}"/><circle r="${r * .3}" fill="#fff"/>`,
  (r) => `<rect x="${-r * .92}" y="${-r * .92}" width="${r * 1.84}" height="${r * 1.84}" rx="${r * .32}" fill="#0d1517" stroke="#fff" stroke-width="${r * .2}"/>`,
  (r) => `<path d="M0 ${-r * 1.18}L${r * 1.18} 0 0 ${r * 1.18}-${r * 1.18} 0z" fill="#fff" stroke="#0d1517" stroke-width="${r * .2}" stroke-linejoin="round"/>`,
  (r) => `<path d="M0 ${-r * 1.15}L${r * 1.05} ${r * .8}H${-r * 1.05}z" fill="#8a9a9c" stroke="#fff" stroke-width="${r * .2}" stroke-linejoin="round"/>`,
  (r) => `<path d="M${r} 0L${r * .5} ${r * .87}H${-r * .5}L${-r} 0L${-r * .5} ${-r * .87}H${r * .5}z" fill="#014b54" stroke="#7fd0d8" stroke-width="${r * .2}" stroke-linejoin="round"/>`,
  (r) => `<circle r="${r}" fill="#7fd0d8" stroke="#014b54" stroke-width="${r * .2}"/><path d="M${-r * .45} 0H${r * .45}M0 ${-r * .45}V${r * .45}" stroke="#014b54" stroke-width="${r * .22}" stroke-linecap="round"/>`];
const TINT = ['#b3dde2', '#5d6d70', '#ffffff', '#c4d3d5', '#3b8a93', '#dff3f5'];

export function mount(stage, ctx) {
  if (ctx.variant.friend) { let F = null, dead = false; import('./starhop-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, { makeBoard, movesFrom }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-board3-starhop: Play on 2+ devices (starhop-friend.js)
  const V = ctx.variant || {}, n = V.n || 4, NP = V.players || 2, LV = V.level || 'medium';
  const HU = Math.max(1, Math.min(NP, V.humans || 1)), PASS = HU > 1, isH = p => p < HU; let NMC = null;   // two-20261108: pass and play
  const NM = PASS ? NAMES.map((x, k) => k < HU ? 'Player ' + (k + 1) : x) : NAMES.slice(), COLN = ['teal', 'black', 'white', 'grey', 'dark teal', 'light teal'];
  const yt = () => PASS ? NM[g.turn] + '’s turn' : 'Your turn', mine = i => isH(g.turn) && g.own[i] === g.turn + 1;
  const g = newGame(n, NP); let alive = true, done = false, sel = -1, opts = [], SP = 1, busy = false; const timers = new Set();
  const sleep = ms => new Promise(r => { const t = setTimeout(() => { timers.delete(t); r(); }, ms * SP); timers.add(t); });
  const U = 100, H3 = Math.sqrt(3) / 2, pos = g.B.cells.map(([x, y, z]) => [(x + z / 2) * U, z * H3 * U]);
  const xs = pos.map(p => p[0]), ys = pos.map(p => p[1]), minx = Math.min(...xs) - 80, maxx = Math.max(...xs) + 80, miny = Math.min(...ys) - 80, maxy = Math.max(...ys) + 80, VW = maxx - minx, VH = maxy - miny;
  const R = 34;
  // art: the star outline, tinted home points, holes
  const corner = (ax, sg) => { const t = g.B.point(ax, sg); const pts = t.map(i => pos[i]); return pts; };
  const hull = pts => { const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length; let far = pts.slice().sort((a, b) => Math.hypot(b[0] - cx, b[1] - cy) - Math.hypot(a[0] - cx, a[1] - cy)).slice(0, 3); return far.map(p => [cx + (p[0] - cx) * 1.0, cy + (p[1] - cy) * 1.0]); };
  let art = '';
  const starPts = []; for (const [ax, sg] of [[2, 1], [0, -1], [1, 1], [2, -1], [0, 1], [1, -1]]) { }
  // star polygon from the 6 tips and 6 inner corners
  const tip = (ax, sg) => { const t = g.B.point(ax, sg); let best = t[0], bd = -1; for (const i of t) { const d = Math.hypot(pos[i][0], pos[i][1]); if (d > bd) { bd = d; best = i; } } return pos[best]; };
  const tips = [[2, 1], [1, -1], [0, 1], [2, -1], [1, 1], [0, -1]].map(([a, s]) => tip(a, s)).sort((a, b) => Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0]));
  const ang = tips.map(p => Math.atan2(p[1], p[0])), rt = Math.hypot(tips[0][0], tips[0][1]) + 62, ri = (n * U) * 1.0 + 40;
  const poly = []; for (let k = 0; k < 6; k++) { poly.push([Math.cos(ang[k]) * rt, Math.sin(ang[k]) * rt]); const a2 = ang[k] + Math.PI / 6; poly.push([Math.cos(a2) * ri, Math.sin(a2) * ri]); }
  art += `<path d="M${poly.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L')}Z" fill="#017785" stroke="#014b54" stroke-width="10" stroke-linejoin="round"/>`;
  g.pl.forEach((P, p) => { for (const [cells, col, op] of [[P.home, TINT[p], .55]]) { const ps = cells.map(i => pos[i]); const tri = [...ps].sort((a, b) => Math.hypot(b[0], b[1]) - Math.hypot(a[0], a[1]));
    const t0 = tri[0]; const others = ps.filter(q => Math.abs(Math.hypot(q[0], q[1]) - Math.hypot(...tri[ps.length - 1])) < 1);
    const cx = ps.reduce((a, q) => a + q[0], 0) / ps.length, cy = ps.reduce((a, q) => a + q[1], 0) / ps.length; const far = ps.slice().sort((a, b) => Math.hypot(b[0] - cx, b[1] - cy) - Math.hypot(a[0] - cx, a[1] - cy)).slice(0, 3);
    const grow = 1 + 70 / Math.max(1, Math.hypot(far[0][0] - cx, far[0][1] - cy)); art += `<path d="M${far.map(q => (cx + (q[0] - cx) * grow).toFixed(1) + ' ' + (cy + (q[1] - cy) * grow).toFixed(1)).join('L')}Z" fill="${col}" opacity="${op}" stroke-linejoin="round" stroke="${col}" stroke-width="30"/>`; } });
  art += `<image href="/play-preview/img/logo-white.png" x="-170" y="-30" width="340" height="60" opacity=".35" preserveAspectRatio="xMidYMid meet"/>`;
  pos.forEach(([x, y], i) => { art += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${R * .62}" fill="#014b54" stroke="#4fb3be" stroke-width="3"/>`; });
  stage.innerHTML = `<style>
  .st-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .st-bd{position:relative;width:min(100%,940px,max(280px,calc((100vh - 360px) * ${(VW / VH).toFixed(3)})));aspect-ratio:${VW.toFixed(0)}/${VH.toFixed(0)};border-radius:18px;overflow:hidden;background:#eef7f8;box-shadow:0 0 0 4px #014b54,var(--sh);touch-action:none}
  .st-bd svg{display:block;width:100%;height:100%}
  .st-bar{width:min(100%,940px);display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
  .st-p{display:flex;align-items:center;gap:8px;padding:6px 12px;border-radius:14px;background:#fff;border:2px solid #d9eef0;font:700 15px Manrope,system-ui,sans-serif;color:#0d1517;min-height:52px;box-sizing:border-box}
  .st-p svg{width:28px;height:28px}.st-p b{font-weight:800;color:#014b54}.st-p.on{border-color:#017785;box-shadow:0 0 0 2px #017785}
  .st-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(1,75,84,.55);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}
  .st-card{background:#fff;border-radius:22px;padding:22px 24px;text-align:center;max-width:86%;box-shadow:0 20px 50px rgba(0,0,0,.25);font-family:Manrope,system-ui,sans-serif}
  .st-card h3{font-family:Gilda,Georgia,serif;font-weight:400;font-size:28px;margin:6px 0 4px;color:#0d1517}.st-card p{margin:4px 0 14px;color:#33494c;font-weight:600}
  .st-logo{display:block;width:150px;height:40px;margin:0 auto;background:url(/play-preview/img/logo.png) center/contain no-repeat}
  .st-go{min-height:56px;min-width:180px;border:0;border-radius:16px;background:#017785;color:#fff;font:800 18px Manrope,sans-serif;cursor:pointer;touch-action:none}.st-go.tdov{background:#014b54}
  .st-dot{animation:stD 1s ease-in-out infinite}@keyframes stD{0%,100%{opacity:1}50%{opacity:.45}}
  </style>
  <div class="st-wrap"><div class="st-bd" id="stB"><svg viewBox="${minx.toFixed(0)} ${miny.toFixed(0)} ${VW.toFixed(0)} ${VH.toFixed(0)}" id="stS">${art}<g id="stL"></g><g id="stP"></g><g id="stH"></g></svg>
   <div class="st-ov" id="stOv"><div class="st-card"><span class="st-logo" role="img" aria-label="Relaxtay"></span><h3>Star Hop</h3><p>${PASS ? `Each player moves all ${g.pl[0].home.length} pegs into the far point.<br>${HU} players on one screen · just for fun` : `Move all ${g.pl[0].home.length} of your teal pegs into the far point.<br>You vs ${NP > 3 ? (NP - 1) + ' Relaxtay players' : NM.slice(1, NP).join(' and ')}${LV === 'hard' ? ' (hard)' : LV === 'easy' ? ' (easy)' : ''}`}</p><button class="st-go" id="stGo">Start</button></div></div></div>
   <div class="st-bar" id="stI"></div></div>`;
  const $ = s => stage.querySelector(s), SV = $('#stS'), PG = $('#stP'), HL = $('#stH'), LS = $('#stL');
  const pegEls = new Map();   // cell -> element
  function draw() {
    PG.innerHTML = ''; pegEls.clear();
    for (let i = 0; i < g.own.length; i++) if (g.own[i]) { const e = document.createElementNS('http://www.w3.org/2000/svg', 'g'); e.setAttribute('transform', `translate(${pos[i][0].toFixed(1)} ${pos[i][1].toFixed(1)})`); e.innerHTML = PEG[g.own[i] - 1](R * .78) + (i === sel ? `<circle r="${R * 1.12}" fill="none" stroke="#fff" stroke-width="7"/>` : ''); PG.appendChild(e); pegEls.set(i, e); }
    HL.innerHTML = opts.map(m => `<circle class="st-dot" cx="${pos[m.to][0].toFixed(1)}" cy="${pos[m.to][1].toFixed(1)}" r="${R * .6}" fill="#fff" stroke="${g.turn === 1 ? '#0d1517' : '#017785'}" stroke-width="6"/>`).join('');
    LS.innerHTML = g.last ? `<path d="M${g.last.path.map(i => pos[i][0].toFixed(1) + ' ' + pos[i][1].toFixed(1)).join('L')}" stroke="#fff" stroke-width="7" stroke-dasharray="4 14" stroke-linecap="round" fill="none" opacity=".75"/>` : '';
    $('#stI').innerHTML = g.pl.map((P, p) => `<div class="st-p${p === g.turn && !done ? ' on' : ''}"><svg viewBox="-40 -40 80 80">${PEG[p](30)}</svg>${PASS ? `<span data-pname="${p}" class="nm-tag"><span class="nm-t">${NM[p]}</span></span>` : NM[p]} <b>${P.target.filter(c => g.own[c] === p + 1).length}/${P.home.length}</b></div>`).join('');
  }
  const near = (cx, cy) => { const r = SV.getBoundingClientRect(), sx = minx + (cx - r.left) / r.width * VW, sy = miny + (cy - r.top) / r.height * VH; let b = -1, bd = 1e9; pos.forEach(([x, y], i) => { const d = Math.hypot(x - sx, y - sy); if (d < bd) { bd = d; b = i; } }); return bd < U * .62 ? b : -1; };
  async function animate(m, who) {
    const e = pegEls.get(m.from); if (!e) return; PG.appendChild(e);
    for (let k = 1; k < m.path.length; k++) { const a = pos[m.path[k - 1]], b = pos[m.path[k]], t0 = performance.now(), dur = 170 * SP;
      await new Promise(res => { const fr = now => { if (!alive) return res(); const u = Math.min(1, (now - t0) / Math.max(1, dur)), ee = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2, x = a[0] + (b[0] - a[0]) * ee, y = a[1] + (b[1] - a[1]) * ee, s = 1 + Math.sin(u * Math.PI) * .22;
        e.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(3)})`); u < 1 ? requestAnimationFrame(fr) : res(); }; requestAnimationFrame(fr); }); }
  }
  async function play(m) {
    const p = g.turn; busy = true; sel = -1; opts = []; draw(); await animate(m, p); if (!alive) return; doMove(g, m); g.last = m; g.moves[p]++; draw();
    if (won(g, p)) { done = true; draw(); await sleep(300);
      if (PASS) { ctx.status(NM[p] + ' got every peg across!'); ctx.win({ title: NM[p] + ' wins!', text: `${NM[p]} filled the far point in ${g.moves[p]} moves. ${HU} players · just for fun.` }); }
      else if (p === 0) { ctx.status('All your pegs made it across!'); ctx.win({ text: `You filled the far point in ${g.moves[0]} moves.`, score: g.moves[0] }); }
      else { ctx.status(NM[p] + ' got across first.'); ctx.lose({ title: NM[p] + ' wins', text: `${NM[p]} filled its far point first. You had ${g.pl[0].target.filter(c => g.own[c] === 1).length} of ${g.pl[0].home.length} pegs across. Tap New game to try again.` }); }
      return; }
    if (g.moves.reduce((a, b) => a + b, 0) > 300 * NP) { done = true; ctx.lose({ title: 'Draw', text: 'The game ran too long, so it ends in a draw.' }); return; }
    g.turn = (p + 1) % NP; draw(); busy = false; next();
  }
  async function next() {
    if (done || !alive) return;
    if (isH(g.turn)) { ctx.status(sel < 0 ? `${yt()}: tap one of your ${COLN[g.turn]} pegs` : 'Tap a white dot to move'); return; }
    busy = true; ctx.status(NM[g.turn] + ' is thinking…'); await sleep(NP > 3 ? 200 : 420); if (!alive) return;
    const m = bestMove(g, g.turn, LV); if (!m) { g.turn = (g.turn + 1) % NP; busy = false; return next(); }
    ctx.status(NM[g.turn] + (m.path.length > 2 ? ` hopped ${m.path.length - 1} times` : ' moved')); await play(m);
  }
  function choose(i) {
    if (busy || done || !isH(g.turn) || i < 0) return false;
    const m = opts.find(o => o.to === i); if (m) { play(m); return true; }
    if (mine(i)) { if (sel === i) { sel = -1; opts = []; } else { sel = i; opts = movesFrom(g, i); } draw(); ctx.status(sel < 0 ? `${yt()}: tap one of your ${COLN[g.turn]} pegs` : opts.length ? 'Tap a white dot to move (or drag the peg)' : 'That peg can’t move: pick another'); return true; }
    if (sel >= 0) { sel = -1; opts = []; draw(); ctx.status(`${yt()}: tap one of your ${COLN[g.turn]} pegs`); } return false;
  }
  // input: tap a peg, tap a dot; or drag a peg onto a dot
  let GU = 0; const ghost = e => { if (performance.now() < GU && !stage.contains(e.target)) { e.preventDefault(); e.stopPropagation(); } }; document.addEventListener('click', ghost, true);
  let press = null;
  const onDown = e => { if (e.button > 0 || press) return; const b = e.target.closest && e.target.closest('button'); if (b) { if (b.id === 'stGo') { e.preventDefault(); press = { id: e.pointerId, btn: b, x: e.clientX, y: e.clientY }; b.classList.add('tdov'); } return; }
    if (!(e.target.closest && e.target.closest('#stB'))) return; e.preventDefault(); const i = near(e.clientX, e.clientY);
    press = { id: e.pointerId, x: e.clientX, y: e.clientY, i, drag: false };
    if (i >= 0 && mine(i) && !busy && !done && sel !== i) { choose(i); press.picked = true; } };
  const onMove = e => { if (!press || e.pointerId !== press.id || press.btn) return; if (Math.hypot(e.clientX - press.x, e.clientY - press.y) > 14 && sel >= 0 && press.i === sel) { press.drag = true; e.preventDefault();
    const el = pegEls.get(sel), r = SV.getBoundingClientRect(); if (el) el.setAttribute('transform', `translate(${(minx + (e.clientX - r.left) / r.width * VW).toFixed(1)} ${(miny + (e.clientY - r.top) / r.height * VH).toFixed(1)}) scale(1.25)`); } };
  const onUp = e => { if (!press || e.pointerId !== press.id) return; const p = press; press = null; GU = performance.now() + 600; if (e.type === 'pointercancel') { draw(); return; }
    if (p.btn) { p.btn.classList.remove('tdov'); if (Math.hypot(e.clientX - p.x, e.clientY - p.y) < 30) { $('#stOv').remove(); draw(); next(); } return; }
    if (p.drag) { const j = near(e.clientX, e.clientY); if (!(j >= 0 && opts.find(o => o.to === j) && choose(j))) draw(); return; }
    if (p.picked) return; const j = Math.hypot(e.clientX - p.x, e.clientY - p.y) < 24 ? p.i : near(e.clientX, e.clientY); choose(j); };
  stage.addEventListener('pointerdown', onDown); window.addEventListener('pointermove', onMove, { passive: false }); window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onUp);
  draw(); ctx.status('Tap Start to play');
  if (PASS) import('../names.js' + new URL(import.meta.url).search).then(m => { if (!alive) return; const SEAT = [['Teal pegs', '#017785', '#fff'], ['Black pegs', '#0d1517', '#fff'], ['White pegs', '#ffffff', '#0d1517'], ['Grey pegs', '#8a9a9c', '#fff'], ['Dark teal pegs', '#014b54', '#fff'], ['Light teal pegs', '#7fd0d8', '#014b54']];
    NMC = m.players(stage, { game: 'starhop', variant: V.id, seats: SEAT.slice(0, HU).map((q, k) => ({ name: 'Player ' + (k + 1), label: q[0], color: q[1], ink: q[2] })),
      onNames: x => { x.forEach((v, k) => { NM[k] = v; }); draw(); if (!stage.querySelector('#stOv') && !done && isH(g.turn) && !busy) ctx.status(`${yt()}: tap one of your ${COLN[g.turn]} pegs`); } }); });
  stage._st = { g, get done() { return done; }, get myTurn() { return isH(g.turn) && !busy && !done; }, get turn() { return g.turn; }, pass: PASS, names: NM, get sel() { return sel; }, get opts() { return opts.map(o => o.to); }, speed(x) { SP = x; },
    best: lv => bestMove(g, PASS ? g.turn : 0, lv || 'hard'), screen(i) { const r = SV.getBoundingClientRect(); return [r.left + (pos[i][0] - minx) / VW * r.width, r.top + (pos[i][1] - miny) / VH * r.height]; } };
  return { destroy() { alive = false; if (NMC) NMC.destroy(); document.removeEventListener('click', ghost, true); timers.forEach(clearTimeout); timers.clear(); window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onUp); } };
}

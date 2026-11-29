// Race Home (Relaxtay Play): a cross-and-circle race game. Roll the die, bring your pieces out on a 6, race them once
// around the board and up your own home lane. Land on a rival to send it back to its yard. You vs Relaxtay 1-3.
// Original board art (SVG), brand colors only; players are told apart by shade AND shape. Engine exported on stage._rh.
const N = 52, END = 56;   // progress: -1 yard, 0..50 track, 51..55 home lane, 56 home
const TRACK = [[1, 6], [2, 6], [3, 6], [4, 6], [5, 6], [6, 5], [6, 4], [6, 3], [6, 2], [6, 1], [6, 0], [7, 0], [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5],
  [9, 6], [10, 6], [11, 6], [12, 6], [13, 6], [14, 6], [14, 7], [14, 8], [13, 8], [12, 8], [11, 8], [10, 8], [9, 8], [8, 9], [8, 10], [8, 11], [8, 12], [8, 13], [8, 14],
  [7, 14], [6, 14], [6, 13], [6, 12], [6, 11], [6, 10], [6, 9], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8], [0, 7], [0, 6]];
const START = [0, 13, 26, 39];                    // seats A (top-left), B (top-right), C (bottom-right), D (bottom-left)
const LANE = [[[1, 7], [2, 7], [3, 7], [4, 7], [5, 7]], [[7, 1], [7, 2], [7, 3], [7, 4], [7, 5]], [[13, 7], [12, 7], [11, 7], [10, 7], [9, 7]], [[7, 13], [7, 12], [7, 11], [7, 10], [7, 9]]];
const YARD = [[0, 0], [9, 0], [9, 9], [0, 9]];
const GOAL = [[650, 750], [750, 650], [850, 750], [750, 850]];
const SAFE = new Set([0, 8, 13, 21, 26, 34, 39, 47]);
// Player p (0 = you) sits at seat SEAT[np][p]; turn order follows the direction of travel.
const SEATS_BY_N = { 2: [3, 1], 3: [3, 0, 1], 4: [3, 0, 1, 2] };
const NAMES = ['You', 'Relaxtay 1', 'Relaxtay 2', 'Relaxtay 3'];
export const trackIdx = (seat, p) => (START[seat] + p) % N;
export function newGame(np = 2, pieces = 4) { return { np, pieces, seats: SEATS_BY_N[np], pos: Array.from({ length: np }, () => Array(pieces).fill(-1)), turn: 0, winner: -1 }; }
const onTrack = p => p >= 0 && p <= 50;
export function legal(g, pl, d) {
  const out = [], seen = new Set();
  g.pos[pl].forEach((p, k) => { let to;
    if (p === -1) { if (d !== 6) return; to = 0; } else if (p === END) return; else { to = p + d; if (to > END) return; }
    const key = p + '>' + to; if (seen.has(key)) return; seen.add(key); out.push({ k, from: p, to }); });
  return out;
}
// Who sits on track square t: [{pl, k}]
function at(g, t) { const r = []; for (let pl = 0; pl < g.np; pl++) g.pos[pl].forEach((p, k) => { if (onTrack(p) && trackIdx(g.seats[pl], p) === t) r.push({ pl, k }); }); return r; }
export function victims(g, pl, to) {
  if (!onTrack(to)) return []; const t = trackIdx(g.seats[pl], to); if (SAFE.has(t)) return [];
  const here = at(g, t).filter(o => o.pl !== pl); const by = {}; here.forEach(o => (by[o.pl] = by[o.pl] || []).push(o));
  return Object.values(by).filter(a => a.length === 1).flat();   // a pair of one player's pieces can't be taken
}
export function apply(g, pl, m) { const v = victims(g, pl, m.to); g.pos[pl][m.k] = m.to; v.forEach(o => { g.pos[o.pl][o.k] = -1; }); if (g.pos[pl].every(p => p === END)) g.winner = pl; return v; }
function threat(g, pl, to) { // how many rival pieces could land on this spot next turn
  if (!onTrack(to)) return 0; const t = trackIdx(g.seats[pl], to); if (SAFE.has(t)) return 0; let n = 0;
  if (at(g, t).filter(o => o.pl === pl).length >= 1 && at(g, t).filter(o => o.pl === pl).length + 0 >= 2) return 0;
  for (let o = 0; o < g.np; o++) { if (o === pl) continue; const s = g.seats[o];
    g.pos[o].forEach(p => { if (onTrack(p)) { const ti = trackIdx(s, p), dist = (t - ti + N) % N; if (dist >= 1 && dist <= 6 && p + dist <= 50) n++; } });
    if (t === START[s] && g.pos[o].includes(-1)) n += .5; }
  return n;
}
export function score(g, pl, m) {
  let v = 0; const vic = victims(g, pl, m.to);
  if (m.to === END) v += 70;
  if (vic.length) v += 90 + vic.reduce((a, o) => a + Math.max(0, g.pos[o.pl][o.k]), 0) * .6;
  if (m.from === -1) v += 50;
  if (m.from <= 50 && m.to > 50 && m.to < END) v += 22;
  const t0 = onTrack(m.from) ? threat(g, pl, m.from) : 0;
  const save = g.pos[pl].slice(); g.pos[pl][m.k] = m.to; const t1 = threat(g, pl, m.to); g.pos[pl] = save;
  v += t0 * 28 * (1 + Math.max(0, m.from) / 50) - t1 * 34 * (1 + m.to / 50);
  if (onTrack(m.to) && SAFE.has(trackIdx(g.seats[pl], m.to))) v += 14;
  v += m.to * .25;
  return v;
}
export function bestMove(g, pl, d, level = 'medium') {
  const L = legal(g, pl, d); if (!L.length) return null;
  if (level === 'easy' && Math.random() < .5) return L[Math.floor(Math.random() * L.length)];
  let b = L[0], bv = -1e9; for (const m of L) { const v = score(g, pl, m) + Math.random() * .01; if (v > bv) { bv = v; b = m; } } return b;
}
// ----- token art (teal circle with a star, black square 1, white diamond 2, grey hexagon 3)
export function tokenSVG(i, r = 26) {
  if (i === 0) return `<circle r="${r}" fill="#017785" stroke="#fff" stroke-width="${r * .2}"/><path d="M0 ${-r * .55}l${r * .16} ${r * .33} ${r * .36} .05-${r * .27} ${r * .24} .1 ${r * .36}L0 ${r * .25}l-${r * .31} ${r * .18}.1-${r * .36}-${r * .27}-${r * .24} ${r * .36}-.05z" fill="#fff"/>`;
  if (i === 1) return `<rect x="${-r * .9}" y="${-r * .9}" width="${r * 1.8}" height="${r * 1.8}" rx="${r * .3}" fill="#0d1517" stroke="#fff" stroke-width="${r * .18}"/><text y="${r * .38}" text-anchor="middle" font-size="${r * 1.1}" font-weight="800" fill="#fff" font-family="Manrope,sans-serif">1</text>`;
  if (i === 2) return `<path d="M0 ${-r * 1.15}L${r * 1.15} 0 0 ${r * 1.15}-${r * 1.15} 0z" fill="#fff" stroke="#0d1517" stroke-width="${r * .18}" stroke-linejoin="round"/><text y="${r * .38}" text-anchor="middle" font-size="${r * 1.0}" font-weight="800" fill="#0d1517" font-family="Manrope,sans-serif">2</text>`;
  const h = [0, 1, 2, 3, 4, 5].map(k => { const a = Math.PI / 3 * k + Math.PI / 6; return (Math.cos(a) * r * 1.05).toFixed(1) + ' ' + (Math.sin(a) * r * 1.05).toFixed(1); }).join(' L');
  return `<path d="M${h}Z" fill="#8a9a9c" stroke="#0d1517" stroke-width="${r * .16}" stroke-linejoin="round"/><text y="${r * .38}" text-anchor="middle" font-size="${r * 1.0}" font-weight="800" fill="#fff" font-family="Manrope,sans-serif">3</text>`;
}
const PIPS = { 1: [[50, 50]], 2: [[28, 28], [72, 72]], 3: [[28, 28], [50, 50], [72, 72]], 4: [[28, 28], [72, 28], [28, 72], [72, 72]], 5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]], 6: [[28, 26], [72, 26], [28, 50], [72, 50], [28, 74], [72, 74]] };
const dieSVG = (n, dark) => `<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="4" y="4" width="92" height="92" rx="20" fill="${dark ? '#0d1517' : '#fff'}" stroke="${dark ? '#0d1517' : '#014b54'}" stroke-width="4"/>${(PIPS[n] || []).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${dark ? '#fff' : '#017785'}"/>`).join('')}</svg>`;
// Seat colors (yard + home lane): player index -> fill
const FILL = ['#017785', '#0d1517', '#ffffff', '#8a9a9c'], TINT = ['#b3dde2', '#3a4648', '#ffffff', '#c9d2d3'];

export function mount(stage, ctx) {
  if (ctx.variant.friend) { let F = null, dead = false; import('./racehome-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, { tokenSVG }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-board3-racehome: Play on 2+ devices (racehome-friend.js)
  const V = ctx.variant || {}, NP = Math.max(2, Math.min(4, V.players || 2)), PC = V.pieces || 4, LV = V.level || 'medium';
  const HU = Math.max(1, Math.min(NP, V.humans || 1)), PASS = HU > 1, isH = pl => pl < HU;   // two-20261108: 2-4 people pass and play
  const NM = PASS ? NAMES.map((n, i) => i < HU ? 'Player ' + (i + 1) : n) : NAMES.slice(); let NMC = null;
  const who = pl => PASS ? NM[pl] : pl ? NM[pl] : 'You', whoRolled = pl => PASS || pl ? NM[pl] + ' rolled' : 'You rolled';
  const g = newGame(NP, PC); let SP = 1, alive = true, done = false, rig = null, waiter = null; const timers = new Set();
  const sleep = ms => new Promise(r => { const t = setTimeout(() => { timers.delete(t); r(); }, ms * SP); timers.add(t); });
  const rnd = () => rig ? rig(g, g.turn) : 1 + Math.floor(Math.random() * 6);
  const seatOf = pl => g.seats[pl], plOfSeat = s => g.seats.indexOf(s);
  // ----- board
  const C = 100; let art = '';
  const cell = (x, y, f, st = '#b3dde2') => `<rect x="${x * C + 2}" y="${y * C + 2}" width="${C - 4}" height="${C - 4}" rx="12" fill="${f}" stroke="${st}" stroke-width="3"/>`;
  art += `<rect width="1500" height="1500" fill="#eef7f8"/>`;
  TRACK.forEach(([x, y], i) => { const sp = START.indexOf(i), pl = sp >= 0 ? plOfSeat(sp) : -1; art += cell(x, y, pl >= 0 ? TINT[pl] : '#fff', pl >= 0 ? (pl === 2 ? '#0d1517' : FILL[pl]) : '#b3dde2');
    if (SAFE.has(i)) { const cx = x * C + 50, cy = y * C + 50; art += sp >= 0 ? `<path d="M${cx - 18} ${cy}h30m-12-12 12 12-12 12" stroke="${pl === 1 ? '#fff' : '#0d1517'}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="rotate(${[0, 90, 180, 270][sp]} ${cx} ${cy})" opacity="${pl >= 0 ? .85 : .3}"/>` :
      `<g transform="translate(${cx} ${cy})" opacity=".55"><path d="M-26 6a26 22 0 0 1 52 0z" fill="#017785"/><path d="M0 6v26" stroke="#0d1517" stroke-width="5" stroke-linecap="round"/><path d="M-13 6a13 20 0 0 1 26 0" fill="#fff" opacity=".6"/></g>`; } });
  for (let s = 0; s < 4; s++) { const pl = plOfSeat(s); LANE[s].forEach(([x, y]) => { art += cell(x, y, pl >= 0 ? TINT[pl] : '#fff', pl >= 0 ? (pl === 2 ? '#0d1517' : FILL[pl]) : '#b3dde2'); });
    const [ox, oy] = YARD[s]; const f = pl >= 0 ? FILL[pl] : '#d9eef0';
    art += `<rect x="${ox * C + 6}" y="${oy * C + 6}" width="${6 * C - 12}" height="${6 * C - 12}" rx="34" fill="${f}" stroke="${pl === 2 ? '#0d1517' : '#014b54'}" stroke-width="${pl === 2 ? 6 : 4}" opacity="${pl >= 0 ? 1 : .55}"/>`;
    art += `<rect x="${ox * C + 90}" y="${oy * C + 90}" width="${4.2 * C}" height="${4.2 * C}" rx="30" fill="${pl === 2 ? '#eef7f8' : '#fff'}" stroke="${pl === 2 ? '#0d1517' : 'none'}" stroke-width="3" opacity="${pl >= 0 ? .95 : .5}"/>`;
    for (let k = 0; k < 4; k++) { const [sx, sy] = yardSlot(s, k); art += `<circle cx="${sx}" cy="${sy}" r="40" fill="none" stroke="${pl >= 0 ? (pl === 2 ? '#0d1517' : FILL[pl]) : '#b3dde2'}" stroke-width="5" stroke-dasharray="${k < PC ? 'none' : '6 8'}" opacity="${k < PC ? .5 : .2}"/>`; }
    if (pl >= 0) { const lx = ox * C + 300, ly = oy * C + (oy ? 548 : 74); art += `<text x="${lx}" y="${ly}" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="44" fill="${pl === 2 || pl === 3 ? '#0d1517' : '#fff'}" class="rh-yn" data-pl="${pl}">${NM[pl]}</text>`; } }
  const tri = (s, f) => { const P = [[[600, 600], [600, 900]], [[600, 600], [900, 600]], [[900, 600], [900, 900]], [[600, 900], [900, 900]]][s]; return `<path d="M${P[0][0]} ${P[0][1]}L${P[1][0]} ${P[1][1]}L750 750z" fill="${f}" stroke="#014b54" stroke-width="4" stroke-linejoin="round"/>`; };
  for (let s = 0; s < 4; s++) { const pl = plOfSeat(s); art += tri(s, pl >= 0 ? TINT[pl] : '#fff'); }
  art += `<circle cx="750" cy="750" r="52" fill="#fff" stroke="#014b54" stroke-width="5"/><path d="M722 760l28-26 28 26v22h-56z" fill="#017785"/><rect x="742" y="764" width="16" height="18" fill="#fff"/>`;
  function yardSlot(s, k) { const [ox, oy] = YARD[s]; return [ox * C + 200 + (k % 2) * 200, oy * C + 200 + Math.floor(k / 2) * 200]; }
  const ptOf = (pl, k, p) => { const s = seatOf(pl); if (p === -1) return yardSlot(s, k); if (p === END) return GOAL[s]; if (p > 50) { const [x, y] = LANE[s][p - 51]; return [x * C + 50, y * C + 50]; } const [x, y] = TRACK[trackIdx(s, p)]; return [x * C + 50, y * C + 50]; };
  stage.innerHTML = `<style>
  .rh-wrap{display:flex;flex-direction:column;align-items:center;gap:12px;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .rh-bd{position:relative;width:min(100%,900px,max(280px,calc(100vh - 400px)));aspect-ratio:1;border-radius:18px;overflow:hidden;box-shadow:0 0 0 4px #014b54,var(--sh);touch-action:none}
  .rh-bd svg{display:block;width:100%;height:100%}
  .rh-bar{width:min(100%,900px);display:flex;gap:12px;align-items:center;justify-content:center}
  .rh-pl{flex:1;display:grid;grid-template-columns:repeat(${NP === 4 ? 2 : NP},1fr);gap:8px;min-width:0}
  .rh-p{display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:14px;background:#fff;border:2px solid #d9eef0;font:700 15px Manrope,system-ui,sans-serif;color:#0d1517;min-height:56px;box-sizing:border-box;min-width:0}
  .rh-p svg{width:32px;height:32px;flex:none}.rh-p span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rh-p b{font-weight:800;color:#014b54;margin-left:auto;font-size:16px;white-space:nowrap}.rh-p.on{border-color:#017785;box-shadow:0 0 0 2px #017785}.rh-p .sh{display:none}
  .rh-die{width:96px;height:96px;min-width:96px;border:0;padding:0;border-radius:22px;background:transparent;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;position:relative;flex:none}
  .rh-die svg{width:100%;height:100%;pointer-events:none;display:block}.rh-die:disabled{opacity:.5}.rh-die.go{animation:rhP 1s ease-in-out infinite}.rh-die.tdov{transform:scale(.94)}
  @keyframes rhP{0%,100%{filter:drop-shadow(0 0 0 rgba(1,119,133,0))}50%{filter:drop-shadow(0 0 10px rgba(1,119,133,.9))}}
  .rh-ring{animation:rhR 1s ease-in-out infinite}@keyframes rhR{0%,100%{opacity:1}50%{opacity:.35}}
  .rh-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(1,75,84,.55);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}
  .rh-card{background:#fff;border-radius:22px;padding:22px 24px;text-align:center;max-width:86%;box-shadow:0 20px 50px rgba(0,0,0,.25);font-family:Manrope,system-ui,sans-serif}
  .rh-card h3{font-family:Gilda,Georgia,serif;font-weight:400;font-size:28px;margin:6px 0 4px;color:#0d1517}.rh-card p{margin:4px 0 14px;color:#33494c;font-weight:600}
  .rh-logo{display:block;width:150px;height:40px;margin:0 auto;background:url(/play-preview/img/logo.png) center/contain no-repeat}
  .rh-go{min-height:56px;min-width:180px;border:0;border-radius:16px;background:#017785;color:#fff;font:800 18px Manrope,sans-serif;cursor:pointer;touch-action:none}.rh-go.tdov{background:#014b54}
  @media (max-width:640px){.rh-pl{grid-template-columns:repeat(${NP},1fr)}.rh-p{padding:4px 6px;gap:4px;min-height:48px;font-size:13px}.rh-p svg{width:22px;height:22px}.rh-p b{font-size:13px}.rh-p .ln{display:none}.rh-p .sh{display:inline}.rh-die{width:72px;height:72px;min-width:72px}}
  </style>
  <div class="rh-wrap"><div class="rh-bd" id="rhB"><svg viewBox="0 0 1500 1500" id="rhS">${art}<g id="rhH"></g><g id="rhT"></g></svg>
   <div class="rh-ov" id="rhOv"><div class="rh-card"><span class="rh-logo" role="img" aria-label="Relaxtay"></span><h3>Race Home</h3><p>${PASS ? `${HU} players on one screen: pass the tablet each turn<br>${PC} pieces each · roll a 6 to come out · just for fun` : `You (teal) vs ${NM.slice(1, NP).join(', ').replace(/, ([^,]*)$/, ' and $1')}<br>${PC} pieces each · roll a 6 to come out`}</p><button class="rh-go" id="rhGo">Start</button></div></div></div>
   <div class="rh-bar"><div class="rh-pl" id="rhP"></div><div id="rhR"></div></div></div>`;
  const $ = s => stage.querySelector(s), SV = $('#rhS'), TK = $('#rhT'), HL = $('#rhH');
  const tok = [];
  for (let pl = NP - 1; pl >= 0; pl--) { tok[pl] = []; for (let k = 0; k < PC; k++) { const e = document.createElementNS('http://www.w3.org/2000/svg', 'g'); e.innerHTML = tokenSVG(pl, 33); TK.appendChild(e); tok[pl][k] = { e, x: 0, y: 0, sc: 1 }; } }
  const place = (pl, k, x, y, sc = 1) => { const t = tok[pl][k]; t.x = x; t.y = y; t.sc = sc; t.e.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${sc.toFixed(3)})`); };
  const spotOf = (pl, k) => { const p = g.pos[pl][k]; const [x, y] = ptOf(pl, k, p); if (p === -1) return [x, y, 1];
    const group = []; for (let o = 0; o < NP; o++) g.pos[o].forEach((q, j) => { if (q === -1) return; const [a, b] = ptOf(o, j, q); if (Math.abs(a - x) < 1 && Math.abs(b - y) < 1) group.push(o * 10 + j); });
    if (group.length <= 1) return [x, y, 1]; const i = group.indexOf(pl * 10 + k), off = [[-20, -20], [20, -20], [-20, 20], [20, 20]][i % 4]; return [x + off[0], y + off[1], .66]; };
  const layout = () => { for (let pl = 0; pl < NP; pl++) for (let k = 0; k < PC; k++) { const [x, y, sc] = spotOf(pl, k); place(pl, k, x, y, sc); } };
  const tween = (pl, k, pts, ms) => new Promise(res => { let i = 0; const step = () => { if (!alive || i >= pts.length) return res(); const [tx, ty] = pts[i++], t = tok[pl][k], fx = t.x, fy = t.y, fs = t.sc, t0 = performance.now(), dur = Math.max(1, ms * SP);
    const fr = now => { if (!alive) return res(); const u = Math.min(1, (now - t0) / dur), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; place(pl, k, fx + (tx - fx) * e, fy + (ty - fy) * e - Math.sin(u * Math.PI) * 16, fs + (1 - fs) * e); u < 1 ? requestAnimationFrame(fr) : step(); }; requestAnimationFrame(fr); }; step(); });
  const icon = pl => `<svg viewBox="-36 -36 72 72">${tokenSVG(pl, 25)}</svg>`;
  const paintPlayers = () => { $('#rhP').innerHTML = g.pos.map((ps, pl) => `<div class="rh-p${pl === g.turn && !done ? ' on' : ''}">${icon(pl)}<span class="ln">${NM[pl]}</span><span class="sh">${PASS && isH(pl) ? (NM[pl].length > 7 ? NM[pl].slice(0, 6) + '…' : NM[pl]).replace(/^Player /, 'P') : pl ? 'R' + pl : 'You'}</span><b>${ps.filter(p => p === END).length}/${PC} home</b></div>`).join(''); };
  function paintDie(mode, v) { const R = $('#rhR'); R.innerHTML = `<button class="rh-die${mode === 'roll' ? ' go' : ''}" id="rhRoll" ${mode === 'roll' ? '' : 'disabled'} aria-label="Roll the die">${dieSVG(v || 6, !isH(g.turn))}</button>`; }
  let cand = [];   // [{m, pts:[[x,y]...]}] the moves the player can pick right now
  function showChoices(moves, pl = 0) { cand = moves.map(m => ({ m, pts: [spotOf(pl, m.k).slice(0, 2), ptOf(pl, m.k, m.to)] }));
    HL.innerHTML = cand.map(c => `<circle class="rh-ring" cx="${c.pts[0][0]}" cy="${c.pts[0][1]}" r="47" fill="none" stroke="${pl === 1 ? '#0d1517' : '#017785'}" stroke-width="9"/><circle cx="${c.pts[1][0]}" cy="${c.pts[1][1]}" r="16" fill="${pl === 1 ? '#0d1517' : '#017785'}" opacity=".8"/>`).join(''); }
  const clearChoices = () => { cand = []; HL.innerHTML = ''; };
  // ----- input: tap on lift, 30px slip allowed
  let GU = 0; const ghost = e => { if (performance.now() < GU && !stage.contains(e.target)) { e.preventDefault(); e.stopPropagation(); } }; document.addEventListener('click', ghost, true);
  let press = null;
  const svgPt = (cx, cy) => { const r = SV.getBoundingClientRect(); return [(cx - r.left) / r.width * 1500, (cy - r.top) / r.height * 1500]; };
  const onDown = e => { if (e.button > 0 || press) return; const b = e.target.closest && e.target.closest('button'), bd = !b && e.target.closest && e.target.closest('#rhB'); if (!b && !bd) return; if (b && b.disabled) return;
    e.preventDefault(); press = { id: e.pointerId, b: b || null, x: e.clientX, y: e.clientY }; b && b.classList.add('tdov'); };
  const onUp = e => { if (!press || e.pointerId !== press.id) return; const p = press; press = null; GU = performance.now() + 600; p.b && p.b.classList.remove('tdov'); if (e.type === 'pointercancel') return; if (Math.hypot(e.clientX - p.x, e.clientY - p.y) > 30) return;
    if (p.b && p.b.id === 'rhGo') { $('#rhOv').remove(); loop(); return; }
    if (!waiter) return;
    if (waiter.kind === 'roll') { if (p.b ? p.b.id === 'rhRoll' : true) { const w = waiter; waiter = null; w.res(); } return; }
    if (waiter.kind === 'pick' && !p.b) { const [sx, sy] = svgPt(p.x, p.y); let best = null, bd = 1e9; for (const c of cand) for (const q of c.pts) { const dd = Math.hypot(q[0] - sx, q[1] - sy); if (dd < bd) { bd = dd; best = c; } }
      if (best && bd < 150) { const w = waiter; waiter = null; w.res(best.m); } } };
  stage.addEventListener('pointerdown', onDown); window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onUp);
  const waitFor = kind => new Promise(res => { waiter = { kind, res }; });
  async function rollAnim(dark) { for (let i = 0; i < 6; i++) { $('#rhR').innerHTML = `<div class="rh-die">${dieSVG(1 + Math.floor(Math.random() * 6), dark)}</div>`; await sleep(55); } }
  async function doMove(pl, m) {
    const pts = []; if (m.from === -1) pts.push(ptOf(pl, m.k, 0)); else for (let p = m.from + 1; p <= m.to; p++) pts.push(ptOf(pl, m.k, p));
    TK.appendChild(tok[pl][m.k].e); await tween(pl, m.k, pts, 105);
    const vic = apply(g, pl, m); layout();
    if (vic.length) { ctx.status(`${who(pl)} sent ${vic.map(o => PASS || o.pl ? NM[o.pl] : 'you').join(' and ')} back to the yard!`); await sleep(500); }
    return vic;
  }
  const offTrack = pl => g.pos[pl].every(p => p === -1 || p === END);
  async function loop() {
    layout(); paintPlayers();
    while (alive && !done) {
      const pl = g.turn; paintPlayers(); let sixes = 0, tries = 0;
      while (alive && !done) {
        if (isH(pl)) { const yt = PASS ? NM[pl] + '’s turn' : 'Your turn'; ctx.status(offTrack(pl) ? yt + ': tap the die. You need a 6 to bring a piece out.' : yt + ': tap the die to roll'); paintDie('roll'); await waitFor('roll'); }
        else { ctx.status(NM[pl] + ' is rolling…'); paintDie('wait'); await sleep(380); }
        if (!alive) return; await rollAnim(!isH(pl)); const d = rnd(); paintDie('wait', d);
        const L = legal(g, pl, d);
        if (!L.length) { if (offTrack(pl) && ++tries < 3) { ctx.status(`${whoRolled(pl)} a ${d}. Needs a 6 to come out: roll again (${3 - tries} left)`); await sleep(isH(pl) ? 650 : 520); continue; }
          ctx.status(`${whoRolled(pl)} a ${d}: no move.`); await sleep(isH(pl) ? 800 : 600); break; }
        let m;
        if (isH(pl)) { const uniq = new Set(L.map(x => x.from + '>' + x.to)); if (uniq.size === 1) { ctx.status(`${whoRolled(pl)} a ${d}.`); await sleep(350); m = L[0]; }
          else { ctx.status(`${whoRolled(pl)} a ${d}: tap the piece to move`); showChoices(L, pl); m = await waitFor('pick'); clearChoices(); if (!alive) return; } }
        else { m = bestMove(g, pl, d, LV); ctx.status(`${NM[pl]} rolled a ${d}.`); await sleep(260); }
        await doMove(pl, m); paintPlayers();
        if (g.winner >= 0) { done = true; paintPlayers(); await sleep(400);
          if (PASS && isH(g.winner)) { ctx.status(NM[g.winner] + ' got every piece home first!'); ctx.win({ title: NM[g.winner] + ' wins!', text: `${NM[g.winner]} got all ${PC} pieces home first. ${HU} players · just for fun.` }); }
          else if (g.winner === 0) { ctx.status('All your pieces are home!'); ctx.win({ text: `All ${PC} of your pieces made it home first.`, score: PC }); }
          else { ctx.status(NM[g.winner] + ' got every piece home first.'); ctx.lose({ title: NM[g.winner] + ' wins', text: `${NM[g.winner]} got all ${PC} pieces home first. You had ${g.pos[0].filter(p => p === END).length} home. Tap New game to try again.` }); }
          return; }
        if (d === 6 && sixes < 2) { sixes++; tries = 0; ctx.status(`${whoRolled(pl)} a 6: roll again!`); await sleep(isH(pl) ? 500 : 420); continue; }
        break;
      }
      await sleep(280); g.turn = (pl + 1) % NP;
    }
  }
  layout(); paintPlayers(); paintDie('wait'); ctx.status('Tap Start to play');
  if (PASS) import('../names.js' + new URL(import.meta.url).search).then(m => { if (!alive) return; const SEAT = [['Teal pieces', '#017785', '#fff'], ['Black pieces', '#0d1517', '#fff'], ['White pieces', '#ffffff', '#0d1517'], ['Grey pieces', '#8a9a9c', '#0d1517']];
    NMC = m.players(stage, { game: 'racehome', variant: V.id, seats: SEAT.slice(0, HU).map((s, i) => ({ name: 'Player ' + (i + 1), label: s[0], color: s[1], ink: s[2] })),
      onNames: n => { n.forEach((x, i) => { NM[i] = x; }); stage.querySelectorAll('.rh-yn').forEach(t => { t.textContent = NM[+t.dataset.pl]; }); paintPlayers(); } }); });
  stage._rh = { g, pass: PASS, names: NM, get turn() { return g.turn; }, legal: (pl, d) => legal(g, pl, d), bestMove: (pl, d) => bestMove(g, pl, d, 'medium'), get done() { return done; }, get waiting() { return waiter && waiter.kind; }, get cand() { return cand.map(c => c.m); },
    speed(x) { SP = x; }, rig(f) { rig = f; },
    screen(pl, k, p) { const [x, y] = p == null ? spotOf(pl, k) : ptOf(pl, k, p); const r = SV.getBoundingClientRect(); return [r.left + x / 1500 * r.width, r.top + y / 1500 * r.height]; } };
  return { destroy() { alive = false; if (NMC) NMC.destroy(); document.removeEventListener('click', ghost, true); timers.forEach(clearTimeout); timers.clear(); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onUp); } };
}

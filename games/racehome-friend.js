// Race Home on 2-4 devices (twodev2-board3-20261109, Tab for Ushey): one phone or iPad hosts, the others join with the code.
// The server (rooms-racehome.mjs) rolls the die and checks every move; this file draws the same board as racehome.js and replays
// each roll and move as it happens. Loaded by racehome.js for the variant { friend: true }; E = racehome.js's own helpers.
const KIT = import('./b3kit.js' + new URL(import.meta.url).search);
export function mountFriend(stage, ctx, E) {
  let inner = null, dead = false;
  KIT.then(K => { if (dead) return; inner = K.shell(stage, ctx, { game: 'racehome', gameName: 'Race Home', sizes: [2, 3, 4], make: (el, c, cl) => game(el, c, cl, E, K) }); });
  return { destroy() { dead = true; inner && inner.destroy(); } };
}
const N = 52, END = 56;
const TRACK = [[1, 6], [2, 6], [3, 6], [4, 6], [5, 6], [6, 5], [6, 4], [6, 3], [6, 2], [6, 1], [6, 0], [7, 0], [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5],
  [9, 6], [10, 6], [11, 6], [12, 6], [13, 6], [14, 6], [14, 7], [14, 8], [13, 8], [12, 8], [11, 8], [10, 8], [9, 8], [8, 9], [8, 10], [8, 11], [8, 12], [8, 13], [8, 14],
  [7, 14], [6, 14], [6, 13], [6, 12], [6, 11], [6, 10], [6, 9], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8], [0, 7], [0, 6]];
const START = [0, 13, 26, 39];
const LANE = [[[1, 7], [2, 7], [3, 7], [4, 7], [5, 7]], [[7, 1], [7, 2], [7, 3], [7, 4], [7, 5]], [[13, 7], [12, 7], [11, 7], [10, 7], [9, 7]], [[7, 13], [7, 12], [7, 11], [7, 10], [7, 9]]];
const YARD = [[0, 0], [9, 0], [9, 9], [0, 9]];
const GOAL = [[650, 750], [750, 650], [850, 750], [750, 850]];
const SAFE = new Set([0, 8, 13, 21, 26, 34, 39, 47]);
const FILL = ['#017785', '#0d1517', '#ffffff', '#8a9a9c'], TINT = ['#b3dde2', '#3a4648', '#ffffff', '#c9d2d3'];
const PIPS = { 1: [[50, 50]], 2: [[28, 28], [72, 72]], 3: [[28, 28], [50, 50], [72, 72]], 4: [[28, 28], [72, 28], [28, 72], [72, 72]], 5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]], 6: [[28, 26], [72, 26], [28, 50], [72, 50], [28, 74], [72, 74]] };
const dieSVG = (n, dark) => `<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="4" y="4" width="92" height="92" rx="20" fill="${dark ? '#0d1517' : '#fff'}" stroke="${dark ? '#0d1517' : '#014b54'}" stroke-width="4"/>${(PIPS[n] || []).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${dark ? '#fff' : '#017785'}"/>`).join('')}</svg>`;
const trackIdx = (seat, p) => (START[seat] + p) % N;
function game(stage, ctx, client, E, K) {
  const { esc } = K, Q = K.eventQueue(), C = 100;
  let room = null, v = null, me = 0, NP = 2, PC = 4, seats = [3, 1], dp = null, busy = false, built = false, gid = null, dieV = 6, dieDark = false, cand = [], dead = false;
  const sleep = ms => K.wait(ms);
  const nmr = () => K.namer(room, v);
  const plOfSeat = s => seats.indexOf(s);
  const yardSlot = (s, k) => { const [ox, oy] = YARD[s]; return [ox * C + 200 + (k % 2) * 200, oy * C + 200 + Math.floor(k / 2) * 200]; };
  const ptOf = (pl, k, p) => { const s = seats[pl]; if (p === -1) return yardSlot(s, k); if (p === END) return GOAL[s]; if (p > 50) { const [x, y] = LANE[s][p - 51]; return [x * C + 50, y * C + 50]; } const [x, y] = TRACK[trackIdx(s, p)]; return [x * C + 50, y * C + 50]; };
  function art() {   // the same board as racehome.js, yards named after the players
    const cell = (x, y, f, st = '#b3dde2') => `<rect x="${x * C + 2}" y="${y * C + 2}" width="${C - 4}" height="${C - 4}" rx="12" fill="${f}" stroke="${st}" stroke-width="3"/>`;
    let a = `<rect width="1500" height="1500" fill="#eef7f8"/>`;
    TRACK.forEach(([x, y], i) => { const sp = START.indexOf(i), pl = sp >= 0 ? plOfSeat(sp) : -1; a += cell(x, y, pl >= 0 ? TINT[pl] : '#fff', pl >= 0 ? (pl === 2 ? '#0d1517' : FILL[pl]) : '#b3dde2');
      if (SAFE.has(i)) { const cx = x * C + 50, cy = y * C + 50; a += sp >= 0 ? `<path d="M${cx - 18} ${cy}h30m-12-12 12 12-12 12" stroke="${pl === 1 ? '#fff' : '#0d1517'}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="rotate(${[0, 90, 180, 270][sp]} ${cx} ${cy})" opacity="${pl >= 0 ? .85 : .3}"/>` :
        `<g transform="translate(${cx} ${cy})" opacity=".55"><path d="M-26 6a26 22 0 0 1 52 0z" fill="#017785"/><path d="M0 6v26" stroke="#0d1517" stroke-width="5" stroke-linecap="round"/><path d="M-13 6a13 20 0 0 1 26 0" fill="#fff" opacity=".6"/></g>`; } });
    for (let s = 0; s < 4; s++) { const pl = plOfSeat(s); LANE[s].forEach(([x, y]) => { a += cell(x, y, pl >= 0 ? TINT[pl] : '#fff', pl >= 0 ? (pl === 2 ? '#0d1517' : FILL[pl]) : '#b3dde2'); });
      const [ox, oy] = YARD[s]; const f = pl >= 0 ? FILL[pl] : '#d9eef0';
      a += `<rect x="${ox * C + 6}" y="${oy * C + 6}" width="${6 * C - 12}" height="${6 * C - 12}" rx="34" fill="${f}" stroke="${pl === 2 ? '#0d1517' : '#014b54'}" stroke-width="${pl === 2 ? 6 : 4}" opacity="${pl >= 0 ? 1 : .55}"/>`;
      a += `<rect x="${ox * C + 90}" y="${oy * C + 90}" width="${4.2 * C}" height="${4.2 * C}" rx="30" fill="${pl === 2 ? '#eef7f8' : '#fff'}" stroke="${pl === 2 ? '#0d1517' : 'none'}" stroke-width="3" opacity="${pl >= 0 ? .95 : .5}"/>`;
      for (let k = 0; k < 4; k++) { const [sx, sy] = yardSlot(s, k); a += `<circle cx="${sx}" cy="${sy}" r="40" fill="none" stroke="${pl >= 0 ? (pl === 2 ? '#0d1517' : FILL[pl]) : '#b3dde2'}" stroke-width="5" stroke-dasharray="${k < PC ? 'none' : '6 8'}" opacity="${k < PC ? .5 : .2}"/>`; }
      if (pl >= 0) { const lx = ox * C + 300, ly = oy * C + (oy ? 548 : 74); a += `<text x="${lx}" y="${ly}" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="44" fill="${pl === 2 || pl === 3 ? '#0d1517' : '#fff'}" class="rh-yn" data-pl="${pl}"></text>`; } }
    const tri = (s, f) => { const P = [[[600, 600], [600, 900]], [[600, 600], [900, 600]], [[900, 600], [900, 900]], [[600, 900], [900, 900]]][s]; return `<path d="M${P[0][0]} ${P[0][1]}L${P[1][0]} ${P[1][1]}L750 750z" fill="${f}" stroke="#014b54" stroke-width="4" stroke-linejoin="round"/>`; };
    for (let s = 0; s < 4; s++) { const pl = plOfSeat(s); a += tri(s, pl >= 0 ? TINT[pl] : '#fff'); }
    a += `<circle cx="750" cy="750" r="52" fill="#fff" stroke="#014b54" stroke-width="5"/><path d="M722 760l28-26 28 26v22h-56z" fill="#017785"/><rect x="742" y="764" width="16" height="18" fill="#fff"/>`;
    return a;
  }
  let SV, TK, HL, tok = [];
  function build() {
    stage.innerHTML = `<style>
    .rh-wrap{display:flex;flex-direction:column;align-items:center;gap:12px;touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
    .rh-bd{position:relative;width:min(100%,900px,max(280px,calc(100vh - 400px)));aspect-ratio:1;border-radius:18px;overflow:hidden;box-shadow:0 0 0 4px #014b54,var(--sh)}
    .rh-bd svg{display:block;width:100%;height:100%}
    .rh-bar{width:min(100%,900px);display:flex;gap:12px;align-items:center;justify-content:center}
    .rh-pl{flex:1;display:grid;grid-template-columns:repeat(${NP === 4 ? 2 : NP},1fr);gap:8px;min-width:0}
    .rh-p{display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:14px;background:#fff;border:2px solid #d9eef0;font:700 15px Manrope,system-ui,sans-serif;color:#0d1517;min-height:56px;box-sizing:border-box;min-width:0}
    .rh-p svg{width:32px;height:32px;flex:none}.rh-p span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rh-p b{font-weight:800;color:#014b54;margin-left:auto;font-size:16px;white-space:nowrap}.rh-p.on{border-color:#017785;box-shadow:0 0 0 2px #017785}
    .rh-die{width:96px;height:96px;min-width:96px;border:0;padding:0;border-radius:22px;background:transparent;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;position:relative;flex:none}
    .rh-die svg{width:100%;height:100%;pointer-events:none;display:block}.rh-die:disabled{opacity:.5;cursor:default}.rh-die.go{animation:rhP 1s ease-in-out infinite}
    @keyframes rhP{0%,100%{filter:drop-shadow(0 0 0 rgba(1,119,133,0))}50%{filter:drop-shadow(0 0 10px rgba(1,119,133,.9))}}
    .rh-ring{animation:rhR 1s ease-in-out infinite}@keyframes rhR{0%,100%{opacity:1}50%{opacity:.35}}
    @media (max-width:640px){.rh-pl{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.rh-p{padding:4px 6px;gap:4px;min-height:44px;font-size:13px}.rh-p svg{width:22px;height:22px}.rh-p b{font-size:13px}.rh-die{width:72px;height:72px;min-width:72px}}
    </style><div id="rfE"></div>
    <div class="rh-wrap"><div class="rh-bd" id="rhB"><svg viewBox="0 0 1500 1500" id="rhS">${art()}<g id="rhH"></g><g id="rhT"></g></svg></div>
     <div class="rh-bar"><div class="rh-pl" id="rhP"></div><div id="rhR"></div></div></div>${K.footHTML('rf')}`;
    const $ = s => stage.querySelector(s); SV = $('#rhS'); TK = $('#rhT'); HL = $('#rhH'); tok = [];
    for (let pl = NP - 1; pl >= 0; pl--) { tok[pl] = []; for (let k = 0; k < PC; k++) { const e = document.createElementNS('http://www.w3.org/2000/svg', 'g'); e.innerHTML = E.tokenSVG(pl, 33); TK.appendChild(e); tok[pl][k] = { e, x: 0, y: 0, sc: 1 }; } }
    K.leaveButton($('#rfL'), client);
    SV.addEventListener('click', onBoard); $('#rhR').addEventListener('click', e => { if (e.target.closest('#rhRoll')) onRoll(); });
    built = true;
  }
  const $ = s => stage.querySelector(s);
  const place = (pl, k, x, y, sc = 1) => { const t = tok[pl][k]; t.x = x; t.y = y; t.sc = sc; t.e.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${sc.toFixed(3)})`); };
  const spotOf = (pl, k) => { const p = dp[pl][k]; const [x, y] = ptOf(pl, k, p); if (p === -1) return [x, y, 1];
    const group = []; for (let o = 0; o < NP; o++) dp[o].forEach((q, j) => { if (q === -1) return; const [a, b] = ptOf(o, j, q); if (Math.abs(a - x) < 1 && Math.abs(b - y) < 1) group.push(o * 10 + j); });
    if (group.length <= 1) return [x, y, 1]; const i = group.indexOf(pl * 10 + k), off = [[-20, -20], [20, -20], [-20, 20], [20, 20]][i % 4]; return [x + off[0], y + off[1], .66]; };
  const layout = () => { for (let pl = 0; pl < NP; pl++) for (let k = 0; k < PC; k++) { const [x, y, sc] = spotOf(pl, k); place(pl, k, x, y, sc); } };
  const tween = (pl, k, pts, ms) => new Promise(res => { let i = 0; const step = () => { if (dead || i >= pts.length) return res(); const [tx, ty] = pts[i++], t = tok[pl][k], fx = t.x, fy = t.y, fs = t.sc, t0 = performance.now(), dur = Math.max(1, ms);
    const fr = now => { if (dead) return res(); const u = Math.min(1, (now - t0) / dur), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; place(pl, k, fx + (tx - fx) * e, fy + (ty - fy) * e - Math.sin(u * Math.PI) * 16, fs + (1 - fs) * e); u < 1 ? requestAnimationFrame(fr) : step(); }; requestAnimationFrame(fr); }; step(); });
  const icon = pl => `<svg viewBox="-36 -36 72 72">${E.tokenSVG(pl, 25)}</svg>`;
  const short = s => s.length > 8 ? s.slice(0, 7) + '…' : s;
  function paintPlayers() { const n = nmr(), over = room.status === 'over', small = innerWidth <= 640;
    $('#rhP').innerHTML = dp.map((ps, pl) => `<div class="rh-p${pl === v.turn && !over ? ' on' : ''}">${icon(pl)}<span>${esc(small ? short(n.nm(pl)) : n.nm(pl))}${n.off(pl) ? '<span class="fk-off" title="not connected"></span>' : ''}</span><b>${ps.filter(p => p === END).length}/${PC}${small ? '' : ' home'}</b></div>`).join('');
    stage.querySelectorAll('.rh-yn').forEach(t => { t.textContent = short(n.nm(+t.dataset.pl)); }); }
  function paintDie(mode) { $('#rhR').innerHTML = `<button class="rh-die${mode === 'roll' ? ' go' : ''}" id="rhRoll" ${mode === 'roll' ? '' : 'disabled'} aria-label="Roll the die">${dieSVG(dieV || 6, dieDark)}</button>`; }
  function showChoices(moves, pl) { cand = moves.map(m => ({ m, pts: [spotOf(pl, m.k).slice(0, 2), ptOf(pl, m.k, m.to)] }));
    HL.innerHTML = cand.map(c => `<circle class="rh-ring" cx="${c.pts[0][0]}" cy="${c.pts[0][1]}" r="47" fill="none" stroke="${pl === 1 ? '#0d1517' : '#017785'}" stroke-width="9"/><circle cx="${c.pts[1][0]}" cy="${c.pts[1][1]}" r="16" fill="${pl === 1 ? '#0d1517' : '#017785'}" opacity=".8"/>`).join(''); }
  const clearChoices = () => { cand = []; HL.innerHTML = ''; };
  const offTrack = pl => dp[pl].every(p => p === -1 || p === END);
  // the controls once every replayed move has been shown
  function settle() {
    if (dead || !v) return; dp = v.pos.map(a => a.slice()); layout(); paintPlayers(); clearChoices(); K.footText($('#rfC'), room);
    if (room.status === 'over') { paintDie('wait'); endPanel(); return; }
    $('#rfE').innerHTML = ''; $('#rfL').style.display = '';
    const n = nmr(), mine = v.turn === me;
    dieDark = !mine;
    if (mine && v.phase === 'roll') { paintDie(busy ? 'wait' : 'roll'); ctx.status(v.tries ? `Roll again: you need a 6 to bring a piece out (${3 - v.tries} left)` : offTrack(me) ? 'Your turn: tap the die. You need a 6 to bring a piece out.' : 'Your turn: tap the die to roll'); }
    else if (mine && v.phase === 'pick') { paintDie('wait'); showChoices(v.moves, me); ctx.status(`You rolled a ${v.die}: tap the piece to move`); }
    else { paintDie('wait'); ctx.status(`${n.plain(v.turn)}’s turn${n.off(v.turn) ? ' (reconnecting…)' : ''}`); }
  }
  async function rollAnim(dark) { for (let i = 0; i < 6; i++) { $('#rhR').innerHTML = `<div class="rh-die">${dieSVG(1 + Math.floor(Math.random() * 6), dark)}</div>`; await sleep(55); } }
  async function show(e) {   // replay one server event
    const n = nmr(), who = n.nm(e.p), mine = e.p === me;
    if (e.k === 'turn') { clearChoices(); if (!mine) { dieDark = true; } return; }
    if (e.k === 'roll') { dieDark = !mine; await rollAnim(dieDark); dieV = e.d; paintDie('wait');
      if (e.out === 'retry') { ctx.status(`${who} rolled a ${e.d}. Needs a 6 to come out${mine ? ': roll again' : ''} (${e.left} left)`); await sleep(mine ? 450 : 650); }
      else if (e.out === 'none') { ctx.status(`${who} rolled a ${e.d}: no move.`); await sleep(800); }
      else if (e.out === 'move') { ctx.status(`${who} rolled a ${e.d}.`); await sleep(mine ? 250 : 420); }
      else { ctx.status(`${who} rolled a ${e.d}${mine ? ': tap the piece to move' : ''}.`); await sleep(200); }
      return; }
    if (e.k === 'move') { clearChoices(); const pl = e.p, m = e.m, pts = []; if (m.from === -1) pts.push(ptOf(pl, m.k, 0)); else for (let p = m.from + 1; p <= m.to; p++) pts.push(ptOf(pl, m.k, p));
      TK.appendChild(tok[pl][m.k].e); await tween(pl, m.k, pts, 105);
      dp[pl][m.k] = m.to; (e.vic || []).forEach(o => { dp[o.pl][o.k] = -1; }); layout(); paintPlayers();
      if (e.vic && e.vic.length) { ctx.status(`${who} sent ${e.vic.map(o => o.pl === me ? 'you' : n.plain(o.pl)).join(' and ')} back to the yard!`); await sleep(700); }
      return; }
    if (e.k === 'again') { ctx.status(`${who} rolled a 6: ${mine ? 'roll' : 'rolls'} again!`); await sleep(500); return; }
    if (e.k === 'left') { ctx.status(`${n.plain(e.p)} left. Relaxtay plays their pieces now.`); paintPlayers(); await sleep(900); return; }
  }
  function endPanel() {
    const res = room.result || {}, n = nmr(), w = res.winners && res.winners[0];
    if (res.why === 'left') { K.endCard($('#rfE'), room, client, 'Game over', `${K.leaverName(room)} left the game.`); ctx.status('Game over. Just for fun, no points.'); }
    else { const iw = w === me; K.endCard($('#rfE'), room, client, iw ? 'You win!' : `${n.plain(w)} wins!`, iw ? `All ${PC} of your pieces made it home first.` : `${n.plain(w)} got all ${PC} pieces home first. You had ${dp[me].filter(p => p === END).length} home.`);
      ctx.status((iw ? 'You win! ' : `${n.plain(w)} wins. `) + 'Just for fun, no points.'); }
    $('#rfL').style.display = 'none'; window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  async function send(a) { if (busy) return; busy = true; const r = await client.act(a); busy = false; if (!r.ok && r.msg) ctx.status(r.msg); if (Q.idle()) settle(); return r; }
  function onRoll() { if (!v || room.status !== 'playing' || busy || !Q.idle() || v.turn !== me || v.phase !== 'roll') return; paintDie('wait'); send({ type: 'roll' }); }
  function onBoard(e) {
    if (!v || room.status !== 'playing' || busy || !Q.idle() || v.turn !== me || v.phase !== 'pick' || !cand.length) return;
    const r = SV.getBoundingClientRect(), sx = (e.clientX - r.left) / r.width * 1500, sy = (e.clientY - r.top) / r.height * 1500;
    let best = null, bd = 1e9; for (const c of cand) for (const q of c.pts) { const dd = Math.hypot(q[0] - sx, q[1] - sy); if (dd < bd) { bd = dd; best = c; } }
    if (best && bd < 150) { clearChoices(); send({ type: 'move', k: best.m.k }); }
  }
  function update(r) {
    room = r; if (!r.view) return; const nv = r.view; v = nv; me = v.me;
    if (!built || v.np !== NP || v.pieces !== PC || (v.gid && v.gid !== gid && v.evn < 3)) { NP = v.np; PC = v.pieces; seats = v.seats; dp = v.pos.map(a => a.slice()); build(); }
    const st = Q.feed(v, v.gid); gid = v.gid;
    if (st === 'fresh') { dp = v.pos.map(a => a.slice()); dieV = v.die || 6; settle(); return; }
    if (Q.idle() && st === 'same') { settle(); return; }
    Q.run(show, settle);
  }
  return { update, destroy() { dead = true; Q.stop(); }, room: () => room, view: () => v, idle: () => Q.idle() && !busy, cand: () => cand.map(c => c.m),
    screen(pl, k, p) { const [x, y] = p == null ? spotOf(pl, k) : ptOf(pl, k, p); const r = SV.getBoundingClientRect(); return [r.left + x / 1500 * r.width, r.top + y / 1500 * r.height]; } };
}

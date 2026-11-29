// Slides & Ladders on 2-4 devices (twodev2-board3-20261109, Tab for Ushey): one phone or iPad hosts, the others join with the code.
// The server (rooms-slides.mjs) rolls the die and moves every piece; this file draws the same waterpark board as slides.js and
// replays each roll, ladder and waterslide. Loaded by slides.js for the variant { friend: true }; E = slides.js's own helpers.
const KIT = import('./b3kit.js' + new URL(import.meta.url).search);
export function mountFriend(stage, ctx, E) {
  let inner = null, dead = false;
  KIT.then(K => { if (dead) return; inner = K.shell(stage, ctx, { game: 'slides', gameName: 'Slides & Ladders', sizes: [2, 3, 4], make: (el, c, cl) => game(el, c, cl, E, K) }); });
  return { destroy() { dead = true; inner && inner.destroy(); } };
}
const PIPS = { 1: [[50, 50]], 2: [[28, 28], [72, 72]], 3: [[28, 28], [50, 50], [72, 72]], 4: [[28, 28], [72, 28], [28, 72], [72, 72]], 5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]], 6: [[28, 26], [72, 26], [28, 50], [72, 50], [28, 74], [72, 74]] };
const dieSVG = (n, dark) => `<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="4" y="4" width="92" height="92" rx="20" fill="${dark ? '#0d1517' : '#fff'}" stroke="${dark ? '#0d1517' : '#014b54'}" stroke-width="4"/>${(PIPS[n] || []).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${dark ? '#fff' : '#017785'}"/>`).join('')}</svg>`;
function game(stage, ctx, client, E, K) {
  const { esc } = K, Q = K.eventQueue(), CW = 100;
  let room = null, v = null, me = 0, NP = 2, B = null, L = 100, dp = null, busy = false, built = '', dieV = 6, dieDark = false, dead = false, SL = {}, toks = [];
  const sleep = ms => K.wait(ms), nmr = () => K.namer(room, v), $ = s => stage.querySelector(s);
  const center = s => { s = Math.max(1, Math.min(L, s)); const i = s - 1, r = Math.floor(i / B.cols), c = r % 2 === 0 ? i % B.cols : B.cols - 1 - i % B.cols; return [c * CW + CW / 2, (B.rows - 1 - r) * CW + CW / 2]; };
  const slidePath = (a, b) => { const [x1, y1] = center(+a), [x2, y2] = center(b); const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), px = -dy / len, py = dx / len, k = Math.min(70, len * .22);
    return { d: `M${x1} ${y1}C${(x1 + dx * .33 + px * k).toFixed(1)} ${(y1 + dy * .33 + py * k).toFixed(1)} ${(x1 + dx * .66 - px * k).toFixed(1)} ${(y1 + dy * .66 - py * k).toFixed(1)} ${x2} ${y2}`, x1, y1, x2, y2, px, py, k, dx, dy }; };
  const bez = (p, t) => { const c1x = p.x1 + p.dx * .33 + p.px * p.k, c1y = p.y1 + p.dy * .33 + p.py * p.k, c2x = p.x1 + p.dx * .66 - p.px * p.k, c2y = p.y1 + p.dy * .66 - p.py * p.k, u = 1 - t;
    return [u * u * u * p.x1 + 3 * u * u * t * c1x + 3 * u * t * t * c2x + t * t * t * p.x2, u * u * u * p.y1 + 3 * u * u * t * c1y + 3 * u * t * t * c2y + t * t * t * p.y2]; };
  function build() {   // the same board art as slides.js
    B = E.BOARDS[v.board]; L = B.cols * B.rows; NP = v.np; SL = {};
    const W = B.cols * CW, H = B.rows * CW; let cells = '', ladders = '', slides = '';
    for (let s = 1; s <= L; s++) { const [x, y] = center(s); const i = s - 1, r = Math.floor(i / B.cols), c = r % 2 === 0 ? i % B.cols : B.cols - 1 - i % B.cols; const top = s === L, alt = (r + c) % 2 === 0;
      cells += `<rect x="${x - 50}" y="${y - 50}" width="100" height="100" fill="${top ? '#017785' : alt ? '#eef7f8' : '#d9eef0'}"/><text x="${x - 42}" y="${y - 28}" font-size="22" font-weight="800" fill="${top ? '#fff' : '#5d7376'}" font-family="Manrope,sans-serif">${s}</text>`;
      if (top) cells += `<g transform="translate(${x + 6} ${y + 10})"><path d="M-14 26V-26" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M-12 -26h30l-8 10 8 10h-30z" fill="#fff"/></g>`;
      if (s === 1) cells += `<text x="${x}" y="${y + 36}" text-anchor="middle" font-size="17" font-weight="800" fill="#014b54" font-family="Manrope,sans-serif">START</text>`; }
    for (const [a, b] of Object.entries(B.ladders)) { const [x1, y1] = center(+a), [x2, y2] = center(b); const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len, px = -uy * 17, py = ux * 17;
      const sx = x1 + ux * 14, sy = y1 + uy * 14, ex = x2 - ux * 14, ey = y2 - uy * 14; let rungs = '';
      for (let t = 22; t < len - 34; t += 30) { const cx = sx + ux * t, cy = sy + uy * t; rungs += `M${(cx + px).toFixed(1)} ${(cy + py).toFixed(1)}L${(cx - px).toFixed(1)} ${(cy - py).toFixed(1)}`; }
      ladders += `<g class="sl-lad"><path d="${rungs}" stroke="#8a9a9c" stroke-width="7" stroke-linecap="round"/><path d="M${sx + px} ${sy + py}L${ex + px} ${ey + py}M${sx - px} ${sy - py}L${ex - px} ${ey - py}" stroke="#0d1517" stroke-width="7" stroke-linecap="round"/></g>`; }
    for (const [a, b] of Object.entries(B.slides)) { const p = slidePath(a, b); SL[a] = p;
      slides += `<g class="sl-sld"><ellipse cx="${p.x2}" cy="${p.y2 + 12}" rx="40" ry="17" fill="#b3dde2" stroke="#017785" stroke-width="4"/><path d="M${p.x2 - 24} ${p.y2 + 12}q8-7 16 0t16 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>` +
        `<path d="${p.d}" stroke="#014b54" stroke-width="36" fill="none" stroke-linecap="round" opacity=".9"/><path d="${p.d}" stroke="#017785" stroke-width="26" fill="none" stroke-linecap="round"/>` +
        `<path d="${p.d}" stroke="#fff" stroke-width="5" fill="none" stroke-dasharray="16 14" stroke-linecap="round" opacity=".9"/><circle cx="${p.x1}" cy="${p.y1}" r="21" fill="#014b54" stroke="#fff" stroke-width="4"/><path d="M${p.x1 - 9} ${p.y1 + 2}q4.5-6 9 0t9 0" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>`; }
    stage.innerHTML = `<style>
    .sl-wrap{display:flex;flex-direction:column;align-items:center;gap:12px;touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
    .sl-bd{position:relative;width:min(100%,900px,max(280px,calc(100vh - 420px)));aspect-ratio:${B.cols}/${B.rows};border-radius:16px;overflow:hidden;box-shadow:0 0 0 4px #014b54,var(--sh);background:#eef7f8}
    .sl-bd svg{display:block;width:100%;height:100%}
    .sl-bar{width:min(100%,900px);display:flex;gap:12px;align-items:center;justify-content:center}
    .sl-pl{flex:1;display:grid;grid-template-columns:repeat(${NP === 4 ? 2 : NP},minmax(0,1fr));gap:8px;min-width:0}
    .sl-p{display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:14px;background:#fff;border:2px solid #d9eef0;font:700 15px Manrope,system-ui,sans-serif;color:#0d1517;min-height:56px;box-sizing:border-box;min-width:0}
    .sl-p svg{width:32px;height:32px;flex:none}.sl-p span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sl-p b{font-weight:800;color:#014b54;margin-left:auto;font-size:18px}.sl-p.on{border-color:#017785;box-shadow:0 0 0 2px #017785}
    .sl-die{width:96px;height:96px;min-width:96px;border:0;padding:0;border-radius:22px;background:transparent;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;position:relative}
    .sl-die svg{width:100%;height:100%;pointer-events:none;display:block}.sl-die:disabled{opacity:.45;cursor:default}.sl-die.go{animation:slP 1s ease-in-out infinite}
    @keyframes slP{0%,100%{filter:drop-shadow(0 0 0 rgba(1,119,133,0))}50%{filter:drop-shadow(0 0 10px rgba(1,119,133,.9))}}
    @media (max-width:640px){.sl-pl{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.sl-p{padding:4px 6px;gap:4px;min-height:44px;font-size:13px}.sl-p svg{width:24px;height:24px}.sl-p b{font-size:16px}.sl-die{width:72px;height:72px;min-width:72px}}
    </style><div id="sfE2"></div>
    <div class="sl-wrap"><div class="sl-bd" id="slB"><svg viewBox="0 0 ${W} ${H}" id="slS">${cells}${ladders}${slides}<g id="slT"></g></svg></div>
      <div class="sl-bar"><div class="sl-pl" id="slP"></div><div id="slR"></div></div></div>${K.footHTML('sf2')}`;
    const T = $('#slT'); toks = [];
    for (let i = NP - 1; i >= 0; i--) { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = E.tokenSVG(i); T.appendChild(g); toks[i] = { g, x: 0, y: 0, sc: 1 }; }
    K.leaveButton($('#sf2L'), client);
    $('#slR').addEventListener('click', e => { if (e.target.closest('#slRoll')) onRoll(); });
    $('#slB').addEventListener('click', () => onRoll());
    built = v.board + NP;
  }
  const spot = (i, s) => { const [x, y] = center(s || 1); const here = []; for (let k = 0; k < NP; k++) if ((dp[k] || 0) === (s || 0)) here.push(k); if (!here.includes(i)) here.push(i);
    if (here.length === 1) return [x, y + 6, 1]; const k = here.indexOf(i), off = [[-22, -12], [22, -12], [-22, 26], [22, 26]][k] || [0, 0]; return [x + off[0], y + 8 + off[1], .72]; };
  const place = (i, x, y, sc) => { const t = toks[i]; t.x = x; t.y = y; t.sc = sc; t.g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${sc})`); };
  const layout = () => { for (let i = 0; i < NP; i++) { const [x, y, sc] = spot(i, dp[i]); place(i, x, y, sc); } };
  const tween = (i, pts, ms) => new Promise(res => { let k = 0; const step = () => { if (dead || k >= pts.length) return res(); const [tx, ty, tsc] = pts[k++], t = toks[i], fx = t.x, fy = t.y, fs = t.sc || 1, t0 = performance.now(), dur = Math.max(1, ms);
      const fr = now => { if (dead) return res(); const u = Math.min(1, (now - t0) / dur), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; place(i, fx + (tx - fx) * e, fy + (ty - fy) * e - Math.sin(u * Math.PI) * (pts.length > 1 ? 14 : 0), fs + ((tsc || 1) - fs) * e); u < 1 ? requestAnimationFrame(fr) : step(); }; requestAnimationFrame(fr); }; step(); });
  const tokIcon = i => `<svg viewBox="-34 -34 68 68">${E.tokenSVG(i, 24)}</svg>`;
  function paintPlayers() { const n = nmr(), over = room.status === 'over';
    $('#slP').innerHTML = dp.map((p, i) => `<div class="sl-p${i === v.turn && !over ? ' on' : ''}">${tokIcon(i)}<span>${esc(n.nm(i))}${n.off(i) ? '<span class="fk-off" title="not connected"></span>' : ''}</span><b>${p || '–'}</b></div>`).join(''); }
  function paintDie(mode) { $('#slR').innerHTML = `<button class="sl-die${mode === 'roll' ? ' go' : ''}" id="slRoll" ${mode === 'roll' ? '' : 'disabled'} aria-label="Roll the die">${dieSVG(dieV || 6, dieDark)}</button>`; }
  async function rollAnim(dark) { for (let k = 0; k < 6; k++) { $('#slR').innerHTML = `<div class="sl-die">${dieSVG(1 + Math.floor(Math.random() * 6), dark)}</div>`; await sleep(60); } }
  function settle() {
    if (dead || !v) return; dp = v.pos.slice(); layout(); paintPlayers(); K.footText($('#sf2C'), room);
    if (room.status === 'over') { paintDie('wait'); endPanel(); return; }
    $('#sfE2').innerHTML = ''; $('#sf2L').style.display = '';
    const n = nmr(), mine = v.turn === me; dieDark = !mine;
    if (mine) { paintDie(busy ? 'wait' : 'roll'); ctx.status('Your turn: tap the die (or the board) to roll'); }
    else { paintDie('wait'); ctx.status(`${n.plain(v.turn)}’s turn${n.off(v.turn) ? ' (reconnecting…)' : ''}`); }
  }
  async function walk(i, from, to) { svgT().appendChild(toks[i].g); const pts = []; for (let s = from + 1; s <= to; s++) { const [x, y] = center(Math.max(1, s)); pts.push([x, y + 6, 1]); } await tween(i, pts, 150); }
  const svgT = () => $('#slT');
  async function show(e) {
    const n = nmr(), mine = e.p === me, who = n.nm(e.p);
    if (e.k === 'roll') { dieDark = !mine; if (!mine) { ctx.status(`${n.plain(e.p)} is rolling…`); await sleep(300); } await rollAnim(dieDark); dieV = e.d; paintDie('wait');
      ctx.status(`${who} rolled a ${e.d}.`); await walk(e.p, e.from, e.to); dp[e.p] = e.to;
      if (e.end > e.to) { ctx.status(`${who} climbed a ladder: ${e.to} up to ${e.end}!`); await sleep(220); const [x, y] = center(e.end); await tween(e.p, [[x, y + 6, 1]], 700); }
      else if (e.end < e.to) { ctx.status(`Whee! ${mine ? 'You' : who} took a waterslide: ${e.to} down to ${e.end}.`); await sleep(220); const p = SL[e.to], pts = []; if (p) for (let k = 1; k <= 24; k++) { const [x, y] = bez(p, k / 24); pts.push([x, y + 6, 1]); } await tween(e.p, pts, 34); }
      dp[e.p] = e.end; const [x, y, sc] = spot(e.p, dp[e.p]); await tween(e.p, [[x, y, sc]], 120); layout(); paintPlayers(); await sleep(mine ? 250 : 450); return; }
    if (e.k === 'left') { ctx.status(`${n.plain(e.p)} left. Relaxtay rolls for them now.`); paintPlayers(); await sleep(900); }
  }
  function endPanel() {
    const res = room.result || {}, n = nmr(), w = res.winners && res.winners[0];
    if (res.why === 'left') { K.endCard($('#sfE2'), room, client, 'Game over', `${K.leaverName(room)} left the game.`); ctx.status('Game over. Just for fun, no points.'); }
    else { const iw = w === me; K.endCard($('#sfE2'), room, client, iw ? 'You win!' : `${n.plain(w)} wins!`, iw ? `You reached square ${L} first on the ${B.name} board in ${v.rolls[me]} rolls.` : `${n.plain(w)} reached square ${L} first. You got to ${dp[me] || 0}.`);
      ctx.status((iw ? 'You reached the top first! ' : `${n.plain(w)} reached the top first. `) + 'Just for fun, no points.'); }
    $('#sf2L').style.display = 'none'; window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  async function onRoll() { if (!v || room.status !== 'playing' || busy || !Q.idle() || v.turn !== me) return; paintDie('wait'); busy = true; const r = await client.act({ type: 'roll' }); busy = false; if (!r.ok && r.msg) ctx.status(r.msg); if (Q.idle()) settle(); }
  function update(r) {
    room = r; if (!r.view) return; v = r.view; me = v.me;
    if (built !== v.board + v.np) { dp = v.pos.slice(); build(); }
    const st = Q.feed(v, v.gid);
    if (st === 'fresh') { dp = v.pos.slice(); settle(); return; }
    if (Q.idle() && st === 'same') { settle(); return; }
    Q.run(show, settle);
  }
  return { update, destroy() { dead = true; Q.stop(); }, room: () => room, view: () => v, idle: () => Q.idle() && !busy };
}

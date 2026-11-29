// Star Hop on 2, 3, 4 or 6 devices (twodev2-board3-20261109, Tab for Ushey): one phone or iPad hosts, the others join with the code.
// The server (rooms-starhop.mjs) checks every step and hop chain; this file draws the same star as starhop.js, turned so your own
// point is at the bottom, and replays every move. Loaded by starhop.js for the variant { friend: true }; E = starhop.js helpers.
const KIT = import('./b3kit.js' + new URL(import.meta.url).search);
export function mountFriend(stage, ctx, E) {
  let inner = null, dead = false;
  KIT.then(K => { if (dead) return; inner = K.shell(stage, ctx, { game: 'starhop', gameName: 'Star Hop', sizes: [2, 3, 4, 6], make: (el, c, cl) => game(el, c, cl, E, K) }); });
  return { destroy() { dead = true; inner && inner.destroy(); } };
}
const PEG = [(r) => `<circle r="${r}" fill="#017785" stroke="#fff" stroke-width="${r * .22}"/><circle r="${r * .3}" fill="#fff"/>`,
  (r) => `<rect x="${-r * .92}" y="${-r * .92}" width="${r * 1.84}" height="${r * 1.84}" rx="${r * .32}" fill="#0d1517" stroke="#fff" stroke-width="${r * .2}"/>`,
  (r) => `<path d="M0 ${-r * 1.18}L${r * 1.18} 0 0 ${r * 1.18}-${r * 1.18} 0z" fill="#fff" stroke="#0d1517" stroke-width="${r * .2}" stroke-linejoin="round"/>`,
  (r) => `<path d="M0 ${-r * 1.15}L${r * 1.05} ${r * .8}H${-r * 1.05}z" fill="#8a9a9c" stroke="#fff" stroke-width="${r * .2}" stroke-linejoin="round"/>`,
  (r) => `<path d="M${r} 0L${r * .5} ${r * .87}H${-r * .5}L${-r} 0L${-r * .5} ${-r * .87}H${r * .5}z" fill="#014b54" stroke="#7fd0d8" stroke-width="${r * .2}" stroke-linejoin="round"/>`,
  (r) => `<circle r="${r}" fill="#7fd0d8" stroke="#014b54" stroke-width="${r * .2}"/><path d="M${-r * .45} 0H${r * .45}M0 ${-r * .45}V${r * .45}" stroke="#014b54" stroke-width="${r * .22}" stroke-linecap="round"/>`];
const TINT = ['#b3dde2', '#5d6d70', '#ffffff', '#c4d3d5', '#3b8a93', '#dff3f5'];
const COLN = ['teal', 'black', 'white', 'grey', 'dark teal', 'light teal'];
function game(stage, ctx, client, E, K) {
  const { esc } = K, Q = K.eventQueue(), U = 100, R = 34, H3 = Math.sqrt(3) / 2;
  let room = null, v = null, me = 0, NP = 2, Bd = null, pos = [], own = [], last = null, sel = -1, opts = [], busy = false, built = '', dead = false, minx = 0, miny = 0, VW = 1, VH = 1, SV, PG, HL, LS;
  const sleep = ms => K.wait(ms), nmr = () => K.namer(room, v), $ = s => stage.querySelector(s);
  const pegEls = new Map();
  function build() {
    NP = v.np; Bd = E.makeBoard(v.n); const n = v.n;
    let base = Bd.cells.map(([x, y, z]) => [(x + z / 2) * U, z * H3 * U]);
    const home = v.pl[me].home, cx = home.reduce((a, i) => a + base[i][0], 0) / home.length, cy = home.reduce((a, i) => a + base[i][1], 0) / home.length;
    const rot = Math.round((Math.PI / 2 - Math.atan2(cy, cx)) / (Math.PI / 3)) * Math.PI / 3, co = Math.cos(rot), si = Math.sin(rot);
    pos = base.map(([x, y]) => [x * co - y * si, x * si + y * co]);
    const xs = pos.map(p => p[0]), ys = pos.map(p => p[1]); minx = Math.min(...xs) - 80; miny = Math.min(...ys) - 80; VW = Math.max(...xs) + 80 - minx; VH = Math.max(...ys) + 80 - miny;
    let art = '';
    const tip = ps => { let best = ps[0], bd = -1; for (const p of ps) { const d = Math.hypot(p[0], p[1]); if (d > bd) { bd = d; best = p; } } return best; };
    const tips = [[2, 1], [1, -1], [0, 1], [2, -1], [1, 1], [0, -1]].map(([a, s]) => tip(Bd.point(a, s).map(i => pos[i]))).sort((a, b) => Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0]));
    const ang = tips.map(p => Math.atan2(p[1], p[0])), rt = Math.hypot(tips[0][0], tips[0][1]) + 62, ri = n * U + 40;
    const poly = []; for (let k = 0; k < 6; k++) { poly.push([Math.cos(ang[k]) * rt, Math.sin(ang[k]) * rt]); const a2 = ang[k] + Math.PI / 6; poly.push([Math.cos(a2) * ri, Math.sin(a2) * ri]); }
    art += `<path d="M${poly.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L')}Z" fill="#017785" stroke="#014b54" stroke-width="10" stroke-linejoin="round"/>`;
    v.pl.forEach((P, p) => { const ps = P.home.map(i => pos[i]); const cx2 = ps.reduce((a, q) => a + q[0], 0) / ps.length, cy2 = ps.reduce((a, q) => a + q[1], 0) / ps.length;
      const far = ps.slice().sort((a, b) => Math.hypot(b[0] - cx2, b[1] - cy2) - Math.hypot(a[0] - cx2, a[1] - cy2)).slice(0, 3), grow = 1 + 70 / Math.max(1, Math.hypot(far[0][0] - cx2, far[0][1] - cy2));
      art += `<path d="M${far.map(q => (cx2 + (q[0] - cx2) * grow).toFixed(1) + ' ' + (cy2 + (q[1] - cy2) * grow).toFixed(1)).join('L')}Z" fill="${TINT[p]}" opacity=".55" stroke-linejoin="round" stroke="${TINT[p]}" stroke-width="30"/>`; });
    art += `<image href="/play-preview/img/logo-white.png" x="-170" y="-30" width="340" height="60" opacity=".35" preserveAspectRatio="xMidYMid meet"/>`;
    pos.forEach(([x, y]) => { art += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${R * .62}" fill="#014b54" stroke="#4fb3be" stroke-width="3"/>`; });
    stage.innerHTML = `<style>
    .st-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
    .st-bd{position:relative;width:min(100%,940px,max(280px,calc((100vh - 360px) * ${(VW / VH).toFixed(3)})));aspect-ratio:${VW.toFixed(0)}/${VH.toFixed(0)};border-radius:18px;overflow:hidden;background:#eef7f8;box-shadow:0 0 0 4px #014b54,var(--sh)}
    .st-bd svg{display:block;width:100%;height:100%}
    .st-bar{width:min(100%,940px);display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
    .st-p{display:flex;align-items:center;gap:8px;padding:6px 12px;border-radius:14px;background:#fff;border:2px solid #d9eef0;font:700 15px Manrope,system-ui,sans-serif;color:#0d1517;min-height:52px;box-sizing:border-box;max-width:100%}
    .st-p svg{width:28px;height:28px;flex:none}.st-p span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:140px}.st-p b{font-weight:800;color:#014b54}.st-p.on{border-color:#017785;box-shadow:0 0 0 2px #017785}
    .st-dot{animation:stD 1s ease-in-out infinite}@keyframes stD{0%,100%{opacity:1}50%{opacity:.45}}
    @media (max-width:640px){.st-p{padding:4px 8px;gap:5px;min-height:42px;font-size:13px}.st-p svg{width:22px;height:22px}.st-p span{max-width:88px}}
    </style><div id="stE"></div>
    <div class="st-wrap"><div class="st-bd" id="stB"><svg viewBox="${minx.toFixed(0)} ${miny.toFixed(0)} ${VW.toFixed(0)} ${VH.toFixed(0)}" id="stS">${art}<g id="stL"></g><g id="stP"></g><g id="stH"></g></svg></div>
     <div class="st-bar" id="stI"></div></div>${K.footHTML('stf')}`;
    SV = $('#stS'); PG = $('#stP'); HL = $('#stH'); LS = $('#stL');
    K.leaveButton($('#stfL'), client);
    SV.addEventListener('click', e => choose(near(e.clientX, e.clientY)));
    built = v.gid + ':' + v.np + ':' + v.n + ':' + me;
  }
  function draw() {
    PG.innerHTML = ''; pegEls.clear(); const over = room.status === 'over', n = nmr();
    for (let i = 0; i < own.length; i++) if (own[i]) { const e = document.createElementNS('http://www.w3.org/2000/svg', 'g'); e.setAttribute('transform', `translate(${pos[i][0].toFixed(1)} ${pos[i][1].toFixed(1)})`); e.innerHTML = PEG[own[i] - 1](R * .78) + (i === sel ? `<circle r="${R * 1.12}" fill="none" stroke="#fff" stroke-width="7"/>` : ''); PG.appendChild(e); pegEls.set(i, e); }
    HL.innerHTML = opts.map(m => `<circle class="st-dot" cx="${pos[m.to][0].toFixed(1)}" cy="${pos[m.to][1].toFixed(1)}" r="${R * .6}" fill="#fff" stroke="${me === 1 ? '#0d1517' : '#017785'}" stroke-width="6"/>`).join('');
    LS.innerHTML = last ? `<path d="M${last.path.map(i => pos[i][0].toFixed(1) + ' ' + pos[i][1].toFixed(1)).join('L')}" stroke="#fff" stroke-width="7" stroke-dasharray="4 14" stroke-linecap="round" fill="none" opacity=".75"/>` : '';
    $('#stI').innerHTML = v.pl.map((P, p) => `<div class="st-p${p === v.turn && !over ? ' on' : ''}"><svg viewBox="-40 -40 80 80">${PEG[p](30)}</svg><span>${esc(n.nm(p))}</span>${n.off(p) ? '<span class="fk-off" title="not connected"></span>' : ''} <b>${P.target.filter(c => own[c] === p + 1).length}/${P.home.length}</b></div>`).join('');
  }
  const near = (cx, cy) => { const r = SV.getBoundingClientRect(), sx = minx + (cx - r.left) / r.width * VW, sy = miny + (cy - r.top) / r.height * VH; let b = -1, bd = 1e9; pos.forEach(([x, y], i) => { const d = Math.hypot(x - sx, y - sy); if (d < bd) { bd = d; b = i; } }); return bd < U * .62 ? b : -1; };
  async function animate(m) {
    const e = pegEls.get(m.from); if (!e) return; PG.appendChild(e);
    for (let k = 1; k < m.path.length; k++) { const a = pos[m.path[k - 1]], b = pos[m.path[k]], t0 = performance.now(), dur = 170;
      await new Promise(res => { const fr = now => { if (dead) return res(); const u = Math.min(1, (now - t0) / dur), ee = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2, x = a[0] + (b[0] - a[0]) * ee, y = a[1] + (b[1] - a[1]) * ee, s = 1 + Math.sin(u * Math.PI) * .22;
        e.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(3)})`); u < 1 ? requestAnimationFrame(fr) : res(); }; requestAnimationFrame(fr); }); }
  }
  const myTurn = () => room.status === 'playing' && v.turn === me && Q.idle() && !busy;
  const prompt = () => `Your turn: tap one of your ${COLN[me]} pegs`;
  function settle() {
    if (dead || !v) return; own = v.own.slice(); last = v.last; if (!myTurn()) { sel = -1; opts = []; } draw(); K.footText($('#stfC'), room);
    if (room.status === 'over') { endPanel(); return; }
    $('#stE').innerHTML = ''; $('#stfL').style.display = '';
    const n = nmr(); if (v.turn === me) ctx.status(sel < 0 ? prompt() : 'Tap a white dot to move'); else ctx.status(`${n.plain(v.turn)}’s turn${n.off(v.turn) ? ' (reconnecting…)' : ''}`);
  }
  async function show(e) {
    const n = nmr();
    if (e.k === 'move') { sel = -1; opts = []; draw(); if (e.p !== me) ctx.status(`${n.plain(e.p)} ${e.path.length > 2 ? `hopped ${e.path.length - 1} times` : 'moved'}`); await animate(e); own[e.to] = own[e.from]; own[e.from] = 0; last = { path: e.path }; draw(); await sleep(e.p === me ? 120 : 380); return; }
    if (e.k === 'skip') { ctx.status(`${n.plain(e.p)} can’t move and skips a turn.`); await sleep(700); return; }
    if (e.k === 'left') { ctx.status(`${n.plain(e.p)} left. Relaxtay plays their pegs now.`); draw(); await sleep(900); }
  }
  function endPanel() {
    const res = room.result || {}, n = nmr(), w = res.winners && res.winners[0], P = v.pl[me];
    if (res.why === 'left') { K.endCard($('#stE'), room, client, 'Game over', `${K.leaverName(room)} left the game.`); ctx.status('Game over. Just for fun, no points.'); }
    else if (res.why === 'draw') { K.endCard($('#stE'), room, client, 'Draw', 'The game ran too long, so it ends in a draw.'); ctx.status('Draw. Just for fun, no points.'); }
    else { const iw = w === me; K.endCard($('#stE'), room, client, iw ? 'You win!' : `${n.plain(w)} wins!`, iw ? `You filled the far point in ${v.moves[me]} moves.` : `${n.plain(w)} filled their far point first. You had ${P.target.filter(c => own[c] === me + 1).length} of ${P.home.length} pegs across.`);
      ctx.status((iw ? 'All your pegs made it across! ' : `${n.plain(w)} got across first. `) + 'Just for fun, no points.'); }
    $('#stfL').style.display = 'none'; window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  async function choose(i) {
    if (!v || !myTurn() || i < 0) return;
    const m = opts.find(o => o.to === i);
    if (m) { busy = true; sel = -1; opts = []; draw(); await animate(m); own[m.to] = own[m.from]; own[m.from] = 0; last = { path: m.path }; draw(); const r = await client.act({ type: 'move', from: m.from, to: m.to }); busy = false; if (!r.ok && r.msg) ctx.status(r.msg); if (Q.idle()) settle(); return; }
    if (own[i] === me + 1) { if (sel === i) { sel = -1; opts = []; } else { sel = i; opts = E.movesFrom({ B: Bd, own }, i); } draw(); ctx.status(sel < 0 ? prompt() : opts.length ? 'Tap a white dot to move' : 'That peg can’t move: pick another'); return; }
    if (sel >= 0) { sel = -1; opts = []; draw(); ctx.status(prompt()); }
  }
  function update(r) {
    room = r; if (!r.view) return; v = r.view; me = v.me;
    if (built !== v.gid + ':' + v.np + ':' + v.n + ':' + me) { own = v.own.slice(); last = v.last; build(); }
    const st = Q.feed(v, v.gid);
    if (st === 'fresh') { own = v.own.slice(); settle(); return; }
    // my own move was already drawn when I tapped: it is not replayed
    if (Q.idle() && st === 'same') { settle(); return; }
    Q.run(e => e.k === 'move' && e.p === me && own[e.to] === me + 1 && !own[e.from] ? Promise.resolve() : show(e), settle);
  }
  return { update, destroy() { dead = true; Q.stop(); }, room: () => room, view: () => v, idle: () => Q.idle() && !busy, opts: () => opts.map(o => o.to), sel: () => sel,
    screen(i) { const r = SV.getBoundingClientRect(); return [r.left + (pos[i][0] - minx) / VW * r.width, r.top + (pos[i][1] - miny) / VH * r.height]; } };
}

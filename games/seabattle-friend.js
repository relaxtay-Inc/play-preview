// Sea Battle on 2 devices (twodev2-board2, Tab for Ushey): one phone or iPad hosts, the other joins with the 4-digit code.
// Each phone places its own fleet in secret; the server (rooms.mjs + rooms-seabattle.mjs) keeps both fleets and checks every shot.
// Loaded by seabattle.js for the variant { friend: true }; the fleet helpers come from seabattle.js (E).
export function mountFriend(stage, ctx, E) {
  const V = new URLSearchParams(import.meta.url.split('?')[1] || '').get('v') || '';
  stage.innerHTML = `<div id="sfLobby"></div><div id="sfGame" style="display:none"></div>`;
  const LB = stage.querySelector('#sfLobby'), GM = stage.querySelector('#sfGame');
  let client = null, L = null, G = null, dead = false;
  import('/play-preview/rooms.js' + (V ? '?v=' + V : '')).then(RM => {
    if (dead) return; client = RM.roomClient('seabattle');
    L = RM.lobby(LB, client, { game: 'seabattle', gameName: 'Sea Battle', sizes: [2], variant: ctx.variant.id, status: ctx.status });
    client.on(r => {
      if (dead) return;
      const inGame = r && r.ok && (r.role === 'host' || r.role === 'player') && (r.status === 'playing' || r.status === 'over');
      if (inGame) { if (!G) { L.hide(); GM.style.display = ''; G = game(GM, ctx, client, E); } G.update(r); }
      else { if (G) { G.destroy(); G = null; GM.style.display = 'none'; GM.innerHTML = ''; } L.show(); L.draw(r); }
    });
    client.resume();
  }).catch(e => { console.error(e); LB.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; });
  stage._sbf = { friend: () => ({ client, game: G }) };
  return { destroy() { dead = true; G && G.destroy(); client && client.stop(); } };
}
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const S = 10;
function game(stage, ctx, client, E) {
  const { cellsOf, occ, canPlace, randomFleet } = E;
  let room = null, v = null, seat = 0, local = randomFleet(), sel = -1, busy = false, leaveArm = 0, lastPly = -1, shown = '', pt = null, gameNo = -1;
  stage.innerHTML = `<style>
  @media (max-width:520px){#status{padding-right:60px;line-height:1.3}}
  .sf{max-width:1180px;margin:0 auto}
  .sf-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:0 0 10px}.sf-bar>div{display:flex;align-items:center;gap:7px;background:var(--t50);border-radius:12px;padding:6px 11px;font-weight:800;font-size:14px;color:var(--ink2);border:2px solid transparent}
  .sf-bar>div.on{border-color:var(--brand);background:#fff;box-shadow:0 4px 12px rgba(1,119,133,.18)}.sf-bar small{font-weight:700;color:var(--muted)}.sf-bar .room{margin-left:auto;background:none;padding:0;font-weight:700;color:var(--muted);font-size:12.5px}
  .sf-bar .onl,.sf-bar .off{width:8px;height:8px;border-radius:50%;background:#2bb673}.sf-bar .off{background:#c9d3d4}
  .sb-wrap{display:flex;gap:18px;flex-wrap:wrap;align-items:flex-start;justify-content:center}
  .sb-side{display:flex;flex-direction:column;gap:8px;min-width:0}
  .sb-h{font:700 13px Manrope,sans-serif;color:var(--muted);text-transform:uppercase;letter-spacing:.06em;margin:0}
  .sb-g{display:grid;grid-template-columns:repeat(10,1fr);gap:2px;padding:6px;background:linear-gradient(160deg,#029bab,#017785 60%,#01606b);border-radius:14px;box-shadow:var(--sh);aspect-ratio:1;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;width:100%;box-sizing:border-box}
  .sb-g button{touch-action:none;border:0;padding:0;min-width:0;min-height:0;background:#d9eef0;border-radius:4px;position:relative;display:grid;place-items:center;-webkit-tap-highlight-color:transparent}
  .sb-g button.tdov{box-shadow:inset 0 0 0 3px #017785}.sb-g.place button.tdov:not(.sp){background:#d9eef0!important}
  .sb-g button:nth-child(odd){background:#cfe8eb}.sb-g.tgt.go button:not(.sp):not(.ms):not(.ht):hover{background:#fff}
  .sb-g.wait{background:linear-gradient(160deg,#9fc4c8,#7fa9ae 60%,#6c969b)}
  .sb-g .sp{background:#01606b !important;border-radius:2px}.sb-g .sp.st{border-radius:999px 2px 2px 999px}.sb-g .sp.en{border-radius:2px 999px 999px 2px}.sb-g .sp.v.st{border-radius:999px 999px 2px 2px}.sb-g .sp.v.en{border-radius:2px 2px 999px 999px}
  .sb-g .sp.sel{background:#3fb8c6 !important}.sb-g .sp.dk{background:#0d1517 !important}.sb-g .sp.rv{background:#7b8b8d !important}
  .sb-g .ms::after{content:"";width:28%;aspect-ratio:1;border-radius:50%;background:#fff;box-shadow:0 0 0 2px rgba(1,96,107,.25)}
  .sb-g .ht::after{content:"";width:58%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 40% 35%,#5a6668,#0d1517 60%,#000);box-shadow:0 0 0 2px rgba(255,255,255,.7)}
  .sb-g .lt{outline:3px solid #0d1517;outline-offset:-2px;z-index:2}
  .sb-g.place button:not(.sp){cursor:copy}
  .sb-fleet{display:flex;flex-wrap:wrap;gap:6px}.sb-fleet span{font:700 13px Manrope,sans-serif;padding:5px 9px;border-radius:999px;background:var(--t50);color:var(--brand-dd);border:1.5px solid var(--t100)}
  .sb-fleet span.dead{text-decoration:line-through;color:var(--muted);background:#fff;opacity:.7}.sb-fleet span.on{border-color:var(--brand);background:var(--t50)}
  .sb-bar{display:flex;gap:8px;flex-wrap:wrap}.sb-bar .btn,#sfGo{min-height:44px;touch-action:manipulation}
  .sb-side.m{width:min(100%,520px,max(290px,calc(100vh - 430px)))}.sb-side.s{width:min(100%,520px,max(220px,calc(100vh - 430px)))}.sb-fleet span{font-size:12.5px;padding:4px 8px}
  .sf-top{display:flex;gap:6px 12px;flex-wrap:wrap;align-items:center;margin:0 0 10px}.sf-top .sf-bar{margin:0;flex:1 1 auto}.sf-top .sf-acts .btn{min-height:40px;white-space:nowrap}.sf-note{font-weight:600;color:var(--muted);font-size:14px;margin:0}.sf-acts{display:flex;gap:8px;flex-wrap:wrap}.sf-acts .btn{min-height:44px}
  .sf-end{background:#fff;border-radius:20px;box-shadow:0 10px 30px rgba(1,60,68,.14);border:1px solid var(--line);padding:18px;text-align:center;margin:0 0 12px}.sf-end img{height:30px}.sf-end h2{font-size:28px;margin:6px 0 2px}.sf-end p{color:var(--muted);font-weight:700;margin:0 0 12px}.sf-end .acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
  @media (max-width:760px){.sb-side.s{width:min(70vw,300px)}.sb-wrap{gap:12px}}
  .sf-note:empty{display:none}@media (max-width:560px){.sf-bar .room{display:none}.sf-top{flex-wrap:nowrap;gap:6px}.sf-top .sf-bar{flex-wrap:nowrap;gap:6px;min-width:0}.sf-top .sf-acts .btn{padding:0 10px}.sf-bar>div{padding:5px 8px;font-size:13px;white-space:nowrap}.sf-bar small{font-size:11px}.sf-bar{margin-bottom:8px}.sb-side.m{width:min(100%,max(280px,calc(100vh - 330px)))}}
  @media (orientation:portrait) and (min-width:700px){.sb-side.m{width:min(100%,560px)}.sb-side.s{width:min(46%,330px)}}
  </style><div class="sf"><div id="sfE"></div><div class="sf-top"><div class="sf-bar" id="sfP"></div><span class="sf-note" id="sfN"></span><div class="sf-acts" id="sfA"><button class="btn sm ghost" id="sfLv">Leave</button></div></div><div class="sb-wrap" id="sfW"></div></div>`;
  const $ = q => stage.querySelector(q), WR = $('#sfW');
  { const b = $('#sfLv'); b.onclick = () => { if (Date.now() - leaveArm > 3000) { leaveArm = Date.now(); b.textContent = 'Tap again'; setTimeout(() => { if (b.isConnected) b.textContent = 'Leave'; }, 3000); return; } client.leave(); }; }
  const nm = i => (room.players.find(p => p.seat === i) || {}).name || 'Your friend';
  const opp = () => 1 - seat, myTurn = () => room.status === 'playing' && v && v.phase === 'battle' && v.turn === seat;
  const say = t => ctx.status(t);
  const gridHTML = (id, cls) => `<div class="sb-g ${cls}" id="${id}">${Array.from({ length: S * S }, (_, x) => `<button data-x="${x}" aria-label="${'ABCDEFGHIJ'[x / S | 0]}${x % S + 1}"></button>`).join('')}</div>`;
  function paintFleet(G, ships, view, showShips, selI, cls2 = '') {
    const o = occ(ships); [...G.children].forEach((b, x) => { const i = o[x] - 1, s = ships[i], t = view[x]; let cls = '';
      if (i >= 0 && (showShips || t === 3)) { const cs = cellsOf(s); cls = 'sp' + (s.v ? ' v' : '') + (cs[0] === x ? ' st' : '') + (cs[cs.length - 1] === x ? ' en' : '') + (i === selI ? ' sel' : '') + (t === 3 && !showShips ? ' dk' : '') + (showShips && cls2 && t !== 3 && t !== 2 ? ' ' + cls2 : ''); }
      if (t === 1) cls += ' ms'; if (t === 2 || t === 3) cls += ' ht'; b.className = cls.trim(); });
  }
  const chips = (list, on) => `<div class="sb-fleet">${list.map((s, i) => `<span class="${s.dead || s.hits >= s.len ? 'dead' : ''}${on === i ? ' on' : ''}">${esc(s.n)} · ${s.len}</span>`).join('')}</div>`;
  function bar() {
    const over = room.status === 'over';
    $('#sfP').innerHTML = [seat, opp()].map(i => { const p = room.players.find(x => x.seat === i) || {}, on = !over && v.phase === 'battle' && v.turn === i;
      const tag = v.phase === 'place' ? (v.ready[i] ? 'ready' : 'placing') : `${(v.theirLeft && i === opp() ? v.theirLeft.filter(s => !s.dead).length : v.mine ? v.mine.filter(s => s.hits < s.len).length : 5)} boats left`;
      return `<div class="${on ? 'on' : ''}">${esc(p.you ? 'You' : p.name)} <small>${tag}${p.left ? ' · left' : ''}</small>${p.you ? '' : `<span class="${p.online ? 'onl' : 'off'}" title="${p.online ? 'connected' : 'not connected'}"></span>`}</div>`; }).join('') + `<div class="room">Game ${esc(room.code)}</div>`;
  }
  function render() {
    if (!v) return; bar(); { const ov = room.status === 'over', away = room.players.some(p => !p.you && !p.online && !p.left); $('#sfA').style.display = ov ? 'none' : ''; $('#sfN').textContent = ov ? '' : away ? `Waiting for ${nm(opp())} to reconnect…` : ''; }
    const over = room.status === 'over', placing = v.phase === 'place' && !v.ready[seat];
    if (placing) {
      if (shown !== 'place') { shown = 'place';
        WR.innerHTML = `<div class="sb-side m"><p class="sb-h">Your fleet · hidden from ${esc(nm(opp()))}</p>${gridHTML('sbMe', 'big place')}</div><div class="sb-side" style="max-width:340px"><div id="sfChips"></div><div class="sb-bar"><button class="btn sm line" id="sbAuto">Shuffle boats</button><button class="btn sm line" id="sbRot">Rotate</button></div><button class="btn" id="sfGo">My fleet is ready</button><p class="sf-note">Tap a boat to pick it, tap it again to turn it, then tap open water to move it there (or drag it). ${esc(nm(opp()))} can’t see your boats.</p></div>`; }
      paintFleet($('#sbMe'), local, new Int8Array(S * S), true, sel); $('#sfChips').innerHTML = chips(local, sel); $('#sbRot').disabled = sel < 0; $('#sfGo').disabled = busy;
      say(sel >= 0 ? `${local[sel].n} picked: tap it to turn it, or tap open water to move it.` : 'Place your fleet in secret, then tap My fleet is ready.');
      return; }
    const waitPlace = v.phase === 'place';
    if (shown !== 'battle') { shown = 'battle';
      WR.innerHTML = `<div class="sb-side m"><p class="sb-h" id="sfTh"></p>${gridHTML('sbThem', 'big tgt')}<div id="sfTc"></div></div><div class="sb-side s"><p class="sb-h">Your fleet</p>${gridHTML('sbMe', 'small')}<div id="sfMc"></div></div>`; }
    const T = $('#sbThem'), M = $('#sbMe');
    $('#sfTh').textContent = `${nm(opp())}’s waters`;
    const tf = over && v.theirFleet ? v.theirFleet : v.theirSunk.map(s => ({ ...s, hits: s.len }));
    paintFleet(T, tf, v.myShots, over && !!v.theirFleet, -1, over ? 'rv' : ''); paintFleet(M, v.mine || [], v.onMe, true, -1);
    if (v.last[seat] >= 0) T.children[v.last[seat]].classList.add('lt'); if (v.last[opp()] >= 0) M.children[v.last[opp()]].classList.add('lt');
    T.classList.toggle('go', myTurn()); T.classList.toggle('wait', !myTurn() && !over);
    $('#sfTc').innerHTML = chips(v.theirLeft); $('#sfMc').innerHTML = chips(v.mine || []);
    if (over) return;
    if (waitPlace) { say(`Fleet set. Waiting for ${nm(opp())} to place their boats…`); return; }
    const lastBy = v.turn === seat ? opp() : seat, lm = v.lastMsg || '', sunk = lm.startsWith('sunk:') ? lm.slice(5) : '';
    let pre = '';
    if (v.last[lastBy] >= 0) pre = lastBy === seat ? (sunk ? `You sank their ${sunk}! ` : lm === 'hit' ? 'Hit! ' : 'Miss. ') : (sunk ? `${nm(opp())} sank your ${sunk}! ` : lm === 'hit' ? `${nm(opp())} hit one of your boats. ` : `${nm(opp())} missed. `);
    say(pre + (myTurn() ? `Your shot: tap a square in ${nm(opp())}’s waters.` : `${nm(opp())} is aiming…`));
  }
  function endPanel() {
    const res = room.result || {}, w = res.winners || [], iWon = w.includes(seat);
    const why = res.why === 'left' ? `${res.leaver != null ? nm(res.leaver) : 'Your friend'} left the game.` : iWon ? `You sank all five boats in ${v.nshots[seat]} shots.` : `${nm(w[0])} sank all five of your boats in ${v.nshots[w[0]]} shots.`;
    const here = room.players.filter(p => !p.left).length;
    $('#sfE').innerHTML = `<div class="sf-end" role="status"><img src="/play-preview/img/logo.png" alt=""><h2>${iWon ? 'You win!' : `${esc(nm(w[0]))} wins!`}</h2><p>${esc(why)}</p><div class="acts">${here >= 2 ? '<button class="btn" id="sfRe">Play again</button>' : ''}<button class="btn line" id="sfX">${here >= 2 ? 'Leave' : 'New game'}</button></div>${here >= 2 ? '<p style="margin:10px 0 0;font-size:13px">Play again: new fleets, the other player fires first.</p>' : ''}</div>`;
    const re = $('#sfRe'); if (re) re.onclick = () => { re.disabled = true; client.rematch(); };
    $('#sfX').onclick = () => client.leave();
    say(iWon ? 'You win! Just for fun, no points.' : `${nm(w[0])} wins.`);
  }
  async function send(a) { if (busy) return; busy = true; const r = await client.act(a); busy = false; if (r && !r.ok && r.msg) say(r.msg); if (r && r.room) update(r.room); else render(); return r; }
  function rotate(i) { const s = local[i]; const opts = [[s.r, s.c], [s.r, s.c - s.len + 1], [s.r - s.len + 1, s.c]];
    for (const [r, c] of opts) if (canPlace(local, i, Math.max(0, r), Math.max(0, c), !s.v)) { Object.assign(s, { r: Math.max(0, r), c: Math.max(0, c), v: !s.v }); render(); return; }
    for (let r = 0; r < S; r++) for (let c = 0; c < S; c++) if (canPlace(local, i, r, c, !s.v) && Math.abs(r - s.r) + Math.abs(c - s.c) < 4) { Object.assign(s, { r, c, v: !s.v }); render(); return; }
    say('No room to turn it there. Move it first.'); }
  function handle(b) {
    if (!b || !v || !room) return;
    if (v.phase === 'place' && !v.ready[seat]) {
      if (b.id === 'sbAuto') { local = randomFleet(); sel = -1; render(); say('Boats shuffled. Tap My fleet is ready when you like the layout.'); return; }
      if (b.id === 'sfGo') { sel = -1; send({ type: 'place', ships: local.map(s => ({ r: s.r, c: s.c, v: s.v })) }); return; }
      if (b.id === 'sbRot') { if (sel >= 0) rotate(sel); return; }
      if (b.dataset.x == null || !b.closest('#sbMe')) return; const x = +b.dataset.x, o = occ(local), i = o[x] - 1;
      if (i >= 0) { if (i === sel) rotate(i); else { sel = i; render(); } return; }
      if (sel >= 0) { const r = x / S | 0, c = x % S, s = local[sel]; let ok = false;
        for (const [rr, cc, vv] of [[r, c, s.v], [r, c - s.len + 1, s.v], [r - s.len + 1, c, s.v], [r, c, !s.v], [r, c - s.len + 1, !s.v], [r - s.len + 1, c, !s.v]]) if (canPlace(local, sel, rr, cc, vv)) { Object.assign(s, { r: rr, c: cc, v: vv }); ok = true; break; }
        render(); if (!ok) say('It doesn’t fit there.'); } return; }
    if (b.dataset.x != null && b.closest('#sbThem')) { const x = +b.dataset.x; if (!myTurn() || busy) return; if (v.myShots[x]) { say('You already fired there. Pick another square.'); return; }
      const T = $('#sbThem'); T.children[x].classList.add('lt'); T.classList.remove('go'); send({ type: 'fire', x }); }
  }
  // Touch: act on the first touch (a small slip still counts); while placing, a boat can be dragged to a new spot.
  const btnAt = (x, y) => { const t = document.elementFromPoint(x, y), b = t && t.closest && t.closest('button'); return b && WR.contains(b) && !b.disabled ? b : null; };
  const cellAt = (x, y) => { const b = btnAt(x, y); return b && b.dataset.x != null && b.closest('#sbMe') ? +b.dataset.x : -1; };
  const prev = () => WR.querySelectorAll('.sb-g .tdov').forEach(b => b.classList.remove('tdov'));
  const dropPos = (d, x) => { const s = local[d.ship], r = (x / S | 0) - (s.v ? d.off : 0), c = x % S - (s.v ? 0 : d.off); return { r, c, ok: canPlace(local, d.ship, r, c, s.v) }; };
  const placing = () => v && v.phase === 'place' && !v.ready[seat];
  const pmv = e => { if (!pt || e.pointerId !== pt.id) return; e.preventDefault(); const dx = e.clientX - pt.x, dy = e.clientY - pt.y;
    if (pt.ship >= 0 && !pt.moved && dx * dx + dy * dy > 400) { pt.moved = true; if (sel !== pt.ship) { sel = pt.ship; render(); } }
    if (pt.moved) { prev(); const x = cellAt(e.clientX, e.clientY); if (x >= 0) { const p = dropPos(pt, x), s = local[pt.ship], G = $('#sbMe'); if (p.ok && G) for (let k = 0; k < s.len; k++) { const cell = G.children[(p.r + (s.v ? k : 0)) * S + p.c + (s.v ? 0 : k)]; cell && cell.classList.add('tdov'); } } return; }
    const b = Math.hypot(dx, dy) < 24 ? pt.b : btnAt(e.clientX, e.clientY); if (b !== pt.ov) { pt.ov && pt.ov.classList.remove('tdov'); pt.ov = b; b && b.classList.add('tdov'); } };
  const offPt = () => { window.removeEventListener('pointermove', pmv); window.removeEventListener('pointerup', pup); window.removeEventListener('pointercancel', pup); };
  const pup = e => { if (!pt || e.pointerId !== pt.id) return; const d = pt; pt = null; offPt(); prev(); d.ov && d.ov.classList.remove('tdov'); if (e.type === 'pointercancel') return;
    if (d.moved) { const x = cellAt(e.clientX, e.clientY); if (x < 0 || !placing()) return; const p = dropPos(d, x), s = local[d.ship];
      if (p.ok) { Object.assign(s, { r: p.r, c: p.c }); render(); } else say('It doesn’t fit there.'); return; }
    const near = Math.hypot(e.clientX - d.x, e.clientY - d.y) < 24 && d.b.isConnected, b = near ? d.b : btnAt(e.clientX, e.clientY);
    if (b && (b === d.b || b.dataset.x != null && d.b.dataset.x != null && b.parentNode === d.b.parentNode)) handle(b); else if (b && !d.b.isConnected) handle(b); };
  const pdown = e => { if (e.button > 0 || pt || e.isPrimary === false) return; const b = e.target.closest && e.target.closest('button'); if (!b || !WR.contains(b) || b.disabled || b.id === 'sfLv') return; e.preventDefault();
    try { e.target.releasePointerCapture && e.target.releasePointerCapture(e.pointerId); } catch (_) { }
    let ship = -1, off = 0; if (placing() && b.dataset.x != null && b.closest('#sbMe')) { const x = +b.dataset.x, i = occ(local)[x] - 1; if (i >= 0) { ship = i; off = cellsOf(local[i]).indexOf(x); } }
    pt = { id: e.pointerId, b, x: e.clientX, y: e.clientY, moved: false, ov: b, ship, off }; b.classList.add('tdov');
    window.addEventListener('pointermove', pmv, { passive: false }); window.addEventListener('pointerup', pup); window.addEventListener('pointercancel', pup); };
  WR.addEventListener('pointerdown', pdown);
  const clk = e => { const b = e.target.closest && e.target.closest('button'); if (!b || b.id === 'sfLv') return; if (e.detail !== 0) { e.stopImmediatePropagation(); e.preventDefault(); return; } handle(b); };
  WR.addEventListener('click', clk, true); WR.addEventListener('contextmenu', e => e.preventDefault());
  function update(r) {
    room = r; if (!r.view) return; v = r.view; seat = r.seat;
    if (v.ply === 0 && lastPly !== 0) { local = randomFleet(); sel = -1; shown = ''; }
    if (v.ply < lastPly) shown = '';
    lastPly = v.ply;
    if (r.status === 'over') { render(); endPanel(); return; }
    $('#sfE').innerHTML = ''; render();
  }
  return { update, destroy() { pt = null; offPt(); }, room: () => room, view: () => v, local: () => local };
}

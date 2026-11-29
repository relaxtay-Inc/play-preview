// Chess on 2 devices (twodev-20261108, Tab for Ushey): one phone or iPad hosts, the other joins with the 4-digit code.
// The server (rooms.mjs + rooms-chess.mjs) checks every move; this file only draws the board and sends moves.
// Loaded by chess.js for the variant { friend: true }; the engine helpers come from chess.js (E).
export function mountFriend(stage, ctx, E) {
  const V = new URLSearchParams(import.meta.url.split('?')[1] || '').get('v') || '';
  stage.innerHTML = `<div id="cfLobby"></div><div id="cfGame" style="display:none"></div>`;
  const LB = stage.querySelector('#cfLobby'), GM = stage.querySelector('#cfGame');
  let client = null, L = null, G = null, dead = false;
  import('/play-preview/rooms.js' + (V ? '?v=' + V : '')).then(RM => {
    if (dead) return; client = RM.roomClient('chess');
    L = RM.lobby(LB, client, { game: 'chess', gameName: 'Chess', sizes: [2], variant: ctx.variant.id, status: ctx.status });
    client.on(r => {
      if (dead) return;
      const inGame = r && r.ok && (r.role === 'host' || r.role === 'player') && (r.status === 'playing' || r.status === 'over');
      if (inGame) { if (!G) { L.hide(); GM.style.display = ''; G = game(GM, ctx, client, E); } G.update(r); }
      else { if (G) { G.destroy(); G = null; GM.style.display = 'none'; GM.innerHTML = ''; } L.show(); L.draw(r); }
    });
    client.resume();
  }).catch(e => { console.error(e); LB.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; });
  stage._chess = { friend: () => ({ client, game: G }) };
  return { destroy() { dead = true; G && G.destroy(); client && client.stop(); } };
}
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function game(stage, ctx, client, E) {
  const { legal, inCheck, piece, tapDrag } = E;
  let room = null, v = null, seat = 0, flip = false, sel = -1, targets = [], busy = false, pend = null, leaveArm = 0, lastPly = -1;
  stage.innerHTML = `<style>
  @media (max-width:520px){#status{padding-right:60px;line-height:1.3}}
  .cf{max-width:1180px;margin:0 auto}.cf-wrap{display:flex;gap:18px;flex-wrap:wrap;align-items:flex-start;justify-content:center}
  .cf-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:0 0 10px}.cf-bar>div{display:flex;align-items:center;gap:7px;background:var(--t50);border-radius:12px;padding:6px 11px;font-weight:800;font-size:14px;color:var(--ink2);border:2px solid transparent}
  .cf-bar>div.on{border-color:var(--brand);background:#fff;box-shadow:0 4px 12px rgba(1,119,133,.18)}.cf-bar small{font-weight:700;color:var(--muted)}.cf-bar .room{margin-left:auto;background:none;padding:0;font-weight:700;color:var(--muted);font-size:12.5px}
  .cf-bar .cf-sw{width:14px;height:14px;border-radius:50%;box-shadow:0 0 0 1.5px #0d1517}.cf-bar .onl,.cf-bar .off{width:8px;height:8px;border-radius:50%;background:#2bb673}.cf-bar .off{background:#c9d3d4}
  .cf-b{display:grid;grid-template-columns:repeat(8,1fr);grid-template-rows:repeat(8,1fr);width:min(100%,900px,max(290px,calc(100vh - 300px)));aspect-ratio:1;border-radius:14px;overflow:hidden;box-shadow:0 0 0 4px var(--brand-dd),var(--sh);touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .cf-b button{border:0;padding:0;position:relative;min-width:0;min-height:0;overflow:hidden;display:grid;place-items:center;background:#eef7f8;touch-action:none;-webkit-tap-highlight-color:transparent;cursor:pointer}.cf-b button *{pointer-events:none}
  .cf-b button.d{background:#017785}.cf-b button.last{box-shadow:inset 0 0 0 100px rgba(13,21,23,.16)}.cf-b button.sel{box-shadow:inset 0 0 0 3px #fff,inset 0 0 0 6px #0d1517,inset 0 0 0 100px rgba(13,21,23,.25)}.cf-b button.tdov{box-shadow:inset 0 0 0 3px #fff,inset 0 0 0 6px #0d1517}.cf-b button.tdsrc .pc{opacity:.3}
  .cf-b button.chk{box-shadow:inset 0 0 0 100px rgba(196,50,58,.6)}.cf-b button .pc{position:absolute;inset:6%;filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}
  .cf-b button.tg::after{content:"";position:absolute;width:32%;height:32%;border-radius:50%;background:rgba(13,21,23,.55);box-shadow:0 0 0 2px rgba(255,255,255,.75)}.cf-b button.tg.cap::after{width:86%;height:86%;background:transparent;border:5px solid rgba(13,21,23,.5)}
  .cf-b button .co{position:absolute;font-size:10px;font-weight:800;color:rgba(1,75,84,.6);left:3px;bottom:2px}.cf-b button.d .co{color:rgba(255,255,255,.75)}
  .cf-b.wait{box-shadow:0 0 0 4px #9fb9bc,var(--sh)}
  .cf-side{flex:1;min-width:240px;max-width:340px}@media (orientation:portrait){.cf-side{max-width:none;flex-basis:100%}}
  .cf-side h3{font-family:Manrope;font-weight:800;font-size:13.5px;color:var(--muted);margin:8px 0 0}.cf-caps{display:flex;flex-wrap:wrap;min-height:30px;margin:2px 0 6px}.cf-caps span{width:26px;height:26px}
  .cf-moves{font-weight:700;color:var(--muted);font-size:13px;line-height:1.6;margin:4px 0 10px}.cf-acts{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.cf-acts .btn{min-height:44px}
  .cf-pro{display:flex;gap:8px;margin:4px 0 10px}#cfPro2 h3{font-family:Manrope;font-weight:800;font-size:14px;color:var(--ink2);margin:0}.cf-pro button{width:60px;height:60px;border-radius:14px;border:1.5px solid var(--line);background:#fff;padding:6px}
  .cf-ask{display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:#0d1517;color:#fff;border-radius:16px;padding:10px 14px;margin:0 0 10px}.cf-ask b{flex:1;min-width:150px}.cf-ask .btn.line{background:transparent;color:#fff;border-color:rgba(255,255,255,.4)}
  .cf-end{background:#fff;border-radius:20px;box-shadow:0 10px 30px rgba(1,60,68,.14);border:1px solid var(--line);padding:18px;text-align:center;margin:0 0 12px}.cf-end img{height:30px}.cf-end h2{font-size:28px;margin:6px 0 2px}.cf-end p{color:var(--muted);font-weight:700;margin:0 0 12px}.cf-end .acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
  .cf-logo{display:block;width:120px;height:32px;background:url(/play-preview/img/logo.png) left center/contain no-repeat;margin:2px 0 6px}
  @media (orientation:portrait){.cf-b{width:min(100%,900px,max(290px,calc(100vh - 470px)))}}
  @media (max-width:699px),(orientation:portrait){.cf-logo,.cf-moves#cfM,.cf-side h3{display:none}.cf-wrap{gap:8px}.cf-side{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;min-width:0}.cf-caps{min-height:22px;margin:0;flex:1 1 40%}.cf-caps span{width:20px;height:20px}.cf-acts{margin:2px 0;flex:1 1 100%}.cf-acts .btn{flex:1;min-height:42px;padding:0 8px}.cf-side #cfN{display:none}.cf-bar{margin-bottom:8px}.cf-bar>div{padding:5px 9px;font-size:13px}#cfAsk:empty,#cfPro2:empty{display:none}.cf-side #cfC1::before{content:'You took';font-weight:800;font-size:12px;color:var(--muted);margin-right:4px;align-self:center}.cf-side #cfC2::before{content:'They took';font-weight:800;font-size:12px;color:var(--muted);margin-right:4px;align-self:center}.cf-caps{align-items:center}}
  </style><div class="cf"><div id="cfE"></div><div id="cfAsk"></div><div id="cfPro2"></div><div class="cf-bar" id="cfP"></div><div class="cf-wrap"><div class="cf-b" id="cfB" role="grid" aria-label="Chess board"></div>
  <div class="cf-side"><span class="cf-logo" role="img" aria-label="Relaxtay"></span><div id="cfPro"></div><h3 id="cfH1">You took</h3><div class="cf-caps" id="cfC1"></div><h3 id="cfH2">They took</h3><div class="cf-caps" id="cfC2"></div><div class="cf-moves" id="cfM"></div>
  <div class="cf-acts"><button class="btn sm line" id="cfDr">Offer a draw</button><button class="btn sm line" id="cfRs">Resign</button><button class="btn sm ghost" id="cfLv">Leave game</button></div><div class="cf-moves" id="cfN">Just for fun · no points</div></div></div></div>`;
  const $ = s => stage.querySelector(s), BD = $('#cfB');
  const disp = d => flip ? 63 - d : d;   // display cell -> board square (black sees the board turned round)
  for (let d = 0; d < 64; d++) { const b = document.createElement('button'); BD.appendChild(b); }
  const nm = i => (room.players.find(p => p.seat === i) || {}).name || 'Player ' + (i + 1);
  const opp = () => 1 - seat, mine = () => v.mine, myTurn = () => room.status === 'playing' && v && v.turn === v.mine;
  const st = () => ({ b: v.b.slice(), turn: v.turn, cr: v.cr, ep: v.ep, half: v.half });
  function drawBoard() {
    const s = st(), chk = v.check ? s.b.indexOf(s.turn === 'w' ? 'K' : 'k') : -1;
    [...BD.children].forEach((b, d) => { const i = disp(d), p = s.b[i], f = i & 7, r = i >> 3; b.dataset.sq = i; b.className = ((r + f) % 2 ? 'd' : '');
      b.setAttribute('aria-label', 'abcdefgh'[f] + (8 - r) + (p ? ' ' + p : ''));
      const bottomRow = (d >> 3) === 7, leftCol = (d & 7) === 0;
      b.innerHTML = (p ? `<span class="pc">${piece(p.toLowerCase(), p === p.toUpperCase())}</span>` : '') + (bottomRow || leftCol ? `<span class="co">${bottomRow ? 'abcdefgh'[f] : ''}${leftCol && !bottomRow ? 8 - r : ''}</span>` : '');
      b.classList.toggle('sel', i === sel); b.classList.toggle('last', !!v.last && (i === v.last.f || i === v.last.t)); b.classList.toggle('chk', i === chk);
      const tg = targets.find(m => m.t === i); b.classList.toggle('tg', !!tg); b.classList.toggle('cap', !!(tg && tg.c)); });
    BD.classList.toggle('wait', !myTurn());
  }
  function render() {
    if (!v) return; const over = room.status === 'over', me = mine(), them = me === 'w' ? 'b' : 'w';
    $('#cfP').innerHTML = [seat, opp()].map(i => { const p = room.players.find(x => x.seat === i) || {}, col = i === v.white ? 'w' : 'b';
      return `<div class="${!over && v.turn === col ? 'on' : ''}"><span class="cf-sw" style="background:${col === 'w' ? '#fff' : '#1d2a2c'}"></span>${esc(p.you ? 'You' : p.name)} <small>${col === 'w' ? 'white' : 'black'}${p.left ? ' · left' : ''}</small>${p.you ? '' : `<span class="${p.online ? 'onl' : 'off'}" title="${p.online ? 'connected' : 'not connected'}"></span>`}</div>`; }).join('') + `<div class="room">Game ${esc(room.code)}</div>`;
    const cap = c => (v.caps[c] || []).map(p => `<span>${piece(p.toLowerCase(), p === p.toUpperCase())}</span>`).join('');
    $('#cfH2').textContent = nm(opp()) + ' took'; $('#cfC1').innerHTML = cap(me); $('#cfC2').innerHTML = cap(them);
    const ms = v.moves, off = v.nmoves - ms.length; $('#cfM').textContent = ms.map((m, k) => ((off + k) % 2 === 0 ? (Math.floor((off + k) / 2) + 1) + '. ' : '') + m).slice(-16).join('  ');
    const ask = !over && v.draw === opp(), asked = !over && v.draw === seat;
    $('#cfAsk').innerHTML = ask ? `<div class="cf-ask" id="cfDA"><b>${esc(nm(opp()))} offers a draw</b><button class="btn sm" id="cfDY">Accept</button><button class="btn sm line" id="cfDN">No thanks</button></div>` : '';
    if (ask) { $('#cfDY').onclick = () => send({ type: 'draw' }); $('#cfDN').onclick = () => send({ type: 'nodraw' }); }
    $('#cfDr').disabled = over || busy || asked; $('#cfDr').textContent = asked ? 'Draw offered' : 'Offer a draw'; $('#cfRs').disabled = over || busy;
    $('#cfAcs') ; $('.cf-acts').style.display = over ? 'none' : '';
    $('#cfN').textContent = over ? '' : room.players.some(p => !p.you && !p.online && !p.left) ? `Waiting for ${nm(opp())} to reconnect…` : 'Just for fun · no points';
    drawBoard();
    if (!over) ctx.status(myTurn() ? (v.check ? 'Check! ' : '') + `Your move (${me === 'w' ? 'white' : 'black'}).` : (v.check ? 'Check! ' : '') + `${nm(opp())}’s move…`);
  }
  function endPanel() {
    const res = room.result || {}, w = res.winners || [], iWon = w.includes(seat), draw = !w.length;
    const WHY = { mate: 'by checkmate', resign: res.loser != null ? `${res.loser === seat ? 'You' : nm(res.loser)} resigned.` : 'by resignation', left: `${res.leaver != null ? nm(res.leaver) : 'Your friend'} left the game.`,
      agreed: 'You both agreed to a draw.', stalemate: 'Stalemate: no legal moves, but no check.', fifty: '50 moves without a capture or pawn move.', material: 'Not enough pieces left to checkmate.', repetition: 'The same position came up three times.' };
    const why = res.why === 'mate' ? (iWon ? 'You won by checkmate.' : `${nm(w[0])} won by checkmate.`) : WHY[res.why] || '';
    const here = room.players.filter(p => !p.left).length;
    $('#cfE').innerHTML = `<div class="cf-end" role="status"><img src="/play-preview/img/logo.png" alt=""><h2>${draw ? 'It’s a draw' : iWon ? 'You win!' : `${esc(nm(w[0]))} wins!`}</h2><p>${esc(why)}</p><div class="acts">${here >= 2 ? '<button class="btn" id="cfRe">Play again</button>' : ''}<button class="btn line" id="cfX">${here >= 2 ? 'Leave' : 'New game'}</button></div>${here >= 2 ? '<p style="margin:10px 0 0;font-size:13px">Play again swaps colors.</p>' : ''}</div>`;
    const re = $('#cfRe'); if (re) re.onclick = () => { re.disabled = true; client.rematch(); };
    $('#cfX').onclick = () => client.leave();
    ctx.status(draw ? 'Draw. Just for fun, no points.' : iWon ? 'You win! Just for fun, no points.' : `${nm(w[0])} wins.`);
  }
  async function send(a) { if (busy) return; busy = true; const r = await client.act(a); busy = false; if (!r.ok && r.msg) ctx.status(r.msg); render(); if (room && room.status === 'over') endPanel(); return r; }
  function choosePromo(ms, cb) { const pr = $('#cfPro2'), w = mine() === 'w'; pr.innerHTML = '<h3>Promote to</h3><div class="cf-pro">' + 'qrbn'.split('').map(t => `<button data-pr="${t}" aria-label="${{ q: 'Queen', r: 'Rook', b: 'Bishop', n: 'Knight' }[t]}">${piece(t, w)}</button>`).join('') + '</div>';
    pr.querySelectorAll('[data-pr]').forEach(b => b.addEventListener('click', () => { pr.innerHTML = ''; cb(ms.find(m => m.pr === b.dataset.pr)); })); }
  function go(m) { sel = -1; targets = []; const v0 = v, b = v.b.slice(); b[m.t] = b[m.f]; b[m.f] = null; v = { ...v, b, turn: v.turn === 'w' ? 'b' : 'w', last: { f: m.f, t: m.t } }; drawBoard(); send({ type: 'move', f: m.f, t: m.t, pr: m.pr || null }).then(r => { if (r && !r.ok && false) { } if (r && !r.ok) { v = v0; render(); } }); }
  const ghostOf = c => { const p = c.querySelector('.pc'); if (!p) return null; const r = c.getBoundingClientRect(), g = document.createElement('div'); g.style.cssText = `width:${r.width}px;height:${r.height}px;padding:${r.width * .06}px;box-sizing:border-box;filter:drop-shadow(0 8px 10px rgba(0,0,0,.35))`; g.innerHTML = p.innerHTML; return g; };
  function onSq(b, kind) {
    if (!v || busy || !myTurn()) return; const i = +b.dataset.sq;
    if (kind === 'tap' || (kind === 'key' && i === sel)) { sel = -1; targets = []; drawBoard(); return; }
    const ms = targets.filter(m => m.t === i);
    if (ms.length) { if (ms.length > 1) { choosePromo(ms, go); return; } go(ms[0]); return; }
    if (kind === 'drop') return;
    const p = v.b[i], w = mine() === 'w'; if (p && (p === p.toUpperCase()) === w) { sel = i; const s = st(); targets = legal(s).filter(m => m.f === i); } else { sel = -1; targets = []; } $('#cfPro2').innerHTML = ''; drawBoard();
  }
  const offTouch = tapDrag(BD, 'button[data-sq]', onSq, { isSel: b => +b.dataset.sq === sel && sel >= 0, ghost: ghostOf });
  $('#cfDr').onclick = () => send({ type: 'draw' });
  $('#cfRs').onclick = () => { const b = $('#cfRs'); if (Date.now() - (b._arm || 0) > 3000) { b._arm = Date.now(); b.textContent = 'Tap again to resign'; setTimeout(() => { if (b.isConnected) b.textContent = 'Resign'; }, 3000); return; } b.textContent = 'Resign'; send({ type: 'resign' }); };
  $('#cfLv').onclick = () => { const b = $('#cfLv'); if (Date.now() - leaveArm > 3000) { leaveArm = Date.now(); b.textContent = 'Tap again to leave'; setTimeout(() => { if (b.isConnected) b.textContent = 'Leave game'; }, 3000); return; } client.leave(); };
  function update(r) {
    room = r; if (!r.view) return; v = r.view; seat = r.seat; flip = v.mine === 'b';
    if (v.ply !== lastPly) { sel = -1; targets = []; $('#cfPro2').innerHTML = ''; lastPly = v.ply; }
    if (r.status === 'over') { $('.cf-acts').style.display = 'none'; render(); endPanel(); return; }
    $('#cfE').innerHTML = ''; render();
  }
  return { update, destroy() { offTouch && offTouch(); }, room: () => room, view: () => v };
}

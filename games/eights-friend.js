// Crazy Eights on 2-4 devices (twodev2-cards1, Tab for Ushey): one phone or iPad hosts, the others join with the 4-digit code.
// The server (rooms.mjs + rooms-eights.mjs) deals, keeps every hand private and checks every move. Card art comes from eights.js (E).
export function mountFriend(stage, ctx, E) {
  const V = new URLSearchParams(import.meta.url.split('?')[1] || '').get('v') || '';
  stage.innerHTML = `<div id="efLobby"></div><div id="efGame" style="display:none"></div>`;
  const LB = stage.querySelector('#efLobby'), GM = stage.querySelector('#efGame');
  let client = null, L = null, G = null, dead = false;
  import('/play-preview/rooms.js' + (V ? '?v=' + V : '')).then(RM => {
    if (dead) return; client = RM.roomClient('eights');
    L = RM.lobby(LB, client, { game: 'eights', gameName: 'Crazy Eights', sizes: [2, 3, 4], variant: ctx.variant.id, status: ctx.status });
    client.on(r => {
      if (dead) return;
      const inGame = r && r.ok && (r.role === 'host' || r.role === 'player') && (r.status === 'playing' || r.status === 'over');
      if (inGame) { if (!G) { L.hide(); GM.style.display = ''; G = game(GM, ctx, client, E); } G.update(r); }
      else { if (G) { G.destroy(); G = null; GM.style.display = 'none'; GM.innerHTML = ''; } L.show(); L.draw(r); }
    });
    client.resume();
  }).catch(e => { console.error(e); LB.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; });
  stage._ef = { friend: () => ({ client, game: G }) };
  return { destroy() { dead = true; G && G.destroy(); client && client.stop(); } };
}
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const SN = ['spades', 'hearts', 'diamonds', 'clubs'], RN = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'], EIGHT = 6;
function game(stage, ctx, client, E) {
  const { CARD_CSS, cardFace, cardSpan, cardBack, suitSvg } = E;
  let room = null, v = null, me = 0, busy = false, leaveArm = 0, shown = -1, dead = false, pick = null, lastTop = -1, flash = '';
  stage.innerHTML = `<style>${CARD_CSS}
  @media (max-width:520px){#status{padding-right:60px;line-height:1.3}}
  .ef{--cw:clamp(46px,calc((100vw - 60px) / 7),66px);display:grid;grid-template-columns:1fr 2.2fr 1fr;grid-template-rows:auto auto auto;gap:8px;padding:12px 10px 14px}
  @media (min-width:700px){.ef{--cw:clamp(54px,min(7vw,8.6vh),84px)}}
  .ef-seat{display:flex;flex-direction:column;align-items:center;gap:4px;justify-content:center;text-align:center;font-size:13px;font-weight:700;min-width:0}
  .ef-seat .who{white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}.ef-seat.turn .who{background:#0d1517;border-radius:999px;padding:3px 10px}
  .ef-seat .fan{display:flex;max-width:150px}.ef-seat .fan .ck{--w:22px}.ef-seat .fan .ck+.ck{margin-left:-17px}
  .ef-seat .one{background:#fff;color:#014b54;border-radius:999px;padding:1px 8px;font-size:12px;font-weight:800}
  .ef-seat .off{display:inline-block;width:7px;height:7px;border-radius:50%;background:#ffb3b3;margin-left:5px;vertical-align:middle}
  .ef-n{grid-column:2;grid-row:1}.ef-w{grid-column:1;grid-row:2}.ef-e{grid-column:3;grid-row:2}
  .ef-mid{grid-column:2;grid-row:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;min-height:calc(var(--cw) * 2.5)}
  .ef-piles{display:flex;gap:clamp(16px,4vw,40px);align-items:center}.ef-piles .ck{--w:calc(var(--cw) * 1.15)}
  .ef-stock{position:relative;border:0;background:none;padding:0;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;border-radius:10px}
  .ef-stock .ck{cursor:pointer}.ef-stock .n{position:absolute;right:-8px;top:-8px;background:#fff;color:#014b54;border-radius:999px;font-weight:800;font-size:12px;padding:2px 7px;box-shadow:0 1px 3px rgba(0,0,0,.3)}
  .ef-stock.go .ck{box-shadow:0 0 0 3px #fff,0 0 16px #fff}.ef-stock:disabled{cursor:default}
  .ef-suit{display:flex;align-items:center;gap:6px;background:#fff;color:#0d1517;border-radius:999px;padding:4px 12px 4px 8px;font-weight:800;font-size:14px;box-shadow:0 2px 6px rgba(0,0,0,.2);white-space:nowrap}.ef-suit svg{width:20px;height:20px}.ef-suit.r{color:#017785}
  .ef-me{grid-column:1 / 4;grid-row:3;display:flex;flex-direction:column;gap:8px;align-items:center}
  .ef-hand{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 5px;max-width:calc(var(--cw) * 7 + 40px);min-height:calc(var(--cw) * 1.4);padding-top:6px}
  @media (min-width:700px){.ef-hand{max-width:min(100%,calc(var(--cw) * 11 + 60px))}}
  .ef-hand.many{gap:8px 0}.ef-hand.many .ck+.ck{margin-left:calc(var(--cw) * -.28)}
  .ef-bar{display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;min-height:46px;font-weight:700;text-align:center}
  .ef-pick{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
  .ef-pick button{width:60px;height:60px;border-radius:18px;border:0;background:#fff;color:#0d1517;display:grid;place-items:center;cursor:pointer;box-shadow:0 2px 0 rgba(0,0,0,.18);touch-action:manipulation}.ef-pick button.r{color:#017785}.ef-pick button svg{width:32px;height:32px;pointer-events:none}
  .ef-foot{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin:10px 2px 0;font-weight:700;color:var(--muted);font-size:13px}
  .ef-end{background:#fff;border-radius:20px;box-shadow:0 10px 30px rgba(1,60,68,.14);border:1px solid var(--line);padding:18px;text-align:center;margin:0 0 12px}.ef-end img{height:30px}.ef-end h2{font-size:28px;margin:6px 0 2px}.ef-end p{color:var(--muted);font-weight:700;margin:0 0 12px}.ef-end .acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
  @media (max-width:699px){.ef{gap:6px;padding:10px 8px 12px}.ef-seat{font-size:12px}.ef-seat .fan .ck{--w:17px}.ef-seat .fan .ck+.ck{margin-left:-13px}.ef-n{flex-direction:row;flex-wrap:wrap;gap:6px}.ef-mid{min-height:calc(var(--cw) * 2.2)}.ef-suit{font-size:12.5px}}
  </style><div id="efE"></div><div class="felt ef">
    <div class="ef-seat ef-n" id="efs2"></div><div class="ef-seat ef-w" id="efs1"></div><div class="ef-seat ef-e" id="efs3"></div>
    <div class="ef-mid" id="efM"></div>
    <div class="ef-me"><div class="ef-seat" id="efs0"></div><div class="ef-bar" id="efBar"></div><div class="ef-hand" id="efH" aria-label="Your hand"></div></div></div>
    <div class="ef-foot"><span id="efC">Just for fun · no points</span><button class="btn sm line" id="efL">Leave game</button></div>`;
  const $ = s => stage.querySelector(s);
  const pl = p => room.players.find(x => x.seat === p), plain = p => (pl(p) || {}).name || 'Player ' + (p + 1), nameOf = p => p === me ? 'You' : plain(p);
  const slot = p => { const n = v.n, rel = (p - me + n) % n; return n === 2 ? [0, 2][rel] : n === 3 ? [0, 1, 3][rel] : rel; };   // 0 bottom, 1 left, 2 top, 3 right
  const myTurn = () => room.status === 'playing' && v.turn === me && !busy && pick == null;
  function paint() {
    if (!v) return; const over = room.status === 'over';
    for (let s = 0; s < 4; s++) $('#efs' + s).innerHTML = '';
    for (let p = 0; p < v.n; p++) { const s = slot(p), el = $('#efs' + s), P = pl(p), h = v.counts[p];
      el.classList.toggle('turn', !over && v.turn === p);
      el.innerHTML = `<span class="who">${esc(s ? nameOf(p) : 'You')}${P && !P.you && !P.online && !P.left ? '<span class="off" title="not connected"></span>' : ''}</span>${s ? `<span class="fan">${Array.from({ length: Math.min(h, 12) }, () => cardBack()).join('')}</span><span>${P && P.left ? 'left' : `${h} card${h === 1 ? '' : 's'}`}${h === 1 ? ' <span class="one">Last card!</span>' : ''}</span>` : ''}`; }
    const t = v.top, anim = t !== lastTop, mine = myTurn();
    $('#efM').innerHTML = `<div class="ef-piles"><button class="ef-stock${mine && v.canDraw && !v.legal.length ? ' go' : ''}" id="efStock" aria-label="Draw a card" ${mine && v.canDraw ? '' : 'disabled'}>${v.stock || v.canRefill ? cardBack() : '<span class="ck dn" style="opacity:.25"></span>'}<span class="n">${v.stock}</span></button>${cardSpan(t, anim ? 'in' : '')}</div>
      <span class="ef-suit${v.suit === 1 || v.suit === 2 ? ' r' : ''}">${suitSvg(v.suit)}${t % 13 === EIGHT ? 'Eight: play ' + SN[v.suit] : 'Match ' + SN[v.suit] + ' or ' + RN[t % 13]}</span>`;
    lastTop = t;
    const H = $('#efH'), L = mine ? new Set(v.legal) : null; H.classList.toggle('many', v.hand.length > 14);
    H.innerHTML = v.hand.map(c => cardFace(c, (L && !L.has(c) ? 'no' : '') + (v.drew === c || pick === c ? ' sel' : ''), L && !L.has(c) ? 'aria-disabled="true"' : '')).join('');
    paintBar();
    $('#efC').textContent = over ? '' : room.players.some(p => !p.you && !p.online && !p.left) ? 'Waiting for a friend to reconnect…' : `Game ${room.code} · just for fun · no points`;
  }
  function paintBar() {
    const B = $('#efBar'); if (room.status === 'over') { B.innerHTML = ''; return; }
    if (pick != null) { B.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;gap:8px"><b>Pick the new suit</b><div class="ef-pick">${[0, 1, 2, 3].map(s => `<button data-suit="${s}" class="${s === 1 || s === 2 ? 'r' : ''}" aria-label="${SN[s]}">${suitSvg(s)}</button>`).join('')}</div></div>`; ctx.status('Crazy eight! Pick the new suit.'); return; }
    if (v.turn !== me) { B.innerHTML = ''; ctx.status(flash || `${plain(v.turn)}’s turn…`); return; }
    B.innerHTML = v.canPass ? `<button class="fb alt" id="efPass">${v.drew != null ? 'Pass' : 'Pass (no cards left to draw)'}</button>` : '';
    const t = v.top;
    ctx.status((flash ? flash + ' ' : '') + (v.drew != null ? (v.legal.length ? 'You drew a card you can play. Play it or tap Pass.' : 'No luck. Tap Pass.') : v.legal.length ? `Your turn: play a ${SN[v.suit].slice(0, -1)}, a ${RN[t % 13]}, or an 8.` : 'No match: tap the stock to draw a card.'));
  }
  function endPanel() {
    const res = room.result || {}, w = res.winners || [], here = room.players.filter(p => !p.left).length;
    const title = res.why === 'left' ? 'Game over' : w.includes(me) ? 'You win!' : `${esc(w.map(plain).join(' & '))} win${w.length > 1 ? '' : 's'}!`;
    const why = res.why === 'left' ? `${esc(room.players.find(p => p.seat === res.leaver)?.name || 'Your friend')} left the game.` : res.why === 'blocked' ? 'Nobody could play and the stock ran out: fewest points in hand wins.' : `${esc(w.includes(me) ? 'You' : plain(w[0]))} went out first.`;
    const left = res.why !== 'left' && v.counts ? ' ' + Array.from({ length: v.n }, (_, p) => p).filter(p => !w.includes(p)).map(p => `${nameOf(p)}: ${v.counts[p]} card${v.counts[p] === 1 ? '' : 's'} left`).join(' · ') : '';
    $('#efE').innerHTML = `<div class="ef-end" role="status"><img src="/play-preview/img/logo.png" alt=""><h2>${title}</h2><p>${why}${esc(left)}</p><div class="acts">${here >= 2 ? '<button class="btn" id="efRe">Play again</button>' : ''}<button class="btn line" id="efX">${here >= 2 ? 'Leave' : 'New game'}</button></div></div>`;
    const re = $('#efRe'); if (re) re.onclick = () => { re.disabled = true; client.rematch(); };
    $('#efX').onclick = () => client.leave(); $('#efL').style.display = 'none';
    ctx.status((w.includes(me) ? 'You win! ' : 'Game over. ') + 'Just for fun, no points.');
  }
  async function send(a) { if (busy) return; busy = true; paint(); const r = await client.act(a); busy = false; if (!r.ok && r.msg) ctx.status(r.msg); else paint(); return r; }
  stage.addEventListener('click', e => {
    if (!v || room.status !== 'playing') return;
    const sb = e.target.closest('[data-suit]'); if (sb && pick != null) { const c = pick; pick = null; send({ type: 'play', c, suit: +sb.dataset.suit }); return; }
    if (pick != null) return;
    if (e.target.closest('#efStock')) { if (myTurn() && v.canDraw) send({ type: 'draw' }); return; }
    if (e.target.closest('#efPass')) { if (myTurn() && v.canPass) send({ type: 'pass' }); return; }
    const el = e.target.closest('#efH .ck'); if (!el || !myTurn()) return; const c = +el.dataset.c;
    if (!v.legal.includes(c)) { el.classList.add('sh'); setTimeout(() => el.classList.remove('sh'), 260); ctx.status(v.drew != null ? 'You can only play the card you just drew, or tap Pass.' : `That doesn’t match. Play a ${SN[v.suit].slice(0, -1)}, a ${RN[v.top % 13]}, or an 8.`); return; }
    if (c % 13 === EIGHT) { pick = c; paint(); return; }
    send({ type: 'play', c });
  });
  $('#efL').onclick = () => { const b = $('#efL'); if (Date.now() - leaveArm > 3000) { leaveArm = Date.now(); b.textContent = 'Tap again to leave'; setTimeout(() => { if (b.isConnected) b.textContent = 'Leave game'; }, 3000); return; } client.leave(); };
  function update(r) {
    room = r; if (!r.view) return; const nv = r.view;
    const fresh = !v || nv.evn < shown; flash = '';
    if (!fresh) { const ne = nv.ev.filter(x => x.n > shown && x.p !== nv.me); const last = ne[ne.length - 1];
      if (last) { const who = (room.players.find(x => x.seat === last.p) || {}).name || 'Your friend';
        flash = last.k === 'draw' ? `${who} drew a card.` : last.k === 'pass' ? `${who} passed.` : last.k === 'play' && last.c % 13 === EIGHT ? `${who} played an 8 and picked ${SN[last.s]}.` : last.k === 'reshuffle' ? 'The pile was shuffled into a new stock.' : ''; } }
    shown = nv.evn; v = nv; me = v.me; if (v.turn !== me) pick = null;
    if (r.status === 'over') { paint(); endPanel(); return; }
    $('#efE').innerHTML = ''; $('#efL').style.display = ''; paint();
  }
  return { update, destroy() { dead = true; }, room: () => room, view: () => v, idle: () => !busy && !dead };
}

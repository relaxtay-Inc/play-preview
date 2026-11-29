// Spades on 2-4 devices (twodev-20261108, Tab for Ushey): one phone or iPad hosts, the others join with the 4-digit code.
// The server (rooms.mjs + rooms-spades.mjs) deals, keeps every hand private, checks each bid and card, and plays the Relaxtay seats.
// Loaded by spades.js for the variant { friend: true }; the card art comes from spades.js (E).
export function mountFriend(stage, ctx, E) {
  const V = new URLSearchParams(import.meta.url.split('?')[1] || '').get('v') || '';
  stage.innerHTML = `<div id="sfLobby"></div><div id="sfGame" style="display:none"></div>`;
  const LB = stage.querySelector('#sfLobby'), GM = stage.querySelector('#sfGame');
  let client = null, L = null, G = null, dead = false;
  import('/play-preview/rooms.js' + (V ? '?v=' + V : '')).then(RM => {
    if (dead) return; client = RM.roomClient('spades');
    L = RM.lobby(LB, client, { game: 'spades', gameName: 'Spades', sizes: [2, 3, 4], variant: ctx.variant.id, status: ctx.status });
    client.on(r => {
      if (dead) return;
      const inGame = r && r.ok && (r.role === 'host' || r.role === 'player') && (r.status === 'playing' || r.status === 'over');
      if (inGame) { if (!G) { L.hide(); GM.style.display = ''; G = game(GM, ctx, client, E); } G.update(r); }
      else { if (G) { G.destroy(); G = null; GM.style.display = 'none'; GM.innerHTML = ''; } L.show(); L.draw(r); }
    });
    client.resume();
  }).catch(e => { console.error(e); LB.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; });
  stage._sp = { friend: () => ({ client, game: G }) };
  return { destroy() { dead = true; G && G.destroy(); client && client.stop(); } };
}
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function game(stage, ctx, client, E) {
  const { CARD_CSS, cardFace, cardSpan, cardBack, LOGO_PILL } = E;
  let room = null, v = null, me = 0, busy = false, leaveArm = 0, shown = -1, q = [], dispTrick = [], animT = null, dead = false, lastGame = null;
  stage.innerHTML = `<style>${CARD_CSS}
  @media (max-width:520px){#status{padding-right:60px;line-height:1.3}}
  .sf{--cw:clamp(44px,calc((100vw - 56px) / 7),62px);--mw:clamp(44px,calc((100vw - 60px) / 6.4),62px);display:grid;grid-template-columns:1fr 2.2fr 1fr;grid-template-rows:auto auto auto auto;gap:6px;padding:10px 8px 12px}
  @media (min-width:700px){.sf{--cw:clamp(46px,calc((min(100vw,1100px) - 110px) / 13.4),72px);--mw:clamp(48px,7.4vh,74px);gap:6px}}
  .sf-score{grid-column:1 / 4;display:flex;gap:6px;justify-content:center;flex-wrap:wrap}
  .sf-team{background:rgba(0,0,0,.26);border-radius:14px;padding:4px 10px;font-size:12.5px;font-weight:700;display:flex;gap:6px;align-items:baseline;white-space:nowrap}.sf-team b{font-size:16px}.sf-team.us{background:#fff;color:#014b54}.sf-team .bg{opacity:.75}
  .sf-seat{display:flex;flex-direction:column;align-items:center;gap:3px;justify-content:center;text-align:center;font-size:12.5px;font-weight:700;min-width:0}
  .sf-seat .who{white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}.sf-seat.turn .who{background:#0d1517;border-radius:999px;padding:3px 10px}
  .sf-seat .fan{display:flex}.sf-seat .fan .ck{--w:20px}.sf-seat .fan .ck+.ck{margin-left:-15px}
  .sf-seat .bt{background:rgba(0,0,0,.28);border-radius:999px;padding:2px 8px;font-size:11.5px;white-space:nowrap}.sf-seat .tag{font-size:10.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;opacity:.85}
  .sf-seat .off{display:inline-block;width:7px;height:7px;border-radius:50%;background:#ffb3b3;margin-left:5px;vertical-align:middle}
  .sf-n{grid-column:2;grid-row:2}.sf-w{grid-column:1;grid-row:3}.sf-e{grid-column:3;grid-row:3}
  .sf-mid{grid-column:2;grid-row:3;position:relative;min-height:calc(var(--mw)*3.3)}
  .sf-mid .ck{position:absolute;--w:var(--mw);left:50%;top:50%;margin:calc(var(--mw)*-.7) 0 0 calc(var(--mw)*-.5);transition:transform .35s,opacity .35s}
  .sf-mid .q0{transform:translateY(calc(var(--mw)*.85))}.sf-mid .q2{transform:translateY(calc(var(--mw)*-.85))}.sf-mid .q1{transform:translateX(calc(var(--mw)*-1.1))}.sf-mid .q3{transform:translateX(calc(var(--mw)*1.1))}
  .sf-mid .ck.go0{transform:translateY(300%);opacity:0}.sf-mid .ck.go2{transform:translateY(-300%);opacity:0}.sf-mid .ck.go1{transform:translateX(-300%);opacity:0}.sf-mid .ck.go3{transform:translateX(300%);opacity:0}
  .sf-mid .logo{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:6px}.sf-mid .logo small{font-weight:800;font-size:12px;opacity:.9;white-space:nowrap}
  .sf-me{grid-column:1 / 4;display:flex;flex-direction:column;gap:6px;align-items:center;position:relative}
  .sf-hand{display:flex;flex-wrap:wrap;justify-content:center;gap:7px 4px;max-width:calc(var(--cw) * 7 + 36px)}@media (min-width:700px){.sf-hand{max-width:none;flex-wrap:nowrap;gap:4px}}
  .sf-bar{display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;min-height:40px;text-align:center}
  .sf-bids{display:grid;grid-template-columns:repeat(7,minmax(40px,1fr));gap:5px;max-width:420px}
  .sf.bidding .sf-mid{min-height:calc(var(--mw)*1.9)}
  @media (min-width:700px){.sf-mid{min-height:calc(var(--mw)*2.8)}}@media (min-width:700px) and (max-height:900px){.sf{--mw:clamp(42px,6.4vh,60px);--cw:clamp(42px,8vh,68px);gap:4px;padding-top:8px}.sf-mid{min-height:calc(var(--mw)*2.5)}.sf.bidding .sf-mid{min-height:calc(var(--mw)*1.6)}.sf-seat .tag{display:none}}
  .sf-bids button{min-height:44px;border-radius:13px;border:0;background:#fff;color:#014b54;font:800 16px Manrope,system-ui,sans-serif;cursor:pointer;touch-action:manipulation;box-shadow:0 2px 0 rgba(0,0,0,.18)}
  .sf-bids button.sug{background:#0d1517;color:#fff;box-shadow:0 0 0 3px #fff}.sf-bids button.nil{grid-column:span 2;font-size:14px}
  .sf-sum{background:#fff;color:#0d1517;border-radius:16px;padding:10px 12px;font-weight:700;font-size:13px;box-shadow:0 2px 10px rgba(0,0,0,.25);width:min(420px,100%)}
  .sf-sum table{border-collapse:collapse;width:100%}.sf-sum td{padding:2px 5px;text-align:right}.sf-sum td:first-child{text-align:left}.sf-sum tr.me{color:#017785}
  .sf-foot{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin:10px 2px 0;font-weight:700;color:var(--muted);font-size:13px}
  .sf-end{background:#fff;border-radius:20px;box-shadow:0 10px 30px rgba(1,60,68,.14);border:1px solid var(--line);padding:18px;text-align:center;margin:0 0 12px}.sf-end img{height:30px}.sf-end h2{font-size:28px;margin:6px 0 2px}.sf-end p{color:var(--muted);font-weight:700;margin:0 0 12px}.sf-end .acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}

  @media (max-width:699px){.sf{--cw:clamp(40px,calc((100vw - 50px) / 7.2),50px);--mw:clamp(40px,calc((100vw - 60px) / 7.4),48px);gap:4px;padding:8px 6px 10px}
    .sf-mid{min-height:calc(var(--mw)*2.65)}.sf-mid .q0{transform:translateY(calc(var(--mw)*.62))}.sf-mid .q2{transform:translateY(calc(var(--mw)*-.62))}.sf-mid .q1{transform:translateX(calc(var(--mw)*-1.05))}.sf-mid .q3{transform:translateX(calc(var(--mw)*1.05))}
    .sf-seat{gap:2px;font-size:12px}.sf-seat .tag{display:none}.sf-seat .fan .ck{--w:16px}.sf-seat .fan .ck+.ck{margin-left:-12.5px}.sf-n{flex-direction:row;flex-wrap:wrap;gap:6px}
    .sf-hand{gap:5px 3px}.sf-team{font-size:11.5px;padding:3px 8px}.sf-team b{font-size:14px}.sf-bids{grid-template-columns:repeat(8,minmax(0,1fr));gap:4px}.sf-bids button{min-height:40px;font-size:15px}.sf-bar .bq{display:none}.sf.bidding .sf-mid{min-height:calc(var(--mw)*1.5)}.sf-foot{margin-top:6px}.sf-me{gap:4px}.sf-mid .logo .rlogo{width:84px;height:26px}.sf-mid .logo small{font-size:11px}}
  </style><div id="sfE"></div><div class="felt sf">
    <div class="sf-score" id="sfS"></div>
    <div class="sf-seat sf-n" id="sfs2"></div><div class="sf-seat sf-w" id="sfs1"></div><div class="sf-seat sf-e" id="sfs3"></div>
    <div class="sf-mid" id="sfM"></div>
    <div class="sf-me"><div class="sf-seat" id="sfs0"></div><div class="sf-bar" id="sfBar"></div><div class="sf-hand" id="sfH" aria-label="Your hand"></div></div></div>
    <div class="sf-foot"><span id="sfC">Just for fun · no points</span><button class="btn sm line" id="sfL">Leave game</button></div>`;
  const $ = s => stage.querySelector(s);
  const seatOfPos = p => v.seatOf.indexOf(p), player = p => room.players.find(x => x.seat === seatOfPos(p));
  const nameOf = p => { if (!v.human[p] || seatOfPos(p) < 0) return v.ai[p] || 'Relaxtay ' + p; const pl = player(p); return pl ? (pl.you ? 'You' : pl.name) : 'Player'; };
  const plain = p => { const pl = v.human[p] && player(p); return pl ? pl.name : v.ai[p] || 'Relaxtay ' + p; };
  const teamName = t => t === me % 2 ? (v.n === 2 || v.n === 4 || v.n === 3 && t === 0 ? 'You & ' + nameOf((me + 2) % 4) : 'You') : nameOf(t) + ' & ' + nameOf(t + 2);
  const posQ = p => (p - me + 4) % 4;
  const animating = () => q.length > 0 || !!animT;
  const bidOf = t => v.bids[t] == null && v.bids[t + 2] == null ? null : (v.bids[t] || 0) + (v.bids[t + 2] || 0);
  function paint() {
    if (!v) return; const over = room.status === 'over', ut = me % 2; stage.querySelector('.sf').classList.toggle('bidding', v.phase === 'bid' && !animating() && !over);
    $('#sfS').innerHTML = [ut, 1 - ut].map(t => { const b = bidOf(t), k = v.taken[t] + v.taken[t + 2];
      return `<span class="sf-team${t === ut ? ' us' : ''}"><span>${esc(teamName(t))}</span> <b>${v.score[t]}</b>${v.phase !== 'sum' && b != null ? `<span>took ${k} of ${b}</span>` : ''}<span class="bg">bags ${v.bags[t]}</span></span>`; }).join('') + `<span class="sf-team">to ${v.target}</span>`;
    for (let pos = 0; pos < 4; pos++) { const p = (me + pos) % 4, el = $('#sfs' + pos), pl = v.human[p] ? player(p) : null;
      el.classList.toggle('turn', !over && !animating() && (v.phase === 'play' || v.phase === 'bid') && v.turn === p);
      const bt = v.bids[p] == null ? (v.phase === 'bid' ? 'bidding…' : '') : v.bids[p] === 0 ? `Nil · took ${v.taken[p]}` : `took ${v.taken[p]} of ${v.bids[p]}`;
      el.innerHTML = `<span class="who">${esc(pos ? nameOf(p) : 'You')}${pl && !pl.you && !pl.online && !pl.left ? '<span class="off" title="not connected"></span>' : ''}</span>${pos === 2 ? '<span class="tag">Partner</span>' : ''}${pos ? `<span class="fan">${Array.from({ length: Math.min(v.counts[p], 13) }, () => cardBack()).join('')}</span>` : ''}${bt ? `<span class="bt">${bt}</span>` : ''}`; }
    paintMid(); paintHand(); paintBar();
    $('#sfC').textContent = over ? '' : room.players.some(p => !p.you && !p.online && !p.left) ? 'Waiting for a friend to reconnect…' : `Game ${room.code} · just for fun · no points`;
  }
  function paintMid() {
    if (v.phase === 'sum' && !animating() && v.sum) { const s = v.sum, ut = me % 2;
      $('#sfM').innerHTML = `<div class="sf-sum" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(320px,96%)"><div style="margin-bottom:6px">Hand ${s.hand}${s.notes.length ? ' · ' + esc(s.notes.join(' · ')) : ''}</div><table>${[ut, 1 - ut].map(t => `<tr class="${t === ut ? 'me' : ''}"><td>${esc(teamName(t))}</td><td>bid ${s.bids[t]}</td><td>took ${s.took[t]}</td><td>${s.add[t] >= 0 ? '+' : ''}${s.add[t]}</td><td><b>${v.score[t]}</b></td></tr>`).join('')}</table></div>`; return; }
    $('#sfM').innerHTML = (dispTrick.length ? '' : `<span class="logo">${LOGO_PILL}<small>${v.broken ? 'Spades are broken' : 'Spades not broken yet'}</small></span>`) + dispTrick.map(t => cardSpan(t.c, 'q' + posQ(t.p))).join('');
  }
  const myPlay = () => room.status === 'playing' && v.phase === 'play' && v.turn === me && !animating() && !busy;
  function paintHand() { const L = myPlay() ? new Set(v.legal) : null; $('#sfH').innerHTML = (v.phase === 'sum' && !animating() ? [] : v.hand).map(c => cardFace(c, L && !L.has(c) ? 'no' : '', L && !L.has(c) ? 'aria-disabled="true"' : '')).join(''); }
  function paintBar() {
    const B = $('#sfBar'), over = room.status === 'over';
    if (over) { B.innerHTML = ''; return; }
    if (animating()) { B.innerHTML = ''; return; }
    if (v.phase === 'bid' && v.turn === me) {
      const part = (me + 2) % 4, pb = v.bids[part] == null ? '' : ` ${nameOf(part)} bid ${v.bids[part] === 0 ? 'Nil' : v.bids[part]}.`;
      B.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;gap:6px"><b class="bq">How many tricks will you take?</b><div class="sf-bids"><button class="nil" data-bid="0">Nil</button>${Array.from({ length: 13 }, (_, i) => `<button data-bid="${i + 1}" class="${i + 1 === v.suggest ? 'sug' : ''}">${i + 1}</button>`).join('')}</div></div>`;
      ctx.status(`Your bid. Suggested: ${v.suggest}.${pb}`); return; }
    if (v.phase === 'sum') { const iReady = v.ready.includes(me), wait = v.seatOf.filter(p => v.human[p] && !v.ready.includes(p) && p !== me).map(plain);
      B.innerHTML = iReady ? `<span>Waiting for ${esc(wait.join(' & ') || 'the others')}…</span>` : '<button class="fb alt" id="sfNext">Next hand</button>';
      ctx.status(`Hand ${v.handNo} done. First team to ${v.target} wins.`); return; }
    B.innerHTML = '';
    if (v.phase === 'bid') ctx.status(`${plain(v.turn)} is bidding…`);
    else if (v.turn === me) ctx.status(dispTrick.length ? 'Your turn: follow suit if you can.' : v.broken ? 'Your lead: tap a card.' : 'Your lead (no spades yet).');
    else ctx.status(`${plain(v.turn)} is playing…`);
  }
  // events from the server are shown one at a time, so Relaxtay's cards land one by one and a full trick stays up for a moment
  function pump() {
    if (dead || animT) return; const e = q.shift(); if (!e) { dispTrick = v.trick.slice(); paint(); if (room.status === 'over') endPanel(); return; }
    if (e.k === 'play') { dispTrick.push({ p: e.p, c: e.c }); paint(); animT = setTimeout(() => { animT = null; pump(); }, e.p === me ? 120 : 480); return; }
    if (e.k === 'take') { paint(); ctx.status(`${e.p === me ? 'You take' : plain(e.p) + ' takes'} the trick.`); animT = setTimeout(() => { stage.querySelectorAll('.sf-mid .ck').forEach(el => el.classList.add('go' + posQ(e.p))); animT = setTimeout(() => { animT = null; dispTrick = []; pump(); }, 420); }, 800); return; }
    if (e.k === 'bid') { if (e.p !== me) ctx.status(`${plain(e.p)} bids ${e.b === 0 ? 'Nil' : e.b}.`); animT = setTimeout(() => { animT = null; pump(); }, e.p === me ? 0 : 300); return; }
    pump();
  }
  function endPanel() {
    const res = room.result || {}, S = v.score, ut = me % 2, iWon = (res.winners || []).includes(room.seat), wt = res.team != null ? res.team : (S[0] > S[1] ? 0 : 1);
    const here = room.players.filter(p => !p.left).length, line = `${teamName(ut)} ${S[ut]} · ${teamName(1 - ut)} ${S[1 - ut]}`;
    const head = res.why === 'left' ? `${res.leaver != null ? esc(room.players.find(p => p.seat === res.leaver)?.name || 'Your friend') : 'Your friend'} left the game.` : esc(line);
    const title = res.why === 'left' ? 'Game over' : wt === ut ? 'Your team wins!' : `${esc(teamName(1 - ut))} win${/&/.test(teamName(1 - ut)) ? '' : 's'}!`;
    $('#sfE').innerHTML = `<div class="sf-end" role="status"><img src="/play-preview/img/logo.png" alt=""><h2>${title}</h2><p>${head}</p><div class="acts">${here >= 2 ? '<button class="btn" id="sfRe">Play again</button>' : ''}<button class="btn line" id="sfX">${here >= 2 ? 'Leave' : 'New game'}</button></div></div>`;
    const re = $('#sfRe'); if (re) re.onclick = () => { re.disabled = true; client.rematch(); };
    $('#sfX').onclick = () => client.leave(); $('#sfL').style.display = 'none';
    ctx.status((wt === ut ? 'Your team wins! ' : 'Game over. ') + 'Just for fun, no points.');
    void iWon;
  }
  async function send(a) { if (busy) return; busy = true; paintHand(); const r = await client.act(a); busy = false; if (!r.ok && r.msg) ctx.status(r.msg); if (!animating()) paint(); return r; }
  stage.addEventListener('click', e => {
    if (!v || room.status !== 'playing') return;
    if (e.target.closest('#sfNext')) { send({ type: 'next' }); return; }
    const bb = e.target.closest('[data-bid]'); if (bb && v.phase === 'bid' && v.turn === me && !busy && !animating()) { $('#sfBar').innerHTML = ''; send({ type: 'bid', bid: +bb.dataset.bid }); return; }
    const el = e.target.closest('#sfH .ck'); if (!el || !myPlay()) return; const c = +el.dataset.c;
    if (!v.legal.includes(c)) { el.classList.add('sh'); setTimeout(() => el.classList.remove('sh'), 260); ctx.status(dispTrick.length ? 'You must follow the suit that was led.' : 'Spades are not broken yet: lead another suit.'); return; }
    send({ type: 'play', c });
  });
  $('#sfL').onclick = () => { const b = $('#sfL'); if (Date.now() - leaveArm > 3000) { leaveArm = Date.now(); b.textContent = 'Tap again to leave'; setTimeout(() => { if (b.isConnected) b.textContent = 'Leave game'; }, 3000); return; } client.leave(); };
  function update(r) {
    room = r; if (!r.view) return; const nv = r.view, fresh = !v || shown < 0 || nv.evn < shown || lastGame !== r.ver && nv.handNo === 1 && nv.evn < (v ? v.evn : 0);
    v = nv; me = v.me;
    if (fresh) { shown = v.evn; q = []; dispTrick = v.trick.slice(); clearTimeout(animT); animT = null; }
    else { const newEv = v.ev.filter(e => e.n > shown); if (newEv.length) { shown = newEv[newEv.length - 1].n; q.push(...newEv); } }
    lastGame = r.ver;
    if (r.status === 'over' && !animating()) { $('#sfE').innerHTML || paint(); endPanel(); return; }
    if (r.status === 'playing') { $('#sfE').innerHTML = ''; $('#sfL').style.display = ''; }
    if (!animating()) { dispTrick = v.trick.slice(); paint(); } else if (!animT) pump(); else paint();
    if (!animT && q.length) pump();
  }
  return { update, destroy() { dead = true; clearTimeout(animT); }, room: () => room, view: () => v, idle: () => !animating() && !busy };
}

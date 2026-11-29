// Blackjack on 2-4 devices (twodev2-cards2, Tab for Ushey): one phone or iPad hosts, the others join with the 4-digit code.
// Everyone plays their own hand against the same Relaxtay dealer; the server (rooms-blackjack.mjs) holds the shoe, hides the
// dealer's hole card and checks every bet and move. Play chips only. Loaded by blackjack.js for the variant { friend: true }.
const GAME = 'blackjack', GAME_NAME = 'Blackjack', SIZES = [2, 3, 4];

export function mountFriend(stage, ctx, E) {
  const V = new URLSearchParams(import.meta.url.split('?')[1] || '').get('v') || '';
  stage.innerHTML = `<div id="cfLobby"></div><div id="cfGame" style="display:none"></div>`;
  const LB = stage.querySelector('#cfLobby'), GM = stage.querySelector('#cfGame');
  let client = null, L = null, G = null, dead = false;
  import('/play-preview/rooms.js' + (V ? '?v=' + V : '')).then(RM => {
    if (dead) return; client = RM.roomClient(GAME);
    L = RM.lobby(LB, client, { game: GAME, gameName: GAME_NAME, sizes: SIZES, variant: ctx.variant.id, status: ctx.status, roomOpts: typeof ROOM_OPTS === 'function' ? (n => ROOM_OPTS(ctx, n, LB)) : undefined });
    client.on(r => {
      if (dead) return;
      const inGame = r && r.ok && (r.role === 'host' || r.role === 'player') && (r.status === 'playing' || r.status === 'over');
      if (inGame) { if (!G) { L.hide(); GM.style.display = ''; G = game(GM, ctx, client, E); } G.update(r); }
      else { if (G) { G.destroy(); G = null; GM.style.display = 'none'; GM.innerHTML = ''; } L.show(); L.draw(r); if (typeof LOBBY_EXTRA === 'function') LOBBY_EXTRA(LB, ctx, r); }
    });
    client.resume();
  }).catch(e => { console.error(e); LB.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; });
  stage._cf = { friend: () => ({ client, game: G }) };
  return { destroy() { dead = true; G && G.destroy(); client && client.stop(); } };
}
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const END_CSS = `.cf-foot{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin:10px 2px 0;font-weight:700;color:var(--muted);font-size:13px}
.cf-end{background:#fff;border-radius:20px;box-shadow:0 10px 30px rgba(1,60,68,.14);border:1px solid var(--line);padding:16px;text-align:center;margin:0 0 12px}.cf-end img{height:30px}.cf-end h2{font-size:26px;margin:6px 0 2px}.cf-end p{color:var(--muted);font-weight:700;margin:0 0 12px}.cf-end .acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.cf-off{display:inline-block;width:7px;height:7px;border-radius:50%;background:#ffb3b3;margin-left:5px;vertical-align:middle}`;
// shared bits for the game view: footer with Leave (tap twice), end panel with Play again / Leave, "friend offline" note
function shell(stage, client, room, $) {
  let leaveArm = 0;
  const foot = () => { const r = room(); const el = $('#cfC'); if (!el || !r) return; el.textContent = r.status === 'over' ? '' : r.players.some(p => !p.you && !p.online && !p.left) ? 'Waiting for a friend to reconnect…' : `Game ${r.code} · just for fun · no points`; };
  $('#cfL').onclick = () => { const b = $('#cfL'); if (Date.now() - leaveArm > 3000) { leaveArm = Date.now(); b.textContent = 'Tap again to leave'; setTimeout(() => { if (b.isConnected) b.textContent = 'Leave game'; }, 3000); return; } client.leave(); };
  const end = (title, line, ctx) => { const r = room(), res = r.result || {}, here = r.players.filter(p => !p.left).length;
    const head = res.why === 'left' ? `${esc((r.players.find(p => p.seat === res.leaver) || {}).name || 'Your friend')} left the game.` : esc(line);
    $('#cfE').innerHTML = `<div class="cf-end" role="status"><img src="/play-preview/img/logo.png" alt=""><h2>${res.why === 'left' ? 'Game over' : esc(title)}</h2><p>${head}</p><div class="acts">${here >= 2 ? '<button class="btn" id="cfRe">Play again</button>' : ''}<button class="btn line" id="cfX">${here >= 2 ? 'Leave' : 'New game'}</button></div></div>`;
    const re = $('#cfRe'); if (re) re.onclick = () => { re.disabled = true; client.rematch(); };
    $('#cfX').onclick = () => client.leave(); $('#cfL').style.display = 'none';
    ctx.status((res.why === 'left' ? 'Game over. ' : title + ' ') + 'Just for fun, no points.'); try { $('#cfE').scrollIntoView({ block: 'nearest' }); } catch (e) { } };
  const playing = () => { $('#cfE').innerHTML = ''; $('#cfL').style.display = ''; };
  return { foot, end, playing };
}
const nameOf = (room, seat) => { const p = room.players.find(x => x.seat === seat); return p ? p.name : 'Player ' + (seat + 1); };

const BJ_CSS = `
  .bj{--cw:clamp(52px,calc((100vw - 60px) / 6.2),78px);display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:10px;padding:14px 10px 16px;min-height:clamp(470px,calc(100vh - 240px),900px)}
  @media (min-width:700px){.bj{--cw:clamp(70px,9.2vw,104px);padding:18px 18px 20px}}
  @media (min-width:700px) and (max-height:900px){.bj{--cw:clamp(62px,min(9vw,11vh),96px);gap:6px}}
  .bj-top{display:flex;justify-content:space-between;align-items:center;width:100%;gap:8px;font-weight:800;font-size:14px}
  .bj-top .pill{background:rgba(0,0,0,.28);border-radius:999px;padding:6px 12px;white-space:nowrap}
  .bj-row{display:flex;justify-content:center;align-items:flex-end;gap:14px;flex-wrap:wrap;width:100%}
  .bj-hand{display:flex;flex-direction:column;align-items:center;gap:6px;padding:6px 8px 8px;border-radius:18px;transition:background .2s,box-shadow .2s}
  .bj-hand.on{background:rgba(255,255,255,.14);box-shadow:0 0 0 2px #fff}
  .bj-cards{display:flex;min-height:calc(var(--cw) * 1.4)}.bj-cards .ck{--w:var(--cw);cursor:default}.bj-cards .ck+.ck{margin-left:calc(var(--cw) * -.52)}
  .bj-tot{background:#fff;color:#0d1517;border-radius:999px;padding:3px 12px;font-weight:800;font-size:15px;min-width:44px;text-align:center;box-shadow:0 1px 3px rgba(0,0,0,.25)}
  .bj-tot.bust{background:#0d1517;color:#fff}.bj-tot.bjk{background:#fff;color:#017785}
  .bj-res{font-weight:800;font-size:13px;letter-spacing:.02em;text-transform:uppercase;min-height:18px}
  .bj-mid{display:flex;flex-direction:column;align-items:center;gap:8px;min-height:64px;justify-content:center}
  .bj-bet{display:flex;align-items:center;gap:10px;font-weight:800}
  .bj-chips{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
  .bj-chip{border:0;background:none;padding:0;border-radius:50%;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;box-shadow:0 3px 0 rgba(0,0,0,.22);transition:transform .12s;width:58px;height:58px}
  .bj-chip svg{width:58px;height:58px;display:block;pointer-events:none}.bj-chip:active{transform:translateY(2px)}.bj-chip:disabled{opacity:.35;cursor:default}
  @media (min-width:700px){.bj-chip,.bj-chip svg{width:66px;height:66px}}
  .bj-stack{position:relative;width:52px;height:52px;border-radius:50%;box-shadow:inset 0 0 0 2px rgba(255,255,255,.5)}.bj-stack svg{position:absolute;left:0}
  .bj-seat{font-weight:800;font-size:14px;display:flex;align-items:center;gap:8px}
  .bj-seat .cnt{background:#fff;color:#014b54;border-radius:999px;padding:3px 10px}
  .bj-tip{background:#0d1517;color:#fff;border-radius:999px;padding:5px 12px;font-weight:800;font-size:13px}
  .felt .fb.tipme{box-shadow:0 0 0 3px #0d1517,0 0 0 6px #fff}
  `;
const CHIPS = [5, 10, 25, 50];
function game(stage, ctx, client, E) {
  const { CARD_CSS, cardSpan, cardBack, total, chipSvg } = E;
  let room = null, v = null, me = 0, busy = false, dead = false, bet = 0, shownD = 0, revT = null, lastHand = -1;
  stage.innerHTML = `<style>${CARD_CSS}${BJ_CSS}${END_CSS}
  .bj.mf{min-height:0;justify-content:flex-start;gap:6px;padding:10px 10px 12px}.bj.mf .bj-mid{min-height:0}.bj.mf .bj-mid:empty{display:none}
  .bj.mf.fit{--cw:var(--fcw)}.bj.mf.fit .bj-oth{--cw:var(--fow)}.bj.mf.fit .bj-chip,.bj.mf.fit .bj-chip svg{width:var(--fch);height:var(--fch)}
  .bj-drow{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap}.bj-drow .who{flex-direction:column;gap:4px;font-size:13px}
  .bj-oth{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;width:100%;--cw:clamp(34px,calc((100vw - 60px) / 11),56px)}
  @media (max-width:699px){.bj-oth{display:grid;grid-template-columns:repeat(var(--on,3),minmax(0,1fr));gap:5px}.bj-o{padding:4px 3px}.bj-o .bj-row{flex-wrap:nowrap}.bj-o .bj-seat{gap:4px;font-size:12px}.bj-o .bj-seat .cnt{font-size:11.5px;padding:1px 6px}.bj-o .bj-cards .ck+.ck{margin-left:calc(var(--cw) * -.6)}}
  .bj-o{background:rgba(13,21,23,.22);border-radius:16px;padding:6px 8px;display:flex;flex-direction:column;align-items:center;gap:4px;min-width:0}
  .bj-o.on{box-shadow:0 0 0 2px #fff;background:rgba(255,255,255,.14)}.bj-o .bj-hand{padding:2px 4px;gap:3px}.bj-o .bj-res{font-size:11px;min-height:14px}.bj-o .bj-tot{font-size:13px;padding:2px 9px}
  .bj-o .bj-seat{font-size:13px}.bj-o .bj-seat .cnt{padding:2px 8px}.bj-o .bj-cards{min-height:calc(var(--cw)*1.4)}
  .bj-o .bj-stack{width:34px;height:34px}.bj-o .bj-stack svg{width:34px;height:34px}
  .bj-mine{gap:4px}.bj-mine .bj-hand{gap:4px;padding:4px 8px 6px}.bj-mine .bj-seat .cnt{font-size:15px}
  .bj.mf .bj-top .pill{padding:4px 10px;font-size:12.5px}
  .bj-fp{position:absolute;visibility:hidden;pointer-events:none;width:var(--cw);height:0;left:0;top:0}
  @media (max-width:520px){.bj.mf{gap:5px;padding:8px 6px 10px;--cw:clamp(46px,calc((100vw - 60px) / 6.6),64px)}.bj-chips{gap:6px}.bj-oth{gap:5px}}
  </style><div id="cfE"></div><div class="felt bj mf">
    <div class="bj-top"><span class="pill" id="bjInfo"></span><span class="pill" id="bjShoe"></span></div>
    <div class="bj-oth" id="bjO"></div>
    <div class="bj-drow"><div class="who"><span class="av">R</span>Relaxtay dealer</div><div class="bj-row" id="bjD" style="width:auto"></div></div><i class="bj-fp"></i>
    <div class="bj-mid" id="bjMid"></div>
    <div class="bj-row bj-mine" id="bjP"></div>
    <div class="btnrow" id="bjBar"></div>
  </div><div class="cf-foot"><span id="cfC"></span><button class="btn sm line" id="cfL">Leave game</button></div>`;
  const $ = s => stage.querySelector(s);
  const SH = shell(stage, client, () => room, $);
  const FELT = $('.bj'); let fitting = false;
  function fitRun() { if (fitting) return; fitting = true; try { FELT.classList.remove('fit'); const nat = Math.floor($('.bj-fp').getBoundingClientRect().width) || 80, mn = Math.min(nat, 40);
    FELT.classList.add('fit'); __f3Fit(stage, t => { FELT.style.setProperty('--fcw', (mn + t * (nat - mn)).toFixed(1) + 'px'); FELT.style.setProperty('--fow', (20 + t * 32).toFixed(1) + 'px'); FELT.style.setProperty('--fch', (42 + t * 16).toFixed(1) + 'px'); }); } finally { fitting = false; } }
  let refitT = 0; const refit = () => { cancelAnimationFrame(refitT); refitT = requestAnimationFrame(fitRun); };
  const fitOff = __f3Attach(stage, fitRun);
  const nm = i => i === me ? 'You' : nameOf(room, i), plain = i => nameOf(room, i);
  const pl = i => room.players.find(p => p.seat === i) || {};
  const revealing = () => !!revT;
  function totTag(cards, bj) { const { t, soft } = total(cards); return `<span class="bj-tot${t > 21 ? ' bust' : ''}${bj ? ' bjk' : ''}">${bj ? 'Blackjack' : t > 21 ? 'Bust ' + t : (soft && t < 21 ? 'Soft ' : '') + t}</span>`; }
  const isBJ = h => h.cards.length === 2 && !h.split && total(h.cards).t === 21;
  function stack(n, sz) { const out = []; let left = n; for (const x of [50, 25, 10, 5]) while (left >= x && out.length < 6) { out.push(x); left -= x; } return out.map((x, i) => `<span style="top:${-i * 4}px;position:absolute">${chipSvg(x, sz)}</span>`).join(''); }
  function seatHtml(i, small) {
    const s = v.seats[i], hideRes = revealing(); const p = pl(i);
    const head = `<div class="bj-seat">${esc(nm(i))}${!small ? '' : p.online === false && !p.left ? '<span class="cf-off"></span>' : ''}<span class="cnt">${s.chips} chips</span></div>`;
    const hs = s.hands.length ? s.hands.map((h, hi) => `<div class="bj-hand${v.ph === 'play' && v.cur === i && hi === s.hi ? ' on' : ''}"><div class="bj-res">${hideRes ? 'Bet ' + h.bet : h.res || (h.bet ? 'Bet ' + h.bet : '')}</div><div class="bj-cards">${h.cards.map(c => cardSpan(c)).join('')}</div>${totTag(h.cards, isBJ(h))}</div>`).join('')
      : `<div class="bj-hand${!small && v.ph === 'bet' && !s.ready ? ' on' : ''}"><div class="bj-res">${s.gone ? 'Left the table' : s.chips < 5 && v.ph === 'bet' ? 'Out of chips' : v.ph === 'bet' ? (s.ready ? 'Bet ' + s.bet : small ? 'Choosing a bet…' : bet ? 'Bet ' + bet : 'No bet yet') : 'Sitting out'}</div><div class="bj-stack">${stack(i === me && !s.ready ? bet : s.bet, small ? 34 : 52)}</div></div>`;
    return `<div class="${small ? 'bj-o' + (v.ph === 'play' && v.cur === i ? ' on' : '') : ''}" style="${small ? '' : 'display:flex;flex-direction:column;align-items:center;gap:6px'}">${head}<div class="bj-row" style="gap:8px">${hs}</div></div>`;
  }
  function paint() {
    if (!v) return; const over = room.status === 'over';
    $('#bjInfo').textContent = `Hand ${Math.max(1, v.ph === 'bet' ? v.handNo + 1 : v.handNo)} of ${v.hands}`; $('#bjShoe').textContent = `${v.decks}-deck shoe`;
    $('#bjO').style.setProperty('--on', Math.max(1, v.seats.length - 1)); $('#bjO').innerHTML = v.seats.map((_, i) => i).filter(i => i !== me).map(i => seatHtml(i, true)).join('');
    const showD = revealing() ? v.dealer.slice(0, shownD) : v.dealer, hidden = v.dealer.includes(null);
    $('#bjD').innerHTML = v.dealer.length ? `<div class="bj-hand"><div class="bj-cards">${(revealing() ? showD.concat(shownD < 2 ? [null] : []) : showD).map(c => c == null ? cardBack() : cardSpan(c)).join('')}</div>${hidden || (revealing() && shownD < 2) ? `<span class="bj-tot">${total([v.dealer[0]]).t === 11 ? 'A' : total([v.dealer[0]]).t}</span>` : totTag(showD, showD.length === 2 && total(showD).t === 21)}</div>` : '<span class="rlogo"></span>';
    $('#bjP').innerHTML = seatHtml(me, false);
    let msg = '';
    if (!revealing() && v.dsum && (v.ph === 'result' || over)) { const s = v.seats[me]; msg = (v.dsum.bust ? 'Relaxtay busts!' : `Relaxtay has ${v.dsum.bj ? 'blackjack' : v.dsum.t}`) + (s.net == null ? '' : ` · you ${s.net > 0 ? 'won ' + s.net : s.net < 0 ? 'lost ' + (-s.net) : 'pushed'}`); }
    else if (v.ph === 'bet' && v.newShoe) msg = 'New shuffled shoe';
    else if (v.ph === 'bet') msg = 'Blackjack pays 3 to 2 · dealer stands on 17';
    $('#bjMid').innerHTML = msg ? `<span class="bub">${esc(msg)}</span>` : '';
    bar(); SH.foot(); refit();
  }
  function bar() {
    const B = $('#bjBar'), s = v.seats[me];
    if (room.status === 'over' || revealing()) { B.innerHTML = ''; return; }
    if (v.ph === 'bet') {
      if (s.chips < 5 || s.gone) { B.innerHTML = ''; ctx.status('You’re out of chips: watch this hand.'); return; }
      if (s.ready) { const wait = v.seats.map((x, i) => i).filter(i => i !== me && !v.seats[i].ready && !v.seats[i].gone && v.seats[i].chips >= 5).map(plain);
        B.innerHTML = `<button class="fb" id="bjUn">Change bet</button>`; ctx.status(`Bet ${s.bet}. Waiting for ${wait.join(' & ') || 'the deal'}…`); return; }
      const same = Math.min(s.lastBet || 10, s.chips);
      B.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;gap:10px"><div class="bj-chips">${CHIPS.map(x => `<button class="bj-chip" data-chip="${x}" aria-label="Bet ${x}" ${s.chips - bet < x ? 'disabled' : ''}>${chipSvg(x)}</button>`).join('')}</div>
        <div class="btnrow"><button class="fb" id="bjClr" ${bet ? '' : 'disabled'}>Clear</button><button class="fb" id="bjSame">Bet ${same}</button><button class="fb alt" id="bjDeal" ${bet ? '' : 'disabled'}>Place bet</button></div></div>`;
      ctx.status(`Tap chips to bet (you have ${s.chips}), then tap Place bet.`); return; }
    if (v.ph === 'play' && v.cur === me && v.can) { const h = s.hands[s.hi];
      B.innerHTML = `<button class="fb alt" id="bjHit">Hit</button><button class="fb alt" id="bjStand">Stand</button><button class="fb" id="bjDbl" ${v.can.double && !busy ? '' : 'disabled'}>Double</button><button class="fb" id="bjSplit" ${v.can.split && !busy ? '' : 'disabled'}>Split</button>`;
      ctx.status(`Your turn: ${s.hands.length > 1 ? `hand ${s.hi + 1} · ` : ''}you have ${total(h.cards).t}. Hit or Stand.`); return; }
    if (v.ph === 'play') { B.innerHTML = ''; ctx.status(`${plain(v.cur)} is playing…`); return; }
    if (v.ph === 'result') { if (s.ready) { const wait = v.seats.map((x, i) => i).filter(i => i !== me && !v.seats[i].ready && !v.seats[i].gone).map(plain); B.innerHTML = `<span class="bub">Waiting for ${esc(wait.join(' & ') || 'the others')}…</span>`; }
      else B.innerHTML = '<button class="fb alt" id="bjNext">Next hand</button>'; ctx.status(`Hand ${v.handNo} of ${v.hands} done.`); return; }
    B.innerHTML = '';
  }
  async function send(a) { if (busy) return; busy = true; const r = await client.act(a); busy = false; if (!r.ok && r.msg) ctx.status(r.msg); else if (!revealing()) paint(); return r; }
  stage.addEventListener('click', e => {
    if (!v || room.status !== 'playing' || revealing()) return; const s = v.seats[me];
    const ch = e.target.closest('[data-chip]'); if (ch && v.ph === 'bet' && !s.ready) { const x = +ch.dataset.chip; if (s.chips - bet >= x) { bet += x; paint(); } return; }
    if (e.target.closest('#bjClr')) { bet = 0; paint(); return; }
    if (e.target.closest('#bjSame')) { bet = Math.min(s.lastBet || 10, s.chips); send({ type: 'bet', bet }); return; }
    if (e.target.closest('#bjDeal')) { if (bet) send({ type: 'bet', bet }); return; }
    if (e.target.closest('#bjUn')) { bet = s.bet; send({ type: 'unbet' }); return; }
    if (e.target.closest('#bjNext')) { send({ type: 'next' }); return; }
    const m = { bjHit: 'hit', bjStand: 'stand', bjDbl: 'double', bjSplit: 'split' }[(e.target.closest('button') || {}).id]; if (m) send({ type: m });
  });
  function update(r) {
    room = r; if (!r.view) return; const prev = v; v = r.view; me = v.me;
    if (v.ph === 'bet' && prev && prev.ph !== 'bet') bet = 0;
    if (v.seats[me].ready) bet = 0;
    // the dealer turns over the hidden card and draws one card at a time
    const wasHidden = prev && prev.handNo === v.handNo && prev.dealer.includes(null), nowOpen = !v.dealer.includes(null) && v.dealer.length;
    const fresh = !prev || prev.handNo !== v.handNo;
    if ((wasHidden || (fresh && (v.ph === 'result' || v.ph === 'over') && lastHand !== -1)) && nowOpen && !revT) { shownD = 1; const step = () => { shownD++; if (shownD >= v.dealer.length) { revT = null; finishUpdate(); return; } paint(); revT = setTimeout(step, 600); }; revT = setTimeout(step, 450); ctx.status('Relaxtay turns over the hidden card…'); paint(); lastHand = v.handNo; return; }
    lastHand = v.handNo;
    if (revT) { paint(); return; }
    finishUpdate();
  }
  function finishUpdate() {
    if (room.status === 'over') { paint(); const ch = v.seats.map(s => s.chips), mx = Math.max(...ch), res = room.result || {}, ws = (res.winners || []);
      const title = ws.length > 1 ? 'A tie!' : ws.includes(me) ? 'You win!' : `${plain(ws[0])} wins!`;
      SH.end(title, v.seats.map((s, i) => `${nm(i)} ${s.chips}`).join(' · ') + ' chips', ctx); void mx; return; }
    SH.playing(); paint();
  }
  return { update, destroy() { dead = true; clearTimeout(revT); fitOff(); }, room: () => room, view: () => v, idle: () => !busy && !revT };
}

/* fit (copied from the fit3-20261108 helpers): the table fits on screen with no scrolling; only sizes change */
function __f3SafeB() { try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }
function __f3Lim() { const tb = document.querySelector('.tabbar'), tbH = tb && getComputedStyle(tb).display !== 'none' ? tb.getBoundingClientRect().height : 0; return (window.innerHeight || 800) - Math.max(tbH, __f3SafeB()) - 8; }
function __f3Bot(stage) { let b = 0; for (const c of stage.children) { if (c.tagName === 'STYLE') continue; const r = c.getBoundingClientRect(); if (r.height) b = Math.max(b, r.bottom); } return b + (window.scrollY || 0); }
function __f3Fit(stage, apply) {   // apply(t): t=1 natural size … t=0 smallest allowed; picks the biggest t that fits
  if (!stage.isConnected) return 1; const over = () => __f3Bot(stage) - __f3Lim();
  apply(1); if (over() <= 0) return 1; apply(0); if (over() > 0) return 0;
  let lo = 0, hi = 1; for (let i = 0; i < 9; i++) { const m = (lo + hi) / 2; apply(m); if (over() <= 0) lo = m; else hi = m; }
  apply(lo); return lo;
}
function __f3Attach(stage, run) {
  let raf = 0, lw = 0, lh = 0, n = 0, t0 = 0; const go = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const now = Date.now(); if (now - t0 > 1000) { t0 = now; n = 0; } if (++n > 8) return; try { run(); } catch (e) { } lw = stage.clientWidth; lh = stage.offsetHeight; }); };
  const ts = [0, 150, 500, 1300].map(t => setTimeout(go, t)); addEventListener('resize', go); addEventListener('orientationchange', go); if (window.visualViewport) visualViewport.addEventListener('resize', go);
  const ro = window.ResizeObserver ? new ResizeObserver(() => { if (Math.abs(stage.clientWidth - lw) > 2 || Math.abs(stage.offsetHeight - lh) > 2) go(); }) : null; if (ro) ro.observe(stage);   // also when the game's own content grows (a longer question, a new row)
  return () => { ts.forEach(clearTimeout); cancelAnimationFrame(raf); removeEventListener('resize', go); removeEventListener('orientationchange', go); if (window.visualViewport) visualViewport.removeEventListener('resize', go); if (ro) ro.disconnect(); };
}

// Gin by the Pool on 2 devices (twodev2-cards2, Tab for Ushey): one phone or iPad hosts, the other joins with the 4-digit code.
// The server (rooms.mjs + rooms-gin.mjs) deals, keeps each hand private and checks every draw, discard and knock.
// Loaded by gin.js for the variant { friend: true }; the card art and the meld finder come from gin.js (E).
const GAME = 'gin', GAME_NAME = 'Gin by the Pool', SIZES = [2];
const ROOM_OPTS = ctx => ({ target: ctx.variant.target || 50 });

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

const GIN_CSS = `
  .gn{--cw:clamp(44px,calc((100vw - 56px) / 6.4),64px);display:flex;flex-direction:column;gap:12px;padding:12px 10px 18px}
  @media (min-width:700px){.gn{--cw:clamp(56px,calc((min(100vw,980px) - 140px) / 11.6),76px)}}
  .gn-top{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
  .gn-sc{display:flex;gap:8px;font-weight:800;font-size:14px}.gn-sc span{background:rgba(13,21,23,.35);border-radius:999px;padding:6px 12px}
  .gn-opp{display:flex;flex-direction:column;align-items:center;gap:6px}.gn-opp .fan{display:flex}.gn-opp .fan .ck{--w:30px}.gn-opp .fan .ck+.ck{margin-left:-22px}
  .gn-mid{display:flex;justify-content:center;align-items:center;gap:clamp(18px,6vw,48px);min-height:calc(var(--cw)*1.75)}
  .gn-pile{display:flex;flex-direction:column;align-items:center;gap:6px;font-weight:800;font-size:13px;border:0;background:none;color:#fff;padding:6px;border-radius:14px;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .gn-pile .ck{--w:calc(var(--cw)*1.05);pointer-events:none}.gn-pile.can{cursor:pointer;background:rgba(255,255,255,.14);box-shadow:0 0 0 2px #fff}
  .gn-pile.can .ck{animation:gnB 1s ease-in-out infinite alternate}@keyframes gnB{to{transform:translateY(-4px)}}
  .gn-empty{width:calc(var(--cw)*1.05);height:calc(var(--cw)*1.47);border-radius:10px;box-shadow:inset 0 0 0 2px rgba(255,255,255,.35)}
  .gn-hand{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 8px;align-items:flex-end;max-width:100%}
  .gn-hand .gn-grp.dead{display:contents}.gn-hand .gn-grp.dead .ck{margin:4px 0}
  .gn-grp{flex-wrap:wrap;max-width:100%}
  .gn-grp{display:flex;gap:3px;padding:4px;border-radius:12px}.gn-grp.meld{background:rgba(255,255,255,.18);box-shadow:inset 0 -3px 0 #fff}
  .gn-grp .ck.new{box-shadow:0 0 0 3px #0d1517,0 1px 3px rgba(0,0,0,.3)}
  .gn-info{text-align:center;font-weight:800;font-size:14px}
  @media (max-width:520px){.gn{gap:8px;padding:10px 8px 14px}.gn-top{flex-wrap:nowrap}.gn-top .rlogo{width:84px;height:28px}.gn-sc{gap:4px;font-size:12px}.gn-sc span{padding:5px 8px}
    .gn-opp{flex-direction:row;justify-content:center;gap:10px}.gn-opp .fan .ck{--w:24px}.gn-opp .fan .ck+.ck{margin-left:-19px}
    .gn-mid{min-height:0;gap:22px}.gn-pile{padding:4px;gap:3px;font-size:12px}.gn-pile .ck,.gn-empty{--w:calc(var(--cw)*.86)}.gn-empty{width:calc(var(--cw)*.86);height:calc(var(--cw)*1.2)}.gn-info{font-size:13px}}
  .gn-rv{background:#fff;color:#0d1517;border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:6px;align-items:center;font-weight:700;font-size:14px}
  .gn-rv .row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.gn-rv .ck{--w:34px;cursor:default}.gn-rv .gn-grp.meld{background:#d9eef0;box-shadow:inset 0 -3px 0 #017785}
  .gn-rv .lo{outline:3px dashed #017785;outline-offset:1px}
  `;
function game(stage, ctx, client, E) {
  const { CARD_CSS, cardFace, cardSpan, cardBack, LOGO_PILL, best, cardLabel } = E;
  let room = null, v = null, me = 0, sel = null, busy = false, shown = 0, dead = false, newCard = null;
  stage.innerHTML = `<style>${CARD_CSS}${GIN_CSS}${END_CSS}
  .gn-opp .who .off{margin-left:0}.gn-rv .ttl{font-weight:800;font-size:15px}
  </style><div id="cfE"></div><div class="felt gn">
   <div class="gn-top">${LOGO_PILL}<div class="gn-sc" id="gnS"></div></div>
   <div class="gn-opp" id="gnO"></div>
   <div class="gn-mid"><button class="gn-pile" id="gnStock" aria-label="Draw from the stock"></button><button class="gn-pile" id="gnPool" aria-label="Take the top card of the pool"></button></div>
   <div class="gn-info" id="gnI"></div><div class="btnrow" id="gnBar"></div>
   <div class="gn-hand" id="gnH" aria-label="Your hand"></div></div>
   <div class="cf-foot"><span id="cfC"></span><button class="btn sm line" id="cfL">Leave game</button></div>`;
  const $ = s => stage.querySelector(s);
  const SH = shell(stage, client, () => room, $);
  const fr = () => 1 - me, frName = () => nameOf(room, fr()), frP = () => room.players.find(p => p.seat === fr()) || {};
  const who = p => p === me ? 'You' : frName();
  const myTurn = () => room.status === 'playing' && v.turn === me && !busy;
  function grpHtml(m, meld, lo) { return `<div class="gn-grp${meld ? ' meld' : ''}">${m.map(c => cardSpan(c, lo && lo.includes(c) ? 'lo' : '')).join('')}</div>`; }
  function revealHtml() {
    const R = v.reveal; if (!R) return '';
    const show = p => { const h = R.hands[p]; return `<div><b>${esc(who(p))}</b> · loose ${h.dead.reduce((s, c) => s + Math.min(10, c % 13 === 12 ? 1 : c % 13 + 2), 0)}</div><div class="row">${h.melds.map(m => grpHtml(m, true, p === R.k ? R.moved : null)).join('')}${h.dead.length ? grpHtml(h.dead, false) : ''}</div>`; };
    if (R.kind === 'draw') return `<div class="gn-rv"><div class="ttl">The stock ran low: no winner this hand.</div>${show(fr())}</div>`;
    const why = R.kind === 'gin' ? `${who(R.k)} went gin: 25 + ${R.ddw}.` : R.kind === 'knock' ? `${who(R.k)} knocked with ${R.kdw}; ${R.k === me ? esc(frName()) : 'you'} had ${R.ddw}.` : `Undercut! ${R.k === me ? esc(frName()) : 'You'} had ${R.ddw} against the knock of ${R.kdw}: 25 + ${R.kdw - R.ddw}.`;
    return `<div class="gn-rv">${show(fr())}${R.moved && R.moved.length ? `<div>${R.k === me ? esc(frName()) + ' laid off' : 'You laid off'} ${R.moved.length} card${R.moved.length > 1 ? 's' : ''}.</div>` : ''}<div style="color:#017785" class="ttl">${esc(why)} ${esc(who(R.who))} +${R.pts}</div></div>`;
  }
  function paint() {
    if (!v) return; const over = room.status === 'over', fp = frP();
    $('#gnS').innerHTML = `<span>You ${v.score[me]}</span><span>${esc(frName())} ${v.score[fr()]}</span><span>to ${v.target}</span>`;
    $('#gnO').innerHTML = v.reveal ? revealHtml() : `<span class="who"><span class="av">${esc(frName().slice(0, 1).toUpperCase())}</span>${esc(frName())}${fp.online === false && !fp.left ? '<span class="cf-off" title="not connected"></span>' : ''}${v.turn === fr() && !over ? ' <small>· playing</small>' : ''}</span><span class="fan">${Array.from({ length: v.oppCount }, () => cardBack()).join('')}</span>`;
    const myDraw = myTurn() && v.phase === 'draw';
    $('#gnStock').innerHTML = (v.deck ? cardBack() : '<span class="gn-empty"></span>') + `<span>Stock · ${v.deck}</span>`; $('#gnStock').classList.toggle('can', myDraw && v.deck > 2);
    $('#gnPool').innerHTML = (v.poolTop != null ? cardSpan(v.poolTop) : '<span class="gn-empty"></span>') + '<span>The pool</span>'; $('#gnPool').classList.toggle('can', myDraw && v.poolTop != null);
    const b = v.groups, arr = [...b.melds.map(m => ({ m, meld: true })), ...(b.dead.length ? [{ m: b.dead, meld: false }] : [])];
    if (sel != null && !v.hand.includes(sel)) sel = null;
    $('#gnH').innerHTML = arr.map(gp => `<div class="gn-grp${gp.meld ? ' meld' : ' dead'}">${gp.m.map(c => cardFace(c, (c === sel ? 'sel' : '') + (c === v.taken || c === newCard ? ' new' : ''))).join('')}</div>`).join('');
    let info;
    if (v.phase === 'discard' && v.turn === me && sel != null) info = `Loose cards after this discard: ${best(v.hand.filter(x => x !== sel)).dw}`;
    else info = `Your loose cards: ${b.dw}${b.dw <= 10 && v.hand.length === 10 && v.phase === 'draw' ? ' · you can knock after your next draw' : ''}`;
    $('#gnI').textContent = info;
    const bar = $('#gnBar');
    if (over) bar.innerHTML = '';
    else if (v.phase === 'discard' && v.turn === me) { const after = sel != null ? best(v.hand.filter(x => x !== sel)).dw : null;
      bar.innerHTML = sel == null ? '' : `<button class="fb" id="gnD">Discard</button>${after <= 10 ? `<button class="fb alt" id="gnK">${after === 0 ? 'Gin!' : 'Knock'}</button>` : ''}`; }
    else if (v.phase === 'between') bar.innerHTML = v.ready.includes(me) ? `<span class="bub">Waiting for ${esc(frName())}…</span>` : '<button class="fb alt" id="gnN">Next hand</button>';
    else bar.innerHTML = '';
    SH.foot(); say();
  }
  function lastText() { const e = v.ev[v.ev.length - 1]; if (!e) return '';
    if (e.k === 'take') return `${who(e.p)} took the ${cardLabel(e.c)} from the pool.`;
    if (e.k === 'stock') return `${who(e.p)} drew from the stock.`;
    if (e.k === 'discard') return `${who(e.p)} discarded the ${cardLabel(e.c)}.`;
    return ''; }
  function say() {
    if (room.status === 'over') return; const fn = frName();
    if (v.phase === 'between') { ctx.status(v.reveal && v.reveal.kind !== 'draw' ? `Hand ${v.handNo} over · You ${v.score[me]} · ${fn} ${v.score[fr()]}` : 'No winner this hand.'); return; }
    if (v.turn === me) { if (v.phase === 'draw') ctx.status(`${v.ev.length && v.ev[v.ev.length - 1].p === fr() ? lastText() + ' ' : ''}Your turn: tap the stock or take the pool card.`);
      else ctx.status(v.taken != null ? 'You took the pool card. Now pick a card to discard (not that one).' : newCard != null ? `You drew the ${cardLabel(newCard)}. Pick a card to discard.` : 'Pick a card to discard.'); return; }
    ctx.status(`${v.ev.length && v.ev[v.ev.length - 1].p === me ? lastText().replace(/^You /, 'You ') + ' ' : ''}${fn} is playing…`);
  }
  async function send(a) { if (busy) return; busy = true; const before = v.hand.slice(); const r = await client.act(a); busy = false;
    if (!r.ok && r.msg) ctx.status(r.msg);
    if (r.ok && a.type === 'draw' && a.from === 'stock' && v) { newCard = v.hand.find(c => !before.includes(c)); if (newCard == null) newCard = null; paint(); stage.querySelectorAll('#gnH .ck').forEach(el => { if (+el.dataset.c === newCard) el.classList.add('in'); }); }
    else paint();
    return r; }
  stage.addEventListener('click', e => {
    if (!v || room.status !== 'playing') return;
    if (e.target.closest('#gnN')) { send({ type: 'next' }); return; }
    if (!myTurn()) return;
    if (e.target.closest('#gnStock')) { if (v.phase === 'draw' && v.deck > 2) send({ type: 'draw', from: 'stock' }); return; }
    if (e.target.closest('#gnPool')) { if (v.phase === 'draw' && v.poolTop != null) send({ type: 'draw', from: 'pool' }); return; }
    if (e.target.closest('#gnD')) { if (sel != null) { const c = sel; sel = null; newCard = null; send({ type: 'discard', c }); } return; }
    if (e.target.closest('#gnK')) { if (sel != null) { const c = sel; sel = null; newCard = null; send({ type: 'discard', c, knock: true }); } return; }
    const el = e.target.closest('#gnH .ck'); if (!el || v.phase !== 'discard') return; const c = +el.dataset.c;
    if (c === v.taken) { el.classList.add('sh'); setTimeout(() => el.classList.remove('sh'), 260); ctx.status('That card came from the pool, so keep it this turn.'); return; }
    sel = sel === c ? null : c; paint();
  });
  function update(r) {
    room = r; if (!r.view) return; const fresh = !v || r.view.handNo !== v.handNo; v = r.view; me = v.me;
    if (fresh) { sel = null; newCard = null; }
    if (v.turn !== me || v.phase !== 'discard') newCard = null;
    if (r.status === 'over') { paint(); const S = v.score, t = S[me] > S[fr()] ? 'You win!' : S[me] < S[fr()] ? `${frName()} wins!` : 'A tie!'; SH.end(t, `You ${S[me]} · ${frName()} ${S[fr()]}`, ctx); return; }
    SH.playing(); paint();
  }
  return { update, destroy() { dead = true; }, room: () => room, view: () => v, idle: () => !busy };
}

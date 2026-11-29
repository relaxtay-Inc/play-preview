// Color Clash on 2-4 devices (twodev2-cards1, Tab for Ushey): one phone or iPad hosts, the others join with the 4-digit code.
// The server (rooms.mjs + rooms-colorclash.mjs) deals, keeps every hand private and checks every move. Card art comes from colorclash.js (E).
export function mountFriend(stage, ctx, E) {
  const V = new URLSearchParams(import.meta.url.split('?')[1] || '').get('v') || '';
  stage.innerHTML = `<div id="cfLobby"></div><div id="cfGame" style="display:none"></div>`;
  const LB = stage.querySelector('#cfLobby'), GM = stage.querySelector('#cfGame');
  let client = null, L = null, G = null, dead = false;
  import('/play-preview/rooms.js' + (V ? '?v=' + V : '')).then(RM => {
    if (dead) return; client = RM.roomClient('colorclash');
    L = RM.lobby(LB, client, { game: 'colorclash', gameName: 'Color Clash', sizes: [2, 3, 4], variant: ctx.variant.id, status: ctx.status });
    client.on(r => {
      if (dead) return;
      const inGame = r && r.ok && (r.role === 'host' || r.role === 'player') && (r.status === 'playing' || r.status === 'over');
      if (inGame) { if (!G) { L.hide(); GM.style.display = ''; G = game(GM, ctx, client, E); } G.update(r); }
      else { if (G) { G.destroy(); G = null; GM.style.display = 'none'; GM.innerHTML = ''; } L.show(); L.draw(r); }
    });
    client.resume();
  }).catch(e => { console.error(e); LB.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; });
  stage._cf = { friend: () => ({ client, game: G }) };
  return { destroy() { dead = true; G && G.destroy(); client && client.stop(); } };
}
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const CSS = `
  .cc{background:radial-gradient(120% 100% at 50% 0%,#017785,#014b54);border-radius:24px;padding:16px 12px 14px;color:#fff;min-height:520px;display:flex;flex-direction:column;gap:14px;overflow:hidden}
  .cc-opps{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
  .cc-opp{background:rgba(255,255,255,.12);border-radius:16px;padding:8px 12px;display:flex;align-items:center;gap:10px;min-width:130px;transition:box-shadow .2s}
  .cc-opp.on{box-shadow:0 0 0 3px #fff}.cc-opp b{display:block;font-size:14px}.cc-opp small{opacity:.85;font-weight:700}
  .cc-mini{display:flex}.cc-mini i{width:14px;height:20px;border-radius:3px;background:#0d1517;margin-left:-6px;box-shadow:0 0 0 1px #fff}
  .cc-center{flex:1;display:flex;align-items:center;justify-content:center;gap:26px;min-height:170px}
  .cc-card{--w:clamp(64px,13vw,92px);width:var(--w);height:calc(var(--w)*1.45);border-radius:12px;background:#fff;position:relative;display:inline-grid;place-items:center;box-shadow:0 3px 8px rgba(0,0,0,.28);flex:none;color:var(--cc);border:5px solid var(--cc)}
  .cc-card::before{content:"";position:absolute;inset:12% 10%;border-radius:50%;background:var(--cc);transform:rotate(28deg)}
  .cc-mid{position:relative;z-index:1;width:64%;height:44%;border-radius:50%;background:#fff;display:grid;place-items:center;font-weight:800;font-size:calc(var(--w)*.34);transform:rotate(28deg)}.cc-mid>*{transform:rotate(-28deg)}.cc-mid{line-height:1}
  .cc-mid:not(:has(svg)){transform:none}
  .cc-card .tl,.cc-card .br{position:absolute;font-style:normal;font-weight:800;font-size:calc(var(--w)*.17);color:#fff;z-index:1;line-height:1}.cc-card .tl{left:7%;top:5%}.cc-card .br{right:7%;bottom:5%;transform:rotate(180deg)}
  .cc-card[data-c="w"]{background:#014b54}.cc-card[data-c="w"]::before{background:#014b54;border:2px solid rgba(255,255,255,.2)}
  .cc-wheel{position:relative;z-index:1;width:60%;aspect-ratio:1;border-radius:50%;background:conic-gradient(#3fb8c6 0 25%,#8a979a 0 50%,#0d1517 0 75%,#017785 0);display:grid;place-items:center;box-shadow:0 0 0 3px #fff}
  .cc-wheel b{background:#fff;color:#1b2427;border-radius:8px;padding:1px 5px;font-size:calc(var(--w)*.2)}
  .cc-back{width:clamp(64px,13vw,92px);aspect-ratio:1/1.45;border-radius:12px;background:#0d1517;border:5px solid #fff;box-shadow:0 3px 8px rgba(0,0,0,.28),inset 0 0 0 3px #017785;display:grid;place-items:center;color:#fff;font-family:Gilda,serif;font-size:20px;cursor:pointer;padding:0;position:relative;overflow:hidden}.cc-back::after{content:"";position:absolute;left:50%;top:50%;width:150%;height:26%;transform:translate(-50%,-50%) rotate(-90deg);background:url(/play-preview/img/logo-light.png) center/contain no-repeat;pointer-events:none}
  .cc-info{text-align:center;font-weight:800}.cc-dot{display:inline-block;width:14px;height:14px;border-radius:50%;vertical-align:-2px;margin-right:6px;box-shadow:0 0 0 2px #fff}
  .cc-hand{display:flex;justify-content:center;padding:16px 8px 6px;overflow-x:auto;overflow-y:visible}
  .cc-hand .cc-card{margin-left:calc(var(--w)*-.38);transition:transform .15s;cursor:pointer}.cc-hand .cc-card:first-child{margin-left:0}
  .cc-hand .cc-card.ok{transform:translateY(-14px)}.cc-hand .cc-card.no{filter:brightness(.72)}
  .cc-acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.cc-acts .btn{min-height:44px}.cc-card *,.cc-back *{pointer-events:none}.cc-hand{touch-action:pan-x;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.cc-hand .cc-card{-webkit-tap-highlight-color:transparent}.cc-hand .cc-card.tdov{transform:translateY(-20px);box-shadow:0 0 0 2px #fff,0 0 0 5px #017785,0 6px 12px rgba(0,0,0,.35)}.cc-back.tdov{box-shadow:0 0 0 2px #fff,0 0 0 5px #017785,inset 0 0 0 3px #017785}.cc-pick button.tdov{box-shadow:0 0 0 2px #fff,0 0 0 5px #017785}.cc-back,.cc-pick button{-webkit-tap-highlight-color:transparent;touch-action:none}
  .cc-pick{display:flex;gap:10px;justify-content:center}.cc-pick button{width:62px;height:62px;border-radius:50%;border:4px solid #fff;font-weight:800;color:#fff}
  .cc-log{text-align:center;font-weight:700;opacity:.9;font-size:14px;min-height:20px}
  @media (max-width:520px){.cc-hand{justify-content:flex-start}}
  `;
function game(stage, ctx, client, E) {
  const { cardHTML, COLORS, label } = E;
  let room = null, v = null, me = 0, busy = false, leaveArm = 0, shown = -1, dead = false, pick = null, logT = '';
  stage.innerHTML = `<style>${CSS}
  @media (max-width:520px){#status{padding-right:60px;line-height:1.3}}
  .cf .cc{min-height:0}.cc-opp .off{display:inline-block;width:7px;height:7px;border-radius:50%;background:#ffb3b3;margin-left:5px;vertical-align:middle}
  .cc-log{min-height:1.3em}
  .cf-foot{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin:10px 2px 0;font-weight:700;color:var(--muted);font-size:13px}
  .cf-end{background:#fff;border-radius:20px;box-shadow:0 10px 30px rgba(1,60,68,.14);border:1px solid var(--line);padding:18px;text-align:center;margin:0 0 12px}.cf-end img{height:30px}.cf-end h2{font-size:28px;margin:6px 0 2px}.cf-end p{color:var(--muted);font-weight:700;margin:0 0 12px}.cf-end .acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
  .cf .cc{gap:10px;padding:12px 10px 10px}.cf .cc-center{min-height:0;padding:4px 0}
  @media (max-width:699px){.cf .cc{gap:7px;padding:10px 8px 8px}.cf .cc-opps{gap:6px}.cf .cc-opp{min-width:0;padding:5px 9px;gap:6px;border-radius:12px}.cf .cc-opp b{font-size:12.5px}.cf .cc-opp small{font-size:11.5px}.cf .cc-mini i{width:10px;height:15px;margin-left:-5px}
    .cf .cc-center{gap:18px}.cf .cc-center .cc-card,.cf .cc-back{--w:54px;width:54px}.cf .cc-hand{padding:12px 6px 4px}.cf .cc-hand .cc-card{--w:58px}.cf .cc-hand .cc-card.ok{transform:translateY(-9px)}.cf .cc-info,.cf .cc-log{font-size:13px}.cf-foot{margin-top:6px}}
  @media (min-width:700px) and (max-height:900px){.cf .cc-center .cc-card,.cf .cc-back{--w:78px;width:78px}.cf .cc-hand .cc-card{--w:80px}}
  </style><div id="cfE"></div><div class="cf"><div class="cc"><div class="cc-opps" id="ccO"></div><div class="cc-center"><button class="cc-back" id="ccD" aria-label="Draw a card"></button><div id="ccP"></div></div>
  <div class="cc-info" id="ccI"></div><div class="cc-log" id="ccL"></div><div class="cc-acts" id="ccA"></div><div class="cc-hand" id="ccH" aria-label="Your cards"></div></div></div>
  <div class="cf-foot"><span id="cfC">Just for fun · no points</span><button class="btn sm line" id="cfL">Leave game</button></div>`;
  const $ = s => stage.querySelector(s);
  const pl = p => room.players.find(x => x.seat === p), plain = p => (pl(p) || {}).name || 'Player ' + (p + 1), nameOf = p => p === me ? 'You' : plain(p);
  const myTurn = () => room.status === 'playing' && v.turn === me && !busy && pick == null;
  function paint() {
    if (!v) return; const over = room.status === 'over';
    const order = Array.from({ length: v.n - 1 }, (_, i) => (me + (v.dir === 1 ? i + 1 : v.n - 1 - i)) % v.n);
    $('#ccO').innerHTML = order.map(p => { const P = pl(p), h = v.counts[p]; return `<div class="cc-opp ${v.turn === p && !over ? 'on' : ''}"><div><b>${esc(plain(p))}${P && !P.online && !P.left ? '<span class="off" title="not connected"></span>' : ''}</b><small>${P && P.left ? 'left' : `${h} card${h === 1 ? '' : 's'}${h === 1 ? ' · last card!' : ''}`}</small></div><div class="cc-mini">${Array.from({ length: Math.min(h, 10) }, () => '<i></i>').join('')}</div></div>`; }).join('');
    $('#ccP').innerHTML = cardHTML(v.top);
    const cobj = COLORS.find(c => c.id === v.color), mine = myTurn();
    $('#ccI').innerHTML = `<span class="cc-dot" style="background:${cobj ? cobj.hex : '#fff'}"></span>${cobj ? cobj.name : ''} · ${v.dir === 1 ? 'clockwise' : 'counter-clockwise'}`;
    $('#ccL').textContent = logT;
    const L = new Set(v.legal);
    $('#ccH').innerHTML = v.hand.map(k => cardHTML(k, mine ? (L.has(k.id) ? 'ok' : 'no') : '')).join('');
    $('#ccD').disabled = !(mine && v.canDraw);
    if (pick != null) $('#ccA').innerHTML = `<div><div style="text-align:center;font-weight:800;margin-bottom:8px">Pick a color</div><div class="cc-pick">${COLORS.map(c => `<button data-col="${c.id}" style="background:${c.hex}" aria-label="${c.name}">${c.name[0]}</button>`).join('')}</div></div>`;
    else $('#ccA').innerHTML = mine && v.canPass ? '<button class="btn w sm" id="ccPass">Keep it, pass</button>' : '';
    if (!over) ctx.status(pick != null ? 'Pick a color.' : v.turn === me ? (v.drew != null ? 'You drew a card you can play. Play it, or keep it and pass.' : v.legal.length ? 'Your turn: play a card that matches the color or symbol.' : 'No match. Tap the deck to draw.') : `${plain(v.turn)} is playing…`);
    $('#cfC').textContent = over ? '' : room.players.some(p => !p.you && !p.online && !p.left) ? 'Waiting for a friend to reconnect…' : `Game ${room.code} · just for fun · no points`;
  }
  function describe(e) {
    const who = nameOf(e.p);
    if (e.k === 'draw') return `${who} drew a card${e.p === me ? '' : ' and can play it'}.`;
    if (e.k === 'drawpass') return `${who} drew a card. No match, so the turn passes.`;
    if (e.k === 'pass') return `${who} kept the card and passed.`;
    if (e.k === 'play') { const c = e.card, col = c.chosen ? ' and picked ' + (COLORS.find(x => x.id === c.chosen) || {}).name : '';
      return `${who} played ${label(c)}${col}.` + (e.victim != null ? ` ${nameOf(e.victim)} ${e.victim === me ? 'take' : 'takes'} ${e.took} and ${e.victim === me ? 'miss' : 'misses'} a turn.` : e.skipped != null ? ` ${nameOf(e.skipped)} ${e.skipped === me ? 'are' : 'is'} skipped.` : c.v === 'flip' ? ' Direction flipped.' : ''); }
    return '';
  }
  function endPanel() {
    const res = room.result || {}, w = res.winners || [], here = room.players.filter(p => !p.left).length;
    const title = res.why === 'left' ? 'Game over' : w.includes(me) ? 'You win!' : `${esc(w.map(plain).join(' & '))} wins!`;
    const why = res.why === 'left' ? `${esc(room.players.find(p => p.seat === res.leaver)?.name || 'Your friend')} left the game.` : `${esc(w.includes(me) ? 'You' : plain(w[0]))} emptied ${w.includes(me) ? 'your' : 'their'} hand first.`;
    $('#cfE').innerHTML = `<div class="cf-end" role="status"><img src="/play-preview/img/logo.png" alt=""><h2>${title}</h2><p>${why}</p><div class="acts">${here >= 2 ? '<button class="btn" id="cfRe">Play again</button>' : ''}<button class="btn line" id="cfX">${here >= 2 ? 'Leave' : 'New game'}</button></div></div>`;
    const re = $('#cfRe'); if (re) re.onclick = () => { re.disabled = true; client.rematch(); };
    $('#cfX').onclick = () => client.leave(); $('#cfL').style.display = 'none'; $('#ccA').innerHTML = '';
    ctx.status((w.includes(me) ? 'You win! ' : 'Game over. ') + 'Just for fun, no points.');
  }
  async function send(a) { if (busy) return; busy = true; paint(); const r = await client.act(a); busy = false; if (!r.ok && r.msg) ctx.status(r.msg); else paint(); return r; }
  stage.addEventListener('click', e => {
    if (!v || room.status !== 'playing') return;
    const cb = e.target.closest('[data-col]'); if (cb && pick != null) { const id = pick; pick = null; send({ type: 'play', id, color: cb.dataset.col }); return; }
    if (pick != null) return;
    if (e.target.closest('#ccD')) { if (myTurn() && v.canDraw) send({ type: 'draw' }); return; }
    if (e.target.closest('#ccPass')) { if (myTurn() && v.canPass) send({ type: 'pass' }); return; }
    const el = e.target.closest('#ccH .cc-card'); if (!el || !myTurn()) return; const id = +el.dataset.id;
    if (!v.legal.includes(id)) { ctx.status(v.drew != null ? 'You can only play the card you just drew, or keep it and pass.' : 'That card doesn’t match the color or symbol.'); return; }
    if (el.dataset.c === 'w') { pick = id; paint(); return; }
    send({ type: 'play', id });
  });
  $('#cfL').onclick = () => { const b = $('#cfL'); if (Date.now() - leaveArm > 3000) { leaveArm = Date.now(); b.textContent = 'Tap again to leave'; setTimeout(() => { if (b.isConnected) b.textContent = 'Leave game'; }, 3000); return; } client.leave(); };
  function update(r) {
    room = r; if (!r.view) return; const nv = r.view;
    if (v && nv.evn >= shown) { const ne = nv.ev.filter(x => x.n > shown); const parts = ne.slice(-2).map(x => { const pv = v; v = nv; me = nv.me; const t = describe(x); v = pv; return t; }).filter(Boolean); if (parts.length) logT = parts.join(' '); }
    else if (!v) logT = '';
    shown = nv.evn; v = nv; me = v.me; if (v.turn !== me) pick = null;
    if (r.status === 'over') { paint(); endPanel(); return; }
    $('#cfE').innerHTML = ''; $('#cfL').style.display = ''; paint();
  }
  return { update, destroy() { dead = true; }, room: () => room, view: () => v, idle: () => !busy && !dead };
}

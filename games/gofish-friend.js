// Go Fish on 2-4 devices (twodev2-cards1, Tab for Ushey): one phone or iPad hosts, the others join with the 4-digit code.
// The server (rooms.mjs + rooms-gofish.mjs) deals, keeps every hand private and checks every ask. Card art comes from gofish.js (E).
export function mountFriend(stage, ctx, E) {
  const V = new URLSearchParams(import.meta.url.split('?')[1] || '').get('v') || '';
  stage.innerHTML = `<div id="gqLobby"></div><div id="gqGame" style="display:none"></div>`;
  const LB = stage.querySelector('#gqLobby'), GM = stage.querySelector('#gqGame');
  let client = null, L = null, G = null, dead = false;
  import('/play-preview/rooms.js' + (V ? '?v=' + V : '')).then(RM => {
    if (dead) return; client = RM.roomClient('gofish');
    L = RM.lobby(LB, client, { game: 'gofish', gameName: 'Go Fish', sizes: [2, 3, 4], variant: ctx.variant.id, status: ctx.status });
    client.on(r => {
      if (dead) return;
      const inGame = r && r.ok && (r.role === 'host' || r.role === 'player') && (r.status === 'playing' || r.status === 'over');
      if (inGame) { if (!G) { L.hide(); GM.style.display = ''; G = game(GM, ctx, client, E); } G.update(r); }
      else { if (G) { G.destroy(); G = null; GM.style.display = 'none'; GM.innerHTML = ''; } L.show(); L.draw(r); }
    });
    client.resume();
  }).catch(e => { console.error(e); LB.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; });
  stage._gf = { friend: () => ({ client, game: G }) };
  return { destroy() { dead = true; G && G.destroy(); client && client.stop(); } };
}
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const GFCSS = `
  .gf{--cw:clamp(50px,9.4vw,82px);display:flex;flex-direction:column;gap:14px;padding:14px 10px 16px}
  .gf-opps{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
  .gf-opp{background:rgba(255,255,255,.1);border:2px solid transparent;border-radius:16px;padding:8px 12px;min-width:120px;min-height:56px;display:flex;flex-direction:column;align-items:center;gap:6px;color:#fff;font:inherit;cursor:default;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .gf-opp.turn{border-color:#fff;background:rgba(13,21,23,.25)}.gf-opp.can{cursor:pointer;background:rgba(255,255,255,.22);border-color:#fff;animation:gfP 1s ease-in-out infinite alternate}@keyframes gfP{to{background:rgba(255,255,255,.32)}}
  .gf-opp .fan{display:flex}.gf-opp .fan .ck{--w:26px}.gf-opp .fan .ck+.ck{margin-left:-18px}
  .gf-opp .bk{font-size:12px;font-weight:700;opacity:.9}
  .gf-mid{display:flex;align-items:center;justify-content:center;gap:16px;min-height:96px}
  .gf-stock{position:relative;--w:56px}.gf-stock .ck{--w:56px}.gf-stock b{position:absolute;inset:auto 0 -20px;text-align:center;font-size:12px}
  .gf-log{display:flex;flex-direction:column;gap:6px;align-items:center;flex:1;max-width:520px}
  .gf-log .bub{font-size:15px}.gf-log .bub.old{opacity:.55;font-size:13px;padding:4px 10px}
  .gf-books{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;min-height:30px;align-items:center;font-weight:700;font-size:13px}
  .gf-books .bkc{background:#0d1517;color:#fff;border-radius:8px;padding:4px 8px;font-weight:800}
  .gf-hand{display:flex;flex-wrap:wrap;gap:10px 8px;justify-content:center;min-height:calc(var(--cw)*1.4)}
  .gf-grp{display:flex;border:0;background:none;padding:0;cursor:pointer;border-radius:10px;touch-action:manipulation;-webkit-tap-highlight-color:transparent;min-height:44px;transition:transform .15s}
  .gf-grp>*{pointer-events:none}.gf-grp .ck+.ck{margin-left:calc(var(--cw)*-.6)}
  .gf-grp.sel{transform:translateY(-10px)}.gf-grp.sel .ck{box-shadow:0 0 0 3px #fff,0 0 0 6px #0d1517,0 6px 14px rgba(0,0,0,.3)}
  .gf-grp:disabled{cursor:default}
  .gf-tip{text-align:center;font-weight:700;font-size:14px;opacity:.9;min-height:20px}
  `;
function game(stage, ctx, client, E) {
  const { CARD_CSS, cardSpan, cardBack, LOGO_PILL, RN, RNAME, cardLabel } = E;
  let room = null, v = null, me = 0, busy = false, leaveArm = 0, shown = -1, dead = false, sel = -1, log = [];
  const rn = r => r <= 8 ? RN[r] + 's' : RNAME[r] + 's', RK = c => c % 13;
  stage.innerHTML = `<style>${CARD_CSS}${GFCSS}
  @media (max-width:520px){#status{padding-right:60px;line-height:1.3}}
  .gf-opp .off{display:inline-block;width:7px;height:7px;border-radius:50%;background:#ffb3b3;margin-left:5px;vertical-align:middle}
  .gq-foot{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin:10px 2px 0;font-weight:700;color:var(--muted);font-size:13px}
  .gf-end{background:#fff;border-radius:20px;box-shadow:0 10px 30px rgba(1,60,68,.14);border:1px solid var(--line);padding:18px;text-align:center;margin:0 0 12px}.gf-end img{height:30px}.gf-end h2{font-size:28px;margin:6px 0 2px}.gf-end p{color:var(--muted);font-weight:700;margin:0 0 12px}.gf-end .acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
  @media (max-width:699px){.gq-logo{display:none!important}.gf-log .bub.old+.bub.old{display:none}.gf{gap:10px;padding:10px 8px 12px;--cw:clamp(44px,12vw,60px)}.gf-opp{min-width:96px;padding:6px 9px}.gf-mid{min-height:80px;gap:12px}.gf-log .bub{font-size:14px}.gf-log .bub.old{font-size:12px}}
  @media (min-width:700px) and (max-height:900px){.gf{gap:10px;padding-top:10px;--cw:clamp(50px,8vh,72px)}.gf-mid{min-height:84px}}
  </style><div id="gqE"></div><div class="felt gf"><div class="gq-logo" style="display:flex;justify-content:center">${LOGO_PILL}</div><div class="gf-opps" id="gfO"></div>
   <div class="gf-mid"><div class="gf-stock" id="gfS"></div><div class="gf-log" id="gfL"></div></div>
   <div class="gf-tip" id="gfT"></div><div class="gf-hand" id="gfH" aria-label="Your hand"></div><div class="gf-books" id="gfB"></div></div>
   <div class="gq-foot"><span id="gqC">Just for fun · no points</span><button class="btn sm line" id="gqL">Leave game</button></div>`;
  const $ = s => stage.querySelector(s);
  const pl = p => room.players.find(x => x.seat === p), plain = p => (pl(p) || {}).name || 'Player ' + (p + 1), nameOf = p => p === me ? 'You' : plain(p);
  const myTurn = () => room.status === 'playing' && v.turn === me && !busy;
  const others = () => Array.from({ length: v.n - 1 }, (_, i) => (me + 1 + i) % v.n);
  function paint() {
    if (!v) return; const over = room.status === 'over', mine = myTurn(), one = v.targets.length === 1;
    $('#gfO').innerHTML = others().map(p => { const P = pl(p), h = v.counts[p], b = v.books[p].length;
      return `<button class="gf-opp${v.turn === p && !over ? ' turn' : ''}${sel >= 0 && mine && v.targets.includes(p) ? ' can' : ''}" data-p="${p}" aria-label="${esc(plain(p))}, ${h} cards, ${b} books"><span class="who">${esc(plain(p))}${P && !P.online && !P.left ? '<span class="off" title="not connected"></span>' : ''}</span><span class="fan">${Array.from({ length: Math.min(h, 9) }, () => cardBack()).join('')}</span><span class="bk">${P && P.left ? 'left' : `${h} cards · ${b} book${b === 1 ? '' : 's'}`}</span></button>`; }).join('');
    $('#gfS').innerHTML = v.deck ? cardBack() + `<b>${v.deck} left</b>` : '<b>Pond empty</b>';
    $('#gfL').innerHTML = log.map((x, i) => `<div class="bub${i ? ' old' : ''}">${x}</div>`).join('');
    const groups = {}; v.hand.slice().sort((a, b) => RK(a) - RK(b) || (a / 13 | 0) - (b / 13 | 0)).forEach(c => (groups[RK(c)] = groups[RK(c)] || []).push(c));
    $('#gfH').innerHTML = Object.keys(groups).map(r => `<button class="gf-grp${+r === sel ? ' sel' : ''}" data-r="${r}" ${!mine ? 'disabled' : ''} aria-label="${groups[r].length} × ${RNAME[r]}">${groups[r].map(c => cardSpan(c, c === v.fished && mine ? 'in' : '')).join('')}</button>`).join('') || '<div class="bub">No cards</div>';
    $('#gfB').innerHTML = v.books[me].length ? 'Your books: ' + v.books[me].map(r => `<span class="bkc">${RN[r]}</span>`).join('') : 'Your books will show here';
    $('#gfT').textContent = over ? '' : v.turn !== me ? `${plain(v.turn)} is asking…` : sel < 0 ? (one ? `Tap a card to ask ${plain(v.targets[0])} for that rank.` : 'Tap a card, then tap who to ask.') : `Now tap a player to ask for ${rn(sel)}.`;
    if (!over) ctx.status(`Books · You ${v.books[me].length} · ` + others().map(p => `${plain(p)} ${v.books[p].length}`).join(' · '));
    $('#gqC').textContent = over ? '' : room.players.some(p => !p.you && !p.online && !p.left) ? 'Waiting for a friend to reconnect…' : `Game ${room.code} · just for fun · no points`;
  }
  function say(t) { log.unshift(t); log = log.slice(0, 3); }
  function describe(e) {
    if (e.k === 'book') { if (!e.start) say(`${nameOf(e.p)} ${e.p === me ? 'make' : 'makes'} a book of ${rn(e.r)}!`); return; }
    if (e.k !== 'ask') return;
    const asker = nameOf(e.p), you = e.p === me;
    say(`${asker}: “${e.q === me ? 'Do you' : plain(e.q) + ', do you'} have any ${rn(e.r)}?”`);
    if (e.got) say(`${e.q === me ? 'You hand over' : plain(e.q) + ' hands over'} ${e.got} × ${RNAME[e.r]}. ${you ? 'Go again!' : asker + ' goes again.'}`);
    else if (e.empty) say(`“Go fish!” The pond is empty.`);
    else if (e.lucky) say(you ? `“Go fish!” You fished a ${RNAME[e.r]}, the card you asked for! Go again.` : `“Go fish!” ${asker} fished the card they asked for and goes again.`);
    else say(you && v && v.fished != null ? `“Go fish!” You drew the ${cardLabel(v.fished)}.` : `“Go fish!” ${asker} ${you ? 'draw' : 'draws'} from the pond.`);
    if (e.book != null) say(`${asker} ${you ? 'make' : 'makes'} a book of ${rn(e.book)}!`);
  }
  function endPanel() {
    const res = room.result || {}, w = res.winners || [], here = room.players.filter(p => !p.left).length;
    const line = [me, ...others()].map(p => `${nameOf(p)} ${v.books[p].length}`).join(' · ');
    const title = res.why === 'left' ? 'Game over' : w.includes(me) ? (w.length > 1 ? 'A tie for the win!' : 'You win!') : `${esc(w.map(plain).join(' & '))} win${w.length > 1 ? '' : 's'}!`;
    const why = res.why === 'left' ? `${esc(room.players.find(p => p.seat === res.leaver)?.name || 'Your friend')} left the game.` : 'Books · ' + esc(line);
    $('#gqE').innerHTML = `<div class="gf-end" role="status"><img src="/play-preview/img/logo.png" alt=""><h2>${title}</h2><p>${why}</p><div class="acts">${here >= 2 ? '<button class="btn" id="gfRe">Play again</button>' : ''}<button class="btn line" id="gfX">${here >= 2 ? 'Leave' : 'New game'}</button></div></div>`;
    const re = $('#gfRe'); if (re) re.onclick = () => { re.disabled = true; client.rematch(); };
    $('#gfX').onclick = () => client.leave(); $('#gqL').style.display = 'none';
    ctx.status((w.includes(me) ? 'You win! ' : 'Game over. ') + 'Just for fun, no points.');
  }
  async function send(a) { if (busy) return; busy = true; paint(); const r = await client.act(a); busy = false; if (!r.ok && r.msg) ctx.status(r.msg); else paint(); return r; }
  stage.addEventListener('click', e => {
    if (!v || !myTurn()) return;
    const g = e.target.closest('.gf-grp'); if (g) { const r = +g.dataset.r; if (v.targets.length === 1) { sel = -1; send({ type: 'ask', to: v.targets[0], r }); return; } sel = sel === r ? -1 : r; paint(); return; }
    const o = e.target.closest('.gf-opp'); if (o && sel >= 0) { const q = +o.dataset.p; if (v.targets.includes(q)) { const r = sel; sel = -1; send({ type: 'ask', to: q, r }); } }
  });
  $('#gqL').onclick = () => { const b = $('#gqL'); if (Date.now() - leaveArm > 3000) { leaveArm = Date.now(); b.textContent = 'Tap again to leave'; setTimeout(() => { if (b.isConnected) b.textContent = 'Leave game'; }, 3000); return; } client.leave(); };
  function update(r) {
    room = r; if (!r.view) return; const nv = r.view, fresh = !v || nv.evn < shown;
    if (fresh) { log = []; v = nv; me = v.me; if (nv.evn === nv.ev.filter(e => e.start).length) say(v.turn === me ? 'You go first. Ask for a rank you hold.' : `${plain(v.turn)} goes first.`); else nv.ev.slice(-2).forEach(describe); }
    else { v = nv; me = v.me; nv.ev.filter(e => e.n > shown).forEach(describe); }
    shown = nv.evn; if (v.turn !== me) sel = -1; if (sel >= 0 && !v.canAsk.includes(sel)) sel = -1;
    if (r.status === 'over') { paint(); endPanel(); return; }
    $('#gqE').innerHTML = ''; $('#gqL').style.display = ''; paint();
  }
  return { update, destroy() { dead = true; }, room: () => room, view: () => v, idle: () => !busy && !dead };
}

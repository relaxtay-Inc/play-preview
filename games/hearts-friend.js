// Hearts on 2-4 devices (twodev2-cards1, Tab for Ushey): one phone or iPad hosts, the others join with the 4-digit code.
// The server (rooms.mjs + rooms-hearts.mjs) deals, keeps every hand private, runs the pass, checks each card and plays the Relaxtay seats.
// Loaded by hearts.js for the variant { friend: true }; the card art comes from hearts.js (E).
export function mountFriend(stage, ctx, E) {
  const V = new URLSearchParams(import.meta.url.split('?')[1] || '').get('v') || '';
  stage.innerHTML = `<div id="hfLobby"></div><div id="hfGame" style="display:none"></div>`;
  const LB = stage.querySelector('#hfLobby'), GM = stage.querySelector('#hfGame');
  let client = null, L = null, G = null, dead = false;
  import('/play-preview/rooms.js' + (V ? '?v=' + V : '')).then(RM => {
    if (dead) return; client = RM.roomClient('hearts');
    L = RM.lobby(LB, client, { game: 'hearts', gameName: 'Hearts', sizes: [2, 3, 4], variant: ctx.variant.id, status: ctx.status });
    client.on(r => {
      if (dead) return;
      const inGame = r && r.ok && (r.role === 'host' || r.role === 'player') && (r.status === 'playing' || r.status === 'over');
      if (inGame) { if (!G) { L.hide(); GM.style.display = ''; G = game(GM, ctx, client, E); } G.update(r); }
      else { if (G) { G.destroy(); G = null; GM.style.display = 'none'; GM.innerHTML = ''; } L.show(); L.draw(r); }
    });
    client.resume();
  }).catch(e => { console.error(e); LB.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; });
  stage._hf = { friend: () => ({ client, game: G }) };
  return { destroy() { dead = true; G && G.destroy(); client && client.stop(); } };
}
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const RN = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'], SY = ['♠', '♥', '♦', '♣'], short = c => RN[c % 13] + SY[c / 13 | 0];
const DIRS = ['left', 'right', 'across'], passTo = (p, d) => d === 0 ? (p + 1) % 4 : d === 1 ? (p + 3) % 4 : (p + 2) % 4, passFrom = (p, d) => d === 0 ? (p + 3) % 4 : d === 1 ? (p + 1) % 4 : (p + 2) % 4;
function game(stage, ctx, client, E) {
  const { CARD_CSS, cardFace, cardSpan, cardBack, LOGO_PILL } = E;
  let room = null, v = null, me = 0, busy = false, leaveArm = 0, shown = -1, q = [], dispTrick = [], animT = null, dead = false, sel = new Set(), gotT = 0, gotSet = new Set();
  stage.innerHTML = `<style>${CARD_CSS}
  @media (max-width:520px){#status{padding-right:60px;line-height:1.3}}
  .hf{--cw:clamp(44px,calc((100vw - 56px) / 7),62px);--mw:clamp(44px,calc((100vw - 60px) / 6.4),62px);display:grid;grid-template-columns:1fr 2.2fr 1fr;grid-template-rows:auto auto auto;gap:6px;padding:10px 8px 12px}
  @media (min-width:700px){.hf{--cw:clamp(46px,calc((min(100vw,1100px) - 110px) / 13.4),72px);--mw:clamp(48px,7.4vh,74px)}.hf-mid{min-height:calc(var(--mw)*3.3)}}
  .hf-seat{display:flex;flex-direction:column;align-items:center;gap:3px;justify-content:center;text-align:center;font-size:12.5px;font-weight:700;min-width:0}
  .hf-seat .who{white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}.hf-seat.turn .who{background:#0d1517;border-radius:999px;padding:3px 10px}
  .hf-seat .fan{display:flex}.hf-seat .fan .ck{--w:20px}.hf-seat .fan .ck+.ck{margin-left:-15px}
  .hf-seat .bt{background:rgba(0,0,0,.28);border-radius:999px;padding:2px 8px;font-size:11.5px;white-space:nowrap}.hf-seat .bt b{font-size:13px}
  .hf-seat .off{display:inline-block;width:7px;height:7px;border-radius:50%;background:#ffb3b3;margin-left:5px;vertical-align:middle}
  .hf-n{grid-column:2;grid-row:1}.hf-w{grid-column:1;grid-row:2}.hf-e{grid-column:3;grid-row:2}
  .hf-mid{grid-column:2;grid-row:2;position:relative;min-height:calc(var(--mw)*3.3)}
  .hf-mid .ck{position:absolute;--w:var(--mw);left:50%;top:50%;margin:calc(var(--mw)*-.7) 0 0 calc(var(--mw)*-.5);transition:transform .35s,opacity .35s}
  .hf-mid .q0{transform:translateY(calc(var(--mw)*.85))}.hf-mid .q2{transform:translateY(calc(var(--mw)*-.85))}.hf-mid .q1{transform:translateX(calc(var(--mw)*-1.1))}.hf-mid .q3{transform:translateX(calc(var(--mw)*1.1))}
  .hf-mid .ck.go0{transform:translateY(300%);opacity:0}.hf-mid .ck.go2{transform:translateY(-300%);opacity:0}.hf-mid .ck.go1{transform:translateX(-300%);opacity:0}.hf-mid .ck.go3{transform:translateX(300%);opacity:0}
  .hf-mid .logo{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:6px}.hf-mid .logo small{font-weight:800;font-size:12px;opacity:.9;white-space:nowrap}
  .hf-me{grid-column:1 / 4;display:flex;flex-direction:column;gap:6px;align-items:center}
  .hf-hand{display:flex;flex-wrap:wrap;justify-content:center;gap:7px 4px;max-width:calc(var(--cw) * 7 + 36px);padding-top:6px}@media (min-width:700px){.hf-hand{max-width:none;flex-wrap:nowrap;gap:4px}}
  .hf-hand .ck.got{box-shadow:0 0 0 3px #fff,0 0 14px #fff}
  .hf-bar{display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;min-height:46px;text-align:center;font-weight:700}
  .hf-sum{background:#fff;color:#0d1517;border-radius:16px;padding:10px 12px;font-weight:700;font-size:13px;box-shadow:0 2px 10px rgba(0,0,0,.25);width:min(300px,96%)}
  .hf-sum table{border-collapse:collapse;width:100%}.hf-sum td{padding:2px 6px;text-align:right}.hf-sum td:first-child{text-align:left}.hf-sum tr.me{color:#017785}
  .hf-foot{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin:10px 2px 0;font-weight:700;color:var(--muted);font-size:13px}
  .hf-end{background:#fff;border-radius:20px;box-shadow:0 10px 30px rgba(1,60,68,.14);border:1px solid var(--line);padding:18px;text-align:center;margin:0 0 12px}.hf-end img{height:30px}.hf-end h2{font-size:28px;margin:6px 0 2px}.hf-end p{color:var(--muted);font-weight:700;margin:0 0 12px}.hf-end .acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
  @media (min-width:700px) and (max-height:900px){.hf{--mw:clamp(42px,6.4vh,60px);--cw:clamp(42px,8vh,68px);gap:4px;padding-top:8px}.hf-mid{min-height:calc(var(--mw)*3.25)}}
  @media (max-width:699px){.hf{--cw:clamp(40px,calc((100vw - 50px) / 7.2),50px);--mw:clamp(40px,calc((100vw - 60px) / 7.4),48px);gap:4px;padding:8px 6px 10px}
    .hf-mid{min-height:calc(var(--mw)*2.65)}.hf-mid .q0{transform:translateY(calc(var(--mw)*.62))}.hf-mid .q2{transform:translateY(calc(var(--mw)*-.62))}.hf-mid .q1{transform:translateX(calc(var(--mw)*-1.05))}.hf-mid .q3{transform:translateX(calc(var(--mw)*1.05))}
    .hf-seat{gap:2px;font-size:12px}.hf-seat .fan .ck{--w:16px}.hf-seat .fan .ck+.ck{margin-left:-12.5px}.hf-n{flex-direction:row;flex-wrap:wrap;gap:6px}
    .hf-hand{gap:5px 3px}.hf-foot{margin-top:6px}.hf-me{gap:4px}.hf-mid .logo .rlogo{width:84px;height:26px}.hf-mid .logo small{font-size:11px}}
  </style><div id="hfE"></div><div class="felt hf">
    <div class="hf-seat hf-n" id="hfs2"></div><div class="hf-seat hf-w" id="hfs1"></div><div class="hf-seat hf-e" id="hfs3"></div>
    <div class="hf-mid" id="hfM"></div>
    <div class="hf-me"><div class="hf-seat" id="hfs0"></div><div class="hf-bar" id="hfBar"></div><div class="hf-hand" id="hfH" aria-label="Your hand"></div></div></div>
    <div class="hf-foot"><span id="hfC">Just for fun · no points</span><button class="btn sm line" id="hfL">Leave game</button></div>`;
  const $ = s => stage.querySelector(s);
  const seatOfPos = p => v.seatOf.indexOf(p), player = p => room.players.find(x => x.seat === seatOfPos(p));
  const plain = p => { const pl = v.human[p] && player(p); return pl ? pl.name : v.ai[p] || 'Relaxtay ' + p; };
  const nameOf = p => p === me ? 'You' : plain(p);
  const posQ = p => (p - me + 4) % 4;
  const animating = () => q.length > 0 || !!animT;
  function paint() {
    if (!v) return; const over = room.status === 'over';
    for (let pos = 0; pos < 4; pos++) { const p = (me + pos) % 4, el = $('#hfs' + pos), pl = v.human[p] ? player(p) : null;
      el.classList.toggle('turn', !over && !animating() && v.phase === 'play' && v.turn === p);
      const hp = v.phase !== 'sum' && v.pts[p] ? ` · +${v.pts[p]}` : '', ps = v.phase === 'pass' && v.passWait.includes(p) && p !== me ? ' · passing…' : '';
      el.innerHTML = `<span class="who">${esc(pos ? nameOf(p) : 'You')}${pl && !pl.you && !pl.online && !pl.left ? '<span class="off" title="not connected"></span>' : ''}</span>${pos ? `<span class="fan">${Array.from({ length: Math.min(v.counts[p], 13) }, () => cardBack()).join('')}</span>` : ''}<span class="bt"><b>${v.score[p]}</b> pts${hp}${ps}</span>`; }
    paintMid(); paintHand(); paintBar();
    $('#hfC').textContent = over ? '' : room.players.some(p => !p.you && !p.online && !p.left) ? 'Waiting for a friend to reconnect…' : `Game ${room.code} · to ${v.target} · lowest wins · just for fun`;
  }
  function paintMid() {
    if (v.phase === 'sum' && !animating() && v.sum) { const s = v.sum;
      const order = [0, 1, 2, 3].map(i => (me + i) % 4), note = s.moon >= 0 ? `<div style="margin-bottom:6px">${esc(s.moon === me ? 'You shot the moon!' : plain(s.moon) + ' shot the moon!')} Everyone else gets 26.</div>` : '';
      $('#hfM').innerHTML = `<div class="hf-sum" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)"><div style="margin-bottom:4px">Hand ${s.hand}</div>${note}<table>${order.map(p => `<tr class="${p === me ? 'me' : ''}"><td>${esc(nameOf(p))}</td><td>+${s.add[p]}</td><td><b>${v.score[p]}</b></td></tr>`).join('')}</table></div>`; return; }
    if (v.phase === 'pass' && !animating()) { const to = passTo(me, v.passDir);
      $('#hfM').innerHTML = `<span class="logo">${LOGO_PILL}<small>Pass 3 ${DIRS[v.passDir]} to ${esc(plain(to))}</small></span>`; return; }
    $('#hfM').innerHTML = (dispTrick.length ? '' : `<span class="logo">${LOGO_PILL}<small>${v.broken ? 'Hearts are broken' : 'Hearts not broken yet'}</small></span>`) + dispTrick.map(t => cardSpan(t.c, 'q' + posQ(t.p))).join('');
  }
  const myPlay = () => room.status === 'playing' && v.phase === 'play' && v.turn === me && !animating() && !busy;
  const myPass = () => room.status === 'playing' && v.phase === 'pass' && !v.passedMine && !busy;
  function paintHand() {
    const L = myPlay() ? new Set(v.legal) : null, glow = Date.now() < gotT;
    $('#hfH').innerHTML = (v.phase === 'sum' && !animating() ? [] : v.hand).map(c => { const no = L && !L.has(c);
      return cardFace(c, (sel.has(c) && v.phase === 'pass' ? 'sel' : '') + (no ? ' no' : '') + (glow && gotSet.has(c) ? ' got' : ''), no ? 'aria-disabled="true"' : ''); }).join('');
  }
  function paintBar() {
    const B = $('#hfBar'); if (room.status === 'over' || animating()) { B.innerHTML = ''; return; }
    if (v.phase === 'pass') {
      if (!v.passedMine) { B.innerHTML = `<button class="fb alt" id="hfPass" ${sel.size === 3 ? '' : 'disabled'}>Pass ${sel.size}/3 ${DIRS[v.passDir]}</button>`; ctx.status(`Hand ${v.handNo}: pick 3 cards to pass ${DIRS[v.passDir]} to ${plain(passTo(me, v.passDir))}.`); }
      else { const w = v.passWait.filter(p => p !== me).map(plain); B.innerHTML = `<span>Waiting for ${esc(w.join(' & ') || 'the others')} to pass…</span>`; ctx.status('Cards passed. Waiting for the others.'); }
      return; }
    if (v.phase === 'sum') { const iReady = v.ready.includes(me), wait = v.seatOf.filter(p => v.human[p] && !v.ready.includes(p) && p !== me).map(plain);
      B.innerHTML = iReady ? `<span>Waiting for ${esc(wait.join(' & ') || 'the others')}…</span>` : '<button class="fb alt" id="hfNext">Next hand</button>';
      ctx.status(`Hand ${v.handNo} done. Lowest score wins when someone reaches ${v.target}.`); return; }
    B.innerHTML = '';
    if (Date.now() < gotT && v.got && v.got.length) { ctx.status(`You got ${v.got.map(short).join(', ')} from ${plain(passFrom(me, v.passDir))}.`); return; }
    if (v.turn === me) ctx.status(v.first && !dispTrick.length ? 'You have the 2 of clubs: tap it to lead.' : dispTrick.length ? 'Your turn: follow suit if you can.' : 'Your lead: tap a card.' + (v.broken ? '' : ' Hearts are not broken yet.'));
    else ctx.status(`${plain(v.turn)} is playing…`);
  }
  function pump() {
    if (dead || animT) return; const e = q.shift(); if (!e) { dispTrick = v.trick.slice(); paint(); if (room.status === 'over') endPanel(); return; }
    if (e.k === 'play') { dispTrick.push({ p: e.p, c: e.c }); paint(); animT = setTimeout(() => { animT = null; pump(); }, e.p === me ? 120 : 480); return; }
    if (e.k === 'take') { paint(); ctx.status(`${e.p === me ? 'You take' : plain(e.p) + ' takes'} the trick${e.tp ? ` (+${e.tp})` : ''}.`); animT = setTimeout(() => { stage.querySelectorAll('.hf-mid .ck').forEach(el => el.classList.add('go' + posQ(e.p))); animT = setTimeout(() => { animT = null; dispTrick = []; pump(); }, 420); }, 800); return; }
    if (e.k === 'swap') { sel.clear(); gotSet = new Set(v.got || []); gotT = Date.now() + 2200; dispTrick = []; paint(); animT = setTimeout(() => { animT = null; pump(); }, 1400); setTimeout(() => { if (!dead && !animating()) paint(); }, 2300); return; }
    if (e.k === 'deal') { dispTrick = []; sel.clear(); }
    pump();
  }
  function endPanel() {
    const res = room.result || {}, S = v.score, wp = res.winPos || [];
    const line = [0, 1, 2, 3].map(i => (me + i) % 4).map(p => `${nameOf(p)} ${S[p]}`).join(' · ');
    const here = room.players.filter(p => !p.left).length;
    const head = res.why === 'left' ? `${esc(room.players.find(p => p.seat === res.leaver)?.name || 'Your friend')} left the game.` : esc(line);
    const title = res.why === 'left' ? 'Game over' : wp.includes(me) ? (wp.length > 1 ? 'A tie for the win!' : 'You win!') : `${esc(wp.map(plain).join(' & '))} win${wp.length > 1 ? '' : 's'}!`;
    $('#hfE').innerHTML = `<div class="hf-end" role="status"><img src="/play-preview/img/logo.png" alt=""><h2>${title}</h2><p>${res.why === 'left' ? head : 'Lowest score wins · ' + head}</p><div class="acts">${here >= 2 ? '<button class="btn" id="hfRe">Play again</button>' : ''}<button class="btn line" id="hfX">${here >= 2 ? 'Leave' : 'New game'}</button></div></div>`;
    const re = $('#hfRe'); if (re) re.onclick = () => { re.disabled = true; client.rematch(); };
    $('#hfX').onclick = () => client.leave(); $('#hfL').style.display = 'none';
    ctx.status((wp.includes(me) ? 'You win! ' : 'Game over. ') + 'Just for fun, no points.');
  }
  async function send(a) { if (busy) return; busy = true; paintHand(); const r = await client.act(a); busy = false; if (!r.ok && r.msg) ctx.status(r.msg); if (!animating()) paint(); return r; }
  stage.addEventListener('click', e => {
    if (!v || room.status !== 'playing') return;
    if (e.target.closest('#hfNext')) { send({ type: 'next' }); return; }
    if (e.target.closest('#hfPass')) { if (sel.size === 3 && myPass()) send({ type: 'pass', cards: [...sel] }); return; }
    const el = e.target.closest('#hfH .ck'); if (!el) return; const c = +el.dataset.c;
    if (myPass()) { if (sel.has(c)) sel.delete(c); else if (sel.size < 3) sel.add(c); paintHand(); paintBar(); return; }
    if (!myPlay()) return;
    if (!v.legal.includes(c)) { el.classList.add('sh'); setTimeout(() => el.classList.remove('sh'), 260); ctx.status(v.first && v.hand.includes(39) ? 'Lead the 2 of clubs first.' : dispTrick.length ? 'You must follow suit.' : 'Hearts are not broken yet: lead another suit.'); return; }
    send({ type: 'play', c });
  });
  $('#hfL').onclick = () => { const b = $('#hfL'); if (Date.now() - leaveArm > 3000) { leaveArm = Date.now(); b.textContent = 'Tap again to leave'; setTimeout(() => { if (b.isConnected) b.textContent = 'Leave game'; }, 3000); return; } client.leave(); };
  function update(r) {
    room = r; if (!r.view) return; const nv = r.view, fresh = !v || shown < 0 || nv.evn < shown;
    if (v && nv.handNo !== v.handNo) sel.clear();
    v = nv; me = v.me;
    if (fresh) { shown = v.evn; q = []; dispTrick = v.trick.slice(); clearTimeout(animT); animT = null; }
    else { const newEv = v.ev.filter(e => e.n > shown); if (newEv.length) { shown = newEv[newEv.length - 1].n; q.push(...newEv); } }
    if (r.status === 'over' && !animating()) { $('#hfE').innerHTML || paint(); endPanel(); return; }
    if (r.status === 'playing') { $('#hfE').innerHTML = ''; $('#hfL').style.display = ''; }
    if (!animating()) { dispTrick = v.trick.slice(); paint(); } else if (!animT) pump(); else paint();
    if (!animT && q.length) pump();
  }
  return { update, destroy() { dead = true; clearTimeout(animT); }, room: () => room, view: () => v, idle: () => !animating() && !busy, sel: () => [...sel] };
}

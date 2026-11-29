// Pool Key Mystery on 2-6 devices (twodev2-board3-20261109, Tab for Ushey): one phone or iPad hosts, the others join with the code.
// The server (rooms-poolkey.mjs) deals and keeps every hand private; when you hold a card someone asks about, your own phone asks
// you which one to show, and only the asker sees it. Your notebook fills in by itself. With 2 phones Relaxtay is the 3rd detective.
// Loaded by poolkey.js for the variant { friend: true }; E = poolkey.js's own card art and names.
const KIT = import('./b3kit.js' + new URL(import.meta.url).search);
export function mountFriend(stage, ctx, E) {
  let inner = null, dead = false;
  KIT.then(K => { if (dead) return; inner = K.shell(stage, ctx, { game: 'poolkey', gameName: 'Pool Key Mystery', sizes: [2, 3, 4, 5, 6], make: (el, c, cl) => game(el, c, cl, E, K) }); });
  return { destroy() { dead = true; inner && inner.destroy(); } };
}
const SHORT = ['Marco', 'Lily', 'Gus', 'Hana', 'Hank', 'Cleo', 'Kitchen', 'Game Room', 'Movie Room', 'Hot Tub', 'Pool House', 'Bedroom', 'Towel', 'Float', 'Cooler', 'Flower Pot', 'Ice Bucket', 'Sun Hat'];
const CATN = ['Who', 'Where', 'Hidden in'], COL = ['#017785', '#0d1517', '#5d6d70', '#029bab', '#014b54', '#8a9a9c'];
function game(stage, ctx, client, E, K) {
  const { cardSvg, NAMES, WHO, WHERE, WHAT } = E, esc = K.esc, Q = K.eventQueue();
  let room = null, v = null, me = 0, pick = [-1, -1, -1], marking = false, marks = new Set(), busy = false, gid = null, popup = null, showO = null, endShown = false, dead = false;
  stage.innerHTML = `<style>
  .pk{position:relative;display:flex;flex-direction:column;gap:10px;width:min(100%,940px);margin:0 auto;font-family:Manrope,system-ui,sans-serif;color:#0d1517;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .pk-pl{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:2px}.pk-pl::-webkit-scrollbar{display:none}
  .pk-p{flex:1 0 auto;min-width:76px;display:flex;align-items:center;gap:6px;padding:6px 10px;border-radius:14px;background:#fff;border:2px solid #d9eef0;font:700 14px Manrope,sans-serif;white-space:nowrap}
  .pk-p.on{border-color:#017785;box-shadow:0 0 0 2px #017785}.pk-p i{width:12px;height:12px;border-radius:50%;flex:0 0 auto}.pk-p small{font-weight:600;color:#5b6b6e;font-size:12px}
  .pk-box{background:#fff;border-radius:20px;box-shadow:0 0 0 2px #d9eef0;padding:10px 10px 12px}
  .pk-h{display:flex;justify-content:space-between;align-items:center;margin:2px 4px 6px;font:800 13px Manrope,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#017785}.pk-h span{color:#5b6b6e;font-weight:600;letter-spacing:0;text-transform:none}
  .pk-row{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-bottom:8px}
  .pk-c{position:relative;border:0;border-radius:14px;background:#eef7f8;padding:4px 2px 6px;display:flex;flex-direction:column;align-items:center;gap:1px;font:700 11.5px/1.15 Manrope,sans-serif;color:#0d1517;cursor:pointer;touch-action:manipulation;min-height:78px;-webkit-tap-highlight-color:transparent}
  .pk-c svg{width:min(56px,100%);aspect-ratio:1;pointer-events:none}.pk-c b{font-weight:700;text-align:center;pointer-events:none;overflow-wrap:anywhere}
  .pk-c.sel{background:#017785;color:#fff;box-shadow:0 0 0 3px #014b54}.pk-c.sel svg{background:#fff;border-radius:12px}
  .pk-c.x{opacity:.5}.pk-c.x::after{content:'';position:absolute;left:12%;right:12%;top:38%;height:4px;background:#0d1517;border-radius:3px;transform:rotate(-24deg);opacity:.75}
  .pk-c em{position:absolute;top:2px;right:2px;font:800 9.5px Manrope,sans-serif;font-style:normal;background:#0d1517;color:#fff;border-radius:7px;padding:1px 5px;max-width:92%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;pointer-events:none}
  .pk-c em.me{background:#017785}.pk-c em.up{background:#5d6d70}
  .pk-acts{display:flex;gap:8px;flex-wrap:wrap}
  .pk-b{flex:1 1 120px;min-height:54px;border:0;border-radius:16px;background:#017785;color:#fff;font:800 17px Manrope,sans-serif;cursor:pointer;touch-action:manipulation}.pk-b:disabled{opacity:.35}
  .pk-b.alt{background:#0d1517}.pk-b.lite{background:#eef7f8;color:#017785;flex:0 1 auto;padding:0 16px}.pk-b.lite.on{background:#014b54;color:#fff}
  .pk-log{max-height:150px;overflow:auto;font:600 13.5px/1.35 Manrope,sans-serif;color:#33494c;padding:0 4px}.pk-log div{padding:5px 0;border-top:1px solid #e3eef0}.pk-log div:first-child{border-top:0}.pk-log b{color:#0d1517}
  .pk-ov{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(1,75,84,.55);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}
  .pk-ov.solid{background:#014b54}
  .pk-card{background:#fff;border-radius:24px;padding:22px 22px 18px;text-align:center;width:min(420px,100%);max-height:calc(100% - 8px);overflow:auto;box-shadow:0 20px 50px rgba(0,0,0,.25)}
  .pk-card h3{font-family:Gilda,Georgia,serif;font-weight:400;font-size:28px;margin:6px 0 6px}.pk-card p{margin:4px 0 14px;color:#33494c;font-weight:600;font-size:16px;line-height:1.4}
  .pk-logo{display:block;width:150px;height:40px;margin:0 auto;background:url(/play-preview/img/logo.png) center/contain no-repeat}
  .pk-trio{display:flex;justify-content:center;gap:8px;margin:6px 0 14px}.pk-trio .pk-c{width:96px;min-height:110px;font-size:13px;cursor:default}.pk-trio .pk-c svg{width:72px}
  .pk-trio .pk-c.pickme{cursor:pointer;box-shadow:0 0 0 3px #017785}
  .pk-go{min-height:56px;min-width:180px;border:0;border-radius:16px;background:#017785;color:#fff;font:800 18px Manrope,sans-serif;cursor:pointer;touch-action:manipulation}
  .pk-go.alt{background:#eef7f8;color:#017785;margin-top:8px}
  @media (min-width:700px){.pk-c{font-size:13px;min-height:96px}.pk-c svg{width:min(70px,100%)}.pk-log{max-height:200px;font-size:15px}}
  @media (max-width:440px){.pk-c{font-size:10.5px;letter-spacing:-.2px;padding:4px 1px 6px}}@media (max-width:360px){.pk-c{font-size:9.5px;min-height:70px}}
  
  .pk-p .fk-off{margin-left:2px}.pk-p.left{opacity:.6}
  </style><div id="pkE"></div><div class="pk" id="pk"><div class="pk-pl" id="pkPl"></div><div class="pk-box" id="pkPick"></div><div class="pk-acts"><button class="pk-b" id="pkAsk" disabled>Ask</button><button class="pk-b alt" id="pkSolve" disabled>Solve it</button><button class="pk-b lite" id="pkMark" aria-pressed="false">✏️ Mark</button></div>
  <div class="pk-box"><div class="pk-h">What happened<span id="pkTn"></span></div><div class="pk-log" id="pkLog"></div></div></div>` + K.footHTML('pkf');
  const $ = s => stage.querySelector(s);
  const nmr = () => K.namer(room, v), nm = p => nmr().nm(p), plain = p => nmr().plain(p);
  const chip = (c, cls = '', badge = '') => `<button class="pk-c ${cls}" data-c="${c}" type="button">${badge}${cardSvg(c)}<b>${SHORT[c]}</b></button>`;
  const H = h => `<b>${WHO[h[0]]}</b> · <b>${WHERE[h[1] - 6]}</b> · <b>${WHAT[h[2] - 12]}</b>`;
  const short = s => s.length > 9 ? s.slice(0, 8) + '…' : s;
  function info(c) {
    if (v.hand.includes(c)) return { t: 'Yours', k: 'me' }; if (v.up.includes(c)) return { t: 'Face up', k: 'up' };
    if (v.seen[c] != null) return { t: short(plain(v.seen[c])), k: '' }; if (v.told.includes(c)) return { t: 'Not it', k: 'up' }; return null; }
  const myTurn = () => room.status === 'playing' && v.phase === 'turn' && v.turn === me && !busy;
  function drawPick() {
    let h = '';
    for (let k = 0; k < 3; k++) { h += `<div class="pk-h">${CATN[k]}${k === 0 ? '<span>Your notebook</span>' : ''}</div><div class="pk-row">`;
      for (let i = 0; i < 6; i++) { const c = k * 6 + i, inf = info(c), x = inf || marks.has(c); h += chip(c, (pick[k] === c ? 'sel ' : '') + (x ? 'x' : ''), inf ? `<em class="${inf.k}">${esc(inf.t)}</em>` : ''); }
      h += '</div>'; }
    $('#pkPick').innerHTML = h;
    const ok = myTurn() && Q.idle() && pick.every(c => c >= 0); $('#pkAsk').disabled = !ok; $('#pkSolve').disabled = !ok;
    $('#pkMark').classList.toggle('on', marking); $('#pkMark').setAttribute('aria-pressed', marking ? 'true' : 'false');
  }
  function drawPl() { const n = nmr(), over = room.status === 'over';
    $('#pkPl').innerHTML = [...Array(v.np).keys()].map(p => `<div class="pk-p ${p === v.turn && !over ? 'on' : ''}"><i style="background:${COL[p]}"></i>${esc(n.nm(p))}${n.off(p) ? '<span class="fk-off" title="not connected"></span>' : ''}<small>${v.sit[p] ? ' · sits out' : ` · ${v.counts[p]} cards`}</small></div>`).join('');
    $('#pkTn').textContent = 'Round ' + v.rounds; }
  function logLine(e) {
    if (e.t === 'up') return `Face-up cards everyone can see: ${e.cards.map(c => '<b>' + NAMES[c] + '</b>').join(', ')}.`;
    if (e.t === 'ask') { const pass = e.passed.length ? ` ${e.passed.map(p => esc(nm(p))).join(', ')} had none.` : '';
      return `<b>${esc(nm(e.p))}</b> asked ${H(e.h)}.${pass} ${e.shower >= 0 ? `<b>${esc(nm(e.shower))}</b> showed ${e.p === me ? 'you' : esc(plain(e.p))} a card.` : '<b>Nobody</b> could show a card!'}`; }
    if (e.t === 'wrong') return `<b>${esc(nm(e.p))}</b> tried to solve it with ${H(e.h)}, and was wrong. ${e.p === me ? 'You sit' : esc(plain(e.p)) + ' sits'} out a turn.`;
    if (e.t === 'solved') return `<b>${esc(nm(e.p))}</b> solved it: ${H(e.h)}!`;
    if (e.t === 'sit') return `<b>${esc(nm(e.p))}</b> ${e.p === me ? 'sit' : 'sits'} out this turn.`;
    return '';
  }
  function drawLog() { $('#pkLog').innerHTML = v.log.length ? v.log.slice(-14).reverse().map(l => `<div>${logLine(l)}</div>`).join('') : '<div>Make a hunch to start.</div>'; }
  function draw() { drawPl(); drawPick(); drawLog(); K.footText($('#pkfC'), room); }
  function overlay(html) { const o = document.createElement('div'); o.className = 'pk-ov'; o.innerHTML = `<div class="pk-card">${html}</div>`; stage.appendChild(o); return o; }
  function pop(html) { if (popup) popup.remove(); popup = overlay(html); const o = popup; o.querySelectorAll('[data-ok]').forEach(b => b.addEventListener('click', () => { o.remove(); if (popup === o) popup = null; })); return o; }
  function say() {
    if (room.status === 'over') return; const n = nmr();
    if (v.phase === 'show') { const pd = v.pending; if (pd.shower === me) ctx.status(`${n.plain(pd.asker)} asked you. Pick a card to show`); else ctx.status(`${n.plain(pd.asker)} asked. Waiting for ${n.plain(pd.shower)} to show a card…`); return; }
    if (v.turn === me) ctx.status(pick.every(x => x >= 0) ? 'Tap Ask to check your hunch, or Solve it if you are sure' : 'Your turn: pick who, where and what it was hidden in, then tap Ask');
    else ctx.status(`${n.plain(v.turn)}’s turn${n.off(v.turn) ? ' (reconnecting…)' : ''}`);
  }
  function showPicker() {   // someone asked me and I hold one or more of their cards
    const pd = v.pending, mine = v.phase === 'show' && pd && pd.shower === me && pd.has;
    if (!mine) { if (showO) { showO.remove(); showO = null; } return; }
    if (showO && showO.isConnected) return;
    showO = overlay(`<h3>${esc(plain(pd.asker))} asks</h3><p>${H(pd.h)}<br>You have ${pd.has.length > 1 ? 'some of these' : 'one of these'}. Tap one to show ${esc(plain(pd.asker))}. Only ${esc(plain(pd.asker))} sees it.</p><div class="pk-trio">${pd.has.map(c => chip(c, 'pickme')).join('')}</div>`);
    showO.querySelectorAll('.pk-c').forEach(b => b.addEventListener('click', async () => { if (busy) return; busy = true; const r = await client.act({ type: 'show', c: +b.dataset.c }); busy = false; if (r.ok) { showO && showO.remove(); showO = null; } else if (r.msg) ctx.status(r.msg); if (Q.idle()) settle(); }));
  }
  function settle() {
    if (dead || !v) return; draw(); showPicker();
    if (room.status === 'over') { endPanel(); return; }
    endShown = false; $('#pkE').innerHTML = ''; $('#pkfL').style.display = ''; say();
  }
  async function show(e) {
    const n = nmr();
    if (e.k === 'ask') {
      if (e.p === me) { pop(e.shower >= 0 ? `<h3>${esc(n.plain(e.shower))} shows you</h3><div class="pk-trio">${chip(e.card)}</div><p>So it was not <b>${NAMES[e.card]}</b>. Your notebook crossed it out.</p><button class="pk-go" data-ok>OK</button>`
          : `<h3>Nobody had one!</h3><div class="pk-trio">${e.h.map(c => chip(c, v.hand.includes(c) ? 'x' : '')).join('')}</div><p>No other player holds any of these. ${e.h.some(c => v.hand.includes(c)) ? 'The ones that are not yours could be the answer!' : 'These could be the answer!'}</p><button class="pk-go" data-ok>OK</button>`);
        ctx.status(e.shower >= 0 ? `${n.plain(e.shower)} showed you a card` : 'Nobody could show a card!'); await K.wait(400); return; }
      draw(); ctx.status(`${n.plain(e.p)} asked: ${WHO[e.h[0]]} · ${WHERE[e.h[1] - 6]} · ${WHAT[e.h[2] - 12]}. ${e.shower >= 0 ? (e.shower === me ? 'You showed a card.' : n.plain(e.shower) + ' showed a card.') : 'Nobody could show one!'}`); await K.wait(e.shower === me ? 400 : 1600); return; }
    if (e.k === 'asking' && e.shower !== me) { ctx.status(`${n.plain(e.p)} asked. Waiting for ${n.plain(e.shower)} to show a card…`); await K.wait(300); return; }
    if (e.k === 'wrong') { if (e.p === me) pop(`<h3>Not quite!</h3><div class="pk-trio">${chip(e.card, 'x')}</div><p><b>${NAMES[e.card]}</b> is wrong (only you see this). You sit out your next turn.</p><button class="pk-go" data-ok>OK</button>`);
      else { ctx.status(`${n.plain(e.p)} tried to solve it and was wrong.`); await K.wait(1400); } return; }
    if (e.k === 'sit') { ctx.status(`${e.p === me ? 'You sit' : n.plain(e.p) + ' sits'} out this turn.`); await K.wait(700); return; }
    if (e.k === 'left') { ctx.status(`${n.plain(e.p)} left. Relaxtay plays their cards now.`); await K.wait(900); }
  }
  function endPanel() {
    if (endShown) return; endShown = true; const res = room.result || {}, n = nmr(), w = res.winners && res.winners[0], env = v.env || res.env || [];
    if (popup) { popup.remove(); popup = null; } if (showO) { showO.remove(); showO = null; }
    const story = env.length ? `${WHO[env[0]]} hid it in the ${WHERE[env[1] - 6]}, inside the ${WHAT[env[2] - 12].toLowerCase()}.` : '';
    if (res.why === 'left') K.endCard($('#pkE'), room, client, 'Game over', `${K.leaverName(room)} left the game.`);
    else if (res.why === 'long') K.endCard($('#pkE'), room, client, 'Game over', `Nobody solved it in time. ${story}`);
    else { K.endCard($('#pkE'), room, client, w === me ? 'You solved it!' : `${n.plain(w)} solved it!`, story);
      pop(`<span class="pk-logo" role="img" aria-label="Relaxtay"></span><h3>Mystery solved!</h3><div class="pk-trio">${env.map(c => chip(c)).join('')}</div><p>${w === me ? 'You' : '<b>' + esc(n.plain(w)) + '</b>'} solved it. <b>${WHO[env[0]]}</b> hid the pool key in the <b>${WHERE[env[1] - 6]}</b>, inside the <b>${WHAT[env[2] - 12].toLowerCase()}</b>.</p><button class="pk-go" data-ok>${w === me ? 'Yay!' : 'OK'}</button>`); }
    ctx.status((res.why === 'solved' ? (w === me ? 'You solved it! ' : `${n.plain(w)} solved it. `) : 'Game over. ') + 'Just for fun, no points.');
    $('#pkfL').style.display = 'none'; window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  const MK = () => 'rp:pk:marks:' + gid;
  const saveMarks = () => { try { localStorage.setItem(MK(), JSON.stringify([...marks])); } catch (e) { } };
  stage.addEventListener('click', async e => {
    if (!v) return; const c = e.target.closest('.pk-c'); if (c && $('#pkPick').contains(c)) { const id = +c.dataset.c, k = Math.floor(id / 6);
      if (marking) { if (info(id)) return; marks.has(id) ? marks.delete(id) : marks.add(id); saveMarks(); drawPick(); return; }
      if (!myTurn()) return; pick[k] = pick[k] === id ? -1 : id; drawPick(); say(); return; }
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'pkAsk' && !b.disabled) { busy = true; drawPick(); const r = await client.act({ type: 'ask', h: pick.slice() }); busy = false; if (r.ok) pick = [-1, -1, -1]; else if (r.msg) ctx.status(r.msg); if (Q.idle()) settle(); }
    else if (b.id === 'pkSolve' && !b.disabled) {
      const h = pick.slice(), o = overlay(`<h3>Solve it?</h3><div class="pk-trio">${h.map(x => chip(x)).join('')}</div><p>${H(h)}<br>Right and you win. Wrong and you sit out your next turn.</p><button class="pk-go" data-ok>Yes, solve it</button><br><button class="pk-go alt" data-no>Not yet</button>`);
      o.querySelector('[data-no]').onclick = () => o.remove();
      o.querySelector('[data-ok]').onclick = async () => { o.remove(); busy = true; const r = await client.act({ type: 'solve', h }); busy = false; if (r.ok) pick = [-1, -1, -1]; else if (r.msg) ctx.status(r.msg); if (Q.idle()) settle(); }; }
    else if (b.id === 'pkMark') { marking = !marking; drawPick(); ctx.status(marking ? 'Mark mode: tap a card to cross it out in your notebook (tap ✏️ Mark again to stop)' : 'Pick who, where and what, then tap Ask'); }
  });
  K.leaveButton($('#pkfL'), client);
  function update(r) {
    room = r; if (!r.view) return; v = r.view; me = v.me;
    if (gid !== v.gid) { gid = v.gid; pick = [-1, -1, -1]; endShown = false; marks = new Set(); try { (JSON.parse(localStorage.getItem(MK()) || '[]')).forEach(c => marks.add(c)); } catch (e) { } }
    const st = Q.feed(v, v.gid); if (st === 'fresh' || (Q.idle() && st === 'same')) { settle(); return; }
    draw(); Q.run(show, settle);
  }
  return { update, destroy() { dead = true; Q.stop(); popup && popup.remove(); showO && showO.remove(); }, room: () => room, view: () => v, idle: () => Q.idle() && !busy, popup: () => !!(popup && popup.isConnected) };
}

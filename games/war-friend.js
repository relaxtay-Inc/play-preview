// War on 2 devices (twodev2-cards1, Tab for Ushey): one phone or iPad hosts, the other joins with the 4-digit code.
// Each phone holds its own pile; both tap Flip and the server shows both cards and decides who takes them. Card art comes from war.js (E).
export function mountFriend(stage, ctx, E) {
  const V = new URLSearchParams(import.meta.url.split('?')[1] || '').get('v') || '';
  stage.innerHTML = `<div id="wfLobby"></div><div id="wfGame" style="display:none"></div>`;
  const LB = stage.querySelector('#wfLobby'), GM = stage.querySelector('#wfGame');
  let client = null, L = null, G = null, dead = false;
  import('/play-preview/rooms.js' + (V ? '?v=' + V : '')).then(RM => {
    if (dead) return; client = RM.roomClient('war');
    L = RM.lobby(LB, client, { game: 'war', gameName: 'War', sizes: [2], variant: ctx.variant.id, status: ctx.status });
    client.on(r => {
      if (dead) return;
      const inGame = r && r.ok && (r.role === 'host' || r.role === 'player') && (r.status === 'playing' || r.status === 'over');
      if (inGame) { if (!G) { L.hide(); GM.style.display = ''; G = game(GM, ctx, client, E); } G.update(r); }
      else { if (G) { G.destroy(); G = null; GM.style.display = 'none'; GM.innerHTML = ''; } L.show(); L.draw(r); }
    });
    client.resume();
  }).catch(e => { console.error(e); LB.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; });
  stage._wf = { friend: () => ({ client, game: G }) };
  return { destroy() { dead = true; G && G.destroy(); client && client.stop(); } };
}
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function game(stage, ctx, client, E) {
  const { CARD_CSS, cardSpan, cardBack, LOGO_PILL, RNAME } = E;
  let room = null, v = null, me = 0, busy = false, leaveArm = 0, dead = false, seen = 0, animT = null, showing = null;
  stage.innerHTML = `<style>${CARD_CSS}
  @media (max-width:520px){#status{padding-right:60px;line-height:1.3}}
  .wf{--cw:clamp(70px,20vw,110px);display:flex;flex-direction:column;align-items:center;gap:12px;padding:14px 10px 16px}
  @media (min-width:700px) and (max-height:900px){.wf{--cw:clamp(70px,12vh,104px);gap:8px;padding-top:10px}}
  @media (max-width:699px){.wf{--cw:clamp(60px,17vw,86px);gap:8px;padding:10px 8px 12px}.wf-bar{min-height:46px}}
  .wf-side{display:flex;align-items:center;gap:14px;font-weight:800}.wf-side .pile{position:relative}.wf-side .pile .ck{--w:calc(var(--cw)*.62)}
  .wf-side .pile .ck+.ck{position:absolute;left:3px;top:-3px}.wf-side .nm{display:flex;flex-direction:column;gap:2px}.wf-side .nm small{font-weight:700;opacity:.85}
  .wf-side .rd{background:#fff;color:#014b54;border-radius:999px;padding:2px 9px;font-size:12px;font-weight:800}
  .wf-side .off{display:inline-block;width:7px;height:7px;border-radius:50%;background:#ffb3b3;margin-left:5px;vertical-align:middle}
  .wf-mid{display:flex;gap:clamp(18px,6vw,48px);align-items:center;justify-content:center;min-height:calc(var(--cw)*1.45)}
  .wf-slot{display:flex;flex-direction:column;align-items:center;gap:6px}.wf-slot .ck{--w:var(--cw)}.wf-slot .ph{width:var(--cw);height:calc(var(--cw)*1.4);border-radius:calc(var(--cw)*.11);border:2px dashed rgba(255,255,255,.45)}
  .wf-slot .ck.win{box-shadow:0 0 0 4px #fff,0 0 20px #fff}.wf-slot small{font-weight:800;font-size:12px;opacity:.9}
  .wf-msg{min-height:28px;text-align:center}.wf-msg .bub{display:inline-block}
  .wf-bar{min-height:50px;display:flex;align-items:center;justify-content:center}
  .wf-foot{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin:10px 2px 0;font-weight:700;color:var(--muted);font-size:13px}
  .wf-end{background:#fff;border-radius:20px;box-shadow:0 10px 30px rgba(1,60,68,.14);border:1px solid var(--line);padding:18px;text-align:center;margin:0 0 12px}.wf-end img{height:30px}.wf-end h2{font-size:28px;margin:6px 0 2px}.wf-end p{color:var(--muted);font-weight:700;margin:0 0 12px}.wf-end .acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
  </style><div id="wfE"></div><div class="felt wf">
    <div class="wf-side" id="wfT"></div>
    <div class="wf-mid" id="wfM"></div>
    <div class="wf-msg" id="wfMsg"></div>
    <div class="wf-side" id="wfB"></div>
    <div class="wf-bar" id="wfBar"></div></div>
    <div class="wf-foot"><span id="wfC">Just for fun · no points</span><button class="btn sm line" id="wfL">Leave game</button></div>`;
  const $ = s => stage.querySelector(s);
  const op = () => 1 - me, pl = p => room.players.find(x => x.seat === p), plain = p => (pl(p) || {}).name || 'Your friend';
  function side(p) { const P = pl(p), n = v.counts[p], you = p === me, rdy = v.flip[p] && room.status === 'playing';
    return `<span class="pile">${n ? cardBack() + (n > 1 ? cardBack() : '') : '<span class="ck dn" style="opacity:.25"></span>'}</span><span class="nm"><span>${esc(you ? 'You' : plain(p))}${P && !you && !P.online && !P.left ? '<span class="off" title="not connected"></span>' : ''}</span><small>${n} card${n === 1 ? '' : 's'}</small></span>${rdy ? `<span class="rd">${you ? 'Flipped' : 'Ready'}</span>` : ''}`; }
  function paint() {
    if (!v) return; const over = room.status === 'over';
    $('#wfT').innerHTML = side(op()); $('#wfB').innerHTML = side(me);
    const L = showing || (v.last ? { up: v.last.steps[v.last.steps.length - 1].up, w: v.last.w, final: true } : null);
    const slot = (p, lbl) => `<div class="wf-slot">${L ? cardSpan(L.up[p], L.final && L.w === p ? 'win in' : 'in') : '<span class="ph"></span>'}<small>${lbl}</small></div>`;
    $('#wfM').innerHTML = slot(op(), esc(plain(op()))) + slot(me, 'You');
    const B = $('#wfBar');
    if (over || animT) B.innerHTML = '';
    else if (v.flip[me]) B.innerHTML = `<span style="font-weight:800">Waiting for ${esc(plain(op()))} to flip…</span>`;
    else B.innerHTML = `<button class="fb alt" id="wfFlip" ${busy ? 'disabled' : ''}>Flip</button>`;
    if (!over && !animT) ctx.status(`Flip ${Math.min(v.round + 1, v.limit)} of ${v.limit} · most cards after ${v.limit} flips wins.`);
    $('#wfC').textContent = over ? '' : room.players.some(p => !p.you && !p.online && !p.left) ? 'Waiting for a friend to reconnect…' : `Game ${room.code} · just for fun · no points`;
  }
  function msg(t) { $('#wfMsg').innerHTML = t ? `<span class="bub">${t}</span>` : ''; }
  function resultText(last) { const r = last.steps[last.steps.length - 1].up, w = last.w;
    if (w < 0) return 'Both ran out in a war: the cards are split.';
    const who = w === me ? 'You take' : esc(plain(w)) + ' takes';
    return `${last.war ? 'War! ' : ''}${RNAME[r[w] % 13]} beats ${RNAME[r[1 - w] % 13]}. ${who} ${last.won} cards.`; }
  function play(last) {   // show each war step for a moment, then the result
    const steps = last.steps; let i = 0;
    const step = () => { if (dead) return; const s = steps[i];
      showing = { up: s.up, w: last.w, final: i === steps.length - 1 }; paint();
      if (i < steps.length - 1) { msg(`${RNAME[s.up[0] % 13]} and ${RNAME[s.up[1] % 13]}: it’s a war! Three cards down, one up…`); i++; animT = setTimeout(step, 1300); return; }
      msg(resultText(last)); animT = null; showing = null; paint(); if (room.status === 'over') endPanel(); };
    clearTimeout(animT); animT = 1; step();
  }
  function endPanel() {
    if (animT) return; const res = room.result || {}, w = res.winners || [], here = room.players.filter(p => !p.left).length, c = v.counts;
    const title = res.why === 'left' ? 'Game over' : w.length > 1 ? 'It’s a tie!' : w.includes(me) ? 'You win!' : `${esc(plain(w[0]))} wins!`;
    const why = res.why === 'left' ? `${esc(plain(op()))} left the game.` : `You ${c[me]} cards · ${esc(plain(op()))} ${c[op()]} cards${v.wars ? ` · ${v.wars} war${v.wars === 1 ? '' : 's'}` : ''}`;
    $('#wfE').innerHTML = `<div class="wf-end" role="status"><img src="/play-preview/img/logo.png" alt=""><h2>${title}</h2><p>${why}</p><div class="acts">${here >= 2 ? '<button class="btn" id="wfRe">Play again</button>' : ''}<button class="btn line" id="wfX">${here >= 2 ? 'Leave' : 'New game'}</button></div></div>`;
    const re = $('#wfRe'); if (re) re.onclick = () => { re.disabled = true; client.rematch(); };
    $('#wfX').onclick = () => client.leave(); $('#wfL').style.display = 'none';
    ctx.status((w.length === 1 && w.includes(me) ? 'You win! ' : 'Game over. ') + 'Just for fun, no points.');
  }
  stage.addEventListener('click', async e => {
    if (!e.target.closest('#wfFlip') || !v || room.status !== 'playing' || busy || v.flip[me] || animT) return;
    busy = true; paint(); const r = await client.act({ type: 'flip' }); busy = false; if (!r.ok && r.msg) ctx.status(r.msg); paint();
  });
  $('#wfL').onclick = () => { const b = $('#wfL'); if (Date.now() - leaveArm > 3000) { leaveArm = Date.now(); b.textContent = 'Tap again to leave'; setTimeout(() => { if (b.isConnected) b.textContent = 'Leave game'; }, 3000); return; } client.leave(); };
  function update(r) {
    room = r; if (!r.view) return; const nv = r.view, prev = v; v = nv; me = v.me;
    if (r.status === 'playing') { $('#wfE').innerHTML = ''; $('#wfL').style.display = ''; }
    const n = v.last ? v.last.n : 0;
    if (prev && n > seen) { seen = n; play(v.last); return; }
    if (!prev || n < seen) { seen = n; msg(v.last ? resultText(v.last) : (v.flip[op()] ? `${esc(plain(op()))} is ready. Tap Flip!` : 'Both tap Flip. Higher card takes both.')); }
    if (prev && !prev.flip[op()] && v.flip[op()] && !v.flip[me]) msg(`${esc(plain(op()))} is ready. Tap Flip!`);
    paint(); if (r.status === 'over') endPanel();
  }
  return { update, destroy() { dead = true; clearTimeout(animT); }, room: () => room, view: () => v, idle: () => !busy && !animT && !dead };
}

// Who's Who on 2 devices (twodev2-board2, Tab for Ushey): one phone or iPad hosts, the other joins with the 4-digit code.
// Each phone gets its own secret person. The server (rooms.mjs + rooms-whoswho.mjs) answers every question from the other phone's
// secret, so answers are always honest and nobody can peek. Loaded by whoswho.js for the variant { friend: true }; faces come from E.
export function mountFriend(stage, ctx, E) {
  const V = new URLSearchParams(import.meta.url.split('?')[1] || '').get('v') || '';
  stage.innerHTML = `<div id="wfLobby"></div><div id="wfGame" style="display:none"></div>`;
  const LB = stage.querySelector('#wfLobby'), GM = stage.querySelector('#wfGame');
  let client = null, L = null, G = null, dead = false;
  import('/play-preview/rooms.js' + (V ? '?v=' + V : '')).then(RM => {
    if (dead) return; client = RM.roomClient('whoswho');
    L = RM.lobby(LB, client, { game: 'whoswho', gameName: 'Who’s Who', sizes: [2], variant: ctx.variant.id, status: ctx.status });
    client.on(r => {
      if (dead) return;
      const inGame = r && r.ok && (r.role === 'host' || r.role === 'player') && (r.status === 'playing' || r.status === 'over');
      if (inGame) { if (!G) { L.hide(); GM.style.display = ''; G = game(GM, ctx, client, E); } G.update(r); }
      else { if (G) { G.destroy(); G = null; GM.style.display = 'none'; GM.innerHTML = ''; } L.show(); L.draw(r); }
    });
    client.resume();
  }).catch(e => { console.error(e); LB.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; });
  stage._wwf = { friend: () => ({ client, game: G }) };
  return { destroy() { dead = true; G && G.destroy(); client && client.stop(); } };
}
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function safeB() { let p = document.getElementById('f1SafeB'); if (!p) { p = document.createElement('div'); p.id = 'f1SafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; }
function lim() { const tab = document.querySelector('.tabbar'), tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, vh = (window.visualViewport && window.visualViewport.height) || window.innerHeight; return vh - Math.max(tabH, safeB()) - 10; }
function game(stage, ctx, client, E) {
  const { PEOPLE, QS, face, BACK } = E;
  let room = null, v = null, seat = 0, busy = false, leaveArm = 0, guessing = false, down = new Set(), lastEvn = -1, cardKind = '', gameKey = '';
  stage.innerHTML = `<style>
  .ww-wrap{position:relative;display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .ww-hud{display:flex;gap:8px}.ww-hud div{flex:1 1 0;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .ww-hud b{font-size:17px;color:var(--brand-dd);overflow:hidden;text-overflow:ellipsis}.ww-hud small{font-weight:700;color:var(--muted);font-size:12px}.ww-hud div.on{background:var(--brand)}.ww-hud div.on b,.ww-hud div.on small{color:#fff}
  .ww-board{position:relative;display:grid;gap:8px;touch-action:none}
  .ww-c{position:relative;border:0;padding:0;background:transparent;touch-action:manipulation;-webkit-tap-highlight-color:transparent;min-height:56px}
  .ww-in{position:absolute;inset:0}
  .ww-c.flip .ww-in{animation:wwFl .32s ease}@keyframes wwFl{0%{transform:scaleX(1)}50%{transform:scaleX(.04)}100%{transform:scaleX(1)}}
  .ww-f,.ww-b{position:absolute;inset:0;border-radius:12px;overflow:hidden}
  .ww-f{background:#fff;border:2px solid var(--t100);display:flex;flex-direction:column;box-shadow:0 1px 3px rgba(1,60,68,.08)}
  .ww-f svg{flex:1;min-height:0;width:100%;display:block;background:linear-gradient(#eef7f8,#fff)}
  .ww-f .n{font-weight:800;font-size:14px;line-height:1.1;padding:3px 2px 4px;color:var(--ink);text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .ww-b{display:none}.ww-b svg{width:100%;height:100%;display:block}
  .ww-c.down .ww-f{display:none}.ww-c.down .ww-b{display:block}
  .ww-board.guess .ww-c:not(.down) .ww-f{border-color:var(--brand);box-shadow:0 0 0 3px var(--t200)}
  .ww-bar{display:flex;gap:8px;align-items:stretch}
  .ww-me{flex:none;display:flex;align-items:center;gap:8px;background:var(--t50);border:0;border-radius:16px;padding:4px 10px 4px 4px;min-height:64px;touch-action:manipulation;text-align:left}
  .ww-me .pic{width:52px;height:58px;border-radius:10px;overflow:hidden;background:#fff;border:2px solid var(--t200)}.ww-me .pic svg{width:100%;height:100%;display:block}
  .ww-me small{display:block;font-size:11px;font-weight:800;color:var(--muted);text-transform:uppercase;letter-spacing:.05em}.ww-me b{font-size:16px;color:var(--brand-dd)}
  .ww-btn{flex:1 1 0;min-height:64px;min-width:58px;border:2px solid var(--t200);border-radius:16px;background:#fff;color:var(--brand-dd);font:800 16px Manrope,system-ui,sans-serif;touch-action:manipulation;padding:0 8px}
  .ww-btn.pri{background:var(--brand);border-color:var(--brand);color:#fff}.ww-btn[disabled]{opacity:.4}.ww-btn.on{background:var(--brand-dd);border-color:var(--brand-dd);color:#fff}
  .ww-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:14px;background:rgba(13,21,23,.34);border-radius:16px;z-index:5}
  .ww-card{background:#fff;border-radius:22px;padding:20px 18px 16px;box-shadow:0 10px 40px rgba(13,21,23,.3);text-align:center;width:min(96%,460px);max-height:100%;overflow:auto;touch-action:pan-y}
  .ww-card img.lg{width:min(58%,200px);height:auto;display:block;margin:0 auto 8px}
  .ww-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:2px 0 6px}.ww-card p{margin:0 0 12px;color:var(--ink2);font-size:15px;line-height:1.4}
  .ww-card .k{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--brand);margin-bottom:2px}
  .ww-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 18px Manrope,system-ui,sans-serif;touch-action:manipulation;margin-top:8px}
  .ww-go.line{background:#fff;color:var(--brand-dd);border:2px solid var(--t200)}
  .ww-row{display:flex;gap:8px}.ww-row .ww-go{flex:1}
  .ww-ans{font:400 40px/1.1 Gilda,Georgia,serif;color:var(--brand-dd);margin:4px 0 6px}
  .ww-big{width:120px;height:136px;margin:4px auto 8px;border-radius:14px;overflow:hidden;border:2px solid var(--t200)}.ww-big svg{width:100%;height:100%;display:block;background:linear-gradient(#eef7f8,#fff)}
  .ww-qs{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:8px 0 4px;text-align:left}
  .ww-q{min-height:56px;border:2px solid var(--t200);border-radius:14px;background:#fff;color:var(--ink);font:700 15px Manrope,system-ui,sans-serif;padding:6px 10px;text-align:left;touch-action:manipulation;display:flex;align-items:center;justify-content:space-between;gap:6px}
  .ww-q:active{background:var(--t50)}.ww-q[disabled]{background:var(--soft);color:var(--muted);border-color:var(--line)}
  .ww-q i{font-style:normal;font-size:12px;font-weight:800;color:#fff;background:var(--brand);border-radius:8px;padding:2px 7px}.ww-q i.no{background:var(--muted)}
  .ww-log{font-size:13px;color:var(--muted);font-weight:700;text-align:center;min-height:18px}
  .ww-shake{animation:wwS .4s}@keyframes wwS{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
  @media (max-width:600px){.ww-f .n{font-size:12px}.ww-hud b{font-size:15px}.ww-btn{font-size:14px}.ww-me b{font-size:14px}.ww-me .pic{width:44px;height:50px}.ww-qs{grid-template-columns:1fr 1fr}.ww-q{font-size:14px}}
  
  @media (max-width:520px){#status{padding-right:60px;line-height:1.3}}
  .ww-hud .wf-lv{flex:none;min-height:0;padding:0 12px;white-space:nowrap}.ww-hud .onl,.ww-hud .off{width:8px;height:8px;border-radius:50%;background:#2bb673;flex:none;align-self:center}.ww-hud .off{background:#c9d3d4}
  .ww-hud div.on .onl{background:#fff}
  .wf-acts{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}.wf-acts .ww-go{flex:1;min-width:130px}
  .wf-two{display:flex;gap:12px;justify-content:center}.wf-two>div{text-align:center;font-weight:800;color:var(--ink2);font-size:13px}.wf-two .ww-big{width:96px;height:108px}
  </style><div class="ww-wrap" id="wwWrap"><div class="ww-hud"><div id="wwH0"></div><div id="wwH1"></div><button class="btn sm ghost wf-lv" id="wfLv">Leave</button></div>
  <div class="ww-board" id="wwBoard">${PEOPLE.map(p => `<button class="ww-c" data-i="${p.i}" aria-label="${p.name}, ${p.role}"><div class="ww-in"><div class="ww-f">${face(p)}<div class="n">${p.name}</div></div><div class="ww-b">${BACK}</div></div></button>`).join('')}</div>
  <div class="ww-log" id="wwLog"></div>
  <div class="ww-bar"><button class="ww-me" id="wwMe"><span class="pic" id="wwMeP"></span><span><small>Your person</small><b id="wwMeN"></b></span></button><button class="ww-btn pri" id="wwAsk">Ask a question</button><button class="ww-btn" id="wwGuess">Guess who</button></div>
  <div class="ww-ov" id="wwO" style="display:none"></div></div>`;
  const $ = q => stage.querySelector(q), WRAP = $('#wwWrap'), BOARD = $('#wwBoard'), OV = $('#wwO'), LOG = $('#wwLog'), cards = [...BOARD.querySelectorAll('.ww-c')];
  const nm = i => (room.players.find(p => p.seat === i) || {}).name || 'Your friend';
  const opp = () => 1 - seat, myTurn = () => room.status === 'playing' && v && v.turn === seat, say = t => ctx.status(t);
  const Q = id => QS.find(q => q.id === id);
  function layout() {
    const W = WRAP.getBoundingClientRect().width || 360, below = Math.max(0, WRAP.getBoundingClientRect().bottom - BOARD.getBoundingClientRect().bottom) + 4, room_ = Math.max(220, lim() - (BOARD.getBoundingClientRect().top + window.scrollY) - below);
    let best = null; for (const cols of [4, 6, 8]) { const rows = 24 / cols, cw = (W - 8 * (cols - 1)) / cols, ch = Math.min(cw * 1.3, (room_ - 8 * (rows - 1)) / rows); if (ch < cw * .8 || cw < 44) continue; const area = cw * ch; if (!best || area > best.area) best = { cols, cw, ch, area }; }
    if (!best) { const cols = W < 600 ? 4 : 6, rows = 24 / cols, cw = (W - 8 * (cols - 1)) / cols; best = { cols, cw, ch: Math.max(cw * .95, (room_ - 8 * (rows - 1)) / rows) }; }
    BOARD.style.gridTemplateColumns = `repeat(${best.cols}, 1fr)`; BOARD.style.gridAutoRows = Math.round(best.ch) + 'px';
  }
  function card(html, kind) { cardKind = kind || ''; OV.innerHTML = `<div class="ww-card">${html}</div>`; OV.style.display = ''; }
  const hide = () => { cardKind = ''; OV.style.display = 'none'; OV.innerHTML = ''; };
  function paint() {
    cards.forEach((c, i) => { const d = down.has(i); if (c.classList.contains('down') !== d) { c.classList.toggle('down', d); c.classList.remove('flip'); void c.offsetWidth; c.classList.add('flip'); } });
    const over = room.status === 'over', p0 = room.players.find(p => p.seat === opp()) || {};
    $('#wwH0').innerHTML = `<small>You</small><b>${24 - down.size} up</b>`; $('#wwH1').innerHTML = `<small>${esc(nm(opp()))}</small><b>${v.theirUp} up</b>${p0.left ? '' : `<span class="${p0.online ? 'onl' : 'off'}"></span>`}`;
    $('#wwH0').classList.toggle('on', !over && v.turn === seat); $('#wwH1').classList.toggle('on', !over && v.turn === opp());
    const sp = PEOPLE[v.secret]; $('#wwMeP').innerHTML = face(sp); $('#wwMeN').textContent = sp.name;
    const can = myTurn() && !busy; $('#wwAsk').disabled = !can; $('#wwGuess').disabled = !can; if (!can) guessing = false;
    $('#wwGuess').classList.toggle('on', guessing); $('#wwGuess').textContent = guessing ? 'Cancel guess' : 'Guess who'; BOARD.classList.toggle('guess', guessing);
    $('#wfLv').style.display = over ? 'none' : '';
  }
  function logLine() {
    const L = (v.log || []).filter(e => e.k === 'ask'); const last = L[L.length - 1]; if (!last) { LOG.textContent = 'Just for fun · no points'; return; }
    const q = Q(last.q); LOG.textContent = last.p === seat ? `You asked “${q.q}” ${nm(opp())}: ${last.a ? 'Yes' : 'No'}.` : `${nm(opp())} asked “${q.q}” Your ${PEOPLE[v.secret].name}: ${last.a ? 'Yes' : 'No'}.`;
  }
  function hint() {
    if (room.status !== 'playing') return; const away = room.players.some(p => !p.you && !p.online && !p.left);
    if (!myTurn()) { say(away ? `Waiting for ${nm(opp())} to reconnect…` : `${nm(opp())} is asking…`); return; }
    const L = (v.log || []).filter(e => e.k === 'ask'), last = L[L.length - 1], n = 24 - down.size;
    const pre = last && last.p !== seat ? `${nm(opp())} asked “${Q(last.q).q}” (${last.a ? 'Yes' : 'No'}). ` : '';
    say(guessing ? `Tap the face you think is ${nm(opp())}’s person.` : pre + (n <= 1 ? 'One face left! Tap Guess who.' : `Your turn: ask ${nm(opp())} a question, or guess.`));
  }
  function render() { if (!v) return; paint(); logLine(); hint(); }
  async function send(a) { if (busy) return null; busy = true; const r = await client.act(a); busy = false; if (r && r.room) update(r.room); if (r && !r.ok && r.msg) say(r.msg); return r; }
  function openAsk() { if (!myTurn()) return; guessing = false; paint(); const A = new Map(v.asked.map(x => [x.q, x.a]));
    card(`<div class="k">Ask ${esc(nm(opp()))}</div><h3>Pick a question</h3><div class="ww-qs">${QS.map(q => `<button class="ww-q" data-q="${q.id}" ${A.has(q.id) ? 'disabled' : ''}>${q.q}${A.has(q.id) ? `<i class="${A.get(q.id) ? '' : 'no'}">${A.get(q.id) ? 'Yes' : 'No'}</i>` : ''}</button>`).join('')}</div><button class="ww-go line" id="wwX">Back</button>`, 'ask');
    OV.querySelectorAll('.ww-q').forEach(b => b.onclick = () => ask(b.dataset.q)); $('#wwX').onclick = () => { hide(); paint(); }; }
  async function ask(qid) { if (!myTurn() || busy) return; OV.querySelectorAll('.ww-q').forEach(b => b.disabled = true); const r = await send({ type: 'ask', q: qid }); if (!r || !r.ok) { hide(); return; }
    const got = v.asked.find(x => x.q === qid); if (!got) { hide(); return; } const q = Q(qid), yes = got.a;
    const misfit = PEOPLE.filter(p => !down.has(p.i) && !!q.f(p) !== yes).map(p => p.i);
    card(`<div class="k">${esc(nm(opp()))} says</div><p style="margin:2px 0 0;font-weight:700">${q.q}</p><div class="ww-ans" id="wwAns">${yes ? 'Yes!' : 'No!'}</div><p>${misfit.length ? `${misfit.length} face${misfit.length > 1 ? 's don’t' : ' doesn’t'} fit. Flip them down, or tap faces yourself.` : 'No new faces to flip down.'}</p>${misfit.length ? `<div class="ww-row"><button class="ww-go line" id="wwSelf">I’ll flip them</button><button class="ww-go" id="wwFlip">Flip ${misfit.length} down</button></div>` : `<button class="ww-go" id="wwOk">OK</button>`}`, 'answer');
    if ($('#wwFlip')) { $('#wwFlip').onclick = () => { misfit.forEach(i => down.add(i)); hide(); paint(); flipMany(misfit); }; $('#wwSelf').onclick = () => { hide(); paint(); say('Tap the faces that don’t fit to flip them down.'); }; }
    else $('#wwOk').onclick = () => { hide(); paint(); };
  }
  let pend = 0; const flipSend = a => { pend++; client.act(a).finally(() => { pend--; }); };
  function flipMany(is) { flipSend({ type: 'flipmany', is }); }
  function tapCard(i) {
    if (room.status !== 'playing') return;
    if (guessing && myTurn()) { if (down.has(i)) return; const p = PEOPLE[i];
      card(`<div class="k">Your guess</div><h3>Is it ${p.name}?</h3><div class="ww-big">${face(p)}</div><p>A wrong guess loses the game.</p><div class="ww-row"><button class="ww-go line" id="wwNo">Not yet</button><button class="ww-go" id="wwYes">Guess ${p.name}</button></div>`, 'guess');
      $('#wwNo').onclick = () => hide(); $('#wwYes').onclick = () => { hide(); guessing = false; send({ type: 'guess', i }); }; return; }
    const d = !down.has(i); if (d) down.add(i); else down.delete(i); paint(); flipSend({ type: 'flip', i, down: d });
  }
  function endPanel() {
    const res = room.result || {}, w = res.winners || [], iWon = w.includes(seat), mine = PEOPLE[v.secret], th = v.theirSecret != null ? PEOPLE[v.theirSecret] : null, g = res.guess != null ? PEOPLE[res.guess] : null;
    let h, p;
    if (res.why === 'left') { h = 'You win!'; p = `${nm(res.leaver)} left the game.`; }
    else if (res.why === 'guess') { h = iWon ? 'You win!' : `${esc(nm(w[0]))} wins!`; p = iWon ? `You found ${nm(opp())}’s person, ${th ? th.name : ''}, in ${v.asked.length} question${v.asked.length === 1 ? '' : 's'}.` : `${nm(opp())} guessed your person, ${mine.name}.`; }
    else { h = iWon ? 'You win!' : `${esc(nm(w[0]))} wins!`; p = res.by === seat ? `You guessed ${g ? g.name : ''}, but it was ${th ? th.name : ''}.` : `${nm(opp())} guessed ${g ? g.name : ''}, but your person was ${mine.name}.`; }
    const here = room.players.filter(x => !x.left).length;
    card(`<img class="lg" src="/play-preview/img/logo.png" alt="Relaxtay"><h3>${h}</h3><p>${esc(p)}</p>${th ? `<div class="wf-two"><div><div class="ww-big">${face(mine)}</div>You: ${mine.name}</div><div><div class="ww-big">${face(th)}</div>${esc(nm(opp()))}: ${th.name}</div></div>` : ''}<div class="wf-acts">${here >= 2 ? '<button class="ww-go" id="wfRe">Play again</button>' : ''}<button class="ww-go line" id="wfX">${here >= 2 ? 'Leave' : 'New game'}</button></div>`, 'end');
    const re = $('#wfRe'); if (re) re.onclick = () => { re.disabled = true; client.rematch(); };
    $('#wfX').onclick = () => client.leave();
    say(iWon ? 'You win! Just for fun, no points.' : `${nm(w[0])} wins.`);
  }
  BOARD.addEventListener('click', e => { const c = e.target.closest('.ww-c'); if (c) tapCard(+c.dataset.i); });
  $('#wwAsk').onclick = openAsk; $('#wwGuess').onclick = () => { if (!myTurn()) return; guessing = !guessing; paint(); hint(); };
  $('#wwMe').onclick = () => { const sp = PEOPLE[v.secret]; card(`<div class="k">Your secret person</div><h3>${sp.name}</h3><div class="ww-big">${face(sp)}</div><p>${esc(sp.role)}. ${esc(nm(opp()))} can’t see this.</p><button class="ww-go" id="wwOk">OK</button>`, 'me'); $('#wwOk').onclick = hide; };
  { const b = $('#wfLv'); b.onclick = () => { if (Date.now() - leaveArm > 3000) { leaveArm = Date.now(); b.textContent = 'Tap again'; setTimeout(() => { if (b.isConnected) b.textContent = 'Leave'; }, 3000); return; } client.leave(); }; }
  const onRz = () => layout(); window.addEventListener('resize', onRz); [60, 300, 900].forEach(t => setTimeout(() => { if (stage.isConnected) layout(); }, t));
  function update(r) {
    room = r; if (!r.view) return; v = r.view; seat = r.seat;
    const key = r.code + ':' + v.secret + ':' + (v.asked.length === 0 && v.theyAsked.length === 0 ? 'new' : 'on');
    if (!busy && !pend) down = new Set(v.down);
    if (r.status === 'over') { render(); endPanel(); return; }
    if (cardKind === 'end') hide();
    if (key !== gameKey) { gameKey = key; layout(); }
    render();
  }
  return { update, destroy() { window.removeEventListener('resize', onRz); }, room: () => room, view: () => v, down: () => [...down] };
}

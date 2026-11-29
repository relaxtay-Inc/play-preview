// Memory Match on 2-4 devices (twodev2-board2, Tab for Ushey): one phone or iPad hosts, the others join with the 4-digit code.
// One shared board of real Relaxtay house photos. The server (rooms.mjs + rooms-memory.mjs) keeps the deck, so a phone learns a
// card only when it is turned over. Loaded by memory.js for the variant { friend: true }.
export function mountFriend(stage, ctx, E) {
  const V = new URLSearchParams(import.meta.url.split('?')[1] || '').get('v') || '';
  stage.innerHTML = `<div id="mfLobby"></div><div id="mfGame" style="display:none"></div>`;
  const LB = stage.querySelector('#mfLobby'), GM = stage.querySelector('#mfGame');
  let client = null, L = null, G = null, dead = false;
  import('/play-preview/rooms.js' + (V ? '?v=' + V : '')).then(RM => {
    if (dead) return; client = RM.roomClient('memory');
    L = RM.lobby(LB, client, { game: 'memory', gameName: 'Memory Match', sizes: [2, 3, 4], variant: ctx.variant.id, status: ctx.status, roomOpts: () => ({ cards: ctx.variant.n || 20 }) });
    client.on(r => {
      if (dead) return;
      const inGame = r && r.ok && (r.role === 'host' || r.role === 'player') && (r.status === 'playing' || r.status === 'over');
      if (inGame) { if (!G) { L.hide(); GM.style.display = ''; G = game(GM, ctx, client); } G.update(r); }
      else { if (G) { G.destroy(); G = null; GM.style.display = 'none'; GM.innerHTML = ''; } L.show(); L.draw(r); }
    });
    client.resume();
  }).catch(e => { console.error(e); LB.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; });
  stage._mmf = { friend: () => ({ client, game: G }) };
  return { destroy() { dead = true; G && G.destroy(); client && client.stop(); } };
}
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const BACK = '<span class="b"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 23 24 10l16 13" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 20v17h22V20" fill="none" stroke="#fff" stroke-width="3.4" stroke-linejoin="round"/><path d="M21 37v-9h6v9" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg></span>';
function game(stage, ctx, client) {
  let room = null, v = null, seat = 0, busy = false, leaveArm = 0, N = 0, missShown = -1, missT = null, built = '', dead = false, preloaded = '';
  stage.innerHTML = `<style>
  .mm-hud{display:flex;gap:10px;margin:0 0 12px;flex-wrap:wrap}.mm-hud div{background:var(--t50);border-radius:14px;padding:8px 14px;min-width:96px}.mm-hud b{display:block;font-size:22px;color:var(--brand-dd)}.mm-hud small{font-weight:700;color:var(--muted)}
  .mm-hud div.turn{background:var(--brand)}.mm-hud div.turn b,.mm-hud div.turn small{color:#fff}.mm-hud div.low{background:#ffe9ea}.mm-hud div.low b{color:#c8323a}
  .mm{display:grid;gap:var(--mmg,10px);margin:0 auto;perspective:900px;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .mm button{aspect-ratio:1/1.08;border:0;padding:0;margin:0;background:transparent;position:relative;transform-style:preserve-3d;-webkit-transform-style:preserve-3d;transition:transform .3s;border-radius:12px;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;font:inherit;color:inherit}
  .mm button *{pointer-events:none}
  .mm button .f,.mm button .b{position:absolute;inset:0;border-radius:12px;backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:hidden;display:grid;place-items:center}
  .mm button .b{background:#0d1517 url(/play-preview/img/logo-light.png) center/80% auto no-repeat;box-shadow:inset 0 0 0 3px #017785,inset 0 0 0 5px #0d1517,inset 0 0 0 6px rgba(255,255,255,.35),0 2px 6px rgba(1,60,68,.25)}.mm button .b svg,.mm.ph button .b svg{display:none!important}
  .mm button .b::after{content:none}
  .mm.ph button .b::after{width:52%}.mm.ph button .b svg{position:absolute;width:30%;opacity:.9}
  .mm.wait button .b{background:linear-gradient(90deg,var(--brand-d) 25%,var(--brand) 50%,var(--brand-d) 75%);background-size:300% 100%;animation:mmsk 1.2s infinite linear}@keyframes mmsk{from{background-position:100% 0}to{background-position:0 0}}
  .mm button .f{transform:rotateY(180deg);-webkit-transform:rotateY(180deg);background:#fff;box-shadow:inset 0 0 0 2px var(--t200)}
  .mm button .f svg{width:86%;height:86%}
  .mm button .f.p{display:flex;flex-direction:column;place-items:stretch;box-shadow:0 1px 4px rgba(1,60,68,.18)}
  .mm button .f.p img{display:block;width:100%;flex:1;min-height:0;object-fit:cover}
  .mm button .f.p span{display:block;padding:.28em .35em .32em;font-size:var(--mmf,12px);line-height:1.15;font-weight:800;color:#0d1517;text-align:center;background:#fff;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
  .mm button .f.p span i{display:block;font-style:normal;font-weight:700;color:var(--brand)}
  .mm button .f.nm{background:var(--t50);box-shadow:inset 0 0 0 2px var(--t200);padding:8%;text-align:center}
  .mm button .f.nm b{font-family:Gilda,serif;font-weight:400;font-size:calc(var(--mmf,12px) * 1.45);line-height:1.1;color:var(--brand-dd)}
  .mm button .f.nm small{display:block;margin-top:.4em;font-size:var(--mmf,12px);font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--brand)}
  .mm button .f.p .q{color:var(--muted);font-weight:700}.mm button .f.p.hide .n,.mm button.got .f.p.hide .q{display:none}.mm button.got .f.p.hide .n{display:-webkit-box}
  .mm button.up{transform:rotateY(180deg);-webkit-transform:rotateY(180deg)}.mm button.got .f{box-shadow:inset 0 0 0 3px var(--brand),0 1px 4px rgba(1,60,68,.18)}
  .mm button.got .f.p{outline:3px solid var(--brand);outline-offset:-3px}
  .mm-note{color:var(--muted);font-weight:700;margin:10px 0 0;text-align:center}
  
  @media (max-width:520px){#status{padding-right:60px;line-height:1.3}}
  .mf-top{display:flex;gap:8px;align-items:center;margin:0 0 12px}.mf-top .mm-hud{margin:0;flex:1 1 auto;min-width:0;flex-wrap:nowrap;overflow:hidden}.mf-top .btn{min-height:40px;white-space:nowrap;flex:none}
  .mm-hud div{min-width:0;flex:0 1 auto;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mm-hud div.gone{opacity:.5}.mm-hud .onl,.mm-hud .off{display:inline-block;width:8px;height:8px;border-radius:50%;background:#2bb673;margin-left:5px;vertical-align:middle}.mm-hud .off{background:#c9d3d4}.mm-hud div.turn .onl{background:#fff}
  .mm button.got .f.p .who{position:absolute;top:5px;left:5px;background:var(--brand);color:#fff;font-weight:800;font-size:11px;border-radius:8px;padding:2px 7px;max-width:80%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .mm button .f{visibility:hidden;transition:visibility 0s .15s}.mm button.up .f{visibility:visible}.mm button .b{transition:visibility 0s .15s}.mm button.up .b{visibility:hidden}
  .mf-end{background:#fff;border-radius:20px;box-shadow:0 10px 30px rgba(1,60,68,.14);border:1px solid var(--line);padding:18px;text-align:center;margin:0 0 12px}.mf-end img{height:30px}.mf-end h2{font-size:28px;margin:6px 0 2px}.mf-end p{color:var(--muted);font-weight:700;margin:0 0 12px}.mf-end .acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
  @media (max-width:560px){.mm-hud div{padding:6px 10px}.mm-hud b{font-size:18px}.mm-hud small{font-size:11.5px}.mf-top .btn{padding:0 10px}}
  </style><div id="mfE"></div><div class="mf-top"><div class="mm-hud" id="mfH"></div><button class="btn sm ghost" id="mfLv">Leave</button></div><div class="mm ph" id="mm"></div><p class="mm-note" id="mmN">Just for fun · no points</p>`;
  const $ = q => stage.querySelector(q), M = $('#mm'), btn = i => M.children[i];
  const pl = i => room.players.find(p => p.seat === i);
  const nm = i => (pl(i) || {}).name || 'Player ' + (i + 1), who = i => i === seat ? 'You' : nm(i);
  const myTurn = () => room.status === 'playing' && v && v.turn === seat, say = t => ctx.status(t);
  function build() {
    M.innerHTML = ''; for (let i = 0; i < N; i++) { const b = document.createElement('button'); b.type = 'button'; b.dataset.i = i; b.setAttribute('aria-label', 'Card ' + (i + 1)); b.innerHTML = BACK + '<span class="f p"></span>'; M.appendChild(b); }
    fit();
  }
  function fit() {
    if (!N) return; const W = Math.max(240, stage.clientWidth || 360), top = M.getBoundingClientRect().top + (window.scrollY || 0);
    const tb = document.querySelector('.tabbar'), tbh = tb && getComputedStyle(tb).display !== 'none' ? tb.offsetHeight : 0, ar = 1.08;
    const H = Math.max(N > 20 ? 300 : 260, (window.innerHeight || 800) - Math.max(0, top) - tbh - 40), gap = W < 500 ? 6 : 10; let best = null;
    for (let c = 3; c <= Math.min(10, N); c++) { const r = Math.ceil(N / c); const w = Math.min((W - gap * (c - 1)) / c, (H - gap * (r - 1)) / r / ar, 190); const sc = w * (N % c ? 0.93 : 1); if (!best || sc > best.sc) best = { c, w, sc }; }
    M.style.setProperty('--mmg', gap + 'px'); M.style.gridTemplateColumns = `repeat(${best.c},${Math.floor(best.w)}px)`; M.style.justifyContent = 'center';
    M.style.setProperty('--mmf', Math.max(9, Math.min(13, best.w * 0.085)).toFixed(1) + 'px');
  }
  const onR = () => fit(); window.addEventListener('resize', onR);
  function faceHTML(c) { return `<span class="f p">${c.s === 'got' ? `<span class="who">${esc(who(c.by))}</span>` : ''}<img src="${esc(c.photo)}" alt="" draggable="false" decoding="async"><span class="n">${esc(c.name)}</span></span>`; }
  function paint() {
    const holdMiss = v.miss && missShown !== v.miss.ply ? null : null;
    v.cards.forEach((c, i) => { const b = btn(i); if (!b) return; const showUp = c.s === 'up' || c.s === 'got' || (c.s === 'miss' && missT);
      const key = c.s === 'down' ? '' : c.slug + ':' + c.s + ':' + (c.by ?? ''); if (b._k !== key && key) { b._k = key; b.querySelector('.f').outerHTML = faceHTML(c); }
      b.classList.toggle('up', !!showUp); b.classList.toggle('got', c.s === 'got'); });
    M.classList.toggle('notme', !myTurn());
    $('#mfH').innerHTML = Array.from({ length: v.P }, (_, k) => (seat + k) % v.P).map(s => { const p = pl(s) || {}, on = room.status === 'playing' && v.turn === s;
      return `<div class="${on ? 'turn' : ''}${v.gone[s] ? ' gone' : ''}"><b>${v.pairs[s]}</b><small>${esc(who(s))}${v.gone[s] ? ' · left' : ''}${s === seat ? '' : `<span class="${p.online ? 'onl' : 'off'}"></span>`}</small></div>`; }).join('');
    $('#mfLv').style.display = room.status === 'over' ? 'none' : '';
  }
  function hint() {
    if (room.status !== 'playing') return; const L = v.last, away = room.players.find(p => !p.you && !p.online && !p.left && !v.gone[p.seat]);
    let pre = ''; if (L && L.k === 'pair') pre = L.p === seat ? `A pair: ${L.name}! ` : `${nm(L.p)} found ${L.name}. `; else if (L && L.k === 'miss' && L.p !== seat) pre = `${nm(L.p)} missed. `; else if (L && L.k === 'miss') pre = 'No match. ';
    if (myTurn()) say(pre + (v.open.length ? 'Now turn a second card.' : L && L.k === 'pair' && L.p === seat ? 'Go again: turn two cards.' : 'Your turn: turn two cards.'));
    else say(pre + (away && away.seat === v.turn ? `Waiting for ${away.name} to reconnect…` : `${nm(v.turn)}’s turn…`) + ` ${v.left} pair${v.left === 1 ? '' : 's'} left.`);
  }
  function endPanel() {
    const res = room.result || {}, w = res.winners || [], iWon = w.includes(seat), here = room.players.filter(p => !p.left).length;
    const h = res.why === 'left' ? 'You win!' : w.length > 1 ? (iWon ? 'A tie!' : 'A tie!') : iWon ? 'You win!' : `${esc(nm(w[0]))} wins!`;
    const p = res.why === 'left' ? `${nm(res.leaver)} left the game.` : Array.from({ length: v.P }, (_, s) => `${who(s)} ${v.pairs[s]}`).join(' · ') + ' pairs';
    $('#mfE').innerHTML = `<div class="mf-end" role="status"><img src="/play-preview/img/logo.png" alt=""><h2>${h}</h2><p>${esc(p)}</p><div class="acts">${here >= 2 ? '<button class="btn" id="mfRe">Play again</button>' : ''}<button class="btn line" id="mfX">${here >= 2 ? 'Leave' : 'New game'}</button></div>${here >= 2 ? '<p style="margin:10px 0 0;font-size:13px">Play again: new houses, the next player starts.</p>' : ''}</div>`;
    const re = $('#mfRe'); if (re) re.onclick = () => { re.disabled = true; client.rematch(); };
    $('#mfX').onclick = () => client.leave();
    say(iWon && w.length === 1 ? 'You win! Just for fun, no points.' : w.length > 1 ? 'A tie! Just for fun, no points.' : `${nm(w[0])} wins.`);
  }
  M.addEventListener('click', async e => { const b = e.target.closest('button'); if (!b || busy || !myTurn()) return; const i = +b.dataset.i, c = v.cards[i];
    if (c.s === 'got' || c.s === 'up') return; if (missT) { clearTimeout(missT); missT = null; }
    b.classList.add('up'); busy = true; const r = await client.act({ type: 'flip', i }); busy = false; if (r && r.room) update(r.room); if (r && !r.ok && r.msg) { say(r.msg); paint(); } });
  { const b = $('#mfLv'); b.onclick = () => { if (Date.now() - leaveArm > 3000) { leaveArm = Date.now(); b.textContent = 'Tap again'; setTimeout(() => { if (b.isConnected) b.textContent = 'Leave'; }, 3000); return; } client.leave(); }; }
  function update(r) {
    room = r; if (!r.view) return; v = r.view; seat = r.seat;
    const key = r.code + ':' + v.N + ':' + v.photos.join(','); if (key !== built) { built = key; N = v.N; build(); missShown = -1;
      if (preloaded !== key) { preloaded = key; v.photos.forEach(s => { const im = new Image(); im.src = s; }); } }
    if (v.miss && missShown !== v.miss.ply) { missShown = v.miss.ply; if (missT) clearTimeout(missT); missT = setTimeout(() => { missT = null; if (!dead && v) paint(); }, 1300); }
    if (!v.miss && missT) { clearTimeout(missT); missT = null; }
    paint();
    if (r.status === 'over') { endPanel(); return; }
    $('#mfE').innerHTML = ''; hint();
  }
  return { update, destroy() { dead = true; window.removeEventListener('resize', onR); if (missT) clearTimeout(missT); }, room: () => room, view: () => v, busy: () => busy };
}

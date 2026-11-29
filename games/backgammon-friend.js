// Backgammon on 2 devices (twodev2-board2, Tab for Ushey): one phone or iPad hosts, the other joins with the 4-digit code.
// The server (rooms.mjs + rooms-backgammon.mjs) rolls the dice and checks every step; this file draws the board and sends taps.
// Each phone sees the board from its own side (its home in the bottom right). Loaded by backgammon.js for the variant { friend: true }.
export function mountFriend(stage, ctx, E) {
  const V = new URLSearchParams(import.meta.url.split('?')[1] || '').get('v') || '';
  stage.innerHTML = `<div id="bfLobby"></div><div id="bfGame" style="display:none"></div>`;
  const LB = stage.querySelector('#bfLobby'), GM = stage.querySelector('#bfGame');
  let client = null, L = null, G = null, dead = false;
  import('/play-preview/rooms.js' + (V ? '?v=' + V : '')).then(RM => {
    if (dead) return; client = RM.roomClient('backgammon');
    L = RM.lobby(LB, client, { game: 'backgammon', gameName: 'Backgammon', sizes: [2], variant: ctx.variant.id, status: ctx.status });
    client.on(r => {
      if (dead) return;
      const inGame = r && r.ok && (r.role === 'host' || r.role === 'player') && (r.status === 'playing' || r.status === 'over');
      if (inGame) { if (!G) { L.hide(); GM.style.display = ''; G = game(GM, ctx, client, E); } G.update(r); }
      else { if (G) { G.destroy(); G = null; GM.style.display = 'none'; GM.innerHTML = ''; } L.show(); L.draw(r); }
    });
    client.resume();
  }).catch(e => { console.error(e); LB.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; });
  stage._bgf = { friend: () => ({ client, game: G }) };
  return { destroy() { dead = true; G && G.destroy(); client && client.stop(); } };
}
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function game(stage, ctx, client, E) {
  const { expand, tapDrag, tapUp, dieSvg } = E;
  let room = null, v = null, seat = 0, sel = null, busy = false, leaveArm = 0, lastPly = -1;
  stage.innerHTML = `<style>
  .bg-wrap{display:flex;flex-direction:column;align-items:center;gap:10px}
  .bg{--cw:calc(100% / 13.9);display:grid;grid-template-columns:repeat(6,1fr) .8fr repeat(6,1fr) 1.1fr;grid-template-rows:5fr 1.7fr 5fr;width:min(100%,820px,calc((100vh - 330px) * 1.22));min-width:300px;aspect-ratio:1.22;background:var(--t50);border-radius:16px;box-shadow:0 0 0 5px var(--brand-dd),var(--sh);overflow:hidden;position:relative;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  @media (max-width:520px){.bg{aspect-ratio:.88;width:min(100%,max(300px,calc((100vh - 470px) * .88)))}.bg-info{gap:0 12px;font-size:13px}}
  .bg button{border:0;padding:0;margin:0;background:none;min-width:0;min-height:0;position:relative;display:flex;flex-direction:column;align-items:center;gap:0;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:none}.bg button *{pointer-events:none}.bg button.tdov{background:rgba(1,119,133,.3)}.bg button.tdsrc .ck:last-child{opacity:.3}
  .bg .pt{padding:3% 0}.bg .pt.dn{flex-direction:column-reverse}
  .bg .pt::before{content:"";position:absolute;inset:0 6%;clip-path:polygon(0 0,100% 0,50% 88%);background:var(--brand);opacity:.92}
  .bg .pt.dn::before{clip-path:polygon(50% 12%,100% 100%,0 100%)}.bg .pt.alt::before{background:var(--t200)}
  .bg .pt.from .ck:last-child{box-shadow:inset 0 0 0 2px #017785,0 0 0 3px rgba(1,119,133,.45)}.bg .pt.from .ck.b:last-child{box-shadow:inset 0 0 0 2px #000,0 0 0 3px rgba(1,119,133,.6)}
  .bg .pt.sel,.bg .bg-bar.sel{background:rgba(13,21,23,.14)}.bg .tg{background:rgba(1,119,133,.2)}
  .bg .tg::after{content:"";position:absolute;left:50%;top:50%;width:62%;max-width:34px;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;border:3px solid #0d1517;background:rgba(255,255,255,.85);box-shadow:0 0 0 3px rgba(255,255,255,.6);z-index:3;animation:bgP 1s ease-in-out infinite alternate}@keyframes bgP{to{transform:translate(-50%,-50%) scale(.82)}}
  .bg .last{background:rgba(1,119,133,.1)}
  .bg .ck{width:90%;aspect-ratio:1;max-height:19%;flex:none;border-radius:50%;position:relative;z-index:2;display:grid;place-items:center;font:800 11px Manrope,sans-serif}
  .bg .ck.w{background:radial-gradient(circle at 35% 30%,#fff,#eef4f4 60%,#c9dcdf);box-shadow:inset 0 0 0 2px #017785,0 1px 2px rgba(0,0,0,.35);color:var(--brand-dd)}
  .bg .ck.b{background:radial-gradient(circle at 35% 30%,#56636a,#1b2527 60%,#080d0e);box-shadow:inset 0 0 0 2px #000,0 1px 2px rgba(0,0,0,.4);color:#fff}
  .bg .ck.hl{box-shadow:inset 0 0 0 2px #017785,0 0 0 3px #0d1517}
  .bg .bg-bar{grid-column:7;background:var(--brand-dd);padding:4% 0;justify-content:flex-start}.bg .bg-bar.dn{flex-direction:column-reverse}
  .bg .bg-tray{grid-column:14;background:var(--t100);padding:6% 10%;gap:2px;justify-content:flex-start}.bg .bg-tray.dn{flex-direction:column-reverse}
  .bg .bg-tray i{display:block;width:100%;height:5px;border-radius:2px;flex:none}.bg .bg-tray i.w{background:#fff;box-shadow:0 0 0 1px #017785}.bg .bg-tray i.b{background:#1b2527}
  .bg .bg-tray b{font:800 12px Manrope,sans-serif;color:var(--brand-dd);margin:2px 0}
  .bg .bg-mid{grid-column:1/15;grid-row:2;display:flex;align-items:center;justify-content:center;gap:12px;background:linear-gradient(var(--t50),var(--t100),var(--t50));border-block:2px solid var(--t200);z-index:4}
  .bg-die{width:clamp(30px,6.5vw,52px);height:clamp(30px,6.5vw,52px);transition:opacity .2s}.bg-die.used{opacity:.28}
  .bg .bg-mid .btn{min-height:40px;padding:0 18px}.bg .bg-mid .btn{background:var(--brand);color:#fff;border-radius:14px}.bg .bg-mid .btn.line{background:#fff;border:1.5px solid var(--line);color:var(--ink)}
  .bg-info{display:flex;gap:18px;flex-wrap:wrap;justify-content:center;font-weight:700;color:var(--ink2);font-size:14px}.bg-info b{color:var(--brand-dd)}
  .bgx-logo{display:block;width:132px;height:34px;background:url(/play-preview/img/logo.png) left center/contain no-repeat;margin:2px 0 10px;flex:none;margin:10px auto 0}
  
  @media (max-width:520px){#status{padding-right:60px;line-height:1.3}}
  .bf-top{display:flex;gap:6px 10px;flex-wrap:wrap;align-items:center;margin:0 0 10px;width:100%;max-width:820px}
  .bf-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;flex:1 1 auto;min-width:0}.bf-bar>div{display:flex;align-items:center;gap:7px;background:var(--t50);border-radius:12px;padding:6px 11px;font-weight:800;font-size:14px;color:var(--ink2);border:2px solid transparent}
  .bf-bar>div.on{border-color:var(--brand);background:#fff;box-shadow:0 4px 12px rgba(1,119,133,.18)}.bf-bar small{font-weight:700;color:var(--muted)}.bf-bar .room{margin-left:auto;background:none;padding:0;font-weight:700;color:var(--muted);font-size:12.5px;border:0}
  .bf-bar .bf-sw{width:14px;height:14px;border-radius:50%;box-shadow:0 0 0 1.5px #0d1517}.bf-bar .onl,.bf-bar .off{width:8px;height:8px;border-radius:50%;background:#2bb673}.bf-bar .off{background:#c9d3d4}
  .bf-top .btn{min-height:40px;white-space:nowrap}.bf-note{font-weight:600;color:var(--muted);font-size:14px;margin:0}.bf-note:empty{display:none}
  .bf-end{background:#fff;border-radius:20px;box-shadow:0 10px 30px rgba(1,60,68,.14);border:1px solid var(--line);padding:18px;text-align:center;margin:0 0 12px;width:100%;max-width:820px;box-sizing:border-box}.bf-end img{height:30px}.bf-end h2{font-size:28px;margin:6px 0 2px}.bf-end p{color:var(--muted);font-weight:700;margin:0 0 12px}.bf-end .acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
  .bg.wait{box-shadow:0 0 0 5px #9fb9bc,var(--sh)}
  @media (max-width:560px){.bf-bar .room{display:none}.bf-top{flex-wrap:nowrap;gap:6px}.bf-bar{flex-wrap:nowrap;gap:6px}.bf-bar>div{padding:5px 8px;font-size:13px;white-space:nowrap}.bf-bar small{font-size:11px}.bf-top .btn{padding:0 10px}}
  </style><div class="bg-wrap"><div id="bfE" style="width:100%;display:flex;justify-content:center"></div><div class="bf-top"><div class="bf-bar" id="bfP"></div><span class="bf-note" id="bfN"></span><button class="btn sm ghost" id="bfLv">Leave</button></div><div class="bg" id="bgB" aria-label="Backgammon board"></div><div class="bg-info" id="bgI"></div></div>`;
  const $ = q => stage.querySelector(q), BD = $('#bgB'), INFO = $('#bgI');
  // Display point i (1..24) from this phone's side: bottom row 12..7 | bar | 6..1 (your home bottom right), top row 13..18 | bar | 19..24
  const cell = i => i <= 12 ? { col: i >= 7 ? 13 - i : 14 - i, row: 3, dn: true } : { col: i <= 18 ? i - 12 : i - 11, row: 1, dn: false };
  let h = '';
  for (let i = 1; i <= 24; i++) { const { col, row, dn } = cell(i); h += `<button class="pt${dn ? ' dn' : ''}${i % 2 ? '' : ' alt'}" data-k="p${i}" style="grid-column:${col};grid-row:${row}" aria-label="Point ${i}"></button>`; }
  h += `<button class="bg-bar" data-k="bar-op" style="grid-row:1" aria-label="Their bar"></button><button class="bg-bar dn" data-k="bar-me" style="grid-row:3" aria-label="Your bar"></button>`;
  h += `<button class="bg-tray" data-k="off-op" style="grid-row:1" aria-label="Their home tray"></button><button class="bg-tray dn" data-k="off-me" style="grid-row:3" aria-label="Bear off"></button><div class="bg-mid" id="bgM"></div>`;
  BD.innerHTML = h; const M = $('#bgM');
  const el = k => BD.querySelector(`[data-k="${k}"]`);
  const me = () => v.mine, them = () => v.mine === 'w' ? 'b' : 'w';
  const kOf = (s, p) => s === me() ? (p === 25 ? 'bar-me' : p === 0 ? 'off-me' : 'p' + p) : (p === 25 ? 'bar-op' : p === 0 ? 'off-op' : 'p' + (25 - p));
  const pOf = k => k === 'bar-me' ? 25 : k === 'off-me' ? 0 : k[0] === 'p' ? +k.slice(1) : -1;
  const nm = i => (room.players.find(p => p.seat === i) || {}).name || 'Your friend';
  const opp = () => 1 - seat, myTurn = () => room.status === 'playing' && v && v.turn === me();
  const seatOf = s => s === 'w' ? v.white : 1 - v.white, nmS = s => seatOf(s) === seat ? 'You' : nm(seatOf(s));
  const say = t => ctx.status(t);
  function stack(n, s, hl) { let o = ''; const show = Math.min(n, 5); for (let j = 0; j < show; j++) o += `<span class="ck ${s}${hl && j === show - 1 ? ' hl' : ''}">${j === show - 1 && n > 5 ? n : ''}</span>`; return o; }
  function lastKeys() { const P = v.prev; if (!P || P.side === me() || (v.steps.length && v.turn === P.side)) return []; const ks = []; P.steps.forEach(x => { ks.push(kOf(P.side, x.p)); ks.push(kOf(P.side, x.t)); }); return ks; }
  function draw() {
    const fromK = new Set(), tgK = new Set(), legal = v.legal || [];
    if (myTurn() && v.phase === 'move') { legal.forEach(x => fromK.add(kOf(me(), x.p))); if (sel != null) legal.filter(x => x.p === sel).forEach(x => tgK.add(kOf(me(), x.t))); }
    const selK = sel != null ? kOf(me(), sel) : null, last = lastKeys(), c = v.c, m = me(), o = them();
    for (let i = 1; i <= 24; i++) { const b = el('p' + i), nm_ = c[m][i], no = c[o][25 - i], k = 'p' + i;
      b.innerHTML = nm_ ? stack(nm_, m, k === selK) : no ? stack(no, o, k === selK) : '';
      b.classList.toggle('from', fromK.has(k)); b.classList.toggle('sel', k === selK); b.classList.toggle('tg', tgK.has(k)); b.classList.toggle('last', last.includes(k)); }
    for (const [s, w] of [[m, 'me'], [o, 'op']]) { const bar = el('bar-' + w); bar.innerHTML = stack(c[s][25], s, selK === 'bar-' + w); bar.classList.toggle('sel', selK === 'bar-' + w); bar.classList.toggle('from', fromK.has('bar-' + w));
      const tr = el('off-' + w); tr.innerHTML = (c[s][0] ? `<b>${c[s][0]}</b>` : '') + Array(c[s][0]).fill(`<i class="${s}"></i>`).join(''); tr.classList.toggle('tg', tgK.has('off-' + w)); }
    let mid = '';
    if (room.status === 'playing' && (v.phase === 'open' || (v.phase === 'roll' && myTurn()))) mid = `<button class="btn" id="bgRoll">${v.phase === 'open' ? 'Roll to start' : 'Roll dice'}</button>`;
    if (v.dice.length && v.phase === 'move') { const ex = expand(v.dice), used = ex.length - v.rem.length; mid = ex.map((d, j) => dieSvg(d, j < used, v.turn === 'b')).join('') + mid; }
    else if (v.phase === 'roll' && v.prev && !myTurn()) mid = v.prev.dice.map(d => dieSvg(d, true, v.prev.side === 'b')).join('');
    if (myTurn() && v.phase === 'move' && v.canUndo) mid += `<button class="btn sm line" id="bgUndo">Undo</button>`;
    M.innerHTML = mid;
    INFO.innerHTML = [me(), them()].map(s => `<span>${esc(nmS(s))} (${s === 'w' ? 'white' : 'dark'}): <b>${v.pips[s]}</b> pips · ${v.c[s][0]} off</span>`).join('');
    BD.classList.toggle('wait', !myTurn() && room.status === 'playing' && v.phase !== 'open');
  }
  function bar() {
    const over = room.status === 'over';
    $('#bfP').innerHTML = [seat, opp()].map(i => { const p = room.players.find(x => x.seat === i) || {}, col = i === v.white ? 'w' : 'b';
      return `<div class="${!over && v.turn === col ? 'on' : ''}"><span class="bf-sw" style="background:${col === 'w' ? '#fff' : '#1d2a2c'}"></span>${esc(p.you ? 'You' : p.name)} <small>${col === 'w' ? 'white' : 'dark'}${p.left ? ' · left' : ''}</small>${p.you ? '' : `<span class="${p.online ? 'onl' : 'off'}" title="${p.online ? 'connected' : 'not connected'}"></span>`}</div>`; }).join('') + `<div class="room">Game ${esc(room.code)}</div>`;
    const away = room.players.some(p => !p.you && !p.online && !p.left);
    $('#bfN').textContent = over ? '' : away ? `Waiting for ${nm(opp())} to reconnect…` : ''; $('#bfLv').style.display = over ? 'none' : '';
  }
  function hint() {
    if (room.status !== 'playing') return; const o = v.opening, P = v.prev, L = v.lastRoll;
    if (v.phase === 'open') { say(`Tap Roll to start. The higher die moves first.`); return; }
    let pre = '';
    if (L && L.opening && v.steps.length === 0 && !P) pre = `${o.w > o.b ? nmS('w') : nmS('b')} won the opening roll ${Math.max(o.w, o.b)}-${Math.min(o.w, o.b)}. `;
    else if (P && P.side !== me() && v.turn === me() && v.phase === 'roll') pre = P.steps.length ? `${nm(opp())} moved ${P.dice.join('-')}. ` : `${nm(opp())} rolled ${P.dice.join('-')} and couldn’t move. `;
    else if (P && P.side === me() && !P.steps.length && v.turn !== me()) pre = `No moves with ${P.dice.join('-')}. `;
    if (!myTurn()) { say(pre + (v.phase === 'move' ? (pre && L && L.opening ? `${nm(opp())} is moving…` : `${nm(opp())} rolled ${v.dice.join('-')} and is moving…`) : `${nm(opp())} to roll…`)); return; }
    if (v.phase === 'roll') { say(pre + 'Your turn: tap Roll dice.'); return; }
    const legal = v.legal || []; if (sel == null && v.c[me()][25]) sel = 25;
    say(pre + (sel == null ? (pre && L && L.opening ? 'Tap a checker.' : `You rolled ${v.dice.join('-')}. Tap a checker.`) : sel === 25 ? 'Bring your checker in from the bar: tap a highlighted point.' : 'Tap a highlighted point to move there.'));
  }
  function endPanel() {
    const res = room.result || {}, w = res.winners || [], iWon = w.includes(seat);
    const kind = res.kind === 3 ? ' A backgammon!' : res.kind === 2 ? ' A gammon!' : '';
    const why = res.why === 'left' ? `${res.leaver != null ? nm(res.leaver) : 'Your friend'} left the game.` : (iWon ? 'You bore off all 15 checkers first.' : `${nm(w[0])} bore off all 15 checkers first.`) + kind;
    const here = room.players.filter(p => !p.left).length;
    $('#bfE').innerHTML = `<div class="bf-end" role="status"><img src="/play-preview/img/logo.png" alt=""><h2>${iWon ? 'You win!' : `${esc(nm(w[0]))} wins!`}</h2><p>${esc(why)}</p><div class="acts">${here >= 2 ? '<button class="btn" id="bfRe">Play again</button>' : ''}<button class="btn line" id="bfX">${here >= 2 ? 'Leave' : 'New game'}</button></div>${here >= 2 ? '<p style="margin:10px 0 0;font-size:13px">Play again swaps colors.</p>' : ''}</div>`;
    const re = $('#bfRe'); if (re) re.onclick = () => { re.disabled = true; client.rematch(); };
    $('#bfX').onclick = () => client.leave();
    say(iWon ? 'You win! Just for fun, no points.' : `${nm(w[0])} wins.`);
  }
  function render() { if (!v) return; bar(); if (!myTurn() || v.phase !== 'move') sel = null; else if (sel != null && !(v.legal || []).some(x => x.p === sel)) sel = v.c[me()][25] ? 25 : null; hint(); draw(); }
  async function send(a) { if (busy) return; busy = true; const r = await client.act(a); busy = false; if (r && r.room) update(r.room); if (r && !r.ok && r.msg) say(r.msg); return r; }
  function doStep(x) { sel = null; send({ type: 'step', p: x.p, d: x.d }).then(() => { if (v && myTurn() && v.phase === 'move') { if (v.c[me()][25]) sel = 25; render(); } }); }
  function act(b, kind) {
    if (!b || !v || busy) return;
    if (b.id === 'bgRoll') { if (room.status === 'playing' && (v.phase === 'open' || (v.phase === 'roll' && myTurn()))) send({ type: 'roll' }); return; }
    if (b.id === 'bgUndo') { if (myTurn() && v.canUndo) { sel = null; send({ type: 'undo' }); } return; }
    if (!myTurn() || v.phase !== 'move') return; const p = pOf(b.dataset.k); if (p < 0) return; const legal = v.legal || [];
    if (kind === 'drop') { const src = downP != null ? downP : sel; const xs = legal.filter(x => x.p === src && x.t === p); if (xs.length) { xs.sort((a, b) => a.d - b.d); doStep(xs[0]); } return; }
    if (sel != null) { const xs = legal.filter(x => x.p === sel && x.t === p); if (xs.length) { xs.sort((a, b) => a.d - b.d); doStep(xs[0]); return; } }
    if (kind === 'tap') { if (sel === p && p !== 25) { sel = null; render(); } return; }
    if (legal.some(x => x.p === p)) { sel = kind === 'key' && sel === p && p !== 25 ? null : p; render(); return; }
    if (!v.c[me()][25]) { sel = null; render(); }
  }
  const ghostOf = b => { const k = b.querySelector('.ck:last-child'); if (!k) return null; const r = k.getBoundingClientRect(), g = k.cloneNode(true); g.classList.remove('hl'); g.style.cssText = `width:${r.width}px;height:${r.height}px;max-height:none;filter:drop-shadow(0 8px 10px rgba(0,0,0,.35))`; const w = document.createElement('div'); w.className = 'bg'; w.style.cssText = 'background:none;box-shadow:none;overflow:visible;min-width:0;width:auto;aspect-ratio:auto;display:block'; w.appendChild(g); return w; };
  let downP = null; const canFrom = p => myTurn() && v.phase === 'move' && (v.legal || []).some(x => x.p === p);
  const amb = b => { if (sel == null || !myTurn() || v.phase !== 'move') return false; const p = pOf(b.dataset.k); return p >= 0 && p !== sel && canFrom(p) && (v.legal || []).some(x => x.p === sel && x.t === p); };
  BD.addEventListener('pointerdown', e => { const b = e.target.closest && e.target.closest('button[data-k]'); downP = b ? pOf(b.dataset.k) : null; if (downP != null && downP < 0) downP = null; }, true);
  const offTouch = tapDrag(BD, 'button[data-k]', act, { isSel: b => (sel != null && b.dataset.k === kOf(me(), sel)) || amb(b), ghost: ghostOf });
  tapUp(BD, '#bgRoll,#bgUndo', (e, b) => act(b, 'tap'));
  BD.addEventListener('click', e => { const b = e.target.closest('button'); if (b && (b.id === 'bgRoll' || b.id === 'bgUndo') && e.detail === 0) act(b, 'key'); });
  { const b = $('#bfLv'); b.onclick = () => { if (Date.now() - leaveArm > 3000) { leaveArm = Date.now(); b.textContent = 'Tap again'; setTimeout(() => { if (b.isConnected) b.textContent = 'Leave'; }, 3000); return; } client.leave(); }; }
  function update(r) {
    room = r; if (!r.view) return; v = r.view; seat = r.seat;
    if (v.ply !== lastPly) { lastPly = v.ply; }
    if (r.status === 'over') { render(); endPanel(); return; }
    $('#bfE').innerHTML = ''; render();
  }
  return { update, destroy() { offTouch && offTouch(); }, room: () => room, view: () => v, sel: () => sel };
}

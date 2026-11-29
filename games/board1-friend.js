// Board games on 2 devices (twodev2-board1, Tab for Ushey): Checkers, Four Up, Flip Side, Tic Tac Toe, Five in a Row, Dots & Docks,
// Nine Men's Morris. One phone or iPad hosts and gets a 4-digit code, the other joins with it (public/rooms.js lobby). The server
// (rooms-<game>.mjs) checks every move; this file only draws the board in the game's own look and sends moves.
// Loaded by each game's mount() for the variant { friend: true }: mountFriend(stage, ctx, '<game>', { ...the game's own helpers }).
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export function mountFriend(stage, ctx, game, E) {
  const SP = SPECS[game]; E = E || {};
  const V = new URLSearchParams(import.meta.url.split('?')[1] || '').get('v') || '';
  stage.innerHTML = `<style>${SHELL_CSS}</style><div id="bfOpt"></div><div id="bfLobby"></div><div id="bfGame" style="display:none"></div>`;
  const OP = stage.querySelector('#bfOpt'), LB = stage.querySelector('#bfLobby'), GM = stage.querySelector('#bfGame');
  let client = null, L = null, G = null, dead = false, mo = null;
  const OK = 'rp:b1opt:' + game; let opt = null; try { opt = localStorage.getItem(OK); } catch (e) { }
  if (SP.opts && !SP.opts.choices.some(c => String(c[0]) === opt)) opt = String(SP.opts.def);
  function drawOpts() {
    const show = SP.opts && !G && LB.querySelector('#rmHost');
    if (!show) { OP.innerHTML = ''; return; }
    if (OP.querySelector('.bf-opts')) return;
    OP.innerHTML = `<div class="bf-opts"><b>${esc(SP.opts.label)}</b><div class="bf-seg" role="group" aria-label="${esc(SP.opts.label)}">${SP.opts.choices.map(c => `<button data-o="${esc(c[0])}" class="${String(c[0]) === opt ? 'on' : ''}">${esc(c[1])}</button>`).join('')}</div><small>The host picks. Your friend gets the same board.</small></div>`;
    OP.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { opt = b.dataset.o; try { localStorage.setItem(OK, opt); } catch (e) { } OP.querySelectorAll('[data-o]').forEach(x => x.classList.toggle('on', x === b)); });
  }
  import('/play-preview/rooms.js' + (V ? '?v=' + V : '')).then(RM => {
    if (dead) return; client = RM.roomClient(game);
    L = RM.lobby(LB, client, { game, gameName: SP.name, sizes: [2], variant: ctx.variant.id, status: ctx.status, roomOpts: SP.opts ? () => ({ [SP.opts.key]: SP.opts.num ? +opt : opt }) : undefined });
    mo = new MutationObserver(drawOpts); mo.observe(LB, { childList: true, subtree: true }); drawOpts();
    client.on(r => {
      if (dead) return;
      const inGame = r && r.ok && (r.role === 'host' || r.role === 'player') && (r.status === 'playing' || r.status === 'over');
      if (inGame) { if (!G) { L.hide(); OP.innerHTML = ''; GM.style.display = ''; G = shell(GM, ctx, client, SP, E); } G.update(r); }
      else { if (G) { G.destroy(); G = null; GM.style.display = 'none'; GM.innerHTML = ''; } L.show(); L.draw(r); drawOpts(); }
    });
    client.resume();
  }).catch(e => { console.error(e); LB.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; });
  stage._b1 = { friend: () => ({ client, game: G }) };
  return { destroy() { dead = true; mo && mo.disconnect(); G && G.destroy(); client && client.stop(); } };
}
const SHELL_CSS = `@media (max-width:520px){#status{padding-right:60px;line-height:1.3}}
.bf-opts{max-width:760px;margin:0 auto 12px;background:#fff;border:1px solid var(--line);border-radius:18px;padding:12px 16px;display:flex;align-items:center;gap:8px 12px;flex-wrap:wrap;box-shadow:0 1px 2px rgba(1,60,68,.06)}
.bf-opts b{font-weight:800;font-size:14px;color:var(--ink2)}.bf-opts small{flex-basis:100%;color:var(--muted);font-weight:600;font-size:12.5px}
.bf-seg{display:flex;gap:6px;flex-wrap:wrap}.bf-seg button{font:inherit;font-weight:800;font-size:14px;min-height:42px;padding:0 14px;border-radius:12px;border:1.5px solid var(--t200);background:var(--soft);color:var(--ink2);cursor:pointer}.bf-seg button.on{background:var(--brand);border-color:var(--brand);color:#fff}
.bf{max-width:1180px;margin:0 auto}.bf-wrap{display:flex;gap:18px;flex-wrap:wrap;align-items:flex-start;justify-content:center}.bf-main{min-width:0;display:flex;flex-direction:column;align-items:center;flex:1 1 520px;max-width:900px}
.bf-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:0 0 10px}.bf-bar>div{display:flex;align-items:center;gap:7px;background:var(--t50);border-radius:12px;padding:6px 11px;font-weight:800;font-size:14px;color:var(--ink2);border:2px solid transparent;min-width:0}
.bf-bar>div.on{border-color:var(--brand);background:#fff;box-shadow:0 4px 12px rgba(1,119,133,.18)}.bf-bar small{font-weight:700;color:var(--muted)}.bf-bar .room{margin-left:auto;background:none;padding:0;font-weight:700;color:var(--muted);font-size:12.5px;border:0}
.bf-bar .bfsw{width:16px;height:16px;border-radius:50%;flex:none;display:inline-grid;place-items:center}.bf-bar .bfsw svg{width:16px;height:16px}.bf-bar .onl,.bf-bar .off{width:8px;height:8px;border-radius:50%;background:#2bb673;flex:none}.bf-bar .off{background:#c9d3d4}
.bf-side{flex:1;min-width:230px;max-width:330px;font-weight:700;color:var(--ink2)}@media (orientation:portrait){.bf-side{max-width:none;flex-basis:100%}}
.bf-info{font-weight:700;color:var(--ink2)}.bf-info .n{font-size:28px;font-weight:800;color:var(--brand-dd)}.bf-info p{font-weight:600;color:var(--muted);font-size:14px;margin:6px 0}
.bf-acts{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0 6px}.bf-acts .btn{min-height:44px}.bf-note{font-weight:700;color:var(--muted);font-size:13px;margin:4px 0}
.bf-ask{display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:#0d1517;color:#fff;border-radius:16px;padding:10px 14px;margin:0 0 10px}.bf-ask b{flex:1;min-width:150px}.bf-ask .btn.line{background:transparent;color:#fff;border-color:rgba(255,255,255,.4)}
.bf-end{background:#fff;border-radius:20px;box-shadow:0 10px 30px rgba(1,60,68,.14);border:1px solid var(--line);padding:16px;text-align:center;margin:0 0 12px}.bf-end img{height:30px}.bf-end h2{font-size:28px;margin:6px 0 2px}.bf-end p{color:var(--muted);font-weight:700;margin:0 0 12px}.bf-end .acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.bf-logo{display:block;width:120px;height:32px;background:url(/play-preview/img/logo.png) left center/contain no-repeat;margin:2px 0 8px}
.bf-wait{opacity:.92}
@media (orientation:landscape) and (min-width:700px){.bf-main{align-items:flex-end}}
@media (max-width:699px),(orientation:portrait){.bf-logo,.bf-info p{display:none}.bf-wrap{gap:8px}.bf-side{display:flex;flex-wrap:wrap;align-items:center;gap:4px 12px;min-width:0}.bf-info{display:flex;gap:4px 16px;flex-wrap:wrap;align-items:center}.bf-info .n{font-size:22px}.bf-acts{margin:2px 0;flex:1 1 100%}.bf-acts .btn{flex:1;min-height:42px;padding:0 8px}.bf-note{flex-basis:100%}.bf-bar{margin-bottom:8px}.bf-bar>div{padding:5px 9px;font-size:13px}}
@media (max-width:420px){.bf-bar .room{display:none}}
@media (max-width:699px),(orientation:portrait){.bf.over .bf-side{display:none}}
@media (max-width:699px){.bf-end{padding:10px 12px;margin-bottom:8px}.bf-end img{display:none}.bf-end h2{font-size:22px;margin:0}.bf-end p{margin:0 0 8px;font-size:14px}.bf-end .acts .btn{min-height:44px}.bf-end .swn{display:none}}`;
function shell(el, ctx, client, SP, E) {
  let room = null, v = null, seat = 0, busy = false, leaveArm = 0, R = null, lastKey = '';
  el.innerHTML = `<div class="bf"><div id="bfE"></div><div id="bfAsk"></div><div class="bf-bar" id="bfP"></div><div class="bf-wrap"><div class="bf-main" id="bfMain"></div>
  <div class="bf-side"><span class="bf-logo" role="img" aria-label="Relaxtay"></span><div class="bf-info" id="bfInfo"></div>
  <div class="bf-acts">${SP.draws ? '<button class="btn sm line" id="bfDr">Offer a draw</button>' : ''}<button class="btn sm line" id="bfRs">Resign</button><button class="btn sm ghost" id="bfLv">Leave game</button></div><div class="bf-note" id="bfN">Just for fun · no points</div></div></div></div>`;
  const $ = s => el.querySelector(s), MAIN = $('#bfMain');
  const nmSeat = i => (room.players.find(p => p.seat === i) || {}).name || 'Player ' + (i + 1);
  const seatOfCol = c => c === 0 ? v.first : 1 - v.first;
  const api = {
    E, ctx, el: MAIN,
    get v() { return v; }, get room() { return room; }, get busy() { return busy; },
    me: () => v ? v.me : 0, myTurn: () => !!(room && room.status === 'playing' && v && v.turn === v.me && !busy),
    nm: c => nmSeat(seatOfCol(c)), you: c => v && c === v.me,
    send, fit: () => fit(),
  };
  function render() {
    if (!room || !v) return; const over = room.status === 'over'; el.firstElementChild.classList.toggle('over', over);
    $('#bfP').innerHTML = [0, 1].map(c => { const s = seatOfCol(c), p = room.players.find(x => x.seat === s) || {}; const on = !over && v.turn === c;
      return `<div class="${on ? 'on' : ''}"><span class="bfsw" style="${SP.colors[c].sw}">${SP.colors[c].svg || ''}</span>${esc(p.name || '')}${p.you ? ' <small>(you)</small>' : ''}${p.left ? ' <small>left</small>' : p.you ? '' : `<span class="${p.online ? 'onl' : 'off'}" title="${p.online ? 'connected' : 'not connected'}"></span>`}</div>`; }).join('') + `<div class="room">Game ${esc(room.code)}</div>`;
    const ask = SP.draws && !over && v.draw === 1 - seat, asked = SP.draws && !over && v.draw === seat;
    $('#bfAsk').innerHTML = ask ? `<div class="bf-ask" id="bfDA"><b>${esc(nmSeat(1 - seat))} offers a draw</b><button class="btn sm" id="bfDY">Accept</button><button class="btn sm line" id="bfDN">No thanks</button></div>` : '';
    if (ask) { $('#bfDY').onclick = () => send({ type: 'draw' }); $('#bfDN').onclick = () => send({ type: 'nodraw' }); }
    const dr = $('#bfDr'); if (dr) { dr.disabled = over || busy || asked; dr.textContent = asked ? 'Draw offered' : 'Offer a draw'; }
    $('#bfRs').disabled = over || busy; $('.bf-acts').style.display = over ? 'none' : '';
    $('#bfN').textContent = over ? '' : room.players.some(p => !p.you && !p.online && !p.left) ? `Waiting for ${nmSeat(1 - seat)} to reconnect…` : 'Just for fun · no points';
    R.draw(v, api); $('#bfInfo').innerHTML = R.info ? R.info(v, api) : '';
    if (!over) ctx.status(R.status ? R.status(v, api) : v.turn === v.me ? 'Your turn.' : `${api.nm(1 - v.me)}’s turn…`);
    const key = room.status + ':' + (v.n || 0); if (key !== lastKey) { lastKey = key; fit(); }
  }
  function endPanel() {
    const res = room.result || {}, w = res.winners || [], iWon = w.includes(seat), draw = !w.length;
    const wc = w.length ? (w[0] === v.first ? 0 : 1) : null;
    const why = res.why === 'resign' ? `${res.loser === seat ? 'You' : nmSeat(res.loser)} resigned.` : res.why === 'left' ? `${res.leaver != null ? nmSeat(res.leaver) : 'Your friend'} left the game.` : res.why === 'agreed' ? 'You both agreed to a draw.'
      : (SP.why && SP.why(res, { iWon, draw, wc, nm: api.nm, v, winner: w.length ? nmSeat(w[0]) : '' })) || '';
    const here = room.players.filter(p => !p.left).length;
    $('#bfE').innerHTML = `<div class="bf-end" role="status"><img src="/play-preview/img/logo.png" alt=""><h2>${draw ? 'It’s a draw' : iWon ? 'You win!' : `${esc(nmSeat(w[0]))} wins!`}</h2><p>${esc(why)}</p><div class="acts">${here >= 2 ? '<button class="btn" id="bfRe">Play again</button>' : ''}<button class="btn line" id="bfX">${here >= 2 ? 'Leave' : 'New game'}</button></div>${here >= 2 ? `<p class="swn" style="margin:10px 0 0;font-size:13px">${esc(SP.swapNote || 'Play again swaps who goes first.')}</p>` : ''}</div>`;
    const re = $('#bfRe'); if (re) re.onclick = () => { re.disabled = true; client.rematch(); };
    $('#bfX').onclick = () => client.leave();
    ctx.status(draw ? 'Draw. Just for fun, no points.' : iWon ? 'You win! Just for fun, no points.' : `${nmSeat(w[0])} wins.`);
  }
  async function send(a) { if (busy) return { ok: false }; busy = true; const r = await client.act(a); busy = false; if (!r.ok && r.msg) { render(); ctx.status(r.msg); } else render(); return r; }
  // fit: the whole game fits under the page header with no scrolling (iPad both ways, phones): shrink the board until the page bottom fits.
  function lim() { const tb = document.querySelector('.tabbar'), tbH = tb && getComputedStyle(tb).display !== 'none' ? tb.getBoundingClientRect().height : 0; return (window.innerHeight || 800) - tbH - 10; }
  function bot() { let b = 0; for (const c of el.querySelectorAll('.bf-main,.bf-side,.bf-bar,#bfE,#bfAsk')) { const r = c.getBoundingClientRect(); if (r.height) b = Math.max(b, r.bottom); } return b + (window.scrollY || 0); }
  let fitT = 0;
  function fit() {
    const B = R && R.box && R.box(); if (!B || !el.isConnected) return; B.style.maxWidth = ''; MAIN.style.maxWidth = ''; const nat = B.getBoundingClientRect().width; if (!nat) return;
    const mn = Math.min(R.min || 260, nat), set = t => { B.style.maxWidth = Math.floor(mn + t * (nat - mn)) + 'px'; }; const over = () => bot() - lim();
    const done = () => { if (matchMedia('(orientation:landscape) and (min-width:700px)').matches) MAIN.style.maxWidth = Math.ceil(B.getBoundingClientRect().width) + 'px'; };
    set(1); if (over() <= 0) return done(); set(0); if (over() > 0) return done(); let lo = 0, hi = 1; for (let i = 0; i < 9; i++) { const m = (lo + hi) / 2; set(m); if (over() <= 0) lo = m; else hi = m; } set(lo); done();
  }
  const refit = () => { clearTimeout(fitT); fitT = setTimeout(fit, 120); }; addEventListener('resize', refit); addEventListener('orientationchange', refit);
  const tms = [200, 700, 1500].map(t => setTimeout(fit, t));
  const dr = $('#bfDr'); if (dr) dr.onclick = () => send({ type: 'draw' });
  $('#bfRs').onclick = () => { const b = $('#bfRs'); if (Date.now() - (b._arm || 0) > 3000) { b._arm = Date.now(); b.textContent = 'Tap again to resign'; setTimeout(() => { if (b.isConnected) b.textContent = 'Resign'; }, 3000); return; } b.textContent = 'Resign'; send({ type: 'resign' }); };
  $('#bfLv').onclick = () => { const b = $('#bfLv'); if (Date.now() - leaveArm > 3000) { leaveArm = Date.now(); b.textContent = 'Tap again to leave'; setTimeout(() => { if (b.isConnected) b.textContent = 'Leave game'; }, 3000); return; } client.leave(); };
  function update(r) {
    room = r; if (!r.view) return; v = r.view; seat = r.seat;
    const sz = SP.sizeKey ? SP.sizeKey(v) : 'x'; if (!R || R._sz !== sz) { R && R.destroy && R.destroy(); MAIN.innerHTML = ''; R = SP.make(MAIN, api, v); R._sz = sz; lastKey = ''; }
    if (r.status === 'over') { render(); endPanel(); fit(); return; }
    const hadEnd = !!$('#bfE').innerHTML; $('#bfE').innerHTML = ''; render(); if (hadEnd) fit();
  }
  return { update, R: () => R, destroy() { R && R.destroy && R.destroy(); tms.forEach(clearTimeout); removeEventListener('resize', refit); removeEventListener('orientationchange', refit); }, room: () => room, view: () => v, api };
}

const SPECS = {};

const CROWN = '<svg viewBox="0 0 24 24"><path d="M3 18l2-10 5 5 2-8 2 8 5-5 2 10z" fill="#017785" stroke="#014b54" stroke-width="1"/></svg>';
const CK_CSS = `.ck{display:grid;grid-template-columns:repeat(8,1fr);grid-template-rows:repeat(8,1fr);width:100%;max-width:min(900px,calc(100vh - 300px));aspect-ratio:1;border-radius:14px;overflow:hidden;box-shadow:0 0 0 4px var(--brand-dd),var(--sh);touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .ck button{border:0;padding:0;min-width:0;min-height:0;background:#eef7f8;display:grid;place-items:center;position:relative;touch-action:none;-webkit-tap-highlight-color:transparent;cursor:pointer}.ck button *{pointer-events:none}.ck button.tdov{box-shadow:inset 0 0 0 4px #fff}.ck button.tdsrc .pc{opacity:.3}.ck button.d{background:#017785}
  .ck button.last{box-shadow:inset 0 0 0 100px rgba(255,255,255,.18)}.ck button.sel{box-shadow:inset 0 0 0 4px #fff,inset 0 0 0 100px rgba(13,21,23,.35)}
  .ck .pc{width:78%;height:78%;border-radius:50%;display:grid;place-items:center;pointer-events:none}
  .ck .pc.r,.pc.ckg.r{background:radial-gradient(circle at 35% 30%,#fff,#eef7f8 55%,#b3dde2);box-shadow:0 3px 0 #7fb3ba,0 4px 6px rgba(0,0,0,.3)}
  .ck .pc.b,.pc.ckg.b{background:radial-gradient(circle at 35% 30%,#5a6668,#1f2a2c 60%,#0b1112);box-shadow:0 3px 0 #000,0 4px 6px rgba(0,0,0,.3)}
  .ck .pc svg,.ckg svg{width:58%;height:58%}.ck .pc.gone{opacity:.35}
  .ck button.tg::after{content:"";position:absolute;width:34%;height:34%;border-radius:50%;background:rgba(255,255,255,.85);box-shadow:0 0 0 3px rgba(1,75,84,.35)}
  .ck button.mv .pc{outline:3px solid #fff;outline-offset:2px}.ck.wait{box-shadow:0 0 0 4px #9fb9bc,var(--sh)}`;
const ckOwn = (p, side) => p && p.toLowerCase() === side, ckKing = p => p && p === p.toUpperCase();
SPECS.checkers = {
  name: 'Checkers', draws: true,
  colors: [{ name: 'White', sw: 'background:#fff;box-shadow:inset 0 0 0 2px #7fb3ba' }, { name: 'Dark', sw: 'background:#1f2a2c' }],
  why: (res, o) => res.why === 'nomoves' ? (o.iWon ? 'Your friend has no moves left.' : 'You have no moves left.') : res.why === 'quiet' ? '40 moves each with no capture.' : '',
  make(el, api) {
    const { moves, tapDrag } = api.E; let sel = -1, partial = null, flip = false, ply = -1;
    el.innerHTML = `<style>${CK_CSS}</style><div class="ck" id="ckB" role="grid" aria-label="Checkers board"></div>`;
    const BD = el.querySelector('#ckB');
    for (let d = 0; d < 64; d++) { const b = document.createElement('button'); BD.appendChild(b); }
    const side = () => api.me() === 0 ? 'r' : 'b', st = () => ({ b: api.v.b.slice(), turn: api.v.turn === 0 ? 'r' : 'b', quiet: api.v.quiet });
    const avail = () => { if (!api.myTurn()) return []; const ms = moves(st()); return partial ? ms.filter(m => partial.every((x, k) => m.path[k] === x)) : ms; };
    function draw(v) {
      if (v.ply !== ply) { ply = v.ply; sel = -1; partial = null; } flip = v.me === 1;
      const ms = avail(), step = partial ? partial.length : 1, from = new Set(ms.map(m => m.path[0])), cur = partial ? partial[partial.length - 1] : sel;
      const tg = new Set(ms.filter(m => sel >= 0 && m.path[step - 1] === cur).map(m => m.path[step]));
      const B = v.b.slice(); if (partial) { const p = B[partial[0]]; B[partial[0]] = null; B[cur] = p; }
      const lastP = v.last ? v.last.path : [], caps = new Set(v.last && v.ply === ply ? v.last.caps : []);
      [...BD.children].forEach((b, d) => { const i = flip ? 63 - d : d, p = B[i]; b.dataset.sq = i; b.className = ((i >> 3) + (i & 7)) % 2 ? 'd' : ''; b.disabled = !(((i >> 3) + (i & 7)) % 2);
        b.innerHTML = p ? `<span class="pc ${p.toLowerCase()}">${ckKing(p) ? CROWN : ''}</span>` : '';
        b.classList.toggle('sel', i === cur && cur >= 0); b.classList.toggle('tg', tg.has(i)); b.classList.toggle('mv', !partial && from.has(i)); b.classList.toggle('last', lastP.includes(i)); });
      BD.classList.toggle('wait', !api.myTurn());
    }
    const ghostOf = b => { const p = b.querySelector('.pc'); if (!p) return null; const r = p.getBoundingClientRect(), g = p.cloneNode(true); g.style.cssText = `width:${r.width}px;height:${r.height}px;border-radius:50%;display:grid;place-items:center`; g.className = p.className; g.classList.add('ckg'); return g; };
    function onSq(b, kind) {
      if (!api.myTurn()) return; const i = +b.dataset.sq, ms = avail();
      if (kind === 'tap' || (kind === 'key' && i === sel)) { if (!partial) { sel = -1; draw(api.v); } return; }
      const cur = partial ? partial[partial.length - 1] : sel, step = partial ? partial.length : 1;
      const next = ms.filter(m => cur >= 0 && m.path[step - 1] === cur && m.path[step] === i);
      if (next.length) { const np = [...(partial || [sel]), i]; const full = next.find(m => m.path.length === np.length);
        if (full && next.length === 1) { sel = -1; partial = null; api.send({ type: 'move', path: full.path }); return; } partial = np; sel = i; draw(api.v); return; }
      if (kind === 'drop') return;
      if (!partial && ms.some(m => m.path[0] === i)) { sel = i; draw(api.v); return; }
      if (!partial) { if (api.v.b[i] && ckOwn(api.v.b[i], side())) api.ctx.status(ms[0] && ms[0].caps.length ? 'You must capture: tap a piece with a ring.' : 'That piece can’t move. Tap a piece with a ring.'); sel = -1; draw(api.v); }
    }
    const off = tapDrag(BD, 'button[data-sq]', onSq, { isSel: b => +b.dataset.sq === sel && sel >= 0, ghost: ghostOf });
    return { draw, box: () => BD, min: 280,
      test: { pick() { const ms = moves(st()); return { type: 'move', path: ms[Math.floor(Math.random() * ms.length)].path }; }, taps: a => a.path.map(i => `#ckB button[data-sq="${i}"]`) }, destroy() { off && off(); },
      info: v => { const c = s => v.b.filter(p => ckOwn(p, s)).length; return `<div><span class="n">${c(side())}</span> your pieces</div><div><span class="n">${c(side() === 'r' ? 'b' : 'r')}</span> ${esc(api.nm(1 - v.me))}’s pieces</div><p>Captures are required. Reach the far side to crown a king, which moves both ways.</p>`; },
      status: v => { if (v.turn !== v.me) return `${api.nm(1 - v.me)}’s move…`; const ms = moves(st()); return partial ? 'Keep jumping: tap the next square.' : ms[0] && ms[0].caps.length ? 'Your move: you must capture.' : `Your move (${v.me === 0 ? 'white' : 'dark'}).`; } };
  },
};


const FU_CSS = `.fu{display:grid;gap:clamp(4px,1vw,8px);padding:clamp(8px,1.6vw,14px);width:100%;background:linear-gradient(160deg,#029bab,#017785 45%,#01606b);border-radius:20px;box-shadow:0 8px 0 var(--brand-dd),var(--sh);position:relative;touch-action:manipulation;box-sizing:border-box}
  .fu-col{border:0;padding:0;background:none;display:flex;flex-direction:column-reverse;gap:clamp(4px,1vw,8px);border-radius:999px;cursor:pointer;min-width:0;-webkit-tap-highlight-color:transparent}
  .fu-col:focus-visible{outline:3px solid #fff}.fu.go .fu-col:hover{background:rgba(255,255,255,.12)}
  .fu-c{aspect-ratio:1;border-radius:50%;background:#01505a;box-shadow:inset 0 3px 6px rgba(0,0,0,.45);position:relative;overflow:hidden}
  .fu-c i{position:absolute;inset:0;border-radius:50%}
  .fu-c i.p1{background:radial-gradient(circle at 38% 32%,#fff,#eef4f4 55%,#c4d8db);box-shadow:inset 0 0 0 3px rgba(1,119,133,.35)}
  .fu-c i.p2{background:radial-gradient(circle at 38% 32%,#3a4648,#0d1517 60%,#000);box-shadow:inset 0 0 0 3px rgba(255,255,255,.12)}
  .fu-c i.drop{animation:fuD .32s cubic-bezier(.4,0,.8,1)}@keyframes fuD{from{transform:translateY(var(--fy))}to{transform:none}}
  .fu-c i.last::after{content:"";position:absolute;inset:36%;border-radius:50%;background:rgba(1,96,107,.35)}
  .fu-c i.wn{animation:fuW .6s ease-in-out infinite alternate}.fu-c i.wn::after{content:"";position:absolute;inset:26%;border-radius:50%;border:3px solid var(--brand)}
  @keyframes fuW{to{transform:scale(.86)}}.fu.wait{filter:saturate(.75)}`;
SPECS.fourup = {
  name: 'Four Up',
  opts: { key: 'board', label: 'Board', def: 'classic', choices: [['classic', 'Classic 7×6'], ['big', 'Big Table 9×7'], ['five', 'Five Up 9×7']] },
  colors: [{ name: 'White', sw: 'background:#fff;box-shadow:inset 0 0 0 2px #017785' }, { name: 'Black', sw: 'background:#0d1517' }],
  sizeKey: v => v.W + 'x' + v.H,
  why: (res, o) => res.why === 'line' ? (o.iWon ? `You lined up ${o.v.K}!` : `${o.winner} lined up ${o.v.K}.`) : res.why === 'full' ? 'The board filled up with no line.' : '',
  make(el, api, v0) {
    const W = v0.W, H = v0.H; let seen = -1;
    el.innerHTML = `<style>${FU_CSS}</style><div class="fu" id="fuB" aria-label="Four Up board" style="grid-template-columns:repeat(${W},1fr);aspect-ratio:${W}/${H};max-width:min(${W * 120}px,calc((100vh - 300px) * ${W / H}))"></div>`;
    const BD = el.querySelector('#fuB');
    BD.innerHTML = Array.from({ length: W }, (_, c) => `<button class="fu-col" data-c="${c}" aria-label="Column ${c + 1}">${Array.from({ length: H }, (_, r) => `<span class="fu-c" data-r="${r}"></span>`).join('')}</button>`).join('');
    const cellEl = (c, r) => BD.children[c].children[r];
    function draw(v) {
      const anim = v.ply !== seen && seen >= 0 && v.last; seen = v.ply; const wn = new Set((v.win ? v.win.cells : []).map(([c, r]) => c + ',' + r));
      for (let c = 0; c < W; c++) for (let r = 0; r < H; r++) { const p = v.cells[c * H + r], e = cellEl(c, r), isLast = v.last && v.last.c === c && v.last.r === r;
        e.innerHTML = p ? `<i class="p${p}${isLast && anim ? ' drop' : ''}${isLast && !v.win ? ' last' : ''}${wn.has(c + ',' + r) ? ' wn' : ''}"></i>` : '';
        if (isLast && anim && p) e.firstChild.style.setProperty('--fy', `-${(H - r) * 118}%`); }
      BD.classList.toggle('go', api.myTurn()); BD.classList.toggle('wait', !api.myTurn() && !v.res);
      [...BD.children].forEach((b, c) => { b.disabled = !api.myTurn() || v.hts[c] >= H; });
    }
    BD.addEventListener('click', e => { const b = e.target.closest('.fu-col'); if (!b || !api.myTurn()) return; const c = +b.dataset.c; if (api.v.hts[c] >= H) return; api.send({ type: 'move', c }); });
    return { draw, box: () => BD, min: 260,
      test: { pick() { const ms = []; for (let c = 0; c < W; c++) if (api.v.hts[c] < H) ms.push(c); return { type: 'move', c: ms[Math.floor(Math.random() * ms.length)] }; }, taps: a => [`#fuB .fu-col[data-c="${a.c}"]`] },
      info: v => `<div><b>Line up ${v.K}</b> across, down or on a diagonal to win.</div><p>Tap a column to drop a disc.</p>`,
      status: v => v.turn === v.me ? `Your turn: tap a column (${v.me === 0 ? 'white' : 'black'}).` : `${api.nm(1 - v.me)}’s turn…` };
  },
};


const FS_CSS = `.fs{display:grid;gap:3px;padding:8px;width:100%;max-width:min(900px,calc(100vh - 300px));aspect-ratio:1;border-radius:18px;background:linear-gradient(145deg,var(--brand-d),var(--brand-dd));box-shadow:var(--sh);box-sizing:border-box}
  .fs button{border:0;padding:0;min-width:0;min-height:0;border-radius:7px;background:#017785;display:grid;place-items:center;position:relative;-webkit-tap-highlight-color:transparent}
  .fs button.ok{cursor:pointer}.fs button.ok::after{content:"";width:26%;height:26%;border-radius:50%;background:rgba(255,255,255,.55)}
  .fs .dk{width:82%;height:82%;border-radius:50%;pointer-events:none;transition:transform .25s}
  .fs .dk.p1{background:radial-gradient(circle at 35% 30%,#3a4648,#0d1517 65%);box-shadow:0 2px 0 #000,0 3px 6px rgba(0,0,0,.35)}
  .fs .dk.p2{background:radial-gradient(circle at 35% 30%,#fff,#e6f2f3 65%,#c5dfe2);box-shadow:0 2px 0 #9cc4c9,0 3px 6px rgba(0,0,0,.25)}
  .fs .dk.fl{animation:fsflip .35s}.fs button.last .dk{outline:3px solid var(--gold);outline-offset:1px}
  @keyframes fsflip{0%{transform:scaleX(1)}50%{transform:scaleX(.1)}100%{transform:scaleX(1)}}
  .fs-sc{display:flex;gap:10px;margin-bottom:6px;flex:1 1 100%}.fs-sc>div{flex:1;border:1.5px solid var(--line);border-radius:14px;padding:8px 10px;display:flex;align-items:center;gap:10px;min-width:0}
  .fs-sc i{width:24px;height:24px;border-radius:50%;flex:none}.fs-sc i.p1{background:#0d1517}.fs-sc i.p2{background:#fff;box-shadow:inset 0 0 0 2px var(--t200)}
  .fs-sc b{font-size:26px;color:var(--brand-dd);line-height:1}.fs-sc small{display:block;font-size:12px;color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}`;
SPECS.flipside = {
  name: 'Flip Side',
  opts: { key: 'size', num: true, label: 'Board', def: '8', choices: [['8', 'Classic 8×8'], ['6', 'Quick 6×6']] },
  colors: [{ name: 'Dark', sw: 'background:#0d1517' }, { name: 'Light', sw: 'background:#fff;box-shadow:inset 0 0 0 2px #b3dde2' }],
  sizeKey: v => String(v.size),
  why: (res) => res.score ? `${Math.max(...res.score)}–${Math.min(...res.score)} at the end.` : '',
  make(el, api, v0) {
    const n = v0.size, { moves } = api.E; let seen = -1;
    el.innerHTML = `<style>${FS_CSS}</style><div class="fs" id="fsB" role="grid" aria-label="Flip Side board" style="grid-template-columns:repeat(${n},1fr);grid-template-rows:repeat(${n},1fr)"></div>`;
    const BD = el.querySelector('#fsB');
    for (let i = 0; i < n * n; i++) { const b = document.createElement('button'); b.dataset.sq = i; b.setAttribute('aria-label', `Row ${Math.floor(i / n) + 1} column ${i % n + 1}`); BD.appendChild(b); }
    const st = () => ({ n, b: api.v.b.slice(), turn: api.v.turn + 1 });
    function draw(v) {
      const anim = v.ply !== seen && seen >= 0; seen = v.ply; const fl = new Set(anim && v.last ? v.last.fl : []), ms = new Set(api.myTurn() ? moves(st()) : []);
      [...BD.children].forEach((b, i) => { const p = v.b[i]; b.innerHTML = p ? `<span class="dk p${p}${fl.has(i) ? ' fl' : ''}"></span>` : ''; b.classList.toggle('ok', ms.has(i)); b.classList.toggle('last', !!v.last && v.last.i === i); b.disabled = !ms.has(i); });
    }
    BD.addEventListener('click', e => { const b = e.target.closest('button[data-sq]'); if (!b || !api.myTurn() || !b.classList.contains('ok')) return; api.send({ type: 'move', i: +b.dataset.sq }); });
    return { draw, box: () => BD, min: 270,
      test: { pick() { const ms = moves(st()); return { type: 'move', i: ms[Math.floor(Math.random() * ms.length)] }; }, taps: a => [`#fsB button[data-sq="${a.i}"]`] },
      info: v => `<div class="fs-sc">${[0, 1].map(c => `<div><i class="p${c + 1}"></i><span><b>${v.c[c]}</b><small>${esc(c === v.me ? 'You' : api.nm(c))}</small></span></div>`).join('')}</div><p>Place a disc so it traps a straight line of the other color between two of yours. Every trapped disc flips. Most discs at the end wins.</p>`,
      status: v => { const pass = v.pass && v.ply > 0 ? (v.pass - 1 === v.me ? 'You have no move, so you pass. ' : `${api.nm(v.pass - 1)} has no move and passes. `) : '';
        return pass + (v.turn === v.me ? `Your move (${v.me === 0 ? 'dark' : 'light'}): tap a glowing square.` : `${api.nm(1 - v.me)}’s move…`); } };
  },
};


const TT_CSS = `.tt{display:grid;width:100%;max-width:min(680px,calc(100vh - 300px));aspect-ratio:1;background:linear-gradient(160deg,#029bab,#017785 50%,#01606b);border-radius:24px;box-shadow:0 8px 0 var(--brand-dd,#014b54),0 14px 30px rgba(1,75,84,.25);touch-action:manipulation;-webkit-user-select:none;user-select:none;position:relative;box-sizing:border-box}
  .tt::before{content:"";position:absolute;inset:0;border-radius:24px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.05) 0 2px,transparent 2px 22px);pointer-events:none}
  .tt-c{border:0;padding:0;background:#fff;box-shadow:inset 0 -5px 0 #d9eef0;cursor:pointer;display:grid;place-items:center;min-width:0;min-height:0;-webkit-tap-highlight-color:transparent;position:relative;touch-action:manipulation}
  .tt-c svg{width:78%;height:78%;pointer-events:none}.tt-c:disabled{cursor:default}
  .tt-c.new svg{animation:ttIn .28s cubic-bezier(.3,1.6,.6,1)}@keyframes ttIn{from{transform:scale(.3);opacity:0}}
  .tt-c.wn{background:#d9eef0;box-shadow:inset 0 -5px 0 #b3dde2,0 0 0 4px #0d1517}
  .tt-c.wn svg{animation:ttW .6s ease-in-out infinite alternate}@keyframes ttW{to{transform:scale(.86)}}`;
SPECS.tictac = {
  name: 'Tic Tac Toe',
  opts: { key: 'n', num: true, label: 'Board', def: '3', choices: [['3', '3×3 · 3 in a row'], ['4', '4×4 · 4 in a row'], ['5', '5×5 · 4 in a row']] },
  colors: [{ name: 'Noodles', sw: 'background:#fff;box-shadow:inset 0 0 0 2px #017785' }, { name: 'Rings', sw: 'background:#fff;box-shadow:inset 0 0 0 2px #017785' }],
  sizeKey: v => String(v.N),
  why: (res, o) => res.why === 'line' ? (o.iWon ? `You lined up ${o.v.K}!` : `${o.winner} lined up ${o.v.K}.`) : res.why === 'full' ? 'Every square is taken and nobody lined up.' : '',
  make(el, api, v0) {
    const N = v0.N, gap = N === 3 ? 10 : N === 4 ? 8 : 6, { NOODLE, RING } = api.E; let seen = -1;
    SPECS.tictac.colors[0].svg = NOODLE; SPECS.tictac.colors[1].svg = RING; SPECS.tictac.colors[0].sw = SPECS.tictac.colors[1].sw = 'background:#017785;border-radius:5px';
    el.innerHTML = `<style>${TT_CSS}</style><div class="tt" id="ttB" role="grid" aria-label="Tic tac toe board" style="grid-template-columns:repeat(${N},minmax(0,1fr));grid-template-rows:repeat(${N},minmax(0,1fr));gap:${gap}px;padding:${gap + 4}px"></div>`;
    const BD = el.querySelector('#ttB');
    BD.innerHTML = Array.from({ length: N * N }, (_, i) => `<button class="tt-c" data-i="${i}" style="border-radius:${N === 3 ? 18 : 12}px" aria-label="Row ${(i / N | 0) + 1}, column ${i % N + 1}"></button>`).join('');
    function draw(v) {
      const anim = v.ply !== seen && seen >= 0; seen = v.ply; const wn = new Set(v.win ? v.win.cells : []);
      [...BD.children].forEach((b, i) => { const p = v.b[i], want = p === 1 ? 'n' : p === 2 ? 'r' : ''; if (b.dataset.p !== want) { b.innerHTML = p === 1 ? NOODLE : p === 2 ? RING : ''; b.dataset.p = want; if (anim && p) { b.classList.add('new'); setTimeout(() => b.classList.remove('new'), 300); } }
        b.classList.toggle('wn', wn.has(i)); b.disabled = !!p || !api.myTurn(); });
    }
    BD.addEventListener('click', e => { const b = e.target.closest('.tt-c'); if (!b || !api.myTurn() || api.v.b[+b.dataset.i]) return; api.send({ type: 'move', i: +b.dataset.i }); });
    return { draw, box: () => BD, min: 240,
      test: { pick() { const ms = []; api.v.b.forEach((p, i) => { if (!p) ms.push(i); }); return { type: 'move', i: ms[Math.floor(Math.random() * ms.length)] }; }, taps: a => [`#ttB .tt-c[data-i="${a.i}"]`] },
      info: v => `<div><b>Line up ${v.K}</b> to win</div><p>Pool noodles against swim rings. Take turns, and the first to line up ${v.K} across, down or on a diagonal wins.</p>`,
      status: v => v.turn === v.me ? `Your turn (${v.me === 0 ? 'noodles' : 'rings'}): tap a square.` : `${api.nm(1 - v.me)}’s turn…` };
  },
};


const FR_CSS = `.fr-bd{position:relative;width:100%;max-width:min(920px,calc(100vh - 300px));aspect-ratio:1;border-radius:16px;overflow:hidden;box-shadow:0 0 0 4px #014b54,var(--sh);touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;cursor:pointer}
  .fr-bd svg{display:block;width:100%;height:100%}.fr-place{min-height:52px;padding:0 18px;margin-top:10px;border:0;border-radius:16px;background:#017785;color:#fff;font:800 17px Manrope,sans-serif;display:none;white-space:nowrap}.fr-place.show{display:block}.fr-place:disabled{opacity:.35}`;
const frStone = (x, y, p, extra = '') => p === 1 ? `<g transform="translate(${x} ${y})" ${extra}><circle r="42" fill="#017785" stroke="#fff" stroke-width="7"/><circle r="13" fill="#fff"/></g>` : `<g transform="translate(${x} ${y})" ${extra}><circle r="42" fill="#0d1517" stroke="#3a4648" stroke-width="3"/><circle cx="-12" cy="-13" r="9" fill="#fff" opacity=".18"/></g>`;
SPECS.fiverow = {
  name: 'Five in a Row', draws: true,
  opts: { key: 'size', num: true, label: 'Grid', def: '15', choices: [['15', '15×15'], ['11', 'Small 11×11']] },
  colors: [{ name: 'Teal', sw: 'background:#017785;box-shadow:inset 0 0 0 3px #fff,0 0 0 1px #017785' }, { name: 'Black', sw: 'background:#0d1517' }],
  sizeKey: v => String(v.N),
  why: (res, o) => res.why === 'line' ? (o.iWon ? 'You lined up five!' : `${o.winner} lined up five.`) : res.why === 'full' ? 'The grid is full and nobody made five.' : '',
  make(el, api, v0) {
    const N = v0.N, U = 100, W = N * U; let pend = -1, seen = -1;
    let grid = `<rect width="${W}" height="${W}" fill="#eef7f8"/>`;
    for (let k = 0; k < N; k++) { const p = k * U + 50; grid += `<path d="M50 ${p}H${W - 50}M${p} 50V${W - 50}" stroke="#7fb6bd" stroke-width="${k === 0 || k === N - 1 ? 5 : 3}"/>`; }
    const stars = N === 15 ? [3, 7, 11] : N === 11 ? [2, 5, 8] : [Math.floor(N / 2)];
    for (const r of stars) for (const c of stars) grid += `<circle cx="${c * U + 50}" cy="${r * U + 50}" r="9" fill="#5d8f95"/>`;
    grid += `<image href="/play-preview/img/logo.png" x="${W / 2 - 160}" y="${W - 44}" width="320" height="40" opacity=".22" preserveAspectRatio="xMidYMid meet"/>`;
    el.innerHTML = `<style>${FR_CSS}</style><div class="fr-bd" id="frB" role="grid" aria-label="Five in a Row board"><svg viewBox="0 0 ${W} ${W}" id="frS">${grid}<g id="frG"></g><g id="frH"></g></svg></div><button class="fr-place" id="frPl" disabled>Place here</button>`;
    const $ = s => el.querySelector(s), SV = $('#frS'), GG = $('#frG'), HL = $('#frH'), PL = $('#frPl');
    const xy = i => [(i % N) * U + 50, Math.floor(i / N) * U + 50];
    const big = () => SV.getBoundingClientRect().width / N >= 40;
    function draw(v) {
      if (v.ply !== seen) { seen = v.ply; pend = -1; }
      let s = ''; for (let i = 0; i < N * N; i++) if (v.b[i]) { const [x, y] = xy(i); s += frStone(x, y, v.b[i]); } GG.innerHTML = s;
      let h = ''; if (v.last && v.last.i >= 0 && v.b[v.last.i]) { const [x, y] = xy(v.last.i); h += `<circle cx="${x}" cy="${y}" r="52" fill="none" stroke="${v.b[v.last.i] === 1 ? '#017785' : '#0d1517'}" stroke-width="5" opacity=".55"/>`; }
      if (pend >= 0) { const [x, y] = xy(pend); h += frStone(x, y, v.me + 1, 'opacity=".45"') + `<circle cx="${x}" cy="${y}" r="50" fill="none" stroke="${v.me ? '#0d1517' : '#017785'}" stroke-width="6" stroke-dasharray="10 8"/>`; }
      if (v.win) { const pts = v.win.cells.map(xy).sort((p, q) => p[0] - q[0] || p[1] - q[1]); const f = pts[0], l = pts[pts.length - 1]; h += `<path d="M${f[0]} ${f[1]}L${l[0]} ${l[1]}" stroke="${v.win.p === 1 ? '#fff' : '#8a9a9c'}" stroke-width="16" stroke-linecap="round" opacity=".9"/>`; }
      HL.innerHTML = h; PL.classList.toggle('show', api.myTurn() && !big()); PL.disabled = pend < 0;
    }
    const near = (cx, cy) => { const r = SV.getBoundingClientRect(), x = (cx - r.left) / r.width * W, y = (cy - r.top) / r.height * W, c = Math.round((x - 50) / U), rr = Math.round((y - 50) / U); return c >= 0 && c < N && rr >= 0 && rr < N ? rr * N + c : -1; };
    const put = i => { pend = -1; api.send({ type: 'move', i }); };
    $('#frB').addEventListener('click', e => { if (!api.myTurn()) return; const i = near(e.clientX, e.clientY); if (i < 0 || api.v.b[i]) return;
      if (big() || pend === i) { put(i); return; } pend = i; draw(api.v); api.ctx.status('Tap again or tap Place here to put your stone there.'); });
    PL.addEventListener('click', () => { if (pend >= 0 && api.myTurn()) put(pend); });
    return { draw, box: () => $('#frB'), min: 270,
      test: { pick() { const ms = []; api.v.b.forEach((p, i) => { if (!p) ms.push(i); }); const c = (N * N - 1) / 2; ms.sort((a, b) => Math.hypot(a % N - c % N, (a / N | 0) - (c / N | 0)) - Math.hypot(b % N - c % N, (b / N | 0) - (c / N | 0))); return { type: 'move', i: ms[Math.floor(Math.random() * Math.min(ms.length, 18))] }; },
        taps: a => { const id = 'frT' + a.i; if (!document.getElementById(id)) { const [x, y] = xy(a.i), r = SV.getBoundingClientRect(), d = document.createElement('div'); d.id = id; d.style.cssText = `position:absolute;left:${(x - 30) / W * 100}%;top:${(y - 30) / W * 100}%;width:${60 / W * 100}%;height:${60 / W * 100}%;pointer-events:none`; $('#frB').appendChild(d); } return big() ? ['#' + id] : ['#' + id, '#frPl']; } },
      info: v => `<div><b>Line up five</b> across, down or on a diagonal to win.</div><p>Tap a point to place a stone${''}. On a small screen, tap it again or tap Place here.</p>`,
      status: v => v.turn === v.me ? `Your turn (${v.me === 0 ? 'teal' : 'black'}): tap a point${big() ? '' : ', then tap it again'}.` : `${api.nm(1 - v.me)}’s turn…` };
  },
};


const DD_CSS = `.dd{width:100%;max-width:min(900px,calc(100vh - 300px));aspect-ratio:1;border-radius:18px;background:linear-gradient(180deg,#f3fafb,#e3f2f4);box-shadow:var(--sh);touch-action:manipulation}
  .dd svg{width:100%;height:100%;display:block}
  .dd .hit{fill:transparent;cursor:pointer}.dd .ln{stroke:#c9e1e4;stroke-width:9;stroke-linecap:round;stroke-dasharray:2 16;pointer-events:none}
  .dd .ln.p1{stroke:var(--brand);stroke-dasharray:none;stroke-width:12}.dd .ln.p2{stroke:#0d1517;stroke-dasharray:none;stroke-width:12}.dd .ln.last{filter:drop-shadow(0 0 5px rgba(13,21,23,.55))}
  .dd.go .g:hover .ln:not(.p1):not(.p2){stroke:var(--t300);stroke-dasharray:none}
  .dd .bx{opacity:0;transition:opacity .25s}.dd .bx.p1,.dd .bx.p2{opacity:1}.dd .dot{fill:var(--brand-dd)}
  .dd-sc{display:flex;gap:10px;margin-bottom:6px;flex:1 1 100%}.dd-sc>div{flex:1;border:1.5px solid var(--line);border-radius:14px;padding:8px 10px;min-width:0}
  .dd-sc b{font-size:26px;line-height:1;display:block}.dd-sc small{font-size:12px;color:var(--muted);display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dd-sc .a b{color:var(--brand)}.dd-sc .c b{color:#0d1517}`;
SPECS.dots = {
  name: 'Dots & Docks',
  opts: { key: 'size', num: true, label: 'Docks', def: '5', choices: [['4', '4×4'], ['5', '5×5'], ['6', '6×6']] },
  colors: [{ name: 'Teal', sw: 'background:#017785' }, { name: 'Black', sw: 'background:#0d1517' }],
  sizeKey: v => String(v.N),
  why: (res) => res.score ? `${Math.max(...res.score)}–${Math.min(...res.score)} in docks.` : '',
  make(el, api, v0) {
    const N = v0.N, H = v0.H, U = 100, P = 26, W = N * U + 2 * P; const NL = H + N * (N + 1);
    const boat = (x, y, cl) => `<g transform="translate(${x} ${y})"><path d="M-24 4h48l-9 14h-30z" fill="${cl}"/><path d="M-2 2V-24l18 22z" fill="#fff"/><path d="M-5 2V-18l-13 20z" fill="#fff" opacity=".8"/></g>`;
    let g = `<svg viewBox="0 0 ${W} ${W}" role="img" aria-label="Dots and Docks board">`;
    for (let b = 0; b < N * N; b++) { const r = Math.floor(b / N), c = b % N, x = P + c * U, y = P + r * U; g += `<g class="bx" data-b="${b}"><rect x="${x + 8}" y="${y + 8}" width="${U - 16}" height="${U - 16}" rx="10" class="bf"/><g class="bt"></g></g>`; }
    for (let l = 0; l < NL; l++) { let x1, y1, x2, y2; if (l < H) { const r = Math.floor(l / N), c = l % N; x1 = P + c * U; y1 = P + r * U; x2 = x1 + U; y2 = y1; } else { const k = l - H, r = Math.floor(k / (N + 1)), c = k % (N + 1); x1 = P + c * U; y1 = P + r * U; x2 = x1; y2 = y1 + U; }
      const hz = y1 === y2; g += `<g class="g" data-l="${l}"><rect class="hit" x="${hz ? x1 + 12 : x1 - 22}" y="${hz ? y1 - 22 : y1 + 12}" width="${hz ? U - 24 : 44}" height="${hz ? 44 : U - 24}"/><line class="ln" x1="${hz ? x1 + 14 : x1}" y1="${hz ? y1 : y1 + 14}" x2="${hz ? x2 - 14 : x2}" y2="${hz ? y2 : y2 - 14}"/></g>`; }
    for (let r = 0; r <= N; r++) for (let c = 0; c <= N; c++) g += `<circle class="dot" cx="${P + c * U}" cy="${P + r * U}" r="9"/>`;
    el.innerHTML = `<style>${DD_CSS}</style><div class="dd" id="ddB">${g}</svg></div>`;
    const BD = el.querySelector('#ddB'), G = [...BD.querySelectorAll('g.g')], BX = [...BD.querySelectorAll('g.bx')];
    function draw(v) {
      const lastL = v.last ? v.last.l : -1;
      G.forEach((e, l) => { e.lastChild.setAttribute('class', 'ln' + (v.L[l] ? ' p' + v.L[l] : '') + (l === lastL ? ' last' : '')); });
      BX.forEach((e, b) => { const o = v.box[b]; if (o && !e.classList.contains('p' + o)) { e.setAttribute('class', 'bx p' + o); e.querySelector('.bf').setAttribute('fill', o === 1 ? '#d9eef0' : '#e4e8e9');
        const r = Math.floor(b / N), c = b % N; e.querySelector('.bt').innerHTML = boat(P + c * U + U / 2, P + r * U + U / 2 + 4, o === 1 ? '#017785' : '#0d1517'); } else if (!o && e.getAttribute('class') !== 'bx') { e.setAttribute('class', 'bx'); e.querySelector('.bt').innerHTML = ''; } });
      BD.classList.toggle('go', api.myTurn());
    }
    BD.addEventListener('click', e => { const t = e.target.closest('g.g'); if (!t || !api.myTurn()) return; const l = +t.dataset.l; if (api.v.L[l]) return; api.send({ type: 'move', l }); });
    return { draw, box: () => BD, min: 270,
      test: { pick() { const ms = []; api.v.L.forEach((p, l) => { if (!p) ms.push(l); }); return { type: 'move', l: ms[Math.floor(Math.random() * ms.length)] }; }, taps: a => [`#ddB g.g[data-l="${a.l}"] rect.hit`] },
      info: v => `<div class="dd-sc">${[0, 1].map(c => `<div class="${c ? 'c' : 'a'}"><b>${v.c[c]}</b><small>${esc(c === v.me ? 'You' : api.nm(c))}</small></div>`).join('')}</div><p>Tap the gap between two posts to lay a plank. Close the fourth side of a dock to claim it and go again. Most docks wins.</p>`,
      status: v => { const again = v.got && v.last && v.ply > 0; return v.turn === v.me ? (again ? 'You closed a dock! Go again.' : `Your turn (${v.me === 0 ? 'teal' : 'black'}): tap a gap to lay a plank.`) : (again ? `${api.nm(1 - v.me)} closed a dock and goes again…` : `${api.nm(1 - v.me)}’s turn…`); } };
  },
};


const MM_CSS = `.mm-bd{position:relative;width:100%;max-width:min(860px,calc(100vh - 300px));aspect-ratio:1;border-radius:20px;overflow:hidden;box-shadow:0 0 0 4px #014b54,var(--sh);touch-action:manipulation;background:#eef7f8;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .mm-bd svg{display:block;width:100%;height:100%}.mm-pt{cursor:pointer}
  @keyframes mmPulse{0%,100%{opacity:.95}50%{opacity:.35}}.mm-pulse{animation:mmPulse 1s ease-in-out infinite}
  .mm-h{display:flex;flex-wrap:wrap;gap:3px;align-items:center;font:600 12.5px Manrope,sans-serif;color:#5b6b6e}.mm-h i{width:11px;height:11px;border-radius:50%;display:inline-block}
  .mm-hs{display:flex;flex-direction:column;gap:6px;flex:1 1 100%}.mm-hs>div{display:flex;gap:8px;align-items:center;flex-wrap:wrap}`;
const mmPiece = (x, y, p) => p === 1 ? `<g transform="translate(${x} ${y})"><circle r="36" fill="#017785" stroke="#fff" stroke-width="7"/><circle r="12" fill="#fff"/></g>` : `<g transform="translate(${x} ${y})"><circle r="36" fill="#0d1517" stroke="#3a4648" stroke-width="3"/><circle cx="-10" cy="-11" r="8" fill="#fff" opacity=".2"/></g>`;
SPECS.morris = {
  name: 'Nine Men’s Morris', draws: true,
  opts: { key: 'rings', num: true, label: 'Board', def: '3', choices: [['3', 'Nine men'], ['2', 'Six men · small board']] },
  colors: [{ name: 'Teal', sw: 'background:#017785;box-shadow:inset 0 0 0 3px #fff,0 0 0 1px #017785' }, { name: 'Black', sw: 'background:#0d1517' }],
  sizeKey: v => String(v.R),
  why: (res, o) => res.why === 'pieces' ? (o.iWon ? 'Your friend is down to 2 pieces.' : 'You are down to 2 pieces.') : res.why === 'blocked' ? (o.iWon ? 'Your friend has no move left.' : 'You have no move left.') : res.why === 'quiet' ? '30 moves each with no piece taken.' : '',
  make(el, api, v0) {
    const { makeBoard, allMoves, baseMoves } = api.E, R = v0.R, B = makeBoard(R), U = 100, G = B.G, W = G * U; let sel = -1, pend = null, seen = -1;
    const xy = i => [B.P[i][0] * U + U / 2, B.P[i][1] * U + U / 2];
    let lines = `<rect width="${W}" height="${W}" rx="34" fill="#eef7f8"/>`;
    for (let r = 0; r < R; r++) { const a = r * U + U / 2, b = (G - 1 - r) * U + U / 2; lines += `<rect x="${a}" y="${a}" width="${b - a}" height="${b - a}" fill="none" stroke="#7fb6bd" stroke-width="8" stroke-linejoin="round"/>`; }
    { const m = (G - 1) / 2 * U + U / 2, a = U / 2, b = (R - 1) * U + U / 2, c = (G - R) * U + U / 2, e = (G - 1) * U + U / 2; lines += `<path d="M${m} ${a}V${b}M${m} ${c}V${e}M${a} ${m}H${b}M${c} ${m}H${e}" stroke="#7fb6bd" stroke-width="8" stroke-linecap="round"/>`; }
    for (let i = 0; i < B.N; i++) { const [x, y] = xy(i); lines += `<circle cx="${x}" cy="${y}" r="13" fill="#5d8f95"/>`; }
    { const m = (G - 1) / 2 * U + U / 2, s = R === 3 ? 124 : 96; lines += `<image href="/play-preview/img/logo.png" x="${m - s / 2}" y="${m - s * .14}" width="${s}" height="${s * .28}" opacity=".3" preserveAspectRatio="xMidYMid meet"/>`; }
    let hits = ''; for (let i = 0; i < B.N; i++) { const [x, y] = xy(i); hits += `<circle class="mm-pt" data-i="${i}" cx="${x}" cy="${y}" r="46" fill="transparent"/>`; }
    el.innerHTML = `<style>${MM_CSS}</style><div class="mm-bd" id="mmB"><svg viewBox="0 0 ${W} ${W}" id="mmS">${lines}<g id="mmT"></g><g id="mmG"></g><g id="mmH"></g>${hits}</svg></div>`;
    const $ = s => el.querySelector(s), GG = $('#mmG'), TG = $('#mmT'), HL = $('#mmH');
    const gs = () => { const v = api.v; return { B, b: v.b.slice(), hand: v.hand.slice(), fly: v.fly, men: v.men, turn: v.turn + 1 }; };
    const P = () => api.v.me + 1;
    const ms = () => api.myTurn() ? allMoves(gs(), P()) : [];
    function draw(v) {
      if (v.ply !== seen) { seen = v.ply; sel = -1; pend = null; }
      const b = v.b.slice(); if (pend) { if (pend.f >= 0) b[pend.f] = 0; b[pend.t] = v.me + 1; }
      let s = ''; for (let i = 0; i < B.N; i++) if (b[i]) { const [x, y] = xy(i); s += mmPiece(x, y, b[i]); } GG.innerHTML = s;
      const all = ms(), place = v.hand[v.me + 1] > 0; let t = '', h = '';
      if (api.myTurn() && !pend) {
        const ts = place ? [...new Set(all.map(m => m.t))] : sel >= 0 ? [...new Set(all.filter(m => m.f === sel).map(m => m.t))] : [];
        for (const i of ts) { const [x, y] = xy(i); t += place ? `<circle cx="${x}" cy="${y}" r="24" fill="#017785" opacity=".18"/>` : `<circle cx="${x}" cy="${y}" r="30" fill="none" stroke="#017785" stroke-width="6" stroke-dasharray="10 8"/><circle cx="${x}" cy="${y}" r="10" fill="#017785"/>`; }
        if (!place && sel < 0) for (const i of new Set(all.map(m => m.f))) { const [x, y] = xy(i); t += `<circle cx="${x}" cy="${y}" r="44" fill="none" stroke="#017785" stroke-width="3" opacity=".45"/>`; }
      }
      TG.innerHTML = t;
      if (sel >= 0 && !pend) { const [x, y] = xy(sel); h += `<circle cx="${x}" cy="${y}" r="46" fill="none" stroke="#017785" stroke-width="8"/>`; }
      if (pend) for (const m of all.filter(m => m.f === pend.f && m.t === pend.t && m.r >= 0)) { const [x, y] = xy(m.r); h += `<g class="mm-pulse"><circle cx="${x}" cy="${y}" r="45" fill="none" stroke="${v.me ? '#017785' : '#0d1517'}" stroke-width="7" stroke-dasharray="12 7"/></g><path d="M${x - 11} ${y - 11}L${x + 11} ${y + 11}M${x + 11} ${y - 11}L${x - 11} ${y + 11}" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`; }
      const gl = v.glast; if (gl && !pend) { const [x, y] = xy(gl.t); h += `<circle cx="${x}" cy="${y}" r="48" fill="none" stroke="${gl.p === 1 ? '#017785' : '#0d1517'}" stroke-width="4" opacity=".35"/>`; }
      HL.innerHTML = h;
    }
    function go(f, t) {
      const c = ms().filter(m => m.f === f && m.t === t); if (!c.length) return false;
      if (c.length === 1 && c[0].r < 0) { sel = -1; api.send({ type: 'move', f, t, r: -1 }); return true; }
      pend = { f, t }; sel = -1; draw(api.v); api.ctx.status('A mill! Tap one of your friend’s pieces to take it.'); return true;
    }
    $('#mmS').addEventListener('click', e => {
      const pt = e.target.closest('.mm-pt'); if (!pt || !api.myTurn()) return; const i = +pt.dataset.i, v = api.v, me = v.me + 1;
      if (pend) { const m = ms().find(m => m.f === pend.f && m.t === pend.t && m.r === i); if (m) { const a = { type: 'move', f: m.f, t: m.t, r: m.r }; pend = null; api.send(a); } return; }
      if (v.hand[me] > 0) { if (!v.b[i]) go(-1, i); return; }
      if (v.b[i] === me) { sel = sel === i ? -1 : i; draw(v); return; }
      if (sel >= 0 && !v.b[i]) { if (!go(sel, i)) { sel = -1; draw(v); } }
    });
    return { draw, box: () => $('#mmB'), min: 270,
      test: { pick() { const a = ms(); const m = a[Math.floor(Math.random() * a.length)]; return { type: 'move', f: m.f, t: m.t, r: m.r }; },
        taps: a => { const t = []; if (a.f >= 0) t.push(`#mmS .mm-pt[data-i="${a.f}"]`); t.push(`#mmS .mm-pt[data-i="${a.t}"]`); if (a.r >= 0) t.push(`#mmS .mm-pt[data-i="${a.r}"]`); return t; } },
      info: v => `<div class="mm-hs">${[0, 1].map(c => { const p = c + 1, h = v.hand[p], ob = v.b.filter(x => x === p).length, col = c ? '#0d1517' : '#017785';
          return `<div><b>${esc(c === v.me ? 'You' : api.nm(c))}</b><span class="mm-h">${h ? `${('<i style="background:' + col + '"></i>').repeat(h)}<span>&nbsp;${h} to place</span>` : `<span>${ob} on board${v.fly && ob === 3 ? ' · can fly' : ''}</span>`}</span></div>`; }).join('')}</div><p>Line up three in a row (a mill) to take one of your friend’s pieces. Down to 3 pieces you can fly anywhere. Leave your friend with 2 pieces, or no move, to win.</p>`,
      status: v => { if (v.turn !== v.me) return `${api.nm(1 - v.me)}’s turn…`; const me = v.me + 1; if (pend) return 'A mill! Tap one of your friend’s pieces to take it.';
        return v.hand[me] > 0 ? `Your turn (${v.me ? 'black' : 'teal'}): tap a point to place a piece.` : sel >= 0 ? 'Tap where it goes.' : 'Your turn: tap one of your pieces to move it.'; } };
  },
};

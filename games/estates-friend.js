// Relaxtay Estates on 2-4 devices (twodev-20261108, Tab for Ushey): each phone or iPad is one player. One hosts, the others join with
// the 4-digit code. The server (rooms.mjs + rooms-estates.mjs) rolls the dice, draws the cards and checks every action; this file shows the
// lobby, then runs the normal Estates board (estates.js mount) in remote mode, fed by the server's game state.
export function mountFriend(stage, ctx, E) {
  const V = new URLSearchParams(import.meta.url.split('?')[1] || '').get('v') || '';
  stage.innerHTML = `<div id="efLobby"></div><div id="efGame" style="display:none"></div>`;
  const LB = stage.querySelector('#efLobby'), GM = stage.querySelector('#efGame');
  let client = null, L = null, G = null, dead = false;
  import('/play-preview/rooms.js' + (V ? '?v=' + V : '')).then(RM => {
    if (dead) return; client = RM.roomClient('estates');
    L = RM.lobby(LB, client, { game: 'estates', gameName: 'Relaxtay Estates', sizes: [2, 3, 4], variant: ctx.variant.id, status: ctx.status });
    client.on(r => {
      if (dead) return;
      const inGame = r && r.ok && (r.role === 'host' || r.role === 'player') && (r.status === 'playing' || r.status === 'over');
      if (inGame && G && G.n !== r.view?.n) { G.destroy(); G = null; GM.innerHTML = ''; }
      if (inGame) { if (!G) { L.hide(); GM.style.display = ''; G = game(GM, ctx, client, E, r); } G.update(r); }
      else { if (G) { G.destroy(); G = null; GM.style.display = 'none'; GM.innerHTML = ''; } L.show(); L.draw(r); }
    });
    client.resume();
  }).catch(e => { console.error(e); LB.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; });
  stage._ef = { friend: () => ({ client, game: G }) };
  return { destroy() { dead = true; G && G.destroy(); client && client.stop(); } };
}
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function game(host, ctx, client, E, r0) {
  let room = r0, api = null, leaveArm = 0, gen = 0;
  const n = r0.view.n, seat = r0.seat;
  host.innerHTML = `<style>@media (max-width:520px){#status{padding-right:60px;line-height:1.3}}
  .ef-top:not(:has(#efL)):has(#efC:empty){display:none}.ef-top{justify-content:flex-end}#efL{white-space:nowrap}.ef-top{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:0 0 8px;font-weight:700;color:var(--muted);font-size:13px}.ef-top .sp{flex:1}
  .ef-end{background:#fff;border-radius:20px;box-shadow:0 10px 30px rgba(1,60,68,.14);border:1px solid var(--line);padding:18px;text-align:center;margin:0 0 12px}.ef-end img{height:30px}.ef-end h2{font-size:28px;margin:6px 0 2px}.ef-end p{color:var(--muted);font-weight:700;margin:0 0 12px}.ef-end .acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
  </style><div id="efE"></div><div id="efB"></div><div class="ef-top"><span id="efC"></span><span class="sp"></span><button class="es-btn" id="efL">Leave game</button></div>`;
  const $ = s => host.querySelector(s);
  const names = () => { const o = []; for (let k = 0; k < n; k++) { const p = room.players.find(x => x.seat === k); o[k] = p ? p.name : 'Player ' + (k + 1); } return o; };
  const fix = (S, nm) => { const rep = t => typeof t === 'string' ? t.replace(/@(\d)/g, (m, d) => nm[+d] || 'Player ' + (+d + 1)) : t;
    S.players = S.players.map((p, k) => ({ ...p, name: nm[k] })); S.msg = rep(S.msg); if (S.debt) S.debt = { ...S.debt, why: rep(S.debt.why) }; return S; };
  const R = { seat, attach(a) { api = a; }, async send(a) { const r = await client.act(a); if (!r.ok && r.msg) ctx.status(r.msg); return r; } };
  const v0 = { id: 'friend', name: ctx.variant.name, humans: n, cpu: 0, noPoints: true };
  const inner = E.mount($('#efB'), { ...ctx, variant: v0, remote: R });
  // remote mode: no table view (each device is one player), the Leave button sits in the board's button row
  for (const id of ['#esFace', '#esFast']) { const x = host.querySelector(id); if (x) x.style.display = 'none'; }
  { const o = host.querySelector('#esO'); if (o && matchMedia('(min-width:700px)').matches) o.appendChild($('#efL')); }
  function endPanel() {
    const res = room.result || {}, w = res.winners || [], nm = names(), here = room.players.filter(p => !p.left).length;
    const title = w.includes(seat) ? 'You win!' : w.length ? `${esc(nm[w[0]])} wins!` : 'Game over';
    const why = res.why === 'left' ? `${esc(res.leaver != null ? nm[res.leaver] : 'Your friend')} left the game.` : w.length ? `${esc(nm[w[0]])} owns the board. Everyone else ran out of money.` : '';
    $('#efE').innerHTML = `<div class="ef-end" role="status"><img src="/play-preview/img/logo.png" alt=""><h2>${title}</h2><p>${why}</p><div class="acts">${here >= 2 ? '<button class="btn" id="efRe">Play again</button>' : ''}<button class="btn line" id="efX">${here >= 2 ? 'Leave' : 'New game'}</button></div></div>`;
    const re = $('#efRe'); if (re) re.onclick = () => { re.disabled = true; client.rematch(); };
    $('#efX').onclick = () => client.leave(); $('#efL').style.display = 'none';
    ctx.status((w.includes(seat) ? 'You win! ' : 'Game over. ') + 'Just for fun, no points.');
  }
  function update(r) {
    room = r; if (!r.view || !api) return; const S = fix(JSON.parse(JSON.stringify(r.view.S)), names());
    if (r.status === 'over') S.over = true;
    api.apply(S);
    const off = r.players.filter(p => !p.you && !p.online && !p.left).map(p => p.name);
    $('#efC').textContent = r.status === 'over' || !off.length ? '' : `Waiting for ${off.join(' & ')} to reconnect…`;
    if (r.status === 'over') endPanel(); else { $('#efE').innerHTML = ''; $('#efL').style.display = ''; }
  }
  $('#efL').onclick = () => { const b = $('#efL'); if (Date.now() - leaveArm > 3000) { leaveArm = Date.now(); b.textContent = 'Tap again to leave'; setTimeout(() => { if (b.isConnected) b.textContent = 'Leave game'; }, 3000); return; } client.leave(); };
  return { n, update, destroy() { inner && inner.destroy && inner.destroy(); }, room: () => room, state: () => api && api.state };
}

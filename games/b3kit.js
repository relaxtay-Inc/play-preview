// Shared bits for the board3 "Play with a friend" games (twodev2-board3-20261109, Tab for Ushey): Race Home, Slides & Ladders,
// Star Hop, Word Weave, Pool Key. The lobby, the Leave button, the end card and the event queue that replays the server's moves.
export const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const KCSS = `.fk-foot{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin:10px 2px 0;font-weight:700;color:var(--muted);font-size:13px}
.fk-end{background:#fff;border-radius:20px;box-shadow:0 10px 30px rgba(1,60,68,.14);border:1px solid var(--line);padding:18px;text-align:center;margin:0 0 12px}.fk-end img{height:30px}.fk-end h2{font-size:28px;margin:6px 0 2px}.fk-end p{color:var(--muted);font-weight:700;margin:0 0 12px}.fk-end .acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.fk-off{display:inline-block;width:7px;height:7px;border-radius:50%;background:#e0565e;margin-left:5px;vertical-align:middle}`;
// shell: the lobby until the game starts, then make(el, ctx, client) -> { update(room), destroy() }
export function shell(stage, ctx, o) {
  const V = new URLSearchParams(import.meta.url.split('?')[1] || '').get('v') || '';
  if (!document.getElementById('fkCss')) { const s = document.createElement('style'); s.id = 'fkCss'; s.textContent = KCSS; document.head.appendChild(s); }
  stage.innerHTML = `<div class="fkLobby"></div><div class="fkGame" style="display:none"></div>`;
  const LB = stage.querySelector('.fkLobby'), GM = stage.querySelector('.fkGame');
  let client = null, L = null, Gm = null, dead = false;
  import('/play-preview/rooms.js' + (V ? '?v=' + V : '')).then(RM => {
    if (dead) return; client = RM.roomClient(o.game);
    L = RM.lobby(LB, client, { game: o.game, gameName: o.gameName, sizes: o.sizes, variant: ctx.variant.id, status: ctx.status, roomOpts: o.roomOpts });
    client.on(r => {
      if (dead) return;
      const inGame = r && r.ok && (r.role === 'host' || r.role === 'player') && (r.status === 'playing' || r.status === 'over');
      if (inGame) { if (!Gm) { L.hide(); GM.style.display = ''; Gm = o.make(GM, ctx, client); } Gm.update(r); }
      else { if (Gm) { Gm.destroy(); Gm = null; GM.style.display = 'none'; GM.innerHTML = ''; } L.show(); L.draw(r); }
    });
    client.resume();
  }).catch(e => { console.error(e); LB.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; });
  stage._fk = { client: () => client, game: () => Gm };
  return { destroy() { dead = true; Gm && Gm.destroy(); client && client.stop(); } };
}
// who sits in a seat: 'You', the friend's name, or Relaxtay when the seat is played by Relaxtay
export function namer(room, v) {
  const pl = s => room.players.find(x => x.seat === s);
  const plain = s => { if (v.human && v.human[s] === false) return (v.ai && v.ai[s]) || 'Relaxtay'; const p = pl(s); return p ? p.name : (v.ai && v.ai[s]) || 'Relaxtay'; };
  const nm = s => s === room.seat ? 'You' : plain(s);
  const off = s => { const p = pl(s); return !!(p && !p.you && !p.online && !p.left && !(v.human && v.human[s] === false)); };
  return { nm, plain, off };
}
export function leaveButton(btn, client) {
  let arm = 0; btn.onclick = () => { if (Date.now() - arm > 3000) { arm = Date.now(); btn.textContent = 'Tap again to leave'; setTimeout(() => { if (btn.isConnected) btn.textContent = 'Leave game'; }, 3000); return; } client.leave(); };
}
export const footHTML = id => `<div class="fk-foot"><span class="fk-c" id="${id}C">Just for fun · no points</span><button class="btn sm line" id="${id}L">Leave game</button></div>`;
export function footText(el, room) { if (!el) return; el.textContent = room.status === 'over' ? '' : room.players.some(p => !p.you && !p.online && !p.left) ? 'Waiting for a friend to reconnect…' : `Game ${room.code} · just for fun · no points`; }
// end card above the game: title, text, Play again (when 2+ people are still here) and Leave
export function endCard(el, room, client, title, text) {
  const here = room.players.filter(p => !p.left).length;
  el.innerHTML = `<div class="fk-end" role="status"><img src="/play-preview/img/logo.png" alt=""><h2>${esc(title)}</h2><p>${esc(text)}</p><div class="acts">${here >= 2 ? '<button class="btn" data-fk="re">Play again</button>' : ''}<button class="btn line" data-fk="x">${here >= 2 ? 'Leave' : 'New game'}</button></div></div>`;
  const re = el.querySelector('[data-fk="re"]'); if (re) re.onclick = () => { re.disabled = true; client.rematch(); };
  el.querySelector('[data-fk="x"]').onclick = () => client.leave();
}
export const leaverName = room => { const r = room.result || {}; const p = r.leaver != null && room.players.find(x => x.seat === r.leaver); return p ? p.name : 'Your friend'; };
// event queue: feed(view) returns 'fresh' (draw the view as it is) or queues the new events; run(fn) plays them one by one,
// fn(e) returns a promise; idle() is true when nothing is left to show.
export function eventQueue() {
  let shown = -1, q = [], running = false, dead = false, gameKey = null;
  return {
    feed(v, key) { const fresh = shown < 0 || v.evn < shown || key !== gameKey || (v.ev.length && v.ev[0].n > shown + 1); gameKey = key;
      if (fresh) { shown = v.evn; q = []; return 'fresh'; } const nw = v.ev.filter(e => e.n > shown); if (nw.length) { shown = nw[nw.length - 1].n; q.push(...nw); } return q.length ? 'queued' : 'same'; },
    async run(fn, done) { if (running || dead) return; running = true; try { while (q.length && !dead) { const e = q.shift(); try { await fn(e); } catch (er) { console.error(er); } } } finally { running = false; } if (!dead) done && done(); },
    idle: () => !running && !q.length, clear() { q = []; }, stop() { dead = true; q = []; }, get shown() { return shown; },
  };
}
export const wait = ms => new Promise(r => setTimeout(r, ms));

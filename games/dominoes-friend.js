// Dominoes on 2-4 devices (twodev2-board2, Tab for Ushey): one phone or iPad hosts, the others join with the 4-digit code.
// The server (rooms.mjs + rooms-dominoes.mjs) deals and keeps every hand private; each phone shows only its own tiles.
// Loaded by dominoes.js for the variant { friend: true }; the tile drawing comes from dominoes.js (E).
export function mountFriend(stage, ctx, E) {
  const V = new URLSearchParams(import.meta.url.split('?')[1] || '').get('v') || '';
  stage.innerHTML = `<div id="dfLobby"></div><div id="dfGame" style="display:none"></div>`;
  const LB = stage.querySelector('#dfLobby'), GM = stage.querySelector('#dfGame');
  let client = null, L = null, G = null, dead = false;
  import('/play-preview/rooms.js' + (V ? '?v=' + V : '')).then(RM => {
    if (dead) return; client = RM.roomClient('dominoes');
    L = RM.lobby(LB, client, { game: 'dominoes', gameName: 'Dominoes', sizes: [2, 3, 4], variant: ctx.variant.id, status: ctx.status });
    client.on(r => {
      if (dead) return;
      const inGame = r && r.ok && (r.role === 'host' || r.role === 'player') && (r.status === 'playing' || r.status === 'over');
      if (inGame) { if (!G) { L.hide(); GM.style.display = ''; G = game(GM, ctx, client, E); } G.update(r); }
      else { if (G) { G.destroy(); G = null; GM.style.display = 'none'; GM.innerHTML = ''; } L.show(); L.draw(r); }
    });
    client.resume();
  }).catch(e => { console.error(e); LB.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; });
  stage._dmf = { friend: () => ({ client, game: G }) };
  return { destroy() { dead = true; G && G.destroy(); client && client.stop(); } };
}
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function game(stage, ctx, client, E) {
  const { fits, ends, tileH, tileV, tapUp } = E;
  let room = null, v = null, seat = 0, sel = -1, busy = false, leaveArm = 0, ch = { root: null, L: [], R: [] }, lastPlayed = null, lastEv = 0;
  stage.innerHTML = `<style>
  .dm-wrap{display:flex;flex-direction:column;gap:10px}
  .dm-opps{display:flex;gap:8px;flex-wrap:wrap}.dm-opp{flex:1;min-width:100px;background:var(--t50);border:1.5px solid var(--t100);border-radius:14px;padding:8px 10px;font-weight:700;color:var(--ink2);font-size:14px}
  .dm-opp.on{border-color:var(--brand);box-shadow:0 0 0 2px rgba(1,119,133,.18)}.dm-opp b{color:var(--brand-dd)}.dm-opp .bk{display:flex;gap:3px;margin-top:5px;flex-wrap:wrap}
  .dm-opp .bk i{width:9px;height:17px;border-radius:3px;background:linear-gradient(var(--brand),var(--brand-dd))}
  .dm-table{position:relative;background:url(/play-preview/img/logo-light.png) right 14px bottom 12px/96px auto no-repeat,radial-gradient(ellipse at center,#0a8a99,#017785 55%,#01606b);border-radius:18px;box-shadow:inset 0 0 0 3px var(--brand-dd),var(--sh);overflow:hidden;min-height:150px;transition:height .2s}
  .dm-table .t{position:absolute;filter:drop-shadow(0 2px 2px rgba(0,0,0,.28))}.dm-table .t svg,.dm-hand svg{display:block;width:100%;height:100%}
  .dm-f{fill:#fff;stroke:#cfe3e6;stroke-width:3}.dm-l{stroke:#9ccbd1;stroke-width:4}.dm-p{fill:#0d1517}
  .dm-table .t.new .dm-f{fill:#d9eef0}.dm-table .t.end.can{cursor:pointer;animation:dmP .9s ease-in-out infinite alternate}.dm-table .t.end.can .dm-f{stroke:#0d1517;stroke-width:8}
  @keyframes dmP{to{transform:scale(1.07)}}
  .dm-empty{position:absolute;inset:0;display:grid;place-items:center;color:rgba(255,255,255,.85);font-weight:700;text-align:center;padding:16px}
  .dm-ctl{display:flex;gap:8px;align-items:center;flex-wrap:wrap;min-height:44px}.dm-ctl .sp{flex:1}.dm-ctl .info{font-weight:700;color:var(--muted);font-size:14px}
  .dm-hand{display:flex;gap:clamp(5px,1.4vw,8px);flex-wrap:wrap;justify-content:center;padding:10px 6px;background:var(--t50);border-radius:16px;min-height:96px;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .dm-hand button{width:clamp(44px,8vw,62px);aspect-ratio:1/2;border:0;padding:0;background:none;border-radius:10px;touch-action:none;-webkit-tap-highlight-color:transparent;cursor:pointer;transition:transform .15s,opacity .15s;filter:drop-shadow(0 2px 3px rgba(0,0,0,.18))}
  .dm-hand button *,.dm-table .t *{pointer-events:none}.dm-hand button.tdsrc{opacity:.3}.dm-table .t.tdov{outline:4px solid #fff;outline-offset:2px;border-radius:6px}.dm-table.tdov{box-shadow:inset 0 0 0 4px #fff,var(--sh)}.dm-ghost{position:fixed;left:0;top:0;pointer-events:none;z-index:90;will-change:transform;filter:drop-shadow(0 8px 10px rgba(0,0,0,.35))}.dm-ctl .btn{min-height:44px}.dm-hand button.ok{transform:translateY(-6px)}.dm-hand button.ok .dm-f{stroke:var(--brand);stroke-width:6}.dm-hand button.no{opacity:.45}
  .dm-hand button.sel{transform:translateY(-12px)}.dm-hand button.sel .dm-f{stroke:#0d1517;stroke-width:9;fill:#eef7f8}
  .dm-sheet{position:absolute;inset:0;background:rgba(1,75,84,.55);display:grid;place-items:center;z-index:5;padding:12px}
  .dm-card{background:#fff;border-radius:18px;padding:18px 20px;max-width:340px;width:100%;box-shadow:var(--sh);text-align:center}.dm-card h3{margin:0 0 6px;font-family:Gilda,serif;font-size:24px;color:var(--brand-dd)}
  .dm-card table{width:100%;margin:10px 0 14px;border-collapse:collapse;font-weight:700}.dm-card td{padding:4px 6px;border-bottom:1px solid var(--t100)}.dm-card td:last-child{text-align:right;color:var(--brand-dd)}
  
  @media (max-width:520px){#status{padding-right:60px;line-height:1.3}}
  .df-top{display:flex;gap:6px 10px;flex-wrap:wrap;align-items:center}.df-top .dm-opps{flex:1 1 auto;min-width:0}.df-top .btn{min-height:40px;white-space:nowrap}
  .dm-opp .on-dot,.dm-opp .off-dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#2bb673;margin-left:6px;vertical-align:middle}.dm-opp .off-dot{background:#c9d3d4}
  .dm-opp.me{background:#fff}.df-note{font-weight:600;color:var(--muted);font-size:13px}
  .df-end{background:#fff;border-radius:20px;box-shadow:0 10px 30px rgba(1,60,68,.14);border:1px solid var(--line);padding:18px;text-align:center;margin:0 0 12px}.df-end img{height:30px}.df-end h2{font-size:28px;margin:6px 0 2px}.df-end p{color:var(--muted);font-weight:700;margin:0 0 12px}.df-end .acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
  .df-end table,.dm-card table{width:100%;max-width:320px;margin:10px auto 14px;border-collapse:collapse;font-weight:700}.df-end td,.dm-card td{padding:4px 6px;border-bottom:1px solid var(--t100);text-align:left}.df-end td:last-child,.dm-card td:last-child{text-align:right;color:var(--brand-dd)}
  @media (max-width:560px){.dm-opps{flex-wrap:nowrap}.dm-opp{min-width:0;padding:6px 8px;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.dm-opp .df-s{display:none}.dm-ctl .info{font-size:12.5px}.dm-opp .bk i{width:7px;height:13px}.df-top .btn{padding:0 10px}}
  </style><div id="dfE"></div><div class="dm-wrap" style="position:relative"><div class="df-top"><div class="dm-opps" id="dmO"></div></div><div class="dm-table" id="dmT"></div><div class="dm-ctl" id="dmC"></div><div class="dm-hand" id="dmH" aria-label="Your tiles"></div></div>`;
  const $ = q => stage.querySelector(q), T = $('#dmT'), H = $('#dmH'), C = $('#dmC'), O = $('#dmO'), WR = stage.querySelector('.dm-wrap');
  const nm = i => { const p = room.players.find(x => x.seat === i); return v && v.human && !v.human[i] ? 'Relaxtay' : p ? p.name : 'Player ' + (i + 1); };
  const who = i => i === seat ? 'You' : nm(i);
  const mine = () => room.status === 'playing' && v && v.phase === 'play' && v.turn === seat;
  const say = t => ctx.status(t);
  function layout() {
    const w = T.clientWidth || 340, u = Math.max(16, Math.min(44, Math.floor(w / 14))), W = Math.floor((w - 12) / u), pad = (w - W * u) / 2, g = 6, rowH = 2 * u + g, items = [];
    if (!ch.root) { T.style.height = Math.max(150, u * 5) + 'px'; return { u, items, rows: [0, 0], pad, rowH, top: 0 }; }
    const rd = ch.root[0] === ch.root[1], rw = rd ? 1 : 2, rl = Math.floor((W - rw) / 2);
    items.push({ x: rl, r: 0, w: rw, v: rd, t: ch.root[0], b: ch.root[1], k: 'root' });
    const arm = (list, side, dr) => { let r = 0, dir = side === 'R' ? 1 : -1, x = side === 'R' ? rl + rw : rl;
      list.forEach((it, j) => { const dbl = it.a === it.b, w = dbl ? 1 : 2, k = side + j;
        if (dir > 0 && x + w > W - 1) { items.push({ x, r, w: 1, v: true, corner: dr, t: dr > 0 ? it.a : it.b, b: dr > 0 ? it.b : it.a, k }); r += dr; dir = -1; return; }
        if (dir < 0 && x - w < 1) { items.push({ x: x - 1, r, w: 1, v: true, corner: dr, t: dr > 0 ? it.a : it.b, b: dr > 0 ? it.b : it.a, k }); r += dr; dir = 1; return; }
        const x0 = dir > 0 ? x : x - w; x += dir * w;
        items.push(dbl ? { x: x0, r, w: 1, v: true, t: it.a, b: it.a, k } : { x: x0, r, w: 2, v: false, t: dir > 0 ? it.a : it.b, b: dir > 0 ? it.b : it.a, k }); }); };
    arm(ch.R, 'R', 1); arm(ch.L, 'L', -1);
    const rs = items.flatMap(i => i.corner ? [i.r, i.r + i.corner] : [i.r]), mn = Math.min(...rs), mx = Math.max(...rs), need = (mx - mn + 1) * rowH, Hc = Math.max(150, need + 24);
    T.style.height = Hc + 'px';
    return { u, items, rows: [mn, mx], pad, rowH, top: (Hc - need) / 2 - mn * rowH };
  }

  function draw() {
    const Lo = layout(), e = ends(ch), st = sel >= 0 ? fits(ch, v.hand[sel]) : [];
    if (!ch.root) T.innerHTML = `<div class="dm-empty">${mine() ? (v.opener >= 0 ? 'Your lead: play your highlighted tile' : 'Your lead: play any tile') : `${esc(nm(v.turn))} leads`}</div>`;
    else { let h = '';
      const endK = { L: ch.L.length ? 'L' + (ch.L.length - 1) : 'root', R: ch.R.length ? 'R' + (ch.R.length - 1) : 'root' };
      for (const it of Lo.items) { const cy = Lo.top + it.r * Lo.rowH + Lo.u + (it.corner ? it.corner * Lo.rowH / 2 : 0), x = Lo.pad + it.x * Lo.u, y = cy - (it.v ? Lo.u : Lo.u / 2), isEnd = it.k === endK.L || it.k === endK.R;
        const can = isEnd && sel >= 0 && st.length > 1 && (it.k === endK.L && st.includes('L') || it.k === endK.R && st.includes('R'));
        const side = it.k === endK.L && st.includes('L') ? 'L' : 'R';
        h += `<div class="t${isEnd ? ' end' : ''}${can ? ' can' : ''}${lastPlayed === it.k ? ' new' : ''}" data-end="${can ? side : ''}" style="left:${x}px;top:${y}px;width:${it.w * Lo.u - 2}px;height:${(it.v ? 2 : 1) * Lo.u - 2}px">${it.v ? tileV(it.t, it.b) : tileH(it.t, it.b)}</div>`; }
      T.innerHTML = h; }
    const ok = mine() ? v.ok : [];
    H.innerHTML = v.hand.map((t, i) => `<button data-i="${i}" class="${i === sel ? 'sel' : ok[i] ? 'ok' : mine() ? 'no' : ''}" aria-label="Tile ${t[0]}-${t[1]}">${tileV(t[0], t[1])}</button>`).join('');
    const tl = n => n + (n === 1 ? ' tile' : ' tiles'), away = i => { const p = room.players.find(x => x.seat === i); return p && !p.online && !p.left && v.human[i]; };
    O.innerHTML = Array.from({ length: v.P }, (_, k) => (seat + k) % v.P).map(k => k === seat
      ? `<div class="dm-opp me${v.turn === k && v.phase === 'play' ? ' on' : ''}">You<span class="df-s"> · ${tl(v.counts[k])}</span> · <b>${v.scores[k]}</b><span class="df-s"> of ${v.target}</span></div>`
      : `<div class="dm-opp${v.turn === k && v.phase === 'play' ? ' on' : ''}">${esc(nm(k))}${v.human[k] ? `<span class="${away(k) ? 'off-dot' : 'on-dot'}"></span>` : ''} <span class="df-s"> · ${tl(v.counts[k])}</span> · <b>${v.scores[k]}</b><div class="bk">${Array(v.counts[k]).fill('<i></i>').join('')}</div></div>`).join('');
    let c = '';
    if (mine()) { if (sel >= 0 && st.length > 1) c += st.map(s => `<button class="btn sm" data-side="${s}">On the ${s === 'L' ? e[0] : e[1]}</button>`).join('');
      if (v.mustDraw) c += `<button class="btn" id="dmDraw">Draw a tile</button>`; if (v.mustPass) c += `<button class="btn" id="dmPass">Pass</button>`; }
    const aw = room.players.find(p => !p.you && !p.online && !p.left && v.human[p.seat]);
    c += `<span class="sp"></span><button class="btn sm ghost" id="dfLv">${Date.now() - leaveArm < 3000 ? 'Tap again' : 'Leave'}</button><span class="info">${aw ? `Waiting for ${esc(aw.name)} to reconnect… · ` : ''}Boneyard: ${v.bone}${ch.root ? ` · ends ${e[0]} and ${e[1]}` : ''}</span>`;
    C.innerHTML = c; wireLeave();
    sheet();
  }
  function sheet() {
    const old = WR.querySelector('.dm-sheet'); if (v.phase !== 'sum' || room.status !== 'playing') { if (old) old.remove(); return; }
    const S = v.sum, msg = S.w < 0 ? 'Blocked, and tied for the lowest hand. No points.' : `${who(S.w)} ${S.blocked ? (S.w === seat ? 'had' : 'had') + ' the lowest hand in a blocked game' : 'went out'}: +${S.gain}.`;
    const iReady = v.ready.includes(seat), wait = room.players.filter(p => v.human[p.seat] && !v.ready.includes(p.seat) && p.seat !== seat).map(p => p.name);
    const html = `<div class="dm-card"><h3>Round ${S.round}</h3><div style="font-weight:700;color:var(--ink2)">${esc(msg)}</div><table>${v.scores.map((s, i) => `<tr><td>${esc(who(i))}</td><td>${s}</td></tr>`).join('')}</table>${iReady ? `<div style="font-weight:700;color:var(--muted)">Waiting for ${esc(wait.join(' and ') || 'the others')}…</div>` : '<button class="btn" id="dmNext">Next round</button>'}</div>`;
    let sh = old; if (!sh) { sh = document.createElement('div'); sh.className = 'dm-sheet'; WR.appendChild(sh); }
    if (sh._h !== html) { sh._h = html; sh.innerHTML = html; const b = sh.querySelector('#dmNext'); if (b) b.onclick = () => { b.disabled = true; send({ type: 'next' }); }; }
  }
  function hint() {
    if (room.status !== 'playing') return;
    if (v.phase === 'sum') { const S = v.sum; say(S.w < 0 ? 'Round over: blocked, no points.' : `Round over: ${who(S.w)} ${S.w === seat ? 'score' : 'scores'} ${S.gain}.`); return; }
    const evs = (v.ev || []).filter(x => x.n > lastEv && x.p !== seat); let pre = '';
    const lastO = [...(v.ev || [])].reverse().find(x => x.p !== seat && x.k !== 'draw');
    if (lastO && v.turn === seat) pre = lastO.k === 'pass' ? `${nm(lastO.p)} passed. ` : `${nm(lastO.p)} played ${lastO.t[0]}-${lastO.t[1]}. `;
    lastEv = v.evn || 0;
    if (!mine()) { say(pre + `${nm(v.turn)} is playing…`); return; }
    const e = ends(ch);
    if (v.ok.some(Boolean)) say(pre + (v.opener >= 0 ? 'You lead: play your highest tile (highlighted).' : !ch.root ? 'Your lead: play any tile.' : sel >= 0 ? 'It fits both ends: tap the end to play on.' : `Your turn: play a tile with a ${e[0]} or a ${e[1]}.`));
    else if (v.mustDraw) say(pre + `No match for ${e.join(' or ')}: tap Draw a tile.`); else say(pre + 'No match and the boneyard is empty: tap Pass.');
  }
  function endPanel() {
    const res = room.result || {}, w = res.winners || [], iWon = w.includes(seat), sc = v.scores;
    const pn = i => (room.players.find(x => x.seat === i) || {}).name || 'Your friend';
    const why = res.why === 'left' ? `${res.leaver != null ? pn(res.leaver) : 'Your friend'} left the game.` : `${w.length > 1 ? 'Tied' : (iWon ? 'You' : nm(w[0])) + ' reached ' + sc[w[0]] + ' points'} in ${v.round} round${v.round === 1 ? '' : 's'}.`;
    const here = room.players.filter(p => !p.left).length;
    $('#dfE').innerHTML = `<div class="df-end" role="status"><img src="/play-preview/img/logo.png" alt=""><h2>${iWon ? (w.length > 1 ? 'A tie!' : 'You win!') : `${esc(nm(w[0]))} wins!`}</h2><p>${esc(why)}</p><table>${sc.map((s, i) => `<tr><td>${esc(who(i))}</td><td>${s}</td></tr>`).join('')}</table><div class="acts">${here >= 2 ? '<button class="btn" id="dfRe">Play again</button>' : ''}<button class="btn line" id="dfX">${here >= 2 ? 'Leave' : 'New game'}</button></div></div>`;
    const re = $('#dfRe'); if (re) re.onclick = () => { re.disabled = true; client.rematch(); };
    $('#dfX').onclick = () => client.leave(); { const lb = $('#dfLv'); if (lb) lb.style.display = 'none'; }
    say(iWon ? 'You win! Just for fun, no points.' : `${nm(w[0])} wins.`);
  }
  async function send(a) { if (busy) return; busy = true; const r = await client.act(a); busy = false; if (r && r.room) update(r.room); if (r && !r.ok && r.msg) say(r.msg); return r; }
  function playTile(i, side) { const t = v.hand[i]; sel = -1; send({ type: 'play', t, side }); }
  function handTap(b) { if (!b || !mine() || busy) return; const i = +b.dataset.i; if (!v.ok[i]) { say(v.opener >= 0 ? 'Lead with your highest tile (highlighted).' : 'That tile doesn’t match an end.'); return; }
    const st = v.opener >= 0 || !ch.root ? ['R'] : fits(ch, v.hand[i]); if (st.length === 1) return playTile(i, st[0]);
    sel = sel === i ? -1 : i; draw(); hint(); }
  function act(b) {
    if (!b || !mine() || busy) return;
    if (b.id === 'dmDraw') { send({ type: 'draw' }); return; }
    if (b.id === 'dmPass') { send({ type: 'pass' }); return; }
    if (b.dataset.side || b.dataset.end) { if (sel >= 0) playTile(sel, b.dataset.side || b.dataset.end); return; }
    if (b.dataset.i != null) handTap(b);
  }
  tapUp(H, 'button[data-i]', (e, b) => act(b)); tapUp(C, '#dmDraw,#dmPass,[data-side]', (e, b) => act(b)); tapUp(T, '[data-end]:not([data-end=""])', (e, b) => act(b)); T.style.touchAction = 'manipulation';
  stage.addEventListener('click', e => { const b = e.target.closest('button,[data-end]'); if (!b || e.detail !== 0 || b.closest('.dm-sheet') || b.closest('.df-end') || b.id === 'dfLv') return; act(b); });
  function wireLeave() { const b = $('#dfLv'); if (!b) return; b.onclick = () => { if (Date.now() - leaveArm > 3000) { leaveArm = Date.now(); b.textContent = 'Tap again'; setTimeout(() => { const x = $('#dfLv'); if (x && Date.now() - leaveArm >= 2900) x.textContent = 'Leave'; }, 3000); return; } client.leave(); }; }
  let ro = null; if (window.ResizeObserver) { let lw = 0; ro = new ResizeObserver(() => { const w = T.clientWidth; if (w !== lw && v) { lw = w; draw(); } }); ro.observe(T); }
  function update(r) {
    room = r; if (!r.view) return; const pv = v; v = r.view; seat = r.seat; ch = v.ch; lastPlayed = v.lastPlayed;
    if (!pv || pv.ply !== v.ply) sel = -1;
    if (r.status === 'over') { draw(); endPanel(); return; }
    $('#dfE').innerHTML = ''; hint(); draw();
  }
  return { update, destroy() { if (ro) ro.disconnect(); }, room: () => room, view: () => v };
}

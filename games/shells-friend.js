// Shell Count on 2 devices (twodev2-board2, Tab for Ushey): one phone or iPad hosts, the other joins with the 4-digit code.
// The server (rooms.mjs + rooms-shells.mjs) checks every scoop. Each phone shows its own bowls along the bottom and its own tide pool
// on the right, like the normal game. Loaded by shells.js for the variant { friend: true }.
export function mountFriend(stage, ctx, E) {
  const V = new URLSearchParams(import.meta.url.split('?')[1] || '').get('v') || '';
  stage.innerHTML = `<div id="hfLobby"></div><div id="hfGame" style="display:none"></div>`;
  const LB = stage.querySelector('#hfLobby'), GM = stage.querySelector('#hfGame');
  let client = null, L = null, G = null, dead = false;
  import('/play-preview/rooms.js' + (V ? '?v=' + V : '')).then(RM => {
    if (dead) return; client = RM.roomClient('shells');
    L = RM.lobby(LB, client, { game: 'shells', gameName: 'Shell Count', sizes: [2], variant: ctx.variant.id, status: ctx.status, roomOpts: () => ({ shells: ctx.variant.shells || 3 }) });
    client.on(r => {
      if (dead) return;
      const inGame = r && r.ok && (r.role === 'host' || r.role === 'player') && (r.status === 'playing' || r.status === 'over');
      if (inGame) { if (!G) { L.hide(); GM.style.display = ''; G = game(GM, ctx, client, E); } G.update(r); }
      else { if (G) { G.destroy(); G = null; GM.style.display = 'none'; GM.innerHTML = ''; } L.show(); L.draw(r); }
    });
    client.resume();
  }).catch(e => { console.error(e); LB.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; });
  stage._shf = { friend: () => ({ client, game: G }) };
  return { destroy() { dead = true; G && G.destroy(); client && client.stop(); } };
}
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function game(stage, ctx, client, E) {
  const { tapUp } = E;
  let room = null, v = null, seat = 0, busy = false, leaveArm = 0, show = null, hot = -1, anim = false, timers = [], seenPly = -1, dead = false;
  stage.innerHTML = `<style>
  .sh-wrap{max-width:900px}
  .sh{display:grid;grid-template-columns:1.1fr repeat(6,1fr) 1.1fr;grid-template-rows:1fr 1fr;gap:clamp(4px,1.2vw,12px);padding:clamp(8px,1.6vw,18px);border-radius:28px;background:linear-gradient(160deg,var(--brand),var(--brand-dd));box-shadow:var(--sh);width:min(100%,900px)}
  .sh .pit,.sh .st{border:0;padding:0;border-radius:999px;background:radial-gradient(circle at 50% 35%,#0a6a75,#024a52 70%);box-shadow:inset 0 4px 10px rgba(0,0,0,.35);position:relative;display:flex;align-items:center;justify-content:center;min-width:0;aspect-ratio:1}
  .sh .st{aspect-ratio:auto;border-radius:999px}
  .sh .pit.me{background:radial-gradient(circle at 50% 35%,#13808b,#035962 70%)}.sh .pit.me:not(:disabled){cursor:pointer;box-shadow:inset 0 4px 10px rgba(0,0,0,.35),0 0 0 3px #fff}
  .sh .pit.hot,.sh .st.hot{background:radial-gradient(circle at 50% 35%,#1a8b96,#036069 70%)}
  .sh .pit:disabled{opacity:1}
  .sh .sl{position:absolute;inset:14%;pointer-events:none}.sh .st .sl{inset:10% 12%}
  .sh .sl i{position:absolute;width:24%;height:24%;max-width:16px;max-height:16px;border-radius:50% 50% 45% 45%;background:radial-gradient(circle at 40% 30%,#fff,#eef7f8 55%,#b3dde2);box-shadow:0 1px 1px rgba(0,0,0,.35)}
  .sh .sl i.c{background:radial-gradient(circle at 40% 30%,#3a4648,#0d1517 60%,#000)}
  .sh .n{position:absolute;bottom:-2px;right:-2px;min-width:24px;height:24px;padding:0 6px;border-radius:12px;background:#fff;color:var(--brand-dd);font-weight:800;font-size:14px;display:grid;place-items:center;box-shadow:0 1px 3px rgba(0,0,0,.25)}
  .sh .st .n{right:50%;transform:translateX(50%);bottom:8px;font-size:16px;min-width:32px;height:28px}
  .sh .lbl{position:absolute;top:8px;left:0;right:0;text-align:center;color:#fff;font-size:11px;font-weight:800;opacity:.85;letter-spacing:.04em}
  ${(() => { let a = '', b = ''; for (let c = 0; c < 6; c++) { a += `.sh [data-i="${12 - c}"]{grid-column:${c + 2};grid-row:1}.sh [data-i="${c}"]{grid-column:${c + 2};grid-row:2}`; b += `.sh [data-i="${12 - c}"]{grid-column:2;grid-row:${c + 2}}.sh [data-i="${c}"]{grid-column:1;grid-row:${c + 2}}`; }
    return a + `.sh [data-i="13"]{grid-column:1;grid-row:1/3}.sh [data-i="6"]{grid-column:8;grid-row:1/3}@media (max-width:600px){.sh{grid-template-columns:1fr 1fr;grid-template-rows:auto repeat(6,1fr) auto;width:min(100%,360px);margin:0 auto;gap:8px;border-radius:30px}${b}.sh [data-i="13"]{grid-column:1/3;grid-row:1;height:74px}.sh [data-i="6"]{grid-column:1/3;grid-row:8;height:74px}.sh .st .lbl{top:6px}.sh .st .sl{inset:26% 8% 8%}.sh .pit{aspect-ratio:auto;height:66px}.sh .sl i{width:13px;height:13px}}`; })()}
  .sh-info{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:14px;font-weight:700;color:var(--ink2);flex-wrap:wrap}
  .sh-info p{margin:0;color:var(--muted);font-weight:600;font-size:14px;max-width:560px}
  .shx-logo{display:block;width:132px;height:34px;background:url(/play-preview/img/logo.png) left center/contain no-repeat;margin:2px 0 10px;flex:none}
  
  @media (max-width:520px){#status{padding-right:60px;line-height:1.3}}
  .hf-top{display:flex;gap:6px 10px;flex-wrap:wrap;align-items:center;margin:0 0 10px;max-width:900px}
  .hf-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;flex:1 1 auto;min-width:0}.hf-bar>div{display:flex;align-items:center;gap:7px;background:var(--t50);border-radius:12px;padding:6px 11px;font-weight:800;font-size:14px;color:var(--ink2);border:2px solid transparent}
  .hf-bar>div.on{border-color:var(--brand);background:#fff;box-shadow:0 4px 12px rgba(1,119,133,.18)}.hf-bar small{font-weight:700;color:var(--muted)}.hf-bar .room{margin-left:auto;background:none;padding:0;font-weight:700;color:var(--muted);font-size:12.5px;border:0}
  .hf-bar .onl,.hf-bar .off{width:8px;height:8px;border-radius:50%;background:#2bb673}.hf-bar .off{background:#c9d3d4}.hf-top .btn{min-height:40px;white-space:nowrap}
  .hf-end{background:#fff;border-radius:20px;box-shadow:0 10px 30px rgba(1,60,68,.14);border:1px solid var(--line);padding:18px;text-align:center;margin:0 0 12px;max-width:900px;box-sizing:border-box}.hf-end img{height:30px}.hf-end h2{font-size:28px;margin:6px 0 2px}.hf-end p{color:var(--muted);font-weight:700;margin:0 0 12px}.hf-end .acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
  .sh.wait{background:linear-gradient(160deg,#5d9fa6,#3f7f86)}
  @media (max-width:560px){.hf-bar .room{display:none}.hf-top{flex-wrap:nowrap;gap:6px}.hf-bar{flex-wrap:nowrap;gap:6px}.hf-bar>div{padding:5px 8px;font-size:13px;white-space:nowrap}.hf-bar small{font-size:11px}.hf-top .btn{padding:0 10px}.sh-info p{display:none}.sh{gap:6px;padding:8px}.sh .pit{height:clamp(36px,calc((100vh - 600px) / 6),66px)}.sh [data-i="13"],.sh [data-i="6"]{height:54px}.sh .st .n{bottom:4px;height:24px;font-size:14px}.sh .st .lbl{top:4px}.sh .n{min-width:22px;height:22px;font-size:13px}.sh .sl i{width:12px;height:12px}.shx-logo{display:none}}
  </style><div class="sh-wrap"><div id="hfE"></div><div class="hf-top"><div class="hf-bar" id="hfP"></div><button class="btn sm ghost" id="hfLv">Leave</button></div><div class="sh" id="shB"></div><div class="sh-info"><span class="shx-logo" role="img" aria-label="Relaxtay"></span><p>Tap one of your bowls (white rings) to scoop its shells and drop one in each bowl along the way. Land the last shell in your tide pool (YOU) to go again. Land in an empty bowl of yours to capture the shells across. Most shells wins.</p></div></div>`;
  const $ = q => stage.querySelector(q), BD = $('#shB');
  let h = `<div class="st" data-i="13"><span class="lbl" id="hfTheirL">FRIEND</span><span class="sl"></span><span class="n"></span></div>`;
  for (let c = 0; c < 6; c++) h += `<button class="pit" data-i="${12 - c}" disabled aria-label="Their bowl ${6 - c}"><span class="sl"></span><span class="n"></span></button>`;
  h += `<div class="st" data-i="6"><span class="lbl">YOU</span><span class="sl"></span><span class="n"></span></div>`;
  for (let c = 0; c < 6; c++) h += `<button class="pit me" data-i="${c}" aria-label="Your bowl ${c + 1}"><span class="sl"></span><span class="n"></span></button>`;
  BD.innerHTML = h; const EL = []; BD.querySelectorAll('[data-i]').forEach(e => EL[+e.dataset.i] = e);
  const act_ = d => v.side === 1 ? d : (d + 7) % 14, disp = a => v.side === 1 ? a : (a + 7) % 14;   // display spot <-> real pit (side 2 sees the board turned round)
  const nm = i => (room.players.find(p => p.seat === i) || {}).name || 'Your friend';
  const opp = () => 1 - seat, myTurn = () => room.status === 'playing' && v && v.turn === v.side && !anim, say = t => ctx.status(t);
  const rnd = (i, k) => { const x = Math.sin(i * 91.7 + k * 12.9898) * 43758.5453; return x - Math.floor(x); };
  function draw() {
    const my = new Set(myTurn() && !busy ? v.mine.map(disp) : []);
    EL.forEach((e, d) => { const n = show[act_(d)]; e.querySelector('.n').textContent = n; e.dataset.n = n; const st = d === 6 || d === 13; let dots = '';
      for (let k = 0; k < Math.min(n, st ? 30 : 14); k++) { const x = 6 + rnd(d, k) * 70, y = (st ? 8 + rnd(k, d) * 66 : 6 + rnd(k, d) * 62); dots += `<i class="${(k + d) % 4 === 0 ? 'c' : ''}" style="left:${x}%;top:${y}%"></i>`; }
      e.querySelector('.sl').innerHTML = dots; e.classList.toggle('hot', d === hot); if (e.tagName === 'BUTTON' && d < 6) e.disabled = !my.has(d); });
    BD.classList.toggle('wait', room.status === 'playing' && !myTurn() && !anim);
    $('#hfTheirL').textContent = nm(opp()).toUpperCase();
  }
  function bar() {
    const over = room.status === 'over', s1 = v.side, myPool = s1 === 1 ? 6 : 13, thPool = s1 === 1 ? 13 : 6;
    $('#hfP').innerHTML = [seat, opp()].map(i => { const p = room.players.find(x => x.seat === i) || {}, on = !over && !anim && (i === seat ? v.turn === v.side : v.turn && v.turn !== v.side);
      return `<div class="${on ? 'on' : ''}">${esc(p.you ? 'You' : p.name)} <small>${(i === seat ? show[myPool] : show[thPool])} in pool${p.left ? ' · left' : ''}</small>${p.you ? '' : `<span class="${p.online ? 'onl' : 'off'}" title="${p.online ? 'connected' : 'not connected'}"></span>`}</div>`; }).join('') + `<div class="room">Game ${esc(room.code)}</div>`;
    $('#hfLv').style.display = over ? 'none' : '';
  }
  function hint() {
    if (room.status !== 'playing' || anim) return; const L = v.last, away = room.players.some(p => !p.you && !p.online && !p.left);
    let pre = ''; if (L) { const mine = L.by === v.side; if (L.cap) pre += `${mine ? 'You' : nm(opp())} captured ${L.cap.n} shells! `; if (L.again) pre += mine ? 'Landed in your pool: go again. ' : `${nm(opp())} landed in their pool and goes again. `; }
    say(pre + (myTurn() ? 'Your turn: tap one of your bowls.' : away ? `Waiting for ${nm(opp())} to reconnect…` : `${nm(opp())} is choosing a bowl…`));
  }
  function endPanel() {
    const res = room.result || {}, w = res.winners || [], iWon = w.includes(seat), sc = res.score || [0, 0], mine = v.side === 1 ? sc[0] : sc[1], th = v.side === 1 ? sc[1] : sc[0];
    const why = res.why === 'left' ? `${res.leaver != null ? nm(res.leaver) : 'Your friend'} left the game.` : res.why === 'draw' ? `${mine}–${th}. Even tides.` : iWon ? `You gathered ${mine} of ${v.K * 12} shells (${mine}–${th}).` : `${nm(w[0])} gathered ${th} of ${v.K * 12} shells (${th}–${mine}).`;
    const here = room.players.filter(p => !p.left).length;
    $('#hfE').innerHTML = `<div class="hf-end" role="status"><img src="/play-preview/img/logo.png" alt=""><h2>${res.why === 'draw' ? 'It’s a draw' : iWon ? 'You win!' : `${esc(nm(w[0]))} wins!`}</h2><p>${esc(why)}</p><div class="acts">${here >= 2 ? '<button class="btn" id="hfRe">Play again</button>' : ''}<button class="btn line" id="hfX">${here >= 2 ? 'Leave' : 'New game'}</button></div>${here >= 2 ? '<p style="margin:10px 0 0;font-size:13px">Play again: the other player starts.</p>' : ''}</div>`;
    const re = $('#hfRe'); if (re) re.onclick = () => { re.disabled = true; client.rematch(); };
    $('#hfX').onclick = () => client.leave();
    say(res.why === 'draw' ? 'Draw. Just for fun, no points.' : iWon ? 'You win! Just for fun, no points.' : `${nm(w[0])} wins.`);
  }
  function settle() { anim = false; hot = -1; show = v.p.slice(); bar(); draw(); if (room.status === 'over') endPanel(); else { $('#hfE').innerHTML = ''; hint(); } }
  function animate(L) {   // replay the last scoop shell by shell, from the board before it
    timers.forEach(clearTimeout); timers = []; anim = true; show = L.pre.slice(); show[L.i] = 0; hot = disp(L.i); bar(); draw();
    if (L.by !== v.side) say(`${nm(opp())} scooped ${L.pre[L.i]} shell${L.pre[L.i] === 1 ? '' : 's'}…`);
    let k = 0; const step = Math.max(45, Math.min(110, 900 / L.path.length));
    const tick = () => { if (dead) return; if (k < L.path.length) { show[L.path[k]]++; hot = disp(L.path[k]); k++; draw(); timers.push(setTimeout(tick, step)); return; } settle(); };
    timers.push(setTimeout(tick, step));
  }
  async function sowAt(d) { if (!myTurn() || busy) return; const i = act_(d); if (!v.mine.includes(i)) return; busy = true; draw(); const r = await client.act({ type: 'sow', i }); busy = false; if (r && r.room) update(r.room); if (r && !r.ok && r.msg) say(r.msg); }
  const onBD = e => { const b = e.target.closest('button.pit'); if (!b) return; sowAt(+b.dataset.i); };
  BD.addEventListener('click', onBD); tapUp(BD, 'button.pit', onBD);
  { const b = $('#hfLv'); b.onclick = () => { if (Date.now() - leaveArm > 3000) { leaveArm = Date.now(); b.textContent = 'Tap again'; setTimeout(() => { if (b.isConnected) b.textContent = 'Leave'; }, 3000); return; } client.leave(); }; }
  function update(r) {
    room = r; if (!r.view) return; const first = !v; v = r.view; seat = r.seat;
    if (first || !v.last || v.ply === seenPly || v.ply < seenPly) { seenPly = v.ply; if (!anim || first) { settle(); } else bar(); return; }
    if (v.ply === seenPly + 1 && v.last.ply === v.ply) { seenPly = v.ply; animate(v.last); return; }
    seenPly = v.ply; timers.forEach(clearTimeout); settle();
  }
  return { update, destroy() { dead = true; timers.forEach(clearTimeout); }, room: () => room, view: () => v, busy: () => busy || anim };
}

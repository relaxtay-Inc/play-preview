// Resort Hold'em on 2-6 devices (twodev2-cards2, Tab for Ushey): one phone or iPad hosts (and can add Relaxtay players), the others
// join with the 4-digit code. The server (rooms-poker.mjs) deals, keeps every player's two cards private until a showdown, checks
// every move and plays the Relaxtay seats. Play chips only. Loaded by poker.js for the variant { friend: true }.
const GAME = 'poker', GAME_NAME = "Resort Hold'em", SIZES = [2, 3, 4, 5, 6];
let BOTS = 0; try { BOTS = Math.max(0, Math.min(4, +localStorage.getItem('rp:pk:bots') || 0)); } catch (e) { }
const ROOM_OPTS = (ctx, n) => ({ bots: Math.max(0, Math.min(BOTS, 6 - n)) });
function LOBBY_EXTRA(LB) {
  const host = LB.querySelector('#rmHost'); if (!host || LB.querySelector('#pkBots')) return;
  const seg = LB.querySelector('.rm-seg[aria-label="Players"]'); if (seg) { seg.querySelectorAll('[data-n]').forEach(b => { b.textContent = b.dataset.n; b.setAttribute('aria-label', b.dataset.n + ' players'); }); const lab = document.createElement('b'); lab.textContent = 'Players (phones)'; lab.style.cssText = 'font-size:13.5px;color:var(--ink2);margin-bottom:-6px'; seg.parentNode.insertBefore(lab, seg); }
  const box = document.createElement('div'); box.id = 'pkBots'; box.style.cssText = 'display:flex;flex-direction:column;gap:6px';
  let size = 2; const cur = LB.querySelector('[data-n].on'); if (cur) size = +cur.dataset.n;
  const draw = () => { const mx = 6 - size; const b = Math.min(BOTS, mx);
    box.innerHTML = `<b style="font-size:13.5px;color:var(--ink2)">Relaxtay players at the table</b><div class="rm-seg" role="group" aria-label="Relaxtay players">${Array.from({ length: mx + 1 }, (_, k) => k).filter(k => k <= 4).map(k => `<button type="button" data-bots="${k}" class="${k === b ? 'on' : ''}">${k ? k : 'None'}</button>`).join('')}</div>`; };
  draw(); host.parentNode.insertBefore(box, host);
  box.addEventListener('click', e => { const t = e.target.closest('[data-bots]'); if (!t) return; BOTS = +t.dataset.bots; try { localStorage.setItem('rp:pk:bots', BOTS); } catch (x) { } draw(); });
  LB.querySelectorAll('[data-n]').forEach(btn => btn.addEventListener('click', () => { size = +btn.dataset.n; draw(); }));
}

export function mountFriend(stage, ctx, E) {
  const V = new URLSearchParams(import.meta.url.split('?')[1] || '').get('v') || '';
  stage.innerHTML = `<div id="cfLobby"></div><div id="cfGame" style="display:none"></div>`;
  const LB = stage.querySelector('#cfLobby'), GM = stage.querySelector('#cfGame');
  let client = null, L = null, G = null, dead = false;
  import('/play-preview/rooms.js' + (V ? '?v=' + V : '')).then(RM => {
    if (dead) return; client = RM.roomClient(GAME);
    L = RM.lobby(LB, client, { game: GAME, gameName: GAME_NAME, sizes: SIZES, variant: ctx.variant.id, status: ctx.status, roomOpts: typeof ROOM_OPTS === 'function' ? (n => ROOM_OPTS(ctx, n, LB)) : undefined });
    client.on(r => {
      if (dead) return;
      const inGame = r && r.ok && (r.role === 'host' || r.role === 'player') && (r.status === 'playing' || r.status === 'over');
      if (inGame) { if (!G) { L.hide(); GM.style.display = ''; G = game(GM, ctx, client, E); } G.update(r); }
      else { if (G) { G.destroy(); G = null; GM.style.display = 'none'; GM.innerHTML = ''; } L.show(); L.draw(r); if (typeof LOBBY_EXTRA === 'function') LOBBY_EXTRA(LB, ctx, r); }
    });
    client.resume();
  }).catch(e => { console.error(e); LB.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; });
  stage._cf = { friend: () => ({ client, game: G }) };
  return { destroy() { dead = true; G && G.destroy(); client && client.stop(); } };
}
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const END_CSS = `.cf-foot{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin:10px 2px 0;font-weight:700;color:var(--muted);font-size:13px}
.cf-end{background:#fff;border-radius:20px;box-shadow:0 10px 30px rgba(1,60,68,.14);border:1px solid var(--line);padding:16px;text-align:center;margin:0 0 12px}.cf-end img{height:30px}.cf-end h2{font-size:26px;margin:6px 0 2px}.cf-end p{color:var(--muted);font-weight:700;margin:0 0 12px}.cf-end .acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.cf-off{display:inline-block;width:7px;height:7px;border-radius:50%;background:#ffb3b3;margin-left:5px;vertical-align:middle}`;
// shared bits for the game view: footer with Leave (tap twice), end panel with Play again / Leave, "friend offline" note
function shell(stage, client, room, $) {
  let leaveArm = 0;
  const foot = () => { const r = room(); const el = $('#cfC'); if (!el || !r) return; el.textContent = r.status === 'over' ? '' : r.players.some(p => !p.you && !p.online && !p.left) ? 'Waiting for a friend to reconnect…' : `Game ${r.code} · just for fun · no points`; };
  $('#cfL').onclick = () => { const b = $('#cfL'); if (Date.now() - leaveArm > 3000) { leaveArm = Date.now(); b.textContent = 'Tap again to leave'; setTimeout(() => { if (b.isConnected) b.textContent = 'Leave game'; }, 3000); return; } client.leave(); };
  const end = (title, line, ctx) => { const r = room(), res = r.result || {}, here = r.players.filter(p => !p.left).length;
    const head = res.why === 'left' ? `${esc((r.players.find(p => p.seat === res.leaver) || {}).name || 'Your friend')} left the game.` : esc(line);
    $('#cfE').innerHTML = `<div class="cf-end" role="status"><img src="/play-preview/img/logo.png" alt=""><h2>${res.why === 'left' ? 'Game over' : esc(title)}</h2><p>${head}</p><div class="acts">${here >= 2 ? '<button class="btn" id="cfRe">Play again</button>' : ''}<button class="btn line" id="cfX">${here >= 2 ? 'Leave' : 'New game'}</button></div></div>`;
    const re = $('#cfRe'); if (re) re.onclick = () => { re.disabled = true; client.rematch(); };
    $('#cfX').onclick = () => client.leave(); $('#cfL').style.display = 'none';
    ctx.status((res.why === 'left' ? 'Game over. ' : title + ' ') + 'Just for fun, no points.'); try { $('#cfE').scrollIntoView({ block: 'nearest' }); } catch (e) { } };
  const playing = () => { $('#cfE').innerHTML = ''; $('#cfL').style.display = ''; };
  return { foot, end, playing };
}
const nameOf = (room, seat) => { const p = room.players.find(x => x.seat === seat); return p ? p.name : 'Player ' + (seat + 1); };

const PK_CSS = `
  .pk{display:flex;flex-direction:column;gap:8px;padding:10px 10px 12px;min-height:min(560px,calc(100svh - 150px));touch-action:manipulation;--cw:clamp(46px,calc((min(100vw,900px) - 70px) / 6.4),78px)}
  .pk-top{display:flex;align-items:center;gap:8px;justify-content:space-between;flex-wrap:wrap}
  .pk-chip{background:rgba(13,21,23,.35);border-radius:999px;padding:6px 12px;font-weight:800;font-size:13px;white-space:nowrap}
  .pk-help{min-height:44px;min-width:56px;padding:0 14px;border-radius:999px;border:2px solid #fff;background:transparent;color:#fff;font:800 14px Manrope,system-ui,sans-serif;cursor:pointer;touch-action:manipulation}
  .pk-opps{display:flex;gap:8px;justify-content:center}
  .pk-seat{flex:1;max-width:260px;min-width:0;background:rgba(13,21,23,.28);border-radius:16px;padding:8px 6px;display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;position:relative;transition:box-shadow .2s,opacity .2s}
  .pk-seat.turn{box-shadow:0 0 0 3px #fff}.pk-seat.fold{opacity:.55}.pk-seat.out{opacity:.3}
  .pk-seat .who{font-size:14px;white-space:nowrap}.pk-seat .ch{font-weight:800;font-size:15px}.pk-seat .ch small{font-weight:700;opacity:.8;font-size:11px}
  .pk-seat .hc{display:flex;gap:4px;min-height:calc(var(--sw) * 1.4)}.pk-seat .hc .ck{--w:var(--sw)}
  .pk-opps{--sw:clamp(30px,calc(var(--cw) * .66),52px)}
  .pk-say{min-height:24px;font-weight:800;font-size:13px;background:#fff;color:#0d1517;border-radius:999px;padding:2px 10px;white-space:nowrap}.pk-say:empty{visibility:hidden}
  .pk-say.w{background:#0d1517;color:#fff}
  .pk-btn{position:absolute;top:-8px;right:-4px;width:26px;height:26px;border-radius:50%;background:#fff;color:#0d1517;font:900 12px Manrope,system-ui,sans-serif;display:grid;place-items:center;box-shadow:0 1px 4px rgba(0,0,0,.3)}
  .pk-mid{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:calc(var(--cw) * 2)}
  .pk-board{display:flex;gap:6px;justify-content:center}.pk-board .ck{--w:var(--cw)}
  .pk-slot{width:var(--cw);height:calc(var(--cw) * 1.4);border-radius:calc(var(--cw) * .11);border:2px dashed rgba(255,255,255,.35);flex:none}
  .pk-pot{font-weight:800;font-size:17px;background:rgba(13,21,23,.4);border-radius:999px;padding:6px 16px}
  .pk-log{font-weight:700;font-size:14px;min-height:20px;text-align:center;opacity:.95}
  .pk-me{display:flex;flex-direction:column;align-items:center;gap:8px}
  .pk-me .pk-seat{max-width:none;width:100%;flex-direction:row;justify-content:center;gap:14px;padding:10px}
  .pk-me .hc{--sw:calc(var(--cw) * 1.05)}.pk-me .hc .ck{cursor:default}
  .pk-me .info{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left}
  .pk-me .best{font-size:13px;font-weight:700;opacity:.9}
  .pk-acts{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;width:100%}
  .pk-a{min-height:58px;border-radius:16px;border:0;background:#fff;color:#014b54;font:800 17px Manrope,system-ui,sans-serif;cursor:pointer;touch-action:manipulation;box-shadow:0 3px 0 rgba(0,0,0,.2);padding:0 6px;line-height:1.1}
  .pk-a.dk{background:#0d1517;color:#fff}.pk-a.gr{background:#cfd8da;color:#0d1517}.pk-a:disabled{opacity:.4;cursor:default}
  .pk-a small{display:block;font-size:13px;font-weight:700;opacity:.8}
  .pk-raise{width:100%;background:#fff;color:#0d1517;border-radius:18px;padding:12px;display:flex;flex-direction:column;gap:10px;box-shadow:0 4px 14px rgba(0,0,0,.25)}
  .pk-pre{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
  .pk-pre button{min-height:56px;border-radius:14px;border:2px solid #017785;background:#fff;color:#014b54;font:800 15px Manrope,system-ui,sans-serif;touch-action:manipulation;cursor:pointer}
  .pk-pre button.on{background:#017785;color:#fff}
  .pk-rng{display:flex;align-items:center;gap:10px}.pk-rng input{flex:1;height:56px;accent-color:#017785;touch-action:pan-x}
  .pk-rng b{min-width:96px;text-align:right;font-size:18px}
  .pk-go{display:grid;grid-template-columns:1fr 2fr;gap:8px}
  .pk-ov{position:absolute;inset:0;display:flex;align-items:flex-start;justify-content:center;padding:18px;padding-top:max(18px,min(12%,80px));background:rgba(13,21,23,.55);border-radius:inherit;z-index:5}
  .pk-card{background:#fff;color:#0d1517;border-radius:22px;padding:22px 20px 18px;box-shadow:0 10px 40px rgba(13,21,23,.35);text-align:center;width:min(94%,440px);max-height:calc(100% - 20px);overflow:auto}
  .pk-card>img{width:min(62%,220px);height:auto;display:block;margin:0 auto 10px}
  .pk-card h3{font-family:Gilda,Georgia,serif;font-size:26px;margin:4px 0 6px;font-weight:400}.pk-card p{margin:0 0 14px;color:#3d4548;font-size:15px;line-height:1.45}
  .pk-card .kk{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#017785;margin-bottom:2px}
  .pk-card .free{display:inline-block;background:#e6f1f2;color:#014b54;border-radius:999px;padding:4px 12px;font-weight:800;font-size:13px;margin-bottom:12px}
  .pk-big{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:#017785;color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;cursor:pointer}
  .pk-rank{list-style:none;margin:0 0 14px;padding:0;text-align:left;display:flex;flex-direction:column;gap:6px}
  .pk-rank li{display:flex;align-items:center;gap:10px;font-size:14px}.pk-rank li b{min-width:118px}.pk-rank .ex{display:flex;gap:2px}.pk-rank .ex .ck{--w:24px;box-shadow:0 0 0 1px #cfd8da}
  .pk-rank li small{color:#59666a;font-size:12px}
  @media (min-width:700px) and (min-height:1000px){.pk{--cw:clamp(60px,calc((min(100vw,900px) - 70px) / 6),94px)}.pk-opps{--sw:56px}}
  @media (max-width:560px){.pk-acts{grid-template-columns:1fr 1fr}.pk-a{font-size:16px}.pk-seat .who{font-size:12px}.pk-rank li b{min-width:96px;font-size:13px}.pk-rank .ex .ck{--w:20px}.pk-rank li small{display:none}.pk{--cw:clamp(44px,calc((100vw - 56px) / 5.6),62px)}}
  `;
const fmt = n => n.toLocaleString('en-US');
function game(stage, ctx, client, E) {
  const { CARD_CSS, cardSpan, cardBack, evalHand, handName } = E;
  let room = null, v = null, me = 0, busy = false, dead = false, q = [], D = null, animT = null, shown = -1, raiseOpen = false, raiseTo = 0, prevHole = [], holeHand = 0, overShown = false;
  stage.innerHTML = `<style>${CARD_CSS}${PK_CSS}${END_CSS}
  .pk.mf{min-height:0}.pk.mf.fit{--cw:var(--fcw)}
  .pk-opps{flex-wrap:wrap}.pk-opps .pk-seat{min-width:calc(33% - 8px)}.pk-seat .off{display:inline-block;width:7px;height:7px;border-radius:50%;background:#ffb3b3;margin-left:4px;vertical-align:middle}
  .pk-seat .who .av{width:22px;height:22px;font-size:13px;border-radius:50%;background:#0d1517;color:#fff;display:inline-grid;place-items:center;margin-right:5px;font-family:Gilda,Georgia,serif;box-shadow:0 0 0 2px #fff}
  .pk-fp{position:absolute;visibility:hidden;pointer-events:none;width:var(--cw);height:0;left:0;top:0}
  .pk-wait{min-height:58px;border-radius:16px;background:rgba(13,21,23,.3);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:15px;padding:0 10px;text-align:center}
  @media (max-width:560px){.pk.mf .pk-acts{grid-template-columns:repeat(4,1fr);gap:6px}.pk.mf .pk-a{min-height:50px;font-size:15px;padding:0 2px;border-radius:14px}.pk.mf .pk-a small{font-size:11.5px}.pk.mf{gap:5px;padding:8px 6px 8px}.pk.mf .pk-mid{gap:4px;min-height:0}.pk.mf .pk-seat{gap:2px}.pk.mf .pk-say{min-height:20px}.pk.mf .pk-pot{font-size:15px;padding:4px 12px}.pk.mf .pk-log{font-size:13px;min-height:17px}.pk.mf .pk-me .pk-seat{padding:6px}.pk.mf .pk-wait{min-height:50px}.pk.mf .pk-raise{padding:8px;gap:6px}.pk.mf .pk-pre button{min-height:44px;font-size:13.5px}.pk.mf .pk-rng input{height:40px}.pk.mf .pk-help{min-height:36px;font-size:13px;padding:0 10px}.pk.mf .pk-top .pk-chip{padding:5px 9px;font-size:12px}
  .pk-opps{gap:5px}.pk-opps .pk-seat{padding:6px 3px}.pk-seat .ch{font-size:13px}.pk-say{font-size:11.5px;padding:1px 7px}}
  </style><div id="cfE"></div><div class="felt pk mf" id="pk">
    <div class="pk-top"><span class="pk-chip" id="pkH">Hand 1</span><span class="pk-chip" id="pkB">Blinds 10 / 20</span><button class="pk-help" id="pkRk" aria-label="Hand rankings">Hand rankings</button></div>
    <div class="pk-opps" id="pkO"></div>
    <div class="pk-mid"><div class="pk-board" id="pkBd"></div><div class="pk-pot" id="pkP">Pot 0</div><div class="pk-log" id="pkL"></div></div>
    <div class="pk-me"><div class="pk-seat" id="pkMe"></div><div id="pkA" style="width:100%"></div></div>
    <div class="pk-ov" id="pkOv" style="display:none"></div><i class="pk-fp"></i></div>
    <div class="cf-foot"><span id="cfC"></span><button class="btn sm line" id="cfL">Leave game</button></div>`;
  const $ = s => stage.querySelector(s), OV = $('#pkOv');
  const SH = shell(stage, client, () => room, $);
  const FELT = $('#pk'); let fitting = false;
  function fitRun() { if (fitting) return; fitting = true; try { FELT.classList.remove('fit'); const nat = Math.floor($('.pk-fp').getBoundingClientRect().width) || 70, mn = Math.min(nat, 32);
    FELT.classList.add('fit'); __f3Fit(stage, t => FELT.style.setProperty('--fcw', (mn + t * (nat - mn)).toFixed(1) + 'px')); } finally { fitting = false; } }
  let refitT = 0; const refit = () => { cancelAnimationFrame(refitT); refitT = requestAnimationFrame(fitRun); };
  const fitOff = __f3Attach(stage, fitRun);
  const nameOfT = i => { const p = v.P[i]; if (!p) return ''; if (!p.human) return p.name; return i === me ? 'You' : nameOf(room, i); };
  const plainT = i => { const p = v.P[i]; return p && p.human ? nameOf(room, i) : p ? p.name : ''; };
  const fix = s => String(s || '').replace(/§(\d+)§ wins§s/g, (m, i) => +i === me ? 'You win' : nameOf(room, +i) + ' wins').replace(/ wins§s/g, ' wins').replace(/§(\d+)§/g, (m, i) => +i === me ? 'You' : nameOf(room, +i)).replace(/^You has /, 'You have ');
  const animating = () => q.length > 0 || !!animT;
  function seatHTML(i, big) {
    const p = D.P[i], meta = v.P[i], isBtn = i === v.dealer && !p.out, turn = D.cur === i && !overNow();
    const myHole = D.h === v.hand ? v.hole : prevHole;
    const cards = p.out ? '' : i === me ? (myHole.length ? myHole.map(c => cardSpan(c)).join('') : '') : p.show ? p.show.map(c => cardSpan(c)).join('') : meta.n && !p.folded ? cardBack() + cardBack() : '';
    const pl = meta.human ? room.players.find(x => x.seat === i) : null;
    const st = p.out ? (meta.gone ? 'Left' : 'Out') : fix(p.say);
    const best = big && D.board.length >= 3 && !p.folded && myHole.length ? `<span class="best">${handName(evalHand(myHole.concat(D.board)))}</span>` : '';
    return `${isBtn ? '<span class="pk-btn" title="Dealer">D</span>' : ''}<div class="hc">${cards}</div><div class="info"><span class="who">${!meta.human ? '<span class="av">R</span>' : ''}${esc(nameOfT(i))}${pl && !pl.you && !pl.online && !pl.left ? '<span class="off"></span>' : ''}</span><span class="ch">${fmt(p.chips)} <small>chips</small>${p.bet ? ` <small>· bet ${fmt(p.bet)}</small>` : ''}</span>${best}<span class="pk-say${D.winners && D.winners.includes(i) ? ' w' : ''}">${esc(st)}</span></div>`;
  }
  const overNow = () => room.status === 'over' && !animating();
  function paint() {
    if (!v || !D) return;
    $('#pkH').textContent = `Hand ${Math.max(1, v.hand)} of ${v.maxH}`; $('#pkB').textContent = `Blinds ${v.blinds[0]} / ${v.blinds[1]}`;
    $('#pkO').innerHTML = D.P.map((p, i) => i === me ? '' : `<div class="pk-seat${D.cur === i ? ' turn' : ''}${p.folded ? ' fold' : ''}${p.out ? ' out' : ''}">${seatHTML(i, false)}</div>`).join('');
    const m = $('#pkMe'); m.className = 'pk-seat' + (D.cur === me ? ' turn' : '') + (D.P[me].folded ? ' fold' : ''); m.innerHTML = seatHTML(me, true);
    $('#pkBd').innerHTML = Array.from({ length: 5 }, (_, i) => D.board[i] != null ? cardSpan(D.board[i]) : '<span class="pk-slot"></span>').join('');
    $('#pkP').textContent = 'Pot ' + fmt(D.pot); $('#pkL').textContent = fix(D.log || '');
    bar(); SH.foot(); refit();
  }
  function bar() {
    const A = $('#pkA'), p = v.P[me];
    if (room.status === 'over' || animating()) { A.innerHTML = `<div class="pk-wait">${animating() && D.cur >= 0 && D.cur !== me ? esc(plainT(D.cur)) + ' is thinking…' : '&nbsp;'}</div>`; return; }
    if (v.state === 'between') {
      if (p.out) { A.innerHTML = `<div class="pk-wait">You’re out of chips: watching the table.</div>`; ctx.status('You’re out of chips. The others play on.'); return; }
      if (v.ready.includes(me)) { const wait = v.P.map((x, i) => i).filter(i => v.P[i].human && i !== me && !v.P[i].out && !v.P[i].gone && !v.ready.includes(i)).map(plainT); A.innerHTML = `<div class="pk-wait">Waiting for ${esc(wait.join(' & ') || 'the next deal')}…</div>`; return; }
      A.innerHTML = `<div class="pk-acts" style="grid-template-columns:1fr"><button class="pk-a dk" id="pkNext">Next hand</button></div>`; ctx.status(fix(D.log)); return; }
    if (v.state !== 'play' || v.cur !== me || !v.opt) { A.innerHTML = `<div class="pk-wait">${v.cur >= 0 ? esc(plainT(v.cur)) + (v.P[v.cur].human ? '’s move…' : ' is thinking…') : '&nbsp;'}</div>`;
      ctx.status(p.folded && !p.out ? 'You folded this hand.' : v.cur >= 0 ? `${plainT(v.cur)}’s move.` : ''); return; }
    const o = v.opt;
    if (raiseOpen && o.canRaise) { raiseTo = Math.max(o.minTo, Math.min(o.maxTo, raiseTo || o.minTo)); const pot = o.pot + o.toCall, pb = v.P[me].bet, pre = [['Min', o.minTo], ['½ pot', pb + o.toCall + Math.round(pot / 2)], ['Pot', pb + o.toCall + pot], ['All-in', o.maxTo]].map(([l, x]) => [l, Math.max(o.minTo, Math.min(o.maxTo, x))]);
      A.innerHTML = `<div class="pk-raise"><div class="pk-pre">${pre.map(([l, x]) => `<button data-to="${x}" class="${x === raiseTo ? 'on' : ''}">${l}<br><small>${fmt(x)}</small></button>`).join('')}</div>
        <div class="pk-rng"><input type="range" id="pkR" min="${o.minTo}" max="${o.maxTo}" step="${Math.max(1, v.blinds[0])}" value="${raiseTo}" aria-label="Raise amount"><b id="pkRv">${fmt(raiseTo)}</b></div>
        <div class="pk-go"><button class="pk-a gr" id="pkBack">Back</button><button class="pk-a dk" id="pkDo">${raiseTo >= o.maxTo ? 'All-in ' + fmt(o.maxTo) : (o.curBet ? 'Raise to ' : 'Bet ') + fmt(raiseTo)}</button></div></div>`; return; }
    raiseOpen = false;
    A.innerHTML = `<div class="pk-acts"><button class="pk-a gr" id="pkF">Fold</button><button class="pk-a" id="pkC">${o.toCall ? 'Call<small>' + fmt(o.toCall) + '</small>' : 'Check'}</button><button class="pk-a" id="pkRa" ${o.canRaise ? '' : 'disabled'}>${o.curBet ? 'Raise' : 'Bet'}<small>${o.canRaise ? fmt(o.minTo) + '+' : '—'}</small></button><button class="pk-a dk" id="pkAll" ${p.chips ? '' : 'disabled'}>All-in<small>${fmt(p.chips)}</small></button></div>`;
    ctx.status(`Your move. ${o.toCall ? 'Call ' + fmt(o.toCall) + ', raise or fold.' : 'Check or bet.'}`);
  }
  const liveD = () => ({ h: v.hand, log: v.ev.length ? v.ev[v.ev.length - 1].log : '', cur: v.cur, board: v.board, pot: v.pot, P: v.P.map(p => ({ chips: p.chips, bet: p.bet, say: p.say, folded: p.folded, out: p.out, show: p.show })), winners: v.winners });
  function pump() {
    if (dead || animT) return; const e = q.shift();
    if (!e) { D = liveD(); paint(); if (room.status === 'over') endPanel(); return; }
    const prevCur = D ? D.cur : -1; D = e; paint();
    const actor = prevCur, wait = e.winners ? 1500 : /^The (flop|turn|river)/.test(e.log) ? 650 : actor >= 0 && actor !== me && v.P[actor] && !v.P[actor].human ? 750 : 250;
    if (!q.length && !e.winners) { animT = null; D = liveD(); paint(); if (room.status === 'over') endPanel(); return; }
    animT = setTimeout(() => { animT = null; pump(); }, wait);
  }
  function endPanel() {
    if (overShown) return; overShown = true; const res = room.result || {}, ws = res.winners || [];
    const title = ws.length > 1 ? 'A tie!' : ws[0] === me ? 'You win!' : `${plainT(ws[0])} wins!`;
    SH.end(title, v.P.map((p, i) => `${nameOfT(i)} ${fmt(p.chips)}`).join(' · '), ctx);
  }
  async function send(a) { if (busy) return; busy = true; raiseOpen = false; const r = await client.act(a); busy = false; if (!r.ok && r.msg) { ctx.status(r.msg); paint(); } return r; }
  stage.addEventListener('click', e => { const t = e.target.closest('button'); if (!t || !v) return; const id = t.id;
    if (id === 'pkRk') { rankSheet(); return; } if (id === 'pkClose') { OV.style.display = 'none'; OV.innerHTML = ''; return; }
    if (room.status !== 'playing' || animating()) return;
    if (id === 'pkNext') { send({ type: 'next' }); return; }
    if (v.state !== 'play' || v.cur !== me || busy) return;
    if (id === 'pkF') send({ type: 'fold' }); else if (id === 'pkC') send({ type: 'call' }); else if (id === 'pkAll') send({ type: 'allin' });
    else if (id === 'pkRa') { raiseOpen = true; raiseTo = 0; bar(); } else if (id === 'pkBack') { raiseOpen = false; bar(); } else if (id === 'pkDo') send({ type: 'raise', to: raiseTo });
    else if (t.dataset.to) { raiseTo = +t.dataset.to; bar(); } });
  stage.addEventListener('input', e => { if (e.target.id !== 'pkR' || !v.opt) return; raiseTo = +e.target.value; const o = v.opt, x = $('#pkRv'); if (x) x.textContent = fmt(raiseTo); const d = $('#pkDo'); if (d) d.textContent = raiseTo >= o.maxTo ? 'All-in ' + fmt(o.maxTo) : (o.curBet ? 'Raise to ' : 'Bet ') + fmt(raiseTo); stage.querySelectorAll('.pk-pre button').forEach(b => b.classList.toggle('on', +b.dataset.to === raiseTo)); });
  function rankSheet() { const ex = [[[51, 50, 49, 48, 47], 'Royal flush', 'A K Q J 10, same suit'], [[34, 33, 32, 31, 30], 'Straight flush', 'Five in a row, same suit'], [[12, 25, 38, 51, 3], 'Four of a kind', 'Four of one rank'], [[11, 24, 37, 5, 18], 'Full house', 'Three plus a pair'], [[14, 18, 21, 23, 25], 'Flush', 'Five of one suit'], [[8, 20, 32, 44, 4], 'Straight', 'Five in a row'], [[9, 22, 35, 2, 43], 'Three of a kind', 'Three of one rank'], [[10, 23, 6, 32, 41], 'Two pair', 'Two different pairs'], [[12, 25, 7, 31, 41], 'Pair', 'Two of one rank'], [[12, 37, 7, 30, 41], 'High card', 'Nothing matches']];
    OV.innerHTML = `<div class="pk-card"><div class="kk">Best hand at the top</div><h3>Hand rankings</h3><ul class="pk-rank">${ex.map(([cs, n, d]) => `<li><b>${n}</b><span class="ex">${cs.map(c => cardSpan(c)).join('')}</span><small>${d}</small></li>`).join('')}</ul><p>Your best 5 cards count, using your 2 and the 5 on the table.</p><button class="pk-big" id="pkClose">Back to the table</button></div>`; OV.style.display = ''; }
  function update(r) {
    room = r; if (!r.view) return; const nv = r.view, fresh = !v || shown < 0 || nv.evn < shown;
    if (v && nv.hand !== holeHand) { prevHole = holeHand === v.hand ? v.hole.slice() : prevHole; }
    v = nv; me = v.me; holeHand = v.hand;
    if (r.status === 'playing') { overShown = false; SH.playing(); }
    if (fresh) { shown = v.evn; q = []; clearTimeout(animT); animT = null; D = liveD(); paint(); if (r.status === 'over') endPanel(); return; }
    const newEv = v.ev.filter(e => e.n > shown); if (newEv.length) { shown = newEv[newEv.length - 1].n; q.push(...newEv); }
    if (!animT) pump(); else paint();
  }
  return { update, destroy() { dead = true; clearTimeout(animT); fitOff(); }, room: () => room, view: () => v, idle: () => !busy && !animating() };
}

/* fit (copied from the fit3-20261108 helpers): the table fits on screen with no scrolling; only sizes change */
function __f3SafeB() { try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }
function __f3Lim() { const tb = document.querySelector('.tabbar'), tbH = tb && getComputedStyle(tb).display !== 'none' ? tb.getBoundingClientRect().height : 0; return (window.innerHeight || 800) - Math.max(tbH, __f3SafeB()) - 8; }
function __f3Bot(stage) { let b = 0; for (const c of stage.children) { if (c.tagName === 'STYLE') continue; const r = c.getBoundingClientRect(); if (r.height) b = Math.max(b, r.bottom); } return b + (window.scrollY || 0); }
function __f3Fit(stage, apply) {   // apply(t): t=1 natural size … t=0 smallest allowed; picks the biggest t that fits
  if (!stage.isConnected) return 1; const over = () => __f3Bot(stage) - __f3Lim();
  apply(1); if (over() <= 0) return 1; apply(0); if (over() > 0) return 0;
  let lo = 0, hi = 1; for (let i = 0; i < 9; i++) { const m = (lo + hi) / 2; apply(m); if (over() <= 0) lo = m; else hi = m; }
  apply(lo); return lo;
}
function __f3Attach(stage, run) {
  let raf = 0, lw = 0, lh = 0, n = 0, t0 = 0; const go = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const now = Date.now(); if (now - t0 > 1000) { t0 = now; n = 0; } if (++n > 8) return; try { run(); } catch (e) { } lw = stage.clientWidth; lh = stage.offsetHeight; }); };
  const ts = [0, 150, 500, 1300].map(t => setTimeout(go, t)); addEventListener('resize', go); addEventListener('orientationchange', go); if (window.visualViewport) visualViewport.addEventListener('resize', go);
  const ro = window.ResizeObserver ? new ResizeObserver(() => { if (Math.abs(stage.clientWidth - lw) > 2 || Math.abs(stage.offsetHeight - lh) > 2) go(); }) : null; if (ro) ro.observe(stage);   // also when the game's own content grows (a longer question, a new row)
  return () => { ts.forEach(clearTimeout); cancelAnimationFrame(raf); removeEventListener('resize', go); removeEventListener('orientationchange', go); if (window.visualViewport) visualViewport.removeEventListener('resize', go); if (ro) ro.disconnect(); };
}

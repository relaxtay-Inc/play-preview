// Five Dice on 2-4 devices (twodev2-cards2, Tab for Ushey): one phone or iPad hosts, the others join with the 4-digit code.
// Players take turns; the server (rooms-fivedice.mjs) rolls the dice and checks every score, and every phone sees the dice live.
// Loaded by fivedice.js for the variant { friend: true }; the scoring helpers come from fivedice.js (E).
const GAME = 'fivedice', GAME_NAME = 'Five Dice', SIZES = [2, 3, 4];
const ROOM_OPTS = ctx => ({ rounds: ctx.variant.rounds || 13 });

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

const FD_CSS = n => `
  .fd{display:flex;flex-direction:column;align-items:center;gap:12px;max-width:820px;margin:0 auto;touch-action:manipulation}
  .fd-tray{position:sticky;top:0;z-index:15;width:100%;background:linear-gradient(160deg,#029bab,#017785 50%,#01606b);border-radius:22px;padding:14px 12px 12px;box-shadow:0 6px 0 var(--brand-dd),var(--sh);display:flex;flex-direction:column;align-items:center;gap:10px}
  .fd-who{color:#fff;font-weight:800;font-size:14px;display:flex;gap:16px;align-items:center;flex-wrap:wrap;justify-content:center}.fd-who b{font-family:Gilda,serif;font-weight:400;font-size:19px}
  .fd-who .on{background:rgba(255,255,255,.18);border-radius:999px;padding:3px 10px}
  .fd-dice{display:flex;gap:clamp(8px,2.4vw,16px);justify-content:center}
  .fd-d{width:var(--fdd,clamp(54px,15vw,84px));aspect-ratio:1;border:0;border-radius:18px;background:#fff;padding:0;display:grid;place-items:center;box-shadow:0 4px 0 #b9d3d6;cursor:pointer;position:relative;transition:transform .15s;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
  .fd-d svg{width:84%;height:84%;fill:#0d1517;pointer-events:none}.fd-d.blank svg{opacity:0}
  .fd-d.held{transform:translateY(-6px);box-shadow:0 0 0 4px #f2b84b,0 8px 0 #b9d3d6}.fd-d.held::after{content:"KEEP";position:absolute;bottom:-22px;left:0;right:0;text-align:center;color:#ffe1a3;font:800 11px Manrope,sans-serif;letter-spacing:.08em}
  .fd-d.spin{animation:fdR .38s ease}@keyframes fdR{0%{transform:rotate(0) scale(.85)}60%{transform:rotate(200deg) scale(1.05)}100%{transform:rotate(360deg)}}
  .fd-d:disabled{cursor:default}
  .fd-roll{margin-top:10px;min-width:220px;height:var(--fdb,52px);border:0;border-radius:16px;background:#fff;color:var(--brand-d);font:800 18px Manrope,system-ui,sans-serif;box-shadow:0 4px 0 #b9d3d6;cursor:pointer;touch-action:manipulation}
  .fd-roll:disabled{opacity:.55;cursor:default}
  .fd-sheet{width:100%;display:grid;grid-template-columns:1fr;gap:12px}
  @media (min-width:700px){.fd-sheet{grid-template-columns:1fr 1fr}}
  .fd-sec{border:1.5px solid var(--line);border-radius:18px;overflow:hidden;background:#fff}
  .fd-h,.fd-row,.fd-sum{display:grid;grid-template-columns:1fr ${'repeat(' + n + ',minmax(40px,64px))'};align-items:center}
  .fd-h{background:var(--t50);font:800 12px Manrope,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--brand-d);padding:8px 12px}
  .fd-h span:not(:first-child){text-align:center}
  .fd-row{width:100%;min-height:var(--fdr,48px);border:0;border-top:1px solid var(--line);background:#fff;padding:4px 12px;text-align:left;font:inherit;color:var(--ink);cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
  .fd-row:disabled{cursor:default}.fd-row .n{font-weight:800;font-size:15px;line-height:1.15}.fd-row .n small{display:block;font-weight:600;font-size:11.5px;color:var(--muted)}
  .fd-row .c{text-align:center;font-weight:800;font-size:17px;pointer-events:none}
  .fd-row .c.pv{color:var(--brand);background:var(--t50);border-radius:10px;padding:5px 0;border:2px dashed var(--t300)}.fd-row .c.pv.z{color:#a8b3b5}
  .fd-row.can:hover{background:var(--t50)}.fd-row .c.last{animation:fdP .6s ease}@keyframes fdP{from{background:#f2b84b;border-radius:10px}}
  .fd-sum{padding:8px 12px;border-top:1px solid var(--line);font-weight:700;font-size:13.5px;color:var(--ink2)}.fd-sum span:not(:first-child){text-align:center;font-weight:800}
  .fd-sum.tot{background:var(--brand);color:#fff;font-size:15px}
  .fd.cpt .fd-sheet{grid-template-columns:1fr 1fr;gap:6px}.fd.cpt .fd-sec{border-radius:12px}.fd.cpt .fd-row .n{font-size:12.5px}.fd.cpt .fd-row .n small{display:none}.fd.cpt .fd-row,.fd.cpt .fd-h,.fd.cpt .fd-sum{padding-left:7px;padding-right:5px}
  .fd.cpt .fd-h,.fd.cpt .fd-row,.fd.cpt .fd-sum{grid-template-columns:minmax(0,1fr) repeat(${n},minmax(26px,36px))}.fd.cpt .fd-h{font-size:9.5px;letter-spacing:.03em}.fd.cpt .fd-sum{font-size:11px;line-height:1.15}.fd.cpt .fd-row .c{font-size:15px}.fd.cpt .fd-tray{padding:10px 8px 8px;gap:7px}.fd.cpt .fd-roll{margin-top:4px}
  `;
const PIPS = { 1: [[50, 50]], 2: [[28, 28], [72, 72]], 3: [[28, 28], [50, 50], [72, 72]], 4: [[28, 28], [72, 28], [28, 72], [72, 72]], 5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]], 6: [[28, 26], [72, 26], [28, 50], [72, 50], [28, 74], [72, 74]] };
const die = x => `<svg viewBox="0 0 100 100" aria-hidden="true">${(PIPS[x] || []).map(([a, b]) => `<circle cx="${a}" cy="${b}" r="9.5"/>`).join('')}</svg>`;
function game(stage, ctx, client, E) {
  const { CATS, score, totals, BONUS, BONUS_AT } = E;
  let room = null, v = null, me = 0, busy = false, dead = false, built = 0, lastRoll = -1, lastScore = null, fitOff = () => { };
  const $ = s => stage.querySelector(s);
  function build(n) {
    built = n;
    stage.innerHTML = `<style>${FD_CSS(n)}${END_CSS}
    .fd-who .nm{max-width:9ch;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:inline-block;vertical-align:bottom}.fd-who .off{display:inline-block;width:7px;height:7px;border-radius:50%;background:#ffb3b3;margin-left:4px}
    .fd.cpt2 .fd-h{padding-top:4px;padding-bottom:4px}.fd.cpt2 .fd-sum{padding-top:3px;padding-bottom:3px}.fd.cpt2 .fd-row{padding-top:1px;padding-bottom:1px}.fd.cpt2 .fd-row .c{font-size:14px}.fd.cpt2 .fd-row .c.pv{padding:2px 0}.fd.cpt2 .fd-tray{padding:8px 6px 6px;gap:5px}.fd.cpt2 .fd-d.held::after{bottom:-15px;font-size:9px}.fd.cpt2 .fd-dice{margin-bottom:6px}.fd.cpt2 .fd-who{font-size:12.5px;gap:8px}.fd.cpt2 .fd-who b{font-size:16px}.fd.cpt2 .fd-sheet{gap:5px}
    .fd-h .hn{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:center}.fd-tray{position:relative}
    </style><div id="cfE"></div><div class="fd"><div class="fd-tray"><div class="fd-who" id="fdWho"></div><div class="fd-dice" id="fdD"></div><button class="fd-roll" id="fdR">Roll</button></div><div class="fd-sheet" id="fdS"></div></div>
    <div class="cf-foot"><span id="cfC"></span><button class="btn sm line" id="cfL">Leave game</button></div>`;
    SH = shell(stage, client, () => room, $);
    $('#fdD').innerHTML = [0, 1, 2, 3, 4].map(i => `<button class="fd-d blank" data-i="${i}" aria-label="Die ${i + 1}">${die(1)}</button>`).join('');
    const cols = Array.from({ length: n }, (_, p) => `<span class="hn" data-hn="${p}"></span>`).join('');
    const rowHtml = c => `<button class="fd-row" data-c="${c.id}"><span class="n">${c.name}<small>${c.hint}</small></span>${Array.from({ length: n }, (_, p) => `<span class="c" data-p="${p}"></span>`).join('')}</button>`;
    $('#fdS').innerHTML = `<div class="fd-sec"><div class="fd-h"><span>Upper sheet</span>${cols}</div>${CATS.filter(c => c.up).map(rowHtml).join('')}
      <div class="fd-sum" id="fdUp"><span>Subtotal · bonus +${BONUS} at ${BONUS_AT}</span>${Array.from({ length: n }, () => '<span></span>').join('')}</div></div>
      <div class="fd-sec"><div class="fd-h"><span>Lower sheet</span>${cols}</div>${CATS.filter(c => !c.up).map(rowHtml).join('')}
      <div class="fd-sum tot" id="fdT"><span>Total</span>${Array.from({ length: n }, () => '<span></span>').join('')}</div></div>`;
    $('#fdR').addEventListener('click', () => { if (myTurn() && v.rolls < 3) send({ type: 'roll' }); });
    $('#fdD').addEventListener('click', e => { const b = e.target.closest('.fd-d'); if (!b || b.disabled || !myTurn()) return; const i = +b.dataset.i; v.held[i] = !v.held[i]; paint(); send({ type: 'hold', i }, true); });
    $('#fdS').addEventListener('click', e => { const r = e.target.closest('.fd-row'); if (!r || r.disabled || !myTurn() || !v.rolls) return; send({ type: 'score', cat: r.dataset.c }); });
    const fd = $('.fd');
    const run = () => { const d0 = $('.fd-d'); ['--fdd', '--fdb', '--fdr'].forEach(k => fd.style.removeProperty(k)); fd.classList.remove('cpt');
      const nat = d0 ? d0.getBoundingClientRect().width : 84, mn = Math.min(nat, 46), ap = t => { fd.style.setProperty('--fdd', (mn + t * (nat - mn)).toFixed(1) + 'px'); fd.style.setProperty('--fdb', (40 + t * 12).toFixed(1) + 'px'); fd.style.setProperty('--fdr', (30 + t * 18).toFixed(1) + 'px'); };
      fd.classList.remove('cpt2'); if (__f3Fit(stage, ap) === 0) { ['--fdd', '--fdb', '--fdr'].forEach(k => fd.style.removeProperty(k)); fd.classList.add('cpt'); if (__f3Fit(stage, ap) === 0) { fd.classList.add('cpt2'); __f3Fit(stage, t => { fd.style.setProperty('--fdd', (40 + t * 6).toFixed(1) + 'px'); fd.style.setProperty('--fdb', (36 + t * 4).toFixed(1) + 'px'); fd.style.setProperty('--fdr', (22 + t * 8).toFixed(1) + 'px'); }); } } };
    fitOff(); fitOff = __f3Attach(stage, run);
  }
  let SH = null;
  const nm = p => p === me ? 'You' : nameOf(room, p), plain = p => nameOf(room, p);
  const myTurn = () => room && room.status === 'playing' && v && v.turn === me && !busy;
  function paint(spin) {
    if (!v) return; const over = room.status === 'over';
    const DD = $('#fdD'), RB = $('#fdR'), SS = $('#fdS'), mine = v.turn === me && !over;
    DD.querySelectorAll('.fd-d').forEach((b, i) => { b.innerHTML = die(v.dice[i] || 1); b.classList.toggle('blank', !v.dice[i]); b.classList.toggle('held', !!v.held[i] && v.rolls > 0); b.disabled = !mine || !v.rolls || v.rolls >= 3; });
    if (spin) spin.forEach(i => { const b = DD.children[i]; b.classList.remove('spin'); void b.offsetWidth; b.classList.add('spin'); });
    RB.disabled = !mine || v.rolls >= 3 || busy; RB.textContent = !mine ? (over ? 'Game over' : `${plain(v.turn)}’s turn`) : v.rolls === 0 ? 'Roll the dice' : v.rolls >= 3 ? 'Pick a row to score' : `Roll again (${3 - v.rolls} left)`;
    SS.querySelectorAll('[data-hn]').forEach(el => { const p = +el.dataset.hn; el.textContent = nm(p); el.title = plain(p); });
    SS.querySelectorAll('.fd-row').forEach(r => { const c = r.dataset.c; let can = false;
      r.querySelectorAll('.c').forEach(el => { const p = +el.dataset.p, x = v.sheets[p][c];
        if (x != null) { el.textContent = x; el.className = 'c' + (lastScore && lastScore.cat === c && lastScore.p === p ? ' last' : ''); }
        else if (p === v.turn && v.rolls > 0 && !over) { const s = score(c, v.dice); el.textContent = s; el.className = 'c pv' + (s ? '' : ' z'); if (mine) can = true; }
        else { el.textContent = ''; el.className = 'c'; } });
      r.disabled = !can; r.classList.toggle('can', can); });
    const up = SS.querySelector('#fdUp'), tt = SS.querySelector('#fdT');
    v.sheets.forEach((sh, p) => { const t = totals(sh); up.children[p + 1].textContent = t.up + (t.bonus ? ' +' + t.bonus : ''); tt.children[p + 1].textContent = t.total; });
    $('#fdWho').innerHTML = `<span>Round <b>${v.round}</b> of ${v.rounds}</span>` + v.sheets.map((sh, p) => { const pl = room.players.find(x => x.seat === p) || {};
      return `<span class="${p === v.turn && !over ? 'on' : ''}"><span class="nm">${esc(nm(p))}</span>${pl.online === false && !pl.left && !pl.you ? '<span class="off"></span>' : ''} <b>${totals(sh).total}</b></span>`; }).join('');
    SH.foot(); say();
  }
  function say() { if (room.status === 'over') return; const L = v.last && lastScore === v.last ? `${nm(v.last.p)} scored ${v.last.pts} in ${CATS.find(c => c.id === v.last.cat).name}. ` : '';
    if (v.turn !== me) { ctx.status(`${L}${plain(v.turn)} is rolling…`); return; }
    if (!v.rolls) ctx.status(`${L}Your turn (round ${v.round} of ${v.rounds}): tap Roll the dice.`);
    else if (v.rolls < 3) ctx.status('Tap dice to keep them, then roll again, or tap a row to score now.');
    else ctx.status('No rolls left: tap a row to score these dice.'); }
  async function send(a, quiet) { if (busy && !quiet) return; if (!quiet) busy = true; const r = await client.act(a); if (!quiet) busy = false; if (!r.ok && r.msg) ctx.status(r.msg); else paint(); return r; }
  function update(r) {
    room = r; if (!r.view) return; const prev = v; v = r.view; me = v.me; if (built !== v.n) build(v.n);
    let spin = null; if (prev && v.rollN !== prev.rollN && v.rolls > 0) { spin = v.dice.map((x, i) => i).filter(i => !(prev.held[i] && prev.dice[i] && v.rolls > 1)); }
    lastScore = v.last && (!prev || !prev.last || prev.last.n !== v.last.n || prev.last.p !== v.last.p || prev.last.cat !== v.last.cat) ? v.last : lastScore;
    if (r.status === 'over') { paint(); const t = v.sheets.map(s => totals(s).total), res = r.result || {}, ws = res.winners || [];
      SH.end(ws.length > 1 ? 'A tie!' : ws[0] === me ? 'You win!' : `${plain(ws[0])} wins!`, t.map((x, p) => `${nm(p)} ${x}`).join(' · '), ctx); return; }
    SH.playing(); paint(spin);
  }
  return { update, destroy() { dead = true; fitOff(); }, room: () => room, view: () => v, idle: () => !busy };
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

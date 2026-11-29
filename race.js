// "Race a friend" on 2-4 phones (twodev2-20261109, Tab for Ushey). Generic for the 1-player games: every phone gets the same seed, so the
// same puzzle / deal / board, and plays the normal game on its own screen; the server (rooms-race.mjs) times everyone from one start.
// app.js mounts this for a variant with race: { bases, rule }. The real game module is mounted inside with a seeded Math.random and a
// private localStorage (so a race never resumes or overwrites your own saved solo game), and its win/lose are caught here.
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const mm = ms => { ms = Math.max(0, ms | 0); const s = Math.floor(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const KEEP = k => /^rp:(room|roomname|howto)/.test(String(k));
let SANDBOX = 0; const ORIG = { random: Math.random, get: Storage.prototype.getItem, set: Storage.prototype.setItem, rem: Storage.prototype.removeItem };
function sandbox(seed) {
  const mem = new Map(); SANDBOX++; const my = SANDBOX;
  Math.random = mulberry(seed);
  Storage.prototype.getItem = function (k) { return this === window.localStorage && !KEEP(k) ? (mem.has(k) ? mem.get(k) : null) : ORIG.get.call(this, k); };
  Storage.prototype.setItem = function (k, v) { if (this === window.localStorage && !KEEP(k)) mem.set(k, String(v)); else ORIG.set.call(this, k, v); };
  Storage.prototype.removeItem = function (k) { if (this === window.localStorage && !KEEP(k)) mem.delete(k); else ORIG.rem.call(this, k); };
  return () => { if (SANDBOX !== my) return; Math.random = ORIG.random; Storage.prototype.getItem = ORIG.get; Storage.prototype.setItem = ORIG.set; Storage.prototype.removeItem = ORIG.rem; };
}
const CSS = `#rcGame #jzNew,#rcGame #jzPick,#rcGame .jz-set{display:none!important} /* twodev2-jzlock: the race keeps one photo and size */
.rc{max-width:1180px;margin:0 auto}
.rc-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:0 0 10px}
.rc-p{display:flex;align-items:center;gap:8px;background:var(--t50,#eef7f8);border-radius:12px;padding:6px 11px;font-weight:800;font-size:14px;color:var(--ink2,#1d2b2e);border:2px solid transparent;min-width:0}
.rc-p.me{border-color:var(--brand,#017785);background:#fff;box-shadow:0 4px 12px rgba(1,119,133,.16)}
.rc-p .t{font-variant-numeric:tabular-nums;color:var(--brand,#017785)}.rc-p small{font-weight:700;color:var(--muted,#6b7a7d);max-width:150px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rc-p.won .t{color:#0a8f4d}.rc-p.out{opacity:.6}
.rc-bar .rc-x{margin-left:auto;display:flex;gap:6px}.rc-bar .rc-x button{font:inherit;font-weight:800;font-size:13px;border-radius:10px;border:1.5px solid #cfdfe1;background:#fff;color:var(--ink2,#1d2b2e);padding:7px 11px;cursor:pointer}
.rc-bar .rc-x button.arm{background:#b3261e;border-color:#b3261e;color:#fff}
.rc-g{position:relative}
.rc-cd{position:absolute;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.82);border-radius:18px;min-height:260px}
.rc-cd b{font-size:96px;font-weight:900;color:var(--brand,#017785);line-height:1}.rc-cd p{margin:6px 0 0;text-align:center;font-weight:700;color:var(--muted,#6b7a7d)}
.rc-hold{position:absolute;inset:0;z-index:30;display:flex;align-items:flex-start;justify-content:center;background:rgba(255,255,255,.7);padding-top:40px;border-radius:18px}
.rc-card{background:#fff;border-radius:22px;box-shadow:0 1px 2px rgba(1,60,68,.06),0 10px 30px rgba(1,60,68,.12);padding:22px 22px 18px;max-width:520px;width:calc(100% - 24px);text-align:center}
.rc-card h2{margin:0 0 6px;font-size:24px}.rc-card p{margin:0 0 10px;color:var(--ink2,#1d2b2e)}
.rc-st{list-style:none;margin:10px 0 14px;padding:0;text-align:left}.rc-st li{display:flex;gap:10px;align-items:center;padding:9px 12px;border-radius:12px;background:var(--t50,#eef7f8);margin:0 0 6px;font-weight:700}
.rc-st li.w{background:#e6f6ee}.rc-st li .n{flex:1;min-width:0}.rc-st li .n small{display:block;font-weight:600;color:var(--muted,#6b7a7d);font-size:12.5px;white-space:normal}.rc-st li .r{font-variant-numeric:tabular-nums;font-weight:800;color:var(--brand,#017785);white-space:nowrap}
.rc-acts{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.rc-lv{margin:2px 0 12px}.rc-lv p{margin:0 0 6px;font-weight:800;font-size:13px;color:var(--muted,#6b7a7d)}
@media (max-width:520px){.rc-bar{padding-right:48px}.rc-p{padding:5px 9px;font-size:13px}.rc-p small{max-width:96px}.rc-cd b{font-size:72px}}`;
export function mountRace(stage, ctx, mod, V) {
  const g = ctx.game, rv = ctx.variant, cfg = rv.race || {}, rule = ['score', 'low', 'finish'].includes(cfg.rule) ? cfg.rule : 'time';
  const bases = (cfg.bases || []).map(id => g.variants.find(x => x.id === id)).filter(Boolean); if (!bases.length) bases.push(g.variants.find(x => !x.race));
  const LK = 'rp:roomrace:' + g.id; let pick = bases[0].id; try { const s = ORIG.get.call(localStorage, LK); if (bases.some(b => b.id === s)) pick = s; } catch (e) { }
  stage.innerHTML = `<style>${CSS}</style><div class="rc"><div id="rcLobby"></div><div id="rcRun" style="display:none"><div class="rc-bar" id="rcBar"></div><div class="rc-g"><div id="rcGame"></div><div id="rcOv"></div></div></div></div>`;
  const LB = stage.querySelector('#rcLobby'), RUN = stage.querySelector('#rcRun'), BAR = stage.querySelector('#rcBar'), GM = stage.querySelector('#rcGame'), OV = stage.querySelector('#rcOv');
  let client = null, L = null, dead = false, room = null, view = null, off = 0, inner = null, innerSeed = 0, unbox = null, done = false, tick = null, cdT = null, leaveArm = 0, quitArm = 0, lastSent = '', sendT = null, statusText = '', overShown = false;
  const how = rule === 'finish' ? 'Everyone drives the same track on their own phone or iPad. First across the finish line wins.' : rule === 'time' ? 'Everyone gets the same game on their own phone or iPad. First to finish wins.' : rule === 'low' ? 'Everyone plays the same course on their own phone or iPad. Fewest strokes wins.' : 'Everyone plays the same game on their own phone or iPad. Highest score wins.';
  function decorate() {
    const h = LB.querySelector('.rm-card h2'), sub = LB.querySelector('.rm-card .sub');
    if (LB.querySelector('#rmHost')) { if (h) h.textContent = 'Race a friend'; if (sub) sub.textContent = how + ' Just for fun, no points.';
      const box = LB.querySelector('#rmHost').parentElement;
      if (bases.length > 1 && !LB.querySelector('#rcLv')) { const d = document.createElement('div'); d.className = 'rc-lv'; d.id = 'rcLv';
        d.innerHTML = `<p>Pick the game</p><div class="rm-seg" role="group" aria-label="Level">${bases.map(b => `<button data-lv="${esc(b.id)}" class="${b.id === pick ? 'on' : ''}">${esc(b.name)}</button>`).join('')}</div>`;
        box.insertBefore(d, LB.querySelector('#rmHost')); d.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { pick = b.dataset.lv; try { ORIG.set.call(localStorage, LK, pick); } catch (e) { } d.querySelectorAll('[data-lv]').forEach(x => x.classList.toggle('on', x === b)); }); }
    } else if (h && /Play with a friend/.test(h.textContent)) h.textContent = 'Race a friend';
  }
  import('/play-preview/rooms.js' + (V ? '?v=' + V : '')).then(RM => {
    if (dead) return; client = RM.roomClient('race:' + g.id);
    L = RM.lobby(LB, client, { game: g.id, gameName: g.name, sizes: [2, 3, 4], variant: rv.id, status: ctx.status, roomOpts: () => ({ base: pick }) });
    client.on(r => {
      if (dead) return;
      const inGame = r && r.ok && (r.role === 'host' || r.role === 'player') && (r.status === 'playing' || r.status === 'over') && r.view;
      if (inGame) { L.hide(); RUN.style.display = ''; update(r); }
      else { stopInner(); RUN.style.display = 'none'; room = null; view = null; L.show(); L.draw(r); decorate(); }
    });
    client.resume().then(() => decorate());
    decorate();
  }).catch(e => { console.error(e); LB.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; });
  const sNow = () => Date.now() + off;
  const nm = i => { const p = room && room.players.find(x => x.seat === i); return p ? p.name : 'Player ' + (i + 1); };
  function stopInner() { if (inner && inner.destroy) try { inner.destroy(); } catch (e) { } inner = null; if (unbox) { unbox(); unbox = null; } GM.innerHTML = ''; clearTimeout(cdT); clearInterval(tick); tick = null; }
  function update(r) {
    room = r; view = r.view; off = view.now - Date.now();
    if (view.seed !== innerSeed) { stopInner(); innerSeed = view.seed; done = view.p[view.me].st !== 'play'; overShown = false; OV.innerHTML = ''; lastSent = ''; if (!done && r.status === 'playing') countdown(); }
    if (!tick) tick = setInterval(drawBar, 250);
    if (r.status === 'over') { if (inner || unbox) { if (unbox) { unbox(); unbox = null; } } showOver(); }
    else if (done) showWait();
    drawBar();
    ctx.status(r.status === 'over' ? 'Race over' : done ? 'Finished · waiting for the others' : `Race · ${baseOf().name}`);
  }
  const baseOf = () => g.variants.find(x => x.id === view.base) || bases[0];
  function countdown() {
    const left = view.t0 - sNow();
    if (left > 0) { OV.innerHTML = `<div class="rc-cd"><div><b>${Math.ceil(left / 1000)}</b><p>${esc(baseOf().name)}</p></div></div>`; cdT = setTimeout(countdown, Math.min(250, left)); return; }
    OV.innerHTML = ''; if (!inner) mountInner();
  }
  function mountInner() {
    if (unbox) unbox(); unbox = sandbox(view.seed); GM.innerHTML = ''; done = false;
    const ic = Object.assign({}, ctx, { variant: baseOf(), race: true,
      win: (info = {}) => finish(true, info), lose: t => finish(false, t),
      status: t => { statusText = String(t || ''); ctx.status(statusText); },   /* the game's own status line stays on this phone (it can give away answers) */
      restart: () => { if (done) return; if (inner && inner.destroy) try { inner.destroy(); } catch (e) { } inner = null; mountInner(); } });
    try { inner = mod.mount(GM, ic) || { }; } catch (e) { console.error(e); GM.innerHTML = '<p class="empty">This game didn’t load. Tap Leave and try again.</p>'; }
  }
  function queueStatus() { if (done || !client || sendT) return; sendT = setTimeout(() => { sendT = null; const t = statusText.slice(0, 70); if (!done && t && t !== lastSent) { lastSent = t; client.act({ type: 'status', text: t }); } }, 1500); }
  async function finish(won, info, gaveUp) {
    if (done) return; done = true; if (unbox) { unbox(); unbox = null; }
    const text = typeof info === 'string' ? info : info ? [info.title, info.text].filter(Boolean).join(' · ') : '';
    let score = info && typeof info === 'object' && info.score != null && Number.isFinite(+info.score) ? +info.score : null;
    if (cfg.text) { const src = typeof info === 'string' ? info : info ? (info.text || info.title || '') : ''; const m = String(src).match(/\d[\d,]*/); score = m ? +m[0].replace(/,/g, '') : null; }   /* race.text: the score is the first number in the game's own result line */
    showWait(); const res = await client.act({ type: 'done', won: !!won, score, text, gaveUp: !!gaveUp });
    if (res && !res.ok && res.msg && /Too fast/.test(res.msg)) { done = false; }
  }
  function myP() { return view && view.p[view.me]; }
  function showWait() {
    if (!room || room.status === 'over') return; const p = myP(); if (!p || p.st === 'play') { if (done) OV.innerHTML = `<div class="rc-hold"><div class="rc-card"><h2>Finished!</h2><p>Waiting for the others…</p></div></div>`; return; }
    const others = view.p.map((x, i) => ({ x, i })).filter(o => o.i !== view.me && o.x.st === 'play').map(o => nm(o.i));
    const t = p.st === 'won' ? `You finished in ${mm(p.ms)}!` : p.st === 'gaveup' ? 'You gave up.' : p.st === 'left' ? 'You left.' : `Out after ${mm(p.ms)}.`;
    OV.innerHTML = `<div class="rc-hold"><div class="rc-card"><h2>${esc(t)}</h2>${p.text ? `<p>${esc(p.text)}</p>` : ''}<p>${others.length ? `Waiting for ${esc(others.join(', '))}…` : 'Working out the winner…'}</p></div></div>`;
  }
  function showOver() {
    if (overShown && OV.querySelector('#rcAgain')) { const b = OV.querySelector('#rcAgain'); b.disabled = false; return; } overShown = true;
    const res = room.result || {}, W = res.winners || [], me = view.me, iWon = W.includes(me);
    stopInnerKeep();
    const title = !W.length ? 'Nobody finished — it’s a tie' : W.length > 1 ? 'It’s a tie!' : iWon ? 'You win!' : `${nm(W[0])} wins!`;
    const sub = res.why === 'first' ? `${iWon ? 'You were' : nm(W[0]) + ' was'} first to finish.` : res.why === 'lasted' ? 'Nobody finished, so the one who lasted longest wins.' : res.why === 'left' ? 'Everyone else left the race.' : res.why === 'score' ? (rule === 'low' ? 'Fewest strokes wins.' : 'Highest score wins.') : '';
    const order = view.p.map((x, i) => ({ x, i })).sort((a, b) => (W.includes(b.i) - W.includes(a.i)) || ((a.x.st === 'won' ? 0 : 1) - (b.x.st === 'won' ? 0 : 1)) || (rule === 'low' ? ((a.x.score ?? 1e12) - (b.x.score ?? 1e12)) : ((b.x.score ?? -1e12) - (a.x.score ?? -1e12))) || ((a.x.ms ?? 1e12) - (b.x.ms ?? 1e12)));
    const rt = x => x.st === 'won' || (rule === 'finish' && x.st === 'lost') ? mm(x.ms) : x.st === 'play' ? 'still playing' : x.st === 'lost' ? 'out · ' + mm(x.ms) : x.st === 'gaveup' ? 'gave up' : 'left';
    OV.innerHTML = `<div class="rc-hold"><div class="rc-card" id="rcOver"><h2>${esc(title)}</h2><p>${esc(sub)}</p><ul class="rc-st">${order.map(({ x, i }) => `<li class="${W.includes(i) ? 'w' : ''}"><span class="n">${W.includes(i) ? '🏆 ' : ''}${esc(nm(i))}${i === me ? ' (you)' : ''}${x.text ? `<small>${esc(x.text)}</small>` : ''}</span><span class="r">${x.score != null && (rule === 'score' || rule === 'low') ? esc(x.score.toLocaleString()) + (rule === 'low' ? ' strokes' : ' pts') + ' · ' : ''}${esc(rt(x))}</span></li>`).join('')}</ul>
      <div class="rc-acts"><button class="btn" id="rcAgain">Race again</button><button class="btn line" id="rcLeave2">Leave</button></div><p style="margin:10px 0 0;font-size:13px;color:var(--muted,#6b7a7d)">${esc(baseOf().name)} · just for fun</p></div></div>`;
    OV.querySelector('#rcAgain').onclick = async e => { e.target.disabled = true; const r = await client.rematch(); if (r && r.ok === false && r.msg) { e.target.disabled = false; OV.querySelector('#rcOver p').textContent = r.msg; } };
    OV.querySelector('#rcLeave2').onclick = () => client.leave();
  }
  function stopInnerKeep() { if (unbox) { unbox(); unbox = null; } if (inner && inner.destroy) { try { inner.destroy(); } catch (e) { } } inner = null; GM.innerHTML = `<div style="min-height:${Math.min(520, Math.round(innerHeight * 0.55))}px"></div>`; }
  function drawBar() {
    if (!view || !room) return; const t = sNow() - view.t0;
    if (!BAR.querySelector('#rcChips')) BAR.innerHTML = '<div id="rcChips" style="display:contents"></div><div class="rc-x" id="rcX"></div>';
    const chips = view.p.map((x, i) => { const me = i === view.me, cls = (me ? 'me ' : '') + (x.st === 'won' ? 'won' : x.st === 'play' ? '' : 'out');
      const tt = x.st === 'play' ? (t < 0 ? '0:00' : mm(t)) : x.st === 'won' ? '✓ ' + mm(x.ms) : x.st === 'lost' ? 'out' : x.st === 'gaveup' ? 'gave up' : 'left';
      const small = !me && x.st === 'play' && x.status ? `<small>${esc(x.status)}</small>` : '';
      return `<div class="rc-p ${cls}"><span>${esc(nm(i))}${me ? ' (you)' : ''}</span><span class="t">${esc(tt)}</span>${small}</div>`; }).join('');
    const C = BAR.querySelector('#rcChips'); if (C._h !== chips) { C._h = chips; C.innerHTML = chips; }
    const playing = room.status === 'playing' && myP() && myP().st === 'play' && t >= 0, qa = quitArm > Date.now(), la = leaveArm > Date.now();
    const X = BAR.querySelector('#rcX'), key = [playing, qa, la, room.status].join();
    if (X._k === key) return; X._k = key;
    X.innerHTML = `${playing ? `<button id="rcQuit" class="${qa ? 'arm' : ''}">${qa ? 'Tap again to give up' : 'Give up'}</button>` : ''}<button id="rcLeave" class="${la ? 'arm' : ''}">${la ? 'Tap again to leave' : 'Leave'}</button>`;
    const q = X.querySelector('#rcQuit'); if (q) q.onclick = () => { if (quitArm > Date.now()) { quitArm = 0; finish(false, 'Gave up', true); } else { quitArm = Date.now() + 3000; drawBar(); } };
    X.querySelector('#rcLeave').onclick = () => { if (room.status === 'over' || leaveArm > Date.now()) { leaveArm = 0; client.leave(); } else { leaveArm = Date.now() + 3000; drawBar(); } };
  }
  stage._race = { client: () => client, view: () => view, room: () => room, finish: (won, info) => finish(won, info), inner: () => inner };
  return { destroy() { dead = true; stopInner(); clearTimeout(sendT); client && client.stop(); } };
}

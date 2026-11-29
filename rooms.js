// Relaxtay Play rooms, the browser side (rummy2p-20261108, Tab for Ushey). Reusable for any 2-4 player game:
//   const c = roomClient('tilerummy'); c.on(room => ...); const L = lobby(el, c, { game, name, variant }); c.resume();
// roomClient long-polls /api/room/state (see rooms.mjs) and keeps the room code on this device, so a refresh or an
// iPad waking from sleep rejoins the same game. lobby() draws Host / Join, the code + QR, the Accept / Decline prompt
// and the waiting screens; the game draws itself once room.status is 'playing' or 'over'.
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
export function deviceName() {
  const ua = navigator.userAgent || '';
  if (/iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return 'iPad';
  if (/iPhone/.test(ua)) return 'iPhone'; if (/Android/.test(ua)) return /Mobile/.test(ua) ? 'phone' : 'tablet';
  return navigator.maxTouchPoints > 1 ? (Math.min(screen.width, screen.height) < 600 ? 'phone' : 'tablet') : 'computer';
}
export const whoText = (p) => p.device ? `${p.name}’s ${p.device}` : p.name;
async function post(path, body) {
  try { const r = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), credentials: 'same-origin' }); const j = await r.json().catch(() => ({})); if (!r.ok && !j.msg) j.msg = 'Something went wrong (' + r.status + ').'; return j; }
  catch (e) { return { ok: false, msg: 'No connection. Check the internet and try again.' }; }
}
export function roomClient(game) {
  const KEY = 'rp:room:' + game; let code = null, ver = -1, room = null, stopped = false, ctrl = null, running = false; const subs = new Set();
  const emit = r => { room = r; subs.forEach(f => { try { f(r); } catch (e) { console.error(e); } }); };
  const take = r => { if (r && r.ok && r.code === code && r.ver > ver) { ver = r.ver; emit(r); } };
  const setCode = c => { code = c; ver = -1; try { c ? localStorage.setItem(KEY, c) : localStorage.removeItem(KEY); } catch (e) { } if (c) loop(); };
  async function loop() {
    if (running) { if (ctrl) ctrl.abort(); return; } running = true;
    let fails = 0;
    while (!stopped && code) {
      const c = code; ctrl = new AbortController();
      try {
        const r = await fetch(`/api/room/state?code=${c}&v=${Math.max(0, ver)}`, { signal: ctrl.signal, credentials: 'same-origin', cache: 'no-store' });
        const j = await r.json(); fails = 0; if (c !== code) continue;
        if (j.gone) { const was = room; setCode(null); emit({ ok: false, gone: true, msg: j.msg, was }); break; }
        take(j);
      } catch (e) { if (stopped) break; if (e && e.name === 'AbortError') continue; fails++; await sleep(Math.min(5000, 800 * fails)); }
    }
    running = false; ctrl = null;
  }
  const onVis = () => { if (document.visibilityState === 'visible' && code) { if (ctrl) ctrl.abort(); else loop(); } };
  document.addEventListener('visibilitychange', onVis); window.addEventListener('pageshow', onVis); window.addEventListener('online', onVis);
  const api = {
    get code() { return code; }, get room() { return room; },
    on(f) { subs.add(f); return () => subs.delete(f); },
    async resume() { let c = null; try { c = localStorage.getItem(KEY); } catch (e) { } if (!c) { emit(null); return false; }
      code = c; ver = -1; try { const r = await fetch(`/api/room/state?code=${c}&v=0`, { credentials: 'same-origin', cache: 'no-store' }); const j = await r.json();
        if (j.ok && (j.role === 'host' || j.role === 'player' || j.role === 'pending') && j.status !== 'closed') { take(j); loop(); return true; } } catch (e) { }
      setCode(null); emit(null); return false; },
    async create(size, name, device, opts) { const r = await post('/play-preview/api/room/create', { game, size, name, device, opts });   /* twodev2-opts */ if (r.ok) { setCode(r.code); take(r); } return r; },
    async join(c, name, device) { const r = await post('/play-preview/api/room/join', { game, code: c, name, device }); if (r.ok) { setCode(r.code); take(r); } return r; },
    async answer(pid, accept) { const r = await post('/play-preview/api/room/answer', { code, pid, accept }); take(r); return r; },
    async act(action) { const r = await post('/play-preview/api/room/act', { code, action }); if (r.room) take(r.room); return r; },
    async rematch() { const r = await post('/play-preview/api/room/rematch', { code }); take(r); return r; },
    async cancel() { const c = code; setCode(null); await post('/play-preview/api/room/cancel', { code: c }); emit(null); },
    async leave() { const c = code; setCode(null); await post('/play-preview/api/room/leave', { code: c }); emit(null); },
    forget() { setCode(null); emit(null); },
    stop() { stopped = true; if (ctrl) ctrl.abort(); document.removeEventListener('visibilitychange', onVis); window.removeEventListener('pageshow', onVis); window.removeEventListener('online', onVis); subs.clear(); },
  };
  return api;
}
const CSS = `.rm{max-width:760px;margin:0 auto}.rm-card{background:#fff;border-radius:22px;box-shadow:0 1px 2px rgba(1,60,68,.06),0 10px 30px rgba(1,60,68,.09);padding:22px;border:1px solid var(--line)}
.rm h2{font-size:28px;color:var(--ink);margin:0 0 4px}.rm .sub{color:var(--muted);font-weight:600;margin:0 0 16px;font-size:15px}
.rm-name{display:flex;align-items:center;gap:10px;margin:0 0 16px;flex-wrap:wrap}.rm-name label{font-weight:800;font-size:14px;color:var(--ink2)}
.rm input{font:inherit;font-weight:700;font-size:17px;border:1.5px solid var(--t200);border-radius:14px;padding:11px 14px;min-height:48px;background:var(--soft);color:var(--ink);outline:none;-webkit-appearance:none}
.rm input:focus{border-color:var(--brand);background:#fff}.rm-name input{flex:1;min-width:150px}
.rm-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}.rm-two>*{min-width:0}@media (max-width:560px){.rm-two{grid-template-columns:minmax(0,1fr)}.rm-card{padding:18px}.rm h2{font-size:25px}}
.rm-opt{border-radius:18px;background:linear-gradient(160deg,#eef7f8,#d9eef0);padding:18px;display:flex;flex-direction:column;gap:12px}
.rm-opt h3{font-size:22px;color:var(--brand-dd)}.rm-opt p{margin:0;color:var(--ink2);font-weight:600;font-size:14.5px;line-height:1.4}.rm-opt .btn{width:100%}
.rm-seg{display:flex;gap:6px}.rm-seg button{flex:1;min-width:0;padding:0 4px;white-space:nowrap;border:1.5px solid var(--t200);background:#fff;color:var(--ink2);font:inherit;font-weight:800;font-size:14px;border-radius:11px;min-height:40px}
.rm-seg button.on{background:var(--brand);border-color:var(--brand);color:#fff}
.rm-code{font:800 52px/1 Manrope,sans-serif;letter-spacing:.18em;color:var(--brand-dd);background:var(--t50);border-radius:18px;padding:16px 10px 16px 22px;text-align:center}
.rm-host{display:grid;grid-template-columns:1fr auto;gap:18px;align-items:center}@media (max-width:560px){.rm-host{grid-template-columns:1fr}.rm-qr{justify-self:center}}
.rm-qr{text-align:center;color:var(--muted);font-weight:700;font-size:12.5px}.rm-qr img{width:132px;height:132px;display:block;border-radius:12px;border:1px solid var(--line);margin:0 auto 4px;image-rendering:pixelated}
.rm-list{display:flex;flex-direction:column;gap:8px;margin:16px 0 0}.rm-p{display:flex;align-items:center;gap:10px;font-weight:800;color:var(--ink2);background:var(--soft);border-radius:14px;padding:10px 14px}
.rm-p .dot{width:10px;height:10px;border-radius:50%;background:var(--brand)}.rm-p.wait{color:var(--muted);font-weight:700}.rm-p.wait .dot{background:var(--t200);animation:rmPulse 1.2s infinite}
.rm-ask{display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:#0d1517;color:#fff;border-radius:18px;padding:14px 16px;margin:14px 0 0;box-shadow:0 10px 26px rgba(13,21,23,.25);animation:rmIn .25s ease-out}
.rm-ask b{flex:1;min-width:180px;font-size:17px}.rm-ask .btn{min-width:110px}.rm-ask .btn.line{background:transparent;color:#fff;border-color:rgba(255,255,255,.4)}
.rm-wait{display:flex;flex-direction:column;align-items:center;text-align:center;gap:12px;padding:20px 0}.rm-spin{width:42px;height:42px;border-radius:50%;border:4px solid var(--t100);border-top-color:var(--brand);animation:rmSpin 1s linear infinite}
.rm-join{display:flex;gap:10px;flex-wrap:wrap}.rm-join input{flex:1;min-width:0;width:100%;font-size:28px;letter-spacing:.3em;text-align:center;font-weight:800}
.rm-err{color:var(--win);font-weight:800;font-size:14px;min-height:18px;margin:6px 0 0}.rm-acts{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}
@keyframes rmSpin{to{transform:rotate(360deg)}}@keyframes rmPulse{50%{opacity:.35}}@keyframes rmIn{from{transform:translateY(8px);opacity:0}}`;
export function lobby(el, client, opts) {
  const { gameName = 'this game', sizes = [2], variant = 'friend', game } = opts; let size = sizes[0], mode = 'home', err = '', sent = null, lastRoom = null;
  const NK = 'rp:roomname'; let name = ''; try { name = localStorage.getItem(NK) || ''; } catch (e) { } if (!name) name = opts.name || '';
  const dev = deviceName();
  if (!document.getElementById('rmCss')) { const s = document.createElement('style'); s.id = 'rmCss'; s.textContent = CSS; document.head.appendChild(s); }
  let joinCode = ''; try { const q = new URLSearchParams(location.search); if (q.get('join')) { joinCode = q.get('join').replace(/\D/g, '').slice(0, 4); mode = 'join'; history.replaceState(null, '', location.pathname + location.hash); } } catch (e) { }
  const $ = s => el.querySelector(s);
  const saveName = () => { const i = $('#rmName'); if (i) name = i.value.trim().slice(0, 24); try { localStorage.setItem(NK, name); } catch (e) { } };
  const nameRow = () => `<div class="rm-name"><label for="rmName">Your name</label><input id="rmName" maxlength="24" autocomplete="nickname" placeholder="Type your name" value="${esc(name)}"></div>`;
  const link = c => `${location.origin}/?join=${c}#/g/${game}/${variant}`;
  const qr = c => { try { const q = window.qrcode(0, 'M'); q.addData(link(c)); q.make(); return q.createDataURL(5, 2); } catch (e) { return ''; } };
  function draw(r) {
    lastRoom = r;
    if (r && r.ok && (r.role === 'host') && r.status === 'waiting') {
      const need = r.size - r.players.length, ask = (r.pending || [])[0];
      el.innerHTML = `<div class="rm"><div class="rm-card"><h2>Your game code</h2><p class="sub">On the other iPad or phone, open ${esc(gameName)}, pick Play with a friend, tap Join and type this code.</p>
        <div class="rm-host"><div class="rm-code" id="rmCode" aria-label="Game code ${r.code.split('').join(' ')}">${esc(r.code)}</div>${qr(r.code) ? `<div class="rm-qr"><img alt="QR code to join" src="${qr(r.code)}">or scan to join</div>` : ''}</div>
        ${ask ? `<div class="rm-ask" id="rmAsk"><b>${esc(whoText(ask))} wants to join</b><button class="btn" data-acc="${esc(ask.pid)}">Accept</button><button class="btn line" data-dec="${esc(ask.pid)}">Decline</button></div>` : ''}
        <div class="rm-list">${r.players.map(p => `<div class="rm-p"><span class="dot"></span>${esc(p.name)}${p.you ? ' (you)' : ''}</div>`).join('')}${Array.from({ length: need }, () => `<div class="rm-p wait"><span class="dot"></span>Waiting for a player to join…</div>`).join('')}</div>
        <div class="rm-acts"><button class="btn line" id="rmCancel">Cancel</button></div></div></div>`;
      el.querySelectorAll('[data-acc]').forEach(b => b.onclick = async () => { b.disabled = true; await client.answer(b.dataset.acc, true); });
      el.querySelectorAll('[data-dec]').forEach(b => b.onclick = async () => { b.disabled = true; await client.answer(b.dataset.dec, false); });
      $('#rmCancel').onclick = () => { mode = 'home'; client.leave(); };
      opts.status && opts.status(ask ? `${whoText(ask)} wants to join. Tap Accept to start.` : 'Waiting for your friend to join.');
      return;
    }
    if (r && r.ok && r.status === 'waiting' && (r.role === 'pending' || r.role === 'declined' || r.role === 'player')) {
      const no = r.role === 'declined';
      el.innerHTML = `<div class="rm"><div class="rm-card"><div class="rm-wait">${no ? '' : '<div class="rm-spin"></div>'}<h2>${no ? `${esc(r.hostName)} said no this time` : r.role === 'player' ? 'You’re in!' : `Waiting for ${esc(r.hostName)} to accept…`}</h2>
        <p class="sub">${no ? 'You can ask again, or host your own game.' : r.role === 'player' ? 'The game starts when everyone has joined.' : `Game ${esc(r.code)}. ${esc(r.hostName)} will see your name and tap Accept.`}</p>
        <div class="rm-acts">${no ? '<button class="btn" id="rmAgain">Ask again</button>' : ''}<button class="btn line" id="rmBack">${no ? 'Back' : 'Cancel'}</button></div></div></div></div>`;
      const again = $('#rmAgain'); if (again) again.onclick = () => client.join(r.code, name, dev);
      $('#rmBack').onclick = () => { mode = 'home'; client.cancel(); };
      opts.status && opts.status(no ? `${r.hostName} declined.` : 'Waiting to be accepted.');
      return;
    }
    if (r && r.gone && r.was) { err = r.was.status === 'waiting' && r.was.role !== 'host' ? 'The host closed that game.' : r.was.status === 'playing' ? 'That game ended because nobody played for 30 minutes. Host a new one any time.' : ''; }
    home();
  }
  function home() {
    el.innerHTML = `<div class="rm"><div class="rm-card"><h2>Play with a friend</h2><p class="sub">Each person plays on their own iPad or phone. One hosts, the other joins with the code. Just for fun, no points.</p>${nameRow()}
      <div class="rm-two"><div class="rm-opt"><h3>Host a game</h3><p>Get a code to share. You tap Accept when your friend asks to join.</p>${sizes.length > 1 ? `<div class="rm-seg" role="group" aria-label="Players">${sizes.map(n => `<button data-n="${n}" class="${n === size ? 'on' : ''}">${n} players</button>`).join('')}</div>` : ''}<button class="btn big" id="rmHost">Host</button></div>
      <div class="rm-opt" id="rmJoinBox"><h3>Join a game</h3><p>Type the 4-digit code from your friend’s screen.</p><div class="rm-join"><input id="rmCodeIn" inputmode="numeric" pattern="[0-9]*" maxlength="4" placeholder="0000" aria-label="Game code" value="${esc(joinCode)}"><button class="btn big" id="rmJoin">Join</button></div></div></div>
      <div class="rm-err" id="rmErr">${esc(err)}</div></div></div>`;
    el.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { size = +b.dataset.n; el.querySelectorAll('[data-n]').forEach(x => x.classList.toggle('on', x === b)); });
    const ci = $('#rmCodeIn'); ci.addEventListener('input', () => { ci.value = ci.value.replace(/\D/g, '').slice(0, 4); joinCode = ci.value; }); ci.addEventListener('keydown', e => { if (e.key === 'Enter') $('#rmJoin').click(); });
    $('#rmName').addEventListener('change', saveName);
    $('#rmHost').onclick = async () => { saveName(); if (!name) { $('#rmErr').textContent = 'Type your name first, so your friend knows it’s you.'; $('#rmName').focus(); return; } $('#rmHost').disabled = true; const r = await client.create(size, name, dev, typeof opts.roomOpts === 'function' ? opts.roomOpts(size) : opts.roomOpts);   /* twodev2-opts */ if (!r.ok) { err = r.msg || 'Could not start a game.'; home(); } };
    $('#rmJoin').onclick = async () => { saveName(); const c = ci.value.trim(); if (!name) { $('#rmErr').textContent = 'Type your name first, so the host knows it’s you.'; $('#rmName').focus(); return; } if (!/^\d{4}$/.test(c)) { $('#rmErr').textContent = 'The code has 4 numbers.'; ci.focus(); return; } $('#rmJoin').disabled = true; const r = await client.join(c, name, dev); if (!r.ok) { err = r.msg || 'Could not join.'; home(); } };
    if (mode === 'join' && joinCode) ci.focus();
    err = ''; opts.status && opts.status('Host a game, or join your friend’s game with their code.');
  }
  if (!name) fetch('/play-preview/api/me', { credentials: 'same-origin' }).then(x => x.json()).then(j => { const n = j && j.name ? String(j.name).split(' ')[0] : ''; if (n && !name) { name = n; const i = $('#rmName'); if (i && !i.value) i.value = n; } }).catch(() => { });
  return { draw, show() { el.style.display = ''; }, hide() { el.style.display = 'none'; } };
}

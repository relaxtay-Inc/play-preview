// Relaxtay Play party kit (ngc-20261108, Tab for Ushey): shared pieces for Resort Bingo, Forehead Guess, Categories and
// Would You Rather — CSS, sounds, the players list for one-screen play, and the TV-friendly party lobby (one host screen,
// everyone else joins on their own phone with a 4-digit code or the QR) on top of /rooms.js.
export const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const pick = a => a[Math.floor(Math.random() * a.length)];
export const LOGO = '<img class="pk-logo" src="/play-preview/img/logo.png" alt="Relaxtay">';
export const CSS = `
.pk{--pk-r:22px;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;max-width:1100px;margin:0 auto;font-family:Manrope,system-ui,sans-serif}
.pk input,.pk textarea{user-select:text;-webkit-user-select:text}
.pk-card{background:#fff;border-radius:var(--pk-r);border:1px solid var(--line);box-shadow:0 1px 2px rgba(1,60,68,.06),0 10px 30px rgba(1,60,68,.09);padding:22px}
.pk-start{max-width:640px;margin:0 auto;text-align:center}.pk-start .pk-logo{height:34px;width:auto;display:block;margin:2px auto 14px}
.pk-start h2{font-size:clamp(28px,5vw,40px);color:var(--ink);margin:0 0 6px}.pk-start p.sub{color:var(--muted);font-weight:600;margin:0 auto 18px;max-width:520px;font-size:15.5px;line-height:1.45}
.pk-lbl{display:block;font-weight:800;font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin:16px 0 8px;text-align:left}
.pk-seg{display:flex;gap:8px;flex-wrap:wrap}.pk-seg button{flex:1 1 0;min-width:90px;min-height:52px;border-radius:14px;border:1.5px solid var(--t200);background:#fff;font-weight:800;font-size:15px;color:var(--ink2);padding:8px 10px}
.pk-seg button.on{background:var(--brand);border-color:var(--brand);color:#fff;box-shadow:0 6px 16px rgba(1,119,133,.25)}
.pk-go{margin-top:20px;width:100%;min-height:60px!important;font-size:18px!important;border-radius:16px!important}
.pk-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:center}
.pk-names{display:flex;flex-direction:column;gap:8px}.pk-nm{display:flex;gap:8px;align-items:center}
.pk-nm input,.pk-in{flex:1;min-width:0;font:inherit;font-weight:700;font-size:17px;border:1.5px solid var(--t200);border-radius:14px;padding:11px 14px;min-height:52px;background:var(--soft);color:var(--ink);outline:none;-webkit-appearance:none}
.pk-nm input:focus,.pk-in:focus{border-color:var(--brand);background:#fff}
.pk-x{width:52px;height:52px;border-radius:14px;border:1.5px solid var(--line);background:#fff;font-size:22px;font-weight:700;color:var(--muted);flex:none}
.pk-add{min-height:52px;border-radius:14px;border:1.5px dashed var(--t300);background:var(--t50);color:var(--brand-d);font-weight:800;font-size:15px}
.pk-dot{display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--brand)}
.pk-big{font-family:Gilda,Georgia,serif}
.pk-err{color:var(--win);font-weight:800;min-height:22px;margin-top:10px}
.pk-pill{display:inline-flex;align-items:center;gap:6px;background:var(--t50);color:var(--brand-dd);border-radius:999px;padding:6px 12px;font-weight:800;font-size:13.5px}
.pk-timer{font-variant-numeric:tabular-nums;font-weight:800}
.pk-score{display:flex;flex-direction:column;gap:8px;text-align:left}.pk-score>div{display:flex;align-items:center;gap:12px;background:var(--soft);border-radius:14px;padding:12px 16px;font-weight:800;font-size:17px}
.pk-score>div.top{background:var(--brand);color:#fff}.pk-score b{margin-left:auto;font-size:22px;font-variant-numeric:tabular-nums}
.pk-flash{animation:pkFlash .45s ease}@keyframes pkFlash{0%{transform:scale(.96)}60%{transform:scale(1.03)}100%{transform:scale(1)}}
/* party lobby */
.pl{max-width:980px;margin:0 auto}.pl h2{font-size:clamp(26px,4vw,38px);margin:0 0 4px;color:var(--ink)}.pl .sub{color:var(--muted);font-weight:600;margin:0 0 16px;font-size:15.5px;line-height:1.4}
.pl-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}@media (max-width:620px){.pl-two{grid-template-columns:minmax(0,1fr)}}
.pl-opt{background:var(--soft);border-radius:18px;padding:18px;display:flex;flex-direction:column;gap:10px}.pl-opt h3{font-size:24px;margin:0}.pl-opt p{margin:0;color:var(--muted);font-weight:600;font-size:14.5px;line-height:1.4}
.pl-host{display:grid;grid-template-columns:auto minmax(0,1fr);gap:22px;align-items:center}@media (max-width:620px){.pl-host{grid-template-columns:minmax(0,1fr);justify-items:center;text-align:center}}
.pl-code{font-family:Manrope,sans-serif;font-weight:800;font-size:clamp(64px,12vw,128px);letter-spacing:.12em;color:var(--brand-dd);line-height:1}
.pl-qr{background:#fff;border-radius:18px;padding:10px;border:1px solid var(--line);text-align:center;font-weight:700;font-size:12.5px;color:var(--muted)}.pl-qr img{display:block;width:clamp(150px,22vw,220px);height:auto;image-rendering:pixelated;margin:0 auto 4px}
.pl-site{font-weight:800;color:var(--ink2);font-size:16px;margin-top:6px}
.pl-list{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0 0}.pl-list span{display:inline-flex;align-items:center;gap:8px;background:var(--t50);border-radius:999px;padding:9px 14px;font-weight:800;font-size:15px;color:var(--brand-dd)}
.pl-list span.tv{background:var(--ink);color:#fff}.pl-list span.wait{background:#fff;border:1.5px dashed var(--t300);color:var(--muted)}
.pl-ask{display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:#fff;border:2px solid var(--brand);border-radius:16px;padding:12px 14px;margin:14px 0 0}
.pl-ask b{flex:1;min-width:150px;font-size:16px}
.pl-acts{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}.pl-acts .btn{flex:1;min-width:150px}
.pl-spin{width:46px;height:46px;border-radius:50%;border:5px solid var(--t100);border-top-color:var(--brand);animation:plSpin 1s linear infinite;margin:6px auto 14px}@keyframes plSpin{to{transform:rotate(360deg)}}
`;
export function style(id, css) { if (document.getElementById(id)) return; const s = document.createElement('style'); s.id = id; s.textContent = css; document.head.appendChild(s); }
style('pkCss', CSS);
/* sounds (WebAudio, made in code) */
let AC = null;
export function audio() { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = null; } } if (AC && AC.state === 'suspended') AC.resume().catch(() => { }); return AC; }
let MUTE = false; try { MUTE = localStorage.getItem('rp:party:mute') === '1'; } catch (e) { }
export const muted = () => MUTE; export function setMuted(m) { MUTE = !!m; try { localStorage.setItem('rp:party:mute', m ? '1' : '0'); } catch (e) { } }
export function tone(f = 660, d = 0.12, type = 'sine', vol = 0.18, when = 0) {
  if (MUTE) return; const a = audio(); if (!a) return; const t = a.currentTime + when, o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + d + 0.03);
}
export const sfx = {
  good() { tone(784, .12, 'triangle', .22); tone(1175, .2, 'triangle', .2, .09); },
  pass() { tone(330, .18, 'sine', .16); tone(262, .22, 'sine', .14, .1); },
  tick() { tone(1400, .04, 'square', .05); },
  beep() { tone(880, .12, 'sine', .2); },
  start() { [523, 659, 784].forEach((f, i) => tone(f, .14, 'triangle', .2, i * .1)); },
  end() { [784, 659, 523, 392].forEach((f, i) => tone(f, .2, 'triangle', .2, i * .12)); },
  win() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, .22, 'triangle', .2, i * .09)); },
  pop() { tone(520, .06, 'triangle', .16); tone(900, .07, 'triangle', .12, .04); },
};
/* keep the screen awake while a party game runs (where the browser allows it) */
export function wake() { let lock = null, on = true; const get = async () => { try { if (on && navigator.wakeLock && document.visibilityState === 'visible') lock = await navigator.wakeLock.request('screen'); } catch (e) { } };
  const vis = () => { if (document.visibilityState === 'visible') get(); }; document.addEventListener('visibilitychange', vis); get();
  return { release() { on = false; document.removeEventListener('visibilitychange', vis); try { lock && lock.release(); } catch (e) { } } }; }
/* players on one screen: shared list in localStorage rp:party:names */
const NK = 'rp:party:names';
export const cleanName = s => String(s == null ? '' : s).replace(/[<>&"'`\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, 16).trim();
export function savedNames() { try { const a = JSON.parse(localStorage.getItem(NK) || '[]'); return Array.isArray(a) ? a.map(cleanName).filter(Boolean) : []; } catch (e) { return []; } }
export function saveNames(a) { try { localStorage.setItem(NK, JSON.stringify(a.slice(0, 12))); } catch (e) { } }
export function namesEditor(el, { min = 1, max = 10, start = null } = {}) {
  let names = start || savedNames(); if (!names.length) names = ['Player 1', 'Player 2']; names = names.slice(0, max); while (names.length < min) names.push('Player ' + (names.length + 1));
  const draw = () => {
    el.innerHTML = `<div class="pk-names">${names.map((n, i) => `<div class="pk-nm"><input data-i="${i}" maxlength="16" value="${esc(n)}" aria-label="Player ${i + 1} name" placeholder="Player ${i + 1}">${names.length > min ? `<button class="pk-x" data-del="${i}" aria-label="Remove ${esc(n)}">×</button>` : ''}</div>`).join('')}
      ${names.length < max ? '<button class="pk-add" data-add>+ Add a player</button>' : ''}</div>`;
    el.querySelectorAll('input[data-i]').forEach(inp => { inp.oninput = () => { names[+inp.dataset.i] = inp.value; }; inp.onfocus = () => { if (/^Player \d+$/.test(inp.value)) inp.select(); }; });
    el.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { names.splice(+b.dataset.del, 1); draw(); });
    const ad = el.querySelector('[data-add]'); if (ad) ad.onclick = () => { names.push('Player ' + (names.length + 1)); draw(); const ins = el.querySelectorAll('input[data-i]'); ins[ins.length - 1].focus(); };
  };
  draw();
  return { get names() { const out = names.map((n, i) => cleanName(n) || 'Player ' + (i + 1)); const seen = {}; return out.map(n => { if (/^relaxtay\b/i.test(n)) n = 'Guest'; seen[n] = (seen[n] || 0) + 1; return seen[n] > 1 ? n + ' ' + seen[n] : n; }); },
    save() { saveNames(this.names); } };
}
export function seg(el, opts, value, onChange) {
  el.innerHTML = opts.map(o => `<button type="button" data-v="${esc(o.v)}" class="${String(o.v) === String(value) ? 'on' : ''}">${esc(o.t)}</button>`).join('');
  el.querySelectorAll('button').forEach(b => b.onclick = () => { el.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); onChange(isNaN(+b.dataset.v) ? b.dataset.v : +b.dataset.v); });
}
/* the party lobby: host = the TV / main screen; everyone else joins with the code on their own phone */
export function partyLobby(el, RM, client, o) {
  const { game, gameName, variant, min = 2, max = 12, hostLine = '', joinLine = '' } = o; let err = '', mode = 'home', joinCode = '';
  let name = ''; try { name = localStorage.getItem('rp:roomname') || ''; } catch (e) { }
  try { const q = new URLSearchParams(location.search); if (q.get('join')) { joinCode = q.get('join').replace(/\D/g, '').slice(0, 4); history.replaceState(null, '', location.pathname + location.hash); } } catch (e) { }
  const dev = RM.deviceName(), $ = s => el.querySelector(s);
  const link = c => `${location.origin}/?join=${c}#/g/${game}/${variant}`;
  const qr = c => { try { const q = window.qrcode(0, 'M'); q.addData(link(c)); q.make(); return q.createDataURL(6, 2); } catch (e) { return ''; } };
  const saveName = () => { const i = $('#plName'); if (i) name = i.value.trim().slice(0, 24); try { localStorage.setItem('rp:roomname', name); } catch (e) { } };
  let busy = false;
  function draw(r) {
    if (r && r.ok && r.role === 'host' && r.status === 'waiting') {
      const pend = r.pending || [], phones = r.players.filter(p => !p.host);
      el.innerHTML = `<div class="pl"><div class="pk-card"><div class="pl-host"><div class="pl-qr">${qr(r.code) ? `<img alt="QR code to join" src="${qr(r.code)}">Scan with a phone camera` : ''}</div>
        <div><h2>Join on your phone</h2><p class="sub">Open <b>play.relaxtay.com</b>, pick ${esc(gameName)} › ${esc(o.variantName || 'Play on phones')}, tap Join and type this code. Or scan the QR.</p><div class="pl-code" id="plCode" aria-label="Game code ${r.code.split('').join(' ')}">${esc(r.code)}</div></div></div>
        ${pend.length ? `<div class="pl-ask" id="plAsk"><b>${pend.map(p => esc(RM.whoText(p))).join(', ')} ${pend.length > 1 ? 'want' : 'wants'} to join</b><button class="btn big" id="plAccAll">${pend.length > 1 ? 'Accept all' : 'Accept'}</button><button class="btn line" data-dec="${esc(pend[0].pid)}">${pend.length > 1 ? 'Decline ' + esc(pend[0].name) : 'Decline'}</button></div>` : ''}
        <div class="pl-list"><span class="tv">${esc(o.hostTag || 'This screen')}</span>${phones.map(p => `<span><i class="pk-dot"></i>${esc(p.name)}</span>`).join('')}${phones.length < 1 ? '<span class="wait">Waiting for phones to join…</span>' : ''}</div>
        <div class="pl-acts"><button class="btn line big" id="plCancel">Cancel</button><button class="btn big" id="plStart" ${phones.length + 1 >= min ? '' : 'disabled'}>Start with ${phones.length + 1 >= min ? phones.length + (o.hostPlays ? 1 : 0) : 'everyone'}${phones.length + 1 >= min ? (phones.length + (o.hostPlays ? 1 : 0) === 1 ? ' player' : ' players') : ''}</button></div></div></div>`;
      const aa = $('#plAccAll'); if (aa) aa.onclick = async () => { aa.disabled = true; for (const p of pend) await client.answer(p.pid, true); };
      el.querySelectorAll('[data-dec]').forEach(b => b.onclick = async () => { b.disabled = true; await client.answer(b.dataset.dec, false); });
      $('#plCancel').onclick = () => client.leave();
      $('#plStart').onclick = async () => { const b = $('#plStart'); b.disabled = true; for (const p of pend) await client.answer(p.pid, true); await startNow(r.code); };
      o.status && o.status(pend.length ? 'Someone wants to join. Tap Accept.' : phones.length ? `${phones.length} joined. Tap Start when everyone is in.` : 'Waiting for phones to join.');
      return;
    }
    if (r && r.ok && r.status === 'waiting' && (r.role === 'pending' || r.role === 'declined' || r.role === 'player')) {
      const no = r.role === 'declined';
      el.innerHTML = `<div class="pl"><div class="pk-card" style="text-align:center">${no ? '' : '<div class="pl-spin"></div>'}<h2>${no ? `${esc(r.hostName)} said no this time` : r.role === 'player' ? 'You’re in!' : `Asking to join…`}</h2>
        <p class="sub">${no ? 'You can ask again.' : r.role === 'player' ? 'The game starts when the host taps Start. Keep this screen open.' : `Game ${esc(r.code)}. The host screen will show your name. They tap Accept.`}</p>
        <div class="pl-acts" style="justify-content:center">${no ? '<button class="btn big" id="plAgain">Ask again</button>' : ''}<button class="btn line big" id="plBack">${no ? 'Back' : 'Cancel'}</button></div></div></div>`;
      const ag = $('#plAgain'); if (ag) ag.onclick = () => client.join(r.code, name, dev);
      $('#plBack').onclick = () => client.cancel();
      o.status && o.status(no ? 'The host declined.' : r.role === 'player' ? 'Waiting for the host to start.' : 'Waiting for the host to accept.');
      return;
    }
    if (r && r.gone && r.was) err = r.was.status === 'waiting' && r.was.role !== 'host' ? 'The host closed that game.' : r.was.status === 'playing' ? 'That game ended (nobody played for 30 minutes).' : '';
    home();
  }
  async function startNow(code) {
    try { const rr = await fetch('/play-preview/api/room/start', { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify({ code }) }); const j = await rr.json(); if (j && !j.ok && j.msg) { err = j.msg; } } catch (e) { err = 'No connection. Try again.'; }
  }
  function home() {
    el.innerHTML = `<div class="pl"><div class="pk-card"><h2>${esc(o.title || 'Play on phones')}</h2><p class="sub">${esc(o.intro || 'One screen hosts (the TV or an iPad). Everyone else joins on their own phone with the code. Just for fun, no points.')}</p>
      <div class="pl-two"><div class="pl-opt"><h3>Host on this screen</h3><p>${esc(hostLine || 'Shows a code and a QR. Guests join, you tap Start.')}</p><button class="btn big" id="plHost">Host the game</button></div>
      <div class="pl-opt"><h3>Join on this phone</h3><p>${esc(joinLine || 'Type the 4-digit code from the host screen.')}</p><input class="pk-in" id="plName" maxlength="16" autocomplete="nickname" placeholder="Your name" value="${esc(name)}" aria-label="Your name">
        <div class="pk-row" style="flex-wrap:nowrap"><input class="pk-in" id="plCodeIn" inputmode="numeric" pattern="[0-9]*" maxlength="4" placeholder="Code" aria-label="Game code" value="${esc(joinCode)}" style="letter-spacing:.2em;font-size:22px;text-align:center"><button class="btn big" id="plJoin">Join</button></div></div></div>
      <div class="pk-err" id="plErr">${esc(err)}</div></div></div>`;
    const ci = $('#plCodeIn'); ci.addEventListener('input', () => { ci.value = ci.value.replace(/\D/g, '').slice(0, 4); joinCode = ci.value; }); ci.addEventListener('keydown', e => { if (e.key === 'Enter') $('#plJoin').click(); });
    $('#plHost').onclick = async () => { if (busy) return; busy = true; saveName(); err = ''; const rr = await client.create(max, o.hostName || 'Host screen', dev); busy = false; if (!rr.ok) { err = rr.msg || 'Couldn’t host. Try again.'; home(); } };
    $('#plJoin').onclick = async () => { if (busy) return; saveName(); const c = ci.value.replace(/\D/g, ''); if (c.length !== 4) { $('#plErr').textContent = 'Type the 4-digit code from the host screen.'; return; } if (!name) { $('#plErr').textContent = 'Type your name first.'; $('#plName').focus(); return; } busy = true; err = ''; const rr = await client.join(c, name, dev); busy = false; if (!rr.ok) { err = rr.msg || 'Couldn’t join.'; home(); } };
    o.status && o.status(joinCode ? 'Type your name and tap Join.' : 'Host on the TV, or join on your phone.');
    if (joinCode && !name) setTimeout(() => { const n = $('#plName'); n && n.focus(); }, 50);
  }
  return { draw, show() { el.style.display = ''; }, hide() { el.style.display = 'none'; } };
}
/* glue: lobby until the room is playing, then the game's own room view */
export function partyRoom(stage, ctx, { game, gameName, lobby: lo = {}, view }) {
  const q = (import.meta.url.split('?')[1] || ''), V = new URLSearchParams(q).get('v') || '';
  stage.innerHTML = `<div class="pk"><div id="pkLobby"></div><div id="pkGame" style="display:none"></div></div>`;
  const LB = stage.querySelector('#pkLobby'), GM = stage.querySelector('#pkGame'); let client = null, L = null, G = null, dead = false, RMm = null;
  const ret = { client: () => client, game: () => G };
  import('/play-preview/rooms.js' + (V ? '?v=' + V : '')).then(RM => {
    if (dead) return; RMm = RM; client = RM.roomClient(game);
    L = partyLobby(LB, RM, client, { game, gameName, variant: ctx.variant.id, variantName: ctx.variant.name, status: ctx.status, ...lo });
    client.on(r => {
      if (dead) return;
      const inGame = r && r.ok && (r.role === 'host' || r.role === 'player') && (r.status === 'playing' || r.status === 'over');
      if (inGame) { if (!G) { L.hide(); GM.style.display = ''; G = view(GM, ctx, client, RM); } G.update(r); }
      else { if (G) { G.destroy(); G = null; GM.style.display = 'none'; GM.innerHTML = ''; } L.show(); L.draw(r); }
    });
    client.resume();
  }).catch(e => { console.error(e); LB.innerHTML = '<p class="empty">Couldn’t load. Check the connection and tap New game.</p>'; });
  return { ret, destroy() { dead = true; G && G.destroy(); client && client.stop(); } };
}
export function names(room) { return room.players.reduce((o, p) => (o[p.seat] = p.name, o), {}); }

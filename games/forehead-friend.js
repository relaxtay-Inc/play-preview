// Forehead Guess on 2-4 phones (twodev3-forehead-20261109, Tab for Ushey). Each round one player guesses: their phone goes on their
// forehead (screen out, tilt down = got it, tilt up = pass, like the solo game); every other phone is a clue-giver's remote showing
// the same word, the timer and big Got it / Pass buttons. Roles rotate every round; most words wins. The server (rooms-forehead.mjs)
// owns the deck, the word, the clock and the scores, and pauses the clock while a phone is away. Loaded by forehead.js for the
// variant { friend: true }; E = forehead.js's own CSS and icons, partykit.js for the cards, sounds and wake lock.
const Q = new URL(import.meta.url).search;
const KIT = Promise.all([import('./b3kit.js' + Q), import('./partykit.js' + Q)]);
export function mountFriend(stage, ctx, E) {
  let inner = null, dead = false;
  KIT.then(([K, P]) => { if (dead) return; P.style('fhCss', E.CSS); P.style('ffCss', CSS); inner = K.shell(stage, ctx, { game: 'forehead', gameName: 'Forehead Guess', sizes: [2, 3, 4], make: (el, c, cl) => game(el, c, cl, E, K, P) }); });
  return { destroy() { dead = true; inner && inner.destroy(); } };
}
const CSS = `.ff-remote{min-height:min(64vh,600px)}.ff-remote .fh-word{font-size:clamp(40px,10vw,96px)}
.ff-remote .fh-time{right:auto;left:50%;transform:translateX(-50%)}.ff-remote .fh-sc{left:18px}
.ff-who{position:absolute;top:62px;left:0;right:0;font-weight:800;font-size:15px;opacity:.85}
.fh-play.full .ff-who{top:calc(58px + env(safe-area-inset-top,0px))}
.ff-pause{position:absolute;inset:0;background:rgba(13,21,23,.86);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;font-weight:800;font-size:22px;z-index:3;padding:20px;text-align:center}
.ff-pause small{font-size:15px;opacity:.8}
.ff-sc{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:12px 0 0}.ff-sc span{background:var(--soft);border-radius:12px;padding:8px 12px;font-weight:800;font-size:15px}.ff-sc span.g{background:var(--brand);color:#fff}
.ff-cd .fh-word{font-size:clamp(80px,22vw,180px)}`;
function game(stage, ctx, client, E, K, P) {
  const esc = K.esc, touch = navigator.maxTouchPoints > 0;
  let room = null, v = null, me = 0, off = 0, dead = false, key = '', timer = null, motion = null, tiltOn = false, wk = null, flashN = -1, lastWords = -1, busy = false, pendingN = -1, lastLeft = null, flashUntil = 0;
  const $ = s => stage.querySelector(s);
  const nm = s => s === me ? 'You' : ((room.players.find(x => x.seat === s) || {}).name || 'Player');
  const plainNm = s => (room.players.find(x => x.seat === s) || {}).name || 'Player';
  const sNow = () => Date.now() + off;
  const hb = setInterval(() => { if (dead || !room || room.status !== 'playing') return; fetch('/play-preview/api/room/input', { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify({ code: room.code, input: { h: 1 } }) }).catch(() => { }); }, 1000);
  const sendHb = () => { if (room) fetch('/play-preview/api/room/input', { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify({ code: room.code, input: { h: 1 } }) }).catch(() => { }); };
  const scores = () => `<div class="ff-sc" id="ffSc">${v.order.map(s => `<span class="${s === v.guesser ? 'g' : ''}">${esc(nm(s))} ${v.scores[s]}</span>`).join('')}</div>`;
  const card = (h, body) => `<div class="pk fh-wrap"><div class="pk-card pk-start">${P.LOGO}<h2>${h}</h2>${body}</div></div>${K.footHTML('ff')}`;
  const wire = () => { const l = $('#ffL'); if (l) K.leaveButton(l, client); K.footText($('#ffC'), room); };
  function stopPlay() { clearInterval(timer); timer = null; if (motion) window.removeEventListener('devicemotion', motion); motion = null; wk && wk.release(); wk = null; }
  async function askMotion() { tiltOn = false; if (!touch) return; try { if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') { const r = await DeviceMotionEvent.requestPermission(); tiltOn = r === 'granted'; } else tiltOn = typeof DeviceMotionEvent !== 'undefined'; } catch (e) { tiltOn = false; } }
  function startTilt() {   // the solo game's tilt: screen tipped to the floor = got it, to the ceiling = pass
    if (motion || !tiltOn) return; let sign = null, armed = true;
    motion = e => { const g = e.accelerationIncludingGravity; if (!g || g.z == null) return; const m = Math.hypot(g.x || 0, g.y || 0, g.z) || 9.8, z = g.z / m;
      if (sign === null) sign = /iPhone|iPad|Macintosh/.test(navigator.userAgent) ? -1 : 1;
      if (Math.abs(z) < 0.3) { armed = true; return; } if (!armed || Math.abs(z) < 0.62) return; armed = false; mark(Math.sign(z) !== sign); };
    window.addEventListener('devicemotion', motion);
  }
  async function act(a) { const r = await client.act(a); if (!r.ok && r.msg) ctx.status(r.msg); return r; }
  function mark(ok) { if (!v || v.phase !== 'play' || v.paused || sNow() < v.t0 || pendingN === v.n) return; pendingN = v.n; flash(ok); ok ? P.sfx.good() : P.sfx.pass(); act({ type: 'mark', ok, n: v.n }); }
  function flash(ok) { const pl = $('#fhP'), w = $('#fhW'); if (!pl || !w) return; pl.classList.remove('ok', 'no'); pl.classList.add(ok ? 'ok' : 'no'); w.textContent = ok ? 'Got it!' : 'Pass'; flashN = v.n; flashUntil = performance.now() + 640; setTimeout(() => { if (!dead && v && v.phase === 'play') paintWord(true); }, 650); }
  function paintWord(force) { const pl = $('#fhP'), w = $('#fhW'); if (!pl || !w || !v) return; if (!force && (flashN === v.n || performance.now() < flashUntil)) return;
    if (sNow() < v.t0 && !v.paused) return; pl.classList.remove('ok', 'no', 'cd'); if (w.textContent !== v.word) { w.textContent = v.word || ''; w.classList.remove('pk-flash'); void w.offsetWidth; w.classList.add('pk-flash'); } const s = $('#fhS'); if (s) s.textContent = v.scores[v.guesser]; }
  function clock() {   // countdown 3-2-1, then the turn's seconds, from the server's clock
    if (!v || v.phase !== 'play') return; const pl = $('#fhP'), t = $('#fhT'), w = $('#fhW'); if (!pl) return;
    if (v.paused) { t.textContent = Math.ceil(v.left / 1000); return; }
    const now = sNow();
    if (now < v.t0) { const n = Math.ceil((v.t0 - now) / 1000); pl.classList.add('cd'); w.textContent = n; t.textContent = v.paused ? Math.ceil(v.left / 1000) : Math.ceil((v.end - v.t0) / 1000); if (n !== lastLeft) { lastLeft = n; P.sfx.beep(); } return; }
    if (pl.classList.contains('cd')) { pl.classList.remove('cd'); P.sfx.start(); paintWord(true); }
    const left = Math.max(0, Math.ceil((v.end - now) / 1000)); if (String(left) !== t.textContent) { t.textContent = left; if (left <= 5 && left > 0) P.sfx.tick(); }
  }
  function drawSetup() {
    if (me === 0) {
      stage.innerHTML = card('Forehead Guess', `<p class="sub">Each round one player holds their phone on their forehead and guesses. Everyone else gets the word on their own phone and acts it out or describes it, then taps Got it or Pass. Roles swap every round.</p>
        <span class="pk-lbl">Deck</span><div class="pk-seg" id="ffDeck" style="flex-wrap:wrap"></div><span class="pk-lbl">Time per turn</span><div class="pk-seg" id="ffSecs"></div><span class="pk-lbl">Turns each</span><div class="pk-seg" id="ffRounds"></div><button class="btn big pk-go" id="ffGo">Start</button>`);
      let deck = 'mix', secs = 60, rounds = 2; try { deck = localStorage.getItem('rp:ff:deck') || 'mix'; secs = +localStorage.getItem('rp:forehead:secs') || 60; } catch (e) { } if (![45, 60, 90].includes(secs)) secs = 60; if (!v.decks.some(d => d.k === deck)) deck = 'mix';
      P.seg($('#ffDeck'), v.decks.map(d => ({ v: d.k, t: d.name })), deck, x => { deck = x; try { localStorage.setItem('rp:ff:deck', x); } catch (e) { } });
      P.seg($('#ffSecs'), [{ v: 45, t: '45 s' }, { v: 60, t: '60 s' }, { v: 90, t: '90 s' }], secs, x => { secs = x; });
      P.seg($('#ffRounds'), [{ v: 1, t: '1' }, { v: 2, t: '2' }, { v: 3, t: '3' }], rounds, x => { rounds = x; });
      $('#ffGo').onclick = () => { $('#ffGo').disabled = true; P.audio(); act({ type: 'setup', deck, secs, rounds }); };
      ctx.status('Pick a deck and tap Start.');
    } else { stage.innerHTML = card('Forehead Guess', `<div class="pl-spin"></div><p class="sub">${esc(plainNm(0))} is picking the deck. Get ready to act and describe!</p>${scores()}`); ctx.status(`${plainNm(0)} is picking the deck.`); }
    wire();
  }
  function drawReady() {
    const g = v.guesser, mine = g === me, turnNo = v.r + 1;
    if (mine) {
      stage.innerHTML = card('Your turn to guess', `<p class="sub">Turn ${turnNo} of ${v.total} · ${esc(v.deckName)}. Turn your phone sideways and hold it on your forehead, screen facing your friends. Tap Ready, and it counts down from 3.</p>
        <div class="fh-hint"><div>${E.ICON_DOWN}Tilt down = got it</div><div>${E.ICON_UP}Tilt up = pass</div></div><button class="btn big pk-go" id="ffReady">Ready</button>
        <p class="sub" style="margin-top:12px;font-size:13.5px">${touch ? 'No tilt? Your friends tap Got it or Pass on their phones.' : 'Your friends tap Got it or Pass on their phones.'}</p>${scores()}`);
      $('#ffReady').onclick = async () => { $('#ffReady').disabled = true; P.audio(); await askMotion(); act({ type: 'go' }); };
      ctx.status('Your turn: hold the phone on your forehead and tap Ready.');
    } else {
      stage.innerHTML = card(`${esc(plainNm(g))} is guessing`, `<p class="sub">Turn ${turnNo} of ${v.total} · ${esc(v.deckName)}. When ${esc(plainNm(g))} taps Ready, the word shows here. Act it out or describe it without saying it, then tap Got it! or Pass.</p><div class="pl-spin"></div>${scores()}`);
      ctx.status(`Waiting for ${plainNm(g)} to tap Ready.`);
    }
    wire();
  }
  function drawPlay() {
    const g = v.guesser, mine = g === me;
    if (mine) { wk = wk || P.wake(); stage.innerHTML = `<div class="pk fh-wrap"><div class="fh-play full" id="fhP"><button class="fh-end" id="ffEnd">End turn</button><div class="fh-sc" id="fhS">${v.scores[g]}</div><div class="fh-time pk-timer" id="fhT"></div><div class="fh-small">${esc(v.deckName)}</div><div class="fh-word" id="fhW"></div><img class="fh-logo" src="/play-preview/img/logo.png" alt=""><div class="fh-btns"><button id="ffPass">Pass</button><button id="ffOk">Got it!</button></div><div id="ffPz"></div></div></div>`;
      $('#ffEnd').onclick = () => act({ type: 'end' }); startTilt(); ctx.status('Tilt down for Got it, tilt up to Pass.'); }
    else { stage.innerHTML = `<div class="pk fh-wrap"><div class="fh-play ff-remote" id="fhP"><div class="fh-sc" id="fhS">${v.scores[g]}</div><div class="fh-time pk-timer" id="fhT"></div><div class="ff-who">${esc(plainNm(g))} is guessing · don’t say it!</div><div class="fh-small">${esc(v.deckName)}</div><div class="fh-word" id="fhW"></div><div class="fh-btns"><button id="ffPass">Pass</button><button id="ffOk">Got it!</button></div><div id="ffPz"></div></div>${scores()}</div>${K.footHTML('ff')}`;
      wire(); ctx.status(`Give clues to ${plainNm(g)}. Tap Got it! when they say it.`); }
    $('#ffPass').onclick = () => mark(false); $('#ffOk').onclick = () => mark(true);
    lastLeft = null; timer = setInterval(clock, 100); paintWord(true); clock();
  }
  function paintPause() { const z = $('#ffPz'); if (!z) return; z.innerHTML = v.paused ? `<div class="ff-pause" id="ffPause">Waiting for ${esc(v.away.filter(s => s !== me).map(plainNm).join(' & ') || 'your friend')}…<small>The clock is paused and starts again with 3, 2, 1.</small></div>` : '';
    if (v.paused) ctx.status('Paused: waiting for a phone to come back.'); }
  function drawReview() {
    const h = v.last || { g: v.guesser, words: v.words }, n = h.words.filter(x => x.ok).length, lastTurn = v.r + 1 >= v.total;
    stage.innerHTML = card(`${esc(h.g === me ? 'You' : plainNm(h.g))}: ${n} ${n === 1 ? 'word' : 'words'}`, `<p class="sub">Time’s up! Here’s what came up. Tap a word to change it.</p>
      <div class="fh-res" id="fhRes">${h.words.map((x, i) => `<span class="${x.ok ? 'y' : 'n'}" data-i="${i}">${x.ok ? '✓ ' : ''}${esc(x.w)}</span>`).join('') || '<span>No words this time</span>'}</div>
      <button class="btn big pk-go" id="ffNext">${lastTurn ? 'See who won' : `Next: ${esc(nm(v.order[(v.r + 1) % v.order.length]))} ${v.order[(v.r + 1) % v.order.length] === me ? 'guess' : 'guesses'}`}</button>${scores()}`);
    stage.querySelectorAll('#fhRes [data-i]').forEach(s => s.onclick = () => act({ type: 'fix', i: +s.dataset.i }));
    $('#ffNext').onclick = () => { $('#ffNext').disabled = true; act({ type: 'next' }); };
    ctx.status(`${h.g === me ? 'You' : plainNm(h.g)} got ${n}.`); wire();
  }
  function drawOver() {
    const res = room.result || {}, w = res.winners || [];
    const rows = v.order.map(s => ({ s, n: v.scores[s] })).sort((a, b) => b.n - a.n), top = rows.length ? rows[0].n : 0;
    let title, text;
    if (res.why === 'left') { title = 'Game over'; text = `${K.leaverName(room)} left the game.`; }
    else { title = w.length > 1 ? 'It’s a tie!' : w[0] === me ? 'You win!' : `${plainNm(w[0])} wins!`; text = w.length > 1 ? `${w.map(nm).join(' & ')} with ${top} words each.` : `${w[0] === me ? 'You' : plainNm(w[0])} guessed ${top} ${top === 1 ? 'word' : 'words'}.`; }
    stage.innerHTML = `<div id="ffE"></div><div class="pk fh-wrap"><div class="pk-card pk-start"><div class="pk-score">${rows.map(x => `<div class="${x.n === top ? 'top' : ''}">${esc(nm(x.s))}<b>${x.n}</b></div>`).join('')}</div></div></div>`;
    K.endCard($('#ffE'), room, client, title, text); ctx.status(title + ' Just for fun, no points.'); P.sfx.win(); window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function update(r) {
    room = r; if (!r.view) return; const nv = r.view; if (nv.now) off = nv.now - Date.now(); v = nv; me = v.me;
    const k = [room.status, v.gid, v.phase, v.r, v.phase === 'play' ? 'p' : v.phase === 'review' ? JSON.stringify(v.last && v.last.words.map(x => x.ok)) : '', v.order.join(','), v.phase === 'ready' || v.phase === 'setup' ? v.scores.join(',') : ''].join('|');
    if (k !== key) { const wasPlay = key.includes('|play|'); key = k; if (room.status !== 'playing' || v.phase !== 'play') stopPlay(); if (wasPlay && v.phase === 'review') P.sfx.end();
      if (room.status === 'over') drawOver(); else if (v.phase === 'setup') drawSetup(); else if (v.phase === 'ready') drawReady(); else if (v.phase === 'play') drawPlay(); else if (v.phase === 'review') drawReview(); }
    if (v.phase === 'play' && room.status === 'playing') {
      // a mark from another phone: flash it here too
      if (lastWords >= 0 && v.words.length > lastWords) { const w = v.words[v.words.length - 1]; if (w && w.by !== me) { flashOther(w.ok); } }
      lastWords = v.words.length; paintWord(); paintPause(); clock(); const s = $('#fhS'); if (s) s.textContent = v.scores[v.guesser]; const sc = $('#ffSc'); if (sc) sc.outerHTML = scores(); }
    else lastWords = -1;
    const f = $('#ffC'); if (f) K.footText(f, room);
  }
  function flashOther(ok) { const pl = $('#fhP'), w = $('#fhW'); if (!pl || !w) return; ok ? P.sfx.good() : P.sfx.pass(); pl.classList.remove('ok', 'no'); pl.classList.add(ok ? 'ok' : 'no'); w.textContent = ok ? 'Got it!' : 'Pass'; flashN = v.n; flashUntil = performance.now() + 640; setTimeout(() => { if (!dead && v && v.phase === 'play') paintWord(true); }, 650); }
  sendHb();
  return { update, destroy() { dead = true; stopPlay(); clearInterval(hb); }, room: () => room, view: () => v, idle: () => true, mark, off: () => off };
}

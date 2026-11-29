// Resort Bingo (ngc-20261108, Tab for Ushey): 75-ball bingo. Solo: race Relaxtay's players while this screen calls the
// numbers out loud. Party: the TV / iPad hosts and calls, everyone plays their own card on their own phone (rooms.mjs +
// rooms-party.mjs check every BINGO! claim). Tap a called number on your card to daub it, then tap BINGO! when the pattern is done.
const V = new URLSearchParams(import.meta.url.split('?')[1] || '').get('v') || '';
const KP = import('./partykit.js' + (V ? '?v=' + V : ''));
const LET = 'BINGO', letterOf = n => LET[Math.floor((n - 1) / 15)];
const LINES = (() => { const L = []; for (let r = 0; r < 5; r++) L.push([0, 1, 2, 3, 4].map(c => r * 5 + c)); for (let c = 0; c < 5; c++) L.push([0, 1, 2, 3, 4].map(r => r * 5 + c)); L.push([0, 6, 12, 18, 24], [4, 8, 12, 16, 20]); return L; })();
export const PATTERNS = { line: { name: 'Any line', lines: LINES, tip: 'Five in a row: across, down or corner to corner.' }, corners: { name: 'Four corners', lines: [[0, 4, 20, 24]], tip: 'Daub the four corner numbers.' },
  x: { name: 'Big X', lines: [[0, 6, 12, 18, 24, 4, 8, 16, 20]], tip: 'Both diagonals, corner to corner.' }, frame: { name: 'Picture frame', lines: [[0, 1, 2, 3, 4, 5, 9, 10, 14, 15, 19, 20, 21, 22, 23, 24]], tip: 'Every number around the edge.' },
  full: { name: 'Full card', lines: [Array.from({ length: 25 }, (_, i) => i)], tip: 'Every number on the card.' } };
const shf = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export function makeCard() { const cols = [0, 1, 2, 3, 4].map(c => shf(Array.from({ length: 15 }, (_, i) => c * 15 + i + 1)).slice(0, 5)); const card = []; for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) card.push(cols[c][r]); card[12] = 0; return card; }
export function need(card, called, pattern, marks) { const C = called instanceof Set ? called : new Set(called), P = PATTERNS[pattern] || PATTERNS.line; let best = 99, line = null;
  for (const L of P.lines) { let n = 0; for (const i of L) if (!(card[i] === 0 || (C.has(card[i]) && (!marks || marks.has(i))))) n++; if (n < best) { best = n; line = L; } } return { need: best, line }; }
const CSS = `
.bg{--bgc:var(--brand);display:flex;flex-direction:column;gap:14px}
.bg-top{display:grid;grid-template-columns:auto minmax(0,1fr);gap:16px;align-items:center}
.bg-ball{width:clamp(92px,22vw,150px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 35% 30%,#2aa3b0,var(--brand) 55%,var(--brand-dd));box-shadow:0 10px 26px rgba(1,75,84,.35),inset 0 -6px 14px rgba(0,0,0,.2);display:grid;place-items:center;position:relative}
.bg-ball>div{width:68%;aspect-ratio:1;border-radius:50%;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}
.bg-ball b{font-size:clamp(14px,3.2vw,22px);font-weight:800;color:var(--brand)}.bg-ball span{font-size:clamp(30px,7.4vw,52px);font-weight:800;color:var(--ink);font-variant-numeric:tabular-nums}
.bg-ball.wait span{font-size:clamp(14px,3vw,18px);color:var(--muted)}.bg-ball.pop{animation:bgPop .5s ease}@keyframes bgPop{0%{transform:scale(.7) rotate(-30deg)}70%{transform:scale(1.08)}100%{transform:scale(1)}}
.bg-side{min-width:0;display:flex;flex-direction:column;gap:8px}.bg-side h3{font-size:clamp(20px,3.6vw,28px);margin:0;color:var(--ink)}
.bg-meta{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.bg-recent{display:flex;gap:6px;flex-wrap:wrap}
.bg-recent i{font-style:normal;min-width:44px;height:30px;padding:0 8px;border-radius:999px;background:var(--t50);color:var(--brand-dd);font-weight:800;font-size:13.5px;display:grid;place-items:center}
.bg-cards{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));align-items:start}
.bg-card{background:#fff;border-radius:20px;padding:10px;border:1px solid var(--line);box-shadow:0 8px 24px rgba(1,60,68,.1);max-width:560px;width:100%;margin:0 auto}
.bg-hd,.bg-gr{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.bg-hd b{display:grid;place-items:center;height:clamp(34px,6vw,48px);border-radius:12px;background:var(--ink);color:#fff;font-weight:800;font-size:clamp(18px,4vw,26px)}
.bg-hd b:nth-child(odd){background:var(--brand)}.bg-gr{margin-top:6px}
.bg-c{aspect-ratio:1;border-radius:14px;border:2px solid var(--t100);background:var(--soft);display:grid;place-items:center;font-weight:800;font-size:clamp(20px,5.4vw,34px);color:var(--ink);font-variant-numeric:tabular-nums;position:relative;padding:0;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.bg-c.free{background:#fff;border-color:var(--brand);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}.bg-c.free img{width:80%;height:auto}.bg-c.free small{font-size:clamp(9px,2vw,12px);font-weight:800;letter-spacing:.12em;color:var(--brand)}.bg-c.free.win{background:var(--t50);border-color:var(--ink)}
.bg-c.d::after{content:'';position:absolute;inset:9%;border-radius:50%;background:rgba(1,119,133,.88);box-shadow:inset 0 -3px 6px rgba(0,0,0,.18)}
.bg-c.d span{position:relative;z-index:1;color:#fff}.bg-c.glow{border-color:var(--brand);box-shadow:0 0 0 3px rgba(1,119,133,.25);animation:bgGlow 1.2s ease-in-out infinite}
@keyframes bgGlow{50%{box-shadow:0 0 0 6px rgba(1,119,133,.12)}}.bg-c.patt{border-color:var(--t300)}.bg-c.win{border-color:var(--ink)}.bg-c.win::after{background:var(--ink)}
.bg-c.no{animation:bgNo .3s}@keyframes bgNo{30%{transform:translateX(-4px)}70%{transform:translateX(4px)}}
.bg-cardt{display:flex;align-items:center;justify-content:space-between;font-weight:800;font-size:14px;color:var(--muted);margin:0 2px 8px}
.bg-claim{min-height:68px!important;font-size:24px!important;letter-spacing:.08em;border-radius:18px!important;width:100%;max-width:560px;margin:0 auto;display:flex!important;box-shadow:0 10px 24px rgba(1,119,133,.3)}
@media (max-width:760px){.bg-claim{position:sticky;bottom:calc(72px + env(safe-area-inset-bottom,0px));z-index:6}}
.bg-claim.ready{animation:bgReady 1s ease-in-out infinite}@keyframes bgReady{50%{transform:scale(1.03);box-shadow:0 14px 30px rgba(1,119,133,.45)}}
.bg-opp{display:flex;gap:8px;flex-wrap:wrap}.bg-opp>div{display:flex;align-items:center;gap:8px;background:var(--soft);border-radius:14px;padding:8px 12px;font-weight:800;font-size:14px;color:var(--ink2)}
.bg-opp>div small{font-weight:700;color:var(--muted)}.bg-opp>div.hot{background:var(--ink);color:#fff}.bg-opp>div.hot small{color:#cfe9ec}
.bg-tools{display:flex;gap:8px;flex-wrap:wrap}.bg-tools .btn{min-height:48px}
.bg-board{display:grid;grid-template-columns:auto repeat(15,minmax(0,1fr));gap:3px;background:#fff;border-radius:16px;padding:8px;border:1px solid var(--line)}
.bg-board b{display:grid;place-items:center;font-weight:800;color:#fff;background:var(--brand);border-radius:7px;font-size:clamp(11px,1.8vw,18px);padding:0 6px}.bg-board b:nth-of-type(even){background:var(--ink)}
.bg-board i{font-style:normal;display:grid;place-items:center;aspect-ratio:1;border-radius:7px;background:var(--soft);color:#a9b5b7;font-weight:800;font-size:clamp(9px,1.6vw,17px);font-variant-numeric:tabular-nums}
.bg-board i.on{background:var(--t100);color:var(--brand-dd)}.bg-board i.last{background:var(--brand);color:#fff}
.bg-msg{min-height:24px;font-weight:800;color:var(--brand-dd);text-align:center}.bg-msg.bad{color:var(--win)}
.bg-tv .bg-ball{width:clamp(130px,24vw,230px)}.bg-tv .bg-ball span{font-size:clamp(44px,8vw,86px)}.bg-tv .bg-ball b{font-size:clamp(20px,3.4vw,34px)}
.bg-prog{display:flex;flex-wrap:wrap;gap:8px}.bg-prog>div{background:var(--soft);border-radius:14px;padding:10px 14px;font-weight:800;font-size:16px;display:flex;gap:8px;align-items:center}
.bg-prog>div.one{background:var(--ink);color:#fff}.bg-prog small{font-weight:700;opacity:.75}
.bg-tvg{display:grid;gap:16px}.bg-tvl{display:flex;flex-direction:column;gap:14px;min-width:0}@media (min-width:900px){.bg-tvg{grid-template-columns:minmax(300px,.85fr) minmax(0,1.6fr);align-items:start}.bg-tv .bg-top{grid-template-columns:minmax(0,1fr);justify-items:center;text-align:center}.bg-tv .bg-meta,.bg-tv .bg-recent{justify-content:center}}
.bg-win{text-align:center}.bg-win h2{font-size:clamp(34px,6vw,60px);margin:0 0 6px}.bg-win .bg-card{max-width:420px}
@media (max-width:560px){.bg-top{grid-template-columns:auto minmax(0,1fr);gap:12px}.bg-board{display:none}.bg-board.show{display:grid}}
`;
/* the voice: Matilda reads every number (public/games/bingo-voice/<n>.mp3); speech synthesis if a clip can't load */
function caller() {
  const cache = new Map(); let ac = null, on = true; try { on = localStorage.getItem('rp:bingo:voice') !== '0'; } catch (e) { }
  const ctx = () => { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } } if (ac && ac.state === 'suspended') ac.resume().catch(() => { }); return ac; };
  const load = k => { if (cache.has(k)) return cache.get(k); const p = fetch('/play-preview/games/bingo-voice/' + k + '.mp3' + (V ? '?v=' + V : '')).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => new Promise((res, rej) => ctx().decodeAudioData(b, res, rej))); p.catch(() => cache.delete(k)); cache.set(k, p); return p; };
  const speak = t => { try { const u = new SpeechSynthesisUtterance(t); u.rate = 0.95; speechSynthesis.speak(u); } catch (e) { } };
  return {
    unlock() { const a = ctx(); if (a) { const b = a.createBuffer(1, 1, 22050), s = a.createBufferSource(); s.buffer = b; s.connect(a.destination); s.start(0); } },
    prefetch(ks) { ks.forEach(k => load(k).catch(() => { })); },
    get on() { return on; }, set on(v) { on = !!v; try { localStorage.setItem('rp:bingo:voice', on ? '1' : '0'); } catch (e) { } },
    async say(k) { if (!on) return; const a = ctx(); try { const buf = await load(k); const s = a.createBufferSource(), g = a.createGain(); g.gain.value = 1; s.buffer = buf; s.connect(g); g.connect(a.destination); s.start(0); }
      catch (e) { speak(typeof k === 'number' ? `${letterOf(k)}, ${k}` : k === 'bingo' ? 'Bingo! We have a winner!' : ''); } },
  };
}
function cardHTML(card, opts = {}) {
  const { marks = new Set(), called = new Set(), glow = false, pattern = 'line', win = null, idx = 0, title = '' } = opts; const P = new Set([].concat(...(PATTERNS[pattern] || PATTERNS.line).lines)); const W = new Set(win || []);
  return `<div class="bg-card" data-card="${idx}">${title ? `<div class="bg-cardt">${title}</div>` : ''}<div class="bg-hd">${[...LET].map(l => `<b>${l}</b>`).join('')}</div><div class="bg-gr">${card.map((n, i) => n === 0
    ? `<div class="bg-c free${W.has(i) ? ' win' : ''}" aria-label="Free space"><img src="/play-preview/img/logo.png" alt=""><small>FREE</small></div>`
    : `<button class="bg-c${marks.has(i) ? ' d' : ''}${glow && called.has(n) && !marks.has(i) ? ' glow' : ''}${pattern !== 'line' && P.has(i) && !marks.has(i) ? ' patt' : ''}${W.has(i) ? ' win' : ''}" data-i="${i}" data-n="${n}" aria-label="${letterOf(n)} ${n}${marks.has(i) ? ', daubed' : ''}"><span>${n}</span></button>`).join('')}</div></div>`;
}
const ballHTML = (n, txt) => `<div class="bg-ball${n ? '' : ' wait'}" id="bgBall"><div>${n ? `<b>${letterOf(n)}</b><span>${n}</span>` : `<span>${txt || 'Ready'}</span>`}</div></div>`;
const boardHTML = (called, last) => { const C = new Set(called); let h = ''; for (let c = 0; c < 5; c++) { h += `<b>${LET[c]}</b>`; for (let k = 1; k <= 15; k++) { const n = c * 15 + k; h += `<i class="${C.has(n) ? 'on' : ''}${n === last ? ' last' : ''}">${n}</i>`; } } return `<div class="bg-board" id="bgBoard">${h}</div>`; };

export function mount(stage, ctx) {
  const v = ctx.variant || {}; let api = { destroy() { } }, dead = false;
  KP.then(K => { if (dead) return; K.style('bgCss', CSS); api = v.friend ? party(stage, ctx, K) : solo(stage, ctx, K); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Tap New game.</p>'; });
  return { destroy() { dead = true; api.destroy(); } };
}

/* ---------- solo: you vs Relaxtay players, this screen calls ---------- */
function solo(stage, ctx, K) {
  const v = ctx.variant, pattern = v.pattern || 'line', nCards = v.cards || 1, nOpp = v.opp || 2, kids = !!v.kids;
  const RN = ['Relaxtay 1', 'Relaxtay 2', 'Relaxtay 3', 'Relaxtay 4'];
  const S = { cards: Array.from({ length: nCards }, makeCard), marks: Array.from({ length: nCards }, () => new Set()), opp: Array.from({ length: nOpp }, (_, i) => ({ name: RN[i], card: makeCard(), claimAt: 0 })),
    bag: shf(Array.from({ length: 75 }, (_, i) => i + 1)), called: [], phase: 'start', speed: v.speed || (kids ? 7 : 5.5), lock: 0, paused: false, glow: kids || v.glow !== false && pattern !== 'full' ? true : false, msg: '', msgBad: false, over: false, showBoard: false };
  try { const g = localStorage.getItem('rp:bingo:glow'); if (g !== null && !kids) S.glow = g === '1'; } catch (e) { }
  const voice = caller(), wk = K.wake(); let timer = null, oppT = null, dead = false;
  const C = () => new Set(S.called), last = () => S.called[S.called.length - 1];
  function startScreen() {
    stage.innerHTML = `<div class="pk"><div class="pk-card pk-start">${K.LOGO}<h2>Resort Bingo</h2><p class="sub">Pattern: <b>${PATTERNS[pattern].name}</b>. ${PATTERNS[pattern].tip} You play ${nCards === 1 ? 'one card' : nCards + ' cards'} against ${nOpp === 1 ? 'one Relaxtay player' : nOpp + ' Relaxtay players'}. This screen calls the numbers out loud.</p>
      ${cardHTML(S.cards[0], { pattern })}
      <span class="pk-lbl">Calling speed</span><div class="pk-seg" id="bgSpd"></div>
      <button class="btn big pk-go" id="bgGo">Start calling</button></div></div>`;
    K.seg(stage.querySelector('#bgSpd'), [{ v: 8, t: 'Relaxed' }, { v: 5.5, t: 'Normal' }, { v: 4, t: 'Fast' }], S.speed > 6.5 ? 8 : S.speed < 4.8 ? 4 : 5.5, x => S.speed = x);
    stage.querySelector('#bgGo').onclick = () => { voice.unlock(); K.audio(); S.phase = 'play'; voice.prefetch(['start', ...S.bag.slice(-6).reverse()]); draw(); voice.say('start'); timer = setTimeout(tick, 2600); };
    ctx.status('Pick a speed and tap Start calling.');
  }
  function tick() {
    if (dead || S.over) return; if (S.paused) { timer = setTimeout(tick, 400); return; }
    if (!S.bag.length) { finish(null); return; }
    const n = S.bag.pop(); S.called.push(n); voice.say(n); voice.prefetch(S.bag.slice(-3).reverse());
    S.opp.forEach(o => { if (!o.claimAt && need(o.card, S.called, pattern).need === 0) o.claimAt = performance.now() + (kids ? 3500 + Math.random() * 2500 : 1400 + Math.random() * 1800); });
    draw(true); timer = setTimeout(tick, S.speed * 1000);
  }
  function oppLoop() { oppT = setInterval(() => { if (S.over || S.paused || S.phase !== 'play') return; const t = performance.now(); const w = S.opp.find(o => o.claimAt && t >= o.claimAt); if (w) finish(w); }, 200); }
  oppLoop();
  function claim() {
    if (S.over || S.phase !== 'play') return; if (performance.now() < S.lock) return;
    const C2 = C(); const okIdx = S.cards.findIndex((c, k) => need(c, C2, pattern, S.marks[k]).need === 0);
    if (okIdx >= 0) { finish('you', okIdx); return; }
    S.lock = performance.now() + 4000; S.msg = 'Not a bingo yet. Check your card. (BINGO! is back in 4 s)'; S.msgBad = true; K.sfx.pass(); draw(); setTimeout(() => { if (!S.over) { S.msg = ''; draw(); } }, 4000);
  }
  function finish(w, k) {
    if (S.over) return; S.over = true; clearTimeout(timer); clearInterval(oppT); wk.release();
    const C2 = C();
    if (w === 'you') { voice.say('bingo'); K.sfx.win(); const ln = need(S.cards[k], C2, pattern, S.marks[k]).line; drawEnd(`BINGO! You won with ${PATTERNS[pattern].name.toLowerCase()} after ${S.called.length} numbers.`, S.cards[k], ln, 'You');
      setTimeout(() => ctx.win({ text: `BINGO! ${PATTERNS[pattern].name} after ${S.called.length} numbers.`, score: Math.max(1, 76 - S.called.length) }), 1600); }
    else if (w) { K.sfx.end(); const ln = need(w.card, C2, pattern).line; drawEnd(`${w.name} called BINGO first.`, w.card, ln, w.name); setTimeout(() => ctx.lose({ title: `${w.name} won`, text: `${w.name} finished ${PATTERNS[pattern].name.toLowerCase()} after ${S.called.length} numbers. Daub fast and tap BINGO! the moment your pattern is done.` }), 1800); }
    else { drawEnd('Every number was called.', null); setTimeout(() => ctx.lose({ title: 'Draw', text: 'All 75 numbers were called.' }), 1200); }
  }
  function drawEnd(t, card, line, who) {
    stage.innerHTML = `<div class="pk bg"><div class="pk-card bg-win"><h2>${who === 'You' ? 'BINGO!' : K.esc(who || '') + ' wins'}</h2><p class="sub" style="color:var(--muted);font-weight:700">${K.esc(t)}</p>${card ? cardHTML(card, { marks: new Set(line || []), called: C(), pattern, win: line, title: who === 'You' ? 'Your winning card' : K.esc(who) + '’s card' }) : ''}</div></div>`;
    ctx.status(t);
  }
  function draw(pop) {
    if (S.phase === 'start') return startScreen();
    const C2 = C(), L = last(), my = S.cards.map((c, k) => need(c, C2, pattern, S.marks[k]).need), ready = my.some(x => x === 0);
    const opp = S.opp.map(o => ({ o, n: need(o.card, C2, pattern).need }));
    stage.innerHTML = `<div class="pk bg"><div class="bg-top">${ballHTML(L, 'Ready')}<div class="bg-side"><h3>${L ? `${letterOf(L)} ${L}` : 'Eyes down…'}</h3>
      <div class="bg-meta"><span class="pk-pill">${PATTERNS[pattern].name}</span><span class="pk-pill">${S.called.length} of 75 called</span></div>
      <div class="bg-recent">${S.called.slice(-6, -1).reverse().map(n => `<i>${letterOf(n)} ${n}</i>`).join('')}</div></div></div>
      <div class="bg-opp">${opp.map(({ o, n }) => `<div class="${n <= 1 ? 'hot' : ''}">${K.esc(o.name)} <small>${n === 0 ? 'has it!' : n === 1 ? '1 to go' : n + ' to go'}</small></div>`).join('')}</div>
      <div class="bg-cards">${S.cards.map((c, k) => cardHTML(c, { marks: S.marks[k], called: C2, glow: S.glow, pattern, idx: k, title: nCards > 1 ? `Card ${k + 1}` : '' })).join('')}</div>
      <div class="bg-msg${S.msgBad ? ' bad' : ''}" id="bgMsg">${K.esc(S.msg)}</div>
      <button class="btn big bg-claim${ready ? ' ready' : ''}" id="bgClaim" ${performance.now() < S.lock ? 'disabled' : ''}>BINGO!</button>
      <div class="bg-tools"><button class="btn line" id="bgPause">${S.paused ? 'Resume' : 'Pause'}</button><button class="btn line" id="bgGlow">${S.glow ? 'Help: on' : 'Help: off'}</button><button class="btn line" id="bgVoice">${voice.on ? 'Voice: on' : 'Voice: off'}</button><button class="btn line" id="bgBrd">Called numbers</button></div>
      ${boardHTML(S.called, L)}</div>`;
    if (S.showBoard) stage.querySelector('#bgBoard').classList.add('show');
    if (pop) { const b = stage.querySelector('#bgBall'); b && b.classList.add('pop'); }
    stage.querySelectorAll('.bg-card').forEach(cd => cd.addEventListener('pointerup', e => { const b = e.target.closest('.bg-c[data-i]'); if (!b) return; const k = +cd.dataset.card, i = +b.dataset.i, n = +b.dataset.n;
      if (S.marks[k].has(i)) { S.marks[k].delete(i); draw(); return; }
      if (!C2.has(n)) { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); S.msg = `${letterOf(n)} ${n} hasn’t been called yet.`; S.msgBad = true; const m = stage.querySelector('#bgMsg'); m.textContent = S.msg; m.className = 'bg-msg bad'; return; }
      S.marks[k].add(i); S.msg = ''; S.msgBad = false; K.sfx.pop(); draw(); }));
    stage.querySelector('#bgClaim').onclick = claim;
    stage.querySelector('#bgPause').onclick = () => { S.paused = !S.paused; draw(); };
    stage.querySelector('#bgGlow').onclick = () => { S.glow = !S.glow; try { localStorage.setItem('rp:bingo:glow', S.glow ? '1' : '0'); } catch (e) { } draw(); };
    stage.querySelector('#bgVoice').onclick = () => { voice.on = !voice.on; draw(); };
    stage.querySelector('#bgBrd').onclick = () => { S.showBoard = !S.showBoard; stage.querySelector('#bgBoard').classList.toggle('show', S.showBoard); };
    ctx.status(S.paused ? 'Paused.' : ready ? 'You have it! Tap BINGO!' : my.length === 1 ? (my[0] === 1 ? 'One to go!' : `Daub the called numbers. ${my[0]} to go.`) : `Best card: ${Math.min(...my)} to go.`);
  }
  draw();
  stage._bingo = { S, need: (k = 0) => need(S.cards[k], S.called, pattern, S.marks[k]), dauball() { const C2 = C(); S.cards.forEach((c, k) => c.forEach((n, i) => { if (n && C2.has(n)) S.marks[k].add(i); })); draw(); },
    rig(who) { const card = who === 'you' ? S.cards[0] : S.opp[0].card; const L = PATTERNS[pattern].lines[0].map(i => card[i]).filter(Boolean); const set = new Set(L); S.bag = shf(S.bag.filter(n => !set.has(n))).concat(shf(L)); },
    claim, tick };
  return { destroy() { dead = true; clearTimeout(timer); clearInterval(oppT); wk.release(); } };
}

/* ---------- party: TV/iPad hosts + calls, phones play ---------- */
function party(stage, ctx, K) {
  const R = K.partyRoom(stage, ctx, { game: 'bingo', gameName: 'Resort Bingo', lobby: { title: 'Bingo on the TV', intro: 'The TV or iPad calls the numbers out loud. Everyone plays their own card on their own phone. Just for fun, no points.', hostLine: 'This screen calls the numbers. Up to 12 phones can join.', joinLine: 'Get your own card on this phone.', hostTag: 'Caller screen', hostName: 'Caller', min: 2, max: 13 }, view: (el, c2, client, RM) => partyView(el, c2, client, K) });
  stage._bingo = { party: R.ret };
  return { destroy: R.destroy };
}
function partyView(el, ctx, client, K) {
  const voice = caller(), wk = K.wake(); let room = null, v = null, callT = null, said = 0, marks = new Set(), mk = '', glow = true, lastBad = 0, showBoard = false, wonSaid = false, dead = false;
  try { glow = localStorage.getItem('rp:bingo:pglow') !== '0'; } catch (e) { }
  const nm = () => K.names(room);
  const loadMarks = () => { const k = 'rp:bingo:m:' + room.code + ':' + (v.round || 1) + ':' + (v.card || []).join('.'); if (k === mk) return; mk = k; try { marks = new Set(JSON.parse(sessionStorage.getItem(k) || '[]')); } catch (e) { marks = new Set(); } };
  const saveMarks = () => { try { sessionStorage.setItem(mk, JSON.stringify([...marks])); } catch (e) { } };
  function hostLoop() { clearTimeout(callT); if (!v || v.phase !== 'calling' || v.paused || room.status !== 'playing') return; callT = setTimeout(async () => { await client.act({ type: 'call' }); hostLoop(); }, (v.speed || 7) * 1000); }
  function update(r) {
    room = r; const pv = v; v = r.view || {}; const host = r.role === 'host';
    if (host && v.last && v.last !== said) { said = v.last; voice.say(v.last); }
    if (r.status === 'over' && !wonSaid) { wonSaid = true; if (host) voice.say('bingo'); K.sfx.win(); }
    if (r.status !== 'over') wonSaid = false;
    if (host) { if (!pv || pv.phase !== v.phase || pv.paused !== v.paused || pv.speed !== v.speed || (pv.called || []).length !== (v.called || []).length) hostLoop(); }
    if (!host && v.card) loadMarks();
    draw();
  }
  function draw() {
    const host = room.role === 'host', N = nm(), C = new Set(v.called || []), L = v.last;
    if (room.status === 'over') {
      const res = room.result || {}, w = (v.winCards || [])[0];
      const who = w ? (N[w.seat] || 'Someone') : null, me = w && w.seat === room.seat;
      el.innerHTML = `<div class="bg ${host ? 'bg-tv' : ''}"><div class="pk-card bg-win">${K.LOGO.replace('pk-logo', 'pk-logo" style="height:30px;margin:0 auto 10px;display:block')}<h2>${res.why === 'hostleft' ? 'The caller left' : who ? (me ? 'You won! BINGO!' : `${K.esc(who)} wins!`) : 'Game over'}</h2>
        <p class="sub" style="color:var(--muted);font-weight:700">${who ? `${K.esc(v.patternName || '')} after ${(v.called || []).length} numbers.` : ''}</p>${w ? cardHTML(w.card, { marks: new Set(w.line), called: C, pattern: v.pattern, win: w.line, title: K.esc(who) + '’s card' }) : ''}
        <div class="pl-acts" style="justify-content:center;max-width:560px;margin:16px auto 0">${host ? '<button class="btn big" id="bgAgain">Play again</button>' : '<p class="sub" style="width:100%;text-align:center">The caller can start the next game.</p>'}<button class="btn line big" id="bgLeave">Leave</button></div></div></div>`;
      const a = el.querySelector('#bgAgain'); if (a) a.onclick = () => client.rematch();
      el.querySelector('#bgLeave').onclick = () => client.leave();
      ctx.status(who ? `${who} won.` : 'Game over.'); return;
    }
    if (host) {
      if (v.phase === 'setup') {
        el.innerHTML = `<div class="bg bg-tv"><div class="pk-card pk-start">${K.LOGO}<h2>Ready to call</h2><p class="sub">${room.players.length - 1} ${room.players.length === 2 ? 'phone has' : 'phones have'} a card: ${room.players.filter(p => !p.host).map(p => K.esc(p.name)).join(', ')}.</p>
          <span class="pk-lbl">Pattern</span><div class="pk-seg" id="bgPat"></div><span class="pk-lbl">Seconds between numbers</span><div class="pk-seg" id="bgSp"></div>
          <button class="btn big pk-go" id="bgStart">Start calling</button></div></div>`;
        K.seg(el.querySelector('#bgPat'), Object.entries(PATTERNS).map(([k, p]) => ({ v: k, t: p.name })), v.pattern, x => client.act({ type: 'setup', pattern: x }));
        K.seg(el.querySelector('#bgSp'), [{ v: 5, t: '5 s' }, { v: 7, t: '7 s' }, { v: 10, t: '10 s' }, { v: 14, t: '14 s' }], v.speed, x => client.act({ type: 'setup', speed: x }));
        el.querySelector('#bgStart').onclick = async () => { voice.unlock(); K.audio(); voice.say('start'); await client.act({ type: 'go' }); setTimeout(() => client.act({ type: 'call' }), 2600); };
        ctx.status('Pick the pattern and tap Start calling.'); return;
      }
      const prog = (v.progress || []).filter(p => !p.left).sort((a, b) => a.need - b.need);
      el.innerHTML = `<div class="bg bg-tv"><div class="bg-tvg"><div class="bg-tvl"><div class="bg-top">${ballHTML(L, 'Eyes down')}<div class="bg-side"><h3>${L ? `${letterOf(L)} ${L}` : 'Eyes down…'}</h3><div class="bg-meta"><span class="pk-pill">${K.esc(v.patternName)}</span><span class="pk-pill">${(v.called || []).length} of 75</span><span class="pk-pill">Game ${K.esc(room.code)}</span></div>
        <div class="bg-recent">${(v.called || []).slice(-7, -1).reverse().map(n => `<i>${letterOf(n)} ${n}</i>`).join('')}</div></div></div>
        <div class="bg-prog">${prog.map(p => `<div class="${p.need <= 1 ? 'one' : ''}">${K.esc(N[p.seat] || 'Player')} <small>${p.need === 0 ? 'can call BINGO!' : p.need === 1 ? '1 to go' : p.need + ' to go'}</small></div>`).join('')}</div>
        <div class="bg-tools"><button class="btn big" id="bgP">${v.paused ? 'Resume calling' : 'Pause'}</button><button class="btn line big" id="bgSlow">Slower</button><button class="btn line big" id="bgFast">Faster</button><button class="btn line big" id="bgVoice">${voice.on ? 'Voice: on' : 'Voice: off'}</button><button class="btn line big" id="bgEnd">End game</button></div></div>
        <div>${boardHTML(v.called || [], L).replace('class="bg-board"', 'class="bg-board show"')}</div></div></div>`;
      el.querySelector('#bgP').onclick = () => { voice.unlock(); client.act({ type: 'pause', on: !v.paused }); };
      el.querySelector('#bgSlow').onclick = () => client.act({ type: 'setup', speed: Math.min(20, (v.speed || 7) + 2) }).then(() => hostLoop());
      el.querySelector('#bgFast').onclick = () => client.act({ type: 'setup', speed: Math.max(3, (v.speed || 7) - 2) }).then(() => hostLoop());
      el.querySelector('#bgVoice').onclick = () => { voice.on = !voice.on; draw(); };
      el.querySelector('#bgEnd').onclick = () => { if (confirm('End this bingo game for everyone?')) client.leave(); };
      ctx.status(v.paused ? 'Paused.' : `Calling every ${v.speed} seconds.`);
      return;
    }
    // player phone
    if (v.phase === 'setup') { el.innerHTML = `<div class="bg"><div class="pk-card" style="text-align:center"><div class="pl-spin"></div><h2 style="font-size:28px">Here’s your card!</h2><p class="sub">The caller is about to start. Pattern: <b>${K.esc(v.patternName)}</b>.</p></div>${cardHTML(v.card, { pattern: v.pattern })}</div>`; ctx.status('Waiting for the caller to start.'); return; }
    const n = need(v.card, C, v.pattern, marks).need, ready = n === 0, bad = v.bad && v.bad !== lastBad && Date.now() - v.bad < 15000;
    el.innerHTML = `<div class="bg"><div class="bg-top">${ballHTML(L, 'Eyes down')}<div class="bg-side"><h3>${L ? `${letterOf(L)} ${L}` : 'Eyes down…'}</h3><div class="bg-meta"><span class="pk-pill">${K.esc(v.patternName)}</span><span class="pk-pill">${(v.called || []).length} called</span>${v.paused ? '<span class="pk-pill">Paused</span>' : ''}</div>
      <div class="bg-recent">${(v.called || []).slice(-5, -1).reverse().map(x => `<i>${letterOf(x)} ${x}</i>`).join('')}</div></div></div>
      ${cardHTML(v.card, { marks, called: C, glow, pattern: v.pattern })}<div class="bg-msg${bad ? ' bad' : ''}" id="bgMsg">${bad ? 'Not a bingo yet. Check your card.' : ''}</div>
      <button class="btn big bg-claim${ready ? ' ready' : ''}" id="bgClaim">BINGO!</button>
      <div class="bg-tools"><button class="btn line" id="bgGlow">${glow ? 'Help: on' : 'Help: off'}</button><button class="btn line" id="bgBrd">Called numbers</button><button class="btn line" id="bgLeave">Leave</button></div>${boardHTML(v.called || [], L)}</div>`;
    if (showBoard) el.querySelector('#bgBoard').classList.add('show');
    el.querySelector('.bg-card').addEventListener('pointerup', e => { const b = e.target.closest('.bg-c[data-i]'); if (!b) return; const i = +b.dataset.i, x = +b.dataset.n;
      if (marks.has(i)) marks.delete(i); else if (C.has(x)) { marks.add(i); K.sfx.pop(); } else { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); const m = el.querySelector('#bgMsg'); m.textContent = `${letterOf(x)} ${x} hasn’t been called yet.`; m.className = 'bg-msg bad'; return; }
      saveMarks(); draw(); });
    el.querySelector('#bgClaim').onclick = async () => { const b = el.querySelector('#bgClaim'); b.disabled = true; const r = await client.act({ type: 'claim', marks: [...marks] }); if (r && r.msg === 'not_yet') { K.sfx.pass(); } };
    el.querySelector('#bgGlow').onclick = () => { glow = !glow; try { localStorage.setItem('rp:bingo:pglow', glow ? '1' : '0'); } catch (e) { } draw(); };
    el.querySelector('#bgBrd').onclick = () => { showBoard = !showBoard; el.querySelector('#bgBoard').classList.toggle('show', showBoard); };
    el.querySelector('#bgLeave').onclick = () => { if (confirm('Leave this bingo game?')) client.leave(); };
    ctx.status(v.paused ? 'The caller paused.' : ready ? 'You have it! Tap BINGO!' : `${n} to go.`);
  }
  return { update, destroy() { dead = true; clearTimeout(callT); wk.release(); }, get v() { return v; }, get marks() { return marks; } };
}

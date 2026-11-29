// Color Clash: an original shedding card game (plays like the classic color-matching card games).
// Colors (Relaxtay brand tones): Pool, Stone, Lagoon, Night. Action cards: Skip, Flip (reverse), +2, Splash (wild), Splash +4.
const COLORS = [{ id: 'coral', name: 'Pool', hex: '#3fb8c6' }, { id: 'sun', name: 'Stone', hex: '#8a979a' }, { id: 'lagoon', name: 'Lagoon', hex: '#017785' }, { id: 'palm', name: 'Night', hex: '#0d1517' }];
const HEX = Object.fromEntries(COLORS.map(c => [c.id, c.hex]));
export function makeDeck() {
  const d = []; let id = 0;
  for (const c of COLORS) { d.push({ id: id++, c: c.id, v: '0' }); for (let k = 0; k < 2; k++) { for (let n = 1; n <= 9; n++) d.push({ id: id++, c: c.id, v: String(n) }); for (const a of ['skip', 'flip', '+2']) d.push({ id: id++, c: c.id, v: a }); } }
  for (let k = 0; k < 4; k++) { d.push({ id: id++, c: 'w', v: 'splash' }); d.push({ id: id++, c: 'w', v: '+4' }); }
  for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } return d;
}
const SKIP = '<svg viewBox="0 0 24 24" width="1em" height="1em"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="3"/><path d="M6.5 17.5l11-11" stroke="currentColor" stroke-width="3"/></svg>';
const FLIP = '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h13l-3-3M20 15H7l3 3"/></svg>';
const sym = v => v === 'skip' ? SKIP : v === 'flip' ? FLIP : v === 'splash' ? '' : v;
export function cardHTML(k, cls = '') {
  const wild = k.c === 'w', col = wild ? (k.chosen ? HEX[k.chosen] : '#014b54') : HEX[k.c];
  const mid = wild ? `<span class="cc-wheel">${k.v === '+4' ? '<b>+4</b>' : ''}</span>` : `<span class="cc-mid" style="color:${col}">${sym(k.v)}</span>`;
  return `<span class="cc-card ${cls}" data-id="${k.id}" data-c="${k.c}" data-v="${k.v}" style="--cc:${col}"><i class="tl">${wild ? (k.v === '+4' ? '+4' : '✦') : sym(k.v)}</i>${mid}<i class="br">${wild ? (k.v === '+4' ? '+4' : '✦') : sym(k.v)}</i></span>`;
}
const label = k => (k.c === 'w' ? '' : COLORS.find(c => c.id === k.c).name + ' ') + ({ skip: 'Skip', flip: 'Flip', '+2': '+2', splash: 'Splash', '+4': 'Splash +4' }[k.v] || k.v);
// Touch input (shared Relaxtay Play pattern): press shows where you are, lifting the finger plays the cell under it (a small slip still counts),
// and the board never scrolls, zooms or drops a tap. Mouse and keyboard clicks keep working through the normal click handler.
function tapUp(el, sel, fn) {
  let st = null; el.style.touchAction = 'none'; el.style.webkitTouchCallout = 'none';
  const at = (x, y) => { const t = document.elementFromPoint(x, y), c = t && t.closest && t.closest(sel); return c && el.contains(c) && !c.disabled ? c : null; };
  const hi = c => { if (c !== st.ov) { st.ov && st.ov.classList.remove('tdov'); st.ov = c; c && c.classList.add('tdov'); } };
  const mv = e => { if (st && e.pointerId === st.id) { e.preventDefault(); hi(at(e.clientX, e.clientY) || (Math.hypot(e.clientX - st.x, e.clientY - st.y) < 24 ? st.c : null)); } };
  const up = e => { if (!st || e.pointerId !== st.id) return; const s = st; st = null; window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
    s.ov && s.ov.classList.remove('tdov'); if (e.type === 'pointercancel') return;
    const c = at(e.clientX, e.clientY) || (Math.hypot(e.clientX - s.x, e.clientY - s.y) < 24 ? s.c : null);
    if (c && c.isConnected) fn({ target: c, currentTarget: el, preventDefault() { }, stopPropagation() { } }, c); };
  el.addEventListener('pointerdown', e => { if (e.button > 0 || st || e.isPrimary === false) return; const c = e.target.closest && e.target.closest(sel); if (!c || !el.contains(c) || c.disabled) return;
    e.preventDefault(); try { e.target.releasePointerCapture && e.target.releasePointerCapture(e.pointerId); } catch (_) { }
    st = { id: e.pointerId, c, x: e.clientX, y: e.clientY, ov: null }; hi(c);
    window.addEventListener('pointermove', mv, { passive: false }); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up); });
  el.addEventListener('click', e => { if (e.detail !== 0 && e.target.closest && e.target.closest(sel) && el.contains(e.target)) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  el.addEventListener('contextmenu', e => e.preventDefault());
}

export function mount(stage, ctx) {
  if (ctx.variant.friend) { let F = null, dead = false; import('./colorclash-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, { cardHTML, COLORS, label }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-cards1: Play on 2-4 phones (colorclash-friend.js)
  const vid = ctx.variant.id, ncpu = +vid.slice(1) || 1, stack = vid[0] === 's';
  const NAMES = ncpu > 1 ? ['Relaxtay 1', 'Relaxtay 2', 'Relaxtay 3'] : ['Relaxtay'];
  let deck = makeDeck(), disc = [], hands = [[]], turn = 0, dir = 1, color = null, pending = 0, done = false, drew = null, busy = false;
  for (let i = 0; i < ncpu; i++) hands.push([]);
  const draw1 = () => { if (!deck.length) { const top = disc.pop(); deck = disc.map(k => ({ ...k, chosen: undefined })); disc = [top]; for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; } } return deck.pop(); };
  for (let r = 0; r < 7; r++) hands.forEach(h => h.push(draw1()));
  let first; do { first = draw1(); if (first.c === 'w' || isNaN(+first.v)) { deck.unshift(first); first = null; } } while (!first); disc.push(first); color = first.c;
  stage.innerHTML = `<style>
  .cc{background:radial-gradient(120% 100% at 50% 0%,#017785,#014b54);border-radius:24px;padding:16px 12px 14px;color:#fff;min-height:520px;display:flex;flex-direction:column;gap:14px;overflow:hidden}
  .cc-opps{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
  .cc-opp{background:rgba(255,255,255,.12);border-radius:16px;padding:8px 12px;display:flex;align-items:center;gap:10px;min-width:130px;transition:box-shadow .2s}
  .cc-opp.on{box-shadow:0 0 0 3px #fff}.cc-opp b{display:block;font-size:14px}.cc-opp small{opacity:.85;font-weight:700}
  .cc-mini{display:flex}.cc-mini i{width:14px;height:20px;border-radius:3px;background:#0d1517;margin-left:-6px;box-shadow:0 0 0 1px #fff}
  .cc-center{flex:1;display:flex;align-items:center;justify-content:center;gap:26px;min-height:170px}
  .cc-card{--w:clamp(64px,13vw,92px);width:var(--w);height:calc(var(--w)*1.45);border-radius:12px;background:#fff;position:relative;display:inline-grid;place-items:center;box-shadow:0 3px 8px rgba(0,0,0,.28);flex:none;color:var(--cc);border:5px solid var(--cc)}
  .cc-card::before{content:"";position:absolute;inset:12% 10%;border-radius:50%;background:var(--cc);transform:rotate(28deg)}
  .cc-mid{position:relative;z-index:1;width:64%;height:44%;border-radius:50%;background:#fff;display:grid;place-items:center;font-weight:800;font-size:calc(var(--w)*.34);transform:rotate(28deg)}.cc-mid>*{transform:rotate(-28deg)}.cc-mid{line-height:1}
  .cc-mid:not(:has(svg)){transform:none}
  .cc-card .tl,.cc-card .br{position:absolute;font-style:normal;font-weight:800;font-size:calc(var(--w)*.17);color:#fff;z-index:1;line-height:1}.cc-card .tl{left:7%;top:5%}.cc-card .br{right:7%;bottom:5%;transform:rotate(180deg)}
  .cc-card[data-c="w"]{background:#014b54}.cc-card[data-c="w"]::before{background:#014b54;border:2px solid rgba(255,255,255,.2)}
  .cc-wheel{position:relative;z-index:1;width:60%;aspect-ratio:1;border-radius:50%;background:conic-gradient(#3fb8c6 0 25%,#8a979a 0 50%,#0d1517 0 75%,#017785 0);display:grid;place-items:center;box-shadow:0 0 0 3px #fff}
  .cc-wheel b{background:#fff;color:#1b2427;border-radius:8px;padding:1px 5px;font-size:calc(var(--w)*.2)}
  .cc-back{width:clamp(64px,13vw,92px);aspect-ratio:1/1.45;border-radius:12px;background:#0d1517;border:5px solid #fff;box-shadow:0 3px 8px rgba(0,0,0,.28),inset 0 0 0 3px #017785;display:grid;place-items:center;color:#fff;font-family:Gilda,serif;font-size:20px;cursor:pointer;padding:0;position:relative;overflow:hidden}.cc-back::after{content:"";position:absolute;left:50%;top:50%;width:150%;height:26%;transform:translate(-50%,-50%) rotate(-90deg);background:url(/play-preview/img/logo-light.png) center/contain no-repeat;pointer-events:none}
  .cc-info{text-align:center;font-weight:800}.cc-dot{display:inline-block;width:14px;height:14px;border-radius:50%;vertical-align:-2px;margin-right:6px;box-shadow:0 0 0 2px #fff}
  .cc-hand{display:flex;justify-content:center;padding:16px 8px 6px;overflow-x:auto;overflow-y:visible}
  .cc-hand .cc-card{margin-left:calc(var(--w)*-.38);transition:transform .15s;cursor:pointer}.cc-hand .cc-card:first-child{margin-left:0}
  .cc-hand .cc-card.ok{transform:translateY(-14px)}.cc-hand .cc-card.no{filter:brightness(.72)}
  .cc-acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.cc-acts .btn{min-height:44px}.cc-card *,.cc-back *{pointer-events:none}.cc-hand{touch-action:pan-x;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.cc-hand .cc-card{-webkit-tap-highlight-color:transparent}.cc-hand .cc-card.tdov{transform:translateY(-20px);box-shadow:0 0 0 2px #fff,0 0 0 5px #017785,0 6px 12px rgba(0,0,0,.35)}.cc-back.tdov{box-shadow:0 0 0 2px #fff,0 0 0 5px #017785,inset 0 0 0 3px #017785}.cc-pick button.tdov{box-shadow:0 0 0 2px #fff,0 0 0 5px #017785}.cc-back,.cc-pick button{-webkit-tap-highlight-color:transparent;touch-action:none}
  .cc-pick{display:flex;gap:10px;justify-content:center}.cc-pick button{width:62px;height:62px;border-radius:50%;border:4px solid #fff;font-weight:800;color:#fff}
  .cc-log{text-align:center;font-weight:700;opacity:.9;font-size:14px;min-height:20px}
  @media (max-width:520px){.cc-hand{justify-content:flex-start}}
  </style><div class="cc"><div class="cc-opps" id="ccO"></div><div class="cc-center"><button class="cc-back" id="ccD" aria-label="Draw a card"></button><div id="ccP"></div></div>
  <div class="cc-info" id="ccI"></div><div class="cc-log" id="ccL"></div><div class="cc-acts" id="ccA"></div><div class="cc-hand" id="ccH" aria-label="Your cards"></div></div>`;
  const $ = s => stage.querySelector(s); const sleep = ms => new Promise(r => setTimeout(r, ms));
  const top = () => disc[disc.length - 1];
  function canPlay(k) {
    const t = top();
    if (pending) { if (!stack) return false; return k.v === '+4' || (k.v === '+2' && t.v === '+2'); }
    return k.c === 'w' || k.c === color || k.v === t.v;
  }
  const log = t => { $('#ccL').textContent = t; };
  function render() {
    $('#ccO').innerHTML = hands.slice(1).map((h, i) => `<div class="cc-opp ${turn === i + 1 && !done ? 'on' : ''}"><div><b>${NAMES[i]}</b><small>${h.length} card${h.length === 1 ? '' : 's'}${h.length === 1 ? ' · last card!' : ''}</small></div><div class="cc-mini">${h.slice(0, 10).map(() => '<i></i>').join('')}</div></div>`).join('');
    $('#ccP').innerHTML = cardHTML(top());
    const cobj = COLORS.find(c => c.id === color);
    $('#ccI').innerHTML = `<span class="cc-dot" style="background:${cobj ? cobj.hex : '#fff'}"></span>${cobj ? cobj.name : ''} · ${dir === 1 ? 'clockwise' : 'counter-clockwise'}${pending ? ` · <span style="color:#ffd7d8">+${pending} waiting</span>` : ''}`;
    const mine = turn === 0 && !done && !busy;
    $('#ccH').innerHTML = hands[0].map(k => cardHTML(k, mine ? (drew ? (k.id === drew.id && canPlay(k) ? 'ok' : 'no') : canPlay(k) ? 'ok' : 'no') : '')).join('');
    $('#ccA').innerHTML = mine && drew ? `<button class="btn w sm" id="ccPass">Keep it, pass</button>` : mine && pending ? `<button class="btn w sm" id="ccTake">Take ${pending} cards</button>` : '';
    const ps = $('#ccPass'); if (ps) ps.onclick = () => { drew = null; next(); };
    const tk = $('#ccTake'); if (tk) tk.onclick = () => { for (let i = 0; i < pending; i++) hands[0].push(draw1()); log(`You took ${pending} cards.`); pending = 0; next(); };
    ctx.status(done ? '' : turn === 0 ? (drew ? 'You drew a card. Play it, or keep it and pass.' : pending ? 'Stack a +2/+4 or take the cards.' : hands[0].some(canPlay) ? 'Your turn: play a card that matches the color or symbol.' : 'No match. Tap the deck to draw.') : NAMES[turn - 1] + ' is playing…');
  }
  function chooseColor() { return new Promise(res => { $('#ccA').innerHTML = `<div><div style="text-align:center;font-weight:800;margin-bottom:8px">Pick a color</div><div class="cc-pick">${COLORS.map(c => `<button data-col="${c.id}" style="background:${c.hex}" aria-label="${c.name}">${c.name[0]}</button>`).join('')}</div></div>`; stage.querySelectorAll('[data-col]').forEach(b => b.onclick = () => res(b.dataset.col)); }); }
  async function playCard(p, k, chosen) {
    hands[p] = hands[p].filter(x => x.id !== k.id); if (k.c === 'w') k.chosen = chosen; disc.push(k); color = k.c === 'w' ? chosen : k.c;
    const who = p === 0 ? 'You' : NAMES[p - 1]; let skipNext = false;
    if (k.v === 'flip') { if (hands.length === 2) skipNext = true; else dir = -dir; }
    if (k.v === 'skip') skipNext = true;
    if (k.v === '+2' || k.v === '+4') { if (stack) pending += k.v === '+2' ? 2 : 4; else { const n = nextIdx(p); const c = k.v === '+2' ? 2 : 4; for (let i = 0; i < c; i++) hands[n].push(draw1()); skipNext = true; log(`${who} played ${label(k)}${k.c === 'w' ? ' (' + COLORS.find(x => x.id === chosen).name + ')' : ''}. ${n === 0 ? 'You draw' : NAMES[n - 1] + ' draws'} ${c}.`); } }
    if (!(k.v === '+2' || k.v === '+4') || stack) log(`${who} played ${label(k)}${k.c === 'w' ? ' and picked ' + COLORS.find(x => x.id === chosen).name : ''}.`);
    render();
    if (!hands[p].length) { done = true; render(); await sleep(400); if (p === 0) ctx.win({ text: `You emptied your hand first against ${ncpu > 1 ? ncpu + ' Relaxtay players' : 'Relaxtay'}.` }); else ctx.lose({ title: NAMES[p - 1] + ' won', text: 'They played their last card first.' }); return; }
    next(skipNext);
  }
  const nextIdx = p => (p + dir + hands.length) % hands.length;
  async function next(skip) { if (done) return; turn = nextIdx(turn); if (skip) turn = nextIdx(turn); drew = null; render(); if (turn !== 0) { busy = true; await sleep(900); busy = false; if (!done) cpuTurn(turn); } }
  function bestColor(h) { const n = {}; h.forEach(k => { if (k.c !== 'w') n[k.c] = (n[k.c] || 0) + 1; }); return Object.keys(n).sort((a, b) => n[b] - n[a])[0] || COLORS[Math.floor(Math.random() * 4)].id; }
  async function cpuTurn(p) {
    const h = hands[p]; let opts = h.filter(canPlay);
    if (pending && !opts.length) { for (let i = 0; i < pending; i++) h.push(draw1()); log(`${NAMES[p - 1]} took ${pending} cards.`); pending = 0; return next(); }
    if (!opts.length) { const k = draw1(); h.push(k); log(`${NAMES[p - 1]} drew a card.`); render(); await sleep(500); if (canPlay(k)) opts = [k]; else return next(); }
    const nextCount = hands[nextIdx(p)].length;
    opts.sort((a, b) => score(b) - score(a));
    function score(k) { let s = 0; if (k.c === 'w') s -= 20; if (isNaN(+k.v) && k.c !== 'w') s += nextCount <= 2 ? 30 : 5; if (k.c === color) s += 3; s += h.filter(x => x.c === k.c).length; return s; }
    const k = opts[0]; await playCard(p, k, k.c === 'w' ? bestColor(h.filter(x => x.id !== k.id)) : null);
  }
  // Touch: a card, the deck and the color buttons act on the first touch, even if the finger slips a little; the hand still swipes sideways when it overflows.
  const H = $('#ccH');
  async function playEl(el) { if (!el || turn !== 0 || done || busy) return; const k = hands[0].find(x => x.id === +el.dataset.id);
    if (!k || !canPlay(k) || (drew && drew.id !== k.id)) return; busy = true; let ch = null; if (k.c === 'w') { busy = false; render(); busy = true; ch = await chooseColor(); } busy = false; await playCard(0, k, ch); }
  tapUp(H, '.cc-card', (e, el) => playEl(el));
  const fitHand = () => { H.style.touchAction = H.scrollWidth > H.clientWidth + 2 ? 'pan-x' : 'none'; };
  tapUp($('.cc-center'), '#ccD', () => $('#ccD').click()); $('.cc-center').style.touchAction = 'manipulation';
  tapUp($('#ccA'), 'button', (e, b) => { if (b.onclick) b.onclick(); }); $('#ccA').style.touchAction = 'manipulation';
  if (window.ResizeObserver) { const ro = new ResizeObserver(fitHand); ro.observe(H); }
  new MutationObserver(fitHand).observe(H, { childList: true });
  H.addEventListener('click', async e => {
    const el = e.target.closest('.cc-card'); if (!el || turn !== 0 || done || busy) return; const k = hands[0].find(x => x.id === +el.dataset.id);
    if (!k || !canPlay(k) || (drew && drew.id !== k.id)) return; busy = true; let ch = null; if (k.c === 'w') { busy = false; render(); busy = true; ch = await chooseColor(); } busy = false; await playCard(0, k, ch);
  });
  $('#ccD').addEventListener('click', () => { if (turn !== 0 || done || busy || drew || pending) return; const k = draw1(); hands[0].push(k); if (canPlay(k)) { drew = k; log('You drew ' + label(k) + '.'); render(); } else { log('You drew a card. No match, so your turn passes.'); render(); setTimeout(() => next(), 500); } });
  render(); log(`You vs ${ncpu > 1 ? ncpu + ' Relaxtay players' : 'Relaxtay'}${stack ? ' · stacking +2/+4 allowed' : ''}. First to empty their hand wins.`);
  stage._cc = { get hands() { return hands; }, get turn() { return turn; }, canPlay, get drew() { return drew; }, get pending() { return pending; } };
  return { destroy() { done = true; } };
}

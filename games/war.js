// War for Relaxtay Play: flip against Relaxtay, the higher card takes both. A tie starts a war: three face down, one face up.
// Variants: quick (26 flips), classic (play on until one side has every card, capped), peace (the LOWER card wins), pick (hold 3, choose your card).

// ---- Relaxtay card kit (original art): c = 0..51, suit = c / 13 | 0 (0 spades, 1 hearts, 2 diamonds, 3 clubs), rank index = c % 13 (0 = 2 … 12 = A)
const SUITP = [
  '<path d="M12 2C9 6 4 9 4 13.5 4 16 6 17.5 8.2 17.5c1.2 0 2.3-.5 3-1.3-.3 1.8-1 3.3-2.2 4.8h6c-1.2-1.5-1.9-3-2.2-4.8.7.8 1.8 1.3 3 1.3 2.2 0 4.2-1.5 4.2-4C20 9 15 6 12 2z"/>',
  '<path d="M12 21C5 15.5 2.5 12 2.5 8.5 2.5 5.5 4.8 3.5 7.5 3.5c2 0 3.6 1.2 4.5 2.8.9-1.6 2.5-2.8 4.5-2.8 2.7 0 5 2 5 5 0 3.5-2.5 7-9.5 12.5z"/>',
  '<path d="M12 2l7.5 10L12 22 4.5 12z"/>',
  '<path d="M12 2.5a4.3 4.3 0 0 0-3.9 6.1A4.3 4.3 0 1 0 10 16.4c-.4 1.8-1.1 3.2-2.3 4.6h8.6c-1.2-1.4-1.9-2.8-2.3-4.6a4.3 4.3 0 1 0 1.9-7.8A4.3 4.3 0 0 0 12 2.5z"/>'];
const SNAME = ['spades', 'hearts', 'diamonds', 'clubs'];
const RN = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
const RNAME = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'Jack', 'Queen', 'King', 'Ace'];
const suitSvg = s => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${SUITP[s]}</svg>`;
const SU = c => c / 13 | 0, RK = c => c % 13, isRed = c => SU(c) === 1 || SU(c) === 2;   // "red" suits print in Relaxtay teal
const cardLabel = c => RNAME[RK(c)] + ' of ' + SNAME[SU(c)];
const cardFace = (c, cls = '', attrs = '', tag = 'button') => `<${tag} class="ck${isRed(c) ? ' r' : ''}${cls ? ' ' + cls : ''}" data-c="${c}" aria-label="${cardLabel(c)}" ${attrs}><span class="k">${RN[RK(c)]}${suitSvg(SU(c))}</span><span class="m">${suitSvg(SU(c))}</span></${tag}>`;
const cardSpan = (c, cls = '') => cardFace(c, cls, '', 'span');
const LOGO_PILL = '<span class="rlogo" aria-label="Relaxtay"></span>';
const cardBack = (cls = '', attrs = '') => `<span class="ck dn${cls ? ' ' + cls : ''}" ${attrs} aria-hidden="true"><i></i></span>`;
const newDeck = () => Array.from({ length: 52 }, (_, i) => i);
const shuffle = d => { for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } return d; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const CARD_CSS = `
.ck{--w:var(--cw,64px);position:relative;flex:none;display:block;width:var(--w);height:calc(var(--w) * 1.4);border-radius:calc(var(--w) * .11);background:#fff;border:0;padding:0;box-shadow:0 1px 3px rgba(0,0,0,.3);color:#0d1517;font-family:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:transform .16s,box-shadow .16s}
.ck.r{color:#017785}
.ck>*{pointer-events:none}
.ck .k{position:absolute;left:7%;top:4%;font-weight:800;font-size:max(12px,calc(var(--w) * .3));line-height:1.02;display:flex;flex-direction:column;align-items:center;letter-spacing:-.05em}
.ck .k svg{width:max(9px,calc(var(--w) * .22));height:max(9px,calc(var(--w) * .22))}
.ck .m{position:absolute;right:9%;bottom:7%;width:48%;height:48%;display:flex}.ck .m svg{width:100%;height:100%}
.ck.dn{cursor:default;background:#0d1517;box-shadow:0 1px 3px rgba(0,0,0,.35);overflow:hidden}
.ck.dn::before{content:"";position:absolute;inset:6%;border-radius:calc(var(--w) * .07);border:max(1px,calc(var(--w) * .025)) solid #017785;background:repeating-linear-gradient(135deg,rgba(1,119,133,.22) 0 2px,transparent 2px 7px)}
.ck.dn i{position:absolute;left:50%;top:50%;width:calc(var(--w) * 1.12);height:calc(var(--w) * .3);transform:translate(-50%,-50%) rotate(-90deg);background:url(/play-preview/img/logo-light.png) center/contain no-repeat}
.ck.sel{transform:translateY(-14%);box-shadow:0 0 0 3px #fff,0 0 0 6px #0d1517,0 8px 16px rgba(0,0,0,.35)}
.ck.no{filter:brightness(.72) saturate(.6)}
.ck.hint{animation:ckHi .6s 2 alternate}@keyframes ckHi{to{box-shadow:0 0 0 4px #fff,0 0 18px #fff}}
.ck.in{animation:ckIn .28s ease-out}@keyframes ckIn{from{transform:translateY(-30%) scale(.85);opacity:0}}
.ck.sh{animation:ckSh .25s}@keyframes ckSh{25%{translate:-5px 0}75%{translate:5px 0}}
.felt{background:linear-gradient(170deg,#028a99 0%,#017785 45%,#01606b 100%);border-radius:22px;color:#fff;position:relative;touch-action:manipulation;-webkit-user-select:none;user-select:none;box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
@media (max-width:760px){.felt{margin-left:-12px;margin-right:-12px;border-radius:16px}}
.rlogo{display:block;width:clamp(96px,16vw,132px);height:clamp(30px,4.6vw,38px);border-radius:999px;background:#fff url(/play-preview/img/logo.png) center/78% no-repeat;box-shadow:0 2px 6px rgba(0,0,0,.18);flex:none}
.felt .who{font-weight:800;font-size:14px;display:flex;align-items:center;gap:8px;justify-content:center}
.felt .who .av{width:28px;height:28px;border-radius:50%;background:#0d1517;color:#fff;display:grid;place-items:center;font-family:Gilda,Georgia,serif;font-size:16px;flex:none;box-shadow:0 0 0 2px #fff}
.felt .who small{font-weight:700;opacity:.8}
.felt .bub{background:#fff;color:#0d1517;border-radius:14px;padding:6px 12px;font-weight:700;font-size:14px;box-shadow:0 2px 8px rgba(0,0,0,.2);max-width:92%;text-align:center}
.felt .btnrow{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.felt .fb{min-height:46px;min-width:92px;padding:0 18px;border-radius:999px;border:0;background:#fff;color:#014b54;font:800 15px Manrope,system-ui,sans-serif;cursor:pointer;touch-action:manipulation;box-shadow:0 2px 0 rgba(0,0,0,.18)}
.felt .fb.alt{background:#0d1517;color:#fff}.felt .fb:disabled{opacity:.45;cursor:default}
`;

const VAL = c => RK(c);   // 2 low … A high
export function mount(stage, ctx) {
  if (ctx.variant.friend) { let F = null, dead = false; import('./war-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, { CARD_CSS, cardSpan, cardBack, LOGO_PILL, RNAME }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-cards1: Play on 2-4 phones (war-friend.js)
  const V = ctx.variant || {}, TWO = !!V.two, PN = ['Player 1', 'Player 2'], mode = V.mode || 'quick', LIMIT = V.rounds || (mode === 'classic' ? 150 : 26), low = mode === 'peace', pick = mode === 'pick';
  const d = shuffle(newDeck()); let me = d.slice(0, 26), ai = d.slice(26), hand = [], aiHand = [], round = 0, done = false, busy = false, auto = null, timers = [], wars = 0;
  if (pick) { hand = me.splice(0, 3); aiHand = ai.splice(0, 3); }
  const rdy = [false, false]; let NMC = null; const markR = () => { if (!TWO) return; const a = stage.querySelector('#waMe'), b = stage.querySelector('#waAi'); if (a) a.style.boxShadow = rdy[0] ? '0 0 0 4px #017785' : ''; if (b) b.style.boxShadow = rdy[1] ? '0 0 0 4px #017785' : ''; };
  stage.innerHTML = `<style>${CARD_CSS}
  .wa{--cw:clamp(76px,17vw,124px);display:flex;flex-direction:column;align-items:center;gap:clamp(10px,2.2vh,22px);padding:clamp(14px,3vh,28px) 12px;min-height:min(78vh,860px);justify-content:space-between}
  .wa-pile{position:relative;width:var(--cw);height:calc(var(--cw)*1.4)}.wa-pile .ck{position:absolute;left:0;top:0}
  .wa-pile .ck:nth-child(2){left:3px;top:-3px}.wa-pile .ck:nth-child(3){left:6px;top:-6px}
  .wa-pile.empty{border-radius:12px;box-shadow:inset 0 0 0 2px rgba(255,255,255,.35)}
  .wa-row{display:flex;align-items:center;gap:16px;justify-content:center}
  .wa-n{font-weight:800;font-size:22px;min-width:3ch;text-align:center}.wa-n small{display:block;font-size:12px;opacity:.8;font-weight:700}
  .wa-mid{display:flex;gap:clamp(14px,4vw,40px);align-items:center;justify-content:center;min-height:calc(var(--cw)*1.55)}
  .wa-slot{display:flex;flex-direction:column;align-items:center;gap:6px}
  .wa-slot .stack{display:flex}.wa-slot .stack .ck+.ck{margin-left:calc(var(--cw)*-.72)}
  .wa-slot .stack .ck.win{box-shadow:0 0 0 4px #fff,0 0 0 7px #0d1517,0 6px 16px rgba(0,0,0,.35)}
  .wa-vs{font-family:Gilda,Georgia,serif;font-size:22px;opacity:.85}
  .wa-hand{display:flex;gap:10px;justify-content:center}
  .wa-hand .ck{--w:var(--cw)}
  .wa.pk3{--cw:clamp(64px,14vw,104px);min-height:0}.wa.pk3 #waAiH .ck{--w:calc(var(--cw)*.6)}
  .wa .bub{min-height:34px;display:grid;place-items:center}
  #waMe{cursor:pointer}
  </style><div class="felt wa${pick ? ' pk3' : ''}">
   ${LOGO_PILL}
   <div class="wa-row"><div class="who"><span class="av">${TWO ? '2' : 'R'}</span>${TWO ? '<span data-pname="1" class="nm-tag"><span class="nm-t">Player 2</span></span>' : 'Relaxtay'}</div><div class="wa-pile" id="waAi"></div><div class="wa-n" id="waAiN"></div></div>
   ${pick ? '<div class="wa-hand" id="waAiH"></div>' : ''}
   <div class="wa-mid"><div class="wa-slot"><div class="stack" id="waAiC"></div></div><div class="wa-vs">vs</div><div class="wa-slot"><div class="stack" id="waMeC"></div></div></div>
   <div class="bub" id="waMsg">${low ? 'Peace rules: the LOWER card wins.' : 'Higher card takes both.'}</div>
   ${pick ? '<div class="wa-hand" id="waH" aria-label="Your three cards"></div>' : ''}
   <div class="wa-row"><div class="wa-n" id="waMeN"></div><div class="wa-pile" id="waMe" role="button" aria-label="Flip your top card"></div><div class="who">${TWO ? '<span data-pname="0" class="nm-tag"><span class="nm-t">Player 1</span></span>' : 'You'}</div></div>
   <div class="btnrow">${pick ? '' : '<button class="fb alt" id="waFlip">' + (TWO ? 'Flip both' : 'Flip') + '</button><button class="fb" id="waAuto">Auto flip</button>'}</div>
  </div>`;
  const $ = s => stage.querySelector(s);
  const pileHtml = n => n ? Array.from({ length: Math.min(3, Math.ceil(n / 9)) }, () => cardBack()).join('') : '';
  function paint() {
    const mc = me.length + hand.length, ac = ai.length + aiHand.length;
    $('#waMe').innerHTML = pileHtml(me.length); $('#waMe').classList.toggle('empty', !me.length); $('#waAi').innerHTML = pileHtml(ai.length); $('#waAi').classList.toggle('empty', !ai.length);
    $('#waMeN').innerHTML = `${mc}<small>cards</small>`; $('#waAiN').innerHTML = `${ac}<small>cards</small>`;
    if (pick) { $('#waH').innerHTML = hand.map(c => cardFace(c, 'pk')).join(''); $('#waAiH').innerHTML = aiHand.map(() => cardBack()).join(''); }
    if (!done) ctx.status(`Flip ${Math.min(round + 1, LIMIT)} of ${mode === 'classic' ? 'up to ' : ''}${LIMIT} · ${TWO ? PN[0] : 'You'} ${mc} · ${TWO ? PN[1] : 'Relaxtay'} ${ac}${TWO && !busy ? (rdy[0] && !rdy[1] ? ` · ${PN[1]}, tap your pile` : rdy[1] && !rdy[0] ? ` · ${PN[0]}, tap your pile` : ' · both tap your piles') : ''}`);
  }
  const draw = (pile, h) => pile.length ? pile.shift() : null;
  function refill() { if (!pick) return; while (hand.length < 3 && me.length) hand.push(me.shift()); while (aiHand.length < 3 && ai.length) aiHand.push(ai.shift()); }
  const beats = (a, b) => low ? VAL(a) < VAL(b) : VAL(a) > VAL(b);
  async function battle(myCard) {
    if (done || busy) return; busy = true; round++;
    let mine = [], theirs = [];
    let a = myCard != null ? myCard : draw(me), b;
    if (pick) { const i = Math.floor(Math.random() * aiHand.length); b = aiHand.splice(i, 1)[0]; } else b = draw(ai);
    if (a == null || b == null) { busy = false; return finish(); }
    mine.push(a); theirs.push(b); show(mine, theirs);
    await sleep(auto ? 420 : 600);
    while (VAL(a) === VAL(b)) {
      wars++; $('#waMsg').textContent = 'A tie! War: three face down, one face up.';
      const pool = p => (pick ? (p === me ? hand.concat(me) : aiHand.concat(ai)) : p);
      const avail = p => pool(p).length;
      if (!avail(me) || !avail(ai)) break;
      for (let k = 0; k < 3; k++) { if (avail(me) > 1) mine.push(takeAny(me, true)); if (avail(ai) > 1) theirs.push(takeAny(ai, false)); }
      a = takeAny(me, true); b = takeAny(ai, false); mine.push(a); theirs.push(b); show(mine, theirs, true);
      await sleep(auto ? 650 : 900);
    }
    const iWin = VAL(a) !== VAL(b) ? beats(a, b) : me.length + hand.length >= ai.length + aiHand.length;
    const pot = shuffle(mine.concat(theirs));
    (iWin ? me : ai).push(...pot);
    const top = iWin ? mine[mine.length - 1] : theirs[theirs.length - 1];
    stage.querySelectorAll('.wa-slot .ck[data-c="' + top + '"]').forEach(x => x.classList.add('win'));
    $('#waMsg').textContent = TWO ? `${PN[iWin ? 0 : 1]} takes ${pot.length} cards${pot.length > 2 ? '!' : '.'}` : iWin ? `You take ${pot.length} cards${pot.length > 2 ? '!' : '.'}` : `Relaxtay takes ${pot.length} cards.`;
    refill(); paint(); busy = false;
    const mc = me.length + hand.length, ac = ai.length + aiHand.length;
    if (!mc || !ac || round >= LIMIT) return finish();
    if (auto) timers.push(setTimeout(() => battle(), 380));
  }
  function takeAny(p, mine) { // from the pile, or (pick mode) from the hand when the pile is empty
    if (p.length) return p.shift(); const h = mine ? hand : aiHand; return h.length ? h.splice(Math.floor(Math.random() * h.length), 1)[0] : null; }
  function show(mine, theirs, war) { $('#waMeC').innerHTML = mine.map((c, i) => war && i < mine.length - 1 && i % 4 !== 0 ? cardBack() : cardSpan(c, 'in')).join('');
    $('#waAiC').innerHTML = theirs.map((c, i) => war && i < theirs.length - 1 && i % 4 !== 0 ? cardBack() : cardSpan(c, 'in')).join(''); }
  function finish() {
    if (done) return; done = true; stopAuto(); paint(); const mc = me.length + hand.length, ac = ai.length + aiHand.length;
    const how = TWO ? (!ac ? `${PN[0]} won every card!` : !mc ? `${PN[1]} won every card!` : `After ${round} flips: ${PN[0]} ${mc}, ${PN[1]} ${ac}.`) : !ac ? 'You won every card!' : !mc ? 'Relaxtay won every card.' : `After ${round} flips: you ${mc}, Relaxtay ${ac}.`;
    ctx.status(how);
    if (TWO) { timers.push(setTimeout(() => { if (mc === ac) ctx.lose({ title: 'Draw', text: how }); else { const w = PN[mc > ac ? 0 : 1]; ctx.win({ title: w + ' wins!', text: how + ' 2 players · just for fun.' }); } }, 900)); return; }
    timers.push(setTimeout(() => { if (mc > ac) ctx.win({ text: how, score: mc }); else if (mc < ac) ctx.lose({ title: 'Relaxtay won', text: how + ' Try again?' }); else ctx.lose({ title: 'Draw', text: how }); }, 900));
  }
  function stopAuto() { auto = null; const b = $('#waAuto'); if (b) b.textContent = 'Auto flip'; }
  if (!pick) {
    $('#waFlip').addEventListener('click', () => { if (auto) stopAuto(); rdy[0] = rdy[1] = false; markR(); battle(); });
    const tapPile = k => { if (done || busy) return; if (auto) stopAuto(); if (!TWO) return battle(); rdy[k] = true; markR(); if (rdy[0] && rdy[1]) { rdy[0] = rdy[1] = false; markR(); battle(); } else paint(); };
    $('#waMe').addEventListener('click', () => tapPile(0)); if (TWO) $('#waAi').addEventListener('click', () => tapPile(1));
    $('#waAuto').addEventListener('click', () => { if (done) return; if (auto) return stopAuto(); auto = true; $('#waAuto').textContent = 'Stop'; if (!busy) battle(); });
  } else {
    stage.addEventListener('click', e => { const el = e.target.closest('#waH .ck'); if (!el || busy || done) return; const c = +el.dataset.c; hand.splice(hand.indexOf(c), 1); paint(); battle(c); });
  }
  if (TWO) import('../names.js' + new URL(import.meta.url).search).then(m => { if (done) return; NMC = m.players(stage, { game: 'war', variant: V.id, seats: [{ name: PN[0], label: 'Bottom pile', color: '#017785' }, { name: PN[1], label: 'Top pile', color: '#0d1517' }], onNames: n => { PN[0] = n[0]; PN[1] = n[1]; m.paint(stage, PN); paint(); } }); });
  paint();
  stage._wa = { two: TWO, names: PN, rdy, get done() { return done; }, get busy() { return busy; }, get hand() { return hand.slice(); }, get counts() { return [me.length + hand.length, ai.length + aiHand.length]; }, get round() { return round; } };
  const FE1 = stage.querySelector('.wa'), fit1 = () => { if (done || !document.body.contains(FE1)) return; FE1.style.minHeight = ''; FE1.style.gap = ''; FE1.style.padding = ''; FE1.style.removeProperty('--cw'); const cw = Math.floor(parseFloat(getComputedStyle(FE1.querySelector('.wa-pile')).width) || 124), mh = parseFloat(getComputedStyle(FE1).minHeight) || 0;
    FE1.style.minHeight = Math.max(0, Math.min(mh, __f1Room(FE1))) + 'px'; __f1Fit(stage, v => { if (v >= cw) { FE1.style.removeProperty('--cw'); FE1.style.gap = ''; FE1.style.padding = ''; } else { FE1.style.setProperty('--cw', v + 'px'); FE1.style.gap = Math.max(5, Math.round(v * .13)) + 'px'; FE1.style.padding = Math.max(8, Math.round(v * .16)) + 'px 12px'; } }, Math.min(cw, 50), cw); };  /* fit1-20261108: the table fills the screen height and the cards shrink until it all fits */
  fit1(); __f1Later(fit1); addEventListener('resize', fit1); addEventListener('orientationchange', fit1);
  return { destroy() { removeEventListener('resize', fit1); removeEventListener('orientationchange', fit1); done = true; if (NMC) NMC.destroy(); auto = null; timers.forEach(clearTimeout); } };
}

/* fit1-20261108: fit-to-screen helpers (the whole game fits between the page header and the bottom bar / iPad home bar, no scrolling) */
function __f1SafeB() { let p = document.getElementById('f1SafeB'); if (!p) { p = document.createElement('div'); p.id = 'f1SafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; }
function __f1Lim() { const tab = document.querySelector('.tabbar'), tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, vh = (window.visualViewport && window.visualViewport.height) || window.innerHeight; return vh - Math.max(tabH, __f1SafeB()) - 10; }
function __f1Room(el) { return __f1Lim() - (el.getBoundingClientRect().top + window.scrollY); }   /* px from el's top down to the usable bottom (page scrolled to top) */
function __f1Over(el) { return el.getBoundingClientRect().bottom + window.scrollY - __f1Lim(); }   /* px el's bottom hangs below the usable bottom (<=0 fits) */
function __f1Later(fn, alive) { [60, 300, 900, 2000].forEach(t => setTimeout(() => { if (!alive || alive()) fn(); }, t)); try { document.fonts && document.fonts.ready.then(() => { if (!alive || alive()) fn(); }); } catch (e) { } }
function __f1FitW(stage, el, minW, prop) { prop = prop || 'maxWidth'; el.style[prop] = ''; for (let k = 0; k < 6; k++) { const o = __f1Over(stage); if (o <= 0.5) break; const r = el.getBoundingClientRect(); if (r.width <= minW + 0.5 || r.height < 20) break; el.style[prop] = Math.max(minW, Math.floor(r.width * (1 - (o + 1) / r.height))) + 'px'; } }   /* shrink a width-scaled element (board) until the whole stage fits */
function __f1Fit(stage, apply, lo, hi) { apply(hi); if (__f1Over(stage) <= 0.5) return hi; apply(lo); if (__f1Over(stage) > 0.5) return lo; for (let k = 0; k < 9 && hi - lo > 2; k++) { const m = Math.floor((lo + hi) / 2); apply(m); if (__f1Over(stage) <= 0.5) lo = m; else hi = m; } apply(lo); return lo; }   /* largest size in [lo,hi] whose stage fits */
function __f1Board(stage, el, min, after) { const fit = () => { if (!document.body.contains(el)) return; el.style.minWidth = '0'; el.style.width = ''; const full = Math.floor(el.getBoundingClientRect().width); __f1Fit(stage, w => { el.style.width = w + 'px'; }, Math.min(full, min), full); after && after(); };
  fit(); __f1Later(fit, () => document.body.contains(el)); addEventListener('resize', fit); addEventListener('orientationchange', fit); return () => { removeEventListener('resize', fit); removeEventListener('orientationchange', fit); }; }   /* a square/aspect board takes the width the screen height allows (natural CSS width is the cap) */

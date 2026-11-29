// Hearts for Relaxtay Play: you against Relaxtay 1, 2 and 3. Avoid hearts (1 point each) and the Queen of spades (13).
// Take every point card in one hand to "shoot the moon": everyone else gets 26. Lowest score when someone reaches the target wins.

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

const QS = 10, TWO_C = 39;   // queen of spades = suit 0 rank 10; two of clubs = suit 3 rank 0
const pts = c => SU(c) === 1 ? 1 : c === QS ? 13 : 0;
export function legalCards(hand, trick, lead, first, broken) {
  if (first && !trick.length) return hand.includes(TWO_C) ? [TWO_C] : hand;
  if (!trick.length) { const nonH = hand.filter(c => SU(c) !== 1); return broken || !nonH.length ? hand : nonH; }
  const suit = SU(trick[0].c), follow = hand.filter(c => SU(c) === suit); if (follow.length) return follow;
  if (first) { const safe = hand.filter(c => !pts(c)); if (safe.length) return safe; }
  return hand;
}
export function aiPass(hand) {
  const sp = hand.filter(c => SU(c) === 0), lowSp = sp.filter(c => RK(c) < 10).length;
  const danger = c => { const s = SU(c), r = RK(c); if (c === QS) return lowSp >= 4 ? 30 : 100; if (s === 0 && r > 10) return hand.includes(QS) || lowSp < 3 ? 85 + r : 10 + r; if (s === 1) return 40 + r * 3; return r * 2 + (hand.filter(x => SU(x) === s).length <= 2 ? 12 : 0); };
  return hand.slice().sort((a, b) => danger(b) - danger(a)).slice(0, 3);
}
export function aiPlay(hand, trick, first, broken, seen) {
  const L = legalCards(hand, trick, null, first, broken); if (L.length === 1) return L[0];
  const hi = a => a.slice().sort((x, y) => RK(y) - RK(x)), lo = a => a.slice().sort((x, y) => RK(x) - RK(y));
  if (!trick.length) {   // leading
    const qsOut = !seen.has(QS) && !hand.includes(QS);
    const bySuit = [0, 2, 3, 1].map(s => L.filter(c => SU(c) === s)).filter(a => a.length);
    if (qsOut) { const sp = L.filter(c => SU(c) === 0 && RK(c) < 10); if (sp.length) return lo(sp)[0]; }
    const safe = L.filter(c => !(SU(c) === 0 && RK(c) >= 10)); const pool = safe.length ? safe : L;
    const shortest = [0, 1, 2, 3].map(s => pool.filter(c => SU(c) === s)).filter(a => a.length).sort((a, b) => a.length - b.length || RK(lo(a)[0]) - RK(lo(b)[0]));
    const nonH = shortest.filter(a => SU(a[0]) !== 1); return lo((nonH[0] || shortest[0]))[0];
  }
  const suit = SU(trick[0].c), win = trick.filter(t => SU(t.c) === suit).reduce((a, b) => RK(b.c) > RK(a.c) ? b : a), trickPts = trick.reduce((s, t) => s + pts(t.c), 0), last = trick.length === 3;
  if (SU(L[0]) === suit) {   // following
    const under = L.filter(c => RK(c) < RK(win.c));
    if (suit === 0 && L.includes(QS) && RK(win.c) > 10) return QS;
    if (under.length) { const u = hi(under); return u.find(c => c !== QS) ?? u[0]; }
    if (last && !trickPts) { const h = hi(L).filter(c => c !== QS); return h[0] ?? L[0]; }
    if (suit === 0) { const nq = L.filter(c => c !== QS); if (nq.length) return hi(nq)[0]; }
    return hi(L)[0];
  }
  if (L.includes(QS)) return QS;   // void: dump the worst
  const bigSp = L.filter(c => SU(c) === 0 && RK(c) > 10); if (bigSp.length && !seen.has(QS)) return hi(bigSp)[0];
  const hs = L.filter(c => SU(c) === 1); if (hs.length) return hi(hs)[0];
  return hi(L)[0];
}
export function mount(stage, ctx) {
  if (ctx.variant.friend) { let F = null, dead = false; import('./hearts-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, { CARD_CSS, cardFace, cardSpan, cardBack, LOGO_PILL }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-cards1: Play on 2-4 phones (hearts-friend.js)
  const V = ctx.variant || {}, TARGET = V.target || 50, PASS = V.pass !== false, ONE = !!V.one;
  const NAMES = ['You', 'Relaxtay 1', 'Relaxtay 2', 'Relaxtay 3'];
  let hands, taken, trick, lead, turn, first, broken, seen, phase, handNo = 0, totals = [0, 0, 0, 0], done = false, busy = false, sel = new Set(), timers = [], passDir = 0, handPts = [0, 0, 0, 0];
  stage.innerHTML = `<style>${CARD_CSS}
  .ht{--cw:clamp(48px,calc((100vw - 60px) / 7),66px);display:grid;grid-template-columns:1fr 2.2fr 1fr;grid-template-rows:auto 1fr auto;gap:8px;padding:12px 10px 14px;--mw:var(--cw)}
  @media (min-width:700px){.ht{min-height:clamp(440px,calc(100vh - 250px),860px);--mw:calc(var(--cw) * 1.3)}}
  @media (min-width:700px) and (max-height:900px){.ht{--mw:var(--cw);gap:4px;padding-top:8px}.ht-mid{min-height:calc(var(--mw)*3.2)}}
  @media (min-width:700px){.ht{--cw:clamp(52px,calc((min(100vw,980px) - 120px) / 13.4),70px)}}
  .ht-seat .who{white-space:nowrap}@media (max-width:520px){.ht-w .who .av,.ht-e .who .av{display:none}}
  .ht-seat{display:flex;flex-direction:column;align-items:center;gap:4px;justify-content:center;text-align:center;font-size:13px;font-weight:700}
  .ht-seat .fan{display:flex}.ht-seat .fan .ck{--w:22px}.ht-seat .fan .ck+.ck{margin-left:-17px}
  .ht-seat.turn .who{background:#0d1517;border-radius:999px;padding:3px 10px 3px 3px}
  .ht-seat .sc{opacity:.92}.ht-seat .sc b{font-size:15px}
  .ht-n{grid-column:2;grid-row:1}.ht-w{grid-column:1;grid-row:2}.ht-e{grid-column:3;grid-row:2}
  .ht-mid{grid-column:2;grid-row:2;position:relative;min-height:calc(var(--mw)*3.6)}
  .ht-mid .ck{position:absolute;--w:var(--mw);left:50%;top:50%;margin:calc(var(--mw)*-.7) 0 0 calc(var(--mw)*-.5);transition:transform .35s,opacity .35s}
  .ht-mid .p0{transform:translateY(calc(var(--mw)*.95))}.ht-mid .p2{transform:translateY(calc(var(--mw)*-.95))}
  .ht-mid .p1{transform:translateX(calc(var(--mw)*-1.12))}.ht-mid .p3{transform:translateX(calc(var(--mw)*1.12))}
  .ht-mid .ck.go0{transform:translateY(300%);opacity:0}.ht-mid .ck.go2{transform:translateY(-300%);opacity:0}.ht-mid .ck.go1{transform:translateX(-300%);opacity:0}.ht-mid .ck.go3{transform:translateX(300%);opacity:0}
  .ht-mid .logo{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);opacity:.95}
  .ht-me{grid-column:1 / 4;grid-row:3;display:flex;flex-direction:column;gap:8px;align-items:center}
  .ht-hand{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 5px;max-width:calc(var(--cw) * 7 + 40px)}
  @media (min-width:700px){.ht-hand{max-width:none;flex-wrap:nowrap;gap:4px}}
  .ht-hand .ck.no{cursor:default}
  .ht-bar{display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;min-height:46px}
  .ht-sum{background:#fff;color:#0d1517;border-radius:16px;padding:10px 14px;font-weight:700;font-size:14px;box-shadow:0 2px 10px rgba(0,0,0,.25)}
  .ht-sum table{border-collapse:collapse}.ht-sum td{padding:2px 10px;text-align:right}.ht-sum td:first-child{text-align:left}.ht-sum tr.me{color:#017785}
  </style><div class="felt ht">
    <div class="ht-seat ht-n" id="hs2"></div><div class="ht-seat ht-w" id="hs1"></div><div class="ht-seat ht-e" id="hs3"></div>
    <div class="ht-mid" id="htM"></div>
    <div class="ht-me"><div class="ht-seat" id="hs0"></div><div class="ht-bar" id="htBar"></div><div class="ht-hand" id="htH" aria-label="Your hand"></div></div></div>`;
  const $ = s => stage.querySelector(s);
  const sortHand = h => h.sort((a, b) => [0, 1, 3, 2].indexOf(SU(a)) - [0, 1, 3, 2].indexOf(SU(b)) || RK(a) - RK(b));
  function deal() { const d = shuffle(newDeck()); hands = [0, 1, 2, 3].map(p => sortHand(d.slice(p * 13, p * 13 + 13))); taken = [[], [], [], []]; trick = []; first = true; broken = false; seen = new Set(); handPts = [0, 0, 0, 0]; }
  const DIRS = ['left', 'right', 'across']; const passTo = (p, d) => d === 0 ? (p + 1) % 4 : d === 1 ? (p + 3) % 4 : (p + 2) % 4;
  function seat(p) { const el = $('#hs' + p); const h = hands[p].length;
    el.classList.toggle('turn', phase === 'play' && turn === p && !done);
    el.innerHTML = `<span class="who">${p ? '<span class="av">R</span>' : ''}${NAMES[p]}</span>${p ? `<span class="fan">${Array.from({ length: Math.min(h, 13) }, () => cardBack()).join('')}</span>` : ''}<span class="sc"><b>${totals[p]}</b> pts${handPts[p] ? ` · +${handPts[p]} this hand` : ''}</span>`; }
  function paintMid() { $('#htM').innerHTML = (trick.length ? '' : `<span class="logo">${LOGO_PILL}</span>`) + trick.map(t => cardSpan(t.c, 'p' + t.p)).join(''); }
  function paintHand() {
    const L = phase === 'play' && turn === 0 && !busy ? new Set(legalCards(hands[0], trick, lead, first, broken)) : null;
    $('#htH').innerHTML = hands[0].map(c => cardFace(c, (sel.has(c) ? 'sel' : '') + (L && !L.has(c) ? ' no' : ''), L && !L.has(c) ? 'aria-disabled="true"' : '')).join('');
  }
  function paintAll() { [0, 1, 2, 3].forEach(seat); paintMid(); paintHand(); }
  function bar(html) { $('#htBar').innerHTML = html || ''; }
  function startHand() {
    deal(); handNo++; passDir = ONE ? 3 : (handNo - 1) % 4; sel.clear();
    if (PASS && passDir < 3) { phase = 'pass'; paintAll(); passBar(); ctx.status(`Hand ${handNo}: pick 3 cards to pass ${DIRS[passDir]} to ${NAMES[passTo(0, passDir)]}.`); }
    else { phase = 'play'; beginPlay(); }
  }
  function passBar() { bar(`<button class="fb alt" id="htPass" ${sel.size === 3 ? '' : 'disabled'}>Pass ${sel.size}/3 ${DIRS[passDir]}</button>`); }
  function doPass() {
    const out = [[...sel], aiPass(hands[1]), aiPass(hands[2]), aiPass(hands[3])];
    out.forEach((cs, p) => { hands[p] = hands[p].filter(c => !cs.includes(c)); });
    const got = []; out.forEach((cs, p) => { const q = passTo(p, passDir); hands[q].push(...cs); if (q === 0) got.push(...cs); });
    hands.forEach(sortHand); sel = new Set(got); phase = 'play'; bar(''); paintAll();
    ctx.status(`You got ${got.map(c => RN[RK(c)] + ['♠', '♥', '♦', '♣'][SU(c)]).join(', ')} from ${NAMES[passTo(0, (passDir === 0 ? 1 : passDir === 1 ? 0 : 2))]}.`);
    timers.push(setTimeout(() => { sel.clear(); beginPlay(); }, 1600));
  }
  function beginPlay() { phase = 'play'; turn = hands.findIndex(h => h.includes(TWO_C)); lead = turn; trick = []; paintAll(); next(); }
  function next() {
    if (done) return; paintAll();
    if (turn === 0) { ctx.status(first && !trick.length ? 'You have the 2 of clubs: tap it to lead.' : trick.length ? 'Your turn: follow suit if you can.' : 'Your lead: tap a card.' + (broken ? '' : ' Hearts are not broken yet.')); return; }
    ctx.status(`${NAMES[turn]} is playing…`); busy = true;
    timers.push(setTimeout(() => { busy = false; play(turn, aiPlay(hands[turn], trick, first, broken, seen)); }, 520));
  }
  function play(p, c) {
    hands[p] = hands[p].filter(x => x !== c); trick.push({ p, c }); seen.add(c); if (SU(c) === 1) broken = true;
    paintAll();
    if (trick.length < 4) { turn = (p + 1) % 4; return next(); }
    const suit = SU(trick[0].c), w = trick.filter(t => SU(t.c) === suit).reduce((a, b) => RK(b.c) > RK(a.c) ? b : a).p;
    const tp = trick.reduce((s, t) => s + pts(t.c), 0); taken[w].push(...trick.map(t => t.c)); handPts[w] += tp; first = false; busy = true;
    ctx.status(`${w === 0 ? 'You take' : NAMES[w] + ' takes'} the trick${tp ? ` (+${tp})` : ''}.`);
    timers.push(setTimeout(() => { stage.querySelectorAll('.ht-mid .ck').forEach(el => el.classList.add('go' + w)); }, 700));
    timers.push(setTimeout(() => { if (done) return; trick = []; busy = false; turn = w; lead = w;
      if (!hands[0].length) return endHand(); next(); }, 1150));
  }
  function endHand() {
    const raw = taken.map(t => t.reduce((s, c) => s + pts(c), 0)); let note = '';
    const moon = raw.findIndex(x => x === 26); let add = raw.slice();
    if (moon >= 0) { add = raw.map((x, i) => i === moon ? 0 : 26); note = `${moon === 0 ? 'You shot the moon!' : NAMES[moon] + ' shot the moon!'} Everyone else gets 26.`; }
    totals = totals.map((t, i) => t + add[i]); handPts = [0, 0, 0, 0]; paintAll();
    const over = ONE || Math.max(...totals) >= TARGET;
    const rows = NAMES.map((n, i) => `<tr class="${i ? '' : 'me'}"><td>${n}</td><td>+${add[i]}</td><td><b>${totals[i]}</b></td></tr>`).join('');
    $('#htM').innerHTML = `<div class="ht-sum" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)">${note ? `<div style="margin-bottom:6px">${note}</div>` : ''}<table>${rows}</table></div>`;
    if (over) return finish();
    phase = 'between'; bar('<button class="fb alt" id="htNext">Next hand</button>'); ctx.status(`Hand ${handNo} done. Lowest score wins when someone reaches ${TARGET}.`);
  }
  function finish() {
    done = true; const lo = Math.min(...totals), win = totals.map((t, i) => t === lo ? i : -1).filter(i => i >= 0);
    const line = NAMES.map((n, i) => `${n} ${totals[i]}`).join(' · '); ctx.status('Game over · ' + line); bar('');
    timers.push(setTimeout(() => { if (win.length === 1 && win[0] === 0) ctx.win({ text: `Lowest score wins: ${line}.`, score: Math.max(1, 130 - totals[0]) });
      else if (win.includes(0)) ctx.lose({ title: 'Draw', text: `A tie for the lowest score. ${line}.` });
      else ctx.lose({ title: `${NAMES[win[0]]} won`, text: `${NAMES[win[0]]} had the lowest score. ${line}.` }); }, 1500));
  }
  stage.addEventListener('click', e => {
    if (done) return;
    if (e.target.closest('#htPass')) { if (sel.size === 3) doPass(); return; }
    if (e.target.closest('#htNext')) { bar(''); startHand(); return; }
    const el = e.target.closest('#htH .ck'); if (!el) return; const c = +el.dataset.c;
    if (phase === 'pass') { if (sel.has(c)) sel.delete(c); else if (sel.size < 3) sel.add(c); paintHand(); passBar(); return; }
    if (phase !== 'play' || turn !== 0 || busy) return;
    const L = legalCards(hands[0], trick, lead, first, broken); if (!L.includes(c)) { el.classList.add('sh'); setTimeout(() => el.classList.remove('sh'), 260); ctx.status(first && hands[0].includes(TWO_C) ? 'Lead the 2 of clubs first.' : trick.length ? 'You must follow suit.' : 'Hearts are not broken yet: lead another suit.'); return; }
    play(0, c);
  });
  startHand();
  stage._ht = { get phase() { return phase; }, get myTurn() { return phase === 'play' && turn === 0 && !busy && !done; }, get done() { return done; }, get hand() { return hands[0].slice(); }, get totals() { return totals.slice(); },
    pick() { return aiPlay(hands[0], trick, first, broken, seen); }, worst() { const L = legalCards(hands[0], trick, lead, first, broken); return L.slice().sort((a, b) => (pts(b) - pts(a)) || (RK(b) - RK(a)))[0]; }, passPick() { return aiPass(hands[0]); }, hands: () => hands };
  return { destroy() { done = true; timers.forEach(clearTimeout); } };
}

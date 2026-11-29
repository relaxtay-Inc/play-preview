
// Crazy Eights for Relaxtay Play: match the top card by suit or rank, eights are wild (you pick the new suit). First to empty their hand wins.
// 1 to 3 Relaxtay players, or 2-4 people passing one device. Scoring variants: the winner scores the cards left in the other hands.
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


const EIGHT = 6;   // rank index of the 8
export const cardPts = c => RK(c) === EIGHT ? 50 : RK(c) >= 9 && RK(c) <= 11 ? 10 : RK(c) === 12 ? 1 : RK(c) + 2;
export const playable = (c, top, suit) => RK(c) === EIGHT || SU(c) === suit || RK(c) === RK(top);
const SYM = ['♠', '♥', '♦', '♣'];
export function aiChoose(hand, top, suit, level, nextCount) {
  const L = hand.filter(c => playable(c, top, suit)); if (!L.length) return null;
  if (level === 'easy') { const n8 = L.filter(c => RK(c) !== EIGHT), pool = n8.length && Math.random() < .75 ? n8 : L; return pool[Math.random() * pool.length | 0]; }
  const cnt = s => hand.filter(c => SU(c) === s && RK(c) !== EIGHT).length;
  const non8 = L.filter(c => RK(c) !== EIGHT);
  if (non8.length) {
    // prefer a card that leaves us in our longest suit; when the next player is about to go out, prefer changing the suit
    return non8.slice().sort((a, b) => { const sa = (SU(a) !== suit && nextCount <= 2 ? 6 : 0) + cnt(SU(a)) * 2 + cardPts(a) / 10, sb = (SU(b) !== suit && nextCount <= 2 ? 6 : 0) + cnt(SU(b)) * 2 + cardPts(b) / 10; return sb - sa; })[0];
  }
  return L[0];
}
export function aiSuit(hand) { const n = [0, 1, 2, 3].map(s => hand.filter(c => SU(c) === s && RK(c) !== EIGHT).length); let b = 0; for (let s = 1; s < 4; s++) if (n[s] > n[b]) b = s; return b; }
export function mount(stage, ctx) {
  if (ctx.variant.friend) { let F = null, dead = false; import('./eights-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, { CARD_CSS, cardFace, cardSpan, cardBack, suitSvg }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-cards1: Play on 2-4 phones (eights-friend.js)
  const V = ctx.variant || {}, PP = V.pp ? V.players || 2 : 0, N = PP || (V.opp || 1) + 1, TARGET = V.target || 0, TILL = !!V.till, LEVEL = V.level || 'smart';
  const HUM = Array.from({ length: N }, (_, i) => PP ? true : i === 0);
  const NAMES = PP ? Array.from({ length: N }, (_, i) => 'Player ' + (i + 1)) : ['You', ...Array.from({ length: N - 1 }, (_, i) => N === 2 ? 'Relaxtay' : 'Relaxtay ' + (i + 1))];
  const POS = N === 2 ? ['s', 'n'] : N === 3 ? ['s', 'w', 'e'] : ['s', 'w', 'n', 'e'];
  let lastTop = -1, passes = 0, hands, stock, pile, suit, turn, done = false, busy = false, timers = [], drew = null, phase = 'play', view = 0, cover = false, totals = Array(N).fill(0), round = 0, NMC = null, dealer = -1, logLine = '';
  const later = (f, ms) => timers.push(setTimeout(() => { if (!done) f(); }, ms));
  stage.innerHTML = `<style>${CARD_CSS}
  .e8{--cw:clamp(50px,calc((100vw - 60px) / 7),70px);display:grid;grid-template-columns:1fr 2.2fr 1fr;grid-template-rows:auto 1fr auto;gap:8px;padding:12px 10px 14px}
  @media (min-width:700px){.e8{min-height:clamp(460px,calc(100vh - 250px),880px);--cw:clamp(58px,min(7.6vw,9.6vh),92px)}}
  .e8-seat .who{white-space:nowrap}@media (max-width:520px){.e8-w .who .av,.e8-e .who .av{display:none}}
  .e8-seat{display:flex;flex-direction:column;align-items:center;gap:4px;justify-content:center;text-align:center;font-size:13px;font-weight:700}
  .e8-seat .fan{display:flex;max-width:150px;flex-wrap:nowrap}.e8-seat .fan .ck{--w:22px}.e8-seat .fan .ck+.ck{margin-left:-17px}
  .e8-seat.turn .who{background:#0d1517;border-radius:999px;padding:3px 10px 3px 3px}.e8-seat.turn .who:not(:has(.av)){padding:3px 10px}
  .e8-seat .cnt{font-weight:800}.e8-seat .one{background:#fff;color:#014b54;border-radius:999px;padding:1px 8px;font-size:12px;font-weight:800}
  .e8-n{grid-column:2;grid-row:1}.e8-w{grid-column:1;grid-row:2}.e8-e{grid-column:3;grid-row:2}
  .e8-mid{grid-column:2;grid-row:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;min-height:calc(var(--cw) * 2.6)}
  .e8-piles{display:flex;gap:clamp(16px,4vw,40px);align-items:center}
  .e8-piles .ck{--w:calc(var(--cw) * 1.2)}
  .e8-stock{position:relative;border:0;background:none;padding:0;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;border-radius:10px}
  .e8-stock .ck{cursor:pointer}.e8-stock .n{position:absolute;right:-8px;top:-8px;background:#fff;color:#014b54;border-radius:999px;font-weight:800;font-size:12px;padding:2px 7px;box-shadow:0 1px 3px rgba(0,0,0,.3)}
  .e8-stock.go .ck{box-shadow:0 0 0 3px #fff,0 0 16px #fff}.e8-stock:disabled{cursor:default}
  .e8-suit{display:flex;align-items:center;gap:6px;background:#fff;color:#0d1517;border-radius:999px;padding:4px 12px 4px 8px;font-weight:800;font-size:14px;box-shadow:0 2px 6px rgba(0,0,0,.2)}
  .e8-suit svg{width:20px;height:20px}.e8-suit.r{color:#017785}
  .e8-me{grid-column:1 / 4;grid-row:3;display:flex;flex-direction:column;gap:8px;align-items:center;position:relative}
  .e8-hand{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 5px;max-width:calc(var(--cw) * 7 + 40px);min-height:calc(var(--cw) * 1.4)}
  @media (min-width:700px){.e8-hand{max-width:min(100%,calc(var(--cw) * 11 + 60px))}}
  .e8-hand.many{gap:8px 0}.e8-hand.many .ck+.ck{margin-left:calc(var(--cw) * -.28)}
  .e8-hand .ck.no{cursor:default}
  .e8-bar{display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;min-height:46px}
  .e8-pick{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
  .e8-pick button{width:64px;height:64px;border-radius:18px;border:0;background:#fff;color:#0d1517;display:grid;place-items:center;cursor:pointer;box-shadow:0 2px 0 rgba(0,0,0,.18);touch-action:manipulation}
  .e8-pick button.r{color:#017785}.e8-pick button svg{width:34px;height:34px;pointer-events:none}
  .e8-cover{position:absolute;inset:-4px;background:#014b54;border-radius:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;z-index:3;padding:14px;text-align:center}
  .e8-cover b{font-family:Gilda,Georgia,serif;font-size:22px;font-weight:400}
  .e8-sum{background:#fff;color:#0d1517;border-radius:16px;padding:10px 14px;font-weight:700;font-size:14px;box-shadow:0 2px 10px rgba(0,0,0,.25)}
  .e8-sum table{border-collapse:collapse}.e8-sum td{padding:2px 10px;text-align:right}.e8-sum td:first-child{text-align:left}.e8-sum tr.me{color:#017785}
  </style><div class="felt e8">
    ${POS.slice(1).map((p, i) => `<div class="e8-seat e8-${p}" id="es${i + 1}"></div>`).join('')}
    <div class="e8-mid" id="e8M"></div>
    <div class="e8-me"><div class="e8-seat" id="es0"></div><div class="e8-bar" id="e8Bar"></div><div class="e8-hand" id="e8H" aria-label="Your hand"></div><div id="e8Cv"></div></div></div>`;
  const $ = s => stage.querySelector(s);
  const sortHand = h => h.sort((a, b) => (RK(a) === EIGHT) - (RK(b) === EIGHT) || [0, 1, 3, 2].indexOf(SU(a)) - [0, 1, 3, 2].indexOf(SU(b)) || RK(a) - RK(b));
  const top = () => pile[pile.length - 1];
  const nm = i => PP ? `<span data-pname="${i}"><span class="nm-t">${NAMES[i]}</span></span>` : NAMES[i];
  function deal() {
    const d = shuffle(newDeck()); const k = N === 2 ? 7 : 5; hands = Array.from({ length: N }, (_, p) => sortHand(d.splice(0, k)));
    stock = d; pile = [stock.pop()]; while (RK(top()) === EIGHT) { stock.unshift(pile.pop()); shuffle(stock); pile.push(stock.pop()); }
    suit = SU(top()); drew = null; dealer = (dealer + 1) % N; turn = (dealer + 1) % N; round++; phase = 'play';
  }
  function refill() { if (stock.length || pile.length < 2) return false; const t = pile.pop(); stock = shuffle(pile); pile = [t]; logLine = 'The pile was shuffled into a new stock.'; return true; }
  // In pass-and-play the bottom seat always shows the player whose turn it is; the others rotate around the table.
  function paintSeats() { for (let pos = 0; pos < N; pos++) { const p = (view + pos) % N; const el = $('#es' + pos); if (!el) continue; const h = hands[p].length;
      el.classList.toggle('turn', turn === p && !done && phase === 'play');
      el.innerHTML = `<span class="who">${!HUM[p] ? '<span class="av">R</span>' : ''}${nm(p)}</span>${pos === 0 ? '' : `<span class="fan">${Array.from({ length: Math.min(h, 12) }, () => cardBack()).join('')}</span>`}<span class="cnt">${pos === 0 ? '' : `${h} card${h === 1 ? '' : 's'}`}${h === 1 && pos ? ' <span class="one">Last card!</span>' : ''}${TARGET ? `${pos ? ' · ' : ''}${totals[p]} pts` : ''}</span>`; } }
  function paintMid() {
    if (phase === 'sum') return;
    const t = top(); const anim = t !== lastTop; const mine = HUM[turn] && turn === view && !busy && !done && !cover && phase === 'play';
    const canDraw = mine && drew == null && (stock.length || pile.length > 1);
    $('#e8M').innerHTML = `<div class="e8-piles"><button class="e8-stock${canDraw && !hands[turn].some(c => playable(c, t, suit)) ? ' go' : ''}" id="e8Stock" aria-label="Draw a card" ${canDraw ? '' : 'disabled'}>${stock.length ? cardBack() : '<span class="ck dn" style="opacity:.25"></span>'}<span class="n">${stock.length}</span></button>${cardSpan(t, anim ? 'in' : '')}</div>
      <span class="e8-suit${suit === 1 || suit === 2 ? ' r' : ''}">${suitSvg(suit)}${RK(t) === EIGHT ? 'Eight: play ' + SNAME[suit] : 'Match ' + SNAME[suit] + ' or ' + RN[RK(t)]}</span>`;
    lastTop = t;
  }
  function paintHand() {
    const H = $('#e8H'), p = view, mine = turn === p && !busy && !done && phase === 'play' && !cover;
    const hs = hands[p]; H.classList.toggle('many', hs.length > 14);
    H.innerHTML = hs.map(c => { const ok = mine && (drew == null ? playable(c, top(), suit) : c === drew && playable(c, top(), suit)); return cardFace(c, (mine && !ok ? 'no' : '') + (drew === c ? ' sel' : ''), mine && !ok ? 'aria-disabled="true"' : ''); }).join('');
  }
  function bar(html) { $('#e8Bar').innerHTML = html || ''; }
  function paintAll() { paintSeats(); paintMid(); paintHand(); paintCover(); }
  function paintCover() { const C = $('#e8Cv'); if (!cover || done) { C.innerHTML = ''; return; }
    C.innerHTML = `<div class="e8-cover"><span>Pass the device to</span><b>${NAMES[turn]}</b><button class="fb" id="e8Show">I’m ${NAMES[turn]}: show my cards</button></div>`; }
  function statusFor() {
    if (done) return; if (phase !== 'play') return;
    if (!HUM[turn]) { ctx.status(`${NAMES[turn]} is playing…`); return; }
    if (cover) { ctx.status(`${NAMES[turn]}’s turn. Pass the device.`); return; }
    const who = PP ? NAMES[turn] + ': ' : '';
    const can = hands[turn].some(c => playable(c, top(), suit));
    if (drew != null) ctx.status(who + (playable(drew, top(), suit) ? 'You drew a card you can play. Play it or tap Pass.' : 'No luck. Tap Pass.'));
    else ctx.status(who + (can ? `Play a ${SNAME[suit].slice(0, -1)}, a ${RN[RK(top())]}, or an 8.` : TILL ? 'No match: tap the stock to draw until you can play.' : 'No match: tap the stock to draw a card.'));
  }
  function humanBar() { if (!HUM[turn] || cover || done || phase !== 'play') { if (phase === 'play') bar(''); return; }
    const noMoves = !hands[turn].some(c => playable(c, top(), suit)) && !stock.length && pile.length < 2;
    bar(drew != null ? `<button class="fb alt" id="e8Pass">Pass</button>` : noMoves ? `<button class="fb alt" id="e8Pass">Pass (no cards left to draw)</button>` : ''); }
  function next() {
    if (done) return;
    if (HUM[turn]) { if (PP && view !== turn) { cover = true; view = turn; } paintAll(); humanBar(); statusFor(); return; }
    paintAll(); bar(''); statusFor(); busy = true;
    later(() => aiTurn(), 650);
  }
  function aiTurn() {
    busy = true; const p = turn; const nextCount = hands[(p + 1) % N].length;
    let c = aiChoose(hands[p], top(), suit, LEVEL, nextCount);
    if (c == null) { // draw
      let drawn = 0;
      const drawOne = () => { if (!stock.length) refill(); if (!stock.length) { logLine = `${NAMES[p]} can’t play or draw, and passes.`; busy = false; return endTurn(p, true); }
        const k = stock.pop(); hands[p].push(k); drawn++; paintAll(); ctx.status(`${NAMES[p]} draws ${drawn === 1 ? 'a card' : drawn + ' cards'}…`);
        if (playable(k, top(), suit)) return later(() => { busy = false; playCard(p, k); }, 550);
        if (TILL) return later(drawOne, 380);
        logLine = `${NAMES[p]} drew and passed.`; later(() => { busy = false; endTurn(p); }, 450); };
      return drawOne();
    }
    busy = false; playCard(p, c);
  }
  function playCard(p, c, chosen) {
    hands[p] = hands[p].filter(x => x !== c); pile.push(c); drew = null; passes = 0;
    if (RK(c) === EIGHT) {
      if (HUM[p] && chosen == null) { phase = 'suit'; paintAll(); bar(`<div style="display:flex;flex-direction:column;align-items:center;gap:8px"><b>Pick the new suit</b><div class="e8-pick">${[0, 1, 2, 3].map(s => `<button data-suit="${s}" class="${s === 1 || s === 2 ? 'r' : ''}" aria-label="${SNAME[s]}">${suitSvg(s)}</button>`).join('')}</div></div>`); ctx.status((PP ? NAMES[p] + ': ' : '') + 'Crazy eight! Pick the new suit.'); return; }
      suit = chosen != null ? chosen : aiSuit(hands[p]); logLine = `${NAMES[p]} played an 8 and picked ${SNAME[suit]}.`;
    } else { suit = SU(c); logLine = ''; }
    if (!hands[p].length) { paintAll(); return later(() => roundOver(p), 500); }
    endTurn(p);
  }
  function endTurn(p, passed) { if (passed) passes++; if (passes >= N && !stock.length && pile.length < 2) return blocked(); phase = 'play'; drew = null; turn = (p + 1) % N; paintAll(); if (logLine && !HUM[turn]) ctx.status(logLine); later(next, HUM[turn] && logLine ? 500 : 120); }
  function blocked() { const pts = hands.map(h => h.reduce((s, c) => s + cardPts(c), 0)); const lo = Math.min(...pts); const w = pts.indexOf(lo); logLine = ''; ctx.status('Nobody can play and the stock is empty.'); later(() => roundOver(w, true), 600); }
  function roundOver(w, blk) {
    const pts = hands.map((h, i) => i === w ? 0 : h.reduce((s, c) => s + cardPts(c), 0)); const gain = pts.reduce((a, b) => a + b, 0);
    const who = w === 0 && !PP ? 'You' : NAMES[w]; if (!TARGET) return finish(w, blk ? `The game was blocked. ${who} had the fewest points in hand.` : `${who} went out first.`);
    totals[w] += gain; phase = 'sum'; cover = false; view = PP ? view : 0; paintSeats(); bar('');
    const rows = NAMES.map((n, i) => `<tr class="${i === w ? 'me' : ''}"><td>${n}</td><td>${i === w ? '+' + gain : hands[i].length + ' left'}</td><td><b>${totals[i]}</b></td></tr>`).join('');
    $('#e8M').innerHTML = `<div class="e8-sum"><div style="margin-bottom:6px">${w === 0 && !PP ? 'You' : NAMES[w]} went out! +${gain} points</div><table>${rows}</table></div>`;
    $('#e8H').innerHTML = '';
    if (Math.max(...totals) >= TARGET) { const best = totals.indexOf(Math.max(...totals)); return later(() => finish(best, `${best === 0 && !PP ? 'You' : NAMES[best]} reached ${totals[best]} points first.`), 1400); }
    bar('<button class="fb alt" id="e8Next">Next round</button>'); ctx.status(`Round ${round} done. First to ${TARGET} points wins.`);
  }
  function finish(w, text) {
    done = true; bar(''); paintSeats(); $('#e8Cv').innerHTML = '';
    const line = TARGET ? ' ' + NAMES.map((n, i) => `${n} ${totals[i]}`).join(' · ') + '.' : '';
    ctx.status('Game over · ' + text);
    later2(() => { if (PP) ctx.win({ title: `${NAMES[w]} won!`, text: text + line });
      else if (w === 0) ctx.win({ text: text + line, score: TARGET ? totals[0] : Math.max(1, hands.reduce((s, h, i) => s + (i ? h.reduce((a, c) => a + cardPts(c), 0) : 0), 0)) });
      else ctx.lose({ title: `${NAMES[w]} won`, text: text + line }); }, 1100);
  }
  const later2 = (f, ms) => timers.push(setTimeout(f, ms));
  function humanDraw() {
    const p = turn; if (!HUM[p] || busy || drew != null || cover || phase !== 'play') return;
    if (!stock.length) refill(); if (!stock.length) return;
    const k = stock.pop(); hands[p].push(k);
    if (TILL && !playable(k, top(), suit)) { paintAll(); if (!stock.length && pile.length < 2) { drew = k; paintAll(); humanBar(); ctx.status('No cards left to draw. Tap Pass.'); return; } ctx.status('No match yet: tap the stock again.'); return; }
    if (TILL) { paintAll(); humanBar(); statusFor(); return; }
    drew = k; paintAll(); humanBar(); statusFor();
  }
  stage.addEventListener('click', e => {
    if (done) return;
    if (e.target.closest('#e8Show')) { cover = false; paintAll(); humanBar(); statusFor(); return; }
    if (e.target.closest('#e8Next')) { bar(''); deal(); view = PP ? turn : 0; cover = PP; next(); return; }
    const sb = e.target.closest('[data-suit]'); if (sb && phase === 'suit') { const p = turn; suit = +sb.dataset.suit; phase = 'play'; bar(''); logLine = PP ? `${NAMES[p]} played an 8 and picked ${SNAME[suit]}.` : ''; if (!hands[p].length) { paintAll(); return later(() => roundOver(p), 500); } return endTurn(p); }
    if (e.target.closest('#e8Stock')) return humanDraw();
    if (e.target.closest('#e8Pass')) { if (!HUM[turn] || cover) return; drew = null; bar(''); const nd = !stock.length && pile.length < 2; logLine = PP ? `${NAMES[turn]} passed.` : ''; return endTurn(turn, nd); }
    const el = e.target.closest('#e8H .ck'); if (!el || phase !== 'play' || !HUM[turn] || turn !== view || busy || cover) return; const c = +el.dataset.c;
    const ok = drew == null ? playable(c, top(), suit) : c === drew && playable(c, top(), suit);
    if (!ok) { el.classList.add('sh'); setTimeout(() => el.classList.remove('sh'), 260); ctx.status(drew != null ? 'You can only play the card you just drew, or tap Pass.' : `That doesn’t match. Play a ${SNAME[suit].slice(0, -1)}, a ${RN[RK(top())]}, or an 8.`); return; }
    bar(''); playCard(turn, c);
  });
  if (PP) import('../names.js' + new URL(import.meta.url).search).then(m => { if (done) return; NMC = m.players(stage, { game: 'eights', variant: V.id, seats: NAMES.map((n, i) => ({ name: n, label: 'Player ' + (i + 1), color: ['#017785', '#0d1517', '#8a9599', '#ffffff'][i] })), onNames: n => { n.forEach((x, i) => NAMES[i] = x); paintAll(); statusFor(); } }); });
  deal(); view = PP ? turn : 0; cover = false; next();
  stage._e8 = { get turn() { return turn; }, get view() { return view; }, get cover() { return cover; }, get phase() { return phase; }, get done() { return done; }, get busy() { return busy; }, get drew() { return drew; },
    hands: () => hands, top: () => top(), get suit() { return suit; }, get stock() { return stock.length; }, get totals() { return totals.slice(); },
    pick() { return aiChoose(hands[turn], top(), suit, 'smart', hands[(turn + 1) % N].length); }, bestSuit() { return aiSuit(hands[turn]); } };
  return { destroy() { done = true; if (NMC && NMC.destroy) NMC.destroy(); timers.forEach(clearTimeout); } };
}

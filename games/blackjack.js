
// Blackjack for Relaxtay Play: you against the Relaxtay dealer, with play chips only (no money, nothing to buy).
// Get closer to 21 than the dealer without going over. Blackjack pays 3 to 2. Finish with more chips than you started.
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


const val = c => { const r = RK(c); return r === 12 ? 11 : r >= 8 ? 10 : r + 2; };
export function total(cards) { let t = 0, a = 0; for (const c of cards) { t += val(c); if (RK(c) === 12) a++; } while (t > 21 && a) { t -= 10; a--; } return { t, soft: a > 0 }; }
const isBJ = h => h.cards.length === 2 && !h.split && total(h.cards).t === 21;
// Basic strategy (dealer stands on soft 17, double after split allowed). up = dealer up-card value 2..11.
export function advise(h, up, canDouble, canSplit) {
  const { t, soft } = total(h.cards);
  if (canSplit) { const r = val(h.cards[0]);
    if (r === 11 || r === 8) return 'split';
    if (r === 9 && ![7, 10, 11].includes(up)) return 'split';
    if ((r === 7 || r === 3 || r === 2) && up <= 7) return 'split';
    if (r === 6 && up <= 6) return 'split';
    if (r === 4 && (up === 5 || up === 6)) return 'split'; }
  if (soft) {
    if (t >= 20) return 'stand';
    if (t === 19) return up === 6 && canDouble ? 'double' : 'stand';
    if (t === 18) { if (up >= 2 && up <= 6) return canDouble ? 'double' : 'stand'; return up >= 9 ? 'hit' : 'stand'; }
    if (t === 17) return up >= 3 && up <= 6 && canDouble ? 'double' : 'hit';
    if (t >= 15) return up >= 4 && up <= 6 && canDouble ? 'double' : 'hit';
    return up >= 5 && up <= 6 && canDouble ? 'double' : 'hit';
  }
  if (t >= 17) return 'stand';
  if (t >= 13) return up <= 6 ? 'stand' : 'hit';
  if (t === 12) return up >= 4 && up <= 6 ? 'stand' : 'hit';
  if (t === 11) return canDouble ? 'double' : 'hit';
  if (t === 10) return up <= 9 && canDouble ? 'double' : 'hit';
  if (t === 9) return up >= 3 && up <= 6 && canDouble ? 'double' : 'hit';
  return 'hit';
}
const CHIPS = [5, 10, 25, 50];
const chipSvg = (v, sz = 52) => { const col = { 5: ['#fff', '#017785'], 10: ['#017785', '#fff'], 25: ['#0d1517', '#fff'], 50: ['#8a9599', '#fff'] }[v] || ['#fff', '#017785'];
  return `<svg viewBox="0 0 52 52" width="${sz}" height="${sz}" aria-hidden="true"><circle cx="26" cy="26" r="25" fill="${col[0]}" stroke="rgba(0,0,0,.25)"/><circle cx="26" cy="26" r="19" fill="none" stroke="${col[1]}" stroke-width="3" stroke-dasharray="7 5"/><circle cx="26" cy="26" r="14" fill="${col[0]}" stroke="${col[1]}" stroke-width="1.5"/><text x="26" y="31" text-anchor="middle" font-family="Manrope,system-ui,sans-serif" font-weight="800" font-size="14" fill="${col[1]}">${v}</text></svg>`; };
export function mount(stage, ctx) {
  if (ctx.variant.friend) { let F = null, dead = false; import('./blackjack-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, { CARD_CSS, cardFace, cardSpan, cardBack, LOGO_PILL, total, advise, chipSvg }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-blackjack: play on several phones (blackjack-friend.js)
  const V = ctx.variant || {}, DECKS = V.decks || 1, H17 = !!V.h17, HANDS = V.hands || 10, START = V.start || 100, GOAL = V.goal || 0, TIPS = !!V.tips, TWO = !!V.two;
  const NP = TWO ? 2 : 1, PN = TWO ? ['Player 1', 'Player 2'] : ['You'];
  let shoe = [], dealer = [], seats, cur = 0, ph = 'bet', handNo = 0, done = false, busy = false, timers = [], NMC = null, lastBet = [10, 10], betting = 0, msg = '';
  seats = PN.map(() => ({ chips: START, bet: 0, hands: [] }));
  const later = (f, ms) => timers.push(setTimeout(() => { if (!done) f(); }, ms));
  stage.innerHTML = `<style>${CARD_CSS}
  .bj{--cw:clamp(52px,calc((100vw - 60px) / 6.2),78px);display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:10px;padding:14px 10px 16px;min-height:clamp(470px,calc(100vh - 240px),900px)}
  @media (min-width:700px){.bj{--cw:clamp(70px,9.2vw,104px);padding:18px 18px 20px}}
  @media (min-width:700px) and (max-height:900px){.bj{--cw:clamp(62px,min(9vw,11vh),96px);gap:6px}}
  .bj-top{display:flex;justify-content:space-between;align-items:center;width:100%;gap:8px;font-weight:800;font-size:14px}
  .bj-top .pill{background:rgba(0,0,0,.28);border-radius:999px;padding:6px 12px;white-space:nowrap}
  .bj-row{display:flex;justify-content:center;align-items:flex-end;gap:14px;flex-wrap:wrap;width:100%}
  .bj-hand{display:flex;flex-direction:column;align-items:center;gap:6px;padding:6px 8px 8px;border-radius:18px;transition:background .2s,box-shadow .2s}
  .bj-hand.on{background:rgba(255,255,255,.14);box-shadow:0 0 0 2px #fff}
  .bj-cards{display:flex;min-height:calc(var(--cw) * 1.4)}.bj-cards .ck{--w:var(--cw);cursor:default}.bj-cards .ck+.ck{margin-left:calc(var(--cw) * -.52)}
  .bj-tot{background:#fff;color:#0d1517;border-radius:999px;padding:3px 12px;font-weight:800;font-size:15px;min-width:44px;text-align:center;box-shadow:0 1px 3px rgba(0,0,0,.25)}
  .bj-tot.bust{background:#0d1517;color:#fff}.bj-tot.bjk{background:#fff;color:#017785}
  .bj-res{font-weight:800;font-size:13px;letter-spacing:.02em;text-transform:uppercase;min-height:18px}
  .bj-mid{display:flex;flex-direction:column;align-items:center;gap:8px;min-height:64px;justify-content:center}
  .bj-bet{display:flex;align-items:center;gap:10px;font-weight:800}
  .bj-chips{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
  .bj-chip{border:0;background:none;padding:0;border-radius:50%;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;box-shadow:0 3px 0 rgba(0,0,0,.22);transition:transform .12s;width:58px;height:58px}
  .bj-chip svg{width:58px;height:58px;display:block;pointer-events:none}.bj-chip:active{transform:translateY(2px)}.bj-chip:disabled{opacity:.35;cursor:default}
  @media (min-width:700px){.bj-chip,.bj-chip svg{width:66px;height:66px}}
  .bj-stack{position:relative;width:52px;height:52px;border-radius:50%;box-shadow:inset 0 0 0 2px rgba(255,255,255,.5)}.bj-stack svg{position:absolute;left:0}
  .bj-seat{font-weight:800;font-size:14px;display:flex;align-items:center;gap:8px}
  .bj-seat .cnt{background:#fff;color:#014b54;border-radius:999px;padding:3px 10px}
  .bj-tip{background:#0d1517;color:#fff;border-radius:999px;padding:5px 12px;font-weight:800;font-size:13px}
  .felt .fb.tipme{box-shadow:0 0 0 3px #0d1517,0 0 0 6px #fff}
  </style><div class="felt bj">
    <div class="bj-top"><span class="pill" id="bjInfo"></span><span class="pill" id="bjShoe"></span></div>
    <div class="who"><span class="av">R</span>Relaxtay dealer</div>
    <div class="bj-row" id="bjD"></div>
    <div class="bj-mid" id="bjMid"></div>
    <div class="bj-row" id="bjP"></div>
    <div class="btnrow" id="bjBar"></div>
  </div>`;
  const $ = s => stage.querySelector(s);
  function newShoe() { shoe = []; for (let i = 0; i < DECKS; i++) shoe.push(...newDeck()); shuffle(shoe); }
  newShoe();
  const draw = () => { if (shoe.length < 1) newShoe(); return shoe.pop(); };
  const upVal = () => val(dealer[0]);
  const hand = () => seats[cur].hands[seats[cur].hi];
  const canDouble = (s, h) => h.cards.length === 2 && s.chips >= h.bet && !(h.split && h.ace);
  const canSplit = (s, h) => h.cards.length === 2 && s.hands.length === 1 && val(h.cards[0]) === val(h.cards[1]) && s.chips >= h.bet;
  function totTag(cards, extra = '') { const { t, soft } = total(cards); const bj = extra === 'bj';
    return `<span class="bj-tot${t > 21 ? ' bust' : ''}${bj ? ' bjk' : ''}">${bj ? 'Blackjack' : t > 21 ? 'Bust ' + t : (soft && t < 21 ? 'Soft ' : '') + t}</span>`; }
  function paint() {
    const hn = ph === 'bet' ? handNo + 1 : Math.max(1, handNo); const info = GOAL ? `Hand ${hn} · goal ${GOAL} chips` : `Hand ${hn} of ${HANDS}`;
    $('#bjInfo').textContent = info; $('#bjShoe').textContent = DECKS > 1 ? `${DECKS}-deck shoe` : 'One deck';
    const hide = ph !== 'dealer' && ph !== 'result';
    $('#bjD').innerHTML = dealer.length ? `<div class="bj-hand"><div class="bj-cards">${dealer.map((c, i) => i === 1 && hide ? cardBack() : cardSpan(c)).join('')}</div>${hide ? `<span class="bj-tot">${val(dealer[0]) === 11 ? 'A' : val(dealer[0])}</span>` : totTag(dealer, dealer.length === 2 && total(dealer).t === 21 ? 'bj' : '')}</div>` : `<span class="rlogo"></span>`;
    $('#bjP').innerHTML = seats.map((s, si) => {
      const nm = TWO ? `<span data-pname="${si}"><span class="nm-t">${PN[si]}</span></span>` : 'You';
      const head = `<div class="bj-seat">${nm}<span class="cnt" id="bjC${si}">${s.chips} chips</span></div>`;
      const hs = s.hands.length ? s.hands.map((h, hi) => `<div class="bj-hand${ph === 'play' && si === cur && hi === s.hi ? ' on' : ''}" data-s="${si}" data-h="${hi}"><div class="bj-res">${h.res || (h.bet ? 'Bet ' + h.bet : '')}</div><div class="bj-cards">${h.cards.map(c => cardSpan(c)).join('')}</div>${totTag(h.cards, isBJ(h) ? 'bj' : '')}</div>`).join('')
        : `<div class="bj-hand${ph === 'bet' && si === betting ? ' on' : ''}"><div class="bj-res">${s.bet ? 'Bet ' + s.bet : 'No bet yet'}</div><div class="bj-stack">${stack(s.bet)}</div></div>`;
      return `<div style="display:flex;flex-direction:column;align-items:center;gap:6px">${head}<div class="bj-row" style="gap:8px">${hs}</div></div>`;
    }).join('');
    $('#bjMid').innerHTML = msg ? `<span class="bub">${msg}</span>` : '';
    bar();
  }
  function stack(n) { const out = []; let left = n; for (const v of [50, 25, 10, 5]) while (left >= v && out.length < 6) { out.push(v); left -= v; } return out.map((v, i) => `<span style="top:${-i * 5}px;position:absolute">${chipSvg(v)}</span>`).join(''); }
  function bar() {
    const B = $('#bjBar');
    if (done) { B.innerHTML = ''; return; }
    if (ph === 'bet') { const s = seats[betting];
      B.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;gap:10px"><div class="bj-chips">${CHIPS.map(v => `<button class="bj-chip" data-chip="${v}" aria-label="Bet ${v}" ${s.chips - s.bet < v ? 'disabled' : ''}>${chipSvg(v)}</button>`).join('')}</div>
        <div class="btnrow"><button class="fb" id="bjClr" ${s.bet ? '' : 'disabled'}>Clear</button><button class="fb" id="bjSame" ${lastBet[betting] <= s.chips ? '' : 'disabled'}>Bet ${Math.min(lastBet[betting], s.chips)}</button><button class="fb alt" id="bjDeal" ${s.bet ? '' : 'disabled'}>${hasNext() ? 'Next player' : 'Deal'}</button></div></div>`; return; }
    if (ph === 'play') { const s = seats[cur], h = hand(); const cd = canDouble(s, h), cs = canSplit(s, h);
      const tip = TIPS ? advise(h, upVal(), cd, cs) : null;
      B.innerHTML = `${tip ? `<span class="bj-tip" style="flex-basis:100%;text-align:center;max-width:max-content;margin:0 auto">Tip: ${tip === 'split' ? 'Split' : tip === 'double' ? 'Double' : tip === 'hit' ? 'Hit' : 'Stand'}</span>` : ''}<button class="fb alt${tip === 'hit' ? ' tipme' : ''}" id="bjHit">Hit</button><button class="fb alt${tip === 'stand' ? ' tipme' : ''}" id="bjStand">Stand</button><button class="fb${tip === 'double' ? ' tipme' : ''}" id="bjDbl" ${cd && !busy ? '' : 'disabled'}>Double</button><button class="fb${tip === 'split' ? ' tipme' : ''}" id="bjSplit" ${cs && !busy ? '' : 'disabled'}>Split</button>`; return; }
    if (ph === 'result') { B.innerHTML = `<button class="fb alt" id="bjNext">Next hand</button>`; return; }
    B.innerHTML = '';
  }
  function betStatus() { const s = seats[betting]; ctx.status(`${TWO ? PN[betting] + ': t' : 'T'}ap chips to bet (you have ${s.chips}), then tap ${hasNext() ? 'Next player' : 'Deal'}.`); }
  function startBet() { ph = 'bet'; betting = -1; dealer = []; seats.forEach(s => { s.hands = []; s.bet = 0; }); msg = TWO ? '' : 'Blackjack pays 3 to 2 · ' + (H17 ? 'dealer hits soft 17' : 'dealer stands on 17'); nextBettor(); }
  const hasNext = () => { for (let i = betting + 1; i < NP; i++) if (seats[i].chips >= 5) return true; return false; };
  function nextBettor() { betting++; while (betting < NP && seats[betting].chips < 5) betting++; if (betting < NP) { paint(); betStatus(); return true; } return false; }
  function deal() {
    if (shoe.length < Math.max(15, DECKS * 52 * 0.25)) { newShoe(); msg = 'New shuffled shoe'; }
    handNo++; ph = 'deal'; busy = true; dealer = [];
    seats.forEach((s, i) => { s.hands = s.bet ? [{ cards: [], bet: s.bet, res: '' }] : []; s.hi = 0; if (s.bet) lastBet[i] = s.bet; s.chips -= s.bet; });
    const order = []; for (let r = 0; r < 2; r++) { seats.forEach((s, i) => { if (s.hands.length) order.push(i); }); order.push(-1); }
    let k = 0; paint();
    const step = () => { if (k >= order.length) return afterDeal(); const who = order[k++]; if (who < 0) dealer.push(draw()); else seats[who].hands[0].cards.push(draw()); paint(); later(step, 260); };
    step();
  }
  function afterDeal() {
    busy = false; const up = upVal();
    if ((up === 11 || up === 10) && total(dealer).t === 21) { ph = 'dealer'; msg = 'Relaxtay has blackjack'; paint(); return later(settle, 900); }
    cur = -1; nextSeat();
  }
  function nextSeat() {
    cur++; while (cur < NP && !seats[cur].hands.length) cur++;
    if (cur >= NP) return dealerPlay();
    const s = seats[cur]; s.hi = 0;
    if (isBJ(s.hands[0])) { s.hands[0].res = 'Blackjack!'; s.hands[0].done = true; paint(); return later(nextSeat, 700); }
    ph = 'play'; msg = ''; paint(); playStatus();
  }
  function playStatus() { const h = hand(); const t = total(h.cards).t; ctx.status(`${TWO ? PN[cur] + ': ' : ''}${seats[cur].hands.length > 1 ? `hand ${seats[cur].hi + 1} · ` : ''}you have ${t}. Hit for another card or Stand.`); }
  function nextHand() { const s = seats[cur]; s.hi++;
    if (s.hi < s.hands.length) { const h = hand(); if (h.cards.length < 2) h.cards.push(draw()); if (h.ace) { h.done = true; paint(); return later(nextHand, 600); } if (total(h.cards).t === 21) { paint(); return later(nextHand, 600); } paint(); playStatus(); return; }
    ph = 'wait'; paint(); later(nextSeat, 350); }
  function act(a) {
    if (ph !== 'play' || busy || done) return; const s = seats[cur], h = hand();
    if (a === 'hit') { h.cards.push(draw()); const t = total(h.cards).t; if (t > 21) { h.res = 'Bust'; paint(); ctx.status('Bust: over 21.'); busy = true; return later(() => { busy = false; nextHand(); }, 700); }
      if (t === 21) { paint(); busy = true; return later(() => { busy = false; nextHand(); }, 500); } paint(); playStatus(); return; }
    if (a === 'stand') { paint(); return nextHand(); }
    if (a === 'double') { if (!canDouble(s, h)) return; s.chips -= h.bet; h.bet *= 2; h.res = 'Doubled ' + h.bet; h.cards.push(draw()); if (total(h.cards).t > 21) h.res = 'Bust'; paint(); busy = true; return later(() => { busy = false; nextHand(); }, 750); }
    if (a === 'split') { if (!canSplit(s, h)) return; s.chips -= h.bet; const ace = RK(h.cards[0]) === 12; const h2 = { cards: [h.cards.pop()], bet: h.bet, res: '', split: true, ace }; h.split = true; h.ace = ace; s.hands.push(h2); h.cards.push(draw()); paint();
      if (ace) { h.done = true; busy = true; return later(() => { busy = false; nextHand(); }, 650); }
      if (total(h.cards).t === 21) { busy = true; return later(() => { busy = false; nextHand(); }, 500); }
      playStatus(); }
  }
  function dealerPlay() {
    ph = 'dealer'; busy = true; paint();
    const live = seats.some(s => s.hands.some(h => total(h.cards).t <= 21 && !isBJ(h)));
    ctx.status('Relaxtay turns over the hidden card…');
    const step = () => { const { t, soft } = total(dealer); if (live && (t < 17 || (t === 17 && soft && H17))) { dealer.push(draw()); paint(); ctx.status(`Relaxtay has ${total(dealer).t}…`); return later(step, 650); } later(settle, 500); };
    later(step, 700);
  }
  function settle() {
    busy = false; ph = 'result'; const d = total(dealer).t, dBJ = dealer.length === 2 && d === 21; const lines = [];
    seats.forEach((s, si) => { let net = 0; s.hands.forEach(h => { const t = total(h.cards).t, bj = isBJ(h); let pay = 0;
      if (t > 21) { h.res = 'Bust · -' + h.bet; pay = 0; }
      else if (bj && !dBJ) { pay = h.bet + Math.floor(h.bet * 1.5); h.res = 'Blackjack +' + Math.floor(h.bet * 1.5); }
      else if (dBJ && !bj) { h.res = 'Lose · -' + h.bet; }
      else if (bj && dBJ) { pay = h.bet; h.res = 'Push'; }
      else if (d > 21 || t > d) { pay = h.bet * 2; h.res = 'Win +' + h.bet; }
      else if (t === d) { pay = h.bet; h.res = 'Push'; }
      else h.res = 'Lose · -' + h.bet;
      s.chips += pay; net += pay - h.bet; });
      if (s.hands.length) lines.push(`${TWO ? PN[si] + ' ' : ''}${net > 0 ? 'won ' + net : net < 0 ? 'lost ' + (-net) : 'pushed'}`); });
    msg = (d > 21 ? 'Relaxtay busts!' : `Relaxtay has ${dBJ ? 'blackjack' : d}`) + ' · ' + (TWO ? lines.join(', ') : 'you ' + lines[0]);
    paint(); ctx.status(`Hand ${handNo} done.`);
    const broke = seats.every(s => s.chips < 5);
    if (!TWO && GOAL && seats[0].chips >= GOAL) return later(finish, 1300);
    if (broke || handNo >= (GOAL ? (V.maxHands || 30) : HANDS)) return later(finish, 1300);
  }
  function finish() {
    done = true; ph = 'over'; paint(); const s0 = seats[0];
    if (TWO) { const [a, b] = seats.map(s => s.chips); const line = `${PN[0]} ${a} · ${PN[1]} ${b} chips`; ctx.status('Game over · ' + line);
      if (a === b) ctx.lose({ title: 'Draw', text: `Same number of chips. ${line}.` }); else ctx.win({ text: `${a > b ? PN[0] : PN[1]} wins with the most chips. ${line}.`, title: `${a > b ? PN[0] : PN[1]} won!` }); return; }
    ctx.status(`Game over · you have ${s0.chips} chips`);
    if (GOAL) { if (s0.chips >= GOAL) ctx.win({ text: `You reached ${s0.chips} chips in ${handNo} hands.`, score: s0.chips }); else ctx.lose({ title: 'Out of hands', text: `You finished with ${s0.chips} chips. The goal was ${GOAL}.` }); return; }
    if (s0.chips > START) ctx.win({ text: `You finished ${HANDS} hands with ${s0.chips} chips (started with ${START}).`, score: s0.chips });
    else if (s0.chips === START) ctx.lose({ title: 'Draw', text: `You finished even with ${START} chips.` });
    else ctx.lose({ title: 'Relaxtay won', text: s0.chips < 5 ? 'You ran out of chips.' : `You finished with ${s0.chips} chips (started with ${START}).` });
  }
  stage.addEventListener('click', e => {
    if (done) return; const t = e.target.closest('button'); if (!t) return;
    if (ph === 'bet') { const s = seats[betting];
      if (t.dataset.chip) { const v = +t.dataset.chip; if (s.chips - s.bet >= v) { s.bet += v; paint(); betStatus(); } return; }
      if (t.id === 'bjClr') { s.bet = 0; paint(); betStatus(); return; }
      if (t.id === 'bjSame') { s.bet = Math.min(lastBet[betting], s.chips); paint(); betStatus(); return; }
      if (t.id === 'bjDeal' && s.bet) { if (hasNext()) { nextBettor(); return; } deal(); } return; }
    if (t.id === 'bjHit') return act('hit'); if (t.id === 'bjStand') return act('stand'); if (t.id === 'bjDbl') return act('double'); if (t.id === 'bjSplit') return act('split');
    if (t.id === 'bjNext' && ph === 'result') startBet();
  });
  if (TWO) import('../names.js' + new URL(import.meta.url).search).then(m => { if (done) return; NMC = m.players(stage, { game: 'blackjack', variant: V.id, seats: [{ name: PN[0], label: 'Left seat', color: '#017785' }, { name: PN[1], label: 'Right seat', color: '#0d1517' }], onNames: n => { PN[0] = n[0]; PN[1] = n[1]; paint(); if (ph === 'bet') betStatus(); } }); });
  startBet();
  stage._bj = { get ph() { return ph; }, get busy() { return busy; }, get done() { return done; }, get seats() { return seats; }, get cur() { return cur; }, get betting() { return betting; }, get dealer() { return dealer.slice(); }, get handNo() { return handNo; },
    advise() { const s = seats[cur], h = hand(); if (!h) return null; return advise(h, upVal(), canDouble(s, h), canSplit(s, h)); }, rig(cards) { shoe.push(...cards.slice().reverse()); } };
  return { destroy() { done = true; if (NMC && NMC.destroy) NMC.destroy(); timers.forEach(clearTimeout); } };
}

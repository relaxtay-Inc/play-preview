
// Spades for Relaxtay Play: four players in two teams. You and your partner (across the table) against Relaxtay 1 and Relaxtay 3.
// Everyone bids how many tricks they will take; spades always beat other suits. Make your team's bid: 10 points a trick, extra tricks are bags.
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


export const trickWinner = tr => { const lead = SU(tr[0].c); let w = tr[0]; for (const t of tr.slice(1)) { const s = SU(t.c), ws = SU(w.c);
  if (s === ws && RK(t.c) > RK(w.c)) w = t; else if (s === 0 && ws !== 0) w = t; } return w; };
export function legal(hand, trick, broken) {
  if (!trick.length) { const non = hand.filter(c => SU(c) !== 0); return broken || !non.length ? hand : non; }
  const f = hand.filter(c => SU(c) === SU(trick[0].c)); return f.length ? f : hand;
}
// how many tricks a hand should win (used for Relaxtay's bids and your suggestion)
export function estimate(hand) {
  const by = [0, 1, 2, 3].map(s => hand.filter(c => SU(c) === s).map(RK).sort((a, b) => b - a)); let t = 0; const sp = by[0];
  if (sp.includes(12)) t += 1; if (sp.includes(11)) t += sp.length >= 2 ? 1 : .3; if (sp.includes(10)) t += sp.length >= 3 ? .8 : .2; if (sp.includes(9) && sp.length >= 4) t += .5;
  t += Math.max(0, sp.length - 3) * .85;
  for (let s = 1; s < 4; s++) { const a = by[s], n = a.length;
    if (a.includes(12)) t += n <= 5 ? 1 : .6; if (a.includes(11)) t += n >= 2 && n <= 4 ? .85 : n === 1 ? .2 : .45; if (a.includes(10) && n >= 3 && n <= 4 && (a.includes(11) || a.includes(12))) t += .4;
    if (sp.length >= 2) { if (n === 0) t += Math.min(sp.length - 1, 2) * .7; else if (n === 1 && !a.includes(12)) t += .45; } }
  return t;
}
export function aiBid(hand, allowNil, level) {
  const e = estimate(hand); const sp = hand.filter(c => SU(c) === 0).map(RK);
  if (allowNil && level !== 'easy' && e < 1.1 && sp.length <= 3 && !sp.some(r => r >= 10) && hand.filter(c => RK(c) >= 11).length <= 1) return 0;
  let b = Math.round(e + .3); if (level === 'easy') b = Math.round(e + (Math.random() - .5) * 2); return Math.max(1, Math.min(13, b));
}
export function aiPlay(p, hand, trick, broken, bids, taken, seen, level) {
  const L = legal(hand, trick, broken); if (L.length === 1) return L[0];
  const lo = a => a.slice().sort((x, y) => RK(x) - RK(y)), hi = a => a.slice().sort((x, y) => RK(y) - RK(x));
  if (level === 'easy' && Math.random() < .45) return L[Math.random() * L.length | 0];
  const part = (p + 2) % 4, myNil = bids[p] === 0, partNil = bids[part] === 0;
  const teamBid = (bids[p] || 0) + (bids[part] || 0), teamTook = taken[p] + taken[part] - (myNil ? taken[p] : 0) - (partNil ? taken[part] : 0);
  const need = teamBid - teamTook > 0;
  const higherOut = c => { for (let r = RK(c) + 1; r <= 12; r++) { const k = SU(c) * 13 + r; if (!seen.has(k) && !hand.includes(k)) return true; } return false; };
  const discard = () => { const non = L.filter(c => SU(c) !== 0); const pool = non.length ? non : L; // lowest card, from the shortest side suit
    return pool.slice().sort((a, b) => RK(a) - RK(b) || hand.filter(x => SU(x) === SU(a)).length - hand.filter(x => SU(x) === SU(b)).length)[0]; };
  if (!trick.length) {   // leading
    if (myNil) return lo(L)[0];
    const tops = L.filter(c => SU(c) !== 0 && !higherOut(c)); if (tops.length && need) return tops[0];
    if (need && broken) { const sp = L.filter(c => SU(c) === 0); if (sp.length && !higherOut(hi(sp)[0])) return hi(sp)[0]; }
    const side = [1, 2, 3].map(s => L.filter(c => SU(c) === s)).filter(a => a.length).sort((a, b) => a.length - b.length);
    if (side.length) return lo(side[0])[0];
    return lo(L)[0];
  }
  const w = trickWinner(trick), last = trick.length === 3, partnerWins = w.p === part;
  const beats = L.filter(c => trickWinner([...trick, { p, c }]).p === p);
  if (myNil) { const under = L.filter(c => !beats.includes(c)); return under.length ? hi(under)[0] : lo(L)[0]; }
  if (partNil && partnerWins && beats.length) return last ? lo(beats)[0] : hi(beats)[0];   // cover the partner's nil
  if (partnerWins && (last || !higherOut(w.c) || SU(w.c) === 0 && SU(trick[0].c) !== 0)) return SU(L[0]) === SU(trick[0].c) ? lo(L)[0] : discard();
  if (beats.length && (need || !partnerWins && taken[(p + 1) % 4] + taken[(p + 3) % 4] < (bids[(p + 1) % 4] || 0) + (bids[(p + 3) % 4] || 0))) {
    const following = SU(beats[0]) === SU(trick[0].c);
    if (following && !last) { const safe = beats.filter(c => !higherOut(c)); if (safe.length) return lo(safe)[0]; }
    return lo(beats)[0];
  }
  return SU(L[0]) === SU(trick[0].c) ? lo(L)[0] : discard();
}
export function mount(stage, ctx) {
  if (ctx.variant.friend) { let F = null, dead = false; import('./spades-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, { CARD_CSS, cardFace, cardSpan, cardBack, LOGO_PILL }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev-20261108: Play on 2-4 phones (spades-friend.js)
  const V = ctx.variant || {}, TARGET = V.target || 200, ONE = !!V.one, NIL = V.nil !== false, LEVEL = V.level || 'smart', PPN = V.humans || 0;
  const HUM = [true, PPN >= 4, PPN >= 2, PPN >= 4];
  const NAMES = PPN ? (PPN >= 4 ? ['Player 1', 'Player 2', 'Player 3', 'Player 4'] : ['Player 1', 'Relaxtay 1', 'Player 2', 'Relaxtay 3']) : ['You', 'Relaxtay 1', 'Partner', 'Relaxtay 3'];
  const TEAM = PPN >= 4 ? [`${NAMES[0]} & ${NAMES[2]}`, `${NAMES[1]} & ${NAMES[3]}`] : PPN ? [`${NAMES[0]} & ${NAMES[2]}`, 'Relaxtay'] : ['You & Partner', 'Relaxtay 1 & 3'];
  const teamName = t => PPN >= 4 ? `${NAMES[t]} & ${NAMES[t + 2]}` : PPN ? (t ? 'Relaxtay' : `${NAMES[0]} & ${NAMES[2]}`) : TEAM[t];
  let hands, bids, taken, trick, turn, lead, broken, seen, phase = 'bid', dealer = 3, handNo = 0, score = [0, 0], bags = [0, 0], done = false, busy = false, timers = [], view = 0, cover = false, NMC = null, last = null;
  const later = (f, ms) => timers.push(setTimeout(() => { if (!done) f(); }, ms));
  stage.innerHTML = `<style>${CARD_CSS}
  .sp{--cw:clamp(48px,calc((100vw - 60px) / 7),66px);display:grid;grid-template-columns:1fr 2.2fr 1fr;grid-template-rows:auto auto 1fr auto;gap:8px;padding:12px 10px 14px;--mw:var(--cw)}
  @media (min-width:700px){.sp{min-height:clamp(460px,calc(100vh - 250px),880px);--mw:calc(var(--cw) * 1.3);--cw:clamp(52px,calc((min(100vw,1100px) - 120px) / 13.4),78px)}}
  @media (min-width:700px) and (max-height:900px){.sp{--cw:clamp(46px,7.2vh,66px);--mw:var(--cw);gap:4px;padding-top:8px;min-height:0}.sp-mid{min-height:calc(var(--mw)*3.1)}}
  .sp-score{grid-column:1 / 4;grid-row:1;display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
  .sp-team{background:rgba(0,0,0,.26);border-radius:14px;padding:5px 12px;font-size:13px;font-weight:700;display:flex;gap:7px;align-items:baseline;white-space:nowrap}.sp-team .bg{opacity:.75}
  @media (max-width:520px){.sp-team{font-size:12px;padding:4px 9px;gap:5px}.sp-team b{font-size:16px}.sp{gap:6px;padding-top:10px}}
  .sp-team b{font-size:18px}.sp-team.us{background:#fff;color:#014b54}
  .sp-seat{display:flex;flex-direction:column;align-items:center;gap:4px;justify-content:center;text-align:center;font-size:13px;font-weight:700}
  .sp-seat .who{white-space:nowrap}@media (max-width:520px){.sp-w .who .av,.sp-e .who .av{display:none}}
  .sp-seat .fan{display:flex}.sp-seat .fan .ck{--w:22px}.sp-seat .fan .ck+.ck{margin-left:-17px}
  .sp-seat.turn .who{background:#0d1517;border-radius:999px;padding:3px 10px 3px 3px}
  .sp-seat .bt{background:rgba(0,0,0,.28);border-radius:999px;padding:2px 9px;font-size:12px;white-space:nowrap}.sp-seat.mate .who{color:#fff}
  .sp-seat .tag{font-size:11px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;opacity:.85}
  .sp-n{grid-column:2;grid-row:2}.sp-w{grid-column:1;grid-row:3}.sp-e{grid-column:3;grid-row:3}
  .sp-mid{grid-column:2;grid-row:3;position:relative;min-height:calc(var(--mw)*3.6)}
  .sp-mid .ck{position:absolute;--w:var(--mw);left:50%;top:50%;margin:calc(var(--mw)*-.7) 0 0 calc(var(--mw)*-.5);transition:transform .35s,opacity .35s}
  .sp-mid .q0{transform:translateY(calc(var(--mw)*.95))}.sp-mid .q2{transform:translateY(calc(var(--mw)*-.95))}
  .sp-mid .q1{transform:translateX(calc(var(--mw)*-1.12))}.sp-mid .q3{transform:translateX(calc(var(--mw)*1.12))}
  .sp-mid .ck.go0{transform:translateY(300%);opacity:0}.sp-mid .ck.go2{transform:translateY(-300%);opacity:0}.sp-mid .ck.go1{transform:translateX(-300%);opacity:0}.sp-mid .ck.go3{transform:translateX(300%);opacity:0}
  .sp-mid .logo{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:6px}
  .sp-mid .logo small{font-weight:800;font-size:12px;opacity:.9;white-space:nowrap}
  .sp-me{grid-column:1 / 4;grid-row:4;display:flex;flex-direction:column;gap:8px;align-items:center;position:relative}
  .sp-hand{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 5px;max-width:calc(var(--cw) * 7 + 40px)}
  @media (min-width:700px){.sp-hand{max-width:none;flex-wrap:nowrap;gap:4px}}
  .sp-hand .ck.no{cursor:default}
  .sp-bar{display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;min-height:46px}
  .sp-bids{display:grid;grid-template-columns:repeat(7,minmax(44px,1fr));gap:6px;max-width:440px}
  .sp-bids button{min-height:46px;border-radius:14px;border:0;background:#fff;color:#014b54;font:800 17px Manrope,system-ui,sans-serif;cursor:pointer;touch-action:manipulation;box-shadow:0 2px 0 rgba(0,0,0,.18)}
  .sp-bids button.sug{background:#0d1517;color:#fff;box-shadow:0 0 0 3px #fff}.sp-bids button.nil{grid-column:span 2;font-size:15px}
  .sp-sum{background:#fff;color:#0d1517;border-radius:16px;padding:10px 14px;font-weight:700;font-size:13px;box-shadow:0 2px 10px rgba(0,0,0,.25);position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);min-width:min(300px,92%);z-index:2}
  .sp-sum table{border-collapse:collapse;width:100%}.sp-sum td{padding:2px 6px;text-align:right}.sp-sum td:first-child{text-align:left}.sp-sum tr.me{color:#017785}
  .sp-cover{position:absolute;inset:-4px;background:#014b54;border-radius:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;z-index:3;padding:14px;text-align:center}
  .sp-cover b{font-family:Gilda,Georgia,serif;font-size:22px;font-weight:400}
  .sp.f3c .sp-hand{flex-wrap:nowrap;gap:0;max-width:100%}.sp.f3c .sp-hand .ck+.ck{margin-left:var(--f3ov,-20px)}   /* fit3-20261108: phone = one fanned row, the whole table fits on screen */
  .sp.f3c2 .sp-team .bg{display:none}.sp.f3c2 #ss0{flex-direction:row;gap:8px}.sp.f3c2 .sp-n .tag{display:none}
  .sp.bidding .sp-mid{min-height:calc(var(--mw)*2.2)}
  @media (min-width:700px){.sp-bids{display:flex;flex-wrap:nowrap;max-width:780px;width:100%}.sp-bids button{flex:1 1 0;min-width:0}.sp-bids button.nil{flex:2 1 0}}
  .sp.f3c .sp-bids{gap:5px;grid-template-columns:repeat(${NIL ? 8 : 7},minmax(0,1fr));width:100%}.sp.f3c .sp-score .sp-team:nth-child(3){display:none}.sp.f3c .sp-team{padding:3px 7px}.sp.f3c .sp-bids button{min-height:40px;font-size:16px}.sp.f3c .sp-score{gap:5px}.sp.f3c .sp-team{font-size:11px;padding:3px 8px;gap:4px}.sp.f3c .sp-team b{font-size:14px}.sp.f3c .sp-seat{gap:2px;font-size:12px}.sp.f3c .sp-bar{min-height:40px}
  </style><div class="felt sp">
    <div class="sp-score" id="spS"></div>
    <div class="sp-seat sp-n" id="ss2"></div><div class="sp-seat sp-w" id="ss1"></div><div class="sp-seat sp-e" id="ss3"></div>
    <div class="sp-mid" id="spM"></div>
    <div class="sp-me"><div class="sp-seat" id="ss0"></div><div class="sp-bar" id="spBar"></div><div class="sp-hand" id="spH" aria-label="Your hand"></div><div id="spCv"></div></div></div>`;
  const $ = s => stage.querySelector(s);
  const sortHand = h => h.sort((a, b) => [0, 1, 3, 2].indexOf(SU(a)) - [0, 1, 3, 2].indexOf(SU(b)) || RK(b) - RK(a));
  const nm = i => HUM[i] && PPN ? `<span data-pname="${i}"><span class="nm-t">${NAMES[i]}</span></span>` : NAMES[i];
  const usTeam = () => PPN >= 4 ? view % 2 : 0;
  function deal() { const d = shuffle(newDeck()); hands = [0, 1, 2, 3].map(p => sortHand(d.slice(p * 13, p * 13 + 13))); bids = [null, null, null, null]; taken = [0, 0, 0, 0]; trick = []; broken = false; seen = new Set(); dealer = (dealer + 1) % 4; handNo++; }
  function paintScore() { const ut = usTeam(); $('#spS').innerHTML = [0, 1].map(t => { const b = bidOf(t), k = taken[t] + taken[t + 2];
      return `<span class="sp-team${t === ut ? ' us' : ''}"><span>${teamName(t)}</span> <b>${score[t]}</b>${phase !== 'sum' && b != null ? `<span>took ${k} of ${b}</span>` : ''}<span class="bg">bags ${bags[t]}</span></span>`; }).join('') + (ONE ? '' : `<span class="sp-team">to ${TARGET}</span>`); }
  const bidOf = t => bids[t] == null && bids[t + 2] == null ? null : (bids[t] || 0) + (bids[t + 2] || 0);
  function paintSeats() { for (let pos = 0; pos < 4; pos++) { const p = (view + pos) % 4; const el = $('#ss' + pos); const h = hands[p].length;
      el.classList.toggle('turn', (phase === 'play' || phase === 'bid') && turn === p && !done);
      const bt = bids[p] == null ? (phase === 'bid' ? 'bidding…' : '') : bids[p] === 0 ? `Nil · took ${taken[p]}` : `took ${taken[p]} of ${bids[p]}`;
      el.innerHTML = `<span class="who">${!HUM[p] ? '<span class="av">R</span>' : ''}${nm(p)}</span>${pos === 2 && NAMES[p] !== 'Partner' ? '<span class="tag">Partner</span>' : ''}${pos ? `<span class="fan">${Array.from({ length: Math.min(h, 13) }, () => cardBack()).join('')}</span>` : ''}${bt ? `<span class="bt">${bt}</span>` : ''}`; } }
  const qOf = p => (p - view + 4) % 4;
  function paintMid() { if (phase === 'sum') return; $('#spM').innerHTML = (trick.length ? '' : `<span class="logo">${LOGO_PILL}<small>${broken ? 'Spades are broken' : 'Spades not broken yet'}</small></span>`) + trick.map(t => cardSpan(t.c, 'q' + qOf(t.p))).join(''); }
  function paintHand() {
    const me = view, mine = phase === 'play' && turn === me && HUM[me] && !busy && !cover && !done;
    const L = mine ? new Set(legal(hands[me], trick, broken)) : null;
    $('#spH').innerHTML = hands[me].map(c => cardFace(c, L && !L.has(c) ? 'no' : '', L && !L.has(c) ? 'aria-disabled="true"' : '')).join('');
    __spFan();
  }
  function __spFan() { const sp = $('.sp'), H = $('#spH'), n = H.children.length; if (!sp || !sp.classList.contains('f3c') || n < 2) return; const cw = H.children[0].getBoundingClientRect().width, W = H.parentElement.clientWidth - 4; sp.style.setProperty('--f3ov', Math.min(5, (W - n * cw) / (n - 1)).toFixed(1) + 'px'); }   /* fit3-20261108 */
  function paintCover() { const C = $('#spCv'); C.innerHTML = cover && !done ? `<div class="sp-cover"><span>Pass the device to</span><b>${NAMES[turn]}</b><button class="fb" id="spShow">I’m ${NAMES[turn]}: show my cards</button></div>` : ''; }
  function paintAll() { paintScore(); paintSeats(); paintMid(); paintHand(); paintCover(); }
  function bar(html) { $('#spBar').innerHTML = html || ''; const sp = $('.sp'); if (sp) sp.classList.toggle('bidding', phase === 'bid'); }
  function startHand() { deal(); phase = 'bid'; turn = (dealer + 1) % 4; view = PPN ? (HUM[turn] ? turn : view) : 0; next(); }
  function needCover(p) { return PPN && HUM[p] && view !== p; }
  function next() {
    if (done) return;
    if (HUM[turn] && needCover(turn)) { cover = true; view = turn; }
    paintAll();
    if (phase === 'bid') {
      if (HUM[turn]) { if (cover) { bar(''); ctx.status(`${NAMES[turn]}’s turn to bid. Pass the device.`); return; } return bidBar(); }
      bar(''); ctx.status(`${NAMES[turn]} is bidding…`); busy = true;
      return later(() => { busy = false; const b = aiBid(hands[turn], NIL, LEVEL); bids[turn] = b; ctx.status(`${NAMES[turn]} bids ${b === 0 ? 'Nil' : b}.`); afterBid(); }, 650);
    }
    if (phase === 'play') {
      bar('');
      if (HUM[turn]) { if (cover) { ctx.status(`${NAMES[turn]}’s turn. Pass the device.`); return; } ctx.status(`${PPN ? NAMES[turn] + ': ' : ''}${trick.length ? 'Follow suit if you can. Spades beat every other suit.' : broken ? 'Your lead: tap a card.' : 'Your lead: tap a card. You can’t lead a spade until spades are broken.'}`); return; }
      ctx.status(`${NAMES[turn]} is playing…`); busy = true;
      later(() => { busy = false; play(turn, aiPlay(turn, hands[turn], trick, broken, bids, taken, seen, HUM[(turn + 2) % 4] ? 'smart' : LEVEL)); }, 520);
    }
  }
  function bidBar() {
    const sug = Math.max(1, Math.min(13, Math.round(estimate(hands[turn]) + .3))); const part = (turn + 2) % 4;
    const pb = bids[part] == null ? '' : ` ${NAMES[part] === 'Partner' ? 'Your partner' : NAMES[part]} bid ${bids[part] === 0 ? 'Nil' : bids[part]}.`;
    bar(`<div style="display:flex;flex-direction:column;align-items:center;gap:8px"><b>How many tricks will you take?</b><div class="sp-bids">${NIL ? '<button class="nil" data-bid="0">Nil</button>' : ''}${Array.from({ length: 13 }, (_, i) => `<button data-bid="${i + 1}" class="${i + 1 === sug ? 'sug' : ''}">${i + 1}</button>`).join('')}</div></div>`);
    ctx.status(`${PPN ? NAMES[turn] + ': ' : ''}Bid your tricks. Relaxtay suggests ${sug}.${pb}`);
  }
  function afterBid() { paintAll(); turn = (turn + 1) % 4;
    if (bids.every(b => b != null)) { phase = 'play'; turn = (dealer + 1) % 4; lead = turn; return later(next, 700); }
    later(next, 250); }
  function play(p, c) {
    hands[p] = hands[p].filter(x => x !== c); trick.push({ p, c }); seen.add(c); if (SU(c) === 0) broken = true; paintAll();
    if (trick.length < 4) { turn = (p + 1) % 4; return next(); }
    const w = trickWinner(trick).p; taken[w]++; busy = true; last = trick.slice();
    ctx.status(`${w === view && !PPN ? 'You take' : NAMES[w] + ' takes'} the trick.`); paintAll();
    timers.push(setTimeout(() => { stage.querySelectorAll('.sp-mid .ck').forEach(el => el.classList.add('go' + qOf(w))); }, 750));
    timers.push(setTimeout(() => { if (done) return; trick = []; busy = false; turn = w; lead = w;
      if (!hands[0].length) return endHand(); next(); }, 1200));
  }
  function endHand() {
    const add = [0, 0], notes = [];
    for (let t = 0; t < 2; t++) { const ps = [t, t + 2];
      ps.forEach(p => { if (bids[p] === 0) { const ok = taken[p] === 0; add[t] += ok ? 100 : -100; notes.push(`${NAMES[p]} ${ok ? 'made' : 'missed'} Nil (${ok ? '+' : '-'}100)`); } });
      const bid = ps.reduce((s, p) => s + (bids[p] || 0), 0), got = ps.reduce((s, p) => s + (bids[p] ? taken[p] : 0), 0), nilTricks = ps.reduce((s, p) => s + (bids[p] === 0 ? taken[p] : 0), 0);
      if (bid) { if (got >= bid) { add[t] += bid * 10 + (got - bid); bags[t] += got - bid; } else add[t] -= bid * 10; }
      bags[t] += nilTricks; add[t] += nilTricks;
      if (bags[t] >= 10) { bags[t] -= 10; add[t] -= 100; notes.push(`${teamName(t)}: 10 bags (-100)`); } }
    score = score.map((s, t) => s + add[t]); phase = 'sum'; cover = false; paintScore(); paintSeats(); $('#spH').innerHTML = ''; bar('');
    const rows = [0, 1].map(t => { const bid = (bids[t] || 0) + (bids[t + 2] || 0), got = taken[t] + taken[t + 2]; return `<tr class="${t === usTeam() ? 'me' : ''}"><td>${teamName(t)}</td><td>bid ${bid}</td><td>took ${got}</td><td>${add[t] >= 0 ? '+' : ''}${add[t]}</td><td><b>${score[t]}</b></td></tr>`; }).join('');
    $('#spM').innerHTML = `<div class="sp-sum"><div style="margin-bottom:6px">Hand ${handNo}${notes.length ? ' · ' + notes.join(' · ') : ''}</div><table>${rows}</table></div>`;
    const over = ONE || (score[0] >= TARGET || score[1] >= TARGET) && score[0] !== score[1] || score[0] <= -200 || score[1] <= -200;
    if (over) return later(finish, 1600);
    bar('<button class="fb alt" id="spNext">Next hand</button>'); ctx.status(`Hand ${handNo} done. First team to ${TARGET} wins.`);
  }
  function finish() {
    done = true; bar(''); const w = score[0] > score[1] ? 0 : score[1] > score[0] ? 1 : -1; const line = `${teamName(0)} ${score[0]} · ${teamName(1)} ${score[1]}`;
    ctx.status('Game over · ' + line);
    timers.push(setTimeout(() => {
      if (PPN >= 4) { if (w < 0) ctx.lose({ title: 'Draw', text: line + '.' }); else ctx.win({ title: `${teamName(w)} won!`, text: line + '.' }); return; }
      if (w === 0) ctx.win({ text: `Your team won. ${line}.`, score: Math.max(1, score[0]) }); else if (w < 0) ctx.lose({ title: 'Draw', text: `Same score. ${line}.` }); else ctx.lose({ title: 'Relaxtay won', text: line + '.' }); }, 1200));
  }
  stage.addEventListener('click', e => {
    if (done) return;
    if (e.target.closest('#spShow')) { cover = false; paintAll(); if (phase === 'bid') bidBar(); else next(); return; }
    if (e.target.closest('#spNext')) { bar(''); startHand(); return; }
    const bb = e.target.closest('[data-bid]'); if (bb && phase === 'bid' && HUM[turn] && !busy && !cover) { bids[turn] = +bb.dataset.bid; bar(''); return afterBid(); }
    const el = e.target.closest('#spH .ck'); if (!el || phase !== 'play' || !HUM[turn] || turn !== view || busy || cover) return; const c = +el.dataset.c;
    const L = legal(hands[turn], trick, broken); if (!L.includes(c)) { el.classList.add('sh'); setTimeout(() => el.classList.remove('sh'), 260); ctx.status(trick.length ? 'You must follow the suit that was led.' : 'Spades are not broken yet: lead another suit.'); return; }
    play(turn, c);
  });
  if (PPN) import('../names.js' + new URL(import.meta.url).search).then(m => { if (done) return; const idx = [0, 1, 2, 3].filter(i => HUM[i]);
    NMC = m.players(stage, { game: 'spades', variant: V.id, seats: idx.map(i => ({ name: NAMES[i], label: PPN >= 4 ? (i % 2 ? 'Team 2' : 'Team 1') : 'Partners', color: ['#017785', '#0d1517', '#8a9599', '#ffffff'][i] })), onNames: n => { idx.forEach((i, k) => NAMES[i] = n[k]); paintAll(); if (phase === 'bid' && HUM[turn] && !cover) bidBar(); } }); });
  startHand();
  stage._sp = { get phase() { return phase; }, get turn() { return turn; }, get view() { return view; }, get cover() { return cover; }, get busy() { return busy; }, get done() { return done; }, get score() { return score.slice(); }, get bids() { return bids.slice(); }, get taken() { return taken.slice(); },
    hands: () => hands, suggest() { return Math.max(1, Math.min(13, Math.round(estimate(hands[turn]) + .3))); }, pick() { return aiPlay(turn, hands[turn], trick, broken, bids, taken, seen, 'smart'); },
    get myTurn() { return phase === 'play' && HUM[turn] && turn === view && !busy && !cover && !done; } };
  function __f3Run() { const sp = stage.querySelector('.sp'); if (!sp) return; ['--cw', '--mw'].forEach(k => sp.style.removeProperty(k)); sp.style.minHeight = ''; sp.classList.remove('f3c2'); sp.classList.toggle('f3c', stage.clientWidth < 700);
    const pr = document.createElement('div'); pr.style.cssText = 'position:absolute;visibility:hidden;width:var(--cw);height:var(--mw)'; sp.appendChild(pr); const cn = pr.getBoundingClientRect().width, mn = pr.getBoundingClientRect().height; pr.remove();
    const mh = parseFloat(getComputedStyle(sp).minHeight) || 0; if (mh) sp.style.minHeight = Math.max(0, Math.min(mh, __f3Lim() - (sp.getBoundingClientRect().top + (window.scrollY || 0)))) + 'px';
    const c0 = Math.min(cn, 36), m0 = Math.min(mn, 30), ap = t => { sp.style.setProperty('--cw', (c0 + t * (cn - c0)).toFixed(1) + 'px'); sp.style.setProperty('--mw', (m0 + t * (mn - m0)).toFixed(1) + 'px'); __spFan(); };
    if (__f3Fit(stage, ap) < .5 && sp.classList.contains('f3c')) { sp.classList.add('f3c2'); __f3Fit(stage, ap); } }
  const __f3off = __f3Attach(stage, __f3Run);   /* fit3-20261108 */
  return { destroy() { __f3off(); done = true; if (NMC && NMC.destroy) NMC.destroy(); timers.forEach(clearTimeout); } };
}

/* fit3-20261108: the whole game fits on screen with no scrolling (iPad both ways, phones, TV). Sizes come from the room left under the page header,
   minus the phone tab bar / iPad home bar; re-fits on resize, rotate and when the page settles. Only sizes change, never the game. */
function __f3SafeB() { try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }
function __f3Lim() { const tb = document.querySelector('.tabbar'), tbH = tb && getComputedStyle(tb).display !== 'none' ? tb.getBoundingClientRect().height : 0; return (window.innerHeight || 800) - Math.max(tbH, __f3SafeB()) - 8; }
function __f3Bot(stage) { let b = 0; for (const c of stage.children) { if (c.tagName === 'STYLE') continue; const r = c.getBoundingClientRect(); if (r.height) b = Math.max(b, r.bottom); } return b + (window.scrollY || 0); }
function __f3Fit(stage, apply) {   // apply(t): t=1 natural size … t=0 smallest allowed; picks the biggest t that fits
  if (!stage.isConnected) return 1; const over = () => __f3Bot(stage) - __f3Lim();
  apply(1); if (over() <= 0) return 1; apply(0); if (over() > 0) return 0;
  let lo = 0, hi = 1; for (let i = 0; i < 9; i++) { const m = (lo + hi) / 2; apply(m); if (over() <= 0) lo = m; else hi = m; }
  apply(lo); return lo;
}
function __f3Box(stage, els, min) {   // cap the width of a width-sized board (its height follows the width)
  els = els.filter(Boolean); if (!els.length) return; els.forEach(e => { e.style.maxWidth = ''; e.style.minWidth = ''; });
  const nat = els[0].getBoundingClientRect().width; if (!nat) return; const mn = Math.min(min, nat);
  __f3Fit(stage, t => { const w = Math.floor(mn + t * (nat - mn)) + 'px'; els.forEach(e => { e.style.maxWidth = w; e.style.minWidth = '0px'; }); });
}
function __f3Attach(stage, run) {
  let raf = 0, lw = 0, lh = 0, n = 0, t0 = 0; const go = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const now = Date.now(); if (now - t0 > 1000) { t0 = now; n = 0; } if (++n > 8) return; try { run(); } catch (e) { } lw = stage.clientWidth; lh = stage.offsetHeight; }); };
  const ts = [0, 150, 500, 1300].map(t => setTimeout(go, t)); addEventListener('resize', go); addEventListener('orientationchange', go); if (window.visualViewport) visualViewport.addEventListener('resize', go);
  const ro = window.ResizeObserver ? new ResizeObserver(() => { if (Math.abs(stage.clientWidth - lw) > 2 || Math.abs(stage.offsetHeight - lh) > 2) go(); }) : null; if (ro) ro.observe(stage);   // also when the game's own content grows (a longer question, a new row)
  return () => { ts.forEach(clearTimeout); cancelAnimationFrame(raf); removeEventListener('resize', go); removeEventListener('orientationchange', go); if (window.visualViewport) visualViewport.removeEventListener('resize', go); if (ro) ro.disconnect(); };
}

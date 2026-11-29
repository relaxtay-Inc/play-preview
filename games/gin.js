// Gin by the Pool for Relaxtay Play: gin rummy against Relaxtay. Make sets (3–4 of a rank) and runs (3+ in a suit, ace low).
// Knock with 10 or less in loose cards, or go Gin with none. Undercuts and gin bonuses count. First to the target wins.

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

const GR = c => RK(c) === 12 ? 1 : RK(c) + 2;           // ace low: A=1 … K=13
const VAL = c => Math.min(10, GR(c));
export function allMelds(cards) {
  const out = [], byR = {}, byS = [[], [], [], []];
  cards.forEach(c => { (byR[GR(c)] = byR[GR(c)] || []).push(c); byS[SU(c)].push(c); });
  for (const r in byR) { const g = byR[r]; if (g.length >= 3) { out.push(g.slice()); if (g.length === 4) for (let i = 0; i < 4; i++) out.push(g.filter((_, j) => j !== i)); } }
  for (const s of byS) { const a = s.slice().sort((x, y) => GR(x) - GR(y)); for (let i = 0; i < a.length; i++) { const run = [a[i]]; for (let j = i + 1; j < a.length && GR(a[j]) === GR(run[run.length - 1]) + 1; j++) { run.push(a[j]); if (run.length >= 3) out.push(run.slice()); } } }
  return out;
}
export function best(cards) {
  const ms = allMelds(cards), idx = new Map(cards.map((c, i) => [c, i])), masks = ms.map(m => m.reduce((b, c) => b | (1 << idx.get(c)), 0));
  const memo = new Map(), full = (1 << cards.length) - 1;
  function go(left) { if (!left) return { dw: 0, pick: [] }; if (memo.has(left)) return memo.get(left);
    let i = 0; while (!(left >> i & 1)) i++;
    let bestR = (() => { const r = go(left & ~(1 << i)); return { dw: r.dw + VAL(cards[i]), pick: r.pick }; })();
    for (let k = 0; k < ms.length; k++) { const m = masks[k]; if (!(m >> i & 1) || (m & left) !== m) continue; const r = go(left & ~m); if (r.dw < bestR.dw) bestR = { dw: r.dw, pick: [k, ...r.pick] }; }
    memo.set(left, bestR); return bestR; }
  const r = go(full); const melds = r.pick.map(k => ms[k].slice().sort((a, b) => GR(a) - GR(b))); const used = new Set(melds.flat());
  return { dw: r.dw, melds, dead: cards.filter(c => !used.has(c)).sort((a, b) => GR(a) - GR(b)) };
}
export function bestDiscard(hand11, forbid) {   // returns { c, dw } minimizing deadwood after the discard
  let bestC = null, bdw = 1e9, bv = -1;
  for (const c of hand11) { if (c === forbid) continue; const r = best(hand11.filter(x => x !== c)); if (r.dw < bdw || (r.dw === bdw && VAL(c) > bv)) { bdw = r.dw; bestC = c; bv = VAL(c); } }
  return { c: bestC, dw: bdw };
}
export function layoff(knockMelds, dead) {   // the defender lays loose cards onto the knocker's melds
  const melds = knockMelds.map(m => m.slice()); let left = dead.slice(), moved = [], again = true;
  while (again) { again = false;
    for (const c of left) { for (const m of melds) { const isSet = m.every(x => GR(x) === GR(m[0]));
        const fits = isSet ? (m.length < 4 && GR(c) === GR(m[0])) : (SU(c) === SU(m[0]) && (GR(c) === GR(m[0]) - 1 || GR(c) === GR(m[m.length - 1]) + 1));
        if (fits) { m.push(c); if (!isSet) m.sort((a, b) => GR(a) - GR(b)); moved.push(c); left = left.filter(x => x !== c); again = true; break; } }
      if (again) break; } }
  return { left, moved };
}
export function mount(stage, ctx) {
  if (ctx.variant.friend) { let F = null, dead = false; import('./gin-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, { CARD_CSS, cardFace, cardSpan, cardBack, LOGO_PILL, best, cardLabel }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-gin: play on several phones (gin-friend.js)
  const V = ctx.variant || {}, TARGET = V.target || 50, ONE = !!V.one, EASY = V.level === 'easy';
  let deck, hands, pool, phase, turn, taken = null, sel = null, done = false, busy = false, timers = [], score = [0, 0], handNo = 0, dealer = 1, msg = '', reveal = null;
  stage.innerHTML = `<style>${CARD_CSS}
  .gn{--cw:clamp(44px,calc((100vw - 56px) / 6.4),64px);display:flex;flex-direction:column;gap:12px;padding:12px 10px 18px}
  @media (min-width:700px){.gn{--cw:clamp(56px,calc((min(100vw,980px) - 140px) / 11.6),76px)}}
  .gn-top{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
  .gn-sc{display:flex;gap:8px;font-weight:800;font-size:14px}.gn-sc span{background:rgba(13,21,23,.35);border-radius:999px;padding:6px 12px}
  .gn-opp{display:flex;flex-direction:column;align-items:center;gap:6px}.gn-opp .fan{display:flex}.gn-opp .fan .ck{--w:30px}.gn-opp .fan .ck+.ck{margin-left:-22px}
  .gn-mid{display:flex;justify-content:center;align-items:center;gap:clamp(18px,6vw,48px);min-height:calc(var(--cw)*1.75)}
  .gn-pile{display:flex;flex-direction:column;align-items:center;gap:6px;font-weight:800;font-size:13px;border:0;background:none;color:#fff;padding:6px;border-radius:14px;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .gn-pile .ck{--w:calc(var(--cw)*1.05);pointer-events:none}.gn-pile.can{cursor:pointer;background:rgba(255,255,255,.14);box-shadow:0 0 0 2px #fff}
  .gn-pile.can .ck{animation:gnB 1s ease-in-out infinite alternate}@keyframes gnB{to{transform:translateY(-4px)}}
  .gn-empty{width:calc(var(--cw)*1.05);height:calc(var(--cw)*1.47);border-radius:10px;box-shadow:inset 0 0 0 2px rgba(255,255,255,.35)}
  .gn-hand{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 8px;align-items:flex-end;max-width:100%}
  .gn-hand .gn-grp.dead{display:contents}.gn-hand .gn-grp.dead .ck{margin:4px 0}
  .gn-grp{flex-wrap:wrap;max-width:100%}
  .gn-grp{display:flex;gap:3px;padding:4px;border-radius:12px}.gn-grp.meld{background:rgba(255,255,255,.18);box-shadow:inset 0 -3px 0 #fff}
  .gn-grp .ck.new{box-shadow:0 0 0 3px #0d1517,0 1px 3px rgba(0,0,0,.3)}
  .gn-info{text-align:center;font-weight:800;font-size:14px}
  @media (max-width:520px){.gn{gap:8px;padding:10px 8px 14px}.gn-top{flex-wrap:nowrap}.gn-top .rlogo{width:84px;height:28px}.gn-sc{gap:4px;font-size:12px}.gn-sc span{padding:5px 8px}
    .gn-opp{flex-direction:row;justify-content:center;gap:10px}.gn-opp .fan .ck{--w:24px}.gn-opp .fan .ck+.ck{margin-left:-19px}
    .gn-mid{min-height:0;gap:22px}.gn-pile{padding:4px;gap:3px;font-size:12px}.gn-pile .ck,.gn-empty{--w:calc(var(--cw)*.86)}.gn-empty{width:calc(var(--cw)*.86);height:calc(var(--cw)*1.2)}.gn-info{font-size:13px}}
  .gn-rv{background:#fff;color:#0d1517;border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:6px;align-items:center;font-weight:700;font-size:14px}
  .gn-rv .row{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.gn-rv .ck{--w:34px;cursor:default}.gn-rv .gn-grp.meld{background:#d9eef0;box-shadow:inset 0 -3px 0 #017785}
  .gn-rv .lo{outline:3px dashed #017785;outline-offset:1px}
  </style><div class="felt gn">
   <div class="gn-top">${LOGO_PILL}<div class="gn-sc" id="gnS"></div></div>
   <div class="gn-opp" id="gnO"></div>
   <div class="gn-mid"><button class="gn-pile" id="gnStock" aria-label="Draw from the stock"></button><button class="gn-pile" id="gnPool" aria-label="Take the top card of the pool"></button></div>
   <div class="gn-info" id="gnI"></div><div class="btnrow" id="gnBar"></div>
   <div class="gn-hand" id="gnH" aria-label="Your hand"></div></div>`;
  const $ = s => stage.querySelector(s);
  function deal() { deck = shuffle(newDeck()); hands = [deck.splice(0, 10), deck.splice(0, 10)]; pool = [deck.pop()]; taken = null; sel = null; reveal = null; handNo++; dealer = 1 - dealer; turn = 1 - dealer; phase = 'draw'; }
  function paint() {
    $('#gnS').innerHTML = `<span>You ${score[0]}</span><span>Relaxtay ${score[1]}</span><span>to ${ONE ? '1 hand' : TARGET}</span>`;
    $('#gnO').innerHTML = reveal ? reveal : `<span class="who"><span class="av">R</span>Relaxtay${turn === 1 && !done && phase !== 'over' ? ' <small>· playing</small>' : ''}</span><span class="fan">${hands[1].map(() => cardBack()).join('')}</span>`;
    const myDraw = turn === 0 && phase === 'draw' && !busy && !done;
    $('#gnStock').innerHTML = (deck.length ? cardBack() : '<span class="gn-empty"></span>') + `<span>Stock · ${deck.length}</span>`; $('#gnStock').classList.toggle('can', myDraw && deck.length > 2);
    $('#gnPool').innerHTML = (pool.length ? cardSpan(pool[pool.length - 1]) : '<span class="gn-empty"></span>') + '<span>The pool</span>'; $('#gnPool').classList.toggle('can', myDraw && pool.length > 0);
    const b = best(hands[0]), arr = [...b.melds.map(m => ({ m, meld: true })), ...(b.dead.length ? [{ m: b.dead, meld: false }] : [])];
    $('#gnH').innerHTML = arr.map(g => `<div class="gn-grp${g.meld ? ' meld' : ' dead'}">${g.m.map(c => cardFace(c, (c === sel ? 'sel' : '') + (c === taken ? ' new' : ''))).join('')}</div>`).join('');
    let info = msg;
    if (!info) { if (hands[0].length === 11 && sel != null) { const after = best(hands[0].filter(x => x !== sel)).dw; info = `Loose cards after this discard: ${after}`; } else info = `Your loose cards: ${b.dw}${b.dw <= 10 && hands[0].length === 10 ? ' · you can knock after your next draw' : ''}`; }
    $('#gnI').textContent = info;
    const bar = $('#gnBar');
    if (phase === 'discard' && turn === 0 && !done) { const after = sel != null ? best(hands[0].filter(x => x !== sel)).dw : null;
      bar.innerHTML = sel == null ? '' : `<button class="fb" id="gnD">Discard</button>${after <= 10 ? `<button class="fb alt" id="gnK">${after === 0 ? 'Gin!' : 'Knock'}</button>` : ''}`; }
    else if (phase === 'between') bar.innerHTML = '<button class="fb alt" id="gnN">Next hand</button>';
    else bar.innerHTML = '';
  }
  function say(t) { if (!done) ctx.status(t); }
  function startHand() { deal(); msg = ''; paint(); if (turn === 0) say(`Hand ${handNo}: your turn. Tap the stock or take the pool card.`); else { say(`Hand ${handNo}: Relaxtay goes first.`); aiTurn(); } }
  function draw(p, fromPool) { const c = fromPool ? pool.pop() : deck.pop(); hands[p].push(c); return c; }
  function stockOut() { if (deck.length <= 2) { phase = 'between'; msg = 'The stock ran low: this hand is a draw.'; say('No winner this hand.'); if (ONE) return finish(); paint(); return true; } return false; }
  function humanDraw(fromPool) { if (turn !== 0 || phase !== 'draw' || busy || done) return; if (fromPool && !pool.length) return; if (!fromPool && deck.length <= 2) return;
    const c = draw(0, fromPool); taken = fromPool ? c : null; sel = null; phase = 'discard'; msg = ''; paint(); say(fromPool ? 'You took the pool card. Now pick a card to discard (not that one).' : `You drew the ${cardLabel(c)}. Pick a card to discard.`);
    stage.querySelectorAll('#gnH .ck').forEach(el => { if (+el.dataset.c === c) el.classList.add('in'); }); }
  function humanDiscard(knock) { if (sel == null) return; const c = sel; if (c === taken) return say('You can’t discard the card you just took from the pool.');
    const after = best(hands[0].filter(x => x !== c)); if (knock && after.dw > 10) return;
    hands[0] = hands[0].filter(x => x !== c); pool.push(c); sel = null; taken = null;
    if (knock) return endHand(0); turn = 1; phase = 'draw'; paint(); if (!stockOut()) aiTurn(); }
  function aiTurn() { busy = true; paint(); say('Relaxtay is thinking…');
    timers.push(setTimeout(() => { if (done) return;
      const h = hands[1], top = pool[pool.length - 1], now = best(h).dw;
      let takePool = false; if (top != null) { const t = bestDiscard([...h, top], top); takePool = t.dw < now - (EASY ? 6 : 1) && t.dw <= now - 1 && (EASY ? Math.random() < .6 : true); if (allMelds([...h, top]).some(m => m.includes(top)) && t.dw < now) takePool = !EASY || Math.random() < .7; }
      if (!takePool && deck.length <= 2) { busy = false; phase = 'between'; stockOut(); return; }
      const c = draw(1, takePool); msg = takePool ? `Relaxtay took the ${cardLabel(c)} from the pool.` : 'Relaxtay drew from the stock.'; paint();
      timers.push(setTimeout(() => { if (done) return;
        let d = bestDiscard(hands[1], takePool ? c : null); if (EASY && Math.random() < .35) { const opts = hands[1].filter(x => x !== (takePool ? c : null)); const x = opts[Math.floor(Math.random() * opts.length)]; d = { c: x, dw: best(hands[1].filter(y => y !== x)).dw }; }
        hands[1] = hands[1].filter(x => x !== d.c); pool.push(d.c); busy = false;
        const limit = EASY ? 6 : (deck.length < 12 ? 10 : d.dw <= 4 ? 10 : 7);
        if (d.dw <= limit && d.dw <= 10) { msg = `Relaxtay discarded the ${cardLabel(d.c)} and ${d.dw ? 'knocked' : 'went gin'}!`; return endHand(1); }
        msg = `${msg} It discarded the ${cardLabel(d.c)}.`; turn = 0; phase = 'draw'; paint(); if (!stockOut()) say('Your turn: tap the stock or take the pool card.'); }, 650)); }, 700)); }
  function grpHtml(m, meld, lo) { return `<div class="gn-grp${meld ? ' meld' : ''}">${m.map(c => cardSpan(c, lo && lo.includes(c) ? 'lo' : '')).join('')}</div>`; }
  function endHand(k) {
    const d = 1 - k, kb = best(hands[k]), db = best(hands[d]), gin = kb.dw === 0;
    let dDead = db.dead, moved = [], kMelds = kb.melds;
    if (!gin) { const lo = layoff(kb.melds, db.dead); dDead = lo.left; moved = lo.moved; kMelds = kb.melds.map(m => m.slice()); }
    const dDw = dDead.reduce((s, c) => s + VAL(c), 0); let pts = 0, who = k, why = '';
    if (gin) { pts = 25 + dDw; why = `${k ? 'Relaxtay' : 'You'} went gin: 25 + ${dDw}.`; }
    else if (kb.dw < dDw) { pts = dDw - kb.dw; why = `${k ? 'Relaxtay' : 'You'} knocked with ${kb.dw}; ${d ? 'Relaxtay' : 'you'} had ${dDw}.`; }
    else { who = d; pts = 25 + (kb.dw - dDw); why = `Undercut! ${d ? 'Relaxtay' : 'You'} had ${dDw} against the knock of ${kb.dw}: 25 + ${kb.dw - dDw}.`; }
    score[who] += pts;
    const show = (p, b, dead, lo) => `<div><b>${p ? 'Relaxtay' : 'You'}</b> · loose ${dead.reduce((s, c) => s + VAL(c), 0)}</div><div class="row">${b.melds.map(m => grpHtml(m, true, lo)).join('')}${dead.length ? grpHtml(dead, false) : ''}</div>`;
    reveal = `<div class="gn-rv">${show(1, k === 1 ? kb : db, k === 1 ? kb.dead : dDead, moved)}${moved.length ? `<div>${d ? 'Relaxtay' : 'You'} laid off ${moved.length} card${moved.length > 1 ? 's' : ''}.</div>` : ''}<div style="color:#017785">${why} ${who ? 'Relaxtay' : 'You'} +${pts}</div></div>`;
    msg = `${who ? 'Relaxtay scores' : 'You score'} ${pts}. ${why}`; phase = 'between'; turn = -1;
    if (ONE || score[0] >= TARGET || score[1] >= TARGET) { paint(); return finish(); }
    paint(); say(`Hand ${handNo} over · You ${score[0]} · Relaxtay ${score[1]}`);
  }
  function finish() { done = true; phase = 'over'; paint(); const line = `You ${score[0]} · Relaxtay ${score[1]}`; ctx.status('Game over · ' + line);
    timers.push(setTimeout(() => { if (score[0] > score[1]) ctx.win({ text: `${ONE ? 'You won the hand' : 'You reached ' + TARGET + ' first'}. ${line}.`, score: score[0] - score[1] });
      else if (score[0] < score[1]) ctx.lose({ title: 'Relaxtay won', text: `${line}. Try again?` }); else ctx.lose({ title: 'Draw', text: `${line}.` }); }, 1800)); }
  stage.addEventListener('click', e => { if (done) return;
    if (e.target.closest('#gnN')) { startHand(); return; }
    if (e.target.closest('#gnStock')) return humanDraw(false);
    if (e.target.closest('#gnPool')) return humanDraw(true);
    if (e.target.closest('#gnD')) return humanDiscard(false);
    if (e.target.closest('#gnK')) return humanDiscard(true);
    const el = e.target.closest('#gnH .ck'); if (!el || turn !== 0 || phase !== 'discard' || busy) return; const c = +el.dataset.c;
    if (c === taken) { el.classList.add('sh'); setTimeout(() => el.classList.remove('sh'), 260); say('That card came from the pool, so keep it this turn.'); return; }
    sel = sel === c ? null : c; msg = ''; paint(); });
  startHand();
  stage._gin = { get phase() { return phase; }, get turn() { return turn; }, get busy() { return busy; }, get done() { return done; }, get hand() { return hands[0].slice(); }, get pool() { return pool.slice(); }, get taken() { return taken; }, get sel() { return sel; },
    best: h => best(h), bestDiscard: (h, f) => bestDiscard(h, f), allMelds: h => allMelds(h), get score() { return score.slice(); } };
  return { destroy() { done = true; timers.forEach(clearTimeout); } };
}

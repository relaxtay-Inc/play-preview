// Go Fish for Relaxtay Play: ask for a rank, collect all four to make a book. Most books wins. Play 1 to 3 Relaxtay players.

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

export function mount(stage, ctx) {
  if (ctx.variant.friend) { let F = null, dead = false; import('./gofish-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, { CARD_CSS, cardSpan, cardBack, LOGO_PILL, RN, RNAME, cardLabel }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-cards1: Play on 2-4 phones (gofish-friend.js)
  const V = ctx.variant || {}, NOPP = V.opp || 1, SMART = V.smart !== false && V.level !== 'easy';
  const N = NOPP + 1, NAMES = ['You', ...(NOPP === 1 ? ['Relaxtay'] : Array.from({ length: NOPP }, (_, i) => 'Relaxtay ' + (i + 1)))];
  const deck = shuffle(newDeck()), hands = Array.from({ length: N }, () => []), books = Array.from({ length: N }, () => []);
  const dealN = N <= 3 ? 7 : 5; for (let k = 0; k < dealN; k++) for (let p = 0; p < N; p++) hands[p].push(deck.pop());
  const known = Array.from({ length: N }, () => new Set());   // ranks each player is known to hold (they asked for it)
  let turn = 0, done = false, busy = false, sel = -1, timers = [], log = [];
  stage.innerHTML = `<style>${CARD_CSS}
  .gf{--cw:clamp(50px,9.4vw,82px);display:flex;flex-direction:column;gap:14px;padding:14px 10px 16px}
  .gf-opps{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
  .gf-opp{background:rgba(255,255,255,.1);border:2px solid transparent;border-radius:16px;padding:8px 12px;min-width:120px;min-height:56px;display:flex;flex-direction:column;align-items:center;gap:6px;color:#fff;font:inherit;cursor:default;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .gf-opp.turn{border-color:#fff;background:rgba(13,21,23,.25)}.gf-opp.can{cursor:pointer;background:rgba(255,255,255,.22);border-color:#fff;animation:gfP 1s ease-in-out infinite alternate}@keyframes gfP{to{background:rgba(255,255,255,.32)}}
  .gf-opp .fan{display:flex}.gf-opp .fan .ck{--w:26px}.gf-opp .fan .ck+.ck{margin-left:-18px}
  .gf-opp .bk{font-size:12px;font-weight:700;opacity:.9}
  .gf-mid{display:flex;align-items:center;justify-content:center;gap:16px;min-height:96px}
  .gf-stock{position:relative;--w:56px}.gf-stock .ck{--w:56px}.gf-stock b{position:absolute;inset:auto 0 -20px;text-align:center;font-size:12px}
  .gf-log{display:flex;flex-direction:column;gap:6px;align-items:center;flex:1;max-width:520px}
  .gf-log .bub{font-size:15px}.gf-log .bub.old{opacity:.55;font-size:13px;padding:4px 10px}
  .gf-books{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;min-height:30px;align-items:center;font-weight:700;font-size:13px}
  .gf-books .bkc{background:#0d1517;color:#fff;border-radius:8px;padding:4px 8px;font-weight:800}
  .gf-hand{display:flex;flex-wrap:wrap;gap:10px 8px;justify-content:center;min-height:calc(var(--cw)*1.4)}
  .gf-grp{display:flex;border:0;background:none;padding:0;cursor:pointer;border-radius:10px;touch-action:manipulation;-webkit-tap-highlight-color:transparent;min-height:44px;transition:transform .15s}
  .gf-grp>*{pointer-events:none}.gf-grp .ck+.ck{margin-left:calc(var(--cw)*-.6)}
  .gf-grp.sel{transform:translateY(-10px)}.gf-grp.sel .ck{box-shadow:0 0 0 3px #fff,0 0 0 6px #0d1517,0 6px 14px rgba(0,0,0,.3)}
  .gf-grp:disabled{cursor:default}
  .gf-tip{text-align:center;font-weight:700;font-size:14px;opacity:.9;min-height:20px}
  </style><div class="felt gf"><div style="display:flex;justify-content:center">${LOGO_PILL}</div><div class="gf-opps" id="gfO"></div>
   <div class="gf-mid"><div class="gf-stock" id="gfS"></div><div class="gf-log" id="gfL"></div></div>
   <div class="gf-tip" id="gfT"></div><div class="gf-hand" id="gfH" aria-label="Your hand"></div><div class="gf-books" id="gfB"></div></div>`;
  const $ = s => stage.querySelector(s);
  const ranksOf = p => [...new Set(hands[p].map(RK))];
  const plural = r => r === 4 ? '6s' : RNAME[r] + (RK(0) === 0 && r === 4 ? '' : 's');
  const rn = r => r <= 8 ? RN[r] + 's' : RNAME[r] + 's';
  function say(t) { log.unshift(t); log = log.slice(0, 3); $('#gfL').innerHTML = log.map((x, i) => `<div class="bub${i ? ' old' : ''}">${x}</div>`).join(''); }
  function paint() {
    $('#gfO').innerHTML = NAMES.slice(1).map((n, i) => { const p = i + 1; return `<button class="gf-opp${turn === p ? ' turn' : ''}${sel >= 0 && turn === 0 && !busy && hands[p].length ? ' can' : ''}" data-p="${p}" aria-label="${n}, ${hands[p].length} cards, ${books[p].length} books"><span class="who"><span class="av">R</span>${n}</span><span class="fan">${hands[p].slice(0, 9).map(() => cardBack()).join('')}</span><span class="bk">${hands[p].length} cards · ${books[p].length} book${books[p].length === 1 ? '' : 's'}</span></button>`; }).join('');
    $('#gfS').innerHTML = deck.length ? cardBack() + `<b>${deck.length} left</b>` : '<b>Pond empty</b>';
    const groups = {}; hands[0].slice().sort((a, b) => RK(a) - RK(b) || SU(a) - SU(b)).forEach(c => (groups[RK(c)] = groups[RK(c)] || []).push(c));
    $('#gfH').innerHTML = Object.keys(groups).map(r => `<button class="gf-grp${+r === sel ? ' sel' : ''}" data-r="${r}" ${turn !== 0 || busy || done ? 'disabled' : ''} aria-label="${groups[r].length} × ${RNAME[r]}">${groups[r].map(c => cardSpan(c)).join('')}</button>`).join('') || '<div class="bub">No cards</div>';
    $('#gfB').innerHTML = books[0].length ? 'Your books: ' + books[0].map(r => `<span class="bkc">${RN[r]}</span>`).join('') : 'Your books will show here';
    $('#gfT').textContent = done ? '' : turn !== 0 ? `${NAMES[turn]} is asking…` : sel < 0 ? (NOPP === 1 ? 'Tap a card to ask Relaxtay for that rank.' : 'Tap a card, then tap who to ask.') : `Now tap a Relaxtay player to ask for ${rn(sel)}.`;
    const tot = books.map(b => b.length); if (!done) ctx.status(`Books · You ${tot[0]} · ` + NAMES.slice(1).map((n, i) => `${n} ${tot[i + 1]}`).join(' · '));
  }
  function makeBooks(p) { const made = []; for (const r of ranksOf(p)) if (hands[p].filter(c => RK(c) === r).length === 4) { hands[p] = hands[p].filter(c => RK(c) !== r); books[p].push(r); made.push(r); known[p].delete(r); } return made; }
  function totalBooks() { return books.reduce((a, b) => a + b.length, 0); }
  function refillIfEmpty(p) { if (!hands[p].length && deck.length) { hands[p].push(deck.pop()); return true; } return false; }
  async function ask(p, q, r) {   // p asks q for rank r; returns true if p goes again
    busy = true; known[p].add(r);
    say(`${p === 0 ? 'You' : NAMES[p]}: “${NAMES[q] === 'You' ? 'Do you' : NAMES[q] + ', do you'} have any ${rn(r)}?”`); paint(); await sleep(p === 0 ? 450 : 900); if (done) return false;
    const got = hands[q].filter(c => RK(c) === r);
    let again = false;
    if (got.length) { hands[q] = hands[q].filter(c => RK(c) !== r); hands[p].push(...got); known[q].delete(r);
      say(`${q === 0 ? 'You hand over' : NAMES[q] + ' hands over'} ${got.length} × ${RNAME[r]}. ${p === 0 ? 'Go again!' : NAMES[p] + ' goes again.'}`); again = true; }
    else { say(`${q === 0 ? 'You' : NAMES[q]}: “Go fish!”`); paint(); await sleep(p === 0 ? 450 : 700); if (done) return false;
      if (deck.length) { const c = deck.pop(); hands[p].push(c);
        if (RK(c) === r) { say(p === 0 ? `You fished a ${RNAME[r]}, the card you asked for! Go again.` : `${NAMES[p]} fished the card it asked for and goes again.`); again = true; }
        else if (p === 0) say(`You drew the ${cardLabel(c)}.`); }
      else say('The pond is empty.'); }
    const made = makeBooks(p); if (made.length) { say(`${p === 0 ? 'You make' : NAMES[p] + ' makes'} a book of ${rn(made[0])}!`); }
    refillIfEmpty(p); for (let k = 0; k < N; k++) if (k !== p) refillIfEmpty(k);
    paint(); busy = false; return again && hands[p].length > 0;
  }
  function over() { return totalBooks() === 13 || (!deck.length && hands.every(h => !h.length)); }
  function finish() {
    done = true; paint(); const tot = books.map(b => b.length), best = Math.max(...tot), winners = tot.map((t, i) => t === best ? i : -1).filter(i => i >= 0);
    const line = `You ${tot[0]} · ` + NAMES.slice(1).map((n, i) => `${n} ${tot[i + 1]}`).join(' · ');
    ctx.status('Game over · ' + line);
    timers.push(setTimeout(() => { if (winners.length === 1 && winners[0] === 0) ctx.win({ text: `You made ${tot[0]} books. ${line}`, score: tot[0] });
      else if (winners.includes(0)) ctx.lose({ title: 'Draw', text: `A tie at ${best} books. ${line}` });
      else ctx.lose({ title: `${NAMES[winners[0]]} won`, text: `${NAMES[winners[0]]} made ${best} books. ${line}` }); }, 900));
  }
  function aiChoose(p) {
    const mine = ranksOf(p), opps = [...Array(N).keys()].filter(q => q !== p && hands[q].length);
    if (!opps.length || !mine.length) return null;
    if (SMART) { for (const r of mine) for (const q of opps) if (known[q].has(r)) return [q, r];
      const counts = mine.map(r => [r, hands[p].filter(c => RK(c) === r).length]).sort((a, b) => b[1] - a[1]); const r = Math.random() < .7 ? counts[0][0] : mine[Math.floor(Math.random() * mine.length)];
      return [opps[Math.floor(Math.random() * opps.length)], r]; }
    return [opps[Math.floor(Math.random() * opps.length)], mine[Math.floor(Math.random() * mine.length)]];
  }
  async function nextTurn() {
    if (done) return; if (over()) return finish();
    turn = (turn + 1) % N; let guard = 0;
    while (!hands[turn].length && !refillIfEmpty(turn) && guard++ < N) turn = (turn + 1) % N;
    if (over()) return finish();
    paint(); if (turn !== 0) aiTurn();
  }
  async function aiTurn() { const p = turn; await sleep(600); if (done) return;
    let again = true; while (again && !done) { if (over()) return finish(); const ch = aiChoose(p); if (!ch) break; again = await ask(p, ch[0], ch[1]); if (again) await sleep(500); }
    if (!done) nextTurn(); }
  async function humanAsk(q) { if (sel < 0 || busy || turn !== 0 || done) return; const r = sel; sel = -1; const again = await ask(0, q, r); if (done) return;
    if (over()) return finish(); if (again) { paint(); return; } nextTurn(); }
  stage.addEventListener('click', e => { if (done || busy || turn !== 0) return;
    const g = e.target.closest('.gf-grp'); if (g) { const r = +g.dataset.r; if (NOPP === 1) { sel = r; humanAsk(1); return; } sel = sel === r ? -1 : r; paint(); return; }
    const o = e.target.closest('.gf-opp'); if (o && sel >= 0) { const q = +o.dataset.p; if (hands[q].length) humanAsk(q); } });
  for (let p = 0; p < N; p++) makeBooks(p);
  say(NOPP === 1 ? 'You go first. Ask Relaxtay for a rank you hold.' : 'You go first. Pick a card, then a Relaxtay player.');
  paint();
  stage._gf = { get myTurn() { return turn === 0 && !busy && !done; }, get done() { return done; }, hands, books, get deck() { return deck.length; }, N };
  return { destroy() { done = true; timers.forEach(clearTimeout); } };
}

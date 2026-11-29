// Resort Hold'em for Relaxtay Play: Texas hold'em against Relaxtay with play chips only (Relaxtay chips: no money, no buy-in, nothing to cash out).
// Best five cards from your two plus the five on the board. Bust every Relaxtay player, or (Quick) have the most chips after 15 hands.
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
// ---- hand evaluation: score = category * 13^5 + tiebreak ranks (higher is better)
export const CATS = ['High card', 'Pair', 'Two pair', 'Three of a kind', 'Straight', 'Flush', 'Full house', 'Four of a kind', 'Straight flush'];
const B5 = 371293;
function straightHi(mask) { if ((mask & 0x100F) === 0x100F) { let hi = -1; for (let r = 12; r >= 4; r--) if (((mask >> (r - 4)) & 31) === 31) { hi = r; break; } return hi >= 0 ? hi : 3; } for (let r = 12; r >= 4; r--) if (((mask >> (r - 4)) & 31) === 31) return r; return -1; }
export function evalHand(cards) {
  const cnt = new Array(13).fill(0), sc = [0, 0, 0, 0], sm = [0, 0, 0, 0]; let mask = 0;
  for (const c of cards) { const r = c % 13, s = c / 13 | 0; cnt[r]++; sc[s]++; sm[s] |= 1 << r; mask |= 1 << r; }
  const tb = a => a.reduce((x, r) => x * 13 + r, 0) * Math.pow(13, 5 - a.length);
  for (let s = 0; s < 4; s++) if (sc[s] >= 5) { const h = straightHi(sm[s]); if (h >= 0) return 8 * B5 + tb([h]); }
  const quads = [], trips = [], pairs = [], singles = [];
  for (let r = 12; r >= 0; r--) { if (cnt[r] === 4) quads.push(r); else if (cnt[r] === 3) trips.push(r); else if (cnt[r] === 2) pairs.push(r); else if (cnt[r] === 1) singles.push(r); }
  const kick = (excl, n) => { const out = []; for (let r = 12; r >= 0 && out.length < n; r--) if (cnt[r] && !excl.includes(r)) out.push(r); return out; };
  if (quads.length) return 7 * B5 + tb([quads[0], ...kick([quads[0]], 1)]);
  if (trips.length && (trips.length > 1 || pairs.length)) { const t = trips[0], p = Math.max(trips[1] ?? -1, pairs[0] ?? -1); return 6 * B5 + tb([t, p]); }
  for (let s = 0; s < 4; s++) if (sc[s] >= 5) { const a = []; for (let r = 12; r >= 0 && a.length < 5; r--) if (sm[s] >> r & 1) a.push(r); return 5 * B5 + tb(a); }
  const sh = straightHi(mask); if (sh >= 0) return 4 * B5 + tb([sh]);
  if (trips.length) return 3 * B5 + tb([trips[0], ...kick([trips[0]], 2)]);
  if (pairs.length >= 2) return 2 * B5 + tb([pairs[0], pairs[1], ...kick([pairs[0], pairs[1]], 1)]);
  if (pairs.length) return 1 * B5 + tb([pairs[0], ...kick([pairs[0]], 3)]);
  return tb(kick([], 5));
}
export const catOf = score => Math.floor(score / B5);
const RWORD = ['Twos', 'Threes', 'Fours', 'Fives', 'Sixes', 'Sevens', 'Eights', 'Nines', 'Tens', 'Jacks', 'Queens', 'Kings', 'Aces'];
export function handName(score) { const c = catOf(score), t = score % B5, top = Math.floor(t / 28561) % 13, sec = Math.floor(t / 2197) % 13;
  if (c === 8) return top === 12 ? 'Royal flush' : 'Straight flush, ' + RNAME[top] + ' high'; if (c === 7) return 'Four ' + RWORD[top]; if (c === 6) return 'Full house, ' + RWORD[top] + ' over ' + RWORD[sec];
  if (c === 5) return 'Flush, ' + RNAME[top] + ' high'; if (c === 4) return 'Straight, ' + RNAME[top] + ' high'; if (c === 3) return 'Three ' + RWORD[top]; if (c === 2) return 'Two pair, ' + RWORD[top] + ' and ' + RWORD[sec];
  if (c === 1) return 'Pair of ' + RWORD[top]; return RNAME[top] + ' high'; }
// Monte Carlo equity of hole cards against n random opponent hands
export function equity(hole, board, n, iters = 220) { const used = new Set([...hole, ...board]), rest = newDeck().filter(c => !used.has(c)); let win = 0;
  for (let it = 0; it < iters; it++) { const d = rest.slice(); for (let i = 0; i < 2 * n + 5 - board.length; i++) { const j = i + Math.floor(Math.random() * (d.length - i)); [d[i], d[j]] = [d[j], d[i]]; }
    let k = 0; const bd = board.concat(d.slice(k, k + 5 - board.length)); k += 5 - board.length; const me = evalHand(hole.concat(bd)); let best = 0, tie = 1, lose = false;
    for (let o = 0; o < n; o++) { const v = evalHand([d[k], d[k + 1]].concat(bd)); k += 2; if (v > me) { lose = true; break; } if (v === me) tie++; }
    if (!lose) win += 1 / tie; }
  return win / iters; }
export const LEVELS = {
  easy: { loose: .22, aggro: .45, bluff: .04, raiseAt: .78, foldBias: .02, caution: .06, think: [500, 900] },
  medium: { loose: .1, aggro: .8, bluff: .09, raiseAt: .64, foldBias: .06, caution: .16, think: [600, 1100] },
  hard: { loose: .03, aggro: 1.1, bluff: .13, raiseAt: .58, foldBias: .08, caution: .2, think: [650, 1200] } };
const fmt = n => n.toLocaleString('en-US');
const BLINDS = [[10, 20], [20, 40], [30, 60], [50, 100], [75, 150], [100, 200], [150, 300], [250, 500], [400, 800], [600, 1200], [1000, 2000]];
export function mount(stage, ctx) {
  if (ctx.variant.friend) { let F = null, dead = false; import('./poker-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, { CARD_CSS, cardFace, cardSpan, cardBack, LOGO_PILL, evalHand, handName }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-poker: play on several phones (poker-friend.js)
  const V = ctx.variant || {}, PASS = !!V.pass, NOPP = PASS ? 1 : (V.opps || 1), LV = LEVELS[V.ai || 'medium'] || LEVELS.medium, MAXH = V.hands || 0, UP = V.every || 6, START = V.chips || 1000, ROOM = V.room || 'Pause & Play';
  const NAMES = PASS ? ['Player 1', 'Player 2'] : ['You', ...(NOPP === 1 ? ['Relaxtay'] : Array.from({ length: NOPP }, (_, i) => 'Relaxtay ' + (i + 1)))];
  const N = NAMES.length, HUMAN = p => p === 0 || (PASS && p === 1);
  const P = NAMES.map((name, i) => ({ name, chips: START, hole: [], bet: 0, total: 0, folded: false, allin: false, out: false, acted: false, say: '', show: false }));
  const S = { state: 'ready', hand: 0, dealer: N - 1, board: [], deck: [], cur: -1, curBet: 0, minRaise: 20, lvl: 0, street: 0, speed: 1, msg: '', pot: 0, viewer: 0, covered: false, winners: null, log: '' };
  const timers = []; let done = false; const later = (fn, ms) => timers.push(setTimeout(() => { if (!done) fn(); }, ms / S.speed));
  stage.innerHTML = `<style>${CARD_CSS}
  .pk{display:flex;flex-direction:column;gap:8px;padding:10px 10px 12px;min-height:min(560px,calc(100svh - 150px));touch-action:manipulation;--cw:clamp(46px,calc((min(100vw,900px) - 70px) / 6.4),78px)}
  .pk-top{display:flex;align-items:center;gap:8px;justify-content:space-between;flex-wrap:wrap}
  .pk-chip{background:rgba(13,21,23,.35);border-radius:999px;padding:6px 12px;font-weight:800;font-size:13px;white-space:nowrap}
  .pk-help{min-height:44px;min-width:56px;padding:0 14px;border-radius:999px;border:2px solid #fff;background:transparent;color:#fff;font:800 14px Manrope,system-ui,sans-serif;cursor:pointer;touch-action:manipulation}
  .pk-opps{display:flex;gap:8px;justify-content:center}
  .pk-seat{flex:1;max-width:260px;min-width:0;background:rgba(13,21,23,.28);border-radius:16px;padding:8px 6px;display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;position:relative;transition:box-shadow .2s,opacity .2s}
  .pk-seat.turn{box-shadow:0 0 0 3px #fff}.pk-seat.fold{opacity:.55}.pk-seat.out{opacity:.3}
  .pk-seat .who{font-size:14px;white-space:nowrap}.pk-seat .ch{font-weight:800;font-size:15px}.pk-seat .ch small{font-weight:700;opacity:.8;font-size:11px}
  .pk-seat .hc{display:flex;gap:4px;min-height:calc(var(--sw) * 1.4)}.pk-seat .hc .ck{--w:var(--sw)}
  .pk-opps{--sw:clamp(30px,calc(var(--cw) * .66),52px)}
  .pk-say{min-height:24px;font-weight:800;font-size:13px;background:#fff;color:#0d1517;border-radius:999px;padding:2px 10px;white-space:nowrap}.pk-say:empty{visibility:hidden}
  .pk-say.w{background:#0d1517;color:#fff}
  .pk-btn{position:absolute;top:-8px;right:-4px;width:26px;height:26px;border-radius:50%;background:#fff;color:#0d1517;font:900 12px Manrope,system-ui,sans-serif;display:grid;place-items:center;box-shadow:0 1px 4px rgba(0,0,0,.3)}
  .pk-mid{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:calc(var(--cw) * 2)}
  .pk-board{display:flex;gap:6px;justify-content:center}.pk-board .ck{--w:var(--cw)}
  .pk-slot{width:var(--cw);height:calc(var(--cw) * 1.4);border-radius:calc(var(--cw) * .11);border:2px dashed rgba(255,255,255,.35);flex:none}
  .pk-pot{font-weight:800;font-size:17px;background:rgba(13,21,23,.4);border-radius:999px;padding:6px 16px}
  .pk-log{font-weight:700;font-size:14px;min-height:20px;text-align:center;opacity:.95}
  .pk-me{display:flex;flex-direction:column;align-items:center;gap:8px}
  .pk-me .pk-seat{max-width:none;width:100%;flex-direction:row;justify-content:center;gap:14px;padding:10px}
  .pk-me .hc{--sw:calc(var(--cw) * 1.05)}.pk-me .hc .ck{cursor:default}
  .pk-me .info{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left}
  .pk-me .best{font-size:13px;font-weight:700;opacity:.9}
  .pk-acts{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;width:100%}
  .pk-a{min-height:58px;border-radius:16px;border:0;background:#fff;color:#014b54;font:800 17px Manrope,system-ui,sans-serif;cursor:pointer;touch-action:manipulation;box-shadow:0 3px 0 rgba(0,0,0,.2);padding:0 6px;line-height:1.1}
  .pk-a.dk{background:#0d1517;color:#fff}.pk-a.gr{background:#cfd8da;color:#0d1517}.pk-a:disabled{opacity:.4;cursor:default}
  .pk-a small{display:block;font-size:13px;font-weight:700;opacity:.8}
  .pk-raise{width:100%;background:#fff;color:#0d1517;border-radius:18px;padding:12px;display:flex;flex-direction:column;gap:10px;box-shadow:0 4px 14px rgba(0,0,0,.25)}
  .pk-pre{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
  .pk-pre button{min-height:56px;border-radius:14px;border:2px solid #017785;background:#fff;color:#014b54;font:800 15px Manrope,system-ui,sans-serif;touch-action:manipulation;cursor:pointer}
  .pk-pre button.on{background:#017785;color:#fff}
  .pk-rng{display:flex;align-items:center;gap:10px}.pk-rng input{flex:1;height:56px;accent-color:#017785;touch-action:pan-x}
  .pk-rng b{min-width:96px;text-align:right;font-size:18px}
  .pk-go{display:grid;grid-template-columns:1fr 2fr;gap:8px}
  .pk-ov{position:absolute;inset:0;display:flex;align-items:flex-start;justify-content:center;padding:18px;padding-top:max(18px,min(12%,80px));background:rgba(13,21,23,.55);border-radius:inherit;z-index:5}
  .pk-card{background:#fff;color:#0d1517;border-radius:22px;padding:22px 20px 18px;box-shadow:0 10px 40px rgba(13,21,23,.35);text-align:center;width:min(94%,440px);max-height:calc(100% - 20px);overflow:auto}
  .pk-card>img{width:min(62%,220px);height:auto;display:block;margin:0 auto 10px}
  .pk-card h3{font-family:Gilda,Georgia,serif;font-size:26px;margin:4px 0 6px;font-weight:400}.pk-card p{margin:0 0 14px;color:#3d4548;font-size:15px;line-height:1.45}
  .pk-card .kk{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#017785;margin-bottom:2px}
  .pk-card .free{display:inline-block;background:#e6f1f2;color:#014b54;border-radius:999px;padding:4px 12px;font-weight:800;font-size:13px;margin-bottom:12px}
  .pk-big{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:#017785;color:#fff;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;cursor:pointer}
  .pk-rank{list-style:none;margin:0 0 14px;padding:0;text-align:left;display:flex;flex-direction:column;gap:6px}
  .pk-rank li{display:flex;align-items:center;gap:10px;font-size:14px}.pk-rank li b{min-width:118px}.pk-rank .ex{display:flex;gap:2px}.pk-rank .ex .ck{--w:24px;box-shadow:0 0 0 1px #cfd8da}
  .pk-rank li small{color:#59666a;font-size:12px}
  @media (min-width:700px) and (min-height:1000px){.pk{--cw:clamp(60px,calc((min(100vw,900px) - 70px) / 6),94px)}.pk-opps{--sw:56px}}
  @media (max-width:560px){.pk-acts{grid-template-columns:1fr 1fr}.pk-a{font-size:16px}.pk-seat .who{font-size:12px}.pk-rank li b{min-width:96px;font-size:13px}.pk-rank .ex .ck{--w:20px}.pk-rank li small{display:none}.pk{--cw:clamp(44px,calc((100vw - 56px) / 5.6),62px)}}
  </style><div class="felt pk" id="pk">
    <div class="pk-top"><span class="pk-chip" id="pkH">Hand 1</span><span class="pk-chip" id="pkB">Blinds 10 / 20</span><button class="pk-help" id="pkRk" aria-label="Hand rankings">Hand rankings</button></div>
    <div class="pk-opps" id="pkO"></div>
    <div class="pk-mid"><div class="pk-board" id="pkBd"></div><div class="pk-pot" id="pkP">Pot 0</div><div class="pk-log" id="pkL"></div></div>
    <div class="pk-me"><div class="pk-seat" id="pkMe"></div><div id="pkA" style="width:100%"></div></div>
    <div class="pk-ov" id="pkOv"></div></div>`;
  const $ = s => stage.querySelector(s), OV = $('#pkOv');
  const blinds = () => BLINDS[Math.min(S.lvl, BLINDS.length - 1)];
  const alive = () => P.filter(p => !p.out), inHand = () => P.filter(p => !p.out && !p.folded), canAct = () => P.filter(p => !p.out && !p.folded && !p.allin);
  const nextSeat = (i, pred) => { for (let k = 1; k <= N; k++) { const j = (i + k) % N; if (pred(P[j], j)) return j; } return -1; };
  const potTotal = () => P.reduce((s, p) => s + p.total, 0);
  const meIdx = () => PASS ? S.viewer : 0;
  function seatHTML(p, i, big) { const isBtn = i === S.dealer && !p.out, showFace = p.show || (HUMAN(i) && i === meIdx() && !S.covered) , turn = S.cur === i && S.state === 'play';
    const cards = p.out ? '' : p.hole.length ? p.hole.map(c => showFace ? cardSpan(c) : cardBack()).join('') : '';
    const st = p.out ? 'Out' : p.say;
    return `${isBtn ? '<span class="pk-btn" title="Dealer">D</span>' : ''}<div class="hc">${cards}</div><div class="info"><span class="who">${!HUMAN(i) ? '<span class="av">R</span>' : ''}${p.name}</span><span class="ch">${fmt(p.chips)} <small>chips</small>${p.bet ? ` <small>· bet ${fmt(p.bet)}</small>` : ''}</span>${big && showFace && S.board.length >= 3 && !p.folded ? `<span class="best">${handName(evalHand(p.hole.concat(S.board)))}</span>` : ''}<span class="pk-say${S.winners && S.winners.includes(i) ? ' w' : ''}">${st}</span></div>`; }
  function paint() {
    const me = meIdx(); $('#pkH').textContent = MAXH ? `Hand ${Math.max(1, S.hand)} of ${MAXH}` : `Hand ${Math.max(1, S.hand)}`; const [sb, bb] = blinds(); $('#pkB').textContent = `Blinds ${sb} / ${bb}`;
    $('#pkO').innerHTML = P.map((p, i) => i === me ? '' : `<div class="pk-seat${S.cur === i && S.state === 'play' ? ' turn' : ''}${p.folded ? ' fold' : ''}${p.out ? ' out' : ''}" data-s="${i}">${seatHTML(p, i, false)}</div>`).join('');
    const m = $('#pkMe'); m.className = 'pk-seat' + (S.cur === me && S.state === 'play' ? ' turn' : '') + (P[me].folded ? ' fold' : ''); m.innerHTML = seatHTML(P[me], me, true);
    $('#pkBd').innerHTML = Array.from({ length: 5 }, (_, i) => S.board[i] != null ? cardSpan(S.board[i], S.fresh && i >= S.fresh ? 'in' : '') : '<span class="pk-slot"></span>').join('');
    $('#pkP').textContent = 'Pot ' + fmt(potTotal()); $('#pkL').textContent = S.log; S.fresh = 0; bar(); }
  let raiseOpen = false, raiseTo = 0;
  function bar() { const A = $('#pkA'), me = meIdx(), p = P[me];
    if (S.state !== 'play' || S.cur !== me || S.covered || !HUMAN(S.cur)) { A.innerHTML = S.state === 'between' && !S.ending ? `<div class="pk-acts" style="grid-template-columns:1fr"><button class="pk-a dk" id="pkNext">Next hand</button></div>` : `<div class="pk-acts" style="grid-template-columns:1fr"><button class="pk-a gr" disabled>${S.state === 'play' ? (HUMAN(S.cur) ? '…' : P[S.cur] ? P[S.cur].name + ' is thinking…' : '…') : ' '}</button></div>`; return; }
    const toCall = Math.min(S.curBet - p.bet, p.chips), minTo = Math.min(p.bet + p.chips, Math.max(S.curBet + S.minRaise, blinds()[1])), maxTo = p.bet + p.chips, canRaise = p.chips > toCall && canAct().some((q, k) => q !== p) ;
    if (raiseOpen && canRaise) { raiseTo = Math.max(minTo, Math.min(maxTo, raiseTo || minTo)); const pot = potTotal() + toCall, pre = [['Min', minTo], ['½ pot', p.bet + toCall + Math.round(pot / 2)], ['Pot', p.bet + toCall + pot], ['All-in', maxTo]].map(([l, v]) => [l, Math.max(minTo, Math.min(maxTo, v))]);
      A.innerHTML = `<div class="pk-raise"><div class="pk-pre">${pre.map(([l, v]) => `<button data-to="${v}" class="${v === raiseTo ? 'on' : ''}">${l}<br><small>${fmt(v)}</small></button>`).join('')}</div>
        <div class="pk-rng"><input type="range" id="pkR" min="${minTo}" max="${maxTo}" step="${Math.max(1, blinds()[0])}" value="${raiseTo}" aria-label="Raise amount"><b id="pkRv">${fmt(raiseTo)}</b></div>
        <div class="pk-go"><button class="pk-a gr" id="pkBack">Back</button><button class="pk-a dk" id="pkDo">${raiseTo >= maxTo ? 'All-in ' + fmt(maxTo) : (S.curBet ? 'Raise to ' : 'Bet ') + fmt(raiseTo)}</button></div></div>`; return; }
    raiseOpen = false;
    A.innerHTML = `<div class="pk-acts"><button class="pk-a gr" id="pkF">Fold</button><button class="pk-a" id="pkC">${toCall ? 'Call<small>' + fmt(toCall) + '</small>' : 'Check'}</button><button class="pk-a" id="pkRa" ${canRaise && p.chips > toCall ? '' : 'disabled'}>${S.curBet ? 'Raise' : 'Bet'}<small>${canRaise ? fmt(minTo) + '+' : '—'}</small></button><button class="pk-a dk" id="pkAll" ${p.chips ? '' : 'disabled'}>All-in<small>${fmt(p.chips)}</small></button></div>`; }
  function card(html) { OV.innerHTML = `<div class="pk-card">${html}</div>`; OV.style.display = ''; }
  function closeCard() { OV.style.display = 'none'; OV.innerHTML = ''; }
  const rankSheet = () => { const ex = [[[51, 50, 49, 48, 47], 'Royal flush', 'A K Q J 10, same suit'], [[34, 33, 32, 31, 30], 'Straight flush', 'Five in a row, same suit'], [[12, 25, 38, 51, 3], 'Four of a kind', 'Four of one rank'], [[11, 24, 37, 5, 18], 'Full house', 'Three plus a pair'], [[14, 18, 21, 23, 25], 'Flush', 'Five of one suit'], [[8, 20, 32, 44, 4], 'Straight', 'Five in a row'], [[9, 22, 35, 2, 43], 'Three of a kind', 'Three of one rank'], [[10, 23, 6, 32, 41], 'Two pair', 'Two different pairs'], [[12, 25, 7, 31, 41], 'Pair', 'Two of one rank'], [[12, 37, 7, 30, 41], 'High card', 'Nothing matches']];
    card(`<div class="kk">Best hand at the top</div><h3>Hand rankings</h3><ul class="pk-rank">${ex.map(([cs, n, d]) => `<li><b>${n}</b><span class="ex">${cs.map(c => cardSpan(c)).join('')}</span><small>${d}</small></li>`).join('')}</ul><p>Your best 5 cards count, using your 2 and the 5 on the table.</p><button class="pk-big" id="pkClose">Back to the table</button>`); };
  let sheetPrev = null;
  function intro() { card(`<img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="kk">${ROOM} game room</div><h3>Resort Hold'em</h3><div class="free">Play chips only · no money, no buy-in</div><p>${PASS ? `Two players on one device, ${fmt(START)} Relaxtay chips each. Pass the device when the screen says so, and don't peek at the other player's cards.` : `Texas hold'em against ${NOPP === 1 ? 'Relaxtay' : NOPP + ' Relaxtay players'}. Everyone starts with ${fmt(START)} Relaxtay chips, just for fun.`} ${MAXH ? `Most chips after ${MAXH} hands wins.` : `Win every chip at the table to win.`} The blinds go up every ${UP} hands.</p><button class="pk-big" id="pkGo">Deal me in</button>`); }
  // ---- hand flow
  function startHand() { if (S.ending || done) return; S.winners = null; S.hand++; if (S.hand > 1 && (S.hand - 1) % UP === 0) { S.lvl++; } closeCard(); raiseOpen = false;
    P.forEach(p => { p.hole = []; p.bet = 0; p.total = 0; p.folded = p.out; p.allin = false; p.acted = false; p.say = ''; p.show = false; });
    S.dealer = nextSeat(S.dealer, p => !p.out); S.deck = shuffle(newDeck()); S.board = []; S.street = 0;
    const al = alive().length, [sb, bb] = blinds(); const sbI = al === 2 ? S.dealer : nextSeat(S.dealer, p => !p.out), bbI = nextSeat(sbI, p => !p.out);
    for (let r = 0; r < 2; r++) P.forEach((p, i) => { if (!p.out) p.hole.push(S.deck.pop()); });
    post(sbI, sb, 'Small blind'); post(bbI, bb, 'Big blind'); S.curBet = bb; S.minRaise = bb;
    S.log = (S.hand > 1 && (S.hand - 1) % UP === 0 ? `Blinds go up to ${sb} / ${bb}. ` : '') + `${P[S.dealer].name === 'You' ? 'You have' : P[S.dealer].name + ' has'} the dealer button.`;
    S.state = 'play'; S.cur = nextSeat(bbI, p => !p.out && !p.folded && !p.allin); if (S.cur < 0) return later(runout, 600); begin(S.cur); }
  function post(i, amt, what) { const p = P[i], a = Math.min(amt, p.chips); p.chips -= a; p.bet += a; p.total += a; if (!p.chips) p.allin = true; p.say = what + ' ' + a; }
  function begin(i) { S.cur = i; if (PASS && HUMAN(i) && S.viewer !== i) { S.viewer = i; S.covered = true; paint(); return cover(i); } paint(); prompt(); }
  function cover(i) { card(`<img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="kk">Pass and play</div><h3>Pass to ${P[i].name}</h3><p>${P[1 - i].name}, hand the device over and look away. ${P[i].name}, tap when only you can see the screen.</p><button class="pk-big" id="pkShow">I'm ${P[i].name}: show my cards</button>`); ctx.status(`Pass the device to ${P[i].name}.`); }
  function prompt() { const i = S.cur, p = P[i]; if (HUMAN(i)) { const toCall = S.curBet - p.bet; ctx.status(`${PASS ? p.name + ': y' : 'Y'}our move. ${toCall ? 'Call ' + fmt(Math.min(toCall, p.chips)) + ', raise or fold.' : 'Check or bet.'}`); return; }
    ctx.status(`${p.name} is thinking…`); later(() => aiAct(i), LV.think[0] + Math.random() * (LV.think[1] - LV.think[0])); }
  function act(i, kind, to) { if (S.state !== 'play' || S.cur !== i) return false; const p = P[i], toCall = Math.min(S.curBet - p.bet, p.chips);
    if (kind === 'fold') { p.folded = true; p.say = 'Fold'; }
    else if (kind === 'call') { p.chips -= toCall; p.bet += toCall; p.total += toCall; p.say = toCall ? 'Call ' + fmt(toCall) : 'Check'; if (!p.chips) { p.allin = true; p.say = 'All-in ' + fmt(p.bet); } }
    else { to = Math.max(Math.min(p.bet + p.chips, to | 0), Math.min(p.bet + p.chips, S.curBet + 1)); const add = to - p.bet; const raise = to - S.curBet;
      p.chips -= add; p.total += add; p.bet = to; if (raise >= S.minRaise) { S.minRaise = raise; P.forEach(q => { if (q !== p) q.acted = false; }); } else if (raise > 0) P.forEach(q => { if (q !== p) q.acted = false; });
      const was = S.curBet; S.curBet = Math.max(S.curBet, to); p.say = !p.chips ? 'All-in ' + fmt(to) : (was ? 'Raise to ' : 'Bet ') + fmt(to); if (!p.chips) p.allin = true; }
    p.acted = true; S.cur = -1; S.log = `${p.name} ${p.say.charAt(0).toLowerCase() + p.say.slice(1)}.`; raiseOpen = false; raiseTo = 0;
    if (inHand().length === 1) { paint(); return later(() => award(true), 700), true; }
    const n = nextSeat(i, q => !q.out && !q.folded && !q.allin && (!q.acted || q.bet < S.curBet));
    if (n < 0) { paint(); later(nextStreet, 750); } else { paint(); later(() => begin(n), HUMAN(n) && !PASS ? 250 : 380); } return true; }
  function nextStreet() { P.forEach(p => { p.bet = 0; p.acted = false; if (!p.folded && !p.out && !p.allin) p.say = ''; }); S.curBet = 0; S.minRaise = blinds()[1];
    if (S.street >= 3) return showdown(); S.street++; const n0 = S.board.length; S.deck.pop(); if (S.street === 1) S.board.push(S.deck.pop(), S.deck.pop(), S.deck.pop()); else S.board.push(S.deck.pop()); S.fresh = n0;
    S.log = ['', 'The flop.', 'The turn.', 'The river.'][S.street];
    if (canAct().length <= 1) { paint(); return later(nextStreet, 1100); }
    const first = nextSeat(S.dealer, p => !p.out && !p.folded && !p.allin); S.cur = -1; paint(); later(() => begin(first), 500); }
  function runout() { nextStreet(); }
  function showdown() { const live = inHand(); live.forEach(p => p.show = true); award(false); }
  function award(uncontested) { S.state = 'between'; S.cur = -1; const tot = P.map(p => p.total), scores = P.map((p, i) => !p.folded && !p.out && S.board.length === 5 ? evalHand(p.hole.concat(S.board)) : -1);
    const levels = [...new Set(tot.filter(x => x > 0))].sort((a, b) => a - b); let prev = 0; const won = new Array(N).fill(0);
    for (const L of levels) { let amt = 0; P.forEach((p, i) => { amt += Math.max(0, Math.min(tot[i], L) - prev); }); const elig = P.map((p, i) => i).filter(i => tot[i] >= L && !P[i].folded && !P[i].out);
      prev = L; if (!elig.length) continue; let ws; if (uncontested || elig.length === 1) ws = elig; else { const best = Math.max(...elig.map(i => scores[i])); ws = elig.filter(i => scores[i] === best); }
      const share = Math.floor(amt / ws.length); ws.forEach((i, k) => won[i] += share + (k === 0 ? amt - share * ws.length : 0)); }
    P.forEach((p, i) => { p.chips += won[i]; p.total = 0; p.bet = 0; }); S.winners = won.map((w, i) => w > 0 ? i : -1).filter(i => i >= 0);
    const wNames = S.winners.map(i => P[i].name), nm = wNames.length > 1 ? wNames.join(' and ') + ' split' : (wNames[0] === 'You' ? 'You win' : wNames[0] + ' wins');
    S.winners.forEach(i => P[i].say = '+' + fmt(won[i]));
    S.log = uncontested ? `${nm} the pot of ${fmt(won.reduce((a, b) => a + b, 0))}.` : `${nm} with ${handName(scores[S.winners[0]])}.`;
    P.forEach(p => { if (!p.out && p.chips <= 0) { p.out = true; p.say = 'Out'; } }); if (PASS) S.covered = false;
    paint(); ctx.status(S.log);
    const humansLeft = P.filter((p, i) => HUMAN(i) && !p.out).length, botsLeft = P.filter((p, i) => !HUMAN(i) && !p.out).length;
    if ((PASS ? alive().length < 2 : (P[0].out || !botsLeft)) || (MAXH && S.hand >= MAXH)) { S.ending = true; paint(); return later(finish, 1500); }
    if (PASS) { P.forEach(p => p.show = true); paint(); }
  }
  function finish() { if (done) return; S.state = 'over'; paint(); const line = P.map(p => `${p.name} ${fmt(p.chips)}`).join(' · ');
    const top = Math.max(...P.map(p => p.chips)), leaders = P.map((p, i) => p.chips === top ? i : -1).filter(i => i >= 0);
    timers.forEach(clearTimeout); done = true;
    if (PASS) { const w = leaders.length === 1 ? P[leaders[0]].name : null; card(`<img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="kk">${ROOM} game room</div><h3>${w ? w + ' wins!' : "It's a tie"}</h3><p>${line}</p>`); ctx.status(line);
      setTimeout(() => w ? ctx.win({ title: w + ' wins!', text: `${w} won at Resort Hold'em. ${line}.`, score: 0 }) : ctx.lose({ title: "It's a tie", text: line }), 1200); return; }
    const won = leaders.length === 1 && leaders[0] === 0 && (MAXH ? true : !P.slice(1).some(p => !p.out));
    if (won) { card(`<img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="kk">${ROOM} game room</div><h3>You beat Relaxtay!</h3><p>${MAXH ? 'Most chips after ' + MAXH + ' hands. ' : 'You won every chip at the table. '}${line}</p>`); ctx.status('You won! ' + line);
      setTimeout(() => ctx.win({ text: `You beat Relaxtay at Resort Hold'em in the ${ROOM} game room! ${line}.`, score: Math.round(P[0].chips / 10) + 100 }), 1300); }
    else { const w = P[leaders[0]].name; card(`<img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="kk">${ROOM} game room</div><h3>${P[0].out ? 'Out of chips' : leaders.includes(0) ? "It's a tie" : w + ' won'}</h3><p>${line}</p>`); ctx.status(line);
      setTimeout(() => ctx.lose({ title: P[0].out ? 'Out of chips' : w + ' won', text: `${line}. Fold more of your weak starting hands, and raise when you have a pair or two high cards.` }), 1300); } }
  // ---- Relaxtay's play
  function aiAct(i) { if (S.state !== 'play' || S.cur !== i) return; const p = P[i], opp = inHand().length - 1, toCall = Math.min(S.curBet - p.bet, p.chips), pot = potTotal();
    let eq = equity(p.hole, S.board, Math.max(1, opp), 200); const odds = toCall / (pot + toCall), bb = blinds()[1], r = Math.random();
    if (S.board.length === 0) { eq += LV.loose * (1 - eq); } // easy plays looser preflop
    const strength = eq * (1 + .08 * (opp - 1)); // equity needed falls with more players
    const fair = 1 / (opp + 1), edge = strength - fair, sizeRaise = f => S.curBet + Math.max(S.minRaise, Math.round(pot * f / bb) * bb);
    if (r < LV.bluff && S.board.length >= 3 && toCall <= pot * .5 && opp <= 2) return act(i, 'raise', sizeRaise(.6));
    if (eq > LV.raiseAt + (opp - 1) * -.06 && Math.random() < LV.aggro) { const f = eq > .85 ? (Math.random() < .3 ? 9 : 1) : .55 + Math.random() * .4; return act(i, 'raise', sizeRaise(f)); }
    if (!toCall) return act(i, (edge > .12 && Math.random() < LV.aggro * .5) ? 'raise' : 'call', sizeRaise(.5));
    const stackRisk = toCall / Math.max(1, p.chips + p.bet), need = odds + LV.foldBias + stackRisk * LV.caution;
    if (strength >= need || (toCall <= bb && strength > .25)) return act(i, 'call');
    if (S.board.length === 0 && toCall <= bb * 2 && Math.random() < LV.loose * 2) return act(i, 'call');
    return act(i, 'fold'); }
  // ---- input
  stage.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return; const id = t.id, me = meIdx();
    if (id === 'pkGo') { fit(true); closeCard(); S.state = 'play'; startHand(); return; }
    if (id === 'pkRk') { sheetPrev = OV.style.display !== 'none' ? OV.innerHTML : null; rankSheet(); return; }
    if (id === 'pkClose') { if (sheetPrev) { OV.innerHTML = sheetPrev; sheetPrev = null; } else closeCard(); return; }
    if (id === 'pkShow') { S.covered = false; closeCard(); paint(); prompt(); return; }
    if (id === 'pkNext') { if (S.state === 'between') startHand(); return; }
    if (S.state !== 'play' || S.cur !== me || !HUMAN(me) || S.covered) return;
    if (id === 'pkF') act(me, 'fold'); else if (id === 'pkC') act(me, 'call'); else if (id === 'pkAll') act(me, 'raise', P[me].bet + P[me].chips);
    else if (id === 'pkRa') { raiseOpen = true; raiseTo = 0; bar(); } else if (id === 'pkBack') { raiseOpen = false; bar(); } else if (id === 'pkDo') act(me, 'raise', raiseTo);
    else if (t.dataset.to) { raiseTo = +t.dataset.to; bar(); } });
  stage.addEventListener('input', e => { if (e.target.id === 'pkR') { raiseTo = +e.target.value; const v = $('#pkRv'); if (v) v.textContent = fmt(raiseTo); const d = $('#pkDo'), mx = P[meIdx()].bet + P[meIdx()].chips; if (d) d.textContent = raiseTo >= mx ? 'All-in ' + fmt(mx) : (S.curBet ? 'Raise to ' : 'Bet ') + fmt(raiseTo); stage.querySelectorAll('.pk-pre button').forEach(b => b.classList.toggle('on', +b.dataset.to === raiseTo)); } });
  const FELT = $('#pk');
  function fit(scrollNow) {   /* fit1-20261108: the table (seats, board, your hand, the buttons) fits on screen with no scrolling — cards shrink to the height there is, the felt fills the rest */
    if (!document.body.contains(FELT)) return; let pr = FELT.querySelector('.f1pr'); if (!pr) { pr = document.createElement('i'); pr.className = 'f1pr'; pr.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none;width:var(--cw);height:0;left:0;top:0'; FELT.appendChild(pr); }
    FELT.style.height = ''; FELT.style.minHeight = '0'; FELT.style.removeProperty('--cw'); const cwN = Math.floor(pr.getBoundingClientRect().width) || 78;
    __f1Fit(stage, v => { if (v >= cwN) FELT.style.removeProperty('--cw'); else FELT.style.setProperty('--cw', v + 'px'); }, Math.min(cwN, 34), cwN);
    const nat = FELT.getBoundingClientRect().height, room = nat - __f1Over(stage); FELT.style.minHeight = '0'; FELT.style.height = Math.round(Math.max(nat, Math.min(room, 1000))) + 'px';
    if (scrollNow) { const top = document.querySelector('.top'), topH = top ? top.getBoundingClientRect().height : 0, t = FELT.getBoundingClientRect().top; window.scrollTo({ top: __f1Over(stage) > 0.5 ? Math.max(0, window.scrollY + t - topH - 8) : 0, behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' }); } }
  const MO1 = window.MutationObserver ? new MutationObserver(() => { if (FELT.scrollHeight > FELT.clientHeight + 2) fit(false); }) : null; if (MO1) MO1.observe($('#pkA'), { childList: true });
  __f1Later(() => fit(false), () => !done); addEventListener('orientationchange', onRz1); function onRz1() { fit(false); }
  const onRz = () => fit(false); window.addEventListener('resize', onRz); fit(false);
  intro(); paint(); ctx.status(`Resort Hold'em: play chips only. Tap Deal me in.`);
  stage._poker = { S, P, act, equity, evalHand, handName, start: () => { fit(true); closeCard(); S.state = 'play'; startHand(); }, me: meIdx, show: () => { if (S.covered) { S.covered = false; closeCard(); paint(); prompt(); } }, next: () => S.state === 'between' && startHand() };
  return { destroy() { done = true; timers.forEach(clearTimeout); window.removeEventListener('resize', onRz); removeEventListener('orientationchange', onRz1); if (MO1) MO1.disconnect(); } };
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

// Pool Key Mystery (Relaxtay Play): someone at the villa hid the pool key. Work out WHO hid it, in WHICH ROOM, and WHAT they hid it in.
// Original Relaxtay rules: no board and no dice. Each turn make a hunch (one person, one room, one hiding spot). The first player after you who
// holds any of those cards shows you one, privately. Your notebook fills in by itself. Solve it right to win; a wrong solve shows you one wrong card
// and you sit out your next turn. 3-6 players: you vs Relaxtay players, or pass and play. Engine on stage._pk.
export const WHO = ['Chef Marco', 'Lifeguard Lily', 'Gardener Gus', 'Housekeeper Hana', 'Handyman Hank', 'Concierge Cleo'];
export const WHERE = ['Kitchen', 'Game Room', 'Movie Room', 'Hot Tub', 'Pool House', 'Bedroom'];
export const WHAT = ['Beach Towel', 'Pool Float', 'Cooler', 'Flower Pot', 'Ice Bucket', 'Sun Hat'];
export const NAMES = [...WHO, ...WHERE, ...WHAT];
export const cat = c => Math.floor(c / 6);
const CATN = ['Who', 'Where', 'Hidden in'];
const shuffle = (a, R = Math.random) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export function deal(n, R = Math.random) {
  const env = [Math.floor(R() * 6), 6 + Math.floor(R() * 6), 12 + Math.floor(R() * 6)];
  const rest = shuffle([...Array(18).keys()].filter(c => !env.includes(c)), R), per = Math.floor(15 / n), hands = [];
  for (let p = 0; p < n; p++) hands.push(rest.slice(p * per, p * per + per).sort((a, b) => a - b));
  return { env, hands, up: rest.slice(n * per).sort((a, b) => a - b) };
}
// ---------- deduction (Relaxtay's notebook) ----------
export class Sleuth {
  constructor(n, me, hand, up, level = 'medium') { this.n = n; this.me = me; this.level = level; this.E = n; this.F = n + 1; this.size = Math.floor(15 / n); this.clauses = [];
    this.poss = []; for (let c = 0; c < 18; c++) { const s = new Set(); for (let p = 0; p < n; p++) s.add(p); s.add(this.E); this.poss.push(s); }
    for (const c of up) this.poss[c] = new Set([this.F]);
    for (let c = 0; c < 18; c++) if (!up.includes(c)) { if (hand.includes(c)) this.poss[c] = new Set([me]); else this.poss[c].delete(me); }
    this.run(); }
  fix(c, o) { if (this.poss[c].size === 1 && this.poss[c].has(o)) return false; this.poss[c] = new Set([o]); return true; }
  // asker made hunch h; passed = players who had none; shower = who showed (-1 none); card = the card when we saw it
  see(asker, h, passed, shower, card) {
    const L = this.level;
    if (L === 'hard' || (L === 'medium' && asker === this.me)) for (const p of passed) for (const c of h) if (this.poss[c].size > 1) this.poss[c].delete(p);
    if (shower >= 0) { if (card != null) this.fix(card, shower); else if (L === 'hard' && shower !== this.me) this.clauses.push({ p: shower, cs: h.slice() }); }
    else if (L === 'hard') for (const c of h) if (this.poss[c].size > 1 && asker !== this.me) { for (let p = 0; p < this.n; p++) if (p !== asker) this.poss[c].delete(p); }
    this.run();
  }
  told(c) { this.poss[c].delete(this.E); this.run(); }   // a wrong solve: this card is not in the envelope
  run() { if (this.level === 'easy') { this.envRule(); return; } let ch = true, k = 0; while (ch && k++ < 40) { ch = false; ch = this.envRule() || ch; ch = this.sizeRule() || ch; if (this.level === 'hard') ch = this.clauseRule() || ch; } }
  envRule() { let ch = false;
    for (let k = 0; k < 3; k++) { const cs = [0, 1, 2, 3, 4, 5].map(i => k * 6 + i), sure = cs.filter(c => this.poss[c].size === 1 && this.poss[c].has(this.E));
      if (sure.length) { for (const c of cs) if (c !== sure[0] && this.poss[c].has(this.E) && this.poss[c].size > 1) { this.poss[c].delete(this.E); ch = true; } }
      const can = cs.filter(c => this.poss[c].has(this.E)); if (can.length === 1 && this.poss[can[0]].size > 1) { this.fix(can[0], this.E); ch = true; } }
    return ch; }
  sizeRule() { let ch = false;
    for (let p = 0; p < this.n; p++) { const mine = [], may = []; for (let c = 0; c < 18; c++) { if (!this.poss[c].has(p)) continue; if (this.poss[c].size === 1) mine.push(c); else may.push(c); }
      if (mine.length === this.size && may.length) { for (const c of may) this.poss[c].delete(p); ch = true; }
      else if (mine.length + may.length === this.size && may.length) { for (const c of may) this.fix(c, p); ch = true; } }
    return ch; }
  clauseRule() { let ch = false; const keep = [];
    for (const cl of this.clauses) { if (cl.cs.some(c => this.poss[c].size === 1 && this.poss[c].has(cl.p))) continue; const left = cl.cs.filter(c => this.poss[c].has(cl.p));
      if (left.length === 1) { this.fix(left[0], cl.p); ch = true; continue; } if (!left.length) continue; cl.cs = left; keep.push(cl); }
    this.clauses = keep; return ch; }
  cands(k) { return [0, 1, 2, 3, 4, 5].map(i => k * 6 + i).filter(c => this.poss[c].has(this.E)); }
  owner(c) { return this.poss[c].size === 1 ? [...this.poss[c]][0] : -1; }
  solved() { const s = [0, 1, 2].map(k => this.cands(k)); return s.every(x => x.length === 1) ? s.map(x => x[0]) : null; }
  hunch(hand, R = Math.random) {
    const out = [];
    for (let k = 0; k < 3; k++) { const cs = this.cands(k), mineK = hand.filter(c => cat(c) === k);
      if (this.level === 'easy') { const un = [0, 1, 2, 3, 4, 5].map(i => k * 6 + i).filter(c => this.owner(c) < 0 || this.owner(c) === this.E); out.push((un.length ? un : cs)[Math.floor(R() * (un.length || cs.length))]); continue; }
      if (cs.length === 1 && mineK.length && (this.level === 'hard' || R() < .5)) { out.push(mineK[Math.floor(R() * mineK.length)]); continue; }
      const open = cs.filter(c => this.owner(c) !== this.E), pool = open.length ? open : cs;
      out.push(pool[Math.floor(R() * pool.length)]); }
    return out;
  }
  gamble(R = Math.random) { if (this.level !== 'easy') return null; const s = [0, 1, 2].map(k => this.cands(k)); const n = s[0].length * s[1].length * s[2].length; if (n <= 2 && R() < .4) return s.map(x => x[Math.floor(R() * x.length)]); return null; }
}
// ---------- art ----------
const SK = ['#f1cfa8', '#c98f62', '#e2b38a', '#8d5a3b', '#f3d5b5', '#a8714c'];
const face = (k, top, extra = '') => `<circle cx="50" cy="56" r="25" fill="${SK[k]}"/><circle cx="41" cy="56" r="3" fill="#0d1517"/><circle cx="59" cy="56" r="3" fill="#0d1517"/><path d="M42 67q8 6 16 0" stroke="#0d1517" stroke-width="3" fill="none" stroke-linecap="round"/>${top}${extra}`;
const ART = [
  face(0, `<path d="M28 40q-6-18 10-18q4-12 12-6q8-6 12 6q16 0 10 18z" fill="#fff" stroke="#c4d3d5" stroke-width="2"/><rect x="29" y="36" width="42" height="8" rx="3" fill="#fff" stroke="#c4d3d5" stroke-width="2"/>`, `<path d="M40 63q10-6 20 0q-4 4-10 2q-6 2-10-2z" fill="#3a2a20"/>`),
  face(1, `<path d="M24 52q2-30 26-30q24 0 26 30q-6-14-26-16q-20 2-26 16z" fill="#0d1517"/><path d="M22 44q28-14 56 0l-3 6q-25-10-50 0z" fill="#017785"/>`, `<path d="M70 70l8 6" stroke="#5d6d70" stroke-width="3"/><circle cx="80" cy="78" r="4" fill="#5d6d70"/>`),
  face(2, `<ellipse cx="50" cy="38" rx="38" ry="8" fill="#d8c9a8"/><path d="M32 38q2-18 18-18q16 0 18 18z" fill="#e8dcc0"/><rect x="32" y="33" width="36" height="5" fill="#017785"/>`),
  face(3, `<path d="M26 56q0-30 24-30q24 0 24 30q-4-18-24-18q-20 0-24 18z" fill="#3a2a20"/><circle cx="50" cy="24" r="9" fill="#3a2a20"/><path d="M28 40q22-10 44 0" stroke="#fff" stroke-width="5" fill="none"/>`),
  face(4, `<path d="M26 44q0-20 24-20q24 0 24 20z" fill="#5d6d70"/><path d="M48 42h30q2 5-4 6h-26z" fill="#5d6d70"/><text x="50" y="40" font-size="10" text-anchor="middle" fill="#fff" font-family="Manrope,sans-serif" font-weight="800">R</text>`, `<path d="M28 60q4 22 22 22q18 0 22-22q-6 10-22 10q-16 0-22-10z" fill="#5a3b28"/>`),
  face(5, `<path d="M26 54q-2-30 24-30q26 0 24 30q-3-16-12-20q-10 8-36 20z" fill="#0d1517"/>`, `<circle cx="41" cy="56" r="8" fill="none" stroke="#0d1517" stroke-width="2.5"/><circle cx="59" cy="56" r="8" fill="none" stroke="#0d1517" stroke-width="2.5"/><path d="M49 56h2" stroke="#0d1517" stroke-width="2.5"/><path d="M40 86l10 6 10-6-10-4z" fill="#017785"/>`),
  // rooms
  `<rect x="20" y="44" width="60" height="38" rx="5" fill="#fff" stroke="#017785" stroke-width="4"/><rect x="28" y="28" width="30" height="16" rx="4" fill="#5d6d70"/><path d="M58 32h14" stroke="#5d6d70" stroke-width="5" stroke-linecap="round"/><circle cx="36" cy="62" r="7" fill="none" stroke="#017785" stroke-width="3"/><circle cx="62" cy="62" r="7" fill="none" stroke="#017785" stroke-width="3"/><path d="M38 22q2-6 0-10M46 22q2-6 0-10" stroke="#9fb3b6" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  `<rect x="14" y="34" width="72" height="40" rx="8" fill="#017785"/><rect x="20" y="40" width="60" height="28" rx="4" fill="#029bab"/><circle cx="34" cy="54" r="4.5" fill="#fff"/><circle cx="62" cy="50" r="4.5" fill="#0d1517"/><circle cx="68" cy="58" r="4.5" fill="#fff"/><path d="M24 30l30 20" stroke="#d8c9a8" stroke-width="4" stroke-linecap="round"/><path d="M22 74v10M78 74v10" stroke="#0d1517" stroke-width="5"/>`,
  `<rect x="14" y="20" width="72" height="44" rx="5" fill="#0d1517"/><rect x="19" y="25" width="62" height="34" rx="2" fill="#5fd3dd"/><path d="M42 34v16l14-8z" fill="#fff"/><path d="M34 70h32l-4 16h-24z" fill="#fff" stroke="#017785" stroke-width="3"/><path d="M36 70l4 16M50 70v16M64 70l-4 16" stroke="#017785" stroke-width="2"/><circle cx="40" cy="67" r="4" fill="#fff8e6"/><circle cx="48" cy="65" r="4" fill="#fff8e6"/><circle cx="56" cy="66" r="4" fill="#fff8e6"/>`,
  `<ellipse cx="50" cy="62" rx="38" ry="16" fill="#5d6d70"/><ellipse cx="50" cy="58" rx="32" ry="11" fill="#5fd3dd"/><circle cx="38" cy="56" r="3" fill="#fff"/><circle cx="54" cy="60" r="2.5" fill="#fff"/><circle cx="62" cy="54" r="3" fill="#fff"/><path d="M36 40q4-8 0-14M50 40q4-8 0-14M64 40q4-8 0-14" stroke="#9fb3b6" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
  `<path d="M18 50l32-26 32 26z" fill="#0d1517"/><rect x="24" y="48" width="52" height="30" fill="#fff" stroke="#017785" stroke-width="3"/><rect x="44" y="58" width="12" height="20" fill="#017785"/><path d="M10 86q10-6 20 0t20 0 20 0 20 0" stroke="#029bab" stroke-width="5" fill="none"/>`,
  `<rect x="14" y="52" width="72" height="22" rx="4" fill="#017785"/><rect x="14" y="40" width="20" height="34" rx="4" fill="#0d1517"/><rect x="38" y="44" width="22" height="10" rx="5" fill="#fff"/><path d="M18 74v10M82 74v10" stroke="#0d1517" stroke-width="5"/><path d="M34 56h52" stroke="#fff" stroke-width="3" opacity=".5"/>`,
  // items
  `<rect x="20" y="30" width="60" height="40" rx="20" fill="#fff" stroke="#017785" stroke-width="3"/><path d="M34 31v38M50 30v40M66 31v38" stroke="#017785" stroke-width="7"/><circle cx="76" cy="50" r="10" fill="#e9f4f5" stroke="#017785" stroke-width="3"/>`,
  `<circle cx="50" cy="52" r="32" fill="#017785"/><circle cx="50" cy="52" r="14" fill="#eef7f8"/><path d="M50 20v14M50 70v14M18 52h14M68 52h14" stroke="#fff" stroke-width="9"/>`,
  `<rect x="18" y="38" width="64" height="40" rx="6" fill="#fff" stroke="#017785" stroke-width="4"/><rect x="18" y="38" width="64" height="12" rx="5" fill="#017785"/><path d="M36 38q0-14 14-14q14 0 14 14" stroke="#5d6d70" stroke-width="5" fill="none"/><rect x="40" y="58" width="20" height="6" rx="3" fill="#9fb3b6"/>`,
  `<path d="M30 56h40l-6 30h-28z" fill="#5d6d70"/><rect x="26" y="50" width="48" height="10" rx="3" fill="#0d1517"/><path d="M50 50q-4-22-18-26q2 16 18 26zM50 50q4-24 20-28q-2 18-20 28zM50 50v-34" stroke="#017785" stroke-width="3" fill="#2a9aa6"/>`,
  `<path d="M24 40h52l-6 44h-40z" fill="#c4d3d5" stroke="#5d6d70" stroke-width="3"/><path d="M20 40h60" stroke="#5d6d70" stroke-width="6" stroke-linecap="round"/><rect x="32" y="26" width="14" height="14" rx="3" fill="#e8fbff" stroke="#7fd0d8" stroke-width="2" transform="rotate(-12 39 33)"/><rect x="50" y="24" width="14" height="14" rx="3" fill="#e8fbff" stroke="#7fd0d8" stroke-width="2" transform="rotate(10 57 31)"/><path d="M30 40q-10 6-6 14M70 40q10 6 6 14" stroke="#5d6d70" stroke-width="3" fill="none"/>`,
  `<ellipse cx="50" cy="62" rx="40" ry="14" fill="#e8dcc0"/><path d="M28 60q0-30 22-30q22 0 22 30z" fill="#f2ead6"/><path d="M28 56q22 8 44 0v6q-22 8-44 0z" fill="#017785"/>`
];
export const cardSvg = c => `<svg viewBox="0 0 100 100" aria-hidden="true">${ART[c]}</svg>`;
// ---------- screen ----------
const SHORT = ['Marco', 'Lily', 'Gus', 'Hana', 'Hank', 'Cleo', 'Kitchen', 'Game Room', 'Movie Room', 'Hot Tub', 'Pool House', 'Bedroom', 'Towel', 'Float', 'Cooler', 'Flower Pot', 'Ice Bucket', 'Sun Hat'];
export function mount(stage, ctx) {
  if (ctx.variant.friend) { let F = null, dead = false; import('./poolkey-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, { cardSvg, NAMES, WHO, WHERE, WHAT }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-board3-poolkey: Play on 2+ devices (poolkey-friend.js)
  const V = ctx.variant || {}, NP = V.players || 3, LV = V.level || 'medium', HUMANS = V.humans || 1, PASS = HUMANS > 1;
  const PD = PASS ? [...Array(NP).keys()].map(i => 'Player ' + (i + 1)) : ['You', ...[...Array(NP - 1).keys()].map(i => 'Relaxtay ' + (i + 1))];
  const PN = PD.slice(); let NMC = null;
  const isAI = p => !PASS && p > 0;
  let alive = true, done = false, busy = false, SP = 1, turn = 0, rounds = 0, myTurns = 0, viewer = PASS ? -1 : 0, pick = [-1, -1, -1], marking = false;
  const timers = new Set(); const sleep = ms => new Promise(r => { const t = setTimeout(() => { timers.delete(t); r(); }, ms * SP); timers.add(t); });
  const D = deal(NP); const hands = D.hands, env = D.env, up = D.up;
  const sit = Array(NP).fill(0), told = [...Array(NP)].map(() => new Set());   // wrong-solve info per player
  const seen = [...Array(NP)].map(() => new Map());   // card -> who showed it (for the notebook of each human)
  const marks = [...Array(NP)].map(() => new Set());
  const AIS = [...Array(NP)].map((_, p) => isAI(p) ? new Sleuth(NP, p, hands[p], up, LV) : null);
  const log = [];
  const COL = ['#017785', '#0d1517', '#5d6d70', '#029bab', '#014b54', '#8a9a9c'];
  const NMT = i => PASS ? `<span data-pname="${i}" class="nm-tag" role="button" aria-label="Change player names"><span class="nm-t">${PN[i]}</span></span>` : PN[i];
  stage.innerHTML = `<style>
  .pk{position:relative;display:flex;flex-direction:column;gap:10px;width:min(100%,940px);margin:0 auto;font-family:Manrope,system-ui,sans-serif;color:#0d1517;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .pk-pl{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:2px}.pk-pl::-webkit-scrollbar{display:none}
  .pk-p{flex:1 0 auto;min-width:76px;display:flex;align-items:center;gap:6px;padding:6px 10px;border-radius:14px;background:#fff;border:2px solid #d9eef0;font:700 14px Manrope,sans-serif;white-space:nowrap}
  .pk-p.on{border-color:#017785;box-shadow:0 0 0 2px #017785}.pk-p i{width:12px;height:12px;border-radius:50%;flex:0 0 auto}.pk-p small{font-weight:600;color:#5b6b6e;font-size:12px}
  .pk-box{background:#fff;border-radius:20px;box-shadow:0 0 0 2px #d9eef0;padding:10px 10px 12px}
  .pk-h{display:flex;justify-content:space-between;align-items:center;margin:2px 4px 6px;font:800 13px Manrope,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#017785}.pk-h span{color:#5b6b6e;font-weight:600;letter-spacing:0;text-transform:none}
  .pk-row{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-bottom:8px}
  .pk-c{position:relative;border:0;border-radius:14px;background:#eef7f8;padding:4px 2px 6px;display:flex;flex-direction:column;align-items:center;gap:1px;font:700 11.5px/1.15 Manrope,sans-serif;color:#0d1517;cursor:pointer;touch-action:manipulation;min-height:78px;-webkit-tap-highlight-color:transparent}
  .pk-c svg{width:min(56px,100%);aspect-ratio:1;pointer-events:none}.pk-c b{font-weight:700;text-align:center;pointer-events:none;overflow-wrap:anywhere}
  .pk-c.sel{background:#017785;color:#fff;box-shadow:0 0 0 3px #014b54}.pk-c.sel svg{background:#fff;border-radius:12px}
  .pk-c.x{opacity:.5}.pk-c.x::after{content:'';position:absolute;left:12%;right:12%;top:38%;height:4px;background:#0d1517;border-radius:3px;transform:rotate(-24deg);opacity:.75}
  .pk-c em{position:absolute;top:2px;right:2px;font:800 9.5px Manrope,sans-serif;font-style:normal;background:#0d1517;color:#fff;border-radius:7px;padding:1px 5px;max-width:92%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;pointer-events:none}
  .pk-c em.me{background:#017785}.pk-c em.up{background:#5d6d70}
  .pk-acts{display:flex;gap:8px;flex-wrap:wrap}
  .pk-b{flex:1 1 120px;min-height:54px;border:0;border-radius:16px;background:#017785;color:#fff;font:800 17px Manrope,sans-serif;cursor:pointer;touch-action:manipulation}.pk-b:disabled{opacity:.35}
  .pk-b.alt{background:#0d1517}.pk-b.lite{background:#eef7f8;color:#017785;flex:0 1 auto;padding:0 16px}.pk-b.lite.on{background:#014b54;color:#fff}
  .pk-log{max-height:150px;overflow:auto;font:600 13.5px/1.35 Manrope,sans-serif;color:#33494c;padding:0 4px}.pk-log div{padding:5px 0;border-top:1px solid #e3eef0}.pk-log div:first-child{border-top:0}.pk-log b{color:#0d1517}
  .pk-ov{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(1,75,84,.55);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}
  .pk-ov.solid{background:#014b54}
  .pk-card{background:#fff;border-radius:24px;padding:22px 22px 18px;text-align:center;width:min(420px,100%);max-height:calc(100% - 8px);overflow:auto;box-shadow:0 20px 50px rgba(0,0,0,.25)}
  .pk-card h3{font-family:Gilda,Georgia,serif;font-weight:400;font-size:28px;margin:6px 0 6px}.pk-card p{margin:4px 0 14px;color:#33494c;font-weight:600;font-size:16px;line-height:1.4}
  .pk-logo{display:block;width:150px;height:40px;margin:0 auto;background:url(/play-preview/img/logo.png) center/contain no-repeat}
  .pk-trio{display:flex;justify-content:center;gap:8px;margin:6px 0 14px}.pk-trio .pk-c{width:96px;min-height:110px;font-size:13px;cursor:default}.pk-trio .pk-c svg{width:72px}
  .pk-trio .pk-c.pickme{cursor:pointer;box-shadow:0 0 0 3px #017785}
  .pk-go{min-height:56px;min-width:180px;border:0;border-radius:16px;background:#017785;color:#fff;font:800 18px Manrope,sans-serif;cursor:pointer;touch-action:manipulation}
  .pk-go.alt{background:#eef7f8;color:#017785;margin-top:8px}
  @media (min-width:700px){.pk-c{font-size:13px;min-height:96px}.pk-c svg{width:min(70px,100%)}.pk-log{max-height:200px;font-size:15px}}
  @media (max-width:440px){.pk-c{font-size:10.5px;letter-spacing:-.2px;padding:4px 1px 6px}}@media (max-width:360px){.pk-c{font-size:9.5px;min-height:70px}}
  </style><div class="pk" id="pk"><div class="pk-pl" id="pkPl"></div><div class="pk-box" id="pkPick"></div><div class="pk-acts"><button class="pk-b" id="pkAsk" disabled>Ask</button><button class="pk-b alt" id="pkSolve" disabled>Solve it</button><button class="pk-b lite" id="pkMark" aria-pressed="false">✏️ Mark</button></div>
  <div class="pk-box"><div class="pk-h">What happened<span id="pkTn"></span></div><div class="pk-log" id="pkLog"></div></div></div>`;
  const $ = s => stage.querySelector(s);
  const nm = p => PN[p];
  const chip = (c, cls = '', badge = '') => `<button class="pk-c ${cls}" data-c="${c}" type="button">${badge}${cardSvg(c)}<b>${SHORT[c]}</b></button>`;
  function info(p, c) {   // what player p's notebook knows about card c
    if (p < 0) return null; if (hands[p].includes(c)) return { t: 'Yours', k: 'me' }; if (up.includes(c)) return { t: 'Face up', k: 'up' };
    if (seen[p].has(c)) { const o = seen[p].get(c); return { t: isAI(o) && stage.clientWidth < 600 ? 'R' + o : nm(o), k: '' }; } if (told[p].has(c)) return { t: 'Not it', k: 'up' }; return null; }
  function drawPick() {
    const p = viewer; let h = '';
    for (let k = 0; k < 3; k++) { h += `<div class="pk-h">${CATN[k]}${k === 0 ? `<span>${p >= 0 ? (PASS ? nm(p) + '’s notebook' : 'Your notebook') : ''}</span>` : ''}</div><div class="pk-row">`;
      for (let i = 0; i < 6; i++) { const c = k * 6 + i, inf = info(p, c), x = inf || (p >= 0 && marks[p].has(c)); h += chip(c, (pick[k] === c ? 'sel ' : '') + (x ? 'x' : ''), inf ? `<em class="${inf.k}">${inf.t}</em>` : ''); }
      h += '</div>'; }
    $('#pkPick').innerHTML = h;
    const my = !done && !busy && viewer >= 0 && turn === viewer;
    $('#pkAsk').disabled = !(my && pick.every(c => c >= 0)); $('#pkSolve').disabled = !(my && pick.every(c => c >= 0));
    $('#pkMark').classList.toggle('on', marking); $('#pkMark').setAttribute('aria-pressed', marking ? 'true' : 'false');
  }
  function drawPl() { $('#pkPl').innerHTML = PN.map((n, p) => `<div class="pk-p ${p === turn && !done ? 'on' : ''}"><i style="background:${COL[p]}"></i>${NMT(p)}<small>${sit[p] ? ' · sits out' : ''}</small></div>`).join(''); $('#pkTn').textContent = rounds ? 'Round ' + rounds : ''; }
  function drawLog() { $('#pkLog').innerHTML = log.length ? log.slice(-14).reverse().map(l => `<div>${l}</div>`).join('') : '<div>Make a hunch to start. Pick one person, one room and one hiding spot, then tap Ask.</div>'; }
  function draw() { drawPl(); drawPick(); drawLog(); }
  const H = h => `<b>${WHO[h[0]]}</b> · <b>${WHERE[h[1] - 6]}</b> · <b>${WHAT[h[2] - 12]}</b>`;
  // overlays
  function overlay(html, solid = false) { const o = document.createElement('div'); o.className = 'pk-ov' + (solid ? ' solid' : ''); o.innerHTML = `<div class="pk-card">${html}</div>`; stage.appendChild(o); return o; }
  const waitBtn = (o, sel) => new Promise(r => { o.querySelectorAll(sel).forEach(b => b.addEventListener('click', () => { if (!o.isConnected) return; r(b); }, { once: true })); });
  async function cover(p) {   // pass-and-play: hand the device over
    viewer = -1; draw(); const o = overlay(`<span class="pk-logo" role="img" aria-label="Relaxtay"></span><h3>Pass to ${nm(p)}</h3><p>Only ${nm(p)} should look at the screen now.</p><button class="pk-go" data-ok>I’m ${nm(p)}</button>`, true);
    await waitBtn(o, '[data-ok]'); o.remove(); viewer = p; }
  // whoever is after the asker and holds a hunch card shows one
  function answer(asker, h) { const passed = []; for (let k = 1; k < NP; k++) { const p = (asker + k) % NP, has = h.filter(c => hands[p].includes(c)); if (has.length) return { passed, shower: p, has }; passed.push(p); } return { passed, shower: -1, has: [] }; }
  function tellAIs(asker, h, r, card) { for (let p = 0; p < NP; p++) if (AIS[p]) AIS[p].see(asker, h, r.passed, r.shower, p === asker || p === r.shower ? card : null); }
  async function ask(asker, h) {
    const r = answer(asker, h); let card = null;
    if (r.shower >= 0) {
      if (!PASS && r.shower === 0 && asker !== 0) {   // Relaxtay asked you: you pick what to show
        busy = true; draw(); ctx.status(`${nm(asker)} asked you. Pick a card to show`);
        const o = overlay(`<h3>${nm(asker)} asks</h3><p>${H(h)}<br>You have ${r.has.length > 1 ? 'some of these' : 'one of these'}. Tap one to show ${nm(asker)}. Only ${nm(asker)} sees it.</p><div class="pk-trio">${r.has.map(c => chip(c, 'pickme')).join('')}</div>`);
        const b = await waitBtn(o, '.pk-c'); o.remove(); card = +b.dataset.c;
      } else if (AIS[r.shower]) { const kn = r.has.filter(c => AIS[r.shower].poss && seenBy(asker, c)); card = (kn.length ? kn : r.has)[Math.floor(Math.random() * (kn.length ? kn.length : r.has.length))]; }
      else card = r.has[Math.floor(Math.random() * r.has.length)];
    }
    if (r.shower >= 0 && !isAI(asker)) seen[asker].set(card, r.shower);
    tellAIs(asker, h, r, card);
    const pass = r.passed.length ? ` ${r.passed.map(nm).join(', ')} had none.` : '';
    log.push(`<b>${nm(asker)}</b> asked ${H(h)}.${pass} ${r.shower >= 0 ? `<b>${nm(r.shower)}</b> showed ${!isAI(asker) && !PASS ? 'you' : nm(asker)} a card.` : '<b>Nobody</b> could show a card!'}`);
    return { r, card };
  }
  const shownTo = [...Array(NP)].map(() => new Set());
  function seenBy(asker, c) { return shownTo[asker].has(c); }
  async function humanAsk() {
    const p = turn, h = pick.slice(); busy = true; draw(); const { r, card } = await ask(p, h); if (r.shower >= 0) shownTo[p].add(card); myTurns++;
    const o = overlay(r.shower >= 0 ? `<h3>${nm(r.shower)} shows you</h3><div class="pk-trio">${chip(card)}</div><p>So it was not <b>${NAMES[card]}</b>. Your notebook crossed it out.</p><button class="pk-go" data-ok>OK</button>`
      : `<h3>Nobody had one!</h3><div class="pk-trio">${h.map(c => chip(c, hands[p].includes(c) ? 'x' : '')).join('')}</div><p>No other player holds any of these. ${h.some(c => hands[p].includes(c)) ? 'The ones that are not yours could be the answer!' : 'These could be the answer!'}</p><button class="pk-go" data-ok>OK</button>`);
    ctx.status(r.shower >= 0 ? `${nm(r.shower)} showed ${PASS ? nm(p) : 'you'} a card` : 'Nobody could show a card!');
    await waitBtn(o, '[data-ok]'); o.remove(); pick = [-1, -1, -1]; busy = false; next();
  }
  async function humanSolve() {
    const p = turn, h = pick.slice(); busy = true; draw();
    const o = overlay(`<h3>Solve it?</h3><div class="pk-trio">${h.map(c => chip(c)).join('')}</div><p>${H(h)}<br>Right and you win. Wrong and you sit out your next turn.</p><button class="pk-go" data-ok>Yes, solve it</button><br><button class="pk-go alt" data-no>Not yet</button>`);
    const b = await waitBtn(o, '[data-ok],[data-no]'); o.remove(); if (b.hasAttribute('data-no')) { busy = false; draw(); return; }
    myTurns++; await solve(p, h);
  }
  async function solve(p, h) {
    const right = h.every((c, k) => c === env[k]);
    if (right) { done = true; log.push(`<b>${nm(p)}</b> solved it: ${H(h)}!`); draw(); return reveal(p); }
    const wrong = h.filter((c, k) => c !== env[k]), show = wrong[Math.floor(Math.random() * wrong.length)]; told[p].add(show); if (AIS[p]) AIS[p].told(show); sit[p] = 1;
    log.push(`<b>${nm(p)}</b> tried to solve it with ${H(h)}, and was wrong. ${nm(p)} sits out a turn.`);
    if (!isAI(p)) { const o = overlay(`<h3>Not quite!</h3><div class="pk-trio">${chip(show, 'x')}</div><p><b>${NAMES[show]}</b> is wrong (only you see this). You sit out your next turn.</p><button class="pk-go" data-ok>OK</button>`); await waitBtn(o, '[data-ok]'); o.remove(); }
    pick = [-1, -1, -1]; busy = false; next();
  }
  async function reveal(w) {
    const o = overlay(`<span class="pk-logo" role="img" aria-label="Relaxtay"></span><h3>Mystery solved!</h3><div class="pk-trio">${env.map(c => chip(c)).join('')}</div><p><b>${WHO[env[0]]}</b> hid the pool key in the <b>${WHERE[env[1] - 6]}</b>, inside the <b>${WHAT[env[2] - 12].toLowerCase()}</b>.</p><button class="pk-go" data-ok>${PASS || w === 0 ? 'Yay!' : 'OK'}</button>`);
    ctx.status(`${nm(w)} solved it!`); await Promise.race([waitBtn(o, '[data-ok]'), sleep(6000)]); o.remove(); if (!alive) return;
    const story = `${WHO[env[0]]} hid it in the ${WHERE[env[1] - 6]}, inside the ${WHAT[env[2] - 12].toLowerCase()}.`;
    if (PASS) ctx.win({ title: nm(w) + ' wins!', text: `${nm(w)} solved the mystery. ${story} ${NP} players · just for fun.` });
    else if (w === 0) ctx.win({ text: `You solved it in ${myTurns} turns. ${story}`, score: Math.max(1, 60 - myTurns * 3) });
    else ctx.lose({ title: nm(w) + ' solved it', text: `${story} Tap New game to try again.` });
  }
  async function aiTurn(p) {
    busy = true; draw(); const S = AIS[p]; ctx.status(`${nm(p)} is thinking…`); await sleep(650); if (!alive) return;
    const sol = S.solved() || S.gamble(); if (sol) { ctx.status(`${nm(p)} is solving it…`); await sleep(700); if (!alive) return; return solve(p, sol); }
    const h = S.hunch(hands[p]); ctx.status(`${nm(p)} asks: ${WHO[h[0]]} · ${WHERE[h[1] - 6]} · ${WHAT[h[2] - 12]}`); log.push(`<b>${nm(p)}</b> is asking…`); drawLog(); await sleep(900); if (!alive) return; log.pop();
    const { r } = await ask(p, h); draw(); ctx.status(r.shower >= 0 ? `${nm(r.shower)} showed ${nm(p)} a card` : `Nobody could show ${nm(p)} a card!`);
    await sleep(900); if (!alive) return; busy = false; next();
  }
  async function next() {
    if (done || !alive) return;
    for (let k = 0; k < NP * 2; k++) { turn = (turn + 1) % NP; if (turn === 0) rounds++; if (sit[turn]) { sit[turn] = 0; log.push(`<b>${nm(turn)}</b> sits out this turn.`); continue; } break; }
    begin();
  }
  async function begin() {
    if (done || !alive) return; draw();
    if (isAI(turn)) return aiTurn(turn);
    if (PASS && viewer !== turn) { await cover(turn); if (!alive) return; }
    pick = [-1, -1, -1]; busy = false; draw(); ctx.status(`${PASS ? nm(turn) + ': your' : 'Your'} turn: pick who, where and what it was hidden in, then tap Ask`);
  }
  // taps
  stage.addEventListener('click', e => {
    const c = e.target.closest('.pk-c'); if (c && $('#pkPick').contains(c)) { const id = +c.dataset.c, k = cat(id);
      if (viewer < 0) return;
      if (marking) { if (info(viewer, id)) return; marks[viewer].has(id) ? marks[viewer].delete(id) : marks[viewer].add(id); drawPick(); return; }
      if (busy || done || turn !== viewer) return; pick[k] = pick[k] === id ? -1 : id; drawPick();
      if (pick.every(x => x >= 0)) ctx.status('Tap Ask to check your hunch, or Solve it if you are sure'); return; }
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'pkAsk' && !b.disabled) humanAsk();
    else if (b.id === 'pkSolve' && !b.disabled) humanSolve();
    else if (b.id === 'pkMark') { marking = !marking; drawPick(); ctx.status(marking ? 'Mark mode: tap a card to cross it out in your notebook (tap ✏️ Mark again to stop)' : 'Pick who, where and what, then tap Ask'); }
  });
  async function start() {
    log.length = 0; turn = 0; rounds = 1;
    if (up.length) log.push(`Face-up cards everyone can see: ${up.map(c => '<b>' + NAMES[c] + '</b>').join(', ')}.`);
    if (PASS) { viewer = -1; draw(); return begin(); }
    viewer = 0; draw(); begin();
  }
  const intro = overlay(`<span class="pk-logo" role="img" aria-label="Relaxtay"></span><h3>Pool Key Mystery</h3><p>Someone hid the pool key! Find out <b>who</b> hid it, in <b>which room</b>, and <b>what</b> they hid it in.<br>${NP} players${PASS ? ' · just for fun' : ` · you vs ${NP - 1} Relaxtay players · ${LV === 'easy' ? 'Easy' : LV === 'hard' ? 'Hard' : 'Medium'}`}</p><button class="pk-go" id="pkGo">Start</button>`);
  intro.querySelector('#pkGo').addEventListener('click', () => { intro.remove(); start(); }, { once: true });
  if (PASS) import('../names.js' + new URL(import.meta.url).search).then(m => { if (!alive) return; NMC = m.players(stage, { game: 'poolkey', variant: V.id, seats: PD.map((n, i) => ({ name: n, color: COL[i], label: 'Detective ' + (i + 1) })), onNames: n => { n.forEach((x, i) => { PN[i] = x; }); m.paint(stage, PN); draw(); } }); });
  viewer = PASS ? -1 : 0; draw(); ctx.status('Tap Start to play');
  stage._pk = { get done() { return done; }, get myTurn() { return !done && !busy && viewer >= 0 && turn === viewer && !stage.querySelector('.pk-ov'); }, get turn() { return turn; }, get viewer() { return viewer; }, env, hands, up, seen, told, pass: PASS, names: PN, speed(x) { SP = x; },
    // a perfect-notebook helper for tests: cards the current viewer cannot rule out
    open(k) { const p = viewer; return [0, 1, 2, 3, 4, 5].map(i => k * 6 + i).filter(c => !info(p, c)); } };
  return { destroy() { alive = false; if (NMC) NMC.destroy(); timers.forEach(clearTimeout); timers.clear(); stage.querySelectorAll('.pk-ov').forEach(o => o.remove()); } };
}

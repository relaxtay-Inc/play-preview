// Nine Men's Morris (Relaxtay Play): place your pieces, line up three in a row (a mill) to take one of Relaxtay's, then slide pieces along the lines.
// Down to 3 pieces you may fly to any open point. Fewer than 3 pieces, or no move, loses. You (teal) vs Relaxtay (black) or 2 players. Engine on stage._mm.
// Board: rings of 8 points (0 outer), point k of a ring runs clockwise from the top-left corner. Six Men's Morris = 2 rings, 6 pieces.
export function makeBoard(R = 3) {
  const G = R === 3 ? 7 : 5, m = (G - 1) / 2, P = [], adj = [], mills = [];
  for (let r = 0; r < R; r++) { const a = r, b = G - 1 - r; [[a, a], [m, a], [b, a], [b, m], [b, b], [m, b], [a, b], [a, m]].forEach(p => P.push(p)); }
  for (let i = 0; i < 8 * R; i++) adj.push([]);
  const link = (i, j) => { adj[i].push(j); adj[j].push(i); };
  for (let r = 0; r < R; r++) for (let k = 0; k < 8; k++) link(r * 8 + k, r * 8 + (k + 1) % 8);
  for (let r = 0; r < R - 1; r++) for (const k of [1, 3, 5, 7]) link(r * 8 + k, (r + 1) * 8 + k);
  for (let r = 0; r < R; r++) for (const k of [0, 2, 4, 6]) mills.push([r * 8 + k, r * 8 + k + 1, r * 8 + (k + 2) % 8]);
  if (R === 3) for (const k of [1, 3, 5, 7]) mills.push([k, 8 + k, 16 + k]);
  const millsOf = P.map((_, i) => mills.filter(ml => ml.includes(i)));
  return { R, G, N: 8 * R, P, adj, mills, millsOf };
}
export function newGame(R = 3, fly = true) {
  const B = makeBoard(R), men = R === 3 ? 9 : 6;
  return { B, men, fly, b: new Int8Array(B.N), hand: [0, men, men], turn: 1, ply: 0, quiet: 0, over: 0, why: '', last: null };
}
export const onBoard = (g, p) => { let n = 0; for (let i = 0; i < g.B.N; i++) if (g.b[i] === p) n++; return n; };
export const inMill = (g, i) => { const p = g.b[i]; return !!p && g.B.millsOf[i].some(ml => ml.every(j => g.b[j] === p)); };
const madeMill = (g, t, p) => g.B.millsOf[t].some(ml => ml.every(j => g.b[j] === p));
export function removable(g, p) {   // pieces of player p that may be taken
  const all = [], free = []; for (let i = 0; i < g.B.N; i++) if (g.b[i] === p) { all.push(i); if (!inMill(g, i)) free.push(i); }
  return free.length ? free : all;
}
export const flying = (g, p) => g.fly && g.hand[p] === 0 && onBoard(g, p) === 3;
// Base moves (no removal): {f:-1 place | from, t}
export function baseMoves(g, p) {
  const out = [], N = g.B.N;
  if (g.hand[p] > 0) { for (let i = 0; i < N; i++) if (!g.b[i]) out.push({ f: -1, t: i }); return out; }
  const fl = flying(g, p);
  for (let i = 0; i < N; i++) if (g.b[i] === p) { if (fl) { for (let j = 0; j < N; j++) if (!g.b[j]) out.push({ f: i, t: j }); } else for (const j of g.B.adj[i]) if (!g.b[j]) out.push({ f: i, t: j }); }
  return out;
}
export function allMoves(g, p) {   // with the removal folded in
  const q = 3 - p, out = [];
  for (const m of baseMoves(g, p)) {
    if (m.f >= 0) g.b[m.f] = 0; g.b[m.t] = p; const mill = madeMill(g, m.t, p);
    if (mill) { const rs = removable(g, q); if (rs.length) for (const r of rs) out.push({ f: m.f, t: m.t, r }); else out.push({ f: m.f, t: m.t, r: -1 }); }
    else out.push({ f: m.f, t: m.t, r: -1 });
    g.b[m.t] = 0; if (m.f >= 0) g.b[m.f] = p;
  }
  return out;
}
export function clone(g) { return { B: g.B, men: g.men, fly: g.fly, b: g.b.slice(), hand: g.hand.slice(), turn: g.turn, ply: g.ply, quiet: g.quiet, over: g.over, why: g.why, last: g.last }; }
export const QUIET_DRAW = 60;   // 30 moves each in the moving stage with no piece taken = draw
// Check the side to move: lost (fewer than 3, or no move) / draw.
export function settle(g) {
  const p = g.turn, q = 3 - p;
  if (g.hand[p] + onBoard(g, p) < 3) { g.over = q; g.why = 'pieces'; return; }
  if (g.hand[p] === 0 && !baseMoves(g, p).length) { g.over = q; g.why = 'blocked'; return; }
  if (g.quiet >= QUIET_DRAW) { g.over = 3; g.why = 'draw'; }
}
// Play a base move; returns true when it made a mill (the caller then calls take()).
export function play(g, m) {
  const p = g.turn; if (m.f >= 0) g.b[m.f] = 0; else g.hand[p]--; g.b[m.t] = p; g.ply++;
  g.last = { f: m.f, t: m.t, p, r: -1 };
  const mill = madeMill(g, m.t, p);
  if (!mill) { g.quiet = (g.hand[1] || g.hand[2]) ? 0 : g.quiet + 1; g.turn = 3 - p; settle(g); }
  return mill;
}
export function take(g, r) {   // finish a mill move: take piece r (or -1 when there is nothing to take)
  const p = g.turn; if (r >= 0) g.b[r] = 0; g.quiet = 0; if (g.last) g.last.r = r; g.turn = 3 - p; settle(g);
}
export function doMove(g, m) { if (play(g, m)) take(g, m.r); }
// ---------- Relaxtay ----------
function evalFor(g, p) {
  const q = 3 - p, ob = [0, onBoard(g, 1), onBoard(g, 2)];
  let s = (ob[p] + g.hand[p] - ob[q] - g.hand[q]) * 120;
  let two = 0, mills = 0;
  for (const ml of g.B.mills) { let a = 0, b = 0, e = 0; for (const j of ml) { if (g.b[j] === p) a++; else if (g.b[j] === q) b++; else e++; }
    if (a === 3) mills++; else if (b === 3) mills--; else if (a === 2 && e === 1) two++; else if (b === 2 && e === 1) two--; }
  s += mills * 22 + two * 14;
  if (!g.hand[p] && !g.hand[q]) { const mp = flying(g, p) ? 6 : baseMoves(g, p).length, mq = flying(g, q) ? 6 : baseMoves(g, q).length; s += (mp - mq) * 6; if (mq === 0 && !flying(g, q)) s += 400; }
  else { let bp = 0, bq = 0; for (let i = 0; i < g.B.N; i++) if (g.b[i]) { const free = g.B.adj[i].some(j => !g.b[j]); if (!free) { if (g.b[i] === p) bp++; else bq++; } } s += (bq - bp) * 8; }
  for (const i of [1, 3, 5, 7].map(k => 8 + k)) if (g.B.R === 3) { if (g.b[i] === p) s += 4; else if (g.b[i] === q) s -= 4; }   // the middle-ring crossings are strong
  return s;
}
function order(g, ms, p) {
  const sc = m => (m.r >= 0 ? 1000 : 0) + (inMillAfter(g, m, 3 - p) ? 300 : 0);
  return ms.map(m => [sc(m), m]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
}
function inMillAfter(g, m, q) { // does this move block a q mill (t is the open point of a q two-in-a-row)?
  return g.B.millsOf[m.t].some(ml => ml.filter(j => j !== m.t).every(j => g.b[j] === q));
}
function search(g, d, al, be, me, T) {
  if (g.over) return g.over === 3 ? 0 : (g.over === me ? 100000 + d : -100000 - d);
  if (d === 0 || performance.now() > T) return evalFor(g, me);
  const p = g.turn; let ms = order(g, allMoves(g, p), p);
  if (p === me) { let v = -Infinity; for (const m of ms) { const c = clone(g); doMove(c, m); v = Math.max(v, search(c, d - 1, al, be, me, T)); al = Math.max(al, v); if (al >= be) break; } return v; }
  let v = Infinity; for (const m of ms) { const c = clone(g); doMove(c, m); v = Math.min(v, search(c, d - 1, al, be, me, T)); be = Math.min(be, v); if (al >= be) break; } return v;
}
export function bestMove(g, level = 'medium') {
  const p = g.turn, ms = allMoves(g, p); if (!ms.length) return null;
  if (level === 'easy') {
    const mills = ms.filter(m => m.r >= 0);
    if (mills.length && Math.random() < .6) return mills[Math.floor(Math.random() * mills.length)];
    if (Math.random() < .45) return ms[Math.floor(Math.random() * ms.length)];
  }
  const maxD = level === 'easy' ? 1 : level === 'medium' ? 3 : 6, T = performance.now() + (level === 'hard' ? 900 : 400);
  let best = ms[0], sc = order(g, ms, p);
  for (let d = 1; d <= maxD; d++) {
    let bv = -Infinity, bm = null, al = -Infinity; const cand = [];
    for (const m of sc) { const c = clone(g); doMove(c, m); const v = search(c, d - 1, al, Infinity, p, d === 1 ? Infinity : T); cand.push([v, m]); if (v > bv) { bv = v; bm = m; } al = Math.max(al, v); }
    if (performance.now() > T && d > 1) break;
    best = bm; sc = cand.sort((a, b) => b[0] - a[0]).map(x => x[1]);
    if (level === 'medium' && cand.length > 1 && Math.random() < .12) { const alt = cand.filter(x => x[0] > bv - 25 && x[1] !== bm); if (alt.length) best = alt[0][1]; }
    if (bv > 50000) break;
  }
  return best;
}
// ---------- screen ----------
export function mount(stage, ctx) {
  if (ctx.variant.friend) { let F = null, dead = false; import('./board1-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, 'morris', { makeBoard, allMoves, baseMoves }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-morris: Play on 2 phones (board1-friend.js)
  const V = ctx.variant || {}, R = V.rings || 3, LV = V.level || 'medium', PASS = !!V.pass, AIFIRST = !!V.aiFirst, FLY = V.fly !== false;
  const TITLE = R === 3 ? 'Nine Men’s Morris' : 'Six Men’s Morris';
  const PD = ['Player 1', 'Player 2'], PN = PD.slice(); let NMC = null;
  const NMT = i => `<span data-pname="${i}" class="nm-tag" role="button" aria-label="Change player names"><span class="nm-t">${PN[i]}</span></span>`;
  const g = newGame(R, FLY); let alive = true, done = false, busy = false, sel = -1, mill = false, SP = 1, moves = 0; const timers = new Set();
  const sleep = ms => new Promise(r => { const t = setTimeout(() => { timers.delete(t); r(); }, ms * SP); timers.add(t); });
  const U = 100, G = g.B.G, W = G * U, ME = 1, AI = 2;
  const xy = i => [g.B.P[i][0] * U + U / 2, g.B.P[i][1] * U + U / 2];
  let lines = `<rect width="${W}" height="${W}" rx="34" fill="#eef7f8"/>`;
  for (let r = 0; r < R; r++) { const a = r * U + U / 2, b = (G - 1 - r) * U + U / 2; lines += `<rect x="${a}" y="${a}" width="${b - a}" height="${b - a}" fill="none" stroke="#7fb6bd" stroke-width="8" stroke-linejoin="round"/>`; }
  { const m = (G - 1) / 2 * U + U / 2, a = U / 2, b = (R - 1) * U + U / 2, c = (G - R) * U + U / 2, e = (G - 1) * U + U / 2;
    lines += `<path d="M${m} ${a}V${b}M${m} ${c}V${e}M${a} ${m}H${b}M${c} ${m}H${e}" stroke="#7fb6bd" stroke-width="8" stroke-linecap="round"/>`; }
  for (let i = 0; i < g.B.N; i++) { const [x, y] = xy(i); lines += `<circle cx="${x}" cy="${y}" r="13" fill="#5d8f95"/>`; }
  { const m = (G - 1) / 2 * U + U / 2, s = R === 3 ? 124 : 96; lines += `<image href="/play-preview/img/logo.png" x="${m - s / 2}" y="${m - s * .14}" width="${s}" height="${s * .28}" opacity=".3" preserveAspectRatio="xMidYMid meet"/>`; }
  stage.innerHTML = `<style>
  .mm-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .mm-bd{position:relative;width:min(100%,860px,max(280px,calc(100vh - 330px)));aspect-ratio:1;border-radius:20px;overflow:hidden;box-shadow:0 0 0 4px #014b54,var(--sh);touch-action:none;background:#eef7f8}
  .mm-bd svg{display:block;width:100%;height:100%}
  .mm-pc{transition:transform .32s cubic-bezier(.3,.8,.3,1),opacity .3s}
  .mm-bar{display:flex;gap:8px;align-items:stretch;justify-content:center;width:min(100%,860px);font:700 15px Manrope,system-ui,sans-serif;color:#0d1517}
  .mm-p{flex:1 1 0;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:4px;padding:6px 12px;border-radius:14px;background:#fff;border:2px solid #d9eef0;min-height:56px;box-sizing:border-box}
  .mm-p.on{border-color:#017785;box-shadow:0 0 0 2px #017785}
  .mm-n{display:flex;align-items:center;gap:8px;white-space:nowrap;overflow:hidden}.mm-n svg{flex:0 0 auto;width:24px;height:24px}
  .mm-h{display:flex;flex-wrap:wrap;gap:3px;min-height:12px;align-items:center;font:600 12px Manrope,sans-serif;color:#5b6b6e}.mm-h i{width:11px;height:11px;border-radius:50%;display:inline-block}
  @media (max-width:640px){.mm-p{padding:4px 8px;font-size:14px}.mm-h i{width:9px;height:9px}}
  .mm-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(1,75,84,.55);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}
  .mm-card{background:#fff;border-radius:22px;padding:22px 24px;text-align:center;max-width:86%;box-shadow:0 20px 50px rgba(0,0,0,.25);font-family:Manrope,system-ui,sans-serif}
  .mm-card h3{font-family:Gilda,Georgia,serif;font-weight:400;font-size:28px;margin:6px 0 4px;color:#0d1517}.mm-card p{margin:4px 0 14px;color:#33494c;font-weight:600}
  .mm-logo{display:block;width:150px;height:40px;margin:0 auto;background:url(/play-preview/img/logo.png) center/contain no-repeat}
  .mm-go{min-height:56px;min-width:180px;border:0;border-radius:16px;background:#017785;color:#fff;font:800 18px Manrope,sans-serif;cursor:pointer;touch-action:none}.mm-go.tdov{background:#014b54}
  @keyframes mmPulse{0%,100%{opacity:.95}50%{opacity:.35}}.mm-pulse{animation:mmPulse 1s ease-in-out infinite}
  </style>
  <div class="mm-wrap"><div class="mm-bd" id="mmB"><svg viewBox="0 0 ${W} ${W}" id="mmS">${lines}<g id="mmL"></g><g id="mmT"></g><g id="mmG"></g><g id="mmH"></g></svg>
   <div class="mm-ov" id="mmOv"><div class="mm-card"><span class="mm-logo" role="img" aria-label="Relaxtay"></span><h3>${TITLE}</h3><p>${PASS ? 'Two players on one screen. Make mills of three to take the other player’s pieces.<br>2 players · just for fun' : `Make mills of three to take Relaxtay’s pieces. Leave it with 2 pieces, or no move, to win.<br>${g.men} pieces each · ${LV === 'easy' ? 'Easy' : LV === 'hard' ? 'Hard' : 'Medium'}${AIFIRST ? ' · Relaxtay starts' : ''}${FLY ? '' : ' · no flying'}`}</p><button class="mm-go" id="mmGo">Start</button></div></div></div>
   <div class="mm-bar"><div class="mm-p" id="mmP1"><div class="mm-n"><svg viewBox="-50 -50 100 100"><circle r="40" fill="#017785" stroke="#fff" stroke-width="8"/><circle r="12" fill="#fff"/></svg>${PASS ? NMT(0) : 'You'}</div><div class="mm-h" id="mmH1"></div></div>
   <div class="mm-p" id="mmP2"><div class="mm-n"><svg viewBox="-50 -50 100 100"><circle r="40" fill="#0d1517" stroke="#5d6d70" stroke-width="4"/></svg>${PASS ? NMT(1) : 'Relaxtay'}</div><div class="mm-h" id="mmH2"></div></div></div></div>`;
  const $ = s => stage.querySelector(s), SV = $('#mmS'), GG = $('#mmG'), HL = $('#mmH'), TG = $('#mmT'), LG = $('#mmL');
  const NAME = p => PASS ? PN[p - 1] : p === ME ? 'You' : 'Relaxtay';
  // pieces are kept as elements so they slide
  let pid = 0; const at = new Map();   // point -> element
  const pieceSvg = p => p === ME ? `<circle r="36" fill="#017785" stroke="#fff" stroke-width="7"/><circle r="12" fill="#fff"/>` : `<circle r="36" fill="#0d1517" stroke="#3a4648" stroke-width="3"/><circle cx="-10" cy="-11" r="8" fill="#fff" opacity=".2"/>`;
  const NS = 'http://www.w3.org/2000/svg';
  const handXY = p => [p === ME ? U * .6 : W - U * .6, W + U];
  function addPiece(i, p) { const e = document.createElementNS(NS, 'g'); e.setAttribute('class', 'mm-pc'); e.innerHTML = pieceSvg(p); const [hx, hy] = handXY(p); e.style.transform = `translate(${hx}px,${hy}px)`; GG.appendChild(e); at.set(i, e);
    e.getBoundingClientRect(); requestAnimationFrame(() => { const [x, y] = xy(i); e.style.transform = `translate(${x}px,${y}px)`; }); }
  function movePiece(f, t) { const e = at.get(f); at.delete(f); at.set(t, e); const [x, y] = xy(t); e.style.transform = `translate(${x}px,${y}px)`; GG.appendChild(e); }
  function dropPiece(i) { const e = at.get(i); at.delete(i); if (!e) return; e.style.opacity = '0'; e.style.transform += ' scale(.3)'; setTimeout(() => e.remove(), 350); }
  function hand() { for (const p of [1, 2]) { const ob = onBoard(g, p), h = g.hand[p], col = p === ME ? '#017785' : '#0d1517'; $('#mmH' + p).innerHTML = h ? `${('<i style="background:' + col + '"></i>').repeat(h)}<span>&nbsp;${h} to place</span>` : `<span>${ob} on board${flying(g, p) ? ' · can fly' : ''}</span>`; } }
  const targets = () => { const p = g.turn; if (mill) return []; if (g.hand[p] > 0) return baseMoves(g, p).map(m => m.t); if (sel < 0) return []; return baseMoves(g, p).filter(m => m.f === sel).map(m => m.t); };
  const movable = () => { const p = g.turn; if (g.hand[p] > 0 || mill) return []; return [...new Set(baseMoves(g, p).map(m => m.f))]; };
  function draw() {
    const human = !done && !busy && (PASS || g.turn === ME);
    let t = ''; if (human) { const ts = targets(); const ph = g.hand[g.turn] > 0;
      for (const i of ts) { const [x, y] = xy(i); t += ph ? `<circle cx="${x}" cy="${y}" r="24" fill="#017785" opacity=".18"/>` : `<circle cx="${x}" cy="${y}" r="30" fill="none" stroke="#017785" stroke-width="6" stroke-dasharray="10 8"/><circle cx="${x}" cy="${y}" r="10" fill="#017785"/>`; }
      if (sel < 0 && !mill) for (const i of movable()) { const [x, y] = xy(i); t += `<circle cx="${x}" cy="${y}" r="44" fill="none" stroke="#017785" stroke-width="3" opacity=".45"/>`; } }
    TG.innerHTML = t;
    let h = ''; if (sel >= 0) { const [x, y] = xy(sel); h += `<circle cx="${x}" cy="${y}" r="46" fill="none" stroke="#017785" stroke-width="8"/>`; }
    if (mill && human) for (const i of removable(g, 3 - g.turn)) { const [x, y] = xy(i); h += `<g class="mm-pulse"><circle cx="${x}" cy="${y}" r="45" fill="none" stroke="${g.turn === ME ? '#0d1517' : '#017785'}" stroke-width="7" stroke-dasharray="12 7"/></g><path d="M${x - 11} ${y - 11}L${x + 11} ${y + 11}M${x + 11} ${y - 11}L${x - 11} ${y + 11}" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`; }
    if (g.last && !mill && !done) { const [x, y] = xy(g.last.t); h += `<circle cx="${x}" cy="${y}" r="48" fill="none" stroke="${g.last.p === ME ? '#017785' : '#0d1517'}" stroke-width="4" opacity=".35"/>`; }
    HL.innerHTML = h;
    $('#mmP1').classList.toggle('on', g.turn === ME && !done); $('#mmP2').classList.toggle('on', g.turn === AI && !done); hand();
  }
  function flashMill(t, p) { const ml = g.B.millsOf[t].filter(ml => ml.every(j => g.b[j] === p)); let s = '';
    for (const m of ml) { const pts = m.map(xy).sort((a, b) => a[0] - b[0] || a[1] - b[1]); s += `<path d="M${pts[0][0]} ${pts[0][1]}L${pts[2][0]} ${pts[2][1]}" stroke="${p === ME ? '#017785' : '#0d1517'}" stroke-width="30" stroke-linecap="round" opacity=".28"/>`; }
    LG.innerHTML = s; const k = setTimeout(() => { if (LG) LG.innerHTML = ''; }, 1500 * SP); timers.add(k); }
  function prompt() {
    if (done) return; const p = g.turn, who = PASS ? PN[p - 1] + ': ' : '';
    if (!PASS && p !== ME) return;
    if (mill) { ctx.status(`${who}Mill! Tap ${PASS ? 'one of ' + PN[2 - p] + '’s' : 'a Relaxtay'} piece to take it`); return; }
    if (g.hand[p] > 0) { ctx.status(`${who}${PASS ? 'place' : 'Your turn: place'} a piece on any open point (${g.hand[p]} left)`); return; }
    if (flying(g, p)) { ctx.status(sel < 0 ? `${who}3 pieces left: you can fly. Tap a piece, then any open point` : `${who}Now tap any open point`); return; }
    ctx.status(sel < 0 ? `${who}${PASS ? 'tap' : 'Your turn: tap'} a piece, then a lit point next to it` : `${who}Tap a lit point to move there (or tap another piece)`);
  }
  async function finish() {
    done = true; draw(); await sleep(500); if (!alive) return; const w = g.over;
    const reason = q => g.why === 'blocked' ? `${NAME(q)} ${q === ME && !PASS ? 'have' : 'has'} no move left` : `${NAME(q)} ${q === ME && !PASS ? 'are' : 'is'} down to 2 pieces`;
    if (w === 3) { ctx.status('Draw'); ctx.lose({ title: 'Draw', text: '30 moves each without a mill. Nobody wins this one.' }); return; }
    if (PASS) { ctx.status(PN[w - 1] + ' wins!'); ctx.win({ title: PN[w - 1] + ' wins!', text: `${reason(3 - w)}. 2 players · just for fun.` }); return; }
    if (w === ME) { ctx.status('You won!'); ctx.win({ text: `${reason(AI)}. You won in ${moves} moves.`, score: Math.max(1, 200 - moves) }); }
    else { ctx.status('Relaxtay won.'); ctx.lose({ title: 'Relaxtay wins', text: `${reason(ME)}. Tap New game to try again.` }); }
  }
  // apply a base move on screen; returns true when a mill needs a take
  function show(m) { const p = g.turn; if (m.f >= 0) movePiece(m.f, m.t); else addPiece(m.t, p); const mk = play(g, m); if (p === ME || PASS) moves += p === ME || PASS ? 1 : 0; if (mk) flashMill(m.t, p); return mk; }
  function showTake(r) { if (r >= 0) dropPiece(r); take(g, r); }
  async function aiTurn() {
    busy = true; draw(); ctx.status('Relaxtay is thinking…'); await sleep(420); if (!alive) return;
    const t0 = performance.now(); const m = bestMove(g, LV); const dt = performance.now() - t0; if (dt < 200) await sleep(200 - dt); if (!alive) return;
    if (!m) { g.over = ME; g.why = 'blocked'; return finish(); }
    if (show(m)) { draw(); ctx.status('Relaxtay made a mill!'); await sleep(850); if (!alive) return; showTake(m.r); }
    busy = false; if (g.over) return finish(); draw(); prompt();
  }
  async function afterHuman() { if (g.over) return finish(); if (PASS) { draw(); prompt(); return; } await aiTurn(); }
  async function human(i) {
    if (busy || done || (!PASS && g.turn !== ME) || i < 0) return; const p = g.turn, q = 3 - p;
    if (mill) { if (!removable(g, q).includes(i)) { ctx.status(g.b[i] === q ? 'That piece is in a mill. Take one that is not in a mill' : 'Mill! Tap one of the other side’s pieces to take it'); return; }
      mill = false; showTake(i); draw(); busy = true; await sleep(380); busy = false; return afterHuman(); }
    if (g.hand[p] > 0) { if (g.b[i]) return; busy = true; const mk = show({ f: -1, t: i }); sel = -1; await sleep(330); busy = false; if (!alive) return;
      if (mk) { if (removable(g, q).length) { mill = true; draw(); prompt(); return; } showTake(-1); } draw(); return afterHuman(); }
    if (g.b[i] === p) { sel = sel === i ? -1 : i; if (sel >= 0 && !targets().length) { ctx.status('That piece is stuck. Pick another one'); sel = -1; draw(); return; } draw(); prompt(); return; }
    if (sel >= 0 && !g.b[i] && targets().includes(i)) { busy = true; const f = sel; sel = -1; const mk = show({ f, t: i }); await sleep(360); busy = false; if (!alive) return;
      if (mk) { if (removable(g, q).length) { mill = true; draw(); prompt(); return; } showTake(-1); } draw(); return afterHuman(); }
    if (sel >= 0 && !g.b[i]) { ctx.status(flying(g, p) ? 'Tap an open point' : 'Pieces move along a line to the next point'); return; }
  }
  const near = (cx, cy) => { const r = SV.getBoundingClientRect(), x = (cx - r.left) / r.width * W, y = (cy - r.top) / r.height * W; let bi = -1, bd = 1e9;
    for (let i = 0; i < g.B.N; i++) { const [px, py] = xy(i), d = Math.hypot(px - x, py - y); if (d < bd) { bd = d; bi = i; } } return bd < U * .6 ? bi : -1; };
  let GU = 0; const ghost = e => { if (performance.now() < GU && !stage.contains(e.target)) { e.preventDefault(); e.stopPropagation(); } }; document.addEventListener('click', ghost, true);
  let press = null;
  const onDown = e => { if (e.button > 0 || press) return; const b = e.target.closest && e.target.closest('button'); if (b && b.disabled) return; const bd = !b && e.target.closest && e.target.closest('#mmB'); if (!b && !bd) return; if (bd && e.target.closest('[data-pname]')) return; e.preventDefault(); press = { id: e.pointerId, b, x: e.clientX, y: e.clientY }; b && b.classList.add('tdov'); };
  const onUp = e => { if (!press || e.pointerId !== press.id) return; const p = press; press = null; GU = performance.now() + 600; p.b && p.b.classList.remove('tdov'); if (e.type === 'pointercancel') return;
    const moved = Math.hypot(e.clientX - p.x, e.clientY - p.y);
    if (p.b) { if (moved > 30) return; if (p.b.id === 'mmGo') { $('#mmOv').remove(); start(); } return; }
    const a = near(p.x, p.y); if (moved <= 30) { human(a); return; }
    // a drag: from one of your pieces to a lit point
    const z = near(e.clientX, e.clientY); if (a >= 0 && z >= 0 && a !== z && g.b[a] === g.turn && !mill && !g.hand[g.turn] && !busy && !done && (PASS || g.turn === ME)) { sel = a; if (targets().includes(z)) human(z); else { draw(); prompt(); } } };
  stage.addEventListener('pointerdown', onDown); window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onUp);
  function start() { if (AIFIRST && !PASS) { g.turn = AI; aiTurn(); } else { g.turn = ME; draw(); prompt(); } }
  if (PASS) import('../names.js' + new URL(import.meta.url).search).then(m => { if (!alive) return; NMC = m.players(stage, { game: 'morris', variant: V.id, seats: [{ name: PD[0], color: '#017785', label: 'Teal pieces' }, { name: PD[1], color: '#0d1517', label: 'Black pieces' }], onNames: n => { PN[0] = n[0]; PN[1] = n[1]; m.paint(stage, PN); if (!stage.querySelector('#mmOv')) prompt(); } }); });
  draw(); ctx.status('Tap Start to play');
  stage._mm = { g, get done() { return done; }, get myTurn() { return (PASS || g.turn === ME) && !busy && !done; }, get mill() { return mill; }, get sel() { return sel; }, pass: PASS, names: PN, speed(x) { SP = x; }, best: lv => bestMove(g, lv || 'hard'), removable: () => removable(g, 3 - g.turn), all: () => allMoves(g, g.turn),
    screen(i) { const r = SV.getBoundingClientRect(), [x, y] = xy(i); return [r.left + x / W * r.width, r.top + y / W * r.height]; } };
  return { destroy() { alive = false; if (NMC) NMC.destroy(); document.removeEventListener('click', ghost, true); timers.forEach(clearTimeout); timers.clear(); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onUp); } };
}

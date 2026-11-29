// Chess vs the Relaxtay computer (3 levels) or pass and play. Full rules: castling, en passant, promotion, check, mate, draws.
import { piece } from '/play-preview/art.js';
const VAL = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
const PST = {
  p: [0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,10,10,20,30,30,20,10,10,5,5,10,25,25,10,5,5,0,0,0,20,20,0,0,0,5,-5,-10,0,0,-10,-5,5,5,10,10,-20,-20,10,10,5,0,0,0,0,0,0,0,0],
  n: [-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
  b: [-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],
  r: [0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,0,5,5,0,0,0],
  q: [-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
  k: [-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,0,0,0,0,20,20,20,30,10,0,0,10,30,20],
};
const isW = p => p && p === p.toUpperCase();
export function newGame() { return { b: 'rnbqkbnrpppppppp' + '.'.repeat(32) + 'PPPPPPPPRNBQKBNR'.split('').join(''), turn: 'w', cr: 'KQkq', ep: -1, half: 0, hist: [] }; }
function toArr(s) { return typeof s.b === 'string' ? (s.b = s.b.split('').map(c => c === '.' ? null : c), s) : s; }
const DIRS = { n: [-17, -15, -10, -6, 6, 10, 15, 17], b: [-9, -7, 7, 9], r: [-8, -1, 1, 8], q: [-9, -8, -7, -1, 1, 7, 8, 9], k: [-9, -8, -7, -1, 1, 7, 8, 9] };
const fileOf = i => i & 7, rankOf = i => i >> 3;
function attacked(s, sq, byW) {
  const B = s.b;
  // pawns
  const pr = byW ? 1 : -1; for (const df of [-1, 1]) { const f = fileOf(sq) + df, r = rankOf(sq) + pr; if (f >= 0 && f < 8 && r >= 0 && r < 8) { const p = B[r * 8 + f]; if (p === (byW ? 'P' : 'p')) return true; } }
  for (const d of DIRS.n) { const t = sq + d; if (t < 0 || t > 63 || Math.abs(fileOf(t) - fileOf(sq)) > 2) continue; if (B[t] === (byW ? 'N' : 'n')) return true; }
  for (const d of DIRS.k) { const t = sq + d; if (t < 0 || t > 63 || Math.abs(fileOf(t) - fileOf(sq)) > 1) continue; if (B[t] === (byW ? 'K' : 'k')) return true; }
  for (const [ds, ps] of [[DIRS.b, 'bq'], [DIRS.r, 'rq']]) for (const d of ds) { let t = sq; for (;;) { const pf = fileOf(t); t += d; if (t < 0 || t > 63 || Math.abs(fileOf(t) - pf) > 1) break; const p = B[t]; if (p) { if (isW(p) === byW && ps.includes(p.toLowerCase())) return true; break; } } }
  return false;
}
function kingSq(s, w) { return s.b.indexOf(w ? 'K' : 'k'); }
export function inCheck(s, w = s.turn === 'w') { return attacked(s, kingSq(s, w), !w); }
function pseudo(s, capsOnly) {
  const B = s.b, w = s.turn === 'w', out = [];
  for (let i = 0; i < 64; i++) { const p = B[i]; if (!p || isW(p) !== w) continue; const t = p.toLowerCase();
    if (t === 'p') { const d = w ? -8 : 8, start = w ? 6 : 1, last = w ? 0 : 7, one = i + d;
      if (!capsOnly && one >= 0 && one < 64 && !B[one]) { if (rankOf(one) === last) for (const pr of 'qrbn') out.push({ f: i, t: one, pr }); else { out.push({ f: i, t: one }); if (rankOf(i) === start && !B[one + d]) out.push({ f: i, t: one + d, dbl: 1 }); } }
      for (const df of [-1, 1]) { const f = fileOf(i) + df; if (f < 0 || f > 7) continue; const to = i + d + df; if (to < 0 || to > 63) continue; const q = B[to];
        if ((q && isW(q) !== w) || to === s.ep) { if (rankOf(to) === last) for (const pr of 'qrbn') out.push({ f: i, t: to, pr, c: q }); else out.push({ f: i, t: to, c: q || (w ? 'p' : 'P'), ep: to === s.ep && !q }); } }
      continue; }
    const slide = 'brq'.includes(t);
    for (const d of DIRS[t]) { let to = i; for (;;) { const pf = fileOf(to); to += d; if (to < 0 || to > 63 || Math.abs(fileOf(to) - pf) > (t === 'n' ? 2 : 1)) break; const q = B[to]; if (q && isW(q) === w) break; if (q) { out.push({ f: i, t: to, c: q }); break; } if (!capsOnly) out.push({ f: i, t: to }); if (!slide) break; } }
    if (t === 'k' && !capsOnly) { const home = w ? 60 : 4; if (i === home && !attacked(s, i, !w)) {
      if (s.cr.includes(w ? 'K' : 'k') && !B[i + 1] && !B[i + 2] && B[i + 3] === (w ? 'R' : 'r') && !attacked(s, i + 1, !w) && !attacked(s, i + 2, !w)) out.push({ f: i, t: i + 2, cs: 'k' });
      if (s.cr.includes(w ? 'Q' : 'q') && !B[i - 1] && !B[i - 2] && !B[i - 3] && B[i - 4] === (w ? 'R' : 'r') && !attacked(s, i - 1, !w) && !attacked(s, i - 2, !w)) out.push({ f: i, t: i - 2, cs: 'q' }); } }
  }
  return out;
}
export function make(s, m) {
  const B = s.b, p = B[m.f], w = isW(p); const undo = { m, p, cap: B[m.t], cr: s.cr, ep: s.ep, half: s.half };
  B[m.t] = m.pr ? (w ? m.pr.toUpperCase() : m.pr) : p; B[m.f] = null;
  if (m.ep) { const cs = m.t + (w ? 8 : -8); undo.epCap = B[cs]; undo.epSq = cs; B[cs] = null; }
  if (m.cs === 'k') { B[m.t - 1] = B[m.t + 1]; B[m.t + 1] = null; } if (m.cs === 'q') { B[m.t + 1] = B[m.t - 2]; B[m.t - 2] = null; }
  let cr = s.cr; if (p === 'K') cr = cr.replace(/[KQ]/g, ''); if (p === 'k') cr = cr.replace(/[kq]/g, '');
  for (const [sq, ch] of [[63, 'K'], [56, 'Q'], [7, 'k'], [0, 'q']]) if (m.f === sq || m.t === sq) cr = cr.replace(ch, '');
  s.cr = cr; s.ep = m.dbl ? (m.f + m.t) / 2 : -1; s.half = (p.toLowerCase() === 'p' || undo.cap || m.ep) ? 0 : s.half + 1; s.turn = w ? 'b' : 'w';
  return undo;
}
export function unmake(s, u) {
  const B = s.b, m = u.m; B[m.f] = u.p; B[m.t] = u.cap; if (u.epSq != null) B[u.epSq] = u.epCap;
  if (m.cs === 'k') { B[m.t + 1] = B[m.t - 1]; B[m.t - 1] = null; } if (m.cs === 'q') { B[m.t - 2] = B[m.t + 1]; B[m.t + 1] = null; }
  s.cr = u.cr; s.ep = u.ep; s.half = u.half; s.turn = s.turn === 'w' ? 'b' : 'w';
}
export function legal(s, capsOnly) { const w = s.turn === 'w', out = []; for (const m of pseudo(s, capsOnly)) { const u = make(s, m); if (!attacked(s, kingSq(s, w), !w)) out.push(m); unmake(s, u); } return out; }
function evaluate(s) { let sc = 0; const B = s.b; for (let i = 0; i < 64; i++) { const p = B[i]; if (!p) continue; const t = p.toLowerCase(); const v = VAL[t] + PST[t][isW(p) ? i : (7 - rankOf(i)) * 8 + fileOf(i)]; sc += isW(p) ? v : -v; } return s.turn === 'w' ? sc : -sc; }
const order = ms => ms.sort((a, b) => ((b.c ? VAL[b.c.toLowerCase()] * 10 : 0) + (b.pr ? 800 : 0)) - ((a.c ? VAL[a.c.toLowerCase()] * 10 : 0) + (a.pr ? 800 : 0)));
let nodes = 0;
function quiesce(s, a, b, d) { nodes++; const sp = evaluate(s); if (sp >= b) return b; if (sp > a) a = sp; if (d <= 0) return a; for (const m of order(legal(s, true))) { const u = make(s, m); const v = -quiesce(s, -b, -a, d - 1); unmake(s, u); if (v >= b) return b; if (v > a) a = v; } return a; }
function search(s, depth, a, b, ply, q) {
  nodes++; if (depth <= 0) return q ? quiesce(s, a, b, 4) : evaluate(s);
  const ms = order(legal(s)); if (!ms.length) return inCheck(s) ? -100000 + ply : 0; if (s.half >= 100) return 0;
  for (const m of ms) { const u = make(s, m); const v = -search(s, depth - 1, -b, -a, ply + 1, q); unmake(s, u); if (v >= b) return b; if (v > a) a = v; } return a;
}
export function bestMove(s, depth, noise = 0, q = true) {
  nodes = 0; const ms = order(legal(s)); let best = null, bv = -Infinity;
  for (const m of ms) { const u = make(s, m); let v = -search(s, depth - 1, -Infinity, Infinity, 1, q); unmake(s, u); v += noise ? (Math.random() - .5) * noise : 0; if (v > bv) { bv = v; best = m; } }
  return best;
}
export function status(s, reps) {
  const ms = legal(s); if (!ms.length) return inCheck(s) ? 'mate' : 'stalemate'; if (s.half >= 100) return 'fifty';
  const left = s.b.filter(Boolean).map(p => p.toLowerCase()).filter(p => p !== 'k'); if (!left.length || (left.length === 1 && 'nb'.includes(left[0]))) return 'material';
  if (reps && reps >= 3) return 'repetition'; return 'play';
}
const LEVEL = { easy: { d: 1, noise: 160, q: false }, medium: { d: 2, noise: 30, q: true }, hard: { d: 3, noise: 0, q: true } };
const NAMES = 'abcdefgh';
export const sqName = i => NAMES[fileOf(i)] + (8 - rankOf(i));
// Touch input (shared Relaxtay Play pattern): a cell reacts on the first touch, pieces can also be dragged, and the board never scrolls or zooms.
// onCell(cell, kind): kind 'down' = first touch on a cell that is not selected, 'drop' = a drag ended on this cell, 'tap' = a quick tap on the selected cell (deselect), 'key' = keyboard.
function tapDrag(el, sel, onCell, o = {}) {
  let st = null; el.style.touchAction = 'none'; el.style.webkitTouchCallout = 'none';
  const at = (x, y) => { const t = document.elementFromPoint(x, y), c = t && t.closest && t.closest(sel); return c && el.contains(c) ? c : null; };
  const mv = e => { if (!st || e.pointerId !== st.id) return; e.preventDefault(); const dx = e.clientX - st.x, dy = e.clientY - st.y;
    if (!st.moved && dx * dx + dy * dy > 100) { st.moved = true; if (o.ghost && (!o.isSel || o.isSel(st.c))) { st.g = o.ghost(st.c); if (st.g) { st.g.style.cssText += ';position:fixed;left:0;top:0;pointer-events:none;z-index:90;will-change:transform'; document.body.appendChild(st.g); st.c.classList.add('tdsrc'); } } }
    if (st.g) { const w = st.g.offsetWidth, h = st.g.offsetHeight; st.g.style.transform = `translate(${e.clientX - w / 2}px,${e.clientY - h * (e.pointerType === 'mouse' ? .5 : .8)}px) scale(1.12)`;
      const c = at(e.clientX, e.clientY); if (c !== st.ov) { st.ov && st.ov.classList.remove('tdov'); st.ov = c; c && c !== st.c && c.classList.add('tdov'); } } };
  const up = e => { if (!st || e.pointerId !== st.id) return; const s = st; st = null; window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
    s.g && s.g.remove(); s.c.classList.remove('tdsrc'); s.ov && s.ov.classList.remove('tdov'); if (e.type === 'pointercancel') return;
    const c = at(e.clientX, e.clientY);
    if (s.moved) { if (c && c !== s.c && (!o.isSel || o.isSel(s.c))) onCell(c, 'drop'); }
    else if (s.was && c === s.c) onCell(c, 'tap'); };
  el.addEventListener('pointerdown', e => { if (e.button > 0 || st || e.isPrimary === false) return; const c = e.target.closest && e.target.closest(sel); if (!c || !el.contains(c) || c.disabled) return; e.preventDefault();
    try { e.target.releasePointerCapture && e.target.releasePointerCapture(e.pointerId); } catch (_) { }
    st = { id: e.pointerId, c, x: e.clientX, y: e.clientY, was: o.isSel ? o.isSel(c) : false, moved: false, g: null, ov: null };
    window.addEventListener('pointermove', mv, { passive: false }); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    if (!st.was) onCell(c, 'down'); });
  el.addEventListener('click', e => { if (e.detail === 0) { const c = e.target.closest && e.target.closest(sel); if (c && el.contains(c)) onCell(c, 'key'); } });
  el.addEventListener('contextmenu', e => e.preventDefault());
  return () => { st = null; window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); };
}
export function mount(stage, ctx) {
  if (ctx.variant.friend) { let F = null, dead = false; import('./chess-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, { legal, make, inCheck, piece, tapDrag }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev-20261108: Play on 2 phones (chess-friend.js)
  const vs = ctx.variant.id !== 'pass', lv = LEVEL[ctx.variant.id] || LEVEL.medium;
  const PD = ['White', 'Black'], PN = PD.slice(), PNW = (i, c) => PN[i] === PD[i] ? PN[i] : PN[i] + ' (' + c + ')', NMT = (i, n) => '<span data-pname="' + i + '" class="nm-tag" role="button" aria-label="Change player names"><span class="nm-t">' + n + '</span><svg class="nm-pen" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25zm17.7-10.2a1 1 0 0 0 0-1.42l-2.34-2.33a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></span>'; let NMC = null;
  const s = toArr(newGame()); let sel = -1, targets = [], last = null, done = false, thinking = false; const reps = new Map(); const capd = { w: [], b: [] };
  stage.innerHTML = `<style>
  .ch-wrap{display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start;justify-content:center}
  .ch{display:grid;grid-template-columns:repeat(8,1fr);grid-template-rows:repeat(8,1fr);width:min(100%,980px,max(300px,calc(100vh - 260px)));aspect-ratio:1;border-radius:14px;overflow:hidden;box-shadow:0 0 0 4px var(--brand-dd),var(--sh);touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .ch button{border:0;padding:0;position:relative;min-width:0;min-height:0;overflow:hidden;display:grid;place-items:center;background:#eef7f8;touch-action:none;-webkit-tap-highlight-color:transparent;cursor:pointer}.ch button *{pointer-events:none}
  .ch button.d{background:#017785}.ch button.last{box-shadow:inset 0 0 0 100px rgba(13,21,23,.16)}.ch button.sel{box-shadow:inset 0 0 0 3px #fff,inset 0 0 0 6px #0d1517,inset 0 0 0 100px rgba(13,21,23,.25)}.ch button.tdov{box-shadow:inset 0 0 0 3px #fff,inset 0 0 0 6px #0d1517}.ch button.tdsrc .pc{opacity:.3}
  .ch button.chk{box-shadow:inset 0 0 0 100px rgba(196,50,58,.6)}
  .ch button .pc{position:absolute;inset:6%;pointer-events:none;filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}
  .ch button.tg::after{content:"";position:absolute;width:32%;height:32%;border-radius:50%;background:rgba(13,21,23,.55);box-shadow:0 0 0 2px rgba(255,255,255,.75)}
  .ch button.tg.cap::after{width:86%;height:86%;background:transparent;border:5px solid rgba(13,21,23,.5)}
  .ch button .co{position:absolute;font-size:10px;font-weight:800;color:rgba(1,75,84,.6);left:3px;bottom:2px}.ch button.d .co{color:rgba(255,255,255,.75)}
  .ch-side{flex:1;min-width:240px;max-width:360px}@media (orientation:portrait){.ch-side{max-width:none;flex-basis:100%}}.ch-caps{display:flex;flex-wrap:wrap;gap:0;min-height:34px;margin:4px 0 12px}.ch-caps span{width:28px;height:28px}
  .ch-side h3{font-family:Manrope;font-weight:800;font-size:14px;color:var(--muted);margin:10px 0 0}
  .ch-pro{display:flex;gap:8px;margin-top:10px}.ch-pro button{width:62px;height:62px;border-radius:14px;border:1.5px solid var(--line);background:#fff;padding:6px}
  .ch-logo{display:block;width:132px;height:34px;background:url(/play-preview/img/logo.png) left center/contain no-repeat;margin:2px 0 10px;flex:none}
  </style><div class="ch-wrap"><div class="ch" id="chB" role="grid" aria-label="Chess board"></div><div class="ch-side"><span class="ch-logo" role="img" aria-label="Relaxtay"></span><h3>${vs ? 'You took' : NMT(0, 'White') + ' took'}</h3><div class="ch-caps" id="capW"></div><h3>${vs ? 'Relaxtay took' : NMT(1, 'Black') + ' took'}</h3><div class="ch-caps" id="capB"></div><div id="chPro"></div><div id="chMoves" style="font-weight:700;color:var(--muted);font-size:13px;line-height:1.6"></div></div></div>`;
  const BD = stage.querySelector('#chB');
  for (let i = 0; i < 64; i++) { const b = document.createElement('button'); b.dataset.sq = i; b.dataset.name = sqName(i); if ((rankOf(i) + fileOf(i)) % 2) b.classList.add('d'); b.setAttribute('aria-label', sqName(i)); BD.appendChild(b); }
  const moveList = [];
  function draw() {
    const chk = inCheck(s) ? kingSq(s, s.turn === 'w') : -1;
    [...BD.children].forEach((b, i) => { const p = s.b[i]; b.innerHTML = (p ? `<span class="pc">${piece(p.toLowerCase(), isW(p))}</span>` : '') + (fileOf(i) === 0 || rankOf(i) === 7 ? `<span class="co">${rankOf(i) === 7 ? NAMES[fileOf(i)] : ''}${fileOf(i) === 0 && rankOf(i) !== 7 ? 8 - rankOf(i) : ''}</span>` : '');
      b.dataset.p = p || ''; b.classList.toggle('sel', i === sel); b.classList.toggle('last', !!last && (i === last.f || i === last.t)); b.classList.toggle('chk', i === chk);
      const tg = targets.find(m => m.t === i); b.classList.toggle('tg', !!tg); b.classList.toggle('cap', !!(tg && tg.c)); });
    stage.querySelector('#capW').innerHTML = capd.w.map(p => `<span>${piece(p.toLowerCase(), !isW(p) ? false : true)}</span>`).join('');
    stage.querySelector('#capB').innerHTML = capd.b.map(p => `<span>${piece(p.toLowerCase(), isW(p))}</span>`).join('');
    stage.querySelector('#chMoves').textContent = moveList.slice(-12).join('  ');
  }
  const key = () => s.b.map(x => x || '.').join('') + s.turn + s.cr + s.ep;
  function play(m) {
    const p = s.b[m.f]; const u = make(s, m); if (u.cap) (isW(p) ? capd.w : capd.b).push(u.cap); if (u.epCap) (isW(p) ? capd.w : capd.b).push(u.epCap);
    last = m; sel = -1; targets = []; moveList.push((s.turn === 'b' ? Math.ceil((moveList.length + 1) / 2) + '. ' : '') + (p.toLowerCase() === 'p' ? '' : p.toUpperCase()) + (u.cap || u.epCap ? 'x' : '') + sqName(m.t) + (m.pr ? '=' + m.pr.toUpperCase() : ''));
    const k = key(); reps.set(k, (reps.get(k) || 0) + 1); draw(); return after(reps.get(k));
  }
  function after(rp) {
    const st = status(s, rp), whiteMoved = s.turn === 'b';
    if (st === 'mate') { done = true; const whiteWon = whiteMoved; setTimeout(() => { if (!vs) ctx.win({ title: PN[whiteWon ? 0 : 1] + ' won!', text: PNW(whiteWon ? 0 : 1, whiteWon ? 'white' : 'black') + ' wins by checkmate.' }); else if (whiteWon) ctx.win({ text: `Checkmate in ${Math.ceil(moveList.length / 2)} moves.` }); else ctx.lose({ title: 'Checkmate', text: 'Relaxtay got you this time.' }); }, 350); return false; }
    if (st !== 'play') { done = true; setTimeout(() => ctx.lose({ title: 'Draw', text: { stalemate: 'Stalemate: no legal moves, but no check.', fifty: '50 moves without a capture or pawn move.', material: 'Not enough pieces left to checkmate.', repetition: 'The same position came up three times.' }[st] }), 350); return false; }
    ctx.status(inCheck(s) ? 'Check!' : vs ? (s.turn === 'w' ? 'Your move (white).' : 'Relaxtay is thinking…') : (s.turn === 'w' ? PNW(0, 'white') + ' to move.' : PNW(1, 'black') + ' to move.')); return true;
  }
  function cpu() { if (done || !vs || s.turn !== 'b') return; thinking = true; ctx.status('Relaxtay is thinking…'); setTimeout(() => { if (done) return; const m = bestMove(s, lv.d, lv.noise, lv.q); thinking = false; if (m) play(m.pr ? { ...m, pr: 'q' } : m); }, 250); }
  function choosePromo(ms, cb) { const pr = stage.querySelector('#chPro'); const w = s.turn === 'w'; pr.innerHTML = '<h3>Promote to</h3><div class="ch-pro">' + 'qrbn'.split('').map(t => `<button data-pr="${t}" aria-label="${t}">${piece(t, w)}</button>`).join('') + '</div>';
    pr.querySelectorAll('[data-pr]').forEach(b => b.addEventListener('click', () => { pr.innerHTML = ''; cb(ms.find(m => m.pr === b.dataset.pr)); })); }
  const ghostOf = c => { const p = c.querySelector('.pc'); if (!p) return null; const r = c.getBoundingClientRect(), g = document.createElement('div'); g.style.cssText = `width:${r.width}px;height:${r.height}px;padding:${r.width * .06}px;box-sizing:border-box;filter:drop-shadow(0 8px 10px rgba(0,0,0,.35))`; g.innerHTML = p.innerHTML; return g; };
  function onSq(b, kind) {
    if (done || thinking || (vs && s.turn !== 'w')) return; const i = +b.dataset.sq;
    if (kind === 'tap' || (kind === 'key' && i === sel)) { sel = -1; targets = []; draw(); return; }   // tap the chosen piece again to put it back
    const ms = targets.filter(m => m.t === i);
    if (ms.length) { const go = m => { if (play(m)) cpu(); }; if (ms.length > 1) { choosePromo(ms, go); return; } go(ms[0]); return; }
    if (kind === 'drop') return;   // dropped on a square it can't go to: it stays picked up
    const p = s.b[i]; if (p && isW(p) === (s.turn === 'w')) { sel = i; targets = legal(s).filter(m => m.f === i); } else { sel = -1; targets = []; } draw();
  }
  const offTouch = tapDrag(BD, 'button[data-sq]', onSq, { isSel: b => +b.dataset.sq === sel && sel >= 0, ghost: ghostOf });
  reps.set(key(), 1); draw(); ctx.status(vs ? 'You play white. Tap a piece, then a square (or drag it).' : 'White to move. Pass the device after each move.');
  const api = { state: s, play: m => { if (play(m)) cpu(); }, legal: () => legal(s), bestMove };
  if (!vs) import('../names.js' + new URL(import.meta.url).search).then(m => { if (done) return; NMC = m.players(stage, { game: 'chess', variant: ctx.variant.id, seats: [{ name: 'White', color: '#ffffff', ink: '#0d1517', label: 'Plays white' }, { name: 'Black', color: '#1d2a2c', label: 'Plays black' }],
    onNames: n => { n.forEach((x, i) => { PN[i] = x; }); m.paint(stage, PN); if (!done) ctx.status(inCheck(s) ? 'Check!' : (s.turn === 'w' ? PNW(0, 'white') : PNW(1, 'black')) + ' to move.' + (moveList.length ? '' : ' Pass the device after each move.')); } }); }).catch(e => console.error(e));
  stage._chess = api; const __F2 = __fit2(stage, () => stage.querySelector('.ch'), { max: 980, side: () => stage.querySelector('.ch-side'), skip: "#chMoves", css: `.ch-wrap.fit2t{gap:10px} .ch-wrap.fit2t .ch-side{display:flex;flex-direction:column;gap:8px;min-width:0;max-width:none;flex:1 1 100%} .ch-wrap.fit2t .ch-side>*{margin-top:0;margin-bottom:0} .ch-wrap.fit2t .ch-logo{display:none} .ch-wrap.fit2t .ch-side>p{order:9} .ch-wrap.fit2t .ch-side{display:grid;grid-template-columns:1fr 1fr;column-gap:12px;row-gap:2px} .ch-wrap.fit2t .ch-side>h3:nth-of-type(1){grid-column:1;grid-row:1} .ch-wrap.fit2t #capW{grid-column:1;grid-row:2} .ch-wrap.fit2t .ch-side>h3:nth-of-type(2){grid-column:2;grid-row:1} .ch-wrap.fit2t #capB{grid-column:2;grid-row:2} .ch-wrap.fit2t #chPro,.ch-wrap.fit2t #chMoves{grid-column:1/3} .ch-wrap.fit2t .ch-caps{min-height:24px} .ch-wrap.fit2t .ch-caps span{width:22px;height:22px} .ch-wrap.fit2t .ch-side h3{margin:0}` }); return { destroy() { if (__F2) __F2.off(); done = true; if (NMC) NMC.destroy(); offTouch(); } };
}

/* fit2-20261108: size the board from the room left on screen (below the page header, above the phone tab bar / iPad home bar) so the whole game fits with no scrolling; re-fits on rotate/resize. Short stacked screens (phones) get a compact side panel (class fit2t). */
function __fit2SafeB() { try { let p = document.getElementById('fit2SafeB'); if (!p) { p = document.createElement('div'); p.id = 'fit2SafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }
function __fit2Limit() { const tab = document.querySelector('.tabbar'), tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0; return window.innerHeight - Math.max(tabH, __fit2SafeB()) - 8; }
function __fit2(stage, getBoard, o = {}) {
  let raf = 0, off = false, n = 0, t0 = 0;
  if (o.css) { const st = document.createElement('style'); st.textContent = o.css; stage.appendChild(st); }
  const bottomOf = (tight) => { let b = -1e9; const sk = (tight || o.skipAlways) && o.skip; for (const e of stage.querySelectorAll('*')) { const t = e.tagName; if (t === 'STYLE' || t === 'SCRIPT') continue; if (sk && e.closest(sk)) continue; const r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2 || r.bottom <= b) continue; const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || +cs.opacity < 0.05 || cs.position === 'fixed') continue; b = r.bottom; } return b + window.scrollY; };
  const run = () => { raf = 0; if (off) return; const B = getBoard(); if (!B || !B.isConnected) return;
    const now = performance.now(); if (now - t0 > 1000) { t0 = now; n = 0; } if (++n > 8) return;   // never loop
    const wrap = B.parentElement, ratio = o.ratio ? o.ratio() : 1, max = typeof o.max === 'function' ? o.max() : (o.max || 980), limit = __fit2Limit();
    const __b = () => typeof o.below === 'function' ? o.below(B) : (o.below || 0);
    const isStacked = () => { const side = o.side ? o.side() : null, sr = side && side.getBoundingClientRect(); return !sr || !sr.height || sr.top >= B.getBoundingClientRect().bottom - 4; };
    const fitOnce = (tight) => {
      B.style.minWidth = '0'; B.style.maxWidth = 'none'; const W = o.width ? o.width(B) : wrap.clientWidth, full = Math.min(W, max), min = Math.min(o.min || 220, W);
      B.style.width = Math.floor(full) + 'px';
      const roomB = limit - (B.getBoundingClientRect().top + window.scrollY) - __b();
      let S = Math.max(min, Math.min(full, roomB * ratio)); B.style.width = Math.floor(S) + 'px';
      for (let i = 0; i < 6; i++) {
        const st = isStacked(), bot = st ? bottomOf(tight) : B.getBoundingClientRect().bottom + window.scrollY + __b();
        const over = bot - limit; if (over <= 1) break;
        const S2 = Math.max(min, S - over * ratio); if (S2 >= S - 0.5) break; S = S2; B.style.width = Math.floor(S) + 'px';
      }
      return { S, full };
    };
    wrap.classList.remove('fit2t'); let r = fitOnce(false);
    if (o.tight !== false && o.side && (o.tightAny || isStacked()) && r.S < r.full * 0.97) { wrap.classList.add('fit2t'); r = fitOnce(true); }
    if (o.center !== false) B.style.marginLeft = B.style.marginRight = isStacked() ? 'auto' : '';
    if (o.post) o.post(B, r.S);
  };
  const go = () => { if (!raf && !off) raf = requestAnimationFrame(run); };
  const onRz = () => { n = 0; go(); };
  window.addEventListener('resize', onRz); window.addEventListener('orientationchange', onRz);
  let RO = null; try { RO = new ResizeObserver(go); RO.observe(stage); } catch (e) { }
  run(); setTimeout(onRz, 60); setTimeout(onRz, 400); setTimeout(onRz, 1200);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(onRz);
  return { fit: onRz, off() { off = true; cancelAnimationFrame(raf); window.removeEventListener('resize', onRz); window.removeEventListener('orientationchange', onRz); if (RO) RO.disconnect(); } };
}

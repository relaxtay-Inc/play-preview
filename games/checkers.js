// Checkers (8x8, captures required, multi-jumps, kings) vs the computer or pass and play.
// Board: 64 squares, only dark squares used. 'r' = you (white, bottom, moves first), 'b' = computer. Upper case = king.
export function newGame() { const b = Array(64).fill(null); for (let i = 0; i < 64; i++) { const r = i >> 3, c = i & 7; if ((r + c) % 2 === 1) { if (r < 3) b[i] = 'b'; if (r > 4) b[i] = 'r'; } } return { b, turn: 'r', quiet: 0 }; }
const own = (p, side) => p && p.toLowerCase() === side, king = p => p && p === p.toUpperCase();
const dirs = (p) => king(p) ? [[-1, -1], [-1, 1], [1, -1], [1, 1]] : p === 'r' ? [[-1, -1], [-1, 1]] : [[1, -1], [1, 1]];
export function moves(s) {
  const out = [], jumps = [], side = s.turn, B = s.b;
  for (let i = 0; i < 64; i++) { const p = B[i]; if (!own(p, side)) continue; const r = i >> 3, c = i & 7;
    (function jump(r, c, p, path, caps, board) {
      let any = false;
      for (const [dr, dc] of dirs(p)) { const mr = r + dr, mc = c + dc, tr = r + 2 * dr, tc = c + 2 * dc; if (tr < 0 || tr > 7 || tc < 0 || tc > 7) continue;
        const m = board[mr * 8 + mc], t = board[tr * 8 + tc]; if (!m || own(m, side) || t || caps.includes(mr * 8 + mc)) continue; any = true;
        const crowned = !king(p) && (tr === (side === 'r' ? 0 : 7)); const nb = board.slice(); nb[r * 8 + c] = null; nb[tr * 8 + tc] = p;
        if (crowned) jumps.push({ path: [...path, tr * 8 + tc], caps: [...caps, mr * 8 + mc] });
        else jump(tr, tc, p, [...path, tr * 8 + tc], [...caps, mr * 8 + mc], nb); }
      if (!any && caps.length) jumps.push({ path, caps });
    })(r, c, p, [i], [], B);
    for (const [dr, dc] of dirs(p)) { const tr = r + dr, tc = c + dc; if (tr < 0 || tr > 7 || tc < 0 || tc > 7 || B[tr * 8 + tc]) continue; out.push({ path: [i, tr * 8 + tc], caps: [] }); }
  }
  return jumps.length ? jumps : out;
}
export function apply(s, m) {
  const B = s.b.slice(), p = B[m.path[0]], to = m.path[m.path.length - 1]; B[m.path[0]] = null; m.caps.forEach(c => B[c] = null);
  B[to] = (!king(p) && (to >> 3) === (s.turn === 'r' ? 0 : 7)) ? p.toUpperCase() : p;
  return { b: B, turn: s.turn === 'r' ? 'b' : 'r', quiet: m.caps.length || !king(p) ? 0 : s.quiet + 1 };
}
function evaluate(s, side) {
  let sc = 0; for (let i = 0; i < 64; i++) { const p = s.b[i]; if (!p) continue; const r = i >> 3, c = i & 7; let v = king(p) ? 175 : 100 + (p === 'r' ? 7 - r : r) * 4; if (c === 0 || c === 7) v += 4; if (!king(p) && (p === 'r' ? r === 7 : r === 0)) v += 6; sc += own(p, side) ? v : -v; }
  return sc;
}
function negamax(s, d, a, b, side) {
  const ms = moves(s); if (!ms.length) return -10000 - d; if (d === 0 || s.quiet >= 80) return evaluate(s, s.turn);
  for (const m of ms) { const v = -negamax(apply(s, m), d - 1, -b, -a); if (v >= b) return b; if (v > a) a = v; } return a;
}
export function bestMove(s, depth, noise = 0) { let best = null, bv = -Infinity; const ms = moves(s); for (const m of ms) { let v = -negamax(apply(s, m), depth - 1, -Infinity, Infinity); v += noise ? (Math.random() - .5) * noise : 0; if (v > bv) { bv = v; best = m; } } return best; }
const LEVEL = { easy: { d: 2, noise: 120 }, medium: { d: 4, noise: 20 }, hard: { d: 7, noise: 0 } };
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
  if (ctx.variant.friend) { let F = null, dead = false; import('./board1-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, 'checkers', { moves, apply, tapDrag }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-checkers: Play on 2 phones (board1-friend.js)
  const vs = ctx.variant.id !== 'pass', lv = LEVEL[ctx.variant.id] || LEVEL.medium;
  const PD = ['White', 'Dark'], PN = PD.slice(), PNW = (i, c) => PN[i] === PD[i] ? PN[i] : PN[i] + ' (' + c + ')', NMT = (i, n) => '<span data-pname="' + i + '" class="nm-tag" role="button" aria-label="Change player names"><span class="nm-t">' + n + '</span><svg class="nm-pen" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25zm17.7-10.2a1 1 0 0 0 0-1.42l-2.34-2.33a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></span>'; let NMC = null;
  let s = newGame(), sel = -1, partial = null, done = false, thinking = false, last = null;
  stage.innerHTML = `<style>
  .ck-wrap{display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start;justify-content:center}
  .ck{display:grid;grid-template-columns:repeat(8,1fr);grid-template-rows:repeat(8,1fr);width:min(100%,980px,max(300px,calc(100vh - 260px)));aspect-ratio:1;border-radius:14px;overflow:hidden;box-shadow:0 0 0 4px var(--brand-dd),var(--sh);touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .ck button{border:0;padding:0;min-width:0;min-height:0;background:#eef7f8;display:grid;place-items:center;position:relative;touch-action:none;-webkit-tap-highlight-color:transparent;cursor:pointer}.ck button *{pointer-events:none}.ck button.tdov{box-shadow:inset 0 0 0 4px #fff}.ck button.tdsrc .pc{opacity:.3}.ck button.d{background:#017785}
  .ck button.last{box-shadow:inset 0 0 0 100px rgba(255,255,255,.18)}.ck button.sel{box-shadow:inset 0 0 0 4px #fff,inset 0 0 0 100px rgba(13,21,23,.35)}
  .ck .pc{width:78%;height:78%;border-radius:50%;display:grid;place-items:center;pointer-events:none}
  .ck .pc.r{background:radial-gradient(circle at 35% 30%,#fff,#eef7f8 55%,#b3dde2);box-shadow:0 3px 0 #7fb3ba,0 4px 6px rgba(0,0,0,.3)}
  .ck .pc.b{background:radial-gradient(circle at 35% 30%,#5a6668,#1f2a2c 60%,#0b1112);box-shadow:0 3px 0 #000,0 4px 6px rgba(0,0,0,.3)}
  .ck .pc svg,.ckg svg{width:58%;height:58%}
  .pc.ckg.r{background:radial-gradient(circle at 35% 30%,#fff,#eef7f8 55%,#b3dde2);box-shadow:0 3px 0 #7fb3ba,0 10px 16px rgba(0,0,0,.35)}.pc.ckg.b{background:radial-gradient(circle at 35% 30%,#5a6668,#1f2a2c 60%,#0b1112);box-shadow:0 3px 0 #000,0 10px 16px rgba(0,0,0,.35)}
  .ck button.tg::after{content:"";position:absolute;width:34%;height:34%;border-radius:50%;background:rgba(255,255,255,.85);box-shadow:0 0 0 3px rgba(1,75,84,.35)}
  .ck button.mv .pc{outline:3px solid #fff;outline-offset:2px}
  .ck-side{flex:1;min-width:220px;max-width:340px;font-weight:700;color:var(--ink2)}@media (orientation:portrait){.ck-side{max-width:none;flex-basis:100%;display:flex;gap:24px;flex-wrap:wrap}}.ck-side .n{font-size:30px;font-weight:800;color:var(--brand-dd)}
  .ckx-logo{display:block;width:132px;height:34px;background:url(/play-preview/img/logo.png) left center/contain no-repeat;margin:2px 0 10px;flex-basis:100%;flex:none}
  </style><div class="ck-wrap"><div class="ck" id="ckB" role="grid" aria-label="Checkers board"></div><div class="ck-side"><span class="ckx-logo" role="img" aria-label="Relaxtay"></span><div><span class="n" id="ckR">12</span> ${vs ? 'your pieces' : NMT(0, 'White')}</div><div><span class="n" id="ckK">12</span> ${vs ? 'Relaxtay pieces' : NMT(1, 'Dark')}</div><p style="font-weight:600;color:var(--muted);font-size:14px">Captures are required. Reach the far side to crown a king, which moves both ways.</p></div></div>`;
  const BD = stage.querySelector('#ckB'); const CROWN = '<svg viewBox="0 0 24 24"><path d="M3 18l2-10 5 5 2-8 2 8 5-5 2 10z" fill="#017785" stroke="#014b54" stroke-width="1"/></svg>';
  for (let i = 0; i < 64; i++) { const b = document.createElement('button'); b.dataset.sq = i; if (((i >> 3) + (i & 7)) % 2) b.classList.add('d'); else b.disabled = true; BD.appendChild(b); }
  function avail() { const ms = moves(s); return partial ? ms.filter(m => partial.every((x, k) => m.path[k] === x)) : ms; }
  function draw() {
    const ms = vs && s.turn !== 'r' ? [] : avail(); const step = partial ? partial.length : 1; const from = new Set(ms.map(m => m.path[0]));
    const tg = new Set(ms.filter(m => sel >= 0 && m.path[step - 1] === (partial ? partial[partial.length - 1] : sel)).map(m => m.path[step]));
    [...BD.children].forEach((b, i) => { const p = s.b[i]; b.innerHTML = p ? `<span class="pc ${p.toLowerCase()}">${king(p) ? CROWN : ''}</span>` : ''; b.dataset.p = p || '';
      b.classList.toggle('sel', i === sel); b.classList.toggle('tg', tg.has(i)); b.classList.toggle('mv', !partial && from.has(i) && !done && (!vs || s.turn === 'r')); b.classList.toggle('last', !!last && last.path.includes(i)); });
    stage.querySelector('#ckR').textContent = s.b.filter(p => own(p, 'r')).length; stage.querySelector('#ckK').textContent = s.b.filter(p => own(p, 'b')).length;
  }
  function finishMove(m) { s = apply(s, m); last = m; sel = -1; partial = null; draw(); return check(); }
  function check() {
    const ms = moves(s);
    if (!ms.length) { done = true; const winner = s.turn === 'r' ? 'b' : 'r'; setTimeout(() => { if (!vs) ctx.win({ title: PN[winner === 'r' ? 0 : 1] + ' won!', text: PNW(winner === 'r' ? 0 : 1, winner === 'r' ? 'white' : 'dark') + ' wins!' }); else if (winner === 'r') ctx.win({ text: 'You beat Relaxtay!' }); else ctx.lose({ title: 'Relaxtay won', text: 'You have no moves left.' }); }, 300); return false; }
    if (s.quiet >= 80) { done = true; setTimeout(() => ctx.lose({ title: 'Draw', text: '40 moves each with no capture.' }), 300); return false; }
    ctx.status(vs ? (s.turn === 'r' ? (ms[0].caps.length ? 'Your move: you must capture.' : 'Your move.') : 'Relaxtay is thinking…') : (s.turn === 'r' ? PNW(0, 'coral') + ' to move.' : PNW(1, 'dark') + ' to move.')); return true;
  }
  function cpu() { if (done || !vs || s.turn !== 'b') return; thinking = true; ctx.status('Relaxtay is thinking…'); setTimeout(() => { if (done) return; const m = bestMove(s, lv.d, lv.noise); thinking = false; if (m && finishMove(m)) draw(); }, 350); }
  const ghostOf = b => { const p = b.querySelector('.pc'); if (!p) return null; const r = p.getBoundingClientRect(), g = p.cloneNode(true); g.style.cssText = `width:${r.width}px;height:${r.height}px;border-radius:50%;display:grid;place-items:center`; g.className = p.className; g.classList.add('ckg'); return g; };
  function onSq(b, kind) {
    if (done || thinking || (vs && s.turn !== 'r')) return; const i = +b.dataset.sq; const ms = avail();
    if (kind === 'tap' || (kind === 'key' && i === sel)) { if (!partial) { sel = -1; draw(); } return; }   // tap the chosen piece again to put it back
    const cur = partial ? partial[partial.length - 1] : sel, step = partial ? partial.length : 1;
    const next = ms.filter(m => cur >= 0 && m.path[step - 1] === cur && m.path[step] === i);
    if (next.length) { const np = [...(partial || [sel]), i]; const full = next.find(m => m.path.length === np.length);
      if (full && next.length === 1) { if (finishMove(full)) cpu(); return; } partial = np; sel = i; draw(); return; }
    if (kind === 'drop') return;   // dropped where it can't go: it stays picked up
    if (!partial && ms.some(m => m.path[0] === i)) { sel = i; draw(); return; }
    if (!partial) { if (s.b[i] && own(s.b[i], s.turn)) ctx.status(ms[0] && ms[0].caps.length ? 'You must capture: tap a piece with a ring.' : 'That piece can’t move. Tap a piece with a ring.'); sel = -1; draw(); }
  }
  const offTouch = tapDrag(BD, 'button[data-sq]', onSq, { isSel: b => +b.dataset.sq === sel && sel >= 0, ghost: ghostOf });
  draw(); check();
  if (!vs) import('../names.js' + new URL(import.meta.url).search).then(m => { if (done) return; NMC = m.players(stage, { game: 'checkers', variant: ctx.variant.id, seats: [{ name: 'White', color: '#ffffff', ink: '#0d1517', label: 'White pieces' }, { name: 'Dark', color: '#1d2a2c', label: 'Dark pieces' }],
    onNames: n => { n.forEach((x, i) => { PN[i] = x; }); m.paint(stage, PN); if (!done) ctx.status((s.turn === 'r' ? PNW(0, 'coral') : PNW(1, 'dark')) + ' to move.'); } }); }).catch(e => console.error(e));
  stage._ck = { get state() { return s; }, moves: () => moves(s), bestMove };
  return { destroy() { done = true; if (NMC) NMC.destroy(); offTouch(); } };
}

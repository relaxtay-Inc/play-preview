// Backgammon vs the computer (Easy / Medium / Hard) or pass and play. Full rules: the bar, hitting, bearing off, doubles move 4,
// you must use as many dice as you can (and the higher die when only one can be used).
// Each side counts its own pips: 1..24, bar = 25, borne off = 0. White ('w', you) moves first on a higher opening die.
const opp = s => s === 'w' ? 'b' : 'w';
export function newGame() { const c = () => { const a = Array(26).fill(0); a[24] = 2; a[13] = 5; a[8] = 3; a[6] = 5; return a; }; return { w: c(), b: c() }; }
export function canStep(c, s, p, d) {
  const me = c[s], op = c[opp(s)]; if (me[p] <= 0 || (me[25] > 0 && p !== 25)) return false; const t = p - d;
  if (t >= 1) return op[25 - t] <= 1;
  for (let q = 7; q <= 25; q++) if (me[q]) return false; if (t === 0) return true;
  for (let q = p + 1; q <= 6; q++) if (me[q]) return false; return true;
}
export function step(c, s, p, d) {
  const me = c[s].slice(), op = c[opp(s)].slice(), t = Math.max(0, p - d); let hit = false; me[p]--;
  if (t >= 1 && op[25 - t] === 1) { op[25 - t] = 0; op[25]++; hit = true; } me[t]++;
  const n = s === 'w' ? { w: me, b: op } : { w: op, b: me }; n.hit = hit; return n;
}
const key = c => c.w.join() + '|' + c.b.join();
export const expand = dice => dice.length === 2 && dice[0] === dice[1] ? [dice[0], dice[0], dice[0], dice[0]] : dice.slice();
function maxUse(c, s, rem, memo) {
  if (!rem.length) return 0; const k = key(c) + rem.join(''); if (memo.has(k)) return memo.get(k); let best = 0; const tried = new Set();
  for (let i = 0; i < rem.length && best < rem.length; i++) { const d = rem[i]; if (tried.has(d)) continue; tried.add(d); const r2 = rem.slice(); r2.splice(i, 1);
    for (let p = 25; p >= 1; p--) if (canStep(c, s, p, d)) { best = Math.max(best, 1 + maxUse(step(c, s, p, d), s, r2, memo)); if (best === rem.length) break; } }
  memo.set(k, best); return best;
}
// Legal single steps now, honoring the max-dice and higher-die rules. full: the dice rolled this turn (for the higher-die rule).
export function legalSteps(c, s, rem, full) {
  const memo = new Map(), m = maxUse(c, s, rem, memo); if (!m) return []; const out = [], tried = new Set();
  for (let i = 0; i < rem.length; i++) { const d = rem[i]; if (tried.has(d)) continue; tried.add(d); const r2 = rem.slice(); r2.splice(i, 1);
    for (let p = 25; p >= 1; p--) if (canStep(c, s, p, d) && 1 + maxUse(step(c, s, p, d), s, r2, memo) === m) out.push({ p, d, t: Math.max(0, p - d) }); }
  if (m === 1 && rem.length === 2 && rem[0] !== rem[1] && full && full.length === 2) { const hi = Math.max(...rem), h = out.filter(x => x.d === hi); if (h.length) return h; }
  return out;
}
// Every distinct end position of a full turn: [{ c, steps }]
export function turns(c, s, dice) {
  const rem0 = expand(dice), out = new Map(), seen = new Set(); let maxL = 0;
  (function dfs(c, rem, steps) {
    const k = key(c) + '#' + rem.join(''); if (seen.has(k)) return; seen.add(k); let any = false; const tried = new Set();
    for (let i = 0; i < rem.length; i++) { const d = rem[i]; if (tried.has(d)) continue; tried.add(d); const r2 = rem.slice(); r2.splice(i, 1);
      for (let p = 25; p >= 1; p--) if (canStep(c, s, p, d)) { any = true; dfs(step(c, s, p, d), r2, [...steps, { p, d }]); } }
    if (!any) { const L = steps.length; if (L > maxL) { maxL = L; out.clear(); } if (L === maxL) { const fk = key(c) + (L < rem0.length ? '#' + steps.map(x => x.d).join('') : ''); if (!out.has(fk)) out.set(fk, { c: { w: c.w, b: c.b }, steps }); } }
  })(c, rem0, []);
  let res = [...out.values()];
  if (maxL === 1 && rem0.length === 2 && rem0[0] !== rem0[1]) { const hi = Math.max(...rem0), h = res.filter(r => r.steps[0].d === hi); if (h.length) res = h; }
  return res;
}
export const pips = a => { let n = 0; for (let p = 1; p <= 25; p++) n += a[p] * p; return n; };
const PV = [0, 1, 2, 3, 4.5, 5, 5, 4, 3, 2, 1.5, 1, 1, 1, 1, 1, 1, 1, 1, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5];
// Evaluate a position from side s's view, right after s moved (the other side rolls next).
export function evaluate(c, s) {
  const me = c[s], op = c[opp(s)]; if (me[0] === 15) return 10000; if (op[0] === 15) return -10000;
  let mb = 0, ob = 0; for (let p = 25; p >= 1; p--) if (me[p]) { mb = p; break; } for (let p = 25; p >= 1; p--) if (op[p]) { ob = p; break; }
  const pm = pips(me), po = pips(op);
  if (mb < 25 - ob) return (po - pm) * 1.2 + (me[0] - op[0]) * 0.5 - 4; // pure race; the side to roll gets the tempo
  let sc = (po - pm) * 0.35 + op[25] * 9 - me[25] * 9, run = 0, closed = 0;
  for (let p = 1; p <= 24; p++) {
    if (me[p] >= 2) { sc += PV[p]; run++; if (run >= 3) sc += run * 1.2; if (p <= 6) closed++; if (me[p] > 4) sc -= (me[p] - 4) * 0.6; } else run = 0;
    if (me[p] === 1) { let shots = 0; for (let x = 0; x < p; x++) { const n = x === 0 ? op[25] : op[25 - x]; if (!n) continue; const dd = p - x; if (dd <= 6) shots += 1; else if (dd <= 12) shots += 0.35; }
      if (shots) sc -= Math.min(shots, 3) * (2.2 + p / 5); }
  }
  if (op[25]) sc += closed * closed * 0.8 * Math.min(op[25], 2);
  for (let p = 1; p <= 24; p++) { if (op[p] >= 2) sc -= PV[p] * 0.5; if (op[p] === 1) sc += 0.6; }
  return sc;
}
const ROLLS = []; for (let a = 1; a <= 6; a++) for (let b = a; b <= 6; b++) ROLLS.push([a, b, a === b ? 1 / 36 : 2 / 36]);
export function bestTurn(c, s, dice, level = 'medium') {
  const ts = turns(c, s, dice); if (!ts.length) return null; if (ts.length === 1) return ts[0];
  const sc = ts.map(t => ({ t, v: evaluate(t.c, s) + (level === 'easy' ? (Math.random() - .5) * 40 : level === 'medium' ? (Math.random() - .5) * 2 : 0) }));
  sc.sort((a, b) => b.v - a.v); if (level !== 'hard' || sc[0].v >= 9000) return sc[0].t;
  const o = opp(s); let best = null, bv = -Infinity;
  for (const { t } of sc.slice(0, 6)) { let ev = 0;
    for (const [a, b, w] of ROLLS) { const rs = turns(t.c, o, [a, b]); let m = -Infinity; if (!rs.length) m = evaluate(t.c, o) * -1 + 0; else for (const r of rs) m = Math.max(m, evaluate(r.c, o)); ev -= m * w; }
    if (ev > bv) { bv = ev; best = t; } }
  return best;
}
const die = () => 1 + Math.floor(Math.random() * 6);
const DOTS = { 1: [[50, 50]], 2: [[28, 28], [72, 72]], 3: [[28, 28], [50, 50], [72, 72]], 4: [[28, 28], [72, 28], [28, 72], [72, 72]], 5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]], 6: [[28, 26], [72, 26], [28, 50], [72, 50], [28, 74], [72, 74]] };
const dieSvg = (n, used, dark) => `<svg viewBox="0 0 100 100" class="bg-die${used ? ' used' : ''}"><rect x="5" y="5" width="90" height="90" rx="20" fill="${dark ? '#1b2527' : '#fff'}" stroke="${dark ? '#000' : '#017785'}" stroke-width="5"/>${DOTS[n].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${dark ? '#fff' : '#014b54'}"/>`).join('')}</svg>`;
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

// Touch input (shared Relaxtay Play pattern): press shows where you are, lifting the finger plays the cell under it (a small slip still counts),
// and the board never scrolls, zooms or drops a tap. Mouse and keyboard clicks keep working through the normal click handler.
function tapUp(el, sel, fn) {
  let st = null; el.style.touchAction = 'none'; el.style.webkitTouchCallout = 'none';
  const at = (x, y) => { const t = document.elementFromPoint(x, y), c = t && t.closest && t.closest(sel); return c && el.contains(c) && !c.disabled ? c : null; };
  const hi = c => { if (c !== st.ov) { st.ov && st.ov.classList.remove('tdov'); st.ov = c; c && c.classList.add('tdov'); } };
  const mv = e => { if (st && e.pointerId === st.id) { e.preventDefault(); hi(at(e.clientX, e.clientY) || (Math.hypot(e.clientX - st.x, e.clientY - st.y) < 24 ? st.c : null)); } };
  const up = e => { if (!st || e.pointerId !== st.id) return; const s = st; st = null; window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
    s.ov && s.ov.classList.remove('tdov'); if (e.type === 'pointercancel') return;
    const c = at(e.clientX, e.clientY) || (Math.hypot(e.clientX - s.x, e.clientY - s.y) < 24 ? s.c : null);
    if (c && c.isConnected) fn({ target: c, currentTarget: el, preventDefault() { }, stopPropagation() { } }, c); };
  el.addEventListener('pointerdown', e => { if (e.button > 0 || st || e.isPrimary === false) return; const c = e.target.closest && e.target.closest(sel); if (!c || !el.contains(c) || c.disabled) return;
    e.preventDefault(); try { e.target.releasePointerCapture && e.target.releasePointerCapture(e.pointerId); } catch (_) { }
    st = { id: e.pointerId, c, x: e.clientX, y: e.clientY, ov: null }; hi(c);
    window.addEventListener('pointermove', mv, { passive: false }); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up); });
  el.addEventListener('click', e => { if (e.detail !== 0 && e.target.closest && e.target.closest(sel) && el.contains(e.target)) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  el.addEventListener('contextmenu', e => e.preventDefault());
}

export function mount(stage, ctx) {
  if (ctx.variant && ctx.variant.friend) { let F = null, dead = false; import('./backgammon-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, { expand, tapDrag, tapUp, dieSvg }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-backgammon: Play on 2 phones (backgammon-friend.js)
  const vs = ctx.variant.id !== 'pass', level = ctx.variant.id;
  const NAME = { w: vs ? 'You' : 'White', b: vs ? 'Relaxtay' : 'Dark' };
  const PD = ['White', 'Dark'], PN = PD.slice(), PNW = (i, c) => PN[i] === PD[i] ? PN[i] : PN[i] + ' (' + c + ')', NMT = (i, n) => '<span data-pname="' + i + '" class="nm-tag" role="button" aria-label="Change player names"><span class="nm-t">' + n + '</span><svg class="nm-pen" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25zm17.7-10.2a1 1 0 0 0 0-1.42l-2.34-2.33a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></span>'; let NMC = null;
  let c = newGame(), turn = 'w', dice = [], rem = [], legal = [], sel = null, phase = 'open', hist = [], done = false, last = [], timer = null;
  stage.innerHTML = `<style>
  .bg-wrap{display:flex;flex-direction:column;align-items:center;gap:10px}
  .bg{--cw:calc(100% / 13.9);display:grid;grid-template-columns:repeat(6,1fr) .8fr repeat(6,1fr) 1.1fr;grid-template-rows:5fr 1.7fr 5fr;width:min(100%,820px,calc((100vh - 250px) * 1.22));min-width:300px;aspect-ratio:1.22;background:var(--t50);border-radius:16px;box-shadow:0 0 0 5px var(--brand-dd),var(--sh);overflow:hidden;position:relative;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  @media (max-width:520px){.bg{aspect-ratio:.88;width:min(100%,calc((100vh - 230px) * .88))}}
  .bg button{border:0;padding:0;margin:0;background:none;min-width:0;min-height:0;position:relative;display:flex;flex-direction:column;align-items:center;gap:0;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:none}.bg button *{pointer-events:none}.bg button.tdov{background:rgba(1,119,133,.3)}.bg button.tdsrc .ck:last-child{opacity:.3}
  .bg .pt{padding:3% 0}.bg .pt.dn{flex-direction:column-reverse}
  .bg .pt::before{content:"";position:absolute;inset:0 6%;clip-path:polygon(0 0,100% 0,50% 88%);background:var(--brand);opacity:.92}
  .bg .pt.dn::before{clip-path:polygon(50% 12%,100% 100%,0 100%)}.bg .pt.alt::before{background:var(--t200)}
  .bg .pt.from .ck:last-child{box-shadow:inset 0 0 0 2px #017785,0 0 0 3px rgba(1,119,133,.45)}.bg .pt.from .ck.b:last-child{box-shadow:inset 0 0 0 2px #000,0 0 0 3px rgba(1,119,133,.6)}
  .bg .pt.sel,.bg .bg-bar.sel{background:rgba(13,21,23,.14)}.bg .tg{background:rgba(1,119,133,.2)}
  .bg .tg::after{content:"";position:absolute;left:50%;top:50%;width:62%;max-width:34px;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;border:3px solid #0d1517;background:rgba(255,255,255,.85);box-shadow:0 0 0 3px rgba(255,255,255,.6);z-index:3;animation:bgP 1s ease-in-out infinite alternate}@keyframes bgP{to{transform:translate(-50%,-50%) scale(.82)}}
  .bg .last{background:rgba(1,119,133,.1)}
  .bg .ck{width:90%;aspect-ratio:1;max-height:19%;flex:none;border-radius:50%;position:relative;z-index:2;display:grid;place-items:center;font:800 11px Manrope,sans-serif}
  .bg .ck.w{background:radial-gradient(circle at 35% 30%,#fff,#eef4f4 60%,#c9dcdf);box-shadow:inset 0 0 0 2px #017785,0 1px 2px rgba(0,0,0,.35);color:var(--brand-dd)}
  .bg .ck.b{background:radial-gradient(circle at 35% 30%,#56636a,#1b2527 60%,#080d0e);box-shadow:inset 0 0 0 2px #000,0 1px 2px rgba(0,0,0,.4);color:#fff}
  .bg .ck.hl{box-shadow:inset 0 0 0 2px #017785,0 0 0 3px #0d1517}
  .bg .bg-bar{grid-column:7;background:var(--brand-dd);padding:4% 0;justify-content:flex-start}.bg .bg-bar.dn{flex-direction:column-reverse}
  .bg .bg-tray{grid-column:14;background:var(--t100);padding:6% 10%;gap:2px;justify-content:flex-start}.bg .bg-tray.dn{flex-direction:column-reverse}
  .bg .bg-tray i{display:block;width:100%;height:5px;border-radius:2px;flex:none}.bg .bg-tray i.w{background:#fff;box-shadow:0 0 0 1px #017785}.bg .bg-tray i.b{background:#1b2527}
  .bg .bg-tray b{font:800 12px Manrope,sans-serif;color:var(--brand-dd);margin:2px 0}
  .bg .bg-mid{grid-column:1/15;grid-row:2;display:flex;align-items:center;justify-content:center;gap:12px;background:linear-gradient(var(--t50),var(--t100),var(--t50));border-block:2px solid var(--t200);z-index:4}
  .bg-die{width:clamp(30px,6.5vw,52px);height:clamp(30px,6.5vw,52px);transition:opacity .2s}.bg-die.used{opacity:.28}
  .bg .bg-mid .btn{min-height:40px;padding:0 18px}.bg .bg-mid .btn{background:var(--brand);color:#fff;border-radius:14px}.bg .bg-mid .btn.line{background:#fff;border:1.5px solid var(--line);color:var(--ink)}/* twodev2-bgfix */
  .bg-info{display:flex;gap:18px;flex-wrap:wrap;justify-content:center;font-weight:700;color:var(--ink2);font-size:14px}.bg-info b{color:var(--brand-dd)}
  .bgx-logo{display:block;width:132px;height:34px;background:url(/play-preview/img/logo.png) left center/contain no-repeat;margin:2px 0 10px;flex:none;margin:10px auto 0}
  </style><div class="bg-wrap"><div class="bg" id="bgB" aria-label="Backgammon board"></div><span class="bgx-logo" role="img" aria-label="Relaxtay"></span><div class="bg-info" id="bgI"></div></div>`;
  const BD = stage.querySelector('#bgB');
  // White's point i (1..24): bottom row 12..7 | bar | 6..1, top row 13..18 | bar | 19..24
  const cell = i => i <= 12 ? { col: i >= 7 ? 13 - i : 14 - i, row: 3, dn: true } : { col: i <= 18 ? i - 12 : i - 11, row: 1, dn: false };
  let h = '';
  for (let i = 1; i <= 24; i++) { const { col, row, dn } = cell(i); h += `<button class="pt${dn ? ' dn' : ''}${i % 2 ? '' : ' alt'}" data-k="p${i}" style="grid-column:${col};grid-row:${row}" aria-label="Point ${i}"></button>`; }
  h += `<button class="bg-bar" data-k="bar-b" style="grid-row:1" aria-label="Dark bar"></button><button class="bg-bar dn" data-k="bar-w" style="grid-row:3" aria-label="White bar"></button>`;
  h += `<button class="bg-tray" data-k="off-b" style="grid-row:1" aria-label="Dark home tray"></button><button class="bg-tray dn" data-k="off-w" style="grid-row:3" aria-label="Bear off"></button><div class="bg-mid" id="bgM"></div>`;
  BD.innerHTML = h; const M = stage.querySelector('#bgM'), INFO = stage.querySelector('#bgI');
  const el = k => BD.querySelector(`[data-k="${k}"]`);
  const kOf = (s, p) => p === 25 ? 'bar-' + s : p === 0 ? 'off-' + s : 'p' + (s === 'w' ? p : 25 - p);
  const pOf = (s, k) => k === 'bar-' + s ? 25 : k === 'off-' + s ? 0 : k[0] === 'p' ? (s === 'w' ? +k.slice(1) : 25 - +k.slice(1)) : -1;
  const human = () => !vs || turn === 'w';
  function stack(n, s, hl) { let o = ''; const show = Math.min(n, 5); for (let j = 0; j < show; j++) o += `<span class="ck ${s}${hl && j === show - 1 ? ' hl' : ''}">${j === show - 1 && n > 5 ? n : ''}</span>`; return o; }
  function draw() {
    const fromK = new Set(), tgK = new Set();
    if (phase === 'move' && human()) { legal.forEach(x => fromK.add(kOf(turn, x.p))); if (sel != null) legal.filter(x => x.p === sel).forEach(x => tgK.add(kOf(turn, x.t))); }
    const selK = sel != null ? kOf(turn, sel) : null;
    for (let i = 1; i <= 24; i++) { const b = el('p' + i), nw = c.w[i], nb = c.b[25 - i], k = 'p' + i;
      b.innerHTML = nw ? stack(nw, 'w', k === selK) : nb ? stack(nb, 'b', k === selK) : '';
      b.classList.toggle('from', fromK.has(k)); b.classList.toggle('sel', k === selK); b.classList.toggle('tg', tgK.has(k)); b.classList.toggle('last', last.includes(k)); b.dataset.n = nw ? 'w' + nw : nb ? 'b' + nb : ''; }
    for (const s of ['w', 'b']) { const bar = el('bar-' + s); bar.innerHTML = stack(c[s][25], s, selK === 'bar-' + s); bar.classList.toggle('tg', false); bar.classList.toggle('sel', selK === 'bar-' + s);
      const tr = el('off-' + s); tr.innerHTML = (c[s][0] ? `<b>${c[s][0]}</b>` : '') + Array(c[s][0]).fill(`<i class="${s}"></i>`).join(''); tr.classList.toggle('tg', tgK.has('off-' + s)); }
    let mid = '';
    if (phase === 'open' || phase === 'roll') mid = human() ? `<button class="btn" id="bgRoll">${phase === 'open' ? 'Roll to start' : 'Roll dice'}</button>` : '';
    if (dice.length) { const used = expand(dice).length - rem.length, ex = expand(dice); mid = ex.map((d, j) => dieSvg(d, j < used, turn === 'b')).join('') + mid; }
    if (phase === 'move' && human() && hist.length) mid += `<button class="btn sm line" id="bgUndo">Undo</button>`;
    M.innerHTML = mid;
    INFO.innerHTML = `<span>${vs ? NAME.w : NMT(0, NAME.w)}: <b>${pips(c.w)}</b> pips · ${c.w[0]} off</span><span>${vs ? NAME.b : NMT(1, NAME.b)}: <b>${pips(c.b)}</b> pips · ${c.b[0]} off</span>`;
  }
  function say(t) { ctx.status(t); }
  function startTurn() {
    sel = null; hist = []; last = vs && turn === 'w' ? last : [];
    if (vs && turn === 'b') { phase = 'cpu'; dice = [die(), die()]; rem = expand(dice); draw(); say(`Relaxtay rolled ${dice.join('-')}…`); timer = setTimeout(cpuMove, 450); return; }
    phase = 'roll'; dice = []; rem = []; draw(); say(vs ? 'Your turn: tap Roll dice.' : `${NAME[turn]} to roll.`);
  }
  function beginMoves() {
    phase = 'move'; legal = legalSteps(c, turn, rem, dice); sel = null;
    if (!legal.length) { draw(); say(`${vs ? 'No moves' : NAME[turn] + ' has no moves'} with ${dice.join('-')}. Passing…`); phase = 'wait'; timer = setTimeout(endTurn, 1300); return; }
    if (c[turn][25]) sel = 25; else { const ps = [...new Set(legal.map(x => x.p))]; if (ps.length === 1) sel = ps[0]; }
    draw(); hint();
  }
  function hint() { const pre = vs ? '' : NAME[turn] + ': ', r = rem.length; say(pre + (c[turn][25] ? 'Enter from the bar.' : sel != null ? 'Tap a highlighted point to move.' : `Tap a checker to move (${r} ${r === 1 ? 'die' : 'dice'} left).`)); }
  function doStep(x) {
    hist.push({ c, rem: rem.slice() }); const n = step(c, turn, x.p, x.d); c = { w: n.w, b: n.b }; rem.splice(rem.indexOf(x.d), 1);
    if (!human() || !vs) {} if (checkWin()) return;
    if (!rem.length) { phase = 'wait'; sel = null; draw(); timer = setTimeout(endTurn, 350); return; }
    legal = legalSteps(c, turn, rem, dice); if (!legal.length) { phase = 'wait'; sel = null; draw(); timer = setTimeout(endTurn, 450); return; }
    sel = c[turn][25] ? 25 : null; if (sel == null) { const ps = [...new Set(legal.map(l => l.p))]; if (ps.length === 1) sel = ps[0]; } draw(); hint();
  }
  function endTurn() { if (done) return; turn = opp(turn); dice = []; rem = []; startTurn(); }
  function checkWin() {
    if (c[turn][0] < 15) return false; done = true; phase = 'done'; draw(); const lo = c[opp(turn)];
    const kind = lo[0] > 0 ? 1 : (lo[25] || lo.slice(19, 25).some(Boolean)) ? 3 : 2, word = ['', 'game', 'gammon', 'backgammon'][kind];
    setTimeout(() => { if (!vs) ctx.win({ title: NAME[turn] + ' won!', text: `${NAME[turn]} wins${kind > 1 ? ' a ' + word : ''}!`, score: kind });
      else if (turn === 'w') ctx.win({ text: kind > 1 ? `You won a ${word}!` : 'You bore off all 15 checkers first!', score: kind });
      else ctx.lose({ title: 'Relaxtay won', text: kind > 1 ? `It won a ${word}. Try again?` : 'It bore off all 15 first. Try again?' }); }, 350);
    return true;
  }
  function cpuMove() {
    if (done) return; const t = bestTurn(c, 'b', dice, level);
    if (!t) { say(`Relaxtay rolled ${dice.join('-')}: no moves.`); timer = setTimeout(endTurn, 1100); return; }
    last = []; let j = 0;
    const next = () => { if (done) return; if (j >= t.steps.length) { draw(); timer = setTimeout(endTurn, 250); return; }
      const x = t.steps[j++]; last.push(kOf('b', x.p), kOf('b', Math.max(0, x.p - x.d))); const n = step(c, 'b', x.p, x.d); c = { w: n.w, b: n.b }; rem.splice(rem.indexOf(x.d), 1);
      if (n.hit) say('Relaxtay hit your checker!'); draw(); if (checkWin()) return; timer = setTimeout(next, 330); };
    say(`Relaxtay rolled ${dice.join('-')}.`); next();
  }
  function roll() {
    if (phase === 'open') { let a, b; do { a = die(); b = die(); } while (a === b); turn = a > b ? 'w' : 'b'; dice = [a, b]; rem = [a, b];
      say(`${NAME.w} rolled ${a}, ${vs ? 'Relaxtay' : NAME.b} rolled ${b}: ${turn === 'w' ? (vs ? 'you go' : NAME.w + ' goes') : (vs ? 'Relaxtay goes' : NAME.b + ' goes')} first.`);
      if (vs && turn === 'b') { phase = 'cpu'; draw(); timer = setTimeout(cpuMove, 1100); return; }
      beginMoves(); if (legal.length) say(ctx.variant && `${vs ? 'You go first with' : NAME[turn] + ' goes first with'} ${a}-${b}. Tap a checker.`); return; }
    dice = [die(), die()]; rem = expand(dice); beginMoves();
  }
  function act(b, kind) {
    if (!b || done) return;
    if (b.id === 'bgRoll') { if (human() && (phase === 'roll' || phase === 'open')) roll(); return; }
    if (b.id === 'bgUndo') { if (phase !== 'move' || !hist.length) return; const hh = hist.pop(); c = hh.c; rem = hh.rem; legal = legalSteps(c, turn, rem, dice); sel = c[turn][25] ? 25 : null; draw(); hint(); return; }
    if (phase !== 'move' || !human()) return; const p = pOf(turn, b.dataset.k); if (p < 0) return;
    if (kind === 'drop') { const src = downP != null ? downP : sel; const xs = legal.filter(x => x.p === src && x.t === p); if (xs.length) { xs.sort((a, b) => a.d - b.d); doStep(xs[0]); } return; }   // dropped where it can't go: it stays picked up
    if (sel != null) { const xs = legal.filter(x => x.p === sel && x.t === p); if (xs.length) { xs.sort((a, b) => a.d - b.d); doStep(xs[0]); return; } }
    if (kind === 'tap') { if (sel === p && p !== 25) { sel = null; draw(); hint(); } return; }   // tap the chosen checker again to put it back
    if (legal.some(x => x.p === p)) { sel = kind === 'key' && sel === p && p !== 25 ? null : p; draw(); hint(); return; }
    if (!c[turn][25]) { sel = null; draw(); hint(); }
  }
  const ghostOf = b => { const k = b.querySelector('.ck:last-child'); if (!k) return null; const r = k.getBoundingClientRect(), g = k.cloneNode(true); g.classList.remove('hl'); g.style.cssText = `width:${r.width}px;height:${r.height}px;max-height:none;filter:drop-shadow(0 8px 10px rgba(0,0,0,.35))`; const w = document.createElement('div'); w.className = 'bg'; w.style.cssText = 'background:none;box-shadow:none;overflow:visible;min-width:0;width:auto;aspect-ratio:auto;display:block'; w.appendChild(g); return w; };
  // A point can be both a target of the picked checker and a checker you could pick up: a quick tap moves there, a drag picks it up.
  let downP = null; const canFrom = p => phase === 'move' && human() && legal.some(x => x.p === p);
  const amb = b => { if (sel == null || phase !== 'move' || !human()) return false; const p = pOf(turn, b.dataset.k); return p >= 0 && p !== sel && canFrom(p) && legal.some(x => x.p === sel && x.t === p); };
  BD.addEventListener('pointerdown', e => { const b = e.target.closest && e.target.closest('button[data-k]'); downP = b ? pOf(turn, b.dataset.k) : null; if (downP != null && downP < 0) downP = null; }, true);
  const offTouch = tapDrag(BD, 'button[data-k]', act, { isSel: b => sel != null && b.dataset.k === kOf(turn, sel) || amb(b), ghost: ghostOf });
  tapUp(BD, '#bgRoll,#bgUndo', (e, b) => act(b, 'tap'));
  BD.addEventListener('click', e => { const b = e.target.closest('button'); if (b && (b.id === 'bgRoll' || b.id === 'bgUndo')) act(b, 'key'); });
  draw(); say(vs ? 'Tap Roll to start. The higher die moves first.' : `Tap Roll to start: ${PNW(0, 'white')} against ${PNW(1, 'dark')}.`);
  if (!vs) import('../names.js' + new URL(import.meta.url).search).then(m => { if (done) return; NMC = m.players(stage, { game: 'backgammon', variant: ctx.variant.id, seats: [{ name: 'White', color: '#ffffff', ink: '#0d1517', label: 'White checkers' }, { name: 'Dark', color: '#1d2a2c', label: 'Dark checkers' }],
    onNames: n => { n.forEach((x, i) => { PN[i] = x; }); m.paint(stage, PN); NAME.w = PN[0]; NAME.b = PN[1]; draw(); if (!done && phase === 'open') say(`Tap Roll to start: ${PNW(0, 'white')} against ${PNW(1, 'dark')}.`); else if (!done && phase === 'roll') say(`${NAME[turn]} to roll.`); } }); }).catch(e => console.error(e));
  stage._bg = { get state() { return { c, turn, dice, rem, phase, legal, sel, done }; }, legalSteps, turns, bestTurn, evaluate, kOf, pips };
  function __f3Run() { __f3Box(stage, [stage.querySelector('#bgB')], 280); }
  const __f3off = __f3Attach(stage, __f3Run);   /* fit3-20261108 */
  return { destroy() { __f3off(); done = true; if (NMC) NMC.destroy(); clearTimeout(timer); offTouch(); } };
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

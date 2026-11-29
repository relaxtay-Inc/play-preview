// Shell Count: Kalah-style sowing game with shells vs the computer.
// Pits 0-5 are yours (left to right), 6 is your tide pool (store); 7-12 the computer's (right to left on screen), 13 its pool.
export function newGame(k = 3) { const p = Array(14).fill(k); p[6] = 0; p[13] = 0; return { p, turn: 1 }; }
const own = (t, i) => t === 1 ? i >= 0 && i <= 5 : i >= 7 && i <= 12, store = t => t === 1 ? 6 : 13;
export function moves(s) { const o = []; for (let i = 0; i < 6; i++) { const j = s.turn === 1 ? i : i + 7; if (s.p[j]) o.push(j); } return o; }
export function sow(s, i) { // returns {s, path, cap}
  const p = s.p.slice(), t = s.turn, skip = t === 1 ? 13 : 6, path = []; let n = p[i], j = i; p[i] = 0;
  while (n) { j = (j + 1) % 14; if (j === skip) continue; p[j]++; n--; path.push(j); }
  let cap = null, turn = 3 - t;
  if (j === store(t)) turn = t;
  else if (own(t, j) && p[j] === 1 && p[12 - j] > 0) { cap = { at: j, opp: 12 - j, n: p[12 - j] + 1 }; p[store(t)] += p[12 - j] + 1; p[j] = 0; p[12 - j] = 0; }
  const ns = { p, turn }; let swept = false;
  const a = p.slice(0, 6).reduce((x, y) => x + y, 0), b = p.slice(7, 13).reduce((x, y) => x + y, 0);
  if (!a || !b) { for (let k = 0; k < 6; k++) { p[6] += p[k]; p[k] = 0; p[13] += p[k + 7]; p[k + 7] = 0; } ns.over = true; swept = true; }
  return { s: ns, path, cap, swept };
}
export const apply = (s, i) => sow(s, i).s;
function search(s, d, a, b) { // value for player 1 (you)
  if (s.over || d === 0) return (s.p[6] - s.p[13]) * 10 + (s.over ? 0 : (s.p.slice(0, 6).reduce((x, y) => x + y, 0) - s.p.slice(7, 13).reduce((x, y) => x + y, 0)));
  const ms = moves(s);
  if (s.turn === 1) { let v = -Infinity; for (const m of ms) { const ns = apply(s, m); v = Math.max(v, search(ns, ns.turn === s.turn ? d : d - 1, a, b)); a = Math.max(a, v); if (a >= b) break; } return v; }
  let v = Infinity; for (const m of ms) { const ns = apply(s, m); v = Math.min(v, search(ns, ns.turn === s.turn ? d : d - 1, a, b)); b = Math.min(b, v); if (a >= b) break; } return v;
}
export function bestMove(s, depth = 4, noise = 0) {
  const ms = moves(s); let best = ms[0], bv = -Infinity, sg = s.turn === 1 ? 1 : -1;
  for (const m of ms) { const ns = apply(s, m); let v = sg * search(ns, ns.turn === s.turn ? depth : depth - 1, -Infinity, Infinity); if (noise) v += (Math.random() - .5) * noise; if (v > bv) { bv = v; best = m; } }
  return best;
}
const LEVEL = { easy: { d: 1, noise: 40 }, medium: { d: 4, noise: 12 }, hard: { d: 7, noise: 3 }, four: { d: 4, noise: 4 } };
// Touch input (shared Relaxtay Play pattern): press shows where you are, lifting the finger plays the cell under it (a small slip still counts),
// and the board never scrolls, zooms or drops a tap. Mouse and keyboard clicks keep working through the normal click handler.
function tapUp(el, sel, fn) {
  let st = null; el.style.touchAction = 'none'; el.style.webkitTouchCallout = 'none';
  const at = (x, y) => { const t = document.elementFromPoint(x, y), c = t && t.closest && t.closest(sel); return c && el.contains(c) && !c.disabled ? c : null; };
  const hi = c => { if (c !== st.ov) { st.ov && st.ov.classList.remove('tdov'); st.ov = c; c && c.classList.add('tdov'); } };
  const mv = e => { if (st && e.pointerId === st.id) { e.preventDefault(); hi(Math.hypot(e.clientX - st.x, e.clientY - st.y) < 24 ? st.c : at(e.clientX, e.clientY)); } };
  const up = e => { if (!st || e.pointerId !== st.id) return; const s = st; st = null; window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
    s.ov && s.ov.classList.remove('tdov'); if (e.type === 'pointercancel') return;
    const c = Math.hypot(e.clientX - s.x, e.clientY - s.y) < 24 ? s.c : at(e.clientX, e.clientY);   // a small slip keeps the cell first pressed
    if (c && c.isConnected) fn({ target: c, currentTarget: el, preventDefault() { }, stopPropagation() { } }, c); };
  el.addEventListener('pointerdown', e => { if (e.button > 0 || st || e.isPrimary === false) return; const c = e.target.closest && e.target.closest(sel); if (!c || !el.contains(c) || c.disabled) return;
    e.preventDefault(); try { e.target.releasePointerCapture && e.target.releasePointerCapture(e.pointerId); } catch (_) { }
    st = { id: e.pointerId, c, x: e.clientX, y: e.clientY, ov: null }; hi(c);
    window.addEventListener('pointermove', mv, { passive: false }); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up); });
  el.addEventListener('click', e => { if (e.detail !== 0 && e.target.closest && e.target.closest(sel) && el.contains(e.target)) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  el.addEventListener('contextmenu', e => e.preventDefault());
}
export function mount(stage, ctx) {
  if (ctx.variant && ctx.variant.friend) { let F = null, dead = false; import('./shells-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, { tapUp }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-shells: Play on 2 phones (shells-friend.js)
  const v = ctx.variant, lv = LEVEL[v.id] || LEVEL.medium, K = v.shells || 3, PASS = !!v.pass;   // two-20261108: pass and play
  const PN = ['Player 1', 'Player 2']; let NMC = null; const WHO = t => PASS ? PN[t - 1] : t === 1 ? 'You' : 'Relaxtay', YT = () => PASS ? PN[s.turn - 1] + '’s turn: tap one of your bowls.' : 'Your turn: tap a bowl.';
  const NT = k => `<span data-pname="${k}" class="nm-tag"><span class="nm-t">${PN[k]}</span></span>`;
  let s = newGame(K), show = s.p.slice(), done = false, busy = false, timers = [], hot = -1;
  const total = K * 12;
  stage.innerHTML = `<style>
  .sh-wrap{max-width:900px}
  .sh{display:grid;grid-template-columns:1.1fr repeat(6,1fr) 1.1fr;grid-template-rows:1fr 1fr;gap:clamp(4px,1.2vw,12px);padding:clamp(8px,1.6vw,18px);border-radius:28px;background:linear-gradient(160deg,var(--brand),var(--brand-dd));box-shadow:var(--sh);width:min(100%,900px)}
  .sh .pit,.sh .st{border:0;padding:0;border-radius:999px;background:radial-gradient(circle at 50% 35%,#0a6a75,#024a52 70%);box-shadow:inset 0 4px 10px rgba(0,0,0,.35);position:relative;display:flex;align-items:center;justify-content:center;min-width:0;aspect-ratio:1}
  .sh .st{aspect-ratio:auto;border-radius:999px}
  .sh .pit.me{background:radial-gradient(circle at 50% 35%,#13808b,#035962 70%)}.sh .pit.me:not(:disabled){cursor:pointer;box-shadow:inset 0 4px 10px rgba(0,0,0,.35),0 0 0 3px #fff}
  .sh .pit.hot,.sh .st.hot{background:radial-gradient(circle at 50% 35%,#1a8b96,#036069 70%)}
  .sh .pit:disabled{opacity:1}
  .sh .sl{position:absolute;inset:14%;pointer-events:none}.sh .st .sl{inset:10% 12%}
  .sh .sl i{position:absolute;width:24%;height:24%;max-width:16px;max-height:16px;border-radius:50% 50% 45% 45%;background:radial-gradient(circle at 40% 30%,#fff,#eef7f8 55%,#b3dde2);box-shadow:0 1px 1px rgba(0,0,0,.35)}
  .sh .sl i.c{background:radial-gradient(circle at 40% 30%,#3a4648,#0d1517 60%,#000)}
  .sh .n{position:absolute;bottom:-2px;right:-2px;min-width:24px;height:24px;padding:0 6px;border-radius:12px;background:#fff;color:var(--brand-dd);font-weight:800;font-size:14px;display:grid;place-items:center;box-shadow:0 1px 3px rgba(0,0,0,.25)}
  .sh .st .n{right:50%;transform:translateX(50%);bottom:8px;font-size:16px;min-width:32px;height:28px}
  .sh .lbl{position:absolute;top:8px;left:0;right:0;text-align:center;color:#fff;font-size:11px;font-weight:800;opacity:.85;letter-spacing:.04em}
  ${(() => { let a = '', b = ''; for (let c = 0; c < 6; c++) { a += `.sh [data-i="${12 - c}"]{grid-column:${c + 2};grid-row:1}.sh [data-i="${c}"]{grid-column:${c + 2};grid-row:2}`; b += `.sh [data-i="${12 - c}"]{grid-column:2;grid-row:${c + 2}}.sh [data-i="${c}"]{grid-column:1;grid-row:${c + 2}}`; }
    return a + `.sh [data-i="13"]{grid-column:1;grid-row:1/3}.sh [data-i="6"]{grid-column:8;grid-row:1/3}@media (max-width:600px){.sh{grid-template-columns:1fr 1fr;grid-template-rows:auto repeat(6,1fr) auto;width:min(100%,360px);margin:0 auto;gap:8px;border-radius:30px}${b}.sh [data-i="13"]{grid-column:1/3;grid-row:1;height:74px}.sh [data-i="6"]{grid-column:1/3;grid-row:8;height:74px}.sh .st .lbl{top:6px}.sh .st .sl{inset:26% 8% 8%}.sh .pit{aspect-ratio:auto;height:66px}.sh .sl i{width:13px;height:13px}}`; })()}
  .sh-info{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:14px;font-weight:700;color:var(--ink2);flex-wrap:wrap}
  .sh-info p{margin:0;color:var(--muted);font-weight:600;font-size:14px;max-width:560px}
  .shx-logo{display:block;width:132px;height:34px;background:url(/play-preview/img/logo.png) left center/contain no-repeat;margin:2px 0 10px;flex:none}
  </style><div class="sh-wrap"><div class="sh" id="shB"></div><div class="sh-info"><span class="shx-logo" role="img" aria-label="Relaxtay"></span><p>Tap one of your bowls (white rings) to scoop its shells and drop one in each bowl along the way, around the board. Land the last shell in your tide pool (YOU) to go again. Land in an empty bowl of yours to capture the shells across. Most shells wins.</p><button class="btn sm line" id="shG">Give up</button></div></div>`;
  const BD = stage.querySelector('#shB'); let h = `<div class="st" data-i="13"><span class="lbl">${PASS ? NT(1) : 'RELAXTAY'}</span><span class="sl"></span><span class="n"></span></div>`;
  for (let c = 0; c < 6; c++) h += `<button class="pit" data-i="${12 - c}" disabled aria-label="Relaxtay bowl ${6 - c}"><span class="sl"></span><span class="n"></span></button>`;
  h += `<div class="st" data-i="6"><span class="lbl">${PASS ? NT(0) : 'YOU'}</span><span class="sl"></span><span class="n"></span></div>`;
  for (let c = 0; c < 6; c++) h += `<button class="pit me" data-i="${c}" aria-label="Your bowl ${c + 1}"><span class="sl"></span><span class="n"></span></button>`;
  BD.innerHTML = h; const EL = []; BD.querySelectorAll('[data-i]').forEach(e => EL[+e.dataset.i] = e);
  const rnd = (i, k) => { const x = Math.sin(i * 91.7 + k * 12.9898) * 43758.5453; return x - Math.floor(x); };
  function draw() { const my = new Set(!done && !busy && (s.turn === 1 || PASS) ? moves(s) : []);
    EL.forEach((e, i) => { const n = show[i]; e.querySelector('.n').textContent = n; e.dataset.n = n; const st = i === 6 || i === 13; let dots = '';
      for (let k = 0; k < Math.min(n, st ? 30 : 14); k++) { const x = 6 + rnd(i, k) * 70, y = (st ? 8 + rnd(k, i) * 66 : 6 + rnd(k, i) * 62); dots += `<i class="${(k + i) % 4 === 0 ? 'c' : ''}" style="left:${x}%;top:${y}%"></i>`; }
      e.querySelector('.sl').innerHTML = dots; e.classList.toggle('hot', i === hot); if (e.tagName === 'BUTTON' && (i < 6 || PASS)) { e.disabled = !my.has(i); if (PASS && i > 6) e.classList.toggle('me', s.turn === 2); else if (PASS) e.classList.toggle('me', s.turn === 1); } }); }
  function after(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function move(i) {
    busy = true; const r = sow(s, i), who = s.turn; show = s.p.slice(); show[i] = 0; hot = i; draw(); let k = 0; const step = Math.max(45, Math.min(110, 900 / r.path.length));
    const tick = () => { if (done) return; if (k < r.path.length) { show[r.path[k]]++; hot = r.path[k]; k++; draw(); after(tick, step); return; }
      s = r.s; show = s.p.slice(); hot = -1; busy = false; draw();
      let note = r.cap ? `${WHO(who)} captured ${r.cap.n} shells! ` : '';
      if (s.over) return finish();
      if (s.turn === who) note += PASS ? `${PN[who - 1]} landed in their pool: go again. ` : who === 1 ? 'Landed in your pool: go again. ' : 'Relaxtay goes again. ';
      if (PASS) { ctx.status(note + YT()); return; }
      if (s.turn === 2) { ctx.status(note + 'Relaxtay is thinking…'); busy = true; after(cpu, 520); } else ctx.status(note + 'Your turn: tap a bowl.'); };
    after(tick, step);
  }
  function cpu() { if (done) return; busy = false; move(bestMove(s, lv.d, lv.noise)); }
  function finish() { done = true; draw(); const a = s.p[6], c = s.p[13]; ctx.status(`Game over: ${a}–${c}.`);
    after(() => { if (PASS) { if (a === c) ctx.lose({ title: 'Draw', text: `${a}–${c}. Even tides.` }); else { const w = a > c ? PN[0] : PN[1]; ctx.win({ title: w + ' wins!', text: `${w} gathered ${Math.max(a, c)} of ${total} shells (${Math.max(a, c)}–${Math.min(a, c)}). 2 players · just for fun.` }); } return; } if (a > c) ctx.win({ text: `You gathered ${a} of ${total} shells!`, score: a }); else if (a === c) ctx.lose({ title: 'Draw', text: `${a}–${c}. Even tides.` }); else ctx.lose({ title: 'Relaxtay won', text: `${a}–${c}. Try saving moves that land in your pool.` }); }, 500); }
  const onBD = e => { const b = e.target.closest('button.pit'); if (!b || done || busy || (!PASS && s.turn !== 1)) return; const i = +b.dataset.i; if (PASS ? !moves(s).includes(i) : (i > 5 || !s.p[i])) return; move(i); };
  BD.addEventListener('click', onBD); tapUp(BD, 'button.pit', onBD);
  stage.querySelector('#shG').addEventListener('click', () => { if (done) return; done = true; timers.forEach(clearTimeout); draw(); ctx.lose({ title: PASS ? PN[s.turn - 1] + ' gave up' : 'You gave up', text: `The pools stood at ${s.p[6]}–${s.p[13]}.` }); });
  draw(); ctx.status(YT());
  if (PASS) import('../names.js' + new URL(import.meta.url).search).then(m => { if (done) return; NMC = m.players(stage, { game: 'shells', variant: v.id, seats: [{ name: PN[0], label: 'Bottom row · pool on the right', color: '#017785' }, { name: PN[1], label: 'Top row · pool on the left', color: '#0d1517' }],
    onNames: n => { PN[0] = n[0]; PN[1] = n[1]; m.paint(stage, PN); if (!done && !busy) ctx.status(YT()); } }); });
  stage._shells = { pass: PASS, names: PN, get state() { return s; }, get busy() { return busy; }, moves: () => moves(s), bestMove };
  return { destroy() { done = true; if (NMC) NMC.destroy(); timers.forEach(clearTimeout); } };
}

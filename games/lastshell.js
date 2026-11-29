// Last Shell (new games update, Nov 27 2026): the ancient shell game of Nim on the beach. Three rows of shells.
// Take as many as you like from ONE row, then Relaxtay takes its turn. In the classic game, taking the LAST shell
// loses. Outsmart Relaxtay.
import { rng, css, pop, good, bad, fanfare } from './nkit.js';
export function mount(stage, ctx) {
  const V = ctx.variant || {}, MISERE = V.misere !== false, LEVEL = V.level || 'medium';
  const R = rng(Date.now() % 100000);
  let rows = V.rows ? V.rows.slice() : [3, 5, 7], myTurn = true, done = false, sel = null;
  css('ls-css', `.ls-wrap{max-width:480px;margin:0 auto;text-align:center}
  .ls-row{display:flex;gap:8px;justify-content:center;margin-bottom:14px;min-height:56px;align-items:center}
  .ls-sh{font-size:40px;border:0;background:none;cursor:pointer;transition:transform .12s,opacity .12s;padding:2px}
  .ls-sh.sel{transform:translateY(-8px) scale(1.15);filter:drop-shadow(0 4px 6px rgba(1,75,84,.4))}
  .ls-sh.taken{opacity:.15;pointer-events:none}
  .ls-msg{font-weight:800;color:var(--brand-dd,#014b54);min-height:26px;margin-bottom:10px}`);
  stage.innerHTML = `<div class="ls-wrap"><div class="ls-msg" id="lsM"></div><div id="lsRows"></div>
  <div><button class="btn" id="lsTake" type="button" disabled>Take shells</button></div></div>`;
  function nimSum(rs) { return rs.reduce((a, b) => a ^ b, 0); }
  function aiMove() {
    const ns = nimSum(rows);
    const cand = [];
    for (let i = 0; i < 3; i++) for (let k = 1; k <= rows[i]; k++) { const nx = rows.slice(); nx[i] -= k; cand.push([i, k, nx]); }
    let mv = null;
    if (LEVEL !== 'easy') {
      // optimal: leave nim-sum 0; in misere with all rows of 1 after move, leave odd count
      for (const [i, k, nx] of cand) {
        const nonEmpty = nx.filter(x => x > 0), big = nonEmpty.filter(x => x > 1).length;
        if (MISERE && big <= 1) { if (nonEmpty.length % 2 === 1) { mv = [i, k]; break; } }
        else if (nimSum(nx) === 0) { mv = [i, k]; break; }
      }
      if (!mv && LEVEL === 'medium' && R() < .45) mv = cand[Math.floor(R() * cand.length)].slice(0, 2);
    }
    if (!mv) mv = cand[Math.floor(R() * cand.length)].slice(0, 2);
    rows[mv[0]] -= mv[1];
    stage.querySelector('#lsM').textContent = `Relaxtay takes ${mv[1]} from row ${mv[0] + 1}`;
  }
  function over() { return rows.every(x => x === 0); }
  function draw() {
    const R$ = stage.querySelector('#lsRows');
    R$.innerHTML = '';
    rows.forEach((n, ri) => { const d = document.createElement('div'); d.className = 'ls-row';
      for (let i = 0; i < n; i++) { const b = document.createElement('button'); b.type = 'button'; b.className = 'ls-sh' + (sel && sel[0] === ri && i < sel[1] ? ' sel' : ''); b.textContent = '🐚';
        b.setAttribute('aria-label', `${n} shells in row ${ri + 1}`);
        b.addEventListener('click', () => { if (!myTurn || done) return; sel = sel && sel[0] === ri && sel[1] === i + 1 ? null : [ri, i + 1]; pop();
          stage.querySelector('#lsTake').disabled = !sel; draw(); });
        d.appendChild(b); }
      if (!n) d.innerHTML = '<span style="color:var(--muted);font-weight:700">empty</span>';
      R$.appendChild(d); });
  }
  async function aiThenMe() {
    myTurn = false; stage.querySelector('#lsTake').disabled = true;
    await new Promise(r => setTimeout(r, 800));
    aiMove(); draw();
    if (over()) { done = true; // ai took the last shell
      if (MISERE) { fanfare(); ctx.status('Relaxtay took the last shell. You win!'); setTimeout(() => ctx.win({ text: 'Relaxtay was left with the last shell.', score: 500 }), 800); }
      else ctx.lose({ title: 'Relaxtay wins', text: 'Relaxtay took the last shell. Rematch?' });
      return; }
    myTurn = true; ctx.status('Your turn: take shells from one row.');
  }
  stage.querySelector('#lsTake').addEventListener('click', () => {
    if (!sel || done || !myTurn) return;
    rows[sel[0]] -= sel[1]; good(); sel = null; draw();
    if (over()) { done = true;
      if (MISERE) ctx.lose({ title: 'The last shell is yours', text: 'You took the last shell, and that loses the game. Try again?' });
      else { fanfare(); setTimeout(() => ctx.win({ text: 'You took the last shell!', score: 500 }), 800); }
      return; }
    stage.querySelector('#lsTake').disabled = true;
    aiThenMe();
  });
  ctx.status(MISERE ? 'Take 1 or more shells from one row. Whoever takes the LAST shell loses.' : 'Take 1 or more shells from one row. Take the LAST shell to win.');
  stage.querySelector('#lsM').textContent = 'Your turn';
  draw();
  return { destroy() { done = true; } };
}

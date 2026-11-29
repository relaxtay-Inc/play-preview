// Shell Count (more games wave 2, Nov 27 2026): the old beach game of shells and hollows (mancala). Pick a hollow on
// your side to sow its shells one by one. Land your last shell in your treasure chest for a free turn; land in an
// empty hollow on your side to capture. Most shells in the chest wins.
import { css, pop, good, bad, fanfare } from './nkit.js';
export function mount(stage, ctx) {
  const V = ctx.variant || {}, STONES = V.stones || 4, AI = V.ai || 1;
  // pits: 0-5 player, 6 player store, 7-12 ai, 13 ai store
  let pits = Array(14).fill(STONES); pits[6] = 0; pits[13] = 0;
  let turn = 'you', done = false, busy = false;
  css('scn-css', `.scn-wrap{max-width:560px;margin:0 auto}
  .scn-board{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;background:#c98d54;border-radius:22px;padding:14px;box-shadow:var(--sh,0 4px 16px rgba(0,0,0,.15))}
  .scn-rows{display:grid;grid-template-rows:1fr 1fr;gap:10px}
  .scn-row{display:grid;grid-template-columns:repeat(6,1fr);gap:10px}
  .scn-pit{min-height:64px;border-radius:16px;background:#a56f3d;box-shadow:inset 0 3px 8px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;font:800 20px Manrope,sans-serif;color:#fff;border:none;cursor:pointer}
  .scn-pit:disabled{cursor:default;opacity:.75}
  .scn-pit.me:not(:disabled):hover{background:#8a5a2e}
  .scn-store{border-radius:18px;background:#8a5a2e;box-shadow:inset 0 3px 10px rgba(0,0,0,.4);width:64px;min-height:150px;display:flex;align-items:center;justify-content:center;font:800 26px Manrope,sans-serif;color:#f2e394}
  .scn-turn{text-align:center;font-weight:800;color:var(--brand-dd,#014b54);margin-bottom:8px}`);
  stage.innerHTML = `<div class="scn-wrap"><div class="scn-turn" id="scnT"></div><div class="scn-board">
  <div class="scn-store" id="scnAI">0</div>
  <div class="scn-rows"><div class="scn-row" id="scnTop"></div><div class="scn-row" id="scnBot"></div></div>
  <div class="scn-store" id="scnMe">0</div></div></div>`;
  function draw() {
    stage.querySelector('#scnMe').textContent = pits[6]; stage.querySelector('#scnAI').textContent = pits[13];
    stage.querySelector('#scnTop').innerHTML = pits.slice(7, 13).reverse().map(n => `<div class="scn-pit" style="opacity:.8">${n}</div>`).join('');
    stage.querySelector('#scnBot').innerHTML = pits.slice(0, 6).map((n, i) => `<button class="scn-pit me" data-i="${i}" ${turn !== 'you' || n === 0 || done || busy ? 'disabled' : ''}>${n}</button>`).join('');
    stage.querySelector('#scnT').textContent = done ? 'Game over' : turn === 'you' ? 'Your turn: pick a hollow' : 'The resort is sowing...';
  }
  function sow(from, side) { // returns true if free turn
    let n = pits[from]; pits[from] = 0; let i = from;
    const own = side === 'you' ? 6 : 13, skip = side === 'you' ? 13 : 6;
    while (n > 0) { i = (i + 1) % 14; if (i === skip) continue; pits[i]++; n--; }
    // capture: last in empty own pit
    const ownRange = side === 'you' ? [0, 5] : [7, 12];
    if (i >= ownRange[0] && i <= ownRange[1] && pits[i] === 1) { const opp = 12 - i; if (pits[opp] > 0) { pits[own] += pits[opp] + 1; pits[opp] = 0; pits[i] = 0; } }
    return i === own;
  }
  function emptySide(a, b) { return a.every(n => n === 0) || b.every(n => n === 0); }
  function checkEnd() {
    if (!emptySide(pits.slice(0, 6), pits.slice(7, 13))) return false;
    pits[6] += pits.slice(0, 6).reduce((s, n) => s + n, 0); pits[13] += pits.slice(7, 13).reduce((s, n) => s + n, 0);
    for (let i = 0; i < 14; i++) if (i !== 6 && i !== 13) pits[i] = 0;
    done = true; draw();
    if (pits[6] > pits[13]) { fanfare(); setTimeout(() => ctx.win({ text: `You win ${pits[6]} to ${pits[13]}.`, score: pits[6] * 8 }), 800); }
    else ctx.lose({ title: `${pits[13]} to ${pits[6]}`, text: 'The resort gathered more shells this time. Rematch?' });
    return true;
  }
  function aiMove() {
    if (done) return; busy = true; draw();
    setTimeout(() => {
      const opts = pits.slice(7, 13).map((n, k) => ({ k: k + 7, n })).filter(o => o.n > 0);
      let pickI;
      if (AI >= 2) { // prefer free turn, then capture, then most stones
        pickI = opts.find(o => (o.k + o.n) % 14 === 13)?.k;
        if (pickI == null) pickI = opts.sort((a, b) => b.n - a.n)[0].k;
      } else pickI = opts[Math.floor(Math.random() * opts.length)].k;
      const free = sow(pickI, 'ai'); pop(); busy = false;
      if (checkEnd()) return;
      if (free) { draw(); return aiMove(); }
      turn = 'you'; draw();
    }, 700);
  }
  stage.querySelector('#scnBot').addEventListener('click', e => {
    const b = e.target.closest('.scn-pit.me'); if (!b || done || busy || turn !== 'you') return;
    const i = +b.dataset.i; if (!pits[i]) return;
    const free = sow(i, 'you'); pop(); good();
    if (checkEnd()) return;
    if (free) { draw(); return; }
    turn = 'ai'; draw(); aiMove();
  });
  ctx.status('Pick a hollow on your side. Last shell in your chest = another turn. Empty your side to finish.');
  draw();
  return { destroy() { done = true; } };
}

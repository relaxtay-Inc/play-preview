// Mega Tic-Tac-Toe (more games wave 2, Nov 27 2026): nine little boards in one big board. Wherever you play sends
// the resort to that little board next. Win three little boards in a row to take the big one.
import { css, pop, good, bad, fanfare } from './nkit.js';
const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
const winLine = b => { for (const [a, c, d] of LINES) if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a]; return b.every(x => x) ? 'T' : null; };
export function mount(stage, ctx) {
  const V = ctx.variant || {}, SMART = V.smart || 1;
  let boards = Array.from({ length: 9 }, () => Array(9).fill(''));
  let big = Array(9).fill(''), next = -1, turn = 'X', done = false;
  css('mt-css', `.mt-wrap{max-width:430px;margin:0 auto}
  .mt-big{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
  .mt-mini{display:grid;grid-template-columns:repeat(3,1fr);gap:2px;background:#fff;border-radius:10px;padding:5px;border:3px solid transparent}
  .mt-mini.act{border-color:#e9a52e;box-shadow:0 0 0 3px rgba(233,165,46,.3)}
  .mt-mini.wonX{background:#d8f0e4}.mt-mini.wonO{background:#fbe3e4}.mt-mini.wonT{background:#eef1f2}
  .mt-c{aspect-ratio:1;border:none;background:#f2f6f7;border-radius:4px;font:800 14px Manrope,sans-serif;color:var(--brand-dd,#014b54);padding:0}
  .mt-c:disabled{cursor:default}
  .mt-bigmark{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:800 44px Gilda,Georgia,serif}
  .mt-turn{text-align:center;font-weight:800;color:var(--brand-dd,#014b54);margin-bottom:8px}`);
  stage.innerHTML = `<div class="mt-wrap"><div class="mt-turn" id="mtT"></div><div class="mt-big" id="mtB"></div></div>`;
  const B = stage.querySelector('#mtB');
  function draw() {
    B.innerHTML = boards.map((bd, bi) => {
      const mark = big[bi];
      const inner = mark
        ? `<div style="position:relative;min-height:60px"><div class="mt-bigmark" style="color:${mark === 'X' ? '#2fa36b' : mark === 'O' ? '#e0434a' : '#9db7bc'}">${mark === 'T' ? '·' : mark}</div></div>`
        : bd.map((c, ci) => `<button class="mt-c" data-b="${bi}" data-c="${ci}" ${c || done || (next !== -1 && next !== bi) || turn !== 'X' ? 'disabled' : ''}>${c}</button>`).join('');
      return `<div class="mt-mini ${next === bi && !mark ? 'act' : ''} ${mark ? 'won' + mark : ''}">${inner}</div>`;
    }).join('');
    stage.querySelector('#mtT').textContent = done ? 'Game over' : turn === 'X' ? (next === -1 ? 'Your turn: any board' : `Your turn: board ${next + 1}`) : 'The resort is thinking...';
  }
  function play(bi, ci, who) {
    boards[bi][ci] = who;
    const w = winLine(boards[bi]); if (w) big[bi] = w;
    next = big[ci] ? -1 : ci;
    const bw = winLine(big);
    if (bw && bw !== 'T') { done = true; draw();
      if (bw === 'X') { fanfare(); setTimeout(() => ctx.win({ text: 'You took the big board!', score: 150 }), 800); }
      else ctx.lose({ title: 'The resort wins', text: 'It lined up three little boards first. Rematch?' }); return true; }
    if (bw === 'T') { done = true; draw(); ctx.lose({ title: 'A tie', text: 'Every little board is full with no big line. So close!' }); return true; }
    return false;
  }
  function aiMove() {
    setTimeout(() => {
      if (done) return;
      const opts = [];
      const cand = next === -1 ? boards.map((b, i) => i).filter(i => !big[i]) : [next];
      for (const bi of cand) boards[bi].forEach((c, ci) => { if (!c) opts.push([bi, ci]); });
      let mv = null;
      if (SMART >= 1) { // win a board or block the player winning one
        for (const who of ['O', 'X']) for (const [bi, ci] of opts) { boards[bi][ci] = who; const w = winLine(boards[bi]); boards[bi][ci] = '';
          if (w === who) { mv = [bi, ci]; break; } if (mv) break; } }
      if (!mv) mv = opts[Math.floor(Math.random() * opts.length)];
      if (play(mv[0], mv[1], 'O')) return; pop();
      turn = 'X'; draw();
    }, 600);
  }
  B.addEventListener('click', e => {
    const c = e.target.closest('.mt-c'); if (!c || done || turn !== 'X') return;
    const bi = +c.dataset.b, ci = +c.dataset.c;
    if (boards[bi][ci] || (next !== -1 && next !== bi)) return;
    if (play(bi, ci, 'X')) { good(); return; }
    pop(); turn = 'O'; draw(); aiMove();
  });
  ctx.status('Win little boards to claim them; three in a row wins the big board. Your move sends the resort to that board.');
  draw();
  return { destroy() { done = true; } };
}

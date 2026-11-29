// Driftwood (new games update, Nov 27 2026): a calm block puzzle on a 9x9 dock. Place all three driftwood shapes,
// get three new ones. Fill a full row, column or 3x3 square to clear it. Reach the score target to win;
// if no shape fits anywhere, the tide has you.
import { rng, css, pop, good, bad, fanfare } from './nkit.js';
const SHAPES = [
  [[0,0]], [[0,0],[0,1]], [[0,0],[1,0]], [[0,0],[0,1],[0,2]], [[0,0],[1,0],[2,0]],
  [[0,0],[0,1],[0,2],[0,3]], [[0,0],[1,0],[2,0],[3,0]], [[0,0],[0,1],[0,2],[0,3],[0,4]], [[0,0],[1,0],[2,0],[3,0],[4,0]],
  [[0,0],[0,1],[1,0],[1,1]], [[0,0],[0,1],[0,2],[1,0],[1,1],[1,2],[2,0],[2,1],[2,2]],
  [[0,0],[1,0],[1,1]], [[0,1],[1,0],[1,1]], [[0,0],[0,1],[1,0]], [[0,0],[0,1],[1,1]],
  [[0,0],[1,0],[2,0],[2,1]], [[0,0],[0,1],[1,0],[2,0]], [[0,1],[1,1],[2,0],[2,1]], [[0,0],[0,1],[1,1],[2,1]],
  [[0,0],[1,0],[1,1],[2,0]], [[0,1],[1,0],[1,1],[1,2]], [[0,0],[0,1],[0,2],[1,1]], [[0,0],[1,0],[1,1],[1,2]], [[0,1],[1,0],[1,1],[2,1]],
];
const norm = cells => { const mr = Math.min(...cells.map(c => c[0])), mc = Math.min(...cells.map(c => c[1])); return cells.map(([r, c]) => [r - mr, c - mc]); };
const dims = s => [Math.max(...s.map(c => c[0])) + 1, Math.max(...s.map(c => c[1])) + 1];
export function mount(stage, ctx) {
  const V = ctx.variant || {}, target = V.target || 1000;
  const R = rng(Date.now() % 100000);
  let board = Array.from({ length: 81 }, () => 0), pieces = [], score = 0, done = false, sel = -1;
  const GEMS = ['#017785', '#3f8cff', '#2fa36b', '#f2b84b', '#ff5a5f', '#7b5cd6'];
  css('wb-css', `.wb-wrap{max-width:600px;margin:0 auto}.wb-top{display:flex;justify-content:space-between;font-weight:800;color:var(--brand-dd,#014b54);margin-bottom:8px}
  .wb-b{display:grid;grid-template-columns:repeat(9,1fr);gap:2px;background:#014b54;padding:6px;border-radius:14px;width:100%;touch-action:manipulation}
  .wb-c{aspect-ratio:1;background:#eaf5f6;border-radius:3px}.wb-c.f{background:var(--c,#017785);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.35)}
  .wb-c.pre{background:#8fd0d8}.wb-c.bad{background:#e8b4b8}
  .wb-p{display:flex;gap:10px;justify-content:center;margin-top:12px;min-height:86px}
  .wb-piece{display:grid;gap:2px;padding:8px;border-radius:12px;background:var(--t50,#e6f2f3);cursor:pointer;border:2px solid transparent;touch-action:manipulation}
  .wb-piece.sel{border-color:#017785;background:#fff}
  .wb-piece .wb-c{width:16px}.wb-piece.used{visibility:hidden}`);
  stage.innerHTML = `<div class="wb-wrap"><div class="wb-top"><span>Score <b id="wbS">0</b> / ${target}</span><span id="wbB"></span></div><div class="wb-b" id="wbB1"></div><div class="wb-p" id="wbP"></div></div>`;
  const B = stage.querySelector('#wbB1'), P = stage.querySelector('#wbP');
  function deal() { pieces = [0, 0, 0].map(() => { const s = SHAPES[Math.floor(R() * SHAPES.length)]; return { cells: norm(s), color: GEMS[Math.floor(R() * GEMS.length)], used: false }; }); }
  function fits(shape, r0, c0) { return shape.every(([r, c]) => { const rr = r0 + r, cc = c0 + c; return rr >= 0 && rr < 9 && cc >= 0 && cc < 9 && !board[rr * 9 + cc]; }); }
  function anyFit(shape) { for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) if (fits(shape, r, c)) return true; return false; }
  function drawPieces() {
    P.innerHTML = '';
    pieces.forEach((p, i) => { const [h, w] = dims(p.cells), d = document.createElement('div');
      d.className = 'wb-piece' + (i === sel ? ' sel' : '') + (p.used ? ' used' : '');
      d.style.gridTemplateColumns = `repeat(${w},16px)`;
      const set = new Set(p.cells.map(([r, c]) => r * 9 + c));
      let htmlp = ''; for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) htmlp += `<div class="wb-c${set.has(r * 9 + c) ? ' f' : ''}" style="--c:${p.color}"></div>`;
      d.innerHTML = htmlp;
      d.addEventListener('click', () => { if (done || p.used) return; sel = sel === i ? -1 : i; pop(); drawPieces(); });
      P.appendChild(d); });
  }
  function drawBoard(pre) {
    let html = '';
    for (let k = 0; k < 81; k++) {
      let cls = 'wb-c' + (board[k] ? ' f' : ''), style = board[k] ? `--c:${board[k]}` : '';
      if (pre && pre.set.has(k)) { cls = 'wb-c ' + (pre.ok ? 'pre' : 'bad'); }
      html += `<div class="${cls}" style="${style}" data-k="${k}"></div>`;
    }
    B.innerHTML = html;
    stage.querySelector('#wbS').textContent = score.toLocaleString();
  }
  function clearLines() {
    const kill = new Set();
    for (let r = 0; r < 9; r++) { let full = true; for (let c = 0; c < 9; c++) if (!board[r * 9 + c]) { full = false; break; } if (full) for (let c = 0; c < 9; c++) kill.add(r * 9 + c); }
    for (let c = 0; c < 9; c++) { let full = true; for (let r = 0; r < 9; r++) if (!board[r * 9 + c]) { full = false; break; } if (full) for (let r = 0; r < 9; r++) kill.add(r * 9 + c); }
    for (let br = 0; br < 3; br++) for (let bc = 0; bc < 3; bc++) { let full = true;
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) if (!board[(br * 3 + r) * 9 + bc * 3 + c]) full = false;
      if (full) for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) kill.add((br * 3 + r) * 9 + bc * 3 + c); }
    if (kill.size) { kill.forEach(k => board[k] = 0); score += kill.size * 10 + (kill.size > 9 ? 40 : 0); fanfare(); }
    return kill.size;
  }
  function over() { return pieces.every(p => p.used) ? false : pieces.filter(p => !p.used).every(p => !anyFit(p.cells)); }
  B.addEventListener('click', e => {
    const cell = e.target.closest('[data-k]'); if (!cell || done || sel < 0) return;
    const p = pieces[sel]; if (!p || p.used) return;
    const k = +cell.dataset.k, r0 = Math.floor(k / 9), c0 = k % 9;
    if (!fits(p.cells, r0, c0)) { bad(); return; }
    p.cells.forEach(([r, c]) => board[(r0 + r) * 9 + c0 + c] = p.color);
    score += p.cells.length; p.used = true; sel = -1; good();
    clearLines();
    if (pieces.every(x => x.used)) deal();
    drawPieces(); drawBoard();
    if (score >= target) { done = true; fanfare(); ctx.status(`Target reached: ${score.toLocaleString()} points!`);
      setTimeout(() => ctx.win({ text: `You reached ${score.toLocaleString()} points on the dock.`, score }), 800); return; }
    if (over()) { done = true; ctx.lose({ title: 'No room left', text: `No shape fits anywhere. Final score: ${score.toLocaleString()} (target ${target.toLocaleString()}).` }); }
  });
  deal(); drawPieces(); drawBoard();
  ctx.status('Tap a driftwood shape, then tap where its top-left square should sit. Fill rows, columns or 3×3 squares to clear them.');
  return { destroy() { } };
}

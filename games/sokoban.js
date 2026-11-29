// Luggage Cart (new games update, Nov 27 2026): Sokoban at a Relaxtay house. Push every suitcase onto a gold
// luggage marker. Swipe, use the arrow keys, or the on-screen pad. Undo takes a push back. Levels are built in
// reverse from the solved state (the porter "pulls" suitcases), so every level can always be solved.
import { rng, css, pop, good, bad, fanfare, onSwipe, onArrows } from './nkit.js';
const D = { up: [-1, 0], down: [1, 0], left: [0, -1], right: [0, 1] };
function gen(L) {
  const W = L <= 4 ? 7 : L <= 10 ? 8 : L <= 16 ? 9 : 10, H = L <= 4 ? 7 : L <= 10 ? 8 : 9;
  const boxes = Math.min(2 + Math.floor(L / 4), 6), R = rng(L * 331 + 17);
  const inside = (r, c) => r > 0 && r < H - 1 && c > 0 && c < W - 1;
  let targets = new Set(), used = new Set();
  while (targets.size < boxes) { const r = 1 + Math.floor(R() * (H - 2)), c = 1 + Math.floor(R() * (W - 2)), k = r * W + c; if (!used.has(k)) { used.add(k); targets.add(k); } }
  let bs = new Set(targets), p = 0;
  do { p = 1 + Math.floor(R() * (H - 2)) * W + 1 + Math.floor(R() * (W - 2)); } while (used.has(p));
  const rc = k => [Math.floor(k / W), k % W], kk = (r, c) => r * W + c;
  let steps = 60 + L * 30;
  while (steps-- > 0) {
    const dirs = Object.values(D), [dr, dc] = dirs[Math.floor(R() * 4)], [pr, pc] = rc(p);
    const nr = pr + dr, nc = pc + dc;
    if (!inside(nr, nc) || bs.has(kk(nr, nc))) continue;
    // walk
    p = kk(nr, nc);
    // maybe pull the box we just vacated toward us: box at pr-dr... pull means box at old player cell goes to... reverse of push:
    const br = nr + dr, bc = nc + dc; // box in front of the new position gets pulled into the cell behind the porter's old spot
    if (R() < .55 && inside(br, bc) && bs.has(kk(br, bc)) && inside(pr, pc) && !bs.has(kk(pr, pc))) { bs.delete(kk(br, bc)); bs.add(kk(nr, nc)); p = kk(pr, pc); }
  }
  if ([...bs].every(b => targets.has(b))) bs = new Set([...bs].map(b => { const [r, c] = rc(b); return inside(r, c + 1) && !bs.has(kk(r, c + 1)) && !targets.has(kk(r, c + 1)) ? kk(r, c + 1) : b; }));
  return { W, H, boxes: [...bs], targets: [...targets], player: p };
}
export function mount(stage, ctx) {
  const L = Math.max(1, Math.min(20, +String(ctx.variant.id).replace(/\D/g, '') || 1));
  const S = gen(L), { W, H } = S, T = new Set(S.targets);
  let boxes = new Set(S.boxes), player = S.player, moves = 0, done = false;
  const hist = [];
  css('soko-css', `.sk-grid{display:grid;gap:3px;width:min(100%,520px);margin:0 auto;user-select:none;touch-action:none}
  .sk-c{aspect-ratio:1;border-radius:8px;background:var(--t50,#e6f2f3);display:flex;align-items:center;justify-content:center;font-size:clamp(14px,4.6vw,30px);position:relative}
  .sk-c.wall{background:#014b54;border-radius:5px}
  .sk-c.tg::after{content:'';position:absolute;inset:22%;border:3px dashed #e9a52e;border-radius:50%}
  .sk-bar{display:flex;gap:8px;justify-content:center;align-items:center;margin-bottom:8px;font-weight:800;color:var(--brand-dd,#014b54)}
  .sk-pad{display:grid;grid-template-columns:repeat(3,54px);gap:6px;justify-content:center;margin-top:10px}
  .sk-pad button{height:46px;border-radius:12px;border:0;background:var(--t50,#e6f2f3);font-size:20px;touch-action:manipulation}
  .sk-undo{border:0;border-radius:99px;padding:6px 14px;background:#fff;box-shadow:var(--sh,0 2px 8px rgba(0,0,0,.12));font-weight:800;color:var(--brand-dd,#014b54)}`);
  stage.innerHTML = `<div class="sk-bar"><span id="skM">0 moves</span><button class="sk-undo" id="skU" type="button">Undo</button></div><div class="sk-grid" id="skG" style="grid-template-columns:repeat(${W},1fr)"></div>
  <div class="sk-pad"><span></span><button data-d="up" aria-label="Up">▲</button><span></span><button data-d="left" aria-label="Left">◀</button><button data-d="down" aria-label="Down">▼</button><button data-d="right" aria-label="Right">▶</button></div>`;
  const G = stage.querySelector('#skG');
  const kk = (r, c) => r * W + c, rc = k => [Math.floor(k / W), k % W];
  const isWall = (r, c) => r <= 0 || r >= H - 1 || c <= 0 || c >= W - 1;
  function draw() {
    let html = '';
    for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) {
      const k = kk(r, c), wall = isWall(r, c);
      html += `<div class="sk-c${wall ? ' wall' : ''}${!wall && T.has(k) ? ' tg' : ''}">${wall ? '' : boxes.has(k) ? '🧳' : k === player ? '🤵' : ''}</div>`;
    }
    G.innerHTML = html;
    stage.querySelector('#skM').textContent = moves + (moves === 1 ? ' move' : ' moves');
  }
  function winCheck() { if ([...boxes].every(b => T.has(b))) { done = true; fanfare(); ctx.status(`Every suitcase is parked, in ${moves} moves!`);
    setTimeout(() => ctx.win({ text: `All luggage delivered in ${moves} moves.`, score: Math.max(100, 900 - moves * 6) }), 800); } }
  function go(d) {
    if (done) return; const [dr, dc] = D[d], [pr, pc] = rc(player), nr = pr + dr, nc = pc + dc;
    if (isWall(nr, nc)) return;
    const nk = kk(nr, nc), br = nr + dr, bc = nc + dc, bk = kk(br, bc);
    hist.push([player, new Set(boxes)]);
    if (boxes.has(nk)) { if (isWall(br, bc) || boxes.has(bk)) { hist.pop(); bad(); return; } boxes.delete(nk); boxes.add(bk); pop(); }
    player = nk; moves++; draw(); winCheck();
  }
  stage.querySelector('#skU').addEventListener('click', () => { if (done || !hist.length) return; const [p, b] = hist.pop(); player = p; boxes = b; moves = Math.max(0, moves - 1); draw(); good(); });
  const off1 = onSwipe(G, go), off2 = onArrows(go);
  stage.querySelectorAll('.sk-pad button').forEach(b => b.addEventListener('click', () => go(b.dataset.d)));
  ctx.status(`Level ${L}: push every suitcase onto a gold marker. Suitcases only move forward, so plan ahead.`);
  draw();
  return { destroy() { off1(); off2(); } };
}

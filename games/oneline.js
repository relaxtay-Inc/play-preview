// One Stroke (new games update, Nov 27 2026): trace the whole shape without going over any line twice.
// Drag (or tap dot to dot) along the lines. Every shape is a real one-stroke shape: it can always be done,
// but you can paint yourself into a corner, so think ahead. Undo takes back your last line.
import { css, pop, good, fanfare } from './nkit.js';
// nodes: [x,y] on a 0-4 lattice; edges: node index pairs. Every shape has 0 or 2 odd dots (a real Euler path).
const SHAPES = [
  { n: 'Pool Villa', pts: [[1,4],[3,4],[3,2],[1,2],[2,1]], e: [[0,1],[1,2],[2,3],[3,0],[3,4],[4,2]] },
  { n: 'Welcome Envelope', pts: [[0,1],[4,1],[4,3],[0,3],[2,2]], e: [[0,1],[1,2],[2,3],[3,0],[0,4],[1,4]] },
  { n: 'Resort Star', pts: [[2,0.4],[3.4,1.4],[4.2,3.2],[0.6,4.2],[0.6,1.4]], e: [[0,2],[2,4],[4,1],[1,3],[3,0]] }, // 5-point star (pentagram)
  { n: 'Sailboat', pts: [[0,3],[4,3],[3,4],[1,4],[2,3],[2,1]], e: [[0,1],[1,2],[2,3],[3,0],[4,5],[5,0],[4,1]] },
  { n: 'Gem', pts: [[2,0],[4,2],[2,4],[0,2],[2,2]], e: [[0,1],[1,2],[2,3],[3,0],[0,4],[1,4],[2,4],[3,4]] },
  { n: 'Little Fish', pts: [[0,2],[1.5,0.8],[3,2],[1.5,3.2],[4.4,1.2],[4.4,2.8]], e: [[0,1],[1,2],[2,3],[3,0],[2,4],[2,5],[4,5]] },
  { n: 'Room Key', pts: [[1,1],[2.4,0.6],[3.4,1.6],[3,3],[1.6,3.4],[0.6,2.4],[4,4]], e: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[2,6]] },
  { n: 'Beach Umbrella', pts: [[0,3],[1,1],[2,0.6],[3,1],[4,3],[2,3],[2,4.4]], e: [[0,1],[1,2],[2,3],[3,4],[4,0],[4,5],[0,5],[5,6]] },
  { n: 'Castle', pts: [[1,4],[1,1.6],[1.6,1.6],[1.6,2.4],[2.4,2.4],[2.4,1.6],[3,1.6],[3,4],[2,0.6]], e: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,0],[1,8],[8,6]] },
  { n: 'Palm Tree', pts: [[2,4],[2,2],[0.8,1],[3.2,1],[1,2.6],[3,2.6]], e: [[0,1],[1,2],[1,3],[1,4],[1,5],[2,4],[3,5]] },
  { n: 'Two Deck Chairs', pts: [[0,3],[1,3],[1,1.6],[2,3],[3,3],[3,1.6],[4,3]], e: [[0,1],[1,2],[2,3],[2,4],[4,5],[5,6],[1,4]] },
  { n: 'Waves', pts: [[0,3],[1,1.6],[2,3],[3,1.6],[4,3],[4,4.4],[0,4.4]], e: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0]] },
  { n: 'Big Fish', pts: [[0,2],[1,0.6],[2.6,0.6],[4,2],[2.6,3.4],[1,3.4],[4.8,1],[4.8,3]], e: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[3,6],[3,7],[6,7],[1,5]] },
  { n: 'Sun Lounge', pts: [[0.6,3.4],[3.4,3.4],[3.4,1.8],[0.6,1.8],[2,0.4],[4.4,3.4],[4.4,4.2],[0.6,4.2]], e: [[0,1],[1,2],[2,3],[3,0],[3,4],[4,1],[1,5],[5,6],[6,7],[7,0]] },
  { n: 'Treasure Chest', pts: [[1,2.2],[3,2.2],[3,4],[1,4],[1,1.2],[3,1.2],[2,2.2],[2,4]], e: [[0,1],[1,2],[2,3],[3,0],[0,4],[4,5],[5,1],[0,6],[6,7],[7,3],[4,6],[5,6]] },
];
export function mount(stage, ctx) {
  const L = Math.max(1, Math.min(15, +String(ctx.variant.id).replace(/\D/g, '') || 1));
  const S = SHAPES[(L - 1) % SHAPES.length], N = S.pts.length;
  const adj = S.pts.map(() => []); S.e.forEach(([a, b], i) => { adj[a].push([b, i]); adj[b].push([a, i]); });
  const used = new Array(S.e.length).fill(false);
  let cur = -1, left = S.e.length, hist = [], done = false;
  css('one-css', `.ol-wrap{max-width:560px;margin:0 auto}.ol-bar{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-weight:800;color:var(--brand-dd,#014b54)}
  .ol-undo{border:0;border-radius:99px;padding:6px 14px;background:#fff;box-shadow:var(--sh,0 2px 8px rgba(0,0,0,.12));font-weight:800;color:var(--brand-dd,#014b54)}
  .ol-svg{width:100%;touch-action:none;user-select:none;border-radius:18px;background:linear-gradient(160deg,#f4fafb,#e2f0f2);box-shadow:var(--sh,0 2px 8px rgba(0,0,0,.12))}`);
  stage.innerHTML = `<div class="ol-wrap"><div class="ol-bar"><span id="olL">${left} lines left</span><button class="ol-undo" id="olU" type="button">Undo</button></div>
  <svg class="ol-svg" id="olS" viewBox="-0.6 -0.4 5.6 5.4" aria-label="One stroke puzzle"></svg></div>`;
  const S$ = stage.querySelector('#olS');
  const NN = i => S.pts[i], sc = v => v;
  function draw() {
    let h = '';
    S.e.forEach(([a, b], i) => { const [x1, y1] = NN(a), [x2, y2] = NN(b);
      h += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${used[i] ? '#017785' : '#b9d6da'}" stroke-width="${used[i] ? .14 : .1}" stroke-linecap="round"/>`; });
    S.pts.forEach(([x, y], i) => { const odd = adj[i].length % 2 === 1;
      h += `<circle cx="${x}" cy="${y}" r="${i === cur ? .24 : .17}" fill="${i === cur ? '#f2b84b' : '#fff'}" stroke="#017785" stroke-width=".07"/><circle cx="${x}" cy="${y}" r=".04" fill="#017785"/>`; });
    S$.innerHTML = h;
    stage.querySelector('#olL').textContent = left + (left === 1 ? ' line left' : ' lines left');
  }
  function nodeAt(e) { const r = S$.getBoundingClientRect(), vb = [-0.6, -0.4, 5.6, 5.4];
    const x = vb[0] + (e.clientX - r.left) * vb[2] / r.width, y = vb[1] + (e.clientY - r.top) * vb[3] / r.height;
    let best = -1, bd = .35;
    S.pts.forEach(([px, py], i) => { const d = Math.hypot(px - x, py - y); if (d < bd) { bd = d; best = i; } });
    return best; }
  function tryGo(i) {
    if (done) return;
    if (cur < 0) { cur = i; pop(); draw(); return; }
    if (i === cur) return;
    const ed = adj[cur].find(([nb, ei]) => nb === i && !used[ei]);
    if (!ed) return;
    used[ed[1]] = true; hist.push([cur, ed[1]]); cur = i; left--; good(); draw();
    if (left === 0) { done = true; fanfare(); ctx.status(`You traced the whole ${S.n} in one stroke!`);
      setTimeout(() => ctx.win({ text: `The ${S.n} is complete, every line drawn exactly once.`, score: 400 + L * 30 }), 800); return; }
    if (!adj[cur].some(([nb, ei]) => !used[ei])) { ctx.status('Stuck! No unused line leaves this dot. Undo a few lines and try another way.'); }
  }
  let down = false;
  S$.addEventListener('pointerdown', e => { down = true; const i = nodeAt(e); if (i >= 0) tryGo(i); e.preventDefault(); });
  S$.addEventListener('pointermove', e => { if (!down) return; const i = nodeAt(e); if (i >= 0) tryGo(i); });
  const up = () => { down = false; }; document.addEventListener('pointerup', up);
  stage.querySelector('#olU').addEventListener('click', () => { if (done || !hist.length) return; const [from, ei] = hist.pop(); used[ei] = false; cur = from; left++; draw(); });
  ctx.status(`Level ${L}: trace the ${S.n} without lifting twice over any line. Start anywhere, drag dot to dot.`);
  draw();
  return { destroy() { document.removeEventListener('pointerup', up); } };
}

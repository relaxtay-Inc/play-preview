// Lazy River (new games update, Nov 27 2026): connect each pair of matching pool floats with a water channel.
// Drag from a float to its match. Channels can't cross and every square must be filled. Levels are cut from one
// long winding channel that fills the whole board, so every level can always be solved.
import { rng, css, pop, good, fanfare, canvasBox, shuffle } from './nkit.js';
const COLS = ['#ff5a5f', '#f2b84b', '#2fa36b', '#3f8cff', '#7b5cd6', '#ff8ab3', '#17b8a6', '#e2622b', '#0d1517'];
function hamiltonian(n, seed) {
  for (let attempt = 0; attempt < 60; attempt++) {
    const R = rng(seed + attempt * 977), seen = new Array(n * n).fill(false), path = [Math.floor(R() * n * n)];
    seen[path[0]] = true;
    const deg = k => { const r = Math.floor(k / n), c = k % n; let d = 0; [[-1,0],[1,0],[0,-1],[0,1]].forEach(([a,b]) => { const nr=r+a,nc=c+b; if (nr>=0&&nr<n&&nc>=0&&nc<n&&!seen[nr*n+nc]) d++; }); return d; };
    while (path.length < n * n) {
      const k = path[path.length - 1], r = Math.floor(k / n), c = k % n, opts = [];
      [[-1,0],[1,0],[0,-1],[0,1]].forEach(([a,b]) => { const nr=r+a,nc=c+b; if (nr>=0&&nr<n&&nc>=0&&nc<n&&!seen[nr*n+nc]) opts.push(nr*n+nc); });
      if (!opts.length) break;
      opts.sort((a, b) => deg(a) - deg(b) || R() - .5);
      const nx = opts[0]; seen[nx] = true; path.push(nx);
    }
    if (path.length === n * n) return path;
  }
  return null;
}
export function mount(stage, ctx) {
  const L = Math.max(1, Math.min(20, +String(ctx.variant.id).replace(/\D/g, '') || 1));
  const n = Math.min(5 + Math.floor((L - 1) / 4), 9), pairs = Math.min(3 + Math.ceil(L / 2), 8);
  const path = hamiltonian(n, L * 131 + 7);
  const W = 560, PAD = 34, CW = (W - PAD * 2) / n;
  const R = rng(L * 733 + 3);
  // cut the long path into `pairs` segments
  const cuts = [0]; while (cuts.length < pairs) { const c = 2 + Math.floor(R() * (n * n - 3)); if (!cuts.some(x => Math.abs(x - c) < 2)) cuts.push(c); }
  cuts.sort((a, b) => a - b); cuts.push(n * n);
  const dots = [], paths = [];
  for (let i = 0; i < pairs; i++) { dots.push([path[cuts[i]], path[cuts[i + 1] - 1]]); paths.push([]); }
  const order = shuffle(rng(L * 37 + 1), [...Array(pairs).keys()]);
  const D = order.map(i => dots[i]); // shuffled colors
  css('flow-css', `.fl-wrap{display:flex;flex-direction:column;align-items:center;gap:8px}.fl-msg{font-weight:800;color:var(--brand-dd,#014b54);min-height:22px;text-align:center}`);
  stage.innerHTML = `<div class="fl-wrap"><div class="fl-msg" id="flM"></div></div>`;
  const box = canvasBox(stage.querySelector('.fl-wrap'), W, W, 560); stage.querySelector('.fl-wrap').appendChild(box.cv);
  const { cv, X } = box, cell = k => [PAD + (k % n) * CW + CW / 2, PAD + Math.floor(k / n) * CW + CW / 2];
  let cur = -1, done = false, P = D.map(() => []);
  const dotAt = k => D.findIndex(d => d[0] === k || d[1] === k);
  const occ = (() => { const m = new Map(); return { get: k => m.get(k), set: (k, v) => m.set(k, v), del: k => m.delete(k), clear: () => m.clear() }; })();
  function rebuild() { occ.clear(); P.forEach((p, i) => p.forEach(k => occ.set(k, i))); }
  function draw() {
    X.clearRect(0, 0, W, W);
    const g = X.createLinearGradient(0, 0, 0, W); g.addColorStop(0, '#0d1517'); g.addColorStop(1, '#013c44'); X.fillStyle = g; X.fillRect(0, 0, W, W);
    X.strokeStyle = 'rgba(255,255,255,.09)'; X.lineWidth = 1;
    for (let i = 0; i <= n; i++) { X.beginPath(); X.moveTo(PAD + i * CW, PAD); X.lineTo(PAD + i * CW, W - PAD); X.stroke(); X.beginPath(); X.moveTo(PAD, PAD + i * CW); X.lineTo(W - PAD, PAD + i * CW); X.stroke(); }
    P.forEach((p, i) => { if (p.length < 2) return; X.strokeStyle = COLS[i]; X.lineWidth = CW * .34; X.lineCap = 'round'; X.lineJoin = 'round'; X.globalAlpha = .85;
      X.beginPath(); const [x0, y0] = cell(p[0]); X.moveTo(x0, y0); for (let k = 1; k < p.length; k++) { const [x, y] = cell(p[k]); X.lineTo(x, y); } X.stroke(); X.globalAlpha = 1; });
    D.forEach((d, i) => d.forEach(k => { const [x, y] = cell(k); X.beginPath(); X.arc(x, y, CW * .3, 0, 7); X.fillStyle = COLS[i]; X.fill();
      X.beginPath(); X.arc(x - CW * .09, y - CW * .1, CW * .1, 0, 7); X.fillStyle = 'rgba(255,255,255,.5)'; X.fill(); }));
  }
  function msg(t) { stage.querySelector('#flM').textContent = t; }
  function complete(i) { const p = P[i]; return p.length >= 2 && ((p[0] === D[i][0] && p[p.length - 1] === D[i][1]) || (p[0] === D[i][1] && p[p.length - 1] === D[i][0])); }
  function checkWin() {
    if (occ.size !== n * n) return false;
    for (let i = 0; i < pairs; i++) if (!complete(i)) return false;
    return true;
  }
  function cellOf(e) { const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width, y = (e.clientY - r.top) * W / r.height;
    const c = Math.floor((x - PAD) / CW), rr = Math.floor((y - PAD) / CW); if (c < 0 || c >= n || rr < 0 || rr >= n) return -1; return rr * n + c; }
  function begin(e) { if (done) return; const k = cellOf(e); if (k < 0) return;
    const d = dotAt(k); if (d >= 0) { P[d].forEach(x => occ.del(x)); P[d] = [k]; cur = d; }
    else if (occ.get(k) != null) { cur = occ.get(k); const p = P[cur]; const ix = p.indexOf(k); p.splice(ix + 1).forEach(x => occ.del(x)); }
    else return; e.preventDefault(); }
  function extend(e) {
    if (cur < 0 || done) return; const k = cellOf(e); if (k < 0) return; const p = P[cur], last = p[p.length - 1];
    if (k === last) return;
    const ix = p.indexOf(k);
    if (ix >= 0) { p.splice(ix + 1).forEach(x => occ.del(x)); draw(); return; }
    const lr = Math.floor(last / n), lc = last % n, kr = Math.floor(k / n), kc = k % n;
    if (Math.abs(lr - kr) + Math.abs(lc - kc) !== 1) return;
    const dk = dotAt(k); if (dk >= 0 && dk !== cur) return;
    if (occ.get(k) != null && occ.get(k) !== cur) { const o = occ.get(k); const op = P[o]; const oi = op.indexOf(k); op.splice(oi).forEach(x => occ.del(x)); if (!op.length) P[o] = []; }
    p.push(k); occ.set(k, cur); pop(); draw();
    if (complete(cur)) { good(); cur = -1;
      if (checkWin()) { done = true; fanfare(); msg('Every channel is connected and the river is full!'); ctx.status('The lazy river is complete!');
        setTimeout(() => ctx.win({ text: `You connected all ${pairs} floats and filled the whole board.`, score: 500 + L * 40 }), 900); } }
  }
  function end() { cur = -1; }
  cv.addEventListener('pointerdown', begin); cv.addEventListener('pointermove', e => { if (e.buttons) extend(e); }); document.addEventListener('pointerup', end);
  msg(`Connect all ${pairs} float pairs and fill every square.`);
  ctx.status('Drag from a colored float to its match. Channels cannot cross, and every square must be filled.');
  box.fit(); draw(); window.addEventListener('resize', box.fit);
  return { destroy() { document.removeEventListener('pointerup', end); window.removeEventListener('resize', box.fit); } };
}

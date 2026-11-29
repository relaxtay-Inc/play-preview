// Gate Code (new games update, Nov 27 2026): crack the color code for the beach gate. Fill the row, tap Check,
// and read the pins: dark = right color in the right spot, white = right color, wrong spot. Ten tries.
import { rng, css, pop, good, bad, fanfare } from './nkit.js';
const COLS = ['#ff5a5f', '#f2b84b', '#2fa36b', '#3f8cff', '#7b5cd6', '#ff8ab3', '#17b8a6'];
const NAMES = ['coral', 'gold', 'palm', 'ocean', 'plum', 'pink', 'teal'];
export function mount(stage, ctx) {
  const V = ctx.variant || {}, N = V.pegs || 4, NC = V.colors || 6, TRIES = V.tries || 10, REP = !!V.repeats;
  const R = rng(Date.now() % 100000);
  const pool = [...Array(NC).keys()];
  const code = []; while (code.length < N) { const c = pool[Math.floor(R() * NC)]; if (REP || !code.includes(c)) code.push(c); }
  let rows = [], cur = new Array(N).fill(-1), done = false;
  css('gc-css', `.gc-wrap{max-width:520px;margin:0 auto}.gc-row{display:flex;gap:8px;align-items:center;justify-content:center;margin-bottom:8px}
  .gc-p{width:38px;height:38px;border-radius:50%;border:2.5px solid #9fc9cf;background:#fff;cursor:pointer;padding:0;transition:transform .1s}
  .gc-p:active{transform:scale(.9)}
  .gc-pins{display:flex;flex-wrap:wrap;gap:3px;width:44px}
  .gc-pin{width:12px;height:12px;border-radius:50%;background:#e3eef0}
  .gc-pal{display:flex;gap:10px;justify-content:center;margin:14px 0;flex-wrap:wrap}
  .gc-pal button{width:46px;height:46px;border-radius:50%;border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.18);cursor:pointer}
  .gc-acts{display:flex;gap:10px;justify-content:center}
  .gc-old{opacity:.85}.gc-old .gc-p{width:26px;height:26px;border-width:0;cursor:default}`);
  stage.innerHTML = `<div class="gc-wrap"><div id="gcRows"></div><div class="gc-pal" id="gcPal"></div>
  <div class="gc-acts"><button class="btn sm" id="gcGo" type="button">Check</button><button class="btn sm line" id="gcClr" type="button">Clear</button></div></div>`;
  stage.querySelector('#gcPal').innerHTML = pool.map(c => `<button type="button" data-c="${c}" style="background:${COLS[c]}" aria-label="${NAMES[c]}"></button>`).join('');
  function feedback(g) { let black = 0, white = 0; const cg = {}, cc = {};
    for (let i = 0; i < N; i++) if (g[i] === code[i]) black++; else { cg[g[i]] = (cg[g[i]] || 0) + 1; cc[code[i]] = (cc[code[i]] || 0) + 1; }
    for (const k in cg) white += Math.min(cg[k], cc[k] || 0); return [black, white]; }
  function draw() {
    const R$ = stage.querySelector('#gcRows');
    let h = rows.map(([g, [b, w]]) => `<div class="gc-row gc-old">${g.map(c => `<span class="gc-p" style="background:${COLS[c]}"></span>`).join('')}<span class="gc-pins">${'<span class="gc-pin" style="background:#0d1517"></span>'.repeat(b)}${'<span class="gc-pin" style="background:#fff;box-shadow:inset 0 0 0 1.5px #9fc9cf"></span>'.repeat(w)}${'<span class="gc-pin"></span>'.repeat(Math.max(0, N - b - w))}</span></div>`).join('');
    if (!done) h += `<div class="gc-row" id="gcCur">${cur.map((c, i) => `<button class="gc-p" data-i="${i}" style="${c >= 0 ? `background:${COLS[c]};border-color:transparent` : ''}" aria-label="Spot ${i + 1}"></button>`).join('')}<span class="gc-pins"></span></div>`;
    R$.innerHTML = h;
    R$.querySelectorAll('#gcCur .gc-p').forEach(b => b.addEventListener('click', () => { cur[+b.dataset.i] = -1; draw(); }));
    R$.scrollTop = R$.scrollHeight;
  }
  stage.querySelector('#gcPal').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b || done) return;
    const i = cur.findIndex(x => x < 0); if (i < 0) return; cur[i] = +b.dataset.c; pop(); draw(); });
  stage.querySelector('#gcClr').addEventListener('click', () => { if (!done) { cur = new Array(N).fill(-1); draw(); } });
  stage.querySelector('#gcGo').addEventListener('click', () => {
    if (done || cur.some(x => x < 0)) { if (cur.some(x => x < 0)) bad(); return; }
    const [b, w] = feedback(cur); rows.push([cur.slice(), [b, w]]); cur = new Array(N).fill(-1); good(); draw();
    if (b === N) { done = true; fanfare(); ctx.status(`Code cracked in ${rows.length} ${rows.length === 1 ? 'try' : 'tries'}!`);
      setTimeout(() => ctx.win({ text: `You opened the gate in ${rows.length} of ${TRIES} tries.`, score: 1200 - rows.length * 80 }), 800); }
    else if (rows.length >= TRIES) { done = true; draw(); ctx.lose({ title: 'Out of tries', text: `The code was ${code.map(c => NAMES[c]).join(', ')}. Try a new code?` }); }
  });
  ctx.status(`Crack the ${N}-color code in ${TRIES} tries. Dark pin: right color, right spot. White pin: right color, wrong spot.`);
  draw();
  return { destroy() { } };
}

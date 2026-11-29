// Five in a Row (Relaxtay Play): place stones on the grid; the first to line up five in a row (across, down or diagonal) wins.
// You (teal) vs Relaxtay (black) at three levels. Pattern-scoring computer with a look-ahead on Hard. Engine on stage._fr.
const D4 = [[0, 1], [1, 0], [1, 1], [1, -1]];
export function newGame(N = 15) { return { N, b: new Int8Array(N * N), turn: 1, n: 0, last: -1, win: null }; }
export function line5(g, i) { const { N, b } = g, p = b[i]; if (!p) return null; const r = Math.floor(i / N), c = i % N;
  for (const [dr, dc] of D4) { const cs = [i]; for (const s of [1, -1]) { let rr = r + dr * s, cc = c + dc * s; while (rr >= 0 && rr < N && cc >= 0 && cc < N && b[rr * N + cc] === p) { cs.push(rr * N + cc); rr += dr * s; cc += dc * s; } } if (cs.length >= 5) return cs; } return null; }
const PAT = [['xxxxx', 1e6], ['_xxxx_', 5e4], ['xxxx_', 6000], ['_xxxx', 6000], ['xxx_x', 6000], ['x_xxx', 6000], ['xx_xx', 6000],
  ['_xxx__', 2500], ['__xxx_', 2500], ['_xx_x_', 2200], ['_x_xx_', 2200], ['xxx__', 300], ['__xxx', 300], ['xx_x_', 260], ['_x_xx', 260], ['x_xx_', 260], ['_xx_x', 260], ['xx__x', 200], ['x__xx', 200], ['x_x_x', 200],
  ['__xx__', 220], ['_xx__', 120], ['__xx_', 120], ['_x_x_', 100], ['_x__x_', 60], ['xx___', 20], ['___xx', 20], ['_x___', 6], ['___x_', 6]];
// Score of p playing at empty cell i: best pattern through i in each direction.
export function cellScore(g, i, p) {
  const { N, b } = g, r = Math.floor(i / N), c = i % N; let tot = 0, big = 0;
  for (const [dr, dc] of D4) { let s = '';
    for (let k = -5; k <= 5; k++) { const rr = r + dr * k, cc = c + dc * k; if (rr < 0 || rr >= N || cc < 0 || cc >= N) s += 'o'; else { const v = k === 0 ? p : b[rr * N + cc]; s += v === p ? 'x' : v === 0 ? '_' : 'o'; } }
    let best = 0; for (const [pt, v] of PAT) { let at = s.indexOf(pt); while (at >= 0) { if (at <= 5 && at + pt.length > 5 && v > best) best = v; at = s.indexOf(pt, at + 1); } }
    tot += best; if (best >= 2200) big++; }
  if (big >= 2) tot += 8000;   // two threats at once
  return tot;
}
function cands(g) { const { N, b } = g, out = []; if (!g.n) return [Math.floor(N / 2) * N + Math.floor(N / 2)];
  for (let i = 0; i < N * N; i++) { if (b[i]) continue; const r = Math.floor(i / N), c = i % N; let near = false;
    for (let dr = -2; dr <= 2 && !near; dr++) for (let dc = -2; dc <= 2; dc++) { const rr = r + dr, cc = c + dc; if (rr >= 0 && rr < N && cc >= 0 && cc < N && b[rr * N + cc]) { near = true; break; } } if (near) out.push(i); } return out; }
export function bestMove(g, p, level = 'medium') {
  const q = 3 - p, C = cands(g); if (!C.length) return -1;
  const dw = level === 'easy' ? .55 : level === 'hard' ? .85 : .95;
  const sc = C.map(i => ({ i, a: cellScore(g, i, p), d: cellScore(g, i, q) })).map(o => ({ ...o, v: o.a + o.d * dw + Math.random() * (level === 'easy' ? 400 : 3) }));
  sc.sort((x, y) => y.v - x.v);
  const win = sc.find(o => o.a >= 1e6); if (win) return win.i;
  if (level !== 'easy') { const blk = sc.filter(o => o.d >= 1e6).sort((x, y) => y.a - x.a)[0]; if (blk) return blk.i; }
  if (level === 'easy') { const top = sc.slice(0, 4); return (Math.random() < .55 ? top[0] : top[Math.floor(Math.random() * top.length)]).i; }
  if (level === 'medium' && sc.length > 1 && sc[1].v > sc[0].v * .8 && Math.random() < .15) return sc[1].i;   // medium slips now and then
  return sc[0].i;
}
export function mount(stage, ctx) {
  if (ctx.variant.friend) { let F = null, dead = false; import('./board1-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, 'fiverow', {  }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-fiverow: Play on 2 phones (board1-friend.js)
  const V = ctx.variant || {}, N = V.size || 15, LV = V.level || 'medium', AIFIRST = !!V.aiFirst, PASS = !!V.pass;   // two-20261108: pass and play
  const PD = ['Player 1', 'Player 2'], PN = PD.slice(); let NMC = null;
  const NMT = i => `<span data-pname="${i}" class="nm-tag" role="button" aria-label="Change player names"><span class="nm-t">${PN[i]}</span></span>`;
  const g = newGame(N); let alive = true, done = false, busy = false, pend = -1, SP = 1; const timers = new Set();
  const sleep = ms => new Promise(r => { const t = setTimeout(() => { timers.delete(t); r(); }, ms * SP); timers.add(t); });
  const U = 100, W = N * U, ME = 1, AI = 2;
  let grid = `<rect width="${W}" height="${W}" fill="#eef7f8"/>`;
  for (let k = 0; k < N; k++) { const p = k * U + 50; grid += `<path d="M50 ${p}H${W - 50}M${p} 50V${W - 50}" stroke="#7fb6bd" stroke-width="${k === 0 || k === N - 1 ? 5 : 3}"/>`; }
  const stars = N === 15 ? [3, 7, 11] : N === 11 ? [2, 5, 8] : [Math.floor(N / 2)];
  for (const r of stars) for (const c of stars) grid += `<circle cx="${c * U + 50}" cy="${r * U + 50}" r="9" fill="#5d8f95"/>`;
  grid += `<image href="/play-preview/img/logo.png" x="${W / 2 - 160}" y="${W - 44}" width="320" height="40" opacity=".22" preserveAspectRatio="xMidYMid meet"/>`;
  const big = () => stage.querySelector('#frS').getBoundingClientRect().width / N >= 44;
  stage.innerHTML = `<style>
  .fr-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .fr-bd{position:relative;width:min(100%,920px,max(280px,calc(100vh - 320px)));aspect-ratio:1;border-radius:16px;overflow:hidden;box-shadow:0 0 0 4px #014b54,var(--sh);touch-action:none}
  .fr-bd svg{display:block;width:100%;height:100%}
  .fr-bar{display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:nowrap;width:min(100%,920px);font:700 15px Manrope,system-ui,sans-serif;color:#0d1517}
  .fr-p{display:flex;align-items:center;gap:8px;padding:6px 12px;border-radius:14px;background:#fff;border:2px solid #d9eef0;min-height:52px;box-sizing:border-box}.fr-p.on{border-color:#017785;box-shadow:0 0 0 2px #017785}.fr-p svg{width:26px;height:26px}
  .fr-place{min-height:56px;padding:0 18px;border:0;border-radius:16px;background:#017785;color:#fff;font:800 17px Manrope,sans-serif;touch-action:none;display:none;white-space:nowrap}.fr-place.show{display:block}.fr-place:disabled{opacity:.35}
  @media (max-width:640px){.fr-p{padding:4px 8px;gap:6px;font-size:14px}}.fr-place.tdov{background:#014b54}
  .fr-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(1,75,84,.55);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}
  .fr-card{background:#fff;border-radius:22px;padding:22px 24px;text-align:center;max-width:86%;box-shadow:0 20px 50px rgba(0,0,0,.25);font-family:Manrope,system-ui,sans-serif}
  .fr-card h3{font-family:Gilda,Georgia,serif;font-weight:400;font-size:28px;margin:6px 0 4px;color:#0d1517}.fr-card p{margin:4px 0 14px;color:#33494c;font-weight:600}
  .fr-logo{display:block;width:150px;height:40px;margin:0 auto;background:url(/play-preview/img/logo.png) center/contain no-repeat}
  .fr-go{min-height:56px;min-width:180px;border:0;border-radius:16px;background:#017785;color:#fff;font:800 18px Manrope,sans-serif;cursor:pointer;touch-action:none}.fr-go.tdov{background:#014b54}
  </style>
  <div class="fr-wrap"><div class="fr-bd" id="frB"><svg viewBox="0 0 ${W} ${W}" id="frS">${grid}<g id="frG"></g><g id="frH"></g></svg>
   <div class="fr-ov" id="frOv"><div class="fr-card"><span class="fr-logo" role="img" aria-label="Relaxtay"></span><h3>Five in a Row</h3><p>${PASS ? 'Two players on one screen. Take turns, and the first to line up five in a row wins.<br>' + N + '×' + N + ' grid · 2 players · just for fun' : `Line up five teal stones in a row before Relaxtay does.<br>${N}×${N} grid · ${LV === 'easy' ? 'Easy' : LV === 'hard' ? 'Hard' : 'Medium'}${AIFIRST ? ' · Relaxtay starts' : ''}`}</p><button class="fr-go" id="frGo">Start</button></div></div></div>
   <div class="fr-bar"><div class="fr-p" id="frP1"><svg viewBox="-50 -50 100 100"><circle r="40" fill="#017785" stroke="#fff" stroke-width="8"/><circle r="12" fill="#fff"/></svg>${PASS ? NMT(0) : 'You'}</div><div class="fr-p" id="frP2"><svg viewBox="-50 -50 100 100"><circle r="40" fill="#0d1517" stroke="#5d6d70" stroke-width="4"/></svg>${PASS ? NMT(1) : 'Relaxtay'}</div><button class="fr-place" id="frPl" disabled>Place here</button></div></div>`;
  const $ = s => stage.querySelector(s), SV = $('#frS'), GG = $('#frG'), HL = $('#frH');
  const xy = i => [(i % N) * U + 50, Math.floor(i / N) * U + 50];
  const stone = (i, p, extra = '') => { const [x, y] = xy(i); return p === ME ? `<g transform="translate(${x} ${y})" ${extra}><circle r="42" fill="#017785" stroke="#fff" stroke-width="7"/><circle r="13" fill="#fff"/></g>` : `<g transform="translate(${x} ${y})" ${extra}><circle r="42" fill="#0d1517" stroke="#3a4648" stroke-width="3"/><circle cx="-12" cy="-13" r="9" fill="#fff" opacity=".18"/></g>`; };
  function draw() { let s = ''; for (let i = 0; i < N * N; i++) if (g.b[i]) s += stone(i, g.b[i]); GG.innerHTML = s;
    let h = ''; if (g.last >= 0) { const [x, y] = xy(g.last); h += `<circle cx="${x}" cy="${y}" r="52" fill="none" stroke="${g.b[g.last] === ME ? '#017785' : '#0d1517'}" stroke-width="5" opacity=".55"/>`; }
    if (pend >= 0) h += stone(pend, PASS ? g.turn : ME, 'opacity=".45"') + `<circle cx="${xy(pend)[0]}" cy="${xy(pend)[1]}" r="50" fill="none" stroke="${PASS && g.turn === AI ? '#0d1517' : '#017785'}" stroke-width="6" stroke-dasharray="10 8"/>`;
    if (g.win) { const a = xy(g.win[0]), pts = g.win.map(xy).sort((p, q) => p[0] - q[0] || p[1] - q[1]); const f = pts[0], l = pts[pts.length - 1]; h += `<path d="M${f[0]} ${f[1]}L${l[0]} ${l[1]}" stroke="${g.b[g.win[0]] === ME ? '#fff' : '#8a9a9c'}" stroke-width="16" stroke-linecap="round" opacity=".9"/>`; }
    HL.innerHTML = h; $('#frP1').classList.toggle('on', g.turn === ME && !done); $('#frP2').classList.toggle('on', g.turn === AI && !done); const pl = $('#frPl'); pl.classList.toggle('show', !big()); pl.disabled = pend < 0; }
  async function place(i, p) { g.b[i] = p; g.n++; g.last = i; pend = -1; const w = line5(g, i); if (w) g.win = w; draw();
    if (w) { done = true; await sleep(600); if (PASS) { ctx.status(PN[p - 1] + ' made five in a row!'); ctx.win({ title: PN[p - 1] + ' wins!', text: `${PN[p - 1]} lined up five in ${Math.ceil(g.n / 2)} moves. 2 players · just for fun.` }); return true; } if (p === ME) { ctx.status('Five in a row!'); ctx.win({ text: `You lined up five in ${Math.ceil(g.n / 2)} moves.`, score: Math.ceil(g.n / 2) }); } else { ctx.status('Relaxtay made five in a row.'); ctx.lose({ title: 'Relaxtay wins', text: 'Relaxtay lined up five first. Tap New game to try again.' }); } return true; }
    if (g.n >= N * N) { done = true; ctx.lose({ title: 'Draw', text: 'The grid is full and nobody made five.' }); return true; }
    g.turn = 3 - p; return false; }
  const yourTurn = () => PASS ? `${PN[g.turn - 1]}’s turn: tap a point${big() ? '' : ', then tap it again'}` : (big() ? 'Your turn: tap a point' : 'Your turn: tap a point, then tap it again (or Place here)');
  async function aiTurn() { busy = true; draw(); ctx.status('Relaxtay is thinking…'); await sleep(360); if (!alive) return; const i = bestMove(g, AI, LV); if (await place(i, AI)) return; busy = false; ctx.status(yourTurn()); draw(); }
  async function human(i) { if (busy || done || (!PASS && g.turn !== ME) || i < 0 || g.b[i]) return; if (!big() && pend !== i) { pend = i; draw(); ctx.status('Tap again or tap Place here to put your stone there'); return; }
    busy = true; if (PASS) { if (await place(i, g.turn)) return; busy = false; ctx.status(yourTurn()); draw(); return; } if (await place(i, ME)) return; await aiTurn(); }
  const near = (cx, cy) => { const r = SV.getBoundingClientRect(), x = (cx - r.left) / r.width * W, y = (cy - r.top) / r.height * W, c = Math.round((x - 50) / U), rr = Math.round((y - 50) / U); return c >= 0 && c < N && rr >= 0 && rr < N ? rr * N + c : -1; };
  let GU = 0; const ghost = e => { if (performance.now() < GU && !stage.contains(e.target)) { e.preventDefault(); e.stopPropagation(); } }; document.addEventListener('click', ghost, true);
  let press = null;
  const onDown = e => { if (e.button > 0 || press) return; const b = e.target.closest && e.target.closest('button'); if (b && b.disabled) return; const bd = !b && e.target.closest && e.target.closest('#frB'); if (!b && !bd) return; e.preventDefault(); press = { id: e.pointerId, b, x: e.clientX, y: e.clientY }; b && b.classList.add('tdov'); };
  const onUp = e => { if (!press || e.pointerId !== press.id) return; const p = press; press = null; GU = performance.now() + 600; p.b && p.b.classList.remove('tdov'); if (e.type === 'pointercancel' || Math.hypot(e.clientX - p.x, e.clientY - p.y) > 30) return;
    if (p.b && p.b.id === 'frGo') { $('#frOv').remove(); start(); return; } if (p.b && p.b.id === 'frPl') { if (pend >= 0) { const i = pend; pend = i; human(i); } return; } if (!p.b) human(near(p.x, p.y)); };
  stage.addEventListener('pointerdown', onDown); window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onUp);
  function start() { if (AIFIRST && !PASS) { g.turn = AI; aiTurn(); } else { g.turn = ME; ctx.status(yourTurn()); draw(); } }
  if (PASS) import('../names.js' + new URL(import.meta.url).search).then(m => { if (!alive) return; NMC = m.players(stage, { game: 'fiverow', variant: V.id, seats: [{ name: PD[0], color: '#017785', label: 'Teal stones' }, { name: PD[1], color: '#0d1517', label: 'Black stones' }], onNames: n => { PN[0] = n[0]; PN[1] = n[1]; m.paint(stage, PN); if (!stage.querySelector('#frOv')) ctx.status(done ? '' : yourTurn()); } }); });
  draw(); ctx.status('Tap Start to play');
  stage._fr = { g, get done() { return done; }, get myTurn() { return (PASS || g.turn === ME) && !busy && !done; }, get turn() { return g.turn; }, pass: PASS, names: PN, get pend() { return pend; }, get big() { return big(); }, speed(x) { SP = x; }, best: lv => bestMove(g, ME, lv || 'hard'),
    screen(i) { const r = SV.getBoundingClientRect(), [x, y] = xy(i); return [r.left + x / W * r.width, r.top + y / W * r.height]; } };
  return { destroy() { alive = false; if (NMC) NMC.destroy(); document.removeEventListener('click', ghost, true); timers.forEach(clearTimeout); timers.clear(); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onUp); } };
}

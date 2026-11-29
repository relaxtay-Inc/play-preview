// Word Weave on 2 devices (twodev2-board3-20261109, Tab for Ushey): one phone or iPad hosts, the other joins with the code.
// The server (rooms-wordweave.mjs) holds the bag and both racks, checks every word against the same list and scores it; each phone
// only ever gets its own 7 tiles. This file is the normal Word Weave board and rack (same look, zoom and drag as wordweave.js)
// talking to the server instead of Relaxtay. Loaded by wordweave.js for the variant { friend: true }; E = wordweave.js helpers.
const KIT = import('./b3kit.js' + new URL(import.meta.url).search);
export function mountFriend(stage, ctx, E) {
  let inner = null, dead = false;
  KIT.then(K => { if (dead) return; inner = K.shell(stage, ctx, { game: 'wordweave', gameName: 'Word Weave', sizes: [2], make: (el, c, cl) => game(el, c, cl, E, K) }); });
  return { destroy() { dead = true; inner && inner.destroy(); } };
}
const N = 15, CENTER = 112, RACK = 7, BINGO = 40, LABEL = { TW: '3W', DW: '2W', TL: '3L', DL: '2L', ST: '★' };
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sameTiles = (a, b) => a.length === b.length && a.slice().sort().join('') === b.slice().sort().join('');
function game(stage, ctx, client, E, K) {
  const { BONUS, evaluate, loadWords, tapUp, VAL } = E, Q = K.eventQueue(), esc = K.esc;
  let room = null, v = null, B = Array(N * N).fill(''), rack = [], pend = [], sel = -1, swapMode = false, swapSel = new Set(), done = false, busy = false, last = [], W = null, gid = null, ended = false;
  const hidden = false;
  stage.innerHTML = `<style>
  .ww{display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start;justify-content:center}.ww-board button *,.ww-tile *{pointer-events:none}
  .ww-bw{position:relative;width:min(100%,calc(100vh - 250px));min-width:300px;flex:none}@media (orientation:portrait){.ww-bw{width:min(100%,900px,max(300px,calc(100vh - 470px)))}.ww-side{max-width:min(100%,900px,max(300px,calc(100vh - 470px)))!important;flex-basis:100%}}.ww-vp{width:100%;border-radius:14px;-webkit-overflow-scrolling:touch}.ww-vp.zoom{aspect-ratio:1;overflow:auto;overscroll-behavior:contain;box-shadow:var(--sh);background:var(--brand-dd)}.ww-board{container-type:inline-size;width:100%;aspect-ratio:1;display:grid;grid-template-columns:repeat(15,1fr);gap:2px;padding:4px;background:var(--brand-dd);border-radius:14px;box-shadow:var(--sh);box-sizing:border-box;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.ww-vp.zoom .ww-board{width:600px;max-width:none;box-shadow:none}.ww-vp.zoom .ww-board,.ww-vp.zoom .ww-board button{touch-action:pan-x pan-y}.ww-zbar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:6px;font-size:12.5px;font-weight:700;color:var(--muted)}.ww-zbar[hidden]{display:none}.ww-zm{min-width:44px;height:40px;border-radius:20px;border:1.5px solid var(--line);background:#fff;color:var(--brand-dd);font:800 13px Manrope,sans-serif;padding:0 14px;-webkit-tap-highlight-color:transparent}.ww-board button.tdov{box-shadow:inset 0 0 0 3px #017785!important;background:#d9eef0}.ww-ghost{position:fixed;left:0;top:0;pointer-events:none;z-index:90;will-change:transform;filter:drop-shadow(0 8px 10px rgba(0,0,0,.35))}
  .ww-board button{border:0;padding:0;min-width:0;min-height:0;border-radius:3px;touch-action:none;-webkit-tap-highlight-color:transparent;background:#f4f9fa;color:var(--brand-d);font-size:2.6cqw;font-weight:800;position:relative;display:grid;place-items:center;line-height:1}
  .ww-board .TW{background:var(--brand);color:#fff}.ww-board .DW{background:var(--t200);color:var(--brand-dd)}.ww-board .TL{background:#0d1517;color:#fff}.ww-board .DL{background:#e4e8e9;color:#0d1517}.ww-board .ST{background:var(--t200);color:var(--brand-dd);font-size:4cqw}
  .ww-t{background:#fff!important;color:var(--ink)!important;box-shadow:inset 0 -2px 0 rgba(1,75,84,.18),0 1px 1px rgba(0,0,0,.15);font-size:4.1cqw!important;text-transform:uppercase}
  .ww-t sub,.ww-tile sub{position:absolute;right:9%;bottom:6%;font-size:.42em;font-weight:800;color:var(--muted)}
  .ww-t.pend{background:#e3f6f3!important;box-shadow:inset 0 0 0 2px var(--brand)!important}.ww-t.last{background:#eef7f8!important}
  .ww-side{flex:1;min-width:280px;max-width:470px;display:flex;flex-direction:column;gap:12px}
  .ww-scores{display:flex;gap:10px}.ww-sc{flex:1;border:1.5px solid var(--line);border-radius:16px;padding:9px 12px}.ww-sc.on{border-color:var(--brand);box-shadow:0 0 0 2px var(--t200)}
  .ww-sc small{display:block;color:var(--muted);font-weight:700;font-size:12.5px}.ww-sc b{font-size:24px;color:var(--brand-dd)}
  .ww-rack{display:flex;gap:6px;justify-content:center;background:var(--t50);border-radius:16px;padding:10px;min-height:68px;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.ww-tile{-webkit-tap-highlight-color:transparent;touch-action:none}.ww-tile.tdsrc{opacity:.35}
  .ww-tile{width:min(13vw,52px);aspect-ratio:1;border-radius:9px;border:0;background:#fff;color:var(--ink);font-size:min(7vw,27px);font-weight:800;text-transform:uppercase;position:relative;box-shadow:0 2px 0 var(--t200),0 2px 6px rgba(1,75,84,.15);padding:0}
  .ww-tile.sel{background:var(--brand);color:#fff;transform:translateY(-4px)}.ww-tile.sel sub{color:#d9eef0}.ww-tile.sw{outline:3px solid #0d1517}
  .ww-tile.gone{background:transparent;box-shadow:inset 0 0 0 2px var(--t200);color:transparent}.ww-tile.gone sub{display:none}.ww-rack.cover .ww-tile{visibility:hidden}
  .ww-acts{display:grid;grid-template-columns:repeat(5,1fr);gap:7px}.ww-acts .btn{padding-left:4px;padding-right:4px;min-width:0}
  .ww-info{color:var(--muted);font-weight:700;font-size:13.5px;margin:0}.ww-log{font-size:14px;color:var(--ink2);font-weight:600;margin:0;min-height:20px}
  .ww-leg{display:flex;gap:6px 14px;flex-wrap:wrap;font-size:12px;font-weight:700;color:var(--muted)}.ww-leg i{display:inline-block;width:12px;height:12px;border-radius:3px;vertical-align:-2px;margin-right:4px}
  .ww-hand{position:absolute;inset:0;background:rgba(255,255,255,.93);display:grid;place-items:center;z-index:5;border-radius:16px;text-align:center}.ww-hand h3{font-size:26px;color:var(--brand-dd);margin-bottom:12px}
  @media (max-width:700px){.ww{gap:12px}.ww-side{max-width:none;gap:10px}.ww-sc{padding:6px 12px;display:flex;align-items:baseline;justify-content:space-between}.ww-sc b{font-size:21px}}
  .wwx-logo{display:block;width:132px;height:34px;background:url(/play-preview/img/logo.png) left center/contain no-repeat;margin:2px 0 10px;flex:none}
  
  .ww-sc .tl{font-weight:700;color:var(--muted);font-size:12px;margin-left:6px}
  </style><div id="wwE"></div><div class="ww"><div class="ww-bw"><div class="ww-vp" id="wwV"><div class="ww-board" id="wwB" aria-label="Word Weave board"></div></div><div class="ww-zbar" id="wwZB" hidden><span>Swipe the board to move around</span><button class="ww-zm" id="wwZ">Zoom in</button></div></div><div class="ww-side">
<span class="wwx-logo" role="img" aria-label="Relaxtay"></span>  <div class="ww-scores" id="wwS"></div><div class="ww-rack" id="wwR" aria-label="Your tiles"></div>
  <div class="ww-acts"><button class="btn sm line" id="wwSh">Shuffle</button><button class="btn sm line" id="wwRc">Recall</button><button class="btn sm line" id="wwSw">Swap</button><button class="btn sm line" id="wwPa">Pass</button><button class="btn sm" id="wwPl">Play</button></div>
  <p class="ww-log" id="wwL"></p><p class="ww-info" id="wwI"></p>
  <div class="ww-leg"><span><i style="background:var(--brand)"></i>3W&nbsp;Triple word</span><span><i style="background:var(--t200)"></i>2W&nbsp;Double word</span><span><i style="background:#0d1517"></i>3L&nbsp;Triple letter</span><span><i style="background:#e4e8e9"></i>2L&nbsp;Double letter</span><span>★ start · all 7 tiles +40</span></div></div></div>` + K.footHTML('wwf');
  const $ = s => stage.querySelector(s), BE = $('#wwB'), RE = $('#wwR');
  for (let i = 0; i < N * N; i++) { const b = document.createElement('button'); b.dataset.i = i; b.setAttribute('aria-label', `Row ${Math.floor(i / N) + 1} column ${i % N + 1}`); BE.appendChild(b); }
  const myTurn = () => !!(room && room.status === 'playing' && v && v.turn === v.me);
  const me = () => ({ rack, cpu: !myTurn() || busy });
  const pendAt = i => pend.find(t => t.i === i), rackUsed = ri => pend.some(t => t.ri === ri);
  const tileHTML = l => `${l}<sub>${VAL[l]}</sub>`;
  const nmr = () => K.namer(room, v);
  const logLine = e => { const n = nmr(), who = n.nm(e.p); if (e.t === 'play') return `${who} played ${e.words.map(w => w.toUpperCase()).join(', ')} for ${e.pts}${e.bingo ? ' (all 7 tiles, +' + BINGO + ')' : ''}`; if (e.t === 'swap') return `${who} swapped ${e.n} tile${e.n > 1 ? 's' : ''}`; return `${who} passed`; };
  function draw() {
    if (!v) return; const n = nmr(), over = room.status === 'over';
    [...BE.children].forEach((b, i) => { const pt = pendAt(i), l = B[i] || (pt && pt.l); const k = BONUS[i];
      b.className = l ? 'ww-t' + (pt ? ' pend' : '') + (last.includes(i) ? ' last' : '') : k; b.innerHTML = l ? tileHTML(l) : (LABEL[k] || ''); });
    RE.innerHTML = rack.map((l, ri) => `<button class="ww-tile${ri === sel ? ' sel' : ''}${rackUsed(ri) ? ' gone' : ''}${swapSel.has(ri) ? ' sw' : ''}" data-ri="${ri}" data-l="${l}" aria-label="Tile ${l.toUpperCase()}">${tileHTML(l)}</button>`).join('');
    const opp = 1 - v.me;
    $('#wwS').innerHTML = [v.me, opp].map(k => `<div class="ww-sc ${k === v.turn && !over ? 'on' : ''}"><small>${esc(n.nm(k))}${n.off(k) ? '<span class="fk-off" title="not connected"></span>' : ''}</small><b>${v.score[k]}</b></div>`).join('');
    const ev = W && pend.length ? evaluate(B, pend, W.all) : null, can = myTurn() && !busy && W;
    $('#wwPl').textContent = swapMode ? 'Play' : ev && ev.ok ? `Play ${ev.score}` : 'Play'; $('#wwPl').disabled = !can || swapMode || !pend.length;
    $('#wwSw').textContent = swapMode ? (swapSel.size ? `Swap ${swapSel.size}` : 'Cancel') : 'Swap'; $('#wwSw').disabled = !can || v.bag < RACK;
    $('#wwPa').disabled = !can; $('#wwSh').disabled = over; $('#wwRc').disabled = over;
    $('#wwI').textContent = `${v.bag} tiles in the bag · ${esc(n.plain(opp))} has ${v.oppTiles}${!W ? ' · loading the word list…' : ''}`;
    $('#wwL').textContent = (v.log || []).slice(-2).map(logLine).join('  ·  ');
    K.footText($('#wwfC'), room);
  }
  function say() { if (!v || room.status === 'over') return; const n = nmr();
    if (!myTurn()) ctx.status(`${n.plain(1 - v.me)}’s turn${n.off(1 - v.me) ? ' (reconnecting…)' : ''}. You can shuffle your tiles while you wait.`);
    else if (swapMode) ctx.status('Tap the tiles to swap, then tap Swap.');
    else if (!W) ctx.status('Loading the word list…');
    else ctx.status(`Your turn: ${B.every(x => !x) ? 'make the first word across the ★.' : 'tap a tile, then a square.'}`); }
  function boardTap(b) { if (!b || done || busy || me().cpu || hidden || swapMode) return; const i = +b.dataset.i;
    const pt = pendAt(i); if (pt) { pend = pend.filter(t => t !== pt); draw(); return; }
    if (B[i]) return; if (sel < 0) { const free = me().rack.findIndex((_, ri) => !rackUsed(ri)); if (free < 0) return; ctx.status('Pick a tile first, then the square.'); return; }
    pend.push({ i, l: me().rack[sel], ri: sel }); sel = -1; draw(); const ev = W && evaluate(B, pend, W.all); ctx.status(ev && ev.ok ? `${ev.words.map(w => w.word.toUpperCase()).join(', ')} · ${ev.score} points. Tap Play.` : 'Keep going, or tap a placed tile to take it back.'); }
  BE.addEventListener('click', e => boardTap(e.target.closest('button[data-i]')));
  tapUp(BE, 'button[data-i]', (e, b) => boardTap(b));
  RE.addEventListener('click', e => { if (e.detail !== 0) return; const b = e.target.closest('button'); if (!b || done || busy || me().cpu || hidden) return; const ri = +b.dataset.ri;
    if (swapMode) { swapSel.has(ri) ? swapSel.delete(ri) : swapSel.add(ri); draw(); return; }
    if (rackUsed(ri)) return; sel = sel === ri ? -1 : ri; draw(); });
  const VP = $('#wwV'), ZB = $('#wwZ'), ZBAR = $('#wwZB'); let zoom = false, dg = null;
  function setZoom(z, focus) {
    zoom = z; VP.classList.toggle('zoom', z); BE.style.touchAction = z ? 'pan-x pan-y' : 'none'; ZB.textContent = z ? 'Whole board' : 'Zoom in'; ZBAR.firstChild.textContent = z ? 'Swipe the board to move around' : 'Tap Zoom in for bigger squares';
    if (z) { const f = focus != null ? focus : last.length ? last[0] : CENTER, cb = BE.children[f]; if (cb) { VP.scrollLeft = cb.offsetLeft - VP.clientWidth / 2 + cb.offsetWidth / 2; VP.scrollTop = cb.offsetTop - VP.clientHeight / 2 + cb.offsetHeight / 2; } }
  }
  const fitCell = () => (VP.clientWidth || stage.clientWidth) / N;
  if (fitCell() < 34) { ZBAR.hidden = false; setZoom(true); }
  ZB.addEventListener('click', () => setZoom(!zoom));
  const cellAt = (x, y) => { const t = document.elementFromPoint(x, y), c = t && t.closest && t.closest('button[data-i]'); return c && BE.contains(c) ? c : null; };
  const dgMove = e => { if (!dg || e.pointerId !== dg.id) return; e.preventDefault(); const dx = e.clientX - dg.x, dy = e.clientY - dg.y;
    if (!dg.moved && dx * dx + dy * dy > 100) { dg.moved = true; const src = RE.querySelector(`[data-ri="${dg.ri}"]`), r = src ? src.getBoundingClientRect() : { width: 44, height: 44 };
      dg.g = document.createElement('div'); dg.g.className = 'ww-ghost'; dg.g.innerHTML = `<div class="ww-tile sel" style="width:${r.width}px;height:${r.height}px;display:grid;place-items:center;transform:none">${tileHTML(dg.l)}</div>`; stage.appendChild(dg.g); src && src.classList.add('tdsrc'); }
    if (!dg.g) return; const w = dg.g.offsetWidth, h = dg.g.offsetHeight; dg.g.style.transform = `translate(${e.clientX - w / 2}px,${e.clientY - h * (e.pointerType === 'mouse' ? .5 : 1.3)}px) scale(1.1)`;
    const c = cellAt(e.clientX, e.clientY), ok = c && !B[+c.dataset.i] && !pendAt(+c.dataset.i) ? c : null; if (ok !== dg.ov) { dg.ov && dg.ov.classList.remove('tdov'); dg.ov = ok; ok && ok.classList.add('tdov'); }
    // Zoomed: holding the tile at the edge of the board for a moment pans it (a quick drop near the edge lands where you let go).
    if (zoom) { const v = VP.getBoundingClientRect(), m = 30, x = e.clientX, y = e.clientY, inside = x > v.left - 20 && x < v.right + 20 && y > v.top - 20 && y < v.bottom + 20;
      const sx = inside ? (x < v.left + m ? -1 : x > v.right - m ? 1 : 0) : 0, sy = inside ? (y < v.top + m ? -1 : y > v.bottom - m ? 1 : 0) : 0; dg.lx = x; dg.ly = y;
      if (!sx && !sy) { dg.edge = 0; } else if (!dg.edge) { dg.edge = Date.now(); }
      dg.sx = sx; dg.sy = sy; if (dg.edge && !dg.edgeT) { const d0 = dg; d0.edgeT = setInterval(() => { if (dg !== d0 || !d0.edge) { clearInterval(d0.edgeT); d0.edgeT = 0; return; } if (Date.now() - d0.edge < 350) return;
        VP.scrollLeft += d0.sx * 12; VP.scrollTop += d0.sy * 12; const c2 = cellAt(d0.lx, d0.ly), ok2 = c2 && !B[+c2.dataset.i] && !pendAt(+c2.dataset.i) ? c2 : null; if (ok2 !== d0.ov) { d0.ov && d0.ov.classList.remove('tdov'); d0.ov = ok2; ok2 && ok2.classList.add('tdov'); } }, 30); } } };
  const dgUp = e => { if (!dg || e.pointerId !== dg.id) return; const d = dg; dg = null; if (d.edgeT) { clearInterval(d.edgeT); d.edgeT = 0; } window.removeEventListener('pointermove', dgMove); window.removeEventListener('pointerup', dgUp); window.removeEventListener('pointercancel', dgUp);
    d.g && d.g.remove(); d.ov && d.ov.classList.remove('tdov'); RE.querySelectorAll('.tdsrc').forEach(x => x.classList.remove('tdsrc')); if (e.type === 'pointercancel' || d.swap) return;
    if (d.moved) { const c = cellAt(e.clientX, e.clientY); if (c && sel === d.ri) boardTap(c); return; }   // dropped off the board: the tile stays picked up
    if (d.was && sel === d.ri) { sel = -1; draw(); say(); } };
  RE.addEventListener('pointerdown', e => { if (e.button > 0 || dg || e.isPrimary === false) return; const b = e.target.closest && e.target.closest('button[data-ri]'); if (!b || !RE.contains(b)) return;
    e.preventDefault(); if (done || busy || me().cpu || hidden) return; const ri = +b.dataset.ri;
    dg = { id: e.pointerId, ri, l: me().rack[ri], x: e.clientX, y: e.clientY, was: sel === ri, moved: false, g: null, ov: null, swap: swapMode };
    window.addEventListener('pointermove', dgMove, { passive: false }); window.addEventListener('pointerup', dgUp); window.addEventListener('pointercancel', dgUp);
    if (swapMode) { dg.moved = true; dg.x = -1e9; swapSel.has(ri) ? swapSel.delete(ri) : swapSel.add(ri); draw(); return; }
    if (rackUsed(ri)) { dg = null; window.removeEventListener('pointermove', dgMove); window.removeEventListener('pointerup', dgUp); window.removeEventListener('pointercancel', dgUp); return; }
    if (!dg.was) { sel = ri; draw(); ctx.status(zoom ? 'Tap a square, or drag the tile there. Swipe the board to scroll.' : 'Tap a square, or drag the tile there.'); } });
  RE.addEventListener('contextmenu', e => e.preventDefault());
  async function send(a) { if (busy) return null; busy = true; draw(); const r = await client.act(a); busy = false; if (!r.ok) { if (r.msg) ctx.status(r.msg); draw(); } return r; }
  $('#wwSh').addEventListener('click', () => { if (done) return; pend = []; sel = -1; shuffle(rack); draw(); say(); });
  $('#wwRc').addEventListener('click', () => { pend = []; sel = -1; swapMode = false; swapSel.clear(); draw(); say(); });
  $('#wwSw').addEventListener('click', async () => { if (busy || done || !myTurn()) return;
    if (!swapMode) { pend = []; sel = -1; swapMode = true; draw(); say(); return; }
    if (!swapSel.size) { swapMode = false; draw(); say(); return; }
    const letters = [...swapSel].map(ri => rack[ri]); const r = await send({ type: 'swap', letters }); if (r && r.ok) { swapMode = false; swapSel.clear(); } draw(); say(); });
  $('#wwPa').addEventListener('click', async () => { if (busy || done || !myTurn()) return; pend = []; sel = -1; await send({ type: 'pass' }); });
  { const A = stage.querySelector('.ww-acts'); tapUp(A, 'button', (e, b) => b.click()); A.style.touchAction = 'manipulation'; }
  $('#wwPl').addEventListener('click', async () => { if (busy || done || !W || !pend.length || !myTurn()) return; const ev = evaluate(B, pend, W.all); if (!ev.ok) { ctx.status(ev.err); return; }
    const r = await send({ type: 'play', tiles: pend.map(t => ({ i: t.i, l: t.l })) }); if (r && r.ok) { pend = []; sel = -1; } });
  K.leaveButton($('#wwfL'), client);
  loadWords().then(w => { W = w; draw(); say(); }).catch(() => ctx.status('The word list didn’t load. Check the connection.'));
  const __F2 = E.fit(stage, () => stage.querySelector('.ww-bw'), { max: 900, side: () => stage.querySelector('.ww-side'), skip: null, css: `.ww.fit2t{gap:10px} .ww.fit2t .ww-side{display:flex;flex-direction:column;gap:8px;min-width:0;max-width:none;flex:1 1 100%} .ww.fit2t .ww-side>*{margin-top:0;margin-bottom:0} .ww.fit2t .wwx-logo{display:none} .ww.fit2t .ww-sc{padding:5px 10px} .ww.fit2t .ww-sc b{font-size:20px} .ww.fit2t .ww-rack{padding:6px;min-height:0} .ww.fit2t .ww-leg{font-size:11px;gap:3px 10px} .ww.fit2t .ww-log:empty{display:none} .ww.fit2t .ww-leg{display:none} .ww.fit2t .ww-side{gap:7px}` });
  async function show(e) {
    const n = nmr();
    if (e.k === 'play' && e.p !== v.me) { ctx.status(`${n.plain(e.p)} played ${e.words.map(w => w.toUpperCase()).join(', ')} for ${e.pts}${e.bingo ? ' (all 7 tiles!)' : ''}.`); await K.wait(1400); }
    else if (e.k === 'swap' && e.p !== v.me) { ctx.status(`${n.plain(e.p)} swapped ${e.n} tile${e.n > 1 ? 's' : ''}.`); await K.wait(1200); }
    else if (e.k === 'pass' && e.p !== v.me) { ctx.status(`${n.plain(e.p)} passed.`); await K.wait(1200); }
  }
  function endPanel() {
    const res = room.result || {}, n = nmr(), S = v.score, my = S[v.me], their = S[1 - v.me], fn = n.plain(1 - v.me);
    const why = res.why === 'passes' ? 'both players passed twice' : res.why === 'out' ? 'the tiles ran out' : '';
    if (res.why === 'left') K.endCard($('#wwE'), room, client, 'Game over', `${K.leaverName(room)} left the game.`);
    else if (my === their) K.endCard($('#wwE'), room, client, 'Draw', `${my}–${their}. Game over: ${why}.`);
    else K.endCard($('#wwE'), room, client, my > their ? 'You win!' : `${fn} wins!`, `${my > their ? 'You won' : fn + ' won'} ${Math.max(my, their)}–${Math.min(my, their)} (${why}).`);
    ctx.status(res.why === 'left' ? 'Game over. Just for fun, no points.' : `${my > their ? 'You win' : my === their ? 'Draw' : fn + ' wins'}, ${my}–${their}. Just for fun, no points.`);
    $('#wwfL').style.display = 'none'; window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function apply() {   // take the server's board, scores and my rack (keeping my own tile order when the tiles are the same)
    B = v.B.slice(); last = (v.last || []).slice();
    if (!sameTiles(rack, v.rack)) { rack = v.rack.slice(); pend = []; sel = -1; swapSel.clear(); }
    pend = pend.filter(t => !B[t.i]); if (!myTurn()) { swapMode = false; swapSel.clear(); }
    done = room.status === 'over';
  }
  function settle() { if (!v) return; apply(); draw(); if (room.status === 'over') { if (!ended) { ended = true; endPanel(); } return; } ended = false; $('#wwE').innerHTML = ''; $('#wwfL').style.display = ''; say(); }
  function update(r) {
    room = r; if (!r.view) return; const fresh = v && r.view.gid !== gid; v = r.view; gid = v.gid; if (fresh) { rack = []; pend = []; ended = false; }
    const st = Q.feed(v, v.gid); if (st === 'fresh' || (Q.idle() && st === 'same')) { settle(); return; }
    apply(); draw(); Q.run(show, settle);
  }
  return { update, destroy() { done = true; Q.stop(); if (typeof __F2 !== 'undefined' && __F2) __F2.off(); }, room: () => room, view: () => v, idle: () => Q.idle() && !busy };
}

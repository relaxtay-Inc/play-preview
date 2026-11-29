// Dominoes (draw game, double-six) vs 1 or 3 computers. Match to 100 points, or a single round.
// The line of play grows from the first tile in both directions and snakes across the table: right arm turns down, left arm turns up.
export function deck() { const d = []; for (let a = 0; a <= 6; a++) for (let b = a; b <= 6; b++) d.push([a, b]); return d; }
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const pipsOf = h => h.reduce((s, t) => s + t[0] + t[1], 0);
export const ends = ch => ch.root ? [ch.L.length ? ch.L[ch.L.length - 1].b : ch.root[0], ch.R.length ? ch.R[ch.R.length - 1].b : ch.root[1]] : null;
// Where tile t can go: [] / ['L'] / ['R'] / ['L','R'] (one side only when both ends match the same way)
export function fits(ch, t) { const e = ends(ch); if (!e) return ['R']; const o = []; if (t[0] === e[0] || t[1] === e[0]) o.push('L'); if ((t[0] === e[1] || t[1] === e[1]) && !(e[0] === e[1] && o.length)) o.push('R'); return o; }
export function place(ch, t, side) {
  if (!ch.root) return { root: t.slice(), L: [], R: [] }; const e = ends(ch), v = side === 'L' ? e[0] : e[1], item = t[0] === v ? { a: t[0], b: t[1] } : { a: t[1], b: t[0] };
  return side === 'L' ? { root: ch.root, L: [...ch.L, item], R: ch.R } : { root: ch.root, L: ch.L, R: [...ch.R, item] };
}
// Pick a play for a hand: [tileIndex, side] or null. Plays heavy tiles and doubles first and keeps a spread of numbers in hand.
export function choose(hand, ch, smart = true) {
  let best = null, bv = -1e9;
  hand.forEach((t, i) => { for (const s of fits(ch, t)) { let v = t[0] + t[1] + (t[0] === t[1] ? 6 : 0);
    if (smart) { const rest = hand.filter((_, j) => j !== i), ne = ends(place(ch, t, s)); v += rest.filter(r => ne.includes(r[0]) || ne.includes(r[1])).length * 3; const kinds = new Set(rest.flat()); v += kinds.size; }
    if (v > bv) { bv = v; best = [i, s]; } } });
  return best;
}
const PIPS = { 0: [], 1: [[50, 50]], 2: [[27, 27], [73, 73]], 3: [[25, 25], [50, 50], [75, 75]], 4: [[27, 27], [73, 27], [27, 73], [73, 73]], 5: [[25, 25], [75, 25], [50, 50], [25, 75], [75, 75]], 6: [[28, 22], [72, 22], [28, 50], [72, 50], [28, 78], [72, 78]] };
const half = (n, ox, oy) => PIPS[n].map(([x, y]) => `<circle cx="${ox + x}" cy="${oy + y}" r="10"/>`).join('');
const tileH = (l, r) => `<svg viewBox="0 0 200 100"><rect x="3" y="3" width="194" height="94" rx="14" class="dm-f"/><line x1="100" y1="16" x2="100" y2="84" class="dm-l"/><g class="dm-p">${half(l, 0, 0)}${half(r, 100, 0)}</g></svg>`;
const tileV = (t, b) => `<svg viewBox="0 0 100 200"><rect x="3" y="3" width="94" height="194" rx="14" class="dm-f"/><line x1="16" y1="100" x2="84" y2="100" class="dm-l"/><g class="dm-p">${half(t, 0, 0)}${half(b, 0, 100)}</g></svg>`;
let NAMES = ['You', 'Relaxtay 1', 'Relaxtay 2', 'Relaxtay 3'];
// Touch input (shared Relaxtay Play pattern): press shows where you are, lifting the finger plays the cell under it (a small slip still counts),
// and the board never scrolls, zooms or drops a tap. Mouse and keyboard clicks keep working through the normal click handler.
function tapUp(el, sel, fn) {
  let st = null; el.style.touchAction = 'none'; el.style.webkitTouchCallout = 'none';
  const at = (x, y) => { const t = document.elementFromPoint(x, y), c = t && t.closest && t.closest(sel); return c && el.contains(c) && !c.disabled ? c : null; };
  const hi = c => { if (c !== st.ov) { st.ov && st.ov.classList.remove('tdov'); st.ov = c; c && c.classList.add('tdov'); } };
  const mv = e => { if (st && e.pointerId === st.id) { e.preventDefault(); hi(at(e.clientX, e.clientY) || (Math.hypot(e.clientX - st.x, e.clientY - st.y) < 24 ? st.c : null)); } };
  const up = e => { if (!st || e.pointerId !== st.id) return; const s = st; st = null; window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
    s.ov && s.ov.classList.remove('tdov'); if (e.type === 'pointercancel') return;
    const c = at(e.clientX, e.clientY) || (Math.hypot(e.clientX - s.x, e.clientY - s.y) < 24 ? s.c : null);
    if (c && c.isConnected) fn({ target: c, currentTarget: el, preventDefault() { }, stopPropagation() { } }, c); };
  el.addEventListener('pointerdown', e => { if (e.button > 0 || st || e.isPrimary === false) return; const c = e.target.closest && e.target.closest(sel); if (!c || !el.contains(c) || c.disabled) return;
    e.preventDefault(); try { e.target.releasePointerCapture && e.target.releasePointerCapture(e.pointerId); } catch (_) { }
    st = { id: e.pointerId, c, x: e.clientX, y: e.clientY, ov: null }; hi(c);
    window.addEventListener('pointermove', mv, { passive: false }); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up); });
  el.addEventListener('click', e => { if (e.detail !== 0 && e.target.closest && e.target.closest(sel) && el.contains(e.target)) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  el.addEventListener('contextmenu', e => e.preventDefault());
}

export function mount(stage, ctx) {
  if (ctx.variant && ctx.variant.friend) { let F = null, dead = false; import('./dominoes-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, { fits, ends, tileH, tileV, tapUp }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-dominoes: Play on 2 phones (dominoes-friend.js)
  const V = ctx.variant || {}, PASS = !!V.pass; NAMES = PASS ? ['Player 1', 'Player 2'] : (V.opp || 1) > 1 ? ['You', 'Relaxtay 1', 'Relaxtay 2', 'Relaxtay 3'] : ['You', 'Relaxtay'];   // two-20261108: 2 players pass and play
  let shown = -1, NMC = null; const ME = () => PASS ? turn : 0, mine = () => PASS ? shown === turn : turn === 0, who = p => PASS || p ? NAMES[p] : 'You', yt = () => PASS ? NAMES[turn] + '’s turn' : 'Your turn';
  const NT = k => `<span data-pname="${k}" class="nm-tag"><span class="nm-t">${NAMES[k]}</span></span>`; const P = (V.opp || 1) + 1, target = V.single ? 0 : (V.target || 100), hsize = P === 2 ? 7 : 5;
  let hands, bone, ch, turn, passes, scores = Array(P).fill(0), done = false, busy = false, sel = -1, timers = [], over = null, lastWinner = -1, round = 0, lastPlayed = null;
  stage.innerHTML = `<style>
  .dm-wrap{display:flex;flex-direction:column;gap:10px}
  .dm-opps{display:flex;gap:8px;flex-wrap:wrap}.dm-opp{flex:1;min-width:100px;background:var(--t50);border:1.5px solid var(--t100);border-radius:14px;padding:8px 10px;font-weight:700;color:var(--ink2);font-size:14px}
  .dm-opp.on{border-color:var(--brand);box-shadow:0 0 0 2px rgba(1,119,133,.18)}.dm-opp b{color:var(--brand-dd)}.dm-opp .bk{display:flex;gap:3px;margin-top:5px;flex-wrap:wrap}
  .dm-opp .bk i{width:9px;height:17px;border-radius:3px;background:linear-gradient(var(--brand),var(--brand-dd))}
  .dm-table{position:relative;background:url(/play-preview/img/logo-light.png) right 14px bottom 12px/96px auto no-repeat,radial-gradient(ellipse at center,#0a8a99,#017785 55%,#01606b);border-radius:18px;box-shadow:inset 0 0 0 3px var(--brand-dd),var(--sh);overflow:hidden;min-height:150px;transition:height .2s}
  .dm-table .t{position:absolute;filter:drop-shadow(0 2px 2px rgba(0,0,0,.28))}.dm-table .t svg,.dm-hand svg{display:block;width:100%;height:100%}
  .dm-f{fill:#fff;stroke:#cfe3e6;stroke-width:3}.dm-l{stroke:#9ccbd1;stroke-width:4}.dm-p{fill:#0d1517}
  .dm-table .t.new .dm-f{fill:#d9eef0}.dm-table .t.end.can{cursor:pointer;animation:dmP .9s ease-in-out infinite alternate}.dm-table .t.end.can .dm-f{stroke:#0d1517;stroke-width:8}
  @keyframes dmP{to{transform:scale(1.07)}}
  .dm-empty{position:absolute;inset:0;display:grid;place-items:center;color:rgba(255,255,255,.85);font-weight:700;text-align:center;padding:16px}
  .dm-ctl{display:flex;gap:8px;align-items:center;flex-wrap:wrap;min-height:44px}.dm-ctl .sp{flex:1}.dm-ctl .info{font-weight:700;color:var(--muted);font-size:14px}
  .dm-hand{display:flex;gap:clamp(5px,1.4vw,8px);flex-wrap:wrap;justify-content:center;padding:10px 6px;background:var(--t50);border-radius:16px;min-height:96px;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .dm-hand button{width:clamp(44px,8vw,62px);aspect-ratio:1/2;border:0;padding:0;background:none;border-radius:10px;touch-action:none;-webkit-tap-highlight-color:transparent;cursor:pointer;transition:transform .15s,opacity .15s;filter:drop-shadow(0 2px 3px rgba(0,0,0,.18))}
  .dm-hand button *,.dm-table .t *{pointer-events:none}.dm-hand button.tdsrc{opacity:.3}.dm-table .t.tdov{outline:4px solid #fff;outline-offset:2px;border-radius:6px}.dm-table.tdov{box-shadow:inset 0 0 0 4px #fff,var(--sh)}.dm-ghost{position:fixed;left:0;top:0;pointer-events:none;z-index:90;will-change:transform;filter:drop-shadow(0 8px 10px rgba(0,0,0,.35))}.dm-ctl .btn{min-height:44px}.dm-hand button.ok{transform:translateY(-6px)}.dm-hand button.ok .dm-f{stroke:var(--brand);stroke-width:6}.dm-hand button.no{opacity:.45}
  .dm-hand button.sel{transform:translateY(-12px)}.dm-hand button.sel .dm-f{stroke:#0d1517;stroke-width:9;fill:#eef7f8}
  .dm-sheet{position:absolute;inset:0;background:rgba(1,75,84,.55);display:grid;place-items:center;z-index:5;padding:12px}
  .dm-card{background:#fff;border-radius:18px;padding:18px 20px;max-width:340px;width:100%;box-shadow:var(--sh);text-align:center}.dm-card h3{margin:0 0 6px;font-family:Gilda,serif;font-size:24px;color:var(--brand-dd)}
  .dm-card table{width:100%;margin:10px 0 14px;border-collapse:collapse;font-weight:700}.dm-card td{padding:4px 6px;border-bottom:1px solid var(--t100)}.dm-card td:last-child{text-align:right;color:var(--brand-dd)}
  </style><div class="dm-wrap" style="position:relative"><div class="dm-opps" id="dmO"></div><div class="dm-table" id="dmT"></div><div class="dm-ctl" id="dmC"></div><div class="dm-hand" id="dmH" aria-label="Your tiles"></div></div>`;
  const T = stage.querySelector('#dmT'), H = stage.querySelector('#dmH'), C = stage.querySelector('#dmC'), O = stage.querySelector('#dmO'), WR = stage.querySelector('.dm-wrap');
  const later = (f, ms) => timers.push(setTimeout(f, ms));
  function deal() {
    round++; shown = -1; const d = shuffle(deck()); hands = Array.from({ length: P }, () => d.splice(0, hsize)); bone = d; ch = { root: null, L: [], R: [] }; passes = 0; sel = -1; over = null; lastPlayed = null;
    if (lastWinner >= 0) turn = lastWinner; else { let bi = -1, bv = -1; hands.forEach((h, i) => h.forEach(t => { const v = (t[0] === t[1] ? 100 : 0) + t[0] + t[1]; if (v > bv) { bv = v; bi = i; } })); turn = bi; }
    draw(); next();
  }
  // the forced opening tile of round 1 (highest double, else heaviest)
  function opener() { if (lastWinner >= 0 || ch.root) return -1; let bi = -1, bv = -1; hands[turn].forEach((t, i) => { const v = (t[0] === t[1] ? 100 : 0) + t[0] + t[1]; if (v > bv) { bv = v; bi = i; } }); return bi; }
  const playableIdx = p => { const op = opener(); return hands[p].map((t, i) => op >= 0 ? i === op : fits(ch, t).length > 0); };
  function layout() {
    const w = T.clientWidth || 340, u = Math.max(16, Math.min(44, Math.floor(w / 14))), W = Math.floor((w - 12) / u), pad = (w - W * u) / 2, g = 6, rowH = 2 * u + g, items = [];
    if (!ch.root) { T.style.height = Math.max(150, u * 5) + 'px'; return { u, items, rows: [0, 0], pad, rowH, top: 0 }; }
    const rd = ch.root[0] === ch.root[1], rw = rd ? 1 : 2, rl = Math.floor((W - rw) / 2);
    items.push({ x: rl, r: 0, w: rw, v: rd, t: ch.root[0], b: ch.root[1], k: 'root' });
    const arm = (list, side, dr) => { let r = 0, dir = side === 'R' ? 1 : -1, x = side === 'R' ? rl + rw : rl;
      list.forEach((it, j) => { const dbl = it.a === it.b, w = dbl ? 1 : 2, k = side + j;
        if (dir > 0 && x + w > W - 1) { items.push({ x, r, w: 1, v: true, corner: dr, t: dr > 0 ? it.a : it.b, b: dr > 0 ? it.b : it.a, k }); r += dr; dir = -1; return; }
        if (dir < 0 && x - w < 1) { items.push({ x: x - 1, r, w: 1, v: true, corner: dr, t: dr > 0 ? it.a : it.b, b: dr > 0 ? it.b : it.a, k }); r += dr; dir = 1; return; }
        const x0 = dir > 0 ? x : x - w; x += dir * w;
        items.push(dbl ? { x: x0, r, w: 1, v: true, t: it.a, b: it.a, k } : { x: x0, r, w: 2, v: false, t: dir > 0 ? it.a : it.b, b: dir > 0 ? it.b : it.a, k }); }); };
    arm(ch.R, 'R', 1); arm(ch.L, 'L', -1);
    const rs = items.flatMap(i => i.corner ? [i.r, i.r + i.corner] : [i.r]), mn = Math.min(...rs), mx = Math.max(...rs), need = (mx - mn + 1) * rowH, Hc = Math.max(150, need + 24);
    T.style.height = Hc + 'px';
    return { u, items, rows: [mn, mx], pad, rowH, top: (Hc - need) / 2 - mn * rowH };
  }
  function draw() {
    const L = layout(), e = ends(ch), st = sel >= 0 ? fits(ch, hands[ME()][sel]) : [];
    if (!ch.root) T.innerHTML = `<div class="dm-empty">${mine() && !done ? (opener() >= 0 ? 'Your lead: play your highlighted tile' : 'Your lead: play any tile') : 'The table is empty'}</div>`;
    else { let h = '';
      const endK = { L: ch.L.length ? 'L' + (ch.L.length - 1) : 'root', R: ch.R.length ? 'R' + (ch.R.length - 1) : 'root' };
      for (const it of L.items) { const cy = L.top + it.r * L.rowH + L.u + (it.corner ? it.corner * L.rowH / 2 : 0), x = L.pad + it.x * L.u, y = cy - (it.v ? L.u : L.u / 2), isEnd = it.k === endK.L || it.k === endK.R;
        const can = isEnd && sel >= 0 && st.length > 1 && (it.k === endK.L && st.includes('L') || it.k === endK.R && st.includes('R'));
        const side = it.k === endK.L && st.includes('L') ? 'L' : 'R';
        h += `<div class="t${isEnd ? ' end' : ''}${can ? ' can' : ''}${lastPlayed === it.k ? ' new' : ''}" data-end="${can ? side : ''}" data-k="${isEnd ? (it.k === endK.L && it.k === endK.R ? 'LR' : it.k === endK.L ? 'L' : 'R') : ''}" style="left:${x}px;top:${y}px;width:${it.w * L.u - 2}px;height:${(it.v ? 2 : 1) * L.u - 2}px">${it.v ? tileV(it.t, it.b) : tileH(it.t, it.b)}</div>`; }
      T.innerHTML = h; }
    const ok = !done && mine() && !over ? playableIdx(ME()) : [];
    H.innerHTML = PASS && !mine() ? hands[ME()].map(() => '<span style="display:block;width:clamp(44px,8vw,62px);aspect-ratio:1/2;border-radius:10px;background:linear-gradient(#017785,#014b54)"></span>').join('') : hands[ME()].map((t, i) => `<button data-i="${i}" class="${i === sel ? 'sel' : ok[i] ? 'ok' : mine() && !over ? 'no' : ''}" aria-label="Tile ${t[0]}-${t[1]}">${tileV(t[0], t[1])}</button>`).join('');
    O.innerHTML = PASS ? hands.map((h, k) => `<div class="dm-opp${turn === k && !over ? ' on' : ''}">${NT(k)} · ${h.length} tiles${target ? ` · <b>${scores[k]}</b> of ${target}` : ''}${k === ME() ? '' : `<div class="bk">${h.map(() => '<i></i>').join('')}</div>`}</div>`).join('') : hands.slice(1).map((h, k) => `<div class="dm-opp${turn === k + 1 && !over ? ' on' : ''}">${NAMES[k + 1]} · ${h.length} tiles${target ? ` · <b>${scores[k + 1]}</b> pts` : ''}<div class="bk">${h.map(() => '<i></i>').join('')}</div></div>`).join('')
      + (target ? `<div class="dm-opp${turn === 0 && !over ? ' on' : ''}">You · <b>${scores[0]}</b> of ${target}</div>` : '');
    let c = '';
    if (mine() && !done && !over) { const any = ok.some(Boolean);
      if (sel >= 0 && st.length > 1) c += st.map(s => `<button class="btn sm" data-side="${s}">On the ${s === 'L' ? e[0] : e[1]}</button>`).join('');
      if (!any && bone.length) c += `<button class="btn" id="dmDraw">Draw a tile</button>`; if (!any && !bone.length) c += `<button class="btn" id="dmPass">Pass</button>`; }
    c += `<span class="sp"></span><span class="info">Boneyard: ${bone.length}${ch.root ? ` · ends ${e[0]} and ${e[1]}` : ''}</span>`;
    C.innerHTML = c;
  }
  function say(t) { ctx.status(t); }
  function cover() { if (WR.querySelector('.dm-cov')) return; draw(); say(`Pass the tablet to ${NAMES[turn]}`); const sh = document.createElement('div'); sh.className = 'dm-sheet dm-cov';
    sh.innerHTML = `<div class="dm-card"><h3>Pass to ${NAMES[turn]}</h3><div style="font-weight:700;color:var(--ink2);margin-bottom:14px">${NAMES[1 - turn]}, don’t peek! Hand the tablet over.</div><button class="btn" id="dmShow" style="min-height:56px;width:100%">I’m ${NAMES[turn]}: show my tiles</button></div>`;
    WR.appendChild(sh); sh.querySelector('#dmShow').onclick = () => { sh.remove(); shown = turn; next(); }; }
  function next() {
    if (done || over) return; const op = opener(); if (PASS && shown !== turn) { cover(); return; }
    if (mine()) { const ok = playableIdx(ME()); sel = -1;
      if (ok.some(Boolean)) say((PASS ? NAMES[turn] + ': ' : '') + (op >= 0 ? 'You lead: play your highest tile (highlighted).' : !ch.root ? 'Your lead: play any tile.' : `${PASS ? 'play' : 'Your turn: play'} a tile with a ${ends(ch)[0]} or a ${ends(ch)[1]}.`));
      else if (bone.length) say(`No match for ${ends(ch).join(' or ')}: tap Draw a tile.`); else say('No match and the boneyard is empty: tap Pass.');
      draw(); return; }
    busy = true; draw(); say(`${NAMES[turn]} is playing…`); later(cpu, 650);
  }
  function cpu() {
    if (done || over) return; const h = hands[turn], op = opener(); let mv = op >= 0 ? [op, 'R'] : choose(h, ch, true);
    while (!mv && bone.length) { h.push(bone.pop()); mv = choose(h, ch, true); }
    busy = false; if (!mv) { say(`${NAMES[turn]} passes.`); return pass(); }
    play(turn, mv[0], mv[1]);
  }
  function play(p, i, side) {
    const t = hands[p][i], wasRoot = !ch.root; ch = place(ch, t, side); hands[p].splice(i, 1); passes = 0; sel = -1;
    lastPlayed = wasRoot ? 'root' : side + ((side === 'L' ? ch.L : ch.R).length - 1);
    if (!hands[p].length) return endRound(p, false);
    turn = (turn + 1) % P; if (mine()) { next(); return; } draw(); later(next, p === 0 ? 120 : 380);
  }
  function pass() { passes++; if (passes >= P) return endRound(-1, true); turn = (turn + 1) % P; draw(); later(next, 500); }
  function endRound(w, blocked) {
    const tot = hands.map(pipsOf);
    if (blocked) { const mn = Math.min(...tot); const ws = tot.map((v, i) => v === mn ? i : -1).filter(i => i >= 0); w = ws.length === 1 ? ws[0] : -1; }
    const gain = w >= 0 ? tot.reduce((s, v, i) => i === w ? s : s + v, 0) : 0; if (w >= 0) scores[w] += gain; lastWinner = w >= 0 ? w : lastWinner;
    over = { w, gain, blocked }; draw();
    const msg = w < 0 ? 'Blocked, and tied for the lowest hand. No points.' : `${who(w)} ${blocked ? 'had the lowest hand in a blocked game' : 'went out'}: +${gain}.`;
    say(msg);
    if (!target) { done = true; later(() => PASS && w >= 0 ? ctx.win({ title: NAMES[w] + ' wins!', text: msg + ' 2 players · just for fun.' }) : w === 0 ? ctx.win({ text: blocked ? `Blocked game, but your hand was lowest. +${gain}` : `You went out first! +${gain}`, score: gain }) : w < 0 ? ctx.lose({ title: 'Draw', text: 'The game blocked with a tie.' }) : ctx.lose({ title: `${NAMES[w]} won the round`, text: msg }), 900); return; }
    const champ = scores.findIndex(s => s >= target);
    if (champ >= 0) { done = true; draw(); later(() => PASS ? ctx.win({ title: NAMES[champ] + ' wins!', text: `${NAMES[champ]} reached ${scores[champ]} points in ${round} rounds. 2 players · just for fun.` }) : champ === 0 ? ctx.win({ text: `You reached ${scores[0]} points in ${round} rounds!`, score: scores[0] }) : ctx.lose({ title: `${NAMES[champ]} won`, text: `${NAMES[champ]} reached ${scores[champ]} points first.` }), 900); return; }
    const sh = document.createElement('div'); sh.className = 'dm-sheet';
    sh.innerHTML = `<div class="dm-card"><h3>Round ${round}</h3><div style="font-weight:700;color:var(--ink2)">${msg}</div><table>${scores.map((s, i) => `<tr><td>${NAMES[i]}</td><td>${s}</td></tr>`).join('')}</table><button class="btn" id="dmNext">Next round</button></div>`;
    WR.appendChild(sh); sh.querySelector('#dmNext').onclick = () => { sh.remove(); deal(); };
  }
  // Touch: tap a tile to play it (or pick it when it fits both ends), or drag it onto an end of the line. Buttons act on the first touch.
  const sideFor = (i, x, y) => { const op = opener(), st = op >= 0 ? ['R'] : fits(ch, hands[ME()][i]); if (!st.length) return null; if (st.length === 1) return st[0];
    const t = document.elementFromPoint(x, y), en = t && t.closest && t.closest('.t.end'); if (en && T.contains(en)) { const k = en.dataset.k; if (k === 'L' || k === 'R') return st.includes(k) ? k : null; }
    let best = null, bd = 1e9; T.querySelectorAll('.t.end').forEach(el => { const k = el.dataset.k; if (k !== 'L' && k !== 'R' || !st.includes(k)) return; const r = el.getBoundingClientRect(), dd = Math.hypot(r.x + r.width / 2 - x, r.y + r.height / 2 - y); if (dd < bd) { bd = dd; best = k; } });
    return best || st[0]; };
  let dg = null;
  const dgOver = (x, y) => { const t = document.elementFromPoint(x, y); if (!t || !t.closest) return null; const en = t.closest('.t.end'); if (en && T.contains(en)) return en; return t.closest('#dmT') ? T : null; };
  const dgMove = e => { if (!dg || e.pointerId !== dg.id) return; e.preventDefault(); const dx = e.clientX - dg.x, dy = e.clientY - dg.y;
    if (!dg.moved && dx * dx + dy * dy > 400) { dg.moved = true; const src = H.querySelector(`[data-i="${dg.i}"]`); if (src && playableIdx(ME())[dg.i]) { const r = src.getBoundingClientRect(); dg.g = document.createElement('div'); dg.g.className = 'dm-ghost'; dg.g.style.width = r.width + 'px'; dg.g.style.height = r.height + 'px'; dg.g.innerHTML = src.innerHTML; document.body.appendChild(dg.g); src.classList.add('tdsrc'); } }
    if (!dg.g) return; const w = dg.g.offsetWidth, h = dg.g.offsetHeight; dg.g.style.transform = `translate(${e.clientX - w / 2}px,${e.clientY - h * (e.pointerType === 'mouse' ? .5 : .8)}px) scale(1.08)`;
    const o = dgOver(e.clientX, e.clientY); if (o !== dg.ov) { dg.ov && dg.ov.classList.remove('tdov'); dg.ov = o; o && o.classList.add('tdov'); } };
  const dgEnd = () => { window.removeEventListener('pointermove', dgMove); window.removeEventListener('pointerup', dgUp); window.removeEventListener('pointercancel', dgUp); };
  const dgUp = e => { if (!dg || e.pointerId !== dg.id) return; const d = dg; dg = null; dgEnd(); d.g && d.g.remove(); d.ov && d.ov.classList.remove('tdov'); H.querySelectorAll('.tdsrc').forEach(x => x.classList.remove('tdsrc'));
    if (e.type === 'pointercancel' || done || over || !mine()) return;
    if (d.moved) { if (!dgOver(e.clientX, e.clientY) || !playableIdx(ME())[d.i]) return; const s = sideFor(d.i, e.clientX, e.clientY); if (s) play(ME(), d.i, s); return; }
    const t = document.elementFromPoint(e.clientX, e.clientY), b = t && t.closest && t.closest('#dmH button[data-i]'); handTap(b && +b.dataset.i === d.i ? b : H.querySelector(`[data-i="${d.i}"]`)); };
  H.addEventListener('pointerdown', e => { if (e.button > 0 || dg || e.isPrimary === false) return; const b = e.target.closest && e.target.closest('button[data-i]'); if (!b || !H.contains(b)) return; e.preventDefault();
    try { e.target.releasePointerCapture && e.target.releasePointerCapture(e.pointerId); } catch (_) { }
    if (done || over || !mine()) return; dg = { id: e.pointerId, i: +b.dataset.i, x: e.clientX, y: e.clientY, moved: false, g: null, ov: null };
    window.addEventListener('pointermove', dgMove, { passive: false }); window.addEventListener('pointerup', dgUp); window.addEventListener('pointercancel', dgUp); });
  H.addEventListener('click', e => { if (e.detail !== 0) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  H.addEventListener('contextmenu', e => e.preventDefault());
  tapUp(C, '#dmDraw,#dmPass,[data-side]', (e, b) => act(b)); tapUp(T, '[data-end]:not([data-end=""])', (e, b) => act(b)); T.style.touchAction = 'manipulation';
  function handTap(b) { if (!b || done || over || !mine()) return; const i = +b.dataset.i, ok = playableIdx(ME()); if (!ok[i]) { say('That tile doesn’t match an end.'); return; }
    const op = opener(), st = op >= 0 ? ['R'] : fits(ch, hands[ME()][i]); if (st.length === 1) return play(ME(), i, st[0]);
    sel = sel === i ? -1 : i; draw(); if (sel >= 0) say('It fits both ends: tap the end to play on, or drag it there.'); }
  function act(b) {
    if (done || over || !mine() || !b) return;
    if (b.id === 'dmDraw') { if (bone.length) { hands[ME()].push(bone.pop()); next(); } return; }
    if (b.id === 'dmPass') { say(PASS ? NAMES[turn] + ' passes.' : 'You pass.'); return pass(); }
    if (b.dataset.side || b.dataset.end) { if (sel >= 0) play(ME(), sel, b.dataset.side || b.dataset.end); return; }
    if (b.dataset.i != null) handTap(b);
  }
  stage.addEventListener('click', e => {
    if (done || over || !mine()) return; const b = e.target.closest('button,[data-end]'); if (!b) return; if (b.closest('.dm-sheet')) return; act(b); });
  let ro = null; if (window.ResizeObserver) { let lw = 0; ro = new ResizeObserver(() => { const w = T.clientWidth; if (w !== lw) { lw = w; draw(); } }); ro.observe(T); }
  if (PASS) import('../names.js' + new URL(import.meta.url).search).then(m => { if (done) return; NMC = m.players(stage, { game: 'dominoes', variant: V.id, seats: [{ name: 'Player 1', label: 'Player 1', color: '#017785' }, { name: 'Player 2', label: 'Player 2', color: '#0d1517' }],
    onNames: n => { NAMES[0] = n[0]; NAMES[1] = n[1]; const cv = WR.querySelector('.dm-cov'); if (cv) { cv.remove(); cover(); } else draw(); } }); });
  deal();
  stage._dm = { get state() { return { hands, bone, ch, turn, scores, done, over, sel, P, shown }; }, pass: PASS, names: NAMES, show() { const b = WR.querySelector('#dmShow'); return b; }, fits, choose, ends, playable: () => playableIdx(ME()), opener };
  return { destroy() { done = true; if (NMC) NMC.destroy(); timers.forEach(clearTimeout); if (ro) ro.disconnect(); if (dg && dg.g) dg.g.remove(); dg = null; dgEnd(); } };
}

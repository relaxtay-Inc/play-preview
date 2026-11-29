// Sea Battle: place your fleet, then take turns firing at the computer's 10x10 waters. Sink all five boats to win.
// Easy fires at random, Medium hunts and follows hits, Hard uses a probability-density hunt. Salvo: one shot per boat you have left.
export const FLEET = [{ n: 'Party Barge', len: 5 }, { n: 'Pontoon', len: 4 }, { n: 'Speedboat', len: 3 }, { n: 'Jet Ski', len: 3 }, { n: 'Kayak', len: 2 }];
const S = 10;
export const cellsOf = s => Array.from({ length: s.len }, (_, i) => s.v ? (s.r + i) * S + s.c : s.r * S + s.c + i);
const fitsAt = (len, r, c, v) => r >= 0 && c >= 0 && (v ? r + len <= S : c + len <= S);
export function occ(ships, skip = -1) { const o = new Int8Array(S * S); ships.forEach((s, i) => { if (i !== skip && s.r >= 0) cellsOf(s).forEach(x => o[x] = i + 1); }); return o; }
export function canPlace(ships, i, r, c, v) { const s = ships[i]; if (!fitsAt(s.len, r, c, v)) return false; const o = occ(ships, i); return cellsOf({ ...s, r, c, v }).every(x => !o[x]); }
export function randomFleet() {
  for (;;) { const ships = FLEET.map(f => ({ ...f, r: -1, c: -1, v: false, hits: 0 })); let ok = true;
    for (let i = 0; i < ships.length && ok; i++) { let k = 0; for (; k < 200; k++) { const v = Math.random() < .5, r = Math.floor(Math.random() * S), c = Math.floor(Math.random() * S); if (canPlace(ships, i, r, c, v)) { Object.assign(ships[i], { r, c, v }); break; } } if (k === 200) ok = false; }
    if (ok) return ships; }
}
// view: Int8Array(100) of what the shooter knows: 0 unknown, 1 miss, 2 hit, 3 sunk. left: lengths of boats not yet sunk.
export function densityShot(view, left) {
  const sc = new Float64Array(S * S), hitsExist = view.some(v => v === 2);
  for (const len of left) for (const v of [false, true]) for (let r = 0; r < S; r++) for (let c = 0; c < S; c++) {
    if (!fitsAt(len, r, c, v)) continue; const cs = cellsOf({ len, r, c, v }); let h = 0, bad = false;
    for (const x of cs) { const t = view[x]; if (t === 1 || t === 3) { bad = true; break; } if (t === 2) h++; }
    if (bad || (hitsExist && !h)) continue; const w = hitsExist ? Math.pow(8, h) : 1; for (const x of cs) if (!view[x]) sc[x] += w; }
  let best = -1, bv = -1; for (let x = 0; x < S * S; x++) { if (view[x]) continue; const v = sc[x] + Math.random() * 0.01 + (hitsExist ? 0 : ((x / S | 0) + x % S) % 2 ? 0 : 0.2); if (v > bv) { bv = v; best = x; } }
  return best;
}
function huntShot(view) {
  const open = []; for (let x = 0; x < S * S; x++) if (!view[x]) open.push(x); const hits = []; for (let x = 0; x < S * S; x++) if (view[x] === 2) hits.push(x);
  const nb = x => [x - S, x + S, x % S ? x - 1 : -1, x % S < S - 1 ? x + 1 : -1].filter(y => y >= 0 && y < S * S && !view[y]);
  if (hits.length >= 2) { for (const a of hits) for (const b of hits) { if (a >= b) continue; const sameRow = (a / S | 0) === (b / S | 0), sameCol = a % S === b % S; if (!sameRow && !sameCol) continue;
      const step = sameRow ? 1 : S; let lo = a, hi = b; while (lo - step >= 0 && view[lo - step] === 2 && (!sameRow || (lo % S) > 0)) lo -= step; while (hi + step < S * S && view[hi + step] === 2 && (!sameRow || hi % S < S - 1)) hi += step;
      const cand = []; if ((!sameRow || lo % S > 0) && lo - step >= 0 && !view[lo - step]) cand.push(lo - step); if ((!sameRow || hi % S < S - 1) && hi + step < S * S && !view[hi + step]) cand.push(hi + step);
      if (cand.length) return cand[Math.floor(Math.random() * cand.length)]; } }
  for (const h of hits) { const n = nb(h); if (n.length) return n[Math.floor(Math.random() * n.length)]; }
  const par = open.filter(x => ((x / S | 0) + x % S) % 2 === 0); const pool = par.length ? par : open; return pool[Math.floor(Math.random() * pool.length)];
}
export function pickShot(view, left, level) {
  if (level === 'hard' || level === 'salvo') return densityShot(view, left);
  if (level === 'medium') return huntShot(view);
  if (Math.random() < .45 && view.some(v => v === 2)) return huntShot(view);
  const open = []; for (let x = 0; x < S * S; x++) if (!view[x]) open.push(x); return open[Math.floor(Math.random() * open.length)];
}
// Fire at a fleet: updates the view and the boat; returns { hit, sunk: boat or null }
export function fire(ships, view, x) {
  const o = occ(ships), i = o[x] - 1; if (i < 0) { view[x] = 1; return { hit: false, sunk: null }; }
  const s = ships[i]; s.hits++; view[x] = 2; if (s.hits === s.len) { cellsOf(s).forEach(y => view[y] = 3); return { hit: true, sunk: s }; } return { hit: true, sunk: null };
}
const leftOf = ships => ships.filter(s => s.hits < s.len);
export function mount(stage, ctx) {
  if (ctx.variant && ctx.variant.friend) { let F = null, dead = false; import('./seabattle-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, { cellsOf, occ, canPlace, randomFleet }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-seabattle: Play on 2 phones (seabattle-friend.js)
  const V = ctx.variant || {}, level = V.level || V.id || 'medium', salvo = !!V.salvo;
  let mine = randomFleet(), theirs = randomFleet(), myView = new Int8Array(S * S), cpuView = new Int8Array(S * S);
  let phase = 'place', sel = -1, done = false, busy = false, shots = 1, timers = [], lastMe = -1, lastCpu = [];
  stage.innerHTML = `<style>
  .sb-wrap{display:flex;gap:18px;flex-wrap:wrap;align-items:flex-start;justify-content:center}
  .sb-side{display:flex;flex-direction:column;gap:8px;min-width:0}
  .sb-h{font:700 13px Manrope,sans-serif;color:var(--muted);text-transform:uppercase;letter-spacing:.06em;margin:0}
  .sb-g{display:grid;grid-template-columns:repeat(10,1fr);gap:2px;padding:6px;background:linear-gradient(160deg,#029bab,#017785 60%,#01606b);border-radius:14px;box-shadow:var(--sh);aspect-ratio:1;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.sb-g button{touch-action:none}.sb-g button.tdov{box-shadow:inset 0 0 0 3px #017785}.sb-g.place button.tdov:not(.sp){background:#d9eef0!important}.sb-bar .btn,#sbGo{min-height:44px;touch-action:none;-webkit-tap-highlight-color:transparent}
  .sb-g{width:100%}.sb-side.m{width:min(100%,520px,max(300px,calc(100vh - 290px)))}.sb-side.s{width:min(100%,520px,max(240px,calc(100vh - 290px)))}
  .sb-g button{border:0;padding:0;min-width:0;min-height:0;background:#d9eef0;border-radius:4px;position:relative;display:grid;place-items:center;-webkit-tap-highlight-color:transparent}
  .sb-g button:nth-child(odd){background:#cfe8eb}.sb-g.tgt button:not(.sh):not(.ms):not(.ht):hover{background:#fff}
  .sb-g .sp{background:#01606b !important;border-radius:2px}.sb-g .sp.st{border-radius:999px 2px 2px 999px}.sb-g .sp.en{border-radius:2px 999px 999px 2px}.sb-g .sp.v.st{border-radius:999px 999px 2px 2px}.sb-g .sp.v.en{border-radius:2px 2px 999px 999px}
  .sb-g .sp.sel{background:#3fb8c6 !important}.sb-g .sp.dk{background:#0d1517 !important}
  .sb-g .ms::after{content:"";width:28%;aspect-ratio:1;border-radius:50%;background:#fff;box-shadow:0 0 0 2px rgba(1,96,107,.25)}
  .sb-g .ht::after{content:"";width:58%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 40% 35%,#5a6668,#0d1517 60%,#000);box-shadow:0 0 0 2px rgba(255,255,255,.7)}
  .sb-g .lt{outline:3px solid #0d1517;outline-offset:-2px;z-index:2}
  .sb-g.place button:not(.sp){cursor:copy}
  .sb-fleet{display:flex;flex-wrap:wrap;gap:6px}.sb-fleet span{font:700 13px Manrope,sans-serif;padding:5px 9px;border-radius:999px;background:var(--t50);color:var(--brand-dd);border:1.5px solid var(--t100)}
  .sb-fleet span.dead{text-decoration:line-through;color:var(--muted);background:#fff;opacity:.7}.sb-fleet span.on{border-color:var(--brand);background:var(--t50)}
  .sb-bar{display:flex;gap:8px;flex-wrap:wrap}
  @media (max-width:760px){.sb-side.s{width:min(70vw,300px)}.sb-wrap{gap:12px}}
  .sbx-logo{display:block;width:132px;height:34px;background:url(/play-preview/img/logo.png) left center/contain no-repeat;margin:2px 0 10px;flex:none;margin:12px auto 0}
  </style><div class="sb-wrap" id="sbW"></div><span class="sbx-logo" role="img" aria-label="Relaxtay"></span>`;
  const WR = stage.querySelector('#sbW');
  const later = (f, ms) => timers.push(setTimeout(f, ms));
  function gridHTML(id, cls) { return `<div class="sb-g ${cls}" id="${id}">${Array.from({ length: S * S }, (_, x) => `<button data-x="${x}" aria-label="${'ABCDEFGHIJ'[x / S | 0]}${x % S + 1}"></button>`).join('')}</div>`; }
  function paintFleet(G, ships, view, showShips, selI) {
    const o = occ(ships); [...G.children].forEach((b, x) => { const i = o[x] - 1, s = ships[i], t = view[x]; let cls = '';
      if (i >= 0 && (showShips || t === 3)) { const cs = cellsOf(s); cls = 'sp' + (s.v ? ' v' : '') + (cs[0] === x ? ' st' : '') + (cs[cs.length - 1] === x ? ' en' : '') + (i === selI ? ' sel' : '') + (t === 3 && !showShips ? ' dk' : ''); }
      if (t === 1) cls += ' ms'; if (t === 2 || t === 3) cls += ' ht'; b.className = cls.trim(); });
  }
  function fleetHTML(ships, who) { return `<div class="sb-fleet">${ships.map((s, i) => `<span class="${s.hits >= s.len ? 'dead' : ''}${phase === 'place' && i === sel && who === 'me' ? ' on' : ''}">${s.n} · ${s.len}</span>`).join('')}</div>`; }
  function render() {
    if (phase === 'place') {
      WR.innerHTML = `<div class="sb-side m"><p class="sb-h">Your fleet</p>${gridHTML('sbMe', 'big place')}</div><div class="sb-side" style="max-width:340px">${fleetHTML(mine, 'me')}<div class="sb-bar"><button class="btn sm line" id="sbAuto">Shuffle boats</button><button class="btn sm line" id="sbRot">Rotate</button></div><button class="btn" id="sbGo">Start the battle</button><p style="font-weight:600;color:var(--muted);font-size:14px;margin:0">Tap a boat to pick it, tap it again to turn it, then tap open water to move it there (or drag it).</p></div>`;
      paintFleet(WR.querySelector('#sbMe'), mine, new Int8Array(S * S), true, sel);
      WR.querySelector('#sbRot').disabled = sel < 0; return; }
    WR.innerHTML = `<div class="sb-side m"><p class="sb-h">Their waters</p>${gridHTML('sbThem', 'big tgt')}${fleetHTML(theirs, 'them')}</div><div class="sb-side s"><p class="sb-h">Your fleet</p>${gridHTML('sbMe', 'small')}${fleetHTML(mine, 'me')}</div>`;
    paint();
  }
  function paint() { if (phase === 'place') return render(); const T = WR.querySelector('#sbThem'), M = WR.querySelector('#sbMe'); paintFleet(T, theirs, myView, done, -1); paintFleet(M, mine, cpuView, true, -1);
    if (lastMe >= 0) T.children[lastMe].classList.add('lt'); lastCpu.forEach(x => M.children[x].classList.add('lt'));
    const fl = WR.querySelectorAll('.sb-fleet'); fl[0].outerHTML = fleetHTML(theirs, 'them'); fl[1].outerHTML = fleetHTML(mine, 'me'); }
  const say = t => ctx.status(t);
  function aimText() { return salvo ? `Salvo: ${shots} shot${shots === 1 ? '' : 's'} left this turn. Tap their waters.` : 'Your shot: tap a square in their waters.'; }
  function start() { phase = 'battle'; sel = -1; shots = salvo ? leftOf(mine).length : 1; render(); say(aimText()); }
  function myShot(x) {
    if (myView[x]) return; const r = fire(theirs, myView, x); lastMe = x; shots--;
    if (r.sunk) say(`You sank their ${r.sunk.n}!`); else say(r.hit ? 'Hit!' : 'Miss.');
    if (!leftOf(theirs).length) { done = true; paint(); say('You sank the whole fleet!'); const n = myView.filter(Boolean).length;
      later(() => ctx.win({ text: `You sank all five boats in ${n} shots!`, score: Math.max(1, 101 - n) }), 900); return; }
    paint(); if (shots > 0) { later(() => !done && say((r.sunk ? `You sank their ${r.sunk.n}! ` : r.hit ? 'Hit! ' : 'Miss. ') + aimText()), 10); return; }
    busy = true; later(cpuTurn, 600);
  }
  function cpuTurn() {
    if (done) return; let n = salvo ? leftOf(theirs).length : 1; lastCpu = []; say(salvo ? `Relaxtay fires ${n} shot${n === 1 ? '' : 's'}…` : 'Relaxtay is aiming…');
    const one = () => { if (done) return; const x = pickShot(cpuView, leftOf(mine).map(s => s.len), level); const r = fire(mine, cpuView, x); lastCpu.push(x); n--; paint();
      if (!leftOf(mine).length) { done = true; paint(); say('Your fleet is gone.'); later(() => ctx.lose({ title: 'Relaxtay won', text: 'It sank all five of your boats. Try again?' }), 900); return; }
      const msg = r.sunk ? `It sank your ${r.sunk.n}!` : r.hit ? 'It hit one of your boats.' : 'It missed.';
      if (n > 0) { say(msg); later(one, 380); return; }
      busy = false; shots = salvo ? leftOf(mine).length : 1; say(msg + ' ' + aimText()); };
    later(one, 350);
  }
  function handle(b) {
    if (!b || done) return;
    if (phase === 'place') {
      if (b.id === 'sbAuto') { mine = randomFleet(); sel = -1; render(); say('Boats shuffled. Tap Start the battle when you like the layout.'); return; }
      if (b.id === 'sbGo') return start();
      if (b.id === 'sbRot') { if (sel >= 0) rotate(sel); return; }
      if (b.dataset.x == null) return; const x = +b.dataset.x, o = occ(mine), i = o[x] - 1;
      if (i >= 0) { if (i === sel) rotate(i); else { sel = i; render(); say(`${mine[i].n} picked: tap it to turn it, or tap open water to move it.`); } return; }
      if (sel >= 0) { const r = x / S | 0, c = x % S, s = mine[sel]; let v = s.v, ok = false;
        for (const [rr, cc, vv] of [[r, c, v], [r, c - s.len + 1, v], [r - s.len + 1, c, v], [r, c, !v], [r, c - s.len + 1, !v], [r - s.len + 1, c, !v]]) if (canPlace(mine, sel, rr, cc, vv)) { Object.assign(s, { r: rr, c: cc, v: vv }); ok = true; break; }
        render(); say(ok ? `${s.n} moved. Tap Start the battle when ready.` : 'It doesn’t fit there.'); } return; }
    if (busy || b.dataset.x == null || !b.closest('#sbThem')) return; myShot(+b.dataset.x);
  }
  WR.addEventListener('click', e => handle(e.target.closest('button')));
  // Touch: every button and square acts on the first touch (a small slip still counts). While placing, a boat can also be dragged to a new spot.
  let pt = null;
  const btnAt = (x, y) => { const t = document.elementFromPoint(x, y), b = t && t.closest && t.closest('button'); return b && WR.contains(b) && !b.disabled ? b : null; };
  const cellAt = (x, y) => { const b = btnAt(x, y); return b && b.dataset.x != null && b.closest('#sbMe') ? +b.dataset.x : -1; };
  const prev = () => WR.querySelectorAll('.sb-g .tdov').forEach(b => b.classList.remove('tdov'));
  const dropPos = (d, x) => { const s = mine[d.ship], r = (x / S | 0) - (s.v ? d.off : 0), c = x % S - (s.v ? 0 : d.off); return { r, c, ok: canPlace(mine, d.ship, r, c, s.v) }; };
  const pmv = e => { if (!pt || e.pointerId !== pt.id) return; e.preventDefault(); const dx = e.clientX - pt.x, dy = e.clientY - pt.y;
    if (pt.ship >= 0 && !pt.moved && dx * dx + dy * dy > 400) { pt.moved = true; if (sel !== pt.ship) { sel = pt.ship; render(); } }
    if (pt.moved) { prev(); const x = cellAt(e.clientX, e.clientY); if (x >= 0) { const p = dropPos(pt, x), s = mine[pt.ship], G = WR.querySelector('#sbMe'); if (p.ok && G) for (let k = 0; k < s.len; k++) { const cell = G.children[(p.r + (s.v ? k : 0)) * S + p.c + (s.v ? 0 : k)]; cell && cell.classList.add('tdov'); } } return; }
    const b = Math.hypot(dx, dy) < 24 ? pt.b : btnAt(e.clientX, e.clientY); if (b !== pt.ov) { pt.ov && pt.ov.classList.remove('tdov'); pt.ov = b; b && b.classList.add('tdov'); } };
  const offPt = () => { window.removeEventListener('pointermove', pmv); window.removeEventListener('pointerup', pup); window.removeEventListener('pointercancel', pup); };
  const pup = e => { if (!pt || e.pointerId !== pt.id) return; const d = pt; pt = null; offPt(); prev(); d.ov && d.ov.classList.remove('tdov'); if (e.type === 'pointercancel') return;
    if (d.moved) { const x = cellAt(e.clientX, e.clientY); if (x < 0 || phase !== 'place') return; const p = dropPos(d, x), s = mine[d.ship];
      if (p.ok) { Object.assign(s, { r: p.r, c: p.c }); render(); say(`${s.n} moved. Tap it to turn it, or Start the battle.`); } else say('It doesn’t fit there.'); return; }
    const near = Math.hypot(e.clientX - d.x, e.clientY - d.y) < 24 && d.b.isConnected, b = near ? d.b : btnAt(e.clientX, e.clientY); // a small slip plays the square or button first touched
    if (b && (b === d.b || b.dataset.x != null && d.b.dataset.x != null && b.parentNode === d.b.parentNode)) handle(b); else if (b && !d.b.isConnected) handle(b); };
  WR.addEventListener('pointerdown', e => { if (e.button > 0 || pt || e.isPrimary === false) return; const b = e.target.closest && e.target.closest('button'); if (!b || !WR.contains(b) || b.disabled) return; e.preventDefault();
    try { e.target.releasePointerCapture && e.target.releasePointerCapture(e.pointerId); } catch (_) { }
    let ship = -1, off = 0; if (phase === 'place' && b.dataset.x != null && b.closest('#sbMe')) { const x = +b.dataset.x, i = occ(mine)[x] - 1; if (i >= 0) { ship = i; const cs = cellsOf(mine[i]); off = cs.indexOf(x); } }
    pt = { id: e.pointerId, b, x: e.clientX, y: e.clientY, moved: false, ov: b, ship, off }; b.classList.add('tdov');
    window.addEventListener('pointermove', pmv, { passive: false }); window.addEventListener('pointerup', pup); window.addEventListener('pointercancel', pup); });
  WR.addEventListener('click', e => { if (e.detail !== 0 && e.target.closest && e.target.closest('button')) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  WR.addEventListener('contextmenu', e => e.preventDefault());
  function rotate(i) { const s = mine[i]; const opts = [[s.r, s.c], [s.r, s.c - s.len + 1], [s.r - s.len + 1, s.c]];
    for (const [r, c] of opts) if (canPlace(mine, i, Math.max(0, r), Math.max(0, c), !s.v)) { Object.assign(s, { r: Math.max(0, r), c: Math.max(0, c), v: !s.v }); render(); say(`${s.n} turned.`); return; }
    for (let r = 0; r < S; r++) for (let c = 0; c < S; c++) if (canPlace(mine, i, r, c, !s.v) && Math.abs(r - s.r) + Math.abs(c - s.c) < 4) { Object.assign(s, { r, c, v: !s.v }); render(); say(`${s.n} turned.`); return; }
    say('No room to turn it there. Move it first.'); }
  render(); say('Place your fleet: tap a boat to turn or move it, or shuffle. Then start the battle.');
  stage._sb = { get state() { return { phase, mine, theirs, myView, cpuView, done, busy, shots }; }, densityShot, pickShot, leftOf, cellsOf };
  return { destroy() { done = true; timers.forEach(clearTimeout); pt = null; offPt(); } };
}

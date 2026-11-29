// Tile Rummy: number tiles 1-13 in four colors (two of each) plus two jokers. Make runs and groups, with an initial meld,
// against 1-3 computer players. Tap tiles to select them, then tap + on a set or "New set". Original tiles and names.
const COL = ['#017785', '#0d1517', '#6b787b', '#3fb8c6'], CN = ['teal', 'black', 'stone', 'pool'], NAMES0 = ['Relaxtay 1', 'Relaxtay 2', 'Relaxtay 3'];
const MARK = ['<circle cx="12" cy="12" r="6"/>', '<path d="M12 19C6 15 4 12 4 9.5 4 7.6 5.5 6 7.5 6c1.9 0 3.4 1.2 4.5 2.7C13.1 7.2 14.6 6 16.5 6 18.5 6 20 7.6 20 9.5 20 12 18 15 12 19z"/>', '<circle cx="12" cy="12" r="4.5"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2 2M16.4 16.4l2 2M18.4 5.6l-2 2M7.6 16.4l-2 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>', '<path d="M12 4l7 8-7 8-7-8z"/>'];
export const TILES = []; for (let c = 0; c < 4; c++) for (let k = 0; k < 2; k++) for (let n = 1; n <= 13; n++) TILES.push({ id: TILES.length, c, n, j: false }); TILES.push({ id: 104, c: -1, n: 0, j: true }, { id: 105, c: -1, n: 0, j: true });
const T = id => TILES[id], clone = o => JSON.parse(JSON.stringify(o));
export function analyze(ids) {
  const ts = ids.map(T), J = ts.filter(t => t.j).length, R = ts.filter(t => !t.j), n = ts.length; if (n < 3 || !R.length) return { ok: false };
  let best = null;
  if (n <= 4 && R.every(t => t.n === R[0].n) && new Set(R.map(t => t.c)).size === R.length) best = { ok: true, kind: 'group', val: R[0].n * n, order: [...R.sort((a, b) => a.c - b.c).map(t => t.id), ...ts.filter(t => t.j).map(t => t.id)] };
  if (R.every(t => t.c === R[0].c) && new Set(R.map(t => t.n)).size === R.length) {
    const S = [...R].sort((a, b) => a.n - b.n), lo0 = S[0].n, hi0 = S[S.length - 1].n, gaps = hi0 - lo0 + 1 - S.length;
    if (gaps <= J) { let extra = J - gaps, hi = Math.min(13, hi0 + extra); extra -= hi - hi0; const lo = lo0 - extra;
      if (lo >= 1) { const jk = ts.filter(t => t.j).map(t => t.id), order = []; let val = 0; for (let x = lo; x <= hi; x++) { const t = S.find(s => s.n === x); order.push(t ? t.id : jk.pop()); val += x; }
        if (!best || val > best.val) best = { ok: true, kind: 'run', val, order, lo, hi }; } }
  }
  return best || { ok: false };
}
export const rackValue = ids => ids.reduce((s, id) => s + (T(id).j ? 30 : T(id).n), 0);
// all sets that can be made from a bag of tiles
export function cands(ids) {
  const out = [], jk = ids.filter(id => T(id).j), by = {}; ids.forEach(id => { const t = T(id); if (!t.j) { const k = t.c * 20 + t.n; (by[k] = by[k] || []).push(id); } });
  const has = (c, n) => by[c * 20 + n] && by[c * 20 + n][0];
  for (let n = 1; n <= 13; n++) { const cs = [0, 1, 2, 3].map(c => has(c, n)).filter(x => x != null);
    for (let m = 1; m < 1 << cs.length; m++) { const sub = cs.filter((_, i) => m & (1 << i)), b = sub.length; if (b < 2) continue;
      if (b >= 3) out.push(sub); for (let j = 1; j <= jk.length && b + j <= 4; j++) if (b + j >= 3) out.push([...sub, ...jk.slice(0, j)]); } }
  for (let c = 0; c < 4; c++) for (let s = 1; s <= 11; s++) { let miss = 0; const got = [];
    for (let e = s; e <= 13; e++) { const id = has(c, e); if (id == null) miss++; else got.push(id); if (miss > jk.length) break; if (e - s >= 2 && got.length >= 2 && has(c, s) != null) out.push([...got, ...jk.slice(0, miss)]); } }
  return out;
}
function bestCombo(ids, score, K = 6, depth = 5) {
  let best = { sets: [], sc: 0 }, nodes = 0;
  (function go(rem, sets, sc, d) {
    if (sc > best.sc) best = { sets: sets.slice(), sc }; if (d >= depth || ++nodes > 4000) return;
    const cs = cands(rem).map(s => ({ s, v: score(s) })).sort((a, b) => b.v - a.v).slice(0, K);
    for (const { s, v } of cs) { const r = rem.slice(); s.forEach(id => r.splice(r.indexOf(id), 1)); sets.push(s); go(r, sets, sc + v, d + 1); sets.pop(); }
  })(ids, [], 0, 0);
  return best;
}
// state helpers
export function move(st, p, sel, to) {
  sel = sel.slice(); const rack = st.racks[p];
  for (const id of sel) { const i = rack.indexOf(id); if (i >= 0) rack.splice(i, 1); else for (const s of st.table) { const k = s.ids.indexOf(id); if (k >= 0) { s.ids.splice(k, 1); break; } } }
  if (to === 'rack') rack.push(...sel);
  else if (to === 'new') st.table.push({ sid: st.nextSid++, ids: sel });
  else { const s = st.table.find(x => x.sid === to); if (s) s.ids.push(...sel); else st.table.push({ sid: st.nextSid++, ids: sel }); }
  st.table = st.table.filter(s => s.ids.length);
}
export function aiPlan(st0, p, need) {
  const st = clone(st0), ops = [], op = (sel, to) => { ops.push({ sel, to }); move(st, p, sel, to); };
  if (!st.melded[p]) {
    const b = bestCombo(st.racks[p], s => analyze(s).val, 6, 5); const tot = b.sets.reduce((a, s) => a + analyze(s).val, 0);
    if (tot < need) return []; b.sets.forEach(s => op(s, 'new')); return ops;
  }
  const jPen = s => s.filter(id => T(id).j).length * .8;
  for (let loop = 0; loop < 12 && st.racks[p].length; loop++) {
    let changed = false; const rack = st.racks[p];
    const b = bestCombo(rack, s => s.length - jPen(s) + (s.length === rack.length ? 50 : 0), 5, 4);
    for (const s of b.sets) { if (s.length - jPen(s) > 1.5 || s.length === st.racks[p].length) { op(s, 'new'); changed = true; } }
    for (const id of st.racks[p].slice()) { if (T(id).j && st.racks[p].length > 1) continue;
      for (const s of st.table) if (analyze([...s.ids, id]).ok) { op([id], s.sid); changed = true; break; } }
    if (!changed && st.racks[p].length) {   // borrow spare tiles from table sets to build a new set with rack tiles
      const spare = []; st.table.forEach(s => { if (s.ids.length < 4) return; const a = analyze(s.ids);
        const o = a.order || s.ids; [[o[0]], [o[o.length - 1]], [o[0], o[1]], [o[o.length - 2], o[o.length - 1]]].forEach(ch => { if (ch.length < s.ids.length - 2 && analyze(s.ids.filter(x => !ch.includes(x))).ok) spare.push({ sid: s.sid, ch }); });
        if (a.kind === 'group') s.ids.forEach(x => spare.push({ sid: s.sid, ch: [x] })); });
      const R = st.racks[p].filter(id => !T(id).j); let done = false;
      for (let i = 0; i < R.length && !done; i++) {
        for (const sp of spare) { for (const extra of [[], ...R.filter((_, k) => k > i).map(x => [x])]) { const s = [R[i], ...extra, ...sp.ch]; if (s.length >= 3 && analyze(s).ok) { op(s, 'new'); done = true; break; } } if (done) break; }
        if (!done) for (let x = 0; x < spare.length && !done; x++) for (let y = x + 1; y < spare.length && !done; y++) { if (spare[x].sid === spare[y].sid || spare[x].ch.length > 1 || spare[y].ch.length > 1) continue; const s = [R[i], ...spare[x].ch, ...spare[y].ch]; if (analyze(s).ok) { op(s, 'new'); done = true; } }
      }
      changed = done;
    }
    if (!changed) break;
  }
  if (!st.table.every(s => analyze(s.ids).ok) || st.racks[p].length === st0.racks[p].length) return [];
  return ops;
}
export function newGame(nOpp, hand = 14) {
  const pool = TILES.map(t => t.id); for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  const racks = Array.from({ length: nOpp + 1 }, () => pool.splice(0, hand));
  return { racks, table: [], pool, melded: racks.map(() => false), cur: 0, nextSid: 1, passes: 0 };
}
const tileHtml = (id, cls = '') => { const t = T(id); return `<button class="tr-t ${cls}" data-id="${id}" aria-label="${t.j ? 'joker' : CN[t.c] + ' ' + t.n}">${t.j ? `<b style="color:#0d1517">★</b><i style="color:#017785"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3L4 20h16z"/></svg></i>` : `<b style="color:${COL[t.c]}">${t.n}</b><i style="color:${COL[t.c]}"><svg viewBox="0 0 24 24" fill="currentColor">${MARK[t.c]}</svg></i>`}</button>`; };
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
  if (ctx.variant.friend) return mountFriend(stage, ctx);   // rummy2p-20261108: two-device Play with a friend
  const v = ctx.variant, nOpp = v.opp || 1, NAMES = nOpp > 1 ? NAMES0 : ['Relaxtay'], need = v.meld || 30; let st = newGame(nOpp, v.hand || 14), sel = [], snap = null, done = false, timer = null, fresh = null, cpuHi = [];
  stage.innerHTML = `<style>
  .tr{--tw:min(calc((100vw - 60px)/10),48px);user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}.tr-t *,.tr-plus *{pointer-events:none}.tr-t,.tr-plus,#trN{touch-action:none}.tr-rack{touch-action:none}.tr-tab{touch-action:pan-y}.tr-t.tdsrc{opacity:.35}.tr-set.tdov,.tr-rack.tdov,.tr-tab.tdov{box-shadow:inset 0 0 0 3px #fff,inset 0 0 0 5px #017785}.tr-t.tdov{outline:3px solid #017785}.tr-ghost{position:fixed;left:0;top:0;pointer-events:none;z-index:90;will-change:transform;display:flex;gap:3px;filter:drop-shadow(0 8px 10px rgba(0,0,0,.35))}.tr-ghost .n{position:absolute;right:-8px;top:-8px;background:#017785;color:#fff;font:800 12px Manrope,sans-serif;border-radius:99px;min-width:22px;height:22px;display:grid;place-items:center}.tr-ctl .btn{min-height:44px}
  .tr-opp{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 10px}.tr-opp div{display:flex;align-items:center;gap:6px;background:var(--t50);border-radius:12px;padding:5px 10px;font-weight:800;font-size:13.5px;color:var(--ink2);border:2px solid transparent}
  .tr-opp div.on{border-color:var(--brand);background:#fff}.tr-opp small{font-weight:700;color:var(--muted)}.tr-opp em{font-style:normal;font-size:10px;font-weight:800;background:var(--brand);color:#fff;border-radius:99px;width:16px;height:16px;display:grid;place-items:center}
  .tr-tab{min-height:calc(var(--tw)*3);max-height:max(150px,calc(100vh - 480px));overflow:auto;border-radius:20px;background:url(/play-preview/img/logo.png) right 14px bottom 10px/104px auto no-repeat,radial-gradient(120% 100% at 50% 0%,#e9f6f7,#cfe9ec);box-shadow:inset 0 0 0 1px var(--t200);padding:10px;display:flex;flex-wrap:wrap;gap:8px;align-content:flex-start}
  .tr-set{display:flex;gap:3px;align-items:center;padding:5px;border-radius:12px;background:rgba(255,255,255,.55);box-shadow:inset 0 0 0 1.5px rgba(1,119,133,.15)}
  .tr-set.bad{box-shadow:inset 0 0 0 2px #c4323a;background:rgba(196,50,58,.12)}
  .tr-t{position:relative;width:var(--tw);height:calc(var(--tw)*1.32);border:0;border-radius:calc(var(--tw)*.16);background:linear-gradient(170deg,#fff 55%,#f2f6f6);box-shadow:0 2px 0 #b9d3d6,0 3px 6px rgba(1,75,84,.18);padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;cursor:pointer;transition:transform .12s;-webkit-tap-highlight-color:transparent}
  .tr-t b{font-size:calc(var(--tw)*.5);line-height:1;font-weight:800}.tr-t i{width:calc(var(--tw)*.32);height:calc(var(--tw)*.32);display:block}.tr-t i svg{width:100%;height:100%}
  .tr-t.sel{transform:translateY(-5px);box-shadow:0 0 0 3px var(--brand),0 8px 14px rgba(1,75,84,.3)}
  .tr-t.mine::after{content:'';position:absolute;top:3px;right:3px;width:6px;height:6px;border-radius:50%;background:var(--brand)}
  .tr-t.fresh{box-shadow:0 0 0 3px #7fd0d8,0 3px 6px rgba(1,75,84,.18)}.tr-t.cpu{box-shadow:0 0 0 2.5px #0d1517,0 3px 6px rgba(1,75,84,.18)}
  .tr-plus,.tr-new{border:2px dashed var(--brand);background:rgba(255,255,255,.7);color:var(--brand-d);font-weight:800;border-radius:10px;cursor:pointer}
  .tr-plus{width:calc(var(--tw)*.8);height:calc(var(--tw)*1.32);font-size:22px}.tr-new{height:calc(var(--tw)*1.32 + 10px);padding:0 14px;font-size:14px}
  .tr-ctl{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0}.tr-ctl .k{margin-left:auto;font-weight:700;color:var(--muted);font-size:13.5px}
  .tr-rack{border-radius:18px;background:linear-gradient(180deg,#0b7f8c,#015f69);padding:10px;display:flex;flex-wrap:wrap;gap:5px;min-height:calc(var(--tw)*1.32 + 20px);align-content:flex-start}
  .tr-empty{color:var(--muted);font-weight:700;font-size:14px;padding:8px}
  @media (min-width:900px){.tr{--tw:46px}.tr-tab{max-height:none}}
  @media (max-width:600px){.tr-tab .tr-t{width:calc(var(--tw)*.9);height:calc(var(--tw)*1.19)}.tr-tab{gap:6px;padding:8px}.tr-set{gap:2px;padding:4px}.tr-opp{gap:6px}}
  </style><div class="tr"><div class="tr-opp" id="trO"></div><div class="tr-tab" id="trT"></div>
  <div class="tr-ctl"><button class="btn sm line" id="trU">Undo turn</button><button class="btn sm ghost" id="trD">Draw</button><button class="btn sm" id="trK">Done</button><button class="btn sm line" id="trS1" aria-label="Sort by number">7 7 7</button><button class="btn sm line" id="trS2" aria-label="Sort by color">1 2 3</button><span class="k" id="trP"></span></div>
  <div class="tr-rack" id="trR"></div></div>`;
  const $ = s => stage.querySelector(s);
  const played = () => snap ? snap.rack.filter(id => !st.racks[0].includes(id)) : [];
  const canPick = id => { if (st.cur !== 0 || done) return false; if (st.racks[0].includes(id)) return true; return st.melded[0] || played().includes(id); };
  function render() {
    $('#trO').innerHTML = st.racks.slice(1).map((r, i) => `<div class="${st.cur === i + 1 ? 'on' : ''}">${NAMES[i]} <small>${r.length} tiles</small>${st.melded[i + 1] ? '<em title="melded" aria-label="melded">✓</em>' : ''}</div>`).join('');
    const mine = played(); const plus = sel.length && st.cur === 0;
    $('#trT').innerHTML = (st.table.length ? '' : `<span class="tr-empty">The table is empty. ${st.melded[0] ? '' : `Your first play must be new sets worth ${need}+ points.`}</span>`) + st.table.map(s => { const a = analyze(s.ids), o = a.ok ? a.order : s.ids;
      return `<div class="tr-set ${a.ok ? '' : 'bad'}" data-sid="${s.sid}">${o.map(id => tileHtml(id, (sel.includes(id) ? 'sel ' : '') + (mine.includes(id) ? 'mine ' : '') + (cpuHi.includes(id) ? 'cpu' : ''))).join('')}${plus && (st.melded[0] || !snap.table.some(x => x.sid === s.sid)) ? `<button class="tr-plus" data-sid="${s.sid}" aria-label="Add to this set">+</button>` : ''}</div>`; }).join('') + (plus ? `<button class="tr-new" id="trN">+ New set</button>` : '');
    $('#trR').innerHTML = st.racks[0].map(id => tileHtml(id, (sel.includes(id) ? 'sel ' : '') + (id === fresh ? 'fresh' : ''))).join('') || '<span class="tr-empty" style="color:#fff">Rack empty</span>';
    const my = st.cur === 0 && !done; $('#trU').disabled = !my || !snap || !mine.length && JSON.stringify(st.table) === JSON.stringify(snap.table); $('#trD').disabled = !my; $('#trK').disabled = !my || !mine.length;
    $('#trP').textContent = `Pool ${st.pool.length}`;
    if (my) { if (!st.melded[0]) { const v0 = newSetsValue(); ctx.status(sel.length ? 'Tap + New set to lay them down.' : mine.length ? `Initial meld: ${v0} of ${need} points${st.table.some(s => !analyze(s.ids).ok) ? ' · fix the red set' : ''}. Tap Done when ready.` : `Your turn. Put down new sets worth ${need}+ points from your rack, or Draw.`); }
      else ctx.status(mine.length ? (st.table.every(s => analyze(s.ids).ok) ? `${mine.length} tile${mine.length > 1 ? 's' : ''} played. Tap Done, or keep going.` : 'Some sets are not valid yet (red). Fix them or Undo turn.') : sel.length ? 'Tap + on a set, or + New set.' : 'Your turn. Select tiles, then tap + on a set or + New set. Or Draw.'); }
  }
  const newSetsValue = () => { const old = new Set(snap.table.map(s => s.sid)); return st.table.filter(s => !old.has(s.sid)).reduce((a, s) => a + (analyze(s.ids).val || 0), 0); };
  function startTurn() {
    if (done) return; snap = { table: clone(st.table), rack: st.racks[st.cur].slice() }; sel = [];
    if (st.cur === 0) { render(); return; }
    render(); ctx.status(`${NAMES[st.cur - 1]} is thinking…`); timer = setTimeout(cpuTurn, 700);
  }
  function draw(p) { if (st.pool.length) { const id = st.pool.pop(); st.racks[p].push(id); st.passes = 0; return id; } st.passes++; return null; }
  function next() {
    if (done) return; if (!st.pool.length && st.passes >= st.racks.length) return finishCount();
    st.cur = (st.cur + 1) % st.racks.length; startTurn();
  }
  function cpuTurn() {
    if (done) return; const p = st.cur, ops = aiPlan(st, p, need), before = st.racks[p].length;
    if (ops.length) { ops.forEach(o => move(st, p, o.sel, o.to)); st.melded[p] = true; st.passes = 0; cpuHi = ops.flatMap(o => o.sel);
      const n = before - st.racks[p].length; ctx.status(`${NAMES[p - 1]} played ${n} tile${n > 1 ? 's' : ''}.`);
      if (!st.racks[p].length) { done = true; render(); return setTimeout(() => ctx.lose({ title: `${NAMES[p - 1]} went out`, text: `${NAMES[p - 1]} played every tile first. You had ${st.racks[0].length} tile${st.racks[0].length === 1 ? '' : 's'} left.` }), 900); }
    } else { cpuHi = []; draw(p); }
    render(); timer = setTimeout(next, ops.length ? 1100 : 450);
  }
  function finishCount() {
    done = true; const vals = st.racks.map(rackValue), me = vals[0], low = Math.min(...vals.slice(1)); render();
    if (me < low) ctx.win({ score: vals.slice(1).reduce((a, b) => a + b, 0) - me, text: `The pool ran out. Your rack was the lowest at ${me} points.` });
    else ctx.lose({ title: 'Pool ran out', text: `The pool ran out and your rack (${me} points) was not the lowest (${low}).` });
  }
  function tapTile(id) {
    if (!canPick(id)) { if (st.cur === 0 && !done && !st.melded[0]) ctx.status(`Table tiles unlock after your initial meld of ${need} points.`); return; }
    fresh = null; sel = sel.includes(id) ? sel.filter(x => x !== id) : [...sel, id]; render();
  }
  function moveSel(to) { if (!sel.length) return; move(st, 0, sel, to); sel = []; render(); }
  // Touch: tiles, + and New set act on the first touch (a small slip still counts). Drag a tile (with any other selected tiles)
  // onto a set to add it, onto an empty part of the table for a new set, or back onto your rack.
  const ROOT = stage.querySelector('.tr'), RK = $('#trR'), TB = $('#trT'); let pd = null;
  const allowSet = sid => st.melded[0] || !snap.table.some(x => x.sid === sid);
  const backToRack = () => { const back = sel.filter(id => snap.rack.includes(id) && !st.racks[0].includes(id)); if (back.length) { move(st, 0, back, 'rack'); sel = []; render(); return true; } return false; };
  const zoneAt = (x, y) => { const t = document.elementFromPoint(x, y); if (!t || !t.closest || !ROOT.contains(t)) return null; const s = t.closest('.tr-set'); if (s) return s; return t.closest('#trR') || t.closest('#trT'); };
  function tapAt(el) { if (!el) return;
    if (el.classList.contains('tr-plus')) return moveSel(+el.dataset.sid);
    if (el.id === 'trN') return moveSel('new');
    if (el.classList.contains('tr-t')) return tapTile(+el.dataset.id);
    if (el.id === 'trR' && sel.length) backToRack(); }
  const hitAt = (x, y) => { const t = document.elementFromPoint(x, y); if (!t || !t.closest || !ROOT.contains(t)) return null; return t.closest('.tr-t,.tr-plus,#trN') || t.closest('#trR'); };
  const pmv = e => { if (!pd || e.pointerId !== pd.id) return; const dx = e.clientX - pd.x, dy = e.clientY - pd.y;
    if (pd.tile != null && !pd.moved && dx * dx + dy * dy > 400) { pd.moved = true;
      if (!sel.includes(pd.tile)) { sel = [pd.tile]; fresh = null; render(); }
      pd.g = document.createElement('div'); pd.g.className = 'tr ' + 'tr-ghost'; const sz = getComputedStyle(ROOT).getPropertyValue('--tw'); pd.g.style.setProperty('--tw', sz); pd.g.innerHTML = sel.slice(0, 4).map(id => tileHtml(id, 'sel')).join('') + (sel.length > 1 ? `<span class="n">${sel.length}</span>` : ''); document.body.appendChild(pd.g);
      ROOT.querySelectorAll('.tr-t').forEach(t => { if (sel.includes(+t.dataset.id)) t.classList.add('tdsrc'); }); }
    if (pd.moved) { e.preventDefault(); const w = pd.g.offsetWidth, h = pd.g.offsetHeight; pd.g.style.transform = `translate(${e.clientX - w / 2}px,${e.clientY - h * (e.pointerType === 'mouse' ? .5 : 1.1)}px)`;
      const z = zoneAt(e.clientX, e.clientY); if (z !== pd.ov) { pd.ov && pd.ov.classList.remove('tdov'); pd.ov = z; z && z.classList.add('tdov'); } }
    else if (pd.tile != null) e.preventDefault(); };
  const pend_ = () => { window.removeEventListener('pointermove', pmv); window.removeEventListener('pointerup', pup); window.removeEventListener('pointercancel', pup); };
  const pup = e => { if (!pd || e.pointerId !== pd.id) return; const d = pd; pd = null; pend_(); d.g && d.g.remove(); d.ov && d.ov.classList.remove('tdov'); ROOT.querySelectorAll('.tdsrc').forEach(t => t.classList.remove('tdsrc'));
    if (e.type === 'pointercancel' || st.cur !== 0 || done) return;
    if (!d.moved) { const el = hitAt(e.clientX, e.clientY); const same = el && (el === d.el || (d.tile != null && el.dataset && +el.dataset.id === d.tile)); tapAt(same || Math.hypot(e.clientX - d.x, e.clientY - d.y) < 24 ? (same ? el : d.el.isConnected ? d.el : (d.tile != null ? ROOT.querySelector(`.tr-t[data-id="${d.tile}"]`) : null)) : null); return; }
    const z = zoneAt(e.clientX, e.clientY); if (!z || !sel.length) return;   // dropped off the table: the tiles stay selected
    if (z.classList.contains('tr-set')) { const sid = +z.dataset.sid; if (sel.every(id => (st.table.find(s => s.sid === sid) || { ids: [] }).ids.includes(id))) return; if (!allowSet(sid)) { ctx.status(`Table sets unlock after your initial meld of ${need} points.`); return; } return moveSel(sid); }
    if (z.id === 'trT') return moveSel('new');
    if (z.id === 'trR') backToRack(); };
  ROOT.addEventListener('pointerdown', e => { if (e.button > 0 || pd || e.isPrimary === false) return; const el = e.target.closest && e.target.closest('.tr-t,.tr-plus,#trN,#trR'); if (!el || !ROOT.contains(el)) return;
    const isT = el.classList.contains('tr-t'); if (isT || el.id !== 'trR') e.preventDefault();
    try { e.target.releasePointerCapture && e.target.releasePointerCapture(e.pointerId); } catch (_) { }
    pd = { id: e.pointerId, el, tile: isT && canPick(+el.dataset.id) ? +el.dataset.id : null, x: e.clientX, y: e.clientY, moved: false, g: null, ov: null };
    window.addEventListener('pointermove', pmv, { passive: false }); window.addEventListener('pointerup', pup); window.addEventListener('pointercancel', pup); });
  ROOT.addEventListener('click', e => { if (e.detail !== 0 && e.target.closest && e.target.closest('.tr-t,.tr-plus,#trN,#trR')) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  ROOT.addEventListener('contextmenu', e => e.preventDefault());
  stage.addEventListener('click', e => {
    const pl = e.target.closest('.tr-plus'); if (pl) return moveSel(+pl.dataset.sid);
    if (e.target.closest('#trN')) return moveSel('new');
    const t = e.target.closest('.tr-t'); if (t) return tapTile(+t.dataset.id);
    if (e.target.closest('#trR') && sel.length) { const back = sel.filter(id => snap.rack.includes(id) && !st.racks[0].includes(id)); if (back.length) { move(st, 0, back, 'rack'); sel = []; render(); } }
  });
  $('#trU').onclick = () => { if (st.cur || done) return; st.table = clone(snap.table); st.racks[0] = snap.rack.slice(); sel = []; render(); };
  $('#trD').onclick = () => { if (st.cur || done) return; st.table = clone(snap.table); st.racks[0] = snap.rack.slice(); sel = []; const id = draw(0); fresh = id; cpuHi = []; render(); ctx.status(id == null ? 'The pool is empty. You pass.' : 'You drew a tile.'); timer = setTimeout(next, 500); };
  $('#trK').onclick = () => {
    if (st.cur || done) return; const mine = played();
    if (!mine.length) return ctx.status('Play at least one tile, or Draw.');
    if (!st.table.every(s => analyze(s.ids).ok)) return ctx.status('Every set on the table must be a run (same color, in a row) or a group (same number, different colors), 3 tiles or more.');
    if (!st.melded[0]) { const old = new Set(snap.table.map(s => s.sid)), oldOk = snap.table.every(s => JSON.stringify(st.table.find(x => x.sid === s.sid)?.ids || []) === JSON.stringify(s.ids));
      const val = newSetsValue(); if (!oldOk || st.table.filter(s => !old.has(s.sid)).some(s => s.ids.some(id => !snap.rack.includes(id)))) return ctx.status('For your first play, only make new sets from your own tiles.');
      if (val < need) return ctx.status(`Your first play needs ${need} points; these sets are worth ${val}. Add more, or Undo turn and Draw.`); }
    st.melded[0] = true; st.passes = 0; sel = []; fresh = null;
    if (!st.racks[0].length) { done = true; render(); const sc = st.racks.slice(1).reduce((a, r) => a + rackValue(r), 0); ctx.status('You went out!'); return ctx.win({ score: sc, text: `You played every tile first. Relaxtay was left holding ${sc} points.` }); }
    render(); ctx.status('Nice play.'); timer = setTimeout(next, 350);
  };
  $('#trS1').onclick = () => { st.racks[0].sort((a, b) => (T(a).j - T(b).j) || T(a).n - T(b).n || T(a).c - T(b).c); render(); };
  $('#trS2').onclick = () => { st.racks[0].sort((a, b) => (T(a).j - T(b).j) || T(a).c - T(b).c || T(a).n - T(b).n); render(); };
  tapUp(stage.querySelector('.tr-ctl'), 'button', (e, b) => { if (!b.disabled && b.onclick) b.onclick(); });
  st.racks[0].sort((a, b) => (T(a).j - T(b).j) || T(a).c - T(b).c || T(a).n - T(b).n);
  startTurn();
  stage._tilerummy = { st: () => st, analyze, aiPlan: () => aiPlan(st, 0, need), snap: () => snap };
  return { destroy() { done = true; clearTimeout(timer); if (pd && pd.g) pd.g.remove(); pd = null; pend_(); } };
}

// ---------- Play with a friend: 2-4 people, each on their own iPad or phone (rummy2p-20261108) ----------
// The server (rooms.mjs + rooms-tilerummy.mjs) deals, keeps every rack private and checks each Done, so the rules match
// the computer game. While it is your turn you move tiles here as usual; the others see the table change live.
function mountFriend(stage, ctx) {
  const q = (import.meta.url.split('?')[1] || ''), V = new URLSearchParams(q).get('v') || '';
  stage.innerHTML = `<div id="trLobby"></div><div id="trGame" style="display:none"></div>`;
  const LB = stage.querySelector('#trLobby'), GM = stage.querySelector('#trGame');
  let client = null, L = null, G = null, dead = false;
  import('/play-preview/rooms.js' + (V ? '?v=' + V : '')).then(RM => {
    if (dead) return; client = RM.roomClient('tilerummy');
    L = RM.lobby(LB, client, { game: 'tilerummy', gameName: 'Tile Rummy', sizes: [2, 3, 4], variant: ctx.variant.id, status: ctx.status });
    client.on(r => {
      if (dead) return;
      const inGame = r && r.ok && (r.role === 'host' || r.role === 'player') && (r.status === 'playing' || r.status === 'over');
      if (inGame) { if (!G) { L.hide(); GM.style.display = ''; G = friendGame(GM, ctx, client, RM); } G.update(r); }
      else { if (G) { G.destroy(); G = null; GM.style.display = 'none'; GM.innerHTML = ''; } L.show(); L.draw(r); }
    });
    client.resume();
  }).catch(e => { console.error(e); LB.innerHTML = '<p class="empty">Couldn’t load. Check the connection and tap New game.</p>'; });
  stage._tilerummy = { friend: () => ({ client, game: G }) };
  return { destroy() { dead = true; G && G.destroy(); client && client.stop(); } };
}
function friendGame(stage, ctx, client, RM) {
  let room = null, v = null, seat = 0, st = { racks: [[]], table: [], nextSid: 1e5 }, snap = null, sel = [], fresh = null, oppHi = [], myTurn = false, localTurn = 0, order = [], busy = false, draftT = null, leaveArm = 0, lastMsgTurn = 0;
  stage.innerHTML = `<style>
  .tr{--tw:min(calc((100vw - 60px)/10),48px);user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}.tr-t *,.tr-plus *{pointer-events:none}.tr-t,.tr-plus,#trN{touch-action:none}.tr-rack{touch-action:none}.tr-tab{touch-action:pan-y}.tr-t.tdsrc{opacity:.35}.tr-set.tdov,.tr-rack.tdov,.tr-tab.tdov{box-shadow:inset 0 0 0 3px #fff,inset 0 0 0 5px #017785}.tr-ghost{position:fixed;left:0;top:0;pointer-events:none;z-index:90;will-change:transform;display:flex;gap:3px;filter:drop-shadow(0 8px 10px rgba(0,0,0,.35))}.tr-ghost .n{position:absolute;right:-8px;top:-8px;background:#017785;color:#fff;font:800 12px Manrope,sans-serif;border-radius:99px;min-width:22px;height:22px;display:grid;place-items:center}.tr-ctl .btn{min-height:44px}
  .tr-opp{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 10px;align-items:center}.tr-opp>div{display:flex;align-items:center;gap:6px;background:var(--t50);border-radius:12px;padding:6px 10px;font-weight:800;font-size:13.5px;color:var(--ink2);border:2px solid transparent}
  .tr-opp>div.on{border-color:var(--brand);background:#fff;box-shadow:0 4px 12px rgba(1,119,133,.18)}.tr-opp small{font-weight:700;color:var(--muted)}.tr-opp em{font-style:normal;font-size:10px;font-weight:800;background:var(--brand);color:#fff;border-radius:99px;width:16px;height:16px;display:grid;place-items:center}
  .tr-opp .off{width:8px;height:8px;border-radius:50%;background:#c9d3d4}.tr-opp .onl{width:8px;height:8px;border-radius:50%;background:#2bb673}.tr-opp .room{margin-left:auto;background:none;padding:0;gap:8px;font-weight:700;color:var(--muted);font-size:12.5px}
  .tr-tab{position:relative;min-height:calc(var(--tw)*3);max-height:max(150px,calc(100vh - 500px));overflow:auto;border-radius:20px;background:url(/play-preview/img/logo.png) right 14px bottom 10px/104px auto no-repeat,radial-gradient(120% 100% at 50% 0%,#e9f6f7,#cfe9ec);box-shadow:inset 0 0 0 1px var(--t200);padding:10px;display:flex;flex-wrap:wrap;gap:8px;align-content:flex-start}
  .tr-tab.live{box-shadow:inset 0 0 0 2px var(--brand)}.tr-live{position:sticky;top:0;width:100%;font-weight:800;font-size:12.5px;color:var(--brand-d);display:flex;align-items:center;gap:6px}.tr-live i{width:8px;height:8px;border-radius:50%;background:var(--brand);animation:rmPulse 1.2s infinite}
  .tr-set{display:flex;gap:3px;align-items:center;padding:5px;border-radius:12px;background:rgba(255,255,255,.55);box-shadow:inset 0 0 0 1.5px rgba(1,119,133,.15)}
  .tr-set.bad{box-shadow:inset 0 0 0 2px #c4323a;background:rgba(196,50,58,.12)}
  .tr-t{position:relative;width:var(--tw);height:calc(var(--tw)*1.32);border:0;border-radius:calc(var(--tw)*.16);background:linear-gradient(170deg,#fff 55%,#f2f6f6);box-shadow:0 2px 0 #b9d3d6,0 3px 6px rgba(1,75,84,.18);padding:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;cursor:pointer;transition:transform .12s;-webkit-tap-highlight-color:transparent}
  .tr-t b{font-size:calc(var(--tw)*.5);line-height:1;font-weight:800}.tr-t i{width:calc(var(--tw)*.32);height:calc(var(--tw)*.32);display:block}.tr-t i svg{width:100%;height:100%}
  .tr-t.sel{transform:translateY(-5px);box-shadow:0 0 0 3px var(--brand),0 8px 14px rgba(1,75,84,.3)}
  .tr-t.mine::after{content:'';position:absolute;top:3px;right:3px;width:6px;height:6px;border-radius:50%;background:var(--brand)}
  .tr-t.fresh{box-shadow:0 0 0 3px #7fd0d8,0 3px 6px rgba(1,75,84,.18)}.tr-t.cpu{box-shadow:0 0 0 2.5px #0d1517,0 3px 6px rgba(1,75,84,.18)}
  .tr-plus,.tr-new{border:2px dashed var(--brand);background:rgba(255,255,255,.7);color:var(--brand-d);font-weight:800;border-radius:10px;cursor:pointer}
  .tr-plus{width:calc(var(--tw)*.8);height:calc(var(--tw)*1.32);font-size:22px}.tr-new{height:calc(var(--tw)*1.32 + 10px);padding:0 14px;font-size:14px}
  .tr-ctl{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0}.tr-ctl .k{margin-left:auto;font-weight:700;color:var(--muted);font-size:13.5px}
  .tr-rack{border-radius:18px;background:linear-gradient(180deg,#0b7f8c,#015f69);padding:10px;display:flex;flex-wrap:wrap;gap:5px;min-height:calc(var(--tw)*1.32 + 20px);align-content:flex-start;position:relative}
  .tr-rack.wait{background:linear-gradient(180deg,#5d6f72,#3f4e51)}
  .tr-turn{font:400 22px Gilda,Georgia,serif;color:var(--ink);margin:0 0 8px}.tr-turn.me{color:var(--brand-d)}
  .tr-empty{color:var(--muted);font-weight:700;font-size:14px;padding:8px}
  .tr-end{position:relative;margin:0 0 12px;background:#0d1517;color:#fff;border-radius:20px;padding:20px;text-align:center;animation:rmIn .3s ease-out}.tr-end h2{font-size:30px;color:#fff;margin:4px 0}.tr-end p{margin:4px 0 12px;color:#d9eef0;font-weight:600}
  .tr-end .acts{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.tr-end .btn.line{background:transparent;color:#fff;border-color:rgba(255,255,255,.4)}.tr-end img{width:110px;filter:brightness(0) invert(1);opacity:.9}
  @media (min-width:900px){.tr{--tw:46px}.tr-tab{max-height:none}}
  @media (max-width:600px){.tr-tab .tr-t{width:calc(var(--tw)*.9);height:calc(var(--tw)*1.19)}.tr-tab{gap:6px;padding:8px}.tr-set{gap:2px;padding:4px}.tr-opp{gap:6px}.tr-turn{font-size:19px}}
  </style><div class="tr"><div id="trE"></div><div class="tr-turn" id="trW"></div><div class="tr-opp" id="trO"></div><div class="tr-tab" id="trT"></div>
  <div class="tr-ctl"><button class="btn sm line" id="trU">Undo turn</button><button class="btn sm ghost" id="trD">Draw</button><button class="btn sm" id="trK">Done</button><button class="btn sm line" id="trS1" aria-label="Sort by number">7 7 7</button><button class="btn sm line" id="trS2" aria-label="Sort by color">1 2 3</button><span class="k" id="trP"></span></div>
  <div class="tr-rack" id="trR"></div><div class="tr-ctl" style="margin-top:12px"><button class="btn sm line" id="trL">Leave game</button><span class="k" id="trC"></span></div></div>`;
  const $ = s => stage.querySelector(s), esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nm = i => (room.players.find(p => p.seat === i) || {}).name || 'Player ' + (i + 1);
  const need = () => v ? v.need : 30, melded = () => v && v.melded[seat];
  const played = () => snap ? snap.rack.filter(id => !st.racks[0].includes(id)) : [];
  const canPick = id => { if (!myTurn || busy) return false; if (st.racks[0].includes(id)) return true; return melded() || played().includes(id); };
  const newSetsValue = () => { const old = new Set(snap.table.map(s => s.sid)); return st.table.filter(s => !old.has(s.sid)).reduce((a, s) => a + (analyze(s.ids).val || 0), 0); };
  const keepOrder = rack => { order = order.filter(id => rack.includes(id)); rack.forEach(id => { if (!order.includes(id)) order.push(id); }); return order.slice(); };
  function sendDraft(clear) { clearTimeout(draftT); draftT = setTimeout(() => { if (!myTurn) return; client.act({ type: 'draft', table: clear ? null : st.table.map(s => ({ sid: s.sid, ids: s.ids })) }); }, clear ? 0 : 250); }
  function render() {
    if (!v) return; const over = room.status === 'over';
    $('#trW').className = 'tr-turn' + (myTurn ? ' me' : ''); $('#trW').textContent = over ? 'Game over' : myTurn ? 'Your turn' : `${nm(v.cur)}’s turn`;
    $('#trO').innerHTML = room.players.map(p => `<div class="${v.cur === p.seat && !over ? 'on' : ''}"><span class="${p.online || p.you ? 'onl' : 'off'}" title="${p.online || p.you ? 'connected' : 'not connected'}"></span>${esc(p.you ? 'You' : p.name)} <small>${v.counts[p.seat]} tiles${p.left ? ' · left' : ''}</small>${v.melded[p.seat] ? '<em title="melded" aria-label="melded">✓</em>' : ''}</div>`).join('') + `<div class="room">Game ${esc(room.code)}</div>`;
    const mine = played(), plus = sel.length && myTurn, other = !myTurn && v.draft;
    const T = $('#trT'); T.classList.toggle('live', !!other);
    T.innerHTML = (other ? `<div class="tr-live"><i></i>${esc(nm(v.cur))} is moving tiles…</div>` : '') + (st.table.length ? '' : `<span class="tr-empty">The table is empty. ${myTurn && !melded() ? `Your first play must be new sets worth ${need()}+ points.` : ''}</span>`) + st.table.map(s => { const a = analyze(s.ids), o = a.ok ? a.order : s.ids;
      return `<div class="tr-set ${a.ok ? '' : 'bad'}" data-sid="${s.sid}">${o.map(id => tileHtml(id, (sel.includes(id) ? 'sel ' : '') + (mine.includes(id) ? 'mine ' : '') + (oppHi.includes(id) ? 'cpu' : ''))).join('')}${plus && (melded() || !snap.table.some(x => x.sid === s.sid)) ? `<button class="tr-plus" data-sid="${s.sid}" aria-label="Add to this set">+</button>` : ''}</div>`; }).join('') + (plus ? `<button class="tr-new" id="trN">+ New set</button>` : '');
    $('#trR').classList.toggle('wait', !myTurn);
    $('#trR').innerHTML = st.racks[0].map(id => tileHtml(id, (sel.includes(id) ? 'sel ' : '') + (id === fresh ? 'fresh' : ''))).join('') || '<span class="tr-empty" style="color:#fff">Rack empty</span>';
    const my = myTurn && !busy; $('#trU').disabled = !my || !snap || !mine.length && JSON.stringify(st.table) === JSON.stringify(snap.table); $('#trD').disabled = !my; $('#trK').disabled = !my || !mine.length;
    $('#trP').textContent = `Pool ${v.pool}`; $('#trC').textContent = over ? '' : room.players.some(p => !p.you && !p.online && !p.left) ? 'Waiting for your friend to reconnect…' : 'Just for fun · no points';
    if (myTurn && !over) { if (!melded()) { const v0 = newSetsValue(); ctx.status(sel.length ? 'Tap + New set to lay them down.' : mine.length ? `Initial meld: ${v0} of ${need()} points${st.table.some(s => !analyze(s.ids).ok) ? ' · fix the red set' : ''}. Tap Done when ready.` : `Your turn. Put down new sets worth ${need()}+ points from your rack, or Draw.`); }
      else ctx.status(mine.length ? (st.table.every(s => analyze(s.ids).ok) ? `${mine.length} tile${mine.length > 1 ? 's' : ''} played. Tap Done, or keep going.` : 'Some sets are not valid yet (red). Fix them or Undo turn.') : sel.length ? 'Tap + on a set, or + New set.' : 'Your turn. Select tiles, then tap + on a set or + New set. Or Draw.'); }
  }
  function endPanel() {
    const res = room.result || {}, w = res.winners || [], iWon = w.includes(seat), names = w.map(nm);
    const why = res.why === 'left' ? `${res.leaver != null ? nm(res.leaver) : 'Your friend'} left the game.` : res.why === 'pool' ? `The pool ran out. ${w.length > 1 ? 'Lowest racks' : 'Lowest rack'}: ${res.values ? w.map(i => res.values[i]).join(', ') : ''} points.` : iWon ? 'You played every tile first.' : `${names[0]} played every tile first.`;
    const here = room.players.filter(p => !p.left).length;
    $('#trE').innerHTML = `<div class="tr-end" role="status"><img src="/play-preview/img/logo.png" alt=""><h2>${iWon ? (w.length > 1 ? 'It’s a tie!' : 'You win!') : `${esc(names.join(' & '))} wins!`}</h2><p>${esc(why)}</p><div class="acts">${here >= 2 ? '<button class="btn" id="trRe">Play again</button>' : ''}<button class="btn line" id="trX">${here >= 2 ? 'Leave' : 'New game'}</button></div></div>`;
    const re = $('#trRe'); if (re) re.onclick = () => { re.disabled = true; client.rematch(); };
    $('#trX').onclick = () => client.leave();
    ctx.status(iWon ? 'You win! Just for fun, no points.' : `${names.join(' & ')} wins.`);
  }
  function update(r) {
    room = r; v = r.view; if (!v) return; seat = r.seat;
    const wasMine = myTurn; myTurn = r.status === 'playing' && v.cur === seat;
    if (r.status === 'over') { myTurn = false; st.table = (v.table || []).map(s => ({ sid: s.sid, ids: s.ids.slice() })); st.racks[0] = keepOrder(v.rack); snap = null; sel = []; render(); endPanel(); return; }
    $('#trE').innerHTML = '';
    if (v.turn !== lastMsgTurn) {   // what happened since the last turn
      if (lastMsgTurn && v.last && v.last.seat !== seat) { const L = v.last; oppHi = L.kind === 'play' ? L.ids || [] : []; if (!myTurn || L.kind !== 'play') { } ctx.status(L.kind === 'play' ? `${nm(L.seat)} played ${L.ids.length} tile${L.ids.length > 1 ? 's' : ''}.` : L.kind === 'draw' ? `${nm(L.seat)} drew a tile.` : `${nm(L.seat)} passed.`); }
      else if (v.last && v.last.seat === seat) oppHi = [];
      lastMsgTurn = v.turn;
    }
    if (myTurn) {
      if (localTurn !== v.turn) { localTurn = v.turn; snap = { table: JSON.parse(JSON.stringify(v.table)), rack: v.rack.slice() }; st.table = JSON.parse(JSON.stringify(v.table)); st.racks[0] = keepOrder(v.rack); sel = [];
        if (v.draftMine) sendDraft(true);
        const was = ctx.status; render(); if (v.last && v.last.seat !== seat) { const L = v.last; ctx.status(`${L.kind === 'play' ? `${nm(L.seat)} played ${L.ids.length} tile${L.ids.length > 1 ? 's' : ''}` : L.kind === 'draw' ? `${nm(L.seat)} drew a tile` : `${nm(L.seat)} passed`}. Your turn!`); } if (!wasMine && navigator.vibrate) try { navigator.vibrate(60); } catch (e) { } return; }
      render(); return;
    }
    snap = null; sel = []; st.table = JSON.parse(JSON.stringify(v.draft || v.table)); st.racks[0] = keepOrder(v.rack); render();
    if (v.last && v.last.seat === seat) ctx.status(`${v.last.kind === 'play' ? 'Nice play.' : v.last.kind === 'draw' ? 'You drew a tile.' : 'You passed.'} Now it’s ${nm(v.cur)}’s turn.`);
    else if (!v.last) ctx.status(`${nm(v.cur)} goes first. You’ll see their tiles land on the table.`);
  }
  function tapTile(id) {
    if (!canPick(id)) { if (myTurn && !melded()) ctx.status(`Table tiles unlock after your initial meld of ${need()} points.`); else if (!myTurn) ctx.status(`Wait for your turn. It’s ${nm(v.cur)}’s turn.`); return; }
    fresh = null; sel = sel.includes(id) ? sel.filter(x => x !== id) : [...sel, id]; render();
  }
  function moveSel(to) { if (!sel.length || !myTurn) return; move(st, 0, sel, to); order = order.filter(id => st.racks[0].includes(id)).concat(st.racks[0].filter(id => !order.includes(id))); sel = []; render(); sendDraft(); }
  const ROOT = stage.querySelector('.tr'), TB = $('#trT'); let pd = null;
  const allowSet = sid => melded() || !snap.table.some(x => x.sid === sid);
  const backToRack = () => { const back = sel.filter(id => snap.rack.includes(id) && !st.racks[0].includes(id)); if (back.length) { move(st, 0, back, 'rack'); sel = []; render(); sendDraft(); return true; } return false; };
  const zoneAt = (x, y) => { const t = document.elementFromPoint(x, y); if (!t || !t.closest || !ROOT.contains(t)) return null; const s = t.closest('.tr-set'); if (s) return s; return t.closest('#trR') || t.closest('#trT'); };
  function tapAt(el) { if (!el) return;
    if (el.classList.contains('tr-plus')) return moveSel(+el.dataset.sid);
    if (el.id === 'trN') return moveSel('new');
    if (el.classList.contains('tr-t')) return tapTile(+el.dataset.id);
    if (el.id === 'trR' && sel.length && snap) backToRack(); }
  const hitAt = (x, y) => { const t = document.elementFromPoint(x, y); if (!t || !t.closest || !ROOT.contains(t)) return null; return t.closest('.tr-t,.tr-plus,#trN') || t.closest('#trR'); };
  const pmv = e => { if (!pd || e.pointerId !== pd.id) return; const dx = e.clientX - pd.x, dy = e.clientY - pd.y;
    if (pd.tile != null && !pd.moved && dx * dx + dy * dy > 400) { pd.moved = true;
      if (!sel.includes(pd.tile)) { sel = [pd.tile]; fresh = null; render(); }
      pd.g = document.createElement('div'); pd.g.className = 'tr tr-ghost'; const sz = getComputedStyle(ROOT).getPropertyValue('--tw'); pd.g.style.setProperty('--tw', sz); pd.g.innerHTML = sel.slice(0, 4).map(id => tileHtml(id, 'sel')).join('') + (sel.length > 1 ? `<span class="n">${sel.length}</span>` : ''); document.body.appendChild(pd.g);
      ROOT.querySelectorAll('.tr-t').forEach(t => { if (sel.includes(+t.dataset.id)) t.classList.add('tdsrc'); }); }
    if (pd.moved) { e.preventDefault(); const w = pd.g.offsetWidth, h = pd.g.offsetHeight; pd.g.style.transform = `translate(${e.clientX - w / 2}px,${e.clientY - h * (e.pointerType === 'mouse' ? .5 : 1.1)}px)`;
      const z = zoneAt(e.clientX, e.clientY); if (z !== pd.ov) { pd.ov && pd.ov.classList.remove('tdov'); pd.ov = z; z && z.classList.add('tdov'); } }
    else if (pd.tile != null) e.preventDefault(); };
  const pend_ = () => { window.removeEventListener('pointermove', pmv); window.removeEventListener('pointerup', pup); window.removeEventListener('pointercancel', pup); };
  const pup = e => { if (!pd || e.pointerId !== pd.id) return; const d = pd; pd = null; pend_(); d.g && d.g.remove(); d.ov && d.ov.classList.remove('tdov'); ROOT.querySelectorAll('.tdsrc').forEach(t => t.classList.remove('tdsrc'));
    if (e.type === 'pointercancel') return;
    if (!d.moved) { const el = hitAt(e.clientX, e.clientY); const same = el && (el === d.el || (d.tile != null && el.dataset && +el.dataset.id === d.tile)); tapAt(same || Math.hypot(e.clientX - d.x, e.clientY - d.y) < 24 ? (same ? el : d.el.isConnected ? d.el : (d.tile != null ? ROOT.querySelector(`.tr-t[data-id="${d.tile}"]`) : null)) : null); return; }
    if (!myTurn) return;
    const z = zoneAt(e.clientX, e.clientY); if (!z || !sel.length) return;
    if (z.classList.contains('tr-set')) { const sid = +z.dataset.sid; if (sel.every(id => (st.table.find(s => s.sid === sid) || { ids: [] }).ids.includes(id))) return; if (!allowSet(sid)) { ctx.status(`Table sets unlock after your initial meld of ${need()} points.`); return; } return moveSel(sid); }
    if (z.id === 'trT') return moveSel('new');
    if (z.id === 'trR') backToRack(); };
  ROOT.addEventListener('pointerdown', e => { if (e.button > 0 || pd || e.isPrimary === false) return; const el = e.target.closest && e.target.closest('.tr-t,.tr-plus,#trN,#trR'); if (!el || !ROOT.contains(el)) return;
    const isT = el.classList.contains('tr-t'); if (isT || el.id !== 'trR') e.preventDefault();
    try { e.target.releasePointerCapture && e.target.releasePointerCapture(e.pointerId); } catch (_) { }
    pd = { id: e.pointerId, el, tile: isT && canPick(+el.dataset.id) ? +el.dataset.id : null, x: e.clientX, y: e.clientY, moved: false, g: null, ov: null };
    window.addEventListener('pointermove', pmv, { passive: false }); window.addEventListener('pointerup', pup); window.addEventListener('pointercancel', pup); });
  ROOT.addEventListener('click', e => { if (e.detail !== 0 && e.target.closest && e.target.closest('.tr-t,.tr-plus,#trN,#trR')) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  ROOT.addEventListener('contextmenu', e => e.preventDefault());
  stage.addEventListener('click', e => {
    const pl = e.target.closest('.tr-plus'); if (pl) return moveSel(+pl.dataset.sid);
    if (e.target.closest('#trN')) return moveSel('new');
    const t = e.target.closest('.tr-t'); if (t) return tapTile(+t.dataset.id);
    if (e.target.closest('#trR') && sel.length && snap) backToRack();
  });
  $('#trU').onclick = () => { if (!myTurn || busy || !snap) return; st.table = JSON.parse(JSON.stringify(snap.table)); st.racks[0] = keepOrder(snap.rack); sel = []; render(); sendDraft(true); };
  $('#trD').onclick = async () => { if (!myTurn || busy) return; busy = true; clearTimeout(draftT); st.table = JSON.parse(JSON.stringify(snap.table)); st.racks[0] = keepOrder(snap.rack); sel = []; render();
    const before = snap.rack.slice(), r = await client.act({ type: 'draw' }); busy = false;
    if (!r.ok) { ctx.status(r.msg || 'Could not draw. Try again.'); render(); return; }
    const nv = r.room && r.room.view, got = nv ? nv.rack.filter(id => !before.includes(id)) : []; fresh = got[0] != null ? got[0] : null; render(); ctx.status(`${fresh == null ? 'The pool is empty. You pass.' : 'You drew a tile.'} Now it’s ${nm(v.cur)}’s turn.`); };
  $('#trK').onclick = async () => {
    if (!myTurn || busy) return; const mine = played();
    if (!mine.length) return ctx.status('Play at least one tile, or Draw.');
    if (!st.table.every(s => analyze(s.ids).ok)) return ctx.status('Every set on the table must be a run (same color, in a row) or a group (same number, different colors), 3 tiles or more.');
    if (!melded()) { const old = new Set(snap.table.map(s => s.sid)), oldOk = snap.table.every(s => JSON.stringify(st.table.find(x => x.sid === s.sid)?.ids || []) === JSON.stringify(s.ids));
      const val = newSetsValue(); if (!oldOk || st.table.filter(s => !old.has(s.sid)).some(s => s.ids.some(id => !snap.rack.includes(id)))) return ctx.status('For your first play, only make new sets from your own tiles.');
      if (val < need()) return ctx.status(`Your first play needs ${need()} points; these sets are worth ${val}. Add more, or Undo turn and Draw.`); }
    busy = true; clearTimeout(draftT); render(); const r = await client.act({ type: 'done', table: st.table.map(s => ({ sid: s.sid, ids: s.ids })) }); busy = false;
    if (!r.ok) { ctx.status(r.msg || 'That play was not accepted.'); render(); return; }
    sel = []; fresh = null; if (room.status === 'playing' && myTurn) render();
  };
  $('#trS1').onclick = () => { order.sort((a, b) => (T(a).j - T(b).j) || T(a).n - T(b).n || T(a).c - T(b).c); st.racks[0] = order.filter(id => st.racks[0].includes(id)); render(); };
  $('#trS2').onclick = () => { order.sort((a, b) => (T(a).j - T(b).j) || T(a).c - T(b).c || T(a).n - T(b).n); st.racks[0] = order.filter(id => st.racks[0].includes(id)); render(); };
  $('#trL').onclick = () => { const b = $('#trL'); if (Date.now() - leaveArm > 3000) { leaveArm = Date.now(); b.textContent = 'Tap again to leave'; b.classList.add('danger'); setTimeout(() => { if (b.isConnected) { b.textContent = 'Leave game'; b.classList.remove('danger'); } }, 3000); return; } client.leave(); };
  tapUp(stage.querySelector('.tr-ctl'), 'button', (e, b) => { if (!b.disabled && b.onclick) b.onclick(); });
  tapUp(stage.querySelectorAll('.tr-ctl')[1], 'button', (e, b) => { if (!b.disabled && b.onclick) b.onclick(); });
  return { update, destroy() { clearTimeout(draftT); if (pd && pd.g) pd.g.remove(); pd = null; pend_(); }, st: () => st, view: () => v, room: () => room, snap: () => snap };
}

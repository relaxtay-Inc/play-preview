// Five Dice: roll five dice up to three times a turn, keep the ones you like, and score them in one open row of the sheet.
// Solo: reach the target score. vs Relaxtay: take turns on the same sheet layout; the higher total wins.

// ---- engine ----
export const CATS = [
  { id: 'c1', name: 'Ones', hint: 'Add the 1s', up: 1 }, { id: 'c2', name: 'Twos', hint: 'Add the 2s', up: 2 }, { id: 'c3', name: 'Threes', hint: 'Add the 3s', up: 3 },
  { id: 'c4', name: 'Fours', hint: 'Add the 4s', up: 4 }, { id: 'c5', name: 'Fives', hint: 'Add the 5s', up: 5 }, { id: 'c6', name: 'Sixes', hint: 'Add the 6s', up: 6 },
  { id: 'k3', name: 'Three alike', hint: '3 the same · all dice' }, { id: 'k4', name: 'Four alike', hint: '4 the same · all dice' },
  { id: 'fh', name: 'Full villa', hint: '3 + 2 the same · 25' }, { id: 'sr', name: 'Short run', hint: '4 in a row · 30' }, { id: 'lr', name: 'Long run', hint: '5 in a row · 40' },
  { id: 'fv', name: 'Five Dice!', hint: 'All 5 the same · 50' }, { id: 'ch', name: 'Free roll', hint: 'Any dice · all dice' }];
export const BONUS_AT = 63, BONUS = 35;
export function score(cat, d) { const cnt = [0, 0, 0, 0, 0, 0, 0]; let sum = 0; for (const x of d) { cnt[x]++; sum += x; } const mx = Math.max(...cnt);
  const has = (...v) => v.every(x => cnt[x]);
  switch (cat) {
    case 'k3': return mx >= 3 ? sum : 0; case 'k4': return mx >= 4 ? sum : 0;
    case 'fh': return cnt.includes(3) && cnt.includes(2) ? 25 : 0;
    case 'sr': return has(1, 2, 3, 4) || has(2, 3, 4, 5) || has(3, 4, 5, 6) ? 30 : 0;
    case 'lr': return has(1, 2, 3, 4, 5) || has(2, 3, 4, 5, 6) ? 40 : 0;
    case 'fv': return mx === 5 ? 50 : 0; case 'ch': return sum;
    default: { const f = +cat[1]; return cnt[f] * f; } } }
export function totals(sheet) { let up = 0, low = 0; for (const c of CATS) { const v = sheet[c.id]; if (v == null) continue; if (c.up) up += v; else low += v; }
  const bonus = up >= BONUS_AT ? BONUS : 0; return { up, low, bonus, total: up + low + bonus }; }
const PAR = { c1: 2.2, c2: 5, c3: 8, c4: 11, c5: 14, c6: 17, k3: 19, k4: 12, fh: 17, sr: 20, lr: 13, fv: 8, ch: 22 };
function catValue(cat, d, sheet) { const s = score(cat, d); let v = s - PAR[cat];
  const c = CATS.find(x => x.id === cat);
  if (c.up) { const t = totals(sheet).up; if (t < BONUS_AT) { const need = BONUS_AT - t; v += s >= 3 * c.up ? Math.min(12, 6 + (s - 3 * c.up) * 1.5) : (s >= need ? 12 : -4); } }
  if (cat === 'ch') v -= 4; if (cat === 'fv' && s === 0) v -= 4;
  return v; }
// all sorted multisets of k dice with their probabilities
const MS = []; function ms(k) { if (MS[k]) return MS[k]; const out = new Map();
  const rec = (pre, i) => { if (pre.length === k) { const key = pre.join(''); out.set(key, (out.get(key) || 0) + 1); return; } for (let f = 1; f <= 6; f++) rec([...pre, f], i + 1); };
  rec([], 0); const tot = 6 ** k; return (MS[k] = [...out].map(([key, n]) => [key ? key.split('').map(Number) : [], n / tot])); }
const keyOf = d => d.slice().sort((a, b) => a - b).join('');
export function makeAI(sheet, open) {
  const V0 = new Map(), V1 = new Map();
  const best0 = d => { const k = keyOf(d); if (V0.has(k)) return V0.get(k); let b = -1e9, bc = null; for (const c of open) { const v = catValue(c, d, sheet); if (v > b) { b = v; bc = c; } } const r = [b, bc]; V0.set(k, r); return r; };
  const holdsOf = d => { const seen = new Set(), out = []; for (let m = 0; m < 32; m++) { const h = []; for (let i = 0; i < 5; i++) if (m >> i & 1) h.push(d[i]); const k = keyOf(h); if (seen.has(k)) continue; seen.add(k); out.push([m, h]); } return out; };
  const ev = (h, f) => { let e = 0; for (const [o, p] of ms(5 - h.length)) e += p * f([...h, ...o]); return e; };
  const v0 = d => best0(d)[0];
  return {
    bestCat: d => best0(d)[1],
    // which dice (bitmask over the current order) to keep, given rolls left (1 or 2); 31 = keep all = stop and score
    hold(d, rollsLeft) { let b = v0(d) - (rollsLeft >= 2 ? 1.5 : 0), bm = 31;
      for (const [m, h] of holdsOf(d)) { if (m === 31) continue; const e = ev(h, v0) + (rollsLeft >= 2 ? 1.5 * h.length / 5 : 0); if (e > b + 1e-9) { b = e; bm = m; } } return bm; }
  };
}
export const roll = () => 1 + Math.floor(Math.random() * 6);

const PIPS = { 1: [[50, 50]], 2: [[28, 28], [72, 72]], 3: [[28, 28], [50, 50], [72, 72]], 4: [[28, 28], [72, 28], [28, 72], [72, 72]], 5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]], 6: [[28, 26], [72, 26], [28, 50], [72, 50], [28, 74], [72, 74]] };
const die = v => `<svg viewBox="0 0 100 100" aria-hidden="true">${(PIPS[v] || []).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9.5"/>`).join('')}</svg>`;
export function mount(stage, ctx) {
  if (ctx.variant.friend) { let F = null, dead = false; import('./fivedice-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, { CATS, score, totals, BONUS, BONUS_AT }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-fivedice: play on several phones (fivedice-friend.js)
  const V = ctx.variant || {}, ROUNDS = V.rounds || 13, PASS = !!V.pass, vs = !!V.vs || PASS, target = V.target || 0, lvl = V.level || 'full';   // two-20261108: pass and play
  const players = PASS ? [{ name: 'Player 1', sheet: {} }, { name: 'Player 2', sheet: {} }] : vs ? [{ name: 'You', sheet: {} }, { name: 'Relaxtay', sheet: {}, cpu: true }] : [{ name: 'You', sheet: {} }]; let NMC = null;
  let turn = 0, round = 1, dice = [0, 0, 0, 0, 0], held = [false, false, false, false, false], rolls = 0, done = false, busy = false, timers = [];
  const later = (f, ms) => new Promise(res => timers.push(setTimeout(() => { if (!done) f && f(); res(); }, ms)));
  stage.innerHTML = `<style>
  .fd{display:flex;flex-direction:column;align-items:center;gap:12px;max-width:820px;margin:0 auto;touch-action:manipulation}
  .fd-tray{position:sticky;top:0;z-index:15;width:100%;background:linear-gradient(160deg,#029bab,#017785 50%,#01606b);border-radius:22px;padding:14px 12px 12px;box-shadow:0 6px 0 var(--brand-dd),var(--sh);display:flex;flex-direction:column;align-items:center;gap:10px}
  .fd-who{color:#fff;font-weight:800;font-size:14px;display:flex;gap:16px;align-items:center;flex-wrap:wrap;justify-content:center}.fd-who b{font-family:Gilda,serif;font-weight:400;font-size:19px}
  .fd-who .on{background:rgba(255,255,255,.18);border-radius:999px;padding:3px 10px}
  .fd-dice{display:flex;gap:clamp(8px,2.4vw,16px);justify-content:center}
  .fd-d{width:var(--fdd,clamp(54px,15vw,84px));aspect-ratio:1;border:0;border-radius:18px;background:#fff;padding:0;display:grid;place-items:center;box-shadow:0 4px 0 #b9d3d6;cursor:pointer;position:relative;transition:transform .15s;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
  .fd-d svg{width:84%;height:84%;fill:#0d1517;pointer-events:none}.fd-d.blank svg{opacity:0}
  .fd-d.held{transform:translateY(-6px);box-shadow:0 0 0 4px #f2b84b,0 8px 0 #b9d3d6}.fd-d.held::after{content:"KEEP";position:absolute;bottom:-22px;left:0;right:0;text-align:center;color:#ffe1a3;font:800 11px Manrope,sans-serif;letter-spacing:.08em}
  .fd-d.spin{animation:fdR .38s ease}@keyframes fdR{0%{transform:rotate(0) scale(.85)}60%{transform:rotate(200deg) scale(1.05)}100%{transform:rotate(360deg)}}
  .fd-d:disabled{cursor:default}
  .fd-roll{margin-top:10px;min-width:220px;height:var(--fdb,52px);border:0;border-radius:16px;background:#fff;color:var(--brand-d);font:800 18px Manrope,system-ui,sans-serif;box-shadow:0 4px 0 #b9d3d6;cursor:pointer;touch-action:manipulation}
  .fd-roll:disabled{opacity:.55;cursor:default}
  .fd-sheet{width:100%;display:grid;grid-template-columns:1fr;gap:12px}
  @media (min-width:700px){.fd-sheet{grid-template-columns:1fr 1fr}}
  .fd-sec{border:1.5px solid var(--line);border-radius:18px;overflow:hidden;background:#fff}
  .fd-h,.fd-row,.fd-sum{display:grid;grid-template-columns:1fr ${vs ? '64px 64px' : '74px'};align-items:center}
  .fd-h{background:var(--t50);font:800 12px Manrope,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--brand-d);padding:8px 12px}
  .fd-h span:not(:first-child){text-align:center}
  .fd-row{width:100%;min-height:var(--fdr,48px);border:0;border-top:1px solid var(--line);background:#fff;padding:4px 12px;text-align:left;font:inherit;color:var(--ink);cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
  .fd-row:disabled{cursor:default}.fd-row .n{font-weight:800;font-size:15px;line-height:1.15}.fd-row .n small{display:block;font-weight:600;font-size:11.5px;color:var(--muted)}
  .fd-row .c{text-align:center;font-weight:800;font-size:17px;pointer-events:none}
  .fd-row .c.pv{color:var(--brand);background:var(--t50);border-radius:10px;padding:5px 0;border:2px dashed var(--t300)}.fd-row .c.pv.z{color:#a8b3b5}
  .fd-row.can:hover{background:var(--t50)}.fd-row .c.last{animation:fdP .6s ease}@keyframes fdP{from{background:#f2b84b;border-radius:10px}}
  .fd-sum{padding:8px 12px;border-top:1px solid var(--line);font-weight:700;font-size:13.5px;color:var(--ink2)}.fd-sum span:not(:first-child){text-align:center;font-weight:800}
  .fd-sum.tot{background:var(--brand);color:#fff;font-size:15px}
  .fd.cpt .fd-sheet{grid-template-columns:1fr 1fr;gap:6px}.fd.cpt .fd-sec{border-radius:12px}.fd.cpt .fd-row .n{font-size:12.5px}.fd.cpt .fd-row .n small{display:none}.fd.cpt .fd-row,.fd.cpt .fd-h,.fd.cpt .fd-sum{padding-left:7px;padding-right:5px}
  .fd.cpt .fd-h,.fd.cpt .fd-row,.fd.cpt .fd-sum{grid-template-columns:minmax(0,1fr) repeat(${players.length},minmax(26px,36px))}.fd.cpt .fd-h{font-size:9.5px;letter-spacing:.03em}.fd.cpt .fd-sum{font-size:11px;line-height:1.15}.fd.cpt .fd-row .c{font-size:15px}.fd.cpt .fd-tray{padding:10px 8px 8px;gap:7px}.fd.cpt .fd-roll{margin-top:4px}
  </style><div class="fd"><div class="fd-tray"><div class="fd-who" id="fdWho"></div><div class="fd-dice" id="fdD"></div><button class="fd-roll" id="fdR">Roll</button></div><div class="fd-sheet" id="fdS"></div></div>`;
  const DD = stage.querySelector('#fdD'), RB = stage.querySelector('#fdR'), SS = stage.querySelector('#fdS'), WHO = stage.querySelector('#fdWho');
  DD.innerHTML = dice.map((_, i) => `<button class="fd-d blank" data-i="${i}" aria-label="Die ${i + 1}">${die(1)}</button>`).join('');
  const cols = PASS ? players.map((pl, p) => `<span data-pname="${p}" class="nm-tag"><span class="nm-t">${pl.name}</span></span>`).join('') : vs ? '<span>You</span><span>Relaxtay</span>' : '<span>Score</span>';
  const rowHtml = c => `<button class="fd-row" data-c="${c.id}"><span class="n">${c.name}<small>${c.hint}</small></span>${players.map((_, p) => `<span class="c" data-p="${p}"></span>`).join('')}</button>`;
  SS.innerHTML = `<div class="fd-sec"><div class="fd-h"><span>Upper sheet</span>${cols}</div>${CATS.filter(c => c.up).map(rowHtml).join('')}
    <div class="fd-sum" id="fdUp"><span>Subtotal · bonus +${BONUS} at ${BONUS_AT}</span>${players.map(() => '<span></span>').join('')}</div></div>
    <div class="fd-sec"><div class="fd-h"><span>Lower sheet</span>${cols}</div>${CATS.filter(c => !c.up).map(rowHtml).join('')}
    <div class="fd-sum tot" id="fdT"><span>Total${target ? ' · goal ' + target : ''}</span>${players.map(() => '<span></span>').join('')}</div></div>`;
  const openCats = p => CATS.map(c => c.id).filter(c => players[p].sheet[c] == null);
  function paint(lastCat, lastP) {
    DD.querySelectorAll('.fd-d').forEach((b, i) => { b.innerHTML = die(dice[i] || 1); b.classList.toggle('blank', !dice[i]); b.classList.toggle('held', held[i]); b.disabled = done || busy || players[turn].cpu || !rolls || rolls >= 3; });
    const me = !players[turn].cpu && !done && !busy;
    RB.disabled = !me || rolls >= 3; RB.textContent = rolls === 0 ? 'Roll the dice' : rolls >= 3 ? 'Pick a row to score' : `Roll again (${3 - rolls} left)`;
    SS.querySelectorAll('.fd-row').forEach(r => { const c = r.dataset.c; let can = false;
      r.querySelectorAll('.c').forEach(el => { const p = +el.dataset.p, v = players[p].sheet[c];
        if (v != null) { el.textContent = v; el.className = 'c' + (c === lastCat && p === lastP ? ' last' : ''); }
        else if (p === turn && me && rolls > 0) { const s = score(c, dice); el.textContent = s; el.className = 'c pv' + (s ? '' : ' z'); can = true; }
        else { el.textContent = ''; el.className = 'c'; } });
      r.disabled = !can; r.classList.toggle('can', can); });
    const up = SS.querySelector('#fdUp'), tt = SS.querySelector('#fdT');
    players.forEach((pl, p) => { const t = totals(pl.sheet); up.children[p + 1].textContent = t.up + (t.bonus ? ' +' + t.bonus : ''); tt.children[p + 1].textContent = t.total; });
    WHO.innerHTML = `<span>Round <b>${Math.min(round, ROUNDS)}</b> of ${ROUNDS}</span>` + (vs ? players.map((pl, p) => `<span class="${p === turn && !done ? 'on' : ''}">${pl.name} <b>${totals(pl.sheet).total}</b></span>`).join('') : `<span>Score <b>${totals(players[0].sheet).total}</b>${target ? ' / ' + target : ''}</span>`);
  }
  function say() { if (done) return; const pl = players[turn];
    if (pl.cpu) ctx.status('Relaxtay is rolling…');
    else if (!rolls) ctx.status(PASS ? `${pl.name}’s turn (round ${round} of ${ROUNDS}): tap Roll the dice.` : `Round ${round} of ${ROUNDS}: tap Roll the dice.`);
    else if (rolls < 3) ctx.status((PASS ? pl.name + ': t' : 'T') + 'ap dice to keep them, then roll again, or tap a row to score now.');
    else ctx.status((PASS ? pl.name + ': n' : 'N') + 'o rolls left: tap a row to score these dice.'); }
  async function doRoll() { rolls++; const spin = [];
    dice = dice.map((x, i) => held[i] && x ? x : (spin.push(i), roll()));
    paint(); spin.forEach(i => { const b = DD.children[i]; b.classList.remove('spin'); void b.offsetWidth; b.classList.add('spin'); }); say(); }
  function take(c) { const pl = players[turn]; pl.sheet[c] = score(c, dice); const p = turn;
    dice = [0, 0, 0, 0, 0]; held = [false, false, false, false, false]; rolls = 0;
    if (turn === players.length - 1) round++; turn = (turn + 1) % players.length; paint(c, p);
    if (round > ROUNDS) return finish(); say(); if (players[turn].cpu) cpuTurn(); }
  async function cpuTurn() { busy = true; paint(); say(); await later(null, 700);
    const pl = players[turn], ai = makeAI(pl.sheet, openCats(turn));
    for (let r = 0; r < 3 && !done; r++) {
      await doRoll(); paint(); busy = true; RB.disabled = true; await later(null, 750);
      if (r === 2) break;
      let m = ai.hold(dice, 2 - r);
      if (lvl === 'relaxed' && Math.random() < 0.3) m = Math.floor(Math.random() * 32);
      if (m === 31) break; held = dice.map((_, i) => !!(m >> i & 1)); paint(); busy = true; await later(null, 550);
    }
    if (done) return;
    let c = ai.bestCat(dice); if (lvl === 'relaxed' && Math.random() < 0.2) { const o = openCats(turn); c = o[Math.floor(Math.random() * o.length)]; }
    busy = false; ctx.status(`Relaxtay scores ${score(c, dice)} in ${CATS.find(x => x.id === c).name}.`); await later(null, 650); take(c); }
  function finish() { done = true; paint(); const t = players.map(pl => totals(pl.sheet).total);
    if (!vs) { if (t[0] >= target) { ctx.status(`You reached ${t[0]}!`); timers.push(setTimeout(() => ctx.win({ text: `You scored ${t[0]} (goal ${target}).`, score: t[0] }), 900)); }
      else { ctx.status(`Final score ${t[0]}, goal ${target}.`); timers.push(setTimeout(() => ctx.lose({ title: 'So close', text: `You scored ${t[0]}. The goal was ${target}. Roll again?` }), 900)); } return; }
    if (PASS) { if (t[0] === t[1]) { ctx.status(`A tie at ${t[0]}.`); timers.push(setTimeout(() => ctx.lose({ title: 'Draw', text: `${players[0].name} and ${players[1].name} both scored ${t[0]}.` }), 900)); } else { const w = t[0] > t[1] ? 0 : 1, hi = Math.max(...t), lo = Math.min(...t); ctx.status(`${players[w].name} wins ${hi} to ${lo}!`); timers.push(setTimeout(() => ctx.win({ title: players[w].name + ' wins!', text: `${players[w].name} won ${hi} to ${lo}. 2 players · just for fun.` }), 900)); } return; }
    if (t[0] > t[1]) { ctx.status(`You win ${t[0]} to ${t[1]}!`); timers.push(setTimeout(() => ctx.win({ text: `You beat Relaxtay ${t[0]} to ${t[1]}.`, score: t[0] }), 900)); }
    else if (t[0] === t[1]) { ctx.status(`A tie at ${t[0]}.`); timers.push(setTimeout(() => ctx.lose({ title: 'Draw', text: `You and Relaxtay both scored ${t[0]}.` }), 900)); }
    else { ctx.status(`Relaxtay wins ${t[1]} to ${t[0]}.`); timers.push(setTimeout(() => ctx.lose({ title: 'Relaxtay won', text: `Relaxtay scored ${t[1]}, you scored ${t[0]}. Try again?` }), 900)); } }
  RB.addEventListener('click', () => { if (done || busy || players[turn].cpu || rolls >= 3) return; doRoll(); });
  DD.addEventListener('click', e => { const b = e.target.closest('.fd-d'); if (!b || b.disabled) return; const i = +b.dataset.i; held[i] = !held[i]; paint(); });
  SS.addEventListener('click', e => { const r = e.target.closest('.fd-row'); if (!r || r.disabled || done || busy || players[turn].cpu || !rolls) return; take(r.dataset.c); });
  const hdr = document.querySelector('.top'); if (hdr && !ctx.kiosk) stage.querySelector('.fd-tray').style.top = (hdr.getBoundingClientRect().height + 6) + 'px';
  paint(); say();
  if (PASS) import('../names.js' + new URL(import.meta.url).search).then(m => { if (done) return; NMC = m.players(stage, { game: 'fivedice', variant: V.id, seats: [{ name: 'Player 1', label: 'Left score column', color: '#017785' }, { name: 'Player 2', label: 'Right score column', color: '#0d1517' }],
    onNames: n => { players[0].name = n[0]; players[1].name = n[1]; m.paint(stage, n); paint(); say(); } }); });
  stage._fd = { pass: PASS, players, get dice() { return dice; }, get rolls() { return rolls; }, get turn() { return turn; }, get done() { return done; }, get busy() { return busy; }, get round() { return round; },
    suggest(rollsLeft) { const ai = makeAI(players[0].sheet, openCats(0)); return { hold: ai.hold(dice, rollsLeft), cat: ai.bestCat(dice) }; } };
  function __f3Run() { const fd = stage.querySelector('.fd'), d0 = stage.querySelector('.fd-d'); ['--fdd', '--fdb', '--fdr'].forEach(k => fd.style.removeProperty(k)); fd.classList.remove('cpt');
    const nat = d0 ? d0.getBoundingClientRect().width : 84, mn = Math.min(nat, 46), ap = t => { fd.style.setProperty('--fdd', (mn + t * (nat - mn)).toFixed(1) + 'px'); fd.style.setProperty('--fdb', (40 + t * 12).toFixed(1) + 'px'); fd.style.setProperty('--fdr', (30 + t * 18).toFixed(1) + 'px'); };
    if (__f3Fit(stage, ap) === 0) { ['--fdd', '--fdb', '--fdr'].forEach(k => fd.style.removeProperty(k)); fd.classList.add('cpt'); __f3Fit(stage, ap); } }
  const __f3off = __f3Attach(stage, __f3Run);   /* fit3-20261108 */
  return { destroy() { __f3off(); done = true; if (NMC) NMC.destroy(); timers.forEach(clearTimeout); } };
}

/* fit3-20261108: the whole game fits on screen with no scrolling (iPad both ways, phones, TV). Sizes come from the room left under the page header,
   minus the phone tab bar / iPad home bar; re-fits on resize, rotate and when the page settles. Only sizes change, never the game. */
function __f3SafeB() { try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }
function __f3Lim() { const tb = document.querySelector('.tabbar'), tbH = tb && getComputedStyle(tb).display !== 'none' ? tb.getBoundingClientRect().height : 0; return (window.innerHeight || 800) - Math.max(tbH, __f3SafeB()) - 8; }
function __f3Bot(stage) { let b = 0; for (const c of stage.children) { if (c.tagName === 'STYLE') continue; const r = c.getBoundingClientRect(); if (r.height) b = Math.max(b, r.bottom); } return b + (window.scrollY || 0); }
function __f3Fit(stage, apply) {   // apply(t): t=1 natural size … t=0 smallest allowed; picks the biggest t that fits
  if (!stage.isConnected) return 1; const over = () => __f3Bot(stage) - __f3Lim();
  apply(1); if (over() <= 0) return 1; apply(0); if (over() > 0) return 0;
  let lo = 0, hi = 1; for (let i = 0; i < 9; i++) { const m = (lo + hi) / 2; apply(m); if (over() <= 0) lo = m; else hi = m; }
  apply(lo); return lo;
}
function __f3Box(stage, els, min) {   // cap the width of a width-sized board (its height follows the width)
  els = els.filter(Boolean); if (!els.length) return; els.forEach(e => { e.style.maxWidth = ''; e.style.minWidth = ''; });
  const nat = els[0].getBoundingClientRect().width; if (!nat) return; const mn = Math.min(min, nat);
  __f3Fit(stage, t => { const w = Math.floor(mn + t * (nat - mn)) + 'px'; els.forEach(e => { e.style.maxWidth = w; e.style.minWidth = '0px'; }); });
}
function __f3Attach(stage, run) {
  let raf = 0, lw = 0, lh = 0, n = 0, t0 = 0; const go = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const now = Date.now(); if (now - t0 > 1000) { t0 = now; n = 0; } if (++n > 8) return; try { run(); } catch (e) { } lw = stage.clientWidth; lh = stage.offsetHeight; }); };
  const ts = [0, 150, 500, 1300].map(t => setTimeout(go, t)); addEventListener('resize', go); addEventListener('orientationchange', go); if (window.visualViewport) visualViewport.addEventListener('resize', go);
  const ro = window.ResizeObserver ? new ResizeObserver(() => { if (Math.abs(stage.clientWidth - lw) > 2 || Math.abs(stage.offsetHeight - lh) > 2) go(); }) : null; if (ro) ro.observe(stage);   // also when the game's own content grows (a longer question, a new row)
  return () => { ts.forEach(clearTimeout); cancelAnimationFrame(raf); removeEventListener('resize', go); removeEventListener('orientationchange', go); if (window.visualViewport) visualViewport.removeEventListener('resize', go); if (ro) ro.disconnect(); };
}

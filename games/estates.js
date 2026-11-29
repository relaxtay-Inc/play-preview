// Relaxtay Estates: an original property-trading board game played on Relaxtay houses (plays like the classic property games).
// 40 spaces. Corners: Check-in (collect $200 when you pass), Lost Key (jail), Hot Tub (rest), Go To Lost Key.
// Full group = double rent; build up to 4 suites then a villa (evenly); mortgage; Guest Review and Owner's Mail cards.
const G = [ // color groups: name, color, suite cost, text color on the color. styleC-20261108: colours read from the printed Style C board (Relaxtay-Game-Style-C.pdf p.1), same order
  ['Sand', '#ceb28a', 50, '#133c40'], ['Aqua', '#7fcbcb', 50, '#133c40'], ['Coral', '#e68b76', 100, '#133c40'], ['Sunset', '#e7a04e', 100, '#133c40'],
  ['Berry', '#b4475a', 150, '#fff'], ['Gold', '#caa228', 150, '#133c40'], ['Palm', '#2f7d63', 200, '#fff'], ['Night', '#133c40', 200, '#fff']];
const P = (n, g, price) => ({ t: 'p', n, g, price }), SH = n => ({ t: 's', n, price: 200 }), UT = (n, k) => ({ t: 'u', n, k, price: 150 });
export const SPACES = [
  { t: 'go', n: 'Check-in' }, P('Gem Getaway', 0, 60), { t: 'om', n: "Owner's Mail" }, P('Hidden Forest', 0, 60), { t: 'tax', n: 'Cleaning Fee', amt: 150 },
  SH('Airport Shuttle'), P('Bounce & Beyond', 1, 100), { t: 'gr', n: 'Guest Review' }, P('Pause & Play', 1, 100), P('Fire & Fun', 1, 120),
  { t: 'jail', n: 'Lost Key' }, P('Desert Oasis', 2, 140), UT('Pool Heater', 'heat'), P('Desert Dunes', 2, 140), P('Sunlit Sandscape', 2, 160),
  SH('Lake Shuttle'), P('Bella Bella', 3, 180), { t: 'om', n: "Owner's Mail" }, P('Fantasy Resort', 3, 180), P('Utopia Resort', 3, 200),
  { t: 'park', n: 'Hot Tub' }, P('Lake Luxe Equine', 4, 220), { t: 'gr', n: 'Guest Review' }, P('Wildflower Resort', 4, 220), P('Movies & Meadows', 4, 240),
  SH('Desert Shuttle'), P('Golden Sands Villa', 5, 260), P('Casa Golden Retreat', 5, 260), UT('Wi-Fi', 'wifi'), P('Sunny Haven Retreat', 5, 280),
  { t: 'gtj', n: 'Go To Lost Key' }, P('4 Season Spa', 6, 300), P('Serenity Splash', 6, 300), { t: 'om', n: "Owner's Mail" }, P('Sapphire Bliss Retreat', 6, 320),
  SH('Mountain Shuttle'), { t: 'gr', n: 'Guest Review' }, P('Mirage Peak Manor', 7, 350), { t: 'tax', n: 'Resort Fee', amt: 100 }, P('Regal Manor', 7, 400)];
const BUYABLE = i => 'psu'.includes(SPACES[i].t), JAIL = 10, MULT = [1, 5, 15, 40, 50, 62];
export const DECKS = {
  gr: ['Guest Review', [
    ['5-star review! Collect $100.', ['cash', 100]], ['A guest left the hot tub on all weekend. Pay $50.', ['cash', -50]],
    ['A guest raved about the sunset views. Advance to Mirage Peak Manor.', ['go', 37]], ['Last-minute airport pickup. Advance to the nearest shuttle.', ['near']],
    ['Your listing went viral. Collect $150.', ['cash', 150]], ['The guest found the Spare Key under the mat. Keep it to leave Lost Key free.', ['key']],
    ['Late checkout. Go back 3 spaces.', ['back']], ['The guest lost the house key! Go straight to Lost Key.', ['jail']],
    ['The guest tipped the cleaning crew. Collect $20.', ['cash', 20]], ['A pool float popped. Pay $15.', ['cash', -15]],
    ['Repeat guests booked again. Advance to Check-in and collect $200.', ['go', 0]], ['"Best game room ever!" Every player pays you $10.', ['each', 10]],
    ['Noise complaint from the neighbors. Pay each player $25.', ['each', -25]], ['Deep clean before the holidays: pay $25 per suite and $100 per villa.', ['fix', 25, 100]]]],
  om: ["Owner's Mail", [
    ['Rebate on the Pool Heater upgrade. Collect $100.', ['cash', 100]], ['Your insurance renewed. Pay $100.', ['cash', -100]],
    ['Advance to Check-in and collect $200.', ['go', 0]], ['The booking payout came early. Collect $200.', ['cash', 200]],
    ['HOA fine for the trash cans. Pay $50.', ['cash', -50]], ['A Spare Key from the locksmith. Keep it to leave Lost Key free.', ['key']],
    ['Lockout notice: go straight to Lost Key.', ['jail']], ['Furniture store refund. Collect $50.', ['cash', 50]],
    ['Annual inspection: pay $40 per suite and $115 per villa.', ['fix', 40, 115]], ["It's your birthday! Every player pays you $10.", ['each', 10]],
    ['Holiday bookings bonus. Collect $100.', ['cash', 100]], ['Landscaping bill. Pay $75.', ['cash', -75]],
    ['Scout a new house: advance to Gem Getaway.', ['go', 1]], ['Hot Tub party: advance to Hot Tub.', ['go', 20]],
    ['A guest sent a thank-you gift card. Collect $25.', ['cash', 25]]]]};
const COLORS = [['Teal', '#017785'], ['Black', '#0d1517'], ['Aqua', '#3fb8c6'], ['Silver', '#8a979a']];
const CPU_NAMES = ['Relaxtay 1', 'Relaxtay 2', 'Relaxtay 3'];
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const money = n => (n < 0 ? '-$' : '$') + Math.abs(n).toLocaleString('en-US');
export function newGame(v) {
  const humans = v.humans || 1, cpus = v.cpu || 0, players = [];
  for (let i = 0; i < humans + cpus; i++) players.push({ i, name: i < humans ? (humans > 1 ? COLORS[i][0] : 'You') : (cpus > 1 ? 'Relaxtay ' + (i - humans + 1) : 'Relaxtay'), color: COLORS[i][1], cpu: i >= humans, cash: 1500, pos: 0, jail: 0, keys: 0, out: false });
  return { players, own: Array(40).fill(-1), lvl: Array(40).fill(0), mort: Array(40).fill(false), turn: 0, phase: 'roll', dice: [1, 1], sum: 2, again: false, round: 1,
    deck: { gr: shuffle([...DECKS.gr[1].keys()]), om: shuffle([...DECKS.om[1].keys()]) }, msg: '', over: false, card: null, offer: -1, debt: null, sel: -1, asked: {}, deal: null };
}
// ---- pure rules ----
export const groupOf = g => SPACES.map((s, i) => s.g === g && s.t === 'p' ? i : -1).filter(i => i >= 0);
export const ownsGroup = (S, p, g) => groupOf(g).every(i => S.own[i] === p);
export function rent(S, i) {
  const s = SPACES[i], o = S.own[i]; if (o < 0 || S.mort[i]) return 0;
  if (s.t === 'p') { const b = s.price / 10; return S.lvl[i] ? Math.round(b * MULT[S.lvl[i]] / 5) * 5 : ownsGroup(S, o, s.g) ? b * 2 : b; }
  if (s.t === 's') { const n = [5, 15, 25, 35].filter(k => S.own[k] === o).length; return 25 * 2 ** (n - 1); }
  const n = [12, 28].filter(k => S.own[k] === o).length; return S.sum * (n === 2 ? 10 : 4);
}
const cost = i => SPACES[i].t === 'p' ? G[SPACES[i].g][2] : 0;
export function canBuild(S, p, i) {
  const s = SPACES[i]; if (s.t !== 'p' || S.own[i] !== p || S.lvl[i] >= 5 || !ownsGroup(S, p, s.g)) return false; const gr = groupOf(s.g);
  return !gr.some(k => S.mort[k]) && S.lvl[i] <= Math.min(...gr.map(k => S.lvl[k])) && S.players[p].cash >= cost(i);
}
export function canSell(S, p, i) { const s = SPACES[i]; return s.t === 'p' && S.own[i] === p && S.lvl[i] > 0 && S.lvl[i] >= Math.max(...groupOf(s.g).map(k => S.lvl[k])); }
export function canMort(S, p, i) { const s = SPACES[i]; return BUYABLE(i) && S.own[i] === p && !S.mort[i] && (s.t !== 'p' || groupOf(s.g).every(k => !S.lvl[k])); }
const unmortCost = i => Math.round(SPACES[i].price * 0.55);
export function canUnmort(S, p, i) { return S.own[i] === p && S.mort[i] && S.players[p].cash >= unmortCost(i); }
export function build(S, p, i) { if (!canBuild(S, p, i)) return false; S.lvl[i]++; S.players[p].cash -= cost(i); return true; }
export function sell(S, p, i) { if (!canSell(S, p, i)) return false; S.lvl[i]--; S.players[p].cash += cost(i) / 2; return true; }
export function mortgage(S, p, i) { if (!canMort(S, p, i)) return false; S.mort[i] = true; S.players[p].cash += SPACES[i].price / 2; return true; }
export function unmortgage(S, p, i) { if (!canUnmort(S, p, i)) return false; S.mort[i] = false; S.players[p].cash -= unmortCost(i); return true; }
export const liquid = (S, p) => S.players[p].cash + S.own.reduce((a, o, i) => o !== p ? a : a + S.lvl[i] * cost(i) / 2 + (S.mort[i] ? 0 : SPACES[i].price / 2), 0);
export const worth = (S, p) => S.players[p].cash + S.own.reduce((a, o, i) => o !== p ? a : a + (S.mort[i] ? SPACES[i].price / 2 : SPACES[i].price) + (S.lvl[i] ? S.lvl[i] * cost(i) : 0), 0);
// computer: raise cash by selling suites (highest first), then mortgaging the least useful houses
export function raise(S, p, need) {
  let guard = 200;
  while (S.players[p].cash < need && guard--) {
    const sellable = S.own.map((o, i) => i).filter(i => canSell(S, p, i)).sort((a, b) => S.lvl[b] - S.lvl[a] || cost(a) - cost(b));
    if (sellable.length) { sell(S, p, sellable[0]); continue; }
    const m = S.own.map((o, i) => i).filter(i => canMort(S, p, i)).sort((a, b) => (SPACES[a].t === 'p' && ownsGroup(S, p, SPACES[a].g)) - (SPACES[b].t === 'p' && ownsGroup(S, p, SPACES[b].g)) || SPACES[a].price - SPACES[b].price);
    if (m.length) { mortgage(S, p, m[0]); continue; } break;
  }
  return S.players[p].cash >= need;
}
const othersOwnIn = (S, p, i) => SPACES[i].t === 'p' && groupOf(SPACES[i].g).some(k => S.own[k] >= 0 && S.own[k] !== p);
export function cpuWantsBuy(S, p, i) {
  const c = S.players[p].cash, pr = SPACES[i].price, s = SPACES[i];
  const completes = s.t === 'p' && groupOf(s.g).every(k => k === i || S.own[k] === p);
  const blocks = s.t === 'p' && groupOf(s.g).filter(k => k !== i).every(k => S.own[k] >= 0 && S.own[k] !== p && S.own[k] === S.own[groupOf(s.g).find(x => x !== i)]);
  if (c < pr) return false; if (completes || blocks) return c - pr >= 20; return c - pr >= (othersOwnIn(S, p, i) ? 220 : 120);
}
export function cpuManage(S, p) { // unmortgage group houses, then build evenly, keeping a cash cushion
  const pl = S.players[p], cushion = () => 160 + S.round * 3; let n = 0;
  for (const i of S.own.map((o, i) => i).filter(i => S.own[i] === p && S.mort[i])) if (pl.cash - unmortCost(i) > cushion() + 100) { unmortgage(S, p, i); n++; }
  for (let guard = 0; guard < 60; guard++) {
    const opts = S.own.map((o, i) => i).filter(i => canBuild(S, p, i) && pl.cash - cost(i) >= cushion()).sort((a, b) => S.lvl[a] - S.lvl[b] || SPACES[b].price - SPACES[a].price);
    if (!opts.length) break; build(S, p, opts[0]); n++;
  }
  return n;
}
// simple trades: buy out one unbuilt house from another player at 2.5x its price
export const dealPrice = i => Math.round(SPACES[i].price * (2.5) / 10) * 10;
export function canDeal(S, b, i) { const s = SPACES[i], o = S.own[i]; if (!BUYABLE(i) || o < 0 || o === b || S.players[o].out) return false; if (s.t === 'p' && groupOf(s.g).some(k => S.lvl[k])) return false; return S.players[b].cash >= dealPrice(i); }
const cnt = (S, p, i) => SPACES[i].t === 'p' ? groupOf(SPACES[i].g).filter(k => S.own[k] === p).length : SPACES[i].t === 's' ? [5, 15, 25, 35].filter(k => S.own[k] === p).length : [12, 28].filter(k => S.own[k] === p).length;
export function cpuAccepts(S, seller, buyer, i) { // sells when it has fewer of that set than the buyer and is not short of houses to finish it
  if (SPACES[i].t === 'p' && ownsGroup(S, seller, SPACES[i].g)) return false; const a = cnt(S, seller, i), b = cnt(S, buyer, i); return a < b || (a === b && S.players[seller].cash < 300) || (a === 1 && SPACES[i].t !== 'p'); }
export function doDeal(S, buyer, i) { const o = S.own[i], pr = dealPrice(i); S.players[buyer].cash -= pr; S.players[o].cash += pr; S.own[i] = buyer; }
export function cpuWantsDeal(S, p) { // a house that would complete one of its groups
  for (let g = 0; g < 8; g++) { const gr = groupOf(g), mine = gr.filter(k => S.own[k] === p).length, rest = gr.filter(k => S.own[k] !== p);
    if (rest.length !== 1 || mine < 1) continue; const i = rest[0]; if (S.own[i] < 0 || !canDeal(S, p, i)) continue;
    if (S.players[p].cash - dealPrice(i) < 150 + G[g][2] * 3) continue; if ((S.asked[i] || -99) > S.round - 8) continue; return i; }
  return -1; }
export function richest(S) { const al = S.players.filter(x => !x.out); return al.sort((a, b) => worth(S, b.i) - worth(S, a.i))[0]; }
// ---- UI ----
const PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
const die = n => `<span class="es-die">${[...Array(9)].map((_, k) => `<i${PIPS[n].includes(k) ? ' class="on"' : ''}></i>`).join('')}</span>`;
const ICON = {
  s: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="10" rx="3" fill="currentColor"/><rect x="5" y="8" width="5" height="4" rx="1" fill="#fff"/><rect x="11" y="8" width="5" height="4" rx="1" fill="#fff"/><circle cx="7" cy="17.5" r="2" fill="currentColor"/><circle cx="17" cy="17.5" r="2" fill="currentColor"/></svg>',
  heat: '<svg viewBox="0 0 24 24"><path d="M5 16c2-2 4 2 7 0s5 2 7 0M5 20c2-2 4 2 7 0s5 2 7 0" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M12 3c2 3 3 4 3 6a3 3 0 0 1-6 0c0-2 1-3 3-6z" fill="#017785"/></svg>',
  wifi: '<svg viewBox="0 0 24 24"><path d="M3 9a13 13 0 0 1 18 0M6 12.5a8.5 8.5 0 0 1 12 0M9 16a4 4 0 0 1 6 0" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="12" cy="19" r="1.8" fill="currentColor"/></svg>',
  gr: '<svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z" fill="currentColor"/></svg>',
  gr3: '<svg viewBox="0 0 36 24"><path d="M18 2.5l2.2 4.7 5.1.6-3.8 3.5 1 5.1L18 13.9l-4.5 2.5 1-5.1-3.8-3.5 5.1-.6z M7 10l1.5 3.1 3.4.4-2.5 2.3.7 3.4L7 17.6 4 19.2l.6-3.4-2.5-2.3 3.4-.4z M29 10l1.5 3.1 3.4.4-2.5 2.3.6 3.4-3-1.6-3 1.6.7-3.4-2.5-2.3 3.4-.4z" fill="currentColor"/></svg>',
  coin: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M14.8 8.6c-.6-.8-1.6-1.2-2.8-1.2-1.6 0-2.8.8-2.8 2.1 0 3 5.8 1.6 5.8 4.6 0 1.3-1.3 2.2-3 2.2-1.3 0-2.5-.5-3.1-1.4M12 5.6v1.8M12 16.3v1.9" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
  arrow: '<svg viewBox="0 0 40 16"><path d="M38 8H5M11 2L4 8l7 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  om: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 8l8 6 8-6" stroke="currentColor" stroke-width="2" fill="none"/></svg>',
  tax: '<svg viewBox="0 0 24 24"><path d="M7 21l1-9h8l1 9zM9 12V6a3 3 0 0 1 6 0v6" stroke="currentColor" stroke-width="2" fill="none"/></svg>',
  key: '<svg viewBox="0 0 24 24"><circle cx="8" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12.5 12H21M18 12v3M21 12v3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  tub: '<svg viewBox="0 0 24 24"><path d="M3 12h18v2a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6z" fill="currentColor"/><path d="M8 9c0-2 2-2 2-4M12 9c0-2 2-2 2-4M16 9c0-2 2-2 2-4" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>',
};
function gridPos(i) { if (i <= 10) return [11, 11 - i]; if (i <= 20) return [21 - i, 1]; if (i <= 30) return [1, i - 19]; return [i - 29, 11]; }
const fit = n => { const L = Math.max(...n.split(' ').map(w => w.length)); return L >= 9 || n.length > 17 ? 's2' : L >= 7 || n.length > 13 ? 's1' : ''; };
const side = i => i < 10 ? 'b' : i < 20 ? 'l' : i < 30 ? 't' : 'r';
// Touch input (shared Relaxtay Play pattern): press shows where you are, lifting the finger plays the cell under it (a small slip still counts),
// and the board never scrolls, zooms or drops a tap. Mouse and keyboard clicks keep working through the normal click handler.
function tapUp(el, sel, fn, pan) {
  let st = null; if (!pan) el.style.touchAction = 'none'; el.style.webkitTouchCallout = 'none';
  const at = (x, y) => { const t = document.elementFromPoint(x, y), c = t && t.closest && t.closest(sel); return c && el.contains(c) && !c.disabled ? c : null; };
  const hi = c => { if (c !== st.ov) { st.ov && st.ov.classList.remove('tdov'); st.ov = c; c && c.classList.add('tdov'); } };
  const mv = e => { if (st && e.pointerId === st.id) { if (e.cancelable) e.preventDefault(); st.lx = e.clientX; st.ly = e.clientY; hi(at(e.clientX, e.clientY) || (Math.hypot(e.clientX - st.x, e.clientY - st.y) < 24 ? st.c : null)); } };
  const up = e => { if (!st || e.pointerId !== st.id) return; const s = st; st = null; window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
    s.ov && s.ov.classList.remove('tdov');
    // pan: the area also scrolls the page; a quick touch that slipped under 24px and became a scroll still counts as the tap.
    if (e.type === 'pointercancel') { if (pan && Date.now() - s.t < 600 && Math.hypot((s.lx ?? s.x) - s.x, (s.ly ?? s.y) - s.y) < 24 && s.c.isConnected) fn({ target: s.c, currentTarget: el, preventDefault() { }, stopPropagation() { } }, s.c); return; }
    const c = at(e.clientX, e.clientY) || (Math.hypot(e.clientX - s.x, e.clientY - s.y) < 24 ? s.c : null);
    if (c && c.isConnected) fn({ target: c, currentTarget: el, preventDefault() { }, stopPropagation() { } }, c); };
  el.addEventListener('pointerdown', e => { if (e.button > 0 || st || e.isPrimary === false) return; const c = e.target.closest && e.target.closest(sel); if (!c || !el.contains(c) || c.disabled) return;
    if (!pan) e.preventDefault(); try { e.target.releasePointerCapture && e.target.releasePointerCapture(e.pointerId); } catch (_) { }
    st = { id: e.pointerId, c, x: e.clientX, y: e.clientY, ov: null, t: Date.now() }; hi(c);
    window.addEventListener('pointermove', mv, { passive: false }); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up); });
  el.addEventListener('click', e => { if (e.detail !== 0 && e.target.closest && e.target.closest(sel) && el.contains(e.target)) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  el.addEventListener('contextmenu', e => e.preventDefault());
}

const CARDS_IC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6.5" width="11" height="15" rx="2.2" transform="rotate(-8 8.5 14)"/><rect x="9.5" y="3" width="11" height="15" rx="2.2" fill="#fff" transform="rotate(8 15 10.5)"/></svg>'; // cards-20261108
export function mount(stage, ctx) {
  if (ctx.variant.friend && !ctx.remote) { let F = null, dead = false; import('./estates-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, { mount }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev-20261108: Play on 2-4 phones (estates-friend.js)
  const v = ctx.variant || { id: 'c1', cpu: 1, humans: 1 }, S = newGame(v), N = S.players.length;
  const pass = N > 1 && !S.players.some(p => p.cpu), quick = !!v.quick;
  let dead = false, fast = localStorage.getItem('rp:estates:fast') === '1', faceSides = pass, zoom = false, endAt = quick ? Date.now() + 30 * 60e3 : 0, ticker = null, forced = null;
  const RM = ctx.remote || null; if (RM) faceSides = false;   // twodev-20261108: 2-4 devices, the server runs the game (rooms-estates.mjs)
  const timers = new Set(); const wait = ms => new Promise(r => { const t = setTimeout(() => { timers.delete(t); if (!dead && !S.over) r(); }, fast ? Math.min(ms, 120) : ms); timers.add(t); });
  stage.innerHTML = `<style>
  /* fit2-20261108 phone: tighter roll card + options so the whole game fits above the tab bar */ .es.nar{gap:8px} .es.nar .es-below{padding:8px 10px} .es.nar .es-k{gap:6px} .es.nar .es-btn{min-height:44px;padding:8px 16px} .es.nar .es-sh{border-radius:12px} .es.nar .es-sh .t{padding:6px 12px;font-size:15px} .es.nar .es-sh .bd{padding:5px 12px 2px;font-size:13px;line-height:1.22} .es.nar .es-sh .rt{font-size:11px;line-height:1.12;margin-top:2px} .es.nar .es-k:has(.es-sh) .es-msg{display:none} .es.nar .es-sh .es-btns{padding:6px 10px 8px} .es.por .es-col .es-opts{display:grid;grid-template-columns:1fr 1fr;gap:6px} .es.por .es-col .es-opts>*{width:100%;min-width:0} .es.por .es-col .es-opts #esCards{grid-column:1/3;min-height:48px} .es.fit2c .es-col{gap:8px} .es.fit2c .es-pns{gap:8px} .es.fit2c .es-pn{padding:8px 12px;gap:2px} .es.fit2c .es-pn .cash{font-size:21px} .es.fit2c .es-pn .es-tag{font-size:10.5px} .es.fit2c .es-col .es-opts{gap:6px} .es.fit2c .es-col .es-opts .es-btn{min-height:32px;padding:4px 10px} .es.fit2c .es-col .es-opts #esCards{min-height:44px} .es-opts.nar{margin-top:6px} .es-opts.nar{gap:6px;flex-wrap:nowrap} .es-opts.nar .es-btn{min-height:34px;padding:4px 10px;font-size:13px;min-width:0} .es-opts.nar #esCards{min-height:34px;min-width:0;font-size:13.5px;padding:4px 12px} .es-opts.nar #esCards svg{width:18px;height:18px}

  .es{--bs:600px;display:flex;gap:14px;justify-content:center;align-items:flex-start}
  .es-col{display:flex;flex-direction:column;gap:12px;width:170px;flex:none}
  .es-pns{display:flex;flex-direction:column;gap:12px}.es-col .es-opts{flex-direction:column;margin:0}.es-col .es-opts .es-btn{width:100%}
  .es-pn{border-radius:18px;background:#fff;box-shadow:var(--sh);border:2px solid var(--line);padding:14px;display:flex;flex-direction:column;gap:6px;transition:border-color .2s,background .2s}
  .es-pn.on{border-color:var(--brand);background:var(--brand);color:#fff}.es-pn.out{opacity:.45}
  .es-pn .hd{display:flex;align-items:center;gap:8px;font-weight:800;font-size:16px}.es-pn .dot{width:18px;height:18px;border-radius:50%;flex:none;box-shadow:0 0 0 2px #fff,0 0 0 3px rgba(0,0,0,.12)}
  .es-pn .cash{font-size:26px;font-weight:800;letter-spacing:-.01em}.es-pn .es-tag{font-size:11.5px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;opacity:.85}
  .es-pn .chips{display:flex;flex-wrap:wrap;gap:3px}.es-pn .chips i{width:12px;height:12px;border-radius:3px;display:block}.es-pn .chips i.m{opacity:.35}
  .es-pn.on .es-tag{color:#fff}.es-pn .es-tag.turn{display:inline-block;background:#fff;color:var(--brand-d);border-radius:999px;padding:3px 9px;inline-size:max-content}
  .es.face .es-pns{flex-direction:column;gap:10px}.es.face .es-pn{width:auto;min-width:104px;max-width:150px;height:calc((var(--bs) - 10px * (var(--pc) - 1)) / var(--pc));min-height:0;overflow:hidden}.es.face .es-col.L .es-pn{writing-mode:vertical-rl}.es.face .es-col.R .es-pn{writing-mode:vertical-rl;transform:rotate(180deg)}.es.face .es-col{width:auto}.es.face .es-pn{align-items:flex-start}
  .es.face .es-pn .chips{flex-direction:column;max-height:150px}
  .es-bw{flex:none;width:var(--bs);overflow:auto;border-radius:16px}
  .es-b{position:relative;display:grid;width:var(--bs);height:var(--bs);grid-template-columns:1.55fr repeat(9,1fr) 1.55fr;grid-template-rows:1.55fr repeat(9,1fr) 1.55fr;background:#fff;border:3px solid var(--brand-dd);border-radius:16px;overflow:hidden;font-size:calc(var(--bs) * .0168)}
  .es-c{position:relative;border:.5px solid var(--t200);display:flex;flex-direction:column;align-items:center;text-align:center;line-height:1.08;font-weight:800;color:var(--ink2);min-width:0;min-height:0;padding:0;background:#fff;overflow:hidden}
  .es-c .es-bar{flex:none;align-self:stretch;height:22%;display:flex;align-items:center;justify-content:center;gap:2%}
  .es-c .nm{flex:1;display:flex;align-items:center;justify-content:center;padding:0 2%;overflow:hidden;min-height:0}.es-c .nm.s1{font-size:.9em}.es-c .nm.s2{font-size:.76em;letter-spacing:-.01em}.es-c .pr{font-weight:700;color:var(--muted);padding-bottom:4%;font-size:.92em}
  .es-c.l,.es-c.r{flex-direction:row}.es-c.l .es-bar,.es-c.r .es-bar{height:auto;width:22%;flex-direction:column}.es-c.l{flex-direction:row-reverse}
  .es-c.l .pr,.es-c.r .pr{writing-mode:vertical-rl;padding:0 3%}.es-c.r .pr{transform:rotate(180deg)}.es-c.t{flex-direction:column-reverse}.es-c.t .pr{padding:4% 0 0}
  .es-c svg{width:1.9em;height:1.9em;color:var(--brand);flex:none}.es-c.ic .nm{flex-direction:column;gap:2px}
  .es-c .hs{width:16%;aspect-ratio:1;background:#fff;border-radius:2px;box-shadow:0 0 0 1px rgba(0,0,0,.25)}.es-c .vl{background:#fff;color:var(--ink);border-radius:3px;padding:0 3px;font-size:.95em}
  .es-c .ow{position:absolute;width:13%;aspect-ratio:1;border-radius:50%;box-shadow:0 0 0 1.5px #fff}.es-c .ow{width:15%}.es-c.b .ow{top:3%;right:4%}.es-c.t .ow{bottom:3%;right:4%}.es-c.l .ow{right:3%;top:3%;width:16%}.es-c.r .ow{left:3%;top:3%;width:16%}.es-c.ic .ow,.es-c:not(.b):not(.t):not(.l):not(.r) .ow{top:auto;bottom:4%;right:6%;left:auto}
  .es-c.mo{background:repeating-linear-gradient(135deg,#fff 0 6px,#eef1f1 6px 12px);color:#9aa5a7}.es-c.mo .es-bar{opacity:.4}.es-c.mo .pr{color:var(--win);font-size:.8em}
  .es-c.cn{background:var(--t50);font-size:1.05em;color:var(--brand-dd);justify-content:center;gap:3%;flex-direction:column;padding:4%}.es-c.cn small{display:block;font-size:.72em;color:var(--muted);font-weight:700}
  .es-c.cn svg{width:2.6em;height:2.6em}.es-c.hl{box-shadow:inset 0 0 0 3px #0d1517;z-index:1}.es-c.sel{box-shadow:inset 0 0 0 3px var(--brand);z-index:1}
  .es-ctr{grid-area:2/2/11/11;background:radial-gradient(circle at 50% 35%,#028d9c,var(--brand) 45%,var(--brand-dd));display:flex;align-items:center;justify-content:center;padding:4%;position:relative}
  .es-tok{position:absolute;width:calc(var(--bs) * .034);height:calc(var(--bs) * .034);min-width:12px;min-height:12px;border-radius:50%;border:2.5px solid #fff;box-shadow:0 2px 5px rgba(0,0,0,.35);transform:translate(-50%,-50%);transition:left .09s linear,top .09s linear;z-index:3;pointer-events:none}
  .es-tok.cur{width:calc(var(--bs) * .046);height:calc(var(--bs) * .046);z-index:4}
  .es-k{width:100%;max-width:440px;display:flex;flex-direction:column;align-items:center;gap:10px;color:#fff;transition:transform .35s}
  .es-k .lg{font-family:Gilda,serif;font-size:30px;line-height:1}.es-k .lg small{display:block;font-family:Manrope,sans-serif;font-size:10.5px;letter-spacing:.3em;font-weight:800;opacity:.8;margin-bottom:4px;text-align:center}
  .es-dice{display:flex;gap:12px}.es-die{width:52px;height:52px;background:#fff;border-radius:12px;display:grid;grid-template-columns:repeat(3,1fr);padding:7px;gap:2px;box-shadow:0 4px 0 #c9dfe2,0 6px 14px rgba(0,0,0,.25)}
  .es-die i{border-radius:50%;margin:2px}.es-die i.on{background:var(--ink)}.es-dice.roll .es-die{animation:esr .25s linear infinite}@keyframes esr{50%{transform:rotate(10deg) scale(.94)}}
  .es-msg{font-weight:700;font-size:15px;text-align:center;min-height:20px;text-shadow:0 1px 2px rgba(0,0,0,.2)}
  .es-sh{background:#fff;color:var(--ink);border-radius:16px;width:100%;box-shadow:0 10px 30px rgba(0,0,0,.25);overflow:hidden}
  .es-sh .t{padding:10px 14px;font-weight:800;font-size:17px;display:flex;justify-content:space-between;gap:8px;color:#fff;background:var(--brand-d)}
  .es-sh .bd{padding:10px 14px 4px;font-size:14px;font-weight:600;color:var(--ink2);line-height:1.35}.es-sh .bd b{color:var(--ink)}
  .es-sh .rt{display:grid;grid-template-columns:1fr auto 1fr auto;gap:0 10px;font-size:12.5px;color:var(--muted);margin-top:4px}
  .es-btns{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:8px 12px 12px}.es-k>.es-btns{padding:0}
  .es-btn{min-height:52px;min-width:104px;border:0;border-radius:14px;padding:10px 18px;font-weight:800;font-size:17px;background:#fff;color:var(--brand-d);box-shadow:0 3px 0 rgba(0,0,0,.18)}
  .es-btn.p{background:var(--brand);color:#fff}.es-btn.w{background:#fff;color:var(--brand-d)}.es-btn.g{background:var(--t50);color:var(--brand-d);box-shadow:none}.es-btn.d{background:var(--win);color:#fff}
  .es-btn.sm{min-height:44px;min-width:0;font-size:14.5px;padding:8px 13px}.es-btn:disabled{opacity:.45}
  .es-k .es-btn.y{background:#fff;color:var(--brand-dd)}.es-k .es-btn.o{background:rgba(255,255,255,.16);color:#fff;box-shadow:none}
  .es-opts{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px}.es-opts .es-btn{min-height:40px;font-size:13.5px;padding:6px 12px;background:var(--t50);box-shadow:none}.es-opts .es-btn[aria-pressed=true]{background:var(--brand);color:#fff}
  .es-clock{font-weight:800;font-size:13px;background:rgba(255,255,255,.16);padding:4px 10px;border-radius:999px}
  .es.nar{flex-direction:column;align-items:stretch;gap:10px}.es.nar .es-col{width:auto}.es.nar~.es-opts #esFace,.es-opts.nar #esFace{display:none}.es.nar .es-pns{display:grid;grid-template-columns:1fr 1fr;gap:8px}.es.nar .es-col.R{display:none}
  .es.nar .es-pns{grid-template-columns:repeat(var(--np),1fr);gap:6px}.es.nar .es-pn{padding:7px 9px;gap:1px;border-radius:13px}.es.nar .es-pn .cash{font-size:17px}.es.nar .es-pn .hd{font-size:13px;gap:6px;white-space:nowrap;overflow:hidden}.es.nar .es-pn .dot{width:12px;height:12px}.es.nar .es-pn .chips,.es.nar .es-pn .es-tag{display:none}
  .es-cn{display:none;flex-direction:column;align-items:center;gap:8px;color:#fff}.es.nar .es-cn{display:flex}.es.nar .es-k .lg,.es.nar .es-k .es-dice{display:none}.es-cn .lg{font-family:Gilda,serif;font-size:22px;line-height:1;text-align:center}.es-cn .lg small{display:block;font-family:Manrope,sans-serif;font-size:9px;letter-spacing:.3em;font-weight:800;opacity:.8;margin-bottom:3px}.es-cn .es-die{width:40px;height:40px;padding:5px;border-radius:10px}.es.nar .es-bw{width:100%}
  .es.small .es-c:not(.ic):not(.cn) .nm{visibility:hidden}.es.small .es-c.ic .nm span,.es.small .es-c .pr,.es.small .es-c.cn small{display:none}.es.small .es-c.cn{font-size:.8em}
.es.por{flex-wrap:wrap;gap:12px}.es.por>div:nth-child(2){order:-1;flex:0 0 100%;display:flex;justify-content:center}.es.por .es-col{width:auto;flex:1 1 0;min-width:0}.es.por .es-pns{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}.es.por .es-pn{padding:10px 12px;gap:3px}.es.por .es-pn .cash{font-size:22px}.es-b{touch-action:manipulation;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.es-c{-webkit-tap-highlight-color:transparent}.es-c *{pointer-events:none}.es-c.tdov{box-shadow:inset 0 0 0 3px #017785;z-index:2}.es-btn{-webkit-tap-highlight-color:transparent;touch-action:none}.es-btn.tdov{box-shadow:0 0 0 2px #fff,0 0 0 5px #017785}.es-btn *{pointer-events:none}
  .es-below{background:radial-gradient(circle at 50% 0,#028d9c,var(--brand) 60%,var(--brand-dd));border-radius:18px;padding:14px;display:flex;justify-content:center}
  .es-k .lg small.esx-logo,.es-cn .lg small.esx-logo{width:150px;height:30px;margin:0 auto 6px;background:url(/play-preview/img/logo-light.png) center/contain no-repeat;opacity:1;letter-spacing:0}.es-cn .lg small.esx-logo{width:110px;height:22px}
  .es-opts #esCards{min-height:56px;min-width:124px;font-size:17px;background:var(--brand);color:#fff;display:inline-flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 3px 0 var(--brand-dd)}.es-opts #esCards svg{width:22px;height:22px;flex:none}

  /* styleC-20261108: printed Style C board look (cream board, dark-teal ink, printed group colours, logo + decks in the middle) */
  .es{--ink-c:#133c40;--cream:#fbf8f1;--cell:#fefdf9;--plum:#8e3c6d}
  .es-bw{border-radius:6px}
  .es-b{background:var(--cream);border:3px solid var(--ink-c);border-radius:6px;font-size:calc(var(--bs) * .0158);box-shadow:0 10px 30px rgba(19,60,64,.18)}
  .es-c{background:var(--cell);border:.75px solid var(--ink-c);color:var(--ink-c);font-weight:800;letter-spacing:-.005em}
  .es-c .es-bar{height:23%;box-shadow:inset 0 -1.5px 0 var(--ink-c)}.es-c.t .es-bar{box-shadow:inset 0 1.5px 0 var(--ink-c)}
  .es-c.l .es-bar,.es-c.r .es-bar{width:23%}.es-c.l .es-bar{box-shadow:inset 1.5px 0 0 var(--ink-c)}.es-c.r .es-bar{box-shadow:inset -1.5px 0 0 var(--ink-c)}
  .es-c .pr{color:var(--ink-c);font-weight:700;opacity:.85}
  .es-c svg{color:#017785}.es-c.t-om svg,.es-c.t-om .nm>span{color:var(--plum)}.es-c.t-s svg,.es-c.t-tax svg,.es-c.t-u.k-wifi svg{color:var(--ink-c)}.es-c.t-gr svg{width:2.4em}
  .es-c.b.t-om{box-shadow:inset 0 calc(var(--bs) * .016) 0 var(--plum)}.es-c.t.t-om{box-shadow:inset 0 calc(var(--bs) * -.016) 0 var(--plum)}.es-c.l.t-om{box-shadow:inset calc(var(--bs) * -.016) 0 0 var(--plum)}.es-c.r.t-om{box-shadow:inset calc(var(--bs) * .016) 0 0 var(--plum)}
  .es-c.b.t-gr{box-shadow:inset 0 calc(var(--bs) * .016) 0 #017785}.es-c.t.t-gr{box-shadow:inset 0 calc(var(--bs) * -.016) 0 #017785}.es-c.l.t-gr{box-shadow:inset calc(var(--bs) * -.016) 0 0 #017785}.es-c.r.t-gr{box-shadow:inset calc(var(--bs) * .016) 0 0 #017785}
  .es-c.b.t-om,.es-c.b.t-gr{padding-top:calc(var(--bs) * .016)}.es-c.t.t-om,.es-c.t.t-gr{padding-bottom:calc(var(--bs) * .016)}.es-c.l.t-om,.es-c.l.t-gr{padding-right:calc(var(--bs) * .016)}.es-c.r.t-om,.es-c.r.t-gr{padding-left:calc(var(--bs) * .016)}
  .es-c.ic .nm>span{white-space:normal;overflow-wrap:anywhere}.es-c.l.ic .nm>span,.es-c.r.ic .nm>span{font-size:.92em}
  .es-c .hs{background:#fff;box-shadow:0 0 0 1px var(--ink-c)}.es-c .vl{color:var(--ink-c);box-shadow:0 0 0 1px var(--ink-c)}
  .es-c.mo{background:repeating-linear-gradient(135deg,var(--cell) 0 6px,#efe9dc 6px 12px);color:#8b9393}
  .es-c.cn{background:var(--cream);color:var(--ink-c);overflow:hidden}.es-c.cn b{display:block;font-weight:800;letter-spacing:.03em}.es-c.cn small{color:var(--ink-c);opacity:.75}
  .es-c.cn-go{padding:0}.es-c.cn-go .gw{display:flex;flex-direction:column;align-items:center;gap:.2em;transform:rotate(-45deg);width:100%}
  .es-c.cn-go .gw small{font-size:.58em;line-height:1.1;font-weight:800;text-transform:uppercase;letter-spacing:.03em;opacity:.8;max-width:56%}
  .es-c.cn-go .gi{font-family:Gilda,Georgia,serif;font-weight:400;color:#017785;font-size:1.75em;line-height:1;letter-spacing:0;white-space:nowrap}
  .es-c.cn-go .ga{display:block;width:44%;color:#017785;transform:rotate(45deg);margin-top:.15em}.es-c.cn-go .ga svg{display:block;width:100%;height:auto;color:#017785}
  .es-c.cn-jail{padding:0;justify-content:flex-end;align-items:flex-start}.es-c.cn-jail .jl{position:absolute;top:0;right:0;width:70%;height:70%;background:#d9eef0;box-shadow:inset 1.5px -1.5px 0 var(--ink-c);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:.95em}
  .es-c.cn-jail .jl{font-size:.8em}.es-c.cn-jail .jl svg{width:2.2em;height:2.2em}.es-c.cn-jail .jv{position:absolute;left:0;bottom:2%;width:100%;text-align:center;font-weight:800;opacity:.85;font-size:.72em;text-transform:uppercase;letter-spacing:.04em}
  .es-c.cn-park>*{transform:rotate(-45deg)}.es-c.cn-gtj>*{transform:rotate(45deg)}.es-c.cn-park small{font-size:.66em}.es-c.cn-park svg{color:#017785}.es-c.cn-gtj svg{color:var(--plum)}.es-c.cn-gtj b{color:var(--ink-c)}
  .es-ctr{background:var(--cream);box-shadow:inset 0 0 0 1px var(--ink-c);overflow:hidden}
  .esc-dk{position:absolute;width:27%;aspect-ratio:1.48;border:0;padding:0;border-radius:9%/13%;color:#fff;transform:rotate(-45deg);box-shadow:0 0 0 2px var(--ink-c),0 6px 14px rgba(19,60,64,.25);display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:0;-webkit-tap-highlight-color:transparent;font:inherit}
  .esc-dk>span{position:absolute;inset:6%;border:1.5px solid rgba(255,255,255,.55);border-radius:7%/11%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4%;pointer-events:none}
  .esc-dk svg{width:30%;height:auto;color:#fff}.esc-dk b{font-size:calc(var(--bs) * .019);font-weight:800;letter-spacing:.08em;text-transform:uppercase;line-height:1.05;text-align:center}
  .esc-dk.gr{background:#017785;top:6%;left:3%}.esc-dk.om{background:var(--plum);bottom:6%;right:3%}
  .es-k{color:var(--ink-c);position:relative;z-index:1}.es-k .lg,.es-cn .lg{font-family:Manrope,sans-serif;text-align:center;display:flex;flex-direction:column;align-items:center}
  .es-k .lg small.esx-logo,.es-cn .lg small.esx-logo{background-image:url(/play-preview/img/logo.png);width:min(62%,300px);height:calc(var(--bs) * .085);max-height:74px;margin:0 auto 4px}
  .esx-tg{display:block;font-weight:800;font-size:calc(var(--bs) * .021);letter-spacing:.18em;text-transform:uppercase;color:var(--ink-c);white-space:nowrap}
  .esx-fm{display:block;font-family:Gilda,Georgia,serif;font-style:normal;font-size:calc(var(--bs) * .021);color:#017785;border-top:1.5px solid #017785;margin-top:5px;padding-top:3px}
  .es-msg{color:var(--ink-c);text-shadow:none}.es-die{box-shadow:0 0 0 1.5px var(--ink-c),0 4px 0 #d6cfc0,0 6px 12px rgba(19,60,64,.18)}.es-die i.on{background:var(--ink-c)}
  .es-k .es-btn.y{background:#017785;color:#fff;box-shadow:0 3px 0 #014b54}.es-k .es-btn.o{background:#fff;color:#014b54;box-shadow:inset 0 0 0 2px #017785}
  .es-clock{background:#fff;color:var(--ink-c);box-shadow:inset 0 0 0 1.5px var(--ink-c)}
  .es-sh{box-shadow:0 0 0 2px var(--ink-c),0 10px 26px rgba(19,60,64,.22)}.es-sh .t{font-family:Manrope,sans-serif;box-shadow:inset 0 -1.5px 0 var(--ink-c)}
  .es-cn{color:var(--ink-c);position:relative;z-index:1}.es-cn .lg small.esx-logo{width:min(70%,220px);height:calc(var(--bs) * .1)}.es-cn .esx-tg{font-size:calc(var(--bs) * .025)}.es-cn .esx-fm{font-size:calc(var(--bs) * .028)}
  .es.nar .esc-dk{width:30%}.es.nar .esc-dk b{font-size:calc(var(--bs) * .024)}.es.small .esc-dk b{display:none}
  .es-below{background:var(--cream);border:2px solid var(--ink-c);border-radius:14px}
  .es-pn{border-color:#d8d2c4}.es-pn.on{border-color:#017785}
  .es-c.tdov{box-shadow:inset 0 0 0 3px #017785}
  </style><div class="es" id="esW"><div class="es-col L"><div class="es-pns" id="esL"></div></div><div><div class="es-bw" id="esBW"><div class="es-b" id="esB"></div></div></div><div class="es-col R" id="esRC"><div class="es-pns" id="esR"></div></div></div>
  <div class="es-opts" id="esO"><button class="es-btn" id="esCards" aria-haspopup="dialog">${CARDS_IC}Cards</button><button class="es-btn" id="esFast" aria-pressed="${fast}">Fast</button><button class="es-btn" id="esFace" aria-pressed="${faceSides}">Table view</button><button class="es-btn" id="esZoom" aria-pressed="false">Zoom board</button></div>`;
  const $ = s => stage.querySelector(s), W = $('#esW'), B = $('#esB'), BW = $('#esBW');
  // cashview-20261108: cash display setting. Ushey Nov 8: default "leave as is", a choice of the other views, a small cash icon in every view.
  // asnow (DEFAULT, unchanged) | stacks | box | pile (the A/B/C bills previews) | small (small icon + total; tap = cash box) | hidden. Player pick > admin default (Admin > Settings > Estates cash).
  const CVM = [['asnow', 'As now', 'The big number in each player box'], ['stacks', 'Stacks', 'Number plus stacks of bills'], ['box', 'Cash box', 'Number plus a cash box with the bills'], ['pile', 'Pile', 'A pile of bills with the total'], ['small', 'Small icon', 'A small cash icon. Tap it to see the bills'], ['hidden', 'Hidden', 'No cash shown']], CVK = CVM.map(x => x[0]), CVL = { stacks: 'A', box: 'B', pile: 'C' };
  const lsg = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, lss = (k, x) => { try { if (x == null) localStorage.removeItem(k); else localStorage.setItem(k, x); } catch (e) { } };
  let cashPick = CVK.includes(lsg('rp:estates:cash')) ? lsg('rp:estates:cash') : '', cashDef = CVK.includes(lsg('rp:estates:cashdef')) ? lsg('rp:estates:cashdef') : 'asnow', CV = null, CVP = null, cvMenu = null;
  { const q = new URLSearchParams(location.search).get('cash'); if (CVK.includes(q)) cashPick = q; }
  const cashMode = () => cashPick || cashDef;
  const cvLoad = () => CVP || (CVP = import('./estates-cash.js' + new URL(import.meta.url).search).then(m => { CV = m; if (!dead && CVL[cashMode()]) panels(); return m; }));
  const CPILL_IC = '<svg class="es-cic" viewBox="0 0 28 18" aria-hidden="true"><rect x="5" y="1" width="22" height="13" rx="2.2" fill="#9dd5da" stroke="#fff" stroke-width="1.2"/><rect x="1" y="4" width="22" height="13" rx="2.2" fill="#017785" stroke="#fff" stroke-width="1.2"/><circle cx="12" cy="10.5" r="3.6" fill="none" stroke="#fff" stroke-width="1.3"/><path d="M4.2 7.2h1.6M18.2 13.8h1.6" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/></svg>';
  const cvBtn = () => { const b = stage.querySelector('#esCash'); if (b) { const m = CVM.find(x => x[0] === cashMode()); b.setAttribute('aria-label', 'Cash view: ' + m[1]); b.querySelector('small').textContent = m[1]; } };
  function cashCell(p, k) { const m = cashMode(), A = CVL[m];
    if (p.out || m === 'asnow' || (A && !CV)) return `<div class="cash">${p.out ? 'Out' : money(p.cash)}</div>`;
    if (m === 'hidden') return '';
    if (m === 'small') return `<button type="button" class="es-cpill" data-cash="${k}" aria-label="${p.name} cash ${money(p.cash)}, tap to see the bills">${CPILL_IC}<span>${money(p.cash)}</span></button>`;
    const face = W.classList.contains('face') && !W.classList.contains('nar') && !W.classList.contains('por');
    return `${A === 'C' ? '' : `<div class="cash">${money(p.cash)}</div>`}${face ? `<div class="cvF"><div class="cvFi">${CV.cashViz(p, A, true)}</div></div>` : CV.cashViz(p, A, W.classList.contains('nar'))}`; }
  function cvFit() { // table view: the bills strip runs along the turned player box
    stage.querySelectorAll('.cvF').forEach(f => { const pn = f.closest('.es-pn'), i = f.firstElementChild; if (!pn || !i) return; pn.style.maxWidth = 'none';
      const L = Math.max(150, Math.min(320, pn.clientHeight - 28)); i.style.width = L + 'px'; const H = i.offsetHeight; f.style.width = H + 'px'; f.style.height = L + 'px'; i.style.transform = `translateX(${H}px) rotate(90deg)`; }); }
  function cvMenuClose() { if (cvMenu) { cvMenu.remove(); cvMenu = null; } }
  function cvMenuOpen() { cvMenuClose(); const cur = cashMode(); cvMenu = document.createElement('div'); cvMenu.className = 'es-cvm'; cvMenu.setAttribute('role', 'dialog'); cvMenu.setAttribute('aria-label', 'Cash view');
    cvMenu.innerHTML = `<div class="es-cvm-c"><div class="es-cvm-h">${CPILL_IC}<b>Cash view</b><button type="button" class="es-cvm-x" aria-label="Close">\u00d7</button></div>${CVM.map(([id, l, d]) => `<button type="button" class="es-cvm-o${id === cur ? ' on' : ''}" role="radio" aria-checked="${id === cur}" data-cvm="${id}"><i></i><span><b>${l}${id === cashDef ? ' <em>default</em>' : ''}</b><small>${d}</small></span></button>`).join('')}</div>`;
    document.body.appendChild(cvMenu);
    cvMenu.addEventListener('click', e => { const o = e.target.closest('[data-cvm]'); if (o) { const v = o.dataset.cvm; cashPick = v === cashDef ? '' : v; lss('rp:estates:cash', cashPick || null); if (CV) CV.closeBox(); if (CVL[v]) cvLoad(); cvMenuClose(); panels(); cvBtn(); return; } if (e.target === cvMenu || e.target.closest('.es-cvm-x')) cvMenuClose(); }); }
  const cvOff = () => { cvMenuClose(); if (CV) CV.closeBox(); };
  if (CVL[cashMode()]) cvLoad();
  fetch('/play-preview/api/estates/config', { cache: 'no-store', credentials: 'same-origin' }).then(r => r.ok ? r.json() : null).then(r => { if (dead || !r || !CVK.includes(r.cash)) return; lss('rp:estates:cashdef', r.cash); if (r.cash !== cashDef) { cashDef = r.cash; if (cashPick === cashDef) { cashPick = ''; lss('rp:estates:cash', null); } if (!cashPick) { if (CVL[cashDef]) cvLoad(); panels(); cvBtn(); } } }).catch(() => { });
  stage.insertAdjacentHTML('beforeend', `<style>
  /* fit2-20261108 phone: tighter roll card + options so the whole game fits above the tab bar */ .es.nar{gap:8px} .es.nar .es-below{padding:8px 10px} .es.nar .es-k{gap:6px} .es.nar .es-btn{min-height:44px;padding:8px 16px} .es.nar .es-sh{border-radius:12px} .es.nar .es-sh .t{padding:6px 12px;font-size:15px} .es.nar .es-sh .bd{padding:5px 12px 2px;font-size:13px;line-height:1.22} .es.nar .es-sh .rt{font-size:11px;line-height:1.12;margin-top:2px} .es.nar .es-k:has(.es-sh) .es-msg{display:none} .es.nar .es-sh .es-btns{padding:6px 10px 8px} .es.por .es-col .es-opts{display:grid;grid-template-columns:1fr 1fr;gap:6px} .es.por .es-col .es-opts>*{width:100%;min-width:0} .es.por .es-col .es-opts #esCards{grid-column:1/3;min-height:48px} .es.fit2c .es-col{gap:8px} .es.fit2c .es-pns{gap:8px} .es.fit2c .es-pn{padding:8px 12px;gap:2px} .es.fit2c .es-pn .cash{font-size:21px} .es.fit2c .es-pn .es-tag{font-size:10.5px} .es.fit2c .es-col .es-opts{gap:6px} .es.fit2c .es-col .es-opts .es-btn{min-height:32px;padding:4px 10px} .es.fit2c .es-col .es-opts #esCards{min-height:44px} .es-opts.nar{margin-top:6px} .es-opts.nar{gap:6px;flex-wrap:nowrap} .es-opts.nar .es-btn{min-height:34px;padding:4px 10px;font-size:13px;min-width:0} .es-opts.nar #esCards{min-height:34px;min-width:0;font-size:13.5px;padding:4px 12px} .es-opts.nar #esCards svg{width:18px;height:18px}

  .es-cpill{display:inline-flex;align-items:center;gap:6px;align-self:flex-start;border:0;border-radius:999px;margin:1px 0;padding:3px 11px 3px 5px;min-height:28px;background:rgba(1,119,133,.1);color:inherit;font:800 14px/1.15 Manrope,system-ui,sans-serif;letter-spacing:-.01em;cursor:pointer;-webkit-tap-highlight-color:transparent}
  .es-pn.on .es-cpill{background:rgba(255,255,255,.2)}.es-cpill .es-cic{width:24px;height:16px;flex:none}.es.face .es-col.L .es-cpill{padding:5px 3px 11px}
  .es-opts #esCash{display:inline-flex;align-items:center;gap:6px}.es-opts #esCash .es-cic{width:24px;height:16px;flex:none}.es-opts #esCash small{font-weight:700;opacity:.7;font-size:12px}.es-opts #esCash[aria-expanded=true]{background:var(--brand);color:#fff}
  .es-cvm{position:fixed;inset:0;z-index:8900;background:rgba(13,21,23,.45);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Manrope,system-ui,sans-serif}
  .es-cvm-c{width:min(360px,100%);max-height:calc(100% - 20px);overflow:auto;background:#fff;color:#0d1517;border-radius:20px;padding:14px;box-shadow:0 14px 40px rgba(0,0,0,.3)}
  .es-cvm-h{display:flex;align-items:center;gap:9px;margin:2px 4px 10px;font-size:18px}.es-cvm-h .es-cic{width:28px;height:18px}.es-cvm-x{margin-left:auto;width:36px;height:36px;border-radius:50%;border:0;background:#eef3f4;color:#0d1517;font:800 20px/1 Manrope,sans-serif}
  .es-cvm-o{display:flex;align-items:center;gap:12px;width:100%;text-align:left;border:2px solid #e3e9ea;background:#fff;color:#0d1517;border-radius:14px;padding:10px 12px;margin-top:7px;font-family:inherit;min-height:54px}
  .es-cvm-o i{width:20px;height:20px;border-radius:50%;border:2px solid #9aa8ac;flex:none}.es-cvm-o.on{border-color:#017785;background:#eaf6f7}.es-cvm-o.on i{border:6px solid #017785}
  .es-cvm-o b{display:block;font-size:15.5px}.es-cvm-o b em{font-style:normal;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:#017785;margin-left:6px}.es-cvm-o small{display:block;font-size:12.5px;color:#5b6a6e;font-weight:600;margin-top:1px}
  </style>`);
  stage.querySelector('#esO').insertAdjacentHTML('beforeend', `<button class="es-btn" id="esCash" aria-haspopup="dialog">${CPILL_IC}Cash <small></small></button>`); cvBtn();
  stage.querySelector('#esCash').addEventListener('click', () => cvMenuOpen());
  stage.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-cash]'); if (!b) return; const k = +b.dataset.cash; if (CV && CV.boxFor() === k) { CV.closeBox(); return; } cvLoad().then(m => { if (!dead && S.players[k]) m.openBox(S.players[k], k, b); }); });
  // board cells
  SPACES.forEach((s, i) => {
    const c = document.createElement('button'), [r, col] = gridPos(i); c.className = 'es-c ' + (i % 10 ? side(i) : ''); c.style.gridArea = `${r}/${col}`; c.dataset.sp = i;
    const corner = i % 10 === 0;
    if (corner) { c.classList.add('cn', 'cn-' + s.t); c.innerHTML = { go: `<span class="gw"><small>Collect $200 as you pass</small><span class="gi">Check-In</span><span class="ga">${ICON.arrow}</span></span>`, jail: `<span class="jl">${ICON.key}<b>LOST KEY</b></span><small class="jv">Just visiting</small>`, park: `${ICON.tub}<b>HOT TUB</b><small>Rest a while</small>`, gtj: `${ICON.key}<b>GO TO<br>LOST KEY</b>` }[s.t]; } // styleC-20261108
    else if (s.t === 'p') c.innerHTML = `<span class="es-bar" style="background:${G[s.g][1]}"></span><span class="nm ${fit(s.n)}">${s.n}</span><span class="pr">$${s.price}</span>`;
    else { c.classList.add('ic', 't-' + s.t); if (s.k) c.classList.add('k-' + s.k); const ic = s.t === 'u' ? ICON[s.k] : s.t === 'gr' ? ICON.gr3 : s.t === 'tax' ? ICON.coin : ICON[s.t] || ''; c.innerHTML = `<span class="nm">${ic}<span>${s.n}</span></span><span class="pr">${s.price ? '$' + s.price : s.amt ? 'Pay $' + s.amt : ''}</span>`; }
    B.appendChild(c);
  });
  stage.insertAdjacentHTML('beforeend', `<style>/* rentlabels-20261112 + aimove-20261112 */
  .es-sh .es-ot{margin-bottom:2px}
  .es-sh .rt .rh{grid-column:1/-1;font-style:normal;font-weight:800;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#017785;margin:3px 0 1px;font-family:Manrope,system-ui,sans-serif}
  .es-sh .rt .rh small{font-size:11px;letter-spacing:0;text-transform:none;font-weight:600;color:var(--muted,#6b7a7d);margin-left:4px}
  .es-sh .rt b{color:var(--ink,#0d1517);font-weight:800}
  .es.nar .es-sh .rt .rh{font-size:11px;margin:2px 0 0}.es.nar .es-sh .rt .rh small{font-size:10.5px}
  .esv-deed .sec{text-align:center;font:800 12.5px/1 Manrope,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#017785;margin:2px 0 4px;display:flex;align-items:center;gap:10px}
  .esv-deed .sec::before,.esv-deed .sec::after{content:'';flex:1;border-top:1px solid #cfe3e5}
  .es-note{width:100%;background:#fff;color:#0d1517;border-radius:16px;overflow:hidden;box-shadow:0 0 0 2px var(--ink-c,#133c40),0 10px 26px rgba(19,60,64,.22);animation:esNoteIn .28s ease-out;font-family:Manrope,system-ui,sans-serif;text-align:left}
  .es-note .nh{display:flex;align-items:center;gap:8px;padding:8px 14px;background:#017785;color:#fff;font-weight:800;font-size:12.5px;letter-spacing:.1em;text-transform:uppercase}
  .es-note.pay .nh{background:#133c40}
  .es-note .nh i{flex:none;width:12px;height:12px;border-radius:50%;box-shadow:0 0 0 2px #fff}
  .es-note .nb{display:flex;align-items:center;gap:12px;padding:14px 16px 15px;font-weight:800;font-size:18px;line-height:1.3;letter-spacing:-.01em}
  .es-note .sw{flex:none;width:8px;align-self:stretch;min-height:26px;border-radius:4px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.12)}
  .es.nar .es-note{border-radius:12px}.es.nar .es-note .nh{padding:6px 12px;font-size:11.5px}.es.nar .es-note .nb{padding:10px 12px 11px;font-size:16px;gap:10px}
  .es-k:has(.es-note) .es-msg{display:none}
  .es-cd{font-weight:700;line-height:1.35}
  .es-note .nh em,.es-tap{margin-left:auto;font-style:normal;font-weight:700;font-size:11px;letter-spacing:0;text-transform:none;opacity:.8}
  .es-tap{display:block;margin:6px 0 0;text-align:right;color:var(--muted,#6b7a7d)}
  .es-note,.es-sh:has([data-skip]){cursor:pointer}
  .es-nsh .t{box-shadow:none}
  .es-nsh .bd{padding-bottom:10px}
  .es-act{font-weight:800;font-size:16px;line-height:1.3;color:#0d1517;margin:2px 0 6px}
  .es.nar .es-act{font-size:14px;margin:1px 0 3px}.es.nar .es-nsh .nh{padding:5px 12px}
  .es-fx{display:inline-block;margin-left:8px;padding:2px 10px;border-radius:999px;font-size:13px;font-weight:800;font-style:normal;background:#eceff0;color:#3d4b4e;white-space:nowrap}
  .es-fx.up{background:#dff1f3;color:#01606b}
  .es-fly{position:fixed;z-index:160;display:flex;flex-direction:column;align-items:center;gap:10px;font-family:Manrope,system-ui,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent}
  .es-fly.ask{cursor:default}
  .es-fly .fi{position:relative;width:100%;transform-style:preserve-3d;will-change:transform;border-radius:14px}
  .es-fly .fb,.es-fly.flip .ff{position:absolute;inset:0;-webkit-backface-visibility:hidden;backface-visibility:hidden}
  .es-fly.flip .ff{visibility:hidden}.es-fly.flip.shown .ff{visibility:visible}.es-fly.flip.shown .fb{visibility:hidden}
  .es-fly .ff .es-card{width:100%;height:100%;min-height:0;animation:none;box-shadow:0 16px 30px rgba(6,30,34,.32)}
  .es-fly .ff .esv-deed{margin:0;box-shadow:0 16px 30px rgba(6,30,34,.32);text-align:left}
  .es-fly .fl-lb{display:flex;align-items:center;gap:8px;max-width:100%;padding:7px 14px;border-radius:999px;background:#fff;color:#0d1517;font-weight:800;font-size:14px;line-height:1.2;box-shadow:0 0 0 2px #133c40,0 6px 16px rgba(6,30,34,.22);text-align:center}
  .es-fly .fl-lb i{flex:none;width:11px;height:11px;border-radius:50%;box-shadow:0 0 0 2px #fff,0 0 0 3px rgba(0,0,0,.15)}
  .es-fly .fl-ac{display:flex;gap:8px;justify-content:center}
  .es-fly .fl-ac em{font-style:normal;font-weight:700;font-size:12.5px;color:#fff;background:rgba(19,60,64,.82);padding:5px 12px;border-radius:999px}
  .es-fly .fl-ac .es-btn{min-height:48px;min-width:120px;box-shadow:0 0 0 2px #133c40,0 6px 14px rgba(6,30,34,.25)}
  .es-cbk{width:100%;height:100%;border-radius:12px;color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 2px #133c40,0 16px 30px rgba(6,30,34,.3);position:relative}
  .es-cbk.gr{background:#017785}.es-cbk.om{background:var(--plum,#8e3c6d)}
  .es-cbk>span{position:absolute;inset:6%;border:1.5px solid rgba(255,255,255,.55);border-radius:8px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px}
  .es-cbk svg{width:30%;height:auto;fill:currentColor}.es-cbk b{font-weight:800;font-size:18px;letter-spacing:.08em;text-transform:uppercase;line-height:1.05;text-align:center}
  .es-draw.mini{gap:6px}
  .es-fly .fl-lb{white-space:nowrap;max-width:94vw;overflow:hidden;text-overflow:ellipsis}
  .es-flying .es-k .es-sh,.es-flying .es-k .es-note{visibility:hidden}
  .es-fly.tight .esv-deed hr:not(.th),.es-fly.tight .esv-deed hr:not(.th)~.r,.es-fly.tight .esv-deed .ft{display:none}
  .es-fly.tight .esv-deed .db{padding-top:6px;padding-bottom:6px}.es-fly.tight .esv-deed .ow{margin-top:5px;padding:6px 10px}
  .es-fly.tighter .esv-deed .nt{display:none}.es-fly.tighter .esv-deed .r{padding:1px 6px;font-size:13.5px}.es-fly.tighter .esv-deed .dh{padding:8px 8px 9px}.es-fly.tighter .esv-deed .dh .nm{font-size:19px}

  .es-k:has(.es-draw) .es-msg,.es-k:has(.es-end) .es-msg{display:none}
  .es-draw{width:100%;display:flex;flex-direction:column;align-items:center;gap:8px;cursor:default}
  .es-draw[data-skip]{cursor:pointer}
  .es-draw .dw{display:flex;align-items:center;gap:7px;font:800 12.5px/1.2 Manrope,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-c,#133c40)}
  .es-draw .dw i{width:11px;height:11px;border-radius:50%;box-shadow:0 0 0 2px #fff,0 0 0 3px rgba(0,0,0,.15)}
  .es-draw .es-btns{width:100%;justify-content:center}
  .es-draw .es-tap{margin:0;text-align:center}
  .es-card{width:min(100%,360px);min-height:190px;background:#fff;border:2px solid #133c40;border-radius:14px;padding:6px;display:flex;flex-direction:column;box-shadow:0 14px 30px rgba(19,60,64,.25),0 3px 0 #d6cfc0;animation:esFlip .55s cubic-bezier(.2,.8,.2,1);text-align:center}
  .es-card .ch{display:flex;align-items:center;justify-content:center;gap:9px;padding:9px 10px;border-radius:8px;color:#fff;font:800 14px/1 Manrope,system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase}
  .es-card.gr .ch{background:#017785}.es-card.om .ch{background:#8e3c6d}
  .es-card .ch svg{width:30px;height:20px;flex:none;fill:currentColor}
  .es-card .cb{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:14px 14px 8px;border-bottom:1px solid #e6ecec}
  .es-card .cb p{margin:0;font-family:Gilda,Georgia,serif;font-size:19px;line-height:1.32;color:#0d1517}
  .es-card .es-fx{margin:0;font-size:15px;padding:4px 14px}
  .es-card .cf{display:block;height:20px;width:96px;margin:6px auto 2px;background:url(/play-preview/img/logo.png) center/contain no-repeat}
  .es.nar .es-card{min-height:150px;border-radius:12px}.es.nar .es-card .cb{padding:9px 10px 6px;gap:7px}.es.nar .es-card .cb p{font-size:16px}.es.nar .es-card .ch{padding:7px 8px;font-size:12.5px}
  @keyframes esFlip{0%{opacity:0;transform:perspective(900px) translateY(14px) rotateY(75deg)}60%{opacity:1}100%{opacity:1;transform:none}}
  .es-end{width:100%;background:#fff;color:#0d1517;border-radius:16px;overflow:hidden;box-shadow:0 0 0 2px var(--ink-c,#133c40),0 12px 28px rgba(19,60,64,.22);font-family:Manrope,system-ui,sans-serif;text-align:left;animation:esNoteIn .35s ease-out}
  .es-end .eh{background:#017785;color:#fff;padding:12px 16px 13px}.es-end.lose .eh{background:#133c40}
  .es-end .eh small{display:block;font-weight:800;font-size:11.5px;letter-spacing:.14em;text-transform:uppercase;opacity:.85}
  .es-end .eh h3{margin:3px 0 0;font-family:Gilda,Georgia,serif;font-weight:400;font-size:26px;line-height:1.15}
  .es-end .ew{margin:12px 16px 4px;font-weight:800;font-size:16px;line-height:1.35}
  .es-end .est{list-style:none;margin:8px 12px 0;padding:0;display:flex;flex-direction:column;gap:4px}
  .es-end .est li{display:grid;grid-template-columns:22px 14px 1fr auto;grid-template-rows:auto auto;column-gap:8px;align-items:center;padding:7px 10px;border-radius:10px;background:#f3f6f6}
  .es-end .est li:first-child{background:#e3f2f3;box-shadow:inset 3px 0 0 #017785}
  .es-end .est li.out{opacity:.62}
  .es-end .est .rk{grid-row:1/3;font-weight:800;color:#017785;font-size:15px}
  .es-end .est i{grid-row:1/3;width:12px;height:12px;border-radius:50%;box-shadow:0 0 0 2px #fff,0 0 0 3px rgba(0,0,0,.14)}
  .es-end .est b{font-size:15px}
  .es-end .est .mt{grid-column:3;font-size:12.5px;color:#5b6b6e;font-weight:600}
  .es-end .est .wv{grid-column:4;grid-row:1/3;font-weight:800;font-size:16px}
  .es-end .en{margin:6px 16px 0;font-size:12px;color:#6b7a7d;font-weight:600}
  .es-end .es-btns{padding:12px 12px 14px;justify-content:center}
  .es.nar .es-end .eh{padding:9px 12px}.es.nar .es-end .eh h3{font-size:22px}.es.nar .es-end .ew{margin:9px 12px 2px;font-size:14.5px}.es.nar .es-end .est{margin:6px 8px 0}.es.nar .es-end .en{margin:4px 12px 0}
  .es-dl{position:fixed;z-index:150;transform:translate(-100%,0);pointer-events:none;font:800 15px/1 Manrope,system-ui,sans-serif;padding:5px 10px;border-radius:999px;color:#fff;background:#017785;box-shadow:0 4px 12px rgba(0,0,0,.18);animation:esDl 1.9s ease-out forwards;white-space:nowrap}
  .es-dl.dn{background:#3d4b4e}
  @keyframes esDl{0%{opacity:0;margin-top:8px}12%{opacity:1;margin-top:0}70%{opacity:1}100%{opacity:0;margin-top:-22px}}
  @media (prefers-reduced-motion:reduce){.es-card,.es-end{animation:none}.es-dl{animation-duration:2.4s}}
  @keyframes esNoteIn{from{opacity:0;transform:translateY(6px) scale(.98)}to{opacity:1;transform:none}}
  @media (prefers-reduced-motion:reduce){.es-note{animation:none}}
  </style>`);
  const CTR = document.createElement('div'); CTR.className = 'es-ctr'; B.appendChild(CTR);
  CTR.insertAdjacentHTML('beforeend', `<button class="esc-dk gr" data-deck="gr" aria-label="Guest Review cards"><span>${ICON.gr3}<b>Guest<br>Review</b></span></button><button class="esc-dk om" data-deck="om" aria-label="Owner's Mail cards"><span>${ICON.om}<b>Owner’s<br>Mail</b></span></button>`); // styleC-20261108: the two printed decks
  CTR.addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-deck]')) openViewer('decks'); });
  const CN = document.createElement('div'); CN.className = 'es-cn'; CTR.appendChild(CN); const K = document.createElement('div'); K.className = 'es-k'; CTR.appendChild(K);
  K.addEventListener('click', e => { const en = e.target.closest('[data-end]'); if (en && S.end) { if (en.dataset.end === 'again') { S.end.go = null; timers.forEach(clearTimeout); const r = document.getElementById('restart'); if (r) r.click(); else S.end.go && S.end.go(); } else S.end.go && S.end.go(); return; }
    if (skipNote && e.target.closest('[data-skip],.es-note,.es-sh')) skipNote(); });   // aimove-20261112: tap the Relaxtay card to move on
  const BELOW = document.createElement('div'); BELOW.className = 'es-below';
  const toks = S.players.map(p => { const t = document.createElement('span'); t.className = 'es-tok'; t.style.background = p.color; t.title = p.name; B.appendChild(t); return t; });
  const cells = [...B.querySelectorAll('.es-c')];
  // ---- layout ----
  let nar = false;
  function layout() {
    if (dead) return; const w = stage.clientWidth || 1000; nar = w < 760; const por = !nar && window.innerHeight > window.innerWidth * 1.1; W.classList.toggle('nar', nar); W.classList.toggle('por', por); W.classList.toggle('face', faceSides && !nar && !por);
    const top = stage.getBoundingClientRect().top + window.scrollY; let bs;
    if (nar) { bs = zoom ? Math.max(660, w) : Math.max(330, w); W.classList.toggle('small', !zoom && bs < 560); BW.style.width = '100%'; if (K.parentNode !== BELOW) { BELOW.appendChild(K); W.appendChild(BELOW); } }
    else { const colw = por ? 0 : faceSides ? 2 * 150 : 2 * 184; bs = Math.round(Math.max(470, Math.min(window.innerHeight - Math.max(0, top - window.scrollY) - 14 - (por ? 130 : 0), w - colw - (por ? 0 : 40), por ? 1100 : 860))); W.classList.remove('small'); BW.style.width = ''; if (K.parentNode !== CTR) { CTR.appendChild(K); BELOW.remove(); } }
    W.style.setProperty('--bs', bs + 'px'); W.style.setProperty('--np', N); W.style.setProperty('--pc', faceSides ? Math.ceil(N / 2) : 1); place(true);
    const O = $('#esO'); O.classList.toggle('nar', nar); if (nar || (faceSides && !nar)) { if (O.parentNode !== stage) stage.appendChild(O); } else if (O.parentNode !== $('#esRC')) $('#esRC').appendChild(O);
    const L = $('#esL'), R = $('#esR'); const lefts = nar ? S.players : (pass ? S.players.slice(0, Math.ceil(N / 2)) : [S.players[0]]);
    L.dataset.ids = lefts.map(p => p.i).join(','); R.dataset.ids = nar ? '' : S.players.filter(p => !lefts.includes(p)).map(p => p.i).join(',');
    panels(); esFit(true);
  }
  /* fit2-20261108: keep the whole game (board + player panels + roll card + options) above the iPad home bar / phone tab bar, no scrolling.
     The tallest card seen below/after the board is remembered so the board does not jump size every turn. */
  let esTail = 0, esMode = '', esRO = null, esRaf = 0;
  function esFit(fromLayout) { if (dead || (nar && zoom)) return; const mode = (nar ? 'n' : '') + (W.classList.contains('por') ? 'p' : '') + (W.classList.contains('face') ? 'f' : ''); if (mode !== esMode) { esMode = mode; esTail = 0; W.classList.remove('fit2c'); }
    const w = stage.clientWidth || 1000, sy = window.scrollY, br = BW.getBoundingClientRect(), side = !nar && !W.classList.contains('por'), tail = Math.max(0, stage.getBoundingClientRect().bottom - (side ? W.getBoundingClientRect().bottom : br.bottom)); esTail = Math.max(esTail, tail);
    if (side) { const lim = __fit2Limit(); let tall = false; W.querySelectorAll('.es-col').forEach(c => { if (c.getBoundingClientRect().bottom + sy > lim) tall = true; }); if (tall) W.classList.add('fit2c'); }
    const cur = parseFloat(W.style.getPropertyValue('--bs')) || br.width, room = __fit2Limit() - (br.top + sy) - esTail - 2, mn = nar ? Math.min(w, 250) : 420;
    if (nar) B.style.marginLeft = B.style.marginRight = 'auto';
    if (room < cur - 0.5) { const nb = Math.round(Math.max(mn, room)); if (nb < cur - 0.5) { W.style.setProperty('--bs', nb + 'px'); place(true); } }
    if (!esRO && window.ResizeObserver) { esRO = new ResizeObserver(() => { if (!esRaf) esRaf = requestAnimationFrame(() => { esRaf = 0; esFit(false); }); }); esRO.observe(stage); } }
  function tokPos(p, k) {
    const c = cells[p.pos], here = S.players.filter(q => !q.out && q.pos === p.pos), j = here.indexOf(p), n = here.length;
    let x = c.offsetLeft + c.offsetWidth / 2, y = c.offsetTop + c.offsetHeight / 2;
    if (p.pos === JAIL && p.jail) { x = c.offsetLeft + c.offsetWidth * .62; y = c.offsetTop + c.offsetHeight * .38; }
    if (n > 1) { const d = c.offsetWidth * .2; x += (j % 2 ? d : -d) * (n > 1 ? 1 : 0); y += (j > 1 ? d : n > 2 ? -d : 0); }
    return [x, y];
  }
  function place(instant) { S.players.forEach((p, k) => { const t = toks[k]; t.style.display = p.out ? 'none' : ''; if (instant) t.style.transition = 'none'; const [x, y] = tokPos(p, k); t.style.left = x + 'px'; t.style.top = y + 'px'; t.classList.toggle('cur', k === S.turn); if (instant) { t.offsetWidth; t.style.transition = ''; } }); }
  // ---- render ----
  const cur = () => S.players[S.turn];
  const myTurnHuman = () => RM ? !S.over && (S.deal ? S.deal.to === RM.seat : S.who === RM.seat) : !S.over && !cur().cpu;
  function panels() {
    for (const col of [$('#esL'), $('#esR')]) {
      const ids = (col.dataset.ids || '').split(',').filter(Boolean).map(Number);
      col.innerHTML = ids.map(k => { const p = S.players[k], on = k === S.turn && !S.over; const props = S.own.map((o, i) => o === k ? i : -1).filter(i => i >= 0);
        return `<div class="es-pn${on ? ' on' : ''}${p.out ? ' out' : ''}" data-pl="${k}"><div class="hd"><span class="dot" style="background:${p.color}"></span>${pass && !p.cpu && !RM ? `<span data-pname="${k}" role="button" aria-label="Change player names" style="display:inline-flex;align-items:center;gap:2px;min-width:0;overflow:hidden;text-overflow:ellipsis">${p.name}<svg class="nm-pen" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" style="flex:none;opacity:.5;margin-left:2px"><path fill="currentColor" d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25zm17.7-10.2a1 1 0 0 0 0-1.42l-2.34-2.33a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></span>` : p.name}</div>${cashCell(p, k)}
        ${on ? `<span class="es-tag turn">${p.cpu ? 'Thinking…' : RM ? (k === RM.seat ? 'Your turn' : 'Playing…') : pass ? 'Your turn' : 'Your turn'}</span>` : `<span class="es-tag">${p.cpu ? 'Relaxtay' : RM ? (k === RM.seat ? 'You' : 'Player ' + (k + 1)) : pass ? 'Player ' + (k + 1) : 'You'}${p.jail ? ' · at Lost Key' : ''}</span>`}
        <div class="chips">${props.map(i => `<i class="${S.mort[i] ? 'm' : ''}" title="${SPACES[i].n}" style="background:${SPACES[i].t === 'p' ? G[SPACES[i].g][1] : SPACES[i].t === 's' ? '#133c40' : '#017785'}"></i>`).join('')}</div>${p.keys ? `<span class="es-tag">Spare Key × ${p.keys}</span>` : ''}</div>`; }).join('');
    }
    cvFit(); if (CV && CV.boxFor() >= 0) CV.updateBox(S.players);   // cashview-20261108
    // moneyfx-20261112: every change of cash floats a clear +$ / −$ beside that player
    const lc = panels.lc || (panels.lc = []); S.players.forEach((q, k) => { const pv = lc[k]; lc[k] = q.cash; if (pv == null || pv === q.cash || dead) return; const el = stage.querySelector(`.es-pn[data-pl="${k}"]`); if (!el) return; const r = el.getBoundingClientRect(); if (!r.width || r.bottom < 0 || r.top > window.innerHeight) return;
      const d = q.cash - pv, f = document.createElement('div'); f.className = 'es-dl ' + (d > 0 ? 'up' : 'dn'); f.textContent = (d > 0 ? '+' : '−') + money(Math.abs(d)); f.style.left = Math.round(r.right - 8) + 'px'; f.style.top = Math.round(r.top + 6) + 'px'; document.body.appendChild(f); setTimeout(() => f.remove(), 2000); });
  }
  function cellsDraw() {
    cells.forEach((c, i) => { if (!BUYABLE(i)) { c.classList.toggle('sel', S.sel === i); return; } const o = S.own[i];
      c.querySelector('.ow')?.remove(); if (o >= 0) { const d = document.createElement('span'); d.className = 'ow'; d.style.background = S.players[o].color; c.appendChild(d); }
      c.classList.toggle('mo', !!S.mort[i]); c.classList.toggle('sel', S.sel === i); const pr = c.querySelector('.pr'); if (pr) pr.textContent = S.mort[i] ? 'Mortgaged' : '$' + SPACES[i].price;
      const bar = c.querySelector('.es-bar'); if (bar) bar.innerHTML = S.lvl[i] === 5 ? '<span class="vl">V</span>' : '<span class="hs"></span>'.repeat(S.lvl[i]);
      c.classList.toggle('hl', S.manage && myTurnHuman() && S.own[i] === S.turn && (canBuild(S, S.turn, i) || canMort(S, S.turn, i) || canUnmort(S, S.turn, i) || canSell(S, S.turn, i)));
    });
  }
  function info(i) {
    const s = SPACES[i], o = S.own[i]; let rows = '';
    // rentlabels-20261112: every price list on a card is RENT (what others pay the owner), never buy options
    const RR = l => l.map(([a, x]) => `<span>${a}</span><b>${x}</b>`).join('');
    if (s.t === 'p') { const b = s.price / 10; rows = RR([['Home only', money(b)], ['Whole group', money(b * 2)], ...[1, 2, 3, 4].map(k => ['With ' + k + ' suite' + (k > 1 ? 's' : ''), money(Math.round(b * MULT[k] / 5) * 5)]), ['With a villa', money(Math.round(b * MULT[5] / 5) * 5)]]); }
    else if (s.t === 's') rows = RR([['Own 1 shuttle', '$25'], ['Own 2 shuttles', '$50'], ['Own 3 shuttles', '$100'], ['Own all 4', '$200']]);
    else if (s.t === 'u') rows = RR([['Own 1 utility', '4 × dice'], ['Own both', '10 × dice']]);
    const extra = s.t === 'p' ? `Suites cost ${money(cost(i))} each` : '';
    const ownTxt = o >= 0 ? `Owned by <b>${S.players[o].name}</b>${S.mort[i] ? ' · mortgaged, no rent' : ''}${S.lvl[i] ? ' · ' + (S.lvl[i] === 5 ? 'villa' : S.lvl[i] + ' suite' + (S.lvl[i] > 1 ? 's' : '')) : ''}` : extra;
    return { title: s.n, price: s.price ? money(s.price) : '', body: `${ownTxt ? `<div class="es-ot">${ownTxt}</div>` : ''}${rows ? `<div class="rt"><i class="rh">Rent <small>what other players pay the owner</small></i>${rows}</div>` : ''}`, color: s.t === 'p' ? G[s.g][1] : 'var(--brand-d)', fg: s.t === 'p' ? G[s.g][3] : '#fff' };
  }
  const sheet = (t, price, body, color, btns, fg = '#fff') => `<div class="es-sh"><div class="t" style="background:${color};color:${fg}"><span>${t}</span><span>${price || ''}</span></div><div class="bd">${body}</div><div class="es-btns">${btns}</div></div>`;
  const btn = (act, label, cls = 'p', dis) => `<button class="es-btn ${cls}" data-act="${act}"${dis ? ' disabled' : ''}>${label}</button>`;
  function mg(i, debt) { let bb = ''; const t = S.turn;
    if (!debt && SPACES[i].t === 'p' && ownsGroup(S, t, SPACES[i].g)) bb += btn('bsuite', S.lvl[i] === 4 ? 'Build villa ' + money(cost(i)) : 'Build suite ' + money(cost(i)), 'p', !canBuild(S, t, i));
    if (S.lvl[i]) bb += btn('ssuite', 'Sell suite +' + money(cost(i) / 2), 'g', !canSell(S, t, i));
    bb += S.mort[i] ? (debt ? '' : btn('unmort', 'Unmortgage ' + money(unmortCost(i)), 'g', !canUnmort(S, t, i))) : btn('mort', 'Mortgage +' + money(SPACES[i].price / 2), 'g', !canMort(S, t, i));
    return bb.replace(/es-btn (p|g)/g, 'es-btn sm $1'); }
  function render() {
    if (dead) return; const p = cur(), me = myTurnHuman(); let h = `<div class="lg"><small class="esx-logo" role="img" aria-label="Relaxtay"></small><b class="esx-tg">The Vacation Rental Game</b><i class="esx-fm">The Relaxtay Family</i></div>`;
    h += `<div class="es-dice${S.rolling ? ' roll' : ''}">${die(S.dice[0])}${die(S.dice[1])}</div><div class="es-msg" aria-live="polite">${S.msg}</div>`;
    if (quick) h += `<span class="es-clock" id="esClock">${clockTxt()}</span>`;
    const ph = S.phase;
    if (S.over) { if (S.end) { const E = S.end, rk = S.players.map((q, k) => ({ q, k, w: worth(S, k), n: S.own.filter(o => o === k).length })).sort((a, b) => (a.q.out - b.q.out) || b.w - a.w);
      h += `<div class="es-end ${E.kind}"><div class="eh"><small>Game over</small><h3>${E.title}</h3></div>${E.why ? `<p class="ew">${E.why}</p>` : ''}<ol class="est">${rk.map((r, j) => `<li class="${r.q.out ? 'out' : ''}"><span class="rk">${j + 1}</span><i style="background:${r.q.color}"></i><b>${r.q.name}</b><span class="mt">${r.q.out ? 'Out of money' : `${money(r.q.cash)} cash · ${r.n} propert${r.n === 1 ? 'y' : 'ies'}`}</span><span class="wv">${r.q.out ? '—' : money(r.w)}</span></li>`).join('')}</ol><p class="en">Worth = cash plus houses, suites and villas.</p><div class="es-btns"><button class="es-btn p" data-end="go">${E.kind === 'win' ? 'See my points' : 'Continue'}</button><button class="es-btn g" data-end="again">Play again</button></div></div>`; } }
    else if (me && ph === 'buy' && S.offer >= 0) { const i = S.offer, f = info(i); h += sheet(f.title, f.price, f.body, f.color, btn('buy', 'Buy ' + money(SPACES[i].price), 'p', p.cash < SPACES[i].price) + btn('pass', 'Pass', 'g'), f.fg); }
    else if (ph === 'card' && S.card && S.card.fly && FLY) { h += `<div class="es-draw mini"><div class="dw"><i style="background:${p.color}"></i>${(S.card.who || p.name) === 'You' ? 'You drew' : (S.card.who || p.name) + ' drew'} a card</div></div>`; }
    else if (ph === 'card' && S.card) { const dk = S.card.deck === 'Guest Review' ? 'gr' : 'om', c = DECKS[dk][1][S.card.k], who = S.card.who || p.name, [cl, tx] = c ? FX(c[1]) : ['', ''];   // realcard-20261112: the draw looks like a real printed card
      h += `<div class="es-draw"${me ? '' : ' data-skip'}><div class="dw"><i style="background:${p.color}"></i>${who === 'You' ? 'You drew' : who + ' drew'} ${dk === 'gr' ? 'a Guest Review' : 'an Owner’s Mail'} card</div><div class="es-card ${dk}" role="img" aria-label="${S.card.deck}: ${S.card.text.replace(/"/g, '&quot;')}"><div class="ch">${dk === 'gr' ? ICON.gr3 : ICON.om || ''}<span>${S.card.deck}</span></div><div class="cb"><p>${S.card.text}</p>${tx ? `<span class="es-fx ${cl}">${tx}</span>` : ''}</div><i class="cf"></i></div>${me ? `<div class="es-btns">${btn('ok', 'OK')}</div>` : RM ? '' : '<em class="es-tap">Tap to continue</em>'}</div>`; }
    else if (S.note) { const n = S.note, sp = n.i >= 0 ? SPACES[n.i] : null, sw = sp ? (sp.t === 'p' ? G[sp.g][1] : sp.t === 's' ? '#133c40' : '#017785') : '';
      const nh = `<div class="nh"><i style="background:${n.color}"></i><span>${n.name}’s move</span><em>Tap to continue</em></div>`;
      if (sp && n.title) { const f = info(n.i); h += `<div class="es-sh es-note es-nsh ${n.tone}" role="status" aria-live="polite" data-skip>${nh}<div class="t" style="background:${f.color};color:${f.fg}"><span>${n.title}</span><span>${n.price}</span></div><div class="bd"><div class="es-act">${n.text}</div>${f.body.replace(/<div class="es-ot">.*?<\/div>/, '')}</div></div>`; }
      else h += `<div class="es-note ${n.tone}" role="status" aria-live="polite" data-skip>${nh}<div class="nb">${sp ? `<span class="sw" style="background:${sw}"></span>` : ''}<span class="tx">${n.text}</span></div></div>`; }
    else if (me && ph === 'debt') { const d = S.debt, i = S.sel, mine = i >= 0 && S.own[i] === S.turn;
      h += sheet((pass ? p.name + ' owes ' : 'You owe ') + money(d.amt), 'Cash ' + money(p.cash), mine ? `<b>${SPACES[i].n}</b>: sell a suite or mortgage it.` : `${d.why}. Tap your houses on the board to sell suites or mortgage them, then pay.`, 'var(--win)', (mine ? mg(i, true) : '') + btn('pay', 'Pay ' + money(d.amt), 'p', p.cash < d.amt) + btn('bankrupt', 'Give up', 'g')); }
    else if (me && S.sel >= 0 && (ph === 'roll' || ph === 'end' || ph === 'jail')) { const i = S.sel, f = info(i);
      const dealB = S.own[i] >= 0 && S.own[i] !== S.turn && BUYABLE(i) && !(SPACES[i].t === 'p' && groupOf(SPACES[i].g).some(k => S.lvl[k])) ? btn('deal', 'Offer ' + money(dealPrice(i)), 'sm p', !canDeal(S, S.turn, i)) : '';
      h += sheet(f.title, f.price, f.body, f.color, (S.own[i] === S.turn ? mg(i) : '') + dealB + btn('close', 'Close', 'sm g'), f.fg); }
    else if (ph === 'deal' && S.deal) { const d = S.deal, f = info(d.i); h += sheet(`${S.players[d.from].name} wants ${SPACES[d.i].n}`, money(d.price), `${pass || S.players[d.from].cpu ? '<b>' + S.players[d.to].name + '</b>, ' : ''}${S.players[d.from].name} offers <b>${money(d.price)}</b> for your house (you paid ${money(SPACES[d.i].price)}).`, f.color, (!RM || d.to === RM.seat ? btn('accept', 'Sell for ' + money(d.price)) + btn('decline', 'No thanks', 'g') : ''), f.fg); }
    else if (!me && S.sel >= 0) { const f = info(S.sel); h += sheet(f.title, f.price, f.body, f.color, btn('close', 'Close', 'sm g'), f.fg); }
    if (!S.over && me && ['roll', 'end', 'jail', 'debt'].includes(ph)) {
      let b = '';
      if (ph === 'jail') { b += btn('roll', 'Roll for doubles', 'y'); b += btn('pay50', 'Pay $50', 'o', p.cash < 50); if (p.keys) b += btn('key', 'Use Spare Key', 'o'); }
      else if (ph === 'roll') b += btn('roll', S.again ? 'Roll again' : 'Roll', 'y');
      else if (ph === 'end') b += btn('end', 'End turn', 'y');
      if (ph !== 'debt') { const anyB = S.own.some((o, i) => o === S.turn); b += btn('manage', S.manage ? 'Done building' : 'Build', 'o', !anyB); }
      h += `<div class="es-btns">${b}</div>`;
    }
    if (h.includes('es-sh') || h.includes('es-note') || h.includes('es-draw') || h.includes('es-end')) h = h.replace(/<div class="lg">.*?<\/div>/, '');
    K.innerHTML = h; CN.innerHTML = `<div class="lg"><small class="esx-logo" role="img" aria-label="Relaxtay"></small><b class="esx-tg">The Vacation Rental Game</b><i class="esx-fm">The Relaxtay Family</i></div><div class="es-dice${S.rolling ? ' roll' : ''}">${die(S.dice[0])}${die(S.dice[1])}</div>`; cellsDraw(); panels(); place(false); status();
    const tgt = faceSides && !nar && pass ? (S.turn < Math.ceil(N / 2) ? 'rotate(90deg)' : 'rotate(-90deg)') : '';
    K.style.transform = tgt;
    if (VW) VW.refresh();
  }
  function status() {
    if (RM && !myTurnHuman()) { if (!S.over) ctx.status(S.deal ? `Waiting for ${S.players[S.deal.to].name} to answer the offer.` : `${cur().name}’s turn.`); return; }   // twodev-20261108
    const p = cur(); if (S.over) return;
    ctx.status(S.phase === 'deal' && S.deal ? `${S.players[S.deal.to].name}: sell ${SPACES[S.deal.i].n} to ${S.players[S.deal.from].name}?` : p.cpu ? `${p.name} is playing…` : S.phase === 'debt' ? `${pass ? p.name + ': r' : 'R'}aise ${money(S.debt.amt)} to pay, or give up.` : S.phase === 'buy' ? `${pass ? p.name + ': b' : 'B'}uy ${SPACES[S.offer].n} or pass.` : S.phase === 'end' ? `${pass ? p.name + ': ' : ''}build, or end your turn.` : S.phase === 'jail' ? `${pass ? p.name + ' is' : "You're"} at Lost Key. Roll doubles, pay $50${p.keys ? ' or use a Spare Key' : ''}.` : `${pass ? p.name + ', your' : 'Your'} turn. Roll the dice.`);
  }
  function clockTxt() { const ms = Math.max(0, endAt - Date.now()), m = Math.floor(ms / 60e3), s = Math.floor(ms / 1e3) % 60; return `${m}:${String(s).padStart(2, '0')} left`; }
  // ---- asking the human ----
  let resolver = null, allowed = [];
  function ask(phase, acts) { S.phase = phase; allowed = acts; render(); if (nar && !S.over) { const r = K.getBoundingClientRect(); if (r.bottom > window.innerHeight || r.top < 0) K.scrollIntoView({ block: 'end', behavior: fast ? 'auto' : 'smooth' }); } return new Promise(r => { resolver = r; }); }
  function answer(act) { if (RM) { RM.send({ type: 'answer', act }); return true; } if (!resolver || !allowed.includes(act)) return false; const r = resolver; resolver = null; allowed = []; S.phase = 'moving'; r(act); return true; }
  // ---- game flow ----
  const say = m => { S.msg = m; };
  // aimove-20261112: when Relaxtay (the computer) does something, show it in a clear card and hold it long enough to read
  let skipNote = null; // a tap on the card moves on early
  const hold = ms => new Promise(r => { let done = false; const fin = () => { if (done) return; done = true; clearTimeout(t); timers.delete(t); if (skipNote === fin) skipNote = null; if (!dead && !S.over) r(); }; const t = setTimeout(fin, fast ? Math.min(ms, 700) : ms); timers.add(t); skipNote = fin; });
  const whom = n => n === 'You' ? 'you' : n;

  // pilecard-20261112: real cards on the board. A drawn card lifts off its pile, flips over right there, then grows to read.
  // A deed Relaxtay buys or charges rent on rises from its square and, once read, slides to the owner's side.
  let FLY = null;
  const RMo = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dur = ms => RMo() ? 1 : fast ? Math.round(ms * .45) : ms;
  function flySpot(wf, hf) { const vw = window.innerWidth, vh = window.innerHeight, r = B.getBoundingClientRect(); let cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    if (!(cx > 0 && cx < vw)) cx = vw / 2; cy = Math.max(hf / 2 + 12, Math.min(vh - hf / 2 - 70, (cy > 0 && cy < vh) ? cy : vh / 2)); return { cx, cy }; }
  function flyKill() { if (FLY) { try { FLY.el.remove(); } catch (e) { } FLY = null; } W.classList.remove('es-flying'); }
  async function flyOpen(o) { // o: { from: Element, rot, face, back, label, act, wf, hf, cls, flip }
    flyKill(); if (dead || !o.from || !o.from.getBoundingClientRect) return null;
    const fr = o.from.getBoundingClientRect(); if (!fr.width) return null;
    const el = document.createElement('div'); el.className = 'es-fly ' + (o.cls || ''); el.setAttribute('role', 'dialog'); el.setAttribute('aria-live', 'polite');
    el.innerHTML = `${o.label ? `<div class="fl-lb">${o.label}</div>` : ''}<div class="fi">${o.back ? `<div class="fb">${o.back}</div>` : ''}<div class="ff">${o.face}</div></div>${o.act ? `<div class="fl-ac">${o.act}</div>` : ''}`;
    el.style.width = o.wf + 'px'; if (o.hf) el.querySelector('.fi').style.height = o.hf + 'px'; el.style.visibility = 'hidden'; document.body.appendChild(el);
    const avail = window.innerHeight - (nar ? 110 : 40); if (el.offsetHeight > avail) el.classList.add('tight'); if (el.offsetHeight > avail) el.classList.add('tighter');
    const fi = el.querySelector('.fi'), wf = o.wf, hf = fi.offsetHeight, { cx, cy } = flySpot(wf, el.offsetHeight);
    el.style.left = Math.round(cx - wf / 2) + 'px'; el.style.top = Math.round(cy - el.offsetHeight / 2) + 'px';
    const fcx = fr.left + fr.width / 2, fcy = fr.top + fr.height / 2, er = el.getBoundingClientRect(), icx = er.left + wf / 2, icy = er.top + fi.offsetTop + hf / 2;
    const w0 = o.from.offsetWidth || fr.width, s0 = Math.max(.08, w0 / wf), dx = fcx - icx, dy = fcy - icy, rot = o.rot || 0;
    FLY = { el, fi, home: o.from, rot, s0, dx, dy }; el.style.visibility = ''; W.classList.add('es-flying');
    const ex = el.querySelectorAll('.fl-lb,.fl-ac'); ex.forEach(x => { x.style.opacity = 0; });
    const PV = 'perspective(1100px) ', T0 = PV + `translate(${dx}px,${dy}px) rotate(${rot}deg) scale(${s0})`, T1 = PV + `translate(${dx}px,${dy - 10}px) rotate(${rot}deg) scale(${s0 * 1.1})`;
    fi.style.transformOrigin = '50% 50%'; const flipped = '';
    try {
      await fi.animate(o.flip ? [{ transform: T0 }, { transform: T1 }] : [{ transform: T0, opacity: 0 }, { transform: T1, opacity: 1 }], { duration: dur(260), easing: 'ease-out', fill: 'forwards' }).finished;
      if (o.flip) { await fi.animate([{ transform: T1 }, { transform: T1 + ' rotateY(90deg)' }], { duration: dur(280), easing: 'ease-in', fill: 'forwards' }).finished; el.classList.add('shown');   // turn it over on the pile: back for the first half, face for the second
        await fi.animate([{ transform: T1 + ' rotateY(-90deg)' }, { transform: T1 }], { duration: dur(300), easing: 'ease-out', fill: 'forwards' }).finished; }
      if (dead || !FLY || FLY.el !== el) return null;
      await fi.animate([{ transform: T1 + flipped }, { transform: PV + 'translate(0,0) rotate(0deg) scale(1)' + flipped }], { duration: dur(480), easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' }).finished;
    } catch (e) { }
    if (dead || !FLY || FLY.el !== el) return null;
    ex.forEach(x => x.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: dur(220), fill: 'forwards' }));
    return FLY;
  }
  async function flyClose(to) { const F = FLY; if (!F) return; FLY = null; W.classList.remove('es-flying'); const { el, fi } = F; const flipped = '';
    try { el.querySelectorAll('.fl-lb,.fl-ac').forEach(x => { x.style.opacity = 0; });
      const PV = 'perspective(1100px) '; let tr = PV + `translate(${F.dx}px,${F.dy}px) rotate(${F.rot}deg) scale(${F.s0})`;
      if (to && to.getBoundingClientRect) { const r = to.getBoundingClientRect(), er = fi.getBoundingClientRect(); if (r.width) tr = PV + `translate(${r.left + r.width / 2 - (er.left + er.width / 2)}px,${r.top + r.height / 2 - (er.top + er.height / 2)}px) rotate(0deg) scale(.12)`; }
      await fi.animate([{ transform: PV + 'translate(0,0) rotate(0deg) scale(1)' + flipped, opacity: 1 }, { transform: tr + flipped, opacity: to ? 0 : .0 }], { duration: dur(to ? 520 : 380), easing: 'cubic-bezier(.5,0,.6,1)', fill: 'forwards' }).finished; } catch (e) { }
    el.remove(); }
  const deckFace = (dk, text, k) => { const c = DECKS[dk][1][k], [cl, tx] = c ? FX(c[1]) : ['', '']; return `<div class="es-card ${dk}"><div class="ch">${dk === 'gr' ? ICON.gr3 : ICON.om || ''}<span>${DECKS[dk][0]}</span></div><div class="cb"><p>${text}</p>${tx ? `<span class="es-fx ${cl}">${tx}</span>` : ''}</div><i class="cf"></i></div>`; };
  const deckBack = dk => `<div class="es-cbk ${dk}"><span>${dk === 'gr' ? ICON.gr3 : ICON.om || ''}<b>${dk === 'gr' ? 'Guest<br>Review' : 'Owner’s<br>Mail'}</b></span></div>`;
  async function drawFly(dk, p) { if (RM || !S.card) return; const pile = CTR.querySelector('.esc-dk.' + dk); if (!pile || !pile.offsetWidth) return;
    const wf = Math.round(Math.min(360, window.innerWidth * .86)), me = !p.cpu;
    S.card.fly = true;
    const pr = flyOpen({ from: pile, rot: -45, flip: true, cls: 'flip draw', wf, hf: Math.round(wf / 1.48), back: deckBack(dk), face: deckFace(dk, S.card.text, S.card.k),
      label: `<i style="background:${p.color}"></i>${p.name === 'You' ? 'You drew' : p.name + ' drew'} ${dk === 'gr' ? 'a Guest Review' : 'an Owner’s Mail'} card`,
      act: me ? `<button class="es-btn p" data-flyok>OK</button>` : `<em>Tap to continue</em>` });
    render(); const F = await pr;
    if (F) F.el.addEventListener('click', e => { if (e.target.closest('[data-flyok]')) { answer('ok'); return; } if (!me && skipNote) skipNote(); }); }
  async function deedFly(i, label, p, actH, onAct) { if (RM) return null; const sq = cells[i]; if (!sq) return null; cssOnce();
    const wf = Math.round(Math.min(nar ? 240 : 280, window.innerWidth * .68));
    const F = await flyOpen({ from: sq, rot: 0, cls: 'deed' + (actH ? ' ask' : ''), wf, face: `<div class="esv-deed">${deedHTML(i)}</div>`, label: `<i style="background:${p.color}"></i>${label}`, act: actH || '<em>Tap to continue</em>' });
    if (F) F.el.addEventListener('click', e => { if (onAct) { const b = e.target.closest('[data-fa]'); if (b && !b.disabled) onAct(b.dataset.fa); return; } if (skipNote) skipNote(); }); return F; }
  async function act(p, text, i = -1, ms = 1900, tone = '', o = {}) { say(o.msg || text); if (!p || !p.cpu || RM) { render(); return; } S.note = { name: p.name, color: p.color, text: o.deed ? (o.msg || text) : text, i, tone, title: o.deed ? '' : o.title || '', price: o.price || '' }; render(); if (o.deed && i >= 0) { const sp = hold(ms + 900); const F = await deedFly(i, `${o.title}${o.price ? ' · ' + o.price : ''}`, p); await sp; S.note = null; if (F) await flyClose(o.to != null ? stage.querySelector(`.es-pn[data-pl="${o.to}"]`) : null); return; } if (nar) { const r = K.getBoundingClientRect(); if (r.bottom > window.innerHeight || r.top < 0) K.scrollIntoView({ block: 'end', behavior: fast ? 'auto' : 'smooth' }); } await hold(ms); S.note = null; }
  function rollDice() { const d = forced ? forced.shift() : null; if (forced && !forced.length) forced = null; return d || [1 + (Math.random() * 6 | 0), 1 + (Math.random() * 6 | 0)]; }
  async function showRoll() { S.rolling = true; render(); for (let k = 0; k < 3; k++) { S.dice = [1 + (Math.random() * 6 | 0), 1 + (Math.random() * 6 | 0)]; stage.querySelectorAll('.es-dice').forEach(x => x.innerHTML = die(S.dice[0]) + die(S.dice[1])); await wait(fast ? 25 : 80); } const d = rollDice(); S.dice = d; S.sum = d[0] + d[1]; S.rolling = false; return d; }
  async function step(p, n) { for (let k = 0; k < n; k++) { p.pos = (p.pos + 1) % 40; if (p.pos === 0) { p.cash += 200; say(`${p.name} passed Check-in: +$200`); } place(false); panels(); await wait(fast ? 45 : 95); } }
  async function moveTo(p, dest) { const n = (dest - p.pos + 40) % 40; await step(p, n); }
  async function toJail(p) { p.pos = JAIL; p.jail = 1; S.again = false; if (p.cpu) { place(false); await act(p, `${p.name} lost the key! Off to Lost Key.`, -1, 1800); return; } say(`${p.name} lost the key! Off to Lost Key.`); render(); await wait(500); }
  async function pay(p, to, amt, why) { // to: player index, or -1 for the bank
    if (p.cash < amt) { S.why = { who: p.i, to, amt, why };   // gameover-20261112: remember what could not be paid
      if (liquid(S, p.i) >= amt) { if (p.cpu || p !== cur()) raise(S, p.i, amt); else { S.debt = { amt, to, why }; S.sel = -1; S.manage = true; const prev = S.phase; const a = await ask('debt', ['pay', 'bankrupt']); S.debt = null; S.manage = false; S.phase = prev; if (a === 'bankrupt') { await bankrupt(p, to); return false; } } }
      if (p.cash < amt) { await bankrupt(p, to); return false; }
    }
    p.cash -= amt; if (to >= 0) S.players[to].cash += amt; panels(); return true;
  }
  async function bankrupt(p, to) {
    const cr = to >= 0 ? S.players[to] : null;
    S.own.forEach((o, i) => { if (o !== p.i) return; p.cash += S.lvl[i] * cost(i) / 2; S.lvl[i] = 0; if (cr) S.own[i] = to; else { S.own[i] = -1; S.mort[i] = false; } });
    if (cr) { cr.cash += Math.max(0, p.cash); cr.keys += p.keys; } p.cash = 0; p.keys = 0; p.out = true; p.jail = 0;
    const w = S.why && S.why.who === p.i ? S.why : null, rm = w && /^Rent at (.+) to /.exec(w.why || '');
    const why = !w ? `${p.name} ran out of money.` : rm ? `${p.name} ran out of money paying ${whom(cr ? cr.name : 'the bank')} ${money(w.amt)} rent at ${rm[1]}.` : `${p.name} ran out of money and couldn’t pay ${money(w.amt)} (${w.why}).`;
    (S.outWhy = S.outWhy || []).push(why); S.why = null;
    const bt = `${why} ${cr ? (p.name === 'You' ? 'Everything you own goes' : 'Everything goes') + ' to ' + whom(cr.name) + '.' : ''}`.trim(); if (p.cpu && !RM) await act(p, bt, -1, 2000); else { say(bt); render(); await wait(600); } checkEnd();
  }
  function checkEnd() {
    if (S.over) return true; const alive = S.players.filter(p => !p.out);
    if (!pass && S.players[0].out) { finish('lose', { title: 'Out of money', text: `You went bankrupt on round ${S.round}. ${richest(S).name} owns the board.` }); return true; }
    if (alive.length === 1) { const w = alive[0]; finish('win', { title: pass ? `${w.name} won!` : undefined, text: pass ? `${w.name} wins Relaxtay Estates!` : `You own the board! Everyone else ran out of money in round ${S.round}.`, score: Math.round(worth(S, w.i)) }); return true; }
    return false;
  }
  function finish(kind, info) { S.over = true; S.phase = 'over'; resolver = null; if (ticker) clearInterval(ticker);
    // gameover-20261112: never end abruptly: an end card says why, with the final standings, before the results sheet opens
    const why = info.why || (S.outWhy || []).slice(-1)[0] || '', full = { ...info, text: [why, info.text].filter(Boolean).join(' ') };
    let sent = false; const go = () => { if (sent || dead) return; sent = true; clearTimeout(t); timers.delete(t); kind === 'win' ? ctx.win(full) : ctx.lose(full); };
    const t = setTimeout(go, fast ? 2500 : 6000); timers.add(t);
    S.end = { kind, title: kind === 'win' ? (pass ? info.title || info.text : 'You won!') : info.title || 'Game over', why, text: info.text, go };
    say(kind === 'win' ? info.text : info.title); render(); ctx.status(kind === 'win' ? info.text : info.title + '. ' + info.text);
    if (nar) { const r = K.getBoundingClientRect(); if (r.bottom > window.innerHeight || r.top < 0) K.scrollIntoView({ block: 'center', behavior: 'smooth' }); } }
  function timeUp() { if (S.over) return; const r = richest(S); const list = S.players.filter(p => !p.out).map(p => `${p.name} ${money(worth(S, p.i))}`).join(', ');
    if (pass) finish('win', { title: `${r.name} won!`, text: `Time's up! ${r.name} is richest (${list}).`, score: worth(S, r.i) });
    else if (r.i === 0) finish('win', { text: `Time's up and you're the richest: ${list}.`, score: worth(S, 0) });
    else finish('lose', { title: "Time's up", text: `${r.name} is richest: ${list}.` }); }
  async function land(p, viaCard) {
    const i = p.pos, s = SPACES[i];
    if (BUYABLE(i)) {
      const o = S.own[i];
      if (o < 0) {
        if (p.cpu) { if (cpuWantsBuy(S, p.i, i)) { p.cash -= s.price; S.own[i] = p.i; await act(p, `${p.name} bought it for ${money(s.price)}.`, i, 2600, 'buy', { deed: true, to: p.i, title: `${p.name} is buying ${s.n}`, price: money(s.price), msg: `${p.name} bought ${s.n} for ${money(s.price)}.` }); } else await act(p, `${p.name} passed on it, so it stays for sale.`, i, 1900, '', { deed: true, title: `${p.name} didn’t buy ${s.n}`, price: money(s.price), msg: `${p.name} didn’t buy ${s.n}.` }); }
        else { S.offer = i; say(`${p.name === 'You' ? 'You' : p.name} landed on ${s.n}.`); const pa = ask('buy', ['buy', 'pass']);
          deedFly(i, `${p.name === 'You' ? 'You' : p.name} landed on ${s.n}`, p, `<button class="es-btn p" data-fa="buy"${p.cash < s.price ? ' disabled' : ''}>Buy ${money(s.price)}</button><button class="es-btn g" data-fa="pass">Pass</button>`, a => answer(a));
          const a = await pa; const bought = a === 'buy' && p.cash >= s.price; flyClose(bought ? stage.querySelector(`.es-pn[data-pl="${p.i}"]`) : null);
          if (bought) { p.cash -= s.price; S.own[i] = p.i; say(`${p.name === 'You' ? 'You' : p.name} bought ${s.n}!`); } else say(`${s.n} stays on the market.`); S.offer = -1; }
      } else if (o !== p.i && !S.mort[i] && !S.players[o].out) { const r = rent(S, i), ow = S.players[o]; say(`${s.n} is ${ow.name}'s: rent ${money(r)}.`); render(); await wait(450);
        if (await pay(p, o, r, `Rent at ${s.n} to ${ow.name}`)) { const pm = `${p.name} paid ${whom(ow.name)} ${money(r)} rent at ${s.n}.`; if (p.cpu) await act(p, `${p.name} paid ${whom(ow.name)} ${money(r)} rent.`, i, 2600, 'pay', { deed: true, to: o, title: `${p.name} paid rent at ${s.n}`, price: money(r), msg: pm }); else if (ow.cpu) await act(ow, `${p.name === 'You' ? 'You' : p.name} paid ${ow.name} ${money(r)} rent.`, i, 2600, 'get', { deed: true, to: o, title: `${ow.name} collects ${money(r)} rent at ${s.n}`, price: money(r), msg: pm }); else say(pm); } }
      else if (p.cpu) await act(p, o === p.i ? `${p.name} stopped at its own house. No rent to pay.` : `It’s mortgaged, so no rent.`, i, 1500, '', { title: o === p.i ? `${p.name} is at ${s.n}` : `${p.name} landed on ${s.n}`, msg: o === p.i ? `${p.name} stopped at its own ${s.n}.` : `${s.n} is mortgaged: no rent.` });
      else say(o === p.i ? `${p.name === 'You' ? 'You' : p.name} stopped at ${p.name === 'You' ? 'your' : 'their'} own ${s.n}.` : `${s.n} is mortgaged: no rent.`);
    } else if (s.t === 'tax') { say(`${s.n}: pay $${s.amt}.`); render(); await wait(350); if (await pay(p, -1, s.amt, s.n) && p.cpu) await act(p, `${p.name} paid the ${money(s.amt)} ${s.n}.`, i, 1800, 'pay'); }
    else if (s.t === 'gtj') await toJail(p);
    else if (s.t === 'gr' || s.t === 'om') await card(p, s.t);
    else if (s.t === 'park') { if (p.cpu) await act(p, `${p.name} relaxes in the Hot Tub.`, i, 1200); else say(`${p.name === 'You' ? 'You relax' : p.name + ' relaxes'} in the Hot Tub.`); }
    else if (s.t === 'jail') say('Just visiting Lost Key.');
    render();
  }
  async function card(p, dk) {
    const d = S.deck[dk], k = d.shift(); d.push(k); const [text, card_act] = DECKS[dk][1][k];
    S.card = { deck: DECKS[dk][0], text, k }; (S.lastDrawn = S.lastDrawn || {})[dk] = k; say(`${p.name} drew ${DECKS[dk][0]}.`);
    S.card.who = p.name; if (p.cpu && !RM) { S.phase = 'card'; render(); const sp = hold(3600); await drawFly(dk, p); await sp; await flyClose(); } else if (p.cpu) { S.phase = 'card'; render(); await wait(1100); } else { const pa = ask('card', ['ok']); drawFly(dk, p); await pa; await flyClose(); }
    S.card = null; S.phase = 'moving';
    const [t, a, b] = card_act;
    if (t === 'cash') { if (a > 0) { p.cash += a; if (p.cpu) await act(p, `${p.name} collected ${money(a)}.`, -1, 1500, 'get'); } else if (await pay(p, -1, -a, text.replace(/\.$/, '')) && p.cpu) await act(p, `${p.name} paid ${money(-a)}.`, -1, 1500, 'pay'); }
    else if (t === 'go') { await moveTo(p, a); await land(p, true); }
    else if (t === 'near') { const sh = [5, 15, 25, 35].find(x => x > p.pos) ?? 5; await moveTo(p, sh); await land(p, true); }
    else if (t === 'back') { p.pos = (p.pos + 37) % 40; place(false); await wait(300); await land(p, true); }
    else if (t === 'jail') await toJail(p);
    else if (t === 'key') { p.keys++; if (p.cpu) await act(p, `${p.name} keeps a Spare Key for later.`, -1, 1400, 'get'); }
    else if (t === 'fix') { const tot = S.own.reduce((s2, o, i) => o === p.i ? s2 + (S.lvl[i] === 5 ? b : S.lvl[i] * a) : s2, 0); if (tot) { if (await pay(p, -1, tot, 'Repairs') && p.cpu) await act(p, `${p.name} paid ${money(tot)} for repairs.`, -1, 1600, 'pay'); } else if (p.cpu) await act(p, `${p.name} has no suites, so no repairs to pay.`, -1, 1400); }
    else if (t === 'each') { for (const q of S.players) { if (q === p || q.out || p.out) continue; if (a > 0) await pay(q, p.i, a, `${p.name}'s card`); else await pay(p, q.i, -a, 'Card: pay each player'); } if (p.cpu && !p.out) await act(p, a > 0 ? `${p.name} collected ${money(a)} from each player.` : `${p.name} paid each player ${money(-a)}.`, -1, 1700, a > 0 ? 'get' : 'pay'); }
    render();
  }
  async function offer(from, i) { // returns true when sold
    const to = S.own[i], seller = S.players[to], pr = dealPrice(i); S.asked[i] = S.round;
    let yes; if (seller.cpu) yes = cpuAccepts(S, to, from, i);
    else { S.deal = { from, to, i, price: pr }; const prev = S.phase; yes = (await ask('deal', ['accept', 'decline'])) === 'accept'; S.deal = null; S.phase = prev; }
    const buyer = S.players[from];
    if (yes && canDeal(S, from, i)) { doDeal(S, from, i); if (buyer.cpu) await act(buyer, `${buyer.name} bought it from ${whom(seller.name)} for ${money(pr)}.`, i, 2600, 'buy', { deed: true, to: from, title: `${buyer.name} bought ${SPACES[i].n}`, price: money(pr), msg: `${buyer.name} bought ${SPACES[i].n} from ${whom(seller.name)} for ${money(pr)}.` }); else say(`${buyer.name} bought ${SPACES[i].n} from ${seller.name} for ${money(pr)}.`); }
    else if (buyer.cpu && seller.cpu) await act(buyer, `${seller.name} said no to ${money(pr)} for ${SPACES[i].n}.`, i, 1500);
    else say(`${seller.name} said no to ${money(pr)} for ${SPACES[i].n}.`);
    render(); return yes; }
  async function takeTurn(p) {
    S.again = false; S.dbl = 0; S.sel = -1; S.manage = false;
    for (; ;) {
      if (S.over || p.out) return;
      if (p.jail) {
        let a;
        if (p.cpu) { a = p.keys ? 'key' : (p.cash > 400 && S.round < 25) ? 'pay50' : 'roll'; render(); await wait(400); }
        else a = await ask('jail', ['roll', 'pay50', 'key']);
        if (a === 'key' && p.keys) { p.keys--; p.jail = 0; if (p.cpu) await act(p, `${p.name} used a Spare Key to leave Lost Key.`, -1, 1500); else say(`${p.name} used a Spare Key.`); }
        else if (a === 'pay50') { if (!(await pay(p, -1, 50, 'Leaving Lost Key'))) return; p.jail = 0; if (p.cpu) await act(p, `${p.name} paid $50 to leave Lost Key.`, -1, 1500, 'pay'); else say(`${p.name} paid $50 to leave Lost Key.`); }
        else {
          const [x, y] = await showRoll(); render();
          if (x === y) { p.jail = 0; say(`Doubles! ${p.name} is free.`); render(); await wait(300); await step(p, x + y); await land(p); return; }
          p.jail++; if (p.jail <= 3) { if (p.cpu) { await act(p, `No doubles. ${p.name} stays at Lost Key.`, -1, 1300); return; } say(`No doubles. ${p.name} stays at Lost Key.`); render(); await wait(500); return; }
          if (!(await pay(p, -1, 50, 'Leaving Lost Key'))) return; p.jail = 0; say(`${p.name} paid $50 and moves ${x + y}.`); await step(p, x + y); await land(p); return;
        }
        render(); if (!p.cpu) { /* fall through to a normal roll */ }
      }
      if (p.cpu) { render(); await wait(350); } else { const a = await ask('roll', ['roll']); }
      const [x, y] = await showRoll(); const dbl = x === y; say(`${p.name} rolled ${x + y}${dbl ? ' (doubles)' : ''}.`); render();
      if (dbl && ++S.dbl === 3) { await toJail(p); return; }
      await wait(150); await step(p, x + y); await land(p);
      if (S.over || p.out || p.jail || !dbl) return; S.again = true;
    }
  }
  async function loop() {
    for (; ;) {
      if (dead || S.over) return; const p = cur();
      if (!p.out) {
        const t0 = performance.now(); await takeTurn(p); if (dead || S.over) return;
        if (!p.out) { if (p.cpu) { const di = cpuWantsDeal(S, p.i); if (di >= 0) { await offer(p.i, di); await wait(fast ? 300 : 900); if (dead || S.over) return; } const lv0 = S.lvl.slice(), mo0 = S.mort.slice(), n = cpuManage(S, p.i); if (n) { const bi = S.lvl.map((v, k) => v > lv0[k] ? k : -1).filter(k => k >= 0), ui = S.mort.map((v, k) => mo0[k] && !v ? k : -1).filter(k => k >= 0), nb = bi.reduce((t, k) => t + S.lvl[k] - lv0[k], 0), nm = l => l.map(k => SPACES[k].n).slice(0, 3).join(', ') + (l.length > 3 ? ' and more' : ''); const parts = []; if (nb) parts.push(`built ${nb === 1 && S.lvl[bi[0]] === 5 ? 'a villa' : nb + ' suite' + (nb > 1 ? 's' : '')} on ${nm(bi)}`); if (ui.length) parts.push(`paid off the mortgage on ${nm(ui)}`); await act(p, `${p.name} ${parts.join(' and ') || 'fixed up its houses'}.`, bi[0] ?? ui[0] ?? -1, 2200, 'buy', { title: nb ? `${p.name} is building` : `${p.name} paid off a mortgage` }); } S.cpuTimes.push(performance.now() - t0); }
          else { S.again = false; S.sel = -1; await ask('end', ['end']); S.manage = false; } }
        if (checkEnd()) return;
      }
      let nx = S.turn; do nx = (nx + 1) % N; while (S.players[nx].out); if (nx <= S.turn) S.round++; S.turn = nx; S.phase = 'roll'; render();
      if (quick && Date.now() >= endAt) { timeUp(); return; }
    }
  }
  S.cpuTimes = [];

  // ---- cards-20261108: card viewer (property deeds + Guest Review / Owner's Mail decks), before and during the game ----
  const VW_CSS = `.esv-back{position:fixed;inset:0;z-index:140;background:rgba(6,30,34,.5);display:flex;align-items:center;justify-content:center;padding:16px;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);animation:esvF .18s ease-out;touch-action:pan-x pan-y;font-family:Manrope,system-ui,-apple-system,sans-serif}
  @keyframes esvF{from{opacity:0}to{opacity:1}}@keyframes esvU{from{transform:translateY(16px);opacity:.4}to{transform:none;opacity:1}}
  .esv-dlg{width:min(1000px,100%);max-height:calc(100% - 8px);display:flex;flex-direction:column;background:#fff;border-radius:24px;box-shadow:0 24px 60px rgba(1,40,45,.3);color:#0d1517;overflow:hidden;animation:esvU .22s ease-out}
  .esv-hd{display:flex;align-items:center;gap:12px;padding:16px 16px 10px 22px}.esv-hd>div{flex:1;min-width:0}.esv-hd small{display:block;font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#017785}
  .esv-hd h2{margin:2px 0 0;font-family:Gilda,Georgia,serif;font-weight:400;font-size:30px;line-height:1.08;color:#0d1517}
  .esv-x{flex:none;width:56px;height:56px;border-radius:50%;border:0;background:#eef7f8;color:#014b54;font-size:30px;line-height:1;font-weight:600;cursor:pointer;touch-action:manipulation}
  .esv-tabs{display:flex;gap:6px;margin:0 16px 10px;padding:5px;background:#eef2f3;border-radius:18px}
  .esv-tab{flex:1;min-height:56px;border:0;border-radius:14px;background:transparent;color:#3d4b4e;font:800 16px Manrope,system-ui,sans-serif;cursor:pointer;touch-action:manipulation;padding:6px 10px;line-height:1.15}
  .esv-tab[aria-selected=true]{background:#017785;color:#fff;box-shadow:0 3px 10px rgba(1,119,133,.28)}
  .esv-tab span{display:block;font-size:12px;font-weight:700;opacity:.8}
  .esv-bd{flex:1;min-height:0;overflow:auto;-webkit-overflow-scrolling:touch;padding:4px 16px 20px;touch-action:pan-y;overscroll-behavior:contain}
  .esv-note{margin:2px 4px 12px;color:#5b6b6e;font-size:14px;font-weight:600;line-height:1.35}
  .esv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px}
  .esv-deed{background:#fff;border-radius:16px;border:1.5px solid #d9e3e4;box-shadow:0 4px 14px rgba(1,40,45,.08);overflow:hidden;display:flex;flex-direction:column;text-align:left;font:inherit;color:inherit;padding:0}
  .esv-deed .dh{position:relative;padding:12px 14px 11px;text-align:center}.esv-deed .dh .lb{display:block;font-size:10.5px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;opacity:.82}
  .esv-deed .dh .nm{display:block;font-family:Gilda,Georgia,serif;font-size:21px;line-height:1.1;margin-top:3px}.esv-deed .dh svg{width:30px;height:30px;display:block;margin:0 auto 2px}
  .esv-deed .dh .gp{display:inline-block;margin-top:6px;font-size:11px;font-weight:800;padding:3px 9px;border-radius:999px;background:rgba(255,255,255,.88);color:#014b54}
  .esv-deed .db{padding:10px 14px 12px;display:flex;flex-direction:column;gap:2px;font-size:14px}
  .esv-deed .r{display:flex;justify-content:space-between;gap:8px;padding:3px 6px;border-radius:7px;color:#3d4b4e;font-weight:600}.esv-deed .r b{color:#0d1517;font-weight:800}
  .esv-deed .r.big{font-size:15.5px}.esv-deed .r.now{background:#d9eef0;box-shadow:inset 3px 0 0 #017785}.esv-deed .r.now b{color:#014b54}
  .esv-deed hr{border:0;border-top:1px dashed #d9e3e4;margin:6px 0}
  .esv-deed .ow{margin-top:8px;display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:12px;background:#f3f6f6;font-weight:700;font-size:14px;color:#3d4b4e}
  .esv-deed .ow i{flex:none;width:16px;height:16px;border-radius:50%;box-shadow:0 0 0 2px #fff,0 0 0 3px rgba(0,0,0,.14)}.esv-deed .ow b{color:#0d1517}
  .esv-deed .ow.free{background:#eef7f8;color:#01606b}.esv-deed .ow.mo{background:repeating-linear-gradient(135deg,#fff 0 6px,#eef1f1 6px 12px)}
  .esv-pos{display:none}
  .esv-deck{margin:0 0 18px}.esv-dk{display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:16px 16px 0 0;color:#fff;font-weight:800;font-size:17px}.esv-dk svg{width:26px;height:26px;flex:none}.esv-dk span{flex:1}.esv-dk small{font-size:13px;font-weight:700;opacity:.85}
  .esv-list{list-style:none;margin:0;padding:0;border:1.5px solid #d9e3e4;border-top:0;border-radius:0 0 16px 16px;overflow:hidden}
  .esv-list li{display:flex;align-items:center;gap:12px;padding:11px 14px;font-size:15px;font-weight:600;line-height:1.3;color:#0d1517;border-top:1px solid #eef2f3}.esv-list li:first-child{border-top:0}
  .esv-list li .tx{flex:1;min-width:0}.esv-list li .fx{flex:none;min-width:74px;text-align:center;font-size:13px;font-weight:800;padding:5px 9px;border-radius:999px;background:#eef2f3;color:#3d4b4e}
  .esv-list li .fx.up{background:#017785;color:#fff}.esv-list li .fx.dn{background:#0d1517;color:#fff}.esv-list li .fx.mv{background:#d9eef0;color:#014b54}
  .esv-list li.last{background:#eef7f8}.esv-list li.last .tx::after{content:' · last drawn';color:#017785;font-weight:800;font-size:13px}
  .esv-decks{display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:start}
  .esv-one .esv-dlg{width:min(380px,100%)}.esv-one .esv-bd{padding:4px 16px 8px}.esv-one .esv-deed{box-shadow:none}
  .esv-acts{display:flex;flex-wrap:wrap;gap:8px;padding:10px 16px calc(14px + env(safe-area-inset-bottom,0px));border-top:1px solid #eef2f3}
  .esv-b{flex:1 1 140px;min-height:56px;border-radius:15px;border:0;font:800 16px Manrope,system-ui,sans-serif;cursor:pointer;touch-action:manipulation;background:#eef7f8;color:#01606b;padding:6px 12px}
  .esv-b.p{background:#017785;color:#fff}.esv-b:disabled{opacity:.45}
  .esv-open{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:56px;border-radius:15px;border:2px solid #017785;background:#fff;color:#017785;font:800 17px Manrope,system-ui,sans-serif;cursor:pointer;touch-action:manipulation;padding:6px 18px}
  .esv-open svg{width:22px;height:22px;flex:none}

  /* styleC-20261108: deed cards like the printed Style C deeds */
  .esv-deed{background:#fff;border:2px solid #133c40;border-radius:14px;box-shadow:0 4px 14px rgba(19,60,64,.10);padding:8px}
  .esv-deed .dh{border:2px solid #133c40;border-radius:6px;padding:12px 10px 13px;background-image:none!important}.esv-deed .dh .lb{font-size:10.5px;letter-spacing:.06em;opacity:1;font-weight:800}
  .esv-deed .dh .nm{font-family:Manrope,system-ui,sans-serif;font-weight:800;font-size:22px;letter-spacing:-.01em;margin-top:4px}.esv-deed .dh .gp{background:rgba(255,255,255,.92);color:#133c40}
  .esv-deed .db{padding:10px 8px 4px;color:#133c40}.esv-deed .r{color:#133c40;font-weight:600}.esv-deed .r b{color:#133c40}
  .esv-deed .r.nr{justify-content:center;gap:10px;font-size:17px;font-weight:800;letter-spacing:.02em;text-transform:uppercase;padding:6px}.esv-deed .r.nr b{font-weight:800}
  .esv-deed .r.vb span,.esv-deed .r.vb b{font-weight:800}.esv-deed hr{border-top:2px solid #133c40;margin:7px 4px}.esv-deed hr.th{border-top:1px solid #d6cfc0}
  .esv-deed .r.now{background:#eef7f8;box-shadow:inset 3px 0 0 #017785}
  .esv-deed .nt{margin:6px 6px 2px;text-align:center;font-size:12.5px;line-height:1.3;color:#133c40;font-weight:600}
  .esv-deed .ft{display:block;height:24px;margin:8px auto 2px;width:110px;background:url(/play-preview/img/logo.png) center/contain no-repeat}
  .esv-dk{box-shadow:inset 0 -2px 0 rgba(0,0,0,.12)}
  @media (max-width:699px){.esv-back{padding:0;align-items:flex-end}.esv-dlg{border-radius:24px 24px 0 0;max-height:94%}.esv-one .esv-dlg{width:100%}.esv-hd h2{font-size:26px}
    .esv-grid{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:min(80vw,310px);overflow-x:auto;scroll-snap-type:x mandatory;padding:2px 2px 10px;margin:0 -16px;padding-left:16px;padding-right:16px;scroll-padding:0 16px;touch-action:pan-x;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}
    .esv-grid .esv-deed{scroll-snap-align:start}.esv-pos{display:block;text-align:center;margin:4px 0 0;color:#5b6b6e;font-size:14px;font-weight:700}.esv-decks{grid-template-columns:1fr}.esv-tab{font-size:15px}}`;
  const PATS = ['', 'repeating-linear-gradient(135deg,rgba(255,255,255,.14) 0 5px,transparent 5px 12px)', 'radial-gradient(rgba(255,255,255,.2) 1.4px,transparent 1.6px) 0 0/9px 9px', 'repeating-linear-gradient(90deg,rgba(255,255,255,.12) 0 2px,transparent 2px 10px)',
    'repeating-linear-gradient(45deg,rgba(255,255,255,.13) 0 2px,transparent 2px 9px),repeating-linear-gradient(-45deg,rgba(255,255,255,.13) 0 2px,transparent 2px 9px)', 'repeating-linear-gradient(0deg,rgba(255,255,255,.12) 0 2px,transparent 2px 9px)', 'radial-gradient(circle at 0 100%,transparent 6px,rgba(255,255,255,.12) 7px,transparent 8px) 0 0/16px 10px', 'repeating-linear-gradient(135deg,rgba(255,255,255,.1) 0 10px,transparent 10px 20px)'];
  const PROPS = SPACES.map((s, i) => BUYABLE(i) ? i : -1).filter(i => i >= 0);
  function deedHTML(i) {
    const s = SPACES[i], o = S.own[i], lv = S.lvl[i], live = o >= 0 && !S.mort[i];
    let bg, fg, top, rows = [], now = -1;
    const R = (a, x, cls = '') => `<div class="r ${cls}"><span>${a}</span><b>${x}</b></div>`;
    if (s.t === 'p') {
      const b = s.price / 10, gr = groupOf(s.g), k = gr.indexOf(i) + 1; bg = G[s.g][1] + (PATS[s.g] ? ';background-image:' + PATS[s.g] : ''); fg = G[s.g][3];
      top = `<span class="lb">Vacation home deed</span><span class="nm">${s.n}</span><span class="gp">${G[s.g][0]} group · ${k} of ${gr.length}</span>`;
      if (live) now = lv ? lv + 1 : ownsGroup(S, o, s.g) ? 1 : 0;
      rows = ['<div class="sec">Rent</div>', R('Home only', money(b), 'big' + (now === 0 ? ' now' : '')), R('Whole group owned', money(b * 2), now === 1 ? 'now' : ''), ...[1, 2, 3, 4].map(n => R(`With ${n} suite${n > 1 ? 's' : ''}`, money(Math.round(b * MULT[n] / 5) * 5), now === n + 1 ? 'now' : '')), R('With a villa', money(Math.round(b * MULT[5] / 5) * 5), 'vb' + (now === 6 ? ' now' : '')),
        '<hr>', R('Suite costs', money(cost(i)) + ' each'), R('Villa costs', money(cost(i)) + ' + 4 suites'), R('Mortgage value', money(s.price / 2)), R('Unmortgage', money(unmortCost(i)))]; // styleC-20261108: printed deed layout (nightly rate on top)
    } else if (s.t === 's') {
      bg = '#133c40'; fg = '#fff'; top = `${ICON.s}<span class="lb">Shuttle</span><span class="nm">${s.n}</span>`;
      if (live) now = [5, 15, 25, 35].filter(x => S.own[x] === o).length - 1;
      rows = ['<div class="sec">Rent</div>', R('Own 1 shuttle', '$25', 'big' + (now === 0 ? ' now' : '')), R('Own 2 shuttles', '$50', now === 1 ? 'now' : ''), R('Own 3 shuttles', '$100', now === 2 ? 'now' : ''), R('Own all 4', '$200', now === 3 ? 'now' : ''), '<hr>', R('Mortgage value', money(s.price / 2)), R('Unmortgage', money(unmortCost(i)))];
    } else {
      bg = '#017785'; fg = '#fff'; top = `${ICON[s.k] || ''}<span class="lb">Utility</span><span class="nm">${s.n}</span>`;
      if (live) now = [12, 28].filter(x => S.own[x] === o).length - 1;
      rows = ['<div class="sec">Rent</div>', R('Own 1 utility', '4 × the dice', 'big' + (now === 0 ? ' now' : '')), R('Own both', '10 × the dice', now === 1 ? 'now' : ''), '<hr>', R('Mortgage value', money(s.price / 2)), R('Unmortgage', money(unmortCost(i)))];
    }
    const ow = o >= 0 ? `<div class="ow${S.mort[i] ? ' mo' : ''}"><i style="background:${S.players[o].color}"></i><span>Owned by <b>${S.players[o].name}</b>${S.mort[i] ? ' · mortgaged, no rent' : lv ? ' · ' + (lv === 5 ? 'villa' : lv + ' suite' + (lv > 1 ? 's' : '')) : ''}</span></div>`
      : `<div class="ow free"><span>For sale · <b>${money(s.price)}</b></span></div>`;
    return `<div class="dh" style="background:${bg};color:${fg}">${top}</div><div class="db">${R('Price', money(s.price), 'big')}<hr class="th">${rows.join('')}${s.t === 'p' ? '<p class="nt">Rent is what other players pay the owner. Own the whole group and the rent doubles on its empty houses.</p>' : s.t === 's' ? '<p class="nt">Rent is what other players pay the owner. The more shuttles you own, the higher it is.</p>' : s.t === 'u' ? '<p class="nt">Rent is what other players pay the owner: their dice roll times 4, or times 10 if you own both.</p>' : ''}${ow}<i class="ft" role="img" aria-label="Relaxtay"></i></div>`;
  }
  const FX = ([t, a]) => t === 'cash' ? (a > 0 ? ['up', '+' + money(a)] : ['dn', '−' + money(-a)]) : t === 'each' ? (a > 0 ? ['up', '+' + money(a) + ' each'] : ['dn', '−' + money(-a) + ' each']) : t === 'jail' ? ['dn', 'Lost Key'] : t === 'key' ? ['up', 'Keep'] : t === 'fix' ? ['dn', 'Repairs'] : ['mv', 'Move'];
  function decksHTML() {
    const last = S.lastDrawn || {};
    const deck = (dk, color, ic) => { const [name, cards] = DECKS[dk]; return `<section class="esv-deck"><div class="esv-dk" style="background:${color}">${ic}<span>${name}</span><small>${cards.length} cards</small></div><ul class="esv-list">${cards.map((c, k) => { const [cl, tx] = FX(c[1]); return `<li class="${last[dk] === k ? 'last' : ''}"><span class="tx">${c[0]}</span><span class="fx ${cl}">${tx}</span></li>`; }).join('')}</ul></section>`; };
    return `<p class="esv-note">Land on a Guest Review or Owner’s Mail square to draw the top card. These are all the cards in each deck. They are shuffled at the start, and a used card goes to the bottom.</p><div class="esv-decks">${deck('gr', '#017785', ICON.gr3 || '')}${deck('om', '#8e3c6d', ICON.om || '')}</div>`;
  }
  let VW = null;
  function cssOnce() { if (!document.getElementById('esvCss')) { const st = document.createElement('style'); st.id = 'esvCss'; st.textContent = VW_CSS; document.head.appendChild(st); } }
  function closeViewer() { if (!VW) return; const v0 = VW; VW = null; v0.el.remove(); document.removeEventListener('keydown', v0.key); }
  function openViewer(tab = 'props', focus = -1) {
    if (dead) return; closeViewer(); cssOnce();
    const el = document.createElement('div'); el.className = 'esv-back'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Relaxtay Estates cards');
    const nC = DECKS.gr[1].length + DECKS.om[1].length;
    el.innerHTML = `<div class="esv-dlg"><div class="esv-hd"><div><small>Relaxtay Estates</small><h2>The cards</h2></div><button class="esv-x" data-x aria-label="Close">×</button></div>
      <div class="esv-tabs" role="tablist"><button class="esv-tab" role="tab" data-tab="props">Property cards<span>${PROPS.length} deeds</span></button><button class="esv-tab" role="tab" data-tab="decks">Review &amp; Mail cards<span>${nC} cards</span></button></div><div class="esv-bd" id="esvBd"></div></div>`;
    const bd = el.querySelector('#esvBd'); let cur = tab;
    const show = t => { cur = t; el.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === t));
      if (t === 'props') { bd.innerHTML = `<p class="esv-note">Every house you can buy, with its price and rents. ${S.own.some(o => o >= 0) ? 'The highlighted line is the rent it charges right now.' : 'Tap a square on the board any time to see its card.'}</p><div class="esv-grid">${PROPS.map(i => `<div class="esv-deed" data-dc="${i}">${deedHTML(i)}</div>`).join('')}</div><p class="esv-pos" aria-live="polite">Swipe for more · 1 of ${PROPS.length}</p>`;
        const gridEl = bd.querySelector('.esv-grid'), pos = bd.querySelector('.esv-pos');
        gridEl.addEventListener('scroll', () => { const c = gridEl.firstElementChild; if (!c) return; const w = c.offsetWidth + 12; pos.textContent = `Swipe for more · ${Math.min(PROPS.length, Math.round(gridEl.scrollLeft / w) + 1)} of ${PROPS.length}`; }, { passive: true });
        if (focus >= 0) requestAnimationFrame(() => { const c = bd.querySelector(`[data-dc="${focus}"]`); if (!c) return; if (gridEl.scrollWidth > gridEl.clientWidth + 4) gridEl.scrollLeft = c.offsetLeft - 16; else c.scrollIntoView({ block: 'center' }); c.style.boxShadow = '0 0 0 3px #017785'; });
      } else { bd.innerHTML = decksHTML(); bd.scrollTop = 0; } };
    const t0 = performance.now(); // the finger that opened this is still lifting: its own click must not close it
    el.addEventListener('click', e => { if (performance.now() - t0 < 450) return; if (e.target === el || e.target.closest('[data-x]')) { closeViewer(); return; } const t = e.target.closest('[data-tab]'); if (t) show(t.dataset.tab); });
    const key = e => { if (e.key === 'Escape') closeViewer(); }; document.addEventListener('keydown', key);
    document.body.appendChild(el); VW = { el, key, kind: 'all', refresh: () => { if (cur === 'props') el.querySelectorAll('[data-dc]').forEach(c => { c.innerHTML = deedHTML(+c.dataset.dc); }); } }; show(tab);
    try { el.querySelector('.esv-x').focus({ preventScroll: true }); } catch (e) { }
  }
  // one card, from a tap on a board square; the turn carries on underneath
  function cardActs(i) {
    if (!myTurnHuman() || S.manage || !(resolver || RM) || !['roll', 'end', 'jail'].includes(S.phase)) return '';
    let bb = S.own[i] === S.turn ? mg(i) : '';
    if (S.own[i] >= 0 && S.own[i] !== S.turn && !(SPACES[i].t === 'p' && groupOf(SPACES[i].g).some(k => S.lvl[k]))) bb += btn('deal', 'Offer ' + money(dealPrice(i)), 'p', !canDeal(S, S.turn, i));
    return bb.replace(/es-btn (sm )?(p|g)/g, (m, a, c) => 'esv-b ' + (c === 'p' ? 'p' : ''));
  }
  function openCard(i) {
    if (dead) return; closeViewer(); cssOnce();
    const el = document.createElement('div'); el.className = 'esv-back esv-one'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', SPACES[i].n + ' card');
    const shell = () => { el.innerHTML = `<div class="esv-dlg"><div class="esv-hd"><div><small>Relaxtay Estates</small><h2>Property card</h2></div><button class="esv-x" data-x aria-label="Close">×</button></div>
      <div class="esv-bd"><div class="esv-deed" data-dc="${i}"></div></div><div class="esv-acts"><span data-a style="display:contents"></span><button class="esv-b" data-all>All cards</button><button class="esv-b p" data-x>Close</button></div></div>`; };
    let hD = '', hA = ''; const draw = () => { const d = deedHTML(i), a = cardActs(i); if (d !== hD) { hD = d; el.querySelector('[data-dc]').innerHTML = d; } if (a !== hA) { hA = a; el.querySelector('[data-a]').innerHTML = a; } };
    shell();
    draw();
    const t0 = performance.now();
    el.addEventListener('click', e => {
      if (performance.now() - t0 < 450) return;
      if (e.target === el || e.target.closest('[data-x]')) { closeViewer(); return; }
      if (e.target.closest('[data-all]')) { openViewer('props', i); return; }
      const b = e.target.closest('[data-act]'); if (!b || b.disabled) return; const a = b.dataset.act;
      S.sel = i; doAct(a); if (a === 'deal') { closeViewer(); return; } S.sel = -1; render(); if (VW && VW.el === el) draw();
    });
    const key = e => { if (e.key === 'Escape') closeViewer(); }; document.addEventListener('keydown', key);
    document.body.appendChild(el); VW = { el, key, kind: 'one', refresh: draw };
  }
  // a "See the cards" button on the shell's How to play sheet and on the "Who's playing?" step
  const openBtn = (label, cls = '') => { const b = document.createElement('button'); b.type = 'button'; b.className = 'esv-open ' + cls; b.innerHTML = CARDS_IC + label; b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); openViewer('props'); }); return b; };
  function addOpeners(n) {
    if (dead || !n || n.nodeType !== 1) return;
    if (n.classList.contains('ht-back') && !n.querySelector('.esv-open')) { const t = n.querySelector('#htT'); if (t && /estates/i.test(t.textContent)) { cssOnce(); const at = n.querySelector('.ht-bd .ht-goal') || n.querySelector('.ht-bd ol'); const b = openBtn('See all the cards'); b.style.cssText = 'width:100%;margin:0 0 14px'; if (at) at.after(b); } }
    if (n.classList.contains('nm-back') && !n.querySelector('.esv-open')) { const at = n.querySelector('.nm-acts'); if (at) { cssOnce(); const b = openBtn('See the cards first'); at.insertBefore(b, at.querySelector('.nm-skip')); } }
  }
  const MO = new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(addOpeners))); MO.observe(document.body, { childList: true });
  document.querySelectorAll('body > .ht-back, body > .nm-back').forEach(addOpeners);
  $('#esCards').addEventListener('click', () => openViewer('props'));
  // ---- end cards-20261108 ----
  // ---- input ----
  K.addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b || b.disabled || S.over) return; doAct(b.dataset.act); });
  function doAct(act) { if (S.over) return; const p = cur();
    if (RM && ['bsuite', 'ssuite', 'mort', 'unmort', 'deal', 'accept', 'decline'].includes(act)) { if (act === 'accept' || act === 'decline') RM.send({ type: act }); else if (S.sel >= 0) RM.send({ type: act, i: S.sel }); S.sel = -1; render(); return; }   // twodev-20261108
    if (act === 'close') { S.sel = -1; render(); return; }
    if (act === 'manage') { S.manage = !S.manage; S.sel = -1; if (S.manage) say('Tap one of your houses to build, sell or mortgage.'); render(); return; }
    if (['bsuite', 'ssuite', 'mort', 'unmort'].includes(act) && S.sel >= 0 && !p.cpu) { const i = S.sel; ({ bsuite: build, ssuite: sell, mort: mortgage, unmort: unmortgage })[act](S, S.turn, i); render(); return; }
    if (act === 'deal' && S.sel >= 0 && !p.cpu && resolver && ['roll', 'end', 'jail'].includes(S.phase)) { const i = S.sel; if (!canDeal(S, S.turn, i)) return;
      const r0 = resolver, al0 = allowed, ph0 = S.phase; resolver = null; S.sel = -1;
      offer(S.turn, i).then(() => { if (dead || S.over) return; S.phase = ph0; allowed = al0; resolver = r0; render(); }); return; }
    if (act === 'pay' && S.debt && p.cash < S.debt.amt) return;
    answer(act);
  }
  B.addEventListener('click', e => { const c = e.target.closest('[data-sp]'); if (!c) return; const i = +c.dataset.sp;
    if (BUYABLE(i) && !(S.manage && myTurnHuman() && S.own[i] === S.turn) && S.phase !== 'debt') { S.sel = -1; render(); openCard(i); return; } // cards-20261108: a tap shows the card, the turn carries on
    if ((SPACES[i].t === 'gr' || SPACES[i].t === 'om') && S.phase !== 'debt') { openViewer('decks'); return; }
    if (S.over) return; S.sel = S.sel === i ? -1 : i; render(); });
  // Touch: buttons and board squares act on the first touch, even if the finger slips a little; the zoomed board still scrolls.
  tapUp(K, '[data-act]', (e, b) => b.click()); K.style.touchAction = 'manipulation';
  tapUp(B, '[data-sp]', (e, c) => c.click(), true); B.style.touchAction = 'manipulation';
  tapUp($('#esO'), 'button', (e, b) => b.click()); $('#esO').style.touchAction = 'manipulation';
  $('#esFast').addEventListener('click', e => { fast = !fast; localStorage.setItem('rp:estates:fast', fast ? '1' : '0'); e.currentTarget.setAttribute('aria-pressed', fast); });
  $('#esFace').addEventListener('click', e => { faceSides = !faceSides; e.currentTarget.setAttribute('aria-pressed', faceSides); layout(); render(); });
  $('#esZoom').addEventListener('click', e => { zoom = !zoom; e.currentTarget.setAttribute('aria-pressed', zoom); layout(); render(); });
  const onResize = () => { layout(); render(); }; window.addEventListener('resize', onResize);
  if (quick) ticker = setInterval(() => { const c = stage.querySelector('#esClock'); if (c) c.textContent = clockTxt(); if (Date.now() >= endAt && !S.over && (S.phase === 'roll' || S.phase === 'end' || cur().cpu)) timeUp(); }, 1000);
  say(pass ? `${N} players. ${S.players[0].name} goes first.` : `Everyone starts with $1,500. You go first.`);
  let NMC = null; if (pass && !RM) import('../names.js' + new URL(import.meta.url).search).then(m => { if (dead) return; NMC = m.players(stage, { game: 'estates', variant: v.id, seats: S.players.map((p, k) => ({ name: p.name, color: p.color, label: 'Player ' + (k + 1) + ' · ' + p.name })),
    onNames: ns => { if (dead) return; ns.forEach((n, k) => { S.players[k].name = n; toks[k].title = n; }); if (S.round === 1 && S.turn === 0 && S.phase === 'roll') say(`${N} players. ${S.players[0].name} goes first.`); render(); } }); }).catch(e => console.error(e));
  layout(); render(); if (RM) RM.attach({ apply(ns) { if (dead) return; const roll0 = S.rollN || 0, keep = { sel: S.sel, manage: S.manage }; for (const k of Object.keys(ns)) S[k] = ns[k]; S.sel = keep.sel; S.manage = ns.phase === 'debt' ? true : keep.manage && myTurnHuman();
    S.players.forEach((p, k) => { if (toks[k]) toks[k].title = p.name; }); if ((S.rollN || 0) > roll0 && roll0) { S.rolling = true; render(); setTimeout(() => { if (dead) return; S.rolling = false; render(); }, 450); } else render(); }, get state() { return S; } }); else loop();   // twodev-20261108
  const api = { get state() { return S; }, answer, rent: i => rent(S, i), worth: p => worth(S, p), liquid: p => liquid(S, p), canBuild: i => canBuild(S, S.turn, i), SPACES, get allowed() { return allowed.slice(); }, get fast() { return fast; }, canDeal: i => canDeal(S, S.turn, i), dealPrice, cpuAccepts: (sl, b, i) => cpuAccepts(S, sl, b, i), groupOf };
  const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  if (local && new URLSearchParams(location.search).get('devtest') === '1') api.dev = { setCash(k, n) { S.players[k].cash = n; render(); }, forceDice(list) { forced = list.map(d => d.slice()); }, setTimeLeft(ms) { endAt = Date.now() + ms; }, give(k, i) { S.own[i] = k; render(); } };
  api.cards = { open: openViewer, openCard, close: closeViewer, get shown() { return VW ? VW.kind : ''; } };
  stage._estates = api;
  const __F2 = { off() { if (esRO) esRO.disconnect(); cancelAnimationFrame(esRaf); window.removeEventListener('orientationchange', onResize); } }; window.addEventListener('orientationchange', onResize); return { destroy() { if (__F2) __F2.off(); dead = true; flyKill(); cvOff(); resolver = null; closeViewer(); MO.disconnect(); if (NMC) NMC.destroy(); timers.forEach(clearTimeout); if (ticker) clearInterval(ticker); window.removeEventListener('resize', onResize); } };
}

/* fit2-20261108: size the board from the room left on screen (below the page header, above the phone tab bar / iPad home bar) so the whole game fits with no scrolling; re-fits on rotate/resize. Short stacked screens (phones) get a compact side panel (class fit2t). */
function __fit2SafeB() { try { let p = document.getElementById('fit2SafeB'); if (!p) { p = document.createElement('div'); p.id = 'fit2SafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }
function __fit2Limit() { const tab = document.querySelector('.tabbar'), tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0; return window.innerHeight - Math.max(tabH, __fit2SafeB()) - 8; }
function __fit2(stage, getBoard, o = {}) {
  let raf = 0, off = false, n = 0, t0 = 0;
  if (o.css) { const st = document.createElement('style'); st.textContent = o.css; stage.appendChild(st); }
  const bottomOf = (tight) => { let b = -1e9; const sk = (tight || o.skipAlways) && o.skip; for (const e of stage.querySelectorAll('*')) { const t = e.tagName; if (t === 'STYLE' || t === 'SCRIPT') continue; if (sk && e.closest(sk)) continue; const r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2 || r.bottom <= b) continue; const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || +cs.opacity < 0.05 || cs.position === 'fixed') continue; b = r.bottom; } return b + window.scrollY; };
  const run = () => { raf = 0; if (off) return; const B = getBoard(); if (!B || !B.isConnected) return;
    const now = performance.now(); if (now - t0 > 1000) { t0 = now; n = 0; } if (++n > 8) return;   // never loop
    const wrap = B.parentElement, ratio = o.ratio ? o.ratio() : 1, max = typeof o.max === 'function' ? o.max() : (o.max || 980), limit = __fit2Limit();
    const __b = () => typeof o.below === 'function' ? o.below(B) : (o.below || 0);
    const isStacked = () => { const side = o.side ? o.side() : null, sr = side && side.getBoundingClientRect(); return !sr || !sr.height || sr.top >= B.getBoundingClientRect().bottom - 4; };
    const fitOnce = (tight) => {
      B.style.minWidth = '0'; B.style.maxWidth = 'none'; const W = o.width ? o.width(B) : wrap.clientWidth, full = Math.min(W, max), min = Math.min(o.min || 220, W);
      B.style.width = Math.floor(full) + 'px';
      const roomB = limit - (B.getBoundingClientRect().top + window.scrollY) - __b();
      let S = Math.max(min, Math.min(full, roomB * ratio)); B.style.width = Math.floor(S) + 'px';
      for (let i = 0; i < 6; i++) {
        const st = isStacked(), bot = st ? bottomOf(tight) : B.getBoundingClientRect().bottom + window.scrollY + __b();
        const over = bot - limit; if (over <= 1) break;
        const S2 = Math.max(min, S - over * ratio); if (S2 >= S - 0.5) break; S = S2; B.style.width = Math.floor(S) + 'px';
      }
      return { S, full };
    };
    wrap.classList.remove('fit2t'); let r = fitOnce(false);
    if (o.tight !== false && o.side && (o.tightAny || isStacked()) && r.S < r.full * 0.97) { wrap.classList.add('fit2t'); r = fitOnce(true); }
    if (o.center !== false) B.style.marginLeft = B.style.marginRight = isStacked() ? 'auto' : '';
    if (o.post) o.post(B, r.S);
  };
  const go = () => { if (!raf && !off) raf = requestAnimationFrame(run); };
  const onRz = () => { n = 0; go(); };
  window.addEventListener('resize', onRz); window.addEventListener('orientationchange', onRz);
  let RO = null; try { RO = new ResizeObserver(go); RO.observe(stage); } catch (e) { }
  run(); setTimeout(onRz, 60); setTimeout(onRz, 400); setTimeout(onRz, 1200);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(onRz);
  return { fit: onRz, off() { off = true; cancelAnimationFrame(raf); window.removeEventListener('resize', onRz); window.removeEventListener('orientationchange', onRz); if (RO) RO.disconnect(); } };
}

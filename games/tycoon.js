// Rental Tycoon (Relaxtay Play, Nov 9 2026, worker ngd): run a little vacation rental business one day at a time. Set each
// home's nightly price, clean between guests, fix surprises, buy upgrades and new homes, and grow your net worth. Goals per
// mode; race the Relaxtay rival, or 2 players take turns on one screen. Saves to this device after every day.
// Play money only. The engine (newGame / startDay / runNight / aiPlan) is pure so tests can run it headless.
export const HOMES = [
  { id: 'cottage', name: 'Beach Cottage', area: 'beach', fair: 160, cost: 1000, clean: 25, icon: 'cottage' },
  { id: 'cabin', name: 'Lake Cabin', area: 'lake', fair: 130, cost: 800, clean: 25, icon: 'cabin' },
  { id: 'loft', name: 'City Loft', area: 'city', fair: 200, cost: 1400, clean: 35, icon: 'loft' },
  { id: 'chalet', name: 'Mountain Chalet', area: 'mountain', fair: 280, cost: 2200, clean: 45, icon: 'chalet' },
  { id: 'villa', name: 'Relaxtay Villa', area: 'beach', fair: 420, cost: 3600, clean: 70, icon: 'villa' }];
export const UPGRADES = [
  { id: 'wifi', name: 'Fast Wi-Fi', cost: 150, pct: .06, txt: 'Guests love it. +6% nightly value' },
  { id: 'lock', name: 'Smart lock', cost: 120, pct: .04, rev: .15, txt: 'Easy check-in. Better reviews' },
  { id: 'decor', name: 'Fresh decor', cost: 250, pct: .1, txt: '+10% nightly value' },
  { id: 'tub', name: 'Hot tub', cost: 650, pct: .18, txt: '+18% nightly value' },
  { id: 'pool', name: 'Pool', cost: 1500, pct: .3, txt: '+30% nightly value' },
  { id: 'crew', name: 'Cleaning crew', cost: 300, pct: 0, txt: 'Cleans every morning for half price' }];
const AREA = { beach: .8, lake: .72, city: .84, mountain: .74 };
const START_CASH = 700, ADS = 90;
export function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const H = id => HOMES.find(h => h.id === id), U = id => UPGRADES.find(u => u.id === id);
export function newHome(id) { const h = H(id); return { id, price: h.fair, clean: 100, rating: 4.2, nrev: 3, ups: [], booked: null, leak: false }; }
export const fairOf = o => Math.round(H(o.id).fair * (1 + o.ups.reduce((s, u) => s + U(u).pct, 0)));
export const homeValue = o => H(o.id).cost + o.ups.reduce((s, u) => s + U(u).cost * .6, 0);
export const worth = b => Math.round(b.cash + b.homes.reduce((s, o) => s + homeValue(o), 0));
export function newGame(V, seed) { const n = V.mode === 'two' || V.mode === 'vs' ? 2 : 1;
  const bizs = [...Array(n).keys()].map(i => ({ name: i === 0 ? (V.mode === 'two' ? 'Player 1' : 'You') : V.mode === 'two' ? 'Player 2' : 'Relaxtay', ai: V.mode === 'vs' && i === 1, cash: START_CASH, homes: [newHome('cottage')], ads: false, last: null, total: 0 }));
  const g = { v: V.id, seed, day: 1, days: V.days || 20, mode: V.mode || 'solo', bizs, turn: 0, event: null, done: false, hist: [] }; startDay(g); return g; }
export function startDay(g) { const r = mulberry(g.seed + g.day * 7919), d = g.day, wk = d % 7 === 6 || d % 7 === 0;
  g.event = null; const x = r();
  if (d > 1 && x < .16) g.event = { k: 'festival', txt: 'Music festival in town! More guests are looking for a place today.', mult: 1.3 };
  else if (d > 1 && x < .28) g.event = { k: 'rain', txt: 'Rainy day. Fewer guests are travelling.', mult: .78 };
  else if (d > 2 && x < .42) g.event = { k: 'leak', txt: 'Pipe leak! Fix it today or that home can’t take guests tonight.', mult: 1 };
  else if (d > 2 && x < .5) g.event = { k: 'blog', txt: 'A travel blogger is in town. Tonight’s guests leave glowing reviews.', mult: 1.05 };
  g.weekend = wk;
  for (const b of g.bizs) { b.ads = false; for (const o of b.homes) { o.leak = false; if (o.ups.includes('crew') && o.clean < 100) { b.cash -= Math.round(H(o.id).clean / 2); o.clean = 100; } } }
  if (g.event && g.event.k === 'leak') for (const b of g.bizs) { const o = b.homes[Math.floor(r() * b.homes.length)]; o.leak = true; }
  return g; }
export function demandP(g, b, o) { if (o.leak) return 0; const h = H(o.id), fair = fairOf(o);
  let base = AREA[h.area] * (g.weekend ? 1.15 : 1) * (g.event ? g.event.mult : 1) * (1 + Math.sin(g.day / 5) * .06);
  let p = base * Math.pow(fair / Math.max(10, o.price), 2.1) * (.4 + .6 * o.clean / 100) * (.55 + .45 * o.rating / 5) + (b.ads ? .14 : 0);
  for (const b2 of g.bizs) if (b2 !== b) for (const o2 of b2.homes) if (H(o2.id).area === h.area && fairOf(o2) / o2.price > fair / o.price * 1.08) p *= .88;
  return clamp(p, .02, .96); }
export function runNight(g) { const r = mulberry(g.seed + g.day * 104729 + 17), res = [];
  for (const b of g.bizs) { const rows = []; let inc = 0, cost = 0;
    for (const o of b.homes) { const h = H(o.id), p = demandP(g, b, o), bk = r() < p; o.booked = bk; const up = Math.round(h.fair * .15); cost += up;
      if (bk) { inc += o.price; const dirt = 30 + Math.floor(r() * 22);
        let sc = 2.6 + o.clean / 55 + clamp((fairOf(o) / o.price - 1) * 2, -1.2, .8) + o.ups.reduce((s, u) => s + (U(u).rev || 0) + (U(u).pct ? .08 : 0), 0) + (r() - .5) * .8 + (g.event && g.event.k === 'blog' ? .8 : 0);
        sc = clamp(sc, 1, 5); const n = Math.min(o.nrev, 15); o.rating = Math.round((o.rating * n + sc) / (n + 1) * 100) / 100; o.nrev++; o.clean = Math.max(0, o.clean - dirt);
        rows.push({ id: o.id, bk: true, price: o.price, stars: Math.round(sc * 10) / 10 }); }
      else { if (o.leak) o.rating = Math.max(1, Math.round((o.rating - .05) * 100) / 100); rows.push({ id: o.id, bk: false, leak: o.leak, p: Math.round(p * 100) }); } }
    b.cash += inc - cost; b.total += inc; b.last = { inc, cost, rows }; res.push(b.last); }
  g.hist.push(g.bizs.map(worth)); g.day++; return res; }
// ---- actions (return false when not allowed)
export const act = {
  price(b, i, d) { const o = b.homes[i]; o.price = clamp(Math.round((o.price + d) / 5) * 5, 30, 900); return true; },
  clean(b, i) { const o = b.homes[i], c = H(o.id).clean; if (o.clean >= 100 || b.cash < c) return false; b.cash -= c; o.clean = 100; return true; },
  fix(b, i) { const o = b.homes[i]; if (!o.leak || b.cash < 120) return false; b.cash -= 120; o.leak = false; return true; },
  up(b, i, uid) { const o = b.homes[i], u = U(uid); if (o.ups.includes(uid) || b.cash < u.cost) return false; b.cash -= u.cost; o.ups.push(uid); return true; },
  buy(b, id) { const h = H(id); if (b.homes.some(o => o.id === id) || b.cash < h.cost) return false; b.cash -= h.cost; b.homes.push(newHome(id)); return true; },
  ads(b) { if (b.ads || b.cash < ADS) return false; b.cash -= ADS; b.ads = true; return true; } };
// a sensible manager: what Relaxtay does, and the tests' autopilot
export function aiPlan(g, b, level = 'normal') { const hard = level === 'hard', buf = hard ? 120 : 220, steps = [];
  b.homes.forEach((o, i) => { if (o.leak && act.fix(b, i)) steps.push(['fix', i]);
    if (o.clean < (hard ? 75 : 60) && act.clean(b, i)) steps.push(['clean', i]);
    const target = Math.round(fairOf(o) * (hard ? .9 : .97) * (.85 + .15 * o.rating / 5) / 5) * 5; if (target !== o.price) { act.price(b, i, target - o.price); steps.push(['price', i]); } });
  const left = g.days - g.day;
  if (left > 3) { const by = HOMES.slice().sort((a, c) => a.cost - c.cost);
    for (const h of by) if (!b.homes.some(o => o.id === h.id) && b.cash > h.cost + buf && left > (hard ? 4 : 6)) { act.buy(b, h.id); steps.push(['buy', h.id]); }
    const next = by.find(h => !b.homes.some(o => o.id === h.id));
    for (const uid of ['crew', 'lock', 'wifi', 'decor', 'tub', 'pool']) b.homes.forEach((o, i) => { const u = U(uid); if (next && u.cost > next.cost * (hard ? .2 : .3) && uid !== 'crew') return;
      if (b.cash > u.cost + buf && !o.ups.includes(uid) && (uid !== 'crew' || b.homes.length >= 3) && (u.pct * H(o.id).fair * left * .8 > u.cost * (hard ? .5 : .8) || uid === 'crew' || uid === 'lock') && act.up(b, i, uid)) steps.push(['up', i, uid]); }); }
  if ((g.weekend || (g.event && g.event.k === 'rain')) && b.cash > ADS + buf && act.ads(b)) steps.push(['ads']);
  return steps; }
export function goalOf(V) { return V.goal || { worth: 4000 }; }
export function goalMet(V, b) { const G = goalOf(V); return (!G.worth || worth(b) >= G.worth) && (!G.homes || b.homes.length >= G.homes) && (!G.cash || b.cash >= G.cash); }
const ICON = {
  cottage: '<path d="M10 52 40 26l30 26v28H10z" fill="#fff" stroke="#0d1517" stroke-width="3"/><path d="M4 54 40 22l36 32" fill="none" stroke="#017785" stroke-width="7" stroke-linecap="round"/><rect x="33" y="58" width="14" height="22" fill="#017785"/><circle cx="66" cy="20" r="8" fill="#f2b84b"/>',
  cabin: '<path d="M8 50 40 24l32 26v30H8z" fill="#8a6a4a"/><path d="M8 58h64M8 66h64M8 74h64" stroke="#6e5238" stroke-width="2"/><path d="M2 52 40 20l38 32" fill="none" stroke="#0d1517" stroke-width="7" stroke-linecap="round"/><rect x="34" y="58" width="12" height="22" fill="#0d1517"/><path d="M0 84h80" stroke="#1fb3c2" stroke-width="6"/>',
  loft: '<rect x="14" y="10" width="52" height="72" rx="3" fill="#fff" stroke="#0d1517" stroke-width="3"/>' + [0, 1, 2, 3].map(r => [0, 1, 2].map(c => `<rect x="${21 + c * 14}" y="${17 + r * 14}" width="10" height="9" fill="${(r + c) % 3 ? '#b3dde2' : '#017785'}"/>`).join('')).join('') + '<rect x="34" y="70" width="12" height="12" fill="#0d1517"/>',
  chalet: '<path d="M0 80 22 46l18 24 16-30 24 40z" fill="#c3cdcf"/><path d="M16 56 40 34l24 22v26H16z" fill="#fff" stroke="#0d1517" stroke-width="3"/><path d="M10 58 40 30l30 28" fill="none" stroke="#017785" stroke-width="7" stroke-linecap="round"/><rect x="34" y="62" width="12" height="20" fill="#017785"/><path d="M36 46h8v8h-8z" fill="#b3dde2"/>',
  villa: '<rect x="6" y="36" width="68" height="36" rx="4" fill="#fff" stroke="#0d1517" stroke-width="3"/><path d="M2 38h76" stroke="#017785" stroke-width="7" stroke-linecap="round"/><rect x="14" y="46" width="14" height="12" fill="#b3dde2"/><rect x="52" y="46" width="14" height="12" fill="#b3dde2"/><rect x="34" y="50" width="12" height="22" fill="#017785"/><rect x="10" y="76" width="60" height="8" rx="4" fill="#1fb3c2"/><path d="M70 36V14" stroke="#8a6a4a" stroke-width="3"/><path d="M70 14c-8-2-14 2-16 6M70 14c8-2 14 2 16 6M70 14c-4-6-10-6-14-4" stroke="#2fa36b" stroke-width="4" fill="none" stroke-linecap="round"/>' };
export function mount(stage, ctx) {
  if (ctx.variant && ctx.variant.friend) { let F = null, dead = false; import('./tycoon-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, { ICON, HOMES, UPGRADES }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev3-tycoon-20261109: Play on 2+ devices (tycoon-friend.js)
  const V = ctx.variant || {}, two = V.mode === 'two', vs = V.mode === 'vs', KEY = 'relaxtay-tycoon-' + (V.id || 'x'), timers = [];
  let g = null, sheet = null, names = two ? ['Player 1', 'Player 2'] : ['You', 'Relaxtay'], over = false;
  try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && !s.done && s.v === V.id && s.bizs) g = s; } catch (e) { }
  const saved = !!g;
  stage.innerHTML = `<style>
  .ty{display:flex;flex-direction:column;gap:10px;max-width:1100px;margin:0 auto;-webkit-user-select:none;user-select:none;font-family:Manrope,system-ui,sans-serif;position:relative}
  .ty-hud{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.ty-hud>div{background:var(--t50);border-radius:12px;padding:6px 10px;min-width:0}.ty-hud b{display:block;font-size:19px;color:var(--brand-dd);white-space:nowrap}.ty-hud small{font-weight:700;color:var(--muted);font-size:12px;white-space:nowrap}
  .ty-goal{background:#fff;border:1px solid var(--line);border-radius:14px;padding:8px 12px;font-weight:700;font-size:14px}.ty-goal .bar{height:8px;border-radius:99px;background:var(--t50);margin-top:6px;overflow:hidden}.ty-goal .bar i{display:block;height:100%;background:var(--brand);border-radius:99px}
  .ty-ev{border-radius:14px;padding:10px 12px;font-weight:700;font-size:14px;background:#0d1517;color:#fff;display:flex;gap:10px;align-items:center}.ty-ev.leak{background:#fff;color:#0d1517;border:2px solid #c4323a}
  .ty-who{font-family:Gilda,Georgia,serif;font-size:22px;color:var(--brand-dd);display:flex;align-items:center;gap:10px;flex-wrap:wrap}.ty-who small{font-family:Manrope,system-ui,sans-serif;font-size:13px;color:var(--muted);font-weight:700}
  .ty-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px}
  .ty-h{background:#fff;border:1px solid var(--line);border-radius:18px;padding:12px;display:flex;flex-direction:column;gap:8px;box-shadow:var(--sh)}
  .ty-h.leak{border:2px solid #c4323a}
  .ty-top{display:flex;gap:10px;align-items:center}.ty-top svg{width:54px;height:54px;flex:none;background:var(--t50);border-radius:12px}.ty-top h4{margin:0;font-family:Gilda,Georgia,serif;font-size:19px;font-weight:400}.ty-top p{margin:2px 0 0;font-size:13px;color:var(--muted);font-weight:700}
  .ty-row{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:700}.ty-row .lab{width:62px;color:var(--muted);font-size:12px}
  .ty-cl{flex:1;height:10px;border-radius:99px;background:var(--t50);overflow:hidden}.ty-cl i{display:block;height:100%;border-radius:99px;background:var(--brand)}.ty-cl.dirty i{background:#4a5759}
  .ty-pr{display:flex;align-items:center;gap:6px}.ty-pr b{min-width:58px;text-align:center;font-size:18px}
  .ty button{font:800 14px Manrope,system-ui,sans-serif;border-radius:12px;border:0;padding:10px 12px;min-height:42px;cursor:pointer;background:var(--t50);color:var(--brand-dd)}
  .ty button.pm{width:42px;padding:0;font-size:20px}
  .ty button.pri{background:var(--brand);color:#fff}.ty button.dk{background:#0d1517;color:#fff}.ty button.warn{background:#c4323a;color:#fff}
  .ty button:disabled{opacity:.4}
  .ty-acts{display:flex;gap:6px;flex-wrap:wrap}.ty-acts button{flex:1}
  .ty-ups{display:flex;gap:4px;flex-wrap:wrap}.ty-ups span{font-size:11px;font-weight:800;background:#0d1517;color:#fff;border-radius:99px;padding:3px 8px}
  .ty-bar{position:sticky;bottom:calc(8px + var(--safe-b,0px));display:flex;gap:8px;background:rgba(255,255,255,.95);border:1px solid var(--line);border-radius:18px;padding:8px;box-shadow:var(--sh);z-index:3}.ty-bar button{flex:1}
  .ty-riv{background:var(--t50);border-radius:14px;padding:8px 12px;font-size:13px;font-weight:700;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}
  .ty-sh{position:absolute;inset:0;z-index:5;display:flex;align-items:flex-start;justify-content:center;background:rgba(13,21,23,.45);border-radius:18px;padding:12px}
  .ty-card{background:#fff;border-radius:20px;padding:16px;width:min(560px,100%);box-shadow:0 10px 40px rgba(0,0,0,.25);display:flex;flex-direction:column;gap:10px;max-height:calc(100vh - 140px);overflow:auto;margin-top:10px}
  .ty-card h3{margin:0;font-family:Gilda,Georgia,serif;font-weight:400;font-size:24px;color:var(--brand-dd)}
  .ty-li{display:flex;align-items:center;gap:10px;border:1px solid var(--line);border-radius:14px;padding:8px 10px;font-size:14px;font-weight:700}.ty-li svg{width:40px;height:40px;flex:none;background:var(--t50);border-radius:10px}.ty-li div{flex:1;min-width:0}.ty-li small{display:block;color:var(--muted);font-size:12px}
  .ty-sum td{padding:4px 6px;font-size:14px;font-weight:700}.ty-sum td:last-child{text-align:right}
  .ty-big{font-size:28px;font-weight:900;color:var(--brand-dd)}
  .ty .neg{color:#c4323a}
  @media (max-width:420px){.ty-hud b{font-size:15px}.ty-hud>div{padding:6px 7px}}@media (min-width:900px){.ty-hud b{font-size:22px}}@media (min-width:1500px){.ty{zoom:1.3}}
  </style><div class="ty"><div class="ty-hud" id="tyH"></div><div id="tyG"></div><div id="tyE"></div><div class="ty-who" id="tyW"></div><div class="ty-grid" id="tyL"></div><div id="tyR"></div><div class="ty-bar" id="tyB"></div><div id="tyS"></div></div>`;
  const $ = s => stage.querySelector(s), money = n => (n < 0 ? '−$' : '$') + Math.abs(Math.round(n)).toLocaleString('en-US');
  const icon = id => `<svg viewBox="0 0 80 90" aria-hidden="true">${ICON[H(id).icon]}</svg>`, stars = r => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(g)); } catch (e) { } };
  const cur = () => g.bizs[two ? g.turn : 0];
  const G = goalOf(V), goalTxt = () => vs ? `Have a bigger net worth than Relaxtay after ${g.days} days` : two ? `Biggest net worth after ${g.days} days wins` : `Goal: ${G.homes ? `own ${G.homes} homes and ` : ''}${G.cash ? `${money(G.cash)} cash` : `${money(G.worth)} net worth`} by day ${g.days}`;
  function render() { if (!g) return; const b = cur(), w = worth(b);
    $('#tyH').innerHTML = `<div><b>Day ${Math.min(g.day, g.days)}<span style="font-size:13px;color:var(--muted)"> / ${g.days}</span></b><small>${g.weekend ? 'weekend' : 'weekday'}</small></div><div><b class="${b.cash < 0 ? 'neg' : ''}">${money(b.cash)}</b><small>cash</small></div><div><b>${money(w)}</b><small>net worth</small></div><div><b>${b.homes.length}</b><small>home${b.homes.length > 1 ? 's' : ''}</small></div>`;
    const prog = vs || two ? 0 : clamp(Math.min(G.worth ? w / G.worth : 1, G.homes ? b.homes.length / G.homes : 1, G.cash ? b.cash / G.cash : 1), 0, 1);
    $('#tyG').innerHTML = `<div class="ty-goal">${goalTxt()}${vs || two ? '' : `<div class="bar"><i style="width:${prog * 100}%"></i></div>`}</div>`;
    const lk = b.homes.findIndex(o => o.leak);
    $('#tyE').innerHTML = g.event ? `<div class="ty-ev ${g.event.k === 'leak' && lk >= 0 ? 'leak' : ''}">${g.event.k === 'leak' ? (lk >= 0 ? `Pipe leak at your ${H(b.homes[lk].id).name}! Fix it ($120) or it can’t take guests tonight.` : 'Pipe leak fixed. Phew!') : g.event.txt}</div>` : g.weekend ? '<div class="ty-ev">Weekend! A few more guests are looking.</div>' : '';
    $('#tyW').innerHTML = two ? `<span data-pname="${g.turn}"><span class="nm-t">${names[g.turn]}</span>’s day</span><small>the other player looks away</small>` : '';
    $('#tyL').innerHTML = b.homes.map((o, i) => { const h = H(o.id), p = demandP(g, b, o), fair = fairOf(o);
      return `<div class="ty-h ${o.leak ? 'leak' : ''}" data-h="${i}"><div class="ty-top">${icon(o.id)}<div><h4>${h.name}</h4><p>${stars(o.rating)} ${o.rating.toFixed(1)} · ${o.booked == null ? 'new' : o.booked ? 'booked last night' : 'empty last night'}</p></div></div>
      <div class="ty-row"><span class="lab">Price</span><div class="ty-pr"><button class="pm" data-a="price" data-i="${i}" data-d="-10" aria-label="Lower price">−</button><b>${money(o.price)}</b><button class="pm" data-a="price" data-i="${i}" data-d="10" aria-label="Raise price">+</button></div><small style="color:var(--muted)">worth ~${money(fair)}</small></div>
      <div class="ty-row"><span class="lab">Clean</span><div class="ty-cl ${o.clean < 50 ? 'dirty' : ''}"><i style="width:${o.clean}%"></i></div><span>${o.clean}%</span></div>
      <div class="ty-row"><span class="lab">Tonight</span><span>${o.leak ? 'closed (leak)' : p > .75 ? 'very likely booked' : p > .5 ? 'likely booked' : p > .25 ? 'maybe' : 'unlikely, try a lower price'}</span></div>
      ${o.ups.length ? `<div class="ty-ups">${o.ups.map(u => `<span>${U(u).name}</span>`).join('')}</div>` : ''}
      <div class="ty-acts">${o.leak ? `<button class="warn" data-a="fix" data-i="${i}" ${b.cash < 120 ? 'disabled' : ''}>Fix leak $120</button>` : ''}<button data-a="clean" data-i="${i}" ${o.clean >= 100 || b.cash < h.clean ? 'disabled' : ''}>Clean $${h.clean}</button><button data-a="upsheet" data-i="${i}">Upgrades</button></div></div>`; }).join('');
    if (vs) { const r = g.bizs[1]; $('#tyR').innerHTML = `<div class="ty-riv"><span>Relaxtay: ${r.homes.length} home${r.homes.length > 1 ? 's' : ''} · ${money(r.cash)} cash</span><span>net worth ${money(worth(r))}</span></div>`; }
    else if (two) { $('#tyR').innerHTML = `<div class="ty-riv">${g.bizs.map((x, i) => `<span data-pname="${i}"><span class="nm-t">${names[i]}</span>: ${money(worth(x))}</span>`).join('')}</div>`; }
    $('#tyB').innerHTML = `<button data-a="shop">Buy a home</button><button data-a="ads" ${b.ads || b.cash < ADS ? 'disabled' : ''}>${b.ads ? 'Ad running ✓' : `Ad $${ADS}`}</button><button class="pri" data-a="night" id="tyNight">${two && g.turn === 0 ? 'Done, pass ▶' : 'Open for the night ▶'}</button>`;
    stage._tycoon && (stage._tycoon.renders = (stage._tycoon.renders || 0) + 1); }
  function show(html) { sheet = html; $('#tyS').innerHTML = html ? `<div class="ty-sh"><div class="ty-card">${html}</div></div>` : ''; if (html) { const c = $('.ty-card'); c && c.scrollIntoView && stage.getBoundingClientRect().top < 0 && window.scrollTo({ top: Math.max(0, window.scrollY + stage.getBoundingClientRect().top - 60) }); } }
  function upSheet(i) { const b = cur(), o = b.homes[i];
    show(`<h3>Upgrades · ${H(o.id).name}</h3>${UPGRADES.filter(u => u.id !== 'pool' || ['villa', 'chalet', 'cottage'].includes(o.id)).map(u => `<div class="ty-li"><div>${u.name}<small>${u.txt}</small></div>${o.ups.includes(u.id) ? '<b>✓ owned</b>' : `<button class="pri" data-a="up" data-i="${i}" data-u="${u.id}" ${b.cash < u.cost ? 'disabled' : ''}>${money(u.cost)}</button>`}</div>`).join('')}<button data-a="close">Done</button>`); }
  function shop() { const b = cur(); show(`<h3>Buy a home</h3><p style="margin:0;font-size:14px;color:var(--muted);font-weight:700">More homes earn more each night, but each one needs cleaning and upkeep.</p>${HOMES.map(h => `<div class="ty-li">${icon(h.id)}<div>${h.name}<small>about ${money(h.fair)} a night · ${h.area}</small></div>${b.homes.some(o => o.id === h.id) ? '<b>✓ yours</b>' : `<button class="pri" data-a="buy" data-u="${h.id}" ${b.cash < h.cost ? 'disabled' : ''}>${money(h.cost)}</button>`}</div>`).join('')}<button data-a="close">Done</button>`); }
  function night() { if (two && g.turn === 0) { g.turn = 1; save(); show(`<h3>Pass to <span data-pname="1"><span class="nm-t">${names[1]}</span></span></h3><p style="margin:0;font-weight:700">Hand the device over. ${names[0]} has set up their homes for tonight.</p><button class="pri" data-a="close" id="tyPass">I’m ready</button>`); render(); return; }
    if (vs) aiPlan(g, g.bizs[1], V.ai || 'normal');
    const day = g.day; runNight(g); const fin = g.day > g.days || (!two && !vs && goalMet(V, g.bizs[0]));
    const rows = g.bizs.map((b, k) => `${g.bizs.length > 1 ? `<tr><td colspan="2" style="padding-top:8px"><b data-pname="${k}"><span class="nm-t">${names[k]}</span></b></td></tr>` : ''}${b.last.rows.map(r => `<tr><td>${H(r.id).name}</td><td>${r.bk ? `${money(r.price)} · guest gave ${r.stars}★` : r.leak ? 'closed for the leak' : 'empty'}</td></tr>`).join('')}<tr><td>Upkeep</td><td class="neg">−${money(b.last.cost)}</td></tr><tr><td><b>Today</b></td><td><b class="${b.last.inc - b.last.cost < 0 ? 'neg' : ''}">${money(b.last.inc - b.last.cost)}</b></td></tr>`).join('');
    if (fin) { g.done = true; try { localStorage.removeItem(KEY); } catch (e) { } return finish(rows); }
    startDay(g); g.turn = 0; save();
    show(`<h3>Day ${day} summary</h3><table class="ty-sum" style="width:100%;border-collapse:collapse">${rows}</table><button class="pri" data-a="close" id="tyNext">Start day ${g.day}${two ? ` · <span class="nm-t">${names[0]}</span> first` : ''}</button>`); render(); }
  function finish(rows) { over = true; render(); const me = g.bizs[0], w = worth(me);
    let ok, text; if (vs) { const rw = worth(g.bizs[1]); ok = w > rw; text = ok ? `Your rental business beat Relaxtay: ${money(w)} to ${money(rw)}!` : `Relaxtay’s business finished ahead: ${money(rw)} to your ${money(w)}.`; }
    else if (two) { const [a, c] = g.bizs.map(worth); ok = true; text = a === c ? `A tie at ${money(a)} each!` : `${a > c ? names[0] : names[1]} wins with ${money(Math.max(a, c))} to ${money(Math.min(a, c))}!`; }
    else { ok = goalMet(V, me); text = ok ? `Goal reached on day ${g.day - 1}! Net worth ${money(w)} with ${me.homes.length} home${me.homes.length > 1 ? 's' : ''}.` : `Day ${g.days} is over. You reached ${money(w)} net worth. So close, try again?`; }
    show(`<h3>${ok ? 'Business wrapped!' : 'Season over'}</h3><table class="ty-sum" style="width:100%;border-collapse:collapse">${rows}</table><p class="ty-big">${money(w)}</p><p style="margin:0;font-weight:700">${text}</p>`);
    ctx.status(text); timers.push(setTimeout(() => ok ? ctx.win({ text, score: Math.round(w / 10) }) : ctx.lose({ title: vs ? 'Relaxtay wins' : 'Season over', text }), 1400)); }
  function startCard() { show(`<h3>Rental Tycoon</h3><p style="margin:0;font-weight:700">Run your vacation rentals one day at a time. Set a fair price, keep each home clean, fix surprises, and use your earnings for upgrades and new homes.</p><p style="margin:0;font-weight:700;color:var(--brand-dd)">${goalTxt()}</p>${saved ? `<button class="pri" data-a="go" id="tyGo">Continue · day ${g.day}</button><button data-a="new" id="tyNew">New game</button>` : '<button class="pri" data-a="go" id="tyGo">Start day 1</button>'}`); }
  stage.addEventListener('click', e => { const bt = e.target.closest('button[data-a]'); if (!bt || !g || over && bt.dataset.a !== 'close') return; const a = bt.dataset.a, i = +bt.dataset.i, b = cur();
    if (a === 'go') { show(null); ctx.status(two ? `${names[0]}: set up your homes, then tap Done.` : 'Set your prices and clean up, then open for the night.'); }
    else if (a === 'new') { g = newGame(V, Math.floor(Math.random() * 1e9)); save(); show(null); render(); }
    else if (a === 'close') { show(null); }
    else if (a === 'price') act.price(b, i, +bt.dataset.d);
    else if (a === 'clean') act.clean(b, i);
    else if (a === 'fix') act.fix(b, i);
    else if (a === 'upsheet') return upSheet(i);
    else if (a === 'up') { act.up(b, i, bt.dataset.u); save(); render(); return upSheet(i); }
    else if (a === 'shop') return shop();
    else if (a === 'buy') { act.buy(b, bt.dataset.u); save(); render(); return shop(); }
    else if (a === 'ads') act.ads(b);
    else if (a === 'night') return night();
    if (!over) { save(); render(); } });
  const place = () => { const tb = document.querySelector('.tabbar'), bar = $('#tyB'); if (!bar) return; const on = tb && getComputedStyle(tb).display !== 'none' && getComputedStyle(tb).position === 'fixed'; bar.style.bottom = `calc(${on ? tb.offsetHeight + 8 : 8}px + ${on ? '0px' : 'var(--safe-b,0px)'})`; };
  window.addEventListener('resize', place); timers.push(setTimeout(place, 50));
  if (!g) g = newGame(V, Math.floor(Math.random() * 1e9));
  if (two) g.bizs.forEach((b, i) => b.name = names[i]);
  render(); startCard();
  ctx.status(vs ? 'Grow your rentals faster than Relaxtay.' : two ? '2 players: take turns running your own rentals.' : goalTxt() + '.');
  if (two) import('../names.js' + new URL(import.meta.url).search).then(m => { if (over) return; m.players(stage, { game: 'tycoon', variant: V.id, seats: [{ name: 'Player 1', color: '#017785', label: 'Goes first each day' }, { name: 'Player 2', color: '#0d1517', label: 'Goes second' }], onNames: n => { names = n; m.paint(stage, n); render(); } }); }).catch(() => { });
  // test hook: auto() plays the current player's day like Relaxtay would and opens for the night
  stage._tycoon = { get g() { return g; }, get done() { return over; }, get sheet() { return sheet; }, renders: 0,
    auto(level) { if (over) return; if (sheet) { const c = $('#tyNext') || $('#tyPass') || $('#tyGo'); if (c) c.click(); else show(null); return; } aiPlan(g, cur(), level || 'hard'); save(); render(); $('#tyNight').click(); } };
  return { pause() { }, resume() { }, destroy() { over = true; timers.forEach(clearTimeout); window.removeEventListener('resize', place); } };
}

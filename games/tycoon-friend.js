// Rental Tycoon on 2-4 phones (twodev3-tycoon-20261109, Tab for Ushey): each phone runs its own rental business in the same
// town; Relaxtay runs one more (and takes over the homes of anyone who leaves). Everyone sets up their day at the same time and
// taps Open for the night; when every phone is ready the server (rooms-tycoon.mjs, the game's own engine) runs the night for all.
// Loaded by tycoon.js for the variant { friend: true }; E = tycoon.js's own art (ICON, HOMES, UPGRADES), same look as the solo game.
const KIT = import('./b3kit.js' + new URL(import.meta.url).search);
export function mountFriend(stage, ctx, E) {
  let inner = null, dead = false;
  KIT.then(K => { if (dead) return; inner = K.shell(stage, ctx, { game: 'tycoon', gameName: 'Rental Tycoon', sizes: [2, 3, 4], make: (el, c, cl) => game(el, c, cl, E, K) }); });
  return { destroy() { dead = true; inner && inner.destroy(); } };
}
const CSS = `.ty{display:flex;flex-direction:column;gap:10px;max-width:1100px;margin:0 auto;-webkit-user-select:none;user-select:none;font-family:Manrope,system-ui,sans-serif;position:relative}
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
.tf-st{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:6px}.tf-st>div{background:#fff;border:1px solid var(--line);border-radius:14px;padding:7px 10px;min-width:0;font-size:13px;font-weight:700;color:var(--muted)}
.tf-st>div b{display:block;color:#0d1517;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tf-st>div.me{border:2px solid var(--brand)}.tf-st>div.ai{background:#0d1517;color:#c3cdcf;border-color:#0d1517}.tf-st>div.ai b{color:#fff}
.tf-st .rd{float:right;font-size:11px;font-weight:800;border-radius:99px;padding:2px 7px;background:var(--t50);color:var(--brand-dd);margin-left:4px}.tf-st .rd.ok{background:var(--brand);color:#fff}
.tf-wait{flex:2!important;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:14px;color:var(--brand-dd);text-align:center;min-width:0}
.ty-bar button.tf-nudge{background:#0d1517;color:#fff}
.tf-fin td{padding:5px 6px;font-size:15px;font-weight:700}.tf-fin td:last-child{text-align:right}.tf-fin tr.me td{color:var(--brand-dd)}`;
function game(stage, ctx, client, E, K) {
  const { esc } = K, HOMES = E.HOMES, UPGRADES = E.UPGRADES, ICON = E.ICON, ADS = 90;
  const H = id => HOMES.find(h => h.id === id), U = id => UPGRADES.find(u => u.id === id);
  let room = null, v = null, me = 0, sheet = null, sheetArg = null, inflight = 0, dead = false, gotAt = 0, built = false, lastKey = '';
  const money = n => (n < 0 ? '−$' : '$') + Math.abs(Math.round(n)).toLocaleString('en-US');
  const icon = id => `<svg viewBox="0 0 80 90" aria-hidden="true">${ICON[H(id).icon]}</svg>`, stars = r => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));
  const $ = s => stage.querySelector(s);
  const nmr = () => K.namer(room, v);
  const label = s => { const p = room.players.find(x => x.seat === s); if (v.human[s] === false) return p ? `${p.name} (Relaxtay)` : 'Relaxtay'; return s === me ? 'You' : p ? p.name : 'Player'; };
  const plain = s => s === me ? (room.players.find(x => x.seat === s) || {}).name || 'You' : label(s);
  const offFor = s => { const o = v.offS && v.offS[s]; return o == null ? -1 : o + (Date.now() - gotAt) / 1000; };
  const seenKey = () => 'rp:ty:sum:' + room.code + ':' + v.gid;
  function build() {
    if (!document.getElementById('tfCss')) { const s = document.createElement('style'); s.id = 'tfCss'; s.textContent = CSS; document.head.appendChild(s); }
    stage.innerHTML = `<div id="tfE"></div><div class="ty"><div class="ty-hud" id="tyH"></div><div class="tf-st" id="tfSt"></div><div id="tyE"></div><div class="ty-grid" id="tyL"></div><div class="ty-bar" id="tyB"></div><div id="tyS"></div></div>${K.footHTML('tf')}`;
    K.leaveButton($('#tfL'), client); stage.addEventListener('click', onClick); built = true; place();
  }
  const place = () => { const tb = document.querySelector('.tabbar'), bar = $('#tyB'); if (!bar) return; const on = tb && getComputedStyle(tb).display !== 'none' && getComputedStyle(tb).position === 'fixed'; bar.style.bottom = `calc(${on ? tb.offsetHeight + 8 : 8}px + ${on ? '0px' : 'var(--safe-b,0px)'})`; };
  window.addEventListener('resize', place);
  const tmr = setInterval(() => { if (!dead && v && room.status === 'playing' && v.ready[me]) paintBar(); }, 1000);
  function paintBar() {
    const b = v.mine, over = room.status === 'over' || v.done; if (!b) return;
    if (over) { $('#tyB').style.display = 'none'; return; } $('#tyB').style.display = '';
    if (v.ready[me]) {
      const wait = v.bizs.map((x, i) => i).filter(i => v.human[i] && !v.ready[i] && i !== me);
      const nud = wait.find(i => offFor(i) >= 20);
      $('#tyB').innerHTML = `<button data-a="unready" id="tfCh">Change</button>${nud != null ? `<button class="tf-nudge" data-a="nudge" data-s="${nud}" id="tfNudge">Let Relaxtay run ${esc(plain(nud))}’s day</button>` : `<div class="tf-wait" id="tfWait">Ready ✓ · waiting for ${esc(wait.map(plain).join(' & ') || 'the night')}…</div>`}`;
      return; }
    $('#tyB').innerHTML = `<button data-a="shop">Buy a home</button><button data-a="ads" ${b.ads || b.cash < ADS ? 'disabled' : ''}>${b.ads ? 'Ad running ✓' : `Ad $${ADS}`}</button><button class="pri" data-a="ready" id="tyNight">Open for the night ▶</button>`;
  }
  function render() {
    if (!v || !v.mine) return; const b = v.mine, n = nmr();
    $('#tyH').innerHTML = `<div><b>Day ${v.day}<span style="font-size:13px;color:var(--muted)"> / ${v.days}</span></b><small>${v.weekend ? 'weekend' : 'weekday'}</small></div><div><b class="${b.cash < 0 ? 'neg' : ''}">${money(b.cash)}</b><small>cash</small></div><div><b>${money(b.worth)}</b><small>net worth</small></div><div><b>${b.homes.length}</b><small>home${b.homes.length > 1 ? 's' : ''}</small></div>`;
    const order = v.bizs.map((x, i) => i).sort((a, c) => v.bizs[c].worth - v.bizs[a].worth);
    $('#tfSt').innerHTML = order.map(i => { const x = v.bizs[i], off = v.human[i] && i !== me && n.off(i);
      const rd = v.human[i] ? (v.ready[i] ? '<span class="rd ok">ready ✓</span>' : `<span class="rd">${off ? 'offline' : 'setting up'}</span>`) : '';
      return `<div class="${i === me ? 'me' : ''} ${v.human[i] ? '' : 'ai'}" data-biz="${i}">${rd}<b>${esc(label(i))}${off ? '<span class="fk-off"></span>' : ''}</b>${money(x.worth)} · ${x.homes} home${x.homes > 1 ? 's' : ''}</div>`; }).join('');
    const lk = b.homes.findIndex(o => o.leak), ev = v.event;
    $('#tyE').innerHTML = ev ? `<div class="ty-ev ${ev.k === 'leak' && lk >= 0 ? 'leak' : ''}">${ev.k === 'leak' ? (lk >= 0 ? `Pipe leak at your ${H(b.homes[lk].id).name}! Fix it ($120) or it can’t take guests tonight.` : 'Pipe leak fixed. Phew!') : esc(ev.txt)}</div>` : v.weekend ? '<div class="ty-ev">Weekend! A few more guests are looking.</div>' : '';
    const lock = v.ready[me] || room.status !== 'playing';
    $('#tyL').innerHTML = b.homes.map((o, i) => { const h = H(o.id), p = o.p / 100, fair = o.fair;
      return `<div class="ty-h ${o.leak ? 'leak' : ''}" data-h="${i}"><div class="ty-top">${icon(o.id)}<div><h4>${h.name}</h4><p>${stars(o.rating)} ${o.rating.toFixed(1)} · ${o.booked == null ? 'new' : o.booked ? 'booked last night' : 'empty last night'}</p></div></div>
      <div class="ty-row"><span class="lab">Price</span><div class="ty-pr"><button class="pm" data-a="price" data-i="${i}" data-d="-10" aria-label="Lower price" ${lock ? 'disabled' : ''}>−</button><b>${money(o.price)}</b><button class="pm" data-a="price" data-i="${i}" data-d="10" aria-label="Raise price" ${lock ? 'disabled' : ''}>+</button></div><small style="color:var(--muted)">worth ~${money(fair)}</small></div>
      <div class="ty-row"><span class="lab">Clean</span><div class="ty-cl ${o.clean < 50 ? 'dirty' : ''}"><i style="width:${o.clean}%"></i></div><span>${o.clean}%</span></div>
      <div class="ty-row"><span class="lab">Tonight</span><span>${o.leak ? 'closed (leak)' : p > .75 ? 'very likely booked' : p > .5 ? 'likely booked' : p > .25 ? 'maybe' : 'unlikely, try a lower price'}</span></div>
      ${o.ups.length ? `<div class="ty-ups">${o.ups.map(u => `<span>${U(u).name}</span>`).join('')}</div>` : ''}
      <div class="ty-acts">${o.leak ? `<button class="warn" data-a="fix" data-i="${i}" ${b.cash < 120 || lock ? 'disabled' : ''}>Fix leak $120</button>` : ''}<button data-a="clean" data-i="${i}" ${o.clean >= 100 || b.cash < h.clean || lock ? 'disabled' : ''}>Clean $${h.clean}</button><button data-a="upsheet" data-i="${i}" ${lock ? 'disabled' : ''}>Upgrades</button></div></div>`; }).join('');
    paintBar(); if (sheet && sheet !== 'sum' && sheet !== 'fin') reSheet();
    K.footText($('#tfC'), room);
  }
  function show(html, kind = null, arg = null) { sheet = html ? kind || 'x' : null; sheetArg = arg; $('#tyS').innerHTML = html ? `<div class="ty-sh"><div class="ty-card">${html}</div></div>` : ''; if (html && stage.getBoundingClientRect().top < 0) window.scrollTo({ top: Math.max(0, window.scrollY + stage.getBoundingClientRect().top - 60) }); }
  function reSheet() { if (sheet === 'up') upSheet(sheetArg); else if (sheet === 'shop') shop(); }
  function upSheet(i) { const b = v.mine, o = b.homes[i]; if (!o || v.ready[me]) return show(null);
    show(`<h3>Upgrades · ${H(o.id).name}</h3>${UPGRADES.filter(u => u.id !== 'pool' || ['villa', 'chalet', 'cottage'].includes(o.id)).map(u => `<div class="ty-li"><div>${u.name}<small>${u.txt}</small></div>${o.ups.includes(u.id) ? '<b>✓ owned</b>' : `<button class="pri" data-a="up" data-i="${i}" data-u="${u.id}" ${b.cash < u.cost ? 'disabled' : ''}>${money(u.cost)}</button>`}</div>`).join('')}<button data-a="close">Done</button>`, 'up', i); }
  function shop() { const b = v.mine; if (v.ready[me]) return show(null); show(`<h3>Buy a home</h3><p style="margin:0;font-size:14px;color:var(--muted);font-weight:700">More homes earn more each night, but each one needs cleaning and upkeep.</p>${HOMES.map(h => `<div class="ty-li">${icon(h.id)}<div>${h.name}<small>about ${money(h.fair)} a night · ${h.area}</small></div>${b.homes.some(o => o.id === h.id) ? '<b>✓ yours</b>' : `<button class="pri" data-a="buy" data-u="${h.id}" ${b.cash < h.cost ? 'disabled' : ''}>${money(h.cost)}</button>`}</div>`).join('')}<button data-a="close">Done</button>`, 'shop'); }
  function standings(all) { const order = v.bizs.map((x, i) => i).sort((a, c) => all[c].worth - all[a].worth);
    return order.map((i, k) => `<tr class="${i === me ? 'me' : ''}"><td>${k + 1}. ${esc(label(i))}</td><td>${money(all[i].worth)} <small style="color:${all[i].worth - all[i].was < 0 ? '#c4323a' : 'var(--muted)'}">${all[i].worth - all[i].was >= 0 ? '+' : '−'}${money(Math.abs(all[i].worth - all[i].was)).replace('$', '$')}</small></td></tr>`).join(''); }
  function myRows(m) { return m ? `${m.rows.map(r => `<tr><td>${H(r.id).name}</td><td>${r.bk ? `${money(r.price)} · guest gave ${r.stars}★` : r.leak ? 'closed for the leak' : 'empty'}</td></tr>`).join('')}<tr><td>Upkeep</td><td class="neg">−${money(m.cost)}</td></tr><tr><td><b>Today</b></td><td><b class="${m.inc - m.cost < 0 ? 'neg' : ''}">${money(m.inc - m.cost)}</b></td></tr>` : ''; }
  function sumSheet() { const s = v.sum;
    show(`<h3>Day ${s.day} summary</h3><table class="ty-sum" style="width:100%;border-collapse:collapse">${myRows(s.mine)}</table><h3 style="font-size:19px">Net worth</h3><table class="tf-fin" style="width:100%;border-collapse:collapse">${standings(s.all)}</table><button class="pri" data-a="close" id="tyNext">Start day ${v.day}</button>`, 'sum'); }
  function endPanel() {
    const res = room.result || {}, w = res.worth || v.bizs.map(x => x.worth), best = (res.winners || [])[0];
    let title, text;
    if (res.why === 'left') { title = 'Game over'; text = `${K.leaverName(room)} left the game.`; }
    else { const iw = (res.winners || []).includes(me), tie = (res.winners || []).length > 1; const second = w.slice().sort((a, c) => c - a)[1];
      title = tie ? 'It’s a tie!' : iw ? 'You win!' : `${label(best)} wins!`.replace(/^You wins!/, 'You win!');
      text = tie ? `Tied at ${money(w[best])} net worth after ${v.days} days.` : iw ? `Your rentals finished on top: ${money(w[me])} to ${money(second)}.` : `${money(w[best])} net worth after ${v.days} days. You finished with ${money(w[me])}.`; }
    K.endCard($('#tfE'), room, client, title, text); ctx.status(title + ' Just for fun, no points.');
    const s = v.sum; show(`<h3>Season over</h3>${s ? `<table class="ty-sum" style="width:100%;border-collapse:collapse"><tr><td colspan="2"><b>Day ${s.day}</b></td></tr>${myRows(s.mine)}</table>` : ''}<h3 style="font-size:19px">Final net worth</h3><table class="tf-fin" style="width:100%;border-collapse:collapse">${standings(s ? s.all : v.bizs.map(x => ({ worth: x.worth, was: x.worth })))}</table><button data-a="close" id="tyFinOk">See my homes</button>`, 'fin');
    $('#tfL').style.display = 'none'; window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function status() { if (room.status !== 'playing') return; const n = nmr();
    if (v.ready[me]) { const wait = v.bizs.map((x, i) => i).filter(i => v.human[i] && !v.ready[i]); ctx.status(wait.length ? `Waiting for ${wait.map(plain).join(' & ')} to open for the night…` : 'Opening for the night…'); }
    else ctx.status(`Day ${v.day}: set your prices and clean up, then tap Open for the night.`); }
  async function send(a, opt) { inflight++; const r = await client.act(a); inflight--; if (dead) return r; if (!r.ok && r.msg) ctx.status(r.msg); if (!inflight) { v = room.view; paint(); } return r; }
  function onClick(e) { const bt = e.target.closest('button[data-a]'); if (!bt || !v || !v.mine) return; const a = bt.dataset.a, i = +bt.dataset.i;
    if (a === 'close') { if (sheet === 'sum') try { localStorage.setItem(seenKey(), String(v.sum.n)); } catch (er) { } show(null); return; }
    if (room.status !== 'playing') return;
    if (a === 'upsheet') return upSheet(i); if (a === 'shop') return shop();
    if (a === 'price') { const o = v.mine.homes[i]; if (!o) return; o.price = Math.max(30, Math.min(900, Math.round((o.price + +bt.dataset.d) / 5) * 5)); render(); send({ type: 'price', i, d: +bt.dataset.d }); return; }
    if (a === 'nudge') { bt.disabled = true; send({ type: 'nudge', seat: +bt.dataset.s }); return; }
    bt.disabled = true;
    if (a === 'clean' || a === 'fix') send({ type: a, i }); else if (a === 'up') send({ type: 'up', i, u: bt.dataset.u }); else if (a === 'buy') send({ type: 'buy', u: bt.dataset.u });
    else if (a === 'ads' || a === 'ready' || a === 'unready') { if (a === 'ready') show(null); send({ type: a }); } }
  function paint() {
    if (!v) return; render(); status();
    if (room.status === 'over') { if (sheet !== 'fin' && lastKey !== 'over' + v.gid) { lastKey = 'over' + v.gid; endPanel(); } return; }
    $('#tfE').innerHTML = ''; $('#tfL').style.display = ''; if (lastKey.startsWith('over')) { lastKey = ''; if (sheet === 'fin') show(null); }
    let seen = 0; try { seen = +localStorage.getItem(seenKey()) || 0; } catch (er) { }
    if (v.sum && v.sum.n > seen && sheet !== 'sum') sumSheet();
  }
  function update(r) { room = r; if (!r.view) return; gotAt = Date.now();
    if (!built) build(); if (inflight) return; v = r.view; me = v.me; paint(); }
  return { update, destroy() { dead = true; clearInterval(tmr); window.removeEventListener('resize', place); }, room: () => room, view: () => v, get sheet() { return sheet; }, idle: () => !inflight };
}

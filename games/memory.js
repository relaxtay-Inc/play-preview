// Memory Match: find the pairs. Real Relaxtay house photos (houses, name ↔ photo, amenities, speed, vs Relaxtay) plus the original icon sets.
import { FACES as ART_FACES } from '/play-preview/art.js';
// Relaxtay brand tones for the icon sets: the same original shapes in teal, black and white.
const BRAND_MAP = {"#ff5a5f": "#017785", "#f2b84b": "#0d1517", "#2fa36b": "#014b54", "#f3e3c3": "#d9eef0", "#7b5cd6": "#3fb8c6", "#7fd0d8": "#3fb8c6", "#6b4b2a": "#0d1517", "#7a5230": "#1d2a2c", "#9a6a10": "#ffffff", "#a87a43": "#5a6668", "#b07a4a": "#5a6668", "#c26a3d": "#014b54", "#d98a4a": "#017785", "#e7c07a": "#b3dde2", "#fff7ea": "#eef7f8"};
const FACES = Object.fromEntries(Object.entries(ART_FACES).map(([k, a]) => [k, a.map(f => f.replace(/#[0-9a-f]{6}\b/gi, c => BRAND_MAP[c.toLowerCase()] || c))]));
let IDX = null; const index = () => IDX || (IDX = fetch('/play-preview/img/houses/index.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(e => { IDX = null; throw e; }));
const KIND = { pool: 'Pool', hottub: 'Hot tub', game: 'Game room', theater: 'Theater', court: 'Sport court', sauna: 'Sauna', gym: 'Gym' };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export function mount(stage, ctx) {
  if (ctx.variant && ctx.variant.friend) { let F = null, dead = false; import('./memory-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, {  }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-memory: Play on 2 phones (memory-friend.js)
  const v = ctx.variant, mode = v.mode || 'icons', photo = mode !== 'icons', n = v.n || 20, pairs = n / 2, vs = !!v.vs, CPU = 'Relaxtay';
  const forget = v.forget ?? 0.35, limit = v.time || 0;
  let deck = new Array(n).fill(null), open = [], found = 0, turns = 0, me = 0, cpu = 0, myTurn = true, busy = true, done = false, left = limit, tick = null, started = false;
  const mem = new Map(); const t0 = Date.now(); const timers = new Set();
  const later = (f, ms) => { const t = setTimeout(() => { timers.delete(t); f(); }, ms); timers.add(t); };
  const sleep = ms => new Promise(r => later(r, ms));
  const ar = photo ? 1.08 : 4 / 3;
  stage.innerHTML = `<style>
  .mm-hud{display:flex;gap:10px;margin:0 0 12px;flex-wrap:wrap}.mm-hud div{background:var(--t50);border-radius:14px;padding:8px 14px;min-width:96px}.mm-hud b{display:block;font-size:22px;color:var(--brand-dd)}.mm-hud small{font-weight:700;color:var(--muted)}
  .mm-hud div.turn{background:var(--brand)}.mm-hud div.turn b,.mm-hud div.turn small{color:#fff}.mm-hud div.low{background:#ffe9ea}.mm-hud div.low b{color:#c8323a}
  .mm{display:grid;gap:var(--mmg,10px);margin:0 auto;perspective:900px;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .mm button{aspect-ratio:1/${ar};border:0;padding:0;margin:0;background:transparent;position:relative;transform-style:preserve-3d;-webkit-transform-style:preserve-3d;transition:transform .3s;border-radius:12px;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;font:inherit;color:inherit}
  .mm button *{pointer-events:none}
  .mm button .f,.mm button .b{position:absolute;inset:0;border-radius:12px;backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:hidden;display:grid;place-items:center}
  .mm button .b{background:#0d1517 url(/play-preview/img/logo-light.png) center/80% auto no-repeat;box-shadow:inset 0 0 0 3px #017785,inset 0 0 0 5px #0d1517,inset 0 0 0 6px rgba(255,255,255,.35),0 2px 6px rgba(1,60,68,.25)}.mm button .b svg,.mm.ph button .b svg{display:none!important}
  .mm button .b::after{content:none}
  .mm.ph button .b::after{width:52%}.mm.ph button .b svg{position:absolute;width:30%;opacity:.9}
  .mm.wait button .b{background:linear-gradient(90deg,var(--brand-d) 25%,var(--brand) 50%,var(--brand-d) 75%);background-size:300% 100%;animation:mmsk 1.2s infinite linear}@keyframes mmsk{from{background-position:100% 0}to{background-position:0 0}}
  .mm button .f{transform:rotateY(180deg);-webkit-transform:rotateY(180deg);background:#fff;box-shadow:inset 0 0 0 2px var(--t200)}
  .mm button .f svg{width:86%;height:86%}
  .mm button .f.p{display:flex;flex-direction:column;place-items:stretch;box-shadow:0 1px 4px rgba(1,60,68,.18)}
  .mm button .f.p img{display:block;width:100%;flex:1;min-height:0;object-fit:cover}
  .mm button .f.p span{display:block;padding:.28em .35em .32em;font-size:var(--mmf,12px);line-height:1.15;font-weight:800;color:#0d1517;text-align:center;background:#fff;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
  .mm button .f.p span i{display:block;font-style:normal;font-weight:700;color:var(--brand)}
  .mm button .f.nm{background:var(--t50);box-shadow:inset 0 0 0 2px var(--t200);padding:8%;text-align:center}
  .mm button .f.nm b{font-family:Gilda,serif;font-weight:400;font-size:calc(var(--mmf,12px) * 1.45);line-height:1.1;color:var(--brand-dd)}
  .mm button .f.nm small{display:block;margin-top:.4em;font-size:var(--mmf,12px);font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--brand)}
  .mm button .f.p .q{color:var(--muted);font-weight:700}.mm button .f.p.hide .n,.mm button.got .f.p.hide .q{display:none}.mm button.got .f.p.hide .n{display:-webkit-box}
  .mm button.up{transform:rotateY(180deg);-webkit-transform:rotateY(180deg)}.mm button.got .f{box-shadow:inset 0 0 0 3px var(--brand),0 1px 4px rgba(1,60,68,.18)}
  .mm button.got .f.p{outline:3px solid var(--brand);outline-offset:-3px}
  .mm-note{color:var(--muted);font-weight:700;margin:10px 0 0;text-align:center}
  </style><div class="mm-hud">${vs ? `<div id="mmY" class="turn"><b id="mmMe">0</b><small>your pairs</small></div><div id="mmC"><b id="mmCpu">0</b><small>${CPU}</small></div>` : `<div><b id="mmF">0/${pairs}</b><small>pairs</small></div><div><b id="mmT">0</b><small>turns</small></div>`}${limit ? `<div id="mmTm"><b id="mmS">${limit}s</b><small>time left</small></div>` : ''}</div><div class="mm${photo ? ' ph wait' : ''}" id="mm"></div><p class="mm-note" id="mmN" hidden></p>`;
  const M = stage.querySelector('#mm'), $ = s => stage.querySelector(s);
  const back = photo ? '<span class="b"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 23 24 10l16 13" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 20v17h22V20" fill="none" stroke="#fff" stroke-width="3.4" stroke-linejoin="round"/><path d="M21 37v-9h6v9" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg></span>' : '<span class="b"></span>';
  for (let i = 0; i < n; i++) { const b = document.createElement('button'); b.type = 'button'; b.dataset.i = i; b.setAttribute('aria-label', 'Card ' + (i + 1)); b.innerHTML = back + '<span class="f"></span>'; M.appendChild(b); }
  const btn = i => M.children[i];
  // Fit: pick the column count that gives the biggest card that fits the width and the screen height.
  function fit() {
    const W = Math.max(240, stage.clientWidth || M.parentElement.clientWidth || 360);
    const top = M.getBoundingClientRect().top + (window.scrollY || 0);
    const tb = document.querySelector('.tabbar'), tbh = tb && getComputedStyle(tb).display !== 'none' ? tb.offsetHeight : 0;
    const H = Math.max(n > 20 ? 300 : 260, (window.innerHeight || 800) - Math.max(0, top) - tbh - 14);
    const gap = W < 500 ? 6 : 10; let best = null;
    for (let c = 3; c <= Math.min(10, n); c++) {
      const r = Math.ceil(n / c); let w = Math.min((W - gap * (c - 1)) / c, (H - gap * (r - 1)) / r / ar, photo ? 190 : 130);
      const sc = w * (n % c ? 0.93 : 1); if (!best || sc > best.sc) best = { c, w, sc };
    }
    M.style.setProperty('--mmg', gap + 'px'); M.style.gridTemplateColumns = `repeat(${best.c},${Math.floor(best.w)}px)`; M.style.justifyContent = 'center';
    M.style.setProperty('--mmf', Math.max(9, Math.min(13, best.w * 0.085)).toFixed(1) + 'px');
  }
  fit(); const onR = () => fit(); window.addEventListener('resize', onR);
  function hud() {
    if (vs) { $('#mmMe').textContent = me; $('#mmCpu').textContent = cpu; $('#mmY').classList.toggle('turn', myTurn); $('#mmC').classList.toggle('turn', !myTurn); }
    else { $('#mmF').textContent = found + '/' + pairs; $('#mmT').textContent = turns; }
    if (limit) { $('#mmS').textContent = left + 's'; $('#mmTm').classList.toggle('low', left <= 10); }
  }
  // Build the deck of {k, html}
  const icon = () => { const faces = FACES[v.theme] || FACES.resort; const ks = shuffle([...faces.keys()]).slice(0, pairs); const d = []; ks.forEach(k => { const f = `<span class="f">${faces[k]}</span>`; d.push({ k, f }, { k, f }); }); return d; };
  const pf = (src, name, sub, hide) => `<span class="f p${hide ? ' hide' : ''}"><img src="${esc(src)}" alt="" draggable="false" decoding="async">${hide ? '<span class="q">Which house?</span>' : ''}<span class="n">${sub ? `${esc(name)}<i>${esc(sub)}</i>` : esc(name)}</span></span>`;
  function photoDeck(list) {
    const d = [], srcs = [];
    if (mode === 'amenities') {
      const all = []; list.forEach(h => (h.amenities || []).forEach(a => all.push({ h, a })));
      const by = {}; shuffle(all).forEach(x => (by[x.a.kind] = by[x.a.kind] || []).push(x));
      const kinds = shuffle(Object.keys(by)), pick = []; while (pick.length < pairs && kinds.some(k => by[k].length)) for (const k of kinds) { if (pick.length < pairs && by[k].length) pick.push(by[k].shift()); }
      pick.forEach(({ h, a }) => { const f = pf(a.photo, h.name, KIND[a.kind] || a.kind); srcs.push(a.photo); d.push({ k: h.slug + '-' + a.kind, f }, { k: h.slug + '-' + a.kind, f }); });
    } else {
      shuffle(list.slice()).slice(0, pairs).forEach(h => { srcs.push(h.photo);
        if (mode === 'names') d.push({ k: h.slug, f: `<span class="f nm"><span><b>${esc(h.name)}</b><small>Relaxtay</small></span></span>`, name: 1 }, { k: h.slug, f: pf(h.photo, h.name, '', true) });
        else { const f = pf(h.photo, h.name); d.push({ k: h.slug, f }, { k: h.slug, f }); } });
    }
    return d.length === n ? { d, srcs } : null;
  }
  const preload = srcs => Promise.race([Promise.all(srcs.map(s => new Promise(r => { const im = new Image(); im.onload = im.onerror = () => (im.decode ? im.decode().catch(() => { }) : Promise.resolve()).then(r); im.src = s; }))), new Promise(r => later(r, 4000))]);
  function deal(d) {
    shuffle(d); deck = d; d.forEach((c, i) => { const b = btn(i); b.dataset.k = c.k; b.querySelector('.f').outerHTML = c.f; });
    M.classList.remove('wait'); busy = false; hud();
    ctx.status(vs ? `Take turns with ${CPU}. Most pairs wins. You go first.` : limit ? `Match all ${pairs} pairs before the ${limit} s run out. The clock starts at your first tap.` : mode === 'names' ? `Match each house name to its photo. ${pairs} pairs.` : mode === 'amenities' ? `Find the matching amenity photos. ${pairs} pairs.` : `Find all ${pairs} pairs in as few turns as you can.`);
  }
  if (!photo) deal(icon());
  else {
    ctx.status('Dealing the houses…');
    index().then(list => { if (done) return; const r = photoDeck(list); if (!r) throw new Error('not enough photos'); return preload(r.srcs).then(() => { if (!done) deal(r.d); }); })
      .catch(() => { if (done) return; M.classList.remove('ph'); const nt = $('#mmN'); nt.hidden = false; nt.textContent = 'House photos didn’t load, so this round uses icons.'; deal(icon()); });
  }
  function startClock() { if (!limit || started) return; started = true; tick = setInterval(() => { if (done) return; left--; hud(); if (left <= 0) { clearInterval(tick); done = true; ctx.status('Time’s up.'); ctx.lose({ title: 'Time’s up', text: `You found ${found} of ${pairs} pairs.` }); } }, 1000); }
  async function reveal(i, who) {
    const b = btn(i); b.classList.add('up'); open.push(i);
    if (vs && Math.random() >= forget) mem.set(i, deck[i].k);   // Relaxtay may not take note of a card
    if (open.length < 2) return; busy = true; turns++; const [a, c] = open;
    if (deck[a].k === deck[c].k) {
      await sleep(330); if (done) return; btn(a).classList.add('got'); btn(c).classList.add('got'); mem.delete(a); mem.delete(c); found++; if (vs) { if (who === 'me') me++; else cpu++; }
      open = []; busy = false; hud(); return finish();
    }
    await sleep(photo ? 950 : 850); if (done) return; btn(a).classList.remove('up'); btn(c).classList.remove('up'); open = []; busy = false;
    if (vs) { myTurn = who !== 'me'; hud(); if (!myTurn) later(cpuTurn, 450); else ctx.status('Your turn.'); } else hud();
  }
  function finish() {
    if (found < pairs) { if (vs && !myTurn) later(cpuTurn, 500); return; }
    done = true; clearInterval(tick); const s = Math.round((Date.now() - t0) / 1000);
    if (!vs) return ctx.win({ score: limit ? left : turns, text: limit ? `All ${pairs} pairs with ${left} s to spare (${turns} turns).` : `All ${pairs} pairs in ${turns} turns (${s}s).` });
    if (me > cpu) ctx.win({ score: me, text: `You found ${me} pairs, ${CPU} found ${cpu}.` });
    else ctx.lose({ title: me === cpu ? 'A tie!' : `${CPU} won`, text: `You found ${me} pairs, ${CPU} found ${cpu}.` });
  }
  async function cpuTurn() {
    if (done || myTurn) return; ctx.status(`${CPU}’s turn…`);
    const hidden = deck.map((c, i) => i).filter(i => !btn(i).classList.contains('up') && !btn(i).classList.contains('got'));
    const known = [...mem.entries()].filter(([i]) => hidden.includes(i));
    let a = null, c = null; for (const [i, k] of known) { const j = known.find(([x, kk]) => x !== i && kk === k); if (j) { a = i; c = j[0]; break; } }
    if (a == null) { const fresh = hidden.filter(i => !mem.has(i)); a = fresh.length ? fresh[Math.floor(Math.random() * fresh.length)] : hidden[Math.floor(Math.random() * hidden.length)]; }
    await sleep(550); if (done) return; await reveal(a, 'cpu').catch(() => { });
    if (c == null) { const m = [...mem.entries()].find(([x, k]) => x !== a && k === deck[a].k && hidden.includes(x)); const rest = hidden.filter(i => i !== a && !mem.has(i)); const pool = rest.length ? rest : hidden.filter(i => i !== a); c = m ? m[0] : pool[Math.floor(Math.random() * pool.length)]; }
    await sleep(650); if (done) return; await reveal(c, 'cpu');
  }
  M.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || busy || done || (vs && !myTurn)) return; const i = +b.dataset.i;
    if (b.classList.contains('up') || b.classList.contains('got') || open.length >= 2) return; startClock(); reveal(i, 'me');
  });
  stage._memory = { get deck() { return deck.map(c => c && c.k); }, get ready() { return !busy || found > 0 || open.length > 0; }, get state() { return { found, pairs, turns, me, cpu, myTurn, busy, done, left, open: open.slice() }; }, mode };
  hud();
  return { destroy() { done = true; clearInterval(tick); timers.forEach(clearTimeout); timers.clear(); window.removeEventListener('resize', onR); } };
}

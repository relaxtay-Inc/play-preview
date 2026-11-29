// Relaxtay Play app shell: library, game screens, points, rewards, account, admin and house table mode.
import { GAMES, CATEGORIES, gameById, variantOf, pointsFor } from '/play-preview/catalog.mjs';
import { artFor } from '/play-preview/art.js';
import { tierPoints } from '/play-preview/points.mjs';   // points by difficulty (admin settings, Nov 8 2026)
import { BANDS, getBand, setBand, bandOf, bandLabel, fitsBand, startVariant, diffOf, CHECK, SUN, PLAYIC, INFO } from '/play-preview/age.mjs';   // age-20261128: age bands set starting levels, stored on the device
const V = new URL(import.meta.url).searchParams.get('v') || '1';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => Math.round(+n || 0).toLocaleString('en-US');
const money = n => '$' + (+n || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const APP = $('#app');
let ME = null, CUR = null, KIOSK = null;
const IC = {
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v7h14v-7M12 8v12M12 8C10 4 6 4 6 6.5S9 8 12 8zm0 0c2-4 6-4 6-1.5S15 8 12 8z"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7.1L12 17.3 5.8 21l1.6-7.1L2 9.2l7.1-.6z"/></svg>',
  all: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/></svg>',   /* cats-20261108 */
  twodev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="8" height="14" rx="1.8"/><rect x="13.5" y="5" width="8" height="14" rx="1.8"/><path d="M5.6 16.2h1.8M16.6 16.2h1.8"/><path d="M10.8 9.5h2.4" stroke-dasharray="1 1.6"/></svg>',   /* twodev-20261108 */
  two: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="3.2"/><circle cx="16.5" cy="9" r="2.7"/><path d="M2.5 20c.6-3.6 2.8-5.6 5.5-5.6s4.9 2 5.5 5.6"/><path d="M14.2 14.6c.7-.3 1.4-.4 2.3-.4 2.4 0 4.3 1.8 5 5"/></svg>',   /* two-20261108 */
  racing: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4"/><path d="M5 4h14v9H5"/><path d="M5 4h3.5v3H5zM12 4h3.5v3H12zM8.5 7H12v3H8.5zM15.5 7H19v3h-3.5zM5 10h3.5v3H5zM12 10h3.5v3H12z" fill="currentColor" stroke="none"/></svg>',   /* cats-20261108 */
  ball: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.8 5.6c2.6 2.6 2.6 10.2 0 12.8M18.2 5.6c-2.6 2.6-2.6 10.2 0 12.8"/></svg>',   /* cats-20261108 */
  shooting: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4"/></svg>',   /* shoot-20261108 */
  party: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l4.5-12 7.5 7.5z"/><path d="M14 4.5c.5 1.5 0 2.5-1 3.5M19.5 10c-1.5-.5-2.5 0-3.5 1M17 3v1.5M21 7h-1.5M18.5 5.5l1-1"/></svg>',   /* ngc-20261108 */
  music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',   /* music2-20261108 */
  little: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="14" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/><path d="M8.5 13.5 12 3.5l3.5 10z"/><circle cx="12" cy="9.6" r=".9" fill="currentColor" stroke="none"/></svg>',   /* little-20261108 */
  strategy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8M9 21v-3.5h6V21M10 17.5l-1-6h6l-1 6M8.5 11.5h7M9.5 8.5h5l.5 3h-6z"/><path d="M10 3.5v2.5M14 3.5v2.5M10 4.8h4M9.5 6h5v2.5h-5z"/></svg>',   /* strategy-20261108 */
  board: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 12h18M12 3v18"/><rect x="3" y="3" width="9" height="9" fill="currentColor" opacity=".25"/><rect x="12" y="12" width="9" height="9" fill="currentColor" opacity=".25"/></svg>',
  cards: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="6" width="11" height="15" rx="2" transform="rotate(-10 8 13)"/><rect x="10" y="3" width="11" height="15" rx="2"/></svg>',
  puzzle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 8h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4h-4a2 2 0 1 0-4 0H4v-4a2 2 0 1 0 0-4z"/></svg>',
  word: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="8" height="8" rx="1.5"/><rect x="13" y="11" width="8" height="8" rx="1.5"/><path d="M6 11l1-4 1 4M15 17v-4h2a1 1 0 0 1 0 2h-2"/></svg>',
  classics: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M8 21h8M9 21l1-6h4l1 6M10 15c-2-1-3-3-2-5l4-7 4 7c1 2 0 4-2 5"/></svg>',
  kids: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5c1.8 2 5.2 2 7 0"/><circle cx="9" cy="10" r=".8" fill="currentColor"/><circle cx="15" cy="10" r=".8" fill="currentColor"/></svg>',
  trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 21h8M9 18h6"/></svg>',
};

// ---------- api ----------
async function api(path, body, method) {
  try {
    const r = await fetch(path, { method: method || (body ? 'POST' : 'GET'), headers: body ? { 'Content-Type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined, credentials: 'same-origin' });
    const j = await r.json().catch(() => ({})); if (!r.ok && !j.msg) j.msg = 'Something went wrong (' + r.status + ').'; j._status = r.status; return j;
  } catch (e) { return { ok: false, msg: 'No connection. Check the internet and try again.' }; }
}
async function refreshMe() { ME = await api('/play-preview/api/me'); if (!ME || ME.balance == null) ME = { balance: 0, today: { pts: 0 }, settings: { off: {}, perGame: {}, ptsPerDollar: 100 }, recent: [] }; badge(); return ME; }
function badge() { $$('[data-pts]').forEach(e => e.textContent = fmt(ME.balance)); }
function toast(t, ms = 2600) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), ms); }
function modal(html, onMount) {
  const s = document.createElement('div'); s.className = 'scrim'; s.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
  document.body.appendChild(s); const close = () => s.remove(); s.addEventListener('click', e => { if (e.target === s && !s.dataset.sticky) close(); });
  if (onMount) onMount(s.firstElementChild, close, s); return close;
}
const RWON = () => !(ME && ME.settings && ME.settings.rewardsTab === false);   /* rewards2-20261108: Rewards tab on unless DB.settings.rewardsTab is false */
const BKON = () => !!(ME && ME.settings && ME.settings.bookStays === true);   /* rewards2-20261108: the Book a stay section only when DB.settings.bookStays */   /* norewards-20261108: guest Rewards tab + Book a stay hidden unless DB.settings.rewardsTab */
const games = () => GAMES.filter(g => !(ME && ME.settings.off && ME.settings.off[g.id]));
const countAll = () => games().reduce((a, g) => a + g.variants.length, 0);
const ptsOf = (g, v) => tierPoints(g, v || g.variants[0], ME && ME.settings.tiers);
const ptsRange = g => { const ps = g.variants.filter(v => !v.noPoints).map(v => ptsOf(g, v)); return ps.length ? (Math.min(...ps) === Math.max(...ps) ? fmt(ps[0]) : fmt(Math.min(...ps)) + '–' + fmt(Math.max(...ps))) : '0'; };

// ---------- frame ----------
function frame(active, inner) {
  const n = (h, id, label, ic) => `<a href="${h}" class="${active === id ? 'on' : ''}">${ic || ''}<span>${label}</span></a>`;
  APP.innerHTML = `<header class="top"><div class="wrap"><a class="brand" href="#/"><img src="/play-preview/img/logo.png" alt="Relaxtay" width="103" height="26"><b>Play</b></a>
  <nav class="nav" aria-label="Main">${n('#/', 'lib', 'Games')}${RWON() ? n('#/rewards', 'rew', 'Rewards') : ''}${n('#/account', 'acc', ME.signedIn ? 'Account' : 'Sign in')}</nav><span class="sp"></span>
  <a class="pill" href="${RWON() ? '#/rewards' : '#/account'}" aria-label="Your points"><span class="coin">★</span><span data-pts>${fmt(ME.balance)}</span><small>pts</small></a></div></header>
  <main class="page wrap" id="main">${inner}</main>
  <nav class="tabbar" aria-label="Main">${n('#/', 'lib', 'Games', IC.home)}${RWON() ? n('#/rewards', 'rew', 'Rewards', IC.gift) : ''}${n('#/account', 'acc', ME.signedIn ? 'Account' : 'Sign in', IC.user)}</nav>`;
  window.scrollTo(0, 0);
}
const CATCOLOR = { two: '#ff8c69', twodev: '#ff8c69', party: '#e0439f', racing: '#e9a52e', ball: '#2fa36b', shooting: '#e0434a', board: '#a8701a', strategy: '#3f8cff', cards: '#e0434a', puzzle: '#e9a52e', word: '#3f8cff', kids: '#7b5cd6', little: '#7b5cd6', music: '#7b5cd6', classics: '#a8701a' };   // newlook-20261128
const tile = (g, extra) => {   /* newlook-20261128: difficulty ribbon + level count on every tile; the ribbon is the level this player's age starts on (age-20261128) */
  const sv = startVariant(g, getBand()), [dl, dc] = diffOf(sv.mult), nv = g.variants.filter(x => !x.friend).length, isl = g.variants.some(x => /^l\d+$/.test(x.id));
  return `<a class="tile" data-pre="${g.id}" href="#/g/${g.id}"><span class="art">${artFor(g.id)}</span><span class="meta"><b>${esc(g.name)}</b><span class="like">${g.like ? 'Plays like ' + esc(g.like) : esc(g.tag)}</span><span class="lvrow"><span class="lv"><span class="d ${dc}"></span>${extra || (g.variants.every(v => v.noPoints) ? 'Just for fun' : dl)}</span><span class="nv">${nv} ${nv === 1 ? (isl ? 'level' : 'way') : (isl ? 'levels' : 'ways')}</span></span></span></a>`; };
const tileAt = (g, lbl) => tile(g, lbl).replace(`href="#/g/${g.id}"`, `href="#/g/${g.id}/${startVariant(g, getBand()).id}"`);   // age-20261128: opens at the age-start variant

// ---------- library ----------
function library(cat, q) {
  const all = games(), total = countAll();
  const vn = (g, c) => c === 'two' ? g.variants.filter(v => v.pp).length : c === 'twodev' ? g.variants.filter(v => v.friend).length : g.variants.length;   /* twodev-20261108 */   /* two-20261108: the 2 players chip counts and opens the 2-player variants */
  const cats = CATEGORIES.map(c => ({ ...c, n: all.filter(g => g.cats.includes(c.id)).reduce((a, g) => a + vn(g, c.id), 0) })).filter(c => c.n > 0);
  const gw = gameById(ME.settings.gameOfWeek) && !ME.settings.off[ME.settings.gameOfWeek] ? gameById(ME.settings.gameOfWeek) : all[0];
  const band = getBand();   /* newlook-20261128: warm hero, dotted category chips, age chip */
  frame('lib', `<button class="agechip" id="agechip" type="button">${band ? CHECK + esc(bandLabel(band)) + ' picked' : 'Who\u2019s playing? Pick an age \u203a'}</button>
  <div class="nhero"><div class="sun"></div><div class="k">${band && band !== 'teen' ? 'Starts at your level' : total + ' ways to play'}</div><h1>${all.length} games.<br>One beach.</h1><p>Puzzles, words, cards, racing and a whole shelf for little kids.</p><a class="go" href="#/g/${gw.id}/${startVariant(gw, band).id}">${PLAYIC} Play something new</a><div class="art">${artFor(gw.id)}</div></div>
  <label class="search">${IC.search}<input id="q" type="search" placeholder="Search ${total} games" aria-label="Search ${total} games" value="${esc(q || '')}" autocomplete="off"></label>
  <div class="cats" role="list"><button class="cat ${cat ? '' : 'on'}" data-cat="" role="listitem"><span class="dot" style="background:#2fa36b"></span><span>All</span><small>${total}</small></button>${cats.map(c => `<button class="cat ${cat === c.id ? 'on' : ''}" data-cat="${c.id}" role="listitem"><span class="dot" style="background:${CATCOLOR[c.id] || '#017785'}"></span><span>${c.name}</span><small>${c.n}</small></button>`).join('')}</div>
  <div id="libbody"></div>`);
  $('#agechip').addEventListener('click', () => openAgePicker(() => library()));
  const body = $('#libbody');
  const draw = () => {
    const qq = $('#q').value.trim().toLowerCase(), cc = $('.cat.on') && $('.cat.on').dataset.cat;
    if (qq || cc) {
      const hits = all.filter(g => (!cc || g.cats.includes(cc)) && (!qq || (g.name + ' ' + (g.like || '') + ' ' + g.tag + ' ' + g.variants.map(v => v.name).join(' ')).toLowerCase().includes(qq)));
      const n = hits.reduce((a, g) => a + vn(g, cc), 0);
      body.innerHTML = `<div class="row-h"><h2 style="display:flex;align-items:center;gap:10px">${cc ? `<a class="back cback" href="#/" aria-label="Back to all games">${IC.back}</a>` + esc(CATEGORIES.find(c => c.id === cc).name) : 'Results'}</h2><span>${hits.length} game${hits.length === 1 ? '' : 's'} · ${n} levels &amp; variations</span></div>` + (hits.length ? `<div class="grid">${hits.map(g => { const f = cc === 'twodev' && g.variants.find(v => v.friend); if (f) return tile(g, 'Host or join · just for fun').replace(`href="#/g/${g.id}"`, `href="#/g/${g.id}/${f.id}"`);   /* twodev-20261108: opens the host/join variant */ const p = cc === 'two' && g.variants.find(v => v.pp); return p ? tile(g, ((m => m > 2 ? 'Up to ' + m + ' players' : '2 players')(Math.max(...g.variants.filter(v => v.pp).map(v => v.humans || 2)))) + ' · just for fun').replace(`href="#/g/${g.id}"`, `href="#/g/${g.id}/${p.id}"`) : tile(g); }).join('')}</div>` : `<p class="empty">No games match “${esc(qq)}”.</p>`);
      return;
    }
    const pop = ['crush', 'colorclash', 'chess', 'solitaire', 'sudoku', 'tiles', 'checkers', 'memory'].map(gameById).filter(g => all.includes(g));
    const kidBand = band === 'little' || band === 'kids';   /* age-20261128 */
    const picks = (kidBand ? all.filter(g => fitsBand(g, band)) : pop).slice(0, 6);
    const pname = (ME && ME.signedIn && ME.name || '').split(' ')[0];
    body.innerHTML = `<div class="row-h"><h2>${kidBand ? 'Ready for ' + (pname ? esc(pname) : 'you') : 'Picked for you'} <small class="sub">starts at your level</small></h2><span>${band ? esc(bandLabel(band)) : 'all ages'}</span></div><div class="grid">${picks.map(g => tileAt(g, kidBand ? 'starts easy' : null)).join('')}</div>`
      + (kidBand ? `<div class="expl"><div class="exrow">${CHECK} Every game opens at Level 1 or Easy</div><div class="exrow">${CHECK} Winning a level unlocks the next one</div><div class="exrow">${CHECK} Grown-ups can change the age in Settings</div></div>` : '');
    body.innerHTML += `<div class="row-h"><h2>Popular</h2><span>${total} games &amp; levels</span></div><div class="strip">${pop.slice(0, 6).map(g => tile(g)).join('')}</div>
      <div class="row-h"><h2>All games</h2><span>${all.length} games</span></div><div class="grid">${all.map(g => tile(g, g.variants.length > 1 ? g.variants.length + ' ' + (g.id === 'crush' ? 'levels' : 'ways to play') + ' · ' + ptsRange(g) + ' pts' : null)).join('')}</div>
      <p class="foot">Relaxtay Play v${esc(ME.version || '')} · Original Relaxtay games. “Plays like” names belong to their owners; these games are not made by or connected to them.</p>`;
  };
  $('#q').addEventListener('input', () => { draw(); preloadTiles(); });
  $$('.cat').forEach(b => b.addEventListener('click', () => { const off = b.classList.contains('on') && b.dataset.cat; $$('.cat').forEach(x => x.classList.remove('on')); (off ? $('.cat[data-cat=""]') : b).classList.add('on'); navCat($('.cat.on') ? $('.cat.on').dataset.cat : ''); draw(); preloadTiles(); }));   /* cats-20261108: "All" chip; tapping the chosen category again goes back to All */
  draw(); preloadTiles(); window.__rpReady = performance.now();
}

// ---------- game screen ----------
const MODS = {};
const loadGame = id => MODS[id] || (MODS[id] = import('/play-preview/games/' + id + '.js?v=' + V).catch(e => { delete MODS[id]; throw e; }));
/* howauto-20261108: the How to play sheet (howto.mjs) is loaded up front so a tap on a game can open it, and start its voiced video, right away */
let HT = null; const loadHT = () => import('/play-preview/howto.mjs?v=' + V).then(m => (HT = m)); loadHT().catch(() => { });
let LASTG = null;   // the game screen we are on, so a level change, Next level or Play again doesn't show the video again
const howLS = k => { try { return localStorage.getItem(k) === '1'; } catch (e) { return false; } };
const howFirst = id => !!(ME && ME.settings && ME.settings.howFirst !== false) && !howLS('rp:howskip:' + id) && !(navigator.webdriver && howLS('rp:howto:' + id));   // the last one: automated test/recording browsers that pre-mark a game as seen still skip it
document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href^="#/g/"]'); if (!a || !HT || !HT.prime) return; const id = a.getAttribute('href').split('/')[2] || ''; if (!id || id === LASTG || !howFirst(id) || (ME && ME.settings.off && ME.settings.off[id])) return; try { HT.prime(id, V); } catch (x) { } }, true);   // iPad: start the video inside the tap, so it is allowed to play with sound
function pauseGame() {   // the "?" button: the game's own pause (pause() on the mount, or its Paused card when the screen is hidden)
  const M = MOUNTED; if (!M) return null;
  if (typeof M.pause === 'function') { try { M.pause(); } catch (e) { } return M; }
  try { Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' }); document.dispatchEvent(new Event('visibilitychange')); } catch (e) { }
  finally { try { delete document.hidden; delete document.visibilityState; } catch (e) { } }
  return M;
}
function resumeGame(M) { if (!M || M !== MOUNTED) return; if (typeof M.resume === 'function') { try { M.resume(); } catch (e) { } return; } try { document.dispatchEvent(new Event('visibilitychange')); } catch (e) { } }
let IO = null;
function preloadTiles() {   // fetch a game's code as soon as its tile is on screen, and on touch
  if (!('IntersectionObserver' in window)) return;
  if (!IO) IO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const id = e.target.dataset.pre; IO.unobserve(e.target); const idle = window.requestIdleCallback || (f => setTimeout(f, 50)); idle(() => loadGame(id).catch(() => { })); } }), { rootMargin: '200px' });
  $$('[data-pre]').forEach(el => IO.observe(el));
}
document.addEventListener('pointerdown', e => { const a = e.target.closest && e.target.closest('[data-pre]'); if (a) loadGame(a.dataset.pre).catch(() => { }); }, true);
let MOUNTED = null;
async function gameScreen(gid, vid) {
  const g = gameById(gid); if (!g || ME.settings.off[g.id]) { location.hash = KIOSK ? '#/' : '#/'; return; }
  const band = getBand(), sv = startVariant(g, band);   /* age-20261128: the age band picks the starting level */
  const saved = localStorage.getItem('rp:v:' + g.id); let v = variantOf(g, vid) || variantOf(g, saved) || sv || g.variants[0];
  if (g.id === 'crush' && !vid) { const top = +localStorage.getItem('rp:crush:top') || 1; v = variantOf(g, 'l' + Math.min(40, top)) || v; }
  const lvls = g.variants.filter(x => !x.friend);   /* newlook-20261128 */
  const rail = lvls.map(x => `<a class="lpill ${x.id === v.id ? 'rec' : ''}" href="#/g/${g.id}/${x.id}">${esc(x.name)}<small>${x.id === v.id ? 'up next' : (x.noPoints ? 'just for fun' : fmt(ptsOf(g, x)) + ' pts')}</small>${x.id === sv.id && x.id !== v.id ? '<i>start here</i>' : ''}</a>`).join('');
  const more = KIOSK ? [] : games().filter(x => x.id !== g.id && x.cats.some(c => g.cats.includes(c))).slice(0, 6);
  const inner = `<div class="gtop"><a class="back" href="${KIOSK ? '#/' : navBackHref(g)}" aria-label="${KIOSK ? 'Back to the house screen' : 'Back'}">${KIOSK ? IC.home : IC.back}</a><div style="flex:1;min-width:0"></div><button class="hbtn" id="howto" type="button" aria-haspopup="dialog" aria-label="How to play"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6"/><circle cx="12" cy="17.2" r=".6" fill="currentColor"/></svg><span>How to play</span></button></div>
    <div class="ghero"><span class="gart">${artFor(g.id)}</span><div><h1>${esc(g.name)}</h1><p>${esc(g.tag)} · ${lvls.length} ${lvls.length === 1 ? 'level' : 'levels & ways'} · by Relaxtay</p></div></div>
    <div class="gstats"><div class="gs"><b>${v.noPoints ? '\u2014' : fmt(ptsOf(g, v))}</b><small>points per win</small></div><div class="gs"><b>${lvls.length}</b><small>levels &amp; ways</small></div><div class="gs"><b>${esc(sv.name)}</b><small>starts at your level</small></div></div>
    <button class="bigplay" id="play" type="button">${PLAYIC} Play ${esc(v.name)}</button><button id="restart" hidden>New game</button>
    ${lvls.length > 1 ? `<div class="secl">Levels</div><div class="lrail">${rail}</div>` : ''}
    <div class="status" id="status"></div><div class="stage" id="stage"></div>
    <div class="gcard"><h3>How to play</h3><p>${esc(g.blurb || g.short || '')}</p><a id="howto2">Show me with pictures \u203a</a></div>
    ${more.length ? `<div class="secl">More like this</div><div class="strip">${more.map(x => tile(x)).join('')}</div>` : ''}`;
  if (KIOSK) { document.body.classList.remove('kiosk'); APP.innerHTML = `<div class="kgame">${inner}</div>`; } else frame('lib', inner);
  $$('.lpill', APP).forEach(a => a.addEventListener('click', () => localStorage.setItem('rp:v:' + g.id, a.getAttribute('href').split('/')[3])));
  const curpill = $('.lpill.rec'); if (curpill && curpill.scrollIntoView) curpill.scrollIntoView({ inline: 'center', block: 'nearest' });
  $('#howto2').addEventListener('click', () => $('#howto').click());
  $('#restart').addEventListener('click', () => start());
  /* howauto-20261108: the How to play sheet and its voiced video open FIRST; the game, and its points clock (/play-preview/api/play-preview/start), begin only when the player taps Start game or closes the sheet. The ? button opens it again and pauses the game. */
  const stageEl = $('#stage'), fresh = LASTG !== g.id; LASTG = g.id;
  const howOpts = extra => Object.assign({ variant: v, ptsOf: x => ptsOf(g, x), settings: ME.settings, signedIn: ME.signedIn, kiosk: !!KIOSK, art: artFor(g.id), v: V }, extra);
  const here = () => location.hash.startsWith('#/g/' + g.id) && document.body.contains(stageEl);
  const openHow = m => { if (!here()) return; const M = pauseGame(); m.openHowto(g, howOpts({ inGame: true, onClose: () => resumeGame(M) })); };
  $('#howto').addEventListener('click', () => { if (HT) openHow(HT); else loadHT().then(openHow).catch(() => { }); });
  { const hb = $('#howto'), gt = $('.gtop'), hdr = KIOSK ? null : $('.top'); if (hb && gt && 'IntersectionObserver' in window) { const io = new IntersectionObserver(([en]) => { if (!hb.isConnected) { io.disconnect(); return; } const out = !en.isIntersecting; hb.classList.toggle('float', out); hb.style.top = out ? Math.round((hdr ? hdr.getBoundingClientRect().bottom : 0) + 10) + 'px' : ''; }, { rootMargin: `-${hdr ? hdr.offsetHeight : 0}px 0px 0px 0px`, threshold: 0.6 }); io.observe(gt); } }   // scrolled down: the ? floats under the top bar so it is always there
  let token = null, ended = false;
  const ctx = {
    game: g, variant: v, kiosk: !!KIOSK,
    status: t => { $('#status').textContent = t || ''; },
    win: async (info = {}) => { if (ended) return; ended = true; const r = await api('/play-preview/api/play-preview/win', { token, game: g.id, variant: v.id, score: info.score }); winSheet(g, v, r, info); },
    lose: (t) => { if (ended) return; ended = true; loseSheet(g, v, t); },
  };
  async function start() {
    if (MOUNTED && MOUNTED.destroy) try { MOUNTED.destroy(); } catch (e) { }
    ended = false; $('#stage').innerHTML = '<div class="skel"></div>'; ctx.status('');
    const [r, m] = await Promise.all([api('/play-preview/api/play-preview/start', { game: g.id, variant: v.id }), loadGame(g.id).catch(e => { console.error(e); return null; })]); token = r.token || null;
    if (r.error === 'signin') { await refreshMe(); return signGate(location.hash); }   /* signin-20261108 */
    if (r.error === 'off') { $('#stage').innerHTML = '<p class="empty">This game is turned off right now.</p>'; return; }
    if (!m) { $('#stage').innerHTML = '<p class="empty">This game didn’t load. Check the connection and tap New game.</p>'; return; }
    $('#stage').innerHTML = ''; if (v.race) { const RC = await import('/play-preview/race.js?v=' + V).catch(e => { console.error(e); return null; }); if (!RC) { $('#stage').innerHTML = '<p class="empty">This game didn’t load. Check the connection and tap New game.</p>'; return; } MOUNTED = RC.mountRace($('#stage'), ctx, m, V) || null; } else MOUNTED = m.mount($('#stage'), ctx) || null;   /* twodev2-race: Race a friend on 2-4 phones (race.js) */ window.__rpReady = performance.now();
  }
  ctx.restart = start;
  let begun = false; const begin = () => { if (begun || !here()) return; begun = true; start(); setTimeout(() => { const st = $('#stage'); if (st) st.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 80); };
  const playTap = () => { if (begun) { start(); return; } if (fresh && howFirst(g.id)) { (HT ? Promise.resolve(HT) : loadHT()).then(m => { if (!here()) return; m.openHowto(g, howOpts({ first: true, onClose: begin })); }).catch(begin); } else begin(); };   // newlook-20261128: the game mounts on the big Play tap; the how-to sheet still opens first for new games
  $('#play').addEventListener('click', playTap);
  loadGame(g.id).catch(() => { });   // warm the game code while the player reads the page
  if (KIOSK) playTap();   // house screens start right away
}
function nextOf(g, v) { const i = g.variants.indexOf(v); return g.id === 'crush' && i < g.variants.length - 1 ? g.variants[i + 1] : null; }
function winSheet(g, v, r, info) {
  const nx = nextOf(g, v); if (g.id === 'crush' && nx) localStorage.setItem('rp:crush:top', Math.max(+localStorage.getItem('rp:crush:top') || 1, g.variants.indexOf(nx) + 1));
  const pts = r && r.pts || 0; window.__lastClaim = r && r.claimUrl || null;
  let mid = '';
  if (pts > 0 && r.claimUrl) mid = `<p>Scan with your phone to save these points to your account.</p><img class="qr" alt="QR code to save your points" src="${qrData(r.claimUrl)}"><p style="font-size:13px;color:var(--muted)">The code works for 48 hours.</p>`;
  else if (pts > 0 && !ME.signedIn) mid = `<p class="note">You’re playing as a guest. Sign in so these points are saved to you, on any device.</p>`;
  else if (pts > 0) mid = `<p>Your balance: <b>${fmt(r.balance)} pts</b> · worth ${money(r.balance / ME.settings.ptsPerDollar)} toward a stay</p>`;
  else if (r && r.msg) mid = `<p>${esc(r.msg)}</p>`;
  modal(`<img class="win-logo" src="/play-preview/img/logo.png" alt="Relaxtay" style="display:block;width:132px;height:auto;margin:0 auto 8px"><div class="burst">${IC.trophy}</div><h2>${esc(info.title || 'You won!')}</h2>${info.text ? `<p>${esc(info.text)}</p>` : ''}${pts > 0 ? `<div class="big">+${fmt(pts)} pts</div>` : ''}${mid}
    <div class="acts">${nx ? `<a class="btn" href="#/g/${g.id}/${nx.id}" data-x>Next: ${esc(nx.name)}</a>` : `<button class="btn" data-again>Play again</button>`}${pts > 0 && !ME.signedIn && !KIOSK ? '<a class="btn ghost" href="#/account" data-x>Save my points</a>' : ''}<a class="btn line" href="#/" data-x>${KIOSK ? 'House screen' : 'All games'}</a></div>`, (el, close) => {
    $$('[data-x]', el).forEach(a => a.addEventListener('click', close)); const ag = $('[data-again]', el); if (ag) ag.addEventListener('click', () => { close(); CUR && CUR.restart && CUR.restart(); $('#restart') && $('#restart').click(); });
  });
  refreshMe();
}
function loseSheet(g, v, t) {
  modal(`<h2>${esc(t && t.title || 'So close!')}</h2><p>${esc(t && t.text || t || 'Give it another go.')}</p><div class="acts"><button class="btn" data-again>Try again</button><a class="btn line" href="#/" data-x>${KIOSK ? 'House screen' : 'All games'}</a></div>`, (el, close) => {
    $('[data-x]', el).addEventListener('click', close); $('[data-again]', el).addEventListener('click', () => { close(); $('#restart').click(); });
  });
}
function qrData(text) { try { const qr = qrcode(0, 'M'); qr.addData(text); qr.make(); return qr.createDataURL(6, 2); } catch (e) { return ''; } }

// ---------- age bands (age-20261128: "Who's playing?" - approved Nov 28) ----------
function openAgePicker(onDone, sticky) {
  modal(`<div class="agepick">${SUN}<h1>Who's playing?</h1><p>Pick an age once. Games then start at the right level for that player and unlock harder levels as they win.</p>
  <div class="bands">${BANDS.map(b => `<button class="band" data-band="${b.id}" type="button"><span class="bic" style="background:${b.tint}">${b.ic}</span><span class="bt"><b>${b.name} · ${b.ages}</b><small>${b.note}</small></span><span class="arr">›</span></button>`).join('')}</div>
  <div class="note agenote">${INFO}<span>Age is only used to pick starting levels, and it's stored on this device - no date of birth. A grown-up can change it any time in Settings, and every level stays openable from the game's page.</span></div></div>`, (el, close, s) => {
    if (sticky) s.dataset.sticky = '1';
    $$('.band', el).forEach(b => b.addEventListener('click', () => { setBand(b.dataset.band); ageWelcome(b.dataset.band, () => { close(); onDone && onDone(); }, el); }));
  });
}
function ageWelcome(bandId, done, el) {
  const kid = bandId === 'little' || bandId === 'kids', b = bandOf(bandId);
  const pname = (ME && ME.signedIn && ME.name || '').split(' ')[0];
  const picks = games().filter(g => fitsBand(g, bandId)).slice(0, 6);
  const first = picks[0], fsv = first && startVariant(first, bandId);
  el.innerHTML = `<div class="agewelcome"><span class="agebadge">${CHECK} ${kid ? 'Age ' + b.ages : esc(b.name)} picked</span>
  <h1>${kid ? 'Ready for ' + (pname ? esc(pname) : 'you') : 'All set'}</h1>
  <p>${kid ? 'These games start easy and grow. No timers until they\u2019re winning.' : 'Games start at ' + esc(b.name.toLowerCase()) + ' level now. Every level stays openable.'}</p>
  <div class="strip">${picks.map(g => tileAt(g, kid ? 'starts easy' : null)).join('')}</div>
  <div class="sech">How levels work</div>
  <div class="expl"><div class="exrow">${CHECK} Every game opens at ${bandId === 'teen' ? 'Medium' : bandId === 'tween' ? 'Easy to Medium' : 'Level 1 or Easy'}</div><div class="exrow">${CHECK} Winning a level unlocks the next one</div><div class="exrow">${CHECK} Grown-ups can change the age in Settings</div></div>
  ${first ? `<a class="bigplay" href="#/g/${first.id}/${fsv.id}" data-go>${PLAYIC} Start with ${esc(first.name)}</a>` : `<button class="bigplay" data-go type="button">${PLAYIC} Start playing</button>`}</div>`;
  $$('[data-go]', el).forEach(x => x.addEventListener('click', done));
}

// ---------- rewards ----------
// Nov 8 2026: a night's points come from the house's real Hostaway price x points per $1 (no fixed $150). No price = "price unavailable".
let RW = null, REQS = null;
async function rewards(again) {
  if (!again) { frame('rew', (BKON() ? '<div class="hello"><div><h1>Points &amp; rewards</h1><p>' + fmt(ME.settings.ptsPerDollar) + ' points = $1 toward a stay at a Relaxtay house.</p></div></div><div class="cols"><div><section class="bal"><div class="k">Your points</div><div class="n">' + fmt(ME.balance) + '</div></section><div class="skel" style="height:220px"></div></div><div><div class="skel" style="height:420px"></div></div></div>' : '<div class="rw1"><div class="hello"><div><h1>Rewards</h1><p>Your points and history.</p></div></div><section class="bal"><div class="k">Your points</div><div class="n">' + fmt(ME.balance) + '</div></section><div class="skel" style="height:260px"></div></div>')); window.__rpReady = performance.now(); }
  const [, r, rq] = await Promise.all([refreshMe(), !BKON() ? {} : RW && again ? RW : api('/play-preview/api/rewards'), api('/play-preview/api/requests', {})]); RW = r; if (!location.hash.startsWith('#/rewards')) return; const s = ME.settings, bk = BKON();
  const houses = (r.houses || []).slice().sort((a, b) => (a.nightPts == null) - (b.nightPts == null) || (a.nightPts || 0) - (b.nightPts || 0) || a.name.localeCompare(b.name));
  const cheapest = houses.find(h => h.nightPts), pct = cheapest ? Math.min(100, Math.round(ME.balance / cheapest.nightPts * 100)) : 0;
  const reqs = ME.signedIn ? (rq.requests || []) : [];
  const lim = [s.dailyCap ? fmt(ME.today.pts) + ' of ' + fmt(s.dailyCap) + ' today' : fmt(ME.today.pts) + ' today', s.monthlyCap ? fmt((ME.month || {}).pts || 0) + ' of ' + fmt(s.monthlyCap) + ' this month' : ''].filter(Boolean).join(' · ');
  frame('rew', `${bk ? `<div class="hello"><div><h1>Points &amp; rewards</h1><p>${fmt(s.ptsPerDollar)} points = $1 toward a stay at a Relaxtay house.</p></div></div>` : '<div class="hello rw1h"><div><h1>Rewards</h1><p>Your points and history.</p></div></div>'}
  <div class="${bk ? 'cols' : 'rw1'}"><div>
   <section class="bal"><div class="k">Your points</div><div class="n" data-pts>${fmt(ME.balance)}</div><div class="v">worth ${money(ME.balance / s.ptsPerDollar)} toward a stay${ME.held ? ' · ' + fmt(ME.held) + ' held for a request' : ''}</div>
    ${cheapest ? `<div class="bar"><i style="width:${pct}%"></i></div><div class="v" style="font-size:14px">${ME.balance >= cheapest.nightPts ? 'You have enough for a night at ' + esc(cheapest.name) + '!' : fmt(cheapest.nightPts - ME.balance) + ' more points to a night at ' + esc(cheapest.name)}</div>` : ''}
    <div style="margin-top:14px;font-size:13.5px;opacity:.9">Earned: ${lim}${ME.guestStay ? ' · Guest at ' + esc(ME.guestStay.name) + (s.guestDouble ? ', 2× points' : '') : ''}</div></section>
   ${ME.signedIn ? '' : `<p class="note">You’re a guest on this device. <a href="#/account"><b>Sign in</b></a> to keep your points safe${bk ? ' and book with them' : ''}.</p>`}
   <section class="card"><h2>${bk ? 'Recent wins' : 'History'}</h2>${ME.recent.length ? ME.recent.map(e => { const g = gameById(e.game); const vv = g && variantOf(g, e.variant); return `<div class="li"><span class="ic">${artFor(g ? g.id : 'stay')}</span><span class="t"><b>${esc(g ? g.name : (e.note || 'Stay request'))}</b><small>${esc(vv ? vv.name : '')}${e.note && g ? ' · ' + esc(e.note) : ''} · ${new Date(e.at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</small></span><span class="${e.pts > 0 ? 'plus' : 'minus'}">${e.pts > 0 ? '+' : ''}${fmt(e.pts)}</span></div>`; }).join('') : '<p class="empty" style="padding:14px 0">No wins yet. <a href="#/">Play a game</a> to earn your first points.</p>'}</section>
   ${reqs.length ? `<section class="card"><h2>Your stay requests</h2>${reqs.map(q => `<div class="li"><span class="t"><b>${esc(q.houseName)}</b><small>${q.date ? esc(q.date) + ' · ' : ''}${q.nights} night${q.nights > 1 ? 's' : ''} · ${fmt(q.pts)} pts</small></span><span class="tag ${q.status === 'new' ? 'new' : 'ok'}">${q.status === 'new' ? 'Sent' : q.status === 'approved' ? 'Approved' : 'Declined'}</span></div>`).join('')}</section>` : ''}
  </div>${bk ? `<div>
   <section class="card"><h2>Book a stay with points</h2><p style="margin:0 0 8px;color:var(--muted);font-weight:600;font-size:14px">Prices are each house’s real nightly price and change by date. This sends a request to the Relaxtay team. Nothing is booked or charged until they confirm with you.</p>
   <label class="search" style="margin:8px 0 6px">${IC.search}<input id="hq" type="search" placeholder="Search ${houses.length} houses" aria-label="Search houses"></label>
   <div id="hl" class="scroll"></div></section></div>` : ''}</div>`);
  const draw = () => { const q = $('#hq').value.trim().toLowerCase(); $('#hl').innerHTML = houses.filter(h => !q || h.name.toLowerCase().includes(q)).map(h => { if (!h.nightPts) return `<div class="house"><span class="ph">${esc(h.name.replace(/^Relaxtay /, '')[0])}</span><span class="t"><b>${esc(h.name)}</b><small>Price unavailable right now</small></span><button class="btn sm ghost" disabled>Book</button></div>`;
    const ok = ME.balance >= h.nightPts; return `<div class="house"><span class="ph">${esc(h.name.replace(/^Relaxtay /, '')[0])}</span><span class="t"><b>${esc(h.name)}</b><small>about ${fmt(h.nightPts)} pts / night · ${money(h.nightly)}</small>${ok ? '' : `<div class="need">${fmt(h.nightPts - ME.balance)} more points needed</div>`}</span><button class="btn sm ${ok ? '' : 'ghost'}" data-h="${esc(h.slug)}" ${ok ? '' : 'disabled'}>Book</button></div>`; }).join('') || '<p class="empty">No house matches.</p>'; $$('[data-h]').forEach(b => b.addEventListener('click', () => book(houses.find(h => h.slug === b.dataset.h)))); };
  if (bk) { $('#hq').addEventListener('input', draw); draw(); }
}
function book(h) {
  if (!ME.signedIn) { toast('Sign in first, so the team knows who is asking.'); location.hash = '#/account'; return; }
  const d = new Date(Date.now() + 14 * 86400e3).toISOString().slice(0, 10);
  modal(`<h2>${esc(h.name)}</h2><p>About ${fmt(h.nightPts)} pts a night. The exact points depend on the dates.</p>
   <label class="field">Check-in date<input type="date" id="bd" value="${d}" min="${new Date().toISOString().slice(0, 10)}"></label>
   <label class="field">Nights<select id="bn">${Array.from({ length: 14 }, (_, i) => `<option value="${i + 1}">${i + 1} night${i ? 's' : ''}</option>`).join('')}</select></label>
   <div class="note" id="bq" style="margin:6px 0">Checking the price…</div>
   <label class="field">Phone (so the team can reach you)<input id="bp" type="tel" autocomplete="tel" placeholder="(555) 555-0123"></label>
   <label class="field">Anything else?<textarea id="bt" placeholder="Number of guests, flexible dates…"></textarea></label>
   <div class="err" id="be"></div><p style="font-size:13px;color:var(--muted)">This is a request only. Your points are held until the team answers. No booking is made and nothing is charged.</p>
   <div class="acts"><button class="btn big" id="bs" disabled>Send request</button><button class="btn line big" data-c>Cancel</button></div>`, (el, close) => {
    $('[data-c]', el).addEventListener('click', close);
    let seq = 0; const quote = async () => { const my = ++seq; $('#bs', el).disabled = true; $('#bq', el).textContent = 'Checking the price…';
      const q = await api('/play-preview/api/quote?house=' + encodeURIComponent(h.slug) + '&date=' + encodeURIComponent($('#bd', el).value) + '&nights=' + $('#bn', el).value); if (my !== seq) return;
      if (!q.ok) { $('#bq', el).textContent = 'Price unavailable for these dates.'; return; }
      const enough = ME.balance >= q.pts; $('#bq', el).innerHTML = `<b>${fmt(q.pts)} points</b> for ${q.nights} night${q.nights > 1 ? 's' : ''} (${money(q.total)})${q.booked ? '<br>Some of these nights look booked already; the team will suggest other dates.' : ''}${enough ? '' : `<br>You have ${fmt(ME.balance)}. You need ${fmt(q.pts - ME.balance)} more.`}`; $('#bs', el).disabled = !enough; };
    $('#bd', el).addEventListener('change', quote); $('#bn', el).addEventListener('change', quote); quote();
    $('#bs', el).addEventListener('click', async () => { $('#bs', el).disabled = true; const r = await api('/play-preview/api/request', { house: h.slug, date: $('#bd', el).value, nights: +$('#bn', el).value, phone: $('#bp', el).value, note: $('#bt', el).value });
      if (!r.ok) { $('#be', el).textContent = r.msg || 'Could not send.'; $('#bs', el).disabled = false; return; }
      close(); modal(`<div class="burst">${IC.gift}</div><h2>Request sent</h2><p>The Relaxtay team will contact you about ${esc(h.name)}. ${fmt(r.request.pts)} points are held for it.</p><div class="acts"><button class="btn" data-c>Done</button></div>`, (e2, c2) => $('[data-c]', e2).addEventListener('click', () => { c2(); rewards(); })); });
  });
}

// ---------- account / sign in ----------
/* signin-20261108: everyone signs in to play (Admin › Settings › Sign in required). House screens (table mode) are never asked. */
const mustSignIn = () => !KIOSK && !(ME && ME.signedIn) && !(ME && ME.kiosk) && !!(ME && ME.settings && ME.settings.signinRequired);
const guestLine = () => { const n = +((ME && ME.settings && ME.settings.guestMonths) || 0); return 'from booking until ' + (n ? n + ' month' + (n === 1 ? '' : 's') + ' after your stay' : 'check-out'); };
function signGate(back) {
  if (back) sessionStorage.setItem('rp:after', back);
  const g = back && back.startsWith('#/g/') ? gameById(back.split('/')[2]) : null, gOnly = ME.settings.whoEarns === 'guests';
  frame('lib', `<section class="sgate"><div class="sg-top"><img src="/play-preview/img/logo-light.png" alt="Relaxtay" height="30"><h1>Sign in to play</h1><p>${g ? 'Sign in and ' + esc(g.name) + ' starts right away.' : 'One quick step and every game is yours.'}</p></div>
  <div class="sg-body"><div id="sf"></div>
  <ul class="sg-pts"><li><span>${IC.lock}</span><span><b>No password</b><small>We email you a 6-digit code.</small></span></li>
  <li><span class="coin">★</span><span><b>${gOnly ? 'Points are for Relaxtay guests' : 'Win points'}</b><small>${gOnly ? 'Use the email on your booking. Guests earn ' + guestLine() + '.' : 'Every win adds points to your account.'}</small></span></li></ul>
  <a class="sg-back" href="#/">Back to all games</a></div></section>`);
  signInForm($('#sf'), { done: () => { const b = sessionStorage.getItem('rp:after') || '#/'; sessionStorage.removeItem('rp:after'); if (location.hash === b) route(); else location.hash = b; } });
  window.__rpReady = performance.now();
}
function signInForm(el, opts = {}) {
  el.innerHTML = `<div id="s1"><label class="field">Email<input id="em" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" value="${esc(opts.email || '')}"></label>
  ${opts.admin ? '' : '<label class="field">First name (optional)<input id="nm" autocomplete="given-name" maxlength="40"></label>'}<div class="err" id="se"></div><button class="btn big" id="sgo" style="width:100%">Email me a code</button></div>
  <div id="s2" hidden><p>We emailed a 6-digit code to <b id="sem"></b>.</p><label class="field">Code<input id="cd" inputmode="numeric" autocomplete="one-time-code" maxlength="7" placeholder="123456"></label><div class="err" id="ce"></div><button class="btn big" id="cgo" style="width:100%">Sign in</button><p><a href="#" id="cback">Use another email</a></p></div>`;
  $('#sgo', el).addEventListener('click', async () => { const em = $('#em', el).value.trim(); $('#se', el).textContent = ''; $('#sgo', el).disabled = true; const r = await api('/play-preview/api/auth/start', { email: em }); $('#sgo', el).disabled = false;
    if (!r.ok) { $('#se', el).textContent = r.msg || 'Could not send the code.'; return; } $('#s1', el).hidden = true; $('#s2', el).hidden = false; $('#sem', el).textContent = em; $('#cd', el).focus(); });
  $('#cback', el).addEventListener('click', e => { e.preventDefault(); $('#s1', el).hidden = false; $('#s2', el).hidden = true; });
  $('#cgo', el).addEventListener('click', async () => { $('#cgo', el).disabled = true; const r = await api('/play-preview/api/auth/verify', { email: $('#em', el).value.trim(), code: $('#cd', el).value, name: $('#nm', el) ? $('#nm', el).value : '' }); $('#cgo', el).disabled = false;
    if (!r.ok) { $('#ce', el).textContent = r.msg || 'That didn’t work.'; return; } await refreshMe(); if (r.moved) toast(fmt(r.moved) + ' guest points moved to your account'); opts.done && opts.done(r); });
}
async function account(again) {
  if (!again) { const was = ME.signedIn, bal = ME.balance; refreshMe().then(() => { if (location.hash.startsWith('#/account') && (ME.signedIn !== was || (ME.signedIn && ME.balance !== bal))) account(true); }); }
  if (!ME.signedIn) {
    frame('acc', `<div class="hello"><div><h1>Sign in</h1><p>Keep your points on every device and book stays with them.</p></div></div><section class="card" style="max-width:480px" id="sf"></section><p style="text-align:center"><button class="btn line sm" id="agebtn2" type="button">Who\u2019s playing? Pick an age</button></p><p class="foot">No password. We email you a code each time.<br><a href="/play-preview/privacy-policy.html">Privacy policy</a> · <a href="/play-preview/support.html">Support</a></p>`);   /* storeapp-20261108 */
    signInForm($('#sf'), { done: () => { const back = sessionStorage.getItem('rp:after'); sessionStorage.removeItem('rp:after'); location.hash = back || (RWON() ? '#/rewards' : '#/account'); } }); $('#agebtn2').addEventListener('click', () => openAgePicker(() => account(true))); window.__rpReady = performance.now(); return;
  }
  frame('acc', `<div class="hello"><div><h1>Hi ${esc(ME.name || '')}</h1><p>${esc(ME.email)}</p></div></div>
  <section class="card" style="max-width:520px"><div class="li"><span class="t"><b>${fmt(ME.balance)} points</b><small>worth ${money(ME.balance / ME.settings.ptsPerDollar)} toward a stay</small></span>${RWON() ? '<a class="btn sm" href="#/rewards">Rewards</a>' : ''}</div>
  <div class="li"><span class="t"><b>Today</b><small>${fmt(ME.today.pts)}${ME.settings.dailyCap ? ' of ' + fmt(ME.settings.dailyCap) : ''} points earned${ME.settings.monthlyCap ? ' · ' + fmt((ME.month || {}).pts || 0) + ' of ' + fmt(ME.settings.monthlyCap) + ' this month' : ''}</small></span></div>
  ${ME.settings.whoEarns === 'guests' ? (ME.guestWin ? `<div class="li"><span class="t"><b>Guest points on</b><small>${esc(ME.guestWin.name || 'Your booking')} · you earn until ${esc(new Date(ME.guestWin.until + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }))}</small></span></div>` : `<div class="li"><span class="t"><b>No guest points yet</b><small>Points are for Relaxtay guests, ${guestLine()}. We couldn’t find a booking for ${esc(ME.email)}.</small></span></div>`) : ''}   <!-- signin-20261108 -->
  <div class="li"><span class="t"><b>Who's playing?</b><small>${getBand() ? esc(bandLabel(getBand())) + ' - games start at that level. Stored on this device only.' : 'Pick an age so games start at the right level. Stored on this device only.'}</small></span><button class="btn sm" id="agebtn" type="button">${getBand() ? 'Change' : 'Pick'}</button></div>   <!-- age-20261128 -->
  ${ME.admin ? '<div class="li"><span class="t"><b>Admin</b><small>Settings, house screens and stay requests</small></span><a class="btn sm" href="#/admin">Open admin</a></div>' : ''}
  ${/RelaxtayPlayApp/.test(navigator.userAgent) ? '' : '<div class="li"><span class="t"><b>Add to Home Screen</b><small>In Safari tap Share, then “Add to Home Screen”, to open Relaxtay Play like an app.</small></span></div>'}
  <div class="li"><span class="t"><b>Help &amp; privacy</b><small><a href="/play-preview/support.html">Support</a> · <a href="/play-preview/privacy-policy.html">Privacy policy</a></small></span></div>
  <div class="li"><span class="t"></span><button class="btn sm line" id="out">Sign out</button></div></section>
  <section class="card" style="max-width:520px"><div class="li"><span class="t"><b>Delete my account</b><small>Removes your account, your points and your history. This can’t be undone.</small></span><button class="btn sm line" id="del">Delete</button></div></section>`);   /* storeapp-20261108 */
  $('#agebtn').addEventListener('click', () => openAgePicker(() => account(true)));   /* age-20261128 */
  $('#out').addEventListener('click', async () => { await api('/play-preview/api/auth/out', {}); await refreshMe(); account(true); });
  $('#del').addEventListener('click', async () => { if (!confirm('Delete your Relaxtay Play account? Your points and history will be removed. This can’t be undone.')) return; const r = await api('/play-preview/api/me/delete', {}); await refreshMe(); if (r && r.ok) toast('Your account was deleted'); account(true); });   /* storeapp-20261108 */ window.__rpReady = performance.now();
}
async function claimScreen(code) {
  await refreshMe();
  if (!ME.signedIn) {
    frame('acc', `<div class="hello"><div><h1>Save your points</h1><p>Sign in to add the points you won on the house screen to your account.</p></div></div><section class="card" style="max-width:480px" id="sf"></section>`);
    signInForm($('#sf'), { done: () => claimScreen(code) }); return;
  }
  const r = await api('/play-preview/api/claim', { code }); await refreshMe();
  frame('rew', `<section class="card" style="max-width:520px;text-align:center;margin:20px auto"><div class="burst">${r.ok ? IC.trophy : IC.lock}</div><h2 style="margin-top:10px">${r.ok ? '+' + fmt(r.pts) + ' pts saved' : 'Hmm'}</h2><p>${r.ok ? 'From your win at ' + esc(r.house) + '.' + (r.capped ? ' (Today’s limit was reached, so part of it was capped.)' : '') : esc(r.msg)}</p><p>Balance: <b>${fmt(ME.balance)} pts</b></p><div class="acts"><a class="btn" href="${RWON() ? '#/rewards' : '#/account'}">${RWON() ? 'Rewards' : 'My points'}</a><a class="btn line" href="#/">Play more</a></div></section>`);
}

// ---------- admin ----------
async function admin() {
  if (!ME.admin) await refreshMe();
  let m; try { m = await import('/play-preview/admin.js?v=' + V); } catch (e) { frame('acc', '<section class="card" style="max-width:520px;margin:30px auto"><h2>Admin</h2><p>Could not load admin. Check the connection and reload.</p></section>'); return; }
  const X = { api, frame, toast, refreshMe, esc, fmt, money, artFor, GAMES, gameById, V, pinPad, signInForm, me: () => ME, relogin: () => { ME.admin = false; return admin(); }, again: () => admin() };
  return ME.admin ? m.renderAdmin(X) : m.renderLogin(X);
}
function ptsRangeWith(g, perGame) { const ps = g.variants.filter(v => !v.noPoints).map(v => pointsFor(g, v, perGame)); return Math.min(...ps) === Math.max(...ps) ? fmt(ps[0]) : fmt(Math.min(...ps)) + '–' + fmt(Math.max(...ps)); }
function pinPad(pad, dots, submit, len = 6) {
  let v = ''; const draw = () => { dots.innerHTML = Array.from({ length: Math.max(len, v.length) }, (_, i) => `<i class="${i < v.length ? 'f' : ''}"></i>`).join(''); };
  pad.innerHTML = [1, 2, 3, 4, 5, 6, 7, 8, 9, 'C', 0, '→'].map(k => `<button type="button" data-k="${k}" aria-label="${k === 'C' ? 'Clear' : k === '→' ? 'Enter' : k}">${k === '→' ? '✓' : k}</button>`).join('');
  pad.addEventListener('click', async e => { const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k;
    if (k === 'C') v = ''; else if (k === '→') { if (v.length >= 4) { const ok = await submit(v); if (!ok) v = ''; } } else if (v.length < 8) v += k; draw(); });
  draw();
}

// ---------- house table mode ----------
async function tableMode() {
  document.body.classList.add('kiosk');
  const all = games();
  APP.innerHTML = `<div class="kio"><header><img src="/play-preview/img/logo-light.png" alt="Relaxtay" height="34"><h1>Play <span>·</span> ${esc(KIOSK.name)}</h1><span class="sp"></span><a class="pill" style="background:#fff;color:var(--brand-dd)" href="#/" aria-label="Points"><span class="coin" style="background:var(--brand);color:#fff">★</span>Win points</a></header>
   <div class="kgrid">${all.slice(0, 8).map(g => `<a class="ktile" data-pre="${g.id}" href="#/g/${g.id}"><span class="art">${artFor(g.id)}</span><b>${esc(g.name)}</b><small>${g.like ? 'Plays like ' + esc(g.like) : esc(g.tag)}</small></a>`).join('')}</div>
   <footer><div class="kqr"><img alt="QR code: play on your phone" src="${qrData(location.origin + '/')}"><div><b>Play on your phone too</b><small>Scan to earn points. Wins here show a code to save them.</small></div></div><span class="sp"></span>
   <button class="lock" id="lock" aria-label="Staff: hold for 3 seconds to unlock">${IC.lock}<span><span style="display:block">Locked to Relaxtay Play</span><i id="lockbar"></i></span></button></footer></div>`;
  preloadTiles(); window.__rpReady = performance.now(); const lk = $('#lock'); let t0 = 0, raf = 0;
  const down = e => { e.preventDefault(); t0 = performance.now(); lk.classList.add('hold'); const step = () => { const p = Math.min(1, (performance.now() - t0) / 3000); $('#lockbar').style.width = (p * 140) + 'px'; if (p >= 1) { up(); exitPin(); } else raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); };
  const up = () => { cancelAnimationFrame(raf); lk.classList.remove('hold'); $('#lockbar') && ($('#lockbar').style.width = '0'); };
  lk.addEventListener('pointerdown', down); lk.addEventListener('pointerup', up); lk.addEventListener('pointerleave', up); lk.addEventListener('contextmenu', e => e.preventDefault());
}
function exitPin() {
  modal(`<h2>Staff only</h2><p>Type the admin PIN to leave table mode.</p><div class="dots" id="xd"></div><div class="pad" id="xp"></div><div class="err" id="xe"></div><div class="acts"><button class="btn line" data-c>Cancel</button></div>`, (el, close) => {
    $('[data-c]', el).addEventListener('click', close);
    pinPad($('#xp', el), $('#xd', el), async pin => { const r = await api('/play-preview/api/kiosk/exit', { pin }); if (!r.ok) { $('#xe', el).textContent = r.msg; return false; } close(); KIOSK = null; document.body.classList.remove('kiosk'); try { document.fullscreenElement && await document.exitFullscreen(); } catch (e) { } location.href = '/#/admin'; return true; });
  });
}


/* navback-20261108 (Ushey, Nov 8): the "<" on a game goes back to the category it was opened from, the "<" on a category goes to the main page, the logo always goes home.
   Each history entry remembers where it came from (history.state.rpnav), so going back uses history.back()/go() when the place is right behind us (iPad swipe-back stays in step), and replaces the entry otherwise (no loops). */
let NAVCUR = null, NAVSTATE = null, NAVREPL = null, NAVRESTORE = null; const NAVSCROLL = {};
const navNorm = h => (!h || h === '#' || h === '#/') ? '#/' : h;
const navGid = h => { const m = /^#\/g\/([^/]+)/.exec(h || ''); return m ? m[1] : null; };
const navIsLib = h => h === '#/' || /^#\/c\/[^/]+$/.test(h || '');
const navCatOf = g => { const c = (g.cats || []).find(id => CATEGORIES.some(x => x.id === id)); return c ? '#/c/' + c : '#/'; };
function navNote() {
  const h = navNorm(location.hash); let s = history.state && history.state.rpnav; NAVRESTORE = null;
  if (NAVCUR && navIsLib(NAVCUR)) NAVSCROLL[NAVCUR] = window.scrollY || 0;
  if (s) { if (navIsLib(h) && NAVSCROLL[h] != null) NAVRESTORE = NAVSCROLL[h]; }
  else {
    if (NAVREPL) { const pv = NAVREPL.prev || null; s = { prev: pv, origin: pv, steps: pv ? 1 : 0 }; }
    else if (NAVCUR && navGid(h) && navGid(NAVCUR) && NAVSTATE) s = { prev: NAVCUR, origin: NAVSTATE.origin, steps: NAVSTATE.origin ? NAVSTATE.steps + 1 : 0 };   // a level change or Next level inside a game: still back to where the game was opened from
    else s = { prev: NAVCUR, origin: NAVCUR, steps: NAVCUR ? 1 : 0 };
    try { history.replaceState(Object.assign({}, history.state || {}, { rpnav: s }), '', location.href); } catch (e) { }
  }
  NAVREPL = null; NAVCUR = h; NAVSTATE = s;
}
function navReplace(h) { NAVREPL = NAVSTATE || {}; location.replace(location.pathname + location.search + h); }
function navHome() {
  if (NAVCUR === '#/') { route(); window.scrollTo(0, 0); return; }
  if (NAVSTATE && NAVSTATE.prev === '#/' && NAVSTATE.steps === 1 && !navGid(NAVCUR)) { history.back(); return; }
  if (navGid(NAVCUR)) { location.hash = '#/'; return; }
  navReplace('#/');
}
function navBackHref(g) { const s = NAVSTATE; return s && s.origin && s.steps ? s.origin : navCatOf(g); }
function navBack(g) {
  const s = NAVSTATE;
  if (s && s.origin && s.steps > 0) { history.go(-s.steps); return; }
  navReplace(navCatOf(g));
}
function navCat(c) {   // a category chip on the main page
  const want = c ? '#/c/' + c : '#/'; if (want === NAVCUR) return;
  if (!c) { navHome(); return; }
  if (NAVCUR && /^#\/c\//.test(NAVCUR)) { try { history.replaceState({ rpnav: NAVSTATE }, '', want); } catch (e) { } NAVCUR = want; return; }
  const s = { prev: NAVCUR, origin: NAVCUR, steps: NAVCUR ? 1 : 0 }; try { history.pushState({ rpnav: s }, '', want); } catch (e) { } NAVSCROLL[NAVCUR] = window.scrollY || 0; NAVCUR = want; NAVSTATE = s;
}
document.addEventListener('click', e => {
  if (KIOSK || !e.target.closest) return;
  const gb = e.target.closest('.gtop .back, #stage [data-k="home"]'), cb = e.target.closest('.cback'), hb = e.target.closest('a.brand, .nav a[href="#/"], .tabbar a[href="#/"]');
  if (gb) { const g = gameById(navGid(NAVCUR) || ''); if (!g) return; e.preventDefault(); e.stopImmediatePropagation(); navBack(g); return; }
  if (cb) { e.preventDefault(); e.stopImmediatePropagation(); navHome(); return; }
  if (hb && !navGid(NAVCUR) && navIsLib(NAVCUR)) { e.preventDefault(); navHome(); }
}, true);
// ---------- router ----------
async function route() {
  if (!/^#\/g\//.test(location.hash)) LASTG = null;   /* howauto-20261108 */
  if (!KIOSK) navNote();   /* navback-20261108 */
  if (MOUNTED && MOUNTED.destroy) { try { MOUNTED.destroy(); } catch (e) { } MOUNTED = null; }
  $$('.scrim').forEach(s => s.remove());
  const h = location.hash.replace(/^#\/?/, '').split('/');
  if (KIOSK) { if (h[0] === 'g' && h[1]) return gameScreen(h[1], h[2]); if (location.hash && location.hash !== '#/') { history.replaceState(null, '', location.pathname + '#/'); } return tableMode(); }
  document.body.classList.remove('kiosk');
  if (h[0] === 'g' && h[1]) { if (mustSignIn()) return signGate(location.hash); return gameScreen(h[1], h[2]); }   /* signin-20261108 */
  if (h[0] === 'rewards') { if (!RWON()) { history.replaceState(null, '', location.pathname + '#/'); return library(); } return rewards(); }
  if (h[0] === 'account') return account();
  if (h[0] === 'admin') return admin();
  if (h[0] === 'claim' && h[1]) return claimScreen(h[1]);
  { const r = (h[0] === 'c' && h[1]) ? library(h[1]) : library(); if (NAVRESTORE != null) { const y = NAVRESTORE; NAVRESTORE = null; requestAnimationFrame(() => window.scrollTo(0, y)); } return r; }   /* navback-20261108 */
}
(async function boot() {
  await refreshMe();
  if (location.pathname === '/admin') { history.replaceState(null, '', '/#/admin'); }
  const tm = location.pathname.match(/^\/table\/([a-z0-9-]+)/);
  if (ME.kiosk) {
    KIOSK = ME.kiosk; if (!tm || tm[1] !== KIOSK.house) history.replaceState(null, '', '/table/' + KIOSK.house + location.hash);
    history.pushState(null, '', location.href); window.addEventListener('popstate', () => { history.pushState(null, '', location.href); });
    const ping = async () => { const r = await api('/play-preview/api/kiosk/ping', {}); if (r && r.kiosk === false) { KIOSK = null; location.href = '/'; } else if (r && r.off) { ME.settings.off = r.off; } };
    ping(); setInterval(ping, 60e3);
    document.addEventListener('touchmove', e => { if (e.touches && e.touches.length > 1) e.preventDefault(); }, { passive: false });
    document.addEventListener('gesturestart', e => e.preventDefault());
    let idle; const reset = () => { clearTimeout(idle); idle = setTimeout(() => { if (location.hash.startsWith('#/g/')) location.hash = '#/'; }, 10 * 60e3); }; ['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, reset)); reset();
  } else if (tm) {
    frame('lib', `<section class="card" style="max-width:560px;margin:30px auto;text-align:center"><div class="burst">${IC.lock}</div><h2 style="margin-top:10px">House table mode</h2><p>This screen isn’t set up as a house screen yet. On this iPad, open Admin › House screens and tap “Start table mode”.</p><div class="acts"><a class="btn" href="/#/admin">Open admin</a><a class="btn line" href="/#/">Play games</a></div></section>`);
    return;
  }
  window.addEventListener('hashchange', route); route();
  if (!KIOSK && !(ME && ME.kiosk)) setTimeout(() => {   /* age-20261128: one-time "Who's playing?" pick (?welcome=1&band=kids previews the after-pick screen) */
    const b = getBand(), wp = new URLSearchParams(location.search);
    if (wp.get('welcome') === '1' && b) modal('<div></div>', (el, close) => ageWelcome(b, () => { close(); route(); }, el));
    else if (!b && !location.hash.startsWith('#/admin')) openAgePicker(() => route(), true);
  }, 500);
  if ('serviceWorker' in navigator && location.protocol === 'https:') { const had = !!navigator.serviceWorker.controller; Promise.resolve().catch(() => { });
    // A new version took over: reload once to use it (not in the middle of a game; then on the next trip to the library).
    let pend = false; const go = () => { if (!location.hash.startsWith('#/g/')) location.reload(); else pend = true; };
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (had) go(); }); addEventListener('hashchange', () => { if (pend && !location.hash.startsWith('#/g/')) location.reload(); }); }
})();

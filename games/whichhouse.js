// Which House?: a real photo of a Relaxtay house (or its pool, hot tub, game room…) and you pick its name. Solo, speed and vs Relaxtay.
let IDX = null; const index = () => IDX || (IDX = fetch('/play-preview/img/houses/index.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(e => { IDX = null; throw e; }));
let LG = null; const large = () => LG || (LG = fetch('/play-preview/img/houses-lg/index.json').then(r => r.ok ? r.json() : {}).catch(() => ({}))); // sharper copies of the same photos
const KIND = { pool: 'pool', hottub: 'hot tub', game: 'game room', theater: 'theater', court: 'sport court', sauna: 'sauna', gym: 'gym' };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ICON = { ok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  no: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>' };
export function mount(stage, ctx) {
  const v = ctx.variant, CPU = 'Relaxtay';
  const amen = v.mode === 'amenities', vs = !!v.vs, limit = v.time || 0, nCh = v.choices || 4;
  const rounds = vs ? (v.turns || 8) * 2 : limit ? 0 : (v.rounds || 10), goal = v.goal || 7, acc = v.acc ?? 0.7;
  const fast = !!limit, okMs = fast ? 550 : 1000, noMs = fast ? 950 : 1700;
  let Q = [], pool = [], houses = [], qi = -1, cur = null, score = 0, me = 0, cpu = 0, myTurn = true, busy = true, done = false, left = limit, tick = null, asked = 0, t0 = 0;
  const timers = new Set(); const later = (f, ms) => { const t = setTimeout(() => { timers.delete(t); f(); }, ms); timers.add(t); };
  const sleep = ms => new Promise(r => later(r, ms));
  stage.innerHTML = `<style>
  .wh{max-width:900px;margin:0 auto;-webkit-tap-highlight-color:transparent}
  .wh-hud{display:flex;gap:10px;margin:0 0 12px;flex-wrap:wrap}.wh-hud div{background:var(--t50);border-radius:14px;padding:8px 14px;min-width:92px}.wh-hud b{display:block;font-size:22px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.wh-hud small{font-weight:700;color:var(--muted)}
  .wh-hud div.turn{background:var(--brand)}.wh-hud div.turn b,.wh-hud div.turn small{color:#fff}.wh-hud div.low{background:#ffe9ea}.wh-hud div.low b{color:#c8323a}
  .wh-ph{position:relative;width:100%;height:var(--whh,300px);border-radius:18px;overflow:hidden;background:linear-gradient(90deg,var(--t100) 25%,var(--t50) 50%,var(--t100) 75%);background-size:300% 100%;animation:whsk 1.2s infinite linear;box-shadow:0 4px 18px rgba(1,60,68,.16)}
  .wh-ph.on{animation:none;background:#0d1517}@keyframes whsk{from{background-position:100% 0}to{background-position:0 0}}
  .wh-ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;opacity:0;transition:opacity .22s;pointer-events:none;-webkit-user-select:none;user-select:none}.wh-ph img.in{opacity:1}
  .wh-tag{position:absolute;left:12px;top:12px;background:rgba(255,255,255,.94);color:var(--brand-dd);border-radius:999px;padding:7px 14px;font-weight:800;font-size:15px;box-shadow:0 2px 8px rgba(0,0,0,.18)}
  .wh-tag:empty{display:none}
  .wh-rev{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:10px;padding:14px 16px;color:#fff;font-weight:800;font-size:clamp(17px,2.6vw,22px);transform:translateY(105%)}
  .wh-rev svg{width:30px;height:30px;flex:none;background:rgba(255,255,255,.22);border-radius:50%;padding:4px}
  .wh-rev span{font-family:Gilda,serif;font-weight:400;font-size:1.15em;line-height:1.15}.wh-rev small{display:block;font-family:Manrope,system-ui,sans-serif;font-weight:700;font-size:.62em;opacity:.92;letter-spacing:.02em}
  .wh-rev.ok{background:rgba(1,119,133,.94);transform:none}.wh-rev.no{background:rgba(200,50,58,.94);transform:none}
  .wh-q{margin:12px 2px 10px;font-family:Gilda,serif;font-size:clamp(20px,3vw,26px);color:#0d1517;text-align:center}
  .wh-ch{display:grid;grid-template-columns:var(--whc,1fr 1fr);gap:10px;touch-action:manipulation}
  .wh-ch button{min-height:64px;border:2px solid var(--t200);background:#fff;border-radius:16px;padding:10px 14px;font:inherit;font-weight:800;font-size:clamp(16px,2.3vw,19px);line-height:1.2;color:#0d1517;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:transform .08s;display:flex;align-items:center;justify-content:center;text-align:center;gap:8px}
  .wh-ch button *{pointer-events:none}.wh-ch button svg{width:22px;height:22px;flex:none}
  .wh-ch button:active{transform:scale(.98)}.wh-ch button:disabled{cursor:default;color:#0d1517}
  .wh-ch button.ok{background:#017785;border-color:#017785;color:#fff}.wh-ch button.no{background:#c8323a;border-color:#c8323a;color:#fff}
  .wh-ch button.pick{border-color:var(--brand);box-shadow:0 0 0 3px var(--t200)}.wh-ch button.dim{opacity:.45}
  .wh-ch.wait button{color:transparent;background:var(--t50);border-color:var(--t50)}
  @media (max-width:560px){.wh-hud{gap:6px;margin:0 0 8px;flex-wrap:nowrap}.wh-hud div{display:flex;align-items:baseline;gap:6px;padding:6px 11px;min-width:0;border-radius:12px}.wh-hud b{display:inline;font-size:18px}.wh-hud small{font-size:12px;white-space:nowrap}
    .wh-q{display:none}.wh-tag{left:8px;top:8px;padding:6px 12px;font-size:14px}.wh-ch{margin-top:10px;gap:8px}.wh-ch button{min-height:58px;font-size:16px;padding:8px 10px}
    .wh-rev{padding:9px 12px;font-size:16px;gap:8px}.wh-rev svg{width:24px;height:24px}.wh-ph{border-radius:14px}}
  .wh-err{text-align:center;padding:30px 10px;color:var(--muted);font-weight:700}.wh-err .btn{margin-top:12px}
  .whx-logo{display:block;width:132px;height:34px;background:url(/play-preview/img/logo.png) left center/contain no-repeat;margin:2px 0 10px;flex:none;margin:0 auto 8px}
  </style><div class="wh"><span class="whx-logo" role="img" aria-label="Relaxtay"></span><div class="wh-hud" id="whHud"></div><div class="wh-ph" id="whPh"><img id="whImg" alt="" draggable="false"><span class="wh-tag" id="whTag"></span><div class="wh-rev" id="whRev"></div></div>
  <div class="wh-q" id="whQ">&nbsp;</div><div class="wh-ch wait" id="whCh">${'<button type="button" disabled>·</button>'.repeat(nCh)}</div></div>`;
  const $ = s => stage.querySelector(s), PH = $('#whPh'), IMG = $('#whImg'), CH = $('#whCh'), REV = $('#whRev');
  // Fit: the photo fills the width; it gets shorter only when the screen is too short to show it and every choice.
  function fit() {
    const W = Math.max(260, PH.clientWidth || stage.clientWidth || 360), cols = nCh % 2 ? (W >= 560 ? nCh : 1) : 2;
    CH.style.setProperty('--whc', `repeat(${cols},minmax(0,1fr))`);
    const narrow = W <= 540, bh = narrow ? 58 : 64, gp = narrow ? 8 : 10, rows = Math.ceil(nCh / cols), chH = rows * bh + (rows - 1) * gp + (narrow ? 10 : 62);
    const top = PH.getBoundingClientRect().top + (window.scrollY || 0);
    const tb = document.querySelector('.tabbar'), tbh = tb && getComputedStyle(tb).display !== 'none' ? tb.offsetHeight : 0;
    const avail = (window.innerHeight || 800) - Math.max(0, top) - tbh - chH - 12;
    PH.style.setProperty('--whh', Math.round(Math.max(narrow ? 200 : 260, Math.min(W * 0.72, avail))) + 'px');
    const h0 = Math.round(Math.max(narrow ? 200 : 260, Math.min(W * 0.72, avail))), hm = Math.min(h0, narrow ? 150 : 200);   /* fit3-20261108: then measure and trim the photo until every choice is on screen */
    __f3Fit(stage, t => PH.style.setProperty('--whh', Math.round(hm + t * (h0 - hm)) + 'px'));
  }
  fit(); const onR = () => fit(); window.addEventListener('resize', onR);
  function hud() {
    let h;
    if (vs) h = `<div class="${myTurn ? 'turn' : ''}"><b>${me}</b><small>You</small></div><div class="${myTurn ? '' : 'turn'}"><b>${cpu}</b><small>${CPU}</small></div><div><b>${Math.min(rounds, Math.max(1, qi + 1))}/${rounds}</b><small>photo</small></div>`;
    else if (limit) h = `<div><b>${score}</b><small>right · goal ${goal}</small></div><div class="${left <= 10 ? 'low' : ''}"><b>${left}s</b><small>time left</small></div>`;
    else h = `<div><b>${score}/${rounds}</b><small>right · goal ${goal}</small></div><div><b>${Math.min(rounds, Math.max(1, qi + 1))}/${rounds}</b><small>photo</small></div>`;
    $('#whHud').innerHTML = h;
  }
  // Photos: load and decode before showing; the next two are fetched while you look at this one.
  const IMGS = new Map();
  function load(q) {
    if (IMGS.has(q.src)) return IMGS.get(q.src);
    const try1 = src => new Promise((ok, no) => { const im = new Image(); im.decoding = 'async'; im.onload = () => (im.decode ? im.decode().catch(() => { }) : Promise.resolve()).then(() => ok(src)); im.onerror = no; im.src = src; });
    const p = try1(q.src).catch(() => q.src !== q.small ? try1(q.small) : Promise.reject(new Error('photo'))).catch(() => q.small);
    IMGS.set(q.src, p); return p;
  }
  const preload = () => { for (let k = 1; k <= 2; k++) { const q = qAt(qi + k); if (q) load(q); } };
  // Questions
  function mkQ(h, a, lgm) {
    const small = a ? a.photo : h.photo; return { h, kind: a ? a.kind : null, small, src: lgm[small] || small };
  }
  function buildPool(list, lgm) {
    if (!amen) return shuffle(list.map(h => mkQ(h, null, lgm)));
    const all = []; list.forEach(h => (h.amenities || []).forEach(a => all.push(mkQ(h, a, lgm))));
    shuffle(all); const out = [], seen = new Set(), rest = [];
    all.forEach(q => { if (seen.has(q.h.slug)) rest.push(q); else { seen.add(q.h.slug); out.push(q); } });   // a different house each photo first
    return out.concat(rest);
  }
  function qAt(k) {
    if (rounds && k >= rounds) return null;
    while (Q.length <= k) { if (!pool.length) pool = buildPool(houses, LGM); let q = pool.shift(); if (Q.length && Q[Q.length - 1].h.slug === q.h.slug && pool.length) { pool.push(q); q = pool.shift(); } Q.push(q); }
    const q = Q[k];
    if (!q.choices) {
      let others = houses.filter(h => h.slug !== q.h.slug);
      if (q.kind) { const same = others.filter(h => (h.amenities || []).some(a => a.kind === q.kind)); if (same.length >= nCh - 1) others = same; }
      q.choices = shuffle([q.h, ...shuffle(others.slice()).slice(0, nCh - 1)]);
    }
    return q;
  }
  let LGM = {};
  function render(q) {
    REV.className = 'wh-rev'; REV.innerHTML = '';
    const narrow = (PH.clientWidth || 400) <= 540;
    $('#whTag').textContent = vs && !myTurn ? `${CPU} is guessing…` : q.kind ? 'Whose ' + KIND[q.kind] + '?' : narrow ? 'Which house is this?' : '';
    $('#whQ').textContent = vs ? (myTurn ? 'Your turn: which house is this?' : `${CPU} is guessing…`) : q.kind ? `Which house has this ${KIND[q.kind]}?` : 'Which house is this?';
    CH.classList.remove('wait');
    CH.innerHTML = q.choices.map((h, i) => `<button type="button" data-i="${i}">${esc(h.name)}</button>`).join('');
  }
  async function next() {
    if (done) return; qi++; const q = qAt(qi);
    if (!q) return finish();
    busy = true; hud();
    IMG.classList.remove('in'); const src = await load(q); if (done) return;
    IMG.src = src; if (IMG.decode) await IMG.decode().catch(() => { }); if (done) return;
    PH.classList.add('on'); cur = q; render(q); requestAnimationFrame(() => IMG.classList.add('in'));
    if (!t0) { t0 = Date.now(); if (limit) startClock(); }
    preload(); hud();
    if (vs && !myTurn) { status(); CH.querySelectorAll('button').forEach(b => b.disabled = true); later(cpuGuess, 900 + Math.random() * 700); return; }
    busy = false; status();
  }
  function status() {
    if (vs) ctx.status(myTurn ? `Your turn. You ${me}, ${CPU} ${cpu}.` : `${CPU}’s turn…`);
    else if (limit) ctx.status(`Name as many houses as you can in ${limit} s. Get ${goal} right to win.`);
    else ctx.status(`Photo ${qi + 1} of ${rounds}. Get ${goal} right to win.`);
  }
  async function answer(i, who) {
    if (done || !cur) return; busy = true; asked++;
    const q = cur, pick = q.choices[i], right = pick.slug === q.h.slug, bs = [...CH.querySelectorAll('button')];
    bs.forEach((b, k) => { b.disabled = true; const h = q.choices[k]; if (h.slug === q.h.slug) { b.classList.add('ok'); b.innerHTML = ICON.ok + esc(h.name); } else if (k === i) { b.classList.add('no'); b.innerHTML = ICON.no + esc(h.name); } else b.classList.add('dim'); });
    if (right) { if (vs) { if (who === 'me') me++; else cpu++; } else score++; }
    const sub = vs ? (who === 'me' ? (right ? 'You got it' : 'Not quite') : (right ? `${CPU} got it` : `${CPU} missed`)) : (right ? 'Correct' : 'Not quite, it’s');
    REV.innerHTML = (right ? ICON.ok : ICON.no) + `<span><small>${esc(sub)}</small>${esc(q.h.name)}</span>`; REV.className = 'wh-rev ' + (right ? 'ok' : 'no');
    hud();
    await sleep(right ? okMs : noMs); if (done) return;
    if (vs) myTurn = !myTurn;
    next();
  }
  async function cpuGuess() {
    if (done || myTurn || !cur) return;
    const q = cur, k = q.choices.findIndex(h => h.slug === q.h.slug);
    let i = k; if (Math.random() >= acc) { const wrong = q.choices.map((h, j) => j).filter(j => j !== k); i = wrong[Math.floor(Math.random() * wrong.length)]; }
    const b = CH.children[i]; if (b) b.classList.add('pick');
    await sleep(600); if (done) return; answer(i, 'cpu');
  }
  function startClock() {
    tick = setInterval(() => { if (done) return; left = Math.max(0, left - 1); hud(); if (left <= 0) { clearInterval(tick); finish(); } }, 1000);
  }
  function finish() {
    if (done) return; done = true; clearInterval(tick); busy = true; CH.querySelectorAll('button').forEach(b => b.disabled = true);
    if (vs) {
      const t = `You named ${me} of ${rounds / 2}, ${CPU} named ${cpu} of ${rounds / 2}.`; ctx.status(t);
      return me > cpu ? ctx.win({ score: me, text: t }) : ctx.lose({ title: me === cpu ? 'A tie!' : `${CPU} won`, text: t });
    }
    const of = limit ? `${score} right out of ${asked} in ${limit} s` : `${score} of ${rounds} right`;
    ctx.status(limit ? 'Time’s up.' : `${score} of ${rounds} right.`);
    if (score >= goal) ctx.win({ score, text: `You knew your Relaxtay houses: ${of}.` });
    else ctx.lose({ title: limit ? 'Time’s up' : 'So close', text: `${of}. You need ${goal} to win.` });
  }
  CH.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || busy || done || (vs && !myTurn) || b.disabled || b.dataset.i == null) return; answer(+b.dataset.i, 'me');
  });
  ctx.status('Getting the photos…'); hud();
  Promise.all([index(), large()]).then(([list, lgm]) => {
    if (done) return; houses = (list || []).filter(h => h && h.slug && h.name && h.photo); LGM = lgm || {};
    if (amen && houses.filter(h => (h.amenities || []).length).length < nCh) throw new Error('few');
    if (houses.length < nCh) throw new Error('few');
    next();
  }).catch(() => {
    if (done) return; ctx.status('');
    stage.querySelector('.wh').innerHTML = `<div class="wh-err">The house photos didn’t load. Check the connection and try again.<br><button class="btn" type="button" id="whRetry">Try again</button></div>`;
    $('#whRetry').addEventListener('click', () => ctx.restart ? ctx.restart() : location.reload());
  });
  stage._whichhouse = { get q() { return cur ? { answer: cur.h.name, slug: cur.h.slug, kind: cur.kind, src: cur.src, choices: cur.choices.map(h => h.name), right: cur.choices.findIndex(h => h.slug === cur.h.slug) } : null; },
    get state() { return { qi, score, me, cpu, myTurn, busy, done, left, rounds, goal, asked }; }, get ready() { return !busy && !done && !!cur; } };
  function __f3Run() { fit(); }
  const __f3off = __f3Attach(stage, __f3Run);   /* fit3-20261108 */
  return { destroy() { __f3off(); done = true; clearInterval(tick); timers.forEach(clearTimeout); timers.clear(); window.removeEventListener('resize', onR); } };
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

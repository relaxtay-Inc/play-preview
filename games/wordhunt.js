// Word Hunt: themed word search on a 10x10 grid. Easy: across and down. Medium: adds diagonals. Hard: any direction, even backwards.
export const THEMES = {"beach": ["Beach", ["SAND", "WAVES", "SHELL", "TOWEL", "SUNSCREEN", "BUCKET", "SHOVEL", "SEAGULL", "TIDE", "DUNES", "SURF", "CRAB", "KITE", "PIER"]], "pool": ["Pool Day", ["SPLASH", "FLOAT", "LADDER", "DIVE", "GOGGLES", "NOODLE", "LOUNGER", "SWIM", "TOWEL", "HOTTUB", "CANNONBALL", "DEEPEND", "SHADE", "LEMONADE"]], "desert": ["Desert", ["CACTUS", "MESA", "CANYON", "LIZARD", "SUNSET", "DUNE", "OASIS", "COYOTE", "SAGUARO", "PALM", "SAGE", "STARS", "ROADRUNNER", "HEAT"]], "mountains": ["Mountains", ["PEAK", "TRAIL", "CABIN", "PINE", "SUMMIT", "RIDGE", "ELK", "CREEK", "LODGE", "HIKE", "SNOW", "VALLEY", "BOULDER", "EAGLE"]], "games": ["Games Night", ["DICE", "CARDS", "CHESS", "PUZZLE", "TOKEN", "BOARD", "TEAMS", "WINNER", "SCORE", "TRIVIA", "SNACKS", "SPINNER", "DOMINO", "LAUGH"]], "kitchen": ["Kitchen", ["OVEN", "WHISK", "SPOON", "KETTLE", "TOASTER", "PANTRY", "SKILLET", "LADLE", "BLENDER", "PLATE", "APRON", "MUG", "GRILL", "SPATULA"]], "travel": ["Travel", ["SUITCASE", "PASSPORT", "TICKET", "MAP", "AIRPORT", "HOTEL", "ROADTRIP", "CAMERA", "KEYS", "CHECKIN", "SNACKS", "JOURNEY", "BEACH", "PILOT"]], "animals": ["Animals", ["DOLPHIN", "TURTLE", "PELICAN", "OTTER", "HORSE", "RABBIT", "GECKO", "FOX", "HERON", "PUFFIN", "MOOSE", "KOALA", "PARROT", "WHALE"]]};
const DIRS = { easy: [[0, 1], [1, 0]], medium: [[0, 1], [1, 0], [1, 1], [-1, 1]], hard: [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]] };
const FILL = 'AAABCDEEEEFGHIIILLMNNOOOPRRSSSTTTUWY';
export function build(theme, level, N = 10, count = 8, rnd = Math.random) {
  const pool = THEMES[theme][1].slice(); for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  for (let attempt = 0; attempt < 60; attempt++) {
    const g = Array(N * N).fill(''), words = []; const pick = pool.slice(0, count + 3).sort((a, b) => b.length - a.length);
    for (const w of pick) { if (words.length >= count) break; let placed = false;
      for (let t = 0; t < 120 && !placed; t++) { const d = DIRS[level][Math.floor(rnd() * DIRS[level].length)], r = Math.floor(rnd() * N), c = Math.floor(rnd() * N);
        const er = r + d[0] * (w.length - 1), ec = c + d[1] * (w.length - 1); if (er < 0 || er >= N || ec < 0 || ec >= N) continue; const cells = [];
        let ok = true; for (let k = 0; k < w.length; k++) { const i = (r + d[0] * k) * N + c + d[1] * k; if (g[i] && g[i] !== w[k]) { ok = false; break; } cells.push(i); }
        if (!ok) continue; cells.forEach((i, k) => g[i] = w[k]); words.push({ w, cells }); placed = true; } }
    if (words.length < count) continue;
    for (let i = 0; i < N * N; i++) if (!g[i]) g[i] = FILL[Math.floor(rnd() * FILL.length)];
    return { N, g, words: words.sort((a, b) => a.w < b.w ? -1 : 1) };
  }
  throw new Error('could not build');
}
const TINT = ['#b3dde2', '#d5dbdc', '#8fd0d8', '#e4e8e9', '#cfeff2', '#bcc6c8', '#a6dde3', '#eef1f1'];
export function mount(stage, ctx) {
  const v = ctx.variant, theme = v.theme || 'beach', level = v.level || 'easy', P = build(theme, level), N = P.N;
  let done = false, start = -1, cur = -1, anchor = -1, dragging = false, dn = null, t0 = Date.now(), tick = 0; const found = new Map();
  stage.innerHTML = `<style>
  .wh-wrap{display:flex;gap:22px;flex-wrap:wrap;align-items:flex-start}
  .wh{display:grid;grid-template-columns:repeat(${N},1fr);grid-template-rows:repeat(${N},1fr);gap:3px;padding:8px;width:min(100%,760px,calc(100vh - 250px));min-width:300px;aspect-ratio:1;box-sizing:border-box;border-radius:18px;background:#fff;box-shadow:var(--sh);user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:none;container-type:inline-size}
  .wh button{border:0;padding:0;min-width:0;min-height:0;border-radius:10px;background:var(--t50);font-weight:800;font-size:clamp(14px,5cqw,38px);color:var(--ink);display:grid;place-items:center;font-family:Manrope,sans-serif;touch-action:none}
  .wh button.sel{background:var(--brand);color:#fff}.wh button.anc{box-shadow:0 0 0 3px #0d1517 inset}
  .wh-side{flex:1;min-width:230px;max-width:340px}
  .wh-list{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px;padding:0;list-style:none}
  .wh-list li{padding:7px 12px;border-radius:12px;border:1.5px solid var(--line);font-weight:800;font-size:14px;letter-spacing:.04em;color:var(--brand-dd)}
  .wh-list li.got{text-decoration:line-through;color:var(--muted);border-color:transparent}
  .wh-side p{font-weight:600;color:var(--muted);font-size:14px}.wh-meta{font-weight:800;color:var(--brand-dd);margin-bottom:8px}
  @media (max-width:640px){.wh-side{max-width:none}}
  .whx-logo{display:block;width:132px;height:34px;background:url(/play-preview/img/logo.png) center/contain no-repeat;margin:12px auto 4px;flex:none;margin:0 0 10px}
  </style><div class="wh-wrap"><div class="wh" id="whB" role="grid" aria-label="Word Hunt grid"></div><div class="wh-side"><span class="whx-logo" role="img" aria-label="Relaxtay"></span><div class="wh-meta">${THEMES[theme][0]} · <span id="whT">0:00</span></div>
  <ul class="wh-list" id="whL">${P.words.map(x => `<li data-w="${x.w}">${x.w}</li>`).join('')}</ul>
  <p>Drag from the first letter to the last, or tap the first letter and then the last. ${level === 'easy' ? 'Words run across or down.' : level === 'medium' ? 'Words run across, down and diagonally.' : 'Words run in every direction, even backwards!'}</p>
  <button class="btn sm line" id="whG">Give up</button></div></div>`;
  const B = stage.querySelector('#whB');
  P.g.forEach((ch, i) => { const b = document.createElement('button'); b.textContent = ch; b.dataset.i = i; b.setAttribute('aria-label', `${ch}, row ${Math.floor(i / N) + 1} column ${i % N + 1}`); B.appendChild(b); });
  const C = [...B.children];
  function line(a, b) { const r1 = Math.floor(a / N), c1 = a % N, r2 = Math.floor(b / N), c2 = b % N, dr = r2 - r1, dc = c2 - c1;
    if (a === b) return [a]; if (dr && dc && Math.abs(dr) !== Math.abs(dc)) return null; const L = Math.max(Math.abs(dr), Math.abs(dc)), sr = Math.sign(dr), sc = Math.sign(dc);
    return Array.from({ length: L + 1 }, (_, k) => (r1 + sr * k) * N + c1 + sc * k); }
  function paint() { const sel = new Set(start >= 0 && cur >= 0 ? line(start, cur) || [start] : []);
    C.forEach((b, i) => { const f = [...found.values()].find(x => x.cells.includes(i)); b.className = sel.has(i) ? 'sel' : ''; b.style.background = sel.has(i) ? '' : f ? f.color : ''; b.classList.toggle('anc', i === anchor); }); }
  function status() { if (!done) ctx.status(`${found.size} of ${P.words.length} words found.`); }
  function tryLine(a, b) { const cells = line(a, b); if (!cells || cells.length < 2) return false; const word = cells.map(i => P.g[i]).join(''), rev = [...word].reverse().join('');
    const hit = P.words.find(x => !found.has(x.w) && (x.w === word || x.w === rev) && (x.cells.join() === cells.join() || x.cells.slice().reverse().join() === cells.join()))
      || P.words.find(x => !found.has(x.w) && (x.w === word || (level === 'hard' && x.w === rev)));
    if (!hit) return false; found.set(hit.w, { cells, color: TINT[found.size % TINT.length] }); stage.querySelector(`#whL li[data-w="${hit.w}"]`).classList.add('got');
    if (found.size === P.words.length) { done = true; clearInterval(tick); const secs = Math.round((Date.now() - t0) / 1000); ctx.status(`All ${P.words.length} words found!`);
      setTimeout(() => ctx.win({ text: `You found all ${P.words.length} ${THEMES[theme][0].toLowerCase()} words in ${secs} seconds!`, score: Math.max(1, 900 - secs) }), 450); } else status(); return true; }
  const cellAt = e => { const el = document.elementFromPoint(e.clientX, e.clientY); const t = el && el.closest && el.closest('#whB button'); return t ? +t.dataset.i : -1; };
  // Touch: a small slip of the finger still counts as a tap on the letter it started on; the line only follows the finger once it has moved about half a letter.
  B.addEventListener('pointerdown', e => { if (e.button > 0 || e.isPrimary === false) return; const i = cellAt(e); if (i < 0 || done) return; e.preventDefault(); dragging = true; start = i; cur = i;
    dn = { x: e.clientX, y: e.clientY, w: C[i].getBoundingClientRect().width, far: false }; try { B.setPointerCapture(e.pointerId); } catch (er) {} paint(); });
  B.addEventListener('pointermove', e => { if (!dragging) return; e.preventDefault(); if (dn && !dn.far) { if (Math.hypot(e.clientX - dn.x, e.clientY - dn.y) < dn.w * .5) return; dn.far = true; }
    const i = cellAt(e); if (i >= 0 && i !== cur && line(start, i)) { cur = i; paint(); } });
  B.addEventListener('contextmenu', e => e.preventDefault());
  const up = () => { if (!dragging) return; dragging = false; const a = start, b = cur; start = cur = -1;
    if (a !== b) { anchor = -1; tryLine(a, b); }
    else if (anchor >= 0 && anchor !== a) { const ok = tryLine(anchor, a); anchor = ok ? -1 : a; }
    else anchor = anchor === a ? -1 : a;
    paint(); };
  B.addEventListener('pointerup', up); B.addEventListener('pointercancel', up);
  tick = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); stage.querySelector('#whT').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }, 500);
  stage.querySelector('#whG').onclick = () => { if (done) return; done = true; clearInterval(tick); P.words.forEach((x, k) => { if (!found.has(x.w)) found.set(x.w, { cells: x.cells, color: '#eceff0' }); }); paint();
    ctx.lose({ title: 'You gave up', text: `You found ${P.words.filter(x => stage.querySelector(`#whL li[data-w="${x.w}"]`).classList.contains('got')).length} of ${P.words.length} words.` }); };
  paint(); status();
  stage._wordhunt = { puzzle: P, found };
  const __F2 = __fit2(stage, () => stage.querySelector('.wh'), { max: 760, side: () => stage.querySelector('.wh-side'), skip: ".wh-side>p", css: `.wh-wrap.fit2t{gap:10px} .wh-wrap.fit2t .wh-side{display:flex;flex-direction:column;gap:8px;min-width:0;max-width:none;flex:1 1 100%} .wh-wrap.fit2t .wh-side>*{margin-top:0;margin-bottom:0} .wh-wrap.fit2t .whx-logo{display:none} .wh-wrap.fit2t .wh-side>p{order:9} .wh-wrap.fit2t .wh-list{gap:5px} .wh-wrap.fit2t .wh-list li{padding:4px 9px;font-size:13px}` }); return { destroy() { if (__F2) __F2.off(); done = true; clearInterval(tick); } };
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

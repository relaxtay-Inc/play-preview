// Spell Chase: an original word-hunt game. Trace words through touching letters (any direction) before the timer ends.
// Original letter dice. Win by reaching the target score (set from this board's own word list), or by beating the computer.
const D16 = ['AAEIOT', 'ABDELR', 'ACEILS', 'ADENST', 'AEGMNR', 'BCHLOR', 'CDEOPS', 'EEINRT', 'EFHIRS', 'EGKLNU', 'EHMORT', 'EILNPS', 'GIOTUW', 'HNOSTU', 'ILNRST', 'QKJVWY'];
const D25 = D16.concat(['AEEIOU', 'AEMNRS', 'CEILNT', 'DEGHLS', 'AEORST', 'BLMPRT', 'EINOST', 'AFORSW', 'EEGIRT']);
const PTS = n => n <= 4 ? 1 : n === 5 ? 2 : n === 6 ? 3 : n === 7 ? 5 : 11;
const CFG = { classic: { n: 4, secs: 180, frac: 0.18, max: 28 }, sprint: { n: 4, secs: 90, frac: 0.11, max: 16 }, big: { n: 5, secs: 180, frac: 0.13, max: 40 }, kids: { n: 4, secs: 180, frac: 0.09, max: 12 },
  vsc: { n: 4, secs: 180, cpu: 1 }, vsc5: { n: 5, secs: 180, cpu: 1 } };
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
export function loadWords() {
  if (!globalThis.__rpWords) globalThis.__rpWords = fetch('/play-preview/games/words-en.txt').then(r => { if (!r.ok) throw new Error('words ' + r.status); return r.text(); }).then(t => {
    const L = t.split('\n'), all = new Set(), common = new Set(); let tier = common; for (const w of L) { if (w === '#') { tier = null; continue; } if (!w) continue; all.add(w); if (tier) common.add(w); } return { all, common };
  }).catch(e => { globalThis.__rpWords = null; throw e; });
  return globalThis.__rpWords;
}
export function trieOf(W) {
  if (W.trie) return W.trie; const root = {};
  for (const w of W.all) { let n = root; for (let i = 0; i < w.length; i++) n = n[w[i]] || (n[w[i]] = {}); n.$ = W.common.has(w) ? 1 : 2; }
  return (W.trie = root);
}
export const roll = n => shuffle((n === 5 ? D25 : D16).slice()).map(d => { const f = d[Math.floor(Math.random() * 6)]; return f === 'Q' ? 'qu' : f.toLowerCase(); });
const nbrs = (n, i) => { const r = Math.floor(i / n), c = i % n, o = []; for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) { if (!dr && !dc) continue; const R = r + dr, C = c + dc; if (R >= 0 && C >= 0 && R < n && C < n) o.push(R * n + C); } return o; };
// All words on the grid: Map word -> {path, common}
export function solve(grid, n, W, minLen) {
  const T = trieOf(W), out = new Map(), used = new Uint8Array(n * n), NB = Array.from({ length: n * n }, (_, i) => nbrs(n, i));
  const go = (i, node, word, path) => {
    let nd = node; for (const ch of grid[i]) { nd = nd[ch]; if (!nd) return; }
    const w = word + grid[i]; used[i] = 1; path.push(i);
    if (nd.$ && w.length >= minLen && !out.has(w)) out.set(w, { path: path.slice(), common: nd.$ === 1 });
    for (const j of NB[i]) if (!used[j]) go(j, nd, w, path);
    used[i] = 0; path.pop();
  };
  for (let i = 0; i < n * n; i++) go(i, T, '', []);
  return out;
}
export function mount(stage, ctx) {
  const C = CFG[ctx.variant.id] || CFG.classic, n = C.n, minLen = n === 5 ? 4 : 3, kids = ctx.variant.id === 'kids';
  let grid = roll(n), W = null, sol = null, target = 0, found = new Map(), score = 0, path = [], done = false, started = false, left = C.secs, tick = null, cpu = null, cpuShown = 0, dragMoved = false, down = false, dn = null;
  stage.innerHTML = `<style>
  .sc{display:flex;gap:22px;flex-wrap:wrap;align-items:flex-start}
  .sc-g{width:min(100%,760px,calc(100vh - 290px));min-width:280px;aspect-ratio:1;box-sizing:border-box;-webkit-touch-callout:none;user-select:none;-webkit-user-select:none;container-type:inline-size;display:grid;grid-template-columns:repeat(${n},1fr);gap:${n === 5 ? 8 : 10}px;padding:${n === 5 ? 10 : 12}px;background:linear-gradient(150deg,var(--brand),var(--brand-dd));border-radius:22px;touch-action:none;box-shadow:var(--sh);position:relative}
  .sc-c{border:0;padding:0;border-radius:16%;background:#fff;color:var(--ink);font-weight:800;font-size:clamp(22px,${n === 5 ? 8.6 : 11}cqw,${n === 5 ? 64 : 80}px);touch-action:none;display:grid;place-items:center;text-transform:uppercase;box-shadow:0 3px 0 var(--t200);transition:transform .08s,background .08s;user-select:none;-webkit-user-select:none;line-height:1}
  @media (orientation:portrait) and (min-width:600px){.sc-g{width:min(100%,760px,calc(100vh - 440px))}}
  .sc-c:focus{outline:none}.sc-c *{pointer-events:none}.sc-c small{font-size:.62em;text-transform:none}
  .sc-c.on{background:var(--t100);color:var(--brand-dd);transform:scale(.94)}.sc-c.last{background:var(--brand);color:#fff;box-shadow:0 3px 0 var(--brand-dd)}
  .sc-c.hint{background:#fff;box-shadow:inset 0 0 0 3px #0d1517,0 3px 0 var(--t200)}
  .sc-side{flex:1;min-width:270px;max-width:440px;display:flex;flex-direction:column;gap:12px}
  .sc-top{display:flex;gap:10px}.sc-box{flex:1;border:1.5px solid var(--line);border-radius:16px;padding:8px 12px}.sc-box small{display:block;color:var(--muted);font-weight:700;font-size:12.5px}.sc-box b{font-size:24px;color:var(--brand-dd)}
  .sc-box.warn b{color:var(--win)}
  .sc-bar{height:8px;border-radius:9px;background:var(--t50);overflow:hidden}.sc-bar i{display:block;height:100%;background:var(--brand);width:0;transition:width .25s}
  .sc-word{min-height:52px;border-radius:16px;background:var(--t50);display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:800;letter-spacing:.08em;color:var(--brand-dd);text-transform:uppercase}
  .sc-word.ok{background:var(--t100);color:var(--brand-dd)}.sc-word.bad{background:#ffecec;color:#c4373c}
  .sc-acts{display:flex;gap:8px}.sc-acts .btn{flex:1}
  .sc-list{display:flex;flex-wrap:wrap;gap:6px;max-height:210px;overflow:auto}.sc-list span{background:var(--t50);border-radius:9px;padding:4px 9px;font-weight:700;font-size:14px;text-transform:uppercase;color:var(--ink2)}
  .sc-list span b{color:var(--brand);font-size:11px;margin-left:4px}.sc-list span.cpu{background:#0d1517;color:#fff}.sc-list span.miss{background:#fff;border:1.5px solid var(--line);color:var(--muted)}
  .sc-h{font-weight:800;font-size:14px;color:var(--ink2);margin:4px 0 0}
  .sc-go{position:absolute;inset:0;display:grid;place-items:center;background:rgba(1,75,84,.55);border-radius:22px;backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}
  @media (max-width:700px){.sc{gap:12px}.sc-side{max-width:none;gap:9px}.sc-word{min-height:44px;font-size:22px}.sc-list{max-height:150px}}
  .scx-logo{display:block;width:132px;height:34px;background:url(/play-preview/img/logo.png) left center/contain no-repeat;margin:2px 0 10px;flex:none}
  </style><div class="sc"><div class="sc-g" id="scG" aria-label="Letter grid"></div><div class="sc-side">
<span class="scx-logo" role="img" aria-label="Relaxtay"></span>  <div class="sc-top"><div class="sc-box" id="scT"><small>Time</small><b>${fmt(C.secs)}</b></div><div class="sc-box"><small>Your score</small><b id="scS">0</b></div><div class="sc-box"><small id="scXl">${C.cpu ? 'Relaxtay' : 'Target'}</small><b id="scX">…</b></div></div>
  <div class="sc-bar"><i id="scP"></i></div><div class="sc-word" id="scW" aria-live="polite"></div>
  <div class="sc-acts"><button class="btn sm" id="scE">Enter</button><button class="btn sm line" id="scC">Clear</button><button class="btn sm line" id="scF">Finish</button></div>
  <p class="sc-h" id="scFH">Your words</p><div class="sc-list" id="scL"></div><div id="scM"></div></div></div>`;
  function fmt(s) { return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  const $ = s => stage.querySelector(s), G = $('#scG');
  const word = () => path.map(i => grid[i]).join('');
  function drawGrid() { G.innerHTML = grid.map((l, i) => `<button class="sc-c" data-i="${i}" aria-label="${l.toUpperCase()}">${l === 'qu' ? 'Q<small>u</small>' : l}</button>`).join(''); }
  function drawPath() { [...G.children].forEach((b, i) => { if (!b.dataset) return; const k = path.indexOf(i); b.classList.toggle('on', k >= 0); b.classList.toggle('last', k >= 0 && k === path.length - 1); }); const w = $('#scW'); w.className = 'sc-word'; w.textContent = word(); }
  function flash(t, cls) { const w = $('#scW'); w.textContent = t; w.className = 'sc-word ' + cls; }
  function drawSide() {
    $('#scS').textContent = score; $('#scT').querySelector('b').textContent = fmt(Math.max(0, left)); $('#scT').classList.toggle('warn', left <= 15);
    if (C.cpu) { $('#scX').textContent = cpu ? cpuShown : '…'; $('#scP').style.width = Math.min(100, score / Math.max(1, cpu ? cpu.score : 1) * 100) + '%'; }
    else { $('#scX').textContent = target || '…'; $('#scP').style.width = target ? Math.min(100, score / target * 100) + '%' : '0'; }
    $('#scL').innerHTML = [...found.keys()].reverse().map(w => `<span>${w}<b>${PTS(w.length)}</b></span>`).join('') || `<span class="miss">Words of ${minLen}+ letters</span>`;
  }
  function setup() {
    let tries = 0; const need = n === 5 ? 70 : 35;
    while (true) { sol = solve(grid, n, W, minLen); const nc = [...sol.values()].filter(v => v.common).length; if (nc >= need || ++tries > 40) break; grid = roll(n); }
    drawGrid(); const common = [...sol].filter(([, v]) => v.common), total = common.reduce((s, [w]) => s + PTS(w.length), 0);
    if (C.cpu) { const p = { 3: 0.3, 4: 0.28, 5: 0.22, 6: 0.16 }; const got = common.filter(([w]) => Math.random() < (p[Math.min(6, w.length)] || 0.12)).map(([w]) => w); cpu = { words: shuffle(got), score: got.reduce((s, w) => s + PTS(w.length), 0) }; }
    else target = Math.max(kids ? 5 : 8, Math.min(C.max, Math.round(total * C.frac)));
    started = true; const t0 = Date.now();
    tick = setInterval(() => { left = C.secs - Math.floor((Date.now() - t0) / 1000); if (cpu) { const k = Math.floor(cpu.words.length * Math.min(1, (C.secs - left) / C.secs)); cpuShown = cpu.words.slice(0, k).reduce((s, w) => s + PTS(w.length), 0); } drawSide(); if (left <= 0) end('time'); }, 250);
    drawSide(); ctx.status(C.cpu ? `Beat Relaxtay! ${common.length} common words hide in this grid. Drag or tap touching letters.` : `Reach ${target} points. Drag or tap touching letters (${minLen}+ letters).`);
  }
  function submit() {
    if (done || !started) return; const w = word(); path = []; drawPath(); if (!w) return;
    if (w.length < minLen) return flash(`${minLen}+ letters`, 'bad');
    if (found.has(w)) return flash('Already found', 'bad');
    if (!sol.has(w)) return flash(`${w} · not a word`, 'bad');
    const p = PTS(w.length); found.set(w, p); score += p; flash(`${w} +${p}`, 'ok'); drawSide();
    if (!C.cpu && score >= target && score - p < target) ctx.status(`Target reached! Keep going for a bigger score, or tap Finish.`);
  }
  function end(why) {
    if (done) return; done = true; clearInterval(tick); path = []; drawPath(); ['#scE', '#scC', '#scF'].forEach(k => { $(k).disabled = true; }); $('#scW').textContent = why === 'time' ? 'Time’s up!' : 'Finished';
    if (cpu) cpuShown = cpu.score; drawSide();
    const missed = [...sol].filter(([w, v]) => v.common && !found.has(w)).map(([w]) => w).sort((a, b) => b.length - a.length || a.localeCompare(b));
    const cpuSet = new Set(cpu ? cpu.words : []), longest = missed[0];
    $('#scM').innerHTML = `${cpu ? `<p class="sc-h">Relaxtay’s words (${cpu.words.length})</p><div class="sc-list">${cpu.words.map(w => `<span class="cpu">${w}<b>${PTS(w.length)}</b></span>`).join('')}</div>` : ''}
      <p class="sc-h">Words you missed (${missed.length})${longest ? ' · longest: ' + longest.toUpperCase() : ''}</p><div class="sc-list">${missed.slice(0, 80).map(w => `<span class="miss${cpuSet.has(w) ? ' cpu' : ''}">${w}</span>`).join('')}</div>`;
    const t = why === 'time' ? 'Time’s up' : 'Finished';
    if (cpu) { const c = cpu.score; ctx.status(`${t}. You ${score} – Relaxtay ${c}.`);
      if (score > c) ctx.win({ score, text: `You beat Relaxtay ${score}–${c} with ${found.size} words.` }); else ctx.lose({ title: score === c ? 'Draw' : 'Relaxtay wins', text: `${t}: you scored ${score}, Relaxtay scored ${c}. Your missed words are listed under the grid.` }); }
    else { ctx.status(`${t}. ${score} of ${target} points.`);
      if (score >= target) ctx.win({ score, text: `${score} points (target ${target}) with ${found.size} words.` }); else ctx.lose({ title: 'Out of time', text: `${score} of ${target} points. Your missed words are listed under the grid.` }); }
  }
  // Touch: drag across letters, or tap them one by one (tap the last letter again, or Enter, to send the word).
  const cellAt = (x, y) => { const el = document.elementFromPoint(x, y), b = el && el.closest && el.closest('.sc-c'); if (!b || !G.contains(b)) return -1; const r = b.getBoundingClientRect(), dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height / 2); return dx * dx + dy * dy <= Math.pow(r.width * 0.46, 2) ? +b.dataset.i : -1; };
  const adj = (a, b) => nbrs(n, a).includes(b);
  function addCell(i) { if (i < 0) return false; if (path.length > 1 && path[path.length - 2] === i) { path.pop(); drawPath(); return true; } if (path.includes(i)) return false; if (path.length && !adj(path[path.length - 1], i)) return false; path.push(i); drawPath(); return true; }
  G.addEventListener('pointerdown', e => { if (done || !started) return; const i = cellAt(e.clientX, e.clientY); if (i < 0) return; e.preventDefault(); down = true; dragMoved = false; dn = { x: e.clientX, y: e.clientY, w: G.children[0] ? G.querySelector('.sc-c').getBoundingClientRect().width : 60, far: false };
    if (path.length && path[path.length - 1] === i) { submit(); down = false; return; }
    if (!path.length || path.includes(i) || !adj(path[path.length - 1], i)) { path = []; }
    addCell(i); try { G.setPointerCapture(e.pointerId); } catch (x) { } });
  G.addEventListener('pointermove', e => { if (!down || done) return; e.preventDefault(); if (dn && !dn.far) { if (Math.hypot(e.clientX - dn.x, e.clientY - dn.y) < dn.w * .4) return; dn.far = true; } const i = cellAt(e.clientX, e.clientY); if (i >= 0 && i !== path[path.length - 1]) { if (addCell(i)) dragMoved = true; } });
  const up = () => { if (!down) return; down = false; if (dragMoved && path.length > 1) submit(); };
  G.addEventListener('pointerup', up); G.addEventListener('pointercancel', up);
  $('#scE').addEventListener('click', submit); $('#scC').addEventListener('click', () => { path = []; drawPath(); });
  $('#scF').addEventListener('click', () => { if (started && !done) end('finish'); });
  const key = e => { if (done || !started) return; if (e.key === 'Enter') submit(); else if (e.key === 'Escape') { path = []; drawPath(); } };
  document.addEventListener('keydown', key);
  drawGrid(); drawSide(); ctx.status('Shaking the letters…');
  stage._spellchase = { get grid() { return grid; }, n, get sol() { return sol; }, get found() { return found; }, get target() { return target; }, get cpu() { return cpu; }, get started() { return started; }, solve, PTS };
  loadWords().then(w => { if (done) return; W = w; setup(); }).catch(() => ctx.status('The word list didn’t load. Check the connection and tap New game.'));
  const __F2 = __fit2(stage, () => stage.querySelector('.sc-g'), { max: 760, side: () => stage.querySelector('.sc-side'), skip: ".sc-h,.sc-list", css: `.sc.fit2t{gap:10px} .sc.fit2t .sc-side{display:flex;flex-direction:column;gap:8px;min-width:0;max-width:none;flex:1 1 100%} .sc.fit2t .sc-side>*{margin-top:0;margin-bottom:0} .sc.fit2t .scx-logo{display:none} .sc.fit2t .sc-side>p{order:9} .sc.fit2t .sc-side{gap:7px} .sc.fit2t .sc-box{padding:5px 10px} .sc.fit2t .sc-box b{font-size:20px} .sc.fit2t .sc-word{min-height:42px;font-size:22px}` }); return { destroy() { if (__F2) __F2.off(); done = true; clearInterval(tick); document.removeEventListener('keydown', key); } };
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

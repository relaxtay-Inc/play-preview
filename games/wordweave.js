// Word Weave: an original crossword-tile game. 15x15 board with its own bonus layout, 7-tile rack, a computer opponent
// (Easy plays short common words, Medium plays good common words, Hard plays the best score it finds), pass-and-play for 2.
// Words are checked against /games/words-en.txt (public-domain ENABLE + 12dicts common tier; see words-LICENSE.txt).
const N = 15, CENTER = 112, RACK = 7, BINGO = 40;
const DIST = 'A9B2C3D4E12F2G3H3I8J1K1L4M2N6O8P2Q1R6S5T6U4V2W2X1Y2Z1';
const VAL = { a: 1, b: 3, c: 3, d: 2, e: 1, f: 4, g: 3, h: 3, i: 1, j: 8, k: 5, l: 2, m: 3, n: 1, o: 1, p: 3, q: 9, r: 1, s: 1, t: 1, u: 2, v: 5, w: 4, x: 8, y: 3, z: 9 };
// Original bonus layout, defined on one octant (row <= col <= 7, counted from a corner) and mirrored 8 ways.
const OCT = { TW: [[0, 3]], DW: [[1, 5], [4, 4], [3, 7]], TL: [[0, 0], [2, 2], [5, 6]], DL: [[0, 7], [1, 2], [3, 5], [6, 6]] };
export const BONUS = (() => { const b = Array(N * N).fill(''); for (const k in OCT) for (const [r, c] of OCT[k]) for (const [a, d] of [[r, c], [c, r]]) for (const R of [a, 14 - a]) for (const C of [d, 14 - d]) b[R * N + C] = k; b[CENTER] = 'ST'; return b; })();
const LM = { TL: 3, DL: 2 }, WM = { TW: 3, DW: 2, ST: 2 }, LABEL = { TW: '3W', DW: '2W', TL: '3L', DL: '2L', ST: '★' };
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
export function loadWords() {
  if (!globalThis.__rpWords) globalThis.__rpWords = fetch('/play-preview/games/words-en.txt').then(r => { if (!r.ok) throw new Error('words ' + r.status); return r.text(); }).then(t => {
    const L = t.split('\n'), all = new Set(), common = new Set(); let tier = common; for (const w of L) { if (w === '#') { tier = null; continue; } if (!w) continue; all.add(w); if (tier) common.add(w); } return { all, common };
  }).catch(e => { globalThis.__rpWords = null; throw e; });
  return globalThis.__rpWords;
}
export function trieOf(W) {   // letters -> node; node.$ = 1 common word, 2 other valid word
  if (W.trie) return W.trie; const root = {};
  for (const w of W.all) { let n = root; for (let i = 0; i < w.length; i++) n = n[w[i]] || (n[w[i]] = {}); n.$ = W.common.has(w) ? 1 : 2; }
  return (W.trie = root);
}
const LET = 'abcdefghijklmnopqrstuvwxyz';
// Score and check a set of placed tiles [{i, l}] on board B (array of letters or ''). Returns {ok, err, words, score}.
export function evaluate(B, placed, dict) {
  if (!placed.length) return { ok: false, err: 'Place some tiles first.' };
  const G = B.slice(), P = new Set(); for (const t of placed) { if (G[t.i]) return { ok: false, err: 'That square is taken.' }; G[t.i] = t.l; P.add(t.i); }
  const rows = new Set(placed.map(t => Math.floor(t.i / N))), cols = new Set(placed.map(t => t.i % N));
  if (rows.size > 1 && cols.size > 1) return { ok: false, err: 'Tiles must be in one row or one column.' };
  const first = B.every(x => !x);
  if (first && !P.has(CENTER)) return { ok: false, err: 'The first word must cover the ★ in the middle.' };
  const wordAt = (i, d) => { const step = d ? N : 1, rc = j => d ? Math.floor(j / N) : j % N; let s = i; while (rc(s) > 0 && G[s - step]) s -= step; const cells = []; let j = s; while (true) { cells.push(j); if (rc(j) === N - 1 || !G[j + step]) break; j += step; } return cells; };
  let dir = rows.size === 1 && placed.length > 1 ? 0 : cols.size === 1 && placed.length > 1 ? 1 : (wordAt(placed[0].i, 0).length > 1 ? 0 : 1);
  const main = wordAt(placed[0].i, dir); for (const t of placed) if (!main.includes(t.i)) return { ok: false, err: 'Leave no gaps between your tiles.' };
  const words = []; if (main.length > 1) words.push(main);
  for (const t of placed) { const w = wordAt(t.i, 1 - dir); if (w.length > 1) words.push(w); }
  if (!words.length) return { ok: false, err: 'A word needs at least two letters.' };
  if (!first && !words.some(w => w.some(j => !P.has(j)))) return { ok: false, err: 'Your word must join the tiles already on the board.' };
  let score = 0; const out = [];
  for (const w of words) { const s = w.map(j => G[j]).join(''); if (!dict.has(s)) return { ok: false, err: `“${s.toUpperCase()}” isn’t in the word list.`, bad: s };
    let sum = 0, m = 1; for (const j of w) { const v = VAL[G[j]]; if (P.has(j)) { sum += v * (LM[BONUS[j]] || 1); m *= WM[BONUS[j]] || 1; } else sum += v; } score += sum * m; out.push({ word: s, pts: sum * m }); }
  if (placed.length === RACK) score += BINGO;
  return { ok: true, words: out, score, dir, bingo: placed.length === RACK };
}
// Every legal play for a rack. tier 1 = common words only for the main word; maxLen limits the main word.
export function genMoves(B, rack, W, tier = 2, maxLen = 15) {
  const T = trieOf(W), all = W.all, moves = [], first = B.every(x => !x), cnt = new Int8Array(26); for (const l of rack) cnt[l.charCodeAt(0) - 97]++;
  for (let dir = 0; dir < 2; dir++) {
    const idx = dir ? (ln, p) => p * N + ln : (ln, p) => ln * N + p, pstep = dir ? 1 : N;   // perpendicular step
    const cm = new Int32Array(N * N).fill(-1), cs = new Int32Array(N * N), ch = new Uint8Array(N * N), anch = new Uint8Array(N * N);
    for (let i = 0; i < N * N; i++) { if (B[i]) continue; const prc = dir ? i % N : Math.floor(i / N); let a = '', b = '', j = i, k = prc;
      while (k > 0 && B[j - pstep]) { j -= pstep; k--; a = B[j] + a; } j = i; k = prc; while (k < N - 1 && B[j + pstep]) { j += pstep; k++; b += B[j]; }
      const r = Math.floor(i / N), c = i % N; anch[i] = (r > 0 && B[i - N]) || (r < N - 1 && B[i + N]) || (c > 0 && B[i - 1]) || (c < N - 1 && B[i + 1]) ? 1 : 0;
      if (a || b) { ch[i] = 1; let m = 0, s = 0; for (const x of a + b) s += VAL[x]; for (let q = 0; q < 26; q++) if (all.has(a + LET[q] + b)) m |= 1 << q; cm[i] = m; cs[i] = s; } }
    if (first) anch[CENTER] = 1;
    for (let ln = 0; ln < N; ln++) {
      for (let s = 0; s < N; s++) {
        if (s > 0 && B[idx(ln, s - 1)]) continue;
        let ok = false; for (let p = s, used = 0; p < N && used <= rack.length; p++) { const i = idx(ln, p); if (B[i] || anch[i]) { if (anch[i] || B[i]) { ok = true; break; } } if (!B[i]) used++; } if (!ok) continue;
        const placed = [];
        (function ext(p, node, len, sum, wm, cross, touched) {
          const i = p < N ? idx(ln, p) : -1;
          if (i >= 0 && B[i]) { const l = B[i], nx = node[l]; if (nx) ext(p + 1, nx, len + 1, sum + VAL[l], wm, cross, true); return; }
          if (placed.length && len >= 2 && node.$ && node.$ <= tier && touched && len <= maxLen) moves.push({ tiles: placed.slice(), score: sum * wm + cross + (placed.length === RACK ? BINGO : 0), len, dir });
          if (i < 0) return;
          for (let q = 0; q < 26; q++) { if (!cnt[q]) continue; const l = LET[q], nx = node[l]; if (!nx || !(cm[i] & (1 << q))) continue;
            const lv = VAL[l] * (LM[BONUS[i]] || 1), w2 = WM[BONUS[i]] || 1; cnt[q]--; placed.push({ i, l });
            ext(p + 1, nx, len + 1, sum + lv, wm * w2, cross + (ch[i] ? (cs[i] + lv) * w2 : 0), touched || !!ch[i] || anch[i] === 1 && first);
            placed.pop(); cnt[q]++; }
        })(s, T, 0, 0, 1, 0, false);
      }
    }
  }
  return moves;
}
export function pickMove(B, rack, W, level) {
  if (level === 'easy') { const m = genMoves(B, rack, W, 1, 4).sort((a, b) => a.score - b.score); return m.length ? m[Math.floor(Math.random() * Math.ceil(m.length * 0.6))] : null; }
  if (level === 'medium') { const m = genMoves(B, rack, W, 1).sort((a, b) => b.score - a.score); return m.length ? m[Math.floor(Math.random() * Math.max(1, Math.ceil(m.length * 0.15)))] : null; }
  let best = null; for (const m of genMoves(B, rack, W, 2)) if (!best || m.score > best.score) best = m; return best;
}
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
  if (ctx.variant.friend) { let F = null, dead = false; import('./wordweave-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, { BONUS, evaluate, loadWords, tapUp, fit: __fit2, VAL }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-board3-wordweave: Play on 2+ devices (wordweave-friend.js)
  const vid = ctx.variant.id, pass = vid === 'pass', target = vid === 'quick' ? 150 : 0, level = vid === 'quick' ? 'medium' : vid;
  const bag = shuffle([...DIST.matchAll(/([A-Z])(\d+)/g)].flatMap(([, l, n]) => Array(+n).fill(l.toLowerCase())));
  const P = [{ name: pass ? 'Player 1' : 'You', cpu: false, rack: [], score: 0 }, { name: pass ? 'Player 2' : 'Relaxtay', cpu: !pass, rack: [], score: 0 }];
  const PD = ['Player 1', 'Player 2'], PN = PD.slice(), PNW = (i, c) => PN[i] === PD[i] ? PN[i] : PN[i] + ' (' + c + ')', NMT = (i, n) => '<span data-pname="' + i + '" class="nm-tag" role="button" aria-label="Change player names"><span class="nm-t">' + n + '</span><svg class="nm-pen" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25zm17.7-10.2a1 1 0 0 0 0-1.42l-2.34-2.33a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg></span>'; let NMC = null;
  const fill = p => { while (p.rack.length < RACK && bag.length) p.rack.push(bag.pop()); }; P.forEach(fill);
  const B = Array(N * N).fill(''); let cur = 0, pend = [], sel = -1, swapMode = false, swapSel = new Set(), scoreless = 0, done = false, last = [], W = null, busy = false, hidden = pass, timers = [], log = [];
  stage.innerHTML = `<style>
  .ww{display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start;justify-content:center}.ww-board button *,.ww-tile *{pointer-events:none}
  .ww-bw{position:relative;width:min(100%,calc(100vh - 250px));min-width:300px;flex:none}@media (orientation:portrait){.ww-bw{width:min(100%,900px,max(300px,calc(100vh - 470px)))}.ww-side{max-width:min(100%,900px,max(300px,calc(100vh - 470px)))!important;flex-basis:100%}}.ww-vp{width:100%;border-radius:14px;-webkit-overflow-scrolling:touch}.ww-vp.zoom{aspect-ratio:1;overflow:auto;overscroll-behavior:contain;box-shadow:var(--sh);background:var(--brand-dd)}.ww-board{container-type:inline-size;width:100%;aspect-ratio:1;display:grid;grid-template-columns:repeat(15,1fr);gap:2px;padding:4px;background:var(--brand-dd);border-radius:14px;box-shadow:var(--sh);box-sizing:border-box;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.ww-vp.zoom .ww-board{width:600px;max-width:none;box-shadow:none}.ww-vp.zoom .ww-board,.ww-vp.zoom .ww-board button{touch-action:pan-x pan-y}.ww-zbar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:6px;font-size:12.5px;font-weight:700;color:var(--muted)}.ww-zbar[hidden]{display:none}.ww-zm{min-width:44px;height:40px;border-radius:20px;border:1.5px solid var(--line);background:#fff;color:var(--brand-dd);font:800 13px Manrope,sans-serif;padding:0 14px;-webkit-tap-highlight-color:transparent}.ww-board button.tdov{box-shadow:inset 0 0 0 3px #017785!important;background:#d9eef0}.ww-ghost{position:fixed;left:0;top:0;pointer-events:none;z-index:90;will-change:transform;filter:drop-shadow(0 8px 10px rgba(0,0,0,.35))}
  .ww-board button{border:0;padding:0;min-width:0;min-height:0;border-radius:3px;touch-action:none;-webkit-tap-highlight-color:transparent;background:#f4f9fa;color:var(--brand-d);font-size:2.6cqw;font-weight:800;position:relative;display:grid;place-items:center;line-height:1}
  .ww-board .TW{background:var(--brand);color:#fff}.ww-board .DW{background:var(--t200);color:var(--brand-dd)}.ww-board .TL{background:#0d1517;color:#fff}.ww-board .DL{background:#e4e8e9;color:#0d1517}.ww-board .ST{background:var(--t200);color:var(--brand-dd);font-size:4cqw}
  .ww-t{background:#fff!important;color:var(--ink)!important;box-shadow:inset 0 -2px 0 rgba(1,75,84,.18),0 1px 1px rgba(0,0,0,.15);font-size:4.1cqw!important;text-transform:uppercase}
  .ww-t sub,.ww-tile sub{position:absolute;right:9%;bottom:6%;font-size:.42em;font-weight:800;color:var(--muted)}
  .ww-t.pend{background:#e3f6f3!important;box-shadow:inset 0 0 0 2px var(--brand)!important}.ww-t.last{background:#eef7f8!important}
  .ww-side{flex:1;min-width:280px;max-width:470px;display:flex;flex-direction:column;gap:12px}
  .ww-scores{display:flex;gap:10px}.ww-sc{flex:1;border:1.5px solid var(--line);border-radius:16px;padding:9px 12px}.ww-sc.on{border-color:var(--brand);box-shadow:0 0 0 2px var(--t200)}
  .ww-sc small{display:block;color:var(--muted);font-weight:700;font-size:12.5px}.ww-sc b{font-size:24px;color:var(--brand-dd)}
  .ww-rack{display:flex;gap:6px;justify-content:center;background:var(--t50);border-radius:16px;padding:10px;min-height:68px;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.ww-tile{-webkit-tap-highlight-color:transparent;touch-action:none}.ww-tile.tdsrc{opacity:.35}
  .ww-tile{width:min(13vw,52px);aspect-ratio:1;border-radius:9px;border:0;background:#fff;color:var(--ink);font-size:min(7vw,27px);font-weight:800;text-transform:uppercase;position:relative;box-shadow:0 2px 0 var(--t200),0 2px 6px rgba(1,75,84,.15);padding:0}
  .ww-tile.sel{background:var(--brand);color:#fff;transform:translateY(-4px)}.ww-tile.sel sub{color:#d9eef0}.ww-tile.sw{outline:3px solid #0d1517}
  .ww-tile.gone{background:transparent;box-shadow:inset 0 0 0 2px var(--t200);color:transparent}.ww-tile.gone sub{display:none}.ww-rack.cover .ww-tile{visibility:hidden}
  .ww-acts{display:grid;grid-template-columns:repeat(5,1fr);gap:7px}.ww-acts .btn{padding-left:4px;padding-right:4px;min-width:0}
  .ww-info{color:var(--muted);font-weight:700;font-size:13.5px;margin:0}.ww-log{font-size:14px;color:var(--ink2);font-weight:600;margin:0;min-height:20px}
  .ww-leg{display:flex;gap:6px 14px;flex-wrap:wrap;font-size:12px;font-weight:700;color:var(--muted)}.ww-leg i{display:inline-block;width:12px;height:12px;border-radius:3px;vertical-align:-2px;margin-right:4px}
  .ww-hand{position:absolute;inset:0;background:rgba(255,255,255,.93);display:grid;place-items:center;z-index:5;border-radius:16px;text-align:center}.ww-hand h3{font-size:26px;color:var(--brand-dd);margin-bottom:12px}
  @media (max-width:700px){.ww{gap:12px}.ww-side{max-width:none;gap:10px}.ww-sc{padding:6px 12px;display:flex;align-items:baseline;justify-content:space-between}.ww-sc b{font-size:21px}}
  .wwx-logo{display:block;width:132px;height:34px;background:url(/play-preview/img/logo.png) left center/contain no-repeat;margin:2px 0 10px;flex:none}
  </style><div class="ww"><div class="ww-bw"><div class="ww-vp" id="wwV"><div class="ww-board" id="wwB" aria-label="Word Weave board"></div></div><div class="ww-zbar" id="wwZB" hidden><span>Swipe the board to move around</span><button class="ww-zm" id="wwZ">Zoom in</button></div></div><div class="ww-side">
<span class="wwx-logo" role="img" aria-label="Relaxtay"></span>  <div class="ww-scores" id="wwS"></div><div class="ww-rack" id="wwR" aria-label="Your tiles"></div>
  <div class="ww-acts"><button class="btn sm line" id="wwSh">Shuffle</button><button class="btn sm line" id="wwRc">Recall</button><button class="btn sm line" id="wwSw">Swap</button><button class="btn sm line" id="wwPa">Pass</button><button class="btn sm" id="wwPl">Play</button></div>
  <p class="ww-log" id="wwL"></p><p class="ww-info" id="wwI"></p>
  <div class="ww-leg"><span><i style="background:var(--brand)"></i>3W&nbsp;Triple word</span><span><i style="background:var(--t200)"></i>2W&nbsp;Double word</span><span><i style="background:#0d1517"></i>3L&nbsp;Triple letter</span><span><i style="background:#e4e8e9"></i>2L&nbsp;Double letter</span><span>★ start · all 7 tiles +40</span></div></div></div>`;
  const $ = s => stage.querySelector(s), BE = $('#wwB'), RE = $('#wwR');
  for (let i = 0; i < N * N; i++) { const b = document.createElement('button'); b.dataset.i = i; b.setAttribute('aria-label', `Row ${Math.floor(i / N) + 1} column ${i % N + 1}`); BE.appendChild(b); }
  const me = () => P[cur], pendAt = i => pend.find(t => t.i === i), rackUsed = ri => pend.some(t => t.ri === ri);
  const tileHTML = l => `${l}<sub>${VAL[l]}</sub>`;
  function draw() {
    [...BE.children].forEach((b, i) => { const pt = pendAt(i), l = B[i] || (pt && pt.l); const k = BONUS[i];
      b.className = l ? 'ww-t' + (pt ? ' pend' : '') + (last.includes(i) ? ' last' : '') : k; b.innerHTML = l ? tileHTML(l) : (LABEL[k] || ''); });
    const p = me(), showRack = !p.cpu && !hidden;
    RE.innerHTML = (pass || !p.cpu ? p.rack : P[0].rack).map((l, ri) => `<button class="ww-tile${ri === sel ? ' sel' : ''}${rackUsed(ri) ? ' gone' : ''}${swapSel.has(ri) ? ' sw' : ''}" data-ri="${ri}" data-l="${l}" aria-label="Tile ${l.toUpperCase()}">${tileHTML(l)}</button>`).join('');
    RE.classList.toggle('cover', pass && hidden);
    $('#wwS').innerHTML = P.map((q, k) => `<div class="ww-sc ${k === cur && !done ? 'on' : ''}"><small>${pass ? NMT(k, q.name) : q.name}${target ? ' · to ' + target : ''}</small><b>${q.score}</b></div>`).join('');
    const ev = W && pend.length ? evaluate(B, pend, W.all) : null, can = showRack && !busy && !done && W;
    $('#wwPl').textContent = swapMode ? 'Play' : ev && ev.ok ? `Play ${ev.score}` : 'Play'; $('#wwPl').disabled = !can || swapMode || !pend.length;
    $('#wwSw').textContent = swapMode ? (swapSel.size ? `Swap ${swapSel.size}` : 'Cancel') : 'Swap'; $('#wwSw').disabled = !can || bag.length < RACK;
    ['#wwSh', '#wwRc', '#wwPa'].forEach(s => { $(s).disabled = !showRack || busy || done; });
    $('#wwI').textContent = `${bag.length} tiles in the bag${!W ? ' · loading the word list…' : ''}`;
    $('#wwL').textContent = log.slice(-2).join('  ·  ');
  }
  function say() { if (done) return; const p = me();
    if (p.cpu) ctx.status('Relaxtay is thinking…');
    else if (swapMode) ctx.status('Tap the tiles to swap, then tap Swap.');
    else if (!W) ctx.status('Loading the word list…');
    else ctx.status(`${pass ? p.name + ': ' : ''}${B.every(x => !x) ? 'Make the first word across the ★.' : 'Tap a tile, then a square.'}`); }
  function handoff() {
    if (!pass || done) return; hidden = true; const o = document.createElement('div'); o.className = 'ww-hand'; o.innerHTML = `<div><h3>${me().name}’s turn</h3><p>Pass the screen, then tap to see your tiles.</p><button class="btn" id="wwGo">Show my tiles</button></div>`;
    stage.querySelector('.ww-side').style.position = 'relative'; stage.querySelector('.ww-side').appendChild(o); o.querySelector('#wwGo').addEventListener('click', () => { hidden = false; o.remove(); draw(); say(); });
  }
  function finish(reason) {
    done = true; let out = P.findIndex(p => !p.rack.length);
    if (reason === 'out' && out >= 0) { const other = P[1 - out], v = other.rack.reduce((s, l) => s + VAL[l], 0); P[out].score += v; other.score -= v; }
    else if (reason === 'passes') P.forEach(p => { p.score -= p.rack.reduce((s, l) => s + VAL[l], 0); });
    draw(); const [a, b] = [P[0].score, P[1].score], why = reason === 'target' ? `first to ${target}` : reason === 'passes' ? 'both players passed twice' : 'the tiles ran out';
    const longest = log.length; void longest;
    if (pass) { if (a === b) ctx.lose({ title: 'Draw', text: `${a}–${b}. Game over: ${why}.` }); else ctx.win({ title: P[a > b ? 0 : 1].name + ' won!', text: `${P[a > b ? 0 : 1].name} wins ${Math.max(a, b)}–${Math.min(a, b)} (${why}).`, score: Math.max(a, b) }); ctx.status('Game over.'); return; }
    if (a > b) { ctx.status(`You win ${a}–${b}!`); ctx.win({ text: `You won ${a}–${b} (${why}).`, score: a }); }
    else { ctx.status(a === b ? `Draw, ${a}–${b}.` : `Relaxtay wins ${b}–${a}.`); ctx.lose(a === b ? { title: 'Draw', text: `${a}–${b}. Game over: ${why}.` } : { title: 'Relaxtay wins', text: `${b}–${a}. Game over: ${why}.` }); }
  }
  function commit(tiles, who) {
    const ev = evaluate(B, tiles, W.all); if (!ev.ok) return ev;
    for (const t of tiles) B[t.i] = t.l; last = tiles.map(t => t.i);
    const p = P[cur]; for (const t of tiles) { const k = p.rack.indexOf(t.l); if (k >= 0) p.rack.splice(k, 1); }
    p.score += ev.score; fill(p); scoreless = 0;
    log.push(`${who} played ${ev.words.map(w => w.word.toUpperCase()).join(', ')} for ${ev.score}${ev.bingo ? ' (all 7 tiles, +' + BINGO + ')' : ''}`);
    return ev;
  }
  function next() {
    pend = []; sel = -1; swapMode = false; swapSel.clear();
    if (target && P.some(p => p.score >= target)) return finish('target');
    if (P.some(p => !p.rack.length) && !bag.length) return finish('out');
    if (scoreless >= 4) return finish('passes');
    cur = 1 - cur; draw(); say();
    if (me().cpu) { busy = true; draw(); timers.push(setTimeout(cpuTurn, 450)); } else handoff();
  }
  function cpuTurn() {
    if (done) return; const p = me(), t0 = performance.now(); const m = pickMove(B, p.rack, W, level); busy = false;
    if (m) { commit(m.tiles, 'Relaxtay'); }
    else if (bag.length >= RACK) { const k = Math.min(RACK, p.rack.length); const out = p.rack.splice(0, k); bag.push(...out); shuffle(bag); fill(p); scoreless++; log.push('Relaxtay swapped ' + k + ' tiles'); }
    else { scoreless++; log.push('Relaxtay passed'); }
    stage._wordweave.lastCpuMs = Math.round(performance.now() - t0); next();
  }
  function boardTap(b) { if (!b || done || busy || me().cpu || hidden || swapMode) return; const i = +b.dataset.i;
    const pt = pendAt(i); if (pt) { pend = pend.filter(t => t !== pt); draw(); return; }
    if (B[i]) return; if (sel < 0) { const free = me().rack.findIndex((_, ri) => !rackUsed(ri)); if (free < 0) return; ctx.status('Pick a tile first, then the square.'); return; }
    pend.push({ i, l: me().rack[sel], ri: sel }); sel = -1; draw(); const ev = W && evaluate(B, pend, W.all); ctx.status(ev && ev.ok ? `${ev.words.map(w => w.word.toUpperCase()).join(', ')} · ${ev.score} points. Tap Play.` : 'Keep going, or tap a placed tile to take it back.'); }
  BE.addEventListener('click', e => boardTap(e.target.closest('button[data-i]')));
  tapUp(BE, 'button[data-i]', (e, b) => boardTap(b));
  RE.addEventListener('click', e => { if (e.detail !== 0) return; const b = e.target.closest('button'); if (!b || done || busy || me().cpu || hidden) return; const ri = +b.dataset.ri;
    if (swapMode) { swapSel.has(ri) ? swapSel.delete(ri) : swapSel.add(ri); draw(); return; }
    if (rackUsed(ri)) return; sel = sel === ri ? -1 : ri; draw(); });

  // Touch: a rack tile is picked up on the first touch (tap it again to put it back) and can be dragged straight onto a square.
  // On a phone the 15x15 squares are about 21 px, so the board opens zoomed in (about 38 px squares) and scrolls; "Whole board" zooms out.
  const VP = $('#wwV'), ZB = $('#wwZ'), ZBAR = $('#wwZB'); let zoom = false, dg = null;
  function setZoom(z, focus) {
    zoom = z; VP.classList.toggle('zoom', z); BE.style.touchAction = z ? 'pan-x pan-y' : 'none'; ZB.textContent = z ? 'Whole board' : 'Zoom in'; ZBAR.firstChild.textContent = z ? 'Swipe the board to move around' : 'Tap Zoom in for bigger squares';
    if (z) { const f = focus != null ? focus : last.length ? last[0] : CENTER, cb = BE.children[f]; if (cb) { VP.scrollLeft = cb.offsetLeft - VP.clientWidth / 2 + cb.offsetWidth / 2; VP.scrollTop = cb.offsetTop - VP.clientHeight / 2 + cb.offsetHeight / 2; } }
  }
  const fitCell = () => (VP.clientWidth || stage.clientWidth) / N;
  if (fitCell() < 34) { ZBAR.hidden = false; setZoom(true); }
  ZB.addEventListener('click', () => setZoom(!zoom));
  const cellAt = (x, y) => { const t = document.elementFromPoint(x, y), c = t && t.closest && t.closest('button[data-i]'); return c && BE.contains(c) ? c : null; };
  const dgMove = e => { if (!dg || e.pointerId !== dg.id) return; e.preventDefault(); const dx = e.clientX - dg.x, dy = e.clientY - dg.y;
    if (!dg.moved && dx * dx + dy * dy > 100) { dg.moved = true; const src = RE.querySelector(`[data-ri="${dg.ri}"]`), r = src ? src.getBoundingClientRect() : { width: 44, height: 44 };
      dg.g = document.createElement('div'); dg.g.className = 'ww-ghost'; dg.g.innerHTML = `<div class="ww-tile sel" style="width:${r.width}px;height:${r.height}px;display:grid;place-items:center;transform:none">${tileHTML(dg.l)}</div>`; stage.appendChild(dg.g); src && src.classList.add('tdsrc'); }
    if (!dg.g) return; const w = dg.g.offsetWidth, h = dg.g.offsetHeight; dg.g.style.transform = `translate(${e.clientX - w / 2}px,${e.clientY - h * (e.pointerType === 'mouse' ? .5 : 1.3)}px) scale(1.1)`;
    const c = cellAt(e.clientX, e.clientY), ok = c && !B[+c.dataset.i] && !pendAt(+c.dataset.i) ? c : null; if (ok !== dg.ov) { dg.ov && dg.ov.classList.remove('tdov'); dg.ov = ok; ok && ok.classList.add('tdov'); }
    // Zoomed: holding the tile at the edge of the board for a moment pans it (a quick drop near the edge lands where you let go).
    if (zoom) { const v = VP.getBoundingClientRect(), m = 30, x = e.clientX, y = e.clientY, inside = x > v.left - 20 && x < v.right + 20 && y > v.top - 20 && y < v.bottom + 20;
      const sx = inside ? (x < v.left + m ? -1 : x > v.right - m ? 1 : 0) : 0, sy = inside ? (y < v.top + m ? -1 : y > v.bottom - m ? 1 : 0) : 0; dg.lx = x; dg.ly = y;
      if (!sx && !sy) { dg.edge = 0; } else if (!dg.edge) { dg.edge = Date.now(); }
      dg.sx = sx; dg.sy = sy; if (dg.edge && !dg.edgeT) { const d0 = dg; d0.edgeT = setInterval(() => { if (dg !== d0 || !d0.edge) { clearInterval(d0.edgeT); d0.edgeT = 0; return; } if (Date.now() - d0.edge < 350) return;
        VP.scrollLeft += d0.sx * 12; VP.scrollTop += d0.sy * 12; const c2 = cellAt(d0.lx, d0.ly), ok2 = c2 && !B[+c2.dataset.i] && !pendAt(+c2.dataset.i) ? c2 : null; if (ok2 !== d0.ov) { d0.ov && d0.ov.classList.remove('tdov'); d0.ov = ok2; ok2 && ok2.classList.add('tdov'); } }, 30); } } };
  const dgUp = e => { if (!dg || e.pointerId !== dg.id) return; const d = dg; dg = null; if (d.edgeT) { clearInterval(d.edgeT); d.edgeT = 0; } window.removeEventListener('pointermove', dgMove); window.removeEventListener('pointerup', dgUp); window.removeEventListener('pointercancel', dgUp);
    d.g && d.g.remove(); d.ov && d.ov.classList.remove('tdov'); RE.querySelectorAll('.tdsrc').forEach(x => x.classList.remove('tdsrc')); if (e.type === 'pointercancel' || d.swap) return;
    if (d.moved) { const c = cellAt(e.clientX, e.clientY); if (c && sel === d.ri) boardTap(c); return; }   // dropped off the board: the tile stays picked up
    if (d.was && sel === d.ri) { sel = -1; draw(); say(); } };
  RE.addEventListener('pointerdown', e => { if (e.button > 0 || dg || e.isPrimary === false) return; const b = e.target.closest && e.target.closest('button[data-ri]'); if (!b || !RE.contains(b)) return;
    e.preventDefault(); if (done || busy || me().cpu || hidden) return; const ri = +b.dataset.ri;
    dg = { id: e.pointerId, ri, l: me().rack[ri], x: e.clientX, y: e.clientY, was: sel === ri, moved: false, g: null, ov: null, swap: swapMode };
    window.addEventListener('pointermove', dgMove, { passive: false }); window.addEventListener('pointerup', dgUp); window.addEventListener('pointercancel', dgUp);
    if (swapMode) { dg.moved = true; dg.x = -1e9; swapSel.has(ri) ? swapSel.delete(ri) : swapSel.add(ri); draw(); return; }
    if (rackUsed(ri)) { dg = null; window.removeEventListener('pointermove', dgMove); window.removeEventListener('pointerup', dgUp); window.removeEventListener('pointercancel', dgUp); return; }
    if (!dg.was) { sel = ri; draw(); ctx.status(zoom ? 'Tap a square, or drag the tile there. Swipe the board to scroll.' : 'Tap a square, or drag the tile there.'); } });
  RE.addEventListener('contextmenu', e => e.preventDefault());
  $('#wwSh').addEventListener('click', () => { if (busy || done) return; pend = []; sel = -1; shuffle(me().rack); draw(); say(); });
  $('#wwRc').addEventListener('click', () => { pend = []; sel = -1; swapMode = false; swapSel.clear(); draw(); say(); });
  $('#wwSw').addEventListener('click', () => { if (busy || done) return;
    if (!swapMode) { pend = []; sel = -1; swapMode = true; draw(); say(); return; }
    if (!swapSel.size) { swapMode = false; draw(); say(); return; }
    const p = me(), out = [...swapSel].sort((a, b) => b - a).map(ri => p.rack.splice(ri, 1)[0]); fill(p); bag.push(...out); shuffle(bag); scoreless++; log.push(`${p.name} swapped ${out.length} tile${out.length > 1 ? 's' : ''}`); next(); });
  $('#wwPa').addEventListener('click', () => { if (busy || done) return; scoreless++; log.push(me().name + ' passed'); next(); });
  // Touch: Shuffle/Recall/Swap/Pass/Play act on the first touch too (a small slip still counts).
  { const A = stage.querySelector('.ww-acts'); tapUp(A, 'button', (e, b) => b.click()); A.style.touchAction = 'manipulation'; }
  $('#wwPl').addEventListener('click', () => { if (busy || done || !W || !pend.length) return; const ev = commit(pend.map(t => ({ i: t.i, l: t.l })), me().name); if (!ev.ok) { ctx.status(ev.err); return; } next(); });
  if (pass) import('../names.js' + new URL(import.meta.url).search).then(m => { if (done) return; NMC = m.players(stage, { game: 'wordweave', variant: ctx.variant.id, seats: [{ name: 'Player 1', color: '#017785', label: 'Player 1' }, { name: 'Player 2', color: '#0d1517', label: 'Player 2' }],
    onNames: n => { n.forEach((x, i) => { PN[i] = x; }); m.paint(stage, PN); P[0].name = PN[0]; P[1].name = PN[1]; if (done) return; const hh = stage.querySelector('.ww-hand h3'); if (hh) hh.textContent = me().name + '’s turn'; draw(); say(); } }); }).catch(e => console.error(e));
  stage._wordweave = { get state() { return { B, P, cur, bag, done, pend, scoreless, busy, hidden }; }, evaluate, genMoves, pickMove, BONUS, VAL, get W() { return W; },
    best: () => W ? pickMove(B, me().rack, W, 'hard') : null, ready: null, lastCpuMs: 0 };
  draw(); say(); if (pass) handoff();
  stage._wordweave.ready = loadWords().then(w => { if (done) return; W = w; const idle = window.requestIdleCallback || (f => setTimeout(f, 30)); idle(() => { trieOf(W); }); draw(); say(); })
    .catch(() => { ctx.status('The word list didn’t load. Check the connection and tap New game.'); });
  const __F2 = __fit2(stage, () => stage.querySelector('.ww-bw'), { max: 900, side: () => stage.querySelector('.ww-side'), skip: null, css: `.ww.fit2t{gap:10px} .ww.fit2t .ww-side{display:flex;flex-direction:column;gap:8px;min-width:0;max-width:none;flex:1 1 100%} .ww.fit2t .ww-side>*{margin-top:0;margin-bottom:0} .ww.fit2t .wwx-logo{display:none} .ww.fit2t .ww-sc{padding:5px 10px} .ww.fit2t .ww-sc b{font-size:20px} .ww.fit2t .ww-rack{padding:6px;min-height:0} .ww.fit2t .ww-leg{font-size:11px;gap:3px 10px} .ww.fit2t .ww-log:empty{display:none} .ww.fit2t .ww-leg{display:none} .ww.fit2t .ww-side{gap:7px}` }); return { destroy() { if (__F2) __F2.off(); done = true; if (NMC) NMC.destroy(); timers.forEach(clearTimeout); dg && dg.g && dg.g.remove(); dg = null; window.removeEventListener('pointermove', dgMove); window.removeEventListener('pointerup', dgUp); window.removeEventListener('pointercancel', dgUp); } };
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

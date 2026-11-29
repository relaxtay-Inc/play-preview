// Jigsaw for Relaxtay Play: real Relaxtay house photos cut into 9 to 64 interlocking pieces. Drag a piece to its spot (it snaps),
// or tap a piece and then tap where it goes. Photos: /img/jigsaw/index.json (real listing photos of the houses, resized).
// Nov 8 2026 (jigsaw2): photo sets (houses, pools, hot tubs, game rooms, kitchens, living rooms, bedrooms, views, all mixed),
// 9/16/36/64 pieces and a 'No picture' mode (ghost 0) for every set. Each choice is its own catalog variant: <set><pieces>[n].
const KNOB = [[0, 0], [.34, 0], 'C', [.40, 0], [.42, -.04], [.40, -.08], 'C', [.36, -.16], [.42, -.22], [.5, -.22], 'C', [.58, -.22], [.64, -.16], [.60, -.08], 'C', [.58, -.04], [.60, 0], [.66, 0], [1, 0]];
function bez(p0, p1, p2, p3, n, out) { for (let i = 1; i <= n; i++) { const t = i / n, a = (1 - t) ** 3, b = 3 * (1 - t) ** 2 * t, c = 3 * (1 - t) * t * t, d = t ** 3; out.push([a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]]); } }
function knobPts() { const out = [[0, 0], [.34, 0]]; let cur = [.34, 0], i = 2; while (i < KNOB.length) { if (KNOB[i] === 'C') { const [a, b, c] = [KNOB[i + 1], KNOB[i + 2], KNOB[i + 3]]; bez(cur, a, b, c, 8, out); cur = c; i += 4; } else { out.push(KNOB[i]); cur = KNOB[i]; i++; } } return out; }
const KP = knobPts();
// absolute points of the edge from A to B; s = +1 bulges to the left of the travel direction (screen coords), -1 to the right, 0 straight
function edge(A, B, s) { if (!s) return [A, B]; const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = uy * s, ny = -ux * s;
  return KP.map(([u, v]) => [A[0] + ux * u * L - nx * v * L, A[1] + uy * u * L - ny * v * L]); }
export function cut(n, W = 800, H = 600, rnd = Math.random) {
  const pw = W / n, ph = H / n, hs = [], vs = [];   // hs[r][c]: edge under row r (between r and r+1); vs[r][c]: edge right of column c
  for (let r = 0; r < n - 1; r++) { hs.push([]); for (let c = 0; c < n; c++) hs[r].push(rnd() < .5 ? 1 : -1); }
  for (let r = 0; r < n; r++) { vs.push([]); for (let c = 0; c < n - 1; c++) vs[r].push(rnd() < .5 ? 1 : -1); }
  const P = [];
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    const x0 = c * pw, y0 = r * ph, x1 = x0 + pw, y1 = y0 + ph; let pts = [];
    const add = a => { if (pts.length) a = a.slice(1); pts = pts.concat(a); };
    add(edge([x0, y0], [x1, y0], r ? -hs[r - 1][c] : 0));         // top, left→right; shares the curve of the piece above
    add(edge([x1, y0], [x1, y1], c < n - 1 ? vs[r][c] : 0));      // right, top→bottom; +1 bulges right
    add(edge([x1, y1], [x0, y1], r < n - 1 ? hs[r][c] : 0));      // bottom, right→left; +1 bulges down
    add(edge([x0, y1], [x0, y0], c ? -vs[r][c - 1] : 0));         // left, bottom→top; shares the curve of the piece to the left
    P.push({ i: r * n + c, r, c, x: x0, y: y0, d: 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z' });
  }
  return { n, pw, ph, W, H, P };
}

const SETS = [
  { id: 'p', kind: 'house', name: 'Houses' },
  { id: 'pool', kind: 'pool', name: 'Pools' },
  { id: 'tub', kind: 'tub', name: 'Hot tubs' },
  { id: 'game', kind: 'game', name: 'Game rooms' },
  { id: 'kit', kind: 'kitchen', name: 'Kitchens' },
  { id: 'liv', kind: 'living', name: 'Living rooms' },
  { id: 'bed', kind: 'bed', name: 'Bedrooms' },
  { id: 'view', kind: 'view', name: 'Views & outdoors' },
  { id: 'mix', kind: 'mix', name: 'All photos', sub: 'Mixed' }];
const SIZES = [3, 4, 6, 8];
const KINDRE = { house: /^house$/, pool: /^pool$/, tub: /^hottub$/, game: /^game$/, kitchen: /^kitchen$/, living: /^living$/, bed: /^bedroom$/, view: /^outdoor$/, mix: /.*/, fun: /^(game|hottub)$/ };
export const variantId = (set, n, nopic) => set + n * n + (nopic ? 'n' : '');
let UID = 0;
export function mount(stage, ctx) {
  const V = ctx.variant || {}, n = V.n || 4, KIND = V.kind || 'house', GHOST = V.ghost != null ? V.ghost : (n <= 4 ? .28 : n <= 6 ? .16 : .12), NOPIC = GHOST === 0;
  const uid = 'jz' + (++UID);
  const SETID = ((V.id || '').match(/^([a-z]+?)(9|16|36|64)n?$/) || [])[1] || 'p', SET = SETS.find(s => s.id === SETID) || { id: SETID, kind: KIND, name: 'Hot tubs & game rooms' };
  let INDEX = [], photos = [], pic = null, cutd = null, pieces = [], k = 1, bw = 0, bh = 0, trayTop = 0, tScale = .7, placed = 0, done = false, sel = null, zTop = 10, t0 = 0, moves = 0, hints = 0, timers = [], drag = null, peeks = 0;
  stage.innerHTML = `<style>
  @media (max-width:760px){.jz-top #jzNew{font-size:0;padding:0 12px}.jz-top #jzNew::after{content:'New';font-size:14px}}
  .vbar #variant{display:none!important}
  .jz-set{display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap;margin:0 0 10px}
  .jz-cat{display:flex;align-items:center;gap:10px;min-height:52px;padding:4px 14px 4px 4px;border-radius:14px;border:1.5px solid #017785;background:#fff;color:#0d1517;font:800 15px Manrope,system-ui,sans-serif;touch-action:manipulation;flex:1 1 220px;max-width:320px;text-align:left;cursor:pointer}
  .jz-cat img{width:58px;height:44px;border-radius:10px;object-fit:cover;flex:none;background:#d9eef0}
  .jz-cat span{flex:1;min-width:0;line-height:1.15}.jz-cat small{display:block;font:700 12px Manrope,system-ui,sans-serif;color:#01606b}
  .jz-cat i{font-style:normal;color:#017785;font-size:18px}
  .jz-seg{display:inline-flex;border-radius:999px;box-shadow:inset 0 0 0 1.5px #017785;padding:3px;gap:2px;background:#fff;flex:none}
  .jz-seg button{min-height:44px;min-width:46px;padding:0 12px;border:0;border-radius:999px;background:transparent;color:#014b54;font:800 14px Manrope,system-ui,sans-serif;touch-action:manipulation;cursor:pointer}
  .jz-seg button.on{background:#017785;color:#fff}
  .jz-cat small.nw{display:none}
  @media (max-width:760px){.jz-set #jzSize,.jz-set #jzPic{display:none}.jz-cat{max-width:none;flex:1 1 100%;min-height:48px}.jz-cat small.w{display:none}.jz-cat small.nw{display:block}.jz-set{margin-bottom:8px}}
  .jz-sheet .jz-opts{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 14px;clear:both}
  .jz-sheet .jz-go{display:block;width:100%;margin:16px 0 0;min-height:52px;border:0;border-radius:999px;background:#017785;color:#fff;font:800 16px Manrope,system-ui,sans-serif;touch-action:manipulation}
  .jz-sheet{position:fixed;inset:0;z-index:2000;background:rgba(13,21,23,.55);display:flex;align-items:flex-end;justify-content:center;touch-action:manipulation}
  .jz-sheet>div{background:#fff;width:min(760px,100%);max-height:88vh;overflow:auto;border-radius:22px 22px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom));-webkit-overflow-scrolling:touch}
  @media (min-width:761px){.jz-sheet{align-items:center}.jz-sheet>div{border-radius:22px}}
  .jz-sheet h2{font:400 26px 'Gilda Display',Gilda,Georgia,serif;margin:2px 4px 4px;color:#0d1517}
  .jz-sheet p{margin:0 4px 14px;color:#01606b;font:600 14px Manrope,system-ui,sans-serif}
  .jz-sheet .x{float:right;width:44px;height:44px;border-radius:50%;border:0;background:#eef7f8;color:#014b54;font:800 20px Manrope,system-ui,sans-serif;touch-action:manipulation}
  .jz-cats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;clear:both}
  @media (max-width:560px){.jz-cats{grid-template-columns:repeat(2,1fr)}}
  .jz-cats button{border:0;padding:0;background:#fff;border-radius:16px;overflow:hidden;text-align:left;box-shadow:0 0 0 1.5px #b3dde2;touch-action:manipulation;cursor:pointer}
  .jz-cats button.on{box-shadow:0 0 0 3px #017785}
  .jz-cats img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;background:#d9eef0;pointer-events:none}
  .jz-cats b{display:block;padding:8px 10px 0;font:800 15px Manrope,system-ui,sans-serif;color:#0d1517;pointer-events:none}
  .jz-cats small{display:block;padding:0 10px 10px;font:700 12px Manrope,system-ui,sans-serif;color:#01606b;pointer-events:none}
  .jz-top{display:flex;gap:8px;align-items:center;justify-content:center;margin:0 0 10px}
  .jz-top select{min-height:44px;border-radius:12px;border:1.5px solid var(--t200,#b3dde2);padding:0 12px;font:700 15px Manrope,system-ui,sans-serif;color:#014b54;background:#fff;flex:1 1 auto;min-width:0;max-width:420px}
  .jz-top button{flex:none;min-height:44px;padding:0 14px;border-radius:999px;border:0;background:#017785;color:#fff;font:800 14px Manrope,system-ui,sans-serif;touch-action:manipulation}
  .jz-top button.l{background:#fff;color:#014b54;box-shadow:inset 0 0 0 1.5px #017785}
  .jz-table{position:relative;margin:0 auto;touch-action:none;-webkit-user-select:none;user-select:none;overflow:hidden;border-radius:18px;background:linear-gradient(170deg,#028a99,#017785 45%,#01606b)}
  @media (max-width:760px){.jz-table{margin-left:-12px;margin-right:-12px;border-radius:14px}}
  .jz-board{position:absolute;left:0;top:0;background:#0d1517;box-shadow:inset 0 0 0 2px rgba(255,255,255,.35)}
  .jz-board img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
  .jz-board .grid{position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(rgba(255,255,255,.18) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.18) 1px,transparent 1px)}
  .jz-cap{position:absolute;left:10px;bottom:8px;z-index:2;background:rgba(13,21,23,.72);color:#fff;font:800 12px Manrope,system-ui,sans-serif;padding:4px 10px;border-radius:999px;pointer-events:none}
  .jz-tray{position:absolute;left:0;right:0;bottom:0;background:rgba(13,21,23,.18);border-top:2px dashed rgba(255,255,255,.35)}
  .jz-tray b{position:absolute;right:10px;bottom:8px;color:rgba(255,255,255,.8);font:800 12px Manrope,system-ui,sans-serif;pointer-events:none}
  .jp{position:absolute;left:0;top:0;transform-origin:50% 50%;cursor:grab;transition:transform .18s,left .22s,top .22s;touch-action:none;-webkit-tap-highlight-color:transparent}
  .jp svg{display:block;width:100%;height:100%;overflow:visible;pointer-events:none;filter:drop-shadow(0 2px 2px rgba(0,0,0,.45))}
  .jp.drag{transition:none;cursor:grabbing}.jp.drag svg{filter:drop-shadow(0 8px 10px rgba(0,0,0,.5))}
  .jp.set{cursor:default;pointer-events:none}.jp.set svg{filter:none}
  .jp.sel svg{filter:drop-shadow(0 0 0 #fff) drop-shadow(0 0 3px #fff) drop-shadow(0 0 6px #fff)}
  .jp.sh{animation:jzSh .3s}@keyframes jzSh{25%{translate:-6px 0}75%{translate:6px 0}}
  .jz-flash{position:absolute;border:3px solid #fff;border-radius:6px;box-shadow:0 0 14px #fff;pointer-events:none;animation:jzF 1.2s ease-out forwards;z-index:5}@keyframes jzF{to{opacity:0}}
  .jz-skel{display:grid;place-items:center;color:#fff;font:800 15px Manrope,system-ui,sans-serif;min-height:300px}
  .jz-done{position:absolute;inset:0;z-index:999;pointer-events:none;animation:jzD 1.4s ease-out}@keyframes jzD{from{box-shadow:inset 0 0 0 0 #fff}40%{box-shadow:inset 0 0 0 8px #fff}to{box-shadow:inset 0 0 0 0 transparent}}
  </style><div class="jz-set"><button class="jz-cat" id="jzCat" aria-haspopup="dialog" aria-label="Choose a photo set"><img alt=""><span>${SET.name}<small class="w">${SET.sub || ''}</small><small class="nw">${n * n} pieces · ${NOPIC ? 'No picture' : 'Picture'}</small></span><i aria-hidden="true">▾</i></button><div class="jz-seg" id="jzSize" role="group" aria-label="Pieces">${SIZES.map(s => `<button data-n="${s}" class="${s === n ? 'on' : ''}" aria-pressed="${s === n}">${s * s}</button>`).join('')}</div><div class="jz-seg" id="jzPic" role="group" aria-label="Picture behind the pieces"><button data-p="1" class="${NOPIC ? '' : 'on'}" aria-pressed="${!NOPIC}">Picture</button><button data-p="0" class="${NOPIC ? 'on' : ''}" aria-pressed="${NOPIC}">No picture</button></div></div><div class="jz-top"><select id="jzPick" aria-label="Choose the photo"></select><button id="jzNew" class="l" aria-label="New photo">New photo</button>${NOPIC ? '<button id="jzPeek" class="l">Peek</button>' : ''}<button id="jzHint">Hint</button></div><div class="jz-table" id="jzT"><div class="jz-skel">Loading the photo…</div></div>`;
  const $ = s => stage.querySelector(s), T = $('#jzT');
  const avail = () => { const r = T.getBoundingClientRect(); const vh = window.innerHeight || 800; return { w: Math.max(280, (stage.clientWidth || 360) + ((window.innerWidth || 999) <= 760 ? 24 : 0)), h: Math.max(330, vh - Math.max(0, r.top + (window.scrollY || 0)) - 10 - ((window.innerWidth || 999) <= 760 ? 80 : 0)) }; };
  async function loadIndex() { try { const r = await fetch('/play-preview/img/jigsaw/index.json'); const all = await r.json(); const re = KINDRE[KIND] || KINDRE.house; photos = all.filter(p => re.test(p.kind) && !(KIND === 'mix' && p.nomix)); INDEX = all; } catch (e) { photos = []; } }
  const KL = { pool: 'Pool', hottub: 'Hot tub', game: 'Game room', kitchen: 'Kitchen', living: 'Living room', bedroom: 'Bedroom', outdoor: 'Outdoors' };
  const label = p => p.name + (KL[p.kind] ? ' · ' + KL[p.kind] : '');
  function choose(slugKind) { const key = 'rp:jz:' + KIND; let i = photos.findIndex(p => p.slug + ':' + p.kind === slugKind);
    if (i < 0) { const last = +localStorage.getItem(key); i = isNaN(last) ? Math.floor(Math.random() * photos.length) : (last + 1 + Math.floor(Math.random() * 3)) % photos.length; }
    localStorage.setItem(key, i); return photos[i]; }
  async function start(p) {
    pic = p; done = false; placed = 0; sel = null; moves = 0; hints = 0; peeks = 0; drag = null; T.innerHTML = '<div class="jz-skel">Loading the photo…</div>';
    $('#jzPick').value = p.slug + ':' + p.kind;
    const img = new Image(); img.src = p.photo; try { await img.decode(); } catch (e) { }
    if (pic !== p) return;
    cutd = cut(n); layout(true); t0 = performance.now();
    ctx.status((window.innerWidth || 999) <= 760 ? `${n * n} pieces${NOPIC ? ' · no picture' : ''} · drag each to its spot, or tap then tap` : `${label(p)} · ${n * n} pieces${NOPIC ? ' · no picture' : ''} · drag a piece to its spot, or tap it then tap where it goes`);
  }
  function layout(fresh) {
    const a = avail(); const W = Math.min(a.w, 980); let boardW = Math.min(W, (a.h * .6) * 4 / 3); boardW = Math.max(260, Math.floor(boardW)); bw = boardW; bh = Math.round(bw * .75); k = bw / 800;
    const pwk = cutd.pw * k, phk = cutd.ph * k, N = n * n, need = pwk * phk * 1.55 * N;
    let trayH = Math.max(140, a.h - bh - 8); tScale = Math.min(1, Math.sqrt(W * trayH / need)); if (tScale < .5) { tScale = .5; trayH = Math.ceil(need * tScale * tScale / W); }
    trayTop = bh + 8; const TH = trayTop + trayH; const bx = Math.round((W - bw) / 2);
    T.style.width = W + 'px'; T.style.height = TH + 'px';
    if (fresh) {
      const pad = Math.max(cutd.pw, cutd.ph) * .26;
      T.innerHTML = `<div class="jz-board" style="left:${bx}px;width:${bw}px;height:${bh}px"><img src="${pic.photo}" alt="" style="opacity:${GHOST}"><div class="grid" style="background-size:${pwk}px ${phk}px"></div><span class="jz-cap">${label(pic)}</span></div><div class="jz-tray" style="top:${trayTop}px"><b>${N} pieces</b></div>` +
        cutd.P.map(q => `<div class="jp" data-i="${q.i}" role="button" aria-label="Piece ${q.i + 1}"><svg preserveAspectRatio="none" viewBox="${(q.x - pad).toFixed(1)} ${(q.y - pad).toFixed(1)} ${(cutd.pw + 2 * pad).toFixed(1)} ${(cutd.ph + 2 * pad).toFixed(1)}" aria-hidden="true"><defs><clipPath id="${uid}c${q.i}"><path d="${q.d}"/></clipPath></defs><image href="${pic.photo}" x="0" y="0" width="800" height="600" clip-path="url(#${uid}c${q.i})" preserveAspectRatio="none"/><path d="${q.d}" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="${(1.4 / k).toFixed(2)}"/></svg></div>`).join('');
      pieces = cutd.P.map(q => ({ ...q, el: T.querySelector(`.jp[data-i="${q.i}"]`), set: false, tx: 0, ty: 0, pad }));
      // tray spots: a jittered grid, shuffled
      const cw = pwk * tScale * 1.12, ch = phk * tScale * 1.12, cols = Math.max(1, Math.floor((W - 12) / cw)), rows = Math.ceil(N / cols);
      const spots = []; for (let i = 0; i < N; i++) { const r = Math.floor(i / cols), c = i % cols; const offx = (W - cols * cw) / 2; spots.push([offx + c * cw + cw / 2 + (Math.random() - .5) * cw * .18, trayTop + 6 + (r + .5) * Math.min(ch, (trayH - 12) / rows) + (Math.random() - .5) * 6]); }
      for (let i = spots.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [spots[i], spots[j]] = [spots[j], spots[i]]; }
      pieces.forEach((p, i) => { p.home = spots[i]; });
    } else { const B = T.querySelector('.jz-board'); B.style.left = bx + 'px'; B.style.width = bw + 'px'; B.style.height = bh + 'px'; B.querySelector('.grid').style.backgroundSize = `${pwk}px ${phk}px`; T.querySelector('.jz-tray').style.top = trayTop + 'px'; }
    T.dataset.bx = bx;
    pieces.forEach(p => { const sw = (cutd.pw + 2 * p.pad) * k, shh = (cutd.ph + 2 * p.pad) * k; p.el.style.width = sw + 'px'; p.el.style.height = shh + 'px'; p.el.firstChild.style.width = sw + 'px'; p.el.firstChild.style.height = shh + 'px'; place(p, p.set ? 'set' : 'home'); });
  }
  const bx = () => +T.dataset.bx || 0;
  const correct = p => [bx() + (p.x - p.pad) * k, (p.y - p.pad) * k];
  function place(p, where, x, y) { const el = p.el, sw = parseFloat(el.style.width), shh = parseFloat(el.style.height);
    if (where === 'set') { const [cx, cy] = correct(p); el.style.left = cx + 'px'; el.style.top = cy + 'px'; el.style.transform = 'none'; el.classList.add('set'); el.style.zIndex = 1; return; }
    if (where === 'home') { [x, y] = p.home; }
    el.style.left = (x - sw / 2) + 'px'; el.style.top = (y - shh / 2) + 'px'; el.style.transform = `scale(${tScale})`; if (where === 'home' || where === 'loose') { if (where === 'loose') p.home = [x, y]; } }
  function lock(p) { p.set = true; placed++; moves++; place(p, 'set'); if (sel === p) sel = null; p.el.classList.remove('sel');
    if (placed === pieces.length) finish(); else ctx.status(`${label(pic)} · ${placed} of ${pieces.length} pieces placed`); }
  function finish() { done = true; const secs = Math.round((performance.now() - t0) / 1000), mm = Math.floor(secs / 60), ss = String(secs % 60).padStart(2, '0');
    T.querySelector('.jz-board img').style.opacity = 1; T.insertAdjacentHTML('beforeend', '<div class="jz-done"></div>'); ctx.status(`${label(pic)} is complete!`);
    timers.push(setTimeout(() => ctx.win({ text: `You put ${label(pic)} together in ${mm}:${ss}${hints ? ` with ${hints} hint${hints > 1 ? 's' : ''}` : ''}${peeks ? `${hints ? ' and' : ' with'} ${peeks} peek${peeks > 1 ? 's' : ''}` : ''}${NOPIC && !peeks && !hints ? ', with no picture to help' : ''}.`, score: Math.max(1, 1000 - secs - hints * 20 - peeks * 10) }), 1100)); }
  const pt = e => { const r = T.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  function cellAt(x, y) { const X = (x - bx()) / k, Y = y / k; if (X < 0 || Y < 0 || X >= 800 || Y >= 600) return -1; return Math.floor(Y / cutd.ph) * n + Math.floor(X / cutd.pw); }
  function select(p) { if (sel) sel.el.classList.remove('sel'); sel = sel === p ? null : p; if (sel) { sel.el.classList.add('sel'); sel.el.style.zIndex = ++zTop; } }
  function shake(p) { p.el.classList.remove('sh'); void p.el.offsetWidth; p.el.classList.add('sh'); }
  T.addEventListener('pointerdown', e => { if (done || !cutd) return; const el = e.target.closest('.jp'); const [x, y] = pt(e);
    if (!el) { drag = { tap: true, x: e.clientX, y: e.clientY, bx: x, by: y }; return; }
    const p = pieces[+el.dataset.i]; if (p.set) return; e.preventDefault();
    const r = el.getBoundingClientRect(); drag = { p, x: e.clientX, y: e.clientY, moved: false, ox: e.clientX - (r.left + r.width / 2), oy: e.clientY - (r.top + r.height / 2) };
    try { T.setPointerCapture(e.pointerId); } catch (_) { } el.style.zIndex = ++zTop; });
  T.addEventListener('pointermove', e => { if (!drag || !drag.p) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (!drag.moved && Math.hypot(dx, dy) < 8) return; e.preventDefault();
    const p = drag.p, el = p.el; if (!drag.moved) { drag.moved = true; el.classList.add('drag'); el.style.transform = 'none'; if (sel && sel !== p) select(sel); }
    const [x, y] = pt(e); const sw = parseFloat(el.style.width), shh = parseFloat(el.style.height); el.style.left = (x - sw / 2) + 'px'; el.style.top = (y - shh / 2) + 'px'; });
  const up = e => { const d = drag; drag = null; if (!d || done) return; const [x, y] = pt(e);
    if (!d.p) { if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < 10 && sel) { const c = cellAt(x, y); if (c < 0) return; if (c === sel.i) lock(sel); else { moves++; shake(sel); ctx.status('Not that spot. Try another, or tap Hint.'); } } return; }
    const p = d.p, el = p.el;
    if (!d.moved) { select(p); if (sel) ctx.status('Now tap the spot on the photo where this piece goes.'); return; }
    el.classList.remove('drag'); moves++;
    const [cx, cy] = correct(p), sw = parseFloat(el.style.width), shh = parseFloat(el.style.height), lx = parseFloat(el.style.left), ly = parseFloat(el.style.top);
    const tol = Math.min(cutd.pw, cutd.ph) * k * .42;
    if (Math.hypot(lx - cx, ly - cy) < tol) return lock(p);
    if (y > trayTop) place(p, 'loose', Math.max(sw * tScale / 2, Math.min(parseFloat(T.style.width) - sw * tScale / 2, x)), Math.min(parseFloat(T.style.height) - shh * tScale / 2, y));
    else { place(p, 'home'); shake(p); }
  };
  T.addEventListener('pointerup', up); T.addEventListener('pointercancel', () => { if (drag && drag.p) { drag.p.el.classList.remove('drag'); place(drag.p, 'home'); } drag = null; });
  $('#jzHint').addEventListener('click', () => { if (done || !cutd) return; const p = sel || pieces.find(q => !q.set); if (!p) return; hints++; if (!sel) select(p);
    const [cx, cy] = correct(p); const f = document.createElement('div'); f.className = 'jz-flash'; f.style.left = (cx + p.pad * k) + 'px'; f.style.top = (cy + p.pad * k) + 'px'; f.style.width = cutd.pw * k + 'px'; f.style.height = cutd.ph * k + 'px'; T.appendChild(f); timers.push(setTimeout(() => f.remove(), 1300));
    ctx.status('The glowing piece goes in the glowing spot. Tap the spot to place it.'); });
  const go = (setId, nn, nopic) => { if (setId === 'fun') setId = 'tub'; const vid = variantId(setId, nn, nopic); if (vid === V.id) return; try { localStorage.setItem('rp:v:jigsaw', vid); } catch (e) { } location.hash = '#/g/jigsaw/' + vid; };
  $('#jzSize').addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(SET.id, +b.dataset.n, NOPIC); });
  $('#jzPic').addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(SET.id, n, b.dataset.p === '0'); });
  const setPhotos = s => INDEX.filter(p => KINDRE[s.kind].test(p.kind) && !(s.kind === 'mix' && p.nomix));
  let sheetEl = null; const closeSheet = () => { if (sheetEl) { sheetEl.remove(); sheetEl = null; document.removeEventListener('keydown', onKey); } };
  const onKey = e => { if (e.key === 'Escape') closeSheet(); };
  $('#jzCat').addEventListener('click', () => { if (!INDEX.length || sheetEl) return; let sN = n, sP = NOPIC;
    sheetEl = document.createElement('div'); sheetEl.className = 'jz-sheet'; sheetEl.setAttribute('role', 'dialog'); sheetEl.setAttribute('aria-label', 'Choose your puzzle');
    sheetEl.innerHTML = `<div><button class="x" aria-label="Close">×</button><h2>Choose your puzzle</h2><p>Real photos of Relaxtay houses. No picture means no faded photo behind the pieces, for more points.</p><div class="jz-opts"><div class="jz-seg" data-g="n">${SIZES.map(s => `<button data-n="${s}" class="${s === n ? 'on' : ''}">${s * s} pieces</button>`).join('')}</div><div class="jz-seg" data-g="p"><button data-p="1" class="${NOPIC ? '' : 'on'}">Picture</button><button data-p="0" class="${NOPIC ? 'on' : ''}">No picture</button></div></div><div class="jz-cats">${SETS.map(s => { const ps = setPhotos(s); if (ps.length < 6) return ''; const th = ps[s.kind === 'mix' ? Math.floor(ps.length / 3) : 0]; return `<button data-s="${s.id}" class="${s.id === SET.id ? 'on' : ''}"><img alt="" loading="lazy" src="${th.photo}"><b>${s.name}${s.sub ? ' · ' + s.sub : ''}</b><small>${ps.length} photos</small></button>`; }).join('')}</div><button class="jz-go">Play</button></div>`;
    stage.appendChild(sheetEl); document.addEventListener('keydown', onKey);
    const segN = sheetEl.querySelector('[data-g="n"]'); if ((window.innerWidth || 999) <= 560) segN.querySelectorAll('button').forEach(b => { b.textContent = (+b.dataset.n) ** 2; });
    sheetEl.addEventListener('click', e => { if (e.target === sheetEl || e.target.closest('.x')) return closeSheet();
      const bn = e.target.closest('[data-n]'), bp = e.target.closest('[data-p]'), bs = e.target.closest('[data-s]');
      if (bn) { sN = +bn.dataset.n; bn.parentNode.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === bn)); return; }
      if (bp) { sP = bp.dataset.p === '0'; bp.parentNode.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === bp)); return; }
      if (bs) { closeSheet(); return go(bs.dataset.s, sN, sP); }
      if (e.target.closest('.jz-go')) { closeSheet(); go(SET.id, sN, sP); } }); });
  function catThumb() { const ps = photos; const im = $('#jzCat img'); if (im && ps.length) im.src = ps[KIND === 'mix' ? Math.floor(ps.length / 3) : 0].photo; const sw = $('#jzCat small.w'); if (sw && photos.length) sw.textContent = (SET.sub ? SET.sub + ' · ' : '') + photos.length + ' photos'; }
  const peekBtn = $('#jzPeek'); if (peekBtn) peekBtn.addEventListener('click', () => { if (done || !cutd) return; const im = T.querySelector('.jz-board img'); if (!im) return; peeks++; im.style.transition = 'opacity .25s'; im.style.opacity = .6; ctx.status('Peek: here is the photo for a moment.'); timers.push(setTimeout(() => { if (!done) im.style.opacity = 0; }, 1600)); });
  $('#jzNew').addEventListener('click', () => { if (!photos.length) return; start(choose()); });
  $('#jzPick').addEventListener('change', e => { const p = photos.find(q => q.slug + ':' + q.kind === e.target.value); if (p) start(p); });
  let rT = null; const onR = () => { clearTimeout(rT); rT = setTimeout(() => { if (cutd && !drag) layout(false); }, 150); }; window.addEventListener('resize', onR);
  (async () => { await loadIndex(); if (!photos.length) { T.innerHTML = '<div class="jz-skel">The photos did not load. Check the connection and tap New game.</div>'; return; }
    $('#jzPick').innerHTML = photos.map(p => `<option value="${p.slug}:${p.kind}">${label(p)}</option>`).join(''); catThumb(); start(choose()); })();
  stage._jz = { set: SET.id, nopic: NOPIC, get photos() { return photos.length; }, get pieces() { return pieces.map(p => ({ i: p.i, set: p.set })); }, get done() { return done; }, get sel() { return sel ? sel.i : -1; },
    cellCenter(i) { const r = T.getBoundingClientRect(), p = pieces[i]; return [r.left + bx() + (p.x + cutd.pw / 2) * k, r.top + (p.y + cutd.ph / 2) * k]; },
    pieceCenter(i) { const r = pieces[i].el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; } };
  return { destroy() { done = true; timers.forEach(clearTimeout); window.removeEventListener('resize', onR); closeSheet(); } };
}

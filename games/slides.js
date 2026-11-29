// Slides & Ladders (Relaxtay Play): roll the die and race to the top square of a resort waterpark board.
// Ladders carry you up, waterslides carry you down. You vs Relaxtay 1-3. Original board art (SVG), brand colors only.
// Variants: board (oasis/fantasy/utopia/short), opp (1-3), pick (roll two dice, choose one), exact (exact roll to finish).
export const BOARDS = {
  oasis: { name: 'Desert Oasis', cols: 10, rows: 10,
    ladders: { 3: 22, 8: 30, 28: 55, 36: 44, 51: 67, 58: 77, 71: 92, 80: 99 },
    slides: { 17: 4, 32: 10, 48: 26, 62: 19, 64: 42, 87: 57, 93: 73, 98: 79 } },
  fantasy: { name: 'Fantasy Resort', cols: 10, rows: 10,
    ladders: { 4: 14, 9: 31, 21: 42, 28: 84, 40: 59, 51: 67, 63: 81, 72: 91 },
    slides: { 16: 6, 47: 26, 49: 11, 56: 34, 62: 18, 87: 66, 93: 73, 98: 78 } },
  utopia: { name: 'Utopia Resort', cols: 10, rows: 10,
    ladders: { 2: 23, 7: 29, 22: 41, 33: 52, 46: 65, 54: 88, 61: 79, 74: 94 },
    slides: { 19: 5, 27: 9, 44: 25, 59: 38, 69: 48, 83: 63, 91: 70, 97: 76 } },
  short: { name: 'Sunlit Sandscape', cols: 6, rows: 6,
    ladders: { 3: 16, 9: 20, 13: 25, 22: 30 },
    slides: { 12: 2, 19: 8, 27: 15, 35: 24 } },
};
export const last = b => b.cols * b.rows;
export const resolve = (b, s) => b.ladders[s] || b.slides[s] || s;
export function target(b, pos, d, exact) { const L = last(b); let t = pos + d; if (t > L) t = exact ? L - (t - L) : L; return t; }
// Expected square after one more roll from s (used by the computer to choose a die sensibly).
function ev(b, s, exact) { let t = 0; for (let d = 1; d <= 6; d++) t += resolve(b, target(b, s, d, exact)); return t / 6; }
export function aiPick(b, pos, dice, exact) {
  let best = 0, bv = -1e9;
  dice.forEach((d, i) => { const r = resolve(b, target(b, pos, d, exact)); const v = (r >= last(b) ? 1e6 : 0) + r * 1 + ev(b, r, exact) * 0.6; if (v > bv) { bv = v; best = i; } });
  return best;
}
const SEATS = [
  { name: 'You', short: 'You' }, { name: 'Relaxtay 1', short: 'R1' }, { name: 'Relaxtay 2', short: 'R2' }, { name: 'Relaxtay 3', short: 'R3' }];
// Token art: each player is told apart by shape AND shade (teal circle with a star, black square 1, white diamond 2, grey hexagon 3).
export function tokenSVG(i, r = 26) {
  if (i === 0) return `<circle r="${r}" fill="#017785" stroke="#fff" stroke-width="${r * .2}"/><path d="M0 ${-r * .55}l${r * .16} ${r * .33} ${r * .36} .05-${r * .27} ${r * .24} .1 ${r * .36}L0 ${r * .25}l-${r * .31} ${r * .18}.1-${r * .36}-${r * .27}-${r * .24} ${r * .36}-.05z" fill="#fff"/>`;
  if (i === 1) return `<rect x="${-r * .9}" y="${-r * .9}" width="${r * 1.8}" height="${r * 1.8}" rx="${r * .3}" fill="#0d1517" stroke="#fff" stroke-width="${r * .18}"/><text y="${r * .38}" text-anchor="middle" font-size="${r * 1.1}" font-weight="800" fill="#fff" font-family="Manrope,sans-serif">1</text>`;
  if (i === 2) return `<path d="M0 ${-r * 1.15}L${r * 1.15} 0 0 ${r * 1.15}-${r * 1.15} 0z" fill="#fff" stroke="#0d1517" stroke-width="${r * .18}" stroke-linejoin="round"/><text y="${r * .38}" text-anchor="middle" font-size="${r * 1.0}" font-weight="800" fill="#0d1517" font-family="Manrope,sans-serif">2</text>`;
  const h = [0, 1, 2, 3, 4, 5].map(k => { const a = Math.PI / 3 * k + Math.PI / 6; return (Math.cos(a) * r * 1.05).toFixed(1) + ' ' + (Math.sin(a) * r * 1.05).toFixed(1); }).join(' L');
  return `<path d="M${h}Z" fill="#8a9a9c" stroke="#0d1517" stroke-width="${r * .16}" stroke-linejoin="round"/><text y="${r * .38}" text-anchor="middle" font-size="${r * 1.0}" font-weight="800" fill="#fff" font-family="Manrope,sans-serif">3</text>`;
}
const PIPS = { 1: [[50, 50]], 2: [[28, 28], [72, 72]], 3: [[28, 28], [50, 50], [72, 72]], 4: [[28, 28], [72, 28], [28, 72], [72, 72]], 5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]], 6: [[28, 26], [72, 26], [28, 50], [72, 50], [28, 74], [72, 74]] };
const dieSVG = (n, dark) => `<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="4" y="4" width="92" height="92" rx="20" fill="${dark ? '#0d1517' : '#fff'}" stroke="${dark ? '#0d1517' : '#014b54'}" stroke-width="4"/>${(PIPS[n] || []).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${dark ? '#fff' : '#017785'}"/>`).join('')}</svg>`;

export function mount(stage, ctx) {
  if (ctx.variant.friend) { let F = null, dead = false; import('./slides-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, { BOARDS, tokenSVG }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-board3-slides: Play on 2+ devices (slides-friend.js)
  const V = ctx.variant || {}, B = BOARDS[V.board] || BOARDS.oasis, L = last(B), NP = 1 + Math.max(1, Math.min(3, V.opp || 1)), PICK = !!V.pick, EXACT = !!V.exact;
  const CW = 100, W = B.cols * CW, H = B.rows * CW;
  const HU = Math.max(1, Math.min(4, V.humans || 1)), PASS = HU > 1, isH = i => i < HU; let NMC = null;   // two-20261108: 2-4 people pass and play
  const NPP = PASS ? HU : NP, SN = SEATS.map((s, k) => PASS && k < HU ? { name: 'Player ' + (k + 1), short: 'P' + (k + 1) } : { ...s });
  const who = i => PASS || i ? SN[i].name : 'You';
  let SP = 1, timers = new Set(), done = false, alive = true, rig = [];
  const S = { pos: Array(NPP).fill(0), turn: 0, rolls: 0, phase: 'start', dice: null, log: [] };
  const sleep = ms => new Promise(r => { const t = setTimeout(() => { timers.delete(t); r(); }, ms * SP); timers.add(t); });
  const rnd = () => typeof rig === 'function' ? rig(S.turn, S.pos[S.turn]) : rig.length ? rig.shift() : 1 + Math.floor(Math.random() * 6);
  const center = s => { s = Math.max(1, Math.min(L, s)); const i = s - 1, r = Math.floor(i / B.cols), c = r % 2 === 0 ? i % B.cols : B.cols - 1 - i % B.cols; return [c * CW + CW / 2, (B.rows - 1 - r) * CW + CW / 2]; };
  // ----- board art
  let cells = '';
  for (let s = 1; s <= L; s++) { const [x, y] = center(s); const i = s - 1, r = Math.floor(i / B.cols), c = r % 2 === 0 ? i % B.cols : B.cols - 1 - i % B.cols;
    const top = s === L, alt = (r + c) % 2 === 0;
    cells += `<rect x="${x - 50}" y="${y - 50}" width="100" height="100" fill="${top ? '#017785' : alt ? '#eef7f8' : '#d9eef0'}"/>` +
      `<text x="${x - 42}" y="${y - 28}" font-size="22" font-weight="800" fill="${top ? '#fff' : '#5d7376'}" font-family="Manrope,sans-serif">${s}</text>`;
    if (top) cells += `<g transform="translate(${x + 6} ${y + 10})"><path d="M-14 26V-26" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M-12 -26h30l-8 10 8 10h-30z" fill="#fff"/></g>`;
    if (s === 1) cells += `<text x="${x}" y="${y + 36}" text-anchor="middle" font-size="17" font-weight="800" fill="#014b54" font-family="Manrope,sans-serif">START</text>`;
  }
  let ladders = '', slides = '';
  for (const [a, b] of Object.entries(B.ladders)) { const [x1, y1] = center(+a), [x2, y2] = center(b); const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len, px = -uy * 17, py = ux * 17;
    const sx = x1 + ux * 14, sy = y1 + uy * 14, ex = x2 - ux * 14, ey = y2 - uy * 14; let rungs = '';
    for (let t = 22; t < len - 34; t += 30) { const cx = sx + ux * t, cy = sy + uy * t; rungs += `M${(cx + px).toFixed(1)} ${(cy + py).toFixed(1)}L${(cx - px).toFixed(1)} ${(cy - py).toFixed(1)}`; }
    ladders += `<g class="sl-lad"><path d="${rungs}" stroke="#8a9a9c" stroke-width="7" stroke-linecap="round"/><path d="M${sx + px} ${sy + py}L${ex + px} ${ey + py}M${sx - px} ${sy - py}L${ex - px} ${ey - py}" stroke="#0d1517" stroke-width="7" stroke-linecap="round"/></g>`; }
  const slidePath = (a, b) => { const [x1, y1] = center(+a), [x2, y2] = center(b); const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), px = -dy / len, py = dx / len, k = Math.min(70, len * .22);
    return { d: `M${x1} ${y1}C${(x1 + dx * .33 + px * k).toFixed(1)} ${(y1 + dy * .33 + py * k).toFixed(1)} ${(x1 + dx * .66 - px * k).toFixed(1)} ${(y1 + dy * .66 - py * k).toFixed(1)} ${x2} ${y2}`, x1, y1, x2, y2, px, py, k, dx, dy }; };
  const bez = (p, t) => { const c1x = p.x1 + p.dx * .33 + p.px * p.k, c1y = p.y1 + p.dy * .33 + p.py * p.k, c2x = p.x1 + p.dx * .66 - p.px * p.k, c2y = p.y1 + p.dy * .66 - p.py * p.k, u = 1 - t;
    return [u * u * u * p.x1 + 3 * u * u * t * c1x + 3 * u * t * t * c2x + t * t * t * p.x2, u * u * u * p.y1 + 3 * u * u * t * c1y + 3 * u * t * t * c2y + t * t * t * p.y2]; };
  const SL = {};
  for (const [a, b] of Object.entries(B.slides)) { const p = slidePath(a, b); SL[a] = p;
    slides += `<g class="sl-sld"><ellipse cx="${p.x2}" cy="${p.y2 + 12}" rx="40" ry="17" fill="#b3dde2" stroke="#017785" stroke-width="4"/><path d="M${p.x2 - 24} ${p.y2 + 12}q8-7 16 0t16 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>` +
      `<path d="${p.d}" stroke="#014b54" stroke-width="36" fill="none" stroke-linecap="round" opacity=".9"/><path d="${p.d}" stroke="#017785" stroke-width="26" fill="none" stroke-linecap="round"/>` +
      `<path d="${p.d}" stroke="#fff" stroke-width="5" fill="none" stroke-dasharray="16 14" stroke-linecap="round" opacity=".9"/><circle cx="${p.x1}" cy="${p.y1}" r="21" fill="#014b54" stroke="#fff" stroke-width="4"/><path d="M${p.x1 - 9} ${p.y1 + 2}q4.5-6 9 0t9 0" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>`; }
  const opps = SEATS.slice(1, NP).map(s => s.name);
  stage.innerHTML = `<style>
  .sl-wrap{display:flex;flex-direction:column;align-items:center;gap:12px;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .sl-bd{position:relative;width:min(100%,900px,max(280px,calc(100vh - 420px)));aspect-ratio:${B.cols}/${B.rows};border-radius:16px;overflow:hidden;box-shadow:0 0 0 4px #014b54,var(--sh);background:#eef7f8;touch-action:none}
  .sl-bd svg{display:block;width:100%;height:100%}
  .sl-bar{width:min(100%,900px);display:flex;gap:12px;align-items:center;justify-content:center}
  .sl-pl{flex:1;display:grid;grid-template-columns:repeat(${NPP === 4 ? 2 : NPP},1fr);gap:8px;min-width:0}
  .sl-p{display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:14px;background:#fff;border:2px solid #d9eef0;font:700 15px Manrope,system-ui,sans-serif;color:#0d1517;min-height:56px;box-sizing:border-box;min-width:0}
  .sl-p svg{width:32px;height:32px;flex:none}.sl-p span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sl-p b{font-weight:800;color:#014b54;margin-left:auto;font-size:18px}.sl-p.on{border-color:#017785;box-shadow:0 0 0 2px #017785}
  .sl-p .sh{display:none}
  @media (max-width:640px){.sl-pl{grid-template-columns:repeat(${NPP},1fr)}.sl-p{padding:4px 6px;gap:4px;min-height:48px;font-size:13px}.sl-p svg{width:24px;height:24px}.sl-p b{font-size:16px}.sl-p .ln{display:none}.sl-p .sh{display:inline}.sl-die{width:72px!important;height:72px!important;min-width:72px}.sl-die.two{width:120px!important}}
  .sl-roll{flex:0 0 auto;display:flex;gap:10px;align-items:center}
  .sl-die{width:96px;height:96px;min-width:96px;border:0;padding:0;border-radius:22px;background:transparent;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;position:relative}
  .sl-die svg{width:100%;height:100%;pointer-events:none;display:block}.sl-die:disabled{opacity:.45}.sl-die.go{animation:slP 1s ease-in-out infinite}.sl-die.tdov{transform:scale(.94)}
  .sl-die .lb{position:absolute;left:0;right:0;bottom:-22px;font:800 13px Manrope,sans-serif;color:#014b54;pointer-events:none}
  @keyframes slP{0%,100%{filter:drop-shadow(0 0 0 rgba(1,119,133,0))}50%{filter:drop-shadow(0 0 10px rgba(1,119,133,.9))}}
  .sl-msg{min-height:22px;font:700 15px Manrope,system-ui,sans-serif;color:#014b54;text-align:center}
  .sl-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(1,75,84,.55);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}
  .sl-card{background:#fff;border-radius:22px;padding:22px 24px;text-align:center;max-width:86%;box-shadow:0 20px 50px rgba(0,0,0,.25);font-family:Manrope,system-ui,sans-serif}
  .sl-card h3{font-family:Gilda,Georgia,serif;font-weight:400;font-size:28px;margin:6px 0 4px;color:#0d1517}.sl-card p{margin:4px 0 14px;color:#33494c;font-weight:600}
  .sl-logo{display:block;width:150px;height:40px;margin:0 auto;background:url(/play-preview/img/logo.png) center/contain no-repeat}
  .sl-go{min-height:56px;min-width:180px;border:0;border-radius:16px;background:#017785;color:#fff;font:800 18px Manrope,sans-serif;cursor:pointer;touch-action:none}
  .sl-go.tdov{background:#014b54}
  </style>
  <div class="sl-wrap"><div class="sl-bd" id="slB"><svg viewBox="0 0 ${W} ${H}" id="slS">${cells}${ladders}${slides}<g id="slT"></g></svg>
    <div class="sl-ov" id="slOv"><div class="sl-card"><span class="sl-logo" role="img" aria-label="Relaxtay"></span><h3>Slides &amp; Ladders</h3><p>${B.name} waterpark · ${PASS ? HU + ' players on one screen, pass the tablet each turn · just for fun' : 'you vs ' + opps.join(', ').replace(/, ([^,]*)$/, ' and $1')}${PICK ? '<br>Roll two dice, pick one' : ''}${EXACT ? '<br>Land exactly on ' + L + ' to win' : ''}</p><button class="sl-go" id="slGo">Start</button></div></div></div>
    <div class="sl-bar"><div class="sl-pl" id="slP"></div><div class="sl-roll" id="slR"></div></div></div>`;
  const $ = s => stage.querySelector(s), svgT = $('#slT');
  const toks = [];
  for (let i = NPP - 1; i >= 0; i--) { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = tokenSVG(i); g.setAttribute('class', 'sl-tok'); svgT.appendChild(g); toks[i] = { g, x: 0, y: 0 }; }
  // Players sharing a square stand side by side.
  const spot = (i, s, ignoreOthers) => { const [x, y] = center(s || 1); const here = []; for (let k = 0; k < NPP; k++) if ((S.pos[k] || 0) === (s || 0) && !(ignoreOthers && k === i)) here.push(k); if (!here.includes(i)) here.push(i);
    if (here.length === 1) return [x, y + 6, 1]; const k = here.indexOf(i), off = [[-22, -12], [22, -12], [-22, 26], [22, 26]][k] || [0, 0]; return [x + off[0], y + 8 + off[1], .72]; };
  const place = (i, x, y, sc) => { const t = toks[i]; t.x = x; t.y = y; t.sc = sc; t.g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${sc})`); };
  const layout = () => { for (let i = 0; i < NPP; i++) { const [x, y, sc] = spot(i, S.pos[i]); place(i, x, y, sc); } };
  const tween = (i, pts, ms) => new Promise(res => { let k = 0; const step = () => { if (!alive) return res(); if (k >= pts.length) return res(); const [tx, ty, tsc] = pts[k++], t = toks[i], fx = t.x, fy = t.y, fs = t.sc || 1, t0 = performance.now(), dur = Math.max(1, ms * SP);
      const fr = now => { if (!alive) return res(); const u = Math.min(1, (now - t0) / dur), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; place(i, fx + (tx - fx) * e, fy + (ty - fy) * e - Math.sin(u * Math.PI) * (pts.length > 1 ? 14 : 0), fs + ((tsc || 1) - fs) * e); u < 1 ? requestAnimationFrame(fr) : step(); }; requestAnimationFrame(fr); }; step(); });
  const lift = i => svgT.appendChild(toks[i].g);
  const tokIcon = i => `<svg viewBox="-34 -34 68 68">${tokenSVG(i, 24)}</svg>`;
  const paintPlayers = () => { $('#slP').innerHTML = S.pos.map((p, i) => `<div class="sl-p${i === S.turn && S.phase !== 'start' && !done ? ' on' : ''}">${tokIcon(i)}<span class="ln"${PASS ? ` data-pname="${i}"` : ''}>${SN[i].name}</span><span class="sh">${SN[i].short}</span><b>${p || '–'}</b></div>`).join(''); };
  const msg = t => { if (t) ctx.status(t); };
  let rollBtns = [];
  function paintRoll(mode, vals) { // mode: 'roll' (tap to roll), 'pick' (choose one of vals), 'wait'
    const R = $('#slR'); R.innerHTML = ''; rollBtns = [];
    if (mode === 'pick') vals.forEach((v, k) => { const b = document.createElement('button'); b.className = 'sl-die go'; b.dataset.pick = k; b.setAttribute('aria-label', 'Use ' + v); b.innerHTML = dieSVG(v) + `<span class="lb">Use ${v}</span>`; R.appendChild(b); rollBtns.push(b); });
    else { const b = document.createElement('button'); b.className = 'sl-die' + (mode === 'roll' ? ' go' : ''); b.id = 'slRoll'; b.disabled = mode !== 'roll'; b.setAttribute('aria-label', 'Roll the die');
      b.innerHTML = (vals ? (vals.length > 1 ? '' : dieSVG(vals[0], !isH(S.turn))) : dieSVG(6)) + `<span class="lb">${mode === 'roll' ? 'Tap to roll' : ''}</span>`;
      if (vals && vals.length > 1) { b.style.width = '96px'; b.innerHTML = `<div style="display:flex;gap:6px;width:100%;height:100%;align-items:center">${vals.map(v => `<div style="flex:1">${dieSVG(v, !isH(S.turn))}</div>`).join('')}</div>`; b.style.width = '150px'; b.classList.add('two'); }
      R.appendChild(b); rollBtns.push(b); }
  }
  // Tap on finger lift (24px slip allowed), with a press outline.
  let GU = 0; const ghost = e => { if (performance.now() < GU && !stage.contains(e.target)) { e.preventDefault(); e.stopPropagation(); } }; document.addEventListener('click', ghost, true);
  let press = null;
  const onDown = e => { if (e.button > 0 || press) return; const b = e.target.closest && e.target.closest('button'); const bd = !b && e.target.closest && e.target.closest('#slB');
    if (!b && !bd) return; if (b && b.disabled) return; e.preventDefault(); press = { id: e.pointerId, b: b || $('#slB'), x: e.clientX, y: e.clientY }; press.b.classList.add('tdov'); };
  const onUp = e => { if (!press || e.pointerId !== press.id) return; const p = press; press = null; GU = performance.now() + 600; p.b.classList.remove('tdov'); if (e.type === 'pointercancel') return; if (Math.hypot(e.clientX - p.x, e.clientY - p.y) > 40) return; act(p.b); };
  stage.addEventListener('pointerdown', onDown); window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onUp);
  let waiter = null;
  function act(b) {
    if (b.id === 'slGo') { $('#slOv').remove(); S.phase = 'play'; loop(); return; }
    if (!waiter) return;
    if (waiter.kind === 'roll' && (b.id === 'slRoll' || b.id === 'slB')) { const w = waiter; waiter = null; w.res(); }
    else if (waiter.kind === 'pick' && b.dataset.pick != null) { const w = waiter; waiter = null; w.res(+b.dataset.pick); }
  }
  const waitFor = kind => new Promise(res => { waiter = { kind, res }; });
  async function rollAnim(n, dark) { const R = $('#slR'); for (let k = 0; k < 6; k++) { R.innerHTML = `<div class="sl-die${n > 1 ? ' two' : ''}" style="display:flex;gap:6px;${n > 1 ? 'width:150px' : ''}">${Array.from({ length: n }, () => `<div style="flex:1">${dieSVG(1 + Math.floor(Math.random() * 6), dark)}</div>`).join('')}</div>`; await sleep(60); } }
  async function moveBy(i, from, to) {
    lift(i); const pts = []; const dir = to >= from ? 1 : -1;
    if (EXACT && from + Math.abs(to - from) !== to) { /* bounce handled by caller */ }
    for (let s = from + dir; dir > 0 ? s <= to : s >= to; s += dir) { const [x, y] = center(Math.max(1, s)); pts.push([x, y + 6, 1]); }
    await tween(i, pts, 150);
  }
  async function walk(i, d) {
    const from = S.pos[i], raw = from + d;
    if (EXACT && raw > L) { await moveBy(i, from, L); const back = L - (raw - L); await moveBy(i, L, back); S.pos[i] = back; }
    else { const t = Math.min(raw, L); await moveBy(i, from, t); S.pos[i] = t; }
    const s = S.pos[i], up = B.ladders[s], down = B.slides[s];
    if (up) { msg(`${who(i)} climbed a ladder: ${s} up to ${up}!`); await sleep(220); const [x, y] = center(up); await tween(i, [[x, y + 6, 1]], 700); S.pos[i] = up; }
    else if (down) { msg(`${PASS || i ? 'Whee! ' + SN[i].name + ' took' : 'Whee! You took'} a waterslide: ${s} down to ${down}.`); await sleep(220); const p = SL[s], pts = []; for (let k = 1; k <= 24; k++) { const [x, y] = bez(p, k / 24); pts.push([x, y + 6, 1]); } await tween(i, pts, 34); S.pos[i] = down; }
    const [x, y, sc] = spot(i, S.pos[i]); await tween(i, [[x, y, sc]], 120); layout();
  }
  async function loop() {
    layout(); paintPlayers();
    while (alive && !done) {
      const i = S.turn; paintPlayers();
      let vals;
      if (isH(i)) { const yt = PASS ? SN[i].name + '’s turn' : 'Your turn'; ctx.status(PICK ? yt + ': tap the dice to roll two, then pick one' : yt + ': tap the die (or the board) to roll'); paintRoll('roll'); await waitFor('roll'); if (!alive) return; }
      else { ctx.status(SN[i].name + ' is rolling…'); paintRoll('wait'); await sleep(420); }
      await rollAnim(PICK ? 2 : 1, !isH(i)); if (!alive) return;
      vals = PICK ? [rnd(), rnd()] : [rnd()]; S.rolls += i === 0 ? 1 : 0; if (!S.rk) S.rk = []; S.rk[i] = (S.rk[i] || 0) + 1;
      let d = vals[0];
      if (PICK) {
        if (isH(i)) { paintRoll('pick', vals); const tgt = vals.map(v => resolve(B, target(B, S.pos[i], v, EXACT))); ctx.status(`Pick one: ${vals[0]} takes you to ${tgt[0]}, ${vals[1]} takes you to ${tgt[1]}`); const k = await waitFor('pick'); if (!alive) return; d = vals[k]; }
        else { const k = aiPick(B, S.pos[i], vals, EXACT); d = vals[k]; paintRoll('wait', vals); msg(`${SN[i].name} rolled ${vals[0]} and ${vals[1]} and uses the ${d}.`); await sleep(650); }
      } else { paintRoll('wait', vals); msg(`${PASS || i ? SN[i].name + ' rolled' : 'You rolled'} a ${d}.`); }
      S.log.push([i, vals, d]);
      await walk(i, d); if (!alive) return; paintPlayers();
      if (S.pos[i] >= L) { done = true; paintPlayers(); paintRoll('wait', [d]);
        if (PASS) { ctx.status(SN[i].name + ' reached the top first!'); await sleep(500); ctx.win({ title: SN[i].name + ' wins!', text: `${SN[i].name} reached square ${L} first on the ${B.name} board in ${S.rk[i]} rolls. ${HU} players · just for fun.` }); }
        else if (i === 0) { ctx.status('You reached the top first!'); await sleep(500); ctx.win({ text: `You reached square ${L} first on the ${B.name} board in ${S.rolls} rolls.`, score: S.rolls }); }
        else { ctx.status(SN[i].name + ' reached the top first.'); await sleep(500); ctx.lose({ title: SN[i].name + ' wins', text: `${SN[i].name} reached square ${L} first. You got to ${S.pos[0]}. Tap New game to try again.` }); }
        return; }
      await sleep(isH(i) ? 350 : 380);
      S.turn = (i + 1) % NPP;
    }
  }
  layout(); paintPlayers(); paintRoll('wait'); ctx.status('Tap Start to play'); msg('');
  if (PASS) import('../names.js' + new URL(import.meta.url).search).then(m => { if (!alive) return; const SEAT = [['Teal star', '#017785', '#fff'], ['Black square', '#0d1517', '#fff'], ['White diamond', '#ffffff', '#0d1517'], ['Grey hexagon', '#8a9a9c', '#0d1517']];
    NMC = m.players(stage, { game: 'slides', variant: V.id, seats: SEAT.slice(0, HU).map((q, k) => ({ name: 'Player ' + (k + 1), label: q[0], color: q[1], ink: q[2] })),
      onNames: n => { n.forEach((x, k) => { SN[k].name = x; SN[k].short = x.length > 7 ? x.slice(0, 6) + '…' : x; }); paintPlayers(); } }); });
  stage._sl = { S, B, L, pass: PASS, names: SN, get done() { return done; }, get waiting() { return waiter && waiter.kind; }, speed(x) { SP = x; }, rig(a) { rig = typeof a === 'function' ? a : a.slice(); }, resolve: x => resolve(B, x), target: (p, d) => target(B, p, d, EXACT), aiPick: (pos, dice) => aiPick(B, pos, dice, EXACT) };
  return { destroy() { alive = false; if (NMC) NMC.destroy(); document.removeEventListener('click', ghost, true); timers.forEach(clearTimeout); timers.clear(); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onUp); } };
}

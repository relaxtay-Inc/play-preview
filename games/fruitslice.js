// Fruit Slice (Relaxtay Play, Nov 8 2026, worker ngd): fruit flies up over the Relaxtay pool; swipe to slice it, and don't
// swipe the bombs. Modes: classic (slice a goal, 3 misses or a bomb ends it), kids (no bombs), 60-second rush, race
// Relaxtay's score, and 2 players taking turns. Tests read stage._fruitslice.
export const FRUITS = [
  { id: 'melon', skin: '#2fa36b', skin2: '#1d6f47', flesh: '#ff6f7a', seed: '#0d1517', juice: '#ff6f7a', r: 1.15 },
  { id: 'pine', skin: '#f2b84b', skin2: '#c98a1c', flesh: '#ffe08a', juice: '#ffd25a', r: 1.05, crown: true },
  { id: 'coco', skin: '#7a5236', skin2: '#4e3221', flesh: '#ffffff', juice: '#f3f7f7', r: 0.95 },
  { id: 'mango', skin: '#f6a33a', skin2: '#e0612f', flesh: '#ffc24d', juice: '#ffb43a', r: 0.95 },
  { id: 'orange', skin: '#ff9a2e', skin2: '#e5761a', flesh: '#ffc066', juice: '#ffa53a', r: 0.85 },
  { id: 'lime', skin: '#7cc242', skin2: '#4f8f22', flesh: '#d8f2a4', juice: '#b6e36a', r: 0.75 }];
export function mount(stage, ctx) {
  const V = ctx.variant || {}, mode = V.mode || 'classic', two = mode === 'two', vs = mode === 'vs', timed = mode === 'timed' || vs || two;
  const GOAL = V.goal || 50, TIME = V.time || (two ? 45 : 60), LIVES = V.lives || (mode === 'kids' ? 5 : 3), BOMBS = V.bombs !== false && mode !== 'kids', RX = V.rx || 70;
  const timers = []; let names = two ? ['Player 1', 'Player 2'] : ['You', 'Relaxtay'];
  stage.innerHTML = `<style>
  .fs-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;-webkit-user-select:none;user-select:none}
  .fs-hud{display:flex;gap:8px;width:min(100%,900px)}.fs-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}.fs-hud b{font-size:18px;color:var(--brand-dd)}.fs-hud small{font-weight:700;color:var(--muted);font-size:12px;overflow:hidden;text-overflow:ellipsis}
  .fs-hud .x{letter-spacing:2px;font-weight:900;font-size:16px;color:var(--t200)}.fs-hud .x i{font-style:normal;color:#c4323a}
  .fs-board{position:relative;width:min(100%,900px)}
  .fs-c{display:block;width:100%;border-radius:20px;touch-action:none;box-shadow:var(--sh);background:#017785;cursor:crosshair}
  .fs-ov{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;pointer-events:none;text-align:center;padding:16px}
  .fs-ov span{background:rgba(255,255,255,.95);color:#0d1517;font-weight:800;border-radius:99px;padding:10px 18px;font-size:15px;box-shadow:0 4px 14px rgba(0,0,0,.2);max-width:88%}
  .fs-ov .big{font-family:Gilda,Georgia,serif;font-size:60px;color:#fff;background:none;box-shadow:none;padding:0}
  .fs-go{pointer-events:auto;border:0;border-radius:99px;background:#fff;color:var(--brand-dd);font:800 18px Manrope,system-ui,sans-serif;padding:14px 34px;box-shadow:0 6px 18px rgba(0,0,0,.25)}
  </style><div class="fs-wrap"><div class="fs-hud" id="fsH"></div><div class="fs-board"><canvas class="fs-c" id="fsC" aria-label="Swipe across the fruit to slice it"></canvas><div class="fs-ov" id="fsO"></div></div></div>`;
  const C = stage.querySelector('#fsC'), X = C.getContext('2d'), OV = stage.querySelector('#fsO'), HUD = stage.querySelector('#fsH'), BOARD = stage.querySelector('.fs-board');
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo-white.png';
  let w = 600, h = 450, R = 34, dpr = 1;
  function fit() { const top = BOARD.getBoundingClientRect().top + (window.scrollY || 0), tb = document.querySelector('.tabbar'), tbH = tb && getComputedStyle(tb).display !== 'none' && getComputedStyle(tb).position === 'fixed' ? tb.offsetHeight : 0;
    const availH = window.innerHeight - tbH - Math.min(top, 360) - 14, bw = Math.min(BOARD.parentNode.clientWidth || 360, 900);
    let ch = Math.min(availH, bw * (bw < 600 ? 1.35 : .75)); ch = Math.max(300, ch); const cw = Math.min(bw, Math.max(ch / 1.4, ch * (bw < 600 ? 1 / 1.35 : 1.333)));
    BOARD.style.width = Math.round(cw) + 'px'; C.style.height = Math.round(ch) + 'px';
    dpr = Math.min(2, window.devicePixelRatio || 1); w = Math.round(cw); h = Math.round(ch); C.width = w * dpr; C.height = h * dpr; X.setTransform(dpr, 0, 0, dpr, 0, 0); R = Math.max(24, Math.min(58, Math.min(w, h) * .08)); }
  // ---- state
  let objs = [], halves = [], drops = [], splats = [], pops = [], trail = [], score = 0, sliced = 0, misses = 0, combo = null;
  let started = false, paused = false, done = false, raf = 0, lastT = 0, elapsed = 0, nextWave = 0.6, turnIdx = 0, scores = [0, 0], flash = 0;
  const rnd = (a, b) => a + Math.random() * (b - a);
  function launch(bomb) { const g = h * 1.25, peak = h * rnd(.5, .82), vy = -Math.sqrt(2 * g * peak), x0 = rnd(w * .14, w * .86), T = 2 * -vy / g;
    const f = bomb ? null : FRUITS[Math.floor(Math.random() * FRUITS.length)];
    objs.push({ x: x0, y: h + R * 1.2, vx: (w / 2 - x0) / T * rnd(.3, 1.1), vy, g, a: rnd(0, 6), va: rnd(-3, 3), r: R * (bomb ? .9 : f.r), f, bomb: !!bomb, id: Math.random() }); }
  function wave() { const lvl = Math.min(1, (timed ? elapsed / TIME : sliced / GOAL)), n = 1 + Math.floor(Math.random() * (1.6 + lvl * 2.4));
    let bombs = 0; for (let i = 0; i < n; i++) { const isB = BOMBS && i > 0 && bombs < 1 && Math.random() < (timed ? .22 : .16) + lvl * .08; if (isB) bombs++; timers.push(setTimeout(() => { if (!done && started && !paused) launch(isB); }, i * rnd(60, 220))); }
    if (BOMBS && n === 1 && Math.random() < .07 + lvl * .06) timers.push(setTimeout(() => { if (!done && started && !paused) launch(true); }, 300));
    nextWave = elapsed + rnd(1.05, 1.7) - lvl * .45; }
  function segDist(px, py, ax, ay, bx, by) { const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy; let t = L ? ((px - ax) * dx + (py - ay) * dy) / L : 0; t = Math.max(0, Math.min(1, t)); return Math.hypot(px - (ax + t * dx), py - (ay + t * dy)); }
  function cut(ax, ay, bx, by) { if (!started || done || paused) return; const ang = Math.atan2(by - ay, bx - ax);
    for (const o of objs.slice()) { if (o.dead) continue; if (segDist(o.x, o.y, ax, ay, bx, by) > o.r * .95) continue; o.dead = true; objs = objs.filter(q => q !== o);
      if (o.bomb) { boom(o); continue; }
      sliced++; addScore(1);
      for (const s of [-1, 1]) halves.push({ x: o.x, y: o.y, vx: o.vx + Math.cos(ang + Math.PI / 2) * s * 90, vy: o.vy * .4 + Math.sin(ang + Math.PI / 2) * s * 90 - 60, a: ang, va: s * rnd(2, 5), r: o.r, f: o.f, side: s, t: 0 });
      for (let i = 0; i < 14; i++) { const sp = rnd(60, 280), d = rnd(0, 6.28); drops.push({ x: o.x, y: o.y, vx: Math.cos(d) * sp, vy: Math.sin(d) * sp - 80, r: rnd(2, 5) * (R / 34), c: o.f.juice, t: 0 }); }
      splats.push({ x: o.x, y: o.y, r: o.r * rnd(.8, 1.2), c: o.f.juice, t: 0 });
      const now = performance.now(); if (combo && now - combo.t < 260) { combo.n++; combo.t = now; combo.x = o.x; combo.y = o.y; } else combo = { n: 1, t: now, x: o.x, y: o.y, paid: 0 }; }
    hud(); }
  function addScore(n) { score += n; if (two) scores[turnIdx] = score; }
  function boom(o) { flash = 1; for (let i = 0; i < 26; i++) { const sp = rnd(80, 420), d = rnd(0, 6.28); drops.push({ x: o.x, y: o.y, vx: Math.cos(d) * sp, vy: Math.sin(d) * sp, r: rnd(2, 6), c: i % 3 ? '#0d1517' : '#ffffff', t: 0 }); }
    if (!timed) { hud(); return end(false, 'Boom!', `You sliced a bomb after ${sliced} fruit. Slice ${GOAL} without touching a bomb.`); }
    addScore(-Math.min(score, 10)); pops.push({ x: o.x, y: o.y, t: 0, txt: '−10', c: '#c4323a' }); hud(); }
  function miss(o) { if (timed || o.bomb) return; misses++; pops.push({ x: Math.max(30, Math.min(w - 30, o.x)), y: h - 26, t: 0, txt: '✕', c: '#c4323a' }); hud();
    if (misses >= LIVES) end(false, 'Out of chances', `${LIVES} fruit fell. You sliced ${sliced} of ${GOAL}. Try again?`); }
  const rxNow = () => Math.round(RX * Math.min(1, elapsed / TIME) * (0.92 + 0.08 * Math.sin(elapsed * 1.3)));
  function hud() { const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`, left = Math.ceil(Math.max(0, TIME - elapsed));
    if (!timed) HUD.innerHTML = `<div><b>${sliced}</b><small>/ ${GOAL} fruit</small></div><div><b>${score}</b><small>score</small></div><div><span class="x">${'✕'.repeat(LIVES).split('').map((c, i) => i < misses ? `<i>${c}</i>` : c).join('')}</span></div>`;
    else if (vs) HUD.innerHTML = `<div><b>${fmt(left)}</b><small>left</small></div><div><b>${score}</b><small>you</small></div><div><b>${started ? rxNow() : 0}</b><small>Relaxtay · ends on ${RX}</small></div>`;
    else if (two) HUD.innerHTML = `<div><b>${fmt(left)}</b><small>left</small></div>${[0, 1].map(i => `<div data-pname="${i}"${i === turnIdx ? ' style="outline:2px solid var(--brand)"' : ''}><b>${scores[i]}</b><small><span class="nm-t">${names[i]}</span></small></div>`).join('')}`;
    else HUD.innerHTML = `<div><b>${fmt(left)}</b><small>left</small></div><div><b>${score}</b><small>/ ${GOAL} points</small></div><div><b>${sliced}</b><small>fruit</small></div>`; }
  // ---- drawing
  function rr(x, y, ww, hh, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + ww, y, x + ww, y + hh, r); X.arcTo(x + ww, y + hh, x, y + hh, r); X.arcTo(x, y + hh, x, y, r); X.arcTo(x, y, x + ww, y, r); X.closePath(); }
  function bg() { const gr = X.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0f8d9b'); gr.addColorStop(1, '#014b54'); X.fillStyle = gr; X.fillRect(0, 0, w, h);
    X.strokeStyle = 'rgba(255,255,255,.07)'; X.lineWidth = 2; const t = elapsed;
    for (let i = 0; i < 9; i++) { const y = h * (i + .5) / 9; X.beginPath(); for (let x = 0; x <= w; x += 12) X.lineTo(x, y + Math.sin(x / 40 + t * 1.4 + i) * 5); X.stroke(); }
    X.fillStyle = 'rgba(255,255,255,.08)'; X.fillRect(0, h - 10, w, 10);
    if (LOGO.complete && LOGO.naturalWidth) { const lw = Math.min(w * .5, 320), lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.globalAlpha = .1; X.drawImage(LOGO, (w - lw) / 2, h * .45 - lh / 2, lw, lh); X.globalAlpha = 1; }
    for (const s of splats) { X.globalAlpha = Math.max(0, .28 * (1 - s.t / 1.6)); const sg = X.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 1.3); sg.addColorStop(0, s.c); sg.addColorStop(1, 'rgba(255,255,255,0)'); X.fillStyle = sg; X.beginPath(); X.arc(s.x, s.y, s.r * 1.3, 0, 7); X.fill(); } X.globalAlpha = 1; }
  function fruit(o) { const f = o.f, r = o.r; X.save(); X.translate(o.x, o.y); X.rotate(o.a);
    X.fillStyle = 'rgba(0,0,0,.18)'; X.beginPath(); X.ellipse(r * .12, r * .18, r, r * .96, 0, 0, 7); X.fill();
    const gr = X.createRadialGradient(-r * .35, -r * .4, r * .15, 0, 0, r); gr.addColorStop(0, f.skin); gr.addColorStop(1, f.skin2); X.fillStyle = gr;
    if (f.id === 'pine') { X.beginPath(); X.ellipse(0, 0, r * .78, r, 0, 0, 7); X.fill(); X.strokeStyle = 'rgba(120,70,10,.45)'; X.lineWidth = Math.max(1, r * .05);
      for (let k = -3; k <= 3; k++) { X.beginPath(); X.moveTo(-r * .8, k * r * .3 - r * .4); X.lineTo(r * .8, k * r * .3 + r * .4); X.stroke(); X.beginPath(); X.moveTo(r * .8, k * r * .3 - r * .4); X.lineTo(-r * .8, k * r * .3 + r * .4); X.stroke(); }
      X.fillStyle = '#2fa36b'; for (const a of [-.5, 0, .5]) { X.save(); X.rotate(a); X.beginPath(); X.moveTo(-r * .14, -r * .9); X.quadraticCurveTo(0, -r * 1.75, r * .14, -r * .9); X.fill(); X.restore(); } }
    else { X.beginPath(); X.arc(0, 0, r, 0, 7); X.fill();
      if (f.id === 'melon') { X.strokeStyle = '#1d6f47'; X.lineWidth = r * .12; for (const k of [-.55, 0, .55]) { X.beginPath(); X.ellipse(k * r, 0, r * .16, r * .95, 0, 0, 7); X.stroke(); } }
      if (f.id === 'coco') { X.fillStyle = '#3b2416'; for (const [a, b] of [[-.25, -.3], [.2, -.32], [0, -.05]]) { X.beginPath(); X.arc(a * r, b * r, r * .1, 0, 7); X.fill(); } }
      if (f.id === 'orange' || f.id === 'lime') { X.fillStyle = 'rgba(255,255,255,.18)'; for (let k = 0; k < 8; k++) { X.beginPath(); X.arc(Math.cos(k) * r * .55, Math.sin(k * 1.7) * r * .55, r * .05, 0, 7); X.fill(); } X.fillStyle = '#2fa36b'; X.beginPath(); X.ellipse(r * .2, -r * .98, r * .28, r * .12, -.4, 0, 7); X.fill(); }
      if (f.id === 'mango') { X.fillStyle = '#2fa36b'; X.beginPath(); X.ellipse(r * .25, -r * .95, r * .34, r * .13, -.5, 0, 7); X.fill(); } }
    X.fillStyle = 'rgba(255,255,255,.35)'; X.beginPath(); X.ellipse(-r * .38, -r * .42, r * .26, r * .14, -.7, 0, 7); X.fill(); X.restore(); }
  function half(o) { const f = o.f, r = o.r; X.save(); X.translate(o.x, o.y); X.rotate(o.a); X.globalAlpha = Math.max(0, 1 - o.t / 1.6);
    X.beginPath(); X.arc(0, 0, r, o.side > 0 ? 0 : Math.PI, o.side > 0 ? Math.PI : Math.PI * 2); X.closePath(); X.fillStyle = f.skin2; X.fill();
    X.beginPath(); X.arc(0, 0, r * .86, o.side > 0 ? 0 : Math.PI, o.side > 0 ? Math.PI : Math.PI * 2); X.closePath(); X.fillStyle = f.flesh; X.fill();
    X.fillStyle = f.id === 'melon' ? '#0d1517' : 'rgba(255,255,255,.5)'; for (let k = 0; k < 4; k++) { X.beginPath(); X.ellipse((k - 1.5) * r * .32, o.side * r * .35, r * .05, r * .08, 0, 0, 7); X.fill(); }
    X.restore(); }
  function bomb(o) { const r = o.r; X.save(); X.translate(o.x, o.y); X.rotate(o.a);
    X.fillStyle = 'rgba(0,0,0,.2)'; X.beginPath(); X.arc(r * .1, r * .16, r, 0, 7); X.fill();
    const gr = X.createRadialGradient(-r * .3, -r * .35, r * .1, 0, 0, r); gr.addColorStop(0, '#4a5759'); gr.addColorStop(1, '#0d1517'); X.fillStyle = gr; X.beginPath(); X.arc(0, 0, r, 0, 7); X.fill();
    X.fillStyle = '#2a3537'; rr(-r * .25, -r * 1.18, r * .5, r * .3, r * .08); X.fill();
    X.strokeStyle = '#c3cdcf'; X.lineWidth = r * .08; X.beginPath(); X.moveTo(0, -r * 1.15); X.quadraticCurveTo(r * .3, -r * 1.5, r * .5, -r * 1.35); X.stroke();
    const on = Math.floor(elapsed * 6) % 2; X.fillStyle = on ? '#ff3b45' : '#ffd0d3'; X.beginPath(); X.arc(r * .52, -r * 1.36, r * (on ? .16 : .11), 0, 7); X.fill();
    X.fillStyle = '#ffffff'; X.font = `900 ${Math.round(r * .62)}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText('!', 0, r * .05); X.restore(); }
  function draw() { X.clearRect(0, 0, w, h); bg();
    for (const o of halves) half(o);
    for (const o of objs) (o.bomb ? bomb : fruit)(o);
    for (const d of drops) { X.globalAlpha = Math.max(0, 1 - d.t / .8); X.fillStyle = d.c; X.beginPath(); X.arc(d.x, d.y, d.r, 0, 7); X.fill(); } X.globalAlpha = 1;
    // blade trail
    const now = performance.now(), tr = trail.filter(p => now - p.t < 160);
    if (tr.length > 1) { for (let i = 1; i < tr.length; i++) { const a = tr[i - 1], b = tr[i], k = 1 - (now - b.t) / 160; X.strokeStyle = `rgba(255,255,255,${.9 * k})`; X.lineWidth = Math.max(1, 9 * k * (R / 34)); X.lineCap = 'round'; X.beginPath(); X.moveTo(a.x, a.y); X.lineTo(b.x, b.y); X.stroke(); }
      for (let i = 1; i < tr.length; i++) { const a = tr[i - 1], b = tr[i], k = 1 - (now - b.t) / 160; X.strokeStyle = `rgba(128,198,206,${k})`; X.lineWidth = Math.max(1, 3 * k); X.beginPath(); X.moveTo(a.x, a.y); X.lineTo(b.x, b.y); X.stroke(); } }
    for (const p of pops) { X.globalAlpha = Math.max(0, 1 - p.t / 1); X.fillStyle = p.c || '#fff'; X.font = `900 ${p.big ? 30 : 24}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.strokeStyle = 'rgba(13,21,23,.5)'; X.lineWidth = 4; X.strokeText(p.txt, p.x, p.y - p.t * 40); X.fillText(p.txt, p.x, p.y - p.t * 40); } X.globalAlpha = 1;
    if (flash > 0) { X.fillStyle = `rgba(255,255,255,${flash * .7})`; X.fillRect(0, 0, w, h); } }
  function update(dt) { const s = dt / 1000; elapsed += s; flash = Math.max(0, flash - s * 2.5);
    if (elapsed >= nextWave) wave();
    for (const o of objs) { o.vy += o.g * s; o.x += o.vx * s; o.y += o.vy * s; o.a += o.va * s; }
    for (const o of objs.slice()) if (o.y > h + o.r * 1.5 && o.vy > 0) { objs = objs.filter(q => q !== o); miss(o); if (done) return; }
    for (const o of halves) { o.vy += h * 1.25 * s; o.x += o.vx * s; o.y += o.vy * s; o.a += o.va * s; o.t += s; } halves = halves.filter(o => o.y < h + o.r * 2 && o.t < 1.6);
    for (const d of drops) { d.vy += h * .9 * s; d.x += d.vx * s; d.y += d.vy * s; d.t += s; } drops = drops.filter(d => d.t < .8);
    for (const sp of splats) sp.t += s; splats = splats.filter(sp => sp.t < 1.6);
    for (const p of pops) p.t += s; pops = pops.filter(p => p.t < 1);
    if (combo && !combo.paid && performance.now() - combo.t > 260) { if (combo.n >= 3) { addScore(combo.n); pops.push({ x: combo.x, y: combo.y, t: 0, txt: `${combo.n} fruit combo +${combo.n}`, big: true, c: '#ffe08a' }); hud(); } combo.paid = 1; }
    if (!timed && sliced >= GOAL) return end(true, '', `You sliced ${GOAL} fruit with ${misses} miss${misses === 1 ? '' : 'es'}${score > sliced ? ` and ${score - sliced} combo points` : ''}!`);
    if (timed && elapsed >= TIME) timeUp(); }
  function timeUp() { started = false; cancelAnimationFrame(raf); raf = 0; objs = []; hud();
    if (vs) return score > RX ? end(true, '', `You scored ${score}, Relaxtay scored ${RX}. You win!`) : end(false, score === RX ? 'Draw' : 'Relaxtay wins', `You scored ${score}. Relaxtay scored ${RX}.`);
    if (two) { if (turnIdx === 0) { turnIdx = 1; score = 0; elapsed = 0; nextWave = .6; hud(); msg(`<span>${names[0]} scored ${scores[0]}. Pass to ${names[1]}!</span><button class="fs-go" id="fsGo2">${names[1]}: start</button>`); stage.querySelector('#fsGo2').addEventListener('click', () => countdown()); return; }
      const [a, b] = scores; return end(true, '', a === b ? `It’s a tie: ${a} each!` : `${a > b ? names[0] : names[1]} wins, ${Math.max(a, b)} to ${Math.min(a, b)}!`); }
    return score >= GOAL ? end(true, '', `${score} points in ${TIME} seconds!`) : end(false, 'Time’s up', `You scored ${score} of ${GOAL} points. Try again?`); }
  function loop(t) { raf = 0; if (done || paused || !started) { draw(); return; } const dt = Math.min(60, t - (lastT || t)); lastT = t;
    if (stage._fruitslice.beforeFrame) try { stage._fruitslice.beforeFrame(); } catch (e) { }
    update(dt); if (Math.floor(elapsed * 4) !== loop.q) { loop.q = Math.floor(elapsed * 4); hud(); } draw(); if (!done && started) raf = requestAnimationFrame(loop); }
  const msg = hh => { OV.innerHTML = hh; OV.style.display = hh ? '' : 'none'; };
  function end(won, title, text) { done = true; cancelAnimationFrame(raf); draw(); hud(); ctx.status(text);
    if (won) timers.push(setTimeout(() => ctx.win({ text, score: score * 10 }), 900)); else { msg(`<span>${title}</span>`); timers.push(setTimeout(() => ctx.lose({ title, text }), 1100)); } }
  function begin() { if (started || done) return; started = true; msg(''); lastT = 0; ctx.status(timed ? (vs ? `Score more than Relaxtay’s ${RX} in ${TIME} seconds.` : two ? `${names[turnIdx]}: slice as much as you can in ${TIME} seconds!` : `Score ${GOAL} points in ${TIME} seconds. Bombs take 10 points.`) : `Slice ${GOAL} fruit. ${LIVES} fallen fruit${BOMBS ? ' or one bomb' : ''} ends the game.`); raf = requestAnimationFrame(loop); }
  let counting = false; function countdown() { if (counting) return; counting = true; let n = 3; const t1 = () => { if (done) return; if (!n) { counting = false; begin(); return; } msg(`<span class="big">${n}</span>`); n--; timers.push(setTimeout(t1, 600)); }; t1(); }
  function startCard() { msg(`<span>${two ? `${names[0]} goes first. Swipe across the fruit!` : 'Swipe across the fruit to slice it' + (BOMBS ? '. Don’t slice the bombs!' : '!')}</span><button class="fs-go" id="fsGo">Start</button>`); stage.querySelector('#fsGo').addEventListener('click', () => (two || vs ? countdown() : begin())); }
  // ---- swipe
  let ptr = null; const pos = e => { const r = C.getBoundingClientRect(); return { x: (e.clientX - r.left) * w / r.width, y: (e.clientY - r.top) * h / r.height, t: performance.now() }; };
  C.addEventListener('pointerdown', e => { e.preventDefault(); ptr = { id: e.pointerId, p: pos(e) }; trail = [ptr.p]; try { C.setPointerCapture(e.pointerId); } catch (_) { } });
  C.addEventListener('pointermove', e => { if (!ptr || e.pointerId !== ptr.id) return; const p = pos(e); if (Math.hypot(p.x - ptr.p.x, p.y - ptr.p.y) < 3) return; cut(ptr.p.x, ptr.p.y, p.x, p.y); ptr.p = p; trail.push(p); if (trail.length > 24) trail.shift(); if (!started) draw(); });
  const up = e => { if (ptr && e.pointerId === ptr.id) ptr = null; }; C.addEventListener('pointerup', up); C.addEventListener('pointercancel', up);
  const pauseNow = () => { if (started && !done && !paused) { paused = true; cancelAnimationFrame(raf); raf = 0; msg('<span>Paused</span><button class="fs-go" id="fsRes">Keep slicing</button>'); stage.querySelector('#fsRes').addEventListener('click', resume); } };
  const resume = () => { if (!paused) return; paused = false; msg(''); lastT = 0; raf = raf || requestAnimationFrame(loop); };
  const vis = () => { if (document.hidden) pauseNow(); }; document.addEventListener('visibilitychange', vis);
  const onRs = () => { fit(); draw(); }; window.addEventListener('resize', onRs);
  fit(); hud(); startCard(); draw(); LOGO.onload = () => { if (!started) draw(); };
  ctx.status(timed ? (vs ? `Race Relaxtay: it scores ${RX}. Beat it in ${TIME} seconds.` : two ? `2 players take turns: ${TIME} seconds each, highest score wins.` : `Score ${GOAL} points in ${TIME} seconds.`) : `Slice ${GOAL} fruit to win.`);
  if (two) import('../names.js' + new URL(import.meta.url).search).then(m => { if (done) return; m.players(stage, { game: 'fruitslice', variant: V.id, seats: [{ name: 'Player 1', color: '#017785', label: 'Goes first' }, { name: 'Player 2', color: '#0d1517', label: 'Goes second' }], onNames: n => { names = n; hud(); if (!started && turnIdx === 0) startCard(); } }); }).catch(() => { });
  stage._fruitslice = { get objs() { return objs; }, get started() { return started; }, get done() { return done; }, get score() { return score; }, get sliced() { return sliced; }, get size() { return [w, h]; }, beforeFrame: null, cut };
  requestAnimationFrame(() => { fit(); draw(); });
  return { pause: pauseNow, resume, destroy() { done = true; cancelAnimationFrame(raf); timers.forEach(clearTimeout); window.removeEventListener('resize', onRs); document.removeEventListener('visibilitychange', vis); } };
}

// Game Room Billiards on 2 phones (twodev2-8ball-20261109, Tab for Ushey): one phone hosts, the other joins with the code.
// The shooter's phone sends only the aim (angle + power). The server (rooms-billiards.mjs) runs the shot with the solo game's own
// physics and rules, then sends the ball paths, so both phones replay the very same shot. While you line up, your friend sees your cue
// move. Loaded by billiards.js for the variant { friend: true }; the table is drawn the same way as the solo game.
const Q = new URL(import.meta.url).search;
const KIT = import('./b3kit.js' + Q), PH = import('./billiards.js' + Q);
export function mountFriend(stage, ctx) {
  let inner = null, dead = false;
  Promise.all([KIT, PH]).then(([K, P]) => { if (dead) return; inner = K.shell(stage, ctx, { game: 'billiards', gameName: 'Game Room Billiards', sizes: [2], make: (el, c, cl) => game(el, c, cl, K, P) }); })
    .catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; });
  return { destroy() { dead = true; inner && inner.destroy(); } };
}
function game(stage, ctx, client, K, P) {
  const { TW, TH, BR, RAIL, POCKETS, HEAD, FOOT, group } = P, { esc } = K;
  const ROOM = (ctx.variant && ctx.variant.room) || 'Acres & Arcades';
  let room = null, v = null, me = 0, gid = null, shown = -1, seen = -1, resync = false, queue = [], playing = false, busy = false, dead = false;
  let bs = [], drag = null, lastAimSent = 0, aimT = null, ghost = null, anim = null, msg = '', msgT = 0, aimA = -Math.PI / 2, pending = null;
  stage.innerHTML = `<style>
  .bf-wrap{display:flex;flex-direction:column;gap:10px;width:100%;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .bf-hud{display:flex;gap:8px}.bf-hud>div{flex:1;background:var(--t50,#eef7f8);border-radius:12px;padding:6px 10px;display:flex;align-items:center;gap:6px;white-space:nowrap;min-width:0;overflow:hidden;border:2px solid transparent;min-height:40px;box-sizing:border-box}
  .bf-hud>div.on{border-color:var(--brand,#017785);background:#fff;box-shadow:0 0 0 2px var(--brand,#017785)}
  .bf-hud small{font-weight:700;color:var(--muted);font-size:13px;overflow:hidden;text-overflow:ellipsis}.bf-hud small b{color:var(--ink,#0d1517);font-weight:800}
  .bf-hud i{flex:none;width:16px;height:16px;border-radius:50%;display:inline-block;box-shadow:inset 0 0 0 1.5px #0d1517}
  .bf-box{position:relative;width:100%;height:420px;border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#1d2527;touch-action:none}
  .bf-c{display:block;width:100%;height:100%;touch-action:none}
  .bf-nudge{display:none;margin:0 auto;max-width:420px;width:100%}
  @media (max-width:600px){.bf-hud>div{padding:5px 7px}.bf-hud small{font-size:12px}}
  </style><div id="bfE"></div><div class="bf-wrap"><div class="bf-hud"><div id="bfP0"><i></i><small></small></div><div id="bfP1"><i></i><small></small></div></div>
  <div class="bf-box" id="bfBox"><canvas class="bf-c" id="bfCv" aria-label="A pool table. On your shot, drag back anywhere to aim, let go to shoot."></canvas></div>
  <button class="btn line bf-nudge" id="bfN"></button></div>${K.footHTML('bf')}`;
  const $ = s => stage.querySelector(s), C = $('#bfCv'), X = C.getContext('2d'), BOX = $('#bfBox');
  K.leaveButton($('#bfL'), client);
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo-white.png'; LOGO.onload = () => draw();
  let W = 0, H = 0, dpr = 1, sc = 10, ox = 0, oy = 0;
  function layout() { const tw = TW + RAIL * 2, th = TH + RAIL * 2, m = 10; sc = Math.min((W - m * 2) / tw, (H - m * 2) / th); ox = (W - TW * sc) / 2; oy = (H - TH * sc) / 2; }
  function size() { const r = C.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, r.width); H = Math.max(200, r.height); C.width = Math.round(W * dpr); C.height = Math.round(H * dpr); layout(); draw(); }
  function fitBox() { const tab = document.querySelector('.tabbar'), tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0;
    const bw = BOX.getBoundingClientRect().width, want = bw * (TH + RAIL * 2) / (TW + RAIL * 2) + 20, y0 = BOX.getBoundingClientRect().top + window.scrollY;
    const h = Math.max(300, Math.min(1060, want, window.innerHeight - tabH - y0 - 84)); BOX.style.height = Math.round(h) + 'px'; }
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(C);
  const onRz = () => fitBox(); window.addEventListener('resize', onRz);
  const PULL = () => Math.min(W, H) * .42;
  const tx = x => ox + x * sc, ty = y => oy + y * sc;
  const nmr = () => K.namer(room, v);
  // ---- drawing (the same table as billiards.js)
  function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
  function ball(n, x, y, r, alpha = 1) { X.save(); X.globalAlpha = alpha;
    X.fillStyle = 'rgba(0,0,0,.28)'; X.beginPath(); X.arc(x + r * .18, y + r * .24, r, 0, 7); X.fill();
    const g = group(n); X.beginPath(); X.arc(x, y, r, 0, 7); X.fillStyle = g === 'solids' ? '#141c1e' : g === 'eight' ? '#a7b1b3' : '#ffffff'; X.fill();
    if (g === 'stripes') { X.save(); X.beginPath(); X.arc(x, y, r, 0, 7); X.clip(); X.fillStyle = '#017785'; X.fillRect(x - r, y - r * .52, r * 2, r * 1.04); X.restore(); }
    if (n) { X.beginPath(); X.arc(x, y, r * .5, 0, 7); X.fillStyle = '#fff'; X.fill(); if (g !== 'stripes') { X.lineWidth = Math.max(1, r * .08); X.strokeStyle = g === 'eight' ? '#0d1517' : '#017785'; X.stroke(); }
      X.fillStyle = '#0d1517'; X.font = `800 ${Math.round(r * (n > 9 ? .62 : .72))}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(String(n), x, y + r * .04); }
    X.beginPath(); X.arc(x, y, r, 0, 7); X.lineWidth = Math.max(1, r * .07); X.strokeStyle = 'rgba(13,21,23,.55)'; X.stroke();
    X.beginPath(); X.arc(x - r * .35, y - r * .38, r * .3, 0, 7); X.fillStyle = 'rgba(255,255,255,.45)'; X.fill(); X.restore(); }
  function aimRay(cue, ang) { const dx = Math.cos(ang), dy = Math.sin(ang); let best = 1e9, hit = null;
    for (const b of bs) { if (!b.on || b.n === 0) continue; const fx = cue.x - b.x, fy = cue.y - b.y, bq = fx * dx + fy * dy, cq = fx * fx + fy * fy - 4 * BR * BR, disc = bq * bq - cq; if (disc < 0) continue; const t = -bq - Math.sqrt(disc); if (t > 0 && t < best) { best = t; hit = b; } }
    const tw = Math.min(dx > 0 ? (TW - BR - cue.x) / dx : dx < 0 ? (BR - cue.x) / dx : 1e9, dy > 0 ? (TH - BR - cue.y) / dy : dy < 0 ? (BR - cue.y) / dy : 1e9);
    if (tw < best) return { t: tw, hit: null }; return { t: best, hit }; }
  function stick(cue, ang, pow) { const dx = Math.cos(ang), dy = Math.sin(ang), back = BR * 1.15 + pow * 5, L = 34; X.lineCap = 'round';
    X.strokeStyle = '#59666a'; X.lineWidth = sc * 1.05; X.beginPath(); X.moveTo(tx(cue.x - dx * (back + L * .45)), ty(cue.y - dy * (back + L * .45))); X.lineTo(tx(cue.x - dx * (back + L)), ty(cue.y - dy * (back + L))); X.stroke();
    X.strokeStyle = '#d9e2e4'; X.lineWidth = sc * .7; X.beginPath(); X.moveTo(tx(cue.x - dx * back), ty(cue.y - dy * back)); X.lineTo(tx(cue.x - dx * (back + L * .45)), ty(cue.y - dy * (back + L * .45))); X.stroke();
    X.strokeStyle = '#017785'; X.lineWidth = sc * .75; X.beginPath(); X.moveTo(tx(cue.x - dx * back), ty(cue.y - dy * back)); X.lineTo(tx(cue.x - dx * (back + .9)), ty(cue.y - dy * (back + .9))); X.stroke(); X.lineCap = 'butt'; }
  function powerBar(pow, label) { const bw = Math.min(W * .5, 220), bh = 12, bx = W / 2 - bw / 2, cu = bs[0], by = cu && cu.y < TH * .45 ? H - bh - 34 : 14; X.fillStyle = 'rgba(13,21,23,.7)'; rr(bx - 8, by - 6, bw + 16, bh + 26, 10); X.fill(); X.fillStyle = 'rgba(255,255,255,.18)'; rr(bx, by, bw, bh, 6); X.fill(); X.fillStyle = pow > .9 ? '#ffffff' : '#7fd0d8'; rr(bx, by, Math.max(bh, bw * pow), bh, 6); X.fill();
    X.fillStyle = '#fff'; X.font = '800 11px Manrope,system-ui,sans-serif'; X.textAlign = 'center'; X.textBaseline = 'alphabetic'; X.fillText(label + ' ' + Math.round(pow * 100) + '%', W / 2, by + bh + 11); }
  function draw() { if (!W) return; X.setTransform(dpr, 0, 0, dpr, 0, 0);
    const bg = X.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, Math.max(W, H) * .7); bg.addColorStop(0, '#2e383b'); bg.addColorStop(1, '#151c1e'); X.fillStyle = bg; X.fillRect(0, 0, W, H);
    const rx = tx(-RAIL), ry = ty(-RAIL), rw = (TW + RAIL * 2) * sc, rh = (TH + RAIL * 2) * sc;
    X.fillStyle = 'rgba(0,0,0,.35)'; rr(rx + 4, ry + 8, rw, rh, sc * 2.2); X.fill();
    const rg = X.createLinearGradient(rx, ry, rx + rw, ry); rg.addColorStop(0, '#0d1517'); rg.addColorStop(.5, '#263033'); rg.addColorStop(1, '#0d1517'); X.fillStyle = rg; rr(rx, ry, rw, rh, sc * 2.2); X.fill();
    X.strokeStyle = '#017785'; X.lineWidth = Math.max(1.5, sc * .25); rr(rx + sc * .5, ry + sc * .5, rw - sc, rh - sc, sc * 1.8); X.stroke();
    X.fillStyle = '#e8eef0'; const dia = (x, y) => { X.beginPath(); X.moveTo(x, y - sc * .45); X.lineTo(x + sc * .3, y); X.lineTo(x, y + sc * .45); X.lineTo(x - sc * .3, y); X.closePath(); X.fill(); };
    for (let i = 1; i < 4; i++) { dia(tx(TW * i / 4), ty(-RAIL / 2)); dia(tx(TW * i / 4), ty(TH + RAIL / 2)); }
    for (const f of [1, 2, 3, 5, 6, 7]) { dia(tx(-RAIL / 2), ty(TH * f / 8)); dia(tx(TW + RAIL / 2), ty(TH * f / 8)); }
    X.fillStyle = 'rgba(255,255,255,.6)'; X.font = `700 ${Math.max(9, Math.round(sc * 1.25))}px Manrope,system-ui,sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(ROOM.toUpperCase() + ' · RELAXTAY', tx(TW / 2), ty(TH + RAIL * .5) + sc * 1.25);
    const fg = X.createRadialGradient(tx(TW / 2), ty(TH / 2), sc * 4, tx(TW / 2), ty(TH / 2), TH * sc * .65); fg.addColorStop(0, '#1b8f9b'); fg.addColorStop(1, '#016470');
    X.fillStyle = fg; X.fillRect(tx(0) - sc * .2, ty(0) - sc * .2, TW * sc + sc * .4, TH * sc + sc * .4);
    X.strokeStyle = 'rgba(0,0,0,.25)'; X.lineWidth = sc * .5; X.strokeRect(tx(0), ty(0), TW * sc, TH * sc);
    if (LOGO.complete && LOGO.naturalWidth) { const lw = TW * sc * .5, lh = lw * LOGO.naturalHeight / LOGO.naturalWidth; X.globalAlpha = .13; X.drawImage(LOGO, tx(TW / 2) - lw / 2, ty(TH / 2) - lh / 2, lw, lh); X.globalAlpha = 1; }
    X.strokeStyle = 'rgba(255,255,255,.14)'; X.lineWidth = 1; X.beginPath(); X.moveTo(tx(0), ty(HEAD[1] - 2.5)); X.lineTo(tx(TW), ty(HEAD[1] - 2.5)); X.stroke();
    X.fillStyle = 'rgba(255,255,255,.3)'; for (const p of [HEAD, FOOT]) { X.beginPath(); X.arc(tx(p[0]), ty(p[1]), Math.max(1.5, sc * .25), 0, 7); X.fill(); }
    for (const p of POCKETS) { const x = tx(Math.max(0, Math.min(TW, p[0]))), y = ty(Math.max(0, Math.min(TH, p[1]))), r = p[2] * sc * .8; X.fillStyle = '#05090a'; X.beginPath(); X.arc(x, y, r, 0, 7); X.fill(); X.strokeStyle = '#4b5659'; X.lineWidth = Math.max(1, sc * .3); X.stroke(); }
    const cue = bs[0];
    if (cue && cue.on && !anim) {
      if (drag && drag.pow > .02 || pending) { const ang = pending ? pending.a : drag.ang, pow = pending ? pending.p : drag.pow, ray = aimRay(cue, ang), dx = Math.cos(ang), dy = Math.sin(ang), ex = cue.x + dx * ray.t, ey = cue.y + dy * ray.t;
        X.setLineDash([sc * 1.1, sc * .9]); X.strokeStyle = 'rgba(255,255,255,.85)'; X.lineWidth = Math.max(1.5, sc * .22); X.beginPath(); X.moveTo(tx(cue.x), ty(cue.y)); X.lineTo(tx(ex), ty(ey)); X.stroke(); X.setLineDash([]);
        X.beginPath(); X.arc(tx(ex), ty(ey), BR * sc, 0, 7); X.strokeStyle = 'rgba(255,255,255,.9)'; X.lineWidth = Math.max(1.5, sc * .2); X.stroke();
        if (ray.hit) { const nx = ray.hit.x - ex, ny = ray.hit.y - ey, nd = Math.hypot(nx, ny) || 1; X.strokeStyle = 'rgba(255,255,255,.55)'; X.lineWidth = Math.max(2, sc * .3); X.beginPath(); X.moveTo(tx(ray.hit.x), ty(ray.hit.y)); X.lineTo(tx(ray.hit.x + nx / nd * 9), ty(ray.hit.y + ny / nd * 9)); X.stroke(); }
        stick(cue, ang, pow); powerBar(pow, 'POWER'); }
      else if (ghost && ghost.show) { stick(cue, ghost.a, ghost.p); if (ghost.p > .02) powerBar(ghost.p, ghost.who.toUpperCase() + ' · POWER'); } }
    for (const b of bs) if (b.on) ball(b.n, tx(b.x), ty(b.y), BR * sc);
    if (msgT > 0 && msg) { X.font = `800 ${W < 500 ? 15 : 18}px Manrope,system-ui,sans-serif`; const mw = Math.min(W - 16, X.measureText(msg).width + 34), mh = W < 500 ? 36 : 42, my = Math.min(H - mh - 16, ty(TH) - mh - sc * 3); X.globalAlpha = Math.min(1, msgT * 3); X.fillStyle = 'rgba(13,21,23,.86)'; rr(W / 2 - mw / 2, my, mw, mh, mh / 2); X.fill(); X.fillStyle = '#fff'; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(msg, W / 2, my + mh / 2 + 1, W - 30); X.globalAlpha = 1; }
  }
  const say = (m, t = 1.8) => { msg = m; msgT = t; };
  const unpack = a => a.map(([n, x, y, on]) => ({ n, x, y, on: !!on }));
  // ---- the loop: replays shots, eases the friend's cue, fades messages
  let raf = 0, lastT = 0;
  function loop(t) { raf = 0; if (dead) return; const dt = Math.min(.05, lastT ? (t - lastT) / 1000 : 1 / 60); lastT = t; msgT = Math.max(0, msgT - dt);
    if (anim) { anim.t += dt; const f = anim.t * 30, i = Math.min(anim.F.length - 1, Math.floor(f)), j = Math.min(anim.F.length - 1, i + 1), u = Math.min(1, f - i);
      bs.forEach((b, k) => { const A = anim.F[i][k], B = anim.F[j][k]; b.x = A[0] + (B[0] - A[0]) * u; b.y = A[1] + (B[1] - A[1]) * u; b.on = anim.on[j][k] && anim.on[i][k]; });
      if (f >= anim.F.length - 1) { const a = anim; anim = null; a.done(); } }
    if (ghost) { ghost.a += Math.atan2(Math.sin(ghost.ta - ghost.a), Math.cos(ghost.ta - ghost.a)) * Math.min(1, dt * 9); ghost.p += (ghost.tp - ghost.p) * Math.min(1, dt * 9); }
    draw(); raf = requestAnimationFrame(loop); }
  raf = requestAnimationFrame(loop);
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  function frames(s) {   // expand the server's compact frames into positions per frame
    const n = s.b0.length, F = [], ON = [], idx = {}; let cur = s.b0.map(b => [b[1], b[2]]), on = s.b0.map(b => !!b[3]); s.b0.forEach((b, i) => { idx[b[0]] = i; });
    const pk = {}; for (const [f, num] of s.pk) (pk[f] = pk[f] || []).push(idx[num]);
    F.push(cur.slice()); ON.push(on.slice());
    s.fr.forEach((fr, fi) => { cur = cur.slice(); on = on.slice(); (pk[fi] || []).forEach(i => { on[i] = false; }); for (let k = 0; k < fr.length; k += 3) cur[fr[k]] = [fr[k + 1] / 20, fr[k + 2] / 20]; F.push(cur); ON.push(on); });
    const last = s.end.map(b => [b[1], b[2]]); F.push(last); ON.push(on.map((o, i) => o && !!s.end[i][3]));
    return { F, on: ON }; }
  function shotText(s) { const n = nmr(), who = n.nm(s.by), you = s.by === me, why = (s.why || '').replace(/^Scratch: /, 'scratch, ').replace(/\.$/, '').toLowerCase();
    if (s.out === 'foul') return [`${you ? 'Foul' : who + ' fouled'}: ${why}`, 2.2];
    if (s.out === 'assign') return [`${you ? 'You are' : who + ' is'} ${s.assign}`, 1.6];
    if (s.out === 'break') return ['Good break!', 1.4];
    if (s.out === 'again') return [you ? 'In! Shoot again.' : `${who} sinks one`, 1.4];
    if (s.out === 'drynbreak') return ['Nothing dropped on the break', 1.4];
    if (s.out === 'win') return [`${you ? 'You sink' : who + ' sinks'} the 8!`, 2.2];
    if (s.out === 'lose') return [s.why || 'The 8 went down early', 2.4];
    return [s.pots && s.pots.length ? 'Wrong group: the turn passes' : '', 1.4]; }
  async function play(s) {
    const n = nmr(), cue = bs[0];
    if (s.by !== me && cue && cue.on) {   // show the friend's (or Relaxtay's) cue lining up before the balls roll
      if (!ghost) ghost = { a: aimA, p: 0, ta: aimA, tp: 0, show: true, who: n.plain(s.by) };
      ghost.who = n.plain(s.by); ghost.show = true; ghost.ta = s.a; ghost.tp = s.p * .3; if (s.ai) ctx.status(`${n.plain(s.by)} is lining up a shot…`);
      await sleep(s.ai ? 900 : 260); ghost.tp = s.p; await sleep(s.ai ? 600 : 260); }
    ghost = null; pending = null; aimA = s.a;
    bs = unpack(s.b0); const A = frames(s);
    await new Promise(res => { anim = { t: 0, F: A.F, on: A.on, done: res }; });
    bs = unpack(s.end); const [m, t] = shotText(s); if (m) say(m, t); hud(s.groups);
    await sleep(s.out === 'foul' || s.out === 'assign' ? 900 : 450);
  }
  async function runQueue() { if (playing) return; playing = true; try { while (queue.length && !dead) { const s = queue.shift(); await play(s); shown = s.id; } } finally { playing = false; }
    if (resync && v) { resync = false; queue = []; shown = seen = v.sid; bs = unpack(v.bs); } if (!dead) settle(); }
  function hud(groups) { if (!v || !room) return; const n = nmr(), gs = groups !== undefined ? groups : v.groups, over = room.status === 'over';
    for (const s of [0, 1]) { const el = $('#bfP' + s), ic = el.querySelector('i'), tx = el.querySelector('small'), g = gs && gs[s], left = g ? bs.filter(b => b.on && group(b.n) === g).length : 0;
      el.classList.toggle('on', !over && !anim && !playing && v.turn === s);
      if (g) { ic.style.display = ''; ic.style.background = g === 'solids' ? '#141c1e' : 'linear-gradient(#fff 0 26%,#017785 26% 74%,#fff 74%)'; }
      else ic.style.display = 'none';
      tx.innerHTML = `<b>${esc(n.nm(s))}</b>${n.off(s) ? '<span class="fk-off" title="not connected"></span>' : ''} · ${g ? (left ? `${g} ${left} left` : 'on the 8') : 'open table'}`; } }
  function settle() {
    if (dead || !v) return; if (!anim && !playing) bs = unpack(v.bs);
    hud(); K.footText($('#bfC'), room);
    const n = nmr(), N = $('#bfN');
    if (room.status === 'over') { N.style.display = 'none'; endPanel(); return; }
    if ($('#bfE').innerHTML) { $('#bfE').innerHTML = ''; fitBox(); } $('#bfL').style.display = '';
    const mine = v.turn === me, gs = v.groups && v.groups[me], on8 = gs && !bs.some(b => b.on && group(b.n) === gs);
    if (mine) { ghost = null; ctx.status(!v.broke ? 'Your break: drag back anywhere on the table, then let go.' : on8 ? 'Your shot: sink the grey 8 to win.' : gs ? `Your shot: aim for the ${gs}.` : 'Your shot.'); }
    else { ctx.status(`${n.plain(v.turn)}${v.broke ? ' is lining up a shot…' : ' breaks…'}${n.off(v.turn) ? ' (reconnecting…)' : ''}`);
      if (v.aim && v.aim.by === v.turn && v.aim.sid === v.sid) { if (!ghost) ghost = { a: aimA, p: 0, ta: v.aim.a, tp: v.aim.p, show: true, who: n.plain(v.turn) }; ghost.ta = v.aim.a; ghost.tp = v.aim.p; ghost.who = n.plain(v.turn); } }
    const showN = !mine && n.off(v.turn) && v.wait >= 30 && v.human[v.turn] !== false;
    N.style.display = showN ? 'block' : 'none'; if (showN) N.textContent = `Let Relaxtay take ${n.plain(v.turn)}’s shot`;
  }
  function endPanel() { const res = room.result || {}, n = nmr(), w = res.winners ? res.winners[0] : null, iw = w === me;
    let text;
    if (res.why === 'left') text = `${K.leaverName(room)} left the game.`;
    else if (res.why === 'foul8') text = `${res.by === me ? 'You' : n.plain(res.by)}: ${(res.text || 'the 8 went down early.').replace(/^./, c => c.toLowerCase())} That hands ${iw ? 'you' : n.plain(w)} the game.`;
    else text = iw ? 'You sank the 8 ball.' : `${n.plain(w)} sank the 8 ball.`;
    K.endCard($('#bfE'), room, client, res.why === 'left' ? 'Game over' : iw ? 'You win!' : `${n.plain(w)} wins!`, text);
    ctx.status((iw ? 'You win! ' : res.why === 'left' ? 'Game over. ' : `${n.plain(w)} wins. `) + 'Just for fun, no points.');
    $('#bfL').style.display = 'none'; fitBox(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  const canShoot = () => v && room && room.status === 'playing' && v.turn === me && !busy && !playing && !anim && !queue.length && bs[0] && bs[0].on;
  async function sendAim(force) { if (!drag) return; const t = Date.now(); if (!force && t - lastAimSent < 260) { clearTimeout(aimT); aimT = setTimeout(() => sendAim(true), 270); return; } lastAimSent = t;
    client.act({ type: 'aim', a: +drag.ang.toFixed(4), p: +drag.pow.toFixed(3) }).catch(() => { }); }
  async function shoot(a, p) { busy = true; pending = { a, p }; const r = await client.act({ type: 'shoot', a: +a.toFixed(5), p: +p.toFixed(4), sid: v.sid }); busy = false;
    if (!r || !r.ok) { pending = null; if (r && r.msg) ctx.status(r.msg); settle(); } }
  BOX.addEventListener('pointerdown', e => { e.preventDefault(); if (!canShoot()) { if (v && room && room.status === 'playing' && v.turn !== me) say('Wait for your turn', 1); return; }
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, ang: aimA, pow: 0 }; try { BOX.setPointerCapture(e.pointerId); } catch (_) { } });
  BOX.addEventListener('pointermove', e => { const d = drag; if (!d || d.id !== e.pointerId) return; const dx = d.x - e.clientX, dy = d.y - e.clientY, L = Math.hypot(dx, dy);
    if (L > 6) { d.ang = Math.atan2(dy, dx); d.pow = Math.min(1, L / PULL()); sendAim(); } else d.pow = 0; });
  BOX.addEventListener('pointerup', e => { const d = drag; if (!d || d.id !== e.pointerId) return; drag = null; clearTimeout(aimT); if (d.pow < .04) { say('Drag back further to shoot', 1.2); return; } if (!canShoot()) return; aimA = d.ang; shoot(d.ang, d.pow); });
  BOX.addEventListener('pointercancel', () => { drag = null; });
  BOX.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
  $('#bfN').onclick = async () => { $('#bfN').disabled = true; const r = await client.act({ type: 'nudge' }); $('#bfN').disabled = false; if (r && !r.ok && r.msg) ctx.status(r.msg); };
  function update(r) {
    room = r; if (!r.view) return; v = r.view; me = v.me;
    if (v.gid !== gid) { gid = v.gid; queue = []; anim = null; ghost = null; pending = null; shown = seen = v.sid; bs = unpack(v.bs); fitBox(); size(); settle(); if (!v.broke) say(v.turn === me ? 'You break' : `${nmr().plain(v.turn)} breaks`, 1.8); return; }
    const nw = (v.shots || []).filter(s => s.id > seen);
    if (nw.length && (nw[0].id !== seen + 1 || nw.some(s => !s.fr))) { if (playing) { resync = true; return; } queue = []; shown = seen = v.sid; bs = unpack(v.bs); settle(); return; }
    if (v.sid > seen && !nw.length) { if (playing) { resync = true; return; } shown = seen = v.sid; bs = unpack(v.bs); settle(); return; }
    if (nw.length) { seen = nw[nw.length - 1].id; queue.push(...nw); runQueue(); return; }
    if (!playing) settle();
  }
  const api = { update, destroy() { dead = true; cancelAnimationFrame(raf); RO && RO.disconnect(); window.removeEventListener('resize', onRz); clearTimeout(aimT); },
    room: () => room, view: () => v, idle: () => !busy && !playing && !anim && !queue.length, bs: () => bs, shown: () => shown,
    toScreen: (x, y) => { const r = C.getBoundingClientRect(); return [r.left + tx(x), r.top + ty(y)]; }, PULL };
  stage._bf = api; return api;
}

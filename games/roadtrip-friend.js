// Road Trip on 2 phones (twodev3-roadtrip-20261109, Tab for Ushey): "Play with a friend · 2 devices" = a race through the
// world's checkpoints. The host picks the world in the lobby. Each phone mounts the REAL solo game (roadtrip.js mountW, passed in
// by the hook at the top of its mount()) in Checkpoint-run mode, drives its own car with the solo physics, and streams where it
// is on the road; the friend's car is drawn in your world from those frames (interpolated ~100 ms behind, carried forward by its
// speed), with their name over it. Server: rooms-roadtrip.mjs (3-2-1, pause, race clock, finish order, Relaxtay in a left seat).
const Q = new URL(import.meta.url).search;
const KIT = import('./b3kit.js' + Q), RT = import('/play-preview/rtkit.js' + Q);
const LANE = 1.85, PAINT = [0x067a87, 0xd8433b];
const esc0 = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export function mountFriend(stage, ctx, H) {
  let inner = null, dead = false, mo = null, OP = null;
  const OK = 'rp:roadtrip2p:world', W = (H.WORLDS || []).map(w => w.id); let world = 'seaside'; try { world = localStorage.getItem(OK) || 'seaside'; } catch (e) { } if (!W.includes(world)) world = 'seaside';
  Promise.all([KIT, RT]).then(([K, R]) => { if (dead) return;
    inner = K.shell(stage, ctx, { game: 'roadtrip', gameName: 'Road Trip', sizes: [2], roomOpts: () => ({ world }), make: (el, c, cl) => game(el, c, cl, K, R, H) });
    OP = document.createElement('div'); OP.className = 'rf-optwrap'; stage.insertBefore(OP, stage.firstChild);
    const LB = stage.querySelector('.fkLobby');
    const drawOpts = () => { const show = LB && LB.style.display !== 'none' && LB.querySelector('#rmHost') && stage.querySelector('.fkGame').style.display === 'none';
      if (!show) { if (OP.innerHTML) OP.innerHTML = ''; return; } if (OP.querySelector('.rf-opts')) return;
      OP.innerHTML = `<style>.rf-opts{max-width:760px;margin:0 auto 12px;background:#fff;border:1px solid var(--line);border-radius:18px;padding:12px 14px;box-shadow:0 1px 2px rgba(1,60,68,.06)}
        .rf-opts>b{display:block;font-weight:800;font-size:14px;color:var(--ink2);margin:0 2px 8px}.rf-opts small{display:block;color:var(--muted);font-weight:600;font-size:12.5px;margin:8px 2px 0}
        .rf-ws{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}@media (max-width:520px){.rf-ws{grid-template-columns:repeat(2,minmax(0,1fr))}}
        .rf-ws button{font:inherit;border:2px solid var(--t200,#cfe3e5);background:#fff;border-radius:14px;padding:0 0 6px;overflow:hidden;cursor:pointer;text-align:left;min-width:0;color:var(--ink2)}
        .rf-ws button.on{border-color:var(--brand,#017785);box-shadow:0 0 0 2px var(--brand,#017785)}
        .rf-ws i{display:block;aspect-ratio:16/9;background-size:cover;background-position:center}.rf-ws b{display:block;font-size:14px;font-weight:800;padding:5px 8px 0}.rf-ws em{display:block;font-style:normal;font-size:11.5px;color:var(--muted);font-weight:600;padding:0 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}</style>
        <div class="rf-opts"><b>Pick the world</b><div class="rf-ws" role="group" aria-label="World">${(H.WORLDS || []).map(w => `<button data-o="${w.id}" class="${w.id === world ? 'on' : ''}" aria-label="${esc0(w.name)}"><i style="background-image:${H.THUMBS && H.THUMBS[w.id] ? `url(${H.THUMBS[w.id]})` : w.grad}"></i><b>${esc0(w.name)}</b><em>${esc0(w.sub)}</em></button>`).join('')}</div><small>The host picks. You both race the same road through every checkpoint; first to the finish wins.</small></div>`;
      OP.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { world = b.dataset.o; try { localStorage.setItem(OK, world); } catch (e) { } OP.querySelectorAll('[data-o]').forEach(x => x.classList.toggle('on', x === b)); }); };
    mo = new MutationObserver(drawOpts); mo.observe(stage, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] }); drawOpts();
  }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; });
  return { destroy() { dead = true; mo && mo.disconnect(); inner && inner.destroy(); } };
}
const fmtR = ms => { ms = Math.max(0, ms || 0); const s = ms / 1000, m = Math.floor(s / 60); return m + ':' + (s % 60).toFixed(1).padStart(4, '0'); };
const fmtS = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const wrapA = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
const ord = n => n === 1 ? '1st' : n === 2 ? '2nd' : n + 'th';
function game(stage, ctx, client, K, RT, H) {
  const esc = K.esc;
  let room = null, v = null, me = 0, gid = null, L = null, dead = false, ended = false, W = null, API = null, wGid = null, ghost = null, S0 = 0, placed = false, sentFin = false, hb = 0, seq = 0, mo = null;
  const buf = RT.frameBuffer(40), stat = { rx: 0, rxN: 0, rxT: 0, lat: [], sent: null, fps: 0 };
  stage.innerHTML = `<style>
  .rf-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 2px 8px;font-weight:700;color:var(--muted);font-size:13px}.rf-top .fk-foot{margin:0;flex:1}
  .rf-host .rt-ov{display:none!important}.rf-host .rt-pills .rt-pill.hot:first-child{display:none}
  .rf-race{display:none;align-items:center;gap:6px 10px;flex-wrap:wrap;font:800 13.5px Manrope,system-ui,sans-serif;color:var(--ink2,#0d1517);font-variant-numeric:tabular-nums;min-width:0}
  .rf-race span{display:inline-flex;align-items:center;gap:5px;white-space:nowrap}.rf-race span.t{color:var(--muted)}.rf-race i{display:inline-block;width:10px;height:10px;border-radius:50%}
  .rf-race b{background:var(--brand,#017785);color:#fff;border-radius:8px;padding:1px 7px}
  .rf-tag{position:absolute;left:0;top:0;transform:translate(-50%,-100%);background:rgba(13,21,23,.78);color:#fff;font:800 13px Manrope,system-ui,sans-serif;padding:3px 9px;border-radius:10px;white-space:nowrap;pointer-events:none;z-index:2;display:none;border-bottom:3px solid #ff8a80}
  .rf-ov{position:absolute;inset:0;display:none;align-items:center;justify-content:center;padding:14px;background:rgba(1,52,58,.38);z-index:5}
  .rf-card{background:#014b54;color:#fff;border-radius:22px;padding:20px 22px 18px;box-shadow:0 10px 40px rgba(13,21,23,.3);text-align:center;width:min(92%,420px);max-height:100%;overflow:auto}
  .rf-card img{width:min(50%,180px);height:auto;display:block;margin:0 auto 10px}.rf-card h3{font-family:Gilda,Georgia,serif;font-weight:400;font-size:25px;margin:2px 0 6px;color:#fff}
  .rf-card p{margin:0 0 12px;color:#d9eef0;font-size:15px;line-height:1.4}.rf-card .big{font:800 64px Manrope,system-ui,sans-serif;margin:2px 0 6px;line-height:1}
  .rf-card .vs{display:flex;justify-content:center;gap:14px;font:800 15px Manrope,sans-serif;margin:0 0 10px}.rf-card .vs i{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:6px;vertical-align:-1px;border:2px solid #fff}
  .rf-go{display:block;width:100%;min-height:54px;border:0;border-radius:16px;background:#fff;color:#014b54;font:800 18px Manrope,system-ui,sans-serif;touch-action:manipulation}
  .rf-mini{position:absolute;left:50%;bottom:44%;transform:translateX(-50%);background:rgba(1,119,133,.94);color:#fff;font:800 17px Manrope,sans-serif;padding:9px 18px;border-radius:16px;z-index:4;display:none;text-align:center;pointer-events:none;box-shadow:0 8px 24px rgba(0,0,0,.2)}
  .rf-mini small{display:block;font-size:13px;font-weight:700;opacity:.9}
  </style><div id="rfE"></div><div class="rf-top"><div class="rf-race" id="rfRace"></div>${K.footHTML('rf')}</div><div class="rf-host" id="rfH"></div>`;
  const $ = q => stage.querySelector(q), HOST = $('#rfH');
  K.leaveButton($('#rfL'), client);
  let OV = null, RACE = null, TAG = null, MINI = null;
  const nmr = () => K.namer(room, v), fname = () => room && v ? nmr().plain(1 - me) : 'Friend';
  const mineC = () => PAINT[me], frC = () => PAINT[1 - me], hex = c => '#' + c.toString(16).padStart(6, '0');
  // ---- the world (the real solo game)
  function mountWorld() {
    destroyWorld(); wGid = v.gid; placed = false; sentFin = false; S0 = 0; lastSent = null; stat.sent = null;
    const c2 = { ...ctx, variant: { id: 'race2p', mode: 'run', name: 'Race' }, status: () => { }, win: () => { }, lose: () => { } };
    try { localStorage.setItem('rp:roadtrip:paint', String(me === 0 ? 0 : 1)); } catch (e) { }
    W = H.mountWorld(HOST, c2, v.world);
    const BOX = HOST.querySelector('.rt-box');
    BOX.insertAdjacentHTML('beforeend', `<div class="rf-tag" id="rfTag"></div><div class="rf-mini" id="rfMini"></div><div class="rf-ov" id="rfO"></div>`);
    OV = BOX.querySelector('#rfO'); RACE = $('#rfRace'); TAG = BOX.querySelector('#rfTag'); MINI = BOX.querySelector('#rfMini');
    TAG.style.borderBottomColor = hex(frC());
    API = HOST._roadtrip; overlay();
  }
  function destroyWorld() { if (mo) { mo.disconnect(); mo = null; } if (W) { try { W.destroy(); } catch (e) { console.error(e); } } W = null; API = null; ghost = null; HOST.innerHTML = ''; }
  function whenReady() {   // the road is built: hide the solo start card, put my car on the grid, add the friend's car
    if (!API || !API.ready || placed) return; placed = true;
    const { car, S, T } = API; S0 = car.prog;
    try { ghost = makeGhost(API, frC()); } catch (e) { console.error(e); ghost = null; }
    const toast = HOST.querySelector('.rt-toast'); if (toast && window.MutationObserver) { mo = new MutationObserver(() => { const m = /^(Checkpoint \d+!) \+\d+ s$/.exec(toast.textContent); if (m) toast.textContent = m[1]; }); mo.observe(toast, { childList: true, characterData: true, subtree: true }); }
    const my = v.c[me], running = v.ph === 'race' && (my[0] > 0.5 || v.ms > 0);
    API.teleport(S0 + v.grid[me], LANE); car.prog = S0 + v.grid[me]; car.v = 0;
    if (running && !my[5]) { API.start(); S.startProg = car.prog; jumpTo(my[0], my[1], my[4]); S.t = v.ms / 1000; }
    else if (my[5]) { API.start(); S.startProg = car.prog; jumpTo(my[0], my[1], my[4]); S.done = true; S.state = 'end'; sentFin = true; }
    API.hook = hook; send(true);
  }
  function jumpTo(rp, lat, cp) { const { car, S, T, gates } = API; const p = T.at(S.startProg + rp, lat); car.x = p.x; car.z = p.z; car.y = p.y; car.h = Math.atan2(p.tx, p.tz); car.i = p.i; car.lat = lat; car.prog = S.startProg + rp; car.v = 0;
    S.next = Math.min(cp, gates.length); gates.forEach((g, k) => { g.passed = k < S.next; }); }
  function makeGhost(A, color) {
    const arr = A.scene.children.filter(o => o.isInstancedMesh); let tri = null;
    for (let k = 0; k + 2 < arr.length; k++) { const a = arr[k], c = arr[k + 2]; if (a.material && a.material.metalness === .5 && Math.abs(a.material.roughness - .32) < 1e-6 && c.count === a.count * 4) { tri = [a, arr[k + 1], c]; break; } }
    if (!tri) return null;
    const Mesh = Object.getPrototypeOf(tri[0].constructor), O3 = Object.getPrototypeOf(A.scene.constructor), Mat = tri[0].material.constructor;
    const root = new O3(), body = new Mesh(tri[0].geometry, new Mat({ color, metalness: .5, roughness: .32, envMapIntensity: 1.2 })), trim = new Mesh(tri[1].geometry, tri[1].material);
    [body, trim].forEach(m => { m.castShadow = true; m.receiveShadow = true; root.add(m); });
    for (const w of [[.82, .36, 1.35], [-.82, .36, 1.35], [.82, .36, -1.35], [-.82, .36, -1.35]]) { const m = new Mesh(tri[2].geometry, tri[2].material); m.position.set(w[0], w[1], w[2]); m.castShadow = true; root.add(m); }
    root.visible = false; A.scene.add(root); const V3 = A.camera.position.constructor; return { root, v3: new V3() };
  }
  // ---- every frame of the game (runs inside its own loop, before its physics and render)
  function hook(dt) {
    if (dead || !API) return; const { S, car, T, camera } = API;
    if (S.state === 'run') S.left = 9999;   // no clock in a race
    if (S.done && !sentFin && S.next >= API.gates.length) { sentFin = true; send(true); }
    else send(false);
    placeGhost(); hud();
  }
  function friendNow() {
    const t = L ? L.serverNow() - 100 : 0; const [a, b, k] = buf.at(t); if (!a || !a.view || !b.view) return v ? v.c[1 - me] : null;
    const A = a.view.c[1 - me], B = b.view.c[1 - me]; if (!A || !B) return null; const lerp = (x, y) => x + (y - x) * k;
    let rp = lerp(A[0], B[0]); const run = v && v.ph === 'race' && v.cd <= 0 && v.pause < 0 && !B[5]; if (run) rp += Math.max(0, B[3]) * .1;
    return [rp, lerp(A[1], B[1]), lerp(A[2], B[2]), B[3], B[4], B[5]];
  }
  function placeGhost() {
    if (!ghost || !API || !v) { if (TAG) TAG.style.display = 'none'; return; } const f = friendNow(); if (!f) return;
    const { T, camera } = API, s = S0 + v.grid[1 - me] + f[0], p = T.at(s, f[1]), yaw = Math.atan2(p.tx, p.tz) + f[2];
    ghost.root.position.set(p.x, p.y, p.z); ghost.root.rotation.y = yaw; ghost.root.visible = true;
    const d = (f[0] + v.grid[1 - me]) - (myRp() + v.grid[me]); ghost.gap = d;
    const q = ghost.v3.set(p.x, p.y + 2.3, p.z).project(camera), BOX = OV && OV.parentNode;
    if (BOX && q.z < 1 && q.z > -1 && Math.abs(q.x) < 1.1 && q.y > -1 && q.y < 1.2 && Math.abs(d) < 320) { const w = BOX.clientWidth, h = BOX.clientHeight, tw = TAG.offsetWidth || 90;
      TAG.style.display = 'block'; TAG.style.left = Math.round(Math.max(tw / 2 + 6, Math.min(w - tw / 2 - 6, (q.x + 1) / 2 * w))) + 'px'; TAG.style.top = Math.round(Math.max(40, (1 - q.y) / 2 * h)) + 'px'; const txt = `${fname()} · ${Math.round(Math.abs(d))} m`; if (TAG.textContent !== txt) TAG.textContent = txt; }
    else TAG.style.display = 'none';
  }
  const myRp = () => API && API.S && API.S.state !== 'ready' ? API.car.prog - API.S.startProg : 0;
  let lastSent = null;
  function send(now) {
    if (!L || !API || !API.ready || !placed || document.hidden) return; const { car, S, T } = API, i = car.i;
    const o = { q: ++seq, p: +myRp().toFixed(1), l: +car.lat.toFixed(2), d: +wrapA(car.h - Math.atan2(T.TX[i], T.TZ[i])).toFixed(2), v: +car.v.toFixed(1), cp: S.next, rdy: 1 };
    if (sentFin) o.fin = 1; if (!v || !v.ng) { o.tot = API.gateS[API.gateS.length - 1]; o.gs = API.gateS.map(x => +x.toFixed(1)); }
    if (!stat.sent && o.v > 3 && seq % 15 === 0) stat.sent = { p: o.p, at: performance.now() };
    lastSent = o; if (now) L.now(o); else L.input(o);
  }
  // ---- HUD: positions, gap, race clock
  function hud() {
    if (!RACE || !v || !room || !placed) return; const f = friendNow(), mine = v.c[me]; if (!f) return;
    const myP = myRp() + v.grid[me], frP = f[0] + v.grid[1 - me], myFin = mine[5] || (API && API.S.done && sentFin), frFin = f[5];
    let first = myFin && frFin ? mine[5] <= f[5] : myFin ? true : frFin ? false : myP >= frP;
    const tms = v.ms + (v.ph === 'race' && v.cd <= 0 && v.pause < 0 && L ? Math.max(0, L.serverNow() - (lastFrameT || L.serverNow())) : 0);
    const gap = Math.round(Math.abs(frP - myP));
    const h = `<span><i style="background:${hex(mineC())}"></i><b>You ${first ? '1st' : '2nd'}</b></span><span><i style="background:${hex(frC())}"></i>${esc(fname())} ${frFin ? 'finished' : (first ? gap + ' m behind' : gap + ' m ahead')}</span><span class="t">${fmtR(myFin && mine[5] ? mine[5] : tms).replace(/\.\d$/, '')}</span>`;
    if (RACE.innerHTML !== h) RACE.innerHTML = h; const live = room.status === 'playing' && v.ph === 'race'; RACE.style.display = live ? 'flex' : 'none'; const fc = $('#rfC'); if (fc) fc.style.display = live ? 'none' : '';
    let mini = '';
    if (v.ph === 'race' && v.ff != null && !room.result) { if (myFin) mini = `You finished ${first ? '1st' : '2nd'}!<small>${frFin ? '' : `Waiting for ${esc(fname())} · ${fmtS(v.left)}`}</small>`; else if (frFin) mini = `${esc(fname())} finished!<small>${fmtS(v.left)} left to reach the finish</small>`; }
    if (mini && MINI.innerHTML !== mini) MINI.innerHTML = mini; MINI.style.display = mini ? 'block' : 'none';
  }
  // ---- overlays: loading, 3-2-1, waiting for the friend
  function overlay() {
    if (!OV || !v || !room) return; let h = ''; const nb = nmr();
    const vs = `<div class="vs"><span><i style="background:${hex(mineC())}"></i>You</span><span><i style="background:${hex(frC())}"></i>${esc(fname())}</span></div>`;
    const wn = (H.WORLDS || []).find(w => w.id === v.world), wname = wn ? wn.name : 'Road Trip';
    if (room.status !== 'playing') h = '';
    else if (v.ph === 'load') h = `<div class="rf-card"><img src="/play-preview/img/logo-white.png" alt="Relaxtay"><h3>${esc(wname)} race</h3>${vs}<p>${API && API.ready ? `Waiting for ${esc(fname())}’s road to load…` : 'Building the road…'}</p></div>`;
    else if (v.pause >= 0 && v.pause !== me) h = `<div class="rf-card"><img src="/play-preview/img/logo-white.png" alt="Relaxtay"><h3>Waiting for ${esc(fname())}…</h3><p>Both cars are stopped until they’re back.</p>${v.wait >= 30 ? `<button class="rf-go" id="rfN">Let Relaxtay drive for ${esc(fname())}</button>` : ''}</div>`;
    else if (v.pause === me) h = `<div class="rf-card"><img src="/play-preview/img/logo-white.png" alt="Relaxtay"><h3>Back in the race</h3><p>Getting going again…</p></div>`;
    else if (v.cd > 0) h = `<div class="rf-card"><img src="/play-preview/img/logo-white.png" alt="Relaxtay"><h3>${v.ms > 0 ? 'Back in the race' : esc(wname) + ' race'}</h3>${vs}<div class="big">${Math.ceil(v.cd)}</div><p>${v.ms > 0 ? 'Get ready…' : `Race through all ${v.ng || 'the'} checkpoints. First to the finish wins. Hold Gas, steer with the wheel.`}</p></div>`;
    if (h) { if (OV.innerHTML !== h) { OV.innerHTML = h; const b = OV.querySelector('#rfN'); if (b) b.onclick = async () => { b.disabled = true; const r = await client.act({ type: 'nudge' }); if (r && !r.ok && r.msg) ctx.status(r.msg); }; } OV.style.display = 'flex'; } else OV.style.display = 'none';
  }
  // ---- what the server says -> the game
  let lastFrameT = 0;
  function apply() {
    if (!v || dead) return; if (!W || wGid !== v.gid) { if (room.status === 'playing') mountWorld(); else return; }
    if (API && API.ready && !placed) whenReady();
    if (API && placed) { const { S } = API; const go = v.ph === 'race' && v.cd <= 0 && v.pause < 0 && room.status === 'playing';
      if (go && S.state === 'ready') { API.start(); S.startProg = API.car.prog; ctx.status(`Go! Race ${fname()} to the finish.`); }
      if (!go && S.state === 'run' && !S.paused) API.pause(); if (go && S.paused) API.resume();
      if (room.status === 'over' && S.state === 'run') { S.state = 'end'; API.input.gas = 0; } }
    overlay(); hud();
  }
  function onFrame(f) {
    if (dead || !f || f.gone || !f.view) return; const nv = f.view, now = performance.now();
    stat.rxN++; if (now - stat.rxT >= 1000) { stat.rx = Math.round(stat.rxN * 1000 / (now - stat.rxT || 1)); stat.rxN = 0; stat.rxT = now; }
    if (stat.sent && nv.c[nv.me] && nv.c[nv.me][0] >= stat.sent.p - .05 && f.t) { stat.lat.push(Math.round(now - stat.sent.at)); if (stat.lat.length > 60) stat.lat.shift(); stat.sent = null; }
    if (v && nv.gid !== v.gid) buf.clear();
    buf.push(f); v = nv; me = nv.me; lastFrameT = f.t || 0; room = { ...(room || {}), ...f, view: nv };
    apply();
  }
  function endPanel() {
    const res = room.result || {}, n = nmr(), t = res.times || [null, null], order = res.order || [0, 1], iw = res.winners && res.winners.length === 1 && res.winners[0] === me;
    const line = order.map((s, k) => `${ord(k + 1)} ${s === me ? 'You' : n.plain(s)} ${t[s] ? fmtR(t[s]) : `(checkpoint ${Math.min((res.cp || [])[s] || 0, res.ng || 0)} of ${res.ng || '?'})`}`).join(' · ');
    let title, text;
    if (res.why === 'left') { title = 'Race over'; text = `${K.leaverName(room)} left the race.`; }
    else { title = res.tie ? 'A dead heat!' : iw ? 'You win!' : `${n.plain(res.winners ? res.winners[0] : 1 - me)} wins!`; text = line + '.'; }
    K.endCard($('#rfE'), room, client, title, text); ctx.status(title + ' Just for fun, no points.'); $('#rfL').style.display = 'none'; window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function update(r) {
    const first = !room; room = { ...r, view: r.view || (room && room.view) }; if (r.view) { if (!v || r.view.gid !== v.gid) { v = r.view; me = v.me; } }
    if (!L && r.code) { L = RT.rtLink(r.code, onFrame); hb = setInterval(() => { if (L && !document.hidden && API && API.ready && placed) send(false); }, 250); }
    if (r.status === 'over') { if (!ended) { ended = true; endPanel(); } }
    else if (ended) { ended = false; $('#rfE').innerHTML = ''; $('#rfL').style.display = ''; buf.clear(); ctx.status(`New race with ${fname()}.`); }
    K.footText($('#rfC'), r);
    if (first) ctx.status(`Road Trip race with ${fname()}. Hold Gas and steer; first through every checkpoint to the finish wins.`);
    apply();
  }
  const rdyPoll = setInterval(() => { if (API && API.ready && !placed && v) { whenReady(); overlay(); } }, 150);
  const api = { update, destroy() { dead = true; clearInterval(hb); clearInterval(rdyPoll); destroyWorld(); L && L.close(); },
    room: () => room, view: () => v, stat, me: () => me, api: () => API, ghost: () => ghost, friendNow, myRp };
  stage._rf = api; return api;
}

// Beat Tap: notes fall down 3 or 4 lanes; tap the lane as each note reaches the line (Nov 8 2026, newh-beattap).
// All music is original and made right here in the browser with WebAudio (drums, bass, pads and a marimba-style lead, from code).
// The chart is built from the same melody, so every note you tap is a real note in the song. Audio sync offset is adjustable.
export const SONGS = {
  sunrise: { name: 'Poolside Sunrise', bpm: 88, root: 60, prog: [0, 5, 3, 4], lanes: 3, bars: 20, lead: 1.9, seed: 11, mood: 'day', scale: [0, 2, 4, 7, 9, 12, 14, 16] },
  lullaby: { name: 'Hot Tub Lullaby', bpm: 76, root: 57, prog: [0, 3, 4, 0], lanes: 3, bars: 16, lead: 2.0, seed: 7, mood: 'day', scale: [0, 2, 4, 7, 9, 12, 14, 16] },
  dunes: { name: 'Desert Dunes Groove', bpm: 108, root: 62, prog: [0, 5, 3, 4], lanes: 4, bars: 26, lead: 1.55, seed: 23, mood: 'dusk', minor: true, scale: [0, 3, 5, 7, 10, 12, 15, 17] },
  rooftop: { name: 'Rooftop Night Swim', bpm: 128, root: 64, prog: [0, 4, 5, 3], lanes: 4, bars: 32, lead: 1.25, seed: 41, mood: 'night', scale: [0, 2, 4, 7, 9, 12, 14, 16] },
};
const DENS = { easy: { p8: 0, p4: 0.8, p16: 0, chord: 0 }, medium: { p8: 0.42, p4: 0.9, p16: 0, chord: 0.05 }, hard: { p8: 0.62, p4: 0.95, p16: 0.22, chord: 0.14 } };
export const WIN = { perfect: 0.05, great: 0.095, good: 0.14 };
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const TAU = Math.PI * 2, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// One song = drums + bass + pad + lead events on a 16th grid, plus a chart made from the lead.
export function compose(song, diff) {
  const R = rng(song.seed * 131 + (diff === 'hard' ? 3 : diff === 'medium' ? 2 : 1)), spb = 60 / song.bpm, s16 = spb / 4, INTRO = 2, D = DENS[diff] || DENS.medium;
  const ev = [], notes = [], N = song.lanes, maj = !song.minor;
  const chordOf = b => { const deg = song.prog[b % 4], third = (maj ? [0, 2, 4, 5, 7, 9, 11] : [0, 2, 3, 5, 7, 8, 10]); const r = third[deg % 7]; return [r, third[(deg + 2) % 7] + ((deg + 2) >= 7 ? 12 : 0), third[(deg + 4) % 7] + ((deg + 4) >= 7 ? 12 : 0)]; };
  const total = INTRO + song.bars + 1; let last = 3, lastT = -1;
  for (let b = 0; b < total; b++) {
    const t0 = b * 16 * s16, ch = chordOf(b), body = b >= INTRO && b < INTRO + song.bars, outro = b === total - 1;
    // drums
    for (let i = 0; i < 16; i++) { const t = t0 + i * s16;
      if (outro) { if (i === 0) { ev.push({ t, k: 'kick' }); ev.push({ t, k: 'crash' }); } continue; }
      if (b < INTRO) { if (i % 4 === 0) ev.push({ t, k: 'stick', v: i === 0 ? 1 : .7 }); continue; }
      if (i % 4 === 0 && (i !== 8 || song.bpm > 100)) ev.push({ t, k: 'kick' });
      if (i === 4 || i === 12) ev.push({ t, k: 'snare' });
      if (i % 2 === 0 || (song.bpm > 100 && R() < .3)) ev.push({ t, k: 'hat', v: i % 4 === 2 ? 1 : .55 });
      if (song.bpm < 100 && i === 14 && R() < .5) ev.push({ t, k: 'shaker' }); }
    if (outro) { ch.forEach(n => ev.push({ t: t0, k: 'pad', n: song.root + n, d: spb * 3 })); ev.push({ t: t0, k: 'bass', n: song.root - 24, d: spb * 2 }); continue; }
    // pad + bass
    if (b >= INTRO - 1) ch.forEach(n => ev.push({ t: t0, k: 'pad', n: song.root + n - 12, d: spb * 4 }));
    if (b >= INTRO) for (let i = 0; i < 16; i += (song.bpm > 100 ? 2 : 4)) { const nn = song.root - 24 + (i === 6 || i === 14 ? ch[2] : ch[0]); ev.push({ t: t0 + i * s16, k: 'bass', n: nn, d: s16 * (song.bpm > 100 ? 1.6 : 3) }); }
    if (!body) continue;
    // lead melody -> chart
    const phrase = (b - INTRO) % 4;
    for (let i = 0; i < 16; i++) {
      const beat = i % 4 === 0, eighth = i % 2 === 0, p = beat ? D.p4 : eighth ? D.p8 : D.p16, end = phrase === 3 && i >= 12;
      if (end && i > 12) continue;
      if (R() > p) continue;
      const t = t0 + i * s16; if (t - lastT < (diff === 'easy' ? spb * .99 : diff === 'medium' ? s16 * 1.99 : s16 * .99)) continue;
      // melodic step from the last degree, pulled toward chord tones on strong beats
      let deg = clamp(last + Math.round((R() - .5) * 4), 0, song.scale.length - 1); if (beat) { const tones = song.scale.map((v, k) => [k, v % 12]).filter(([, v]) => ch.some(c => c % 12 === v)).map(([k]) => k); if (tones.length) deg = tones.reduce((a, k) => Math.abs(k - deg) < Math.abs(a - deg) ? k : a, tones[0]); }
      if (deg === last && R() < .5) deg = clamp(deg + (R() < .5 ? -1 : 1), 0, song.scale.length - 1);
      last = deg; lastT = t; const pitch = song.root + song.scale[deg], lane = Math.min(N - 1, Math.floor(deg * N / song.scale.length));
      ev.push({ t, k: 'lead', n: pitch, d: eighth ? s16 * 2.5 : s16 * 1.5 });
      notes.push({ t, lane });
      if (beat && i === 0 && R() < D.chord) { let l2 = (lane + 1 + Math.floor(R() * (N - 1))) % N; notes.push({ t, lane: l2, chord: true }); ev.push({ t, k: 'lead', n: pitch + (maj ? 4 : 3), d: s16 * 2 }); }
    }
  }
  ev.sort((a, b) => a.t - b.t); notes.sort((a, b) => a.t - b.t || a.lane - b.lane);
  return { ev, notes, end: total * 16 * s16 - 16 * s16 + spb * 3, spb, intro: INTRO * 16 * s16 };
}
const mtof = n => 440 * Math.pow(2, (n - 69) / 12);
function env(g, t, a, peak, dec) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec); }
export function voice(A, master, noiseBuf, e, at) {
    const t = at; let o, g, f, n;
    switch (e.k) {
      case 'kick': o = A.createOscillator(); g = A.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(45, t + .14); env(g, t, .003, .9, .32); o.connect(g); g.connect(master); o.start(t); o.stop(t + .4); break;
      case 'snare': case 'stick': case 'hat': case 'shaker': case 'crash': {
        n = A.createBufferSource(); n.buffer = noiseBuf; f = A.createBiquadFilter(); g = A.createGain();
        const P = { snare: ['bandpass', 1900, .32, .16], stick: ['highpass', 3000, .22 * (e.v || 1), .05], hat: ['highpass', 7500, .12 * (e.v || 1), .045], shaker: ['highpass', 5000, .08, .09], crash: ['highpass', 5000, .22, 1.2] }[e.k];
        f.type = P[0]; f.frequency.value = P[1]; env(g, t, .002, P[2], P[3]); n.connect(f); f.connect(g); g.connect(master); n.start(t); n.stop(t + P[3] + .05);
        if (e.k === 'snare') { o = A.createOscillator(); const g2 = A.createGain(); o.type = 'triangle'; o.frequency.value = 190; env(g2, t, .002, .25, .09); o.connect(g2); g2.connect(master); o.start(t); o.stop(t + .15); }
        if (e.k === 'stick') { o = A.createOscillator(); const g2 = A.createGain(); o.frequency.value = 1700; env(g2, t, .001, .18 * (e.v || 1), .04); o.connect(g2); g2.connect(master); o.start(t); o.stop(t + .08); }
        break; }
      case 'bass': o = A.createOscillator(); o.type = 'triangle'; o.frequency.value = mtof(e.n); g = A.createGain(); env(g, t, .01, .42, e.d); f = A.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 700; o.connect(f); f.connect(g); g.connect(master); o.start(t); o.stop(t + e.d + .1); break;
      case 'pad': for (const dt of [-4, 4]) { o = A.createOscillator(); o.type = 'sine'; o.frequency.value = mtof(e.n); o.detune.value = dt; g = A.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.05, t + .25); g.gain.setValueAtTime(.05, t + e.d * .7); g.gain.exponentialRampToValueAtTime(.0001, t + e.d); o.connect(g); g.connect(master); o.start(t); o.stop(t + e.d + .05); } break;
      case 'lead': { o = A.createOscillator(); o.type = 'sine'; o.frequency.value = mtof(e.n); g = A.createGain(); env(g, t, .004, .3, Math.max(.25, e.d * 1.4)); const o2 = A.createOscillator(); o2.type = 'sine'; o2.frequency.value = mtof(e.n) * 4; const g2 = A.createGain(); env(g2, t, .002, .06, .08); o.connect(g); o2.connect(g2); g.connect(master); g2.connect(master); o.start(t); o2.start(t); o.stop(t + e.d * 1.5 + .3); o2.stop(t + .15); break; }
      case 'tick': o = A.createOscillator(); o.frequency.value = e.n || 1320; g = A.createGain(); env(g, t, .001, .25, .05); o.connect(g); g.connect(master); o.start(t); o.stop(t + .1); break;
    } }
// Render a whole song offline (used to put the real music under the how-to video)
export async function render(songId, diff, sr = 44100) { const song = SONGS[songId], c = compose(song, diff), OA = window.OfflineAudioContext || window.webkitOfflineAudioContext, A = new OA(1, Math.ceil(sr * (c.end + 2)), sr);
  const m = A.createGain(); m.gain.value = .55; const comp = A.createDynamicsCompressor(); m.connect(comp); comp.connect(A.destination); const nb = A.createBuffer(1, sr * .5, sr), d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  for (const e of c.ev) voice(A, m, nb, e, e.t + .05); const buf = await A.startRendering(); return { data: buf.getChannelData(0), sr, lead: .05 }; }
export function mount(stage, ctx) {
  const V = ctx.variant || {}, diff = V.diff || 'medium', SONG = SONGS[V.song] || SONGS.dunes, VS = V.mode === 'vs', PASS = V.pass || 70, LN = SONG.lanes;
  const OFFK = 'rp:beattap:offset', BESTK = 'rp:beattap:best:' + (V.id || V.song);
  let offset = clamp(+localStorage.getItem(OFFK) || 0, -300, 300);
  const C0 = compose(SONG, diff), NOTES = C0.notes.map(n => ({ ...n, hit: 0, j: null })), EV = C0.ev;
  const aiAcc = VS ? (V.ai || 84) : 0;
  const pal = SONG.mood === 'night' ? { top: '#0d1517', bot: '#01303a', lane: 'rgba(255,255,255,.06)', ln: 'rgba(255,255,255,.14)', txt: '#ffffff' } : SONG.mood === 'dusk' ? { top: '#3d4548', bot: '#014b54', lane: 'rgba(255,255,255,.07)', ln: 'rgba(255,255,255,.16)', txt: '#ffffff' } : { top: '#017785', bot: '#014b54', lane: 'rgba(255,255,255,.08)', ln: 'rgba(255,255,255,.2)', txt: '#ffffff' };
  stage.innerHTML = `<style>
  .bt-wrap{display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none}
  .bt-hud{display:flex;gap:8px}.bt-hud div{flex:1;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .bt-hud b{font-size:18px;color:var(--brand-dd);font-variant-numeric:tabular-nums}.bt-hud small{font-weight:700;color:var(--muted);font-size:12px}
  .bt-box{position:relative;width:100%;height:clamp(300px,calc(100svh - 420px),980px);border-radius:20px;overflow:hidden;box-shadow:var(--sh);background:#014b54;touch-action:none}
  .bt-c{display:block;width:100%;height:100%;touch-action:none}
  .bt-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(1,30,34,.35);overflow:auto}
  .bt-card{background:#014b54;color:#fff;border-radius:22px;padding:20px 20px 16px;box-shadow:0 10px 40px rgba(13,21,23,.35);text-align:center;width:min(94%,440px)}
  .bt-card img{width:min(52%,190px);height:auto;display:block;margin:0 auto 10px}
  .bt-card h3{font-family:Gilda,Georgia,serif;font-weight:400;font-size:27px;margin:2px 0 6px;color:#fff}.bt-card p{margin:0 0 14px;color:#d9eef0;font-size:15px;line-height:1.45}
  .bt-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:#fff;color:#014b54;font:800 19px Manrope,system-ui,sans-serif;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .bt-go:active{background:#d9eef0}
  .bt-sync{display:flex;align-items:center;gap:8px;margin:0 0 12px;background:rgba(255,255,255,.08);border-radius:16px;padding:6px}
  .bt-sync span{flex:1;font-weight:700;font-size:14px;color:#d9eef0}.bt-sync b{color:#fff;font-variant-numeric:tabular-nums}
  .bt-sb{min-width:56px;min-height:56px;border:0;border-radius:14px;background:rgba(255,255,255,.14);color:#fff;font:800 22px Manrope,system-ui,sans-serif;touch-action:manipulation}
  .bt-sb.t{font-size:15px;padding:0 12px}
  .bt-big{display:block;width:100%;min-height:96px;border:0;border-radius:18px;background:#fff;color:#014b54;font:800 20px Manrope,system-ui,sans-serif;margin:6px 0 10px;touch-action:none}
  .bt-big.on{background:#d9eef0}
  .bt-ctl{display:grid;grid-template-columns:repeat(${LN},1fr);gap:10px;touch-action:none}
  .bt-ctl button{min-height:84px;border:0;border-radius:18px;background:var(--t100);color:var(--brand-dd);font:800 17px Manrope,system-ui,sans-serif;touch-action:none;-webkit-tap-highlight-color:transparent;box-shadow:0 4px 0 var(--t200);display:flex;align-items:center;justify-content:center}
  .bt-ctl button i{display:block;width:30px;height:30px;border-radius:50%;border:4px solid currentColor;pointer-events:none}
  .bt-ctl button.on{background:var(--brand);color:#fff;transform:translateY(3px);box-shadow:0 1px 0 var(--brand-dd)}
  @media (max-width:600px){.bt-ctl button{min-height:72px}.bt-ctl{gap:7px}.bt-hud b{font-size:16px}.bt-hud div{padding:5px 8px}}
  </style><div class="bt-wrap"><div class="bt-hud"><div><small>Score</small><b id="btS">0</b></div><div><small>Combo</small><b id="btC">0</b></div><div><small>${VS ? 'Relaxtay' : 'Accuracy'}</small><b id="btA">${VS ? aiAcc + '%' : '-'}</b></div></div>
  <div class="bt-box" id="btBox"><canvas class="bt-c" id="btCv" aria-label="Notes fall down the lanes. Tap a lane when its note reaches the line."></canvas><div class="bt-ov" id="btO"></div></div>
  <div class="bt-ctl" id="btK">${Array.from({ length: LN }, (_, i) => `<button data-l="${i}" aria-label="Lane ${i + 1}"><i></i></button>`).join('')}</div></div>`;
  const C = stage.querySelector('#btCv'), X = C.getContext('2d'), OV = stage.querySelector('#btO'), BOX = stage.querySelector('#btBox'), K = stage.querySelector('#btK'), KB = [...K.querySelectorAll('button')];
  const LOGO = new Image(); LOGO.src = '/play-preview/img/logo-white.png';
  const S = { state: 'ready', score: 0, combo: 0, maxCombo: 0, perfect: 0, great: 0, good: 0, miss: 0, judged: 0, flash: [], judge: null, lanes: new Array(LN).fill(0), t: -1 };
  // ---- audio
  let AC = null, master = null, noiseBuf = null, t0 = 0, useAudio = false, perf0 = 0, evI = 0, schedT = 0, outLat = 0;
  function initAudio() {
    try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { AC = null; }
    if (!AC) return false; try { AC.resume(); } catch (e) { }
    if (!master) { master = AC.createGain(); master.gain.value = .55; const comp = AC.createDynamicsCompressor(); master.connect(comp); comp.connect(AC.destination);
      noiseBuf = AC.createBuffer(1, AC.sampleRate * .5, AC.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    outLat = (AC.outputLatency || 0) + (AC.baseLatency || 0); return true; }
  const play = (e, at) => voice(AC, master, noiseBuf, e, at);
  const nowA = () => useAudio ? AC.currentTime : performance.now() / 1000;
  // song time as you HEAR it: audio clock minus the output delay and your sync offset
  const songT = () => nowA() - t0 - (useAudio ? outLat : 0) - offset / 1000;
  function schedule() { if (!useAudio || S.state !== 'run') return; const horizon = AC.currentTime + .25; while (evI < EV.length && t0 + EV[evI].t < horizon) { const e = EV[evI++], at = t0 + e.t; if (at > AC.currentTime - .02) try { play(e, Math.max(at, AC.currentTime)); } catch (er) { } } }
  // ---- judging
  function judge(lane, tt) {
    let best = null, bd = 1;
    for (const n of NOTES) { if (n.hit || n.lane !== lane) continue; const d = tt - n.t; if (d < -WIN.good) break; if (Math.abs(d) <= WIN.good && Math.abs(d) < bd) { bd = Math.abs(d); best = n; } }
    S.lanes[lane] = .18;
    if (!best) return null;
    const j = bd <= WIN.perfect ? 'perfect' : bd <= WIN.great ? 'great' : 'good';
    best.hit = 1; best.j = j; best.d = tt - best.t; S[j]++; S.judged++; S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo);
    S.score += Math.round({ perfect: 300, great: 200, good: 100 }[j] * (1 + Math.min(1, Math.floor(S.combo / 10) * .1)));
    S.judge = { j, t: .5, late: best.d > WIN.perfect ? 'late' : best.d < -WIN.perfect ? 'early' : '' }; S.flash.push({ lane, t: .3, j });
    return j; }
  const acc = () => S.judged ? Math.round((S.perfect + S.great * .7 + S.good * .4) / S.judged * 1000) / 10 : 100;
  const grade = a => a >= 95 ? 'S' : a >= 88 ? 'A' : a >= 78 ? 'B' : a >= 65 ? 'C' : 'D';
  function update() {
    if (S.state !== 'run') return; schedule(); const tt = songT(); S.t = tt;
    for (const n of NOTES) { if (n.hit) continue; if (n.t > tt - WIN.good) break; n.hit = 2; n.j = 'miss'; S.miss++; S.judged++; S.combo = 0; S.judge = { j: 'miss', t: .5 }; }
    if (tt > C0.end) end(); }
  // ---- drawing
  let W = 0, H = 0, dpr = 1, lastF = 0;
  function rr(x, y, w, h, r) { X.beginPath(); X.moveTo(x + r, y); X.arcTo(x + w, y, x + w, y + h, r); X.arcTo(x + w, y + h, x, y + h, r); X.arcTo(x, y + h, x, y, r); X.arcTo(x, y, x + w, y, r); X.closePath(); }
  function draw(dt = 0) {
    if (!W) return; X.setTransform(dpr, 0, 0, dpr, 0, 0);
    const g = X.createLinearGradient(0, 0, 0, H); g.addColorStop(0, pal.top); g.addColorStop(1, pal.bot); X.fillStyle = g; X.fillRect(0, 0, W, H);
    const pad = Math.max(10, W * .03), lw = (W - pad * 2) / LN, hitY = H - Math.max(70, H * .13), tt = S.t, lead = SONG.lead, pps = (hitY + 30) / lead;
    // soft resort skyline at the top
    X.fillStyle = 'rgba(255,255,255,.06)'; X.beginPath(); X.arc(W * .78, H * .1, Math.min(40, W * .06), 0, TAU); X.fill();
    // beat pulse
    const beatPh = tt > 0 ? (tt / C0.spb) % 1 : 1, pulse = Math.max(0, 1 - beatPh * 3);
    for (let l = 0; l < LN; l++) { const x = pad + l * lw; X.fillStyle = pal.lane; rr(x + 4, 8, lw - 8, H - 16, 14); X.fill(); if (S.lanes[l] > 0) { X.fillStyle = `rgba(255,255,255,${S.lanes[l] * 1.1})`; rr(x + 4, hitY - H * .5, lw - 8, H * .5 + 30, 14); X.fill(); S.lanes[l] = Math.max(0, S.lanes[l] - dt); } }
    // hit line + targets
    X.strokeStyle = `rgba(255,255,255,${.55 + pulse * .45})`; X.lineWidth = 3 + pulse * 2; X.beginPath(); X.moveTo(pad, hitY); X.lineTo(W - pad, hitY); X.stroke();
    const nr = Math.min(lw * .34, 42);
    for (let l = 0; l < LN; l++) { const cx = pad + l * lw + lw / 2, nw = Math.min(lw - 22, nr * 2.6) + 10, nh = Math.max(22, nr * .78) + 10; X.strokeStyle = 'rgba(255,255,255,.85)'; X.lineWidth = 3; rr(cx - nw / 2, hitY - nh / 2, nw, nh, nh / 2); X.stroke(); }
    // notes
    for (const n of NOTES) { const y = hitY - (n.t - tt) * pps; if (y < -60) break; if (y > H + 60) continue; if (n.hit === 1) continue;
      const cx = pad + n.lane * lw + lw / 2, miss = n.hit === 2; X.globalAlpha = miss ? .35 : 1;
      const nw = Math.min(lw - 22, nr * 2.6), nh = Math.max(22, nr * .78); X.fillStyle = miss ? '#8d999c' : '#ffffff'; rr(cx - nw / 2, y - nh / 2, nw, nh, nh / 2); X.fill(); X.fillStyle = n.chord ? '#0d1517' : '#017785'; rr(cx - nw / 2 + 6, y - nh / 2 + 6, nw - 12, nh - 12, (nh - 12) / 2); X.fill(); X.globalAlpha = 1; }
    // hit flashes
    for (const f of S.flash) { const cx = pad + f.lane * lw + lw / 2; X.strokeStyle = `rgba(255,255,255,${f.t * 3})`; X.lineWidth = 5; const g2 = 1 + (.3 - f.t) * 1.6, nw = (Math.min(lw - 22, nr * 2.6) + 10) * g2, nh = (Math.max(22, nr * .78) + 10) * g2; rr(cx - nw / 2, hitY - nh / 2, nw, nh, nh / 2); X.stroke(); f.t -= dt; } S.flash = S.flash.filter(f => f.t > 0);
    // judgement + combo
    if (S.judge && S.judge.t > 0) { const J = S.judge; X.textAlign = 'center'; X.fillStyle = J.j === 'miss' ? '#c9d1d2' : '#ffffff'; X.font = `800 ${Math.max(26, Math.min(44, W / 16))}px Manrope,system-ui,sans-serif`; X.globalAlpha = Math.min(1, J.t * 4);
      X.fillText(({ perfect: 'Perfect!', great: 'Great', good: 'Good', miss: 'Miss' })[J.j], W / 2, H * .42); if (J.late) { X.font = `700 15px Manrope,system-ui,sans-serif`; X.fillText(J.late, W / 2, H * .42 + 24); } X.globalAlpha = 1; J.t -= dt; }
    if (S.combo >= 5) { X.textAlign = 'center'; X.fillStyle = 'rgba(255,255,255,.9)'; X.font = `800 ${Math.max(40, Math.min(76, W / 9))}px Manrope,system-ui,sans-serif`; X.fillText(S.combo, W / 2, H * .3); X.font = `800 14px Manrope,system-ui,sans-serif`; X.fillText('COMBO', W / 2, H * .3 + 22); }
    // count-in
    if (S.state === 'run' && tt < C0.intro) { const beatsLeft = Math.ceil((C0.intro - tt) / C0.spb); if (beatsLeft <= 4) { X.textAlign = 'center'; X.fillStyle = '#fff'; X.font = `400 ${Math.max(54, W / 8)}px Gilda,Georgia,serif`; X.fillText(beatsLeft, W / 2, H * .5); X.font = `800 16px Manrope,system-ui,sans-serif`; X.fillText('Get ready', W / 2, H * .5 + 32); } }
    // progress + title + logo
    const pr = clamp(tt / C0.end, 0, 1); X.fillStyle = 'rgba(255,255,255,.2)'; X.fillRect(0, 0, W, 5); X.fillStyle = '#ffffff'; X.fillRect(0, 0, W * pr, 5);
    X.fillStyle = '#ffffff'; X.textAlign = 'left'; X.font = `400 ${Math.max(15, Math.min(21, W / 34))}px Gilda,Georgia,serif`; X.fillText(SONG.name, 14, 30);
    if (LOGO.complete && LOGO.naturalWidth) { const lw2 = Math.min(96, W * .2), lh = lw2 * LOGO.naturalHeight / LOGO.naturalWidth; X.globalAlpha = .9; X.drawImage(LOGO, W - lw2 - 12, 14, lw2, lh); X.globalAlpha = 1; }
  }
  function hud() { stage.querySelector('#btS').textContent = S.score.toLocaleString('en-US'); stage.querySelector('#btC').textContent = S.combo; if (!VS) stage.querySelector('#btA').textContent = S.judged ? acc() + '%' : '-'; }
  function size() { const r = C.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, r.width); H = Math.max(200, r.height); C.width = Math.round(W * dpr); C.height = Math.round(H * dpr); draw(); }
  const RO = window.ResizeObserver ? new ResizeObserver(size) : null; if (RO) RO.observe(C);
  function fitBox(scrollNow) { const top = document.querySelector('.top'), tab = document.querySelector('.tabbar'), topH = top ? top.getBoundingClientRect().height : 0,
      tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, wrap = BOX.parentElement, hudH = wrap.firstElementChild.getBoundingClientRect().height,
      ctlH = wrap.lastElementChild.getBoundingClientRect().height, vh = window.innerHeight, STE = document.getElementById('status'), stOff = STE ? Math.max(0, Math.min(80, wrap.getBoundingClientRect().top - STE.getBoundingClientRect().top)) : 0, fixed = stOff + hudH + ctlH + 20 + 14;
    const avail = vh - topH - tabH - fixed, natural = vh - Math.max(tabH, __rpSafeB()) - (wrap.getBoundingClientRect().top + window.scrollY) - fixed + stOff, cap = Math.min(980, BOX.getBoundingClientRect().width * 1.25);
    const h = Math.max(300, Math.min(cap, natural)); BOX.style.height = Math.round(h) + 'px';
    if (scrollNow) { const wt = wrap.getBoundingClientRect().top; if (wt + fixed + h > vh - tabH + 2 || wt - stOff < topH) window.scrollTo({ top: Math.max(0, window.scrollY + wt - stOff - topH - 6), behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' }); } }
  let raf = 0, done = false, done2 = false, paused = false;
  const fps = { n: 0, t: 0, last: 0, worst: 0, slow: 0 };
  function loop(t) { raf = 0; if (done || paused) return; const dt = lastF ? Math.min(.05, (t - lastF) / 1000) : 0; lastF = t;
    if (fps.last) { const gap = t - fps.last; fps.worst = Math.max(fps.worst, gap); if (gap > 25) fps.slow++; } fps.last = t; fps.n++; fps.t += dt; if (fps.t >= 1) { API.fps = Math.round(fps.n / fps.t); fps.n = 0; fps.t = 0; }
    update(); hud(); draw(dt); if (!done) raf = requestAnimationFrame(loop); }
  // ---- start card with the audio sync controls
  function startCard() { OV.style.display = ''; OV.innerHTML = `<div class="bt-card"><img src="/play-preview/img/logo-white.png" alt="Relaxtay"><h3>${SONG.name}</h3><p>${SONG.bpm} beats a minute · ${LN} lanes · ${NOTES.length} notes.<br>Tap each lane as its note reaches the line. ${VS ? `Beat Relaxtay's ${aiAcc}% accuracy.` : `Finish with ${PASS}% accuracy or better to win.`}</p>
    <div class="bt-sync"><button class="bt-sb" id="btM" aria-label="Notes earlier">−</button><span>Audio sync <b id="btOf">${offset > 0 ? '+' : ''}${offset} ms</b></span><button class="bt-sb" id="btP" aria-label="Notes later">+</button><button class="bt-sb t" id="btTest">Tap test</button></div>
    <button class="bt-go" id="btGo">Play</button></div>`;
    const show = () => { OV.querySelector('#btOf').textContent = (offset > 0 ? '+' : '') + offset + ' ms'; localStorage.setItem(OFFK, offset); };
    OV.querySelector('#btM').addEventListener('click', () => { offset = clamp(offset - 10, -300, 300); show(); });
    OV.querySelector('#btP').addEventListener('click', () => { offset = clamp(offset + 10, -300, 300); show(); });
    OV.querySelector('#btTest').addEventListener('click', calibrate);
    OV.querySelector('#btGo').addEventListener('click', start); }
  // Tap test: 12 clicks at 100 a minute; tap the big button on each click; the median gap becomes your offset.
  let cal = null;
  function calibrate() {
    initAudio(); useAudio = !!AC; const spb = .6, n = 12, base = nowA() + .8; cal = { base, spb, n, taps: [] };
    if (useAudio) for (let i = 0; i < n; i++) play({ k: 'tick', n: i % 4 ? 1320 : 1760 }, base + i * spb);
    OV.innerHTML = `<div class="bt-card"><h3>Tap test</h3><p>Tap the big button each time you hear a click. Tap along to all ${n} clicks.</p><button class="bt-big" id="btTap">Tap on the click</button><p id="btCalM">Listen… then tap</p></div>`;
    const B = OV.querySelector('#btTap'), M = OV.querySelector('#btCalM');
    B.addEventListener('pointerdown', e => { e.preventDefault(); B.classList.add('on'); setTimeout(() => B.classList.remove('on'), 90); if (!cal) return;
      const heard = nowA() - (useAudio ? outLat : 0), k = Math.round((heard - cal.base) / cal.spb); if (k < 0 || k >= cal.n) return; cal.taps.push(heard - (cal.base + k * cal.spb)); M.textContent = `${cal.taps.length} taps`; });
    setTimeout(() => { if (!cal) return; const ts = cal.taps.slice(2).sort((a, b) => a - b); if (ts.length >= 4) { offset = clamp(Math.round(ts[Math.floor(ts.length / 2)] * 100) * 10, -300, 300); localStorage.setItem(OFFK, offset); } cal = null; startCard(); if (ts.length < 4) OV.querySelector('.bt-card p').insertAdjacentHTML('beforeend', '<br><b>Not enough taps, sync not changed.</b>'); }, (n * spb + 1.6) * 1000); }
  function card(title, text) { OV.innerHTML = `<div class="bt-card"><img src="/play-preview/img/logo-white.png" alt="Relaxtay"><h3>${title}</h3><p>${text}</p></div>`; OV.style.display = ''; }
  function end() {
    if (S.state === 'over') return; S.state = 'over'; hud(); draw();
    const a = acc(), gr = grade(a), won = VS ? a > aiAcc : a >= PASS, line = `${a}% accuracy, grade ${gr}. ${S.perfect} perfect, ${S.great} great, ${S.good} good, ${S.miss} missed. Best combo ${S.maxCombo}.`;
    const best = +localStorage.getItem(BESTK) || 0; if (S.score > best) localStorage.setItem(BESTK, S.score);
    if (won) { card(`Grade ${gr}!`, `${VS ? `You beat Relaxtay's ${aiAcc}%!<br>` : ''}${line}`); ctx.status(`Grade ${gr}: ${a}% accuracy.`);
      setTimeout(() => !done2 && ctx.win({ text: `${SONG.name}: ${VS ? `you beat Relaxtay's ${aiAcc}%! ` : ''}${line}`, score: S.score }), 1500); }
    else { card('Almost!', `${line}<br>${VS ? `Relaxtay had ${aiAcc}%.` : `You need ${PASS}% to win.`}`); ctx.status(`${a}% accuracy`);
      setTimeout(() => !done2 && ctx.lose({ title: VS ? 'Relaxtay wins' : 'Not this time', text: `${line} ${VS ? `Relaxtay had ${aiAcc}%.` : `You need ${PASS}%.`} Tap right as each note touches the line. If notes feel early or late, change Audio sync on the start screen.` }), 1500); }
    done = true; if (useAudio) setTimeout(() => { try { master.gain.setTargetAtTime(0, AC.currentTime, .3); } catch (e) { } }, 1200); }
  function start() {
    if (S.state !== 'ready') return; fitBox(true); OV.style.display = 'none'; OV.innerHTML = '';
    initAudio(); useAudio = !!AC && !API.noAudio;
    const go = () => { if (useAudio && AC.state !== 'running') useAudio = false; t0 = nowA() + .35; evI = 0; S.state = 'run'; ctx.status(VS ? `Beat Relaxtay's ${aiAcc}% accuracy.` : `Get ${PASS}% accuracy to win.`); lastF = 0; raf = raf || requestAnimationFrame(loop); };
    if (useAudio && AC.state !== 'running') { let waited = 0; const w = () => { if (AC.state === 'running' || waited > 400) go(); else { waited += 50; setTimeout(w, 50); } }; w(); } else go(); }
  // ---- input: each finger on its own; lane buttons or straight on the lanes
  const held = new Map();
  const hitLane = l => { if (S.state !== 'run') return; const j = judge(l, songT()); KB[l].classList.add('on'); if (j && useAudio) try { play({ k: 'tick', n: 2093 }, AC.currentTime); } catch (e) { } };
  K.addEventListener('pointerdown', e => { const b = e.target.closest('button[data-l]'); if (!b) return; e.preventDefault(); const l = +b.dataset.l; held.set(e.pointerId, l); hitLane(l); });
  const up = e => { const l = held.get(e.pointerId); if (l == null) return; held.delete(e.pointerId); if (![...held.values()].includes(l)) KB[l].classList.remove('on'); };
  K.addEventListener('pointerup', up); K.addEventListener('pointercancel', up); K.addEventListener('contextmenu', e => e.preventDefault());
  BOX.addEventListener('pointerdown', e => { if (e.target.closest('.bt-card')) return; e.preventDefault(); if (S.state !== 'run') return; const r = C.getBoundingClientRect(), pad = Math.max(10, r.width * .03), l = clamp(Math.floor((e.clientX - r.left - pad) / ((r.width - pad * 2) / LN)), 0, LN - 1); held.set(e.pointerId, l); hitLane(l); });
  BOX.addEventListener('pointerup', up); BOX.addEventListener('pointercancel', up);
  BOX.addEventListener('touchmove', e => e.preventDefault(), { passive: false }); K.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
  const KEYS = LN === 3 ? { f: 0, j: 1, k: 2, ArrowLeft: 0, ArrowDown: 1, ArrowRight: 2 } : { d: 0, f: 1, j: 2, k: 3, ArrowLeft: 0, ArrowDown: 1, ArrowUp: 2, ArrowRight: 3 };
  const kd = e => { const l = KEYS[e.key]; if (l == null || e.repeat) return; e.preventDefault(); held.set('k' + e.key, l); hitLane(l); };
  const ku = e => { const l = KEYS[e.key]; if (l == null) return; held.delete('k' + e.key); if (![...held.values()].includes(l)) KB[l].classList.remove('on'); };
  document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
  // leaving the app mid-song ends the song (music can't pause in time with the chart)
  const vis = () => { if (document.hidden && S.state === 'run') { for (const n of NOTES) if (!n.hit) { n.hit = 2; n.j = 'miss'; S.miss++; S.judged++; } end(); } };
  document.addEventListener('visibilitychange', vis);
  ctx.status(`${SONG.name}: ${VS ? `beat Relaxtay's ${aiAcc}%.` : `get ${PASS}% accuracy.`} Tap Play.`);
  const API = { S, NOTES, SONG, C0, WIN, songT, start, hitLane, acc, get state() { return S.state; }, get offset() { return offset; }, get useAudio() { return useAudio; }, noAudio: false, fps: 0, fpsStats: fps };
  stage._beattap = API;
  startCard(); LOGO.onload = () => draw(); fitBox(false); size(); const onRz = () => fitBox(false); window.addEventListener('resize', onRz);
  return { destroy() { done = true; done2 = true; cancelAnimationFrame(raf); if (RO) RO.disconnect(); document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); document.removeEventListener('visibilitychange', vis); window.removeEventListener('resize', onRz); try { if (master) master.gain.value = 0; if (AC && AC.close) AC.close(); } catch (e) { } } };
}

function __rpSafeB() { /* fitscreen-20261108 */ try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }

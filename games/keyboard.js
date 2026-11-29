// keyboard (music2-20261108): part of the Music category. Built from /home/user/tab/work/play-preview/music2/src (engine.js + kit.js + keyboard.js).
// music2-20261108: shared synth engine for the Music category (grown from Music Studio's engine)
const NN = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const mf = m => 440 * 2 ** ((m - 69) / 12);
const nameOf = m => NN[((m % 12) + 12) % 12];
const octOf = m => Math.floor(m / 12) - 1;
const sharp = m => nameOf(m).length > 1;
function pn(s) { const r = /^([A-G])(#|b)?(\d)$/.exec(s); if (!r) return null; let m = NN.indexOf(r[1]) + 12 * (+r[3] + 1); if (r[2] === '#') m++; if (r[2] === 'b') m--; return m; }
const PCOL = ['#e5483d', '#e86a2f', '#f08a24', '#f2a93b', '#efc531', '#7cbf3f', '#3aa66b', '#159a8c', '#1c87b8', '#3a6fd8', '#6a55c9', '#a548b8'];   // pitch-class colours (C red … B violet)
const pcol = m => PCOL[((m % 12) + 12) % 12];
const SOLF = { C: 'C', 'C#': 'C♯', D: 'D', 'D#': 'D♯', E: 'E', F: 'F', 'F#': 'F♯', G: 'G', 'G#': 'G♯', A: 'A', 'A#': 'B♭', B: 'B' };
const lab = m => SOLF[nameOf(m)];

// ---------------- 17 public-domain tunes (traditional melodies or composers who died long ago) ----------------
// Format: NOTE[:beats], R = rest, | is ignored. bpm = beats per minute at Medium (Easy plays at 75%, Hard at 110%).
const SONGS = [
  { id: 'mary', name: 'Mary’s Little Lamb', by: 'Traditional', lvl: 1, bpm: 108, n: 'E4 D4 C4 D4 | E4 E4 E4:2 | D4 D4 D4:2 | E4 G4 G4:2 | E4 D4 C4 D4 | E4 E4 E4 E4 | D4 D4 E4 D4 | C4:4' },
  { id: 'twinkle', name: 'Twinkle Twinkle Little Star', by: 'Traditional', lvl: 1, bpm: 104, n: 'C4 C4 G4 G4 | A4 A4 G4:2 | F4 F4 E4 E4 | D4 D4 C4:2 | G4 G4 F4 F4 | E4 E4 D4:2 | G4 G4 F4 F4 | E4 E4 D4:2 | C4 C4 G4 G4 | A4 A4 G4:2 | F4 F4 E4 E4 | D4 D4 C4:2' },
  { id: 'ode', name: 'Ode to Joy', by: 'Beethoven', lvl: 1, bpm: 112, n: 'E4 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | E4:1.5 D4:.5 D4:2 | E4 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | D4:1.5 C4:.5 C4:2' },
  { id: 'london', name: 'London Bridge', by: 'Traditional', lvl: 1, bpm: 112, n: 'G4:1.5 A4:.5 G4 F4 | E4 F4 G4:2 | D4 E4 F4:2 | E4 F4 G4:2 | G4:1.5 A4:.5 G4 F4 | E4 F4 G4:2 | D4:2 G4:2 | E4 C4:3' },
  { id: 'row', name: 'Row Your Boat', by: 'Traditional', lvl: 2, bpm: 190, n: 'C4:3 C4:3 | C4:2 D4:1 E4:3 | E4:2 D4:1 E4:2 F4:1 | G4:6 | C5 C5 C5 G4 G4 G4 | E4 E4 E4 C4 C4 C4 | G4:2 F4:1 E4:2 D4:1 | C4:6' },
  { id: 'frere', name: 'Frère Jacques', by: 'Traditional French', lvl: 2, bpm: 112, n: 'F4 G4 A4 F4 | F4 G4 A4 F4 | A4 Bb4 C5:2 | A4 Bb4 C5:2 | C5:.5 D5:.5 C5:.5 Bb4:.5 A4 F4 | C5:.5 D5:.5 C5:.5 Bb4:.5 A4 F4 | F4 C4 F4:2 | F4 C4 F4:2' },
  { id: 'jingle', name: 'Jingle Bells', by: 'J. Pierpont', lvl: 2, bpm: 150, n: 'E4 E4 E4:2 | E4 E4 E4:2 | E4 G4 C4:1.5 D4:.5 | E4:4 | F4 F4 F4:1.5 F4:.5 | F4 E4 E4 E4:.5 E4:.5 | E4 D4 D4 E4 | D4:2 G4:2 | E4 E4 E4:2 | E4 E4 E4:2 | E4 G4 C4:1.5 D4:.5 | E4:4 | F4 F4 F4:1.5 F4:.5 | F4 E4 E4 E4:.5 E4:.5 | G4 G4 F4 D4 | C4:4' },
  { id: 'saints', name: 'When the Saints', by: 'Traditional spiritual', lvl: 2, bpm: 160, n: 'C4 E4 F4 | G4:4 R | C4 E4 F4 | G4:4 R | C4 E4 F4 | G4:2 E4:2 | C4:2 E4:2 | D4:4 R:2 | E4 E4 D4 | C4:3 C4 | E4:2 G4:2 | G4 F4:3 | R E4 F4 | G4:2 E4:2 | C4:2 D4:2 | C4:4' },
  { id: 'susanna', name: 'Oh! Susanna', by: 'Stephen Foster', lvl: 2, bpm: 138, n: 'C4:.5 D4:.5 | E4 G4 G4:1.5 A4:.5 | G4 E4 C4:1.5 D4:.5 | E4 E4 D4 C4 | D4:3 C4:.5 D4:.5 | E4 G4 G4:1.5 A4:.5 | G4 E4 C4:1.5 D4:.5 | E4 E4 D4 D4 | C4:3 R | F4:2 F4:2 | A4 A4:2 A4 | G4 G4 E4 C4 | D4:3 C4:.5 D4:.5 | E4 G4 G4:1.5 A4:.5 | G4 E4 C4:1.5 D4:.5 | E4 E4 D4 D4 | C4:4' },
  { id: 'yankee', name: 'Yankee Doodle', by: 'Traditional', lvl: 2, bpm: 150, n: 'G4 G4 A4 B4 | G4 B4 A4 D4 | G4 G4 A4 B4 | G4:2 F#4:2 | G4 G4 A4 B4 | C5 B4 A4 G4 | F#4 D4 E4 F#4 | G4:2 G4:2' },
  { id: 'amazing', name: 'Amazing Grace', by: 'Traditional tune', lvl: 2, bpm: 86, n: 'G4 | C5:2 E5:.5 C5:.5 | E5:2 D5 | C5:2 A4 | G4:2 G4 | C5:2 E5:.5 C5:.5 | E5:2 D5 | G5:3 | R:2 E5 | G5:1.5 E5:.5 G5:.5 E5:.5 | C5:2 G4 | A4:1.5 C5:.5 C5:.5 A4:.5 | G4:2 G4 | C5:2 E5:.5 C5:.5 | E5:2 D5 | C5:3' },
  { id: 'lullaby', name: 'Brahms’ Lullaby', by: 'Brahms', lvl: 2, bpm: 100, n: 'E4:.5 E4:.5 | G4:3 | E4:.5 E4:.5 | G4:3 | E4:.5 G4:.5 | C5:2 B4:1.5 A4:.5 | A4:2 G4 | D4:.5 E4:.5 | F4:2 D4 | D4:.5 E4:.5 | F4:3 | D4:.5 F4:.5 | B4:.5 A4:.5 G4:2 | B4 | C5:3' },
  { id: 'canon', name: 'Canon', by: 'Pachelbel', lvl: 2, bpm: 96, n: 'E5:2 D5:2 C5:2 B4:2 | A4:2 G4:2 A4:2 B4:2 | C5:2 B4:2 A4:2 G4:2 | F4:2 E4:2 F4:2 D4:2 | E5 D5 C5 B4 A4 G4 A4 B4 | C5 B4 A4 G4 F4 E4 F4 D4 | E4:4' },
  { id: 'greensleeves', name: 'Greensleeves', by: 'Traditional English', lvl: 3, bpm: 140, n: 'A4 | C5:2 D5 | E5:1.5 F5:.5 E5 | D5:2 B4 | G4:1.5 A4:.5 B4 | C5:2 A4 | A4:1.5 G#4:.5 A4 | B4:2 G#4 | E4:2 A4 | C5:2 D5 | E5:1.5 F5:.5 E5 | D5:2 B4 | G4:1.5 A4:.5 B4 | C5:1.5 B4:.5 A4 | G#4:1.5 F#4:.5 G#4 | A4:3' },
  { id: 'minuet', name: 'Minuet in G', by: 'Petzold', lvl: 3, bpm: 108, n: 'D5 G4:.5 A4:.5 B4:.5 C5:.5 | D5 G4 G4 | E5 C5:.5 D5:.5 E5:.5 F#5:.5 | G5 G4 G4 | C5 D5:.5 C5:.5 B4:.5 A4:.5 | B4 C5:.5 B4:.5 A4:.5 G4:.5 | F#4 G4:.5 A4:.5 B4:.5 G4:.5 | A4:3' },
  { id: 'furelise', name: 'Für Elise', by: 'Beethoven', lvl: 3, bpm: 170, n: 'E5 D#5 | E5 D#5 E5 B4 D5 C5 | A4:2 R C4 E4 A4 | B4:2 R E4 G#4 B4 | C5:2 R E4 E5 D#5 | E5 D#5 E5 B4 D5 C5 | A4:2 R C4 E4 A4 | B4:2 R E4 C5 B4 | A4:4' },
  { id: 'hava', name: 'Hava Nagila', by: 'Traditional Jewish', lvl: 3, bpm: 120, n: 'E4 E4:1.5 G#4:.5 F4:.5 E4:.5 | G#4 G#4:1.5 B4:.5 A4:.5 G#4:.5 | A4 A4:1.5 C5:.5 B4:.5 A4:.5 | G#4:.75 F4:.25 E4:.5 F4:.5 G#4:2 | E4 E4:1.5 G#4:.5 F4:.5 E4:.5 | G#4 G#4:1.5 B4:.5 A4:.5 G#4:.5 | A4 A4:1.5 C5:.5 B4:.5 A4:.5 | G#4:.75 F4:.25 E4:.5 F4:.5 E4:2' },
];
function parseSong(s) { const out = []; let b = 0; for (const tk of s.n.split(/\s+/)) { if (!tk || tk === '|') continue; const [nm, d] = tk.split(':'); const dur = d ? +d : 1; if (nm !== 'R') out.push({ b, d: dur, m: pn(nm) }); b += dur; } return { notes: out, beats: b }; }

// ---------------- sound: every instrument is synthesized ----------------
function makeAudio() {
  let A = null, out = null, rev = null, muted = localStorage.getItem('rp:music:mute') === '1';
  const ks = new Map();
  function init() {
    if (A) return A;
    try { A = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }); } catch (e) { try { A = new (window.AudioContext || window.webkitAudioContext)(); } catch (e2) { A = null; return null; } }
    const comp = A.createDynamicsCompressor(); comp.threshold.value = -14; comp.knee.value = 10; comp.ratio.value = 4; comp.attack.value = .003; comp.release.value = .2;
    out = A.createGain(); out.gain.value = .9; out.connect(comp); comp.connect(A.destination);
    // a small room reverb from a generated impulse
    const len = Math.floor(A.sampleRate * 1.7), ir = A.createBuffer(2, len, A.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
    const conv = A.createConvolver(); conv.buffer = ir; rev = A.createGain(); rev.gain.value = .32; rev.connect(conv); conv.connect(out);
    return A;
  }
  function unlock() {
    const a = init(); if (!a) return null;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { }
    if (a.state !== 'running') a.resume().catch(() => { });
    if (!unlock.done) { unlock.done = true; try { const b = a.createBuffer(1, 1, 22050), s = a.createBufferSource(); s.buffer = b; s.connect(a.destination); s.start(0); } catch (e) { } }
    return a;
  }
  const now = () => (A ? A.currentTime : 0);
  function bus(v, send = .2) { const g = A.createGain(); g.gain.value = v; g.connect(out); if (send > 0) { const s = A.createGain(); s.gain.value = send; g.connect(s); s.connect(rev); } return g; }
  function osc(type, f, t, dest, det = 0) { const o = A.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); if (det) o.detune.value = det; o.connect(dest); o.start(t); return o; }
  function env(g, t, peak, a, dec, sus = 0) { g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); if (sus > 0) g.gain.exponentialRampToValueAtTime(Math.max(.0001, sus), t + a + dec); else g.gain.exponentialRampToValueAtTime(.0001, t + a + dec); }
  function noiseBuf(d) { const n = Math.ceil(A.sampleRate * d), b = A.createBuffer(1, n, A.sampleRate), c = b.getChannelData(0); for (let i = 0; i < n; i++) c[i] = Math.random() * 2 - 1; return b; }
  let NB = null; const nb = () => NB || (NB = noiseBuf(2));
  function noise(t, d, v, type, f, q, dest, decayPow) {
    const s = A.createBufferSource(); s.buffer = nb(); const fl = A.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q || .7; const g = A.createGain();
    s.connect(fl); fl.connect(g); g.connect(dest); env(g, t, v, .002, d); s.start(t, Math.random() * 1.5); s.stop(t + d + .05); return g;
  }
  function stopAll(nodes, t, rel) { for (const g of nodes) { try { g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(Math.max(.0001, g.gain.value), t); g.gain.exponentialRampToValueAtTime(.0001, t + rel); } catch (e) { } } }
  // plucked strings (guitar, harp): Karplus-Strong buffers, cached per note
  // plucked strings: Karplus-Strong buffers, cached per note and kind (music2: more kinds)
  const KSP = { guitar: [0, .55, 2.6, 0], harp: [.9985, .35, 3.2, .6], nylon: [.9968, .8, 2.4, 0], eg: [.9989, .42, 3.6, 0], harpsi: [.9958, .06, 1.7, 0], celtic: [.9977, .5, 2.3, .3], lyre: [.9972, .28, 2.6, .5], pizz: [.9925, .6, .9, .25], koto: [.9965, .2, 2, .1] };
  function ksBuf(m, kind) {
    const k = kind + m; if (ks.has(k)) return ks.get(k);
    const P = KSP[kind] || KSP.guitar, sr = A.sampleRate, f = mf(m), N = Math.max(2, Math.round(sr / f - .5)), dur = P[2], len = Math.floor(sr * dur), b = A.createBuffer(1, len, sr), y = b.getChannelData(0);
    const damp = P[0] || (m < 52 ? .9975 : .9962), bright = P[1], sn = P[3];
    let last = 0; for (let i = 0; i < N; i++) { const r = Math.random() * 2 - 1; last = last * bright + r * (1 - bright); y[i] = sn ? Math.sin(2 * Math.PI * i / N) * sn + last * (1 - sn * .75) : last; }
    for (let i = N; i < len; i++) y[i] = damp * .5 * (y[i - N] + y[i - N - 1 < 0 ? 0 : i - N - 1]);
    let mx = 0; for (let i = 0; i < len; i++) mx = Math.max(mx, Math.abs(y[i])); if (mx > 0) for (let i = 0; i < len; i++) y[i] /= mx;
    const rate = f / (sr / (N + .5)); const r = { b, rate }; ks.set(k, r); return r;
  }
  let DIST = null; function dist() { if (DIST) return DIST; const n = 1024, c = new Float32Array(n); for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1; c[i] = Math.tanh(x * 6) * .9; } DIST = c; return c; }
  // a held voice: gain nodes + oscillators, released on stop(), with a safety stop
  function held(gains, srcs, t, rel, max) { let done = false; const stop = tt => { if (done) return; done = true; const s = Math.max(tt == null ? now() : tt, t + .04); stopAll(gains, s, rel); srcs.forEach(x => { try { x.stop(s + rel + .1); } catch (e) { } }); }; setTimeout(() => stop(now()), (max || 20) * 1000); return { stop }; }
  function lfoTo(param, rate, depth, t, delay) { const l = A.createOscillator(), d = A.createGain(); l.frequency.value = rate; d.gain.setValueAtTime(0, t); d.gain.linearRampToValueAtTime(depth, t + (delay || .01)); l.connect(d); d.connect(param); l.start(t); return l; }
  const VOICE = {
    piano(m, t, v) {
      const f = mf(m), g = bus(1, .16), lp = A.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = .5; lp.connect(g);
      lp.frequency.setValueAtTime(Math.min(16000, f * 9), t); lp.frequency.exponentialRampToValueAtTime(Math.max(400, f * 2.5), t + 1.2);
      const dec = Math.max(.9, Math.min(4, 3.6 - (m - 48) * .07)), a = A.createGain(); a.connect(lp);
      env(a, t, .34 * v, .004, dec); const o = [osc('triangle', f, t, a, -3), osc('sine', f, t, a, 4)];
      const h = A.createGain(); h.gain.value = .35; h.connect(a); o.push(osc('sine', f * 2, t, h, 2)); const h3 = A.createGain(); h3.gain.value = .12; h3.connect(a); o.push(osc('sine', f * 3, t, h3));
      noise(t, .03, .05 * v, 'bandpass', 2500, 1, g);
      o.forEach(x => x.stop(t + dec + .1)); return { stop(tt) { stopAll([a], Math.max(tt, t + .05), .28); } };
    },
    xylo(m, t, v, o = {}) {
      const sf = o.soft ? .35 : 1, f = mf(m + 12), g = bus(1, .14), a = A.createGain(); a.connect(g); env(a, t, .4 * v, o.soft ? .006 : .002, .55);
      const b = A.createGain(); b.connect(g); env(b, t, .1 * v * sf, .002, .12);
      osc('sine', f, t, a).stop(t + .7); osc('sine', f * 3, t, b).stop(t + .2); osc('sine', f * 4.1, t, b).stop(t + .2);
      noise(t, .02, .1 * v * sf, 'bandpass', 3200, 1.5, g); return { stop() { } };
    },
    steel(m, t, v, o = {}) {
      const f = mf(m), g = bus(1, .22), sf = o.soft ? .4 : 1, p = [[1, .34, 1.5], [2, .2 * (o.soft ? .7 : 1), 1], [3.005, .12 * sf, .6], [4.02, .05 * sf, .35]];
      for (const [r, a_, d] of p) { const a = A.createGain(); a.connect(g); env(a, t, a_ * v, .004, d); const o = osc('sine', f * r * 1.012, t, a); o.frequency.exponentialRampToValueAtTime(f * r, t + .04); o.stop(t + d + .1); }
      noise(t, .02, .05 * v * sf, 'highpass', 3000, .7, g); return { stop() { } };
    },
    pluck(kind) {
      return (m, t, v) => {
        const k = ksBuf(m, kind), s = A.createBufferSource(); s.buffer = k.b; s.playbackRate.value = k.rate;
        const g = bus(1, kind === 'harp' ? .34 : .18), a = A.createGain(); a.gain.value = (kind === 'harp' ? .42 : .5) * v;
        if (kind === 'guitar') { const pk = A.createBiquadFilter(); pk.type = 'peaking'; pk.frequency.value = 220; pk.gain.value = 5; pk.Q.value = 1; s.connect(pk); pk.connect(a); } else s.connect(a);
        a.connect(g); s.start(t); return { stop(tt) { stopAll([a], Math.max(tt, t + .03), .12); } };
      };
    },
    flute(m, t, v, o = {}) {
      const f = mf(m), g = bus(1, .3), a = A.createGain(); a.connect(g); a.gain.setValueAtTime(.0001, t); a.gain.exponentialRampToValueAtTime(.26 * v, t + .07); a.gain.exponentialRampToValueAtTime(.2 * v, t + .3);
      const lfo = A.createOscillator(), ld = A.createGain(); lfo.frequency.value = 5; ld.gain.setValueAtTime(0, t); ld.gain.linearRampToValueAtTime(f * .006 * (o.vib == null ? 1 : o.vib) + .0001, t + .45); lfo.connect(ld); lfo.start(t);
      const o1 = osc('sine', f, t, a); ld.connect(o1.frequency); const h = A.createGain(); h.gain.value = .14; h.connect(a); const o2 = osc('sine', f * 2, t, h); const h3 = A.createGain(); h3.gain.value = .05; h3.connect(a); const o3 = osc('triangle', f * 3, t, h3);
      const br = A.createBufferSource(); br.buffer = nb(); br.loop = true; const bf = A.createBiquadFilter(); bf.type = 'bandpass'; bf.frequency.value = f * 2; bf.Q.value = 3; const bg = A.createGain(); bg.gain.setValueAtTime(.0001, t); bg.gain.exponentialRampToValueAtTime(.05 * v * (o.breath == null ? 1 : o.breath) + .0002, t + .03); bg.gain.exponentialRampToValueAtTime(.012 * v * (o.breath == null ? 1 : o.breath) + .0002, t + .2); br.connect(bf); bf.connect(bg); bg.connect(g); br.start(t);
      const all = [o1, o2, o3, lfo, br]; let done = false;
      const stop = tt => { if (done) return; done = true; const s = Math.max(tt, t + .08); stopAll([a, bg], s, .12); all.forEach(x => { try { x.stop(s + .2); } catch (e) { } }); };
      setTimeout(() => stop(now()), 12000); return { stop, glide(m2, tt) { const s = Math.max(tt || now(), t); o1.frequency.cancelScheduledValues(s); o1.frequency.setTargetAtTime(mf(m2), s, .03); o2.frequency.setTargetAtTime(mf(m2) * 2, s, .03); o3.frequency.setTargetAtTime(mf(m2) * 3, s, .03); } };
    },
    violin(m, t, v, o = {}) {
      const f = mf(m), g = bus(1, .3), body = A.createBiquadFilter(); body.type = 'lowpass'; body.frequency.value = o.body || 3600; body.Q.value = .7;
      const p1 = A.createBiquadFilter(); p1.type = 'peaking'; p1.frequency.value = o.res || 480; p1.gain.value = 6; p1.Q.value = 1.2; const p2 = A.createBiquadFilter(); p2.type = 'peaking'; p2.frequency.value = 2800; p2.gain.value = 5; p2.Q.value = 1;
      const a = A.createGain(); a.connect(body); body.connect(p1); p1.connect(p2); p2.connect(g);
      a.gain.setValueAtTime(.0001, t); a.gain.exponentialRampToValueAtTime(.11 * v, t + .1); a.gain.linearRampToValueAtTime(.09 * v, t + .35);
      const lfo = A.createOscillator(), ld = A.createGain(); lfo.frequency.value = 5.6; ld.gain.setValueAtTime(0, t); ld.gain.linearRampToValueAtTime(f * .008 * (o.vib == null ? 1 : o.vib) + .0001, t + .5); lfo.connect(ld); lfo.start(t);
      const o1 = osc('sawtooth', f, t, a, -4), o2 = osc('sawtooth', f, t, a, 5); ld.connect(o1.frequency); ld.connect(o2.frequency);
      const bw = noise(t, .12, .03 * v, 'bandpass', 1800, 1, g);
      const all = [o1, o2, lfo]; let done = false;
      const stop = tt => { if (done) return; done = true; const s = Math.max(tt, t + .1); stopAll([a], s, .22); all.forEach(x => { try { x.stop(s + .3); } catch (e) { } }); };
      setTimeout(() => stop(now()), 12000); return { stop, glide(m2, tt) { const f2 = mf(m2), s = Math.max(tt || now(), t); [o1, o2].forEach(x => { x.frequency.cancelScheduledValues(s); x.frequency.setTargetAtTime(f2, s, .03); }); } };
    },
  };
  VOICE.guitar = VOICE.pluck('guitar'); VOICE.harp = VOICE.pluck('harp');
  // ---- music2 voices (keyboard sounds + instrument tones), all synthesized ----
  Object.assign(VOICE, {
    grand(m, t, v) { return VOICE.piano(m, t, v); },
    bright(m, t, v) { const h = VOICE.piano(m, t, v * .8); const f = mf(m), g = bus(1, .1), a = A.createGain(); a.connect(g); env(a, t, .06 * v, .003, Math.max(.6, 2.4 - (m - 48) * .04)); osc('sawtooth', f, t, a, 3).stop(t + 2.6); return { stop(tt) { h.stop(tt); stopAll([a], Math.max(tt, t + .05), .25); } }; },
    epiano(m, t, v) {
      const f = mf(m), g = bus(1, .2), a = A.createGain(); a.connect(g); const dec = Math.max(1.2, 4 - (m - 48) * .05); env(a, t, .3 * v, .003, dec);
      const c = osc('sine', f, t, a), md = A.createGain(); md.gain.setValueAtTime(f * 1.6 * v, t); md.gain.exponentialRampToValueAtTime(f * .05, t + .9); const mo = osc('sine', f * 1, t, md); md.connect(c.frequency);
      const b = A.createGain(); b.connect(g); env(b, t, .05 * v, .001, .25); const tine = osc('sine', f * 7.1, t, b);
      const tr = lfoTo(g.gain, 4.6, .18, t, .3); [c, mo, tine, tr].forEach(x => x.stop(t + dec + .2));
      return { stop(tt) { stopAll([a], Math.max(tt, t + .05), .25); } };
    },
    organ(m, t, v) {
      const f = mf(m), g = bus(1, .25), a = A.createGain(); a.connect(g); a.gain.setValueAtTime(.0001, t); a.gain.exponentialRampToValueAtTime(.09 * v, t + .012);
      const srcs = [[.5, .6], [1, 1], [1.5, .5], [2, .7], [3, .35], [4, .3], [6, .12]].map(([r, l]) => { const h = A.createGain(); h.gain.value = l; h.connect(a); return osc('sine', f * r, t, h, r === 1 ? 0 : 2); });
      const ck = A.createGain(); ck.connect(g); env(ck, t, .05 * v, .001, .03); srcs.push(osc('square', f * 4, t, ck)); srcs.push(lfoTo(a.gain, 6.4, .012, t, .2));
      return held([a], srcs, t, .06, 30);
    },
    strings(m, t, v, o = {}) {
      const f = mf(m), g = bus(1, .45), lp = A.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = Math.min(6000, 1400 + f * 2); lp.Q.value = .4; lp.connect(g);
      const a = A.createGain(); a.connect(lp); a.gain.setValueAtTime(.0001, t); a.gain.exponentialRampToValueAtTime(.05 * v, t + (o.att || .35));
      const srcs = [-9, -3, 4, 10].map(d => osc('sawtooth', f, t, a, d)); srcs.push(osc('sawtooth', f / 2, t, a, 1));
      srcs.push(lfoTo(srcs[0].frequency, 5.2, f * .004, t, .6));
      return held([a], srcs, t, o.rel || .5, 30);
    },
    choir(m, t, v) {
      const f = mf(m), g = bus(1, .5), mix = A.createGain(); mix.gain.value = 1; mix.connect(g);
      const a = A.createGain(); a.gain.setValueAtTime(.0001, t); a.gain.exponentialRampToValueAtTime(.12 * v, t + .3);
      [[700, 7, 1], [1150, 9, .5], [2700, 12, .2]].forEach(([fr, q, l]) => { const b = A.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = fr; b.Q.value = q; const gg = A.createGain(); gg.gain.value = l * 2.4; a.connect(b); b.connect(gg); gg.connect(mix); });
      const srcs = [-7, 0, 6].map(d => osc('sawtooth', f, t, a, d)); srcs.push(lfoTo(srcs[1].frequency, 5, f * .005, t, .5));
      return held([a], srcs, t, .5, 30);
    },
    synth(m, t, v) {
      const f = mf(m), g = bus(1, .25), lp = A.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 6; lp.frequency.setValueAtTime(f * 12, t); lp.frequency.exponentialRampToValueAtTime(Math.max(300, f * 3), t + .5); lp.connect(g);
      const a = A.createGain(); a.connect(lp); a.gain.setValueAtTime(.0001, t); a.gain.exponentialRampToValueAtTime(.07 * v, t + .01); a.gain.exponentialRampToValueAtTime(.05 * v, t + .3);
      const srcs = [osc('sawtooth', f, t, a, -8), osc('square', f, t, a, 8)];
      return held([a], srcs, t, .18, 20);
    },
    pad(m, t, v) {
      const f = mf(m), g = bus(1, .6), lp = A.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1800; lp.connect(g);
      const a = A.createGain(); a.connect(lp); a.gain.setValueAtTime(.0001, t); a.gain.exponentialRampToValueAtTime(.06 * v, t + .7);
      const srcs = [osc('triangle', f, t, a, -12), osc('sawtooth', f, t, a, 12), osc('sine', f * 2, t, a, 3)]; srcs.push(lfoTo(lp.frequency, .4, 700, t, 1));
      return held([a], srcs, t, 1.1, 30);
    },
    harpsi(m, t, v) { const k = ksBuf(m, 'harpsi'), s = A.createBufferSource(); s.buffer = k.b; s.playbackRate.value = k.rate; const hp = A.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 180; const g = bus(1, .22), a = A.createGain(); a.gain.value = .42 * v; s.connect(hp); hp.connect(a); a.connect(g); s.start(t);
      const k2 = ksBuf(m + 12, 'harpsi'), s2 = A.createBufferSource(); s2.buffer = k2.b; s2.playbackRate.value = k2.rate; const a2 = A.createGain(); a2.gain.value = .14 * v; s2.connect(a2); a2.connect(g); s2.start(t + .004);
      return { stop(tt) { stopAll([a, a2], Math.max(tt, t + .05), .08); } }; },
    vibes(m, t, v) { const f = mf(m), g = bus(1, .3), a = A.createGain(); a.connect(g); env(a, t, .32 * v, .002, 3); osc('sine', f, t, a).stop(t + 3.2); const b = A.createGain(); b.connect(g); env(b, t, .05 * v, .001, .4); osc('sine', f * 4, t, b).stop(t + .5); const tr = lfoTo(g.gain, 5.5, .35, t, .05); tr.stop(t + 3.3); return { stop(tt) { stopAll([a], Math.max(tt, t + .1), .5); } }; },
    marimba(m, t, v, o = {}) { const f = mf(m), g = bus(1, .16), a = A.createGain(); a.connect(g); env(a, t, .45 * v, o.soft ? .006 : .002, .9 - Math.min(.5, (m - 48) * .012)); osc('sine', f, t, a).stop(t + 1); const b = A.createGain(); b.connect(g); env(b, t, .12 * v * (o.soft ? .3 : 1), .001, .06); osc('sine', f * 4, t, b).stop(t + .1); noise(t, .015, .04 * v, 'lowpass', 1200, .7, g); return { stop() { } }; },
    glock(m, t, v, o = {}) { const f = mf(m + 24), g = bus(1, .3), a = A.createGain(); a.connect(g); env(a, t, .22 * v, .001, 2.2); osc('sine', f, t, a).stop(t + 2.3); const b = A.createGain(); b.connect(g); env(b, t, .06 * v * (o.soft ? .4 : 1), .001, .5); osc('sine', f * 2.76, t, b).stop(t + .6); osc('sine', f * 5.4, t, b).stop(t + .6); return { stop() { } }; },
    musicbox(m, t, v) { return VOICE.glock(m - 12, t, v * .9); },
    bells(m, t, v) { const f = mf(m), g = bus(1, .4); [[1, .2, 3], [2.0, .1, 2], [2.76, .08, 1.4], [5.4, .04, .8]].forEach(([r, l, d]) => { const a = A.createGain(); a.connect(g); env(a, t, l * v, .002, d); osc('sine', f * r, t, a).stop(t + d + .1); }); return { stop() { } }; },
    accordion(m, t, v) { const f = mf(m), g = bus(1, .2), bp = A.createBiquadFilter(); bp.type = 'lowpass'; bp.frequency.value = 2600; bp.connect(g); const a = A.createGain(); a.connect(bp); a.gain.setValueAtTime(.0001, t); a.gain.exponentialRampToValueAtTime(.05 * v, t + .04); const srcs = [osc('sawtooth', f, t, a, -11), osc('square', f, t, a, 12), osc('sawtooth', f * 2, t, a, 0)]; srcs.push(lfoTo(a.gain, 5.8, .006, t, .2)); return held([a], srcs, t, .1, 30); },
    brass(m, t, v) { const f = mf(m), g = bus(1, .25), lp = A.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 1.5; lp.frequency.setValueAtTime(f * 1.2, t); lp.frequency.exponentialRampToValueAtTime(Math.min(8000, f * 7), t + .08); lp.frequency.exponentialRampToValueAtTime(Math.min(5000, f * 4), t + .4); lp.connect(g); const a = A.createGain(); a.connect(lp); a.gain.setValueAtTime(.0001, t); a.gain.exponentialRampToValueAtTime(.09 * v, t + .05); a.gain.exponentialRampToValueAtTime(.07 * v, t + .3); const srcs = [osc('sawtooth', f, t, a, -5), osc('sawtooth', f, t, a, 5)]; srcs.push(lfoTo(srcs[0].frequency, 5.2, f * .004, t, .5)); return held([a], srcs, t, .12, 20); },
    sax(m, t, v) { const f = mf(m), g = bus(1, .25), bp = A.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = Math.min(4000, f * 3); bp.Q.value = .8; bp.connect(g); const a = A.createGain(); a.connect(bp); a.gain.setValueAtTime(.0001, t); a.gain.exponentialRampToValueAtTime(.16 * v, t + .05); a.gain.exponentialRampToValueAtTime(.12 * v, t + .3); const srcs = [osc('square', f, t, a, 0), osc('sawtooth', f, t, a, 6)]; srcs.push(lfoTo(srcs[0].frequency, 5, f * .007, t, .5)); return held([a], srcs, t, .1, 20); },
    bass(m, t, v) { const f = mf(m), g = bus(1, .05), lp = A.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(900, t); lp.frequency.exponentialRampToValueAtTime(260, t + .4); lp.Q.value = 3; lp.connect(g); const a = A.createGain(); a.connect(lp); env(a, t, .5 * v, .005, 1.8); const s = [osc('sawtooth', f, t, a), osc('sine', f, t, a), osc('sine', f / 2, t, a)]; s.forEach(x => x.stop(t + 2)); return { stop(tt) { stopAll([a], Math.max(tt, t + .05), .08); } }; },
    pluckk(kind, gain, fx) {
      return (m, t, v, o = {}) => {
        const k = ksBuf(m, kind), s = A.createBufferSource(); s.buffer = k.b; s.playbackRate.value = k.rate;
        const g = bus(1, kind === 'harp' || kind === 'celtic' || kind === 'lyre' ? .34 : .18), a = A.createGain(); a.gain.value = gain * v * (o.gain || 1);
        let last = s;
        if (fx === 'body') { const pk = A.createBiquadFilter(); pk.type = 'peaking'; pk.frequency.value = 220; pk.gain.value = 5; pk.Q.value = 1; last.connect(pk); last = pk; }
        if (fx === 'clean') { const pk = A.createBiquadFilter(); pk.type = 'peaking'; pk.frequency.value = 1400; pk.gain.value = 4; pk.Q.value = .8; last.connect(pk); last = pk; const c = A.createBiquadFilter(); c.type = 'lowpass'; c.frequency.value = 4200; pk.connect(c); last = c; const ch = lfoTo(c.frequency, .8, 300, t, .1); ch.stop(t + 4); }
        if (fx === 'rock') { const pre = A.createGain(); pre.gain.value = 3; const ws = A.createWaveShaper(); ws.curve = dist(); ws.oversample = '2x'; const lp = A.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3200; last.connect(pre); pre.connect(ws); ws.connect(lp); last = lp; a.gain.value *= .45; }
        if (fx === 'tone') { const lp = A.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = o.bright ? 7000 : 2600; last.connect(lp); last = lp; }
        last.connect(a); a.connect(g); s.start(t); return { stop(tt) { stopAll([a], Math.max(tt, t + .03), fx === 'rock' ? .2 : .12); } };
      };
    },
  });
  VOICE.acoustic = VOICE.pluckk('guitar', .5, 'body'); VOICE.nylon = VOICE.pluckk('nylon', .55, 'body'); VOICE.eclean = VOICE.pluckk('eg', .45, 'clean'); VOICE.erock = VOICE.pluckk('eg', .55, 'rock');
  VOICE.celtic = VOICE.pluckk('celtic', .45, 'tone'); VOICE.lyre = VOICE.pluckk('lyre', .45, 'tone'); VOICE.pizz = VOICE.pluckk('pizz', .55, 'body'); VOICE.koto = VOICE.pluckk('koto', .45, 'tone'); VOICE.harp2 = VOICE.pluckk('harp', .42, 'tone');
  VOICE.panflute = (m, t, v, o = {}) => VOICE.flute(m, t, v, Object.assign({ breath: 2.6, vib: .3 }, o));
  VOICE.recorder = (m, t, v, o = {}) => VOICE.flute(m, t, v * .9, Object.assign({ breath: .5, vib: .15 }, o));
  VOICE.viola = (m, t, v, o = {}) => VOICE.violin(m, t, v * 1.1, Object.assign({ body: 2600, res: 360 }, o));
  VOICE.cello = (m, t, v, o = {}) => VOICE.violin(m, t, v * 1.3, Object.assign({ body: 1700, res: 220 }, o));

  function drum0(name, t, v = 1) {
    const g = bus(1, name === 'kick' ? .05 : .12);
    if (name === 'kick') { const a = A.createGain(); a.connect(g); env(a, t, .95 * v, .002, .42); const o = osc('sine', 150, t, a); o.frequency.exponentialRampToValueAtTime(46, t + .13); o.stop(t + .5); noise(t, .015, .25 * v, 'lowpass', 1800, .7, g); }
    else if (name === 'snare') { noise(t, .22, .55 * v, 'highpass', 1400, .7, g); noise(t, .1, .3 * v, 'bandpass', 3500, 1, g); const a = A.createGain(); a.connect(g); env(a, t, .35 * v, .002, .1); const o = osc('triangle', 200, t, a); o.frequency.exponentialRampToValueAtTime(160, t + .1); o.stop(t + .15); }
    else if (name === 'hat') noise(t, .055, .32 * v, 'highpass', 7500, .7, g);
    else if (name === 'ohat') noise(t, .38, .26 * v, 'highpass', 6800, .7, g);
    else if (name === 'tom1' || name === 'tom2' || name === 'ftom') { const f0 = { tom1: 230, tom2: 170, ftom: 112 }[name], a = A.createGain(); a.connect(g); env(a, t, .7 * v, .002, .45); const o = osc('sine', f0, t, a); o.frequency.exponentialRampToValueAtTime(f0 * .62, t + .4); o.stop(t + .5); noise(t, .05, .12 * v, 'bandpass', f0 * 4, 1, g); }
    else if (name === 'crash') { noise(t, 1.7, .36 * v, 'highpass', 4200, .5, g); noise(t, .9, .2 * v, 'bandpass', 8000, .8, g); }
    else if (name === 'ride') { noise(t, 1.1, .12 * v, 'bandpass', 6000, 2, g); const a = A.createGain(); a.connect(g); env(a, t, .07 * v, .002, .9); osc('sine', 2950, t, a).stop(t + 1); const b = A.createGain(); b.connect(g); env(b, t, .04 * v, .002, .6); osc('square', 4170, t, b).stop(t + .7); }
    else if (name === 'clap') { for (let i = 0; i < 3; i++) noise(t + i * .011, i === 2 ? .2 : .03, .4 * v, 'bandpass', 1300, 1.2, g); }
  }
  // music2: drum kits (acoustic, rock, jazz brushes, electronic, latin) + extra percussion
  function drum(name, t, v = 1, kit = 'acoustic') {
    const g = bus(1, .12), tone = (f0, f1, d, l, type) => { const a = A.createGain(); a.connect(g); env(a, t, l * v, .002, d); const o = osc(type || 'sine', f0, t, a); if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + d * .8); o.stop(t + d + .05); };
    if (name === 'rim') { tone(1700, 0, .04, .3, 'triangle'); noise(t, .02, .25 * v, 'bandpass', 2600, 3, g); return; }
    if (name === 'cowbell') { const bp = A.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 800; bp.Q.value = 2; bp.connect(g); const a = A.createGain(); a.connect(bp); env(a, t, .35 * v, .001, .35); osc('square', 562, t, a).stop(t + .4); osc('square', 845, t, a).stop(t + .4); return; }
    if (name === 'shaker') { const a = noise(t, .09, .18 * v, 'highpass', 6500, .7, g); return; }
    if (name === 'tamb') { noise(t, .22, .2 * v, 'highpass', 8000, .6, g); tone(5200, 0, .1, .04, 'square'); return; }
    if (name === 'clave') { tone(2500, 0, .06, .35); return; }
    if (name === 'block') { tone(1250, 0, .07, .35, 'triangle'); return; }
    if (name === 'snap') { noise(t, .03, .4 * v, 'bandpass', 2400, 2, g); noise(t + .008, .06, .2 * v, 'bandpass', 1800, 2, g); return; }
    if (name === 'triangle') { tone(4100, 0, 1.6, .06); tone(5600, 0, 1.2, .03); return; }
    if (name === 'conga' || name === 'congalo' || name === 'bongo' || name === 'bongolo') { const f0 = { conga: 330, congalo: 220, bongo: 520, bongolo: 400 }[name]; tone(f0 * 1.1, f0, .3, .55); noise(t, .02, .1 * v, 'bandpass', f0 * 5, 2, g); return; }
    if (name === 'timbale') { tone(620, 560, .5, .35, 'triangle'); noise(t, .25, .12 * v, 'bandpass', 3600, 1.5, g); return; }
    if (name === 'guiro') { for (let i = 0; i < 9; i++) noise(t + i * .022, .018, .12 * v, 'bandpass', 3800, 4, g); return; }
    if (name === 'chime') { [0, 1, 2, 3, 4, 5].forEach(i => { const a = A.createGain(); a.connect(g); env(a, t + i * .045, .05 * v, .001, .9); osc('sine', 3200 + i * 330, t + i * .045, a).stop(t + i * .045 + 1); }); return; }
    if (kit === 'elec') {
      if (name === 'kick') { tone(120, 42, .7, 1, 'sine'); tone(900, 0, .01, .2, 'square'); return; }
      if (name === 'snare') { noise(t, .18, .5 * v, 'bandpass', 2400, .8, g); tone(240, 180, .08, .3, 'triangle'); return; }
      if (name === 'clap') { for (let i = 0; i < 4; i++) noise(t + i * .009, i === 3 ? .25 : .02, .45 * v, 'bandpass', 1500, 1.5, g); return; }
      if (name === 'hat' || name === 'ohat') { const d = name === 'hat' ? .05 : .32, bp = A.createBiquadFilter(); bp.type = 'highpass'; bp.frequency.value = 7000; bp.connect(g); const a = A.createGain(); a.connect(bp); env(a, t, .12 * v, .001, d); [205, 304, 369, 522, 540, 800].forEach(f => osc('square', f * 2, t, a).stop(t + d + .05)); return; }
      if (name === 'tom1' || name === 'tom2' || name === 'ftom') { const f0 = { tom1: 200, tom2: 150, ftom: 100 }[name]; tone(f0 * 1.4, f0 * .7, .4, .7); return; }
      if (name === 'crash' || name === 'ride') { noise(t, name === 'crash' ? 1.4 : .7, .25 * v, 'highpass', 6000, .5, g); return; }
    }
    if (kit === 'jazz') {
      if (name === 'snare') { noise(t, .32, .22 * v, 'bandpass', 2600, .5, g); noise(t, .5, .07 * v, 'highpass', 5000, .5, g); return; }
      if (name === 'kick') { tone(110, 60, .3, .55); return; }
      if (name === 'hat') { noise(t, .07, .18 * v, 'highpass', 8000, .7, g); return; }
      if (name === 'tom1' || name === 'tom2' || name === 'ftom') { const f0 = { tom1: 260, tom2: 200, ftom: 130 }[name]; tone(f0, f0 * .8, .5, .45); noise(t, .2, .05 * v, 'bandpass', 2200, .7, g); return; }
    }
    if (kit === 'rock') {
      if (name === 'kick') { tone(170, 50, .5, 1.1); noise(t, .02, .4 * v, 'bandpass', 3000, 1, g); return; }
      if (name === 'snare') { drum0('snare', t, v * 1.15); noise(t, .35, .2 * v, 'bandpass', 1800, .6, g); return; }
      if (name === 'tom1' || name === 'tom2' || name === 'ftom') { const f0 = { tom1: 190, tom2: 140, ftom: 92 }[name]; tone(f0 * 1.1, f0 * .6, .6, .85); noise(t, .06, .16 * v, 'bandpass', f0 * 4, 1, g); return; }
    }
    if (kit === 'latin') {
      const L = { kick: 'congalo', snare: 'timbale', tom1: 'bongo', tom2: 'conga', ftom: 'congalo', hat: 'shaker', ohat: 'tamb', clap: 'clave', crash: 'chime', ride: 'guiro' }[name];
      if (L) return drum(L, t, v);
    }
    drum0(name, t, v);
  }
  function play(inst, m, v = 1, when = 0, o) { if (muted) return { stop() { }, glide() { } }; const a = init(); if (!a) return { stop() { }, glide() { } }; const t = Math.max(a.currentTime, a.currentTime + when); const h = (VOICE[inst] || VOICE.piano)(m, t, v, o || {}) || {}; if (!h.stop) h.stop = () => { }; if (!h.glide) h.glide = () => { }; return h; }
  function hit(name, v = 1, when = 0, kit) { if (muted) return; const a = init(); if (!a) return; drum(name, Math.max(a.currentTime, a.currentTime + when), v, kit); }
  function tick(when, acc) { if (muted) return; const a = init(); if (!a) return; const t = a.currentTime + when, g = bus(1, 0), e = A.createGain(); e.connect(g); env(e, t, acc ? .16 : .09, .001, .05); osc('square', acc ? 1760 : 1320, t, e).stop(t + .08); }
  function bass(m, when, d, v = 1) { if (muted) return; const a = init(); if (!a) return; const t = a.currentTime + when, g = bus(1, .05), lp = A.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 600; lp.connect(g); const e = A.createGain(); e.connect(lp); env(e, t, .45 * v, .01, d); osc('triangle', mf(m), t, e).stop(t + d + .1); osc('sine', mf(m), t, e).stop(t + d + .1); }
  function pad(ms, when, d, v = 1) { if (muted) return; const a = init(); if (!a) return; const t = a.currentTime + when, g = bus(1, .4); for (const m of ms) { const e = A.createGain(); e.connect(g); e.gain.setValueAtTime(.0001, t); e.gain.exponentialRampToValueAtTime(.035 * v, t + .12); e.gain.exponentialRampToValueAtTime(.0001, t + d); osc('triangle', mf(m), t, e, -6).stop(t + d + .1); osc('sine', mf(m), t, e, 6).stop(t + d + .1); } }
  function chime() { [0, 4, 7, 12].forEach((s, i) => play('xylo', 72 + s, .7, i * .08)); }
  function buzz() { if (muted) return; const a = init(); if (!a) return; const t = a.currentTime, g = bus(1, 0), e = A.createGain(); e.connect(g); env(e, t, .08, .005, .25); osc('sawtooth', 110, t, e).stop(t + .3); }
  function setVol(x) { init(); if (out) out.gain.value = .9 * Math.max(0, Math.min(1.3, x)); }
  function setRev(x) { init(); if (rev) rev.gain.value = Math.max(0, Math.min(1, x)); }
  return { init, unlock, now, play, hit, setVol, setRev, voices: () => Object.keys(VOICE), tick, bass, pad, chime, buzz, get ready() { return !!A && A.state === 'running'; }, get muted() { return muted; }, set muted(x) { muted = !!x; localStorage.setItem('rp:music:mute', muted ? '1' : '0'); } };
}

// ================= music2 kit: shell, controls, touch, recorder, rhythm =================
const M2I = {
  on: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18.2 6.5a8 8 0 0 1 0 11"/></svg>',
  off: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2.4"/><circle cx="10" cy="17" r="2.4"/></svg>',
  rec: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="6.5" fill="currentColor"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l10.5-6.5z"/></svg>',
  stop: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6.5" y="6.5" width="11" height="11" rx="2"/></svg>',
  metro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6l4 18H5z"/><path d="M12 15l5-9"/><path d="M7.5 15h9"/></svg>',
};
const M2CSS = `
.m2{position:relative;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;font-family:Manrope,system-ui,sans-serif;color:#eef3f3;background:radial-gradient(ellipse at 50% 0%,#2a3335,#121718 70%);border-radius:20px;overflow:hidden;display:flex;flex-direction:column;-webkit-tap-highlight-color:transparent;border:1px solid #0c1112}
.m2 *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
.m2 button{font-family:inherit;cursor:pointer;touch-action:manipulation}
.m2-top{display:flex;align-items:center;gap:8px;padding:8px 66px 8px 10px;background:linear-gradient(#20292b,#182022);border-bottom:1px solid #0c1112;min-height:62px;flex:none}
.m2-ttl{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.15}
.m2-ttl b{font:400 20px Gilda Display,Georgia,serif;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.m2-ttl span{font-size:12.5px;color:#9fb3b5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.m2-ib{width:48px;height:48px;border-radius:14px;border:1.5px solid #34403f;background:#263032;color:#cfe9ec;display:inline-flex;align-items:center;justify-content:center;padding:0;flex:none;position:relative}
.m2-ib svg{width:24px;height:24px}.m2-ib:active{transform:scale(.94)}
.m2-ib.on{background:#017785;border-color:#2aa3b0;color:#fff}
.m2-ib.rec{color:#ff5a52}.m2-ib.rec.on{background:#b3261e;border-color:#ff6b62;color:#fff;animation:m2blink 1s steps(2) infinite}
@keyframes m2blink{50%{opacity:.6}}
.m2-ib small{position:absolute;bottom:2px;left:0;right:0;font:800 8.5px Manrope,sans-serif;letter-spacing:.06em;text-transform:uppercase;text-align:center;opacity:.8}
.m2-set{flex:none;background:#151c1d;border-bottom:1px solid #0c1112;padding:6px 8px;display:flex;flex-direction:column;gap:6px;max-height:46%;overflow-y:auto;touch-action:pan-y}
.m2-set.hide{display:none}
.m2-row{display:flex;align-items:center;gap:6px;overflow-x:auto;scrollbar-width:none;touch-action:pan-x;min-height:46px;flex:none}
.m2-row::-webkit-scrollbar{display:none}
.m2-lab{flex:none;font:800 11px Manrope,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#7fa9ae;min-width:64px}
.m2-seg{display:flex;gap:5px;flex:none}
.m2-c{flex:none;height:42px;min-width:44px;padding:0 13px;border-radius:12px;border:1.5px solid #34403f;background:#222b2d;font:800 14px Manrope,sans-serif;color:#dbe7e8;white-space:nowrap}
.m2-c.on{background:#017785;color:#fff;border-color:#2aa3b0;box-shadow:0 0 0 2px rgba(42,163,176,.25)}
.m2-c:active{transform:scale(.95)}
.m2-sl{display:flex;align-items:center;gap:8px;flex:none}
.m2-sl input{-webkit-appearance:none;appearance:none;width:170px;height:34px;background:transparent;touch-action:none}
.m2-sl input::-webkit-slider-runnable-track{height:8px;border-radius:4px;background:linear-gradient(90deg,#017785 var(--p,50%),#34403f var(--p,50%))}
.m2-sl input::-webkit-slider-thumb{-webkit-appearance:none;width:30px;height:30px;margin-top:-11px;border-radius:15px;background:#f4f7f7;border:3px solid #017785;box-shadow:0 2px 4px rgba(0,0,0,.4)}
.m2-sl output{font:800 14px Manrope,sans-serif;color:#fff;min-width:44px}
.m2-step{display:flex;align-items:center;gap:4px;flex:none}.m2-step output{min-width:46px;text-align:center;font:800 15px Manrope,sans-serif;color:#fff}
.m2-body{position:relative;flex:1;min-height:0;overflow:hidden;touch-action:none}.m2-top{touch-action:pan-y}
.m2-toast{position:absolute;left:50%;top:12px;transform:translateX(-50%);background:rgba(1,119,133,.95);color:#fff;font:800 15px Manrope,sans-serif;padding:10px 18px;border-radius:14px;z-index:30;pointer-events:none;opacity:0;transition:opacity .2s;white-space:nowrap}
.m2-toast.show{opacity:1}
.m2-lbl{pointer-events:none}
@media (max-width:480px){.m2-top{padding-right:58px}.m2-lab{min-width:52px;font-size:10px}.m2-c{height:40px;padding:0 10px;font-size:13px}.m2-sl input{width:120px}.m2-ib{width:42px;height:44px}.m2-ttl b{font-size:16px}.m2-top{gap:5px;padding-left:8px}}
`;
const NOTE_LABELS = { letters: 'Letters', solfa: 'Do Re Mi', off: 'Off' };
const SOLFA = { C: 'Do', 'C#': 'Do♯', D: 'Re', 'D#': 'Re♯', E: 'Mi', F: 'Fa', 'F#': 'Fa♯', G: 'Sol', 'G#': 'Sol♯', A: 'La', 'A#': 'Si♭', B: 'Si' };
const labOf = (m, mode) => mode === 'off' ? '' : mode === 'solfa' ? SOLFA[nameOf(m)] : lab(m);
const KEYS12 = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
const SCALES = { major: { n: 'Major', s: [0, 2, 4, 5, 7, 9, 11] }, minor: { n: 'Minor', s: [0, 2, 3, 5, 7, 8, 10] }, penta: { n: 'Pentatonic', s: [0, 2, 4, 7, 9] }, blues: { n: 'Blues', s: [0, 3, 5, 6, 7, 10] }, harm: { n: 'Harmonic minor', s: [0, 2, 3, 5, 7, 8, 11] }, chrom: { n: 'All notes', s: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] } };
const scaleNotes = (root, sc, from, count) => { const s = SCALES[sc] ? SCALES[sc].s : SCALES.major.s, r = []; for (let m = from; r.length < count && m < 128; m++) if (s.includes(((m - root) % 12 + 12) % 12)) r.push(m); return r; };

function m2shell(stage, ctx, o) {
  const id = o.id, AU = makeAudio(); let alive = true;
  const timers = new Set(); const T = (f, ms) => { const t = setTimeout(() => { timers.delete(t); if (alive) f(); }, ms); timers.add(t); return t; };
  const offs = []; const on = (el, ev, f, op) => { el.addEventListener(ev, f, op); offs.push(() => el.removeEventListener(ev, f, op)); };
  let P = {}; try { P = Object.assign({}, o.defaults || {}, JSON.parse(localStorage.getItem('rp:m2:' + id) || '{}') || {}); } catch (e) { P = Object.assign({}, o.defaults || {}); }
  const save = () => { try { localStorage.setItem('rp:m2:' + id, JSON.stringify(P)); } catch (e) { } };
  stage.innerHTML = `<style>${M2CSS}${o.css || ''}</style><div class="m2 m2-${id}"><div class="m2-top"><div class="m2-ttl"><b>${o.title}</b><span class="m2-sub">${o.sub || ''}</span></div><div class="m2-tb" style="display:flex;gap:6px;align-items:center"></div><button class="m2-ib" data-b="set" aria-label="Settings">${M2I.gear}</button><button class="m2-ib" data-b="mute" aria-label="Sound on or off">${AU.muted ? M2I.off : M2I.on}</button></div><div class="m2-set${o.setOpen === false ? ' hide' : ''}"></div><div class="m2-body"></div><div class="m2-toast"></div></div>`;
  const root = stage.querySelector('.m2'), body = root.querySelector('.m2-body'), set = root.querySelector('.m2-set'), tbar = root.querySelector('.m2-tb'), toastEl = root.querySelector('.m2-toast'), subEl = root.querySelector('.m2-sub');
  stage.style.touchAction = 'pan-y';
  const scrollIn = () => { const r = root.getBoundingClientRect(), tb = tabH(), hd = hdH(); if (r.top < hd - 2 || r.bottom > window.innerHeight - tb + 4) { const y = r.top + window.scrollY - hd - 4; window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); } };
  on(root, 'pointerdown', () => { AU.unlock(); scrollIn(); }, true); on(root, 'touchend', () => AU.unlock(), true);
  on(root, 'touchmove', e => { if (!e.target.closest('.m2-row,.m2-set,.m2-scroll,.m2-top')) e.preventDefault(); }, { passive: false });
  on(root, 'gesturestart', e => e.preventDefault());
  const mb = root.querySelector('[data-b=mute]'); mb.onclick = () => { AU.muted = !AU.muted; mb.innerHTML = AU.muted ? M2I.off : M2I.on; };
  const sb = root.querySelector('[data-b=set]'); if (o.noSet) { sb.style.display = 'none'; set.classList.add('hide'); } const setShown = () => { sb.classList.toggle('on', !set.classList.contains('hide')); };
  sb.onclick = () => { set.classList.toggle('hide'); P._set = set.classList.contains('hide') ? 0 : 1; save(); setShown(); T(() => { fit(); S.relayout && S.relayout(); }, 30); };
  if (!o.noSet) { if (P._set === 0 || (P._set == null && (stage.clientWidth || 999) < 520)) set.classList.add('hide'); if (P._set === 1) set.classList.remove('hide'); } setShown();
  if (set.classList.contains('hide') && !o.noSet) { sb.animate && sb.animate([{ boxShadow: '0 0 0 0 rgba(47,211,227,.8)' }, { boxShadow: '0 0 0 10px rgba(47,211,227,0)' }], { duration: 900, iterations: 3 }); }
  let tt = 0; const toast = (txt, ms = 1300) => { toastEl.textContent = txt; toastEl.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('show'), ms); };
  AU.setVol(P.vol == null ? 1 : P.vol); AU.setRev(P.rev == null ? .32 : P.rev);
  // fill the screen below the app header, above the phone tab bar
  const tabH = () => { const t = document.querySelector('.tabbar'); if (!t) return 0; const r = t.getBoundingClientRect(); return r.height && getComputedStyle(t).display !== 'none' && r.top < window.innerHeight ? window.innerHeight - r.top : 0; };
  const hdH = () => { const t = document.querySelector('header.top'); if (!t) return 0; const cs = getComputedStyle(t); return cs.position === 'sticky' || cs.position === 'fixed' ? t.getBoundingClientRect().height : 0; };
  let lastH = 0;
  function fit() {
    const vh = window.innerHeight, top = root.getBoundingClientRect().top + (window.scrollY || 0), tb = tabH();
    let h = __f1Lim() - top - 2; if (h < 340) h = vh - Math.max(tb, __f1SafeB()) - hdH() - 8;  /* fit1-20261108: the instrument fills the screen at the page top, no scrolling (scroll mode only on a very short screen) */
    h = Math.max(340, Math.min(1100, h)); root.classList.toggle('f1s', h < 760); root.classList.toggle('f1xs', h < 600); if (Math.abs(h - lastH) > 2) { lastH = h; root.style.height = h + 'px'; return true; } return false;
  }
  let rt = 0; on(window, 'resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (!alive) return; fit(); S.relayout && S.relayout(); }, 90); });
  fit(); __f1Later(() => { if (fit()) S.relayout && S.relayout(); }, () => alive);
  // ---- controls ----
  function row(label) { const r = document.createElement('div'); r.className = 'm2-row'; if (label) r.innerHTML = `<span class="m2-lab">${label}</span>`; set.appendChild(r); return r; }
  function seg(r, key, opts, onChange, cls) {   // opts: [[value, label], ...]
    const s = document.createElement('div'); s.className = 'm2-seg'; s.dataset.key = key;
    s.innerHTML = opts.map(([v, l]) => `<button class="m2-c${cls ? ' ' + cls : ''}${String(P[key]) === String(v) ? ' on' : ''}" data-v="${v}">${l}</button>`).join('');
    s.querySelectorAll('button').forEach(b => b.onclick = () => { AU.unlock(); const v0 = b.dataset.v, v = typeof P[key] === 'number' ? +v0 : v0; P[key] = v; save(); s.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); onChange && onChange(v); });
    r.appendChild(s); return { el: s, set(v) { P[key] = v; save(); s.querySelectorAll('button').forEach(x => x.classList.toggle('on', x.dataset.v === String(v))); } };
  }
  function toggle(r, key, label, onChange) { const b = document.createElement('button'); b.className = 'm2-c' + (P[key] ? ' on' : ''); b.dataset.key = key; b.textContent = label; b.onclick = () => { AU.unlock(); P[key] = P[key] ? 0 : 1; save(); b.classList.toggle('on', !!P[key]); onChange && onChange(P[key]); }; r.appendChild(b); return b; }
  function slider(r, key, min, max, step, fmt, onChange) {
    const w = document.createElement('label'); w.className = 'm2-sl'; w.innerHTML = `<input type="range" min="${min}" max="${max}" step="${step}" value="${P[key]}" data-key="${key}"><output></output>`;
    const inp = w.querySelector('input'), out = w.querySelector('output'); const paint = () => { const v = +inp.value; out.textContent = fmt ? fmt(v) : v; inp.style.setProperty('--p', ((v - min) / (max - min) * 100) + '%'); };
    inp.oninput = () => { P[key] = +inp.value; save(); paint(); onChange && onChange(P[key]); }; paint(); r.appendChild(w);
    return { el: inp, set(v) { inp.value = v; P[key] = +v; save(); paint(); } };
  }
  function stepper(r, key, min, max, fmt, onChange) {
    const w = document.createElement('div'); w.className = 'm2-step'; w.dataset.key = key; w.innerHTML = `<button class="m2-c" data-d="-1">−</button><output></output><button class="m2-c" data-d="1">+</button>`;
    const out = w.querySelector('output'); const paint = () => { out.textContent = fmt ? fmt(P[key]) : P[key]; };
    w.querySelectorAll('button').forEach(b => b.onclick = () => { AU.unlock(); P[key] = Math.max(min, Math.min(max, (+P[key] || 0) + +b.dataset.d)); save(); paint(); onChange && onChange(P[key]); });
    paint(); r.appendChild(w); return { paint, set(v) { P[key] = v; save(); paint(); } };
  }
  function keyRow(key, onChange) { const r = row('Key'); seg(r, key, KEYS12.map((k, i) => [i, k.replace('b', '♭').replace('#', '♯')]), onChange); return r; }
  function scaleRow(key, list, onChange) { const r = row('Scale'); seg(r, key, list.map(s => [s, SCALES[s].n]), onChange); return r; }
  function namesRow(key, onChange) { const r = row('Names'); seg(r, key, [['letters', 'C D E'], ['solfa', 'Do Re Mi'], ['off', 'Off']], onChange); return r; }
  function tbtn(svg, label, cls, f) { const b = document.createElement('button'); b.className = 'm2-ib ' + (cls || ''); b.setAttribute('aria-label', label); b.innerHTML = svg + `<small>${label}</small>`; b.onclick = () => { AU.unlock(); f(b); }; tbar.appendChild(b); return b; }
  // ---- multi-touch surface: press, slide across keys/strings, release ----
  function bindTouch(el, h) {
    const act = new Map();
    const pick = e => { const t = document.elementFromPoint(e.clientX, e.clientY); if (!t || !el.contains(t)) return null; const k = t.closest('[data-k]'); return k && el.contains(k) ? k : null; };
    const dn = (k, e, sl) => { k.classList.add('dn'); return h.down(k.dataset.k, k, e, sl); };
    const upk = a => { if (!a.k) return; const k = a.k; if (h.hold) k.classList.remove('dn'); else setTimeout(() => k.classList.remove('dn'), 120); if (h.up) h.up(k.dataset.k, a.h, k); };
    on(el, 'pointerdown', e => { e.preventDefault(); AU.unlock(); try { e.target.releasePointerCapture && e.target.releasePointerCapture(e.pointerId); } catch (x) { } const k = pick(e); const a = { k, h: null }; act.set(e.pointerId, a); if (k) a.h = dn(k, e, false); });
    on(el, 'pointermove', e => { const a = act.get(e.pointerId); if (!a) return; if (h.move) h.move(e, a); if (h.slide === false) return; const k = pick(e); if (k === a.k) return; if (h.legato && a.k && k && a.h) { a.k.classList.remove('dn'); k.classList.add('dn'); a.h = h.legato(k.dataset.k, a.h, k, e) || a.h; a.k = k; return; } upk(a); a.k = k; a.h = k ? dn(k, e, true) : null; });
    const end = e => { const a = act.get(e.pointerId); if (!a) return; act.delete(e.pointerId); upk(a); };
    on(el, 'pointerup', end); on(el, 'pointercancel', end); on(el, 'pointerleave', e => { if (e.pointerType === 'mouse') end(e); });
    return { release() { for (const [pid, a] of act) upk(a); act.clear(); } };
  }
  // ---- recorder: every sound goes through S.ev(kind, ...args) so it can be recorded and played back ----
  const REC = { on: false, t0: 0, evs: [], playing: false, pt: [] };
  try { REC.evs = JSON.parse(localStorage.getItem('rp:m2:rec:' + id) || '[]') || []; } catch (e) { REC.evs = []; }
  const nowMs = () => performance.now();
  function ev(kind, ...a) { if (REC.on && !REC.playing) { if (!REC.evs.length) REC.t0 = nowMs(); REC.evs.push([Math.round(nowMs() - REC.t0), kind, ...a]); if (REC.evs.length > 4000) REC.evs.length = 4000; } }
  let recB = null, playB = null;
  function recToggle() {
    if (REC.playing) stopPlay();
    REC.on = !REC.on; recB && recB.classList.toggle('on', REC.on);
    if (REC.on) { REC.evs = []; REC.t0 = nowMs(); toast('Recording… play now'); S.onRec && S.onRec(true); }
    else { if (REC.evs.length) { try { localStorage.setItem('rp:m2:rec:' + id, JSON.stringify(REC.evs)); } catch (e) { } toast('Saved. Tap Play to hear it'); } else toast('Nothing recorded'); S.onRec && S.onRec(false); }
    playB && playB.classList.toggle('dim', !REC.evs.length);
  }
  function stopPlay() { REC.pt.forEach(clearTimeout); REC.pt = []; REC.playing = false; playB && (playB.classList.remove('on'), playB.innerHTML = M2I.play + '<small>Play</small>'); S.onPlayStop && S.onPlayStop(); }
  function playRec() {
    if (REC.playing) { stopPlay(); return; } if (REC.on) recToggle(); if (!REC.evs.length) { toast('Tap Rec first, then play something'); return; }
    REC.playing = true; playB && (playB.classList.add('on'), playB.innerHTML = M2I.stop + '<small>Stop</small>');
    const last = REC.evs[REC.evs.length - 1][0];
    for (const e of REC.evs) REC.pt.push(setTimeout(() => { if (alive && REC.playing && S.replay) S.replay(e[1], e.slice(2)); }, e[0] + 60));
    REC.pt.push(setTimeout(() => { if (alive) stopPlay(); }, last + 1600));
  }
  function addRec() { recB = tbtn(M2I.rec, 'Rec', 'rec', recToggle); playB = tbtn(M2I.play, 'Play', '', playRec); }
  // ---- rhythm machine (styles + metronome) ----
  const S = { id, AU, P, save, T, on, root, body, set, row, seg, keyRow, scaleRow, namesRow, toggle, slider, stepper, tbtn, bindTouch, toast, fit, ev, REC, recToggle, playRec, stopPlay, addRec, alive: () => alive, sub: t => { subEl.textContent = t; }, offs, relayout: null, replay: null, onRec: null, onPlayStop: null,
    destroy() { alive = false; stopPlay(); timers.forEach(clearTimeout); timers.clear(); offs.forEach(f => f()); if (S.cleanup) S.cleanup(); } };
  return S;
}

// Rhythm styles. Steps per bar (16 = sixteenths in 4/4, 12 = 3/4 or shuffle). Lanes: k kick, s snare, h hat, o open hat, c clap, r ride, x rim, t tom, b cowbell, z shaker, g conga, q congalo.
// x = loud, o = soft. bass: [step, semitone from root, length in steps], chord: steps where the chord stabs.
const STYLES = {
  pop: { n: 'Pop', bpm: 108, st: 16, L: { k: 'x.....x.x.......', s: '....x.......x...', h: 'x.o.x.o.x.o.x.o.' }, bass: [[0, 0, 3], [6, 0, 2], [8, 0, 3], [12, 7, 2], [14, 5, 2]], ch: [0, 8], chd: 7 },
  rock: { n: 'Rock', bpm: 120, st: 16, L: { k: 'x.......x.x.....', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' }, bass: [[0, 0, 2], [2, 0, 2], [4, 0, 2], [6, 0, 2], [8, 0, 2], [10, 0, 2], [12, 7, 2], [14, 7, 2]], ch: [0, 4, 8, 12], chd: 3 },
  ballad: { n: 'Ballad', bpm: 72, st: 16, L: { k: 'x.......x.....o.', s: '....x.......x...', h: 'o.o.o.o.o.o.o.o.' }, bass: [[0, 0, 8], [8, 7, 6], [14, 5, 2]], ch: [0, 8], chd: 8, pad: 1 },
  disco: { n: 'Disco', bpm: 120, st: 16, L: { k: 'x...x...x...x...', s: '....x.......x...', h: '..x...x...x...x.', o: '..x...x...x...x.' }, bass: [[0, 0, 2], [2, 12, 2], [4, 0, 2], [6, 12, 2], [8, 0, 2], [10, 12, 2], [12, 0, 2], [14, 12, 2]], ch: [2, 6, 10, 14], chd: 2 },
  funk: { n: 'Funk', bpm: 100, st: 16, L: { k: 'x..x..x...x..x..', s: '....x..o.o..x..o', h: 'xxxxxxxxxxxxxxxx' }, bass: [[0, 0, 2], [3, 12, 1], [6, 7, 2], [10, 10, 1], [13, 12, 2]], ch: [2, 7, 10, 15], chd: 1 },
  hiphop: { n: 'Hip-hop', bpm: 90, st: 16, L: { k: 'x......x..x.....', c: '....x.......x...', h: 'x.x.x.x.x.x.x.xx' }, bass: [[0, 0, 6], [7, 0, 2], [10, 3, 4]], ch: [0], chd: 10, pad: 1 },
  reggae: { n: 'Reggae', bpm: 76, st: 16, L: { k: '........x.......', x: '........x.......', h: '..x...x...x...x.' }, bass: [[0, 0, 3], [4, 7, 2], [8, 0, 2], [11, 3, 2], [14, 5, 2]], ch: [4, 12], chd: 2 },
  bossa: { n: 'Bossa nova', bpm: 128, st: 16, L: { k: 'x..x x..xx..x..x'.replace(/ /g, '.'), x: 'x..x..x...x..x..', h: 'oooooooooooooooo' }, bass: [[0, 0, 3], [3, 7, 1], [4, 7, 3], [8, 0, 3], [11, 7, 1], [12, 7, 4]], ch: [0, 3, 6, 10, 13], chd: 2 },
  samba: { n: 'Samba', bpm: 100, st: 16, L: { k: 'x..xx..xx..xx..x', z: 'xoxoxoxoxoxoxoxo', x: 'x.x..x.x..x.x..x', b: '..x...x...x.x...' }, bass: [[0, 0, 3], [3, 7, 1], [4, 7, 4], [8, 0, 3], [11, 7, 1], [12, 7, 4]], ch: [2, 6, 10, 14], chd: 1 },
  latin: { n: 'Cha-cha', bpm: 116, st: 16, L: { k: 'x.......x.......', b: 'x...x...x...x...', g: '......x.x.....x.', q: '..........x.....', z: 'x.x.x.x.x.x.x.x.' }, bass: [[0, 0, 4], [6, 7, 2], [8, 7, 4], [14, 7, 2]], ch: [0, 6, 8], chd: 2 },
  waltz: { n: 'Waltz', bpm: 132, st: 12, L: { k: 'x...........', s: '....o...o...', h: '....x...x...' }, bass: [[0, 0, 4]], ch: [4, 8], chd: 3, bar: 3 },
  march: { n: 'March', bpm: 112, st: 16, L: { k: 'x.......x.......', s: '....x.o.....x.oo', h: 'x...x...x...x...' }, bass: [[0, 0, 4], [4, 7, 4], [8, 0, 4], [12, 7, 4]], ch: [4, 12], chd: 2 },
  swing: { n: 'Swing', bpm: 132, st: 12, L: { k: 'o.....o.....', r: 'x..x.xx..x.x', h: '...x.....x..' }, bass: [[0, 0, 3], [3, 4, 3], [6, 7, 3], [9, 9, 3]], ch: [3, 9], chd: 2, bar: 4, swing: 1 },
  country: { n: 'Country', bpm: 112, st: 16, L: { k: 'x.......x.......', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' }, bass: [[0, 0, 4], [4, 7, 4], [8, -5, 4], [12, 7, 4]], ch: [4, 6, 12, 14], chd: 2 },
  dance: { n: 'Dance', bpm: 126, st: 16, L: { k: 'x...x...x...x...', c: '....x.......x...', o: '..x...x...x...x.', h: 'x.xxx.xxx.xxx.xx' }, bass: [[2, 0, 2], [6, 0, 2], [10, 0, 2], [14, 0, 2]], ch: [0, 3, 6, 10], chd: 2, pad: 1 },
};
const LANE = { k: 'kick', s: 'snare', h: 'hat', o: 'ohat', c: 'clap', r: 'ride', x: 'rim', t: 'tom2', b: 'cowbell', z: 'shaker', g: 'conga', q: 'congalo' };
function m2rhythm(AU, opt) {
  // opt: { style(), bpm(), kit(), vol(), metro(), acc(): {root, minor} or null, accVoice(), onStep(step, steps, bar) }
  let on = false, step = 0, bar = 0, next = 0, timer = 0, fill = 0, fillReq = false, cnt = 0;
  const FILLS = { 16: { t: '........x.x.xxxx', s: 'x...x...x.x.....', k: 'x.......x.......' }, 12: { t: '......x.x.xx', s: 'x...x.......', k: 'x...........' } };
  function sched() {
    const A = AU.init(); if (!A || !on) return;
    while (next < A.currentTime + .12) {
      const sty = STYLES[opt.style()] || STYLES.pop, st = sty.st, bpm = opt.bpm(), beatsPerBar = sty.bar || 4, stepDur = 60 / bpm * beatsPerBar / st;
      if (step >= st) { step = 0; bar++; if (fillReq) { fill = 1; fillReq = false; } else fill = 0; }
      const when = Math.max(0, next - A.currentTime), v = opt.vol(), kit = opt.kit ? opt.kit() : 'acoustic';
      const lanes = fill && FILLS[st] ? Object.assign({}, sty.L, FILLS[st]) : sty.L;
      for (const ln in lanes) { const c = lanes[ln][step]; if (c === 'x' || c === 'o') { const nm = ln === 't' ? (step % 4 < 2 ? 'tom1' : step % 4 < 3 ? 'tom2' : 'ftom') : LANE[ln]; AU.hit(nm, (c === 'x' ? .9 : .45) * v, when, kit); } }
      if (step === 0 && bar > 0 && fill === 0 && opt.crashNext) { AU.hit('crash', .7 * v, when, kit); opt.crashNext = false; }
      const beatSteps = st / beatsPerBar;
      if (opt.metro && opt.metro() && step % beatSteps === 0) AU.tick(when, step === 0);
      const acc = opt.acc && opt.acc();
      if (acc) {
        const r = acc.root; for (const [s, iv, len] of sty.bass) if (s === step) { let x = iv; if (acc.minor && (x === 4 || x === 16)) x--; if (acc.minor && (x === 9)) x = 8; AU.bass(36 + ((r % 12) + 12) % 12 + x - (x > 9 ? 12 : 0), when, len * stepDur * 1.05, .9 * opt.vol()); }
        if (sty.ch.includes(step)) { const third = acc.minor ? 3 : 4, n = [0, third, 7].map(i => 60 + (((r % 12) + 12) % 12) + i - (r % 12 > 6 ? 12 : 0)); const d = sty.pad ? stepDur * 15 : stepDur * sty.chd; const voice = opt.accVoice ? opt.accVoice() : 'epiano'; if (sty.pad) AU.pad(n, when, d, 1.4 * opt.vol()); else n.forEach(m => { const h = AU.play(voice, m, .45 * opt.vol(), when); setTimeout(() => h.stop(AU.now()), (when + d) * 1000); }); }
      }
      if (opt.onStep) { const s0 = step, b0 = bar, f0 = fill; setTimeout(() => on && opt.onStep(s0, st, b0, f0, beatSteps), when * 1000); }
      let d = stepDur; if (sty.swing && st === 12) d = stepDur; next += d; step++;
    }
  }
  return {
    get on() { return on; }, get bar() { return bar; },
    start() { const A = AU.unlock() || AU.init(); if (!A) return; on = true; step = 0; bar = 0; fill = 0; next = A.currentTime + .06; clearInterval(timer); timer = setInterval(sched, 25); sched(); },
    stop() { on = false; clearInterval(timer); },
    fill() { if (on) fillReq = true; },
    toggle() { on ? this.stop() : this.start(); return on; },
  };
}

function m2shade(hex, f) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = n >> 8 & 255, b = n & 255; if (f < 0) { r *= 1 + f; g *= 1 + f; b *= 1 + f; } else { r += (255 - r) * f; g += (255 - g) * f; b += (255 - b) * f; } return '#' + [r, g, b].map(x => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, '0')).join(''); }

// ================= Keyboard (id keyboard, music2-20261108): a home arranger keyboard =================
const KB_VOICES = [['grand', 'Grand Piano'], ['bright', 'Bright Piano'], ['epiano', 'E-Piano'], ['organ', 'Organ'], ['strings', 'Strings'], ['choir', 'Choir'], ['synth', 'Synth Lead'], ['pad', 'Warm Pad'],
  ['harpsi', 'Harpsichord'], ['vibes', 'Vibes'], ['marimba', 'Marimba'], ['musicbox', 'Music Box'], ['accordion', 'Accordion'], ['brass', 'Brass'], ['sax', 'Sax'], ['acoustic', 'Guitar'],
  ['nylon', 'Nylon Guitar'], ['harp2', 'Harp'], ['flute', 'Flute'], ['violin', 'Violin'], ['bass', 'Bass'], ['bells', 'Bells']];
const KB_HELD = { organ: 1, strings: 1, choir: 1, synth: 1, pad: 1, accordion: 1, brass: 1, sax: 1, flute: 1, violin: 1 };
const KB_PADS = [['kick', 'Kick', '#e5483d'], ['snare', 'Snare', '#f08a24'], ['clap', 'Clap', '#efc531'], ['hat', 'Hi-hat', '#7cbf3f'], ['ohat', 'Open hat', '#3aa66b'], ['tom1', 'Tom hi', '#159a8c'], ['tom2', 'Tom lo', '#1c87b8'], ['crash', 'Crash', '#3a6fd8'], ['cowbell', 'Cowbell', '#6a55c9'], ['shaker', 'Shaker', '#a548b8']];
const KB_DEMOS = [['ode', 'pop'], ['furelise', 'ballad'], ['greensleeves', 'waltz'], ['saints', 'swing'], ['jingle', 'country'], ['canon', 'ballad'], ['hava', 'disco'], ['yankee', 'march']];
const KB_CSS = `
.kb-wrap{position:absolute;inset:0;padding:8px;display:flex}
.kb{position:relative;flex:1;min-width:0;display:flex;flex-direction:column;gap:7px;padding:10px 10px 8px;border-radius:18px;background:linear-gradient(#2a2f31,#121516 18%,#0b0d0e);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 8px 18px rgba(0,0,0,.5);min-height:0}
.kb-brand{position:absolute;left:16px;top:6px;font:400 13px Gilda Display,Georgia,serif;letter-spacing:.2em;color:#9fb3b5}.kb-brand i{font:800 9px Manrope,sans-serif;letter-spacing:.14em;color:#017785;font-style:normal;margin-left:6px}
.kb-panel{display:flex;gap:10px;align-items:stretch;flex:none;margin-top:12px}
.kb-grill{flex:0 0 74px;border-radius:12px;background:radial-gradient(circle,#1d2224 1.6px,transparent 1.8px) 0 0/7px 7px,#0a0c0d;box-shadow:inset 0 2px 6px rgba(0,0,0,.8)}
.kb-mid{flex:1;min-width:0;display:flex;flex-direction:column;gap:7px}
.kb-top{display:flex;gap:10px;align-items:stretch}
.kb-lcd{flex:1.15;min-width:0;border-radius:10px;padding:8px 12px;background:linear-gradient(#0e3a3f,#0a2b2f);border:3px solid #050707;box-shadow:inset 0 0 18px rgba(0,0,0,.65),0 1px 0 rgba(255,255,255,.08);font-family:Menlo,'SF Mono',Consolas,'Courier New',monospace;color:#8ff3ff;text-shadow:0 0 6px rgba(120,240,255,.45);display:flex;flex-direction:column;justify-content:space-between;gap:3px;overflow:hidden}
.kb-l1{display:flex;align-items:baseline;gap:8px;font-weight:700;font-size:22px;white-space:nowrap;overflow:hidden}.kb-l1 small{font-size:12px;opacity:.75}
.kb-l2{display:flex;justify-content:space-between;gap:6px;font-size:13.5px;font-weight:700;white-space:nowrap}
.kb-l3{display:flex;gap:6px;flex-wrap:wrap;font-size:11px;font-weight:700}.kb-l3 span{padding:0 4px;border-radius:3px;opacity:.28;border:1px solid currentColor}.kb-l3 span.on{opacity:1;background:rgba(143,243,255,.16)}
.kb-beat{display:flex;gap:6px;align-items:center}.kb-beat i{width:10px;height:10px;border-radius:5px;background:rgba(143,243,255,.18)}.kb-beat i.on{background:#8ff3ff;box-shadow:0 0 8px #8ff3ff}.kb-beat i.d.on{background:#ffd36b;box-shadow:0 0 8px #ffd36b}
.kb-tr{flex:1;min-width:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
.kb-b{position:relative;border:0;border-radius:9px;background:linear-gradient(#3b4244,#262c2e);color:#e6eeee;font:800 11.5px Manrope,sans-serif;letter-spacing:.04em;text-transform:uppercase;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:4px 2px;box-shadow:0 3px 0 #050707,inset 0 1px 0 rgba(255,255,255,.12);min-height:46px;line-height:1.05;text-align:center}
.kb-b:active,.kb-b.dn{transform:translateY(2px);box-shadow:0 1px 0 #050707}
.kb-b i.led{width:18px;height:5px;border-radius:3px;background:#3a2422}.kb-b.on i.led{background:#ff4d42;box-shadow:0 0 8px #ff4d42}.kb-b.go.on i.led{background:#45e07a;box-shadow:0 0 8px #45e07a}.kb-b.tl.on i.led{background:#2fd3e3;box-shadow:0 0 8px #2fd3e3}
.kb-b b{font-size:15px;letter-spacing:0}
.kb-tempo{display:flex;align-items:center;gap:0}
.kb-banks{display:flex;gap:6px;flex:none}
.kb-tab{flex:1;height:34px;border:0;border-radius:8px;background:#1d2224;color:#9fb3b5;font:800 12px Manrope,sans-serif;letter-spacing:.12em;text-transform:uppercase;box-shadow:inset 0 0 0 1.5px #2c3436}
.kb-tab.on{background:#017785;color:#fff;box-shadow:0 0 0 2px rgba(47,211,227,.25)}
.kb-bank{height:104px;flex:none;display:grid;grid-auto-flow:column;grid-template-rows:repeat(2,1fr);grid-auto-columns:minmax(86px,1fr);gap:6px;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;touch-action:pan-x}
.kb-bank::-webkit-scrollbar{display:none}
.kb.tall .kb-bank{height:160px;grid-template-rows:repeat(3,1fr)}.kb.tall .kb-pad{height:84px}
.kb-bank.free{display:flex;flex-direction:column;gap:6px;grid-auto-flow:unset}
.kb-bank .m2-row{min-height:46px}
.kb-v{position:relative;border:0;border-radius:8px;background:linear-gradient(#e9ecec,#c3cacb);color:#14191a;font:800 12px Manrope,sans-serif;text-align:left;padding:6px 8px 4px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 3px 0 #4b5456;line-height:1.1}
.kb-v small{font:700 10px Menlo,monospace;color:#5b6668}.kb-v.on{background:linear-gradient(#20a7b6,#017785);color:#fff;box-shadow:0 3px 0 #014b54}.kb-v.on small{color:#c9f3f7}
.kb-v:active{transform:translateY(2px);box-shadow:0 1px 0 #4b5456}
.kb-pads{flex:none;display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:7px;touch-action:none}
.kb-pad{position:relative;height:74px;border-radius:12px;background:radial-gradient(ellipse at 50% 30%,#4a5052,#2a2f31 70%);box-shadow:0 0 0 2px var(--c),0 3px 0 #050707,inset 0 1px 0 rgba(255,255,255,.1);display:flex;align-items:flex-end;justify-content:center;padding-bottom:7px;font:800 11px Manrope,sans-serif;color:#dfe8e8;text-transform:uppercase;letter-spacing:.04em}
.kb-pad::before{content:'';position:absolute;top:8px;left:50%;width:22px;height:5px;margin-left:-11px;border-radius:3px;background:var(--c);opacity:.35}
.kb-pad.dn{background:radial-gradient(ellipse at 50% 40%,var(--c),#2a2f31 85%);box-shadow:0 0 0 2px var(--c),0 0 18px var(--c);transform:translateY(2px)}.kb-pad.dn::before{opacity:1}
.kb-pad.beat::before{opacity:1;box-shadow:0 0 6px var(--c)}
.kb-strip{flex:none;height:30px;position:relative;border-radius:6px;background:#e9ecec;overflow:hidden;touch-action:none}
.kb-strip i{position:absolute;top:0;bottom:0;border-right:1px solid #b9c3c5}.kb-strip i.k{background:#1b2224;bottom:42%;border:0}
.kb-strip i.sp{background:rgba(255,190,60,.35);border:0;bottom:0}
.kb-strip .win{position:absolute;top:0;bottom:0;border:3px solid #017785;border-radius:6px;background:rgba(1,119,133,.14)}
.kb-felt{flex:none;height:7px;background:linear-gradient(#8f1d22,#5e1216);border-radius:2px;margin:0 2px -7px;position:relative;z-index:3}
.kb-keys{position:relative;flex:1;min-height:150px;overflow:hidden;touch-action:none;border-radius:0 0 8px 8px;background:#050707}
.kb-row{position:absolute;top:0;bottom:0;left:0;transition:transform .22s}
.kb-wk{position:absolute;top:0;bottom:0;background:linear-gradient(#f2f2ee 0%,#fdfdfb 12%,#f6f6f2 82%,#e2e2dc 100%);border:1px solid #8e9698;border-top:0;border-radius:0 0 8px 8px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:13px;font:800 13px Manrope,sans-serif;color:#9aa6a8;box-shadow:inset 0 -7px 0 #d4d7d1,inset -2px 0 3px rgba(0,0,0,.06)}
.kb-wk.c{color:#017785}.kb-wk.lz{background:linear-gradient(#f2efe4,#fbf7ea 12%,#f5efdc 82%,#e2dccb)}
.kb-bk{position:absolute;top:0;height:61%;background:linear-gradient(90deg,#050606,#2c3234 40%,#16191a 70%,#050606);border-radius:0 0 5px 5px;z-index:2;box-shadow:0 4px 5px rgba(0,0,0,.5),inset 0 -9px 0 #353c3e,inset 0 -11px 0 #0c0e0f;border:1px solid #000}
.kb-wk.dn{background:linear-gradient(#d4eef1,#e6f6f8 20%,#cfeaee);box-shadow:inset 0 -2px 0 #9fd6dd;transform-origin:top;}.kb-bk.dn{background:linear-gradient(90deg,#050606,#1f4d53 45%,#050606);box-shadow:inset 0 -3px 0 #017785}
.kb-wk.demo{background:linear-gradient(#bfe7ec,#d9f2f5)}.kb-bk.demo{background:#1f6f78}
.m2.f1s .kb-brand{display:none}.m2.f1s .kb-panel{margin-top:2px}.m2.f1s .kb-bank{height:50px;grid-template-rows:1fr}.m2.f1s .kb-pad{height:50px}.m2.f1s .kb-keys{min-height:130px}.m2.f1s .kb{gap:6px;padding-top:8px}.m2.f1xs .kb-l3{display:none}.m2.f1xs .kb-b{min-height:34px}.m2.f1xs .kb-pad{height:34px}.m2.f1xs .kb-tab{height:26px}.m2.f1xs .kb-bank{height:44px}.m2.f1xs .kb-keys{min-height:96px}.m2.f1xs .kb-strip{height:22px}.m2.f1xs .kb{gap:5px}
@media (max-width:620px){.kb-grill{display:none}.kb-top{flex-direction:column;gap:6px}.kb-lcd{flex:none;padding:6px 10px}.kb-l1{font-size:17px}.kb-l2{font-size:12px}.kb-tr{grid-template-columns:repeat(4,1fr)}.kb-b{min-height:42px;font-size:10.5px}.kb-pads{grid-template-columns:repeat(5,minmax(0,1fr));gap:5px}.kb-pad{height:44px;font-size:9.5px;padding-bottom:5px}.kb-pad::before{top:5px}.kb-b{min-height:38px}.kb-l3{font-size:10px;gap:4px}.kb-brand{display:none}.kb-panel{margin-top:0}.kb-strip{height:24px}.kb-bank{height:50px;grid-template-rows:1fr;grid-auto-columns:minmax(92px,1fr)}.kb-v{padding:4px 7px 3px;font-size:11.5px}.kb-tab{height:32px;font-size:11px;letter-spacing:.06em}.kb{padding:8px 6px 6px;gap:6px}.kb-wrap{padding:4px}}
`;
export function mount(stage, ctx) {
  const S = m2shell(stage, ctx, { id: 'keyboard', title: 'Keyboard', sub: 'Play the keys, the pads and the rhythms', css: KB_CSS, noSet: true, minH: 600,
    defaults: { voice: 'grand', style: 'pop', bpm: 108, vol: 1, rvol: .8, rev: .32, tr: 0, oct: 0, sus: 0, split: 0, lvoice: 'bass', dual: 0, layer: 'strings', acmp: 0, metro: 0, touch: 1, labels: 'letters', keys: 0, padkit: 'acoustic', bank: 'voice', off: 53 } });
  const { AU, P, save, T, on, body } = S;
  const wide = () => body.clientWidth >= 640;
  body.innerHTML = `<div class="kb-wrap"><div class="kb"><div class="kb-brand">RELAXTAY<i>RX-61 ARRANGER</i></div>
    <div class="kb-panel"><div class="kb-grill"></div><div class="kb-mid">
      <div class="kb-top"><div class="kb-lcd"><div class="kb-l1"></div><div class="kb-l2"></div><div class="kb-l3"></div></div><div class="kb-tr"></div></div>
      <div class="kb-banks">${[['voice', 'Voice'], ['style', 'Style'], ['setup', 'Setup'], ['song', 'Song']].map(([k, l]) => `<button class="kb-tab" data-bk="${k}">${l}</button>`).join('')}</div>
      <div class="kb-bank"></div></div><div class="kb-grill"></div></div>
    <div class="kb-pads">${KB_PADS.map(([k, l, c]) => `<div class="kb-pad" data-k="${k}" style="--c:${c}">${l}</div>`).join('')}</div>
    <div class="kb-strip"></div><div class="kb-felt"></div><div class="kb-keys"><div class="kb-row"></div></div></div></div>`;
  const kb = body.querySelector('.kb'), lcd = { l1: kb.querySelector('.kb-l1'), l2: kb.querySelector('.kb-l2'), l3: kb.querySelector('.kb-l3') }, tr = kb.querySelector('.kb-tr'), bank = kb.querySelector('.kb-bank'), pads = kb.querySelector('.kb-pads'), strip = kb.querySelector('.kb-strip'), keysEl = kb.querySelector('.kb-keys'), row = kb.querySelector('.kb-row');
  const vname = id => (KB_VOICES.find(v => v[0] === id) || KB_VOICES[0])[1], vnum = id => String(KB_VOICES.findIndex(v => v[0] === id) + 1).padStart(3, '0');
  const SPLIT = 54;   // keys below F#3 are the left hand when Split or Accomp is on
  // ---------- sound ----------
  const held = new Map();   // key midi -> [handles]
  const sustained = [];
  let chord = null, leftDown = new Set(), demo = null, beatIdx = -1;
  const isLeft = m => (P.split || P.acmp) && m < SPLIT;
  function noteOn(m, vel = .9, fromRec) {
    if (!fromRec) S.ev('n', m, vel);
    const pm = m + P.tr + P.oct * 12;
    if (P.acmp && m < SPLIT) { leftDown.add(m); detectChord(); if (!R.on && !fromRec) { R.start(); paintTr(); } return; }
    const hs = [];
    if (P.split && m < SPLIT) hs.push(AU.play(P.lvoice, pm, vel));
    else { hs.push(AU.play(P.voice, pm, vel)); if (P.dual) hs.push(AU.play(P.layer, pm, vel * .55)); }
    const prev = held.get(m); if (prev) prev.forEach(h => h.stop(AU.now()));
    held.set(m, hs);
  }
  function noteOff(m, fromRec) {
    if (!fromRec) S.ev('u', m);
    if (P.acmp && m < SPLIT) { leftDown.delete(m); return; }
    const hs = held.get(m); if (!hs) return; held.delete(m);
    if (P.sus) sustained.push(...hs); else hs.forEach(h => h.stop(AU.now()));
  }
  function releaseSus() { sustained.splice(0).forEach(h => h.stop(AU.now())); }
  function allOff() { for (const hs of held.values()) hs.forEach(h => h.stop(AU.now())); held.clear(); releaseSus(); keysEl.querySelectorAll('.dn').forEach(k => k.classList.remove('dn')); }
  function detectChord() {
    const ns = [...leftDown].sort((a, b) => a - b); if (!ns.length) return;
    const pcs = new Set(ns.map(n => ((n % 12) + 12) % 12)); let best = null;
    for (const r of pcs) { const mi = pcs.has((r + 3) % 12), ma = pcs.has((r + 4) % 12), fi = pcs.has((r + 7) % 12); const sc = (ma || mi ? 2 : 0) + (fi ? 1 : 0); if (!best || sc > best.sc) best = { r, minor: mi && !ma, sc }; }
    if (best.sc === 0) best = { r: ((ns[0] % 12) + 12) % 12, minor: false };
    chord = { root: best.r + P.tr, minor: best.minor }; paintLcd();
  }
  function pad(name, fromRec) { if (!fromRec) S.ev('p', name); AU.hit(name, 1, 0, P.padkit); const el = pads.querySelector(`[data-k="${name}"]`); if (el && fromRec) { el.classList.add('dn'); T(() => el.classList.remove('dn'), 140); } }
  const R = m2rhythm(AU, { style: () => P.style, bpm: () => P.bpm, vol: () => P.rvol, kit: () => 'acoustic', metro: () => P.metro, acc: () => (P.acmp && chord) ? chord : (demo && demo.chord) ? demo.chord : null, accVoice: () => 'epiano',
    onStep: (s, st, bar, fill, bs) => { if (s % bs === 0) { beatIdx = s / bs; paintBeat(); } } });
  let metroT = 0;
  function metroOnly() { clearInterval(metroT); if (!P.metro || R.on) return; let b = 0; const tick = () => { if (!S.alive()) return; AU.tick(0, b % 4 === 0); beatIdx = b % 4; paintBeat(); b++; }; tick(); metroT = setInterval(tick, 60000 / P.bpm); }
  // ---------- LCD ----------
  function paintLcd() {
    const sty = STYLES[P.style];
    lcd.l1.innerHTML = demo ? `<small>DEMO</small>${demo.name}` : `<small>${vnum(P.voice)}</small>${vname(P.voice).toUpperCase()}${P.dual ? `<small>+ ${vname(P.layer)}</small>` : ''}`;
    lcd.l2.innerHTML = `<span>${String(Object.keys(STYLES).indexOf(P.style) + 1).padStart(2, '0')} ${sty.n.toUpperCase()}</span><span>♩=${P.bpm}</span><span class="kb-beat">${[0, 1, 2, 3].slice(0, sty.bar || 4).map(i => `<i class="${i === 0 ? 'd' : ''}${i === beatIdx && (R.on || (P.metro && !R.on)) ? ' on' : ''}"></i>`).join('')}</span>`;
    const ch = (P.acmp && chord) ? KEYS12[((chord.root % 12) + 12) % 12] + (chord.minor ? 'm' : '') : '';
    lcd.l3.innerHTML = [['TR ' + (P.tr > 0 ? '+' : '') + P.tr, P.tr !== 0], ['OCT ' + (P.oct > 0 ? '+' : '') + P.oct, P.oct !== 0], ['SUS', P.sus], ['SPLIT', P.split], ['DUAL', P.dual], ['ACMP' + (ch ? ' ' + ch : ''), P.acmp], ['METRO', P.metro], ['REC', S.REC.on]].map(([t, o]) => `<span class="${o ? 'on' : ''}">${t}</span>`).join('');
  }
  function paintBeat() { lcd.l2.querySelectorAll('.kb-beat i').forEach((el, i) => el.classList.toggle('on', i === beatIdx)); if (R.on) { const sty = STYLES[P.style]; pads.querySelectorAll('.kb-pad').forEach(p => p.classList.toggle('beat', beatIdx === 0 && p.dataset.k === 'kick' || beatIdx % 2 === 1 && (p.dataset.k === 'snare' || p.dataset.k === 'clap') && /[xo]/.test((sty.L.s || sty.L.c || '').charAt((sty.st / (sty.bar || 4)) * beatIdx)))); } else pads.querySelectorAll('.beat').forEach(p => p.classList.remove('beat')); }
  // ---------- transport ----------
  const TB = [['start', 'Start / Stop', 'go'], ['fill', 'Fill', ''], ['tdn', 'Tempo −', ''], ['tup', 'Tempo +', ''], ['acmp', 'Accomp', 'tl'], ['sus', 'Sustain', 'tl'], ['metro', 'Metro', 'tl'], ['demo', 'Demo', 'tl']];
  tr.innerHTML = TB.map(([k, l, c]) => `<button class="kb-b ${c}" data-t="${k}"><i class="led"></i>${l}</button>`).join('');
  function paintTr() { const st = { start: R.on, acmp: P.acmp, sus: P.sus, metro: P.metro, demo: !!demo }; tr.querySelectorAll('[data-t]').forEach(b => b.classList.toggle('on', !!st[b.dataset.t])); paintLcd(); }
  function setTempo(v) { P.bpm = Math.max(40, Math.min(220, v)); save(); if (tempoSl) tempoSl.set(P.bpm); metroOnly(); paintLcd(); }
  function rhythm(onoff, fromRec) { if (!fromRec) S.ev('r', onoff ? 1 : 0, P.style, P.bpm); if (onoff) { R.start(); clearInterval(metroT); } else { R.stop(); beatIdx = -1; metroOnly(); paintBeat(); } paintTr(); }
  tr.querySelectorAll('[data-t]').forEach(b => b.onclick = () => {
    AU.unlock(); const k = b.dataset.t;
    if (k === 'start') { if (demo) stopDemo(); rhythm(!R.on); S.toast(R.on ? STYLES[P.style].n + ' rhythm on' : 'Rhythm stopped'); }
    else if (k === 'fill') { if (R.on) { R.fill(); S.toast('Fill in!'); } else { S.toast('Start the rhythm first'); } }
    else if (k === 'tdn') setTempo(P.bpm - 4); else if (k === 'tup') setTempo(P.bpm + 4);
    else if (k === 'acmp') { P.acmp = P.acmp ? 0 : 1; save(); chord = null; leftDown.clear(); paintKeys(); paintTr(); S.toast(P.acmp ? 'Accomp on: play a chord with your left hand (left of F♯3)' : 'Accomp off', 2200); }
    else if (k === 'sus') { P.sus = P.sus ? 0 : 1; save(); if (!P.sus) releaseSus(); paintTr(); }
    else if (k === 'metro') { P.metro = P.metro ? 0 : 1; save(); metroOnly(); paintTr(); }
    else if (k === 'demo') { demo ? stopDemo() : startDemo(KB_DEMOS[0][0]); }
  });
  // ---------- banks ----------
  let tempoSl = null;
  function showBank(k) {
    P.bank = k; save(); kb.querySelectorAll('.kb-tab').forEach(t => t.classList.toggle('on', t.dataset.bk === k)); bank.className = 'kb-bank'; bank.innerHTML = ''; bank.scrollLeft = 0; tempoSl = null; bank.style.gridTemplateColumns = '';
    if (k === 'voice') {
      bank.innerHTML = KB_VOICES.map(([id, n], i) => `<button class="kb-v${P.voice === id ? ' on' : ''}" data-v="${id}"><small>${String(i + 1).padStart(3, '0')}</small>${n}</button>`).join('');
      bank.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { AU.unlock(); allOff(); P.voice = b.dataset.v; save(); bank.querySelectorAll('.kb-v').forEach(x => x.classList.toggle('on', x === b)); paintLcd(); const h = AU.play(P.voice, 60 + P.tr + P.oct * 12, .7); T(() => h.stop(AU.now()), 500); });
      const onb = bank.querySelector('.kb-v.on'); if (onb) bank.scrollLeft = Math.max(0, onb.offsetLeft - 100);
    } else if (k === 'style') {
      bank.innerHTML = Object.entries(STYLES).map(([id, s], i) => `<button class="kb-v${P.style === id ? ' on' : ''}" data-s="${id}"><small>${String(i + 1).padStart(2, '0')} · ♩${s.bpm}</small>${s.n}</button>`).join('');
      bank.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { AU.unlock(); P.style = b.dataset.s; P.bpm = STYLES[P.style].bpm; save(); bank.querySelectorAll('.kb-v').forEach(x => x.classList.toggle('on', x === b)); if (R.on) R.fill(); metroOnly(); paintLcd(); S.ev('s', P.style, P.bpm); });
      const r = document.createElement('div'); r.className = 'kb-v'; r.style.cssText = 'grid-row:1/-1;min-width:0;background:#1d2224;box-shadow:inset 0 0 0 1.5px #2c3436;color:#dfe8e8;justify-content:center;gap:6px';
      r.innerHTML = '<small style="color:#7fa9ae;font:800 11px Manrope,sans-serif;letter-spacing:.1em">TEMPO</small>'; bank.prepend(r);
      tempoSl = S.slider(r, 'bpm', 40, 220, 1, v => v + ' bpm', v => { metroOnly(); paintLcd(); }); bank.style.gridTemplateColumns = wide() ? '240px' : '200px'; r.querySelector('label').style.cssText = 'flex-direction:column;align-items:stretch;gap:2px'; r.querySelector('input').style.width = '100%';
    } else if (k === 'setup') {
      bank.className = 'kb-bank free m2-scroll'; bank.style.height = ''; const mk = () => { const r = document.createElement('div'); r.className = 'm2-row'; bank.appendChild(r); return r; };
      const lab = (r, t) => { const s = document.createElement('span'); s.className = 'm2-lab'; s.textContent = t; r.appendChild(s); };
      let r1 = mk(); lab(r1, 'Volume'); S.slider(r1, 'vol', 0, 1.3, .05, v => Math.round(v * 100) + '%', v => AU.setVol(v)); lab(r1, 'Rhythm'); S.slider(r1, 'rvol', 0, 1.3, .05, v => Math.round(v * 100) + '%'); lab(r1, 'Reverb'); S.slider(r1, 'rev', 0, 1, .05, v => Math.round(v * 100) + '%', v => AU.setRev(v));
      lab(r1, 'Transpose'); S.stepper(r1, 'tr', -6, 6, v => (v > 0 ? '+' : '') + v, () => { allOff(); paintLcd(); }); lab(r1, 'Octave'); S.stepper(r1, 'oct', -2, 2, v => (v > 0 ? '+' : '') + v, () => { allOff(); paintLcd(); });
      let r2 = mk(); S.toggle(r2, 'split', 'Split', () => { allOff(); paintKeys(); paintLcd(); S.toast(P.split ? 'Left of F♯3 plays ' + vname(P.lvoice) : 'Split off'); }); lab(r2, 'Left'); S.seg(r2, 'lvoice', [['bass', 'Bass'], ['strings', 'Strings'], ['grand', 'Piano'], ['nylon', 'Guitar'], ['organ', 'Organ']], () => { allOff(); paintLcd(); });
      S.toggle(r2, 'dual', 'Dual', () => { allOff(); paintLcd(); S.toast(P.dual ? 'Layer: ' + vname(P.layer) : 'Dual off'); }); lab(r2, 'Layer'); S.seg(r2, 'layer', [['strings', 'Strings'], ['choir', 'Choir'], ['pad', 'Pad'], ['organ', 'Organ'], ['vibes', 'Vibes'], ['bells', 'Bells']], () => { allOff(); paintLcd(); });
      let r3 = mk(); S.toggle(r3, 'touch', 'Touch response'); lab(r3, 'Key names'); S.seg(r3, 'labels', [['letters', 'C D E'], ['solfa', 'Do Re Mi'], ['off', 'Off']], () => buildKeys());
      lab(r3, 'Keys'); S.seg(r3, 'keys', [[0, 'Auto'], [2, '2 oct'], [3, '3 oct'], [4, '4 oct']], () => buildKeys()); lab(r3, 'Pads'); S.seg(r3, 'padkit', [['acoustic', 'Acoustic'], ['rock', 'Rock'], ['elec', 'Electronic'], ['latin', 'Latin']]);
      bank.style.height = (kb.classList.contains('tall') ? 160 : 150) + 'px'; T(() => relayoutKeys(), 30);
    } else if (k === 'song') {
      bank.innerHTML = `<button class="kb-v" data-g="rec" style="background:linear-gradient(#ff7a70,#c8312a);color:#fff;box-shadow:0 3px 0 #7d1a15"><small style="color:#ffe1de">${S.REC.on ? '● RECORDING' : 'RECORD'}</small>${S.REC.on ? 'Stop rec' : '● Rec'}</button><button class="kb-v" data-g="play"><small>YOUR SONG</small>${S.REC.playing ? '■ Stop' : '▶ Play'}</button>` + KB_DEMOS.map(([id, st]) => { const s = SONGS.find(x => x.id === id); return `<button class="kb-v${demo && demo.id === id ? ' on' : ''}" data-d="${id}"><small>DEMO · ${STYLES[st].n}</small>${s ? s.name : id}</button>`; }).join('');
      bank.querySelector('[data-g=rec]').onclick = () => { S.recToggle(); showBank('song'); };
      bank.querySelector('[data-g=play]').onclick = () => { S.playRec(); showBank('song'); };
      bank.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { AU.unlock(); if (demo && demo.id === b.dataset.d) stopDemo(); else startDemo(b.dataset.d); showBank('song'); });
    }
    if (k !== 'setup') { bank.style.height = ''; T(() => relayoutKeys(), 30); }
  }
  kb.querySelectorAll('.kb-tab').forEach(t => t.onclick = () => { AU.unlock(); showBank(t.dataset.bk); });
  // ---------- demo songs: the melody plays on the keys, with the style and chords ----------
  function songChords(notes, bpb) {
    const bars = {}; for (const n of notes) { const b = Math.floor(n.b / bpb); (bars[b] = bars[b] || []).push(n); }
    const out = {}; for (const b in bars) { let best = null; for (let r = 0; r < 12; r++) for (const mi of [0, 1]) { const tri = [r, (r + (mi ? 3 : 4)) % 12, (r + 7) % 12]; let sc = 0; for (const n of bars[b]) { const pc = ((n.m % 12) + 12) % 12, i = tri.indexOf(pc); if (i >= 0) sc += n.d * (i === 0 ? 1.3 : 1) * (n.b % bpb === 0 ? 1.5 : 1); } if (!best || sc > best.sc) best = { sc, root: r, minor: !!mi }; } out[b] = best; }
    return out;
  }
  function startDemo(id) {
    stopDemo(); allOff(); const s = SONGS.find(x => x.id === id); if (!s) return; const st = (KB_DEMOS.find(d => d[0] === id) || [id, 'pop'])[1];
    P.style = st; P.bpm = Math.round(s.bpm * (st === 'waltz' ? 1.1 : 1)); save(); if (tempoSl) tempoSl.set(P.bpm);
    const { notes, beats } = parseSong(s), bpb = STYLES[st].bar || 4, ch = songChords(notes, bpb), spb = 60 / P.bpm;
    demo = { id, name: s.name.toUpperCase(), chord: ch[0] ? { root: ch[0].root, minor: ch[0].minor } : null, t: [] };
    const lead = bpb * spb * 1000;   // one bar count-in
    rhythm(true, true);
    for (const n of notes) {
      demo.t.push(setTimeout(() => { if (!demo || !S.alive()) return; const c = ch[Math.floor(n.b / bpb)]; if (c) demo.chord = { root: c.root, minor: c.minor }; const k = keysEl.querySelector(`[data-k="${n.m}"]`); if (k) { k.classList.add('demo'); setTimeout(() => k.classList.remove('demo'), Math.max(120, n.d * spb * 900)); scrollTo(n.m); } const h = AU.play(P.voice, n.m + P.tr + P.oct * 12, .85); setTimeout(() => h.stop(AU.now()), n.d * spb * 950); }, lead + n.b * spb * 1000));
    }
    demo.t.push(setTimeout(() => { if (demo) { stopDemo(); S.toast('That was ' + s.name); } }, lead + beats * spb * 1000 + 600));
    paintTr(); S.toast('Demo: ' + s.name);
  }
  function stopDemo() { if (!demo) return; demo.t.forEach(clearTimeout); demo = null; rhythm(false, true); keysEl.querySelectorAll('.demo').forEach(k => k.classList.remove('demo')); paintTr(); }
  // ---------- pads ----------
  S.bindTouch(pads, { slide: false, down: k => pad(k) });
  // ---------- keys ----------
  const LO = 36, HI = 96; let whites = [], kw = 50, nVis = 15;
  function buildKeys() {
    const W = keysEl.clientWidth || 700; nVis = P.keys ? P.keys * 7 + 1 : (W >= 1000 ? 22 : W >= 700 ? 15 : W >= 520 ? 11 : 8); kw = W / nVis;
    const notes = []; for (let m = LO; m <= HI; m++) notes.push(m); whites = notes.filter(m => !sharp(m));
    let h = '', wi = 0; for (const m of notes) { if (!sharp(m)) { const t = labOf(m, P.labels); h += `<div class="kb-wk${nameOf(m) === 'C' ? ' c' : ''}" data-k="${m}" style="left:${wi * kw}px;width:${kw + 1}px">${nameOf(m) === 'C' && P.labels === 'letters' ? 'C' + octOf(m) : t}</div>`; wi++; } else h += `<div class="kb-bk" data-k="${m}" style="left:${wi * kw - kw * .31}px;width:${kw * .62}px"></div>`; }
    row.innerHTML = h; row.style.width = whites.length * kw + 'px';
    const mw = 100 / whites.length; let sh = ''; whites.forEach((m, i) => { sh += `<i style="left:${i * mw}%;width:${mw}%"></i>`; }); wi = 0; for (const m of notes) { if (!sharp(m)) wi++; else sh += `<i class="k" style="left:${(wi - .3) * mw}%;width:${mw * .6}%"></i>`; }
    const spw = whites.filter(m => m < SPLIT).length * mw; sh += `<i class="sp" style="left:0;width:${spw}%;display:${(P.split || P.acmp) ? 'block' : 'none'}"></i>`;
    strip.innerHTML = sh + '<div class="win"></div>'; placeKeys(); paintKeys();
  }
  let off = 0, ready = false;
  function placeKeys() { off = Math.max(0, Math.min(whites.length - nVis, off)); row.style.transform = `translateX(${-off * kw}px)`; const mw = 100 / whites.length, win = strip.querySelector('.win'); if (win) { win.style.left = off * mw + '%'; win.style.width = nVis * mw + '%'; } if (ready) { P.off = whites[off]; save(); } }
  function scrollTo(m) { const wi = whites.indexOf(sharp(m) ? m - 1 : m); if (wi < 0) return; if (wi < off || wi >= off + nVis) { off = wi - Math.floor(nVis / 3); placeKeys(); } }
  function paintKeys() { row.querySelectorAll('.kb-wk').forEach(k => k.classList.toggle('lz', !!((P.split || P.acmp) && +k.dataset.k < SPLIT))); const sp = strip.querySelector('.sp'); if (sp) sp.style.display = (P.split || P.acmp) ? 'block' : 'none'; }
  const stripAt = e => { const r = strip.getBoundingClientRect(); off = Math.round((e.clientX - r.left) / r.width * whites.length - nVis / 2); placeKeys(); };
  let sd = false; on(strip, 'pointerdown', e => { e.preventDefault(); sd = true; stripAt(e); }); on(strip, 'pointermove', e => { if (sd) stripAt(e); }); on(strip, 'pointerup', () => sd = false); on(strip, 'pointercancel', () => sd = false);
  const velOf = (k, e) => { if (!P.touch || !e) return .9; const r = k.getBoundingClientRect(); const y = (e.clientY - r.top) / r.height; return Math.max(.35, Math.min(1.1, .35 + y * .85)); };
  S.bindTouch(keysEl, { hold: true, down: (k, el, e) => noteOn(+k, velOf(el, e)), up: k => noteOff(+k) });
  function relayoutKeys() { const W = keysEl.clientWidth; if (W && Math.abs(W - (kw * nVis)) > 4) { const m = whites[off]; buildKeys(); const wi = whites.indexOf(m); if (wi >= 0) { off = wi; placeKeys(); } } }
  const tallChk = () => { const t = body.clientHeight > 860 && wide(); kb.classList.toggle('tall', t); };
  S.relayout = () => { tallChk(); relayoutKeys(); };
  // ---------- record / playback ----------
  S.addRec();
  S.onRec = () => { paintLcd(); if (P.bank === 'song') showBank('song'); };
  S.onPlayStop = () => { allOff(); if (R.on) rhythm(false, true); if (P.bank === 'song') showBank('song'); };
  S.replay = (kind, a) => {
    if (kind === 'n') { noteOn(a[0], a[1], true); const k = keysEl.querySelector(`[data-k="${a[0]}"]`); if (k) { k.classList.add('dn'); scrollTo(a[0]); } }
    else if (kind === 'u') { noteOff(a[0], true); const k = keysEl.querySelector(`[data-k="${a[0]}"]`); if (k) k.classList.remove('dn'); }
    else if (kind === 'p') pad(a[0], true);
    else if (kind === 's') { P.style = a[0]; P.bpm = a[1]; paintLcd(); }
    else if (kind === 'r') { P.style = a[1] || P.style; P.bpm = a[2] || P.bpm; rhythm(!!a[0], true); }
  };
  S.cleanup = () => { R.stop(); clearInterval(metroT); stopDemo(); allOff(); };
  // ---------- start ----------
  tallChk(); showBank(P.bank || 'voice'); const off0 = P.off || 53; buildKeys(); off = whites.indexOf(off0); if (off < 0) off = whites.indexOf(53); ready = true; placeKeys(); paintTr(); metroOnly();
  T(() => { relayoutKeys(); }, 60);
  ctx.status && ctx.status('Free play: a keyboard with rhythms, pads and recording.');
  stage._m2 = { S, P, R, noteOn, noteOff, pad, startDemo, stopDemo, showBank, state: () => ({ voice: P.voice, style: P.style, bpm: P.bpm, rhythm: R.on, demo: demo && demo.id, rec: S.REC.on, evs: S.REC.evs.length, held: held.size, chord, keys: nVis, kw }) };
  return { destroy() { S.destroy(); } };
}

/* fit1-20261108: fit-to-screen helpers (the whole game fits between the page header and the bottom bar / iPad home bar, no scrolling) */
function __f1SafeB() { let p = document.getElementById('f1SafeB'); if (!p) { p = document.createElement('div'); p.id = 'f1SafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; }
function __f1Lim() { const tab = document.querySelector('.tabbar'), tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, vh = (window.visualViewport && window.visualViewport.height) || window.innerHeight; return vh - Math.max(tabH, __f1SafeB()) - 10; }
function __f1Room(el) { return __f1Lim() - (el.getBoundingClientRect().top + window.scrollY); }   /* px from el's top down to the usable bottom (page scrolled to top) */
function __f1Over(el) { return el.getBoundingClientRect().bottom + window.scrollY - __f1Lim(); }   /* px el's bottom hangs below the usable bottom (<=0 fits) */
function __f1Later(fn, alive) { [60, 300, 900, 2000].forEach(t => setTimeout(() => { if (!alive || alive()) fn(); }, t)); try { document.fonts && document.fonts.ready.then(() => { if (!alive || alive()) fn(); }); } catch (e) { } }
function __f1FitW(stage, el, minW, prop) { prop = prop || 'maxWidth'; el.style[prop] = ''; for (let k = 0; k < 6; k++) { const o = __f1Over(stage); if (o <= 0.5) break; const r = el.getBoundingClientRect(); if (r.width <= minW + 0.5 || r.height < 20) break; el.style[prop] = Math.max(minW, Math.floor(r.width * (1 - (o + 1) / r.height))) + 'px'; } }   /* shrink a width-scaled element (board) until the whole stage fits */
function __f1Fit(stage, apply, lo, hi) { apply(hi); if (__f1Over(stage) <= 0.5) return hi; apply(lo); if (__f1Over(stage) > 0.5) return lo; for (let k = 0; k < 9 && hi - lo > 2; k++) { const m = Math.floor((lo + hi) / 2); apply(m); if (__f1Over(stage) <= 0.5) lo = m; else hi = m; } apply(lo); return lo; }   /* largest size in [lo,hi] whose stage fits */
function __f1Board(stage, el, min, after) { const fit = () => { if (!document.body.contains(el)) return; el.style.minWidth = '0'; el.style.width = ''; const full = Math.floor(el.getBoundingClientRect().width); __f1Fit(stage, w => { el.style.width = w + 'px'; }, Math.min(full, min), full); after && after(); };
  fit(); __f1Later(fit, () => document.body.contains(el)); addEventListener('resize', fit); addEventListener('orientationchange', fit); return () => { removeEventListener('resize', fit); removeEventListener('orientationchange', fit); }; }   /* a square/aspect board takes the width the screen height allows (natural CSS width is the cap) */

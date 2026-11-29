// guitar (music2-20261108): part of the Music category. Built from /home/user/tab/work/play-preview/music2/src (engine.js + kit.js + Music Studio p2.js + guitar.js).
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
    let h = vh - top - tb - 10; if (h < (o.minH || 560)) h = vh - tb - hdH() - 8;
    h = Math.max(o.minH ? Math.min(o.minH, 520) : 480, Math.min(1100, h)); if (Math.abs(h - lastH) > 2) { lastH = h; root.style.height = h + 'px'; return true; } return false;
  }
  let rt = 0; on(window, 'resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (!alive) return; fit(); S.relayout && S.relayout(); }, 90); });
  fit();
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

// ---------------- instruments ----------------
const ICON = {
  piano: '<svg viewBox="0 0 64 64"><rect x="4" y="12" width="56" height="12" rx="3" fill="#1b2224"/><rect x="8" y="15" width="18" height="3" rx="1.5" fill="#c9a24b"/><rect x="4" y="22" width="56" height="30" rx="3" fill="#fff" stroke="#9aa6a8" stroke-width="1.5"/>' + [0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${12 + i * 7} 23v28" stroke="#b9c3c5" stroke-width="1.2"/>`).join('') + [0, 1, 3, 4, 5].map(i => `<rect x="${9.6 + i * 7}" y="23" width="4.6" height="17" rx="1" fill="#1b2224"/>`).join('') + '</svg>',
  xylo: '<svg viewBox="0 0 64 64"><rect x="4" y="22" width="56" height="3.5" rx="1.7" fill="#5a3b22"/><rect x="4" y="44" width="56" height="3.5" rx="1.7" fill="#5a3b22"/>' + [0, 1, 2, 3, 4, 5].map(i => `<rect x="${6 + i * 9}" y="${12 + i * 2.2}" width="7.4" height="${44 - i * 4.4}" rx="2" fill="${['#9c5a2e', '#a8653a', '#b06c3d', '#9c5a2e', '#a8653a', '#b06c3d'][i]}"/><circle cx="${9.7 + i * 9}" cy="23.7" r="1" fill="#e9d6b8"/>`).join('') + '<path d="M52 8 40 30" stroke="#6b4a2c" stroke-width="2.4" stroke-linecap="round"/><circle cx="53" cy="7" r="4" fill="#d6453b"/></svg>',
  guitar: '<svg viewBox="0 0 64 64"><g transform="rotate(-38 32 32)"><rect x="29" y="2" width="6" height="30" rx="1.5" fill="#5b3a21"/><rect x="27.5" y="0" width="9" height="7" rx="2" fill="#3a2414"/><path d="M32 26c-9 0-12 5-11 10 1 3-3 5-3 11 0 8 7 13 14 13s14-5 14-13c0-6-4-8-3-11 1-5-2-10-11-10z" fill="#d79a52" stroke="#8a5a2b" stroke-width="1.5"/><circle cx="32" cy="40" r="4.6" fill="#2a1a10"/><rect x="27" y="51" width="10" height="2.6" rx="1" fill="#3a2414"/><path d="M30.5 2v50M32 2v50M33.5 2v50" stroke="#eee" stroke-width=".5"/></g></svg>',
  drums: '<svg viewBox="0 0 64 64"><ellipse cx="46" cy="14" rx="14" ry="4" fill="#d7a83c" stroke="#a8791b"/><path d="M46 14v18" stroke="#8a9496" stroke-width="1.6"/><rect x="10" y="30" width="34" height="20" rx="3" fill="#b8282f"/><ellipse cx="27" cy="30" rx="17" ry="5" fill="#f4f1ea" stroke="#c9ced0" stroke-width="1.5"/><path d="M10 34h34M10 46h34" stroke="#d9dee0" stroke-width="1.6"/><path d="M14 33v14M22 34v14M32 34v14M40 33v14" stroke="#c9ced0" stroke-width="1"/><path d="M8 20 26 27M44 21 30 27" stroke="#c9a77a" stroke-width="2.4" stroke-linecap="round"/></svg>',
  steel: '<svg viewBox="0 0 64 64"><defs><radialGradient id="mustl" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fafbfb"/><stop offset=".6" stop-color="#b9c1c4"/><stop offset="1" stop-color="#7d888b"/></radialGradient></defs><circle cx="32" cy="32" r="27" fill="url(#mustl)" stroke="#6b7477" stroke-width="2"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i / 8 * Math.PI * 2; return `<ellipse cx="${32 + Math.cos(a) * 18}" cy="${32 + Math.sin(a) * 18}" rx="5.5" ry="4" transform="rotate(${a * 180 / Math.PI + 90} ${32 + Math.cos(a) * 18} ${32 + Math.sin(a) * 18})" fill="#dfe4e5" stroke="#8a9496"/>`; }).join('') + '<circle cx="32" cy="32" r="7" fill="#e7ebec" stroke="#8a9496"/></svg>',
  harp: '<svg viewBox="0 0 64 64"><path d="M14 58V10c10-6 22 2 30 6 6 3 10 2 12 0" fill="none" stroke="#b8862e" stroke-width="5" stroke-linecap="round"/><path d="M14 58 54 18" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/>' + [0, 1, 2, 3, 4, 5, 6].map(i => { const x = 19 + i * 5, top = 11 + i * 1.3 + (i > 3 ? (i - 3) * .9 : 0), bot = 53 - i * 5; return `<path d="M${x} ${top}V${bot}" stroke="${i === 0 || i === 5 ? '#c8322e' : i === 3 ? '#2e5fc8' : '#efe3c8'}" stroke-width="1.3"/>`; }).join('') + '</svg>',
  flute: '<svg viewBox="0 0 64 64"><g transform="rotate(-30 32 32)"><rect x="2" y="28" width="60" height="8" rx="4" fill="#d6dcdd" stroke="#8a9496" stroke-width="1.2"/><rect x="2" y="29" width="60" height="2.6" rx="1.3" fill="#fff" opacity=".8"/><ellipse cx="10" cy="32" rx="3" ry="2" fill="#5b6466"/>' + [0, 1, 2, 3, 4, 5].map(i => `<circle cx="${24 + i * 6}" cy="32" r="2.6" fill="#eef1f1" stroke="#7d888b" stroke-width="1"/>`).join('') + '</g></svg>',
  violin: '<svg viewBox="0 0 64 64"><g transform="rotate(30 32 32)"><path d="M32 18c-6 0-9 3-8 7 1 3-3 4-3 8 0 4 3 5 3 8-1 5 2 11 8 11s9-6 8-11c0-3 3-4 3-8 0-4-4-5-3-8 1-4-2-7-8-7z" fill="#a8521f" stroke="#5e2c10" stroke-width="1.2"/><rect x="30.5" y="2" width="3" height="40" rx="1.2" fill="#1b1410"/><circle cx="32" cy="4" r="3" fill="#5e2c10"/><path d="M27 34c1 2 1 5 0 7M37 34c-1 2-1 5 0 7" stroke="#2a1408" stroke-width="1.2" fill="none"/><rect x="28" y="38" width="8" height="1.6" fill="#e8d1a0"/></g><path d="M6 12 58 50" stroke="#6b4a2c" stroke-width="1.8"/><path d="M7 13 57 49" stroke="#f1ead9" stroke-width=".7"/></svg>',
};
const INST = [
  { id: 'piano', name: 'Piano' }, { id: 'xylo', name: 'Xylophone' }, { id: 'guitar', name: 'Guitar' }, { id: 'drums', name: 'Drums' },
  { id: 'steel', name: 'Steel drum' }, { id: 'harp', name: 'Harp' }, { id: 'flute', name: 'Flute' }, { id: 'violin', name: 'Violin' }];
const MELODIC = INST.filter(i => i.id !== 'drums');
const SUSTAIN = { flute: 1, violin: 1, piano: 1 };
const KIT = [
  { id: 'crash', name: 'Crash', cym: 1 }, { id: 'ride', name: 'Ride', cym: 1 }, { id: 'hat', name: 'Hi-hat', cym: 1 }, { id: 'tom1', name: 'Tom 1' },
  { id: 'tom2', name: 'Tom 2' }, { id: 'snare', name: 'Snare' }, { id: 'ftom', name: 'Floor tom' }, { id: 'kick', name: 'Kick' }];
const DIAT = [0, 2, 4, 5, 7, 9, 11];
const diatonic = (from, count) => { const r = []; for (let m = from; r.length < count; m++) if (DIAT.includes(((m % 12) + 12) % 12)) r.push(m); return r; };   // white-key notes from 'from' up
const GUITAR_OPEN = [40, 45, 50, 55, 59, 64];
const CHORDS = { C: [null, 48, 52, 55, 60, 64], G: [43, 47, 50, 55, 59, 67], D: [null, null, 50, 57, 62, 66], A: [null, 45, 52, 57, 61, 64], E: [40, 47, 52, 56, 59, 64], Am: [null, 45, 52, 57, 60, 64], Em: [40, 47, 52, 55, 59, 64], Dm: [null, null, 50, 57, 62, 65], F: [41, 48, 53, 57, 60, 65], G7: [43, 47, 50, 55, 59, 65] };
const VIOLIN = [[55, 57, 59, 61], [62, 64, 66, 67], [69, 71, 73, 74], [76, 78, 79, 81]];   // G, D, A, E strings, open + 3 fingers (D major, first position)

const CSS = `
.mu{position:relative;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;font-family:Manrope,system-ui,sans-serif;color:#0d1517;background:#f4f7f7;border-radius:20px;overflow:hidden;display:flex;flex-direction:column;-webkit-tap-highlight-color:transparent;border:1px solid #d9eef0}
.mu *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
.mu button{font-family:inherit;cursor:pointer;touch-action:manipulation}
.mu-top{display:flex;align-items:center;gap:8px;padding:8px 10px;background:#fff;border-bottom:1px solid #e3eeef;min-height:64px}
.mu-ib{width:48px;height:48px;border-radius:14px;border:1.5px solid #d9eef0;background:#eef7f8;color:#017785;display:inline-flex;align-items:center;justify-content:center;padding:0;flex:none}
.mu-ib svg{width:26px;height:26px}.mu-ib:active{transform:scale(.94)}
.mu-ttl{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.15}
.mu-ttl b{font-size:16px;font-weight:800;color:#014b54;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mu-ttl span{font-size:12.5px;color:#4b5759;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mu-score{font:800 20px Manrope,sans-serif;color:#017785;min-width:56px;text-align:right}
.mu-body{position:relative;flex:1;min-height:0;display:flex;flex-direction:column}
.mu-tabs{display:flex;gap:6px;padding:8px;overflow-x:auto;background:#fff;border-bottom:1px solid #e3eeef;scrollbar-width:none;touch-action:pan-x}
.mu-tabs::-webkit-scrollbar{display:none}
.mu-tab{flex:1 0 auto;min-width:74px;height:72px;border-radius:16px;border:2px solid #e3eeef;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:4px 6px;font:700 11.5px Manrope,sans-serif;color:#4b5759}
.mu-tab svg{width:40px;height:40px}.mu-tab.on{border-color:#017785;background:#eef7f8;color:#014b54}
.mu-surf{position:relative;flex:1;min-height:0;overflow:hidden;touch-action:none}
.mu-sub:empty{display:none}.mu-sub{display:flex;gap:6px;align-items:center;padding:6px 10px;background:#fbfcfc;border-bottom:1px solid #eef2f2;flex-wrap:wrap;min-height:52px}
.mu-chip{height:44px;min-width:48px;padding:0 12px;border-radius:12px;border:1.5px solid #d5dcdd;background:#fff;font:800 15px Manrope,sans-serif;color:#1b2224}
.mu-chip.on{background:#017785;color:#fff;border-color:#017785}
.mu-hint{font-size:12.5px;color:#4b5759;padding:0 4px}
/* piano */
.mu-pianowrap{position:absolute;inset:0;display:flex;flex-direction:column;background:linear-gradient(#1f2628,#121718)}
.mu-pmap{height:40px;margin:8px 12px 6px;position:relative;border-radius:8px;background:#fff;overflow:hidden;touch-action:none}
.mu-pmap i{position:absolute;top:0;bottom:0;border-right:1px solid #c5cdcf}.mu-pmap i.k{background:#1b2224;bottom:45%;border:0;border-radius:0 0 2px 2px}
.mu-pmap .win{position:absolute;top:0;bottom:0;border:3px solid #017785;border-radius:8px;background:rgba(1,119,133,.12)}
.mu-felt{height:8px;margin:0 12px;background:#8f1d22;border-radius:2px}
.mu-keys{position:relative;flex:1;margin:0 12px 12px;overflow:hidden;touch-action:none}
.mu-keyrow{position:absolute;top:0;bottom:0;left:0;transition:transform .25s}
.mu-wk{position:absolute;top:0;bottom:0;background:linear-gradient(#fdfdfc 0%,#f4f4f1 85%,#e6e6e1 100%);border:1px solid #9ea6a8;border-top:0;border-radius:0 0 9px 9px;display:flex;align-items:flex-end;justify-content:center;padding-bottom:12px;font:800 14px Manrope,sans-serif;color:#9aa6a8;box-shadow:inset 0 -6px 0 #d8dbd6}
.mu-wk.c{color:#017785}
.mu-bk{position:absolute;top:0;height:60%;background:linear-gradient(90deg,#0b0e0f,#2b3234 45%,#0b0e0f);border-radius:0 0 6px 6px;z-index:2;box-shadow:0 3px 4px rgba(0,0,0,.45),inset 0 -8px 0 #3a4244;border:1px solid #000}
.mu-wk.dn{background:linear-gradient(#e8f2f3,#d9eef0);box-shadow:inset 0 -2px 0 #b3dde2}.mu-bk.dn{background:#2d3a3d;box-shadow:inset 0 -3px 0 #017785}
.mu-pnav{position:absolute;bottom:14px;width:56px;height:56px;border-radius:28px;border:0;background:rgba(1,119,133,.92);color:#fff;z-index:5;display:flex;align-items:center;justify-content:center}
.mu-pnav svg{width:28px;height:28px}
/* xylophone */
.mu-xy{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,#fbf6ee,#efe3d1);display:flex;align-items:center;justify-content:center;padding:14px}
.mu-xyin{position:relative;width:100%;height:100%;display:flex;gap:6px;align-items:center;justify-content:center}
.mu-xyin.h{flex-direction:row}.mu-xyin.v{flex-direction:column-reverse}
.mu-rail{position:absolute;background:linear-gradient(#6b4a2c,#3d2814);border-radius:6px;z-index:0}
.mu-bar{position:relative;z-index:1;border-radius:9px;border:1px solid rgba(60,30,10,.5);display:flex;align-items:center;justify-content:center;font:800 15px Manrope,sans-serif;color:rgba(255,245,230,.85);box-shadow:0 4px 0 rgba(60,30,10,.35),inset 0 2px 0 rgba(255,255,255,.18);transition:transform .06s,filter .06s}
.mu-bar::before,.mu-bar::after{content:'';position:absolute;width:8px;height:8px;border-radius:4px;background:radial-gradient(#f1e7d5,#b7a27c)}
.mu-xyin.h .mu-bar::before{top:20%}.mu-xyin.h .mu-bar::after{bottom:20%}.mu-xyin.v .mu-bar::before{left:20%}.mu-xyin.v .mu-bar::after{right:20%}
.mu-bar.dn{transform:translateY(3px);filter:brightness(1.2);box-shadow:0 1px 0 rgba(60,30,10,.35)}
/* guitar */
.mu-gt{position:absolute;inset:0;background:linear-gradient(90deg,#e9c28a,#f0d3a2 40%,#e3b77a);overflow:hidden}
.mu-gt .hole{position:absolute;border-radius:50%;background:radial-gradient(#140c06 60%,#2a1a0e 62%,#2a1a0e 66%,#7a5a33 67%,#3a2414 70%,#c9a06a 71%,#3a2414 74%,transparent 75%)}
.mu-gt .neck{position:absolute;top:0;bottom:0;left:0;background:linear-gradient(90deg,#3a2414,#4d311b);box-shadow:6px 0 10px rgba(0,0,0,.25)}
.mu-gt .fret{position:absolute;top:0;bottom:0;width:4px;background:linear-gradient(90deg,#9aa1a2,#eef1f1,#8a9294)}
.mu-gt .dot{position:absolute;width:14px;height:14px;border-radius:7px;background:#efe6d6;margin:-7px 0 0 -7px}
.mu-str{position:absolute;left:0;right:0;display:flex;align-items:center}
.mu-str i{display:block;width:100%;background:linear-gradient(#f6f2ea,#a3967f,#5d5446);box-shadow:0 2px 2px rgba(0,0,0,.25)}
.mu-str b{position:absolute;right:12px;font:800 13px Manrope,sans-serif;color:rgba(40,25,10,.55);background:rgba(255,255,255,.5);padding:2px 7px;border-radius:8px}
.mu-str.dn i{animation:muVib .25s linear}.mu-str.mute i{opacity:.35}
@keyframes muVib{0%,100%{transform:translateY(0)}25%{transform:translateY(-2px)}75%{transform:translateY(2px)}}
.mu-gt .bridge{position:absolute;top:8%;bottom:8%;width:20px;background:linear-gradient(90deg,#2a1a0e,#4d311b);border-radius:6px}
/* drums */
.mu-kit{position:absolute;inset:0;display:grid;gap:10px;padding:12px;background:radial-gradient(ellipse at 50% 20%,#3a4446,#1b2224)}
.mu-drum{position:relative;border:0;padding:0;background:none;display:flex;flex-direction:column;gap:8px;align-items:center;justify-content:center;touch-action:none}
.mu-drum .hd{position:relative;border-radius:50%;display:flex;align-items:center;justify-content:center;transition:transform .05s}
.mu-drum .sk{background:radial-gradient(circle at 40% 35%,#ffffff,#efece4 55%,#d9d4c8 70%);box-shadow:0 0 0 5px #c9d0d2,0 0 0 9px #8f1d22,0 0 0 11px #5a1013,0 8px 16px rgba(0,0,0,.5)}
.mu-drum .cy{background:repeating-radial-gradient(circle,#e8c15a 0,#d4a43a 3px,#c8962e 5px,#e2b84e 7px);box-shadow:0 0 0 2px #8a6a1e,0 8px 16px rgba(0,0,0,.5)}
.mu-drum .cy::after{content:'';position:absolute;width:16%;height:16%;border-radius:50%;background:radial-gradient(#f3d27a,#a77d22)}
.mu-drum .kk{background:radial-gradient(circle at 50% 45%,#f2efe7 0 34%,#8f1d22 35% 39%,#f2efe7 40%,#ddd8cc 70%);box-shadow:0 0 0 6px #c9d0d2,0 0 0 11px #8f1d22,0 8px 16px rgba(0,0,0,.5)}
.mu-drum>span:last-child{text-align:center;font:800 13px Manrope,sans-serif;color:#eef7f8;text-shadow:0 1px 2px #000}
.mu-drum.dn .hd{transform:scale(.94);filter:brightness(1.12)}
.mu-drum .kk b{font:900 12px Manrope,sans-serif;color:#8f1d22;letter-spacing:.08em}
/* steel drum */
.mu-pan{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 30%,#e7f4f5,#c9e2e5);touch-action:none}
.mu-pan svg{touch-action:none}
.mu-pan .nz{transition:filter .06s}.mu-pan .nz.dn{filter:brightness(1.25) drop-shadow(0 0 6px #fff)}
/* harp */
.mu-hp{position:absolute;inset:0;background:linear-gradient(#f8f2e6,#efe3cc);overflow:hidden}
.mu-hstr{position:absolute;top:0;bottom:0;display:flex;justify-content:center}
.mu-hstr i{position:absolute;width:3px;border-radius:2px;background:linear-gradient(90deg,#d8c79f,#fff6e0,#c8b48a);box-shadow:1px 0 2px rgba(0,0,0,.2)}
.mu-hstr.r i{background:linear-gradient(90deg,#9b1f1b,#e8574f,#9b1f1b)}.mu-hstr.b i{background:linear-gradient(90deg,#1d3f8f,#5f8ae8,#1d3f8f)}
.mu-hstr b{position:absolute;bottom:6px;font:800 12px Manrope,sans-serif;color:#7a5a33}
.mu-hstr.dn i{animation:muVibX .3s linear}
@keyframes muVibX{0%,100%{transform:translateX(0)}25%{transform:translateX(-2px)}75%{transform:translateX(2px)}}
.mu-hp .col{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#9a6a1f,#e8c46a 45%,#b8862e);border-radius:0 10px 10px 0}
.mu-hp .sb{position:absolute;left:0;right:0;bottom:0;background:linear-gradient(#a8652e,#7a4419);transform-origin:left bottom}
.mu-hp svg.neck{position:absolute;left:0;top:0;width:100%;pointer-events:none}
/* flute */
.mu-fl{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%,#f3f8f9,#dde9eb);display:flex;align-items:center;justify-content:center}
.mu-tube{position:absolute;background:linear-gradient(#f6f8f8,#c9d0d2 45%,#9aa4a6 55%,#e3e8e9);border-radius:22px;box-shadow:0 6px 16px rgba(0,0,0,.18)}
.mu-fl.v .mu-tube{background:linear-gradient(90deg,#f6f8f8,#c9d0d2 45%,#9aa4a6 55%,#e3e8e9)}
.mu-fz{position:absolute;display:flex;align-items:center;justify-content:center;touch-action:none}
.mu-fk{border-radius:50%;background:radial-gradient(circle at 40% 35%,#ffffff,#d5dbdc 55%,#9aa4a6);box-shadow:0 0 0 3px #8a9496,0 4px 8px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;font:800 16px Manrope,sans-serif;color:#4b5759;pointer-events:none}
.mu-fz.dn .mu-fk{background:radial-gradient(circle at 40% 35%,#d9eef0,#80c6ce 60%,#017785);color:#fff}
.mu-emb{position:absolute;border-radius:50%;background:#3d4547;box-shadow:0 0 0 6px #d5dbdc}
/* violin */
.mu-vn{position:absolute;inset:0;background:linear-gradient(#5e2c10,#8a3f17 30%,#a8521f 60%,#7a3612);display:flex;justify-content:center;overflow:hidden}
.mu-fb{position:absolute;top:0;bottom:0;background:linear-gradient(90deg,#120c09,#2a1f19 50%,#120c09);box-shadow:0 0 18px rgba(0,0,0,.5);display:flex}
.mu-vs{position:relative;flex:1;display:flex;flex-direction:column;touch-action:none}
.mu-vs::before{content:'';position:absolute;top:0;bottom:0;left:50%;transform:translateX(-50%);background:linear-gradient(90deg,#8a7a5c,#f2e6c8,#8a7a5c);z-index:1;pointer-events:none}
.mu-vs.s0::before{width:5px}.mu-vs.s1::before{width:4px}.mu-vs.s2::before{width:3px}.mu-vs.s3::before{width:2px}
.mu-vc{flex:1;position:relative;display:flex;align-items:center;justify-content:center;border-bottom:1px solid rgba(255,255,255,.07)}
.mu-vc b{position:relative;z-index:2;width:46px;height:46px;border-radius:23px;display:flex;align-items:center;justify-content:center;font:800 15px Manrope,sans-serif;color:#fff8e6;background:rgba(255,255,255,.16);box-shadow:0 0 0 1px rgba(255,255,255,.12)}
.mu-vc.o b{background:transparent;border:2px solid rgba(242,230,200,.35)}
.mu-vc.dn b{background:#017785;color:#fff;box-shadow:0 0 14px #3fa9b5}
.mu-vn .nut{position:absolute;left:0;right:0;top:0;height:10px;background:#e8dcc0}
.mu-vn .fh{position:absolute;width:22px;bottom:12%;height:90px;border:4px solid #2a1208;border-left:0;border-right:0;border-radius:50%;opacity:.7}
/* pads row (games) */
.mu-pads{display:flex;gap:5px;padding:6px 8px 10px;background:#1b2224;touch-action:none}
.mu-pad{position:relative;flex:1;min-width:0;border:0;padding:0;border-radius:10px;display:flex;align-items:flex-end;justify-content:center;font:800 15px Manrope,sans-serif;touch-action:none;transition:transform .05s,filter .05s}
.mu-pad b{pointer-events:none;margin-bottom:10px;z-index:2}
.mu-pad.dn{transform:translateY(3px);filter:brightness(1.18)}
.mu-pad.lit::after{content:'';position:absolute;inset:-3px;border-radius:12px;box-shadow:0 0 0 4px #fff,0 0 18px 6px rgba(255,255,255,.75);pointer-events:none;z-index:3}
.mu-pad.ok::after{content:'';position:absolute;inset:-3px;border-radius:12px;box-shadow:0 0 0 4px #3fd17a,0 0 16px 5px rgba(63,209,122,.8);z-index:3}
.mu-pad.bad::after{content:'';position:absolute;inset:-3px;border-radius:12px;box-shadow:0 0 0 4px #ff5a5f,0 0 16px 5px rgba(255,90,95,.8);z-index:3}
.mu-pad.ip-piano{background:linear-gradient(#fdfdfc,#eceeea);color:#4b5759;box-shadow:inset 0 -6px 0 #cfd3cd;border-radius:0 0 10px 10px}
.mu-pad.ip-piano.sh{background:linear-gradient(90deg,#0b0e0f,#2b3234 45%,#0b0e0f);color:#d5dcdd;box-shadow:inset 0 -6px 0 #3a4244}
.mu-pad.ip-xylo{background:linear-gradient(#b06c3d,#8a4f27);color:#f6e7d2;box-shadow:inset 0 2px 0 rgba(255,255,255,.2)}
.mu-pad.ip-guitar{background:linear-gradient(90deg,#3a2414,#4d311b);color:#efe6d6;border-top:5px solid #c9ced0;border-radius:4px}
.mu-pad.ip-guitar::before{content:'';position:absolute;top:0;bottom:0;left:50%;width:3px;transform:translateX(-50%);background:linear-gradient(90deg,#8a7a5c,#f2e6c8,#8a7a5c)}
.mu-pad.ip-steel{background:radial-gradient(circle at 45% 35%,#fbfcfc,#c4cbcd 60%,#8a9496);color:#38403f;border-radius:50% 50% 40% 40%}
.mu-pad.ip-harp{background:linear-gradient(#f6eedd,#e8d8b8);color:#7a5a33}
.mu-pad.ip-harp::before{content:'';position:absolute;top:4px;bottom:34px;left:50%;width:3px;transform:translateX(-50%);background:linear-gradient(90deg,#d8c79f,#fff6e0,#c8b48a)}
.mu-pad.ip-harp.hc::before{background:#c8322e}.mu-pad.ip-harp.hf::before{background:#2e5fc8}
.mu-pad.ip-flute{background:linear-gradient(#f6f8f8,#c9d0d2 45%,#9aa4a6 55%,#e3e8e9);color:#4b5759;border-radius:16px}
.mu-pad.ip-flute::before{content:'';position:absolute;top:22%;left:50%;width:34px;height:34px;max-width:70%;transform:translateX(-50%);border-radius:50%;background:radial-gradient(circle at 40% 35%,#fff,#d5dbdc 55%,#9aa4a6);box-shadow:0 0 0 3px #8a9496}
.mu-pad.ip-violin{background:linear-gradient(90deg,#120c09,#2a1f19 50%,#120c09);color:#f2e6c8;border-radius:4px}
.mu-pad.ip-violin::before{content:'';position:absolute;top:0;bottom:0;left:50%;width:3px;transform:translateX(-50%);background:linear-gradient(90deg,#8a7a5c,#f2e6c8,#8a7a5c)}
.mu-pad.ip-drums{background:radial-gradient(circle at 40% 35%,#fff,#efece4 55%,#d9d4c8 70%);color:#5a1013;border-radius:50%/42%;box-shadow:0 0 0 4px #c9d0d2,0 0 0 7px #8f1d22}
.mu-pad.ip-drums.cy{background:repeating-radial-gradient(circle,#e8c15a 0,#d4a43a 3px,#c8962e 5px,#e2b84e 7px);color:#3a2a08;box-shadow:0 0 0 2px #8a6a1e}
.mu-pad .nb{position:absolute;top:6px;left:50%;transform:translateX(-50%);width:12px;height:12px;border-radius:6px;z-index:2}
/* falling notes */
.mu-play{position:relative;flex:1;min-height:0;background:#0f1516}
.mu-play canvas{position:absolute;inset:0;width:100%;height:100%}
.mu-judge{position:absolute;left:0;right:0;top:38%;text-align:center;font:900 30px Manrope,sans-serif;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.6);pointer-events:none;opacity:0;transition:opacity .15s}
.mu-judge.show{opacity:1}
.mu-cnt{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:900 96px Manrope,sans-serif;color:#fff;pointer-events:none;text-shadow:0 4px 20px rgba(1,119,133,.9)}
.mu-prog{height:6px;background:#e3eeef}.mu-prog i{display:block;height:100%;width:0;background:#017785;transition:width .2s}
/* start screens */
.mu-start{position:absolute;inset:0;z-index:20;overflow-y:auto;overflow-x:hidden;background:linear-gradient(165deg,#f6fbfb,#e3f1f2);padding:16px 14px 24px;touch-action:pan-y}
.mu-si{max-width:760px;margin:0 auto;display:flex;flex-direction:column;align-items:center;gap:12px}
.mu-si img.lg{width:116px;height:auto}
.mu-si h3{font-family:Gilda,Georgia,serif;font-weight:400;font-size:34px;margin:0;color:#014b54;text-align:center;line-height:1.1}
.mu-si p.d{margin:0;text-align:center;color:#4b5759;font-size:15px;max-width:560px;line-height:1.4}
.mu-modes{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}
.mu-mode{height:42px;padding:0 14px;border-radius:21px;border:1.5px solid #b3dde2;background:#fff;color:#014b54;font:700 14px Manrope,sans-serif;display:inline-flex;align-items:center;text-decoration:none}
.mu-mode.on{background:#017785;color:#fff;border-color:#017785}
.mu-h{font:800 13px Manrope,sans-serif;color:#01606b;text-transform:uppercase;letter-spacing:.08em;margin:6px 0 -4px;align-self:flex-start}
.mu-ipick{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:8px;width:100%}
.mu-ipick button{height:86px;border-radius:16px;border:2px solid #e3eeef;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font:700 12px Manrope,sans-serif;color:#4b5759}
.mu-ipick button svg{width:44px;height:44px}.mu-ipick button.on{border-color:#017785;background:#eef7f8;color:#014b54}
.mu-songs{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px;width:100%}
.mu-song{position:relative;display:flex;align-items:center;gap:10px;min-height:74px;border-radius:16px;border:1.5px solid #d9eef0;background:#fff;padding:8px 8px 8px 12px;text-align:left}
.mu-song .tx{flex:1;min-width:0}.mu-song .tx b{display:block;font:800 15px Manrope,sans-serif;color:#0d1517;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mu-song .tx span{font-size:12.5px;color:#4b5759}
.mu-song .lv{display:flex;gap:3px;margin-top:3px}.mu-song .lv i{width:8px;height:8px;border-radius:4px;background:#d5dcdd}.mu-song .lv i.f{background:#017785}
.mu-song .st{font:800 12px Manrope,sans-serif;color:#f2a93b;white-space:nowrap}
.mu-song .ls{width:48px;height:48px;border-radius:14px;border:0;background:#eef7f8;color:#017785;display:flex;align-items:center;justify-content:center;flex:none}
.mu-song .ls svg{width:24px;height:24px}.mu-song .ls.on{background:#017785;color:#fff}
.mu-go{height:64px;min-width:220px;padding:0 28px;border-radius:32px;border:0;background:#017785;color:#fff;font:800 20px Manrope,sans-serif;box-shadow:0 6px 18px rgba(1,119,133,.35)}
.mu-go:active{transform:scale(.97)}
.mu-hub{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px;width:100%}
.mu-hub a{display:flex;flex-direction:column;gap:4px;padding:14px;border-radius:18px;background:#fff;border:1.5px solid #d9eef0;text-decoration:none;color:#0d1517;min-height:110px}
.mu-hub a b{font:800 16px Manrope,sans-serif;color:#014b54}.mu-hub a span{font-size:13px;color:#4b5759;line-height:1.35}
.mu-hub a em{font-style:normal;font:800 12px Manrope,sans-serif;color:#017785;margin-top:auto}
.mu-best{font:700 13px Manrope,sans-serif;color:#01606b}
/* results / sheets */
.mu-res{position:absolute;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;background:rgba(13,21,23,.55);padding:16px}
.mu-card{background:#fff;border-radius:22px;padding:22px;max-width:420px;width:100%;text-align:center;box-shadow:0 10px 40px rgba(0,0,0,.3)}
.mu-card h4{font-family:Gilda,Georgia,serif;font-weight:400;font-size:30px;margin:0 0 6px;color:#014b54}
.mu-card .big{font:900 46px Manrope,sans-serif;color:#017785;line-height:1.1}
.mu-card p{margin:6px 0;color:#4b5759}
.mu-card .row{display:flex;gap:8px;justify-content:center;margin-top:12px;flex-wrap:wrap}
.mu-btn{height:52px;padding:0 20px;border-radius:26px;border:2px solid #017785;background:#fff;color:#017785;font:800 16px Manrope,sans-serif}
.mu-btn.p{background:#017785;color:#fff}
/* echo + ear */
.mu-eq{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:14px;background:linear-gradient(#1b2224,#0f1516);color:#fff;min-height:0}
.mu-eq h5{margin:0;font:800 26px Manrope,sans-serif;text-align:center}
.mu-eq p{margin:0;color:#b3dde2;font-size:15px;text-align:center}
.mu-dots{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}.mu-dots i{width:14px;height:14px;border-radius:7px;background:#3a4446}.mu-dots i.y{background:#3fd17a}.mu-dots i.n{background:#ff5a5f}.mu-dots i.c{box-shadow:0 0 0 3px #fff}
.mu-hl{display:flex;gap:12px;width:100%;max-width:560px}
.mu-hl button{flex:1;height:120px;border-radius:24px;border:0;font:900 24px Manrope,sans-serif;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}
.mu-hl button svg{width:44px;height:44px}
.mu-again{height:52px;padding:0 22px;border-radius:26px;border:2px solid #80c6ce;background:transparent;color:#fff;font:800 16px Manrope,sans-serif;display:inline-flex;align-items:center;gap:8px}
.mu-again svg{width:22px;height:22px}
.mu-lives{font:800 18px Manrope,sans-serif;color:#ff8a8e;letter-spacing:2px}
@media (max-width:520px){.mu-si h3{font-size:28px}.mu-tab{min-width:62px;height:64px;font-size:10.5px}.mu-tab svg{width:34px;height:34px}.mu-songs{grid-template-columns:1fr}.mu-pad{font-size:13px}.mu-chip{height:42px;padding:0 9px;font-size:14px}}
`;
const UI = {
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
  on: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>',
  off: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l10.5-6.5z"/></svg>',
  stop: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6.5" y="6.5" width="11" height="11" rx="2"/></svg>',
  ear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6"/></svg>',
  l: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5 8 12l7 7"/></svg>',
  r: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
  inst: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
};

// ================= Guitar (id guitar, music2-20261108) =================
const GT_OPEN = [40, 45, 50, 55, 59, 64];
const GT_SHAPES = { C: 'x32010', D: 'xx0232', E: '022100', F: '133211', G: '320003', A: 'x02220', B: 'x24442', Bb: 'x13331',
  Am: 'x02210', Bm: 'x24432', Cm: 'x35543', Dm: 'xx0231', Em: '022000', Fm: '133111', Gm: '355333', 'F#m': '244222',
  C7: 'x32310', D7: 'xx0212', E7: '020100', G7: '320001', A7: 'x02020', B7: 'x21202', Cmaj7: 'x32000', Dsus4: 'xx0233' };
const GT_GROUPS = [['Major', ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'Bb']], ['Minor', ['Am', 'Bm', 'Cm', 'Dm', 'Em', 'Fm', 'Gm', 'F#m']], ['7th & more', ['C7', 'D7', 'E7', 'G7', 'A7', 'B7', 'Cmaj7', 'Dsus4']]];
const GT_PAT = { pop: 'D.DU.UDU', folk: 'D.D.DUDU', rock: 'DDDDDDDD', waltz: 'D.d.d.', reggae: '..U...U.' };
const GT_CSS = `.gt-ch{display:flex;gap:6px;padding:6px 8px;background:#151c1d;border-bottom:1px solid #0c1112;overflow-x:auto;scrollbar-width:none;touch-action:pan-x;flex:none}.gt-ch::-webkit-scrollbar{display:none}
.gt-ch .m2-c{min-width:56px;font-size:16px}.gt-ch .sep{flex:none;width:1px;background:#34403f;margin:4px 2px}
.gt-fb{position:absolute;inset:0;background:linear-gradient(#3a2414,#2a1a0e);overflow:hidden}
.gt-fb .fr{position:absolute;top:0;bottom:0;width:5px;background:linear-gradient(90deg,#8a9294,#eef1f1,#8a9294);z-index:1}
.gt-fb .nut{position:absolute;top:0;bottom:0;left:0;width:14px;background:linear-gradient(90deg,#d8cfb8,#f4ecd8);z-index:1}
.gt-fb .in{position:absolute;width:16px;height:16px;border-radius:8px;background:#efe6d6;margin:-8px 0 0 -8px;opacity:.85}
.gt-cell{position:absolute;display:flex;align-items:center;justify-content:center;z-index:2}
.gt-cell i{position:absolute;left:0;right:0;top:50%;background:linear-gradient(#f6f2ea,#a3967f,#5d5446);transform:translateY(-50%)}
.gt-cell b{position:relative;width:38px;height:38px;border-radius:19px;display:flex;align-items:center;justify-content:center;font:800 12px Manrope,sans-serif;color:#fff;background:rgba(1,119,133,.0);transition:background .1s}
.gt-cell.o b{width:24px;height:24px;font-size:0}.gt-cell.dn b,.gt-cell.ch b{background:#017785;box-shadow:0 0 10px rgba(47,211,227,.7)}
.gt-capo{position:absolute;top:2%;bottom:2%;width:20px;border-radius:8px;background:linear-gradient(90deg,#222,#555,#222);z-index:4}
.gt-auto{position:absolute;right:12px;bottom:12px;z-index:6;height:52px;padding:0 18px;border-radius:26px;border:0;background:rgba(1,119,133,.95);color:#fff;font:800 15px Manrope,sans-serif;box-shadow:0 4px 12px rgba(0,0,0,.35)}
.gt-auto.on{background:#b3261e}`;
export function mount(stage, ctx) {
  const S = m2shell(stage, ctx, { id: 'guitar', title: 'Guitar', sub: 'Pick a chord, then swipe the strings', css: CSS + GT_CSS,
    defaults: { tone: 'acoustic', mode: 'strum', capo: 0, chord: 'C', auto: 'off', bpm: 96, vol: 1, rev: .3, labels: 'letters' } });
  const { AU, P, save, T, body } = S;
  let r = S.row('Sound'); S.seg(r, 'tone', [['acoustic', 'Acoustic'], ['nylon', 'Nylon'], ['eclean', 'Electric'], ['erock', 'Rock']], v => { draw(); strum(); });
  r = S.row('Play'); S.seg(r, 'mode', [['strum', 'Strum chords'], ['fret', 'Fretboard']], () => draw()); S.stepper(r, 'capo', 0, 7, v => 'Capo ' + v, () => draw());
  r = S.row('Auto'); S.seg(r, 'auto', [['off', 'Off'], ['pop', 'Pop'], ['folk', 'Folk'], ['rock', 'Rock'], ['waltz', 'Waltz'], ['reggae', 'Reggae']], v => { if (v === 'off') stopAuto(); else startAuto(); }); S.slider(r, 'bpm', 50, 180, 1, v => v + ' bpm');
  r = S.row('Volume'); S.slider(r, 'vol', 0, 1.3, .05, v => Math.round(v * 100) + '%', v => AU.setVol(v)); S.namesRow && (() => { const rr = r; const s = document.createElement('span'); s.className = 'm2-lab'; s.textContent = 'Names'; rr.appendChild(s); S.seg(rr, 'labels', [['letters', 'C D E'], ['solfa', 'Do Re Mi'], ['off', 'Off']], () => draw()); })();
  body.style.display = 'flex'; body.style.flexDirection = 'column';
  body.innerHTML = `<div class="gt-ch"></div><div class="gt-surf" style="position:relative;flex:1;min-height:0"></div>`;
  const chBar = body.querySelector('.gt-ch'), surf = body.querySelector('.gt-surf');
  chBar.innerHTML = GT_GROUPS.map(([g, cs], gi) => (gi ? '<span class="sep"></span>' : '') + cs.map(c => `<button class="m2-c${c === P.chord ? ' on' : ''}" data-c="${c}">${c.replace('b', '♭').replace('#', '♯')}</button>`).join('')).join('');
  const notesOf = c => { const sh = GT_SHAPES[c] || GT_SHAPES.C; return GT_OPEN.map((o, i) => sh[i] === 'x' ? null : o + +sh[i] + P.capo); };
  const H = [];
  function pluck(i, v = .9, when = 0, rec = true) { const m = notesOf(P.chord)[i]; if (m == null) return; if (rec) S.ev('s', i, v); if (H[i]) H[i].stop(AU.now() + when); H[i] = AU.play(P.tone, m, v, when); const s = surf.querySelector(`.mu-str[data-k="${i}"]`); if (s) { T(() => { s.classList.add('dn'); T(() => s.classList.remove('dn'), 240); }, when * 1000); } }
  function strum(up, v = .85, rec = true) { if (rec) S.ev('st', up ? 1 : 0, v); for (let j = 0; j < 6; j++) { const i = up ? 5 - j : j; pluck(i, v * (j === 0 ? 1 : .92), j * .014, false); } }
  function setChord(c, rec = true) { P.chord = c; save(); if (rec) S.ev('c', c); chBar.querySelectorAll('[data-c]').forEach(b => b.classList.toggle('on', b.dataset.c === c)); labels(); }
  chBar.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { AU.unlock(); setChord(b.dataset.c); if (P.mode === 'strum' && P.auto === 'off') strum(false); });
  function labels() { if (P.mode === 'strum') surf.querySelectorAll('.mu-str').forEach((s, i) => { const m = notesOf(P.chord)[i]; s.classList.toggle('mute', m == null); s.querySelector('b').textContent = m == null ? '×' : labOf(m, P.labels); }); else { const ns = notesOf(P.chord); surf.querySelectorAll('.gt-cell').forEach(c => { const [si, f] = c.dataset.k.split(':').map(Number); c.classList.toggle('ch', ns[si] === GT_OPEN[si] + f + P.capo); }); } }
  let lastDir = 0;
  function draw() {
    surf.innerHTML = ''; const Wd = surf.clientWidth, Hd = surf.clientHeight; if (!Wd) return;
    if (P.mode === 'strum') {
      const hr = Math.min(Hd * .62, Wd * .34);
      const el = P.tone === 'eclean' || P.tone === 'erock', bodyBg = P.tone === 'erock' ? 'radial-gradient(ellipse at 60% 50%,#3a3f42,#0e1011 75%)' : P.tone === 'eclean' ? 'radial-gradient(ellipse at 60% 50%,#f0b23a,#c0391b 55%,#2a0d07 95%)' : P.tone === 'nylon' ? 'linear-gradient(90deg,#d9a86a,#e9c38c 40%,#d29c5c)' : '';
      const pu = el ? [0.52, 0.7].map(x => `<div style="position:absolute;left:${Wd * x}px;top:${Hd * .12}px;width:${Math.max(34, Wd * .07)}px;height:${Hd * .76}px;border-radius:8px;background:linear-gradient(90deg,#111,#2b2f31,#111);box-shadow:0 0 0 3px ${P.tone === 'erock' ? '#c9ced0' : '#f4f1ea'}"></div>`).join('') : `<div class="hole" style="width:${hr * 2}px;height:${hr * 2}px;left:${Wd * .6 - hr}px;top:${Hd / 2 - hr}px"></div>`;
      surf.innerHTML = `<div class="mu-gt" style="${bodyBg ? 'background:' + bodyBg : ''}"><div class="neck" style="width:${Math.round(Wd * .26)}px"></div>${pu}<div class="bridge" style="left:${Wd * .9}px"></div><div class="mu-strs" style="position:absolute;inset:0"></div></div>`;
      const neck = surf.querySelector('.neck'); let fh = ''; for (let i = 1; i <= 4; i++) fh += `<i class="fret" style="left:${i * 25 - 2}%"></i>`; fh += `<i class="dot" style="left:62.5%;top:50%"></i>`; if (P.capo) fh += `<i class="gt-capo" style="left:4%"></i>`; neck.innerHTML = fh;
      const strs = surf.querySelector('.mu-strs'), rowH = Hd / 6;
      strs.innerHTML = GT_OPEN.map((m, i) => `<div class="mu-str" data-k="${i}" style="top:${(5 - i) * rowH}px;height:${rowH}px"><i style="height:${(5.2 - i * .72).toFixed(1)}px"></i><b></b></div>`).join('');
      S.bindTouch(strs, { down: (k, el, e, slid) => { const i = +k; if (slid) { /* direction from string order */ } pluck(i); } });
    } else {
      const nf = Wd >= 700 ? 12 : 7, fw = (Wd - 14) / nf, rh = Hd / 6; let h = '<div class="gt-fb"><div class="nut"></div>';
      for (let f = 1; f <= nf; f++) h += `<i class="fr" style="left:${14 + f * fw - 2}px"></i>`;
      [3, 5, 7, 9].forEach(f => { if (f <= nf) h += `<i class="in" style="left:${14 + (f - .5) * fw}px;top:50%"></i>`; }); if (12 <= nf) { h += `<i class="in" style="left:${14 + 11.5 * fw}px;top:33%"></i><i class="in" style="left:${14 + 11.5 * fw}px;top:67%"></i>`; }
      for (let si = 0; si < 6; si++) for (let f = 0; f <= nf; f++) { const m = GT_OPEN[si] + f + P.capo, x = f === 0 ? 0 : 14 + (f - 1) * fw, w = f === 0 ? 14 + 0 : fw; h += `<div class="gt-cell${f === 0 ? ' o' : ''}" data-k="${si}:${f}" style="left:${f === 0 ? 0 : x}px;width:${f === 0 ? 30 : w}px;top:${(5 - si) * rh}px;height:${rh}px"><i style="height:${(5 - si * .65).toFixed(1)}px"></i><b>${f === 0 ? '' : labOf(m, P.labels)}</b></div>`; }
      h += '</div>'; surf.innerHTML = h;
      const fb = surf.querySelector('.gt-fb');
      S.bindTouch(fb, { hold: true, down: k => { const [si, f] = k.split(':').map(Number); const m = GT_OPEN[si] + f + P.capo; S.ev('f', si, f); if (H[si]) H[si].stop(AU.now()); H[si] = AU.play(P.tone, m, .9); } });
    }
    const ab = document.createElement('button'); ab.className = 'gt-auto' + (autoT ? ' on' : ''); ab.textContent = autoT ? '■ Stop strum' : '▶ Auto strum'; ab.onclick = () => { AU.unlock(); if (autoT) { stopAuto(); } else { if (P.auto === 'off') { P.auto = 'pop'; save(); const sg = S.set.querySelector('[data-key=auto]'); sg && sg.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === 'pop')); } startAuto(); } };
    if (P.mode === 'strum') surf.appendChild(ab);
    labels();
  }
  let autoT = 0, autoI = 0;
  function startAuto() { stopAuto(true); const go = () => { if (!S.alive()) return; const p = GT_PAT[P.auto] || GT_PAT.pop, c = p[autoI % p.length]; if (c === 'D' || c === 'd') strum(false, c === 'D' ? .9 : .6, false); else if (c === 'U') strum(true, .6, false); autoI++; autoT = setTimeout(go, 60000 / P.bpm / 2); }; autoI = 0; autoT = setTimeout(go, 10); draw(); }
  function stopAuto(quiet) { clearTimeout(autoT); autoT = 0; if (!quiet) draw(); }
  S.addRec();
  S.replay = (k, a) => { if (k === 's') pluck(a[0], a[1], 0, false); else if (k === 'st') strum(!!a[0], a[1], false); else if (k === 'c') setChord(a[0], false); else if (k === 'f') { const m = GT_OPEN[a[0]] + a[1] + P.capo; AU.play(P.tone, m, .9); const c = surf.querySelector(`.gt-cell[data-k="${a[0]}:${a[1]}"]`); if (c) { c.classList.add('dn'); T(() => c.classList.remove('dn'), 200); } } };
  S.relayout = () => draw(); S.cleanup = () => { clearTimeout(autoT); };
  S.T(draw, 20); draw();
  stage._m2 = { S, P, strum, pluck, setChord, startAuto, stopAuto, state: () => ({ tone: P.tone, mode: P.mode, chord: P.chord, capo: P.capo, auto: !!autoT, evs: S.REC.evs.length }) };
  return { destroy() { S.destroy(); } };
}

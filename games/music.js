// Music Studio (id music, music-20261108): a music game for everyone (not a toddler toy), grown from Little Piano.
// 8 instruments (piano, xylophone, guitar, drums, steel drum, harp, flute, violin), all synthesized with WebAudio (no samples),
// and 4 points games: Follow the Song (falling notes, 17 public-domain tunes, scored on timing), Echo (repeat a growing melody),
// Rhythm Drums (hit the pads on the beat over a backing groove) and Ear Trainer (higher/lower, name the note). Free play is noPoints.
// Engine for tests: stage._music. Best scores per song/mode live in localStorage rp:music:best.

// ---------------- notes ----------------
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
  function ksBuf(m, kind) {
    const k = kind + m; if (ks.has(k)) return ks.get(k);
    const sr = A.sampleRate, f = mf(m), N = Math.max(2, Math.round(sr / f - .5)), dur = kind === 'harp' ? 3.2 : 2.6, len = Math.floor(sr * dur), b = A.createBuffer(1, len, sr), y = b.getChannelData(0);
    const damp = kind === 'harp' ? .9985 : (m < 52 ? .9975 : .9962), bright = kind === 'harp' ? .35 : .55;
    let last = 0; for (let i = 0; i < N; i++) { const r = Math.random() * 2 - 1; last = last * bright + r * (1 - bright); y[i] = kind === 'harp' ? Math.sin(2 * Math.PI * i / N) * .6 + last * .55 : last; }
    for (let i = N; i < len; i++) y[i] = damp * .5 * (y[i - N] + y[i - N - 1 < 0 ? 0 : i - N - 1]);
    let mx = 0; for (let i = 0; i < len; i++) mx = Math.max(mx, Math.abs(y[i])); if (mx > 0) for (let i = 0; i < len; i++) y[i] /= mx;
    const rate = f / (sr / (N + .5)); const r = { b, rate }; ks.set(k, r); return r;
  }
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
    xylo(m, t, v) {
      const f = mf(m + 12), g = bus(1, .14), a = A.createGain(); a.connect(g); env(a, t, .4 * v, .002, .55);
      const b = A.createGain(); b.connect(g); env(b, t, .1 * v, .002, .12);
      osc('sine', f, t, a).stop(t + .7); osc('sine', f * 3, t, b).stop(t + .2); osc('sine', f * 4.1, t, b).stop(t + .2);
      noise(t, .02, .1 * v, 'bandpass', 3200, 1.5, g); return { stop() { } };
    },
    steel(m, t, v) {
      const f = mf(m), g = bus(1, .22), p = [[1, .34, 1.5], [2, .2, 1], [3.005, .12, .6], [4.02, .05, .35]];
      for (const [r, a_, d] of p) { const a = A.createGain(); a.connect(g); env(a, t, a_ * v, .004, d); const o = osc('sine', f * r * 1.012, t, a); o.frequency.exponentialRampToValueAtTime(f * r, t + .04); o.stop(t + d + .1); }
      noise(t, .02, .05 * v, 'highpass', 3000, .7, g); return { stop() { } };
    },
    pluck(kind) {
      return (m, t, v) => {
        const k = ksBuf(m, kind), s = A.createBufferSource(); s.buffer = k.b; s.playbackRate.value = k.rate;
        const g = bus(1, kind === 'harp' ? .34 : .18), a = A.createGain(); a.gain.value = (kind === 'harp' ? .42 : .5) * v;
        if (kind === 'guitar') { const pk = A.createBiquadFilter(); pk.type = 'peaking'; pk.frequency.value = 220; pk.gain.value = 5; pk.Q.value = 1; s.connect(pk); pk.connect(a); } else s.connect(a);
        a.connect(g); s.start(t); return { stop(tt) { stopAll([a], Math.max(tt, t + .03), .12); } };
      };
    },
    flute(m, t, v) {
      const f = mf(m), g = bus(1, .3), a = A.createGain(); a.connect(g); a.gain.setValueAtTime(.0001, t); a.gain.exponentialRampToValueAtTime(.26 * v, t + .07); a.gain.exponentialRampToValueAtTime(.2 * v, t + .3);
      const lfo = A.createOscillator(), ld = A.createGain(); lfo.frequency.value = 5; ld.gain.setValueAtTime(0, t); ld.gain.linearRampToValueAtTime(f * .006, t + .45); lfo.connect(ld); lfo.start(t);
      const o1 = osc('sine', f, t, a); ld.connect(o1.frequency); const h = A.createGain(); h.gain.value = .14; h.connect(a); const o2 = osc('sine', f * 2, t, h); const h3 = A.createGain(); h3.gain.value = .05; h3.connect(a); const o3 = osc('triangle', f * 3, t, h3);
      const br = A.createBufferSource(); br.buffer = nb(); br.loop = true; const bf = A.createBiquadFilter(); bf.type = 'bandpass'; bf.frequency.value = f * 2; bf.Q.value = 3; const bg = A.createGain(); bg.gain.setValueAtTime(.0001, t); bg.gain.exponentialRampToValueAtTime(.05 * v, t + .03); bg.gain.exponentialRampToValueAtTime(.012 * v, t + .2); br.connect(bf); bf.connect(bg); bg.connect(g); br.start(t);
      const all = [o1, o2, o3, lfo, br]; let done = false;
      const stop = tt => { if (done) return; done = true; const s = Math.max(tt, t + .08); stopAll([a, bg], s, .12); all.forEach(x => { try { x.stop(s + .2); } catch (e) { } }); };
      setTimeout(() => stop(now()), 6000); return { stop };
    },
    violin(m, t, v) {
      const f = mf(m), g = bus(1, .3), body = A.createBiquadFilter(); body.type = 'lowpass'; body.frequency.value = 3600; body.Q.value = .7;
      const p1 = A.createBiquadFilter(); p1.type = 'peaking'; p1.frequency.value = 480; p1.gain.value = 6; p1.Q.value = 1.2; const p2 = A.createBiquadFilter(); p2.type = 'peaking'; p2.frequency.value = 2800; p2.gain.value = 5; p2.Q.value = 1;
      const a = A.createGain(); a.connect(body); body.connect(p1); p1.connect(p2); p2.connect(g);
      a.gain.setValueAtTime(.0001, t); a.gain.exponentialRampToValueAtTime(.11 * v, t + .1); a.gain.linearRampToValueAtTime(.09 * v, t + .35);
      const lfo = A.createOscillator(), ld = A.createGain(); lfo.frequency.value = 5.6; ld.gain.setValueAtTime(0, t); ld.gain.linearRampToValueAtTime(f * .008, t + .5); lfo.connect(ld); lfo.start(t);
      const o1 = osc('sawtooth', f, t, a, -4), o2 = osc('sawtooth', f, t, a, 5); ld.connect(o1.frequency); ld.connect(o2.frequency);
      const bw = noise(t, .12, .03 * v, 'bandpass', 1800, 1, g);
      const all = [o1, o2, lfo]; let done = false;
      const stop = tt => { if (done) return; done = true; const s = Math.max(tt, t + .1); stopAll([a], s, .22); all.forEach(x => { try { x.stop(s + .3); } catch (e) { } }); };
      setTimeout(() => stop(now()), 6000); return { stop };
    },
  };
  VOICE.guitar = VOICE.pluck('guitar'); VOICE.harp = VOICE.pluck('harp');
  function drum(name, t, v = 1) {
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
  function play(inst, m, v = 1, when = 0) { if (muted) return { stop() { } }; const a = init(); if (!a) return { stop() { } }; const t = Math.max(a.currentTime, a.currentTime + when); return (VOICE[inst] || VOICE.piano)(m, t, v); }
  function hit(name, v = 1, when = 0) { if (muted) return; const a = init(); if (!a) return; drum(name, Math.max(a.currentTime, a.currentTime + when), v); }
  function tick(when, acc) { if (muted) return; const a = init(); if (!a) return; const t = a.currentTime + when, g = bus(1, 0), e = A.createGain(); e.connect(g); env(e, t, acc ? .16 : .09, .001, .05); osc('square', acc ? 1760 : 1320, t, e).stop(t + .08); }
  function bass(m, when, d, v = 1) { if (muted) return; const a = init(); if (!a) return; const t = a.currentTime + when, g = bus(1, .05), lp = A.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 600; lp.connect(g); const e = A.createGain(); e.connect(lp); env(e, t, .45 * v, .01, d); osc('triangle', mf(m), t, e).stop(t + d + .1); osc('sine', mf(m), t, e).stop(t + d + .1); }
  function pad(ms, when, d, v = 1) { if (muted) return; const a = init(); if (!a) return; const t = a.currentTime + when, g = bus(1, .4); for (const m of ms) { const e = A.createGain(); e.connect(g); e.gain.setValueAtTime(.0001, t); e.gain.exponentialRampToValueAtTime(.035 * v, t + .12); e.gain.exponentialRampToValueAtTime(.0001, t + d); osc('triangle', mf(m), t, e, -6).stop(t + d + .1); osc('sine', mf(m), t, e, 6).stop(t + d + .1); } }
  function chime() { [0, 4, 7, 12].forEach((s, i) => play('xylo', 72 + s, .7, i * .08)); }
  function buzz() { if (muted) return; const a = init(); if (!a) return; const t = a.currentTime, g = bus(1, 0), e = A.createGain(); e.connect(g); env(e, t, .08, .005, .25); osc('sawtooth', 110, t, e).stop(t + .3); }
  return { init, unlock, now, play, hit, tick, bass, pad, chime, buzz, get ready() { return !!A && A.state === 'running'; }, get muted() { return muted; }, set muted(x) { muted = !!x; localStorage.setItem('rp:music:mute', muted ? '1' : '0'); } };
}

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

// ---------------- the game ----------------
export function mount(stage, ctx) {
  const V = ctx.variant || {}, MODE = V.mode || 'free', DIFF = V.diff || 'medium';
  const AU = makeAudio(); let alive = true;
  const timers = new Set(); const T = (f, ms) => { const id = setTimeout(() => { timers.delete(id); if (alive) f(); }, ms); timers.add(id); return id; };
  const offs = []; const on = (el, ev, f, o) => { el.addEventListener(ev, f, o); offs.push(() => el.removeEventListener(ev, f, o)); };
  let BEST = {}; try { BEST = JSON.parse(localStorage.getItem('rp:music:best') || '{}') || {}; } catch (e) { BEST = {}; }
  const saveBest = (k, v) => { if (!(BEST[k] >= v)) { BEST[k] = v; try { localStorage.setItem('rp:music:best', JSON.stringify(BEST)); } catch (e) { } } return BEST[k]; };
  let INSTR = localStorage.getItem('rp:music:inst') || 'piano'; if (!MELODIC.some(i => i.id === INSTR)) INSTR = 'piano';
  const MODES = { free: 'Free play', song: 'Follow the Song', echo: 'Echo', drums: 'Rhythm Drums', ear: 'Ear Trainer' };
  const DN = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
  stage.innerHTML = `<style>${CSS}</style><div class="mu"><div class="mu-top"><div class="mu-ttl"><b>${MODE === 'free' ? 'Free play' : MODES[MODE] + ' · ' + DN[DIFF]}</b><span class="mu-sub2">${MODE === 'free' ? 'Tap an instrument, then play' : 'Music Studio'}</span></div><div class="mu-score"></div><button class="mu-ib" data-k="mute" aria-label="Sound on or off">${AU.muted ? UI.off : UI.on}</button></div><div class="mu-prog"><i></i></div><div class="mu-body"></div></div>`;
  const root = stage.querySelector('.mu'), body = root.querySelector('.mu-body'), scoreEl = root.querySelector('.mu-score'), subEl = root.querySelector('.mu-sub2'), progEl = root.querySelector('.mu-prog i');
  stage.style.touchAction = 'none';
  on(root, 'pointerdown', () => AU.unlock(), true); on(root, 'touchend', () => AU.unlock(), true);
  on(root, 'touchmove', e => { if (!e.target.closest('.mu-start,.mu-tabs')) e.preventDefault(); }, { passive: false });
  on(root, 'gesturestart', e => e.preventDefault());
  const mb = root.querySelector('[data-k=mute]'); mb.onclick = () => { AU.muted = !AU.muted; mb.innerHTML = AU.muted ? UI.off : UI.on; };
  const setScore = t => { scoreEl.textContent = t == null ? '' : t; };
  const setSub = t => { subEl.textContent = t; };
  const setProg = f => { progEl.style.width = Math.max(0, Math.min(1, f)) * 100 + '%'; };
  // fill the screen below the header, above the phone tab bar
  const tabH = () => { const t = document.querySelector('.tabbar'); if (!t) return 0; const r = t.getBoundingClientRect(); return r.height && getComputedStyle(t).display !== 'none' && r.top < window.innerHeight ? window.innerHeight - r.top : 0; };
  const hdH = () => { const t = document.querySelector('header.top'); if (!t) return 0; const cs = getComputedStyle(t); return cs.position === 'sticky' || cs.position === 'fixed' ? t.getBoundingClientRect().height : 0; };
  let lastH = 0, TALL = false;
  function fit() {
    const vh = window.innerHeight, top = root.getBoundingClientRect().top + (window.scrollY || 0), tb = tabH();
    let h = vh - top - tb - 10; TALL = false; if (h < 540) { h = vh - tb - hdH() - 8; TALL = true; }
    h = Math.max(440, Math.min(1000, h)); if (Math.abs(h - lastH) > 2) { lastH = h; root.style.height = h + 'px'; return true; } return false;
  }
  let onResize = null, rt = 0; on(window, 'resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (!alive) return; fit(); onResize && onResize(); }, 80); });
  fit();
  function scrollIn() { const r = root.getBoundingClientRect(), tb = tabH(); if (r.bottom > window.innerHeight - tb + 4 || r.top < hdH()) { const y = r.top + window.scrollY - hdH() - 4; window.scrollTo(0, Math.max(0, y)); } }

  // multi-touch play surface: press, slide across keys/strings (glissando), release. Fires on pointerdown (touchstart), never on click.
  function bindTouch(el, o) {
    const act = new Map();
    const pick = e => { const t = document.elementFromPoint(e.clientX, e.clientY); if (!t || !el.contains(t)) return null; const k = t.closest('[data-k]'); return k && el.contains(k) ? k : null; };
    const dn = (k, e, sl) => { k.classList.add('dn'); return o.down(k.dataset.k, k, e, sl); };
    const upk = (a, keep) => { if (!a.k) return; const k = a.k; if (o.hold) k.classList.remove('dn'); else setTimeout(() => k.classList.remove('dn'), 120); if (o.up) o.up(k.dataset.k, a.h, k); };
    el.addEventListener('pointerdown', e => { e.preventDefault(); AU.unlock(); try { e.target.releasePointerCapture && e.target.releasePointerCapture(e.pointerId); } catch (x) { } const k = pick(e); const a = { k, h: null }; act.set(e.pointerId, a); if (k) a.h = dn(k, e, false); });
    el.addEventListener('pointermove', e => { const a = act.get(e.pointerId); if (!a || o.slide === false) return; const k = pick(e); if (k === a.k) return; upk(a); a.k = k; a.h = k ? dn(k, e, true) : null; });
    const end = e => { const a = act.get(e.pointerId); if (!a) return; act.delete(e.pointerId); upk(a); };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end); el.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') end(e); });
  }

  // ================= FREE PLAY =================
  function freePlay() {
    setScore(null); setProg(0); root.querySelector('.mu-prog').style.display = 'none';
    const cur = localStorage.getItem('rp:music:free') || 'piano';
    body.innerHTML = `<div class="mu-tabs">${INST.map(i => `<button class="mu-tab" data-i="${i.id}" aria-label="${i.name}">${ICON[i.id]}<span>${i.name}</span></button>`).join('')}</div><div class="mu-sub"></div><div class="mu-surf"></div>`;
    const tabs = body.querySelector('.mu-tabs'), sub = body.querySelector('.mu-sub'), surf = body.querySelector('.mu-surf');
    tabs.querySelectorAll('.mu-tab').forEach(b => b.onclick = () => { AU.unlock(); show(b.dataset.i); if (TALL) scrollIn(); });
    let curId = null;
    function show(id) {
      curId = id; localStorage.setItem('rp:music:free', id);
      tabs.querySelectorAll('.mu-tab').forEach(b => b.classList.toggle('on', b.dataset.i === id));
      const tb = tabs.querySelector(`[data-i="${id}"]`); if (tb && tb.scrollIntoView) { const l = tb.offsetLeft - tabs.clientWidth / 2 + tb.offsetWidth / 2; tabs.scrollTo ? tabs.scrollTo({ left: l, behavior: 'smooth' }) : (tabs.scrollLeft = l); }
      sub.innerHTML = ''; surf.innerHTML = ''; const box = document.createElement('div'); box.style.cssText = 'position:absolute;inset:0'; surf.appendChild(box);
      setSub(INST.find(i => i.id === id).name + ' · ' + ({ piano: 'tap or slide along the keys', xylo: 'tap the bars, slide for a run', guitar: 'pick a chord, swipe across the strings', drums: 'tap the drums, use both hands', steel: 'tap the notes on the pan', harp: 'slide a finger across the strings', flute: 'hold a key to blow a note', violin: 'hold a spot to bow, slide to change note' })[id]);
      SURF[id](box, sub);
    }
    onResize = () => { if (curId) show(curId); };
    show(INST.some(i => i.id === cur) ? cur : 'piano');
  }
  const hold = (inst) => ({ hold: true, down: k => AU.play(inst, +k, .95), up: (k, h) => h && h.stop(AU.now()) });
  const SURF = {
    piano(box, sub) {
      const notes = []; for (let m = 48; m <= 84; m++) notes.push(m);
      const whites = notes.filter(m => !sharp(m)), W = box.clientWidth - 24, nVis = W >= 700 ? 15 : W >= 520 ? 11 : 8, kw = Math.max(40, W / nVis);
      let off = Math.max(0, Math.min(whites.length - nVis, whites.indexOf(+(localStorage.getItem('rp:music:poff') || 60))));
      box.innerHTML = `<div class="mu-pianowrap"><div class="mu-pmap"></div><div class="mu-felt"></div><div class="mu-keys"><div class="mu-keyrow"></div></div></div>`;
      const row = box.querySelector('.mu-keyrow'), map = box.querySelector('.mu-pmap'), keys = box.querySelector('.mu-keys');
      let html = '', wi = 0; for (const m of notes) { if (!sharp(m)) { html += `<div class="mu-wk${nameOf(m) === 'C' ? ' c' : ''}" data-k="${m}" style="left:${wi * kw}px;width:${kw + 1}px">${nameOf(m) === 'C' ? 'C' + octOf(m) : nameOf(m)}</div>`; wi++; } else html += `<div class="mu-bk" data-k="${m}" style="left:${wi * kw - kw * .31}px;width:${kw * .62}px"></div>`; }
      row.innerHTML = html; row.style.width = whites.length * kw + 'px';
      const mw = 100 / whites.length; let mh = ''; whites.forEach((m, i) => { mh += `<i style="left:${i * mw}%;width:${mw}%"></i>`; }); wi = 0; for (const m of notes) { if (!sharp(m)) wi++; else mh += `<i class="k" style="left:${(wi - .3) * mw}%;width:${mw * .6}%"></i>`; }
      map.innerHTML = mh + `<div class="win"></div>`; const win = map.querySelector('.win');
      const lbl = document.createElement('span'); lbl.className = 'mu-hint';
      const bl = document.createElement('button'); bl.className = 'mu-chip'; bl.innerHTML = '◀ Lower'; const br = document.createElement('button'); br.className = 'mu-chip'; br.innerHTML = 'Higher ▶';
      sub.append(bl, br, lbl);
      function place() { off = Math.max(0, Math.min(whites.length - nVis, off)); row.style.transform = `translateX(${-off * kw}px)`; win.style.left = off * mw + '%'; win.style.width = nVis * mw + '%'; lbl.textContent = lab(whites[off]) + octOf(whites[off]) + ' to ' + lab(whites[Math.min(whites.length - 1, off + nVis - 1)]) + octOf(whites[Math.min(whites.length - 1, off + nVis - 1)]); localStorage.setItem('rp:music:poff', whites[off]); bl.disabled = off <= 0; br.disabled = off >= whites.length - nVis; bl.style.opacity = bl.disabled ? .4 : 1; br.style.opacity = br.disabled ? .4 : 1; }
      bl.onclick = () => { off -= nVis >= 15 ? 7 : 7; place(); }; br.onclick = () => { off += 7; place(); };
      const mapAt = e => { const r = map.getBoundingClientRect(); off = Math.round((e.clientX - r.left) / r.width * whites.length - nVis / 2); place(); };
      let md = false; map.addEventListener('pointerdown', e => { e.preventDefault(); md = true; mapAt(e); }); map.addEventListener('pointermove', e => { if (md) mapAt(e); }); map.addEventListener('pointerup', () => md = false); map.addEventListener('pointercancel', () => md = false);
      place(); bindTouch(keys, hold('piano'));
    },
    xylo(box) {
      const notes = diatonic(60, 15), Wd = box.clientWidth, Hd = box.clientHeight, horiz = Wd >= Hd * .85;
      const woods = ['#a35a2c', '#97512a', '#ab6431', '#9c5a2e', '#a65f30', '#92502a', '#ae6833'];
      box.innerHTML = `<div class="mu-xy"><div class="mu-xyin ${horiz ? 'h' : 'v'}"></div></div>`; const inn = box.querySelector('.mu-xyin');
      const n = notes.length; let h = '';
      if (horiz) { h += `<i class="mu-rail" style="left:0;right:0;top:24%;height:14px"></i><i class="mu-rail" style="left:0;right:0;bottom:24%;height:14px"></i>`; }
      else { h += `<i class="mu-rail" style="top:0;bottom:0;left:22%;width:14px"></i><i class="mu-rail" style="top:0;bottom:0;right:22%;width:14px"></i>`; }
      notes.forEach((m, i) => { const c = woods[i % woods.length], len = 98 - i * (46 / (n - 1)); const st = horiz ? `flex:1;height:${len}%` : `flex:1;width:${len}%`; h += `<div class="mu-bar" data-k="${m}" style="${st};background:linear-gradient(${horiz ? '90deg' : '180deg'},${shade(c, .12)},${c} 40%,${shade(c, -.18)})">${lab(m)}</div>`; });
      inn.innerHTML = h; bindTouch(inn, { down: k => AU.play('xylo', +k, 1) });
    },
    guitar(box, sub) {
      let chord = localStorage.getItem('rp:music:chord') || 'C'; if (!CHORDS[chord]) chord = 'C';
      sub.innerHTML = Object.keys(CHORDS).map(c => `<button class="mu-chip${c === chord ? ' on' : ''}" data-c="${c}">${c}</button>`).join('');
      const Wd = box.clientWidth, Hd = box.clientHeight, hr = Math.min(Hd * .62, Wd * .34);
      box.innerHTML = `<div class="mu-gt"><div class="neck" style="width:${Math.round(Wd * .26)}px"></div><div class="hole" style="width:${hr * 2}px;height:${hr * 2}px;left:${Wd * .6 - hr}px;top:${Hd / 2 - hr}px"></div><div class="bridge" style="left:${Wd * .9}px"></div><div class="mu-strs" style="position:absolute;inset:0"></div></div>`;
      const neck = box.querySelector('.neck'); let fh = ''; for (let i = 1; i <= 4; i++) fh += `<i class="fret" style="left:${i * 25 - 2}%"></i>`; fh += `<i class="dot" style="left:62.5%;top:50%"></i>`; neck.innerHTML = fh;
      const strs = box.querySelector('.mu-strs'); const rowH = Hd / 6;
      strs.innerHTML = GUITAR_OPEN.map((m, i) => `<div class="mu-str" data-k="${i}" style="top:${i * rowH}px;height:${rowH}px"><i style="height:${(5.2 - i * .72).toFixed(1)}px"></i><b></b></div>`).join('');
      const H = [];
      function labels() { strs.querySelectorAll('.mu-str').forEach((s, i) => { const m = CHORDS[chord][i]; s.classList.toggle('mute', m == null); s.querySelector('b').textContent = m == null ? '×' : lab(m); }); }
      function pluck(i, v = .9, when = 0) { const m = CHORDS[chord][i]; if (m == null) return; if (H[i]) H[i].stop(AU.now() + when); H[i] = AU.play('guitar', m, v, when); }
      function strum() { for (let i = 0; i < 6; i++) { pluck(i, .8, i * .016); const s = strs.children[i]; T(() => { s.classList.add('dn'); T(() => s.classList.remove('dn'), 260); }, i * 16); } }
      sub.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { AU.unlock(); chord = b.dataset.c; localStorage.setItem('rp:music:chord', chord); sub.querySelectorAll('[data-c]').forEach(x => x.classList.toggle('on', x === b)); labels(); strum(); });
      labels(); bindTouch(strs, { down: k => { pluck(+k); } });
    },
    drums(box) {
      const Wd = box.clientWidth - 24, Hd = box.clientHeight - 24; let best = null;
      for (const c of [2, 3, 4]) { const r = Math.ceil(KIT.length / c), s = Math.min(Wd / c, Hd / r - 30); if (!best || s > best.s) best = { c, r, s }; }
      box.innerHTML = `<div class="mu-kit" style="grid-template-columns:repeat(${best.c},1fr);grid-template-rows:repeat(${best.r},1fr)"></div>`; const kit = box.querySelector('.mu-kit');
      const sz = best.s - 16;
      kit.innerHTML = KIT.map(d => { const f = d.id === 'kick' ? 1 : d.cym ? .92 : d.id === 'ftom' ? .9 : d.id === 'snare' ? .86 : .78, s = Math.round(sz * f); return `<button class="mu-drum" data-k="${d.id}" aria-label="${d.name}"><span class="hd ${d.cym ? 'cy' : d.id === 'kick' ? 'kk' : 'sk'}" style="width:${s}px;height:${s}px">${d.id === 'kick' ? '<b>RELAXTAY</b>' : ''}</span><span>${d.name}</span></button>`; }).join('');
      bindTouch(kit, { slide: false, down: k => AU.hit(k, 1) });
    },
    steel(box) {
      const S = Math.min(box.clientWidth, box.clientHeight) - 16;
      const outer = diatonic(60, 8), mid = diatonic(74, 5), inner = [83, 84];
      let z = '';
      const zone = (m, cx, cy, rx, ry, rot) => `<g class="nz" data-k="${m}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${cx} ${cy})" fill="url(#muZ)" stroke="#7d888b" stroke-width="2"/><text x="${cx}" y="${cy + 6}" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="17" fill="#38403f" pointer-events="none">${lab(m)}</text></g>`;
      outer.forEach((m, i) => { const a = -Math.PI / 2 + i / 8 * Math.PI * 2, cx = 200 + Math.cos(a) * 142, cy = 200 + Math.sin(a) * 142; z += zone(m, cx, cy, 44, 32, a * 180 / Math.PI + 90); });
      mid.forEach((m, i) => { const a = -Math.PI / 2 + Math.PI / 5 + i / 5 * Math.PI * 2, cx = 200 + Math.cos(a) * 80, cy = 200 + Math.sin(a) * 80; z += zone(m, cx, cy, 30, 23, a * 180 / Math.PI + 90); });
      inner.forEach((m, i) => { z += zone(m, 200 + (i ? 18 : -18), 200, 17, 22, 0); });
      box.innerHTML = `<div class="mu-pan"><svg viewBox="0 0 400 400" width="${S}" height="${S}"><defs><radialGradient id="muP" cx=".42" cy=".35" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#c6cdd0"/><stop offset="1" stop-color="#7f8a8d"/></radialGradient><radialGradient id="muZ" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#dfe4e5"/><stop offset="1" stop-color="#a8b1b3"/></radialGradient></defs><circle cx="200" cy="200" r="197" fill="#5d6669"/><circle cx="200" cy="200" r="188" fill="url(#muP)"/><circle cx="200" cy="200" r="182" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>${z}</svg></div>`;
      bindTouch(box.querySelector('svg'), { down: k => AU.play('steel', +k, 1) });
    },
    harp(box) {
      const Wd = box.clientWidth, Hd = box.clientHeight, notes = diatonic(Wd >= 600 ? 48 : 60, Wd >= 600 ? 22 : 15), n = notes.length, colW = 30, sw = (Wd - colW - 10) / n;
      const topY = i => Hd * (.07 + .1 * Math.sin(Math.PI * (i / (n - 1)) * .9)), botY = i => Hd - 24 - (Hd * .5) * (i / (n - 1));
      let neck = `M${colW - 6} ${Hd * .04}`; for (let i = 0; i <= n; i++) { const x = colW + (i + .5) * sw; neck += ` L${x} ${topY(Math.min(n - 1, i)) - 10}`; }
      const sbx1 = colW, sby1 = Hd - 14, sbx2 = Wd - 4, sby2 = botY(n - 1) - 8;
      box.innerHTML = `<div class="mu-hp"><svg class="neck" width="${Wd}" height="${Hd}" viewBox="0 0 ${Wd} ${Hd}"><path d="${neck}" fill="none" stroke="#b8862e" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="${neck}" fill="none" stroke="#e8c46a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 -3)"/><path d="M${sbx1} ${sby1} L${sbx2} ${sby2} L${sbx2} ${sby2 + 26} L${sbx1} ${sby1 + 20}Z" fill="#8a4f1f"/><path d="M${sbx1} ${sby1} L${sbx2} ${sby2}" stroke="#c98a4a" stroke-width="4"/></svg><div class="col" style="width:${colW}px"></div><div class="mu-hs" style="position:absolute;left:${colW}px;right:0;top:0;bottom:0"></div></div>`;
      const hs = box.querySelector('.mu-hs');
      hs.innerHTML = notes.map((m, i) => { const t = topY(i), b = botY(i), nm = nameOf(m); return `<div class="mu-hstr${nm === 'C' ? ' r' : nm === 'F' ? ' b' : ''}" data-k="${m}" style="left:${i * sw}px;width:${sw}px"><i style="top:${t}px;height:${b - t}px;width:${Math.max(1.6, 3.4 - i * .09)}px"></i><b style="bottom:${Hd - b + 26}px">${lab(m)}</b></div>`; }).join('');
      bindTouch(hs, { down: k => AU.play('harp', +k, .9) });
    },
    flute(box) {
      const Wd = box.clientWidth, Hd = box.clientHeight, horiz = Wd >= Hd * .9, notes = diatonic(72, horiz ? 10 : 8), n = notes.length;
      box.innerHTML = `<div class="mu-fl ${horiz ? 'h' : 'v'}"></div>`; const fl = box.querySelector('.mu-fl');
      const L = (horiz ? Wd : Hd) - 24, thick = Math.min(horiz ? Hd * .34 : Wd * .4, 150), head = 70, step = (L - head) / n, key = Math.min(thick * .86, step - 6);
      const tube = horiz ? `left:12px;width:${L}px;top:${Hd / 2 - thick / 2}px;height:${thick}px` : `top:12px;height:${L}px;left:${Wd / 2 - thick / 2}px;width:${thick}px`;
      let h = `<div class="mu-tube" style="${tube}"></div>`;
      h += horiz ? `<i class="mu-emb" style="left:34px;top:${Hd / 2 - 10}px;width:30px;height:20px"></i>` : `<i class="mu-emb" style="top:30px;left:${Wd / 2 - 10}px;width:20px;height:30px"></i>`;
      notes.forEach((m, i) => { const p = 12 + head + i * step; h += `<div class="mu-fz" data-k="${m}" style="${horiz ? `left:${p}px;width:${step}px;top:0;bottom:0` : `top:${p}px;height:${step}px;left:0;right:0`}"><span class="mu-fk" style="width:${key}px;height:${key}px">${lab(m)}</span></div>`; });
      fl.innerHTML = h; bindTouch(fl, hold('flute'));
    },
    violin(box) {
      const Wd = box.clientWidth, fw = Math.min(Wd * .78, 440);
      box.innerHTML = `<div class="mu-vn"><i class="fh" style="left:6%"></i><i class="fh" style="right:6%"></i><div class="mu-fb" style="width:${fw}px;left:${(Wd - fw) / 2}px"><div class="nut"></div></div></div>`;
      const fb = box.querySelector('.mu-fb');
      fb.insertAdjacentHTML('beforeend', VIOLIN.map((s, si) => `<div class="mu-vs s${si}">${s.map((m, fi) => `<div class="mu-vc${fi === 0 ? ' o' : ''}" data-k="${m}"><b>${lab(m)}</b></div>`).join('')}</div>`).join(''));
      bindTouch(fb, hold('violin'));
    },
  };

  // ================= shared game pieces =================
  const vid = (mode, diff) => mode === 'free' ? 'free' : mode + ({ easy: 'easy', medium: '', hard: 'hard' }[diff]);
  const go = (mode, diff) => { location.hash = '#/g/music/' + vid(mode, diff); };
  function padRow(el, lanes, inst) {
    el.innerHTML = lanes.map((L, i) => { const m = L.m, cls = inst === 'drums' ? (L.cym ? ' cy' : '') : inst === 'piano' && m != null && sharp(m) ? ' sh' : inst === 'harp' && m != null ? (nameOf(m) === 'C' ? ' hc' : nameOf(m) === 'F' ? ' hf' : '') : '';
      const xh = inst === 'xylo' && m != null ? `height:${100 - Math.min(40, (i / Math.max(1, lanes.length - 1)) * 34)}%;align-self:flex-end;` : '';
      return `<button class="mu-pad ip-${inst}${cls}" data-k="${i}" style="${xh}" aria-label="${L.label}">${inst !== 'drums' && m != null ? `<i class="nb" style="background:${pcol(m)}"></i>` : ''}<b>${L.label}</b></button>`; }).join('');
    return [...el.children];
  }
  function bindPads(el, f, up) {
    el.addEventListener('pointerdown', e => { e.preventDefault(); AU.unlock(); const b = e.target.closest('.mu-pad'); if (!b || !el.contains(b)) return; b.classList.add('dn'); const h = f(+b.dataset.k, b); const off = () => { b.classList.remove('dn'); up && up(+b.dataset.k, h); window.removeEventListener('pointerup', off); window.removeEventListener('pointercancel', off); }; window.addEventListener('pointerup', off); window.addEventListener('pointercancel', off); });
  }
  const playLane = (inst, L, v = 1) => inst === 'drums' ? (AU.hit(L.id, v), null) : AU.play(inst, L.m, v);
  const stopH = h => { if (h && h.stop) h.stop(AU.now()); };
  function card(html, acts) {
    const r = document.createElement('div'); r.className = 'mu-res'; r.innerHTML = `<div class="mu-card">${html}<div class="row">${(acts || []).map((a, i) => `<button class="mu-btn${a.p ? ' p' : ''}" data-a="${i}">${a.t}</button>`).join('')}</div></div>`;
    root.appendChild(r); r.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { r.remove(); acts[+b.dataset.a].f(); }); return r;
  }
  const grade = a => a >= 95 ? 'S' : a >= 88 ? 'A' : a >= 78 ? 'B' : a >= 65 ? 'C' : 'D';
  const stars = a => a >= 95 ? 3 : a >= 85 ? 2 : a >= 1 ? 1 : 0;
  let ENDED = false;
  function finish(won, info) { if (ENDED) return; ENDED = true; T(() => won ? ctx.win(info) : ctx.lose(info), 1500); }
  let STOPPER = null; const stopRun = () => { if (STOPPER) { const s = STOPPER; STOPPER = null; s(); } };

  function startScreen(extra) {
    stopRun(); root.querySelector('.mu-prog').style.display = ''; setProg(0); setScore(null);
    const desc = { song: 'Notes fall toward the keys. Tap each key right as its note reaches the line. The closer to the beat, the more points.', echo: 'Relaxtay plays a short tune and the keys light up. Play it back. Each round the tune gets one note longer.', drums: 'Drum notes fall toward the pads over a backing beat. Hit each pad right on the beat, and use two hands.', ear: DIFF === 'easy' ? 'Listen to two notes and say if the second one is higher or lower.' : 'Listen to a note and find which one it is. You can hear it again as often as you like.' }[MODE];
    const goal = { song: { easy: 'Get 60% to win.', medium: 'Get 70% to win.', hard: 'Get 80% to win.' }, echo: { easy: 'Reach 6 notes. 3 tries.', medium: 'Reach 8 notes. 2 tries.', hard: 'Reach 10 notes. 1 try.' }, drums: { easy: '2 pads, slow. Get 60%.', medium: '3 pads. Get 70%.', hard: '4 pads, fast with fills. Get 75%.' }, ear: { easy: '10 questions, get 7 right.', medium: 'Notes C to G. Get 7 of 10.', hard: 'Notes C to high C, no help note. Get 7 of 10.' } }[MODE][DIFF];
    const el = document.createElement('div'); el.className = 'mu-start';
    el.innerHTML = `<div class="mu-si"><img class="lg" src="/play-preview/img/logo.png" alt="Relaxtay"><h3>Music Studio</h3>
      <div class="mu-modes">${['free', 'song', 'echo', 'drums', 'ear'].map(m => `<a class="mu-mode${m === MODE ? ' on' : ''}" href="#/g/music/${vid(m, DIFF)}">${MODES[m]}</a>`).join('')}</div>
      <div class="mu-modes">${['easy', 'medium', 'hard'].map(d => `<a class="mu-mode${d === DIFF ? ' on' : ''}" href="#/g/music/${vid(MODE, d)}">${DN[d]}</a>`).join('')}</div>
      <p class="d"><b>${MODES[MODE]}.</b> ${desc} ${goal}</p>
      ${MODE === 'drums' ? '' : `<div class="mu-h">Instrument</div><div class="mu-ipick">${MELODIC.map(i => `<button data-i="${i.id}" class="${i.id === INSTR ? 'on' : ''}">${ICON[i.id]}<span>${i.name}</span></button>`).join('')}</div>`}
      <div class="mu-x" style="width:100%;display:flex;flex-direction:column;align-items:center;gap:10px"></div></div>`;
    body.appendChild(el);
    el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { AU.unlock(); INSTR = b.dataset.i; localStorage.setItem('rp:music:inst', INSTR); el.querySelectorAll('[data-i]').forEach(x => x.classList.toggle('on', x === b)); AU.play(INSTR, 67, .8); });
    extra(el.querySelector('.mu-x'), el);
    return el;
  }

  // ---------- falling-notes engine (Follow the Song + Rhythm Drums) ----------
  function falling(o) {
    stopRun(); body.innerHTML = `<div class="mu-play"><canvas></canvas><div class="mu-judge"></div><div class="mu-cnt"></div></div><div class="mu-pads"></div>`;
    const play = body.querySelector('.mu-play'), cv = play.querySelector('canvas'), g = cv.getContext('2d'), judgeEl = play.querySelector('.mu-judge'), cntEl = play.querySelector('.mu-cnt'), padsEl = body.querySelector('.mu-pads');
    const lanes = o.lanes, inst = o.inst, pads = padRow(padsEl, lanes, inst);
    const bh = body.clientHeight; padsEl.style.height = Math.round(Math.max(96, Math.min(160, bh * .22))) + 'px';
    let Wc = 0, Hc = 0, dpr = 1; function size() { const r = play.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); Wc = r.width; Hc = r.height; cv.width = Math.round(Wc * dpr); cv.height = Math.round(Hc * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); onResize = size;
    const useA = AU.ready, clock = useA ? () => AU.now() : () => performance.now() / 1000;
    const spb = o.spb, lead = 4 * spb + .4, t0 = clock() + lead, look = o.look;
    const evs = o.events.map(e => ({ ...e, T: t0 + e.t, st: 0 }));
    const lastT = evs.length ? Math.max(...evs.map(e => e.T + (e.d || 0))) : t0;
    const W = o.win, S = { perfect: 0, great: 0, ok: 0, miss: 0, stray: 0, combo: 0, maxCombo: 0, pts: 0, sum: 0, n: evs.length };
    const bursts = []; let running = true, raf = 0, nextBeat = 0, jt = 0;
    const totalBeats = o.beats + 4;
    const sched = setInterval(() => { if (!running) return; const now = clock(); while (true) { const bt = t0 - 4 * spb + nextBeat * spb; if (bt > now + .25) break; if (nextBeat < 4) { AU.tick(Math.max(0, bt - now), nextBeat === 0); const k = nextBeat; T(() => { cntEl.textContent = 4 - k; }, Math.max(0, (bt - now) * 1000)); }
      else if (o.backing && nextBeat - 4 < o.beats) o.backing(nextBeat - 4, Math.max(0, bt - now));
      if (nextBeat === 4) T(() => { cntEl.textContent = ''; }, Math.max(0, (bt - now) * 1000)); nextBeat++; if (nextBeat > totalBeats + 2) break; } }, 40);
    function judge(txt, col) { judgeEl.textContent = txt; judgeEl.style.color = col; judgeEl.classList.add('show'); clearTimeout(jt); jt = setTimeout(() => judgeEl.classList.remove('show'), 380); }
    function press(i) {
      if (!running) return null; const now = clock(); let best = null, bd = 1e9;
      for (const e of evs) { if (e.lane !== i || e.st) continue; const d = Math.abs(e.T - now); if (d < bd) { bd = d; best = e; } if (e.T > now + W.o) break; }
      const h = playLane(inst, lanes[i], .95);
      if (best && bd <= W.o) {
        best.st = 1; const base = bd <= W.p ? 100 : bd <= W.g ? 75 : 40; best.j = base; S.sum += base; S.combo++; S.maxCombo = Math.max(S.maxCombo, S.combo);
        S.pts += Math.round(base * (1 + Math.min(S.combo, 20) * .05)); if (base === 100) S.perfect++; else if (base === 75) S.great++; else S.ok++;
        judge(base === 100 ? 'Perfect!' : base === 75 ? 'Great' : 'OK', base === 100 ? '#7cf2b0' : base === 75 ? '#b3dde2' : '#f2d27a'); bursts.push({ lane: i, t: now, c: base === 100 ? '#7cf2b0' : '#ffffff' });
      } else { S.stray++; S.combo = 0; }
      setScore(S.pts); return h;
    }
    bindPads(padsEl, i => press(i), (i, h) => { if (SUSTAIN[inst]) stopH(h); });
    function draw() {
      if (!running) return; const now = clock(); const n = lanes.length, lw = Wc / n, hitY = Hc - 4, sp = (Hc - 10) / look;
      for (const e of evs) if (!e.st && now > e.T + W.o) { e.st = -1; S.miss++; S.combo = 0; judge('Miss', '#ff8a8e'); }
      g.clearRect(0, 0, Wc, Hc);
      for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? '#141c1d' : '#101718'; g.fillRect(i * lw, 0, lw, Hc); }
      g.strokeStyle = 'rgba(255,255,255,.06)'; g.lineWidth = 1; const bOff = ((now - t0) / spb) % 1; for (let k = 0; k < look / spb + 2; k++) { const y = hitY - (k - bOff) * spb * sp; if (y < 0 || y > Hc) continue; g.beginPath(); g.moveTo(0, y); g.lineTo(Wc, y); g.stroke(); }
      for (const e of evs) {
        const dy = (e.T - now) * sp; if (dy > Hc + 40 || (e.st && now - e.T > .35)) continue; if (dy < -60 && !e.st) continue;
        const L = lanes[e.lane], x = e.lane * lw + 4, w = lw - 8, len = Math.max(20, Math.min(Hc * .45, (e.d || .3) * sp * .82)), y = hitY - dy;
        let col = o.colorOf(L); if (e.st === -1) col = '#4b5759';
        g.globalAlpha = e.st === 1 ? Math.max(0, 1 - (now - e.T) / .3) : 1; g.fillStyle = col; rr(g, x, y - len, w, len, Math.min(10, w / 2)); g.fill();
        g.fillStyle = 'rgba(255,255,255,.28)'; rr(g, x + 3, y - len + 3, w - 6, Math.min(10, len / 3), 5); g.fill();
        if (w > 26 && len > 22) { g.fillStyle = 'rgba(0,0,0,.55)'; g.font = '800 13px Manrope, sans-serif'; g.textAlign = 'center'; g.fillText(L.label, x + w / 2, y - 8); }
        g.globalAlpha = 1;
      }
      for (let i = 0; i < n; i++) { const L = lanes[i]; const near = evs.some(e => e.lane === i && !e.st && Math.abs(e.T - now) < .12); pads[i].classList.toggle('lit', near && o.glow); g.fillStyle = o.colorOf(L); g.globalAlpha = near ? 1 : .5; g.fillRect(i * lw + 2, hitY - 3, lw - 4, 5); g.globalAlpha = 1; }
      for (let k = bursts.length - 1; k >= 0; k--) { const b = bursts[k], a = (now - b.t) / .35; if (a > 1) { bursts.splice(k, 1); continue; } g.strokeStyle = b.c; g.globalAlpha = 1 - a; g.lineWidth = 4; g.beginPath(); g.arc((b.lane + .5) * lw, hitY, 10 + a * lw * .6, Math.PI, 2 * Math.PI); g.stroke(); g.globalAlpha = 1; }
      setProg((now - t0) / Math.max(1, lastT - t0));
      if (now > lastT + .9) { end(); return; }
      raf = requestAnimationFrame(draw);
    }
    function end() { if (!running) return; running = false; clearInterval(sched); cancelAnimationFrame(raf); pads.forEach(p => p.classList.remove('lit')); const acc = Math.round(100 * S.sum / Math.max(1, 100 * S.n + 25 * S.stray)); S.acc = acc; o.onEnd(S); }
    STOPPER = () => { running = false; clearInterval(sched); cancelAnimationFrame(raf); };
    raf = requestAnimationFrame(draw); scrollIn();
    API.run = { lanes, evs, t0, clock, press, S, pads, W };
  }
  function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

  const API = { mode: MODE, diff: DIFF, songs: SONGS, run: null };

  // ================= FOLLOW THE SONG =================
  const TEMPO = { easy: .75, medium: 1, hard: 1.1 }, WIN = { easy: { p: .09, g: .16, o: .26 }, medium: { p: .07, g: .13, o: .2 }, hard: { p: .05, g: .1, o: .16 } }, PASS = { easy: 60, medium: 70, hard: 80 };
  let listening = null;
  function stopListen() { if (listening) { listening.stop(); listening = null; } }
  function listen(s, btn, done) {
    stopListen(); const p = parseSong(s), spb = 60 / (s.bpm * TEMPO[DIFF]); let i = 0, alive2 = true; const hs = [];
    const step = () => { if (!alive2 || !alive) return; if (i >= p.notes.length) { done && done(); listening = null; return; } const n = p.notes[i], nx = p.notes[i + 1]; const h = AU.play(INSTR, n.m, .85); if (SUSTAIN[INSTR]) { const hh = h; T(() => stopH(hh), n.d * spb * 900); } i++; const wait = nx ? (nx.b - n.b) * spb : n.d * spb; T(step, wait * 1000); };
    listening = { stop() { alive2 = false; btn && (btn.classList.remove('on'), btn.innerHTML = UI.ear); } }; btn && (btn.classList.add('on'), btn.innerHTML = UI.stop); step();
  }
  function songMode() {
    startScreen((x) => {
      x.innerHTML = `<div class="mu-h" style="align-self:flex-start">Pick a song</div><div class="mu-songs">${SONGS.map(s => { const b = BEST['song:' + s.id + ':' + DIFF]; return `<div class="mu-song" data-s="${s.id}" role="button" tabindex="0"><div class="tx"><b>${s.name}</b><span>${s.by}</span><div class="lv">${[1, 2, 3].map(k => `<i class="${k <= s.lvl ? 'f' : ''}"></i>`).join('')}</div></div>${b ? `<span class="st">${'★'.repeat(stars(b))}${'☆'.repeat(3 - stars(b))}<br>${b}%</span>` : ''}<button class="ls" aria-label="Listen to ${s.name}">${UI.ear}</button></div>`; }).join('')}</div>`;
      x.querySelectorAll('.mu-song').forEach(c => { const s = SONGS.find(z => z.id === c.dataset.s), lb = c.querySelector('.ls');
        lb.onclick = e => { e.stopPropagation(); AU.unlock(); if (lb.classList.contains('on')) { stopListen(); return; } listen(s, lb, () => { lb.classList.remove('on'); lb.innerHTML = UI.ear; }); };
        c.onclick = () => { AU.unlock(); stopListen(); playSong(s); }; });
    });
    setSub('Pick a song and an instrument');
  }
  function playSong(s) {
    const p = parseSong(s), tempo = s.bpm * TEMPO[DIFF], spb = 60 / tempo;
    const ms = [...new Set(p.notes.map(n => n.m))].sort((a, b) => a - b);
    const lanes = ms.map(m => ({ m, label: lab(m) }));
    const events = p.notes.map(n => ({ t: n.b * spb, d: n.d * spb, lane: ms.indexOf(n.m) }));
    setSub(s.name + ' · ' + INST.find(i => i.id === INSTR).name); API.song = s.id;
    falling({ lanes, events, inst: INSTR, spb, beats: p.beats, look: DIFF === 'easy' ? 2.8 : DIFF === 'hard' ? 1.9 : 2.3, win: WIN[DIFF], glow: DIFF !== 'hard', colorOf: L => pcol(L.m),
      backing: (b, when) => { if (b % 2 === 0 || DIFF === 'easy') AU.tick(when, false); },
      onEnd: S => {
        const k = 'song:' + s.id + ':' + DIFF, best = saveBest(k, S.acc), won = S.acc >= PASS[DIFF];
        const line = `${S.perfect} perfect, ${S.great} great, ${S.ok} OK, ${S.miss} missed. Best combo ${S.maxCombo}.`;
        card(`<h4>${won ? 'Bravo!' : 'Almost!'}</h4><div class="big">${S.acc}%</div><p>Grade ${grade(S.acc)} · ${'★'.repeat(stars(S.acc))}${'☆'.repeat(3 - stars(S.acc))}</p><p>${line}</p><p class="mu-best">Your best on ${s.name}: ${best}%</p>`, won ? [] : [{ t: 'Try again', p: 1, f: () => playSong(s) }, { t: 'Songs', f: () => songMode() }]);
        if (won) finish(true, { text: `${s.name}: ${S.acc}% (grade ${grade(S.acc)}). ${line}`, score: S.pts });
        else { setSub(`Get ${PASS[DIFF]}% to win`); ctx.status(`${S.acc}%: you need ${PASS[DIFF]}% to win. Tap Try again.`); }
      } });
    ctx.status(`${s.name}: tap each key as its note reaches the line.`);
  }

  // ================= RHYTHM DRUMS =================
  function drumsMode() {
    startScreen(x => { const b = BEST['drums:' + DIFF]; x.innerHTML = `${b ? `<p class="mu-best">Your best: ${b}%</p>` : ''}<button class="mu-go">Start the beat</button>`; x.querySelector('.mu-go').onclick = () => { AU.unlock(); drumsRun(); }; });
    setSub('Hit the pads on the beat');
  }
  function drumPattern() {
    const ev = [], bars = DIFF === 'hard' ? 14 : 12, L = DIFF === 'easy' ? ['kick', 'snare'] : DIFF === 'medium' ? ['kick', 'snare', 'hat'] : ['kick', 'snare', 'hat', 'tom1'];
    const ix = id => L.indexOf(id), add = (b, id) => ev.push({ b, lane: ix(id) });
    for (let bar = 0; bar < bars; bar++) { const o = bar * 4;
      if (DIFF === 'easy') { if (bar < 4) { add(o, 'kick'); add(o + 2, 'snare'); } else { add(o, 'kick'); add(o + 1, 'snare'); add(o + 2, 'kick'); add(o + 3, 'snare'); } }
      else if (DIFF === 'medium') { add(o, 'kick'); add(o + .5, 'hat'); add(o + 1, 'snare'); add(o + 1.5, 'hat'); add(o + 2, 'kick'); add(o + 2.5, 'hat'); add(o + 3, 'snare'); add(o + 3.5, 'hat'); if (bar % 4 === 3) { ev.pop(); add(o + 3.5, 'kick'); } }
      else { const fill = bar % 4 === 3; add(o, 'kick'); add(o, 'hat'); add(o + .5, 'hat'); add(o + 1, 'snare'); add(o + 1.5, 'hat'); add(o + 1.5, 'kick'); add(o + 2, 'kick'); add(o + 2, 'hat');
        if (fill) { add(o + 2.5, 'snare'); add(o + 3, 'tom1'); add(o + 3.25, 'tom1'); add(o + 3.5, 'snare'); add(o + 3.75, 'snare'); } else { add(o + 2.5, 'hat'); add(o + 3, 'snare'); add(o + 3.5, 'hat'); } } }
    return { ev: ev.sort((a, b) => a.b - b.b), bars, L };
  }
  function drumsRun() {
    const P = drumPattern(), bpm = { easy: 84, medium: 100, hard: 112 }[DIFF], spb = 60 / bpm;
    const lanes = P.L.map(id => { const d = KIT.find(k => k.id === id); return { id, label: d.name, cym: d.cym }; });
    const COL = { kick: '#e5483d', snare: '#f2a93b', hat: '#efc531', tom1: '#3aa66b' };
    const prog = [[48, [60, 64, 67]], [45, [57, 60, 64]], [41, [57, 60, 65]], [43, [59, 62, 67]]];
    setSub('Rhythm Drums · ' + bpm + ' beats a minute');
    falling({ lanes, events: P.ev.map(e => ({ t: e.b * spb, d: .12, lane: e.lane })), inst: 'drums', spb, beats: P.bars * 4, look: DIFF === 'hard' ? 1.7 : 2.2, win: { easy: { p: .08, g: .14, o: .22 }, medium: { p: .065, g: .12, o: .19 }, hard: { p: .055, g: .1, o: .16 } }[DIFF], glow: DIFF === 'easy', colorOf: L => COL[L.id],
      backing: (b, when) => { const ch = prog[Math.floor(b / 4) % 4]; if (b % 4 === 0) AU.pad(ch[1], when, spb * 4); if (b % 2 === 0) AU.bass(ch[0], when, spb * 1.6); else AU.bass(ch[0] + (b % 4 === 3 ? 7 : 12), when, spb * .8, .7); },
      onEnd: S => { const pass = { easy: 60, medium: 70, hard: 75 }[DIFF], best = saveBest('drums:' + DIFF, S.acc), won = S.acc >= pass, line = `${S.perfect} perfect, ${S.great} great, ${S.ok} OK, ${S.miss} missed.`;
        card(`<h4>${won ? 'Great groove!' : 'Keep drumming!'}</h4><div class="big">${S.acc}%</div><p>Grade ${grade(S.acc)}</p><p>${line}</p><p class="mu-best">Your best: ${best}%</p>`, won ? [] : [{ t: 'Try again', p: 1, f: () => drumsRun() }]);
        if (won) finish(true, { text: `Rhythm Drums: ${S.acc}% on the beat (grade ${grade(S.acc)}). ${line}`, score: S.pts }); else ctx.status(`${S.acc}%: you need ${pass}% to win. Tap Try again.`); } });
    ctx.status('Hit each pad as its note reaches the line.');
  }

  // ================= ECHO =================
  function echoMode() {
    startScreen(x => { const b = BEST['echo:' + DIFF]; x.innerHTML = `${b ? `<p class="mu-best">Your longest tune: ${b} notes</p>` : ''}<button class="mu-go">Start</button>`; x.querySelector('.mu-go').onclick = () => { AU.unlock(); echoRun(); }; });
    setSub('Listen, then play it back');
  }
  function echoRun() {
    stopRun(); const notes = { easy: [60, 64, 67, 72], medium: [60, 62, 64, 67, 69, 72], hard: diatonic(60, 8) }[DIFF], target = { easy: 6, medium: 8, hard: 10 }[DIFF];
    let lives = { easy: 3, medium: 2, hard: 1 }[DIFF]; const gap = { easy: .62, medium: .5, hard: .4 }[DIFF];
    const lanes = notes.map(m => ({ m, label: lab(m) })), seq = []; let pos = 0, state = 'listen', running = true;
    body.innerHTML = `<div class="mu-eq"><div class="mu-dots"></div><h5></h5><p></p><div class="mu-lives"></div><button class="mu-again">${UI.ear} Hear it again</button></div><div class="mu-pads"></div>`;
    const dots = body.querySelector('.mu-dots'), h5 = body.querySelector('h5'), pp = body.querySelector('.mu-eq p'), lv = body.querySelector('.mu-lives'), again = body.querySelector('.mu-again'), padsEl = body.querySelector('.mu-pads');
    padsEl.style.height = Math.round(Math.max(150, body.clientHeight * .5)) + 'px'; const pads = padRow(padsEl, lanes, INSTR);
    const grow = () => { const last = seq.length ? seq[seq.length - 1] : Math.floor(notes.length / 2); let n; do { const step = [-2, -1, -1, 1, 1, 2, 0][Math.floor(Math.random() * 7)]; n = Math.max(0, Math.min(notes.length - 1, last + step)); } while (seq.length && n === last && Math.random() < .7); seq.push(n); };
    const ui = () => { dots.innerHTML = Array.from({ length: target }, (_, i) => `<i class="${i < seq.length - (state === 'won' ? 0 : 1) ? 'y' : ''}${i === seq.length - 1 && state !== 'won' ? ' c' : ''}"></i>`).join(''); lv.textContent = '♥'.repeat(lives); setScore((seq.length - 1) * 100); setProg((seq.length - 1) / target); };
    function playSeq() { state = 'listen'; h5.textContent = 'Listen…'; pp.textContent = `Round ${seq.length} of ${target}: ${seq.length} note${seq.length > 1 ? 's' : ''}`; again.style.visibility = 'hidden'; ui();
      seq.forEach((n, i) => T(() => { if (!running) return; const h = AU.play(INSTR, notes[n], .9); if (SUSTAIN[INSTR]) T(() => stopH(h), gap * 800); pads[n].classList.add('lit'); T(() => pads[n].classList.remove('lit'), gap * 700); }, 500 + i * gap * 1000));
      T(() => { if (!running) return; state = 'you'; pos = 0; h5.textContent = 'Your turn'; pp.textContent = 'Play the same notes'; again.style.visibility = 'visible'; ctx.status('Your turn: play it back.'); }, 500 + seq.length * gap * 1000);
      ctx.status('Listen…'); }
    again.onclick = () => { if (state === 'you') { pos = 0; playSeq(); } };
    bindPads(padsEl, i => { if (state !== 'you') { return AU.play(INSTR, notes[i], .5); } const h = AU.play(INSTR, notes[i], .95);
      if (i === seq[pos]) { pos++; pads[i].classList.add('ok'); T(() => pads[i].classList.remove('ok'), 220);
        if (pos === seq.length) { state = 'wait'; if (seq.length >= target) { state = 'won'; ui(); h5.textContent = 'You did it!'; AU.chime(); const best = saveBest('echo:' + DIFF, seq.length); pp.textContent = `${seq.length} notes in a row.`; finish(true, { text: `Echo: you played back a ${seq.length}-note tune${lives > 1 ? ` with ${lives} tries left` : ''}.`, score: seq.length * 100 + lives * 50 }); return h; }
          h5.textContent = 'Yes!'; T(() => AU.chime(), 150); T(() => { grow(); playSeq(); }, 1100); }
      } else { pads[i].classList.add('bad'); T(() => pads[i].classList.remove('bad'), 400); AU.buzz(); lives--; ui(); state = 'wait';
        if (lives <= 0) { h5.textContent = 'Oops!'; pp.textContent = `That was ${lab(notes[seq[pos]])}.`; pads[seq[pos]].classList.add('lit'); saveBest('echo:' + DIFF, seq.length - 1); finish(false, { title: 'Not this time', text: `You played back ${seq.length - 1} notes. Reach ${target} to win. Watch the keys light up and say the note names in your head.` }); return h; }
        h5.textContent = 'Not quite'; pp.textContent = 'Listen again'; T(() => { pos = 0; playSeq(); }, 1200); }
      return h; }, (i, h) => { if (SUSTAIN[INSTR]) stopH(h); });
    STOPPER = () => { running = false; };
    grow(); playSeq(); setSub('Echo · ' + INST.find(i => i.id === INSTR).name); scrollIn();
    API.echo = { get seq() { return seq.slice(); }, get state() { return state; }, notes, pads };
  }

  // ================= EAR TRAINER =================
  function earMode() {
    startScreen(x => { const b = BEST['ear:' + DIFF]; x.innerHTML = `${b ? `<p class="mu-best">Your best: ${b} of 10</p>` : ''}<button class="mu-go">Start</button>`; x.querySelector('.mu-go').onclick = () => { AU.unlock(); earRun(); }; });
    setSub('Train your ear');
  }
  function earRun() {
    stopRun(); const N = 10, need = 7; let q = 0, right = 0, state = 'q', cur = null, running = true; const res = [];
    const opts = DIFF === 'medium' ? diatonic(60, 5) : diatonic(60, 8);
    body.innerHTML = `<div class="mu-eq"><div class="mu-dots"></div><h5></h5><p></p><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="mu-again ag">${UI.ear} Hear again</button>${DIFF === 'hard' ? `<button class="mu-again rf">${UI.ear} Hear C</button>` : ''}</div>${DIFF === 'easy' ? `<div class="mu-hl"><button class="lo" style="background:#3a6fd8">${UI.down}Lower</button><button class="hi" style="background:#e86a2f">${UI.up}Higher</button></div>` : ''}</div>${DIFF === 'easy' ? '' : '<div class="mu-pads"></div>'}`;
    const dots = body.querySelector('.mu-dots'), h5 = body.querySelector('h5'), pp = body.querySelector('.mu-eq p');
    let pads = []; if (DIFF !== 'easy') { const pe = body.querySelector('.mu-pads'); pe.style.height = Math.round(Math.max(130, body.clientHeight * .34)) + 'px'; pads = padRow(pe, opts.map(m => ({ m, label: lab(m) })), INSTR); bindPads(pe, i => answer(i), (i, h) => { }); }
    const ui = () => { dots.innerHTML = Array.from({ length: N }, (_, i) => `<i class="${res[i] === 1 ? 'y' : res[i] === 0 ? 'n' : ''}${i === q ? ' c' : ''}"></i>`).join(''); setScore(right + ' / ' + N); setProg(q / N); };
    const pl = (m, w = 0) => { const h = AU.play(INSTR, m, .9, w); if (SUSTAIN[INSTR]) T(() => stopH(h), 700 + w * 1000); };
    function hear() { if (!running) return; if (DIFF === 'easy') { pl(cur.a); pl(cur.b, .9); } else if (DIFF === 'medium') { pl(60); pl(cur.m, 1.1); } else pl(cur.m); }
    function next() {
      if (!running) return; if (q >= N) return done(); state = 'q'; ui();
      if (DIFF === 'easy') { const a = 60 + Math.floor(Math.random() * 10), iv = (2 + Math.floor(Math.random() * 6)) * (Math.random() < .5 ? -1 : 1); cur = { a, b: a + iv, up: iv > 0 }; h5.textContent = 'Higher or lower?'; pp.textContent = 'Is the second note higher or lower?'; }
      else { let m; do { m = opts[Math.floor(Math.random() * opts.length)]; } while (cur && cur.m === m && Math.random() < .6); cur = { m }; h5.textContent = 'Which note is it?'; pp.textContent = DIFF === 'medium' ? 'First you hear C, then the mystery note.' : 'No help note. Tap Hear C if you need it.'; }
      if (DIFF === 'hard' && q === 0) { pl(60); T(hear, 1100); } else T(hear, 300); ctx.status(`Question ${q + 1} of ${N}`);
    }
    function answer(i) {
      if (state !== 'q') return null; state = 'a'; let ok, corr;
      if (DIFF === 'easy') { ok = (i === 1) === cur.up; corr = cur.up ? 'higher' : 'lower'; }
      else { ok = opts[i] === cur.m; corr = lab(cur.m); pl(opts[i]); pads[i].classList.add(ok ? 'ok' : 'bad'); const ci = opts.indexOf(cur.m); if (!ok) pads[ci].classList.add('lit'); T(() => { pads.forEach(p => p.classList.remove('ok', 'bad', 'lit')); }, 1200); }
      res[q] = ok ? 1 : 0; if (ok) right++; h5.textContent = ok ? 'Right!' : 'Not quite'; pp.textContent = ok ? (DIFF === 'easy' ? `Yes, it went ${corr}.` : `Yes, that was ${corr}.`) : `It was ${corr}.`; if (ok) T(() => AU.chime(), 250); q++; ui(); T(next, ok ? 1300 : 1900); return null;
    }
    function done() { state = 'done'; const best = saveBest('ear:' + DIFF, right), won = right >= need; h5.textContent = `${right} of ${N}`; pp.textContent = won ? 'Great ears!' : `You need ${need} to win.`; setProg(1);
      if (won) finish(true, { text: `Ear Trainer: ${right} of ${N} right.`, score: right * 100 }); else finish(false, { title: 'Not this time', text: `${right} of ${N} right. Get ${need} to win. Hum the notes along to help.` }); }
    const ag = body.querySelector('.ag'); ag.onclick = () => { if (state === 'q') hear(); }; const rf = body.querySelector('.rf'); if (rf) rf.onclick = () => pl(60);
    if (DIFF === 'easy') { body.querySelector('.lo').onclick = () => answer(0); body.querySelector('.hi').onclick = () => answer(1); }
    STOPPER = () => { running = false; }; next(); setSub('Ear Trainer · ' + INST.find(i => i.id === INSTR).name); scrollIn();
    API.ear = { get cur() { return cur; }, get state() { return state; }, opts, answer, get right() { return right; }, get q() { return q; } };
  }

  // ================= hub (free play) =================
  function hub() {
    const r = card(`<h4>Music games</h4><p>Win points with your playing.</p><div class="mu-hub" style="margin-top:10px;text-align:left">${[['song', 'Play 17 famous tunes as the notes fall.'], ['echo', 'Repeat a tune that grows each round.'], ['drums', 'Hit the drums on the beat.'], ['ear', 'Higher or lower? Which note?']].map(([m, d]) => `<a href="#/g/music/${vid(m, 'medium')}"><b>${MODES[m]}</b><span>${d}</span><em>Easy, Medium, Hard</em></a>`).join('')}</div>`, [{ t: 'Keep playing', f: () => { } }]);
    r.querySelector('.mu-card').style.maxWidth = '560px';
  }

  // top-left button: free play opens the games list, a game goes back to its start screen
  const tb = document.createElement('button'); tb.className = 'mu-ib'; tb.setAttribute('aria-label', MODE === 'free' ? 'Music games' : 'Back to the start'); tb.innerHTML = MODE === 'free' ? UI.inst : UI.back; root.querySelector('.mu-top').prepend(tb);
  tb.onclick = () => { AU.unlock(); stopListen(); if (MODE === 'free') hub(); else { onResize = null; ({ song: songMode, echo: echoMode, drums: drumsMode, ear: earMode })[MODE](); } };

  if (MODE === 'free') { freePlay(); ctx.status('Free play: 8 instruments, just for fun.'); }
  else ({ song: songMode, echo: echoMode, drums: drumsMode, ear: earMode })[MODE]();
  if (MODE !== 'free') ctx.status({ song: 'Pick a song to play.', echo: 'Tap Start, listen, then play it back.', drums: 'Tap Start the beat.', ear: 'Tap Start and listen.' }[MODE]);
  API.audio = AU; API.playSong = id => playSong(SONGS.find(s => s.id === id)); API.surf = () => body.querySelector('.mu-surf');
  stage._music = API;
  return { destroy() { alive = false; stopListen(); stopRun(); timers.forEach(clearTimeout); timers.clear(); offs.forEach(f => f()); onResize = null; } };
}
function shade(hex, f) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = n >> 8 & 255, b = n & 255; if (f < 0) { r *= 1 + f; g *= 1 + f; b *= 1 + f; } else { r += (255 - r) * f; g += (255 - g) * f; b += (255 - b) * f; } return '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join(''); }

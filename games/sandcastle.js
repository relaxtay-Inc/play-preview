// Sandcastle (Little kids, Nov 8 2026): a free-play beach. Stamp sand towers with buckets (round, square, tall, castle),
// stack them, dig moats with a finger (a moat that reaches the sea fills with water), add shells, starfish and flags,
// drag things to the bin to remove them, Undo, and a Wave that washes the beach smooth. No score, no win, no timers.
import { kidsPalette, kidsBrand, kpick } from '../kidscolors.js'; // colour-20261108: Little kids colours (full | brand)

// ---- Little kids kit (shared look + sound for the Little kids toys; copied into each module, prefix PFX) ----
// Usage inside mount(): const K = littleKit(stage, 'bl', { title:'Play Blocks', icon:'<svg…>', blurb:'Stack, build, knock down!' , onStart(){…} });
// K.sfx('click'|'thud'|'pop'|'beep'|'chime'|'whoosh'|'snap'|'horn'|'splash'), K.muted(), K.bar (top button bar element), K.destroy()
function littleKit(stage, P, o) {
  const MUTE_KEY = 'rp:little:mute';
  let AC = null; const muted = () => localStorage.getItem(MUTE_KEY) === '1';
  const ac = () => { if (!AC) { try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { } } if (AC && AC.state === 'suspended') AC.resume(); return AC; };
  function tone(f0, f1, dur, type, vol, delay) { const a = ac(); if (!a) return; const t = a.currentTime + (delay || 0); const os = a.createOscillator(), g = a.createGain(); os.type = type || 'sine'; os.frequency.setValueAtTime(f0, t); if (f1) os.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || .18, t + .012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); os.connect(g).connect(a.destination); os.start(t); os.stop(t + dur + .02); }
  function noise(dur, vol, freq, delay) { const a = ac(); if (!a) return; const t = a.currentTime + (delay || 0); const n = Math.floor(a.sampleRate * dur), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2); const s = a.createBufferSource(); s.buffer = b; const f = a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = freq || 900; const g = a.createGain(); g.gain.value = vol || .25; s.connect(f).connect(g).connect(a.destination); s.start(t); }
  const SFX = {
    click: () => tone(900, 600, .06, 'triangle', .12), pop: () => tone(520, 880, .09, 'sine', .16), snap: () => { tone(1400, 900, .035, 'square', .06); tone(700, 500, .05, 'triangle', .1, .01); },
    thud: () => { tone(140, 60, .18, 'sine', .28); noise(.12, .18, 400); }, beep: () => { tone(660, 0, .12, 'square', .07); tone(660, 0, .12, 'square', .07, .16); },
    horn: () => { tone(330, 0, .35, 'sawtooth', .05); tone(415, 0, .35, 'sawtooth', .04); }, chime: () => { [784, 988, 1175].forEach((f, i) => tone(f, 0, .5, 'sine', .1, i * .09)); },
    whoosh: () => noise(.45, .18, 1600), splash: () => { noise(.6, .22, 2200); tone(500, 200, .3, 'sine', .05); },
  };
  const sfx = k => { if (muted() || !SFX[k]) return; try { SFX[k](); } catch (e) { } };
  const css = document.createElement('style'); css.textContent = `
  .${P}-root{position:relative;width:100%;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;font-family:Manrope,system-ui,sans-serif;color:#0d1517}
  .${P}-root *{-webkit-tap-highlight-color:transparent}
  .${P}-bar{display:flex;gap:10px;align-items:center;margin-bottom:10px;flex-wrap:wrap}
  .${P}-btn{min-width:72px;min-height:72px;border-radius:20px;border:0;background:#eef7f8;color:#014b54;display:inline-flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font:800 12px Manrope,system-ui,sans-serif;padding:6px 10px;cursor:pointer;box-shadow:0 2px 0 #b3dde2;touch-action:manipulation}
  .${P}-btn svg{width:32px;height:32px}.${P}-btn:active{transform:translateY(2px);box-shadow:none}
  .${P}-btn.on{background:#017785;color:#fff;box-shadow:0 2px 0 #014b54}.${P}-btn.dk{background:#0d1517;color:#fff;box-shadow:0 2px 0 #555}
  .${P}-sp{flex:1}
  .${P}-ov{position:absolute;inset:0;z-index:20;display:flex;align-items:center;justify-content:center;background:rgba(1,75,84,.55);border-radius:22px;padding:16px}
  .${P}-card{background:#fff;border-radius:26px;padding:26px 22px 22px;max-width:440px;width:100%;text-align:center;box-shadow:0 18px 50px rgba(0,0,0,.25)}
  .${P}-card img{height:30px;margin-bottom:10px}.${P}-card h3{font-family:Gilda,Georgia,serif;font-weight:400;font-size:34px;margin:4px 0 6px;color:#014b54}
  .${P}-card p{margin:0 0 16px;font-size:16px;color:#3c4a4d}.${P}-card .ic{width:110px;height:110px;margin:4px auto 6px}
  .${P}-go{width:150px;height:150px;border-radius:50%;border:0;background:#017785;color:#fff;box-shadow:0 6px 0 #014b54;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}
  .${P}-go svg{width:70px;height:70px}.${P}-go:active{transform:translateY(4px);box-shadow:0 2px 0 #014b54}
  .${P}-tag{display:block;margin-top:10px;font:800 13px Manrope,sans-serif;color:#5d6b6e;letter-spacing:.02em}${kidsBrand() ? '' : `
  /* colour-20261108: playful full-colour start card + toy buttons */
  .${P}-ov{background:linear-gradient(135deg,rgba(255,82,82,.62),rgba(255,193,7,.58) 30%,rgba(76,175,80,.58) 55%,rgba(33,150,243,.62) 78%,rgba(156,39,176,.62))}
  .${P}-card{position:relative;overflow:hidden}
  .${P}-card>*{position:relative}
  .${P}-card::before{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 7% 14%,#ff5252 0 7px,transparent 8px),radial-gradient(circle at 93% 12%,#ffc107 0 9px,transparent 10px),radial-gradient(circle at 12% 86%,#2196f3 0 8px,transparent 9px),radial-gradient(circle at 89% 82%,#4caf50 0 8px,transparent 9px),radial-gradient(circle at 96% 48%,#e040fb 0 5px,transparent 6px),radial-gradient(circle at 4% 50%,#ff9800 0 5px,transparent 6px),radial-gradient(circle at 26% 6%,#00bcd4 0 4px,transparent 5px),radial-gradient(circle at 72% 95%,#ff4081 0 5px,transparent 6px),radial-gradient(circle at 80% 30%,#8bc34a 0 4px,transparent 5px),radial-gradient(circle at 20% 34%,#ffeb3b 0 4px,transparent 5px)}
  .${P}-card::after{content:'';position:absolute;left:0;right:0;top:0;height:9px;background:linear-gradient(90deg,#f44336,#ff9800,#ffc107,#4caf50,#2196f3,#9c27b0)}
  .${P}-go{margin:12px 0 8px;background:radial-gradient(circle at 35% 30%,#ff8a80,#f44336 58%,#d32f2f);box-shadow:0 6px 0 #b71c1c,0 0 0 9px #ffd54f,0 0 0 17px #81d4fa}
  .${P}-go:active{box-shadow:0 2px 0 #b71c1c,0 0 0 9px #ffd54f,0 0 0 17px #81d4fa}
  .${P}-tag{color:#7e57c2}
  .${P}-bar .${P}-btn:nth-child(2){--b:#d7f5d3;--f:#1d6b25;--s:#a5dd9d;--B:#2e9d3a;--S:#1d6b25;--F:#fff}
  .${P}-bar .${P}-btn:nth-child(3){--b:#fff1b8;--f:#7a4b00;--s:#f2cf5b;--B:#ffc107;--S:#c79100;--F:#3d2800}
  .${P}-bar .${P}-btn:nth-child(4){--b:#d4ebff;--f:#0b4f8a;--s:#9ccaf3;--B:#1e88e5;--S:#0b4f8a;--F:#fff}
  .${P}-bar .${P}-btn:nth-child(5){--b:#ffd6e3;--f:#9b1d4a;--s:#f5a3bd;--B:#e91e63;--S:#9b1d4a;--F:#fff}
  .${P}-bar .${P}-btn:nth-child(6){--b:#e8dcff;--f:#4f2a99;--s:#c3acf5;--B:#7e57c2;--S:#4f2a99;--F:#fff}
  .${P}-bar .${P}-btn:nth-child(7){--b:#ffe0c2;--f:#8a3b00;--s:#f6b98a;--B:#ef6c00;--S:#8a3b00;--F:#fff}
  .${P}-bar .${P}-btn:nth-child(8){--b:#d3f4f7;--f:#00606b;--s:#93dbe3;--B:#00acc1;--S:#00606b;--F:#fff}
  .${P}-bar .${P}-btn[data-k=snd]{--b:#eef7f8;--f:#014b54;--s:#b3dde2}
  .${P}-bar .${P}-btn:not(.dk){background:var(--b,#eef7f8);color:var(--f,#014b54);box-shadow:0 2px 0 var(--s,#b3dde2)}
  .${P}-bar .${P}-btn.on:not(.dk){background:var(--B,#017785);color:var(--F,#fff);box-shadow:0 2px 0 var(--S,#014b54)}
  .${P}-bar .${P}-btn:active{box-shadow:none}`}`;
  const I = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5h4v5"/></svg>',
    snd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h4l5-4v13l-5-4H4z" fill="currentColor"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
    mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h4l5-4v13l-5-4H4z" fill="currentColor"/><path d="M17 9.5l5 5M22 9.5l-5 5"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
  };
  const root = document.createElement('div'); root.className = P + '-root';
  root.innerHTML = `<div class="${P}-bar"><button class="${P}-btn" data-k="home" aria-label="Done">${I.home}<span>Done</span></button><span class="${P}-sp"></span><button class="${P}-btn" data-k="snd" aria-label="Sound on or off">${muted() ? I.mute : I.snd}<span>${muted() ? 'Sound off' : 'Sound'}</span></button></div>
  <div class="${P}-ov"><div class="${P}-card"><img src="/play-preview/img/logo.png" alt="Relaxtay"><div class="ic">${o.icon || ''}</div><h3>${o.title}</h3><p>${o.blurb || ''}</p><button class="${P}-go" aria-label="Play">${I.play}</button><span class="${P}-tag">Just for fun · no score</span></div></div>`;
  stage.appendChild(css); stage.appendChild(root);
  const bar = root.querySelector('.' + P + '-bar'), ov = root.querySelector('.' + P + '-ov'), sndB = bar.querySelector('[data-k=snd]');
  bar.querySelector('[data-k=home]').addEventListener('click', () => { sfx('click'); location.hash = '#/'; });
  sndB.addEventListener('click', () => { localStorage.setItem(MUTE_KEY, muted() ? '0' : '1'); sndB.innerHTML = (muted() ? I.mute : I.snd) + `<span>${muted() ? 'Sound off' : 'Sound'}</span>`; sfx('click'); });
  ov.querySelector('.' + P + '-go').addEventListener('click', () => { ac(); ov.style.display = 'none'; sfx('chime'); o.onStart && o.onStart(); });
  // add a button to the bar (before the spacer): K.button({k, icon, label, on})
  function button(b) { const el = document.createElement('button'); el.className = P + '-btn' + (b.dark ? ' dk' : ''); el.dataset.k = b.k; el.setAttribute('aria-label', b.label); el.innerHTML = (b.icon || '') + `<span>${b.label}</span>`; el.addEventListener('click', e => { sfx('click'); b.on && b.on(e, el); }); bar.insertBefore(el, bar.querySelector('.' + P + '-sp')); return el; }
  return { root, bar, ov, sfx, muted, button, ac, destroy() { try { AC && AC.close(); } catch (e) { } } };
}


export function mount(stage, ctx) {
  const P = 'sc';
  ctx.status && ctx.status('');
  const TOWERS = { round: { w: 84, h: 56 }, square: { w: 82, h: 52 }, tall: { w: 62, h: 92 }, castle: { w: 82, h: 70 } };
  const DECOS = { shell: { r: 20 }, star: { r: 22 }, flag: { r: 18 }, rflag: { r: 20 } };
  const IC = {
    title: '<svg viewBox="0 0 110 110"><rect x="0" y="0" width="110" height="30" rx="14" fill="#9fd0d5"/><path d="M0 28q14-8 28 0t27 0 28 0 27 0v8H0z" fill="#fff" opacity=".8"/><ellipse cx="55" cy="94" rx="46" ry="9" fill="#cdb488"/><rect x="18" y="58" width="24" height="34" fill="#e8d3a6"/><rect x="68" y="58" width="24" height="34" fill="#e8d3a6"/><path d="M18 58h5v-6h5v6h4v-6h5v6h5v4H18zM68 58h5v-6h5v6h4v-6h5v6h5v4H68z" fill="#f2e2c0"/><rect x="34" y="44" width="42" height="48" fill="#f0dfbb"/><path d="M34 44h6v-7h6v7h6v-7h6v7h6v-7h6v7h4v5H34z" fill="#f7ead0"/><path d="M50 92V78a5 5 0 0 1 10 0v14z" fill="#b89f74"/><path d="M55 37V14" stroke="#0d1517" stroke-width="2.4"/>' + kpick('<path d="M56 14h20l-5 6 5 6H56z" fill="#017785"/><text x="62" y="24.5" font-family="Manrope,Arial" font-weight="800" font-size="9" fill="#fff">R</text><path d="M23 52V40" stroke="#0d1517" stroke-width="1.8"/><path d="M24 40h12l-3 3.5 3 3.5H24z" fill="#e53935"/><path d="M73 52V40" stroke="#0d1517" stroke-width="1.8"/><path d="M74 40h12l-3 3.5 3 3.5H74z" fill="#ffc107"/><path d="M2 84h18l-2 16H4z" fill="#1e88e5"/><ellipse cx="11" cy="84" rx="9" ry="2.6" fill="#64b5f6"/><path d="M4 83c2-7 12-7 14 0" fill="none" stroke="#e53935" stroke-width="1.8"/><path d="M104 76l-8 16" stroke="#8e24aa" stroke-width="3" stroke-linecap="round"/><path d="M95 89l5 3-3 7c-1 2-5 2-6 0l-.5-2c-.5-2 1-4 2.5-5z" fill="#fb8c00"/><path d="M40 101l3-5 3 5-3 5z" fill="#ff8a3d"/><circle cx="66" cy="102" r="3.2" fill="#ffb3c6"/></svg>', '<path d="M56 14h20l-5 6 5 6H56z" fill="#017785"/><text x="62" y="24.5" font-family="Manrope,Arial" font-weight="800" font-size="9" fill="#fff">R</text></svg>') + '',
    undo: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M11 9L5 15l6 6"/><path d="M5 15h13a7 7 0 0 1 0 14h-4"/></svg>',
    wave: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21c3 0 4-3 7-3s4 3 7 3 4-3 7-3 4 3 5 3"/><path d="M4 13c2-5 9-7 13-3-4 0-5 3-3 5" fill="currentColor" fill-opacity=".2"/><path d="M3 27c3 0 4-2 7-2s4 2 7 2 4-2 7-2 4 2 5 2" opacity=".6"/></svg>',
    bin: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9h20M13 9V6h6v3"/><path d="M8 9l1.5 18h13L24 9"/><path d="M13 14v9M19 14v9"/></svg>',
  };
  const ti = { // tray icons
    round: '<svg viewBox="0 0 40 40"><ellipse cx="20" cy="34" rx="15" ry="4" fill="#cdb488"/>' + kpick('<path d="M6 13h28l-3 20H9z" fill="#e53935"/><path d="M8 17h24" stroke="#ffcdd2" stroke-width="2"/><ellipse cx="20" cy="13" rx="14" ry="4" fill="#ff7961"/><path d="M9 9c3-8 19-8 22 0" fill="none" stroke="#ffc107" stroke-width="2.4"/>', '<path d="M6 13h28l-3 20H9z" fill="#017785"/><ellipse cx="20" cy="13" rx="14" ry="4" fill="#3d9aa5"/><path d="M9 9c3-8 19-8 22 0" fill="none" stroke="#0d1517" stroke-width="2"/>') + '</svg>',
    square: '<svg viewBox="0 0 40 40"><ellipse cx="20" cy="34" rx="15" ry="4" fill="#cdb488"/>' + kpick('<path d="M7 12h26l-2 21H9z" fill="#1e88e5"/><path d="M7 12h26l-3 4H10z" fill="#64b5f6"/><path d="M10 9c3-7 17-7 20 0" fill="none" stroke="#e53935" stroke-width="2.4"/>', '<path d="M7 12h26l-2 21H9z" fill="#0d1517"/><path d="M7 12h26l-3 4H10z" fill="#4b5759"/><path d="M10 9c3-7 17-7 20 0" fill="none" stroke="#8a979a" stroke-width="2"/>') + '</svg>',
    tall: '<svg viewBox="0 0 40 40"><ellipse cx="20" cy="36" rx="12" ry="3" fill="#cdb488"/>' + kpick('<path d="M10 6h20l-3 29H13z" fill="#fdd835"/><ellipse cx="20" cy="6" rx="10" ry="3" fill="#fff59d" stroke="#f9a825"/><path d="M13 14h14M13.5 21h13M14 28h12" stroke="#f9a825" stroke-width="1.6"/>', '<path d="M10 6h20l-3 29H13z" fill="#b3dde2"/><ellipse cx="20" cy="6" rx="10" ry="3" fill="#d9eef0" stroke="#7fbfc7"/><path d="M13 14h14M13.5 21h13M14 28h12" stroke="#7fbfc7" stroke-width="1.6"/>') + '</svg>',
    castle: '<svg viewBox="0 0 40 40"><ellipse cx="20" cy="35" rx="15" ry="4" fill="#cdb488"/>' + kpick('<path d="M7 16h26l-2 18H9z" fill="#43a047"/><path d="M7 16V9h5v4h4V9h8v4h4V9h5v7z" fill="#81c784"/><path d="M18 34v-7a2 2 0 0 1 4 0v7z" fill="#1b5e20"/>', '<path d="M7 16h26l-2 18H9z" fill="#e8d3a6"/><path d="M7 16V9h5v4h4V9h8v4h4V9h5v7z" fill="#f2e2c0"/><path d="M18 34v-7a2 2 0 0 1 4 0v7z" fill="#b89f74"/>') + '</svg>',
    dig: '<svg viewBox="0 0 40 40"><path d="M5 31c6 4 22 4 30 0" stroke="#9c845b" stroke-width="5" fill="none" stroke-linecap="round"/>' + kpick('<path d="M27 4l3 3-9 10" stroke="#8e24aa" stroke-width="3.4" stroke-linecap="round"/><path d="M21 15l4 4-7 8c-2 2-6 1-7-1l-1-2c-1-2 0-5 2-6z" fill="#fb8c00"/>', '<path d="M27 4l3 3-9 10" stroke="#0d1517" stroke-width="3" stroke-linecap="round"/><path d="M21 15l4 4-7 8c-2 2-6 1-7-1l-1-2c-1-2 0-5 2-6z" fill="#017785"/>') + '</svg>',
    shell: '<svg viewBox="0 0 40 40">' + kpick('<path d="M20 34L7 18a14 14 0 0 1 26 0z" fill="#ffb3c6" stroke="#e05780" stroke-width="1.5"/><path d="M20 34L12 12M20 34V7M20 34l8-22M20 34L8 17M20 34l12-17" stroke="#f07ea0" stroke-width="1.4"/><path d="M15 34h10" stroke="#e05780" stroke-width="3" stroke-linecap="round"/>', '<path d="M20 34L7 18a14 14 0 0 1 26 0z" fill="#f4ece2" stroke="#b9a58d" stroke-width="1.5"/><path d="M20 34L12 12M20 34V7M20 34l8-22M20 34L8 17M20 34l12-17" stroke="#c9b49a" stroke-width="1.4"/><path d="M15 34h10" stroke="#b9a58d" stroke-width="3" stroke-linecap="round"/>') + '</svg>',
    star: '<svg viewBox="0 0 40 40"><path d="M20 4l4.7 10.2 11 1.2-8.3 7.4 2.4 10.9L20 28.2l-9.8 5.5 2.4-10.9-8.3-7.4 11-1.2z" ' + kpick('fill="#ff8a3d" stroke="#d84315" stroke-width="1.6" stroke-linejoin="round"/><circle cx="20" cy="19" r="1.6" fill="#ffe0b2"/><circle cx="20" cy="11" r="1.1" fill="#ffe0b2"/><circle cx="27" cy="18" r="1.1" fill="#ffe0b2"/><circle cx="13" cy="18" r="1.1" fill="#ffe0b2"/>', 'fill="#3d9aa5" stroke="#01606b" stroke-width="1.6" stroke-linejoin="round"/><circle cx="20" cy="19" r="1.6" fill="#d9eef0"/><circle cx="20" cy="11" r="1.1" fill="#d9eef0"/><circle cx="27" cy="18" r="1.1" fill="#d9eef0"/><circle cx="13" cy="18" r="1.1" fill="#d9eef0"/>') + '</svg>',
    flag: '<svg viewBox="0 0 40 40"><path d="M13 36V5" stroke="#0d1517" stroke-width="2.6" stroke-linecap="round"/>' + kpick('<path d="M14 6h19l-5 6 5 6H14z" fill="#ffd600" stroke="#e53935" stroke-width="1.6"/><path d="M14 12h16" stroke="#e53935" stroke-width="2.4"/>', '<path d="M14 6h19l-5 6 5 6H14z" fill="#fff" stroke="#8a979a" stroke-width="1.4"/>') + '<ellipse cx="13" cy="36" rx="6" ry="2" fill="#cdb488"/></svg>',
    rflag: '<svg viewBox="0 0 40 40"><path d="M13 36V5" stroke="#0d1517" stroke-width="2.6" stroke-linecap="round"/><path d="M14 6h20l-5 6 5 6H14z" fill="#017785"/><text x="19" y="16.2" font-family="Manrope,Arial" font-weight="800" font-size="10" fill="#fff">R</text><ellipse cx="13" cy="36" rx="6" ry="2" fill="#cdb488"/></svg>',
  };
  const TOOLS = [['round', 'Round'], ['square', 'Square'], ['tall', 'Tall'], ['castle', 'Castle'], ['dig', 'Dig'], ['shell', 'Shell'], ['star', 'Star'], ['flag', 'Flag'], ['rflag', 'Relaxtay']];
  let started = false;
  const K = littleKit(stage, P, { title: 'Sandcastle', icon: IC.title, blurb: 'Stamp towers, dig a moat, then let the wave wash it away!', onStart() { started = true; } });
  const css = document.createElement('style'); css.textContent = `
  .sc-box{position:relative;width:100%;height:560px;min-height:260px;border-radius:22px;overflow:hidden;background:#e9d8b4;box-shadow:inset 0 0 0 2px rgba(13,21,23,.06)}
  .sc-box canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
  .sc-bin{position:absolute;right:10px;bottom:10px;width:76px;height:76px;border-radius:22px;background:rgba(255,255,255,.72);color:#4b5759;display:flex;flex-direction:column;align-items:center;justify-content:center;font:800 12px Manrope,sans-serif;pointer-events:none;transition:transform .12s,background .12s;box-shadow:0 2px 6px rgba(0,0,0,.12)}
  .sc-bin svg{width:34px;height:34px}.sc-bin.hot{background:#0d1517;color:#fff;transform:scale(1.12)}
  .sc-tray{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:10px}
  .sc-tray .sc-btn{min-width:74px;width:74px;padding:6px 2px}.sc-tray .sc-btn svg{width:40px;height:40px}
  ${kpick(`.sc-tray .sc-btn{background:#fff8e7;color:#5a3d12;box-shadow:0 2px 0 #ecd9ad}
  .sc-tray .sc-btn[data-t=round]{background:#ffe3e1;color:#9b1c18}.sc-tray .sc-btn[data-t=square]{background:#dcecff;color:#0b4f8a}.sc-tray .sc-btn[data-t=tall]{background:#fff6c4;color:#7a5200}.sc-tray .sc-btn[data-t=castle]{background:#ddf3dc;color:#1d6b25}.sc-tray .sc-btn[data-t=dig]{background:#ffe6cc;color:#8a3b00}.sc-tray .sc-btn[data-t=shell]{background:#ffe0ea;color:#9b1d4a}.sc-tray .sc-btn[data-t=star]{background:#ffe9d9;color:#a2340f}.sc-tray .sc-btn[data-t=flag]{background:#ece2ff;color:#4f2a99}.sc-tray .sc-btn[data-t=rflag]{background:#d9eef0;color:#014b54}
  .sc-tray .sc-btn.on{box-shadow:0 0 0 4px #ff9800,0 4px 0 #c66900;transform:translateY(-2px)}`, `.sc-tray .sc-btn.on{background:#d9eef0;color:#014b54;box-shadow:0 0 0 3px #017785}`)}
  @media (max-width:500px){.sc-tray{display:grid;grid-template-columns:repeat(5,1fr);gap:5px}.sc-tray .sc-btn{min-width:0;width:auto;min-height:72px;font-size:11px;padding:4px 0}.sc-tray .sc-btn svg{width:34px;height:34px}}`;
  stage.appendChild(css);
  const undoB = K.button({ k: 'undo', label: 'Undo', icon: IC.undo, on: () => undo() });
  const waveB = K.button({ k: 'wave', label: 'Wave', icon: IC.wave, on: () => wave() });
  waveB.classList.add('on');
  const box = document.createElement('div'); box.className = 'sc-box';
  box.innerHTML = '<canvas></canvas><div class="sc-bin">' + IC.bin + '<span>Bin</span></div>';
  K.root.appendChild(box);
  const tray = document.createElement('div'); tray.className = 'sc-tray';
  tray.innerHTML = TOOLS.map(([k, l]) => `<button class="sc-btn" data-t="${k}" aria-label="${l}">${ti[k]}<span>${l}</span></button>`).join('');
  K.root.appendChild(tray);
  const cv = box.querySelector('canvas'), g = cv.getContext('2d'), bin = box.querySelector('.sc-bin');
  K.root.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
  K.root.addEventListener('gesturestart', e => e.preventDefault());

  // ---------- state ----------
  const st = { tool: 'round', towers: [], decos: [], moats: [], nid: 1 };
  let W = 0, H = 0, S = 1, DPR = 1, sandTex = null, wv = null, ghost = null, drag = null, digging = null, hist = [];
  const seaY = () => H * 0.15;
  function snap() { hist.push(JSON.stringify({ towers: st.towers, decos: st.decos, moats: st.moats })); if (hist.length > 40) hist.shift(); }
  function undo() { if (wv) return; const s = hist.pop(); if (!s) { K.sfx('click'); return; } const o = JSON.parse(s); st.towers = o.towers; st.decos = o.decos; st.moats = o.moats; st.moats.forEach(m => { if (m.wet) m.fill = 1e9; }); refill(true); }
  function selTool(t) { st.tool = t; tray.querySelectorAll('.sc-btn').forEach(b => b.classList.toggle('on', b.dataset.t === t)); }
  selTool('round');

  // ---------- geometry ----------
  const tw = t => TOWERS[t.type].w * S, th = t => TOWERS[t.type].h * S;
  function towerTop(t) { return t.z + th(t); }
  function towerAt(x, y, skip) { // the highest tower whose footprint contains (x,y)
    let best = null;
    for (const t of st.towers) { if (t === skip) continue; const dx = (x - t.x * W) / (tw(t) / 2), dy = (y - t.y * H) / (tw(t) * 0.22); if (dx * dx + dy * dy <= 1.25 && (!best || towerTop(t) > towerTop(best))) best = t; }
    return best;
  }
  function hitItem(x, y) { // top-most drawn thing under the finger (decos first)
    const order = drawOrder().reverse();
    for (const it of order) {
      if (it.k === 'd') { const d = it.o; const cx = d.x * W, cy = d.y * H - d.z - (d.kind === 'flag' || d.kind === 'rflag' ? 22 * S : 0); if (Math.hypot(x - cx, y - cy) < Math.max(36, DECOS[d.kind].r * S * 1.6)) return it; }
      else { const t = it.o; const cx = t.x * W, by = t.y * H - t.z, w = tw(t), h = th(t); if (x > cx - w / 2 - 6 && x < cx + w / 2 + 6 && y > by - h - w * 0.2 - 6 && y < by + w * 0.22 + 6) return it; }
    }
    return null;
  }
  function drawOrder() { return [...st.towers.map(o => ({ k: 't', o, y: o.y * H, z: o.z })), ...st.decos.map(o => ({ k: 'd', o, y: o.y * H + 0.5, z: o.z + 1 }))].sort((a, b) => a.y - b.y || a.z - b.z); }

  // ---------- actions ----------
  function clampN(x, y) { return [Math.max(0.05, Math.min(0.95, x / W)), Math.max((seaY() + 30 * S) / H, Math.min(0.97, y / H))]; }
  function topOf(t) { let c = t, n; while ((n = st.towers.find(o => o.on === c.id))) c = n; return c; }
  function targetAt(x, y) { const it = hitItem(x, y); if (it && it.k === 't') return topOf(it.o); const t = towerAt(x, y); return t ? topOf(t) : null; }
  function stamp(type, x, y, tgt) {
    if (wv) return null; snap();
    const under = tgt !== undefined ? tgt : targetAt(x, y); let z = 0, nx, ny;
    if (under && under.lvl < 3) { z = towerTop(under); nx = under.x; ny = under.y + 0.0005; } else { [nx, ny] = clampN(x, y); }
    const t = { id: st.nid++, type, x: nx, y: ny, z, lvl: under && under.lvl < 3 ? under.lvl + 1 : 1, born: performance.now(), on: under && under.lvl < 3 ? under.id : 0 };
    st.towers.push(t); K.sfx('thud'); setTimeout(() => K.sfx('pop'), 140); return t;
  }
  function deco(kind, x, y, tgt) {
    if (wv) return null; snap();
    const under = tgt !== undefined ? tgt : targetAt(x, y); let z = 0, nx, ny;
    if (under) { z = towerTop(under); nx = under.x + Math.max(-0.4, Math.min(0.4, (x - under.x * W) / tw(under))) * tw(under) * 0.5 / W; ny = under.y + 0.001; } else[nx, ny] = clampN(x, y);
    const d = { id: st.nid++, kind, x: nx, y: ny, z, on: under ? under.id : 0, born: performance.now(), rot: (Math.random() - 0.5) * 0.6 };
    st.decos.push(d); K.sfx(under ? 'snap' : 'pop'); return d;
  }
  function children(id) { const ts = st.towers.filter(t => t.on === id), ds = st.decos.filter(d => d.on === id); return [...ts, ...ds, ...ts.flatMap(t => children(t.id))]; }
  function removeItem(it) {
    const kids = it.k === 't' ? children(it.o.id) : [];
    const gone = new Set([it.o, ...kids]);
    st.towers = st.towers.filter(t => !gone.has(t)); st.decos = st.decos.filter(d => !gone.has(d)); K.sfx('pop');
  }
  // moats: polylines of [nx,ny]; wet when connected to the sea (directly or through another wet moat)
  function refill(instant) {
    const sy = seaY() + 14 * S; let changed = true;
    const pts = m => m.p.map(([x, y]) => [x * W, y * H]);
    st.moats.forEach(m => { if (!m.wet) { const ps = pts(m); let src = -1; ps.forEach((p, i) => { if (src < 0 && p[1] < sy) src = i; }); if (src >= 0) { m.wet = true; m.src = src; m.fill = instant ? 1e9 : 0; m.wetAt = performance.now(); } } });
    while (changed) { changed = false;
      for (const m of st.moats) { if (m.wet) continue; const pm = pts(m);
        for (const o of st.moats) { if (!o.wet || o === m) continue; const po = pts(o); let hit = -1;
          for (let i = 0; i < pm.length && hit < 0; i++) for (const q of po) if (Math.hypot(pm[i][0] - q[0], pm[i][1] - q[1]) < 26 * S) { hit = i; break; }
          if (hit >= 0) { m.wet = true; m.src = hit; m.fill = instant ? 1e9 : 0; m.wetAt = performance.now() + 250; changed = true; break; } } } }
  }
  function startDig(x, y) { if (wv) return; snap(); const [nx, ny] = [x / W, Math.max(0.02, y / H)]; digging = { p: [[nx, ny]], wet: false, fill: 0 }; st.moats.push(digging); K.sfx('whoosh'); }
  function moveDig(x, y) { const m = digging; const l = m.p[m.p.length - 1]; if (Math.hypot(x - l[0] * W, y - l[1] * H) < 7) return; m.p.push([Math.max(0, Math.min(1, x / W)), Math.max(0.02, Math.min(1, y / H))]); digLen += 1; if (digLen % 14 === 0) K.sfx('whoosh'); }
  let digLen = 0;
  function endDig() { const m = digging; digging = null; const anyWet = st.moats.filter(o => o.wet).length; refill(false); if (st.moats.filter(o => o.wet).length > anyWet) setTimeout(() => K.sfx('splash'), 200); }
  function dig(points) { startDig(points[0][0] * W, points[0][1] * H); points.slice(1).forEach(p => moveDig(p[0] * W, p[1] * H)); endDig(); }
  function wave() {
    if (wv) return; const empty = !st.towers.length && !st.decos.length && !st.moats.length;
    if (!empty) snap(); wv = { t0: performance.now() }; K.sfx('whoosh'); setTimeout(() => K.sfx('splash'), 650);
  }

  // ---------- pointer: sand ----------
  function cpos(e) { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  function inBin(x, y) { return x > W - 96 && y > H - 96; }
  function inBox(e) { const r = box.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; }
  cv.addEventListener('pointerdown', e => {
    if (!started || drag || digging || ghost) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (_) { }
    const [x, y] = cpos(e); const it = hitItem(x, y);
    if (it && st.tool !== 'dig') { drag = { it, id: e.pointerId, x0: x, y0: y, moved: false, ox: it.o.x * W - x, oy: it.o.y * H - y }; return; }
    if (it && st.tool === 'dig') { drag = { it, id: e.pointerId, x0: x, y0: y, moved: false, ox: it.o.x * W - x, oy: it.o.y * H - y, dig: true }; return; }
    if (st.tool === 'dig') { startDig(x, y); digging.pid = e.pointerId; return; }
    ghost = { tool: st.tool, x, y, id: e.pointerId };
  });
  cv.addEventListener('pointermove', e => {
    const [x, y] = cpos(e);
    if (drag && e.pointerId === drag.id) { if (!drag.moved && Math.hypot(x - drag.x0, y - drag.y0) > 10) { drag.moved = true; snap(); detach(drag.it.o); }
      if (drag.moved) moveItem(drag.it, x + drag.ox, y + drag.oy); bin.classList.toggle('hot', drag.moved && inBin(x, y)); return; }
    if (digging && e.pointerId === digging.pid) { moveDig(x, y); return; }
    if (ghost && e.pointerId === ghost.id) { ghost.x = x; ghost.y = y; }
  });
  function upSand(e) {
    const [x, y] = cpos(e);
    if (drag && e.pointerId === drag.id) { const d = drag; drag = null; bin.classList.remove('hot');
      if (d.moved) { if (inBin(x, y)) removeItem(d.it); else settle(d.it); }
      else if (d.it.k === 't' && TOWERS[st.tool] && !d.dig) stamp(st.tool, x, y, topOf(d.it.o));
      else if (d.it.k === 't' && DECOS[st.tool]) deco(st.tool, x, y, topOf(d.it.o));
      else { d.it.o.wig = performance.now(); K.sfx(d.it.k === 't' ? 'thud' : 'pop'); }
      return; }
    if (digging && e.pointerId === digging.pid) { endDig(); return; }
    if (ghost && e.pointerId === ghost.id) { const gh = ghost; ghost = null; if (e.type === 'pointercancel') return; place(gh.tool, x, y); }
  }
  cv.addEventListener('pointerup', upSand); cv.addEventListener('pointercancel', upSand);
  function place(tool, x, y) { if (TOWERS[tool]) return stamp(tool, x, y); if (DECOS[tool]) return deco(tool, x, y); }
  function detach(o) { if (o.on) { o.on = 0; } }
  function moveItem(it, x, y) { const o = it.o; const [nx, ny] = [Math.max(0.03, Math.min(0.97, x / W)), Math.max(0.05, Math.min(0.99, y / H))]; const dx = nx - o.x, dy = ny - o.y; o.x = nx; o.y = ny; if (it.k === 't') { const lift = o.z; children(o.id).forEach(c => { c.x += dx; c.y += dy; }); o.lift = lift; } o.drag = true; }
  function settle(it) { const o = it.o; o.drag = false; const old = o.z;
    if (it.k === 't') { const kids = children(o.id); const under = towerAt(o.x * W, o.y * H, o); const ok = under && under.lvl < 3 && !kids.includes(under);
      const nz = ok ? towerTop(under) : 0; o.on = ok ? under.id : 0; o.lvl = ok ? under.lvl + 1 : 1; if (ok) { o.x = under.x; o.y = under.y + 0.0005; }
      const [cx, cy] = clampN(o.x * W, o.y * H); if (!ok) { kids.forEach(c => { c.x += cx - o.x; c.y += cy - o.y; }); o.x = cx; o.y = cy; }
      const dz = nz - old; o.z = nz; kids.forEach(c => { c.z += dz; }); restack(o); K.sfx('thud'); }
    else { const i_ = st.decos.indexOf(o); st.decos.splice(i_, 1); const under = targetAt(o.x * W, o.y * H - 4); st.decos.splice(i_, 0, o); o.on = under ? under.id : 0; o.z = under ? towerTop(under) : 0; if (!under) { const [cx, cy] = clampN(o.x * W, o.y * H); o.x = cx; o.y = cy; } K.sfx(under ? 'snap' : 'pop'); }
  }
  function restack(t) { st.towers.filter(c => c.on === t.id).forEach(c => { c.lvl = t.lvl + 1; restack(c); }); }

  // ---------- pointer: tray (tap = choose, drag onto the sand = place there) ----------
  let tdrag = null;
  tray.addEventListener('pointerdown', e => { const b = e.target.closest('.sc-btn'); if (!b) return; e.preventDefault(); selTool(b.dataset.t); K.sfx('click'); if (!started) return; tdrag = { tool: b.dataset.t, id: e.pointerId }; try { b.setPointerCapture(e.pointerId); } catch (_) { } });
  function trayMove(e) { if (!tdrag || e.pointerId !== tdrag.id) return; if (inBox(e) && tdrag.tool !== 'dig') { const [x, y] = cpos(e); ghost = { tool: tdrag.tool, x, y, id: -1 }; } else if (ghost && ghost.id === -1) ghost = null; }
  function trayUp(e) { if (!tdrag || e.pointerId !== tdrag.id) return; const t = tdrag; tdrag = null; if (ghost && ghost.id === -1) { ghost = null; if (e.type !== 'pointercancel' && inBox(e)) { const [x, y] = cpos(e); place(t.tool, x, y); } } }
  window.addEventListener('pointermove', trayMove); window.addEventListener('pointerup', trayUp); window.addEventListener('pointercancel', trayUp);

  // ---------- drawing ----------
  function fit() { // the beach fills the screen between the shell header and the tray, so nothing needs a scroll
    const top = box.getBoundingClientRect().top + window.scrollY, th_ = tray.getBoundingClientRect().height || 82;
    const nav = document.querySelector('nav.tabbar'), nr = nav && nav.getBoundingClientRect(); const bottom = nr && nr.height && nr.top > window.innerHeight * 0.6 ? nr.top : window.innerHeight;
    const h = Math.round(Math.max(250, Math.min(900, bottom + window.scrollY - top - th_ - 20))); if (Math.abs(box.offsetHeight - h) > 2) box.style.height = h + 'px'; }
  function size() { fit(); const r = box.getBoundingClientRect(); if (!r.width) return; DPR = Math.min(2, window.devicePixelRatio || 1); W = r.width; H = r.height; S = Math.max(0.56, Math.min(1.15, W / 770)); cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); makeSand(); st.moats.forEach(m => { if (m.wet) m.fill = 1e9; }); }
  function makeSand() { const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; const x = c.getContext('2d'); x.scale(DPR, DPR);
    const gr = x.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#e2cfa6'); gr.addColorStop(1, '#ecdcb9'); x.fillStyle = gr; x.fillRect(0, 0, W, H);
    let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < W * H / 55; i++) { const a = rnd(); x.fillStyle = a < .5 ? 'rgba(160,130,85,.16)' : a < .85 ? 'rgba(255,250,235,.35)' : 'rgba(110,90,60,.18)'; x.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 1.6, 1 + rnd() * 1.6); }
    for (let i = 0; i < 26; i++) { x.strokeStyle = 'rgba(170,140,95,.13)'; x.lineWidth = 2; x.beginPath(); const y = seaY() + 40 + rnd() * (H - seaY()); const x0 = rnd() * W; x.moveTo(x0, y); x.quadraticCurveTo(x0 + 40, y - 6, x0 + 80 + rnd() * 60, y); x.stroke(); }
    for (let i = 0; i < 18; i++) { x.fillStyle = 'rgba(140,125,105,.35)'; x.beginPath(); x.ellipse(rnd() * W, seaY() + 30 + rnd() * (H - seaY()), 2 + rnd() * 3, 1.5 + rnd() * 2, rnd() * 3, 0, 7); x.fill(); }
    sandTex = c; }
  function sea(t) {
    const sy = seaY();
    // wet sand band
    g.fillStyle = 'rgba(160,130,90,.22)'; g.beginPath(); g.moveTo(0, 0); for (let x = 0; x <= W; x += 20) g.lineTo(x, sy + 16 + Math.sin(x / 60 + t / 1400) * 5); g.lineTo(W, 0); g.fill();
    const gr = g.createLinearGradient(0, 0, 0, sy); gr.addColorStop(0, '#5fb0b8'); gr.addColorStop(1, '#a8dade'); g.fillStyle = gr;
    const sw = Math.sin(t / 900) * 6; g.beginPath(); g.moveTo(0, 0); for (let x = 0; x <= W; x += 14) g.lineTo(x, sy + sw + Math.sin(x / 42 + t / 700) * 4); g.lineTo(W, 0); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 4 * S; g.lineCap = 'round'; g.beginPath(); for (let x = 0; x <= W; x += 14) { const y = sy + sw + Math.sin(x / 42 + t / 700) * 4; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.45)'; g.lineWidth = 2.5 * S; for (let k = 0; k < 3; k++) { const yy = sy * (0.25 + k * 0.22); g.beginPath(); for (let x = -40; x <= W + 40; x += 16) { const y = yy + Math.sin(x / 55 + t / (900 + k * 200) + k) * 3; const xs = x + ((t / (50 + k * 20)) % 80); x === -40 ? g.moveTo(xs, y) : g.lineTo(xs, y); } g.setLineDash([26, 40]); g.stroke(); } g.setLineDash([]);
  }
  function moatDraw(t) {
    for (const m of st.moats) { const ps = m.p.map(([x, y]) => [x * W, y * H]); if (!ps.length) continue; const one = ps.length === 1;
      const path = () => { g.beginPath(); g.moveTo(ps[0][0], ps[0][1]); if (one) g.lineTo(ps[0][0] + 0.1, ps[0][1]); for (let i = 1; i < ps.length; i++) g.lineTo(ps[i][0], ps[i][1]); };
      g.lineCap = 'round'; g.lineJoin = 'round';
      path(); g.strokeStyle = 'rgba(245,232,200,.9)'; g.lineWidth = 40 * S; g.stroke(); // raised rim
      path(); g.strokeStyle = '#b89f74'; g.lineWidth = 30 * S; g.stroke();
      path(); g.strokeStyle = '#a58b62'; g.lineWidth = 18 * S; g.stroke();
      if (m.wet) { if (m.fill < 1e8 && t > m.wetAt) m.fill += 9; // points per frame
        const f = m.fill; g.strokeStyle = 'rgba(95,176,184,.92)'; g.lineWidth = 22 * S; g.beginPath(); let on = false;
        for (let i = 0; i < ps.length; i++) { const vis = Math.abs(i - (m.src || 0)) <= f; if (vis && !on) { g.moveTo(ps[i][0], ps[i][1]); on = true; } else if (vis) g.lineTo(ps[i][0], ps[i][1]); else if (on) { g.stroke(); g.beginPath(); on = false; } }
        if (on) { if (one) g.lineTo(ps[0][0] + .1, ps[0][1]); g.stroke(); }
        g.strokeStyle = 'rgba(255,255,255,.28)'; g.lineWidth = 2.2 * S; g.setLineDash([3 * S, 19 * S, 6 * S, 31 * S]); g.lineDashOffset = -t / 60; g.beginPath(); on = false;
        for (let i = 0; i < ps.length; i++) { const vis = Math.abs(i - (m.src || 0)) <= f; if (vis && !on) { g.moveTo(ps[i][0], ps[i][1] - 3 * S); on = true; } else if (vis) g.lineTo(ps[i][0], ps[i][1] - 3 * S); }
        g.stroke(); g.setLineDash([]); g.lineDashOffset = 0; }
    }
  }
  const SAND = { lit: '#f2e3c2', mid: '#e6d1a5', dark: '#c9ae80', top: '#f7ecd4', line: 'rgba(150,120,80,.35)' };
  function ellipse(x, y, rx, ry) { g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), 0, 0, Math.PI * 2); }
  function sideGrad(x0, x1) { const gr = g.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, SAND.dark); gr.addColorStop(.35, SAND.lit); gr.addColorStop(.7, SAND.mid); gr.addColorStop(1, SAND.dark); return gr; }
  function drawTower(tw_, now) {
    const T = TOWERS[tw_.type]; let w = T.w * S, h = T.h * S; const cx = tw_.x * W; let by = tw_.y * H - tw_.z;
    const age = (now - tw_.born) / 260; let k = age < 1 ? 1 - Math.pow(1 - age, 3) : 1; // plop in
    let sx = 1, sy = 1; if (age < 1.6) { const b = Math.sin(Math.min(1, age / 1.6) * Math.PI) * (1 - Math.min(1, age / 1.6)); sx = 1 + b * 0.12; sy = 1 - b * 0.1; }
    if (tw_.wig && now - tw_.wig < 500) { const q = (now - tw_.wig) / 500; sx *= 1 + Math.sin(q * 18) * 0.05 * (1 - q); }
    if (tw_.melt != null) { sy *= Math.max(0, 1 - tw_.melt); }
    if (tw_.drag) by -= 14 * S;
    w *= sx; h *= sy * k; const ry = w * 0.2, a = g.globalAlpha;
    // shadow
    if (!tw_.z || tw_.drag) { g.fillStyle = 'rgba(90,70,40,.22)'; ellipse(cx + h * 0.35 + 6 * S, (tw_.y * H) + ry * 0.5, w * 0.62 + h * 0.18, ry * 1.25); g.fill(); }
    else { g.fillStyle = 'rgba(90,70,40,.16)'; ellipse(cx + 4 * S, by + ry * 0.3, w * 0.55, ry * 0.9); g.fill(); }
    const top = by - h;
    if (tw_.type === 'square') {
      const d = w * 0.18; // box with a top face in 3/4
      g.fillStyle = sideGrad(cx - w / 2, cx + w / 2); g.beginPath(); g.rect(cx - w / 2, top, w, h); g.fill();
      g.fillStyle = SAND.top; g.beginPath(); g.moveTo(cx - w / 2, top); g.lineTo(cx + w / 2, top); g.lineTo(cx + w / 2 - d * 0.6, top - d); g.lineTo(cx - w / 2 + d * 0.6, top - d); g.closePath(); g.fill();
      g.strokeStyle = SAND.line; g.lineWidth = 1.5 * S; for (let i = 1; i < 3; i++) { const y = top + h * i / 3; g.beginPath(); g.moveTo(cx - w / 2 + 2, y); g.lineTo(cx + w / 2 - 2, y); g.stroke(); }
      g.strokeStyle = 'rgba(150,120,80,.25)'; g.strokeRect(cx - w / 2, top, w, h);
    } else {
      const wt = tw_.type === 'tall' ? w * 0.74 : tw_.type === 'round' ? w * 0.84 : w; // top width (buckets taper)
      g.fillStyle = sideGrad(cx - w / 2, cx + w / 2); g.beginPath(); g.moveTo(cx - w / 2, by); g.lineTo(cx - wt / 2, top); g.lineTo(cx + wt / 2, top); g.lineTo(cx + w / 2, by); g.ellipse(cx, by, w / 2, ry, 0, 0, Math.PI); g.closePath(); g.fill();
      g.strokeStyle = SAND.line; g.lineWidth = 1.5 * S; const rings = tw_.type === 'tall' ? 4 : 2;
      for (let i = 1; i <= rings; i++) { const q = i / (rings + 1); const yy = by - h * q, ww = w + (wt - w) * q; g.beginPath(); g.ellipse(cx, yy, ww / 2, ry * (ww / w), 0, 0.15, Math.PI - 0.15); g.stroke(); }
      if (tw_.type === 'castle') { // battlements
        const n = 5, mw = wt / (n * 2 - 1), mh = 12 * S * k; g.fillStyle = SAND.top; ellipse(cx, top, wt / 2, ry * 0.9); g.fill();
        for (let i = 0; i < n; i++) { const x0 = cx - wt / 2 + i * mw * 2; const mid = x0 + mw / 2 - cx; const yOff = Math.sqrt(Math.max(0, 1 - (mid / (wt / 2)) ** 2)) * ry * 0.9;
          g.fillStyle = sideGrad(x0 - 2, x0 + mw + 2); g.fillRect(x0, top + yOff - mh, mw, mh); g.fillStyle = SAND.top; g.fillRect(x0, top + yOff - mh - 2 * S, mw, 3 * S); }
        g.fillStyle = 'rgba(120,95,60,.55)'; g.beginPath(); const dw = 11 * S; g.moveTo(cx - dw / 2, by + ry * 0.6); g.lineTo(cx - dw / 2, by - h * 0.32); g.arc(cx, by - h * 0.32, dw / 2, Math.PI, 0); g.lineTo(cx + dw / 2, by + ry * 0.6); g.fill();
        g.fillRect(cx - 2 * S, top + h * 0.22, 4 * S, 10 * S);
      } else { g.fillStyle = SAND.top; ellipse(cx, top, wt / 2, ry * (wt / w)); g.fill(); g.strokeStyle = 'rgba(150,120,80,.3)'; g.lineWidth = 1.2 * S; g.stroke();
        g.fillStyle = 'rgba(255,255,255,.35)'; ellipse(cx - wt * 0.12, top - ry * 0.15, wt * 0.18, ry * 0.3); g.fill(); }
    }
    g.globalAlpha = a;
  }
  function drawDeco(d, now) {
    let x = d.x * W, y = d.y * H - d.z; const r = DECOS[d.kind].r * S; if (d.drag) y -= 14 * S;
    const age = (now - d.born) / 240; const k = age < 1 ? 0.6 + 0.4 * (1 - Math.pow(1 - age, 3)) + Math.sin(age * Math.PI) * 0.15 : 1;
    let rot = d.rot; if (d.wig && now - d.wig < 600) { const q = (now - d.wig) / 600; rot += Math.sin(q * 20) * 0.3 * (1 - q); }
    const al = d.melt != null ? Math.max(0, 1 - d.melt) : 1; g.save(); g.globalAlpha *= al; g.translate(x, y); g.scale(k, k);
    g.fillStyle = 'rgba(90,70,40,.2)'; ellipse(4 * S, 2 * S, r * 0.9, r * 0.3); g.fill(); g.rotate(rot);
    if (d.kind === 'shell') { const SH = kpick([['#ffb3c6', '#e05780', '#f07ea0', '#ffd1dc'], ['#ffd8a8', '#e8833a', '#f4a261', '#ffe8cc'], ['#d7c4ff', '#7e57c2', '#a68bea', '#ebe2ff'], ['#fff3b0', '#e0a800', '#f2c94c', '#fff9d6']][d.id % 4], ['#f6efe6', '#b9a58d', '#cdb9a0', '#e4d6c4']); g.fillStyle = SH[0]; g.strokeStyle = SH[1]; g.lineWidth = 1.6 * S; g.beginPath(); g.moveTo(0, r * 0.7); g.lineTo(-r, -r * 0.1); g.arc(0, -r * 0.1, r, Math.PI, 0); g.closePath(); g.fill(); g.stroke();
      g.strokeStyle = SH[2]; for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(0, r * 0.7); g.lineTo(i * r * 0.42, -r * 0.95 + Math.abs(i) * r * 0.25); g.stroke(); }
      g.fillStyle = SH[3]; g.fillRect(-r * 0.3, r * 0.55, r * 0.6, r * 0.25); }
    else if (d.kind === 'star') { const SF = kpick([['#ff8a3d', '#d84315', '#ffe0b2'], ['#ff5c8a', '#c2185b', '#ffd6e3'], ['#ffd23f', '#e09a00', '#fff6cc'], ['#a46bf5', '#5e35b1', '#ede1ff']][d.id % 4], ['#3d9aa5', '#01606b', '#d9eef0']); g.fillStyle = SF[0]; g.strokeStyle = SF[1]; g.lineWidth = 1.8 * S; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } g.closePath(); g.lineJoin = 'round'; g.fill(); g.stroke();
      g.fillStyle = SF[2]; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 5; ellipse(Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5, 1.6 * S, 1.6 * S); g.fill(); } ellipse(0, 0, 2.4 * S, 2.4 * S); g.fill(); }
    else { const hh = 48 * S; g.rotate(-rot * 0.8); g.strokeStyle = '#0d1517'; g.lineWidth = 3 * S; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -hh); g.stroke();
      const flap = Math.sin(now / 260 + d.id) * 3 * S; const fw = 30 * S, fh = 20 * S;
      const FL = kpick([['#e53935', '#b71c1c'], ['#ffd600', '#e0a800'], ['#1e88e5', '#0d47a1'], ['#43a047', '#1b5e20'], ['#8e24aa', '#4a148c'], ['#fb8c00', '#e65100']][d.id % 6], ['#ffffff', '#8a979a']); g.fillStyle = d.kind === 'rflag' ? '#017785' : FL[0]; g.strokeStyle = d.kind === 'rflag' ? '#014b54' : FL[1]; g.lineWidth = 1.4 * S;
      g.beginPath(); g.moveTo(1.5 * S, -hh); g.quadraticCurveTo(fw * 0.5, -hh - flap, fw, -hh + flap * 0.4); g.lineTo(fw - 7 * S, -hh + fh / 2); g.lineTo(fw, -hh + fh + flap * 0.4); g.quadraticCurveTo(fw * 0.5, -hh + fh - flap, 1.5 * S, -hh + fh); g.closePath(); g.fill(); g.stroke();
      if (d.kind === 'rflag') { g.fillStyle = '#fff'; g.font = `800 ${Math.round(14 * S)}px Manrope,Arial,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('R', fw * 0.42, -hh + fh / 2 + 1); }
      g.fillStyle = '#0d1517'; ellipse(0, -hh, 2.6 * S, 2.6 * S); g.fill(); }
    g.restore();
  }
  function drawGhost(now) { if (!ghost) return; const x = ghost.x, y = ghost.y; g.save(); g.globalAlpha = 0.55;
    if (TOWERS[ghost.tool]) { const under = targetAt(x, y); const T = TOWERS[ghost.tool]; const w = T.w * S, h = T.h * S; const by = under && under.lvl < 3 ? under.y * H - towerTop(under) : y;
      const bx = under && under.lvl < 3 ? under.x * W : x; // the bucket, upside down, about to plop
      g.fillStyle = kpick(ghost.tool === 'square' ? '#1e88e5' : ghost.tool === 'tall' ? '#fdd835' : ghost.tool === 'castle' ? '#43a047' : '#e53935', ghost.tool === 'square' ? '#0d1517' : ghost.tool === 'tall' ? '#7fbfc7' : ghost.tool === 'castle' ? '#4b5759' : '#017785');
      g.beginPath(); g.moveTo(bx - w / 2, by); g.lineTo(bx - w * 0.4, by - h); g.lineTo(bx + w * 0.4, by - h); g.lineTo(bx + w / 2, by); g.closePath(); g.fill();
      g.strokeStyle = '#fff'; g.lineWidth = 3 * S; g.setLineDash([6, 6]); ellipse(bx, by, w / 2, w * 0.2); g.stroke(); g.setLineDash([]); }
    else if (DECOS[ghost.tool]) { drawDeco({ kind: ghost.tool, x: x / W, y: y / H, z: 0, born: 0, rot: 0, id: 0 }, now); }
    g.restore(); }
  function drawWave(now) {
    const q = (now - wv.t0) / 2400; const sy = seaY(); let front;
    if (q < 0.45) front = sy + (H + 60 - sy) * Math.pow(q / 0.45, 0.8); else front = H + 60 - (H + 60 - sy) * Math.min(1, (q - 0.45) / 0.55);
    if (q < 0.5) { for (const o of [...st.towers, ...st.decos]) if (o.y * H < front - 10) o.melt = Math.min(1, (o.melt || 0) + 0.06); st.moats.forEach(m => { m.p = m.p.filter(([x, y]) => y * H > front - 10); }); }
    else if (st.towers.length || st.decos.length || st.moats.length) { st.towers = []; st.decos = []; st.moats = []; }
    if (q > 0.45) { g.fillStyle = `rgba(160,130,90,${0.25 * (1 - Math.min(1, (q - 0.45) / 0.55))})`; g.fillRect(0, front, W, H - front + 60); }
    const gr = g.createLinearGradient(0, sy, 0, front); gr.addColorStop(0, 'rgba(95,176,184,.95)'); gr.addColorStop(1, 'rgba(168,218,222,.8)'); g.fillStyle = gr;
    g.beginPath(); g.moveTo(0, 0); for (let x = 0; x <= W; x += 12) g.lineTo(x, front + Math.sin(x / 35 + now / 200) * 6 * S); g.lineTo(W, 0); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 7 * S; g.lineCap = 'round'; g.beginPath(); for (let x = 0; x <= W; x += 12) { const y = front + Math.sin(x / 35 + now / 200) * 6 * S; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
    g.fillStyle = 'rgba(255,255,255,.8)'; for (let x = 8; x < W; x += 22) { ellipse(x, front - 8 * S + Math.sin(x * 1.3 + now / 120) * 4 * S, 4 * S, 3 * S); g.fill(); }
    if (q >= 1) { wv = null; st.towers = []; st.decos = []; st.moats = []; }
  }
  const fps = { n: 0, t0: performance.now() }; let raf = 0;
  let costN = 0, costT = 0;
  function frame(now) {
    const c0 = performance.now(); if (!W) size(); g.setTransform(DPR, 0, 0, DPR, 0, 0);
    if (sandTex) g.drawImage(sandTex, 0, 0, W, H);
    moatDraw(now); sea(now);
    for (const it of drawOrder()) it.k === 't' ? drawTower(it.o, now) : drawDeco(it.o, now);
    if (drag && drag.moved) { if (drag.it.k === 't') drawTower(drag.it.o, now); }
    drawGhost(now); if (wv) drawWave(now);
    fps.n++; if (now - fps.t0 > 1000) { api.fps = Math.round(fps.n * 1000 / (now - fps.t0)); fps.n = 0; fps.t0 = now; }
    costT += performance.now() - c0; if (++costN >= 60) { api.ms = +(costT / costN).toFixed(2); costN = 0; costT = 0; }
    raf = requestAnimationFrame(frame);
  }
  const ro = new ResizeObserver(() => { const ow = W, oh = H; size(); }); ro.observe(box);
  window.addEventListener('resize', size); size(); setTimeout(size, 300); raf = requestAnimationFrame(frame);
  const api = {
    state: st, fps: 0, get started() { return started; }, get W() { return W; }, get H() { return H; }, get waving() { return !!wv; },
    stamp: (type, nx, ny) => stamp(type, nx * W, ny * H), deco: (kind, nx, ny) => deco(kind, nx * W, ny * H), dig: pts => dig(pts), wave, undo, tool: selTool,
    count: () => ({ towers: st.towers.length, decos: st.decos.length, moats: st.moats.length, wet: st.moats.filter(m => m.wet).length, stacked: st.towers.filter(t => t.z > 0).length, hist: hist.length }),
  };
  stage._sandcastle = api;
  return { destroy() { cancelAnimationFrame(raf); ro.disconnect(); window.removeEventListener('resize', size); window.removeEventListener('pointermove', trayMove); window.removeEventListener('pointerup', trayUp); window.removeEventListener('pointercancel', trayUp); K.destroy(); } };
}

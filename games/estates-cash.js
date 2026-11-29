// Relaxtay Estates: cash display setting (cashview-20261108). Ushey Nov 8 9:18 PM + 9:20 PM voice note: default "as is", option to change to the other views.
// Modes (estates.js): asnow (DEFAULT, the big number, unchanged) | stacks (A) | box (B, cash box) | pile (C) | small (small icon + total, tap = cash box popover) | hidden (no cash).
// Player pick: localStorage 'rp:estates:cash'. Admin default: Admin > Settings > Estates cash (GET /api/estates/config, cached in 'rp:estates:cashdef').
// estates.js imports this lazily with its own ?v= query; this module draws the bills (A/B/C) and the small-icon popover.
export const DEN = [500, 100, 50, 20, 10, 5, 1];
const T = { 1: ['#ffffff', '#3b4a51', '#c9d3d6', '#f1f4f5'], 5: ['#e4eaec', '#34444b', '#b4c2c6', '#f4f7f8'], 10: ['#cfe9ec', '#0a5862', '#94cbd1', '#eef8f9'],
  20: ['#9dd5da', '#064c54', '#67b9c1', '#e3f4f5'], 50: ['#45a9b3', '#03343a', '#2b8f99', '#d5eef0'], 100: ['#017785', '#ffffff', '#0e93a2', '#0a8c9a'], 500: ['#141a1c', '#ffffff', '#2c3538', '#22292c'] };
const NUMC = { 500: '#3fc3cf', 100: '#ffffff' };
// a "game wallet" mix rather than fewest bills, so stacks look like real play money (some of every bill)
export function breakdown(n) {
  n = Math.max(0, Math.floor(n)); const want = { 1: 5, 5: 4, 10: 4, 20: 5, 50: 2, 100: 3 }, c = {}; DEN.forEach(d => c[d] = 0); let r = n;
  for (const d of [1, 5, 10, 20, 50, 100]) { const k = Math.min(want[d], Math.floor(r / d)); c[d] += k; r -= k * d; }
  for (const d of DEN) { const k = Math.floor(r / d); c[d] += k; r -= k * d; }
  return c;
}
function sym(d) {
  const [f, ink, acc, med] = T[d], nc = NUMC[d] || ink, s = String(d), big = s.length >= 3 ? 21 : s.length == 2 ? 24 : 26;
  const wave = y => `<path d="M4 ${y} ${Array.from({ length: 12 }, (_, i) => `q2 ${i % 2 ? 3 : -3} 4 0`).join(' ')}" transform="translate(0 0)"/>`;
  return `<symbol id="rbill-${d}" viewBox="0 0 100 50">
   <rect x=".6" y=".6" width="98.8" height="48.8" rx="4.5" fill="${f}" stroke="${d >= 100 ? 'rgba(255,255,255,.55)' : 'rgba(13,21,23,.28)'}" stroke-width="1.2"/>
   <g fill="none" stroke="${acc}" stroke-width=".7" opacity=".9">${wave(8)}${wave(42)}<path d="M52 4 v42 M96 4 v42" stroke-dasharray="1 1.6"/></g>
   <rect x="3.6" y="3.6" width="92.8" height="42.8" rx="2.8" fill="none" stroke="${ink}" stroke-opacity=".38" stroke-width=".7"/>
   <ellipse cx="22" cy="25" rx="12.5" ry="15" fill="${med}" stroke="${ink}" stroke-opacity=".45" stroke-width=".8"/>
   <ellipse cx="22" cy="25" rx="10" ry="12.4" fill="none" stroke="${acc}" stroke-width=".7"/>
   <path d="M15.6 26.4 22 20.4l6.4 6M17.4 25.2v6.8h9.2v-6.8M20.6 32v-3.6h2.8V32" fill="none" stroke="${d === 500 ? '#3fc3cf' : ink}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
   <text x="65" y="12.2" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="5" letter-spacing="1.1" fill="${ink}" opacity=".8">RELAXTAY</text>
   <text x="65" y="${25 + big * .36}" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="${big}" letter-spacing="-.5" fill="${nc}">${s}</text>
   <text x="65" y="44.2" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="3.9" letter-spacing="1.3" fill="${ink}" opacity=".7">ESTATES · PLAY MONEY</text>
   <text x="93.5" y="11.6" text-anchor="end" font-family="Manrope,sans-serif" font-weight="800" font-size="6.2" fill="${ink}" opacity=".85">${s}</text>
   <text x="6.4" y="45" font-family="Manrope,sans-serif" font-weight="800" font-size="6.2" fill="${ink}" opacity=".85">${s}</text>
  </symbol>
  <symbol id="rbillm-${d}" viewBox="0 0 100 50">
   <rect x="1" y="1" width="98" height="48" rx="6" fill="${f}" stroke="${d >= 100 ? 'rgba(255,255,255,.6)' : 'rgba(13,21,23,.3)'}" stroke-width="2"/>
   <rect x="7" y="7" width="86" height="36" rx="3.5" fill="none" stroke="${ink}" stroke-opacity=".4" stroke-width="1.6"/>
   <text x="50" y="${25 + (s.length >= 3 ? 34 : 38) * .36}" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="${s.length >= 3 ? 34 : 38}" letter-spacing="-1" fill="${nc}">${s}</text>
  </symbol>`;
}
export function ensureDefs() {
  if (document.getElementById('rbill-defs')) return;
  const d = document.createElement('div'); d.id = 'rbill-defs'; d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  d.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0"><defs>${DEN.map(sym).join('')}</defs></svg>`; document.body.appendChild(d);
}
const bill = (d, cls = '', st = '', mini = false) => `<svg class="rb ${cls}" style="${st}" aria-hidden="true"><use href="#${mini ? 'rbillm' : 'rbill'}-${d}"/></svg>`;
export const CASH_CSS = `
 .rb{display:block;filter:drop-shadow(0 1px 1.2px rgba(0,0,0,.28))}
 /* A: stacks */
 .cvA{display:grid;grid-template-columns:repeat(4,1fr);gap:7px 5px;margin:4px 0 2px;align-items:end}
 .cvA .st{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px}
 .cvA .pile{position:relative;width:100%;aspect-ratio:2/1}
 .cvA .pile .rb{position:absolute;left:0;width:100%;height:auto;aspect-ratio:2/1}
 .cvA .n{font-size:11px;font-weight:800;line-height:1;opacity:.75}
 .es.nar .cvA{grid-template-columns:repeat(7,1fr);gap:4px;margin-top:5px}.es.nar .cvA .n{font-size:9.5px}
 /* B: cash box */
 .cvB{margin:6px 0 2px;position:relative}
 .cvB .lid{height:15px;margin:0 8px;border-radius:9px 9px 2px 2px;background:linear-gradient(#2b3336,#161c1e);display:flex;align-items:center;justify-content:center;color:#7fd3da;font-size:7.5px;font-weight:800;letter-spacing:.28em;box-shadow:inset 0 1px 0 rgba(255,255,255,.12)}
 .cvB .box{background:linear-gradient(#2a3235,#12181a);border-radius:10px;padding:5px;box-shadow:0 3px 6px rgba(0,0,0,.25),inset 0 1px 0 rgba(255,255,255,.12)}
 .cvB .tray{display:grid;grid-template-columns:repeat(4,1fr);gap:3px;background:#0c1113;border-radius:6px;padding:3px}
 .cvB .tray.b2{grid-template-columns:repeat(3,1fr);margin-top:3px}
 .cvB .slot{position:relative;background:linear-gradient(#d9e1e3,#f0f4f5);border-radius:4px;box-shadow:inset 0 2px 3px rgba(0,0,0,.35);display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:2px;padding:6px 3px 3px;overflow:hidden}
 .cvB .slot .stk{position:relative;width:100%;aspect-ratio:2/1}
 .cvB .tray.b2 .slot .stk{width:78%}
 .cvB .slot .rb{position:absolute;left:0;width:100%;height:auto;aspect-ratio:2/1}
 .cvB .slot .n{font-size:10.5px;font-weight:800;line-height:1;color:#0d1517}
 .cvB .slot.e .stk{opacity:.22;filter:grayscale(1)}
 .cvB .slot.e .n{color:#8a989c}
 .es.nar .cvB .lid{display:none}.es.nar .cvB .box{padding:3px;border-radius:7px}.es.nar .cvB .tray{grid-template-columns:repeat(7,1fr);gap:2px;padding:2px}.es.nar .cvB .slot{padding:4px 1px 2px}.es.nar .cvB .slot .n{font-size:8.5px}
 /* C: fanned pile */
 .cvC{position:relative;height:126px;margin:0 -8px}
 .cvC .rb{position:absolute;left:50%;bottom:42px;width:86px;height:43px;margin-left:-43px;transform-origin:50% 135%}
 .cvC .tot{position:absolute;left:50%;bottom:4px;transform:translateX(-50%);background:#fff;color:#0d1517;border-radius:999px;padding:4px 13px;font-size:21px;font-weight:800;letter-spacing:-.01em;box-shadow:0 0 0 2px #0d1517,0 4px 10px rgba(0,0,0,.28);white-space:nowrap;z-index:40;line-height:1.1}
 .es-pn.cvc .cash{display:none}
 .es.nar .cvC{height:70px;margin:0}.es.nar .cvC .rb{width:54px;height:27px;margin-left:-27px;bottom:20px}.es.nar .cvC .tot{font-size:15px;padding:2px 10px;bottom:2px}
 /* table view (cashview-20261108): the narrow strip, turned to run along the player box */
 .cvF{position:relative;flex:none;margin:2px 0}.cvF>.cvFi{position:absolute;left:0;top:0;writing-mode:horizontal-tb;transform-origin:0 0}
 .cvF .cvA{grid-template-columns:repeat(7,1fr);gap:4px;margin-top:5px}.cvF .cvA .n{font-size:9.5px}.cvF .cvB .lid{display:none}.cvF .cvB .box{padding:3px;border-radius:7px}.cvF .cvB .tray{grid-template-columns:repeat(7,1fr);gap:2px;padding:2px}.cvF .cvB .slot{padding:4px 1px 2px}.cvF .cvB .slot .n{font-size:8.5px}.cvF .cvC{height:70px;margin:0}.cvF .cvC .rb{width:54px;height:27px;margin-left:-27px;bottom:20px}.cvF .cvC .tot{font-size:15px;padding:2px 10px;bottom:2px}
 .es-cpop{position:fixed;z-index:9000;width:min(300px,calc(100vw - 20px));background:#fff;color:#0d1517;border-radius:16px;box-shadow:0 12px 34px rgba(0,0,0,.28),0 0 0 1px rgba(0,0,0,.06);padding:12px;font-family:Manrope,system-ui,sans-serif;writing-mode:horizontal-tb}
 .es-cpop .h{display:flex;align-items:center;gap:8px;margin:0 2px 8px;font-weight:800;font-size:15px}
 .es-cpop .h .dot{width:14px;height:14px;border-radius:50%;flex:none;box-shadow:0 0 0 2px #fff,0 0 0 3px rgba(0,0,0,.12)}
 .es-cpop .h .t{margin-left:auto;font-size:19px;letter-spacing:-.01em}
 .es-cpop .x{position:absolute;top:-10px;right:-10px;width:32px;height:32px;border-radius:50%;border:0;background:#0d1517;color:#fff;font:800 18px/1 Manrope,sans-serif;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.3)}
 .es-cpop .cvB{margin:0}
`;
export function cashViz(p, style, narrow) {
  if (!style || style === 'none' || p.out) return '';
  ensureDefs(); const c = breakdown(p.cash);
  if (style === 'A') {
    return `<div class="cvA" aria-label="Bills">${DEN.map(d => { const k = c[d], vis = Math.min(k, 10), step = narrow ? 1.8 : 3.2;
      if (!k) return narrow ? `<div class="st" style="opacity:.28"><div class="pile" style="border:1.5px dashed currentColor;border-radius:4px"></div><span class="n">0</span></div>` : '';
      return `<div class="st"><div class="pile" style="margin-top:${(vis - 1) * step}px">${Array.from({ length: vis }, (_, i) => bill(d, '', `bottom:${i * step}px`, true)).join('')}</div><span class="n">×${k}</span></div>`; }).join('')}</div>`;
  }
  if (style === 'B') {
    const slot = d => { const k = c[d], vis = Math.min(k, 6);
      return `<div class="slot${k ? '' : ' e'}">${k ? `<div class="stk" style="margin-top:${(vis - 1) * 1.5}px">${Array.from({ length: vis }, (_, i) => bill(d, '', `top:${-i * 1.5}px;left:${(i % 2 ? .6 : -.6) * Math.min(i, 2)}px;transform:rotate(${((i * 5) % 3 - 1) * 1.6}deg)`, true)).join('')}</div>` : `<div class="stk">${bill(d, '', 'top:0', true)}</div>`}<span class="n">${k ? '×' + k : '0'}</span></div>`; };
    return `<div class="cvB" aria-label="Cash box"><div class="lid">RELAXTAY</div><div class="box"><div class="tray">${[500, 100, 50, 20].map(slot).join('')}${narrow ? [10, 5, 1].map(slot).join('') : ''}</div>${narrow ? '' : `<div class="tray b2">${[10, 5, 1].map(slot).join('')}</div>`}</div></div>`;
  }
  if (style === 'C') {
    // pile: one bill per ~$100 of cash (min 1, max 13), biggest bills on top; grows and shrinks with cash
    const all = []; [1, 5, 10, 20, 50, 100, 500].forEach(d => { for (let i = 0; i < c[d]; i++) all.push(d); });
    const n = Math.max(1, Math.min(10, Math.round(p.cash / 170) + 1)); let pick = [];
    if (all.length <= n) pick = all; else { const seen = new Set(); for (let i = all.length - 1; i >= 0 && pick.length < n; i--) if (!seen.has(all[i])) { seen.add(all[i]); pick.push(all[i]); } for (let i = all.length - 1; i >= 0 && pick.length < n; i--) { if (pick.filter(x => x === all[i]).length < c[all[i]]) pick.push(all[i]); } pick.sort((a, b) => a - b); }
    const m = pick.length, spread = Math.min(96, 12 * (m - 1));
    // deterministic jitter so it looks like a real pile, not a perfect fan
    const jit = i => ((i * 37) % 7 - 3);
    return `<div class="cvC" aria-label="Bills">${pick.map((d, i) => { const a = m > 1 ? -spread / 2 + spread * i / (m - 1) : 0; return bill(d, '', `transform:rotate(${(a + jit(i) * .7).toFixed(1)}deg);z-index:${i + 1}`); }).join('')}<span class="tot">${p.cash < 0 ? '-$' : '$'}${Math.abs(p.cash).toLocaleString('en-US')}</span></div>`;
  }
  return '';
}

function boxHTML(p) { return cashViz(p, 'B', false); }
let POP = null, PK = -1, CSS_ON = false;
const money = n => (n < 0 ? '-$' : '$') + Math.abs(Math.round(n)).toLocaleString('en-US');
export function css() { if (CSS_ON && document.getElementById('es-cash-css')) return; const s = document.createElement('style'); s.id = 'es-cash-css'; s.textContent = CASH_CSS; document.head.appendChild(s); CSS_ON = true; }
function place(anchor) {
  if (!POP) return; const r = anchor && anchor.isConnected ? anchor.getBoundingClientRect() : null, pw = POP.offsetWidth, ph = POP.offsetHeight, vw = window.innerWidth, vh = window.innerHeight;
  let x = (vw - pw) / 2, y = (vh - ph) / 2;
  if (r && r.width) { x = Math.min(Math.max(10, r.left + r.width / 2 - pw / 2), vw - pw - 10); y = r.bottom + 8; if (y + ph > vh - 10) y = r.top - ph - 8; if (y < 10) y = Math.max(10, (vh - ph) / 2); }
  POP.style.left = Math.round(x) + 'px'; POP.style.top = Math.round(y) + 'px';
}
export function openBox(p, k, anchor) {
  ensureDefs(); css(); closeBox(); PK = k;
  POP = document.createElement('div'); POP.className = 'es-cpop'; POP.setAttribute('role', 'dialog'); POP.setAttribute('aria-label', p.name + ' cash');
  POP.innerHTML = body(p); document.body.appendChild(POP); place(anchor);
  POP.addEventListener('click', e => { if (e.target.closest('.x')) closeBox(); });
  setTimeout(() => { if (POP) { document.addEventListener('pointerdown', outside, true); window.addEventListener('resize', closeBox); } }, 0);
}
function body(p) { return `<button class="x" aria-label="Close">\u00d7</button><div class="h"><span class="dot" style="background:${p.color}"></span>${p.name}<span class="t">${money(p.cash)}</span></div>${boxHTML(p)}`; }
function outside(e) { if (POP && !POP.contains(e.target) && !(e.target.closest && e.target.closest('[data-cash]'))) closeBox(); }
export function updateBox(players) { if (!POP || PK < 0) return; const p = players[PK]; if (!p || p.out) { closeBox(); return; } POP.innerHTML = body(p); }
export function boxFor() { return POP ? PK : -1; }
export function closeBox() { if (POP) { POP.remove(); POP = null; } PK = -1; document.removeEventListener('pointerdown', outside, true); window.removeEventListener('resize', closeBox); }

css();

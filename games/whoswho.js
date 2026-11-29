// Who's Who: each side has a secret resort character from the same board of 24. Ask yes/no questions ("Wearing a hat?"),
// flip down the faces that don't fit, and guess Relaxtay's person before Relaxtay guesses yours. Original characters, drawn here.
// Variants: easy / medium / hard (how smart Relaxtay is) and a 2-player pass-and-play mode (no points).
// [name, hat 0 none 1 sun hat 2 cap 3 chef hat, glasses, beard, hair L long S short B bald, hair color d dark g grey l light,
//  shirt t teal k black w white g grey, item 0 none 1 drink 2 racket 3 ice cream 4 towel, big smile, earrings, skin 0-2, role]
const RAW = [
  ['Ava', 0, 1, 0, 'L', 'g', 'g', 1, 0, 1, 2, 'Pool guest'],
  ['Finn', 2, 1, 1, 'L', 'g', 'g', 2, 0, 0, 1, 'Tennis coach'],
  ['Cleo', 0, 1, 0, 'L', 'g', 't', 4, 1, 1, 0, 'Lifeguard'],
  ['Hugo', 0, 1, 1, 'S', 'g', 'k', 0, 1, 0, 2, 'Guest'],
  ['Wes', 3, 1, 0, 'S', 'd', 'w', 3, 1, 0, 2, 'Chef'],
  ['Theo', 2, 0, 0, 'S', 'l', 'k', 3, 0, 0, 0, 'Golf pro'],
  ['Ella', 3, 0, 0, 'L', 'g', 't', 0, 1, 1, 1, 'Chef'],
  ['Sam', 2, 0, 0, 'B', 'd', 'w', 4, 1, 0, 2, 'Lifeguard'],
  ['Gia', 1, 1, 0, 'S', 'g', 'w', 1, 0, 1, 2, 'Pool guest'],
  ['Ben', 2, 0, 1, 'B', 'g', 't', 0, 1, 0, 1, 'Golf pro'],
  ['Iris', 0, 1, 0, 'L', 'd', 'w', 3, 0, 1, 2, 'Beach guest'],
  ['Leo', 1, 0, 0, 'S', 'g', 'k', 3, 1, 0, 1, 'Beach guest'],
  ['Lena', 0, 0, 0, 'L', 'g', 'w', 0, 0, 0, 0, 'Guest'],
  ['Jack', 0, 1, 1, 'S', 'd', 'k', 1, 0, 0, 0, 'Pool guest'],
  ['Nora', 0, 0, 0, 'L', 'l', 'k', 0, 1, 1, 0, 'Guest'],
  ['Pia', 2, 0, 0, 'L', 'l', 't', 0, 0, 0, 1, 'Golf pro'],
  ['Rosa', 3, 1, 0, 'L', 'd', 'k', 0, 1, 1, 1, 'Chef'],
  ['Milo', 3, 0, 1, 'L', 'l', 'w', 0, 1, 0, 1, 'Chef'],
  ['Tess', 0, 1, 0, 'S', 'g', 'g', 2, 1, 1, 1, 'Tennis coach'],
  ['Dev', 0, 0, 1, 'B', 'g', 'g', 0, 1, 0, 2, 'Guest'],
  ['Uma', 0, 1, 0, 'L', 'l', 'w', 2, 0, 0, 2, 'Tennis coach'],
  ['Vic', 0, 1, 0, 'B', 'g', 'k', 0, 0, 0, 1, 'Guest'],
  ['Zara', 3, 1, 0, 'L', 'd', 't', 0, 0, 1, 1, 'Chef'],
  ['Omar', 3, 0, 1, 'S', 'l', 'w', 4, 0, 0, 0, 'Chef']];
export const PEOPLE = RAW.map(([name, hat, gl, beard, hair, hc, sh, item, smile, ear, skin, role], i) => ({ i, name, hat, gl: !!gl, beard: !!beard, hair, hc, sh, item, smile: !!smile, ear: !!ear, skin, role }));
export const QS = [
  ['hat', 'Wearing a hat?', p => p.hat > 0], ['glasses', 'Wearing glasses?', p => p.gl], ['beard', 'Has a beard?', p => p.beard],
  ['long', 'Long hair?', p => p.hair === 'L'], ['short', 'Short hair?', p => p.hair === 'S'], ['bald', 'Bald?', p => p.hair === 'B'],
  ['dark', 'Dark hair?', p => p.hair !== 'B' && p.hc === 'd'], ['grey', 'Grey hair?', p => p.hair !== 'B' && p.hc === 'g'], ['light', 'Light hair?', p => p.hair !== 'B' && p.hc === 'l'],
  ['teal', 'Teal shirt?', p => p.sh === 't'], ['black', 'Black shirt?', p => p.sh === 'k'], ['white', 'White shirt?', p => p.sh === 'w'], ['greysh', 'Grey shirt?', p => p.sh === 'g'],
  ['item', 'Holding something?', p => p.item > 0], ['smile', 'Big smile?', p => p.smile], ['ear', 'Wearing earrings?', p => p.ear],
  ['chef', 'Chef’s hat?', p => p.hat === 3], ['cap', 'Wearing a cap?', p => p.hat === 2], ['staff', 'Works at the resort?', p => !/guest/i.test(p.role)]
].map(([id, q, f]) => ({ id, q, f }));
const qById = id => QS.find(q => q.id === id);
export const truth = (qid, i) => !!qById(qid).f(PEOPLE[i]);
// ---------- faces ----------
const SKIN = ['#f4f5f3', '#e3e6e4', '#cfd5d3'], HAIR = { d: '#1f2729', g: '#8a9597', l: '#eceff0' }, SHIRT = { t: '#017785', k: '#0d1517', w: '#ffffff', g: '#8a9597' }, LINE = '#9aa6a8', INKC = '#0d1517';
export function face(p) {
  const sk = SKIN[p.skin], hc = HAIR[p.hc], ho = p.hc === 'l' ? ` stroke="${LINE}" stroke-width="1"` : '', so = ` stroke="${LINE}" stroke-width="1"`;
  let s = `<svg viewBox="0 0 100 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">`;
  if (p.hair === 'L') s += `<path d="M27 50C26 24 74 24 73 50L77 98C66 103 34 103 23 98Z" fill="${hc}"${ho}/>`;
  s += `<path d="M13 112C13 92 28 83 50 83S87 92 87 112Z" fill="${SHIRT[p.sh]}"${p.sh === 'w' ? so : ''}/>`;
  if (p.item === 4) s += `<path d="M30 86L44 112H34L22 92Z" fill="#fff"${so}/><path d="M26 88l12 22" stroke="#017785" stroke-width="3"/>`;
  s += `<rect x="43" y="66" width="14" height="20" rx="5" fill="${sk}"${so}/>`;
  s += `<circle cx="29" cy="53" r="4.5" fill="${sk}"${so}/><circle cx="71" cy="53" r="4.5" fill="${sk}"${so}/>`;
  s += `<ellipse cx="50" cy="51" rx="21" ry="23" fill="${sk}"${so}/>`;
  if (p.hair === 'S' || p.hair === 'L') s += `<path d="M28.5 50C27 24 73 24 71.5 50C69 41 61 34 50 34S31 41 28.5 50Z" fill="${hc}"${ho}/>`;
  if (p.hair === 'B') s += `<path d="M40 33q6-3 12-1" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".9"/>`;
  if (p.ear) s += `<circle cx="28.5" cy="60" r="2.8" fill="#017785"/><circle cx="71.5" cy="60" r="2.8" fill="#017785"/>`;
  if (p.beard) s += `<path d="M29.5 54C31 77 43 79 50 79S69 77 70.5 54C66 64 59 67 50 67S34 64 29.5 54Z" fill="${p.hair === 'B' ? HAIR.d : hc}"${ho}/>`;
  s += `<circle cx="42" cy="50" r="2.5" fill="${INKC}"/><circle cx="58" cy="50" r="2.5" fill="${INKC}"/>`;
  s += `<path d="M37.5 44.5q4.5-2.5 9 0M53.5 44.5q4.5-2.5 9 0" stroke="${p.hair === 'B' || p.hc === 'l' ? '#6b7678' : hc}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
  if (p.gl) s += `<g fill="none" stroke="${INKC}" stroke-width="2.2"><circle cx="42" cy="50" r="6.6"/><circle cx="58" cy="50" r="6.6"/><path d="M48.6 50h2.8M35.4 49l-5-2M64.6 49l5-2"/></g>`;
  s += p.smile ? `<path d="M41.5 59.5Q50 70 58.5 59.5Z" fill="#fff" stroke="${INKC}" stroke-width="2" stroke-linejoin="round"/>` : `<path d="M44.5 61.5Q50 64.5 55.5 61.5" fill="none" stroke="${INKC}" stroke-width="2" stroke-linecap="round"/>`;
  if (p.hat === 1) s += `<ellipse cx="50" cy="35" rx="35" ry="7.5" fill="#b3dde2"${so}/><path d="M34 35C34 15 66 15 66 35Z" fill="#b3dde2"${so}/><rect x="34.5" y="29" width="31" height="4.5" fill="#017785"/>`;
  if (p.hat === 2) s += `<path d="M28.5 41C28 19 72 19 71.5 41Z" fill="#017785"/><path d="M60 40.5q16-3 22 1.5q-8 3-22 1.5Z" fill="#014b54"/><circle cx="50" cy="21.5" r="2.2" fill="#014b54"/>`;
  if (p.hat === 3) s += `<g fill="#fff"${so}><rect x="35" y="22" width="30" height="16" rx="2"/><circle cx="38" cy="20" r="8.5"/><circle cx="62" cy="20" r="8.5"/><circle cx="50" cy="15" r="11"/></g><rect x="35.5" y="30" width="29" height="7.5" fill="#fff"/><path d="M35 37.5h30" stroke="${LINE}"/>`;
  if (p.item === 1) s += `<path d="M75 82h16l-3 22h-10Z" fill="#b3dde2"${so}/><path d="M76 88h14" stroke="#017785" stroke-width="3"/><path d="M85 82l4-12h4" stroke="${INKC}" stroke-width="1.8" fill="none"/><circle cx="83" cy="104" r="5.5" fill="${sk}"${so}/>`;
  if (p.item === 2) s += `<path d="M84 98l4 14" stroke="${INKC}" stroke-width="4" stroke-linecap="round"/><ellipse cx="81" cy="82" rx="10" ry="13" fill="#d9eef0" stroke="${INKC}" stroke-width="2.4"/><path d="M75 76h12M74 82h14M75 88h12M78 71v22M84 71v22" stroke="#017785" stroke-width="1"/><circle cx="86" cy="104" r="5.5" fill="${sk}"${so}/>`;
  if (p.item === 3) s += `<path d="M76 84h14l-7 20Z" fill="#c9b9a0" stroke="#8a9597" stroke-width="1"/><circle cx="83" cy="80" r="7.5" fill="#d9eef0"${so}/><circle cx="83" cy="73" r="5.5" fill="#fff"${so}/><circle cx="83" cy="104" r="5.5" fill="${sk}"${so}/>`;
  return s + `</svg>`;
}
const BACK = `<svg viewBox="0 0 100 112" aria-hidden="true"><rect width="100" height="112" rx="10" fill="#017785"/><rect x="6" y="6" width="88" height="100" rx="7" fill="none" stroke="#b3dde2" stroke-opacity=".5" stroke-width="2"/><path d="M30 34l40 44M70 34L30 78M38 78l12-14 12 14" stroke="#fff" stroke-opacity=".9" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`;
// ---------- Relaxtay's brain ----------
export function pickQuestion(cands, asked, level, rnd) {
  rnd = rnd || Math.random; const opts = QS.filter(q => !asked.has(q.id)).map(q => { const y = cands.filter(i => q.f(PEOPLE[i])).length; return { q, y, v: Math.min(y, cands.length - y) }; }).filter(o => o.v > 0);
  if (!opts.length) return null;
  opts.sort((a, b) => a.v - b.v); const half = Math.max(1, Math.ceil(opts.length / 2));
  if (level === 'easy') return opts[Math.floor(rnd() * half)].q;   // narrow questions: slow to corner you
  if (level === 'medium') return opts[opts.length - 1 - Math.floor(rnd() * half)].q;   // usually a good split
  const best = Math.max(...opts.map(o => o.v)), top = opts.filter(o => o.v === best); return top[Math.floor(rnd() * top.length)].q;
}
export function wantsGuess(n, level, rnd) { rnd = rnd || Math.random; if (n <= 1) return true; if (level === 'easy') return n <= 3 && rnd() < .45; if (level === 'medium') return n === 2 && rnd() < .4; return n === 2 && rnd() < .5; }
export function mount(stage, ctx) {
  if (ctx.variant && ctx.variant.friend) { let F = null, dead = false; import('./whoswho-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, { PEOPLE, QS, face, BACK }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev2-whoswho: Play on 2 phones (whoswho-friend.js)
  const V = ctx.variant || {}, PASS = !!V.pass, LV = V.ai || 'medium', SOFT = LV === 'easy' && !PASS; // easy: a wrong guess only costs the turn, and the No's flip down by themselves
  const rnd = Math.random, pick = a => a[Math.floor(rnd() * a.length)];
  const NAMES = ['Player 1', 'Player 2'];
  const S = { state: 'ready', turn: 0, secret: [0, 0], down: [new Set(), new Set()], asked: [new Map(), new Map()], cands: PEOPLE.map(p => p.i), rxAsked: new Set(), guessing: false, peek: false, log: [], t0: 0 };
  S.secret[0] = Math.floor(rnd() * 24); do { S.secret[1] = Math.floor(rnd() * 24); } while (S.secret[1] === S.secret[0]);
  const opp = t => 1 - t, me = () => PASS ? S.turn : 0, nm = t => PASS ? NAMES[t] : t ? 'Relaxtay' : 'You';
  stage.innerHTML = `<style>
  .ww-wrap{position:relative;display:flex;flex-direction:column;gap:10px;width:100%;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  .ww-hud{display:flex;gap:8px}.ww-hud div{flex:1 1 0;background:var(--t50);border-radius:12px;padding:6px 10px;display:flex;align-items:baseline;gap:6px;white-space:nowrap;min-width:0;overflow:hidden}
  .ww-hud b{font-size:17px;color:var(--brand-dd);overflow:hidden;text-overflow:ellipsis}.ww-hud small{font-weight:700;color:var(--muted);font-size:12px}.ww-hud div.on{background:var(--brand)}.ww-hud div.on b,.ww-hud div.on small{color:#fff}
  .ww-board{position:relative;display:grid;gap:8px;touch-action:none}
  .ww-c{position:relative;border:0;padding:0;background:transparent;touch-action:manipulation;-webkit-tap-highlight-color:transparent;min-height:56px}
  .ww-in{position:absolute;inset:0}
  .ww-c.flip .ww-in{animation:wwFl .32s ease}@keyframes wwFl{0%{transform:scaleX(1)}50%{transform:scaleX(.04)}100%{transform:scaleX(1)}}
  .ww-f,.ww-b{position:absolute;inset:0;border-radius:12px;overflow:hidden}
  .ww-f{background:#fff;border:2px solid var(--t100);display:flex;flex-direction:column;box-shadow:0 1px 3px rgba(1,60,68,.08)}
  .ww-f svg{flex:1;min-height:0;width:100%;display:block;background:linear-gradient(#eef7f8,#fff)}
  .ww-f .n{font-weight:800;font-size:14px;line-height:1.1;padding:3px 2px 4px;color:var(--ink);text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .ww-b{display:none}.ww-b svg{width:100%;height:100%;display:block}
  .ww-c.down .ww-f{display:none}.ww-c.down .ww-b{display:block}
  .ww-board.guess .ww-c:not(.down) .ww-f{border-color:var(--brand);box-shadow:0 0 0 3px var(--t200)}
  .ww-bar{display:flex;gap:8px;align-items:stretch}
  .ww-me{flex:none;display:flex;align-items:center;gap:8px;background:var(--t50);border:0;border-radius:16px;padding:4px 10px 4px 4px;min-height:64px;touch-action:manipulation;text-align:left}
  .ww-me .pic{width:52px;height:58px;border-radius:10px;overflow:hidden;background:#fff;border:2px solid var(--t200)}.ww-me .pic svg{width:100%;height:100%;display:block}
  .ww-me small{display:block;font-size:11px;font-weight:800;color:var(--muted);text-transform:uppercase;letter-spacing:.05em}.ww-me b{font-size:16px;color:var(--brand-dd)}
  .ww-btn{flex:1 1 0;min-height:64px;min-width:58px;border:2px solid var(--t200);border-radius:16px;background:#fff;color:var(--brand-dd);font:800 16px Manrope,system-ui,sans-serif;touch-action:manipulation;padding:0 8px}
  .ww-btn.pri{background:var(--brand);border-color:var(--brand);color:#fff}.ww-btn[disabled]{opacity:.4}.ww-btn.on{background:var(--brand-dd);border-color:var(--brand-dd);color:#fff}
  .ww-ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:14px;background:rgba(13,21,23,.34);border-radius:16px;z-index:5}
  .ww-card{background:#fff;border-radius:22px;padding:20px 18px 16px;box-shadow:0 10px 40px rgba(13,21,23,.3);text-align:center;width:min(96%,460px);max-height:100%;overflow:auto;touch-action:pan-y}
  .ww-card img.lg{width:min(58%,200px);height:auto;display:block;margin:0 auto 8px}
  .ww-card h3{font-family:Gilda,Georgia,serif;font-size:26px;color:var(--ink);margin:2px 0 6px}.ww-card p{margin:0 0 12px;color:var(--ink2);font-size:15px;line-height:1.4}
  .ww-card .k{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--brand);margin-bottom:2px}
  .ww-go{display:block;width:100%;min-height:58px;border:0;border-radius:16px;background:var(--brand);color:#fff;font:800 18px Manrope,system-ui,sans-serif;touch-action:manipulation;margin-top:8px}
  .ww-go.line{background:#fff;color:var(--brand-dd);border:2px solid var(--t200)}
  .ww-row{display:flex;gap:8px}.ww-row .ww-go{flex:1}
  .ww-ans{font:400 40px/1.1 Gilda,Georgia,serif;color:var(--brand-dd);margin:4px 0 6px}
  .ww-big{width:120px;height:136px;margin:4px auto 8px;border-radius:14px;overflow:hidden;border:2px solid var(--t200)}.ww-big svg{width:100%;height:100%;display:block;background:linear-gradient(#eef7f8,#fff)}
  .ww-qs{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:8px 0 4px;text-align:left}
  .ww-q{min-height:56px;border:2px solid var(--t200);border-radius:14px;background:#fff;color:var(--ink);font:700 15px Manrope,system-ui,sans-serif;padding:6px 10px;text-align:left;touch-action:manipulation;display:flex;align-items:center;justify-content:space-between;gap:6px}
  .ww-q:active{background:var(--t50)}.ww-q[disabled]{background:var(--soft);color:var(--muted);border-color:var(--line)}
  .ww-q i{font-style:normal;font-size:12px;font-weight:800;color:#fff;background:var(--brand);border-radius:8px;padding:2px 7px}.ww-q i.no{background:var(--muted)}
  .ww-log{font-size:13px;color:var(--muted);font-weight:700;text-align:center;min-height:18px}
  .ww-shake{animation:wwS .4s}@keyframes wwS{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
  @media (max-width:600px){.ww-f .n{font-size:12px}.ww-hud b{font-size:15px}.ww-btn{font-size:14px}.ww-me b{font-size:14px}.ww-me .pic{width:44px;height:50px}.ww-qs{grid-template-columns:1fr 1fr}.ww-q{font-size:14px}}
  </style><div class="ww-wrap" id="wwWrap"><div class="ww-hud"><div id="wwH0"><small>${PASS ? '' : 'You'}</small><b id="wwA">24 up</b></div><div id="wwH1"><small>${PASS ? '' : 'Relaxtay'}</small><b id="wwB">24 left</b></div></div>
  <div class="ww-board" id="wwBoard">${PEOPLE.map(p => `<button class="ww-c" data-i="${p.i}" aria-label="${p.name}, ${p.role}"><div class="ww-in"><div class="ww-f">${face(p)}<div class="n">${p.name}</div></div><div class="ww-b">${BACK}</div></div></button>`).join('')}</div>
  <div class="ww-log" id="wwLog"></div>
  <div class="ww-bar"><button class="ww-me" id="wwMe"><span class="pic" id="wwMeP"></span><span><small id="wwMeK">Your person</small><b id="wwMeN"></b></span></button><button class="ww-btn pri" id="wwAsk">Ask a question</button><button class="ww-btn" id="wwGuess">Guess who</button></div>
  <div class="ww-ov" id="wwO"><div class="ww-card"><img class="lg" src="/play-preview/img/logo.png" alt="Relaxtay"><div class="k">Who’s Who · ${PASS ? '2 players' : V.short || ''}</div><h3>Who’s Who</h3><p>${PASS ? 'Each player gets a secret resort character. Take turns asking yes or no questions, flip down the faces that don’t fit, and be the first to guess the other player’s person.' : 'You and Relaxtay each have a secret resort character. Take turns asking yes or no questions, flip down the faces that don’t fit, and guess Relaxtay’s person first.'}${SOFT ? ' On Easy, a wrong guess only costs your turn.' : ' A wrong guess loses the game.'}</p><button class="ww-go" id="wwGo">Start</button></div></div></div>`;
  const $ = s => stage.querySelector(s), WRAP = $('#wwWrap'), BOARD = $('#wwBoard'), OV = $('#wwO'), LOG = $('#wwLog');
  let destroyed = false, timers = []; const later = (f, ms) => { const t = setTimeout(() => { if (!destroyed) f(); }, ms); timers.push(t); return t; };
  const cards = [...BOARD.querySelectorAll('.ww-c')];
  // ---------- layout: fill the width, fit the board between the header and the action bar ----------
  function layout() { const top = document.querySelector('.top'), tab = document.querySelector('.tabbar'), topH = top ? top.getBoundingClientRect().height : 0,
      tabH = tab && getComputedStyle(tab).display !== 'none' ? tab.getBoundingClientRect().height : 0, vh = window.innerHeight, W = WRAP.getBoundingClientRect().width || 360;
    const STE = document.getElementById('status'), off = BOARD.getBoundingClientRect().top - (STE || WRAP).getBoundingClientRect().top, below = Math.max(0, WRAP.getBoundingClientRect().bottom - BOARD.getBoundingClientRect().bottom) + 4, room = Math.max(220, __f1Lim() - (BOARD.getBoundingClientRect().top + window.scrollY) - below);  /* fit1-20261108: fit at the page top, no scrolling */
    let best = null; for (const cols of [4, 6, 8]) { const rows = 24 / cols, cw = (W - 8 * (cols - 1)) / cols, ch = Math.min(cw * 1.3, (room - 8 * (rows - 1)) / rows); if (ch < cw * .8 || cw < 44) continue; const area = cw * ch; if (!best || area > best.area) best = { cols, cw, ch, area }; }
    if (!best) { const cols = W < 600 ? 4 : 6, rows = 24 / cols, cw = (W - 8 * (cols - 1)) / cols; best = { cols, cw, ch: Math.max(cw * .95, (room - 8 * (rows - 1)) / rows) }; }
    BOARD.style.gridTemplateColumns = `repeat(${best.cols}, 1fr)`; BOARD.style.gridAutoRows = Math.round(best.ch) + 'px'; api.cols = best.cols; }
  function scrollIn() { if (__f1Over(stage) <= 0.5) { if (window.scrollY > 0) window.scrollTo({ top: 0 }); return; } const top = document.querySelector('.top'), topH = top ? top.getBoundingClientRect().height : 0, r = (document.getElementById('status') || WRAP).getBoundingClientRect(); window.scrollTo({ top: Math.max(0, window.scrollY + r.top - topH - 6) }); }
  // ---------- view ----------
  function paint() { const t = me(), dn = S.down[t]; cards.forEach((c, i) => { const d = dn.has(i); if (c.classList.contains('down') !== d) { c.classList.toggle('down', d); if (S.state !== 'hand') { c.classList.remove('flip'); void c.offsetWidth; c.classList.add('flip'); } } });
    const up = 24 - dn.size; if (PASS) { $('#wwH0').innerHTML = `<small>${NAMES[0]}</small><b>${24 - S.down[0].size} up</b>`; $('#wwH1').innerHTML = `<small>${NAMES[1]}</small><b>${24 - S.down[1].size} up</b>`; $('#wwH0').classList.toggle('on', S.turn === 0 && S.state !== 'ready'); $('#wwH1').classList.toggle('on', S.turn === 1 && S.state !== 'ready'); }
    else { $('#wwA').textContent = up + ' up'; $('#wwB').textContent = S.cands.length + ' left'; $('#wwH0').classList.toggle('on', S.turn === 0 && S.state === 'you'); $('#wwH1').classList.toggle('on', S.turn === 1 && S.state !== 'ready' && S.state !== 'over'); }
    const sp = PEOPLE[S.secret[t]], show = !PASS || S.peek; $('#wwMeP').innerHTML = show ? face(sp) : BACK; $('#wwMeN').textContent = show ? sp.name : 'Tap to peek'; $('#wwMeK').textContent = PASS ? NAMES[t] + '’s person' : 'Your person';
    const can = S.state === 'you'; $('#wwAsk').disabled = !can; $('#wwGuess').disabled = !can; $('#wwGuess').classList.toggle('on', S.guessing); $('#wwGuess').textContent = S.guessing ? 'Cancel guess' : 'Guess who';
    BOARD.classList.toggle('guess', S.guessing); }
  function card(html) { OV.innerHTML = `<div class="ww-card">${html}</div>`; OV.style.display = ''; }
  const hide = () => { OV.style.display = 'none'; OV.innerHTML = ''; };
  const log = t => { LOG.textContent = t; };
  // ---------- turns ----------
  function yourTurn() { S.state = 'you'; S.guessing = false; paint();
    const n = 24 - S.down[me()].size; ctx.status(PASS ? `${NAMES[S.turn]}: ask a question or guess.` : n <= 1 ? 'One face left! Tap Guess who.' : 'Your turn: ask Relaxtay a question, or guess.'); }
  function start() { if (S.state !== 'ready') return; hide(); S.t0 = Date.now(); scrollIn(); layout();
    if (PASS) { handover(0); return; } yourTurn(); }
  function handover(t) { S.turn = t; S.state = 'hand'; S.peek = false; S.guessing = false; paint();
    card(`<div class="k">Pass the device</div><h3>${NAMES[t]}’s turn</h3><p>${NAMES[t]}, tap Ready. Tap your person card to peek at it, and keep it secret!</p><button class="ww-go" id="wwRdy">Ready</button>`);
    ctx.status(`Pass to ${NAMES[t]}.`); $('#wwRdy').onclick = () => { hide(); yourTurn(); }; }
  function openAsk() { if (S.state !== 'you') return; S.guessing = false; paint(); const A = S.asked[me()];
    card(`<div class="k">${PASS ? `Ask ${NAMES[opp(S.turn)]}` : 'Ask Relaxtay'}</div><h3>Pick a question</h3><div class="ww-qs">${QS.map(q => `<button class="ww-q" data-q="${q.id}" ${A.has(q.id) ? 'disabled' : ''}>${q.q}${A.has(q.id) ? `<i class="${A.get(q.id) ? '' : 'no'}">${A.get(q.id) ? 'Yes' : 'No'}</i>` : ''}</button>`).join('')}</div><button class="ww-go line" id="wwX">Back</button>`);
    OV.querySelectorAll('.ww-q').forEach(b => b.onclick = () => ask(b.dataset.q)); $('#wwX').onclick = () => { hide(); paint(); }; }
  function ask(qid) { if (S.state !== 'you') return; const t = me(), q = qById(qid), yes = q.f(PEOPLE[S.secret[opp(S.turn)]]); S.asked[t].set(qid, yes); S.state = 'answer';
    const misfit = PEOPLE.filter(p => !S.down[t].has(p.i) && q.f(p) !== yes).map(p => p.i);
    log(`${nm(S.turn)} asked “${q.q}” ${nm(opp(S.turn))}: ${yes ? 'Yes' : 'No'}.`);
    card(`<div class="k">${PASS ? NAMES[opp(S.turn)] + '’s person' : 'Relaxtay says'}</div><p style="margin:2px 0 0;font-weight:700">${q.q}</p><div class="ww-ans" id="wwAns">${yes ? 'Yes!' : 'No!'}</div><p>${misfit.length ? `${misfit.length} face${misfit.length > 1 ? 's don’t' : ' doesn’t'} fit. ${SOFT ? 'They flip down now.' : 'Flip them down, or tap faces yourself.'}` : 'No new faces to flip down.'}</p>${misfit.length && !SOFT ? `<div class="ww-row"><button class="ww-go line" id="wwSelf">I’ll flip them</button><button class="ww-go" id="wwFlip">Flip ${misfit.length} down</button></div>` : `<button class="ww-go" id="wwOk">OK</button>`}`);
    const next = () => { hide(); paint(); later(endTurn, 350); };
    if (SOFT && misfit.length) { later(() => { misfit.forEach(i => S.down[t].add(i)); paint(); }, 250); }
    if ($('#wwFlip')) { $('#wwFlip').onclick = () => { misfit.forEach(i => S.down[t].add(i)); next(); }; $('#wwSelf').onclick = () => { S.state = 'flipself'; hide(); paint(); ctx.status('Tap the faces that don’t fit to flip them down, then tap Done flipping.'); selfBar(); }; }
    else $('#wwOk').onclick = next; }
  function selfBar() { const b = $('#wwAsk'); b.disabled = false; b.textContent = 'Done flipping'; b.onclick = () => { b.textContent = 'Ask a question'; b.onclick = openAsk; S.state = 'answer'; paint(); later(endTurn, 250); }; }
  function endTurn() { if (S.state === 'over') return; if (PASS) { handover(opp(S.turn)); return; } rxTurn(); }
  // ---------- Relaxtay's turn ----------
  function rxTurn() { S.turn = 1; S.state = 'rx'; paint(); ctx.status('Relaxtay is thinking…');
    later(() => { if (wantsGuess(S.cands.length, LV, rnd)) { rxGuess(); return; } const q = pickQuestion(S.cands, S.rxAsked, LV, rnd); if (!q) { rxGuess(); return; } S.rxAsked.add(q.id); S.rxQ = q;
      card(`<div class="k">Relaxtay asks</div><h3>${q.q}</h3><p>Look at your person, ${PEOPLE[S.secret[0]].name}, and answer honestly.</p><div class="ww-big">${face(PEOPLE[S.secret[0]])}</div><div class="ww-row"><button class="ww-go" id="wwYes">Yes</button><button class="ww-go" id="wwNo">No</button></div>`);
      ctx.status(`Relaxtay asks: ${q.q}`); $('#wwYes').onclick = () => rxAnswer(true); $('#wwNo').onclick = () => rxAnswer(false); }, 700); }
  function rxAnswer(yes) { const q = S.rxQ; if (!q || S.state !== 'rx') return; const real = q.f(PEOPLE[S.secret[0]]);
    if (yes !== real) { const c = OV.querySelector('.ww-card'); c.classList.remove('ww-shake'); void c.offsetWidth; c.classList.add('ww-shake'); const p = c.querySelector('p'); p.innerHTML = `Look again at ${PEOPLE[S.secret[0]].name}: the answer is <b>${real ? 'Yes' : 'No'}</b>.`; api.corrected = (api.corrected || 0) + 1; return; }
    const before = S.cands.length; S.cands = S.cands.filter(i => q.f(PEOPLE[i]) === yes); S.rxQ = null; log(`Relaxtay asked “${q.q}” You: ${yes ? 'Yes' : 'No'}. Relaxtay flipped down ${before - S.cands.length}.`); hide(); S.turn = 0; yourTurn(); }
  function rxGuess() { const g = pick(S.cands), right = g === S.secret[0], gp = PEOPLE[g];
    card(`<div class="k">Relaxtay guesses</div><h3>Is it ${gp.name}?</h3><div class="ww-big">${face(gp)}</div><p id="wwRg">…</p>`); ctx.status(`Relaxtay guesses ${gp.name}…`);
    later(() => { if (right) { $('#wwRg').textContent = `Yes! Relaxtay found your person, ${gp.name}.`; finish(false, `Relaxtay guessed your person, ${gp.name}. Relaxtay’s person was ${PEOPLE[S.secret[1]].name}.`); return; }
      S.cands = S.cands.filter(i => i !== g);
      if (SOFT) { $('#wwRg').innerHTML = `No, your person is ${PEOPLE[S.secret[0]].name}. Your turn!`; OV.querySelector('.ww-card').insertAdjacentHTML('beforeend', '<button class="ww-go" id="wwOk">OK</button>'); $('#wwOk').onclick = () => { hide(); S.turn = 0; yourTurn(); }; log(`Relaxtay guessed ${gp.name}: wrong!`); return; }
      $('#wwRg').textContent = `No! Your person is ${PEOPLE[S.secret[0]].name}. Relaxtay guessed wrong.`; finish(true, `Relaxtay guessed ${gp.name}, but your person was ${PEOPLE[S.secret[0]].name}.`); }, 1100); }
  // ---------- guessing and flipping ----------
  function toggleGuess() { if (S.state !== 'you') return; S.guessing = !S.guessing; paint(); ctx.status(S.guessing ? `Tap the face you think is ${PASS ? NAMES[opp(S.turn)] + '’s' : 'Relaxtay’s'} person.` : 'Your turn: ask a question, or guess.'); }
  function tapCard(i) { const t = me();
    if (S.guessing && S.state === 'you') { if (S.down[t].has(i)) return; const p = PEOPLE[i];
      card(`<div class="k">Your guess</div><h3>Is it ${p.name}?</h3><div class="ww-big">${face(p)}</div><div class="ww-row"><button class="ww-go line" id="wwNo">Not yet</button><button class="ww-go" id="wwYes">Guess ${p.name}</button></div>`);
      $('#wwNo').onclick = () => { hide(); }; $('#wwYes').onclick = () => guess(i); return; }
    if (S.state === 'you' || S.state === 'flipself') { if (S.down[t].has(i)) S.down[t].delete(i); else S.down[t].add(i); paint(); } }
  function guess(i) { if (S.state !== 'you') return; const t = S.turn, them = opp(t), sec = S.secret[them], p = PEOPLE[i], right = i === sec; S.guessing = false;
    if (right) { S.down[me()] = new Set(PEOPLE.map(x => x.i).filter(x => x !== i)); paint();
      card(`<div class="k">${PASS ? NAMES[t] : 'You'} guessed</div><h3>Yes, it’s ${p.name}!</h3><div class="ww-big">${face(p)}</div><p>${PASS ? `${NAMES[t]} wins!` : 'You found Relaxtay’s person.'}</p>`);
      finish(true, PASS ? `${NAMES[t]} found ${NAMES[them]}’s person, ${p.name}, at Who’s Who!` : `You found Relaxtay’s person, ${p.name}, in ${S.asked[0].size} question${S.asked[0].size === 1 ? '' : 's'} at Who’s Who!`, NAMES[t]); return; }
    if (SOFT) { S.down[0].add(i); paint(); card(`<div class="k">Your guess</div><h3>Not ${p.name}!</h3><p>That costs your turn. ${p.name} is flipped down.</p><button class="ww-go" id="wwOk">OK</button>`); $('#wwOk').onclick = () => { hide(); later(endTurn, 250); }; log(`You guessed ${p.name}: wrong.`); return; }
    const sp = PEOPLE[sec]; card(`<div class="k">${PASS ? NAMES[t] : 'You'} guessed ${p.name}</div><h3>No, it was ${sp.name}</h3><div class="ww-big">${face(sp)}</div><p>${PASS ? `${NAMES[them]} wins!` : 'A wrong guess loses the game.'}</p>`);
    if (PASS) finish(true, `${NAMES[t]} guessed ${p.name}, but it was ${sp.name}. ${NAMES[them]} wins Who’s Who!`, NAMES[them]); else finish(false, `You guessed ${p.name}, but Relaxtay’s person was ${sp.name}.`); }
  function finish(won, text, who) { S.state = 'over'; paint(); ctx.status(won ? (PASS ? `${who} wins!` : 'You win!') : 'Relaxtay wins.');
    later(() => { if (won) ctx.win(PASS ? { title: `${who} won!`, text, score: 1 } : { text, score: Math.max(1, 20 - S.asked[0].size) }); else ctx.lose({ title: 'Relaxtay won', text: text + ' Ask questions that split the faces about in half, like hats or glasses.' }); }, 1500); }
  // ---------- wiring ----------
  cards.forEach((c, i) => c.addEventListener('click', () => tapCard(i)));
  $('#wwAsk').onclick = openAsk; $('#wwGuess').onclick = toggleGuess; $('#wwGo').onclick = start;
  $('#wwMe').onclick = () => { if (!PASS) { const p = PEOPLE[S.secret[0]]; if (S.state === 'you') { card(`<div class="k">Your person</div><h3>${p.name}</h3><div class="ww-big">${face(p)}</div><p>${p.role}. Relaxtay is trying to guess this person.</p><button class="ww-go" id="wwOk">OK</button>`); $('#wwOk').onclick = hide; } return; }
    if (S.state === 'over' || S.state === 'hand' || S.state === 'ready') return; S.peek = !S.peek; paint(); if (S.peek) later(() => { S.peek = false; paint(); }, 2500); };
  WRAP.addEventListener('touchmove', e => { if (!e.target.closest('.ww-card')) e.preventDefault(); }, { passive: false });
  let NMC = null;
  if (PASS) import('../names.js' + new URL(import.meta.url).search).then(m => { if (destroyed) return; NMC = m.players(stage, { game: 'whoswho', variant: V.id, seats: [{ name: 'Player 1', color: '#017785', label: 'Goes first' }, { name: 'Player 2', color: '#0d1517', label: 'Goes second' }],
    onNames: n => { n.forEach((x, i) => { NAMES[i] = x; }); paint(); } }); }).catch(e => console.error(e));
  const api = stage._whoswho = { S, PEOPLE, QS, truth, start, ask, guess, openAsk, rxAnswer, pickQuestion,
    // the faces still consistent with every answer you were given (what a careful player has left)
    mine: () => PEOPLE.filter(p => [...S.asked[me()]].every(([q, y]) => qById(q).f(p) === y)).map(p => p.i), cardEl: i => cards[i] };
  const onRz = () => layout(); window.addEventListener('resize', onRz);
  ctx.status(PASS ? 'Two players, one device. Tap Start.' : `Guess Relaxtay’s person first. Tap Start.`);
  layout(); paint(); __f1Later(layout, () => !destroyed); addEventListener('orientationchange', onRz);
  return { destroy() { removeEventListener('orientationchange', onRz); destroyed = true; timers.forEach(clearTimeout); window.removeEventListener('resize', onRz); if (NMC) NMC.destroy(); } };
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

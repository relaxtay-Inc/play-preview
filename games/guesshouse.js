// Guess the House: guess the hidden Relaxtay house name or vacation word one letter at a time.
// Every wrong letter lets some water out of the pool. Solve it before the pool is empty.
export const HOUSES = ["DESERT OASIS", "FANTASY RESORT", "REGAL MANOR", "BELLA BELLA", "UTOPIA RESORT", "HIDDEN FOREST", "PARADISE RETREAT", "LAKE LUXE EQUINE", "RELAXATION VILLA", "SUNLIT SANDSCAPE", "CASA GOLDEN RETREAT", "MIRAGE PEAK MANOR", "DESERT DUNES", "GEM GETAWAY", "GOLDEN SANDS VILLA", "SUNNY HAVEN RETREAT", "4 SEASON SPA", "SAPPHIRE BLISS RETREAT", "FIRE & FUN", "SERENITY SPLASH", "PINNACLE POINTE", "RACE & RECHARGE", "BOUNCE & BEYOND", "WILDFLOWER RESORT", "DREAM & DRIFT", "MOUNTAIN RESORT", "CHILL & RELAX", "RESET & RALLY", "FLOAT & FUN", "CHILL & THRILL", "PAUSE & PLAY", "BORA BORA", "SIP & SWIM", "BREEZE & BLISS", "GLOW & GO", "STEAM & STILLNESS", "SOAK & SWOON", "MOVIES & MEADOWS", "ACRES & ARCADES", "RISE & RIPPLE"];
export const WORDS = {
  pool: ['SPLASH', 'FLOAT', 'NOODLE', 'LOUNGER', 'DIVING BOARD', 'HOT TUB', 'CANNONBALL', 'GOGGLES', 'DEEP END', 'POOL TOWEL', 'SUNSCREEN', 'LEMONADE', 'CABANA', 'WATER SLIDE', 'SWIM RING', 'BEACH BALL', 'SUN HAT', 'FLIP FLOPS'],
  beach: ['SEASHELL', 'SANDCASTLE', 'SEAGULL', 'SURFBOARD', 'SUNSET', 'BEACH TOWEL', 'COCONUT', 'PALM TREE', 'STARFISH', 'SAND DOLLAR', 'TIDE POOL', 'BOARDWALK', 'SNORKEL', 'PICNIC', 'SUNGLASSES', 'KAYAK'],
  desert: ['CACTUS', 'MESA', 'CANYON', 'SUNRISE', 'ROADRUNNER', 'TUMBLEWEED', 'SAGUARO', 'DESERT BLOOM', 'STARRY NIGHT', 'SAND DUNE', 'COYOTE', 'MIRAGE', 'GOLF COURSE', 'FIRE PIT', 'HIKING TRAIL', 'HOT AIR BALLOON'],
  stay: ['CHECK IN', 'CHECK OUT', 'GAME ROOM', 'HOME THEATER', 'KING BED', 'BREAKFAST', 'WELCOME BASKET', 'FRONT PORCH', 'BACKYARD', 'GUEST BOOK', 'DOOR CODE', 'MOVIE NIGHT', 'PIZZA NIGHT', 'FAMILY TRIP', 'GETAWAY', 'VACATION', 'RELAXATION', 'BARBECUE', 'PING PONG', 'ARCADE', 'PUTTING GREEN', 'SPORT COURT'],
  kids: ['SAND', 'SWIM', 'SUN', 'BOAT', 'FISH', 'CRAB', 'KITE', 'WAVE', 'SHELL', 'DUCK', 'POOL', 'SLIDE', 'CAMP', 'NAP', 'ICE POP', 'TOWEL', 'GAMES', 'PIZZA'],
};
const CAT = { pool: 'At the pool', beach: 'At the beach', desert: 'Out in the desert', stay: 'Part of a great stay', kids: 'A vacation word', house: 'A Relaxtay house' };
export function pickPuzzle(V, rnd = Math.random) {
  const pools = (V.lists || ['pool']).flatMap(k => (k === 'house' ? HOUSES : WORDS[k]).map(w => [w, k]))
    .filter(([w]) => (!V.minLen || w.replace(/[^A-Z]/g, '').length >= V.minLen) && (!V.maxLen || w.replace(/[^A-Z]/g, '').length <= V.maxLen));
  const [w, k] = pools[Math.floor(rnd() * pools.length)]; return { word: w, cat: CAT[k] };
}
export function mount(stage, ctx) {
  const V = ctx.variant || {}, MAX = V.misses || 7, P = pickPuzzle(V), W = P.word;
  const need = new Set([...W].filter(c => /[A-Z]/.test(c)));
  const got = new Set(), miss = new Set(); let done = false, timers = [];
  stage.innerHTML = `<style>
  .gh{display:flex;flex-direction:column;align-items:center;gap:14px;max-width:720px;margin:0 auto;touch-action:manipulation}
  .gh-pool{width:min(100%,520px,calc((100vh - 720px) * 2.1));min-width:min(100%,230px)}
  .gh-pool svg{display:block;width:100%;height:auto}
  .gh-cat{font:800 13px Manrope,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--brand)}
  .gh-w{display:flex;flex-wrap:wrap;gap:14px 22px;justify-content:center;padding:0 4px}
  .gh-word{display:flex;gap:5px}
  .gh-l{width:clamp(26px,7.4vw,46px);height:clamp(36px,9.8vw,58px);border-bottom:4px solid var(--brand);display:grid;place-items:center;font:800 clamp(20px,6vw,34px) Manrope,system-ui,sans-serif;color:var(--ink)}
  .gh-l.sym{border-color:transparent;color:var(--muted)}
  .gh-l.in{animation:ghIn .35s ease}@keyframes ghIn{from{transform:translateY(-10px) scale(1.3);opacity:0}}
  .gh-l.lost{color:#c2414a}
  .gh-k{display:grid;grid-template-columns:repeat(7,1fr);gap:7px;width:min(100%,560px)}
  .gh-key{height:54px;border:0;border-radius:12px;background:var(--t100);color:var(--ink);font:800 19px Manrope,system-ui,sans-serif;padding:0;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .gh-key:active{filter:brightness(.92)}.gh-key.ok{background:#017785;color:#fff}.gh-key.no{background:#e8eced;color:#a8b3b5;text-decoration:line-through}
  .gh-left{font-weight:800;color:var(--ink2);font-size:14px}
  .ghx-logo{display:block;width:132px;height:34px;background:url(/play-preview/img/logo.png) left center/contain no-repeat;margin:2px 0 10px;flex:none;margin:0 auto 8px}
  </style><div class="gh"><span class="ghx-logo" role="img" aria-label="Relaxtay"></span><div class="gh-pool" id="ghP"></div><div class="gh-cat">${P.cat}</div><div class="gh-w" id="ghW"></div><div class="gh-left" id="ghL"></div><div class="gh-k" id="ghK"></div></div>`;
  const PW = stage.querySelector('#ghP'), WW = stage.querySelector('#ghW'), KK = stage.querySelector('#ghK'), LL = stage.querySelector('#ghL');
  WW.innerHTML = W.split(' ').map(part => `<div class="gh-word">${[...part].map(c => /[A-Z]/.test(c) ? `<span class="gh-l" data-c="${c}"></span>` : `<span class="gh-l sym">${c}</span>`).join('')}</div>`).join('');
  KK.innerHTML = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(c => `<button class="gh-key" data-k="${c}">${c}</button>`).join('');
  function pool() { const f = 1 - miss.size / MAX, top = 52 + (1 - f) * 70, empty = f <= 0;
    // pool basin from y=50 to y=128, water surface at "top"
    PW.innerHTML = `<svg viewBox="0 0 260 150" aria-label="Pool water: ${MAX - miss.size} of ${MAX} left">
      <defs><linearGradient id="ghSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9f6f7"/><stop offset="1" stop-color="#fff"/></linearGradient>
      <linearGradient id="ghWa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fc0cc"/><stop offset="1" stop-color="#017785"/></linearGradient>
      <clipPath id="ghC"><rect x="30" y="50" width="200" height="78" rx="14"/></clipPath></defs>
      <rect width="260" height="150" rx="18" fill="url(#ghSky)"/>
      <circle cx="222" cy="24" r="12" fill="#fff" stroke="#b3dde2" stroke-width="2"/>
      <g transform="translate(40 8)"><path d="M14 40 L14 8" stroke="#0d1517" stroke-width="2.5"/><path d="M-6 16 Q14 -6 34 16 Z" fill="${empty ? '#c3cccd' : '#017785'}" transform="${empty ? 'translate(14 10) scale(.35 1) translate(-14 -10)' : ''}"/></g>
      <rect x="22" y="42" width="216" height="94" rx="20" fill="#e4e8e9"/>
      <rect x="30" y="50" width="200" height="78" rx="14" fill="#cfe3e6"/>
      <g clip-path="url(#ghC)"><rect x="30" y="${top}" width="200" height="${130 - top}" fill="url(#ghWa)" style="transition:y .6s ease,height .6s ease"/>
      ${f > 0 ? `<path d="M30 ${top} q12 -4 25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0 t25 0" stroke="#bff0f4" stroke-width="2" fill="none" opacity=".8"/>` : ''}
      <g transform="translate(${130 + (miss.size % 2 ? -14 : 12)} ${Math.min(top, 118)})"><ellipse rx="22" ry="7" fill="#fff" stroke="#0d1517" stroke-width="1.5"/><ellipse rx="10" ry="3" fill="${f > 0 ? '#3fc0cc' : '#cfe3e6'}"/></g></g>
      <path d="M206 50v-14M218 50v-14M206 40h12M206 46h12" stroke="#9fb3b6" stroke-width="2.5" stroke-linecap="round"/>
      <text x="130" y="146" text-anchor="middle" font-family="Manrope,sans-serif" font-weight="800" font-size="9" fill="#647275">${empty ? 'The pool is empty!' : ''}</text></svg>`;
    LL.textContent = `${MAX - miss.size} ${MAX - miss.size === 1 ? 'miss' : 'misses'} left before the pool is empty`; }
  function reveal(all) { WW.querySelectorAll('.gh-l[data-c]').forEach(s => { const c = s.dataset.c; if (got.has(c) && !s.textContent) { s.textContent = c; s.classList.add('in'); } else if (all && !s.textContent) { s.textContent = c; s.classList.add('lost'); } }); }
  function guess(c) {
    if (done || got.has(c) || miss.has(c)) return; const b = KK.querySelector(`[data-k="${c}"]`);
    if (need.has(c)) { got.add(c); b.classList.add('ok'); reveal(); } else { miss.add(c); b.classList.add('no'); pool(); }
    b.disabled = true;
    if ([...need].every(x => got.has(x))) { done = true; ctx.status(`Solved: ${W}!`);
      timers.push(setTimeout(() => ctx.win({ text: `You guessed ${W} with ${MAX - miss.size} ${MAX - miss.size === 1 ? 'miss' : 'misses'} to spare.`, score: (MAX - miss.size) * 10 + need.size }), 900)); return; }
    if (miss.size >= MAX) { done = true; reveal(true); ctx.status(`The pool ran dry. It was ${W}.`);
      timers.push(setTimeout(() => ctx.lose({ title: 'The pool ran dry', text: `The answer was ${W}. Try another one?` }), 1100)); return; }
    ctx.status(need.has(c) ? `Yes, there’s ${['A','E','I','O','U'].includes(c) ? 'an' : 'a'} ${c}!` : `No ${c}. A little water drains out.`);
  }
  KK.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) guess(b.dataset.k); });
  const onKey = e => { if (e.metaKey || e.ctrlKey || e.altKey) return; if (/^[a-z]$/i.test(e.key)) { e.preventDefault(); guess(e.key.toUpperCase()); } };
  document.addEventListener('keydown', onKey);
  pool(); ctx.status(`Guess the ${P.cat === CAT.house ? 'Relaxtay house' : 'word'}: tap a letter.`);
  stage._gh = { get word() { return W; }, get misses() { return miss.size; }, get done() { return done; } };
  return { destroy() { done = true; timers.forEach(clearTimeout); document.removeEventListener('keydown', onKey); } };
}

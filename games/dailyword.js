const A5 = 'world great three state thing house place found money night group start today point music water power white small order party later thank using black whole story least early young local video court level given often south known large wrong class close happy human cause woman north leave watch short taken light third check heart major phone child media ready final front bring heard study march month clear board field space force price issue fight total share above sense event break sorry guess learn movie press worth alone sound value stand round stuff model match drive trust green range trade chief style lower title stage enjoy seven super legal cover union staff daily began paper voice crazy built earth truth table sleep below offer piece visit build wrote speak river write peace funny spent store track eight album brown ahead radio allow cross focus extra quick spend agree scene photo clean train coach heavy judge claim hotel floor meant reach image brain worst dance stock civil older beach grand sweet touch color dream drink doubt shown basic plant worse fully crime carry block award truly coast catch trial avoid queen prior royal glass serve broke worry begin twice count smart scale throw brand mouth score owner fresh faith click metal louis waste basis apply weird prime enter agent grade adult stone aware proud apart fifth birth lucky prove labor tough horse apple stick dress alive magic youth raise guide treat guard shoot solid sport taste exist upper plane harry shape hello cheap steel joint limit crowd enemy proof ocean chair honor stuck sugar lying entry route drama smoke grant squad grown teach angry laugh abuse storm lunch split chain equal quiet actor truck phase fault smile shirt blame false novel minor theme cream usual giant mayor draft upset spoke cycle prize empty rural aside favor admit teeth frame guest fruit tight shift stood index bunch grace crown depth shame chose plate error panel dirty crash noise sight cable print motor solar broad drawn paint chest brief debut blind steam pilot trend quote exact swear bread tower reply wheel greek inner roman pride smell topic rough lewis trick sharp occur audio mount chart bound thick argue moral shock threw cloud awful loose bonus angel refer flash trail gross uncle kelly chase ideal badly jimmy pitch plain label pizza clock solve skill comic anger virus ghost newly trash knife saint dutch boost steal nurse sheet marry delay rugby layer elite buddy forth silly idiot bench shell roger medal hence grass sixth vital forum angle valid rapid honey fraud spell sword scary ratio creek begun glory strip drove juice daddy logic knock fancy dozen ought input maria flood rally swing billy shake brave fleet robin alert arena shore punch pound blast grave fewer mouse piano craft devil sauce tiger slide relax beast alien candy fifty alarm globe spare opera quest panic lover scope jerry anime mercy alpha outer venue brick screw wider robot wound noble naval terry habit laura brush snake baker essay maker ultra usage asset canal bobby unity twist fluid fever climb perry blown fence swiss stole dealt radar flesh loyal laser villa patch forty cargo adopt blade trace sandy nerve humor sheep grain slept verse liver sadly metro suite spray rifle chill rival couch bless genre crush tweet shine chuck lease react rocky shade vocal yield tommy inter costa swift stake bacon burst welsh salad curve sweat awake pearl blank organ harsh mason hurry nancy eagle theft arrow haven eaten cabin alike guilt valve charm cruel ridge tribe delta stamp canon witch voter derby lemon ralph cliff belly array shark booth meter olive smash safer colin drill dairy setup diary skull viral grief micro freak widow basin lodge fairy rebel tooth bride merit chick curse drain penny scare reign beard ninth flame petty sunny elder cheer cheat pulse realm shout fiber alter stack graph brass shook audit spite'.split(' ');
const A6 = 'people should really before around better little during school family please second number having public system person enough change making though season trying health within course social single coming become office almost taking matter pretty anyone saying friend either future police report rather reason myself living behind market former street father chance across action mother moment summer energy strong record period common likely county inside center happen player return couple higher member middle result answer policy design church longer ground giving became source follow league amount review cannot itself august entire simply simple choice figure career modern listen forget access recent seeing growth except effect weight moving charge create island normal expect double female region nearly credit travel nature beyond unless minute income safety search asking global leader letter sister author nobody annual stupid degree battle active master wonder spring impact secret effort latest senior easily anyway direct choose bought finish damage caught notice doctor highly winter nation theory advice broken camera agency status flight coffee speech appear losing actual eating accept screen mobile demand square engine famous bottom fourth mostly remain mental target budget acting estate larger supply animal silver spread memory senate artist method window option winner handle spirit decide dinner bridge garden length easier fellow volume corner paying unique driver buying beauty lovely injury bigger stress closer honest reduce proper toward prince valley plenty useful remove museum flying profit dating afraid ensure border forest survey launch yellow writer update native taught ending planet device appeal adding hoping lawyer factor golden strike sector studio jersey twenty escape talent faster secure debate forgot slowly vision stream signal voting crisis orange editor bright ticket guilty chosen unable medium desire switch threat mainly gender motion danger affect dollar saving brazil random branch heaven bottle harder detail unlike assume afford weekly scheme prefer cheese parent combat object excuse latter severe button mining turkey expert crying circle retail relief origin surely attend arrest manner amazon carbon deputy nearby manage empire driven widely client sample hidden hardly height reform marine decade joseph singer breath rising comedy campus defeat wealth shower racing miller facing fairly visual junior fought riding repeat sought barely rescue stable finger soccer guitar pocket ignore gotten lesson mirror loving extent defend format belief server select castle formal spoken hungry palace suffer silent temple rating shadow deeply muscle thread legend boring reveal custom worker avenue horror output hockey rarely struck assist walker behalf prayer morgan flower aspect dragon remote bureau lately stolen lowest cousin repair thrown string smooth butter obtain poetry sudden decent recall insane desert refuse bother abroad fallen narrow makeup liquid thirty whilst arrive berlin bishop oxford belong settle tongue resort hunter regret remind legacy merely engage asleep salary gaming regard script johnny twelve cotton luxury virgin expand carter tennis breast reader extend column genius reward commit proven foster wooden manual hiding purple tissue frozen jacket invest'.split(' ');
const VAC = 'beach ocean shell towel sandy coast cabin lodge villa suite manor oasis relax sunny coral waves float chill grill patio trail creek river shore yacht scuba snack lemon mango peach tacos palms dunes cacti hiker kayak canoe sails spray tides reefs bliss lakes porch dream drift sleep linen queen views swims'.split(' ');

// Daily Word: guess the hidden word in a few tries. Teal = right letter, right spot. Sun = in the word, another spot. Grey = not in it.
// Daily variants give everyone the same word each day (one try per day); practice variants deal a new word every game.
export function grade(guess, ans) { const n = ans.length, out = Array(n).fill(0), left = {};
  for (let i = 0; i < n; i++) { if (guess[i] === ans[i]) out[i] = 2; else left[ans[i]] = (left[ans[i]] || 0) + 1; }
  for (let i = 0; i < n; i++) if (!out[i] && left[guess[i]]) { out[i] = 1; left[guess[i]]--; }
  return out; }
let DICT = null;
function loadDict() { return DICT || (DICT = fetch('/play-preview/games/words-en.txt').then(r => r.text()).then(t => new Set(t.split(/\s+/).filter(w => w.length === 5 || w.length === 6))).catch(() => new Set())); }
const dayKey = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const dayNum = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
export function pickWord(V, daily = V.daily) { const L = V.list === 'vac' ? VAC : V.len === 6 ? A6 : A5;
  if (daily) return L[(dayNum() * 7919 + (V.len === 6 ? 13 : 0)) % L.length];
  return L[Math.floor(Math.random() * L.length)]; }
export function mount(stage, ctx) {
  const V = ctx.variant || {}, N = V.len || 5, TRIES = V.tries || 6, daily = !!V.daily;
  const KEY = 'rp:dw:' + V.id + ':' + dayKey();
  const ans = pickWord(V), extra = new Set([...A5, ...A6, ...VAC]);
  let rows = [], cur = '', done = false, busy = false, timers = [], keys = {};
  stage.innerHTML = `<style>
  .dw{display:flex;flex-direction:column;align-items:center;gap:12px;max-width:680px;margin:0 auto;touch-action:manipulation}
  .dw-g{display:grid;grid-template-rows:repeat(${TRIES},1fr);gap:7px;width:min(100%,${N * 96}px,calc((100vh - 480px) * ${N / TRIES}));min-width:min(100%,${N * 40}px)}
  .dw-r{display:grid;grid-template-columns:repeat(${N},1fr);gap:7px}
  .dw-t{aspect-ratio:1;border-radius:12px;border:2px solid var(--line);background:#fff;display:grid;place-items:center;font-family:Manrope,system-ui,sans-serif;font-weight:800;font-size:var(--dwf,clamp(20px,6vw,34px));line-height:1;min-height:0;min-width:0;overflow:hidden;color:var(--ink);text-transform:uppercase;transition:transform .15s}
  .dw-t.f{border-color:var(--t300);transform:scale(1.04)}
  .dw-t.s0,.dw-t.s1,.dw-t.s2{color:#fff;border-color:transparent;animation:dwF .42s ease both}
  .dw-t.s2{background:linear-gradient(160deg,#029bab,#017785)}.dw-t.s1{background:linear-gradient(160deg,#3a4648,#0d1517)}.dw-t.s0{background:#8d9c9e}
  @keyframes dwF{0%{transform:rotateX(0)}50%{transform:rotateX(90deg)}100%{transform:rotateX(0)}}
  .dw-r.bad{animation:dwS .4s}@keyframes dwS{20%,60%{transform:translateX(-7px)}40%,80%{transform:translateX(7px)}}
  .dw-r.win .dw-t{animation:dwJ .5s ease both}@keyframes dwJ{40%{transform:translateY(-12px)}}
  .dw-k{width:100%;display:flex;flex-direction:column;gap:7px;user-select:none;-webkit-user-select:none}
  .dw-kr{display:flex;gap:5px;justify-content:center}
  .dw-key{flex:1 1 0;min-width:0;max-width:64px;height:var(--dwk,56px);border:0;border-radius:10px;background:var(--t100);color:var(--ink);font:800 17px Manrope,system-ui,sans-serif;text-transform:uppercase;padding:0;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  .dw-key.w{max-width:80px;flex:1.6 1 0;font-size:13px}.dw-key:active{filter:brightness(.92)}
  .dw-key.s2{background:#017785;color:#fff}.dw-key.s1{background:#0d1517;color:#fff}.dw-key.s0{background:#c3cccd;color:#5c6a6c}
  .dw-key svg{width:24px;height:24px;pointer-events:none}
  .dw-leg{display:flex;gap:14px;flex-wrap:wrap;justify-content:center;font-size:13px;font-weight:700;color:var(--muted)}.dw-leg i{display:inline-block;width:14px;height:14px;border-radius:4px;vertical-align:-2px;margin-right:5px}
  .dwx-logo{display:block;width:132px;height:34px;background:url(/play-preview/img/logo.png) left center/contain no-repeat;margin:2px 0 10px;flex:none;margin:0 auto 10px}
  </style><div class="dw"><span class="dwx-logo" role="img" aria-label="Relaxtay"></span><div class="dw-g" id="dwG"></div>
  <div class="dw-leg"><span><i style="background:#017785"></i>Right spot</span><span><i style="background:#0d1517"></i>In the word</span><span><i style="background:#8d9c9e"></i>Not in it</span></div>
  <div class="dw-k" id="dwK"></div></div>`;
  const G = stage.querySelector('#dwG'), K = stage.querySelector('#dwK');
  G.innerHTML = Array.from({ length: TRIES }, () => `<div class="dw-r">${'<div class="dw-t"></div>'.repeat(N)}</div>`).join('');
  const back = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 5H9l-6 7 6 7h12z"/><path d="M17 9l-6 6M11 9l6 6"/></svg>';
  K.innerHTML = ['qwertyuiop', 'asdfghjkl', '+zxcvbnm-'].map(r => `<div class="dw-kr">${[...r].map(c => c === '+' ? '<button class="dw-key w" data-k="enter">Enter</button>' : c === '-' ? `<button class="dw-key w" data-k="del" aria-label="Delete">${back}</button>` : `<button class="dw-key" data-k="${c}">${c}</button>`).join('')}</div>`).join('');
  K.querySelectorAll('[data-k]').forEach(b => { if (b.dataset.k.length === 1) keys[b.dataset.k] = b; });
  const rowEl = i => G.children[i];
  function paintCur() { const r = rowEl(rows.length); if (!r) return; [...r.children].forEach((t, i) => { t.textContent = cur[i] || ''; t.classList.toggle('f', !!cur[i]); }); }
  function paintRow(i, w, sc, anim = true) { const r = rowEl(i); [...r.children].forEach((t, j) => { t.textContent = w[j]; t.classList.remove('f'); t.style.animationDelay = anim ? (j * 0.12) + 's' : '0s'; t.classList.add('s' + sc[j]); }); 
    [...w].forEach((c, j) => { const k = keys[c]; if (!k) return; const old = +(k.dataset.s ?? -1); if (sc[j] > old) { k.dataset.s = sc[j]; k.className = 'dw-key s' + sc[j]; } }); }
  function say() { if (done) return; ctx.status(rows.length ? `${TRIES - rows.length} ${TRIES - rows.length === 1 ? 'try' : 'tries'} left. Type a ${N}-letter word.` : `Guess the ${daily ? 'word of the day' : V.list === 'vac' ? 'vacation word' : 'word'}: ${N} letters, ${TRIES} tries.`); }
  function save(result) { if (daily) try { localStorage.setItem(KEY, JSON.stringify({ rows, result })); } catch (e) { } }
  async function enter() {
    if (done || busy) return; if (cur.length < N) { shake(`Not enough letters: ${N} needed.`); return; }
    busy = true; const D = await loadDict(); busy = false; if (done) return;
    if (!D.has(cur) && !extra.has(cur)) { shake(`“${cur.toUpperCase()}” isn’t in the word list.`); return; }
    const sc = grade(cur, ans); rows.push(cur); paintRow(rows.length - 1, cur, sc); const w = cur; cur = '';
    if (w === ans) { done = true; save('won'); const n = rows.length; ctx.status(['Genius!', 'Brilliant!', 'Splendid!', 'Nice one!', 'Got it!', 'Phew!', 'Just made it!', 'Just made it!'][n - 1] + ` Solved in ${n}.`);
      timers.push(setTimeout(() => { rowEl(n - 1).classList.add('win'); }, N * 120 + 300));
      timers.push(setTimeout(() => ctx.win({ text: `You found ${ans.toUpperCase()} in ${n} ${n === 1 ? 'guess' : 'guesses'}.`, score: TRIES + 1 - n }), N * 120 + 1100)); return; }
    if (rows.length >= TRIES) { done = true; save('lost'); ctx.status(`Out of tries. The word was ${ans.toUpperCase()}.`);
      timers.push(setTimeout(() => ctx.lose({ title: 'Out of tries', text: `The word was ${ans.toUpperCase()}. ${daily ? 'A new word comes tomorrow, or try Practice.' : 'Tap Play again for a new word.'}` }), N * 120 + 900)); return; }
    say();
  }
  function shake(msg) { const r = rowEl(rows.length); r.classList.remove('bad'); void r.offsetWidth; r.classList.add('bad'); ctx.status(msg); }
  function press(k) { if (done) return; if (k === 'enter') return enter(); if (k === 'del') { cur = cur.slice(0, -1); paintCur(); return; } if (/^[a-z]$/.test(k) && cur.length < N) { cur += k; paintCur(); } }
  K.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) press(b.dataset.k); });
  const onKey = e => { if (e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key === 'Enter' ? 'enter' : e.key === 'Backspace' ? 'del' : e.key.toLowerCase(); if (k === 'enter' || k === 'del' || /^[a-z]$/.test(k)) { e.preventDefault(); press(k); } };
  document.addEventListener('keydown', onKey);
  // A daily word already played today shows the finished board (one daily try per day).
  let prev = null; if (daily) try { prev = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { }
  if (prev && prev.result) { done = true; prev.rows.forEach((w, i) => paintRow(i, w, grade(w, ans), false)); ctx.status(prev.result === 'won' ? `You solved today’s word (${ans.toUpperCase()}). A new one comes tomorrow. Try Practice for more.` : `Today’s word was ${ans.toUpperCase()}. A new one comes tomorrow. Try Practice for more.`); }
  else say();
  loadDict();
  stage._dw = { get answer() { return ans; }, get rows() { return rows; }, get done() { return done; }, grade };
  function __f3Run() { const dw = stage.querySelector('.dw'), gr = stage.querySelector('#dwG'); dw.style.removeProperty('--dwk'); dw.style.removeProperty('--dwf'); gr.style.maxWidth = ''; gr.style.minWidth = ''; const nat = gr.getBoundingClientRect().width; if (!nat) return; const mn = Math.min(nat, 170);
    __f3Fit(stage, t => { const gw = Math.floor(mn + t * (nat - mn)), tw = (gw - 7 * (N - 1)) / N; gr.style.maxWidth = gw + 'px'; gr.style.minWidth = '0px'; dw.style.setProperty('--dwk', (42 + t * 14).toFixed(1) + 'px'); dw.style.setProperty('--dwf', Math.max(14, Math.min(34, tw * .58)).toFixed(1) + 'px'); }); }
  const __f3off = __f3Attach(stage, __f3Run);   /* fit3-20261108 */
  return { destroy() { __f3off(); done = true; timers.forEach(clearTimeout); document.removeEventListener('keydown', onKey); } };
}

/* fit3-20261108: the whole game fits on screen with no scrolling (iPad both ways, phones, TV). Sizes come from the room left under the page header,
   minus the phone tab bar / iPad home bar; re-fits on resize, rotate and when the page settles. Only sizes change, never the game. */
function __f3SafeB() { try { let p = document.getElementById('rpSafeB'); if (!p) { p = document.createElement('div'); p.id = 'rpSafeB'; p.style.cssText = 'position:fixed;left:0;bottom:0;width:1px;height:env(safe-area-inset-bottom,0px);pointer-events:none;visibility:hidden'; document.body.appendChild(p); } return p.getBoundingClientRect().height || 0; } catch (e) { return 0; } }
function __f3Lim() { const tb = document.querySelector('.tabbar'), tbH = tb && getComputedStyle(tb).display !== 'none' ? tb.getBoundingClientRect().height : 0; return (window.innerHeight || 800) - Math.max(tbH, __f3SafeB()) - 8; }
function __f3Bot(stage) { let b = 0; for (const c of stage.children) { if (c.tagName === 'STYLE') continue; const r = c.getBoundingClientRect(); if (r.height) b = Math.max(b, r.bottom); } return b + (window.scrollY || 0); }
function __f3Fit(stage, apply) {   // apply(t): t=1 natural size … t=0 smallest allowed; picks the biggest t that fits
  if (!stage.isConnected) return 1; const over = () => __f3Bot(stage) - __f3Lim();
  apply(1); if (over() <= 0) return 1; apply(0); if (over() > 0) return 0;
  let lo = 0, hi = 1; for (let i = 0; i < 9; i++) { const m = (lo + hi) / 2; apply(m); if (over() <= 0) lo = m; else hi = m; }
  apply(lo); return lo;
}
function __f3Box(stage, els, min) {   // cap the width of a width-sized board (its height follows the width)
  els = els.filter(Boolean); if (!els.length) return; els.forEach(e => { e.style.maxWidth = ''; e.style.minWidth = ''; });
  const nat = els[0].getBoundingClientRect().width; if (!nat) return; const mn = Math.min(min, nat);
  __f3Fit(stage, t => { const w = Math.floor(mn + t * (nat - mn)) + 'px'; els.forEach(e => { e.style.maxWidth = w; e.style.minWidth = '0px'; }); });
}
function __f3Attach(stage, run) {
  let raf = 0, lw = 0, lh = 0, n = 0, t0 = 0; const go = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const now = Date.now(); if (now - t0 > 1000) { t0 = now; n = 0; } if (++n > 8) return; try { run(); } catch (e) { } lw = stage.clientWidth; lh = stage.offsetHeight; }); };
  const ts = [0, 150, 500, 1300].map(t => setTimeout(go, t)); addEventListener('resize', go); addEventListener('orientationchange', go); if (window.visualViewport) visualViewport.addEventListener('resize', go);
  const ro = window.ResizeObserver ? new ResizeObserver(() => { if (Math.abs(stage.clientWidth - lw) > 2 || Math.abs(stage.offsetHeight - lh) > 2) go(); }) : null; if (ro) ro.observe(stage);   // also when the game's own content grows (a longer question, a new row)
  return () => { ts.forEach(clearTimeout); cancelAnimationFrame(raf); removeEventListener('resize', go); removeEventListener('orientationchange', go); if (window.visualViewport) visualViewport.removeEventListener('resize', go); if (ro) ro.disconnect(); };
}

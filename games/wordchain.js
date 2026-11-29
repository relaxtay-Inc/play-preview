// Word Chain (more games wave 2, Nov 27 2026): name a word that starts with the last letter of the one before.
// Beach-friendly words live in the game. Chain the target before the clock melts. Long words score more.
import { rng, pick, css, pop, good, bad, fanfare } from './nkit.js';
const WORDS = ('sand beach ocean wave shell crab gull palm sun swim surf sail boat fish coral reef tide pool towel chair umbrella '
+ 'sunset sunrise lagoon island coast shore dune kayak canoe paddle snorkel dive pearl anchor lighthouse harbor pier deck hammock '
+ 'breeze coconut mango pineapple lemonade icecream smoothie grill picnic campfire starfish dolphin turtle whale seal otter ray '
+ 'cove cliff bay inlet marina jetty buoy mast hull keel rope net cast dive float splash drip drain ripple current storm cloud '
+ 'rain thunder lightning rainbow sky horizon vacation holiday resort villa cabin cottage lodge hotel suite room key card door '
+ 'pool spa sauna massage yoga run walk hike bike ride drive trip travel ticket passport camera photo postcard map guide tour '
+ 'burger pizza taco salad fruit berry melon grape lemon lime orange apple peach plum cherry cookie cake candy donut pretzel '
+ 'music song dance party game ball kite frisbee volleyball soccer tennis golf swim fins mask snorkel').split(' ');
const BYFIRST = {};
for (const w of WORDS) { const k = w; (BYFIRST[k[0]] = BYFIRST[k[0]] || []).push(k); }
export function mount(stage, ctx) {
  const V = ctx.variant || {}, TARGET = V.chain || 10, SECS = V.secs || 15;
  const R = rng(Date.now() % 100000);
  let chain = 0, cur = pick(R, WORDS), left = SECS, used = new Set([cur]), done = false, score = 0;
  css('wc-css', `.wc-wrap{max-width:440px;margin:0 auto;text-align:center}
  .wc-word{font:800 34px Gilda,Georgia,serif;color:var(--brand-dd,#014b54);margin:8px 0}
  .wc-word b{color:#e0434a}
  .wc-in{width:100%;box-sizing:border-box;border-radius:14px;border:1.5px solid #d9e3e4;background:#f6f9f9;padding:14px;font:600 19px Manrope,sans-serif;outline:none}
  .wc-in:focus{border-color:#017785;box-shadow:0 0 0 4px rgba(1,119,133,.14)}
  .wc-hud{display:flex;justify-content:space-between;font-weight:800;color:var(--brand-dd,#014b54)}`);
  stage.innerHTML = `<div class="wc-wrap"><div class="wc-hud"><span id="wcC">0 / ${TARGET}</span><span id="wcT">${left}s</span></div>
  <div class="wc-word" id="wcW"></div><input class="wc-in" id="wcI" placeholder="A word starting with the red letter" autocomplete="off" autocapitalize="off" spellcheck="false"></div>`;
  const I = stage.querySelector('#wcI');
  function drawWord() { stage.querySelector('#wcW').innerHTML = cur.slice(0, -1) + '<b>' + cur.slice(-1) + '</b>'; }
  function hud() { stage.querySelector('#wcC').textContent = `${chain} / ${TARGET}`; stage.querySelector('#wcT').textContent = `${left}s`; }
  function end(win) { done = true; clearInterval(tmr);
    if (win) { fanfare(); setTimeout(() => ctx.win({ text: `You chained ${TARGET} words.`, score }), 600); }
    else ctx.lose({ title: 'Chain broken', text: `You chained ${chain} of ${TARGET} words. Try again?` }); }
  const tmr = setInterval(() => { if (done) return; left--; hud(); if (left <= 0) end(false); }, 1000);
  I.addEventListener('input', () => {
    if (done) return;
    const w = I.value.trim().toLowerCase().replace(/[^a-z]/g, '');
    if (w.length < 3) return;
    if (w[0] !== cur.slice(-1)) return;
    if (!WORDS.includes(w) || used.has(w)) { if (w.length >= 3 && w[0] === cur.slice(-1) && (used.has(w) || !WORDS.includes(w))) { /* wait for submit */ } return; }
    // accept
    used.add(w); chain++; score += w.length * 5; cur = w; left = SECS; I.value = ''; pop(); good(); drawWord(); hud();
    if (chain >= TARGET) end(true);
  });
  ctx.status(`Type any word that starts with the last letter of the shown word. Each word resets the ${SECS}s clock. Chain ${TARGET}.`);
  drawWord(); hud(); I.focus();
  return { destroy() { done = true; clearInterval(tmr); } };
}

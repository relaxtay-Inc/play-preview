// High Low (new games update, Nov 27 2026): is the next card higher or lower than the one showing? Build a streak
// to win. Aces are high, a tie keeps your streak going. One wrong call ends the run.
import { rng, css, good, bad, fanfare } from './nkit.js';
const RANKS = ['2','3','4','5','6','7','8','9','10','J','Q','K','A'], SUITS = [['♠','#0d1517'],['♥','#e0434a'],['♦','#e0434a'],['♣','#0d1517']];
export function mount(stage, ctx) {
  const V = ctx.variant || {}, TARGET = V.streak || 8;
  const R = rng(Date.now() % 100000);
  let deck = [], cur = null, streak = 0, done = false;
  function draw1() { if (!deck.length) deck = rng(Date.now() % 100000), deck = [...Array(52).keys()].sort(() => Math.random() - .5);
    const k = deck.pop(); return { r: k % 13, s: Math.floor(k / 13) }; }
  cur = draw1();
  css('hl-css', `.hl-wrap{max-width:420px;margin:0 auto;text-align:center}
  .hl-card{width:150px;height:210px;border-radius:16px;background:#fff;box-shadow:0 8px 24px rgba(1,40,45,.22);display:flex;flex-direction:column;align-items:center;justify-content:center;margin:0 auto 16px}
  .hl-card b{font-size:64px;font-family:Gilda,Georgia,serif}
  .hl-card span{font-size:44px}
  .hl-btns{display:flex;gap:12px;justify-content:center}
  .hl-streak{font-weight:800;color:var(--brand-dd,#014b54);margin-bottom:10px;font-size:17px}`);
  stage.innerHTML = `<div class="hl-wrap"><div class="hl-streak" id="hlS">Streak 0 / ${TARGET}</div><div class="hl-card" id="hlC"></div>
  <div class="hl-btns"><button class="btn" id="hlD" type="button">▼ Lower</button><button class="btn" id="hlU" type="button">▲ Higher</button></div></div>`;
  const show = c => { const [s, col] = SUITS[c.s]; stage.querySelector('#hlC').innerHTML = `<b style="color:${col}">${RANKS[c.r]}</b><span style="color:${col}">${s}</span>`; };
  function guess(up) {
    if (done) return; const nx = draw1(); show(nx);
    if (nx.r === cur.r) { good(); ctx.status('Same rank! Lucky tie, the streak continues.'); cur = nx; return; }
    const right = up ? nx.r > cur.r : nx.r < cur.r; cur = nx;
    if (right) { streak++; good(); stage.querySelector('#hlS').textContent = `Streak ${streak} / ${TARGET}`;
      if (streak >= TARGET) { done = true; fanfare(); ctx.status(`Streak of ${TARGET}! You win.`);
        setTimeout(() => ctx.win({ text: `You called ${TARGET} cards right in a row.`, score: TARGET * 100 }), 800); } }
    else { done = true; bad(); ctx.lose({ title: 'Wrong call', text: `The streak ends at ${streak}. The card was ${RANKS[nx.r]}. Try again?` }); }
  }
  stage.querySelector('#hlU').addEventListener('click', () => guess(true));
  stage.querySelector('#hlD').addEventListener('click', () => guess(false));
  show(cur);
  ctx.status(`Build a streak of ${TARGET} right calls. Is the next card higher or lower than the ${RANKS[cur.r]}? Aces are high.`);
  return { destroy() { } };
}

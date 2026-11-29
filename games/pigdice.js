// Roll & Hold (new games update, Nov 27 2026): the push-your-luck dice game. Roll to build your turn's points,
// but a single 1 wipes them. Hold to bank them safely. First to the target beats Relaxtay.
import { rng, css, good, bad, fanfare } from './nkit.js';
const FACE = ['', '⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
export function mount(stage, ctx) {
  const V = ctx.variant || {}, TARGET = V.target || 100, SMART = V.smart || 0;
  const R = rng(Date.now() % 100000);
  let me = 0, ai = 0, turn = 0, myTurn = true, done = false, rolling = false;
  css('pd-css', `.pd-wrap{max-width:440px;margin:0 auto;text-align:center}
  .pd-scores{display:flex;gap:10px;margin-bottom:12px}
  .pd-sc{flex:1;border-radius:14px;background:var(--t50,#e6f2f3);padding:10px}
  .pd-sc b{font-size:26px;display:block}.pd-sc.on{outline:3px solid #017785;background:#fff}
  .pd-die{font-size:84px;line-height:1;min-height:96px}
  .pd-turn{font-size:20px;font-weight:800;color:var(--brand-dd,#014b54);min-height:28px;margin:6px 0 12px}
  .pd-btns{display:flex;gap:12px;justify-content:center}`);
  stage.innerHTML = `<div class="pd-wrap"><div class="pd-scores"><div class="pd-sc on" id="pdMe"><small>You</small><b>0</b></div><div class="pd-sc" id="pdAi"><small>Relaxtay</small><b>0</b></div></div>
  <div class="pd-die" id="pdD">🎲</div><div class="pd-turn" id="pdT">Roll to start your turn</div>
  <div class="pd-btns"><button class="btn" id="pdR" type="button">Roll</button><button class="btn line" id="pdH" type="button">Hold</button></div></div>`;
  const die = () => 1 + Math.floor(R() * 6);
  function paint() { stage.querySelector('#pdMe').innerHTML = `<small>You</small><b>${me}</b>`; stage.querySelector('#pdAi').innerHTML = `<small>Relaxtay</small><b>${ai}</b>`;
    stage.querySelector('#pdMe').classList.toggle('on', myTurn && !done); stage.querySelector('#pdAi').classList.toggle('on', !myTurn && !done); }
  function end(won) { done = true; paint();
    if (won) { fanfare(); ctx.status(`You banked ${TARGET} first!`); setTimeout(() => ctx.win({ text: `First to ${TARGET}: you ${me}, Relaxtay ${ai}.`, score: me * 10 }), 800); }
    else ctx.lose({ title: 'Relaxtay wins', text: `Relaxtay banked ${ai} to your ${me}. Roll again?` }); }
  async function aiTurn() {
    myTurn = false; paint(); let pot = 0;
    const stopAt = SMART === 0 ? 15 : SMART === 1 ? 20 : 20 + Math.floor(Math.max(0, TARGET - ai) / 10);
    while (!done) {
      await new Promise(r => setTimeout(r, 650)); const d = die(); stage.querySelector('#pdD').textContent = FACE[d];
      if (d === 1) { stage.querySelector('#pdT').textContent = 'Relaxtay rolled a 1 and loses the pot'; bad(); break; }
      pot += d; stage.querySelector('#pdT').textContent = `Relaxtay's pot: ${pot}`; tone();
      if (pot >= stopAt || ai + pot >= TARGET) { ai += pot; good(); break; }
    }
    paint(); if (ai >= TARGET) return end(false);
    await new Promise(r => setTimeout(r, 500)); myTurn = true; turn = 0; paint(); stage.querySelector('#pdT').textContent = 'Your turn. Roll!';
  }
  function tone() {}
  stage.querySelector('#pdR').addEventListener('click', () => {
    if (done || !myTurn || rolling) return; rolling = true;
    const D = stage.querySelector('#pdD'); let ticks = 0;
    const iv = setInterval(() => { D.textContent = FACE[die()]; if (++ticks > 6) { clearInterval(iv);
      const d = die(); D.textContent = FACE[d]; rolling = false;
      if (d === 1) { bad(); stage.querySelector('#pdT').textContent = 'A 1! Pot lost.'; turn = 0; setTimeout(aiTurn, 900); }
      else { turn += d; good(); stage.querySelector('#pdT').textContent = `Your pot: ${turn} · roll again or hold`; if (me + turn >= TARGET) stage.querySelector('#pdT').textContent = `Your pot: ${turn} · hold to win!`; } } }, 70); });
  stage.querySelector('#pdH').addEventListener('click', () => {
    if (done || !myTurn || rolling || turn === 0) return;
    me += turn; turn = 0; good(); paint();
    if (me >= TARGET) return end(true);
    setTimeout(aiTurn, 600); });
  ctx.status(`First to ${TARGET} wins. Roll to grow your pot, but a 1 wipes it. Hold to bank it.`);
  paint();
  return { destroy() { done = true; } };
}

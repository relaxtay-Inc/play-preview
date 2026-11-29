// Rock Paper Splash (new games update, Nov 27 2026): rock, paper, scissors by the pool. First to the target number
// of rounds wins. Relaxtay picks fair, but on Expert it watches your habits, so mix it up!
import { rng, css, good, bad, fanfare } from './nkit.js';
const M = [['🪨', 'Rock'], ['📄', 'Paper'], ['🌊', 'Splash']]; // splash beats rock, rock beats paper... classic order below
export function mount(stage, ctx) {
  const V = ctx.variant || {}, TARGET = V.to || 3, SMART = !!V.smart;
  const R = rng(Date.now() % 100000);
  let me = 0, ai = 0, done = false, myHist = [];
  css('rps-css', `.rps-wrap{max-width:460px;margin:0 auto;text-align:center}
  .rps-score{display:flex;justify-content:center;gap:18px;font-weight:800;font-size:22px;color:var(--brand-dd,#014b54);margin-bottom:14px}
  .rps-arena{display:flex;justify-content:center;align-items:center;gap:26px;font-size:64px;min-height:96px;margin-bottom:8px}
  .rps-msg{font-weight:700;color:var(--muted,#5b6b6e);min-height:24px;margin-bottom:16px}
  .rps-btns{display:flex;gap:12px;justify-content:center}
  .rps-btns button{font-size:34px;width:84px;height:84px;border-radius:20px;border:0;background:var(--t50,#e6f2f3);cursor:pointer;transition:transform .1s;touch-action:manipulation}
  .rps-btns button:active{transform:scale(.9)}`);
  stage.innerHTML = `<div class="rps-wrap"><div class="rps-score"><span>You <b id="rpsMe">0</b></span><span>·</span><span>Relaxtay <b id="rpsAi">0</b></span></div>
  <div class="rps-arena"><span id="rpsL">❔</span><span style="font-size:28px;color:var(--muted)">vs</span><span id="rpsR">❔</span></div>
  <div class="rps-msg" id="rpsM">First to ${TARGET}. Pick!</div>
  <div class="rps-btns">${M.map(([e, n], i) => `<button type="button" data-i="${i}" aria-label="${n}">${e}</button>`).join('')}</div></div>`;
  // 0 rock beats 2 scissors(splash?) ... use classic: rock(0) beats scissors(2); scissors(2) beats paper(1); paper(1) beats rock(0)
  M[2] = ['✂️', 'Scissors'];
  function aiPick() {
    if (!SMART || myHist.length < 3) return Math.floor(R() * 3);
    const counts = [0, 0, 0]; myHist.slice(-6).forEach(x => counts[x]++);
    const likely = counts.indexOf(Math.max(...counts));
    return (likely + 1) % 3; // beat what I probably play
  }
  stage.querySelector('.rps-btns').addEventListener('click', e => {
    const b = e.target.closest('[data-i]'); if (!b || done) return;
    const m = +b.dataset.i, a = aiPick(); myHist.push(m);
    stage.querySelector('#rpsL').textContent = M[m][0]; stage.querySelector('#rpsR').textContent = M[a][0];
    const msg = stage.querySelector('#rpsM');
    if (m === a) { msg.textContent = `${M[m][1]} meets ${M[a][1]}: tie!`; good(); return; }
    const win = (m + 1) % 3 === a; // m beats a when a is next after m? rock(0)->scissors(2): (0+1)%3=1 !=2. fix below
    const beats = { 0: 2, 1: 0, 2: 1 }; const iWin = beats[m] === a;
    if (iWin) { me++; msg.textContent = `${M[m][1]} beats ${M[a][1]}!`; good(); } else { ai++; msg.textContent = `${M[a][1]} beats ${M[m][1]}.`; bad(); }
    stage.querySelector('#rpsMe').textContent = me; stage.querySelector('#rpsAi').textContent = ai;
    if (me >= TARGET || ai >= TARGET) { done = true;
      if (me > ai) { fanfare(); ctx.status(`You took the match ${me}–${ai}!`);
        setTimeout(() => ctx.win({ text: `Match won ${me}–${ai}.`, score: me * 150 }), 800); }
      else ctx.lose({ title: 'Relaxtay takes it', text: `Match lost ${me}–${ai}. One more?` }); }
  });
  ctx.status(`Rock beats scissors, scissors beat paper, paper beats rock. First to ${TARGET} rounds wins.`);
  return { destroy() { } };
}

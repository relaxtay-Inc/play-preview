// Target Tap (new games update, Nov 27 2026): targets pop up on the range and shrink away. Tap them before they
// vanish. Gold targets are worth three. Miss three and the round ends. Reach the target score to win.
import { rng, css, good, bad, fanfare } from './nkit.js';
export function mount(stage, ctx) {
  const V = ctx.variant || {}, TARGET = V.target || 20, SECS = 40, LIFE_MS = V.life || 1500;
  const R = rng(Date.now() % 100000);
  let score = 0, misses = 0, left = SECS, done = false, iv = null, alive = 0;
  css('tt-css', `.tt-field{position:relative;max-width:560px;margin:0 auto;height:340px;border-radius:20px;background:linear-gradient(170deg,#0d1517,#013c44);overflow:hidden;touch-action:manipulation}
  .tt-t{position:absolute;border-radius:50%;border:4px solid #fff;background:#e0434a;transform:translate(-50%,-50%);cursor:pointer;display:flex;align-items:center;justify-content:center;animation:ttin .18s ease-out}
  .tt-t::after{content:'';width:34%;height:34%;border-radius:50%;background:#fff}
  .tt-t.gold{background:#e9a52e;border-color:#fff8}
  @keyframes ttin{from{transform:translate(-50%,-50%) scale(.3);opacity:0}to{transform:translate(-50%,-50%) scale(1);opacity:1}}
  .tt-top{display:flex;justify-content:space-between;font-weight:800;color:var(--brand-dd,#014b54);max-width:560px;margin:0 auto 8px}`);
  stage.innerHTML = `<div class="tt-top"><span id="ttS">0 / ${TARGET}</span><span id="ttT">${SECS}s</span><span id="ttM">❤️❤️❤️</span></div><div class="tt-field" id="ttF"></div>`;
  const F = stage.querySelector('#ttF');
  function spawn() {
    if (done || alive >= 4) return; alive++;
    const gold = R() < .15, d = document.createElement('button'); d.type = 'button';
    const size = 54 + R() * 30;
    d.className = 'tt-t' + (gold ? ' gold' : ''); d.style.width = d.style.height = size + 'px';
    d.style.left = 10 + R() * 80 + '%'; d.style.top = 12 + R() * 76 + '%'; d.setAttribute('aria-label', 'Target');
    const to = setTimeout(() => { if (!d.isConnected) return; d.remove(); alive--; miss(); }, LIFE_MS);
    d.addEventListener('pointerdown', e => { e.preventDefault(); if (done) return; clearTimeout(to); d.remove(); alive--;
      score += gold ? 3 : 1; good(); stage.querySelector('#ttS').textContent = `${score} / ${TARGET}`;
      if (score >= TARGET) finish(true); });
    F.appendChild(d);
  }
  function miss() { misses++; bad(); stage.querySelector('#ttM').textContent = '❤️'.repeat(3 - misses) || '💔'; if (misses >= 3) finish(false); }
  function finish(won) { if (done) return; done = true; clearInterval(iv); F.innerHTML = '';
    if (won) { fanfare(); ctx.status(`${TARGET} points on the range!`); setTimeout(() => ctx.win({ text: `${score} points with ${left}s to spare.`, score: score * 40 }), 700); }
    else ctx.lose({ title: misses >= 3 ? 'Three got away' : 'Time is up', text: `You scored ${score} of ${TARGET}. Try again?` }); }
  iv = setInterval(() => { left--; stage.querySelector('#ttT').textContent = left + 's'; if (left % 1 === 0 && R() < .75) spawn(); if (left <= 0) finish(score >= TARGET); }, 1000);
  const fast = setInterval(() => { if (!done && R() < .5) spawn(); }, 700);
  const oldDestroy = () => clearInterval(fast);
  ctx.status(`Tap targets before they shrink away. Gold = 3 points. Score ${TARGET} before time runs out.`);
  spawn(); spawn();
  return { destroy() { done = true; clearInterval(iv); oldDestroy(); } };
}

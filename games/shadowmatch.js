// Shadow Match (new games update, Nov 27 2026): the sun is behind the beach gear and only its shadow shows. Pick
// the picture that casts the shadow. Ten rounds, eight to win.
import { rng, shuffle, css, good, bad, fanfare } from './nkit.js';
const ITEMS = [['🏖️', 'beach umbrella'], ['🌴', 'palm tree'], ['🐬', 'dolphin'], ['🦀', 'crab'], ['⛵', 'sailboat'], ['🐚', 'seashell'], ['⭐', 'starfish'], ['🍦', 'ice cream'], ['🕶️', 'sunglasses'], ['🩴', 'flip flops'], ['🏄', 'surfer'], ['🐢', 'turtle'], ['🦩', 'flamingo'], ['🍹', 'tropical drink'], ['🏊', 'swimmer'], ['🐠', 'fish'], ['🦜', 'parrot'], ['🥥', 'coconut'], ['🏐', 'beach ball'], ['🛟', 'life ring']];
export function mount(stage, ctx) {
  const V = ctx.variant || {}, ROUNDS = 10, NEED = 8;
  const R = rng(Date.now() % 100000);
  let n = 0, right = 0, done = false, cur = null, opts = [];
  css('sm-css', `.sm2-wrap{max-width:440px;margin:0 auto;text-align:center}
  .sm2-sh{font-size:76px;min-height:110px;display:flex;align-items:center;justify-content:center;filter:brightness(0) opacity(.75)}
  .sm2-opts{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .sm2-opts button{font-size:46px;padding:16px;border-radius:16px;border:0;background:var(--t50,#e6f2f3);cursor:pointer;touch-action:manipulation}
  .sm2-top{display:flex;justify-content:space-between;font-weight:800;color:var(--brand-dd,#014b54);margin-bottom:6px}`);
  stage.innerHTML = `<div class="sm2-wrap"><div class="sm2-top"><span id="smN"></span><span id="smS"></span></div>
  <div style="background:linear-gradient(160deg,#f7ecd2,#e8d9b8);border-radius:18px;margin-bottom:14px"><div class="sm2-sh" id="smSh"></div></div><div class="sm2-opts" id="smO"></div></div>`;
  function next() {
    if (n >= ROUNDS) return finish();
    n++; cur = ITEMS[Math.floor(R() * ITEMS.length)];
    opts = shuffle(rng(n * 23 + 5), [cur, ...shuffle(rng(n * 31 + 2), ITEMS.filter(x => x !== cur)).slice(0, 3)]);
    stage.querySelector('#smN').textContent = `${n}/${ROUNDS}`; stage.querySelector('#smS').textContent = `${right} right`;
    stage.querySelector('#smSh').textContent = cur[0];
    stage.querySelector('#smO').innerHTML = opts.map((o, i) => `<button type="button" data-i="${i}" aria-label="${o[1]}">${o[0]}</button>`).join('');
  }
  function finish() { done = true;
    if (right >= NEED) { fanfare(); ctx.status(`${right} of ${ROUNDS} shadows matched!`);
      setTimeout(() => ctx.win({ text: `You matched ${right} of ${ROUNDS} shadows.`, score: right * 50 }), 700); }
    else ctx.lose({ title: 'Tricky shadows', text: `${right} of ${ROUNDS} right; you need ${NEED}. Try again?` }); }
  stage.querySelector('#smO').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b || done) return;
    if (opts[+b.dataset.i] === cur) { right++; good(); } else bad(); next(); });
  ctx.status('Which picture casts this shadow? 8 of 10 to win.');
  next();
  return { destroy() { done = true; } };
}

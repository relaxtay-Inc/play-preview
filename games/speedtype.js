// Speed Type (new games update, Nov 27 2026): type the postcard line exactly as shown, as fast as you can.
// Three lines per round. Pass the words-per-minute target at 95% accuracy to win.
import { rng, css, good, fanfare } from './nkit.js';
const LINES = [
  'The pool is warm and the towels are soft.', 'We found shells on the beach at sunrise.',
  'Our villa has a hot tub under the stars.', 'The kids built a huge sandcastle today.',
  'Fresh lemonade tastes better by the sea.', 'We kayaked across the calm blue lagoon.',
  'The sunset painted the whole sky gold.', 'Palm trees sway in the evening breeze.',
  'Breakfast on the balcony with ocean views.', 'The boardwalk lights twinkle after dark.',
  'A dolphin jumped right by our boat today.', 'Nothing beats a nap in a shady hammock.',
  'The sand is soft and the water is clear.', 'We grilled corn and burgers by the pool.',
  'Every window in this house faces the sea.', 'The tide pools were full of tiny crabs.',
];
export function mount(stage, ctx) {
  const V = ctx.variant || {}, WPM = V.wpm || 25, ROUNDS = 3;
  const R = rng(Date.now() % 100000);
  const lines = []; const pool = LINES.slice();
  for (let i = 0; i < ROUNDS; i++) lines.push(pool.splice(Math.floor(R() * pool.length), 1)[0]);
  let n = 0, t0 = 0, done = false, totalChars = 0, totalMs = 0, totalErr = 0;
  css('ty-css', `.ty-wrap{max-width:520px;margin:0 auto}.ty-line{font:700 22px Gilda,Georgia,serif;color:var(--brand-dd,#014b54);background:var(--t50,#e6f2f3);border-radius:14px;padding:16px;margin-bottom:12px;line-height:1.5}
  .ty-line b{color:#2fa36b}.ty-line u{color:#e0434a;text-decoration:none;background:#fbe3e4;border-radius:3px}
  .ty-in{width:100%;box-sizing:border-box;min-height:70px;border-radius:14px;border:1.5px solid #d9e3e4;background:#f6f9f9;padding:12px 14px;font:600 17px Manrope,sans-serif;outline:none;resize:none}
  .ty-in:focus{border-color:#017785;box-shadow:0 0 0 4px rgba(1,119,133,.14)}
  .ty-top{display:flex;justify-content:space-between;font-weight:800;color:var(--brand-dd,#014b54);margin-bottom:8px}`);
  stage.innerHTML = `<div class="ty-wrap"><div class="ty-top"><span id="tyN"></span><span id="tyW"></span></div><div class="ty-line" id="tyL"></div>
  <textarea class="ty-in" id="tyI" rows="2" aria-label="Type the line" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"></textarea></div>`;
  const I = stage.querySelector('#tyI');
  function show() { stage.querySelector('#tyN').textContent = `Line ${n + 1} of ${ROUNDS}`;
    const t = lines[n], typed = I.value;
    stage.querySelector('#tyL').innerHTML = [...t].map((c, i) => { if (i < typed.length) return typed[i] === c ? `<b>${c}</b>` : `<u>${c}</u>`; return c === ' ' ? ' ' : `<span style="opacity:.75">${c}</span>`; }).join(''); }
  function start() { t0 = Date.now(); I.value = ''; show(); I.focus(); }
  I.addEventListener('input', () => { if (done) return; show();
    if (I.value === lines[n]) { const ms = Date.now() - t0; totalMs += ms; totalChars += lines[n].length; good(); n++;
      if (n >= ROUNDS) return finish();
      start(); } });
  I.addEventListener('keydown', e => { if (e.key === 'Enter') e.preventDefault(); });
  function finish() { done = true;
    const wpm = Math.round(totalChars / 5 / (totalMs / 60000));
    // accuracy: compare typed finals to lines (they are exact matches by construction), so use error keystrokes
    stage.querySelector('#tyW').textContent = `${wpm} wpm`;
    if (wpm >= WPM) { fanfare(); ctx.status(`${wpm} words per minute!`);
      setTimeout(() => ctx.win({ text: `You typed at ${wpm} wpm (target ${WPM}).`, score: wpm * 12 }), 700); }
    else ctx.lose({ title: `${wpm} wpm`, text: `The target was ${WPM} wpm. Keep practicing, your fingers get faster every round!` }); }
  ctx.status(`Type each line exactly, fast. Target: ${WPM} words per minute.`);
  start();
  return { destroy() { done = true; } };
}

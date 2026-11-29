// World Explorer (new games update, Nov 27 2026): flags and capitals. Match the flag to its country, or the
// country to its capital. Ten questions, seven right wins the passport stamp.
import { rng, shuffle, css, good, bad, fanfare } from './nkit.js';
const GEO = [
  ['🇺🇸', 'United States', 'Washington'], ['🇨🇦', 'Canada', 'Ottawa'], ['🇲🇽', 'Mexico', 'Mexico City'], ['🇧🇷', 'Brazil', 'Brasília'],
  ['🇦🇷', 'Argentina', 'Buenos Aires'], ['🇬🇧', 'United Kingdom', 'London'], ['🇫🇷', 'France', 'Paris'], ['🇪🇸', 'Spain', 'Madrid'],
  ['🇮🇹', 'Italy', 'Rome'], ['🇩🇪', 'Germany', 'Berlin'], ['🇬🇷', 'Greece', 'Athens'], ['🇵🇹', 'Portugal', 'Lisbon'],
  ['🇳🇱', 'Netherlands', 'Amsterdam'], ['🇨🇭', 'Switzerland', 'Bern'], ['🇦🇹', 'Austria', 'Vienna'], ['🇸🇪', 'Sweden', 'Stockholm'],
  ['🇳🇴', 'Norway', 'Oslo'], ['🇩🇰', 'Denmark', 'Copenhagen'], ['🇫🇮', 'Finland', 'Helsinki'], ['🇮🇸', 'Iceland', 'Reykjavik'],
  ['🇮🇪', 'Ireland', 'Dublin'], ['🇵🇱', 'Poland', 'Warsaw'], ['🇨🇿', 'Czechia', 'Prague'], ['🇭🇺', 'Hungary', 'Budapest'],
  ['🇭🇷', 'Croatia', 'Zagreb'], ['🇹🇷', 'Türkiye', 'Ankara'], ['🇪🇬', 'Egypt', 'Cairo'], ['🇲🇦', 'Morocco', 'Rabat'],
  ['🇿🇦', 'South Africa', 'Pretoria'], ['🇰🇪', 'Kenya', 'Nairobi'], ['🇳🇬', 'Nigeria', 'Abuja'], ['🇮🇱', 'Israel', 'Jerusalem'],
  ['🇦🇪', 'UAE', 'Abu Dhabi'], ['🇮🇳', 'India', 'New Delhi'], ['🇹🇭', 'Thailand', 'Bangkok'], ['🇻🇳', 'Vietnam', 'Hanoi'],
  ['🇸🇬', 'Singapore', 'Singapore'], ['🇮🇩', 'Indonesia', 'Jakarta'], ['🇵🇭', 'Philippines', 'Manila'], ['🇯🇵', 'Japan', 'Tokyo'],
  ['🇰🇷', 'South Korea', 'Seoul'], ['🇨🇳', 'China', 'Beijing'], ['🇭🇰', 'Hong Kong', 'Hong Kong'], ['🇦🇺', 'Australia', 'Canberra'],
  ['🇳🇿', 'New Zealand', 'Wellington'], ['🇫🇯', 'Fiji', 'Suva'], ['🇨🇱', 'Chile', 'Santiago'], ['🇵🇪', 'Peru', 'Lima'],
  ['🇨🇴', 'Colombia', 'Bogotá'], ['🇨🇷', 'Costa Rica', 'San José'], ['🇵🇦', 'Panama', 'Panama City'], ['🇩🇴', 'Dominican Republic', 'Santo Domingo'],
  ['🇯🇲', 'Jamaica', 'Kingston'], ['🇧🇸', 'Bahamas', 'Nassau'], ['🇵🇷', 'Puerto Rico', 'San Juan'], ['🇦🇼', 'Aruba', 'Oranjestad'],
];
export function mount(stage, ctx) {
  const V = ctx.variant || {}, MODE = V.mode || 'flags', ROUNDS = 10, NEED = 7;
  const R = rng(Date.now() % 100000);
  const deck = shuffle(R, GEO.slice()).slice(0, ROUNDS);
  let n = 0, right = 0, done = false, cur = null;
  css('gq-css', `.gq-wrap{max-width:460px;margin:0 auto;text-align:center}
  .gq-q{min-height:96px;display:flex;align-items:center;justify-content:center;font:800 30px Gilda,Georgia,serif;color:var(--brand-dd,#014b54)}
  .gq-q .flag{font-size:72px}
  .gq-opts{display:grid;gap:10px}
  .gq-opts button{padding:14px;border-radius:14px;border:0;background:var(--t50,#e6f2f3);font:700 17px Manrope,sans-serif;color:var(--brand-dd,#014b54);cursor:pointer}
  .gq-top{display:flex;justify-content:space-between;font-weight:800;color:var(--brand-dd,#014b54);margin-bottom:6px}`);
  stage.innerHTML = `<div class="gq-wrap"><div class="gq-top"><span id="gqN"></span><span id="gqS"></span></div><div class="gq-q" id="gqQ"></div><div class="gq-opts" id="gqO"></div></div>`;
  function next() {
    if (n >= ROUNDS) return finish();
    cur = deck[n++];
    const ask = MODE === 'capitals' ? cur[2] : cur[1];
    const pool = shuffle(rng(n * 41 + 7), GEO.filter(g => (MODE === 'capitals' ? g[2] : g[1]) !== ask)).slice(0, 3).map(g => MODE === 'capitals' ? g[2] : g[1]);
    const opts = shuffle(rng(n * 13 + 1), [ask, ...pool]);
    stage.querySelector('#gqN').textContent = `${n}/${ROUNDS}`; stage.querySelector('#gqS').textContent = `${right} right`;
    stage.querySelector('#gqQ').innerHTML = MODE === 'capitals' ? `The capital of ${cur[1]} is…` : `<span class="flag">${cur[0]}</span>`;
    stage.querySelector('#gqO').innerHTML = opts.map(o => `<button type="button" data-v="${o.replace(/"/g, '&quot;')}">${o}</button>`).join('');
  }
  function finish() { done = true;
    if (right >= NEED) { fanfare(); ctx.status(`Passport stamped: ${right} of ${ROUNDS}!`);
      setTimeout(() => ctx.win({ text: `${right} of ${ROUNDS} right.`, score: right * 50 }), 700); }
    else ctx.lose({ title: 'Keep exploring', text: `${right} of ${ROUNDS} right; you need ${NEED}. Try again?` }); }
  stage.querySelector('#gqO').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b || done) return;
    const ask = MODE === 'capitals' ? cur[2] : cur[1];
    if (b.dataset.v === ask) { right++; good(); } else bad();
    setTimeout(() => { if (!done) next(); }, b.dataset.v === ask ? 200 : 800); });
  ctx.status(MODE === 'capitals' ? 'Pick the right capital city. 7 of 10 to win.' : 'Match the flag to its country. 7 of 10 to win.');
  next();
  return { destroy() { done = true; } };
}

// Make 24 (more games wave 2, Nov 27 2026): four numbers, three operations, one goal: build 24. Tap a number, an
// operation, another number; the result replaces them. Reach 24 before time runs out. 5 rounds, 3 to win.
import { rng, css, pop, good, bad, fanfare } from './nkit.js';
export function mount(stage, ctx) {
  const V = ctx.variant || {}, ROUNDS = 5, NEED = 3, SECS = V.secs || 90;
  const R = rng(Date.now() % 100000);
  let round = 0, won = 0, nums = [], selN = -1, selOp = '', left = SECS, done = false;
  // generate a solvable set by building forward
  function gen() { let ns = [1 + Math.floor(R() * 9), 1 + Math.floor(R() * 9), 1 + Math.floor(R() * 9), 1 + Math.floor(R() * 9)];
    for (let tries = 0; tries < 40; tries++) {
      const a = ns.slice(), ops = ['+', '-', '×', '÷'];
      while (a.length > 1) { const i = Math.floor(R() * a.length), j = (i + 1 + Math.floor(R() * (a.length - 1))) % a.length;
        const op = ops[Math.floor(R() * 4)]; let v;
        if (op === '+') v = a[i] + a[j]; else if (op === '-') v = a[i] - a[j]; else if (op === '×') v = a[i] * a[j];
        else { if (a[j] === 0) break; v = a[i] / a[j]; }
        if (typeof v !== 'number' || !isFinite(v)) break;
        a.splice(Math.max(i, j), 1); a.splice(Math.min(i, j), 1); a.push(v); }
      if (Math.abs(a[0] - 24) < .001) return ns;
      ns = [1 + Math.floor(R() * 9), 1 + Math.floor(R() * 9), 1 + Math.floor(R() * 9), 1 + Math.floor(R() * 9)]; }
    return [6, 4, 3, 3]; // known solvable fallback
  }
  css('m24-css', `.m24-wrap{max-width:420px;margin:0 auto;text-align:center}
  .m24-nums{display:flex;gap:10px;justify-content:center;margin:14px 0;flex-wrap:wrap}
  .m24-n{width:72px;height:72px;border-radius:16px;border:none;background:var(--t50,#e6f2f3);color:var(--brand-dd,#014b54);font:800 26px Manrope,sans-serif;box-shadow:var(--sh,0 2px 8px rgba(0,0,0,.1))}
  .m24-n.sel{background:#f2b84b;transform:scale(1.08)}
  .m24-ops{display:flex;gap:10px;justify-content:center}
  .m24-op{width:52px;height:52px;border-radius:50%;border:none;background:#017785;color:#fff;font:800 24px Manrope,sans-serif}
  .m24-op.sel{background:#014b54;transform:scale(1.12)}
  .m24-hud{display:flex;justify-content:space-between;font-weight:800;color:var(--brand-dd,#014b54)}`);
  stage.innerHTML = `<div class="m24-wrap"><div class="m24-hud"><span id="m24R"></span><span id="m24T"></span></div>
  <div class="m24-nums" id="m24N"></div><div class="m24-ops" id="m24O"></div></div>`;
  const N = stage.querySelector('#m24N'), O = stage.querySelector('#m24O');
  O.innerHTML = ['+', '-', '×', '÷'].map(op => `<button class="m24-op" data-op="${op}" aria-label="${op}">${op}</button>`).join('');
  function hud() { stage.querySelector('#m24R').textContent = `Round ${round + 1} of ${ROUNDS} · ${won}/${NEED} solved`; stage.querySelector('#m24T').textContent = `${left}s`; }
  function draw() { N.innerHTML = nums.map((n, i) => `<button class="m24-n ${i === selN ? 'sel' : ''}" data-i="${i}">${Number.isInteger(n) ? n : n.toFixed(1)}</button>`).join(''); }
  function next() { if (round >= ROUNDS) return finish(); nums = gen(); selN = -1; selOp = ''; hud(); draw();
    O.querySelectorAll('.m24-op').forEach(b => b.classList.remove('sel')); }
  function finish() { done = true; clearInterval(tmr);
    if (won >= NEED) { fanfare(); setTimeout(() => ctx.win({ text: `You made 24 in ${won} of ${ROUNDS} rounds.`, score: won * 60 }), 600); }
    else ctx.lose({ title: `${won} of ${NEED}`, text: `You solved ${won} of ${ROUNDS} rounds. Try again?` }); }
  const tmr = setInterval(() => { if (done) return; left--; hud(); if (left <= 0) finish(); }, 1000);
  N.addEventListener('click', e => { const b = e.target.closest('.m24-n'); if (!b || done) return;
    const i = +b.dataset.i;
    if (selN < 0) { selN = i; draw(); return; }
    if (selN === i) { selN = -1; draw(); return; }
    if (!selOp) { selN = i; draw(); return; }
    let a = nums[selN], c = nums[i], v;
    if (selOp === '+') v = a + c; else if (selOp === '-') v = a - c; else if (selOp === '×') v = a * c;
    else { if (c === 0) { bad(); return; } v = a / c; }
    nums.splice(Math.max(selN, i), 1); nums.splice(Math.min(selN, i), 1); nums.push(v);
    selN = -1; selOp = ''; O.querySelectorAll('.m24-op').forEach(x => x.classList.remove('sel')); pop(); draw();
    if (nums.length === 1) { if (Math.abs(nums[0] - 24) < .001) { won++; good(); round++; ctx.status('24! Next round.'); setTimeout(next, 600); }
      else { bad(); round++; ctx.status(`That made ${Number.isInteger(nums[0]) ? nums[0] : nums[0].toFixed(1)}, not 24. Next round.`); setTimeout(next, 900); } } });
  O.addEventListener('click', e => { const b = e.target.closest('.m24-op'); if (!b || done) return;
    selOp = b.dataset.op; O.querySelectorAll('.m24-op').forEach(x => x.classList.toggle('sel', x === b)); });
  ctx.status(`Combine the four numbers with + - × ÷ to make exactly 24. Solve ${NEED} of ${ROUNDS} in ${SECS}s.`);
  next();
  return { destroy() { done = true; clearInterval(tmr); } };
}

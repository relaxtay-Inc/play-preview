// Picture Cross: nonogram picture puzzles (5x5, 10x10, 15x15). Every picture was checked to solve by line logic alone, so each has one answer.
export const PICS = {"s5": [["Sun", "10101/01110/11111/01110/10101"], ["House", "00100/01110/11111/01010/01010"], ["Key", "01100/10010/01100/00100/00110"], ["Heart", "01010/11111/11111/01110/00100"], ["Wave", "00100/10010/00010/01101/10011"], ["Fish", "01100/11101/11111/11101/01100"], ["Umbrella", "01110/11111/00100/00100/01100"], ["Cocktail", "11111/01110/00100/00100/01110"]], "s10": [["Palm tree", "0011101110/1111111111/1100111001/1001010100/0000110000/0000010000/0000011000/0000001000/0011111110/0111111111"], ["Sailboat", "0000010000/0000011000/0000111000/0000111100/0001111100/0011111100/0000010000/1111111111/0111111110/0011111100"], ["Key", "0111110000/0100001000/0101101000/0101101000/0100001000/0011100000/0000100000/0000111000/0000100000/0000110000"], ["Sun", "0000110000/0100110010/0011111100/0111111110/1111111111/1111111111/0111111110/0011111100/0100110010/0000110000"], ["House", "0000110000/0001111010/0011111100/0111111110/1111111111/0100000010/0101101010/0101100010/0101100010/0111111110"], ["Cocktail", "0000000110/0000001001/1111111111/1000000001/0101001010/0010000100/0001111000/0000110000/0000110000/0011111100"], ["Crab", "1100000011/1010000101/1100000011/0100110010/0011111100/0111111110/1101111011/0011111100/0101001000/1101001001"], ["Ice cream", "0001111000/0011111100/0111111110/0111111110/1111111111/0101010100/0011111100/0001111000/0000110000/0000110000"]], "s15": [["Palm island", "000111100111100/001111110111110/011100111110011/110001111111000/100011011101100/000110010100100/000000001000000/000000001100000/000000000100000/000000000100000/000000000110000/000011111110000/001111111111100/101101010101101/010101010101010"], ["Beach umbrella", "000000111000000/000011111111000/001111111111100/011111111111111/111111111111111/100100010001001/000000010000000/000000001000000/000000001100000/000000000100000/001111000100000/010000100010000/111111110010000/010000100001000/111111111111111"], ["Villa", "000000111000000/000001111101100/000011111110100/000111111111000/001111111111100/011111111111110/111111111111111/010000000000010/010111000111010/010101000101010/010111000111010/010000010000010/010000111000010/010000111000010/111111111111111"], ["Lighthouse", "000000111000000/000001111100000/000010101010000/011011111110110/000011111110000/000001010100000/000001111100000/000001101100000/000011111110000/000011101110000/000011111110000/000111111111000/000110111011000/001111111111100/111111111111111"], ["Pineapple", "000000101000000/000001010100000/000011010110000/000000111000000/000001111100000/000010101010000/000111010111000/000101010101000/000110101011000/000101010101000/000110101011000/000010101010000/000001111100000/000000000000000/001111111111100"], ["Turtle", "000000111000000/000000111000000/011000111000110/111101111101111/011110101011110/000101111101000/000110101011000/000101111101000/000110101011000/000101111101000/000011111110000/011100111001110/111100010001111/011000000000110/100110011001101"], ["Sunset", "000000000000000/000000111000000/000011111110000/000111111111000/001111111111100/001111111111100/011111111111110/111111111111111/000000000000000/111110000111000/100001010100100/000000000000000/000111110011110/001000010110001/000000000000000"], ["Pool ladder", "001100000110000/010010001001000/010010001001000/010010001011000/000010000000100/000011111011100/000010000000100/000011111011100/000010000000100/111111111111111/101101101101101/100000000000001/100110000110001/100000000000001/111111111111111"]]};
export const clues = line => { const o = []; let c = 0; for (const v of line) { if (v) c++; else if (c) { o.push(c); c = 0; } } if (c) o.push(c); return o.length ? o : [0]; };
export function puzzle(set, k) { const [name, code] = PICS[set][k % PICS[set].length], rows = code.split('/'), n = rows.length, sol = rows.join('').split('').map(Number);
  const R = [], C = []; for (let r = 0; r < n; r++) R.push(clues(sol.slice(r * n, r * n + n))); for (let c = 0; c < n; c++) C.push(clues(sol.filter((_, i) => i % n === c))); return { name, n, sol, R, C }; }
export function mount(stage, ctx) {
  const v = ctx.variant, P = puzzle(v.set || 's5', v.pic || 0), n = P.n, g = new Uint8Array(n * n); // 0 empty, 1 filled, 2 crossed
  let mode = 1, done = false, drag = null, hints = 0, t0 = Date.now(); const undo = [];
  const mr = Math.max(...P.R.map(x => x.length)), mc = Math.max(...P.C.map(x => x.length));
  // Layout: the grid takes the largest square cells that fit the stage (fills the width in iPad portrait), and the clue numbers grow with the cells.
  const aw = Math.max(300, Math.min(stage.clientWidth || innerWidth, 1100)), ah = Math.max(300, innerHeight - 300);
  const fit = f => { const cw = Math.ceil(mr * (f * .62 + (n > 10 ? 3 : 6)) + 8), chh = mc * (f + 3) + 8; return [cw, chh, Math.max(17, Math.min(88, Math.floor((aw - cw - 18) / n), Math.floor((ah - chh) / n)))]; };
  let fz = n > 10 ? 11 : 13, [cw, chh, cs] = fit(fz); const fz2 = Math.min(n > 10 ? 15 : 22, Math.max(fz, Math.round(cs * .34))); if (fz2 > fz) { const t = fit(fz2); if (t[2] >= cs * .9) { fz = fz2; [cw, chh, cs] = t; } }
  stage.innerHTML = `<style>
  .pc-wrap{display:flex;gap:22px;flex-wrap:wrap;align-items:flex-start}.pc-sc{max-width:100%;overflow-x:auto;padding:2px 8px 10px 2px}
  .pc-g{display:grid;grid-template-columns:${cw}px repeat(${n},${cs}px);grid-template-rows:${chh}px repeat(${n},${cs}px);user-select:none;-webkit-user-select:none;touch-action:none;background:#fff;border-radius:14px;padding:4px;box-shadow:var(--sh)}
  .pc-g .cc{display:flex;flex-direction:column;justify-content:flex-end;align-items:center;font-size:${fz}px;font-weight:800;color:var(--brand-dd);line-height:1.18;padding-bottom:4px;border-radius:6px 6px 0 0}
  .pc-g .rc{display:flex;justify-content:flex-end;align-items:center;gap:${n > 10 ? 3 : 6}px;font-size:${fz}px;font-weight:800;color:var(--brand-dd);padding-right:5px;white-space:nowrap;border-radius:6px 0 0 6px}
  .pc-g .cc:nth-child(odd){background:var(--t50)}.pc-g .ok{color:var(--t300)}.pc-g .hl{background:var(--t100)!important}
  .pc-g .x{border:0;padding:0;min-width:0;min-height:0;background:#fff;box-shadow:inset 0 0 0 .5px var(--t200);display:grid;place-items:center;position:relative}
  .pc-g .x.f{background:var(--brand);box-shadow:inset 0 0 0 .5px var(--brand-d)}
  .pc-g .x.c::after{content:"";width:46%;height:46%;background:linear-gradient(45deg,transparent 44%,var(--t300) 44% 56%,transparent 56%),linear-gradient(-45deg,transparent 44%,var(--t300) 44% 56%,transparent 56%)}
  .pc-g .x.r5{border-right:2px solid var(--brand-dd)}.pc-g .x.b5{border-bottom:2px solid var(--brand-dd)}
  .pc-g.won .x{box-shadow:none}.pc-g.won .x.c::after{display:none}
  .pc-side{flex:1;min-width:230px;max-width:340px}
  .pc-mode{display:inline-flex;border-radius:14px;overflow:hidden;border:1.5px solid var(--t200);margin-bottom:10px}
  .pc-mode button{border:0;background:#fff;padding:9px 16px;min-height:44px;font-weight:800;color:var(--brand-d);font-size:15px}.pc-mode button.on{background:var(--brand);color:#fff}
  .pc-tools{display:flex;gap:8px;flex-wrap:wrap}
  .pc-side p{font-weight:600;color:var(--muted);font-size:14px}
  .pc-name{font-family:Gilda,serif;font-size:26px;color:var(--brand-dd);margin:8px 0 0;min-height:32px}
  @media (max-width:640px){.pc-side{max-width:none}}
  .pcx-logo{display:block;width:132px;height:34px;background:url(/play-preview/img/logo.png) left center/contain no-repeat;margin:2px 0 10px;flex:none}
  </style><div class="pc-wrap"><div class="pc-sc"><div class="pc-g" id="pcG"></div></div><div class="pc-side">
<span class="pcx-logo" role="img" aria-label="Relaxtay"></span>  <div class="pc-mode" role="group" aria-label="Paint mode"><button id="pcF" class="on">■ Fill</button><button id="pcX">✕ Cross</button></div>
  <div class="pc-tools"><button class="btn sm line" id="pcU">Undo</button><button class="btn sm line" id="pcH">Hint</button><button class="btn sm line" id="pcGv">Give up</button></div>
  <p>The numbers tell you the runs of filled squares in each row and column, in order, with at least one gap between runs. Drag to paint several squares at once.</p><div class="pc-name" id="pcN"></div></div></div>`;
  const G = stage.querySelector('#pcG'); let h = '<div></div>';
  P.C.forEach((cl, c) => h += `<div class="cc" data-c="${c}">${cl.map(x => `<span>${x}</span>`).join('')}</div>`);
  for (let r = 0; r < n; r++) { h += `<div class="rc" data-r="${r}">${P.R[r].map(x => `<span>${x}</span>`).join('')}</div>`;
    for (let c = 0; c < n; c++) h += `<button type="button" class="x${(c + 1) % 5 === 0 && c < n - 1 ? ' r5' : ''}${(r + 1) % 5 === 0 && r < n - 1 ? ' b5' : ''}" data-i="${r * n + c}" aria-label="Row ${r + 1} column ${c + 1}"></button>`; }
  G.innerHTML = h; const X = [...G.querySelectorAll('.x')], RC = [...G.querySelectorAll('.rc')], CC = [...G.querySelectorAll('.cc')];
  const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  function paint(i) { X[i].className = X[i].className.replace(/\b[fc]\b/g, '').trim() + (g[i] === 1 ? ' f' : g[i] === 2 ? ' c' : ''); X[i].dataset.s = g[i]; }
  function lines() { for (let r = 0; r < n; r++) RC[r].classList.toggle('ok', same(clues([...g.slice(r * n, r * n + n)].map(x => x === 1 ? 1 : 0)), P.R[r]));
    for (let c = 0; c < n; c++) { const col = []; for (let r = 0; r < n; r++) col.push(g[r * n + c] === 1 ? 1 : 0); CC[c].classList.toggle('ok', same(clues(col), P.C[c])); } }
  const filled = () => g.reduce((a, x) => a + (x === 1), 0), need = P.sol.reduce((a, x) => a + x, 0);
  function status() { if (!done) ctx.status(`${filled()} of ${need} squares filled${hints ? ` · ${hints} hint${hints > 1 ? 's' : ''}` : ''}.`); }
  function check() { lines(); status(); if (P.sol.every((s, i) => (g[i] === 1) === !!s)) { done = true; G.classList.add('won'); g.forEach((x, i) => { if (x === 2) { g[i] = 0; paint(i); } });
    const secs = Math.round((Date.now() - t0) / 1000); stage.querySelector('#pcN').textContent = `It's a ${P.name.toLowerCase()}!`; ctx.status(`Solved: it's a ${P.name.toLowerCase()}!`);
    setTimeout(() => ctx.win({ text: `You drew the ${P.name.toLowerCase()} in ${secs} seconds${hints ? ` with ${hints} hint${hints > 1 ? 's' : ''}` : ''}!`, score: Math.max(1, 1000 - secs - hints * 30) }), 600); } }
  function set(i, val) { if (g[i] === val) return; drag.changes.push([i, g[i]]); g[i] = val; paint(i); }
  const hl = (i, on) => { const r = Math.floor(i / n), c = i % n; RC.forEach((e, k) => e.classList.toggle('hl', on && k === r)); CC.forEach((e, k) => e.classList.toggle('hl', on && k === c)); };
  G.addEventListener('pointerdown', e => { const t = e.target.closest('.x'); if (!t || done) return; e.preventDefault(); const i = +t.dataset.i;
    const target = g[i] === mode ? 0 : mode; drag = { target, changes: [], last: i }; set(i, target); hl(i, true); try { G.setPointerCapture(e.pointerId); } catch (er) {} });
  G.addEventListener('pointermove', e => { if (!drag) return; const el = document.elementFromPoint(e.clientX, e.clientY), t = el && el.closest && el.closest('.x'); if (!t) return; const i = +t.dataset.i; if (i === drag.last) return; drag.last = i;
    if (drag.target === 0 ? g[i] === (mode) : g[i] !== 1 || drag.target === 1) set(i, drag.target); hl(i, true); });
  const up = () => { if (!drag) return; if (drag.changes.length) undo.push(drag.changes); drag = null; hl(0, false); check(); };
  G.addEventListener('pointerup', up); G.addEventListener('pointercancel', up); G.addEventListener('lostpointercapture', up);
  const setMode = m => { mode = m; stage.querySelector('#pcF').classList.toggle('on', m === 1); stage.querySelector('#pcX').classList.toggle('on', m === 2); };
  stage.querySelector('#pcF').onclick = () => setMode(1); stage.querySelector('#pcX').onclick = () => setMode(2);
  stage.querySelector('#pcU').onclick = () => { if (done) return; const ch = undo.pop(); if (!ch) return; ch.reverse().forEach(([i, o]) => { g[i] = o; paint(i); }); check(); };
  stage.querySelector('#pcH').onclick = () => { if (done) return; const wrong = []; for (let i = 0; i < n * n; i++) if ((g[i] === 1) !== !!P.sol[i] && !(g[i] === 2 && !P.sol[i]) && !(g[i] === 0 && !P.sol[i])) wrong.push(i);
    const i = wrong.length ? wrong[Math.floor(Math.random() * wrong.length)] : -1; if (i < 0) return; hints++; undo.push([[i, g[i]]]); g[i] = P.sol[i] ? 1 : 2; paint(i); X[i].animate([{ outline: '3px solid #0d1517' }, { outline: '3px solid transparent' }], 900); check(); };
  stage.querySelector('#pcGv').onclick = () => { if (done) return; done = true; P.sol.forEach((s, i) => { g[i] = s; paint(i); }); G.classList.add('won'); stage.querySelector('#pcN').textContent = `It was a ${P.name.toLowerCase()}.`; ctx.lose({ title: 'You gave up', text: `The picture was a ${P.name.toLowerCase()}.` }); };
  lines(); status();
  stage._nonogram = { puzzle: P, get grid() { return g; }, get mode() { return mode; } };
  return { destroy() { done = true; } };
}

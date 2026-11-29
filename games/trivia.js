// Trivia Night: rounds of 10 original multiple-choice questions (public/games/trivia-q.json, written for Relaxtay Play).
// Win with 7 or more right, or by beating the computer, which answers right with a set chance per level.
const SECS = 20, WIN_AT = 7, ROUND = 10;
const CPU = { 'vs-easy': 0.45, 'vs-medium': 0.6, 'vs-hard': 0.75 };
const CATS = ['relaxtay', 'travel', 'food', 'nature', 'movies', 'science', 'sports'];
const ICON = { relaxtay: '🏡', travel: '✈️', food: '🍽️', nature: '🌿', movies: '🎬', science: '🔬', sports: '🏅' };
let BANK = null;
export const loadBank = () => BANK || (BANK = fetch('/play-preview/games/trivia-q.json').then(r => { if (!r.ok) throw new Error('q ' + r.status); return r.json(); }).catch(e => { BANK = null; throw e; }));
// A question can carry a real house photo: "[img:/img/houses/<slug>.webp] Which Relaxtay house is this?"
const qImg = q => { const m = /^\[img:([^\]]+)\]\s*/.exec(q); return m ? { q: q.slice(m[0].length), img: m[1] } : { q }; };
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// Touch input (shared Relaxtay Play pattern): press shows where you are, lifting the finger plays the cell under it (a small slip still counts),
// and the board never scrolls, zooms or drops a tap. Mouse and keyboard clicks keep working through the normal click handler.
function tapUp(el, sel, fn) {
  let st = null; el.style.touchAction = 'none'; el.style.webkitTouchCallout = 'none';
  const at = (x, y) => { const t = document.elementFromPoint(x, y), c = t && t.closest && t.closest(sel); return c && el.contains(c) && !c.disabled ? c : null; };
  const hi = c => { if (c !== st.ov) { st.ov && st.ov.classList.remove('tdov'); st.ov = c; c && c.classList.add('tdov'); } };
  const mv = e => { if (st && e.pointerId === st.id) { e.preventDefault(); hi(at(e.clientX, e.clientY) || (Math.hypot(e.clientX - st.x, e.clientY - st.y) < 24 ? st.c : null)); } };
  const up = e => { if (!st || e.pointerId !== st.id) return; const s = st; st = null; window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
    s.ov && s.ov.classList.remove('tdov'); if (e.type === 'pointercancel') return;
    const c = at(e.clientX, e.clientY) || (Math.hypot(e.clientX - s.x, e.clientY - s.y) < 24 ? s.c : null);
    if (c && c.isConnected) fn({ target: c, currentTarget: el, preventDefault() { }, stopPropagation() { } }, c); };
  el.addEventListener('pointerdown', e => { if (e.button > 0 || st || e.isPrimary === false) return; const c = e.target.closest && e.target.closest(sel); if (!c || !el.contains(c) || c.disabled) return;
    e.preventDefault(); try { e.target.releasePointerCapture && e.target.releasePointerCapture(e.pointerId); } catch (_) { }
    st = { id: e.pointerId, c, x: e.clientX, y: e.clientY, ov: null }; hi(c);
    window.addEventListener('pointermove', mv, { passive: false }); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up); });
  el.addEventListener('click', e => { if (e.detail !== 0 && e.target.closest && e.target.closest(sel) && el.contains(e.target)) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  el.addEventListener('contextmenu', e => e.preventDefault());
}

export function mount(stage, ctx) {
  const vid = ctx.variant.id, cat = CATS.includes(vid) ? vid : null, cpuP = CPU[vid] || 0;
  let D = null, round = [], k = -1, right = 0, cpuRight = 0, pts = 0, left = SECS, tick = null, answered = false, done = false, log = [], auto = null;
  stage.innerHTML = `<style>
  .tv{max-width:760px;margin:0 auto;display:flex;flex-direction:column;gap:14px}
  .tv-head{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
  .tv-dots{display:flex;gap:5px;flex:1}.tv-dots i{flex:1;height:8px;border-radius:9px;background:var(--t100)}.tv-dots i.ok{background:var(--brand)}.tv-dots i.no{background:var(--win)}.tv-dots i.now{background:var(--t300)}
  .tv-sc{font-weight:800;color:var(--brand-dd);white-space:nowrap}.tv-sc small{color:var(--muted);font-weight:700}
  .tv-card{border-radius:24px;background:linear-gradient(155deg,var(--brand),var(--brand-dd));color:#fff;padding:22px 22px 20px;position:relative;overflow:hidden;min-height:170px;display:flex;flex-direction:column;justify-content:center;box-shadow:var(--sh)}
  .tv-img{display:block;width:100%;height:clamp(150px,30vh,280px);object-fit:cover;border-radius:16px;margin:2px 0 12px;background:rgba(255,255,255,.15)}
  .tv-cat{font-size:13px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;opacity:.85;margin-bottom:8px}
  .tv-q{font-family:Gilda,Georgia,serif;font-size:clamp(22px,3.4vw,32px);line-height:1.25}
  .tv-time{position:absolute;left:0;bottom:0;height:6px;background:#f2b84b;transition:width .25s linear}
  .tv-clock{position:absolute;right:16px;top:14px;font-weight:800;font-size:15px;background:rgba(255,255,255,.16);border-radius:99px;padding:3px 10px}
  .tv-ans{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .tv-ans button{min-height:64px;border-radius:18px;border:1.5px solid var(--line);background:#fff;font-weight:800;font-size:17px;color:var(--ink);text-align:left;padding:12px 16px;display:flex;gap:10px;align-items:center;line-height:1.25;box-shadow:0 2px 0 var(--t100)}
  .tv-ans button b{flex:none;width:28px;height:28px;border-radius:50%;background:var(--t50);color:var(--brand-dd);display:grid;place-items:center;font-size:14px}
  .tv-ans button.ok{background:#e3f6ec;border-color:#2fa36b;color:#155c37}.tv-ans button.ok b{background:#2fa36b;color:#fff}
  .tv-ans button.no{background:#ffecec;border-color:var(--win);color:#9b2a2e}.tv-ans button.no b{background:var(--win);color:#fff}
  .tv-ans button *{pointer-events:none}.tv-ans button{-webkit-tap-highlight-color:transparent;touch-action:none}.tv-ans button.tdov:not(:disabled){border-color:#f2a93b;box-shadow:0 0 0 3px #f2a93b}.tv-ans button:disabled{cursor:default}.tv-ans button.dim{opacity:.55}
  .tv-foot{display:flex;gap:10px;align-items:center;min-height:48px}.tv-msg{flex:1;font-weight:700;color:var(--ink2)}
  .tv-start{text-align:center;padding:26px 10px}.tv-start h3{font-size:28px;color:var(--brand-dd);margin-bottom:8px}.tv-start p{color:var(--muted);font-weight:600;margin:0 0 16px}
  .tv-sum{display:flex;flex-direction:column;gap:6px}.tv-sum div{display:flex;gap:10px;font-size:14.5px;font-weight:600;border-bottom:1px solid var(--line);padding:7px 2px}.tv-sum div i{font-style:normal;flex:none;width:22px}.tv-sum small{color:var(--muted);display:block}
  @media (max-width:600px){.tv-ans{grid-template-columns:1fr}.tv-ans button{min-height:54px;font-size:16px}.tv-card{padding:18px 16px 18px;min-height:150px}}
  </style><div class="tv"><div class="tv-head"><div class="tv-dots" id="tvD">${'<i></i>'.repeat(ROUND)}</div><div class="tv-sc" id="tvS"></div></div><div id="tvB"></div></div>`;
  const $ = s => stage.querySelector(s), B = $('#tvB');
  const catName = c => (D && D.cats[c]) || ({ relaxtay: 'Relaxtay Houses', travel: 'Travel & Places', food: 'Food & Drink', nature: 'Nature & Animals', movies: 'Movies & Music', science: 'Science', sports: 'Sports & Games' })[c] || c;
  function head() {
    [...$('#tvD').children].forEach((d, i) => { d.className = i < log.length ? (log[i].ok ? 'ok' : 'no') : i === k && !done ? 'now' : ''; });
    $('#tvS').innerHTML = cpuP ? `You ${right} <small>·</small> Relaxtay ${cpuRight}` : `${right} right <small>· need ${WIN_AT}</small>`;
  }
  function intro() {
    B.innerHTML = `<div class="tv-start"><h3>${cat ? ICON[cat] + ' ' + esc(catName(cat)) : cpuP ? 'You vs Relaxtay' : 'Mixed round'}</h3><p>${ROUND} questions · ${SECS} seconds each · ${cpuP ? 'get more right than Relaxtay' : 'get ' + WIN_AT + ' or more right to win'}</p><button class="btn big" id="tvGo">${D ? 'Start' : 'Loading…'}</button></div>`;
    const go = $('#tvGo'); go.disabled = !D; go.addEventListener('click', () => { if (D && k < 0) { pick(); next(); } }); tapUp(B.querySelector('.tv-start'), '#tvGo', () => go.click());
  }
  function pick() {
    let seen = []; try { seen = JSON.parse(localStorage.getItem('rp:trivia:seen') || '[]'); } catch (e) { }
    const pool = D.q.map((r, id) => ({ id, c: r[0], ...qImg(r[1]), a: r[2], w: r.slice(3) })).filter(x => !cat || x.c === cat), S = new Set(seen);
    let fresh = shuffle(pool.filter(x => !S.has(x.id))); if (fresh.length < ROUND) { fresh = fresh.concat(shuffle(pool.filter(x => S.has(x.id)))); seen = []; }
    if (!cat) { const by = {}; const out = []; for (const x of fresh) (by[x.c] = by[x.c] || []).push(x); let ci = 0; const cs = shuffle(CATS.slice()); while (out.length < ROUND) { const l = by[cs[ci++ % cs.length]]; if (l && l.length) out.push(l.shift()); } round = out; }
    else round = fresh.slice(0, ROUND);
    try { localStorage.setItem('rp:trivia:seen', JSON.stringify(seen.concat(round.map(x => x.id)).slice(-260))); } catch (e) { }
    round.forEach(x => { x.opts = shuffle([x.a, ...x.w]); });
  }
  function next() {
    clearTimeout(auto); if (done) return; k++; if (k >= ROUND) return finish();
    const x = round[k]; answered = false; left = SECS;
    B.innerHTML = `<div class="tv-card"><div class="tv-cat">${ICON[x.c]} ${esc(catName(x.c))} · ${k + 1} of ${ROUND}</div>${x.img ? `<img class="tv-img" src="${x.img}" alt="A Relaxtay house">` : ''}<div class="tv-q">${esc(x.q)}</div><span class="tv-clock" id="tvC">${SECS}</span><i class="tv-time" id="tvT" style="width:100%"></i></div>
      <div class="tv-ans" id="tvA" style="margin-top:14px">${x.opts.map((o, i) => `<button data-i="${i}"><b>${'ABCD'[i]}</b><span>${esc(o)}</span></button>`).join('')}</div>
      <div class="tv-foot" style="margin-top:12px"><div class="tv-msg" id="tvM"></div><button class="btn" id="tvN" hidden>${k === ROUND - 1 ? 'See results' : 'Next'}</button></div>`;
    $('#tvA').addEventListener('click', e => { const b = e.target.closest('button'); if (b) answer(+b.dataset.i); });
    tapUp($('#tvA'), 'button[data-i]', (e, b) => answer(+b.dataset.i));
    $('#tvN').addEventListener('click', next); tapUp($('.tv-foot'), '#tvN', () => next());
    head(); ctx.status(`Question ${k + 1} of ${ROUND}. Tap an answer.`);
    const t0 = Date.now(); clearInterval(tick);
    tick = setInterval(() => { left = SECS - (Date.now() - t0) / 1000; const t = $('#tvT'), c = $('#tvC'); if (t) t.style.width = Math.max(0, left / SECS * 100) + '%'; if (c) c.textContent = Math.max(0, Math.ceil(left)); if (left <= 0) answer(-1); }, 100);
  }
  function answer(i) {
    if (answered || done) return; answered = true; clearInterval(tick); const x = round[k], ok = i >= 0 && x.opts[i] === x.a;
    const cpuOk = cpuP ? Math.random() < cpuP : false; if (ok) { right++; pts += 10 + Math.max(0, Math.ceil(left)); } if (cpuOk) cpuRight++;
    log.push({ q: x.q, a: x.a, mine: i >= 0 ? x.opts[i] : null, ok, cpuOk });
    [...$('#tvA').children].forEach((b, j) => { b.disabled = true; const o = x.opts[j]; if (o === x.a) b.classList.add('ok'); else if (j === i) b.classList.add('no'); else b.classList.add('dim'); });
    $('#tvM').textContent = (ok ? 'Right! ' : i < 0 ? 'Time’s up. ' : 'Not quite. ') + (ok ? '' : 'Answer: ' + x.a + '.') + (cpuP ? `  Relaxtay: ${cpuOk ? 'right' : 'wrong'}.` : '');
    $('#tvN').hidden = false; head(); ctx.status(ok ? 'Right!' : 'The answer is ' + x.a + '.');
    auto = setTimeout(next, ok ? 2200 : 3600);
  }
  function finish() {
    done = true; clearInterval(tick); clearTimeout(auto); head();
    B.innerHTML = `<div class="tv-start" style="padding:10px 0 4px"><h3>${right} of ${ROUND} right</h3><p>${cpuP ? `Relaxtay got ${cpuRight}.` : right >= WIN_AT ? 'You won the round!' : `You needed ${WIN_AT}.`} ${pts} quiz points.</p></div>
      <div class="tv-sum">${log.map(l => `<div><i>${l.ok ? '✅' : '❌'}</i><span>${esc(l.q)}<small>${esc(l.a)}${l.ok ? '' : l.mine ? ' · you said ' + esc(l.mine) : ' · no answer'}${cpuP ? ' · Relaxtay ' + (l.cpuOk ? '✓' : '✗') : ''}</small></span></div>`).join('')}</div>`;
    if (cpuP) { ctx.status(`You ${right}, Relaxtay ${cpuRight}.`);
      if (right > cpuRight) ctx.win({ score: right, text: `You beat Relaxtay ${right}–${cpuRight}.` }); else ctx.lose({ title: right === cpuRight ? 'Draw' : 'Relaxtay wins', text: `You got ${right} right, Relaxtay got ${cpuRight}.` }); }
    else { ctx.status(`${right} of ${ROUND} right.`);
      if (right >= WIN_AT) ctx.win({ score: right, text: `${right} of ${ROUND} right${cat ? ' in ' + catName(cat) : ''}.` }); else ctx.lose({ title: 'Not this time', text: `${right} of ${ROUND} right. You need ${WIN_AT} to win.` }); }
  }
  head(); intro(); ctx.status('Trivia Night · ' + (cat ? catName(cat) : cpuP ? 'vs Relaxtay' : 'mixed categories'));
  stage._trivia = { get cur() { const x = round[k]; return x ? { q: x.q, a: x.a, opts: x.opts, k } : null; }, get state() { return { k, right, cpuRight, done, answered }; } };
  loadBank().then(d => { if (done) return; D = d; const go = $('#tvGo'); if (go) { go.disabled = false; go.textContent = 'Start'; } const h = B.querySelector('h3'); if (h && cat) h.textContent = ICON[cat] + ' ' + catName(cat); })
    .catch(() => ctx.status('The questions didn’t load. Check the connection and tap New game.'));
  return { destroy() { done = true; clearInterval(tick); clearTimeout(auto); } };
}

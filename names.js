// Relaxtay Play: "Who's playing?" — one shared step for every game with 2+ people on one device.
// Usage in a game module (loaded with the game's own ?v= so it cache-busts with the app):
//   const NM = import('../names.js' + new URL(import.meta.url).search);
//   NM.then(m => m.players(stage, { game: 'chess', variant: ctx.variant.id, seats: [{ name: 'White', color: '#fff', label: 'White pieces' }, ...],
//     onNames: names => { ...use names...; draw(); } }));
// The step opens over the game; the board keeps its default names until Start. Any element inside the stage with
// data-pname="<seat index>" opens the same sheet to edit the names later.
const KEY = 'rp:players', MAX = 16, RESERVED = /^relaxtay\b/i;
const ASKED = new Set(); // game+variant asked this page visit (Play again / New game reuse the names instead of asking again)
let OPEN = null;
export const clean = s => String(s == null ? '' : s).replace(/[<>&"'`\\]/g, '').replace(/\s+/g, ' ').trim().slice(0, MAX).trim();
export function saved() { try { const a = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(a) ? a.map(clean) : []; } catch (e) { return []; } }
function save(names, defaults) {
  const old = saved(), out = [];
  for (let i = 0; i < Math.max(old.length, names.length); i++) out[i] = i < names.length ? (names[i] !== defaults[i] ? names[i] : (old[i] || '')) : (old[i] || '');
  try { localStorage.setItem(KEY, JSON.stringify(out.slice(0, 8))); } catch (e) { }
}
export const PEN = '<svg class="nm-pen" viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M3 17.25V21h3.75L17.8 9.94l-3.75-3.75L3 17.25zm17.7-10.2a1 1 0 0 0 0-1.42l-2.34-2.33a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>';
// Repaint name tags a game drew as <span data-pname="i"><span class="nm-t">Name</span>…</span>.
export function paint(root, names) { root.querySelectorAll('[data-pname] .nm-t').forEach(e => { const n = names[+e.parentNode.dataset.pname]; if (n != null) e.textContent = n; }); }
function css() { if (!document.getElementById('nm-css')) { const st = document.createElement('style'); st.id = 'nm-css'; st.textContent = CSS; document.head.appendChild(st); } }
let LAST = null; // the names the last game started with (so a restarted game keeps them)
const CSS = `.nm-back{position:fixed;inset:0;z-index:80;background:rgba(6,30,34,.46);display:flex;align-items:center;justify-content:center;padding:16px;
  -webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);animation:nmF .18s ease-out}
@keyframes nmF{from{opacity:0}to{opacity:1}}@keyframes nmU{from{transform:translateY(14px);opacity:.4}to{transform:none;opacity:1}}
.nm-card{width:min(440px,100%);max-height:calc(100% - 8px);overflow:auto;background:#fff;border-radius:24px;padding:24px 22px 16px;box-shadow:0 24px 60px rgba(1,40,45,.28);
  font-family:Manrope,system-ui,-apple-system,sans-serif;color:#0d1517;animation:nmU .22s ease-out}
.nm-card h2{font-family:Gilda,Georgia,serif;font-weight:400;font-size:30px;line-height:1.1;margin:0 0 4px;color:#0d1517}
.nm-card .nm-sub{margin:0 0 16px;color:#5b6b6e;font-size:15px}
.nm-row{display:flex;align-items:center;gap:12px;margin:0 0 10px}
.nm-dot{flex:0 0 auto;width:34px;height:34px;border-radius:50%;box-shadow:inset 0 0 0 2px rgba(0,0,0,.08);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:14px}
.nm-f{flex:1;min-width:0;position:relative}
.nm-f small{display:block;font-size:12px;font-weight:700;color:#5b6b6e;margin:0 0 3px 2px;letter-spacing:.02em}
.nm-f input{width:100%;box-sizing:border-box;height:52px;border-radius:14px;border:1.5px solid #d9e3e4;background:#f6f9f9;padding:0 14px;font:600 17px Manrope,system-ui,sans-serif;color:#0d1517;outline:none;-webkit-appearance:none}
.nm-f input:focus{border-color:#017785;background:#fff;box-shadow:0 0 0 4px rgba(1,119,133,.14)}
.nm-f input.bad{border-color:#d9483b;background:#fff6f5}
.nm-err{min-height:20px;margin:2px 2px 8px;color:#c0392b;font-size:14px;font-weight:600}
.nm-acts{display:flex;flex-direction:column;gap:6px;margin-top:4px}
.nm-go{height:56px;border:0;border-radius:16px;background:#017785;color:#fff;font:800 18px Manrope,system-ui,sans-serif;cursor:pointer;touch-action:manipulation}
.nm-go:active{background:#01606b}
.nm-skip{height:48px;border:0;background:none;color:#017785;font:700 16px Manrope,system-ui,sans-serif;cursor:pointer;touch-action:manipulation}
[data-pname]{cursor:pointer;-webkit-tap-highlight-color:transparent}
.nm-tag{display:inline-flex;align-items:center;gap:3px;max-width:100%;position:relative;vertical-align:baseline}.nm-tag::after{content:'';position:absolute;inset:-10px -8px}.nm-tag .nm-t{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nm-pen{flex:none;opacity:.5}`;
function sheet({ title, sub, seats, values, go, skip }) {
  if (OPEN) OPEN.cancel();
  css();
  return new Promise(res => {
    const el = document.createElement('div'); el.className = 'nm-back'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', title);
    el.innerHTML = `<form class="nm-card" novalidate><h2>${title}</h2><p class="nm-sub">${sub}</p>
      ${seats.map((s, i) => `<label class="nm-row"><span class="nm-dot" style="background:${s.color || '#017785'};color:${s.ink || '#fff'}">${i + 1}</span><span class="nm-f"><small>${clean(s.label || 'Player ' + (i + 1))}</small>
        <input name="p${i}" value="${clean(values[i])}" maxlength="${MAX}" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="${i < seats.length - 1 ? 'next' : 'go'}" aria-label="Name for player ${i + 1}"></span></label>`).join('')}
      <div class="nm-err" aria-live="polite"></div><div class="nm-acts"><button class="nm-go" type="submit">${go}</button><button class="nm-skip" type="button">${skip}</button></div></form>`;
    document.body.appendChild(el);
    const f = el.querySelector('form'), ins = [...el.querySelectorAll('input')], err = el.querySelector('.nm-err');
    const done = v => { if (!el.isConnected) return; el.remove(); removeEventListener('hashchange', onHash); if (OPEN && OPEN.el === el) OPEN = null; res(v); };
    const onHash = () => done(null); addEventListener('hashchange', onHash);
    OPEN = { el, cancel: () => done(null) };
    ins.forEach((inp, i) => {
      inp.addEventListener('focus', () => { if (inp.value === seats[i].name) inp.select(); });
      inp.addEventListener('input', () => { inp.classList.remove('bad'); err.textContent = ''; });
      inp.addEventListener('keydown', e => { if (e.key === 'Enter' && i < ins.length - 1) { e.preventDefault(); ins[i + 1].focus(); } });
    });
    f.addEventListener('submit', e => {
      e.preventDefault(); const out = ins.map((inp, i) => clean(inp.value) || seats[i].name);
      const bad = out.findIndex(n => RESERVED.test(n));
      if (bad >= 0) { ins[bad].classList.add('bad'); err.textContent = '“Relaxtay” is the computer’s name. Pick another one.'; ins[bad].focus(); return; }
      const low = out.map(n => n.toLowerCase()), dup = low.findIndex((n, i) => low.indexOf(n) !== i);
      if (dup >= 0) { ins[dup].classList.add('bad'); err.textContent = 'Two players have the same name.'; ins[dup].focus(); return; }
      done(out);
    });
    el.querySelector('.nm-skip').addEventListener('click', () => done('skip'));
    el.addEventListener('pointerdown', e => { if (e.target === el) e.preventDefault(); });
  });
}
// Ask once per game start; returns a controller { names, edit(), destroy() }. onNames(names) runs whenever the names change.
export function players(stage, { game = '', variant = '', seats, onNames, ask = true }) {
  css(); const defaults = seats.map(s => s.name), key = game + '/' + variant;
  const mem = saved(), pre = defaults.map((d, i) => (mem[i] && !RESERVED.test(mem[i]) ? mem[i] : d));
  const C = { names: defaults.slice(), dead: false };
  const apply = n => { if (C.dead || !n) return; C.names = n; LAST = { key, names: n }; try { onNames && onNames(n.slice()); } catch (e) { console.error(e); } };
  C.edit = async () => {
    const r = await sheet({ title: 'Player names', sub: 'Tap a name to change it.', seats, values: C.names, go: 'Save', skip: 'Cancel' });
    if (r && r !== 'skip') { save(r, defaults); apply(r); }
  };
  if (stage.__nm) stage.__nm.dead = true; stage.__nm = C;
  if (!stage.__nmTap) { stage.__nmTap = true; stage.addEventListener('click', e => { const c = stage.__nm, t = e.target.closest && e.target.closest('[data-pname]'); if (c && !c.dead && t) { e.preventDefault(); e.stopPropagation(); c.edit(); } }); }
  C.destroy = () => { C.dead = true; if (stage.__nm === C) stage.__nm = null; if (OPEN) OPEN.cancel(); };
  if (LAST && LAST.key === key && ASKED.has(key)) apply(LAST.names.slice());
  else if (ask) {
    ASKED.add(key);
    sheet({ title: 'Who’s playing?', sub: 'Type each player’s name, or skip to use the colors.', seats, values: pre, go: 'Start', skip: 'Skip' })
      .then(r => { if (r === 'skip') apply(defaults.slice()); else if (r) { save(r, defaults); apply(r); } });
  }
  return C;
}

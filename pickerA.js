/* Picker A — one shared picker for every Relaxtay app (Nov 10 2026, "pickerA"; Ushey's pick "option a").
   A rounded pill shows the current choice; tap/click opens a popover (phone: bottom sheet) with a search box,
   recent + pinned choices, then the grouped list. Keyboard: Enter/Space/↓ opens, type to search, ↑↓ moves,
   Enter picks, Esc closes. It enhances native <select>s IN PLACE: the select stays in the page (hidden), its
   value is set and the normal 'input' + 'change' events fire, so forms and app code get exactly the same values.
   Skips: <select multiple>, size>1, data-nopk (on the select or a parent). Off for one browser:
   localStorage.setItem('pkA:off','1'). Added by Tab; file is identical in every app. */
(function () {
  'use strict';
  if (window.PickerA) return;
  var OFF = false; try { OFF = localStorage.getItem('pkA:off') === '1'; } catch (e) {}
  if (OFF || !document.addEventListener || !window.MutationObserver) { window.PickerA = { off: true }; return; }
  var VER = 'pkA2';
  var SV = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  var IC = {
    cal: '<svg ' + SV + '><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    house: '<svg ' + SV + '><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>',
    bank: '<svg ' + SV + '><path d="M3 10h18L12 4 3 10z"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/></svg>',
    person: '<svg ' + SV + '><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    status: '<svg ' + SV + '><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>',
    tag: '<svg ' + SV + '><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>',
    sort: '<svg ' + SV + '><path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4"/></svg>',
    clock: '<svg ' + SV + '><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    cam: '<svg ' + SV + '><path d="M15 10l5-3v10l-5-3z"/><rect x="2" y="6" width="13" height="12" rx="2"/></svg>',
    list: '<svg ' + SV + '><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
    cv: '<svg ' + SV + '><path d="m6 9 6 6 6-6"/></svg>',
    ck: '<svg ' + SV + ' stroke-width="2.4"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    srch: '<svg ' + SV + '><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
    x: '<svg ' + SV + '><path d="M6 6l12 12M18 6 6 18"/></svg>',
    l: '<svg ' + SV + '><path d="m15 6-6 6 6 6"/></svg>',
    r: '<svg ' + SV + '><path d="m9 6 6 6-6 6"/></svg>'
  };
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var MONL = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
  var YM = /^(\d{4})-(\d{2})$/;
  var touch = function () { return (window.matchMedia && matchMedia('(pointer:coarse)').matches) || ('ontouchstart' in window && !matchMedia('(pointer:fine)').matches); };
  var isPhone = function () { return Math.min(window.innerWidth, (window.visualViewport && visualViewport.width) || 9e9) <= 640; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var norm = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '').replace(/\s+/g, ' ').trim(); };
  var uid = 0;
  var plural = function (w) { w = String(w || '').toLowerCase().replace(/^(all|any|pick an?|choose an?|select an?) /, ''); if (!w) return 'choices'; if (/s$/.test(w)) return w; if (/[^aeiou]y$/.test(w)) return w.slice(0, -1) + 'ies'; return w + 's'; };
  var ENH = []; // enhanced selects
  var EXT = []; // page add-ons: PickerA.extend(test, { quick: function (sel) { return [{ label, on, run }] }, foot: function (sel) { return 'text' } })
  function extOf(sel) { for (var i = EXT.length - 1; i >= 0; i--) { var t = EXT[i].test; try { if (typeof t === 'function' ? t(sel) : sel.matches(t)) return EXT[i].cfg; } catch (e) {} } return null; }
  var CUR = null; // open picker state

  function labelOf(sel) {
    var t = sel.getAttribute('aria-label') || sel.getAttribute('data-label') || '';
    if (!t && sel.id) { try { var l = document.querySelector('label[for="' + (window.CSS && CSS.escape ? CSS.escape(sel.id) : sel.id) + '"]'); if (l) t = l.textContent; } catch (e) {} }
    if (!t) { var w = sel.closest('label'); if (w) { var c = w.cloneNode(true); var s2 = c.querySelectorAll('select,option,button,.pkA-pill'); for (var i = 0; i < s2.length; i++) s2[i].remove(); t = c.textContent; } }
    if (!t) t = sel.getAttribute('title') || '';
    if (!t && sel.name && !/^\w{1,3}$/.test(sel.name)) t = sel.name.replace(/_id$|Id$/, '').replace(/[_-]+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2');
    t = String(t).replace(/\s+/g, ' ').replace(/[:*]\s*$/, '').trim();
    if (t.length > 40) t = t.slice(0, 40).trim() + '…';
    return t ? t.charAt(0).toUpperCase() + t.slice(1) : '';
  }
  function visibleLabel(sel) { // a real <label> the person already sees next to the field
    if (sel.id) { try { var l = document.querySelector('label[for="' + (window.CSS && CSS.escape ? CSS.escape(sel.id) : sel.id) + '"]'); if (l && l.offsetWidth && !l.contains(sel)) return true; } catch (e) {} }
    var w = sel.closest('label'); if (w) { var c = w.cloneNode(true); var s2 = c.querySelectorAll('select,option,button,svg,.pkA-pill'); for (var i = 0; i < s2.length; i++) s2[i].remove(); if (c.textContent.trim().length > 1) return true; }
    var p = sel.previousElementSibling; if (p && /^(LABEL|SPAN|B|STRONG|SMALL|DIV)$/.test(p.tagName) && p.offsetWidth && p.textContent.trim().length > 1 && p.textContent.trim().length < 40 && !p.querySelector('select,input')) return true;
    return false;
  }
  function iconFor(sel, lab) {
    var k = norm([lab, sel.name, sel.id, sel.className, (sel.options[0] || {}).text].join(' '));
    if (/month|date|period|year|week|\bday|quarter|when/.test(k)) return 'cal';
    if (/time|hour|minute|remind/.test(k)) return 'clock';
    if (/propert|house|home|rental|unit|listing|villa/.test(k)) return 'house';
    if (/account|bank|card|payout/.test(k)) return 'bank';
    if (/camera|cam\b/.test(k)) return 'cam';
    if (/user|person|people|owner|assign|who|staff|clean|employee|member|everyone|anyone|guest|vendor|contact|role/.test(k)) return 'person';
    if (/status|state|stage|priority/.test(k)) return 'status';
    if (/sort|order/.test(k)) return 'sort';
    if (/categor|type|kind|tag|label|group/.test(k)) return 'tag';
    return 'list';
  }
  function opts(sel) { // flatten options with group labels
    var out = [], o, g;
    for (var i = 0; i < sel.options.length; i++) {
      o = sel.options[i]; g = o.parentNode && o.parentNode.tagName === 'OPTGROUP' ? o.parentNode : null;
      if (o.hidden || o.style.display === 'none') continue;
      out.push({ i: i, v: o.value, t: (o.label || o.text || '').trim(), dis: o.disabled || (g && g.disabled), g: g ? (g.label || '') : '', sel: i === sel.selectedIndex });
    }
    return out;
  }
  function isPlaceholder(o, idx) { return idx === 0 && (o.v === '' || o.v === 'all' || o.v === '0' || o.v === '*') && /^(all|any|every|everyone|anyone|none|no |—|-|–|pick|choose|select|whole)/i.test(o.t); }
  function monthMode(list) { var n = 0; for (var i = 0; i < list.length; i++) if (YM.test(list[i].v)) n++; return n >= 6 && n >= list.length * 0.5; }
  function curText(sel) { var o = sel.options[sel.selectedIndex]; return o ? (o.label || o.text || '').trim() : ''; }

  // ---------- pill ----------
  function enhance(sel) {
    if (sel.__pkA || sel.multiple || (sel.size && sel.size > 1) || sel.closest('[data-nopk],.pkA-pop') || sel.hasAttribute('data-nopk')) return;
    if (!sel.offsetParent && !sel.getClientRects().length) return; // not rendered yet: picked up when it shows
    var cs = getComputedStyle(sel);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    var r = sel.getBoundingClientRect(); if (!r.width && !r.height) return; // not rendered yet: picked up when it shows
    var wrap = sel.parentElement, wr = null;
    if (wrap && wrap !== document.body && !/^(TD|TH|FORM|BODY)$/.test(wrap.tagName) && wrap.children.length <= 3) { // icon + select inside a styled box: the pill takes the box's place
      var ws = getComputedStyle(wrap), bg = ws.backgroundColor;
      var chrome = (parseFloat(ws.borderTopWidth) > 0 || (bg && bg !== 'transparent' && !/rgba\(.*,\s*0\)$/.test(bg))) && parseFloat(ws.borderTopLeftRadius) > 6;
      if (chrome) { var cl = wrap.cloneNode(true), rm = cl.querySelectorAll('select,svg,i,img'); for (var j = 0; j < rm.length; j++) rm[j].remove();
        if (!cl.textContent.trim()) { wr = wrap.getBoundingClientRect(); wrap.classList.add('pkA-wrap'); } }
    }
    if (wr && wr.height) r = wr;
    var lab = labelOf(sel), seen = visibleLabel(sel);
    var inTable = !!sel.closest('td,th,[role=gridcell]');
    var size = (inTable || r.height < 33) ? 'c' : (r.height >= 42 ? 'lg' : '');
    var xc = extOf(sel); if (xc && xc.size !== undefined) size = xc.size; if (sel.getAttribute('data-pk-size') !== null) size = sel.getAttribute('data-pk-size');
    var par = sel.parentElement, pw = par ? par.clientWidth - parseFloat(getComputedStyle(par).paddingLeft || 0) - parseFloat(getComputedStyle(par).paddingRight || 0) : 0;
    var block = (cs.display === 'block' || cs.display === 'flex' || /%/.test(sel.style.width) || cs.width === pw + 'px') && pw > 0 && r.width >= pw - 3 && r.width > 120;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'pkA-pill' + (size ? ' pkA-' + size : '') + (block ? ' pkA-block' : '');
    b.id = 'pkA' + (++uid); b.setAttribute('aria-haspopup', 'listbox'); b.setAttribute('aria-expanded', 'false');
    if (lab) b.setAttribute('aria-label', lab);
    if (!block) b.style.minWidth = Math.min(Math.round(r.width), 340) + 'px';
    var flex = cs.flex; if (flex && flex !== '0 1 auto' && !block) b.style.flex = flex;
    var ml = parseFloat(cs.marginLeft) || 0, mr = parseFloat(cs.marginRight) || 0; // a big margin is a flex 'auto' push: keep it as auto
    if (ml) b.style.marginLeft = ml > 40 ? 'auto' : ml + 'px'; if (mr) b.style.marginRight = mr > 40 ? 'auto' : mr + 'px';
    var st = { sel: sel, b: b, lab: lab, showLab: !!lab && !seen && size !== 'c', icon: size === 'c' ? '' : (monthMode(opts(sel)) ? 'cal' : iconFor(sel, lab)), idx: -2, txt: null, n: -1, hid: null, dis: null };
    sel.__pkA = st; sel.classList.add('pkA-native');
    st.tab = sel.getAttribute('tabindex'); sel.setAttribute('tabindex', '-1');
    sel.insertAdjacentElement('afterend', b);
    b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); if (CUR && CUR.st === st) close(true); else open(st, false); });
    b.addEventListener('keydown', function (e) {
      if (b.disabled) return;
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown' || e.key === 'ArrowUp' || (e.altKey && e.key === 'ArrowDown')) { e.preventDefault(); open(st, true); }
      else if (e.key && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && /\S/.test(e.key)) { e.preventDefault(); open(st, true, e.key); }
    });
    sel.addEventListener('focus', function () { if (!b.hidden) b.focus(); });
    sel.addEventListener('change', function () { sync(st); });
    ENH.push(st); sync(st);
  }
  function sync(st) {
    var sel = st.sel, b = st.b;
    if (!sel.isConnected) { if (b.isConnected) b.remove(); return false; }
    if (!b.isConnected || b.previousElementSibling !== sel) { sel.insertAdjacentElement('afterend', b); }
    var t = curText(sel), n = sel.options.length;
    if (t !== st.txt || sel.selectedIndex !== st.idx || n !== st.n) {
      st.txt = t; st.idx = sel.selectedIndex; st.n = n;
      var ph = !t || sel.selectedIndex < 0;
      b.innerHTML = (st.icon ? '<span class="pkA-bi">' + IC[st.icon] + '</span>' : '') + '<span class="pkA-tx">' +
        (st.showLab && norm(t) !== norm(st.lab) ? '<small>' + esc(st.lab) + '</small>' : '') +
        '<b' + (ph ? ' class="pkA-ph"' : '') + '>' + esc(ph ? (st.lab || 'Choose') : t) + '</b></span><span class="pkA-cv">' + IC.cv + '</span>';
      b.title = (st.lab ? st.lab + ': ' : '') + t;
    }
    var hid = getComputedStyle(sel).display === 'none'; if (hid !== st.hid) { st.hid = hid; b.hidden = hid; }
    if (st.icon && !hid) { var bw = b.clientWidth; if (bw && (bw !== st.w || st.fitTxt !== t)) { st.w = bw; st.fitTxt = t; fit(st); } }
    var dis = !!(sel.disabled || sel.closest('fieldset[disabled]')); if (dis !== st.dis) { st.dis = dis; b.disabled = dis; }
    return true;
  }

  function fit(st) { // not enough room for the words: the round icon steps aside first
    var b = st.b; b.classList.remove('pkA-tight'); var t = b.querySelector('.pkA-tx b');
    if (t && t.scrollWidth > t.clientWidth + 1) { b.classList.add('pkA-tight'); st.w = b.clientWidth; }
  }

  // ---------- popover ----------
  function recentKey(st) { return 'pkA:r:' + location.pathname + ':' + (st.sel.id || st.sel.name || st.lab || 'x'); }
  function getRecent(st) { try { return JSON.parse(localStorage.getItem(recentKey(st)) || '[]'); } catch (e) { return []; } }
  function addRecent(st, v) { try { var a = getRecent(st).filter(function (x) { return x !== v; }); a.unshift(v); localStorage.setItem(recentKey(st), JSON.stringify(a.slice(0, 5))); } catch (e) {} }
  function hl(t, words) { var h = esc(t); if (!words.length) return h; var n = norm(t); var w = words[0]; var i = n.indexOf(w); if (i < 0 || n.length !== t.length) return h; return esc(t.slice(0, i)) + '<mark>' + esc(t.slice(i, i + w.length)) + '</mark>' + esc(t.slice(i + w.length)); }
  function srchText(o) {
    var s = norm(o.t + ' ' + o.g); var m = YM.exec(o.v);
    if (m) { var mi = +m[2] - 1; s += ' ' + MONL[mi] + ' ' + MON[mi].toLowerCase() + ' ' + m[1] + ' ' + m[1].slice(2) + ' ' + m[2] + '/' + m[1] + ' ' + (+m[2]) + '/' + m[1].slice(2) + ' ' + o.v; }
    return s;
  }

  function open(st, kb, q) {
    close(false);
    var sel = st.sel; if (!sync(st) || st.b.disabled) return;
    var list = opts(sel); if (!list.length) return;
    var phone = isPhone(), tch = touch();
    var mm = monthMode(list);
    var pin = list.length > 3 && isPlaceholder(list[0], 0) ? list[0] : null;
    var showSearch = mm || list.length >= 7 || !!q;
    var pop = document.createElement('div'); pop.className = 'pkA-pop' + (phone ? ' pkA-sheet' : '') + (tch ? ' pkA-touch' : '');
    var lid = st.b.id + 'l';
    pop.innerHTML = (phone ? '<div class="pkA-grab"></div><div class="pkA-sh"><h3>' + esc(st.lab || 'Choose') + '</h3><button type="button" class="pkA-x" aria-label="Close">' + IC.x + '</button></div>' : '') +
      (showSearch ? '<div class="pkA-ps">' + IC.srch + '<input type="text" role="combobox" aria-autocomplete="list" aria-expanded="true" aria-controls="' + lid + '" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="' +
        esc(mm ? 'Type a month, e.g. “aug 25”' : 'Search ' + (list.length > 12 ? list.length + ' ' : '') + plural(st.lab) + '…') + '"><button type="button" class="pkA-clr" aria-label="Clear search">×</button></div>' : '') +
      '<div class="pkA-list" id="' + lid + '" role="listbox" tabindex="-1"' + (st.lab ? ' aria-label="' + esc(st.lab) + '"' : '') + '></div>' +
      (!phone ? '<div class="pkA-foot"><span class="pkA-cnt"></span><span class="pkA-keys"><kbd>↑↓</kbd> <kbd>Enter</kbd> <kbd>Esc</kbd></span></div>' : '');
    var host = st.b.closest('dialog[open]') || document.body;
    var shade = null;
    if (phone) { shade = document.createElement('div'); shade.className = 'pkA-shade'; host.appendChild(shade); shade.addEventListener('click', function () { close(true); }); }
    host.appendChild(pop);
    var inp = pop.querySelector('input'), box = pop.querySelector('.pkA-list'), cnt = pop.querySelector('.pkA-cnt');
    var ext = extOf(sel) || {}, quick = [];
    if (ext.quick) { try { quick = ext.quick(sel) || []; } catch (e) { quick = []; } }
    var S = CUR = { st: st, pop: pop, shade: shade, inp: inp, box: box, list: list, mm: mm, pin: pin, items: [], act: -1, year: null, phone: phone, kb: kb, ext: ext, quick: quick };
    var selO = list.filter(function (o) { return o.sel; })[0];
    if (mm) { var ys = years(list); var y = selO && YM.test(selO.v) ? YM.exec(selO.v)[1] : (ys.indexOf(String(new Date().getFullYear())) >= 0 ? String(new Date().getFullYear()) : ys[ys.length - 1]); S.year = y; S.years = ys; }
    render(S, q || '');
    if (cnt) {
      var ft = '';
      if (ext.foot) { try { ft = ext.foot(sel) || ''; } catch (e) { ft = ''; } }
      if (!ft && mm) { var ms = list.filter(function (o) { return YM.test(o.v); }).map(function (o) { return o.v; }).sort(); var mt = function (v) { return MON[+v.slice(5, 7) - 1] + ' ' + v.slice(0, 4); };
        ft = (selO ? selO.t + ' picked · ' : '') + (ms.length ? mt(ms[0]) + ' – ' + mt(ms[ms.length - 1]) : ''); }
      cnt.textContent = ft || (list.length + ' ' + (list.length === 1 ? 'choice' : plural(st.lab)));
    }
    if (mm && pop.querySelector('.pkA-keys')) pop.querySelector('.pkA-keys').innerHTML = '<kbd>Esc</kbd>';
    st.b.setAttribute('aria-expanded', 'true'); st.b.setAttribute('aria-controls', lid);
    if (!phone) place(S);
    requestAnimationFrame(function () { pop.classList.add('pkA-in'); if (shade) shade.classList.add('pkA-in'); });
    if (inp) {
      if (q) inp.value = q;
      if (q) render(S, q);
      inp.addEventListener('input', function () { inp.parentNode.classList.toggle('pkA-has', !!inp.value); render(S, inp.value); });
      inp.parentNode.querySelector('.pkA-clr').addEventListener('click', function () { inp.value = ''; inp.parentNode.classList.remove('pkA-has'); render(S, ''); inp.focus(); });
      if (q) inp.parentNode.classList.add('pkA-has');
      if (kb || !tch) inp.focus({ preventScroll: true });
      inp.addEventListener('keydown', function (e) { keys(S, e); });
    } else { box.focus({ preventScroll: true }); }
    box.addEventListener('keydown', function (e) { if (e.target === box) keys(S, e); });
    pop.addEventListener('mousedown', function (e) { if (!e.target.closest('input')) e.preventDefault(); }); // keep focus where it is
    pop.addEventListener('click', function (e) {
      var x = e.target.closest('.pkA-x'); if (x) { close(true); return; }
      var yb = e.target.closest('[data-yr]'); if (yb) { var i = S.years.indexOf(S.year) + (+yb.getAttribute('data-yr')); if (i >= 0 && i < S.years.length) { S.year = S.years[i]; render(S, inp ? inp.value : ''); } return; }
      var it = e.target.closest('.pkA-it'); if (it && !it.classList.contains('pkA-dis')) act(S, it);
    });
    pop.addEventListener('mousemove', function (e) { var it = e.target.closest('.pkA-it'); if (it && !it.classList.contains('pkA-dis')) setAct(S, S.items.indexOf(it), true); });
    var s = box.querySelector('.pkA-sel:not(.pkA-all)'); if (s && !q) { var bt = box.getBoundingClientRect(), it2 = s.getBoundingClientRect(); if (it2.bottom > bt.bottom) box.scrollTop += it2.top - bt.top - bt.height / 3; }
  }
  function years(list) { var y = {}; list.forEach(function (o) { var m = YM.exec(o.v); if (m) y[m[1]] = 1; }); return Object.keys(y).sort(); }
  function itemHTML(o, words, cls) {
    return '<div class="pkA-it' + (cls || '') + (o.sel ? ' pkA-sel' : '') + (o.dis ? ' pkA-dis' : '') + '" role="option" id="' + (CUR.st.b.id) + 'o' + o.i + (cls && cls.indexOf('rc') >= 0 ? 'r' : '') + '" data-i="' + o.i + '" aria-selected="' + (o.sel ? 'true' : 'false') + '"' + (o.dis ? ' aria-disabled="true"' : '') + '>' +
      '<span class="pkA-nm">' + hl(o.t || '—', words) + '</span><span class="pkA-ck">' + IC.ck + '</span></div>';
  }
  function render(S, q) {
    var words = norm(q).split(' ').filter(Boolean), list = S.list, h = '', shown = 0;
    if (words.length) {
      var m = list.filter(function (o) { var s = srchText(o); return words.every(function (w) { return s.indexOf(w) >= 0; }); });
      m.sort(function (a, b) { var x = norm(a.t).indexOf(words[0]) === 0 ? 0 : 1, y = norm(b.t).indexOf(words[0]) === 0 ? 0 : 1; return x - y || a.i - b.i; });
      var groups = {}; var order = [];
      m.forEach(function (o) { if (!groups[o.g]) { groups[o.g] = []; order.push(o.g); } groups[o.g].push(o); });
      order.forEach(function (g) { if (g || order.length > 1) h += '<div class="pkA-gh"><span>' + esc(g || 'Other') + '</span><em>' + groups[g].length + '</em></div>'; groups[g].forEach(function (o) { h += itemHTML(o, words); }); });
      shown = m.length;
      var qh = S.quick.length ? quickHTML(S, words) : '';
      if (qh) { h += '<div class="pkA-gh"><span>Quick picks</span></div><div class="pkA-qp">' + qh + '</div>'; shown++; }
      if (!shown) h = '<div class="pkA-none">No match for “' + esc(q) + '”</div>';
    } else if (S.mm) {
      var mo = {}, other = [];
      list.forEach(function (o) { var x = YM.exec(o.v); if (x) mo[o.v] = o; else other.push(o); });
      var yi = S.years.indexOf(S.year);
      h += '<div class="pkA-yr"><span>' + esc(S.year) + '</span><span><button type="button" data-yr="-1" aria-label="Previous year"' + (yi <= 0 ? ' disabled' : '') + '>' + IC.l + '</button><button type="button" data-yr="1" aria-label="Next year"' + (yi >= S.years.length - 1 ? ' disabled' : '') + '>' + IC.r + '</button></span></div><div class="pkA-mg">';
      for (var k = 1; k <= 12; k++) { var v = S.year + '-' + (k < 10 ? '0' : '') + k, o2 = mo[v];
        if (o2) h += '<div class="pkA-it' + (o2.sel ? ' pkA-sel' : '') + (o2.dis ? ' pkA-dis' : '') + '" role="option" id="' + S.st.b.id + 'o' + o2.i + '" data-i="' + o2.i + '" aria-selected="' + o2.sel + '" title="' + esc(o2.t) + '"><span class="pkA-nm">' + MON[k - 1] + '</span><span class="pkA-ck"></span></div>';
        else h += '<div class="pkA-it pkA-dis" aria-hidden="true"><span class="pkA-nm">' + MON[k - 1] + '</span></div>'; }
      h += '</div>';
      if (S.quick.length) { h += '<div class="pkA-gh"><span>Quick picks</span></div><div class="pkA-qp">' + quickHTML(S, []) + '</div>'; }
      else if (other.length) { h += '<div class="pkA-gh"><span>Quick picks</span></div><div class="pkA-qp">'; other.forEach(function (o) { h += itemHTML(o, []); }); h += '</div>'; }
      shown = list.length;
    } else {
      if (S.quick.length) h += '<div class="pkA-qp pkA-qtop">' + quickHTML(S, []) + '</div>';
      if (S.pin) h += itemHTML(S.pin, [], ' pkA-all');
      var rest = list.filter(function (o) { return o !== S.pin; });
      if (rest.length >= 12) {
        var rc = getRecent(S.st).map(function (v) { return rest.filter(function (o) { return o.v === v; })[0]; }).filter(Boolean).slice(0, 4);
        if (rc.length) { h += '<div class="pkA-gh"><span>Recent</span></div>'; rc.forEach(function (o) { h += itemHTML(o, [], ' pkA-rc'); }); }
      }
      var gs = {}, go = [];
      rest.forEach(function (o) { if (!gs[o.g]) { gs[o.g] = []; go.push(o.g); } gs[o.g].push(o); });
      var many = go.length > 1 || (go[0] && go[0] !== '');
      go.forEach(function (g) { if (many || h) h += '<div class="pkA-gh"><span>' + esc(g || (many ? 'Other' : (S.st.lab ? 'All ' + plural(S.st.lab) : 'All choices'))) + '</span><em>' + gs[g].length + '</em></div>'; gs[g].forEach(function (o) { h += itemHTML(o, []); }); });
      shown = list.length;
    }
    S.box.innerHTML = h;
    // unique option nodes in DOM order (recent rows duplicate real ones; both work)
    S.items = Array.prototype.slice.call(S.box.querySelectorAll('.pkA-it:not(.pkA-dis)'));
    var start = -1;
    if (words.length) start = 0; else S.items.some(function (el, i) { if (el.classList.contains('pkA-sel') && !el.classList.contains('pkA-rc') && !el.classList.contains('pkA-q')) { start = i; return true; } return false; });
    if (start < 0 && !words.length) S.items.some(function (el, i) { if (el.classList.contains('pkA-sel')) { start = i; return true; } return false; });
    S.act = -1; setAct(S, start, true);
    if (!S.phone && S.pop.classList.contains('pkA-in')) place(S);
  }
  function setAct(S, i, noScroll) {
    if (S.act >= 0 && S.items[S.act]) S.items[S.act].classList.remove('pkA-act');
    S.act = i; var el = S.items[i];
    if (el) { el.classList.add('pkA-act'); if (!noScroll) el.scrollIntoView({ block: 'nearest' }); if (S.inp) S.inp.setAttribute('aria-activedescendant', el.id); else S.box.setAttribute('aria-activedescendant', el.id); }
  }
  function keys(S, e) {
    var n = S.items.length, k = e.key;
    var grid = S.mm && S.items[S.act] && S.items[S.act].parentNode.classList.contains('pkA-mg') && !(S.inp && S.inp.value);
    if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); var step = grid ? 4 : 1; var i = S.act < 0 ? (k === 'ArrowDown' ? 0 : n - 1) : S.act + (k === 'ArrowDown' ? step : -step); setAct(S, Math.max(0, Math.min(n - 1, i))); }
    else if (grid && (k === 'ArrowLeft' || k === 'ArrowRight') && !(S.inp && S.inp.value)) { e.preventDefault(); setAct(S, Math.max(0, Math.min(n - 1, S.act + (k === 'ArrowRight' ? 1 : -1)))); }
    else if (k === 'PageDown' || k === 'PageUp') { e.preventDefault(); setAct(S, Math.max(0, Math.min(n - 1, S.act + (k === 'PageDown' ? 8 : -8)))); }
    else if ((k === 'Home' || k === 'End') && !(S.inp && S.inp.value)) { e.preventDefault(); setAct(S, k === 'Home' ? 0 : n - 1); }
    else if (k === 'Enter') { e.preventDefault(); if (S.items[S.act]) act(S, S.items[S.act]); }
    else if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); if (S.inp && S.inp.value) { S.inp.value = ''; S.inp.parentNode.classList.remove('pkA-has'); render(S, ''); } else close(true); }
    else if (k === 'Tab') { close(false); }
    else if (!S.inp && k.length === 1 && /\S/.test(k)) { var c = k.toLowerCase(); for (var j = 1; j <= n; j++) { var x = S.items[(S.act + j) % n]; if (norm(x.textContent).charAt(0) === c) { setAct(S, (S.act + j) % n); break; } } }
  }
  function act(S, el) {
    if (el.hasAttribute('data-q')) { var q = S.quick[+el.getAttribute('data-q')]; close(!q || !q.keepFocus ? true : false); if (q && q.run) setTimeout(function () { try { q.run(S.st.sel); } catch (e) { if (window.console) console.warn('pickerA quick', e); } }, 0); return; }
    pick(S, +el.getAttribute('data-i'));
  }
  function quickHTML(S, words) {
    var h = '';
    S.quick.forEach(function (q, k) {
      if (words.length && !words.every(function (w) { return norm(q.label).indexOf(w) >= 0; })) return;
      h += '<div class="pkA-it pkA-q' + (q.on ? ' pkA-sel' : '') + '" role="option" id="' + S.st.b.id + 'q' + k + '" data-q="' + k + '" aria-selected="' + (q.on ? 'true' : 'false') + '"><span class="pkA-nm">' + esc(q.label) + '</span><span class="pkA-ck">' + IC.ck + '</span></div>';
    });
    return h;
  }
  function pick(S, i) {
    var sel = S.st.sel, o = sel.options[i]; if (!o || o.disabled) return;
    var changed = sel.selectedIndex !== i;
    close(true);
    if (changed) {
      sel.selectedIndex = i;
      addRecent(S.st, o.value);
      sync(S.st);
      sel.dispatchEvent(new Event('input', { bubbles: true }));
      sel.dispatchEvent(new Event('change', { bubbles: true }));
    }
    setTimeout(function () { sync(S.st); }, 0);
  }
  function place(S) {
    var b = S.st.b.getBoundingClientRect(), pop = S.pop;
    var vv = window.visualViewport, VW = vv ? vv.width : innerWidth, VH = vv ? vv.height : innerHeight, OX = vv ? vv.offsetLeft : 0, OY = vv ? vv.offsetTop : 0;
    var w = Math.min(Math.max(b.width, S.mm ? 340 : 300), S.list.length > 20 || S.mm ? 400 : 360, VW - 16);
    pop.style.width = w + 'px';
    var left = Math.max(OX + 8, Math.min(b.left, OX + VW - w - 8));
    var below = OY + VH - b.bottom - 12, above = b.top - OY - 12;
    pop.style.maxHeight = 'none'; var natural = pop.scrollHeight;
    var up = below < Math.min(natural, 320) && above > below;
    var mh = Math.max(180, Math.min(up ? above : below, 520));
    pop.style.maxHeight = mh + 'px'; pop.style.left = left + 'px';
    var hgt = Math.min(natural, mh);
    pop.style.top = (up ? Math.max(OY + 8, b.top - 6 - hgt) : b.bottom + 6) + 'px';
    pop.classList.toggle('pkA-up', up);
  }
  function close(focusBack) {
    var S = CUR; if (!S) return; CUR = null;
    S.st.b.setAttribute('aria-expanded', 'false');
    var p = S.pop, sh = S.shade;
    p.classList.remove('pkA-in'); if (sh) sh.classList.remove('pkA-in');
    setTimeout(function () { p.remove(); if (sh) sh.remove(); }, 160);
    if (focusBack && S.st.b.isConnected && !S.phone) S.st.b.focus({ preventScroll: true });
  }
  document.addEventListener('pointerdown', function (e) { if (CUR && !CUR.pop.contains(e.target) && !CUR.st.b.contains(e.target) && !(CUR.shade && CUR.shade === e.target)) close(false); }, true);
  window.addEventListener('scroll', function (e) { if (!CUR || CUR.phone) return; if (CUR.pop.contains(e.target)) return; var r = CUR.st.b.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight || !CUR.st.b.isConnected) close(false); else place(CUR); }, true);
  window.addEventListener('resize', function () { if (!CUR) return; if (CUR.phone !== isPhone()) close(false); else if (!CUR.phone) place(CUR); });
  if (window.visualViewport) visualViewport.addEventListener('resize', function () { if (CUR && !CUR.phone) place(CUR); });
  document.addEventListener('keydown', function (e) { if (CUR && e.key === 'Escape' && !CUR.pop.contains(e.target)) { close(true); } }, true);

  // ---------- arrow keys inside an app's own picker lists (they already open, search and pick; this adds Up/Down) ----------
  var NAV = [{ box: '#picker', item: '.pk-item', search: '.pk-search input', foot: true }];   // My Tasks' one picker (Status, Priority, Owner, List, Property, Sort...)
  function navFoot() { // the Picker A footer (count + keys) on an app's own picker while it is open
    for (var i = 0; i < NAV.length; i++) {
      if (!NAV[i].foot) continue; var box = document.querySelector(NAV[i].box); if (!box || box.hidden || !box.offsetParent && getComputedStyle(box).position !== 'fixed') continue;
      var n = Array.prototype.filter.call(box.querySelectorAll(NAV[i].item), function (x) { return x.offsetParent; }).length;
      var f = box.querySelector(':scope > .pkA-xfoot');
      var txt = n + ' choice' + (n === 1 ? '' : 's');
      if (!f) { f = document.createElement('div'); f.className = 'pkA-xfoot'; f.setAttribute('aria-hidden', 'true'); f.innerHTML = '<span></span><span class="pkA-keys"><kbd>↑↓</kbd> <kbd>Enter</kbd> <kbd>Esc</kbd></span>'; box.appendChild(f); }
      if (f.firstChild.textContent !== txt) f.firstChild.textContent = txt;
    }
  }
  document.addEventListener('keydown', function (e) {
    if (CUR || (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') || e.altKey || e.ctrlKey || e.metaKey) return;
    var t = e.target; if (!t || !t.closest) return;
    for (var i = 0; i < NAV.length; i++) {
      var box = t.closest(NAV[i].box); if (!box) continue;
      var its = Array.prototype.filter.call(box.querySelectorAll(NAV[i].item), function (x) { return x.offsetParent && !x.disabled; }); if (!its.length) return;
      var k = its.indexOf(t.closest(NAV[i].item)), inSearch = t.matches && t.matches(NAV[i].search);
      if (!inSearch && k < 0 && t.tagName === 'INPUT') return;
      e.preventDefault();
      var n = inSearch ? (e.key === 'ArrowDown' ? 0 : -1) : k + (e.key === 'ArrowDown' ? 1 : -1);
      if (n < 0) { var s = box.querySelector(NAV[i].search); if (s) s.focus(); return; }
      its[Math.min(n, its.length - 1)].focus(); if (its[Math.min(n, its.length - 1)].scrollIntoView) its[Math.min(n, its.length - 1)].scrollIntoView({ block: 'nearest' });
      return;
    }
  });

  // ---------- scan ----------
  var pending = false;
  function scan() {
    pending = false;
    var all = document.getElementsByTagName('select');
    for (var i = 0; i < all.length; i++) if (!all[i].__pkA) { try { enhance(all[i]); } catch (e) { if (window.console) console.warn('pickerA', e); } }
  }
  function later() { if (!pending) { pending = true; (window.requestAnimationFrame || setTimeout)(function () { scan(); try { navFoot(); } catch (e) {} }); } }
  function tick() {
    var keep = [];
    for (var i = 0; i < ENH.length; i++) { var st = ENH[i]; try { if (sync(st)) keep.push(st); else if (CUR && CUR.st === st) close(false); } catch (e) {} }
    ENH = keep;
    if (CUR && !CUR.st.b.isConnected) close(false);
    scan();
  }
  function start() {
    scan();
    new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) { if (ms[i].addedNodes.length || ms[i].type === 'attributes') { later(); return; } } }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style', 'hidden', 'open'] });
    setInterval(tick, 450);
    document.addEventListener('reset', function () { setTimeout(tick, 0); }, true);
    window.addEventListener('pageshow', tick);
  }
  window.PickerA = { version: VER, extend: function (test, cfg) { EXT.push({ test: test, cfg: cfg || {} }); }, refresh: tick, close: function () { close(false); }, enhance: enhance, list: function () { return ENH.map(function (s) { return s.sel; }); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

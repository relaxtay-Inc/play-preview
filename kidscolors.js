// Relaxtay Play: Little kids colour setting (kidscolors-20261108).
// Admin › Settings › "Little kids colours": 'full' (Full colour, default) or 'brand' (Relaxtay colours: teal/grey/black/white).
// Usage in a toy module (public/games/<id>.js):
//   import { kidsPalette, kidsBrand, kpick } from '../kidscolors.js';
//   const COLS = kpick(FULL_COLS, BRAND_COLS);   // FULL when 'full', BRAND when 'brand'
// The value is read when the module first loads (GET /api/kids/config, 1.2 s timeout, then the last known value
// in localStorage 'rp:kidscolors', else 'full') and refreshed every 2 min and when the page becomes visible.
// Call kidsPalette()/kpick() INSIDE your mount function (each time the toy opens), not at module top level,
// so an admin change shows the next time a toy is opened.
// Testing override: add ?kc=brand or ?kc=full to the page URL (before the #).
const LS = 'rp:kidscolors';
let P = null;
try { P = localStorage.getItem(LS); } catch (e) { }
try {
  const q = new URLSearchParams(location.search).get('kc');
  if (q === 'brand' || q === 'full') P = q;
  else {
    const ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const t = setTimeout(() => { try { ctl && ctl.abort(); } catch (e) { } }, 1200);
    const r = await fetch('/play-preview/api/kids/config', { cache: 'no-store', credentials: 'same-origin', signal: ctl ? ctl.signal : undefined }).then(r => r.ok ? r.json() : null).catch(() => null);
    clearTimeout(t);
    if (r && (r.palette === 'brand' || r.palette === 'full')) { P = r.palette; try { localStorage.setItem(LS, P); } catch (e) { } }
  }
} catch (e) { }
// refresh quietly every 2 minutes, so a toy opened later (it calls kidsPalette() when it opens) gets the new admin choice without a reload
async function refresh() { try { const r = await fetch('/play-preview/api/kids/config', { cache: 'no-store', credentials: 'same-origin' }).then(r => r.ok ? r.json() : null); if (r && (r.palette === 'brand' || r.palette === 'full') && !new URLSearchParams(location.search).get('kc')) { P = r.palette; try { localStorage.setItem(LS, P); } catch (e) { } } } catch (e) { } }
try { setInterval(refresh, 120e3); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refresh(); }); } catch (e) { }
export function kidsPalette() { return P === 'brand' ? 'brand' : 'full'; }
export function kidsBrand() { return kidsPalette() === 'brand'; }
export function kpick(full, brand) { return kidsBrand() ? brand : full; }
export default kidsPalette;

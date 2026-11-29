// age-20261128: "Who's playing?" age bands (approved look, Nov 28). A band only picks the starting
// difficulty of each game - every level stays openable from the game's page. The band is stored on
// this device (localStorage), never a date of birth, and a grown-up can change it any time.
export const BANDS = [
  { id: 'little', name: 'Little kids', ages: '3 to 5', start: 0.55, tint: '#fdeaea', note: 'Tracing, counting, colors. No timers, no losing streaks.',
    ic: '<svg viewBox="0 0 100 100"><circle cx="50" cy="56" r="27" fill="#e0434a"/><path d="M50 30v53" stroke="#a0272d" stroke-width="4"/><circle cx="39" cy="50" r="4.5" fill="#a0272d"/><circle cx="61" cy="50" r="4.5" fill="#a0272d"/><circle cx="39" cy="66" r="4.5" fill="#a0272d"/><circle cx="61" cy="66" r="4.5" fill="#a0272d"/><path d="M40 25q10-9 20 0" stroke="#a0272d" stroke-width="4" fill="none"/></svg>' },
  { id: 'kids', name: 'Kids', ages: '6 to 9', start: 0.65, tint: '#fdf3dd', note: 'Arcade and word games start on easy levels, timers off at first.',
    ic: '<svg viewBox="0 0 100 100"><path d="M50 14 68 38 50 62 32 38z" fill="#e9a52e"/><path d="M50 14v48M32 38h36" stroke="#a8701a" stroke-width="4"/><path d="M50 62q-8 14 2 24" stroke="#a8701a" stroke-width="4" fill="none"/></svg>' },
  { id: 'tween', name: 'Tweens', ages: '10 to 12', start: 0.85, tint: '#e9f4fb', note: 'Everything unlocked, starting on easy-medium levels.',
    ic: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="30" fill="none" stroke="#3f8cff" stroke-width="8"/><circle cx="50" cy="50" r="12" fill="#3f8cff"/></svg>' },
  { id: 'teen', name: 'Teens & adults', ages: '13+', start: 1.1, tint: '#e6f4f5', note: 'The full library, starting on medium. Hard and expert unlock fast.',
    ic: '<svg viewBox="0 0 100 100"><path d="M50 12l10 20 22 3-16 16 4 22-20-11-20 11 4-22-16-16 22-3z" fill="#017785"/></svg>' },
];
const KEY = 'rp:ageband';
// ?band=kids in the URL picks a band (handy for previews); it is remembered on the device.
const urlBand = () => { try { const b = new URLSearchParams(location.search).get('band'); return BANDS.some(x => x.id === b) ? b : null; } catch (e) { return null; } };
export const getBand = () => { const u = urlBand(); if (u) return u; try { const b = localStorage.getItem(KEY); return BANDS.some(x => x.id === b) ? b : null; } catch (e) { return null; } };
export const setBand = b => { try { if (b) localStorage.setItem(KEY, b); else localStorage.removeItem(KEY); } catch (e) { } };
export const bandOf = id => BANDS.find(b => b.id === id) || BANDS[BANDS.length - 1];
export const bandLabel = id => { const b = bandOf(id); return b.name + ' · ' + b.ages; };
// Games that fit a band: young bands see the kids' shelves first; older bands get the full library.
export const fitsBand = (g, bandId) => bandId === 'little' ? g.cats.includes('little') : bandId === 'kids' ? (g.cats.includes('kids') || g.cats.includes('little')) : true;
// The variant a band starts on: the point-earning variant whose difficulty is closest to the band's start.
export function startVariant(g, bandId) {
  const b = bandOf(bandId); const earn = g.variants.filter(v => !v.friend && !v.noPoints); const vs = earn.length ? earn : g.variants;
  return vs.reduce((best, v) => Math.abs((v.mult == null ? 1 : v.mult) - b.start) < Math.abs((best.mult == null ? 1 : best.mult) - b.start) ? v : best, vs[0]);
}
// Ribbon label + color for a difficulty (mult): easy green, medium amber, hard red.
export const diffOf = mult => mult == null || mult <= 0.6 ? ['Easy start', ''] : mult <= 1.15 ? ['Medium', 'mid'] : ['Hard', 'hard'];
export const CHECK = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg>';
export const SUN = '<svg class="sun" viewBox="0 0 100 100"><defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f9d976"/><stop offset="1" stop-color="#f6a73c"/></linearGradient></defs><circle cx="50" cy="50" r="30" fill="url(#sg)"/><g stroke="#f6a73c" stroke-width="5" stroke-linecap="round"><path d="M50 6v10M50 84v10M6 50h10M84 50h10M18 18l7 7M75 75l7 7M82 18l-7 7M25 75l-7 7"/></g><circle cx="41" cy="46" r="3.5" fill="#7a4b12"/><circle cx="59" cy="46" r="3.5" fill="#7a4b12"/><path d="M41 57q9 8 18 0" stroke="#7a4b12" stroke-width="4" fill="none" stroke-linecap="round"/></svg>';
export const PLAYIC = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
export const INFO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.1"/></svg>';

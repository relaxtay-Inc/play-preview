// Relaxtay Play points rules (shared by the server and the app). Owned by the admin settings (Nov 8 2026).
// Points per win come from the game's DIFFICULTY (Easy / Medium / Hard / Expert), set in Admin > Points per win.
export const TIERS = [{ id: 'easy', name: 'Easy' }, { id: 'medium', name: 'Medium' }, { id: 'hard', name: 'Hard' }, { id: 'expert', name: 'Expert' }];
export const TIER_DEFAULTS = { easy: 20, medium: 50, hard: 100, expert: 200 };
// A variant may say its difficulty itself (v.diff). Otherwise its name says it ("Easy", "Hard", "Expert", "Kids", "Beginner"...),
// and otherwise its old weight (base points x level multiplier) puts it in a band.
export function diffOf(g, v) {
  if (!g || !v) return 'medium';
  if (v.diff && TIER_DEFAULTS[v.diff] != null) return v.diff;
  const n = (v.id + ' ' + v.name).toLowerCase();
  if (/\bexpert\b|4 suits|30×16/.test(n)) return 'expert';
  if (/\bhard\b|\bintermediate\b/.test(n)) return 'hard';
  if (/\bmedium\b/.test(n)) return 'medium';
  if (/\beasy\b|\bkids?\b|\bbeginner\b|\brelaxed\b|\bmini\b|\btiny\b|\bquick\b/.test(n)) return 'easy';
  const w = (g.pts || 50) * (v.mult == null ? 1 : v.mult);
  return w < 35 ? 'easy' : w < 65 ? 'medium' : w < 110 ? 'hard' : 'expert';
}
export function tierPoints(g, v, tiers) {
  if (!g || !v || v.noPoints) return 0;
  const t = tiers || TIER_DEFAULTS, d = diffOf(g, v);
  return Math.max(0, Math.round(+(t[d] != null ? t[d] : TIER_DEFAULTS[d]) || 0));
}

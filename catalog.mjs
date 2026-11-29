// Relaxtay Play game catalog (shared by the server and the app). Only games that really work are listed here.
// Each game has variants (levels / sizes / rule styles); every variant is one playable entry in the library count.
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i + 1));

export const CATEGORIES = [   // two-20261108: "2 players" chip right after All
  { id: 'two', name: '2 players' }, { id: 'twodev', name: '2 Phones' },   /* twodev-20261108 */ { id: 'party', name: 'Party games' },   // ngc-20261108   // Racing + Ball games added, plain plural labels (Nov 8 2026, cats-20261108)
  { id: 'racing', name: 'Racing' }, { id: 'ball', name: 'Ball games' }, { id: 'shooting', name: 'Shooting' }, { id: 'board', name: 'Board games' }, { id: 'strategy', name: 'Strategy' }, { id: 'cards', name: 'Cards' },
  { id: 'puzzle', name: 'Puzzles' }, { id: 'word', name: 'Words' }, { id: 'kids', name: 'Kids' }, { id: 'little', name: 'Little kids' }, { id: 'music', name: 'Music' }, { id: 'classics', name: 'Classics' },
];

const _lv = (n, m0 = .5, step = .05) => Array.from({ length: n }, (_, i) => ({ id: 'l' + (i + 1), name: 'Level ' + (i + 1), mult: +(m0 + i * step).toFixed(2) }));

export const GAMES = [
  { id: 'crush', name: 'Relaxtay Crush', like: 'Candy Crush', cats: ['puzzle', 'kids'], pts: 40, tag: 'Match 3 · 40 levels',
    blurb: 'Swap pool floats, sunhats and keys to make rows of three. Reach the target score before you run out of moves.',
    variants: range(40, i => ({ id: 'l' + i, name: 'Level ' + i, mult: 1 + Math.floor((i - 1) / 10) * 0.25 })) },
  { id: 'colorclash', name: 'Color Clash', like: 'Uno', cats: ['cards'], pts: 60, tag: 'Shedding cards',
    blurb: 'Match the color or the number, play Skip, Flip and +2 cards, and be first to empty your hand.',
    variants: [
      { id: 'c1', name: 'vs Relaxtay', mult: 1 }, { id: 'c2', name: 'vs 2 Relaxtay players', mult: 1.25 }, { id: 'c3', name: 'vs 3 Relaxtay players', mult: 1.5 },{ id: 'friend', name: 'Play with friends · 2-4 devices', mult: 0, noPoints: true, friend: true },   /* twodev2-cards1 */
       
      { id: 's1', name: 'Stacking rules · vs 1', mult: 1 }, { id: 's2', name: 'Stacking rules · vs 2', mult: 1.25 }, { id: 's3', name: 'Stacking rules · vs 3', mult: 1.5 }] },
  { id: 'chess', name: 'Chess', like: null, cats: ['board', 'classics', 'strategy'], pts: 80, tag: 'vs Relaxtay',
    blurb: 'The classic. Play white against Relaxtay at three levels, or pass and play with a friend.',
    variants: [{ id: 'easy', name: 'Easy', mult: 0.5 }, { id: 'medium', name: 'Medium', mult: 1 }, { id: 'hard', name: 'Hard', mult: 2 }, { id: 'friend', name: 'Play with a friend · 2 devices', mult: 0, noPoints: true, friend: true },   /* twodev-20261108 */
      { id: 'pass', name: '2 players · just for fun', mult: 0, noPoints: true }] },
  { id: 'checkers', name: 'Checkers', like: null, cats: ['board', 'classics', 'kids', 'strategy'], pts: 60, tag: 'vs Relaxtay',
    blurb: 'Jump and crown your pieces. Captures are required. Three Relaxtay levels or pass and play.',
    variants: [{ id: 'easy', name: 'Easy', mult: 0.5 }, { id: 'medium', name: 'Medium', mult: 1 }, { id: 'hard', name: 'Hard', mult: 1.75 }, { id: 'pass', name: '2 players · just for fun', mult: 0, noPoints: true }, { id: 'friend', name: 'Play with a friend · 2 devices', mult: 0, noPoints: true, friend: true },   /* twodev2-20261109 */
       ] },
  { id: 'solitaire', name: 'Solitaire', like: 'Klondike', cats: ['cards', 'classics'], pts: 50, tag: 'Klondike',
    blurb: 'Build the four foundations from Ace to King. Tap a card to move it, or drag it.',
    variants: [{ id: 'd1', name: 'Draw 1', mult: 1 }, { id: 'd3', name: 'Draw 3', mult: 1.5 }] },
  { id: 'sudoku', name: 'Sudoku', like: null, cats: ['puzzle', 'classics'], pts: 50, tag: 'New puzzle every game',
    blurb: 'Fill the grid so every row, column and box has each number once. A fresh puzzle is made every time.',
    variants: [{ id: 'easy', name: 'Easy', mult: 0.75 }, { id: 'medium', name: 'Medium', mult: 1 }, { id: 'hard', name: 'Hard', mult: 1.5 }, { id: 'expert', name: 'Expert', mult: 2 }, { id: 'mini', name: 'Mini 6×6', mult: 0.5 }] },
  { id: 'tiles', name: '2048 Tiles', like: '2048', cats: ['puzzle', 'kids'], pts: 40, tag: 'Slide & merge',
    blurb: 'Swipe to slide the tiles. Equal tiles merge. Reach the target tile to win.',
    variants: [{ id: 'g4', name: 'Classic 4×4 · 2048', mult: 1 }, { id: 'q4', name: 'Quick 4×4 · 512', mult: 0.5 }, { id: 'g5', name: 'Big 5×5 · 2048', mult: 0.75 }, { id: 'g3', name: 'Tiny 3×3 · 256', mult: 1.25 }] },
  { id: 'memory', name: 'Memory Match', like: 'Concentration', cats: ['puzzle', 'kids'], pts: 30, tag: 'Real Relaxtay house photos',
    blurb: 'Turn two cards at a time and find every pair, with real photos of the Relaxtay houses. Match names to photos, find the pools and game rooms, race the clock, or take turns against Relaxtay.',
    variants: [
      { id: 'h12', name: 'Houses · Easy · 12 cards', mult: 0.5, mode: 'houses', n: 12 }, { id: 'h20', name: 'Houses · Medium · 20 cards', mult: 1, mode: 'houses', n: 20 },
      { id: 'h30', name: 'Houses · Hard · 30 cards', mult: 1.5, mode: 'houses', n: 30 },
      { id: 'np12', name: 'Name to photo · 12 cards', mult: 0.75, mode: 'names', n: 12 }, { id: 'np20', name: 'Name to photo · 20 cards', mult: 1.25, mode: 'names', n: 20 },
      { id: 'am12', name: 'Amenities · 12 cards', mult: 0.75, mode: 'amenities', n: 12 }, { id: 'am20', name: 'Amenities · 20 cards', mult: 1.25, mode: 'amenities', n: 20 },
      { id: 'sp12', name: 'Speed · 12 cards · 45 s', mult: 1, mode: 'houses', n: 12, time: 45 }, { id: 'sp20', name: 'Speed · 20 cards · 90 s', mult: 1.5, mode: 'houses', n: 20, time: 90 },
      { id: 'hvs', name: 'Houses · vs Relaxtay', mult: 1.25, mode: 'houses', n: 20, vs: true, forget: 0.4 }, { id: 'hvs2', name: 'Houses · vs Relaxtay · Sharp', mult: 1.75, mode: 'houses', n: 20, vs: true, forget: 0.15 },{ id: 'friend', name: 'Play with a friend · 2-4 devices', mult: 0, noPoints: true, friend: true },   /* twodev2-20261109 */
       
      { id: 'r12', name: 'Resort icons · 12 cards', mult: 0.5, theme: 'resort', n: 12 }, { id: 'r20', name: 'Resort icons · 20 cards', mult: 1, theme: 'resort', n: 20 },
      { id: 'r30', name: 'Resort icons · 30 cards', mult: 1.5, theme: 'resort', n: 30 }, { id: 'rc', name: 'Resort icons · vs Relaxtay', mult: 1.25, theme: 'resort', n: 20, vs: true },
      { id: 'd12', name: 'Desert icons · 12 cards', mult: 0.5, theme: 'desert', n: 12 }, { id: 'd20', name: 'Desert icons · 20 cards', mult: 1, theme: 'desert', n: 20 },
      { id: 'd30', name: 'Desert icons · 30 cards', mult: 1.5, theme: 'desert', n: 30 }, { id: 'dc', name: 'Desert icons · vs Relaxtay', mult: 1.25, theme: 'desert', n: 20, vs: true }] },
  { id: 'wordweave', name: 'Word Weave', like: 'Scrabble', cats: ['word', 'board'], pts: 70, tag: 'Word tiles · vs Relaxtay',
  blurb: 'Build crossing words from your 7 tiles on a 15×15 board. Land on the bonus squares, use all 7 for +40, and outscore Relaxtay.',
  variants: [
    { id: 'easy', name: 'vs Relaxtay · Easy', mult: 0.5 }, { id: 'medium', name: 'vs Relaxtay · Medium', mult: 1 },
    { id: 'hard', name: 'vs Relaxtay · Hard', mult: 1.75 }, { id: 'quick', name: 'Quick game · first to 150', mult: 0.75 },
    { id: 'pass', name: '2 players · just for fun', mult: 0, noPoints: true },
      { id: 'friend', name: 'Play with a friend · 2 devices', mult: 0, noPoints: true, friend: true }   /* twodev2-board3-20261109 */
    ] },
  { id: 'mahjong', name: 'Shell Stack', like: 'Mahjong solitaire', cats: ['puzzle', 'classics'], pts: 50, tag: 'Tile matching · 7 layouts',
  blurb: 'Clear the stack by matching pairs of free tiles: nothing on top, and the left or right side open. Any two flowers match, and any two sky tiles match. Every deal can be cleared; Hint, Shuffle and Undo help.',
  variants: [
    { id: 'resort', name: 'Resort · 144 tiles', mult: 1.5, layout: 'resort' },
    { id: 'pyramid', name: 'Pyramid · 120 tiles', mult: 1.25, layout: 'pyramid' },
    { id: 'fortress', name: 'Fortress · 104 tiles', mult: 1.25, layout: 'fortress' },
    { id: 'bridge', name: 'Bridge · 82 tiles', mult: 1, layout: 'bridge' },
    { id: 'starfish', name: 'Starfish · 78 tiles', mult: 1, layout: 'starfish' },
    { id: 'lagoon', name: 'Lagoon · 72 tiles', mult: 0.75, layout: 'lagoon' },
    { id: 'cabana', name: 'Cabana · 48 tiles · easy', mult: 0.5, layout: 'cabana' }] },
  { id: 'backgammon', name: 'Backgammon', /* twodev2-likefix */ cats: ['board', 'classics'], pts: 70, tag: 'vs Relaxtay',
  blurb: 'Roll, race and hit. Tap a checker, then a highlighted point. Bear off all 15 first. Doubles move four times.',
  variants: [{ id: 'easy', name: 'Easy', mult: 0.5 }, { id: 'medium', name: 'Medium', mult: 1 }, { id: 'hard', name: 'Hard', mult: 1.75 }, { id: 'pass', name: '2 players · just for fun', mult: 0, noPoints: true }, { id: 'friend', name: 'Play with a friend · 2 devices', mult: 0, noPoints: true, friend: true },   /* twodev2-20261109 */
       ] },
  { id: 'spellchase', name: 'Spell Chase', like: 'Boggle', cats: ['word', 'puzzle', 'kids'], pts: 40, tag: 'Word hunt · 3 minutes',
  blurb: 'Drag or tap through touching letters to spell words before the timer runs out. Reach the target score, or beat Relaxtay. Missed words are shown at the end.',
  variants: [
    { id: 'classic', name: '4×4 · 3 minutes', mult: 1 }, { id: 'sprint', name: '4×4 Sprint · 90 seconds', mult: 1 },
    { id: 'big', name: '5×5 · 3 minutes', mult: 1.25 }, { id: 'kids', name: 'Kids · 4×4, easy target', mult: 0.5 },
    { id: 'vsc', name: 'vs Relaxtay · 4×4', mult: 1.25 }, { id: 'vsc5', name: 'vs Relaxtay · 5×5', mult: 1.5 }] },
  { id: 'trivia', name: 'Trivia Night', like: 'Trivial Pursuit', cats: ['word', 'kids', 'classics'], pts: 40, tag: '10 questions · 7 categories',
  blurb: 'Ten quick questions, 20 seconds each, starting with questions about the Relaxtay houses (with real photos). Get 7 right to win, or pick a category, or take on Relaxtay.',
  variants: [
    { id: 'relaxtay', name: 'Relaxtay Houses', mult: 1 }, { id: 'mixed', name: 'Mixed categories', mult: 1 },
    { id: 'travel', name: 'Travel & Places', mult: 1 }, { id: 'food', name: 'Food & Drink', mult: 1 }, { id: 'nature', name: 'Nature & Animals', mult: 1 },
    { id: 'movies', name: 'Movies & Music', mult: 1 }, { id: 'science', name: 'Science', mult: 1 }, { id: 'sports', name: 'Sports & Games', mult: 1 },
    { id: 'vs-easy', name: 'vs Relaxtay · Easy', mult: 0.75 }, { id: 'vs-medium', name: 'vs Relaxtay · Medium', mult: 1.25 }, { id: 'vs-hard', name: 'vs Relaxtay · Hard', mult: 1.75 }] },
  { id: 'flipside', name: 'Flip Side', like: 'Othello', cats: ['board', 'classics'], pts: 60, tag: 'Trap and flip',
  blurb: 'Place a disc to trap a line of the other color and flip it to yours. Grab the corners, and have the most discs when the board fills.',
  variants: [{ id: 'easy', name: 'Easy', mult: 0.5, size: 8 }, { id: 'medium', name: 'Medium', mult: 1, size: 8 }, { id: 'hard', name: 'Hard', mult: 1.75, size: 8 },
    { id: 'quick6', name: '6×6 Quick', mult: 0.6, size: 6 }, { id: 'pass', name: '2 players · just for fun', mult: 0, size: 8, pass: true, noPoints: true }, { id: 'friend', name: 'Play with a friend · 2 devices', mult: 0, noPoints: true, friend: true },   /* twodev2-20261109 */
       ] },
  { id: 'dots', name: 'Dots & Docks', like: 'Dots and Boxes', cats: ['board', 'kids'], pts: 45, tag: 'Close the docks',
  blurb: 'Take turns laying planks between posts. Close the fourth side of a dock to claim it and go again. Most docks wins.',
  variants: [{ id: 'g4', name: '4×4 vs Relaxtay', mult: 0.6, size: 4, level: 'medium' }, { id: 'g6', name: '6×6 vs Relaxtay', mult: 1, size: 6, level: 'medium' },
    { id: 'g8', name: '8×8 vs Relaxtay', mult: 1.75, size: 8, level: 'hard' }, { id: 'pass', name: '2 players · just for fun', mult: 0, size: 5, pass: true, noPoints: true }, { id: 'friend', name: 'Play with a friend · 2 devices', mult: 0, noPoints: true, friend: true },   /* twodev2-20261109 */
       ] },
  { id: 'dominoes', name: 'Dominoes', like: null, cats: ['board', 'classics', 'kids'], pts: 50, tag: 'Draw dominoes · double-six',
  blurb: 'Match an open end of the line with your tiles. No match? Draw from the boneyard. Go out first to score every pip left in the other hands.',
  variants: [
    { id: 'm1', name: 'vs Relaxtay · to 100', mult: 1.5, opp: 1, target: 100 }, { id: 'm3', name: 'vs 3 Relaxtay players · to 100', mult: 2, opp: 3, target: 100 },
    { id: 's1', name: 'Single round · vs 1', mult: 0.5, opp: 1, single: true }, { id: 's3', name: 'Single round · vs 3', mult: 0.75, opp: 3, single: true },
      { id: 'pass', name: '2 players · to 100 · just for fun', mult: 0, noPoints: true, opp: 1, target: 100, pass: true },
      { id: 'pass1', name: '2 players · single round · just for fun', mult: 0, noPoints: true, opp: 1, single: true, pass: true }, { id: 'friend', name: 'Play with a friend · 2-4 devices', mult: 0, noPoints: true, friend: true },   /* twodev2-20261109 */
       ] },
  { id: 'freecell', name: 'FreeCell', like: null, cats: ['cards', 'classics'], pts: 60, tag: 'Every deal can be won',
  blurb: 'Move every card home, Ace to King by suit. Use the free cells to park cards. Tap a card to move it, or drag it. Every deal has been checked to be winnable.',
  variants: [
    { id: 'classic', name: 'Classic · 4 free cells', mult: 1, cells: 4 },
    { id: 'relaxed', name: 'Relaxed · 5 free cells', mult: 0.75, cells: 5 },
    { id: 'expert', name: 'Expert · 3 free cells', mult: 1.5, cells: 3 },
    { id: 'double', name: 'Two decks · 6 free cells', mult: 2, cells: 6, decks: 2 }] },
  { id: 'fourup', name: 'Four Up', like: 'Connect 4', cats: ['board', 'kids'], pts: 40, tag: 'Drop four in a row',
  blurb: 'Tap a column to drop a disc. Line up four across, down or on a diagonal before Relaxtay does.',
  variants: [
    { id: 'easy', name: 'Classic 7×6 · Easy', mult: 0.5, level: 'easy' }, { id: 'medium', name: 'Classic 7×6 · Medium', mult: 1, level: 'medium' }, { id: 'hard', name: 'Classic 7×6 · Hard', mult: 2, level: 'hard' },
    { id: 'big', name: 'Big Table 9×7 · Medium', mult: 1, w: 9, h: 7, level: 'medium' }, { id: 'bigh', name: 'Big Table 9×7 · Hard', mult: 2, w: 9, h: 7, level: 'hard' },
    { id: 'five', name: 'Five Up 9×7 · Medium', mult: 1, w: 9, h: 7, k: 5, level: 'medium' }, { id: 'fiveh', name: 'Five Up 9×7 · Hard', mult: 1.75, w: 9, h: 7, k: 5, level: 'hard' },
    { id: 'pass', name: '2 players · just for fun', mult: 0, noPoints: true, pass: true }, { id: 'friend', name: 'Play with a friend · 2 devices', mult: 0, noPoints: true, friend: true },   /* twodev2-20261109 */
       ] },
  { id: 'spider', name: 'Spider', like: 'Spider solitaire', cats: ['cards'], pts: 70, tag: 'Two decks · 10 columns',
  blurb: 'Build runs from King down to Ace in one suit to clear them. Any card can sit on one a rank higher, but only same-suit runs move together. Tap the deck to deal a new row. Undo as much as you like.',
  variants: [
    { id: 's1', name: '1 suit · relaxed', mult: 0.75, suits: 1 },
    { id: 's2', name: '2 suits', mult: 1.5, suits: 2 },
    { id: 's4', name: '4 suits · expert', mult: 3, suits: 4 }] },
  { id: 'tilerummy', name: 'Tile Rummy', like: 'Rummikub', cats: ['board', 'classics'], pts: 60, tag: 'Runs & groups · vs Relaxtay or a friend',
  blurb: 'Lay down runs (same color, in a row) and groups (same number, different colors). Your first play needs 30 points from your own tiles. After that, rearrange the table as you like, as long as every set is valid when you tap Done. First to play every tile wins.',
  variants: [
    { id: 'c1', name: 'vs Relaxtay', mult: 1, opp: 1 },
    { id: 'friend', name: 'Play with a friend · 2 devices', mult: 0, noPoints: true, friend: true },   // rummy2p-20261108
    { id: 'c2', name: 'vs 2 Relaxtay players', mult: 1.25, opp: 2 },
    { id: 'c3', name: 'vs 3 Relaxtay players', mult: 1.5, opp: 3 },
    { id: 'quick', name: 'Quick round · 10 tiles · 20-pt meld', mult: 0.75, opp: 1, meld: 20, hand: 10 }] },
  { id: 'pyramid', name: 'Pyramid', like: 'Pyramid solitaire', cats: ['cards', 'puzzle'], pts: 50, tag: 'Pairs that make 13',
  blurb: 'Clear the pyramid by pairing open cards that add up to 13. Jacks are 11, Queens 12, and Kings go alone. Tap the deck for a new card. Every deal can be cleared.',
  variants: [
    { id: 'classic', name: 'Classic · 1 pass', mult: 1, passes: 1 },
    { id: 'relaxed', name: 'Relaxed · 3 passes', mult: 0.6, passes: 3 }] },
  { id: 'bubblepop', name: 'Bubble Pop', like: 'Bubble Shooter', cats: ['puzzle', 'shooting', 'kids'], pts: 40, tag: 'Aim & pop · 30 levels',
  blurb: 'Drag to aim, then let go to shoot. Bounce off the walls. Three or more of a color pop, and bubbles left hanging drop. The ceiling comes down every few shots, so clear the board before it reaches the line.',
  variants: range(30, i => ({ id: 'l' + i, name: 'Level ' + i, mult: 1 + Math.floor((i - 1) / 10) * 0.25 })) },
  { id: 'peaks', name: 'Three Peaks', like: 'TriPeaks', cats: ['cards', 'kids'], pts: 40, tag: 'Higher or lower · streaks',
  blurb: 'Clear all three peaks. Tap an open card that is one higher or one lower than the card on top. Each play in a row builds your streak bonus. Tap the deck when you are stuck. Every deal can be cleared.',
  variants: [
    { id: 'classic', name: 'Classic', mult: 1 },
    { id: 'wrap', name: 'Wrap · K and A link', mult: 0.75, wrap: true }] },
  { id: 'seabattle', name: 'Sea Battle', like: 'Battleship', cats: ['board', 'classics', 'kids', 'strategy'], pts: 50, tag: 'Find the hidden fleet',
  blurb: 'Hide your Party Barge, Pontoon, Speedboat, Jet Ski and Kayak, then take turns firing. Sink all five of their boats first.',
  variants: [
    { id: 'easy', name: 'Easy', mult: 0.5, level: 'easy' }, { id: 'medium', name: 'Medium', mult: 1, level: 'medium' }, { id: 'hard', name: 'Hard', mult: 1.75, level: 'hard' },
    { id: 'salvo', name: 'Salvo · one shot per boat left', mult: 1.5, level: 'salvo', salvo: true }, { id: 'friend', name: 'Play with a friend · 2 devices', mult: 0, noPoints: true, friend: true },   /* twodev2-20261109 */
       ] },
  { id: 'shells', name: 'Shell Count', like: 'Mancala', cats: ['board', 'classics', 'kids'], pts: 45, tag: 'Scoop and sow',
  blurb: 'Scoop the shells from one of your bowls and drop them one by one around the board. Land in your tide pool to go again, or in an empty bowl to capture.',
  variants: [{ id: 'easy', name: 'Easy', mult: 0.5, shells: 3 }, { id: 'medium', name: 'Medium', mult: 1, shells: 3 }, { id: 'hard', name: 'Hard', mult: 1.75, shells: 3 },
    { id: 'four', name: '4 shells per bowl', mult: 1.25, shells: 4 },
      { id: 'pass', name: '2 players · just for fun', mult: 0, noPoints: true, pass: true, shells: 3 }, { id: 'friend', name: 'Play with a friend · 2 devices', mult: 0, noPoints: true, friend: true },   /* twodev2-20261109 */
       ] },
  { id: 'golf', name: 'Golf', like: 'Golf solitaire', cats: ['cards'], pts: 40, tag: 'One up, one down',
  blurb: 'Clear all seven columns. Tap a bottom card that is one higher or one lower than the open card. In Classic nothing goes on a King. Tap the deck when you are stuck. Every deal can be cleared.',
  variants: [
    { id: 'classic', name: 'Classic', mult: 1 },
    { id: 'easy', name: 'Easy · K and A wrap', mult: 0.6, easy: true }] },
  { id: 'sweeper', name: 'Sand Sweeper', like: 'Minesweeper', cats: ['puzzle', 'classics'], pts: 45, tag: 'Mind the crabs',
  blurb: 'Dig the beach without disturbing a sand crab. Numbers tell you how many crabs hide next door. Long-press to flag one. Your first dig is always safe.',
  variants: [{ id: 'beginner', name: 'Beginner 9×9', mult: 0.6, w: 9, h: 9, crabs: 10 }, { id: 'inter', name: 'Intermediate 16×16', mult: 1.25, w: 16, h: 16, crabs: 40 },
    { id: 'expert', name: 'Expert 30×16', mult: 2.5, w: 30, h: 16, crabs: 99 }, { id: 'kids', name: 'Kids 8×8', mult: 0.3, w: 8, h: 8, crabs: 6 }] },
  { id: 'nonogram', name: 'Picture Cross', like: 'Nonograms', cats: ['puzzle'], pts: 50, tag: '24 hidden pictures',
  blurb: 'Use the number clues to fill the right squares and reveal a hidden resort picture. Every puzzle has exactly one answer, found by logic alone.',
  variants: [
    { id: 'mini1', name: 'Mini 5×5 · 1', mult: 0.3, set: 's5', pic: 0 },
    { id: 'mini2', name: 'Mini 5×5 · 2', mult: 0.3, set: 's5', pic: 1 },
    { id: 'mini3', name: 'Mini 5×5 · 3', mult: 0.3, set: 's5', pic: 2 },
    { id: 'mini4', name: 'Mini 5×5 · 4', mult: 0.3, set: 's5', pic: 3 },
    { id: 'mini5', name: 'Mini 5×5 · 5', mult: 0.3, set: 's5', pic: 4 },
    { id: 'mini6', name: 'Mini 5×5 · 6', mult: 0.3, set: 's5', pic: 5 },
    { id: 'mini7', name: 'Mini 5×5 · 7', mult: 0.3, set: 's5', pic: 6 },
    { id: 'mini8', name: 'Mini 5×5 · 8', mult: 0.3, set: 's5', pic: 7 },
    { id: 'med1', name: 'Medium 10×10 · 1', mult: 0.8, set: 's10', pic: 0 },
    { id: 'med2', name: 'Medium 10×10 · 2', mult: 0.8, set: 's10', pic: 1 },
    { id: 'med3', name: 'Medium 10×10 · 3', mult: 0.8, set: 's10', pic: 2 },
    { id: 'med4', name: 'Medium 10×10 · 4', mult: 0.8, set: 's10', pic: 3 },
    { id: 'med5', name: 'Medium 10×10 · 5', mult: 0.8, set: 's10', pic: 4 },
    { id: 'med6', name: 'Medium 10×10 · 6', mult: 0.8, set: 's10', pic: 5 },
    { id: 'med7', name: 'Medium 10×10 · 7', mult: 0.8, set: 's10', pic: 6 },
    { id: 'med8', name: 'Medium 10×10 · 8', mult: 0.8, set: 's10', pic: 7 },
    { id: 'big1', name: 'Large 15×15 · 1', mult: 1.6, set: 's15', pic: 0 },
    { id: 'big2', name: 'Large 15×15 · 2', mult: 1.6, set: 's15', pic: 1 },
    { id: 'big3', name: 'Large 15×15 · 3', mult: 1.6, set: 's15', pic: 2 },
    { id: 'big4', name: 'Large 15×15 · 4', mult: 1.6, set: 's15', pic: 3 },
    { id: 'big5', name: 'Large 15×15 · 5', mult: 1.6, set: 's15', pic: 4 },
    { id: 'big6', name: 'Large 15×15 · 6', mult: 1.6, set: 's15', pic: 5 },
    { id: 'big7', name: 'Large 15×15 · 7', mult: 1.6, set: 's15', pic: 6 },
    { id: 'big8', name: 'Large 15×15 · 8', mult: 1.6, set: 's15', pic: 7 }] },
  { id: 'wordhunt', name: 'Word Hunt', like: 'Word search', cats: ['word', 'kids'], pts: 35, tag: '8 themed hunts',
  blurb: 'Find every hidden word in the letter grid. Drag across a word, or tap its first and last letters. The harder hunts hide words diagonally and backwards.',
  variants: [
    { id: 'beach', name: 'Beach · Easy', mult: 0.6, theme: 'beach', level: 'easy' },
    { id: 'pool', name: 'Pool Day · Easy', mult: 0.6, theme: 'pool', level: 'easy' },
    { id: 'desert', name: 'Desert · Easy', mult: 0.6, theme: 'desert', level: 'easy' },
    { id: 'mountains', name: 'Mountains · Medium', mult: 0.9, theme: 'mountains', level: 'medium' },
    { id: 'games', name: 'Games Night · Medium', mult: 0.9, theme: 'games', level: 'medium' },
    { id: 'kitchen', name: 'Kitchen · Medium', mult: 0.9, theme: 'kitchen', level: 'medium' },
    { id: 'travel', name: 'Travel · Hard', mult: 1.25, theme: 'travel', level: 'hard' },
    { id: 'animals', name: 'Animals · Hard', mult: 1.25, theme: 'animals', level: 'hard' }] },
  { id: 'slide', name: 'Slide Puzzle', like: '15 puzzle', cats: ['puzzle', 'kids'], pts: 40, tag: 'Slide it home',
  blurb: 'Slide the tiles into the gap until the numbers are in order or the resort picture is whole again. Every shuffle can be solved.',
  variants: [{ id: 'n3', name: '3×3 numbers', mult: 0.4, size: 3 }, { id: 'n4', name: '4×4 numbers', mult: 1, size: 4 }, { id: 'n5', name: '5×5 numbers', mult: 2, size: 5 },
    { id: 'p3', name: 'Palm beach picture 3×3', mult: 0.5, size: 3, pic: 'palm' }, { id: 'p4', name: 'Pool villa picture 4×4', mult: 1.1, size: 4, pic: 'villa' }] },
  { id: 'estates', name: 'Relaxtay Estates', like: 'Monopoly', cats: ['board', 'kids', 'strategy'], pts: 150, tag: 'Property trading · Relaxtay houses',
  blurb: 'Roll around a board of real Relaxtay houses. Buy them, collect rent, build suites and villas on full color groups, and be the last owner standing.',
  variants: [
    { id: 'c1', name: 'vs Relaxtay', mult: 1, cpu: 1, humans: 1 },
    { id: 'c2', name: 'vs 2 Relaxtay players', mult: 1.25, cpu: 2, humans: 1 },
    { id: 'c3', name: 'vs 3 Relaxtay players', mult: 1.5, cpu: 3, humans: 1 },
    { id: 'q1', name: 'Quick 30 min · vs Relaxtay', mult: 0.75, cpu: 1, humans: 1, quick: true },
    { id: 'q3', name: 'Quick 30 min · vs 3 Relaxtay players', mult: 1, cpu: 3, humans: 1, quick: true },{ id: 'friend', name: 'Play with friends · 2-4 devices', mult: 0, noPoints: true, cpu: 0, humans: 2, friend: true },   /* twodev-20261108 */
     
    { id: 'p2', name: '2 players · just for fun', mult: 0, noPoints: true, cpu: 0, humans: 2 },
    { id: 'p3', name: '3 players · just for fun', mult: 0, noPoints: true, cpu: 0, humans: 3 },
    { id: 'p4', name: '4 players · just for fun', mult: 0, noPoints: true, cpu: 0, humans: 4 }] },
  { id: 'tictac', name: 'Tic Tac Toe', like: null, cats: ['board', 'classics', 'kids'], pts: 30, tag: '+ Cabana Connect 4×4 and 5×5',
  blurb: 'Pool noodles against swim rings on the cabana deck. Line up 3 on the classic board, or 4 in a row on the bigger Cabana Connect boards. Play Relaxtay or a friend.',
  variants: [
    { id: 'easy', name: '3×3 · Easy', mult: 0.5, n: 3, k: 3, level: 'easy' },
    { id: 'hard', name: '3×3 · Hard', mult: 1.5, n: 3, k: 3, level: 'hard' },
    { id: 'c4e', name: 'Cabana Connect 4×4 · Easy', mult: 0.75, n: 4, k: 4, level: 'easy' },
    { id: 'c4h', name: 'Cabana Connect 4×4 · Hard', mult: 1.5, n: 4, k: 4, level: 'hard' },
    { id: 'c5e', name: 'Cabana Connect 5×5 · Easy', mult: 0.75, n: 5, k: 4, level: 'easy' },
    { id: 'c5h', name: 'Cabana Connect 5×5 · Hard', mult: 1.75, n: 5, k: 4, level: 'hard' },
    { id: 'p3', name: '3×3 · 2 players · just for fun', mult: 0, noPoints: true, n: 3, k: 3, pass: true },
    { id: 'p5', name: 'Cabana Connect 5×5 · 2 players · just for fun', mult: 0, noPoints: true, n: 5, k: 4, pass: true }, { id: 'friend', name: 'Play with a friend · 2 devices', mult: 0, noPoints: true, friend: true },   /* twodev2-20261109 */
       ] },
  { id: 'dailyword', name: 'Daily Word', like: 'Wordle', cats: ['word', 'classics'], pts: 45, tag: 'Guess the word · new one daily',
    blurb: 'Guess the hidden word in six tries. Teal means the right letter in the right spot, black means it is in the word somewhere else, grey means it is not in it. The daily words are the same for everyone and change at midnight; Practice deals a new word every game.',
    variants: [
      { id: 'd5', name: 'Word of the day · 5 letters', mult: 1, len: 5, daily: true }, { id: 'd6', name: 'Word of the day · 6 letters', mult: 1.25, len: 6, daily: true },
      { id: 'vac', name: 'Vacation words', mult: 0.8, len: 5, list: 'vac' }, { id: 'p5', name: 'Practice · 5 letters', mult: 0.6, len: 5 },
      { id: 'p6', name: 'Practice · 6 letters', mult: 0.75, len: 6 }, { id: 'easy', name: 'Easy · 8 tries', mult: 0.4, len: 5, tries: 8 }] },
  { id: 'lights', name: 'Lights Out at the Villa', like: 'Lights Out', cats: ['puzzle', 'kids'], pts: 30, tag: 'Logic puzzle · 20 levels',
    blurb: 'Night falls at the villa. Tap a window and it and its neighbours switch on or off. Turn every light off, in as few taps as you can.',
    variants: ['Relaxation Villa', 'Desert Oasis', 'Bella Bella', 'Utopia Resort', 'Paradise Retreat', 'Sunlit Sandscape', 'Casa Golden Retreat', 'Mirage Peak Manor', 'Golden Sands Villa', 'Sunny Haven Retreat', 'Sapphire Bliss Retreat', 'Serenity Splash', 'Pinnacle Pointe', 'Wildflower Resort', 'Dream & Drift', 'Mountain Resort', 'Bora Bora', 'Breeze & Bliss', 'Glow & Go', 'Regal Manor']
      .map((h, k) => { const i = k + 1, sz = i <= 6 ? '3×3' : i <= 13 ? '4×4' : '5×5'; return { id: 'l' + i, name: `Level ${i} · ${h} · ${sz}`, mult: i <= 6 ? 0.5 : i <= 13 ? 0.8 : 1.2 }; }) },
  { id: 'guesshouse', name: 'Guess the House', like: 'Hangman', cats: ['word', 'kids'], pts: 35, tag: 'Relaxtay houses & vacation words',
    blurb: 'Guess the hidden Relaxtay house name or vacation word one letter at a time. Every wrong letter drains a little water from the pool. Solve it before the pool runs dry.',
    variants: [
      { id: 'easy', name: 'Easy · vacation words', mult: 0.6, misses: 9, lists: ['pool', 'beach', 'stay'], maxLen: 9 },
      { id: 'medium', name: 'Medium · Relaxtay houses', mult: 1, misses: 7, lists: ['house'] },
      { id: 'hard', name: 'Hard · houses & long words', mult: 1.5, misses: 5, lists: ['house', 'stay', 'desert'], minLen: 9 },
      { id: 'pool', name: 'Pool day words', mult: 0.8, misses: 7, lists: ['pool'] }, { id: 'desert', name: 'Desert words', mult: 0.8, misses: 7, lists: ['desert'] },
      { id: 'kids', name: 'Kids · short words', mult: 0.4, misses: 10, lists: ['kids'] }] },
  { id: 'war', name: 'War', like: null, cats: ['cards', 'kids', 'classics'], pts: 25, tag: 'Kids card game · vs Relaxtay',
  blurb: 'Flip your top card against Relaxtay. The higher card takes both, and a tie starts a war: three cards face down, one face up, winner takes the lot. Most cards at the end wins.',
  variants: [
    { id: 'quick', name: 'Quick · 26 flips', mult: 1, mode: 'quick' },{ id: 'friend', name: 'Play with a friend · 2 devices', mult: 0, noPoints: true, friend: true },   /* twodev2-cards1 */
       
    { id: 'classic', name: 'Classic · up to 150 flips', mult: 1.5, mode: 'classic' },
    { id: 'peace', name: 'Peace rules · lower card wins', mult: 1, mode: 'peace' },
    { id: 'pick', name: 'Pick 3 · choose your card', mult: 1.25, mode: 'pick' },
      { id: 'two', name: '2 players · quick 26 flips · just for fun', mult: 0, noPoints: true, mode: 'quick', two: true }] },
  { id: 'noodle', name: 'Pool Noodle', like: 'Snake', cats: ['classics', 'kids'], pts: 40, tag: 'Swipe to steer · 6 pools',
    blurb: 'Steer your pool noodle around the pool and eat the beach balls. Every ball makes it longer. Swipe on the pool or tap the arrows, and don\u2019t bump into yourself (or the pool wall).',
    variants: [
      { id: 'slow', name: 'Lazy river · slow · 15 balls', mult: 0.6, speed: 'slow', wrap: false },
      { id: 'slow-inf', name: 'Lazy river · slow · infinity pool (no walls)', mult: 0.5, speed: 'slow', wrap: true },
      { id: 'normal', name: 'Lap pool · normal · 20 balls', mult: 1, speed: 'normal', wrap: false },
      { id: 'normal-inf', name: 'Lap pool · normal · infinity pool (no walls)', mult: 0.8, speed: 'normal', wrap: true },
      { id: 'fast', name: 'Wave pool · fast · 25 balls', mult: 1.5, speed: 'fast', wrap: false },
      { id: 'fast-inf', name: 'Wave pool · fast · infinity pool (no walls)', mult: 1.25, speed: 'fast', wrap: true }] },
  { id: 'whichhouse', name: 'Which House?', like: 'Guess the place', cats: ['puzzle', 'kids'], pts: 40, tag: 'Real Relaxtay house photos',
    blurb: 'A real photo of a Relaxtay house, or its pool, hot tub or game room, shows up. Tap the right house name. Play solo, race the clock, or take turns against Relaxtay.',
    variants: [
      { id: 'easy', name: 'Easy · 3 choices · 10 photos', mult: 0.5, choices: 3, rounds: 10, goal: 7 },
      { id: 'medium', name: 'Medium · 4 choices · 15 photos', mult: 1, choices: 4, rounds: 15, goal: 11 },
      { id: 'hard', name: 'Hard · Amenities · 15 photos', mult: 1.5, mode: 'amenities', choices: 4, rounds: 15, goal: 10 },
      { id: 'speed', name: 'Speed · 60 seconds', mult: 1, choices: 4, time: 60, goal: 10 },
      { id: 'speedam', name: 'Speed · Amenities · 60 seconds', mult: 1.25, mode: 'amenities', choices: 4, time: 60, goal: 8 },
      { id: 'vs', name: 'vs Relaxtay', mult: 1, choices: 4, vs: true, turns: 8, acc: 0.7 },
      { id: 'vsam', name: 'vs Relaxtay · Amenities', mult: 1.25, mode: 'amenities', choices: 4, vs: true, turns: 8, acc: 0.7 }] },
  { id: 'stack', name: 'Stack Drop', like: 'Tetris', cats: ['puzzle', 'classics', 'kids'], pts: 50, tag: 'Falling blocks · 5 modes',
    blurb: 'Pool tiles fall from the top. Slide and turn them to fill whole rows; full rows clear. Use the big buttons (hold to slide), or on the board: tap to turn, drag to slide, flick down to drop.',
    variants: [
      { id: 'kids', name: 'Kids · slow · 10 rows', mult: 0.5, mode: 'kids' },
      { id: 's20', name: 'Sprint · 20 rows', mult: 0.8, mode: 's20' },
      { id: 's40', name: 'Sprint · 40 rows', mult: 1.5, mode: 's40' },
      { id: 'm50', name: 'Marathon · 50 rows (speeds up)', mult: 2, mode: 'm50' },
      { id: 'm100', name: 'Marathon · 100 rows (expert)', mult: 3.5, mode: 'm100' }] },
  { id: 'gofish', name: 'Go Fish', like: null, cats: ['cards', 'kids', 'classics'], pts: 35, tag: 'Kids card game · vs Relaxtay',
  blurb: 'Ask for a rank you hold. If they have it, they hand it over and you go again; if not, go fish from the pond. Collect all four of a rank to make a book. Most books wins.',
  variants: [
    { id: 'easy', name: 'vs Relaxtay · Easy', mult: 0.75, opp: 1, level: 'easy' },
    { id: 'smart', name: 'vs Relaxtay · Smart', mult: 1.25, opp: 1, level: 'smart' },
    { id: 'r2', name: 'vs 2 Relaxtay players', mult: 1.5, opp: 2, level: 'smart' },
    { id: 'r3', name: 'vs 3 Relaxtay players', mult: 1.75, opp: 3, level: 'smart' }, { id: 'friend', name: 'Play with friends · 2-4 devices', mult: 0, noPoints: true, friend: true },   /* twodev2-cards1 */
       ] },
  { id: 'fivedice', name: 'Five Dice', like: 'Yahtzee', cats: ['board', 'classics', 'kids'], pts: 50, tag: 'Roll, keep, score · vs Relaxtay',
    blurb: 'Roll five dice up to three times a turn. Tap dice to keep them, then tap a row to score. Fill the upper sheet to 63 for a 35-point bonus. Solo games have a goal score; against Relaxtay the higher total wins.',
    variants: [
      { id: 'vs', name: 'vs Relaxtay · 13 rounds', mult: 1.2, vs: true }, { id: 'vseasy', name: 'vs Relaxtay · relaxed', mult: 0.8, vs: true, level: 'relaxed' },
      { id: 'quick', name: 'Quick 6 rounds · vs Relaxtay', mult: 0.6, vs: true, rounds: 6 },
      { id: 'solo150', name: 'Solo · goal 150', mult: 0.6, target: 150 }, { id: 'solo200', name: 'Solo · goal 200', mult: 1, target: 200 },
      { id: 'solo250', name: 'Solo · goal 250', mult: 1.8, target: 250 }, { id: 'quicksolo', name: 'Quick 6 rounds · goal 90', mult: 0.5, rounds: 6, target: 90 },
      { id: 'pass', name: '2 players · 13 rounds · just for fun', mult: 0, noPoints: true, pass: true },{ id: 'friend', name: 'Play with friends · 2-4 devices · 13 rounds', mult: 0, noPoints: true, friend: true },   /* twodev2-20261109 */
       
      { id: 'pass6', name: '2 players · quick 6 rounds · just for fun', mult: 0, noPoints: true, pass: true, rounds: 6 }] },
  { id: 'bounce', name: 'Beach Ball Bounce', like: 'Breakout', cats: ['ball', 'classics', 'kids'], pts: 45, tag: 'Bounce & break · 10 levels',
    blurb: 'Keep the beach ball bouncing with your surfboard and knock out every tile. Each level is a picture from a Relaxtay house: a villa, a palm, the sun, a pool and more. Drag to move, tap to serve. Dark tiles take two hits.',
    variants: ['Relaxation Villa · the villa', 'Paradise Retreat · a palm tree', 'Sunlit Sandscape · the sun', 'Desert Oasis · a cactus', 'Serenity Splash · a pool', 'Bora Bora · a beach umbrella', 'Gem Getaway · a gem', 'Mountain Resort · the mountains', '4 Season Spa · a hot tub', 'Fantasy Resort · a castle resort']
      .map((h, k) => ({ id: 'l' + (k + 1), name: `Level ${k + 1} · ${h}`, mult: [0.6, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.35, 1.5][k] })) },
  { id: 'minicross', name: 'Mini Crossword', like: 'Crossword', cats: ['word', 'puzzle'], pts: 45, tag: '12 small crosswords',
    blurb: 'Small crosswords with original clues, several with a beach, pool and desert theme. Tap a square, tap again to switch Across and Down, and type with the keys. Check marks wrong letters and Reveal fills a word.',
    variants: [
      { id: 'm1', name: '5×5 · Check-In', mult: 0.6, puzzle: 0 },
      { id: 'm2', name: '5×5 · Making Waves', mult: 0.6, puzzle: 1 },
      { id: 'm3', name: '5×5 · Yacht Day', mult: 0.6, puzzle: 2 },
      { id: 'm4', name: '5×5 · Desert Oasis', mult: 0.6, puzzle: 3 },
      { id: 'm5', name: '5×5 · Patio Party', mult: 0.6, puzzle: 4 },
      { id: 'm6', name: '5×5 · Villa Time', mult: 0.6, puzzle: 5 },
      { id: 'm7', name: '5×5 · Mountain Lodge', mult: 0.6, puzzle: 6 },
      { id: 'm8', name: '5×5 · Safari Night', mult: 0.6, puzzle: 7 },
      { id: 'b1', name: '7×7 · Pool Party', mult: 1.3, puzzle: 8 },
      { id: 'b2', name: '7×7 · Lagoon', mult: 1.3, puzzle: 9 },
      { id: 'b3', name: '7×7 · Coastal', mult: 1.3, puzzle: 10 },
      { id: 'b4', name: '7×7 · Island Hopping', mult: 1.3, puzzle: 11 }] },
  { id: 'jigsaw', name: 'Jigsaw', like: 'Jigsaw puzzle', cats: ['puzzle', 'kids'], pts: 50, tag: 'Real Relaxtay house photos',
  blurb: 'Put a real Relaxtay photo back together: houses, pools, hot tubs, game rooms, kitchens, living rooms, bedrooms and views. Pick 9 to 64 pieces, with a faded picture behind the board or No picture for more points. Drag each piece to its spot and it snaps in, or tap a piece and then tap where it goes.',
  variants: [
    { id: 'p9', name: 'Houses · 9 pieces', mult: 0.3, n: 3, kind: 'house', minSec: 15 },
    { id: 'p16', name: 'Houses · 16 pieces', mult: 0.6, n: 4, kind: 'house', minSec: 25 },
    { id: 'p36', name: 'Houses · 36 pieces', mult: 1.25, n: 6, kind: 'house', minSec: 50 },
    { id: 'p64', name: 'Houses · 64 pieces', mult: 2.25, n: 8, kind: 'house', minSec: 90 },
    { id: 'p9n', name: 'Houses · 9 pieces · no picture', mult: 0.45, n: 3, kind: 'house', ghost: 0, minSec: 20 },
    { id: 'p16n', name: 'Houses · 16 pieces · no picture', mult: 0.9, n: 4, kind: 'house', ghost: 0, minSec: 35 },
    { id: 'p36n', name: 'Houses · 36 pieces · no picture', mult: 1.9, n: 6, kind: 'house', ghost: 0, minSec: 75 },
    { id: 'p64n', name: 'Houses · 64 pieces · no picture', mult: 3.4, n: 8, kind: 'house', ghost: 0, minSec: 120 },
    { id: 'pool9', name: 'Pools · 9 pieces', mult: 0.3, n: 3, kind: 'pool', minSec: 15 },
    { id: 'pool16', name: 'Pools · 16 pieces', mult: 0.6, n: 4, kind: 'pool', minSec: 25 },
    { id: 'pool36', name: 'Pools · 36 pieces', mult: 1.25, n: 6, kind: 'pool', minSec: 50 },
    { id: 'pool64', name: 'Pools · 64 pieces', mult: 2.25, n: 8, kind: 'pool', minSec: 90 },
    { id: 'pool9n', name: 'Pools · 9 pieces · no picture', mult: 0.45, n: 3, kind: 'pool', ghost: 0, minSec: 20 },
    { id: 'pool16n', name: 'Pools · 16 pieces · no picture', mult: 0.9, n: 4, kind: 'pool', ghost: 0, minSec: 35 },
    { id: 'pool36n', name: 'Pools · 36 pieces · no picture', mult: 1.9, n: 6, kind: 'pool', ghost: 0, minSec: 75 },
    { id: 'pool64n', name: 'Pools · 64 pieces · no picture', mult: 3.4, n: 8, kind: 'pool', ghost: 0, minSec: 120 },
    { id: 'tub9', name: 'Hot tubs · 9 pieces', mult: 0.3, n: 3, kind: 'tub', minSec: 15 },
    { id: 'tub16', name: 'Hot tubs · 16 pieces', mult: 0.6, n: 4, kind: 'tub', minSec: 25 },
    { id: 'tub36', name: 'Hot tubs · 36 pieces', mult: 1.25, n: 6, kind: 'tub', minSec: 50 },
    { id: 'tub64', name: 'Hot tubs · 64 pieces', mult: 2.25, n: 8, kind: 'tub', minSec: 90 },
    { id: 'tub9n', name: 'Hot tubs · 9 pieces · no picture', mult: 0.45, n: 3, kind: 'tub', ghost: 0, minSec: 20 },
    { id: 'tub16n', name: 'Hot tubs · 16 pieces · no picture', mult: 0.9, n: 4, kind: 'tub', ghost: 0, minSec: 35 },
    { id: 'tub36n', name: 'Hot tubs · 36 pieces · no picture', mult: 1.9, n: 6, kind: 'tub', ghost: 0, minSec: 75 },
    { id: 'tub64n', name: 'Hot tubs · 64 pieces · no picture', mult: 3.4, n: 8, kind: 'tub', ghost: 0, minSec: 120 },
    { id: 'game9', name: 'Game rooms · 9 pieces', mult: 0.3, n: 3, kind: 'game', minSec: 15 },
    { id: 'game16', name: 'Game rooms · 16 pieces', mult: 0.6, n: 4, kind: 'game', minSec: 25 },
    { id: 'game36', name: 'Game rooms · 36 pieces', mult: 1.25, n: 6, kind: 'game', minSec: 50 },
    { id: 'game64', name: 'Game rooms · 64 pieces', mult: 2.25, n: 8, kind: 'game', minSec: 90 },
    { id: 'game9n', name: 'Game rooms · 9 pieces · no picture', mult: 0.45, n: 3, kind: 'game', ghost: 0, minSec: 20 },
    { id: 'game16n', name: 'Game rooms · 16 pieces · no picture', mult: 0.9, n: 4, kind: 'game', ghost: 0, minSec: 35 },
    { id: 'game36n', name: 'Game rooms · 36 pieces · no picture', mult: 1.9, n: 6, kind: 'game', ghost: 0, minSec: 75 },
    { id: 'game64n', name: 'Game rooms · 64 pieces · no picture', mult: 3.4, n: 8, kind: 'game', ghost: 0, minSec: 120 },
    { id: 'kit9', name: 'Kitchens · 9 pieces', mult: 0.3, n: 3, kind: 'kitchen', minSec: 15 },
    { id: 'kit16', name: 'Kitchens · 16 pieces', mult: 0.6, n: 4, kind: 'kitchen', minSec: 25 },
    { id: 'kit36', name: 'Kitchens · 36 pieces', mult: 1.25, n: 6, kind: 'kitchen', minSec: 50 },
    { id: 'kit64', name: 'Kitchens · 64 pieces', mult: 2.25, n: 8, kind: 'kitchen', minSec: 90 },
    { id: 'kit9n', name: 'Kitchens · 9 pieces · no picture', mult: 0.45, n: 3, kind: 'kitchen', ghost: 0, minSec: 20 },
    { id: 'kit16n', name: 'Kitchens · 16 pieces · no picture', mult: 0.9, n: 4, kind: 'kitchen', ghost: 0, minSec: 35 },
    { id: 'kit36n', name: 'Kitchens · 36 pieces · no picture', mult: 1.9, n: 6, kind: 'kitchen', ghost: 0, minSec: 75 },
    { id: 'kit64n', name: 'Kitchens · 64 pieces · no picture', mult: 3.4, n: 8, kind: 'kitchen', ghost: 0, minSec: 120 },
    { id: 'liv9', name: 'Living rooms · 9 pieces', mult: 0.3, n: 3, kind: 'living', minSec: 15 },
    { id: 'liv16', name: 'Living rooms · 16 pieces', mult: 0.6, n: 4, kind: 'living', minSec: 25 },
    { id: 'liv36', name: 'Living rooms · 36 pieces', mult: 1.25, n: 6, kind: 'living', minSec: 50 },
    { id: 'liv64', name: 'Living rooms · 64 pieces', mult: 2.25, n: 8, kind: 'living', minSec: 90 },
    { id: 'liv9n', name: 'Living rooms · 9 pieces · no picture', mult: 0.45, n: 3, kind: 'living', ghost: 0, minSec: 20 },
    { id: 'liv16n', name: 'Living rooms · 16 pieces · no picture', mult: 0.9, n: 4, kind: 'living', ghost: 0, minSec: 35 },
    { id: 'liv36n', name: 'Living rooms · 36 pieces · no picture', mult: 1.9, n: 6, kind: 'living', ghost: 0, minSec: 75 },
    { id: 'liv64n', name: 'Living rooms · 64 pieces · no picture', mult: 3.4, n: 8, kind: 'living', ghost: 0, minSec: 120 },
    { id: 'bed9', name: 'Bedrooms · 9 pieces', mult: 0.3, n: 3, kind: 'bed', minSec: 15 },
    { id: 'bed16', name: 'Bedrooms · 16 pieces', mult: 0.6, n: 4, kind: 'bed', minSec: 25 },
    { id: 'bed36', name: 'Bedrooms · 36 pieces', mult: 1.25, n: 6, kind: 'bed', minSec: 50 },
    { id: 'bed64', name: 'Bedrooms · 64 pieces', mult: 2.25, n: 8, kind: 'bed', minSec: 90 },
    { id: 'bed9n', name: 'Bedrooms · 9 pieces · no picture', mult: 0.45, n: 3, kind: 'bed', ghost: 0, minSec: 20 },
    { id: 'bed16n', name: 'Bedrooms · 16 pieces · no picture', mult: 0.9, n: 4, kind: 'bed', ghost: 0, minSec: 35 },
    { id: 'bed36n', name: 'Bedrooms · 36 pieces · no picture', mult: 1.9, n: 6, kind: 'bed', ghost: 0, minSec: 75 },
    { id: 'bed64n', name: 'Bedrooms · 64 pieces · no picture', mult: 3.4, n: 8, kind: 'bed', ghost: 0, minSec: 120 },
    { id: 'view9', name: 'Views & outdoors · 9 pieces', mult: 0.3, n: 3, kind: 'view', minSec: 15 },
    { id: 'view16', name: 'Views & outdoors · 16 pieces', mult: 0.6, n: 4, kind: 'view', minSec: 25 },
    { id: 'view36', name: 'Views & outdoors · 36 pieces', mult: 1.25, n: 6, kind: 'view', minSec: 50 },
    { id: 'view64', name: 'Views & outdoors · 64 pieces', mult: 2.25, n: 8, kind: 'view', minSec: 90 },
    { id: 'view9n', name: 'Views & outdoors · 9 pieces · no picture', mult: 0.45, n: 3, kind: 'view', ghost: 0, minSec: 20 },
    { id: 'view16n', name: 'Views & outdoors · 16 pieces · no picture', mult: 0.9, n: 4, kind: 'view', ghost: 0, minSec: 35 },
    { id: 'view36n', name: 'Views & outdoors · 36 pieces · no picture', mult: 1.9, n: 6, kind: 'view', ghost: 0, minSec: 75 },
    { id: 'view64n', name: 'Views & outdoors · 64 pieces · no picture', mult: 3.4, n: 8, kind: 'view', ghost: 0, minSec: 120 },
    { id: 'mix9', name: 'Mixed photos · 9 pieces', mult: 0.3, n: 3, kind: 'mix', minSec: 15 },
    { id: 'mix16', name: 'Mixed photos · 16 pieces', mult: 0.6, n: 4, kind: 'mix', minSec: 25 },
    { id: 'mix36', name: 'Mixed photos · 36 pieces', mult: 1.25, n: 6, kind: 'mix', minSec: 50 },
    { id: 'mix64', name: 'Mixed photos · 64 pieces', mult: 2.25, n: 8, kind: 'mix', minSec: 90 },
    { id: 'mix9n', name: 'Mixed photos · 9 pieces · no picture', mult: 0.45, n: 3, kind: 'mix', ghost: 0, minSec: 20 },
    { id: 'mix16n', name: 'Mixed photos · 16 pieces · no picture', mult: 0.9, n: 4, kind: 'mix', ghost: 0, minSec: 35 },
    { id: 'mix36n', name: 'Mixed photos · 36 pieces · no picture', mult: 1.9, n: 6, kind: 'mix', ghost: 0, minSec: 75 },
    { id: 'mix64n', name: 'Mixed photos · 64 pieces · no picture', mult: 3.4, n: 8, kind: 'mix', ghost: 0, minSec: 120 },
    { id: 'fun16', name: 'Hot tubs & game rooms · 16 pieces', mult: 0.6, n: 4, kind: 'fun', minSec: 25 },
    { id: 'fun36', name: 'Hot tubs & game rooms · 36 pieces', mult: 1.25, n: 6, kind: 'fun', minSec: 50 }] },
  { id: 'hearts', name: 'Hearts', like: null, cats: ['cards', 'classics'], pts: 90, tag: '4 players · vs Relaxtay 1, 2 and 3',
  blurb: 'Pass three cards, then play 13 tricks against Relaxtay 1, 2 and 3. Every heart you take is 1 point and the Queen of spades is 13. Take them all to shoot the moon. Lowest score wins.',
  variants: [
    { id: 'h50', name: 'To 50 points', mult: 1, target: 50 },{ id: 'friend', name: 'Play with friends · 2-4 devices · to 50', mult: 0, noPoints: true, friend: true },   /* twodev2-cards1 */
       
    { id: 'h100', name: 'To 100 points', mult: 1.75, target: 100 },
    { id: 'np50', name: 'No passing · to 50', mult: 0.9, target: 50, pass: false },
    { id: 'one', name: 'One hand · quick', mult: 0.35, one: true, pass: false }] },
  { id: 'rally', name: 'Golf Cart Rally', like: 'Kart racing', cats: ['racing', 'classics', 'kids'], pts: 60, tag: 'Racing · 3 Relaxtay tracks',
    blurb: 'Race your golf cart around Relaxtay resort courses, past pools, palms and houses, against Relaxtay 1, 2 and 3. The cart drives itself: steer with the big buttons or drag on the course, and brake for tight turns.',
    variants: [
      { id: 'oasis', name: 'Desert Oasis · race · 3 laps', mult: 0.8, diff: 'easy', track: 'oasis' },
      { id: 'fantasy', name: 'Fantasy Resort · race · 3 laps', mult: 1, diff: 'medium', track: 'fantasy' },
      { id: 'mirage', name: 'Mirage Peak Manor · race · 3 laps', mult: 1.5, diff: 'hard', track: 'mirage' },
      { id: 'trial-oasis', name: 'Time Trial · Desert Oasis', mult: 1, diff: 'medium', track: 'oasis', mode: 'trial' },
      { id: 'trial-fantasy', name: 'Time Trial · Fantasy Resort', mult: 1.25, diff: 'hard', track: 'fantasy', mode: 'trial' },
      { id: 'trial-mirage', name: 'Time Trial · Mirage Peak Manor', mult: 1.5, diff: 'expert', track: 'mirage', mode: 'trial' }] },
  { id: 'jetski', name: 'Jet Ski Dash', like: 'Jet ski racing', cats: ['racing', 'classics', 'kids'], pts: 50, tag: 'Lane runner on the lake',
    blurb: 'Ride your jet ski across the lake past Relaxtay houses and palms. Swipe or tap left and right to dodge the buoys, grab shells, and reach the finish line.',
    variants: [
      { id: 'easy', name: 'Easy · 600 m', mult: 0.6, diff: 'easy', level: 'easy' },
      { id: 'normal', name: 'Normal · 900 m', mult: 1, diff: 'medium', level: 'normal' },
      { id: 'fast', name: 'Fast · 1,200 m', mult: 1.5, diff: 'hard', level: 'fast' },
      { id: 'long', name: 'Long ride · 1,800 m', mult: 1.5, diff: 'hard', level: 'long' }] },
  { id: 'hoops', name: 'Poolside Hoops', like: 'Basketball', cats: ['ball', 'classics', 'kids'], pts: 50, tag: 'Basketball by the pool',
    blurb: 'Shoot hoops on the pool deck. Swipe up on the ball: the direction aims and the length of the swipe sets the power. Beat the clock, hit a moving hoop, or take turns against Relaxtay.',
    variants: [
      { id: 'kids', name: 'Kids · bigger hoop · 5 baskets in 60 s', mult: 0.5, diff: 'easy', mode: 'kids' },
      { id: 'shootout', name: '60-second shootout · 8 baskets', mult: 1, diff: 'medium', mode: 'shoot' },
      { id: 'moving', name: 'Moving hoop · 6 baskets in 60 s', mult: 1.5, diff: 'hard', mode: 'moving' },
      { id: 'vs', name: 'vs Relaxtay · 5 shots each', mult: 1, diff: 'medium', mode: 'vs' },
      { id: 'two', name: '2 players · 5 shots each · just for fun', mult: 0, noPoints: true, diff: 'medium', mode: 'vs', two: true }] },
  { id: 'gin', name: 'Gin by the Pool', like: 'Gin rummy', cats: ['cards', 'classics'], pts: 80, tag: 'Gin rummy · vs Relaxtay',
  blurb: 'Draw from the stock or take the top card of the pool, then discard. Make sets and runs, knock when your loose cards add up to 10 or less, or go Gin for a bonus. Watch out for undercuts.',
  variants: [
    { id: 'g50', name: 'To 50 points', mult: 1, target: 50 },
    { id: 'g100', name: 'To 100 points', mult: 1.75, target: 100 },
    { id: 'easy', name: 'Easy Relaxtay · to 50', mult: 0.7, target: 50, level: 'easy' },{ id: 'friend', name: 'Play with a friend · 2 devices · to 50', mult: 0, noPoints: true, friend: true, target: 50 },   /* twodev2-20261109 */
       
    { id: 'one', name: 'One hand · quick', mult: 0.35, one: true }] },
  { id: 'minigolf', name: 'Mini Golf at the Villa', like: 'Mini golf', cats: ['ball', 'classics', 'kids'], pts: 50, tag: 'Putt around the villa',
    blurb: 'Putt-putt around a Relaxtay villa: past the pool, the hot tub, the lazy river and a spinning windmill. Drag back like a slingshot to aim, let go to putt, and finish at par or better.',
    variants: [
      { id: 'kids', name: 'Kids · 3 holes · par +3 still wins', mult: 0.5, diff: 'easy', round: 'kids', allow: 3 },
      { id: 'front', name: 'Front 9 · par 22', mult: 1, diff: 'medium', round: 'front' },
      { id: 'back', name: 'Back 9 · water, sand & windmill · par 27', mult: 1.5, diff: 'hard', round: 'back' },
      { id: 'full', name: 'Full 18 · par 49', mult: 2, diff: 'expert', round: 'full' }] },
  { id: 'penalty', name: 'Penalty Kick', like: 'Penalty shootout', cats: ['ball', 'classics', 'kids'], pts: 50, tag: 'Beat the keeper',
    blurb: "Step up to the spot against Relaxtay's keeper. Swipe the ball toward a corner: the direction aims and the length lifts it. Take on Relaxtay in a shootout where you dive too.",
    variants: [
      { id: 'kids', name: 'Kids · score 3 of 5', mult: 0.5, diff: 'easy', mode: 'kids' },
      { id: 'vs', name: 'Shootout vs Relaxtay · 5 each', mult: 1, diff: 'medium', mode: 'vs' },
      { id: 'targets', name: 'Target practice · hit 4 of 8', mult: 1, diff: 'medium', mode: 'targets' },
      { id: 'pro', name: 'Pro keeper · score 4 of 5', mult: 1.5, diff: 'hard', mode: 'pro' },
      { id: 'two', name: '2 players · 5 kicks each · just for fun', mult: 0, noPoints: true, diff: 'medium', mode: 'vs', two: true }] },
  { id: 'slides', name: 'Slides & Ladders', like: 'Snakes and ladders', cats: ['board', 'kids', 'classics'], pts: 40, tag: 'Roll · climb · slide',
    blurb: 'Roll the die and race to the top of a resort waterpark board. Ladders carry you up, waterslides whoosh you back down. First to the last square wins.',
    variants: [
      { id: 'r1', name: 'Desert Oasis · 2 players · vs Relaxtay 1', mult: 0.5, board: 'oasis', opp: 1 },
      { id: 'r2', name: 'Fantasy Resort · 3 players · vs Relaxtay 1 & 2', mult: 0.75, board: 'fantasy', opp: 2 },
      { id: 'r3', name: 'Utopia Resort · 4 players · vs Relaxtay 1, 2 & 3', mult: 1, board: 'utopia', opp: 3 },
      { id: 'pick', name: 'Pick a die · roll two, use one · vs Relaxtay 1', mult: 0.6, board: 'fantasy', opp: 1, pick: true },
      { id: 'exact', name: 'Exact finish · land on 100 · vs Relaxtay 1 & 2', mult: 0.8, board: 'oasis', opp: 2, exact: true },
      { id: 'short', name: 'Short board · Sunlit Sandscape · vs Relaxtay 1', mult: 0.3, board: 'short', opp: 1 },
      { id: 'p2', name: 'Desert Oasis · 2 players · just for fun', mult: 0, noPoints: true, board: 'oasis', humans: 2 },
      { id: 'p3', name: 'Fantasy Resort · 3 players · just for fun', mult: 0, noPoints: true, board: 'fantasy', humans: 3 },
      { id: 'p4', name: 'Utopia Resort · 4 players · just for fun', mult: 0, noPoints: true, board: 'utopia', humans: 4 },
      { id: 'friend', name: 'Play with a friend · 2-4 devices', mult: 0, noPoints: true, friend: true }   /* twodev2-board3-20261109 */
    ] },
  { id: 'billiards', name: 'Game Room Billiards', like: '8-ball pool', cats: ['ball', 'classics'], pts: 50, tag: '8-ball vs Relaxtay',
    blurb: 'Rack up in a Relaxtay game room. Drag back to aim and set your power, sink your group of solids or stripes, then the grey 8 ball. Or clear the whole table on your own.',
    variants: [
      { id: 'easy', name: 'vs Relaxtay · Easy', mult: 1, diff: 'easy', mode: 'vs', ai: 'easy', room: 'Pause & Play' },
      { id: 'medium', name: 'vs Relaxtay · Medium', mult: 1.5, diff: 'medium', mode: 'vs', ai: 'medium', room: 'Fire & Fun' },
      { id: 'hard', name: 'vs Relaxtay · Hard', mult: 2, diff: 'hard', mode: 'vs', ai: 'hard', room: 'Acres & Arcades' },{ id: 'friend', name: 'Play with a friend · 2 devices', mult: 0, noPoints: true, friend: true, room: 'Acres & Arcades' },   /* twodev2-8ball-20261109 */
       
      { id: 'quick', name: 'Quick clear · 10 balls in 22 shots', mult: 0.7, diff: 'easy', mode: 'solo', balls: 10, shots: 22, room: 'Chill & Thrill' },
      { id: 'clear', name: 'Clear the table · 15 balls in 36 shots', mult: 1.5, diff: 'medium', mode: 'solo', balls: 15, shots: 36, room: 'Race & Recharge' }] },
  { id: 'speedboat', name: 'Speedboat Race', like: 'Boat racing', cats: ['racing', 'kids'], pts: 60, tag: 'Racing · 3 lake courses',
    blurb: 'Race your speedboat across a Relaxtay lake against Relaxtay 1, 2 and 3. The boat goes by itself: steer through every buoy gate to fill your Boost, and save it for the long straights.',
    variants: [
      { id: 'lake', name: 'Lake Luxe Equine · easy · 2 laps', mult: 0.8, diff: 'easy', course: 'lake', laps: 2 },
      { id: 'splash', name: 'Serenity Splash · 2 laps', mult: 1, diff: 'medium', course: 'splash', laps: 2 },
      { id: 'sapphire', name: 'Sapphire Bliss Retreat · hard · 2 laps', mult: 1.5, diff: 'hard', course: 'sapphire', laps: 2, aiBoost: true },
      { id: 'trial', name: 'Time Trial · Lake Luxe Equine · 2 laps', mult: 0.8, diff: 'medium', course: 'lake', laps: 2, mode: 'trial', target: 46 },
      { id: 'trial2', name: 'Time Trial · Sapphire Bliss · 2 laps', mult: 1.25, diff: 'hard', course: 'sapphire', laps: 2, mode: 'trial', target: 90 }] },
  { id: 'racehome', name: 'Race Home', like: 'Ludo', cats: ['board', 'classics', 'kids'], pts: 60, tag: 'Cross and circle race',
    blurb: 'Roll a 6 to bring a piece out, race it once around the cross and up your own home lane. Land on a rival to send it back to its yard. Get every piece home first.',
    variants: [
      { id: 'r1', name: '2 players · vs Relaxtay 1', mult: 0.75, players: 2, pieces: 4 },
      { id: 'r2', name: '3 players · vs Relaxtay 1 & 2', mult: 1, players: 3, pieces: 4 },
      { id: 'r3', name: '4 players · vs Relaxtay 1, 2 & 3', mult: 1.25, players: 4, pieces: 4 },
      { id: 'quick', name: 'Quick · 2 pieces · vs Relaxtay 1', mult: 0.4, players: 2, pieces: 2 },
      { id: 'quick4', name: 'Quick · 2 pieces · 4 players', mult: 0.6, players: 4, pieces: 2 },
      { id: 'easy', name: 'Easy Relaxtay · 2 players', mult: 0.5, players: 2, pieces: 4, level: 'easy' },
      { id: 'p2', name: '2 players · just for fun', mult: 0, noPoints: true, players: 2, humans: 2, pieces: 4 },
      { id: 'p3', name: '3 players · just for fun', mult: 0, noPoints: true, players: 3, humans: 3, pieces: 4 },
      { id: 'p4', name: '4 players · just for fun', mult: 0, noPoints: true, players: 4, humans: 4, pieces: 4 },
      { id: 'friend', name: 'Play with a friend · 2-4 devices', mult: 0, noPoints: true, friend: true }   /* twodev2-board3-20261109 */
    ] },
  { id: 'starhop', name: 'Star Hop', like: 'Chinese checkers', cats: ['board', 'classics'], pts: 70, tag: 'Hop across the star · 2 to 6 players',
    blurb: 'Race your teal pegs across a six-point star, with 2 to 6 players, into the point on the far side. Step to a next-door hole, or hop over any peg into the empty hole behind it, and chain hops together for big jumps.',
    variants: [
      { id: 'easy', name: '2 players · Easy', mult: 0.5, players: 2, level: 'easy' },
      { id: 'medium', name: '2 players · Medium', mult: 1, players: 2, level: 'medium' },
      { id: 'hard', name: '2 players · Hard', mult: 2, players: 2, level: 'hard' },
      { id: 'three', name: '3 players · vs Relaxtay 1 & 2', mult: 1.25, players: 3, level: 'medium' },
      { id: 'threeh', name: '3 players · Hard', mult: 2, players: 3, level: 'hard' },
      { id: 'small', name: 'Small star · 6 pegs · Medium', mult: 0.5, players: 2, n: 3, level: 'medium' },
      { id: 'four', name: '4 players · vs Relaxtay 1, 2 & 3', mult: 1.25, players: 4, level: 'medium' },
      { id: 'six', name: '6 players · vs 5 Relaxtay players', mult: 1.5, players: 6, level: 'medium' },
      { id: 'sixs', name: 'Small star · 6 players · vs 5 Relaxtay players', mult: 0.75, players: 6, n: 3, level: 'medium' },
      { id: 'p2', name: '2 players · just for fun', mult: 0, noPoints: true, players: 2, humans: 2 },
      { id: 'p3', name: '3 players · just for fun', mult: 0, noPoints: true, players: 3, humans: 3 },
      { id: 'p4', name: '4 players · just for fun', mult: 0, noPoints: true, players: 4, humans: 4 },
      { id: 'p6', name: '6 players · just for fun', mult: 0, noPoints: true, players: 6, humans: 6 },
      { id: 'friend', name: 'Play with a friend · 2-6 devices', mult: 0, noPoints: true, friend: true }   /* twodev2-board3-20261109 */
    ] },
  { id: 'dunebuggy', name: 'Dune Buggy Climb', like: 'Hill climb racing', cats: ['racing', 'kids'], pts: 60, tag: 'Racing · desert hill drive',
    blurb: 'Drive a dune buggy over the desert hills past Relaxtay houses. Hold Gas to climb and Brake to slow down, tip the nose in the air, land on your wheels and reach the finish flag before the fuel runs out.',
    variants: [
      { id: 'easy', name: 'Desert Dunes · easy · 640 m', mult: 0.8, diff: 'easy', track: 'easy' },
      { id: 'medium', name: 'Sunlit Sandscape · 900 m', mult: 1, diff: 'medium', track: 'medium' },
      { id: 'hard', name: 'Mirage Peak Manor · hard · jumps · 1,150 m', mult: 1.5, diff: 'hard', track: 'hard' }] },
  { id: 'airhockey', name: 'Arcade Air Hockey', like: 'Air hockey', cats: ['ball', 'kids'], pts: 50, tag: 'First to 7 vs Relaxtay',
    blurb: 'Face off with Relaxtay on the air hockey table in a Relaxtay game room. Drag your mallet around your half and slam the puck into the goal. First to 7 wins.',
    variants: [
      { id: 'quick', name: 'Quick · first to 3', mult: 0.6, diff: 'easy', ai: 'easy', to: 3, room: 'Float & Fun' },
      { id: 'easy', name: 'Easy · first to 7', mult: 1, diff: 'easy', ai: 'easy', to: 7, room: 'Bounce & Beyond' },
      { id: 'medium', name: 'Medium · first to 7', mult: 1.5, diff: 'medium', ai: 'medium', to: 7, room: 'Reset & Rally' },
      { id: 'hard', name: 'Hard · first to 7', mult: 2, diff: 'hard', ai: 'hard', to: 7, room: 'Acres & Arcades' },
      { id: 'two', name: '2 players · first to 7 · just for fun', mult: 0, noPoints: true, diff: 'easy', to: 7, two: true, room: 'Bounce & Beyond' },
      { id: 'two3', name: '2 players · first to 3 · just for fun', mult: 0, noPoints: true, diff: 'easy', to: 3, two: true, room: 'Float & Fun' }, { id: 'friend', name: 'Play with a friend · 2 devices', mult: 0, noPoints: true, friend: true, to: 7, room: 'Acres & Arcades' },   /* twodev3-airhockey-20261109 */
       ] },
  { id: 'beachbike', name: 'Beach Bike Sprint', like: 'Bike racing', cats: ['racing', 'kids'], pts: 50, tag: 'Racing · tap to pedal',
    blurb: 'Race your beach bike along the boardwalk at Golden Sands Villa against Relaxtay riders. Tap Pedal fast and steady to speed up, and swipe left or right to dodge beach balls, sand castles and coolers.',
    variants: [
      { id: 'short', name: 'Short sprint · 260 m · vs Relaxtay 1, 2, 3', mult: 0.8, diff: 'easy', mode: 'short' },
      { id: 'long', name: 'Long ride · 420 m · vs Relaxtay 1, 2, 3', mult: 1.25, diff: 'medium', mode: 'long', len: 420 },
      { id: 'vs', name: 'Head to head vs Relaxtay · 360 m', mult: 1.5, diff: 'hard', mode: 'vs' }, { id: 'friend', name: 'Play with a friend · 2 devices', mult: 0, noPoints: true, friend: true },   /* twodev3-beachbike */
       ] },
  { id: 'fiverow', name: 'Five in a Row', like: 'Gomoku', cats: ['board', 'classics'], pts: 50, tag: 'Line up five stones',
    blurb: 'Take turns placing stones on the grid. Line up five of your teal stones in a row, across, down or on a diagonal, before Relaxtay does, and block its lines as you go.',
    variants: [
      { id: 'easy', name: '15×15 · Easy', mult: 0.5, size: 15, level: 'easy' },
      { id: 'medium', name: '15×15 · Medium', mult: 1, size: 15, level: 'medium' },
      { id: 'hard', name: '15×15 · Hard', mult: 1.75, size: 15, level: 'hard' },
      { id: 'small', name: 'Small grid 11×11 · Medium', mult: 0.75, size: 11, level: 'medium' },
      { id: 'second', name: 'Relaxtay goes first · Hard', mult: 2, size: 15, level: 'hard', aiFirst: true },
      { id: 'pass', name: '2 players · just for fun', mult: 0, noPoints: true, pass: true, size: 15 }, { id: 'friend', name: 'Play with a friend · 2 devices', mult: 0, noPoints: true, friend: true },   /* twodev2-20261109 */
       ] },
  { id: 'bowling', name: 'Lane Bowling', like: '10-pin bowling', cats: ['ball', 'kids'], pts: 50, tag: '10 pins in the game room',
    blurb: 'Ten-pin bowling on a Relaxtay game-room lane. Swipe up from the ball: aim with the direction, throw harder with a faster swipe, and curve your swipe to hook into the pocket. Strikes and spares score the real way.',
    variants: [
      { id: 'kids', name: 'Kids · bumpers · 3 frames · score 20+', mult: 0.5, diff: 'easy', frames: 3, goal: 20, bumpers: true, room: 'Bounce & Beyond' },
      { id: 'quick', name: 'Quick · 3 frames · score 30+', mult: 0.7, diff: 'easy', frames: 3, goal: 30, room: 'Pause & Play' },
      { id: 'full', name: 'Full game · 10 frames · score 100+', mult: 1.5, diff: 'medium', frames: 10, goal: 100, room: 'Acres & Arcades' },
      { id: 'vs5', name: 'vs Relaxtay · 5 frames', mult: 1, diff: 'medium', frames: 5, vs: true, ai: 'easy', room: 'Fire & Fun' },
      { id: 'vs', name: 'vs Relaxtay · 10 frames', mult: 2, diff: 'hard', frames: 10, vs: true, ai: 'medium', room: 'Acres & Arcades' }] },
  { id: 'splashgallery', name: 'Splash Gallery', like: 'Carnival shooting gallery', cats: ['shooting', 'kids'], pts: 50, tag: 'Shooting · poolside water blaster',
    blurb: 'A poolside shooting gallery. Tap to squirt your water blaster at rubber ducks, balloons and Relaxtay targets floating along the lane ropes. Hits in a row build a combo, but never splash the red Dry zone signs.',
    variants: [
      { id: 'easy', name: 'Easy · Serenity Splash pool', mult: 0.8, level: 'easy', house: 'Serenity Splash' },
      { id: 'medium', name: 'Medium · Float & Fun pool', mult: 1, level: 'medium', house: 'Float & Fun' },
      { id: 'hard', name: 'Hard · Sip & Swim pool', mult: 1.5, level: 'hard', house: 'Sip & Swim' },
      { id: 'endless', name: 'Endless · 3 drops · Rise & Ripple pool', mult: 1.25, level: 'endless', house: 'Rise & Ripple' },
      { id: 'kids', name: 'Kids · no Dry zone signs · Bounce & Beyond pool', mult: 0.6, level: 'kids', house: 'Bounce & Beyond' }] },
  { id: 'resortrun', name: 'Resort Run', like: 'Classic platform games', cats: ['classics', 'kids'], pts: 60, tag: 'Jump and run · 3 houses',
    blurb: 'Run and jump through Relaxtay houses: a pool deck, the desert dunes and the rooftops. Hop over pools and cacti, pop rolling beach balls, find all 3 keys and reach the front door. 3 lives, and umbrella flags save your spot.',
    variants: [
      { id: 'easy', name: 'Desert Oasis · pool deck · easy', mult: 0.8, diff: 'easy', level: 'easy' },
      { id: 'medium', name: 'Sunlit Sandscape · desert dunes · medium', mult: 1, diff: 'medium', level: 'medium' },
      { id: 'hard', name: 'Pinnacle Pointe · rooftops · hard', mult: 1.5, diff: 'hard', level: 'hard' },
      { id: 'tour', name: 'Resort Tour · all 3 houses in a row', mult: 2, diff: 'expert', tour: true }] },
  { id: 'hidden', name: 'Hidden Objects', like: 'Hidden object games', cats: ['puzzle', 'kids'], pts: 50, tag: 'Real Relaxtay rooms',
    blurb: 'Real photos of Relaxtay houses with small things hidden in them: a beach ball, sunglasses, a key, a rubber duck and more. Find them all before the clock runs out. Pinch to zoom in.',
    variants: [
      { id: 'easy', name: 'Easy · 8 things · any room', mult: 0.8, diff: 'easy', kind: 'mix' },
      { id: 'medium', name: 'Medium · 10 things · any room', mult: 1, diff: 'medium', kind: 'mix' },
      { id: 'hard', name: 'Hard · 12 tiny things · any room', mult: 1.5, diff: 'hard', kind: 'mix' },
      { id: 'kitchen', name: 'Kitchens · 10 things', mult: 1, diff: 'medium', kind: 'kitchen' },
      { id: 'pool', name: 'Pools · 10 things', mult: 1, diff: 'medium', kind: 'pool' },
      { id: 'game', name: 'Game rooms · 10 things', mult: 1, diff: 'medium', kind: 'game' },
      { id: 'living', name: 'Living rooms · 10 things', mult: 1, diff: 'medium', kind: 'living' },
      { id: 'bedroom', name: 'Bedrooms · 10 things', mult: 1, diff: 'medium', kind: 'bedroom' },
      { id: 'kitchenh', name: 'Kitchens · Hard · 12 things', mult: 1.5, diff: 'hard', kind: 'kitchen' }] },
  { id: 'stardefender', name: 'Star Defender', like: 'Space shooter arcade', cats: ['shooting', 'classics', 'kids'], pts: 60, tag: 'Shooting · space waves & a mothership',
    blurb: 'A space shooter over the desert at night. Drag anywhere to fly your teal ship; it fires by itself. Clear waves of drones and space rocks, catch power-ups, and beat the Relaxtay mothership every 3rd wave.',
    variants: [
      { id: 'quick', name: 'Quick · 3 waves · Desert Oasis', mult: 0.6, level: 'quick', house: 'Desert Oasis' },
      { id: 'easy', name: 'Easy · 6 waves · Desert Dunes', mult: 0.8, level: 'easy', house: 'Desert Dunes' },
      { id: 'medium', name: 'Medium · 6 waves · Mirage Peak Manor', mult: 1, level: 'medium', house: 'Mirage Peak Manor' },
      { id: 'hard', name: 'Hard · 9 waves · Sunlit Sandscape', mult: 1.5, level: 'hard', house: 'Sunlit Sandscape' }] },
  { id: 'tabletennis', name: 'Table Tennis', like: 'Ping pong', cats: ['ball', 'kids'], pts: 50, tag: 'First to 11 vs Relaxtay',
    blurb: 'A quick rally on the teal table in a Relaxtay game room. Drag your paddle, meet the ball after it bounces, and angle it past Relaxtay. First to 11 wins, by 2.',
    variants: [
      { id: 'quick', name: 'Quick · first to 5', mult: 0.6, diff: 'easy', ai: 'easy', to: 5, room: 'Chill & Thrill' },
      { id: 'easy', name: 'Easy · first to 11', mult: 1, diff: 'easy', ai: 'easy', to: 11, room: 'Pause & Play' },
      { id: 'medium', name: 'Medium · first to 11', mult: 1.5, diff: 'medium', ai: 'medium', to: 11, room: 'Fire & Fun' },
      { id: 'hard', name: 'Hard · first to 11', mult: 2, diff: 'hard', ai: 'hard', to: 11, room: 'Acres & Arcades' }, { id: 'friend', name: 'Play with a friend · 2 devices', mult: 0, noPoints: true, friend: true, to: 11, room: 'Acres & Arcades' },   /* twodev3-tabletennis-20261109 */
       ] },
  { id: 'draw', name: 'Draw & Copy', like: 'Drawing pad', cats: ['kids', 'puzzle'], pts: 50, tag: 'Copy the picture, or free draw',
    blurb: 'Copy a simple beach-house drawing (a palm tree, a sailboat, a Relaxtay house and more) on the drawing pad and get a score for how close you got. Easy has trace lines, Hard shows the picture for 5 seconds. Or just draw whatever you like in Free draw.',
    variants: [
      { id: 'easy', name: 'Easy · trace it', mult: 0.5, diff: 'easy', mode: 'copy', guide: true, need: 62, lv: 2, short: 'Easy' },
      { id: 'medium', name: 'Medium · copy it', mult: 1, diff: 'medium', mode: 'copy', need: 70, lv: 3, short: 'Medium' },
      { id: 'hard', name: 'Hard · from memory', mult: 2, diff: 'hard', mode: 'copy', memory: 5, need: 75, lv: 3, short: 'Hard' },
      { id: 'kids', name: 'Kids · trace simple pictures', mult: 0.4, diff: 'easy', mode: 'copy', guide: true, need: 58, lv: 1, short: 'Kids' },
      { id: 'free', name: 'Free draw · just for fun', mult: 0, noPoints: true, mode: 'free', short: 'Free draw' }] },
  { id: 'kart', name: 'Resort Kart', like: 'Kart racing', cats: ['racing', 'kids'], pts: 60, tag: 'Kart race · items and drifts',
    blurb: 'A kart race around Relaxtay resort tracks against Relaxtay 1, 2 and 3. The kart drives itself: steer, hold Drift through the turns to charge a boost, and grab item boxes for a Speed boost, a Pool noodle to drop behind you, or a Shield.',
    variants: [
      { id: 'bella', name: 'Bella Bella Loop · easy · 3 laps', mult: 0.8, diff: 'easy', track: 'bella', ai: 'easy' },
      { id: 'chill', name: 'Chill & Thrill Circuit · 3 laps', mult: 1, diff: 'medium', track: 'chill', ai: 'medium' },
      { id: 'golden', name: 'Golden Sands Speedway · hard · 3 laps', mult: 1.5, diff: 'hard', track: 'golden', ai: 'hard' },
      { id: 'trial', name: 'Time Trial · Chill & Thrill Circuit', mult: 1, diff: 'medium', track: 'chill', mode: 'trial' },
      { id: 'trial-golden', name: 'Time Trial · Golden Sands Speedway', mult: 1.5, diff: 'hard', track: 'golden', mode: 'trial' }] },
  { id: 'fishing', name: 'Lake Fishing', like: 'Fishing games', cats: ['kids', 'classics'], pts: 60, tag: 'Catch & release · vs Relaxtay',
    blurb: 'Cast into a Relaxtay lake, wait for the float to dip, then hold Reel without snapping the line. Bigger fish swim deeper. Every fish goes back in the lake.',
    variants: [
      { id: 'easy', name: 'Lake Luxe Equine · easy', mult: 0.75, diff: 'easy', lake: 'Lake Luxe Equine', time: 75 },
      { id: 'medium', name: 'Hidden Forest pond · medium', mult: 1, diff: 'medium', lake: 'Hidden Forest pond', time: 90 },
      { id: 'hard', name: 'Mountain Resort lake · hard', mult: 1.5, diff: 'hard', lake: 'Mountain Resort lake', time: 90 },
      { id: 'big', name: 'Biggest catch · Lake Luxe Equine', mult: 1, diff: 'medium', lake: 'Lake Luxe Equine', time: 90, mode: 'big' },
      { id: 'bighard', name: 'Biggest catch · hard', mult: 1.5, diff: 'hard', lake: 'Mountain Resort lake', time: 90, mode: 'big' }, { id: 'friend', name: 'Play with a friend · 2 devices', mult: 0, noPoints: true, friend: true },   /* twodev3-fishing */
       ] },
  { id: 'clayshoot', name: 'Clay Shoot', like: 'Skeet shooting', cats: ['shooting', 'classics'], pts: 50, tag: 'Shooting · 25 discs vs Relaxtay',
    blurb: 'Clay discs fly across a desert sunset. Tap a disc to hit it. Discs come in pairs and you get 2 shots per pair, 25 discs a round. Relaxtay shoots the same discs: hit more than Relaxtay to win.',
    variants: [
      { id: 'easy', name: 'Easy · vs Relaxtay · Pinnacle Pointe range', mult: 0.8, level: 'easy', house: 'Pinnacle Pointe' },
      { id: 'medium', name: 'Medium · vs Relaxtay · Golden Sands Villa range', mult: 1, level: 'medium', house: 'Golden Sands Villa' },
      { id: 'hard', name: 'Hard · fast pairs · vs Relaxtay · Mountain Resort range', mult: 1.5, level: 'hard', house: 'Mountain Resort' },
      { id: 'practice', name: 'Practice · big slow discs · hit 12 of 25', mult: 0.6, level: 'kids', house: 'Sunny Haven Retreat' }] },
  { id: 'archery', name: 'Target Archery', like: 'Target archery', cats: ['shooting', 'classics', 'kids'], pts: 50, tag: 'Shooting · 10 arrows vs Relaxtay',
    blurb: 'A desert archery range. Touch and hold to draw the bow, slide to aim, and let go to shoot. Watch the wind flag. 10 arrows each against Relaxtay: the higher total wins.',
    variants: [
      { id: 'easy', name: 'Easy · light wind · vs Relaxtay · Wildflower Resort', mult: 0.8, level: 'easy', house: 'Wildflower Resort' },
      { id: 'medium', name: 'Medium · vs Relaxtay · Hidden Forest', mult: 1, level: 'medium', house: 'Hidden Forest' },
      { id: 'hard', name: 'Hard · strong wind, small target · vs Relaxtay · Regal Manor', mult: 1.5, level: 'hard', house: 'Regal Manor' },
      { id: 'practice', name: 'Practice · no wind · score 75', mult: 0.6, level: 'practice', house: 'Paradise Retreat' }] },
  { id: 'spotdiff', name: 'Spot the Difference', like: 'Spot the difference', cats: ['puzzle', 'kids'], pts: 50, tag: 'Real Relaxtay photos',
    blurb: 'Two photos of a Relaxtay house side by side. The second one has a few changes: something added, gone, a new colour or a flipped bit. Tap every change before the clock runs out.',
    variants: [
      { id: 'easy', name: 'Easy · 5 big changes · 3 min', mult: 0.8, diff: 'easy', lv: 'easy' },
      { id: 'medium', name: 'Medium · 6 changes · 2:30', mult: 1, diff: 'medium', lv: 'medium' },
      { id: 'hard', name: 'Hard · 7 small changes · 2 min', mult: 1.5, diff: 'hard', lv: 'hard' },
      { id: 'relax', name: 'Relaxed · 5 big changes · no clock', mult: 0.6, diff: 'easy', lv: 'easy', time: 0 },
      { id: 'relaxh', name: 'Relaxed · 7 small changes · no clock', mult: 1, diff: 'medium', lv: 'hard', time: 0 }] },
  { id: 'beattap', name: 'Beat Tap', like: 'Rhythm tap games', cats: ['classics', 'kids'], pts: 60, tag: 'Rhythm · original resort songs',
    blurb: 'Notes fall down the lanes in time with an original Relaxtay song. Tap each lane right as its note hits the line, build combos and go for an S grade.',
    variants: [
      { id: 'lullaby', name: 'Hot Tub Lullaby · 76 bpm · easy', mult: 0.6, diff: 'easy', song: 'lullaby', pass: 70 },
      { id: 'sunrise', name: 'Poolside Sunrise · 88 bpm · easy', mult: 0.75, diff: 'easy', song: 'sunrise', pass: 75 },
      { id: 'dunes', name: 'Desert Dunes Groove · 108 bpm · medium', mult: 1, diff: 'medium', song: 'dunes', pass: 75 },
      { id: 'rooftop', name: 'Rooftop Night Swim · 128 bpm · hard', mult: 1.5, diff: 'hard', song: 'rooftop', pass: 75 },
      { id: 'vsdunes', name: 'Desert Dunes Groove · vs Relaxtay', mult: 1.25, diff: 'medium', song: 'dunes', mode: 'vs', ai: 82 },
      { id: 'vsrooftop', name: 'Rooftop Night Swim · vs Relaxtay · hard', mult: 1.75, diff: 'hard', song: 'rooftop', mode: 'vs', ai: 86 }] },
  { id: 'whoswho', name: 'Who’s Who', like:'Yes-or-no face guessing', cats: ['board', 'kids'], pts: 50, tag: 'Guess Relaxtay’s secret person',
    blurb: 'You and Relaxtay each pick a secret resort character: chefs, lifeguards, golf pros and guests. Ask yes or no questions, flip down the faces that don’t fit, and guess Relaxtay’s person first.',
    variants: [
      { id: 'easy', name: 'Easy · vs Relaxtay', mult: 0.5, diff: 'easy', ai: 'easy', short: 'Easy' },
      { id: 'medium', name: 'Medium · vs Relaxtay', mult: 1, diff: 'medium', ai: 'medium', short: 'Medium' },
      { id: 'hard', name: 'Hard · vs Relaxtay', mult: 2, diff: 'hard', ai: 'hard', short: 'Hard' },
      { id: 'pass', name: '2 players · just for fun', mult: 0, noPoints: true, pass: true, short: '2 players' }, { id: 'friend', name: 'Play with a friend · 2 devices', mult: 0, noPoints: true, friend: true },   /* twodev2-20261109 */
       ] },
  { id: 'soccer', name: 'Resort Soccer', like: 'Arcade soccer', cats: ['ball', 'kids'], pts: 60, tag: '3-a-side match vs Relaxtay',
    blurb: 'A quick three-a-side soccer match against Relaxtay on a resort lawn. Drag to run with the player nearest the ball, tap to pass, swipe to shoot. Score more goals than Relaxtay before the clock runs out.',
    variants: [
      { id: 'easy', name: 'Easy · 2 minutes', mult: 0.8, diff: 'easy', level: 'easy', secs: 120 },
      { id: 'medium', name: 'Medium · 2 minutes', mult: 1, diff: 'medium', level: 'medium', secs: 120 },
      { id: 'hard', name: 'Hard · 2 minutes', mult: 1.5, diff: 'hard', level: 'hard', secs: 120 },
      { id: 'quick', name: 'Quick match · 1 minute', mult: 0.6, diff: 'easy', level: 'medium', secs: 60, field: 'Pause & Play' }, { id: 'friend', name: 'Play with a friend · 2 devices', mult: 0, noPoints: true, friend: true },   /* twodev3-soccer */
       ] },
  { id: 'magnetrings', name: 'Magnet Rings', like: 'Magnetic ring stacking', cats: ['kids', 'puzzle'], pts: 50, tag: 'Copy the card, race Relaxtay',
    blurb: 'Copy the pattern card by stacking colored rings on the poles. Flip a ring and its magnets push it up so it floats, or snap it tight. Build the card before Relaxtay does to take it.',
    variants: [
      { id: 'easy', name: 'vs Relaxtay · Easy', mult: 0.5, mode: 'race', level: 'easy' },
      { id: 'medium', name: 'vs Relaxtay · Medium', mult: 1, mode: 'race', level: 'medium' },
      { id: 'hard', name: 'vs Relaxtay · Hard', mult: 1.75, mode: 'race', level: 'hard' },
      { id: 'solo', name: 'Time attack · 10 cards in 4 min', mult: 1, mode: 'solo', level: 'solo' },
      { id: 'kids', name: 'Kids · colors only · 3 poles', mult: 0.5, mode: 'race', level: 'kids', minSec: 12 },
      { id: 'two', name: '2 players · just for fun', mult: 0, mode: 'two', level: 'medium', noPoints: true }] },
  { id: 'poker', name: "Resort Hold'em", like: 'Texas hold\'em', cats: ['cards'], pts: 60, tag: 'Play chips only, vs Relaxtay',
    blurb: "Texas hold'em at a Relaxtay game room table, with Relaxtay chips only: no money, no buy-in. Fold, call, raise or go all-in against Relaxtay, and win every chip at the table.",
    variants: [
      { id: 'heads', name: 'Heads-up vs Relaxtay · easy', mult: 0.8, diff: 'easy', ai: 'easy', opps: 1, room: 'Pause & Play' },
      { id: 'table', name: 'Table of 4 · medium', mult: 1.5, diff: 'medium', ai: 'medium', opps: 3, room: 'Acres & Arcades' },
      { id: 'quick', name: 'Quick · 15 hands', mult: 1, diff: 'medium', ai: 'medium', opps: 2, hands: 15, every: 5, room: 'Chill & Thrill' },
      { id: 'hard', name: 'Heads-up · hard', mult: 2, diff: 'hard', ai: 'hard', opps: 1, room: 'Fire & Fun' },{ id: 'friend', name: 'Play with friends · 2-6 devices', mult: 0, noPoints: true, friend: true },   /* twodev2-20261109 */
       
      { id: 'pass', name: '2 players · for fun', mult: 0, noPoints: true, pass: true, room: 'Race & Recharge' }] },
  { id: 'defense', name: 'Resort Defense', like: 'Tower defense', cats: ['puzzle', 'strategy'], pts: 80, tag: 'Tower defense · 3 houses · 10 waves',
    blurb: 'Beach balls, tumbleweeds, rain clouds and little robots are heading for a Relaxtay house. Tap the lawn to place sprinklers, fans and umbrellas, upgrade them, and hold out for 10 waves.',
    variants: [
      { id: 'kids', name: 'Desert Oasis · kids', mult: 0.5, map: 'oasis', diff: 'kids' },
      { id: 'easy', name: 'Desert Oasis · easy', mult: 0.75, map: 'oasis', diff: 'easy' },
      { id: 'medium', name: 'Fantasy Resort · medium', mult: 1, map: 'fantasy', diff: 'medium' },
      { id: 'hard', name: 'Mirage Peak Manor · hard', mult: 1.5, map: 'mirage', diff: 'hard' }] },
  { id: 'paintball', name: 'Paintball Targets', like: 'Target practice', cats: ['shooting', 'kids'], pts: 50, tag: 'Shooting · pop-up targets, timed',
    blurb: 'Wooden targets pop up around a Relaxtay backyard, behind the palms, the hot tub, the grill and the loungers. Tap to splat them with teal paint before they drop. Reload when your hopper runs low, and leave the Relaxtay cards alone.',
    variants: [
      { id: 'easy', name: 'Easy · Fire & Fun backyard', mult: 0.8, level: 'easy', house: 'Fire & Fun' },
      { id: 'medium', name: 'Medium · Chill & Thrill backyard', mult: 1, level: 'medium', house: 'Chill & Thrill' },
      { id: 'hard', name: 'Hard · quick targets · Glow & Go backyard', mult: 1.5, level: 'hard', house: 'Glow & Go' },
      { id: 'vs', name: 'vs Relaxtay · beat its score · Acres & Arcades backyard', mult: 1.25, level: 'vs', house: 'Acres & Arcades' }] },
  { id: 'cans', name: 'Can Knockdown', like: 'Knock down the cans', cats: ['shooting', 'kids'], pts: 50, tag: 'Shooting · slingshot at stacked cans',
    blurb: 'Tin cans are stacked on a poolside fence. Pull back the slingshot and let go to fling a soft ball at them. 3 balls per stack, 10 stacks. Knock the bottom cans out and the ones on top fall too.',
    variants: [
      { id: 'easy', name: 'Easy · big cans, aim line · Sip & Swim', mult: 0.8, level: 'easy', house: 'Sip & Swim' },
      { id: 'medium', name: 'Medium · Breeze & Bliss', mult: 1, level: 'medium', house: 'Breeze & Bliss' },
      { id: 'hard', name: 'Hard · small sliding stacks, no aim line · Soak & Swoon', mult: 1.5, level: 'hard', house: 'Soak & Swoon' },
      { id: 'quick', name: 'Quick · 5 stacks · Float & Fun', mult: 0.6, level: 'quick', house: 'Float & Fun' }] },
  { id: 'pinball', name: 'Resort Pinball', like: 'Pinball', cats: ['classics', 'kids'], pts: 50, tag: '3 balls · beat the target',
    blurb: 'A Relaxtay resort pinball table with palm-tree bumpers, a pool that holds your ball, a water slide and three Relaxtay R targets. Flip with the big Left and Right buttons and hit the target score with 3 balls.',
    variants: [
      { id: 'easy', name: 'Easy · outlanes closed · 8,000', mult: 0.8, diff: 'easy', lv: 'easy' },
      { id: 'medium', name: 'Medium · 15,000', mult: 1, diff: 'medium', lv: 'medium' },
      { id: 'hard', name: 'Hard · short flippers · 15,000', mult: 1.5, diff: 'hard', lv: 'hard' },
      { id: 'beat', name: "Beat Relaxtay's score", mult: 1.25, diff: 'medium', lv: 'beat' },
      { id: 'beathard', name: "Beat Relaxtay's score · hard table", mult: 1.75, diff: 'hard', lv: 'beathard' }] },
  { id: 'shapefit', name: 'Shape Fit', like: 'Tangram', cats: ['puzzle', 'kids'], pts: 60, tag: 'Tangram cards · 91 shapes',
    blurb: 'Each card shows a dark shape, like a sailboat, a cat or a palm tree. Fit all 7 tangram pieces into it with no gaps: drag to move, tap to turn, flip the slanted piece. Race the clock or race Relaxtay.',
    variants: [
      { id: 'easy', name: 'Solo · Easy · 5 cards with guide lines', mult: 0.5, mode: 'solo', level: 'easy', outlines: true, limit: 420 },
      { id: 'medium', name: 'Solo · Medium · 5 cards', mult: 1, mode: 'solo', level: 'medium', limit: 540 },
      { id: 'hard', name: 'Solo · Hard · 5 tricky shapes', mult: 1.75, mode: 'solo', level: 'hard', pool: 'hard', limit: 660 },
      { id: 'raceeasy', name: 'vs Relaxtay · Easy · guide lines', mult: 0.75, mode: 'race', level: 'easy', outlines: true, ai: 100 },
      { id: 'race', name: 'vs Relaxtay · first to 3 cards', mult: 1.25, mode: 'race', level: 'medium', ai: 80 },
      { id: 'two', name: '2 players · just for fun', mult: 0, mode: 'two', level: 'medium', noPoints: true }] },
  { id: 'blocks', name: 'Play Blocks', like: 'Toy blocks', cats: ['little', 'kids'], pts: 0, tag: 'Stack · topple · build in 3D',
    blurb: 'Stack chunky wooden blocks in bright colours: cubes, bricks, arches, roofs, tubes and bridges. Tap 3D to build in real 3D, turn to any side and build there too. Knock it down for a gentle crash. Just for fun, no score.',
    variants: [{ id: 'play', name: 'Free play', mult: 0, noPoints: true }] },
  { id: 'buildhouse', name: 'Doll House', like: 'Dollhouse with furniture', cats: ['little', 'kids'], pts: 0, tag: 'Real 3D doll house · build your own',
    blurb: 'A real 3D doll house you can spin, zoom and open room by room: kitchen, living room, bedroom, bathroom, kids room, attic and a pool deck. Drag 3D furniture, a family with a baby, grandparents, a dog, a cat and toys anywhere, even upstairs. Tap things to make them work. Or switch to Build a House and build your own from the outside.',
    variants: [{ id: 'play', name: 'Doll house', mult: 0, noPoints: true }, { id: 'build', name: 'Build a House', mult: 0, noPoints: true }] },
  { id: 'magtiles', name: 'Magnet Tiles', like: 'Magnetic building tiles', cats: ['little', 'kids'], pts: 0, tag: 'Snap tiles · build in 3D',
    blurb: 'Bright see-through square, triangle and long tiles that snap together. Build flat pictures, or tap 3D to build real boxes, houses, towers and roofs from every side, even inside. Just for fun, no score.',
    variants: [{ id: 'play', name: 'Free play', mult: 0, noPoints: true }] },
  { id: 'sandcastle', name: 'Sandcastle', like: 'Sandcastle building', cats: ['little', 'kids'], pts: 0, tag: 'Stamp towers · dig a moat',
    blurb: 'Stamp sand towers with buckets, stack them up, dig a moat that fills from the sea, and add shells, starfish and flags. Then tap Wave to wash it all away. Just for fun, no score.',
    variants: [{ id: 'play', name: 'Free play', mult: 0, noPoints: true }] },
  { id: 'bricks', name: 'Big Bricks', like: 'Big toddler snap bricks', cats: ['little', 'kids'], pts: 0, tag: 'Chunky bricks · 3D · just play',   // little2-20261108, bricks2-20261108: free play, nothing to win
    blurb: 'Chunky bricks for little hands in bright colours: bricks, roofs, arches, windows, a door, wheels, people, animals, flowers and trees. Drag a brick onto the plate and it snaps on. Tap 3D to walk around your build and add bricks on any side. Build a model shows easy builds one glowing brick at a time.',
    variants: [{ id: 'play', name: 'Play', mult: 0, noPoints: true }] },
  { id: 'smallbricks', name: 'Small Bricks', like: 'Snap-together small toy bricks', cats: ['little', 'kids'], pts: 0, tag: '120 pieces · 3D · build a model',   // bricks2-20261108: free play, nothing to win
    blurb: 'A big box of small snap bricks: bricks, plates, slopes, roofs, arches, walls, windows, doors, fences, stairs, wheels, boats, trees, people, signs, furniture and a pool. Just play, or Build a model: 20 step-by-step builds like a doll house, a beach house, a castle and a fire truck. Tap 3D to build from every side.',
    variants: [{ id: 'play', name: 'Play', mult: 0, noPoints: true }] },
  { id: 'parkout', name: 'Park Out', like: 'Sliding cars traffic-jam puzzle', cats: ['puzzle', 'kids'], pts: 50, tag: 'Slide the cars · 180 lots + daily',
    blurb: 'The resort parking lot is jammed. Slide the cars, trucks, golf shuttles and boat trailers along their lanes and drive the teal Relaxtay car out of the exit gate, in as few moves as you can.',
    variants: [
      { id: 'beginner', name: 'Beginner · 2–7 moves', mult: 0.5, pool: 'beginner', diff: 'easy' },
      { id: 'easy', name: 'Easy · 8–14 moves', mult: 0.5, pool: 'easy', diff: 'easy' },
      { id: 'medium', name: 'Medium · 15–23 moves', mult: 1, pool: 'medium', diff: 'medium', minSec: 12 },
      { id: 'hard', name: 'Hard · 25–44 moves', mult: 1.75, pool: 'hard', diff: 'hard', minSec: 20 },
      { id: 'daily', name: 'Daily puzzle · one lot a day', mult: 1, pool: 'daily', mode: 'daily', diff: 'medium', minSec: 12 },
      { id: 'raceeasy', name: 'Race Relaxtay · Easy', mult: 0.5, pool: 'easy', mode: 'race', think: 30, pace: 1.5, diff: 'easy' },
      { id: 'race', name: 'Race Relaxtay · Medium', mult: 1, pool: 'medium', mode: 'race', think: 45, pace: 1.2, diff: 'medium', minSec: 12 },
      { id: 'racehard', name: 'Race Relaxtay · Hard', mult: 1.75, pool: 'hard', mode: 'race', think: 60, pace: 1, diff: 'hard', minSec: 20 }] },
  { id: 'rugcars', name: 'Play Rug Cars', like: 'Toy cars on a play rug', cats: ['little', 'kids'], pts: 0, tag: 'Big 3D rugs · 8 rugs',   // rugcars2-20261108: 3D rebuild; rugcars3-20261108: big rugs, pan + zoom; rugcars4-20261108: mega Relaxtay Arizona rug, full screen sideways
    blurb: 'Pick a big 3D play rug with lots of roads: the mega Relaxtay Arizona desert resort with Relaxtay villas, a golf course and long winding roads, a town, city, beach resort, airport, farm, race track or building site. Drag the rug to move around, pinch or tap + and - to zoom, and drive 15 toy vehicles: cars, golf carts, a taxi, police car, ambulance, fire truck, school bus, digger, tractor, a plane and a helicopter. Drive into the gas station, car wash or garage, and tap the buildings to see them move. Turn the iPad sideways and the rug fills the whole screen. Just for fun, no score.',
    variants: [{ id: 'play', name: 'Free play', mult: 0, noPoints: true }] },
  { id: 'shapesort', name: 'Shape Sorter', like: 'Shape sorting box', cats: ['little', 'kids'], pts: 0, tag: 'Shapes into holes · just play',   // little2-20261108: free play, nothing to win
    blurb: 'Drag each chunky shape into the hole that matches it on the box. It drops in with a pop and a sparkle, and when the box is full a new set comes out. Tap a shape to make its hole glow. Never ends, nothing to win.',
    variants: [{ id: 'play', name: 'Play', mult: 0, noPoints: true }] },
  { id: 'popplay', name: 'Pop & Play', like: 'Bubble popping', cats: ['little', 'kids'], pts: 0, tag: 'Bubbles, balloons, pool floats · just play',   // little2-20261108: free play, nothing to win
    blurb: 'Tap the bubbles, balloons and pool floats to pop them. They keep coming, slow and calm, and there is no score. Drag your finger on the water to blow more bubbles.',
    variants: [{ id: 'play', name: 'Play', mult: 0, noPoints: true }] },
  { id: 'piano', name: 'Little Piano', like: 'Toy xylophone', cats: ['little', 'kids'], pts: 0, tag: 'Xylophone or piano · play along',   // little2-20261108: free play, nothing to win
    blurb: 'Eight big keys that play a note when you tap them, as a colourful xylophone or a little piano. Pick a song and the next key lights up, so little ones can play along: scales, a twinkly star tune, Row the boat and more. Listen plays it first. No score.',
    variants: [{ id: 'play', name: 'Play', mult: 0, noPoints: true }] },
  { id: 'trainset', name: 'Train Set', like: 'Toy wooden train set', cats: ['little', 'kids'], pts: 0, tag: 'Build a track · tap Go',
    blurb: 'Drag wooden track pieces onto the table: straights, curves, a bridge, a tunnel and a station. Tap Go and the train chugs around, and passengers hop on and off at the station. Just for fun, no score.',
    variants: [{ id: 'play', name: 'Free play', mult: 0, noPoints: true }] },
  { id: 'colorme', name: 'Colour Me', like: 'Colouring book', cats: ['little', 'kids'], pts: 0, tag: '12 pictures · tap to colour',   // little2-20261108: free play, nothing to win
    blurb: 'Pick a picture (a house, the beach, a pool, a palm tree, a car, a boat, a train, a Relaxtay villa and more), tap a colour, then tap a space to fill it. Your colours stay on this device, and the heart saves the picture. No score.',
    variants: [{ id: 'play', name: 'Play', mult: 0, noPoints: true }] },
  { id: 'stackrings', name: 'Stack Rings', like: 'Ring stacking toy', cats: ['little', 'kids'], pts: 0, tag: 'Stack the rings · topple them',   // little2-20261108: free play, nothing to win
    blurb: 'Drag the rings onto the peg in any order. Put them biggest to smallest and the peg smiles and sparkles. Then tap Topple and they wobble off. Two pegs has two sets to sort by colour. Never ends, nothing to win.',
    variants: [{ id: 'play', name: 'Play', mult: 0, noPoints: true }] },
  { id: 'music', name: 'Music Studio', like: 'Play instruments and music games', cats: ['music', 'kids'], pts: 50, tag: '8 instruments · 4 music games',   // music-20261108
    blurb: 'Play piano, xylophone, guitar, drums, steel drum, harp, flute and violin. Then win points: follow 17 famous tunes as the notes fall, echo a growing melody, drum on the beat, or train your ear.',
    variants: [
      { id: 'free', name: 'Free play · 8 instruments', mult: 0, mode: 'free', noPoints: true },
      { id: 'songeasy', name: 'Follow the Song · Easy', mult: 0.5, mode: 'song', diff: 'easy', minSec: 15 }, { id: 'song', name: 'Follow the Song · Medium', mult: 1, mode: 'song', diff: 'medium', minSec: 12 }, { id: 'songhard', name: 'Follow the Song · Hard', mult: 1.75, mode: 'song', diff: 'hard', minSec: 12 },
      { id: 'echoeasy', name: 'Echo · Easy', mult: 0.5, mode: 'echo', diff: 'easy', minSec: 20 }, { id: 'echo', name: 'Echo · Medium', mult: 1, mode: 'echo', diff: 'medium', minSec: 25 }, { id: 'echohard', name: 'Echo · Hard', mult: 1.75, mode: 'echo', diff: 'hard', minSec: 30 },
      { id: 'drumseasy', name: 'Rhythm Drums · Easy', mult: 0.5, mode: 'drums', diff: 'easy', minSec: 25 }, { id: 'drums', name: 'Rhythm Drums · Medium', mult: 1, mode: 'drums', diff: 'medium', minSec: 25 }, { id: 'drumshard', name: 'Rhythm Drums · Hard', mult: 1.75, mode: 'drums', diff: 'hard', minSec: 25 },
      { id: 'eareasy', name: 'Ear Trainer · Easy', mult: 0.5, mode: 'ear', diff: 'easy', minSec: 15 }, { id: 'ear', name: 'Ear Trainer · Medium', mult: 1, mode: 'ear', diff: 'medium', minSec: 15 }, { id: 'earhard', name: 'Ear Trainer · Hard', mult: 1.75, mode: 'ear', diff: 'hard', minSec: 15 }] },
  { id: 'crayondraw', name: 'Crayon Draw', like: 'Crayons and colouring book', cats: ['little', 'kids'], pts: 0, tag: '13 pages · colour like a crayon',   // crayon-20261108: free play, nothing to win
    blurb: 'Pick a picture or blank paper, choose a crayon from the box at the bottom, and colour by moving your finger, just like a real crayon. Thin or fat crayons, an eraser, and a stay-inside-the-lines helper. Your drawings stay on this device, and the heart saves the picture. No score.',
    variants: [{ id: 'play', name: 'Play', mult: 0, noPoints: true }] },
  { id: 'pencildraw', name: 'Pencil Draw', like: 'Coloured pencils and colouring book', cats: ['little', 'kids'], pts: 0, tag: '36 pencils · pictures or blank paper',   // crayon-20261108: free play, nothing to win
    blurb: 'Colour a picture or draw on blank paper with 36 coloured pencils. Go over a spot again, or press harder with an Apple Pencil, to make it darker. Fine or medium tip, an eraser, and a stay-inside-the-lines helper. Your drawings stay on this device, and the heart saves the picture. No score.',
    variants: [{ id: 'play', name: 'Play', mult: 0, noPoints: true }] },
  { id: 'keyboard', name: 'Keyboard', like: 'Home keyboard with drum pads', cats: ['music', 'kids'], pts: 0, tag: '22 sounds · 15 rhythms · drum pads · record',   // music2-20261108: free play, nothing to win
    blurb: 'A real home keyboard. Pick from 22 sounds like grand piano, organ, strings and choir, start one of 15 rhythms, and tap the drum pads on top. Change the tempo, transpose, octave and sustain, split or layer two sounds, turn on auto chords, record your own song, or hear a demo. Just for fun.',
    variants: [{ id: 'play', name: 'Play', mult: 0, noPoints: true }] },
  { id: 'guitar', name: 'Guitar', like: 'Acoustic and electric guitar', cats: ['music', 'kids'], pts: 0, tag: 'Chords, strum or pick · 4 guitar sounds',   // music2-20261108: free play, nothing to win
    blurb: 'Strum chords or pick single strings on a real guitar. Choose acoustic, nylon, clean electric or rock guitar, pick from 24 chords, move the capo, play on the fretboard, or let auto strum keep the rhythm. Record and play back. Just for fun.',
    variants: [{ id: 'play', name: 'Play', mult: 0, noPoints: true }] },
  { id: 'drumkit', name: 'Drum Kit', like: 'Full drum set', cats: ['music', 'kids'], pts: 0, tag: '5 kits · beats to play along · loop recorder',   // music2-20261108: free play, nothing to win
    blurb: 'Play a full drum set with both hands: kick, snare, toms, hi-hats and cymbals. Choose a rock, jazz, electronic or Latin kit, play along with a beat or the metronome at any tempo, and record a loop that keeps playing. Just for fun.',
    variants: [{ id: 'play', name: 'Play', mult: 0, noPoints: true }] },
  { id: 'xylophone', name: 'Xylophone', like: 'Xylophone, marimba and glockenspiel', cats: ['music', 'kids'], pts: 0, tag: '4 instruments · scales · soft or hard mallets',   // music2-20261108: free play, nothing to win
    blurb: 'Tap the bars of a wooden xylophone, a warm marimba, a bright glockenspiel or vibes. Choose the key and scale, hard or soft mallets, rainbow or wooden bars, and how many bars. Slide a finger for a run. Just for fun.',
    variants: [{ id: 'play', name: 'Play', mult: 0, noPoints: true }] },
  { id: 'steeldrum', name: 'Steel Drum', like: 'Caribbean steel pan', cats: ['music', 'kids'], pts: 0, tag: '3 pans · rolls · soft or hard mallets',   // music2-20261108: free play, nothing to win
    blurb: 'Play a shiny Caribbean steel pan. Choose a high tenor, a middle double second or a deep bass pan, pick the key, use soft or hard mallets, and hold a note to roll it like a real player. Just for fun.',
    variants: [{ id: 'play', name: 'Play', mult: 0, noPoints: true }] },
  { id: 'harp', name: 'Harp', like: 'Concert harp and lyre', cats: ['music', 'kids'], pts: 0, tag: '3 harps · scales · glide across the strings',   // music2-20261108: free play, nothing to win
    blurb: 'Glide your finger across the strings of a concert harp, a Celtic harp or a small lyre. Choose the key and scale, the number of strings and the echo, and play rolling chords. Just for fun.',
    variants: [{ id: 'play', name: 'Play', mult: 0, noPoints: true }] },
  { id: 'flute', name: 'Flute', like: 'Flute, pan flute and recorder', cats: ['music', 'kids'], pts: 0, tag: '3 flutes · vibrato · octaves',   // music2-20261108: free play, nothing to win
    blurb: 'Hold a key to blow a note on a silver flute, a wooden pan flute or a recorder. Change the octave, the vibrato and the breath, and choose a key and scale. Record your tune and play it back. Just for fun.',
    variants: [{ id: 'play', name: 'Play', mult: 0, noPoints: true }] },
  { id: 'violin', name: 'Violin', like: 'Violin, viola and cello', cats: ['music', 'kids'], pts: 0, tag: 'Bow or pluck · vibrato · slide between notes',   // music2-20261108: free play, nothing to win
    blurb: 'Play the violin, viola or cello. Hold a string to bow a long note and slide your finger to glide between notes, or switch to pluck. Set the vibrato, snap notes to a key or play free. Just for fun.',
    variants: [{ id: 'play', name: 'Play', mult: 0, noPoints: true }] },
  { id: 'roadtrip', name: 'Road Trip', like: 'Driving simulator, first-person car driving', cats: ['racing', 'kids'], pts: 60, tag: '4 worlds · Seaside, Arizona, Mountains & City',
    blurb: 'Sit in the driver’s seat and pick a world: the Seaside resort road through Palm Bay, a huge Arizona desert drive past red-rock mesas, a canyon and the Relaxtay Arizona resort, a Mountains road with a lake, hairpins and tunnels, or a City loop with towers, traffic lights and bridges. Turn the big steering wheel with your finger (or tilt the iPad) and press the Gas and Brake pedals. Drive just for fun, race the clock through the checkpoints, or collect gold coins on the road.',
    variants: [
      { id: 'free', name: 'Free drive · just for fun', mult: 0, noPoints: true, diff: 'easy', mode: 'free' },
      { id: 'sunset', name: 'Sunset drive · just for fun', mult: 0, noPoints: true, diff: 'easy', mode: 'sunset' },
      { id: 'run', name: 'Checkpoint run · easy · 1 lap', mult: 0.8, diff: 'easy', mode: 'run', minSec: 70 },
      { id: 'run2', name: 'Checkpoint run · hard · busy traffic', mult: 1.5, diff: 'hard', mode: 'run2', minSec: 80 },
      { id: 'coins', name: 'Coin collector · 50 coins', mult: 1, diff: 'medium', mode: 'coins', minSec: 25 },
      { id: 'coins2', name: 'Coin collector · 100 coins · hard', mult: 1.5, diff: 'hard', mode: 'coins2', minSec: 50 }, { id: 'friend', name: 'Play with a friend · 2 devices', mult: 0, noPoints: true, friend: true },   /* twodev3-roadtrip */
       ] },
  { id: 'morris', name: 'Nine Men’s Morris', like: 'Mill', cats: ['board', 'classics', 'strategy'], pts: 60, tag: 'Make mills of three',
    blurb: 'The old mill game. Take turns placing your 9 teal pieces, line up three in a row to take one of Relaxtay’s, then slide your pieces along the lines. Down to 3 pieces you can fly anywhere. Leave Relaxtay with 2 pieces, or no move, to win.',
    variants: [
      { id: 'easy', name: 'Easy', mult: 0.5, level: 'easy' },
      { id: 'medium', name: 'Medium', mult: 1, level: 'medium' },
      { id: 'hard', name: 'Hard', mult: 2, level: 'hard' },
      { id: 'second', name: 'Relaxtay goes first · Hard', mult: 2, level: 'hard', aiFirst: true },
      { id: 'nofly', name: 'No flying · Hard', mult: 2, level: 'hard', fly: false },
      { id: 'six', name: 'Six Men’s Morris · small board · Medium', mult: 0.75, level: 'medium', rings: 2 },
      { id: 'pass', name: '2 players · just for fun', mult: 0, noPoints: true, pass: true },
      { id: 'pass6', name: '2 players · Six Men’s Morris · just for fun', mult: 0, noPoints: true, pass: true, rings: 2 }, { id: 'friend', name: 'Play with a friend · 2 devices', mult: 0, noPoints: true, friend: true },   /* twodev2-20261109 */
       ] },
  { id: 'snake', name: 'Snake', like: 'Classic snake games', cats: ['classics', 'kids'], pts: 45, tag: 'Classic · vs Relaxtay · 2 players',
    blurb: 'The classic snake on a night-garden board. Swipe or tap the arrows to steer, eat the sun fruit to grow longer, and don\u2019t hit the wall or your own tail. Race Relaxtay\u2019s snake, or play a friend on one screen.',
    variants: [
      { id: 'classic', name: 'Classic \u00b7 20 fruit', mult: 1, mode: 'classic', speed: 'normal', target: 20 },
      { id: 'easy', name: 'Easy \u00b7 slow \u00b7 12 fruit', mult: 0.5, mode: 'classic', speed: 'slow', target: 12 },
      { id: 'nowalls', name: 'No walls \u00b7 edges wrap \u00b7 25 fruit', mult: 0.9, mode: 'classic', speed: 'normal', wrap: true, target: 25 },
      { id: 'maze', name: 'Villa maze \u00b7 20 fruit', mult: 1.25, mode: 'maze', speed: 'normal', target: 20, n: 20 },
      { id: 'fast', name: 'Fast \u00b7 30 fruit', mult: 1.75, mode: 'classic', speed: 'fast', target: 30 },
      { id: 'vs', name: 'vs Relaxtay \u00b7 first to 12', mult: 1, mode: 'vs', speed: 'normal', target: 12 },
      { id: 'vshard', name: 'vs Relaxtay \u00b7 hard \u00b7 first to 15', mult: 1.75, mode: 'vshard', speed: 'normal', target: 15 },
      { id: 'two', name: '2 players \u00b7 first to 12 \u00b7 just for fun', mult: 0, noPoints: true, mode: 'two', speed: 'normal', target: 12 }] },
  { id: 'poolkey', name: 'Pool Key Mystery', like: 'Whodunit', cats: ['board', 'kids', 'strategy'], pts: 70, tag: 'Who hid the pool key?',
    blurb: 'Someone at the villa hid the pool key! Make a hunch each turn: one person, one room and one hiding spot. The next player who holds one of those cards shows you one, in secret, and your notebook crosses it off. Work out who, where and what before the other detectives do.',
    variants: [
      { id: 'easy', name: '3 players · vs Relaxtay 1 & 2 · Easy', mult: 0.5, players: 3, level: 'easy' },
      { id: 'medium', name: '3 players · vs Relaxtay 1 & 2 · Medium', mult: 1, players: 3, level: 'medium' },
      { id: 'hard', name: '3 players · vs Relaxtay 1 & 2 · Hard', mult: 2, players: 3, level: 'hard' },
      { id: 'four', name: '4 players · vs Relaxtay 1, 2 & 3 · Medium', mult: 1.25, players: 4, level: 'medium' },
      { id: 'six', name: '6 players · vs 5 Relaxtay players · Medium', mult: 1.5, players: 6, level: 'medium' },
      { id: 'sixh', name: '6 players · vs 5 Relaxtay players · Hard', mult: 2, players: 6, level: 'hard' },
      { id: 'p3', name: '3 players · just for fun', mult: 0, noPoints: true, players: 3, humans: 3 },
      { id: 'p4', name: '4 players · just for fun', mult: 0, noPoints: true, players: 4, humans: 4 },
      { id: 'p5', name: '5 players · just for fun', mult: 0, noPoints: true, players: 5, humans: 5 },
      { id: 'p6', name: '6 players · just for fun', mult: 0, noPoints: true, players: 6, humans: 6 },
      { id: 'friend', name: 'Play with a friend · 2-6 devices', mult: 0, noPoints: true, friend: true }   /* twodev2-board3-20261109 */
    ] },
  { id: 'blockdrop', name: 'Block Drop', like: 'Falling blocks', cats: ['puzzle', 'classics'], pts: 55, tag: 'Falling blocks \u00b7 vs Relaxtay \u00b7 2 players',
    blurb: 'Blocks drop from the top. Slide and turn them to fill whole rows: full rows clear. Hold a block for later, and see what comes next. Battle Relaxtay, where clearing 2 or more rows pushes grey rows under its stack.',
    variants: [
      { id: 'kids', name: 'Kids \u00b7 slow \u00b7 10 rows', mult: 0.5, mode: 'kids' },
      { id: 'sprint', name: 'Sprint \u00b7 25 rows', mult: 1, mode: 'sprint' },
      { id: 'classic', name: 'Classic \u00b7 40 rows (speeds up)', mult: 1.75, mode: 'classic' },
      { id: 'score', name: 'Score attack \u00b7 2 minutes \u00b7 5,000 points', mult: 1.25, mode: 'score', time: 120, target: 5000 },
      { id: 'vs', name: 'Battle vs Relaxtay', mult: 1, mode: 'vs' },
      { id: 'vshard', name: 'Battle vs Relaxtay \u00b7 hard', mult: 2, mode: 'vshard' },
      { id: 'two', name: '2 players \u00b7 battle \u00b7 just for fun', mult: 0, noPoints: true, mode: 'two' }] },
  { id: 'blackjack', name: 'Blackjack', like: null, cats: ['cards', 'classics'], pts: 60, tag: 'Beat the Relaxtay dealer · play chips only',
    blurb: 'Get closer to 21 than the Relaxtay dealer without going over. Hit, stand, double or split, and blackjack pays 3 to 2. Play chips only, never real money: finish with more chips than you started.',
    variants: [
      { id: 'h10', name: '10 hands · one deck', mult: 1, hands: 10, decks: 1 },
      { id: 'easy', name: 'Learn with tips · 8 hands', mult: 0.6, hands: 8, decks: 1, tips: true },
      { id: 'goal', name: 'Double up · reach 200 chips', mult: 1.5, goal: 200, maxHands: 30, decks: 2 },
      { id: 'shoe', name: 'Six-deck shoe · dealer hits soft 17 · 15 hands', mult: 1.25, hands: 15, decks: 6, h17: true },{ id: 'friend', name: 'Play with friends · 2-4 devices · 10 hands', mult: 0, noPoints: true, friend: true, hands: 10, decks: 2 },   /* twodev2-20261109 */
       
      { id: 'two', name: '2 players vs the dealer · 10 hands · just for fun', mult: 0, noPoints: true, hands: 10, decks: 2, two: true }] },
  { id: 'eights', name: 'Crazy Eights', like: null, cats: ['cards', 'kids', 'classics'], pts: 45, tag: '1 to 3 Relaxtay players · or pass and play',
    blurb: 'Match the top card by suit or by number. Eights are wild: play one any time and pick the new suit. Can’t match? Draw from the stock. First to empty their hand wins.',
    variants: [
      { id: 'r1', name: 'vs Relaxtay · one round', mult: 0.6, opp: 1 },{ id: 'friend', name: 'Play with friends · 2-4 devices', mult: 0, noPoints: true, friend: true },   /* twodev2-cards1 */
       
      { id: 'easy', name: 'Easy Relaxtay · one round', mult: 0.4, opp: 1, level: 'easy' },
      { id: 'r2', name: 'vs 2 Relaxtay players · one round', mult: 0.8, opp: 2 },
      { id: 'r3', name: 'vs 3 Relaxtay players · one round', mult: 1, opp: 3 },
      { id: 'till', name: 'Draw until you can play · vs 3', mult: 1, opp: 3, till: true },
      { id: 'p100', name: 'vs Relaxtay · to 100 points', mult: 1.75, opp: 1, target: 100 },
      { id: 'p100x3', name: 'vs 3 Relaxtay players · to 100 points', mult: 2, opp: 3, target: 100 },
      { id: 'pp2', name: '2 players · pass and play · just for fun', mult: 0, noPoints: true, pp: true, players: 2 },
      { id: 'pp3', name: '3 players · pass and play · just for fun', mult: 0, noPoints: true, pp: true, players: 3 },
      { id: 'pp4', name: '4 players · pass and play · just for fun', mult: 0, noPoints: true, pp: true, players: 4 }] },
  { id: 'spades', name: 'Spades', like: null, cats: ['cards', 'classics'], pts: 100, tag: '4 players · you and a partner vs Relaxtay',
    blurb: 'You and your partner across the table play against Relaxtay 1 and 3. Bid how many tricks you will take, then play 13 tricks. Spades beat every other suit. Make your team’s bid for 10 points a trick; miss it and you lose them.',
    variants: [
      { id: 's200', name: 'To 200 points', mult: 1, target: 200 },
      { id: 's300', name: 'To 300 points', mult: 1.5, target: 300 },
      { id: 's500', name: 'To 500 points · long game', mult: 2.5, target: 500 },
      { id: 'easy', name: 'Easy Relaxtay · to 200', mult: 0.7, target: 200, level: 'easy' },
      { id: 'nonil', name: 'No Nil bids · to 200', mult: 1, target: 200, nil: false },
      { id: 'one', name: 'One hand · quick', mult: 0.3, one: true },{ id: 'friend', name: 'Play with friends · 2-4 devices · to 200', mult: 0, noPoints: true, target: 200, friend: true },   /* twodev-20261108 */
       
      { id: 'pp2', name: '2 players as partners vs Relaxtay · to 200 · just for fun', mult: 0, noPoints: true, target: 200, humans: 2 },
      { id: 'pp4', name: '4 players · two teams · to 200 · just for fun', mult: 0, noPoints: true, target: 200, humans: 4 }] },
  { id: 'fruitslice', name: 'Fruit Slice', like: 'Fruit slicing games', cats: ['kids', 'classics'], pts: 45, tag: 'Swipe to slice \u00b7 avoid the bombs',
    blurb: 'Melons, pineapples, coconuts and mangos fly up over the Relaxtay pool. Swipe across them to slice them, and slice 3 or more in one swipe for a combo. Don\u2019t let fruit fall, and never slice a bomb!',
    variants: [
      { id: 'classic', name: 'Classic \u00b7 slice 50 \u00b7 3 misses', mult: 1, mode: 'classic', goal: 50, lives: 3 },
      { id: 'kids', name: 'Kids \u00b7 no bombs \u00b7 slice 30', mult: 0.5, mode: 'kids', goal: 30, lives: 5, bombs: false },
      { id: 'big', name: 'Fruit party \u00b7 slice 100 \u00b7 3 misses', mult: 2, mode: 'classic', goal: 100, lives: 3 },
      { id: 'timed', name: '60-second rush \u00b7 score 60', mult: 1, mode: 'timed', time: 60, goal: 60 },
      { id: 'vs', name: 'vs Relaxtay \u00b7 beat 70 in 60 seconds', mult: 1.25, mode: 'vs', time: 60, rx: 70 },
      { id: 'two', name: '2 players \u00b7 45 seconds each \u00b7 just for fun', mult: 0, noPoints: true, mode: 'two', time: 45 }] },
  { id: 'bingo', name: 'Resort Bingo', like: 'Bingo', cats: ['party', 'kids', 'classics'], pts: 50, tag: 'Called out loud · TV + phones',
    blurb: 'Eyes down! The screen calls every number out loud. Daub your card and shout BINGO! first. Party mode: the TV calls, everyone plays on their own phone.',
    variants: [
      { id: 'line', name: 'Any line · vs 2 Relaxtay', mult: 1, diff: 'medium', pattern: 'line', opp: 2 },
      { id: 'kids', name: 'Kids · relaxed calls · vs 1 Relaxtay', mult: 0.5, diff: 'easy', pattern: 'line', opp: 1, kids: true, speed: 7 },
      { id: 'corners', name: 'Four corners · vs 2 Relaxtay', mult: 1, diff: 'medium', pattern: 'corners', opp: 2 },
      { id: 'x', name: 'Big X · vs 2 Relaxtay', mult: 1, diff: 'medium', pattern: 'x', opp: 2 },
      { id: 'two', name: 'Two cards · vs 3 Relaxtay', mult: 1.25, diff: 'hard', pattern: 'line', cards: 2, opp: 3 },
      { id: 'frame', name: 'Picture frame · vs 3 Relaxtay', mult: 1.5, diff: 'hard', pattern: 'frame', opp: 3 },
      { id: 'full', name: 'Full card · vs 3 Relaxtay', mult: 2, diff: 'hard', pattern: 'full', opp: 3, speed: 4.5 },
      { id: 'party', name: 'Party · TV calls, phones play', mult: 0, noPoints: true, friend: true }] },
  { id: 'forehead', name: 'Forehead Guess', like: 'Charades', cats: ['party', 'kids', 'word'], pts: 0, tag: 'Phone on your forehead · tilt to play',
    blurb: 'Hold the phone on your forehead. Your friends act it out or describe it, you guess. Tilt down when you get it, tilt up to pass. Most words wins.',
    variants: [
      { id: 'animals', name: 'Animals', mult: 0, noPoints: true, pp: true, deck: 'animals' },
      { id: 'movies', name: 'At the movies', mult: 0, noPoints: true, pp: true, deck: 'movies' },
      { id: 'resort', name: 'Resort life', mult: 0, noPoints: true, pp: true, deck: 'resort' },
      { id: 'food', name: 'Food', mult: 0, noPoints: true, pp: true, deck: 'food' },
      { id: 'actions', name: 'Act it out', mult: 0, noPoints: true, pp: true, deck: 'actions' },
      { id: 'kids', name: 'Little ones (easy words)', mult: 0, noPoints: true, pp: true, deck: 'kids' },
      { id: 'mix', name: 'Mix of everything', mult: 0, noPoints: true, pp: true, deck: 'mix' }, { id: 'friend', name: 'Play with a friend · 2-4 devices', mult: 0, noPoints: true, friend: true },   /* twodev3-forehead-20261109 */
       ] },
  { id: 'cats', name: 'Categories', like: 'Letter categories word game', cats: ['party', 'word'], pts: 50, tag: 'One letter · a list · beat the clock',
    blurb: 'Roll a letter, then name an animal, a food, a city and more that start with it before time runs out. Same answer as someone else? No point. Race Relaxtay, or play with everyone on the TV.',
    variants: [
      { id: 'medium', name: 'vs Relaxtay · 10 categories', mult: 1, diff: 'medium', n: 10, secs: 150, ai: 0.55, rounds: 2 },
      { id: 'easy', name: 'vs Relaxtay · kids · 8 categories', mult: 0.5, diff: 'easy', n: 8, secs: 180, ai: 0.3, rounds: 2, kids: true },
      { id: 'quick', name: 'vs Relaxtay · quick · 1 round', mult: 0.5, diff: 'easy', n: 8, secs: 90, ai: 0.45, rounds: 1 },
      { id: 'hard', name: 'vs Relaxtay · hard · 12 categories', mult: 1.5, diff: 'hard', n: 12, secs: 120, ai: 0.8, rounds: 2 },
      { id: 'tv', name: 'On the TV · pen and paper', mult: 0, noPoints: true, pp: true, tv: true },
      { id: 'party', name: 'Party · everyone on phones', mult: 0, noPoints: true, friend: true }] },
  { id: 'wyr', name: 'Would You Rather', like: null, cats: ['party', 'kids'], pts: 0, tag: 'Family-friendly cards · TV + phones',
    blurb: 'Pool all day or hot tub all day? Read the card, everyone picks, then see how the room split and argue about it. Party mode: everyone votes on their own phone.',
    variants: [
      { id: 'family', name: 'Family', mult: 0, noPoints: true, pp: true, deck: 'family' },
      { id: 'resort', name: 'Resort life', mult: 0, noPoints: true, pp: true, deck: 'resort' },
      { id: 'silly', name: 'Silly', mult: 0, noPoints: true, pp: true, deck: 'silly' },
      { id: 'food', name: 'Food', mult: 0, noPoints: true, pp: true, deck: 'food' },
      { id: 'kids', name: 'Little ones', mult: 0, noPoints: true, pp: true, deck: 'kids' },
      { id: 'deep', name: 'Big thinkers', mult: 0, noPoints: true, pp: true, deck: 'deep' },
      { id: 'mix', name: 'Mix of everything', mult: 0, noPoints: true, pp: true, deck: 'mix' },
      { id: 'party', name: 'Party · everyone votes on phones', mult: 0, noPoints: true, friend: true }] },
  { id: 'roadhop', name: 'Road Hop', like: 'Road crossing games', cats: ['kids', 'classics'], pts: 50, tag: 'Hop to the beach \u00b7 vs Relaxtay',
    blurb: 'Help the Relaxtay duck hop across the resort: dodge the golf carts and shuttle vans, ride the pool floats over the lazy river, grab the gold keys, and reach Relaxtay Beach.',
    variants: [
      { id: 'kids', name: 'Kids \u00b7 slow \u00b7 25 rows \u00b7 5 lives', mult: 0.5, mode: 'normal', rows: 25, speed: 0.7, lives: 5 },
      { id: 'easy', name: 'Easy \u00b7 40 rows', mult: 0.75, mode: 'normal', rows: 40, speed: 0.8, lives: 3 },
      { id: 'medium', name: 'Medium \u00b7 60 rows', mult: 1.25, mode: 'normal', rows: 60, speed: 1, lives: 3 },
      { id: 'hard', name: 'Hard \u00b7 80 rows \u00b7 busy roads', mult: 2, mode: 'normal', rows: 80, speed: 1.2, lives: 3 },
      { id: 'vs', name: 'Race vs Relaxtay \u00b7 40 rows', mult: 1, mode: 'vs', rows: 40, speed: 0.9, lives: 3, ai: 'normal' },
      { id: 'vshard', name: 'Race vs Relaxtay \u00b7 hard \u00b7 50 rows', mult: 1.75, mode: 'vs', rows: 50, speed: 1, lives: 3, ai: 'hard' },
      { id: 'two', name: '2 players \u00b7 take turns \u00b7 just for fun', mult: 0, noPoints: true, mode: 'two', rows: 40, speed: 0.9, lives: 3 }] },
  { id: 'turnover', name: 'Turnover Rush', like: 'Cleaning rush games', cats: ['kids', 'puzzle'], pts: 50, tag: 'Clean before the guests \u00b7 vs Relaxtay',
    blurb: 'New guests check in soon! Tap every mess to clean the rental room by room: scrub spills, make the bed, scoop leaves out of the pool, but leave the KEEP welcome gifts alone.',
    variants: [
      { id: 'kids', name: 'Kids \u00b7 3 rooms \u00b7 no traps', mult: 0.5, mode: 'normal', rooms: 3, time: 75, per: 5, decoys: 0 },
      { id: 'easy', name: 'Easy \u00b7 4 rooms', mult: 0.75, mode: 'normal', rooms: 4, time: 60, per: 6, decoys: 1 },
      { id: 'medium', name: 'Medium \u00b7 5 rooms', mult: 1.25, mode: 'normal', rooms: 5, time: 55, per: 7, decoys: 2 },
      { id: 'hard', name: 'Hard \u00b7 6 rooms \u00b7 messes keep coming', mult: 2, mode: 'normal', rooms: 6, time: 60, per: 8, decoys: 3, respawn: true },
      { id: 'vs', name: 'Race the Relaxtay crew', mult: 1, mode: 'vs', rooms: 4, time: 75, per: 6, decoys: 1, crew: 0.9 },
      { id: 'vshard', name: 'Race the Relaxtay crew \u00b7 hard', mult: 1.75, mode: 'vs', rooms: 5, time: 90, per: 7, decoys: 2, crew: 1.4 },
      { id: 'two', name: '2 players \u00b7 side by side \u00b7 just for fun', mult: 0, noPoints: true, mode: 'two', rooms: 4, time: 75, per: 6, decoys: 1 }] },
  { id: 'tycoon', name: 'Rental Tycoon', like: 'Business tycoon games', cats: ['strategy', 'kids'], pts: 60, tag: 'Run your own rentals \u00b7 vs Relaxtay',
    blurb: 'Start with one beach cottage and grow a vacation rental business day by day: set fair prices, clean between guests, fix surprise leaks, buy upgrades and new homes. Play money only. Saves after every day.',
    variants: [
      { id: 'kids', name: 'Kids \u00b7 $2,100 net worth in 15 days', mult: 0.5, mode: 'solo', days: 15, goal: { worth: 2100 } },
      { id: 'easy', name: 'Easy \u00b7 $2,800 in 20 days', mult: 0.75, mode: 'solo', days: 20, goal: { worth: 2800 } },
      { id: 'medium', name: 'Medium \u00b7 2 homes + $3,300 in 25 days', mult: 1.25, mode: 'solo', days: 25, goal: { worth: 3300, homes: 2 } },
      { id: 'hard', name: 'Hard \u00b7 3 homes + $4,800 in 30 days', mult: 2, mode: 'solo', days: 30, goal: { worth: 4800, homes: 3 } },
      { id: 'vs', name: 'vs Relaxtay \u00b7 20 days', mult: 1, mode: 'vs', days: 20, ai: 'normal' },
      { id: 'vshard', name: 'vs Relaxtay \u00b7 hard \u00b7 25 days', mult: 1.75, mode: 'vs', days: 25, ai: 'hard' },
      { id: 'two', name: '2 players \u00b7 take turns \u00b7 just for fun', mult: 0, noPoints: true, mode: 'two', days: 15 }, { id: 'friend', name: 'Play with a friend · 2-4 devices', mult: 0, noPoints: true, friend: true },   /* twodev3-tycoon-20261109 */
       ] },
// == NEW GAMES WAVE (2026-11-27) == 28 new games, built in-house with original Relaxtay styling.
{ id: 'pipes', name: 'Pool Pipes', emoji: '🚿', pts: 40, cats: ['puzzle', 'kids'], tag: 'Rotate the pipes', short: 'Rotate pipe tiles until the water runs from the pool to the slide. 20 levels, from wading pool to waterpark.', variants: _lv(20) },
{ id: 'sokoban', name: 'Luggage Cart', emoji: '🛎️', pts: 45, cats: ['puzzle'], tag: 'Push every bag home', short: 'Push each suitcase onto its mark. Plan ahead, carts cannot be pulled. 20 levels.', variants: _lv(20) },
{ id: 'flowriver', name: 'Lazy River', emoji: '🛟', pts: 45, cats: ['puzzle'], tag: 'Join every pair', short: 'Connect matching pairs with flowing paths that fill the whole board without crossing. 20 levels.', variants: _lv(20) },
{ id: 'oneline', name: 'One Stroke', emoji: '✍️', pts: 40, cats: ['puzzle', 'kids'], tag: 'One unbroken line', short: 'Trace the whole shape without lifting your finger or retracing a line. 15 tricky shapes.', variants: _lv(15) },
{ id: 'maze', name: 'Maze Dash', emoji: '🌴', pts: 40, cats: ['puzzle', 'kids'], tag: 'Find the exit', short: 'Swipe your way through a fresh maze every time. Six sizes, from kids to expert.', variants: [
  { id: 'kids', name: 'Kids', key: 'kids', mult: .5 }, { id: 'easy', name: 'Easy', key: 'easy', mult: .75 },
  { id: 'medium', name: 'Medium', key: 'medium', mult: 1 }, { id: 'hard', name: 'Hard', key: 'hard', mult: 1.5 },
  { id: 'expert', name: 'Expert', key: 'expert', mult: 2 }, { id: 'timed', name: 'Timed', key: 'timed', mult: 1.5 }] },
{ id: 'watersort', name: 'Sunset Sort', emoji: '🍹', pts: 40, cats: ['puzzle'], tag: 'Sort every drink', short: 'Pour the colorful layers between glasses until every glass holds a single color. 20 levels, all proven solvable.', variants: _lv(20) },
{ id: 'woodblocks', name: 'Driftwood', emoji: '🪵', pts: 45, cats: ['puzzle', 'strategy'], tag: '9x9 woodoku', short: 'Place wooden shapes on the 9x9 dock, fill rows, columns and squares to clear them, and reach the score target.', variants: [
  { id: 'easy', name: 'Easy · 600 pts', target: 600, mult: .5, diff: 'easy' }, { id: 'medium', name: 'Medium · 1,200 pts', target: 1200, mult: 1, diff: 'medium' },
  { id: 'hard', name: 'Hard · 2,000 pts', target: 2000, mult: 1.75, diff: 'hard' }, { id: 'expert', name: 'Expert · 4,000 pts', target: 4000, mult: 2.5, diff: 'expert' }] },
{ id: 'gatecode', name: 'Gate Code', emoji: '🔐', pts: 45, cats: ['puzzle', 'classics'], tag: 'Crack the code', short: 'Deduce the villa gate code from the dots: right color, right spot. The classic code-breaking game.', variants: [
  { id: 'easy', name: 'Easy', pegs: 4, colors: 6, tries: 10, repeats: false, mult: .5 }, { id: 'medium', name: 'Medium', pegs: 4, colors: 6, tries: 10, repeats: true, mult: 1 },
  { id: 'hard', name: 'Hard', pegs: 5, colors: 7, tries: 12, repeats: true, mult: 2 }] },
{ id: 'hotcold', name: 'Hot & Cold', emoji: '🌡️', pts: 20, cats: ['kids', 'little'], tag: 'Warmer, warmer...', short: 'Guess the secret number. The hint says warmer or colder. Find it before your tries run out.', variants: [
  { id: 'easy', name: '1-50', max: 50, tries: 8, mult: .5 }, { id: 'medium', name: '1-100', max: 100, tries: 7, mult: 1 },
  { id: 'hard', name: '1-500', max: 500, tries: 10, mult: 2 }, { id: 'expert', name: '1-1000', max: 1000, tries: 11, mult: 3 }] },
{ id: 'highlow', name: 'High Low', emoji: '🃏', pts: 30, cats: ['cards', 'kids'], tag: 'Higher or lower?', short: 'Call each card higher or lower and build a streak. One miss ends the run.', variants: [
  { id: 'easy', name: 'Streak of 5', streak: 5, mult: .5 }, { id: 'medium', name: 'Streak of 8', streak: 8, mult: 1 }, { id: 'hard', name: 'Streak of 12', streak: 12, mult: 2 }] },
{ id: 'pigdice', name: 'Roll & Hold', emoji: '🎲', pts: 40, cats: ['classics', 'strategy', 'kids'], tag: 'Risk it or bank it', short: 'Roll to build your turn total, hold to bank it. Roll a 1 and the turn is gone. First to the target wins.', variants: [
  { id: 'quick', name: 'Quick · 50', target: 50, smart: 0, mult: .5 }, { id: 'medium', name: 'Classic · 100', target: 100, smart: 1, mult: 1 },
  { id: 'hard', name: 'Expert · 150', target: 150, smart: 2, mult: 1.75 }, { id: 'long', name: 'Marathon · 200', target: 200, smart: 1, mult: 1.5 }] },
{ id: 'rps', name: 'Rock Paper Splash', emoji: '🌊', pts: 20, cats: ['kids', 'little'], tag: 'Best of the beach', short: 'Rock, paper, splash. Outguess the cabana champ in a best-of duel.', variants: [
  { id: 'easy', name: 'First to 2', to: 2, mult: .5 }, { id: 'medium', name: 'First to 3', to: 3, mult: 1 }, { id: 'hard', name: 'Mind reader · first to 5', to: 5, smart: true, mult: 2 }] },
{ id: 'lastshell', name: 'Last Shell', emoji: '🐚', pts: 40, cats: ['strategy', 'classics'], tag: 'Ancient shell game', short: 'Take 1-3 shells from any row. Whoever takes the last shell loses. A classic of pure strategy.', variants: [
  { id: 'easy', name: 'Easy', level: 'easy', misere: true, mult: .5 }, { id: 'medium', name: 'Medium', level: 'medium', misere: true, mult: 1 },
  { id: 'hard', name: 'Hard', level: 'hard', misere: true, mult: 2 }, { id: 'classic', name: 'Last shell wins', level: 'medium', misere: false, mult: 1.5 }] },
{ id: 'stroop', name: 'True Color', emoji: '🎨', pts: 30, cats: ['puzzle', 'kids'], tag: 'Trick your brain', short: 'The word says one color, the ink is another. Tap the ink color, fast, before time runs out.', variants: [
  { id: 'easy', name: 'Easy', rounds: 10, ms: 5000, mult: .5 }, { id: 'medium', name: 'Medium', rounds: 12, ms: 4000, mult: 1 }, { id: 'hard', name: 'Hard', rounds: 14, ms: 3000, mult: 2 }] },
{ id: 'mathsplash', name: 'Math Splash', emoji: '➕', pts: 30, cats: ['puzzle', 'kids'], tag: 'Quick-fire sums', short: 'Answer as many sums as you can. Reach the target before the timer splashes out.', variants: [
  { id: 'kids', name: 'Kids · adding', target: 8, max: 10, ops: ['+'], mult: .4 }, { id: 'easy', name: 'Easy', target: 10, max: 20, ops: ['+', '-'], mult: .75 },
  { id: 'medium', name: 'Medium', target: 12, max: 30, ops: ['+', '-', '×'], mult: 1 }, { id: 'hard', name: 'Hard', target: 14, max: 50, ops: ['+', '-', '×', '÷'], mult: 1.75 }] },
{ id: 'patternplay', name: 'Pattern Play', emoji: '🔢', pts: 35, cats: ['puzzle', 'kids'], tag: 'What comes next?', short: 'Spot the rule in each number sequence and pick what comes next. 8 rounds, 6 to win.', variants: [
  { id: 'easy', name: 'Easy', hard: 0, mult: .5 }, { id: 'medium', name: 'Medium', hard: 0, mult: 1 }, { id: 'hard', name: 'Hard', hard: 1, mult: 2 }] },
{ id: 'beachwords', name: 'Beach Words', emoji: '🏖️', pts: 30, cats: ['word', 'kids'], tag: 'Guess the word', short: 'Guess the hidden beach word one letter at a time, before the parasol blows away.', variants: [
  { id: 'beach', name: 'Beach', list: 'beach', mult: 1 }, { id: 'resort', name: 'Resort', list: 'resort', mult: 1 }, { id: 'food', name: 'Food', list: 'food', mult: 1 },
  { id: 'animals', name: 'Animals', list: 'animals', mult: 1 }, { id: 'mix', name: 'Everything', list: 'mix', mult: 1.25 }] },
{ id: 'scramble', name: 'Word Scramble', emoji: '🔤', pts: 30, cats: ['word', 'kids'], tag: 'Unmix the letters', short: 'Unscramble as many words as you can before time runs out. Reach the target to win.', variants: [
  { id: 'easy', name: 'Easy · short words', target: 6, secs: 120, len: 'short', mult: .5 }, { id: 'medium', name: 'Medium', target: 8, secs: 90, mult: 1 },
  { id: 'hard', name: 'Hard · long words', target: 10, secs: 75, len: 'long', mult: 2 }] },
{ id: 'emojiquiz', name: 'Emoji Riddles', emoji: '🤔', pts: 30, cats: ['word', 'kids', 'party'], tag: 'Decode the emojis', short: 'Each set of emojis hides a word or phrase. Decode 7 of 10 to win.', variants: [
  { id: 'classic', name: 'Classic', mult: 1 }, { id: 'kids', name: 'Kids', mult: .5 }] },
{ id: 'geoquiz', name: 'World Explorer', emoji: '🌍', pts: 35, cats: ['word', 'classics', 'kids'], tag: 'Flags & capitals', short: 'Name the country from its flag, or the capital of each country. 8 rounds, 6 to win.', variants: [
  { id: 'flags', name: 'Flags', mode: 'flags', mult: 1 }, { id: 'capitals', name: 'Capitals', mode: 'capitals', mult: 1 }] },
{ id: 'oddone', name: 'Odd One Out', emoji: '🔍', pts: 30, cats: ['puzzle', 'kids', 'little'], tag: 'Spot the odd tile', short: 'One tile is a slightly different shade. Spot it, board after board, while it gets harder.', variants: [
  { id: 'easy', name: 'Easy', boards: 8, mult: .5 }, { id: 'medium', name: 'Medium', boards: 12, mult: 1 }, { id: 'hard', name: 'Hard', boards: 15, mult: 2 }] },
{ id: 'shadowmatch', name: 'Shadow Match', emoji: '👤', pts: 20, cats: ['little', 'kids'], tag: 'Match the shadow', short: 'Which picture casts this shadow? Ten rounds of sunny silhouettes.', variants: [
  { id: 'classic', name: 'Classic', mult: 1 }, { id: 'quick', name: 'Quick', mult: .75 }] },
{ id: 'counting', name: 'Counting Cove', emoji: '🔢', pts: 20, cats: ['little', 'kids'], tag: 'How many do you see?', short: 'Count the shells, crabs and starfish on the sand. Ten rounds, seven to win.', variants: [
  { id: 'easy', name: 'Easy', mult: .5 }, { id: 'mixed', name: 'Mixed', mix: true, mult: 1 }] },
{ id: 'lightningtap', name: 'Lightning Tap', emoji: '⚡', pts: 25, cats: ['kids'], tag: 'Faster than the flash', short: 'Wait for green, then tap as fast as you can. Beat the average target over 5 rounds.', variants: [
  { id: 'easy', name: 'Easy · 450ms', avg: 450, mult: .5 }, { id: 'medium', name: 'Medium · 400ms', avg: 400, mult: 1 }, { id: 'hard', name: 'Hard · 340ms', avg: 340, mult: 2 }] },
{ id: 'targettap', name: 'Target Tap', emoji: '🎯', pts: 30, cats: ['kids', 'shooting'], tag: 'Tap them before they shrink', short: 'Targets pop up and shrink. Tap them before they vanish and hit the goal.', variants: [
  { id: 'easy', name: 'Easy', target: 15, life: 1800, mult: .5 }, { id: 'medium', name: 'Medium', target: 20, life: 1500, mult: 1 }, { id: 'hard', name: 'Hard', target: 26, life: 1200, mult: 2 }] },
{ id: 'crabtap', name: 'Crab Tap', emoji: '🦀', pts: 30, cats: ['kids'], tag: 'Whack the crabs', short: 'Crabs pop out of the sand holes. Tap them before they duck back down. Watch out for shells.', variants: [
  { id: 'easy', name: 'Easy', target: 18, up: 1400, mult: .5 }, { id: 'medium', name: 'Medium', target: 25, up: 1100, mult: 1 }, { id: 'hard', name: 'Hard', target: 32, up: 850, mult: 2 }] },
{ id: 'keepup', name: 'Keep It Up', emoji: '🏐', pts: 30, cats: ['ball', 'kids'], tag: 'Off the sand!', short: 'Tap the beach ball to keep it in the air. Reach the tap target without a single drop.', variants: [
  { id: 'easy', name: 'Easy · 15 taps', taps: 15, r: 36, mult: .5 }, { id: 'medium', name: 'Medium · 25 taps', taps: 25, r: 30, mult: 1 },
  { id: 'hard', name: 'Hard · 40 taps, wind', taps: 40, r: 24, wind: 2, mult: 2 }] },
{ id: 'speedtype', name: 'Speed Type', emoji: '⌨️', pts: 35, cats: ['word', 'kids'], tag: 'Type the postcard', short: 'Type three postcard lines exactly, as fast as you can, and beat the words-per-minute target.', variants: [
  { id: 'easy', name: 'Easy · 20 wpm', wpm: 20, mult: .5 }, { id: 'medium', name: 'Medium · 30 wpm', wpm: 30, mult: 1 },
  { id: 'hard', name: 'Hard · 40 wpm', wpm: 40, mult: 1.75 }, { id: 'expert', name: 'Expert · 50 wpm', wpm: 50, mult: 2.5 }] },
// == NEW GAMES WAVE 2 (2026-11-27, batch 2) == 18 more in-house games.
{ id: 'seagull', name: 'Seagull Glide', emoji: '🕊️', pts: 40, cats: ['kids'], tag: 'Glide between the posts', short: 'Tap to flap and glide between the pier posts. Clear the target without touching wood or water.', variants: [
  { id: 'easy', name: 'Easy · 8 posts', target: 8, gap: 170, speed: 130, mult: .5 }, { id: 'medium', name: 'Medium · 12 posts', target: 12, gap: 150, speed: 150, mult: 1 },
  { id: 'hard', name: 'Hard · 18 posts', target: 18, gap: 135, speed: 170, mult: 2 }] },
{ id: 'towertap', name: 'Tower Tap', emoji: '🏗️', pts: 40, cats: ['kids'], tag: 'Stack to the sky', short: 'Drop each swinging floor onto the tower. The overhang slices off, so sloppy drops shrink the next floor.', variants: [
  { id: 'easy', name: 'Easy · 8 floors', floors: 8, speed: 110, mult: .5 }, { id: 'medium', name: 'Medium · 12 floors', floors: 12, speed: 130, mult: 1 },
  { id: 'hard', name: 'Hard · 18 floors', floors: 18, speed: 155, mult: 2 }] },
{ id: 'zigzag', name: 'Zigzag Tide', emoji: '↯', pts: 35, cats: ['kids'], tag: 'Turn at every corner', short: 'A beach ball rolls a zigzag boardwalk. Tap to turn at each corner and stay on the planks.', variants: [
  { id: 'easy', name: 'Easy · 15 corners', target: 15, speed: 105, mult: .5 }, { id: 'medium', name: 'Medium · 25 corners', target: 25, speed: 120, mult: 1 },
  { id: 'hard', name: 'Hard · 40 corners', target: 40, speed: 140, mult: 2 }] },
{ id: 'orbithop', name: 'Orbit Hop', emoji: '🪐', pts: 40, cats: ['kids'], tag: 'Leap pearl to pearl', short: 'Your shell orbits a pearl. Tap to leap to the next pearl\'s orbit; miss and you drift into the lagoon.', variants: [
  { id: 'easy', name: 'Easy · 8 hops', hops: 8, rot: 1.3, mult: .5 }, { id: 'medium', name: 'Medium · 12 hops', hops: 12, rot: 1.6, mult: 1 },
  { id: 'hard', name: 'Hard · 18 hops', hops: 18, rot: 2, mult: 2 }] },
{ id: 'treasurehook', name: 'Treasure Hook', emoji: '⚓', pts: 40, cats: ['kids'], tag: 'Haul up the loot', short: 'Tap to drop the swinging hook and haul up treasure before time runs out. Heavy chests rise slowly.', variants: [
  { id: 'easy', name: 'Easy · $200', target: 200, secs: 70, mult: .5 }, { id: 'medium', name: 'Medium · $250', target: 250, secs: 60, mult: 1 },
  { id: 'hard', name: 'Hard · $350', target: 350, secs: 55, mult: 2 }] },
{ id: 'wheelstop', name: 'Wheel Stop', emoji: '🎡', pts: 35, cats: ['kids', 'party'], tag: 'Stop it on gold', short: 'The boardwalk wheel spins faster each round. Tap to stop the pointer inside the golden slice.', variants: [
  { id: 'easy', name: 'Easy · 6 rounds', rounds: 6, slice: .32, mult: .5 }, { id: 'medium', name: 'Medium · 8 rounds', rounds: 8, slice: .28, mult: 1 },
  { id: 'hard', name: 'Hard · 12 rounds', rounds: 12, slice: .22, mult: 2 }] },
{ id: 'perfectpour', name: 'Perfect Pour', emoji: '🍹', pts: 35, cats: ['kids'], tag: 'Stop at the line', short: 'Hold to pour the smoothie, release exactly at the fill line. The tolerance shrinks every round.', variants: [
  { id: 'easy', name: 'Easy · 5 pours', rounds: 5, tol: .12, mult: .5 }, { id: 'medium', name: 'Medium · 6 pours', rounds: 6, tol: .1, mult: 1 },
  { id: 'hard', name: 'Hard · 8 pours', rounds: 8, tol: .08, mult: 2 }] },
{ id: 'suncatcher', name: 'Sun Catcher', emoji: '⛱️', pts: 35, cats: ['kids'], tag: 'Catch the rays', short: 'Slide the umbrella to catch falling sun rays. Dodge the crabs; three escaped rays ends the day.', variants: [
  { id: 'easy', name: 'Easy · 15 rays', target: 15, speed: .85, mult: .5 }, { id: 'medium', name: 'Medium · 20 rays', target: 20, speed: 1, mult: 1 },
  { id: 'hard', name: 'Hard · 30 rays', target: 30, speed: 1.2, mult: 2 }] },
{ id: 'skyhop', name: 'Sky Hop', emoji: '☁️', pts: 40, cats: ['kids'], tag: 'Bounce to the sunset', short: 'Bounce cloud to cloud into the sunset. Hold left or right to steer; miss a cloud and you fall.', variants: [
  { id: 'easy', name: 'Easy · 25 clouds', height: 25, gap: 70, mult: .5 }, { id: 'medium', name: 'Medium · 40 clouds', height: 40, gap: 78, mult: 1 },
  { id: 'hard', name: 'Hard · 60 clouds', height: 60, gap: 88, mult: 2 }] },
{ id: 'skeeball', name: 'Skee-Ball Pier', emoji: '🎪', pts: 40, cats: ['kids', 'shooting'], tag: 'Roll for the rings', short: 'Swipe up the ramp to roll into the rings. The little middle ring is worth 100.', variants: [
  { id: 'easy', name: 'Easy · 100 in 6', target: 100, balls: 6, mult: .5 }, { id: 'medium', name: 'Medium · 120 in 6', target: 120, balls: 6, mult: 1 },
  { id: 'hard', name: 'Hard · 160 in 5', target: 160, balls: 5, mult: 2 }] },
{ id: 'darts', name: 'Boardwalk Darts', emoji: '🎯', pts: 40, cats: ['kids', 'shooting'], tag: 'Hit the bullseye', short: 'The crosshair wobbles around the board. Tap to throw; bullseye is 50. Reach the target with your darts.', variants: [
  { id: 'easy', name: 'Easy · 80 in 5', target: 80, darts: 5, wobble: .8, mult: .5 }, { id: 'medium', name: 'Medium · 100 in 5', target: 100, darts: 5, wobble: 1, mult: 1 },
  { id: 'hard', name: 'Hard · 120 in 4', target: 120, darts: 4, wobble: 1.3, mult: 2 }] },
{ id: 'umbrellaspin', name: 'Umbrella Spin', emoji: '🌂', pts: 35, cats: ['kids'], tag: 'Drop through the gate', short: 'The beach umbrella spins with a ball on top. Tap to drop it through the green gate on the rim.', variants: [
  { id: 'easy', name: 'Easy · 5 rounds', rounds: 5, speed: 1.1, mult: .5 }, { id: 'medium', name: 'Medium · 7 rounds', rounds: 7, speed: 1.4, mult: 1 },
  { id: 'hard', name: 'Hard · 10 rounds', rounds: 10, speed: 1.8, mult: 2 }] },
{ id: 'tileswap', name: 'Tile Swap Postcard', emoji: '🏞️', pts: 30, cats: ['puzzle', 'kids'], tag: 'Rebuild the postcard', short: 'A beach postcard is cut into tiles and shuffled. Swap pairs of tiles until the picture is whole.', variants: [
  { id: 'easy', name: 'Easy · 3x3', n: 3, mult: .5 }, { id: 'medium', name: 'Medium · 4x4', n: 4, mult: 1 }, { id: 'hard', name: 'Hard · 5x5', n: 5, mult: 2 }] },
{ id: 'tracer', name: 'Little Tracer', emoji: '✏️', pts: 15, cats: ['little', 'kids'], tag: 'Trace the shape', short: 'Start on the star and trace the big shape dot to dot. Made for the smallest swimmers.', variants: [
  { id: 'circle', name: 'Circle', shape: 'circle', mult: .5 }, { id: 'square', name: 'Square', shape: 'square', mult: .5 },
  { id: 'triangle', name: 'Triangle', shape: 'triangle', mult: .5 }, { id: 'star', name: 'Star', shape: 'star', mult: .75 }, { id: 'heart', name: 'Heart', shape: 'heart', mult: .75 }] },
{ id: 'make24', name: 'Make 24', emoji: '🧮', pts: 45, cats: ['puzzle'], tag: 'Four numbers, one goal', short: 'Combine four numbers with + - × ÷ to make exactly 24. Solve 3 of 5 rounds before the clock runs out.', variants: [
  { id: 'easy', name: 'Easy · 120s', secs: 120, mult: .75 }, { id: 'medium', name: 'Medium · 90s', secs: 90, mult: 1 }, { id: 'hard', name: 'Hard · 60s', secs: 60, mult: 2 }] },
{ id: 'wordchain', name: 'Word Chain', emoji: '⛓️', pts: 35, cats: ['word'], tag: 'Last letter, first letter', short: 'Name a word that starts with the last letter of the one before. Each word resets the clock. Chain the target.', variants: [
  { id: 'easy', name: 'Easy · chain 8', chain: 8, secs: 20, mult: .5 }, { id: 'medium', name: 'Medium · chain 10', chain: 10, secs: 15, mult: 1 },
  { id: 'hard', name: 'Hard · chain 14', chain: 14, secs: 12, mult: 2 }] },
{ id: 'shellcount', name: 'Shell Count', emoji: '🐚', pts: 45, cats: ['strategy', 'classics', 'board'], tag: 'The beach mancala', short: 'Sow shells around the hollows, land in your chest for free turns, capture from empty hollows. Most shells wins.', variants: [
  { id: 'easy', name: 'Easy resort', stones: 4, ai: 0, mult: .5 }, { id: 'medium', name: 'Medium resort', stones: 4, ai: 1, mult: 1 },
  { id: 'hard', name: 'Sharp resort', stones: 5, ai: 2, mult: 2 }] },
{ id: 'megattt', name: 'Mega Tic-Tac-Toe', emoji: '❌', pts: 45, cats: ['strategy', 'board', 'kids'], tag: 'Nine boards in one', short: 'Nine little boards make one big board. Where you play sends the resort there next. Three little boards in a row wins.', variants: [
  { id: 'easy', name: 'Easy', smart: 0, mult: .5 }, { id: 'medium', name: 'Medium', smart: 1, mult: 1 }] },
// == NEW GAMES WAVE 3 (2026-11-27, batch 3) == 6 more in-house games, taking the update past 50.
{ id: 'simonshells', name: 'Simon Shells', emoji: '🐚', pts: 35, cats: ['puzzle', 'kids'], tag: 'Repeat the pattern', short: 'The shells glow in a pattern. Watch, then tap them back in order. The pattern grows every round.', variants: [
  { id: 'easy', name: 'Easy · chain 6', len: 6, mult: .5 }, { id: 'medium', name: 'Medium · chain 8', len: 8, mult: 1 }, { id: 'hard', name: 'Hard · chain 12', len: 12, mult: 2 }] },
{ id: 'balloonpop', name: 'Balloon Pop', emoji: '🎈', pts: 30, cats: ['kids', 'little'], tag: 'Pop them all', short: 'Balloons drift up over the boardwalk. Pop the target before too many escape. Gold counts triple, crabs cost a heart.', variants: [
  { id: 'easy', name: 'Easy · 15', target: 15, speed: .85, mult: .5 }, { id: 'medium', name: 'Medium · 20', target: 20, speed: 1, mult: 1 },
  { id: 'hard', name: 'Hard · 28', target: 28, speed: 1.25, mult: 2 }] },
{ id: 'tidematch', name: 'Tide Match', emoji: '🃏', pts: 35, cats: ['kids', 'puzzle'], tag: 'Same as the last one?', short: 'Beach cards wash in one at a time. Call Match or Different before the card washes away. Three wrong ends it.', variants: [
  { id: 'easy', name: 'Easy · slow tide', score: 10, ms: 1900, mult: .5 }, { id: 'medium', name: 'Medium', score: 12, ms: 1500, mult: 1 },
  { id: 'hard', name: 'Hard · fast tide', score: 15, ms: 1100, mult: 2 }] },
{ id: 'hopscotch', name: 'Hopscotch', emoji: '🔢', pts: 25, cats: ['kids', 'little'], tag: 'Hop 1, 2, 3...', short: 'Chalk numbers are scattered on the promenade. Hop them in order before the clock runs out. Wrong hops cost time.', variants: [
  { id: 'easy', name: 'Easy · to 8', n: 8, secs: 35, mult: .5 }, { id: 'medium', name: 'Medium · to 10', n: 10, secs: 30, mult: 1 },
  { id: 'hard', name: 'Hard · to 16', n: 16, secs: 40, mult: 2 }] },
{ id: 'kiteflight', name: 'Kite Flight', emoji: '🪁', pts: 40, cats: ['kids'], tag: 'Thread the palms', short: 'Hold to climb, release to dip. Thread the kite between the palm trees to the target.', variants: [
  { id: 'easy', name: 'Easy · 8 palms', target: 8, gap: 180, speed: 120, mult: .5 }, { id: 'medium', name: 'Medium · 12 palms', target: 12, gap: 160, speed: 140, mult: 1 },
  { id: 'hard', name: 'Hard · 18 palms', target: 18, gap: 145, speed: 160, mult: 2 }] },
{ id: 'colormix', name: 'Color Mixer', emoji: '🎨', pts: 20, cats: ['little', 'kids'], tag: 'Mix the towel color', short: 'The paint cart stocks red, yellow and blue. Pick the two that mix into the towel color. 8 rounds, 6 to win.', variants: [
  { id: 'classic', name: 'Classic', mult: 1 }, { id: 'kids', name: 'Kids', mult: .5 }] },
];

export const gameById = id => GAMES.find(g => g.id === id);
export const variantOf = (g, vid) => g && g.variants.find(v => v.id === vid);
export const pointsFor = (g, v, perGame) => {
  if (!g || !v || v.noPoints) return 0;
  const base = perGame && perGame[g.id] != null ? +perGame[g.id] : g.pts;
  return Math.max(0, Math.round(base * (v.mult == null ? 1 : v.mult) / 5) * 5);
};
// Minimum seconds a real win takes (a simple guard against made-up wins).
export const MIN_SECONDS = { crush: 15, colorclash: 20, chess: 20, checkers: 20, solitaire: 40, sudoku: 30, tiles: 30, memory: 8, wordweave: 60, mahjong: 25, backgammon: 60, spellchase: 20, trivia: 25, flipside: 40, dots: 25, dominoes: 25, freecell: 45, fourup: 10, spider: 60, pyramid: 25, tilerummy: 60, bubblepop: 10, peaks: 20, seabattle: 30, shells: 25, golf: 20, sweeper: 10, nonogram: 8, wordhunt: 15, slide: 15, estates: 90, tictac: 5, dailyword: 20, lights: 4, guesshouse: 10, war: 15, noodle: 20, whichhouse: 10, stack: 30, gofish: 20, fivedice: 25, bounce: 25, minicross: 25, jigsaw: 15, hearts: 45, rally: 25, jetski: 20, hoops: 20, gin: 30, minigolf: 25, penalty: 20, slides: 8, billiards: 30, speedboat: 25, racehome: 20, starhop: 30, dunebuggy: 15, airhockey: 20, beachbike: 15, fiverow: 10, bowling: 25, splashgallery: 20, resortrun: 12, hidden: 20, stardefender: 30, tabletennis: 20, draw: 10, kart: 20, fishing: 30, clayshoot: 30, archery: 30, spotdiff: 15, beattap: 40, whoswho: 20, soccer: 40, magnetrings: 20, poker: 30, defense: 60, paintball: 25, cans: 30, pinball: 30, shapefit: 30, blocks: 5, buildhouse: 5, magtiles: 5, sandcastle: 5, bricks: 10, smallbricks: 10, parkout: 8, rugcars: 5, shapesort: 10, popplay: 10, piano: 10, trainset: 5, colorme: 10, stackrings: 10, music: 15, crayondraw: 10, pencildraw: 10, keyboard: 10, guitar: 10, drumkit: 10, xylophone: 10, steeldrum: 10, harp: 10, flute: 10, violin: 10, roadtrip: 25, morris: 30, snake: 20, poolkey: 40, blockdrop: 25, blackjack: 30, eights: 15, spades: 30, fruitslice: 20, bingo: 40, forehead: 20, cats: 45, wyr: 10, roadhop: 20, turnover: 20, tycoon: 10, pipes: 15, sokoban: 15, flowriver: 15, oneline: 8, maze: 10, watersort: 20, woodblocks: 30, gatecode: 20, hotcold: 10, highlow: 10, pigdice: 15, rps: 6, lastshell: 10, stroop: 15, mathsplash: 30, patternplay: 20, beachwords: 12, scramble: 30, emojiquiz: 15, geoquiz: 12, oddone: 12, shadowmatch: 8, counting: 10, lightningtap: 10, targettap: 20, crabtap: 20, keepup: 12, speedtype: 20, seagull: 8, towertap: 10, zigzag: 10, orbithop: 10, treasurehook: 15, wheelstop: 10, perfectpour: 12, suncatcher: 12, skyhop: 12, skeeball: 20, darts: 12, umbrellaspin: 10, tileswap: 15, tracer: 6, make24: 30, wordchain: 20, shellcount: 30, megattt: 30, simonshells: 10, balloonpop: 12, tidematch: 10, hopscotch: 15, kiteflight: 10, colormix: 10 };
// twodev2-race: "Race a friend" on 2-4 phones for 1-player games: everyone gets the same game (same seed), first to finish wins.
// race.js runs it inside the normal game; rooms-race.mjs times it. bases = the levels the host can pick.
const RACE = { hoops: [['shootout', 'kids', 'moving'], 'time'], penalty: [['targets', 'kids', 'pro'], 'time'], billiards: [['quick', 'clear'], 'time'], magnetrings: [['solo'], 'time'], beattap: [['dunes', 'lullaby', 'sunrise', 'rooftop'], 'score', 1], /* twodev2-race6 */ defense: [['kids', 'easy', 'medium', 'hard'], 'time'], /* twodev2-race4 */ rally: [['trial-oasis', 'trial-fantasy', 'trial-mirage'], 'finish'], kart: [['trial', 'trial-golden'], 'finish'], speedboat: [['trial', 'trial2'], 'finish'], jetski: [['easy', 'normal', 'fast', 'long'], 'time'], dunebuggy: [['easy', 'medium', 'hard'], 'time'], resortrun: [['easy', 'medium', 'hard'], 'time'], stardefender: [['quick', 'easy', 'medium'], 'time'], draw: [['kids', 'easy', 'medium', 'hard'], 'score', 1], /* twodev2-race3 */ trivia: [['mixed', 'relaxtay', 'travel', 'food', 'nature', 'movies', 'science', 'sports'], 'score', 1], spellchase: [['classic', 'sprint', 'big', 'kids'], 'score', 1], bowling: [['quick', 'full', 'kids'], 'score', 1], minigolf: [['front', 'kids', 'back', 'full'], 'low', 1], archery: [['practice'], 'score', 1], clayshoot: [['practice'], 'score', 1], cans: [['easy', 'medium', 'hard', 'quick'], 'score', 1], splashgallery: [['easy', 'medium', 'hard', 'kids'], 'score', 1], paintball: [['easy', 'medium', 'hard'], 'score', 1], pinball: [['easy', 'medium', 'hard'], 'score', 1], sudoku: [['easy', 'medium', 'hard', 'expert', 'mini'], 'time'], tiles: [['q4', 'g3', 'g4'], 'time'], sweeper: [['beginner', 'inter', 'expert', 'kids'], 'time'], slide: [['n3', 'n4', 'n5', 'p3', 'p4'], 'time'], lights: [['l1', 'l5', 'l10', 'l15', 'l20'], 'time'], nonogram: [['mini1', 'mini2', 'med1', 'med2', 'big1'], 'time'], minicross: [['m1', 'm2', 'm3', 'm4', 'b1', 'b2'], 'time'], mahjong: [['resort', 'pyramid', 'fortress', 'bridge', 'starfish', 'lagoon', 'cabana'], 'time'], jigsaw: [['p9', 'p16', 'p36', 'p64'], 'time'], spotdiff: [['easy', 'medium', 'hard'], 'time'], hidden: [['easy', 'medium', 'hard'], 'time'], parkout: [['beginner', 'easy', 'medium', 'hard'], 'time'], crush: [['l1', 'l5', 'l10', 'l20', 'l30'], 'time'], bubblepop: [['l1', 'l5', 'l10', 'l20'], 'time'], dailyword: [['p5', 'p6', 'vac', 'easy'], 'time'], guesshouse: [['easy', 'medium', 'hard', 'kids'], 'time'], wordhunt: [['beach', 'mountains', 'travel'], 'time'], solitaire: [['d1', 'd3'], 'time'], freecell: [['classic', 'relaxed'], 'time'], spider: [['s1', 's2'], 'time'], pyramid: [['classic', 'relaxed'], 'time'], peaks: [['classic', 'wrap'], 'time'], golf: [['classic', 'easy'], 'time'], snake: [['easy', 'classic', 'nowalls', 'maze', 'fast'], 'time'], blockdrop: [['kids', 'sprint', 'classic'], 'time'], stack: [['kids', 's20', 's40'], 'time'], fruitslice: [['kids', 'classic', 'big'], 'time'], roadhop: [['kids', 'easy', 'medium', 'hard'], 'time'], turnover: [['kids', 'easy', 'medium', 'hard'], 'time'], bounce: [['l1', 'l3', 'l5', 'l10'], 'time'], noodle: [['slow', 'normal', 'fast'], 'time'], shapefit: [['easy', 'medium', 'hard'], 'time'], whichhouse: [['easy', 'medium', 'hard'], 'time'] };
for (const g of GAMES) { const r = RACE[g.id]; if (r && !g.variants.some(v => v.id === 'race2')) g.variants.push({ id: 'race2', name: 'Race a friend · 2-4 phones', mult: 0, noPoints: true, friend: true, race: { bases: r[0].filter(id => g.variants.some(v => v.id === id)), rule: r[1], text: !!r[2] } }); }   /* twodev2-race2: score races, the score is read from the game's own result line */
// two-20261108: every game with a 2-or-more-player (noPoints, "players" in its name) variant is listed under the "2 players" chip.
for (const g of GAMES) { for (const v of g.variants) if (v.noPoints && /\bplayers\b/i.test(v.name)) v.pp = true; if (g.variants.some(v => v.pp) && !g.cats.includes('two')) g.cats.push('two'); }
// twodev-20261108: the "2 Phones" chip lists every game with a host/join variant (friend: true), so new ones appear by themselves
for (const g of GAMES) if (g.variants.some(v => v.friend) && !g.cats.includes('twodev')) g.cats.push('twodev');

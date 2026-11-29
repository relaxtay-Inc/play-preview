// Forehead Guess (ngc-20261108, Tab for Ushey): the charades-style party game. Hold the phone on your forehead, screen out;
// your friends act or describe the word, you guess. Tilt down = got it, tilt up = pass (or tap the buttons on an iPad / TV).
// One phone passed around the group; everyone gets a turn, the most words wins. Original word decks, no brand names.
const V = new URLSearchParams(import.meta.url.split('?')[1] || '').get('v') || '';
const KP = import('./partykit.js' + (V ? '?v=' + V : ''));
export const DECKS = {
  animals: { name: 'Animals', words: ['Elephant', 'Giraffe', 'Penguin', 'Kangaroo', 'Octopus', 'Flamingo', 'Crocodile', 'Monkey', 'Lion', 'Zebra', 'Dolphin', 'Shark', 'Turtle', 'Frog', 'Rabbit', 'Owl', 'Parrot', 'Snake', 'Camel', 'Horse', 'Cow', 'Pig', 'Chicken', 'Duck', 'Sheep', 'Goat', 'Bear', 'Panda', 'Koala', 'Sloth', 'Hippo', 'Rhino', 'Gorilla', 'Tiger', 'Cheetah', 'Wolf', 'Fox', 'Squirrel', 'Bat', 'Spider', 'Butterfly', 'Bee', 'Ladybug', 'Snail', 'Crab', 'Lobster', 'Seal', 'Walrus', 'Polar bear', 'Peacock', 'Eagle', 'Hummingbird', 'Woodpecker', 'Skunk', 'Raccoon', 'Hedgehog', 'Mouse', 'Hamster', 'Puppy', 'Kitten', 'Goldfish', 'Jellyfish', 'Starfish', 'Whale', 'Llama', 'Ostrich', 'Lizard', 'Chameleon', 'Moose', 'Deer', 'Beaver', 'Coyote', 'Roadrunner', 'Scorpion', 'Armadillo', 'Bison'] },
  movies: { name: 'At the movies', words: ['Pirate captain', 'Superhero', 'Space alien', 'Robot', 'Dinosaur', 'Haunted house', 'Treasure map', 'Car chase', 'Secret agent', 'Wizard', 'Dragon', 'Princess', 'Knight', 'Cowboy', 'Zombie', 'Vampire', 'Mummy', 'Ghost', 'Mermaid', 'Giant monster', 'Time machine', 'Spaceship', 'Popcorn', 'Movie ticket', 'Red carpet', 'Director', 'Stunt double', 'Sword fight', 'Slow motion', 'Happy ending', 'Plot twist', 'Sequel', 'Cartoon', 'Talking animal', 'Magic wand', 'Flying carpet', 'Jungle explorer', 'Detective', 'Bank robbery', 'Shipwreck', 'Volcano', 'Tornado', 'Desert island', 'Ninja', 'Sumo wrestler', 'Fairy godmother', 'Evil queen', 'Snowman', 'Genie', 'Ballerina', 'Rock star', 'Karate', 'Mad scientist', 'Invisible man', 'Werewolf', 'Superpower', 'Villain', 'Sidekick', 'Love story', 'Dance battle', 'Road trip', 'Big chase', 'Lost puppy', 'Monster truck', 'Jail break', 'Hot air balloon'] },
  resort: { name: 'Resort life', words: ['Swimming pool', 'Hot tub', 'Pool float', 'Cannonball', 'Sunscreen', 'Sunglasses', 'Beach towel', 'Lounge chair', 'Umbrella drink', 'Barbecue', 'S’mores', 'Fire pit', 'Golf cart', 'Mini golf', 'Ping pong', 'Pool table', 'Air hockey', 'Hammock', 'Room key', 'Check in', 'Check out', 'Room service', 'Pillow fight', 'Bunk bed', 'Game room', 'Movie night', 'Hiking', 'Sunset', 'Cactus', 'Palm tree', 'Water slide', 'Diving board', 'Lifeguard', 'Pool noodle', 'Flip flops', 'Suitcase', 'Packing', 'Road trip', 'Airport', 'Selfie', 'Postcard', 'Souvenir', 'Spa day', 'Massage', 'Bubble bath', 'Pancakes', 'Pizza night', 'Ice cream truck', 'Snorkel', 'Sandcastle', 'Splash', 'Belly flop', 'Sunburn', 'Nap time', 'Stargazing', 'Karaoke', 'Board games', 'Hide and seek', 'Water balloon', 'Fireworks', 'Vacation', 'Welcome sign', 'Grill master', 'Late checkout'] },
  food: { name: 'Food', words: ['Pizza', 'Hamburger', 'Hot dog', 'Taco', 'Spaghetti', 'Pancakes', 'Waffles', 'Ice cream', 'Popcorn', 'Cupcake', 'Birthday cake', 'Cookie', 'Donut', 'Banana', 'Watermelon', 'Pineapple', 'Lemon', 'Strawberry', 'Grapes', 'Carrot', 'Broccoli', 'Corn on the cob', 'Potato chips', 'French fries', 'Sushi', 'Noodles', 'Soup', 'Salad', 'Sandwich', 'Peanut butter', 'Cheese', 'Egg', 'Bacon', 'Cereal', 'Milkshake', 'Lemonade', 'Hot chocolate', 'Bubble gum', 'Lollipop', 'Chocolate bar', 'Marshmallow', 'Pretzel', 'Bagel', 'Toast', 'Burrito', 'Nachos', 'Meatball', 'Pickle', 'Onion', 'Garlic', 'Chili pepper', 'Avocado', 'Coconut', 'Apple pie', 'Smoothie', 'Popsicle', 'Jelly beans', 'Cotton candy', 'Fried chicken', 'Mac and cheese', 'Pumpkin pie', 'Cinnamon roll'] },
  actions: { name: 'Act it out', words: ['Brushing teeth', 'Swimming', 'Surfing', 'Skiing', 'Riding a bike', 'Driving', 'Flying a kite', 'Fishing', 'Bowling', 'Dancing', 'Juggling', 'Sneezing', 'Yawning', 'Sleeping', 'Snoring', 'Laughing', 'Crying', 'Cooking', 'Baking', 'Painting', 'Taking a selfie', 'Climbing', 'Jumping rope', 'Skateboarding', 'Playing guitar', 'Playing drums', 'Singing', 'Whistling', 'Clapping', 'Waving', 'Hugging', 'Walking a dog', 'Washing a car', 'Mowing the lawn', 'Ice skating', 'Boxing', 'Throwing a ball', 'Kicking a ball', 'Shooting hoops', 'Golf swing', 'Tightrope walking', 'Blowing bubbles', 'Opening a present', 'Eating spaghetti', 'Blowing out candles', 'Rowing a boat', 'Making a snowman', 'Building a sandcastle', 'Doing yoga', 'Lifting weights', 'Typing', 'Texting', 'Hula hoop', 'Robot dance', 'Tiptoeing', 'Hiccups', 'Shivering', 'Sunbathing', 'Diving', 'Cannonball'] },
  kids: { name: 'Little ones', words: ['Dog', 'Cat', 'Fish', 'Bird', 'Duck', 'Cow', 'Pig', 'Frog', 'Bunny', 'Bear', 'Lion', 'Monkey', 'Ball', 'Car', 'Train', 'Plane', 'Boat', 'Bus', 'Truck', 'Sun', 'Moon', 'Star', 'Rain', 'Snow', 'Tree', 'Flower', 'House', 'Bed', 'Bath', 'Shoe', 'Hat', 'Apple', 'Banana', 'Cake', 'Ice cream', 'Pizza', 'Milk', 'Baby', 'Mommy', 'Daddy', 'Grandma', 'Teacher', 'Doctor', 'Clown', 'Robot', 'Dinosaur', 'Dragon', 'Swing', 'Slide', 'Balloon', 'Bubbles', 'Drum', 'Teddy bear', 'Book', 'Crayon', 'Rainbow', 'Butterfly', 'Spider', 'Pool', 'Beach'] },
};
DECKS.mix = { name: 'Mix of everything', words: [].concat(...['animals', 'movies', 'resort', 'food', 'actions'].map(k => DECKS[k].words)) };
const CSS = `
.fh-wrap{display:flex;flex-direction:column;gap:14px}
.fh-play{position:relative;border-radius:26px;overflow:hidden;min-height:min(72vh,640px);background:var(--brand);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;touch-action:none}
.fh-play.full{position:fixed;inset:0;z-index:200;border-radius:0;min-height:0;padding:calc(20px + env(safe-area-inset-top,0px)) 20px 20px}
.fh-end{position:absolute;top:calc(12px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);border:0;border-radius:999px;background:rgba(0,0,0,.22);color:#fff;font-weight:800;font-size:14px;padding:10px 16px;min-height:44px}
.fh-play.full .fh-time,.fh-play.full .fh-sc{top:calc(14px + env(safe-area-inset-top,0px))}.fh-play.full .fh-btns button{min-height:max(84px,calc(70px + env(safe-area-inset-bottom,0px)))}
.fh-play.ok{background:#1e8f5a}.fh-play.no{background:#3d4548}.fh-play.cd{background:var(--ink)}
.fh-word{font-family:Gilda,Georgia,serif;font-size:clamp(46px,11vw,120px);line-height:1.02;max-width:94%;word-break:break-word;text-shadow:0 3px 18px rgba(0,0,0,.18)}
.fh-small{font-weight:800;font-size:clamp(15px,2.6vw,20px);letter-spacing:.08em;text-transform:uppercase;opacity:.85;margin-bottom:12px}
.fh-time{position:absolute;top:14px;right:18px;font-weight:800;font-size:clamp(24px,4.6vw,40px);font-variant-numeric:tabular-nums}
.fh-sc{position:absolute;top:14px;left:18px;font-weight:800;font-size:clamp(18px,3.4vw,28px)}
.fh-btns{position:absolute;left:0;right:0;bottom:0;display:grid;grid-template-columns:1fr 1fr}.fh-btns button{min-height:84px;border:0;font-weight:800;font-size:22px;color:#fff;background:rgba(0,0,0,.18)}
.fh-btns button:last-child{background:rgba(255,255,255,.18)}.fh-btns button:active{filter:brightness(1.25)}
.fh-logo{position:absolute;bottom:96px;left:50%;transform:translateX(-50%);height:24px;opacity:.55;filter:brightness(0) invert(1)}
.fh-res{display:grid;gap:6px;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));margin:10px 0 0;text-align:left}.fh-res span{background:var(--soft);border-radius:12px;padding:9px 12px;font-weight:800;font-size:15px}
.fh-res span.y{background:var(--t100);color:var(--brand-dd)}.fh-res span.n{color:var(--muted);text-decoration:line-through}
.fh-hint{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0 0}.fh-hint div{background:var(--soft);border-radius:16px;padding:14px;font-weight:800;font-size:15px;color:var(--ink2)}.fh-hint svg{display:block;margin:0 auto 6px;width:44px;height:44px;color:var(--brand)}
`;
const ICON_DOWN = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="6" width="28" height="18" rx="4"/><path d="M24 30v12M17 36l7 7 7-7"/></svg>';
const ICON_UP = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="24" width="28" height="18" rx="4"/><path d="M24 18V6M17 12l7-7 7 7"/></svg>';
export function mount(stage, ctx) {  if (ctx.variant && ctx.variant.friend) { let F = null, dead = false; import('./forehead-friend.js' + new URL(import.meta.url).search).then(m => { if (!dead) F = m.mountFriend(stage, ctx, { CSS, ICON_DOWN, ICON_UP }); }).catch(e => { console.error(e); stage.innerHTML = '<p class="empty">Couldn’t load. Check the connection and try again.</p>'; }); return { destroy() { dead = true; F && F.destroy(); } }; }   // twodev3-forehead-20261109: Play on 2+ devices (forehead-friend.js)
 let api = { destroy() { } }, dead = false; KP.then(K => { if (!dead) { K.style('fhCss', CSS); api = game(stage, ctx, K); } }); return { destroy() { dead = true; api.destroy(); } }; }
function game(stage, ctx, K) {
  const v = ctx.variant || {}, deck = DECKS[v.deck] || DECKS.mix; let secs = v.secs || 60; try { const s = +localStorage.getItem('rp:forehead:secs'); if (s >= 30 && s <= 120) secs = s; } catch (e) { }
  let players = [], turn = 0, scores = [], bag = K.shuffle(deck.words), round = null, timer = null, motion = null, tiltOn = true, dead = false, wk = null, ed = null;
  const touch = navigator.maxTouchPoints > 0, phoneish = touch && Math.min(screen.width, screen.height) < 600;
  const nextWord = () => { if (!bag.length) bag = K.shuffle(deck.words); return bag.pop(); };
  function startScreen() {
    stage.innerHTML = `<div class="pk fh-wrap"><div class="pk-card pk-start">${K.LOGO}<h2>Forehead Guess</h2><p class="sub">Deck: <b>${K.esc(deck.name)}</b>. One player holds the phone on their forehead, screen facing out. Everyone else acts it out or describes it, without saying the word. Each player gets one turn.</p>
      <div class="fh-hint"><div>${ICON_DOWN}Tilt down<br>Got it!</div><div>${ICON_UP}Tilt up<br>Pass</div></div>
      <span class="pk-lbl">Who’s playing?</span><div id="fhNames"></div><span class="pk-lbl">Time per turn</span><div class="pk-seg" id="fhSecs"></div>
      <button class="btn big pk-go" id="fhGo">Start</button></div></div>`;
    ed = K.namesEditor(stage.querySelector('#fhNames'), { min: 1, max: 10 });
    K.seg(stage.querySelector('#fhSecs'), [{ v: 45, t: '45 s' }, { v: 60, t: '60 s' }, { v: 90, t: '90 s' }], secs, x => { secs = x; try { localStorage.setItem('rp:forehead:secs', x); } catch (e) { } });
    stage.querySelector('#fhGo').onclick = () => { players = ed.names; ed.save(); scores = players.map(() => ({ ok: 0, words: [] })); turn = 0; K.audio(); passScreen(); };
    ctx.status('Add the players and tap Start.');
  }
  function passScreen() {
    const p = players[turn];
    stage.innerHTML = `<div class="pk fh-wrap"><div class="pk-card pk-start">${K.LOGO}<h2>${players.length > 1 ? `${K.esc(p)}’s turn` : 'Your turn'}</h2>
      <p class="sub">${players.length > 1 ? `Hand the phone to <b>${K.esc(p)}</b>. ` : ''}Turn the phone sideways and hold it on your forehead, screen facing your friends. Tap Ready, and it counts down from 3.</p>
      <div class="fh-hint"><div>${ICON_DOWN}Tilt down = got it</div><div>${ICON_UP}Tilt up = pass</div></div>
      <button class="btn big pk-go" id="fhReady">Ready</button>${phoneish ? `<p class="sub" style="margin-top:12px;font-size:13.5px">No tilt? The two big buttons at the bottom work too.</p>` : `<p class="sub" style="margin-top:12px;font-size:13.5px">On an iPad or TV, a friend taps Got it or Pass.</p>`}</div></div>`;
    stage.querySelector('#fhReady').onclick = async () => { await askMotion(); countdown(); };
    ctx.status(players.length > 1 ? `${p}: hold the phone on your forehead.` : 'Hold the phone on your forehead.');
  }
  async function askMotion() {
    tiltOn = false; if (!touch) return;
    try { if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') { const r = await DeviceMotionEvent.requestPermission(); tiltOn = r === 'granted'; } else tiltOn = typeof DeviceMotionEvent !== 'undefined'; } catch (e) { tiltOn = false; }
  }
  function countdown() {
    wk = K.wake(); let n = 3; stage.innerHTML = `<div class="pk fh-wrap"><div class="fh-play cd full" id="fhP"><div class="fh-small">Get ready</div><div class="fh-word" id="fhW">3</div></div></div>`;
    K.sfx.beep(); const t = setInterval(() => { n--; if (n > 0) { stage.querySelector('#fhW').textContent = n; K.sfx.beep(); } else { clearInterval(t); play(); } }, 900); timer = t;
  }
  function play() {
    round = { left: secs, word: nextWord(), words: [], lock: 0, armed: true, ref: null }; K.sfx.start();
    stage.innerHTML = `<div class="pk fh-wrap"><div class="fh-play full" id="fhP"><button class="fh-end" id="fhEnd">End turn</button><div class="fh-sc" id="fhS">0</div><div class="fh-time pk-timer" id="fhT">${secs}</div><div class="fh-small">${K.esc(deck.name)}</div><div class="fh-word" id="fhW"></div><img class="fh-logo" src="/play-preview/img/logo.png" alt="">
      <div class="fh-btns"><button id="fhPass">Pass</button><button id="fhOk">Got it!</button></div></div></div>`;
    showWord(); stage.querySelector('#fhPass').onclick = () => mark(false); stage.querySelector('#fhEnd').onclick = () => finishTurn(); stage.querySelector('#fhOk').onclick = () => mark(true);
    const end = performance.now() + secs * 1000;
    timer = setInterval(() => { const left = Math.max(0, Math.ceil((end - performance.now()) / 1000)); if (left !== round.left) { round.left = left; const el = stage.querySelector('#fhT'); if (el) el.textContent = left; if (left <= 5 && left > 0) K.sfx.tick(); } if (left <= 0) finishTurn(); }, 100);
    if (tiltOn) startTilt();
    ctx.status('Tilt down for Got it, tilt up to Pass.');
  }
  function showWord() { const w = stage.querySelector('#fhW'); if (w) { w.textContent = round.word; const P = stage.querySelector('#fhP'); P.className = 'fh-play full'; w.classList.remove('pk-flash'); void w.offsetWidth; w.classList.add('pk-flash'); } }
  function mark(ok) {
    if (!round || performance.now() < round.lock) return; round.lock = performance.now() + 900;
    round.words.push({ w: round.word, ok }); if (ok) K.sfx.good(); else K.sfx.pass();
    const P = stage.querySelector('#fhP'); P.className = 'fh-play full ' + (ok ? 'ok' : 'no'); stage.querySelector('#fhW').textContent = ok ? 'Got it!' : 'Pass';
    stage.querySelector('#fhS').textContent = round.words.filter(x => x.ok).length;
    setTimeout(() => { if (!round || dead) return; round.word = nextWord(); showWord(); }, 750);
  }
  function startTilt() {   // gravity along the screen's normal: ~0 when the phone stands upright on a forehead
    let sign = null, z0 = null;
    motion = e => { const g = e.accelerationIncludingGravity; if (!g || g.z == null) return; const m = Math.hypot(g.x || 0, g.y || 0, g.z) || 9.8, z = g.z / m;
      if (sign === null) { sign = /iPhone|iPad|Macintosh/.test(navigator.userAgent) ? -1 : 1; }   // which way "screen up" reads on this browser
      if (Math.abs(z) < 0.3) { round && (round.armed = true); return; }
      if (!round || !round.armed || Math.abs(z) < 0.62) return;
      round.armed = false; const screenUp = Math.sign(z) === sign; mark(!screenUp);   // screen tipped to the floor = got it; to the ceiling = pass
    };
    window.addEventListener('devicemotion', motion);
  }
  function stopTilt() { if (motion) window.removeEventListener('devicemotion', motion); motion = null; }
  function finishTurn() {
    clearInterval(timer); stopTilt(); wk && wk.release(); if (!round) return; const r = round; round = null; K.sfx.end();
    scores[turn] = { ok: r.words.filter(x => x.ok).length, words: r.words };
    const last = turn >= players.length - 1;
    stage.innerHTML = `<div class="pk fh-wrap"><div class="pk-card pk-start">${K.LOGO}<h2>${K.esc(players[turn])}: ${scores[turn].ok} ${scores[turn].ok === 1 ? 'word' : 'words'}</h2><p class="sub">Time’s up! Here’s what came up. Tap a word to change it.</p>
      <div class="fh-res" id="fhRes">${r.words.map((x, i) => `<span class="${x.ok ? 'y' : 'n'}" data-i="${i}">${x.ok ? '✓ ' : ''}${K.esc(x.w)}</span>`).join('') || '<span>No words this time</span>'}</div>
      <button class="btn big pk-go" id="fhNext">${last ? 'See who won' : `Next: ${K.esc(players[turn + 1])}`}</button></div></div>`;
    stage.querySelectorAll('#fhRes [data-i]').forEach(s => s.onclick = () => { const x = scores[turn].words[+s.dataset.i]; x.ok = !x.ok; scores[turn].ok = scores[turn].words.filter(y => y.ok).length; s.className = x.ok ? 'y' : 'n'; s.textContent = (x.ok ? '✓ ' : '') + x.w; stage.querySelector('h2').textContent = `${players[turn]}: ${scores[turn].ok} ${scores[turn].ok === 1 ? 'word' : 'words'}`; });
    stage.querySelector('#fhNext').onclick = () => { if (last) final(); else { turn++; passScreen(); } };
    ctx.status(`${players[turn]} got ${scores[turn].ok}.`);
  }
  function final() {
    const rows = players.map((p, i) => ({ p, s: scores[i].ok })).sort((a, b) => b.s - a.s), top = rows[0].s, winners = rows.filter(x => x.s === top);
    stage.innerHTML = `<div class="pk fh-wrap"><div class="pk-card pk-start">${K.LOGO}<h2>${players.length === 1 ? `You got ${top}!` : winners.length > 1 ? 'It’s a tie!' : `${K.esc(winners[0].p)} wins!`}</h2>
      <div class="pk-score">${rows.map(x => `<div class="${x.s === top ? 'top' : ''}">${K.esc(x.p)}<b>${x.s}</b></div>`).join('')}</div>
      <div class="pl-acts"><button class="btn big" id="fhAgain">Play again</button></div></div></div>`;
    stage.querySelector('#fhAgain').onclick = () => { turn = 0; scores = players.map(() => ({ ok: 0, words: [] })); passScreen(); };
    K.sfx.win(); ctx.status('Game over.');
    setTimeout(() => ctx.win({ text: players.length === 1 ? `You got ${top} words in ${secs} seconds.` : winners.length > 1 ? `Tie: ${winners.map(x => x.p).join(' & ')} with ${top}.` : `${winners[0].p} won with ${top} words.` }), 1500);
  }
  startScreen();
  stage._forehead = { mark, finish: finishTurn, get round() { return round; }, get players() { return players; }, deck };
  return { destroy() { dead = true; clearInterval(timer); stopTilt(); wk && wk.release(); } };
}

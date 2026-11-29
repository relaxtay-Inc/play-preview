// Relaxtay Play service worker: the app shell and game files come from the cache at once (and refresh in the background); the API always goes to the network.
const C = 'rp-__V__';
const SHELL = ['/', '/play-preview/app.css?v=__V__', '/play-preview/app.js?v=__V__', '/play-preview/catalog.mjs', '/play-preview/art.js', '/play-preview/vendor/qrcode.js?v=__V__', '/play-preview/fonts/manrope.woff2', '/play-preview/fonts/gilda.woff2', '/play-preview/img/logo.png', '/play-preview/img/logo-light.png',
  ...['crush', 'colorclash', 'chess', 'checkers', 'solitaire', 'sudoku', 'tiles', 'memory', 'wordweave', 'mahjong', 'backgammon', 'spellchase', 'trivia', 'flipside', 'dots', 'dominoes', 'freecell', 'fourup', 'spider', 'pyramid', 'tilerummy', 'bubblepop', 'peaks', 'seabattle', 'shells', 'golf', 'sweeper', 'nonogram', 'wordhunt', 'slide', 'estates', 'tictac', 'war', 'gofish', 'jigsaw', 'hearts', 'gin'].map(g => '/play-preview/games/' + g + '.js?v=__V__'), '/play-preview/games/trivia-q.json', '/play-preview/games/words-en.txt'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).catch(() => { }).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/play-preview/api/') || u.pathname === '/play-preview/sw.js') return;
  const isPage = e.request.mode === 'navigate';
  if (isPage) { e.respondWith(fetch(e.request).then(r => { if (r.ok && u.pathname === '/') { const c = r.clone(); caches.open(C).then(x => x.put('/', c)); } return r; }).catch(() => caches.match('/'))); return; }
  e.respondWith(caches.open(C).then(c => c.match(e.request).then(hit => { const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit); return hit || net; })));
});

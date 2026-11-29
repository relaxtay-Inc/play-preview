// Relaxtay Play real-time link (twodev3-rt-20261109, Tab for Ushey). Used by the real-time "Play with a friend" games
// (air hockey, table tennis, soccer...). The server runs the game (rooms.mjs tick) and streams frames; each phone sends its
// stick/paddle input many times a second. Lobby, accept, rematch and leave stay on rooms.js (roomClient).
//   const L = rtLink(code, frame => {...})   frame = the same view object as /api/room/state, plus fv (frame no.) and t (server ms)
//   L.input({x, y})      latest input wins; sent at most every `every` ms (default 33), never queued
//   L.serverNow()        server clock estimate (ms) for interpolation;  L.close()
//   const B = frameBuffer(); B.push(frame); const [a, b, k] = B.at(L.serverNow() - 100)   // draw lerp(a, b, k) ~100 ms behind
export function rtLink(code, onFrame, opts = {}) {
  const every = opts.every || 33; let es = null, closed = false, off = null, pending = null, lastSend = 0, timer = null, lastFv = -1, retry = 0;
  const open = () => {
    if (closed) return; try { es && es.close(); } catch (e) { }
    es = new EventSource('/play-preview/api/room/stream?code=' + encodeURIComponent(code));
    es.onmessage = ev => { retry = 0; let f; try { f = JSON.parse(ev.data); } catch (e) { return; }
      if (f.t) { const o = f.t - Date.now(); off = off == null ? o : (o > off ? off + (o - off) * 0.02 : o); }   // keep the smallest offset (least delayed)
      if (f.fv != null && f.fv < lastFv && f.status === 'playing') return; if (f.fv != null) lastFv = f.fv; try { onFrame(f); } catch (e) { console.error(e); } };
    es.addEventListener('gone', () => { try { onFrame({ ok: false, gone: true }); } catch (e) { } });
    es.onerror = () => { if (closed) return; if (es.readyState === 2) { retry++; setTimeout(open, Math.min(4000, 500 * retry)); } };
  };
  let inflight = 0; const MAXF = opts.inflight || 3;   // up to 3 inputs in the air, so a slow link still sends ~10+/s
  const flush = async () => {
    timer = null; if (closed || !pending || inflight >= MAXF) return; const body = JSON.stringify({ code, input: pending }); pending = null; inflight++; lastSend = Date.now();
    try { await fetch('/play-preview/api/room/input', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, credentials: 'same-origin', keepalive: true }); } catch (e) { }
    inflight--; if (pending) schedule();
  };
  const schedule = () => { if (timer || inflight >= MAXF) return; timer = setTimeout(flush, Math.max(0, every - (Date.now() - lastSend))); };
  const onVis = () => { if (document.visibilityState === 'visible' && !closed && (!es || es.readyState === 2)) open(); };
  document.addEventListener('visibilitychange', onVis);
  open();
  return {
    input(o) { pending = o; schedule(); },
    now(o) { pending = o; clearTimeout(timer); timer = null; flush(); },   // send right away (a serve, a shot)
    serverNow() { return Date.now() + (off || 0); },
    close() { closed = true; clearTimeout(timer); document.removeEventListener('visibilitychange', onVis); try { es && es.close(); } catch (e) { } },
  };
}
export function frameBuffer(keep = 40) {
  const F = [];
  return {
    push(f) { if (!f || f.t == null) return; if (F.length && f.t <= F[F.length - 1].t) return; F.push(f); if (F.length > keep) F.shift(); },
    last() { return F[F.length - 1] || null; },
    at(t) { if (!F.length) return [null, null, 0]; if (t <= F[0].t) return [F[0], F[0], 0]; const n = F.length - 1; if (t >= F[n].t) return [F[n], F[n], 0];
      for (let i = n; i > 0; i--) if (F[i - 1].t <= t) { const a = F[i - 1], b = F[i]; return [a, b, (t - a.t) / Math.max(1, b.t - a.t)]; } return [F[0], F[0], 0]; },
    clear() { F.length = 0; },
  };
}
export const lerp = (a, b, k) => a + (b - a) * k;

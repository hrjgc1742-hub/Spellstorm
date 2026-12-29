'use strict';
/* ===== prelude · the game in pieces (v99.2) =====
   Rodzell (5 Dec): "is there a way that we can divide the sections of the game instead of a single one? … easier to manage and fix
   errors". Each module of the game runs as its own script, named game/<section>/<module>.js: an error names its piece and the line
   in it (the error note too: errNote59@v99.2). Until the last piece is in (game/start.js) the page's input waits here — one script
   left no gap between its modules for a key, a resize or a tab switch to fall into; 210 numbered modules (213 scripts) do. */
window.__pieces99 = { loading: true, t0: performance.now() };
{ const hold = e => { if (window.__pieces99.loading) e.stopImmediatePropagation(); };
  for (const ev of ['keydown', 'keyup', 'keypress', 'mousedown', 'mouseup', 'mousemove', 'click', 'dblclick', 'wheel', 'contextmenu', 'pointerdown',
    'pointerup', 'pointermove', 'resize', 'blur', 'focus', 'visibilitychange', 'pagehide', 'beforeunload',
    'pointerlockchange', 'pointerlockerror']) window.addEventListener(ev, hold, true);
  document.addEventListener('DOMContentLoaded', () => { window.__pieces99.loading = false; }, { once: true }); }   /* safety unlock if a piece threw before start.js */
//# sourceURL=game/prelude.js

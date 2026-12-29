'use strict';
/* ===== start · the last piece (v99.2) =====
   Every other piece is in: the page's input reaches the game, and the game boots (v78.6's afterPaint78(boot) — it was called from
   piece 1250, with 91 numbered pieces after it: in one script they always loaded first; in 213 a timer could fire between them, and did) */
window.__pieces99.loading = false; window.__pieces99.ms = Math.round(performance.now() - window.__pieces99.t0);
afterPaint78(boot);
//# sourceURL=game/start.js

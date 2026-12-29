/* ===== 2280_v992_error-note.js · 1 Core ===== */ 'use strict';
/* ===== The error note names the piece ===== */
function where992(e) {
  const s = String(e && e.stack || ''), m = s.match(/game\/(\d-[\w-]+)\/(\d{4}_[^:/\s)]+\.js):(\d+)/) || s.match(/game\/(prelude|start)\.js:(\d+)/);
  return m ? (m.length === 4 ? { sec: m[1], piece: m[2], line: +m[3] } : { sec: 'game', piece: m[1] + '.js', line: +m[2] }) : null;
}
addEventListener('error', ev => { try { if (!G || G.state === 'boot') return; errCount++; errNote59(ev.error || ev.message); } catch (x) { /* never throw from the error hook */ } });
//# sourceURL=game/1-core/2280_v992_error-note.js

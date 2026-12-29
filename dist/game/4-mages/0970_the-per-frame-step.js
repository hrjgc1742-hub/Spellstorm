/* ===== 0970_the-per-frame-step.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== the per-frame step (fixed 60 Hz, with the cloth) ===== */
function step69(dt) {
  F69++;
  if (typeof strandSpec69 === 'function' && strandSpec69.off99) { stepWorld69(dt); return; }
  pick69();
  for (const m of ST69.list) stepStrands69(m, dt);
  stepWorld69(dt);
}
function off69(m) { m.st69on = false; if (m.st69) m.st69.init = false; }
/* the menu and its title view: only the world moves (fixed 60 Hz, at most two steps a frame) */
let MACC69 = 0;
function menu69(dt) { MACC69 = Math.min(MACC69 + dt, 2 / 60); while (MACC69 >= 1 / 60) { MACC69 -= 1 / 60; F69++; stepWorld69(1 / 60); } }
//# sourceURL=game/4-mages/0970_the-per-frame-step.js

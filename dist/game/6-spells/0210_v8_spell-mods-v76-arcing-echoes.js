/* ===== 0210_v8_spell-mods-v76-arcing-echoes.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Spell mods → Arcing, echoes and Unbound ===== */
const UNBOUND_T = 3;

/* ---------- what a cast adds: the steps after a cast look at what is new since this snapshot ---------- */

/* ---------- Arcing: a hit zaps the nearest other foe (Storm hits, charged Spark, ultimates, upgrade tricks) ---------- */

/* ---------- crowd control: after a root ends you are Unbound for a moment ---------- */
function unboundFx(m, dt) {
  const wasHeld = m.heldPrev; const now = m.rootT > 0; m.heldPrev = now;
  if (wasHeld && !now) m.unboundT = UNBOUND_T;
  if (m.unboundT > 0) m.unboundT -= dt;
}
//# sourceURL=game/6-spells/0210_v8_spell-mods-v76-arcing-echoes.js

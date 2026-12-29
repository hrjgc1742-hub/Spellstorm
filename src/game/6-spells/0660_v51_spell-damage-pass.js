/* ===== 0660_v51_spell-damage-pass.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Spell damage pass (measured: test/sc50/spells.js, keys.js) ===== */
const TAP51 = { fireBolt: 1.45, lightBolt: 1.25, windBlade: 1.12, shadowBolt: 0.88 };
SP.thornDart.cd = 0.45;   /* (0.32: same damage and cost a dart, fewer a second — the burst falls in line, the sustained rate barely moves) */
function tap51(m, slot) {   /* the tap tuning of a basic (not charged) cast; 0 = none */
  const id = m.load && m.load[slot], k = slot === 'basic' && !(m._chg > 0) && TAP51[id];
  return !k || m.isMon ? 0 : k;
}
//# sourceURL=game/6-spells/0660_v51_spell-damage-pass.js

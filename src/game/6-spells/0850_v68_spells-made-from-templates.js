/* ===== 0850_v68_spells-made-from-templates.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Spells made from templates ===== */

const TPL68 = {};   /* id: { tpl, el, fx, ... */
function def68(id, S) {
  TPL68[id] = S;
  SP[id] = { el: S.el, name: S.name, cost: S.cost, cd: S.cd, range: S.range || 40, spd: S.spd || 0, desc: S.desc };
  if (S.tpl === 'echo') SELF16[id] = 1;   /* (Echo is cast on yourself) */
}
//# sourceURL=game/6-spells/0850_v68_spells-made-from-templates.js

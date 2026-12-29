/* ===== 0250_v12_shadow-the-element-its-colours.js · 7 Elements ===== */ 'use strict';
/* ===== Shadow: the element, its colours and Shadow Bolt's entry ===== */
ELEM.shadow = { name: 'Shadow', col: [0.8, 0.36, 0.76] };
const SHD_COL = ELEM.shadow.col, DARK = [0.2, 0.08, 0.26];
Object.assign(SP, {
  shadowBolt: { el: 'shadow', name: 'Shadow Bolt', cost: 6, cd: 0.34, range: 80, spd: 70, desc: 'Hexes foes — a Hexed mage takes 15% more damage from everyone' }
});
BASICS.splice(5, 0, 'shadowBolt');

/* ---------- friends and foes: your own summons are on your side ---------- */
function ally(a, b) { return !!a && !!b && (a === b || (a.owner && a.owner === b) || (b.owner && b.owner === a) || (a.owner && a.owner === b.owner) || (!!a.fac62 && a.fac62 === b.fac62)); }   /* (a boss and its minions are one side) */
/* summons don't body-block point-blank: shots and beams pass through a summon within 3.2 m of the shooter */
function passSummon(q, shooter) { return !!(q.isMon && q.owner && shooter && shooter.pos && hyp(q.pos.x - shooter.pos.x, q.pos.z - shooter.pos.z) < 3.2); }




function buildLM7() {
  const ts = new MB(); ts.crystal(5, 0.28, 1.5, [0.32, 0.6, 0.22], { e: 0.2, hb: 0.3 }); ts.push().t(0.1, 0.6, 0).rz(-0.9).crystal(4, 0.08, 0.5, [0.4, 0.7, 0.25], { e: 0.1 }).pop(); LM.thornSpike = ts.build();
}
//# sourceURL=game/7-elements/0250_v12_shadow-the-element-its-colours.js

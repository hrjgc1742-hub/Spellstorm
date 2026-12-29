/* ===== 0510_v34_the-left-click-s-hold.js · 6 Spell Engine ===== */ 'use strict';
/* ===== The left click's hold looks, and two spells' texts ===== */
const HOLD34 = {}, HOLDS34 = {};   /* (the charms' own tables, CF34 and CHAN34, went with the charms) */
function cid34(m) { return m && m.load ? m.load.basic : null; }
function tip34(m) { return m.tip && m.pose15 ? { x: m.tip.x, y: m.tip.y, z: m.tip.z } : castOrigin(m, { x: 0, y: 0, z: 0 }); }


/* (Light Bolt's instant tap, no blind, no heal; Focus and Spotlight) */
//# sourceURL=game/6-spells/0510_v34_the-left-click-s-hold.js

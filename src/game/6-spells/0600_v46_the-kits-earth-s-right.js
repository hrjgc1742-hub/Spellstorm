/* ===== 0600_v46_the-kits-earth-s-right.js · 6 Spell Engine ===== */ 'use strict';
/* ===== The kits: Earth's right click is Stone Wall, the right clicks in book order ===== */


/* ---------- the kits ---------- */
BOOK38.earth.r = 'stoneWall';     /* cover */
SP.stoneWall.el = 'earth';
COMBOS.length = 0; for (const el of EL11) COMBOS.push(BOOK38[el].r);
Object.assign(SP.stoneWall, { desc: 'A wall of stone bursts up where you aim: cover that blocks spells until it crumbles' });

/* (the holds' charms — Soul Drain, Tidal Surge — went with the charms: every element's hold is its charged left click) */
//# sourceURL=game/6-spells/0600_v46_the-kits-earth-s-right.js

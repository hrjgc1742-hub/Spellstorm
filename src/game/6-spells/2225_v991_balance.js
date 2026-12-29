/* ===== 2225_v991_balance.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Balance from the bot matches ===== */
const BAL991 = { frost: 0.92, light: 1.20, earth: 0.96, arcane: 1.07, fire: 0.97, water: 1.12, storm: 0.86, shadow: 1.05 };
for (const el in BAL991) BAL79[el] *= BAL991[el];
WTR88.rain.heal = 18;   /* (its card's number, NUM96.water.rainheal, is 18 too) */
/* the cards' numbers move with it */
const LKEYS991 = { arcane: ['hit', 'miss', 'echo', 'lz', 'lzEnd', 'lzE', 'lzEndE'], fire: ['hit', 'ft'], frost: ['hit', 'crys'], storm: ['hit', 'bolt', 'spear'],
  light: ['hit', 'sb', 'sbT'], earth: ['hit', 'ash', 'hold', 'hash'], water: ['hit', 'near', 'far', 'tor'], shadow: ['hit', 'hold'] };
for (const el in BAL991) for (const k of LKEYS991[el] || []) if (NUM96[el] && NUM96[el][k]) NUM96[el][k][0] = +(NUM96[el][k][0] * BAL991[el]).toFixed(3);
NUM96.shadow.rlhit[0] = +(NUM96.shadow.hit[0] + 8).toFixed(3);   /* (a Soul Orb's +8 on the next left click: v88) */
//# sourceURL=game/6-spells/2225_v991_balance.js

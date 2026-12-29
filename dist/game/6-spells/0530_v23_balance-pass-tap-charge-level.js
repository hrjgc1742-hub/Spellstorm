/* ===== 0530_v23_balance-pass-tap-charge-level.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Balance pass: tap, charge, level, combination, ultimate ===== */
const BAL23 = {"lv":{"arcaneBolt":[0.986,0.975],"fireBolt":[0.744,0.393],"iceShard":[0.958,0.777],"spark":[0.894,0.743],"thornDart":[0.986,0.975],"shadowBolt":[0.958,0.929],"lightBolt":[1,0.987],"waterJet":[0.92,0.613],"stoneBullet":[0.894,0.66],"stoneWall":[1,1],"holyShield":[0.939,0.867],"tailwind":[0.984,0.945]},"lvW":{"staff":[0.914,0.826],"orb":[0.469,0.35],"sword":[0.77,0.62]},"chg":{"stoneWall":1.2,"holyShield":1.2,"tailwind":1.2},"chgW":{"staff":0.67,"orb":0.5,"sword":1.064},"base":{"fireWhirl":0.481,"magmaBurst":0.507},"lvDef":[0.958,0.929]};
/* from 100 simulated 100-mage matches (test/sim23.js → sim23_summary.txt): the clear outliers, trimmed. */
Object.assign(BAL23.base, { maelstrom: 0.6, tectonicSlam: 0.8 });
BAL23.base.spark = (BAL23.base.spark || 1) * 1.3;   /* Surge's 30%, once, in the Spark's base (stormMul76) */
function lvComp23(m, id, slot) { const lv = (m.lv && m.lv[slot]) || 1; if (lv <= 1) return 1; const s = SP[id], k = s && s.wpn ? BAL23.lvW[s.wpn] : BAL23.lv[id] || BAL23.lvDef; return k ? k[Math.min(lv, 3) - 2] : 1; }
function tune23(m, slot) {   /* the balance pass: base x level x charge (applied by castSlot); 0 = none */
  const id = m.load && m.load[slot], s = id && SP[id];
  if (!s || m.isMon) return 0;
  let k = (BAL23.base[id] || 1) * lvComp23(m, id, slot);
  const c = m._chg || 0; if (c > 0) { const q = s.wpn ? BAL23.chgW[s.wpn] : BAL23.chg[id]; if (q) k *= 1 + (q - 1) * Math.min(1, c); k *= holdMul76(c); }
  if (slot === 'basic') { const f = BAL79[s.el]; if (f && f !== 1) k = (k || 1) * f; }   /* the left click's factor for its element (BAL79) */
  return k;
}
/* ultimates: their key is wu_<weapon>_<element>_<element> */
/* (the per-ultimate compensation is gone — every ultimate follows; burns and reactions an ultimate set off still count…) */
//# sourceURL=game/6-spells/0530_v23_balance-pass-tap-charge-level.js

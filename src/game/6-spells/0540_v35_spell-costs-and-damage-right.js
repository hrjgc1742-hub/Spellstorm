/* ===== 0540_v35_spell-costs-and-damage-right.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Spell costs and damage; right click supports; no stun-locks ===== */

/* ---------- the tiers: cost, cooldown and a damage scale (folded into BAL23.base) ---------- */
const TIER35 = {
  /* left click — Quick: ~6 damage a cast for 4 mana */
  arcaneBolt: ['q', 4, 0.26, 1.0], fireBolt: ['q', 4, 0.32, 0.6], iceShard: ['q', 4, 0.28, 0.9], spark: ['q', 4, 0.3, 0.83],
  thornDart: ['q', 4, 0.3, 1.5], shadowBolt: ['q', 4, 0.3, 1.12], lightBolt: ['q', 4, 0.28, 1.2], windBlade: ['q', 4, 0.3, 1.1],
  waterJet: ['q', 4, 0.26, 1.4], stoneBullet: ['q', 4, 0.32, 0.85],
  /* right click — Quick: 10 mana, ~7 damage at most */
  regrowth: ['q', 12, 8, 1], holyShield: ['q', 10, 8, 1], tailwind: ['q', 10, 5, 1],
  /* right click — Heavy: 26 mana */
  overcharge: ['h', 26, 14, 1], stoneWall: ['h', 26, 12, 2.5], healingRain: ['h', 26, 14, 1]
};
/* what each right-click spell does for your left click (the Forge tip and the spell's own text) */
const SUP35 = {
  overcharge: ['Overcharge', 'For a few seconds your left click fires faster and costs less'],
  regrowth: ['Regrowth', 'Heals you a little over a few seconds and starts regular regen immediately'],
  stoneWall: ['Stone Wall', 'A wall bursts up where you aim: it hurts foes it rises under and blocks spells'],
  holyShield: ['Holy Shield', 'A small barrier of light that soaks up the next 16 damage'],
  tailwind: ['Tailwind', 'A rush of wind carries you forward, knocking foes aside. The slipstream it leaves behind cuts and pushes anyone in it for 1.8 s.'],
  healingRain: ['Healing Rain', 'Rain falls round you for 12 s: you and allies heal, foes are soaked']
};
for (const id in TIER35) {
  const T = TIER35[id], s = SP[id]; if (!T || !s) continue;
  s.cost = T[1]; s.cd = T[2]; BAL23.base[id] = (BAL23.base[id] || 1) * T[3];
  if (SUP35[id]) { s.name = SUP35[id][0]; s.desc = SUP35[id][1]; }
}

/* ---------- bots: the support spells at sensible moments ---------- */


/* ---------- no stun-locks: hard crowd control has diminishing returns ---------- */
const DR35 = [1, 0.6, 0.3, 0], CCMAX35 = 1.6;
function dr35(q, t, cur, k, cap) {   /* (cap: v76.9, Frost's roots may last 2 s) */
  if (!q || q.isBoss || !(t > 0)) return t;
  if (cur > 0.05) return 0;
  const now = G.time, T = k + 'T', N = k + 'N';
  if (!(q[T] > now)) q[N] = 0;
  const d = Math.min(cap || CCMAX35, t * DR35[Math.min(DR35.length - 1, q[N] || 0)]); q[N] = (q[N] || 0) + 1; q[T] = now + d + 3;
  return d;
}
/* (stuns lose strength when they chain: stun9) */
/* (a root asks dr35 first: root) */

/* ---------- the stun timer (lost when Siege was shelved in from then a stun never ended — the mage stayed tinted) ---------- */
//# sourceURL=game/6-spells/0540_v35_spell-costs-and-damage-right.js

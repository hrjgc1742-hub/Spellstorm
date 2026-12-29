/* ===== 0330_v15_where-a-spell-leaves-from.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Where a spell leaves from, the hold pose, the bots' ultimate ===== */

/* (the weapon table with the final numbers and texts lives in) */
const HOLDP15 = {};   /* the pose a held left click shows (: 'charm') */
const _o15 = { x: 0, y: 0, z: 0 };

/* projectiles leave from the weapon itself: a wand's tip; the Astral Orb, wherever it floats before you when you attack (orbFront61: v2.11) */
function castOrigin(m, o) {
  castOriginBase(m, o); const w = weaponOf(m);
  if (!m.isMon && m.load && m.state === 'alive' && hold89(m) === 'orb') { orbFront61(m, _o15); if (!pointBlocked(_o15.x, _o15.y, _o15.z)) { o.x = _o15.x; o.y = _o15.y; o.z = _o15.z; } return o; }
  if (w === 'wand' && m.tip && m.state === 'alive' && m.pose15 && (m.look66 || m.wpn)) tip81(m, o);
  return o;
}

/* ---------- the player's buttons: wand casts on press and streams while held; others show their hold pose ---------- */
/* the Wand's Arcane stream while the left click is held: true when it took the frame (a step of holdCast) */
function holdPose15(p, w) { p.hold15 = w && G.hold && G.hold.slot === 'basic' && G.hold.c > 0 ? HOLDP15[w] || null : null; }   /* the arms while a charge builds */

/* draw every stream: a wavy core and a wider glow, like a duel of wands */


/* ---------- the weapon attacks ---------- */
/* (the weapon projectiles' looks and hits live with their definitions in; the spear mesh — thrown lances, falling strikes…) */
/* wide waves hit everything inside their full width, not just on the centre line */
mkInst15('spear', b => { b.push().t(0, 0, -1.3).rx(Math.PI / 2).cyl(6, 0.035, 0.03, 2.3, [0.5, 0.36, 0.22]).pop(); b.push().t(0, 0, 0.95).rx(Math.PI / 2).cyl(4, 0.1, 0.0, 0.5, W15, { e: 0.8, cap0: true }).pop(); b.push().t(0, 0, 0.9).box(0.06, 0.06, 0.12, W15, { e: 1 }).pop(); }, 128);



function botUlt(b) {   /* a bot casts its element's ultimate once it owns a part (botUlt66) */
  if (b.path66) botUlt66(b);
}
//# sourceURL=game/6-spells/0330_v15_where-a-spell-leaves-from.js

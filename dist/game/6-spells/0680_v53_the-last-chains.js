/* ===== 0680_v53_the-last-chains.js · 6 Spell Engine ===== */ 'use strict';
/* ===== the last chains ===== */

/* ---------- an area blast (explosions, novas, slams) ---------- */
function areaHit(x, y, z, R, dmg, owner, key, burn, direct) {
  areaHitCore(x, y, z, R, dmg, owner, key, burn, direct);          /* mages and monsters: damage, burn, knock-back (e_magic) */
  envHit15(x, y, z, R, dmg * 1.4, keyEl15(key, burn), owner);      /* walls, trees and props (m15) */
  areaScar48(x, y, z, R, key, burn, owner);                        /* scorched, frosted or cracked ground (z48) */
  if (dmg > 4) pushNoise97(x, z, clamp(0.55 + R * 0.08, 0.65, 1.25), owner);
}

/* ---------- a projectile hits the ground or a wall ---------- */
function projWorld(p, x, y, z) {
  projWorldCore(p, x, y, z);                                       /* its own impact (e_magic) */
  projProps15(p, x, y, z);                                         /* props and trees (m15) */
  iceLand87(p, x, y, z);                                           /* an Icicle that lands ices the ground: Black Ice (v87) */
  worldFxProj89(p, x, y, z);                                       /* rings on the water, steam, dust the colour of the ground */
  mark48(p, x, y, z);                                              /* its element's mark on the ground; Earth tears a pit (z48) */
}

/* ---------- one spell, cast by id: each element module casts its own, e2 the rest ---------- */
function cast2(m, id, slot, o, dx, dy, dz, ax, ay, az, lv, M, col, P) {
  return cast2Paths66(m, id, slot, o, dx, dy, dz, ax, ay, az, lv, M, col, P)                /* the paths */
    || cast2WaterEarth10(m, id, slot, o, dx, dy, dz, ax, ay, az, lv, M, col, P)   /* water, earth (e10) */
    || cast2LightWind9(m, id, slot, o, dx, dy, dz, ax, ay, az, lv, M, col, P)       /* light, wind (e9) */
    || cast2Core(m, id, slot, o, dx, dy, dz, ax, ay, az, lv, M, col, P);            /* the rest (e2) */
}

/* ---------- a charged (held) spell: the same order; most of the newer elements charge inside cast2 ---------- */
function chargedSpell(m, id, slot, o, dx, dy, dz, ax, ay, az, lv, M, col, P, c) {
  const n = G.proj.length, r = chargedPaths66(m, id, slot, o, dx, dy, dz, ax, ay, az, lv, M, col, P, c)
    || chargedWaterEarth10(m, id, slot, o, dx, dy, dz, ax, ay, az, lv, M, col, P, c)
    || chargedLightWind9(m, id, slot, o, dx, dy, dz, ax, ay, az, lv, M, col, P, c)
    || chargedSpellCore(m, id, slot, o, dx, dy, dz, ax, ay, az, lv, M, col, P, c);   /* (e6) */
  for (let i = n; i < G.proj.length; i++) if (G.proj[i]) G.proj[i].ch89 = 1;   /* (its bolts are marked: the evolution asks whether a hit was a charge, 1970) */
  return r;
}


/* ---------- chests at the start of a match ---------- */
function spawnChests16() {
  spawnChestsCore16();          /* towns, ruins, landmarks, towers, the wild; everyone's gear is reset (g16) */
  chestsCaves47();              /* deep in the caves (z47) */
  chestsCaveFix48();            /* (z48) */
}

/* ---------- the player's held click (every frame) ---------- */
function holdCast(p, dt) {
  const w = weaponOf(p);
  holdCastCore(p, dt);                               /* charge, then release or tap (e6) */
  holdPose15(p, w);                                  /* the arms while charging (w15) */
}
function cancelHold(p) {
  G.hold = null; if (!p) return;
  p.chg = 0;                                         /* (e6) */
  laserEnd85(p);                                     /* the Arcane laser stops */
  p.hold15 = null;                                   /* the pose (w15) */
}



/* ---------- held-spell effects (every frame) ---------- */
function fxK17() {
  for (const m of G.mages) chargeGlow20(m);          /* charge glows (k17) */
  fxBub21();                                         /* bubbles (w21) */
  fxHold34();                                        /* channels (w34) */
  fxLaser85();                                       /* the Arcane laser */
}
//# sourceURL=game/6-spells/0680_v53_the-last-chains.js

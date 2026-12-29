/* ===== 0240_v11_hold-to-charge.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Hold to charge ===== */
const CHG_T0 = 0, CHG_MIN = 0.16, CHG_FULL = { basic: 0.5, combo: 0.5 },   /* instant hold start, full in 0.5 s (five stages) */
      CHG_COST = { basic: 1.5, combo: 0.8 }, CHG_CD = { basic: 1.0, combo: 0.3 };

/* ---------- the player: tap vs hold on LMB / RMB ---------- */
function holdCastCore(p, dt) {   /* (the wand and clash steps come first: holdCast) */
  if (mouse.lPress && !G.hold) G.hold = { slot: 'basic', t: 0, c: 0 };
  if (mouse.rPress && !G.hold) G.hold = { slot: 'combo', t: 0, c: 0 };
  const H = G.hold; if (!H) { p.chg = 0; return; }
  const down = H.slot === 'basic' ? mouse.l : mouse.r;
  H.t += dt;
  if (down && H.t > CHG_T0 && p.cd[H.slot] <= 0 && !(H.slot === 'combo' && (isP66(p.load.combo) || NOCHG88[p.load.combo]))) {   /* (a path's right click doesn't charge) */
    const was = H.c; H.c = Math.min(1, H.c + dt / CHG_FULL[H.slot]);
    if (was === 0) sfx('chargeUp', p.pos); if (was < 1 && H.c >= 1 || was < 0.6 && H.c >= 0.6 - 1e-6 && !(H.slot === 'basic' && laser85(p))) sfx('chargeFull', p.pos);   /* (Arcane's hold has one stage, the laser) */
  }
  p.chg = H.c; p.chgSlot = H.slot;
  if (H.slot === 'basic' && laser85(p)) { laserHold85(p, H, down); return; }   /* Arcane's hold is the laser */
  if (!down) { G.hold = null; p.chg = 0; if (H.c >= CHG_MIN) releaseCharge(p, H.slot, H.c); else tryCast(p, H.slot, true); }
}
/* (cancelHold) */
function chargeCostBase(m, slot) { const id = m.load[slot], sp = SP[id]; return (slot === 'basic' && LCK78[id] ? sp.cost / LCK78[id] : sp.cost) * (slot === 'basic' && m.overT > 0 ? EN88.cost : 1); }   /* (a hold costs what it did; only a tap's cost grew) */
function releaseCharge(p, slot, c) {
  const isTree99 = slot === 'basic' && p.load && p.load.basic === 'thornDart';
  if (!isTree99) { const id = p.load[slot], base = chargeCostBase(p, slot) * costK25(p), cmax = base > 0 ? ((p.mana - 1e-6) / base - 1) / CHG_COST[slot] : 1; c = Math.min(c, cmax); }
  if (c < CHG_MIN) { tryCast(p, slot, true); return; }
  const cd0 = p.cd[slot], mana0 = p.mana; p._chg = c; try { tryCast(p, slot, true); } finally { p._chg = 0; }
  if (p.cd[slot] > cd0 || p.mana < mana0) ElementCharge94.release(p, slot, c);   /* (v94's release flash) */
}

/* ---------- the charged spells ---------- */
function chargedSpellCore(m, id, slot, o, dx, dy, dz, ax, ay, az, lv, M, col, P, c) {   /* (the other elements first: chargedSpell) */
  switch (id) {
    /* basic spells — hold left click */
    /* (arcaneBolt: v76's Beam Field is gone) */
    case 'fireBolt': { const p = P('fireball', 50, 2.0, 9 * (1 + 1.3 * c), 0.28); p.R = 1.8 + 2.4 * c; p.burn = fireLine76(m) ? 0 : 2 + 2.5 * c; sfx('fireball', o); return true; }
    case 'iceShard': {   /* the giant crystal over your head is blasted from there at your aim */
      const g = crystalFrom949(m, _cr949); let ex = ax - g.x, ey = ay - g.y, ez = az - g.z; const L = hyp3(ex, ey, ez) || 1; ex /= L; ey /= L; ez /= L;
      const p = spawnProj(m, 'icicle', id, g, ex, ey, ez, 70, 1.6, 8 * (1 + 1.5 * c) * M, 0.22 + 0.25 * c, col); p.mul = M;   /* (a bigger hitbox — x1.45 more when it flies, tierPost: 0.32 → 0.68 m full) */
      p.slow = 0; p.c87 = c; p.els18 = []; p.vo81 = null; sfx('frost', g); return true; }   /* (vo81: not drawn from your weapon's tip — it leaves from over your head) */   /* (it flies as the diamond that formed; els18 empty: not v18's frost-bolt snowflake) */   /* (the chill) */
    case 'spark': sparkSkyStrike99(m, ax, ay, az, M, c, o, dx, dy, dz); return true;   /* calls down lightning from above on enemy location */
  }
  return false; /* the other combos read m._chg inside their own cast functions */
}
/* (Spark charged now calls sparkSkyStrike99 in 1080) */

/* ---------- bots charge too: at range and under no pressure they sometimes hold for a stronger cast ---------- */
function botWantsCharge(b, slot, id, d) {
  const ai = b.ai, sp = SP[id];
  if (slot !== 'basic' && slot !== 'combo') return false;
  if (slot === 'combo' && (isP66(id) || NOCHG88[id])) return false;   /* (v66; Energetic doesn't charge) */
  if (slot === 'basic' && id === 'thornDart') return treeCount99(b) < NAT76.treeMax && b.mana >= treeCost99(b) + 8 && d < 32 && Math.random() < 0.22;
  if (b.hurtT < 1.0 || b.mana < (slot === 'basic' && LCK78[id] ? sp.cost / LCK78[id] : sp.cost) * (1 + CHG_COST[slot]) + 10) return false;   /* (a hold's own cost) */
  if (slot === 'basic' && d < 16) return false;   /* (a stream — Arcane's laser, Fire's flamethrower — is weighed by streamWant9410) */
  if (id === 'stoneWall' || id === 'regrowth' || id === 'overcharge') return Math.random() < 0.25;
  return Math.random() < (slot === 'basic' ? 0.2 : 0.4) * (0.6 + ai.skill) * (ai.P && ai.P.H || 1);   /* (the player's share of held casts) */
}
/* botAimAt (where a bot aims a spell) lives in */
function botChargeTick(b, dt) {
  const ai = b.ai, C = ai.chg; if (!C) { b.chg = 0; return; }   /* (a charge already let go — nothing to do) */
  const T = C.tg;
  if (b.state !== 'alive' || !T || (T.state !== 'alive' && !b.lz85)) { ai.chg = null; b.chg = 0; laserEnd85(b); return; }   /* (a stream whose foe falls turns to the next on its line: botLaser85) */
  if (C.slot === 'basic' && laser85(b)) { botLaser85(b, C, T, dt); return; }   /* Arcane's hold is the laser */
  if (b.cd[C.slot] <= 0) C.t += dt;
  b.chg = Math.min(1, C.t / CHG_FULL[C.slot]); b.chgSlot = C.slot;
  b.yaw = Math.atan2(T.pos.x - b.pos.x, T.pos.z - b.pos.z);
  if (b.chg >= C.need || (b.hurtT < 0.15 && b.chg > 0.3 && low9410(b))) {   /* (a hit no longer makes it let go — hurt badly, it fires what it has) */
    const id = b.load[C.slot], aim = botAimAt(b, T, id), cb = chargeCostBase(b, C.slot), c = id === 'thornDart' ? b.chg : Math.min(b.chg, cb > 0 ? ((b.mana - 1e-6) / cb - 1) / CHG_COST[C.slot] : 1);
    b._chg = c >= CHG_MIN ? c : 0; try { castSlot(b, C.slot, aim.x, aim.y, aim.z); } finally { b._chg = 0; }
    ai.chg = null; b.chg = 0; ai.castWait = rnd(0.2, 0.4);
  }
}

/* ---------- visuals: the staff gathers light while charging; a ring fills around the crosshair ---------- */
//# sourceURL=game/6-spells/0240_v11_hold-to-charge.js

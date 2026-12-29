/* ===== 0670_v52_the-game-s-flow-in.js · 1 Core ===== */ 'use strict';
/* ===== The game's flow, in one place ===== */

/* ---------- a frame ---------- */
function update(dt) {
  updateCore(dt);                                    /* time, mages, spells, storm, monsters */
  tickFall60(dt);                                    /* the eliminated crumple, then dissolve */
  updateK17(dt);                                     /* charge flashes */
  tickLaser85(dt);                                   /* the Arcane laser: where it points, its mana, its hits */
  updateR17(dt); updateChests16(dt); tickItems25(dt);   /* counters, chests, the belt's throws, smoke and domes (0395) */
  updateBurn15(dt); updateDebris15(dt); zoneFire15(dt);   /* burning ground, rubble, zone fires */
  tickHouses76(dt);                                  /* houses burn, and fall in stages (v2.18, 1040) */
  tickWand21(dt);                                    /* charm cooldowns, bubbles (w21) */
  tickBosses39(dt);                                  /* bosses wreck what they walk through (y39) */
  tickFire97(dt);                                    /* the Demon King's burning ground (0790) */
  tickEvent25(dt);                                   /* Yulefrost: the sleigh, the Yule Thief's presents and bombs (0795) */
  tickPortals62(dt);                                 /* ground rifts form slowly; bosses emerge */
  tickRec862(dt);                                    /* what you do in the match, for your gameplay data */
  evoTick89(dt);                                     /* the rivals' evolution watches the match (1980) */
  tickOmen47(dt);                                    /* a calamity gives warning (z47) */
  tickPaths66(dt); tickPicks67(dt);                  /* the modes' effects and timers; your upgrade pick */
  tickIce87();                                       /* Ice's Snowflake Shield grows back (v87) */
  tick48(dt);                                        /* scars, weather sound, music (z48) */
  if (DROP54.length) tickDrop54();                   /* gear you dropped waits until you walk away from it (u54) */
}

/* ---------- a match starts ---------- */
function startMatch() {
  clearMatch();                                      /* end and clear the previous match before match.start hooks prep the next one */
  ADM99.agg.clear(); ADM99.log.length = 0; ADM99.used = !!(ADM99.god || ADM99.freeze || ADM99.slow !== 1 || ADM99.infMana);   /* Admin: the damage log starts over (2230) */
  run83('match.start');                              /* (HOOK83 — runs before startMatchCore so deal862/EVO89 prep decks for makeMage) */
  island85();                                        /* no island yet: one at once */
  rollWeather48();                                   /* the weather is chosen first (z48) */
  G.opts.load = bookLoad38(startEl38());             /* you board with the element you picked (y38) */
  const r = startMatchCore(true);                    /* builds the new match (already cleared above) */
  for (const m of G.mages) equipWeapon11(m);         /* (m15) */
  restoreWorld15();                                  /* the island is made whole (m15) */
  worldTasks76();                                    /* two houses still burn from the night's raid: put one out for its strongbox (v2.18, 1040) */
  startBooks38();                                    /* each rival with its favourite element; nobody has a weapon (y38) */
  startTree67();                                     /* everyone's tree and look */
  botDress56();                                      /* rivals wear their costumes (v56) */
  startRec862();                                     /* your gameplay data watches this match */
  EVO89.deal = false; evoStart89();                  /* the rivals' evolution starts watching (1980) */
  if (G.player) G.player.lh96 = null;                /* no "your last hit" from the match before (2180) */
  G.admin99 = tuned99();                             /* the match knows if Admin's tuning is on (2230) */
  return r;
}

/* ---------- a match is cleared (quit, play again, a new match) ---------- */
function clearMatch() {
  endRec862();                                       /* the match you played joins your gameplay data, while it still exists */
  clearMatchCore();                                  /* i_main.js */
  items25Reset();                                    /* clear active belt throws, smoke clouds and Ward Totem domes (0395) */
  clearFx57();                                       /* slow motion, numbers, scars, path effects, the fallen */
  LOOTCELL48.clear(); CH63.of = null;                /* the loot and chest cells keep no old items (e_magic, g16) */
  DROP54.length = 0; eqClose54(false);               /* dropped gear, the equipment page (u54) */
  G.dip60 = G.dip60V = 0;                            /* the camera's landing dip */
  clear69();                                         /* the moving cloth's buffers: nothing of the match is drawn in the menu */
  if (typeof ADM99 !== 'undefined') { ADM99.aimLast = null; if (ADM99.agg && ADM99.agg.clear) ADM99.agg.clear(); if (ADM99.log) ADM99.log.length = 0; }
  if (typeof GUARD76 !== 'undefined') GUARD76 = 0;
  if (typeof RMX844 !== 'undefined') RMX844 = 0;
  if (typeof STM78 !== 'undefined' && STM78.clear) STM78.clear();
  if (gl && gl.dropSpares3) gl.dropSpares3();        /* reclaim spare backing buffers on both quit and Play Again */
  run83('match.clear');                              /* (HOOK83) */
}

/* what a match or the spell preview leaves behind: slow motion and aim locks, damage numbers and the final duel, calamity
   warnings, scars, floes and music (clear48), path effects, the fallen, the clouds big spells gather */
function clearFx57() {
  G.slow17 = null; G.cineCd17 = 0; RINGQ15.length = 0; NUM46.length = 0; G.duel46 = false; G.omen47 = 0; G.omenK47 = 0; clear48(); G.p66 = []; G.fire97 = []; G.fall60 = []; wfxClear89();
  if (typeof SkyCast94 !== 'undefined') { SkyCast94.list.length = 0; SkyCast94.k = 0; }
  if (typeof WX48 !== 'undefined') { WX48.k = 'clear'; WX48.base99 = 'clear'; WX48.hold99 = 0; WX48.fire99 = 0; WX48.cast94 = 0; }
  if (typeof MANAF78 !== 'undefined') MANAF78.t = -9;
  if (typeof MAGEP99 !== 'undefined') { MAGEP99.last = -1; MAGEP99.mt = -1; MAGEP99.label = ''; MAGEP99.t = -9; if (MAGEP99.done) MAGEP99.done.clear(); }
}

/* ---------- a mage or monster falls ---------- */
function eliminate(m, src, key) {
  const was = m.state === 'alive';
  {
    if (m.isMon) monsterDeath(m, src, key);          /* monsters have their own death (e5) */
    else eliminateCore(m, src, key);                 /* e_magic.js */
    if (!was) return;
    if (m.state === 'alive') return;
    rec862Fall(m, src, key);                         /* a kill, a fall, for the gameplay data */
    fall60(m, src);                                  /* a mage crumples and dissolves instead of vanishing */
    finale46(m, src);                                /* the final duel (z46) */
    }
}

/* ---------- statuses tick (every mage, every frame) ---------- */
function statusFx2(m, dt) {
  statusFxCore2(m, dt);                              /* roots, freezes, static (e2) */
  status9(m, dt);                                    /* barrier, haste, dash, twin orbs, leaf storm (e9) */
  status10(m, dt);                                   /* shred, soak (e10) */
  if (m.chillT76 > 0) chillFx76(m, dt);              /* Frost's chill */
}

/* ---------- building a place on the island ---------- */
function buildPOI(p, R) {
  switch (p.kind) {
    case 'cave47': return buildCave47(p, R);
    case 'ruincity99': return buildRuinedCity99(p, R);
    case 'market39': return buildMarket39(p, R);
    case 'camp16': return buildCamp16(p, R);
    case 'shrine16': return buildShrine16(p, R);
    case 'vault16': return buildVault16(p, R);
    case 'wreck16': return buildWreck16(p, R);
    case 'town': return buildTown15(p, R);
    case 'castle': { const r = buildCastle72(p, R); buildCity39(p, R); return r; }   /* the Royal City grows around the castle (y39) */
  }
  return buildPOICore(p, R);                         /* spires, ruins, groves … */
}

/* ---------- casting a left- or right-click spell ---------- */
function castSlot(m, slot, ax, ay, az) {
  if (slot === 'combo' && m.load && pasR88(m)) { if (m === G.player && G.state === 'play') shake78('combo'); return false; }   /* a passive right click casts nothing (e.g. Wind Barrier I) */
  if (slot === 'combo' && m.load && m.load.combo === 'p6frost' && (!m.ice87 || !m.ice87.c.some(q => !q.up || q.hp < q.mx - 0.01))) { if (m === G.player && G.state === 'play') shake78('combo'); return false; }
  if (slot === 'combo' && m.skin78 && skinTap78(m, ax, ay, az)) return true;   /* right click while you wear Stone Skin's plates throws them (Avalanche) */
  if (m.lv && slot === 'combo') syncLv45(m);         /* the right click's level follows yours (z45) */
  const r = castSlotRun(m, slot, ax, ay, az);
  if (!r) return r;
  rec862Cast(m, slot === 'combo' ? 'R' : (m._chg || 0) > 0 ? 'H' : 'L');   /* a cast, for the gameplay data */
  lineCast76(m, slot);                /* a right click line's tricks: Cleanse, the rain's slow */
  return r;
}
function castSlotRun(m, slot, ax, ay, az) {
  /* gates */
  if (m.disarm21 > G.time) return false;             /* can't cast: Storm's Flash shock */
  if (m.use25) { if (!m.isPlayer) return false; m.use25 = null; }   /* a cast stops your draught (the item kept); a rival drinks first (0395) */
  /* the weapon (w15) */
  m._castTok = (m._castTok || 0) + 1;
  const w = isP66(m.load[slot]) ? null : weaponOf(m), wand = w === 'wand' && slot === 'basic';   /* (a path spell has its own numbers: no generic hand tuning) */
  { const o = castOriginBase(m, _o15), d = hyp3(ax - o.x, ay - o.y, az - o.z) || 1; m.aimDy15 = (ay - o.y) / d; }
  if (wand) m._dm15 = 0.65;
  /* tuning: the tap tuning (z52) x the balance pass (b23); only castSlotCore reads it */
  const bal0 = m._bal23, kt = tap51(m, slot), kb = tune23(m, slot);
  let bal = bal0; if (kt) bal = (bal || 1) * kt; if (kb) bal = (bal || 1) * kb;
  const lcK = wand ? lcK78(m) : 0; if (lcK && !((m._chg || 0) > 0)) bal = (bal || 1) * lcK;   /* a tap hits harder, as it fires slower; a hold keeps its numbers */
  m._bal23 = bal;
  let r;
  try {
    r = castSlotCore(m, slot, ax, ay, az);
  } finally { m._dm15 = 0; m._bal23 = bal0; }
  if (!r) return r;
  if (w === 'wand' && m.cd[slot] > 0) m.cd[slot] *= wand ? 0.6 : slot === 'combo' ? 0.8 : 0.9;   /* the Wand: basic 40% quicker, right click 20% */
  if (lcK) lcPace78(m);                              /* the left click's own pace, 0.5 / 0.4 / 0.3 s by its step */
  if (m.cd[slot] > 0) (m.cdMx78 || (m.cdMx78 = {}))[slot] = slot === 'combo' && m.twin88 && m.twin88.n === 0 ? Math.max(m.cd[slot], m.twin88.t) : m.cd[slot];   /* (the HUD's cooldown sweep: the full length of this one) */
  if (wand) act15(m, 'flick'); else if (!m._echo) castMove15(m, slot);   /* (the body's move) */
  m.atk21 = G.time;                                  /* (k30: no auto block while attacking) */
  ev855(m, 'spawn', slot); if (slot === 'combo') m.rcT89 = G.time + 1.2;   /* (the weapon's events, 1630; a right click wakes it a moment, 1920) */
  if (!m._echo) pushNoise97(m.pos.x, m.pos.z, slot === 'combo' ? 0.72 : 0.42, m);
  return r;
}


/* ---------- an ultimate ---------- */
function castUlt(m, ax, ay, az) {
  if (m.disarm21 > G.time) return false;           /* disarmed (w21) */
  if (m.use25) { if (!m.isPlayer) return false; m.use25 = null; }   /* (as castSlotRun: 0395) */
  if (!m.isMon && m.load && !ultOwned68(m)) { if (m.isPlayer) shake78('ult'); if (m.isPlayer && G.time - (G.ultMsgT || 0) > 1.5) { G.ultMsgT = G.time; sfx('denied'); } return false; }   /* locked until gold gear */
  const r = !!castUltPath66(m, ax, ay, az);        /* your ultimate: the parts you own, in the tree's order */
  if (r) { m.atk21 = G.time; m.ultAt9410 = G.time; }   /* (w21; when — a rival streams through what its ultimate pulled together) */
  if (r) rec862Cast(m, 'U');                       /* v86.2 */
  if (r) {   /* the cast's pose and sound (1630), the weapon's flare time (1920) */
    act855(m, 'ultimate'); ev855(m, 'spawn', 'ultimate');
    if (m && m.load) m.ult89 = G.time + (RELT89[sigEl89(m)] || 6);
    pushNoise97(m.pos.x, m.pos.z, 1.25, m);
  }
  return r;
}

/* ---------- a bot thinks (every frame) ---------- */
function botUpdate(b, dt) {
  if (ADM99.freeze && b && !b.isPlayer && !b.isMon) { if (b.in) { b.in.x = b.in.z = 0; } return; }   /* (Admin: rivals frozen, 2230) */
  botTactics862(b, dt);                              /* feints, dodges, patience, mana kept (v86.2 rivals: what the personalities did) */
  evoDodge89(b, dt); botUpdateCore(b, dt); evoPerch89(b, dt);   /* (the genes: 1980) */                              /* moving, aiming, casting */
}
//# sourceURL=game/1-core/0670_v52_the-game-s-flow-in.js

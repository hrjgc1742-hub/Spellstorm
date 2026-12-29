/* ===== 0690_v52_damage-in-one-place.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Damage, in one place ===== */

function ownerOf(m) { return m && m.isMon && m.owner ? m.owner : m; }   /* a summon's hits count as its master's */

/* the passives: Ignition — Fire's 2/s burn (2 s); Shock — Storm's Static stacks (5, +2%/stack) & equal damage share; Thornskin — Nature's [share back, within m];
   Soul Harvest — Shadow's health back; Blessed — Light's health back ×; Undertow — soaked speed ×; Bedrock — Earth ground DR × */
const PAS28 = { kindle: 1.15, wire: [0.35, 5], thorns: [0.2, 5.5], soul: 28, bless: 2.2, undertow: 0.82, bedrock: 0.88 };
function damage(t, amt, src, key, x, y, z) {
  /* ---------- 1 · GATE ---------- */
  if (!t || t.state !== 'alive' || !(amt > 0) || G.over) return 0;
  if (ADM99.god && t === G.player && inGame()) return 0;               /* (Tools: you take no damage, 2230) */
  const s = ownerOf(src), foe = !!s && s !== t, harm = key !== 'storm';   /* (the storm ignores levels, hexes, blocks, barriers and shields) */
  if (foe && ally(t, s)) return 0;                                   /* friends, and your own summons (e7) */
  if (foe && harm && DOME25.length && domeBlock25(t, s)) return 0;   /* inside a Ward Totem's dome, hit from outside it (0395) */
  if (s && s.isMon && t.isMon && !(s.fac62 && t.fac62)) return 0;    /* monsters don't fight each other — except two bosses' sides (v62; ally() keeps a side together) */
  const adm = ADM99.on && inGame() && s && s !== t, sh0 = (t.shield || 0) + (t.jdShield94 || 0), br0 = t.barrier || 0;   /* (Tools: the Damage tab's note, 2230) */
  const amt0 = amt, pre46 = t.hp + (t.shield || 0) + (t.jdShield94 || 0) + (t.barrier || 0), hp0 = t.hp;
  /* ---------- 2 · SPELL ---------- */
  if ((key === 'burn' || key === 'arcZap') && t.ultHitT && G.time - t.ultHitT < 4.5 && src && s === t.ultBy) amt *= 0.6;   /* set off by an ultimate (b23) */
  /* ---------- 3 · CASTER ---------- */
  let lv = 1;
  if (foe && harm && s.t67 && !s.isMon) { lv = phK67(s, key); amt *= lv; }   /* the phase of the mode that cast it */
  if (src && src.isBoss && src !== t) amt *= (src.kind === 'dragon' ? BOSS_HIT39 : 1) * (t.isBoss ? 3 : 1);   /* a calamity (y39); against another boss x3, so their fight ends */
  if (foe && s.gear16) amt *= 1 + gearV16(s, 'hat');               /* your hat (g16) */
  if (foe && harm && elx25(s, 'fury')) amt *= IT25.fury;            /* a Fury Elixir (0395) */
  if (foe && harm && s.overT > 0 && s.edm88 > 0) amt *= enDmg88(s, key);   /* optional bonus (0 in reworked Energize) */
  if (foe && harm && s.rain88 > G.time) amt *= WTR88.rain.dmg;   /* under your own rain, 25% harder */
  /* ---------- 4 · TARGET ---------- */
  if (t.soakT > 0) { const els = keyEls(key); if (els.includes('storm') || els.includes('frost')) amt *= 1.2; }   /* soaked: storm and frost (e10) */
  if (harm && foe && !dot76(key)) { if (t.onGround && !t.isMon && bookOf38(t) === 'earth') amt *= PAS28.bedrock; }   /* Bedrock */
  if (harm && foe && t.fskinT > G.time) amt *= 1 - FSKIN76.dr;   /* Fireskin: -15% damage received */
  if (harm && foe && t.ice87 && t.ice87.c.some(q => q.up)) amt *= 1 - ICE87.cr.dr;   /* Snowflake Shield: -5% damage received */
  if (harm && foe && faeOn88(t)) amt *= 1 - NAT88.fae.dr;   /* Druid Spirits (Defense): -20% damage received */
  let shockPeers = null, shockBase = 0, shockN = 1;
  if (harm && foe && !dot76(key) && key !== 'wire28' && key !== 'thorn28' && key !== 'fskin28' && !s.isMon && bookOf38(s) === 'storm') {
    const curSt = t.staticT > G.time ? (t.staticN || 0) : 0, stMul = 1 + curSt * SHOCK99.perStack;
    amt *= stMul;
    const peers = [];
    for (const o of G.mages) { if (o === t || o === s || o.state !== 'alive' || (o.isMon && o.owner) || ally(o, s) || passSummon(o, s) || (DOME25.length && domeBlock25(o, s))) continue; if (hyp(o.pos.x - t.pos.x, o.pos.z - t.pos.z) <= SHOCK99.shareR && Math.abs(o.pos.y - t.pos.y) <= 6) peers.push(o); }
    if (peers.length) { shockN = peers.length + 1; amt /= shockN; shockPeers = peers; shockBase = amt0 * lv; }
    t.staticN = Math.min(SHOCK99.max, curSt + 1); t.staticT = G.time + SHOCK99.dur;
  }
  if (harm && foe && s.t67 && !s.isMon) amt *= lineMul76(s, t, key);   /* a left click line's damage tricks: Dread */
  if (harm && foe && t.overT > 0 && t.res88 > 0) amt *= enRes88(t);   /* optional DR (0 in reworked Energize) */
  if (harm && foe && elx25(t, 'stone')) amt *= IT25.stone;           /* a Stoneskin Elixir (0395) */
  if (harm && foe && t.isBoss && t.stag97 > G.time) amt *= 1.25;     /* staggered boss weakpoint bonus */
  const lvAmt = amt0 * lv;                                          /* (what the bots' trade reads) */
  /* ---------- 5 · NOTE ---------- */
  const mod = amt; rec862Hit(t, s, amt, key, foe, harm);                            /* the gameplay data (before the hit says who hit whom) */
  evoHit89(t, src, s, amt, key, foe, harm);                         /* what hurt you, by delivery; the rivals' fitness */
  if (foe && s.load) { t.hitBy38 = s; t.hitT38 = G.time; }          /* who hit whom last: the Yeti, the Golem and the Leviathan go for your foe */
  trade862(t, s, lvAmt);                                            /* the rivals' trade: what their retreat reads */
  /* ---------- 6 · ABSORB, outside in ---------- */
  if (foe && harm && !dot76(key) && wardOn9411(t)) { amt = ward9411(t, amt, s, key, x, y, z); if (amt <= 0.01) { t.hurtT = Math.min(t.hurtT, 0.3); amt = 0; } }   /* the pieces of a shield soak it */
  let arcShDone = false;
  if (amt > 0 && harm && t.barrier > 0 && s !== t && !(t.pierce21 && t.pierce21 === key)) {   /* a barrier; a Mortis Hex passes it (e9) */
    const shAdd = foe && arc27(s, key) && !dot76(key) ? ARC27.shFlat : 0;   /* Arcane Passive: +5 flat to barriers */
    const a = Math.min(t.barrier, amt + shAdd); t.barrier -= a; amt = shAdd ? Math.min(amt, Math.max(0, amt + shAdd - a)) : Math.max(0, amt - a);
    if (shAdd > 0) { arcShDone = true; if (typeof arcShieldFx27 === 'function') arcShieldFx27(t, x, y, z); }
    if (t.isPlayer) G.dnums.push({ x: t.pos.x + 0.2, y: t.pos.y + 2.6, z: t.pos.z, v: Math.round(a), col: '#ffe9a0', t: 0 });   /* your barrier soaking a hit (your own hits show one merged number: z46) */
    if (t.barrier <= 0.01) barrierBreak9(t);
    if (amt <= 0.01) { t.hurtT = Math.min(t.hurtT, 0.3); amt = 0; }
  }
  let r = 0;
  if (amt > 0) {
    /* ---------- 7 · APPLY ---------- */
    if (t.isMon && s && !s.isMon) t.contrib.set(s, (t.contrib.get(s) || 0) + Math.min(amt, t.hp));   /* who earns the monster's loot (e5) */
    if (t.isBoss && foe) thrAdd97(t, s, Math.min(amt, t.hp));       /* the boss's threat — the health this hit took, once (thrAdd97, 0230) */
    const pre = t.hp + t.shield + (t.jdShield94 || 0);
    r = applyHit(t, amt, s, key, x, y, z, arcShDone);               /* the mana shield, then health, feedback, elimination */
    /* ---------- 8 · AFTER: the hit reached the shield or health ---------- */
    ultMeter8(t, s, key);                                           /* a hit by an ultimate marks its foe (e8) */
    flinch60(t, pre - (t.hp + t.shield + (t.jdShield94 || 0)), x, z); /* the body flinches away from the hit */
    if (foe && harm && s.gear16 && !s.isMon) { const dealt = pre - Math.max(0, t.hp) - t.shield - (t.jdShield94 || 0); if (dealt > 0) { if (s.gear16.hat) wear25(s, 'hat', dealt * WEAR25.hat); if (hasPerk25(s, 'relic', 'leech') && s.state === 'alive') s.hp = Math.min(s.maxHp, s.hp + dealt * PK25.leech); } }   /* the hat wears with what it adds to; a Leeching ring heals you (0395) */
    if (foe && harm) { const dealt99 = pre - (Math.max(0, t.hp) + t.shield + (t.jdShield94 || 0)); if (s.twin88 && (key === 'windBlade' || key === 'tailcut88')) twinHit88(s); frostHit76(s, t, key, r); if (key === s.load?.basic) lineHit76(s, t, key, r, amt); if (!s.isMon && bookOf38(s) === 'nature' && !dot76(key) && key !== 'bud76' && key !== 'thorn28' && (key === 'thornDart' || key === 'tree99' || key === 'fae88')) natHit76(s, t, dealt99 > 0 ? dealt99 : amt); }   /* mastery & Blossom bud stacks */
    if (foe && harm && !dot76(key)) pas28(s, src, t, key, lvAmt);   /* Live Wire, Thornskin */
    if (t.isBoss && foe && harm && typeof bossStagAdd97 === 'function') bossStagAdd97(t, pre - (t.hp + t.shield + (t.jdShield94 || 0)));
  }
  /* ---------- 8 · AFTER: every hit past the gate, blocked or not ---------- */
  hitFeel46(t, src, pre46, hp0);                                    /* your damage numbers, a tiny freeze on a big hit (z46) */
  if (foe && src === s && t.state !== 'alive' && !s.isMon && bookOf38(s) === 'shadow') heal9(s, PAS28.soul);   /* Soul Harvest: a foe you finished yourself (not your summons) */
  if (foe && harm && key === 'stoneBullet' && !s.isMon && s.t67 && key === s.load?.basic && line67(s, 'l') && (t.state === 'alive' || r > 0)) earthHit78(s, t, amt0 * (heavyMul78(s) || 1));   /* Aftershock uses pre-DR base (no double DR or barrier swallow) */
  if (foe && harm && (key === 'arcaneBolt' || key === 'arcEcho27')) arcHit27(s, t, key);   /* a Mana Shot's Arcana (2120) */
  if (foe && harm && !dot76(key) && key !== 'fskin28' && key !== 'thorn28' && !s.isMon && bookOf38(s) === 'fire' && t.state === 'alive') fireBurn76(t, s);   /* Fire passive: 2 DOT/s for 2 s */
  if (shockPeers && shockPeers.length) {
    for (const q of shockPeers) {
      if (q.state !== 'alive') continue;
      const qs = q.staticT > G.time ? (q.staticN || 0) : 0, qMul = 1 + qs * SHOCK99.perStack; q.staticN = Math.min(SHOCK99.max, qs + 1); q.staticT = G.time + SHOCK99.dur;
      if (see66(t.pos.x, t.pos.z, 150)) G.bolts.push({ pts: [t.pos.x, t.pos.y + 1.1, t.pos.z, (t.pos.x + q.pos.x) / 2 + fxr83(-0.35, 0.35), (t.pos.y + q.pos.y) / 2 + 1.45, (t.pos.z + q.pos.z) / 2 + fxr83(-0.35, 0.35), q.pos.x, q.pos.y + 1.1, q.pos.z], t: 0, life: 0.2, seed: Math.floor(FXR18() * 1e5), w: 0.55 });
      damage(q, (shockBase * qMul) / shockN, s, 'wire28', q.pos.x, q.pos.y + 1.1, q.pos.z);
    }
  }
  if (adm) note99(s, t, key, amt0, mod, Math.max(0, sh0 - (t.shield || 0) - (t.jdShield94 || 0)), Math.max(0, br0 - (t.barrier || 0)), Math.max(0, hp0 - (t.state === 'alive' ? t.hp : 0)));   /* (Tools: the Damage tab, 2230) */
  return r;
}
/* after a hit lands (a + its strength): Nature's Thornskin & Fire's Fireskin rebound (Storm's Shock runs in damage() step 4/8) */
function pas28(s, src, t, key, a) {
  /* Nature passive replaced by Blossom (1090); Thornskin removed from nature */
  if (key !== 'fskin28' && key !== 'thorn28' && !t.isMon && t.fskinT > G.time && src && src.pos && src.state === 'alive' && src !== t) {
    if (see66(src.pos.x, src.pos.z, 120)) {
      burst(src.pos.x, src.pos.y + 1, src.pos.z, FIR66, 8, 3, 0.35, 0.14, -3);
      G.streaks.push({ x0: t.pos.x, y0: t.pos.y + 1.15, z0: t.pos.z, x1: src.pos.x, y1: src.pos.y + 1.05, z1: src.pos.z, t: 0, life: 0.2, col: [1, 0.56, 0.14], w: 0.2 });
    }
    damage(src, a * FSKIN76.rebound, t, 'fskin28', src.pos.x, src.pos.y + 1, src.pos.z);
  }
}
//# sourceURL=game/6-spells/0690_v52_damage-in-one-place.js

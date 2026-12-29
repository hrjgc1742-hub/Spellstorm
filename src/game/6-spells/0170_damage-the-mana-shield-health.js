/* ===== 0170_damage-the-mana-shield-health.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Damage: the mana shield, health, elimination ===== */
function applyHit(t, amt, src, key, hx, hy, hz, arcShDone) {
  if (t.state !== 'alive' || !(amt > 0) || G.over) return 0;
  let a = amt, absorbed = 0;
  if (key !== 'storm') {
    t.shieldDelay = SHIELD_DELAY;
    const F = src && src !== t ? lineFx76(src, key) : null;   /* a line's Breaker / Pierce */
    const bypass = (t.pierce21 && t.pierce21 === key) || (key === 'burn' && t.burnEm76) || key === 'curse76' || key === 'decay76' || skipBub88(src, key);
    if ((t.shield > 0 || t.jdShield94 > 0) && !bypass) {
      const shAdd = !arcShDone && src && src !== t && typeof arc27 === 'function' && arc27(src, key) && !dot76(key) ? ARC27.shFlat : 0;   /* Arcane Passive: +5 flat to shields */
      const leak = F ? a * F.prc : 0, k = (1 + (F ? F.brk : 0)) / bubK88(t); let want = (a - leak) * k + shAdd, got = 0, base0 = t.shield;
      if (t.jdShield94 > 0) { const j = Math.min(t.jdShield94, want); t.jdShield94 -= j; want -= j; got += j; }
      if (want > 0 && t.shield > 0) { const b = Math.min(t.shield, want); t.shield -= b; want -= b; got += b; }
      absorbed = got; a = shAdd ? Math.min(a, leak + want / k) : leak + want / k; t.deflected += absorbed; wear25(t, 'cape', absorbed * WEAR25.cape); bubHit76(t, hx, hy, hz, absorbed, F); bubCol99(t, key, src, absorbed, a <= 0);
      if (shAdd > 0 && typeof arcShieldFx27 === 'function') arcShieldFx27(t, hx, hy, hz);
      if (base0 > 0 && t.shield <= 0.01) { t.shield = 0; shieldBreak(t, src); } else if (a <= 0) absorbFx99(t, hx, hy, hz, key, src);   /* (absorbed, not deflected) */
    } else if (F && F.open) a *= 1 + F.open;   /* (no bubble: Pierce hits harder) */
  }
  const hp099 = t.hp; t.hp -= a; t.hurtT = 0; if (a > 0) t.flash = 0.12;
  if (a >= 6 && key !== 'burn' && key !== 'storm' && t.regenT > 0) t.regenT = 0;   /* (the blueprint: burns, the storm and small hits no longer break it) */
  if (src && src !== t) { t.lastHit = src; t.lastHitKey = key; src.dmgDealt += absorbed + Math.min(Math.max(0, a), Math.max(0, hp099)); }
  if (src && src.isPlayer && src !== t) {
    G.hitT = 0.14; G.hitShield = a <= 0; G.shownT[t.id] = 3.5;
    /* (no separate shield and health numbers here — hitFeel46, shows one merged number per foe) */
    if (key !== 'burn' || FXR18() < 0.4) sfx(a > 0 ? 'hit' : 'hitShield');   /* (a sound's die is the look dice) */
  }
  if (t.isPlayer) {
    if (a > 0) G.hurt = Math.min(1, G.hurt + a / (key === 'storm' ? 120 : 40));
    if (absorbed > 0) G.shieldFx = Math.min(1, G.shieldFx + absorbed / 30);
    if (src && src !== t) { G.hurtDirs.push({ x: src.pos.x, z: src.pos.z, t: 0, sh: a <= 0 }); if (G.hurtDirs.length > 6) G.hurtDirs.shift(); }
    if (key !== 'storm' && a > 0) { sfx('hurt'); G.shake = Math.max(G.shake, Math.min(0.4, a / 60)); }
    if (absorbed > 0 && !G.tips.deflect) G.tips.deflect = 1;
  }
  if (t.isBot && src && src !== t) { t.ai.threat = src; t.ai.threatT = 5; }
  if (a > 0 && key !== 'storm' && key !== 'burn' && src && src !== t) pushNoise97(t.pos.x, t.pos.z, clamp(0.35 + a * 0.015, 0.4, 0.9), src);
  if (t.hp <= 0) eliminate(t, src && src !== t ? src : null, key);
  return a;
}
function eliminateCore(m, src, key) {   /* (called by eliminate) */
  if (m.state !== 'alive') return;
  m.state = 'dead'; m.hp = 0; m.shield = 0; m.jdShield94 = 0; m.place = G.alive; G.alive--; m.diedAt = G.mt;
  if (src) { src.kills++; if (hasPerk25(src, 'relic', 'echo')) src.mana = src.mana95 = src.maxMana; }   /* an Echoing ring: a kill fills your mana (0395) */
  burst(m.pos.x, m.pos.y + 1, m.pos.z, m.col.robe, 30, 8, 1.0, 0.45, 2);
  burst(m.pos.x, m.pos.y + 1, m.pos.z, m.col.orb, 30, 10, 0.9, 0.3);
  look83(() => { for (let i = 0; i < 16; i++) part(m.pos.x + rnd(-0.5, 0.5), m.pos.y + rnd(0.2, 1.8), m.pos.z + rnd(-0.5, 0.5), rnd(-0.3, 0.3), rnd(2, 5), rnd(-0.3, 0.3), rnd(1.5, 2.5), 0.3, 0.05, 0.85, 0.9, 1, 1, -1, 0.3); });   /* (the look dice) */
  G.rings.push({ x: m.pos.x, y: m.pos.y + 0.2, z: m.pos.z, t: 0, life: 0.6, R: 4, col: m.col.orb });
  sfx(src && src.isPlayer ? 'kill' : 'elim', m.pos);
  pushNoise97(m.pos.x, m.pos.z, 1.5, src);
  dropLoot(m);
  if (m.isPlayer) onPlayerDeath(src, key);
  else if (src && src.isPlayer) banner(`Eliminated ${m.name}`, `${src.kills} elimination${src.kills > 1 ? 's' : ''}`, [1, 0.85, 0.5]);
  checkEnd();
}
//# sourceURL=game/6-spells/0170_damage-the-mana-shield-health.js

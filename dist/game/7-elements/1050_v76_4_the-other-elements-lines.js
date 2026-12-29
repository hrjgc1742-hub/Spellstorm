/* ===== 1050_v76_4_the-other-elements-lines.js · 7 Elements ===== */ 'use strict';
/* ===== The other elements' lines (Copilot's draft, 16 Nov — Rodzell reviews it) ===== */
/* a foe's cooldown for one trick (the count of every Nth hit, cnt76, went with Wind's old Updraft) */
function cd76(t, s, q, sec) {
  const M = t.lc76 || (t.lc76 = new WeakMap()), e = M.get(s) || {}; M.set(s, e);
  const k = 'cd_' + q; if (G.time < (e[k] || 0)) return false; e[k] = G.time + sec; return true;
}
function seen76(t) { return t.dist < 110 || t.isPlayer; }

/* step 4 of damage: the left click's damage tricks */
function lineMul76(s, t, key) {
  if (!s.t67 || key !== s.load.basic || !line67(s, 'l')) return 1;
  let k = 1;
  if (key === 'spark') k *= stormMul76(s, t);   /* Electric: Surge's 30% */
  if (key === 'stoneBullet') k *= heavyMul78(s);   /* Earth: Heavy Hands, while you wear Stone Skin's plates */
  return k;
}
/* step 8 of damage: the hit reached the foe — the left click's tricks (a: what reached the bubble and health) */
let IN76 = false;
function lineHit76(s, t, key, r, a) {
  if (IN76 || !s.t67 || key !== s.load.basic || !line67(s, 'l') || t.state !== 'alive' && !(r > 0)) return;
  const M = mode67(s, 'l'); if (!M || !M.fx) return;
  IN76 = true;
  try {
    /* Fire: Rodzell's burn, Ember and Hellfire */
    if (key === 'fireBolt' && fireLine76(s)) fireHit76(s, t, r);
    /* Ice: an Icicle hit ices the ground at the foe's feet — Black Ice (v87; the chill comes from damage() itself) */
    if (key === 'iceShard') iceHit87(s, t);
    /* (Electric: v88's Surge and Rapid work in the Spark itself) */
    /* Nature: Blossom bud stacking runs in damage() step 8 for Leaf Blade, Treants, and Druid Spirits */
    /* Shadow: Rodzell's Curse and Decay, and Sacrifice's heal from his right click */
    if (key === 'shadowBolt') shdHit76(s, t, a || r || 0);
    /* (Light: Focus and Spotlight work in the bolt itself — TAP34.lightBolt) */
    /* Wind: Gust's blow back every 4th hit */
    if (key === 'windBlade') windHit78(s, t);
    /* (Water: Splash and Pressure shape the jet itself — jet78) */
    /* Earth: Aftershock runs in damage() step 8 with pre-DR base (no double DR); Roll lives in the stone's landing */
  } finally { IN76 = false; }
}

/* the right click's tricks: on a cast (castSlot) */
function lineCast76(m, slot) {
  if (slot !== 'combo' || !m.load || !line67(m, 'r')) return;
  /* (Water's old Cleanse and Downpour went with its draft line: the aimed rain's Bubble and Cleanse) */
  stormCast76(m);   /* Electric: Energetic's run, Overload */
}
//# sourceURL=game/7-elements/1050_v76_4_the-other-elements-lines.js

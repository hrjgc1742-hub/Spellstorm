/* ===== 0280_v14_water-earth-the-elements-their.js · 7 Elements ===== */ 'use strict';
/* ===== Water & Earth: the elements, their spell entries, Water Jet, Stone Bullet, soaking ===== */
ELEM.water = { name: 'Water', col: [0.22, 0.58, 1.0] };
ELEM.earth = { name: 'Earth', col: [0.78, 0.55, 0.3] };
const WTR_COL = ELEM.water.col, ERT_COL = ELEM.earth.col;
const EL11 = ['arcane', 'fire', 'frost', 'storm', 'nature', 'shadow', 'light', 'wind', 'water', 'earth'];

/* ---------- riders: what one hit of an element does — only Water's soak is left (Water Jet) ---------- */
function erider(t, el, src) {
  if (!t || t.state !== 'alive' || !src || t === src) return;
  if (el === 'water') t.soakT = Math.max(t.soakT || 0, 3);
}
/* which elements a damage key belongs to (spell, weapon attack or ultimate) */
function keyEls(key) { const s = SP[key]; if (s) return s.el ? [s.el] : []; return (WULT_EL && WULT_EL[key]) || []; }
const WULT_EL = { wire28: ['storm'], thorn28: ['nature'] };   /* (and the passives' own hits: 0690) */

/* ---------- the spells ---------- */
Object.assign(SP, {
  waterJet: { el: 'water', name: 'Water Jet', cost: 4, cd: 0.24, range: 74, spd: 85 /* was 74 */, desc: 'Quick jets of water that soak foes and nudge them back' },
  healingRain: { el: 'water', name: 'Healing Rain', cost: 22, cd: 14, range: 999, spd: 0, desc: 'Rain falls around you for 4 s: you and allies heal, foes are soaked' },
  stoneBullet: { el: 'earth', name: 'Stone Bullet', cost: 6, cd: 0.5, range: 70, spd: 52 /* was 64 — the heaviest, the slowest */, desc: 'A heavy stone that drops over distance and staggers whoever it hits' }
});
BASICS.splice(8, 0, 'waterJet', 'stoneBullet');
COMBOS.push('healingRain');

/* ---------- small helpers ---------- */
function hit10(q, key, m, dmg, els, pw, x, y, z) {
  const th = damage(q, dmg, m, key, x === undefined ? q.pos.x : x, y === undefined ? q.pos.y + 1.1 : y, z === undefined ? q.pos.z : z);
  if (th > 0) for (let i = 0; i < els.length; i++) erider(q, els[i], m);
  return th;
}

/* ---------- casting ---------- */
function cast2WaterEarth10(m, id, slot, o, dx, dy, dz, ax, ay, az, lv, M, col, P) {
  const c = m._chg || 0;
  switch (id) {
    case 'waterJet': { if (m.t67 && line67(m, 'l') && jet78(m, id, o, dx, dy, dz, ax, ay, az, M, col)) return true;   /* Splash up close, Pressure far off */
      const p = P('jet', 85 + 6 * (lv - 1) + 30 * c, 74 / 85, 6.5 * (1 + 1.6 * c), 0.24 + 0.25 * c); p.pierce = []; p.pn = lv >= 3 ? 1 : 0; p.push = 2 + 10 * c; p.big = c >= 0.6; sfx('steam', o); return true; }
    case 'healingRain': return rain88(m, ax, ay, az);   /* Rodzell's rain — where you aim, 12 s, you hit harder under it */
    case 'stoneBullet': { const p = P('pebble', 52 + 6 * (lv - 1) + 30 * c, 1.8 * 64 / 52, 11 * (1 + 1.7 * c), 0.26 + 0.28 * c); p.grav = 6 * (52 / 64) ** 2;   /* (was 64 m/s; the same arc, slower) */ p.pw = 1 + c; p.big = c >= 0.6; sfx('thud', o); if (m.dist < 70 || m.isPlayer) dig19(m); return true; }
  }
  return false;
}
const NEW10 = { waterJet: 1, healingRain: 1, stoneBullet: 1 };
function chargedWaterEarth10(m, id, slot, o, dx, dy, dz, ax, ay, az, lv, M, col, P, c) { if (NEW10[id]) return cast2(m, id, slot, o, dx, dy, dz, ax, ay, az, lv, M, col, P); return false; }

PK.jet = { pre: false,
  hit(p, m, x, y, z) { if (p.pierce.includes(m)) return 'pass'; p.pierce.push(m); if (hit10(m, p.key, p.owner, p.dmg, ['water'], 1, x, y, z) > 0) { const sp = hyp(p.vx, p.vz) || 1; shove9(m, p.vx / sp, p.vz / sp, p.push, 1.5); } burst(x, y, z, WTR_COL, 10, 4, 0.35, 0.16, 6); return p.pierce.length > p.pn ? 'consume' : 'pass'; },
  solid(p) {   /* (Splash's droplets and Pressure's jet have their own: 1130) */
    if (p.drop78) { instDir15('ball', p.x, p.y, p.z, 0.12, p.vx, p.vy, p.vz, 0, WTR_COL, 0.5, 1, 1, 1.8); return; }
    if (p.press78) { instDir15('ball', p.x, p.y, p.z, 0.12, p.vx, p.vy, p.vz, 0, [0.75, 0.9, 1], 0.9, 1, 1, 6); return; }
    instDir15('ball', p.x, p.y, p.z, (p.big ? 0.3 : 0.19), p.vx, p.vy, p.vz, 0, WTR_COL, 0.45, 1, 1, 2.2); } };
PK.pebble = {
  hit(p, m, x, y, z) { hit10(m, p.key, p.owner, p.dmg, ['earth'], p.pw || 1, x, y, z); burst(x, y, z, ERT_COL, p.small ? 4 : 9, 3, 0.3, 0.15, 10); if (p.big && see66(x, z, 130)) { G.rings.push({ x, y: groundAt(x, z, y + 1.5) + 0.08, z, t: 0, life: 0.32, R: 2.6, col: ERT_COL, shock99: true }); chunks18(x, y + 0.15, z, 0.6, 4, 'rock', C18.dust, C18.dustEnd, 0, 0.24); } return 'consume'; },
  world(p, x, y, z) { burst(x, y, z, ERT_COL, p.small ? 3 : 8, 3, 0.3, 0.14, 10); if (p.big && see66(x, z, 130)) { G.rings.push({ x, y: groundAt(x, z, y + 1.2) + 0.08, z, t: 0, life: 0.32, R: 2.4, col: ERT_COL, shock99: true }); chunks18(x, y + 0.15, z, 0.55, 4, 'rock', C18.dust, C18.dustEnd, 0, 0.22); } roll78(p, x, y, z); },   /* (it rolls on: 1140) */
  solid(p) { const s = p.small ? 0.5 : p.big ? 1.6 : 1; instYaw15('rock', p.x, p.y, p.z, 0.22 * s, G.time * 9 + p.t, G.time * 7, 0, [0.52, 0.42, 0.32], 0); } };


/* ---------- statuses: soaked ---------- */
function status10(m, dt) {
  if (m.soakT > 0) { m.soakT -= dt; if (m.dist < 60 && FXR18() < dt * 10) part(m.pos.x + fxr83(-0.35, 0.35), m.pos.y + fxr83(0.6, 1.9), m.pos.z + fxr83(-0.35, 0.35), 0, -1, 0, 0.5, 0.08, 0.04, 0.5, 0.75, 1, 0.9, 9, 0); }
}

/* ---------- bots: when to use the new utility spells ---------- */

function botCast(b, t) {
  const ai = b && b.ai, g = ai && ai.g89, gn = g && t && ai.P, w0 = gn && ai.castWait, R0 = gn && ai.P.R;   /* (its genes, 1980: gene 15 casts its zone spells from further; its tempo, spellComboChaining) */
  if (gn && g[15] > 0.5) { const rc = recipes89()[bookOf38(b) + '_R']; if (rc && (rc.delivery === 'GroundZone' || rc.delivery === 'SkyDrop')) ai.P.R = R0 * (1 + (g[15] - 0.5) * 2); }
  let r;
  try {
    const c = b.load.combo;
    if (c === 'healingRain' && b.t67 && line67(b, 'r')) {   /* the aimed rain — on itself when hurt, else on its foe when it is within 25 m */
      const hurt = b.hurtT < 1.0 || b.hp < 0.6 * b.maxHp;
      if (hurt && b.cd.combo <= 0 && b.mana >= SP.healingRain.cost) castSlot(b, 'combo', b.pos.x, b.pos.y, b.pos.z);
      else if (!(t && t.state === 'alive' && hyp(t.pos.x - b.pos.x, t.pos.z - b.pos.z) < (typeof WTR88 !== 'undefined' && WTR88.rain ? WTR88.rain.bot : WTR78.rain.range))) { const cd = b.cd.combo; b.cd.combo = Math.max(cd, 0.01); botCastBase(b, t); b.cd.combo = cd; }
      else r = botCastBase(b, t);
    } else r = botCastBase(b, t);
  } finally { if (gn) ai.P.R = R0; }
  if (gn && ai.castWait > w0 + 0.05) { let k = 1.25 - 0.5 * g[5]; if ((t.castT || 0) > 0 || (t.chg || 0) > 0) k *= 1.2 - 0.4 * g[4]; ai.castWait *= k; }
  return r;
}
//# sourceURL=game/7-elements/0280_v14_water-earth-the-elements-their.js

/* ===== 0270_v13_light-wind-the-elements-their.js · 7 Elements ===== */ 'use strict';
/* ===== Light & Wind: the elements, their spell entries, Wind Blade, the barrier and the dash ===== */
ELEM.light = { name: 'Light', col: [1.0, 0.86, 0.42] };
ELEM.wind = { name: 'Wind', col: [0.48, 0.95, 0.78] };
const LGT_COL = ELEM.light.col, LGT_W = [1, 0.97, 0.82], WND_W = [0.86, 1, 0.95];
Object.assign(SP, {
  lightBolt: { el: 'light', name: 'Light Bolt', cost: 5, cd: 0.28, range: 90, spd: 84, desc: 'Bolts of light that pierce through the first foe they hit' },
  holyShield: { el: 'light', name: 'Holy Shield', cost: 22, cd: 14, range: 999, spd: 0, desc: 'A barrier of light that soaks up the next 16 damage (26 at level 3)' },
  windBlade: { el: 'wind', name: 'Wind Blade', cost: 5, cd: 0.3, range: 60, spd: 130 /* was 110 */, desc: 'Razor-thin blades of air that cut through every foe in a line' },
  tailwind: { el: 'wind', name: 'Tailwind', cost: 18, cd: 6, range: 999, spd: 0, desc: 'A rush of wind carries you forward, knocking foes aside; the slipstream it leaves cuts anyone in it' }
});
BASICS.splice(6, 0, 'lightBolt', 'windBlade');
COMBOS.splice(6, 0, 'holyShield', 'tailwind');

/* ---------- helpers ---------- */
function heal9(m, x) {
  if (!m || m.state !== 'alive' || !(x > 0)) return 0; const h = Math.min(m.maxHp - m.hp, x); if (h <= 0) return 0; m.hp += h;
  if (h >= 1 && (m.isPlayer || m.dist < 40)) G.dnums.push({ x: m.pos.x - 0.3, y: m.pos.y + 2.3, z: m.pos.z, v: '+' + Math.round(h), col: '#7dff9a', t: 0 });
  return h;
}
function shove9(q, ux, uz, h, up) { if (q.isBoss) { h *= 0.25; up *= 0.3; } else if (q.isMon) h *= 0.6; knock60(q, ux * h, up || 3.5, uz * h); }   /* (knock60) */
function pull9(q, cx, cz, s, dt) { const dx = cx - q.pos.x, dz = cz - q.pos.z, d = hyp(dx, dz); if (d < 0.6 || q.isBoss) return; const k = Math.min(d, s * dt); q.pos.x += dx / d * k; q.pos.z += dz / d * k; collideMage(q); }
function dashDir9(m) { let x = m.in.x, z = m.in.z; const l = hyp(x, z); if (l < 0.2) { x = Math.sin(m.yaw); z = Math.cos(m.yaw); return [x, z]; } return [x / l, z / l]; }

/* ---------- casting ---------- */
function cast2LightWind9(m, id, slot, o, dx, dy, dz, ax, ay, az, lv, M, col, P) {
  const c = m._chg || 0;
  switch (id) {
    case 'holyShield': return holyShield77(m, c);   /* Light's line — Holy Shield → Bulwark → Sunburst */
    case 'tailwind': return wbar78(m, c);   /* Wind's dash — Tailwind, Twin Gale (the barrier itself is a passive) */
    case 'windBlade': {
      if (c >= WND78.mini.c) return miniNado19(m, o, dx, dz, 7 * M * (1 + 1.6 * c) * Math.max(1, windTap88(m)) * WND78.mini.k);   /* (charged from 60%: a mini-nado, 1120) */
      const n = lv >= 3 ? 2 : 1, yaw0 = Math.atan2(dx, dz), cp = Math.sqrt(Math.max(0, 1 - dy * dy));
      for (let i = 0; i < n; i++) { const a = yaw0 + (n === 2 ? (i ? 0.07 : -0.07) : 0), p = spawnProj(m, 'windblade', id, o, Math.sin(a) * cp, dy, Math.cos(a) * cp, (130 + 12 * (lv - 1)) * windSpd88(m), 0.62 * 110 / 130 / windSpd88(m), 7 * M * (c > 0 ? (1 + 1.6 * c) * Math.max(1, windTap88(m)) : windTap88(m)), 0.3 + 0.4 * c, col);   /* (faster blades; Step I's tap 75%) */ p.mul = M; p.pierce = []; p.kb = 10 * c; p.big = c >= 0.6; }
      sfx('wind', o); return true;
    }
    
  }
  return false;
}
function chargedLightWind9(m, id, slot, o, dx, dy, dz, ax, ay, az, lv, M, col, P, c) {
  if (id === 'holyShield' || id === 'windBlade' || id === 'tailwind') return cast2(m, id, slot, o, dx, dy, dz, ax, ay, az, lv, M, col, P);
  return false;
}

PK.windblade = {
  pre: true,
  hit(p, m, x, y, z) { if (p.pierce.includes(m)) return 'pass'; p.pierce.push(m); damage(m, p.dmg, p.owner, p.key, x, y, z); if (p.kb > 0) { const sp = hyp(p.vx, p.vz) || 1; shove9(m, p.vx / sp, p.vz / sp, p.kb, 3.5); } burst(x, y, z, WND_W, 8, 4, 0.3, 0.18, -1, 'wind'); return 'pass'; },
};


/* ---------- statuses: the barrier, the dash ---------- */
function barrierBreak9(t) {
  t.barrier = 0; t.barrierT = 0;
  if (t.dist < 90 || t.isPlayer) { burst(t.pos.x, t.pos.y + 1.2, t.pos.z, LGT_COL, 30, 6, 0.5, 0.25); sfx('shieldBreak', t.pos); }
  if (t.barrierBoom) { t.barrierBoom = false; const by = t.barrierBy && t.barrierBy.state === 'alive' ? t.barrierBy : t; for (const q of foesNear(by, t.pos.x, t.pos.z, 6, false)) damage(q, t.boom77 || 10, by, t.boom77 ? 'sunburst77' : 'holyShield', q.pos.x, q.pos.y + 1, q.pos.z); G.rings.push({ x: t.pos.x, y: t.pos.y + 0.2, z: t.pos.z, t: 0, life: 0.4, R: 6, col: LGT_COL });   /* (Sunburst — it bursts, it doesn't blind) */ flash(t.pos.x, t.pos.y + 1.5, t.pos.z, 12, LGT_COL, 1.4); }
}
function status9(m, dt) {
  if (m.barrierT > 0) { m.barrierT -= dt; if (m.barrierT <= 0 && m.barrier > 0) { if (m.barrierBoom) barrierBreak9(m); else m.barrier = 0; } }
  if (m.dashT > 0) {
    m.dashT -= dt; const sp = 38; m.vel.x = m.dashX * sp; m.vel.z = m.dashZ * sp;
    if (m.dist < 80 && FXR18() < 0.9) part(m.pos.x + fxr83(-0.4, 0.4), m.pos.y + fxr83(0.3, 1.6), m.pos.z + fxr83(-0.4, 0.4), -m.dashX * 6, fxr83(0, 1), -m.dashZ * 6, 0.35, 0.3, 0.9, WND_W[0], WND_W[1], WND_W[2], 0.5, 0, 2, true);
    if (m.dash78) dashCut88(m);   /* (Tailwind's wind cuts foes you pass) */
    if (m.dashT <= 0) { m.vel.x *= 0.45; m.vel.z *= 0.45; if (m.dash78) dashEnd78(m); }   /* (Updraft where Wind's dash ends) */
  }
}

/* ---------- visuals ---------- */
function buildFX9(far) {
  for (const m of G.mages) {
    if (m.state !== 'alive' || m.dist > 90) continue;
    if (m.barrier > 0) { const k = clamp(m.barrier / (m.barrierMax || 35), 0.3, 1), a = 0.25 + 0.15 * Math.sin(G.time * 5); sprite(m.pos.x, m.pos.y + 1.1, m.pos.z, 1.5, LGT_COL[0], LGT_COL[1], LGT_COL[2], a * k, false, 4); }
  }
}
function lights9(add) {
  for (const m of G.mages) if (m.state === 'alive' && m.barrier > 0 && m.dist < 60) add(m.pos.x, m.pos.y + 1.2, m.pos.z, 5, LGT_COL, 0.6);
  for (const E of G.p66 || []) if ((E.k === 'tor78' || E.k === 'mini19') && E.fire19 > 0.1 && see66(E.x, E.z, 160)) add(E.x, E.y + (E.k === 'tor78' ? 5 : 2), E.z, E.k === 'tor78' ? 22 : 9, [1, 0.5, 0.15], 1.5 * E.fire19);   /* (a firenado lights what is round it: v2.19) */
}
//# sourceURL=game/7-elements/0270_v13_light-wind-the-elements-their.js

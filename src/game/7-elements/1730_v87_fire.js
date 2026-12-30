/* ===== 1730_v87_fire.js · 7 Elements ===== */ 'use strict';
/* ===== Fire, step by step ===== */

/* ---------- Fire Bolt's hold: distance-adaptive AOE flamethrower (near = wide cone & less mana; far = thin jet & more mana) ---------- */
const FT87 = {
  tick: 0.5, mana: 6, manaMin: 6, manaMax: 12, range: 30, nearD: 4, farD: 30, coneNear: 0.56, coneFar: 0.09, cone: 0.36,
  k: 0.8, w: 0.3, most: 1, stop: 0, key: 'fireBolt', el: 'fire', scar: 'burn', hsfx: 'fireball', sfx: 'fireball',
  name: 'Flamethrower',
  card: 'Hold 0.5 s: pours a continuous AOE flamethrower up to 30 m. Nearer targets get a wide sweeping cone for less mana (6 every ½ s); farther targets narrow it into a focused jet for more mana (up to 12 every ½ s).',
  cost: '6 to 12 mana every ½ s depending on distance (less near, more far). Stops when you let go or run out of mana.'
};
FT87.coneOf = (d) => lerp(FT87.coneNear, FT87.coneFar, clamp((d - FT87.nearD) / (FT87.farD - FT87.nearD), 0, 1));
FT87.manaOf = (m, L) => +(lerp(FT87.manaMin, FT87.manaMax, L && L.ftU !== undefined ? L.ftU : 0.5)).toFixed(2);
STREAM87.fireBolt = FT87;
const _fo87 = { x: 0, y: 0, z: 0 };
FT87.ray = function (m, L) {
  const o = lzFrom85(m, _fo87), A = lzAim85(m, L);
  let dx = A.x - o.x, dy = A.y - o.y, dz = A.z - o.z; const l = hyp3(dx, dy, dz) || 1; dx /= l; dy /= l; dz /= l;
  const maxLen = o.wall ? 0.6 : rayEnd(o, dx, dy, dz, FT87.range);
  let targetD = maxLen;
  if (!o.wall) {
    let nearFoe = Infinity;
    for (const q of G.mages) {
      if (q === m || q.state !== 'alive' || ally(q, m) || passSummon(q, m)) continue;
      const hy = q.isMon ? (q.hitY || 1) : 1.05;
      const ex = q.pos.x - o.x, ey = q.pos.y + hy - o.y, ez = q.pos.z - o.z, d = hyp3(ex, ey, ez);
      if (d > 0.2 && d <= maxLen + 1.5 && (ex * dx + ey * dy + ez * dz) / d > 0.78 && d < nearFoe) nearFoe = d;
    }
    if (nearFoe < Infinity) targetD = nearFoe;
  }
  const wantD = clamp(targetD, FT87.nearD, FT87.farD);
  L.ftDist = L.ftDist === undefined ? wantD : lerp(L.ftDist, wantD, 0.28);
  const u = clamp((L.ftDist - FT87.nearD) / (FT87.farD - FT87.nearD), 0, 1);
  L.ftU = u;
  L.ftCone = lerp(FT87.coneNear, FT87.coneFar, u);
  L.near = true;
  const len = o.wall ? 0.6 : Math.min(maxLen, clamp(L.ftDist + 3.5, 8.5, FT87.range));
  L.x0 = o.x; L.y0 = o.y; L.z0 = o.z; L.dx = dx; L.dy = dy; L.dz = dz; L.len = len; L.hit = null;
  L.x1 = o.x + dx * len; L.y1 = o.y + dy * len; L.z1 = o.z + dz * len;
  if (len < maxLen - 0.1 && len < FT87.range - 0.2 && G.time >= L.carve) {
    L.carve = G.time + 0.25;
    const g = groundAt(L.x1, L.z1, L.y1 + 0.5);
    if (L.y1 - g < 0.5) gnd28(L.x1, g, L.z1, 1.0, 'burn', m);
  }
  const t = m.tip, vis = !o.wall && t && m.pose15 && hyp3(t.x - o.x, t.y - o.y, t.z - o.z) < 2.2;
  L.vx = vis ? t.x : o.x; L.vy = vis ? t.y : o.y; L.vz = vis ? t.z : o.z;
};
function inCone87(L, q) {
  const hy = q.isMon ? (q.hitY || 1) : 1.1, R = q.isMon ? (q.hitR || 1) * 0.8 : 0.4;
  const ex = q.pos.x - L.x0, ey = q.pos.y + hy - L.y0, ez = q.pos.z - L.z0, s = ex * L.dx + ey * L.dy + ez * L.dz;
  if (s < -R || s > L.len + R) return false;
  const px = ex - L.dx * s, py = ey - L.dy * s, pz = ez - L.dz * s;
  const cone = L.ftCone !== undefined ? L.ftCone : FT87.cone;
  return hyp3(px, py, pz) <= 0.35 + Math.max(0, s) * Math.tan(cone) + R && hasLOS(L.x0, L.y0, L.z0, q.pos.x, q.pos.y + hy, q.pos.z);
}
FT87.hit = function (m, L) {
  const d = lzDmg85(m), seen = m.isPlayer || see16(L.x0, L.z0, 150);
  let n = 0;
  for (const q of G.mages) {
    if (q === m || q.state !== 'alive' || ally(q, m) || passSummon(q, m) || !inCone87(L, q)) continue;
    const hy = q.isMon ? (q.hitY || 1) : 1.1;
    const s = hyp3(q.pos.x - L.x0, q.pos.y + hy - L.y0, q.pos.z - L.z0); if (!n || s < L.d9410) L.d9410 = s; n++;
    damage(q, d, m, 'fireBolt', q.pos.x, q.pos.y + hy, q.pos.z);
  }
  if (seen && L.n % 2 === 1) sfx('fireball', m.pos);
  return n;
};
FT87.draw = function (m, L) {
  const T = G.time, g = clamp(L.t / 0.14, 0, 1), len = Math.max(0.6, L.len || 0.6) * g;
  const x0 = L.vx === undefined ? L.x0 : L.vx, y0 = L.vy === undefined ? L.y0 : L.vy, z0 = L.vz === undefined ? L.z0 : L.vz;
  const ex = L.x0 + L.dx * len, ey = L.y0 + L.dy * len, ez = L.z0 + L.dz * len;
  let ux = ex - x0, uy = ey - y0, uz = ez - z0; const ln = hyp3(ux, uy, uz) || 1; ux /= ln; uy /= ln; uz /= ln;
  let ax = -uz, az = ux; const al = Math.hypot(ax, az) || 1; ax /= al; az /= al;
  const cone = L.ftCone !== undefined ? L.ftCone : FT87.cone, uFar = L.ftU !== undefined ? L.ftU : 0.35;
  const tc = Math.tan(cone), n = Math.round(lerp(24, 34, uFar)), ph = ((m.id | 0) * 0.137) % 1;
  const coreLen = ln * lerp(0.32, 0.62, uFar), coreW = lerp(0.15, 0.09, uFar);
  ori18(x0, y0, z0, x0 + ux * coreLen, y0 + uy * coreLen + 0.03, z0 + uz * coreLen, coreW * 1.15, 1, 0.56, 0.14, lerp(0.28, 0.42, uFar), false, 18.23 + ph);
  for (let i = 0; i < n; i++) {
    const u = (T * lerp(1.9, 2.8, uFar) + i / n + ph) % 1, s = u * ln;
    const w = lerp(0.18, 0.12, uFar) + s * tc * 0.88, fade = Math.min(1, u / 0.07) * (1 - u * u);
    const curl = lerp(0.36, 0.18, uFar), lift = lerp(0.62, 0.2, uFar);
    const cx = Math.sin(T * 7 + i * 2.39) * w * curl, cy = Math.cos(T * 6 + i * 1.7) * w * curl * 0.7 + lift * u * u;
    const px = x0 + ux * s + ax * cx, py = y0 + uy * s + cy, pz = z0 + uz * s + az * cx;
    const c = u < 0.2 ? FT87C.hot : u < 0.55 ? FT87C.fl : FT87C.red;
    if (i % 4 === 3) sprite0(px, py + 0.12 * w, pz, w * lerp(1.5, 1.25, uFar), 0.18, 0.12, 0.1, 0.24 * fade, true, sh18(7, i * 0.29 + ph));
    else sprite0(px, py + 0.04 * w, pz, w * lerp(1.55, 1.32, uFar), c[0], c[1], c[2], 0.46 * (1 - 0.26 * u) * fade, true, sh18(6, i * 0.37 + ph));
    if (i % 2 === 0) sprite(px, py + 0.05 * w, pz, w * 1.18, c[0], c[1] * 0.86, c[2], 0.3 * fade, false, sh18(6, i * 0.53 + ph));
  }
  sprite(x0, y0, z0, 0.45, 1, 0.52, 0.12, 0.65); sprite(x0, y0, z0, 0.16, 1, 0.9, 0.62, 0.95);
  if (g >= 1 && FXR18() < 0.6) { const s = fxr83(0.3, 1) * ln; part(x0 + ux * s, y0 + uy * s, z0 + uz * s, ux * lerp(4, 7, uFar) + fxr83(-1.5, 1.5), fxr83(0.4, 2.2), uz * lerp(4, 7, uFar) + fxr83(-1.5, 1.5), fxr83(0.3, 0.55), 0.06, 0.02, 1, 0.75, 0.3, 1, -2, 0.8); }
  if (g >= 1 && L.len < FT87.range - 0.2) {
    sprite(ex, ey, ez, lerp(0.95, 0.65, uFar), 1, 0.5, 0.1, 0.55, false, 5);
    if (!G.paused && FXR18() < 0.12) {
      chunks18(ex, ey + 0.15, ez, 0.45, 3, 'rock', C18.dust, C18.ember, 0.2, 0.18);
      if (onIsle89() && ey - groundAt(ex, ez, ey + 1.5) < 1.2) scar48(ex, ez, 0.85, 'burn', 12);
    }
  }
};
const FT87C = { hot: [1, 0.6, 0.14], fl: [0.98, 0.36, 0.04], red: [0.7, 0.12, 0.02] };
const FIRE87 = { k: 0.9 };
//# sourceURL=game/7-elements/1730_v87_fire.js

/* ===== 2080_v94_11_wards.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Shields soak, one rule ===== */
const WARD9411 = { base: 10, ph: 1.15, flare: 0.2,
  col: { fire: '#ffb070', ice: '#bfe8ff', earth: '#d8c6a8', fae: '#ffe9a0' } };
/* a piece's store for m's button k ('r'; 'x': the ultimate): 10, x1.15 a phase past I, and the button's boosts */
function wardCap9411(m, k) {
  const n = k === 'x' ? ults68(m).length : m && m.t67 ? slotT67(m, k)[1] : 1;
  return WARD9411.base * Math.pow(WARD9411.ph, clamp(n | 0, 1, 3) - 1) * boostK9411(m, k);
}
/* the way a hit came from, seen from t */
const _wd9411 = { x: 0, z: 1 };
function wardDir9411(t, s, x, z) {
  let dx = x === undefined ? 0 : x - t.pos.x, dz = z === undefined ? 0 : z - t.pos.z;
  if (dx * dx + dz * dz < 0.09 && s && s.pos && s !== t) { dx = s.pos.x - t.pos.x; dz = s.pos.z - t.pos.z; }
  const L = hyp(dx, dz);
  if (L < 1e-3) { _wd9411.x = Math.sin(t.yaw || 0); _wd9411.z = Math.cos(t.yaw || 0); } else { _wd9411.x = dx / L; _wd9411.z = dz / L; }
  return _wd9411;
}
/* does t wear a piece now? */
function wardOn9411(t) { return !!(t.fae9411 || t.ice87 || t.orb9411 || t.skin78) || !!halo95(t); }   /* (or Radiance's halo: 2160) */
/* a piece soaks what it can of a; its store drops; the player sees the number. */
function soak9411(t, P, a, col) {
  const s = Math.min(Math.max(0, P.hp), a); P.hp -= s; P.hit9411 = G.time;
  if (t.isPlayer && s > 0.05) G.dnums.push({ x: t.pos.x + 0.2, y: t.pos.y + 2.6, z: t.pos.z, v: Math.round(s), col, t: 0 });
  return s;
}
/* step 6 of damage: the pieces t wears soak the hit, outside in — what is left */
function ward9411(t, amt, s, key, x, y, z) {
  amt = haloSoak95(t, amt);   /* (Radiance's halo soaks first: 2160) */
  if (!(amt > 0.01) || !(t.fae9411 || t.ice87 || t.orb9411 || t.skin78)) return Math.max(0, amt);   /* (nothing worn: nothing more to do) */
  const D = wardDir9411(t, s, x, z), C = WARD9411.col, seen = see66(t.pos.x, t.pos.z, 120);
  /* Nature: the Fairy Ring blocks it — the gold fairy flares (1800) */
  const E = t.fae9411;
  if (E && amt > 0) {
    if (E.m !== t || E.over || E.t >= E.dur) t.fae9411 = null;
    else { const g = E.F[2]; g.hit9411 = G.time; if (seen) burst(g.x, g.y, g.z, g.col, 6, 2.5, 0.3, 0.1, -2, 'plain'); }
  }
  /* Ice: the snowflake on that side */
  const IC = t.ice87;
  if (IC && amt > 0) {
    let best = -1, bd = -9;
    for (let i = 0; i < IC.c.length; i++) { const c = IC.c[i]; if (!c.up || !(c.hp > 0)) continue; const P = crystalAt87(t, IC, i, _ic87), d = ((P.x - t.pos.x) * D.x + (P.z - t.pos.z) * D.z); if (d > bd) { bd = d; best = i; } }
    if (best >= 0) {
      const c = IC.c[best]; amt -= soak9411(t, c, amt, C.ice);
      const P = crystalAt87(t, IC, best, _ic87);
      if (c.hp <= 0.01) {
        c.hp = 0; c.up = false; c.t = G.time; if (!(IC.nx > 0)) IC.nx = G.time + iceRegen87(t, IC.st);
        if (seen) { const last = !IC.c.some(q => q.up); chunks18(P.x, P.y, P.z, 0.45, 6, 'shard', FRC76, FRW76, 0.6, 0.22); burst(P.x, P.y, P.z, FRW76, 12, 3.5, 0.35, 0.13); flash(P.x, P.y, P.z, 3, FRC76, 1); sfx(last ? 'shieldBreak' : 'frost', t.pos); }
      } else if (seen) burst(P.x, P.y, P.z, FRW76, 5, 2, 0.3, 0.1);
    }
  }
  /* Fire: the flame on that side */
  const O = t.orb9411;
  if (O && amt > 0) {
    if (O.m !== t || O.done) t.orb9411 = null;
    else { let f = null, bd = -9;
      for (const g of O.F) { if (g.st !== 0 || !(g.hp > 0)) continue; const d = (g.x - t.pos.x) * D.x + (g.z - t.pos.z) * D.z; if (d > bd) { bd = d; f = g; } }
      if (f) { amt -= soak9411(t, f, amt, C.fire);
        if (f.hp <= 0.01) { f.hp = 0; f.st = 2; if (seen) { burst(f.x, f.y, f.z, FIR66, 16, 5, 0.4, 0.2, -3); flash(f.x, f.y, f.z, 3, FIR66, 1.2); sfx('fireball', t.pos); } }
        else if (seen) burst(f.x, f.y, f.z, FIR66, 6, 3, 0.3, 0.14, -3); }
      else if (!O.F.some(g => g.st === 0)) t.orb9411 = null; }   /* (none left circling: the mage wears no ring) */
  }
  /* Earth: the outer plate */
  const S = t.skin78;
  if (S && amt > 0 && skinOn78(t)) {
    if (!(S.hp > 0)) S.hp = S.mx;
    amt -= soak9411(t, S, amt, C.earth);
    const P = platePos78(t, S.n - 1);
    if (S.hp <= 0.01) {
      S.n--; S.hp = S.mx;
      if (seen) { burst(P[0], P[1], P[2], PLATE78, 12, 4, 0.45, 0.18, 10); chunks18(P[0], P[1], P[2], 0.5, 4, 'rock', PLATE78, STONE78, 0, 0.35); sfx(S.n > 0 ? 'thud' : 'shieldBreak', t.pos); }
      if (S.n <= 0) t.skin78 = null;
    } else if (seen) burst(P[0], P[1], P[2], PLATE78, 5, 2, 0.3, 0.12, 10);
  }
  return amt;
}
/* a flying spell's step (o → o + d) that crosses the circle R round m on its way in: it hits m there */
function wardMeet9411(p, m, R, ox, oy, oz, dx, dy, dz) {
  const u = wardCross9411(p, m, R, ox, oy, oz, dx, dy, dz); if (u < 0) return null;
  return projHitMage(p, m, ox + dx * u, oy + dy * u, oz + dz * u) || 'pass';
}
/* where along the step it crosses the circle (0-1), if it does and its path on would hit m; else -1 */
function wardCross9411(p, m, R, ox, oy, oz, dx, dy, dz) {
  const fx = ox - m.pos.x, fz = oz - m.pos.z, a = dx * dx + dz * dz; if (a < 1e-9) return -1;
  const c = fx * fx + fz * fz - R * R; if (c <= 0) return -1;   /* (cast from inside the circle: it meets the pieces on m — step 6) */
  const b = 2 * (fx * dx + fz * dz), disc = b * b - 4 * a * c; if (disc < 0) return -1;
  const u = (-b - Math.sqrt(disc)) / (2 * a); if (u < 0 || u > 1) return -1;   /* (it crosses the circle in another step) */
  const k = 1 + (R + 1) / Math.sqrt(a);   /* (its path on past m: would it hit m?) */
  return segMage(ox, oy, oz, dx * k, dy * k, dz * k, m, p.r) < 0 ? -1 : u;
}
/* how full a piece is, for its look (1 a whole one) and whether it is flaring from a hit it soaked */
function wardFull9411(P) { return P && P.mx > 0 ? clamp(P.hp / P.mx, 0, 1) : 1; }
function wardFlare9411(P) { const g = G.time - ((P && P.hit9411) || -9); return g >= 0 && g < WARD9411.flare ? 1 - g / WARD9411.flare : 0; }
//# sourceURL=game/6-spells/2080_v94_11_wards.js

/* ===== 0910_v68_the-ultimate-unlocked-by-a.js · 6 Spell Engine ===== */ 'use strict';
/* ===== The ultimate: unlocked whole by a Gold or Red scroll ===== */


/* ---------- unlocking and merging ---------- */
const ULTGOLD68 = 4;
function ultGear68(m) { return ((m && m.bookT) || 1) >= ULTGOLD68; }   /* a Gold or Red scroll */
function ultOwned68(m) { return !!(m && m.u68 && m.u68.own.length); }
function unlockUlt76(m) {
  const T = tree67(bookOf38(m)); if (!T || !T.x || m.u68) return false;
  m.u68 = { own: T.x.map((_, i) => i), k0: m.kills | 0 };
  ultFx76(m, `Ultimate unlocked · ${ultName68(m)}`);
  return true;
}
function ultFx76(m, t) {
  const col = ELEM[bookOf38(m)].col;
  if (m.dist < 90 || m.isPlayer) { burst(m.pos.x, m.pos.y + 1.3, m.pos.z, [1, 0.85, 0.4], 34, 6, 0.8, 0.24, -3, 'plain'); flash(m.pos.x, m.pos.y + 1.4, m.pos.z, 8, col, 1.4); }
  if (m.isPlayer) { sfx('ult'); banner(t, 'all three parts are one', [1, 0.82, 0.35]); }
}
/* once a second: a scroll in hand unlocks the first part (you and the bots alike) */
let ULTT68 = 0;
function tickUlt68(dt) {
  if ((ULTT68 -= dt) > 0) return; ULTT68 = 1;
  for (const m of G.mages) if (!m.isMon && m.load && m.state === 'alive' && !m.u68 && ultGear68(m)) unlockUlt76(m);
}
/* the parts you hold, in order */
function ults68(m) { const T = tree67(bookOf38(m)); return T && T.x && m.u68 ? m.u68.own.map(i => ULT66[T.x[i].id]).filter(Boolean) : []; }
function ultName68(m) { return [...new Set(ults68(m).map(U => U.name))].join(' + '); }   /* (one name, whatever parts are merged) */

/* ---------- Arcane · the ultimate: Singularity — pulls everyone near for 3 s (30 total dmg), then collapses (90 dmg) ---------- */
const BH97 = { R: 16.5, core: 4.2, size: 4, hY: 5.2, warn: 0.35, grow: 0.65, unst: 2.45, boomT: 3.0, end: 4.3,
  vOut: 11.2, vIn: 22.5, pow: 1.2, fly: 0.3, flyNet: 6.5, k0: 0.75, kT: 0.45, bite: 5, biteR: 16.5, biteDt: 0.5, boom: 90, boomEdge: 90, boomR: 14, rocks: 8, land: 8, motes: 220 };
function bhK97(t) { const B = BH97; return t < B.kT ? B.k0 + (1 - B.k0) * t / B.kT : t < B.boomT ? 1 : 0; }
function bhSize97(t) { const B = BH97; if (t < B.warn || t >= B.boomT + 0.08) return 0; if (t >= B.boomT) return B.size * 0.54 * (1 - (t - B.boomT) / 0.08);
  const g = clamp((t - B.warn) / (B.grow - B.warn), 0, 1), s = B.size * (1 - (1 - g) * (1 - g));
  if (t > B.unst) { const u = (t - B.unst) / (B.boomT - B.unst); return u < 0.55 ? s * (1 + 0.24 * Math.sin(u / 0.55 * Math.PI * 0.5)) : s * lerp(1.24, 0.54, (u - 0.55) / 0.45); }   /* single smooth pulse swell then pinch into collapse */
  return s; }
function bhY97(E) { return E.y + BH97.hY; }
const aultCast76 = (m, A) => {
  const s = groundSpot(m, A.ax, A.ay, A.az, 50);
  G.p66.push({ k: 'arcUlt76', m, key: A.key, x: s.x, y: s.y, z: s.z, t: 0, bite: 0.25, boomed: false, life: 7, R: BH97.R, dg76: true });
  if (see66(s.x, s.z, 220)) {
    G.rings.push({ x: s.x, y: s.y, z: s.z, t: 0, life: 0.56, R: BH97.R * 0.9, col: [0.76, 0.46, 1], shock99: true, far99: 220 });
    flash(s.x, s.y + BH97.hY, s.z, 18, [0.72, 0.45, 1], 1.5);
  }
  sfx('gravity', s);
};
ULT66.u8sky = { id: 'skycannon', name: 'Singularity', el: 'arcane', range: 50, whole76: true, desc: 'Creates a singularity that pulls everyone near for 3 s, dealing 30 damage over the duration, then collapses for 90 damage', cast: aultCast76 };
ULT66.u8hole = { id: 'blackhole', name: 'Singularity', el: 'arcane', range: 50, desc: 'Pulls everyone within 16.5 m toward its heart for 3 s, dealing 30 damage over the duration', cast() {} };
ULT66.u8boom = { id: 'collapse', name: 'Singularity', el: 'arcane', range: 50, desc: 'After 3 s the singularity collapses for 90 damage to everyone within 14 m', cast() {} };
FX66.arcUlt76 = (E, dt) => {
  const m = E.m, B = BH97, t = E.t, k = bhK97(t);
  E.dg76 = t < B.boomT; E.R = B.R;
  if (k > 0) for (const q of foesIn16(m, E.x, E.y, E.z, B.R, 40)) {
    const ex = E.x - q.pos.x, ez = E.z - q.pos.z, ey = bhY97(E) - (q.pos.y + 1), d = hyp(ex, ez), d3 = hyp3(ex, ey, ez); if (d3 > B.R) continue;
    if (q.isPlayer && t >= 0.4 && G.tips && !G.tips.bh98) G.tips.bh98 = 1;
    const v = (B.vOut + (B.vIn - B.vOut) * Math.pow(clamp((B.R - d3) / (B.R - B.core), 0, 1), B.pow)) * k * (q.isBoss ? 0.1 : 1) * (q.flying || q.gliding ? B.fly : 1) * K99(m, 'x');
    let s = v * dt; if (!q.onGround && ey < 0) { q.pos.y += ey / d3 * s; s *= d / d3; }
    if (d > 0.8) { s = Math.min(d - 0.8, s); q.pos.x += ex / d * s; q.pos.z += ez / d * s; collideMage(q); }
  }
  if (t < B.boomT && t >= E.bite) { E.bite += B.biteDt; for (const q of foesIn16(m, E.x, E.y, E.z, B.biteR, 40)) { if (hyp3(E.x - q.pos.x, bhY97(E) - (q.pos.y + 1), E.z - q.pos.z) <= B.biteR) damage(q, B.bite, m, E.key, q.pos.x, q.pos.y + 1.1, q.pos.z); } }
  if (t >= B.unst && !E.wob) { E.wob = 1; if (see66(E.x, E.z, 220)) sfx('chargeFull', E); }
  if (!E.boomed && t >= B.boomT) {   /* collapse after 3 s: flat 90 damage inside boomR */
    E.boomed = true;
    for (const q of foesIn16(m, E.x, E.y, E.z, B.boomR, 14)) { const d = hyp(q.pos.x - E.x, q.pos.z - E.z), kk = clamp(d / B.boomR, 0, 1); damage(q, lerp(B.boom, B.boomEdge, kk), m, E.key, q.pos.x, q.pos.y + 1.1, q.pos.z); knock60(q, (q.pos.x - E.x) / (d || 1) * 15 * (1 - 0.35 * kk), 7.5, (q.pos.z - E.z) / (d || 1) * 15 * (1 - 0.35 * kk)); }
    envHit15(E.x, E.y + 1, E.z, B.boomR * 0.4, 90, 'arcane', m); kick69(E.x, bhY97(E), E.z, B.boomR * 1.6, 12);
    if (onIsle89() && E.y > -0.25) gnd28(E.x, E.y, E.z, 4, 'mana', m);
    if (see66(E.x, E.z, 240)) {
      G.rings.push({ x: E.x, y: E.y, z: E.z, t: 0, life: 0.68, R: B.boomR * 1.25, col: [0.82, 0.58, 1], shock99: true, dbl99: true, far99: 240, hy99: 0.2 });
      const cy = bhY97(E);
      for (let i = 0; i < 12; i++) {
        const a = i * (TAU / 12) + fxr83(-0.12, 0.12), rr = fxr83(B.boomR * 0.65, B.boomR * 1.05);
        G.streaks.push({ x0: E.x + Math.cos(a) * 1.2, y0: cy, z0: E.z + Math.sin(a) * 1.2, x1: E.x + Math.cos(a) * rr, y1: cy + fxr83(-3.8, 5.2), z1: E.z + Math.sin(a) * rr, t: 0, life: fxr83(0.28, 0.44), col: i % 3 ? [0.76, 0.46, 1] : [0.96, 0.88, 1], w: fxr83(0.32, 0.56) });
      }
      flash(E.x, cy, E.z, 30, [0.82, 0.72, 1], 2.0); sfx('bigboom', E); G.shake = Math.max(G.shake, clamp(1 - hyp(E.x - cam.x, E.z - cam.z) / 85, 0, 1));
    }
  }
  if (t < B.boomT) rubble97(E, dt);   /* loose rubble is dragged in too (only seen) */
  if (t >= B.warn * 0.6) rocks27(E);   /* (the rocks it tears up: their dice are the hole's own, seen or not) */
  if (t >= B.boomT) land27(E, t - B.boomT);   /* thrown out by the blast, they fall and stay */
  if (t >= B.end) return false;
};
/* the hole drags loose rubble lying near it into its heart, and swallows it (DEBRIS15: only seen; no dice) */
function rubble97(E, dt) {
  if (!(dt > 0) || !DEBRIS15.length || E.t < BH97.warn * 0.5) return;
  const B = BH97, y1 = bhY97(E), k = Math.max(0.3, bhK97(E.t));
  for (const D of DEBRIS15) {
    const ex = E.x - D.x, ez = E.z - D.z, d = hyp(ex, ez); if (d > B.R || D.t >= D.life) continue;
    if (D.ox === undefined) { D.ox = D.x; D.oy = D.y; D.oz = D.z; }
    const kk = Math.min(1, 3 * dt), s = 11 * k * (1 - 0.5 * d / B.R), vx = (D.x - D.ox) / dt, vy = (D.y - D.oy) / dt, vz = (D.z - D.oz) / dt;
    const nx = vx + ((d > 0.01 ? ex / d * s : 0) - vx) * kk, ny = vy + ((y1 - D.y) * 2 - vy) * kk + 22 * dt, nz = vz + ((d > 0.01 ? ez / d * s : 0) - vz) * kk;
    D.rest = false; D.ox = D.x - nx * dt; D.oy = D.y - ny * dt; D.oz = D.z - nz * dt; D.dt0 = dt;
    if (d < B.size && Math.abs(D.y - y1) < B.size) D.life = Math.min(D.life, D.t + 0.05);   /* swallowed */
  }
}
/* the looks, built with the frame's effects (DRAW66) — the black sphere and the rocks are solid shapes (SOLID15, below) */
DRAW66.arcUlt76 = (E) => {
  if (!see66(E.x, E.z, 240)) return;
  const B = BH97, t = E.t, Tm = G.time, cy = bhY97(E), sz = bhSize97(t), c = ARC66, k = bhK97(t);
  /* mana gathers: dust lifts and spirals in, streams of light run to where the hole opens */
  if (t < B.boomT) {
    if (FXR18() < 0.9) { const a = fr18(0, TAU), r = fr18(B.size * 1.4, B.R), gx = E.x + Math.cos(a) * r, gz = E.z + Math.sin(a) * r; part0(gx, groundAt(gx, gz, E.y + 2) + 0.2, gz, -Math.cos(a) * r * 0.4 + Math.sin(a) * 3, fr18(1.5, 3.5) * (0.5 + k), -Math.sin(a) * r * 0.4 - Math.cos(a) * 3, fr18(1, 1.8), fr18(0.4, 0.8), 0.1, 0.62, 0.56, 0.5, 0.45, -0.6, 0.4, true); }
  }
  /* single consistent spin frame (prograde CCW around tilted axis n — NO counter-rotation, NO lines, NO wireframe rings) */
  const tl = 0.24, ph = 0.55 + E.x * 0.01, nx = Math.sin(tl) * Math.cos(ph), ny = Math.cos(tl), nz = Math.sin(tl) * Math.sin(ph);
  let ax = -nz, ay = 0, az = nx; { const l = hyp3(ax, ay, az) || 1; ax /= l; ay /= l; az /= l; }
  const bx = ny * az - nz * ay, by = nz * ax - nx * az, bz = nx * ay - ny * ax;
  if (sz > 0.05) {
    const pu = t > B.unst && t < B.boomT ? (t - B.unst) / (B.boomT - B.unst) : 0;
    const fl = pu > 0 ? 1 + 0.45 * Math.sin(pu * Math.PI) : 1, grow = Math.min(1, sz / B.size * 1.45);
    const pinch = pu > 0.55 ? 1 + 0.5 * ((pu - 0.55) / 0.45) : 1;
    /* subtle volumetric ambient halo — main pixel-sharp Gargantua disk & light bending live in FS_COMP */
    sprite(E.x, cy, E.z, sz * 2.0 * (0.92 + 0.08 * pinch), 0.42, 0.2, 0.9, 0.12 * fl * grow);
    const rxC = E.x - cam.x, ryC = cy - cam.y, rzC = E.z - cam.z, dC = hyp3(rxC, ryC, rzC) || 1, uxC = rxC / dC, uyC = ryC / dC, uzC = rzC / dC;
    const spin = (t > B.unst ? 2.15 : 1.15) * pinch, N = B.motes;
    for (let i = 0; i < N; i++) {
      const s1 = (i * 0.6180339) % 1, s2 = (i * 0.7548776) % 1, s3 = (i * 0.3819660) % 1;
      const r = sz * (1.16 + 2.35 * s1 * s1), w = 2.6 * spin * Math.pow(sz / r, 1.35), a = s2 * TAU + w * t, ca = Math.cos(a), sa = Math.sin(a);
      const lift = (s3 - 0.5) * 0.065 * r;
      let px = E.x + (ax * ca + bx * sa) * r + nx * lift, py = cy + (ay * ca + by * sa) * r + ny * lift, pz = E.z + (az * ca + bz * sa) * r + nz * lift;
      const ox = px - cam.x, oy = py - cam.y, oz = pz - cam.z, proj = ox * uxC + oy * uyC + oz * uzC;
      const qx = ox - uxC * proj, qy = oy - uyC * proj, qz = oz - uzC * proj, perp = hyp3(qx, qy, qz);
      /* gravitational light bending: gas behind the sphere curves smoothly UP over the top (and subtly UNDER the bottom) */
      let lensFade = 1, depthBias = 1;
      if (proj > dC) {
        const back = smoothstep(dC - sz * 0.1, dC + sz * 0.9, proj);
        const minPerp = sz * (1.12 + 0.34 * s1);
        if (perp < minPerp * 1.45) {
          const bend = (minPerp - perp) * 0.92 * back;
          if (bend > 0) {
            const pLen = Math.max(perp, 0.001);
            /* pull smoothly toward the rim normal (preferring vertical bend over the top like Gargantua) */
            let bx2 = qx / pLen, by2 = qy / pLen, bz2 = qz / pLen;
            const upSign = (i & 3) === 0 ? -1 : 1;   /* secondary lensed arch underneath, primary bright arch overhead */
            by2 += upSign * 0.85 * (1 - smoothstep(0, minPerp, perp));
            const bl = hyp3(bx2, by2, bz2) || 1; bx2 /= bl; by2 /= bl; bz2 /= bl;
            px = E.x + bx2 * (perp + bend) - uxC * (sz * 0.25);
            py = cy + by2 * (perp + bend) - uyC * (sz * 0.25);
            pz = E.z + bz2 * (perp + bend) - uzC * (sz * 0.25);
            lensFade = (upSign < 0 ? 0.58 : 0.96) * (0.7 + 0.3 * back);
          }
        }
      } else if (perp < sz * 0.96) {
        depthBias = smoothstep(sz * 0.62, sz * 1.04, perp) * 0.45 + 0.14;
      }
      /* relativistic Doppler beaming along the ONE prograde tangent velocity */
      const vx = -ax * sa + bx * ca, vy = -ay * sa + by * ca, vz = -az * sa + bz * ca;
      const tx = cam.x - px, ty = cam.y - py, tz = cam.z - pz, tlen = hyp3(tx, ty, tz) || 1;
      const dop = clamp(0.76 + 0.52 * (vx * tx + vy * ty + vz * tz) / tlen, 0.32, 1.45);
      const hot = clamp(1.38 - r / sz * 0.42, 0, 1);
      const szP = (0.64 + 0.8 * (1 - hot * 0.45)) * grow;
      const sh = (i % 3 === 0) ? 7 + (s3 * 0.95) : 0;   /* soft volumetric plasma clouds + Gaussian glow — zero lines */
      /* dark cosmic violet backing makes the one-way bent disk & arches pop clearly against bright daylight skies */
      if (i % 4 === 0) {
        const al = (0.14 + 0.18 * hot) * dop * grow * lensFade * depthBias * fl;
        const cr = hot > 0.6 ? lerp(0.76, 1.0, (hot - 0.6) / 0.4) : lerp(0.42, 0.82, hot / 0.6);
        const cg = hot > 0.6 ? lerp(0.68, 0.96, (hot - 0.6) / 0.4) : lerp(0.18, 0.48, hot / 0.6);
        sprite0(px, py, pz, szP * 0.55, cr, cg, 1.0, al, false, sh);
      }
    }
  }
  /* soft swirling nebula wisps spiraling INWARD in the exact same single spin direction (zero lines) */
  if (t < B.boomT) { const g = Math.min(1, t / B.warn), core = Math.max(sz, B.size * 0.32 * g);
    for (let i = 0; i < 44; i++) {
      const sd = (i * 0.618034) % 1, u = (Tm * (0.42 + 0.24 * sd) + sd) % 1;
      const r = B.R * Math.pow(1 - u, 1.25) + core * 1.1 * u;
      const an = sd * TAU + 5.2 * u * u + Tm * 0.95;   /* same positive spin direction as disk */
      const ca = Math.cos(an), sa = Math.sin(an), gy = E.y + 0.35;
      const px = E.x + (ax * ca + bx * sa) * r, pz = E.z + (az * ca + bz * sa) * r;
      const py = lerp(gy, cy + (ay * ca + by * sa) * r * 0.35, u * u);
      const al = (0.34 + 0.3 * u) * Math.min(1, u * 4) * (1 - 0.15 * u) * g;
      const wSz = 0.5 + 0.4 * (1 - u * 0.4);
      if (i % 2 === 0) sprite0(px, py, pz, wSz * 1.15, 0.14, 0.04, 0.3, al * 0.45, true, 7 + sd * 0.9);
      sprite0(px, py, pz, wSz, lerp(c[0], 0.9, u), lerp(c[1], 0.76, u), 1, al, false, (i & 1) ? 7 + sd * 0.9 : 0);
    }
    if (sz < 0.05) { sprite0(E.x, cy, E.z, 0.9 + 2.8 * g, c[0], c[1], c[2], 0.5 * g); sprite0(E.x, cy, E.z, 0.35 + 1.0 * g, 1, 0.95, 1, 0.85 * g); }
  }
  /* collapse: soft layered expanding light sphere, billowing nebula fade, and radiant sparks (no wireframe rings) */
  if (t >= B.boomT) {
    const s = clamp((t - B.boomT) / (B.end - B.boomT), 0, 1), a = (1 - s) * (1 - s), R = 2.2 + B.boomR * Math.sqrt(s);
    const fl = Math.max(0, 1 - s * 4.5);
    sprite0(E.x, cy, E.z, R * 1.12, 0.32, 0.14, 0.74, 0.4 * a, true, 3);
    sprite0(E.x, cy, E.z, R * 0.8, 0.66, 0.5, 1, 0.52 * a);
    sprite0(E.x, cy, E.z, R * 0.48, 0.82, 0.72, 1, 0.44 * a);
    sprite0(E.x, cy, E.z, 2.0 + 5.5 * s, 1, 0.96, 1, 0.5 * a + 0.62 * fl);
    if (!E.bl97) { E.bl97 = 1;
      for (let i = 0; i < 84; i++) { const u = fr18(-1, 1), an = fr18(0, TAU), q = Math.sqrt(1 - u * u), sp = fr18(10, 26); part0(E.x, cy, E.z, Math.cos(an) * q * sp, u * sp * 0.82 + 3, Math.sin(an) * q * sp, fr18(0.55, 1.2), fr18(0.32, 0.72), 0.05, lerp(c[0], 1, FXR18()), lerp(c[1], 1, FXR18() * 0.7), 1, 0.92, 5.2, 0.65); }
      for (let i = 0; i < 32; i++) { const an = fr18(0, TAU), r = fr18(2, 6); part0(E.x + Math.cos(an) * r, E.y + 0.4, E.z + Math.sin(an) * r, Math.cos(an) * fr18(8, 17), fr18(0.6, 2.8), Math.sin(an) * fr18(8, 17), fr18(0.9, 1.5), fr18(1, 1.8), fr18(2.5, 4), 0.62, 0.56, 0.5, 0.5, -0.3, 1.6, true); } }
  }
};
/* the solid shapes: the black heart (a sphere no light comes back from) and the rocks torn out of the ground */
SOLID15.push(function (far) {
  if (G.p66) for (const E of G.p66) if (E.k === 'arcUlt76') {
    if (hyp(E.x - cam.x, E.z - cam.z) > Math.min(far, 200)) continue;
    const sz = bhSize97(E.t); if (sz > 0.02) instYaw15('ball3', E.x, bhY97(E), E.z, sz, 0, 0, 0, [0.004, 0.002, 0.01], 0);
    rocks97(E);
  }
  for (const R of LAND27) if (hyp(R.x - cam.x, R.z - cam.z) < Math.min(far, 160)) instYaw15('rock', R.x, R.y, R.z, R.s, R.w1, R.w2, 0, R.col, 0);   /* (the fallen rocks, at rest) */
});
/* rocks torn out of the ground round the hole spiral up into its heart (made by its tick, rocks27; drawn here) */
function rocks27(E) {
  const B = BH97, t0 = B.warn * 0.6, t1 = B.boomT;
  if (!E.rk97) {
    const R = mulberry32((Math.round(E.x * 73) ^ Math.round(E.z * 19)) | 0), L = [], span = t1 - t0 - 1.1;
    for (let i = 0; i < B.rocks; i++) { const a = R() * TAU, r0 = B.size + 1 + R() * (B.R - B.size - 2), x0 = E.x + Math.cos(a) * r0, z0 = E.z + Math.sin(a) * r0; L.push({ a, r0, x0, z0, g: groundAt(x0, z0, E.y + 2), ts: t0 + i / B.rocks * span + R() * 0.2, tr: 1 + R() * 0.5, s: 0.2 + R() * 0.3, w1: 2 + R() * 5, w2: 2 + R() * 5, col: [0.42 + R() * 0.1, 0.38 + R() * 0.08, 0.34 + R() * 0.08] }); }
    E.rk97 = L;
  }
}
function rocks97(E) {
  const B = BH97, t = E.t, t0 = B.warn * 0.6, t1 = B.boomT; if (t < t0 || !E.rk97) return;
  const y1 = bhY97(E), P = _rk97;
  const at = (q, tt) => { const u = (tt - q.ts) / q.tr; if (u < 0 || u >= 1) return null; const r = B.size * 0.9 + (q.r0 - B.size * 0.9) * Math.pow(1 - u, 1.4), an = q.a + 3 * u * u, e = u * u * (3 - 2 * u); P[0] = E.x + Math.cos(an) * r; P[1] = q.g + (y1 - q.g) * e + 0.8 * Math.sin(u * Math.PI); P[2] = E.z + Math.sin(an) * r; P[3] = u < 0.85 ? 1 : (1 - u) / 0.15; return P; };
  if (t >= t1) {
    const s = t - t1;
    for (let i = 0; i < E.rk97.length; i++) {
      const q = E.rk97[i]; if (q.ts > t1 || q.land) continue;
      const F = fly27(E, q, i, s); if (F) instYaw15('rock', F[0], F[1], F[2], q.s, q.w1 * t * 2, q.w2 * t * 2, 0, q.col, 0);
    }
    return;
  }
  for (const q of E.rk97) { if (!at(q, t)) continue; instYaw15('rock', P[0], P[1], P[2], q.s * P[3], q.w1 * t, q.w2 * t, 0, q.col, 0); }
}
const _rk97 = [0, 0, 0, 0];
/* a rock thrown out by the blast, s seconds after it (null: none flies) */
const _fl27 = [0, 0, 0];
function fly27(E, q, i, s) {
  const B = BH97, t1 = B.boomT, y1 = bhY97(E), u = (t1 - q.ts) / q.tr, in0 = u >= 0 && u < 1; if (!in0 && i % 2) return null;
  let x0 = E.x, y0 = y1, z0 = E.z;
  if (in0) { const r = B.size * 0.9 + (q.r0 - B.size * 0.9) * Math.pow(1 - u, 1.4), an = q.a + 3 * u * u, e = u * u * (3 - 2 * u); x0 = E.x + Math.cos(an) * r; y0 = q.g + (y1 - q.g) * e + 0.8 * Math.sin(u * Math.PI); z0 = E.z + Math.sin(an) * r; }
  const dx = x0 - E.x, dz = z0 - E.z, dl = hyp(dx, dz), ux = dl > 0.3 ? dx / dl : Math.cos(q.a), uz = dl > 0.3 ? dz / dl : Math.sin(q.a), v = 14 + 6 * ((i * 0.37) % 1);
  _fl27[0] = x0 + ux * v * s; _fl27[1] = y0 + 6 * s - 11 * s * s; _fl27[2] = z0 + uz * v * s; return _fl27;
}
/* where one lands: a foe under it is struck, and it stays there, part of the ground (until the match ends: clear48) */
const LAND27 = [];
function land27(E, s) {
  if (!E.rk97) return;
  for (let i = 0; i < E.rk97.length; i++) {
    const q = E.rk97[i]; if (q.ts > BH97.boomT || q.land) continue;
    const F = fly27(E, q, i, s); if (!F) { q.land = true; continue; }
    const g = groundAt(F[0], F[2], F[1] + 2); if (F[1] > g + q.s * 0.4) continue;
    q.land = true; const x = F[0], z = F[2];
    for (const f of foesIn16(E.m, x, g, z, 1.4, 3)) { damage(f, BH97.land, E.m, E.key, f.pos.x, f.pos.y + 1, f.pos.z); knock60(f, (f.pos.x - x) * 3, 3, (f.pos.z - z) * 3); }
    if (LAND27.length >= 64) LAND27.shift();
    LAND27.push({ x, y: g + q.s * 0.35, z, s: q.s, w1: q.w1, w2: q.w2, col: q.col });
    if (onIsle89()) scar48(x, z, q.s * 2.2, 'crack', 50);
    if (see16(x, z, 120)) { dust89(x, g, z, 5, q.s * 2); sfx('thud', { x, y: g, z }); }
  }
}
/* (no element uses the weapon forms any more — each has its own ultimate for Arcane ...; formUlt68 and castForm68, which…) */

//# sourceURL=game/6-spells/0910_v68_the-ultimate-unlocked-by-a.js

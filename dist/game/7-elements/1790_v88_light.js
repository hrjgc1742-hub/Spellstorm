/* ===== 1790_v88_light.js · 7 Elements ===== */ 'use strict';
/* ===== Light — Rodzell's line ===== */
const LG88 = {
  sb: { R0: 1.8, Rc: 1.2, T0: 1.2, Tc: 1.8, tick: 0.25, k: 3, range: 45 },
  rad: { dur: 6, p: 0.25, dmg: 12, h: 6, fall: 0.35, stay: 0.7, cd: 0.8 },
  sun: { near: 8, R: 3, at: 0.7, dmg: 30, stun: 1.5, gAt: 1.6, gR: 3.5, gDmg: 45, gH: 26, gFall: 0.45, gStay: 1.6 },
  jd: { cast: 3, dmg: 40, grace: 30, sword: 40, aegis: [0, 80, 110], range: 180, max: [4, 5, 6], sunAt: 0, fall: 0.5, gap: 0.55, swH: 26, swS: 5.2 }   /* (grace: a foe Judgement struck is passed over by any other for 30 s · swH, swS: the sword's drop and size) */
};
const SUN88 = [1, 0.86, 0.45], WHITE88 = [1, 0.97, 0.88];
Object.assign(WULT_EL, { sunbeam88: ['light'], lsword88: ['light'], sunfire88: ['light'], gsword88: ['light'], judge88: ['light'] });
Object.assign(WULT_NAME, { sunbeam88: 'Sunbeam', lsword88: 'Sword of Light', sunfire88: 'Sunfire', gsword88: 'Holy Sword', judge88: 'Judgement' });

/* ---------- the hold: Sunbeam (TAP34.lightBolt, hands a charged cast here) ---------- */
function sunbeam88(m, ax, ay, az, M, c) {
  const S = LG88.sb, s = groundSpot(m, ax, ay, az, S.range), R = S.R0 + S.Rc * c, T = S.T0 + S.Tc * c, tot = 6 * M * (1 + S.k * c);
  G.p66.push({ k: 'sunbeam88', m, x: s.x, y: s.y, z: s.z, R, life: T + 0.4, T, per: tot * S.tick / T, acc: 0, t: 0, sd: FXR18() });
  if (see66(s.x, s.z, 200)) {
    flash(s.x, s.y + 4, s.z, 14, SUN88, 2);
    G.rings.push({ x: s.x, y: s.y + 0.1, z: s.z, t: 0, life: 0.46, R: R * 1.45, col: SUN88, shock99: true });
    if (onIsle89() && s.y > -0.3) scar48(s.x, s.z, R * 0.85, 'sun', 8);
    for (let i = 0; i < 6; i++) { const a = FXR18() * TAU; G.streaks.push({ x0: s.x + Math.cos(a) * R * 0.3, y0: s.y + 0.3, z0: s.z + Math.sin(a) * R * 0.3, x1: s.x + Math.cos(a) * R * 1.4, y1: s.y + fxr83(5, 11), z1: s.z + Math.sin(a) * R * 1.4, t: 0, life: 0.42, col: i % 2 ? SUN88 : WHITE88, w: 0.24 }); }
    sfx('holy', s);
  }
  return true;
}
FX66.sunbeam88 = (E, dt) => {
  if ((E.acc += dt) >= LG88.sb.tick - 1e-4 && E.t <= E.T + 0.05) { E.acc -= LG88.sb.tick; for (const q of foesIn16(E.m, E.x, E.y, E.z, E.R, 6)) damage(q, E.per, E.m, 'sunbeam88', q.pos.x, q.pos.y + 1, q.pos.z); }
  if (E.t >= E.T) return E.t < E.T + 0.4;
};

/* ---------- the right click: Radiance → Sword Rain → Piercing Light ---------- */
function radCast88(m) {   /* (cast2LightWind9) */
  m.rad88 = G.time + LG88.rad.dur;   /* (a duration — the scroll no longer stretches it; its halo's store still grows) */
  if (m.dist < 110 || m.isPlayer) {
    burst(m.pos.x, m.pos.y + 1.2, m.pos.z, SUN88, 26, 4, 0.6, 0.25, -2);
    for (let i = 0; i < 6; i++) { const a = i * (TAU / 6) + FXR18() * 0.3; G.streaks.push({ x0: m.pos.x + Math.cos(a) * 0.4, y0: m.pos.y + 0.6, z0: m.pos.z + Math.sin(a) * 0.4, x1: m.pos.x + Math.cos(a) * 2.2, y1: m.pos.y + 3.6, z1: m.pos.z + Math.sin(a) * 2.2, t: 0, life: 0.36, col: i % 2 ? SUN88 : WHITE88, w: 0.18 }); }
    flash(m.pos.x, m.pos.y + 1.6, m.pos.z, 9, SUN88, 1.6);
  }
  sfx('holy', m.pos);
  const cap = wardCap9411(m, 'r'); m.halo95 = { m, hp: cap, mx: cap, until: m.rad88 || G.time + 6 };   /* (its halo: a shield piece by the one rule, 2160) */
  return true;
}
/* a Light Bolt hit while Radiance shines (TAP34.lightBolt): a sword may come down on the foe */
function radHit88(m, q) {
  if (!(m.rad88 > G.time) || !q || q.state !== 'alive') return;
  const p = LG88.rad.p + lineNum76(m, 'r', 'sw');
  const go = Math.random() < Math.min(0.9, p);
  if (!go || !cd76(q, m, 'sw88', LG88.rad.cd)) return;
  G.p66.push({ k: 'lsword88', m, q, x: q.pos.x, y: q.pos.y + LG88.rad.h, z: q.pos.z, y0: q.pos.y + LG88.rad.h, t: 0, hit: false, pierce: lineNum76(m, 'r', 'pierce') > 0, yaw: FXR18() * TAU, gy: q.pos.y });
}
FX66.lsword88 = (E) => {
  const R = LG88.rad, q = E.q;
  if (!E.hit) {
    if (q && q.state === 'alive') { E.x = q.pos.x; E.z = q.pos.z; E.gy = q.pos.y; }   /* (it falls on the foe) */
    const f = clamp(E.t / R.fall, 0, 1); E.y = E.y0 + (E.gy + 1.3 - E.y0) * f * f;
    if (f >= 1) { E.hit = true; E.t0 = E.t; if (q && q.state === 'alive') damage(q, R.dmg * boostK9411(E.m, 'r'), E.m, 'lsword88', q.pos.x, q.pos.y + 1.2, q.pos.z);
      if (see66(E.x, E.z, 150)) {
        flash(E.x, E.gy + 1.5, E.z, 8, WHITE88, 1.8); burst(E.x, E.gy + 1.2, E.z, SUN88, 16, 5, 0.4, 0.18);
        G.rings.push({ x: E.x, y: E.gy, z: E.z, t: 0, life: 0.36, R: 2.8, col: SUN88, shock99: true });
        for (let i = 0; i < 4; i++) { const a = E.yaw + i * (TAU / 4); G.streaks.push({ x0: E.x, y0: E.gy + 0.7, z0: E.z, x1: E.x + Math.cos(a) * 2.6, y1: E.gy + fxr83(1.8, 3.4), z1: E.z + Math.sin(a) * 2.6, t: 0, life: 0.26, col: WHITE88, w: 0.22 }); }
        if (FXR18() < 0.6) sfx('holy', E);
      } }
    return;
  }
  return E.t - E.t0 < R.stay;
};
/* step 6 of damage (applyHit): Piercing Light's swords skip the bubble */
function skipBub88(src, key) { return key === 'lsword88' && !!src && lineNum76(src, 'r', 'pierce') > 0; }

/* ---------- the ultimate: Sunfire → Holy Sword → Judgement ---------- */
const lgtUlt88 = (m, A) => {   /* (the old lgtUltCast77 stays in, unused) */
  const n = ults68(m).length, U = LG88.sun, s = groundSpot(m, A.ax, A.ay, A.az, 45);
  let q = null, bd = U.near; for (const f of foesIn16(m, s.x, s.y, s.z, U.near, 8)) { const d = hyp(f.pos.x - s.x, f.pos.z - s.z) + (f.isMon ? 4 : 0); if (d < bd) { bd = d; q = f; } }
  const x = q ? q.pos.x : s.x, z = q ? q.pos.z : s.z, y = groundAt(x, z, (q ? q.pos.y : s.y) + 2);
  G.p66.push({ k: 'sunfire88', m, x, y, z, n, t: 0, up: false, gs: false, sd: FXR18() * TAU });
  if (see66(x, z, 220)) { flash(x, y + 2, z, 12, SUN88, 1.6); sfx('holy', { x, y, z }); }
  if (n >= 3) judgeStart88(m);
};
ULT66.u14holy = { id: 'sunfire', name: 'Sunfire', el: 'light', range: 45, whole76: true, desc: 'A sun appears on the ground under the foe nearest where you aim; a pillar of light shoots up out of it: 30 to foes on it', cast: lgtUlt88 };
ULT66.u14wings = { id: 'holysword', name: 'Holy Sword', el: 'light', range: 45, desc: 'The pillar stuns them 1.5 s, and a giant sword falls on the sun: 45', cast() {} };
ULT66.u14angel = { id: 'judgement', name: 'Judgement', el: 'light', range: 45, desc: 'Call Judgement for 3 s (110 Aegis shield): marks up to 6 foes within 180 m (40 pillar + 40 sword)', cast() {} };
FX66.sunfire88 = (E) => {
  const U = LG88.sun, m = E.m;
  if (!E.up && E.t >= U.at) {   /* the pillar shoots up */
    E.up = true;
    for (const q of foesIn16(m, E.x, E.y, E.z, U.R, 6)) {
      damage(q, U.dmg, m, 'sunfire88', q.pos.x, q.pos.y + 1, q.pos.z);
      if (E.n >= 2 && q.state === 'alive' && !q.isBoss) { q.rootT = Math.max(q.rootT || 0, U.stun); q.rootKind = 'stun'; q.disarm21 = Math.max(q.disarm21 || 0, G.time + U.stun); q.stun88 = G.time + U.stun; }   /* Holy Sword: stunned */
    }
    if (see66(E.x, E.z, 240)) {
      flash(E.x, E.y + 6, E.z, 22, WHITE88, 2.6); burst(E.x, E.y + 0.5, E.z, SUN88, 34, 9, 0.6, 0.26, 3);
      G.rings.push({ x: E.x, y: E.y, z: E.z, t: 0, life: 0.54, R: U.R * 2.15, col: WHITE88, shock99: true, dbl99: true, far99: 240 });
      for (let i = 0; i < 8; i++) { const a = E.sd + i * (TAU / 8); G.streaks.push({ x0: E.x + Math.cos(a) * 0.6, y0: E.y + 0.4, z0: E.z + Math.sin(a) * 0.6, x1: E.x + Math.cos(a) * 4.2, y1: E.y + fxr83(8, 16), z1: E.z + Math.sin(a) * 4.2, t: 0, life: 0.42, col: i % 2 ? WHITE88 : SUN88, w: 0.34 }); }
      G.shake = Math.max(G.shake, clamp(1 - hyp(E.x - cam.x, E.z - cam.z) / 60, 0, 1) * 0.25); sfx('holy', E); sfx('bigboom', E);
    }
  }
  if (E.n >= 2 && !E.gs && E.t >= U.gAt) { E.gs = true; G.p66.push({ k: 'gsword88', m, x: E.x, y: E.y + U.gH, z: E.z, gy: E.y, t: 0, hit: false, yaw: E.sd }); }
  return E.t < (E.n >= 2 ? U.gAt + 0.2 : U.at + 0.9);
};
FX66.gsword88 = (E) => {
  const U = LG88.sun;
  if (!E.hit) {
    const f = clamp(E.t / U.gFall, 0, 1); E.y = E.gy + U.gH * (1 - f * f) + 2.2 * f * f;
    if (f >= 1) { E.hit = true; E.t0 = E.t;
      for (const q of foesIn16(E.m, E.x, E.gy, E.z, U.gR, 6)) damage(q, U.gDmg, E.m, 'gsword88', q.pos.x, q.pos.y + 1, q.pos.z);
      if (see66(E.x, E.z, 260)) {
        flash(E.x, E.gy + 3, E.z, 26, WHITE88, 3); burst(E.x, E.gy + 0.4, E.z, SUN88, 40, 10, 0.6, 0.3, 4);
        G.rings.push({ x: E.x, y: E.gy, z: E.z, t: 0, life: 0.58, R: U.gR * 1.95, col: SUN88, shock99: true, dbl99: true, far99: 260 });
        for (let i = 0; i < 8; i++) { const a = E.yaw + i * (TAU / 8); G.streaks.push({ x0: E.x, y0: E.gy + 0.8, z0: E.z, x1: E.x + Math.cos(a) * fxr83(4.5, 7.8), y1: E.gy + fxr83(3.2, 7.4), z1: E.z + Math.sin(a) * fxr83(4.5, 7.8), t: 0, life: 0.38, col: i % 2 ? WHITE88 : SUN88, w: 0.34 }); }
        chunks18(E.x, E.gy + 0.2, E.z, 1.5, 10, 'rock', C18.dust, C18.dustEnd, 0, 0.35); G.shake = Math.max(G.shake, clamp(1 - hyp(E.x - cam.x, E.z - cam.z) / 70, 0, 1) * 0.5); sfx('bigboom', E); sfx('holy', E);
      } }
    return;
  }
  return E.t - E.t0 < U.gStay;
};
/* Judgement: 3 s standing still under a column of light, then pillars & swords on marked foes */
function judgeStart88(m) {
  const J = LG88.jd;
  m.jd88 = G.time + J.cast; m.rootT = Math.max(m.rootT || 0, J.cast); m.rootKind = 'judge'; m.disarm21 = Math.max(m.disarm21 || 0, G.time + J.cast);
  G.p66.push({ k: 'judge88', m, x: m.pos.x, y: m.pos.y, z: m.pos.z, t: 0, sd: FXR18() * TAU });
  sfx('ult', m.pos); if (!m.isPlayer && m.dist < 200) toast('<span style="color:#ffe29a">☀ ' + esc(m.name) + ' is calling Judgement down — 3 s</span>');
}
/* ===== Light's looks ===== */
mkInst15('lsword88', b => {   /* point down, sculpted greatblade: tapered fuller, winged crossguard, wrapped grip, sunburst pommel */
  const L = [1, 0.97, 0.88], C = [1, 0.9, 0.56], G2 = [1, 0.82, 0.36], G3 = [0.85, 0.62, 0.22];
  b.push().t(0, -0.02, 0).box(0.11, 0.88, 0.02, L).pop();
  b.push().t(0, 0.0, 0).box(0.036, 0.86, 0.034, C, { e: 0.65 }).pop();
  b.push().t(0, -0.56, 0).crystal(4, 0.08, 0.26, L, { e: 0.25 }).pop();
  b.push().t(0, 0.42, 0).box(0.46, 0.055, 0.072, G2).pop();
  for (const s of [-1, 1]) b.push().t(s * 0.24, 0.44, 0).rz(-s * 0.48).crystal(4, 0.04, 0.16, G2, { e: 0.15 }).pop();
  b.push().t(0, 0.57, 0).cyl(6, 0.028, 0.032, 0.24, G3).pop();
  b.push().t(0, 0.72, 0).ico(0.06, G2, { e: 0.4 }).pop();
}, 64);
function sunQuad88(E, x, y, z, R, rot, r, g, b, a, shp, key) {   /* a flat shape on the ground, turned by rot (iceQuad87's grid, its UVs turned) */
  const n = 3, st = 2 * R / n, F = FXA; let o = fxAn;
  if (a < 0.01 || o + 60 * n * n > F.length) return;
  let H = E[key]; if (!H || Math.abs(H.R - R) > 0.1 * R) { H = E[key] = new Float32Array((n + 1) * (n + 1)); H.R = R; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const px = x - R + i * st, pz = z - R + j * st; H[j * (n + 1) + i] = Math.max(groundAt(px, pz, y + 2), terrainH(px, pz)) + 0.07; } }   /* (fitted again as it grows) */
  const c = Math.cos(rot), s = Math.sin(rot), U = (px, pz) => { const u = (px - x) / R, v = (pz - z) / R; return [c * u - s * v, s * u + c * v]; };
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const xa = x - R + i * st, za = z - R + j * st, xb = xa + st, zb = za + st, ya = H[j * (n + 1) + i], yb = H[j * (n + 1) + i + 1], yc = H[(j + 1) * (n + 1) + i + 1], yd = H[(j + 1) * (n + 1) + i];
    const A1 = U(xa, za), B1 = U(xb, za), C1 = U(xb, zb), D1 = U(xa, zb);
    fxV(F, o, xa, ya, za, r, g, b, a, A1[0], A1[1], shp); fxV(F, o + 10, xb, yb, za, r, g, b, a, B1[0], B1[1], shp); fxV(F, o + 20, xb, yc, zb, r, g, b, a, C1[0], C1[1], shp);
    fxV(F, o + 30, xa, ya, za, r, g, b, a, A1[0], A1[1], shp); fxV(F, o + 40, xb, yc, zb, r, g, b, a, C1[0], C1[1], shp); fxV(F, o + 50, xa, yd, zb, r, g, b, a, D1[0], D1[1], shp); o += 60;
  }
  fxAn = o;
}
function sun88(E, x, y, z, R, k, a) {   /* a gold sun on the ground: two 4-point stars, one turned 45°, and a bright heart */
  sunQuad88(E, x, y, z, R, G.time * 0.6, 1, 0.8, 0.32, 0.9 * a, 5.5, 'q0'); sunQuad88(E, x, y, z, R * 0.82, G.time * 0.6 + Math.PI / 4, 1, 0.88, 0.5, 0.78 * a, 5.5, 'q1');
  sunQuad88(E, x, y, z, R * 0.52, 0, 1, 0.94, 0.68, 0.65 * a, 3.5, 'q2'); sprite(x, y + 0.3, z, R * 0.95 * k, 1, 0.88, 0.5, 0.32 * a);
}
function pillar88(x, y0, z, y1, w, a) {   /* a pillar of light: a wide warm glow, a bright golden-white core, motes going up */
  beam(x, y0, z, x, y1, z, w, 1, 0.84, 0.4, 0.28 * a, 0, 1); beam(x, y0, z, x, y1, z, w * 0.42, 1, 0.93, 0.72, 0.62 * a, 0, 1); beam(x, y0, z, x, y1, z, w * 0.13, 1, 0.99, 0.92, 0.86 * a, 0, 1);
  if (FXR18() < 0.8 * a) { const an = fxr83(0, TAU), r = fxr83(0, w * 0.4); part(x + Math.cos(an) * r, y0 + fxr83(0, 2), z + Math.sin(an) * r, 0, fxr83(3, 8), 0, 0.9, 0.12, 0.03, 1, 0.92, 0.6, 1, 0, 1); }
}
DRAW66.sunbeam88 = (E) => {
  if (!see66(E.x, E.z, 220)) return;
  const f = E.t < E.T ? Math.min(1, E.t * 5) : clamp(1 - (E.t - E.T) / 0.4, 0, 1);
  pillar88(E.x, E.y, E.z, E.y + 32, E.R * 1.6, f);
  sun88(E, E.x, E.y, E.z, E.R * 1.05, 0.8, 0.78 * f);   /* rotating star mark on the ground */
  if (FXR18() < 0.6 * f) { const an = fxr83(0, TAU), r = Math.sqrt(FXR18()) * E.R; part(E.x + Math.cos(an) * r, E.y + 0.1, E.z + Math.sin(an) * r, 0, fxr83(1, 3), 0, 0.7, 0.1, 0.02, 1, 0.95, 0.7, 1, 0, 1); }
};
/* stunned by the sun's pillar (fxOver66) */
function stunFx88() {
  for (const m of G.mages) {
    if (!(m.stun88 > G.time) || m.isMon || m.state !== 'alive' || hyp(m.pos.x - cam.x, m.pos.z - cam.z) > 80) continue;
    const k = clamp((m.stun88 - G.time) / 0.3, 0, 1), y = m.pos.y + 2.35, T = G.time * 4;
    for (let i = 0; i < 4; i++) { const a = T + i * TAU / 4, x = m.pos.x + Math.cos(a) * 0.5, z = m.pos.z + Math.sin(a) * 0.5, h = y + 0.08 * Math.sin(a * 2); sprite(x, h, z, 0.34, 1, 0.9, 0.5, 0.75 * k); sprite(x, h, z, 0.13, 1, 1, 0.92, k); }
    sprite(m.pos.x, y, m.pos.z, 1.1, 1, 0.9, 0.6, 0.25 * k);
  }
}
/* Radiance: your weapon shines while it lasts */
DRAWM66.push(m => {
  if (!(m.rad88 > G.time) || m.isMon || m.state !== 'alive' || m.dist > 70) return;
  const o = castOrigin(m, _o2), k = clamp((m.rad88 - G.time) / 0.4, 0, 1);
  sprite(o.x, o.y, o.z, 0.9 + 0.15 * Math.sin(G.time * 9), 1, 0.9, 0.55, 0.55 * k); sprite(o.x, o.y, o.z, 0.35, 1, 1, 1, 0.8 * k);
  if (FXR18() < 0.3) part(o.x + fxr83(-0.2, 0.2), o.y + fxr83(-0.1, 0.2), o.z + fxr83(-0.2, 0.2), 0, fxr83(0.5, 1.5), 0, 0.5, 0.06, 0.02, 1, 0.9, 0.55, 1, 0, 1);
});
DRAW66.lsword88 = (E) => { const k = E.hit ? clamp(1 - (E.t - E.t0) / LG88.rad.stay, 0, 1) : 1; sprite(E.x, E.y + 0.2, E.z, 1.1, 1, 0.92, 0.6, 0.45 * k); if (!E.hit) beam(E.x, E.y + 0.8, E.z, E.x, E.y + 3, E.z, 0.12, 1, 0.95, 0.75, 0.35, 0, 1); };
DRAW66.sunfire88 = (E) => {
  if (!see66(E.x, E.z, 240)) return;
  const U = LG88.sun, g = clamp(E.t / U.at, 0, 1), up = E.up ? clamp(1 - (E.t - U.at) / 0.9, 0, 1) : 0, a = E.up ? Math.max(0.35, up) : 0.4 + 0.6 * g;
  sun88(E, E.x, E.y, E.z, U.R * (0.4 + 0.6 * g), g, a);
  if (E.up) pillar88(E.x, E.y, E.z, E.y + 40, U.R * 1.4 * (0.5 + 0.5 * up), up);
};
DRAW66.gsword88 = (E) => { if (!see66(E.x, E.z, 260)) return; const k = E.hit ? clamp(1 - (E.t - E.t0) / LG88.sun.gStay, 0, 1) : 1; sprite(E.x, E.y + 3, E.z, 5, 1, 0.9, 0.55, 0.3 * k); if (!E.hit) pillar88(E.x, E.y + 4, E.z, E.y + 20, 1.2, 0.5); };
DRAW66.judgeHit88 = (E) => { const k = clamp(1 - E.t / E.life, 0, 1); pillar88(E.x, E.y, E.z, E.y + 60, 2.2, k); sun88(E, E.x, E.y, E.z, 3.4 * (0.65 + 0.35 * (1 - k)), 1, 0.85 * k); };
DRAW66.judge88 = (E) => {   /* the column of light over the caller, and the gold rays at its feet (terrain cached unless moved > 0.35 m) */
  const k = clamp(E.t / LG88.jd.cast, 0, 1), m = E.m;
  if (!(hyp((E.cx99 || 1e9) - E.x, (E.cz99 || 1e9) - E.z) < 0.35)) { E.q0 = E.q1 = E.q2 = null; E.cx99 = E.x; E.cz99 = E.z; }
  pillar88(E.x, groundAt(E.x, E.z, E.y + 2) + 0.05, E.z, E.y + 120, 1.4 + 3 * k, 0.5 + 0.5 * k);
  sun88(E, E.x, E.y, E.z, 2.5 + 2.5 * k, 1, 0.5 + 0.4 * k);
  sprite(E.x, E.y + 2.6, E.z, 1.6 + 0.3 * Math.sin(G.time * 5), 1, 0.92, 0.6, 0.7);   /* (a halo of light over the head) */
  /* while it is being called: a sun burns under every foe near enough to see, growing brighter to the end */
  for (const q of (E.targets94 || [])) {
    if (q === m || q.state !== 'alive' || q.isMon || ally(q, m) || q.jdGrace88 > G.time || hyp(q.pos.x - cam.x, q.pos.z - cam.z) > 120) continue;
    const S = E.suns || (E.suns = new Map()); let s = S.get(q); if (!s) S.set(q, s = {}); if (!(hyp((s.x || 1e9) - q.pos.x, (s.z || 1e9) - q.pos.z) < 1)) { s.q0 = s.q1 = s.q2 = null; s.x = q.pos.x; s.z = q.pos.z; }
    sun88(s, q.pos.x, groundAt(q.pos.x, q.pos.z, q.pos.y + 1), q.pos.z, 1.6 + 2 * k, k, 0.45 + 0.55 * k);
    if (k > 0.8) pillar88(q.pos.x, q.pos.y, q.pos.z, q.pos.y + 14, 0.35 + 0.6 * (k - 0.8) * 5, (k - 0.8) * 3);
  }
};
SOLID15.push(far => {   /* the swords */
  if (!G.p66) return;
  for (const E of G.p66) {
    if ((E.k !== 'lsword88' && E.k !== 'gsword88') || hyp(E.x - cam.x, E.z - cam.z) > far) continue;
    const big = E.k === 'gsword88', k = E.hit ? clamp(1 - (E.t - E.t0) / (big ? LG88.sun.gStay : LG88.rad.stay), 0, 1) : 1, s = (big ? 5.2 : 1) * (0.4 + 0.6 * k);
    instYaw15('lsword88', E.x, E.y, E.z, s, E.yaw, 0, 0, [1, 0.95, 0.82], 0.85 * k + 0.15, 1, 1, 1);
  }
});
/* the warning on every screen while someone calls Judgement down; the flash when it falls (drawHUD) */
function judgeHud88() {
  let best = null; for (const m of G.mages) if (m.jd88 > G.time && m.state === 'alive' && (!best || m.jd88 < best.jd88)) best = m;
  if (best) {
    const left = Math.ceil(best.jd88 - G.time), mine = best === G.player, w = 360, x = HW / 2 - w / 2, y = 96;
    rr(x, y, w, 34, 10); hx.fillStyle = 'rgba(40,28,6,0.72)'; hx.fill(); hx.lineWidth = 2; hx.strokeStyle = `rgba(255,214,120,${G.opts && G.opts.rm ? 0.85 : 0.6 + 0.35 * Math.sin(G.time * 6)})`; hx.stroke();
    txt(mine ? `☀ Judgement falls in ${left}` : `☀ Judgement · ${left}`, HW / 2, y + 18, 15, '#ffe6a6', 'center', 800);
  }
  const f = G.judgeFx88 ? clamp(1 - (G.time - G.judgeFx88) / 0.9, 0, 1) : 0;
  const fa = 0.75 * f * (typeof hudFlashK99 === 'function' ? hudFlashK99() : 1);
  if (fa > 0.004) { hx.fillStyle = `rgba(255,248,220,${fa})`; hx.fillRect(0, 0, HW, HH); }
}
//# sourceURL=game/7-elements/1790_v88_light.js

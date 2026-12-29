/* ===== 1480_v83_4_set-corsair.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Set: Corsair ===== */
const CORSAIR84_IRON = [0.42, 0.42, 0.45], CORSAIR84_ASH = [0.74, 0.62, 0.44], CORSAIR84_BRASS = [0.8, 0.64, 0.3], CORSAIR84_SILVER = [0.86, 0.88, 0.92];
function corsair84Btn(t) { return t >= 7 ? CORSAIR84_SILVER : t >= 5 ? GOLD74 : t >= 2 ? CORSAIR84_BRASS : [0.5, 0.45, 0.38]; }   /* horn, brass, gold, then silver (grand) */
function corsair84Sash(d) { return d.tier <= 1 ? [0.55, 0.4, 0.3] : mixc([0.72, 0.1, 0.12], d.pal.acc, d.tier >= 7 ? 0.15 : 0.25); }   /* a red silk sash, touched with the element */
function corsair84Cuff(c, d) { return d.tier <= 1 ? scl(c.robe, 0.78) : mixc(c.inner || c.trim, c.robe, 0.25); }
set84('corsair', { el: 'water',
  name: 'Corsair', ref: 'Sea dress of 1690-1725: the cocked hat, a justaucorps with great cuffs over a waistcoat and sash, a roquelaure, a silk pistol sling, bucket-top boots and the boarding half-pike',
  names: { weapon: 'Boarding Half-pike', hat: 'Cocked Hat', cloak: 'Roquelaure', robe: 'Justaucorps', shoes: 'Bucket-top Boots', relic: 'Brass Spyglass' },
  /* the justaucorps: fitted to the waist, its skirts flaring to the knee and open in front; the waistcoat shows between */
  robe: {
    skirt: [[0.36, 0.46], [0.352, 0.53], [0.338, 0.575], [0.335, 0.585], [0.322, 0.655], [0.318, 0.665], [0.296, 0.73], [0.272, 0.79], [0.256, 0.84]], sl: 'fit', leg: 0.5, fold: 0.9, open: 0.3,
    paint: [
      { a: 1.05, w: 0.3, y0: 0.58, y1: 0.66, col: (c) => scl(c.robe, 0.72) }, { a: -1.05, w: 0.3, y0: 0.58, y1: 0.66, col: (c) => scl(c.robe, 0.72) },   /* pocket flaps */
      { a: -1.18, w: 0.07, y0: 0.5, y1: 0.8, col: (c, d) => corsair84Sash(d) }, { a: -1.4, w: 0.06, y0: 0.56, y1: 0.8, col: (c, d) => scl(corsair84Sash(d), 0.85) },   /* the sash's tails */
      { a: Math.PI, w: 0.035, y0: 0.6, y1: 0.86, col: 'dark' }   /* the slit at the back */
    ],
    x(B, c, d) {
      const t = d.tier, P = prof58(c), btn = corsair84Btn(t), sash = corsair84Sash(d), wc = t >= 7 ? mixc(c.inner || c.trim, GOLD74, 0.25) : (c.inner || c.trim), fz = y => R58(P, y) * dep58(y);
      patch58(B, c, 0.84, 1.33, y => 0.2 + 0.08 * clamp((y - 1.15) / 0.18, 0, 1), wc, 1.012, 6);   /* the waistcoat */
      if (t >= 7) for (let k = 0; k < 4; k++) { const y = 0.93 + k * 0.1; B.push().t(0.05 * (k % 2 ? 1 : -1), y, fz(y) * 1.012 + 0.004).s(1, 1, 0.2).sphere(0.022, scl(wc, 0.8), { lat: 2, lon: 5 }).pop(); }   /* damask */
      for (let k = 0; k < 12; k++) { const y = 0.88 + k * 0.037; B.push().t(0, y, fz(y) * 1.012 + 0.008).sphere(0.0095, btn, { lat: 2, lon: 4, e: t >= 9 ? 0.4 : 0 }).pop(); }   /* its buttons */
      for (const s of [-1, 1]) {   /* the coat's front edges, buttoned on one side */
        const a = FRONT58 + s * 0.23;
        B.lathe([[R58(P, 0.83) * 1.018, 0.83], [R58(P, 1.0) * 1.018, 1.0], [R58(P, 1.17) * 1.018, 1.17], [R58(P, 1.3) * 1.018, 1.3]], t >= 5 ? GOLD74 : scl(c.robe, 0.7), { seg: 1, a0: a - 0.03, a1: a + 0.03, sz: dep58 });
        if (s > 0) for (let k = 0; k < 6; k++) { const y = 0.9 + k * 0.075, R = R58(P, y) * 1.02; B.push().t(Math.cos(FRONT58 + 0.3) * R, y, Math.sin(FRONT58 + 0.3) * R * dep58(y) + 0.005).sphere(0.011, btn, { lat: 2, lon: 4 }).pop(); }
      }
      B.lathe([[0.272, 0.795], [0.282, 0.83], [0.276, 0.875]], (i) => scl(sash, 0.88 + 0.1 * i), { seg: 16, sz: dep58, rf: (a) => 1 + 0.02 * Math.sin(a * 9) });   /* the sash */
      { const a = FRONT58 - 1.28, R = 0.29; B.push().t(Math.cos(a) * R, 0.83, Math.sin(a) * R * dep58(0.83)).sphere(0.04, scl(sash, 0.9), { sx: 0.8, sz: 0.7, lat: 3, lon: 6 }).pop(); }   /* its knot at the left hip */
      B.lathe([[0.16, 1.35], [0.15, 1.39], [0.14, 1.4]], scl(c.robe, 0.85), { seg: 12, sz: () => 0.8 });   /* the neckband */
      if (t >= 7) { B.push().t(0, 1.31, fz(1.31) + 0.012).rx(0.25).s(1, 1, 0.35).cyl(6, 0.05, 0.025, 0.1, WHITE74).pop(); B.push().t(0, 1.36, 0.12).sphere(0.035, WHITE74, { sx: 1.3, sz: 0.6, lat: 3, lon: 6 }).pop(); }   /* a white neckcloth (grand) */
      /* the sling over the left shoulder to the right hip, two pistols hanging on it */
      const sl = t >= 7 ? [0.66, 0.1, 0.14] : t >= 2 ? scl(mixc(c.robe, [0.3, 0.2, 0.12], 0.6), 0.9) : [0.36, 0.26, 0.16];
      const S = []; for (let i = 0; i <= 24; i++) { const f = i / 24 * TAU, y = 1.115 + 0.26 * Math.cos(f), r = R58(P, y) * 1.07 + 0.016; S.push([Math.cos(f) * r, y, Math.sin(f) * r * Math.max(dep58(y), 0.66), 0.017]); }
      B.tube(S, sl, { seg: 4 });
      const gun = (x, y, z, ry, rz) => {   /* a pistol hung by its belt hook: the barrel down, the butt up */
        B.push().t(x, y, z).ry(ry).rz(rz);
        B.push().t(0, -0.17, 0).cyl(6, 0.012, 0.013, 0.17, CORSAIR84_IRON).pop();   /* the barrel */
        B.push().t(0, -0.17, 0).cyl(6, 0.016, 0.016, 0.014, t >= 5 ? GOLD74 : CORSAIR84_BRASS).pop();
        B.push().t(0.006, -0.03, 0).box(0.03, 0.04, 0.02, CORSAIR84_IRON).pop();   /* the lock */
        B.tube([[0, -0.02, 0, 0.018], [0.012, 0.03, 0, 0.02], [0.035, 0.07, 0, 0.022], [0.06, 0.09, 0, 0.024]], [0.4, 0.24, 0.12], { seg: 6 });   /* the grip */
        B.push().t(0.068, 0.096, 0).sphere(0.03, t >= 5 ? GOLD74 : CORSAIR84_BRASS, { lat: 3, lon: 6, e: t >= 9 ? 0.4 : 0 }).pop();   /* the butt cap */
        B.pop();
      };
      gun(-0.1, 1.02, fz(1.02) + 0.035, 0.2, 0.55); gun(-0.21, 0.92, fz(0.92) * 0.9 + 0.04, 0.6, 0.62);
    },
    /* a sleeve to the forearm and a great turned-back cuff, the shirt's ruffle at the wrist */
    arm(A, c, d) {
      const t = d.tier, cuff = corsair84Cuff(c, d), btn = corsair84Btn(t);
      A.lathe([[0.075, -0.4], [0.077, -0.32], [0.085, -0.2], [0.092, -0.08], [0.094, 0], ...TOP893], (i) => scl(c.robe, 0.84 + 0.16 * i / 6), { seg: 10 });
      A.lathe([[0.118, -0.6], [0.124, -0.57], [0.112, -0.44], [0.098, -0.38], [0.074, -0.37]], (i) => scl(cuff, 0.86 + 0.14 * i / 4), { seg: 10 });   /* the cuff */
      bellMouth893(A, 0.118, -0.6, scl(cuff, 0.5), LINEN74, { depth: 0.12 });   /* (the cuff open, the shirt's sleeve inside) */
      if (t >= 5) A.lathe([[0.125, -0.6], [0.127, -0.575]], GOLD74, { seg: 10, e: t >= 9 ? 0.35 : 0 });   /* gold lace */
      for (let k = 0; k < 3; k++) A.push().t(0, -0.56 + k * 0.05, 0.115 - k * 0.006).sphere(0.011, btn, { lat: 2, lon: 4 }).pop();
      A.lathe([[0.07, -0.66], [0.08, -0.63], [0.07, -0.6]], t >= 7 ? WHITE74 : LINEN74, { seg: 8, rf: (a) => 1 + 0.12 * Math.sin(a * 6) });   /* the shirt's ruffle */
    }
  },
  /* the cocked hat: a round crown, the brim turned up in three walls, one point to the front */
  hat(H, d, rt) {
    const t = d.tier, hc = scl(d.cloth, 0.78), tc = rt ? TIER16[rt].col : (t >= 2 ? d.pal.acc : scl(hc, 1.3)), N = 30, y0 = 0.31;
    H.lathe([[0.236, y0 - 0.02], [0.238, y0 + 0.08], [0.232, y0 + 0.15], [0.21, y0 + 0.19], [0.13, y0 + 0.21], [0, y0 + 0.215]], (i) => scl(hc, 0.86 + 0.14 * i / 5), { seg: 18 });   /* the crown */
    H.lathe([[0.241, y0 - 0.005], [0.242, y0 + 0.04]], tc, { seg: 18, e: rt ? 0.3 : 0 });   /* the band: the rarity of the hat you found */
    const edge = [], rows = [[], [], []];
    for (let j = 0; j <= N; j++) {
      const a = FRONT58 + j / N * TAU; let p = (a - FRONT58) / (TAU / 3); p -= Math.round(p); const psi = p * TAU / 3, k = Math.pow(Math.cos(1.5 * psi), 6);
      const R = 0.31 + 0.17 * k, h = 0.235 - 0.1 * k, ca = Math.cos(a), sa = Math.sin(a);
      rows[0].push([ca * 0.238, y0 - 0.015, sa * 0.238]); rows[1].push([ca * (0.26 + 0.04 * k), y0 - 0.03, sa * (0.26 + 0.04 * k)]); rows[2].push([ca * R, y0 + h, sa * R]); edge.push([ca * R, y0 + h, sa * R, 0.011]);
    }
    H.grid(rows, (i) => scl(hc, 0.82 + 0.12 * i));   /* the cocked brim */
    H.tube(edge, t >= 5 ? GOLD74 : scl(hc, 0.7), { seg: 4, e: t >= 9 ? 0.4 : 0 });   /* its edge (gold lace) */
    { const a = FRONT58 - 1.0; H.push().t(Math.cos(a) * 0.31, y0 + 0.11, Math.sin(a) * 0.31).ry(-a + Math.PI / 2).rx(-0.2).sphere(0.04, tc, { sz: 0.35, lat: 3, lon: 8, e: rt ? 0.3 : 0 }).pop(); }   /* a cockade */
    if (t >= 7) for (let k = 0; k < 9; k++) {   /* a red feather laid along the walls (grand) */
      const a = FRONT58 + 1.3 + k * 0.3, R = 0.33, h = y0 + 0.17 + 0.02 * Math.sin(k * 0.8);
      H.push().t(Math.cos(a) * R, h, Math.sin(a) * R).ry(-a).sphere(0.05, k % 2 ? [0.78, 0.12, 0.12] : [0.68, 0.08, 0.1], { sx: 1.1, sy: 0.5, sz: 0.55, lat: 3, lon: 6 }).pop();
    }
  },
  /* the roquelaure: a bell-shaped cloak from a collar, open in front, to the knee */
  cloak: {
    pcs: [{ n: 17, m: 6, a0: -2.58, a1: 2.58 }], l: 0.86, fl: 0.55, arms: true,
    col(d, base, i, j, sh, out, S) {   /* a deeper collar; grand: a bright edge down the front */
      const t = d.tier, n = S.pcs[0].n; let c = base;
      if (j === 0) c = scl(base, 0.72); else if (t >= 5 && (i === 0 || i === n - 2)) c = mixc(base, d.pal.acc, 0.6);
      out[0] = c[0] * sh; out[1] = c[1] * sh; out[2] = c[2] * sh; out[3] = 0; return out;
    }
  },
  /* bucket-top boots: a shaft to the knee and a wide bucket round it, a square toe; grand: lace boot-hose in the bucket */
  shoes(L, d, rt, c) {
    const t = d.tier, lea = t <= 1 ? [0.36, 0.24, 0.14] : t >= 8 ? [0.14, 0.11, 0.1] : [0.2, 0.15, 0.12], hi = scl(lea, 1.25), tc = rt ? TIER16[rt].col : scl(lea, 1.6), M = t >= 5 ? GOLD74 : CORSAIR84_BRASS;
    L.push().t(0, -0.858, 0.045).sphere(0.076, lea, { sx: 0.88, sy: 0.6, sz: 1.42, lat: 4, lon: 8 }).pop();
    L.push().t(0, -0.9, 0.13).box(0.1, 0.05, 0.08, lea).pop();   /* the square toe */
    L.push().t(0, -0.904, 0.05).box(0.11, 0.012, 0.25, scl(lea, 0.6)).pop();
    L.push().t(0, -0.904, -0.05).box(0.09, 0.03, 0.06, scl(lea, 0.55)).pop();   /* the heel */
    L.lathe([[0.078, -0.86], [0.082, -0.76], [0.092, -0.66], [0.097, -0.6]], (i) => scl(lea, 0.9 + 0.08 * i), { seg: 10 });   /* the shaft */
    L.lathe([[0.097, -0.6], [0.132, -0.55], [0.155, -0.49], [0.163, -0.42], [0.16, -0.4]], (i) => scl(hi, 0.9 + 0.05 * i), { seg: 12, dy: (a, y, i) => i >= 3 ? -0.05 * Math.max(0, -Math.sin(a)) : 0 });   /* the bucket, dipping at the back */
    L.lathe([[0.1, -0.615], [0.101, -0.59]], tc, { seg: 10, e: rt ? 0.3 : 0 });   /* the garter strap: the rarity of the boots you found */
    L.push().t(0.0, -0.615, 0.1).box(0.03, 0.03, 0.01, M).pop();
    if (t >= 4) L.push().t(0, -0.8, 0.075).rx(-0.5).box(0.1, 0.02, 0.06, scl(lea, 1.3)).pop();   /* a spur leather over the instep */
    if (t >= 7) L.lathe([[0.145, -0.43], [0.16, -0.39], [0.17, -0.38]], WHITE74, { seg: 12, rf: (a) => 1 + 0.08 * Math.sin(a * 9), dy: (a) => -0.05 * Math.max(0, -Math.sin(a)) });   /* lace boot-hose */
  },
  /* the boarding half-pike: an ash shaft, an iron socket with long langets, a square spike; grand: a gilt shell guard */
  staff(b, d, ec) {
    const t = d.tier, ash = t >= 8 ? [0.86, 0.78, 0.62] : CORSAIR84_ASH, iron = t >= 7 ? CORSAIR84_SILVER : CORSAIR84_IRON, M = t >= 5 ? GOLD74 : CORSAIR84_BRASS, top = 0.86;
    b.lathe([[0.02, -0.76], [0.024, -0.6], [0.024, 0.3], [0.022, top]], (i) => scl(ash, 0.84 + 0.05 * i), { seg: 7 });
    b.push().t(0, -0.8, 0).cyl(7, 0.018, 0.027, 0.06, iron).pop();   /* the butt cap */
    b.lathe([[0.027, top - 0.02], [0.03, top + 0.02], [0.028, top + 0.08]], iron, { seg: 7 });   /* the socket */
    for (const s of [-1, 1]) b.push().t(s * 0.024, top - 0.25, 0).box(0.008, 0.27, 0.014, iron).pop();   /* langets */
    if (t >= 2) for (const y of [top - 0.2, top - 0.1]) for (const s of [-1, 1]) b.push().t(s * 0.029, y, 0).sphere(0.007, M, { lat: 2, lon: 4 }).pop();
    b.push().t(0, top + 0.1, 0).sphere(0.032, ec, { e: 1, lat: 3, lon: 6 }).pop();   /* the element's light at the spike's root */
    b.push().t(0, top + 0.08, 0).ry(Math.PI / 4).cyl(4, 0.024, 0, 0.28, iron, { e: t >= 9 ? 0.25 : 0 }).pop();   /* the square spike */
    if (t >= 2) b.lathe([[0.03, -0.06], [0.03, 0.16]], [0.3, 0.2, 0.12], { seg: 7 });   /* a grip of cord */
    if (t >= 5) { b.push().t(0, 0.3, 0).lathe([[0.03, 0], [0.06, 0.012], [0.072, 0.03], [0.068, 0.036]], M, { seg: 9, e: t >= 9 ? 0.3 : 0.05 }).pop(); }   /* a gilt shell guard */
  },
  /* the Artifact: a brass spyglass tucked into the sash */
  relic(B, c, d) {
    const t = d.tier, M = t >= 5 ? GOLD74 : CORSAIR84_BRASS, a = FRONT58 - 0.62, R = 0.315, x = Math.cos(a) * R, z = Math.sin(a) * R * dep58(0.83) + 0.02;
    B.push().t(x, 0.83, z).ry(-a + Math.PI / 2).rz(0.7);
    B.push().t(0, -0.11, 0).cyl(8, 0.027, 0.027, 0.14, t >= 7 ? [0.2, 0.14, 0.1] : [0.32, 0.22, 0.12]).pop();   /* the body, leather-covered */
    B.push().t(0, 0.03, 0).cyl(8, 0.022, 0.022, 0.1, M, { e: t >= 9 ? 0.3 : 0.05 }).pop();   /* the draw */
    B.push().t(0, 0.13, 0).cyl(8, 0.017, 0.017, 0.06, M).pop();
    for (const y of [-0.115, 0.02]) B.push().t(0, y, 0).cyl(8, 0.031, 0.031, 0.02, M).pop();
    B.push().t(0, -0.12, 0).sphere(0.024, t >= 9 ? d.glow : [0.55, 0.7, 0.8], { sy: 0.2, lat: 2, lon: 6, e: t >= 9 ? 0.7 : 0.2 }).pop();   /* the lens */
    B.pop();
  }
});
//# sourceURL=game/4-mages/1480_v83_4_set-corsair.js

/* ===== 1340_v83_4_set-necromancer.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Set: Necromancer ===== */
const NECRO84_BONE = [0.9, 0.87, 0.78], NECRO84_IRON = [0.14, 0.13, 0.15], NECRO84_STEEL = [0.6, 0.62, 0.66], NECRO84_GLASS = [0.8, 0.86, 0.9], NECRO84_SAND = [0.86, 0.74, 0.5];
/* a shell round the head: rows [r, y, gap (half-angle open at the front), depth, forward offset] */
function NECRO84_shell(B, rows, seg, col, fold) {
  const G = [];
  for (const [r, y, g, k, oz] of rows) { const row = [], f = fold ? fold * clamp((0.05 - y) / 0.27, 0, 1) : 0; for (let j = 0; j <= seg; j++) { const a = FRONT58 + g + (TAU - 2 * g) * j / seg, rr = r * (1 + f * Math.sin(a * 7 + 0.6)); row.push([Math.cos(a) * rr, y, Math.sin(a) * rr * k + oz]); } G.push(row); }
  B.grid(G, col);
}
/* a stylised skull bead: a round cranium, a smaller jaw, two dark eyes (facing +z) */
function NECRO84_skull(B, x, y, z, s, col, e) {
  B.push().t(x, y, z).sphere(s, col, { sy: 1.05, lat: 3, lon: 6, e: e || 0 }).pop();
  B.push().t(x, y - s * 0.75, z + s * 0.15).sphere(s * 0.62, col, { sx: 0.9, sy: 0.7, lat: 2, lon: 5, e: e || 0 }).pop();
  for (const sx of [-1, 1]) B.push().t(x + sx * s * 0.38, y - s * 0.05, z + s * 0.86).sphere(s * 0.27, [0.08, 0.06, 0.07], { lat: 2, lon: 4 }).pop();
}
set84('necromancer', { el: 'shadow',
  name: 'Necromancer', ref: 'Holbein\'s Dance of Death, the hooded mourners of the Burgundian tombs, a scholar\'s cappa, poulaines and the Torre Abbey memento mori jewel',
  names: { weapon: 'Hourglass Lance', hat: 'Mourner\'s Cowl', cloak: 'Mourning Mantle', robe: 'Cappa', shoes: 'Poulaines', relic: 'Coffin Jewel' },
  /* the scholar's gown: to the ankle */
  robe: {
    skirt: [[0.352, 0.05], [0.35, 0.15], [0.343, 0.3], [0.33, 0.45], [0.31, 0.6], [0.287, 0.72], [0.268, 0.8], [0.264, 0.84]], sl: 'bell', leg: 0.32, fold: 1.1,
    paint: [{ a: 0, w: Math.PI, y0: -1, y1: 3, col: (c, d) => NECRO84_gown(c, d) },
      { a: -0.13, w: 0.06, y0: -1, y1: 0.85, col: (c, d) => (d.tier >= 6 ? NECRO84_face(c, d) : NECRO84_gown(c, d)) }, { a: 0.13, w: 0.06, y0: -1, y1: 0.85, col: (c, d) => (d.tier >= 6 ? NECRO84_face(c, d) : NECRO84_gown(c, d)) }],
    x(B, c, d) {
      const t = d.tier, P = prof58(c), fz = (y, k) => R58(P, y) * dep58(y) * (k || 1);
      const cord = t >= 4 ? GOLD74 : t >= 2 ? NECRO84_BONE : mixc(LINEN74, c.robe, 0.3);
      const R = []; for (let i = 0; i <= 18; i++) { const a = i / 18 * TAU; R.push([Math.cos(a) * R58(P, 0.83) * 1.05, 0.83, Math.sin(a) * R58(P, 0.83) * 1.05 * dep58(0.83), 0.015]); }
      B.tube(R, cord, { seg: 5 });   /* the cincture */
      B.push().t(-0.06, 0.83, fz(0.83, 1.05) * 0.99 + 0.01).sphere(0.024, cord, { lat: 3, lon: 5 }).pop();
      for (const [dx, y1] of [[-0.05, 0.5], [-0.09, 0.54]]) {   /* its ends, to the knee, tasselled */
        B.tube([[-0.06, 0.82, fz(0.82) * 1.06, 0.012], [dx, 0.68, fz(0.68) * 1.04 + 0.01, 0.01], [dx - 0.004, y1 + 0.04, fz(y1 + 0.04) * 1.04 + 0.01, 0.009]], cord, { seg: 4 });
        B.push().t(dx - 0.004, y1 - 0.025, fz(y1) * 1.04 + 0.01).cyl(6, 0.024, 0.01, 0.07, t >= 9 ? d.glow : scl(cord, 0.88), { e: t >= 9 ? 0.4 : 0 }).pop();
      }
      if (t >= 6) {   /* velvet facings up the front, and a string of skull beads at the right hip */
        const v = NECRO84_face(c, d);
        for (const s of [-1, 1]) B.lathe([[0.236, 0.86], [0.248, 0.95], [0.266, 1.06], [0.28, 1.17], [0.276, 1.25], [0.244, 1.32]].map(([r, y]) => [r * 1.014, y]), v, { seg: 1, a0: FRONT58 + s * 0.13 - 0.06, a1: FRONT58 + s * 0.13 + 0.06, sz: dep58 });
        for (let k = 0; k < 5; k++) { const y = 0.78 - k * 0.055, a = FRONT58 + 0.55 + 0.04 * k, r = R58(P, y) * 1.07; NECRO84_skull(B, Math.cos(a) * r, y, Math.sin(a) * r * dep58(y) + 0.006, 0.018, NECRO84_BONE, t >= 9 ? 0.25 : 0); }
      }
      B.lathe([[0.15, 1.33], [0.13, 1.41]], scl(NECRO84_gown(c, d), 0.85), { seg: 12, sz: () => 0.86 });   /* a close round neck */
    },
    arm(A, c, d) {   /* full sleeves widening to the wrist, lined; the cuff in the dye, gold from tier V */
      const t = d.tier, robe = NECRO84_gown(c, d), cuff = t >= 4 ? GOLD74 : t >= 2 ? c.trim : scl(c.robe, 0.75), lin = t >= 2 ? NECRO84_face(c, d) : scl(robe, 0.6);
      A.lathe([[0.168, -0.62], [0.162, -0.58], [0.135, -0.44], [0.112, -0.3], [0.097, -0.15], [0.093, -0.02], ...TOP893], (i) => scl(robe, 0.82 + 0.18 * i / 7), { seg: 15, rf: (a, y) => 1 + (y < -0.3 ? 0.06 * Math.sin(a * 5) * (-0.3 - y) / 0.32 : 0) });   /* (15 sides, three to each of its five folds) */
      A.lathe([[0.174, -0.628], [0.17, -0.58]], cuff, { seg: 15, e: t >= 9 ? 0.35 : 0, rf: (a) => 1 + 0.06 * Math.sin(a * 5) });
      bellMouth893(A, 0.168, -0.62, lin, scl(robe, 0.7), { seg: 15 });   /* (open and lined, not a disc) */
    }
  },
  /* the mourner's cowl: a deep */
  hat(H, d, rt) {
    const t = d.tier, hc = d.cloth, tc = rt ? TIER16[rt].col : t >= 4 ? NECRO84_BONE : scl(hc, 0.62), lin = scl(mixc(hc, d.pal.dark, 0.6), 0.45);
    const rows = [[0.37, -0.22, 0, 0.78, 0], [0.34, -0.15, 0, 0.82, 0.015], [0.3, -0.06, 0, 0.9, 0.035], [0.305, 0.03, 0.22, 1, 0.06], [0.322, 0.1, 0.42, 1, 0.07], [0.332, 0.2, 0.47, 1, 0.075], [0.328, 0.3, 0.43, 1, 0.072], [0.312, 0.37, 0.26, 1, 0.064], [0.28, 0.43, 0, 1, 0.045], [0.21, 0.49, 0, 1, 0.012], [0.12, 0.53, 0, 1, -0.03], [0.04, 0.55, 0, 1, -0.06]];
    NECRO84_shell(H, rows, 14, (i, j) => scl(hc, (0.8 + 0.2 * Math.min(1, i / 9)) * (i < 3 && j % 2 ? 0.9 : 1)), 0.045);
    NECRO84_shell(H, rows.slice(2, 9).map(([r, y, g, k, oz]) => [r * 0.95, y, g, k, oz * 0.95]), 14, lin);   /* the dark lining */
    H.lathe([[0.226, 0.168], [0.236, 0.235], [0.255, 0.3], [0.276, 0.35], [0.284, 0.378]], (i) => scl(lin, 0.45 + 0.15 * i / 4), { seg: 8, a0: FRONT58 - 0.62, a1: FRONT58 + 0.62, oz: (y) => 0.064 * clamp((y - 0.17) / 0.2, 0, 1) });   /* the hood's brow overhangs the eyes: they sit in its shadow */
    const E = []; for (let i = 3; i <= 7; i++) { const [r, y, g, k, oz] = rows[i], a = FRONT58 + g; E.push([Math.cos(a) * r * 1.01, y, Math.sin(a) * r * 1.01 * k + oz, 0.02]); }
    E.push([0, 0.405, 0.3 * 1.01 + 0.058, 0.02]);
    for (let i = 7; i >= 3; i--) { const [r, y, g, k, oz] = rows[i], a = FRONT58 - g; E.push([Math.cos(a) * r * 1.01, y, Math.sin(a) * r * 1.01 * k + oz, 0.02]); }
    E.push([0, -0.0, 0.3 * 1.01 + 0.04, 0.02], E[0].slice());
    H.tube(E, tc, { seg: 5, e: rt ? 0.3 : 0 });   /* the rim */
    if (t >= 4) {   /* bone-white piping: round the shoulder fall and over the crown, following the hood's folds */
      const at = (i, a, k) => { const [r, y, g, d2, oz] = rows[i], f = 0.045 * clamp((0.05 - y) / 0.27, 0, 1), rr = r * (1 + f * Math.sin(a * 7 + 0.6)) * k; return [Math.cos(a) * rr, y, Math.sin(a) * rr * d2 + oz, 0.011]; };
      const Hm = []; for (let j = 0; j <= 28; j++) Hm.push(at(0, j / 28 * TAU, 1.012));
      H.tube(Hm, NECRO84_BONE, { seg: 4 });
      const S = []; for (let i = 8; i < rows.length; i++) S.push(at(i, FRONT58, 1.012)); for (let i = rows.length - 1; i >= 0; i--) S.push(at(i, FRONT58 + Math.PI, 1.012));
      H.tube(S, NECRO84_BONE, { seg: 4 });
    }
    if (t >= 6) H.lathe([[0.206, 0.385], [0.2, 0.41]], NECRO84_BONE, { seg: 8, a0: FRONT58 - 0.8, a1: FRONT58 + 0.8 });   /* the skullcap's edge at the brow */
    if (t >= 9) for (const s of [-1, 1]) H.push().t(s * 0.07, 0.24, 0.226).sphere(0.016, d.glow, { lat: 2, lon: 5, e: 0.6 }).pop();
  },
  hatStyle: 'hood',
  /* the mourning mantle: closed all round and down to the ground */
  cloak: { pcs: [{ n: 13, m: 8, a0: -2.8, a1: 2.8 }], l: 1.42, fl: 0.16, arms: true,
    col(d, base, i, j, sh, out) { const k = sh * (i % 2 ? 0.8 : 1.04); out[0] = base[0] * k; out[1] = base[1] * k; out[2] = base[2] * k; out[3] = 0; return out; } },
  /* poulaines: the toe drawn out into a long point */
  shoes(L, d, rt, c) {
    const t = d.tier, lea = t >= 2 ? mixc(NECRO84_IRON, d.pal.dark, 0.45) : [0.26, 0.2, 0.16], strap = rt ? TIER16[rt].col : t >= 4 ? GOLD74 : scl(lea, 1.6);
    L.push().t(0, -0.86, 0.035).sphere(0.07, lea, { sx: 0.8, sy: 0.55, sz: 1.45, lat: 4, lon: 8 }).pop();
    L.tube([[0, -0.866, 0.12, 0.046], [0, -0.872, 0.21, 0.033], [0, -0.87, 0.3, 0.022], [0, -0.857, 0.38, 0.013], [0, -0.835, 0.44, 0.007], [0, -0.808, 0.47, 0.002]], lea, { seg: 7 });   /* the point, lifting at its tip */
    L.push().t(0, -0.895, 0.06).sphere(0.07, scl(lea, 0.6), { sx: 0.76, sy: 0.1, sz: 1.6, lat: 3, lon: 8 }).pop();
    L.lathe([[0.066, -0.835], [0.068, -0.79]], lea, { seg: 9 });
    L.tube([[0.06, -0.85, -0.03, 0.009], [0.068, -0.835, 0.03, 0.009], [0.05, -0.82, 0.07, 0.009]], strap, { seg: 4, e: rt ? 0.3 : 0 });   /* the latchet */
    L.push().t(0.068, -0.835, 0.03).box(0.012, 0.022, 0.022, t >= 4 ? GOLD74 : NECRO84_STEEL).pop();
    if (t >= 6) {
      L.lathe([[0.072, -0.54], [0.074, -0.51]], t >= 9 ? d.glow : GOLD74, { seg: 9, e: t >= 9 ? 0.4 : 0 });   /* the garter */
      L.tube([[0, -0.81, 0.47, 0.005], [0, -0.73, 0.38, 0.005], [0, -0.63, 0.22, 0.005], [0, -0.53, 0.08, 0.005]], GOLD74, { seg: 3 });
    }
    void c;
  },
  /* Death's hourglass lance: a black shaft */
  staff(b, d, ec) {
    const t = d.tier, wood = t >= 2 ? mixc(NECRO84_IRON, d.pal.dark, 0.35) : [0.2, 0.17, 0.16], fr = t >= 6 ? NECRO84_BONE : t >= 4 ? GOLD74 : scl(NECRO84_STEEL, 0.6), disc = t >= 4 ? GOLD74 : scl(NECRO84_STEEL, 0.7);
    const h0 = 0.6, h1 = 0.84, hm = (h0 + h1) / 2;
    b.lathe([[0.022, -0.79], [0.027, -0.74], [0.028, -0.2], [0.026, 0.3], [0.025, h0]], i => scl(wood, 0.85 + 0.15 * i / 4), { seg: 7 });
    b.lathe([[0.024, h1], [0.023, 1.0]], wood, { seg: 7 });
    if (t >= 2) b.push().t(0, -0.835, 0).cyl(7, 0.018, 0.028, 0.06, disc).pop();
    for (const y of [h0, h1 - 0.016]) b.push().t(0, y, 0).cyl(10, 0.078, 0.078, 0.016, disc, { cap0: true, cap1: true, e: t >= 9 ? 0.2 : 0 }).pop();   /* the end discs */
    for (let k = 0; k < 3; k++) { const a = k / 3 * TAU + 0.5; b.push().t(Math.cos(a) * 0.064, h0 + 0.016, Math.sin(a) * 0.064).cyl(5, 0.009, 0.009, h1 - h0 - 0.032, fr).pop(); }   /* three posts */
    b.push().t(0, h0 + 0.016, 0).cyl(8, 0.056, 0.007, hm - h0 - 0.016, NECRO84_GLASS, { e: 0.12 }).pop();   /* the glass, two cones tip to tip */
    b.push().t(0, h1 - 0.016, 0).rx(Math.PI).cyl(8, 0.056, 0.007, h1 - hm - 0.016, NECRO84_GLASS, { e: 0.12 }).pop();
    const sand = t >= 4 ? ec : mixc(NECRO84_SAND, ec, 0.45), se = t >= 4 ? 0.85 : 0.35;
    b.push().t(0, h0 + 0.018, 0).cyl(8, 0.05, 0.02, 0.045, sand, { e: se }).pop();   /* the sand fallen */
    b.push().t(0, h1 - 0.05, 0).rx(Math.PI).cyl(8, 0.034, 0.008, 0.03, sand, { e: se }).pop();   /* the sand still to fall */
    b.push().t(0, hm - 0.05, 0).cyl(4, 0.004, 0.004, 0.06, sand, { e: se }).pop();
    b.lathe([[0.026, 0.98], [0.034, 1.0], [0.03, 1.03]], disc, { seg: 7 });   /* the blade's socket */
    b.push().t(0, 1.03, 0).s(1, 1, 0.28).lathe([[0.03, 0], [0.056, 0.06], [0.05, 0.13], [0.026, 0.19], [0, 0.23]], t >= 9 ? mixc(NECRO84_STEEL, d.glow, 0.3) : NECRO84_STEEL, { seg: 8, e: t >= 9 ? 0.3 : 0 }).pop();   /* the leaf blade */
    if (t >= 6) NECRO84_skull(b, 0, h0 - 0.06, 0, 0.034, NECRO84_BONE, t >= 9 ? 0.3 : 0);   /* the skull knop */
  },
  /* the Artifact: the Torre Abbey Jewel — a little coffin of black enamel and gold on a chain of gold links and small bones */
  relic(B, c, d) {
    const t = d.tier, P = prof58(c), y = 0.99, z = R58(P, y) * dep58(y) + 0.016, M = t >= 4 ? GOLD74 : [0.72, 0.56, 0.3];
    const ch = []; for (let i = 0; i <= 10; i++) { const u = i / 10, a = Math.PI * (0.12 + 0.76 * u), x = Math.cos(a) * 0.13, yy = 1.06 + (1 - Math.sin(a)) * 0.36, r = R58(P, yy); ch.push([x, yy, r * dep58(yy) * Math.sqrt(Math.max(0, 1 - x * x / (r * r))) + 0.012, 0.005]); }
    B.tube(ch, M, { seg: 3 });
    for (const i of [2, 4, 6, 8]) { const p = ch[i]; B.push().t(p[0], p[1], p[2] + 0.004).rz(0.6 * (i - 5) / 3).box(0.006, 0.03, 0.006, NECRO84_BONE).pop(); for (const s of [-1, 1]) B.push().t(p[0] + s * 0.004, p[1] + s * 0.016, p[2] + 0.004).sphere(0.006, NECRO84_BONE, { lat: 2, lon: 4 }).pop(); }   /* small bones among the links */
    const C = [[-0.014, 0.055], [0.014, 0.055], [0.026, 0.028], [0.017, -0.056], [-0.017, -0.056], [-0.026, 0.028]];   /* the coffin's outline */
    const enamel = t >= 6 ? [0.05, 0.04, 0.06] : scl(M, 0.5);
    for (const [dz, col] of [[0.012, enamel], [0, M]]) { for (let k = 1; k < C.length - 1; k++) B.tri([C[0][0], y + C[0][1], z + dz], [C[k][0], y + C[k][1], z + dz], [C[k + 1][0], y + C[k + 1][1], z + dz], col, t >= 9 ? 0.2 : 0); }
    for (let k = 0; k < C.length; k++) { const a = C[k], b2 = C[(k + 1) % C.length]; B.quad([a[0], y + a[1], z], [b2[0], y + b2[1], z], [b2[0], y + b2[1], z + 0.012], [a[0], y + a[1], z + 0.012], M, 0.1); }
    NECRO84_skull(B, 0, y + 0.03, z + 0.016, 0.011, NECRO84_BONE, t >= 9 ? 0.3 : 0);   /* the little figure of death on the lid, stylised: a skull and a ribcage */
    if (t >= 2) B.push().t(0, y - 0.012, z + 0.014).sphere(0.013, NECRO84_BONE, { sx: 0.8, sy: 1.3, sz: 0.3, lat: 2, lon: 5 }).pop();
    B.push().t(0, y + 0.062, z + 0.006).sphere(0.008, t >= 9 ? d.glow : M, { lat: 2, lon: 4, e: t >= 9 ? 0.5 : 0 }).pop();
  }
});
/* the scholar's gown is black wool with a little of the dye */
function NECRO84_gown(c, d) { return d.tier >= 8 ? mixc(d.pal.main, d.pal.dark, 0.6) : mixc(scl(c.robe, 0.5), [0.07, 0.06, 0.08], 0.35); }
function NECRO84_face(c, d) { return d.tier >= 8 ? mixc(d.pal.main, d.pal.acc, 0.2) : mixc(d.pal.main, d.pal.dark, 0.25); }
//# sourceURL=game/4-mages/1340_v83_4_set-necromancer.js

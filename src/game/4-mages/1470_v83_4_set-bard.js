/* ===== 1470_v83_4_set-bard.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Set: Bard ===== */
function bard84B(c, d) {   /* the other half of the mi-parti: undyed wool, then a pale dyed linen (or a deep dye if the first is pale) */
  const P = d.pal, t = d.tier, A = c.robe, lum = A[0] * 0.3 + A[1] * 0.59 + A[2] * 0.11;
  return t <= 1 ? mixc(A, [0.3, 0.24, 0.2], 0.55) : lum > 0.55 ? mixc(P.main, P.dark, 0.45) : mixc(LINEN74, P.acc, 0.22);
}
function bard84Metal(t) { return t >= 5 ? GOLD74 : t >= 2 ? [0.78, 0.78, 0.8] : [0.6, 0.5, 0.36]; }
set84('bard', { el: 'storm',
  name: 'Bard', ref: 'A court minstrel of the 1300s: the chaperon with its padded roll and tail, a dagged shoulder cape, the mi-parti cotehardie, poulaines, the British Museum citole with its dragon head, a Fürspan brooch',
  names: { weapon: 'Citole Staff', hat: 'Chaperon', cloak: 'Dagged Cape', robe: 'Mi-parti Cotehardie', shoes: 'Poulaines', relic: 'Fürspan Brooch' },
  /* the cotehardie: fitted to the hips */
  robe: {
    skirt: [[0.31, 0.66], [0.298, 0.7], [0.278, 0.76], [0.262, 0.81], [0.252, 0.845]], sl: 'fit', leg: 0.6, fold: 0.5,
    paint: [{ a: Math.PI / 2, w: Math.PI / 2, y0: 0, y1: 0.86, col: (c, d) => bard84B(c, d) }],
    x(B, c, d) {
      const t = d.tier, P = d.pal, Bc = bard84B(c, d), M = bard84Metal(t), fz = y => R58(TORSO58, y) * dep58(y);
      B.lathe(TORSO58.slice(0, 7).map(([r, y]) => [r * 1.01, y]).concat([[0.11, 1.395]]), (i) => scl(Bc, 0.88 + 0.12 * i / 7), { seg: 8, a0: FRONT58, a1: FRONT58 + Math.PI, sz: dep58 });   /* the right half, the other colour */
      B.lathe([[0.268, 0.818], [0.272, 0.866]], t >= 5 ? scl(P.dark, 0.8) : [0.24, 0.16, 0.1], { seg: 16, sz: dep58 });   /* the belt at the hips */
      for (let k = 0; k < 10; k++) { const a = k / 10 * TAU; B.push().t(Math.cos(a) * 0.278, 0.828, Math.sin(a) * 0.278 * dep58(0.84)).ry(-a + Math.PI / 2).box(0.042, 0.03, 0.01, M, { e: t >= 9 ? 0.4 : 0.05 }).pop(); }   /* its plaques */
      const nb = 11, btn = t >= 7 ? [0.96, 0.94, 0.9] : t >= 2 ? M : scl(Bc, 0.7);
      for (let k = 0; k < nb; k++) { const y = 0.88 + k * 0.044; B.push().t(0, y, fz(y) * 1.01 + 0.006).sphere(t >= 7 ? 0.012 : 0.01, btn, { lat: 2, lon: 4, e: t >= 9 ? 0.3 : 0 }).pop(); }   /* buttons, neck to belt (pearls, grand) */
      B.lathe([[0.17, 1.35], [0.15, 1.39], [0.135, 1.4]], t >= 5 ? GOLD74 : scl(c.robe, 0.8), { seg: 12, sz: () => 0.8 });   /* the neckline */
      if (t >= 7) for (const s of [-1, 1]) for (let k = 0; k < 3; k++) {   /* embroidery: a few gold sprigs on each half */
        const a = FRONT58 + s * (0.55 + 0.35 * k), y = 1.0 + 0.1 * ((k + (s > 0 ? 1 : 0)) % 2), R = R58(TORSO58, y) * 1.012;
        B.push().t(Math.cos(a) * R, y, Math.sin(a) * R * dep58(y)).ry(-a + Math.PI / 2).s(1, 1, 0.2); motif56(B, d.el, 0.026, GOLD74, t >= 9 ? 0.4 : 0, d.glow); B.pop();
      }
    },
    /* a tight sleeve, split like the body (its outer half matches its side), buttoned from elbow to wrist */
    arm(A, c, d) {
      const t = d.tier, Bc = bard84B(c, d), pr = [[0.07, -0.615], [0.074, -0.55], [0.073, -0.42], [0.082, -0.26], [0.09, -0.1], [0.093, 0], ...TOP893];
      A.lathe(pr, (i) => scl(c.robe, 0.85 + 0.15 * i / 7), { seg: 6, a0: -Math.PI / 2, a1: Math.PI / 2 });
      A.lathe(pr, (i) => scl(Bc, 0.85 + 0.15 * i / 7), { seg: 6, a0: Math.PI / 2, a1: Math.PI * 1.5 });
      const btn = t >= 7 ? [0.96, 0.94, 0.9] : t >= 2 ? bard84Metal(t) : scl(Bc, 0.7);
      for (let k = 0; k < 5; k++) { const y = -0.58 + k * 0.05; A.push().t(0, y, -0.074).sphere(0.009, btn, { lat: 2, lon: 4 }).pop(); }
    }
  },
  /* the chaperon: a padded roll round the head, the gathered cape fanned over the top, the tail hanging behind */
  hatFit: 'stand',   /* (its tail hangs free behind: not laid on the back, hoodFit893) */
  hat(H, d, rt) {
    const t = d.tier, P = d.pal, hc = d.cloth, h2 = t >= 5 ? mixc(LINEN74, P.acc, 0.25) : scl(hc, 0.8), tc = rt ? TIER16[rt].col : (t >= 2 ? P.acc : scl(hc, 0.65));
    const roll = []; for (let k = 0; k <= 8; k++) { const q = k / 8 * TAU; roll.push([0.246 + Math.cos(q) * 0.066, 0.33 + Math.sin(q) * 0.06]); }
    for (const [a0, col] of [[-Math.PI / 2, hc], [Math.PI / 2, t >= 5 ? h2 : hc]]) H.lathe(roll, (i) => scl(col, 0.86 + 0.14 * Math.sin(i / 8 * Math.PI)), { seg: 8, a0, a1: a0 + Math.PI, dy: (a) => 0.03 * Math.sin(a), rf: (a) => 1 + 0.04 * Math.sin(a * 5) });   /* the roll (split in two colours, grand) */
    H.lathe([[0.31, 0.32], [0.313, 0.332]], tc, { seg: 16, dy: (a) => 0.03 * Math.sin(a), e: rt ? 0.3 : 0 });   /* a band round it: the rarity of the hat you found */
    H.push().t(0, 0.37, -0.01).sphere(0.23, scl(hc, 0.9), { cap: 0.5, sy: 0.55, lat: 4, lon: 12 }).pop();   /* the crown inside the roll */
    /* the gathered cape: folds fanned up out of the roll and falling to the left */
    for (const [x, y, z, r, rz, sy] of [[0.03, 0.49, 0.03, 0.15, -0.3, 0.44], [0.14, 0.47, -0.02, 0.135, -0.65, 0.5], [0.25, 0.4, -0.04, 0.105, -1.1, 0.56]]) H.push().t(x, y, z).rz(rz).sphere(r, scl(hc, 0.8 + 0.6 * x), { sx: 1.1, sy, sz: 0.82, lat: 4, lon: 9 }).pop();
    if (t >= 7) for (let k = 0; k < 5; k++) { const u = k / 4; H.push().t(0.31 + 0.02 * u, 0.33 - 0.03 * u, 0.06 - 0.15 * u).rz(-2.5).cyl(4, 0.028, 0, 0.065, scl(hc, 0.72)).pop(); }   /* its edge dagged (grand) */
    /* the tail: a flat band from the back of the roll down the back */
    const path = [[0.08, 0.3, -0.27], [0.11, 0.12, -0.3], [0.12, -0.08, -0.36], [0.12, -0.28, -0.44], [0.11, -0.48, -0.48], [0.1, -0.66, -0.49]];
    const rows = path.map(([x, y, z], i) => { const w = 0.05 - 0.015 * i / 5; return [[x - w, y, z], [x + w, y, z + 0.005], [x + w, y, z - 0.018], [x - w, y, z - 0.023], [x - w, y, z]]; });
    H.grid(rows, (i) => scl(hc, 0.88 - 0.08 * i / 5));
    if (t >= 5) { H.push().t(0.17, 0.37, 0.25).rx(-0.3).cyl(8, 0.034, 0.034, 0.012, GOLD74, { e: t >= 9 ? 0.45 : 0.1 }).pop(); H.push().t(0.17, 0.376, 0.262).sphere(0.014, d.glow, { e: 0.6, lat: 2, lon: 4 }).pop(); }   /* a hat badge */
  },
  /* the dagged shoulder cape: closed round the shoulders, short and wide over the arms */
  cloak: {
    pcs: [{ n: 19, m: 7, a0: -2.95, a1: 2.95 }], yk: 4, l: 0.3, fl: 0.62, arms: true,
    col(d, base, i, j, sh, out, S) {   /* its edge cut in leaves: the lowest row alternates cloth and the shadow of a cut */
      const M = S.pcs[0].m; let c = base;
      if (j === M - 2 && i % 2) c = scl(base, d.tier >= 7 ? 0.5 : 0.62);
      out[0] = c[0] * sh; out[1] = c[1] * sh; out[2] = c[2] * sh; out[3] = 0; return out;
    }
  },
  /* poulaines: a low shoe with a long needle point, a strap across the instep */
  shoes(L, d, rt, c) {
    const t = d.tier, P = d.pal, lea = t <= 1 ? [0.36, 0.24, 0.15] : t >= 8 ? mixc(P.dark, [0.1, 0.08, 0.08], 0.4) : scl(mixc(d.cloth, [0.2, 0.14, 0.1], 0.45), 0.9), tc = rt ? TIER16[rt].col : scl(lea, 0.6);
    const tip = 0.3 + 0.012 * t;
    L.push().t(0, -0.862, 0.04).sphere(0.072, lea, { sx: 0.82, sy: 0.55, sz: 1.45, lat: 4, lon: 8 }).pop();
    L.push().s(1, 0.6, 1).tube([[0, -0.868 / 0.6, 0.1, 0.05], [0, -0.874 / 0.6, 0.16, 0.034], [0, -0.876 / 0.6, 0.22, 0.018], [0, -0.87 / 0.6, tip - 0.03, 0.007], [0, -0.858 / 0.6, tip, 0.002]], lea, { seg: 7 }).pop();   /* the point */
    L.lathe([[0.071, -0.86], [0.069, -0.83], [0.073, -0.815]], scl(lea, 0.9), { seg: 9 });   /* the low upper */
    L.tube([[-0.06, -0.835, 0.04, 0.01], [0, -0.81, 0.075, 0.01], [0.06, -0.835, 0.04, 0.01]], tc, { seg: 4, e: rt ? 0.3 : 0 });   /* the strap: the rarity of the boots you found */
    if (t >= 5) L.push().t(0.045, -0.825, 0.06).sphere(0.012, GOLD74, { lat: 2, lon: 4 }).pop();
    if (t >= 8) {   /* wooden pattens under them (grand) */
      L.push().t(0, -0.9, 0.08).box(0.09, 0.012, 0.36, [0.56, 0.42, 0.26]).pop();
      for (const z of [-0.02, 0.14]) L.push().t(0, -0.914, z).box(0.085, 0.014, 0.03, [0.46, 0.34, 0.2]).pop();
    }
  },
  /* the citole staff: a turned shaft carrying the British Museum citole */
  staff(b, d, ec) {
    const t = d.tier, P = d.pal, wood = t >= 8 ? [0.8, 0.64, 0.42] : [0.6, 0.4, 0.22], dk = scl(wood, 0.62), M = t >= 5 ? GOLD74 : [0.5, 0.34, 0.18];
    b.lathe([[0.024, -0.79], [0.03, -0.74], [0.026, -0.2], [0.026, 0.3], [0.028, 0.44], [0.034, 0.48]], (i) => scl(wood, 0.8 + 0.04 * i), { seg: 7 });
    for (const y of t >= 2 ? [-0.5, 0.0, 0.42] : [0.42]) b.lathe([[0.033, y], [0.033, y + 0.025]], t >= 2 ? M : dk, { seg: 7 });
    const y0 = 0.5;
    b.push().t(0, y0 - 0.02, 0).sphere(0.03, M, { lat: 3, lon: 6 }).pop();   /* the knob at its foot */
    for (const s of [-1, 1]) b.push().t(s * 0.025, y0 - 0.005, 0).sphere(0.018, M, { lat: 2, lon: 5 }).pop();   /* (a trefoil) */
    const body = [[0.02, y0], [0.07, y0 + 0.03], [0.092, y0 + 0.09], [0.088, y0 + 0.15], [0.064, y0 + 0.2], [0.07, y0 + 0.25], [0.066, y0 + 0.3], [0.04, y0 + 0.34], [0.022, y0 + 0.355]];
    b.lathe(body, (i) => scl(wood, 0.9 + 0.1 * Math.sin(i / 8 * Math.PI)), { seg: 12, sz: () => 0.42 });   /* the waisted body */
    b.push().t(0, y0 + 0.08, 0.04).sphere(0.03, scl(dk, 0.5), { sz: 0.15, lat: 3, lon: 8 }).pop();         /* the rose */
    b.push().t(0, y0 + 0.08, 0.043).rx(Math.PI / 2).lathe([[0.026, -0.004], [0.03, 0], [0.026, 0.004]], ec, { seg: 10, e: 0.9 }).pop();   /* its ring, the element's light */
    b.push().t(0, y0 + 0.02, 0.032).box(0.07, 0.016, 0.012, dk).pop();                                       /* the bridge */
    b.push().t(0, y0 + 0.34, 0).box(0.045, 0.16, 0.034, scl(wood, 0.92)).pop();                               /* the neck */
    b.push().t(0, y0 + 0.43, -0.018).sphere(0.012, scl(dk, 0.3), { sz: 0.3, lat: 2, lon: 5 }).pop();         /* its thumb-hole */
    for (const x of [-0.012, -0.004, 0.004, 0.012]) b.tube([[x, y0 + 0.025, 0.036, 0.0025], [x * 0.7, y0 + 0.5, 0.02, 0.0025]], t >= 9 ? d.glow : [0.86, 0.84, 0.78], { seg: 3, e: t >= 9 ? 0.5 : 0 });   /* the strings */
    /* the pegbox, carved as a dragon's head bending forward */
    const hd = [[0, y0 + 0.5, 0, 0.026], [0, y0 + 0.56, -0.01, 0.03], [0, y0 + 0.61, 0.0, 0.031], [0, y0 + 0.635, 0.035, 0.026], [0, y0 + 0.625, 0.075, 0.018], [0, y0 + 0.61, 0.1, 0.01]];
    b.tube(hd, (i) => scl(t >= 5 ? mixc(wood, GOLD74, 0.5) : wood, 0.95 - 0.04 * i), { seg: 7 });
    b.push().t(0, y0 + 0.592, 0.09).rx(0.5).cyl(5, 0.012, 0.003, 0.05, t >= 5 ? GOLD74 : dk).pop();          /* the lower jaw */
    for (const s of [-1, 1]) {
      b.push().t(s * 0.022, y0 + 0.64, 0.035).sphere(0.008, t >= 9 ? ec : [0.9, 0.3, 0.15], { e: t >= 9 ? 1 : 0.3, lat: 2, lon: 4 }).pop();   /* eyes */
      b.push().t(s * 0.016, y0 + 0.65, 0.0).rz(-s * 0.4).rx(-0.7).cyl(4, 0.009, 0, 0.06, M).pop();            /* ears */
      for (const yy of [y0 + 0.52, y0 + 0.57]) b.push().t(s * 0.03, yy, 0).rz(-s * Math.PI / 2).cyl(4, 0.006, 0.006, 0.02, M).pop();   /* pegs */
    }
    b.push().t(0, y0 + 0.62, 0.11).sphere(0.03, ec, { e: 1, lat: 3, lon: 6 }).pop();   /* the element's light, in the dragon's mouth */
    if (t >= 7) for (const s of [-1, 1]) for (let k = 0; k < 3; k++) b.push().t(s * (0.08 - 0.01 * k), y0 + 0.07 + 0.08 * k, 0.01).rz(s * (0.5 + 0.3 * k)).sphere(0.022, M, { sx: 0.45, sz: 0.3, lat: 2, lon: 5 }).pop();   /* carved leaves, gilt */
  },
  /* the Artifact: a Fürspan, the ring brooch that closes the neck (Codex Manesse) */
  relic(B, c, d) {
    const t = d.tier, M = bard84Metal(Math.max(t, 2)), gem = t >= 3 ? d.glow : [0.7, 0.15, 0.15], z = R58(TORSO58, 1.36) * 0.62 + 0.022;
    B.push().t(0, 1.352, z).rx(Math.PI / 2 - 0.4);   /* (the ring faces out from the slope of the chest) */
    B.lathe([[0.034, -0.007], [0.042, 0], [0.034, 0.007]], M, { seg: 12, e: t >= 9 ? 0.35 : 0.08 });
    B.push().t(-0.042, 0.008, 0.024).ry(0.5).rz(-Math.PI / 2).cyl(4, 0.005, 0.002, 0.1, M).pop();   /* the pin across it */
    for (let k = 0; k < 4; k++) { const a = k / 4 * TAU + 0.4; B.push().t(Math.cos(a) * 0.038, 0.006, Math.sin(a) * 0.038).sphere(0.01, k % 2 ? gem : [0.95, 0.93, 0.88], { e: t >= 9 ? 0.6 : 0.2, lat: 2, lon: 4 }).pop(); }
    B.pop();
  }
});
//# sourceURL=game/4-mages/1470_v83_4_set-bard.js

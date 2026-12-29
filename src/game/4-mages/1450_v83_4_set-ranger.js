/* ===== 1450_v83_4_set-ranger.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Set: Ranger ===== */
const RANGER84_YEW = [0.66, 0.44, 0.22], RANGER84_HORN = [0.86, 0.8, 0.66], RANGER84_MADDER = [0.66, 0.15, 0.1], RANGER84_SILVER = [0.86, 0.88, 0.92];
function ranger84Hide(t) { return t <= 1 ? [0.5, 0.36, 0.22] : t <= 4 ? [0.42, 0.26, 0.14] : t <= 6 ? [0.36, 0.21, 0.11] : [0.3, 0.17, 0.09]; }   /* cowhide: undyed, tanned, then dark */
set84('ranger', { el: 'nature',
  name: 'Ranger', ref: 'The Bocksten hood with its liripipe and shoulder cape; Chaucer\'s Yeoman in green with a horn on a green baldric; a Mary Rose yew longbow and leather jerkin; buckled ankle boots',
  names: { weapon: 'Yew Longbow', hat: 'Liripipe Hood', cloak: 'Hood Cape', robe: 'Tunic and Jerkin', shoes: 'Ankle Boots', relic: 'Yeoman\'s Horn' },
  /* a knee-length wool tunic; the sleeveless leather jerkin over it is painted on to the hip */
  robe: {
    skirt: [[0.35, 0.5], [0.342, 0.57], [0.322, 0.655], [0.32, 0.668], [0.296, 0.74], [0.27, 0.8], [0.256, 0.85]], sl: 'fit', leg: 0.5, fold: 0.55,
    paint: [
      { a: 0, w: Math.PI, y0: 0.662, y1: 1.29, col: (c, d) => ranger84Hide(d.tier) },
      { a: -Math.PI / 2, w: 0.45, y0: 1.12, y1: 1.6, col: (c) => c.robe }, { a: Math.PI / 2, w: 0.45, y0: 1.12, y1: 1.6, col: (c) => c.robe },   /* the armholes: the tunic shows */
      { a: 0, w: Math.PI, y0: 1.3, y1: 1.6, col: (c) => scl(c.robe, 0.95) }
    ],
    x(B, c, d) {
      const t = d.tier, P = prof58(c), hide = ranger84Hide(t), M = t >= 5 ? GOLD74 : [0.6, 0.58, 0.55], belt = scl(hide, 0.62), fz = y => R58(P, y) * dep58(y);
      B.lathe([[0.27, 0.828], [0.27, 0.878]], belt, { seg: 16, sz: dep58 });   /* the belt */
      B.push().t(0, 0.826, 0.27 * dep58(0.85) + 0.004).box(0.06, 0.054, 0.014, M, { e: t >= 9 ? 0.35 : 0.05 }).pop();
      for (let i = 0; i < 4; i++) { const y = 0.95 + i * 0.09; B.push().t(0, y, fz(y) + 0.008).sphere(0.013, t >= 5 ? M : scl(hide, 0.6), { lat: 2, lon: 5 }).pop(); }   /* the jerkin's buttons */
      B.tube([[0, 0.88, fz(0.88) + 0.004, 0.006], [0, 1.1, fz(1.1) + 0.004, 0.006], [0, 1.29, fz(1.29) + 0.002, 0.006]], scl(hide, 0.55), { seg: 4 });   /* its front opening */
      B.lathe([[R58(P, 1.27) * 1.03, 1.27], [R58(P, 1.3) * 1.035, 1.3]], scl(hide, 0.9), { seg: 16, sz: dep58 });   /* its neckline */
      { /* the knife at the right hip: a sheath hanging from the belt, its hilt above */
        const a = FRONT58 + 1.05, x = Math.cos(a) * 0.325, z = Math.sin(a) * 0.325 * dep58(0.75);
        B.push().t(x, 0.84, z).ry(-a + Math.PI / 2).rz(-0.12);
        B.push().t(0, -0.2, 0).s(1, 1, 0.45).cyl(5, 0.008, 0.026, 0.2, scl(hide, 0.55)).pop();   /* the sheath */
        B.push().t(0, 0.0, 0).box(0.07, 0.014, 0.022, M).pop();                                   /* the guard */
        B.push().t(0, 0.014, 0).cyl(5, 0.013, 0.012, 0.08, [0.3, 0.2, 0.12]).pop();               /* the grip */
        B.push().t(0, 0.1, 0).sphere(0.017, M, { lat: 2, lon: 5 }).pop();
        B.pop();
      }
      { /* a pouch at the back of the left hip */
        const a = FRONT58 - 2.2, x = Math.cos(a) * 0.335, z = Math.sin(a) * 0.335 * dep58(0.76);
        B.push().t(x, 0.74, z).ry(-a + Math.PI / 2).box(0.11, 0.12, 0.05, scl(hide, 0.85)).t(0, 0.075, 0.012).rx(0.2).box(0.115, 0.055, 0.035, scl(hide, 0.7)).pop();
      }
      if (t >= 7) {   /* the grand jerkin: slashed over madder red, edged with silver lace */
        for (const s of [-1, 1]) for (let k = 0; k < 3; k++) for (let r = 0; r < 2; r++) {
          const a = FRONT58 + s * (0.32 + 0.24 * k), y = 0.95 + r * 0.14, R = R58(P, y + 0.05) * 1.006;
          B.push().t(Math.cos(a) * R, y, Math.sin(a) * R * dep58(y + 0.05)).ry(-a + Math.PI / 2).box(0.016, 0.1, 0.006, RANGER84_MADDER).pop();
        }
        for (const s of [-1, 1]) B.tube([[s * 0.02, 0.88, fz(0.88) + 0.006, 0.005], [s * 0.02, 1.1, fz(1.1) + 0.006, 0.005], [s * 0.02, 1.28, fz(1.28) + 0.004, 0.005]], RANGER84_SILVER, { seg: 4, e: t >= 9 ? 0.4 : 0.05 });
      }
    },
    /* a fitted green sleeve and a leather cuff */
    arm(A, c, d) {
      const t = d.tier, g = c.robe, hide = ranger84Hide(t);
      A.lathe([[0.072, -0.58], [0.076, -0.5], [0.075, -0.42], [0.083, -0.26], [0.091, -0.1], [0.094, 0], ...TOP893], (i) => scl(g, 0.84 + 0.16 * i / 7), { seg: 10 });
      A.lathe([[0.079, -0.625], [0.084, -0.6], [0.086, -0.5], [0.08, -0.47]], scl(hide, 0.9), { seg: 10 });
      if (t >= 2) A.lathe([[0.087, -0.565], [0.087, -0.545]], t >= 5 ? GOLD74 : scl(hide, 0.55), { seg: 10, e: t >= 9 ? 0.35 : 0 });
    }
  },
  /* the gugel: a pointed hood round an oval for the face, its liripipe falling from the point down the back */
  hatStyle: 'hood', hatFit: 'stand',   /* (the liripipe falls free down the back: not laid on it, hoodFit893) */
  hat(H, d, rt) {
    const t = d.tier, P = d.pal, hc = d.cloth, tc = rt ? TIER16[rt].col : (t >= 5 ? GOLD74 : t >= 2 ? P.acc : scl(hc, 0.7));
    const prof = [[0.3, -0.15], [0.272, -0.09], [0.25, -0.04], [0.242, 0.01], [0.246, 0.07], [0.254, 0.13], [0.258, 0.19], [0.256, 0.25], [0.248, 0.31], [0.232, 0.37], [0.206, 0.43], [0.166, 0.48], [0.112, 0.52], [0.05, 0.55]];
    const gap = y => { const u = (y - 0.165) / 0.215; return u <= -1 || u >= 1 ? 0 : 0.78 * Math.pow(1 - u * u, 0.6); };
    const back = y => -0.02 - 0.1 * Math.pow(clamp((y - 0.28) / 0.27, 0, 1), 1.6);   /* the crown drifts back into the point */
    const N = 18, rows = [], edge = [];
    for (const [r, y] of prof) {
      const g = gap(y), row = [];
      for (let j = 0; j <= N; j++) { const a = FRONT58 + g + (TAU - 2 * g) * j / N; row.push([Math.cos(a) * r, y, Math.sin(a) * r + back(y)]); }
      rows.push(row); if (g > 0) edge.push([row[0], row[N]]);
    }
    H.grid(rows, (i) => scl(hc, 0.8 + 0.2 * i / (prof.length - 1)));
    /* the face's edge: the rarity band (the hat you found) */
    const L = edge.map(e => e[0]), Rr = edge.map(e => e[1]).reverse(), ring = L.concat(Rr, [L[0]]).map(p => [p[0] * 1.02, p[1], p[2] + 0.004, t >= 7 ? 0.03 : 0.016]);
    if (t >= 7) H.tube(ring, (i) => scl([0.93, 0.9, 0.84], 0.86 + 0.14 * hash56(i, 3, 1.7)), { seg: 6 });   /* fur edging (grand) */
    H.tube(ring.map(p => [p[0] * (t >= 7 ? 1.07 : 1), p[1], p[2] + (t >= 7 ? 0.022 : 0), 0.011]), tc, { seg: 5, e: rt ? 0.3 : 0 });
    /* the liripipe: from the point, down the back of the hood and over the cape */
    const tail = [[0, 0.49, -0.1, 0.05], [0, 0.535, -0.18, 0.043], [0, 0.535, -0.22, 0.04], [0, 0.49, -0.275, 0.037], [0, 0.36, -0.305, 0.034], [0, 0.2, -0.315, 0.032], [0, 0.03, -0.345, 0.031], [0, -0.1, -0.4, 0.03], [0, -0.26, -0.45, 0.029], [0, -0.44, -0.48, 0.027], [0, -0.62, -0.49, 0.023], [0, -0.76, -0.48, 0.016]];
    H.tube(tail, (i) => scl(hc, 0.92 - 0.12 * i / 10), { seg: 6 });
    if (t >= 3) H.tube([[0, -0.74, -0.482, 0.021], [0, -0.67, -0.487, 0.025]], t >= 5 ? GOLD74 : P.acc, { seg: 6, e: t >= 9 ? 0.5 : 0 });   /* a tassel band at its end */
  },
  /* the hood's shoulder cape: closed round the shoulders, short */
  cloak: {
    pcs: [{ n: 19, m: 7, a0: -2.95, a1: 2.95 }], yk: 4, l: 0.29, fl: 0.36, arms: true,
    col(d, base, i, j, sh, out, S) {   /* grand: a dagged hem, its tongues lined in the element's accent */
      const t = d.tier, M = S.pcs[0].m; let c = base;
      if (t >= 7 && j === M - 2 && i % 2) c = mixc(base, d.pal.acc, 0.45);
      out[0] = c[0] * sh; out[1] = c[1] * sh; out[2] = c[2] * sh; out[3] = 0; return out;
    }
  },
  /* a soft ankle boot with a pointed toe, a strap and a buckle */
  shoes(L, d, rt, c) {
    const t = d.tier, hide = ranger84Hide(t), dk = scl(hide, 0.62), tc = rt ? TIER16[rt].col : dk, M = t >= 5 ? GOLD74 : [0.66, 0.64, 0.6];
    L.push().t(0, -0.858, 0.045).sphere(0.075, hide, { sx: 0.86, sy: 0.6, sz: 1.45, lat: 4, lon: 8 }).pop();
    L.push().s(1, 0.62, 1).tube([[0, -0.866 / 0.62, 0.12, 0.052], [0, -0.872 / 0.62, 0.18, 0.036], [0, -0.876 / 0.62, 0.235, 0.018], [0, -0.872 / 0.62, 0.272, 0.002]], hide, { seg: 7 }).pop();   /* the pointed toe */
    L.push().t(0, -0.902, 0.07).box(0.1, 0.008, 0.29, scl(dk, 0.7)).pop();   /* the sole */
    L.lathe([[0.072, -0.86], [0.069, -0.8], [0.07, -0.77], [0.075, -0.745]], hide, { seg: 9 });   /* the soft upper, to the ankle */
    L.lathe([[0.077, -0.762], [0.079, -0.742]], t >= 3 ? mixc(scl(hide, 0.8), d.pal.acc, 0.45) : scl(hide, 0.8), { seg: 9 });   /* its top edge (stitched in colour from tier IV) */
    L.lathe([[0.075, -0.815], [0.076, -0.795]], tc, { seg: 9, e: rt ? 0.3 : 0 });   /* the strap (the rarity of the boots you found) */
    L.push().t(0.034, -0.805, 0.064).rx(-0.3).cyl(6, 0.014, 0.014, 0.008, M, { e: t >= 9 ? 0.4 : 0.05 }).pop();   /* its buckle */
    if (t >= 7) for (let k = 0; k < 4; k++) L.push().t(0.054, -0.85 + k * 0.025, 0.05 - k * 0.006).sphere(0.008, M, { lat: 2, lon: 4 }).pop();   /* grand: side-laced */
  },
  /* the Mary Rose longbow: a yew stave strung, horn nocks, an arrow held along it (its head the element's light) */
  staff(b, d, ec) {
    const t = d.tier, yew = t >= 8 ? [0.78, 0.6, 0.36] : scl(RANGER84_YEW, 0.92 + 0.012 * t), horn = t >= 8 ? [0.95, 0.92, 0.84] : RANGER84_HORN;
    const y0 = -0.74, y1 = 1.04, yc = 0.11, Hh = (y1 - y0) / 2, br = 0.15, X = y => -br * Math.pow((y - yc) / Hh, 2);
    const pts = []; for (let i = 0; i <= 14; i++) { const y = y0 + (y1 - y0) * i / 14, k = Math.abs(y - yc) / Hh; pts.push([X(y), y, 0, 0.013 + 0.013 * (1 - k * k)]); }
    b.push().s(1, 1, 0.88).tube(pts, (i) => scl(yew, 0.84 + 0.16 * Math.sin(i / 14 * Math.PI)), { seg: 6 }).pop();
    for (const [y, s] of [[y1, 1], [y0, -1]]) {   /* horn nocks */
      b.push().t(X(y), y, 0).rz(s > 0 ? -0.25 : Math.PI + 0.25).cyl(6, 0.014, 0.004, 0.07, horn).pop();
      if (t >= 2) b.push().t(X(y - s * 0.04), y - s * 0.04, 0).rz(s > 0 ? -0.2 : 0.2).cyl(6, 0.016, 0.016, 0.03, t >= 5 ? GOLD74 : d.pal.acc).pop();   /* silk whipping, then gilt */
    }
    b.tube([[X(y1) - 0.012, y1 + 0.035, 0, 0.004], [X(y0) - 0.012, y0 - 0.035, 0, 0.004]], t >= 9 ? d.glow : [0.88, 0.85, 0.76], { seg: 3, e: t >= 9 ? 0.45 : 0 });   /* the string */
    b.lathe([[0.03, yc - 0.1], [0.032, yc - 0.06], [0.032, yc + 0.06], [0.03, yc + 0.1]], t >= 6 ? scl(d.pal.dark, 0.9) : [0.3, 0.19, 0.1], { seg: 7 });   /* the leather grip */
    /* the arrow, held with the bow */
    const ax = -0.042, az = 0.028, f = t >= 7 ? mixc(d.pal.acc, WHITE74, 0.2) : [0.88, 0.86, 0.8];
    b.tube([[ax, -0.33, az, 0.007], [ax, 0.82, az, 0.007]], [0.62, 0.5, 0.34], { seg: 4 });
    for (let k = 0; k < 3; k++) { b.push().t(ax, -0.3, az).ry(k / 3 * TAU); b.quad([0, 0, 0], [0.032, 0.03, 0], [0.03, 0.16, 0], [0, 0.17, 0], f); b.pop(); }   /* goose fletching */
    b.push().t(ax, 0.82, az).s(1, 1, 0.35).cyl(6, 0.034, 0, 0.1, ec, { e: 1 }).pop();   /* the broadhead, the element's light */
    b.push().t(ax, 0.82, az).sphere(0.03, ec, { e: 0.9, lat: 3, lon: 6 }).pop();
  },
  /* the Artifact: the Yeoman's horn on a green baldric, from the right shoulder to the left hip */
  relic(B, c, d) {
    const t = d.tier, P = prof58(c), strap = t >= 7 ? [0.14, 0.42, 0.2] : [0.2, 0.4, 0.18], M = t >= 5 ? GOLD74 : RANGER84_SILVER, horn = [0.84, 0.76, 0.56];
    const R = []; for (let i = 0; i <= 24; i++) { const f = i / 24 * TAU, y = 1.115 - 0.255 * Math.cos(f), r = R58(P, y) * 1.06 + 0.012; R.push([Math.cos(f) * r, y, Math.sin(f) * r * Math.max(dep58(y), 0.66), 0.014]); }
    B.tube(R, strap, { seg: 4 });
    const hp = [[0.24, 0.85, 0.16, 0.011], [0.29, 0.8, 0.1, 0.016], [0.32, 0.765, 0.01, 0.024], [0.322, 0.755, -0.08, 0.034], [0.3, 0.765, -0.15, 0.047]];
    B.tube(hp, (i) => i === 0 || i === 4 ? M : scl(horn, 0.9 + 0.05 * i), { seg: 7, e: t >= 9 ? 0.15 : 0 });
    B.push().t(0.3, 0.765, -0.155).sphere(0.04, scl(horn, 0.45), { sz: 0.15, lat: 3, lon: 7 }).pop();   /* the bell's mouth */
    for (const k of [1, 3]) B.tube([[0.285, 0.875, hp[k][2] * 0.6, 0.006], [hp[k][0], hp[k][1] + hp[k][3], hp[k][2], 0.006]], strap, { seg: 3 });
  }
});
//# sourceURL=game/4-mages/1450_v83_4_set-ranger.js

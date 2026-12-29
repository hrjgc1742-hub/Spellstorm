/* ===== 1490_v83_4_set-sunpriest.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Set: Sun Priest ===== */
const SUNP84_LINEN = [0.95, 0.93, 0.86], SUNP84_FAIENCE = [0.16, 0.56, 0.72], SUNP84_CARNELIAN = [0.72, 0.22, 0.12], SUNP84_LEOPARD = [0.84, 0.62, 0.3], SUNP84_PAPYRUS = [0.84, 0.74, 0.5];
function sunp84Sheer(c) { return mixc(SUNP84_LINEN, c.skin || [0.9, 0.75, 0.6], 0.38); }   /* fine linen, the legs showing through */
set84('sunpriest', { el: 'light',
  bald: true,   /* (a shaven head: no hair under it once the hat is on — bald84) */
  name: 'Sun Priest', ref: 'A New Kingdom priest: the sem priest\'s leopard skin, shaven head and sidelock, pleated kilt and sheer linen, the broad bead collar, papyrus sandals, the was-sceptre and a faience wedjat',
  names: { weapon: 'Was-sceptre', hat: 'Sidelock', cloak: 'Leopard Skin', robe: 'Shendyt and Collar', shoes: 'Papyrus Sandals', relic: 'Wedjat Amulet' },
  /* bare above the waist; a pleated kilt to the knee under a sheer skirt to the ankle; the broad collar on the shoulders */
  robe: {
    skirt: [[0.305, 0.1], [0.298, 0.2], [0.29, 0.36], [0.287, 0.505], [0.296, 0.515], [0.298, 0.53], [0.286, 0.62], [0.272, 0.72], [0.262, 0.8], [0.258, 0.85]], sl: 'fit', leg: 0.32, fold: 1.4,
    paint: [
      { a: 0, w: Math.PI, y0: 0, y1: 0.512, col: (c) => sunp84Sheer(c) },
      { a: 0, w: Math.PI, y0: 0.512, y1: 0.86, col: () => SUNP84_LINEN },
      { a: 0, w: Math.PI, y0: 0.86, y1: 2, col: (c) => c.skin },   /* bare above the waist */
      { a: 0.55, w: 0.12, y0: 0.52, y1: 0.6, col: () => scl(SUNP84_LINEN, 0.8) }, { a: 0.3, w: 0.12, y0: 0.6, y1: 0.7, col: () => scl(SUNP84_LINEN, 0.8) },
      { a: 0.02, w: 0.12, y0: 0.7, y1: 0.78, col: () => scl(SUNP84_LINEN, 0.8) }, { a: -0.3, w: 0.14, y0: 0.78, y1: 0.86, col: () => scl(SUNP84_LINEN, 0.8) }   /* the kilt's overlap, a diagonal fold */
    ],
    x(B, c, d) {
      const t = d.tier, P = d.pal, el = mixc(P.main, P.acc, 0.3), G = t >= 5 ? GOLD74 : [0.86, 0.72, 0.42];
      B.lathe([[0.268, 0.835], [0.272, 0.86], [0.262, 0.885]], t >= 5 ? scl(SUNP84_LINEN, 0.97) : SUNP84_LINEN, { seg: 16, sz: dep58 });   /* the kilt's waistband */
      B.push().t(0.0, 0.84, 0.272 * dep58(0.86) + 0.004).box(0.05, 0.05, 0.012, t >= 5 ? GOLD74 : scl(SUNP84_LINEN, 0.9)).pop();   /* its knot */
      if (t >= 5) {   /* the stiff triangular apron (grand) */
        const zt = 0.272 * dep58(0.84) + 0.01;
        B.tri([-0.13, 0.83, zt], [0.13, 0.83, zt], [0, 0.55, zt + 0.12], scl(SUNP84_LINEN, 0.98));
        B.tri([0.13, 0.83, zt], [-0.13, 0.83, zt], [0, 0.55, zt + 0.12], scl(SUNP84_LINEN, 0.98));
        for (let k = 0; k < 4; k++) { const u = k / 4; B.tube([[-0.13 * (1 - u), 0.83 - 0.28 * u, zt + 0.12 * u + 0.004, 0.004], [0.13 * (1 - u), 0.83 - 0.28 * u, zt + 0.12 * u + 0.004, 0.004]], t >= 7 ? GOLD74 : scl(SUNP84_LINEN, 0.85), { seg: 3 }); }
      }
      /* the wesekh: bands of beads on a flat ring round the shoulders, a fringe of drops at its edge */
      const ring = [[0.13, 1.4], [0.175, 1.375], [0.21, 1.35], [0.24, 1.325], [0.262, 1.295], [0.28, 1.26], [0.292, 1.225], [0.298, 1.19]];
      const bands = t <= 1 ? [SUNP84_FAIENCE, SUNP84_LINEN, SUNP84_FAIENCE, SUNP84_LINEN, SUNP84_FAIENCE, SUNP84_LINEN, SUNP84_FAIENCE]
        : t <= 4 ? [SUNP84_FAIENCE, el, SUNP84_CARNELIAN, SUNP84_FAIENCE, el, SUNP84_FAIENCE, SUNP84_CARNELIAN]
        : [G, SUNP84_FAIENCE, el, G, SUNP84_CARNELIAN, el, G];
      const prof = []; for (let i = 0; i < ring.length - 1; i++) { prof.push(ring[i], ring[i + 1]); }
      B.lathe(prof.map(([r, y]) => [r * 1.02, y + 0.006]), (i) => scl(bands[Math.min(bands.length - 1, i >> 1)], 0.92 + 0.08 * (i % 2)), { seg: 18, sz: () => 0.66, e: t >= 9 ? 0.12 : 0 });
      for (let k = 0; k < 22; k++) {   /* drop beads */
        const a = k / 22 * TAU, r = 0.305;
        B.push().t(Math.cos(a) * r, 1.168, Math.sin(a) * r * 0.66).sphere(0.013, k % 2 ? (t >= 5 ? G : SUNP84_FAIENCE) : (t >= 7 ? SUNP84_CARNELIAN : el), { sy: 1.7, lat: 2, lon: 4, e: t >= 9 ? 0.35 : 0 }).pop();
      }
    },
    /* bare arms; armlets and bracelets as the tiers climb */
    arm(A, c, d) {
      const t = d.tier, P = d.pal, el = mixc(P.main, P.acc, 0.3), G = t >= 5 ? GOLD74 : SUNP84_FAIENCE;
      A.lathe([[0.056, -0.62], [0.06, -0.55], [0.062, -0.42], [0.07, -0.28], [0.078, -0.12], [0.084, 0], ...TOP893], (i) => scl(c.skin, 0.92 + 0.08 * i / 7), { seg: 9 });
      A.lathe([[0.065, -0.6], [0.067, -0.565]], t >= 2 ? G : SUNP84_FAIENCE, { seg: 9 });   /* a bracelet */
      if (t >= 2) A.lathe([[0.078, -0.2], [0.081, -0.17], [0.081, -0.14], [0.079, -0.12]], t >= 5 ? GOLD74 : el, { seg: 9, e: t >= 9 ? 0.35 : 0 });   /* an armlet */
      if (t >= 7) A.push().t(0, -0.16, 0.082).sphere(0.016, SUNP84_CARNELIAN, { lat: 2, lon: 4 }).pop();
    }
  },
  /* the shaven head and the sidelock of a sem priest; at the very top a thin gilt band with a small flat disc. */
  hatStyle: 'hood',   /* (it covers the head: no hair shows round it) */
  hat(H, d, rt) {
    const t = d.tier, F = H.f, own = H.n >= 33 && F[6] > 0.2 && F[6] >= F[8], skin = own ? [F[6], F[7], F[8]] : [0.9, 0.75, 0.6], scalp = scl(skin, 0.97), tc = rt ? TIER16[rt].col : (t >= 5 ? GOLD74 : SUNP84_FAIENCE);
    /* the scalp, over the hair (high on the brow, low at the nape) */
    const HL = 5, HC = 14, P = [];
    for (let i = 0; i <= HL; i++) { const row = []; for (let j = 0; j <= HC; j++) { const a = j / HC * TAU, tm = Math.PI * (0.38 + 0.26 * (1 - Math.sin(a)) / 2), q = tm * i / HL; row.push([Math.sin(q) * Math.cos(a) * 0.232, 0.215 + Math.cos(q) * 0.236, Math.sin(q) * Math.sin(a) * 0.238 - 0.006]); } row[HC] = row[0].slice(); P.push(row); }
    H.grid(P, (i) => scl(scalp, 1.02 - 0.03 * i / HL), { wrap: true });
    H.push().t(0.03, 0.312, 0.16).sphere(0.095, scalp, { sx: 1.5, sy: 0.46, sz: 0.76, lat: 3, lon: 8 }).pop();   /* (the brow, over a fringe) */
    /* the sidelock: a braid from the right temple to the jaw, curled at its end */
    const hair = t >= 7 ? [0.1, 0.08, 0.1] : [0.13, 0.1, 0.08], B = [];
    for (let i = 0; i <= 12; i++) { const u = i / 12; B.push([-0.222 - 0.04 * Math.sin(u * Math.PI), 0.31 - 0.28 * u, 0.05 - 0.025 * u, 0.032 * (1 - 0.35 * u) * (0.8 + 0.2 * Math.abs(Math.sin(u * 18)))]); }
    H.tube(B, (i) => scl(hair, i % 2 ? 0.8 : 1.1), { seg: 6 });
    const cu = []; for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + i / 8 * Math.PI * 1.6; cu.push([-0.222 + Math.cos(a) * 0.035 - 0.005, 0.03 + 0.035 + Math.sin(a) * 0.035, 0.025, 0.019]); }
    H.tube(cu, hair, { seg: 5 });   /* the curl */
    H.push().t(-0.226, 0.1, 0.027).sphere(0.024, tc, { lat: 2, lon: 5, e: rt ? 0.3 : 0 }).pop();   /* its tie: the rarity of the hat you found */
    if (t >= 3) H.push().t(-0.226, 0.3, 0.05).sphere(0.022, t >= 5 ? GOLD74 : SUNP84_FAIENCE, { lat: 2, lon: 5 }).pop();   /* a bead where it is tied on */
    if (t >= 8) {   /* a thin gilt band and a small flat disc at the brow */
      H.lathe([[0.244, 0.3], [0.246, 0.322]], GOLD74, { seg: 18, e: 0.1, dy: (a) => 0.02 * Math.max(0, Math.sin(a)) });
      H.push().t(0, 0.33, 0.236).rx(Math.PI / 2 - 0.25).cyl(10, 0.04, 0.04, 0.01, GOLD74, { cap1: true, e: t >= 9 ? 0.5 : 0.15 }).pop();
    }
  },
  /* the leopard skin: one hide over the left shoulder, across the back and down the left of the chest */
  cloak: {
    pcs: [{ n: 10, m: 7, a0: -1.2, a1: 2.6 }], yk: 2, sash: { lo: 1.2, hi: 1.43, fr: 1.24 }, l: 0.9, fl: 0.24, arms: true,   /* (the skin over the left shoulder: sashTop893) */
    col(d, base, i, j, sh, out, S) {   /* rosettes, the gilt head on the chest, the paws, the tail */
      const t = d.tier, n = S.pcs[0].n, m = S.pcs[0].m, hide = mixc(SUNP84_LEOPARD, base, 0.3), h = hash56(i, j, 5.3);
      let c = hide, e = 0;
      if (h > 0.68) c = t >= 7 && h > 0.9 ? GOLD74 : scl(hide, 0.5);   /* scattered rosettes (gold stars, grand) */
      if (i >= n - 3 && j === 1) { c = t >= 5 ? GOLD74 : mixc(SUNP84_LEOPARD, GOLD74, 0.6); e = t >= 9 ? 0.35 : 0; }   /* the gilt leopard's head on the chest */
      if (j === m - 2 && (i === 0 || i >= n - 3)) c = scl(hide, 0.55);   /* paws */
      if (j >= m - 3 && i === 2) c = scl(hide, 0.5);   /* the tail, down the back */
      out[0] = c[0] * sh; out[1] = c[1] * sh; out[2] = c[2] * sh; out[3] = e; return out;
    }
  },
  /* papyrus sandals: a woven sole with rolled rims, a toe post and a strap over the instep */
  shoes(L, d, rt, c) {
    const t = d.tier, skin = c ? c.skin : [0.9, 0.75, 0.6], pap = t >= 7 ? mixc(SUNP84_PAPYRUS, GOLD74, 0.25) : SUNP84_PAPYRUS, rim = t >= 7 ? GOLD74 : scl(pap, 0.82), tc = rt ? TIER16[rt].col : scl(pap, 0.7);
    const se = (a) => { const ca = Math.abs(Math.cos(a)) / 0.07, sa = Math.abs(Math.sin(a)) / 0.165; return Math.pow(Math.pow(ca, 3) + Math.pow(sa, 3), -1 / 3); };
    L.push().t(0, 0, 0.05).lathe([[0, -0.9], [1, -0.9], [1, -0.886], [0, -0.886]], (i) => scl(pap, i === 2 ? 1.05 : 0.75), { seg: 16, rf: (a) => se(a) }).pop();   /* the sole */
    for (const k of [1.0, 0.86]) L.push().t(0, 0, 0.05).lathe([[k, -0.889], [k * 1.03, -0.88], [k, -0.872]], rim, { seg: 16, rf: (a) => se(a), e: t >= 9 ? 0.3 : 0 }).pop();   /* the rolled rims */
    L.push().t(0, -0.848, 0.05).sphere(0.068, skin, { sx: 0.86, sy: 0.55, sz: 1.5, lat: 4, lon: 8 }).pop();   /* the bare foot */
    L.tube([[0.012, -0.875, 0.15, 0.007], [0.01, -0.83, 0.11, 0.008]], tc, { seg: 4, e: rt ? 0.3 : 0 });   /* the toe post: the rarity of the boots you found */
    if (t >= 3) L.push().t(0.01, -0.83, 0.11).sphere(0.014, t >= 5 ? GOLD74 : SUNP84_FAIENCE, { lat: 2, lon: 4, e: t >= 9 ? 0.4 : 0 }).pop();
    L.tube([[-0.066, -0.872, 0.02, 0.01], [0.0, -0.812, 0.06, 0.012], [0.066, -0.872, 0.02, 0.01]], tc, { seg: 4, e: rt ? 0.3 : 0 });   /* the strap */
  },
  /* the was-sceptre: a straight shaft, a slanted beast's head, a forked foot */
  staff(b, d, ec) {
    const t = d.tier, wood = t >= 8 ? [0.3, 0.2, 0.14] : [0.36, 0.24, 0.15], head = t >= 5 ? SUNP84_FAIENCE : scl(wood, 1.1), G = t >= 5 ? GOLD74 : [0.62, 0.5, 0.32], top = 0.98;
    b.lathe([[0.02, -0.64], [0.023, -0.5], [0.022, 0.4], [0.021, top]], (i) => scl(wood, 0.88 + 0.04 * i), { seg: 7 });
    for (const s of [-1, 1]) b.tube([[0, -0.62, 0, 0.02], [s * 0.022, -0.7, 0, 0.017], [s * 0.04, -0.79, 0, 0.013]], scl(wood, 0.9), { seg: 6 });   /* the forked foot */
    b.push().t(0, top - 0.005, 0).rx(-0.78);   /* the head, tilted forward */
    b.push().t(0, 0, 0.015).box(0.036, 0.15, 0.05, head, { e: t >= 9 ? 0.2 : 0 }).pop();
    b.push().t(0, 0.15, 0.015).rx(0.35).cyl(4, 0.025, 0.012, 0.05, head).pop();   /* the snout */
    for (const s of [-1, 1]) {
      b.push().t(s * 0.012, 0.03, -0.02).rx(-0.3).box(0.012, 0.06, 0.016, head).pop();   /* the ears */
      b.push().t(s * 0.02, 0.1, 0.03).sphere(0.016, ec, { e: 1, lat: 2, lon: 5 }).pop();   /* its eyes: the element's light */
    }
    b.pop();
    if (t >= 2) for (const y of t >= 5 ? [top - 0.06, 0.55, -0.5] : [top - 0.06]) b.lathe([[0.027, y], [0.027, y + 0.03]], G, { seg: 7, e: t >= 9 ? 0.4 : 0 });   /* bands */
    if (t >= 3) b.lathe([[0.025, top - 0.14], [0.025, top - 0.1]], ec, { seg: 7, e: 0.6 });   /* an inlaid band, the element's colour */
  },
  /* the Artifact: a faience wedjat on a cord, below the collar */
  relic(B, c, d) {
    const t = d.tier, fa = t >= 7 ? mixc(SUNP84_FAIENCE, d.glow, 0.3) : SUNP84_FAIENCE, G = t >= 5 ? GOLD74 : [0.2, 0.16, 0.12], z = R58(TORSO58, 1.04) * dep58(1.04) + 0.014;
    for (const s of [-1, 1]) B.tube([[s * 0.06, 1.19, R58(TORSO58, 1.19) * 0.62 + 0.012, 0.004], [s * 0.02, 1.07, z, 0.004]], G, { seg: 3 });
    B.push().t(0, 1.04, z + 0.004);
    B.push().s(1, 1, 0.3).sphere(0.04, fa, { sy: 0.55, lat: 3, lon: 8, e: t >= 9 ? 0.35 : 0.05 }).pop();   /* the eye */
    B.push().t(0.004, 0.0, 0.01).sphere(0.012, [0.08, 0.08, 0.12], { lat: 2, lon: 5 }).pop();                   /* its pupil */
    B.push().t(0, 0.032, 0).rz(-0.08).box(0.08, 0.01, 0.012, G).pop();                                         /* the brow */
    B.push().t(-0.008, -0.062, 0).rz(0.1).box(0.008, 0.04, 0.01, fa).pop();                                     /* the drop */
    B.tube([[0.012, -0.018, 0, 0.005], [0.03, -0.035, 0, 0.005], [0.045, -0.03, 0, 0.005], [0.046, -0.018, 0, 0.004]], fa, { seg: 3 });   /* the curl */
    B.pop();
  }
});
//# sourceURL=game/4-mages/1490_v83_4_set-sunpriest.js

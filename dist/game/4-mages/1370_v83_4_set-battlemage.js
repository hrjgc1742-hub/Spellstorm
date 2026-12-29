/* ===== 1370_v83_4_set-battlemage.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Set: Battle Mage ===== */
const BATTLEMAGE84_STEEL = [0.68, 0.7, 0.74], BATTLEMAGE84_MAIL = [0.52, 0.54, 0.58], BATTLEMAGE84_BRASS = [0.8, 0.62, 0.3], BATTLEMAGE84_OAK = [0.38, 0.27, 0.17];
/* the jupon's two fields: the dye, and a pale one against it (gold from tier VI) */
function battlemage84Fields(c, d) { const t = d.tier, A = c.robe; return [A, t <= 1 ? mixc(LINEN74, A, 0.1) : t >= 5 ? mixc(GOLD74, d.pal.acc, 0.2) : mixc(d.pal.acc, LINEN74, 0.3)]; }
function battlemage84Mail(k) { return (i, j) => scl(BATTLEMAGE84_MAIL, ((i + j) % 2 ? 1.1 : 0.78) * (k || 1)); }
set84('battlemage', { el: 'fire',
  name: 'Battle Mage', ref: 'A 14th-15th century man-at-arms: the Black Prince\'s quilted jupon over mail, a kettle hat (Royal Armouries IV.425), a mail cape (Met 29.158.188), pointed sabatons and a pollaxe (Met 25.135.21)',
  names: { weapon: 'Pollaxe', hat: 'Kettle Hat', cloak: 'Mail Cape', robe: 'Quilted Jupon', shoes: 'Sabatons', relic: 'Rondel Dagger' },
  /* the quilted jupon, quartered */
  robe: {
    skirt: [[0.33, 0.2], [0.322, 0.3], [0.313, 0.42], [0.31, 0.484], [0.333, 0.49], [0.338, 0.54], [0.362, 0.546], [0.352, 0.6], [0.322, 0.68], [0.29, 0.76], [0.262, 0.82], [0.248, 0.845]],
    sl: 'fit', leg: 0.3, fold: 0.25, cloth: false,
    paint: [   /* (under the quilted quarters: what the robe's picture shows; whole rounds in two halves, for a moving skirt) */
      { a: Math.PI / 2, w: Math.PI / 2, y0: 0.845, y1: 1.5, col: (c, d) => battlemage84Fields(c, d)[0] }, { a: -Math.PI / 2, w: Math.PI / 2, y0: 0.845, y1: 1.5, col: (c, d) => battlemage84Fields(c, d)[1] },
      { a: Math.PI / 2, w: Math.PI / 2, y0: 0.546, y1: 0.845, col: (c, d) => battlemage84Fields(c, d)[1] }, { a: -Math.PI / 2, w: Math.PI / 2, y0: 0.546, y1: 0.845, col: (c, d) => battlemage84Fields(c, d)[0] },
      { a: Math.PI / 2, w: Math.PI / 2, y0: 0, y1: 0.487, col: (c) => scl(c.robe, 0.6) }, { a: -Math.PI / 2, w: Math.PI / 2, y0: 0, y1: 0.487, col: (c) => scl(c.robe, 0.6) },
      { a: Math.PI / 2, w: Math.PI / 2, y0: 0.487, y1: 0.546, col: BATTLEMAGE84_MAIL }, { a: -Math.PI / 2, w: Math.PI / 2, y0: 0.487, y1: 0.546, col: BATTLEMAGE84_MAIL }],
    x(B, c, d) {
      const t = d.tier, P = prof58(c), [QA, QB] = battlemage84Fields(c, d), G = t >= 5 ? GOLD74 : BATTLEMAGE84_BRASS, R = y => R58(P, y);
      /* the four quarters, quilted in ribs: right chest and left skirt in the dye, the other two pale */
      const quarter = (ys, k, a0, col) => B.lathe(ys.map(y => [R(y) * k, y]), (i, j) => scl(col, j % 2 ? 0.82 : 1), { seg: 16, a0, a1: a0 + Math.PI, sz: dep58, rf: (a) => 1 + 0.018 * Math.cos((a - a0) * 16) });
      const up = [0.845, 0.95, 1.06, 1.17, 1.25, 1.31, 1.358], lo = [0.546, 0.6, 0.68, 0.76, 0.845];
      quarter(up, 1.04, Math.PI / 2, QA); quarter(up, 1.04, -Math.PI / 2, QB); quarter(lo, 1.035, Math.PI / 2, QB); quarter(lo, 1.035, -Math.PI / 2, QA);
      B.lathe([[R(0.546) * 1.055, 0.538], [R(0.546) * 1.06, 0.552]], scl(QA, 0.55), { seg: 16, sz: dep58 });   /* the jupon's hem */
      /* the mail below it */
      B.lathe([[0.31 * 1.025, 0.482], [0.333 * 1.03, 0.49], [0.338 * 1.03, 0.54]], battlemage84Mail(), { seg: 24, sz: dep58 });
      if (t >= 6) B.lathe([[0.333 * 1.04, 0.484], [0.335 * 1.04, 0.494]], G, { seg: 24, sz: dep58 });   /* a brass-ringed edge */
      /* the robe skirt's slits, front and back */
      for (const a of [FRONT58, -FRONT58]) B.lathe([[R(0.2) * 1.012, 0.2], [R(0.42) * 1.012, 0.42], [R(0.47) * 1.012, 0.475]], scl(c.robe, 0.25), { seg: 1, a0: a - 0.028, a1: a + 0.028, sz: dep58 });
      /* the knightly belt low on the hips: leather, studs from tier III, gilt plaques from VI, jewels from VIII */
      const bcol = t <= 1 ? (i, j) => scl(LEATHER58, 0.9) : t <= 4 ? (i, j) => j % 3 ? scl(LEATHER58, 0.8) : G : (i, j) => j % 2 ? GOLD74 : scl(LEATHER58, 0.6);
      B.lathe([[R(0.635) * 1.07, 0.635], [R(0.7) * 1.075, 0.7]], bcol, { seg: 24, sz: dep58, e: t >= 5 ? 0.05 : 0 });
      if (t >= 7) for (let k = 0; k < 8; k++) { const a = FRONT58 + (k - 3.5) * 0.34, r = R(0.667) * 1.09; B.push().t(Math.cos(a) * r, 0.667, Math.sin(a) * r * dep58(0.667)).sphere(0.013, k % 2 ? [0.75, 0.12, 0.14] : d.glow, { e: t >= 9 ? 0.55 : 0.15, lat: 2, lon: 4 }).pop(); }
      /* a standing collar of mail */
      B.lathe([[0.19, 1.33], [0.175, 1.37], [0.168, 1.43]], battlemage84Mail(1.05), { seg: 16, sz: () => 0.9 });
      if (t >= 2) B.lathe([[0.171, 1.424], [0.17, 1.44]], G, { seg: 16, sz: () => 0.9 });
      /* the element's emblem on two quarters (VIII; the jewel and the chest's emblem are the robe's own) */
      if (t >= 7) for (const x of [-0.13, 0.13]) { const y = 0.775, r = R(y) * 1.04, a = FRONT58 - Math.asin(x / r); B.push().t(Math.cos(a) * r, y, Math.sin(a) * r * dep58(y) + 0.006).ry(-x * 2.2).s(1, 1, 0.12); motif56(B, d.el, 0.05, GOLD74, d.e * 0.6, d.glow); B.pop(); }
    },
    /* the jupon's half sleeve, quilted */
    arm(A, c, d) {
      const t = d.tier, [QA] = battlemage84Fields(c, d), st = BATTLEMAGE84_STEEL;
      A.lathe([[0.104, -0.33], [0.099, -0.26], [0.095, -0.14], [0.097, 0], ...TOP893], (i, j) => scl(QA, j % 2 ? 0.82 : 1), { seg: 12, rf: (a) => 1 + 0.025 * Math.cos(a * 6) });
      A.lathe([[0.108, -0.34], [0.106, -0.31]], scl(QA, 0.55), { seg: 12 });
      A.lathe([[0.066, -0.6], [0.071, -0.5], [0.079, -0.4], [0.088, -0.31]], t >= 5 ? battlemage84Mail() : (i, j) => scl(mixc(LINEN74, LEATHER58, 0.35), j % 2 ? 0.8 : 0.92), { seg: 10 });
      if (t >= 6) {
        A.lathe([[0.06, -0.645], [0.07, -0.6], [0.102, -0.535], [0.106, -0.515], [0.08, -0.508]], (i) => scl(st, 0.85 + 0.05 * i), { seg: 10 });
        if (t >= 7) A.lathe([[0.107, -0.522], [0.107, -0.51]], GOLD74, { seg: 10 });
      } else A.lathe([[0.07, -0.618], [0.074, -0.57]], scl(LEATHER58, 1.1), { seg: 10 });
      if (t >= 8) {   /* a plate pauldron */
        A.push().t(0, -0.005, 0).sphere(0.122, st, { cap: 0.62, sz: 1.05, lat: 4, lon: 10 }).pop();
        for (const y of [-0.075, -0.11]) A.lathe([[0.115, y - 0.035], [0.118, y], [0.1, y + 0.004]], scl(st, 0.92), { seg: 10 });
        A.lathe([[0.123, -0.0], [0.124, 0.012]], GOLD74, { seg: 10, e: t >= 9 ? 0.3 : 0.05 });
      }
    }
  },
  /* the kettle hat: a steel skull with a keel, a broad oval brim drooping all round */
  hat(H, d, rt) {
    const t = d.tier, st = t <= 1 ? scl(BATTLEMAGE84_STEEL, 0.86) : BATTLEMAGE84_STEEL, G = t >= 5 ? GOLD74 : BATTLEMAGE84_BRASS, tc = rt ? TIER16[rt].col : scl(LEATHER58, 1.25);
    H.lathe([[0.252, 0.33], [0.25, 0.38], [0.24, 0.44], [0.214, 0.5], [0.172, 0.55], [0.106, 0.59], [0.04, 0.612], [0, 0.616]], (i) => scl(st, 0.84 + 0.16 * i / 7), { seg: 16, rf: t >= 5 ? (a, y) => 1 + 0.035 * Math.sin(a * 8 + y * 22) * clamp((y - 0.36) / 0.1, 0, 1) : null });   /* the skull (fluted from tier VI) */
    const K = [[0.38, 0.254], [0.44, 0.244], [0.5, 0.218], [0.55, 0.176], [0.59, 0.11], [0.612, 0.042], [0.62, 0]];
    H.tube(K.map(([y, z]) => [0, y, z, 0.013]).concat(K.slice(0, -1).reverse().map(([y, z]) => [0, y, -z, 0.013])), scl(st, 1.08), { seg: 4 });   /* the keel, front to back */
    const NS = 20, rows = [];   /* the brim: an oval, longer front to back, drooping */
    for (const [u, dy, out] of [[0, 0, 0], [0.45, 0, 0], [1, 0, 0], [1, -0.014, 0.004], [0.45, -0.012, 0], [0, -0.01, 0]]) {
      const row = []; for (let j = 0; j <= NS; j++) { const a = j / NS * TAU, ca = Math.cos(a), sa = Math.sin(a), Ro = 1 / Math.sqrt(ca * ca / (0.32 * 0.32) + sa * sa / (0.45 * 0.45)), r = 0.25 + u * (Ro - 0.25) + out; row.push([ca * r, 0.336 - 0.4 * (r - 0.25) + dy, sa * r]); }
      row[NS] = row[0].slice(); rows.push(row);
    }
    H.grid(rows, (i) => i >= 4 && t >= 2 ? scl(d.cloth, 0.7) : scl(st, i === 2 || i === 3 ? 1.05 : 0.95), { wrap: true });   /* (lined in the dye from tier III) */
    H.lathe([[0.256, 0.336], [0.254, 0.372]], tc, { seg: 16, e: rt ? 0.3 : 0 });   /* the band where brim meets skull (the rarity of the hat you found) */
    if (t >= 2) for (let k = 0; k < 10; k++) { const a = k / 10 * TAU; H.push().t(Math.cos(a) * 0.258, 0.354, Math.sin(a) * 0.258).sphere(0.011, G, { lat: 2, lon: 4 }).pop(); }   /* rivets */
    for (const sx of [-1, 1]) H.tube([[sx * 0.215, 0.32, 0.03, 0.009], [sx * 0.2, 0.16, 0.07, 0.009], [sx * 0.12, 0.03, 0.11, 0.008], [sx * 0.02, -0.01, 0.13, 0.008]], scl(LEATHER58, 0.9), { seg: 3 });   /* the chin strap */
    if (t >= 5) H.push().t(0, 0.612, 0).sphere(0.03, G, { e: t >= 9 ? 0.5 : 0.1, lat: 3, lon: 6 }).pop();   /* a gilt finial */
    if (t >= 7) { const E = []; for (let j = 0; j <= NS; j++) { const a = j / NS * TAU, ca = Math.cos(a), sa = Math.sin(a), r = 1 / Math.sqrt(ca * ca / (0.32 * 0.32) + sa * sa / (0.45 * 0.45)); E.push([ca * r, 0.336 - 0.4 * (r - 0.25) - 0.006, sa * r, 0.011]); } H.tube(E, GOLD74, { seg: 4, e: t >= 9 ? 0.35 : 0.05 }); }   /* a gilt edge */
    if (t >= 9) H.push().t(0, 0.62, 0).sphere(0.016, d.glow, { e: 0.6, lat: 2, lon: 4 }).pop();
  },
  /* a mail cape to the elbows, closed all round (in the game: rings of steel, a brass-ringed border, vandyked from VIII) */
  cloak: {
    pcs: [{ n: 19, m: 7, a0: -2.95, a1: 2.95 }], yk: 4, l: 0.34, fl: 0.55, arms: true,
    col(d, base, i, j, sh, out, S) {
      const t = d.tier, m = S.pcs[0].m; let c = scl(BATTLEMAGE84_MAIL, sh * ((i + j) % 2 ? 1.12 : 0.9));
      if (j === m - 2 && (t >= 7 ? i % 2 === 0 : t >= 2)) c = scl(t >= 5 ? GOLD74 : BATTLEMAGE84_BRASS, sh);
      out[0] = c[0]; out[1] = c[1]; out[2] = c[2]; out[3] = 0; return out;
    }
  },
  /* pointed sabatons: six lames over the foot, a long point at the toe; a greave and a knee cop above */
  shoes(L, d, rt, c) {
    const t = d.tier, st = t <= 1 ? scl(BATTLEMAGE84_STEEL, 0.86) : BATTLEMAGE84_STEEL, G = t >= 5 ? GOLD74 : scl(st, 0.78), tc = rt ? TIER16[rt].col : scl(LEATHER58, 1.1);
    L.lathe([[0.072, -0.84], [0.075, -0.78], [0.081, -0.68], [0.085, -0.58], [0.083, -0.5], [0.087, -0.47]], (i) => scl(st, 0.84 + 0.16 * i / 5), { seg: 10 });   /* the greave */
    L.push().t(0, -0.44, 0.03).sphere(0.084, st, { sx: 0.95, sy: 0.72, sz: 0.88, lat: 4, lon: 8 }).pop();   /* the knee cop */
    L.push().t(0, -0.445, 0.055).sphere(0.07, scl(st, 0.92), { sx: 1.3, sy: 0.62, sz: 0.3, lat: 3, lon: 7 }).pop();
    L.push().t(0, -0.875, 0.04).sphere(0.07, scl(LEATHER58, 0.6), { sx: 0.88, sy: 0.4, sz: 1.5, lat: 3, lon: 8 }).pop();   /* the shoe under it */
    L.push().t(0, -0.85, -0.05).sphere(0.064, st, { sx: 0.95, sy: 0.75, sz: 0.8, lat: 3, lon: 8 }).pop();   /* the heel */
    for (let k = 0; k < 6; k++) {   /* the lames, each lapping over the next toward the toe */
      const z0 = -0.03 + k * 0.034, z1 = z0 + 0.044, w = 0.07 - k * 0.0045, h0 = 0.068 - k * 0.0075, rows = [];
      for (const [z, f] of [[z1, 1.03], [z0, 1]]) { const row = []; for (let q = 0; q <= 8; q++) { const p = Math.PI * q / 8; row.push([Math.cos(p) * w * f, -0.892 + Math.sin(p) * h0 * f, z]); } rows.push(row); }
      L.grid(rows, (i) => i === 0 && t >= 5 ? G : scl(st, 0.9 + 0.03 * (k % 2)));
    }
    const tl = t >= 7 ? 0.17 : 0.13;   /* the point (longer at the grand tiers) */
    L.push().t(0, -0.874, 0.17).rx(Math.PI / 2 - 0.1).s(1, 1, 0.6).cyl(6, 0.046, 0.003, tl, st).pop();
    L.lathe([[0.076, -0.815], [0.077, -0.79]], tc, { seg: 10, e: rt ? 0.3 : 0 });   /* the strap at the ankle (the rarity of boots you found) */
    if (t >= 2) L.push().t(0.058, -0.802, 0.03).box(0.016, 0.024, 0.02, G).pop();   /* its buckle */
    if (t >= 7) L.lathe([[0.088, -0.475], [0.089, -0.46]], GOLD74, { seg: 10, e: t >= 9 ? 0.3 : 0.05 });
  },
  /* the pollaxe: a square oak haft, langets and a rondel; a spike on top, a hammer one side and an axe the other */
  staff(b, d, ec) {
    const t = d.tier, st = t <= 1 ? scl(BATTLEMAGE84_STEEL, 0.86) : BATTLEMAGE84_STEEL, G = t >= 5 ? GOLD74 : BATTLEMAGE84_BRASS, top = 0.8;
    b.push().t(0, -0.79, 0).cyl(4, 0.03, 0.03, 0.79 + top, BATTLEMAGE84_OAK, { rot: Math.PI / 4 }).pop();   /* the haft */
    b.push().t(0, -0.79, 0).rx(Math.PI).cyl(4, 0.024, 0, 0.09, st, { rot: Math.PI / 4 }).pop();   /* the foot spike */
    b.push().t(0, -0.8, 0).cyl(4, 0.034, 0.034, 0.08, st, { rot: Math.PI / 4 }).pop();
    for (const [x, z] of [[0.023, 0], [-0.023, 0], [0, 0.023], [0, -0.023]]) b.push().t(x, top - 0.36, z).box(z ? 0.016 : 0.006, 0.38, z ? 0.006 : 0.016, t >= 5 ? mixc(st, GOLD74, 0.35) : st).pop();   /* the langets */
    b.push().t(0, top - 0.385, 0).cyl(10, 0.056, 0.056, 0.012, st, { cap0: true, cap1: true }).pop();   /* the rondel */
    if (t >= 2) b.lathe([[0.034, -0.08], [0.034, 0.16]], t >= 7 ? scl(d.cloth, 0.85) : scl(LEATHER58, 1.05), { seg: 8 });   /* a grip */
    if (t >= 7) { b.tube([[0.03, -0.07, 0.0, 0.004], [0.05, -0.12, 0.01, 0.004], [0.055, -0.18, 0.01, 0.004]], d.pal.acc, { seg: 3 }); b.push().t(0.055, -0.26, 0.01).cyl(6, 0.022, 0.006, 0.08, d.pal.acc).pop(); }   /* a tassel */
    if (t >= 5) for (const y of [-0.1, 0.18, top - 0.02]) b.lathe([[0.036, y], [0.036, y + 0.02]], GOLD74, { seg: 8 });   /* brass inlay */
    /* the head */
    b.push().t(0, top - 0.02, 0).cyl(4, 0.036, 0.036, 0.12, st, { rot: Math.PI / 4 }).pop();
    b.push().t(0, top + 0.1, 0).cyl(4, 0.034, 0, 0.24, st, { rot: Math.PI / 4 }).pop();   /* the top spike */
    b.push().t(0, top + 0.1, 0).cyl(8, 0.04, 0.034, 0.014, G).pop();
    const ax = [[0.03, top + 0.0], [0.11, top - 0.02], [0.19, top - 0.07], [0.205, top + 0.04], [0.2, top + 0.15], [0.12, top + 0.11], [0.03, top + 0.1]];   /* the axe, flat */
    for (const z of [-0.008, 0.008]) for (let k = 1; k < ax.length - 1; k++) b.tri([ax[0][0], ax[0][1], z], [ax[k][0], ax[k][1], z], [ax[k + 1][0], ax[k + 1][1], z], k >= 2 && k <= 3 ? scl(st, 1.08) : st, t >= 9 ? 0.25 : 0);
    for (let k = 0; k < ax.length; k++) { const p = ax[k], q = ax[(k + 1) % ax.length]; b.quad([p[0], p[1], -0.008], [q[0], q[1], -0.008], [q[0], q[1], 0.008], [p[0], p[1], 0.008], scl(st, 0.8)); }
    b.push().t(-0.065, top + 0.035, 0).rz(Math.PI / 2).cyl(4, 0.018, 0.018, 0.04, st, { rot: Math.PI / 4 }).pop();   /* the hammer's neck */
    b.push().t(-0.12, top + 0.0, 0).box(0.066, 0.07, 0.066, scl(st, 0.95)).pop();   /* the hammer */
    for (const [y, z] of [[0.018, 0.018], [0.018, -0.018], [0.052, 0.018], [0.052, -0.018]]) b.push().t(-0.153, top + y, z).rz(Math.PI / 2).cyl(4, 0.012, 0, 0.02, st).pop();   /* its face, cut in points */
    for (const z of [0.038, -0.038]) b.push().t(0, top + 0.05, z).sphere(0.03, ec, { e: 1, lat: 3, lon: 6 }).pop();   /* the element's light, set in the head */
    if (t >= 5) b.lathe([[0.04, top + 0.085], [0.04, top + 0.1]], GOLD74, { seg: 8 });
  },
  /* the Artifact: a rondel dagger hung from the belt at the right hip, a stone in its pommel */
  relic(B, c, d) {
    const t = d ? d.tier : 0, P = prof58(c), a = FRONT58 + 0.78, y = 0.66, r = R58(P, y) * 1.08 + 0.03, G = t >= 5 ? GOLD74 : BATTLEMAGE84_BRASS, st = BATTLEMAGE84_STEEL;
    B.push().t(Math.cos(a) * r, y, Math.sin(a) * r * dep58(y)).ry(a - FRONT58).rz(-0.22).rx(0.12);
    B.push().t(0, -0.27, 0).cyl(6, 0.012, 0.026, 0.27, t >= 3 ? scl(c.robe, 0.45) : scl(LEATHER58, 0.75)).pop();   /* the sheath */
    B.push().t(0, -0.3, 0).cyl(6, 0.004, 0.013, 0.04, G).pop();   /* its chape */
    B.lathe([[0.027, -0.01], [0.027, 0.012]], G, { seg: 8 });   /* its locket */
    B.push().t(0, 0.012, 0).cyl(10, 0.034, 0.034, 0.008, st, { cap0: true, cap1: true }).pop();   /* the guard rondel */
    B.push().t(0, 0.02, 0).cyl(6, 0.012, 0.013, 0.08, t >= 5 ? scl(d.cloth, 0.6) : scl(LEATHER58, 0.6)).pop();   /* the grip */
    B.push().t(0, 0.1, 0).cyl(10, 0.032, 0.032, 0.009, st, { cap0: true, cap1: true }).pop();   /* the pommel rondel */
    B.push().t(0, 0.112, 0).sphere(0.017, t >= 5 ? c.orb : mixc(c.orb, [0.5, 0.5, 0.5], 0.4), { sy: 0.8, e: t >= 5 ? 0.7 : 0.35, lat: 2, lon: 6 }).pop();   /* a stone on it */
    B.pop();
  }
});
//# sourceURL=game/4-mages/1370_v83_4_set-battlemage.js

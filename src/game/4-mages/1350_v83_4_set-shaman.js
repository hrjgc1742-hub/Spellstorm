/* ===== 1350_v83_4_set-shaman.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Set: Shaman ===== */
const SHAMAN84_IRON = [0.42, 0.42, 0.45], SHAMAN84_COPPER = [0.8, 0.47, 0.26], SHAMAN84_ANTLER = [0.76, 0.66, 0.5], SHAMAN84_HIDE = [0.88, 0.8, 0.62], SHAMAN84_BIRCH = [0.66, 0.55, 0.4];
function shaman84Metal(t) { return t >= 8 ? GOLD74 : t >= 5 ? mixc(SHAMAN84_COPPER, GOLD74, 0.55) : SHAMAN84_IRON; }   /* (iron, then brass and copper, then gold) */
function shaman84Suede(c) { return mixc(c.robe, SHAMAN84_HIDE, 0.3); }   /* (the caftan a shade paler than the yoke over it) */
function shaman84Fringe(c) { return mixc(c.robe, SHAMAN84_HIDE, 0.45); }
set84('shaman', { el: 'earth',
  name: 'Shaman', ref: 'Evenk and Nanai shamans\' costumes in Russian museums: the iron antler crown, the fringed yoke, the suede caftan hung with iron, the horse staff and the frame drum',
  names: { weapon: 'Horse Staff', hat: 'Antler Crown', cloak: 'Fringed Yoke', robe: 'Suede Caftan', shoes: 'High Boots', relic: 'Frame Drum' },
  /* an elk-suede caftan to below the knee */
  robe: {
    skirt: [[0.35, 0.42], [0.343, 0.5], [0.322, 0.62], [0.294, 0.74], [0.266, 0.8], [0.25, 0.84]], sl: 'fit', leg: 0.4, fold: 0.3, cloth: false,
    paint: [-Math.PI / 2, Math.PI / 2].map(a => ({ a, w: Math.PI / 2, y0: -1, y1: 3, col: shaman84Suede }))
      .concat([{ a: 0, w: 0.5, y0: 0.88, y1: 1.36, col: (c, d) => d.tier <= 1 ? scl(c.robe, 0.6) : mixc(scl(c.robe, 0.45), [0.08, 0.07, 0.07], 0.4) }]),   /* (and under the bib: what the robe's picture shows) */
    x(B, c, d) {
      const t = d.tier, P = prof58(c), M = shaman84Metal(t), su = shaman84Suede(c), fr = shaman84Fringe(c), acc = d.pal.acc;
      const R = y => R58(P, y), rf = k => (a, y) => (1 + 0.3 * fa58(y) * fold53(a)) * k;
      B.lathe([[0.162, 1.33], [0.15, 1.405]], scl(su, 0.82), { seg: 12, sz: () => 0.86 });   /* a plain round neck */
      B.lathe(P.slice(0, 6), t >= 5 ? GOLD74 : c.trim, { seg: 1, a0: FRONT58 - 0.035, a1: FRONT58 + 0.035, sz: dep58, rf: rf(1.02) });   /* the front edges, meeting */
      /* the bib, neck to waist, coming to a point over the belt */
      const by = [1.36, 1.31, 1.24, 1.16, 1.08, 1.0, 0.94, 0.9, 0.865], bw = [0.1, 0.13, 0.148, 0.15, 0.15, 0.146, 0.13, 0.085, 0.02];
      const bib = t <= 1 ? scl(su, 0.6) : mixc(scl(su, 0.45), [0.08, 0.07, 0.07], 0.4), rows = [];
      for (let i = 0; i < by.length; i++) { const y = by[i], r = R(y) * 1.045, hw = Math.asin(Math.min(0.95, bw[i] / r)), row = []; for (let j = 0; j <= 4; j++) { const a = FRONT58 - hw + 2 * hw * j / 4; row.push([Math.cos(a) * r, y, Math.sin(a) * r * dep58(y)]); } rows.push(row); }
      B.grid(rows, bib);
      if (t >= 2) for (const [y, w] of [[1.3, 0.125], [1.17, 0.148], [1.03, 0.146], [0.93, 0.12]]) {   /* bands of beads across it */
        const r = R(y) * 1.055, hw = Math.asin(w / r);
        B.lathe([[r, y - 0.012], [r, y + 0.012]], (i, j) => j % 2 ? (t >= 5 ? GOLD74 : acc) : (j % 4 ? WHITE74 : [0.72, 0.16, 0.12]), { seg: 10, a0: FRONT58 - hw, a1: FRONT58 + hw, sz: dep58 });
      }
      /* three rows of iron discs on the bib */
      for (const [y, xs] of [[1.245, [-0.08, 0, 0.08]], [1.1, t >= 6 ? [-0.09, 0.09] : [-0.085, 0, 0.085]], [0.97, [-0.07, 0, 0.07]]]) for (const x of xs) {
        const r = R(y) * 1.05, a = FRONT58 - Math.asin(x / r), ca = Math.cos(a), sa = Math.sin(a), col = t >= 7 && x === 0 ? [0.9, 0.86, 0.76] : M;
        B.tube([[ca * r, y + 0.045, sa * r * dep58(y + 0.045), 0.004], [ca * r * 1.01, y + 0.02, sa * r * dep58(y) * 1.01 + 0.006, 0.004]], scl(LEATHER58, 0.7), { seg: 3 });   /* its thong */
        B.push().t(ca * r, y, sa * r * dep58(y) + 0.004).ry(Math.atan2(ca, sa / dep58(y))).rx(Math.PI / 2).cyl(8, 0.029, 0.029, 0.008, col, { cap1: true, e: t >= 9 && x === 0 ? 0.45 : 0.05 }).pop();
      }
      /* the belt, and twelve iron cones hanging round it (bells among them from tier VII) */
      B.lathe([[R(0.79) * 1.05, 0.79], [R(0.835) * 1.075, 0.835], [0.25, 0.875]], t >= 3 ? scl(LEATHER58, 0.75) : scl(LEATHER58, 0.95), { seg: 16, sz: dep58 });
      if (t >= 3) B.lathe([[R(0.82) * 1.085, 0.815], [R(0.84) * 1.085, 0.84]], (i, j) => j % 2 ? acc : WHITE74, { seg: 24, sz: dep58 });
      for (let k = 0; k < 12; k++) {
        const a = FRONT58 + (k + 0.5) / 12 * TAU, ca = Math.cos(a), sa = Math.sin(a), r0 = R(0.79) * 1.06 + 0.006, r1 = R(0.67) + 0.034;
        if (t >= 6 && k % 3 === 1) {   /* a bell */
          B.tube([[ca * r0, 0.79, sa * r0 * dep58(0.79), 0.004], [ca * r1, 0.73, sa * r1 * dep58(0.73), 0.004]], scl(LEATHER58, 0.7), { seg: 3 });
          B.push().t(ca * r1, 0.71, sa * r1 * dep58(0.71)).lathe([[0.03, -0.03], [0.027, -0.02], [0.022, 0.0], [0.012, 0.02], [0, 0.026]], GOLD74, { seg: 7, e: t >= 9 ? 0.4 : 0.1 }).pop();
        } else B.tube([[ca * r0, 0.795, sa * r0 * dep58(0.795), 0.006], [ca * r1, 0.67, sa * r1 * dep58(0.67), 0.025]], M, { seg: 6 });
      }
      /* the fringe round the hem, longer at the back */
      for (let k = 0; k < 36; k++) {
        const a = FRONT58 + (k + 0.5) / 36 * TAU, ca = Math.cos(a), sa = Math.sin(a), bk = Math.max(0, -sa), L = 0.12 + 0.08 * bk * bk, r0 = R(0.43), r1 = r0 * 1.06;
        B.tube([[ca * r0, 0.445, sa * r0 * dep58(0.445), 0.0085], [ca * r1, 0.42 - L, sa * r1 * dep58(0.42 - L), 0.006]], k % 2 ? fr : scl(fr, 0.82), { seg: 3 });
      }
    },
    /* a fitted sleeve, a cuff with a band of beads, and fringe down the back seam */
    arm(A, c, d) {
      const t = d.tier, su = shaman84Suede(c), fr = shaman84Fringe(c);
      A.lathe([[0.074, -0.6], [0.078, -0.55], [0.077, -0.42], [0.084, -0.26], [0.091, -0.1], [0.094, 0], ...TOP893], (i) => scl(su, 0.84 + 0.16 * i / 7), { seg: 10 });
      A.lathe([[0.085, -0.618], [0.088, -0.54]], t >= 5 ? scl(su, 0.6) : c.trim, { seg: 10 });
      if (t >= 2) A.lathe([[0.0895, -0.592], [0.0895, -0.566]], (i, j) => j % 2 ? (t >= 5 ? GOLD74 : d.pal.acc) : WHITE74, { seg: 16 });
      for (let k = 0; k < 8; k++) { const y = -0.04 - k * 0.066; A.tube([[0, y, -0.086, 0.0095], [0, y - 0.13, -0.135, 0.007]], k % 2 ? fr : scl(fr, 0.82), { seg: 3 }); }
    }
  },
  /* the iron crown: a hoop and two strips crossing over the head */
  hat(H, d, rt) {
    const t = d.tier, M = shaman84Metal(t), lea = mixc(scl(LEATHER58, 1.25), d.cloth, t >= 2 ? 0.45 : 0.2), tc = rt ? TIER16[rt].col : scl(lea, 0.7);
    H.lathe([[0.229, 0.268], [0.237, 0.3], [0.229, 0.336]], M, { seg: 18, e: t >= 5 ? 0.08 : 0 });   /* the hoop */
    H.lathe([[0.237, 0.255], [0.241, 0.272]], tc, { seg: 18, e: rt ? 0.3 : 0 });   /* the fringe's header (the rarity of the hat you found) */
    for (const ax of [0, 1]) { const A = []; for (let i = 0; i <= 12; i++) { const q = Math.PI * i / 12, h = 0.32 + Math.sin(q) * 0.155, r = Math.cos(q) * 0.232; A.push(ax ? [r, h, -0.01, 0.013] : [0, h, r - 0.01, 0.013]); } H.tube(A, M, { seg: 4 }); }   /* two strips crossing */
    /* antlers: two beams sweeping up and back, three tines each pointing forward */
    const ant = SHAMAN84_ANTLER, tips = [];
    for (const sx of [-1, 1]) {
      const Bm = [[0.1 * sx, 0.43, -0.02, 0.027], [0.15 * sx, 0.53, -0.05, 0.024], [0.21 * sx, 0.65, -0.07, 0.02], [0.26 * sx, 0.77, -0.065, 0.016], [0.285 * sx, 0.88, -0.03, 0.012], [0.28 * sx, 0.96, 0.02, 0.007]];
      H.tube(Bm, ant, { seg: 5 }); tips.push(Bm[5]);
      for (const [q, dx, dy, dz, L] of [[1, -0.02, 0.6, 0.8, 0.13], [2, 0.01, 0.75, 0.66, 0.12], [3, 0.04, 0.85, 0.5, 0.1]]) {
        const p = Bm[q], e = [p[0] + dx * sx * L, p[1] + dy * L, p[2] + dz * L];
        H.tube([[p[0], p[1], p[2], p[3] * 0.75], [(p[0] + e[0]) / 2, (p[1] + e[1]) / 2 + 0.01, (p[2] + e[2]) / 2, p[3] * 0.5], [e[0], e[1], e[2], 0.004]], ant, { seg: 4 }); tips.push(e);
      }
    }
    if (t >= 5) for (const p of tips) H.push().t(p[0], p[1], p[2]).sphere(0.013, t >= 9 ? d.glow : GOLD74, { e: t >= 9 ? 0.55 : 0.1, lat: 2, lon: 4 }).pop();   /* tipped with brass (X: they glow) */
    /* the face fringe: 24 strips from temple to temple, over the eyes */
    for (let k = 0; k < 24; k++) {
      const a = FRONT58 - 1.45 + 2.9 * (k + 0.5) / 24, ca = Math.cos(a), sa = Math.sin(a), s = Math.abs(a - FRONT58) / 1.45, y1 = 0.12 + 0.07 * s * s;
      H.tube([[ca * 0.238, 0.262, sa * 0.238, 0.0068], [ca * 0.247, (0.262 + y1) / 2, sa * 0.25, 0.006], [ca * 0.25, y1, sa * 0.253, 0.0052]], k % 2 ? lea : scl(lea, 0.78), { seg: 3 });
      if (t >= 2 && k % 2 === 0) H.push().t(ca * 0.25, y1 - 0.006, sa * 0.253).sphere(0.011, k % 4 ? d.pal.acc : WHITE74, { lat: 2, lon: 4 }).pop();
    }
    /* eight tails down the back, fur and cloth by turns */
    const furc = fur58(mixc([0.86, 0.8, 0.7], d.cloth, 0.15));
    for (let k = 0; k < 8; k++) {   /* (flat strips, a little apart) */
      const a = -Math.PI / 2 + (k - 3.5) * 0.2, ca = Math.cos(a), sa = Math.sin(a), L = k % 2 ? 1 : 0.8, rows = [];
      for (const [r, y, w] of [[0.24, 0.3, 0.026], [0.264, 0.08, 0.03], [0.298, -0.18, 0.028], [0.322, -0.44 * L, 0.02]]) rows.push([[ca * r - sa * w, y, sa * r + ca * w], [ca * r + 0.012 * ca, y, sa * r + 0.012 * sa], [ca * r + sa * w, y, sa * r - ca * w]]);
      H.grid(rows, k % 2 ? furc : (t >= 7 && k % 4 === 0 ? [0.72, 0.16, 0.12] : scl(d.cloth, 0.95)));
    }
    if (t >= 4) {   /* a copper disc on the brow, three little bells under it */
      H.push().t(0, 0.31, 0.237).rx(Math.PI / 2).cyl(10, 0.062, 0.062, 0.012, t >= 8 ? GOLD74 : SHAMAN84_COPPER, { cap1: true, e: 0.12 }).pop();
      H.push().t(0, 0.31, 0.25).sphere(0.018, t >= 9 ? d.glow : scl(SHAMAN84_COPPER, 0.8), { e: t >= 9 ? 0.6 : 0, lat: 2, lon: 5 }).pop();
      if (t >= 6) for (const x of [-0.04, 0, 0.04]) H.push().t(x, 0.235, 0.258).lathe([[0.016, -0.014], [0.014, -0.006], [0.008, 0.008], [0, 0.012]], GOLD74, { seg: 6 }).pop();
    }
    if (t >= 7) {   /* a small iron bird where the strips cross */
      const bc = t >= 8 ? GOLD74 : SHAMAN84_IRON;
      H.push().t(0, 0.505, 0.0);
      H.sphere(0.036, bc, { sx: 0.75, sy: 0.7, sz: 1.5, lat: 3, lon: 6 });
      H.push().t(0, 0.03, 0.05).sphere(0.022, bc, { lat: 2, lon: 5 }).pop();
      H.push().t(0, 0.03, 0.068).rx(Math.PI / 2).cyl(4, 0.008, 0, 0.025, bc).pop();
      for (const sx of [-1, 1]) H.push().t(sx * 0.045, 0.012, -0.005).rz(sx * 0.4).sphere(0.05, bc, { sx: 1.1, sy: 0.14, sz: 0.55, lat: 2, lon: 6 }).pop();
      H.push().t(0, -0.005, -0.065).rx(0.3).sphere(0.04, bc, { sx: 0.55, sy: 0.14, sz: 1, lat: 2, lon: 5 }).pop();
      H.pop();
    }
  },
  /* the fringed yoke: a short cape over the shoulders */
  cloak: {
    pcs: [{ n: 13, m: 6, a0: -1.55, a1: 1.55, back: true }, { n: 5, m: 6, a0: 1.62, a1: 2.4 }, { n: 5, m: 6, a0: -2.4, a1: -1.62 }], l: 0.74, fl: 0.42, arms: true, pleat: 0.14,
    col(d, base, i, j, sh, out, S) {
      const t = d.tier, m = S.pcs[0].m, last = j >= m - 2; let c;
      if (j === 0) c = scl(base, sh * 1.04);
      else if (j === 1) c = t >= 2 ? mixc(scl(base, sh * 0.9), d.pal.acc, 0.22) : scl(base, sh * 0.9);   /* the yoke's lower edge (beaded from tier III) */
      else if (i % 2) c = scl(base, sh * 0.5);   /* (between the strips) */
      else if (last) c = shaman84Metal(t);   /* iron discs at the strap ends */
      else c = t >= 7 && i % 4 === 0 ? (i % 8 ? [0.72, 0.16, 0.12] : [0.18, 0.3, 0.66]) : scl(base, sh * 1.1);   /* (VIII: red and blue ribbons among them) */
      out[0] = c[0]; out[1] = c[1]; out[2] = c[2]; out[3] = t >= 9 && last && !(i % 2) ? 0.35 : 0; return out;
    }
  },
  /* Evenk high boots: soft, to above the knee, a flat sole and a slight point at the toe, two ties and bands of beads */
  shoes(L, d, rt, c) {
    const t = d.tier, boot = mixc([0.5, 0.37, 0.25], d.cloth, t >= 2 ? 0.3 : 0.12), dk = scl(boot, 0.62), tc = rt ? TIER16[rt].col : scl(boot, 0.45);
    L.push().t(0, -0.893, 0.055).sphere(0.078, scl(boot, 0.45), { sx: 0.9, sy: 0.14, sz: 1.62, lat: 2, lon: 8 }).pop();   /* the flat sole */
    L.push().t(0, -0.858, 0.055).sphere(0.074, boot, { sx: 0.88, sy: 0.58, sz: 1.58, lat: 4, lon: 8 }).pop();
    L.push().t(0, -0.866, 0.16).rx(Math.PI / 2 - 0.35).cyl(6, 0.032, 0.004, 0.06, boot).pop();   /* the toe, a little pointed */
    L.lathe([[0.07, -0.86], [0.068, -0.8], [0.073, -0.72], [0.081, -0.62], [0.086, -0.52], [0.09, -0.44], [0.093, -0.36], [0.092, -0.3]], (i) => scl(boot, 0.9 + 0.1 * i / 7), { seg: 10 });
    L.lathe([[0.072, -0.81], [0.073, -0.788]], tc, { seg: 10, e: rt ? 0.3 : 0 });   /* the ankle tie (the rarity of boots you found) */
    for (const sx of [-1, 1]) L.tube([[sx * 0.05, -0.8, 0.05, 0.006], [sx * 0.065, -0.84, 0.075, 0.005]], tc, { seg: 3 });
    L.lathe([[0.093, -0.405], [0.094, -0.385]], dk, { seg: 10 });   /* the tie above the knee */
    const beads = (k) => t <= 1 ? (j => j % 2 ? dk : scl(boot, 1.2)) : t >= 5 ? (j => j % 2 ? GOLD74 : (k ? d.pal.acc : [0.72, 0.16, 0.12])) : (j => j % 2 ? d.pal.acc : WHITE74);
    for (const [y, k] of [[-0.6, 0], [-0.655, 1]].concat(t >= 3 ? [[-0.71, 0]] : [])) { const f = beads(k), r = 0.0775 + (y + 0.71) * 0.06; L.lathe([[r + 0.002, y - 0.014], [r + 0.0035, y + 0.014]], (i, j) => f(j), { seg: 16, e: t >= 9 && k ? 0.35 : 0 }); }
    if (t >= 6) for (const sx of [-1, 1]) L.push().t(sx * 0.074, -0.69, 0).sphere(0.045, fur58([0.95, 0.94, 0.9]), { sx: 0.3, sy: 1.5, sz: 0.55, lat: 3, lon: 5 }).pop();   /* white reindeer hair down the sides */
    if (t >= 7) L.lathe([[0.093, -0.33], [0.112, -0.31], [0.11, -0.27], [0.095, -0.26]], fur58(mixc([0.88, 0.82, 0.72], WHITE74, 0.4)), { seg: 10, rf: (a) => 1 + 0.07 * Math.sin(a * 9) });   /* a fur cuff */
  },
  /* the horse staff: a birch shaft, a carved horse's head bent forward, ribbons and little bells under it */
  staff(b, d, ec) {
    const t = d.tier, wood = scl(SHAMAN84_BIRCH, 0.94 + 0.02 * Math.min(t, 3)), M = shaman84Metal(t), top = 0.74;
    b.lathe([[0.026, -0.79], [0.031, -0.7], [0.031, 0.1], [0.029, 0.5], [0.031, top]], (i) => scl(wood, 0.84 + 0.16 * i / 4), { seg: 7 });
    if (t >= 1) b.push().t(0, -0.83, 0).cyl(7, 0.022, 0.032, 0.06, M).pop();   /* an iron shoe */
    if (t >= 2) b.lathe([[0.035, -0.08], [0.035, 0.16]], t >= 6 ? scl(d.cloth, 0.8) : scl(LEATHER58, 1.1), { seg: 7 });   /* a hide grip */
    b.lathe([[0.035, top - 0.07], [0.037, top - 0.02]], M, { seg: 8 });   /* an iron collar */
    /* the horse */
    b.tube([[0, top - 0.04, 0, 0.033], [0, top + 0.06, 0.01, 0.036], [0, top + 0.15, 0.045, 0.034], [0, top + 0.205, 0.085, 0.03]], wood, { seg: 7 });
    b.tube([[0, top + 0.0, -0.03, 0.01], [0, top + 0.08, -0.025, 0.016], [0, top + 0.16, 0.012, 0.015], [0, top + 0.235, 0.07, 0.008]], t >= 2 ? scl(d.cloth, 0.85) : scl(wood, 0.6), { seg: 4 });   /* the mane */
    b.push().t(0, top + 0.225, 0.14).rx(0.55).s(1.2, 1.2, 1.2);
    b.sphere(0.1, wood, { sx: 0.34, sy: 0.46, sz: 1, lat: 4, lon: 8 });
    b.push().t(0, -0.012, 0.075).sphere(0.05, scl(wood, 0.92), { sx: 0.72, sy: 0.86, sz: 1, lat: 3, lon: 7 }).pop();   /* the muzzle */
    for (const sx of [-1, 1]) {
      b.push().t(sx * 0.02, 0.035, -0.055).rx(-0.4).rz(-sx * 0.25).cyl(4, 0.014, 0, 0.06, scl(wood, 0.85)).pop();   /* the ears */
      b.push().t(sx * 0.031, 0.016, 0.012).sphere(0.009, [0.12, 0.1, 0.08], { lat: 2, lon: 4 }).pop();
    }
    if (t >= 4) b.lathe([[0.036, -0.03], [0.037, -0.01]], t >= 5 ? GOLD74 : d.pal.acc, { seg: 8, sz: () => 0.97 });   /* a bridle band */
    b.pop();
    b.push().t(0, top + 0.32, 0.14).sphere(0.036, ec, { e: 1, lat: 3, lon: 6 }).pop();   /* the element's light, between its ears */
    /* ribbons and little bells hung under its jaw */
    const rc = t <= 1 ? [scl(LEATHER58, 1.3), scl(LEATHER58, 1.1), SHAMAN84_HIDE, scl(LEATHER58, 1.3)] : t >= 7 ? [[0.75, 0.15, 0.12], [0.18, 0.3, 0.68], WHITE74, d.cloth] : [d.cloth, d.pal.acc, WHITE74, scl(d.cloth, 0.7)];
    [[-0.03, 0.03, 0.34, 1], [0.03, 0.04, 0.3, 0], [0.0, 0.07, 0.38, 1], [0.035, -0.02, 0.27, 0]].forEach(([x, z, len, ax], k) => {
      const rows = []; for (let i = 0; i <= 4; i++) { const u = i / 4, y = top + 0.12 - len * u, cx = x * (1 + u), cz = z + 0.025 * u * u, w = 0.014; rows.push(ax ? [[cx - w, y, cz], [cx + w, y, cz]] : [[cx, y, cz - w], [cx, y, cz + w]]); }
      b.grid(rows, rc[k]);
    });
    const bc = t >= 5 ? GOLD74 : [0.62, 0.5, 0.3];
    for (let k = 0; k < 3; k++) { const a = k * 2.1 + 0.4, x = Math.cos(a) * 0.05, z = 0.03 + Math.sin(a) * 0.05, y = top + 0.04 - 0.035 * k; b.tube([[x * 0.5, y + 0.07, z * 0.7, 0.003], [x, y + 0.016, z, 0.003]], scl(LEATHER58, 0.8), { seg: 3 }); b.push().t(x, y, z).lathe([[0.02, -0.016], [0.018, -0.008], [0.011, 0.01], [0, 0.016]], bc, { seg: 6, e: t >= 9 ? 0.4 : 0 }).pop(); }
    if (t >= 5) { b.lathe([[0.036, 0.6], [0.038, 0.63]], M, { seg: 8 }); for (let k = 0; k < 6; k++) { const a = k / 6 * TAU, ca = Math.cos(a), sa = Math.sin(a); b.tube([[ca * 0.04, 0.6, sa * 0.04, 0.004], [ca * 0.058, 0.51, sa * 0.058, 0.016]], M, { seg: 5 }); } }   /* iron cones that jingle */
  },
  /* the Artifact: a small oval frame drum hung at the left hip, its hide plain, the beater beside it */
  relic(B, c, d) {
    const t = d ? d.tier : 0, P = prof58(c), a = -0.62, y = 0.6, r = R58(P, y) + 0.075, ca = Math.cos(a), sa = Math.sin(a);
    const rim = t >= 3 ? mixc(SHAMAN84_BIRCH, [0.72, 0.36, 0.16], 0.35) : SHAMAN84_BIRCH, M = shaman84Metal(t);
    B.tube([[ca * (R58(P, 0.8) * 1.06), 0.8, sa * R58(P, 0.8) * 1.06 * dep58(0.8), 0.007], [ca * r, y + 0.135, sa * r * dep58(y), 0.007]], scl(LEATHER58, 0.8), { seg: 3 });   /* its strap from the belt */
    B.push().t(ca * r, y, sa * r * dep58(y)).ry(Math.atan2(ca, sa)).rz(0.22).s(0.84, 1, 1).rx(Math.PI / 2);
    const Rd = 0.135;
    B.lathe([[Rd, -0.03], [Rd * 1.03, -0.008], [Rd * 1.03, 0.012], [Rd, 0.03]], rim, { seg: 16 });   /* the bent-wood rim */
    B.lathe([[0, 0.031], [Rd * 0.995, 0.031]], SHAMAN84_HIDE, { seg: 16 });   /* the drumhead, plain */
    B.lathe([[Rd * 0.99, -0.026], [Rd * 0.2, -0.026]], scl(rim, 0.6), { seg: 8 });
    if (t >= 5) for (let k = 0; k < 7; k++) { const q = Math.PI * (0.15 + 0.7 * k / 6); B.push().t(Math.cos(q) * Rd * 0.98, -0.02, Math.sin(q) * Rd * 0.98).sphere(0.012, M, { e: t >= 9 ? 0.4 : 0.05, lat: 2, lon: 4 }).pop(); }   /* jingles on the rim */
    B.pop();
    const a2 = a - 0.42, c2 = Math.cos(a2), s2 = Math.sin(a2), r2 = R58(P, 0.7) + 0.03;   /* the beater, tucked in the belt behind it */
    B.tube([[c2 * (R58(P, 0.86) * 1.08), 0.88, s2 * R58(P, 0.86) * 1.08 * dep58(0.86), 0.009], [c2 * r2, 0.62, s2 * r2 * dep58(0.62), 0.011]], scl(SHAMAN84_BIRCH, 0.8), { seg: 4 });
    B.push().t(c2 * (r2 + 0.01), 0.56, s2 * (r2 + 0.01) * dep58(0.56)).ry(Math.atan2(c2, s2)).sphere(0.06, t >= 2 ? fur58([0.6, 0.5, 0.4]) : scl(LEATHER58, 1.2), { sx: 0.55, sy: 1, sz: 0.25, lat: 3, lon: 6 }).pop();
  }
});
//# sourceURL=game/4-mages/1350_v83_4_set-shaman.js

/* ===== 1320_v83_4_set-warlock.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Set: Warlock ===== */
const WARLOCK84_IRON = [0.33, 0.32, 0.36], WARLOCK84_ASH = [0.86, 0.79, 0.64], WARLOCK84_RUFF = [0.97, 0.96, 0.92], WARLOCK84_CRIM = [0.66, 0.1, 0.12], WARLOCK84_BRASS = [0.8, 0.62, 0.3];
/* a shell round the head with its own opening at the front */
function WARLOCK84_shell(B, rows, seg, col) {
  const G = [];
  for (const [r, y, g, k, oz] of rows) { const row = []; for (let j = 0; j <= seg; j++) { const a = FRONT58 + g + (TAU - 2 * g) * j / seg; row.push([Math.cos(a) * r, y, Math.sin(a) * r * (k || 1) + (oz || 0)]); } G.push(row); }
  B.grid(G, col);
}
/* the robe's own cloth: linen with a little of the dye; white gowns (tier IX up) go over the element's deep colour */
function WARLOCK84_tone(c, d) { return d.tier >= 8 ? mixc(d.pal.main, d.pal.dark, 0.3) : mixc(LINEN74, c.robe, 0.2 + 0.03 * d.tier); }
/* an invented mark (no letters, no sigils), flat on a plane facing +z, about s tall */
function WARLOCK84_mark(B, k, x, y, z, s, col, e) {
  const L = (pts) => B.tube(pts.map(([u, v]) => [x + u * s, y + v * s, z, 0.0055]), col, { seg: 3, e: e || 0 });
  switch (k % 6) {
    case 0: { const R = []; for (let i = 0; i <= 8; i++) { const a = i / 8 * TAU; R.push([Math.cos(a) * 0.3, 0.2 + Math.sin(a) * 0.3]); } L(R); L([[0, -0.1], [0, -0.5]]); break; }   /* a ring on a stem */
    case 1: L([[-0.4, 0.5], [0.1, 0.25], [-0.2, -0.05], [0.35, -0.5]]); break;   /* a bent stroke */
    case 2: L([[-0.4, -0.45], [0, 0.45], [0.4, -0.45], [-0.4, -0.45]]); B.push().t(x, y - 0.12 * s, z).sphere(0.008, col, { lat: 2, lon: 4, e: e || 0 }).pop(); break;   /* a triangle and a dot */
    case 3: { const R = []; for (let i = 0; i <= 6; i++) { const a = Math.PI * (1 - i / 6); R.push([Math.cos(a) * 0.3, 0.2 + Math.sin(a) * 0.3]); } R.push([0.3, -0.5]); L(R); break; }   /* a hook */
    case 4: L([[-0.35, 0.5], [-0.35, -0.5]]); L([[0.35, 0.5], [0.35, -0.5]]); B.push().t(x, y, z).sphere(0.011, col, { lat: 2, lon: 4, e: e || 0 }).pop(); break;   /* two bars and a dot */
    case 5: { const R = []; for (let i = 0; i <= 6; i++) { const a = Math.PI * (0.35 + 1.3 * i / 6); R.push([Math.cos(a) * 0.4, Math.sin(a) * 0.4]); } L(R); B.push().t(x + 0.15 * s, y, z).sphere(0.009, col, { lat: 2, lon: 4, e: e || 0 }).pop(); break; }   /* a crescent and a dot */
  }
}
set84('warlock', { el: 'shadow',
  name: 'Warlock', ref: 'The Elizabethan conjuror: John Dee\'s open gown with hanging sleeves and ruff, the Faustus woodcut\'s staff, the Key of Solomon\'s garments of the Art, a liripipe hood with Henry VIII\'s ram horns, duckbill shoes',
  names: { weapon: 'Conjuror\'s Staff', hat: 'Horned Liripipe', cloak: 'Scholar\'s Over-gown', robe: 'Garment of the Art', shoes: 'Duckbill Shoes', relic: 'Gold Disc' },
  /* the garment of the Art: a straight ankle robe */
  robe: {
    skirt: [[0.33, 0.1], [0.328, 0.17], [0.325, 0.25], [0.3225, 0.289], [0.322, 0.296], [0.3195, 0.352], [0.319, 0.359], [0.31, 0.44], [0.297, 0.56], [0.28, 0.68], [0.265, 0.78], [0.262, 0.84]], sl: 'fit', leg: 0.34, fold: 0.55,
    x(B, c, d) {
      const t = d.tier, P = prof58(c), fz = (y, k) => R58(P, y) * dep58(y) * (k || 1);
      const cord = t >= 4 ? GOLD74 : t >= 2 ? mixc(c.trim, WARLOCK84_CRIM, 0.35) : mixc(c.robe, LINEN74, 0.5);
      const R = []; for (let i = 0; i <= 16; i++) { const a = i / 16 * TAU; R.push([Math.cos(a) * R58(P, 0.83) * 1.05, 0.83, Math.sin(a) * R58(P, 0.83) * 1.05 * dep58(0.83), 0.016]); }
      B.tube(R, cord, { seg: 4 });   /* the girdle */
      B.push().t(0.07, 0.83, fz(0.83, 1.05) * 0.98 + 0.012).sphere(0.026, cord, { lat: 3, lon: 5 }).pop();   /* its knot, at the left */
      for (const [dx, y1] of [[0.055, 0.5], [0.095, 0.56]]) {
        B.tube([[0.07, 0.82, fz(0.82) * 1.06, 0.013], [dx, 0.68, fz(0.68) * 1.04 + 0.01, 0.011], [dx + 0.005, y1 + 0.04, fz(y1 + 0.04) * 1.04 + 0.01, 0.01]], cord, { seg: 4 });
        B.push().t(dx + 0.005, y1 - 0.02, fz(y1) * 1.04 + 0.01).cyl(6, 0.022, 0.011, 0.065, t >= 4 ? GOLD74 : scl(cord, 0.85)).pop();   /* tassels */
      }
      /* the panel of characters on the chest (linen, the marks in ink, the element's dye, then gold) */
      const pw = 0.36, y0 = 0.95, y1 = 1.17, rows = [];
      for (let i = 0; i <= 4; i++) { const y = y0 + (y1 - y0) * i / 4, r = R58(P, y) * 1.012, row = []; for (let j = 0; j <= 4; j++) { const a = FRONT58 - pw + 2 * pw * j / 4; row.push([Math.cos(a) * r, y, Math.sin(a) * r * dep58(y)]); } rows.push(row); }
      const panel = c.robe;   /* (the dyed cloth of the tier, on the linen robe) */
      B.grid(rows, panel);
      const edge = t >= 4 ? GOLD74 : t >= 2 ? c.trim : scl(c.robe, 0.7);
      const side = (a) => { const P2 = []; for (let i = 0; i <= 4; i++) { const y = y0 + (y1 - y0) * i / 4, r = R58(P, y) * 1.02; P2.push([Math.cos(a) * r, y, Math.sin(a) * r * dep58(y), 0.007]); } B.tube(P2, edge, { seg: 3 }); };
      side(FRONT58 - pw); side(FRONT58 + pw);
      for (const y of [y0, y1]) { const P2 = []; for (let j = 0; j <= 4; j++) { const a = FRONT58 - pw + 2 * pw * j / 4, r = R58(P, y) * 1.02; P2.push([Math.cos(a) * r, y, Math.sin(a) * r * dep58(y), 0.007]); } B.tube(P2, edge, { seg: 3 }); }
      const ink = t >= 9 ? d.glow : t >= 4 ? GOLD74 : t >= 2 ? d.pal.acc : LINEN74, ie = t >= 9 ? 0.45 : 0;
      const cells = t >= 6 ? [[-0.055, 0.995], [0.055, 0.995], [-0.058, 1.07], [0.058, 1.07]] : [[-0.05, 0.995], [0.05, 0.995], [-0.05, 1.085], [0.05, 1.085]];   /* (from tier VII the element's emblem is embroidered at the top: robe56) */
      cells.forEach(([x, y], k) => { const r = R58(P, y) * 1.012, xx = x / 0.86; WARLOCK84_mark(B, k + (t % 3), xx, y, r * dep58(y) * Math.sqrt(Math.max(0, 1 - xx * xx / (r * r))) + 0.004, 0.05, ink, ie); });
      /* the ruff: a thick white disc of pleats round the neck (lace-edged from tier VII) */
      B.lathe([[0.075, 1.366], [0.2, 1.352], [0.236, 1.39], [0.2, 1.428], [0.075, 1.442]], (i, j) => scl(t >= 6 ? mixc(WARLOCK84_RUFF, GOLD74, 0.08) : WARLOCK84_RUFF, j % 2 ? 0.84 : 1), { seg: 32, rf: (a, y, i) => 1 + (i >= 1 && i <= 3 ? 0.075 * Math.cos(a * 16) : 0), dy: (a, y, i) => (i === 2 ? 0.013 * Math.sin(a * 16) : 0) });
      if (t >= 6) B.lathe([[0.246, 1.383], [0.25, 1.397]], t >= 9 ? d.glow : GOLD74, { seg: 32, rf: (a) => 1 + 0.075 * Math.cos(a * 16), e: t >= 9 ? 0.4 : 0.1 });
      /* (the over-gown's hanging sleeves are gone — the gown is worn over the arms now, and they hung inside it) */
    },
    /* the characters round the hem: gold from tier V (the stitches of the lower tiers are the robe's own colour) */
    /* the robe is the Art's linen */
    paint: (() => {
      const tone = (c, d) => WARLOCK84_tone(c, d), band = (c, d) => d.tier >= 4 ? scl(c.cape || c.robe, 0.9) : WARLOCK84_tone(c, d);
      const P = [{ a: 0, w: Math.PI, y0: -1, y1: 3, col: tone }, { a: 0, w: Math.PI, y0: 0.293, y1: 0.355, col: band }];
      for (let k = 0; k < 8; k++) P.push({ a: k / 8 * TAU, w: 0.07, y0: 0.302, y1: 0.346, col: (c, d) => d.tier >= 4 ? (d.tier >= 9 ? mixc(GOLD74, d.glow, 0.3) : GOLD74) : WARLOCK84_tone(c, d) });
      return P;
    })(),
    arm(A, c, d) {   /* a fitted sleeve, a cuff in the dye, then gold, then a glowing seam (no roll at the shoulder — it stood up as a pad) */
      const t = d.tier, robe = WARLOCK84_tone(c, d), cuff = t >= 4 ? GOLD74 : t >= 2 ? c.trim : scl(c.robe, 0.8);
      A.lathe([[0.072, -0.6], [0.076, -0.55], [0.074, -0.42], [0.082, -0.26], [0.09, -0.1], [0.093, 0], ...TOP893], (i) => scl(robe, 0.84 + 0.16 * i / 7), { seg: 10 });
      A.lathe([[0.084, -0.615], [0.088, -0.585], [0.086, -0.53]], cuff, { seg: 10 });
      if (t >= 9) A.lathe([[0.087, -0.53], [0.087, -0.515]], d.glow, { seg: 10, e: 0.45 });
    }
  },
  /* a close hood rising to a point that runs on into a long tail */
  hat(H, d, rt) {
    const t = d.tier, hc = d.cloth, tc = rt ? TIER16[rt].col : t >= 4 ? GOLD74 : scl(hc, 0.62);
    const rows = [[0.34, -0.21, 0.66, 0.74], [0.31, -0.13, 0.64, 0.8], [0.272, -0.05, 0.64, 0.9], [0.252, 0.04, 0.7, 0.97], [0.254, 0.16, 0.74, 1], [0.254, 0.28, 0.66, 1], [0.242, 0.36, 0.38, 1, -0.008], [0.222, 0.42, 0, 1, -0.02], [0.17, 0.49, 0, 1, -0.04], [0.09, 0.545, 0, 1, -0.06], [0.018, 0.568, 0, 1, -0.07]];
    WARLOCK84_shell(H, rows, 12, (i) => scl(hc, 0.8 + 0.2 * i / 10));
    const E = []; for (let i = 0; i <= 6; i++) { const [r, y, g, k, oz] = rows[i], a = FRONT58 + g; E.push([Math.cos(a) * r * 1.01, y, Math.sin(a) * r * 1.01 * k + (oz || 0), 0.017]); }
    E.push([0, 0.42, 0.222 * 1.01 - 0.02, 0.017]);
    for (let i = 6; i >= 0; i--) { const [r, y, g, k, oz] = rows[i], a = FRONT58 - g; E.push([Math.cos(a) * r * 1.01, y, Math.sin(a) * r * 1.01 * k + (oz || 0), 0.017]); }
    H.tube(E, tc, { seg: 4, e: rt ? 0.3 : 0 });   /* the edge of the face opening (the rarity band) */
    H.tube([[0, 0.56, -0.07, 0.056], [0, 0.55, -0.17, 0.056], [0.01, 0.48, -0.27, 0.053], [0.02, 0.36, -0.3, 0.05], [0.03, 0.2, -0.305, 0.047], [0.045, 0.02, -0.295, 0.044], [0.06, -0.14, -0.305, 0.04], [0.075, -0.27, -0.335, 0.034], [0.085, -0.41, -0.34, 0.026], [0.09, -0.53, -0.335, 0.014]], (i) => scl(hc, 0.82 - 0.035 * i), { seg: 5 });   /* the liripipe down the back */
    if (t >= 4) H.push().t(0.09, -0.55, -0.335).sphere(0.027, t >= 9 ? d.glow : GOLD74, { lat: 3, lon: 5, e: t >= 9 ? 0.5 : 0.1 }).pop();   /* its gilt tip */
    /* the horns: an iron spiral of 1.25 turns at each temple, ridged; brass rims from tier V, gilt tips from VII, glowing at X */
    const iron = t >= 8 ? scl(WARLOCK84_IRON, 1.08) : WARLOCK84_IRON, rim = t >= 4 ? GOLD74 : scl(iron, 0.68);
    for (const s of [-1, 1]) {   /* from the temple back over the ear, down, forward under it and up in front, flaring outward */
      const sb = Math.sin(0.5), cb = Math.cos(0.5);   /* (the coil's plane turned a little toward the front, so it reads from ahead too) */
      const at = (u) => { const al = 0.8 - u * 5.75, R = 0.165 - 0.05 * u, f = R * Math.sin(al), o = 0.035 + 0.17 * Math.pow(u, 1.2); return [s * (0.205 + f * sb + o * cb), 0.2 + R * Math.cos(al), -0.02 + f * cb - o * sb * 0.5, 0.074 * (1 - u) + 0.02 * u]; };
      const N = 16, pts = []; for (let i = 0; i <= N; i++) pts.push(at(i / N));
      H.tube(pts, (i) => (t >= 6 && i >= N - 2 ? GOLD74 : scl(iron, 0.92 + 0.08 * (i % 2))), { seg: 5 });
      for (const u of [0.18, 0.36, 0.54, 0.72, 0.88]) { const a = at(u - 0.014), b = at(u), q = at(u + 0.014); H.tube([a, b, q].map(p => [p[0], p[1], p[2], p[3] * 1.18]), t >= 9 ? d.glow : rim, { seg: 5, e: t >= 9 ? 0.45 : 0 }); }
    }
  },
  hatStyle: 'hood',
  /* Dee's open over-gown, worn over everything */
  cloak: { pcs: [{ n: 15, m: 9, a0: -2.62, a1: 2.62 }], l: 1.37, fl: 0.24, arms: true, fur: true, wrap: true, pleat: 0.05,
    col(d, base, i, j, sh, out, S) {   /* from tier V a crimson border of characters above the hem (glowing faintly at X); the fronts faced with fur */
      const t = d.tier, n = S.pcs[0].n, face = i === 0 || i === n - 2, band = t >= 4 && j === S.pcs[0].m - 2 && !face;
      if (face) { const h = hash56(i, j, 4.1), f = scl([0.2, 0.16, 0.13], sh * (0.85 + 0.3 * h)); out[0] = f[0]; out[1] = f[1]; out[2] = f[2]; out[3] = 0; return out; }
      const c = band ? (t >= 9 && i % 2 ? mixc(WARLOCK84_CRIM, d.glow, 0.35) : WARLOCK84_CRIM) : base, k = band ? (i % 2 ? 0.82 : 0.95) : sh;
      out[0] = c[0] * k; out[1] = c[1] * k; out[2] = c[2] * k; out[3] = band && t >= 9 && i % 2 ? 0.3 : 0; return out;
    } },
  /* duckbill shoes: a flat slipper whose toe widens into two rounded corners */
  shoes(L, d, rt, c) {
    const t = d.tier, white = t >= 6, lea = white ? mixc(WHITE74, d.cloth, 0.08) : t >= 2 ? mixc(scl(LEATHER58, 1.1), d.cloth, 0.4) : scl(LEATHER58, 1.2), dk = scl(white ? [0.6, 0.55, 0.5] : lea, 0.62);
    const lin = t >= 2 ? (t >= 4 ? GOLD74 : d.pal.acc) : LINEN74, strap = rt ? TIER16[rt].col : t >= 4 ? GOLD74 : dk;
    L.push().t(0, -0.895, 0.06).sphere(0.08, dk, { sx: 0.84, sy: 0.1, sz: 1.62, lat: 3, lon: 8 }).pop();   /* the sole */
    L.push().t(0, -0.862, 0.02).sphere(0.07, lea, { sx: 0.86, sy: 0.52, sz: 1.3, lat: 4, lon: 8 }).pop();
    L.push().t(0, -0.872, 0.15).sphere(0.07, lea, { sx: 1.22, sy: 0.38, sz: 0.78, lat: 3, lon: 8 }).pop();   /* the broad toe */
    for (const s of [-1, 1]) L.push().t(s * 0.064, -0.874, 0.17).sphere(0.036, lea, { sy: 0.66, lat: 3, lon: 6 }).pop();   /* its two rounded corners */
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) L.push().t(s * (0.022 + 0.02 * k), -0.848 - 0.003 * k, 0.13 + 0.012 * k).rx(-0.25).box(0.009, 0.004, 0.045, lin).pop();   /* the slashes */
    const S = []; for (let i = 0; i <= 8; i++) { const a = Math.PI * i / 8; S.push([Math.cos(a) * 0.064, -0.865 + Math.sin(a) * 0.048, 0.0, 0.009]); }
    L.tube(S, strap, { seg: 4, e: rt ? 0.3 : 0 });   /* the instep strap */
    L.push().t(0.062, -0.866, 0.0).sphere(0.012, t >= 4 ? GOLD74 : scl(strap, 0.8), { lat: 2, lon: 5 }).pop();
    if (white) for (let k = 0; k < 4; k++) L.push().t(0.06 * Math.cos(1 + k * 0.4) * (k % 2 ? 1 : -1), -0.85, 0.04 + 0.025 * k).sphere(0.008, t >= 9 ? d.glow : WARLOCK84_CRIM, { lat: 2, lon: 4, e: t >= 9 ? 0.5 : 0 }).pop();   /* characters */
    void c;
  },
  /* the conjuror's staff: a straight */
  staff(b, d, ec) {
    const t = d.tier, wood = t >= 8 ? mixc(WHITE74, WARLOCK84_ASH, 0.35) : WARLOCK84_ASH, M = t >= 4 ? GOLD74 : t >= 2 ? WARLOCK84_BRASS : scl(wood, 0.5), top = 0.94;
    b.lathe([[0.02, -0.79], [0.027, -0.74], [0.029, -0.2], [0.027, 0.4], [0.025, top]], i => scl(wood, 0.84 + 0.16 * i / 4), { seg: 7 });
    for (let k = 0; k < 5; k++) { const y = top - 0.38 + k * 0.08; b.lathe([[0.028, y], [0.033, y + 0.007], [0.028, y + 0.016]], M, { seg: 7, e: t >= 9 ? 0.4 : 0 }); }
    if (t >= 2) b.push().t(0, -0.835, 0).cyl(7, 0.018, 0.029, 0.06, M).pop();   /* an iron, brass, then gilt foot */
    if (t < 4) {
      b.lathe([[0.025, top], [0.038, top + 0.03], [0.032, top + 0.05]], scl(wood, 0.88), { seg: 7 });
      b.push().t(0, top + 0.085, 0).sphere(0.044, ec, { e: 0.95, lat: 4, lon: 7 }).pop();   /* the knob: the element's light */
    } else {
      b.lathe([[0.025, top], [0.042, top + 0.03], [0.036, top + 0.055]], GOLD74, { seg: 8, e: 0.1 });
      const sy = top + 0.14; b.push().t(0, sy, 0).sphere(0.064, mixc(ec, [0.93, 0.96, 1], 0.4), { e: 0.85, lat: 5, lon: 8 }).pop();   /* the shew-stone */
      for (let k = 0; k < 3; k++) { const a = k / 3 * TAU + 0.5, ca = Math.cos(a), sa = Math.sin(a); b.tube([[ca * 0.026, top + 0.045, sa * 0.026, 0.008], [ca * 0.072, sy - 0.035, sa * 0.072, 0.007], [ca * 0.07, sy + 0.03, sa * 0.07, 0.006], [ca * 0.02, sy + 0.074, sa * 0.02, 0.005]], GOLD74, { seg: 4 }); }
      b.push().t(0, sy + 0.078, 0).sphere(0.016, t >= 9 ? d.glow : GOLD74, { lat: 2, lon: 5, e: t >= 9 ? 0.6 : 0.1 }).pop();
    }
  },
  /* the Artifact: Dee's gold disc, on a cord under the ruff, engraved with an invented ring of marks */
  relic(B, c, d) {
    const t = d.tier, M = t >= 4 ? GOLD74 : WARLOCK84_BRASS, P = prof58(c), y = 1.215, z = R58(P, y) * dep58(y) + 0.012;
    for (const s of [-1, 1]) B.tube([[s * 0.08, 1.37, 0.1, 0.006], [s * 0.06, 1.31, z - 0.006, 0.006], [s * 0.022, y + 0.045, z + 0.004, 0.005]], scl(M, 0.62), { seg: 4 });
    B.push().t(0, y, z).rx(Math.PI / 2).cyl(10, 0.048, 0.048, 0.012, M, { cap0: true, cap1: true, e: 0.12 }).pop();
    const R = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * TAU; R.push([Math.cos(a) * 0.034, y + Math.sin(a) * 0.034, z + 0.013, 0.004]); }
    B.tube(R, scl(M, 0.68), { seg: 3 });
    for (let k = 0; k < 4; k++) { const a = k / 4 * TAU + 0.4; B.push().t(Math.cos(a) * 0.021, y + Math.sin(a) * 0.021, z + 0.014).box(0.008, 0.008, 0.004, scl(M, 0.6)).pop(); }
    B.push().t(0, y, z + 0.014).sphere(0.011, t >= 2 ? d.glow : scl(M, 0.8), { lat: 2, lon: 5, e: t >= 2 ? 0.55 : 0 }).pop();
  }
});
//# sourceURL=game/4-mages/1320_v83_4_set-warlock.js

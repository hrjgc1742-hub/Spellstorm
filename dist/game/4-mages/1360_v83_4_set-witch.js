/* ===== 1360_v83_4_set-witch.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Set: Witch ===== */
const WITCH84_HAT = [0.08, 0.075, 0.08], WITCH84_HAZEL = [0.56, 0.42, 0.27], WITCH84_BIRCH = [0.42, 0.33, 0.24], WITCH84_WILLOW = [0.72, 0.68, 0.42], WITCH84_STONE = [0.55, 0.4, 0.24];
/* the petticoat under the looped-up gown: a deep shade of the dye (under a white gown, from tier IX, the dye itself) */
function WITCH84_pett(c, d) { return d.tier >= 8 ? mixc(d.pal.main, d.pal.dark, 0.2) : mixc(scl(c.robe, 0.55), d.pal.dark, 0.3); }
function WITCH84_apron(c, d) { return d.tier >= 2 ? WHITE74 : LINEN74; }
function WITCH84_broc(c, d) { return d.tier >= 6 ? mixc(WITCH84_pett(c, d), GOLD74, 0.45) : WITCH84_pett(c, d); }
set84('witch', { el: 'nature',
  name: 'Witch', ref: 'English country dress of the 1640s: Hollar\'s capotain, coif, ruff and shoulder wrap, a gown over a petticoat with a long apron, latchet shoes, a besom and a witch bottle',
  names: { weapon: 'Besom', hat: 'Capotain', cloak: 'Shoulder Wrap', robe: 'Gown and Apron', shoes: 'Latchet Shoes', relic: 'Witch Bottle' },
  /* a fitted bodice with a stomacher */
  robe: {
    skirt: [[0.425, 0.08], [0.423, 0.115], [0.422, 0.125], [0.41, 0.2], [0.396, 0.296], [0.392, 0.304], [0.374, 0.42], [0.37, 0.436], [0.366, 0.444], [0.342, 0.56], [0.322, 0.648], [0.32, 0.662], [0.296, 0.74], [0.274, 0.8], [0.264, 0.84]], sl: 'fit', leg: 0.26, fold: 1.0,
    /* the petticoat shows at the front and the sides where the gown is looped up */
    paint: [{ a: 0, w: 1.31, y0: -1, y1: 0.655, col: (c, d) => WITCH84_pett(c, d) },
      { a: 0.95, w: 0.36, y0: 0.3, y1: 0.44, col: (c, d) => WITCH84_broc(c, d) }, { a: TAU - 0.95, w: 0.36, y0: 0.3, y1: 0.44, col: (c, d) => WITCH84_broc(c, d) },
      { a: 0, w: 0.76, y0: 0.12, y1: 0.9, col: (c, d) => WITCH84_apron(c, d) }],
    x(B, c, d) {
      const t = d.tier, P = prof58(c), ap = WITCH84_apron(c, d);
      /* the long apron from the waist, stiff linen just outside the cloth (its hem lace from tier VII) */
      const col = (y0, y1, k) => { const Q = []; for (const y of [0.12, 0.2, 0.3, 0.42, 0.56, 0.66, 0.74, 0.8, 0.85]) if (y >= y0 - 1e-6 && y <= y1 + 1e-6) Q.push([R58(P, y) * k, y]); return Q; };
      B.lathe(col(0.12, 0.85, 1.036), (i) => scl(ap, 0.86 + 0.14 * i / 8), { seg: 7, a0: FRONT58 - 0.8, a1: FRONT58 + 0.8, sz: dep58, rf: (a, y) => 1 + 0.012 * Math.sin(a * 11) });
      if (t >= 6) B.lathe([[R58(P, 0.12) * 1.042, 0.105], [R58(P, 0.15) * 1.042, 0.15]], WHITE74, { seg: 14, a0: FRONT58 - 0.8, a1: FRONT58 + 0.8, sz: dep58, dy: (a, y, i) => (i === 0 ? 0.012 * Math.abs(Math.sin(a * 12)) : 0) });
      /* the stomacher: a pointed panel down the bodice, laced across */
      const st = t >= 4 ? mixc(d.pal.acc, GOLD74, 0.4) : t >= 2 ? d.pal.acc : scl(c.robe, 0.7), rows = [];
      for (let i = 0; i <= 6; i++) { const y = 0.78 + (1.27 - 0.78) * i / 6, r = (y < 0.86 ? R58(P, 0.86) : R58(P, y)) * 1.014, w = 0.04 + 0.34 * Math.pow(i / 6, 0.8), row = []; for (let j = 0; j <= 4; j++) { const a = FRONT58 - w + 2 * w * j / 4; row.push([Math.cos(a) * r, y, Math.sin(a) * r * dep58(y)]); } rows.push(row); }
      B.grid(rows, st);
      for (let k = 0; k < 5; k++) { const y = 0.9 + k * 0.075, r = R58(P, y) * 1.022, w = 0.04 + 0.3 * Math.pow((y - 0.78) / 0.49, 0.8) * 0.7; B.tube([[Math.cos(FRONT58 - w) * r, y, Math.sin(FRONT58 - w) * r * dep58(y), 0.006], [0, y - 0.012, r * dep58(y) * 1.01, 0.006], [Math.cos(FRONT58 + w) * r, y, Math.sin(FRONT58 + w) * r * dep58(y), 0.006]], t >= 4 ? GOLD74 : scl(c.robe, 0.45), { seg: 3 }); }   /* the lacing */
      /* the gown looped up at the hips: two puffs of the overskirt */
      for (const s of [-1, 1]) { const a = FRONT58 + s * 1.42, r = R58(P, 0.7); B.push().t(Math.cos(a) * r * 0.94, 0.69, Math.sin(a) * r * dep58(0.7) * 0.94).ry(-s * 0.15).sphere(0.13, (i) => scl(c.robe, 0.85 + 0.06 * i), { sx: 0.62, sy: 0.8, sz: 1.25, lat: 3, lon: 7 }).pop(); }
      /* the apron's band, its bow and two tails at the left hip */
      const R = []; for (let i = 0; i <= 16; i++) { const a = i / 16 * TAU; R.push([Math.cos(a) * R58(P, 0.845) * 1.04, 0.845, Math.sin(a) * R58(P, 0.845) * 1.04 * dep58(0.845), 0.014]); }
      B.tube(R, ap, { seg: 3 });
      const ba = FRONT58 - 1.2, bx = Math.cos(ba) * R58(P, 0.83) * 1.06, bz = Math.sin(ba) * R58(P, 0.83) * dep58(0.83) * 1.06;
      for (const s of [-1, 1]) B.push().t(bx, 0.85 + s * 0.035, bz).rz(s * 0.5).sphere(0.04, ap, { sx: 0.7, sy: 1.1, sz: 0.4, lat: 3, lon: 6 }).pop();   /* the loops */
      B.push().t(bx, 0.84, bz + 0.01).sphere(0.018, ap, { lat: 2, lon: 5 }).pop();
      for (const dy of [0.0, 0.05]) { const a2 = ba + 0.3 - dy; B.tube([[bx, 0.83, bz + 0.005, 0.012], [Math.cos(a2) * R58(P, 0.7) * 1.05, 0.7 - dy, Math.sin(a2) * R58(P, 0.7) * dep58(0.7) * 1.05, 0.011], [Math.cos(a2 - 0.03) * R58(P, 0.58) * 1.05, 0.56 - dy, Math.sin(a2 - 0.03) * R58(P, 0.58) * dep58(0.58) * 1.05, 0.009]], ap, { seg: 4 }); }
      /* the ruff (doubled from tier VII) */
      const ruff = t >= 6 ? mixc(WHITE74, GOLD74, 0.12) : WHITE74;
      B.lathe([[0.075, 1.37], [0.18, 1.36], [0.208, 1.392], [0.18, 1.424], [0.075, 1.44]], (i, j) => scl(ruff, j % 2 ? 0.84 : 1), { seg: 24, rf: (a, y, i) => 1 + (i >= 1 && i <= 3 ? 0.08 * Math.cos(a * 12) : 0), dy: (a, y, i) => (i === 2 ? 0.011 * Math.sin(a * 12) : 0) });
      if (t >= 6) B.lathe([[0.17, 1.355], [0.235, 1.35], [0.255, 1.37], [0.22, 1.39]], (i, j) => scl(ruff, j % 2 ? 0.8 : 0.96), { seg: 24, rf: (a, y, i) => 1 + (i >= 1 ? 0.07 * Math.cos(a * 12 + 0.2) : 0) });
      if (t >= 9) B.lathe([[0.215, 1.39], [0.21, 1.4]], d.glow, { seg: 24, rf: (a) => 1 + 0.08 * Math.cos(a * 12), e: 0.45 });
    },
    arm(A, c, d) {   /* a fitted sleeve and a turned-back linen cuff (a scalloped lace cuff from tier VII) */
      const t = d.tier, robe = c.robe, cuff = WITCH84_apron(c, d);
      A.lathe([[0.072, -0.6], [0.076, -0.55], [0.075, -0.42], [0.083, -0.26], [0.092, -0.1], [0.095, 0], ...TOP893], (i) => scl(robe, 0.84 + 0.16 * i / 7), { seg: 10 });
      A.lathe([[0.08, -0.6], [0.105, -0.55], [0.1, -0.5], [0.082, -0.495]], cuff, { seg: 10 });
      if (t >= 6) A.lathe([[0.085, -0.6], [0.125, -0.625], [0.12, -0.64]], t >= 9 ? mixc(WHITE74, d.glow, 0.3) : WHITE74, { seg: 16, dy: (a, y, i) => (i === 2 ? 0.012 * Math.abs(Math.sin(a * 4)) : 0), e: t >= 9 ? 0.3 : 0 });
      if (t >= 2) A.lathe([[0.096, -0.12], [0.098, -0.1]], t >= 4 ? GOLD74 : c.trim, { seg: 10 });   /* a band at the upper arm */
    }
  },
  /* the capotain: a flat brim twice the head's width */
  hat(H, d, rt) {
    const t = d.tier, hc = t >= 8 ? mixc(WITCH84_HAT, d.pal.main, 0.45) : mixc(WITCH84_HAT, d.cloth, t >= 2 ? 0.38 : 0.2), tc = rt ? TIER16[rt].col : t >= 2 ? d.pal.acc : scl(hc, 1.6), linen = t >= 2 ? WHITE74 : LINEN74;
    /* the coif: a white cap round the head, its rolled edge round the face */
    const C = [[0.205, -0.04, 0.95, 0.94], [0.232, 0.06, 1.05, 0.98], [0.24, 0.16, 1.08, 1], [0.24, 0.26, 1.02, 1], [0.232, 0.32, 0.86, 1]], seg = 12, G = [];
    for (const [r, y, g, k] of C) { const row = []; for (let j = 0; j <= seg; j++) { const a = FRONT58 + g + (TAU - 2 * g) * j / seg; row.push([Math.cos(a) * r, y, Math.sin(a) * r * k - 0.01]); } G.push(row); }
    H.grid(G, (i) => scl(linen, 0.9 + 0.1 * i / 4));
    const E = []; for (let i = 0; i < C.length; i++) { const [r, y, g, k] = C[i], a = FRONT58 + g; E.push([Math.cos(a) * r * 1.02, y, Math.sin(a) * r * k * 1.02 - 0.01, 0.022]); }
    for (let i = C.length - 1; i >= 0; i--) { const [r, y, g, k] = C[i], a = FRONT58 - g; E.push([Math.cos(a) * r * 1.02, y, Math.sin(a) * r * k * 1.02 - 0.01, 0.022]); }
    H.tube(E.slice(0, C.length), linen, { seg: 5 }); H.tube(E.slice(C.length), linen, { seg: 5 });   /* the edge, each side of the face */
    if (t >= 4) for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const [r, y, g, k] = C[i], a = FRONT58 + s * g; H.push().t(Math.cos(a) * r * 1.05, y + 0.03, Math.sin(a) * r * k * 1.05).sphere(0.026, linen, { sx: 0.5, sz: 0.5, lat: 2, lon: 5 }).pop(); }   /* a lace edge */
    /* the brim */
    H.push().t(0, 0.31, -0.01);
    H.lathe([[0.22, 0.012], [0.33, 0.004], [0.44, -0.012], [0.47, -0.022], [0.44, -0.03], [0.33, -0.012], [0.22, -0.008]], scl(hc, 0.95), { seg: 18 });
    if (t >= 4) H.lathe([[0.472, -0.028], [0.474, -0.016]], GOLD74, { seg: 18 });   /* gold thread round the brim */
    /* the crown: a frustum with a flat top, taller and narrower as the tiers climb */
    const h = 0.44 + 0.017 * t, rt0 = 0.14 - 0.008 * t;
    H.lathe([[0.25, 0], [0.236, h * 0.3], [0.212, h * 0.6], [0.18 - 0.4 * (0.165 - rt0) * 0.5, h * 0.82], [rt0 + 0.01, h * 0.96], [rt0 * 0.75, h + 0.008], [0, h + 0.014]], (i) => scl(hc, 0.86 + 0.14 * i / 6), { seg: 14 });
    H.lathe([[0.254, 0.004], [0.248, 0.07]], tc, { seg: 14, e: rt ? 0.3 : 0 });   /* the band */
    H.push().t(0, 0.035, 0.254).box(0.075, 0.07, 0.012, t >= 4 ? GOLD74 : [0.6, 0.6, 0.62], { e: t >= 4 ? 0.12 : 0 }).pop();   /* its buckle */
    H.push().t(0, 0.035, 0.258).box(0.045, 0.042, 0.012, tc).pop();
    if (t >= 6) H.push().t(0.2, 0.12, 0.13).rz(-0.6).rx(-0.3).sphere(0.12, mixc(d.pal.acc, WHITE74, 0.3), { sx: 0.2, sz: 0.08, lat: 4, lon: 6 }).pop();   /* a feather in the band */
    if (t >= 9) H.push().t(0, 0.035, 0.27).sphere(0.016, d.glow, { lat: 2, lon: 5, e: 0.6 }).pop();
    H.pop();
  },
  /* the shoulder wrap: a cape all round to the elbows */
  cloak: { pcs: [{ n: 19, m: 7, a0: -2.95, a1: 2.95 }], yk: 4, l: 0.44, fl: 0.4, arms: true, fur: true,
    col(d, base, i, j, sh, out) {
      const t = d.tier, up = j === 0, c = up ? (t >= 6 ? WHITE74 : mixc(base, LINEN74, 0.35)) : base, k = up ? 1 : sh * (i % 2 ? 0.92 : 1);
      out[0] = c[0] * k; out[1] = c[1] * k; out[2] = c[2] * k; out[3] = 0; return out;
    } },
  /* latchet shoes: a low blunt toe */
  shoes(L, d, rt, c) {
    const t = d.tier, lea = t >= 2 ? mixc([0.12, 0.1, 0.1], d.pal.dark, 0.35) : scl(LEATHER58, 1.05), rose = rt ? TIER16[rt].col : t >= 2 ? d.pal.acc : scl(lea, 1.8);
    L.push().t(0, -0.858, 0.03).sphere(0.07, lea, { sx: 0.86, sy: 0.55, sz: 1.4, lat: 4, lon: 8 }).pop();
    L.push().t(0, -0.868, 0.115).sphere(0.062, lea, { sx: 1.0, sy: 0.5, sz: 0.72, lat: 3, lon: 8 }).pop();   /* the blunt toe */
    L.push().t(0, -0.9, 0.05).box(0.11, 0.014, 0.25, scl(lea, 0.6)).pop();   /* the sole */
    L.push().t(0, -0.9, -0.06).box(0.07, 0.035, 0.06, scl(lea, 0.7)).pop();   /* the heel */
    for (const s of [-1, 1]) L.tube([[s * 0.064, -0.86, 0.0, 0.009], [s * 0.04, -0.81, 0.035, 0.009], [s * 0.008, -0.8, 0.05, 0.008]], lea, { seg: 4 });   /* the latchets */
    if (t >= 4) L.push().t(0, -0.81, 0.052).box(0.05, 0.034, 0.01, GOLD74, { e: 0.12 }).pop();   /* a buckle */
    const rr = t >= 6 ? 0.03 : 0.018;
    for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; L.push().t(Math.cos(a) * rr, -0.8 + Math.sin(a) * rr * 0.8, 0.065).sphere(rr * 0.75, rose, { sz: 0.5, lat: 2, lon: 5, e: rt ? 0.25 : 0 }).pop(); }   /* the rosette */
    L.push().t(0, -0.8, 0.072).sphere(rr * 0.6, t >= 9 ? d.glow : scl(rose, 0.8), { lat: 2, lon: 5, e: t >= 9 ? 0.5 : 0 }).pop();
    void c;
  },
  /* the besom, carried head-up */
  staff(b, d, ec) {
    const t = d.tier, bond = t >= 4 ? GOLD74 : t >= 2 ? d.pal.acc : WITCH84_WILLOW, tw = t >= 8 ? mixc(WITCH84_BIRCH, WHITE74, 0.3) : WITCH84_BIRCH, top = 0.6;
    b.tube([[0, -0.79, 0, 0.022], [0.006, -0.4, 0, 0.026], [0.012, 0.0, 0, 0.027], [0.01, 0.35, 0, 0.026], [0.003, top + 0.05, 0, 0.025]], (i) => scl(WITCH84_HAZEL, 0.85 + 0.04 * i), { seg: 7 });
    b.lathe([[0.04, top - 0.02], [0.062, top + 0.04], [0.085, top + 0.18], [0.112, top + 0.36], [0.135, top + 0.52], [0.14, top + 0.58]], (i, j) => scl(tw, (0.8 + 0.2 * i / 5) * (j % 2 ? 0.86 : 1)), { seg: 12, rf: (a, y, i) => 1 + (i >= 2 ? 0.1 * Math.sin(a * 9 + i) : 0), dy: (a, y, i) => (i === 5 ? 0.05 * Math.sin(a * 7) + 0.03 * Math.sin(a * 13) : 0) });
    for (let k = 0; k < 9; k++) { const a = k / 9 * TAU + 0.3, r0 = 0.06 + 0.02 * (k % 3); b.tube([[Math.cos(a) * r0, top + 0.12, Math.sin(a) * r0, 0.006], [Math.cos(a) * (r0 + 0.07), top + 0.45, Math.sin(a) * (r0 + 0.07), 0.005], [Math.cos(a + 0.2) * (r0 + 0.1), top + 0.6 + 0.04 * (k % 2), Math.sin(a + 0.2) * (r0 + 0.1), 0.002]], scl(tw, 0.9), { seg: 3 }); }   /* stray twigs */
    for (const y of [top + 0.02, top + 0.08]) b.lathe([[0.066, y], [0.07, y + 0.012], [0.066, y + 0.024]], bond, { seg: 9, e: t >= 9 ? 0.4 : 0 });   /* the two bonds */
    if (t < 4) for (let k = 0; k < 4; k++) { const a = k / 4 * TAU + 0.6; b.push().t(Math.cos(a) * 0.1, top + 0.5 + 0.04 * (k % 2), Math.sin(a) * 0.1).sphere(0.016, ec, { e: 1, lat: 2, lon: 4 }).pop(); }   /* sparks of the element */
    else {   /* the candle and its flame */
      b.push().t(0, top + 0.4, 0).cyl(7, 0.022, 0.02, 0.24, t >= 8 ? WHITE74 : [0.92, 0.88, 0.74]).pop();
      b.push().t(0, top + 0.64, 0).cyl(6, 0.004, 0.004, 0.02, [0.2, 0.15, 0.1]).pop();
      b.push().t(0, top + 0.69, 0).sphere(0.03, mixc(ec, [1, 0.95, 0.75], 0.25), { sy: 1.6, lat: 3, lon: 6, e: 1 }).pop();
      if (t >= 6) b.push().t(0, top + 0.4, 0).cyl(8, 0.045, 0.03, 0.03, GOLD74, { e: 0.1 }).pop();   /* a gilt drip-pan */
    }
  },
  /* the Artifact: a witch bottle */
  relic(B, c, d) {
    const t = d.tier, P = prof58(c), a = FRONT58 + 0.85, y = 0.68, r = R58(P, y) * 1.03 + 0.05, x = Math.cos(a) * r, z = Math.sin(a) * r * dep58(y);
    const glaze = t >= 4 ? mixc(WITCH84_STONE, [0.45, 0.3, 0.16], 0.4) : WITCH84_STONE;
    B.tube([[Math.cos(a) * R58(P, 0.845) * 1.05, 0.845, Math.sin(a) * R58(P, 0.845) * 1.05 * dep58(0.845), 0.006], [x, y + 0.1, z, 0.006]], [0.35, 0.28, 0.2], { seg: 3 });   /* its cord */
    B.push().t(x, y, z).lathe([[0.02, -0.06], [0.042, -0.045], [0.05, -0.01], [0.042, 0.025], [0.022, 0.05], [0.019, 0.075], [0.022, 0.085]], (i) => scl(glaze, 0.8 + 0.25 * (i % 2)), { seg: 8 }).pop();
    B.tube([[x + 0.0, y + 0.065, z - 0.022, 0.006], [x + 0.0, y + 0.07, z - 0.05, 0.006], [x, y + 0.02, z - 0.05, 0.006], [x, y + 0.01, z - 0.04, 0.006]], glaze, { seg: 3 });   /* the handle */
    B.push().t(x, y + 0.055, z + 0.021).sphere(0.013, scl(glaze, 1.25), { sz: 0.45, lat: 2, lon: 5 }).pop();   /* the bearded mask */
    B.push().t(x, y + 0.04, z + 0.024).sphere(0.009, scl(glaze, 1.15), { sy: 1.4, sz: 0.4, lat: 2, lon: 4 }).pop();
    B.push().t(x, y + 0.09, z).cyl(6, 0.016, 0.014, 0.02, t >= 4 ? GOLD74 : [0.5, 0.4, 0.3]).pop();   /* the stopper */
    if (t >= 2) B.push().t(x, y + 0.115, z).sphere(0.011, d.glow, { lat: 2, lon: 4, e: t >= 9 ? 0.7 : 0.35 }).pop();
  }
});
//# sourceURL=game/4-mages/1360_v83_4_set-witch.js

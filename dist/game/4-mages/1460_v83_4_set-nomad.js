/* ===== 1460_v83_4_set-nomad.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Set: Nomad ===== */
const NOMAD84_INDIGO = [0.13, 0.15, 0.36], NOMAD84_SILVER = [0.8, 0.82, 0.87], NOMAD84_LEATHER = [0.52, 0.3, 0.14], NOMAD84_RED = [0.62, 0.16, 0.1], NOMAD84_GREEN = [0.16, 0.42, 0.24];
function nomad84Veil(d) { const t = d.tier; return t <= 1 ? mixc(mixc(NOMAD84_INDIGO, LINEN74, 0.5), d.cloth, 0.12) : mixc(NOMAD84_INDIGO, d.cloth, t >= 7 ? 0.14 : 0.22); }   /* plain cotton, washed blue; then indigo (glossy at the top) */
function nomad84Silver(t) { return t >= 5 ? mixc(NOMAD84_SILVER, WHITE74, 0.35) : NOMAD84_SILVER; }
set84('nomad', { el: 'water',
  metal: [0.8, 0.82, 0.86],   /* (silver: gold is unlucky in Tuareg dress — the tiers' trims too: gold84) */
  hatFit: 'tuck',   /* (the tagelmust's end goes into the neck of the robe, not over the shoulders: hoodFit893) */
  name: 'Nomad', ref: 'Kel Tamasheq dress: the indigo tagelmust veil-turban, a wide strip-woven outer robe, the takatkat shirt and wide trousers, broad imerkeden sandals, a fringed camel stick and the silver Agadez cross',
  names: { weapon: 'Camel Stick', hat: 'Tagelmust', cloak: 'Outer Robe', robe: 'Takatkat', shoes: 'Imerkeden Sandals', relic: 'Agadez Cross' },
  /* the takatkat: a loose T-shirt to the shin */
  robe: {
    skirt: [[0.37, 0.42], [0.362, 0.5], [0.345, 0.6], [0.318, 0.7], [0.29, 0.78], [0.272, 0.84]], sl: 'bell', leg: 0.42, fold: 0.9,
    paint: [{ a: 0, w: 0.05, y0: 0.42, y1: 0.84, col: 'dark' }],   /* a strip seam down the front */
    x(B, c, d) {
      const t = d.tier, S = nomad84Silver(t), emb = t <= 1 ? scl(c.robe, 0.7) : t >= 5 ? S : c.trim;
      B.lathe([[0.276, 0.82], [0.3, 0.9], [0.306, 1.0], [0.306, 1.1], [0.302, 1.18], [0.288, 1.25], [0.25, 1.315], [0.18, 1.37], [0.1, 1.4]], (i) => scl(c.robe, 0.9 + 0.1 * i / 8), { seg: 16, sz: y => dep58(y) * 1.04, rf: (a, y) => 1 + 0.025 * fold53(a) * clamp((1.25 - y) / 0.4, 0, 1) });   /* the loose shirt over the chest */
      const fz = y => 0.306 * dep58(y) * 1.04;
      B.tube([[0, 1.385, fz(1.37) * 0.62, 0.012], [0, 1.16, fz(1.16) + 0.006, 0.012]], scl(c.robe, 0.35), { seg: 4 });   /* the neck slit */
      for (const s of [-1, 1]) B.tube([[s * 0.028, 1.38, fz(1.37) * 0.62, 0.008], [s * 0.026, 1.16, fz(1.16) + 0.008, 0.008]], emb, { seg: 4, e: t >= 9 ? 0.4 : 0 });   /* embroidered edges */
      if (t >= 3) for (let k = 0; k < 4; k++) B.push().t(0, 1.16 - k * 0.03, fz(1.16) + 0.008).sphere(0.009 + 0.002 * (k === 0), emb, { lat: 2, lon: 4 }).pop();
      if (t >= 5) {   /* a leather amulet case (tcherot) on a cord over the right shoulder */
        const cord = [[-0.16, 1.37, 0.06, 0.006], [-0.2, 1.3, 0.14, 0.006], [-0.17, 1.12, fz(1.12) + 0.01, 0.006], [-0.12, 1.02, fz(1.02) + 0.012, 0.006]];
        B.tube(cord, [0.12, 0.1, 0.09], { seg: 3 });
        B.push().t(-0.12, 0.98, fz(1.0) + 0.022).rz(0.15).box(0.07, 0.065, 0.02, NOMAD84_LEATHER).t(0, 0.012, 0.011).box(0.05, 0.04, 0.004, t >= 7 ? S : NOMAD84_RED, { e: t >= 9 ? 0.3 : 0 }).pop();
      }
    },
    /* the takatkat's wide sleeve, to the wrist */
    arm(A, c, d) {
      const t = d.tier, col = c.robe;
      A.lathe([[0.152, -0.6], [0.15, -0.5], [0.142, -0.32], [0.128, -0.14], [0.112, -0.02], ...TOP893], (i) => scl(col, 0.82 + 0.18 * i / 6), { seg: 10, rf: (a) => 1 + 0.05 * Math.sin(a * 5) });
      bellMouth893(A, 0.15, -0.598, scl(col, 0.45), scl(col, 0.6));   /* the opening (open and lined, the arm in it) */
      if (t >= 2) A.lathe([[0.156, -0.6], [0.155, -0.565]], t >= 5 ? nomad84Silver(t) : c.trim, { seg: 10, e: t >= 9 ? 0.35 : 0 });   /* a band at the wrist */
    }
  },
  /* the tagelmust: one cloth wound round the head as a turban and across the face as a veil */
  hatStyle: 'hood',
  hat(H, d, rt) {
    const t = d.tier, v = nomad84Veil(d), S = nomad84Silver(t), tc = rt ? TIER16[rt].col : (t >= 2 ? scl(d.pal.acc, 0.8) : scl(v, 1.5));
    const sh = (i, n) => scl(v, 0.82 + 0.18 * i / n);
    /* the veil: from the neck (tucked into the robe) up to the eye slit at the front; the slit closes at the temples */
    const prof = [[0.205, -0.25, 0.165, -0.115], [0.242, -0.17, 0.16, -0.105], [0.25, -0.12, 0.155, -0.085], [0.24, -0.055, 0.165, -0.045], [0.23, 0.0, 0.19, 0.0], [0.238, 0.06, 0.222, 0.06], [0.252, 0.12, 0.245, 0.13], [0.258, 0.172, 0.256, 0.31]];   /* [r, y] in front, [r, y] behind */
    const N = 16, rows = [];
    for (let i = 0; i < prof.length; i++) {
      const [rf, yf, rb, yb] = prof[i], row = [];
      for (let j = 0; j <= N; j++) {
        const a = FRONT58 + Math.PI + j / N * TAU, off = Math.abs(Math.atan2(Math.sin(a - FRONT58), Math.cos(a - FRONT58)));
        const w = i === prof.length - 1 ? clamp((1.15 - off) / 0.55, 0, 1) : clamp((1.9 - off) / 0.8, 0, 1);   /* the slit (narrow), the loose front (wide) */
        const r = (rb + (rf - rb) * w) * (1 + 0.035 * Math.sin(a * 3 + i * 1.3) * (i < 5 ? 1 : 0.4)), y = yb + (yf - yb) * w;   /* (loose folds) */
        row.push([Math.cos(a) * r, y + (i < 3 ? 0.02 * Math.sin(a * 2 + i) : 0), Math.sin(a) * r * (i <= 1 ? 0.88 : 1.02)]);
      }
      rows.push(row);
    }
    H.grid(rows, (i) => sh(i, prof.length - 1), { wrap: true });
    H.lathe([[0.252, 0.16], [0.266, 0.17], [0.256, 0.184]], scl(v, 0.84), { seg: 12, a0: FRONT58 - 1.3, a1: FRONT58 + 1.3 });   /* the folded edge under the eyes */
    for (const [ri, tl, dy] of [[3, -0.03, 0.0], [4, 0.035, 0.035], [6, -0.03, -0.012]]) {   /* the turns of the veil, crossing (on its surface) */
      const [rf, yf, rb, yb] = prof[ri], path = [];
      for (let j = 0; j <= N; j++) {
        const a = FRONT58 + Math.PI + j / N * TAU, off = Math.abs(Math.atan2(Math.sin(a - FRONT58), Math.cos(a - FRONT58))), w = clamp((1.9 - off) / 0.8, 0, 1);
        const r = (rb + (rf - rb) * w) * (1 + 0.035 * Math.sin(a * 3 + ri * 1.3) * (ri < 5 ? 1 : 0.4)) + 0.008;
        path.push([Math.cos(a) * r, yb + (yf - yb) * w + dy + tl * Math.cos(a), Math.sin(a) * r * 1.02, 0.016]);
      }
      H.tube(path, (i) => scl(v, i % 2 ? 0.8 : 0.9), { seg: 4 });
    }
    /* the turban: a cap wound in crossing turns */
    H.lathe([[0.256, 0.26], [0.272, 0.3], [0.274, 0.38], [0.254, 0.45], [0.205, 0.51], [0.12, 0.55], [0, 0.566]], (i) => sh(4 + i * 0.3, 6), { seg: 16 });
    const turn = (y, R, r, tilt, col) => { const pr = []; for (let k = 0; k <= 6; k++) { const q = k / 6 * TAU; pr.push([R + Math.cos(q) * r, y + Math.sin(q) * r * 0.72]); } H.lathe(pr, col, { seg: 16, dy: (a) => tilt * Math.cos(a) }); };
    turn(0.298, 0.268, 0.05, 0.035, sh(4, 6)); turn(0.368, 0.27, 0.052, -0.04, sh(5, 6)); turn(0.44, 0.236, 0.05, 0.03, sh(6, 6));
    H.lathe([[0.31, 0.403], [0.312, 0.413]], tc, { seg: 16, e: rt ? 0.3 : 0, dy: (a) => -0.008 * Math.cos(a) });   /* a band between the turns: the rarity of the hat you found */
    if (t >= 7) for (const [y, tl] of [[0.298, 0.035], [0.368, -0.04]]) H.lathe([[0.316, y - 0.005], [0.318, y + 0.005]], mixc(v, WHITE74, 0.35), { seg: 16, a0: FRONT58 - 1.0, a1: FRONT58 + 0.4, dy: (a) => tl * Math.cos(a) });   /* glossy indigo */
    if (t >= 5) {   /* the terut: a stamped silver plaque at the front */
      H.push().t(0, 0.335, 0.312).rx(-0.12);
      H.box(0.075, 0.075, 0.012, S, { e: t >= 9 ? 0.45 : 0.08 });
      for (const [x, y] of [[-0.02, 0.02], [0.02, 0.02], [0, 0.04], [-0.02, 0.055], [0.02, 0.055]]) H.push().t(x, y, 0.008).sphere(0.006, scl(S, 0.7), { lat: 2, lon: 4 }).pop();
      H.pop();
    }
  },
  /* the outer robe: one wide sheet over the shoulders, a front and a back, open at the sides, to the shin */
  cloak: {
    pcs: [{ n: 13, m: 7, a0: -1.42, a1: 1.42, back: true }, { n: 13, m: 7, a0: Math.PI - 1.42, a1: Math.PI + 1.42 }], l: 1.12, fl: 1.15, arms: true, pleat: 0.03,
    col(d, base, i, j, sh, out, S) {   /* narrow woven strips sewn edge to edge; grand: silver embroidery round the neck */
      const t = d.tier; let c = scl(base, i % 2 ? 0.92 : 1);
      if (t >= 7 && j === 0) c = mixc(base, nomad84Silver(t), 0.5);   /* (silver thread, one plain band: no checks) */
      out[0] = c[0] * sh; out[1] = c[1] * sh; out[2] = c[2] * sh; out[3] = 0; return out;
    }
  },
  /* imerkeden: a broad rounded sole wider than the foot, a toe loop and crossed straps; the wide trousers gathered above */
  shoes(L, d, rt, c) {
    const t = d.tier, skin = c ? c.skin : [0.9, 0.75, 0.6], pants = c ? pants58(c) : [0.16, 0.15, 0.2], lea = t >= 7 ? NOMAD84_RED : t >= 2 ? mixc(NOMAD84_LEATHER, d.cloth, 0.15) : [0.58, 0.42, 0.26];
    const tc = rt ? TIER16[rt].col : scl(lea, 0.7), S = nomad84Silver(t);
    L.lathe([[0.118, -0.62], [0.124, -0.7], [0.118, -0.74], [0.09, -0.77], [0.07, -0.79]], (i) => scl(pants, 0.92 + 0.08 * i / 4), { seg: 10, rf: (a, y) => 1 + (y < -0.72 ? 0.12 * Math.sin(a * 6) : 0.03 * Math.sin(a * 4)) });   /* the trousers, gathered at the ankle */
    L.lathe([[0.11, -0.45], [0.116, -0.52], [0.118, -0.62]], pants, { seg: 10 });
    const se = (a) => { const ca = Math.abs(Math.cos(a)) / 0.082, sa = Math.abs(Math.sin(a)) / 0.165; return Math.pow(Math.pow(ca, 4) + Math.pow(sa, 4), -0.25); };   /* a rounded rectangle */
    L.push().t(0, 0, 0.045).lathe([[0, -0.9], [1, -0.9], [1, -0.878], [0, -0.878]], (i) => i === 2 ? scl(lea, 1.08) : scl(lea, 0.7), { seg: 16, rf: (a) => se(a) }).pop();   /* the sole */
    L.push().t(0, 0, 0.045).lathe([[1.0, -0.877], [1.0, -0.874]], scl(lea, 1.15), { seg: 16, rf: (a) => se(a) * 0.97 }).pop();   /* its rim */
    L.push().t(0, -0.85, 0.05).sphere(0.07, skin, { sx: 0.86, sy: 0.55, sz: 1.5, lat: 4, lon: 8 }).pop();   /* the bare foot */
    L.tube([[0, -0.868, 0.15, 0.012], [0, -0.835, 0.13, 0.012], [0, -0.82, 0.1, 0.011]], lea, { seg: 4 });   /* the toe loop */
    for (const s of [-1, 1]) L.tube([[s * 0.075, -0.875, -0.02, 0.011], [s * 0.04, -0.81, 0.06, 0.012], [-s * 0.02, -0.79, 0.1, 0.012]], rt ? tc : scl(lea, 0.92), { seg: 4, e: rt ? 0.25 : 0 });   /* crossed straps: the rarity of the boots you found */
    if (t >= 4) L.push().t(0, -0.79, 0.1).sphere(0.017, t >= 5 ? S : d.pal.acc, { lat: 2, lon: 5, e: t >= 9 ? 0.4 : 0 }).pop();   /* a boss where they cross */
    if (t >= 7) for (let k = 0; k < 6; k++) L.push().t(Math.sin(k) * 0.07, -0.876, 0.045 + Math.cos(k) * 0.13).sphere(0.009, NOMAD84_GREEN, { lat: 2, lon: 4 }).pop();   /* stitched decoration on the sole */
  },
  /* the camel stick: thin, three leather sleeves with fringes, a silver cap holding the element's light */
  staff(b, d, ec) {
    const t = d.tier, wood = t >= 8 ? [0.6, 0.46, 0.3] : [0.42, 0.3, 0.18], S = nomad84Silver(t), lea = [NOMAD84_RED, NOMAD84_GREEN, [0.8, 0.62, 0.22]];
    b.tube([[0, -0.79, 0, 0.017], [0, 0.2, 0, 0.019], [0.006, 0.66, 0, 0.018], [0.03, 0.78, 0, 0.017], [0.075, 0.82, 0, 0.016], [0.105, 0.8, 0, 0.015]], (i) => scl(wood, 0.85 + 0.03 * i), { seg: 6 });   /* the stick, its top bent over */
    for (let k = 0; k < 3; k++) {
      const y = -0.36 + k * 0.4, col = t <= 1 ? [0.5, 0.36, 0.22] : lea[k];
      b.lathe([[0.026, y], [0.03, y + 0.02], [0.03, y + 0.1], [0.026, y + 0.12]], col, { seg: 7 });   /* a leather sleeve */
      for (let f = 0; f < 7; f++) { const a = f / 7 * TAU; b.tube([[Math.cos(a) * 0.026, y, Math.sin(a) * 0.026, 0.005], [Math.cos(a) * 0.05, y - 0.1, Math.sin(a) * 0.05, 0.003]], scl(col, 0.85), { seg: 3 }); }   /* its fringe */
      if (t >= 5) for (const yy of [y + 0.035, y + 0.085]) b.lathe([[0.032, yy], [0.032, yy + 0.008]], S, { seg: 7 });   /* silver wire */
    }
    b.push().t(0.105, 0.8, 0).sphere(0.03, S, { lat: 3, lon: 6, e: t >= 9 ? 0.4 : 0.05 }).pop();   /* a silver cap */
    b.push().t(0.105, 0.84, 0).sphere(0.034, ec, { e: 1, lat: 3, lon: 6 }).pop();                   /* the element's light, set in it */
    if (t >= 7) b.tube([[0.02, 0.72, 0, 0.006], [0.05, 0.58, 0.02, 0.006], [0.03, 0.46, 0.03, 0.006], [0.0, 0.52, 0.02, 0.006]], NOMAD84_RED, { seg: 3 });   /* a tooled leather strap */
  },
  /* the Artifact: a silver Agadez cross on a black cord */
  relic(B, c, d) {
    const t = d.tier, S = nomad84Silver(t), fz = y => 0.306 * dep58(y) * 1.04 + 0.012;
    const R = []; for (let i = 0; i <= 14; i++) { const a = Math.PI * (0.12 + 0.76 * i / 14), y = 1.37 - Math.sin(a) * 0.2; R.push([Math.cos(a) * 0.19, y, Math.max(fz(y), Math.sin(a) * 0.16), 0.006]); }
    B.tube(R, [0.08, 0.07, 0.07], { seg: 3 });
    B.push().t(0, 1.1, fz(1.1) + 0.006);
    B.push().t(0, 0.075, 0).rx(Math.PI / 2).lathe([[0.022, -0.006], [0.03, 0], [0.022, 0.006]], S, { seg: 8 }).pop();   /* the loop */
    B.push().s(1, 1, 0.3).sphere(0.034, S, { sx: 0.85, sy: 1.45, lat: 3, lon: 6, e: t >= 9 ? 0.4 : 0.06 }).pop();      /* the body, a lozenge */
    for (const s of [-1, 1]) B.push().t(s * 0.022, 0.03, 0).rz(-s * Math.PI / 2).s(1, 1, 0.4).cyl(4, 0.013, 0.004, 0.035, S).pop();   /* the arms */
    B.push().t(0, -0.005, 0.008).sphere(0.009, t >= 7 ? mixc(d.glow, WHITE74, 0.2) : scl(S, 0.6), { lat: 2, lon: 4, e: t >= 7 ? 0.5 : 0 }).pop();
    B.pop();
  }
});
//# sourceURL=game/4-mages/1460_v83_4_set-nomad.js

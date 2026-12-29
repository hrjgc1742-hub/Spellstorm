/* ===== 1430_v83_4_set-oracle.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Set: Oracle (setsC) ===== */
(function () {
  const LAUREL = [0.25, 0.42, 0.2], LAUREL2 = [0.19, 0.34, 0.15], TWIG = [0.42, 0.32, 0.2], OLIVE = [0.52, 0.45, 0.33], BRONZE = [0.68, 0.48, 0.26];
  const PURPLE = [0.45, 0.16, 0.42], STONE = [0.88, 0.86, 0.8], HEM = 0.02;
  /* the chiton is linen, paler than the wool himation (the element's cloth) over it */
  const CHI = (c, d) => { const t = d.tier, P = d.pal; return t <= 1 ? mixc(c.robe, LINEN74, 0.6) : t >= 8 ? mixc(P.main, WHITE74, 0.45) : mixc(LINEN74, P.main, 0.2); };
  const full = (y0, y1, col) => [{ a: 0, w: Math.PI, y0, y1, col }];   /* a colour all round the skirt */
  const pleats = []; for (const k of [1, 3, 5, 7]) for (const s of [-1, 1]) pleats.push({ a: s * k * Math.PI / 8, w: Math.PI / 16, y0: HEM + 0.19, y1: 1.27, col: (c, d) => scl(CHI(c, d), 0.8) });
  set84('oracle', { el: 'light',
    name: 'Oracle', ref: 'The Pythia of Delphi: the Kodros Painter\'s cup (Berlin F 2538), the Ionic chiton and himation (Met), Proclus\' kopo, the omphalos',
    names: { weapon: 'Kopo Staff', hat: 'Laurel Wreath', cloak: 'Himation', robe: 'Chiton', shoes: 'Sandals', relic: 'Omphalos' },
    /* the Ionic chiton: a column of fine pleats to the floor, belted with an overfold (kolpos), sleeves buttoned to the elbow */
    robe: {
      skirt: [[0.36, HEM], [0.358, 0.1], [0.346, 0.3], [0.33, 0.45], [0.31, 0.6], [0.288, 0.72], [0.27, 0.8], [0.26, 0.845]], sl: 'fit', leg: 0.3, fold: 1.25,
      paint: [...full(-1, 2, CHI), ...pleats],
      x(B, c, d) {
        const t = d.tier, cl = CHI(c, d), bord = t >= 4 ? GOLD74 : t >= 2 ? c.trim : scl(cl, 0.8);
        B.lathe([[0.272, 0.808], [0.288, 0.814], [0.297, 0.835], [0.291, 0.86], [0.27, 0.886]], (i) => scl(cl, 0.9 + 0.04 * i), { seg: 16, sz: dep58, rf: (a) => 1 + 0.03 * Math.sin(a * 13) });   /* the overfold */
        if (t >= 2) B.lathe([[0.29, 0.812], [0.292, 0.822]], bord, { seg: 16, sz: dep58, rf: (a) => 1 + 0.03 * Math.sin(a * 13) });
        B.lathe([[0.262, 0.884], [0.265, 0.9]], t >= 4 ? GOLD74 : scl(cl, 0.62), { seg: 16, sz: dep58 });   /* the belt */
        B.lathe([[0.222, 1.338], [0.2, 1.362], [0.178, 1.381]], scl(cl, 1.04), { seg: 14, sz: () => 0.64, rf: (a) => 1 + 0.03 * Math.sin(a * 11) });   /* the neckline, gathered */
        if (t >= 2) B.lathe([[0.18, 1.378], [0.173, 1.388]], bord, { seg: 14, sz: () => 0.64, e: t >= 9 ? 0.35 : 0 });
      },
      arm(A, c, d) {   /* the loose sleeve to the elbow, buttoned; the forearm bare */
        const t = d.tier, cl = CHI(c, d), top = [...TOP893], btn = t >= 4 ? GOLD74 : t >= 2 ? mixc(d.pal.metal, [1, 1, 1], 0.2) : [0.84, 0.8, 0.7];
        A.lathe([[0.128, -0.335], [0.134, -0.27], [0.13, -0.16], [0.114, -0.05], [0.098, 0.02]].concat(top), (i) => scl(cl, 0.86 + 0.14 * i / 6), { seg: 10, rf: (a) => 1 + 0.04 * Math.sin(a * 6) });
        A.lathe([[0.13, -0.348], [0.135, -0.328]], t >= 2 ? (t >= 4 ? GOLD74 : c.trim) : scl(cl, 0.78), { seg: 10 });
        A.lathe([[0.05, -0.64], [0.055, -0.55], [0.062, -0.42], [0.068, -0.33]], c.skin, { seg: 8 });
        for (let k = 0; k < 4; k++) A.push().t(0, -0.035 - k * 0.075, 0.118 + 0.004 * k).sphere(0.017, btn, { lat: 2, lon: 5, e: t >= 9 ? 0.4 : 0 }).pop();
        if (t >= 6) A.lathe([[0.058, -0.585], [0.059, -0.56]], GOLD74, { seg: 8 });   /* a gold bracelet */
      }
    },
    /* a laurel wreath, two branches meeting at the brow, its fillet's ends hanging behind; a short veil at the back */
    hat(H, d, rt) {
      const t = d.tier, gold = t >= 4, lf = gold ? GOLD74 : LAUREL, lf2 = gold ? scl(GOLD74, 0.8) : LAUREL2, rib = rt ? TIER16[rt].col : (t >= 2 ? mixc(PURPLE, d.pal.main, 0.3) : WHITE74);
      const veil = t >= 2 ? mixc(WHITE74, d.pal.acc, 0.12) : LINEN74, cy = 0.3, Rw = 0.226, tilt = (a) => -0.03 * (1 - Math.sin(a)) / 2;
      const vy = (j, y) => y - (y < 0.25 ? 0.07 * Math.cos((j / 8 - 0.5) * Math.PI) * (0.25 - y) / 0.31 : 0);   /* (the hem longer at the middle of the back) */
      const rows = []; for (const [y, r] of [[0.29, 0.221], [0.2, 0.244], [0.1, 0.254], [0.01, 0.262], [-0.06, 0.27]]) { const row = []; for (let j = 0; j <= 8; j++) { const a = FRONT58 + Math.PI - 1.08 + 2.16 * j / 8; row.push([Math.cos(a) * r, vy(j, y), Math.sin(a) * r]); } rows.push(row); }
      H.grid(rows, (i) => scl(veil, 0.94 - 0.03 * i));
      if (t >= 2) { const E = []; for (let j = 0; j <= 8; j++) { const a = FRONT58 + Math.PI - 1.08 + 2.16 * j / 8; E.push([Math.cos(a) * 0.272, vy(j, -0.055), Math.sin(a) * 0.272, 0.008]); } H.tube(E, t >= 6 ? GOLD74 : d.pal.acc, { seg: 3 }); }   /* the veil's border */
      const ring = []; for (let k = 0; k <= 16; k++) { const a = k / 16 * TAU; ring.push([Math.cos(a) * Rw, cy + tilt(a), Math.sin(a) * Rw, 0.009]); }
      H.tube(ring, gold ? scl(GOLD74, 0.75) : TWIG, { seg: 3 });
      for (const s of [-1, 1]) for (let k = 0; k < 12; k++) {   /* the leaves, pointing to the front */
        const u = (k + 0.5) / 12, a = FRONT58 + s * (Math.PI - 0.2 - (Math.PI - 0.36) * u), ca = Math.cos(a), sa = Math.sin(a), up = k % 2 ? 1 : -1, y = cy + tilt(a), L = 0.1;
        const tx = s * sa, tz = -s * ca, r0 = Rw + 0.004, r1 = Rw + 0.016;
        H.tube([[ca * r0, y, sa * r0, 0.003], [ca * r1 + tx * L * 0.45, y + up * 0.014, sa * r1 + tz * L * 0.45, 0.017], [ca * (r0 + 0.006) + tx * L, y + up * 0.03, sa * (r0 + 0.006) + tz * L, 0.002]], k % 2 ? lf : lf2, { seg: 4, e: t >= 9 ? 0.2 : (gold ? 0.08 : 0) });
      }
      if (t >= 6) for (const s of [-1, 1]) for (const k of [3, 7]) { const a = FRONT58 + s * (Math.PI - 0.2 - (Math.PI - 0.36) * k / 12); H.push().t(Math.cos(a) * (Rw + 0.02), cy + tilt(a) - 0.012, Math.sin(a) * (Rw + 0.02)).sphere(0.013, t >= 9 ? d.glow : [0.25, 0.2, 0.3], { lat: 2, lon: 4, e: t >= 9 ? 0.5 : 0 }).pop(); }   /* berries */
      for (const sx of [-1, 1]) {   /* the fillet's two ends behind: the rarity of the hat you found */
        const P = []; for (let i = 0; i <= 4; i++) { const u = i / 4; P.push([sx * (0.03 + 0.06 * u), cy - 0.03 - 0.36 * u, -Rw - 0.035 - 0.05 * u - 0.02 * Math.sin(u * Math.PI)]); }
        for (let i = 0; i < 4; i++) { const [x0, y0, z0] = P[i], [x1, y1, z1] = P[i + 1], w = 0.022; H.quad([x0 - w, y0, z0], [x0 + w, y0, z0], [x1 + w, y1, z1], [x1 - w, y1, z1], rib, rt ? 0.3 : 0); }
      }
    },
    /* the himation: one sheet over the left shoulder, round the back, falling to the knee; grand: a woven meander border */
    cloak: { pcs: [{ n: 15, m: 8, a0: -1.4, a1: Math.PI + 0.95 }], yk: 2, sash: { lo: 1.02, hi: 1.425, fr: 0.96 }, l: 0.98, fl: 0.32, arms: true,   /* (over the left shoulder, round the back, under the right arm: sashTop893) */
      col(d, base, i, j, sh, out, S) {
        const t = d.tier, m = S.pcs[0].m; let c = base, e = 0;
        if (t >= 4 && j === m - 2) c = i % 2 ? GOLD74 : mixc(base, d.pal.dark, 0.55);   /* the woven border, a key of gold */
        else if (t >= 2 && j === m - 2) c = mixc(base, d.pal.acc, 0.45);   /* (a plain coloured border before it) */
        if (t >= 9 && j === m - 2 && i % 2) e = 0.35;
        out[0] = c[0] * sh; out[1] = c[1] * sh; out[2] = c[2] * sh; out[3] = e; return out;
      } },
    /* sandals: a leather sole, a toe post, straps up to two ties at the ankle */
    shoes(L, d, rt, c) {
      const t = d.tier, skin = c ? c.skin : [0.9, 0.75, 0.6], strap = t >= 4 ? GOLD74 : t >= 2 ? mixc(LEATHER58, d.pal.main, 0.35) : scl(LEATHER58, 1.25), tie = rt ? TIER16[rt].col : strap;
      L.push().t(0, -0.9, 0.05).box(0.12, 0.022, 0.25, [0.42, 0.3, 0.18]).pop();
      L.push().t(0, -0.858, 0.05).sphere(0.07, skin, { sx: 0.85, sy: 0.55, sz: 1.5, lat: 4, lon: 8 }).pop();
      L.lathe([[0.062, -0.866], [0.067, -0.8], [0.068, -0.72]], skin, { seg: 8 });
      for (const sx of [-1, 1]) L.tube([[0, -0.872, 0.13, 0.008], [sx * 0.035, -0.85, 0.09, 0.008], [sx * 0.062, -0.835, 0.03, 0.008], [sx * 0.066, -0.825, -0.01, 0.008]], strap, { seg: 4, e: t >= 4 ? 0.1 : 0 });
      L.push().t(0, -0.89, 0.13).cyl(4, 0.008, 0.008, 0.03, strap).pop();   /* the toe post */
      for (const y of [-0.825, -0.785]) L.lathe([[0.069, y], [0.07, y + 0.014]], tie, { seg: 9, e: rt ? 0.3 : (t >= 9 ? 0.35 : 0) });   /* the ties at the ankle */
    },
    /* the kopo: an olive pole, a purple ribbon wound round it, laurel up to a bronze globe from which small globes hang */
    staff(b, d, ec) {
      const t = d.tier, top = 0.9, br = t >= 4 ? GOLD74 : BRONZE, rib = t >= 2 ? mixc(PURPLE, d.pal.main, 0.3) : WHITE74, lf = t >= 6 ? mixc(LAUREL, GOLD74, 0.5) : LAUREL;
      b.lathe([[0.03, -0.79], [0.034, -0.6], [0.032, 0], [0.029, 0.5], [0.026, top]], (i) => scl(OLIVE, 0.85 + 0.15 * i / 4), { seg: 7, rf: (a, y) => 1 + 0.1 * Math.sin(y * 11 + a * 2) });
      const W = []; for (let i = 0; i <= 18; i++) { const u = i / 18, a = u * TAU * 3; W.push([Math.cos(a) * 0.037, 0.08 + 0.3 * u, Math.sin(a) * 0.037, 0.011]); }
      b.tube(W, rib, { seg: 3 });
      for (const sx of [-1, 1]) b.tube([[0.03 * sx, 0.39, 0.02, 0.008], [0.05 * sx, 0.3, 0.03, 0.008], [0.055 * sx, 0.2, 0.035, 0.006]], rib, { seg: 3 });   /* its ends */
      b.push().t(0, 0.47, 0).sphere(0.05, t >= 4 ? mixc(br, [0.9, 0.9, 0.95], 0.5) : br, { lat: 4, lon: 8 }).pop();   /* the middle globe */
      for (let k = 0; k < 8; k++) for (const s of [-1, 1]) {   /* laurel leaves in pairs, spiralling up */
        const y = 0.54 + k * 0.045, a = k * 2.2 + s * 0.6, ca = Math.cos(a), sa = Math.sin(a);
        b.tube([[ca * 0.025, y, sa * 0.025, 0.003], [ca * 0.06, y + 0.03, sa * 0.06, 0.013], [ca * 0.085, y + 0.07, sa * 0.085, 0.002]], k % 2 ? lf : scl(lf, 0.82), { seg: 4 });
      }
      b.lathe([[0.026, top - 0.01], [0.042, top + 0.02], [0.03, top + 0.03]], br, { seg: 8 });
      b.push().t(0, top + 0.09, 0).sphere(0.075, br, { lat: 5, lon: 9, e: t >= 4 ? 0.12 : 0 }).pop();   /* the great globe (the Sun) */
      for (let k = 0; k < 6; k++) {   /* the small globes hanging from it (the stars): the element's light */
        const a = k / 6 * TAU + 0.3, x = Math.cos(a), z = Math.sin(a), yb = top - 0.03 - 0.025 * (k % 2);
        b.tube([[x * 0.055, top + 0.065, z * 0.055, 0.0035], [x * 0.074, yb + 0.02, z * 0.074, 0.0035]], br, { seg: 3 });
        b.push().t(x * 0.074, yb, z * 0.074).sphere(0.022, ec, { e: 1, lat: 2, lon: 5 }).pop();
      }
      if (t >= 6) {   /* grand: a small bronze tripod on the globe */
        for (let k = 0; k < 3; k++) { const a = k / 3 * TAU; b.tube([[Math.cos(a) * 0.022, top + 0.16, Math.sin(a) * 0.022, 0.006], [Math.cos(a) * 0.04, top + 0.24, Math.sin(a) * 0.04, 0.006]], br, { seg: 3 }); }
        b.lathe([[0.03, top + 0.235], [0.05, top + 0.26], [0.052, top + 0.27]], br, { seg: 9, e: t >= 9 ? 0.3 : 0.1 });
      }
    },
    /* the Artifact: the omphalos, an egg of white stone in its net of fillets, on a cord */
    relic(B, c, d) {
      const P = prof58(c), y0 = 1.22, z0 = R58(P, y0) * dep58(y0) + 0.045, net = d.tier >= 4 ? GOLD74 : [0.6, 0.5, 0.38], fz = y => R58(P, y) * dep58(y);
      for (const sx of [-1, 1]) B.tube([[sx * 0.085, 1.37, 0.1, 0.0045], [sx * 0.075, 1.33, fz(1.33) + 0.01, 0.0045], [sx * 0.03, 1.27, fz(1.27) + 0.02, 0.0045], [0, y0 + 0.05, z0 - 0.01, 0.0045]], net, { seg: 3 });
      B.push().t(0, y0, z0).sphere(0.036, STONE, { sy: 1.3, lat: 5, lon: 8 }).pop();
      for (const s of [-1, 1]) for (const o of [0, Math.PI]) {
        const H = []; for (let v = 0; v <= 6; v++) { const u = v / 6, y = y0 - 0.044 + 0.088 * u, rr = 0.0375 * Math.sqrt(Math.max(0, 1 - ((y - y0) / 0.047) ** 2)) + 0.002, a = o + s * (u - 0.5) * 2.4 + FRONT58; H.push([Math.cos(a) * rr, y, z0 + Math.sin(a) * rr, 0.0035]); }
        B.tube(H, net, { seg: 3 });
      }
      B.push().t(0, y0 + 0.05, z0).sphere(0.008, c.orb, { e: 0.7, lat: 2, lon: 4 }).pop();
    }
  });
})();
//# sourceURL=game/4-mages/1430_v83_4_set-oracle.js

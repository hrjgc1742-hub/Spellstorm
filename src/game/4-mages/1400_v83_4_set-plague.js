/* ===== 1400_v83_4_set-plague.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Set: Plague Doctor (setsC) ===== */
(function () {
  const WAX = [0.2, 0.17, 0.14], LEA = [0.15, 0.12, 0.1], TAN = [0.44, 0.32, 0.2], EBONY = [0.14, 0.11, 0.09];
  const GLASS = [0.6, 0.7, 0.68], BRASS = [0.74, 0.56, 0.28], IRON = [0.42, 0.41, 0.4], SILVER = [0.8, 0.8, 0.82], HEM = 0.08;
  const gown = (d) => { const t = d.tier; return t === 0 ? WAX : t === 1 ? [0.27, 0.23, 0.19] : mixc(WAX, mixc(d.pal.dark, d.pal.main, 0.12), t >= 6 ? 0.6 : 0.5); };
  const fitM = (d) => d.tier >= 4 ? GOLD74 : d.tier >= 2 ? BRASS : IRON;   /* buttons, buckles, rims and the ferrule */
  const glove = (d) => d.tier >= 2 ? mixc(LEA, d.pal.dark, 0.3) : scl(LEA, 1.2);
  const full = (y0, y1, col) => [{ a: 0, w: Math.PI, y0, y1, col }];   /* a colour all round the skirt */
  const G = (c, d) => gown(d);
  const panels = []; for (const k of [1, 3, 5, 7]) for (const s of [-1, 1]) panels.push({ a: s * k * Math.PI / 8, w: Math.PI / 16, y0: HEM + 0.19, y1: 1.3, col: (c, d) => d.tier >= 6 ? scl(gown(d), 1.25) : gown(d) });
  set84('plague', { el: 'water',
    name: 'Plague Doctor', ref: 'De Lorme\'s waxed gown (Paris 1619), Fürst\'s "Doctor Schnabel von Rom" (1656), the beak mask in the DHM Berlin, a pointer cane',
    names: { weapon: 'Pointer Cane', hat: 'Beak Mask', cloak: 'Waxed Shoulder Wrap', robe: 'Waxed Gown', shoes: 'Leather Boots', relic: 'Pomander' },
    /* one dark column from the chin to the ankle, narrow sleeves and leather gauntlets */
    robe: {
      skirt: [[0.4, HEM], [0.396, 0.15], [0.376, 0.3], [0.352, 0.45], [0.322, 0.6], [0.292, 0.73], [0.271, 0.8], [0.258, 0.845]], sl: 'fit', leg: 0.32, fold: 0.5,
      paint: [...full(-1, 2, G), ...panels],   /* grand: leather panels with a wax sheen */
      x(B, c, d) {
        const t = d.tier, P = prof58(c), g = gown(d), M = fitM(d), fz = y => R58(P, y) * dep58(y);
        B.lathe([[0.17, 1.32], [0.16, 1.39], [0.153, 1.45]], scl(g, 0.92), { seg: 12, sz: () => 0.88 });   /* a high round collar */
        B.lathe([[0.155, 1.445], [0.151, 1.462]], t >= 2 ? c.trim : scl(g, 0.75), { seg: 12, sz: () => 0.88 });
        for (let i = 0; i < 6; i++) { const y = 1.29 - i * 0.082, x = -0.07; B.push().t(x, y, Math.sqrt(Math.max(0, fz(y) * fz(y) - x * x * 0.4)) + 0.008).sphere(0.017, t >= 2 ? M : scl(g, 0.6), { lat: 2, lon: 5, e: t >= 9 ? 0.4 : 0 }).pop(); }   /* the closure */
        const S = []; for (let i = 0; i <= 8; i++) { const y = 1.31 - i * 0.06; S.push([-0.046, y, Math.sqrt(Math.max(0, fz(y) * fz(y) - 0.0009)) + 0.002, 0.006]); }
        B.tube(S, scl(g, 0.62), { seg: 4 });   /* its seam */
      },
      arm(A, c, d) {
        const t = d.tier, g = gown(d), gl = glove(d), top = [...TOP893];
        A.lathe([[0.076, -0.6], [0.079, -0.5], [0.082, -0.36], [0.088, -0.2], [0.092, -0.05], [0.09, 0.02]].concat(top), (i) => scl(g, 0.9 + 0.1 * i / 7), { seg: 10 });
        A.lathe([[0.078, -0.655], [0.088, -0.6], [0.118, -0.49], [0.125, -0.462], [0.1, -0.456]], gl, { seg: 10 });   /* the gauntlet: a stiff leather cone over the cuff */
        if (t >= 2) A.lathe([[0.121, -0.485], [0.124, -0.47]], t >= 4 ? GOLD74 : d.pal.acc, { seg: 10, e: t >= 9 ? 0.4 : 0 });
        A.push().t(0, -0.68, 0.008).sphere(0.063, gl, { sx: 0.82, sy: 1.1, sz: 0.76, lat: 4, lon: 7 }).pop();   /* the glove (the hand stays inside it) */
        A.push().t(0.035, -0.66, 0.03).sphere(0.025, gl, { sy: 1.5, lat: 3, lon: 5 }).pop();
      }
    },
    /* the hood-mask of leather with round glass eyes and the long beak, under a wide-brimmed hat */
    hatStyle: 'hood',
    hat(H, d, rt) {
      const t = d.tier, hide = t >= 2 ? mixc(LEA, d.pal.dark, 0.35) : LEA, mask = t >= 6 ? mixc(TAN, [0.56, 0.24, 0.14], 0.35) : t >= 2 ? mixc(TAN, d.pal.main, 0.12) : TAN;
      const band = rt ? TIER16[rt].col : scl(hide, 0.55), M = fitM(d);
      H.lathe([[0.31, -0.14], [0.285, -0.112], [0.235, -0.075], [0.198, -0.035], [0.2, 0.02], [0.226, 0.08], [0.242, 0.15], [0.245, 0.22], [0.24, 0.29], [0.23, 0.34]], (i) => scl(mask, 0.8 + 0.2 * i / 9), { seg: 14, sz: () => 1.03 });   /* the hood: round on the head, close at the neck, a bell on the shoulders */
      H.tube([[0, 0.142, 0.17, 0.094], [0, 0.14, 0.27, 0.08], [0, 0.128, 0.38, 0.06], [0, 0.104, 0.48, 0.039], [0, 0.07, 0.57, 0.018], [0, 0.044, 0.625, 0.003]], (i) => scl(mask, 1.02 - 0.06 * i / 5), { seg: 8 });   /* the beak, bending down */
      H.tube([[0, 0.142, 0.236, 0.09], [0, 0.141, 0.252, 0.088]], scl(mask, 0.68), { seg: 8 });   /* its seam at the face */
      for (const sx of [-1, 1]) H.push().t(sx * 0.03, 0.203, 0.31).sphere(0.01, scl(mask, 0.35), { lat: 2, lon: 4 }).pop();   /* the breathing holes */
      for (const sx of [-1, 1]) {   /* the round glass eyes; brass rims from tier V; a faint glow at X */
        H.push().t(sx * 0.082, 0.222, 0.226).ry(sx * 0.34).rx(Math.PI / 2);
        H.cyl(8, 0.047, 0.045, 0.024, t >= 9 ? mixc(GLASS, d.glow, 0.45) : GLASS, { cap1: true, e: t >= 9 ? 0.4 : 0.05 });
        const R = []; for (let k = 0; k <= 9; k++) { const a = k / 9 * TAU; R.push([Math.cos(a) * 0.05, 0.02, Math.sin(a) * 0.05, t >= 4 ? 0.011 : 0.009]); }
        H.tube(R, t >= 4 ? M : scl(mask, 0.6), { seg: 3, e: t >= 4 ? 0.12 : 0 });
        H.push().t(0.016, 0.026, -0.016).sphere(0.011, [0.95, 0.97, 0.96], { lat: 2, lon: 4, e: 0.25 }).pop();   /* a glint */
        H.pop();
      }
      H.lathe([[0.235, 0.35], [0.38, 0.334], [0.5, 0.302], [0.54, 0.284], [0.53, 0.274], [0.38, 0.311], [0.235, 0.33]], (i) => scl(hide, i <= 3 ? 0.95 : 0.7), { seg: 18 });   /* the wide brim, drooping a little */
      if (t >= 6) H.lathe([[0.537, 0.275], [0.543, 0.287]], GOLD74, { seg: 20, e: t >= 9 ? 0.35 : 0.1 });   /* gilt edge */
      H.lathe([[0.258, 0.33], [0.254, 0.42], [0.248, 0.5], [0.242, 0.535], [0.2, 0.55], [0.1, 0.556], [0, 0.557]], (i) => scl(hide, 0.92 + 0.1 * i / 6), { seg: 14 });   /* the crown */
      H.lathe([[0.261, 0.336], [0.258, 0.392]], band, { seg: 16, e: rt ? 0.3 : 0 });   /* the band: the rarity of the hat you found */
      if (t >= 2) { H.push().t(0, 0.34, 0.256).box(0.06, 0.05, 0.012, M, { e: t >= 4 ? 0.12 : 0 }).pop(); H.push().t(0, 0.35, 0.262).box(0.034, 0.03, 0.01, scl(band, 0.8)).pop(); }   /* a buckle */
    },
    /* the waxed shoulder wrap: short and stiff, a bell round the shoulders that carries on from the mask */
    cloak: { pcs: [{ n: 19, m: 7, a0: -2.95, a1: 2.95 }], yk: 4, l: 0.32, fl: 0.45, arms: true,
      col(d, base, i, j, sh, out) {   /* waxed cloth (a sheen on the stiff shoulders); from tier IX glossy dyed leather */
        const t = d.tier, c = t >= 8 ? mixc(d.pal.main, d.pal.dark, 0.35) : mixc(base, WAX, t <= 1 ? 0.35 : 0.22), k = sh * (j === 0 ? 1.1 : 1) * (t >= 6 && i % 3 === 1 ? 1.1 : 1);
        out[0] = c[0] * k; out[1] = c[1] * k; out[2] = c[2] * k; out[3] = 0; return out;
      } },
    /* mid-calf boots with a round toe and a heel; grand: laced leggings */
    shoes(L, d, rt, c) {
      const t = d.tier, hide = t >= 2 ? mixc(LEA, d.pal.dark, 0.3) : scl(LEA, 1.15), dk = scl(hide, 0.72), cuff = rt ? TIER16[rt].col : dk, M = fitM(d);
      L.push().t(0, -0.858, 0.055).sphere(0.076, hide, { sx: 0.9, sy: 0.6, sz: 1.5, lat: 4, lon: 8 }).pop();
      L.push().t(0, -0.9, -0.04).box(0.1, 0.035, 0.07, dk).pop();   /* the heel */
      L.lathe([[0.075, -0.865], [0.071, -0.78], [0.072, -0.66], [0.078, -0.57], [0.08, -0.53]], hide, { seg: 9 });
      L.lathe([[0.083, -0.565], [0.089, -0.5]], cuff, { seg: 9, e: rt ? 0.3 : 0 });   /* the turned-down top: the rarity of the boots you found */
      if (t >= 2) L.lathe([[0.081, -0.585], [0.082, -0.57]], t >= 4 ? GOLD74 : d.pal.acc, { seg: 9 });   /* a stitched band */
      if (t >= 4) { L.lathe([[0.079, -0.8], [0.08, -0.775]], dk, { seg: 9 }); L.push().t(0.075, -0.8, 0.02).box(0.02, 0.03, 0.012, M, { e: 0.1 }).pop(); }   /* a buckled strap */
      if (t >= 6) { const Z = []; for (let i = 0; i <= 10; i++) { const y = -0.76 + i * 0.022, s = i % 2 ? 1 : -1; Z.push([s * 0.045, y, 0.062, 0.006]); } L.tube(Z, t >= 9 ? d.glow : GOLD74, { seg: 3, e: t >= 9 ? 0.4 : 0.1 }); }   /* the lacing */
    },
    /* the pointer cane: a thin ebony rod, a ferrule, a turned knob; from tier V the winged hourglass */
    staff(b, d, ec) {
      const t = d.tier, wood = t >= 6 ? scl(EBONY, 0.85) : EBONY, M = fitM(d);
      b.lathe([[0.016, -0.79], [0.019, -0.6], [0.019, 0.2], [0.018, 0.7], [0.017, 0.885]], (i) => scl(wood, 0.9 + 0.25 * i / 4), { seg: 6 });
      b.push().t(0, -0.84, 0).cyl(6, 0.006, 0.019, 0.07, M).pop();   /* the ferrule */
      if (t >= 2) b.lathe([[0.023, 0.83], [0.023, 0.87]], M, { seg: 6, e: t >= 4 ? 0.1 : 0 });
      if (t < 4) {
        b.push().t(0, 0.915, 0).sphere(0.038, t >= 2 ? M : scl(wood, 1.6), { sy: 1.1, lat: 4, lon: 7 }).pop();
        b.push().t(0, 0.962, 0).sphere(0.018, ec, { e: 1, lat: 3, lon: 5 }).pop();
        return;
      }
      /* the winged hourglass: the sand is the element's light */
      b.push().t(0, 0.885, 0).cyl(8, 0.046, 0.046, 0.014, M, { cap0: true, cap1: true }).pop();
      b.push().t(0, 0.899, 0).cyl(8, 0.04, 0.008, 0.058, mixc(ec, [1, 1, 1], 0.15), { e: 0.9 }).pop();
      b.push().t(0, 0.957, 0).cyl(8, 0.008, 0.04, 0.058, mixc(GLASS, ec, 0.25), { e: 0.2 }).pop();
      b.push().t(0, 1.015, 0).cyl(8, 0.046, 0.046, 0.014, M, { cap0: true, cap1: true }).pop();
      for (let k = 0; k < 3; k++) { const a = k / 3 * TAU + 0.5; b.push().t(Math.cos(a) * 0.044, 0.899, Math.sin(a) * 0.044).cyl(4, 0.005, 0.005, 0.116, M).pop(); }
      for (const sx of [-1, 1]) for (let k = 0; k < 3; k++)   /* two small wings at the waist of the glass */
        b.push().t(sx * 0.03, 0.957, 0).rz(-sx * (0.55 + 0.42 * k)).t(0, 0.05 - 0.008 * k, 0).sphere(0.055 - 0.008 * k, t >= 9 ? mixc(M, d.glow, 0.3) : M, { sx: 0.28, sz: 0.12, lat: 3, lon: 5, e: t >= 9 ? 0.4 : 0.08 }).pop();
      if (t >= 6) b.push().t(0, 1.04, 0).sphere(0.016, M, { lat: 3, lon: 5 }).pop();
    },
    /* the Artifact: a pomander, a pierced silver ball of aromatics on a chain */
    relic(B, c, d) {
      const P = prof58(c), fz = y => R58(P, y) * dep58(y), M = d.tier >= 4 ? GOLD74 : SILVER, y0 = 0.95, z0 = fz(y0) + 0.045;
      for (const sx of [-1, 1]) B.tube([[sx * 0.075, 1.36, 0.1, 0.005], [sx * 0.07, 1.3, fz(1.3) + 0.012, 0.005], [sx * 0.045, 1.18, fz(1.18) + 0.014, 0.005], [sx * 0.015, 1.04, fz(1.04) + 0.02, 0.005], [0, y0 + 0.05, z0 - 0.01, 0.005]], M, { seg: 3 });
      B.push().t(0, y0, z0).sphere(0.04, M, { lat: 4, lon: 8, e: 0.1 }).pop();
      for (const r of [0, Math.PI / 2]) { const R = []; for (let k = 0; k <= 12; k++) { const a = k / 12 * TAU; R.push([Math.cos(a) * 0.042 * Math.cos(r), y0 + Math.sin(a) * 0.042, z0 + Math.cos(a) * 0.042 * Math.sin(r), 0.005]); } B.tube(R, scl(M, 0.8), { seg: 3 }); }
      B.push().t(0, y0, z0).sphere(0.043, scl(M, 0.75), { sy: 0.14, lat: 2, lon: 8 }).pop();
      B.push().t(0, y0 - 0.048, z0).sphere(0.013, c.orb, { e: 0.7, lat: 2, lon: 5 }).pop();
    }
  });
})();
//# sourceURL=game/4-mages/1400_v83_4_set-plague.js

/* ===== 1310_v83_4_set-druid.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Set: Druid ===== */
const OAK84 = [0.42, 0.3, 0.18], BRONZE84 = [0.72, 0.5, 0.26], MIST84 = [0.46, 0.62, 0.3], BERRY84 = [0.94, 0.94, 0.86];
set84('druid', { el: 'nature',
  name: 'Druid', ref: 'Pliny\'s white-robed oak priest, the Deal bronze crown, the hooded cucullus and Iron Age hide shoes',
  names: { weapon: 'Sickle Staff', hat: 'Oak Crown', cloak: 'Cucullus', robe: 'Oak Robe', shoes: 'Hide Shoes', relic: 'Torc' },
  /* a straight ankle robe, long narrow sleeves, a cord belt with the cloth bloused over it */
  robe: {
    skirt: [[0.37, 0.13], [0.362, 0.24], [0.34, 0.4], [0.31, 0.6], [0.278, 0.74], [0.262, 0.8], [0.275, 0.84]], sl: 'fit', leg: 0.34, fold: 0.7,
    x(B, c, d) {
      const t = d.tier, cord = t >= 5 ? GOLD74 : mixc(c.trim, [0.85, 0.78, 0.6], 0.4);
      const R = []; for (let i = 0; i <= 18; i++) { const a = i / 18 * TAU; R.push([Math.cos(a) * 0.286, 0.84, Math.sin(a) * 0.286 * dep58(0.84), 0.016]); }
      B.tube(R, cord, { seg: 5 });   /* the cord belt */
      for (const sx of [-1, 1]) B.tube([[0.03 * sx, 0.84, 0.25, 0.014], [0.05 * sx, 0.7, 0.262, 0.012], [0.055 * sx, 0.56, 0.255, 0.01]], cord, { seg: 4 });   /* its two ends, knotted at the front */
      B.push().t(0, 0.84, 0.252).sphere(0.026, cord, { lat: 3, lon: 5 }).pop();
      B.lathe([[0.155, 1.33], [0.145, 1.4]], scl(c.robe, 0.9), { seg: 12, sz: () => 0.86 });   /* a plain round neck */
      if (t >= 5) {   /* a flat gold crescent collar on the chest (Meyrick's "judicial" collar after a Bronze Age gorget) */
        B.lathe([[0.25, 1.22], [0.2, 1.3], [0.15, 1.36]], GOLD74, { seg: 10, a0: FRONT58 - 1.3, a1: FRONT58 + 1.3, sz: () => 0.88, e: 0.15 });
        if (t >= 7) for (const a of [-0.9, -0.45, 0, 0.45, 0.9]) B.push().t(Math.cos(FRONT58 + a) * 0.235, 1.25, Math.sin(FRONT58 + a) * 0.235 * 0.88 + 0.006).sphere(0.012, d.glow, { e: 0.6, lat: 2, lon: 4 }).pop();
      }
    }
  },
  /* the Deal crown: a bronze band and an arch over the head, oak leaves round it */
  hat(H, d, rt) {
    const t = d.tier, br = t >= 5 ? mixc(BRONZE84, GOLD74, 0.6) : BRONZE84, band = rt ? TIER16[rt].col : br, leaf = mixc(MIST84, d.cloth, 0.35);
    H.lathe([[0.226, 0.27], [0.229, 0.3], [0.226, 0.33]], br, { seg: 18, e: t >= 5 ? 0.1 : 0 });
    H.lathe([[0.231, 0.292], [0.232, 0.308]], band, { seg: 18, e: rt ? 0.3 : 0 });   /* (the rarity of the hat you found) */
    const A = []; for (let i = 0; i <= 12; i++) { const a = Math.PI * i / 12; A.push([Math.cos(a) * 0.228, 0.31 + Math.sin(a) * 0.15, -0.01, 0.014]); }
    H.tube(A, br, { seg: 4 });   /* the arch over the crown, ear to ear */
    for (let k = 0; k < 16; k++) {   /* a wreath of oak leaves along the band, each rising a little over the next */
      const a = FRONT58 + Math.PI + (k + 0.5) / 16 * TAU, ca = Math.cos(a), sa = Math.sin(a), r = 0.242, L = 0.05, y = 0.302 + (k % 2 ? 0.022 : 0);
      H.tube([[ca * r + sa * L, y - 0.012, sa * r - ca * L, 0.003], [ca * (r + 0.006), y + 0.008, sa * (r + 0.006), 0.021], [ca * r - sa * L, y + 0.03, sa * r + ca * L, 0.003]], scl(leaf, 0.86 + 0.14 * (k % 3) / 2), { seg: 4 });
    }
    if (t >= 3) H.push().t(0, 0.3, 0.238).sphere(0.022 + 0.002 * t, t >= 6 ? [0.86, 0.22, 0.2] : d.glow, { e: 0.45, lat: 3, lon: 6 }).pop();   /* a coral stud at the brow */
  },
  /* the cucullus: a closed cape to the knee with a pointed hood lying on the back */
  cloak: { pcs: [{ n: 19, m: 6, a0: -2.95, a1: 2.95 }], l: 0.86, fl: 0.32, arms: true, hood: true, pleat: 0.04 },
  /* one piece of hide gathered round the ankle by a thong wound twice */
  shoes(L, d, rt, c) {
    const hide = scl(mixc(LEATHER58, d.cloth, 0.25), 1.05), dk = scl(hide, 0.78), tc = rt ? TIER16[rt].col : dk;
    L.push().t(0, -0.858, 0.055).sphere(0.075, hide, { sx: 0.88, sy: 0.6, sz: 1.5, lat: 4, lon: 8 }).pop();
    L.push().t(0, -0.835, 0.15).rx(-0.35).sphere(0.04, hide, { sx: 1.3, sy: 0.7, lat: 3, lon: 6 }).pop();   /* the toe, lifted */
    L.lathe([[0.072, -0.86], [0.07, -0.8], [0.074, -0.76], [0.082, -0.74]], hide, { seg: 9, rf: (a, y) => 1 + (y > -0.78 ? 0.09 * Math.sin(a * 7) : 0) });   /* puckered at the top */
    const W = []; for (let i = 0; i <= 18; i++) { const u = i / 18, a = u * TAU * 2; W.push([Math.cos(a) * 0.076, -0.795 + u * 0.035, Math.sin(a) * 0.076, 0.007]); }
    L.tube(W, tc, { seg: 4, e: rt ? 0.25 : 0 });   /* the thong (the rarity of boots you found) */
    if (d.tier >= 4) L.lathe([[0.079, -0.77], [0.1, -0.75], [0.098, -0.71], [0.082, -0.7]], fur58([0.88, 0.82, 0.72]), { seg: 10, rf: (a) => 1 + 0.07 * Math.sin(a * 9) });   /* a fur cuff */
  },
  /* an oak staff with a crescent blade: the sickle that cut the mistletoe, a sprig and a white cloth hanging below it */
  staff(b, d, ec) {
    const t = d.tier, wood = scl(OAK84, 0.9 + 0.02 * t), blade = t >= 5 ? GOLD74 : t >= 2 ? [0.78, 0.6, 0.34] : [0.6, 0.6, 0.62], top = 0.8;
    b.lathe([[0.03, -0.79], [0.036, -0.7], [0.034, -0.2], [0.032, 0.3], [0.03, 0.62], [0.031, top + 0.04]], i => scl(wood, 0.82 + 0.18 * i / 5), { seg: 7, rf: (a, y) => 1 + 0.12 * Math.sin(y * 13 + a * 2) * (0.6 + 0.4 * Math.sin(y * 5)) });
    for (const y of [-0.45, 0.05, 0.5]) b.lathe([[0.04, y], [0.041, y + 0.035]], scl(wood, 0.62), { seg: 7 });   /* bark rings */
    if (t >= 1) b.lathe([[0.042, -0.08], [0.042, 0.16]], [0.32, 0.2, 0.11], { seg: 7 });   /* a leather grip */
    const C = []; for (let i = 0; i <= 14; i++) { const a = -0.35 + Math.PI * 1.15 * i / 14; C.push([Math.cos(a) * 0.12 - 0.02, top + 0.1 + Math.sin(a) * 0.12, 0, 0.022 * (1 - 0.75 * i / 14)]); }
    b.push().s(1, 1, 0.4).tube(C, blade, { seg: 5, e: t >= 5 ? 0.15 : 0 }).pop();   /* the crescent blade, flat */
    b.lathe([[0.04, top - 0.02], [0.044, top + 0.05]], blade, { seg: 7 });   /* its socket */
    for (let k = 0; k < 6; k++) { const a = k * 1.1; b.push().t(0.035 + Math.cos(a) * 0.035, top - 0.06 - k * 0.022, Math.sin(a) * 0.035).sphere(0.024, scl(MIST84, 0.85 + 0.05 * (k % 3)), { sx: 1.4, sy: 0.6, lat: 2, lon: 5 }).pop(); }   /* the mistletoe sprig */
    for (let k = 0; k < 4; k++) b.push().t(0.05 + 0.02 * (k % 2), top - 0.08 - k * 0.03, 0.02 * (k - 1.5)).sphere(0.011, BERRY84, { e: 0.15, lat: 2, lon: 4 }).pop();
    b.push().t(-0.035, top - 0.04, 0).quad([0, 0, 0], [0.05, 0, 0.02], [0.04, -0.3, 0.05], [-0.01, -0.28, 0.03], mixc(WHITE74, d.cloth, 0.12));   /* the white cloth that caught it */
    b.pop();
    b.push().t(0, top + 0.12, 0.02).sphere(0.045, ec, { e: 1, lat: 3, lon: 6 }).pop();   /* the element's light, held in the crescent */
    if (t >= 7) for (const x of [-0.05, 0.05]) b.push().t(x, -0.25, 0.02).cyl(4, 0.008, 0.006, 0.5, scl(wood, 0.75)).pop();   /* a bundle of thin rods tied at the grip (the Stanway diviner) */
  },
  /* the Artifact: the Snettisham torc, a twisted gold ring open at the throat */
  relic(B, c, d) {
    const R = []; for (let i = 0; i <= 22; i++) { const a = FRONT58 + 0.32 + (TAU - 0.64) * i / 22; R.push([Math.cos(a) * 0.13, 1.36 + 0.012 * Math.sin(i * 1.7), Math.sin(a) * 0.12, 0.022]); }
    B.tube(R, GOLD74, { seg: 5, e: 0.12 });
    for (const s of [-1, 1]) { const a = FRONT58 + 0.32 * s; B.push().t(Math.cos(a) * 0.13, 1.36, Math.sin(a) * 0.12).sphere(0.04, GOLD74, { e: 0.15, lat: 3, lon: 6 }).pop(); }
  }
});
//# sourceURL=game/4-mages/1310_v83_4_set-druid.js

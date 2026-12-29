/* ===== 1390_v83_4_set-alchemist.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Set: Alchemist ===== */
function alchemist84Coat(c) { return mixc(scl(c.robe, 0.66), [0.2, 0.18, 0.16], 0.25); }   /* (the work coat a darker, sooty tone of the dye than the over-robe) */
const ALCHEMIST84_APRON = [0.42, 0.28, 0.16], ALCHEMIST84_IRON = [0.3, 0.3, 0.32], ALCHEMIST84_BRASS = [0.8, 0.62, 0.3], ALCHEMIST84_CLAY = [0.62, 0.36, 0.22], ALCHEMIST84_GLASS = [0.78, 0.88, 0.86];
set84('alchemist', { el: 'fire',
  name: 'Alchemist', ref: 'The Flemish and Dutch "puffer" paintings: Ostade\'s Alchemist (National Gallery), Teniers\' alchemist in a soft cap (Prado), Wijck\'s scholars and Bruegel\'s Alchemist engraved by Galle',
  names: { weapon: 'Furnace Tongs', hat: 'Soft Cap', cloak: 'Scholar\'s Over-robe', robe: 'Work Coat', shoes: 'Latchet Shoes', relic: 'Vial' },
  /* a belted work coat to mid-calf */
  robe: {
    skirt: [[0.36, 0.35], [0.35, 0.45], [0.33, 0.58], [0.3, 0.7], [0.268, 0.8], [0.252, 0.84]], sl: 'fit', leg: 0.3, fold: 0.7, open: 0.4,
    paint: [[0, 0.45], [1.77, 1.37], [4.51, 1.37]].map(([a, w]) => ({ a, w, y0: -1, y1: 3, col: alchemist84Coat }))   /* (the coat, in pieces the open moving skirt can place: its angles run from 0.4 to 2pi - 0.4) */
      .concat([[0.35, 0.41, (c) => c.trim], [0.365, 0.39, (c, d) => d.tier >= 7 ? d.glow : c.trim], [0.45, 0.485, (c, d) => d.tier >= 2 ? (d.tier >= 5 ? GOLD74 : d.pal.acc) : alchemist84Coat(c)],
        [0.52, 0.54, (c, d) => d.tier >= 3 ? (d.tier >= 6 ? GOLD74 : d.pal.acc) : alchemist84Coat(c)]].flatMap(([y0, y1, col]) => [[1.77, 1.37], [4.51, 1.37]].map(([a, w]) => ({ a, w, y0, y1, col }))))   /* (the robe's hem bands again over it: robeBands74) */
      .concat([{ a: 0, w: 0.75, y0: 0.3, y1: 0.85, col: ALCHEMIST84_APRON }]),   /* (under the apron: what the robe's picture shows, and the cloth's edges beside it) */
    x(B, c, d) {
      const t = d.tier, P = prof58(c), R = y => R58(P, y), su = alchemist84Coat(c), G = t >= 5 ? GOLD74 : ALCHEMIST84_BRASS, lea = scl(LEATHER58, 0.85);
      const face = a => Math.atan2(Math.cos(a), Math.sin(a)), on = (a, y, k) => { const r = R(y) * k; return [Math.cos(a) * r, y, Math.sin(a) * r * dep58(y)]; };
      B.lathe([[R(1.235) * 1.05, 1.235], [R(1.3) * 1.075, 1.3], [0.205, 1.36], [0.168, 1.39]], t >= 2 ? WHITE74 : LINEN74, { seg: 16, a0: FRONT58 + 0.14, a1: FRONT58 - 0.14 + TAU, sz: dep58 });   /* the falling band */
      B.lathe([[R(0.86), 0.86], [R(1.25) * 1.015, 1.25]], scl(su, 0.6), { seg: 1, a0: FRONT58 - 0.02, a1: FRONT58 + 0.02, sz: dep58, rf: () => 1.03 });   /* the coat's front */
      for (let k = 0; k < 4; k++) { const y = 0.95 + k * 0.085, p = on(FRONT58, y, 1.045); B.push().t(p[0], y, p[2]).sphere(0.017, t >= 5 ? G : [0.2, 0.15, 0.1], { lat: 2, lon: 5 }).pop(); }   /* buttons */
      /* the apron: stiff leather, waist to shin, standing a little off the coat (scorched at the hem from tier VIII) */
      const ys = [0.865, 0.8, 0.7, 0.58, 0.46, 0.34, 0.22], rows = [];
      for (const y of ys) { const Ry = R(y) * 1.06, w = Math.min(0.244, Ry * Math.sin(0.86)), row = []; for (let j = 0; j <= 6; j++) { const x = w * (-1 + j / 3); row.push([x, y, dep58(y) * Math.sqrt(Math.max(0.0004, Ry * Ry - x * x)) + 0.03 + 0.04 * (0.86 - y)]); } rows.push(row); }
      B.grid(rows, (i, j) => { const h = hash56(i, j, 1.3), burnt = t >= 7 && i >= 4 && h > 0.45; return burnt ? mixc([0.1, 0.08, 0.07], ALCHEMIST84_APRON, 0.3 * h) : scl(ALCHEMIST84_APRON, 0.86 + 0.18 * h - 0.05 * (i === 0 ? 1 : 0)); });
      if (t >= 5) for (const j of [0, 6]) { const p = rows[1][j]; B.push().t(p[0] * 0.97, p[1] + 0.02, p[2] + 0.004).sphere(0.012, G, { lat: 2, lon: 4 }).pop(); }   /* brass rivets at its corners */
      /* the belt, a buckle */
      B.lathe([[R(0.79) * 1.075, 0.79], [R(0.84) * 1.09, 0.84], [0.256, 0.872]], lea, { seg: 16, sz: dep58 });
      { const p = on(FRONT58, 0.83, 1.1); B.push().t(p[0], 0.8, p[2] + 0.004).box(0.07, 0.06, 0.014, t >= 2 ? G : [0.4, 0.4, 0.42]).pop(); B.push().t(p[0], 0.81, p[2] + 0.012).box(0.04, 0.04, 0.01, lea).pop(); }
      /* two pouches at the hips */
      for (const [a, y] of [[FRONT58 - 1.1, 0.73], [FRONT58 + 1.2, 0.735]]) {
        const p = on(a, y, 1.1), f = face(a);
        B.push().t(p[0], y - 0.07, p[2]).ry(f).t(0, 0, 0.022).box(0.1, 0.12, 0.05, scl(LEATHER58, 1.25)).pop();
        B.push().t(p[0], y + 0.02, p[2]).ry(f).t(0, 0, 0.026).box(0.106, 0.04, 0.056, scl(LEATHER58, 1.0)).pop();
        if (t >= 3) B.push().t(p[0], y + 0.025, p[2]).ry(f).t(0, 0, 0.056).sphere(0.012, G, { lat: 2, lon: 4 }).pop();
      }
      /* a flask of leather at the left hip, behind */
      { const a = -0.5, y = 0.62, p = on(a, y, 1.1), f = face(a); B.tube([on(a + 0.1, 0.8, 1.09).concat(0.006), [p[0], y + 0.1, p[2], 0.006]], lea, { seg: 3 });
        B.push().t(p[0], y, p[2]).ry(f).t(0, 0, 0.03).sphere(0.075, scl(LEATHER58, 0.75), { sz: 0.42, lat: 4, lon: 8 }).t(0, 0.07, 0).cyl(6, 0.018, 0.014, 0.04, scl(LEATHER58, 0.6)).t(0, 0.04, 0).cyl(6, 0.016, 0.016, 0.02, [0.55, 0.4, 0.25]).pop(); }
      if (t >= 6) for (let k = 0; k < 5; k++) {   /* a belt of small vials */
        const a = FRONT58 + 0.42 + k * 0.15, p = on(a, 0.8, 1.13), col = [d.glow, d.pal.acc, [0.35, 0.8, 0.45], d.glow, [0.85, 0.3, 0.2]][k];
        B.push().t(p[0], 0.71, p[2] + 0.012).cyl(6, 0.013, 0.013, 0.07, col, { cap0: true, e: t >= 9 ? 0.45 : 0.15 }).t(0, 0.07, 0).cyl(6, 0.009, 0.009, 0.018, [0.55, 0.4, 0.25]).pop();
      }
      if (t >= 8) { const a = FRONT58 + 2.1, p = on(a, 0.62, 1.12), f = face(a); B.push().t(p[0], 0.62, p[2]).ry(f).t(0, 0, 0.025);   /* the bellows */
        for (const z of [-0.014, 0.014]) B.push().t(0, 0, z).sphere(0.1, [0.5, 0.36, 0.22], { sx: 0.62, sz: 0.1, lat: 3, lon: 8 }).pop();
        B.sphere(0.092, scl(LEATHER58, 0.8), { sx: 0.6, sz: 0.16, lat: 3, lon: 8 }); B.push().t(0, -0.1, 0).rx(Math.PI).cyl(6, 0.016, 0.006, 0.08, G).pop(); B.pop(); }
    },
    /* the coat's sleeve to the elbow, rolled up with the shirt's at the forearm; the bare forearm below */
    arm(A, c, d) {
      const t = d.tier, su = alchemist84Coat(c), lin = t >= 2 ? WHITE74 : LINEN74;
      A.lathe([[0.086, -0.43], [0.088, -0.3], [0.091, -0.15], [0.094, 0], ...TOP893], (i) => scl(su, 0.84 + 0.16 * i / 5), { seg: 10 });
      A.lathe([[0.07, -0.505], [0.093, -0.5], [0.104, -0.47], [0.1, -0.44], [0.088, -0.425]], (i) => i === 2 ? scl(su, 0.75) : lin, { seg: 10 });   /* the roll */
      A.lathe([[0.043, -0.635], [0.048, -0.58], [0.056, -0.5]], c.skin, { seg: 8 });   /* the bare forearm */
      if (t >= 7) A.lathe([[0.051, -0.62], [0.053, -0.585]], scl(LEATHER58, 0.9), { seg: 8 });   /* a leather wrist guard against the fire */
    }
  },
  /* the soft cap: a puffed crown slouching to one side over a turned-up band (fur from VIII); spectacles pushed up on it */
  hat(H, d, rt) {
    const t = d.tier, cl = d.cloth, tc = rt ? TIER16[rt].col : scl(cl, 0.45), band = t >= 7 ? fur58([0.95, 0.92, 0.85]) : scl(cl, 0.7);
    H.lathe([[0.232, 0.268], [0.246, 0.288], [0.25, 0.33], [0.242, 0.356]], band, { seg: 16, rf: t >= 7 ? (a) => 1 + 0.045 * Math.sin(a * 9) : null });   /* the turned-up band */
    H.lathe([[0.25, 0.298], [0.251, 0.31]], tc, { seg: 16, e: rt ? 0.3 : 0 });   /* a cord round it (the rarity of the hat you found) */
    H.push().t(0, 0.355, -0.01).sphere(0.248, (i) => scl(cl, 0.8 + 0.2 * i / 6), { sy: 0.6, cap: 0.56, lat: 6, lon: 14 }).pop();   /* the crown */
    H.push().t(-0.13, 0.42, -0.02).rz(0.7).sphere(0.21, (i) => scl(cl, 0.86 + 0.14 * i / 5), { sx: 1.15, sy: 0.5, sz: 0.95, lat: 5, lon: 12 }).pop();   /* slouching over to the right */
    if (t >= 2) H.push().t(0.17, 0.335, 0.17).sphere(0.022, t >= 9 ? d.glow : t >= 5 ? GOLD74 : d.pal.acc, { e: t >= 9 ? 0.55 : 0.05, lat: 2, lon: 5 }).pop();   /* a pin in the band */
    if (t >= 4) {   /* spectacles, pushed up */
      const fr = t >= 5 ? GOLD74 : [0.35, 0.25, 0.15];
      for (const sx of [-1, 1]) {
        const L = []; for (let i = 0; i <= 10; i++) { const g = i / 10 * TAU; L.push([sx * 0.055 + Math.cos(g) * 0.036, 0.36 + Math.sin(g) * 0.03, 0.262 - Math.sin(g) * 0.012, 0.0055]); }
        H.tube(L, fr, { seg: 3 });
        H.push().t(sx * 0.055, 0.36, 0.26).rx(Math.PI / 2 - 0.4).cyl(10, 0.033, 0.033, 0.003, ALCHEMIST84_GLASS, { cap1: true, e: 0.2 }).pop();
        H.tube([[sx * 0.091, 0.36, 0.255, 0.004], [sx * 0.2, 0.345, 0.15, 0.004], [sx * 0.245, 0.33, 0.02, 0.004]], fr, { seg: 3 });
      }
      H.tube([[-0.02, 0.37, 0.265, 0.005], [0, 0.378, 0.268, 0.005], [0.02, 0.37, 0.265, 0.005]], fr, { seg: 3 });
    }
  },
  /* the scholar's over-robe: open */
  cloak: {
    pcs: [{ n: 11, m: 7, a0: -1.95, a1: 1.95, back: true }], l: 0.95, fl: 0.34, arms: true, pleat: 0.06, fur: true,
    col(d, base, i, j, sh, out, S) {
      const t = d.tier, n = S.pcs[0].n - 1, edge = i === 0 || i === n - 1; let c;
      if (t >= 7 && (j === 0 || edge)) { const h = hash56(i, j, 3.7); c = h < 0.12 ? [0.12, 0.1, 0.1] : scl([0.95, 0.92, 0.85], sh * (0.9 + 0.1 * h)); }
      else if (j === 0) c = scl(base, sh * 0.7);
      else if (edge) c = scl(mixc(base, d.pal.acc, t >= 2 ? 0.25 : 0.05), sh * 0.85);
      else c = scl(base, sh);
      out[0] = c[0]; out[1] = c[1]; out[2] = c[2]; out[3] = 0; return out;
    }
  },
  /* plain latchet shoes: a blunt toe, a low heel, two latchets tied over the tongue (a brass buckle from VI; sooty toes) */
  shoes(L, d, rt, c) {
    const t = d.tier, lea = [0.24, 0.16, 0.1], tc = rt ? TIER16[rt].col : t >= 2 ? scl(d.cloth, 0.9) : scl(lea, 1.5);
    L.push().t(0, -0.858, 0.045).sphere(0.072, lea, { sx: 0.86, sy: 0.56, sz: 1.5, lat: 4, lon: 8 }).pop();
    L.push().t(0, -0.868, 0.145).sphere(0.05, t >= 7 ? [0.1, 0.09, 0.09] : lea, { sx: 1.18, sy: 0.62, sz: 0.75, lat: 3, lon: 7 }).pop();   /* the blunt toe (sooty from VIII) */
    L.push().t(0, -0.902, 0.055).box(0.1, 0.014, 0.25, [0.14, 0.1, 0.07]).pop();
    L.push().t(0, -0.902, -0.045).box(0.074, 0.03, 0.06, [0.14, 0.1, 0.07]).pop();   /* the heel */
    L.push().t(0, -0.81, 0.07).rx(-0.5).sphere(0.04, scl(lea, 1.15), { sx: 1.1, sy: 1, sz: 0.3, lat: 2, lon: 6 }).pop();   /* the tongue */
    for (const s of [-1, 1]) L.tube([[s * 0.06, -0.85, 0.0, 0.007], [s * 0.05, -0.815, 0.05, 0.007], [s * 0.012, -0.8, 0.078, 0.007]], scl(lea, 1.2), { seg: 3 });   /* the latchets */
    if (t >= 5) { L.push().t(0, -0.81, 0.08).rx(-0.5).box(0.05, 0.034, 0.008, GOLD74).pop(); L.push().t(0, -0.806, 0.084).rx(-0.5).box(0.03, 0.016, 0.008, tc, { e: rt ? 0.3 : 0 }).pop(); }   /* a buckle (its strap: the rarity of boots you found) */
    else { for (const s of [-1, 1]) L.push().t(s * 0.022, -0.8, 0.085).rz(s * 0.5).sphere(0.024, tc, { sx: 1, sy: 0.5, sz: 0.4, e: rt ? 0.3 : 0, lat: 2, lon: 5 }).pop(); L.push().t(0, -0.8, 0.086).sphere(0.012, tc, { e: rt ? 0.3 : 0, lat: 2, lon: 4 }).pop(); }   /* a ribbon tie (the rarity) */
  },
  /* furnace tongs: two iron bars crossing at a rivet */
  staff(b, d, ec) {
    const t = d.tier, ir = ALCHEMIST84_IRON, G = t >= 5 ? GOLD74 : ALCHEMIST84_BRASS, top = 0.9, piv = top - 0.3;
    for (const s of [-1, 1]) {
      b.tube([[s * 0.05, -0.42, s * 0.009, 0.015], [s * 0.04, -0.1, s * 0.009, 0.015], [s * 0.016, piv - 0.12, s * 0.009, 0.014], [0, piv, s * 0.009, 0.014], [-s * 0.025, piv + 0.12, s * 0.009, 0.012], [-s * 0.06, top - 0.09, s * 0.008, 0.011], [-s * 0.085, top - 0.035, s * 0.008, 0.011], [-s * 0.083, top + 0.015, s * 0.008, 0.01], [-s * 0.06, top + 0.045, s * 0.008, 0.009]], ir, { seg: 5 });
    }
    if (t >= 2) for (const s of [-1, 1]) b.push().t(s * 0.045, -0.4, s * 0.008).rz(s * 0.035).cyl(6, 0.02, 0.019, 0.27, t >= 6 ? scl(d.cloth, 0.7) : scl(LEATHER58, 1.1)).pop();   /* wrapped handles */
    b.push().t(0, piv, -0.024).rx(Math.PI / 2).cyl(8, 0.018, 0.018, 0.048, t >= 3 ? G : ir, { cap0: true, cap1: true, e: t >= 9 ? 0.4 : 0 }).pop();   /* the rivet */
    if (t >= 5) for (const s of [-1, 1]) b.push().t(s * 0.05, -0.45, s * 0.008).cyl(6, 0.016, 0.02, 0.04, G).pop();   /* brass ends */
    b.push().t(0, top - 0.07, 0).cyl(3, 0.05, 0.092, 0.12, mixc(ALCHEMIST84_CLAY, ec, 0.4), { cap0: true, e: 0.45, rot: Math.PI / 2 }).pop();   /* the crucible, three-cornered (Hessian), red-hot */
    b.push().t(0, top + 0.05, 0).sphere(0.06, mixc(ec, [1, 1, 1], 0.25), { sy: 0.55, e: 1, lat: 3, lon: 6 }).pop();   /* what melts in it, brimming */
    if (t >= 6) {   /* an alembic's glass head on it, its beak running down */
      b.push().t(0, top + 0.04, 0).lathe([[0.055, 0], [0.058, 0.03], [0.045, 0.07], [0.02, 0.095], [0, 0.1]], ALCHEMIST84_GLASS, { seg: 8, e: 0.25 }).pop();
      b.tube([[0.04, top + 0.1, 0, 0.012], [0.1, top + 0.08, 0, 0.009], [0.15, top + 0.03, 0, 0.006]], ALCHEMIST84_GLASS, { seg: 5, e: 0.25 });
      b.lathe([[0.06, top + 0.035], [0.06, top + 0.05]], G, { seg: 8 });
    }
  },
  /* the Artifact: a glass vial on a cord at the chest, something glowing in it */
  relic(B, c, d) {
    const t = d ? d.tier : 0, P = prof58(c), y = 0.965, z = R58(P, y) * dep58(y) * 1.05 + 0.035, G = t >= 5 ? GOLD74 : ALCHEMIST84_BRASS;
    const cord = t >= 3 ? scl(c.robe, 0.5) : [0.3, 0.22, 0.15];
    for (const s of [-1, 1]) B.tube([[s * 0.13, 1.37, -0.03, 0.005], [s * 0.15, 1.31, 0.09, 0.005], [s * 0.1, 1.18, 0.17, 0.005], [s * 0.03, y + 0.1, z, 0.005], [0, y + 0.075, z, 0.005]], cord, { seg: 3 });
    B.push().t(0, y, z);
    B.sphere(0.036, mixc(c.orb, [1, 1, 1], 0.1), { sy: 1.15, e: 0.7, lat: 3, lon: 7 });   /* the vial and what it holds */
    B.push().t(0, 0.025, 0).cyl(7, 0.016, 0.014, 0.035, ALCHEMIST84_GLASS, { e: 0.2 }).pop();
    B.push().t(0, 0.058, 0).cyl(7, 0.017, 0.015, 0.018, t >= 5 ? G : [0.55, 0.4, 0.25], { cap1: true }).pop();   /* its stopper */
    B.push().t(-0.012, 0.014, 0.03).sphere(0.009, [1, 1, 1], { e: 0.6, lat: 2, lon: 4 }).pop();   /* (the glint of the glass) */
    if (t >= 7) for (let k = 0; k < 4; k++) { const g = k / 4 * TAU + 0.4; B.tube([[Math.cos(g) * 0.017, 0.06, Math.sin(g) * 0.017, 0.004], [Math.cos(g) * 0.04, 0.0, Math.sin(g) * 0.04, 0.004], [Math.cos(g) * 0.012, -0.045, Math.sin(g) * 0.012, 0.004]], G, { seg: 3 }); }   /* a gilt cage */
    B.pop();
  }
});
//# sourceURL=game/4-mages/1390_v83_4_set-alchemist.js

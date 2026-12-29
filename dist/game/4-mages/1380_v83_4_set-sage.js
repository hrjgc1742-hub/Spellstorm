/* ===== 1380_v83_4_set-sage.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Set: Sage ===== */
const SAGE84_STRAW = [0.86, 0.74, 0.48], SAGE84_BRONZE = [0.66, 0.5, 0.28], SAGE84_WOOD = [0.36, 0.24, 0.15], SAGE84_SHELL = [0.93, 0.87, 0.75];
/* the koromo is the deep, near-black tone of the dye, so that the kesa over it (the dye itself) stands out */
function sage84Koromo(c, d) { return d.tier <= 1 ? scl(c.robe, 0.52) : mixc(scl(c.robe, 0.5), d.pal.dark, 0.45); }
/* a band lying on the torso along a path of [angle, height] points, w wide, to one side of it */
function sage84Band(B, P, path, w, k, col, side) {
  const at = (a, y) => { const r = R58(P, y) * k; return [Math.cos(a) * r, y, Math.sin(a) * r * dep58(y)]; }, rows = [];
  for (let i = 0; i < path.length; i++) {
    const [a, y] = path[i], q0 = path[Math.max(0, i - 1)], q1 = path[Math.min(path.length - 1, i + 1)], R = R58(P, y);
    const ds = (q1[0] - q0[0]) * R, dy = q1[1] - q0[1], l = Math.hypot(ds, dy) || 1, ns = -dy / l * side, ny = ds / l * side;
    rows.push([at(a, y), at(a + ns * w / R, y + ny * w)]);
  }
  B.grid(rows, col);
}
set84('sage', { el: 'wind',
  name: 'Sage', ref: 'A Japanese mendicant monk and mountain ascetic: the wide kasa, the patchwork kesa over a koromo with square sleeves, straw waraji and white gaiters, the shakujo ring staff (Met 07.16) and the conch',
  names: { weapon: 'Shakujo', hat: 'Kasa', cloak: 'Kesa', robe: 'Koromo', shoes: 'Waraji', relic: 'Horagai' },
  /* the koromo: a straight robe to the ankle */
  robe: {
    skirt: [[0.322, 0.17], [0.318, 0.25], [0.31, 0.42], [0.294, 0.6], [0.274, 0.75], [0.262, 0.84]], sl: 'bell', leg: 0.3, fold: 0.7,
    paint: [-Math.PI / 2, Math.PI / 2].map(a => ({ a, w: Math.PI / 2, y0: -1, y1: 3, col: sage84Koromo }))   /* (two halves: one patch round the whole skirt is empty on the moving cloth) */
      .concat([{ a: 0.39, w: 0.03, y0: 0, y1: 0.86, col: (c, d) => scl(sage84Koromo(c, d), 0.55) }])
      .concat([[0.17, 0.23, (c) => c.trim], [0.185, 0.21, (c, d) => d.tier >= 7 ? d.glow : c.trim], [0.27, 0.305, (c, d) => d.tier >= 2 ? (d.tier >= 5 ? GOLD74 : d.pal.acc) : sage84Koromo(c, d)],
        [0.34, 0.36, (c, d) => d.tier >= 3 ? (d.tier >= 6 ? GOLD74 : d.pal.acc) : sage84Koromo(c, d)]].flatMap(([y0, y1, col]) => [-Math.PI / 2, Math.PI / 2].map(a => ({ a, w: Math.PI / 2, y0, y1, col })))),   /* (the robe's hem bands again, over the koromo on the moving cloth: robeBands74) */
    x(B, c, d) {
      const t = d.tier, P = prof58(c), R = y => R58(P, y), su = sage84Koromo(c, d);
      const eri = t >= 5 ? mixc(scl(su, 0.8), GOLD74, 0.2) : scl(su, 0.72), ju = t <= 1 ? LINEN74 : WHITE74;
      /* the collar: the right panel's first */
      const outer = [[-1.57, 1.392], [-0.8, 1.39], [0, 1.385], [0.6, 1.365], [1.05, 1.315], [1.38, 1.22], [1.6, 1.1], [1.8, 0.97], [1.97, 0.86]];
      const under = outer.slice(0, 8).map(([a, y]) => [Math.PI - a, y]);
      sage84Band(B, P, under.slice(2, 7), 0.022, 1.05, ju, -1);
      sage84Band(B, P, under, 0.068, 1.055, scl(eri, 0.92), 1);
      sage84Band(B, P, outer.slice(2, 7), 0.022, 1.06, ju, 1);
      sage84Band(B, P, outer, 0.068, 1.065, eri, -1);
      if (t >= 4) { const E = outer.slice(2).map(([a, y]) => { const r = R(y) * 1.07; return [Math.cos(a) * r, y, Math.sin(a) * r * dep58(y), 0.006]; }); B.tube(E, t >= 5 ? GOLD74 : d.pal.acc, { seg: 3, e: t >= 9 ? 0.4 : 0 }); }   /* thread on its edge */
      /* the sash, its knot at the left */
      const sc = t <= 1 ? scl(LINEN74, 0.8) : t >= 5 ? mixc(GOLD74, d.pal.dark, 0.35) : mixc(d.pal.acc, c.robe, 0.5);
      B.lathe([[R(0.78) * 1.055, 0.78], [R(0.84) * 1.075, 0.84], [0.255, 0.9]], sc, { seg: 16, sz: dep58 });
      const ka = FRONT58 - 0.55, kr = R(0.84) * 1.1, kx = Math.cos(ka) * kr, kz = Math.sin(ka) * kr * dep58(0.84);
      B.push().t(kx, 0.84, kz).ry(-0.55).sphere(0.024, sc, { lat: 2, lon: 5 }).pop();
      for (const s of [-1, 1]) B.push().t(kx + s * 0.035, 0.85, kz + 0.01).ry(-0.55).rz(s * 0.4).sphere(0.04, sc, { sx: 1, sy: 0.45, sz: 0.35, lat: 2, lon: 5 }).pop();
      B.tube([[kx, 0.83, kz + 0.01, 0.01], [kx + 0.02, 0.72, kz + 0.02, 0.009], [kx + 0.015, 0.64, kz + 0.025, 0.008]], sc, { seg: 3 });
      if (t >= 5) {   /* a rosary round the neck (VI), white beads and a tassel from VIII, its great bead glowing at X */
        const C = [[0, 1.415, -0.1], [0.14, 1.39, -0.02], [0.155, 1.33, 0.09], [0.13, 1.2, 0.172], [0.07, 1.06, 0.19], [0, 1.0, 0.196], [-0.07, 1.06, 0.19], [-0.13, 1.2, 0.172], [-0.155, 1.33, 0.09], [-0.14, 1.39, -0.02], [0, 1.415, -0.1]], pts = [];
        for (let i = 0; i < C.length - 1; i++) for (let k = 0; k < 4; k++) { const u = k / 4, p = C[i], q = C[i + 1]; pts.push([p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, p[2] + (q[2] - p[2]) * u, k % 2 ? 0.006 : 0.0135]); }
        const bead = t >= 7 ? [0.9, 0.9, 0.86] : [0.36, 0.2, 0.11];
        B.tube(pts, bead, { seg: 4 });
        B.push().t(0, 0.985, 0.2).sphere(0.024, t >= 9 ? d.glow : t >= 7 ? [0.7, 0.86, 0.78] : scl(bead, 1.3), { e: t >= 9 ? 0.55 : 0.05, lat: 3, lon: 6 }).pop();
        if (t >= 7) { B.tube([[0, 0.965, 0.2, 0.005], [0.01, 0.9, 0.205, 0.005]], d.pal.acc, { seg: 3 }); B.push().t(0.01, 0.84, 0.21).cyl(6, 0.022, 0.006, 0.065, d.pal.acc).pop(); }
      }
      if (t >= 8) for (let k = 0; k < 6; k++) {   /* the yuigesa's six pompoms down the front */
        const s = k < 3 ? 1 : -1, q = k % 3, y = 1.24 - q * 0.12, x = s * (0.12 - q * 0.012), r = R(y) * 1.12, a = FRONT58 - Math.asin(x / r);
        B.push().t(Math.cos(a) * r, y, Math.sin(a) * r * dep58(y) + 0.015).sphere(0.036, fur58(mixc(d.pal.acc, WHITE74, 0.25)), { lat: 3, lon: 6 }).pop();
      }
    },
    /* a wide square sleeve: the forearm comes out at the wrist; the bag hangs on behind the hand */
    arm(A, c, d) {
      const t = d.tier, su = sage84Koromo(c, d), lin = t >= 2 ? scl(c.inner || c.trim, 0.85) : scl(c.robe, 0.8), tr = t >= 5 ? GOLD74 : scl(su, 0.7);
      const sec = (y, hx, zf, zb) => { const row = [], N = 12; for (let j = 0; j <= N; j++) { const q = j / N * TAU, cx = Math.cos(q), sz = Math.sin(q), k = Math.pow(cx ** 4 + sz ** 4, -0.25); row.push([cx * k * hx, y, (zf + zb) / 2 + sz * k * (zf - zb) / 2]); } row[N] = row[0].slice(); return row; };
      const S = [[0.094, 0.01, 0.01, -0.01, 0], [0.065, 0.074, 0.074, -0.074, 0], [0, 0.092, 0.095, -0.1, 0], [-0.15, 0.095, 0.105, -0.16, 0], [-0.31, 0.098, 0.11, -0.21, 0], [-0.45, 0.098, 0.11, -0.245, 0], [-0.59, 0.098, 0.11, -0.255, 0],
        [-0.6, 0.098, 0.11, -0.255, 2], [-0.603, 0.098, 0.11, -0.255, 1], [-0.62, 0.098, -0.045, -0.255, 1], [-0.623, 0.098, -0.045, -0.25, 0], [-0.76, 0.094, -0.05, -0.24, 0], [-0.78, 0.075, -0.065, -0.225, 0], [-0.785, 0.01, -0.13, -0.15, 0]];
      A.grid(S.map(([y, hx, zf, zb]) => sec(y, hx, zf, zb)), (i) => S[i][4] === 1 ? lin : S[i][4] === 2 ? tr : scl(su, 0.84 + 0.16 * clamp((S[i][0] + 0.78) / 0.88, 0, 1)), { wrap: true });
    }
  },
  /* the kasa: a wide shallow cone of plaited straw, an inner ring on the head, cords tied under the chin */
  hat(H, d, rt) {
    const t = d.tier, st = SAGE84_STRAW, R0 = 0.47, rim = 0.3, apex = 0.59, cord = rt ? TIER16[rt].col : t >= 2 ? scl(d.cloth, 0.95) : scl(st, 0.62);
    const prof = []; for (let i = 0; i <= 6; i++) { const u = i / 6; prof.push([R0 * (1 - u), rim + (apex - rim) * (1 - Math.pow(1 - u, 1.3))]); }
    H.lathe(prof, (i) => scl(st, i % 2 ? 1 : 0.86), { seg: 20, rf: (a, y, i) => 1 + (i > 0 && i < 6 ? 0.014 * Math.cos(a * 10) : 0) });
    H.lathe(prof.map(([r, y]) => [r * 0.99, y - 0.014]), t >= 2 ? scl(d.cloth, 0.72) : scl(st, 0.66), { seg: 20 });   /* its underside (lined in the dye from tier III) */
    H.lathe([[R0 + 0.003, rim - 0.018], [R0 + 0.008, rim + 0.004]], t >= 7 ? GOLD74 : t >= 2 ? [0.14, 0.11, 0.1] : scl(st, 0.7), { seg: 20, e: t >= 7 ? 0.05 : 0 });   /* the bound rim (lacquer, then gilt) */
    H.lathe([[0.218, 0.3], [0.216, 0.34]], t >= 2 ? WHITE74 : LINEN74, { seg: 14 });   /* the ring it sits on */
    for (const sx of [-1, 1]) H.tube([[sx * 0.214, 0.31, 0.05, 0.009], [sx * 0.208, 0.17, 0.07, 0.009], [sx * 0.135, 0.035, 0.11, 0.008], [sx * 0.03, -0.006, 0.135, 0.008]], cord, { seg: 3, e: rt ? 0.25 : 0 });   /* chin cords (the rarity of the hat you found) */
    H.push().t(0, -0.01, 0.14).sphere(0.02, cord, { lat: 2, lon: 5, e: rt ? 0.25 : 0 }).pop();
    if (t >= 4) {   /* a bronze finial at the top (gilt from VI) */
      H.push().t(0, apex - 0.01, 0).cyl(8, 0.04, 0.03, 0.03, t >= 5 ? GOLD74 : SAGE84_BRONZE).pop();
      H.push().t(0, apex + 0.035, 0).sphere(0.026, t >= 9 ? d.glow : t >= 5 ? GOLD74 : SAGE84_BRONZE, { sy: 1.3, e: t >= 9 ? 0.55 : 0.05, lat: 3, lon: 6 }).pop();
    }
  },
  /* the kesa: a patchwork rectangle over the left shoulder and round the back */
  cloak: {
    pcs: [{ n: 15, m: 7, a0: -1.3, a1: Math.PI + 1.0 }], yk: 2, sash: { lo: 1.12, hi: 1.425, fr: 1.06 }, l: 0.96, fl: 0.2, arms: true,   /* (over the left shoulder, under the right arm: sashTop893) */
    col(d, base, i, j, sh, out, S) {
      const t = d.tier, n = S.pcs[0].n - 1, m = S.pcs[0].m - 1, edge = i === 0 || i === n - 1 || j === 0 || j === m - 1, corner = (i === 1 || i === n - 2) && (j === 1 || j === m - 2);
      let c;
      if (edge) c = scl(base, sh * 0.78);
      else if (corner) c = t >= 5 ? scl(GOLD74, sh) : scl(mixc(base, WHITE74, 0.3), sh);
      else { c = scl(base, sh * (i % 2 ? 1.02 : 0.86) * (j % 2 ? 1 : 0.93)); if (t >= 5 && (i + j) % 2) c = mixc(c, GOLD74, 0.3); }
      out[0] = c[0]; out[1] = c[1]; out[2] = c[2]; out[3] = t >= 9 && corner ? 0.3 : 0; return out;
    }
  },
  /* waraji: a straw sole, cords from the toe through loops at the sides */
  shoes(L, d, rt, c) {
    const t = d.tier, st = SAGE84_STRAW, gait = t >= 2 ? mixc(WHITE74, d.cloth, 0.07) : [0.9, 0.87, 0.8], cord = rt ? TIER16[rt].col : t >= 5 ? [0.76, 0.16, 0.12] : t >= 2 ? scl(d.cloth, 0.95) : scl(st, 0.7), tie = t >= 2 ? scl(d.cloth, 0.8) : scl(st, 0.6);
    L.push().t(0, -0.9, 0.05).box(0.108, 0.018, 0.27, st).pop();
    for (const z of [-0.06, 0.0, 0.06, 0.12]) L.push().t(0, -0.8825, z).box(0.112, 0.003, 0.012, scl(st, 0.78)).pop();   /* its plaits */
    L.push().t(0, -0.858, 0.05).sphere(0.07, WHITE74, { sx: 0.85, sy: 0.55, sz: 1.5, lat: 4, lon: 8 }).pop();   /* a white tabi */
    for (const s of [-1, 1]) {
      L.tube([[0, -0.876, 0.175, 0.0065], [s * 0.03, -0.836, 0.125, 0.0065], [s * 0.058, -0.866, 0.075, 0.006]], cord, { seg: 3 });
      L.tube([[s * 0.058, -0.866, 0.075, 0.006], [-s * 0.02, -0.822, 0.03, 0.006], [-s * 0.066, -0.83, -0.012, 0.006]], cord, { seg: 3 });
      L.tube([[s * 0.06, -0.872, -0.035, 0.006], [s * 0.072, -0.812, -0.03, 0.006]], cord, { seg: 3 });
    }
    L.lathe([[0.076, -0.818], [0.077, -0.8]], cord, { seg: 10, e: rt ? 0.3 : 0 });   /* tied at the ankle (the rarity of boots you found) */
    L.lathe([[0.074, -0.8], [0.079, -0.74], [0.086, -0.64], [0.089, -0.55], [0.086, -0.48], [0.079, -0.45]], (i) => scl(gait, i % 2 ? 0.9 : 1), { seg: 10 });   /* the gaiter */
    if (t >= 6) L.lathe([[0.088, -0.66], [0.092, -0.6], [0.093, -0.55], [0.09, -0.5]], scl(d.cloth, 0.9), { seg: 10 });   /* a second tier, dyed */
    for (const y of [-0.775, -0.47]) { L.lathe([[0.081, y - 0.007], [0.082, y + 0.007]], tie, { seg: 10 }); L.tube([[0.062, y, 0.05, 0.004], [0.076, y - 0.05, 0.07, 0.004]], tie, { seg: 3 }); }
  },
  /* the shakujo: a wooden staff shod in bronze */
  staff(b, d, ec) {
    const t = d.tier, br = t >= 5 ? GOLD74 : SAGE84_BRONZE, top = 0.78, H0 = top + 0.07;
    b.lathe([[0.024, -0.79], [0.028, -0.7], [0.028, 0.2], [0.026, top]], (i) => scl(SAGE84_WOOD, 0.85 + 0.15 * i / 3), { seg: 7 });
    b.push().t(0, -0.83, 0).cyl(8, 0.02, 0.031, 0.11, br).pop();   /* the ferrule */
    b.lathe([[0.03, top - 0.07], [0.036, top - 0.02], [0.03, top + 0.01], [0.036, top + 0.035], [0.024, H0 + 0.01]], br, { seg: 8 });   /* the socket */
    if (t >= 6) { b.tube([[0.03, top - 0.05, 0.0, 0.007], [0.05, top - 0.12, 0.02, 0.006], [0.055, top - 0.2, 0.02, 0.006]], [0.76, 0.16, 0.12], { seg: 3 }); b.push().t(0.055, top - 0.3, 0.02).cyl(6, 0.026, 0.006, 0.1, [0.76, 0.16, 0.12]).pop(); }   /* a red tassel cord */
    const side = [[0.05, 0.06], [0.032, 0.04], [0.034, 0.014], [0.06, 0.007], [0.095, 0.04], [0.128, 0.115], [0.14, 0.2], [0.128, 0.285], [0.095, 0.355], [0.05, 0.41], [0, 0.432]];
    for (const s of [-1, 1]) b.tube(side.map(([x, y], i) => [s * x, H0 + y, 0, i === side.length - 1 ? 0.009 : 0.0095]), br, { seg: 5 });
    b.push().t(0, H0 + 0.005, 0).cyl(6, 0.011, 0.009, 0.15, br).pop();   /* the post in the middle */
    b.push().t(0, H0 + 0.19, 0).sphere(0.042, ec, { sy: 1.15, e: 1, lat: 3, lon: 7 }).pop();   /* the element's light */
    b.push().t(0, H0 + 0.228, 0).cyl(6, 0.018, 0, 0.035, mixc(ec, [1, 1, 1], 0.3), { e: 0.8 }).pop();
    [[0.038, 0.014], [0.031, 0.018], [0.024, 0.016], [0.017, 0.013]].reduce((y, [r, h]) => { b.push().t(0, y, 0).cyl(8, r, r * 0.85, h, br, { cap1: true }).pop(); return y + h + 0.004; }, H0 + 0.425);   /* the stupa of four discs */
    b.push().t(0, H0 + 0.502, 0).sphere(0.013, br, { sy: 1.4, lat: 2, lon: 5, e: t >= 9 ? 0.4 : 0 }).pop();
    const n = t >= 7 ? 6 : 3;   /* the rings: three a side (six a side at the grand tiers) */
    for (const s of [-1, 1]) for (let k = 0; k < n; k++) {
      const u = 4.4 + 4.2 * (k + 0.5) / n, i0 = Math.floor(u), f = u - i0, p = side[i0], q = side[i0 + 1], x = s * (p[0] + (q[0] - p[0]) * f), y = H0 + p[1] + (q[1] - p[1]) * f;
      const Rr = 0.04, ring = []; for (let i = 0; i <= 8; i++) { const g = i / 8 * TAU; ring.push([Math.sin(g) * Rr, -Math.cos(g) * Rr + Rr - 0.006, 0, 0.0062]); }
      ring[8] = ring[0].slice();
      b.push().t(x, y - Rr * 0.9, 0).ry(s * (0.5 + 0.35 * (k % 2)) + (k % 2 ? Math.PI / 2 : 0)).tube(ring.map(([a, bq, cq, r]) => [a, bq, cq, r]), scl(br, 1.05), { seg: 3, e: t >= 9 ? 0.3 : 0 }).pop();
    }
  },
  /* the Artifact: a conch trumpet (horagai) hung from the sash at the right hip, a bronze mouthpiece at its spire */
  relic(B, c, d) {
    const t = d ? d.tier : 0, P = prof58(c), a = FRONT58 + 0.85, y = 0.62, r = R58(P, y) + 0.075, br = t >= 5 ? GOLD74 : SAGE84_BRONZE;
    const cx = Math.cos(a) * r, cz = Math.sin(a) * r * dep58(y), kr = R58(P, 0.82) * 1.08;
    B.tube([[Math.cos(a - 0.15) * kr, 0.82, Math.sin(a - 0.15) * kr * dep58(0.82), 0.006], [cx * 0.98, y + 0.11, cz * 0.98, 0.006]], t >= 2 ? d.pal.acc : [0.5, 0.42, 0.3], { seg: 3 });   /* its cord */
    B.push().t(cx, y, cz).ry(a - FRONT58).rz(0.45).rx(-0.15);
    B.sphere(0.068, (i) => scl(SAGE84_SHELL, i % 2 ? 1 : 0.86), { sy: 1.45, sz: 0.9, lat: 5, lon: 9 });   /* the body */
    B.lathe([[0.05, 0.06], [0.056, 0.076], [0.036, 0.088], [0.04, 0.104], [0.022, 0.116], [0.025, 0.128], [0.008, 0.142]], (i) => scl(SAGE84_SHELL, i % 2 ? 0.8 : 1), { seg: 9 });   /* its spire, whorl on whorl */
    B.push().t(0, -0.09, 0).rx(Math.PI).cyl(6, 0.026, 0.006, 0.07, scl(SAGE84_SHELL, 0.92)).pop();   /* the canal */
    B.push().t(0, -0.01, 0.052).sphere(0.05, [0.9, 0.62, 0.52], { sx: 0.45, sy: 1.3, sz: 0.3, lat: 3, lon: 6 }).pop();   /* the opening */
    B.push().t(0, 0.135, 0).cyl(7, 0.012, 0.016, 0.045, br, { cap1: true, e: t >= 9 ? 0.45 : 0 }).pop();   /* the mouthpiece */
    if (t >= 3) for (const yy of [-0.04, 0.03]) B.lathe([[0.068 * Math.sqrt(1 - (yy / 0.0986) ** 2) + 0.004, yy - 0.004], [0.068 * Math.sqrt(1 - (yy / 0.0986) ** 2) + 0.004, yy + 0.004]], t >= 5 ? GOLD74 : d.pal.acc, { seg: 9, sz: () => 0.9 });   /* a cord net */
    B.pop();
  }
});
//# sourceURL=game/4-mages/1380_v83_4_set-sage.js

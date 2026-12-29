/* ===== 1420_v83_4_set-seeress.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Set: Seeress (setsC) ===== */
(function () {
  const LAMB = [0.13, 0.12, 0.12], CAT = [0.62, 0.55, 0.48], FURW = [0.95, 0.94, 0.9], IRON = [0.3, 0.3, 0.32], BRASS = [0.76, 0.58, 0.3];
  const BRONZE = [0.7, 0.5, 0.26], TOUCH = [0.36, 0.27, 0.2], LIN = [0.8, 0.76, 0.66], SILVER = [0.84, 0.85, 0.88], HEM = 0.06;
  const BEADS = [[0.85, 0.52, 0.15], [0.22, 0.42, 0.85], [0.3, 0.62, 0.38], [0.72, 0.2, 0.14], [0.95, 0.8, 0.3], [0.92, 0.92, 0.86]];
  /* the underdress: linen, then pale-dyed; the apron dress: brown wool, then the element's dye (the mantle over it darker) */
  const UND = (d) => { const t = d.tier, P = d.pal; return t <= 1 ? LIN : t >= 8 ? mixc(P.main, P.dark, 0.35) : mixc(LINEN74, P.acc, 0.22); };
  const APR = (d) => { const t = d.tier; return t === 0 ? [0.42, 0.33, 0.25] : t === 1 ? [0.5, 0.4, 0.3] : d.pal.main; };
  /* the mantle: dark (blár), the element's dye deepened; the stones glitter down its front edges */
  const MANT = (d, base) => { const t = d.tier, P = d.pal; return t <= 1 ? mixc(base, [0.12, 0.12, 0.15], 0.55) : t >= 8 ? mixc(P.dark, P.main, 0.3) : mixc(base, P.dark, 0.6); };
  const U = (c, d) => UND(d), AP = (c, d) => APR(d);
  const full = (y0, y1, col) => [{ a: 0, w: Math.PI, y0, y1, col }];   /* a colour all round the skirt */
  const sags = (t) => { const n = t <= 1 ? 1 : t <= 3 ? 2 : 3, s = []; for (let k = 0; k < n; k++) s.push(0.04 + 0.035 * k); return s; };
  set84('seeress', { el: 'frost',
    name: 'Seeress', ref: 'Thorbjorg the seeress (Eiríks saga rauða 4), the Fyrkat seeress\'s grave, iron cage-staffs, the Viking apron dress with oval brooches',
    names: { weapon: 'Iron Seiðstafr', hat: 'Lambskin Hood', cloak: 'Stone-set Mantle', robe: 'Apron Dress', shoes: 'Calfskin Shoes', relic: 'Chair Amulet' },
    /* a linen underdress to the ankle; over it the apron dress, chest to knee, on straps from two oval brooches */
    robe: {
      skirt: [[0.405, HEM], [0.4, 0.15], [0.388, 0.27], [0.378, 0.345], [0.375, 0.365], [0.368, 0.39], [0.35, 0.48], [0.32, 0.62], [0.288, 0.74], [0.265, 0.815], [0.258, 0.845]], sl: 'fit', leg: 0.34, fold: 0.7,
      paint: [...full(-1, 2, U), ...full(0.355, 1.255, AP), ...full(0.355, 0.382, (c, d) => d.tier >= 2 ? (d.tier >= 6 ? GOLD74 : c.trim) : scl(APR(d), 0.72))],
      x(B, c, d) {
        const t = d.tier, P = prof58(c), R = y => R58(P, y), fz = (y, x) => Math.sqrt(Math.max(0, R(y) * R(y) - (x || 0) * (x || 0))) * dep58(y);
        const ap = APR(d), br = t >= 4 ? GOLD74 : BRONZE, band = t >= 6 ? GOLD74 : t >= 2 ? c.trim : scl(ap, 0.72);
        B.lathe([[R(1.226) * 1.03, 1.226], [R(1.25) * 1.04, 1.25], [R(1.27) * 1.02, 1.27]], scl(ap, 0.9), { seg: 16, sz: dep58 });   /* the apron's top edge */
        if (t >= 2) B.lathe([[R(1.236) * 1.045, 1.236], [R(1.252) * 1.046, 1.252]], band, { seg: 16, sz: dep58, e: t >= 9 ? 0.3 : 0 });   /* a tablet-woven band */
        for (const sx of [-1, 1]) {   /* the straps over the shoulders */
          const x = sx * 0.105, pts = [];
          for (const [y, k] of [[1.24, 1], [1.3, 1], [1.355, 1.04], [1.38, 1.07]]) pts.push([x * k, y, fz(y, x * k) + 0.007, 0.013]);
          pts.push([x * 1.1, 1.392, 0, 0.013]);
          for (const [y, k] of [[1.38, 1.07], [1.355, 1.04], [1.3, 1], [1.24, 1]]) pts.push([x * k, y, -fz(y, x * k) - 0.007, 0.013]);
          B.tube(pts, scl(ap, 0.85), { seg: 3 });
        }
        for (const sx of [-1, 1]) {   /* the oval brooches, domed like a shell, a boss in the middle */
          const x = sx * 0.1, y = 1.232, z = fz(y, x) + 0.012;
          B.push().t(x, y, z).sphere(0.058, br, { sx: 0.7, sy: 1.0, sz: 0.45, lat: 3, lon: 8, e: t >= 4 ? 0.1 : 0 }).pop();
          const Rr = []; for (let k = 0; k <= 10; k++) { const a = k / 10 * TAU; Rr.push([x + Math.cos(a) * 0.041, y + Math.sin(a) * 0.058, z - 0.004, 0.006]); }
          B.tube(Rr, scl(br, 0.75), { seg: 3 });
          B.push().t(x, y, z + 0.024).sphere(0.013, t >= 6 ? d.glow : scl(br, 0.8), { lat: 2, lon: 5, e: t >= 6 ? 0.5 : 0 }).pop();
          if (t >= 2) for (const yy of [-0.032, 0.032]) B.push().t(x, y + yy, z + 0.019).sphere(0.008, scl(br, 1.1), { lat: 2, lon: 4 }).pop();
        }
        const S = sags(t);   /* strings of glass beads from brooch to brooch (amber at first, then coloured glass with metal spacers) */
        S.forEach((sag, s) => {
          for (let k = 0; k <= 8; k++) {
            const u = k / 8, x = -0.088 + 0.176 * u, y = 1.195 - sag * Math.sin(Math.PI * u), z = fz(y, x) + 0.016;
            const col = t <= 1 ? (k % 2 ? BEADS[0] : scl(BEADS[0], 0.68)) : (t >= 4 && k % 3 === 0) ? (t >= 6 ? GOLD74 : SILVER) : BEADS[(k + s * 2) % BEADS.length];
            B.push().t(x, y, z).sphere(0.015, col, { lat: 2, lon: 4, e: t >= 9 ? 0.3 : 0 }).pop();
          }
        });
        if (t >= 6) for (const u of [0.2, 0.35, 0.65, 0.8]) {   /* grand: duck-foot pendants */
          const sag = S[S.length - 1], x = -0.088 + 0.176 * u, y = 1.195 - sag * Math.sin(Math.PI * u) - 0.016, z = fz(y, x) + 0.02;
          B.tri([x, y, z], [x - 0.016, y - 0.038, z + 0.004], [x + 0.016, y - 0.038, z + 0.004], scl(BRONZE, 1.15), 0.1);
          B.push().t(x, y - 0.039, z + 0.004).sphere(0.017, scl(BRONZE, 1.15), { sy: 0.4, sz: 0.4, lat: 2, lon: 4 }).pop();   /* (its webbed toes) */
        }
        /* the belt of touchwood, a bronze buckle, the large skin pouch for her charms (it also covers the plain one) */
        B.lathe([[R(0.805) * 1.04, 0.805], [R(0.83) * 1.05, 0.83], [R(0.855) * 1.04, 0.855]], TOUCH, { seg: 16, sz: dep58 });
        B.push().t(0, 0.808, fz(0.83) * 1.05 + 0.005).box(0.05, 0.045, 0.012, br).pop();
        const zp = R(0.74) * dep58(0.74) * 0.75 + 0.035;
        B.push().t(0.17, 0.7, zp).ry(0.4).box(0.16, 0.162, 0.076, scl(CAT, 0.72)).pop();
        B.push().t(0.17, 0.79, zp + 0.035).ry(0.4).rx(0.18).box(0.166, 0.07, 0.014, scl(CAT, 0.55)).pop();
        B.push().t(0.17, 0.78, zp + 0.05).ry(0.4).sphere(0.012, br, { lat: 2, lon: 4 }).pop();
      },
      arm(A, c, d) {
        const t = d.tier, u = UND(d), top = [...TOP893], cat = (i, j) => scl(CAT, 0.88 + 0.24 * hash56(i, j, 5.1));
        A.lathe([[0.074, -0.6], [0.077, -0.52], [0.078, -0.4], [0.085, -0.25], [0.092, -0.08], [0.092, 0.02]].concat(top), (i) => scl(u, 0.88 + 0.12 * i / 7), { seg: 10 });
        if (t >= 2) A.lathe([[0.08, -0.535], [0.08, -0.51]], t >= 6 ? GOLD74 : c.trim, { seg: 10 });
        A.push().t(0, -0.68, 0.008).sphere(0.063, cat, { sx: 0.82, sy: 1.1, sz: 0.76, lat: 4, lon: 7 }).pop();   /* catskin gloves */
        A.push().t(0.035, -0.66, 0.03).sphere(0.025, cat, { sy: 1.5, lat: 3, lon: 5 }).pop();
        A.lathe([[0.072, -0.645], [0.1, -0.628], [0.108, -0.59], [0.082, -0.568]], fur58(FURW), { seg: 10, rf: (a) => 1 + 0.08 * Math.sin(a * 7) });   /* white and furry at the cuff */
      }
    },
    /* the hood of black lambskin, close round the head with a soft point behind; white catskin rolled round the face */
    hatStyle: 'hood',
    hat(H, d, rt) {
      const t = d.tier, band = rt ? TIER16[rt].col : (t >= 2 ? d.pal.acc : scl(LAMB, 1.6)), lamb = (i, j) => scl(LAMB, 0.82 + 0.4 * hash56(i, j, 2.3));
      const Y = [-0.1, -0.03, 0.02, 0.08, 0.15, 0.22, 0.28, 0.33, 0.37, 0.43, 0.49, 0.522], RR = [0.272, 0.238, 0.226, 0.232, 0.243, 0.248, 0.247, 0.241, 0.226, 0.18, 0.09, 0];
      const rOf = (y) => { if (y <= Y[0]) return RR[0]; for (let i = 1; i < Y.length; i++) if (y <= Y[i]) return RR[i - 1] + (RR[i] - RR[i - 1]) * (y - Y[i - 1]) / (Y[i] - Y[i - 1]); return 0; };
      const yb = -0.03, yt = 0.355, wOf = (y) => { const u = (y - yb) / (yt - yb); return u > 0 && u < 1 ? 0.82 * Math.pow(Math.sin(Math.PI * u), 0.4) : 0; }, N = 16, SZ = 1.05, OZ = -0.012;
      const rows = []; for (let i = 0; i < Y.length; i++) { const w = wOf(Y[i]), row = []; for (let j = 0; j <= N; j++) { const a = FRONT58 + w + (TAU - 2 * w) * j / N; row.push([Math.cos(a) * RR[i], Y[i], Math.sin(a) * RR[i] * SZ + OZ]); } rows.push(row); }
      H.grid(rows, lamb);
      H.tube([[0, 0.45, -0.1, 0.1], [0, 0.5, -0.19, 0.06], [0, 0.49, -0.26, 0.03], [0, 0.45, -0.3, 0.004]], lamb, { seg: 7 });   /* the soft point behind */
      const F = []; for (let k = 0; k <= 18; k++) {   /* the white catskin roll round the face */
        const u = k / 18, side = u <= 0.5 ? 1 : -1, v = u <= 0.5 ? u * 2 : (1 - u) * 2, y = yb + (yt - yb) * v, w = wOf(y), a = FRONT58 + side * w, r = rOf(y) + 0.008;
        F.push([Math.cos(a) * r, y, Math.sin(a) * r * SZ + OZ + 0.006, 0.03]);
      }
      H.tube(F, fur58(FURW), { seg: 5 });
      H.lathe([[0.274, -0.104], [0.266, -0.082]], band, { seg: 16, sz: () => SZ, oz: () => OZ, e: rt ? 0.3 : 0 });   /* the hem band: the rarity of the hat you found */
      if (t >= 4) for (let k = 0; k <= 8; k++) {   /* grand: a necklace of glass beads below the hood */
        const a = FRONT58 - 1.15 + 2.3 * k / 8, sag = 0.045 * Math.sin(Math.PI * k / 8);
        H.push().t(Math.cos(a) * 0.25, -0.13 - sag, Math.sin(a) * 0.172).sphere(0.022, k % 2 ? (t >= 6 ? GOLD74 : BEADS[1]) : BEADS[(k >> 1) % 5], { lat: 2, lon: 4, e: t >= 9 ? 0.35 : 0 }).pop();
      }
    },
    /* the mantle, open in front and tied at the throat: one dark cloth, and two narrow edges down the front set with stones */
    cloak: { pcs: [{ n: 17, m: 8, a0: -2.58, a1: 2.58 }, { n: 2, m: 8, a0: -2.58, a1: -2.7 }, { n: 2, m: 8, a0: 2.58, a1: 2.7 }], l: 1.25, fl: 0.26, arms: true,
      col: (() => {   /* (cells come row by row, piece by piece: a cell (0, j) right after (0, j - 1) is on a one-column edge) */
        let li = -1, lj = -1;
        return (d, base, i, j, sh, out, S) => {
          const t = d.tier, mb = MANT(d, base), edge = i === 0 && j > 0 && li === 0 && lj === j - 1; li = i; lj = j;
          let c = mb, e = 0;
          if (edge && j % 2) { c = mixc([0.78, 0.9, 1], d.glow, 0.3); e = 0.45 + 0.02 * t; }   /* a stone */
          else if (edge && t >= 4) c = mixc(mb, GOLD74, 0.5);   /* grand: gold thread between the stones */
          else if (t >= 6 && j === S.pcs[0].m - 2) c = mixc(mb, GOLD74, 0.45);   /* and a gold border at the hem */
          out[0] = c[0] * sh; out[1] = c[1] * sh; out[2] = c[2] * sh; out[3] = e; return out;
        };
      })() },
    /* hairy calfskin shoes, low at the ankle, long laces wound twice with knobs at the ends */
    shoes(L, d, rt, c) {
      const t = d.tier, calf = [0.46, 0.34, 0.24], lace = rt ? TIER16[rt].col : (t >= 2 ? d.pal.acc : [0.3, 0.2, 0.12]), knob = t >= 4 ? GOLD74 : [0.72, 0.72, 0.74];
      const shag = (i, j) => scl(calf, 0.72 + 0.5 * hash56(i, j, 8.3));
      L.push().t(0, -0.858, 0.055).sphere(0.077, shag, { sx: 0.9, sy: 0.62, sz: 1.5, lat: 4, lon: 8 }).pop();
      L.lathe([[0.076, -0.866], [0.075, -0.82], [0.079, -0.778]], shag, { seg: 9, rf: (a, y) => 1 + 0.09 * Math.sin(a * 9 + y * 50) });
      const W = []; for (let i = 0; i <= 18; i++) { const u = i / 18, a = u * TAU * 2; W.push([Math.cos(a) * 0.081, -0.83 + u * 0.04, Math.sin(a) * 0.081, 0.007]); }
      L.tube(W, lace, { seg: 4, e: rt ? 0.25 : 0 });   /* the laces: the rarity of the boots you found */
      for (const sx of [-1, 1]) { L.tube([[sx * 0.02, -0.8, 0.078, 0.006], [sx * 0.05, -0.83, 0.1, 0.006], [sx * 0.06, -0.865, 0.11, 0.006]], lace, { seg: 3 }); L.push().t(sx * 0.06, -0.872, 0.112).sphere(0.017, knob, { lat: 2, lon: 5, e: t >= 9 ? 0.35 : 0.05 }).pop(); }
      if (t >= 6) L.lathe([[0.08, -0.79], [0.1, -0.775], [0.098, -0.74], [0.082, -0.73]], fur58(FURW), { seg: 10, rf: (a) => 1 + 0.07 * Math.sin(a * 9) });   /* grand: a fur cuff */
    },
    /* the iron staff: a square shaft, a cage of three twisted rods between two knobs, a brass knob set with stones */
    staff(b, d, ec) {
      const t = d.tier, iron = t >= 6 ? [0.36, 0.35, 0.38] : IRON, brass = t >= 4 ? GOLD74 : BRASS, k0 = 0.68, k1 = 0.98, gem = t >= 9 ? d.glow : mixc(d.pal.acc, [1, 1, 1], 0.2);
      b.push().t(0, -0.79, 0).box(0.03, k0 + 0.79, 0.03, iron).pop();
      b.push().t(0, -0.83, 0).cyl(4, 0.006, 0.02, 0.045, iron, { rot: Math.PI / 4 }).pop();
      for (const y of [k0, k1]) b.push().t(0, y, 0).ry(Math.PI / 4).sphere(0.033, iron, { lat: 2, lon: 4, sy: 0.9 }).pop();   /* the knobs */
      for (let r = 0; r < 3; r++) { const P = []; for (let i = 0; i <= 10; i++) { const u = i / 10, a = r * TAU / 3 + u * 2.2, rr = 0.012 + 0.062 * Math.sin(Math.PI * u); P.push([Math.cos(a) * rr, k0 + (k1 - k0) * u, Math.sin(a) * rr, 0.0075]); } b.tube(P, iron, { seg: 3 }); }
      b.push().t(0, (k0 + k1) / 2, 0).sphere(0.036, ec, { e: 1, lat: 3, lon: 6 }).pop();   /* the element's light in the cage */
      b.push().t(0, k1 + 0.02, 0).cyl(6, 0.013, 0.013, 0.045, iron).pop();
      b.push().t(0, k1 + 0.09, 0).sphere(0.043, brass, { lat: 4, lon: 7, e: t >= 4 ? 0.1 : 0 }).pop();
      if (t >= 2) for (let k = 0; k < (t >= 6 ? 6 : 4); k++) { const a = k / (t >= 6 ? 6 : 4) * TAU; b.push().t(Math.cos(a) * 0.041, k1 + 0.09, Math.sin(a) * 0.041).sphere(0.011, gem, { e: t >= 9 ? 0.6 : 0.2, lat: 2, lon: 4 }).pop(); }
      if (t >= 2) { const W = []; for (let i = 0; i <= 12; i++) { const u = i / 12, a = u * TAU * 3; W.push([Math.cos(a) * 0.024, -0.04 + 0.16 * u, Math.sin(a) * 0.024, 0.006]); } b.tube(W, d.pal.acc, { seg: 3 }); }   /* a wound grip */
      if (t >= 4) {   /* grand: brass sheathing set with stones up to the cage */
        b.push().t(0, 0.22, 0).box(0.038, k0 - 0.25, 0.038, brass).pop();
        for (let k = 0; k < 5; k++) { const y = 0.29 + k * 0.08; for (const [x, z] of [[0.02, 0], [-0.02, 0], [0, 0.02], [0, -0.02]]) if ((k + (x ? 0 : 1)) % 2 === 0) b.push().t(x, y, z).sphere(0.009, gem, { e: t >= 9 ? 0.6 : 0.15, lat: 2, lon: 4 }).pop(); }
      }
    },
    /* the Artifact: a little silver chair, the seeress's high seat, hung from the beads */
    relic(B, c, d) {
      const P = prof58(c), S = sags(d.tier), y0 = 1.195 - S[S.length - 1] - 0.016, z = R58(P, y0) * dep58(y0) + 0.034, s = 1.5;
      B.push().t(0, y0, z - 0.012).sphere(0.008, SILVER, { lat: 2, lon: 4 }).pop();
      B.push().t(0, y0 - 0.1, z).s(s, s, s);
      B.push().t(0, 0.02, 0).box(0.038, 0.007, 0.03, SILVER).pop();   /* the seat */
      B.push().t(0, 0.027, -0.013).box(0.038, 0.032, 0.006, SILVER).pop();   /* the back */
      for (const [x, zz] of [[-0.016, -0.012], [0.016, -0.012], [-0.016, 0.012], [0.016, 0.012]]) B.push().t(x, 0, zz).box(0.006, 0.02, 0.006, SILVER).pop();
      B.push().t(0, 0.063, -0.013).sphere(0.006, c.orb, { e: 0.6, lat: 2, lon: 4 }).pop();
      B.pop();
    }
  });
})();
//# sourceURL=game/4-mages/1420_v83_4_set-seeress.js

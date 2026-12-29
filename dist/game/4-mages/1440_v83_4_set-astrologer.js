/* ===== 1440_v83_4_set-astrologer.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Set: Astrologer (setsC) ===== */
(function () {
  const SK = [[0.56, 0.07], [0.548, 0.15], [0.515, 0.26], [0.475, 0.37], [0.435, 0.48], [0.398, 0.6], [0.362, 0.72], [0.336, 0.845]];
  const VEL = [0.11, 0.1, 0.11], FUR = [0.86, 0.8, 0.7], BRASS = [0.78, 0.6, 0.3], WOOD = [0.3, 0.2, 0.12], SILVER = [0.84, 0.85, 0.88];
  const GAP = (c, d) => d.tier >= 4 ? mixc(d.pal.acc, WHITE74, 0.35) : scl(c.robe, 0.42);   /* the doublet (from tier V: satin) in the front gap */
  const FURC = (c, d) => d.tier >= 6 ? [0.8, 0.7, 0.55] : FUR;
  const furry = (d) => (i, j) => { const h = hash56(i, j, 3.3), b = d.tier >= 6 ? [0.8, 0.7, 0.55] : FUR; return d.tier >= 6 && h > 0.8 ? scl(b, 0.5) : scl(b, 0.88 + 0.16 * h); };   /* grand: spotted lynx */
  const face = (B, a, b, c, col, out, e) => {   /* a triangle wound to face away from the point "out" */
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    const n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx], m = [(a[0] + b[0] + c[0]) / 3 - out[0], (a[1] + b[1] + c[1]) / 3 - out[1], (a[2] + b[2] + c[2]) / 3 - out[2]];
    if (n[0] * m[0] + n[1] * m[1] + n[2] * m[2] < 0) B.tri(a, c, b, col, e); else B.tri(a, b, c, col, e);
  };
  set84('astrologer', { el: 'arcane',
    name: 'Astrologer', ref: 'Holbein\'s "The Ambassadors" (1533) and "Nicolaus Kratzer" (1528): the flat bonnet, the fur-collared Schaube; Museo Galileo armillary spheres',
    names: { weapon: 'Armillary Staff', hat: 'Flat Bonnet', cloak: 'Fur Collar', robe: 'Schaube', shoes: 'Cow-mouth Shoes', relic: 'Astrolabe' },
    /* the Schaube: a loose gown falling from the shoulders in a great bell */
    robe: {
      skirt: SK, sl: 'bell', leg: 0.3, fold: 1.1,
      /* (the front gap and the fur facings: painted on the moving skirt, drawn on the stiff one below) */
      paint: [{ a: 0.235, w: 0.095, y0: -1, y1: 0.86, col: FURC }, { a: -0.235, w: 0.095, y0: -1, y1: 0.86, col: FURC }, { a: 0, w: 0.14, y0: -1, y1: 1.5, col: GAP }],
      x(B, c, d) {
        const t = d.tier, gw = c.robe, UP = [[0.358, 0.77], [0.343, 0.835], [0.334, 0.95], [0.32, 1.08], [0.302, 1.2], [0.282, 1.29], [0.24, 1.35], [0.175, 1.395]];
        const sz = (y) => Math.max(dep58(y), 0.7), fold = (a, y) => 1 + 0.025 * Math.sin(a * 9 + 0.5) * clamp((1.3 - y) / 0.4, 0, 1);
        const lo = SK.map(([r, y]) => [r * 1.026, y]), o = { seg: 2, sz: dep58, rf: (a, y) => 1 + 1.1 * fa58(y) * fold53(a) };
        B.lathe(lo, GAP(c, d), Object.assign({ a0: FRONT58 - 0.14, a1: FRONT58 + 0.14 }, o));
        for (const s of [-1, 1]) B.lathe(lo, furry(d), Object.assign({ a0: FRONT58 + s * 0.14, a1: FRONT58 + s * 0.33 }, o));
        const damask = (i, j) => { const k = 1.1 - 0.07 * i / 7; return t >= 6 && (i + j) % 3 === 0 ? scl(mixc(gw, GOLD74, 0.18), k) : scl(gw, k); };   /* (a touch brighter: it hangs straighter than the skirt and catches less light) */
        B.lathe(UP, damask, { seg: 16, a0: FRONT58 + 0.14, a1: FRONT58 - 0.14 + TAU, sz, rf: fold });   /* the gown's body, loose from the shoulders */
        for (const s of [-1, 1]) B.lathe(UP.slice(1, 7).map(([r, y]) => [r * 1.03, y]), furry(d), { seg: 3, a0: FRONT58 + s * 0.14, a1: FRONT58 + s * 0.45, sz });   /* the fur facings */
        B.lathe([[0.24 * 1.04, 1.345], [0.2, 1.39], [0.16, 1.415]], furry(d), { seg: 14, sz: () => 0.8, a0: FRONT58 + 0.3, a1: FRONT58 - 0.3 + TAU });   /* a fur collar round the neck */
        B.lathe([[0.125, 1.39], [0.112, 1.44], [0.118, 1.455]], t >= 4 ? GAP(c, d) : WHITE74, { seg: 10, sz: () => 0.86 });   /* the shirt's collar (grand: satin at the throat) */
        if (t >= 2) for (let k = 0; k < 6; k++) { const y = 1.3 - k * 0.085; B.push().t(0, y, R58(prof58(c), y) * dep58(y) + 0.006).sphere(0.013, t >= 4 ? GOLD74 : c.trim, { lat: 2, lon: 4, e: t >= 9 ? 0.4 : 0 }).pop(); }   /* the doublet's buttons in the gap */
        if (t >= 6) {   /* grand: a heavy gold chain over the shoulders */
          const Ch = []; for (let k = 0; k <= 24; k++) { const u = k / 24, a = FRONT58 - Math.PI + TAU * u, f = Math.max(0, Math.sin(a)), r = 0.255 + 0.04 * f; Ch.push([Math.cos(a) * r, 1.36 - 0.24 * f * f, Math.sin(a) * r * sz(1.2) + 0.03 * f, 0.016]); }
          B.tube(Ch, (i) => i % 2 ? GOLD74 : scl(GOLD74, 0.72), { seg: 4, e: t >= 9 ? 0.3 : 0.06 });   /* (its links) */
        }
      },
      arm(A, c, d) {
        const t = d.tier, gw = c.robe, top = [...TOP893], sat = GAP(c, d);
        A.lathe([[0.072, -0.605], [0.075, -0.52], [0.079, -0.42], [0.086, -0.34], [0.09, 0.02]].concat(top), (i) => scl(gw, 0.84 + 0.1 * i / 6), { seg: 10 });
        A.lathe([[0.088, -0.36], [0.15, -0.34], [0.192, -0.28], [0.205, -0.2], [0.19, -0.11], [0.15, -0.04], [0.1, 0.02], [0.08, 0.05]], (i, j) => (t >= 4 && i >= 2 && i <= 4 && j % 2) ? sat : scl(gw, 0.86 + 0.14 * i / 7), { seg: 12, rf: (a) => 1 + (t >= 4 ? 0.05 * Math.cos(a * 6) : 0.02 * Math.sin(a * 5)) });   /* the puff (grand: slashed, satin pulled through) */
        A.lathe([[0.08, -0.635], [0.088, -0.58]], furry(d), { seg: 10 });   /* fur at the wrist */
      }
    },
    /* the flat bonnet: a wide dark pancake on a head band, the brim split at the sides, worn tilted */
    hat(H, d, rt) {
      const t = d.tier, vel = t >= 2 ? mixc(VEL, d.pal.dark, 0.35) : VEL, band = rt ? TIER16[rt].col : scl(vel, 1.6);
      H.push().t(0, 0.3, 0).rz(-0.14).rx(-0.04).t(0, -0.3, 0);
      H.lathe([[0.233, 0.285], [0.236, 0.34], [0.226, 0.405]], vel, { seg: 16 });
      H.lathe([[0.238, 0.3], [0.239, 0.33]], band, { seg: 16, e: rt ? 0.3 : 0 });   /* the band: the rarity of the hat you found */
      for (const s of [0, Math.PI]) H.lathe([[0.236, 0.29], [0.285, 0.315], [0.3, 0.355]], scl(vel, 1.25), { seg: 6, a0: FRONT58 + s - 1.2, a1: FRONT58 + s + 1.2 });   /* the brim, turned up, split at the sides */
      H.push().t(0.012, 0.43, -0.012).sphere(0.36, (i) => scl(vel, 0.9 + 0.08 * i / 5), { sy: 0.1, lat: 5, lon: 18 }).pop();   /* the crown */
      if (t >= 2) H.push().t(0.012, 0.433, -0.012).sphere(0.362, t >= 4 ? GOLD74 : d.pal.acc, { sy: 0.02, lat: 2, lon: 18, e: t >= 9 ? 0.3 : 0 }).pop();   /* a cord round its edge */
      if (t >= 4) { H.push().t(-0.09, 0.33, 0.27).rx(-0.3).sphere(0.04, GOLD74, { sz: 0.3, lat: 3, lon: 8, e: 0.15 }).pop(); H.push().t(-0.09, 0.335, 0.283).sphere(0.014, t >= 9 ? d.glow : d.pal.acc, { lat: 2, lon: 5, e: t >= 9 ? 0.6 : 0.2 }).pop(); }   /* grand: a gold badge */
      if (t >= 6) for (let k = 0; k < 8; k++) { const a = FRONT58 + (k < 4 ? 0 : Math.PI) - 0.9 + 0.6 * (k % 4); H.push().t(Math.cos(a) * 0.3, 0.36, Math.sin(a) * 0.3).cyl(5, 0.009, 0.006, 0.03, GOLD74).pop(); }   /* aglets on the brim */
      H.pop();
    },
    /* the fur collar-cape: broad over the shoulders, its ends coming down the front as lapels */
    cloak: { pcs: [{ n: 19, m: 7, a0: -2.85, a1: 2.85 }], yk: 4, l: 0.36, fl: 0.2, arms: true, fur: true,
      col(d, base, i, j, sh, out) {   /* pale fur (from tier VII spotted lynx), the collar row white from tier VIII */
        const t = d.tier, h = hash56(i, j, 3.3); let c = j === 0 && t >= 7 ? [0.95, 0.92, 0.85] : scl(t >= 6 ? [0.8, 0.7, 0.55] : FUR, 0.88 + 0.2 * h);
        if (t >= 6 && j > 0 && h > 0.78) c = scl(c, 0.5);
        out[0] = c[0] * sh; out[1] = c[1] * sh; out[2] = c[2] * sh; out[3] = 0; return out;
      } },
    /* Kuhmaul, the cow-mouth shoe: a flat sole widening to a broad square toe, a low upper, the instep open */
    shoes(L, d, rt, c) {
      const t = d.tier, lea = t >= 2 ? mixc(VEL, d.pal.dark, 0.4) : [0.16, 0.13, 0.12], strap = rt ? TIER16[rt].col : scl(lea, 1.5);
      const Z = [-0.07, -0.04, 0.0, 0.05, 0.1, 0.15, 0.185, 0.2], W = [0.035, 0.048, 0.055, 0.07, 0.09, 0.1, 0.1, 0.085], ctr = [0, -0.88, 0.06];
      const sole = []; for (let k = 0; k < Z.length; k++) sole.push([W[k], Z[k]]); for (let k = Z.length - 1; k >= 0; k--) sole.push([-W[k], Z[k]]);
      for (let k = 0; k < sole.length; k++) {   /* the sole, and a low wall round it */
        const a = sole[k], b = sole[(k + 1) % sole.length];
        face(L, [0, -0.875, 0.06], [a[0], -0.875, a[1]], [b[0], -0.875, b[1]], scl(lea, 0.7), [0, -0.95, 0.06]);
        face(L, [0, -0.9, 0.06], [a[0], -0.9, a[1]], [b[0], -0.9, b[1]], scl(lea, 0.5), [0, -0.8, 0.06]);
        const A0 = [a[0], -0.9, a[1]], B0 = [b[0], -0.9, b[1]], A1 = [a[0] * 1.02, -0.855, a[1]], B1 = [b[0] * 1.02, -0.855, b[1]];
        face(L, A0, B0, B1, lea, ctr); face(L, A0, B1, A1, lea, ctr);
      }
      L.push().t(0, -0.862, 0.035).sphere(0.066, c ? pants58(c) : [0.3, 0.28, 0.33], { sx: 0.8, sy: 0.5, sz: 1.3, lat: 4, lon: 8 }).pop();   /* the foot in its hose */
      L.push().t(0, -0.868, 0.14).sphere(0.1, lea, { sx: 1.0, sy: 0.42, sz: 0.62, cap: 0.5, lat: 3, lon: 10 }).pop();   /* the broad toe */
      L.tube([[-0.06, -0.872, 0.03, 0.008], [-0.035, -0.832, 0.03, 0.008], [0, -0.826, 0.03, 0.008], [0.035, -0.832, 0.03, 0.008], [0.06, -0.872, 0.03, 0.008]], strap, { seg: 4, e: rt ? 0.3 : 0 });   /* the instep strap: the rarity of the boots you found */
      if (t >= 2) L.push().t(0.034, -0.842, 0.03).box(0.02, 0.016, 0.01, t >= 4 ? GOLD74 : BRASS).pop();   /* a small buckle */
      if (t >= 4) for (let k = -1; k <= 1; k++) L.push().t(k * 0.045, -0.845, 0.14 + 0.012 * Math.abs(k)).ry(k * 0.3).sphere(0.03, t >= 9 ? d.glow : d.pal.acc, { sx: 0.35, sy: 0.4, lat: 2, lon: 5, e: t >= 9 ? 0.4 : 0 }).pop();   /* grand: slashed toes with coloured puffs */
      L.lathe([[0.066, -0.86], [0.067, -0.8]], c ? pants58(c) : [0.3, 0.28, 0.33], { seg: 8 });
    },
    /* an armillary sphere on a turned staff: meridian and horizon round a cage tilted 40°, the zodiac band, the Earth */
    staff(b, d, ec) {
      const t = d.tier, M = t >= 4 ? GOLD74 : t >= 2 ? BRASS : [0.6, 0.48, 0.3], cy = 1.0, R = 0.15, zod = t >= 9 ? mixc(GOLD74, d.glow, 0.4) : t >= 4 ? GOLD74 : t >= 2 ? d.pal.acc : M;
      b.lathe([[0.02, -0.79], [0.024, -0.6], [0.022, 0.4], [0.02, 0.72]], (i) => scl(WOOD, 0.9 + 0.12 * i / 3), { seg: 7 });
      b.push().t(0, -0.83, 0).cyl(7, 0.012, 0.024, 0.05, M).pop();
      b.lathe([[0.02, 0.72], [0.042, 0.75], [0.03, 0.78], [0.047, 0.81], [0.026, 0.84], [0.014, 0.84], [0.012, cy - R - 0.005]], M, { seg: 6 });   /* the turned knop and the stem */
      const ring = (r, rr, n, col, e, sg) => { const P = []; for (let k = 0; k <= n; k++) { const a = k / n * TAU; P.push([Math.cos(a) * r, 0, Math.sin(a) * r, rr]); } b.tube(P, col, { seg: sg || 4, e: e || 0 }); };
      b.push().t(0, cy, 0).rx(Math.PI / 2); ring(R + 0.012, 0.009, 16, M, t >= 4 ? 0.08 : 0, 3); b.pop();   /* the meridian */
      b.push().t(0, cy, 0); ring(R + 0.012, 0.009, 16, M, t >= 4 ? 0.08 : 0, 3);
      if (t >= 6) for (let k = 0; k < 8; k++) { const a = (k + 0.5) / 8 * TAU; b.push().t(Math.cos(a) * (R + 0.012), 0.006, Math.sin(a) * (R + 0.012)).box(0.012, 0.014, 0.012, M).pop(); }   /* grand: the horizon crenellated */
      b.pop();
      b.push().t(0, cy, 0).rz(0.7);   /* the cage, its pole tilted 40° */
      ring(R, 0.0065, 16, M, 0, 3);
      for (const s of [-1, 1]) { b.push().t(0, s * R * 0.4, 0); ring(R * 0.917, 0.005, 12, M, 0, 3); b.pop(); b.push().t(0, s * R * 0.917, 0); ring(R * 0.4, 0.005, 8, M, 0, 3); b.pop(); }   /* the tropics and the polar circles */
      b.push().t(0, -R - 0.03, 0).cyl(5, 0.006, 0.006, 2 * R + 0.06, M).pop();   /* the axis */
      b.push().rx(0.41).t(0, -0.014, 0).cyl(16, R * 1.005, R * 1.005, 0.028, zod, { e: t >= 9 ? 0.35 : 0 }).pop();   /* the zodiac band, 23.5° to the equator */
      if (t >= 6) { b.push().rx(0.41).ry(0.9).t(0, 0, R + 0.012).sphere(0.026, GOLD74, { sz: 0.25, lat: 3, lon: 8, e: 0.4 }).pop(); b.push().rx(0.41).ry(3.8).t(0, 0, R + 0.012).sphere(0.022, SILVER, { sz: 0.25, lat: 3, lon: 8, e: 0.2 }).pop(); }   /* grand: the Sun and the Moon */
      b.pop();
      b.push().t(0, cy, 0).sphere(0.042, ec, { e: 1, lat: 4, lon: 7 }).pop();   /* the Earth: the element's light */
    },
    /* the Artifact: an astrolabe of brass on its ring, hung at the chest */
    relic(B, c, d) {
      const t = d.tier, M = t >= 4 ? GOLD74 : BRASS, y0 = 1.02, z0 = 0.262, r = 0.055;
      for (const sx of [-1, 1]) B.tube([[sx * 0.1, 1.39, 0.08, 0.005], [sx * 0.09, 1.33, 0.17, 0.005], [sx * 0.05, 1.2, 0.235, 0.005], [sx * 0.012, y0 + r + 0.035, z0, 0.005]], [0.2, 0.15, 0.12], { seg: 3 });
      B.push().t(0, y0, z0).rx(Math.PI / 2).cyl(16, r, r, 0.012, M, { cap0: true, cap1: true }).pop();   /* the mater */
      const Rr = []; for (let k = 0; k <= 12; k++) { const a = k / 12 * TAU; Rr.push([Math.cos(a) * r, y0 + Math.sin(a) * r, z0 + 0.014, 0.006]); } B.tube(Rr, scl(M, 0.8), { seg: 3 });   /* its rim */
      const E = []; for (let k = 0; k <= 9; k++) { const a = k / 9 * TAU; E.push([Math.cos(a) * 0.03, y0 + 0.012 + Math.sin(a) * 0.03, z0 + 0.016, 0.004]); } B.tube(E, scl(M, 1.1), { seg: 3 });   /* the rete */
      for (const a of [0.6, 2.4, 4.1]) B.tube([[0, y0, z0 + 0.016, 0.004], [Math.cos(a) * 0.045, y0 + Math.sin(a) * 0.045, z0 + 0.016, 0.002]], scl(M, 1.1), { seg: 3 });
      B.push().t(0, y0 + r - 0.004, z0).box(0.03, 0.022, 0.012, M).pop();   /* the throne */
      const S = []; for (let k = 0; k <= 7; k++) { const a = k / 7 * TAU; S.push([Math.cos(a) * 0.014, y0 + r + 0.032 + Math.sin(a) * 0.014, z0, 0.004]); } B.tube(S, M, { seg: 3 });   /* the ring */
      B.push().t(0, y0, z0 + 0.02).sphere(0.009, c.orb, { e: 0.7, lat: 2, lon: 4 }).pop();
    }
  });
})();
//# sourceURL=game/4-mages/1440_v83_4_set-astrologer.js

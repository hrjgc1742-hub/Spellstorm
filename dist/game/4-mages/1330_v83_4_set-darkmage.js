/* ===== 1330_v83_4_set-darkmage.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Set: Dark Mage ===== */
const DMAGE84_FELT = [0.08, 0.075, 0.09], DMAGE84_MASK = [0.96, 0.95, 0.91], DMAGE84_PEARL = [0.95, 0.94, 0.9], DMAGE84_RUBY = [0.78, 0.08, 0.12], DMAGE84_EBONY = [0.13, 0.1, 0.1];
/* the V of the dalmatic's hem: 0.10 lower at the middle of the front and of the back */
function DMAGE84_vee(a) { let o = a - FRONT58; o -= Math.round(o / Math.PI) * Math.PI; return -0.1 * Math.max(0, 1 - Math.abs(o) / 0.9); }
/* a band on the cloth from (a0, y0) to (a1, y1), half-width w (radians), k out from the cloth */
function DMAGE84_band(B, c, a0, y0, a1, y1, w, n, col, k, e) {
  const P = prof58(c), G = [];
  for (let i = 0; i <= n; i++) { const u = i / n, a = a0 + (a1 - a0) * u, y = y0 + (y1 - y0) * u, r = R58(P, Math.max(y, 0.41)) * k, row = []; for (let j = 0; j <= 2; j++) { const b = a - w + w * j; row.push([Math.cos(b) * r, y + (y < 0.46 ? DMAGE84_vee(b) * clamp((0.46 - y) / 0.06, 0, 1) : 0), Math.sin(b) * r * dep58(y)]); } G.push(row); }
  B.grid(G, col, { e: e || 0 });
}
set84('darkmage', { el: 'arcane',
  name: 'Dark Mage', ref: 'Byzantine court layers and a Venetian bauta: San Vitale\'s chlamys and tablion, a dalmatic with clavi, the loros, a serpent crozier, the white bauta mask, tricorn and black lace',
  names: { weapon: 'Serpent Staff', hat: 'Bauta and Tricorn', cloak: 'Chlamys', robe: 'Dalmatic', shoes: 'Campagi', relic: 'Imperial Fibula' },
  /* a long tunic to the ground */
  robe: {   /* the outline is the dalmatic's down to its hem (0.40), then the long tunic's (so a cloak drapes over the dalmatic) */
    skirt: [[0.338, 0.08], [0.336, 0.16], [0.334, 0.25], [0.331, 0.33], [0.328, 0.394], [0.37, 0.404], [0.36, 0.5], [0.337, 0.62], [0.31, 0.74], [0.284, 0.82], [0.272, 0.845]], sl: 'bell', leg: 0.3, fold: 0.45, cloth: false,
    paint: [{ a: 0, w: Math.PI, y0: 0.399, y1: 3, col: (c, d) => DMAGE84_dal(c, d) }, { a: 0, w: Math.PI, y0: -1, y1: 0.399, col: (c, d) => DMAGE84_tunic(c, d) }],
    x(B, c, d) {
      const t = d.tier, P = prof58(c), dal = DMAGE84_dal(c, d), gold = t >= 4, trim = gold ? GOLD74 : t >= 2 ? c.trim : scl(c.robe, 0.62);
      for (const back of [0, Math.PI]) B.lathe([[0.372, 0.399], [0.371, 0.406]], (i) => scl(dal, 0.86), { seg: 8, a0: FRONT58 + back - 0.9, a1: FRONT58 + back + 0.9, sz: dep58, dy: (a, y, i) => (i === 0 ? DMAGE84_vee(a) : 0) });   /* the V of the hem, front and back */
      B.lathe([[0.376, 0.399], [0.371, 0.44]], trim, { seg: 16, sz: dep58, dy: (a, y, i) => DMAGE84_vee(a) * (i === 0 ? 1 : 0.9), e: t >= 9 ? 0.25 : 0 });   /* its hem band */
      const up = P.filter(([r, y]) => y > 0.41).concat(TORSO58.slice(1, 6)).map(([r, y]) => [r * 1.014, y]);
      for (const back of [0, Math.PI]) for (const s of [-1, 1]) {   /* the clavi: two stripes from the shoulders to the hem, front and back */
        const a = FRONT58 + back + s * 0.38, w = 0.075;
        B.lathe([[0.372 * 1.014, 0.399]].concat(up), trim, { seg: 1, a0: a - w, a1: a + w, sz: dep58, dy: (aa, y, i) => (i === 0 ? DMAGE84_vee(aa) : 0) });
      }
      B.lathe([[0.282, 0.815], [0.287, 0.835], [0.282, 0.865]], gold ? GOLD74 : t >= 2 ? scl(c.trim, 0.8) : scl(LEATHER58, 1.2), { seg: 16, sz: dep58 });   /* the belt */
      if (t >= 2) for (let k = 0; k < 5; k++) { const a = FRONT58 + (k - 2) * 0.34, r = 0.292; B.push().t(Math.cos(a) * r, 0.84, Math.sin(a) * r * dep58(0.84)).sphere(0.016, k % 2 ? DMAGE84_PEARL : (t >= 4 ? DMAGE84_RUBY : d.pal.acc), { lat: 2, lon: 5, e: t >= 9 ? 0.4 : 0 }).pop(); }
      B.lathe([[0.1, 1.335], [0.098, 1.37], [0.094, 1.405]], trim, { seg: 12, sz: () => 0.9 });   /* the standing collar */
      if (t >= 6) for (let k = 0; k < 10; k++) { const a = k / 10 * TAU; B.push().t(Math.cos(a) * 0.1, 1.37, Math.sin(a) * 0.09).sphere(0.012, DMAGE84_PEARL, { lat: 2, lon: 4, e: t >= 9 ? 0.3 : 0 }).pop(); }
      if (t >= 6) {   /* the loros: a jewelled band from the right shoulder across the chest, then straight down the front to the hem */
        const L = t >= 9 ? mixc(GOLD74, d.glow, 0.15) : GOLD74;
        DMAGE84_band(B, c, FRONT58 + 0.95, 1.29, FRONT58, 0.86, 0.24, 6, L, 1.04);
        DMAGE84_band(B, c, FRONT58, 0.88, FRONT58, 0.399, 0.2, 6, L, 1.035);
        for (let k = 0; k <= 7; k++) {   /* gems down its middle */
          const u = k / 7, a = k < 4 ? FRONT58 + 0.95 * (1 - u / 0.5) : FRONT58, y = k < 4 ? 1.29 - 0.78 * u : 0.84 - (u - 0.5) * 0.84, r = R58(P, Math.max(y, 0.41)) * 1.055;
          B.push().t(Math.cos(a) * r, y + (y < 0.46 ? DMAGE84_vee(a) * 0.6 : 0), Math.sin(a) * r * dep58(y)).sphere(0.02, k % 2 ? DMAGE84_RUBY : d.glow, { lat: 3, lon: 5, e: t >= 9 ? 0.6 : 0.25 }).pop();
        }
      }
    },
    arm(A, c, d) {   /* the dalmatic's wide sleeve (its mouth lined), the tunic's narrow sleeve below it, a cuff */
      const t = d.tier, robe = DMAGE84_dal(c, d), trim = t >= 4 ? GOLD74 : t >= 2 ? c.trim : scl(c.robe, 0.62), tun = DMAGE84_tunic(c, d);
      A.lathe([[0.074, -0.6], [0.077, -0.55], [0.08, -0.42], [0.086, -0.3]], tun, { seg: 9 });
      A.lathe([[0.082, -0.612], [0.086, -0.585], [0.084, -0.55]], trim, { seg: 9 });
      if (t >= 6) for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; A.push().t(Math.cos(a) * 0.088, -0.57, Math.sin(a) * 0.088).sphere(0.011, DMAGE84_PEARL, { lat: 2, lon: 4 }).pop(); }
      A.lathe([[0.18, -0.475], [0.176, -0.445], [0.15, -0.34], [0.122, -0.2], [0.1, -0.06], [0.095, 0], [0.066, 0.035], [0, 0.048]], (i) => scl(robe, 0.82 + 0.18 * i / 7), { seg: 10 });
      A.lathe([[0.186, -0.48], [0.182, -0.43]], trim, { seg: 10, e: t >= 9 ? 0.3 : 0 });
      bellMouth893(A, 0.18, -0.475, t >= 2 ? c.robe : scl(robe, 0.5), null, { rw: 0.08, depth: 0.12 });   /* the lining in the mouth (open, running up inside) */
    }
  },
  /* the bauta: a white mask over the whole face */
  hat(H, d, rt) {
    const t = d.tier, tc = rt ? TIER16[rt].col : t >= 4 ? GOLD74 : scl(d.pal.acc, 0.8), gold = t >= 4;
    const lace = t >= 2 ? mixc(DMAGE84_FELT, d.cloth, 0.34) : mixc(DMAGE84_FELT, d.cloth, 0.18), felt = mixc(DMAGE84_FELT, d.pal.dark, 0.3);
    /* the zendale: rows [r, y, gap, depth]; a lace pattern of lighter and darker cells; a scalloped hem */
    const Z = [[0.53, -0.47, 0.92, 0.66], [0.5, -0.32, 0.88, 0.68], [0.445, -0.16, 0.82, 0.74], [0.37, -0.075, 0.72, 0.83], [0.3, -0.02, 0.7, 0.92], [0.262, 0.04, 0.78, 0.97], [0.258, 0.16, 0.82, 1], [0.252, 0.28, 0.76, 1], [0.22, 0.38, 0.4, 1], [0.12, 0.465, 0, 1]], seg = 14, G = [];
    for (let i = 0; i < Z.length; i++) { const [r, y, g, k] = Z[i], row = []; for (let j = 0; j <= seg; j++) { const a = FRONT58 + g + (TAU - 2 * g) * j / seg, sc = i === 0 ? 0.04 * Math.abs(Math.sin((j / seg) * Math.PI * 7)) : 0; row.push([Math.cos(a) * r, y + sc, Math.sin(a) * r * k]); } G.push(row); }
    H.grid(G, (i, j) => scl(lace, (i + j) % 2 ? 0.86 : 1.04));
    const hem = []; for (let j = 0; j <= seg; j++) hem.push(G[0][j].concat(0.012));
    H.tube(hem, t >= 6 ? GOLD74 : t >= 2 ? scl(lace, 1.6) : scl(lace, 1.25), { seg: 3, e: t >= 9 ? 0.35 : 0 });   /* the lace edge (gold lace from tier VII) */
    /* the mask: white, from the brow to below the chin, the jaw jutting forward, a nose ridge, dark eyes */
    const mk = t >= 8 ? mixc(DMAGE84_MASK, GOLD74, 0.25) : DMAGE84_MASK;
    H.lathe([[0.222, -0.125], [0.23, -0.07], [0.236, -0.01], [0.24, 0.06], [0.245, 0.13], [0.246, 0.2], [0.24, 0.27], [0.226, 0.32], [0.2, 0.365]], (i) => scl(mk, 0.88 + 0.12 * i / 8), { seg: 12, a0: FRONT58 - 0.95, a1: FRONT58 + 0.95,
      oz: (y) => (y < 0.13 ? 0.095 * (0.13 - y) / 0.255 : 0), rf: (a, y) => { const o = Math.abs(a - FRONT58); return 1 + (y > 0.1 && y < 0.28 ? 0.11 * Math.max(0, 1 - o / 0.2) * Math.sin(Math.PI * (y - 0.1) / 0.18) : 0) + (y > 0.23 && y < 0.31 ? 0.035 * Math.max(0, 1 - Math.abs(o - 0.3) / 0.2) : 0) - (y < 0.05 ? 0.04 * Math.max(0, 1 - o / 0.5) * (0.05 - y) / 0.175 : 0); } });
    for (const s of [-1, 1]) {
      H.push().t(s * 0.075, 0.215, 0.242).ry(s * 0.3).sphere(0.032, [0.05, 0.04, 0.06], { sx: 1.25, sy: 0.62, sz: 0.25, lat: 3, lon: 6 }).pop();   /* the eye holes */
      if (gold) { const R = []; for (let i = 0; i <= 10; i++) { const a = i / 10 * TAU; R.push([s * 0.075 + Math.cos(a) * 0.042, 0.215 + Math.sin(a) * 0.024, 0.244 - 0.012 * Math.abs(Math.cos(a)) + (s * Math.cos(a) > 0 ? -0.01 : 0), 0.006]); } H.tube(R, t >= 9 ? d.glow : GOLD74, { seg: 3, e: t >= 9 ? 0.5 : 0.1 }); }   /* gilt rims */
      if (t >= 6) H.tube([[s * 0.05, 0.14, 0.27, 0.005], [s * 0.12, 0.12, 0.245, 0.005], [s * 0.16, 0.16, 0.2, 0.005], [s * 0.15, 0.22, 0.2, 0.004]], GOLD74, { seg: 3 });   /* gold scrolls on the cheeks */
    }
    if (gold) { const E = []; for (let i = 0; i <= 10; i++) { const a = FRONT58 - 1.0 + 2 * i / 10; E.push([Math.cos(a) * 0.218, 0.355, Math.sin(a) * 0.218, 0.007]); } H.tube(E, GOLD74, { seg: 3 }); }   /* a gilt brow edge */
    /* the tricorn: a low round crown, the brim turned up on three sides, one corner over the brow */
    H.lathe([[0.262, 0.33], [0.262, 0.4], [0.248, 0.46], [0.19, 0.5], [0, 0.518]], (i) => scl(felt, 0.9 + 0.12 * i / 4), { seg: 12 });
    H.lathe([[0.266, 0.34], [0.266, 0.385]], tc, { seg: 12, e: rt ? 0.3 : 0 });   /* its band */
    const W = (a) => Math.pow((1 + Math.cos(3 * (a - FRONT58))) / 2, 2.2), BR = [[0.25, 0.335], [0.3, 0.33], [0.36, 0.33], [0.42, 0.33]];
    const br = { seg: 24, rf: (a, y, i) => i === 2 ? (0.3 + 0.07 * W(a)) / 0.36 : i === 3 ? (0.31 + 0.13 * W(a)) / 0.42 : 1, dy: (a, y, i) => i === 2 ? 0.065 * (1 - W(a)) : i === 3 ? 0.135 * (1 - W(a)) : 0 };
    H.lathe(BR, (i) => scl(felt, 0.95 + 0.05 * i / 3), br);
    if (t >= 2) { const E = []; for (let j = 0; j <= 24; j++) { const a = j / 24 * TAU, r = (0.31 + 0.13 * W(a)) * 1.005; E.push([Math.cos(a) * r, 0.33 + 0.135 * (1 - W(a)) + 0.004, Math.sin(a) * r, 0.009]); } H.tube(E, gold ? GOLD74 : d.pal.acc, { seg: 3 }); }   /* braid on the brim's edge */
    if (t >= 6) H.push().t(Math.cos(FRONT58 + 2.0) * 0.33, 0.43, Math.sin(FRONT58 + 2.0) * 0.33).sphere(0.04, DMAGE84_PEARL, { lat: 3, lon: 6 }).pop();   /* a pearl cockade */
    if (t >= 6) H.push().t(Math.cos(FRONT58 + 2.0) * 0.345, 0.43, Math.sin(FRONT58 + 2.0) * 0.345).sphere(0.022, t >= 9 ? d.glow : DMAGE84_RUBY, { lat: 2, lon: 5, e: t >= 9 ? 0.6 : 0.2 }).pop();
  },
  hatStyle: 'hood', hatFit: 'stand',   /* (the silk hood's cape stands over the chlamys, its gold hem showing: hoodFit893) */
  /* the chlamys: a semicircle to mid-calf */
  cloak: { pcs: [{ n: 12, m: 7, a0: -1.62, a1: 2.95 }], l: 1.19, fl: 0.2, arms: true,
    col(d, base, i, j, sh, out) {
      const tab = (i === 9 || i === 10) && j === 2, t = d.tier, c = tab ? (t >= 4 ? mixc(GOLD74, base, 0.18) : t >= 2 ? mixc(d.pal.acc, base, 0.3) : scl(base, 0.62)) : base, k = tab ? 1 : sh;
      out[0] = c[0] * k; out[1] = c[1] * k; out[2] = c[2] * k; out[3] = tab && t >= 9 ? 0.3 : 0; return out;
    } },
  /* campagi: low pointed slippers with an instep strap */
  shoes(L, d, rt, c) {
    const t = d.tier, sl = t >= 2 ? mixc(DMAGE84_RUBY, d.pal.main, 0.4) : scl(LEATHER58, 1.1), hose = t >= 2 ? mixc(d.pal.dark, DMAGE84_RUBY, 0.35) : scl(LEATHER58, 0.8), strap = rt ? TIER16[rt].col : t >= 4 ? GOLD74 : scl(sl, 0.7);
    L.lathe([[0.066, -0.86], [0.068, -0.74], [0.072, -0.6], [0.076, -0.48]], hose, { seg: 9 });   /* the hose */
    L.push().t(0, -0.86, 0.04).sphere(0.07, sl, { sx: 0.82, sy: 0.55, sz: 1.5, lat: 4, lon: 8 }).pop();
    L.push().t(0, -0.875, 0.14).rx(Math.PI / 2 - 0.12).cyl(7, 0.045, 0.0, 0.09, sl).pop();   /* the point */
    L.push().t(0, -0.895, 0.06).sphere(0.075, scl(sl, 0.55), { sx: 0.78, sy: 0.1, sz: 1.75, lat: 3, lon: 8 }).pop();   /* the sole */
    const S = []; for (let i = 0; i <= 8; i++) { const a = Math.PI * i / 8; S.push([Math.cos(a) * 0.062, -0.866 + Math.sin(a) * 0.05, 0.005, 0.01]); }
    L.tube(S, strap, { seg: 4, e: rt ? 0.3 : 0 });
    if (t >= 4) L.lathe([[0.067, -0.84], [0.068, -0.826]], GOLD74, { seg: 9 });   /* gilt edge at the ankle */
    if (t >= 6) for (let i = 1; i < 8; i++) { const a = Math.PI * i / 8; L.push().t(Math.cos(a) * 0.064, -0.866 + Math.sin(a) * 0.052, 0.018).sphere(0.011, DMAGE84_PEARL, { lat: 2, lon: 4, e: t >= 9 ? 0.3 : 0 }).pop(); }
    void c;
  },
  /* the serpent staff: a dark shaft with three bead knops */
  staff(b, d, ec) {
    const t = d.tier, gold = t >= 4, M = gold ? GOLD74 : t >= 2 ? mixc([0.55, 0.42, 0.25], d.pal.acc, 0.3) : [0.5, 0.4, 0.28], wood = t >= 2 ? mixc(DMAGE84_EBONY, d.pal.dark, 0.3) : [0.3, 0.2, 0.13], top = 0.8;
    b.lathe([[0.022, -0.79], [0.027, -0.74], [0.028, -0.2], [0.026, 0.4], [0.025, top]], i => scl(wood, 0.85 + 0.15 * i / 4), { seg: 7 });
    for (const y of [0.22, 0.5, top]) b.push().t(0, y, 0).sphere(y === top ? 0.048 : 0.038, M, { sy: 0.75, lat: 3, lon: 7, e: gold ? 0.1 : 0 }).pop();   /* the knops */
    if (t >= 2) b.push().t(0, -0.835, 0).cyl(7, 0.018, 0.028, 0.06, M).pop();
    if (t >= 6) for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; b.push().t(Math.cos(a) * 0.05, top, Math.sin(a) * 0.05).sphere(0.012, DMAGE84_PEARL, { lat: 2, lon: 4, e: t >= 9 ? 0.4 : 0 }).pop(); }
    for (const s of [-1, 1]) {
      const P = [[0, top + 0.03, 0, 0.02], [s * 0.05, top + 0.075, 0, 0.02], [s * 0.1, top + 0.13, 0, 0.019], [s * 0.105, top + 0.2, 0, 0.018], [s * 0.075, top + 0.245, 0, 0.017], [s * 0.095, top + 0.29, 0, 0.016], [s * 0.125, top + 0.32, 0, 0.015], [s * 0.115, top + 0.37, 0, 0.014], [s * 0.065, top + 0.385, 0, 0.013]];
      b.tube(P, (i) => (t >= 6 && i % 2 ? scl(M, 0.72) : M), { seg: 6, e: gold ? 0.1 : 0 });
      b.push().t(s * 0.06, top + 0.383, 0).rz(s * 1.75).cyl(6, 0.027, 0.0, 0.055, M, { e: gold ? 0.1 : 0 }).pop();   /* the head, facing the other */
      for (const z of [-0.012, 0.012]) b.push().t(s * 0.052, top + 0.392, z).sphere(0.007, t >= 6 ? DMAGE84_RUBY : [0.08, 0.06, 0.05], { lat: 2, lon: 4, e: t >= 6 ? 0.4 : 0 }).pop();
    }
    b.push().t(0, top + 0.33, 0).sphere(0.04, ec, { e: 1, lat: 4, lon: 7 }).pop();   /* the element's light between them */
  },
  /* the Artifact: the imperial fibula */
  relic(B, c, d) {
    const t = d.tier, M = t >= 4 ? GOLD74 : [0.75, 0.55, 0.3], P = prof58(c), y = 1.265, x = -0.19, r = R58(P, y), z = Math.sqrt(Math.max(0, 1 - x * x / (r * r))) * r * dep58(y) + 0.014;
    B.push().t(x, y, z).ry(-0.56);
    B.rx(Math.PI / 2).cyl(10, 0.052, 0.05, 0.014, M, { cap1: true, e: 0.12 }).rx(-Math.PI / 2);
    B.push().t(0, 0, 0.018).sphere(0.024, t >= 9 ? d.glow : DMAGE84_RUBY, { sz: 0.6, lat: 3, lon: 6, e: t >= 9 ? 0.6 : 0.3 }).pop();
    if (t >= 2) for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; B.push().t(Math.cos(a) * 0.04, Math.sin(a) * 0.04, 0.015).sphere(0.009, DMAGE84_PEARL, { lat: 2, lon: 4 }).pop(); }
    for (const dx of [-0.028, 0, 0.028]) {
      B.tube([[dx, -0.045, 0.008, 0.004], [dx, -0.1, 0.01, 0.004]], M, { seg: 3 });
      B.push().t(dx, -0.11, 0.012).sphere(0.012, t >= 6 ? (dx ? DMAGE84_PEARL : d.glow) : M, { lat: 2, lon: 5, e: t >= 6 && !dx ? 0.4 : 0 }).pop();
    }
    B.pop();
  }
});
/* the dalmatic is pale silk with a little of the dye under the dyed chlamys */
function DMAGE84_dal(c, d) { return d.tier >= 8 ? mixc(d.pal.main, d.pal.acc, 0.2) : mixc(LINEN74, c.robe, 0.3); }
function DMAGE84_tunic(c, d) { return d.tier >= 8 ? mixc(d.pal.main, d.pal.dark, 0.55) : scl(c.robe, 0.5); }
//# sourceURL=game/4-mages/1330_v83_4_set-darkmage.js

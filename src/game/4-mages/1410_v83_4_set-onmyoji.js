/* ===== 1410_v83_4_set-onmyoji.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Set: Onmyoji (setsC) ===== */
(function () {
  const LAC = [0.075, 0.075, 0.085], HINOKI = [0.86, 0.76, 0.58], PAPER = WHITE74, SILVER = [0.82, 0.83, 0.86];
  const trou = (c, d) => { const t = d.tier, P = d.pal; return t <= 1 ? mixc(c.robe, [0.4, 0.33, 0.45], 0.45) : t >= 8 ? mixc(P.main, P.dark, 0.25) : mixc(P.dark, P.main, 0.42); };
  const full = (y0, y1, col) => [{ a: 0, w: Math.PI, y0, y1, col }];   /* a colour all round the skirt */
  const SPLIT = (c, d) => scl(trou(c, d), 0.55);
  set84('onmyoji', { el: 'light',
    name: 'Onmyoji', ref: 'A Heian court diviner: kariginu and sashinuki (Costume Museum Kyoto, V&A), the lacquered tate-eboshi, asagutsu shoes, the gohei wand',
    names: { weapon: 'Gohei Wand', hat: 'Tate-eboshi', cloak: 'Kariginu Sleeves', robe: 'Kariginu & Sashinuki', shoes: 'Asagutsu', relic: 'Hiōgi Fan' },
    /* the skirt is the sashinuki: balloon trousers, widest at the knee, tied in at the ankle with a puff over the foot */
    robe: {
      skirt: [[0.18, 0.015], [0.226, 0.055], [0.212, 0.11], [0.245, 0.2], [0.296, 0.31], [0.322, 0.42], [0.316, 0.55], [0.296, 0.67], [0.273, 0.78], [0.262, 0.845]],
      sl: 'bell', leg: 0.16, fold: 0.9, cloth: false,
      paint: [...full(-1, 0.85, trou), { a: 0, w: 0.07, y0: 0.12, y1: 0.5, col: SPLIT }, { a: Math.PI, w: 0.07, y0: 0.12, y1: 0.42, col: SPLIT }],
      x(B, c, d) {
        const t = d.tier, P = prof58(c), R = y => R58(P, y), kr = c.robe, dk = scl(kr, 0.8), M = t >= 6 ? GOLD74 : mixc(kr, WHITE74, 0.45);
        const fz = (y, x) => Math.sqrt(Math.max(0, R(y) * R(y) - x * x)) * dep58(y);
        /* the front and back panels of the kariginu, hanging free over the trousers; the sides open */
        const panel = (a, y0, w) => {
          const pr = [y0, y0 + 0.07, 0.62, 0.72, 0.8, 0.88].map(y => [Math.max(R(y), 0.24) * 1.075 + 0.006, y]), o = { seg: 6, a0: FRONT58 + a - w, a1: FRONT58 + a + w, sz: dep58 };
          B.lathe(pr, (i) => scl(kr, 0.9 + 0.1 * i / 5), o);
          B.lathe([[pr[0][0] + 0.008, y0 - 0.004], [pr[1][0] + 0.004, y0 + 0.035]], dk, o);   /* its turned hem */
          if (t >= 4) for (let r = 0; r < 3; r++) for (let k = -1; k <= 1; k++) {   /* grand: a woven pattern of small roundels */
            const y = y0 + 0.07 + r * 0.095, aa = FRONT58 + a + k * w * 0.62 + (r % 2 ? w * 0.31 : 0), rr = Math.max(R(y), 0.24) * 1.075 + 0.012; if (Math.abs(aa - FRONT58 - a) > w - 0.08) continue;
            B.push().t(Math.cos(aa) * rr, y, Math.sin(aa) * rr * dep58(y)).ry(Math.PI / 2 - aa).sphere(0.024, M, { sz: 0.18, lat: 2, lon: 7, e: t >= 9 ? 0.3 : 0 }).pop();
          }
        };
        panel(0, 0.5, 0.52); panel(Math.PI, 0.4, 0.56);
        /* the belt of the same cloth, tied at the front */
        B.lathe([[R(0.815) * 1.1, 0.815], [R(0.85) * 1.13, 0.85], [R(0.885) * 1.1, 0.885]], scl(kr, 0.88), { seg: 16, sz: dep58 });
        const zb = R(0.85) * 1.13 * dep58(0.85);
        B.push().t(0, 0.85, zb + 0.012).sphere(0.03, scl(kr, 0.84), { sx: 1.4, lat: 3, lon: 6 }).pop();
        for (const sx of [-1, 1]) B.tube([[sx * 0.02, 0.84, zb + 0.015, 0.016], [sx * 0.035, 0.76, zb + 0.03, 0.014], [sx * 0.03, 0.68, zb + 0.03, 0.012]], scl(kr, 0.86), { seg: 4 });
        /* the round collar (agekubi), the white under-collar inside it, fastened at the right shoulder */
        const C = [], U = []; for (let i = 0; i <= 16; i++) { const a = i / 16 * TAU; C.push([Math.cos(a) * 0.142, 1.392, Math.sin(a) * 0.142 * 0.92, 0.036]); U.push([Math.cos(a) * 0.104, 1.41, Math.sin(a) * 0.104 * 0.92, 0.014]); }
        B.tube(C, scl(kr, 0.95), { seg: 6 }); B.tube(U, WHITE74, { seg: 4 });
        B.push().t(-0.17, 1.4, 0.03).sphere(0.024, dk, { lat: 3, lon: 5 }).pop();
        B.tube([[-0.165, 1.41, 0.05, 0.007], [-0.2, 1.39, 0.07, 0.007], [-0.19, 1.36, 0.05, 0.007]], dk, { seg: 3 });   /* its toggle and loop */
        const S = []; for (let i = 0; i <= 7; i++) { const y = 1.36 - i * 0.068, x = -0.12 + 0.015 * i / 7; S.push([x, y, fz(y, x) + 0.004, 0.007]); }
        B.tube(S, dk, { seg: 4 });   /* the overlap: left over right */
      },
      /* the under-robe's sleeve, broad and deep, its white lining at the cuff (the kariginu's own sleeves are the cloak) */
      arm(A, c, d) {
        const t = d.tier, kr = c.robe, top = [...TOP893];
        A.lathe([[0.116, -0.6], [0.117, -0.5], [0.113, -0.36], [0.105, -0.2], [0.096, -0.06], [0.092, 0.02]].concat(top), (i) => scl(kr, 0.84 + 0.16 * i / 7), { seg: 16, sz: () => 1.1 });   /* (the sleeve's mouth, round; its great hanging part is cloth: the cloak's pieces, a curtain from the arm) */
        bellMouth893(A, 0.116, -0.6, WHITE74, scl(WHITE74, 0.92), { sz: 1.1, seg: 16 });   /* (the white lining open, the white undersleeve inside) */
        A.lathe([[0.118, -0.612], [0.119, -0.585]], t >= 2 ? (t >= 6 ? GOLD74 : d.pal.acc) : scl(kr, 0.75), { seg: 16, sz: () => 1.1, e: t >= 9 ? 0.4 : 0 });   /* the cuff cord */
      }
    },
    /* the tate-eboshi: a tall slab of black lacquer leaning back, a crease at the front; its cord band the rarity */
    hat(H, d, rt) {
      const t = d.tier, lac = t >= 6 ? [0.095, 0.088, 0.098] : LAC, band = rt ? TIER16[rt].col : (t >= 2 ? d.pal.acc : [0.86, 0.83, 0.76]);
      const lean = (y) => -Math.max(0, y - 0.3) * 0.18;
      const crease = (a, y) => { const f = Math.atan2(Math.sin(a - FRONT58), Math.cos(a - FRONT58)); return 1 - 0.22 * Math.exp(-f * f / 0.1) * clamp((y - 0.5) / 0.15, 0, 1); };
      const sabi = (a, y) => t >= 6 ? 1 + 0.03 * Math.sin(a * 11 + y * 37) * Math.sin(y * 29 + a * 3) : 1;   /* grand: crinkled lacquer */
      const shine = (i, j) => { const a = j / 16 * TAU, s = Math.max(0, Math.cos(a - 0.9)); return scl(lac, 1 + 1.8 * s * s * s * s); };
      const o = { seg: 16, sz: () => 1.78, oz: lean, rf: (a, y) => crease(a, y) * sabi(a, y) };
      H.lathe([[0.112, 0.25], [0.118, 0.4], [0.123, 0.55], [0.12, 0.7], [0.105, 0.8], [0.072, 0.865], [0.025, 0.89], [0, 0.893]], shine, o);
      H.lathe([[0.125, 0.445], [0.126, 0.478]], band, { seg: 16, sz: () => 1.78, oz: lean, e: rt ? 0.3 : (t >= 9 ? 0.35 : 0) });
      if (t >= 4) for (const y of [0.43, 0.49]) H.lathe([[0.126, y], [0.126, y + 0.008]], GOLD74, { seg: 16, sz: () => 1.78, oz: lean, e: 0.1 });   /* grand: gold at the cap */
    },
    /* the kariginu's sleeves: two great sheets sewn only at the back of the shoulders, falling over the arms */
    cloak: { pcs: [{ n: 6, m: 7, arm: 1, a0: 0, a1: 0 }, { n: 6, m: 7, arm: -1, a0: 0, a1: 0 }], l: 0.86, fl: 0.6, arms: true,   /* (hung from the arms, not the collar: armLayout893) */
      lining: (d) => d.tier >= 4 ? (d.tier >= 7 ? [0.78, 0.12, 0.1] : [0.66, 0.16, 0.13]) : null,   /* (the V&A kariginu's red lining, from tier V) */
      col(d, base, i, j, sh, out, S) {   /* grand: a gold-woven lozenge pattern; the cuff cord along the hem */
        const t = d.tier, m = S.pcs[0].m; let c = base;
        if (j === m - 2) c = t >= 2 ? mixc(base, d.pal.acc, 0.5) : scl(base, 0.8);
        else if (t >= 4 && j % 2 === 1) c = mixc(base, GOLD74, t >= 6 && i % 2 === 0 ? 0.22 : 0.12);   /* bands woven with gold */
        out[0] = c[0] * sh; out[1] = c[1] * sh; out[2] = c[2] * sh; out[3] = t >= 9 && j % 2 === 1 ? 0.2 : 0; return out;
      } },
    /* asagutsu: a black-lacquered wooden hull with an oval opening and a lifted toe, over a white sock */
    shoes(L, d, rt, c) {
      const t = d.tier, rim = rt ? TIER16[rt].col : (t >= 4 ? GOLD74 : t >= 2 ? d.pal.acc : [0.2, 0.19, 0.21]);
      L.lathe([[0.064, -0.86], [0.067, -0.78], [0.069, -0.72]], WHITE74, { seg: 9 });
      L.push().t(0, -0.86, 0.05).sphere(0.07, WHITE74, { sx: 0.85, sy: 0.55, sz: 1.45, lat: 4, lon: 8 }).pop();
      const lift = (a, y, i) => i >= 4 ? 0.022 * Math.pow(Math.max(0, Math.sin(a)), 4) : 0, o = { seg: 14, sz: () => 1.75, oz: () => 0.045, dy: lift, rf: (a) => 1 + 0.07 * Math.pow(Math.max(0, Math.sin(a)), 6) };
      L.lathe([[0, -0.9], [0.055, -0.899], [0.075, -0.886], [0.082, -0.862], [0.08, -0.832], [0.078, -0.816]], (i, j) => t >= 6 && hash56(i, j, 6.1) > 0.72 ? mixc(LAC, GOLD74, 0.7) : scl(LAC, 0.9 + 0.5 * Math.max(0, Math.cos(j / 14 * TAU - 0.9)) ** 4), o);
      L.lathe([[0.079, -0.818], [0.081, -0.806]], rim, Object.assign({ e: rt ? 0.3 : (t >= 9 ? 0.35 : 0) }, o, { dy: (a, y) => lift(a, y, 5) }));   /* the rim: the rarity of the boots you found */
    },
    /* the gohei: a square wand of plain cypress */
    staff(b, d, ec) {
      const t = d.tier, top = 0.9, pap = t >= 9 ? mixc(PAPER, d.glow, 0.2) : PAPER;
      b.push().t(0, -0.79, 0).box(0.034, top + 0.79, 0.034, HINOKI).pop();
      b.push().t(0, top, 0).cyl(4, 0.024, 0.004, 0.065, scl(HINOKI, 0.93), { rot: Math.PI / 4 }).pop();   /* the cut tip */
      if (t >= 2) b.push().t(0, top - 0.06, 0).box(0.04, 0.03, 0.04, t >= 4 ? GOLD74 : d.pal.acc).pop();   /* a binding */
      b.push().t(0, top - 0.012, 0.0).sphere(0.026, ec, { e: 1, lat: 3, lon: 6 }).pop();   /* the element's light, where the paper is held */
      const strip = (ang, col, e) => {
        b.push().t(0, top - 0.01, 0).ry(ang);
        const P = []; for (let k = 0; k <= 5; k++) P.push([0.03 + (k % 2) * 0.046 + 0.006 * k, -k * 0.085]);
        for (let k = 0; k < 5; k++) { const [x0, y0] = P[k], [x1, y1] = P[k + 1], w = 0.024; b.quad([x0 - w, y0, 0], [x0 + w, y0, 0], [x1 + w, y1, 0], [x1 - w, y1, 0], col, e); }
        b.pop();
      };
      strip(0, t >= 4 ? GOLD74 : pap, t >= 9 ? 0.3 : 0); strip(Math.PI, t >= 4 ? SILVER : pap, t >= 9 ? 0.3 : 0);
      if (t >= 6) for (const a of [Math.PI / 3, 2 * Math.PI / 3, -Math.PI / 3, -2 * Math.PI / 3]) strip(a, pap, t >= 9 ? 0.3 : 0);   /* the onusa's many streamers */
    },
    /* the Artifact: a hiōgi, the cypress fan tucked into the front of the robe, its long silk cords hanging */
    relic(B, c, d) {
      const t = d.tier, P = prof58(c), R = y => R58(P, y), face = t >= 4 ? mixc([0.9, 0.84, 0.7], GOLD74, 0.6) : [0.9, 0.84, 0.7];
      const outer = (y) => Math.max(R(y), y > 0.5 && y < 0.885 ? Math.max(R(y), 0.24) * 1.075 + 0.006 : 0, y > 0.81 && y < 0.89 ? R(y) * 1.13 : 0);
      const zx = (y, x) => { const r = outer(y); return Math.sqrt(Math.max(0, r * r - x * x)) * dep58(y); };
      const z0 = zx(0.85, -0.05) + 0.02;   /* (tucked at the right, where the robe overlaps) */
      B.push().t(-0.05, 0.8, z0).rz(0.32).rx(-0.1).s(1, 1, 0.42).cyl(4, 0.026, 0.042, 0.3, face, { rot: Math.PI / 4, cap0: true, cap1: true }).pop();
      const tx = -0.05 - 0.3 * Math.sin(0.32), ty = 0.8 + 0.3 * Math.cos(0.32), tz = z0 - 0.3 * Math.sin(0.1);
      B.push().t(tx, ty, tz + 0.012).sphere(0.012, [0.5, 0.42, 0.3], { lat: 2, lon: 4 }).pop();   /* the rivet */
      const cols = [c.orb, WHITE74, t >= 2 ? d.pal.acc : [0.4, 0.62, 0.36]];
      for (let k = 0; k < 3; k++) {
        const pts = [[tx + (k - 1) * 0.012, ty, tz + 0.016, 0.006]];
        for (let i = 1; i <= 5; i++) { const y = ty - i * 0.075, x = tx + (k - 1) * 0.014 + 0.01 * Math.sin(i * 1.3 + k); pts.push([x, y, zx(y, x) + 0.014, 0.006]); }
        B.tube(pts, cols[k], { seg: 3, e: k === 0 ? 0.3 : 0 });
        const e = pts[5]; B.push().t(e[0], e[1] - 0.05, e[2]).cyl(5, 0.016, 0.004, 0.05, cols[k]).pop();   /* tassels */
      }
    }
  });
})();
//# sourceURL=game/4-mages/1410_v83_4_set-onmyoji.js

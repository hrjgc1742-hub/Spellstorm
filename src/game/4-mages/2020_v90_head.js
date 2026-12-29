/* ===== 2020_v90_head.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== The head: expressive sculpted face, eyes, brows, nose, lips, ears, hair & beard + animated blinks/gleam ===== */
const HEAD90 = { r: 0.168, k: 0.84 };   /* (the head's radius in the world, and the scale it is built at: v58) */
const SHADE90 = { k: 0.7, az: 48, el: 24, reach: 0.7, d: 0.26 };   /* (default darkness; the occlusion map's cells; how far a hat counts; how far out its cover is looked for) */
const FACE_GEO99 = { eyeAz: 0.34, eyeEl: -0.03, mouthEl: -0.42 };
/* place a local frame flush on the head sphere (az: +X is mage's left, el: +Y up, d: radial offset out from sphere surface) */
function facePt99(H, r, az, el, d) {
  const ce = Math.cos(el), rad = r + d;
  return H.push().t(Math.sin(az) * ce * rad, r + Math.sin(el) * rad, Math.cos(az) * ce * rad).ry(az).rx(-el);
}
/* curved strip of points on the head sphere (for brows, lashes, lips, bangs) */
function faceArc99(r, pts) {
  return pts.map(([az, el, d, rad]) => {
    const ce = Math.cos(el), R = r + d;
    return [Math.sin(az) * ce * R, r + Math.sin(el) * R, Math.cos(az) * ce * R, rad];
  });
}
/* the sculpted head (H: the head's builder, already at 0.84 — so a world size is divided by it): returns its float range */
function headT90(H, c) {
  const R = c.headR90 || HEAD90.r, k = HEAD90.k, r = R / k, n0 = H.n, m0 = H.mat, a0 = H.auto;
  const skin = c.skin || [0.98, 0.87, 0.8];
  const blush = mixc(skin, [0.98, 0.58, 0.58], 0.16);
  const noseTip = mixc(skin, [0.95, 0.64, 0.6], 0.12);
  const hair = c.hair || [0.8, 0.88, 0.98];
  const hairTip = c.hairTip || mixc(hair, [0.88, 0.72, 0.9], 0.48);
  const hLt = mixc(hair, [1, 1, 1], 0.25);
  const hDk = mixc(hair, [0.48, 0.56, 0.76], 0.3);
  const browCol = mixc(hair, [0.22, 0.24, 0.36], 0.52);
  const lashCol = mixc(hair, [0.09, 0.1, 0.17], 0.82);
  const eyeCol = (c.eye || [0.34, 0.56, 0.96]).map(v => clamp(v * 1.12, 0.1, 1));
  const eyeTopCol = scl(eyeCol, 0.5);
  const lipCol = mixc(skin, [0.82, 0.44, 0.48], 0.38);
  const ribbonCol = c.inner || [0.94, 0.96, 1.0];
  const goldCol = c.trim || [0.95, 0.82, 0.46];
  const hStyle = c.hStyle99 || 'waterfall', isMale = !!c.male99;
  const rx = r * (isMale ? 0.94 : 0.9), ry = r * (isMale ? 0.98 : 0.96), rz = r * (isMale ? 0.9 : 0.87), cy = r * 0.98;   /* balanced sculpted oval (stronger jaw & width for heroes!) */
  const jawK = isMale ? 0.095 : 0.16;
  H.auto = null;

  /* 1. Single smooth sculpted head (zero jagged separate chin sphere) */
  H.mat = MAT89.skin;
  const hRows = [], nLat = 16, nLon = 28;
  for (let i = 0; i <= nLat; i++) {
    const el = -Math.PI / 2 + i / nLat * Math.PI, ce = Math.cos(el), se = Math.sin(el);
    const jaw = se < 0 ? 1 - jawK * (-se) * (-se) : 1;
    const row = [];
    for (let j = 0; j <= nLon; j++) {
      const az = j / nLon * TAU;
      row.push([Math.sin(az) * ce * rx * jaw, cy + se * ry, Math.cos(az) * ce * rz * jaw]);
    }
    row[nLon] = row[0].slice();
    hRows.push(row);
  }
  H.grid(hRows, skin, { wrap: true });

  /* helper placing point flush on the smooth oval head surface */
  const onHead = (az, el, d) => {
    const ce = Math.cos(el), se = Math.sin(el), jaw = se < 0 ? 1 - jawK * (-se) * (-se) : 1;
    const px = Math.sin(az) * ce * (rx * jaw + d), py = cy + se * (ry + d), pz = Math.cos(az) * ce * (rz * jaw + d);
    return H.push().t(px, py, pz).ry(az).rx(-el);
  };
  const arcHead = (pts) => pts.map(([az, el, d, rad]) => {
    const ce = Math.cos(el), se = Math.sin(el), jaw = se < 0 ? 1 - jawK * (-se) * (-se) : 1;
    return [Math.sin(az) * ce * (rx * jaw + d), cy + se * (ry + d), Math.cos(az) * ce * (rz * jaw + d), rad];
  });

  /* 2. Ears tucked neatly behind cheeks (long pointed elf ears for Elfsage & Windhero; hidden inside Darklord helm!) */
  if (!hood59(c) && hStyle !== 'helm') {
    const innerEar = mixc(skin, [0.82, 0.5, 0.46], 0.25);
    for (const s of [-1, 1]) {
      if (hStyle === 'elfsage' || hStyle === 'linkcap') {
        onHead(s * 1.44, -0.05, -0.004).ry(s * -0.45).rz(s * -0.25);
        H.push().t(s * 0.04, 0, -0.01).sphere(r * 0.14, skin, { sx: 1.9, sy: 0.48, sz: 0.65, lat: 4, lon: 8 }).pop();
        if (hStyle === 'elfsage') {
          H.mat = MAT89.gold;
          H.push().t(s * 0.008, -r * 0.2, 0.015).sphere(r * 0.045, goldCol, { e: 0.25, lat: 3, lon: 6 }).pop();
          H.mat = MAT89.glow;
          H.push().t(s * 0.008, -r * 0.3, 0.015).sphere(r * 0.052, c.orb || [0.35, 0.86, 0.92], { sx: 0.85, sy: 1.45, sz: 0.85, e: 0.92, lat: 4, lon: 6 }).pop();
          H.mat = MAT89.skin;
        }
        H.pop();
      } else {
        onHead(s * 1.48, -0.08, -0.006).ry(s * -0.16);
        H.sphere(r * 0.12, skin, { sx: 0.45, sy: 1.28, sz: 0.78, lat: 5, lon: 8 });
        H.push().t(s * 0.004, 0, 0.005).sphere(r * 0.068, innerEar, { sx: 0.34, sy: 0.95, sz: 0.55, lat: 4, lon: 6 }).pop();
        H.pop();
      }
    }
  }

  /* 3. Nose, blush (heroines only), and mouth (skipped under full beard/mask/helm!) */
  const acc99 = c.acc99 || 'none';
  const hasMask = hStyle === 'kakashi' || hStyle === 'helm' || acc99 === 'mask', hasFullBeard = hStyle === 'wizard' || acc99 === 'beard';
  if (!hasMask) {
    onHead(0, -0.22, isMale ? 0.018 : 0.012).sphere(r * (isMale ? 0.048 : 0.036), isMale ? mixc(skin, noseTip, 0.4) : noseTip, { sx: isMale ? 0.85 : 0.9, sy: isMale ? 1.05 : 0.72, sz: isMale ? 0.95 : 0.75, lat: 5, lon: 8 }).pop();
  }
  if (!isMale) {
    for (const s of [-1, 1]) onHead(s * 0.52, -0.24, -0.001).sphere(r * 0.115, blush, { sx: 1.32, sy: 0.62, sz: 0.2, lat: 4, lon: 8 }).pop();
  }
  if (!hasMask && !hasFullBeard) {
    if (isMale) {
      H.tube(arcHead([[-0.15, -0.41, 0.006, r * 0.012], [0, -0.418, 0.009, r * 0.014], [0.15, -0.41, 0.006, r * 0.012]]), mixc(skin, [0.5, 0.28, 0.26], 0.48), { seg: 6 });
    } else {
      H.tube(arcHead([[-0.14, -0.4, 0.004, r * 0.012], [-0.06, -0.43, 0.008, r * 0.017], [0.06, -0.43, 0.008, r * 0.017], [0.14, -0.4, 0.004, r * 0.012]]), lipCol, { seg: 6 });
    }
  }

  /* 4. Eyes & brows (hidden cleanly under blindfold & obsidian helm!) */
  if (hStyle !== 'gojo' && hStyle !== 'helm') {
    for (const s of [-1, 1]) {
      const az = s * 0.34, el = -0.03;
      const esy = isMale ? 0.62 : 0.8;
      H.mat = MAT89.eye;
      onHead(az, el, -0.002);
      H.sphere(r * 0.185, [0.97, 0.96, 0.99], { sx: 1.02, sy: esy, sz: 0.32, lat: 6, lon: 10 });
      H.push().t(0, -r * 0.006, r * 0.052).sphere(r * (isMale ? 0.112 : 0.128), eyeCol, { sx: 0.92, sy: isMale ? 0.92 : 1.06, sz: 0.26, lat: 5, lon: 9, e: hStyle === 'witcher' ? 0.38 : 0.14 }).pop();
      H.push().t(0, r * 0.03, r * 0.06).sphere(r * (isMale ? 0.092 : 0.106), eyeTopCol, { sx: 0.95, sy: 0.64, sz: 0.25, lat: 4, lon: 8 }).pop();
      H.push().t(0, 0, r * 0.072).sphere(r * (isMale ? 0.05 : 0.06), [0.07, 0.07, 0.14], { sx: hStyle === 'witcher' ? 0.55 : 0.9, sy: isMale ? 1.15 : 1.06, sz: 0.22, lat: 4, lon: 8 }).pop();
      H.mat = MAT89.glow;
      H.push().t(r * 0.036, r * 0.038, r * 0.088).sphere(r * (isMale ? 0.022 : 0.032), [1, 0.99, 0.98], { sx: 1, sy: 1, sz: 0.35, e: 0.95, lat: 3, lon: 6 }).pop();
      if (!isMale) H.push().t(-r * 0.034, -r * 0.038, r * 0.082).sphere(r * 0.016, [0.92, 0.96, 1], { sx: 1, sy: 1, sz: 0.32, e: 0.8, lat: 3, lon: 5 }).pop();
      H.pop();
      H.mat = MAT89.hair;
      H.tube(arcHead([[az - s * 0.155, el + (isMale ? 0.055 : 0.072), 0.008, r * (isMale ? 0.014 : 0.015)], [az, el + (isMale ? 0.088 : 0.118), 0.012, r * (isMale ? 0.019 : 0.023)], [az + s * 0.18, el + (isMale ? 0.05 : 0.062), 0.008, r * (isMale ? 0.016 : 0.022)]]), lashCol, { seg: 5 });
      const bY0 = isMale ? 0.175 : 0.225, bY1 = isMale ? 0.202 : 0.258, bY2 = isMale ? 0.208 : 0.22, bR = isMale ? (hStyle === 'wizard' ? r * 0.025 : r * 0.019) : r * 0.012;
      const bCol = hStyle === 'wizard' ? mixc(hair, [0.35, 0.37, 0.42], 0.55) : browCol;
      H.tube(arcHead([[s * 0.16, bY0, 0.01, bR], [s * 0.34, bY1, 0.011, bR * 1.05], [s * 0.51, bY2, 0.008, bR * 0.72]]), bCol, { seg: 6 });
    }
  }

  /* Iconic scars / forehead marks (surface-conforming zero-clip arcs!) */
  if (hStyle === 'witcher') {
    H.mat = MAT89.skin;
    H.tube(arcHead([[0.28, 0.26, 0.009, r * 0.01], [0.35, 0.09, 0.011, r * 0.012], [0.41, -0.18, 0.009, r * 0.009]]), [0.68, 0.34, 0.32], { seg: 5 });
  } else if (hStyle === 'potter') {
    H.mat = MAT89.glow;
    H.tube(arcHead([[-0.08, 0.37, 0.012, r * 0.01], [-0.14, 0.31, 0.012, r * 0.009], [-0.08, 0.29, 0.012, r * 0.009], [-0.15, 0.22, 0.012, r * 0.007]]), [0.95, 0.42, 0.22], { seg: 4 });
  } else if (hStyle === 'kakashi') {
    H.mat = MAT89.skin;
    H.tube(arcHead([[0.34, 0.19, 0.01, r * 0.01], [0.34, -0.09, 0.011, r * 0.01]]), [0.68, 0.36, 0.34], { seg: 4 });
  }

  /* 5. ZERO-CLIPPING SCULPTED HAIR SHELLS (parametric H.grid — mathematically impossible to clip into the face!) */
  H.mat = MAT89.hair;
  const hPt = (az, el, pad, wave) => {
    const ce = Math.cos(el), se = Math.sin(el), kH = 1 + (wave || 0);
    return [Math.sin(az) * ce * (rx * 1.07 + pad) * kH, cy + se * (ry * 1.06 + pad), Math.cos(az) * ce * (rz * 1.07 + pad) * kH];
  };
  /* (a) Crown & back scalp dome — stops strictly at the high hairline in front, wraps seamlessly down the nape behind */
  const cCols = 32, cRows = 12, cGrid = [];
  const elMinOf = (az) => {
    const a = Math.abs(az);
    if (a < 1.05) return 0.54 - 0.16 * (a / 1.05) * (a / 1.05);   /* high clean forehead opening — 0% chance of touching eyes/brows! */
    const t = clamp((a - 1.05) / 0.75, 0, 1);
    return 0.38 - 0.92 * t * t;                                    /* sweeps smoothly behind ears down to -0.54 at the nape */
  };
  for (let i = 0; i <= cRows; i++) {
    const v = i / cRows, row = [];
    for (let j = 0; j <= cCols; j++) {
      const az = -Math.PI + j / cCols * TAU;
      const e0 = elMinOf(az), el = lerp(e0, Math.PI * 0.49, v);
      const ridge = 0.018 * Math.sin(az * 10) * (1 - v) * (Math.abs(az) > 0.9 ? 1 : 0.35);
      row.push(hPt(az, el, 0.012 + 0.008 * Math.sin(v * Math.PI), ridge));
    }
    row[cCols] = row[0].slice();
    cGrid.push(row);
  }
  if (hStyle !== 'helm' && hStyle !== 'monk') {
    H.grid(cGrid, (i, j) => {
      const az = -Math.PI + j / cCols * TAU;
      /* Doctor Strange signature crisp silver-grey temple streaks! */
      if (hStyle === 'strange' && i < 6 && Math.abs(az) > 1.05 && Math.abs(az) < 1.65) return hLt;
      return i > cRows * 0.65 ? hLt : i < 3 ? hDk : hair;
    }, { wrap: true });
  }

  /* (b) Bangs curtain (or swept forehead hairline for heroes!) */
  const skipBangs = hStyle === 'strange' || hStyle === 'witcher' || hStyle === 'gojo' || hStyle === 'kakashi' || hStyle === 'helm' || hStyle === 'flash' || hStyle === 'monk' || hStyle === 'samurai' || hStyle === 'pharaoh';
  if (!skipBangs) {
    const bCols = 22, bRows = 6, bGrid = [];
    for (let i = 0; i <= bRows; i++) {
      const v = i / bRows, row = [];
      for (let j = 0; j <= bCols; j++) {
        const u = j / bCols, az = lerp(-0.92, 0.92, u);
        const notch = hStyle === 'hime' || hStyle === 'shrine' ? 0.015 * Math.sin(u * Math.PI * 5) : hStyle === 'potter' ? 0.095 * Math.sin(u * Math.PI * 6) : 0.05 * Math.sin(u * Math.PI * 4 - 0.5) * Math.sin(u * Math.PI);
        const part = hStyle === 'hime' || hStyle === 'elfsage' || hStyle === 'shrine' ? 0.0 : hStyle === 'bob' ? 0.095 * Math.exp(-Math.pow((az + 0.22) / 0.18, 2)) : hStyle === 'wizard' || hStyle === 'linkcap' || hStyle === 'alch' ? 0.12 * Math.exp(-Math.pow(az / 0.24, 2)) : 0.075 * Math.exp(-Math.pow((az - 0.14) / 0.16, 2));
        const eBot = (hStyle === 'hime' || hStyle === 'elfsage' || hStyle === 'shrine' ? 0.25 : hStyle === 'potter' ? 0.29 : 0.28) + 0.08 * Math.pow(Math.abs(az) / 0.92, 2) + notch + part;
        const el = lerp(0.84, eBot, v);
        const pad = 0.012 + 0.01 * v * (1 - 0.35 * v);
        row.push(hPt(az, el, pad, 0.008 * v * Math.sin(u * Math.PI * 6)));
      }
      bGrid.push(row);
    }
    H.grid(bGrid, (i) => (i < 2 ? hLt : hair));
  }

  /* (c) Face-framing cheek locks (heroines & long-haired wizards/witchers!) */
  const wantsCheekLocks = (!isMale || hStyle === 'wizard' || hStyle === 'witcher' || hStyle === 'linkcap' || hStyle === 'alch') && hStyle !== 'helm' && hStyle !== 'monk' && hStyle !== 'hood';
  if (wantsCheekLocks) {
    for (const s of [-1, 1]) {
      const lRows = 8, lCols = 4, lGrid = [];
      for (let i = 0; i <= lRows; i++) {
        const v = i / lRows, row = [];
        const elC = lerp(0.46, hStyle === 'bob' ? -0.52 : -0.82, v);
        const azC = s * lerp(1.06, 0.82, Math.pow(v, 0.8));
        const hw = lerp(0.14, 0.025, Math.pow(v, 1.3));
        const pad = 0.022 + 0.01 * Math.sin(v * Math.PI);
        for (let j = 0; j <= lCols; j++) {
          const w = (j / lCols - 0.5) * 2;
          const az = azC + w * hw;
          const yExtra = v > 0.45 && hStyle !== 'bob' ? -(v - 0.45) * 0.11 : 0;
          const p = hPt(az, Math.max(-0.65, elC), pad + (1 - w * w) * 0.008, 0);
          p[1] += yExtra;
          row.push(p);
        }
        lGrid.push(row);
      }
      H.grid(lGrid, (i) => (i < 3 ? hair : mixc(hair, hairTip, (i - 2) / 6)));
    }
  }

  /* (d) Back-hair curtain (short & crisp for men, flowing for women/wizards/witchers; skipped inside helm!) */
  const bkCols = 24, bkRows = 9, bkGrid = [];
  const yBotBase = hStyle === 'gojo' || hStyle === 'kakashi' || hStyle === 'strange' || hStyle === 'potter' || hStyle === 'flash' || hStyle === 'linkcap' || hStyle === 'alch' ? 0.07 : hStyle === 'bob' ? -0.02 : hStyle === 'twintail' || hStyle === 'elfsage' || hStyle === 'catears' ? -0.1 : hStyle === 'witch' ? -0.16 : -0.22;
  for (let i = 0; i <= bkRows; i++) {
    const v = i / bkRows, row = [];
    for (let j = 0; j <= bkCols; j++) {
      const u = j / bkCols, ang = lerp(-1.42, 1.42, u);
      const az = Math.PI - ang;
      const arch = 1 - Math.abs(ang) / 1.42;
      const scallop = 0.018 * Math.sin(u * Math.PI * 6) * v;
      const yTop = cy + 0.06, yBot = yBotBase - (isMale && yBotBase > 0 ? 0.02 : (hStyle === 'bob' ? 0.03 : 0.09)) * arch + scallop;
      const y = lerp(yTop, yBot, v);
      const flare = 1 + (hStyle === 'witch' ? 0.28 : yBotBase > 0 ? 0.06 : hStyle === 'bob' ? 0.16 : 0.22) * v * v;
      const radX = (rx * 1.07 + 0.016) * flare * (1 - 0.06 * v * Math.abs(Math.sin(ang * 3)));
      const radZ = (rz * 1.07 + 0.016) + (yBotBase > 0 ? 0.025 : 0.075) * v * v + 0.02 * arch * v + 0.009 * Math.sin(u * Math.PI * 7) * v;
      row.push([Math.sin(az) * radX, y, Math.cos(az) * radZ]);
    }
    bkGrid.push(row);
  }
  if (hStyle !== 'helm' && hStyle !== 'monk') H.grid(bkGrid, (i) => (i < 3 ? hair : mixc(hair, hairTip, (i - 2) / 7)));

  /* helper for sharp tapered flat anime blade-spikes (wide overlapping base -> razor-crisp tip!) */
  const spike = (az, el, len, w, bendX, bendY, col, bendZ) => {
    const p0 = hPt(az, el, -0.006, 0), ce = Math.cos(el), se = Math.sin(el);
    const nx = Math.sin(az) * ce, ny = se, nz = Math.cos(az) * ce;
    /* tangent vectors perpendicular to outward direction for crisp diamond blade width */
    let tx = Math.cos(az), ty = 0, tz = -Math.sin(az);
    let ux = ny * tz - nz * ty, uy = nz * tx - nx * tz, uz = nx * ty - ny * tx;
    const ul = Math.hypot(ux, uy, uz) || 1; ux /= ul; uy /= ul; uz /= ul;
    const tip = [p0[0] + nx * len + (bendX || 0), p0[1] + ny * len + (bendY || 0), p0[2] + nz * len + (bendZ || 0)];
    const mid = [(p0[0] + tip[0]) * 0.45 + nx * len * 0.12, (p0[1] + tip[1]) * 0.45 + ny * len * 0.12, (p0[2] + tip[2]) * 0.45 + nz * len * 0.12];
    const mkRing = (ctr, hw, hd) => [
      [ctr[0] - tx * hw, ctr[1] - ty * hw, ctr[2] - tz * hw],
      [ctr[0] + ux * hd, ctr[1] + uy * hd, ctr[2] + uz * hd],
      [ctr[0] + tx * hw, ctr[1] + ty * hw, ctr[2] + tz * hw],
      [ctr[0] - ux * hd, ctr[1] - uy * hd, ctr[2] - uz * hd],
      [ctr[0] - tx * hw, ctr[1] - ty * hw, ctr[2] - tz * hw]
    ];
    H.grid([mkRing(p0, w, w * 0.56), mkRing(mid, w * 0.62, w * 0.34), [tip, tip, tip, tip, tip]], (i) => (i === 0 ? mixc(col || hair, hDk, 0.2) : col || hair), { wrap: true });
  };

  /* (e) Signature hairstyle ornaments, beards, glasses, blindfolds, masks, crowns, helmets & hats! */
  const bz = -(rz * 1.07 + 0.036), by = cy + 0.03;
  if (hStyle === 'halo') {
    /* Celestial floating golden halo ring cleanly above crown! */
    H.mat = MAT89.glow;
    const hl = []; for (let i = 0; i <= 20; i++) { const a = i / 20 * TAU; hl.push([Math.cos(a) * r * 0.68, cy + ry * 1.38, Math.sin(a) * r * 0.56 - 0.03, r * 0.042]); }
    H.tube(hl, goldCol, { seg: 5, e: 0.9 });
  } else if (hStyle === 'wings') {
    /* Twin sculpted golden/ivory valkyrie wing hairpins flanking temples! */
    H.mat = MAT89.gold;
    for (const s of [-1, 1]) {
      H.push().t(s * rx * 1.02, cy + ry * 0.25, -0.02).ry(s * -0.35).rz(s * 0.25);
      for (let wi = 0; wi < 3; wi++) H.push().t(s * (0.04 + wi * 0.022), wi * 0.034, -wi * 0.022).rz(s * (0.45 - wi * 0.14)).sphere(r * (0.14 - wi * 0.02), wi === 0 ? goldCol : [0.98, 0.97, 0.94], { sx: 1.7, sy: 0.42, sz: 0.18, e: 0.28, lat: 3, lon: 6 }).pop();
      H.pop();
    }
  } else if (hStyle === 'crown') {
    /* Regal golden spiked royal crown seated cleanly above brow! */
    H.mat = MAT89.gold;
    H.lathe([[rx * 0.98, cy + ry * 0.68], [rx * 1.04, cy + ry * 0.92]], goldCol, { seg: 18, e: 0.28 });
    for (let ci = 0; ci < 7; ci++) {
      const a = ci / 7 * TAU, h = ci % 2 === 0 ? r * 0.44 : r * 0.26;
      H.push().t(Math.sin(a) * rx * 1.0, cy + ry * 0.9, Math.cos(a) * rz * 1.0).cyl(4, r * 0.12, 0.0, h, goldCol, { e: 0.28 }).pop();
      if (ci % 2 === 0) { H.mat = MAT89.glow; H.push().t(Math.sin(a) * rx * 1.04, cy + ry * 0.8, Math.cos(a) * rz * 1.04).sphere(r * 0.055, c.orb || [1, 0.3, 0.4], { e: 0.9, lat: 3, lon: 5 }).pop(); H.mat = MAT89.gold; }
    }
  } else if (hStyle === 'foxears') {
    /* Tall pointed kitsune fox ears with crisp dark/gold tips! */
    H.mat = MAT89.hair;
    for (const s of [-1, 1]) {
      H.push().t(s * rx * 0.56, cy + ry * 0.94, 0.0).rz(-s * 0.32).rx(0.1);
      H.cyl(4, r * 0.24, 0.0, r * 0.72, hair, { sx: 1.0, sz: 0.58 });
      H.push().t(0, r * 0.2, r * 0.045).cyl(4, r * 0.12, 0.0, r * 0.36, [0.96, 0.92, 0.88], { sx: 1.0, sz: 0.42 }).pop();
      H.push().t(0, r * 0.56, 0).cyl(4, r * 0.1, 0.0, r * 0.24, c.mantle || [0.15, 0.12, 0.12], { sx: 1.0, sz: 0.55 }).pop();
      H.pop();
    }
  } else if (hStyle === 'horns') {
    /* Curved obsidian/accent demon horns rising gracefully from temples! */
    H.mat = MAT89.cloth;
    const hCol = [0.12, 0.09, 0.14];
    for (const s of [-1, 1]) {
      H.tube([[s * rx * 0.52, cy + ry * 0.72, 0.06, r * 0.13], [s * rx * 0.92, cy + ry * 1.15, 0.04, r * 0.095], [s * rx * 0.98, cy + ry * 1.55, -0.06, r * 0.055], [s * rx * 0.78, cy + ry * 1.72, -0.14, r * 0.015]], (i) => (i >= 2 ? (c.trim || hCol) : hCol), { seg: 6 });
    }
  } else if (hStyle === 'pharaoh') {
    /* Royal gold-and-lapis nemes circlet with glowing cobra crest! */
    H.mat = MAT89.gold;
    const nRows = [];
    for (let i = 0; i <= 3; i++) {
      const v = i / 3, el = lerp(0.18, 0.98, v), row = [];
      for (let j = 0; j <= 20; j++) { const az = -Math.PI + j / 20 * TAU; row.push(hPt(az, el, 0.02 + 0.018 * (1 - v) * (Math.abs(Math.sin(az)) > 0.7 ? 1 : 0), 0)); }
      nRows.push(row);
    }
    H.grid(nRows, (i) => (i % 2 === 0 ? goldCol : (c.mantle || [0.12, 0.32, 0.68])), { wrap: true });
    H.mat = MAT89.glow;
    H.push().t(0, cy + ry * 0.62, rz * 1.16).sphere(r * 0.075, c.orb || goldCol, { sx: 0.75, sy: 1.4, sz: 0.55, e: 0.9, lat: 4, lon: 6 }).pop();
  } else if (hStyle === 'pirate') {
    /* Wide captain tricorn hat with gold trim & front emblem! */
    const pCol = c.mantle || [0.12, 0.14, 0.2];
    H.mat = MAT89.cloth;
    H.push().t(0, cy + ry * 0.76, -0.02).rx(-0.08);
    H.lathe([[0.18, 0.0], [0.22, 0.16], [0.14, 0.26]], pCol, { seg: 18 });
    H.lathe([[0.175, 0.0], [0.36, -0.02], [0.42, 0.09], [0.38, 0.11]], (i) => (i >= 2 ? goldCol : pCol), { seg: 3, dy: (a, y, i) => (i >= 2 ? 0.06 : 0) });
    H.mat = MAT89.glow; H.push().t(0, 0.08, 0.21).sphere(r * 0.06, goldCol, { e: 0.3, lat: 3, lon: 6 }).pop();
    H.pop();
  } else if (hStyle === 'beret') {
    /* Stylish tilted artist/duelist beret with feather plume! */
    H.mat = MAT89.cloth;
    H.push().t(0.03, cy + ry * 0.88, -0.02).rz(-0.24);
    H.lathe([[0.175, -0.02], [0.265, 0.04], [0.22, 0.11], [0.02, 0.13]], c.mantle || c.robe, { seg: 18 });
    H.push().t(-0.18, 0.08, -0.02).rz(0.75).sphere(r * 0.45, goldCol, { sx: 0.24, sy: 1.0, sz: 0.12, lat: 3, lon: 6 }).pop();
    H.pop();
  } else if (hStyle === 'hood') {
    /* Sleek open-face battle hood framing brows cleanly (0% face clipping!) */
    H.mat = MAT89.cloth;
    const hdRows = [];
    for (let i = 0; i <= 5; i++) {
      const v = i / 5, el = lerp(-0.55, 1.38, v), row = [];
      for (let j = 0; j <= 18; j++) {
        const u = j / 18, az = lerp(0.72, TAU - 0.72, u);
        row.push(hPt(az, el, 0.046 + 0.014 * Math.sin(v * Math.PI), 0));
      }
      hdRows.push(row);
    }
    H.grid(hdRows, (i, j) => (j === 0 || j === 18 ? (c.trim || c.robe) : (c.mantle || c.robe)));
  } else if (hStyle === 'tophat') {
    /* Tall Victorian magician top hat with silk band! */
    H.mat = MAT89.cloth;
    H.push().t(0, cy + ry * 0.84, -0.02).rx(-0.08);
    H.lathe([[0.17, -0.01], [0.3, -0.02], [0.31, -0.005], [0.17, 0.01]], [0.08, 0.08, 0.11], { seg: 20 });
    H.lathe([[0.165, 0.0], [0.175, 0.28], [0.19, 0.42], [0.02, 0.43]], [0.08, 0.08, 0.11], { seg: 20 });
    H.mat = MAT89.silk; H.lathe([[0.172, 0.006], [0.174, 0.075]], c.mantle || c.robe, { seg: 20 });
    H.pop();
  } else if (hStyle === 'samurai') {
    /* Samurai topknot chonmage + sculpted golden horned kabuto crest! */
    H.mat = MAT89.hair;
    H.push().t(0, cy + ry * 1.12, -0.08).rx(-0.45).cyl(8, r * 0.16, r * 0.11, r * 0.34, hair).pop();
    H.mat = MAT89.gold;
    const hRows = []; for (let i = 0; i <= 2; i++) { const row = []; for (let j = 0; j <= 20; j++) row.push(hPt(-Math.PI + j / 20 * TAU, lerp(0.28, 0.48, i / 2), 0.018, 0)); hRows.push(row); }
    H.grid(hRows, () => c.mantle || [0.12, 0.12, 0.15], { wrap: true });
    for (const s of [-1, 1]) H.tube([[0, cy + ry * 0.56, rz * 1.14, r * 0.036], [s * r * 0.42, cy + ry * 0.88, rz * 1.08, r * 0.028], [s * r * 0.72, cy + ry * 1.24, rz * 0.88, r * 0.012]], goldCol, { seg: 5 });
  } else if (hStyle === 'monk') {
    /* Clean shaven temple monk with sacred forehead mark & snug connected prayer-bead necklace! */
    H.mat = MAT89.glow;
    H.push().t(0, cy + ry * 0.42, rz * 1.02).sphere(r * 0.055, c.orb || goldCol, { sx: 0.75, sy: 1.45, sz: 0.3, e: 0.92, lat: 3, lon: 6 }).pop();
    const beadCord = [];
    for (let bi = 0; bi <= 12; bi++) {
      const a = bi / 12 * TAU;
      beadCord.push([Math.sin(a) * rx * 0.56, cy - ry * 0.96, Math.cos(a) * rz * 0.58, r * 0.025]);
      if (bi < 12) H.push().t(Math.sin(a) * rx * 0.56, cy - ry * 0.96, Math.cos(a) * rz * 0.58).sphere(r * 0.088, bi % 2 ? goldCol : (c.orb || goldCol), { e: 0.32, lat: 3, lon: 5 }).pop();
    }
    H.mat = MAT89.cloth; H.tube(beadCord, [0.3, 0.16, 0.1], { seg: 4 });
  } else if (hStyle === 'tiara') {
    /* Scarlet: iconic crimson W-shaped mystic crown tiara seated cleanly in front of bangs! */
    H.mat = MAT89.gold;
    const tCol = [0.86, 0.12, 0.2];
    const crown = arcHead([[-0.68, 0.24, 0.036, r * 0.032], [-0.42, 0.56, 0.04, r * 0.046], [-0.18, 0.34, 0.04, r * 0.036], [0, 0.72, 0.042, r * 0.05], [0.18, 0.34, 0.04, r * 0.036], [0.42, 0.56, 0.04, r * 0.046], [0.68, 0.24, 0.036, r * 0.032]]);
    H.tube(crown, tCol, { seg: 6, e: 0.35 });
    H.mat = MAT89.glow;
    H.push().t(0, cy + Math.sin(0.5) * (ry + 0.042), Math.cos(0.5) * (rz + 0.042)).sphere(r * 0.06, c.orb || [1, 0.22, 0.36], { e: 0.95, lat: 3, lon: 6 }).pop();
  } else if (hStyle === 'icebraid') {
    /* Icequeen: delicate crystalline cyan snowflake tiara on crown! */
    H.mat = MAT89.glow;
    H.tube(arcHead([[-0.56, 0.42, 0.02, r * 0.018], [-0.28, 0.58, 0.022, r * 0.026], [0, 0.74, 0.024, r * 0.038], [0.28, 0.58, 0.022, r * 0.026], [0.56, 0.42, 0.02, r * 0.018]]), c.trim || [0.86, 0.97, 1], { seg: 5, e: 0.72 });
    for (const [az, el, sc] of [[-0.28, 0.68, 0.05], [0, 0.86, 0.07], [0.28, 0.68, 0.05]]) {
      const p = hPt(az, el, 0.022, 0); H.push().t(p[0], p[1], p[2]).sphere(r * sc * 3.8, c.orb || [0.62, 0.94, 1], { sx: 0.55, sy: 1.4, sz: 0.4, e: 0.9, lat: 3, lon: 5 }).pop();
    }
  } else if (hStyle === 'shrine') {
    /* Sunpriest: classic crimson shrine maiden ribbon bow & gold pin on back hair! */
    H.mat = MAT89.silk;
    const rib = c.mantle || [0.78, 0.14, 0.16];
    for (const s of [-1, 1]) H.push().t(s * r * 0.28, by + 0.04, bz).rz(s * 0.22).ry(s * 0.2).sphere(r * 0.22, rib, { sx: 1.45, sy: 0.7, sz: 0.36, lat: 4, lon: 7 }).pop();
    H.mat = MAT89.gold;
    H.push().t(0, by + 0.04, bz - 0.016).sphere(r * 0.085, goldCol, { e: 0.26, lat: 4, lon: 6 }).pop();
    for (const s of [-1, 1]) H.push().t(s * rx * 0.78, cy + ry * 0.52, rz * 0.45).rz(s * -0.4).sphere(r * 0.14, goldCol, { sx: 1.5, sy: 0.38, sz: 0.24, e: 0.26, lat: 3, lon: 6 }).pop();
  } else if (hStyle === 'catears') {
    /* Shadowcat: cute gothic black cat-ear headband with rose inner ears + twin side bows! */
    H.mat = MAT89.cloth;
    for (const s of [-1, 1]) {
      H.push().t(s * rx * 0.56, cy + ry * 0.92, 0.02).rz(-s * 0.36).rx(0.12);
      H.cyl(4, r * 0.26, 0.0, r * 0.56, [0.1, 0.09, 0.14], { sx: 1.0, sz: 0.6 });
      H.push().t(0, r * 0.18, r * 0.045).cyl(4, r * 0.14, 0.0, r * 0.32, c.trim || [0.9, 0.26, 0.42], { sx: 1.0, sz: 0.45 }).pop();
      H.pop();
    }
    H.mat = MAT89.silk;
    for (const s of [-1, 1]) {
      H.push().t(s * rx * 0.92, cy + ry * 0.24, -rz * 0.85).ry(s * 0.55).rz(s * -0.18);
      for (const d of [-1, 1]) H.push().t(d * r * 0.15, 0, 0).rz(d * 0.28).sphere(r * 0.165, c.trim || [0.9, 0.26, 0.42], { sx: 1.3, sy: 0.65, sz: 0.38, lat: 4, lon: 7 }).pop();
      H.pop();
    }
  } else if (hStyle === 'linkcap') {
    /* Windhero: iconic long floppy emerald hero cap! */
    const capCol = c.robe || [0.16, 0.49, 0.26];
    H.mat = MAT89.cloth;
    H.push().t(0, cy + ry * 0.36, -0.02).rx(-0.32);
    H.lathe([[0.215, -0.02], [0.222, 0.045], [0.19, 0.14], [0.12, 0.24], [0.055, 0.34]], capCol, { seg: 20 });
    H.tube([[0, 0.28, -0.02, 0.072], [0.01, 0.28, -0.18, 0.052], [0.02, 0.18, -0.34, 0.032], [0.02, 0.0, -0.44, 0.014]], capCol, { seg: 8 });
    H.lathe([[0.226, -0.018], [0.228, 0.042]], c.trim || [0.9, 0.74, 0.3], { seg: 20, e: 0.12 });
    H.pop();
  } else if (hStyle === 'flash') {
    /* Thunder: golden-blonde flared anime blade-spikes + dark navy headband! */
    H.mat = MAT89.cloth;
    const hb = [];
    for (let i = 0; i <= 2; i++) { const row = []; for (let j = 0; j <= 24; j++) row.push(hPt(-Math.PI + j / 24 * TAU, lerp(0.24, 0.4, i / 2), 0.015, 0)); hb.push(row); }
    H.grid(hb, () => c.inner || [0.13, 0.17, 0.26], { wrap: true });
    H.mat = MAT89.gold;
    H.push().t(0, cy + Math.sin(0.32) * (ry + 0.024), Math.cos(0.32) * (rz + 0.029)).rx(-0.32).box(r * 0.84, r * 0.24, 0.022, [0.78, 0.82, 0.88], { e: 0.24 }).pop();
    H.mat = MAT89.hair;
    for (const [az, el, len, w, bx, by2, bz2] of [
      [-1.0, 0.56, 0.14, 0.068, -0.08, 0.04, -0.02], [-0.45, 0.82, 0.16, 0.072, -0.04, 0.065, 0.02],
      [0.05, 0.96, 0.165, 0.074, 0.0, 0.07, 0.01], [0.5, 0.82, 0.16, 0.072, 0.045, 0.065, 0.02],
      [1.05, 0.56, 0.14, 0.068, 0.085, 0.04, -0.02], [1.7, 0.52, 0.15, 0.068, 0.095, 0.01, -0.04],
      [-1.7, 0.52, 0.15, 0.068, -0.095, 0.01, -0.04], [2.6, 0.65, 0.14, 0.066, 0.04, 0.02, -0.05], [-2.6, 0.65, 0.14, 0.066, -0.04, 0.02, -0.05]
    ]) spike(az, el, len, w, bx, by2, hLt, bz2);
  } else if (hStyle === 'alch') {
    /* Flamealch: golden-blonde swept bangs + signature curved antenna ahoge tuft! */
    H.mat = MAT89.hair;
    H.tube([[0.0, cy + ry * 1.05, 0.04, 0.024], [0.02, cy + ry * 1.48, 0.08, 0.018], [0.07, cy + ry * 1.62, 0.02, 0.012], [0.11, cy + ry * 1.45, -0.04, 0.005]], hLt, { seg: 6 });
    H.mat = MAT89.cloth;
    H.push().t(0, by + 0.01, bz + 0.008).sphere(r * 0.1, [0.16, 0.14, 0.12], { sx: 1.3, sy: 0.7, sz: 0.6, lat: 4, lon: 6 }).pop();
  } else if (hStyle === 'helm') {
    /* Darklord: imposing matte obsidian armored helm, flared neck skirt, spine crest & glowing crimson visor! */
    H.mat = MAT89.cloth;
    const hlk = [0.07, 0.07, 0.1], trimM = c.trim || [0.52, 0.54, 0.6];
    const dmRows = [];
    for (let i = 0; i <= 7; i++) {
      const v = i / 7, el = lerp(-0.88, 1.38, v), row = [];
      const flare = v < 0.25 ? 1.24 - 0.96 * v : 1.0;
      for (let j = 0; j <= 24; j++) {
        const az = -Math.PI + j / 24 * TAU;
        const backExt = Math.cos(az) < 0 && v < 0.45 ? (1 - v / 0.45) * 0.065 : 0;
        const ce = Math.cos(el), se = Math.sin(el);
        row.push([Math.sin(az) * ce * (rx * 1.14 * flare), cy + se * (ry * 1.12), Math.cos(az) * ce * (rz * 1.14 * flare) - backExt]);
      }
      dmRows.push(row);
    }
    H.grid(dmRows, () => hlk, { wrap: true });
    H.mat = MAT89.gold;
    H.tube([[0, cy + ry * 0.9, 0.14, 0.022], [0, cy + ry * 1.18, 0.02, 0.028], [0, cy + ry * 1.08, -0.14, 0.024], [0, cy + 0.02, -0.22, 0.018]], trimM, { seg: 6 });
    H.mat = MAT89.glow;
    for (const s of [-1, 1]) H.push().t(s * r * 0.34, cy + r * 0.04, rz * 1.15).ry(s * 0.22).rz(s * 0.18).box(r * 0.44, r * 0.11, 0.028, c.orb || [1, 0.18, 0.2], { e: 0.95 }).pop();
    H.mat = MAT89.gold;
    H.push().t(0, cy - r * 0.34, rz * 1.12).cyl(3, r * 0.28, r * 0.06, r * 0.32, [0.16, 0.16, 0.22]).pop();
    for (const s of [-1, 1]) H.push().t(s * r * 0.14, cy - r * 0.36, rz * 1.17).rz(s * 0.25).box(0.014, r * 0.24, 0.02, trimM, { e: 0.2 }).pop();
  } else if (hStyle === 'witch') {
    /* Crimson Witch: tilted pointed witch hat with ruby buckle */
    const hatCol = c.mantle || [0.14, 0.12, 0.16], bandCol = c.robe || [0.72, 0.14, 0.2];
    H.mat = MAT89.cloth;
    H.push().t(0, cy + ry * 0.86, -0.02).rx(-0.14).rz(-0.08);
    H.lathe([[0.155, -0.02], [0.27, -0.035], [0.41, -0.055], [0.42, -0.044], [0.27, -0.02], [0.155, 0.005]], hatCol, { seg: 24, dy: (a, y, i) => (i >= 2 && i <= 3 ? 0.024 * Math.sin(a * 2 + 0.5) : 0) });
    H.lathe([[0.17, 0.0], [0.152, 0.11], [0.112, 0.22], [0.068, 0.34], [0.032, 0.44]], hatCol, { seg: 20 });
    H.tube([[0.0, 0.4, 0.0, 0.035], [0.02, 0.48, -0.05, 0.022], [0.04, 0.5, -0.14, 0.012], [0.05, 0.43, -0.2, 0.003]], hatCol, { seg: 7 });
    H.mat = MAT89.silk;
    H.lathe([[0.174, 0.004], [0.162, 0.058]], bandCol, { seg: 20 });
    H.mat = MAT89.gold;
    H.push().t(0, 0.03, 0.17).box(0.052, 0.042, 0.016, goldCol, { e: 0.2 }).pop();
    H.mat = MAT89.glow;
    H.push().t(0, 0.03, 0.18).sphere(0.016, c.orb || [1, 0.52, 0.16], { e: 0.9, lat: 3, lon: 6 }).pop();
    H.pop();
  } else if (hStyle === 'wizard') {
    /* Greybeard (Gandalf tribute): tall weathered storm-grey pointed wizard hat + flowing silver-white beard & mustache! */
    const hatCol = c.mantle || [0.28, 0.31, 0.36], bandCol = [0.2, 0.22, 0.26];
    H.mat = MAT89.cloth;
    H.push().t(0, cy + ry * 0.85, -0.02).rx(-0.1).rz(0.04);
    H.lathe([[0.165, -0.02], [0.3, -0.035], [0.46, -0.06], [0.47, -0.048], [0.3, -0.02], [0.165, 0.006]], hatCol, { seg: 24, dy: (a, y, i) => (i >= 2 && i <= 3 ? 0.03 * Math.sin(a * 2 + 1.0) : 0) });
    H.lathe([[0.185, 0.0], [0.168, 0.14], [0.122, 0.29], [0.072, 0.44], [0.034, 0.56]], hatCol, { seg: 20 });
    H.tube([[0.0, 0.52, 0.0, 0.038], [-0.02, 0.62, -0.08, 0.024], [-0.04, 0.61, -0.19, 0.012], [-0.05, 0.51, -0.25, 0.004]], hatCol, { seg: 7 });
    H.mat = MAT89.silk;
    H.lathe([[0.188, 0.006], [0.175, 0.06]], bandCol, { seg: 20 });
    H.pop();
    /* Layered flowing silver-white beard curtain cleanly draping down from jawline to chest */
    H.mat = MAT89.hair;
    const bdRows = [], bdCols = 14;
    for (let i = 0; i <= 7; i++) {
      const v = i / 7, row = [];
      for (let j = 0; j <= bdCols; j++) {
        const u = j / bdCols, az = lerp(-0.98, 0.98, u), ca = Math.cos(az / 0.98 * Math.PI * 0.5);
        const y = lerp(cy - 0.068, cy - 0.52 - 0.08 * ca, v) + 0.018 * Math.sin(u * Math.PI * 5) * v;
        const radX = (rx * 0.9 + 0.014) * lerp(1.0, 0.42, Math.pow(v, 1.35));
        const radZ = (rz * 0.92 + 0.018) + 0.026 * Math.sin(v * Math.PI * 0.85) * ca + 0.01 * Math.sin(u * Math.PI * 7) * v;
        row.push([Math.sin(az) * radX, y, Math.cos(az) * radZ]);
      }
      bdRows.push(row);
    }
    H.grid(bdRows, (i) => (i < 2 ? hLt : mixc(hair, hairTip, i / 7)));
    /* Thick swept mustache over mouth */
    for (const s of [-1, 1]) H.tube(arcHead([[s * 0.02, -0.32, 0.022, r * 0.048], [s * 0.16, -0.35, 0.022, r * 0.042], [s * 0.34, -0.44, 0.02, r * 0.03]]), hLt, { seg: 6 });
  } else if (hStyle === 'potter') {
    /* Academy: tousled overlapping messy dark hair wedges + round gold wire-rim glasses! */
    for (const [az, el, len, w, bx, by2, bz2] of [
      [-0.68, 0.72, 0.088, 0.056, -0.055, 0.01, 0.03], [-0.28, 0.78, 0.092, 0.06, -0.03, 0.015, 0.038],
      [0.14, 0.82, 0.094, 0.06, 0.02, 0.02, 0.035], [0.56, 0.74, 0.088, 0.058, 0.05, 0.015, 0.03],
      [-1.08, 0.56, 0.084, 0.05, -0.04, 0.005, 0.01], [1.1, 0.54, 0.082, 0.05, 0.045, 0.005, 0.01],
      [-0.4, 1.1, 0.08, 0.056, -0.045, 0.035, 0.01], [0.35, 1.08, 0.086, 0.058, 0.05, 0.035, 0.01],
      [0.0, 1.24, 0.082, 0.056, 0.02, 0.04, -0.02], [2.4, 0.55, 0.082, 0.054, 0.03, -0.01, -0.02],
      [-2.45, 0.52, 0.08, 0.052, -0.03, -0.01, -0.02]
    ]) {
      spike(az, el, len, w, bx, by2, hair, bz2);
    }
    /* Round gold wire-rim glasses cleanly floating in front of eyes (d = +0.032) */
    H.mat = MAT89.gold;
    for (const s of [-1, 1]) {
      const ring = [], eAz = s * 0.34, eEl = -0.03;
      const cce = Math.cos(eEl), cse = Math.sin(eEl);
      const cx0 = Math.sin(eAz) * cce * (rx + 0.03), cy0 = cy + cse * (ry + 0.03), cz0 = Math.cos(eAz) * cce * (rz + 0.03);
      for (let i = 0; i <= 14; i++) {
        const a = i / 14 * TAU;
        ring.push([cx0 + Math.cos(a) * r * 0.24, cy0 + Math.sin(a) * r * 0.22, cz0 - Math.cos(a) * s * 0.008, r * 0.014]);
      }
      H.tube(ring, goldCol, { seg: 4, e: 0.24 });
      H.tube([[cx0 + s * r * 0.24, cy0 + r * 0.02, cz0 - 0.01, r * 0.012], [s * rx * 1.02, cy + 0.02, 0.0, r * 0.01]], goldCol, { seg: 4, e: 0.2 });
    }
    H.tube(arcHead([[-0.12, -0.01, 0.034, r * 0.012], [0, 0.01, 0.038, r * 0.012], [0.12, -0.01, 0.034, r * 0.012]]), goldCol, { seg: 4, e: 0.24 });
  } else if (hStyle === 'gojo') {
    /* Blindfold: matte obsidian fabric blindfold + seamless razor-sharp anime crown spikes! */
    H.mat = MAT89.cloth;
    const bfRows = [], bfCols = 28;
    for (let i = 0; i <= 4; i++) {
      const v = i / 4, el = lerp(-0.18, 0.2, v), row = [];
      for (let j = 0; j <= bfCols; j++) {
        const az = -Math.PI + j / bfCols * TAU;
        row.push(hPt(az, el, 0.018, 0));
      }
      bfRows.push(row);
    }
    H.grid(bfRows, () => [0.06, 0.065, 0.09], { wrap: true });
    H.mat = MAT89.hair;
    for (let j = 0; j < 13; j++) {
      const az = -Math.PI + j / 12 * TAU;
      spike(az, 0.56 + (j % 2) * 0.24, 0.145 + (j % 3) * 0.024, 0.072, Math.sin(az) * 0.035, 0.075, j % 2 ? hLt : hair, Math.cos(az) * 0.02);
    }
    for (const [az, len] of [[-0.45, 0.165], [0.0, 0.185], [0.48, 0.165], [1.3, 0.155], [-1.35, 0.155], [2.2, 0.15], [-2.25, 0.15], [3.1, 0.16]]) {
      spike(az, 0.96, len, 0.074, Math.sin(az) * 0.035, 0.095, hLt, Math.cos(az) * 0.02);
    }
    for (const [az, el] of [[-0.25, 1.32], [0.3, 1.3], [2.8, 1.25]]) spike(az, el, 0.145, 0.064, Math.sin(az) * 0.02, 0.08, hLt, 0);
  } else if (hStyle === 'witcher') {
    /* Whitewolf: sleek swept-back silver wolf hair (NO horns!) + dark tie band at nape */
    H.mat = MAT89.hair;
    const wsRows = [];
    for (let i = 0; i <= 4; i++) {
      const v = i / 4, row = [];
      for (let j = 0; j <= 16; j++) {
        const u = j / 16, az = lerp(-1.18, 1.18, u);
        const el = lerp(0.46 + 0.08 * Math.exp(-Math.pow(az / 0.35, 2)), 1.05, v);
        row.push(hPt(az, el, 0.014 + 0.008 * Math.sin(v * Math.PI), 0.014 * Math.sin(u * Math.PI * 6)));
      }
      wsRows.push(row);
    }
    H.grid(wsRows, (i) => (i > 2 ? hLt : hair));
    H.mat = MAT89.cloth;
    H.push().t(0, by + 0.015, bz + 0.008).sphere(r * 0.12, [0.16, 0.14, 0.12], { sx: 1.4, sy: 0.72, sz: 0.65, lat: 4, lon: 6 }).pop();
  } else if (hStyle === 'kakashi') {
    /* Shinobi: dark navy lower face mask + brushed steel headband plate + sharp left-swept silver blade-spikes! */
    H.mat = MAT89.cloth;
    const mkRows = [], mkCols = 24;
    for (let i = 0; i <= 5; i++) {
      const v = i / 5, el = lerp(-0.82, -0.075, v), row = [];
      for (let j = 0; j <= mkCols; j++) {
        const az = -1.6 + j / mkCols * 3.2;
        const ce = Math.cos(el), se = Math.sin(el), jaw = se < 0 ? 1 - jawK * (-se) * (-se) : 1;
        row.push([Math.sin(az) * ce * (rx * jaw + 0.022), cy + se * (ry + 0.02), Math.cos(az) * ce * (rz * jaw + 0.024)]);
      }
      mkRows.push(row);
    }
    H.grid(mkRows, () => c.inner || [0.12, 0.16, 0.28]);
    /* Dark headband strap (angled gently over right brow!) + bright brushed steel forehead plate */
    const hbRows = [], hbCols = 28;
    for (let i = 0; i <= 3; i++) {
      const v = i / 3, row = [];
      for (let j = 0; j <= hbCols; j++) {
        const az = -Math.PI + j / hbCols * TAU;
        const tilt = Math.sin(az) < 0 ? Math.sin(az) * 0.1 : 0;   /* sleek subtle slant toward covered brow */
        row.push(hPt(az, lerp(0.22 + tilt, 0.42 + tilt, v), 0.015, 0));
      }
      hbRows.push(row);
    }
    H.grid(hbRows, () => c.mantle || [0.14, 0.18, 0.3], { wrap: true });
    H.mat = MAT89.gold;
    H.push().t(0, cy + Math.sin(0.32) * (ry + 0.025), Math.cos(0.32) * (rz + 0.029)).rx(-0.32).rz(-0.08).box(r * 0.86, r * 0.26, 0.022, [0.76, 0.8, 0.86], { e: 0.22 }).pop();
    /* Wild gravity-defying razor-sharp silver hair blade-spikes swept sharply left (+X)! */
    H.mat = MAT89.hair;
    for (const [az, el, len, w, bx, by2, bz2] of [
      [-1.05, 0.56, 0.15, 0.068, 0.075, 0.055, -0.02], [-0.55, 0.84, 0.17, 0.074, 0.1, 0.07, -0.01],
      [0.05, 0.94, 0.18, 0.076, 0.125, 0.065, -0.01], [0.58, 0.82, 0.17, 0.074, 0.12, 0.05, -0.02],
      [1.15, 0.68, 0.155, 0.07, 0.1, 0.035, -0.03], [-1.5, 0.52, 0.135, 0.062, 0.05, 0.04, -0.02],
      [2.1, 0.62, 0.145, 0.068, 0.08, 0.03, -0.04], [2.95, 0.68, 0.15, 0.072, 0.07, 0.035, -0.04],
      [-2.35, 0.64, 0.14, 0.066, 0.05, 0.04, -0.04], [0.25, 1.25, 0.155, 0.068, 0.1, 0.06, -0.01]
    ]) {
      spike(az, el, len, w, bx, by2, hLt, bz2);
    }
  } else if (hStyle === 'strange') {
    /* Sorcerer: sleek sculpted swept-back pompadour hair + crisp silver temples + trimmed dark goatee & mustache! */
    H.mat = MAT89.hair;
    const spRows = [];
    for (let i = 0; i <= 4; i++) {
      const v = i / 4, row = [];
      for (let j = 0; j <= 16; j++) {
        const u = j / 16, az = lerp(-1.25, 1.25, u);
        const crest = 0.028 * Math.sin(u * Math.PI) * Math.sin(v * Math.PI);
        row.push(hPt(az, lerp(0.5, 1.15, v), 0.014 + crest, 0.015 * Math.sin(u * Math.PI * 5)));
      }
      spRows.push(row);
    }
    H.grid(spRows, (i, j) => {
      const az = lerp(-1.25, 1.25, j / 16);
      return Math.abs(az) > 0.92 && i < 2 ? hLt : hair;
    });
    for (const s of [-1, 1]) H.tube(arcHead([[s * 0.02, -0.32, 0.014, r * 0.02], [s * 0.16, -0.34, 0.014, r * 0.018], [s * 0.24, -0.44, 0.012, r * 0.014]]), hair, { seg: 5 });
    H.tube(arcHead([[-0.12, -0.58, 0.014, r * 0.026], [0, -0.61, 0.016, r * 0.032], [0.12, -0.58, 0.014, r * 0.026]]), hair, { seg: 5 });
  } else if (hStyle === 'elfsage') {
    /* Elfsage (Frieren tribute): dainty back crimson ribbon knot anchoring twin lower Verlet tails */
    H.mat = MAT89.silk;
    const rib = c.scarfAlt99 || [0.78, 0.18, 0.22];
    for (const s of [-1, 1]) {
      H.push().t(s * rx * 0.9, cy - ry * 0.06, -rz * 0.88).ry(s * 0.5).rz(s * -0.15);
      for (const d of [-1, 1]) H.push().t(d * r * 0.13, 0, 0).rz(d * 0.25).sphere(r * 0.145, rib, { sx: 1.3, sy: 0.65, sz: 0.38, lat: 4, lon: 7 }).pop();
      H.mat = MAT89.gold; H.push().t(0, 0, -0.01).sphere(r * 0.065, goldCol, { e: 0.22, lat: 3, lon: 5 }).pop(); H.mat = MAT89.silk;
      H.pop();
    }
  } else if (hStyle === 'hime') {
    /* Delicate golden crescent moon crown ornament on back of head */
    H.mat = MAT89.gold;
    const moon = [];
    for (let i = 0; i <= 14; i++) { const u = i / 14, a = Math.PI * (0.2 + 1.6 * u); moon.push([Math.sin(a) * r * 0.42, cy + 0.06 + Math.cos(a) * r * 0.36, bz + 0.01, r * (0.02 + 0.045 * Math.sin(u * Math.PI))]); }
    H.tube(moon, goldCol, { seg: 6, e: 0.26 });
    H.mat = MAT89.glow;
    H.push().t(0, cy + 0.06, bz + 0.012).sphere(r * 0.075, c.orb || [0.76, 0.92, 1], { e: 0.9, lat: 4, lon: 7 }).pop();
  } else if (hStyle === 'bob') {
    /* Cute twin emerald leaf hairpin on left side + small bow at back */
    H.mat = MAT89.cloth;
    H.push().t(rx * 0.72, cy + ry * 0.58, rz * 0.58).rz(-0.55).ry(0.5);
    H.push().t(-0.02, 0.01, 0).rz(0.45).sphere(r * 0.15, c.robe || [0.17, 0.48, 0.32], { sx: 1.4, sy: 0.5, sz: 0.25, lat: 4, lon: 6 }).pop();
    H.push().t(0.025, 0.01, 0).rz(-0.35).sphere(r * 0.13, mixc(c.robe || [0.17, 0.48, 0.32], [0.6, 0.95, 0.5], 0.3), { sx: 1.35, sy: 0.48, sz: 0.24, lat: 4, lon: 6 }).pop();
    H.push().sphere(r * 0.055, goldCol, { e: 0.2, lat: 3, lon: 5 }).pop();
    H.pop();
    H.mat = MAT89.silk;
    for (const s of [-1, 1]) H.push().t(s * r * 0.16, by - 0.02, bz).rz(s * 0.25).sphere(r * 0.13, c.robe || ribbonCol, { sx: 1.3, sy: 0.62, sz: 0.38, lat: 4, lon: 7 }).pop();
  } else if (hStyle === 'twintail') {
    /* Twin sculpted side ribbon bows anchoring the twin Verlet lavender tails (visible clearly from behind!) */
    H.mat = MAT89.silk;
    for (const s of [-1, 1]) {
      H.push().t(s * rx * 0.92, cy + ry * 0.24, -rz * 0.85).ry(s * 0.55).rz(s * -0.18);
      for (const d of [-1, 1]) H.push().t(d * r * 0.155, 0, 0).rz(d * 0.3).sphere(r * 0.175, ribbonCol, { sx: 1.32, sy: 0.68, sz: 0.4, lat: 4, lon: 7 }).pop();
      H.mat = MAT89.gold;
      H.push().t(0, 0, -0.012).sphere(r * 0.08, goldCol, { e: 0.22, lat: 4, lon: 6 }).pop();
      H.mat = MAT89.silk;
      H.pop();
    }
  } else {
    /* Starlight default: dainty ivory crown ribbon bow nestled flush on back hair */
    H.mat = MAT89.silk;
    for (const s of [-1, 1]) {
      H.push().t(s * r * 0.2, by, bz).rz(s * 0.3).ry(s * 0.18).sphere(r * 0.175, ribbonCol, { sx: 1.35, sy: 0.65, sz: 0.42, lat: 5, lon: 8 }).pop();
    }
    H.mat = MAT89.gold;
    H.push().t(0, by, bz - 0.014).sphere(r * 0.075, goldCol, { e: 0.22, lat: 4, lon: 7 }).pop();
  }

  /* Universal extra facial accessories for the expanded 104-character roster! */
  if (hStyle !== 'helm' && hStyle !== 'gojo') {
    if (acc99 === 'glasses' && hStyle !== 'potter') {
      H.mat = MAT89.gold;
      for (const s of [-1, 1]) {
        const ring = [], eAz = s * 0.34, eEl = -0.03, cce = Math.cos(eEl), cse = Math.sin(eEl);
        const cx0 = Math.sin(eAz) * cce * (rx + 0.03), cy0 = cy + cse * (ry + 0.03), cz0 = Math.cos(eAz) * cce * (rz + 0.03);
        for (let i = 0; i <= 12; i++) { const a = i / 12 * TAU; ring.push([cx0 + Math.cos(a) * r * 0.22, cy0 + Math.sin(a) * r * 0.2, cz0 - Math.cos(a) * s * 0.008, r * 0.013]); }
        H.tube(ring, goldCol, { seg: 4, e: 0.24 });
      }
      H.tube(arcHead([[-0.12, -0.01, 0.034, r * 0.012], [0.12, -0.01, 0.034, r * 0.012]]), goldCol, { seg: 4, e: 0.24 });
    } else if (acc99 === 'eyepatch') {
      H.mat = MAT89.cloth;
      onHead(-0.34, -0.03, 0.018).sphere(r * 0.19, [0.07, 0.07, 0.09], { sx: 1.08, sy: 0.85, sz: 0.36, lat: 4, lon: 7 }).pop();
      H.tube(arcHead([[-0.9, 0.06, 0.012, r * 0.018], [-0.34, -0.02, 0.02, r * 0.016], [0.55, 0.14, 0.012, r * 0.014]]), [0.07, 0.07, 0.09], { seg: 4 });
    } else if (acc99 === 'scar' && hStyle !== 'witcher' && hStyle !== 'kakashi') {
      H.mat = MAT89.skin;
      H.tube(arcHead([[0.28, 0.22, 0.01, r * 0.01], [0.35, 0.04, 0.011, r * 0.011], [0.4, -0.18, 0.01, r * 0.009]]), [0.68, 0.3, 0.28], { seg: 4 });
    } else if (acc99 === 'bindi' && hStyle !== 'monk') {
      H.mat = MAT89.glow;
      onHead(0, 0.25, 0.012).sphere(r * 0.042, c.orb || goldCol, { sx: 0.8, sy: 1.35, sz: 0.35, e: 0.88, lat: 3, lon: 5 }).pop();
    } else if (acc99 === 'earring' && hStyle !== 'elfsage') {
      H.mat = MAT89.glow;
      for (const s of [-1, 1]) onHead(s * 1.44, -0.22, 0.008).sphere(r * 0.048, c.orb || goldCol, { e: 0.85, lat: 3, lon: 6 }).pop();
    }
    if (acc99 === 'mask' && hStyle !== 'kakashi') {
      H.mat = MAT89.cloth;
      const mkRows = [];
      for (let i = 0; i <= 4; i++) { const row = []; const el = lerp(-0.8, -0.09, i / 4); for (let j = 0; j <= 18; j++) { const az = -1.5 + j / 18 * 3.0, ce = Math.cos(el), se = Math.sin(el), jaw = se < 0 ? 1 - jawK * (-se) * (-se) : 1; row.push([Math.sin(az) * ce * (rx * jaw + 0.022), cy + se * (ry + 0.02), Math.cos(az) * ce * (rz * jaw + 0.024)]); } mkRows.push(row); }
      H.grid(mkRows, () => c.mantle || [0.1, 0.12, 0.18]);
    } else if (acc99 === 'beard' && hStyle !== 'wizard') {
      H.mat = MAT89.hair;
      const bdRows = [];
      for (let i = 0; i <= 6; i++) {
        const v = i / 6, row = [];
        for (let j = 0; j <= 14; j++) {
          const u = j / 14, az = lerp(-0.96, 0.96, u), ca = Math.cos(az / 0.96 * Math.PI * 0.5);
          const y = lerp(cy - 0.115 + 0.035 * (1 - ca), cy - 0.34 - 0.055 * ca, v) + 0.012 * Math.sin(u * Math.PI * 5) * v;
          const radX = (rx * 0.94 + 0.012) * lerp(1.0, 0.46, Math.pow(v, 1.3));
          const radZ = (rz * 0.94 + 0.012) + 0.02 * Math.sin(v * Math.PI * 0.85) * ca;
          row.push([Math.sin(az) * radX, y, Math.cos(az) * radZ]);
        }
        bdRows.push(row);
      }
      H.grid(bdRows, (i) => (i < 2 ? hair : mixc(hair, hairTip, i / 7)));
      for (const s of [-1, 1]) H.tube(arcHead([[s * 0.02, -0.32, 0.016, r * 0.034], [s * 0.16, -0.35, 0.016, r * 0.028], [s * 0.32, -0.44, 0.014, r * 0.02]]), hair, { seg: 5 });
    } else if (acc99 === 'goatee' && hStyle !== 'strange') {
      H.mat = MAT89.hair;
      for (const s of [-1, 1]) H.tube(arcHead([[s * 0.02, -0.32, 0.014, r * 0.02], [s * 0.18, -0.36, 0.014, r * 0.017]]), hair, { seg: 4 });
      H.tube(arcHead([[-0.12, -0.58, 0.014, r * 0.026], [0, -0.61, 0.016, r * 0.032], [0.12, -0.58, 0.014, r * 0.026]]), hair, { seg: 4 });
    }
  }

  H.mat = m0; H.auto = a0;
  return [n0, H.n];
}
/* solo basic model: no default cowl hood (eliminates black brow gap, pointy tail, and shoulder clipping) */
function cowl90(c) { void c; return false; }
function cowlT90(H, c) { void H; void c; }
/* the hat's shadow: an occlusion map round the head's middle (eyes/catchlights stay bright & readable inside hoods) */
const _oc90 = new Uint8Array(SHADE90.az * SHADE90.el), SHC90 = new Map();
function shadeT90(H, rng, h0, c) {
  const k = c.shade90 === undefined ? SHADE90.k : c.shade90; if (!(k > 0) || H.n <= h0) return;
  const R = c.headR90 || HEAD90.r, f = H.f, hood = hood59(c);
  const key = meshKey893(f.subarray(h0, H.n)) + ':' + (rng[1] - rng[0]) + ':' + R + ':' + k + (hood ? 'H' : '') + ':' + ((c.hairS || 0) & 3) + (c.beard ? 'B' : '');
  let mul = SHC90.get(key);
  if (!mul) { mul = shadeMul90(H, rng, h0, c, k, R, hood); SHC90.set(key, mul); if (SHC90.size > 64) SHC90.delete(SHC90.keys().next().value); }
  for (let v = rng[0], i = 0; v < rng[1]; v += 11, i++) {
    const mt = Math.floor(f[v + 9] * 0.5 + 1e-4);
    if (mt === MAT89.eye || mt === MAT89.glow) continue;
    let m = mul[i];
    if (mt === MAT89.hair) m = Math.max(0.68, m + (1 - m) * 0.35);
    if (m < 1) { f[v + 6] *= m; f[v + 7] *= m; f[v + 8] *= m; }
  }
}
/* the shade itself: how much of each point of the head (rng) the hat (h0 on) darkens */
function shadeMul90(H, rng, h0, c, k, R, hood) {
  const f = H.f, AZ = SHADE90.az, EL = SHADE90.el, M = _oc90, reach = SHADE90.reach, mul = new Float32Array((rng[1] - rng[0]) / 11).fill(1); M.fill(0);
  const cellAz = (x, z) => { let a = Math.atan2(z, x); if (a < 0) a += TAU; return a / TAU * AZ; }, cellEl = (y, l) => (Math.asin(clamp(y / l, -1, 1)) + Math.PI / 2) / Math.PI * EL;
  for (let t = h0; t + 33 <= H.n; t += 33) {
    const ax = f[t], ay = f[t + 1] - R, az = f[t + 2], bx = f[t + 11], by = f[t + 12] - R, bz = f[t + 13], cx = f[t + 22], cy = f[t + 23] - R, cz = f[t + 24];
    const la = Math.hypot(ax, ay, az), lb = Math.hypot(bx, by, bz), lc = Math.hypot(cx, cy, cz); if (Math.min(la, lb, lc) > reach || Math.max(la, lb, lc) < 1e-4) continue;
    let a0 = cellAz(ax, az), a1 = cellAz(bx, bz), a2 = cellAz(cx, cz); const lo = Math.min(a0, a1, a2), hi = Math.max(a0, a1, a2);
    if (hi - lo > AZ / 2) { if (a0 < AZ / 2) a0 += AZ; if (a1 < AZ / 2) a1 += AZ; if (a2 < AZ / 2) a2 += AZ; }   /* (across the seam at 0) */
    const e0 = cellEl(ay, la), e1 = cellEl(by, lb), e2 = cellEl(cy, lc);
    const i0 = Math.floor(Math.min(a0, a1, a2)) - 1, i1 = Math.ceil(Math.max(a0, a1, a2)) + 1, j0 = Math.max(0, Math.floor(Math.min(e0, e1, e2)) - 1), j1 = Math.min(EL - 1, Math.ceil(Math.max(e0, e1, e2)) + 1);
    const ux = bx - ax, uy = by - ay, uz = bz - az, vx = cx - ax, vy = cy - ay, vz = cz - az;
    for (let j = j0; j <= j1; j++) { const el = (j + 0.5) / EL * Math.PI - Math.PI / 2, ce = Math.cos(el), dy = Math.sin(el);
      for (let i = i0; i <= i1; i++) { const ii = ((i % AZ) + AZ) % AZ, q = j * AZ + ii; if (M[q]) continue;
        const az2 = (ii + 0.5) / AZ * TAU, dx = Math.cos(az2) * ce, dz = Math.sin(az2) * ce;
        /* (Moller-Trumbore from the head's middle) */
        const px = dy * vz - dz * vy, py = dz * vx - dx * vz, pz = dx * vy - dy * vx, det = ux * px + uy * py + uz * pz; if (Math.abs(det) < 1e-12) continue;
        const inv = 1 / det, sx = -ax, sy = -ay, sz = -az, u = (sx * px + sy * py + sz * pz) * inv; if (u < -1e-6 || u > 1 + 1e-6) continue;
        const qx = sy * uz - sz * uy, qy = sz * ux - sx * uz, qz = sx * uy - sy * ux, v = (dx * qx + dy * qy + dz * qz) * inv; if (v < -1e-6 || u + v > 1 + 1e-6) continue;
        const d = (vx * qx + vy * qy + vz * qz) * inv; if (d > R * 0.6 && d < reach) M[q] = 1; } }
  }
  const look = (x, y, z) => { const l = Math.hypot(x, y, z) || 1, i = Math.floor(cellAz(x, z)) % AZ, j = clamp(Math.floor(cellEl(y, l)), 0, EL - 1); return M[j * AZ + i]; };
  /* two sets of rays from each point */
  const CONE = SHADE90.cone || (SHADE90.cone = ring90([[0, 1, 2], [0.55, 8, 1]])), HEMI = SHADE90.hemi || (SHADE90.hemi = ring90([[0, 1, 1], [0.62, 6, Math.cos(0.62)], [1.22, 8, Math.cos(1.22)]]));
  const D = Math.max(SHADE90.d, R * 1.5);
  const cast = (px, py, pz, l, ex, ey, ez, set) => {
    let ux = -ez, uz = ex, uy = 0; { const ul = Math.hypot(ux, uz); if (ul < 1e-4) { ux = 1; uz = 0; } else { ux /= ul; uz /= ul; } }
    const wx = ey * uz - ez * uy, wy = ez * ux - ex * uz, wz = ex * uy - ey * ux; let occ = 0, tot = 0;
    for (const [ca, sa, cb, sb, w] of set) { const sx = ex * ca + (ux * cb + wx * sb) * sa, sy = ey * ca + (uy * cb + wy * sb) * sa, sz = ez * ca + (uz * cb + wz * sb) * sa;
      const ps = px * sx + py * sy + pz * sz, t = -ps + Math.sqrt(Math.max(0, ps * ps - (l * l - D * D)));   /* (from the point, not the middle: where its ray reaches the hat's distance) */
      occ += look(px + sx * t, py + sy * t, pz + sz * t) * w; tot += w; }
    return occ / tot;
  };
  for (let v = rng[0], i = 0; v < rng[1]; v += 11, i++) {
    const px = f[v], py = f[v + 1] - R, pz = f[v + 2], l = Math.hypot(px, py, pz) || 1, nx = px / l, ny = py / l, nz = pz / l;
    let dx = nx, dy = ny + 0.55, dz = nz; const dl = Math.hypot(dx, dy, dz); dx /= dl; dy /= dl; dz /= dl;
    const o = 0.6 * cast(px, py, pz, l, dx, dy, dz, CONE) + 0.4 * cast(px, py, pz, l, nx, ny, nz, HEMI);
    let m = o > 0 ? 1 - 0.24 * k * Math.pow(o, 0.75) : 1;
    if (hood) { const e = clamp((nz + 0.3) / 1.3, 0, 1); m *= 1 - 0.14 * k * Math.pow(e, 0.7); }
    mul[i] = Math.max(0.84, m);   /* keep skin clean and bright — no muddy chin shadow */
  }
  return mul;
}
/* rings of directions round an axis: [angle from it, how many, weight] -> [cos a, sin a, cos b, sin b, weight] */
function ring90(spec) { const o = []; for (const [a, n, w] of spec) for (let i = 0; i < n; i++) { const b = i / n * TAU + a; o.push([Math.cos(a), Math.sin(a), Math.cos(b), Math.sin(b), w]); } return o; }

/* ---------- live facial animation overlay: eye blinks, combat squint, elemental eye gleam, shout mouth ---------- */
const FACE99 = { lid: null, glow: null, mouth: null }, _FM99 = M4.create();
function initFace99() {
  if (FACE99.lid) return;
  const b1 = new MB(mulberry32(9901)); b1.mat = MAT89.skin; b1.sphere(1, [1, 1, 1], { sx: 1.12, sy: 1, sz: 0.52, lat: 5, lon: 9 }); FACE99.lid = b1.build(1);
  const b2 = new MB(mulberry32(9902)); b2.mat = MAT89.glow; b2.sphere(1, [1, 1, 1], { sx: 1.0, sy: 1.08, sz: 0.36, e: 1.0, lat: 4, lon: 8 }); FACE99.glow = b2.build(1);
  const b3 = new MB(mulberry32(9903)); b3.mat = MAT89.skin; b3.sphere(1, [0.22, 0.08, 0.1], { sx: 1.15, sy: 0.75, sz: 0.42, lat: 4, lon: 7 }); FACE99.mouth = b3.build(1);
}
function blinkAmt99(m, t) {
  const id = m.id || 0, per = 3.1 + hash56(id, 3, 7.1) * 2.5;
  const cyc = (t + hash56(id, 1, 2.3) * 10) / per, idx = Math.floor(cyc), u = (cyc - idx) * per;
  let b = 0;
  if (u < 0.15) { const s = Math.sin(Math.PI * u / 0.15); b = s * s; }
  else if (idx % 3 === 0 && u > 0.24 && u < 0.37) { const s = Math.sin(Math.PI * (u - 0.24) / 0.13); b = s * s * 0.96; }
  /* combat / emotion squint */
  if (m.hurtT < 0.28) b = Math.max(b, 0.72 * (1 - m.hurtT / 0.28));
  else if (m.chg > 0.25 || m.lz85) b = Math.max(b, 0.22 + 0.1 * Math.min(1, m.chg || 1));
  else if (m.hp > 0 && m.maxHp > 0 && m.hp / m.maxHp < 0.3) b = Math.max(b, 0.18);
  return clamp(b, 0, 1.02);
}
function facePass99(near, far, fog) {
  initFace99();
  const u = useProg(PR.char); charSet89(u, near, far, fog); gl.uniform1f(u.uQ, 0);
  const t = G.time, k = HEAD90.k;
  for (const m of G.mages) {
    if (m.isMon || m.dummy || m.state !== 'alive' || !m.P || !m.P.head) continue;
    const d = m.dist !== undefined ? m.dist : hyp(m.pos.x - cam.x, m.pos.z - cam.z);
    if (d > 30 || (m.isPlayer && cam.curDist < 0.55 && G.state === 'play')) continue;
    if (d > 4 && typeof inFrust99 === 'function' && !inFrust99(m.pos.x, m.pos.y + 1.5, m.pos.z, 2.5)) continue;
    const H = m.P.head; if (!(Math.abs(H[0]) + Math.abs(H[5]) + Math.abs(H[10]) > 0)) continue;
    const R = (m.col && m.col.headR90) || HEAD90.r, r = R / k, hS = (m.col && m.col.hStyle99) || '';
    const bl = blinkAmt99(m, t);
    const el = typeof sigEl89 === 'function' ? sigEl89(m) : 'arcane';
    const ec = (typeof SIG89 !== 'undefined' && SIG89[el] && SIG89[el].col) || [0.66, 0.42, 1];
    const castPower = Math.max(m.ult89 > t ? 1 : 0, m.lz85 ? 0.92 : 0, m.chg > 0 ? clamp(m.chg, 0, 1) * 0.9 : 0, m.castT > 0.05 ? clamp(m.castT / 0.35, 0, 0.85) : 0);
    const shout = m.hurtT < 0.2 ? 0.85 : m.ult89 > t - 0.1 && m.ult89 > 0 && t - (m.ultAt9411 || -9) < 0.9 ? 1 : (m.act15 && m.act15.a === 'cheer' ? 0.8 : 0);
    const skin = (m.col && m.col.skin) || [0.94, 0.78, 0.65], skM = hood59(m.col || {}) ? 0.74 : 0.96;
    if (hS !== 'gojo' && hS !== 'helm' && bl > 0.04) {
      gl.uniform3f(u.uTint, skin[0] * skM, skin[1] * skM, skin[2] * skM); gl.uniform3f(u.uEmit, 0, 0, 0);
      for (const s of [-1, 1]) {
        const az = s * FACE_GEO99.eyeAz, e0 = FACE_GEO99.eyeEl, ce = Math.cos(e0), rad = r + 0.008;
        M4.copy(_FM99, H); M4.scale(_FM99, k, k, k);
        M4.translate(_FM99, Math.sin(az) * ce * rad, r + Math.sin(e0) * rad + r * 0.165 * (1 - bl), Math.cos(az) * ce * rad);
        M4.rotY(_FM99, az); M4.rotX(_FM99, -e0);
        M4.scale(_FM99, r * 0.19, r * 0.195 * Math.max(0.08, bl), r * 0.14);
        gl.uniformMatrix4fv(u.uModel, false, _FM99); drawMesh(FACE99.lid);
      }
    }
    if (hS !== 'gojo' && hS !== 'helm' && castPower > 0.12 && bl < 0.75) {
      const g = castPower * (1 - bl * 0.7);
      gl.uniform3f(u.uTint, ec[0], ec[1], ec[2]); gl.uniform3f(u.uEmit, ec[0] * g * 1.15, ec[1] * g * 1.15, ec[2] * g * 1.15);
      for (const s of [-1, 1]) {
        const az = s * FACE_GEO99.eyeAz, e0 = FACE_GEO99.eyeEl, ce = Math.cos(e0), rad = r + 0.014;
        M4.copy(_FM99, H); M4.scale(_FM99, k, k, k);
        M4.translate(_FM99, Math.sin(az) * ce * rad, r + Math.sin(e0) * rad, Math.cos(az) * ce * rad);
        M4.rotY(_FM99, az); M4.rotX(_FM99, -e0);
        const er = r * (0.095 + 0.025 * g); M4.scale(_FM99, er, er, r * 0.08);
        gl.uniformMatrix4fv(u.uModel, false, _FM99); drawMesh(FACE99.glow);
      }
    }
    const accS = (m.col && m.col.acc99) || '';
    if (hS !== 'kakashi' && hS !== 'wizard' && hS !== 'helm' && accS !== 'mask' && accS !== 'beard' && shout > 0.1 && !(m.col && m.col.beard)) {
      gl.uniform3f(u.uTint, 1, 1, 1); gl.uniform3f(u.uEmit, 0, 0, 0);
      const e0 = FACE_GEO99.mouthEl - 0.01, ce = Math.cos(e0), rad = r + 0.011;
      M4.copy(_FM99, H); M4.scale(_FM99, k, k, k);
      M4.translate(_FM99, 0, r + Math.sin(e0) * rad, ce * rad);
      M4.rotX(_FM99, -e0);
      M4.scale(_FM99, r * 0.085, r * (0.055 * shout + 0.015), r * 0.045);
      gl.uniformMatrix4fv(u.uModel, false, _FM99); drawMesh(FACE99.mouth);
    }
  }
  gl.uniform3f(u.uTint, 1, 1, 1); gl.uniform3f(u.uEmit, 0, 0, 0); gl.uniform1f(u.uQ, VISUAL_PROFILE.detail); gl.uniformMatrix4fv(u.uModel, false, IDM);
}
//# sourceURL=game/4-mages/2020_v90_head.js

/* ===== 0760_v58_a-new-mage-and-outfits.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== A new mage, and outfits of many kinds ===== */

/* a sleek, proportionate stylized figure (sloped natural shoulders, closer hips) */
const BODYK74 = 0.86, LIMBK74 = 0.72, SHO74 = 0.176, HIP74 = 0.082;
const LADDER74 = {
  robe: [['tunic', 'Tunic'], ['habit', 'Habit'], ['robe', 'Robe'], ['gown', 'Houppelande'], ['duster', 'Open Gown'], ['royal', 'Archmage Robe'], ['royal', 'Vestments'], ['royal', 'Regalia'], ['royal', 'Raiment'], ['royal', 'Ascendant Raiment']],
  hat: [['hood', 'Hood'], ['beret', 'Cap'], ['pointed', 'Pointed Hat'], ['traveler', 'Wanderer\'s Hat'], ['pointed', 'Magister\'s Hat'], ['pointed', 'Archmage\'s Hat'], ['pointed', 'Plumed Hat'], ['circlet', 'Circlet'], ['crown', 'Diadem'], ['crown', 'Crown']],
  cloak: [['scarf', 'Scarf'], ['half', 'Shoulder Cape'], ['back', 'Cloak'], ['back', 'Lined Cloak'], ['cloak', 'Hooded Cloak'], ['cloak', 'Embroidered Cloak'], ['long', 'Long Cloak'], ['mantle', 'Ermine Mantle'], ['mantle', 'Gilded Mantle'], ['mantle', 'Radiant Mantle']],   /* (kinds of cloak) */
  shoes: [['wraps', 'Foot Wraps'], ['sandals', 'Sandals'], ['slippers', 'Shoes'], ['boots', 'Boots'], ['boots', 'Buckled Boots'], ['riding', 'Tall Boots'], ['fur', 'Fur Boots'], ['riding', 'Riding Boots'], ['riding', 'Gilded Boots'], ['riding', 'Radiant Boots']],
  weapon: [['branch', 'Branch'], ['ferrule', 'Staff'], ['runic', 'Runed Staff'], ['crook', 'Crook'], ['roots', 'Rootstaff'], ['prongs', 'Crystal Staff'], ['orb', 'Orb Staff'], ['crescent', 'Crescent Staff'], ['crown', 'Crowned Staff'], ['legend', 'Legendary Staff']]
};
(function () {   /* give every design its tier's shape and a name that says it */
  for (const id in DES56) { const d = DES56[id], S = LADDER74[d.slot][d.tier]; d.style = S[0]; d.name = `${ADJ56[d.el][d.tier]} ${S[1]}`; }
})();

/* ---------- the body's outline: a skirt (by kind) under one torso ---------- */
const TORSO58 = [[0.236, 0.86], [0.248, 0.95], [0.266, 1.06], [0.28, 1.17], [0.276, 1.25], [0.244, 1.32], [0.207, 1.3475], [0.17, 1.375], [0.11, 1.395], [0.08, 1.405]];   /* (two rows on its own lines — the outline is the same) */
/* the robe's shoulders were carried out at the sides by SH892's distance */
const SH892 = [[1.17, 0], [1.25, 0.024], [1.32, 0.068], [1.3475, 0.108], [1.375, 0.13], [1.395, 0.12], [1.405, 0]];
function shD892(y) { const T = SH892; if (y <= T[0][0] || y >= T[T.length - 1][0]) return 0; for (let i = 1; i < T.length; i++) if (y <= T[i][0]) { const k = (y - T[i - 1][0]) / (T[i][0] - T[i - 1][0]); return T[i - 1][1] + (T[i][1] - T[i - 1][1]) * k; } return 0; }
const SKIRT58 = {
  robe: [[0.355, 0.48], [0.33, 0.56], [0.275, 0.68], [0.215, 0.8], [0.165, 0.9]],   /* graceful soft bell skirt ending at mid-thigh */
  gown: [[0.48, 0], [0.46, 0.1], [0.405, 0.3], [0.345, 0.5], [0.288, 0.7], [0.252, 0.82]],
  coat: [[0.37, 0.16], [0.35, 0.3], [0.32, 0.5], [0.285, 0.7], [0.252, 0.82]],
  duster: [[0.41, 0.04], [0.385, 0.2], [0.345, 0.45], [0.295, 0.68], [0.252, 0.82]],
  tunic: [[0.345, 0.3], [0.335, 0.42], [0.305, 0.6], [0.268, 0.74], [0.248, 0.82]],   /* (to the calf) */
  habit: [[0.385, 0], [0.372, 0.15], [0.347, 0.4], [0.302, 0.65], [0.256, 0.82]],
  royal: [[0.46, 0], [0.445, 0.1], [0.4, 0.3], [0.343, 0.5], [0.292, 0.7], [0.254, 0.82]]
};
const KIND58 = {   /* sleeve · how far the legs swing · front opening (half angle) · folds */
  robe: { sl: 'fit', leg: 0.52, fold: 1.45 }, gown: { sl: 'bell', leg: 0.32, fold: 1.2 }, royal: { sl: 'bell', leg: 0.34, fold: 1 }, habit: { sl: 'bell', leg: 0.36, fold: 0.8 },
  coat: { sl: 'fit', leg: 0.55, open: 0.42, fold: 0.5 }, duster: { sl: 'fit', leg: 0.5, open: 0.34, fold: 0.6 }, tunic: { sl: 'fit', leg: 0.6, fold: 0.6 }
};
const BOTKIND58 = ['robe', 'tunic', 'habit', 'robe', 'gown', 'coat', 'robe', 'tunic', 'duster', 'habit', 'robe', 'royal'];   /* (natural dress; the grand regal robe is rare) */
function kind58(c) { const k = c.robeD && c.robeD.style ? c.robeD.style : c.kind58; return SKIRT58[k] ? k : 'robe'; }
function prof58(c) { return SKIRT58[kind58(c)].concat(TORSO58); }
function R58(P, y) { if (y <= P[0][1]) return P[0][0]; for (let i = 1; i < P.length; i++) if (y <= P[i][1]) { const k = (y - P[i - 1][1]) / (P[i][1] - P[i - 1][1]); return P[i - 1][0] + (P[i][0] - P[i - 1][0]) * k; } return P[P.length - 1][0]; }
function dep58(y) { return y <= 0.82 ? 0.86 - 0.14 * y / 0.82 : y <= 1 ? 0.72 - 0.1 * (y - 0.82) / 0.18 : 0.62; }
function fa58(y) { return 0.05 * clamp((0.78 - y) / 0.78, 0, 1); }
function pants58(c) { return c.pants || mixc(scl(c.robe, 0.35), [0.13, 0.11, 0.12], 0.55); }
const FRONT58 = Math.PI / 2;

/* a ring round the body at heights y0..y1 (k: a little outside the cloth); skipped below the hem; an arc for open coats */
function ring58(B, c, y0, y1, k, col, e) {
  const P = prof58(c), K = KIND58[kind58(c)], hem = P[0][1]; if (y0 < hem - 1e-6) return;
  const o = { seg: 16, sz: dep58, rf: (a, y) => 1 + (K.fold || 0) * fa58(y) * fold53(a), e: e || 0 };
  if (K.open && y0 < 0.82) { o.a0 = FRONT58 + K.open; o.a1 = FRONT58 - K.open + TAU; }
  B.lathe([[R58(P, y0) * k, y0], [R58(P, y1) * k, y1]], col, o);
}
/* a patch on the front of the torso: rows from y0 to y1, half-width w(y) radians, a little outside the cloth */
function patch58(B, c, y0, y1, w, col, k, n) {
  const P = prof58(c), rows = [], N = n || 6;
  for (let i = 0; i <= N; i++) {
    const y = y0 + (y1 - y0) * i / N, r = R58(P, y) * (k || 1.012), hw = w(y), row = [];
    for (let j = 0; j <= 4; j++) { const a = FRONT58 - hw + 2 * hw * j / 4; row.push([Math.cos(a) * r, y, Math.sin(a) * r * dep58(y)]); }
    rows.push(row);
  }
  B.grid(rows, col);
}
function fur58(base) { return (i, j) => { const h = hash56(i, j, 3.7); return scl(base, 0.88 + 0.12 * h); }; }

/* a robe's cloth (a lathe of its profile, round the body or an arc of it) with a set's paint cut to its edges (v2.24): a row at each band's top and foot,
   a column at each strip's sides, each painted cell one colour (o.cell) — a 5 cm seam or a 3 cm band shows, crisp, where corner colours had smudged it */
function paintLathe24(B, prof, a0, a1, S, base, pt, c, rf) {
  const full = a1 === undefined; if (full) { a0 = 0; a1 = TAU; }
  const A = []; for (let j = 0; j <= S; j++) A.push(a0 + (a1 - a0) * j / S);
  const Y = prof.map(q => q.slice()), ys = [];
  if (pt) paintPats84(c, (pa0, pa1, y0, y1) => {
    if (pa1 - pa0 < TAU - 0.02) for (const e of [pa0, pa1]) { const t = e - Math.floor((e - a0) / TAU) * TAU; if (t > a0 + 0.01 && t < a1 - 0.01) A.push(t); }
    ys.push(y0, y1);
  });
  A.sort((p, q) => p - q); const Au = [a0]; for (const t of A) if (t - Au[Au.length - 1] > 0.012 && a1 - t > 0.012) Au.push(t); Au.push(a1);
  for (const yb of ys) for (let i = 0; i + 1 < Y.length; i++) { const [r0, y0] = Y[i], [r1, y1] = Y[i + 1];
    if (yb > y0 + 0.008 && yb < y1 - 0.008) { Y.splice(i + 1, 0, [r0 + (r1 - r0) * (yb - y0) / (y1 - y0), yb]); break; } }
  const P = Y.map(([r, y]) => { const sz = dep58(y), row = Au.map(a => { const k = rf ? rf(a, y) : 1; return [Math.cos(a) * r * k, y, Math.sin(a) * r * k * sz]; }); if (full) row[row.length - 1] = row[0].slice(); return row; });
  return B.grid(P, (i, j) => base(Y[i][1], Au[j]), { wrap: full, cell: pt ? (i, j) => pt((Y[i][1] + Y[i + 1][1]) / 2, (Au[j] + Au[j + 1]) / 2) : null });
}
function body58(B, c) {
  const k = kind58(c), K = KIND58[k], P = prof58(c), robe = c.robe, trim = c.trim, S = 16;
  const inner = c.inner || mixc(robe, [0.93, 0.89, 0.8], 0.55), mantle = c.mantle || scl(robe, 0.68), pants = pants58(c);
  const fold = K.fold || 0, rf = (a, y) => 1 + fold * fa58(y) * fold53(a), hemY = P[0][1];
  const pt84 = paint84(c), base = (y, a) => scl(robe, (0.84 + 0.16 * clamp(y / 1.1, 0, 1)) * (1 + 0.18 * fold * fold53(a) * fa58(y) / 0.05)), shade = (y, a) => (pt84 && pt84(y, a)) || base(y, a);   /* (a set's paint) */
  const sk = SKIRT58[k], nS = sk.length;
  /* --- CLEAN STYLIZED SILHOUETTE FOR SOLO 'robe' (6 heroines + 6 iconic heroes!) --- */
  if (k === 'robe' && c.male99) {
    /* Athletic masculine silhouette: broader shoulders, straighter waist, NO flared skirt/bow! */
    const invK = 1 / BODYK74, S = 24, sid = c.style99 || 'greybeard', cut = c.bodyCut99 || 'longcoat';
    const man = c.mantle || [0.22, 0.24, 0.3], iv = c.inner || [0.9, 0.9, 0.92], beltCol = sid === 'greybeard' || sid === 'whitewolf' ? [0.24, 0.16, 0.1] : sid === 'sorcerer' ? [0.26, 0.16, 0.1] : [0.1, 0.1, 0.13];
    const PROF = cut === 'jacket'
      ? [[0.188, 0.72, 0.76], [0.186, 0.84, 0.74], [0.172, 0.96, 0.74], [0.188, 1.1, 0.76], [0.214, 1.24, 0.72], [0.228, 1.34, 0.66], [0.178, 1.39, 0.68], [0.105, 1.415, 0.86], [0.062, 1.43, 0.96]]
      : cut === 'armor' || cut === 'tunic'
      ? [[0.225, 0.68, 0.78], [0.205, 0.8, 0.76], [0.178, 0.94, 0.75], [0.2, 1.09, 0.78], [0.226, 1.24, 0.74], [0.236, 1.345, 0.68], [0.182, 1.395, 0.7], [0.106, 1.42, 0.86], [0.064, 1.435, 0.96]]
      : [[0.295, 0.24, 0.82], [0.275, 0.42, 0.8], [0.24, 0.64, 0.78], [0.204, 0.82, 0.75], [0.178, 0.96, 0.74], [0.196, 1.12, 0.76], [0.218, 1.25, 0.72], [0.23, 1.345, 0.66], [0.178, 1.395, 0.68], [0.105, 1.42, 0.86], [0.062, 1.435, 0.96]];
    const rows = PROF.map(([rw, y, sz]) => {
      const row = [], rx = rw * invK, rz = rw * sz * invK;
      const foldM = cut === 'longcoat' && y < 0.84 ? 0.03 * Math.pow((0.84 - y) / 0.6, 1.1) : 0;
      for (let j = 0; j <= S; j++) {
        const a = j / S * TAU, pf = 1 + foldM * Math.sin(a * 8);
        row.push([Math.cos(a) * rx * pf, y, Math.sin(a) * rz * pf]);
      }
      row[S] = row[0].slice();
      return row;
    });
    const nBody0 = B.n;
    B.grid(rows, (i) => {
      const y = PROF[i][1];
      if (sid === 'shinobi' && y >= 1.34) return iv;
      if (sid === 'greybeard' && y >= 1.28) return man;
      return scl(robe, 0.86 + 0.14 * clamp(y / 1.3, 0, 1));
    }, { wrap: true, cell: (i, j) => {
      const y = (PROF[i][1] + PROF[i + 1][1]) * 0.5, a = (j + 0.5) / S * TAU;
      let da = a - FRONT58; da -= Math.round(da / TAU) * TAU;
      if (y >= 0.92 && y <= 1.0) return sid === 'sorcerer' ? mixc(robe, [0.05, 0.08, 0.16], 0.4) : beltCol;
      if (sid === 'academy' && Math.abs(da) < 0.2 && y >= 0.26 && y < 1.36) return y > 1.29 && Math.abs(da) < 0.12 ? iv : man;   /* crisp V-collar white shirt peek over grey sweater */
      if (sid === 'academy' && Math.abs(da) < 0.06 && y >= 1.02 && y < 1.28) return c.scarfCol99 || [0.68, 0.11, 0.16];   /* red house tie */
      if (sid === 'greybeard' && Math.abs(da) < 0.1 && y >= 0.25 && y < 1.26) return iv;   /* slate under-robe peek */
      if (sid === 'greybeard' && y >= 1.26) return man;   /* dark grey shoulder shawl */
      if (sid === 'greybeard' && y >= 0.24 && y < 0.28) return man;
      if (sid === 'thunder' && y >= 0.24 && y < 0.33 && ((Math.floor(a * 6) % 2) === 0 || y < 0.275)) return man;   /* iconic crimson-orange flame hem! */
      if (sid === 'thunder' && Math.abs(da) < 0.22 && y >= 0.4 && y < 1.32) return iv;
      if (sid === 'flamealch' && Math.abs(da) < 0.18 && y >= 0.46 && y < 1.34) return y > 1.2 ? [0.92, 0.92, 0.94] : iv;
      if (sid === 'flamealch' && y >= 0.24 && y < 0.275) return man;
      if (sid === 'blindfold' && y >= 0.72 && y < 0.75) return man;
      if (sid === 'windhero' && y >= 0.68 && y < 0.73) return trim;
      if (sid === 'darklord' && y >= 0.68 && y < 0.74) return trim;
      if (sid === 'shinobi' && y < 0.82) return iv;   /* dark navy shirt showing beneath olive tactical vest */
      if (sid === 'shinobi' && y >= 1.34) return iv;
      if (sid === 'shinobi' && Math.abs(da) < 0.045 && y >= 0.82 && y < 1.34) return [0.16, 0.21, 0.16];   /* vest center zipper */
      if (sid === 'whitewolf' && Math.abs(da) < 0.14 && y >= 0.68 && y < 0.88) return [0.11, 0.1, 0.12];   /* split leather tassets */
      if (sid === 'sorcerer' && y >= 0.24 && y < 0.285) return trim;
      if (sid === 'sorcerer' && Math.abs(da) < 0.1 && y >= 0.28 && y < 1.32) return iv;
      const pl = cut === 'longcoat' && y < 0.84 ? 1 + 0.05 * Math.sin(a * 8) : 1;
      return scl(robe, (0.86 + 0.14 * clamp(y / 1.3, 0, 1)) * pl);
    } });
    for (let x = nBody0 + 1; x < B.n; x += 11) if (B.f[x] >= 1.27) B.f[x + 9] = SHB893;
    /* thicker masculine neck */
    B.lathe([[0.062 * invK, 1.39], [0.057 * invK, 1.46], [0.058 * invK, 1.52]], c.skin, { seg: 12 });
    /* belt buckle */
    B.push().t(0, 0.96, 0.14 * invK).box(0.062, 0.046, 0.02, trim, { e: 0.16 }).pop();

    /* Per-hero signature torso gear! */
    if (sid === 'greybeard') {
      /* Storm-grey wizard mantle shawl + right-hip leather satchel */
      const shRows = [];
      for (let i = 0; i <= 3; i++) {
        const v = i / 3, y = lerp(1.18, 1.41, v), rC = lerp(0.245, 0.14, v) * invK, row = [];
        for (let j = 0; j <= 20; j++) { const a = j / 20 * TAU; row.push([Math.cos(a) * rC, y, Math.sin(a) * rC * lerp(0.76, 0.7, v)]); }
        row[20] = row[0].slice(); shRows.push(row);
      }
      const nSh = B.n; B.grid(shRows, () => scl(man, 0.96), { wrap: true });
      for (let x = nSh + 10; x < B.n; x += 11) B.f[x] = SHB893;
      B.push().t(-0.18 * invK, 0.84, 0.04 * invK).box(0.09, 0.11, 0.06, [0.28, 0.18, 0.11]).pop();
    } else if (sid === 'academy') {
      /* Striped crimson-and-gold knit neck scarf wrap (trailing Verlet tail is in 0940!) */
      const sc1 = c.scarfCol99 || [0.68, 0.11, 0.16], sc2 = c.scarfAlt99 || [0.94, 0.74, 0.22];
      B.lathe([[0.118 * invK, 1.36], [0.132 * invK, 1.4], [0.112 * invK, 1.445]], (i) => (i === 1 ? sc2 : sc1), { seg: 18, sz: () => 0.84 });
      /* Hanging front scarf end with gold stripes */
      B.push().t(0.068 * invK, 1.24, 0.165 * invK).rx(-0.08).box(0.065, 0.24, 0.024, sc1).pop();
      for (const sy of [1.18, 1.28]) B.push().t(0.068 * invK, sy, 0.172 * invK).rx(-0.08).box(0.068, 0.026, 0.025, sc2).pop();
    } else if (sid === 'blindfold') {
      /* Sleek tall standing Jujutsu high collar + single dark gold collar button */
      B.lathe([[0.105 * invK, 1.39], [0.114 * invK, 1.475], [0.118 * invK, 1.515]], scl(robe, 0.92), { seg: 18, sz: () => 0.88, a0: FRONT58 + 0.35, a1: FRONT58 - 0.35 + TAU });
      B.push().t(0.0, 1.36, 0.168 * invK).sphere(0.015, trim, { e: 0.22, lat: 3, lon: 6 }).pop();
      for (let bi = 0; bi < 3; bi++) B.push().t(0, 1.07 + bi * 0.088, 0.155 * invK).sphere(0.011, trim, { e: 0.18, lat: 3, lon: 5 }).pop();
    } else if (sid === 'whitewolf') {
      /* Armored riveted leather shoulder guards + diagonal chest strap + silver wolf medallion */
      const p0 = B.n;
      for (const s of [-1, 1]) {
        B.push().t(s * 0.248 * invK, 1.355, 0).rz(-s * 0.38).sphere(0.088 * invK, [0.16, 0.15, 0.17], { sx: 1.06, sy: 0.48, sz: 0.96, lat: 4, lon: 9 }).pop();
        B.push().t(s * 0.258 * invK, 1.335, 0).rz(-s * 0.38).sphere(0.072 * invK, trim, { sx: 1.12, sy: 0.14, sz: 0.98, lat: 3, lon: 8 }).pop();
      }
      for (let x = p0 + 10; x < B.n; x += 11) B.f[x] = SHB893;
      /* Diagonal leather strap & studded belt details */
      B.tube([[-0.16 * invK, 1.34, 0.14 * invK, 0.018], [0, 1.16, 0.172 * invK, 0.02], [0.15 * invK, 0.97, 0.145 * invK, 0.018]], [0.28, 0.19, 0.12], { seg: 5 });
      /* Round glowing-tinted silver wolf medallion at upper chest */
      B.push().t(0, 1.29, 0.178 * invK).sphere(0.028, trim, { sx: 1, sy: 1, sz: 0.42, e: 0.2, lat: 4, lon: 7 }).pop();
      B.push().t(0, 1.29, 0.186 * invK).sphere(0.014, c.orb, { e: 0.65, lat: 3, lon: 5 }).pop();
      for (const sx of [-0.07, 0.07]) for (let r = 0; r < 3; r++) B.push().t(sx * invK, 1.07 + r * 0.085, 0.168 * invK).sphere(0.01, trim, { e: 0.2, lat: 3, lon: 5 }).pop();
    } else if (sid === 'shinobi') {
      /* Olive flak-jacket twin chest pockets + dark navy high neck collar */
      B.lathe([[0.104 * invK, 1.39], [0.106 * invK, 1.465]], iv, { seg: 16, sz: () => 0.88 });
      for (const s of [-1, 1]) {
        B.push().t(s * 0.095 * invK, 1.19, 0.168 * invK).box(0.08, 0.095, 0.024, scl(robe, 0.84)).pop();
        B.push().t(s * 0.095 * invK, 1.23, 0.176 * invK).box(0.084, 0.026, 0.022, scl(robe, 0.72)).pop();
      }
      B.push().t(0, 0.82, 0.162 * invK).box(0.058, 0.058, 0.024, [0.18, 0.22, 0.2]).pop();
    } else if (sid === 'sorcerer') {
      /* Iconic high-collar crimson mystic cape + golden Eye amulet on chest + crossed mystic sash! */
      const cRows = [];
      for (let i = 0; i <= 4; i++) {
        const v = i / 4, y = lerp(0.54, 1.38, v), rW = lerp(0.32, 0.218, v) * invK, row = [];
        for (let j = 0; j <= 16; j++) {
          const u = j / 16, a = lerp(FRONT58 + 0.82, FRONT58 - 0.82 + TAU, u);
          row.push([Math.cos(a) * rW, y - 0.02 * (1 - v), Math.sin(a) * rW * 0.84 - (1 - v) * 0.08 * invK - 0.03 * v * invK]);
        }
        cRows.push(row);
      }
      const nCap = B.n; B.grid(cRows, (i) => (i === 0 ? trim : man), { wrap: false });
      /* Tall dramatic standing crimson collar cradling back of neck/ears (stops behind ears — zero face clip!) */
      const colRows = [];
      for (let i = 0; i <= 3; i++) {
        const v = i / 3, y = lerp(1.375, 1.62, v), rC = lerp(0.18, 0.225, v) * invK, row = [];
        for (let j = 0; j <= 14; j++) {
          const u = j / 14, a = lerp(FRONT58 + 1.18, FRONT58 - 1.18 + TAU, u);
          const peak = Math.pow(Math.sin(u * Math.PI), 0.7);
          row.push([Math.cos(a) * rC, y + 0.03 * v * peak, Math.sin(a) * rC * 0.94 - 0.045 * invK]);
        }
        colRows.push(row);
      }
      B.grid(colRows, (i) => (i === 3 ? trim : man), { wrap: false });
      for (let x = nCap + 10; x < B.n; x += 11) B.f[x] = SHB893;
      /* Crossed chest belt straps + glowing golden green-gem Eye medallion */
      B.tube([[-0.15 * invK, 1.32, 0.14 * invK, 0.016], [0.14 * invK, 0.96, 0.14 * invK, 0.016]], [0.3, 0.18, 0.1], { seg: 5 });
      B.tube([[0.15 * invK, 1.32, 0.14 * invK, 0.016], [-0.14 * invK, 0.96, 0.14 * invK, 0.016]], [0.3, 0.18, 0.1], { seg: 5 });
      B.push().t(0, 1.24, 0.18 * invK).sphere(0.036, trim, { sx: 1.25, sy: 0.78, sz: 0.42, e: 0.24, lat: 4, lon: 8 }).pop();
      B.push().t(0, 1.24, 0.194 * invK).sphere(0.018, c.orb, { e: 0.95, lat: 3, lon: 6 }).pop();
    } else if (sid === 'windhero') {
      /* Link-style brown leather baldric cross-strap, gold belt buckle, tunic collar & hip pouch */
      B.lathe([[0.104 * invK, 1.38], [0.112 * invK, 1.445]], iv, { seg: 16, sz: () => 0.88 });
      B.tube([[-0.15 * invK, 1.34, 0.14 * invK, 0.02], [0, 1.15, 0.172 * invK, 0.022], [0.15 * invK, 0.96, 0.145 * invK, 0.02]], [0.38, 0.24, 0.13], { seg: 5 });
      B.push().t(-0.18 * invK, 0.88, 0.05 * invK).box(0.08, 0.1, 0.055, [0.34, 0.21, 0.12]).pop();
    } else if (sid === 'thunder') {
      /* White high-collar hero coat with dramatic crimson collar rim & gold buttons */
      B.lathe([[0.108 * invK, 1.38], [0.12 * invK, 1.475], [0.124 * invK, 1.52]], scl(robe, 0.96), { seg: 18, sz: () => 0.88, a0: FRONT58 + 0.45, a1: FRONT58 - 0.45 + TAU });
      B.lathe([[0.12 * invK, 1.495], [0.126 * invK, 1.525]], man, { seg: 18, sz: () => 0.88, a0: FRONT58 + 0.45, a1: FRONT58 - 0.45 + TAU });
      for (const s of [-1, 1]) B.push().t(s * 0.075 * invK, 1.24, 0.165 * invK).sphere(0.013, trim, { e: 0.25, lat: 3, lon: 5 }).pop();
    } else if (sid === 'flamealch') {
      /* Crimson alchemist lapel collar + black vest tie + gold pocket chain! */
      B.lathe([[0.112 * invK, 1.37], [0.128 * invK, 1.445]], robe, { seg: 18, sz: () => 0.86, a0: FRONT58 + 0.48, a1: FRONT58 - 0.48 + TAU });
      B.push().t(0, 1.23, 0.168 * invK).box(0.036, 0.16, 0.02, [0.1, 0.1, 0.12]).pop();
      B.tube([[-0.06 * invK, 0.96, 0.162 * invK, 0.008], [-0.1 * invK, 0.88, 0.165 * invK, 0.008], [-0.14 * invK, 0.94, 0.155 * invK, 0.008]], trim, { seg: 4 });
    } else if (sid === 'darklord') {
      /* imposing matte obsidian pauldrons, armored rib panel & glowing crimson chest control core! */
      const p0 = B.n;
      for (const s of [-1, 1]) {
        B.push().t(s * 0.26 * invK, 1.35, 0).rz(-s * 0.34).sphere(0.1 * invK, [0.09, 0.09, 0.12], { sx: 1.15, sy: 0.56, sz: 1.05, lat: 5, lon: 10 }).pop();
        B.push().t(s * 0.275 * invK, 1.325, 0).rz(-s * 0.34).sphere(0.082 * invK, trim, { sx: 1.18, sy: 0.14, sz: 1.02, lat: 3, lon: 8 }).pop();
      }
      for (let x = p0 + 10; x < B.n; x += 11) B.f[x] = SHB893;
      B.push().t(0, 1.18, 0.174 * invK).box(0.11, 0.12, 0.036, [0.14, 0.14, 0.18]).pop();
      B.push().t(-0.025, 1.2, 0.194 * invK).box(0.022, 0.036, 0.012, c.orb, { e: 0.95 }).pop();
      B.push().t(0.022, 1.185, 0.194 * invK).box(0.028, 0.018, 0.012, [0.25, 0.72, 1.0], { e: 0.85 }).pop();
      B.push().t(0, 1.145, 0.194 * invK).box(0.075, 0.014, 0.012, trim, { e: 0.25 }).pop();
      B.push().t(0, 0.96, 0.16 * invK).box(0.15, 0.045, 0.032, [0.18, 0.18, 0.22]).pop();
    }
    return;
  }
  if (k === 'robe') {
    const invK = 1 / BODYK74, S = 24, sid = c.style99 || 'starlight', fCut = c.bodyCut99 || 'dress';
    const navy = c.mantle || [0.16, 0.25, 0.46], iv = c.inner || [0.94, 0.96, 1.0], skCol = c.skirtCol99 || robe;
    const sashCol = sid === 'lunar' ? trim : (sid === 'verdant' ? navy : navy);
    /* varied heroine silhouettes: shortdress (mini), dress (bell), tunic (adventurer), longgown (floor/calf regal!) */
    const hemR = sid === 'crimson' || sid === 'lunar' || fCut === 'longgown' ? 0.355 : fCut === 'shortdress' ? 0.305 : fCut === 'tunic' ? 0.285 : 0.32;
    const hemY0 = fCut === 'longgown' ? 0.22 : fCut === 'shortdress' ? 0.58 : fCut === 'tunic' ? 0.54 : 0.48;
    const PROF = [
      [hemR, hemY0, 0.88], [hemR * 0.92, lerp(hemY0, 0.8, 0.22), 0.84], [0.252, lerp(hemY0, 0.8, 0.58), 0.8], [0.195, 0.8, 0.77],
      [0.145, 0.9, 0.74], [0.122, 0.98, 0.74], [0.132, 1.06, 0.74], [0.158, 1.16, 0.76],
      [0.156, 1.24, 0.72], [0.184, 1.32, 0.66], [0.155, 1.375, 0.68], [0.095, 1.405, 0.85], [0.052, 1.425, 0.96]
    ];
    const rows = PROF.map(([rw, y, sz]) => {
      const row = [], rx = rw * invK, rz = rw * sz * invK;
      const pleat = y < 0.88 ? 0.045 * Math.pow((0.88 - y) / 0.4, 1.2) : 0;
      for (let j = 0; j <= S; j++) {
        const a = j / S * TAU, pf = 1 + pleat * Math.sin(a * 10);
        row.push([Math.cos(a) * rx * pf, y, Math.sin(a) * rz * pf]);
      }
      row[S] = row[0].slice();
      return row;
    });
    const nBody0 = B.n;
    B.grid(rows, (i, j) => {
      const y = PROF[i][1], a = j / S * TAU;
      if (y <= 0.52) return iv;
      if (y >= 1.29 && y <= 1.42) return navy;
      const pl = y < 0.88 ? 1 + 0.07 * Math.sin(a * 10) : 1;
      return scl(y < 0.94 ? skCol : robe, (0.86 + 0.14 * clamp(y / 1.25, 0, 1)) * pl);
    }, { wrap: true, cell: (i, j) => {
      const y = (PROF[i][1] + PROF[i + 1][1]) * 0.5, a = (j + 0.5) / S * TAU;
      let da = a - FRONT58; da -= Math.round(da / TAU) * TAU;
      if (y < hemY0 + 0.035) return iv;
      if (y >= hemY0 + 0.035 && y < hemY0 + 0.062) return trim;
      if (sid === 'crimson' && y >= 0.59 && y < 0.618) return navy;
      if (sid === 'scarlet' && y >= 0.568 && y < 0.596) return trim;
      if (sid === 'sunpriest' && y >= 0.55 && y < 0.576) return trim;
      if (sid === 'shadowcat' && y >= 0.565 && y < 0.592) return trim;
      if (sid === 'violet' && y >= 0.57 && y < 0.592) return trim;
      if (sid === 'elfsage' && y >= 0.568 && y < 0.59) return trim;
      if (y >= 0.935 && y <= (sid === 'lunar' || sid === 'sunpriest' ? 1.03 : 1.01)) return sid === 'elfsage' || sid === 'icequeen' || sid === 'sunpriest' ? trim : sashCol;
      if (y < 0.935 && Math.abs(da) < 0.15 && sid !== 'lunar' && sid !== 'sunpriest') return sid === 'crimson' || sid === 'scarlet' ? navy : sid === 'elfsage' ? trim : iv;
      if (y >= 1.295 && y < 1.318) return sid === 'crimson' || sid === 'violet' || sid === 'elfsage' || sid === 'scarlet' || sid === 'shadowcat' ? trim : iv;
      if (y >= 1.318) return sid === 'elfsage' || sid === 'sunpriest' ? iv : navy;
      const pl = y < 0.88 ? 1 + 0.07 * Math.sin(a * 10) : 1;
      return scl(y < 0.94 ? skCol : robe, (0.86 + 0.14 * clamp(y / 1.25, 0, 1)) * pl);
    } });
    for (let x = nBody0 + 1; x < B.n; x += 11) if (B.f[x] >= 1.27) B.f[x + 9] = SHB893;
    /* crisp ivory pleated under-hem peek just beneath coat hem */
    B.lathe([[hemR * 0.94 * invK, hemY0 - 0.035], [hemR * 0.99 * invK, hemY0 + 0.008]], iv, { seg: 20, sz: () => 0.88, rf: (a) => 1 + 0.03 * Math.sin(a * 12) });
    /* Crimson Witch: wider scalloped dark velvet shoulder capelet */
    if (sid === 'crimson') {
      const cRows = [], cS = 24;
      for (let i = 0; i <= 3; i++) {
        const v = i / 3, y = lerp(1.22, 1.375, v), rC = lerp(0.245, 0.145, v) * invK, szC = lerp(0.74, 0.68, v), row = [];
        for (let j = 0; j <= cS; j++) { const a = j / cS * TAU, sc = 1 + 0.05 * (1 - v) * Math.sin(a * 8); row.push([Math.cos(a) * rC * sc, y - 0.02 * (1 - v) * Math.abs(Math.sin(a * 4)), Math.sin(a) * rC * szC * sc]); }
        row[cS] = row[0].slice(); cRows.push(row);
      }
      const nC0 = B.n; B.grid(cRows, (i) => (i === 0 ? trim : navy), { wrap: true });
      for (let x = nC0 + 10; x < B.n; x += 11) B.f[x] = SHB893;
    }
    /* Elfsage: cozy white-and-crimson striped neck scarf + gold-trimmed white capelet */
    if (sid === 'elfsage') {
      B.lathe([[0.12 * invK, 1.345], [0.132 * invK, 1.39], [0.112 * invK, 1.43]], (i) => (i === 1 ? (c.scarfAlt99 || [0.78, 0.18, 0.22]) : iv), { seg: 18, sz: () => 0.84 });
      B.push().t(0.052 * invK, 1.24, 0.138 * invK).box(0.052, 0.18, 0.018, iv).pop();
    }
    /* Scarlet: twin glowing chaos chest corset trim gems */
    if (sid === 'scarlet') {
      for (const s of [-1, 1]) B.push().t(s * 0.068, 1.18, 0.118 * invK).sphere(0.015, c.orb, { e: 0.9, lat: 3, lon: 5 }).pop();
    }
    /* Icequeen: frosted crystalline shoulder drape collar */
    if (sid === 'icequeen') {
      const iRows = [];
      for (let i = 0; i <= 2; i++) {
        const v = i / 2, y = lerp(1.24, 1.38, v), rI = lerp(0.22, 0.13, v) * invK, row = [];
        for (let j = 0; j <= 16; j++) { const a = lerp(FRONT58 + 0.72, FRONT58 - 0.72 + TAU, j / 16); row.push([Math.cos(a) * rI, y, Math.sin(a) * rI * 0.76]); }
        iRows.push(row);
      }
      const nI = B.n; B.grid(iRows, (i) => (i === 0 ? trim : c.cape), { wrap: false });
      for (let x = nI + 10; x < B.n; x += 11) B.f[x] = SHB893;
    }
    /* Verdant Ranger: diagonal leather cross-strap across bodice */
    if (sid === 'verdant') {
      B.tube([[-0.11 * invK, 1.33, 0.095 * invK, 0.015], [0, 1.15, 0.118 * invK, 0.016], [0.1 * invK, 0.99, 0.098 * invK, 0.015]], navy, { seg: 5 });
    }
    /* slim graceful neck smoothly meeting head base */
    B.lathe([[0.048 * invK, 1.38], [0.044 * invK, 1.45], [0.046 * invK, 1.5]], c.skin, { seg: 12 });
    /* dainty glowing brooch seated right on the front collar edge */
    const broZ = sid === 'crimson' ? 0.138 * invK : sid === 'elfsage' ? 0.142 * invK : 0.125 * invK;
    B.push().t(0, 1.31, broZ).sphere(0.022, c.orb, { e: 0.88, lat: 4, lon: 6 }).pop();
    B.push().t(0, 1.31, broZ - 0.007).sphere(0.03, trim, { sx: 1.05, sy: 1.05, sz: 0.45, lat: 3, lon: 6 }).pop();
    /* subtle gold waist buckle clasp & flush back bow (twin fluttering sash ribbons are Verlet physics in 0940!) */
    B.push().t(0, 0.975, 0.096 * invK).box(0.046, 0.036, 0.016, sid === 'lunar' ? navy : trim, { e: 0.18 }).pop();
    const zb = -0.098 * invK, bowCol = sid === 'lunar' || sid === 'elfsage' ? trim : sid === 'crimson' ? robe : iv;
    for (const s of [-1, 1]) B.push().t(s * 0.046, 0.975, zb - 0.014).rz(s * 0.24).ry(s * -0.2).sphere(0.042, bowCol, { sx: 1.45, sy: 0.7, sz: 0.42, lat: 4, lon: 8 }).pop();
    B.push().t(0, 0.975, zb - 0.022).sphere(0.022, trim, { sx: 1.0, sy: 0.85, sz: 0.75, lat: 4, lon: 6 }).pop();
    /* clean minimal bodice front seam buttons */
    for (let bi = 0; bi < 3; bi++) {
      const by = 1.08 + bi * 0.072;
      B.push().t(0, by, (0.105 + bi * 0.008) * invK).sphere(0.01, trim, { e: 0.16, lat: 3, lon: 5 }).pop();
    }
    return;
  }
  /* the trousers' seat under short or open clothes */
  if (K.open || hemY > 0.3) B.lathe([[0.19, 0.64], [0.228, 0.78], [0.238, 0.86]], pants, { seg: 12, sz: dep58 });
  /* the cloth: one lathe (or, open at the front, a skirt arc under a full torso) */
  if (K.open) {
    const a0 = FRONT58 + K.open, a1 = FRONT58 - K.open + TAU, sp = sk.concat([TORSO58[0]]);
    paintLathe24(B, sp, a0, a1, S, base, pt84, c, rf); paintLathe24(B, TORSO893, undefined, undefined, S, base, pt84, c, null); yoke893(B, shade);   /* (the shoulders cut as a robe's; the paint cut to its edges: v2.24) */
    for (const a of [a0, a1]) B.lathe(sp, trim, { seg: 1, a0: a - 0.035, a1: a + 0.035, sz: dep58, rf: (aa, y) => rf(aa, y) * 1.014 });   /* the front edges */
  } else { const P2 = sk.concat(TORSO893); paintLathe24(B, P2, undefined, undefined, S, base, pt84, c, rf); yoke893(B, shade); }   /* (up to the chest, then the shoulders cut as a robe's) */
  /* the hem's trim (a design's kind has its own — its bands, the stiff skirt's paint: K.x90) */
  if (k === 'royal') ring58(B, c, hemY, hemY + 0.09, 1.03, fur58([0.96, 0.95, 0.92]));
  else if (k === 'robe') {
    /* crisp ivory pleated petticoat peek + slim gold accent hem */
    const oH = { seg: 20, sz: dep58, rf: (a, y) => 1 + 1.15 * fa58(y) * fold53(a) };
    B.lathe([[R58(P, hemY) * 0.985, hemY - 0.035], [R58(P, hemY) * 1.005, hemY + 0.025]], inner, oH);
    ring58(B, c, hemY, hemY + 0.038, 1.022, inner);
    ring58(B, c, hemY + 0.038, hemY + 0.056, 1.024, trim);
  }
  else if (K.hem !== false) ring58(B, c, hemY, hemY + 0.06, 1.016, trim);
  if (K.x90) K.x90(B, c);
  /* the neck */
  B.lathe([[0.07, 1.34], [0.064, 1.44], [0.06, 1.52]], c.skin, { seg: 10 });
  /* each kind's own parts */
  const belt = (y0, y1, col) => B.lathe([[R58(P, y0) * 1.03, y0], [R58(P, y1) * 1.03, y1]], col, { seg: S, sz: dep58 });
  const buckle = (y, col) => B.push().t(0, y, R58(P, y) * dep58(y) * 1.03 + 0.004).box(0.1, 0.075, 0.025, col, { e: 0.2 }).pop();
  const collar = (r0, r1, h, col) => B.lathe([[r0 / BODYK74, 1.39], [r1 / BODYK74, 1.39 + h]], col, { seg: 16, sz: () => 0.92 });
  switch (k) {
    case 'robe': case 'royal': case 'habit': case 'gown': {
      if (k !== 'habit') {   /* the lighter front panel */
        const w = 0.2; B.lathe(P.slice(0, nS + 1), (i) => scl(inner, 0.9 + 0.1 * i / nS), { seg: 4, a0: FRONT58 - w, a1: FRONT58 + w, sz: dep58, rf: (a, y) => rf(a, y) * 1.012 });
        for (const d of [-1, 1]) B.lathe(P.slice(0, nS + 1), trim, { seg: 1, a0: FRONT58 + d * w - 0.017, a1: FRONT58 + d * w + 0.017, sz: dep58, rf: (a, y) => rf(a, y) * 1.02 });
      } else {   /* a scapular: a long panel down the front, a rope belt and a deep hood at the back */
        patch58(B, c, 0.02, 1.33, () => 0.26, scl(mantle, 0.95), 1.015, 10);
        const R = []; for (let i = 0; i <= 16; i++) { const a = i / 16 * TAU; R.push([Math.cos(a) * R58(P, 0.84) * 1.06, 0.84, Math.sin(a) * R58(P, 0.84) * dep58(0.84) * 1.06, 0.018]); }
        B.tube(R, mixc(trim, [0.8, 0.7, 0.5], 0.5), { seg: 5 });
        B.tube([[0.08, 0.84, 0.17, 0.016], [0.1, 0.65, 0.2, 0.014], [0.105, 0.5, 0.21, 0.012]], mixc(trim, [0.8, 0.7, 0.5], 0.5), { seg: 5 });
        B.push().t(0.105, 0.48, 0.21).sphere(0.03, trim, { lat: 3, lon: 6 }).pop();
      }
      if (k === 'gown') { belt(0.76, 0.88, scl(trim, 0.5)); buckle(0.8, trim); }   /* (the houppelande's wide belt) */
      else if (k !== 'habit') { belt(0.79, 0.87, scl(trim, 0.42)); buckle(0.795, trim); }
      if (k === 'robe') {   /* tailored academy coat: fitted shoulder capelet/collar, crisp back waist bow + twin flowing coat-tail ribbons */
        const S8 = 32, invK = 1 / BODYK74, q8 = [0, 0, 0], nM0 = B.n;
        const rowsM = [], usM = [0.48, 0.48, 0.53, 0.65, 0.78, 0.9, 0.96], offsM = [0.002, 0.011, 0.012, 0.01, 0.009, 0.007, 0.004];
        for (let i = 0; i < usM.length; i++) {
          const u = usM[i], off = offsM[i] * invK, row = [];
          for (let j = 0; j <= S8; j++) {
            const a = j / S8 * TAU; ykAt893(u, a, q8);
            const hl = Math.hypot(q8[0], q8[2]) || 1, dx = q8[0] / hl, dz = q8[2] / hl;
            row.push([q8[0] * invK + dx * off, q8[1] + (i === 0 ? -0.002 : 0), q8[2] * invK + dz * off]);
          }
          row[S8] = row[0].slice(); rowsM.push(row);
        }
        B.grid(rowsM, (i) => (i <= 2 ? inner : scl(mantle, 0.94 + 0.02 * i)), { wrap: true, cell: (i) => (i < 2 ? inner : scl(mantle, 0.94 + 0.015 * i)) });
        for (let x = nM0 + 10; x < B.n; x += 11) B.f[x] = SHB893;
        /* dainty ivory back-waist bow + fluttering twin sash ribbons (focal silhouette detail from gameplay camera!) */
        const zb = -R58(P, 0.83) * dep58(0.83) * 1.08;
        for (const s of [-1, 1]) {
          B.push().t(s * 0.055, 0.835, zb - 0.022).rz(s * 0.25).ry(s * -0.22).sphere(0.048, inner, { sx: 1.45, sy: 0.72, sz: 0.42, lat: 4, lon: 8 }).pop();
          B.tube([[s * 0.018, 0.82, zb - 0.018, 0.022], [s * 0.068, 0.7, zb - 0.065, 0.02], [s * 0.11, 0.54, zb - 0.115, 0.014], [s * 0.125, 0.45, zb - 0.145, 0.004]], inner, { seg: 6 });
        }
        B.push().t(0, 0.83, zb - 0.028).sphere(0.026, trim, { sx: 1.0, sy: 0.85, sz: 0.75, lat: 4, lon: 6 }).pop();
        /* delicate twin bodice front buttons in gold */
        for (let bi = 0; bi < 3; bi++) {
          const by = 0.96 + bi * 0.115, bz = R58(P, by) * dep58(by) * 1.028;
          for (const s of [-1, 1]) B.push().t(s * 0.048, by, bz).sphere(0.012, trim, { e: 0.15, lat: 3, lon: 5 }).pop();
        }
      }
      if (k === 'royal') {   /* a plush ivory shoulder cape with subtle gold trim, open at the chest (drape893) */
        drape893(B, { y1: a => 1.17 - 0.03 * Math.max(0, Math.cos(a - FRONT58 - Math.PI)), off: 0.016, a0: FRONT58 + 0.55, a1: FRONT58 - 0.55 + TAU, seg: 30, rows: 6, fold: 0.008, nf: 14,
          col: (j, a) => { const h = hash56(j, Math.round(a * 9), 3.7); return scl([0.96, 0.94, 0.9], 0.89 + 0.1 * h); }, edge: trim, th: 0.02 });
        B.push().t(0, 1.25, 0.22).sphere(0.035, c.orb, { e: 0.8, lat: 4, lon: 6 }).pop();
      }
      if (k === 'gown') B.lathe([[0.106 / BODYK74, 1.385], [0.114 / BODYK74, 1.45], [0.122 / BODYK74, 1.515]], scl(robe, 0.9), { seg: 16, sz: () => 0.92, a0: FRONT58 + 0.5, a1: FRONT58 - 0.5 + TAU });   /* (the houppelande's high standing collar, open at the throat, fitted to the neck) */
      else collar(0.098, 0.086, 0.062, trim);
      B.push().t(0, 1.366, 0.128 / BODYK74).sphere(0.023, c.orb, { e: 0.75, lat: 4, lon: 6 }).pop();   /* the brooch seated on the chest yoke */
      if (k === 'habit' && !hood59(c)) B.push().t(0, 1.335, -0.185 / BODYK74).sphere(0.125, scl(mantle, 0.92), { sx: 1.22, sy: 0.6, sz: 0.78, lat: 4, lon: 9 }).pop();   /* habit resting hood only */
      break;
    }
    case 'coat': case 'duster': {
      patch58(B, c, 0.86, 1.33, y => 0.07 + 0.3 * clamp((y - 0.9) / 0.43, 0, 1), inner, 1.012);       /* the shirt in a V */
      for (const d of [-1, 1]) B.tube([[d * 0.04, 0.86, 0.172], [d * 0.12, 1.08, 0.183], [d * 0.2, 1.3, 0.155]].map(p => p.concat(0.02)), trim, { seg: 5 });   /* lapels */
      for (let i = 0; i < 3; i++) B.push().t(-0.05, 0.92 + i * 0.1, R58(P, 0.92 + i * 0.1) * dep58(0.92 + i * 0.1) + 0.01).sphere(0.017, trim, { lat: 3, lon: 5, e: 0.15 }).pop();
      belt(0.8, 0.86, scl(trim, 0.4)); buckle(0.815, trim);
      B.lathe([[0.106 / BODYK74, 1.385], [0.122 / BODYK74, 1.46], [0.132 / BODYK74, 1.52]], scl(robe, 0.85), { seg: 16, a0: FRONT58 + 0.72, a1: FRONT58 - 0.72 + TAU, sz: () => 0.88 });   /* a standing collar fitted to the neck */
      if (k === 'duster') drape893(B, { y1: 1.0, off: 0.014, a0: FRONT58 + 0.3, a1: FRONT58 - 0.3 + TAU, seg: 30, rows: 8, fold: 0.018, nf: 9, col: (j, a, y) => scl(mantle, 0.9 + 0.1 * clamp((y - 1) / 0.39, 0, 1)), th: 0.01 });   /* a shoulder cape (laid on the shoulders: drape893) */
      break;
    }
    case 'tunic': {
      belt(0.78, 0.86, scl(trim, 0.42)); buckle(0.785, trim);
      collar(0.094, 0.09, 0.048, trim);
      patch58(B, c, 1.1, 1.34, y => 0.05 + 0.1 * (y - 1.1) / 0.24, inner, 1.01, 3);
      break;
    }
  }
  /* universal heroic details for non-robe archetypes (robe keeps a sleek tailored anime silhouette without boxy pauldrons) */
  const hasBespokeSet = !!(c.robeD && c.robeD.set && SETS84[c.robeD.set] && !SETS84[c.robeD.set].ladder);
  if (!hasBespokeSet && k !== 'robe') {
    const px = 0.272 / BODYK74, p0 = B.n;
    for (const s of [-1, 1]) {
      B.push().t(s * px, 1.392, 0).rz(-s * 0.36).sphere(0.082 / BODYK74, scl(robe, 0.82), { sx: 1.08, sy: 0.44, sz: 0.96, lat: 4, lon: 10 }).pop();
      B.push().t(s * (0.284 / BODYK74), 1.378, 0).rz(-s * 0.36).sphere(0.072 / BODYK74, trim, { sx: 1.14, sy: 0.18, sz: 1.02, lat: 3, lon: 10 }).pop();
    }
    for (let x = p0 + 10; x < B.n; x += 11) B.f[x] = SHB893;
    const yP = 0.79, rSk = R58(P, yP), dSk = dep58(yP);
    const putBelt = (a, off, fn) => {
      const ca = Math.cos(a), sa = Math.sin(a), ex = ca * rSk * 1.05 + ca * (off / BODYK74), ez = sa * rSk * dSk * 1.05 + sa * (off / BODYK74);
      B.push().t(ex, yP, ez).ry(-a + Math.PI / 2); fn(); B.pop();
    };
    putBelt(FRONT58 - 1.25, 0.01, () => {   /* right-hip satchel, wholly below SKP855=0.84 so it rides the panel cleanly */
      B.push().rz(0.08).box(0.082 / BODYK74, 0.082, 0.056 / BODYK74, [0.3, 0.19, 0.1]).pop();
      B.push().t(0, 0.032, 0.004 / BODYK74).rz(0.08).box(0.086 / BODYK74, 0.022, 0.06 / BODYK74, trim).pop();
    });
    putBelt(FRONT58 + 1.25, 0.008, () => {    /* left-hip glowing mana vial, mounted flush outside the belt/skirt */
      B.push().rz(-0.08).cyl(8, 0.023 / BODYK74, 0.021 / BODYK74, 0.076, c.orb || [0.4, 0.85, 1], { e: 0.7, cap1: true }).pop();
      B.push().t(0, 0.04, 0).rz(-0.08).cyl(8, 0.026 / BODYK74, 0.026 / BODYK74, 0.018, trim).pop();
    });
  }
}

/* ---------- arms: a sleeve (by kind), a cuff and a hand ---------- */
function arm58(A, c) {
  const K = KIND58[kind58(c)], robe = c.robe, trim = c.trim, skin = c.skin, top = [...TOP893], d = c.robeD, t = d ? d.tier : -1;
  const lin = d && t >= 2 ? (c.inner || trim) : scl(robe, 0.28);   /* (the lining shows inside the cuff from tier III) */
  if (setArm84(A, c)) { /* a set's own sleeve */ }
  else {
    /* sleek tapered sleeve (masculine athletic sleeves & cuffs for heroes, slim cuffs for heroines!) */
    const slCol = c.male99 && c.style99 === 'shinobi' ? (c.inner || robe) : robe;
    const capCol = c.male99 ? (c.style99 === 'greybeard' ? c.mantle : c.style99 === 'shinobi' ? (c.inner || robe) : c.robe) : (c.style99 === 'elfsage' ? (c.robe || [0.94, 0.94, 0.97]) : (c.mantle || [0.16, 0.25, 0.46]));
    const cuffIv = c.male99 ? (c.cuffCol99 || slCol) : (c.inner || [0.94, 0.96, 1.0]);
    const sr = c.male99 ? 1.14 : 1.0;
    A.lathe([[0.05 * sr, -0.595], [0.052 * sr, -0.5], [0.058 * sr, -0.36], [0.064 * sr, -0.22], [0.07 * sr, -0.09], [0.066 * sr, -0.02]], (i) => scl(slCol, 0.88 + 0.12 * i / 6), { seg: 14 });
    A.lathe([[0.068 * sr, -0.045], [0.064 * sr, 0.005], [0.038 * sr, 0.026], [0, 0.03]], capCol, { seg: 14 });
    A.lathe([[0.062 * sr, -0.618], [0.068 * sr, -0.568], [0.06 * sr, -0.528]], cuffIv, { seg: 14 });
    if (!c.male99 || c.style99 === 'sorcerer' || c.style99 === 'whitewolf') {
      A.lathe([[0.06 * sr, -0.532], [0.062 * sr, -0.514]], trim, { seg: 14, e: 0.15 });
    }
    if (t >= 4) A.lathe([[0.061, -0.512], [0.061, -0.502]], d.glow, { seg: 14, e: 0.35 + 0.05 * t });
  }
  A.lathe([[0.044, -0.625], [0.048, -0.595]], skin, { seg: 12 });   /* slim wrist */
  A.push().t(0, -0.658, 0.014).sphere(0.044, skin, { sx: 0.85, sy: 1.06, sz: 0.78, lat: 5, lon: 9 }).pop();   /* cute rounded hand */
  A.push().t(0.032, -0.646, 0.028).sphere(0.017, skin, { sx: 0.82, sy: 1.45, sz: 0.82, lat: 4, lon: 6 }).pop();   /* thumb */
}

/* ---------- legs: the trousers and the shoes (origin at the hip; the ground is 0.9 below) ---------- */
/* a thigh (origin at the hip) and a shin with its shoe (origin at the knee, 0.45 below): the knee bends */
const KNEE59 = 0.45;
function leg58(L, c) {
  const stock = c && c.male99 ? (c.pantsCol99 || [0.15, 0.16, 0.22]) : (c && c.kind58 === 'robe' ? [0.92, 0.94, 0.98] : pants58(c));
  const rk = c && c.male99 ? 1.18 : 1.0;
  L.lathe([[0.056 * rk, -0.49], [0.06 * rk, -0.42], [0.07 * rk, -0.25], [0.08 * rk, -0.08], [0.075 * rk, 0.02], [0, 0.05]], (i) => scl(stock, 0.91 + 0.09 * i / 5), { seg: 14 });
}
function shin59(L, c) {
  const stock = c && c.male99 ? (c.pantsCol99 || [0.15, 0.16, 0.22]) : (c && c.kind58 === 'robe' ? [0.92, 0.94, 0.98] : pants58(c));
  const rk = c && c.male99 ? 1.16 : 1.0;
  L.push().t(0, KNEE59, 0);   /* (built in hip coordinates, so the shoes keep their measurements) */
  L.lathe([[0.044 * rk, -0.82], [0.049 * rk, -0.64], [0.058 * rk, -0.48], [0.06 * rk, -0.43], [0, -0.4]], (i) => scl(stock, 0.9 + 0.1 * i / 4), { seg: 14 });
  L.push().t(0, -0.44, 0.016).sphere(0.056 * rk, scl(stock, 0.95), { sz: 0.72, lat: 5, lon: 10 }).pop();   /* smooth knee */
  shoe58(L, c.bootT ? fit59(c.shoeD || null, c) : null, c.bootT || 0, c);
  L.pop();
}
const LEATHER58 = [0.3, 0.19, 0.1];
/* one shoe on a leg (leg coordinates) */
function shoe58(L, d, rt, c) {
  const tc = rt ? TIER16[rt].col : [0.95, 0.8, 0.4];
  const foot = (col, L2) => L.push().t(0, -0.858, 0.05).sphere(0.072, col, { sx: 0.85, sy: 0.58, sz: L2 || 1.55, lat: 4, lon: 8 }).pop();
  const shaft = (col, y1, r1) => L.lathe([[0.07, -0.86], [0.068, -0.7], [r1 || 0.074, y1]], col, { seg: 9 });
  if (!d) {
    /* clean rounded boots (grounded solid masculine boots for heroes, sleek cuffed boots for heroines!) */
    const isRobe = c && c.kind58 === 'robe', isMale = c && c.male99;
    const bt = rt ? LEATHER58 : (isRobe ? (c.bootCol99 || [0.16, 0.24, 0.44]) : scl(LEATHER58, 0.88));
    const cuff = rt ? tc : (c && c.trim ? c.trim : [0.95, 0.82, 0.46]);
    const iv = isRobe ? (c.bootCuff99 || c.inner || bt) : bt;
    const bk = isMale ? 1.16 : 1.0;
    L.push().t(0, -0.862, 0.044).sphere(0.056 * bk, bt, { sx: 0.88, sy: 0.62, sz: 1.62, lat: 6, lon: 12 }).pop();
    L.push().t(0, -0.886, 0.042).sphere(0.052 * bk, scl(bt, 0.62), { sx: 0.88, sy: 0.26, sz: 1.58, lat: 4, lon: 10 }).pop();   /* smooth rounded sole */
    L.lathe([[0.048 * bk, -0.855], [0.052 * bk, -0.72], [0.062 * bk, -0.58], [0.065 * bk, -0.525]], bt, { seg: 14 });
    L.lathe([[0.066 * bk, -0.562], [0.07 * bk, -0.528], [0.064 * bk, -0.515]], iv, { seg: 14 });
    if (!isMale) L.lathe([[0.069, -0.532], [0.071, -0.52]], cuff, { seg: 14, e: rt ? 0.32 : 0.16 });
    return;
  }
  if (setShoes84(L, d, rt, c)) return;   /* a set's own shoes */
  const P = d.pal, t = d.tier, el = d.el, col = d.cloth, dk = scl(col, 0.75);
  const cuff = (y, r) => L.lathe([[r, y - 0.03], [r * 1.02, y + 0.02]], tc, { seg: 9, e: 0.35 });   /* every design keeps the rarity band */
  switch (d.style) {
    case 'slippers': foot(col, 1.7); L.push().t(0, -0.85, 0.15).tube([[0, 0, 0, 0.035], [0, 0.03, 0.05, 0.024], [0, 0.08, 0.07, 0.014], [0, 0.11, 0.03, 0]], col, { seg: 6 }).pop(); cuff(-0.8, 0.068); if (t >= 2) L.push().t(0, -0.73, 0.2).sphere(0.025, P.acc, { lat: 3, lon: 5 }).pop(); break;
    case 'boots': foot(dk); shaft(col, -0.5, 0.08); L.lathe([[0.09, -0.52], [0.1, -0.46], [0.088, -0.44]], scl(col, 1.1), { seg: 9 }); cuff(-0.6, 0.078); break;
    case 'sandals': L.push().t(0, -0.892, 0.05).box(0.12, 0.022, 0.24, dk).pop(); foot(c ? c.skin : [0.9, 0.75, 0.6], 1.45);
      for (const y of [-0.84, -0.78, -0.72, -0.66]) L.lathe([[0.066, y], [0.067, y + 0.014]], col, { seg: 9 }); cuff(-0.62, 0.066); break;
    case 'wraps': { foot(dk); const W = []; for (let i = 0; i <= 24; i++) { const u = i / 24, a = u * TAU * 4; W.push([Math.cos(a) * 0.073, -0.85 + u * 0.36, Math.sin(a) * 0.073, 0.012]); } L.tube(W, col, { seg: 4 }); cuff(-0.5, 0.072); break; }
    case 'fur': foot(dk); shaft(col, -0.6, 0.08); L.lathe([[0.085, -0.62], [0.12, -0.57], [0.12, -0.49], [0.088, -0.45]], fur58(mixc(P.acc, [1, 1, 1], 0.5)), { seg: 10, rf: (a) => 1 + 0.06 * Math.sin(a * 7) }); cuff(-0.66, 0.08); break;
    case 'riding': foot(dk); shaft(col, -0.38, 0.09); L.lathe([[0.09, -0.4], [0.105, -0.34], [0.1, -0.33]], scl(col, 1.1), { seg: 9, a0: 0.3, a1: Math.PI - 0.3 }); L.push().t(0, -0.885, -0.06).box(0.07, 0.04, 0.05, scl(dk, 0.6)).pop();
      L.push().t(0, -0.84, -0.09).rx(Math.PI / 2).cyl(6, 0.012, 0.012, 0.05, P.metal).pop(); cuff(-0.62, 0.078); break;
  }
  /* tiers add a buckle, then gold thread at the top of the boot, then a faint glow in the stitching */
  if (t >= 4) L.push().t(0.06, -0.8, 0.05).box(0.022, 0.03, 0.012, t >= 5 ? GOLD74 : P.metal, { e: 0.1 }).pop();
  if (t >= 7) L.lathe([[0.093, -0.4], [0.094, -0.385]], GOLD74, { seg: 9, e: 0.15 });
  if (t >= 8) L.lathe([[0.072, -0.855], [0.073, -0.84]], d.glow, { seg: 9, e: 0.3 + 0.2 * (t - 8) });
  void el;
}

/* ---------- hats of many shapes (head coordinates before the head is scaled; 'pointed' is v56's hat56) ---------- */
function hatStyle58(H, d, rt) {
  const P = d.pal, t = d.tier, el = d.el, hc = d.cloth, tc = rt ? TIER16[rt].col : P.acc, M = t >= 7 ? GOLD74 : P.metal;
  let front = [0, 0.33, 0.235];   /* where the emblem goes */
  switch (d.style) {
    case 'hood': {
      const pr = [[0.31, -0.12], [0.268, -0.03], [0.232, 0.05], [0.248, 0.17], [0.25, 0.3], [0.226, 0.42], [0.155, 0.505], [0.05, 0.54]];
      H.lathe(pr, (i) => scl(hc, 0.85 + 0.15 * i / 7), { seg: 16, a0: FRONT58 + 0.8, a1: FRONT58 - 0.8 + TAU, sz: () => 1.02, oz: () => -0.02 });
      for (const a of [FRONT58 + 0.8, FRONT58 - 0.8 + TAU]) H.lathe(pr, tc, { seg: 1, a0: a - 0.06, a1: a + 0.06, rf: () => 1.02, oz: () => -0.02 });
      if (el === 'shadow' || el === 'wind' || el === 'nature' || t >= 5) H.tube([[0, 0.5, -0.1, 0.07], [0, 0.48, -0.25, 0.045], [0, 0.4, -0.38, 0.02], [0, 0.3, -0.44, 0]], hc, { seg: 7 });   /* a long point down the back */
      front = [0, 0.48, 0.12]; break;
    }
    case 'circlet': {
      H.lathe([[0.222, 0.28], [0.224, 0.31]], t >= 4 ? M : tc, { seg: 18, e: 0.2 });
      H.push().t(0, 0.3, 0.226).sphere(0.034, d.glow, { e: 0.9, lat: 3, lon: 6 }).pop();
      front = [0, 0.37, 0.215]; break;
    }
    case 'traveler': {
      H.push().t(0, 0.335, -0.01);
      H.lathe([[0.2, 0.004], [0.32, -0.004], [0.46, -0.02], [0.472, -0.03], [0.46, -0.036], [0.32, -0.018], [0.2, -0.01]], scl(hc, 0.9), { seg: 20, dy: (a, y, i) => i >= 2 && i <= 4 ? 0.035 * Math.sin(a) : 0 });
      H.lathe([[0.225, 0], [0.222, 0.1], [0.2, 0.17], [0.13, 0.2], [0, 0.205]], (i) => scl(hc, 0.92 + 0.12 * i / 4), { seg: 16, dy: (a, y, i) => i >= 3 ? -0.03 * Math.max(0, Math.cos(a - FRONT58)) : 0 });
      H.lathe([[0.229, 0.0], [0.226, 0.06]], tc, { seg: 16, e: 0.35 });
      if (t >= 2) H.push().t(-0.21, 0.06, 0.03).rz(0.9).rx(-0.4).sphere(0.13, mixc(P.acc, [1, 1, 1], 0.2), { sx: 0.22, sz: 0.1, lat: 4, lon: 7 }).pop();   /* a feather */
      H.pop(); front = [0, 0.37, 0.235]; break;
    }
    case 'beret': {
      H.lathe([[0.214, 0.33], [0.212, 0.37]], tc, { seg: 16, e: 0.35 });
      H.push().t(0.04, 0.41, -0.02).rz(-0.18).sphere(0.27, (i) => scl(hc, 0.85 + 0.15 * i / 6), { sx: 1, sy: 0.3, lat: 6, lon: 16 }).pop();
      H.push().t(0.06, 0.49, -0.02).cyl(5, 0.014, 0.008, 0.035, scl(hc, 0.8)).pop();
      if (t >= 2) H.push().t(0.2, 0.44, -0.08).rz(-0.7).rx(0.4).sphere(0.15, mixc(P.acc, [1, 1, 1], 0.2), { sx: 0.2, sz: 0.1, lat: 4, lon: 7, e: d.e * 0.5 }).pop();
      front = [0, 0.355, 0.22]; break;
    }
    case 'crown': {
      H.push().t(0, 0.31, -0.01).sphere(0.21, scl(hc, 0.9), { cap: 0.5, lat: 5, lon: 14 }).pop();
      H.lathe([[0.228, 0.3], [0.232, 0.39]], M, { seg: 18, e: 0.25 });
      for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; H.push().t(Math.cos(a) * 0.226, 0.39, Math.sin(a) * 0.226 - 0.01).cyl(4, 0.03, 0, 0.09 + (k % 2 ? 0 : 0.04), M, { e: 0.25 }).pop(); H.push().t(Math.cos(a) * 0.233, 0.345, Math.sin(a) * 0.233 - 0.01).sphere(0.017, k % 2 ? tc : d.glow, { e: 0.8, lat: 3, lon: 5 }).pop(); }
      front = [0, 0.345, 0.245]; break;
    }
  }
  if (t >= 3 && d.style === 'traveler') { H.push().t(front[0], front[1], front[2]).s(1, 1, 0.15); motif56(H, el, 0.04 + 0.004 * t, P.acc, 0.15, d.glow); H.pop(); }   /* (stitched on the band) */
  if (d.style === 'crown') H.push().t(front[0], front[1], front[2] + 0.004).sphere(0.03 + 0.004 * t, d.glow, { e: 0.5 + 0.1 * (t - 7), lat: 3, lon: 6 }).pop();   /* (the crown's stone; no horns, crystals or halos) */
}

/* ---------- weapon heads of many shapes: round a glowing core at height y, size s (a wand's s is about half a staff's) ---------- */
function wpnHead58(b, d, y, s, ec, gold) {
  const P = d.pal, t = d.tier, M = gold, A = P.acc, core = (x, yy, r) => b.push().t(x, yy, 0).sphere(r, ec, { e: 1, lat: 4, lon: 7 }).pop();
  const arc = (r, a0, a1, n, rr, col, yy) => { const R = []; for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; R.push([Math.cos(a) * r, (yy || y) + Math.sin(a) * r, 0, rr]); } b.tube(R, col, { seg: 6 }); };
  switch (d.style) {
    case 'fork': core(0, y, s * 0.42); for (const sx of [-1, 1]) b.tube([[0, y - s * 1.2, 0, s * 0.18], [sx * s * 0.5, y - s * 0.6, 0, s * 0.15], [sx * s * 0.62, y + s * 0.2, 0, s * 0.11], [sx * s * 0.4, y + s * 1.0, 0, 0]], M, { seg: 6 }); break;
    case 'ring': core(0, y, s * 0.42); arc(s * 0.9, 0, TAU, 20, s * 0.11, M); b.push().t(0, y - s * 1.15, 0).cyl(6, s * 0.2, s * 0.12, s * 0.3, M).pop(); break;
    case 'crescent': core(0, y + s * 0.15, s * 0.4); arc(s * 0.85, Math.PI * 0.85, Math.PI * 2.15, 18, s * 0.14, M, y + s * 0.1); break;
    case 'blade': core(0, y - s * 0.3, s * 0.38); b.push().t(0, y + s * 0.05, 0).s(1, 1, 0.35).cyl(4, s * 0.38, 0, s * 1.8, mixc(M, A, 0.3), { e: 0.15 }).pop(); for (const sx of [-1, 1]) b.push().t(sx * s * 0.3, y - s * 0.35, 0).rz(-sx * 1.2).cyl(4, s * 0.12, 0, s * 0.6, M).pop(); break;
    case 'cage': core(0, y, s * 0.45); for (let k = 0; k < 4; k++) { const a = k / 4 * TAU + 0.4, c = Math.cos(a), n = Math.sin(a); b.tube([[0, y - s * 1.05, 0, s * 0.07], [c * s * 0.7, y - s * 0.5, n * s * 0.7, s * 0.07], [c * s * 0.75, y + s * 0.3, n * s * 0.75, s * 0.06], [0, y + s * 1.05, 0, s * 0.06]], M, { seg: 5 }); } b.push().t(0, y + s * 1.05, 0).sphere(s * 0.14, M, { lat: 3, lon: 6 }).pop(); break;
    case 'branch': core(0, y, s * 0.4); for (let k = 0; k < 3; k++) { const a = k / 3 * TAU, c = Math.cos(a), n = Math.sin(a); b.tube([[0, y - s, 0, s * 0.14], [c * s * 0.5, y - s * 0.2, n * s * 0.5, s * 0.1], [c * s * 0.65, y + s * 0.7, n * s * 0.65, 0]], scl(WMAT56[d.el], 0.9), { seg: 5 }); b.push().t(c * s * 0.75, y + s * 0.35, n * s * 0.75).sphere(s * 0.3, A, { sx: 0.5, sz: 0.25, lat: 3, lon: 6 }).pop(); } break;
    case 'spiral': { core(0, y + s * 0.2, s * 0.4); const R = []; for (let i = 0; i <= 26; i++) { const u = i / 26, a = u * TAU * 2.2; R.push([Math.cos(a) * s * 0.62, y - s * 1.1 + u * s * 1.9, Math.sin(a) * s * 0.62, s * 0.09 * (1 - 0.5 * u)]); } b.tube(R, M, { seg: 5 }); break; }
    case 'twin': b.push().t(0, y - s * 0.55, 0).rz(Math.PI / 2).t(0, -s * 0.8, 0).cyl(6, s * 0.1, s * 0.1, s * 1.6, M).pop(); for (const sx of [-1, 1]) { b.push().t(sx * s * 0.8, y - s * 0.55, 0).cyl(6, s * 0.12, s * 0.16, s * 0.25, M).pop(); core(sx * s * 0.8, y, s * 0.36); } break;
    case 'star': core(0, y, s * 0.4); for (let k = 0; k < 5; k++) b.push().t(0, y, 0).rz(k / 5 * TAU).t(0, s * 0.35, 0).cyl(4, s * 0.16, 0, s * (0.75 + 0.05 * t), mixc(M, A, 0.4), { e: 0.2 + d.e * 0.5 }).pop(); break;
    default: return false;   /* 'crook': the classic head (wpn56) */
  }
  if (t >= 6) for (let k = 0; k < 3; k++) { const a = k / 3 * TAU; b.push().t(Math.cos(a) * s * 1.5, y + 0.04 * Math.sin(a * 2), Math.sin(a) * s * 1.5).sphere(s * 0.2, d.glow, { e: 1, lat: 3, lon: 5 }).pop(); }
  return true;
}

/* ---------- the legs' pose: hung from the hips, swinging as the mage walks, trailing in flight ---------- */
function legs58(m, lean) {
  const P = m.P; if (!P.legL) return;
  const fly = m.gliding || m.state === 'drop', K = KIND58[kind58(m.col || {})];
  let a = 0, b = 0, keep = 0;
  if (fly) a = b = 0.25 + (m.state === 'drop' && m.in && m.in.dive ? 0.35 : 0);
  else if (m.onGround) { const sw = Math.min(hyp(m.vel.x, m.vel.z) / 7, 1.4) * (K ? K.leg : 0.45); a = -Math.sin(m.walkPh) * sw; b = -a; keep = lean; }
  else { a = -0.45; b = 0.2; keep = lean; }
  /* knees — a leg swinging forward lifts its foot; in flight both bend; in a jump the front knee tucks */
  let kL = 0, kR = 0;
  if (fly) kL = kR = 0.55;
  else if (m.onGround) { const sw = Math.min(hyp(m.vel.x, m.vel.z) / 7, 1.4) * (K ? K.leg : 0.45) * 1.5, c = Math.cos(m.walkPh); kL = Math.max(0, c) * sw; kR = Math.max(0, -c) * sw; }
  else { kL = 0.5; kR = 0.2; }
  M4.copy(P.legL, P.body); M4.translate(P.legL, HIP74, 0.9, 0); M4.rotX(P.legL, a - keep);
  M4.copy(P.legR, P.body); M4.translate(P.legR, -HIP74, 0.9, 0); M4.rotX(P.legR, b - keep);
  if (!P.shinL) return;
  M4.copy(P.shinL, P.legL); M4.translate(P.shinL, 0, -KNEE59, 0); M4.rotX(P.shinL, kL);
  M4.copy(P.shinR, P.legR); M4.translate(P.shinR, 0, -KNEE59, 0); M4.rotX(P.shinR, kR);
}

/* ---------- the equipment page's mage: the real 3D mage you wear, drawn once into the page (not a 2D sketch) ---------- */
const DOLL58 = { fb: null, tex: null, rb: null, w: 0, h: 0 };
function xfPart58(out, o, cpu, M0, M1) {   /* copy a part's vertices through a matrix (positions and normals); M1: v61, below the elbow (an arm) */
  for (let k = 0; k < cpu.length; k += 11, o += 11) {
    const x = cpu[k], y = cpu[k + 1], z = cpu[k + 2], a = cpu[k + 3], b = cpu[k + 4], c = cpu[k + 5], M = M1 && y < -ELB15 ? M1 : M0;
    out[o] = M[0] * x + M[4] * y + M[8] * z + M[12]; out[o + 1] = M[1] * x + M[5] * y + M[9] * z + M[13]; out[o + 2] = M[2] * x + M[6] * y + M[10] * z + M[14];
    out[o + 3] = M[0] * a + M[4] * b + M[8] * c; out[o + 4] = M[1] * a + M[5] * b + M[9] * c; out[o + 5] = M[2] * a + M[6] * b + M[10] * c;
    out[o + 6] = cpu[k + 6]; out[o + 7] = cpu[k + 7]; out[o + 8] = cpu[k + 8]; out[o + 9] = cpu[k + 9]; out[o + 10] = 0;
  }
  return o;
}
function dollMesh58(p) {
  const S = p.mesh, parts = [], mk = f => { const M = M4.create(); f(M); return M; };
  if (!S || !S.body || !S.body.cpu) return null;
  parts.push([S.body.cpu, mk(() => 0)]);
  if (S.head && S.head.cpu) parts.push([S.head.cpu, mk(M => M4.translate(M, 0, 1.45, 0))]);
  if (S.arm && S.arm.cpu) for (const sx of [-1, 1]) { const U = mk(M => { M4.translate(M, sx * SHO74, 1.36, 0); M4.rotZ(M, sx * 0.16); M4.rotX(M, sx > 0 ? -0.1 : -0.3); }); parts.push([S.arm.cpu, U, mk(M => fore15(M, U, sx > 0 ? 0.3 : 0.55))]); }   /* (the elbows bend a little) */
  if (S.leg && S.leg.cpu) for (const sx of [-1, 1]) parts.push([S.leg.cpu, mk(M => { M4.translate(M, sx * HIP74, 0.9, 0); M4.rotZ(M, sx * 0.03); })]);
  if (S.shin && S.shin.cpu) for (const sx of [-1, 1]) parts.push([S.shin.cpu, mk(M => { M4.translate(M, sx * HIP74, 0.9, 0); M4.rotZ(M, sx * 0.03); M4.translate(M, 0, -KNEE59, 0); })]);
  const armR = mk(M => { M4.translate(M, -SHO74, 1.36, 0); M4.rotZ(M, -0.16); M4.rotX(M, -0.3); }), foreR = mk(M => fore15(M, armR, 0.55));
  const hR = xf(foreR, 0, -0.66, 0.02, { x: 0, y: 0, z: 0 });
  const w66 = p.look66 || p.wpn, wM = mk(M => { M4.translate(M, w66 === 'orb' ? hR.x - 0.14 : hR.x, w66 === 'orb' ? hR.y + 0.16 : hR.y, w66 === 'orb' ? hR.z + 0.08 : hR.z); if (w66 === 'wand') M4.rotX(M, 0.65); else if (w66 !== 'orb') M4.rotZ(M, -0.08); });
  if (p.wpnKind === 'sig89' && S.staff && S.staff.cpu) parts.push([S.staff.cpu, wM]);   /* (your element's weapon, as held since v88.3) */
  else if (w66 && p.col.wpnD && (w66 === 'staff' || w66 === 'wand' || w66 === 'orb')) { const wb = wpn56(w66, p.col, p.col.orb, fit59(p.col.wpnD, p.col)); parts.push([wb.f.subarray(0, wb.n), wM]); }   /* (the design you hold) */
  else if (S.staff && S.staff.cpu && w66) parts.push([S.staff.cpu, wM]);
  let cl = null; const g = p.gear16;
  if (g && g.cape) { cl = cloakMesh56(fit59(p.col.capeD || null, p.col), p.col.cape || [0.8, 0.1, 0.14], p); parts.push([cl.f.subarray(0, cl.n), mk(M => M4.translate(M, 0, 1.42, -0.2))]); }
  let n = 0; for (const [c] of parts) n += c.length;
  const f = new Float32Array(n); let o = 0; for (const [c, M, M1] of parts) o = xfPart58(f, o, c, M, M1);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, f, gl.STATIC_DRAW);
  return { buf, count: n / 11, cpu: f };
}
/* draw the mage into the 2D canvas c (w x h in its own units); false if WebGL cannot */
function doll58(c, p, w, h) {
  if (!thumbInit56()) return false;
  const W = 240, H = Math.round(240 * h / w);
  if (!DOLL58.fb || DOLL58.w !== W || DOLL58.h !== H) {
    DOLL58.w = W; DOLL58.h = H;
    DOLL58.tex = DOLL58.tex || gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, DOLL58.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    DOLL58.rb = DOLL58.rb || gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, DOLL58.rb); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, W, H);
    DOLL58.fb = DOLL58.fb || gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, DOLL58.fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, DOLL58.tex, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, DOLL58.rb);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  const mesh = dollMesh58(p); if (!mesh) return false;
  const { M, VP, box } = dollView58(mesh, W, H);
  const vp = gl.getParameter(gl.VIEWPORT), dt = gl.isEnabled(gl.DEPTH_TEST), bl = gl.isEnabled(gl.BLEND), cf = gl.isEnabled(gl.CULL_FACE), cc = gl.getParameter(gl.COLOR_CLEAR_VALUE);
  gl.bindFramebuffer(gl.FRAMEBUFFER, DOLL58.fb); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE);
  const u = useProg(TH56.pr); gl.uniformMatrix4fv(u.uVP, false, VP); gl.uniformMatrix4fv(u.uM, false, M); drawMesh(mesh);
  const px = new Uint8Array(W * H * 4); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, px);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(vp[0], vp[1], vp[2], vp[3]); gl.clearColor(cc[0], cc[1], cc[2], cc[3]);
  if (!dt) gl.disable(gl.DEPTH_TEST); if (bl) gl.enable(gl.BLEND); if (cf) gl.enable(gl.CULL_FACE);
  freeMesh(mesh);
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const k = cv.getContext('2d'), im = k.createImageData(W, H);
  for (let y = 0; y < H; y++) im.data.set(px.subarray((H - 1 - y) * W * 4, (H - y) * W * 4), y * W * 4);
  k.putImageData(im, 0, 0); c.drawImage(cv, 0, 0, w, h);
  return box;
}
/* how a doll is framed in a W x H picture: turned a little to show its front, the whole figure in, its feet near the foot. */
function dollView58(mesh, W, H) {
  const M = M4.create(); M4.rotX(M, 0.06); M4.rotY(M, -0.3);
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z0 = 1e9, z1 = -1e9; const f = mesh.cpu;
  for (let k = 0; k < f.length; k += 11) { const x = f[k], y = f[k + 1], z = f[k + 2], X = M[0] * x + M[4] * y + M[8] * z, Y = M[1] * x + M[5] * y + M[9] * z, Z = M[2] * x + M[6] * y + M[10] * z; x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); z0 = Math.min(z0, Z); z1 = Math.max(z1, Z); }
  const sy = (y1 - y0) * 0.53, sx = Math.max(sy * W / H, (x1 - x0) * 0.53), syy = sx * H / W, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 + (syy - (y1 - y0) / 2) * 0.9;
  const VP = M4.create(); M4.ortho(VP, cx - sx, cx + sx, cy - syy, cy + syy, -z1 - 1, -z0 + 1);
  return { M, VP, box: { w: 2 * sx, h: 2 * syy, foot: clamp((y0 - (cy - syy)) / (2 * syy), 0, 1) } };
}
//# sourceURL=game/4-mages/0760_v58_a-new-mage-and-outfits.js

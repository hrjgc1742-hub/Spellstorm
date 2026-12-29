/* ===== 0740_v56_the-wardrobe-500-looks-each.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== The wardrobe: 500 looks, each one earned (the table the costumes are drawn from) ===== */

const SLOTS56 = ['weapon', 'hat', 'cloak', 'robe', 'shoes'];
const PAL56 = {
  arcane: { main: [0.36, 0.22, 0.68], dark: [0.14, 0.08, 0.3], acc: [0.84, 0.7, 1], metal: [0.86, 0.84, 0.95] },
  fire: { main: [0.7, 0.15, 0.07], dark: [0.24, 0.06, 0.04], acc: [1, 0.6, 0.16], metal: [0.95, 0.72, 0.3] },
  frost: { main: [0.62, 0.8, 0.95], dark: [0.14, 0.25, 0.45], acc: [0.92, 0.98, 1], metal: [0.78, 0.88, 0.96] },
  storm: { main: [0.2, 0.24, 0.48], dark: [0.07, 0.08, 0.17], acc: [1, 0.9, 0.32], metal: [0.7, 0.73, 0.82] },
  nature: { main: [0.22, 0.48, 0.18], dark: [0.09, 0.2, 0.07], acc: [0.78, 0.92, 0.36], metal: [0.62, 0.46, 0.22] },
  shadow: { main: [0.19, 0.11, 0.27], dark: [0.05, 0.03, 0.08], acc: [0.68, 0.38, 0.95], metal: [0.42, 0.4, 0.5] },
  light: { main: [0.95, 0.92, 0.82], dark: [0.72, 0.6, 0.36], acc: [1, 0.84, 0.34], metal: [1, 0.84, 0.42] },
  wind: { main: [0.5, 0.82, 0.74], dark: [0.17, 0.38, 0.4], acc: [0.92, 1, 0.96], metal: [0.84, 0.92, 0.9] },
  water: { main: [0.1, 0.38, 0.7], dark: [0.03, 0.12, 0.28], acc: [0.48, 0.9, 1], metal: [0.82, 0.9, 0.92] },
  earth: { main: [0.48, 0.34, 0.19], dark: [0.2, 0.13, 0.07], acc: [0.86, 0.6, 0.3], metal: [0.74, 0.44, 0.24] }
};
/* the shaft of a weapon, by element: wood, ice, iron, bone-white … */
const WMAT56 = { arcane: [0.8, 0.75, 0.9], fire: [0.25, 0.12, 0.08], frost: [0.75, 0.88, 0.98], storm: [0.25, 0.27, 0.35], nature: [0.38, 0.3, 0.15], shadow: [0.12, 0.08, 0.16], light: [0.95, 0.9, 0.78], wind: [0.8, 0.82, 0.75], water: [0.2, 0.5, 0.6], earth: [0.45, 0.38, 0.3] };
const ADJ56 = {
  arcane: ['Apprentice', 'Runic', 'Starlit', 'Sigil', 'Astral', 'Mystic', 'Aether', 'Celestial', 'Eldritch', 'Archmage\'s'],
  fire: ['Ember', 'Cinder', 'Kindled', 'Blazing', 'Scorching', 'Molten', 'Infernal', 'Phoenix', 'Volcanic', 'Sunfire'],
  frost: ['Chilled', 'Frosted', 'Rime', 'Glacial', 'Snowbound', 'Hoarfrost', 'Icebound', 'Winter\'s', 'Permafrost', 'Everfrost'],
  storm: ['Static', 'Crackling', 'Thunder', 'Squall', 'Voltaic', 'Tempest', 'Stormcaller', 'Lightning', 'Skybreaker', 'Thunderlord'],
  nature: ['Sprout', 'Mossy', 'Fern', 'Thorn', 'Bramble', 'Grove', 'Wildwood', 'Verdant', 'Elderoak', 'Worldtree'],
  shadow: ['Dusk', 'Shade', 'Umbral', 'Nightfall', 'Gloom', 'Veiled', 'Eclipse', 'Abyssal', 'Voidborn', 'Nightlord'],
  light: ['Dawn', 'Gleaming', 'Radiant', 'Halo', 'Sunlit', 'Luminous', 'Seraphic', 'Solar', 'Divine', 'Ascendant'],
  wind: ['Breezy', 'Drifting', 'Zephyr', 'Gusting', 'Skyward', 'Cyclone', 'Windrider', 'Tempestuous', 'Stormwing', 'Heavenwind'],
  water: ['Dewy', 'Rippling', 'Tidal', 'Coral', 'Riptide', 'Pearl', 'Deepsea', 'Leviathan', 'Maelstrom', 'Oceanlord'],
  earth: ['Pebble', 'Clay', 'Granite', 'Quarry', 'Ironroot', 'Basalt', 'Mountain', 'Obsidian', 'Titan', 'Worldstone']
};
const NOUN56 = {
  weapon: ['Focus', 'Conduit', 'Spire', 'Channel', 'Brand', 'Scepter', 'Relic', 'Heirloom', 'Paragon', 'Legend'],
  hat: ['Cap', 'Pointed Hat', 'Wide-brim', 'Peaked Hat', 'Spellcap', 'High Hat', 'Horned Hat', 'Crowned Hat', 'Diadem', 'Crown'],
  cloak: ['Mantle', 'Shawl', 'Cape', 'Wrap', 'Cloak', 'Drape', 'Shroud', 'Regalia', 'Vestment', 'Raiment'],
  robe: ['Tunic', 'Robe', 'Habit', 'Garb', 'Gown', 'Vestments', 'Regalia', 'Battle Robe', 'Grand Robe', 'Ascendant Robe'],
  shoes: ['Slippers', 'Shoes', 'Boots', 'Striders', 'Treads', 'Walkers', 'Greaves', 'Sabatons', 'Wingsteps', 'Skywalkers']
};

/* ---------- the catalogue: 5 x 10 elements x 10 tiers ---------- */
const DES56 = {};
const WOOL74 = [0.62, 0.56, 0.46], LINEN74 = [0.86, 0.82, 0.72], WHITE74 = [0.95, 0.93, 0.88], GOLD74 = [0.95, 0.78, 0.36];   /* (undyed wool #A89980, linen, white, gold thread) */
function cloth56(P, t) {   /* the dye by tier — undyed wool, a pale dye, the element's colour, deep dyes, then white and gold */
  return [mixc(WOOL74, P.main, 0.22), mixc(P.main, LINEN74, 0.48), P.main, mixc(P.main, P.dark, 0.32), mixc(P.main, P.dark, 0.18), P.main, mixc(P.main, P.dark, 0.25), mixc(P.main, P.dark, 0.42), mixc(WHITE74, P.main, 0.12), mixc(WHITE74, P.main, 0.06)][t];
}
(function () {
  for (const s of SLOTS56) {
    ARC38.flat().forEach((el, ei) => {
      for (let t = 0; t < 10; t++) {
        const P = PAL56[el];
        const d = { id: `${s}:${el}:${t}`, slot: s, el, ei, tier: t, name: `${ADJ56[el][t]} ${NOUN56[s][t]}`, pal: P, cloth: cloth56(P, t), glow: ELEM[el].col, e: t >= 7 ? 0.3 + 0.12 * (t - 7) : 0 };   /* (only the top three tiers glow) */
        DES56[d.id] = d;
      }
    });
  }
})();

/* ---------- what you wear: kept in this browser ---------- */
const WARD56 = { set: 'archmage', open: false, view: 0, vk: 0, rot: 0, pw: 'staff', old866: null };   /* (open — the Academy's pane is up; view — the Wardrobe's view, vk its camera eased; no screen, no try-on) */
const STORE56 = 'spellstorm_wardrobe';
function load56() {
  try {
    const o = JSON.parse(localStorage.getItem(STORE56) || '{}');
    if (o.stats || o.eq) WARD56.old866 = { stats: o.stats, eq: o.eq };   /* (an older version's counts and picks — written back as they were) */
    if (o.pw === 'wand' || o.pw === 'orb') WARD56.pw = o.pw;   /* what you hold */
    if (typeof o.set === 'string') WARD56.set = o.set;   /* the set you wear */
  } catch (e) { /* storage unavailable */ }
}
function save56() { try { localStorage.setItem(STORE56, JSON.stringify(Object.assign({}, WARD56.old866, { pw: WARD56.pw, set: WARD56.set }))); } catch (e) { /* storage unavailable */ } }

/* ---------- dressing a mage ---------- */
function des56(s) { return setDes84(s, curSet84()); }   /* what you wear is a set */
function robeCols56(d) {   /* the trim climbs from plain cloth to the element's colour to gold; the lining shows from tier III */
  const P = d.pal, t = d.tier;
  const trim = t <= 1 ? scl(d.cloth, 0.62) : t <= 4 ? P.acc : t <= 7 ? mixc(P.metal, gold84(d), 0.5) : gold84(d);
  const inner = t <= 1 ? mixc(d.cloth, LINEN74, 0.35) : t >= 8 ? mixc(P.main, P.acc, 0.25) : mixc(P.acc, [1, 1, 1], 0.3);
  return { robe: d.cloth, trim, inner, mantle: t >= 5 ? (t >= 8 ? mixc(WHITE74, P.main, 0.2) : P.dark) : scl(d.cloth, 0.8) };
}
/* (called by mageColors for the player) */
function dress56(c) {
  const r = des56('robe'); if (r) { const k = robeCols56(r); c.robe = k.robe; c.trim = k.trim; c.inner = k.inner; c.mantle = k.mantle; c.robeD = r; }
  const h = des56('hat'); if (h) { c.hat = h.cloth; c.hatD = h; }
  const k = des56('cloak'); if (k) { c.cape = k.cloth; c.capeD = k; }
  const s = des56('shoes'); if (s) c.shoeD = s;
  const w = des56('weapon'); if (w) c.wpnD = w;
  return dressD90(c);   /* (a design worn: its own look, 2030) */
}
/* your rivals: a set each (botDress56 in, a startMatch step) */

/* ---------- an element's emblem (in the xy plane, facing +z, about size s round the origin) ---------- */
function motif56(b, el, s, col, e, alt) {
  const c2 = alt || col, E = e || 0, E2 = Math.max(E, 0.5);
  switch (el) {
    case 'arcane': for (let k = 0; k < 4; k++) b.push().rz(k * Math.PI / 2).cyl(4, s * 0.2, 0, s, col, { e: E }).pop(); b.sphere(s * 0.24, c2, { e: E2, lat: 3, lon: 6 }); break;
    case 'fire': b.push().t(0, -s * 0.55, 0); b.cyl(7, s * 0.42, 0, s * 1.3, col, { e: E }); for (const d of [-1, 1]) b.push().t(d * s * 0.28, 0, 0).rz(-d * 0.4).cyl(6, s * 0.26, 0, s * 0.8, col, { e: E }).pop(); b.push().t(0, s * 0.35, s * 0.08).sphere(s * 0.24, c2, { e: E2, lat: 3, lon: 6 }).pop(); b.pop(); break;
    case 'frost': for (let k = 0; k < 6; k++) { b.push().rz(k * Math.PI / 3).box(s * 0.11, s, s * 0.07, col, { e: E }); for (const d of [-1, 1]) b.push().t(0, s * 0.58, 0).rz(d * 0.75).box(s * 0.08, s * 0.32, s * 0.06, col, { e: E }).pop(); b.pop(); } b.sphere(s * 0.16, c2, { e: E2, lat: 3, lon: 6 }); break;
    case 'storm': b.tube([[-s * 0.22, s * 0.95, 0, s * 0.13], [s * 0.18, s * 0.12, 0, s * 0.12], [-s * 0.16, s * 0.04, 0, s * 0.11], [s * 0.24, -s * 0.9, 0, s * 0.02]], col, { e: E, seg: 5 }); break;
    case 'nature': for (const d of [-1, 1]) b.push().rz(d * 0.55).t(0, s * 0.5, 0).sphere(s * 0.52, d > 0 ? col : c2, { sx: 0.45, sz: 0.2, lat: 4, lon: 7, e: E }).pop(); b.push().t(0, -s * 0.2, 0).cyl(5, s * 0.06, s * 0.04, s * 0.5, scl(col, 0.6)).pop(); break;
    case 'shadow': { const P = []; for (let i = 0; i <= 10; i++) { const u = i / 10, a = Math.PI * (0.3 + 1.4 * u); P.push([Math.cos(a) * s * 0.72, Math.sin(a) * s * 0.72, 0, s * (0.03 + 0.24 * Math.sin(u * Math.PI))]); } b.tube(P, col, { e: E, seg: 6 }); b.push().t(s * 0.3, s * 0.35, 0).sphere(s * 0.12, c2, { e: E2, lat: 3, lon: 5 }).pop(); break; }
    case 'light': b.sphere(s * 0.38, c2, { e: E2, lat: 4, lon: 8 }); for (let k = 0; k < 8; k++) b.push().rz(k * Math.PI / 4).t(0, s * 0.32, 0).cyl(4, s * 0.12, 0, s * (k % 2 ? 0.5 : 0.72), col, { e: E }).pop(); break;
    case 'wind': { const P = [], A = Math.PI * 2.6; for (let i = 0; i <= 14; i++) { const a = A * i / 14, r = s * (0.12 + 0.82 * i / 14); P.push([Math.cos(a) * r, Math.sin(a) * r, 0, s * 0.09 * (1 - 0.6 * i / 14)]); } b.tube(P, col, { e: E, seg: 5 }); break; }
    case 'water': b.push().t(0, -s * 0.3, 0).sphere(s * 0.52, col, { e: E, lat: 5, lon: 8 }).cyl(8, s * 0.48, 0, s * 1.15, col, { e: E }).pop(); b.push().t(-s * 0.16, -s * 0.18, s * 0.42).sphere(s * 0.12, c2, { e: E2, lat: 3, lon: 5 }).pop(); break;
    case 'earth': b.push().t(0, -s * 0.12, 0).sphere(s * 0.44, col, { lat: 2, lon: 5, sx: 1.15, e: E }).pop(); b.push().t(-s * 0.42, s * 0.3, 0).sphere(s * 0.28, c2, { lat: 2, lon: 5 }).pop(); b.push().t(s * 0.4, s * 0.34, 0).sphere(s * 0.25, col, { lat: 2, lon: 5, e: E }).pop(); break;
  }
  return b;
}

/* ---------- the hat (on the head mesh; its band in the rarity of the hat you found) ---------- */
const HATBRIM56 = [[0.17, 0.006], [0.3, -0.006], [0.44, -0.044], [0.468, -0.06], [0.44, -0.066], [0.3, -0.027], [0.17, -0.013]];
function hatDef56(H, hc, rt) {   /* the hat everyone wore before v56 (in your own colour), its band your hat's rarity */
  const tc = rt ? TIER16[rt].col : [0.95, 0.8, 0.4];
  H.push().t(0, 0.335, -0.01).lathe(HATBRIM56, scl(hc, 0.92), { seg: 16 }).pop();
  H.push().t(0, 0.335, -0.01).tube([[0, 0, 0, 0.235], [0, 0.12, -0.012, 0.2], [0, 0.25, -0.032, 0.16], [0, 0.365, -0.075, 0.118], [0, 0.45, -0.145, 0.08], [0, 0.495, -0.235, 0.048], [0, 0.49, -0.32, 0.02], [0, 0.45, -0.37, 0]], (i) => scl(hc, 0.88 + 0.16 * i / 7), { seg: 10 }).pop();
  H.push().t(0, 0.335, -0.01).lathe([[0.244, 0.0], [0.236, 0.078]], tc, { seg: 12, e: 0.35 }).pop();
  H.push().t(0, 0.372, 0.235).sphere(0.034, tc, { e: 0.7, lat: 4, lon: 6 }).pop();
}
const HATSHAPE56 = {   /* height, bend back, droop, and a sideways path, per element */
  arcane: [1, 1, 0, u => 0], fire: [1.05, 0.7, -0.08, u => 0], frost: [1.2, 0.3, 0, u => 0], storm: [1, 0.8, 0, u => 0],
  nature: [0.92, 0.6, 0.02, u => 0.09 * u * u], shadow: [1.1, 1.6, 0.14, u => 0], light: [1.25, 0.05, 0, u => 0], wind: [0.85, 1.7, 0.04, u => 0],
  water: [1, 1.2, 0, u => 0.05 * Math.sin(u * Math.PI * 1.5)], earth: [0.72, 0.3, 0, u => 0]
};
function hat56(H, d, rt) {
  if (setHat84(H, d, rt)) return;   /* a set's own hat */
  if (d.style && d.style !== 'pointed') { hatStyle58(H, d, rt); return; }   /* hoods, caps, circlets, wide brims, crowns */
  /* the wizard's pointed hat — felt with a soft droop */
  const P = d.pal, t = d.tier, el = d.el, hc = d.cloth, tc = rt ? TIER16[rt].col : (t >= 5 ? GOLD74 : scl(hc, 0.6)), S = HATSHAPE56[el], Hk = S[0] * (0.92 + 0.035 * t);
  H.push().t(0, 0.335, -0.01);
  H.lathe(HATBRIM56, scl(hc, 0.92), { seg: 18, dy: (a, y, i) => i >= 2 && i <= 4 ? -0.025 * Math.max(0, -Math.sin(a)) : 0 });   /* (the brim droops a little at the back) */
  const N = 9, pts = [];
  for (let i = 0; i < N; i++) { const u = i / (N - 1); pts.push([S[3](u), 0.5 * Hk * u - S[2] * u * u * u, -0.37 * S[1] * Math.pow(u, 2.4), 0.235 * Math.pow(1 - u, 0.85) + (i === N - 1 ? 0 : 0.002)]); }
  pts[N - 1][3] = 0;
  H.tube(pts, (i) => scl(hc, 0.86 + 0.18 * i / (N - 1)), { seg: 12 });
  H.lathe([[0.244, 0.0], [0.236, 0.07]], tc, { seg: 14, e: rt ? 0.3 : 0 });   /* the band */
  if (t >= 4) { H.push().t(0, 0.035, 0.246).s(1, 1, 0.15); motif56(H, el, 0.045 + 0.004 * t, t >= 5 ? GOLD74 : P.acc, d.e * 0.6, d.glow); H.pop(); }   /* the element, stitched on the band */
  if (t >= 5) H.lathe([[0.472, -0.068], [0.474, -0.054]], GOLD74, { seg: 20 });   /* gold thread round the brim */
  if (t >= 6) H.push().t(-0.2, 0.06, 0.1).rz(0.95).rx(-0.35).sphere(0.15, mixc(P.acc, [1, 1, 1], 0.25), { sx: 0.2, sz: 0.08, lat: 4, lon: 7 }).pop();   /* a feather in the band */
  H.pop();
}

/* ---------- the robe's extras by tier (flat or hanging — bands, a pouch, clasps, a jewel, embroidery, glowing thread) ---------- */
/* the bands round the hem: [height above the hem, height, colour, glow] */
function robeBands74(d) {
  if (d && d.tl90) return [];   /* (a design paints its own: 2030) */
  const P = d.pal, t = d.tier, B = [];
  if (t >= 2) B.push([0.1, 0.035, t >= 5 ? gold84(d) : P.acc, 0]);
  if (t >= 3) B.push([0.17, 0.02, t >= 6 ? gold84(d) : P.acc, 0]);
  if (t >= 7) B.push([0.015, 0.025, d.glow, 0.4 + 0.15 * (t - 7)]);   /* runes stitched in thread that glows */
  return B;
}
function robe56(B, c) {
  if (c.style99 || (c.robeD && c.robeD.tl90)) return;   /* (104 stylized characters already have tailored hems/trims/brooches — skip legacy rings & emblems) */
  const d = c.robeD, P = d.pal, t = d.tier, el = d.el, PR = prof58(c), hem = PR[0][1];
  const fz = y => dep58(y) * R58(PR, y);
  for (const [y, h, col, e] of robeBands74(d)) ring58(B, c, hem + y, hem + y + h, 1.02, col, e);
  if (t === 0) B.push().t(0.17, 0.74, fz(0.74) * 0.75 + 0.035).ry(0.4).box(0.09, 0.11, 0.045, LEATHER58).pop();   /* a pouch at the belt */
  if (t >= 4) for (const sx of [-1, 1]) B.push().t(sx * 0.035, 1.34, fz(1.3) * 0.98).sphere(0.02, t >= 5 ? gold84(c.robeD) : P.metal, { lat: 3, lon: 5, e: 0.15 }).pop();   /* clasps at the collar */
  if (t >= 5) B.push().t(0, 0.83, fz(0.83) * 1.035 + 0.02).sphere(0.024, d.glow, { e: 0.6 + 0.04 * t, lat: 3, lon: 6 }).pop();   /* a jewel at the belt */
  if (t >= 6) { B.push().t(0, 1.12, fz(1.12) + 0.006).s(1, 1, 0.12); motif56(B, el, 0.055 + 0.004 * t, t >= 8 ? gold84(c.robeD) : P.acc, d.e * 0.6, d.glow); B.pop(); }   /* the emblem embroidered on the chest (flat: thread, not a badge) */
  if (t >= 9) { B.push().t(0, 1.06, -fz(1.06) - 0.006).ry(Math.PI).s(1, 1, 0.1); motif56(B, el, 0.15, gold84(c.robeD), 0.5, d.glow); B.pop(); }   /* and a large one on the back */
}

/* ---------- the cloak (cloth: each cell its colour; the last row the rarity of the cape you found) ---------- */
function hash56(a, b, c) { const x = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return x - Math.floor(x); }
function capeCol56(d, i, j, sh) {   /* a cloak is one cloth, not a patchwork: its colour, shaded down its length (the lining and the hem: drawCapes) */
  const c = scl(d.cloth, sh); return [c[0], c[1], c[2], 0];
}
/* a cloak's lining, hem band and clasp by tier */
function capeLook74(d, c) {
  if (!d) { const col = (c && c.cape) || [0.8, 0.1, 0.14]; return { lining: scl(col, 0.62), hem: null, clasp: [0.6, 0.55, 0.5] }; }
  const P = d.pal, t = d.tier;
  return { lining: t <= 1 ? scl(d.cloth, 0.7) : t >= 8 ? mixc(P.main, P.acc, 0.3) : mixc(P.acc, scl(d.cloth, 0.6), 0.45),
    hem: t <= 1 ? null : t >= 8 ? gold84(d).concat(t >= 9 ? 0.45 : 0.15) : t >= 5 ? mixc(P.metal, gold84(d), 0.5).concat(0) : P.acc.concat(0), clasp: t >= 5 ? gold84(d) : t >= 2 ? P.metal : [0.45, 0.42, 0.4] };
}

/* ---------- weapons ---------- */
/* d: a design, or null for the plain look (used by pickups: the mage's own weapons keep the v53 builders) */
function wpn56(kind, c, ec, d, b) {
  b = b || new MB(() => 0.5);
  const el = d ? d.el : null, t = d ? d.tier : -1, P = d ? d.pal : null, gold = d ? (t >= 4 ? P.metal : mixc(P.acc, P.metal, 0.4)) : (c.trim || [0.95, 0.8, 0.4]), mat = d ? WMAT56[el] : [0.55, 0.36, 0.2];
  const head = (y, s) => {   /* the motif round the glowing core */
    b.push().t(0, y, 0).sphere(0.06 + 0.004 * Math.max(0, t), ec, { e: 1, lat: 4, lon: 7 }).pop();
    if (t >= 3) { b.push().t(0, y, 0).s(1, 1, 0.6); motif56(b, el, s, P.acc, d.e, d.glow); b.pop(); b.push().t(0, y, 0).ry(Math.PI / 2).s(1, 1, 0.6); motif56(b, el, s, P.acc, d.e, d.glow); b.pop(); }
    if (t >= 6) for (let k = 0; k < 3; k++) { const a = k / 3 * TAU; b.push().t(Math.cos(a) * s * 1.6, y + 0.04 * Math.sin(a * 2), Math.sin(a) * s * 1.6).sphere(0.025, d.glow, { e: 1, lat: 3, lon: 5 }).pop(); }
    if (t >= 8) for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; b.push().t(Math.cos(a) * s * 0.9, y - s * 0.9, Math.sin(a) * s * 0.9).rz(Math.cos(a) * 0.4).rx(-Math.sin(a) * 0.4).cyl(4, 0.018, 0, s * 1.1, P.metal, { e: 0.3 }).pop(); }
  };
  switch (kind) {
    case 'wand':
      b.lathe([[0.03, -0.2], [0.042, -0.16], [0.044, 0.02], [0.036, 0.08], [0.031, 0.4], [0.026, 0.78]], i => scl(mat, 0.75 + 0.25 * i / 5), { seg: 7 });
      for (const y of t >= 2 ? [-0.13, 0.03, 0.3] : [-0.13, 0.03]) b.lathe([[0.05, y], [0.05, y + 0.03]], gold, { seg: 8 });
      b.lathe([[0.034, 0.77], [0.056, 0.83], [0.05, 0.86]], gold, { seg: 8, e: 0.2 });
      if (d) { if (!wpnHead58(b, d, 0.95, 0.075 + 0.004 * t, ec, gold)) head(0.93, 0.07 + 0.006 * t); } else b.push().t(0, 0.92, 0).sphere(0.075, ec, { e: 1, lat: 5, lon: 8 }).pop();   /* a head of the design's shape */
      break;
    case 'staff':
      if (d) { staff74(b, d, ec); break; }   /* the staff ladder (staff74); below, the plain staff */
      b.lathe([[0.03, -0.75], [0.04, -0.7], [0.037, -0.2], [0.035, 0.3], [0.033, 0.62], [0.043, 0.72], [0.034, 0.8]], (i) => scl(mat, 0.78 + 0.22 * i / 6), { seg: 7, rf: (a, y) => 1 + 0.1 * Math.sin(y * 9 + a * 2) });
      b.lathe([[0.046, -0.06], [0.046, 0.16]], [0.3, 0.18, 0.1], { seg: 7 });
      b.lathe([[0.05, 0.765], [0.052, 0.82]], gold, { seg: 8, e: 0.15 });
      b.tube([[0, 0.8, 0, 0.034], [0.03, 0.9, 0, 0.031], [0.1, 0.99, 0, 0.028], [0.12, 1.08, 0, 0.025], [0.08, 1.16, 0, 0.022], [0, 1.19, 0, 0.019], [-0.07, 1.15, 0, 0.016], [-0.1, 1.07, 0, 0.012], [-0.075, 1.0, 0, 0]], (i) => scl(mat, 1 - 0.15 * i / 8), { seg: 6 });
      b.push().t(0, 0.965, 0).cyl(6, 0.062, 0, 0.17, ec, { e: 0.95 }).pop(); b.push().t(0, 0.965, 0).rx(Math.PI).cyl(6, 0.062, 0, 0.05, ec, { e: 0.7 }).pop();
      break;
    case 'orb':
      b.sphere(0.2, (i) => mixc(ec, [1, 1, 1], 0.25 * i / 8), { e: 0.35, lat: 8, lon: 12 }); b.push().t(-0.07, 0.08, 0.1).sphere(0.04, [1, 1, 1], { e: 0.9, lat: 3, lon: 6 }).pop();
      b.push().t(0, -0.25, 0).cyl(8, 0.045, 0.07, 0.05, gold).pop();
      for (let i = 0; i < 4; i++) { const a = i / 4 * TAU; b.push().t(Math.cos(a) * 0.12, -0.2, Math.sin(a) * 0.12).rz(Math.cos(a) * 0.5).rx(-Math.sin(a) * 0.5).cyl(4, 0.018, 0.01, 0.16, gold).pop(); }
      if (d && t >= 3) { const R = []; for (let i = 0; i <= 18; i++) { const a = i / 18 * TAU; R.push([Math.cos(a) * 0.27, 0, Math.sin(a) * 0.27, 0.012 + 0.002 * t]); } b.push().rx(0.35).tube(R, P.acc, { e: d.e, seg: 5 }).pop(); if (t >= 8) b.push().rz(0.9).tube(R, P.metal, { e: 0.3, seg: 5 }).pop(); }
      if (d && t >= 5) { b.push().t(0, 0.34, 0).s(1, 1, 0.6); motif56(b, el, 0.08 + 0.006 * t, P.acc, d.e, d.glow); b.pop(); }
      if (d && d.style !== 'crook') wpnHead58(b, d, 0, 0.27, ec, gold);   /* the orb's setting */
      break;
    case 'hands': {   /* no weapon — raw magic, a mote in the palm in your element's colour */
      b.sphere(0.07, mixc(ec, [1, 1, 1], 0.45), { e: 1, lat: 4, lon: 7 });
      for (let k = 0; k < 3; k++) { const a = k / 3 * TAU; b.push().t(Math.cos(a) * 0.1, 0.02 * (k - 1), Math.sin(a) * 0.1).sphere(0.022, ec, { e: 1, lat: 3, lon: 5 }).pop(); }
      break;
    }
  }
  return b;
}
/* THE STAFF LADDER (references: a walking stick, the iron-shod quarterstaff, a bishop's crozier, Gandalf's rootstaff…) */
const WOOD74 = [[0.42, 0.3, 0.18], [0.6, 0.47, 0.32], [0.5, 0.36, 0.22], [0.46, 0.31, 0.18], [0.34, 0.24, 0.15], [0.28, 0.19, 0.13], [0.22, 0.14, 0.1], [0.16, 0.11, 0.11], [0.92, 0.9, 0.85], [0.95, 0.93, 0.88]];
function staff74(b, d, ec) {
  if (setStaff84(b, d, ec)) return b;   /* a set's own staff */
  const t = d.tier, P = d.pal, wood = WOOD74[t], iron = [0.36, 0.36, 0.4], G7 = GOLD74, band = t >= 6 ? G7 : t >= 5 ? P.metal : iron, gem = mixc(ec, [1, 1, 1], 0.15);
  const gn = t === 0 ? 0.14 : t === 4 ? 0.1 : t <= 3 ? 0.03 : 0.012, top = 0.8;
  b.lathe([[0.028, -0.79], [0.036, -0.72], [0.036, -0.2], [0.035, 0.3], [0.033, 0.62], [0.034, top + 0.02]], i => scl(wood, 0.82 + 0.18 * i / 5), { seg: 7, rf: (a, y) => 1 + gn * Math.sin(y * 9 + a * 2) * (0.6 + 0.4 * Math.sin(y * 23)) });
  const gem2 = (y, r, h, e) => { b.push().t(0, y, 0).cyl(6, r, 0, h, gem, { e }).pop(); b.push().t(0, y, 0).rx(Math.PI).cyl(6, r, 0, h * 0.45, scl(gem, 0.85), { e: e * 0.8 }).pop(); };   /* a cut crystal */
  const ring = (y, h, col, e) => b.lathe([[0.041, y], [0.041, y + h]], col, { seg: 8, e: e || 0 });
  if (t >= 1) { ring(-0.07, 0.24, t >= 8 ? G7 : t >= 6 ? scl(P.dark, 0.8) : [0.3, 0.19, 0.1]); b.push().t(0, -0.83, 0).cyl(8, 0.024, 0.036, 0.07, band).pop(); }   /* a leather grip, an iron (or gold) shoe */
  if (t >= 2) for (const y of t >= 6 ? [-0.42, 0.42, 0.66] : [0.4, 0.62]) ring(y, 0.03, band, t >= 8 ? 0.2 : 0);
  if (t === 2 || t >= 6) for (const y of [0.5, 0.56]) ring(y, 0.012, t >= 6 ? scl(ec, 0.9) : ec, t >= 6 ? 0.55 : 0.35);   /* runes (enamel from tier VII) */
  const prongs = (n, r, h, col, y0, cup) => { for (let k = 0; k < n; k++) { const a = k / n * TAU + 0.3, c = Math.cos(a), s = Math.sin(a); b.tube([[c * 0.03, y0, s * 0.03, 0.02], [c * r, y0 + h * 0.45, s * r, 0.016], [c * r * cup, y0 + h, s * r * cup, 0.006]], col, { seg: 5 }); } };
  switch (t) {
    case 0: b.push().t(0, top + 0.02, 0).sphere(0.055, scl(wood, 0.9), { lat: 3, lon: 6, sy: 1.25 }).pop(); for (const [x, y] of [[0.035, 0.52], [-0.033, 0.18]]) b.push().t(x, y, 0.01).rz(x > 0 ? -0.9 : 0.9).cyl(4, 0.012, 0.004, 0.07, scl(wood, 0.85)).pop(); break;   /* a found branch: a knot at the top, two twig stubs */
    case 1: b.push().t(0, top - 0.01, 0).cyl(8, 0.041, 0.041, 0.07, iron).pop(); b.push().t(0, top + 0.06, 0).sphere(0.043, iron, { lat: 3, lon: 6 }).pop(); break;   /* an iron cap */
    case 2: b.push().t(0, top - 0.01, 0).cyl(8, 0.041, 0.034, 0.08, iron).pop(); gem2(top + 0.07, 0.03, 0.09, 0.6); break;   /* a small crystal set in the cap */
    case 3: b.tube([[0, top, 0, 0.034], [0.03, top + 0.1, 0, 0.031], [0.1, top + 0.19, 0, 0.028], [0.12, top + 0.28, 0, 0.025], [0.08, top + 0.36, 0, 0.022], [0, top + 0.39, 0, 0.019], [-0.07, top + 0.35, 0, 0.016], [-0.1, top + 0.27, 0, 0.012], [-0.075, top + 0.2, 0, 0]], (i) => scl(wood, 1 - 0.15 * i / 8), { seg: 6 });
      ring(top - 0.02, 0.04, iron); b.push().t(0.01, top + 0.2, 0).sphere(0.04, gem, { e: 0.75, lat: 3, lon: 6 }).pop(); break;   /* a crook (crozier) with a stone in its curl */
    case 4: prongs(4, 0.075, 0.24, scl(wood, 0.95), top, 0.55); gem2(top + 0.1, 0.05, 0.15, 0.8); break;   /* roots that cradle a crystal */
    case 5: ring(top - 0.02, 0.05, P.metal); prongs(3, 0.07, 0.22, P.metal, top + 0.02, 0.45); gem2(top + 0.11, 0.055, 0.17, 0.85); break;   /* three metal prongs and a crystal */
    case 6: ring(top - 0.03, 0.06, G7); prongs(4, 0.085, 0.2, G7, top + 0.02, 0.5); b.push().t(0, top + 0.14, 0).sphere(0.075, gem, { e: 0.8, lat: 5, lon: 8 }).pop(); break;   /* gilt prongs round an orb */
    case 7: { ring(top - 0.03, 0.06, G7); const R = []; for (let i = 0; i <= 16; i++) { const a = Math.PI * (1.05 + 0.9 * i / 16); R.push([Math.cos(a) * 0.13, top + 0.15 + Math.sin(a) * 0.13 + 0.13, 0, 0.022 * (1 - 0.5 * Math.abs(i - 8) / 8)]); }
      b.tube(R.map(p => [p[0], p[1] - 0.04, p[2], p[3]]), G7, { seg: 6 }); b.push().t(0, top + 0.13, 0).sphere(0.06, gem, { e: 0.9, lat: 4, lon: 7 }).pop(); break; }   /* a gilded crescent cradling a gem */
    default: {   /* VIII-X: white and gold, a crown of six points round a glowing stone (X: the stone floats, three motes round it) */
      ring(top - 0.03, 0.07, G7, 0.15); b.push().t(0, top + 0.04, 0).cyl(10, 0.05, 0.075, 0.07, G7, { e: 0.15 }).pop();
      for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; b.push().t(Math.cos(a) * 0.068, top + 0.1, Math.sin(a) * 0.068).rz(Math.cos(a) * 0.35).rx(-Math.sin(a) * 0.35).cyl(4, 0.014, 0, 0.09 + (k % 2) * 0.03, G7, { e: 0.2 }).pop(); }
      const fy = t >= 9 ? 0.2 : 0.15; gem2(top + fy, 0.05, 0.16, 0.95);
      if (t >= 9) for (let k = 0; k < 3; k++) { const a = k / 3 * TAU + 0.5; b.push().t(Math.cos(a) * 0.14, top + 0.24 + 0.03 * Math.sin(a * 2), Math.sin(a) * 0.14).sphere(0.016, mixc(gem, [1, 1, 1], 0.5), { e: 1, lat: 2, lon: 4 }).pop(); }
    }
  }
  return b;
}

/* ---------- pieces on their own (thumbnails, and items lying on the ground) ---------- */
function hatMesh56(d, col) { const b = new MB(() => 0.5); if (d) hat56(b, d, 0); else hatDef56(b, col, 0); return b; }
function shoesMesh56(d) { const b = new MB(() => 0.5); for (const sx of [-0.12, 0.12]) { b.push().t(sx, 0.9, 0); b.lathe([[0.06, -0.85], [0.064, -0.62], [0.07, -0.5]], d && d.style === 'sandals' ? [0.9, 0.75, 0.6] : [0.3, 0.28, 0.33], { seg: 9 }); shoe58(b, d, d ? 0 : 1, null); b.pop(); } return b; }   /* a pair on their shins, below the knee */   /* a pair, below the knee */

/* ---------- thumbnails: each piece drawn in 3D, once, into a little canvas ---------- */
const TH56 = { pr: null, fb: null, tex: null, rb: null, S: 112, cache: new Map(), max: 160, bad: false };   /* (the 160 pictures used last are kept, ~49 KB each) */
function thumbInit56() {
  if (TH56.pr) return true;
  try {
    TH56.pr = mkProg(`attribute vec3 aPos;attribute vec3 aNor;attribute vec4 aCol;attribute float aSway;uniform mat4 uVP;uniform mat4 uM;varying vec3 vN;varying vec4 vC;
void main(){vN=(uM*vec4(aNor,0.0)).xyz;vC=aCol;gl_Position=uVP*uM*vec4(aPos,1.0);}`, `precision mediump float;varying vec3 vN;varying vec4 vC;
void main(){vec3 n=normalize(gl_FrontFacing?vN:-vN);float d=max(dot(n,normalize(vec3(-0.45,0.75,0.6))),0.0);float f=max(dot(n,normalize(vec3(0.7,0.1,-0.4))),0.0)*0.35;
vec3 c=vC.rgb*(0.52+0.72*d+f);c=mix(c,vC.rgb*1.5,clamp(vC.a,0.0,1.0));gl_FragColor=vec4(min(c,vec3(1.0)),1.0);}`, ['aPos', 'aNor', 'aCol', 'aSway']);
    const S = TH56.S; TH56.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, TH56.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, S, S, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    TH56.rb = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, TH56.rb); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, S, S);
    TH56.fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, TH56.fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, TH56.tex, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, TH56.rb);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return true;
  } catch (e) { console.error(e); TH56.pr = null; return false; }
}
//# sourceURL=game/4-mages/0740_v56_the-wardrobe-500-looks-each.js

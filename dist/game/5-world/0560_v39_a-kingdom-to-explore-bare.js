/* ===== 0560_v39_a-kingdom-to-explore-bare.js · 5 World ===== */ 'use strict';
/* ===== A kingdom to explore, bare-handed mages, living calamities ===== */

/* ---------- reactions: gone ---------- */

/* ---------- gear shows on you ---------- */
function regear39(m) {
  if (!m || m.isMon || !m.mesh || !m.col) return;
  const g = m.gear16 || {}, t = g.hat || 0, bt = g.boots || 0, rl = g.relic || (m.relic846 ? 1 : 0);   /* (the Academy's mage shows its set's Artifact piece — a look, no Artifact) */
  if ((m.col.hatT || 0) !== t || (m.col.bootT || 0) !== bt || (m.col.relicT || 0) !== rl) {
    m.col.hatT = t; m.col.bootT = bt; m.col.relicT = rl;   /* (the Artifact's piece of the set) */   /* (a hat keeps its own colour or design; its rarity is the band) */
    const all = buildMageMeshes(m.col); for (const k of ['head', 'body', 'bodyC', 'headC']) { freeMesh(m.mesh[k]); m.mesh[k] = all[k]; } freeMesh(m.mesh.leg); m.mesh.leg = all.leg; freeMesh(m.mesh.shin); m.mesh.shin = all.shin; for (const k of ['arm', 'staff']) freeMesh(all[k]);   /* (boots are part of the body) */
  }
  /* (a cape keeps its own colour or design; its rarity is the hem — drawCapes) */
  const full = full84(m); if (full && !m.full84) flourish84(m); m.full84 = full;   /* the set complete — a burst (looks only) */
}

/* ---------- canonical single-realm size (2400 x 2400 m; HALF % 8 === 0; 480 x 5 = 2400) ---------- */
SIZE15.isle = { HALF: 1200, N: 480, CELL: 5, R: 980 };

/* ---------- the Royal City: a city wall round the castle, gate towers, streets of houses, two market squares ---------- */
function stall39(x, y, z, sa, cl) {
  const col = cl || pick([[0.74, 0.28, 0.24], [0.28, 0.44, 0.68], [0.82, 0.66, 0.28], [0.32, 0.54, 0.34]]);
  piece15(x, y, z, 3.2, 1.0, 1.6, sa, PAL.wood, 'wood', 30, { kind: 'stall', build: (bb, cm) => { const c = cm ? scl(col, cm) : col; bb.push().t(x, y, z).ry(sa).box(3.2, 1.0, 1.6, cm ? scl(PAL.wood, cm) : PAL.wood, { vary: 0.06 }).pop(); for (const sx of [-1.45, 1.45]) bb.push().t(x, y, z).ry(sa).t(sx, 0, -0.6).box(0.14, 2.6, 0.14, PAL.wood).pop(); bb.push().t(x, y + 2.6, z).ry(sa).t(0, 0, -0.2).rx(0.25).box(3.6, 0.08, 2.2, c).pop(); } });
}
function square39(cx, cz, y, R, n, R2, rng) {   /* a market square: biome-matched paving, sparkling fountain, benches, planters, stalls & bunting */
  const R0 = rng || Math.random, st = bioStyle98(cx, cz);
  decal(DEC_B, cx, cz, R2 || 13, st.plaza[0], st.plaza[1], st.plaza[2], 0.62, 0, 3, 0.05);
  decal(DEC_B, cx, cz, (R2 || 13) + 1.8, st.plaza[0] * 0.78, st.plaza[1] * 0.78, st.plaza[2] * 0.78, 0.3, 0, 3, 0.05);
  const b = bAt(cx, cz);
  b.push().t(cx, y - 0.2, cz).cyl(12, 1.8, 1.8, 0.9, PAL.stone, { vary: 0.05 }).pop();
  b.push().t(cx, y + 0.62, cz).cyl(12, 1.5, 1.5, 0.02, [0.2, 0.45, 0.65], { cap1: true, e: 0.35 }).pop();
  b.push().t(cx, y, cz).cyl(8, 0.3, 0.25, 2.2, PAL.stone).pop(); b.push().t(cx, y + 2.2, cz).cyl(8, 0.7, 0.3, 0.3, PAL.stone, { cap1: true }).pop();
  addCol({ t: 0, x: cx, z: cz, r: 1.85, top: y + 0.8 });
  FOUNTAINS97.push({ x: cx, y: y + 2.4, z: cz, r: 1.8 });
  const stalls = [];
  for (let i = 0; i < n; i++) { const a = i / n * TAU, x = cx + Math.cos(a) * R, z = cz + Math.sin(a) * R; if (blockedNear(x, z, 2.2)) continue; stalls.push([x, z]); const sa = Math.atan2(cx - x, cz - z); stall39(x, y, z, sa, st.stall[i % st.stall.length]); if (i % 2 === 0) { const q = wp15({ x, z, a: sa }, 0.9, -1.7); crate15(q[0], q[1], 0.8, R0, i === 0); } }
  for (let i = 0; i < stalls.length; i++) { const s0 = stalls[i], s1 = stalls[(i + 1) % stalls.length]; bunting97(s0[0], y + 2.75, s0[1], s1[0], y + 2.75, s1[1], R0, st.bunting); }
  for (let i = 0; i < 4; i++) {
    const ba = i * Math.PI / 2 + 0.35, bx = cx + Math.cos(ba) * 4.4, bz = cz + Math.sin(ba) * 4.4;
    if (!blockedNear(bx, bz, 1.0)) bench97(bx, y, bz, Math.atan2(cx - bx, cz - bz) + Math.PI);
    const pa = ba + Math.PI / 4, px = cx + Math.cos(pa) * 5.8, pz = cz + Math.sin(pa) * 5.8;
    if (!blockedNear(px, pz, 0.9)) planter97(px, y, pz, R0, st.flowers, st.bush);
  }
}
function buildCity39(p, R) {
  /* Royal City aligns its 4 gates, boulevards, mansions & townhouses squarely with Stormwatch Castle's gatehouse */
  const y = p.h, cx = p.x, cz = p.z, RW = 152, a0 = p.castle72 ? -p.castle72.o.a - Math.PI / 2 : R() * TAU, gates = [0, 1, 2, 3].map(k => a0 + k * Math.PI / 2), gHalf = 7.2 / RW;
  const nearGate = (a, w) => gates.some(g => Math.abs(angWrap(a - g)) < w), st = bioStyle98(cx, cz);
  /* paved grand boulevards: continuous feathered cobble ribbons (zero stamp seams) */
  for (const [rB, hw] of [[95, 3.4], [112, 2.3], [133, 3.2]]) {
    const nSeg = Math.round(TAU * rB / 6.0), pts = [];
    for (let i = 0; i < nSeg; i++) { const a = a0 + i / nSeg * TAU; pts.push([cx + Math.cos(a) * rB, cz + Math.sin(a) * rB]); }
    decalRibbon99(DEC_B, pts, hw, st.plaza, 0.56, 0.052, rB, true);
  }
  /* the city wall: 8 m high, a walkable top */
  const towers = []; for (let k = 0; k < 8; k++) towers.push(a0 + Math.PI / 8 + k * Math.PI / 4);
  for (const g of gates) for (const s of [-1, 1]) towers.push(g + s * (gHalf + 6 / RW));
  ring854(p, R, { RW, N: 96, gates, gHalf, wallH: 8, thick: 2.2, hp: 320, towers });
  /* four Noble Manor Estates symmetrically centered in diagonal quadrants, flanked by biome-matched trees */
  for (let k = 0; k < 4; k++) {
    const a = a0 + Math.PI / 4 + k * Math.PI / 2, x = cx + Math.cos(a) * 121, z = cz + Math.sin(a) * 121, ma = Math.atan2(cx - x, cz - z);
    mansion72(x, terrainH(x, z), z, ma, R);
    for (const s of [-1, 1]) {
      const q = wp15({ x, z, a: ma }, s * 13.5, 5.5);
      if (!blockedNear(q[0], q[1], 2.2)) st.tree(q[0], terrainH(q[0], q[1]), q[1], 0.92 + R() * 0.16, R);
      const q2 = wp15({ x, z, a: ma }, s * 5.2, 10.6);
      if (!blockedNear(q2[0], q2[1], 1.1)) planter97(q2[0], terrainH(q2[0], q2[1]), q2[1], R, st.flowers, st.bush);
    }
  }
  /* organized townhouse blocks aligned straight along inner (104 m) & outer (142 m) boulevards — ZERO random jitter or tree swaps */
  for (const [rr, n, hw, hd] of [[104, 24, 8.2, 6.8], [142, 36, 8.4, 6.8]]) {
    for (let i = 0; i < n; i++) {
      const a = a0 + (i + 0.5) / n * TAU;
      if (nearGate(a, 12 / rr)) continue;
      if (rr === 104 && [0, 1, 2, 3].some(k => Math.abs(angWrap(a - (a0 + Math.PI / 4 + k * Math.PI / 2))) < 14 / rr)) continue;   /* clear sightline in front of every Noble Manor Estate */
      const x = cx + Math.cos(a) * rr, z = cz + Math.sin(a) * rr;
      if (blockedNear(x, z, Math.max(hw, hd) / 2 + 1.5)) continue;
      house72(x, terrainH(x, z), z, Math.atan2(cx - x, cz - z), hw, hd, R);
    }
  }
  /* two market squares just inside East/West gates + 4 cardinal grand avenues lined with lamps, royal banners & braziers */
  for (const g of [gates[1], gates[3]]) { const qx = cx + Math.cos(g) * 122, qz = cz + Math.sin(g) * 122; square39(qx, qz, terrainH(qx, qz), 9, 7, 13, R); }
  for (let gi = 0; gi < gates.length; gi++) {
    const g = gates[gi], gx = Math.cos(g), gz = Math.sin(g), tx = -gz, tz = gx, pts = [];
    for (let r = 64; r <= RW + 12; r += 4) pts.push([cx + gx * r, cz + gz * r]);
    decalRibbon99(DEC_B, pts, 3.8, st.plaza, 0.62, 0.055, gi + 3);
    for (const r of [78, 96, 114, 134]) for (const s of [-1, 1]) {
      const lx = cx + gx * r + tx * s * 5.4, lz = cz + gz * r + tz * s * 5.4;
      if (lampFree48(lx, lz)) lamp48(lx, lz);
    }
    for (const s of [-1, 1]) {
      const fx = cx + gx * (RW + 4.8) + tx * s * 7.6, fz = cz + gz * (RW + 4.8) + tz * s * 7.6;
      addFlag69(fx, terrainH(fx, fz), fz, 6.2, 2.3, 1.45, st.banner, 0.1, true);
      const bx = cx + gx * (RW + 2.8) + tx * s * 5.6, bz = cz + gz * (RW + 2.8) + tz * s * 5.6;
      brazier97(bx, terrainH(bx, bz), bz, true);
    }
  }
  /* symmetric boulevard pocket planters along the inner & mid cross-lanes */
  for (let i = 0; i < 16; i++) {
    const a = a0 + (i + 0.5) / 16 * TAU, rr = 112;
    if (nearGate(a, 11 / rr)) continue;
    const px = cx + Math.cos(a) * rr, pz = cz + Math.sin(a) * rr;
    if (!blockedNear(px, pz, 1.6)) planter97(px, terrainH(px, pz), pz, R, st.flowers, st.bush);
  }
  /* broken siege ward just outside Stormwatch's NE flank — Conzenian post-war scar */
  {
    const wa = -0.52, wx = cx + Math.cos(wa) * (RW + 34), wz = cz + Math.sin(wa) * (RW + 34);
    if (terrainH(wx, wz) > 1.2) {
      ruinCottage88(wx - 7, wz - 6, wa + 0.25, R);
      ruinCottage88(wx + 9, wz + 5, wa - 0.55, R);
      ruinWall88(wx - 12, wz + 10, wa + 0.8, R);
      trebuchet88(wx + 18, wz - 9, wa + Math.PI, R);
      decal(DEC_B, wx, wz, 14, 0.14, 0.12, 0.11, 0.36, 3, 2, 0.05);
      decalRibbon99(DEC_B, [[wx - 12, wz + 4], [wx + 2, wz - 1]], 2.1, [0.46, 0.42, 0.37], 0.46, 0.054, 41);
      decalRibbon99(DEC_B, [[wx + 8, wz - 3], [wx + 22, wz - 8]], 1.9, [0.44, 0.4, 0.35], 0.42, 0.054, 42);
    }
  }
  p.r = RW + 8; p.gates39 = gates;
}
/* a war camp, after the real ones */
function tent88(x, z, a, L, W, H, col, fallen) {   /* local +x = its door */
  const y = terrainH(x, z), b = bAt(x, z), l = L / 2, end = mixc(col, [0.1, 0.09, 0.08], 0.3);
  if (fallen) H *= 0.42;
  b.push().t(x, y - 0.05, z).ry(a);
  b.quad([-l, 0, W], [l, 0, W], [l, H, 0], [-l, H, 0], col); b.quad([l, 0, -W], [-l, 0, -W], [-l, H, 0], [l, H, 0], mixc(col, [0, 0, 0], 0.08));
  b.tri([l, 0, W], [l, 0, -W], [l, H, 0], end); b.tri([-l, 0, -W], [-l, 0, W], [-l, H, 0], end);
  if (!fallen) { b.tri([l + 0.02, 0, W * 0.42], [l + 0.02, 0, -W * 0.42], [l + 0.02, H * 0.72, 0], [0.13, 0.11, 0.09]); b.t(l + 0.08, 0, 0).cyl(4, 0.04, 0.04, H + 0.3, [0.34, 0.25, 0.17]).t(-L - 0.16, 0, 0).cyl(4, 0.04, 0.04, H + 0.3, [0.34, 0.25, 0.17]); }
  b.pop();
  addCol({ t: 1, x, z, hw: l, hd: W * 0.8, cs: Math.cos(a), sn: Math.sin(a), top: y + H, walk: false });
}
function pavilion88(x, z, R) {   /* the command pavilion: canvas walls, a faded red roof and valance, the banner above */
  const y = terrainH(x, z), b = bAt(x, z), red = [0.4, 0.12, 0.12];
  b.push().t(x, y - 0.05, z).cyl(10, 3.3, 3.3, 2.35, [0.68, 0.64, 0.55], { vary: 0.04 }).pop();
  b.push().t(x, y + 2.3, z).cyl(10, 3.7, 0, 2.3, red, { cap0: true, vary: 0.05 }).pop();
  b.push().t(x, y + 2.3, z).cyl(10, 3.72, 3.72, 0.32, [0.5, 0.33, 0.22]).pop();
  b.push().t(x, y, z).ry(Math.floor(R() * 10) * TAU / 10).t(0, 0, 3.17).box(1.3, 1.95, 0.04, [0.12, 0.1, 0.08]).pop();
  addCol({ t: 0, x, z, r: 3.45, top: y + 4.6, walk: false });
  addFlag69(x, y + 4.6, z, 3.4, 2.0, 1.3, [0.36, 0.09, 0.11], 0.05, true);
}
function rack88(x, z, a, R) {   /* a pike rack: two posts, a bar, the pikes leaning on it */
  const y = terrainH(x, z), o = { x, y, z, a }, w = [0.34, 0.25, 0.17];
  lbox(o, -1.2, -1.08, 0, 1.4, -0.06, 0.06, w, {}, false); lbox(o, 1.08, 1.2, 0, 1.4, -0.06, 0.06, w, {}, false);
  lbox(o, -1.2, 1.2, 1.24, 1.34, -0.06, 0.06, w, {}, false); lbox(o, -1.2, 1.2, 0.2, 0.28, -0.32, 0.06, w, {}, false);
  const b = bAt(x, z);
  for (let k = 0; k < 6; k++) { if (R() < 0.25) continue; b.push().t(x, y, z).ry(a).t(-0.95 + k * 0.38, 0.05, -0.26).rx(0.17).cyl(4, 0.03, 0.03, 2.5, [0.4, 0.3, 0.2]).t(0, 2.5, 0).cyl(4, 0.06, 0, 0.34, [0.55, 0.56, 0.6]).pop(); }
  addCol({ t: 1, x, z, hw: 1.25, hd: 0.36, cs: Math.cos(a), sn: Math.sin(a), top: y + 1.4, walk: false });
}
function sacks88(x, z, a, R) {   /* a stack of grain sacks */
  const y = terrainH(x, z), b = bAt(x, z);
  for (let k = 0; k < 6; k++) { const row = k < 4 ? 0 : 1, lx = row ? (k - 4.5) * 0.8 : (k - 1.5) * 0.78; b.push().t(x, y, z).ry(a).t(lx, 0.24 + row * 0.42, row * 0.05).ico(0.42, [0.58, 0.5, 0.36], { jit: 0.12, sx: 1.2, sy: 0.6, vary: 0.12 }).pop(); }
  addCol({ t: 1, x, z, hw: 1.7, hd: 0.5, cs: Math.cos(a), sn: Math.sin(a), top: y + 0.95 });
}
function watchfire88(x, z) {   /* the watchfire in the muster ground: a ring of stones, the logs, the fire */
  const y = terrainH(x, z), b = bAt(x, z);
  for (let k = 0; k < 10; k++) { const a = k / 10 * TAU; b.push().t(x + Math.cos(a) * 1.3, y + 0.1, z + Math.sin(a) * 1.3).ico(0.32, [0.36, 0.34, 0.33], { jit: 0.3 }).pop(); }
  for (let k = 0; k < 4; k++) b.push().t(x, y + 0.28, z).ry(k / 4 * Math.PI).rz(Math.PI / 2).t(0, -0.8, 0).cyl(6, 0.14, 0.12, 1.6, k % 2 ? CHAR88 : [0.35, 0.24, 0.15]).pop();
  FIRES16.push({ x, y: y + 0.3, z }); TORCH15.push({ x, y: y + 1.2, z });
}
function buildMarket39(p, R) {
  const cx = p.x, cz = p.z, depot = /Depot/.test(p.name || ''), canvas = [0.66, 0.62, 0.52];
  const lanes = [];   /* (the angles the roads come in at: nothing is put in their way) */
  for (const q of ROADPTS48) { const d = hyp(q[0] - cx, q[1] - cz); if (d > 20 && d < 46) lanes.push(Math.atan2(q[1] - cz, q[0] - cx)); }
  const clear = (x, z, w) => { const d = hyp(x - cx, z - cz), an = Math.atan2(z - cz, x - cx); return !blockedNear(x, z, w) && !(d > 10 && lanes.some(g => Math.abs(angWrap(an - g)) * d < 4.5 + w)); };   /* (the muster ground's middle is open anyway) */
  decal(DEC_B, cx, cz, 18, 0.33, 0.28, 0.22, 0.55, 0, 3, 0.05);   /* (the muster ground, trodden bare) */
  watchfire88(cx, cz);
  const aP = R() * TAU; pavilion88(cx + Math.cos(aP) * 9.5, cz + Math.sin(aP) * 9.5, R);
  for (const [r, n] of depot ? [[23, 7]] : [[15.5, 9], [23.5, 13]]) for (let i = 0; i < n; i++) {
    const th = i / n * TAU + r * 0.13, x = cx + Math.cos(th) * r, z = cz + Math.sin(th) * r;
    if (!clear(x, z, 2.2) || hyp(x - cx - Math.cos(aP) * 9.5, z - cz - Math.sin(aP) * 9.5) < 7) continue;
    tent88(x, z, Math.PI - th, 3.3, 1.3, 1.95, R() < 0.25 ? mixc(canvas, CHAR88, 0.45) : canvas, R() < 0.12);
  }
  const st = bioStyle98(cx, cz);
  for (let i = 0; i < 4; i++) { const th = aP + (i + 0.5) / 4 * TAU, x = cx + Math.cos(th) * 6.5, z = cz + Math.sin(th) * 6.5; if (clear(x, z, 1.3)) rack88(x, z, -th, R); }
  for (let i = 0; i < 4; i++) { const th = aP + i * Math.PI / 2, x = cx + Math.cos(th) * 12.2, z = cz + Math.sin(th) * 12.2; if (clear(x, z, 1.1)) brazier97(x, terrainH(x, z), z, false); }
  for (let i = 0; i < 3; i++) { const th = aP + 0.6 + i * TAU / 3, x = cx + Math.cos(th) * 20, z = cz + Math.sin(th) * 20; if (clear(x, z, 1.2)) addFlag69(x, terrainH(x, z), z, 4.8, 1.7, 1.1, st.banner, 0.08, true); }
  /* organize supply stacks neatly in a quartermaster bay behind the command pavilion instead of scattering across the yard */
  const qA = aP + Math.PI * 0.14;
  for (let i = 0; i < (depot ? 6 : 3); i++) { const r = 13.5 + Math.floor(i / 3) * 2.8, th = qA + ((i % 3) - 1) * 0.24, x = cx + Math.cos(th) * r, z = cz + Math.sin(th) * r; if (clear(x, z, 1.6)) sacks88(x, z, -th, R); }
  for (let i = 0; i < (depot ? 9 : 6); i++) { const r = 16.5 + Math.floor(i / 3) * 2.2, th = aP - 0.16 + ((i % 3) - 1) * 0.22, x = cx + Math.cos(th) * r, z = cz + Math.sin(th) * r; if (clear(x, z, 1.2)) crate15(x, z, 0.85, R, i % 3 === 0); }
  for (let i = 0; i < (depot ? 2 : 0); i++) { const th = aP + 0.9 + i * 2.1, x = cx + Math.cos(th) * 18.5, z = cz + Math.sin(th) * 18.5; if (clear(x, z, 2.6)) cart88(x, z, -th + Math.PI / 2, R); }
  p.camp88 = { R: 30, a0: R() * TAU, gates: [aP + Math.PI] };   /* (the palisade: built by palisade88 once the farms are down) */
}
/* cohesive three-tier realm road network: Tier 1 imperial highways, Tier 2 spur trails, Tier 3 broken ruin cobble roads + river crossing detection */
function roads39() {
  ROADPTS48.length = 0; WORLD.roads39 = []; WORLD.roadCrossings99 = [];
  const riverS = (x, z) => { const S = SHAPE82; return -x * S.uz + z * S.ux - S.o - S.A * Math.sin((x * S.ux + z * S.uz) * S.f + S.ph); };
  const pushCross = (x, z, tx, tz) => {
    const l = hyp(tx, tz) || 1;
    if (WORLD.roadCrossings99.some(c => hyp(c.x - x, c.z - z) < 90)) return;
    WORLD.roadCrossings99.push({ x, z, vx: tx / l, vz: tz / l });
  };
  const drawRoad = (a, b, tier) => {
    const L = hyp(b.x - a.x, b.z - a.z); if (L < 12) return;
    const ux = (b.x - a.x) / L, uz = (b.z - a.z) / L, wob = R39() * 100, step = tier === 1 ? 5.0 : 5.5;
    const amp = tier === 1 ? Math.min(14, L * 0.05) : Math.min(9, L * 0.04);
    const s0 = Math.max(0, (a.r || 12) * 0.65), s1 = L - Math.max(0, (b.r || 12) * 0.65);
    let seg = [], prevSide = null, prevPt = null, segIdx = 0;
    const flush = () => {
      if (seg.length >= 2) {
        const mid = seg[seg.length >> 1], st = bioStyle98(mid[0], mid[1]);
        if (tier === 1) {
          decalRibbon99(DEC_B, seg, 3.25, st.roadEdge, 0.48, 0.052, segIdx * 3 + 1);
          decalRibbon99(DEC_B, seg, 2.05, st.roadCore, 0.72, 0.058, segIdx * 3 + 2);
        } else if (tier === 3) {
          const rc = mixc(st.roadCore, [0.46, 0.42, 0.35], 0.55);
          decalRibbon99(DEC_B, seg, 2.15, rc, 0.62, 0.054, segIdx * 7 + 5);
        } else {
          decalRibbon99(DEC_B, seg, 1.95, st.roadEdge, 0.44, 0.052, segIdx * 5 + 1);
          decalRibbon99(DEC_B, seg, 1.15, st.roadCore, 0.56, 0.056, segIdx * 5 + 2);
        }
        segIdx++;
      }
      seg = [];
    };
    for (let s = s0; s <= s1; s += step) {
      const env = Math.sin(clamp((s - s0) / Math.max(1, s1 - s0), 0, 1) * Math.PI);
      const w = Math.sin(s * 0.014 + wob) * amp * env, x = a.x + ux * s - uz * w, z = a.z + uz * s + ux * w, h = terrainH(x, z);
      const sd = riverS(x, z);
      if (prevSide !== null && prevSide * sd <= 0 && Math.abs(prevSide - sd) < 80) {
        const t = Math.abs(prevSide) / Math.max(1e-4, Math.abs(prevSide - sd));
        const cx = lerp(prevPt[0], x, t), cz = lerp(prevPt[1], z, t);
        pushCross(cx, cz, x - prevPt[0], z - prevPt[1]);
      }
      prevSide = sd; prevPt = [x, z];
      if (h < 0.45) { flush(); continue; }
      if (tier === 3 && Math.sin(s * 0.17 + wob) > 0.42) { flush(); continue; }   /* broken ruin road gaps */
      ROADPTS48.push([x, z, tier]);
      seg.push([x, z]);
    }
    flush();
    WORLD.roads39.push([a, b, tier]);
  };
  const S = WORLD.pois.filter(p => p.kind === 'castle' || p.kind === 'town' || p.kind === 'market39' || p.kind === 'harbor' || p.kind === 'spire');
  if (S.length >= 2) {
    const inT = [S[0]], out = S.slice(1);
    while (out.length) {
      let bi = -1, bj = -1, bd = 1e9;
      for (let i = 0; i < inT.length; i++) for (let j = 0; j < out.length; j++) { const d = hyp(inT[i].x - out[j].x, inT[i].z - out[j].z); if (d < bd) { bd = d; bi = i; bj = j; } }
      const a = inT[bi], b = out.splice(bj, 1)[0]; inT.push(b); drawRoad(a, b, 1);
    }
    /* outer highway loop + explicit cross-river road connections */
    const edges = new Set(WORLD.roads39.map(([a, b]) => a.name < b.name ? a.name + '|' + b.name : b.name + '|' + a.name));
    const cands = [];
    for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) {
      const a = S[i], b = S[j], k = a.name < b.name ? a.name + '|' + b.name : b.name + '|' + a.name;
      if (edges.has(k) || a.kind === 'spire' || b.kind === 'spire') continue;
      const d = hyp(a.x - b.x, a.z - b.z); if (d > 140 && d < 620) cands.push([d, a, b]);
    }
    cands.sort((p, q) => p[0] - q[0]);
    for (let i = 0; i < Math.min(3, cands.length); i++) drawRoad(cands[i][1], cands[i][2], 1);
  }
  /* ensure a dramatic broken imperial causeway links Oldwall Ruins with Eastmarch & The Rift */
  const PN = n => WORLD.pois.find(p => p.name === n);
  for (const [a, b] of [['Oldwall Ruins', 'Eastmarch'], ['Oldwall Ruins', 'Moonfall Ruins'], ['Oldwall Ruins', 'Sunken Henge'], ['Sunstone Ruins', 'Oldwall Ruins'], ['Ashen Ruins', "Archmage's Tower"], ['Ember Hollow', 'Moonfall Ruins']]) {
    const pa = PN(a), pb = PN(b); if (pa && pb) drawRoad(pa, pb, 3);
  }
  /* Tier 2 spur trails linking every camp, shrine, vault, cave & watchtower site to its nearest major hub */
  const hubs = S.length ? S : WORLD.pois;
  const spurs = WORLD.pois.filter(p => ['henge', 'tower', 'shrine', 'ember', 'camp16', 'shrine16', 'vault16', 'cave47', 'peak'].includes(p.kind));
  for (const l of spurs) {
    let best = null, bd = 1e9;
    for (const h of hubs) { const d = hyp(h.x - l.x, h.z - l.z); if (d > 25 && d < bd) { bd = d; best = h; } }
    if (best && bd < 640) drawRoad(best, l, 2);
  }
  for (const s of WORLD.sites) {
    let best = null, bd = 1e9;
    for (const h of hubs) { const d = hyp(h.x - s.x, h.z - s.z); if (d > 25 && d < bd) { bd = d; best = h; } }
    if (best && bd < 460) drawRoad(best, { x: s.x, z: s.z, r: 8 }, 2);
  }
}
let R39 = Math.random;
/* more chests in the Royal City and the markets */
/* kingdom chests now live inside the unified randomized anchor pool in spawnChestsCore16() */

/* ---------- living calamities ---------- */
MON.beast = { name: 'Behemoth', boss: true, hp: 5200, r: 1.3, hitY: 1.5, aimY: 1.5, speed: 5.6, aggro: 100, sc: 5.88 };   /* (1.4× bigger — Rodzell; it was 4.2) */
const BOSS_HIT39 = 1.8;

/* every boss wrecks what it walks through; the Behemoth's steps shake the ground */
function tickBosses39(dt) {
  for (const m of G.mons) {
    if (!m.isBoss || m.state !== 'alive' || !m.sc) continue;
    m.wreck39 = (m.wreck39 || 0) - dt;
    const low = m.kind !== 'dragon' || m.pos.y - m.groundY < 8 * m.sc;
    if (m.wreck39 <= 0 && low) { m.wreck39 = 0.3; envHit15(m.pos.x, m.groundY + 2, m.pos.z, m.hitR * 1.3 + 1, 140, m.kind === 'dragon' ? 'fire' : 'earth', m); }
    if (m.kind === 'beast' && hyp(m.kv.x, m.kv.z) > 0.8) { const ph = Math.floor(m.anim * 1.6); if (ph !== m.step39) { m.step39 = ph; if (m.dist < 90) G.shake = Math.max(G.shake, clamp(1 - m.dist / 90, 0, 1) * 0.35); } }
  }
}
//# sourceURL=game/5-world/0560_v39_a-kingdom-to-explore-bare.js

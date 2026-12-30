/* ===== 1090_v76_11_nature-rodzell-s-line.js · 7 Elements ===== */ 'use strict';
/* ===== Nature (Grass) — reworked: Blossom, Leaf Blade, Tree Summon, instant-regen Seed, Druid Spirits ===== */
const NAT76 = {
  stacks: 3, blossomDmg: 0.2, blossomHeal: 0.1, budDur: 8, fuse: 8,
  treeHp: 60, treeMax: 3, treeCostFrac: 0.2, treeCapFrac: 0.1, treeRange: 26, treeAtkCd: 1.15, treeDmg: 9,
  now: 0.5, per: 0, dur: 6, bloomT: 1, guard: 2.5
};
const BUDC76 = [0.4, 0.78, 0.3], BUDT76 = [1, 0.62, 0.82];
Object.assign(WULT_EL, { bud76: ['nature'], tree99: ['nature'] });
Object.assign(WULT_NAME, { bud76: 'Blossom', tree99: 'Tree Summon' });
const HOLD9413 = { grass: 0 };
SP.thornDart.cd = 0.3;
Object.assign(SP.thornDart, { name: 'Leaf Blade', desc: 'Tap: Leaf Blade. Hold 0.5 s: Tree Summon' });

/* ---------- Tree Summon helpers (max 3, 50 HP, 20% full mana cost & temporary maxMana reduction) ---------- */
function treeList99(m) {
  if (!m || !G.mons) return [];
  const out = [];
  for (const q of G.mons) if (q.tree99 && q.owner === m && q.state === 'alive') out.push(q);
  return out;
}
function treeCount99(m) { return treeList99(m).length; }
function treeBaseMax99(m) { return (m && (m.baseMaxMana > 0 ? m.baseMaxMana : m.maxMana)) || 100; }
function treeCost99(m) { return Math.round(treeBaseMax99(m) * NAT76.treeCostFrac); }
function treeSyncMana99(m) {
  if (!m || m.isMon) return;
  const n = treeCount99(m);
  if (n > 0 && !(m.baseMaxMana > 0)) m.baseMaxMana = m.maxMana || 100;
  if (!(m.baseMaxMana > 0)) return;
  const cap = Math.max(20, Math.round(m.baseMaxMana * (1 - NAT76.treeCapFrac * n)));
  if (m.maxMana !== cap) {
    m.maxMana = cap;
    if (m.mana > cap) m.mana = cap;
    if (m.mana95 !== undefined && m.mana95 > cap) m.mana95 = cap;
  }
  if (n === 0) m.baseMaxMana = 0;
}
function treeCast99(m, ax, ay, az) {
  if (treeCount99(m) >= NAT76.treeMax) return false;
  if (!(m.baseMaxMana > 0)) m.baseMaxMana = m.maxMana || 100;
  const sp = groundSpot(m, ax, ay, az, NAT76.treeRange);
  const T = makeMonster('tree99', sp.x, sp.z, { x: sp.x, z: sp.z });
  T.owner = m; T.tree99 = true; T.fac62 = m.fac62; T.hp = T.maxHp = NAT76.treeHp; T.atk = 0.45; T.off99 = rnd(0, TAU);
  T.yaw = Math.atan2(ax - sp.x, az - sp.z);
  treeSyncMana99(m);
  if (m.isPlayer || m.dist < 120) {
    burst(sp.x, sp.y + 0.4, sp.z, NAT_COL, 18, 4, 0.7, 0.18, -2);
    burst(sp.x, sp.y + 0.2, sp.z, [0.42, 0.28, 0.15], 10, 3, 0.6, 0.16, 4);
    for (let i = 0; i < 8; i++) { const a = T.off99 + i * (TAU / 8); part(sp.x + Math.cos(a) * 0.9, sp.y + fxr83(0.3, 1.4), sp.z + Math.sin(a) * 0.9, Math.cos(a) * 1.6, fxr83(1.5, 3.2), Math.sin(a) * 1.6, fxr83(0.7, 1.15), 0.2, 0.08, BUDT76[0], BUDT76[1], BUDT76[2], 0.9, -0.3, 0.9); }
    G.rings.push({ x: sp.x, y: sp.y + 0.12, z: sp.z, t: 0, life: 0.52, R: 3.2, col: NAT_COL, shock99: true });
    if (onIsle89() && sp.y > -0.3) scar48(sp.x, sp.z, 2.2, 'soil', 14);
    chunks18(sp.x, sp.y + 0.15, sp.z, 0.72, 5, 'rock', C18.bark, C18.rock, 0, 0.22);
    spikesFx16(sp.x, sp.y, sp.z, 0.75, 4, [0.34, 0.23, 0.13], 0.55, 0.6, 'log', 0);
    sfx('thorn', sp);
  }
  return true;
}
function aiTree99(T, dt) {
  const o = T.owner;
  if (!o || o.state !== 'alive' || hyp(T.pos.x - o.pos.x, T.pos.z - o.pos.z) > 65) { T.state = 'dead'; if (o) treeSyncMana99(o); return; }
  const enh = faeOn88(o);
  if (enh && T.hp < T.maxHp) T.hp = Math.min(T.maxHp, T.hp + 2 * dt);
  if (T.t < 0.45) return;
  const f = natFoe76(o, T.pos.x, T.pos.y + 1.8, T.pos.z, NAT76.treeRange);
  if (f) monFace(T, f, dt, 6);
  if (T.atk <= 0 && f) {
    T.atk = NAT76.treeAtkCd / (enh ? 1.35 : 1);
    T.castAnim99 = 0.35;
    const ox = T.pos.x + Math.sin(T.yaw) * 0.7, oy = T.pos.y + 2.25, oz = T.pos.z + Math.cos(T.yaw) * 0.7;
    const d = hyp(f.pos.x - ox, f.pos.z - oz), lead = d / 46;
    const tx = f.pos.x + (f.vel.x || 0) * lead * 0.4, ty = f.pos.y + (f.isMon ? f.hitY : 1.1), tz = f.pos.z + (f.vel.z || 0) * lead * 0.4;
    let dx = tx - ox, dy = ty - oy, dz = tz - oz; const L = hyp3(dx, dy, dz) || 1; dx /= L; dy /= L; dz /= L;
    const dmg = NAT76.treeDmg * (enh ? NAT88.fae.enh : 1) * K99(o, 'l');
    const p = spawnProj(T, 'grass76', 'tree99', { x: ox, y: oy, z: oz }, dx, dy, dz, 46, 1.35, dmg, 0.22, NAT_COL);
    p.sd76 = rnd(0, TAU); p.vs = enh ? 1.15 : 0.9;
    if (T.dist < 80) sfx('thorn', { x: ox, y: oy, z: oz });
  }
  if (T.castAnim99 > 0) T.castAnim99 = Math.max(0, T.castAnim99 - dt);
}
function buildTree99() {
  const b = new MB(), bark = [0.38, 0.25, 0.14], barkD = [0.26, 0.17, 0.09], moss = [0.28, 0.56, 0.22], leaf = [0.32, 0.74, 0.26], leafL = [0.54, 0.92, 0.34], pet = [1, 0.65, 0.84], rune = [0.52, 1, 0.48];
  for (let i = 0; i < 4; i++) { const a = i * Math.PI * 0.5 + 0.35; b.push().ry(a).t(0, 0.14, 0.52).rx(0.45).box(0.24, 0.28, 0.72, barkD).pop(); }
  b.tube([[0, 0, 0, 0.44], [0.05, 0.85, 0.02, 0.36], [-0.04, 1.65, 0.03, 0.3], [0, 2.35, 0, 0.22]], bark, { seg: 6 });
  b.push().t(0, 1.45, 0.33).crystal(5, 0.12, 0.28, rune, { e: 0.95 }).pop();
  b.push().t(0, 2.85, 0).ico(0.95, leaf, { sx: 1.08, sy: 0.76, sz: 1.02, jit: 0.16 }).pop();
  b.push().t(0.55, 2.55, 0.25).ico(0.62, moss, { sx: 1.0, sy: 0.72, sz: 0.96, jit: 0.14 }).pop();
  b.push().t(-0.56, 2.6, -0.2).ico(0.6, leaf, { sx: 0.98, sy: 0.75, sz: 0.96, jit: 0.14 }).pop();
  b.push().t(0, 3.42, -0.05).ico(0.66, leafL, { sx: 1.05, sy: 0.7, sz: 0.96, jit: 0.16 }).pop();
  for (const [x, y, z] of [[0.65, 3.05, 0.45], [-0.62, 2.95, 0.42], [0.22, 3.65, 0.4], [-0.25, 3.3, -0.58]]) b.push().t(x, y, z).ico(0.11, pet, { e: 0.3 }).pop();
  LM.tree99 = b.build();
  const ba = new MB(); ba.tube([[0, 0, 0, 0.14], [0, -0.55, 0.18, 0.1], [0, -0.95, 0.42, 0.06]], bark, { seg: 5 }); ba.push().t(0, -0.5, 0.22).ico(0.28, leafL, { sx: 0.9, sy: 0.65, sz: 1.0, jit: 0.12 }).pop();
  LM.treeArm99 = ba.build();
}
function drawTree99(m, u) {
  if (!LM.tree99) buildTree99();
  const rise = clamp(m.t / 0.45, 0, 1), sc = 0.2 + 0.8 * Math.pow(rise, 0.7), sway = Math.sin(m.anim * 1.9 + (m.off99 || 0)) * 0.04;
  const enh = m.owner && faeOn88(m.owner), castR = m.castAnim99 > 0 ? Math.sin(m.castAnim99 / 0.35 * Math.PI) * 0.45 : 0;
  monBase(m, sc);
  if (enh) { const glw = 0.12 + 0.06 * Math.sin(m.anim * 6); gl.uniform3f(u.uEmit, glw * 0.4, glw, glw * 0.45); }
  part2(u, LM.tree99, 0, -(1 - rise) * 0.7, 0, sway * 0.6 - castR * 0.14, 0, sway);
  part2(u, LM.treeArm99, -0.34, 1.85, 0.08, -0.8 - castR * 0.8 + sway * 1.4, -0.25, 0.28);
  part2(u, LM.treeArm99, 0.34, 1.85, 0.08, -0.8 - castR * 0.8 - sway * 1.4, 0.25, -0.28);
}
function treePips99(p, x, y, S) {
  if (!p || !p.load || p.load.basic !== 'thornDart') return;
  const n = treeCount99(p);
  for (let i = 0; i < NAT76.treeMax; i++) {
    const px = x + 10 + i * 10, py = y + S - 8, on = i < n;
    hx.fillStyle = on ? '#6bff8a' : 'rgba(20,40,22,0.75)'; hx.strokeStyle = on ? '#e8ffec' : 'rgba(120,200,130,0.45)'; hx.lineWidth = 1.2;
    dia13(px, py, 3.6); hx.stroke();
  }
}

/* ---------- left click: Tap = Leaf Blade | Hold 0.5 s = Tree Summon ---------- */
TAP34.thornDart = function (m, id, o, dx, dy, dz, ax, ay, az, lv, M, col) {
  const c = m._chg || 0;
  if (c >= CHG_MIN) return treeCast99(m, ax, ay, az);
  const enh = faeOn88(m), spd = enh ? 74 : 64, dmg = 6 * M * (enh ? NAT88.fae.enh : 1);
  const p = spawnProj(m, 'grass76', id, o, dx, dy, dz, spd, 2.2, dmg, 0.2, col);
  p.mul = M; p.bounces = 0; p.sd76 = rnd(0, TAU); if (enh) p.vs = 1.25;
  sfx('thorn', o); return true;
};
BOLT18.grass76 = 1;
SOLID15.push(far => {
  if (!G.proj) return;
  for (const p of G.proj) {
    if (p.k !== 'grass76' || p.wait > 0) continue;
    const dx = p.x - cam.x, dz = p.z - cam.z; if (dx * dx + dz * dz > far * far * 0.25) continue;
    const v = hyp3(p.vx, p.vy, p.vz) || 1, ux = p.vx / v, uy = p.vy / v, uz = p.vz / v, s = p.vs || 1, r = p.sd76 + p.t * 22;
    instDir15('leaf', p.x - ux * 0.25 * s, p.y - uy * 0.25 * s, p.z - uz * 0.25 * s, s, ux, uy, uz, r, [0.42, 0.86, 0.28], 0.35, 0.36, 1, 0.95);
    instDir15('leaf', p.x - ux * 0.4 * s, p.y - uy * 0.4 * s, p.z - uz * 0.4 * s, s * 0.85, ux, uy, uz, r + 1.6, [0.3, 0.66, 0.2], 0.25, 0.3, 1, 0.75);
  }
});

/* ---------- Passive: Blossom (3 Bud stacks -> 20% of total 3-attack damage, heals caster 10% of blossom damage) ---------- */
function natHit76(s, t, dealt) {
  if (!s || !t || t === s || t.state !== 'alive' || !(dealt > 0)) return;
  const B = t.buds76 || (t.buds76 = new Map()); let E = B.get(s);
  if (!E || E.done) { E = { k: 'bud76', s, q: t, n: 0, sum: 0, t: 0, x: t.pos.x, z: t.pos.z, sd: rnd(0, TAU), done: false }; B.set(s, E); G.p66.push(E); }
  E.n++; E.sum += dealt; E.t = 0;
  if (seen76(t)) burst(t.pos.x, t.pos.y + 1.1, t.pos.z, BUDC76, 5, 2, 0.3, 0.1, 1);
  if (E.n >= NAT76.stacks) { E.done = true; B.delete(s); budBurst76(E); }
}
FX66.bud76 = (E) => {
  const q = E.q, s = E.s; E.x = q.pos.x; E.z = q.pos.z;
  if (E.done || q.state !== 'alive' || s.state !== 'alive' || E.t >= NAT76.budDur) { E.done = true; if (q.buds76 && q.buds76.get(s) === E) q.buds76.delete(s); return false; }
};
function budBurst76(E) {
  const s = E.s, q = E.q, enh = faeOn88(s), amt = E.sum * NAT76.blossomDmg * (enh ? NAT88.fae.enh : 1);
  const x = q.pos.x, y = q.pos.y + 1.1, z = q.pos.z;
  if (!(amt > 0.01)) return;
  const pre = q.hp + (q.shield || 0) + (q.jdShield94 || 0);
  damage(q, amt, s, 'bud76', x, y, z);
  const took = Math.max(0, pre - (q.state === 'alive' ? q.hp + (q.shield || 0) + (q.jdShield94 || 0) : 0));
  const healAmt = took > 0 ? took * NAT76.blossomHeal : 0;   /* no phantom heal if dome/barrier negated the burst */
  if (healAmt > 0 && s.state === 'alive') {
    const got = heal9(s, healAmt);
    if (got >= 0.5 && (s.isPlayer || s.dist < 40)) G.dnums.push({ x: s.pos.x - 0.3, y: s.pos.y + 2.2, z: s.pos.z, v: '+' + Math.round(got), col: '#7dff9a', t: 0 });
  }
  if (seen76(q)) {
    const gy = groundAt(x, z, q.pos.y + 1);
    burst(x, y, z, BUDT76, 18, 4.5, 0.65, 0.18, -1); burst(x, y, z, BUDC76, 10, 3.2, 0.5, 0.14, 1);
    G.rings.push({ x, y: gy, z, t: 0, life: 0.48, R: 3.4, col: BUDT76, shock99: true, dbl99: true });
    for (let i = 0; i < 5; i++) { const a = E.sd + i * (TAU / 5); G.streaks.push({ x0: x + Math.cos(a) * 0.4, y0: gy + 0.3, z0: z + Math.sin(a) * 0.4, x1: x + Math.cos(a) * 1.9, y1: gy + fxr83(2.4, 3.8), z1: z + Math.sin(a) * 1.9, t: 0, life: 0.34, col: i % 2 ? BUDT76 : [0.55, 1, 0.48], w: 0.18 }); }
    G.p66.push({ k: 'bloom76', x, y: gy, z, t: 0, life: 0.9, sd: rnd(0, TAU) }); flash(x, gy + 0.6, z, 4.5, BUDT76, 1.3); sfx('thorn', q.pos);
    if (healAmt > 0 && s.state === 'alive') look83(() => { for (let i = 0; i < 6; i++) { const ox = x + rnd(-0.4, 0.4), oy = y + rnd(-0.3, 0.5), oz = z + rnd(-0.4, 0.4), T = rnd(0.45, 0.7); part(ox, oy, oz, (s.pos.x - ox) / T, (s.pos.y + 1.2 - oy) / T, (s.pos.z - oz) / T, T, 0.2, 0.05, 0.55, 1, 0.45, 1, 0, 0); } });
  }
  if (enh && s.fae9411 && s.fae9411.F) s.fae9411.F[0].hit9411 = G.time;
}
DRAW66.bloom76 = (E) => {
  const f = Math.min(1, E.t * 5), fade = clamp((E.life - E.t) / 0.3, 0, 1);
  for (let i = 0; i < 5; i++) { const a = E.sd + i / 5 * TAU + E.t * 1.5, r = 0.5 + 0.2 * Math.sin(E.t * 3 + i); sprite(E.x + Math.cos(a) * r, E.y + 0.4 + 0.3 * f + 0.1 * Math.sin(E.t * 4 + i), E.z + Math.sin(a) * r, 0.16, 1, 0.92, 0.55, 0.8 * fade); }
};
function bloomMesh76() {
  const b = new MB(), pet = [1, 0.62, 0.82], pet2 = [0.98, 0.78, 0.9], lv = [0.36, 0.7, 0.26], st = [0.3, 0.55, 0.2];
  for (let i = 0; i < 5; i++) b.push().ry(i / 5 * TAU + 0.3).t(0, 0.03, 0.62).ico(0.3, lv, { sx: 0.55, sy: 0.08, sz: 1.25 }).pop();
  for (let i = 0; i < 8; i++) b.push().ry(i / 8 * TAU).t(0, 0.1, 0.5).rx(-0.32).ico(0.3, i % 2 ? pet : pet2, { sx: 0.62, sy: 0.12, sz: 1.05 }).pop();
  for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + 0.4; b.push().t(Math.cos(a) * 0.3, 0, Math.sin(a) * 0.3).rz(Math.cos(a) * 0.18).rx(-Math.sin(a) * 0.18).crystal(4, 0.045, 0.95, st, { e: 0 }).pop(); b.push().t(Math.cos(a) * 0.36, 0.92, Math.sin(a) * 0.36).ico(0.075, pet, { e: 0.35 }).pop(); }
  b.push().t(0, 0.12, 0).ico(0.16, [1, 0.88, 0.45], { e: 0.5 }).pop();
  return (LM.bloom76 = b.build());
}
SOLID15.push(far => {
  if (!G.p66) return;
  for (const E of G.p66) {
    if (E.k !== 'bud76' || E.done) continue;
    const q = E.q; if (hyp(q.pos.x - cam.x, q.pos.z - cam.z) > 70) continue;
    const y = q.pos.y + (q.isMon ? q.hitY : 1.05), R = q.isMon ? q.hitR + 0.2 : 0.58, sw = 1 + 0.28 * E.n;
    for (let i = 0; i < E.n; i++) {
      const an = E.sd + G.time * 1.4 + i / Math.max(1, E.n) * TAU, bx = q.pos.x + Math.cos(an) * R, bz = q.pos.z + Math.sin(an) * R, by = y + 0.18 * Math.sin(i * 2.3 + G.time * 2);
      instYaw15(E.n >= 2 ? 'flower79' : 'pod79', bx, by, bz, (E.n >= 2 ? 0.28 : 0.24) * sw, an + G.time * 1.5, 0.35, 0, [1, 1, 1], 0.25 + 0.18 * E.n);
    }
  }
});

/* ---------- right click (RMB): Seed — heal 50% missing HP + instantly start regular HP regen (no 3 s wait) ---------- */
function seedCast76(m) {
  const enh = faeOn88(m), old = m.seedE76;
  if (old) old.done = true;
  seedHeal76(m, NAT76.now * (enh ? NAT88.fae.enh : 1));
  m.hurtT = Math.max(m.hurtT || 0, 4);
  m.seedRegenT = G.time + NAT76.dur;
  const E = { k: 'seed76', m, x: m.pos.x, y: m.pos.y, z: m.pos.z, t: 0, dur: NAT76.dur, done: false };
  G.p66.push(E); m.seedE76 = E; m.regenT = 0;
  if (m.dist < 100 || m.isPlayer) {
    burst(m.pos.x, m.pos.y + 0.6, m.pos.z, NAT_COL, 18, 3, 0.7, 0.16, -2);
    G.rings.push({ x: m.pos.x, y: m.pos.y + 0.08, z: m.pos.z, t: 0, life: 0.56, R: 3.6, col: [0.48, 1, 0.56], shock99: true });
    flash(m.pos.x, m.pos.y + 1.0, m.pos.z, 5.5, [0.52, 1, 0.56], 1.15);
    sfx('heal', m.pos);
  }
  return true;
}
function seedHeal76(m, k) {
  const h = heal9q76(m, Math.max(0, m.maxHp - m.hp) * clamp(k, 0, 1) * K99(m, 'r'));
  if (h >= 1 && (m.isPlayer || m.dist < 40)) G.dnums.push({ x: m.pos.x - 0.3, y: m.pos.y + 2.3, z: m.pos.z, v: '+' + Math.round(h), col: '#7dff9a', t: 0 });
}
FX66.seed76 = (E, dt) => {
  const m = E.m;
  if (E.done || m.state !== 'alive' || m.seedE76 !== E || E.t >= E.dur) { if (m.seedE76 === E) m.seedE76 = null; return false; }
  if ((m.dist < 70 || m.isPlayer) && FXR18() < dt * 8) part(m.pos.x + fxr83(-0.5, 0.5), m.pos.y + fxr83(0.1, 0.6), m.pos.z + fxr83(-0.5, 0.5), 0, fxr83(1, 1.8), 0, fxr83(0.7, 1), 0.16, 0.04, 0.55, 1, 0.45, 0.9, -0.5, 0);
};

function natFoe76(o, x, y, z, R, near) {
  let best = null, bd = 1e9;
  for (const q of G.mages) {
    if (q === o || q.state !== 'alive' || ally(q, o)) continue;
    let d = hyp(q.pos.x - x, q.pos.z - z); if (d > R || Math.abs(q.pos.y - y) > 8) continue;
    if (q.isMon) d += 8; if (near && q === near) d -= 10;
    if (d < bd && hasLOS(x, y, z, q.pos.x, q.pos.y + (q.isMon ? q.hitY : 1.1), q.pos.z)) { bd = d; best = q; }
  }
  return best;
}
/* ---------- ultimate (Q): Druid Spirits (3 spirits: Regen, Attack, Defense; enhances all abilities for 10 s) ---------- */
ULT66.u12fairy = { id: 'fairy', name: 'Druid Spirits', el: 'nature', range: 45, whole76: true, desc: 'Summons 3 Druid Spirits (Regen, Attack, Defense) for 10 s and enhances all abilities by 25%', cast: (m, A) => natUlt88(m, A) };
ULT66.u12guard = { id: 'guardian', name: 'Spirit Ward', el: 'nature', range: 45, desc: 'Defense spirit reduces damage taken by 15% and reflects projectiles 50% harder', cast() {} };
ULT66.u12wtree = { id: 'worldtree', name: 'Druid Empowerment', el: 'nature', range: 45, desc: 'Enhances Leaf Blade, Blossom, Tree Summons, and Seed for 10 s', cast() {} };
/* a foe's flying spell that reaches the ring: a fairy throws itself in front of it (fireWallBlocks) */
function drawFairy76(x, y, z, col, a) { sprite(x, y, z, 0.34, col[0], col[1], col[2], 0.5 * a); sprite(x, y, z, 0.1, 1, 1, 1, a); }   /* its glow (the body and wings: below) */
const FQ76 = [0, 0, 0, 1];
function fairyBody76(x, y, z, hx, hz, col, t) {   /* a tiny bright body and two pairs of see-through wings, beating fast */
  instYaw15('ball', x, y, z, 0.075, 0, 0, 0, mixc(col, [1, 1, 1], 0.6), 1);
  instYaw15('ball', x, y + 0.1, z, 0.045, 0, 0, 0, [1, 0.95, 0.85], 0.8);
  const fl = 0.35 + 0.55 * Math.abs(Math.sin(t * 34)), sx = -hz, sz = hx;   /* (hx, hz: where it flies; the wings spread to its sides) */
  const wc = mixc(col, [1, 1, 1], 0.25);
  for (const s of [-1, 1]) for (const [k, up, L] of [[0, 0.05, 0.21], [1, -0.04, 0.14]]) {
    const ang = (k ? 0.1 : 0.45) + fl * (k ? 0.5 : 0.8), dx = sx * s * Math.cos(ang) - hx * 0.25, dy = Math.sin(ang), dz = sz * s * Math.cos(ang) - hz * 0.25;
    qDir15(dx, dy, dz, s * 1.2, FQ76); transInst15('leaf', x + dx * L * 0.5, y + up + dy * L * 0.5, z + dz * L * 0.5, 1, FQ76, wc[0], wc[1], wc[2], 0.35, 0.5, 1, L, true);
  }
}
//# sourceURL=game/7-elements/1090_v76_11_nature-rodzell-s-line.js

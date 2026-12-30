/* ===== 1820_v88_earth.js · 7 Elements ===== */ 'use strict';
/* ===== Earth — the ultimate ===== */
const ERT88 = {
  qs: { R: [9, 12, 12], life: [6, 8, 8], tick: 0.5, dmg: 4, hold: 2, held: 1 },
  sink: { at: 2, heart: 4, dmg: 30, pull: 3.2, held: 1 },
  worm: { at: 2.6, rise: 0.8, life: 12, hp: 210, n: 11, step: 0.8, burst: { R: 4, dmg: 26, up: 9 }, bite: { R: 5.2, hit: 2.6, dmg: 20, wind: 0.45, cd: 1.6 }, spit: { R: 24, dmg: 14, wind: 0.5, cd: 2.2, area: 2.2 }, dive: 0.7, dig: 15, pop: { R: 3.2, dmg: 22, up: 8 }, upFor: 4.5, far: 30, leash: 26,
    quake: 0.8, out: 1.4, reach: { n: 24, fly: 2.5, rate: 2.5 } }   /* (v2.19) quake: the ground shakes this long before it breaks out; out: it burrows back as the spell ends; reach: after a foe in the air it rears up to 24 rings (17 m), turning toward it at this rate */
};
const SAND88 = [0.76, 0.62, 0.42], SANDD88 = [0.5, 0.38, 0.24], HOLE88 = [0.14, 0.09, 0.05];
Object.assign(WULT_EL, { qsand88: ['earth'], sink88: ['earth'], worm88: ['earth'] });
Object.assign(WULT_NAME, { qsand88: 'Quicksand', sink88: 'Sinkhole', worm88: 'Sandworm' });
MON.worm88 = { name: 'Sandworm', hp: ERT88.worm.hp, r: 1.2, hitY: 3.5, aimY: 4.5, speed: 1, hover: 0, aggro: 0, fly: true };

function earthRise94(E) {
  const n = 8 + E.n * 4, L = []; for (let i = 0; i < n; i++) { const a = E.sd + i / n * TAU + 0.18 * Math.sin(i * 2.3), r = E.R * (0.38 + 0.5 * ((i * 0.618) % 1)), x = E.x + Math.cos(a) * r, z = E.z + Math.sin(a) * r; L.push({ x, z, y: groundAt(x, z, E.y + 3), at: 0.08 + i * 0.055, h: 0.8 + 1.5 * ((i * 0.37) % 1), s: 0.18 + 0.14 * ((i * 0.73) % 1), a, hit: false }); } return L;
}
function earthRiseTick94(E) { if (!E.rise94) return; for (const q of E.rise94) if (!q.hit && E.t >= q.at) { q.hit = true; if (see66(q.x, q.z, 150)) { chunks18(q.x, q.y + 0.12, q.z, 0.45, 3, 'rock', C18.rock, C18.rockEnd, 0, 0.22); chip48(q.x, q.z, q.s * 2.4, true); EnvironmentFX18.impact({ element: 'earth', x: q.x, y: q.y + 0.18, z: q.z, radius: 0.45, count: 4, range: 150, flash: false }); } } }
function earthRiseDraw94(E) { if (!E.rise94) return; const end = clamp((E.life - E.t) / 0.55, 0, 1); for (const q of E.rise94) { const u = clamp((E.t - q.at) / 0.22, 0, 1) * end; if (!(u > 0)) continue; instYaw15('rock', q.x, q.y - q.h * (1 - u) * 0.6, q.z, 1, q.a, 0.12, 0, C18.earthDust, 0.06, q.s * 1.8, q.h * u * 0.7, q.s * 1.8); } }   /* (stones: broad and pale enough to be lit) */
const sand88 = (m, A) => {
  const n = clamp(ults68(m).length, 1, 3), i = n - 1, s = groundSpot(m, A && A.ax !== undefined ? A.ax : m.pos.x, A ? A.ay : m.pos.y, A && A.az !== undefined ? A.az : m.pos.z, 45);
  for (const e of G.p66) if (e.k === 'qsand88' && e.m === m && e.life - e.t > 0.8) e.life = e.t + 0.8;   /* (one a mage) */
  const E = { k: 'qsand88', m, n, x: s.x, y: s.y, z: s.z, R: ERT88.qs.R[i], t: 0,   /* (a size, not scaled) */ life: ERT88.qs.life[i], tick: 0, sd: rnd(0, TAU), stay: new Map(), held: new Set(), caved: false, worm: null, b: boostK9411(m, 'x') }; E.rise94 = earthRise94(E);
  G.p66.push(E);
  if (see66(s.x, s.z, 220)) { sfx('quake', s); burst(s.x, s.y + 0.4, s.z, SAND88, 30, 5, 0.9, 0.3, 6); G.shake = Math.max(G.shake, clamp(1 - hyp(s.x - cam.x, s.z - cam.z) / 50, 0, 1) * 0.2); }
  later(0.54, () => stomp19(m));   /* (v2.19: where the staff is driven into the ground — its move: stomp, 0320) */
  return true;
};
Object.assign(ULT66.u17quake, { name: 'Quicksand', whole76: true, desc: 'The ground where you aim turns to quicksand for 6 s: foes in it sink, slowed and hurt; stay in it and it holds you', cast: (m, A) => sand88(m, A) });
Object.assign(ULT66.u17rift, { name: 'Sinkhole', desc: 'Wider and longer; its heart caves in, pulling foes toward the hole' });
Object.assign(ULT66.u17golem, { name: 'Sandworm', desc: 'A great sandworm bursts out of the sinkhole and fights for you for 15 s' });
FX66.qsand88 = (E, dt) => {
  const m = E.m, Q = ERT88.qs, S = ERT88.sink; earthRiseTick94(E);
  if (m.state !== 'alive' && E.life - E.t > 1) E.life = E.t + 1;   /* (its caster falls: it settles) */
  const live = m.state === 'alive' && E.life - E.t > 0.4;
  if (live && (E.tick -= dt) <= 0) {
    E.tick = Q.tick;
    for (const q of foesIn16(m, E.x, E.y, E.z, E.R, 3, true)) {
      if (!onGround78(q, 1.2)) continue;   /* (in the air: not in the sand) */
      damage(q, Q.dmg * E.b, m, 'qsand88', q.pos.x, q.pos.y + 0.6, q.pos.z); q.slowT = Math.max(q.slowT || 0, 0.7);
      const st = (E.stay.get(q) || 0) + Q.tick; E.stay.set(q, st);
      if (st >= Q.hold && !E.held.has(q) && !q.isBoss) { E.held.add(q); root(q, Q.held, 'earth', m); sandGrip882(q); }
    }
    envHit15(E.x, E.y + 0.5, E.z, E.R, Q.dmg * E.b * 1.4, 'earth', m);   /* (v2.16: the sand pulls at what stands in it too, as areaHit does) */
  }
  if (E.n >= 2 && live) {   /* the sinkhole */
    if (!E.caved && E.t >= S.at) {
      E.caved = true;
      for (const q of foesIn16(m, E.x, E.y, E.z, S.heart, 3)) { damage(q, S.dmg * E.b, m, 'sink88', q.pos.x, q.pos.y + 0.6, q.pos.z); if (q.state === 'alive' && !q.isBoss) { root(q, S.held, 'earth', m); sandGrip882(q); } }
      envHit15(E.x, E.y + 0.5, E.z, S.heart, S.dmg * E.b * 1.4, 'earth', m);   /* (v2.16: and what stands over it) */
      if (see66(E.x, E.z, 220)) {
        sfx('bigboom', { x: E.x, y: E.y, z: E.z });
        G.rings.push({ x: E.x, y: E.y, z: E.z, t: 0, life: 0.7, R: E.R * 0.95, col: SAND88, shock99: true, dbl99: true, far99: 220 });
        for (let i = 0; i < 8; i++) { const a = E.sd + i * (TAU / 8), rr = fxr83(3.2, 6.2); G.streaks.push({ x0: E.x, y0: E.y + 0.35, z0: E.z, x1: E.x + Math.cos(a) * rr, y1: E.y + fxr83(1.8, 4.4), z1: E.z + Math.sin(a) * rr, t: 0, life: 0.34, col: i % 2 ? SAND88 : GLOW78, w: 0.3 }); }
        chunks18(E.x, E.y + 0.4, E.z, 1.8, 12, 'rock', SANDD88, C18.rock, 0.4, 0.26);
        flash(E.x, E.y + 1.1, E.z, 12, GLOW78, 1.5);
        burst(E.x, E.y + 0.5, E.z, SANDD88, 40, 7, 1, 0.35, 8); G.shake = Math.max(G.shake, clamp(1 - hyp(E.x - cam.x, E.z - cam.z) / 60, 0, 1) * 0.4);
      }
    }
    if (E.caved) for (const q of foesIn16(m, E.x, E.y, E.z, E.R, 3, true)) { if (q.isBoss || !onGround78(q, 1.2)) continue; pull9(q, E.x, E.z, S.pull * (q.isMon ? 0.5 : 1), dt); }
  }
  if (E.n >= 3 && live && !E.worm && E.t >= ERT88.worm.at) E.worm = worm88(m, E);
  if (see66(E.x, E.z, 120) && FXR18() < 0.8) {   /* sand churning; streaming into the hole once it caves in */
    const a = fxr83(0, TAU), r = E.R * Math.sqrt(FXR18()), x = E.x + Math.cos(a) * r, z = E.z + Math.sin(a) * r, gy = groundAt(x, z, E.y + 2), c = FXR18() < 0.5 ? SAND88 : SANDD88;
    if (E.caved) part(x, gy + 0.1, z, (E.x - x) * 0.6, fxr83(0, 0.4), (E.z - z) * 0.6, fxr83(0.8, 1.3), 0.14, 0.05, c[0], c[1], c[2], 0.9, 1, 0.5);
    else part(x, gy + 0.05, z, fxr83(-0.4, 0.4), fxr83(0.6, 1.6), fxr83(-0.4, 0.4), fxr83(0.5, 0.9), 0.12, 0.05, c[0], c[1], c[2], 0.9, 5, 0.4);
  }
};
function sandQuad88(x, z, R, y, col, a, shp) {   /* (groundQuad — coloured, noise-eroded) a soft swirling patch lying on the ground */
  if (fxBn + 60 > FXB.length) return;
  const h = (px, pz) => Math.max(groundAt(px, pz, y + 2), WATER_FLOOR) + 0.07, f = FXB, n = fxBn, y00 = h(x - R, z - R), y10 = h(x + R, z - R), y11 = h(x + R, z + R), y01 = h(x - R, z + R), r = col[0], g = col[1], b = col[2], s = shp || 3.17;
  fxV(f, n, x - R, y00, z - R, r, g, b, a, -1, -1, s); fxV(f, n + 10, x + R, y10, z - R, r, g, b, a, 1, -1, s); fxV(f, n + 20, x + R, y11, z + R, r, g, b, a, 1, 1, s);
  fxV(f, n + 30, x - R, y00, z - R, r, g, b, a, -1, -1, s); fxV(f, n + 40, x + R, y11, z + R, r, g, b, a, 1, 1, s); fxV(f, n + 50, x - R, y01, z + R, r, g, b, a, -1, 1, s);
  fxBn = n + 60;
}
DRAW66.qsand88 = (E) => {   /* continuous swirling sandbed (noise-eroded layers, zero polka-dot circles) + terrain pillars */
  earthRiseDraw94(E); const f = clamp(Math.min(E.t * 2.5, (E.life - E.t) * 1.5), 0, 1); if (f <= 0) return;
  const sd0 = (E.sd % 0.85) + 0.04;
  sandQuad88(E.x, E.z, E.R * 1.08, E.y, mixc(SAND88, SANDD88, 0.45), 0.72 * f, 3 + sd0);
  sandQuad88(E.x + Math.cos(E.t * 0.45) * E.R * 0.14, E.z + Math.sin(E.t * 0.45) * E.R * 0.14, E.R * 0.88, E.y, SAND88, 0.56 * f, 14 + ((sd0 + 0.37) % 0.9));
  sandQuad88(E.x, E.z, E.R * 0.72, E.y, SANDD88, 0.42 * f, 14 + ((sd0 + 0.61) % 0.9));
  if (E.caved) { const k = clamp((E.t - ERT88.sink.at) / 0.4, 0, 1); sandQuad88(E.x, E.z, 3.8 * k, E.y, SANDD88, 0.76 * f, 3 + ((sd0 + 0.19) % 0.9)); sandQuad88(E.x, E.z, 2.5 * k, E.y, HOLE88, 0.92 * f, 3 + ((sd0 + 0.53) % 0.9)); }
};

/* ---------- held fast ---------- */
function sandHoldMesh882() {
  const b = new MB(mulberry32(8820)), STONE = [0.42, 0.38, 0.33];   /* (its own dice: a mesh built in a match never moves the match's) */
  b.push().t(0, 0.02, 0).ico(0.98, SANDD88, { sx: 1, sy: 0.14, sz: 1, jit: 0.12, detail: 1 }).pop();                 /* the wet edge */
  b.push().t(0, 0.08, 0).ico(0.74, SAND88, { sx: 1, sy: 0.4, sz: 1, jit: 0.2, detail: 1, vary: 0.06 }).pop();         /* the mound */
  b.push().t(0, 0.1, 0).cyl(10, 0.46, 0.27, 0.5, SAND88, { vary: 0.08 }).pop();                                      /* up the shins */
  b.push().t(0, 0.58, 0).cyl(10, 0.28, 0.25, 0.05, mixc(SAND88, SANDD88, 0.4)).pop();                                /* its lip */
  for (let k = 0; k < 5; k++) { const a = k / 5 * TAU + 0.4, r = 0.62 + 0.18 * (k % 2); b.push().t(Math.cos(a) * r, 0.1, Math.sin(a) * r).ry(a).ico(0.11 + 0.05 * (k % 3), STONE, { sx: 1.3, sy: 0.8, sz: 1, jit: 0.25, vary: 0.1 }).pop(); }   /* stones */
  return (LM.sand882 = b.build());
}
function sandGrip882(q) { if (see66(q.pos.x, q.pos.z, 120)) { burst(q.pos.x, q.pos.y + 0.3, q.pos.z, SAND88, 14, 3, 0.5, 0.18, 6); burst(q.pos.x, q.pos.y + 0.2, q.pos.z, SANDD88, 8, 2, 0.4, 0.16, 6); } }   /* (the sand closing over its feet) */

/* ---------- the staff in the earth (v2.19): a tap digs the stone out of the ground before you; the ultimate drives the staff into it and the ground shakes ---------- */
function dig19(m) {
  const a = m.yaw + 0.35, x = m.pos.x + Math.sin(a) * 0.9, z = m.pos.z + Math.cos(a) * 0.9, y = groundAt(x, z, m.pos.y + 0.5); if (Math.abs(y - m.pos.y) > 1.5) return;
  look83(() => { for (let i = 0; i < 7; i++) { const b = m.yaw + fxr83(-0.6, 0.6), v = fxr83(2, 5), c = FXR18() < 0.5 ? C18.earthDust : SANDD88; part(x, y + 0.1, z, Math.sin(b) * v, fxr83(2.5, 5), Math.cos(b) * v, fxr83(0.4, 0.7), 0.16, 0.06, c[0], c[1], c[2], 0.9, 12, 0.3); }
    chunks18(x, y + 0.2, z, 0.5, 2, 'rock', SANDD88, C18.rock, 0, 0.16); });
}
function stomp19(m) {
  if (!m || m.state !== 'alive' || !(m.isPlayer || m.dist < 120)) return; const x = m.pos.x + Math.sin(m.yaw) * 0.6, z = m.pos.z + Math.cos(m.yaw) * 0.6, y = groundAt(x, z, m.pos.y + 0.5);
  G.rings.push({ x, y: y + 0.06, z, t: 0, life: 0.62, R: 6.5, col: C18.earthDust, shock99: true, dbl99: true }); chip48(x, z, 1.4); sfx('quake', { x, y, z });
  look83(() => { for (let i = 0; i < 22; i++) { const a = fxr83(0, TAU), v = fxr83(4, 9); part(x + Math.cos(a) * 0.5, y + 0.15, z + Math.sin(a) * 0.5, Math.cos(a) * v, fxr83(0.5, 2), Math.sin(a) * v, fxr83(0.5, 0.9), 0.4, 1.2, C18.earthDust[0], C18.earthDust[1], C18.earthDust[2], 0.6, -0.5, 1.6, true); } chunks18(x, y + 0.3, z, 1.2, 5, 'rock', SANDD88, C18.rock, 0, 0.22); });
  G.shake = Math.max(G.shake, clamp(1 - hyp(x - cam.x, z - cam.z) / 45, 0, 1) * 0.45);
}
/* ---------- the Sandworm ---------- */
function worm88(m, E) {
  for (const q of G.mons) if (q.kind === 'worm88' && q.owner === m && q.state === 'alive') { q.state = 'dead'; wormGone88(q); }
  const P = ERT88.worm, W = makeMonster('worm88', E.x, E.z, { x: E.x, z: E.z });
  Object.assign(W, { owner: m, ert88: true, hitR: 1.2, life: P.life, st: 'rise', stT: 0, upT: P.upFor, foe: null, th: 0, biteT: 0.4, spitT: 0.9, act: null, tgt: null, yaw: m.yaw, name: m.isPlayer ? 'Your sandworm' : `${m.name}'s sandworm` });
  W.hp = W.maxHp = P.hp * boostK9411(m, 'x');
  W.st = 'quake'; W.pop88 = P.burst; W.pos.y = W.groundY - 9;   /* (the ground shakes first; then it breaks out: aiWorm88) */
  return W;
}
/* the ground shakes over it before it breaks out: dust jumps, cracks, a rumble (v2.19: it popped up out of nowhere) */
function quake88(W, dt) {
  if (!see66(W.pos.x, W.pos.z, 160)) return; const g = W.groundY, k = clamp(W.stT / ERT88.worm.quake, 0, 1);
  if (!W.qk88) { W.qk88 = 1; chip48(W.pos.x, W.pos.z, 1.6); sfx('quake', W.pos); }
  if (FXR18() < 0.8) { const a = fxr83(0, TAU), r = 2.8 * Math.sqrt(FXR18()) * (1.2 - 0.5 * k), c = FXR18() < 0.5 ? SAND88 : SANDD88; part(W.pos.x + Math.cos(a) * r, g + 0.05, W.pos.z + Math.sin(a) * r, fxr83(-0.4, 0.4), fxr83(1.5, 3.5) * (0.6 + k), fxr83(-0.4, 0.4), fxr83(0.4, 0.7), 0.16, 0.06, c[0], c[1], c[2], 0.9, 9, 0.4); }
  if (FXR18() < 0.25 * k) chunks18(W.pos.x + fxr83(-1, 1), g + 0.2, W.pos.z + fxr83(-1, 1), 0.6, 2, 'rock', SANDD88, SAND88, 0, 0.2);
  G.shake = Math.max(G.shake, clamp(1 - hyp(W.pos.x - cam.x, W.pos.z - cam.z) / 40, 0, 1) * 0.12 * (0.4 + k));
}
/* how it stands this frame — rings shown, and the bend of each toward its foe (W.rn88, W.rb88: eased each frame); the mouth's place from the same chain as is drawn */
const WT88 = M4.create();
function ring88(W, i, h, arch) { return W.rb88 > 0.004 ? W.rb88 + (i >= W.rn88 - 3 ? arch * 0.34 - 0.054 : 0) : i < h ? 0 : arch * 0.34; }
function wormHead88(W) {
  const P = ERT88.worm, nf = W.rn88 || P.n, n = Math.ceil(nf), h = Math.floor(n * 0.4), arch = W.arch88 === undefined ? 0.16 : W.arch88;
  M4.ident(WT88); M4.translate(WT88, W.pos.x, W.groundY - (n - nf) * P.step, W.pos.z); M4.rotY(WT88, W.yaw); M4.rotX(WT88, -Math.PI / 2); M4.scale(WT88, 1.3, 1.3, 1);   /* (as drawWorm88 draws it) */
  for (let i = 0; i < n; i++) { M4.rotX(WT88, ring88(W, i, h, arch)); M4.translate(WT88, 0, 0, P.step * (1 - i * 0.03)); }
  return { x: WT88[12], y: WT88[13], z: WT88[14] };
}
/* rear up after a foe in the air (within reach) or stand as it stands */
function reach88(W, f, dt) {
  const P = ERT88.worm, R = P.reach; let tn = P.n, tb = 0;
  if (f && !onGround78(f, 1.2) && f.pos.y - W.groundY > R.fly) {
    const hd = hyp(f.pos.x - W.pos.x, f.pos.z - W.pos.z), dh = f.pos.y + 1 - W.groundY, al = Math.atan2(hd, Math.max(0.5, dh)), D = hyp(hd, dh), L = D * (al > 0.05 ? al / Math.sin(al) : 1), s = P.step * 0.85;
    tn = clamp(Math.round(L / s), P.n, R.n); tb = clamp(2 * al / tn, 0, 0.2); W.air88 = f;
  } else W.air88 = null;
  const k = 1 - Math.exp(-R.rate * dt); W.rn88 = (W.rn88 || P.n) + (tn - (W.rn88 || P.n)) * k; W.rb88 = (W.rb88 || 0) + (tb - (W.rb88 || 0)) * k;
}
function wormPop88(W, B) {   /* it bursts up: foes over it are hurt and thrown up */
  const o = W.owner;
  for (const q of foesIn16(o, W.pos.x, W.pos.y, W.pos.z, B.R, 4)) { damage(q, B.dmg * boostK9411(o, 'x'), W, 'worm88', q.pos.x, q.pos.y + 1, q.pos.z); if (q.state === 'alive' && !q.isBoss && !q.isMon) { const ex = q.pos.x - W.pos.x, ez = q.pos.z - W.pos.z, d = hyp(ex, ez) || 1; knock60(q, ex / d * 3, B.up, ez / d * 3); } }
  envHit15(W.pos.x, W.groundY + 0.5, W.pos.z, B.R, B.dmg * boostK9411(o, 'x') * 1.4, 'earth', o);   /* (v2.16: and what stands over it) */
  if (see66(W.pos.x, W.pos.z, 220)) {
    chip48(W.pos.x, W.pos.z, 2.2);
    G.rings.push({ x: W.pos.x, y: W.groundY, z: W.pos.z, t: 0, life: 0.68, R: B.R * 2.1, col: SAND88, shock99: true, dbl99: true, far99: 220 });
    for (let i = 0; i < 8; i++) { const a = i * (TAU / 8) + FXR18() * 0.25, rr = fxr83(3.5, 6.8); G.streaks.push({ x0: W.pos.x, y0: W.groundY + 0.4, z0: W.pos.z, x1: W.pos.x + Math.cos(a) * rr, y1: W.groundY + fxr83(2.8, 5.8), z1: W.pos.z + Math.sin(a) * rr, t: 0, life: 0.36, col: i % 2 ? SAND88 : SANDD88, w: 0.34 }); }
    chunks18(W.pos.x, W.groundY + 0.5, W.pos.z, 1.8, 12, 'rock', SANDD88, SAND88, 0, 0.28);
    burst(W.pos.x, W.groundY + 0.6, W.pos.z, SAND88, 40, 9, 1.1, 0.4, 9); burst(W.pos.x, W.groundY + 0.4, W.pos.z, SANDD88, 20, 6, 0.9, 0.3, 10); sfx('quake', W.pos); sfx('roar', W.pos); G.shake = Math.max(G.shake, clamp(1 - hyp(W.pos.x - cam.x, W.pos.z - cam.z) / 50, 0, 1) * 0.35);
  }
}
function wormGone88(W) { if (see66(W.pos.x, W.pos.z, 200)) { chip48(W.pos.x, W.pos.z, 1.8, true); burst(W.pos.x, W.groundY + 0.5, W.pos.z, SAND88, 30, 6, 0.9, 0.3, 8); sfx('quake', W.pos); } }
function aiWorm88(W, dt, sp) {   /* (monAI) up: it bites, spits, and when its foe is off, dives and bursts up under it */
  const o = W.owner, P = ERT88.worm;
  if (W.t > W.life || !o || o.state !== 'alive') { W.state = 'dead'; wormGone88(W); return; }
  W.stT += dt;
  if (W.st === 'quake') { W.pos.y = W.groundY - 9; quake88(W, dt); if (W.stT >= P.quake) { W.st = 'rise'; W.stT = 0; W.qk88 = 0; W.pos.y = W.groundY; wormPop88(W, W.pop88 || P.pop); } return; }   /* (v2.19) */
  if (W.life - W.t < P.out && W.st !== 'under' && W.st !== 'dive') { W.act = null; W.pos.y = W.groundY; reach88(W, null, dt); return; }   /* (the spell ends: it burrows back, drawWorm88) */
  if (W.st === 'rise') { W.pos.y = W.groundY; if (W.stT >= P.rise) { W.st = 'up'; W.stT = 0; W.upT = P.upFor; } return; }
  if (W.st === 'dive') { W.pos.y = W.groundY; if (W.stT >= P.dive) { W.st = 'under'; W.stT = 0; W.pos.y = W.groundY - 9; } return; }
  if (W.st === 'under') {   /* digging toward where it will burst up: a ridge of dust runs over it */
    W.pos.y = W.groundY - 9; const g = W.tgt; if (!g) { W.st = 'rise'; W.stT = 0; return; }
    if (g.q && g.q.state === 'alive') { g.x = g.q.pos.x; g.z = g.q.pos.z; }
    let tx = g.x, tz = g.z; const lo = hyp(tx - o.pos.x, tz - o.pos.z); if (lo > P.leash) { tx = o.pos.x + (tx - o.pos.x) * P.leash / lo; tz = o.pos.z + (tz - o.pos.z) * P.leash / lo; }
    const dx = tx - W.pos.x, dz = tz - W.pos.z, d = hyp(dx, dz), st = P.dig * dt;
    if (d <= Math.max(0.6, st) || W.stT > 3) { W.pos.x = tx; W.pos.z = tz; W.groundY = groundAt(tx, tz, W.groundY + 4); W.pos.y = W.groundY - 9; W.st = 'quake'; W.stT = 0; W.pop88 = P.pop; W.tgt = null; W.rn88 = P.n; W.rb88 = 0; if (g.q) W.yaw = Math.atan2(g.q.pos.x - W.pos.x, g.q.pos.z - W.pos.z); return; }   /* (the ground shakes where it will burst up: v2.19) */
    const nx = W.pos.x + dx / d * st, nz = W.pos.z + dz / d * st; if (!pointBlocked(nx, groundAt(nx, nz, W.groundY + 4) + 0.5, nz)) { W.pos.x = nx; W.pos.z = nz; } else W.stT += dt * 2;   /* (it goes round nothing: a wall in its way, it bursts up sooner) */
    if (see66(W.pos.x, W.pos.z, 140) && FXR18() < 0.9) { const gy = groundAt(W.pos.x, W.pos.z, W.groundY + 10); part(W.pos.x + fxr83(-0.6, 0.6), gy + 0.1, W.pos.z + fxr83(-0.6, 0.6), fxr83(-1, 1), fxr83(1.5, 3), fxr83(-1, 1), fxr83(0.5, 0.9), 0.22, 0.08, SAND88[0], SAND88[1], SAND88[2], 0.9, 6, 0.5); }
    return;
  }
  /* up */
  W.pos.y = W.groundY;
  if (W.biteT > 0) W.biteT -= dt; if (W.spitT > 0) W.spitT -= dt; W.upT -= dt;
  reach88(W, W.foe && W.foe.state === 'alive' ? W.foe : null, dt);   /* (after a foe in the air it rears up) */
  if (W.act) {
    const A = W.act; A.t += dt; if (A.f && A.f.state === 'alive') W.yaw = approachAng(W.yaw, Math.atan2(A.f.pos.x - W.pos.x, A.f.pos.z - W.pos.z), 4 * dt);
    if (!A.done && A.t >= (A.k === 'bite' ? P.bite.wind : P.spit.wind)) {
      A.done = true; const f = A.f;
      if (A.k === 'bite' && A.air) { const H = wormHead88(W); for (const q of foesIn16(o, H.x, H.y - 1.5, H.z, P.bite.hit + 0.6, 3)) damage(q, P.bite.dmg * boostK9411(o, 'x'), W, 'worm88', q.pos.x, q.pos.y + 1, q.pos.z); if (see66(H.x, H.z, 140)) { burst(H.x, H.y, H.z, SAND88, 16, 5, 0.6, 0.25, 6); sfx('bash', H); } }   /* (a bite up in the air: at its mouth) */
      else if (A.k === 'bite') { const bx = W.pos.x + Math.sin(W.yaw) * 3.2, bz = W.pos.z + Math.cos(W.yaw) * 3.2; envHit15(bx, W.groundY + 1, bz, P.bite.hit, P.bite.dmg * boostK9411(o, 'x') * 1.4, 'earth', o); for (const q of foesIn16(o, bx, W.groundY, bz, P.bite.hit, 3.5)) { damage(q, P.bite.dmg * boostK9411(o, 'x'), W, 'worm88', q.pos.x, q.pos.y + 1, q.pos.z); } if (see66(bx, bz, 140)) { burst(bx, W.groundY + 0.4, bz, SAND88, 20, 5, 0.6, 0.25, 8); G.rings.push({ x: bx, y: W.groundY + 0.12, z: bz, t: 0, life: 0.38, R: P.bite.hit * 1.45, col: SAND88, shock99: true }); chunks18(bx, W.groundY + 0.2, bz, 0.75, 5, 'rock', C18.dust, C18.dustEnd, 0, 0.26); sfx('bash', { x: bx, y: W.groundY, z: bz }); } }
      else if (f && f.state === 'alive') wormSpit88(W, f);
    }
    if (A.t >= (A.k === 'bite' ? P.bite.wind + 0.45 : P.spit.wind + 0.35)) W.act = null;
    return;
  }
  if ((W.th -= dt) <= 0) { W.th = 0.4; const H = wormHead88(W), t = natFoe76(o, H.x, H.y, H.z, P.far, o.ai ? o.ai.target : null); W.foe = t && hyp(t.pos.x - o.pos.x, t.pos.z - o.pos.z) < P.leash + 6 ? t : null; }
  const f = W.foe && W.foe.state === 'alive' ? W.foe : null, free = sp > 0;
  if (f) {
    W.yaw = approachAng(W.yaw, Math.atan2(f.pos.x - W.pos.x, f.pos.z - W.pos.z), 3 * dt);
    const d = hyp(f.pos.x - W.pos.x, f.pos.z - W.pos.z);
    if (W.air88 === f && W.rn88 < P.reach.n - 0.5 + 1e-3) { const H = wormHead88(W); if (free && hyp3(H.x - f.pos.x, H.y - f.pos.y - 1, H.z - f.pos.z) < P.bite.hit + 1.2 && W.biteT <= 0) { W.biteT = P.bite.cd; W.act = { k: 'bite', t: 0, f, done: false, air: true }; W.upT = Math.max(W.upT, 1.5); return; } if (d < P.spit.R) { if (free && W.spitT <= 0 && hyp3(H.x - f.pos.x, H.y - f.pos.y, H.z - f.pos.z) > P.bite.hit + 3) { W.spitT = P.spit.cd; W.act = { k: 'spit', t: 0, f, done: false }; } return; } }   /* (a flier within reach: it follows it up and bites; out of reach, it spits) */
    if (free && d < P.bite.R + (f.hitR || 0.5) && W.biteT <= 0) { W.biteT = P.bite.cd; W.act = { k: 'bite', t: 0, f, done: false }; W.upT = Math.max(W.upT, 1.5); return; }
    if (free && d > P.bite.R + 4 && (W.upT <= 0 || d > P.spit.R)) { W.st = 'dive'; W.stT = 0; W.tgt = { x: f.pos.x, z: f.pos.z, q: f }; if (see66(W.pos.x, W.pos.z, 140)) sfx('quake', W.pos); return; }
    if (free && d <= P.spit.R && W.spitT <= 0) { W.spitT = P.spit.cd; W.act = { k: 'spit', t: 0, f, done: false }; return; }
    return;
  }
  if (free && W.upT <= 0 && hyp(o.pos.x - W.pos.x, o.pos.z - W.pos.z) > 14) { const a = o.yaw + 2.2; W.st = 'dive'; W.stT = 0; W.tgt = { x: o.pos.x + Math.sin(a) * 4, z: o.pos.z + Math.cos(a) * 4, q: null }; }   /* (nobody near: it follows you under the ground) */
}
function wormSpit88(W, t) {   /* a gout of sand and stones, lobbed (throwRock78) */
  const H = wormHead88(W), o = { x: H.x, y: H.y, z: H.z }, tx = t.pos.x + t.vel.x * 0.7, tz = t.pos.z + t.vel.z * 0.7, ty = t.pos.y;
  const hx = tx - o.x, hz = tz - o.z, hd = hyp(hx, hz) || 1, g = 22, vy = Math.sqrt(2 * g * Math.max(1, ty - o.y + 2)), T = (vy + Math.sqrt(Math.max(0, vy * vy - 2 * g * (ty - o.y)))) / g;
  const p = spawnProj(W, 'rock', 'worm88', o, hx / hd, 0, hz / hd, hd / T, 4, ERT88.worm.spit.dmg * boostK9411(W.owner, 'x'), 0.45, SAND88); p.vy = vy; p.grav = g; p.R = ERT88.worm.spit.area; p.land62 = { x: tx, y: groundAt(tx, tz, ty + 2), z: tz };
  if (see66(o.x, o.z, 120)) { burst(o.x, o.y, o.z, SAND88, 14, 4, 0.5, 0.2, 6); sfx('wall', o); }
}
function buildWorm88() {
  const back = setMat89(8803, [[SAND88, MAT89.chitin], [[0.52, 0.41, 0.28], MAT89.chitin], [[0.58, 0.24, 0.2], MAT89.membrane], [[0.93, 0.89, 0.78], MAT89.bone], [[0.12, 0.04, 0.04], MAT89.membrane]], MAT89.chitin);   /* (its colours → materials, its own dice: setMat89, 1940) */
  try {
    const sand = SAND88, rib = [0.52, 0.41, 0.28], flesh = [0.58, 0.24, 0.2], tooth = [0.93, 0.89, 0.78], throat = [0.12, 0.04, 0.04];
    const s = new MB();   /* one ring of its body, along +z */
    s.push().rx(Math.PI / 2).cyl(12, 0.9, 0.86, 0.8, sand, { vary: 0.06 }).pop();
    s.push().rx(Math.PI / 2).cyl(12, 0.95, 0.95, 0.12, rib).pop();
    for (let i = 0; i < 3; i++) { const a = Math.PI / 2 + (i - 1) * 0.5; s.push().t(Math.cos(a) * 0.86, Math.sin(a) * 0.86, 0.45).rx(Math.PI / 2).crystal(4, 0.08, 0.22, rib, { e: 0 }).pop(); }   /* (knobs along its back) */
    LM.wormSeg88 = s.build();
    const h = new MB();   /* its head: a collar; inside, a throat and rings of teeth pointing in */
    h.push().rx(Math.PI / 2).cyl(14, 0.88, 0.96, 0.62, sand).pop();
    h.push().t(0, 0, 0.42).rx(Math.PI / 2).cyl(14, 0.62, 0.62, 0.04, throat, { cap1: true, capCol: throat }).pop();
    for (let r = 0; r < 2; r++) for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + r * 0.26, rr = 0.8 - r * 0.18; h.push().t(Math.cos(a) * rr, Math.sin(a) * rr, 0.5 - r * 0.12).rz(a - Math.PI / 2).rx(Math.PI).crystal(3, 0.05, 0.24, tooth, { e: 0 }).pop(); }
    LM.wormHead88 = h.build();
    const j = new MB();   /* one of the four petals of its mouth: hinged at the collar, reaching forward; flesh inside, teeth along its edge */
    j.quad([-0.55, 0, 0], [0.55, 0, 0], [0.18, -0.1, 1.15], [-0.18, -0.1, 1.15], sand); j.quad([-0.55, -0.04, 0], [-0.18, -0.14, 1.15], [0.18, -0.14, 1.15], [0.55, -0.04, 0], flesh);
    j.tri([-0.18, -0.1, 1.15], [0.18, -0.1, 1.15], [0, -0.22, 1.35], sand); j.tri([0.18, -0.14, 1.15], [-0.18, -0.14, 1.15], [0, -0.22, 1.35], flesh);
    for (let i = 0; i < 4; i++) j.push().t(-0.36 + i * 0.24, -0.08, 0.35 + i * 0.12).rx(Math.PI / 2).crystal(3, 0.04, 0.2, tooth, { e: 0 }).pop();
    LM.wormJaw88 = j.build();
  } finally { Object.assign(MB89, back); }
}
function drawWorm88(m, u) {   /* (drawMonster) its body grinds up out of the ground mouth first, ring by ring, leaning to its foe — rearing after one in the air; its mouth opens to bite; it burrows back at the end */
  if (!LM.wormSeg88) buildWorm88();
  const P = ERT88.worm, st = m.st; if (st === 'under' || st === 'quake') return;
  const end = m.life - m.t, k0 = st === 'rise' ? clamp(m.stT / P.rise, 0, 1) : st === 'dive' ? 1 - clamp(m.stT / P.dive, 0, 1) : 1, k = Math.min(k0, end < P.out ? Math.max(0, end / P.out) : 1); if (k <= 0.01) return;
  const nf = m.rn88 || P.n, n = Math.ceil(nf), L = n * P.step, A = m.act, a = m.anim, grind = k < 1 ? 1 : 0;   /* (breaking out or burrowing back, its mouth grinds: the jaws gnash, its head turns) */
  M4.ident(MTM); M4.translate(MTM, m.pos.x, m.groundY - (1 - k * k) * L - (n - nf) * P.step, m.pos.z); M4.rotY(MTM, m.yaw); M4.rotX(MTM, -Math.PI / 2); M4.scale(MTM, 1.3, 1.3, 1);   /* (30% thicker — it read as a pole; a ring more as it rears up) */
  let arch = 0.16 + 0.05 * Math.sin(a * 0.9);
  if (A && A.k === 'bite') arch = A.done ? 1.0 * Math.max(0, 1 - (A.t - P.bite.wind) * 2.5) + 0.16 : 0.16 - 0.2 * clamp(A.t / P.bite.wind, 0, 1) + 1.0 * Math.pow(clamp((A.t - P.bite.wind * 0.6) / (P.bite.wind * 0.4), 0, 1), 2);
  else if (A && A.k === 'spit') arch = A.done ? 0.5 : 0.16 - 0.3 * clamp(A.t / P.spit.wind, 0, 1);
  m.arch88 = arch;
  const jaw = grind ? 0.55 + 0.4 * Math.sin(G.time * 26) : A ? (A.done ? 0.35 : 1.1 * clamp(A.t / (A.k === 'bite' ? P.bite.wind : P.spit.wind), 0, 1)) : 0.5 + 0.15 * Math.sin(a * 2.2), h = Math.floor(n * 0.4), roll = grind ? G.time * 7 : 0;   /* (at rest its mouth stands open: the four petals, the teeth) */
  drawChain62(u, new Float32Array(MTM), LM.wormSeg88, n, P.step, i => [Math.sin(a * 1.3 - i * 0.45) * 0.045, ring88(m, i, h, arch), 1 - i * 0.03], E => {
    TM.set(E); if (roll) M4.rotZ(TM, roll); gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM.wormHead88);
    for (let j = 0; j < 4; j++) { TM.set(E); M4.translate(TM, 0, 0, 0.55); M4.rotZ(TM, j * Math.PI / 2 + Math.PI / 4 + roll); M4.translate(TM, 0, 0.62, 0); M4.rotX(TM, -jaw); gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM.wormJaw88); }
  });
  if (grind && see66(m.pos.x, m.pos.z, 140) && FXR18() < 0.7) { const c = FXR18() < 0.5 ? SAND88 : SANDD88, a2 = fxr83(0, TAU); part(m.pos.x + Math.cos(a2) * 1.4, m.groundY + 0.2, m.pos.z + Math.sin(a2) * 1.4, Math.cos(a2) * fxr83(1, 3), fxr83(2, 5), Math.sin(a2) * fxr83(1, 3), fxr83(0.5, 0.9), 0.2, 0.07, c[0], c[1], c[2], 0.9, 9, 0.4); }   /* (sand thrown off as it grinds through) */
}

//# sourceURL=game/7-elements/1820_v88_earth.js

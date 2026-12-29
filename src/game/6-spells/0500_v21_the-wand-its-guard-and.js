/* ===== 0500_v21_the-wand-its-guard-and.js · 6 Spell Engine ===== */ 'use strict';
/* ===== The Wand: its guard, and the bubble status ===== */
function charmEl21(m) { const sp = m && m.load && SP[m.load.basic]; return (sp && sp.el) || 'arcane'; }

/* (the wand's moves — thrust, low, sweep, raise, lift, guard, parry — live with every other hold's in since v61) */
HOLDP15.wand = 'charm';






/* the Patronus stag and the Herbivicus vine (instanced, drawn see-through / solid) */
mkInst15('stagB21', b => {
  const c = W15;
  b.push().t(0, 1.25, 0).ico(1, c, { sx: 0.32, sy: 0.36, sz: 0.78, detail: 1, e: 1 }).pop();   /* body */
  b.push().t(0, 1.5, 0.55).rx(0.75).cyl(8, 0.17, 0.12, 0.62, c, { e: 1 }).pop();   /* neck */
  b.push().t(0, 2.0, 0.92).ico(1, c, { sx: 0.13, sy: 0.14, sz: 0.3, detail: 1, e: 1 }).pop();   /* head */
  for (const s of [-1, 1]) {
    b.push().t(s * 0.12, 2.12, 0.82).rz(-s * 0.9).box(0.04, 0.16, 0.08, c, { e: 1 }).pop();   /* ear */
    b.push().t(s * 0.06, 2.12, 0.86).rz(-s * 0.4).rx(-0.3).cyl(5, 0.025, 0.018, 0.55, c, { e: 1 }).pop();   /* antler */
    b.push().t(s * 0.16, 2.48, 0.78).rz(-s * 0.9).cyl(5, 0.018, 0.01, 0.28, c, { e: 1 }).pop(); b.push().t(s * 0.12, 2.35, 0.95).rx(0.7).rz(-s * 0.3).cyl(5, 0.018, 0.01, 0.25, c, { e: 1 }).pop();
  }
  b.push().t(0, 1.4, -0.78).rx(-2.4).cyl(5, 0.05, 0.01, 0.22, c, { e: 1 }).pop();   /* tail */
}, 16);
mkInst15('stagL21', b => { b.push().t(0, -1.0, 0).cyl(6, 0.05, 0.08, 1.0, W15, { e: 1 }).pop(); b.push().t(0, -1.02, 0.01).cyl(6, 0.055, 0.05, 0.08, W15, { e: 1 }).pop(); }, 64);
mkInst15('vine21', b => {   /* a tapering vine that curls over as it rises, a leaf at every other joint */
  b.push(); const n = 7;
  for (let i = 0; i < n; i++) {
    const h = 0.26, r0 = 0.09 * (1 - i / n) + 0.015, r1 = 0.09 * (1 - (i + 1) / n) + 0.012;
    b.cyl(5, r0, r1, h, [0.36, 0.55, 0.22], { vary: 0.12 }); b.t(0, h, 0).rz(0.2).rx(0.08);
    if (i % 2) { b.push().ry(i * 1.7); b.tri([0, 0, 0], [0.14, 0.04, 0.06], [0.2, 0, -0.04], [0.4, 0.7, 0.28], 0.1); b.tri([0, 0, 0], [0.2, 0, -0.04], [0.14, 0.04, 0.06], [0.4, 0.7, 0.28], 0.1); b.pop(); }
  }
  b.pop();
}, 256);


/* the water bubble: holds, soaks, takes a little life; a hard enough hit (15) bursts it early */
function updateBub21(m, dt) {
  const B = m.bub21; if (!B) return;
  if (m.state !== 'alive') { m.bub21 = null; return; }
  B.t += dt; B.acc = (B.acc || 0) + dt; m.vel.x = m.vel.z = 0;
  if (B.acc >= 0.5) { B.acc -= 0.5; if (B.by && B.by.state === 'alive') { damage(m, 1.5 * B.P, B.by, B.key, m.pos.x, m.pos.y + 1, m.pos.z); B.hp = m.hp; } }
  if (B.hp - m.hp >= 15 || B.t >= B.dur) { m.bub21 = null; if (m.rootKind === 'water') m.rootT = 0; EnvironmentFX18.impact({ element: 'water', x: m.pos.x, y: m.pos.y + 1.1, z: m.pos.z, radius: 1, count: 12, range: 120, sound: 'steam', soundAt: m.pos }); }
}
SOLID15.push(function () {
  for (const m of G.mages) {
    const B = m.bub21; if (!B || m.state !== 'alive' || m.dist > 90) continue;
    const k = Math.min(1, B.t / 0.15), w = 1 + 0.06 * Math.sin(G.time * 9 + m.pos.x);
    transInst15('orb', m.pos.x, m.pos.y + 1.05, m.pos.z, 1.15 * k, qYPR15(G.time * 0.6, 0, 0, [0, 0, 0, 1]), 0.25, 0.5, 0.8, 0.15, w, 1.05 * (2 - w), w, true);
  }
});
function fxBub21() {
  for (const m of G.mages) {
    const B = m.bub21; if (!B || m.state !== 'alive' || m.dist > VFX_D18) continue;
    sprite(m.pos.x - 0.4, m.pos.y + 1.6, m.pos.z, 0.3, 1, 1, 1, 0.35);
    if (tick18(m, 'tkB21') && Math.random() < 0.5) vp18(m.pos.x + rnd(-0.6, 0.6), m.pos.y + rnd(0.2, 1), m.pos.z + rnd(-0.6, 0.6), 0, 1.4, 0, 0.8, 0.08, 0.12, C18.foam, C18.drop, 0.8, -1, 0.5, 11, true);
  }
}

/* ---------- Expelliarmus: a stream held on one foe for 1.2 s disarms them ---------- */


/* ---------- guarding (the casting gates — disarmed, winding a charm — are in castSlot) ---------- */
/* the wand's guard: refused while you are attacking; a swing of the wand, not a shield */
/* the guard's look: the wand tip leaves a short fading trail as you sweep it */



/* ---------- every frame: cooldowns, bubbles, the moment charms awaken ---------- */
function tickWand21(dt) {
  for (const m of G.mages) if (m.bub21) updateBub21(m, dt);
}

/* ---------- HUD: the charm under your left click ---------- */


/* ---------- the Forge example: the wand's left click shows the charm (always open there) ---------- */

//# sourceURL=game/6-spells/0500_v21_the-wand-its-guard-and.js

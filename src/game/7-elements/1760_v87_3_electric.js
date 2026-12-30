/* ===== 1760_v87_3_electric.js · 7 Elements ===== */ 'use strict';
/* ===== Electric's looks ===== */

/* ---------- lightning FX helper ---------- */
function boltFx88(b) { if (!G.paused) G.bolts.push(b); }   /* (drawn while paused, nothing ages it: none added then) */

/* ---------- the Zeus bolt: the lightning it leaves, then the blast ---------- */
DRAW66.zeus88 = (Z) => {
  if (!see66(Z.x, Z.z, 220)) return;
  if (!Z.boom) {   /* the lightning left on the ground: a white-blue heart that grows, crackling up and out */
    const k = clamp(Z.t / TS88.zStay, 0, 1), R = 0.35 + 0.65 * k, y = Z.y + 0.6 + 0.3 * k;
    sprite(Z.x, y, Z.z, 1.6 + 2.6 * k, 0.75, 0.85, 1, 0.22 + 0.25 * k); sprite(Z.x, y, Z.z, R, 1, 1, 1, 0.95); sprite(Z.x, y, Z.z, R * 1.6, 0.7, 0.85, 1, 0.6);
    const jag = (x0, y0, z0, x1, y1, z1, w) => { const P = [x0, y0, z0]; for (let i = 1; i < 4; i++) { const u = i / 4; P.push(x0 + (x1 - x0) * u + fxr83(-0.35, 0.35), y0 + (y1 - y0) * u + fxr83(-0.3, 0.3), z0 + (z1 - z0) * u + fxr83(-0.35, 0.35)); } P.push(x1, y1, z1); boltFx88({ pts: P, t: 0, life: 0.06, seed: Math.floor(FXR18() * 1e5), w }); };
    if (FXR18() < 0.72 * (1 - k * 0.5)) jag(Z.x, Z.y + 0.4, Z.z, Z.x + fxr83(-0.6, 0.6), Math.min(Z.cy, Z.y + 24), Z.z + fxr83(-0.6, 0.6), 0.42 * (1 - 0.55 * k));   /* decaying jagged residual bolt instead of rigid sky pole */
    if (FXR18() < 0.45) sprite0(Z.x + fxr83(-0.5, 0.5), Z.y + 1.1 + k * 1.4, Z.z + fxr83(-0.5, 0.5), fxr83(0.55, 1.05), 0.58, 0.64, 0.74, 0.24 * (1 - k), true, sh18(7, k));
    for (let i = 0; i < 1 + Math.floor(2 * k); i++) { const a = fxr83(0, TAU), r = fxr83(0.8, 1.6) * (1 + 0.9 * k), x = Z.x + Math.cos(a) * r, zz = Z.z + Math.sin(a) * r; jag(Z.x, y, Z.z, x, groundAt(x, zz, Z.y + 2) + 0.05, zz, 0.3 + 0.25 * k); }   /* (arcs to the ground round it) */
    if (FXR18() < 0.6) { const a = fxr83(0, TAU); jag(Z.x, y, Z.z, Z.x + Math.cos(a) * 0.5, y + fxr83(1, 2.2) * (0.6 + k), Z.z + Math.sin(a) * 0.5, 0.25 + 0.2 * k); }   /* (and up) */
    if (FXR18() < 0.5) part(Z.x + fxr83(-0.4, 0.4), y, Z.z + fxr83(-0.4, 0.4), fxr83(-3, 3), fxr83(1, 5), fxr83(-3, 3), 0.3, 0.07, 0.02, 0.85, 0.92, 1, 1, 0, 1);
  } else {   /* the blast: a white flash, a burst of light, sparks thrown up */
    const u = clamp((Z.t - TS88.zStay) / 0.6, 0, 1), k = 1 - u;
    if (u < 0.35) sprite(Z.x, Z.y + 1, Z.z, 2.3 * (1 - u / 0.35) + 0.9, 0.95, 0.98, 1, 0.82);
    sprite(Z.x, Z.y + 1.1, Z.z, 2.8 + 7.5 * u, 0.55, 0.82, 1, 0.58 * k); sprite(Z.x, Z.y + 0.6, Z.z, 4.5 + 5 * u, 1, 0.9, 0.52, 0.32 * k);
    if (FXR18() < 0.8 * k) part(Z.x + fxr83(-1, 1), Z.y + 0.4, Z.z + fxr83(-1, 1), fxr83(-6, 6), fxr83(4, 10), fxr83(-6, 6), 0.5, 0.1, 0.03, 1, 0.95, 0.65, 1, 9, 0.5);
  }
};

/* ---------- Energize arcs on caster + Static stack sparks on shocked foes ---------- */
DRAWM66.push(m => {
  if (m.staticT > G.time && m.staticN > 0 && m.dist < 70) {   /* scales 1→5 stacks visibly, with glint at max Static */
    const cnt = m.staticN >= 3 ? 2 : 1;
    for (let i = 0; i < cnt; i++) if (FXR18() < 0.22 + 0.1 * m.staticN) {
      const a = fxr83(0, TAU), r = 0.46, h0 = fxr83(0.4, 1.6);
      boltFx88({ pts: [m.pos.x + Math.cos(a) * r, m.pos.y + h0, m.pos.z + Math.sin(a) * r, m.pos.x + Math.cos(a + 1.2) * r, m.pos.y + h0 + fxr83(-0.35, 0.35), m.pos.z + Math.sin(a + 1.2) * r], t: 0, life: 0.06, seed: Math.floor(FXR18() * 1e5), w: 0.22 + 0.06 * m.staticN });
    }
    if (m.staticN >= SHOCK99.max) sprite(m.pos.x, m.pos.y + 1.15, m.pos.z, 0.52 + 0.12 * Math.sin(G.time * 18), 0.8, 0.92, 1, 0.36);
  }
  if (!(m.overT > 0) || m.isMon || m.dist > 60) return;
  sprite(m.pos.x, m.pos.y + 1.1, m.pos.z, 1.9, 1, 0.95, 0.6, 0.12 + 0.06 * Math.sin(G.time * 23));   /* energized aura + twin fast charge sparks */
  for (let i = 0; i < 2; i++) {
    const a = G.time * 9.5 + i * Math.PI, ox = m.pos.x + Math.cos(a) * 0.72, oz = m.pos.z + Math.sin(a) * 0.72, oy = m.pos.y + 1.05 + 0.42 * Math.sin(a * 2);
    sprite0(ox, oy, oz, 0.22, 1, 0.94, 0.58, 0.85, false, 5);
  }
  if (!G.paused && hyp(m.vel.x || 0, m.vel.z || 0) > 5.5 && FXR18() < 0.45) EnvironmentFX18.kick({ element: 'storm', x: m.pos.x, y: m.pos.y, z: m.pos.z, range: 60, args: [m.pos.x, m.pos.y + 0.12, m.pos.z, 0, 1, 0] });
  if (FXR18() > 0.8) return;
  const a = fxr83(0, TAU), b = a + fxr83(0.8, 2.2), h0 = fxr83(0.3, 1.8), h1 = clamp(h0 + fxr83(-0.7, 0.7), 0.2, 2), r = 0.55;
  boltFx88({ pts: [m.pos.x + Math.cos(a) * r, m.pos.y + h0, m.pos.z + Math.sin(a) * r, m.pos.x + Math.cos(b) * r, m.pos.y + h1, m.pos.z + Math.sin(b) * r], t: 0, life: 0.08, seed: Math.floor(FXR18() * 1e5), w: 0.55 });
});

//# sourceURL=game/7-elements/1760_v87_3_electric.js

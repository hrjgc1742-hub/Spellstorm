/* ===== 1750_v87_ice.js · 7 Elements ===== */ 'use strict';
/* ===== Ice, its looks ===== */
const ICE87C = { cry: [0.7, 0.88, 1], chg: [0.55, 0.78, 1], fl: [0.6, 0.84, 1], white: [0.92, 0.97, 1] };
/* a giant glacial crystal cluster: jagged asymmetric faceted ice prisms with bright frost heart (no boxy cube) */
mk79('cryst949', b => {
  const cTop = [0.92, 0.98, 1.0], cSide = [0.58, 0.82, 0.99], cDeep = [0.34, 0.64, 0.94], cCore = [0.96, 0.99, 1.0];
  b.push().rx(0.06).ry(0.25).crystal(6, 0.34, 0.96, cCore, { e: 0.48 }).pop();
  b.push().t(0.18, -0.08, 0.14).rz(-0.34).rx(0.18).crystal(5, 0.2, 0.64, cTop, { e: 0.42 }).pop();
  b.push().t(-0.2, -0.1, -0.08).rz(0.38).rx(-0.22).crystal(5, 0.22, 0.68, cSide, { e: 0.34 }).pop();
  b.push().t(0.04, -0.14, -0.22).rx(-0.42).ry(0.5).crystal(5, 0.18, 0.56, cDeep, { e: 0.28 }).pop();
  b.push().t(-0.08, -0.22, 0.2).rx(0.46).ry(-0.3).crystal(5, 0.16, 0.48, cTop, { e: 0.36 }).pop();
});
/* a snowflake of ice: six arms with two pairs of twigs each round a six-sided heart — flat, in the x-y plane, facing +z */
mk79('flake949', b => {
  const col = [0.9, 0.97, 1], D = 0.03, e = 0.5;
  b.push().rx(Math.PI / 2).t(0, -D / 2, 0).cyl(6, 0.11, 0.11, D, col, { cap0: true, cap1: true, e }).pop();   /* (the heart: a cylinder on y, laid in x-y) */
  for (let k = 0; k < 6; k++) {
    b.push().rz(k * Math.PI / 3);
    b.push().t(0, 0.08, 0).box(0.045, 0.44, D, col, { e }).pop();   /* the arm */
    for (const [at, L] of [[0.25, 0.17], [0.4, 0.11]]) for (const sg of [-1, 1]) b.push().t(0, at, 0).rz(sg * 0.95).box(0.034, L, D, col, { e }).pop();   /* its twigs */
    b.pop();
  }
});

/* ---------- the charge: a giant crystal grows over your head ---------- */
const _gm87 = { x: 0, y: 0, z: 0 }, _cr949 = { x: 0, y: 0, z: 0 };
function iceChg87(m) { return m.state === 'alive' && m.chg > 0 && m.chgSlot === 'basic' && m.load && m.load.basic === 'iceShard' && !!m.tip && !m.isMon; }
function crystalFrom949(m, o) {   /* where it grows and leaves from: over your head, a little ahead of it — under a roof too low for it, your weapon's tip */
  const fx = Math.sin(m.yaw), fz = Math.cos(m.yaw);
  o.x = m.pos.x + fx * 0.35; o.y = m.pos.y + 3.0; o.z = m.pos.z + fz * 0.35;
  if (pointBlocked(m.pos.x, m.pos.y + 2.3, m.pos.z) || pointBlocked(o.x, o.y + 0.5, o.z)) castOrigin(m, o);
  return o;
}
function cryS949(c) { return 0.5 + 1.7 * Math.pow(clamp(c === undefined ? 0.6 : c, 0, 1), 0.85); }   /* its length (m): half a metre, 2.2 m full */
function cryDir949(m) { const dy = clamp((m.aimDy15 || 0) - 0.18, -0.8, 0.6), c = Math.sqrt(1 - dy * dy); return [Math.sin(m.yaw) * c, dy, Math.cos(m.yaw) * c]; }   /* (where it points: where you aim, a little down from over your head) */

/* ---------- the solid shapes: the crystal, the snowflakes, the flying ice ---------- */
SOLID15.push(far => {
  if (!G.mages) return;
  for (const m of G.mages) {
    if (m.isMon || m.state !== 'alive' || m.dist > 90) continue;
    if (iceChg87(m) && m.dist < 80) {
      const P = crystalFrom949(m, _gm87), c = clamp(m.chg, 0, 1), D = cryDir949(m);
      instDir15('cryst949', P.x, P.y, P.z, cryS949(c), D[0], D[1], D[2], c >= 1 ? 0.3 : G.time * 0.9, ICE87C.chg, 0.25 + 0.2 * c);   /* (full: it holds still) */
    }
    const C = m.ice87; if (!C) continue;
    const rg = iceRegen87(m, C.st); let first = -1; for (let i = 0; i < C.n; i++) if (!C.c[i].up) { first = i; break; }
    for (let i = 0; i < C.n; i++) {
      const q = C.c[i]; let k = 1;
      if (!q.up) { const g = i === first && C.nx > 0 ? 1 - (C.nx - G.time) / rg : 0; if (g <= 0.05) continue; k = 0.25 + 0.5 * clamp(g, 0, 1); }   /* (growing back) */
      if (q.up) k = 0.6 + 0.4 * wardFull9411(q);   /* (a snowflake shrinks as its store is spent) */
      const P = crystalAt87(m, C, i, _ic87), ox = P.x - m.pos.x, oz = P.z - m.pos.z, hot = q.up ? wardFlare9411(q) : 0, isW = bookOf38(m) === 'water';
      qYPR15(Math.atan2(ox, oz), isW ? 0.25 * Math.sin(G.time * 2.2 + i) : 0.12 * Math.sin(G.time * 1.7 + i), isW ? 0 : G.time * 0.7 + i * 1.1, Q15);
      inst15(isW ? 'drop79' : 'flake949', P.x, P.y, P.z, (isW ? 0.42 : 0.62) * k, Q15, isW ? 0.36 : ICE87C.fl[0], isW ? 0.74 : ICE87C.fl[1], 1, q.up ? 0.4 + 0.6 * hot : 0.15);
    }
  }
});
PK.icicle.draw = function (p, x, y, z, a) {   /* round the flying crystal: a cold glow, misty frost wake & glint */
  const l = hyp3(p.vx, p.vy, p.vz) || 1, ux = p.vx / l, uy = p.vy / l, uz = p.vz / l, k = cryS949(p.c87) / 2.2;
  ori18(x, y, z, x - ux * 1.9 * k, y - uy * 1.9 * k, z - uz * 1.9 * k, 0.32 * k, 0.64, 0.88, 1, 0.34 * a, false, 18.2);
  sprite0(x - ux * 0.5 * k, y - uy * 0.5 * k, z - uz * 0.5 * k, 0.68 * k, 0.78, 0.92, 1, 0.28 * a, true, sh18(7, p.t * 0.5));
  sprite(x, y, z, 1.05 * k, 0.45, 0.74, 1, 0.24 * a);
  if (FXR18() < 0.5) sprite(x + fxr83(-0.25, 0.25) * k, y + fxr83(-0.25, 0.25) * k, z + fxr83(-0.25, 0.25) * k, 0.26, 1, 1, 1, 0.75 * a, false, 5);
};
PK.icicle.solid = function (p) { instDir15('cryst949', p.x, p.y, p.z, cryS949(p.c87), p.vx, p.vy, p.vz, G.time * 2 + p.t * 3, ICE87C.cry, 0.45); };   /* the charged Icicle: the giant crystal, point first */
PK.spike87.solid = function (p) { instDir15('icicle79', p.x, p.y, p.z, 0.75, p.vx, p.vy, p.vz, p.t * 8, ICE87C.cry, 0.4); };   /* a flying spike: an icicle (a long diamond) */

/* ---------- glints and frost (drawn with the mage) ---------- */
DRAWM66.push(m => {
  if (m.isMon) return;
  if (iceChg87(m) && m.dist < 50) {   /* frost drifting in to the crystal as it grows; full, a still glint at its tip */
    const P = crystalFrom949(m, _gm87), c = clamp(m.chg, 0, 1), L = cryS949(c), D = cryDir949(m);
    for (let i = 0; i < 9; i++) {
      const ph = (G.time * 0.8 + i / 9) % 1, r = (0.6 + 0.8 * L) * (1 - ph) + 0.1, an = i * 2.4 + G.time * 2.2 + ph * 3, el = Math.sin(i * 1.3 + ph * 2) * 0.6;
      sprite(P.x + Math.cos(an) * r, P.y + el * r * 0.6, P.z + Math.sin(an) * r, 0.12 + 0.06 * (1 - ph), 0.78, 0.93, 1, (0.35 + 0.5 * c) * Math.min(1, ph * 4), false, sh18(8, i * 0.13));
    }
    sprite(P.x, P.y, P.z, 0.7 * L, 0.5, 0.78, 1, 0.16 + 0.16 * c);   /* (a cold light round it) */
    if (c >= 1) sprite(P.x + D[0] * L * 0.6, P.y + D[1] * L * 0.6, P.z + D[2] * L * 0.6, 0.45, 0.92, 0.98, 1, 0.75, false, 5);   /* (full: a glint at its tip) */
  }
  const C = m.ice87; if (!C || m.state !== 'alive' || m.dist > 70) return;
  for (let i = 0; i < C.n; i++) {
    if (!C.c[i].up) continue;
    const P = crystalAt87(m, C, i, _ic87), tw = Math.sin(G.time * 2.3 + i * 2.1), hot = wardFlare9411(C.c[i]);
    sprite(P.x, P.y, P.z, 0.42 * (0.6 + 0.4 * wardFull9411(C.c[i])) + 0.3 * hot, 0.5 + 0.5 * hot, 0.78 + 0.22 * hot, 1, 0.14 + 0.4 * hot);
    if (tw > 0.9) sprite(P.x, P.y + 0.06, P.z, 0.3 + (tw - 0.9) * 3, 1, 1, 1, 0.7, false, 5);   /* (a glint now and then) */
  }
});

/* ---------- the crystal's snow on the ground (iceBurst949): it splashes out in a quarter of a second, lies, and melts ---------- */
DRAW66.snow949 = (E) => {
  if (E.dead || !see66(E.x, E.z, 120)) return;
  const k = clamp(E.t / 0.22, 0, 1), f = Math.min(1, (E.life - E.t) / 0.8); if (!(f > 0)) return;
  snowCover949(E, E.x, E.y, E.z, E.R * (0.35 + 0.65 * (1 - (1 - k) * (1 - k))), 0.97 * f, 'h', E.sd);
};

/* ---------- black ice on the ground ---------- */
/* a shape lying on the ground, following the ground's shape (a grid of small pieces, as shadow87; its heights kept on it) */
function iceQuad87(E, x, y, z, R, r, g, b, a, sh, add, key) {
  const n = R > 3 ? 4 : 3, st = 2 * R / n, F = add ? FXA : FXB; let o = add ? fxAn : fxBn;
  if (a < 0.01 || o + 60 * n * n > F.length) return;
  const H = E[key] || (E[key] = (() => { const h = new Float32Array((n + 1) * (n + 1)); for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const px = x - R + i * st, pz = z - R + j * st; h[j * (n + 1) + i] = Math.max(groundAt(px, pz, y + 2), terrainH(px, pz)) + 0.06; } return h; })());
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const xa = x - R + i * st, za = z - R + j * st, xb = xa + st, zb = za + st, ua = (xa - x) / R, ub = (xb - x) / R, va = (za - z) / R, vb = (zb - z) / R;
    const ya = H[j * (n + 1) + i], yb = H[j * (n + 1) + i + 1], yc = H[(j + 1) * (n + 1) + i + 1], yd = H[(j + 1) * (n + 1) + i];
    fxV(F, o, xa, ya, za, r, g, b, a, ua, va, sh); fxV(F, o + 10, xb, yb, za, r, g, b, a, ub, va, sh); fxV(F, o + 20, xb, yc, zb, r, g, b, a, ub, vb, sh);
    fxV(F, o + 30, xa, ya, za, r, g, b, a, ua, va, sh); fxV(F, o + 40, xb, yc, zb, r, g, b, a, ub, vb, sh); fxV(F, o + 50, xa, yd, zb, r, g, b, a, ua, vb, sh); o += 60;
  }
  if (add) fxAn = o; else fxBn = o;
}
DRAW66.ice87 = (E) => {
  if (E.dead || hyp(E.x - cam.x, E.z - cam.z) > 110) return;
  const f = Math.min(1, E.t / 0.25, (E.life - E.t) / 0.6), R = E.R;
  if (!(f > 0)) return;
  iceQuad87(E, E.x, E.y, E.z, R * 1.05, 0.3, 0.5, 0.78, 0.58 * f, sh18(16, E.sd), false, 'h0');   /* (dark glassy ice, uneven) */
  const ox = Math.cos(E.sd * 13) * R * 0.28, oz = Math.sin(E.sd * 13) * R * 0.28;
  iceQuad87(E, E.x + ox, E.y, E.z + oz, R * 0.62, 0.58, 0.78, 0.96, 0.24 * f, sh18(16, (E.sd + 0.41) % 0.95), true, 'h1');   /* (uneven crystalline sheen, no round circle) */
  for (let i = 0; i < 2; i++) {   /* a glint or two, now and then */
    const tw = Math.sin(G.time * 1.9 + E.sd * 40 + i * 2.6); if (tw < 0.75) continue;
    const a = E.sd * 20 + i * 2.4, r = R * (0.3 + 0.35 * i), x = E.x + Math.cos(a) * r, z = E.z + Math.sin(a) * r;
    sprite(x, E.y + 0.14, z, 0.3 + (tw - 0.75) * 1.6, 1, 1, 1, 0.75 * f, false, 5);
  }
  if (!G.paused && FXR18() < 0.16 * f) { const a = fxr83(0, TAU), r = Math.sqrt(FXR18()) * R * 0.88; vp18(E.x + Math.cos(a) * r, E.y + 0.14, E.z + Math.sin(a) * r, fxr83(-0.35, 0.35), fxr83(0.25, 0.55), fxr83(-0.35, 0.35), 0.72, 0.28, 0.62, [0.45, 0.74, 1], C18.mistEnd, 0.26 * f, -0.15, 0.8, 7, true, 0, PF_CURL); }
};
/* ---------- your right-click button: one snowflake each (drawBottom) — lit while it is there, filling up as it grows back ---------- */
function iceTile87(p, x, y, S) {
  const C = p.ice87; if (!C || !p.load || p.load.combo !== 'p6frost') return false;
  const cx = x + S / 2, cy = y + S / 2 + 2, rg = iceRegen87(p, C.st);
  hx.save();
  hx.lineWidth = 1.2; hx.strokeStyle = 'rgba(180,225,255,0.35)'; hx.beginPath(); hx.arc(cx, cy, S * 0.15, 0, TAU); hx.stroke();   /* (your bubble) */
  hx.fillStyle = 'rgba(190,230,255,0.5)'; hx.beginPath(); hx.arc(cx, cy, S * 0.055, 0, TAU); hx.fill();
  let first = -1; for (let i = 0; i < C.n; i++) if (!C.c[i].up) { first = i; break; }
  for (let i = 0; i < C.n; i++) {
    const c = C.c[i], a = -Math.PI / 4 + (C.n > 1 ? i / (C.n - 1) : 0) * (Math.PI * 0.75 + 1.05), px = cx + Math.cos(a) * S * 0.3, py = cy + Math.sin(a) * S * 0.27, R = S * 0.1;   /* (round the right and the foot: the key's label sits top left) */
    const flake = (col, w) => { hx.strokeStyle = col; hx.lineWidth = w; hx.lineCap = 'round'; hx.beginPath();
      for (let j = 0; j < 6; j++) { const b = j * Math.PI / 3 + 0.26, cb = Math.cos(b), sb = Math.sin(b); hx.moveTo(px, py); hx.lineTo(px + cb * R, py + sb * R);
        const tx = px + cb * R * 0.55, ty = py + sb * R * 0.55; for (const d of [-1, 1]) { hx.moveTo(tx, ty); hx.lineTo(tx + Math.cos(b + d) * R * 0.32, ty + Math.sin(b + d) * R * 0.32); } }
      hx.stroke(); };
    if (c.up) { const f = wardFull9411(c); hx.globalAlpha = 0.45 + 0.55 * f; flake('rgba(60,140,220,0.85)', 3.2); flake('#f2fbff', 1.6); hx.globalAlpha = 1; }   /* (as full as its store) */
    else {
      flake('rgba(120,170,220,0.45)', 1.6);
      const k = i === first && C.nx > 0 ? clamp(1 - (C.nx - G.time) / rg, 0, 1) : 0;
      if (k > 0) { hx.save(); hx.beginPath(); hx.rect(px - R - 2, py + R + 1 - (2 * R + 2) * k, 2 * R + 4, (2 * R + 2) * k); hx.clip(); flake('rgba(170,220,255,0.9)', 1.6); hx.restore(); }
    }
  }
  hx.restore();
  return true;
}
//# sourceURL=game/7-elements/1750_v87_ice.js

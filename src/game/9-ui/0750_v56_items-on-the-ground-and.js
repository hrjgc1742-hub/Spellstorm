/* ===== 0750_v56_items-on-the-ground-and.js · 9 UI, Screens & Sound ===== */ 'use strict';
/* ===== Items on the ground, and the Wardrobe (the menu's pane) ===== */

/* ---------- items on the ground ---------- */
const LOOT56 = {}, TM56 = M4.create();
function inflate56(f, w) { const g = f.slice(); for (let k = 0; k < g.length; k += 11) { g[k] += g[k + 3] * w; g[k + 1] += g[k + 4] * w; g[k + 2] += g[k + 5] * w; } const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, g, gl.STATIC_DRAW); return { buf, count: g.length / 11 }; }
function relicMesh56(rk) {
  const b = new MB(() => 0.5), gold = [0.95, 0.78, 0.35], col = RING95.col[rk] || RING95.col.mana, R = 0.2, P = [];
  for (let i = 0; i <= 24; i++) { const a = i / 24 * TAU; P.push([0, -0.12 + Math.cos(a) * R, Math.sin(a) * R, 0.034]); }
  b.tube(P, gold, { seg: 8 });   /* (in the y-z plane: one steady frame all the way round) */
  b.push().t(0, -0.12 + R + 0.02, 0).cyl(6, 0.05, 0.06, 0.04, gold).pop();   /* the setting */
  b.push().t(0, -0.12 + R + 0.06, 0).cyl(6, 0.075, 0, 0.1, col, { e: 0.85 }).pop(); b.push().t(0, -0.12 + R + 0.06, 0).rx(Math.PI).cyl(6, 0.075, 0, 0.05, scl(col, 0.8), { e: 0.6 }).pop();
  b.push().t(0.03, -0.12 + R + 0.1, 0.03).sphere(0.018, [1, 1, 1], { e: 0.9, lat: 3, lon: 5 }).pop();
  return b;
}
function scrollMesh56(el) {   /* a rolled scroll on its side: parchment, two wooden rod ends, a ribbon and a seal in its element */
  const b = new MB(() => 0.5), page = [0.95, 0.9, 0.74], wood = [0.45, 0.28, 0.14], ec = ELEM[el].col;
  b.tube([[-0.36, 0, 0, 0.11], [0.36, 0, 0, 0.11]], (i, j) => scl(page, 0.92 + 0.08 * Math.sin(j)), { seg: 12 });
  for (const sx of [-1, 1]) { b.push().t(sx * 0.36, 0, 0).rz(-sx * Math.PI / 2).cyl(8, 0.05, 0.05, 0.08, wood).pop(); b.push().t(sx * 0.46, 0, 0).sphere(0.06, wood, { lat: 3, lon: 6 }).pop(); }
  b.tube([[-0.035, 0, 0, 0.116], [0.035, 0, 0, 0.116]], scl(ec, 0.8), { seg: 12 });
  b.push().t(0, 0.02, 0.12).s(1, 1, 0.45).sphere(0.07, scl(ec, 0.7), { lat: 3, lon: 8 }).pop();
  b.push().t(0, 0.02, 0.155).s(1, 1, 0.4); motif56(b, el, 0.045, mixc(ec, [1, 1, 1], 0.4), 0.9); b.pop();
  return b;
}
function lootPiece56(L) {   /* [key, builder] — a piece as it would look on you */
  const c = (G.player && G.player.col) || {};
  if (L.kind === 'book') return ['b|' + L.el, () => scrollMesh56(L.el)];
  if (L.kind === 'tome') return ['t|' + L.el, () => tomeMesh66(L.el)];   /* a Path Tome */
  if (L.kind === 'item') return ['i|' + L.ik, () => itemMesh25(L.ik)];   /* a belt item (0395) */
  switch (L.slot) {
    case 'hat': return ['h|' + (c.hatD ? c.hatD.id : ''), () => hatMesh56(c.hatD || null, c.hat || [0.14, 0.2, 0.62])];
    case 'cape': return ['c|' + (c.capeD ? c.capeD.id : ''), () => cloakMesh56(c.capeD || null, c.cape || [0.8, 0.1, 0.14])];
    case 'boots': return ['s|' + (c.shoeD ? c.shoeD.id : ''), () => shoesMesh56(c.shoeD || null)];
    default: return ['r|' + L.rk, () => relicMesh56(L.rk)];
  }
}
function lootMesh56(L) {
  const [key, mk] = lootPiece56(L); let M = LOOT56[key]; if (M) return M;
  M = mk().build(1); const f = M.cpu; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z0 = 1e9, z1 = -1e9;
  for (let k = 0; k < f.length; k += 11) { x0 = Math.min(x0, f[k]); x1 = Math.max(x1, f[k]); y0 = Math.min(y0, f[k + 1]); y1 = Math.max(y1, f[k + 1]); z0 = Math.min(z0, f[k + 2]); z1 = Math.max(z1, f[k + 2]); }
  M.c = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2]; M.out = inflate56(f, 0.024);   /* (a thin rim — enough to spot, not a halo) */
  M.k = 1.25;   /* (small pieces a little bigger on the ground, so they read from afar) */
  if (key[0] === 'c') { M.k = 0.85; M.ky = 0.5; }   /* a dropped cloak floats folded — half its height, a little smaller. */
  return (LOOT56[key] = M);
}
function lootCol56(L) { return L.kind === 'item' ? ITEM25[L.ik].col : L.kind === 'tome' ? ELEM[L.el].col : TIER16[L.tier || 1].col; }
function drawLoot56(u) {
  const pulse = 0.8 + 0.2 * Math.sin(G.time * 3.2);
  for (const L of G.loot) {
    if (!L.alive || (L.kind !== 'gear' && L.kind !== 'tome' && L.kind !== 'item')) continue;   /* (a scroll is drawn as a floating open parchment: drawScrolls70) */
    const dx = L.x - cam.x, dz = L.z - cam.z; if (dx * dx + dz * dz > 16900) continue;
    if (dx * dx + dz * dz > 25 && typeof inFrust99 === 'function' && !inFrust99(L.x, L.y + 1.0, L.z, 2.5)) continue;
    const M = lootMesh56(L), col = lootCol56(L);
    drawPiece56(u, M, L.x, L.y + 1.05 + Math.sin(G.time * 2 + L.ph) * 0.14, L.z, G.time * 1.2 + L.ph, M.k, [col[0] * pulse, col[1] * pulse, col[2] * pulse]);
  }
  drawGifts25(u);   /* presents, and the Yule Thief's gift bombs (0795) */
  drawItems25(u);   /* the belt's throws in the air, totems, a draught in the hand (0395) */
}
/* one piece: (x, y, z) its middle, turned r, scale k; rim: the glow round its edge (null: none) */
function drawPiece56(u, M, x, y, z, r, k, rim) {
  M4.ident(TM56); M4.translate(TM56, x, y, z); M4.rotY(TM56, r); M4.scale(TM56, k, k * (M.ky || 1), k); M4.translate(TM56, -M.c[0], -M.c[1], -M.c[2]);
  gl.uniformMatrix4fv(u.uModel, false, TM56);
  if (rim) { gl.uniform3f(u.uTint, 0, 0, 0); gl.uniform3f(u.uEmit, rim[0], rim[1], rim[2]); gl.depthMask(false); drawMesh(M.out); gl.depthMask(true); }   /* the rim: the item's rarity glows round its edge */
  gl.uniform3f(u.uTint, 1, 1, 1); gl.uniform3f(u.uEmit, 0, 0, 0); drawMesh(M);                                                                             /* the item */
}

/* ---------- the Wardrobe (v2): the sets in the menu's pane, worn by your mage on the skyship's deck (the camera comes close: menuCam) ---------- */
function wardOpen56() { /* character creation disabled */ }
function wardClose56() { if (!WARD56.open) return; WARD56.open = false; uiTipHide(); }
/* your mage wears what you picked (a new outfit: its meshes made again) */
function restyle56(m) {
  m = m || G.player; if (!m || !m.isPlayer) return;
  const pc = mageColors(0, true), g = m.gear16 || {}; const tl = MENU57.p === 'tail' ? 3 : 0; pc.orb = m.col.orb; pc.hatT = g.hat || tl; pc.bootT = g.boots || tl; pc.relicT = g.relic || 0; m.col = pc;   /* (in the Tailor: the hat and boots you cut, as on the Wardrobe's cards) */
  const all = buildMageMeshes(pc); for (const k of ['body', 'head', 'arm', 'leg', 'shin', 'bodyC', 'headC']) { freeMesh(m.mesh[k]); m.mesh[k] = all[k]; } freeMesh(all.staff);
  m.wpnObj = null; equipWeapon11(m);
  off65(m);   /* (the moving skirt is made again from the new outfit) */
}
function setupWard56() {
  load56();
  /* Wardrobe UI disabled for now; default outfit loads via load56() */
}

/* ---------- hold what you pick: a wand, a staff or an orb ---------- */
const TIP81 = [-0.24, 0.02, 0.39], VO81_T = 0.12;
function tip81(m, o) {   /* the staff's tip point for a wand or orb holder (o: castOriginBase's point); false if it's in a wall */
  const c = Math.cos(m.yaw), s = Math.sin(m.yaw), X = o.x + s * TIP81[0] + c * TIP81[1], Y = o.y + TIP81[2], Z = o.z + c * TIP81[0] - s * TIP81[1];
  if (pointBlocked(X, Y, Z)) return false;
  o.x = X; o.y = Y; o.z = Z; return true;
}
function vo81(p, m) {   /* a new bolt of a wand or orb holder: drawn from the held tip (a staff's too — castOrigin) */
  if (!(m.look66 || m.wpn) || !m.tip || m.state !== 'alive') return;
  const dx = m.tip.x - p.x, dy = m.tip.y - p.y, dz = m.tip.z - p.z; if (dx * dx + dy * dy + dz * dz < 2.5) p.vo81 = [dx, dy, dz];
}
const VIS81 = [];
function vis81(on) {   /* move the bolts with a drawn offset to where they are drawn (on), and back exactly (off) */
  if (on) {
    VIS81.length = 0;
    for (const p of G.proj) { const v = p.vo81; if (!v) continue; const k0 = 1 - p.t / VO81_T; if (k0 <= 0) { p.vo81 = null; continue; } const k = k0 * k0 * (3 - 2 * k0);
      VIS81.push(p, p.x, p.y, p.z); p.x += v[0] * k; p.y += v[1] * k; p.z += v[2] * k; }
  } else { for (let i = 0; i < VIS81.length; i += 4) { const p = VIS81[i]; p.x = VIS81[i + 1]; p.y = VIS81[i + 2]; p.z = VIS81[i + 3]; } VIS81.length = 0; }
}
function trail81(p, f) {   /* a bolt's trail is drawn from where the bolt is drawn */
  const v = p.vo81; if (!v) { f(); return; }
  const k0 = 1 - p.t / VO81_T; if (k0 <= 0) { p.vo81 = null; f(); return; } const k = k0 * k0 * (3 - 2 * k0), x = p.x, y = p.y, z = p.z;
  p.x += v[0] * k; p.y += v[1] * k; p.z += v[2] * k; try { f(); } finally { p.x = x; p.y = y; p.z = z; }
}
//# sourceURL=game/9-ui/0750_v56_items-on-the-ground-and.js

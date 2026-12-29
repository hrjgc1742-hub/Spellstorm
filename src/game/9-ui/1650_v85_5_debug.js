/* ===== 1650_v85_5_debug.js · 9 UI, Screens & Sound ===== */ 'use strict';
/* ===== The character view (F7) (Rodzell's spec: "an optional character debug mode") ===== */
addEventListener('keydown', e => { if (e.code === 'F7') { G.dbg855 = !G.dbg855; e.preventDefault(); if (G.dbg855) use862('f7'); } });   /* (counted when it opens: gameplay data) */
const _d855 = { x: 0, y: 0, z: 0 }, _e855 = { x: 0, y: 0, z: 0 };
function dbgMages855() {
  const f = focusMage(), L = [];
  for (const m of G.mages) if (!m.isMon && m.P && m.P.body && (m.state === 'alive' || m.state === 'drop') && (m === f || m.dist < 30)) L.push(m);
  L.sort((a, b) => (a === f ? -1 : b === f ? 1 : a.dist - b.dist)); return L.slice(0, 6);
}
function drawDbg855() {
  if (!G.dbg855) return;
  for (const m of dbgMages855()) {
    const P = m.P, B = P.body, w = 0.018 + 0.0015 * m.dist, at = (M, x, y, z, o) => xf(M, x, y, z, o);
    const ln = (ax, ay, az, bx, by, bz, r, g, b) => beam(ax, ay, az, bx, by, bz, w, r, g, b, 1);
    const bone = (M0, a, M1, b2, r, g, bl) => { at(M0, a[0], a[1], a[2], _d855); at(M1, b2[0], b2[1], b2[2], _e855); ln(_d855.x, _d855.y, _d855.z, _e855.x, _e855.y, _e855.z, r, g, bl); };
    /* the skeleton */
    bone(B, [0, 0.9, 0], B, [0, 1.36, 0], 1, 1, 1); bone(B, [0, 1.36, 0], P.head, [0, 0.3, 0], 1, 1, 1); bone(B, [SHO74, 1.36, 0], B, [-SHO74, 1.36, 0], 1, 1, 1); bone(B, [HIP74, 0.9, 0], B, [-HIP74, 0.9, 0], 1, 1, 1);
    for (const [U, Fo, h] of [[P.armL, P.foreL, m.handL], [P.armR, P.foreR, m.handR]]) { bone(U, [0, 0, 0], U, [0, -ELB15, 0], 1, 0.85, 0.3); bone(Fo, [0, -ELB15, 0], Fo, [0, -0.66, 0.02], 1, 0.85, 0.3); sprite(h.x, h.y, h.z, 0.07, 1, 0.9, 0.2, 1); }
    if (P.legL) for (const [T, S] of [[P.legL, P.shinL], [P.legR, P.shinR]]) { bone(T, [0, 0, 0], T, [0, -KNEE59, 0], 0.5, 0.9, 1); bone(S, [0, 0, 0], S, [0, -0.4, 0], 0.5, 0.9, 1); at(T, 0, -KNEE59, 0, _d855); sprite(_d855.x, _d855.y, _d855.z, 0.06, 0.5, 0.9, 1, 1); }
    /* the outline (body proxies): rings at the hem, the belt, the chest */
    const F = m.col ? body855(m.col) : null;
    if (F) for (const y of [Math.max(F.hem + 0.04, 0.05), 0.6, 0.84, 1.15, 1.32]) {
      if (y < F.hem) continue; const i = Math.round(y * 100), rx = F.rx[i], rz = F.rz[i], M = y < SKP855 ? null : B; let px = 0, py = 0, pz = 0;
      for (let k = 0; k <= 20; k++) { const a = k / 20 * TAU; if (F.open && y < 0.82 && Math.abs(angWrap(a - FRONT58)) < F.open) { px = null; continue; }
        const lx = Math.cos(a) * rx, lz = Math.sin(a) * rz; if (M) at(M, lx, y, lz, _d855); else { const j = Math.floor((a + TAU) % TAU / (Math.PI / 2)) % 4; at(P[SKK855[j]] || B, lx, y, lz, _d855); }
        if (k && px !== null) ln(px, py, pz, _d855.x, _d855.y, _d855.z, 0.3, 1, 0.55); px = _d855.x; py = _d855.y; pz = _d855.z; }
    }
    /* the skirt's panels: from the belt to the hem in each one's direction, yellow as it is pushed */
    if (m.sk855 && F) for (let j = 0; j < 4; j++) { const a = SKA855[j], k = clamp(m.sk855[j] / 0.6, 0, 1); bone(P[SKK855[j]] || B, [Math.cos(a) * F.rx[84], SKP855, Math.sin(a) * F.rz[84]], P[SKK855[j]] || B, [Math.cos(a) * F.rx[Math.round(Math.max(F.hem, 0.02) * 100)], Math.max(F.hem, 0.02), Math.sin(a) * F.rz[Math.round(Math.max(F.hem, 0.02) * 100)]], 0.4 + 0.6 * k, 1 - 0.3 * k, 0.4 * (1 - k)); }
    /* the weapon: its axis, its head's measured shape, its tip */
    if (!m.hideWpn15 && P.staff) {
      const look = m.look66 || m.wpn;
      if (look === 'staff') { bone(P.staff, [0, -0.74, 0], P.staff, [0, 1.17, 0], 0.3, 0.95, 1); const Sh = shape855(m.mesh && m.mesh.staff); if (Sh) for (const q of Sh.pts) { at(P.staff, q[0], q[1], q[2], _d855); sprite(_d855.x, _d855.y, _d855.z, 0.035, 0.3, 0.95, 1, 1); } }
      if (m.tip) sprite(m.tip.x, m.tip.y, m.tip.z, 0.09, 0.3, 0.95, 1, 1);
      if (look === 'staff' && m.an855 && m.an855.grip > 0.05) sprite(m.handL.x, m.handL.y, m.handL.z, 0.1, 1, 0.55, 0.15, 1);
    }
    /* the cloak: its points and threads */
    if (m.cape83 && m.cape && m.cape.init) for (const Pc of m.cape.pcs) { const p = Pc.p, n = Pc.n;
      for (let q = 0; q < p.length / 3; q++) { const i = q % n, k = q * 3; if (i < n - 1) ln(p[k], p[k + 1], p[k + 2], p[k + 3], p[k + 4], p[k + 5], 0.85, 0.7, 1); if (q + n < p.length / 3) ln(p[k], p[k + 1], p[k + 2], p[k + n * 3], p[k + n * 3 + 1], p[k + n * 3 + 2], 0.85, 0.7, 1); } }
    /* anything inside the body: the hands and elbows, the staff's points */
    if (F) { const red = (x, y, z, r) => { locSk855(m, x, y, z, _e855); if (inBody855(F, _e855.x, _e855.y, _e855.z, r) > 0.01) sprite(x, y, z, 0.12, 1, 0.15, 0.1, 1); };
      for (const Fo of [P.foreL, P.foreR]) for (const y of [-ELB15, -0.48, -0.62]) { at(Fo, 0, y, 0, _d855); red(_d855.x, _d855.y, _d855.z, 0.04); }
      if ((m.look66 || m.wpn) === 'staff' && P.staff) for (const y of STP855) { at(P.staff, 0, y, 0, _d855); red(_d855.x, _d855.y, _d855.z, 0.03); } }
  }
}
function hudChars855() {   /* (drawHUD) */
  if (G.dbg855 && (inGame() || G.state === 'menu')) {
    const m = dbgMages855()[0];
    if (m) { const W = worn855(m.col, m.look66 || m.wpn), a = m.act855, N = m.an855 || {}, E = (m.ev855 || []).slice(-4).map(e => e[1] + (e[2] ? ':' + e[2] : '')).join(' · '), X = m.fix855 || {}, C = (m.col && m.col.fit855) || [];
      txt(`Characters (F7) · ${W.map(g => LAYER855[g.layer] + ' ' + g.id).join(' | ')}`, 14, 40, 12, '#b9e6ff', 'left', 900);
      txt(`action ${a ? a.kind + ' (' + a.move + ')' : '—'} · ${E || 'no events'} · grip ${(N.grip || 0).toFixed(2)} plant ${(N.plant || 0).toFixed(2)} carry ${(N.slant || 0).toFixed(2)} · fixed: arms ${X.arm || 0}, orb ${X.orb || 0}, staff ${X.staff || 0}`, 14, 56, 12, '#ffe6a0', 'left', 900);
      txt(C.length ? C.map(q => (q.e === 1 ? '✗ ' : q.e === 2 ? '! ' : '· ') + q.t).join('   ') : 'outfit: no conflicts', 14, 72, 12, C.some(q => q.e === 1) ? '#ff9a8a' : '#9dffb5', 'left', 900); } }
}
//# sourceURL=game/9-ui/1650_v85_5_debug.js

/* ===== 0770_v59_pieces-that-fit-together.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Pieces that fit together ===== */
function hsv59(c) { const r = c[0], g = c[1], b = c[2], M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m; let h = 0; if (d > 1e-6) h = M === r ? ((g - b) / d) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return [(h * 60 + 360) % 360, M > 0 ? d / M : 0, M]; }
function rgb59(h, s, v) { const c = v * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = v - c, k = Math.floor(h / 60) % 6, R = [[c, x, 0], [x, c, 0], [0, c, x], [0, x, c], [x, 0, c], [c, 0, x]][k]; return [R[0] + m, R[1] + m, R[2] + m]; }
/* a colour brought toward the outfit's depth: hue kept, saturation and brightness pulled toward the robe's */
function tone59(col, ref, k) { const a = hsv59(col), b = hsv59(ref); return rgb59(a[0], clamp(a[1] + (b[1] - a[1]) * 0.55 * k, 0, 1), clamp(a[2] + (b[2] - a[2]) * 0.45 * k, 0.05, 1)); }
const FIT59 = { on: true };   /* on for you and your rivals (no longer a choice; an old save's "off" is let go) */
function fitOn59(c) { return c && (!c.player59 || FIT59.on); }
/* a design as worn in this outfit (cached on the outfit) */
function fit59(d, c) {
  if (!d || !c || !c.robe || !fitOn59(c)) return d;
  const L = c._fl59; if (L && L[0] === d && L[1] === c.robe && L[2] === c.trim) return L[3];   /* (asked every frame by the cloak: the last answer first) */
  const key = d.id + '|' + c.robe.join() + '|' + (c.trim || []).join(); c._fit59 = c._fit59 || {};
  if (c._fit59[key]) { c._fl59 = [d, c.robe, c.trim, c._fit59[key]]; return c._fit59[key]; }
  const metal = c.trim || d.pal.metal, same = c.robeD && c.robeD.el === d.el;
  const f = Object.assign({}, d, { cloth: same ? d.cloth : tone59(d.cloth, c.robe, 1), pal: Object.assign({}, d.pal, { metal, acc: same ? d.pal.acc : tone59(d.pal.acc, mixc(c.trim || d.pal.acc, c.robe, 0.5), 0.45), dark: same ? d.pal.dark : tone59(d.pal.dark, scl(c.robe, 0.5), 0.6) }) });
  c._fl59 = [d, c.robe, c.trim, f]; return (c._fit59[key] = f);
}
function hood59(c) { return !!(c.hatT ? c.hatD && c.hatD.style === 'hood' : cowl90(c)); }   /* (a costume's hat not found yet: its cowl is up) */
/* where a cloak hangs on this outfit */
function capeFit59(m) {
  const c = m.col || {}, k = kind58(c), key = k + (hood59(c) ? 'H' : '');
  let F = m._cf59;
  if (!F || F.key !== key) {
    const P = prof58(c), back = { royal: 0.27, duster: 0.25, habit: 0.25, robe: 0.21 }[k] || 0.18;
    const R = [], D = [];   /* the outfit's outline as an ellipse at each height: R across, R x D front to back (a little outside the cloth) */
    for (let i = 0; i <= 15; i++) {
      const y = i / 10, yy = clamp(y, 0, 1.4);
      let r = R58(P, yy) * BODYK74 + 0.035, d = dep58(yy);   /* (the slimmer figure) */
      if (y > 1.32) { r = 0.2; d = Math.max(1, back / 0.2); }                                   /* the neck, or a hood */
      else { d = Math.max(d, (back + 0.02) / r); const s = shD892(yy); if (s > 0) { const z = r * d; r += s * BODYK74; d = z / r; } }   /* a collar, a stole, a shoulder cape (and the shoulders, as wide at the sides, as deep as before: sh892) */
      R.push(r); D.push(d);
    }
    F = m._cf59 = { key, R, D, pz: hood59(c) ? Math.max(back, 0.27) : back, py: hood59(c) ? 1.39 : 1.43 };
  }
  const body = m.mesh && m.mesh.body;   /* fitted to the robe as made (2000), and its hull (2010) */
  if (body && body.cpu && F.mesh892 !== body) {
    if (!F.R0) { F.R0 = F.R.slice(); F.D0 = F.D.slice(); }
    const mx = new Float32Array(16), mz = new Float32Array(16), cpu = body.cpu;
    for (let k = 0; k < cpu.length; k += 11) { const i = Math.round(cpu[k + 1] * 10); if (i < 9 || i > 15 || cpu[k + 10] === HDB893) continue; const ax = Math.abs(cpu[k]), az = Math.abs(cpu[k + 2]); if (ax > mx[i]) mx[i] = ax; if (az > mz[i]) mz[i] = az; }
    for (let i = 0; i <= 15; i++) { let R = F.R0[i], Z = R * F.D0[i]; if (i >= 9 && i <= 13 && mx[i] > 0) { R = Math.max(R, mx[i] + 0.02); Z = Math.max(Z, mz[i] + 0.02); } F.R[i] = R; F.D[i] = Z / R; }
    F.env892 = env892(cpu, 0); F.hang892 = envHang892(F.env892);
    const head = m.mesh.head; F.hood892 = hood59(m.col || {}) && head && head.cpu ? env892(head.cpu, 1.45) : null;   /* (a hood on the head, lying on the shoulders: the yoke goes under it) */
    F.mesh892 = body; F.fk892 = F.key + '#' + (body.id892 || (body.id892 = ++MESH892));   /* (the cloak's own key: F.key stays v59's, so its cache still holds — measured once per mesh, not every step) */
  }
  if (body && body.cpu && F.mesh893 !== body) { const h = { mesh: m.mesh }; F.hull893 = hull893(h); F.hk893 = h.hk893; F.sf893 = sleeveFit892(m.mesh.arm); F.mesh893 = body; }
  return F;
}
//# sourceURL=game/4-mages/0770_v59_pieces-that-fit-together.js

/* ===== 0045_v83_3_one-detail-system.js · 3 Graphics & Effects ===== */ 'use strict';
/* ===== One detail system: who gets moving cloth, and how much ===== */
const DETAIL83 = { near: 40, far: 46, capeFar: 90, close: 10, max: [4, 8, 12], fine: 120, margin: 0.3, hold: 0.4,
  fx: 0, fz: 1, half: 1, up: false, foc: 600, cloth: [], keep: [] };
function detail83() {
  const D = DETAIL83, W = glc.width || 1, H = glc.height || 1, th = Math.tan(cam.fov / 2), hf = hyp(cam.fx, cam.fz) || 1;
  D.fx = cam.fx / hf; D.fz = cam.fz / hf; D.up = Math.abs(cam.fy) >= 0.8;
  D.half = Math.atan(th * W / H) + 0.15 + D.margin; D.foc = H / 2 / th;
  const f = focusMage(); let built = 0;   /* (D.cloth is made at a cloth step: clothMark83) */
  for (const m of G.mages) {
    const live = (m.state === 'alive' || m.state === 'drop' || m.fall60) && !m.isMon;
    if (!live) { m.vis83 = m.cape83 = false; continue; }
    if (m.dress84 && built < 1) { dress84(m); built++; }   /* (a rival's set, made as it first shows, one a frame to keep spikes down) */
    if (m === f || m.dist < D.close || inView83(m.pos.x, m.pos.z, 2)) m.seen83 = G.time;
    m.vis83 = m.seen83 !== undefined && G.time - m.seen83 <= D.hold && G.time >= m.seen83;
    m.px83 = 1.8 / Math.max(0.5, m.dist) * D.foc;
    m.cape83 = m.vis83 && m.dist < D.capeFar && !!(m.gear16 && m.gear16.cape > 0);
  }
}
/* the view, seen from above (as render's inView), widened by DETAIL83.margin */
function inView83(x, z, r) {
  const D = DETAIL83; if (D.up) return true;
  const dx = x - cam.x, dz = z - cam.z, d = hyp(dx, dz); if (d <= r) return true;
  return Math.acos(clamp((dx * D.fx + dz * D.fz) / d, -1, 1)) <= D.half + Math.asin(Math.min(1, r / d));
}
function clothMax83() { return VISUAL_PROFILE.clothMax; }
/* a skirt or hair grid with its half-columns left out */
function lo83(S, ru, rv, cc, key) {
  if (S[key]) return S[key];
  const nu = ru.length, keep = []; for (let i = 0; i < nu; i++) { const f = ru[i] - Math.floor(ru[i]); if (i === 0 || i === nu - 1 || Math.abs(f - 0.5) > 1e-4) keep.push(i); }
  const nv = rv.length, ru2 = new Float32Array(keep.map(i => ru[i])), cc2 = new Float32Array((keep.length - 1) * (nv - 1) * 4);
  for (let jv = 0; jv < nv - 1; jv++) for (let a = 0; a < keep.length - 1; a++) {
    const q = (jv * (nu - 1) + keep[a]) * 4, q2 = (jv * (keep.length - 1) + a) * 4;
    cc2[q2] = cc[q]; cc2[q2 + 1] = cc[q + 1]; cc2[q2 + 2] = cc[q + 2]; cc2[q2 + 3] = cc[q + 3];
  }
  return (S[key] = { ru: ru2, rv, cc: cc2 });
}
/* who has moving cloth on, and where its body was at the last cloth step (updateCore, after the steps) */
function clothMark83() {
  const L = DETAIL83.cloth; L.length = 0;
  for (const m of G.mages) {
    if (!(m.cape83 || m.cl65on || m.st69on) || !m.P || !m.P.body) continue;
    const b = m.P.body; m.cb83 = m.cb83 || new Float64Array(3); m.cb83[0] = b[12]; m.cb83[1] = b[13]; m.cb83[2] = b[14]; L.push(m);
  }
}
/* draw the cloth where the body is now */
function carry83() {
  const K = DETAIL83.keep; let k = 0;
  const move = (a, dx, dy, dz, n) => { let s = K[k]; if (!s || s.length < n) s = K[k] = new Float32Array(Math.max(n, 64)); s.set(a.subarray(0, n)); k++; for (let i = 0; i < n; i += 3) { a[i] += dx; a[i + 1] += dy; a[i + 2] += dz; } };
  const done = [];
  for (const m of DETAIL83.cloth) {
    if (!m.cb83 || !m.P || !m.P.body) continue;
    const b = m.P.body, dx = b[12] - m.cb83[0], dy = b[13] - m.cb83[1], dz = b[14] - m.cb83[2];
    if ((!dx && !dy && !dz) || dx * dx + dy * dy + dz * dz > 1) continue;
    const arrs = [];
    if (m.cape83 && m.cape && m.cape.init) for (const P of m.cape.pcs) arrs.push(P.p);
    const C = m.cl65; if (m.cl65on && C && C.init) { if (C.bS) arrs.push(C.p); if (C.hS) arrs.push(C.hp); }
    const T = m.st69; if (m.st69on && T && T.init) for (const S of T.S) arrs.push(S.p);
    for (const a of arrs) move(a, dx, dy, dz, a.length);
    if (arrs.length) done.push(arrs);
  }
  if (!done.length) return null;
  return () => { let j = 0; for (const arrs of done) for (const a of arrs) a.set(K[j++].subarray(0, a.length)); };
}
/* the minimap's square: a marker further than its corners is not drawn (the map drew all of the island's, clipped) */
const NEAR83 = () => false;
function mapFar83(v) { return !v ? NEAR83 : (x, z, r) => { const dx = x - v.x, dz = z - v.z, R = v.r + r; return dx * dx + dz * dz > R * R; }; }
//# sourceURL=game/3-graphics/0045_v83_3_one-detail-system.js

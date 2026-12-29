/* ===== 2210_v99_bubble-absorb.js · 6 Spell Engine ===== */ 'use strict';
/* ===== The bubble absorbs ===== */
const ABS99 = { gap: 0.18, sound: 0.12, white: [0.75, 0.9, 1] };
/* the colour of a hit: its spell's element, else its caster's (a monster's: the bubble's own pale blue) */
function hitCol99(key, src) {
  const sp = key && SP[key], el = (sp && sp.el) || (src && !src.isMon && src.load ? bookOf38(src) : null);
  return el && ELEM[el] ? ELEM[el].col : ABS99.white;
}
function bubCol99(t, key, src, amt, whole) {
  if (!t || !(amt > 0)) return;
  const B = bub76(t), c = hitCol99(key, src), k = whole ? 1 : clamp(0.35 + amt / 30, 0.35, 0.85);
  if (G.time - (B.colT99 || -9) < ABS99.gap && B.ab >= k) return;   /* (a stream: once in a while) */
  B.colT99 = G.time; B.hitT = G.time;
  B.cr = c[0]; B.cg = c[1]; B.cb = c[2]; B.ab = k;
}
/* the whole hit was soaked: a small flash where it went in, and the thrum (one at a time: streams tick fast) */
function absorbFx99(t, x, y, z, key, src) {
  const gap = G.time - (t.pane17 || -9); if (t.dist > 90 || (gap >= 0 && gap < ABS99.sound)) return;
  t.pane17 = G.time;
  const c = hitCol99(key, src);
  if (x !== undefined) { const w = mixc(c, [1, 1, 1], 0.5); look83(() => fxs15(0.3, (e, k) => { const s = 1 - k; sprite(x, y, z, 0.55 * s + 0.1, w[0], w[1], w[2], 0.8 * s); }, { x, z })); }
  if (t.dist < 70) sfx('absorb99', t.pos);
}
/* a bolt the bubble took whole: it sinks in — its light drawn from where it struck to the bubble's skin and gone */
function sinkFx99(p, m, x, y, z) {
  if (!m || m.dist > 90) return;
  const c = p.col || hitCol99(p.key, p.owner), cy = m.pos.y + 1, R = BUB76.R;
  let nx = x - m.pos.x, ny = y - cy, nz = z - m.pos.z; const l = hyp3(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
  const sx = m.pos.x + nx * R, sy = cy + ny * R, sz = m.pos.z + nz * R;
  look83(() => fxs15(0.26, (e, k) => {
    const u = k * k, px = x + (sx - x) * u, py = y + (sy - y) * u, pz = z + (sz - z) * u, s = 1 - k;
    sprite(px, py, pz, 0.42 * s + 0.06, c[0], c[1], c[2], 0.9 * s);
    sprite(sx, sy, sz, 0.3 + 0.5 * k, Math.min(1, c[0] + 0.3), Math.min(1, c[1] + 0.3), Math.min(1, c[2] + 0.3), 0.5 * s);
  }, { x, z }));
}
//# sourceURL=game/6-spells/2210_v99_bubble-absorb.js

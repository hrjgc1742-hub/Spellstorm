/* ===== 0160_nature-spells.js · 7 Elements ===== */ 'use strict';
/* ===== Nature spells ===== */
const NAT_COL = [0.45, 0.92, 0.38];
/* Eruption (a boss's slam): the ground splits (a moment's warning), then lava geysers burst out and leave a burning pool */
function updateNature(dt) {
  for (let i = G.erupts.length - 1; i >= 0; i--) {
    const e = G.erupts[i]; e.t += dt;
    if (e.done === 0 && hyp(e.x - cam.x, e.z - cam.z) < 140) look83(() => { if (Math.random() >= 0.7) return; const a = rnd(0, TAU), r = Math.sqrt(Math.random()) * 4.2; part(e.x + Math.cos(a) * r, e.y + 0.12, e.z + Math.sin(a) * r, 0, rnd(1.2, 3.2), 0, rnd(0.35, 0.6), 0.26, 0.05, 1, rnd(0.35, 0.55), 0.08, 1, 0, 1); });   /* (only seen — the look dice; the 0.7 was the match's die) */
    if (e.t < e.next) continue;
    if (e.done < e.n) {
      const a = rnd(0, TAU), r = e.done === 0 ? 0 : rnd(1.5, 4) * e.w, gx = e.x + Math.cos(a) * r, gz = e.z + Math.sin(a) * r, gy = groundAt(gx, gz, e.y + 2);
      areaHit(gx, gy + 0.6, gz, 2.8 * e.w, 12 * e.M, e.owner, 'eruption', 2);
      if (hyp(gx - cam.x, gz - cam.z) < 160) look83(() => { for (let k = 0; k < 22; k++) part(gx + rnd(-0.6, 0.6), gy + 0.3, gz + rnd(-0.6, 0.6), rnd(-2.5, 2.5), rnd(8, 15), rnd(-2.5, 2.5), rnd(0.6, 1.1), rnd(0.35, 0.6), 0.1, 1, rnd(0.3, 0.6), 0.06, 1, 16, 0.3); sfx('boom', { x: gx, y: gy, z: gz }); });
      flash(gx, gy + 2, gz, 13, [1, 0.42, 0.08], 2.6); G.geysers.push({ x: gx, y: gy, z: gz, t: 0, life: 0.6 }); G.rings.push({ x: gx, y: gy + 0.15, z: gz, t: 0, life: 0.4, R: 3.2, col: [1, 0.45, 0.1] });
      e.done++; e.next = e.t + 0.42;
    } else {
      G.zones.push({ k: 'lava', x: e.x, y: e.y, z: e.z, R: 4.5 * [1, 1.2, 1.4][(e.lv || 1) - 1] * e.w, t: 0, life: 2, owner: e.owner, tick: 0.5, dmg: e.lava97 || 5.5 * e.M });   /* (the Demon King's burning ground: 3 a ½ s) */
      if (e.lv >= 3) { explode(e.x, e.y + 0.8, e.z, 5.5 * e.w, 22 * e.M, e.owner, 'eruption', 2, [1, 0.4, 0.06], null, [1, 0.8, 0.3]); G.geysers.push({ x: e.x, y: e.y, z: e.z, t: 0, life: 1.0, big: true }); G.shake = Math.max(G.shake, clamp(1 - hyp(e.x - cam.x, e.z - cam.z) / 60, 0, 1) * 0.9); }
      G.erupts.splice(i, 1);
    }
  }
  for (let i = G.geysers.length - 1; i >= 0; i--) { const g = G.geysers[i]; g.t += dt; if (g.t >= g.life) G.geysers.splice(i, 1); }
}
//# sourceURL=game/7-elements/0160_nature-spells.js

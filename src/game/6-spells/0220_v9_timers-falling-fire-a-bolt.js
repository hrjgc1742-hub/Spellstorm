/* ===== 0220_v9_timers-falling-fire-a-bolt.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Timers, falling fire, a bolt's size and its hit ===== */
const VS = [1, 1.3, 1.65], HB = [1, 1.1, 1.2];

/* ---------- shared building blocks ---------- */
let RUN9411 = null;   /* the mage whose ultimate's code is running now (its later() calls carry it) */
function later(t, fn) { G.later.push({ t, fn, u9411: RUN9411 }); }
function updateLater(dt) { for (let i = G.later.length - 1; i >= 0; i--) { const L = G.later[i]; L.t -= dt; if (L.t <= 0) { G.later.splice(i, 1); if (L.u9411) ultTag9411(L.u9411, L.fn); else L.fn(); } } }
/* small things that fall from the sky and burst: follow-up meteors, shooting stars, hail, scattered fireballs */
function addMini(x, z, yHint, o) {
  let y = groundAt(x, z, yHint + 3); const rt = roofTop(x, y, z); if (rt) y = rt;
  const a = rnd(0, TAU), h = o.h || 26;
  const F = o.from; G.minis.push({ x, y, z, t: -(o.wait || 0), delay: o.fall || 0.6, sx: F ? F.x : x + Math.cos(a) * h * 0.35, sy: F ? F.y : y + h, sz: F ? F.z : z + Math.sin(a) * h * 0.35, rx: F ? F.x : x, ry: F ? F.y : y + h, rz: F ? F.z : z, owner: o.owner, key: o.key, dmg: o.dmg, R: o.R, col: o.col, col2: o.col2, burn: o.burn || 0, slow: o.slow || 0, size: o.size || 0.7, ice: !!o.ice, arc: o.arc || 0, glow97: !!o.glow97 }); /* arc: height of a lobbed path (v16 volcano bombs) */
}
function updateMinis(dt) {
  for (let i = G.minis.length - 1; i >= 0; i--) {
    const q = G.minis[i]; q.t += dt; if (q.t < 0) continue;
    const k = Math.min(1, q.t / q.delay), e = q.arc ? k : k * k; q.rx = lerp(q.sx, q.x, e); q.ry = lerp(q.sy, q.y, e) + (q.arc ? q.arc * 4 * k * (1 - k) : 0); q.rz = lerp(q.sz, q.z, e);
    if (hyp(q.rx - cam.x, q.rz - cam.z) < 170) look83(() => { if (Math.random() < 0.8) part(q.rx, q.ry, q.rz, rnd(-0.5, 0.5), rnd(0, 1), rnd(-0.5, 0.5), rnd(0.25, 0.45), q.size * 0.9, 0.1, q.col[0], q.col[1], q.col[2], 1, 0, 1); });   /* (the look dice) */
    if (k < 1) continue;
    G.minis.splice(i, 1);
    explode(q.x, q.y + 0.4, q.z, q.R, q.dmg, q.owner, q.key, q.burn, q.col, null, q.col2);
    if (q.slow) for (const m of G.mages) if (m !== q.owner && !ally(m, q.owner) && m.state === 'alive' && hyp(m.pos.x - q.x, m.pos.z - q.z) < q.R && Math.abs(m.pos.y - q.y) < 3) m.slowT = Math.max(m.slowT, q.slow);
  }
}

/* ---------- projectiles: size grows with level; Lv3 shots get a bright core ---------- */
function tierPost(m, lv, pn0) {
  for (let j = pn0; j < G.proj.length; j++) { const q = G.proj[j]; if (q.owner !== m || q.lvTag) continue; q.lvTag = true; q.lv = lv; const c = m._chg || 0; q.vs = VS[lv - 1] * (q.wide || 1) * (1 + 0.9 * c); q.r *= HB[lv - 1] * (1 + 0.45 * c); q.chg0 = c; }
}







/* ---------- visuals ---------- */
function buildFX4(far) {
  for (const q of G.minis) {
    if (q.t < 0 || hyp(q.x - cam.x, q.z - cam.z) > far) continue;
    sprite(q.rx, q.ry, q.rz, q.size * 2.2, q.col[0], q.col[1], q.col[2], 0.85); sprite(q.rx, q.ry, q.rz, q.size, 1, 0.97, 0.85, 1);
    
  }
}
function lights4(add) {
  for (const q of G.minis) if (q.t >= 0) add(q.rx, q.ry, q.rz, 6, q.col, 1.2);
}
//# sourceURL=game/6-spells/0220_v9_timers-falling-fire-a-bolt.js

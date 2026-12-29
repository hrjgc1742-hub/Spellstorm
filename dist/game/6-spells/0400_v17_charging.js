/* ===== 0400_v17_charging.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Unified v17/v34 spell state: Charging, Element Counters, Slow-mo & Cape Bubble ===== */

/* ---------- charging ---------- */
function updateK17(dt) {
  void dt;
  for (const m of G.mages) {
    if (m.state !== 'alive') continue;
  }
}

/* ---------- counters (water douses fire, fire melts frost, etc.) ---------- */
const DOUSE17 = { water: { fire: 'Doused' }, fire: { frost: 'Melted', nature: 'Burned away' }, frost: { water: 'Frozen over' }, earth: { storm: 'Grounded' }, light: { shadow: 'Dispelled' }, shadow: { light: 'Snuffed out' } };
function updateR17(dt) {
  G.dz17 = (G.dz17 || 0) - dt; if (G.dz17 > 0 || G.zones.length < 2) return; G.dz17 = 0.2;
  const Z = G.zones;
  for (const a of Z) {
    const ea = zoneEl17(a), D = ea && DOUSE17[ea]; if (!D) continue;
    for (const b of Z) {
      if (a === b || b.life - b.t < 0.2 || !a.owner || !b.owner || a.owner === b.owner || ally(a.owner, b.owner)) continue;
      const eb = zoneEl17(b); if (!eb || !D[eb]) continue;
      if (hyp(a.x - b.x, a.z - b.z) > (a.R || 4) + (b.R || 4)) continue;
      b.life = b.t + 0.15; douseFx17(b, D[eb], ELEM[ea].col);
    }
  }
}
function zoneEl17(Zn) { if (!Zn.key) return Zn.k === 'lava' ? 'fire' : null; const e = keyEls(Zn.key); return e[0] || null; }
function douseFx17(Zn, text, col) { if (!see16(Zn.x, Zn.z)) return; burst(Zn.x, (Zn.y || 0) + 1, Zn.z, [0.94, 0.96, 1], 20, 4, 0.6, 0.35, -1); if (text) G.dnums.push({ x: Zn.x, y: (Zn.y || 0) + 2.2, z: Zn.z, v: text.toUpperCase() + '!', col: cssCol(mixc(col, [1, 1, 1], 0.3)), t: 0, rx: true }); sfx('fizz', { x: Zn.x, y: Zn.y || 0, z: Zn.z }); }

/* ---------- cinematic hit-stop / finale slow-mo ---------- */
function cineDt17(dt) {
  const S = G.slow17; if (!S) return dt;
  S.t += dt; if (S.t >= S.dur) { G.slow17 = null; return dt; }
  const f = S.t / S.dur; return dt * (S.k + (1 - S.k) * f * f * f);
}

/* ---------- cape mana shield → bubble ---------- */
function barrierHit17(p, m, x, y, z) { damage(m, p.dmg, p.owner, p.key, x, y, z); sinkFx99(p, m, x, y, z); return 'consume'; }
function shieldBreak(t, src) {
  bubBreak76(t);
  sfx('shieldBreak', t.pos);
  if (t.isPlayer) G.bubBreakFx99 = G.time;   /* frosty cracked-edge shatter glint */
  if (src && src.isPlayer) G.breakT = 0.7;
}
//# sourceURL=game/6-spells/0400_v17_charging.js

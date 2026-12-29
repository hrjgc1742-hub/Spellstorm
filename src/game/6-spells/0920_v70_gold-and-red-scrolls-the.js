/* ===== 0920_v70_gold-and-red-scrolls-the.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Gold and Red scrolls: the ultimate's key ===== */
/* scrolls come in all five rarities — Gold and Red as often as before */
const SCROLLW95 = { chest: [57, 20, 12, 6, 4, 1], vault: [20, 0, 20, 35, 20, 5] };   /* % none, Green, Blue, Violet, Gold, Red */
function scrollRoll70(boss) { const W = boss ? SCROLLW95.vault : SCROLLW95.chest; let r = Math.random() * 100; for (let i = 0; i < W.length; i++) { r -= W[i]; if (r <= 0) return i; } return 0; }   /* 0: no scroll */
function spawnScroll70(t, x, z, y, fling) { const L = spawnBook38('arcane', x, z, y, fling, t); return L; }
/* take a scroll: a rarer one replaces yours (yours drops) */
function takeScroll70(m, L) {
  const t = L.tier || 4, ot = (m.bookT | 0); if (t <= ot) return false;   /* (0 — no scroll yet) */
  const fresh = !m.u68 && t >= ULTGOLD68;   /* (a scroll that unlocks the ultimate: its own banner says so) */
  L.alive = false; burst(L.x, L.y + 1.1, L.z, TIER16[t].col, 22, 5, 0.7, 0.22, -2, 'plain');
  if (ot >= 1) spawnScroll70(ot, m.pos.x, m.pos.z, m.pos.y + 1.2, true).delay = 1.5;
  m.bookT = t; scrollTree95(m);   /* (its rarity sets your steps and boosts) */
  if (m.dist < 90 || m.isPlayer) flash(m.pos.x, m.pos.y + 1.4, m.pos.z, 6, TIER16[t].col, 1.2);
  if (m.isPlayer) { sfx('spellPage'); if (!fresh) banner(`${TIER16[t].name} scroll`, scrollWords95(t), TIER16[t].col); }
  if (!m.u68 && m.state === 'alive' && ultGear68(m)) unlockUlt76(m);   /* (the ultimate at once: tickUlt68 looked once a second) */
  return true;
}
/* scrolls on the island: a few at the landmarks (the rest come from chests and the fallen) */
function placeScrolls70() {
  for (const p of WORLD.pois) {
    if (p.kind === 'sky' || Math.random() > 0.35) continue;
    const t = Math.random() < 0.2 ? 5 : 4;
    for (let k = 0; k < 16; k++) { const a = rnd(0, TAU), d = Math.sqrt(Math.random()) * Math.max(5, p.r * 0.6), x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d, gy = terrainH(x, z); if (gy < 0.6 || pointBlocked(x, gy + 0.6, z)) continue; spawnScroll70(t, x, z); break; }
  }
}
/* ---------- the look (visual, no words): your element's sign floating in a thin ring of the scroll's rarity, gold or red ---------- */
const LOS70 = new WeakMap();   /* (a scroll that is taken or swept away drops out by itself) */
function drawScrolls70() {
  const P = G.player, el = P && P.load ? bookOf38(P) : 'arcane';
  for (const L of G.loot) {
    if (!L.alive || L.kind !== 'book') { LOS70.delete(L); continue; }
    const dx = L.x - cam.x, dz = L.z - cam.z, d = Math.sqrt(dx * dx + dz * dz); if (d > 55) { LOS70.delete(L); continue; }
    let v = LOS70.get(L); if (!v || G.time - v.t > 0.25) { v = { t: G.time, ok: hasLOS(cam.x, cam.y, cam.z, L.x, L.y + 1.4, L.z) }; LOS70.set(L, v); }
    if (!v.ok) continue;
    const bob = Math.sin(G.time * 2 + L.ph) * 0.12; if (!toScreen(L.x, L.y + 1.35 + bob, L.z)) continue;
    const s = clamp(9 / SCR.w, 0.22, 1.4), tc = TIER16[L.tier || 4].col, R = 23 * s, pulse = 0.85 + 0.15 * Math.sin(G.time * 3 + L.ph);
    hx.save(); hx.translate(SCR.x, SCR.y); hx.globalAlpha = clamp((55 - d) / 10, 0, 1);
    const g = hx.createRadialGradient(0, 0, R * 0.5, 0, 0, R * 1.6); g.addColorStop(0, cssCol(tc, 0.32 * pulse)); g.addColorStop(1, cssCol(tc, 0)); hx.fillStyle = g; hx.beginPath(); hx.arc(0, 0, R * 1.6, 0, TAU); hx.fill();   /* a soft glow */
    hx.fillStyle = 'rgba(14,10,30,0.55)'; hx.beginPath(); hx.arc(0, 0, R, 0, TAU); hx.fill();
    hx.lineWidth = Math.max(1, 1.8 * s); hx.strokeStyle = cssCol(tc, 0.95); hx.stroke();   /* the thin ring: gold or red */
    elIcon18(hx, R * 0.78, el);   /* your element's sign */
    hx.restore();
  }
}
//# sourceURL=game/6-spells/0920_v70_gold-and-red-scrolls-the.js

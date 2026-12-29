/* ===== 1110_v77_light-rodzell-s-pick.js · 7 Elements ===== */ 'use strict';
/* ===== Light — Rodzell's pick ===== */
const LGT77 = { gap: 2, stacks: 5, spotSee: 150, spotBot: 1.5,
  sh: { cd: 14, base: 16, R: 6 },
  holy: { R: 20, n: 3, orbs: 6, t: 1.2, dmg: 24 /* was 35 */, r0: 2.3 },
  wing: { dur: 12, mul: 1.5 },
  ang: { life: 15, hp: 120, every: 2.5 /* was 1.2 */, dmg: 10 /* 9 → 16; → 10 */, R: 30, hover: 2.4, spd: 46, desc: 0.9, turn: 1.5 } };
/* the Angel's spears seek their foe now (PK.spear77.steer; turn: radians a second). */
const HOLY77 = [1, 0.97, 0.86], GOLD77 = [1, 0.84, 0.42];
Object.assign(WULT_EL, { sunburst77: ['light'] });
Object.assign(WULT_NAME, { sunburst77: 'Sunburst' });
SP.holyShield.cd = 9 / 0.8;   /* (Radiance — 9 s after it ends: RCD844) */   /* (every right click of a classic spell recharges 20% faster — the old Wand rule, castSlotRun — so its 8 s was really 6.4…) */
Object.assign(SP.holyShield, { name: 'Radiance', desc: 'For 6 s your Light Bolt hits may call a sword of light down on the foe' });
Object.assign(SP.lightBolt, { name: 'Smite', desc: 'Instant piercing light bolts that Fracture defenses. Hold 0.5 s: Sunbeam' });

/* (the left click is Smite, a bolt — TAP34.lightBolt in, its hold Sunbeam (sunbeam88).) */
/* Spotlight: a shaft of light falls on the foe; everyone can see them through walls and on the map */
function spot77(m, q) {
  const v = lineNum76(m, 'l', 'spot'); if (!(v > 0)) return;
  const was = q.spot77 > G.time; q.spot77 = Math.max(q.spot77 || 0, G.time + v); q.spotBy77 = m;
  if (!was) { q.spotT077 = G.time; if (see66(q.pos.x, q.pos.z, 200)) { flash(q.pos.x, q.pos.y + 3, q.pos.z, 9, GOLD77, 1.4); burst(q.pos.x, q.pos.y + 0.3, q.pos.z, HOLY77, 24, 4, 0.7, 0.2, -3); sfx('holy', q.pos); } }
}
function lit77(q) { return q && q.state === 'alive' && q.spot77 > G.time; }
SOLID15.push(far => {
  /* Fracture: a gold shard circling a cracked mage's bubble for each stack */
  for (const q of G.mages) {
    const n = fracN98(q); if (!n || hyp(q.pos.x - cam.x, q.pos.z - cam.z) > 80) continue;
    const y = q.pos.y + 1.05, R = BUB76.R + 0.12, full = n >= FRAC98.max, fade = Math.min(1, fracLeft98(q) / 0.6);
    for (let i = 0; i < n; i++) { const a = G.time * 2.2 + i / FRAC98.max * TAU; instYaw15('shard', q.pos.x + Math.cos(a) * R, y + 0.25 * Math.sin(G.time * 1.7 + i * 1.3), q.pos.z + Math.sin(a) * R, 0.3 * (0.6 + 0.4 * fade), a, 0, 0, full ? HOLY77 : GOLD77, 1); }
  }
  /* Spotlight: a shaft of light from the sky (and a soft pool of light at their feet, drawn with the glows) */
  for (const q of G.mages) {
    if (!lit77(q) || hyp(q.pos.x - cam.x, q.pos.z - cam.z) > far) continue;
    const k = Math.max(0.05, Math.min(1, (G.time - (q.spotT077 || 0)) * 4, (q.spot77 - G.time) * 2)), gy = q.isMon ? q.pos.y : groundAt(q.pos.x, q.pos.z, q.pos.y + 1), top = q.pos.y + (q.isMon ? q.hitY * 2 + 0.5 : 2.35);
    qYPR15(G.time * 0.4, 0, 0, Q15); transInst15('pillar', q.pos.x, top, q.pos.z, 1, Q15, 0.85, 0.7, 0.32, 0.7, 0.7 * k, 45, 0.7 * k, true);   /* (from over the head up: the foe stays in plain sight) */
    transInst15('pillar', q.pos.x, top, q.pos.z, 1, Q15, 0.9, 0.86, 0.6, 0.9, 0.28 * k, 45, 0.28 * k, false);
    /* (no ring at the feet — Rodzell's rule, no ground rings: a soft pool of light there, spotPool9414 in) */
  }
});
/* seen through walls: a gold mark over a lit foe's head (the name plates' pass, which ignores walls) ... */
function litMarks77() {   /* (drawNameplates: after the plates) */
  const P = G.player;
  for (const q of G.mages) {
    if (!lit77(q) || q === P || q.dist > LGT77.spotSee || !toScreen(q.pos.x, q.pos.y + (q.isMon ? q.hitY * 2 : 2.4), q.pos.z)) continue;
    const x = SCR.x, y = SCR.y, s = 7 + 2 * Math.sin(G.time * 6);
    hx.globalAlpha = 0.95; hx.fillStyle = 'rgba(255,232,150,0.35)'; hx.fillRect(x - 1.5, y - 60, 3, 52);
    hx.fillStyle = '#ffe28a'; hx.strokeStyle = 'rgba(70,45,0,0.9)'; hx.lineWidth = 1.5; hx.beginPath(); hx.moveTo(x, y - s); hx.lineTo(x + s * 0.75, y); hx.lineTo(x, y + s); hx.lineTo(x - s * 0.75, y); hx.closePath(); hx.fill(); hx.stroke();
    hx.globalAlpha = 1;
  }
}
/* ... and on the maps: a pulsing sun */
function mapSuns77(sc) {   /* (drawMapLayer: over the map) */
  for (const q of G.mages) {
    if (!lit77(q) || q === G.player) continue;
    hx.save(); hx.translate(q.pos.x, q.pos.z); hx.scale(1 / sc, 1 / sc); const r = 4.5 + 1.5 * Math.sin(G.time * 6);
    hx.strokeStyle = '#ffe28a'; hx.lineWidth = 1.6; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; hx.beginPath(); hx.moveTo(Math.cos(a) * (r + 1.5), Math.sin(a) * (r + 1.5)); hx.lineTo(Math.cos(a) * (r + 4.5), Math.sin(a) * (r + 4.5)); hx.stroke(); }
    hx.fillStyle = '#ffd36b'; hx.beginPath(); hx.arc(0, 0, r, 0, TAU); hx.fill(); hx.restore();
  }
}

/* ---------- right click: Holy Shield → Bulwark → Sunburst (the cast; the burst: barrierBreak9) ---------- */
function holyShield77(m, c) {
  return radCast88(m);   /* Radiance — the barrier below is Light's no more */
}

/* ---------- the ultimate (Sunfire → Holy Sword → Judgement) ---------- */
//# sourceURL=game/7-elements/1110_v77_light-rodzell-s-pick.js

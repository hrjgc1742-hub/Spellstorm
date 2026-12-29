/* ===== 1130_v78_2_water-rodzell-s-pick.js · 7 Elements ===== */ 'use strict';
/* ===== Water — Rodzell's pick ===== */
const WTR78 = {
  splash: { near: 8, n: 5, k: 0.24, spread: 0.09, spd: 58, life: 0.24, r: 0.16, push: 1 },
  press: { far: 25, k: 1.25, spd: 1.6, pn: 2, r: 0.2, push: 3 },
  rain: { range: 25, foeNear: 6, R: 6, dur: 12, cd: 12, heal: 2.5, tick: 0.5 },
  bub: { hold: 1.5 },
  wave: { R: 12, t: 0.7, dmg: 22, soak: 4, push: 4 },
  pool: { R: 6, dur: 8, pull: 3, dps: 4, tick: 0.5 },
  levi: { at: 1.4, rise: 1.0, life: 12, sink: 1.0, every: 1.4, bite: { R: 8, dmg: 24 /* was 16 */, lunge: 0.25, back: 0.35 }, spit: { R: 22, dmg: 14 /* was 9 */, spd: 45, r: 0.45 }, H: 7 }
};
const SEA78 = [0.3, 0.62, 0.95];
Object.assign(WULT_EL, { tidal78: ['water'], pool78: ['water'], levi78: ['water'], press78: ['water'] });
Object.assign(WULT_NAME, { tidal78: 'Tidal Wave', pool78: 'Whirlpool', levi78: 'Leviathan' });
SP.healingRain.cd = WTR78.rain.cd / 0.8;   /* (a classic right click recharges 20% faster — the Wand rule, castSlotRun: 15 is 12 s for real) */
Object.assign(SP.healingRain, { name: 'Healing Rain', desc: 'A 24 m rain cloud for 12 s: allies hit 15% harder and heal 18 HP; foes are soaked' });
Object.assign(SP.waterJet, { desc: 'Quick jets of water that soak foes (soaked foes are a little slower; storm and frost hit them harder)' });

/* ---------- left click: Splash up close, Pressure far off (the Water Jet's cast) ---------- */
function jet78(m, id, o, dx, dy, dz, ax, ay, az, M, col) {
  if ((m._chg || 0) > 0) return false;   /* (the held jet stays the held jet) */
  const d = hyp3(ax - o.x, ay - o.y, az - o.z);
  if (d <= WTR78.splash.near && lineNum76(m, 'l', 'spl78') > 0) return splash78(m, id, o, dx, dy, dz, M, col);
  if (d >= WTR78.press.far && lineNum76(m, 'l', 'prs78') > 0) return press78(m, id, o, dx, dy, dz, M, col);
  return false;
}
function splash78(m, id, o, dx, dy, dz, M, col) {   /* five droplets in a short fan */
  const S = WTR78.splash, yaw = Math.atan2(dx, dz), cp = Math.sqrt(Math.max(0, 1 - dy * dy)), k = S.k * lineNum76(m, 'l', 'spl78');
  for (let i = 0; i < S.n; i++) {
    const a = yaw + (i - (S.n - 1) / 2) / ((S.n - 1) / 2) * S.spread + rnd(-0.03, 0.03), ey = dy + rnd(-0.04, 0.04);
    const p = spawnProj(m, 'jet', id, o, Math.sin(a) * cp, ey, Math.cos(a) * cp, S.spd + rnd(-4, 4), S.life, 6.5 * k * M, S.r, col);
    p.mul = M; p.pierce = []; p.pn = 0; p.push = S.push; p.drop78 = true;
  }
  pulse949(m, 'water');   /* (the trident answers — no spray burst at the hand) */
  sfx('steam', o); return true;
}
function press78(m, id, o, dx, dy, dz, M, col) {   /* a thin jet under pressure: harder, faster, through two foes */
  const P = WTR78.press, p = spawnProj(m, 'jet', id, o, dx, dy, dz, (74 + 0) * P.spd, 1.0, 6.5 * P.k * lineNum76(m, 'l', 'prs78') * M, P.r, col);
  p.mul = M; p.pierce = []; p.pn = P.pn; p.push = P.push; p.press78 = true;
  sfx('steam', o); return true;
}
SOLID15.push(far => {   /* (a white core and a streak behind the pressure jet) */
  if (!G.proj) return;
  for (const p of G.proj) { if (!p.press78 || p.wait > 0) continue; const dx = p.x - cam.x, dz = p.z - cam.z; if (dx * dx + dz * dz > far * far * 0.25) continue;
    const v = hyp3(p.vx, p.vy, p.vz) || 1; instDir15('ball', p.x - p.vx / v * 0.9, p.y - p.vy / v * 0.9, p.z - p.vz / v * 0.9, 0.07, p.vx, p.vy, p.vz, 0, [1, 1, 1], 1, 1, 1, 12); }
});

/* ---------- the ultimate (Tidal Wave → Riptide → Water Dragon) ---------- */
ULT66.u16wave = { id: 'tidal78', name: 'Tidal Wave', el: 'water', range: 45, whole76: true, desc: 'A wall of water rolls 36 m the way you aim, sweeping up foes (40 dmg, 60 fed by water)' };
ULT66.u16pool = { id: 'pool78', name: 'Riptide', el: 'water', range: 45, desc: 'Stronger and wider; lakes, rivers, and the sea feed it' };
ULT66.u16levi = { id: 'levi78', name: 'Water Dragon', el: 'water', range: 45, desc: 'A water dragon fights beside you for 15 s' };
//# sourceURL=game/7-elements/1130_v78_2_water-rodzell-s-pick.js

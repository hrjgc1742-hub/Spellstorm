/* ===== 0190_the-spellstorm.js · 5 World ===== */ 'use strict';
/* ===== The Spellstorm (shrinking safe zone, ignores shields) — v2.14: a shrink every 3 minutes; all its circles are set when the match starts, each inside the last,
   and its heart (the last one standing room) is shown for the first minute only: a pillar of light and a circle on the map. Then you remember it, or fight. ===== */
const STORM = [{ shrink: 75, r: 600 }, { shrink: 60, r: 320 }, { shrink: 45, r: 140 }, { shrink: 40, r: 50 }, { shrink: 30, r: 0 }];
const STORM_EVERY = 180, STORM_SHOW = 60;   /* (s: a shrink starts every 3 minutes of the match; its heart shows for its first minute) */
const STORM_DPS = [1, 2, 4, 7, 11, 20];
function initStorm() {
  const s = { phase: 0, state: 'wait', t: STORM_EVERY, dur: STORM_EVERY, cur: { x: 0, z: 0, r: WORLD.HALF - 12 }, from: null, next: null, plan: [], shown: true, tick: 0.5, dps: 1, guess: { x: 0, z: 0, r: 0 } };
  let z = s.cur; for (const P of STORM) s.plan.push(z = pickZone(z, P.r));   /* (its whole road at once: where it ends is set from the start) */
  s.next = s.plan[0]; s.heart = s.plan[STORM.length - 2]; guessZone15(s, s.guess, 0); G.storm = s;
}
/* the next circle as a player can work it out (v2.15: rivals know only what you can — the heart, the wall, the clock, and how big each circle always is; never where
   the next one lies). It holds the heart and stays inside the wall, so its middle lies within r - heart.r of the heart's and within wall.r - r of the wall's:
   the guess is the middle of that, on the line between the two, as big as that circle always is. k: which circle (s.phase: the next); o is filled in and returned */
function guessZone15(s, o, k) {
  const H = s.heart, C = s.cur, r = STORM[Math.min(k, STORM.length - 1)].r;
  if (r <= H.r) { o.x = H.x; o.z = H.z; o.r = r; return o; }   /* (the heart itself, and the last point, inside it) */
  const dx = C.x - H.x, dz = C.z - H.z, D = hyp(dx, dz), a = r - H.r, b = Math.max(0, C.r - r), t = D > 1e-6 ? (Math.max(-a, D - b) + Math.min(a, D + b)) / 2 / D : 0;
  o.x = H.x + dx * t; o.z = H.z + dz * t; o.r = r; return o;
}
function updateStorm(dt) {
  const s = G.storm; s.t -= dt;   /* (no boss slows it since v2.14: every 3 minutes, always) */
  if (s.state === 'wait' && s.t <= 0) {
    s.state = 'shrink'; s.from = { x: s.cur.x, z: s.cur.z, r: s.cur.r }; s.t = s.dur = STORM[s.phase].shrink;
    if (G.player.state !== 'dead') banner('The Dark Mage\'s storm closes in!', 'Make for its heart — the storm ignores mana shields', [0.85, 0.55, 1]);
    sfx('storm'); RIFT97.flare = 1;   /* (and the Rift's vortex flares: 1860) */
  } else if (s.state === 'shrink') {
    const k = clamp(1 - s.t / s.dur, 0, 1);
    s.cur.x = lerp(s.from.x, s.next.x, k); s.cur.z = lerp(s.from.z, s.next.z, k); s.cur.r = lerp(s.from.r, s.next.r, k);
    if (s.t <= 0) {
      s.cur = { x: s.next.x, z: s.next.z, r: s.next.r }; s.phase++;
      if (s.phase < STORM.length) { s.state = 'wait'; s.t = s.dur = STORM_EVERY - STORM[s.phase - 1].shrink; s.next = s.plan[s.phase]; }   /* (the next one 3 minutes after this began; no new circle is shown) */
      else { s.state = 'final'; s.t = 0; }
    }
    guessZone15(s, s.guess, s.phase);   /* (the wall moved: the guess moves with it, and sharpens as it closes) */
  }
  if (s.shown) {   /* the heart, for the first minute: a pillar of light over it (each streak fades in 0.3 s; one a frame make a beam), then it hides */
    const H = s.heart, g = Math.max(terrainH(H.x, H.z), 0); G.streaks.push({ x0: H.x, y0: g, z0: H.z, x1: H.x, y1: g + 260, z1: H.z, t: 0, life: 0.3, col: [0.9, 0.78, 1], w: Math.max(3, hyp3(H.x - cam.x, g + 80 - cam.y, H.z - cam.z) * 0.03) });
    if (G.mt >= STORM_SHOW) s.shown = false;
  }
  s.dps = STORM_DPS[Math.min(s.phase, STORM_DPS.length - 1)];
  s.tick -= dt;
  if (s.tick <= 0) {
    s.tick = 0.5;
    for (const m of G.mages) { if (m.state !== 'alive' || m.isMon) continue; if (hyp(m.pos.x - s.cur.x, m.pos.z - s.cur.z) > s.cur.r) damage(m, s.dps * 0.5 * (hasPerk25(m, 'cape', 'storm') ? PK25.storm : 1), null, 'storm'); }
  }
}
function outsideZone(m) { const s = G.storm; return s && hyp(m.pos.x - s.cur.x, m.pos.z - s.cur.z) > s.cur.r; }
/* (the Storm Surge is gone — it gave mastery, and mastery is gone: no reward, no banner, no toast) */
function stormProgress() { const s = G.storm; if (!s) return 0; const f = s.state === 'final' ? 1 : 1 - s.t / s.dur; return clamp((s.phase + (s.state === 'shrink' ? 0.55 + 0.45 * f : 0.55 * f)) / STORM.length, 0, 1); }
//# sourceURL=game/5-world/0190_the-spellstorm.js

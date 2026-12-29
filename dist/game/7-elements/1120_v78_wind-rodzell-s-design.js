/* ===== 1120_v78_wind-rodzell-s-design.js · 7 Elements ===== */ 'use strict';
/* ===== Wind — Rodzell's line (27 Nov) ===== */
const WND78 = {
  /* Phase I–III, by the left click's pace (LC78: 0.5, 0.4, 0.3 s) */
  l: { cd: [0.75, 0.9375, 1.25], spd: [1.25, 1.25, 1.75], tap: [0.75, 1, 1.5], mana: [0.75, 1, 1] },   /* timing, blade speed, a tap's damage, its mana */
  chain: { n: 4, win: 3, cd: 4 },                    /* Gust (Phase III): every 4th hit on the same foe within 3 s blows it back */
  kb: { h: 11, up: 3 },                              /* the blow back: away from you, low (not a lift) */
  air: 1.6,                                         /* how long after a lift a foe off the ground counts as thrown up (the tornado's) */
  pas: 1.3,                                         /* the barrier: your bubble takes a hit as if 30% tougher */
  dash: 0.34, dmg: 10, dR: 3.5,                     /* Tailwind: 13 m at the dash's 38 m/s (status9); the cut along it */
  ch: { n: 2, cd: 15, hit: 0.5, gap: 0.35 },          /* Twin Gale */
  bot: 11,                                          /* a rival dashes THROUGH a foe this near; hurt, it dashes the way it runs */
  gust: { vy: 11, hold: 0.9 },                      /* (the tornado's lift) */
  tor: { R: 6, R2: 9, R3: 12, dur: 8, dur2: 10, dur3: 12, dps: 4, tick: 0.5, heart: 2, liftCd: 2, growT: 1, spd: 3.5, see: 40,
    rockEvery: 1.1, rock: 9, rockR: 1.8, rockT: 0.85, past: 8, slowR: 1.4, slowK: 0.7, slowT: 0.5, h: 14, vh: 30, dy: 9, nRock: [7, 14, 18] },   /* (vh: the funnel as seen, up into its cloud — v2.19; h: where its rocks whirl) */
  fire: { keep: 3, rise: 0.6, fall: 2, k: 1.5 },     /* a firenado (v2.19): it burns while it touched fire in the last 3 s; catches in 0.6 s, dies down in 2; 50% harder and it sets foes alight */
  mini: { c: 0.6, spd: 18, life: 1.6, R: 1.5, vy: 8, k: 0.95, env: 0.2 }   /* charge mini-nado boosted to 95% of charged blade dmg */
};
const GUST78 = [0.84, 1, 0.94], ROCK78 = [0.52, 0.47, 0.4], GRASS88 = [0.42, 0.66, 0.26];
Object.assign(WULT_EL, { tornado78: ['wind'], debris78: ['wind'], eye88: ['wind'], tailcut88: ['wind'] });
Object.assign(WULT_NAME, { tornado78: 'Tornado', debris78: 'Debris', eye88: 'Eye of the Storm', tailcut88: 'Tailwind' });
SP.tailwind.cd = 9 / 0.8;   /* (a classic right click recharges 20% faster — the Wand rule, castSlotRun: this is 9 s for real) */
Object.assign(SP.tailwind, { name: 'Wind Barrier', desc: 'Always on: a soft wind round you; your bubble takes hits as if 30% tougher' });
Object.assign(SP.windBlade, { desc: 'Quick blades of air that cut through every foe in a line' });

/* ---------- left click: Gale (full damage) and Gust (stronger, faster blades that blow the foe back) ---------- */
function windL88(m) { return SpellPhase94.phase(m, 'l', 'windBlade'); }
function windCd88(m) { const st = windL88(m); return st ? WND78.l.cd[st - 1] : 1; }   /* (lcd88) */
function windSpd88(m) { const st = windL88(m); return st ? WND78.l.spd[st - 1] : 1; }
function windTap88(m) { const st = windL88(m); return st ? WND78.l.tap[st - 1] : 1; }   /* a tap's damage */
function windMana88(m) { const st = windL88(m); return st ? WND78.l.mana[st - 1] : 1; }   /* a tap's mana (lck88: Phase III's harder blade costs no more) */
function windHit78(s, t) {   /* a Wind Blade hit reached the foe (lineHit76) */
  if (windL88(s) >= 3 && t.state === 'alive') gust78(s, t);   /* (Gust: Phase III) */
}
/* your hits on one foe: the 4th within 3 s blows it back; then 4 s before the count starts again */
function gust78(s, t) {
  const K = WND78.chain, M = t.g78 || (t.g78 = new WeakMap()); let e = M.get(s); if (!e) { e = { n: 0, t: -99, cd: 0 }; M.set(s, e); }
  if (s.isPlayer || t.isPlayer) gustFx78();
  if (G.time < e.cd) return;
  if (G.time - e.t > K.win) e.n = 0;
  e.n++; e.t = G.time;
  if (e.n >= K.n) { e.n = 0; e.cd = G.time + K.cd; blow88(s, t); }   /* (back, not up) */
}
function gustN78(s, t) { const e = t.g78 && t.g78.get(s); return e && G.time >= e.cd && G.time - e.t <= WND78.chain.win ? e.n : 0; }
function blow88(s, q) {   /* blown back, away from you */
  if (!q || q.state !== 'alive' || q.isBoss) return;
  const dx = q.pos.x - s.pos.x, dz = q.pos.z - s.pos.z, d = hyp(dx, dz) || 1;
  shove9(q, dx / d, dz / d, WND78.kb.h, WND78.kb.up);
  if (see66(q.pos.x, q.pos.z, 150)) {
    EnvironmentFX18.impact({ element: 'wind', x: q.pos.x, y: q.pos.y + 1, z: q.pos.z, radius: 1.1, count: 14, range: 150 });
    G.rings.push({ x: q.pos.x, y: q.pos.y + 0.12, z: q.pos.z, t: 0, life: 0.36, R: 3.4, col: GUST78, shock99: true });
    for (let i = 0; i < 4; i++) { const a = Math.atan2(dx, dz) + (i - 1.5) * 0.42; G.streaks.push({ x0: q.pos.x, y0: q.pos.y + 0.9 + (i % 2) * 0.35, z0: q.pos.z, x1: q.pos.x + Math.sin(a) * 3.8, y1: q.pos.y + 1.1 + (i % 2) * 0.35, z1: q.pos.z + Math.cos(a) * 3.8, t: 0, life: 0.22, col: GUST78, w: 0.2 }); }
    G.p66.push({ k: 'blow88', q, x: q.pos.x, y: q.pos.y + 1, z: q.pos.z, ux: dx / d, uz: dz / d, t: 0, life: 0.5 }); sfx('wind', q.pos);
  }
}
/* thrown up by your wind (the tornado's heart): a whirlwind under the foe, about 1 s in the air (knock60's stagger) */
function lift78(s, q, vy) {
  if (!q || q.state !== 'alive' || q.isBoss) return;
  knock60(q, 0, vy, 0, q.isMon ? 0 : WND78.gust.hold);
  q.lift78 = { by: s, t: G.time };
  if (see66(q.pos.x, q.pos.z, 150)) {
    G.p66.push({ k: 'lift78', q, x: q.pos.x, y: groundAt(q.pos.x, q.pos.z, q.pos.y + 1), z: q.pos.z, t: 0, life: 0.8 });
    EnvironmentFX18.impact({ element: 'wind', x: q.pos.x, y: q.pos.y + 0.4, z: q.pos.z, radius: 0.9, count: 10, range: 150, sound: 'wind', soundAt: q.pos });
  }
}
FX66.lift78 = (E) => { const q = E.q; if (q && q.state === 'alive') { E.x = q.pos.x; E.z = q.pos.z; } };
FX66.blow88 = (E) => { const q = E.q; if (q && q.state === 'alive') { E.x = q.pos.x; E.y = q.pos.y + 1; E.z = q.pos.z; } };
/* the swirls of Gust: one little comet of wind circling the foe for each hit you have landed toward the next blow */
function gustFx78() { if (G.p66 && !G.p66.some(E => E.k === 'gfx78')) G.p66.push({ k: 'gfx78', x: cam.x, z: cam.z, t: 0 }); }
FX66.gfx78 = (E) => { E.x = cam.x; E.z = cam.z; };

/* ---------- right click: the Wind Barrier (a passive) → Tailwind → Twin Gale ---------- */
function windR88(m) { return SpellPhase94.phase(m, 'r', 'tailwind'); }
/* the bubble (applyHit): how much tougher it is */
function bubK88(t) { return Math.max(FRAC98.floor, 1 + (def95(t) - FRAC98.shred * fracN98(t) * ((t.frac98 && t.frac98.k99) || 1)) / 100); }
/* a right click that casts nothing: Ice's Snowflake Shield, and Wind's barrier at Step I (castSlot) */
function pasR88(m) { const id = m && m.load && m.load.combo; return !!(id && (PAS87[id] || (id === 'tailwind' && windR88(m) === 1))); }
function wbar78(m, c) {   /* the dash (cast2LightWind9) */
  const st = windR88(m); if (st < 2) return false;
  if (st >= 3) {   /* Twin Gale: a dash from the store; the button waits only while none is left */
    const W = twin88(m); if (W.n <= 0) return false;
    if (W.n === WND78.ch.n) W.t = WND78.ch.cd; W.n--;
    m.cd.combo = W.n > 0 ? WND78.ch.gap : W.t;
  }
  let [ux, uz] = dashDir9(m);
  { const q = m.isBot && m.ai && m.ai.target; if (q && q.state === 'alive' && m.hp > 0.35 * m.maxHp) { const dx = q.pos.x - m.pos.x, dz = q.pos.z - m.pos.z, d = hyp(dx, dz); if (d < WND78.bot && d > 0.5) { ux = dx / d; uz = dz / d; } } }   /* (a rival dashes through its foe to cut it) */
  m.dashT = WND78.dash; m.dashX = ux; m.dashZ = uz; m.dashHit = []; m.dashM = 1; m.dash78 = true; m.cut88 = [];
  m.vel.y = Math.max(m.vel.y, 2.5); m.onGround = false;
  if (m.dist < 110 || m.isPlayer) {
    burst(m.pos.x, m.pos.y + 1, m.pos.z, WND_W, 26, 5, 0.5, 0.22, -1, 'wind'); dashFx19(m, ux, uz, 0);
    G.rings.push({ x: m.pos.x, y: m.pos.y + 0.1, z: m.pos.z, t: 0, life: 0.36, R: 3.1, col: GUST78, shock99: true });
    if (onIsle89() && m.pos.y - groundAt(m.pos.x, m.pos.z, m.pos.y + 1) < 1.2) scar48(m.pos.x, m.pos.z, 1.4, 'swept', 8);
    G.p66.push({ k: 'dash88', m, x: m.pos.x, y: m.pos.y, z: m.pos.z, t: 0, life: WND78.dash + 0.45, sd: fxr83(0, TAU) });
  }
  ghosts19(m, WND78.dash);   /* (afterimages: 0150) */
  sfx('wind', m.pos); return true;
}
function twin88(m) { return m.twin88 || (m.twin88 = { n: WND78.ch.n, t: 0 }); }
function twinTick88(m, dt) {   /* (updateStatus) */
  const W = m.twin88; if (!W || W.n >= WND78.ch.n) return;
  if (windR88(m) < 3) { m.twin88 = null; return; }
  W.t -= dt; if (W.t <= 0) { W.n++; W.t = W.n < WND78.ch.n ? WND78.ch.cd : 0; if (m.cd.combo > WND78.ch.gap) m.cd.combo = WND78.ch.gap; }
  else if (W.n === 0) m.cd.combo = Math.max(m.cd.combo, W.t);
}
/* a hit you landed (damage, step 8): 0.5 s off the dash coming back */
function twinHit88(s) { const W = s.twin88; if (!W || W.n >= WND78.ch.n) return; W.t -= WND78.ch.hit; if (W.n === 0) s.cd.combo = Math.max(0, W.t); }
/* the dash moves you (status9): the wind round you cuts foes you pass, once a dash */
function dashCut88(m) {
  if (!m.dash78 || !m.cut88) return;
  for (const q of foesIn16(m, m.pos.x, m.pos.y, m.pos.z, WND78.dR, 3)) {
    if (m.cut88.includes(q)) continue; m.cut88.push(q);
    damage(q, WND78.dmg * boostK9411(m, 'r'), m, 'tailcut88', q.pos.x, q.pos.y + 1, q.pos.z);
    if (see66(q.pos.x, q.pos.z, 140)) { EnvironmentFX18.impact({ element: 'wind', x: q.pos.x, y: q.pos.y + 1, z: q.pos.z, radius: 0.8, count: 8, range: 140 }); shearFx78(q); }
  }
}
function dashEnd78(m) { dashCut88(m); m.dash78 = false; m.cut88 = null; }
function shearFx78(t) {   /* a bright cross-cut where the wind bites */
  const x = t.pos.x, y = t.pos.y + 1.1, z = t.pos.z, a = fxr83(0, TAU), c = Math.cos(a) * 0.9, n = Math.sin(a) * 0.9;
  G.streaks.push({ x0: x - c, y0: y + 0.7, z0: z - n, x1: x + c, y1: y - 0.7, z1: z + n, t: 0, life: 0.16, col: [1, 1, 1], w: 0.09 });
  G.streaks.push({ x0: x + n, y0: y + 0.6, z0: z - c, x1: x - n, y1: y - 0.6, z1: z + c, t: 0, life: 0.16, col: GUST78, w: 0.07 });
  sprite(x, y, z, 1.1, 0.9, 1, 0.95, 0.8);
}
FX66.dash88 = (E) => { const m = E.m; E.x = m.pos.x; E.y = m.pos.y; E.z = m.pos.z; };   /* (the cut itself: status9) */

/* ---------- the ultimate: Tornado → Debris → Eye of the Storm ---------- */
const windUltCast78 = (m, A) => {
  const T = WND78.tor, n = SpellPhase94.ultimate(m, 'wind'), s = groundSpot(m, A.ax, A.ay, A.az, 45);
  const rocks = Array.from({ length: T.nRock[Math.min(3, n) - 1] }, () => ({ h: FXR18(), r: 0.55 + 0.6 * FXR18(), w: (2 + 2.6 * FXR18()) * (FXR18() < 0.15 ? 0.6 : 1), s: 0.18 + 0.44 * FXR18() * FXR18(), p: FXR18() * TAU, b: FXR18() * TAU, k: FXR18() < 0.7 ? 'leaf' : 'rock', tilt: FXR18() * TAU, sq: 0.6 + 0.8 * FXR18() }));
  G.p66.push({ k: 'tor78', m, x: s.x, y: s.y, z: s.z, t: 0, n, R: T.R, R1: n >= 3 ? T.R3 : n >= 2 ? T.R2 : T.R, dur: n >= 3 ? T.dur3 : n >= 2 ? T.dur2 : T.dur, tick: 0.25, rockT: 0.6, tg: null, tgT: 0, lift: new Map(), dg76: true, sd: FXR18() * TAU, rocks });
  if (see66(s.x, s.z, 220)) {
    EnvironmentFX18.impact({ element: 'wind', x: s.x, y: s.y + 1, z: s.z, radius: 2.4, count: 24, range: 220, sound: 'wind', extraSounds: ['bigboom'], soundAt: s });
    G.rings.push({ x: s.x, y: s.y, z: s.z, t: 0, life: 0.65, R: (n >= 3 ? T.R3 : n >= 2 ? T.R2 : T.R) * 1.4, col: GUST78, shock99: true, dbl99: true, far99: 220 });
    for (let i = 0; i < 8; i++) { const a = i * (TAU / 8) + FXR18() * 0.3; G.streaks.push({ x0: s.x + Math.cos(a) * 1.2, y0: s.y + 0.5, z0: s.z + Math.sin(a) * 1.2, x1: s.x + Math.cos(a + 0.55) * 6.5, y1: s.y + fxr83(2.2, 4.8), z1: s.z + Math.sin(a + 0.55) * 6.5, t: 0, life: 0.38, col: i % 2 ? GUST78 : [1, 1, 1], w: 0.24 }); }
  }
};
ULT66.u15tornado = { id: 'tornado78', name: 'Tornado', el: 'wind', range: 45, whole76: true, desc: 'A tornado touches down where you aim for 8 s and chases the nearest foe: 4 a second to foes within 6 m; it throws up whoever reaches its heart', cast: windUltCast78 };
ULT66.u15debris = { id: 'debris78', name: 'Debris', el: 'wind', range: 45, desc: 'The tornado grows to 9 m and lasts 10 s; it flings rocks that come down on foes round it (9 each)', cast() {} };
ULT66.u15hunter = { id: 'eye88', name: 'Eye of the Storm', el: 'wind', range: 45, desc: 'It grows to 12 m and lasts 12 s; foes near it are windswept: 30% slower', cast() {} };
function hunt78(E) {   /* the nearest foe (mages before monsters) */
  let best = null, bd = 1e9;
  for (const q of foesIn16(E.m, E.x, E.y, E.z, WND78.tor.see, 20)) { if (q.isBoss) continue; const d = hyp(q.pos.x - E.x, q.pos.z - E.z) + (q.isMon ? 25 : 0); if (d < bd) { bd = d; best = q; } }
  return best;
}
FX66.tor78 = (E, dt) => {
  const T = WND78.tor, m = E.m;
  if (E.t >= E.dur) return E.t < E.dur + 0.8;   /* it dies down */
  E.R = T.R + (E.R1 - T.R) * clamp(E.t / T.growT, 0, 1);   /* (Debris, Eye of the Storm: it grows as it touches down) */
  if ((E.tgT -= dt) <= 0 || !E.tg || E.tg.state !== 'alive') { E.tgT = 1; E.tg = hunt78(E); }   /* it goes after the nearest foe */
  const q0 = E.tg, x0 = E.x, z0 = E.z; if (q0) { const dx = q0.pos.x - E.x, dz = q0.pos.z - E.z, d = hyp(dx, dz); if (d > 0.3) { const v = Math.min(d, T.spd * dt); E.x += dx / d * v; E.z += dz / d * v; } }
  { const k = Math.min(1, dt * 1.5), w = Math.max(dt, 1e-3); E.lx19 = (E.lx19 || 0) + (-(E.x - x0) / w * 1.6 + Math.sin(E.t * 0.35 + E.sd) * 2.5 - (E.lx19 || 0)) * k; E.lz19 = (E.lz19 || 0) + (-(E.z - z0) / w * 1.6 + Math.cos(E.t * 0.29 + E.sd) * 2.5 - (E.lz19 || 0)) * k; }   /* (its top lags the way it goes, and sways: drawn) */
  E.y += (groundAt(E.x, E.z, E.y + 4) - E.y) * Math.min(1, dt * 5);
  for (const q of foesIn16(m, E.x, E.y, E.z, E.n >= 3 ? E.R * T.slowR : E.R, T.dy)) {
    if (q.isBoss) continue;
    const d = hyp(q.pos.x - E.x, q.pos.z - E.z);
    if (d < T.heart && !(E.lift.get(q) > G.time)) { E.lift.set(q, G.time + T.liftCd); lift78(m, q, WND78.gust.vy); }   /* thrown up at its heart */
    if (E.n >= 3 && !q.isMon) q.wsw78 = G.time + T.slowT;   /* windswept (moveMage) */
  }
  if ((E.tick -= dt) <= 0) { E.tick += T.tick; const on = fan19(E, E.R * 0.8), k = on ? WND78.fire.k : 1;
    for (const q of foesIn16(m, E.x, E.y, E.z, E.R, T.dy)) { damage(q, T.dps * T.tick * k, m, 'tornado78', q.pos.x, q.pos.y + 1, q.pos.z); if (on) ignite(q, 2, m, 1); }
    envHit15(E.x, E.y + 1, E.z, E.R, T.dps * T.tick * 1.4, on ? 'fire' : 'wind', m); }   /* (v2.16: and wears down what it passes, as areaHit does; on fire it sets the world alight) */
  fire19(E, dt);
  if (E.n >= 2 && (E.rockT -= dt) <= 0) { E.rockT += T.rockEvery; fling88(E); }   /* Debris */
  if (see66(E.x, E.z, 200) && FXR18() < 0.8) { const a = fxr83(0, TAU), r = fxr83(0.4, 1) * E.R; EnvironmentFX18.kick({ element: 'wind', x: E.x, y: E.y, z: E.z, range: 200, args: [E.x + Math.cos(a) * r, E.y + 0.2, E.z + Math.sin(a) * r, -Math.sin(a), Math.cos(a), 0.8] }); }
};
/* fire and wind (v2.19): a tornado that touches fire catches — a firenado; water puts it out. fan19: is it on fire (each tick); fire19: its flames grow or die down (each frame) */
function fan19(E, R) { if (wet19(E.x, E.z, R)) E.fed19 = -99; else if (burning19(E.x, E.z, R)) E.fed19 = G.time; return (E.fire19 || 0) > 0.5; }
function fire19(E, dt) {
  const F = WND78.fire, was = E.fire19 || 0; E.fire19 = clamp(was + (G.time - (E.fed19 || -99) < F.keep ? dt / F.rise : -dt / F.fall), 0, 1);
  if (was < 0.5 && E.fire19 >= 0.5 && see66(E.x, E.z, 200)) {
    EnvironmentFX18.impact({ element: 'fire', x: E.x, y: E.y + 2, z: E.z, radius: 2.2, count: 22, range: 200, sound: 'fireball', soundAt: E });
    G.rings.push({ x: E.x, y: E.y + 0.18, z: E.z, t: 0, life: 0.5, R: (E.R || 4) * 1.45, col: [1, 0.48, 0.1], shock99: true, far99: 200 });
    for (let i = 0; i < 6; i++) { const a = i * (TAU / 6) + FXR18() * 0.35; G.streaks.push({ x0: E.x, y0: E.y + 0.8, z0: E.z, x1: E.x + Math.cos(a) * 4.5, y1: E.y + fxr83(2.8, 5.2), z1: E.z + Math.sin(a) * 4.5, t: 0, life: 0.34, col: [1, 0.6, 0.16], w: 0.26 }); }
  }
}
/* the charge (v2.19): a mini-nado runs along the ground the way you aim; each foe it reaches is thrown up once, with the charged blade's damage — on fire, set alight */
function miniNado19(m, o, dx, dz, dmg) {
  const l = hyp(dx, dz) || 1, ux = dx / l, uz = dz / l, x = o.x + ux * 1.2, z = o.z + uz * 1.2;
  G.p66.push({ k: 'mini19', m, x, y: groundAt(x, z, o.y + 1), z, ux, uz, t: 0, dur: WND78.mini.life, dmg, hit: [], sd: FXR18() * TAU, tk: 0 });   /* (dur, not life: it dies down, FX66) */
  if (see66(x, z, 140)) {
    G.rings.push({ x, y: groundAt(x, z, o.y + 1), z, t: 0, life: 0.35, R: 2.6, col: GUST78, shock99: true });
    G.streaks.push({ x0: x, y0: o.y + 0.6, z0: z, x1: x + ux * 4.5, y1: o.y + 0.8, z1: z + uz * 4.5, t: 0, life: 0.24, col: GUST78, w: 0.24 });
  }
  sfx('wind', o); return true;
}
FX66.mini19 = (E, dt) => {
  const M = WND78.mini, m = E.m; if (E.t >= E.dur) return E.t < E.dur + 0.4;   /* (it dies down) */
  const nx = E.x + E.ux * M.spd * dt, nz = E.z + E.uz * M.spd * dt, gy = groundAt(nx, nz, E.y + 2);
  if (gy - E.y > 1.5 || pointBlocked(nx, gy + 1, nz)) { E.dur = E.t; return true; }   /* (a wall or a cliff stops it) */
  E.x = nx; E.z = nz; E.y += (gy - E.y) * Math.min(1, dt * 8);
  if ((E.tk -= dt) <= 0) { E.tk = 0.25; fan19(E, M.R); envHit15(E.x, E.y + 1, E.z, M.R, E.dmg * M.env, E.fire19 > 0.5 ? 'fire' : 'wind', m); }
  fire19(E, dt);
  for (const q of foesIn16(m, E.x, E.y, E.z, M.R, 3)) { if (E.hit.includes(q)) continue; E.hit.push(q); damage(q, E.dmg, m, 'windBlade', q.pos.x, q.pos.y + 1, q.pos.z); if (!q.isBoss) lift78(m, q, M.vy); if (E.fire19 > 0.5) ignite(q, 2, m, 1); }
};
/* Debris: a rock flung high out of the funnel comes down on a foe round it (where it will be), else anywhere near */
function fling88(E) {
  const T = WND78.tor, F = foesIn16(E.m, E.x, E.y, E.z, E.R + T.past, T.dy + 6).filter(q => !q.isBoss), M = F.filter(q => !q.isMon), P = M.length ? M : F;
  let x, z;
  if (P.length) { const q = pick(P); x = q.pos.x + q.vel.x * T.rockT * 0.6; z = q.pos.z + q.vel.z * T.rockT * 0.6; }
  else { const a = rnd(0, TAU), r = E.R + rnd(0, T.past); x = E.x + Math.cos(a) * r; z = E.z + Math.sin(a) * r; }
  const a0 = FXR18() * TAU, h = T.h * (0.75 + 0.2 * FXR18());
  G.p66.push({ k: 'rock78', m: E.m, x: E.x + Math.cos(a0) * E.R * 0.4, y: E.y + h, z: E.z + Math.sin(a0) * E.R * 0.4, x0: E.x + Math.cos(a0) * E.R * 0.4, y0: E.y + h, z0: E.z + Math.sin(a0) * E.R * 0.4, x1: x, y1: groundAt(x, z, E.y + 8), z1: z, t: 0, sp: FXR18() * TAU, s: 0.35 + 0.35 * FXR18() });
}
FX66.rock78 = (R) => {
  const T = WND78.tor, f = clamp(R.t / T.rockT, 0, 1);
  R.x = R.x0 + (R.x1 - R.x0) * f; R.z = R.z0 + (R.z1 - R.z0) * f; R.y = R.y0 + (R.y1 - R.y0) * f * f + Math.sin(f * Math.PI) * 3;   /* (up a little, then down hard) */
  if (f < 1) return;
  for (const q of foesIn16(R.m, R.x1, R.y1, R.z1, T.rockR, 3)) damage(q, T.rock, R.m, 'debris78', q.pos.x, q.pos.y + 1, q.pos.z);
  envHit15(R.x1, R.y1 + 0.5, R.z1, T.rockR, T.rock * 1.4, 'wind', R.m);   /* (v2.16: and what it lands on) */
  if (see66(R.x1, R.z1, 160)) {
    G.rings.push({ x: R.x1, y: R.y1, z: R.z1, t: 0, life: 0.38, R: T.rockR * 1.5, col: [0.82, 0.79, 0.7], shock99: true, far99: 160 });
    chunks18(R.x1, R.y1 + 0.2, R.z1, 0.6, 5, 'rock', C18.dust, C18.dustEnd, 0, 0.3); EnvironmentFX18.impact({ element: 'wind', x: R.x1, y: R.y1 + 0.3, z: R.z1, radius: 0.7, count: 5, range: 160 }); if (FXR18() < 0.5) sfx('thud', { x: R.x1, y: R.y1, z: R.z1 });
  }
  return false;
};
//# sourceURL=game/7-elements/1120_v78_wind-rodzell-s-design.js

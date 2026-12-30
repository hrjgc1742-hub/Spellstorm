/* ===== 1070_v76_9_frost-rodzell-s-line.js · 7 Elements ===== */ 'use strict';
/* ===== v76.9 → Ice ===== */
const CHILL76 = 0.8;   /* a chilled foe's speed (20% slow) */
const FR76 = { chill: 2 };
const FKEY76 = { iceShard: 1, iceSpike87: 1, u66icefield: 1, snow949: 1, slip87: 1 };   /* hits that chill */
const FRC76 = [0.66, 0.88, 1], FRW76 = [0.9, 0.96, 1];
const ICE87 = {
  ice: { R: 2.4, life: 4, max: 4, renew: 1.2, grip: 0.4 /* Rodzell's pick: was 0.15 */, tick: 0.5, dmg: 1.5, up: 0.6, down: 1.0 },
  spk: { at: 0.35, R: 1.3, dmg: 5, toss: 6.5, flyP: 1 / 3, flyAt: 0.3, far: 12, spd: 34, fdmg: 6 },
  cr: { n: [5, 5, 5], regen: [11, 11, 11], dr: 0.03, cd: 30, R: 1.4, h: 1.05, spin: 1.3 },   /* 5 snowflakes, 1 every 11 s, -3% DR, tap R instant restore (30 s CD) */
  ult: { R: 12, hit: 30, life: 10, follow: 6, wave: 0.7, gather: 2.2, tick: 0.5, dmg: 2, tapCd: 5, tapDmg: 20, tapToss: 8, tapR: 2.4 }
};
Object.assign(WULT_EL, { slip87: ['frost'], iceSpike87: ['frost'] }); Object.assign(WULT_NAME, { slip87: 'Black Ice', iceSpike87: 'Ice Spike' });
Object.assign(SP.iceShard, { name: 'Icicle', desc: 'Tap: hurl ice that slows foes by 20% for 2 s. Hold 0.5 s: giant block of ice that creates a slowing area' });

/* ---------- the chill ---------- */
function chill76(q, s) { if (q && q.state === 'alive') { q.chillT76 = Math.max(q.chillT76 || 0, FR76.chill); q.chillBy76 = s; } if (q && q.chillT76 > 0) q.chillK99 = K99(s, 'l'); }   /* (its slow, with the chiller's scroll: 2220) */
function chillFx76(m, dt) {   /* (statusFx2: crisp ice crystals & cool mist) */
  m.chillT76 -= dt;
  if (m.dist < 70 && FXR18() < dt * 9) vp18(m.pos.x + fxr83(-0.45, 0.45), m.pos.y + fxr83(0.35, 1.85), m.pos.z + fxr83(-0.45, 0.45), fxr83(-0.2, 0.2), -0.45, fxr83(-0.2, 0.2), 0.72, 0.14, 0.04, [0.82, 0.94, 1], FRW76, 0.95, 0, 0.2, 8, false, 0, PF_FLUT);
  if (m.dist < 60 && FXR18() < dt * 3.5) vp18(m.pos.x + fxr83(-0.35, 0.35), m.pos.y + 0.18, m.pos.z + fxr83(-0.35, 0.35), fxr83(-0.4, 0.4), 0.22, fxr83(-0.4, 0.4), 0.65, 0.32, 0.7, C18.mist, C18.mistEnd, 0.24, -0.2, 0.9, 7, true, 0, PF_CURL);
}
/* step 8 of damage: an Ice hit reached the bubble or health — the chill (it gets through the bubble) */
function frostHit76(s, t, key) { if (s && !s.isMon && t.state === 'alive' && (FKEY76[key] || bookOf38(s) === 'frost')) chill76(t, s); }

/* ---------- the left click: Black Ice and Ice Spikes ---------- */
function iceL87(m) { return m && !m.isMon && m.t67 && m.load && m.load.basic === 'iceShard' && line67(m, 'l') ? slotT67(m, 'l')[1] : 0; }   /* (the line's step: 0 without it) */
/* an Icicle that lands on the ground (a step of projWorld) — not on a wall or a tree */
function iceLand87(p, x, y, z) {
  if (p.defl || p.key !== 'iceShard') return;
  if (p.c87 !== undefined) { iceBurst949(p, x, y, z); return; }   /* (the charged crystal shatters and throws snow) */
  if (iceL87(p.owner) < 2) return;
  const g = groundAt(x, z, y + 0.6); if (y - g > 0.7) return;
  blackIce87(p.owner, x, g, z);
}
/* an Icicle that hit a foe standing on the ground: the ice forms at its feet (lineHit76) */
function iceHit87(s, t) {
  if (iceL87(s) < 2) return;
  const g = groundAt(t.pos.x, t.pos.z, t.pos.y + 1); if (t.pos.y - g > 0.6) return;   /* (in the air: no) */
  blackIce87(s, t.pos.x, g, t.pos.z);
}
function blackIce87(m, x, y, z) {
  const A = ICE87.ice; if (y < -0.3) return null;   /* (the sea is not iced: v48's floes are the sea's) */
  let n = 0, old = null;
  for (const E of G.p66) {
    if (E.k !== 'ice87' || E.m !== m || E.src !== 'l' || E.dead) continue;
    if (hyp(E.x - x, E.z - z) < A.renew && Math.abs(E.y - y) < 1) { E.life = E.t + A.life; if (E.sp && E.sp.S) E.sp.S.life = E.sp.S.t + A.life + 0.3; return E; }   /* on your own ice: renewed */
    n++; if (!old || E.t > old.t) old = E;
  }
  if (n >= A.max && old) old.dead = true;   /* (the oldest melts) */
  const E = { k: 'ice87', m, src: 'l', x, y, z, R: A.R, t: 0, life: A.life, sd: FXR18(), sp: iceL87(m) >= 3 ? { st: 0, fly: false, t0: 0, S: null } : null };
  G.p66.push(E);
  if (see66(x, z, 120)) {
    burst(x, y + 0.15, z, FRW76, 12, 3.2, 0.45, 0.16, -1);
    G.rings.push({ x, y, z, t: 0, life: 0.4, R: A.R * 1.15, col: FRC76, shock99: true });
    for (let i = 0; i < 4; i++) { const a = E.sd * TAU + i * (TAU / 4); G.streaks.push({ x0: x, y0: y + 0.18, z0: z, x1: x + Math.cos(a) * A.R * 0.9, y1: y + 0.4, z1: z + Math.sin(a) * A.R * 0.9, t: 0, life: 0.22, col: FRW76, w: 0.16 }); }
  }
  return E;
}
FX66.ice87 = (E, dt) => {
  if (E.dead || E.t >= E.life) { iceMelt87(E); return false; }
  const A = ICE87.ice, m = E.m, R2 = E.R * E.R;
  for (const q of G.mages) {
    if (q === m || q.state !== 'alive' || ally(q, m)) continue;
    const dx = q.pos.x - E.x, dz = q.pos.z - E.z; if (dx * dx + dz * dz > R2) continue;
    const dy = q.pos.y - E.y; if (dy > A.up || dy < -A.down) continue;   /* (jumping over it: no slip) */
    onIce87(q, m);
  }
  if (E.sp) spike87(E);
};
/* the charged Icicle is a giant crystal of ice that grows over your head as you hold */
const ISN949 = { R: 3.2, Rc: 2.0, life: 5, cap: 4, h: 3, up: 1.0, down: 1.2 };
function iceBurst949(p, x, y, z) {
  const m = p.owner; if (!m || m.isMon || p.c87 === undefined) return;
  const c = clamp(p.c87 || 0, 0, 1), g = groundAt(x, z, y + 0.6), R = ISN949.R + ISN949.Rc * c, low = y - g <= ISN949.h;
  if (see66(x, z, 150)) EnvironmentFX18.visual(() => {   /* it shatters: shards of the crystal, a spray of snow */
    chunks18(x, y, z, 0.5 + 0.5 * c, 6 + Math.round(6 * c), 'shard', FRC76, FRW76, 0.6, 0.28); snowPuff949(x, y, z, 14 + 10 * c, 4 + 3 * c, 3, 1.2);
    G.rings.push({ x, y: low ? g : y, z, t: 0, life: 0.5, R: R * 1.28, col: FRW76, shock99: true, dbl99: c > 0.5 });
    for (let i = 0; i < 6; i++) { const a = FXR18() * TAU, rr = R * fxr83(0.6, 1.05); G.streaks.push({ x0: x, y0: y + 0.25, z0: z, x1: x + Math.cos(a) * rr, y1: y + fxr83(0.6, 2.2), z1: z + Math.sin(a) * rr, t: 0, life: 0.26, col: i % 2 ? FRC76 : FRW76, w: 0.2 }); }
    flash(x, y + 0.8, z, 8 + 4 * c, FRW76, 1.4);
    sfx('frost', { x, y, z }); if (c > 0.6) sfx('shieldBreak', { x, y, z });
  });
  if (!low) return;
  if (water89(x, z, g)) { if (onIsle89()) floe89(x, z, R); return; }   /* (over water: a floe you can stand on) */
  if (g < -0.3) return;
  let n = 0, old = null;
  for (const E of G.p66) { if (E.k !== 'snow949' || E.m !== m || E.dead) continue; n++; if (!old || E.t > old.t) old = E; }
  if (n >= ISN949.cap && old) old.dead = true;
  G.p66.push({ k: 'snow949', m, x, y: g, z, R, t: 0, life: ISN949.life, sd: FXR18() });
  if (see66(x, z, 150)) EnvironmentFX18.visual(() => snowPuff949(x, g + 0.1, z, 10 + 8 * c, R * 1.4, 1.2, 1.4));   /* (the snow thrown out over the ground) */
}
FX66.snow949 = (E, dt) => {   /* foes standing in the drift are chilled */
  if (E.dead || E.t >= E.life) return false;
  const m = E.m, R2 = E.R * E.R;
  for (const q of G.mages) {
    if (q === m || q.state !== 'alive' || ally(q, m)) continue;
    const dx = q.pos.x - E.x, dz = q.pos.z - E.z; if (dx * dx + dz * dz > R2) continue;
    const dy = q.pos.y - E.y; if (dy > ISN949.up || dy < -ISN949.down) continue;
    chill76(q, m);
  }
};
function onIce87(q, m) {   /* a foe on black ice: it slips (moveMage), it is chilled, and every 0.5 s it takes 2 */
  const A = ICE87.ice;
  q.slip87 = G.time + 0.1; chill76(q, m);
  if (!(q.slipD87 > G.time)) { q.slipD87 = G.time + A.tick; damage(q, A.dmg, m, 'slip87', q.pos.x, q.pos.y + 0.3, q.pos.z); }
}
function iceMelt87(E) {
  if (E.sp && E.sp.S && E.sp.st === 1) E.sp.S.life = Math.min(E.sp.S.life, E.sp.S.t + 0.3);   /* (its spike sinks with it) */
  if (see66(E.x, E.z, 90)) burst(E.x, E.y + 0.2, E.z, FRW76, 5, 1.5, 0.5, 0.14, -0.5);
}
/* Ice Spikes: the spike rises, then (one in three) flies at the nearest foe */
function spike87(E) {
  const P = E.sp, A = ICE87.spk, m = E.m;
  if (P.st === 0 && E.t >= A.at) {
    P.st = 1; P.t0 = E.t;
    P.S = { x: E.x, y: E.y, z: E.z, t: 0, life: E.life - E.t + 0.3, yaw: E.sd * TAU, s: 0.85 }; G.spikes.push(P.S);   /* (drawn with Frost's spires, g_render) */
    spikeHit87(m, E.x, E.y, E.z, A.R, A.dmg, A.toss, 'iceSpike87');
    P.fly = rnd(0, 1) < A.flyP;   /* (the match's dice) */
    if (see66(E.x, E.z, 120)) { burst(E.x, E.y + 0.4, E.z, FRW76, 12, 4, 0.4, 0.16, 2); if (m.isPlayer || m.dist < 50) sfx('frost', E); }
  }
  if (P.st === 1 && P.fly && E.t >= P.t0 + A.flyAt) {
    P.st = 2;
    const q = nearIce87(m, E.x, E.y + 1, E.z, A.far); if (!q) { P.st = 1; P.fly = false; return; }   /* (nobody near: it stays) */
    const o = { x: E.x, y: E.y + 1.1, z: E.z }, ty = q.pos.y + (q.isMon ? (q.hitY || 1) : 1), d0 = hyp3(q.pos.x - o.x, ty - o.y, q.pos.z - o.z), lt = d0 / A.spd;
    const tx = q.pos.x + (q.vel ? q.vel.x : 0) * lt, tz = q.pos.z + (q.vel ? q.vel.z : 0) * lt;   /* (where it is going) */
    let dx = tx - o.x, dy = ty - o.y, dz = tz - o.z; const L = hyp3(dx, dy, dz) || 1; dx /= L; dy /= L; dz /= L;
    spawnProj0(m, 'spike87', 'iceSpike87', o, dx, dy, dz, A.spd, (A.far + 4) / A.spd, A.fdmg, 0.25, ICE_COL);
    P.S.life = P.S.t;   /* (it left the ground) */
    if (see66(E.x, E.z, 120)) { burst(o.x, o.y, o.z, FRW76, 8, 3, 0.3, 0.12); if (m.isPlayer || m.dist < 50) sfx('frost', o); }
  }
}
function spikeHit87(m, x, y, z, R, dmg, toss, key, out) {   /* a spike bursts up: everyone on it is hit and tossed */
  for (const q of foesIn16(m, x, y, z, R + 0.3, 2.5)) {
    const ex = q.pos.x - x, ez = q.pos.z - z, d = hyp(ex, ez) || 1, k = out || 1.5;
    damage(q, dmg, m, key, q.pos.x, q.pos.y + 0.6, q.pos.z);
    if (q.state === 'alive' && !q.isBoss) knock60(q, ex / d * k, toss, ez / d * k);
  }
}
function nearIce87(m, x, y, z, R) {   /* the nearest foe within R and in sight (a monster counts 4 m further) */
  let best = null, bd = R;
  for (const q of G.mages) {
    if (q === m || q.state !== 'alive' || ally(q, m) || Math.abs(q.pos.y - y) > 8) continue;
    const d = hyp(q.pos.x - x, q.pos.z - z) + (q.isMon ? 4 : 0); if (d >= bd) continue;
    if (!hasLOS(x, y, z, q.pos.x, q.pos.y + 1, q.pos.z)) continue;
    bd = d; best = q;
  }
  return best;
}
PK.spike87 = {   /* an ice spike flying (its look) */
  hit(p, q, x, y, z) { damage(q, p.dmg, p.owner, p.key, x, y, z); if (see66(x, z, 120)) { burst(x, y, z, FRW76, 12, 4, 0.35, 0.16); chunks18(x, y, z, 0.5, 4, 'shard', FRC76, FRW76, 0.5, 0.25); sfx('fizz', { x, y, z }); } return 'consume'; },
  world(p, x, y, z) { if (see66(x, z, 120)) { burst(x, y, z, FRW76, 10, 3, 0.3, 0.14); chunks18(x, y, z, 0.4, 4, 'shard', FRC76, FRW76, 0.5, 0.22); } },
  trail(p) { if (FXR18() < 0.5) part(p.x, p.y, p.z, fxr83(-0.3, 0.3), fxr83(-0.2, 0.3), fxr83(-0.3, 0.3), 0.35, 0.14, 0.03, 0.85, 0.95, 1, 0.8, 0, 1); },
  draw(p, x, y, z, a) { sprite(x, y, z, 0.55, 0.7, 0.9, 1, 0.5 * a); }
};

/* ---------- the right click: the Snowflake Shield, a passive (v87-Frost Crystals) ---------- */
Object.assign(SP, { p6frost: { el: 'frost', name: 'Snowflake Shield', cost: 0, cd: 30, range: 999, spd: 0, desc: 'Passive: 5 snowflakes (-3% damage taken), 1 regenerates every 11 s. Tap: instantly regenerate all 5 (30 s CD)' } });
SELF16.p6frost = 1;
const PAS87 = {};   /* Snowflake Shield is now passive + active instant-regen tap! */
function iceR87(m) { return m && m.load && m.load.combo === 'p6frost' ? (m.t67 && line67(m, 'r') ? slotT67(m, 'r')[1] : 1) : 0; }   /* (strictly Frost: Ice's Snowflake Shield) */
function iceRegen87(m, st) { return ICE87.cr.regen[st - 1]; }   /* (a regrowth time — the scroll no longer speeds it) */
/* (update): the snowflakes grow back one at a time — one every 8 s */
function tickIce87() {
  for (const m of G.mages) {
    if (m.isMon) continue;
    const st = m.state === 'alive' ? iceR87(m) : 0;
    if (!st) { if (m.ice87) m.ice87 = null; continue; }
    let C = m.ice87;
    if (!C || C.st !== st) {   /* (the start, or a new step: all of them) */
      const n = ICE87.cr.n[st - 1], cap = wardCap9411(m, 'r'); C = m.ice87 = { st, n, c: [], nx: 0, a: C ? C.a : ((m.id | 0) * 0.71) % TAU };
      for (let i = 0; i < n; i++) C.c.push({ up: true, t: -9, hp: cap, mx: cap });   /* (each its store) */
    }
    let down = 0; for (const c of C.c) if (!c.up) down++;
    if (!down) { C.nx = 0; continue; }
    const rg = iceRegen87(m, st);
    if (!(C.nx > 0)) C.nx = G.time + rg;
    if (G.time >= C.nx) { for (const c of C.c) if (!c.up) { c.up = true; grown87(m, C, c); break; } C.nx = down > 1 ? G.time + rg : 0; }
  }
}
/* where crystal i is: round you, just outside your bubble, turning slowly */
const _ic87 = { x: 0, y: 0, z: 0, a: 0 };
function crystalAt87(m, C, i, o) {
  const R = ICE87.cr, a = C.a + G.time * R.spin + i / C.n * TAU;
  o.x = m.pos.x + Math.cos(a) * R.R; o.z = m.pos.z + Math.sin(a) * R.R; o.y = m.pos.y + R.h + 0.1 * Math.sin(G.time * 2.2 + i * 1.7); o.a = a; return o;
}
function grown87(m, C, c) {
  c.hp = c.mx = wardCap9411(m, 'r');   /* (it grows back whole) */
  if (!see66(m.pos.x, m.pos.z, 60)) return;
  const P = crystalAt87(m, C, C.c.indexOf(c), _ic87); burst(P.x, P.y, P.z, FRW76, 5, 1.2, 0.3, 0.1);
}
function iceTap87(m) {
  const C = m && m.ice87; if (!C) return false;
  if (!C.c.some(q => !q.up || q.hp < q.mx - 0.01)) return false;
  const cap = wardCap9411(m, 'r');
  for (const q of C.c) { q.up = true; q.hp = q.mx = cap; q.t = -9; }
  C.nx = 0;
  if (m.isPlayer || m.dist < 90) {
    burst(m.pos.x, m.pos.y + 1.1, m.pos.z, FRW76, 18, 4.2, 0.45, 0.18, -2);
    G.rings.push({ x: m.pos.x, y: m.pos.y + 0.08, z: m.pos.z, t: 0, life: 0.42, R: 3.4, col: FRW76, shock99: true });
    flash(m.pos.x, m.pos.y + 1.1, m.pos.z, 5.5, FRC76, 1.3);
    sfx('frost', m.pos); if (m.isPlayer) sfx('chargeFull', m.pos);
  }
  return true;
}
BOTR66.p6frost = (b) => { const C = b.ice87; if (!C) return false; const down = C.c.filter(q => !q.up || q.hp < q.mx * 0.5).length; return down >= 2 || (down >= 1 && b.hp < b.maxHp * 0.55); };

/* ---------- the ultimate: Ice Field → Spike Field → Glacier Spike, one cast (whole76: its parts are timed in the first) — the ---------- */
ULT66.u10iceage = { id: 'icefield', name: 'Snow Field', el: 'frost', range: 45, whole76: true, desc: '', cast() {} };   /* (its words and its cast) */
ULT66.u10winter = { id: 'spikefield', name: 'Spike Field', el: 'frost', range: 45, desc: 'Spikes burst from the ice under foes on it, each foe once a second: 10 and a toss', cast() {} };
ULT66.u10yeti = { id: 'glacier', name: 'Glacier Spike', el: 'frost', range: 45, desc: 'A giant spike of ice bursts from the heart of the field: up to 45, throwing everyone near it high', cast() {} };
//# sourceURL=game/7-elements/1070_v76_9_frost-rodzell-s-line.js

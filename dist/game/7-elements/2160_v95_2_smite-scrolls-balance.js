/* ===== 2160_v95_2_smite-scrolls-balance.js · 7 Elements ===== */ 'use strict';
/* ===== Smite flies; the whole ultimate from a scroll; Light's halo, Storm and Shadow ===== */
const SMITE95 = { spd: 210, reach: 90, r: 0.3, gold: [1, 0.84, 0.42], white: [1, 0.97, 0.86] };
SP.lightBolt.spd = SMITE95.spd;
SP.lightBolt.desc = 'A bolt of light that flies almost at once from what you hold. Hold 0.5 s: a Sunbeam where you aim';
/* (canonical SHD76.sac.pay = 0.05 set in 1100) */

/* ---------- Smite: a bolt, not a ray ---------- */
TAP34.lightBolt = function (m, id, o, dx, dy, dz, ax, ay, az, lv, M, col, P) {   /* (the only one — the v77 ray and v79's look of it are gone) */
  if ((m._chg || 0) >= CHG_MIN) return sunbeam88(m, ax, ay, az, M, m._chg);   /* the hold: Sunbeam */
  if (!P) return false;
  const p = P('smite95', SMITE95.spd, SMITE95.reach / SMITE95.spd, 6, SMITE95.r);
  p.col = SMITE95.gold; p.pn95 = 2; p.hit95 = []; p.first95 = null; p.st95 = step79(m);
  if (typeof pulse949 === 'function') pulse949(m, 'light');
  sfx('holy', o); return true;
};
PK.smite95 = {
  pre: true,   /* (as the ray did: damage itself takes care of the bubble) */
  hit(p, q, x, y, z) {
    if (p.hit95.includes(q)) return 'pass';
    p.hit95.push(q);
    const m = p.owner, first = !p.first95; if (first) p.first95 = q;
    damage(q, p.dmg, m, p.key, x, y, z);   /* every hit the same 14 — Focus's climb (+8% a hit in a row, to +40%) is gone: Fracture instead */
    const n = fracHit98(m, q); if (first) { p.f95 = n / FRAC98.max; radHit88(m, q); }   /* (the first and the foe behind it both crack) */
    if (see66(x, z, 150)) { const f = p.f95 || 0; sprite(x, y, z, 0.95 + 0.5 * f, 1, 0.9, 0.6, 0.92, false, 5); burst(x, y, z, SMITE95.gold, 8, 4, 0.3, 0.16, -2, 'light'); flash(x, y, z, 4, SMITE95.gold, 1); }
    return p.hit95.length >= p.pn95 ? 'consume' : 'pass';
  },
  world(p, x, y, z) { if (see66(x, z, 150)) { sprite(x, y, z, 0.72, 1, 0.9, 0.6, 0.85, false, 5); burst(x, y, z, SMITE95.gold, 6, 3, 0.25, 0.12, -2, 'light'); } },   /* (a miss costs nothing — Fracture stays on the foe) */
  expire(p) {},
  trail(p) { if (Math.random() < 0.5) part(p.x, p.y, p.z, rnd(-0.3, 0.3), rnd(-0.3, 0.3), rnd(-0.3, 0.3), 0.18, 0.1, 0.02, 1, 0.92, 0.65, 0.9, 0, 0); },
  draw(p, x, y, z, a) {   /* a short streak of gold with a white core (no Focus to whiten it) */
    const f = p.f95 || 0, L = 0.016, G1 = SMITE95.gold, W = SMITE95.white;
    beam(x, y, z, x - p.vx * L, y - p.vy * L, z - p.vz * L, 0.3 * (1 - 0.3 * f), G1[0], G1[1], G1[2] + 0.3 * f, 0.55 * a, 0, 0);
    beam(x, y, z, x - p.vx * L * 0.8, y - p.vy * L * 0.8, z - p.vz * L * 0.8, 0.09, W[0], W[1], W[2], a, 0, 0);
    sprite(x, y, z, 0.58 + 0.22 * f, 1, 0.88, 0.5, 0.88 * a); sprite(x, y, z, 0.26, 1, 1, 0.95, a, false, 5);
  },
  solid(p) { instDir15('shard', p.x, p.y, p.z, 0.24, p.vx, p.vy, p.vz, G.time * 10, SMITE95.white, 0.9, 0.55, 0.55, 2.2); }
};

/* ("light is not stopped by a spell in the air" — the clashable17 wrap is gone with the clashes) */

/* ---------- Fracture (Rodzell, 3 Dec: "since light is too fast.) ---------- */
const FRAC98 = { shred: 8, max: 5, life: 4, cap: 0.7, blind: 1.5, immune: 8, botSight: 9, botErr: 3, floor: 0.5 };
function fracN98(m) { const F = m && m.frac98; return F && m.state === 'alive' && G.time - F.t <= FRAC98.life ? F.n : 0; }
function fracLeft98(m) { return fracN98(m) > 0 ? FRAC98.life - (G.time - m.frac98.t) : 0; }
function fracCap98(m) { return fracN98(m) > 0 ? FRAC98.cap : 1; }   /* (the share of its bubble a mage's mending reaches) */
function blind98(m) { return !!m && m.state === 'alive' && m.blind98 > G.time; }
/* a Smite hit on q: one more crack; at five, a blind if q's 8 s are up (and the Spotlight) — the stacks q has now */
function fracHit98(m, q) {
  if (!q || q.isMon || q.state !== 'alive' || !q.load) return 0;
  let F = q.frac98; if (!F || G.time - F.t > FRAC98.life) F = q.frac98 = { n: 0, t: G.time, by: m };
  F.n = Math.min(FRAC98.max, F.n + 1); F.t = G.time; F.by = m; F.k99 = K99(m, 'l');   /* (the cracker's scroll sets how deep) */
  if (F.n >= FRAC98.max) {
    if (m && m.load) spot77(m, q);
    if (!(q.blindImm98 > G.time)) {
      q.blindDur99 = FRAC98.blind;   /* (a duration — 1.5 s whatever the scroll; the crack's depth still scales) */ q.blind98 = G.time + q.blindDur99; q.blindImm98 = G.time + FRAC98.immune; q.blindBy98 = m;
      if (q.ai) { q.ai.think = 0; q.ai.reactT = Math.max(q.ai.reactT || 0, 0.25); }   /* (a rival goes blind at once: it looks again now, a moment lost) */
      if (q.isPlayer) { sfx('holy'); G.shake = Math.max(G.shake, 0.15); }
      if (see66(q.pos.x, q.pos.z, 150)) { flash(q.pos.x, q.pos.y + 1.7, q.pos.z, 6, [1, 0.95, 0.8], 1.2); burst(q.pos.x, q.pos.y + 1.7, q.pos.z, [1, 0.93, 0.7], 14, 4, 0.4, 0.14, -1, 'plain'); }
    }
  }
  return F.n;
}
/* the glare a blind mage gives off (seen by everyone near): a soft white sun over the eyes */
DRAWM66.push(m => {
  if (!blind98(m) || m === focusMage()) return;
  const k = Math.min(1, (m.blind98 - G.time) / 0.4), H = m.P && m.P.head, w = 0.6 + 0.15 * Math.sin(G.time * 13);   /* (the head bone: up its own axis to the eyes) */
  const x = H ? H[12] + H[4] * 0.16 : m.pos.x, y = H ? H[13] + H[5] * 0.16 : m.pos.y + 1.68, z = H ? H[14] + H[6] * 0.16 : m.pos.z;
  sprite0(x, y, z, w, 1, 0.95, 0.78, 0.75 * k); sprite0(x, y, z, 0.25, 1, 1, 1, 0.9 * k);
});
/* blinded (the HUD, over the world, the plates and the map — under your own bars and buttons) */
function blindGlare98(p) {
  if (!blind98(p)) return;
  const fk = clamp(G.opts && G.opts.flash !== undefined ? G.opts.flash : 1, 0, 1) * (G.opts && G.opts.rm ? 0.45 : 1);
  if (fk < 0.02) return;
  const e = G.time - (p.blind98 - (p.blindDur99 || FRAC98.blind)), left = p.blind98 - G.time, a = clamp(Math.min(e / 0.12, left / 0.45), 0, 1) * fk;
  if (!(a > 0.01)) return;
  const cx = HW / 2, cy = HH / 2, s = Math.min(HW, HH), far = hyp(HW, HH) / 2, pulse = G.opts && G.opts.rm ? 0 : Math.sin(G.time * 9), r0 = s * (0.085 + 0.01 * pulse), r1 = s * 0.33;
  const g = hx.createRadialGradient(cx, cy, r0, cx, cy, far);
  g.addColorStop(0, 'rgba(255,250,232,0)'); g.addColorStop(clamp((r1 - r0) / (far - r0), 0.05, 0.9), `rgba(255,246,220,${(0.94 * a).toFixed(3)})`); g.addColorStop(1, `rgba(255,253,244,${(0.99 * a).toFixed(3)})`);
  hx.fillStyle = g; hx.fillRect(0, 0, HW, HH);
  hx.save(); hx.globalCompositeOperation = 'lighter';   /* four soft shafts from the corners */
  for (let i = 0; i < 4; i++) {
    const X = i % 2 ? HW : 0, Y = i > 1 ? HH : 0, rg = hx.createRadialGradient(X, Y, 0, X, Y, far * (0.95 + (G.opts && G.opts.rm ? 0 : 0.08 * Math.sin(G.time * 5 + i))));
    rg.addColorStop(0, `rgba(255,236,190,${(0.5 * a).toFixed(3)})`); rg.addColorStop(1, 'rgba(255,236,190,0)'); hx.fillStyle = rg; hx.fillRect(0, 0, HW, HH);
  }
  hx.restore();
  if (e < 0.22 && !(G.opts && G.opts.rm)) { hx.fillStyle = `rgba(255,255,255,${(0.9 * fk * (1 - e / 0.22)).toFixed(3)})`; hx.fillRect(0, 0, HW, HH); }   /* (the flash as it strikes) */
}

/* ---------- Light: Radiance's halo — a shield piece by the one rule ---------- */
const HALO95 = { col: '#fff0b0', glow: [1, 0.86, 0.5] };
function halo95(t) { const H = t && t.halo95; if (!H) return null; if (H.m !== t || !(H.hp > 0.01) || G.time > H.until || t.state !== 'alive') { t.halo95 = null; return null; } return H; }
/* what the halo soaks of a hit, first (ward9411): what is left */
function haloSoak95(t, amt) {
  const H = halo95(t);
  if (H && amt > 0) {
    amt -= soak9411(t, H, amt, HALO95.col);
    const seen = see66(t.pos.x, t.pos.z, 120);
    if (H.hp <= 0.01) { t.halo95 = null; if (seen) { burst(t.pos.x, t.pos.y + 1.3, t.pos.z, HALO95.glow, 18, 5, 0.45, 0.16, -2, 'plain'); flash(t.pos.x, t.pos.y + 1.4, t.pos.z, 6, HALO95.glow, 1.3); sfx('shieldBreak', t.pos); } }
    else if (seen) burst(t.pos.x, t.pos.y + 1.3, t.pos.z, HALO95.glow, 6, 2.5, 0.3, 0.1, -2, 'plain');
  }
  return amt;
}
/* its look: a soft gold glow round you (fuller, brighter) and a thin halo over your head; it flares as it soaks */
hook83('draw.fx', far => {
  for (const m of G.mages) {
    const H = m.halo95; if (!H || m.state !== 'alive' || G.time > H.until || m.dist > Math.min(far, 90)) continue;
    const k = wardFull9411(H), fl = wardFlare9411(H), e = Math.min(1, (H.until - G.time) * 2), y = m.pos.y;
    sprite(m.pos.x, y + 1.15, m.pos.z, 1.9 + 0.4 * fl, 1, 0.86, 0.5, (0.12 + 0.18 * k + 0.35 * fl) * e);
  }
});
SOLID15.push(far => {
  for (const m of G.mages) {
    const H = m.halo95; if (!H || m.state !== 'alive' || G.time > H.until || m.dist > Math.min(far, 70)) continue;
    const k = wardFull9411(H), fl = wardFlare9411(H);
    instYaw15('ring', m.pos.x, m.pos.y + 2.32 + 0.04 * Math.sin(G.time * 3), m.pos.z, 0.26 + 0.04 * fl, G.time * 1.2, 0, 0, HALO95.glow, 0.6 + 0.4 * k + fl, 1, 1, 1);
  }
});

/* ---------- (stale WORDS9412 overrides for Light, Storm, and Shadow removed — canonical text lives in WORDS9412/SHEET96/SHORT99) ---------- */
//# sourceURL=game/7-elements/2160_v95_2_smite-scrolls-balance.js

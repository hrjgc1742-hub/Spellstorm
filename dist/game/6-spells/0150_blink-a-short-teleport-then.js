/* ===== 0150_blink-a-short-teleport-then.js · 6 Spell Engine ===== */ 'use strict';
/* ===== The Dash: Shift — stamina-based (100 max, 50 per full dash = 2 dashes; partial dash when <50 travels proportionally & locks until full!) ===== */
const BLINK_D = 9, BLINK_CD = 5, DASH14 = { v: 36, t: 0.25 };
const STAM = { max: 100, cost: 50, regen: 10, delay: 0.65, minFrac: 0.15 };
function stamRate99(m) { return STAM.regen / (hasPerk25(m, 'boots', 'blink') ? PK25.dash : 1); }
function canDash99(m, minStam) { return !!m && m.state === 'alive' && !m.stamLock && (m.stamina === undefined ? STAM.max : m.stamina) > (minStam === undefined ? 2 : minStam); }
function blinkMage(m, dx, dz) {
  if (m.stamina === undefined) { m.stamina = m.maxStam = STAM.max; m.stamLock = false; m.stamDelay = 0; }
  if (m.state !== 'alive' || m.stamLock || m.stamina <= 2 || m.rootT > 0 || m.rope25) { if (m.isPlayer && G.state === 'play' && typeof shake78 === 'function') shake78('blink'); return false; }
  let l = hyp(dx, dz); if (l < 0.1) { dx = Math.sin(m.yaw); dz = Math.cos(m.yaw); l = 1; } dx /= l; dz /= l;
  let frac = 1;
  if (m.stamina >= STAM.cost) {
    m.stamina -= STAM.cost;
    if (m.stamina <= 0.01) { m.stamina = 0; m.stamLock = true; }
  } else {
    frac = clamp(m.stamina / STAM.cost, STAM.minFrac, 1);
    m.stamina = 0; m.stamLock = true;   /* short dash locks until stamina refills to full! */
  }
  const dur = DASH14.t * frac;
  m.stamDelay = STAM.delay; m.blinkCd = m.stamLock ? (m.maxStam - m.stamina) / stamRate99(m) : 0;
  wear25(m, 'boots', WEAR25.dash * frac); m.blinks++; m.blink97 = G.mt; m.dash14 = G.time + dur; m.dsx14 = dx; m.dsz14 = dz;
  if (m.dist < 100 || m.isPlayer) { dashFx19(m, dx, dz, 0); sfx('blink', m.pos); }
  ghosts19(m, Math.max(0.08, dur));
  blink60(m, dx, dz);
  rec862Blink(m); blinkDecay76(m, m.pos.x, m.pos.y, m.pos.z);
  return true;
}
/* ---------- the dash's look (v2.19: it was a few thin lines) — afterimages of you in your element's colour, a kick-off, a puff where you stop ---------- */
const GH19 = { every: 0.045, life: 0.3, n: 7, a: 0.7, far: 70 };
function elCol19(m) { const s = m && m.load && SP[m.load.basic], E = s && ELEM[s.el]; return E ? mixc(E.col, W18, 0.25) : [0.82, 0.6, 1]; }
/* afterimages for dur s: a copy of the pose every 45 ms (taken as you are drawn: snapGh19) */
function ghosts19(m, dur) { if (m.isMon || !(m.isPlayer || m.dist < GH19.far)) return; const D = m.gh19 || (m.gh19 = { L: [], next: 0, until: 0 }); D.until = G.time + dur; D.next = 0; D.col = elCol19(m); }
function snapGh19(m, S) {
  const D = m.gh19; if (!D || G.time > D.until || G.time < D.next) return; D.next = G.time + GH19.every;
  let g = null; for (const q of D.L) if (G.time - q.t > GH19.life) { g = q; break; }
  if (!g) { if (D.L.length >= GH19.n) return; D.L.push(g = { b: new Float32Array(BONES15.length), t: 0, S: null }); }
  g.b.set(BONES15); g.t = G.time; g.S = S;
}
/* drawn after the mages (the characters' program bound): each afterimage see-through, lit by its colour, fading */
function drawGh19(u) {
  let on = false;
  for (const m of G.mages) { const D = m.gh19; if (!D || G.time - D.until > GH19.life) continue;
    for (const g of D.L) { const age = G.time - g.t; if (age > GH19.life || !g.S) continue;
      if (!on) { on = true; gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); }
      const f = 1 - age / GH19.life, c = D.col; gl.uniform3f(u.uTint, c[0] * 0.25, c[1] * 0.25, c[2] * 0.25); gl.uniform3f(u.uEmit, c[0] * 0.95, c[1] * 0.95, c[2] * 0.95); gl.uniform1f(u.uAlpha, GH19.a * f * f);
      gl.uniformMatrix4fv(u['uBones[0]'], false, g.b); drawMesh(g.S); } }
  if (on) { gl.depthMask(true); gl.disable(gl.BLEND); gl.uniform3f(u.uTint, 1, 1, 1); gl.uniform3f(u.uEmit, 0, 0, 0); gl.uniform1f(u.uAlpha, 1); }
}
/* the kick-off (end 0) or the stop (end 1): a ring at your feet, dust thrown back the way you came */
function dashFx19(m, dx, dz, end) {
  const x = m.pos.x, y = groundAt(m.pos.x, m.pos.z, m.pos.y + 0.5), z = m.pos.z, c = elCol19(m);
  if (Math.abs(m.pos.y - y) < 1.2) G.rings.push({ x, y: y + 0.05, z, t: 0, life: end ? 0.3 : 0.4, R: end ? 1.4 : 2.4, col: c });
  look83(() => { for (let i = 0; i < (end ? 5 : 9); i++) { const a = Math.atan2(-dx, -dz) + fxr83(-0.9, 0.9), v = fxr83(3, 7) * (end ? 0.5 : 1);
    part(x + Math.sin(a) * 0.4, y + 0.15, z + Math.cos(a) * 0.4, Math.sin(a) * v, fxr83(0.6, 2), Math.cos(a) * v, fxr83(0.4, 0.7), 0.35, 1.1, C18.dust[0], C18.dust[1], C18.dust[2], 0.55, -0.5, 1.4, true); } });
}
function projWorldCore(p, x, y, z) {   /* (the rest of a projectile hitting the world: projWorld) */
  if (p.defl) { burst(x, y, z, p.col, 4, 2, 0.25, 0.12); return; }
  if (PK[p.k] && PK[p.k].world) { PK[p.k].world(p, x, y, z); return; }
  switch (p.k) {
    case 'fireball': explode(x, y, z, p.R, p.dmg, p.owner, p.key, p.burn, p.col); break;
    default: burst(x, y, z, p.col, 7, 3, 0.3, 0.15); sfx('fizz', { x, y, z });
  }
}
function projExpire(p) {
  if (p.defl) return;
  if (PK[p.k] && PK[p.k].expire) { PK[p.k].expire(p); return; }
  if (p.k === 'fireball') { explode(p.x, p.y, p.z, p.R, p.dmg, p.owner, p.key, p.burn, p.col); }
  else burst(p.x, p.y, p.z, p.col, 5, 2, 0.3, 0.15);
}
/* every burn lingers exactly 2 s; a higher spell level (or a charged / ultimate source) burns hotter, never longer */
const BURN_T = 2;
function spellMul(o, key) { if (!o || !o.load || !o.lv) return 1; for (const s of ['basic', 'combo']) if (o.load[s] === key) return LV_DMG[o.lv[s] - 1] * (1); return 1; }
function ignite(m, t, owner, mul) {
  if (typeof mul === 'string') mul = spellMul(owner, mul);
  const dps = 5 * (mul || 1) * (t > 2.5 ? 1.25 : 1);
  if (!(m.burnT > 0)) { m.burnAb76 = false; m.burnEm76 = false; m.burnAcc = 0; }
  else if (dps > m.burnDps) m.burnEm76 = false;   /* non-Fire stronger burn must not inherit Fire bubble-bypass */
  m.burnDps = m.burnT > 0 ? Math.max(m.burnDps, dps) : dps; m.burnT = Math.max(m.burnT, BURN_T * (hasPerk25(m, 'cape', 'ember') ? PK25.ember : 1)); m.burnBy = owner;
}
function areaHitCore(x, y, z, R, dmg, owner, key, burn, direct) {   /* (then walls, blasts and scars: areaHit) */
  for (const m of G.mages) {
    if (m.state !== 'alive' || m === owner || ally(m, owner)) continue;
    const cy = m.isMon ? m.hitY : 1, dx = m.pos.x - x, dy = m.pos.y + cy - y, dz = m.pos.z - z, d = Math.max(0, Math.sqrt(dx * dx + dy * dy + dz * dz) - (m.isMon ? m.hitR - 0.6 : 0));
    if (d > R + 0.6) continue;
    if (m !== direct && d > 1.6 && !hasLOS(x, y + 0.4, z, m.pos.x, m.pos.y + cy + 0.1, m.pos.z)) continue;
    const k = 1 - 0.55 * clamp(d / R, 0, 1), hd = hyp(dx, dz) || 1;
    const th = damage(m, dmg * k, owner, key, m.pos.x - dx / hd * 0.45, m.pos.y + 1.1, m.pos.z - dz / hd * 0.45);
    const kb = th > 0 ? 1 : 0.35;
    if (burn && th > 0) ignite(m, burn, owner, key);
    knock60(m, dx / hd * 7 * k * kb, th > 0 ? 5 * k : 0, dz / hd * 7 * k * kb);   /* (a blast staggers) */
  }
}
function explode(x, y, z, R, dmg, owner, key, burn, col, direct, col2) {
  areaHit(x, y, z, R, dmg, owner, key, burn, direct);
  kick69(x, y, z, R * 1.8 + 1, 9);   /* rubble, loot, flags, ropes and bodies are thrown */
  fxExplosion(x, y, z, R, col || [1, 0.5, 0.15], col2);
  flash(x, y + 1, z, R * 2.6, col || [1, 0.5, 0.15], 2.6);
  const cd = hyp3(cam.x - x, cam.y - y, cam.z - z);
  G.shake = Math.max(G.shake, clamp(1 - cd / (R * 9), 0, 1) * (R > 6 ? 1.0 : 0.55));
  sfx(R > 6.5 ? 'bigboom' : 'boom', { x, y, z });
}
/* towers are real shelter: anything that falls from the sky lands on the first roof or floor above the target spot */
function roofTop(x, y, z) {
  for (let h = y + 30; h > y + 2.2; h -= 0.25) if (pointBlocked(x, h, z)) return h + 0.3;
  return 0;
}
function updateZones(dt) {
  for (let i = G.zones.length - 1; i >= 0; i--) {
    const Z = G.zones[i]; Z.t += dt; Z.tick -= dt;
    const near = hyp(Z.x - cam.x, Z.z - cam.z) < 170;
    if (Z.k === 'lava') {
      if (near) look83(() => { if (Math.random() < 0.5) { const a = rnd(0, TAU), r = Math.sqrt(Math.random()) * Z.R; part(Z.x + Math.cos(a) * r, Z.y + 0.15, Z.z + Math.sin(a) * r, 0, rnd(0.5, 2), 0, rnd(0.4, 0.8), 0.25, 0.05, 1, rnd(0.3, 0.6), 0.08, 1, 0, 1); } });
      if (Z.tick <= 0) { Z.tick = 0.5; for (const m of G.mages) { if (m === Z.owner || ally(m, Z.owner) || m.state !== 'alive' || hyp(m.pos.x - Z.x, m.pos.z - Z.z) > Z.R || m.pos.y - Z.y > 1.2 || m.pos.y - Z.y < -1.5) continue; if (damage(m, Z.dmg, Z.owner, 'eruption', m.pos.x, m.pos.y + 0.4, m.pos.z) > 0) ignite(m, 1.5, Z.owner, 'eruption'); } }
    }
    if (ZK[Z.k]) ZK[Z.k](Z, dt, near);
    if (Z.t >= Z.life) G.zones.splice(i, 1);
  }
}
//# sourceURL=game/6-spells/0150_blink-a-short-teleport-then.js

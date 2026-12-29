/* ===== 0260_v12_ultimates-aim-assist.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Ultimates + aim assist ===== */
const ULT_MAX = 100;   /* (m.ult: how far back the ultimate is, 0-100) */
const ULT_KEY = {}; /* an ultimate's damage key: the burns and arcs it sets off count 60% (damage, step 2; filled by castUltPath66) */
function ultElem(m) { return SP[m.load.basic].el; }
function ultOf(m) { return ultInfo66(m) || { name: 'Ultimate', short: 'Ultimate', sub: '' }; }   /* (a path's own ultimate) */ /* name, short name and blurb for the HUD (ultInfo) */
/* after a hit reached the shield or health */
function ultMeter8(t, s, key) {
  if (ULT_KEY[key]) { t.ultHitT = G.time; t.ultBy = s; if (s) s.ultHitS = G.time; }
}
function ultReadyMsg(p) { if (!ultOwned68(p)) return; sfx('chargeFull', p.pos); }
function foesNear(m, x, z, R, los) { const out = []; for (const q of G.mages) { if (q === m || q.state !== 'alive' || ally(q, m) || hyp(q.pos.x - x, q.pos.z - z) > R) continue; if (los && !hasLOS(m.pos.x, m.pos.y + 1.4, m.pos.z, q.pos.x, q.pos.y + 1.2, q.pos.z)) continue; out.push(q); } return out; }

/* an ultimate that can't go yet (dead, still charging, frozen, stunned): the player hears why (castUltPath66) */
function castUltCore(m, ax, ay, az) {
  if (m.state !== 'alive' || (m.ult || 0) < ULT_MAX) { if (m.isPlayer && m.state === 'alive') { sfx('denied'); if (G.time - (G.ultMsgT || 0) > 1.5) { G.ultMsgT = G.time; } shake78('ult'); }   /* (charging: the button shakes, it shows the %) */ }
  return false;
}
function updateUlts(dt) {
  for (const m of G.mages) {
    if (m.isMon || m.state !== 'alive') continue;
    ultTurn9411(m, dt);   /* (back 60 s after it has run its course; it was 0.22 a second, and the hits) */
  }
}

/* ---------- aim assist ---------- */
const ASSIST = [null, { cone: 0.055, pull: 3, lead: 0.85, stick: 0.75 }, { cone: 0.1, pull: 6.5, lead: 1, stick: 0.55 }];   /* (lead was 0.5 and 0.9 — half the way to a running mage hit 0-8% of shots at 20 m) */
function aimAssistTick(dt) {
  const A = ASSIST[G.opts.aim | 0], P = G.player; G.assist = null; if (!A || !P || P.state !== 'alive') return;
  let best = null, bs = 1;
  for (const m of G.mages) {
    if (m === P || m.state !== 'alive' || ally(m, P)) continue;
    const ty = m.pos.y + (m.isMon ? m.hitY : 1.15), dx = m.pos.x - cam.x, dy = ty - cam.y, dz = m.pos.z - cam.z, d = hyp3(dx, dy, dz);
    if (d > 95 || d < 2.5) continue;
    const ca = (dx * cam.fx + dy * cam.fy + dz * cam.fz) / d; if (ca < 0.95) continue;
    const ang = Math.acos(Math.min(1, ca)), cone = A.cone + Math.atan2(m.isMon ? m.hitR : 0.55, d), sc = ang / cone;
    if (sc >= bs || !hasLOS(cam.x, cam.y, cam.z, m.pos.x, ty, m.pos.z) || (typeof SMOKE25 !== 'undefined' && SMOKE25.length && hidden25(P, m))) continue;
    bs = sc; best = { m, ty };
  }
  if (!best) return;
  const m = best.m; G.assist = m;
  const dx = m.pos.x - cam.x, dz = m.pos.z - cam.z, dy = best.ty - cam.y, k = Math.min(1, A.pull * dt * (1 - 0.5 * bs));
  cam.yaw = angWrap(cam.yaw + angWrap(Math.atan2(dx, dz) - cam.yaw) * k);
  cam.pitch = clamp(cam.pitch + (Math.atan2(dy, hyp(dx, dz)) - cam.pitch) * k, -1.3, 0.95);
}
function assistAim(p, slot) {
  const A = ASSIST[G.opts.aim | 0], t = G.assist;
  if (!A || !t || t.state !== 'alive') return AIM;
  const ty099 = q => q.pos.y + (q.isMon ? q.aimY || q.hitY : 1.15);
  if (slot === 'ult') return { x: t.pos.x + t.vel.x * 0.25 * A.lead, y: ty099(t), z: t.pos.z + t.vel.z * 0.25 * A.lead };
  const id = p.load[slot], sp = SP[id] || {}, o = castOrigin(p, { x: 0, y: 0, z: 0 });
  const ty = ty099(t), d = hyp3(t.pos.x - o.x, ty - o.y, t.pos.z - o.z);
  const ft = sp.spd > 0 ? d / (sp.spd * boltSpd837(p, id)) : 0.25;   /* (Pierce's orb flies faster than its table says) */
  const ground = !(sp.spd > 0) && !sp.aimBody && id !== 'spark';
  return { x: t.pos.x + t.vel.x * ft * A.lead, y: ground ? t.pos.y : ty, z: t.pos.z + t.vel.z * ft * A.lead };
}

/* ---------- HUD + visuals ---------- */
function drawUltButton(p, x, y) {   /* the ultimate's box (v2.14: a box as the rest — its charge a sweep that clears, lit gold when ready) */
  const R = HL78.RQ, x0 = x - R, y0 = y - R, s = 2 * R;
  if (!ultOwned68(p)) {   /* locked: a lock */
    box14(hx, x0, y0, s, { dim: true });
    hx.fillStyle = 'rgba(255,226,160,0.55)'; rr(x - 7, y - 2, 14, 11, 2.5); hx.fill(); hx.strokeStyle = 'rgba(255,226,160,0.55)'; hx.lineWidth = 2.2; hx.beginPath(); hx.arc(x, y - 3, 4.6, Math.PI, 0); hx.stroke();
    return;
  }
  const iceF = G.p66 && G.p66.find(e => e.k === 'iceF89' && e.m === p && !e.end), faeE = faeOn88(p) ? p.fae9411 : null;
  const u = clamp((p.ult || 0) / ULT_MAX, 0, 1), col = ELEM[ultElem(p)].col, ready = u >= 1 || (!!iceF && !(iceF.pulseCd > 0)), run = !ready && !iceF && ultRun9411(p);
  box14(hx, x0, y0, s, { on: ready });
  if (run || iceF || faeE) { hx.save(); rrPath9410(hx, x0, y0, s, s, s * 0.09); hx.clip(); const g = hx.createRadialGradient(x, y, R * 0.15, x, y, R * 1.3); g.addColorStop(0, cssCol(col, 0)); g.addColorStop(1, cssCol(col, 0.45)); hx.fillStyle = g; hx.fillRect(x0, y0, s, s); if (iceF) { hx.fillStyle = 'rgba(180,235,255,0.92)'; hx.fillRect(x0, y0 + s - 3, s * clamp(1 - iceF.t / ICE87.ult.life, 0, 1), 3); } else if (faeE) { hx.fillStyle = 'rgba(125,255,154,0.95)'; hx.fillRect(x0, y0 + s - 3, s * clamp(1 - faeE.t / faeE.dur, 0, 1), 3); } hx.restore(); }
  hudIcon18(ultIcon9410(p) || 'u8boom', x, y, s * 0.3);   /* the ultimate's own picture (its last part's) */
  if (iceF && iceF.pulseCd > 0.01) { boxCd14(x0, y0, s, clamp(iceF.pulseCd / ICE87.ult.tapCd, 0, 1)); txt(iceF.pulseCd.toFixed(1), x, y, 14, '#dff6ff', 'center', 800); }
  else if (!ready && !run && !iceF) { boxCd14(x0, y0, s, 1 - u); const t = ultLeft9411(p); txt(t >= 10 ? String(Math.ceil(t)) : t.toFixed(1), x, y, t >= 10 ? 15 : 14, '#fff', 'center', 800); }
  frame9410(hx, x0, y0, s, s, ultIdx78(p), { ult: true, r: s * 0.09 });   /* (its parts as the frame: white, green, gold when all three) */
  keyCap(BIND.ult, x, y + R + 1);
}
/* blindness is Light's (Shadow blinds no one) */
function buildFX8(far) {
  for (const m of G.mages) {
    if (m.state !== 'alive' || m.isMon || m.dist > 120) continue;
    if ((m.ult || 0) >= ULT_MAX && m.dist < 70 && m.tip) sprite(m.tip.x, m.tip.y + 0.1, m.tip.z, 0.6 + 0.1 * Math.sin(G.time * 8), 1, 0.88, 0.5, 0.7, false, 5);
  }
}
//# sourceURL=game/6-spells/0260_v12_ultimates-aim-assist.js

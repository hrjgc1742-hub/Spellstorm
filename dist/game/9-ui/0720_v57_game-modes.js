/* ===== 0720_v57_game-modes.js · 9 UI, Screens & Sound ===== */ 'use strict';
/* ===== The menu (v2): a panel on the left — Play · Wardrobe · Settings; a part opened folds it to a strip with ‹ (back) and its pane slides in beside it; your mage waits on an open land clearing ===== */
const MENU57 = { p: '', go: 0 };   /* p: the part open ('' none, 'play', 'ward', 'set' or 'notes'); go: the seconds left before the match begins (0 waiting) */
const STAGE57 = { seed: null, x: 0, z: 0, y: 0, yaw: 0 };
/* pick a scenic flat dry open clearing on the island (cached per seed) for the menu, Wardrobe, spell preview, and player start */
function pickStage57() {
  if (STAGE57.seed === WORLD.seed && WORLD.hm) return STAGE57;
  let best = null, bestScore = -1e9;
  const H = WORLD.HALF || 800, R = mulberry32(((WORLD.seed | 0) * 7919 + 5757) | 0);
  const check = (x, z, clr, maxSlope) => {
    const h = terrainH(x, z);
    if (h < 1.8 || h > 24) return -1e9;
    let lo = h, hi = h;
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * TAU, sx = x + Math.cos(a) * 14, sz = z + Math.sin(a) * 14, sh = terrainH(sx, sz);
      if (sh < 1.0) return -1e9;
      if (sh < lo) lo = sh; if (sh > hi) hi = sh;
    }
    const slope = hi - lo;
    if (slope > maxSlope) return -1e9;
    if (blockedNear(x, z, clr)) return -1e9;
    let poiGap = 1e9;
    for (const p of WORLD.pois || []) poiGap = Math.min(poiGap, hyp(p.x - x, p.z - z) - (p.r || 12));
    for (const s of WORLD.sites || []) poiGap = Math.min(poiGap, hyp(s.x - x, s.z - z) - (s.r || 8));
    if (poiGap < 18) return -1e9;
    return 40 - slope * 18 - Math.abs(h - 7) * 0.6 + Math.min(40, poiGap * 0.4) - hyp(x, z) * 0.02;
  };
  for (const [clr, maxSlope, tries] of [[18, 1.5, 220], [13, 2.5, 160], [8, 4.0, 120]]) {
    for (let i = 0; i < tries; i++) {
      const a = R() * TAU, rr = 20 + Math.sqrt(R()) * Math.min(420, H * 0.52);
      const x = Math.cos(a) * rr, z = Math.sin(a) * rr;
      const sc = check(x, z, clr, maxSlope);
      if (sc > bestScore) { bestScore = sc; best = { x, z }; }
    }
    if (best) break;
  }
  if (!best) {
    let bx = 0, bz = 0;
    if (terrainH(bx, bz) < 1.5) for (let r = 10; r < H * 0.7; r += 12) {
      let found = false;
      for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, x = Math.cos(a) * r, z = Math.sin(a) * r; if (terrainH(x, z) > 1.5) { bx = x; bz = z; found = true; break; } }
      if (found) break;
    }
    best = { x: bx, z: bz };
  }
  /* orient toward an open distant landmark or island interior for a scenic backdrop */
  let yaw = 0.4, bd = 1e9;
  for (const p of WORLD.pois || []) { const d = hyp(p.x - best.x, p.z - best.z); if (d > 75 && d < 280 && d < bd) { bd = d; yaw = Math.atan2(p.x - best.x, p.z - best.z); } }
  Object.assign(STAGE57, { seed: WORLD.seed, x: best.x, z: best.z, y: groundAt(best.x, best.z, terrainH(best.x, best.z) + 4), yaw });
  return STAGE57;
}
/* a part opened (a second click closes it) */
function nav57(p) {
  if (MENU57.go || (G.state !== 'menu' && G.state !== 'prev')) return;
  if (p === 'ward' || p === 'tail') return;   /* character creation temporarily disabled */
  prev57('');   /* (any change ends the spell preview) */
  if (p === MENU57.p) p = '';
  const was = MENU57.p; MENU57.p = p;
  const n = p === 'tail' ? 'ward' : p;   /* (the Tailor: under Wardrobe) */
  for (const b of document.querySelectorAll('#nav [data-p]')) { b.classList.toggle('on', b.dataset.p === n); b.setAttribute('aria-expanded', b.dataset.p === n ? 'true' : 'false'); }
  if (was === 'set' && MODAL53) closeModal53();
  if (was === 'ward') wardClose56(); else if (was === 'tail') tlClose27();
  $('nav').classList.toggle('sub', !!p);   /* (the panel folds to its strip: ‹) */
  const h = p === 'notes'; $('pane').classList.toggle('open', h);   /* open side drawer only for patch notes; setup uses full view */
  if (h) for (const b of $('pane').querySelectorAll('.pb')) b.classList.toggle('on', b.dataset.p === p);
  $('prep').classList.toggle('hidden', p !== 'play');
  if (p === 'play') prepShow(); else if (p === 'ward') wardOpen56(); else if (p === 'tail') tlShow27(); else if (p === 'set') openModal53('game'); else if (p === 'notes') notes53();
  if (p) { SFX.init(); sfx('pick'); }
}
/* ‹ and Esc: back one step — the Tailor to the Wardrobe, anything else closed */
function back57() { nav57(MENU57.p === 'tail' ? 'ward' : MENU57.p); }
/* ---------- the clearing waits: a match set up under the menu, its clock still ---------- */
function wait57() {
  startMatch(); G.state = 'menu'; MENU57.go = 0; setTOD(Math.min(1, stormProgress() * 1.12));
  landView57(); CAM57.sh = 0;
  nav57('');   /* (nothing open: a match's start closes every window — hideAll) */
  $('nav').classList.remove('out'); hideLoading78();
}
/* Play clicked (or Enter / click scene) with Play open: the panes slide away and the match begins on land */
function board57() {
  if (G.state === 'prev') prev57('');
  if (MENU57.go || G.state !== 'menu' || MENU57.p !== 'play') return;
  SFX.init(); sfx('pick'); requestLock();
  MENU57.go = 0.45; $('nav').classList.add('out'); $('pane').classList.remove('open'); $('prep').classList.add('out');
}
function sail57() {
  MENU57.go = 0; MENU57.p = ''; for (const b of document.querySelectorAll('#nav [data-p]')) b.classList.remove('on');
  $('prep').classList.add('hidden'); $('prep').classList.remove('out'); HUDIN27.t = G.time;
  const P = G.player; if (P) { P.state = 'alive'; P.onGround = true; cam.yaw = P.yaw; cam.pitch = -0.18; cam.dist = 4.8; }
  G.state = 'play'; mouse.dx = mouse.dy = 0; SFX.init(); startRec862();
  banner('SPELLSTORM', `${G.mages.length} mages · last one standing wins`, [0.7, 0.55, 1]);
}
/* ---------- the menu's camera: scenic orbit on land, or close on your mage (Wardrobe); the panes' width kept clear ---------- */
const CAM57 = { sh: 0 };
function menuCam(dt) {
  G.time += dt; fade74(dt, null);
  const S = pickStage57(), P = G.player;
  if (S && P) {
    stageMage57(P, dt);
    if ((MENU57.p === 'ward' || MENU57.p === 'tail') && !MENU57.go) cam57(dt, 3.2, P.pos.x, P.pos.y + 1.15, P.pos.z, S.yaw + Math.PI + 0.45, -0.08, 4.9, 0.75);
    else if (MENU57.go) cam57(dt, 8, P.pos.x, P.pos.y + 1.75, P.pos.z, S.yaw, -0.18, 4.8, 1.17);
    else { cam.yaw += dt * 0.06; cam57(dt, 3, P.pos.x, P.pos.y + 1.24, P.pos.z, cam.yaw, -0.09, MENU57.p === 'play' ? 5.6 : 4.2, 0.9); }
    if (MENU57.go && (MENU57.go -= dt) <= 0) sail57();
  }
  updateParts(dt);
}
/* the menu's camera eases (rate r) to look at (x, y, z) from yaw, pitch and dist; the panes' width kept clear */
function cam57(dt, r, x, y, z, yaw, pitch, dist, fov) {
  const k = 1 - Math.exp(-r * dt);
  let dy = yaw - cam.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
  cam.yaw += dy * k; cam.pitch += (pitch - cam.pitch) * k; cam.dist += (dist - cam.dist) * k; cam.fov += (fov - cam.fov) * k; CAM57.py = CAM57.py === undefined ? y : CAM57.py + (y - CAM57.py) * k;
  const W = HW || 1, H0 = HH || 1, left = MENU57.go || G.state === 'prev' ? 0 : $('nav').offsetWidth + (MODAL53 ? $('settings').offsetWidth : $('pane').classList.contains('open') ? $('pane').offsetWidth : 0);
  CAM57.sh += (left / 2 / W * 2 - CAM57.sh) * k;
  const cp = Math.cos(cam.pitch); cam.fx = Math.sin(cam.yaw) * cp; cam.fy = Math.sin(cam.pitch); cam.fz = Math.cos(cam.yaw) * cp;
  const d = CAM57.sh * cam.dist * Math.tan(cam.fov / 2) * (W / H0), ox = -Math.cos(cam.yaw), oz = Math.sin(cam.yaw);
  cam.x = x - ox * d - cam.fx * cam.dist; cam.y = CAM57.py - cam.fy * cam.dist; cam.z = z - oz * d - cam.fz * cam.dist;
  const gh = terrainH(cam.x, cam.z) + 0.65; if (cam.y < gh) cam.y = gh;
  cam.curDist = cam.dist;
}
function landView57() { const S = pickStage57(); cam.yaw = S.yaw + Math.PI + 0.3; cam.pitch = -0.09; cam.dist = 4.2; cam.fov = 0.9; CAM57.py = S.y + 1.24; }
function shipView57() { landView57(); }
/* your mage standing on the open land clearing in the menu */
function stageMage57(m, dt) {
  const S = pickStage57();
  m.pos.x = S.x; m.pos.z = S.z; m.pos.y = groundAt(S.x, S.z, S.y + 4); m.yaw = S.yaw; m.vel.x = m.vel.y = m.vel.z = 0; m.onGround = true;
  m.dist = hyp3(m.pos.x - cam.x, m.pos.y - cam.y, m.pos.z - cam.z);
  animateMage(m, dt); computePose(m);
}
/* ---------- the spell preview: a spell clicked in Play — your mage casts it at a dummy on the open land clearing ---------- */
const PV57 = { k: '', keep: null, S: null, seed: NaN, m: null, f: null, t: 0, i: 0, ev: [], dur: 1, hold: null, vol: 0, volT: 0, rv: 0, gm: null };
/* a right click's own script — [length, [time, act, value]…]: l / r a click (r's value: how charged), s the right click on yourself, h the left
   click held (value) s, v the dummy's volley, n you walk to (value) m from the dummy, b and home you walk back, hurt you lose (value, 30) health */
const RPV57 = {
  p6echo: [4.6, [0.3, 's'], [0.8, 'l'], [1.3, 'l'], [1.8, 'l'], [2.3, 'l'], [2.8, 'l']],
  p6orbit: [5.5, [0.1, 'n', 7.5], [0.3, 'r'], [1.0, 'v'], [2.3, 'v'], [3.6, 'v'], [5.0, 'b']],
  p6frost: [5.6, [0.4, 'v'], [1.3, 'v'], [2.4, 's'], [3.4, 'l'], [4.4, 'l']],
  overcharge: [5.4, [0.3, 'r'], [0.7, 'l'], [1.1, 'l'], [1.4, 'h', 1.1], [2.9, 'v'], [3.8, 'l'], [4.2, 'l']],
  regrowth: [6.4, [0.1, 'hurt', 55], [0.3, 'r'], [1.8, 'v'], [3.6, 'l'], [4.6, 'l']],
  p6dorb: [5.6, [0.15, 'n', 6], [0.3, 'r'], [3, 'l'], [3.5, 'l'], [4, 'l'], [5, 'b']],
  holyShield: [4.6, [0.3, 'r'], [0.8, 'l'], [1.3, 'l'], [1.8, 'l'], [2.3, 'l'], [2.8, 'l'], [3.3, 'l']],
  tailwind: [5.4, [0.4, 'r'], [1.2, 'l'], [1.8, 'r'], [2.6, 'l'], [3.3, 'home']],
  healingRain: [5.2, [0.15, 'hurt'], [0.4, 's'], [1.5, 'l'], [2, 'l'], [2.5, 'l'], [3, 'l'], [3.5, 'l']],
  stoneWall: [5, [0.25, 'r', 1], [0.5, 'v'], [1.35, 'r'], [2.1, 'l'], [2.5, 'l']]
};
/* preview framing per slot & element so large-scale ultimates (hurricane, meteor, wave, etc.) fit majestically on land */
function prevFrame57(k, el) {
  if (k === 'q') {
    if (el === 'wind') return { dist: 36, pitch: -0.02, ty: 9.2, fov: 1.14, off: 6.5 };
    if (el === 'fire') return { dist: 34, pitch: 0.08, ty: 10.5, fov: 1.18, off: 6.0 };
    if (el === 'storm' || el === 'light') return { dist: 26, pitch: -0.16, ty: 6.5, fov: 1.12, off: 5.5 };
    if (el === 'water' || el === 'earth') return { dist: 22, pitch: -0.26, ty: 3.0, fov: 1.1, off: 5.5 };
    return { dist: 19, pitch: -0.28, ty: 2.6, fov: 1.06, off: 4.8 };
  }
  return { dist: 11.5, pitch: -0.24, ty: 1.35, fov: 1.0, off: 4.0 };
}
/* k: the slot to show ('pas', 'l', 'r', 'q'); '' ends the preview */
function prev57(k) {
  if (!k) { if (G.state === 'prev') prevEnd57(); return; }
  const S = spot57(); if (!S || (G.state !== 'menu' && G.state !== 'prev')) return;
  const fresh = G.state === 'menu';
  if (fresh) {
    const F = freshMatch(); PV57.keep = { alive: G.alive }; for (const q in F) PV57.keep[q] = G[q]; G.mages = [];
    SFX.vm = 0.5; $('goHint').textContent = 'Enter · Esc'; $('nav').classList.add('out'); $('pane').classList.remove('open');
  }
  for (const q of G.mages) freeMage(q);
  const m = makeMage('You', true, mageColors(0, true)); kit38(m);
  const el = bookOf38(m), T = tree67(el); if (T && T.x) m.u68 = { own: T.x.map((_, i) => i), k0: 0 };
  const f = makeMage('Target Dummy', false, mageColors(11, false)); f.isBot = false; f.dummy = true; f.load = { basic: 'arcaneBolt', combo: 'arcaneBolt' }; f.book = 'arcane'; equipWeapon11(f); f.maxHp = f.hp = 1e5;
  Object.assign(PV57, { k, m, f });
  if (fresh) { const c = camDir57(S), fr = prevFrame57(k, el); cam.yaw = Math.atan2(c[0], c[1]); cam.pitch = fr.pitch; cam.dist = fr.dist; cam.fov = fr.fov; CAM57.py = S.y + fr.ty; }
  put57(f, S.x + S.dx * 8, S.z + S.dz * 8); plan57();
}
/* back to the clearing: the preview's mages gone, what they left cleared, the island made whole, the waiting match as it was */
function prevEnd57() {
  for (const q of G.mages) { if (q.lz85) laserEnd85(q, false, true); freeMage(q); }
  clearFx57(); restoreWorld15();
  Object.assign(G, PV57.keep, { state: 'menu' }); PV57.keep = PV57.m = PV57.f = null; PV57.k = '';
  landView57(); SFX.vm = 1; $('goHint').textContent = 'Play'; $('nav').classList.remove('out'); $('pane').classList.remove('open');
  myEl(); slotCard('');
}
/* the stage: open island ground — you 4 m behind the clearing's centre, the dummy 8 m ahead */
function spot57() {
  const ST = pickStage57(), dx = Math.sin(ST.yaw), dz = Math.cos(ST.yaw);
  const x = ST.x - dx * 4, z = ST.z - dz * 4;
  return PV57.S = { x, z, y: groundAt(x, z, ST.y + 4), dx, dz };
}
const DECK27 = { c: null };
function deck27() { DECK27.c = null; }
/* the camera's way across the duel: from your side, turned a little toward the rival (you on the left, the rival on the right) */
function camDir57(S) { const a = 0.42; return [S.dz * Math.cos(a) + S.dx * Math.sin(a), -S.dx * Math.cos(a) + S.dz * Math.sin(a)]; }
function put57(m, x, z) { m.state = 'alive'; m.pos.x = x; m.pos.z = z; m.pos.y = groundAt(x, z, PV57.S ? PV57.S.y + 4 : terrainH(x, z) + 4); m.vel.x = m.vel.y = m.vel.z = 0; m.onGround = true; m.in.x = m.in.z = 0; m.cape.init = false; }
/* the script from the top, on a clean land stage */
function plan57() {
  const P = PV57, m = P.m, f = P.f, S = P.S, hx = S.x + S.dx * 8, hz = S.z + S.dz * 8, el = bookOf38(m);
  Object.assign(G, freshMatch(), { ship: null, state: 'prev', alive: 2, mages: [m, f], player: m, monT: 1e9, portT62: 1e9, discT: 1e9, storm: { phase: 0, state: 'wait', t: 1e9, dur: 1e9, cur: { x: S.x, z: S.z, r: 9999 }, from: null, next: { x: S.x, z: S.z, r: 9999 }, tick: 0.5, dps: 0 } });
  clearFx57(); restoreWorld15();
  for (const q of [m, f]) { q.bub21 = null; q.disarm21 = 0; if (q.lz85) laserEnd85(q, false, true); }
  f.shieldMax = f.shield = PVB57.sh; f.bubOff76 = 0; bub76(f).formT = G.time; f.wob57 = f.wv57 = f.hop57 = 0;
  put57(m, S.x, S.z); m.hp = m.maxHp; m.chg = 0; m.hold15 = null;
  if (hyp(f.pos.x - hx, f.pos.z - hz) > 2.5) put57(f, hx, hz);
  const R = RPV57[m.load.combo], lz = laser85(m), near = lz && lzK85(m).near;
  const L = [[0.2, 'l'], [0.55, 'l'], [0.9, 'l'], [1.25, 'l'], [1.6, 'l']].concat(near ? [[1.8, 'n', 10.6], [2.1, 'h', 5.6, 1], [4.7, 'n', 5], [7.9, 'b']] : [[2.1, 'h', lz ? 3.5 : 1]]);
  const [dur, ...ev] = P.k === 'q' ? [el === 'light' ? 12.8 : el === 'nature' || el === 'water' || el === 'earth' ? 9.4 : 6.8, [0.3, 'u']].concat(el === 'nature' ? [[0.1, 'hurt', 50], [1.2, 'v'], [2.4, 'l'], [2.9, 'l'], [3.4, 'l'], [3.9, 'l'], [4.4, 'l']] : []) : P.k === 'r' && R ? R : [near ? 8.6 : lz ? 6.6 : 4.2, ...L];
  Object.assign(P, { t: 0, i: 0, ev, dur, hold: null, vol: 0, rv: 1.2, gm: null, brk: 0, tap: 0 });
}
/* the dummy's shield: as a mage's (100); once it breaks the run goes on 2 s, the spell on its body; still up when the script ends, you
   shoot it down (a tap every 0.4 s, 8 s at most) */
const PVB57 = { sh: 100, tail: 2, most: 8 };
/* each frame (SCENES83.prev): the script; the rival turns to you and shoots now and then; both kept standing on land; the camera */
function prevTick57(dt) {
  const P = PV57, m = P.m, f = P.f, S = P.S; if (!m) return;
  P.t += dt; m.mana = m.maxMana; if (m.hp < m.maxHp * 0.4) m.hp = m.maxHp; f.hp = f.maxHp; m.state = f.state = 'alive';
  f.pos.x = S.x + S.dx * 8; f.pos.z = S.z + S.dz * 8; f.pos.y = groundAt(f.pos.x, f.pos.z, S.y + 4); f.vel.x = f.vel.z = 0;
  for (const [q, g] of [[m, 'gm']]) { const T = P[g]; if (!T) continue; const dx = T.x - q.pos.x, dz = T.z - q.pos.z, d = hyp(dx, dz), s = Math.min(d, 7 * dt); if (d < 0.05) { P[g] = null; q.hop57 = 0; } else { q.pos.x += dx / d * s; q.pos.z += dz / d * s; q.pos.y = groundAt(q.pos.x, q.pos.z, q.pos.y + 2); q.hop57 = (q.hop57 || 0) + s; } }
  if (f.flash > 0.06 && !(f.wk57 > G.time)) { f.wv57 = (f.wv57 || 0) + 2.4; f.wk57 = G.time + 0.14; }
  f.wv57 = ((f.wv57 || 0) - (f.wob57 || 0) * 70 * dt) * Math.max(0, 1 - 5 * dt); f.wob57 = (f.wob57 || 0) + f.wv57 * dt;
  f.yaw = Math.atan2(m.pos.x - f.pos.x, m.pos.z - f.pos.z);
  if (P.vol > 0) { if ((P.volT -= dt) <= 0) { P.vol--; P.volT = 0.16; shot57(); } }
  else if (P.k !== 'q' && (P.rv -= dt) <= 0) { P.rv = 2.6 + P.t % 0.9; shot57(); }
  while (P.i < P.ev.length && P.t >= P.ev[P.i][0]) act57(P.ev[P.i++]);
  const H = P.hold;
  if (H) {
    H.t += dt; aim57(); m.chg = Math.min(1, H.t / 0.9); m.chgSlot = 'basic'; m.hold15 = HOLDP15[weaponOf(m)] || null; G.hold = { slot: 'basic', c: m.chg };
    if (m.chg >= 1 && !m.lz85 && laser85(m)) laserStart85(m);
    if (H.t >= H.end) { const c = m.chg; P.hold = G.hold = null; m.chg = 0; m.hold15 = null; if (laser85(m)) laserEnd85(m); else cast57('basic', c); }
  }
  if (!P.brk && !(f.shield > 0.5)) { P.brk = P.t; P.dur = Math.max(P.dur, P.t + PVB57.tail); }
  if (P.t >= P.dur) { if (P.brk || P.t > P.dur + PVB57.most) plan57(); else if ((P.tap -= dt) <= 0) { P.tap = 0.4; cast57('basic'); } }
  const c = camDir57(S), fr = prevFrame57(P.k, bookOf38(m));
  cam57(dt, 4, S.x + S.dx * fr.off, S.y + fr.ty, S.z + S.dz * fr.off, Math.atan2(c[0], c[1]), fr.pitch, fr.dist, fr.fov);
}
/* where you aim: the dummy — a sweeping hold first lands on the ground 3 m short of it and runs up to it */
function aim57() { const m = PV57.m, f = PV57.f, H = PV57.hold, u = H && H.sw ? clamp((H.t - 1) / 1.5, 0, 1) : 1, b = 3 * (1 - u), d = hyp(f.pos.x - m.pos.x, f.pos.z - m.pos.z) || 1;
  AIM.x = f.pos.x - (f.pos.x - m.pos.x) / d * b; AIM.y = f.pos.y + 1.1 * u; AIM.z = f.pos.z - (f.pos.z - m.pos.z) / d * b; m.yaw = Math.atan2(AIM.x - m.pos.x, AIM.z - m.pos.z); return AIM; }
function cast57(slot, c) { const m = PV57.m, A = aim57(); m.cd[slot] = 0; m._chg = c || 0; try { castSlot(m, slot, A.x, A.y, A.z); } finally { m._chg = 0; } }
function shot57() { const m = PV57.m, f = PV57.f; f.cd.basic = 0; f.shotT57 = G.time; castSlot(f, 'basic', m.pos.x, m.pos.y + 1.1, m.pos.z); }
function act57(e) {
  const P = PV57, m = P.m, f = P.f, S = P.S, a = e[1], v = e[2];
  if (a === 'l') cast57('basic'); else if (a === 'r') cast57('combo', v); else if (a === 'h') P.hold = { t: 0, end: v, sw: e[3] };
  else if (a === 'u') { const A = aim57(); m.ult = ULT_MAX; castUlt(m, A.x, A.y, A.z); }
  else if (a === 's') { m.cd.combo = 0; castSlot(m, 'combo', m.pos.x, m.pos.y, m.pos.z); }
  else if (a === 'v') { P.vol = 3; P.volT = 0; }
  else if (a === 'n') { const d = hyp(f.pos.x - m.pos.x, f.pos.z - m.pos.z) || 1; P.gm = { x: f.pos.x - (f.pos.x - m.pos.x) * v / d, z: f.pos.z - (f.pos.z - m.pos.z) * v / d }; }
  else if (a === 'b') P.gm = { x: S.x, z: S.z };
  else if (a === 'home') P.gm = { x: S.x, z: S.z };
  else if (a === 'hurt') m.hp = Math.max(1, m.hp - (v || 30));
}
function setupModes57() {
  for (const b of document.querySelectorAll('#nav [data-p]')) b.addEventListener('click', () => nav57(b.dataset.p));
  $('navBack').addEventListener('click', back57);
  $('goHint').addEventListener('click', () => board57());
  glc.addEventListener('pointermove', () => { glc.style.cursor = MENU57.p === 'play' && !MENU57.go && G.state === 'menu' ? 'pointer' : ''; });
  glc.addEventListener('click', () => { if (MENU57.p === 'play' && G.state === 'menu' && !MENU57.go) board57(); });
  screen83('lobby', () => (G.state === 'menu' || G.state === 'prev') && !MENU57.go, e => {
    if (e.defaultPrevented || e.repeat) return;
    if (e.code === 'Escape') { e.preventDefault(); if (G.state === 'prev') prev57(''); else if (MENU57.p) back57(); else nav57('set'); }
    else if ((e.code === 'Enter' || e.code === 'NumpadEnter') && !(e.target && e.target.closest && e.target.closest('button,input,.sel'))) { e.preventDefault(); if (MENU57.p === 'play') board57(); else nav57('play'); }
  });
}

/* ---------- the target dummy: a round wooden stand and post, a burlap body and head stuffed with straw, a crossbar for arms, a target on
   its chest, stitched eyes; its practice crystal floats before its right shoulder, where its bolts leave from (castOrigin's point) ---------- */
function buildDummy57() {
  const wd = [0.42, 0.28, 0.16], dk = [0.27, 0.18, 0.11], bur = [0.74, 0.62, 0.42], rope = [0.55, 0.44, 0.27], straw = [0.9, 0.77, 0.4], brass = [0.82, 0.63, 0.3], red = [0.74, 0.13, 0.1], wh = [0.93, 0.9, 0.82], ink = [0.15, 0.1, 0.08];
  const b = new MB();
  b.push().cyl(12, 0.44, 0.4, 0.1, wd, { cap1: true, vary: 0.05 }).pop(); b.push().t(0, 0.07, 0).cyl(12, 0.45, 0.45, 0.03, brass).pop();   /* the stand, a brass ring round it */
  b.push().t(0, 0.1, 0).cyl(8, 0.065, 0.055, 1.25, dk).pop();   /* the post */
  b.push().t(0, 1.13, 0).ico(0.34, bur, { sx: 1, sy: 1.35, sz: 0.85, jit: 0.03, vary: 0.05, detail: 2 }).pop();   /* the body: a stuffed sack */
  for (const [y, r] of [[1.45, 0.245], [0.86, 0.27]]) b.push().t(0, y, 0).s(1, 1, 0.85).cyl(12, r, r, 0.045, rope).pop();   /* (two rope bands) */
  b.push().t(0.62, 1.4, 0).rz(Math.PI / 2).cyl(6, 0.045, 0.045, 1.24, dk).pop();   /* the crossbar */
  for (const sd of [-1, 1]) { b.push().t(sd * 0.42, 1.4, 0).ico(0.11, bur, { sx: 2.1, sy: 0.9, sz: 0.9, vary: 0.05 }).pop();   /* (stuffed sleeves, straw out of their ends) */
    for (let i = 0; i < 4; i++) b.push().t(sd * 0.62, 1.4 + (i - 1.5) * 0.035, (i % 2 - 0.5) * 0.05).rz(-sd * (Math.PI / 2 + (i - 1.5) * 0.25)).crystal(4, 0.03, 0.15, straw, { e: 0 }).pop(); }
  b.push().t(0, 1.58, 0).cyl(8, 0.1, 0.1, 0.06, rope).pop();   /* (tied at the neck) */
  b.push().t(0, 1.84, 0).ico(0.21, bur, { sx: 1, sy: 1.08, sz: 0.95, jit: 0.03, vary: 0.04, detail: 2 }).pop();   /* the head */
  for (let i = 0; i < 5; i++) b.push().t((i - 2) * 0.04, 2.03, (i % 2 - 0.5) * 0.04).rz((i - 2) * 0.35).crystal(4, 0.03, 0.14, straw, { e: 0 }).pop();   /* (straw out of its top) */
  for (const sd of [-1, 1]) for (const a of [0.785, -0.785]) b.push().t(sd * 0.075, 1.88, 0.195).rz(a).box(0.07, 0.014, 0.014, ink).pop();   /* (stitched eyes: crosses) */
  b.push().t(0, 1.76, 0.2).box(0.11, 0.012, 0.012, ink).pop();   /* (a stitched mouth) */
  for (const [r, z, c] of [[0.2, 0.27, red], [0.14, 0.29, wh], [0.075, 0.31, red]]) b.push().t(0, 1.17, z).rx(Math.PI / 2).cyl(16, r, r, 0.02, c, { cap1: true }).pop();   /* the target */
  LM.dummy57 = b.build();
  const g = new MB(); g.push().t(0, -0.15, 0).crystal(6, 0.085, 0.3, [0.66, 0.42, 1], { e: 0.8 }).pop(); LM.dummyGem57 = g.build();
}
/* drawn in place of a mage's body (drawMage): it rocks back when hit, hops when it moves; its crystal glows as it fires */
function drawDummy57(m, u) {
  if (!LM.dummy57) buildDummy57();
  const f = Math.max(0, m.flash) / 0.12; gl.uniform3f(u.uTint, 1, 1, 1); gl.uniform3f(u.uEmit, f * 0.5, f * 0.35, f * 0.3);
  monBase(m); M4.translate(MTM, 0, m.hop57 ? 0.16 * Math.abs(Math.sin(m.hop57 * 3.4)) : 0, 0); M4.rotX(MTM, -(m.wob57 || 0));
  part2(u, LM.dummy57, 0, 0, 0);
  const g = clamp(1 - (G.time - (m.shotT57 || -9)) / 0.4, 0, 1); gl.uniform3f(u.uEmit, 0.3 + 0.5 * g, 0.2 + 0.3 * g, 0.5 + 0.5 * g);
  part2(u, LM.dummyGem57, -0.32, 1.6 + 0.05 * Math.sin(G.time * 2.6), 0.7, 0, G.time * 1.5);
  gl.uniform3f(u.uEmit, 0, 0, 0);
}
//# sourceURL=game/9-ui/0720_v57_game-modes.js

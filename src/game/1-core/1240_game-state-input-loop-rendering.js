/* ===== 1240_game-state-input-loop-rendering.js · 1 Core ===== */ 'use strict';
/* ===== Game state, input, loop, rendering ===== */
const MAGES99 = 99;   /* the rivals in every match (100 mages with you) — no setting since v99 */
const G = {
  state: 'boot', paused: false, time: 0, mt: 0, mages: [], player: null, proj: [], zones: [], flashes: [], erupts: [], geysers: [], offers: [], later: [], minis: [], slams: [], mons: [], port62: [], portT62: 60, portI62: 0, fac62: 0, monT: 40, startN: 0, spikes: [], bolts: [], streaks: [], rings: [], ripples: [], loot: [], dnums: [], storm: null, ship: null,
  opts: { v: 6, bots: MAGES99, sens: 1, sfxVol: 1, ambVol: 1, fps: 1, aim: 1, bag: 0, gearHud: 0, rm: 0, shake: 1, flash: 1, cvd: 0, cvdStr: 0.85, hudSc: 1, tier: 'auto', load: { basic: 'arcaneBolt', combo: 'p6echo' } }, wind: { x: 2.4, z: 1.2 }, over: false, winner: null, spec: null, shake: 0, hitT: 0, hitShield: false, breakT: 0, hurt: 0, shieldFx: 0, hurtDirs: [], los: {}, shownT: {}, losT: 0, aimEnemy: false,
  deathT: 0, endShown: false, endHidden: false, noLock: false, lockOK: false, discovered: 0, capeAcc: 0, lastLoc: null, biomeName: '', alive: 0, discT: 0, killer: null, victoryT: -1, stormVis: 0, fullMsgT: 0, mouseIdle: 9, tips: {}, landed: false, tod: 0.5
};
const cam = { x: 0, y: 60, z: 0, yaw: 0, pitch: -0.25, fov: 1.17, fx: 0, fy: 0, fz: 1, dist: 4.8, curDist: 4.8 };
const VPM = M4.create(), PROJ = M4.create(), VIEW = M4.create(), IDM = M4.create(), TM = M4.create();
/* 3-tier hardware scaling: Minimum (2c / 4GB / any GPU), Recommended (4c / 8GB / dedicated), Max / Ultra (8c / 16GB / dedicated). */
const TIERS99 = {
  min: {
    label: 'Minimum', spec: '2 cores · 4 GB RAM · Any GPU',
    scale: 0.85, dpr: 1.0, fog: 460, post: 0, msaa: 0, msaaPx: 0, shadow: 1024, ext: 38, lights: 4, px: 1.1e6,
    clothMax: 4, clothFast: 2, clothIdle: 1, flagMax: 10, detail: 0, story: 0.35, sharp: 0,
    outA: 0, outFar: 60, outPx: 0.75, grassR: 15, grassCell: 2.0, grassCap: 1200,
    hudDpr: 1.0, mapSz: 768, spareMax: 8 * 1024 * 1024, spareBuf: 2 * 1024 * 1024,
    fxBudget: 0.5, vfx: 0.5, weatherDensity: 0.4, cloudSteps: 2, rainRadius: 13, snowRadius: 8
  },
  rec: {
    label: 'Recommended', spec: '4 cores · 8 GB RAM · Dedicated GPU',
    scale: 1.0, dpr: 1.25, fog: 660, post: 1, msaa: 4, msaaPx: 2.6e6, shadow: 2048, ext: 52, lights: 8, px: 2.2e6,
    clothMax: 8, clothFast: 3, clothIdle: 1, flagMax: 20, detail: 1, story: 0.55, sharp: 0.56,
    outA: 0.22, outFar: 90, outPx: 0.85, grassR: 24, grassCell: 1.52, grassCap: 2200,
    hudDpr: 1.5, mapSz: 1024, spareMax: 16 * 1024 * 1024, spareBuf: 4 * 1024 * 1024,
    fxBudget: 0.85, vfx: 0.8, weatherDensity: 0.75, cloudSteps: 4, rainRadius: 21, snowRadius: 12
  },
  max: {
    label: 'Max / Ultra', spec: '8 cores · 16 GB RAM · Dedicated GPU',
    scale: 1.0, dpr: 2.0, fog: 860, post: 1, msaa: 4, msaaPx: 4.5e6, shadow: 4096, ext: 68, lights: 8, px: 4.2e6,
    clothMax: 14, clothFast: 4, clothIdle: 2, flagMax: 32, detail: 1, story: 0.68, sharp: 0.92,
    outA: 0.28, outFar: 125, outPx: 0.95, grassR: 34, grassCell: 1.28, grassCap: 4200,
    hudDpr: 2.0, mapSz: 1536, spareMax: 32 * 1024 * 1024, spareBuf: 8 * 1024 * 1024,
    fxBudget: 1.25, vfx: 1.0, weatherDensity: 1.0, cloudSteps: 6, rainRadius: 28, snowRadius: 16
  }
};
const EFFECT_TIERS99 = {
  min: { fx: 0.72, ground: 0.45, bloom: 0, th: 0.94, light: 0.65 },
  rec: { fx: 0.9, ground: 0.65, bloom: 0.5, th: 0.88, light: 0.9 },
  max: { fx: 1.15, ground: 0.92, bloom: 0.58, th: 0.82, light: 1.12 }
};
const VISUAL_PROFILE = Object.assign({}, TIERS99.rec);
const EFFECT_PROFILE = Object.assign({}, EFFECT_TIERS99.rec);
const HW99 = { cores: 4, mem: 0, gpu: '', dedicated: false, detected: 'rec', active: 'rec' };
function detectTier99() {
  const nav = typeof navigator !== 'undefined' ? navigator : {};
  const cores = Math.max(1, Number(nav.hardwareConcurrency) || 4);
  const mem = Number(nav.deviceMemory) || 0;
  let gpu = '', dedicated = false;
  try {
    const raw = (typeof gl !== 'undefined' && gl && gl.three && gl.three.getContext) ? gl.three.getContext() : null;
    if (raw) {
      const ext = raw.getExtension('WEBGL_debug_renderer_info');
      gpu = String((ext ? raw.getParameter(ext.UNMASKED_RENDERER_WEBGL) : raw.getParameter(raw.RENDERER)) || '');
    }
  } catch (e) { /* renderer info unavailable */ }
  const isSoft = /swiftshader|llvmpipe|software|basic render/i.test(gpu);
  const isIntg = /intel.*(hd|uhd|iris|graphics)|radeon\(tm\)\s*graphics|vega\s*[0-9]+|adreno|mali|apple gpu/i.test(gpu) && !/rtx|gtx|rx\s*[0-9]|arc\s*a|pro\s*w/i.test(gpu);
  dedicated = !isSoft && (/nvidia|geforce|\brtx\b|\bgtx\b|quadro|radeon\s*(rx|pro|vii|hd\s*[789])|intel.*arc\s*[ab]/i.test(gpu) || (!isIntg && gpu.length > 0 && /amd|ati/i.test(gpu)));
  let t = 'rec';
  if (isSoft || cores <= 2 || (mem > 0 && mem <= 4) || (!dedicated && gpu.length > 0 && cores < 8)) t = 'min';
  else if (dedicated && cores >= 8 && (mem === 0 || mem >= 16)) t = 'max';
  else if (dedicated && cores >= 4 && (mem === 0 || mem >= 8)) t = 'rec';
  else if (!dedicated && cores >= 4 && (mem === 0 || mem >= 8)) t = 'rec';
  HW99.cores = cores; HW99.mem = mem; HW99.gpu = gpu; HW99.dedicated = dedicated; HW99.detected = t;
  return t;
}
function applyTier99(pref) {
  const det = detectTier99();
  const key = (pref === 'min' || pref === 'rec' || pref === 'max') ? pref : det;
  const vp = TIERS99[key], ep = EFFECT_TIERS99[key];
  Object.assign(VISUAL_PROFILE, vp);
  Object.assign(EFFECT_PROFILE, ep);
  HW99.active = key;
  if (typeof gl !== 'undefined' && gl && typeof gl.setSpareCap99 === 'function') gl.setSpareCap99(vp.spareMax, vp.spareBuf);
  if (typeof OUT97 !== 'undefined') { OUT97.a = vp.outA; OUT97.far = vp.outFar; OUT97.px = vp.outPx; }
  if (typeof DYN63 !== 'undefined') { DYN63.i = 0; DYN63.slow = 0; DYN63.fast = 0; }
  dynScale = 1;
  if (typeof GRASS99 !== 'undefined') { GRASS99.cx = 1e9; }
  if (typeof WORLD !== 'undefined' && WORLD && WORLD.mapStatic99) WORLD.mapStaticDirty99 = true;
  if (typeof hudResize === 'function' && typeof hud !== 'undefined' && hud) hudResize();
  if (typeof resizeGL === 'function' && typeof glc !== 'undefined' && glc) resizeGL();
  return key;
}
let LM = null, SHIP = null, SHIPC = null, dynScale = 1;
const $ = id => document.getElementById(id);

/* ---------- time of day: moody moonlit twilight → deep blue hour → stormy midnight (warm lanterns vs cool moonlight) ---------- */
const TOD_K = [
  { t: 0, el: 0.42, sc: [0.62, 0.78, 0.96], sk: [0.3, 0.44, 0.58], gn: [0.13, 0.19, 0.24], fog: [0.14, 0.24, 0.33], top: [0.04, 0.09, 0.18], glow: [0.42, 0.62, 0.82], st: 0.82 },
  { t: 0.55, el: 0.35, sc: [0.54, 0.72, 0.92], sk: [0.24, 0.36, 0.52], gn: [0.1, 0.15, 0.21], fog: [0.11, 0.19, 0.28], top: [0.03, 0.06, 0.14], glow: [0.34, 0.54, 0.78], st: 0.94 },
  { t: 1, el: 0.28, sc: [0.48, 0.58, 0.84], sk: [0.2, 0.26, 0.44], gn: [0.08, 0.11, 0.18], fog: [0.1, 0.13, 0.23], top: [0.03, 0.04, 0.11], glow: [0.4, 0.4, 0.7], st: 1.0 }
];
const TOD = { sun: [0, 1, 0], sc: [1, 1, 1], sk: [0.4, 0.4, 0.5], gn: [0.2, 0.2, 0.2], fog: [0.7, 0.8, 0.9], top: [0.2, 0.4, 0.8], glow: [1, 0.8, 0.6], st: 0 };
function setTOD(t) {
  G.tod = t; const K = TOD_K; let i = 0; while (i < K.length - 2 && t > K[i + 1].t) i++;
  const a = K[i], b = K[i + 1], f = clamp((t - a.t) / (b.t - a.t), 0, 1), s = f * f * (3 - 2 * f), el = lerp(a.el, b.el, s);
  TOD.sun = [Math.cos(el) * Math.cos(SUN_AZ), Math.sin(el), Math.cos(el) * Math.sin(SUN_AZ)];
  for (const k of ['sc', 'sk', 'gn', 'fog', 'top', 'glow']) TOD[k] = mixc(a[k], b[k], s);
  TOD.sc = TOD.sc.map(v => v * 0.94); TOD.sk = TOD.sk.map(v => v * 1.02);
  TOD.st = lerp(a.st, b.st, s);
  const om = (G && G.omenK47 || 0) * 0.55;   /* an omen reddens the sky */
  if (om > 0) { TOD.fog = mixc(TOD.fog, [0.42, 0.24, 0.26], om); TOD.top = mixc(TOD.top, [0.18, 0.06, 0.1], om); TOD.glow = mixc(TOD.glow, [1, 0.3, 0.2], om); TOD.sc = TOD.sc.map(v => v * (1 - 0.35 * om)); }
  const W = G.state === 'play' && WXK48[WX48.k];
  if (W) { TOD.fog = mixc(TOD.fog, W.fog, 0.7); TOD.top = mixc(TOD.top, W.top, 0.7); TOD.glow = mixc(TOD.glow, W.glow, 0.6); TOD.sc = TOD.sc.map(v => v * W.sc); }
  SkyCast94.apply();
  const ash = ash88(); if (ash !== null && ash > 0.02) { const k = ash * 0.28; TOD.fog = mixc(TOD.fog, [0.52, 0.47, 0.53], k); TOD.top = mixc(TOD.top, [0.22, 0.2, 0.32], k * 0.75); TOD.glow = mixc(TOD.glow, [1, 0.52, 0.42], k * 0.35); }   /* (subtle ash haze only near the Rift, clear daylight across the realm) */
  stormSky882(); pulseSky89(); meteorSky99();   /* (storm clouds, pulses, Meteor red sky) */
}

function buildExtras() {
  LM = {};
  const sk = new MB(); sk.crystal(5, 0.28, 1.5, [0.7, 0.92, 1.0], { e: 0.35, hb: 0.3 }); LM.spike = sk.build();
  const wl = new MB(); wl.push().t(0, -1, 0).box(6, 4.4, 1.0, [0.56, 0.51, 0.45], { vary: 0.07 }).pop();
  for (let i = 0; i < 5; i++) wl.push().t(-2.4 + i * 1.2, 3.25, 0).box(0.95, 0.35 + (i % 2) * 0.25, 1.08, [0.5, 0.46, 0.4], { vary: 0.08 }).pop();
  wl.push().t(0, 1.3, -0.53).box(5.0, 0.13, 0.06, NAT_COL, { e: 0.85 }).pop(); wl.push().t(0, 1.3, 0.53).box(5.0, 0.13, 0.06, NAT_COL, { e: 0.6 }).pop();
  for (const sx of [-2.2, 2.2]) wl.push().t(sx, 0.4, -0.55).box(0.5, 1.6, 0.08, [0.3, 0.55, 0.22], { vary: 0.1 }).pop();
  LM.wall = wl.build();
  const bo = new MB(); bo.ico(1, [0.78, 0.9, 1.0], { jit: 0.22, e: 0.12, detail: 1 }); LM.boulder = bo.build();
  buildLM5(); buildLM7();
}
/* ---------- match setup ---------- */
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
/* what a match keeps in G, fresh (clearMatchCore; the spell preview puts these aside, 0720) */
function freshMatch() { return { hold: null, assist: null, near38: null, forge25: null, judgeFx88: 0, bubBreakFx99: 0, bubFormFx99: 0, breakMsgT: -99, flyMsg40: -9, ultMsgT: 0, flashes: [], erupts: [], geysers: [], offers: [], later: [], minis: [], slams: [], mons: [], port62: [], portT62: PORT62.first, portI62: 0, fac62: 0, yule25: 0, sleigh25: null, gifts25: [], chests16: [], monT: 40, startN: 0, mages: [], player: null, proj: [], zones: [], bolts: [], spikes: [], streaks: [], rings: [], ripples: [], dnums: [], hurtDirs: [], los: {}, shownT: {}, loot: [], over: false, winner: null, spec: null, endShown: false, endHidden: false, mt: 0, deathT: 0, hurt: 0, shieldFx: 0, shake: 0, hitT: 0, hitShield: false, aimEnemy: false, stormVis: 0, fullMsgT: 0, biomeName: '', breakT: 0, discovered: 0, lastLoc: null, paused: false, killer: null, victoryT: -1, discT: 0, storm: null, ship: null, tips: {}, landed: false }; }
function clearMatchCore() {   /* (what else a match clears is listed in clearMatch) */
  for (const m of G.mages) freeMage(m);
  Object.assign(G, freshMatch());
  NOISE97.length = 0; PS.length = 0; PSA = 0; cam.d71 = undefined; $toasts.innerHTML = ''; $banner.innerHTML = '';
}
function startMatchCore(skipClear) {   /* (the steps around it are listed in startMatch) */
  if (!skipClear) clearMatch();
  for (const q of WORLD.pois) q.found = false;
  MAGE_ID = 0;
  if (!G.opts.load || !SP[G.opts.load.basic] || !SP[G.opts.load.combo]) G.opts.load = { basic: 'arcaneBolt', combo: 'p6echo' };   /* a load that names a removed spell falls back to the default */
  const pl0 = G.opts.load, pcol = mageColors(0, true); pcol.orb = ELEM[SP[pl0.basic].el].col;
  const pl = makeMage('You', true, pcol); pl.load = { basic: pl0.basic, combo: pl0.combo };
  G.player = pl; G.mages.push(pl);
  const names = shuffle(BOT_NAMES.slice());
  for (let i = 0; i < G.opts.bots; i++) { const load = randomLoad(), col = mageColors(i, false); col.orb = ELEM[SP[load.basic].el].col; const b = makeMage(names[i % names.length], false, col); b.load = load; initAI(b); G.mages.push(b); }
  G.alive = G.mages.length;
  initStorm(); scatterLoot();
  const ST = pickStage57();
  pl.state = 'alive'; pl.pos.x = ST.x; pl.pos.z = ST.z; pl.pos.y = groundAt(ST.x, ST.z, ST.y + 4); pl.groundY = pl.pos.y; pl.vel.x = pl.vel.y = pl.vel.z = 0; pl.onGround = true; pl.yaw = ST.yaw; pl.cape.init = false;
  G.landed = true;
  const slots = lootSlots82(), spots = [[ST.x, ST.z]];
  for (const b of G.mages) {
    if (!b.isBot) continue;
    let tx = 0, tz = 0, placed = false;
    if (slots.length && Math.random() < LOOT82.share) {
      for (let tries = 0; tries < 5 && slots.length; tries++) {
        const s = slotSpot82(slots.pop());
        if (s && hyp(s[0] - ST.x, s[1] - ST.z) > 40) { tx = s[0]; tz = s[1]; placed = true; break; }
      }
    }
    if (!placed) for (let t = 0; t < 60; t++) {
      tx = rnd(-0.62, 0.62) * WORLD.HALF; tz = rnd(-0.62, 0.62) * WORLD.HALF;
      if (terrainH(tx, tz) > 1.5 && !blockedNear(tx, tz, 2.5) && spots.every(q => hyp(q[0] - tx, q[1] - tz) > 38)) { placed = true; break; }
    }
    if (!placed) { const l = landNear82(rnd(-200, 200), rnd(-200, 200), 120, ST.x, ST.z); if (l) { tx = l[0]; tz = l[1]; } else { tx = ST.x + rnd(-60, 60); tz = ST.z + rnd(-60, 60); } }
    spots.push([tx, tz]);
    b.state = 'alive'; b.pos.x = tx; b.pos.z = tz; b.pos.y = groundAt(tx, tz, terrainH(tx, tz) + 4); collideMage(b); b.groundY = b.pos.y; b.vel.x = b.vel.y = b.vel.z = 0; b.onGround = true; b.yaw = Math.atan2(ST.x - tx, ST.z - tz); b.cape.init = false;
    b.ai.landX = tx; b.ai.landZ = tz; b.ai.go81 = null;
  }
  G.state = 'play'; cam.yaw = pl.yaw; cam.pitch = -0.18; cam.dist = 4.8;
  hideAll();   /* (SFX starts on user action in sail57/nav57, not on boot's wait57) */
}

/* ---------- input ---------- */
const keys = {}, mouse = { dx: 0, dy: 0, l: false, r: false, lPress: false, rPress: false, x: 0, y: 0 };
let ultPress = false, spacePress = false, usePress = false, wDouble = false, runLatch = false, lastWTap = 0;
function inGame() { return G.state === 'play' || G.state === 'dead' || G.state === 'won'; }
/* every key and mouse button goes through the bindings: BIND says which action it is */
function inputDown(c) {
  if (!c) return;   /* (a key with no code: it matched every action with no key) */
  keys[c] = true;
  if (!inGame()) return;
  if (G.paused) {
    if (c === 'Escape' && G.noLock && !G.endShown) togglePause(false);
    if (c === BIND.mute) { SFX.setOn(!SFX.on); updateMuteBtn(); saveOpts(); }
    return;
  }
  if (c === BIND.bag) bagDown54();                                       /* the equipment page */
  if (c === 'Escape' && EQ54.open) { eqClose54(true); return; }
  if (c === BIND.attack) { mouse.l = true; mouse.lPress = true; }
  if (c === BIND.support) { mouse.r = true; mouse.rPress = true; }
  if (c === BIND.jump) spacePress = true;
  if (c === BIND.fwd) { const now = performance.now(); if (now - lastWTap < 300) runLatch = true; lastWTap = now; }   /* double-tap Forward: sprint (v2.14) */
  if (c === BIND.blink) wDouble = true;
  if (c === BIND.use) usePress = true;
  beltKey25(c);                                                          /* the belt's keys, 1 to 4 (0395) */
  if (c === BIND.ult) ultPress = true;
  if (c === BIND.emote && G.player && G.player.state === 'alive' && !G.player.chg) {
    const E = ['wave', 'cheer', 'bow'], i = ((G.player.emoteI97 || 0) % E.length), k = E[i]; G.player.emoteI97 = i + 1;
    if (typeof act15 === 'function') act15(G.player, k);
    const ec = (ELEM[bookOf38(G.player)] && ELEM[bookOf38(G.player)].col) || [1, 0.9, 0.5];
    burst(G.player.pos.x, G.player.pos.y + 1.4, G.player.pos.z, ec, 12, 3, 0.5, 0.14, -1.5);
    sfx('discover', G.player.pos);
  }
  if (c === 'Escape' && G.noLock && !G.endShown) togglePause(!G.paused);
  if (c === 'Enter' && G.state === 'dead' && G.endHidden) showEnd(false);
  if (c === BIND.mute) { SFX.setOn(!SFX.on); updateMuteBtn(); saveOpts(); }
  /* (R — the Reflect Ward — is gone) */
}
function inputUp(c) {
  if (!c) return;
  keys[c] = false;
  if (c === BIND.bag) bagUp54();
  if (c === BIND.fwd) runLatch = false;
  if (c === BIND.attack) mouse.l = false;
  if (c === BIND.support) mouse.r = false;
}
function matchKey83(e) {   /* (the match's input hears every key, after the screen on top: KEYS83) */
  const c = normKey53(e.code);
  if (inGame() && (['Space', 'Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(c) || (actOf53(c) && !e.ctrlKey && !e.metaKey))) e.preventDefault();
  if (e.repeat) return;
  inputDown(c);
}
addEventListener('keyup', e => inputUp(normKey53(e.code)));
addEventListener('blur', () => { for (const k in keys) keys[k] = false; mouse.l = mouse.r = mouse.lPress = mouse.rPress = false; mouse.dx = mouse.dy = 0; ultPress = spacePress = usePress = wDouble = runLatch = false; if (typeof BELT25 !== 'undefined') BELT25.press = BELT25.aim = -1; });
glc.addEventListener('mousedown', e => {
  if (!inGame() || G.paused || G.endShown) return;
  if (!document.pointerLockElement && !G.noLock) requestLock();
  if (e.button !== 0 && e.button !== 2) e.preventDefault();
  inputDown('Mouse' + e.button);
});
addEventListener('mouseup', e => inputUp('Mouse' + e.button));
addEventListener('contextmenu', e => { if (inGame()) e.preventDefault(); });
addEventListener('mousemove', e => {
  mouse.x = e.clientX; mouse.y = e.clientY;
  if (!inGame() || G.paused) return;
  if (document.pointerLockElement === glc || (G.noLock && !G.endShown && !EQ54.pin)) { mouse.dx += e.movementX || 0; mouse.dy += e.movementY || 0; G.mouseIdle = 0; }
});
document.addEventListener('pointerlockchange', () => {
  if (document.pointerLockElement === glc) { G.lockOK = true; return; }
  if (inGame() && !G.paused && !G.endShown && !G.noLock && G.state !== 'dead' && G.state !== 'won' && !EQ54.pin) togglePause(true);   /* (the pinned equipment page frees the mouse on purpose) */
});
document.addEventListener('pointerlockerror', () => lockFailed());
function requestLock() {
  if (G.noLock || !glc.requestPointerLock) { if (!glc.requestPointerLock) lockFailed(); return; }
  try { const r = glc.requestPointerLock(); if (r && r.catch) r.catch(() => lockFailed()); } catch (e) { lockFailed(); }
}
function lockFailed() {
  if (G.lockOK) { toast('Click the game to capture the mouse again'); return; }
  if (!G.noLock) { G.noLock = true; toast('Mouse lock is blocked here — move the mouse to look (screen edges and arrow keys also turn). Opening the file directly in Chrome or Edge works best.'); }
}
function noMana() { MANAF78.t = uiNow78(); sfx('denied'); }   /* the mana bar flashes (no "Not enough mana" toast) */

/* ---------- player control ---------- */
const AIM = { x: 0, y: 0, z: 0 };
function raySphere(ox, oy, oz, dx, dy, dz, cx, cy, cz, r) {
  const fx = ox - cx, fy = oy - cy, fz = oz - cz, b = fx * dx + fy * dy + fz * dz, c = fx * fx + fy * fy + fz * fz - r * r;
  if (c > 0 && b > 0) return -1; const disc = b * b - c; if (disc < 0) return -1; const t = -b - Math.sqrt(disc); return t < 0 ? 0 : t;
}
function computeAim() {
  const ox = cam.x, oy = cam.y, oz = cam.z, dx = cam.fx, dy = cam.fy, dz = cam.fz, t0 = cam.curDist * 0.9;
  let ht = 220, enemy = false;
  for (const m of G.mages) {
    if (m.isPlayer || m.state !== 'alive' || ally(m, G.player)) continue;
    if (m.isMon) { const t = raySphere(ox, oy, oz, dx, dy, dz, m.pos.x, m.pos.y + m.hitY, m.pos.z, m.hitR); if (t > t0 && t < ht) { ht = t; enemy = true; } continue; }
    for (let k = 0; k < 3; k++) { const t = raySphere(ox, oy, oz, dx, dy, dz, m.pos.x, m.pos.y + (k === 0 ? 0.5 : k === 1 ? 1.15 : 1.65), m.pos.z, k === 2 ? 0.36 : 0.52); if (t > t0 && t < ht) { ht = t; enemy = true; } }
  }
  for (let t = t0; t < ht; t += 0.8) { const x = ox + dx * t, y = oy + dy * t, z = oz + dz * t; if (y < terrainH(x, z) || pointBlocked(x, y, z)) { ht = t; enemy = false; break; } }
  AIM.x = ox + dx * ht; AIM.y = oy + dy * ht; AIM.z = oz + dz * ht; G.aimEnemy = enemy;
}
function lookInput(dt) {
  const AS = ASSIST[G.opts.aim | 0], sens = 0.0022 * G.opts.sens * (G.assist && AS ? AS.stick : 1);
  cam.yaw -= mouse.dx * sens; cam.pitch -= mouse.dy * sens; mouse.dx = mouse.dy = 0;
  if (keys.ArrowLeft) cam.yaw += 2.2 * dt; if (keys.ArrowRight) cam.yaw -= 2.2 * dt;
  if (keys.ArrowUp) cam.pitch += 1.4 * dt; if (keys.ArrowDown) cam.pitch -= 1.4 * dt;
  if (G.noLock && !G.endShown && !G.paused && !EQ54.pin && mouse.x > 0) { const e = HW * 0.07; if (mouse.x < e) cam.yaw += 2.0 * dt; else if (mouse.x > HW - e) cam.yaw -= 2.0 * dt; }
  cam.pitch = clamp(cam.pitch, -1.3, 0.95); cam.yaw = angWrap(cam.yaw);
}
function tryCast(p, slot, pressed) {
  const y0 = p.yaw; p.yaw = cam.yaw;
  const AA = assistAim(p, slot); if (castSlot(p, slot, AA.x, AA.y, AA.z)) return;
  p.yaw = y0;
  if (!pressed) return;
  const sp = SP[p.load[slot]];
  if (p.cd[slot] > 0) { shake78(slot); if (slot !== 'basic') sfx('denied'); }   /* the button shakes (no "recharging" toast) */
  else if (p.mana < sp.cost) { shake78(slot); noMana(); }
}
function playerControl(dt) {
  const p = G.player;
  if (!spellCtl9414()) lookInput(dt);   /* (holding Alt reads the spell buttons) */
  aimAssistTick(dt);
  const f = (isHeld('fwd') ? 1 : 0) - (isHeld('back') ? 1 : 0), s = (isHeld('right') ? 1 : 0) - (isHeld('left') ? 1 : 0), sy = Math.sin(cam.yaw), cy = Math.cos(cam.yaw);
  let wx = sy * f - cy * s, wz = cy * f + sy * s; const wl = hyp(wx, wz); if (wl > 0) { wx /= wl; wz /= wl; }
  const shift = isHeld('sprint') || isHeld('blink');   /* (held in the air: a dive) */
  /* the Dash key (Shift) */
  if (wDouble) { wDouble = false; if (p.state === 'alive' && !blinkMage(p, wx, wz)) shake78('blink'); }
  if (!isHeld('fwd')) runLatch = false;
  p.in.x = wx; p.in.z = wz; p.in.sprint = isHeld('sprint') || runLatch; p.in.dive = shift;
  /* a press just before you land still jumps (buffer); a press just after you leave a ledge too (coyote) */
  const canJ = p.onGround || (p.coy39 > 0 && p.vel.y <= 0.5);
  if (spacePress) p.jBuf39 = 0.15; else if (p.jBuf39 > 0) p.jBuf39 -= dt;
  p.in.jump = p.jBuf39 > 0 && canJ; if (p.in.jump) p.jBuf39 = 0;
  p.in.jumpHeld = isHeld('jump');
  p.in.fly = isHeld('jump') && !p.onGround && !canJ && p.state === 'alive' && (p.vel.y < 6 || p.flying);   /* hold Space in the air to fly up on mana */
  playerUse38(p, usePress);   /* E takes the book or weapon you stand by, or reopens a chest's choice */
  usePress = false;
  p.in.glide = isHeld('jump') || (p.updraftT > 0 && !shift);
  spacePress = false;
  if (wl > 0 || mouse.l || mouse.r || p.castT > 0 || p.state === 'drop' || !p.onGround) { p.yaw = approachAng(p.yaw, cam.yaw, 12 * dt); p.turn60 = false; }   /* (a block faces where you look) */
  else { const r = Math.abs(angWrap(cam.yaw - p.yaw)); if (r > 1.25) p.turn60 = true; if (p.turn60) { p.yaw = approachAng(p.yaw, cam.yaw, 5 * dt); if (r < 0.12) p.turn60 = false; } }   /* standing, you look round first (the head), then turn on the spot */
  if (p.state === 'alive') {
    computeAim();
    beltPlayer25(p);   /* drink, use, or aim and throw (0395) */
    holdCast(p, dt); /* tap = cast on release (even a one-frame click), hold = charge */
    if (ultPress) { const A = assistAim(p, 'ult'), y0 = p.yaw; p.yaw = cam.yaw; cancelHold(p); if (!castUlt(p, A.x, A.y, A.z)) p.yaw = y0; }
  }
  mouse.lPress = mouse.rPress = ultPress = false;
}
function spectateControl(dt) {
  G.mouseIdle += dt;
  lookInput(dt);
  if (G.mouseIdle > 1.5) cam.yaw += dt * 0.18;
  if (spacePress && G.state === 'dead') nextSpec();
  spacePress = false; mouse.lPress = mouse.rPress = false;
}
function nextSpec() {
  const alive = G.mages.filter(m => m.state === 'alive' && !m.isPlayer && !m.isMon);
  if (!alive.length) { G.spec = null; return; }
  const i = G.spec ? alive.indexOf(G.spec) : -1; G.spec = alive[(i + 1) % alive.length];
}

/* ---------- per-mage status: updraft columns, regen focus, burning, slows ---------- */
function updraftCheck(m) {
  let inside = null;
  for (const u of WORLD.ups) { const dx = m.pos.x - u.x, dz = m.pos.z - u.z; if (dx * dx + dz * dz < 2.7 * 2.7 && m.pos.y < u.top && m.pos.y > u.y - 1.5) { inside = u; break; } }
  if (inside) {
    if (!m.inUp) {
      m.onGround = false; if (m.vel.y < 9) m.vel.y = 9;
      if (m.dist < 120) burst(inside.x, Math.max(m.pos.y, inside.y) + 0.5, inside.z, [0.5, 0.95, 1], 18, 7, 0.6, 0.22, -6, 'wind');
      if (m.isPlayer) { sfx('updraft'); G.tips.updraft = 1; }
    }
    m.inUp = true; m.updraftT = 5;
  } else m.inUp = false;
}
function updateStatus(m, dt) {
  /* short movement record: bots aim at what they saw a moment ago, like a person's reaction time */
  m.histT -= dt; if (m.histT <= 0) { m.histT = 0.05; m.hist.push({ t: G.mt, x: m.pos.x, y: m.pos.y, z: m.pos.z, vx: m.vel.x, vz: m.vel.z }); if (m.hist.length > 12) m.hist.shift(); }
  if (m.stamina === undefined) { m.stamina = m.maxStam = STAM.max; m.stamLock = false; m.stamDelay = 0; }
  if (m.stamDelay > 0) m.stamDelay = Math.max(0, m.stamDelay - dt);
  else if (m.stamina < m.maxStam) {
    const sRate = stamRate99(m);
    m.stamina = Math.min(m.maxStam, m.stamina + sRate * dt);
    if (m.stamLock && m.stamina >= m.maxStam - 0.01) { m.stamina = m.maxStam; m.stamLock = false; m.stamUnlockT = G.time; if (m.isPlayer && G.state === 'play') sfx('chargeFull', m.pos); }
  }
  m.blinkCd = m.stamLock ? Math.max(0, (m.maxStam - m.stamina) / stamRate99(m)) : 0;
  if (m.twin88) twinTick88(m, dt);   /* Twin Gale's dashes come back */
  { const rh = rHeld844(m); const ck = cdK25(m); for (const k in m.cd) if (m.cd[k] > 0 && !(rh && k === 'combo')) m.cd[k] = Math.max(0, m.cd[k] - dt * ck); }   /* (a Sage's hat: 0395) */   /* (the right click's cooldown waits while its spell runs) */
  if (m.shieldDelay > 0) m.shieldDelay -= dt;
  bubTick76(m);   /* a broken bubble is back after 15 s */
  if (m.baseMaxMana > 0) treeSyncMana99(m);
  const shTop = m.shieldMax * fracCap98(m);   /* (Light's Fracture — a cracked bubble mends only to 70%) */
  const shCan = m.shieldMax > 0 && m.shield < shTop - 0.01 && m.shieldDelay <= 0 && !bubDown76(m), mnCan = m.mana < m.maxMana - 0.01;
  let mr = mnCan ? MANA_RATE : 0, sr = shCan ? SHIELD_RATE : 0;
  if (!mnCan && shCan) sr += MANA_RATE;
  if (!shCan && mnCan && m.shieldMax > 0) mr += SHIELD_RATE;
  if (m.flying) mr = 0;   /* (no mana comes back while you fly) */
  if (m.lz85) mr = 0;   /* (none while the Arcane laser fires) */
  if (manaWait95(m)) mr = 0;   /* (mana waits 0.5 s after you use it) */
  if ((m.sprT34 = (m.sprT34 || 0) - dt) <= 0) { m.sprT34 = 0.25; m.spring34 = null; if (!m.isMon) for (const s of WORLD.springs) if (Math.abs(s.x - m.pos.x) < SPRING_R34 && Math.abs(s.z - m.pos.z) < SPRING_R34 && hyp(s.x - m.pos.x, s.z - m.pos.z) < SPRING_R34 && Math.abs(s.y - m.pos.y) < 4) { m.spring34 = s; break; } }
  if (!m.isMon && m.state === 'alive') mr *= regen34(m, dt);   /* the Artifact and the springs */
  if (m.halfRegenT > 0) { m.halfRegenT -= dt; mr *= 0.5; } /* Grave Chill */
  if (m.overT > 0 && m.load && m.load.combo === 'overcharge') mr *= 1 + EN88.mana;   /* Energetic's mana */
  m.flow = !mnCan && shCan ? 'shield' : (mnCan && m.shieldMax > 0 && m.shield >= m.shieldMax - 0.01 ? 'mana' : null);
  m.mana = Math.min(m.maxMana, m.mana + mr * dt); m.shield = sr > 0 ? Math.min(shTop, m.shield + sr * dt) : Math.min(m.shieldMax, m.shield); m.mana95 = m.mana;   /* (what is left after the refill — a drop by next frame is mana used) */
  if (m.slowT > 0) { m.slowT -= dt; if (m.dist < 80 && FXR18() < dt * 10) part(m.pos.x + fxr83(-0.5, 0.5), m.pos.y + fxr83(0.2, 1.8), m.pos.z + fxr83(-0.5, 0.5), 0, -0.3, 0, 0.6, 0.14, 0.02, 0.6, 0.9, 1, 1, 0, 0); }
  if (m.burnT > 0) {
    m.burnT -= dt; m.burnAcc += dt;
    if (m.dist < 80 && FXR18() < dt * 18) part(m.pos.x + fxr83(-0.4, 0.4), m.pos.y + fxr83(0.2, 1.6), m.pos.z + fxr83(-0.4, 0.4), 0, fxr83(1.5, 3), 0, 0.5, 0.3, 0.05, 1, fxr83(0.4, 0.7), 0.1, 1, 0, 0);
    if (m.burnAcc >= 0.499 || (m.burnT <= 0 && m.burnAcc >= 0.35)) { m.burnAcc = Math.max(0, m.burnAcc - 0.5); damage(m, m.burnDps * 0.5, m.burnBy && m.burnBy !== m ? m.burnBy : null, 'burn'); }
  }
  beltTick25(m, dt);   /* a draught, an elixir, health coming back (0395) */
  if (m.state === 'alive') statusFx2(m, dt);
  m.hurtT += dt; m.flash -= dt; m.castT -= dt; if (m.updraftT > 0) m.updraftT -= dt;
}
function onPlayerLand() {
  if (G.landed) return; G.landed = true;   /* no how-to toast on landing — it all lives in How to play */
}
function onPlayerDeath(src, key) {
  G.state = 'dead'; G.deathT = 0; G.killer = src ? src.name : (key === 'storm' ? 'the Spellstorm' : null);
  G.spec = src && !src.isMon && src.state === 'alive' ? src : null; G.mouseIdle = 9;
  sfx('defeat');
  const p = src && src.isBot && src.ai && src.ai.prof862;
  if (p && p.src === 'player' && !src.ai.sig862) G.killer = `${src.name} (plays like ${p.name})`;
}
function checkEnd() {
  if (G.over) return;
  const left = G.mages.filter(m => m.state !== 'dead' && !m.isMon);
  if (left.length > 1) return;
  G.over = true; G.winner = left[0] || null;
  if (G.winner) G.winner.place = 1;
  if (G.winner && G.winner.isPlayer) { G.state = 'won'; G.victoryT = 0; sfx('victory'); banner('LAST MAGE STANDING', 'You won the Spellstorm Battle Royale!', [1, 0.85, 0.4]); }
  else if (G.endShown) showEnd(false);
}
function ambientFX(dt) {
  const bi = biomeAt(cam.x, cam.z, terrainH(cam.x, cam.z)), W = G.wind;
  const sp = (r, g, b, a, vx, vy, vz, size, life, al, h0, h1) => { const x = cam.x + rnd(-18, 18), z = cam.z + rnd(-18, 18); part(x, Math.max(terrainH(x, z), 0) + rnd(h0, h1), z, vx, vy, vz, life, size, size, r, g, b, a, 0, 0, al); };
  if (bi === B_AUTUMN && Math.random() < dt * 9) sp(0.95, rnd(0.38, 0.65), 0.14, 0.95, rnd(-0.8, 0.8) + W.x * 0.3, -rnd(0.6, 1.2), rnd(-0.8, 0.8), 0.1, rnd(3, 5), true, 3, 8);
  if (bi === B_BLOSSOM && Math.random() < dt * 12) sp(1, 0.74, 0.86, 0.95, rnd(-0.8, 0.8) + W.x * 0.3, -rnd(0.4, 0.9), rnd(-0.8, 0.8), 0.08, rnd(3, 5), true, 3, 8);
  if (bi === B_FROST && Math.random() < dt * 22) sp(1, 1, 1, 0.9, rnd(-0.5, 0.5) + W.x * 0.4, -rnd(1, 2), rnd(-0.5, 0.5), 0.06, rnd(3, 5), false, 2, 10);
  if (bi === B_BAD && Math.random() < dt * 5) sp(0.85, 0.65, 0.45, 0.32, W.x * 0.8 + rnd(-0.5, 0.5), rnd(-0.1, 0.2), W.z * 0.8, 0.55, rnd(2, 4), true, 0.3, 2);
  if ((G.tod > 0.62 || (G.lastLoc && G.lastLoc.kind === 'forest')) && (bi === B_MEADOW || bi === B_BLOSSOM) && Math.random() < dt * 7) sp(0.85, 1, 0.45, 1, rnd(-0.3, 0.3), rnd(-0.1, 0.25), rnd(-0.3, 0.3), 0.07, rnd(2.5, 4), false, 0.4, 3);
  const L = G.lastLoc;
  if (L) {
    const sq = (r, g, b, vy) => { const x = cam.x + rnd(-16, 16), z = cam.z + rnd(-16, 16); part(x, terrainH(x, z) + rnd(0.4, 3.5), z, rnd(-0.4, 0.4), vy + rnd(-0.2, 0.2), rnd(-0.4, 0.4), rnd(2, 4), 0.12, 0.1, r, g, b, 1, 0, 0); };
    if (L.kind === 'forest' && Math.random() < dt * 8) sq(0.8, 1, 0.45, 0.1);
    if (L.kind === 'spire' && Math.random() < dt * 8) sq(0.75, 0.55, 1, 0.6);
    if (L.kind === 'ember' && Math.random() < dt * 10) sq(1, 0.55, 0.15, 1.4);
  }
  for (const s of WORLD.springs) {
    if (hyp(s.x - cam.x, s.z - cam.z) > 110) continue;
    const L = s.kind === 'life', active = G.mages.some(m => m.state === 'alive' && !m.isMon && m.spring34 === s);
    if (Math.random() < dt * (active ? 12 : 5)) part(s.x + rnd(-3, 3), s.y + rnd(0.2, 1), s.z + rnd(-3, 3), 0, rnd(0.6, active ? 2.0 : 1.4), 0, rnd(1.2, 2.2), active ? 0.16 : 0.12, 0.04, L ? 0.45 : 0.45, L ? 1 : 0.85, L ? 0.52 : 1, 1, 0, 0);
    if (Math.random() < dt * (active ? 2.2 : 0.7)) G.rings.push({ x: s.x, y: s.y + 0.15, z: s.z, t: 0, life: 1.4, R: active ? 4.8 : 3.6, col: L ? [0.42, 1, 0.55] : [0.42, 0.82, 1] });
  }
  for (const F of WORLD.falls) {
    if (hyp(F.x - cam.x, F.z - cam.z) > 160) continue;
    if (Math.random() < dt * 25) part(F.x + rnd(-0.5, 0.5), F.y - rnd(0, 2), F.z + rnd(-0.5, 0.5), rnd(-0.3, 0.3), -rnd(2, 5), rnd(-0.3, 0.3), 1.5, 0.12, 0.08, 0.85, 0.95, 1, 0.8, 9, 0.2);
    if (Math.random() < dt * 6) part(F.x + rnd(-2, 2), F.y1 + rnd(0, 1.5), F.z + rnd(-2, 2), rnd(-0.5, 0.5), rnd(0.3, 1), rnd(-0.5, 0.5), 2, 1, 2.2, 0.9, 0.95, 1, 0.35, 0, 0.5, true);
  }
}

/* ---------- update ---------- */
function updateCore(dt) {   /* (the rest of the frame is listed in update) */
  G.time += dt; G.mt += dt;
  if (G.hitT > 0) G.hitT -= dt; if (G.breakT > 0) G.breakT -= dt;
  G.hurt = Math.max(0, G.hurt - dt * 1.4); G.shieldFx = Math.max(0, G.shieldFx - dt * 2.2);
  for (const id in G.shownT) G.shownT[id] -= dt;
  SkyCast94.tick(dt); setTOD(Math.min(1, stormProgress() * 1.12));
  if (G.state === 'play') playerControl(dt); else if (G.state !== 'prev') spectateControl(dt);
  for (const m of G.mages) if (m.isBot) botUpdate(m, dt);
  for (const m of G.mages) {
    if (m.state === 'drop') updateDrop(m, dt);
    else if (m.state === 'alive') { if (!m.isMon) { moveMage(m, dt); updraftCheck(m); } updateStatus(m, dt); }
    m.in.jump = false;
  }
  separate60();   /* bodies don't overlap */
  updateStorm(dt); updateProj(dt); updateZones(dt); updateTraps(dt); updateNature(dt); updateLater(dt); updateMinis(dt); updateMonsters(dt); updateUlts(dt);
  updateLoot(dt); look83(updateParts, dt);   /* (what is only seen rolls the look dice: DICE83) */
  for (const f of G.flashes) f.t += dt; if (G.flashes.length) keep97(G.flashes, f => f.t < f.life);   /* (in place, no new array a frame) */
  for (const b of G.bolts) b.t += dt; for (const s of G.streaks) s.t += dt; for (const r of G.rings) r.t += dt; for (const r of G.ripples) r.t += dt;
  keep97(G.bolts, b => b.t < b.life); keep97(G.streaks, s => s.t < s.life); keep97(G.rings, r => r.t < r.life); keep97(G.ripples, r => r.t < r.life);
  for (const m of G.mages) {
    m.dist = hyp3(m.pos.x - cam.x, m.pos.y - cam.y, m.pos.z - cam.z);
    if ((m.state === 'alive' || m.state === 'drop') && !m.isMon) { animateMage(m, dt); computePose(m); }
  }
  { const R0 = Math.random; Math.random = FXR18; try {   /* (the cloth is only seen — the look dice: DICE83) */
  G.capeAcc += dt; let n = 0;
  detail83();   /* who is seen, how big, who wears a cloak — one detail system */
  pick65();   /* who wears moving cloth */
  while (G.capeAcc >= 1 / 60 && n < 2) { G.capeAcc -= 1 / 60; n++; step69(1 / 60); for (const m of G.mages) { if (m.cape83) capeStep(m, 1 / 60); if (m.cl65on) step65(m, 1 / 60); } }   /* (a cloak only on a seen mage who wears one) */
  if (n >= 2) G.capeAcc = 0;
  for (const m of G.mages) if (!m.cape83 && m.cape) m.cape.init = false;
  if (n) clothMark83();   /* (where each body was at this step: carry83) */
  } finally { Math.random = R0; } }
  look83(ambientFX, dt);
  G.discT -= dt; if (G.discT <= 0) { G.discT = 0.4; checkDiscovery(); }
  G.losT -= dt;
  if (G.losT <= 0) { G.losT = 0.15; for (const m of G.mages) if (m.isBot && m.state === 'alive' && m.dist < 45) G.los[m.id] = hasLOS(cam.x, cam.y, cam.z, m.pos.x, m.pos.y + 1.4, m.pos.z) && !(G.player && hidden25(G.player, m)); }   /* (no plate over a rival in smoke: 0395) */
  if (G.state === 'dead') { G.deathT += dt; if (G.deathT > 2.4 && !G.endShown) showEnd(false); if (!G.spec || G.spec.state !== 'alive') nextSpec(); }
  if (G.state === 'won' && G.victoryT >= 0) { G.victoryT += dt; if (G.victoryT > 2 && !G.endShown) showEnd(true); }
  SFX.ambience(dt);
}

/* ---------- camera ---------- */
function camBlocked(x, y, z) {
  if (y < terrainH(x, z) + 0.3) return true;
  const k = gIdx(x, z); if (k < 0) return false;
  const cell = WORLD.grid[k];
  for (let i = 0; i < cell.length; i++) { const c = cell[i]; if (c.br < 1.3 || y > c.top || y < c.bot || (c.bld && c.bld !== CAM74.in)) continue; if (insideCol(c, x, z, 0.2)) return true; }   /* (a building only blocks the camera from inside it: from outside it fades instead) */
  return false;
}
function updateCamera(dt) {
  let px, py, pz, dist, sh = 0.75;
  const f = focusMage();
  if (!f) return;
  CAM74.in = unitAt74(f.pos.x, f.pos.y + 1.0, f.pos.z) || standOn74(f);   /* the building you are inside, or standing on */
  px = f.pos.x; py = f.pos.y + 1.75; pz = f.pos.z;
  if (f === G.player && G.state === 'play') { const d0 = G.dip60 || 0, v0 = G.dip60V || 0; G.dip60V = v0 + (-90 * d0 - 13 * v0) * dt; G.dip60 = clamp(d0 + G.dip60V * dt, -0.3, 0.1); py += G.dip60; }   /* a hard landing dips the camera */
  dist = (f.state === 'drop' || f.gliding) ? 7.5 : 4.8;
  if (G.state === 'dead' || G.state === 'won') { dist = 9; sh = 0; }
  cam.dist += (dist - cam.dist) * (1 - Math.exp(-4 * dt));
  const cp = Math.cos(cam.pitch); cam.fx = Math.sin(cam.yaw) * cp; cam.fy = Math.sin(cam.pitch); cam.fz = Math.cos(cam.yaw) * cp;
  /* the shoulder offset is checked too */
  { const ox = -Math.cos(cam.yaw), oz = Math.sin(cam.yaw); let s2 = sh; while (s2 > 0.01 && camBlocked(px + ox * s2, py, pz + oz * s2)) s2 -= 0.15; s2 = Math.max(0, s2); px += ox * s2; pz += oz * s2; }
  /* under a low roof or an arch the head itself can be inside the roof: the pivot drops until it is clear */
  { const y0 = f.pos.y + 0.9; while (py > y0 && camBlocked(px, py, pz)) py -= 0.15; }
  let d = cam.dist;
  for (let t = 0.1; t <= cam.dist; t += 0.2) if (camBlocked(px - cam.fx * t, py - cam.fy * t, pz - cam.fz * t)) { d = Math.max(0.08, t - 0.25); break; }
  if (CAM74.in) d = camRoom74(CAM74.in, px, py, pz, -cam.fx, -cam.fy, -cam.fz, d);   /* inside a building the camera stays in your room */
  /* the shoulder view can put a pillar between the camera and your head; then come in until the head is seen */
  if (sh > 0) { const hx = f.pos.x, hy = f.pos.y + 1.55, hz = f.pos.z; for (let n = 0; n < 12 && d > 0.3; n++) { const cx = px - cam.fx * d, cy = py - cam.fy * d, cz = pz - cam.fz * d; let hit = false; for (let t = 0.1; t < 0.9 && !hit; t += 0.1) hit = camBlocked(cx + (hx - cx) * t, cy + (hy - cy) * t, cz + (hz - cz) * t); if (!hit) break; d = Math.max(0.3, d * 0.75); } }
  /* coming in is instant (never through a wall), going back out is eased so the view does not pop */
  const d0 = cam.d71; if (d0 !== undefined && d > d0) d = d0 + (d - d0) * (1 - Math.exp(-7 * dt));
  cam.d71 = d; cam.curDist = d;
  cam.x = px - cam.fx * d; cam.y = py - cam.fy * d; cam.z = pz - cam.fz * d;
  fade74(dt, f);   /* a building between the camera and you fades */
  if (G.shake > 0.001) { const kS = clamp(G.opts && G.opts.shake !== undefined ? G.opts.shake : 1, 0, 1) * (G.opts && G.opts.rm ? 0.2 : 1), s = G.shake * 0.3 * kS; if (s > 0.0001) { cam.x += rnd(-s, s); cam.y += rnd(-s, s); cam.z += rnd(-s, s); } G.shake = Math.max(0, G.shake - dt * 2.2); }
  const g = terrainH(cam.x, cam.z) + 0.3; if (cam.y < g) cam.y = g;
  const p = G.player; let tf = 1.17;
  if (p && (p.state === 'drop' || p.gliding)) tf = 1.32; else if (p && p.in.sprint && p.onGround && hyp(p.vel.x, p.vel.z) > 8) tf = 1.25;
  cam.fov += (tf - cam.fov) * (1 - Math.exp(-4 * dt));
}
/* ---------- rendering ---------- */
//# sourceURL=game/1-core/1240_game-state-input-loop-rendering.js

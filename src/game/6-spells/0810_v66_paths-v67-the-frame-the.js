/* ===== 0810_v66_paths-v67-the-frame-the.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Paths → the frame the tree's modes are built on ===== */

/* ---------- gear rarity ---------- */
const CHESTW66 = [15, 50, 20, 10, 4, 1], BOSSW66 = [0, 0, 35, 40, 20, 5];
TIER16.push({ name: 'Red', col: [1, 0.28, 0.42], css: '#ff4a6b', v: 0.25 });
['Green', 'Blue', 'Violet', 'Gold', 'Red'].forEach((n, i) => { TIER16[i + 1].name = n; });   /* the blueprint's colours (Common, Rare, Epic, Legendary, Mythic) */
FLY40.push({ cost: 6, up: 10.4, top: 44 });   /* (Mythic boots) */
function rollChestDrop66(boss) { const w = boss ? BOSSW66 : CHESTW66; let r = Math.random() * 100; for (let i = 0; i < 6; i++) { r -= w[i]; if (r <= 0) return i; } return 1; }   /* 0 nothing (the blueprint's consumable), 1-5 a rarity */
function rollTier66(boss) { let t = 0, n = 0; while (t === 0 && n++ < 9) t = rollChestDrop66(boss); return t || 1; }   /* a rarity (0 is rolled again) */

/* ---------- 'p6…' spells ---------- */
function isP66(id) { return typeof id === 'string' && id.charCodeAt(0) === 112 && id.charCodeAt(1) === 54; }   /* 'p6…': a mode's own spell */

/* ---------- the ultimate modes ---------- */
const ULT66 = {};   /* id: { name, desc, el, range, cast(m, A) } — filled by */
function pathUlt66(m) { return ults68(m)[0] || null; }   /* (the first part of your ultimate, or null: locked) */
function ultInfo66(m) { const L = ults68(m); if (!L.length) return null; const U = L[0], n = ultName68(m); return { name: n, short: n, sub: ELEM[U.el].name, desc: L.map(q => q.desc).join('; '), e1: U.el, form: 'path' }; }   /* (one name; its line, then what each part adds) */
const ULTGAP76 = 1.2;   /* seconds between merged parts */
function castUltPath66(m, ax, ay, az) {
  if (m.state === 'alive' && G.p66) { const iceF = G.p66.find(e => e.k === 'iceF89' && e.m === m && !e.end); if (iceF) return iceFieldTap99(m, iceF); }
  const U = pathUlt66(m); if (!U) return null;
  if (m.state !== 'alive' || (m.ult || 0) < ULT_MAX) return castUltCore(m, ax, ay, az);   /* (says why not) */
  ultGo9411(m); m.ults = (m.ults || 0) + 1; m.castT = 0.6;   /* (its turn starts — it comes back 60 s after it has run its course) */
  const name = ultName68(m);
  const c1 = ELEM[U.el].col;
  if (m.dist < 160 || m.isPlayer) { flash(m.pos.x, m.pos.y + 2, m.pos.z, 11, c1, 1.2); burst(m.pos.x, m.pos.y + 1.4, m.pos.z, c1, 30, 7, 0.8, 0.3, -4); G.shake = Math.max(G.shake, clamp(1 - m.dist / 50, 0, 1) * 0.6); sfx('ult', m.pos); }
  if (!Number.isFinite(ax) || !Number.isFinite(ay) || !Number.isFinite(az)) { ax = m.pos.x + Math.sin(m.yaw) * 20; ay = m.pos.y + 1.1; az = m.pos.z + Math.cos(m.yaw) * 20; }
  const o = castOrigin(m, { x: 0, y: 0, z: 0 }); let dx = ax - o.x, dy = ay - o.y, dz = az - o.z; const L = hyp3(dx, dy, dz) || 1; dx /= L; dy /= L; dz /= L;
  m.yaw = Math.atan2(dx, dz);
  const whole = U.whole76;   /* (Arcane's and Fire's ultimates time all their parts inside the first) */
  ultTag9411(m, () => ults68(m).forEach((U2, i) => {   /* the merged parts fire one after another, in the tree's order (all it makes carries m) */
    const key = 'u66' + U2.id; WULT_NAME[key] = U2.name; WULT_EL[key] = [U2.el]; ULT_KEY[key] = U2.el;
    const go = () => { if (m.state === 'alive') U2.cast(m, { key, ax, ay, az, o, dx, dy, dz, col: c1 }); };
    if (i === 0) go(); else if (!whole) later(ULTGAP76 * i, go);
  }));
  return true;
}
/* ---------- the effects list (zones that need more than G.zones offers) ---------- */
function tickPaths66(dt) {
  if (!G.p66) G.p66 = [];
  for (let i = G.p66.length - 1; i >= 0; i--) {
    const E = G.p66[i]; E.t += dt;
    if (FX66[E.k] && (E.u9411 ? ultTag9411(E.u9411, () => FX66[E.k](E, dt)) : FX66[E.k](E, dt)) === false) { G.p66.splice(i, 1); continue; }   /* (a step of an ultimate's effect: what it makes carries its caster) */
    if (E.life !== undefined && E.t >= E.life) G.p66.splice(i, 1);
  }
  for (const m of G.mages) if (m.state === 'alive' && !m.isMon && m.path66) tickMage66(m, dt);
  wfxTick89(dt);   /* (the world's effects: 1990) */
}
const FX66 = {};   /* kind: (E, dt) => false to end it */
const DRAW66 = {};  /* kind: (E, far) => sprites and beams (drawn in drawOverlays2) */
function fxOver66(far) {
  if (G.p66) {
    for (const E of G.p66) { const f = DRAW66[E.k]; if (f && hyp((E.x || 0) - cam.x, (E.z || 0) - cam.z) < far) f(E, far); }
    for (const Z of G.zones) { const f = DRAW66[Z.k]; if (f && hyp(Z.x - cam.x, Z.z - cam.z) < far) f(Z, far); }
    for (const m of G.mages) if (m.state === 'alive' && m.path66 && m.dist < 120 && DRAWM66.length) for (const f of DRAWM66) f(m);
  }
  drawDbg854(); drawDbg855();   /* (the debug views, F8: 1600, 1650) */
  stunFx88();   /* (stunned by the sun's pillar: 1790) */
  for (const m of G.mages) if (!m.isMon && m.state === 'alive' && m.load) sigFx89(m);   /* (a weapon's release glow: 1920) */
  seedDraw9414(far); spotPool9414(far);   /* (2110) */
}
const DRAWM66 = [];   /* per-mage looks (a parry shield …) */
const TICKM66 = [];   /* per-mage timers */
function tickMage66(m, dt) { for (const f of TICKM66) f(m, dt); }

/* ---------- bots ---------- */
/* when a bot may use any element's right click (BOTR66): returns false to use the left click instead */
const BOTR66 = {
  p6echo: (b, t, d) => b.ai.los && d < (SP[b.load.basic].range || 40) * 0.9 && b.mana >= 28,
  p6orbit: (b, t, d) => !(b.fskinT > G.time) && (b.hurtT < 1.6 || b.hp < 0.78 * b.maxHp || d < 18),
  p6frost: (b) => { const c = b.ice87 && b.ice87.c, mx = c ? c.length : ((typeof ICE87 !== 'undefined' && ICE87.cr && ICE87.cr.n ? ICE87.cr.n[2] : 5)); let n = 0; if (c) for (const q of c) if (q.up) n++; return n < mx - 1 && (b.hurtT < 1.8 || b.hp < 0.8 * b.maxHp || n === 0); },
  p6dorb: (b, t, d) => b.ai.los && d < 36 && b.hp > 0.55 * b.maxHp && b.mana >= 18,
  overcharge: (b, t, d) => b.ai.los && d < 55 && (b.mana < b.maxMana * 0.65 || b.hurtT < 1.2 || d > 16),
  regrowth: (b) => b.hp < 0.78 * b.maxHp,
  holyShield: (b, t, d) => b.ai.los && d < 36 && b.ai.state !== 'flee' && b.mana >= 24,
  tailwind: (b, t, d) => (b.t67 && line67(b, 'r') ? b.hurtT < 1.0 || b.hp < 0.62 * b.maxHp || (windR88(b) >= 2 && d < WND78.bot) : b.hp < 0.48 * b.maxHp && b.hurtT < 1.5),
  healingRain: (b, t, d) => d <= WTR88.rain.bot || b.hp < 0.65 * b.maxHp,
  stoneWall: (b) => b.hurtT < 1.5 || b.hp < 0.65 * b.maxHp
};
function botRight66(b, t, d) { const f = BOTR66[b.load.combo]; return f ? f(b, t, d) : true; }
function botCluster89(b, t, R) {
  let sx = t.pos.x, sz = t.pos.z, n = 1;
  for (const o of G.mages) { if (o === b || o === t || o.state !== 'alive' || ally(o, b) || o.owner) continue; if (hyp(o.pos.x - t.pos.x, o.pos.z - t.pos.z) < R) { sx += o.pos.x; sz += o.pos.z; n++; } }
  return { x: sx / n, y: t.pos.y + 0.8, z: sz / n, n };
}
function botUlt66(b) {
  const ai = b && b.ai, g = ai && ai.g89;   /* its patience (gene 9, qUltPatience: 1980): above 0.5 it holds its ultimate for two foes together, a finish, or until it has waited long enough */
  if (ai && (b.ult || 0) < ULT_MAX) ai.ultW89 = 0;
  else if (g && g[9] > 0.5 && pathUlt66(b)) {
    const t = ai.target; if (!ai.ultW89) ai.ultW89 = G.mt;
    if (t && t.state === 'alive') {
      const C = botCluster89(b, t, 12);
      const finish = eff(t) < 0.35 * (t.maxHp + t.shieldMax), waited = G.mt - ai.ultW89 > 30 * (g[9] - 0.5) * 2;
      if (C.n < 2 && !finish && !waited) return true;   /* (held: the caller asks again next think) */
    }
  }
  const U = pathUlt66(b); if (!U) return false;
  if ((b.ult || 0) < ULT_MAX || b.ai.chg || Math.random() > 0.1) return true;
  const el = bookOf38(b);
  if (U.cast === judge89) {   /* Light's Judgement: 3 s channel with 150 Aegis shield — wait for a living target within 110 m and keep close threats clear */
    const jt = b.ai.target;
    if (!jt || jt.state !== 'alive' || hyp(jt.pos.x - b.pos.x, jt.pos.z - b.pos.z) > 110) return true;
    if (eff(b) < 0.45 * (b.maxHp + b.shieldMax) || b.jd88 > G.time) return true;
    for (const q of G.mages) { if (q === b || q.state !== 'alive' || ally(q, b) || q.isMon) continue; if (hyp(q.pos.x - b.pos.x, q.pos.z - b.pos.z) < 9 && hasLOS(b.pos.x, b.pos.y + 1.6, b.pos.z, q.pos.x, q.pos.y + 1.3, q.pos.z)) return true; }
    castUlt(b, b.pos.x + Math.sin(b.yaw) * 5, b.pos.y + 1, b.pos.z + Math.cos(b.yaw) * 5); return true;
  }
  const t = b.ai.target; if (!t || t.state !== 'alive') return true; const d = hyp(t.pos.x - b.pos.x, t.pos.z - b.pos.z);
  if (d > (U.range || 40) || (U.los && !b.ai.los) || (U.near && d > U.near)) return true;
  /* element-smart checks: Nature Druid Spirits saves for hurt/close/crowd; Wind/Water need clear forward sightline */
  if (el === 'nature' && b.hp > 0.85 * b.maxHp && d > 22 && botCluster89(b, t, 14).n < 2) return true;
  if ((el === 'wind' || el === 'water') && !hasLOS(b.pos.x, b.pos.y + 1.5, b.pos.z, t.pos.x, t.pos.y + 1.2, t.pos.z)) return true;
  const aoeEl = el === 'arcane' || el === 'fire' || el === 'earth' || el === 'frost' || el === 'storm' || el === 'shadow' || el === 'wind';
  let a;
  if (aoeEl) a = botCluster89(b, t, 13);
  else if (el === 'water') { const ws = (typeof WTR88 !== 'undefined' && WTR88.wave && WTR88.wave.spd) || 16, lt = clamp(d / ws, 0, 2.2); a = { x: t.pos.x + (t.vel.x || 0) * lt, y: t.pos.y + 1, z: t.pos.z + (t.vel.z || 0) * lt }; }
  else a = botAimAt(b, t, b.load.basic);
  b.yaw = Math.atan2(a.x - b.pos.x, a.z - b.pos.z); castUlt(b, a.x, a.y, a.z);
  return true;
}


/* ---------- the Spellbook focus, and a Path Tome on the ground: a leather book with gold corners and a gem ---------- */
function bookParts66(b, c, ec, s) {
  const lea = c.leather66 || [0.3, 0.17, 0.28], trim = c.trim || [0.95, 0.78, 0.3];
  b.box(0.075 * s, 0.25 * s, 0.19 * s, lea, { vary: 0.04 });                                                     /* the cover */
  b.push().t(0.006 * s, 0.006 * s, 0).box(0.062 * s, 0.232 * s, 0.17 * s, [0.94, 0.9, 0.8]).pop();              /* the pages */
  b.push().t(-0.037 * s, 0, 0).box(0.012 * s, 0.256 * s, 0.05 * s, scl(lea, 0.7)).pop();                         /* the spine */
  for (const sy of [-1, 1]) for (const sz of [-1, 1]) b.push().t(0.04 * s, sy * 0.115 * s, sz * 0.085 * s).box(0.012 * s, 0.03 * s, 0.03 * s, trim, { e: 0.2 }).pop();   /* gold corners */
  b.push().t(0.042 * s, 0, 0).sphere(0.026 * s, ec, { e: 0.95, lat: 4, lon: 6 }).pop();                           /* the gem */
}
function tomeMesh66(el) { const b = new MB(() => 0.5); b.push().rz(0.2); bookParts66(b, { trim: [0.95, 0.8, 0.4], leather66: scl(ELEM[el].col, 0.45) }, ELEM[el].col, 2.2); b.pop(); return b; }

/* ---------- the blueprint's balance lines (section 5): spells the Classic kits and the bots still use ---------- */
Object.assign(SP.regrowth, { cost: 24, cd: 11 });
/* R: the Reflect Ward, the same for every mage (the equipment page and its tips) */
//# sourceURL=game/6-spells/0810_v66_paths-v67-the-frame-the.js

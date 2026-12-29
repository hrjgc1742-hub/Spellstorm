/* ===== 1970_v89_recipes.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Spell recipes: every spell, described as data ===== */

const RC89 = {
  DEL: ['Projectile', 'Beam', 'GroundZone', 'SkyDrop', 'OrbitRing', 'DashWave', 'Summon'],
  PAY: ['DirectHit', 'ChainArc', 'PullOrPush', 'StatusTick', 'ShieldAbsorb', 'SplitOnHit', 'Heal', 'Buff', 'Summon'],
  /* each element: slot -> [delivery, payloads, its own damage keys (besides the tree's), the effect kind WorldFX adopts,… */
  T: {
    arcane: {
      L: ['Projectile', ['DirectHit', 'SplitOnHit'], ['arcaneBolt']],
      C: ['Beam', ['DirectHit'], []],
      R: ['OrbitRing', ['ShieldAbsorb', 'ChainArc'], ['resonance', 'arcZap']],
      Q: ['SkyDrop', ['DirectHit', 'PullOrPush'], [], 'arcUlt76', [{ system: 'atmosphere', action: 'pulse', tint: [0.72, 0.52, 1], fog: 1.3, sun: 0.82, dur: 1.6 }]]
    },
    fire: {
      L: ['Projectile', ['DirectHit', 'StatusTick'], ['fireBolt', 'burn'], null, [{ system: 'water', action: 'disturb', type: 'steam', on: 'contact' }]],
      C: ['Beam', ['DirectHit', 'StatusTick'], [], null, [{ system: 'water', action: 'disturb', type: 'steam', on: 'contact' }]],
      R: ['Buff', ['Buff', 'DirectHit'], ['fskin28']],
      Q: ['SkyDrop', ['DirectHit', 'PullOrPush', 'StatusTick'], ['wildfire'], 'fireUlt76', [{ system: 'terrain', action: 'imprint', type: 'scorch', radius: 10 }, { system: 'water', action: 'disturb', type: 'steam', radius: 10 }]]
    },
    frost: {
      L: ['Projectile', ['DirectHit', 'StatusTick'], ['iceShard', 'slip87']],
      C: ['Projectile', ['DirectHit', 'StatusTick'], []],
      R: ['OrbitRing', ['ShieldAbsorb'], []],
      Q: ['GroundZone', ['StatusTick', 'DirectHit'], [], 'iceF89', [{ system: 'clouds', action: 'claimNearest', radius: 40, tint: 'snow', lowerY: 4 }, { system: 'water', action: 'disturb', type: 'floe', radius: 10 }, { system: 'weather', action: 'amplifyLocal', kind: 'snow', radius: 16, swirl: 0.2 }]]   /* (swirl 0.8 → 0.2 —) */
    },
    storm: {
      L: ['Projectile', ['DirectHit', 'ChainArc'], ['spark']],
      C: ['Projectile', ['DirectHit', 'ChainArc'], ['tspear88']],
      R: ['DashWave', ['Buff'], []],
      Q: ['SkyDrop', ['DirectHit', 'ChainArc'], ['zeus88'], 'tstorm88', [{ system: 'clouds', action: 'claimAndStrike', radius: 45, tint: [0.13, 0.15, 0.23], swell: 1.15, lowerY: 3 }, { system: 'weather', action: 'amplifyLocal', kind: 'rain', radius: 22, swirl: 1.4 }]]
    },
    nature: {
      L: ['Projectile', ['DirectHit', 'SplitOnHit'], ['thornDart', 'bud76']],
      C: ['Summon', ['DirectHit'], ['tree99']],
      R: ['GroundZone', ['Heal'], []],
      Q: ['Summon', ['DirectHit', 'Heal', 'ShieldAbsorb'], ['fae88'], 'fae88', [{ system: 'terrain', action: 'imprint', type: 'bloom', radius: 7 }, { system: 'terrain', action: 'gust', radius: 18, strength: 0.7 }]]
    },
    shadow: {
      L: ['Projectile', ['DirectHit', 'StatusTick'], ['shadowBolt', 'curse76', 'decay76']],
      C: ['Projectile', ['DirectHit'], []],
      R: ['OrbitRing', ['DirectHit', 'Heal'], ['drain76']],
      Q: ['GroundZone', ['DirectHit', 'Summon'], ['dome76', 'undead76', 'lich88'], 'dome76', [{ system: 'atmosphere', action: 'pulse', tint: [0.42, 0.3, 0.55], fog: 1.7, sun: 0.66, dur: 1.8 }]]
    },
    light: {
      L: ['Projectile', ['DirectHit'], ['lightBolt']],
      C: ['Beam', ['StatusTick'], ['sunbeam88']],
      R: ['SkyDrop', ['ShieldAbsorb', 'DirectHit'], ['lsword88', 'holyShield', 'sunburst77']],
      Q: ['SkyDrop', ['DirectHit', 'ShieldAbsorb'], ['judge88', 'jsword89', 'gsword88', 'sunfire88'], 'judge88', [{ system: 'atmosphere', action: 'pulse', tint: [1, 0.9, 0.62], sun: 1.35, fog: 0.85, dur: 1.4 }]]
    },
    wind: {
      L: ['Projectile', ['DirectHit', 'PullOrPush'], ['windBlade']],
      C: ['Projectile', ['DirectHit', 'PullOrPush'], []],
      R: ['DashWave', ['DirectHit', 'ShieldAbsorb'], ['tailcut88', 'dash88']],
      Q: ['GroundZone', ['DirectHit', 'PullOrPush', 'StatusTick'], ['tornado78', 'debris78', 'lift78', 'blow88'], 'tor78', [{ system: 'clouds', action: 'vortexPull', radius: 30, spin: 1.2 }, { system: 'weather', action: 'amplifyLocal', kind: 'leaves', radius: 18, swirl: 2.2 }, { system: 'terrain', action: 'gust', radius: 24, strength: 1 }]]
    },
    water: {
      L: ['Projectile', ['DirectHit', 'PullOrPush'], ['waterJet'], null, [{ system: 'water', action: 'disturb', type: 'ripple', on: 'contact' }]],
      C: ['Beam', ['DirectHit', 'PullOrPush'], []],
      R: ['GroundZone', ['Heal', 'Buff'], [], 'wrain88', [{ system: 'clouds', action: 'claimNearest', radius: 40, tint: 'wet', lowerY: 2 }, { system: 'water', action: 'disturb', type: 'ripple', radius: 14 }]],
      Q: ['DashWave', ['DirectHit', 'PullOrPush', 'Summon'], ['wave88', 'wdrg88'], 'wave88', [{ system: 'water', action: 'disturb', type: 'spray', radius: 9 }]]
    },
    earth: {
      L: ['Projectile', ['DirectHit', 'PullOrPush'], ['stoneBullet', 'roll78', 'ash78'], null, [{ system: 'terrain', action: 'sample', on: 'contact' }]],
      C: ['Projectile', ['DirectHit', 'PullOrPush'], []],
      R: ['OrbitRing', ['ShieldAbsorb'], ['rock78']],
      Q: ['GroundZone', ['PullOrPush', 'StatusTick', 'Summon'], ['qsand88', 'sink88', 'worm88'], 'qsand88', [{ system: 'terrain', action: 'sample', radius: 10 }]]
    }
  },
  /* a summon's hits: its master's spell, delivered by the summon */
  SUM: { undead76: 1, lich88: 1, wdrg88: 1, worm88: 1 },
  /* a key whose delivery is not its recipe's (Ice's Black Ice: the patch a bolt leaves; Earth's Aftershock) */
  KD: { slip87: 'GroundZone', ash78: 'GroundZone', fpool949: 'GroundZone', snow949: 'GroundZone', arcMiss27: 'Projectile', arcEcho27: 'Projectile' },   /* (Arcane's missiles) */
  /* hits that are not one element's spell */
  OTHER: { steam: 'GroundZone', eruption: 'GroundZone', beastQuake: 'GroundZone', dragonBreath: 'Beam' },   /* (the island's storm is no spell: null) */
  /* the other effect kinds WorldFX follows (besides each Q's anchor): kind -> [element, slot] */
  ANCH: { wdrgE88: ['water', 'Q'] },
  rec: null, byKey: null, anchor: null, bad: []
};
/* the beams (Arcane's laser, Fire's flames, the Water jet) all ask lzDmg85 for their hit just before it lands */
const BEAM89 = { m: null, t: -1 };

/* ---------- the 40 recipes, read live from the tables (built once the trees exist: check89 at boot) ---------- */
function rcStats89(id) { const s = SP[id]; return s ? { cost: s.cost, cooldown: s.cd, range: s.range, speed: s.spd } : null; }
function rcBuild89() {
  const R = {}, byKey = {}, anchor = {};
  for (const el of EL11) {
    const T = TREE67[el], E = RC89.T[el]; if (!T || !E) continue;
    const L = T.l && T.l[0], Rr = T.r && T.r[0], X = (T.x || []).map(q => ULT66[q.id]).filter(Boolean);
    const line = (q) => q ? { 1: q.n, 2: (q.st || [])[0] || null, 3: (q.st || [])[1] || null } : {};
    for (const slot of ['L', 'C', 'R', 'Q']) {
      const [delivery, payload, keys, anc, hooks] = E[slot];
      const own = slot === 'L' ? [L && L.id] : slot === 'R' ? [Rr && Rr.id] : slot === 'Q' ? X.map(u => 'u66' + u.id) : [];
      const r = { element: el, slot, delivery, payload: payload.slice(), keys: [...new Set(own.concat(keys).filter(Boolean))], worldHook: hooks || null, anchor: anc || null,
        baseStats: slot === 'Q' ? { range: X[0] && X[0].range, parts: X.length } : rcStats89(slot === 'R' ? Rr && Rr.id : L && L.id),
        tiers: slot === 'Q' ? { 1: X[0] && X[0].name, 2: X[1] && X[1].name, 3: X[2] && X[2].name } : line(slot === 'R' ? Rr : L),
        charged: slot === 'C' };
      R[el + '_' + slot] = r;
      for (const k of r.keys) if (!byKey[k]) byKey[k] = el + '_' + slot;
      if (r.anchor) anchor[r.anchor] = el + '_' + slot;
    }
  }
  for (const k in RC89.ANCH) anchor[k] = RC89.ANCH[k].join('_');
  RC89.rec = R; RC89.byKey = byKey; RC89.anchor = anchor;
  return R;
}
let SPELL_RECIPES = null;
function recipes89() { return SPELL_RECIPES || (SPELL_RECIPES = rcBuild89()); }

/* ---------- a hit: which recipe, which delivery ---------- */
/* (src: what damage() was handed — a mage, a summon or the storm; CURP76: the bolt, while a bolt is hitting) */
function recipeOfHit89(key, src) {
  const R = recipes89(), p = CURP76;
  if (!key) return null;
  const id = RC89.byKey[key];
  if (id && id.endsWith('_L')) {
    const el = id.slice(0, -2);
    if (p && p.key === key) return p.ch89 ? el + '_C' : id;
    const s = ownerOf(src); if (s && BEAM89.m === s && BEAM89.t === G.time) return el + '_C';   /* a beam: Arcane's laser, the flames, the jet */
    return id;
  }
  if (id) return id;
  const s = SP[key]; if (s && s.el && R[s.el + '_L']) return s.el + '_L';
  const u = WULT_EL && WULT_EL[key]; if (u && u[0] && R[u[0] + '_Q']) return u[0] + '_Q';
  return null;
}
function delivery89(key, src) {
  if (RC89.SUM[key] || (src && src.isMon && src.owner)) return 'Summon';
  if (RC89.KD[key]) return RC89.KD[key];
  const id = recipeOfHit89(key, src); if (id) return RC89.rec[id].delivery;
  return RC89.OTHER[key] || null;
}

/* ---------- at boot: every element has its four, every key is real ---------- */
function check89() {
  const R = recipes89(), bad = RC89.bad; bad.length = 0;
  for (const el of EL11) for (const slot of ['L', 'C', 'R', 'Q']) {
    const r = R[el + '_' + slot]; if (!r) { bad.push(`${el}_${slot}: missing`); continue; }
    if (!RC89.DEL.includes(r.delivery)) bad.push(`${el}_${slot}: delivery ${r.delivery}`);
    for (const p of r.payload) if (!RC89.PAY.includes(p)) bad.push(`${el}_${slot}: payload ${p}`);
    if (slot !== 'C' && !r.keys.length) bad.push(`${el}_${slot}: no keys`);
    if (!r.tiers[1] || !r.tiers[2] || !r.tiers[3]) bad.push(`${el}_${slot}: tiers ${JSON.stringify(r.tiers)}`);
    for (const k of r.keys) { const s = SP[k]; if (s && s.el && s.el !== el) bad.push(`${el}_${slot}: key ${k} is ${s.el}'s`); }
    if (slot === 'Q' && !r.anchor) bad.push(`${el}_Q: no anchor`);
  }
  for (const k in RC89.anchor) if (!R[RC89.anchor[k]]) bad.push(`anchor ${k}: no recipe`);
  if (bad.length) console.warn('spell recipes (v89): ' + bad.join('; '));
  return bad.length === 0;
}
//# sourceURL=game/6-spells/1970_v89_recipes.js

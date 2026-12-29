/* ===== 1980_v89_evolution.js · 8 Bots & Monsters ===== */ 'use strict';
/* ===== Rivals that evolve, and learn how you play ===== */

const EVO89 = {
  V: 2, N: 24, PER: 6, warm: 6, alpha: 0.25,
  NICHE: ['assassin', 'zoner', 'duelist', 'wildcard'],
  SPECIES: { assassin: 'Assassin', zoner: 'Zoner', duelist: 'Counter-Duelist', wildcard: 'Wildcard' },
  GENES: ['leadAimFactor', 'dodgeTriggerDist', 'strafeCounterBias', 'aggressivePush', 'clashCommitment', 'spellComboChaining', 'heightAdvantageBias', 'dangerBlinkBias',
    'retreatHpThreshold', 'qUltPatience', 'lootGreed', 'stormEdgeHug', 'thirdPartyOpportunism', 'counterElementDraft', 'preferredEngagementDist', 'zoneControlPriority'],
  /* each niche's leaning (the genes it starts near; the rest 0.5) */
  ARCH: {
    assassin: { aggressivePush: 0.82, preferredEngagementDist: 0.2, spellComboChaining: 0.8, dodgeTriggerDist: 0.7, clashCommitment: 0.72, retreatHpThreshold: 0.3, qUltPatience: 0.3 },
    zoner: { zoneControlPriority: 0.85, preferredEngagementDist: 0.8, stormEdgeHug: 0.75, heightAdvantageBias: 0.75, aggressivePush: 0.3, qUltPatience: 0.7 },
    duelist: { strafeCounterBias: 0.85, counterElementDraft: 0.8, leadAimFactor: 0.7, dangerBlinkBias: 0.75, dodgeTriggerDist: 0.62 },
    wildcard: null
  },
  W: { dmg: 0.35, dodge: 0.3, surv: 0.35, niche: 0.1, ko: 0.1, never: 0.85 },   /* (no blocking reward — Reflect and clashes are gone; damage, dodging and lasting carry it) */
  sigma: [0.05, 0.12], sigmaWild: 0.15,
  draft: { k: 0.6, T: 0.15, floor: 0.2, prior: 0.35 },
  meta: { a: 0.2, T: 0.2, floor: 0.3 },
  DEL: ['Projectile', 'Beam', 'GroundZone', 'SkyDrop', 'OrbitRing', 'DashWave', 'Summon'],
  WX: ['clear', 'rain', 'snow', 'mist'], WXP: { clear: 0.45, rain: 0.25, snow: 0.15, mist: 0.15 },
  NAMES: ['Aurelia', 'Vex', 'Morrow', 'Seraphine', 'Kael', 'Isolde', 'Corvin', 'Lyra', 'Draven', 'Elara', 'Fenwick', 'Nyx', 'Orrin', 'Rhea', 'Sable', 'Talon',
    'Ysolde', 'Brannoc', 'Calix', 'Delphine', 'Faelan', 'Gideon', 'Halcyon', 'Ivara', 'Jareth', 'Kestrel', 'Lucan', 'Mireille', 'Nerys', 'Oberon', 'Perrin', 'Quill',
    'Rowan', 'Sorcha', 'Tamsin', 'Ulric', 'Vesper', 'Wren', 'Xanthe', 'Yorick', 'Zara', 'Ashe', 'Bramble', 'Cinder', 'Dusk', 'Eldric', 'Fable', 'Grimwald',
    'Hollis', 'Inkwell', 'Jinx', 'Knell', 'Larkin', 'Mordant', 'Nettle', 'Onyx', 'Pyre', 'Runa', 'Shade', 'Thistle', 'Umber', 'Valen', 'Wisp', 'Zephra'],
  /* what each gene does, said plainly: [high, low] (the end screen's strongest trait) */
  TRAIT: [['leads its aim', 'aims where you are'], ['sidesteps bolts', 'stands its ground'], ['reads your strafe', 'ignores your strafe'], ['presses in', 'hangs back'],
    ['answers casts at once', 'waits out your casts'], ['chains spells fast', 'casts slowly'], ['takes the high ground', 'keeps low'], ['blinks out of danger', 'stands its ground'],
    ['backs off early', 'never backs off'], ['holds its ultimate', 'fires its ultimate at once'], ['loots greedily', 'loots little'], ['waits at the storm\'s edge', 'heads for the centre'],
    ['joins others\' fights', 'stays out of others\' fights'], ['drafts against you', 'plays its own element'], ['fights from afar', 'fights up close'], ['controls zones', 'rarely zones']],
  DELN: { Projectile: 'bolts', Beam: 'beams', GroundZone: 'ground spells', SkyDrop: 'strikes from the sky', OrbitRing: 'orbs round a mage', DashWave: 'waves and dashes', Summon: 'summons' },
  m: null, deck: null, deckI: 0, deal: false, R: null, on: false, done: false, st: new Map(), ps: null, last: null, inc: new Map()
};
const r3_89 = v => Math.round(v * 1000) / 1000;
function rng89(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function hash89(s) { let h = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function gauss89(R) { const u = Math.max(1e-9, R()), v = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v); }
function roman89(n) { const R = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; let s = ''; n = clamp(n | 0, 1, 39); for (const [v, c] of R) while (n >= v) { s += c; n -= v; } return s; }
function unroman89(s) { const V = { I: 1, V: 5, X: 10, L: 50 }; let n = 0; for (let i = 0; i < s.length; i++) { const a = V[s[i]] || 0, b = V[s[i + 1]] || 0; n += a < b ? -a : a; } return n || 1; }

/* ---------- the defaults (schema 2) ---------- */
function freshProfile89() {
  return { matchesAnalyzed: 0, emaAlpha: EVO89.alpha,
    movement: { strafeBias: 0, jumpDashRate: 0.5, preferredRange: { close: 0.33, mid: 0.34, far: 0.33 } },
    combat: { castCadence: { L: 0.5, R: 0.3, Q: 0.2 }, castInterval: 1.5, blockReactionScore: 0.5, answerTime: 1.4, thirdPartyRate: 0.2, favoriteElements: {}, favoriteWeapons: {} },
    vulnerability: { byDelivery: { Projectile: 0.2, Beam: 0.2, GroundZone: 0.2, SkyDrop: 0.2, OrbitRing: 0.1, DashWave: 0.1, Summon: 0 } } };
}
function genome89(niche, genes, name, gen, j) {
  return { id: `g${gen}-${niche[0]}${j}`, lineageName: name, species: EVO89.SPECIES[niche], niche, age: 0, peakFitness: 0, fit: -1, n: 0, genes };
}
function freshGenes89(niche, R) {
  const A = EVO89.ARCH[niche] || {}, s = niche === 'wildcard' ? 0.18 : 0.08;
  return EVO89.GENES.map(n => r3_89(clamp((A[n] !== undefined ? A[n] : 0.5) + gauss89(R) * s, 0, 1)));
}
function freshName89(R, used) { for (let k = 0; k < 200; k++) { const n = EVO89.NAMES[Math.floor(R() * EVO89.NAMES.length)]; if (!used.has(n)) { used.add(n); return n; } } return 'Mage'; }
function freshPool89(R) {
  R = R || rng89(89); const P = [], used = new Set();
  for (const niche of EVO89.NICHE) for (let j = 0; j < EVO89.PER; j++) P.push(genome89(niche, freshGenes89(niche, R), freshName89(R, used) + '-I', 1, j));
  return P;
}
function freshEvo89() {
  return { schemaVersion: 2, generation: 1, playerProfile: freshProfile89(), genomePool: freshPool89(),
    metaWeights: { elementCounterRates: {}, weaponCounterRates: {}, weatherIntensityScores: {}, mapIntensityScores: {} } };
}

/* ---------- reading a block: every number checked, every name a name (from a file or this computer's store) ---------- */
function clean89(o) {
  if (!o || typeof o !== 'object' || Array.isArray(o) || o.schemaVersion !== 2) return null;
  const num = (v, lo, hi, d) => { v = Number(v); return Number.isFinite(v) ? r3_89(clamp(v, lo, hi)) : d; }, obj = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  const E = freshEvo89(), P = E.playerProfile, p = obj(o.playerProfile), pm = obj(p.movement), pc = obj(p.combat), pv = obj(obj(p.vulnerability).byDelivery);
  E.generation = Math.round(num(o.generation, 1, 1e6, 1));
  P.matchesAnalyzed = Math.round(num(p.matchesAnalyzed, 0, 1e6, 0));
  P.movement.strafeBias = num(pm.strafeBias, -1, 1, 0); P.movement.jumpDashRate = num(pm.jumpDashRate, 0, 1, 0.5);
  for (const k of ['close', 'mid', 'far']) P.movement.preferredRange[k] = num(obj(pm.preferredRange)[k], 0, 1, P.movement.preferredRange[k]);
  for (const k of ['L', 'R', 'Q']) P.combat.castCadence[k] = num(obj(pc.castCadence)[k], 0, 1, P.combat.castCadence[k]);
  P.combat.castInterval = num(pc.castInterval, 0.1, 30, 1.5); P.combat.blockReactionScore = num(pc.blockReactionScore, 0, 1, 0.5);
  P.combat.answerTime = num(pc.answerTime, 0, 30, 1.4); P.combat.thirdPartyRate = num(pc.thirdPartyRate, 0, 1, 0.2);
  for (const el of EL11) { const v = num(obj(pc.favoriteElements)[el], 0, 1, 0); if (v > 0) P.combat.favoriteElements[el] = v; }
  for (const k of LOOKS862) { const v = num(obj(pc.favoriteWeapons)[k], 0, 1, 0); if (v > 0) P.combat.favoriteWeapons[k] = v; }
  for (const d of EVO89.DEL) P.vulnerability.byDelivery[d] = num(pv[d], 0, 1, P.vulnerability.byDelivery[d]);
  /* the pool: six of each kind; a kind short of six is filled with newcomers (seeded) */
  const R = rng89(hash89('fill:' + E.generation)), used = new Set(), full = new Set(), by = {};
  for (const g of Array.isArray(o.genomePool) ? o.genomePool.slice(0, 64) : []) {
    if (!g || typeof g !== 'object' || !EVO89.NICHE.includes(g.niche) || !Array.isArray(g.genes) || g.genes.length !== EVO89.GENES.length) continue;
    const L = by[g.niche] || (by[g.niche] = []); if (L.length >= EVO89.PER) continue;
    const nm = typeof g.lineageName === 'string' && /^[A-Z][A-Za-z]{1,11}-[IVXL]{1,7}$/.test(g.lineageName) && !full.has(g.lineageName) ? g.lineageName : freshName89(R, used) + '-I';
    used.add(nm.split('-')[0]); full.add(nm);
    const c = genome89(g.niche, g.genes.map(v => num(v, 0, 1, 0.5)), nm, E.generation, L.length);
    if (typeof g.id === 'string' && /^g\d{1,7}-[a-z]\d{1,2}$/.test(g.id)) c.id = g.id;
    c.age = Math.round(num(g.age, 0, 1e6, 0)); c.peakFitness = num(g.peakFitness, 0, 1, 0); c.fit = num(g.fit, -1, 1, -1); c.n = Math.round(num(g.n, 0, 999, 0));
    L.push(c);
  }
  E.genomePool = [];
  for (const niche of EVO89.NICHE) { const L = by[niche] || []; while (L.length < EVO89.PER) L.push(genome89(niche, freshGenes89(niche, R), freshName89(R, used) + '-I', E.generation, L.length)); E.genomePool.push(...L); }
  const m = obj(o.metaWeights), ec = obj(m.elementCounterRates), M = E.metaWeights;
  for (const pe of EL11) { const row = obj(ec[pe]), out = {}; for (const be of EL11) { const v = num(row[be], 0, 1, -1); if (v >= 0) out[be] = v; } if (Object.keys(out).length) M.elementCounterRates[pe] = out; }
  for (const k of EVO89.WX) { const v = num(obj(m.weatherIntensityScores)[k], 0, 1, -1); if (v >= 0) M.weatherIntensityScores[k] = v; }
  for (const k of Object.keys(obj(m.mapIntensityScores)).slice(0, 12)) { const v = num(m.mapIntensityScores[k], 0, 1, -1); if (/^\d{4,6}$/.test(k) && v >= 0) M.mapIntensityScores[k] = v; }
  return E;
}
/* the block: from this computer's store the first time it is asked for */
function evo89() {
  if (EVO89.m) return EVO89.m;
  let o = null; try { o = JSON.parse(localStorage.getItem(PD862.KEY) || 'null'); } catch (e) { o = null; }
  EVO89.m = (o && clean89(o.evolution)) || freshEvo89();
  return EVO89.m;
}
/* what is written: rounded to 3 places */
function evoOut89() { return JSON.parse(JSON.stringify(evo89(), (k, v) => typeof v === 'number' ? r3_89(v) : v)); }
function evoAdopt89() {
  const db = pdDb862(), c = EVO89.inc.get(db.me); if (!c) return false;
  const E = evo89();
  if (c.generation > E.generation || E.playerProfile.matchesAnalyzed === 0) { EVO89.m = c; EVO89.deck = null; EVO89.inc.delete(db.me); pdDirty862(); return true; }
  return false;
}

/* ---------- the deal: a match's rivals get the pool's genomes, shuffled by the generation and the match ---------- */
function evoDeck89(E) {
  const R = rng89(hash89('deck:' + E.generation + ':' + E.playerProfile.matchesAnalyzed)), I = E.genomePool.map((g, i) => i);
  for (let i = I.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); const x = I[i]; I[i] = I[j]; I[j] = x; }
  EVO89.R = R; return I.map(i => E.genomePool[i]);
}
hook83('match.start', () => { EVO89.deal = true; EVO89.deck = null; EVO89.deckI = 0; EVO89.on = false; EVO89.done = false; });
function evoAssign89(b) {
  if (!EVO89.deal || !b || !b.isBot || !b.ai) return;
  const ai = b.ai; if (ai.sig862) { ai.g89 = null; return; }   /* (a rival under a real player's name plays as their data plays: Lester stays Lester) */
  const E = evo89(); if (!EVO89.deck) EVO89.deck = evoDeck89(E);
  const i = EVO89.deckI++, g = EVO89.deck[i % EVO89.deck.length], first = i < EVO89.deck.length, G_ = g.genes;
  ai.g89 = G_; ai.gen89 = g; ai.prime89 = first;
  if (first) b.name = g.lineageName;
  ai.blinkK97 = 0.6 + 0.8 * G_[7];   /* dangerBlinkBias (gene 7, was the Reflect's blockTimingBias): how readily it blinks out of a marked danger */
  ai.P.range = clamp(ai.P.range * (0.7 + 0.6 * G_[14]) * (1.25 - 0.5 * G_[3]), 0.4, 2.4);
  ai.P.flee = clamp(ai.P.flee * (1.3 - 0.6 * G_[3]), 0.2, 2.4);
  ai.aggro = clamp(ai.aggro * (0.7 + 0.6 * G_[3]), 0.3, 1);
  ai.P.stalk = clamp(ai.P.stalk * (0.5 + G_[12]), 0.1, 3);
  ai.M862.predict = clamp(ai.M862.predict * (0.7 + 0.6 * G_[1]), 0, 1);
  ai.PR89 = ai.P.R;
}
/* a rival that drafts against you: its element from what has worked against yours (Layer C) */
function topEl89(P) { let best = null, bv = 0; for (const el in P.combat.favoriteElements) { const v = P.combat.favoriteElements[el]; if (v > bv) { bv = v; best = el; } } return best; }
function draft89(E, R) {
  const pe = topEl89(E.playerProfile); if (!pe) return null;
  const rates = E.metaWeights.elementCounterRates[pe] || {}, D = EVO89.draft, s = EL11.map(el => (rates[el] !== undefined ? rates[el] : D.prior) / D.T), mx = Math.max(...s);
  const w = s.map(v => Math.exp(v - mx)), Z = w.reduce((a, b) => a + b, 0), P = w.map(v => (1 - D.floor) * v / Z + D.floor / EL11.length);
  let r = (R || Math.random)(); for (let i = 0; i < EL11.length; i++) { if ((r -= P[i]) < 0) return EL11[i]; } return EL11[EL11.length - 1];
}
/* a rival that drafts against you (botPrefs38) */
function evoDraft89(b) {
  const ai = b && b.ai, g = ai && ai.g89; if (!g || g[13] <= 0.5 || !EVO89.R) return;
  if (EVO89.R() < (g[13] - 0.5) * 2 * EVO89.draft.k / 0.6) { const el = draft89(evo89(), EVO89.R); if (ON14.includes(el)) { ai.favEl = el; ai.draft89 = el; } }
}

/* ---------- the genes at work ---------- */
/* its aim at you: the lead (leadAimFactor), and ahead to the side you strafe to (strafeCounterBias) */
/* where a rival aims at you, by its genes (botAimAt) */
function evoAim89(b, t, id, A) {
  const ai = b && b.ai, g = ai && ai.g89;
  if (!g || !t || !t.pos || id === 'stoneWall') return;
  if (!t.isPlayer) return;   /* (against another rival it aims as its dealt player does: that aim is calibrated from their data, v86.2) */
  const sp = SP[id], d = hyp3(t.pos.x - b.pos.x, t.pos.y - b.pos.y, t.pos.z - b.pos.z) || 1, lt = sp && sp.spd ? d / sp.spd : 0, lk = (g[0] - 0.5) * 0.8 * lt;
  if (lk && t.vel) { A.x += t.vel.x * lk; A.z += t.vel.z * lk; }
  if (g[2] > 0.5) {
    const pre = evo89().playerProfile.movement.strafeBias * (g[2] - 0.5) * 2;   /* (metres: you strafing always one way, its gene at 1 — a metre ahead) */
    if (pre) { const fx = b.pos.x - t.pos.x, fz = b.pos.z - t.pos.z, L = hyp(fx, fz) || 1; A.x += -fz / L * pre; A.z += fx / L * pre; ai.pre89 = pre; }
  }
}
/* moment to moment (before it moves) */
/* the genes before and after a bot's update (botUpdate): a sidestep from your bolts, a perch on high ground */
function evoDodge89(b, dt) {
  const ai = b && b.ai, g = ai && ai.g89;
  if (g && b.state === 'alive' && g[1] > 0.5) {   /* (0.5 or less: no sidesteps of its own — as before) */
    if ((ai.dg89 = (ai.dg89 || 0) - dt) <= 0) {
      ai.dg89 = 0.1; const R = 6 + 12 * g[1];
      for (const q of G.proj) {
        if (!q.owner || ownerOf(q.owner) !== G.player || q.defl || ally(G.player, b) || Math.abs(q.x - b.pos.x) > R || Math.abs(q.z - b.pos.z) > R) continue;   /* (your bolts: what its fitness counts — dodges vs you) */
        if ((q.dg89 || (q.dg89 = [])).includes(b) || !boltAt862(b, q, R)) continue;
        q.dg89.push(b);
        if (Math.random() < Math.max(0, g[1] - 0.5) * 1.2 * (0.5 + 0.5 * Math.min(1, ai.skill))) {   /* (0.5: none, as before; 1: six bolts in ten) */
          const sx = -q.vz, sz = q.vx, side = (b.pos.x - q.x) * sx + (b.pos.z - q.z) * sz >= 0 ? 1 : -1;   /* (away from the bolt's line) */
          const t = ai.target, fx = t ? t.pos.x - b.pos.x : Math.sin(b.yaw), fz = t ? t.pos.z - b.pos.z : Math.cos(b.yaw);
          ai.strafe = (sx * fz - sz * fx) * side >= 0 ? -1 : 1; ai.strafeT = 0.45;
          if (b.onGround && Math.random() < 0.3 * g[1]) b.in.jump = true;
        }
        break;
      }
    }
  }
}
function evoPerch89(b, dt) {
  const ai = b && b.ai, g = ai && ai.g89;
  if (g && b.state === 'alive' && g[6] > 0.5 && ai.state === 'fight' && ai.target && b.in && !ai.esc89) {
    if ((ai.pc89 = (ai.pc89 || 0) - dt) <= 0) {
      ai.pc89 = 0.6; ai.perch89 = null;
      let bh = terrainH(b.pos.x, b.pos.z) + 1.5;
      for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, x = b.pos.x + Math.sin(a) * 7, z = b.pos.z + Math.cos(a) * 7, h = terrainH(x, z); if (h > bh && zoneOk22(x, z) && hasLOS(b.pos.x, b.pos.y + 0.9, b.pos.z, x, h + 0.9, z)) { bh = h; ai.perch89 = { x, z }; } }   /* (v2.22: high ground it can walk straight up to, inside the storm's wall — it pressed into walls for a spot behind them, and stepped out into the storm) */
    }
    const P = ai.perch89;
    if (P) { const dx = P.x - b.pos.x, dz = P.z - b.pos.z, d = hyp(dx, dz); if (d > 1) { const k = (g[6] - 0.5) * 1.2; b.in.x = b.in.x * (1 - k) + dx / d * k; b.in.z = b.in.z * (1 - k) + dz / d * k; } }
  }
}
/* the utility AI, with the rival's think: back off or stay (retreatHpThreshold), wait at the storm's rim (stormEdgeHug) */
function util89(b) {
  const ai = b.ai, g = ai && ai.g89; if (!g || b.state !== 'alive') return;
  const t = ai.target, S = G.storm, hp = eff(b) / (b.maxHp + b.shieldMax + 1e-6);
  if (t && t.state === 'alive' && !t.isMon) {
    const th = eff(t) / (t.maxHp + t.shieldMax + 1e-6);
    if (ai.state === 'fight' && g[8] > 0.5 && hp < 0.15 + 0.5 * (g[8] - 0.5) && th > hp) { ai.state = 'flee'; ai.threat = t; ai.threatT = Math.max(ai.threatT, 2); }
    else if (ai.state === 'flee' && g[8] < 0.5 && th < 0.4 && Math.random() < (0.5 - g[8]) * 2) ai.state = 'fight';
  }
  if (g[11] > 0.5 && !t && ai.state === 'roam' && S && S.guess && (S.phase > 0 || S.state === 'shrink')) {   /* (v2.22: never instead of loot, nor before the storm first moves — rivals ran off to a rim 600 m round in the first minute) */
    const E = ai.edge89;
    if (!E || G.mt > E.t || (E.x !== undefined && (!zoneOk22(E.x, E.z) || hyp(E.x - S.guess.x, E.z - S.guess.z) > S.guess.r - 12))) {   /* (afresh, too, when the wall or its guess has moved past the spot) */
      ai.edge89 = { t: G.mt + 8 };
      if (Math.random() < (g[11] - 0.5) * 2) {   /* the rim of its guess of the next circle (v2.15), 14 m in — inside the line it runs in to (outNext, 12 m), or it ran in and out; the nearest open spot round the rim */
        const a0 = Math.atan2(b.pos.x - S.guess.x, b.pos.z - S.guess.z), r = Math.max(8, S.guess.r - 14);
        for (let i = 0; i < 9; i++) { const a = a0 + (i & 1 ? 1 : -1) * Math.ceil(i / 2) * 0.1, x = S.guess.x + Math.sin(a) * r, z = S.guess.z + Math.cos(a) * r; if (terrainH(x, z) > 0.5 && zoneOk22(x, z) && roamOk22(x, z)) { ai.edge89 = { x, z, y: terrainH(x, z), alive: true, t: G.mt + 8 }; break; } }
      }
    }
    if (ai.edge89.x !== undefined) { ai.loot = ai.edge89; ai.state = 'loot'; }   /* (there it waits, facing out: botUpdateCore) */
  }
}

/* ---------- watching the match (never its dice) ---------- */
function st89(b) { let S = EVO89.st.get(b); if (!S) { S = { g: b.ai && b.ai.gen89, dmgP: 0, fromP: 0, dmg: 0, close: 0, zone: 0, atP: 0, hitP: 0, met: false, k0: b.kills || 0, b0: b.blocks17 || 0 }; EVO89.st.set(b, S); } return S; }
function evoStart89() {
  EVO89.on = false;
  EVO89.on = true; EVO89.done = false; EVO89.st = new Map(); EVO89.last = null;
  EVO89.ps = { sR: 0, sL: 0, inc: 0, ans: 0, pend: [], air: false, taken: {}, drafted: 0 };
  for (const b of G.mages) if (b.isBot && b.ai && b.ai.g89) { st89(b); if (b.ai.draft89) EVO89.ps.drafted++; }
}
/* a bolt came at you and you jumped or blinked within 0.6 s */
function answer89() { const X = EVO89.ps; if (!X) return; if (X.pend.some(t => G.mt - t <= 0.6)) X.ans++; X.pend.length = 0; }
function evoTick89(dt) {
  if (!EVO89.on || !G.landed) return;
  const p = G.player, X = EVO89.ps; if (!p || !X) return;
  if (p.state === 'alive') {
    const r = rec862(p), f = r && r.combat && r.foe;   /* your strafe: sideways to the foe you fight, faster than a walk */
    if (f && f.state === 'alive') { const fx = f.pos.x - p.pos.x, fz = f.pos.z - p.pos.z, L = hyp(fx, fz) || 1, lat = (-p.vel.x * fz + p.vel.z * fx) / L; if (lat > 2.5) X.sR += dt; else if (lat < -2.5) X.sL += dt; }
    const air = !p.onGround; if (air && !X.air && p.vel.y > 2) answer89(); X.air = air;
    for (let i = X.pend.length - 1; i >= 0; i--) if (G.mt - X.pend[i] > 0.6) X.pend.splice(i, 1);
    for (const q of G.proj) { if (!q.owner || q.owner === p || q.defl || q.ev89p || ally(ownerOf(q.owner), p)) continue; if (boltAt862(p, q, 12)) { q.ev89p = 1; X.inc++; X.pend.push(G.mt); } }
  }
  for (const q of G.proj) {   /* your bolts at the rivals: each one that comes at a rival is a dodge if it misses */
    if (q.owner !== p || q.defl || q.ev89b) continue;
    for (const [b, S] of EVO89.st) if (b.state === 'alive' && boltAt862(b, q, 10)) { q.ev89b = b; S.atP++; break; }
  }
}
/* a hit (damage, step 5): what hurt you, by delivery; each rival's damage to you, near, from zones; your hits on it */
function evoHit89(t, src, s, amt, key, foe, harm) {
  if (!EVO89.on || !foe || !harm || !s || !(amt > 0) || !t) return;
  const p = G.player;
  if (t === p) { const d = delivery89(key, src); if (d) EVO89.ps.taken[d] = (EVO89.ps.taken[d] || 0) + amt; const S = EVO89.st.get(s); if (S) S.dmgP += amt; }
  if (s.isBot && !t.isMon) { const S = EVO89.st.get(s); if (S) { S.dmg += amt; if (hyp(t.pos.x - s.pos.x, t.pos.z - s.pos.z) < 12) S.close += amt; const d = delivery89(key, src); if (d === 'GroundZone' || d === 'SkyDrop') S.zone += amt; } }
  if (s === p) { const S = EVO89.st.get(t); if (S) { S.met = true; S.fromP += amt; const q = CURP76; if (q && q.ev89b === t && !q.ev89h) { q.ev89h = 1; S.hitP++; } } }
}

/* ---------- the match ends: the fingerprint, the fitness, the next generation, the meta ---------- */
function evoEnd89() {
  if (!EVO89.on || EVO89.done) return;
  EVO89.done = true; EVO89.on = false;
  const p = G.player, r = rec862(p), X = EVO89.ps; if (!p || !r || !X || !G.landed || r.secs < 20) return;
  const E = evo89(), P = E.playerProfile, n = P.matchesAnalyzed + 1, a = Math.max(EVO89.alpha, 1 / n), ema = (v, x) => r3_89(v + a * (x - v));
  /* A · your fingerprint */
  const M = P.movement, C = P.combat;
  if (X.sR + X.sL > 2) M.strafeBias = ema(M.strafeBias, (X.sR - X.sL) / (X.sR + X.sL));
  if (X.inc >= 3) M.jumpDashRate = ema(M.jumpDashRate, Math.min(1, X.ans / X.inc));
  { const H = r.dist, tot = H.reduce((s, v) => s + v, 0); if (tot >= 3) { const c = (H[0] + H[1]) / tot, m = (H[2] + H[3] + H[4]) / tot, f = 1 - c - m, PR = M.preferredRange; PR.close = ema(PR.close, c); PR.mid = ema(PR.mid, m); PR.far = ema(PR.far, f); const Z = PR.close + PR.mid + PR.far || 1; PR.close = r3_89(PR.close / Z); PR.mid = r3_89(PR.mid / Z); PR.far = r3_89(1 - PR.close - PR.mid); } }
  { const c = r.casts, L = (c.L || 0) + (c.H || 0), tot = L + (c.R || 0) + (c.U || 0), K = C.castCadence; if (tot >= 3) { K.L = ema(K.L, L / tot); K.R = ema(K.R, (c.R || 0) / tot); K.Q = ema(K.Q, (c.U || 0) / tot); } }
  if (r.castsC >= 3) C.castInterval = ema(C.castInterval, r.comb / r.castsC);
  if (r.reactN >= 1) C.answerTime = ema(C.answerTime, r.reactS / r.reactN);
  if (r.hitN >= 3) C.thirdPartyRate = ema(C.thirdPartyRate, r.third / r.hitN);
  for (const el of EL11) { const v = ema(C.favoriteElements[el] || 0, el === r.el ? 1 : 0); if (v > 0.005) C.favoriteElements[el] = v; else delete C.favoriteElements[el]; }
  for (const k of LOOKS862) { const v = ema(C.favoriteWeapons[k] || 0, k === r.look ? 1 : 0); if (v > 0.005) C.favoriteWeapons[k] = v; else delete C.favoriteWeapons[k]; }
  { const tot = EVO89.DEL.reduce((s, d) => s + (X.taken[d] || 0), 0), V = P.vulnerability.byDelivery; if (tot > 20) for (const d of EVO89.DEL) V[d] = ema(V[d], (X.taken[d] || 0) / tot); }
  P.matchesAnalyzed = n;
  /* B · each rival's fitness, its genome's the mean of its copies */
  const rows = [], of = G.mages.filter(m => !m.isMon).length;
  for (const [b, S] of EVO89.st) {
    const place = b.state === 'alive' ? (G.winner === b ? 1 : Math.max(1, G.alive)) : (b.place || Math.max(1, G.alive));
    rows.push({ b, S, surv: of > 1 ? 1 - (place - 1) / (of - 1) : 1, kills: Math.max(0, (b.kills || 0) - S.k0), dodge: Math.max(0, S.atP - S.hitP), met: S.met || S.dmgP > 0 || S.atP > 0 });
  }
  const mx = k => Math.max(1e-6, ...rows.map(x => x[k] !== undefined ? x[k] : x.S[k]));
  const mP = mx('dmgP'), mD = mx('dodge'), mK = mx('kills'), mA = mx('dmg'), W = EVO89.W, fit = new Map();
  for (const x of rows) {
    const S = x.S, g = S.g; if (!g) continue;
    const niche = g.niche === 'assassin' ? S.close / Math.max(1, S.dmg) : g.niche === 'zoner' ? S.zone / Math.max(1, S.dmg) : g.niche === 'duelist' ? S.dmgP / mP : 0;
    const F = x.met ? (W.dmg * S.dmgP / mP + W.dodge * x.dodge / mD + W.surv * x.surv + W.niche * niche + W.ko * x.kills / mK) / (1 + W.niche + W.ko)
      : W.never * (0.5 * S.dmg / mA + 0.25 * x.kills / mK + 0.25 * x.surv);
    const o = fit.get(g) || { s: 0, n: 0 }; o.s += clamp(F, 0, 1); o.n++; fit.set(g, o);
  }
  for (const g of E.genomePool) { const o = fit.get(g); g.fit = o ? r3_89(o.s / o.n) : -1; g.n = o ? o.n : 0; }
  const top0 = E.genomePool.filter(g => g.n > 0).sort((a, b) => b.fit - a.fit)[0] || null;
  evoStep89(E, rng89(hash89('step:' + E.generation + ':' + n)));
  /* C · the meta: which element worked against yours; which weather and map gave a close, busy match */
  const MW = E.metaWeights, ma = EVO89.meta.a, pe = r.el;
  if (EL11.includes(pe)) {
    const acc = {};
    for (const x of rows) { const S = x.S, tr = S.dmgP + S.fromP, be = x.b.book0 || bookOf38(x.b); if (!x.met || tr < 20 || !EL11.includes(be)) continue; const o = acc[be] || (acc[be] = [0, 0]); o[0] += S.dmgP / tr; o[1]++; }
    const row = Object.keys(acc).length ? MW.elementCounterRates[pe] || (MW.elementCounterRates[pe] = {}) : {};
    for (const be in acc) { const v = acc[be][0] / acc[be][1], o = row[be] !== undefined ? row[be] : EVO89.draft.prior; row[be] = r3_89(o + ma * (v - o)); }
  }
  const pl = r.place || (G.player && G.player.state === 'alive' ? (G.winner === G.player ? 1 : G.alive) : 99);   /* (a winner's place is written after this: the record's rule) */
  const I = clamp(0.6 * clamp((r.dmg + r.taken) / Math.max(1, r.secs / 60) / 300, 0, 1) + 0.4 * (pl <= 5 ? 1 : pl <= 10 ? 0.5 : 0), 0, 1) * (r.secs < 90 ? 0.5 : 1);
  { const k = WX48.k, S = MW.weatherIntensityScores; if (EVO89.WX.includes(k)) S[k] = r3_89((S[k] !== undefined ? S[k] : 0.5) + ma * (I - (S[k] !== undefined ? S[k] : 0.5))); }
  /* single handcrafted realm — map intensity tracking retired */
  EVO89.last = { gen: E.generation, n, top: top0 && { name: top0.lineageName, species: top0.species, age: top0.age, trait: trait89(top0) }, lines: readout89(E, rows) };
  EVO89.deck = null; pdDirty862();
}
/* the next generation, per kind */
function evoStep89(E, R) {
  const next = [], used = new Set(E.genomePool.map(g => g.lineageName.split('-')[0])), names = new Set(), gen = E.generation + 1;
  for (const niche of EVO89.NICHE) {
    const L = E.genomePool.filter(g => g.niche === niche).sort((a, b) => (b.n > 0 ? b.fit : b.peakFitness * 0.8) - (a.n > 0 ? a.fit : a.peakFitness * 0.8));
    const keep = Math.ceil(L.length * 0.25), kids = L.length - keep - Math.floor(L.length * 0.25);
    for (const g of L.slice(0, keep)) { g.age++; if (g.n > 0) g.peakFitness = r3_89(Math.max(g.peakFitness, g.fit)); next.push(g); names.add(g.lineageName); }
    const pick = () => { const a = Math.floor(R() * L.length), b = Math.floor(R() * L.length); return L[Math.min(a, b)]; };   /* (a tournament of two: the better of two at random) */
    for (let j = 0; j < kids; j++) {
      const A = pick(); let B = pick(); for (let k = 0; k < 4 && B === A; k++) B = pick();
      const s = niche === 'wildcard' ? EVO89.sigmaWild : EVO89.sigma[0] + (EVO89.sigma[1] - EVO89.sigma[0]) * R();
      const genes = A.genes.map((v, i) => r3_89(clamp((R() < 0.5 ? v : B.genes[i]) + gauss89(R) * s, 0, 1)));
      const par = L.indexOf(A) <= L.indexOf(B) ? A : B, [base, num] = par.lineageName.split('-');
      let k = unroman89(num) + 1; while (names.has(base + '-' + roman89(k)) && k < 39) k++;   /* (two children of one parent: Vex-II and Vex-III) */
      const nm = names.has(base + '-' + roman89(k)) ? freshName89(R, used) + '-I' : base + '-' + roman89(k); names.add(nm);
      next.push(genome89(niche, genes, nm, gen, keep + j));
    }
    const mean = EVO89.GENES.map((_, i) => L.reduce((s, g) => s + g.genes[i], 0) / L.length);
    for (let j = keep + kids; j < L.length; j++) { const nm = freshName89(R, used) + '-I'; names.add(nm); next.push(genome89(niche, mean.map(m => r3_89(clamp(R() + 0.35 * ((1 - m) - R()), 0, 1))), nm, gen, j)); }
  }
  E.genomePool = next; E.generation = gen;
}
/* a genome's strongest trait, said plainly */
function trait89(g) { let bi = 0, bv = -1; g.genes.forEach((v, i) => { const d = Math.abs(v - 0.5); if (d > bv) { bv = d; bi = i; } }); return EVO89.TRAIT[bi][g.genes[bi] >= 0.5 ? 0 : 1]; }
/* what they saw, and what they changed: a line each */
function readout89(E, rows) {
  const P = E.playerProfile, M = P.movement, saw = [], did = [];
  if (Math.abs(M.strafeBias) >= 0.25) saw.push(`you strafe ${M.strafeBias > 0 ? 'right' : 'left'}`);
  { const PR = M.preferredRange, k = ['close', 'mid', 'far'].sort((a, b) => PR[b] - PR[a])[0]; if (PR[k] >= 0.45) saw.push(`you fight ${k} range (${Math.round(PR[k] * 100)}%)`); }   /* (only what was measured: the defaults say nothing) */
  { const el = topEl89(P); if (el) saw.push(`${ELEM[el].name}`); }
  { const V = P.vulnerability.byDelivery, d = EVO89.DEL.slice().sort((a, b) => V[b] - V[a])[0]; if (V[d] >= 0.3) saw.push(`${EVO89.DELN[d]} hurt you most`); }
  if (M.jumpDashRate >= 0.6) saw.push('you jump or blink at bolts'); else if (M.jumpDashRate <= 0.25) saw.push('you rarely jump or blink at bolts');
  const du = E.genomePool.filter(g => g.niche === 'duelist'), g2 = du.reduce((s, g) => s + g.genes[2], 0) / Math.max(1, du.length), pre = M.strafeBias * Math.max(0, g2 - 0.5) * 2;
  if (Math.abs(pre) >= 0.1) did.push(`Counter-Duelists aim ${pre.toFixed(1).replace('-', '')} m to your ${pre > 0 ? 'right' : 'left'}`);
  if (EVO89.ps && EVO89.ps.drafted) did.push(`${EVO89.ps.drafted} drafted against your element`);
  did.push(`${E.genomePool.filter(g => g.age === 0).length} new rivals bred from the best`);
  return [saw.length ? 'They saw: ' + saw.join(' · ') : '', did.length ? 'They changed: ' + did.join(' · ') : ''].filter(Boolean);
}
/* the end screen: the generation, the top lineage, what they saw and changed (under your gameplay data) */
function evoShow89() {
  const L = EVO89.last, r = rec862(G.player); if (!L || !$('endStats') || !G.landed) return;
  const E = evo89(), T = L.top, row = (a, b) => `<span>${esc(a)}</span><span>${esc(b)}</span>`;
  $('endStats').insertAdjacentHTML('beforeend', `<span class="mind41h">Rivals' evolution · Generation ${E.generation}</span><span class="mind41h"></span>` +
    row('Matches analysed', String(L.n)) + (T ? row('Top rival', `${T.name} · ${T.species} · age ${T.age}`) + row('Its strongest trait', T.trait) : '') +
    L.lines.map(s => `<span class="evo89l">${esc(s)}</span>`).join(''));
}

/* ---------- weather and maps lean to good matches (Layer C: after 3 matches; a lean, never a rule) ---------- */
function lean89(S, keys, base, R) {
  const M = EVO89.meta, s = keys.map(k => (S[k] !== undefined ? S[k] : 0.5) / M.T), mx = Math.max(...s), w = s.map(v => Math.exp(v - mx)), Z = w.reduce((a, b) => a + b, 0);
  let r = R(); for (let i = 0; i < keys.length; i++) { if ((r -= (1 - M.floor) * w[i] / Z + M.floor * base(keys[i])) < 0) return keys[i]; } return keys[keys.length - 1];
}
/* the evolution leans the weather toward what tests you (rollWeather48) */
function evoWeather89() {
  if (G.opts.wx || G.forceWx48) return;
  const E = evo89(), S = E.metaWeights.weatherIntensityScores; if (E.playerProfile.matchesAnalyzed < 3 || !Object.keys(S).length) return;
  WX48.k = lean89(S, EVO89.WX, k => EVO89.WXP[k], rng89(hash89('wx:' + E.generation + ':' + E.playerProfile.matchesAnalyzed)));
}
/* single handcrafted realm */
function evoMap89(M) { return M || (typeof REALM99 !== 'undefined' ? REALM99 : null); }
//# sourceURL=game/8-bots/1980_v89_evolution.js

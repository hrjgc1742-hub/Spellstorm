/* ===== 0470_rival-mage-ai.js · 8 Bots & Monsters ===== */ 'use strict';
/* ===== Rival mage AI ===== */
function initAI(b) {
  const shortRange = SP[b.load.basic].range < 50;
  b.ai = { belt25: 0, leapAt: 0, state: 'loot', target: null, los: false, think: Math.random() * 0.4, roam: null, loot: null, strafe: 1, strafeT: 0, err: { x: 0, y: 0, z: 0 }, castWait: 1, threat: null, threatT: 0, stuckT: 0, lx: 0, lz: 0, unstuck: 0, ux: 0, uz: 0, prefR: SP[b.load.basic].range < 6 ? rnd(2.4, 3.4) : SP[b.load.basic].range < 10 ? rnd(4.5, 7) : SP[b.load.basic].range < 13 ? rnd(6, 9.5) : shortRange ? rnd(11, 22) : rnd(14, 28), jumpT: rnd(1, 4), aggro: rnd(0.4, 1), landX: 0, landZ: 0, jumpAt: 5, reactT: 0, outside: false, outNext: false };
  const p = next862(), ai = b.ai, S = stats862(p), P0 = CAL862.prior, C = CAL862, j = () => rnd(0.92, 1.08);
  /* the aim: the skill that hits as often as the player did, from as far as they did */
  const lin = (S.acc - C.aim[0] - C.aim[2] * S.range.med) / C.aim[1];   /* (above 0.6 a rival hits more than the straight line says — measured, tests/mimic862.mjs: 60% of the rest) */
  const skill = clamp((lin <= 0.6 ? lin : 0.6 + (lin - 0.6) * C.aimTop) * j(), 0.1, 1.15), s = clamp((skill - 0.2) / 0.75, 0, 1.25);   /* s: 0 an old Scholar's, 1 an Archmage's */
  ai.skill = skill;
  /* the pace: the rate that casts as often in a fight (a fast player's rival is as fast as a rival gets: about one a second) */
  const X = (S.rate - C.pace[0]) / C.pace[1], den = X > 0 ? 1 / X - 0.3 * (1 - Math.min(1, skill)) : 9, rate = den > 0.1875 ? 0.3 / den : 1.6;
  const wEff = Math.max(0, (S.refl - C.ward[0]) / C.ward[1]), react = (S.react - C.react[0]) / C.react[1] / Math.max(0.15, 1.3 - skill);
  ai.D = { skill: [skill, skill], sight: 40 + 20 * Math.min(1, s), err: Math.max(0.5, 2.2 - 1.45 * s), tau: Math.max(0.06, 0.3 - 0.18 * s),
    rate: clamp(rate * j(), 0.3, 1.6), react: clamp(react * j(), 0.08, 0.9), ward: clamp(wEff / (0.6 + 0.8 * skill) * j(), 0, 0.95) };
  ai.sight = ai.D.sight * (0.85 + Math.min(1, skill) * 0.3);
  ai.M862 = { slip: Math.max(0.005, 0.1 - 0.085 * s), predict: 0.3 + 0.45 * s, feint: 0.1 + 0.6 * s, stalk: 0.1 + 0.7 * s, retreat: Math.min(1, 0.35 + 0.6 * s) };
  const tw = S.toward / P0.toward, aw = S.away / P0.away;
  ai.P = { range: clamp(1 + (S.range.med / S.range.exp - 1) * C.rangeGain * j(), 0.4, 2.2), flee: clamp((S.away - C.away[0]) / C.away[1] * j(), 0.3, 2.2), stalk: clamp(S.third / P0.third * j(), 0.2, 2.5),
    conserve: clamp(25 * (1 - S.low / 0.3), 0, 25), tac: tw > 1.35 && tw > aw ? 'press' : aw > 1.35 && aw > tw ? 'kite' : null,
    blink: clamp(S.blink / P0.blink, 0.2, 3), jump: clamp(S.jump / P0.jump, 0.3, 3), H: clamp(S.H / P0.H, 0.2, 3), R: clamp(S.R / P0.R, 0.3, 1.36),
    lzT: clamp(S.lzT * (0.92 + 0.16 * hash56(b.id, 9, 4.1)), 0.8, 8), lzR: clamp(S.lzR * (0.92 + 0.16 * hash56(b.id, 11, 2.3)), 0.15, 1), lzLine: clamp(S.lzLine, 0, 1) };   /* (how it streams — as its player did; each copy a little different by a hash, never the match's dice) */
  ai.aggro = clamp((S.toward - C.toward[0]) / C.toward[1] * j(), 0.3, 1);
  ai.prof862 = p; ai.ex41 = { d: 0, t: 0 }; ai.stalk41 = null; ai.prB41 = ai.prefR; ai.prS41 = ai.prefR;
  /* a real player's first rival is them: their name, their set (the rest are echoes with a mage's name) */
  if (p.src === 'player' && !DECK862.sig.has(p.id)) { DECK862.sig.add(p.id); ai.sig862 = true; b.name = p.id === (DECK862.my && DECK862.my.id) ? p.name + ' (you)' : p.name; }
  evoAssign89(b);   /* a genome from the evolution's pool (1980) */
}
const eff = m => m.hp + m.shield;
/* v2.20: a bot walks to what it wants, never up a stair: loot on a floor above or below it (an upper room, a tower top) it leaves alone — it stood under such a chest for good */
const up20 = (b, l, y = b.groundY === undefined ? b.pos.y : b.groundY) => Math.abs(l.y - y) > 2.5 && (l.y - terrainH(l.x, l.z) > 1.5 || y - terrainH(b.pos.x, b.pos.z) > 1.5) && !keepReach21(b, l);   /* (v2.21: but not the keep's floors: it walks there room to room and up its stairs, nav21) */
/* ---------- v2.22: where a bot may go, and what it gives up (the AI review: rivals pressed into walls, paced by a chest they could not reach, stepped out into the storm) ---------- */
/* inside the storm's wall by 4 m and, when the wall moves soon, inside its guess of the coming circle by 4 m (findLoot's test, shared: loot, a roam's spot, the rim, a perch) */
function zoneOk22(x, z) { const S = G.storm, N = S.guess, soon = S.state === 'shrink' || (S.state === 'wait' && S.t < 40); return hyp(x - S.cur.x, z - S.cur.z) <= S.cur.r - 4 && !(soon && hyp(x - N.x, z - N.z) > N.r - 4); }   /* (nothing its guess of the coming circle leaves out — v2.15: a guess, as yours is: guessZone15) */
/* open ground to walk to: nothing standing within 0.8 m (a wall, a house, a rock), and not down in a lair */
function roamOk22(x, z) { return !blockedNear(x, z, 0.8) && !(LAIR88.list.length && inLair88(x, z)); }
/* a dash (BLINK_D) that ends 2 m inside the storm's wall, or that takes it 3 m further in from out there */
function dashOk22(b, dx, dz) { const S = G.storm; if (!S) return true; const l = hyp(dx, dz) || 1, r0 = hyp(b.pos.x - S.cur.x, b.pos.z - S.cur.z), r1 = hyp(b.pos.x + dx / l * BLINK_D - S.cur.x, b.pos.z + dz / l * BLINK_D - S.cur.z); return r1 < S.cur.r - 2 || r1 < r0 - 3; }
/* stuck three times on its way (never 4 m on): a roam's spot is picked again, an item left for a minute (findLoot), a boss for a minute, the rim's spot for 20 s; true if it gave one up */
function giveUp22(b, ai) {
  const q = ai.loot;
  if (ai.state === 'roam') ai.roam = null; else if (ai.state !== 'loot' || !q) return false;
  if (q) { if (q === ai.edge89) ai.edge89 = { t: G.mt + 20 }; else if (q === ai.bossGoal) ai.boss22 = G.mt + 60; else (ai.no22 || (ai.no22 = new Map())).set(q, G.mt + 60); ai.loot = null; }   /* (a roaming bot too: one still after an item in a lair is led on in by lairSteer88) */
  return true;
}
function findLoot(b, R) {
  const g = b && b.ai && b.ai.g89; if (g) R *= 0.7 + 0.6 * g[10];   /* (lootGreed: 1980) */
  if (isStart38(b, bookOf38(b), tierOf39(b)) && G.mt < 420) R = Math.max(R, 95);
  let best = null, bs = 1e9; const no = b.ai && b.ai.no22;   /* (v2.22: what it gave up on as out of reach, for a minute: giveUp22) */
  for (const l of G.loot) {
    if (!l.alive || l.high || l.delay > 0 || l.fall || l.y < -0.8) continue;
    const dx = l.x - b.pos.x, dz = l.z - b.pos.z; if (Math.abs(dx) > R || Math.abs(dz) > R || !canTake(b, l)) continue;   /* (the distance first — asking if it wants an item is the slow part) */
    const d = hyp(dx, dz); if (d > R) continue;
    if (!zoneOk22(l.x, l.z) || (no && no.get(l) > G.mt)) continue;
    if (pointBlocked(l.x, l.y + 0.4, l.z) && pointBlocked(l.x, l.y + 1.3, l.z)) continue;
    if (up20(b, l)) continue;   /* (never an item stuck in a wall or a rock: it cannot be reached, and a bot that wanted it stood at the wall — one beside…) */
    let sc = d;
    if (l.kind === 'gear') sc -= 25 + 10 * l.tier;
    else if (l.kind === 'book') sc -= (l.tier >= 4 ? 58 : 42);   /* a scroll it wants (Gold/Red prioritized for ultimate) */
    else if (l.kind === 'item') sc -= 12 + 18 * (g ? g[10] : 0.5);   /* a draught or a tool for its belt: the greedy go further (0395) */
    if (sc < bs) { bs = sc; best = l; }
  }
  for (const c of G.chests16 || []) { if (!c.alive || up20(b, c)) continue; const dx = c.x - b.pos.x, dz = c.z - b.pos.z; if (Math.abs(dx) > R || Math.abs(dz) > R) continue; const d = hyp(dx, dz); if (d > R || !zoneOk22(c.x, c.z) || (no && no.get(c) > G.mt)) continue; const sc = d - 22 - 10 * c.tier - (c.gift25 ? 20 : 0); if (sc < bs) { bs = sc; best = c; } } /* v16 chests & Yule presents */
  if (worn25(b) < 0.55) for (const F of WORLD.forges || []) { const d = hyp(F.x - b.pos.x, F.z - b.pos.z); if (d < R && zoneOk22(F.x, F.z) && d - 34 < bs) { bs = d - 34; best = F; } }   /* worn gear: the forge (0395) */
  return best;
}
function pickRoam(b) {
  const S = G.storm, cur = S.cur, ai = b.ai, tz = S.phase && S.state === 'wait' && Math.random() < 0.4 ? guessZone15(S, {}, Math.min(STORM.length - 2, S.phase + 1)) : S.guess;   /* (later on, often its guess of the circle after next — they drift towards the heart; v2.15: guesses, never the storm's own plan) */
  if (b.hp < 0.55 * b.maxHp) { let best = null, bd = 90; for (const s of WORLD.springs) { if (s.kind !== 'life') continue; const d = hyp(s.x - b.pos.x, s.z - b.pos.z); if (d < bd && hyp(s.x - cur.x, s.z - cur.z) < cur.r - 8) { bd = d; best = s; } } if (best) return { x: best.x + rnd(-1.5, 1.5), z: best.z + rnd(-1.5, 1.5) }; }   /* hurt bots head for a Life Spring */
  if (G.mt < 110) {
    for (let i = 0; i < 12; i++) {
      const a = rnd(0, TAU), d = rnd(10, 60), x = ai.landX + Math.cos(a) * d, z = ai.landZ + Math.sin(a) * d;
      if (terrainH(x, z) > 0.5 && hyp(x - cur.x, z - cur.z) < cur.r - 10 && roamOk22(x, z)) return { x, z };
    }
  }
  for (let i = 0; i < 12; i++) {
    let x, z;
    if (Math.random() < 0.35) { const p = pick(WORLD.pois.filter(q => q.kind !== 'sky' && !q.lair88)); x = p.x + rnd(-p.r, p.r) * 0.6; z = p.z + rnd(-p.r, p.r) * 0.6; }
    else { const a = rnd(0, TAU), d = Math.sqrt(Math.random()) * tz.r * 0.85; x = tz.x + Math.cos(a) * d; z = tz.z + Math.sin(a) * d; }
    if (i < 10 && hyp(x - tz.x, z - tz.z) > tz.r * 0.9) continue;
    if (i < 11 && (terrainH(x, z) < 0.5 || !roamOk22(x, z))) continue;   /* (v2.22: on open ground — a spot in a house or a lair kept rivals pressing at its walls) */
    return { x, z };
  }
  return { x: tz.x, z: tz.z };
}
function botThink(b) {
  const ai = b.ai, S = G.storm;
  let best = null, bs = 1e9, bestLos = false, nM = 0;
  const ramp = clamp((G.mt - 45) / 180, 0, 1), bl = blind98(b), sight = bl ? FRAC98.botSight : ai.sight * (0.3 + 0.7 * ramp) * (hasPerk25(b, 'hat', 'seer') ? 1.25 : 1);   /* (a Seer's hat: 0395) */   /* (blinded by Light's Fracture — 9 m) */
  for (const o of G.mages) {
    if (o === b || o.state !== 'alive' || ally(o, b)) continue;
    const dx = o.pos.x - b.pos.x, dy = o.pos.y - b.pos.y, dz = o.pos.z - b.pos.z, d = Math.sqrt(dx * dx + dy * dy + dz * dz);
    const isThreat = o === ai.threat && ai.threatT > 0, lit = o.spot77 > G.time;   /* (Light's Spotlight shows them to everyone) */
    if (d > (bl ? sight : isThreat ? ai.sight * 1.7 : lit ? sight * LGT77.spotBot : sight)) continue;
    const los = hasLOS(b.pos.x, b.pos.y + 1.6, b.pos.z, o.pos.x, o.pos.y + 1.3, o.pos.z, b);
    if (!los && !isThreat && !lit) continue;
    if (SMOKE25.length && hidden25(b, o)) continue;   /* smoke hides it (0395) */
    const sc = d * (0.55 + 0.45 * eff(o) / (o.maxHp + o.shieldMax + 1)) - (isThreat ? 18 : 0) + (los ? 0 : 15) + bossSc89(b, o) - busy89(b, o) - (lit ? 15 : 0) + (o.owner ? 40 : 0) + (DOME25.length && domeBlock25(o, b) ? 28 : 0);   /* (deprioritize foes protected inside a Ward Totem dome) */
    if (!o.isMon && los) nM++; /* a summon is only a target when no real mage is around (a World Tree sooner) */
    if (sc < bs) { bs = sc; best = o; bestLos = los; }
  }
  ai.mages89 = nM;   /* (mages in sight — what a boss is weighed against) */
  if (best && best !== ai.target) ai.reactT = ai.D.react * (1.3 - ai.skill);
  ai.target = best; ai.los = bestLos;
  const zd = hyp(b.pos.x - S.cur.x, b.pos.z - S.cur.z); ai.outside = zd > S.cur.r - 3;
  const run = (hyp(b.pos.x - S.guess.x, b.pos.z - S.guess.z) - Math.max(4, S.guess.r - 12)) / 7;   /* (the run into its guess of the next circle, at 7 m/s, to 12 m inside its edge — v2.15) */
  ai.outNext = S.state !== 'final' && run > 0 && (S.state === 'shrink' || S.t < run + 20);   /* it reads the storm's clock, as you do, and leaves in time */
  const late = ai.outNext && (S.state === 'shrink' || S.t < run + 6), finish = best && eff(best) < 0.3 * (best.maxHp + best.shieldMax);   /* (late, or in the storm: only a foe nearly down keeps it) */
  const low = best && eff(b) < 0.45 * b.maxHp && eff(best) > eff(b) + 25 && hyp(best.pos.x - b.pos.x, best.pos.z - b.pos.z) > 10;
  if ((ai.outside || late) && !finish) ai.state = 'zone';   /* (it shoots as it runs) */
  else if (low && ai.aggro < 0.8) { ai.state = 'flee'; ai.threat = best; ai.threatT = Math.max(ai.threatT, 2); }
  else if (best) ai.state = 'fight';
  else if (ai.outNext) ai.state = 'zone';
  else if (b.hp < 0.52 * b.maxHp && (() => { let sp0 = null, bd = 95; for (const q of WORLD.springs || []) { if (q.kind !== 'life') continue; const ds = hyp(q.x - b.pos.x, q.z - b.pos.z); if (ds < bd && zoneOk22(q.x, q.z)) { bd = ds; sp0 = q; } } if (sp0) { ai.loot = { x: sp0.x, z: sp0.z, y: sp0.y, alive: true }; return true; } return false; })()) ai.state = 'loot';
  else if (!(ai.boss22 > G.mt) && (ai.bossGoal = bossFor(b))) { ai.loot = ai.bossGoal; ai.state = 'loot'; }
  else { const L = findLoot(b, 48); if (L) { ai.loot = L; ai.state = 'loot'; } else ai.state = 'roam'; }
  dig27(b, ai); cover28(b, ai);
  botBelt25(b, ai);   /* draughts, elixirs, tools (0395) */
  const e = ai.D.err * (1.15 - ai.skill) * (bl ? FRAC98.botErr : 1);   /* (blind, it aims three times worse) */
  ai.err.x = (Math.random() - 0.5) * e * 0.09; ai.err.y = (Math.random() - 0.5) * e * 0.05; ai.err.z = (Math.random() - 0.5) * e * 0.09;
  if (!ai.P || !ai.M862) return;
  const M = ai.M862, P = ai.P, t = ai.target, ex = ai.ex41;
  if (ai.prefR !== ai.prS41) ai.prB41 = ai.prefR;   /* a new scroll set a new range: that is the base now */
  let pr = ai.prB41 * P.range;
  if (Math.random() < M.slip) ai.reactT = Math.max(ai.reactT, 0.45);   /* a slip: hesitates a moment */
  /* pressing in under the foe's range, or keeping just beyond it (the player's foe range: what your data says) */
  if (P.tac && t && t.state === 'alive' && !t.isMon) {
    const reach = SP[b.load.basic].range * 0.9, hr = t.isPlayer ? myRange862() : (t.ai && t.ai.prefR) || 15;
    if (P.tac === 'press') pr = clamp(Math.min(pr, hr * 0.55), 2.5, Math.max(2.5, pr));
    else pr = Math.min(reach, Math.max(pr, hr * 1.3));
  }
  /* someone else is fighting your target: hang back, unseen, until it is worn down */
  const busy = t && t.state === 'alive' && t.lastHit && t.lastHit !== b && t.hurtT < (t.lastHit.isBoss ? 2.5 : 1.5) && !t.isMon;   /* (a mage fighting a boss too) */
  if (busy && b.hurtT > 2 && eff(t) > 0.5 * (t.maxHp + t.shieldMax) && (ai.stalk41 === t || Math.random() < M.stalk * P.stalk * 0.35)) { ai.stalk41 = t; pr = Math.max(pr * 1.6, 26); }
  else ai.stalk41 = null;
  ai.prefR = ai.prS41 = pr;
  /* retreat from a losing trade, unless it is cornered or the foe is nearly down */
  if (t && ai.state === 'fight' && ex.t > ex.d * 1.8 + 25 && eff(b) < 0.6 * (b.maxHp + b.shieldMax) && eff(t) > 0.35 * (t.maxHp + t.shieldMax) && Math.random() < M.retreat * P.flee * 0.5) { ai.state = 'flee'; ai.threat = t; ai.threatT = Math.max(ai.threatT, 2.5); }
}
/* v2.7: an Earth rival in a fight now and then (most often under fire) stands and digs in (its casts throw up a bank: berm48), then fights from
   behind it while the bank is in the way (up to 6 s); dig27: 2 digging, 1 behind its bank, 0 not */
function dig27(b, ai) {
  const t = ai.target; if (ai.state !== 'fight' || !t || t.isMon || bookOf38(b) !== 'earth') { ai.dig27 = 0; return; }
  const dx = t.pos.x - b.pos.x, dz = t.pos.z - b.pos.z, d = hyp(dx, dz) || 1, ux = dx / d, uz = dz / d;
  const B = BERM48.find(q => { if (q.by !== b || !q.alive) return false; const bx = q.x - b.pos.x, bz = q.z - b.pos.z, f = bx * ux + bz * uz; return f > 0.3 && f < 3.4 && Math.abs(bx * uz - bz * ux) < 1; });   /* (its own bank, on the line to its foe) */
  ai.bank27 = B; if (B && G.time < ai.digT27 + 6) { ai.dig27 = 1; return; }
  if (ai.dig27 === 2 && G.time < ai.digT27) return;   /* (digging: its first casts) */
  if (ai.dig27) ai.digN27 = G.time + 8;   /* (it moves on; the next dig a while later) */
  ai.dig27 = 0;
  if (ai.los && d > 6 && d < 40 && b.mana > 15 && G.time > (ai.digN27 || 0) && Math.random() < (b.hurtT < 2 ? 0.15 : 0.04) + 0.06 * ai.skill) { ai.dig27 = 2; ai.digT27 = G.time + 2; }   /* (most often under fire) */
}
/* v2.8: a rival losing a fight (under half its health, just hit) steps behind the nearest rock, wall or thick tree that hides it from
   its foe, and stays there while its health comes back (up to 8 s; it comes out sooner if the foe comes within 4 m) */
function cover28(b, ai) {
  const f = ai.state === 'flee' ? ai.threat : ai.state === 'fight' ? ai.target : null;
  const C = ai.cov28;
  if (C) { if (!f || f.state !== 'alive' || G.time > C.end || b.hp > 0.8 * b.maxHp || hyp(f.pos.x - b.pos.x, f.pos.z - b.pos.z) < 4) ai.cov28 = null; else if (hyp(C.x - b.pos.x, C.z - b.pos.z) < 0.7 && hasLOS(f.pos.x, f.pos.y + 1.6, f.pos.z, b.pos.x, b.pos.y + 1.2, b.pos.z)) { ai.cov28 = null; ai.covN28 = 0; } return; }   /* (seen there: another spot, if it is hit again) */
  if (!f || f.isMon || ai.dig27 || b.hp > 0.5 * b.maxHp || b.hurtT > 1.5 || G.time < (ai.covN28 || 0)) return;
  let best = null, bd = 81;
  forCols(b.pos.x, b.pos.z, 9, c => {
    if (c.br > 5 || c.top < b.pos.y + 1.2 || (c.tree ? c.tree.st === 4 || c.br < 0.35 : !(c.rock || c.piece || c.bld))) return;
    const l = hyp(c.x - f.pos.x, c.z - f.pos.z) || 1, x = c.x + (c.x - f.pos.x) / l * (c.br + 0.7), z = c.z + (c.z - f.pos.z) / l * (c.br + 0.7), d = (x - b.pos.x) ** 2 + (z - b.pos.z) ** 2;
    if (d >= bd) return; const gy = groundAt(x, z, b.pos.y + 2);
    if (Math.abs(gy - b.pos.y) < 1.5 && !pointBlocked(x, gy + 1, z) && !hasLOS(f.pos.x, f.pos.y + 1.6, f.pos.z, x, gy + 1.2, z)) { bd = d; best = { x, z }; }   /* (its foe cannot see the spot) */
  });
  if (best) { ai.cov28 = { x: best.x, z: best.z, end: G.time + 8 }; ai.covN28 = G.time + 14; }
}
/* (v2.8) a worn bank its target hides behind: shot to pieces */
function shootBank28(b, ai) { const B = ai.hid28; ai.castWait = 0.45; if (!B.alive || b.mana < 10) return; b.yaw = Math.atan2(B.x - b.pos.x, B.z - b.pos.z); castSlot(b, 'basic', B.x, B.y + B.h * 0.5, B.z); }
/* a living boss is worth the trip for a healthy mage: the one who hurts it most gains mastery (bossRewards, e5) */
function bossFor(b) {
  const B = nearBoss62(b.pos.x, b.pos.z); if (!B || eff(b) < 0.55 * (b.maxHp + b.shieldMax)) return null;
  const d = hyp(B.pos.x - b.pos.x, B.pos.z - b.pos.z); if (d > 170 || d < 18) return null;
  return { x: B.pos.x, z: B.pos.z, y: B.groundY, alive: true };
}
/* v2.14: stuck (shut in a house, by rails, round a wall): a way round — a 0.5 m grid 40 m across, what stands at its waist marked (walls, rails, rock;
   no floor under it, no ceiling) and ground too steep (0.6 m up in 0.5 m), searched breadth-first for the cell it reaches farthest along where it wants to go (g).
   v2.22: the grid is the mage's own — 25 cm cells, marked out as far as its body (PL22.R) by just what collideMage stops it on (the 50 cm grid, marked out
   0.3 m, found gaps a mage cannot pass: it pressed into the wall for minutes) — and the way is drawn tight, corner to corner, every cell under each leg open.
   Each shape is filled row by row (insideCol's test, solved for the row: a test per cell cost 0.1 s by the keep), and the search ends at the first cell far on */
const PL22 = { N: 161, H: 80, C: 0.25, R: 0.41, climb: 0.3, far: 12 };
const PL22_BAD = new Uint8Array(161 * 161), PL22_FROM = new Int16Array(161 * 161), PL22_HG = new Float32Array(161 * 161);
function plan14(b, g, T) {   /* T: the point it is after (v2.22): on the plan and its floor, a way to it — or 0, none */
  const N = PL22.N, H = PL22.H, C = PL22.C, y = b.pos.y, x0 = b.pos.x - H * C, z0 = b.pos.z - H * C, ux = Math.sin(g), uz = Math.cos(g);
  PL22_BAD.fill(0); PL22_FROM.fill(-1); PL22_HG.fill(0);
  const bad = PL22_BAD, from = PL22_FROM, hg = PL22_HG;
  const mark = (c, m) => {   /* (every cell inside shape c grown by m, as insideCol has it: each row's span of x, solved) */
    const Rz = c.t === 0 ? c.r + m : c.br + m * 1.42, j0 = Math.max(0, Math.floor((c.z - Rz - z0) / C)), j1 = Math.min(N - 1, Math.ceil((c.z + Rz - z0) / C));
    for (let j = j0; j <= j1; j++) {
      const dz = z0 + j * C - c.z; let lo = -1e9, hi = 1e9;
      if (c.t === 0) { const r = c.r + m, q = r * r - dz * dz; if (q <= 0) continue; hi = Math.sqrt(q); lo = -hi; }
      else {   /* |cs·dx - sn·dz| < hw + m and |sn·dx + cs·dz| < hd + m */
        const A = c.hw + m, B = c.hd + m, o1 = -c.sn * dz, o2 = c.cs * dz;
        if (Math.abs(c.cs) < 1e-9) { if (Math.abs(o1) >= A) continue; } else { const a = (-A - o1) / c.cs, e = (A - o1) / c.cs; lo = Math.max(lo, Math.min(a, e)); hi = Math.min(hi, Math.max(a, e)); }
        if (Math.abs(c.sn) < 1e-9) { if (Math.abs(o2) >= B) continue; } else { const a = (-B - o2) / c.sn, e = (B - o2) / c.sn; lo = Math.max(lo, Math.min(a, e)); hi = Math.min(hi, Math.max(a, e)); }
      }
      const i0 = Math.max(0, Math.ceil((c.x + lo - x0) / C)), i1 = Math.min(N - 1, Math.floor((c.x + hi - x0) / C));
      for (let i = i0; i <= i1; i++) bad[i * N + j] = 1;
    }
  };
  forCols(b.pos.x, b.pos.z, H * C + 2, c => { if (c.top > y + STEP && c.bot <= y + 1.9) mark(c, PL22.R); });   /* (what collideMage stops a mage on: over a step, under its head) */
  const CK = WORLD.pois.find(p => p.castle72);   /* (v2.22: a castle tower is a dead end — one door — never a way on, but for the one it is in: it led a rival in, out, and in again) */
  if (CK) for (const t of CK.castle72.tw) { const q = lpt(CK.castle72.o, t.x, 0, t.z); if (hyp(q.x - b.pos.x, q.z - b.pos.z) >= 5.4) mark({ t: 0, x: q.x, z: q.z, r: 5 }, 0); }
  const s = H * N + H, Q = [s]; from[s] = s; hg[s] = terrainH(b.pos.x, b.pos.z); let best = s, bs = 0;
  const ti = T ? Math.round((T.x - x0) / C) : -1, tj = T ? Math.round((T.z - z0) / C) : -1, aim = ti >= 0 && tj >= 0 && ti < N && tj < N && Math.abs((T.y === undefined ? b.pos.y : T.y) - b.pos.y) < 2, r2 = (1.2 / C) * (1.2 / C);
  for (let q = 0; q < Q.length; q++) {
    const k = Q[q], i = (k / N) | 0, j = k % N;
    if (aim) { if ((i - ti) * (i - ti) + (j - tj) * (j - tj) <= r2) { best = k; bs = 99; break; } }   /* (within 1.2 m of it) */
    else { const f = ((i - H) * ux + (j - H) * uz) * C; if (f > bs) { bs = f; best = k; if (bs >= PL22.far) break; } }   /* (far enough on: the rest is not searched) */
    for (let d = 0; d < 4; d++) {
      const i2 = i + (d === 0 ? 1 : d === 1 ? -1 : 0), j2 = j + (d === 2 ? 1 : d === 3 ? -1 : 0), n = i2 * N + j2;
      if (i2 < 0 || j2 < 0 || i2 >= N || j2 >= N || from[n] >= 0 || bad[n]) continue;
      const h = terrainH(x0 + i2 * C, z0 + j2 * C); if (h > hg[k] + PL22.climb) continue;
      from[n] = k; hg[n] = h; Q.push(n);
    }
  }
  if (aim && bs < 99) return 0;   /* (no way to it from here) */
  if (bs < 3) return null;   /* (no way on within 20 m) */
  const P = []; for (let k = best; k !== s; k = from[k]) P.push(k); P.push(s); P.reverse();
  const open = (a, k) => { const ia = (a / N) | 0, ja = a % N, di = ((k / N) | 0) - ia, dj = k % N - ja, n = 2 * Math.max(Math.abs(di), Math.abs(dj));   /* (every cell under the leg a to k open and reached) */
    for (let t = 1; t < n; t++) { const q = Math.round(ia + di * t / n) * N + Math.round(ja + dj * t / n); if (bad[q] || from[q] < 0) return false; } return true; };
  const W = []; for (let a = 0; a < P.length - 1;) { let k = a + 1; while (k + 1 < P.length && open(P[a], P[k + 1])) k++; W.push({ x: x0 + ((P[k] / N) | 0) * C, z: z0 + (P[k] % N) * C }); a = k; }
  return W;
}
/* Elder Tomes: worth a long walk if nobody is fighting you */
function botDrop(b) {
  const ai = b.ai, dx = ai.landX - b.pos.x, dz = ai.landZ - b.pos.z, d = hyp(dx, dz) || 1, k = Math.min(1, d / 6);
  b.in.x = dx / d * k; b.in.z = dz / d * k;
  b.in.dive = (b.pos.y - terrainH(b.pos.x, b.pos.z)) > d * 0.5 + 12;
  b.yaw = approachAng(b.yaw, Math.atan2(dx, dz), 0.08);
}
/* What a bot believes about its target */
/* how far ahead (s) a bot leads a moving target with a spell */
function botLead(id, sp, d, k) { return sp.spd ? d / (sp.spd * k) : 0; }
/* where a bot aims a spell at a target: where it last saw it, led by the spell's travel time, plus its own aim error. */
function botAimAt(b, t, id, k) {
  const ai = b.ai, sp = SP[id], dx = t.pos.x - b.pos.x, dy = t.pos.y - b.pos.y, dz = t.pos.z - b.pos.z, d = hyp3(dx, dy, dz) || 1;
  let lead = botLead(id, sp, d, k === undefined ? 0.9 : k) / boltSpd837(b, id);   /* (Pierce's orb flies faster than its table says) */
  lead *= 0.35 + ai.skill * 0.65;
  const sn = seenState(t, ai.D.tau * (1.25 - 0.4 * ai.skill));
  let ax = sn.x + sn.vx * lead + ai.err.x * d, ay = sn.y + (t.isMon ? t.aimY : 1.15) + ai.err.y * d, az = sn.z + sn.vz * lead + ai.err.z * d;
  if (id === 'stoneWall') { ax = b.pos.x + dx / d * 5; az = b.pos.z + dz / d * 5; ay = b.pos.y; }
  const A = { x: ax, y: ay, z: az }; evoAim89(b, t, id, A);   /* (the genes: 1980) */
  return A;
}
function seenState(m, tau) {
  const H = m.hist; let e = null;
  for (let i = H.length - 1; i >= 0; i--) if (H[i].t <= G.mt - tau) { e = H[i]; break; }
  if (!e) return { x: m.pos.x, y: m.pos.y, z: m.pos.z, vx: m.vel.x, vz: m.vel.z };
  const k = G.mt - e.t;
  return { x: e.x + e.vx * k, y: e.y, z: e.z + e.vz * k, vx: e.vx, vz: e.vz };
}
function botCastBase(b, t) {
  const ai = b.ai, D = ai.D, L = b.load;
  const dx = t.pos.x - b.pos.x, dy = t.pos.y - b.pos.y, dz = t.pos.z - b.pos.z, d = hyp3(dx, dy, dz);
  ai.castWait = rnd(0.18, 0.42) / D.rate + (1 - ai.skill) * 0.3;
  b.yaw = Math.atan2(dx, dz);
  const co = SP[L.combo], ba = SP[L.basic];
  let slot = null;
  if (b.cd.combo <= 0 && b.mana >= co.cost && d < co.range * 0.85 && Math.random() < 0.7 * (ai.P && ai.P.R || 1) && !pasR88(b)) slot = 'combo';   /* (as often as the player it plays) */
  else if (d < ba.range * 0.92) slot = 'basic';
  if (!slot) return;
  if (slot === 'basic' && b.mana < 14 && eff(t) > 0.25 * (t.maxHp + (t.shieldMax || 0)) && Math.random() < 0.7) { ai.castWait = 0.6 + MANAWAIT95; return; }   /* (never pause when a tap finishes a low foe) */
  if (slot === 'combo' && !botRight66(b, t, d)) { if (d < ba.range * 0.92) slot = 'basic'; else return; }   /* element-smart right-click rules for all 10 elements (0810) */
  const id = L[slot];
  const A = botAimAt(b, t, id, 1); let ax = A.x, ay = A.y, az = A.z;
  if (slot === 'basic' && laser85(b)) { const W = streamWant9410(b, t); if (W) { ai.chg = { slot, t: 0, need: 1, tg: W.tg, mind: W }; b.chgSlot = slot; return; } }   /* a stream when the moment calls for it */
  else if (botWantsCharge(b, slot, id, d)) { ai.chg = { slot, t: 0, need: Math.random() < 0.55 ? 0.6 : 1, tg: t }; b.chgSlot = slot; return; }
  if (castSlot(b, slot, ax, ay, az, t) && slot === 'basic') ai.castWait *= (lcK78(b) || 1) * lcd88(b, L.basic);   /* (and the line's own pace — Electric's Rapid, Wind's quick blades: lcd88) */   /* a bot taps K times less often, as each tap is K times harder (its own pace, 0.3-0.7 s, never met the old recharge) */
}
function botUpdateCore(b, dt) {   /* (botUpdate, runs the steps around it) */
  const ai = b.ai;
  if (b.state === 'drop') { botDrop(b); return; }
  if (b.state !== 'alive') return;
  ai.think -= dt; ai.castWait -= dt; ai.threatT -= dt; ai.strafeT -= dt; ai.jumpT -= dt; ai.unstuck -= dt; ai.reactT -= dt;
  if (ai.think <= 0) { ai.think = 0.22 + Math.random() * 0.16; botThink(b); util89(b); }
  const S = G.storm, t = ai.target;
  let wx = 0, wz = 0, sprint = true, faceT = null;
  if (ai.state === 'fight' && t && t.state === 'alive') {
    const dx = t.pos.x - b.pos.x, dz = t.pos.z - b.pos.z, d = hyp(dx, dz) || 1, ux = dx / d, uz = dz / d;
    let rad = d > ai.prefR + 5 ? 1 : d < ai.prefR - 5 ? -0.75 : 0;
    const hid = !ai.los && BERM48.find(q => q.by === t && q.alive && hyp(q.x - t.pos.x, q.z - t.pos.z) < 3.5); ai.hid28 = hid && hid.hp < 50 ? hid : null;   /* (its foe behind a bank: round it, one way, until it is seen; a worn one is shot) */
    if (!ai.los) rad = hid ? 0.25 : 1;
    if (rad > 0 && !ai.outside && (outsideZone(t) || (S.state === 'shrink' && hyp(t.pos.x - S.guess.x, t.pos.z - S.guess.z) > S.guess.r))) rad = 0;   /* (a foe in the storm, or by its guess about to be, is left to it — shot at, not followed) */
    if (hid) { ai.fl27 = ai.fl27 || (Math.random() < 0.5 ? -1 : 1); ai.strafe = ai.fl27; ai.strafeT = 0.5; } else ai.fl27 = 0;
    if (ai.strafeT <= 0) { ai.strafe = Math.random() < 0.5 ? -1 : 1; ai.strafeT = rnd(0.5, 1.7); }
    wx = ux * rad - uz * ai.strafe * 0.85; wz = uz * rad + ux * ai.strafe * 0.85;
    sprint = d > 40; faceT = Math.atan2(dx, dz);
    if (ai.dig27 === 1 && ai.bank27) { const B = ai.bank27, vx = t.pos.x - B.x, vz = t.pos.z - B.z, vl = hyp(vx, vz) || 1; wx = B.x - vx / vl * 1.9 - b.pos.x; wz = B.z - vz / vl * 1.9 - b.pos.z; if (hyp(wx, wz) < 0.3) wx = wz = 0; sprint = false; }   /* (behind its bank: the bank kept between it and its foe) */
    else if (ai.dig27) { wx = wz = 0; sprint = false; }   /* (digging in: still, so its casts raise the bank: dig27) */
    else if (ai.jumpT <= 0) { ai.jumpT = rnd(1.2, 4) / (0.5 + ai.skill) / (ai.P && ai.P.jump || 1); if (b.onGround) { b.in.jump = true; if (b.mana > 45 && Math.random() < 0.35 * ai.skill) ai.leapAt = G.mt + 0.32 + rnd(0.3, 0.9); } }
  } else if (ai.state === 'flee' && ai.threat) {
    const dx = b.pos.x - ai.threat.pos.x, dz = b.pos.z - ai.threat.pos.z, d = hyp(dx, dz) || 1;
    wx = dx / d; wz = dz / d;
    const zx = S.guess.x - b.pos.x, zz = S.guess.z - b.pos.z, zd = hyp(zx, zz) || 1; wx += zx / zd * 0.6; wz += zz / zd * 0.6;
  } else if (ai.state === 'loot' && ai.loot && ai.loot.alive) {
    wx = ai.loot.x - b.pos.x; wz = ai.loot.z - b.pos.z; sprint = hyp(wx, wz) > 30;
    if (ai.loot.y !== undefined) { const T = nav21(b, ai.loot); if (T) { wx = T.x - b.pos.x; wz = T.z - b.pos.z; } }   /* (v2.21: in or into the keep: room to room, up and down its stairs) */
    if (ai.loot === ai.edge89 && hyp(wx, wz) < 1.5) { wx = wz = 0; faceT = Math.atan2(ai.loot.x - S.guess.x, ai.loot.z - S.guess.z); }   /* v2.22: on its spot at the rim it waits, facing out where foes come in from (util89) — it paced to and fro */
  } else if (ai.state === 'zone') {
    const tz = ai.outside ? S.cur : S.guess; wx = tz.x - b.pos.x; wz = tz.z - b.pos.z;
  } else {
    if (!ai.roam || hyp(ai.roam.x - b.pos.x, ai.roam.z - b.pos.z) < 4 || G.mt > ai.roam.t || !zoneOk22(ai.roam.x, ai.roam.z)) { ai.roam = pickRoam(b); ai.roam.t = G.mt + 15 + hyp(ai.roam.x - b.pos.x, ai.roam.z - b.pos.z) / 3.4; }   /* (v2.22: again when the storm takes the spot, or it is not there in twice the time it needs) */
    wx = ai.roam.x - b.pos.x; wz = ai.roam.z - b.pos.z;
    { const T = nav21(b, ai.roam); if (T) { wx = T.x - b.pos.x; wz = T.z - b.pos.z; } }   /* (v2.21: through the keep by its doors) */ sprint = G.mt > 110 && hyp(wx, wz) > 50;
  }
  const gw = ai.state !== 'fight' && ai.state !== 'flee' && gateWay14(b, b.pos.x + wx, b.pos.z + wz); if (gw) { wx = gw.x - b.pos.x; wz = gw.z - b.pos.z; }   /* (v2.14: a wall ring in the way: by its gate) */
  const g0 = Math.atan2(wx, wz);   /* (where it is going, before dodging and steering turn it: a way round is searched toward this) */
  if (ai.cov28 && (ai.state === 'fight' || ai.state === 'flee')) { wx = ai.cov28.x - b.pos.x; wz = ai.cov28.z - b.pos.z; const dl = hyp(wx, wz); sprint = dl > 4; if (dl < 0.5) wx = wz = 0; }   /* (to its cover, then still: cover28) */
  let wl = hyp(wx, wz); if (wl > 1e-3) { wx /= wl; wz /= wl; }
  const zd = hyp(b.pos.x - S.cur.x, b.pos.z - S.cur.z);
  if (!gw && zd > S.cur.r - 6 && zd > 1) { const k = clamp((zd - (S.cur.r - 6)) / 8, 0, 1);   /* (v2.22: not on a way through a wall — the pull turned a rival back into the tower it was leaving) */ wx = wx * (1 - k * 0.6) + (S.cur.x - b.pos.x) / zd * k * 1.5; wz = wz * (1 - k * 0.6) + (S.cur.z - b.pos.z) / zd * k * 1.5; }
  /* step out of every danger it can see (shared with the Siege bots: dodgeDangers); stagger distant non-combat bots to ~15 Hz */
  ai.tk99 = ((ai.tk99 | 0) + 1) & 3;
  const fullAvoid = b.dist < 90 || ai.state === 'fight' || ai.state === 'flee' || !!ai.bh99 || !ai.d99 || (((b.id | 0) + ai.tk99) & 3) === 0;
  let dodged = false, bh = null;
  const D = ai.d99 || (ai.d99 = { x: wx, z: wz, sprint, dodged: false, sx: wx, sz: wz, bh: null });
  if (fullAvoid) {
    D.x = wx; D.z = wz; D.sprint = sprint; D.dodged = false;
    dodgeDangers(b, ai, D); wx = D.x; wz = D.z; sprint = D.sprint; dodged = D.dodged;
    bh = bhIn98(b, ai); if (bh) { wx = bh.ux; wz = bh.uz; sprint = true; ai.stuckT = 0; ai.unstuck = 0; }   /* in a black hole's pull — straight out (it never looks stuck) */
    wl = hyp(wx, wz); if (wl > 1e-3) { wx /= wl; wz /= wl; }
    if (bh) bhAct98(b, ai, bh);   /* (fly out, or a blink that clears its edge) */
    ai.bh99 = !!bh;
    D.dodged = dodged; D.sprint = sprint; D.bh = null;
  } else {
    dodged = D.dodged; if (D.sprint) sprint = true;
    if (D.dodged) { wx = D.sx; wz = D.sz; wl = hyp(wx, wz); if (wl > 1e-3) { wx /= wl; wz /= wl; } }
  }
  ai.esc89 = dodged || !!bh;   /* (escaping: the perch gene waits, 1980) */
  /* dash (every 5 s) to flee, to dodge, to beat the storm, and now and then when hit mid-fight */
  if (canDash99(b, STAM.cost - 0.1) && wl > 0.1 && (ai.state === 'flee' || (dodged && !bh && (ai.blinkK97 === undefined || Math.random() < 0.55 * ai.blinkK97 + 0.25)) || (ai.state === 'zone' && (ai.outside || zd > S.cur.r - 14)) || (ai.state === 'fight' && b.hurtT < 0.25 && Math.random() < 0.03 * ai.skill * (ai.P && ai.P.blink || 1))) && dashOk22(b, wx, wz)) blinkMage(b, wx, wz);   /* (v2.22: never a dash out into the storm: dashOk22) */
  if (ai.leapAt) { if (G.mt >= ai.leapAt || b.onGround && G.mt > ai.leapAt - 0.1 || b.mana < 25) ai.leapAt = 0; else if (!b.onGround) b.in.fly = true; }   /* bots fly up for a moment instead of a double jump */
  if (wl > 1e-3 && !(ai.st21 > G.mt - 0.25)) {
    if (fullAvoid) { D.x = wx; D.z = wz; steerAround(b, D); wx = D.x; wz = D.z; D.sx = wx; D.sz = wz; }
    else if (!D.dodged) { wx = D.sx; wz = D.sz; }
  } else if (fullAvoid) { D.sx = wx; D.sz = wz; }   /* (not while climbing the keep's stairs: nav21) */
  ai.stuckT += dt;
  if (ai.stuckT > 1.0) {
    const mv = hyp(b.pos.x - ai.lx, b.pos.z - ai.lz);
    if (mv < 1.2 && wl > 0.1 && (ai.state !== 'fight' || !ai.los)) {   /* (v2.22: a foe it cannot see, behind a wall, is gone round too) */
      ai.stk14 = (ai.stk14 || 0) + 1;
      const L = LAIR88.list.length ? lairOf88(b) : null;
      if (ai.stk14 >= 3 && giveUp22(b, ai)) { ai.stk14 = 0; ai.path14 = null; }   /* v2.22: out of reach — something else (giveUp22) */
      else if (L && lairWhere88(L, b) !== 'out') { if (b.onGround) b.in.jump = true; }   /* (v2.22: in a lair its own way leads, up its steps — lairSteer88; a flat grid sees no stairs, and its way overrode the lair's) */
      else {
        const g = g0, up = ai.state === 'zone' && b.mana > 45 && !unitAt74(b.pos.x, b.pos.y + 1, b.pos.z), kb = up && keep21(b.pos), W = up && (ai.stk14 > 2 || (ai.outside && kb && kb.inB && !kb.inK)) ? null : plan14(b, g, ai.state === 'loot' && ai.loot && !(LAIR88.list.length && lootLair88(ai.loot)) && ai.loot);   /* (not what lies in a lair: up steps and down a cleft, the flat plan cannot see its way in) */   /* (v2.22: in the storm in the castle's bailey, at once — a way along the curtain wall was found each time, and it walked to and fro under it) */
        if (W === 0 && giveUp22(b, ai)) { ai.stk14 = 0; ai.path14 = null; }   /* (v2.22: no way to it from here — given up at once) */
        else if (W) { ai.path14 = { W, t: G.mt + 8 }; ai.unstuck = 0; }   /* (a way round: walked, up to 8 s) */
        else if (up) { if (b.onGround) b.in.jump = true; ai.leapAt = G.mt + 4.5; ai.stk14 = 0; }   /* (none, or stuck three times running, the storm coming, no roof over it: over it, on its mana) */
        else { ai.unstuck = 0.9; const a = g + (Math.random() < 0.5 ? 1.6 : -1.6); ai.ux = Math.sin(a); ai.uz = Math.cos(a); if (b.onGround) b.in.jump = true; }
      }
    }
    else if (mv > 4) ai.stk14 = 0;
    ai.stuckT = 0; ai.lx = b.pos.x; ai.lz = b.pos.z;
  }
  if (ai.unstuck > 0) { wx = ai.ux; wz = ai.uz; }
  if (ai.path14) {   /* (its way round, to the next corner — v2.22: two cells ahead cut the corners into the walls; gone when walked, after 8 s, or in a fight it sees) */
    const W = ai.path14.W; while (W.length && hyp(W[0].x - b.pos.x, W[0].z - b.pos.z) < 0.6) W.shift();
    if (!W.length || G.mt > ai.path14.t || (ai.state === 'fight' && ai.los)) ai.path14 = null; else { const w = W[0], l = hyp(w.x - b.pos.x, w.z - b.pos.z) || 1; wx = (w.x - b.pos.x) / l; wz = (w.z - b.pos.z) / l; }
  }
  { const zr = hyp(b.pos.x - S.cur.x, b.pos.z - S.cur.z); if (zr > S.cur.r - 6 && zr < S.cur.r && zr > 1) { const nx = (b.pos.x - S.cur.x) / zr, nz = (b.pos.z - S.cur.z) / zr, o = wx * nx + wz * nz; if (o > 0) { wx -= nx * o; wz -= nz * o; } } }   /* v2.22: in the storm's last 6 m it never steps out by choice (backing off, a strafe, a dodge, a way round): what points out is taken off */
  b.in.x = wx; b.in.z = wz; b.in.sprint = sprint; b.in.dive = false;
  b.in.glide = !b.onGround && b.vel.y < 0 && b.updraftT > 0;
  if (faceT !== null) b.yaw = approachAng(b.yaw, faceT, 9 * dt);
  else if (wl > 0.1) b.yaw = approachAng(b.yaw, Math.atan2(wx, wz), 8 * dt);
  botUlt(b);
  /* proactive out-of-combat sustain: Nature casts Regrowth when hurt and safe; Water steps toward own Healing Rain */
  if (!ai.chg && b.load && b.load.combo === 'regrowth' && b.cd.combo <= 0 && b.mana >= SP.regrowth.cost && b.hp < 0.78 * b.maxHp && (ai.state === 'roam' || ai.state === 'zone' || ai.state === 'loot')) castSlot(b, 'combo', b.pos.x, b.pos.y, b.pos.z);
  if (ai.chg) botChargeTick(b, dt);
  else if (t && t.state === 'alive' && ai.los && ai.castWait <= 0 && ai.reactT <= 0 && ai.state !== 'loot') botCast(b, t);
  else if (ai.hid28 && ai.state === 'fight' && ai.castWait <= 0 && ai.reactT <= 0) shootBank28(b, ai);
}
//# sourceURL=game/8-bots/0470_rival-mage-ai.js

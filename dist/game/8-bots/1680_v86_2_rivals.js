/* ===== 1680_v86_2_rivals.js · 8 Bots & Monsters ===== */ 'use strict';
/* ===== Gameplay data (3 of 4): rivals who fight like the players in your data ===== */

const CAL862 = {
  /* an average rival (today's Sage, recorded: 72 rivals in 3 matches of 7 min): what a player's numbers are pulled toward */
  prior: { acc: 0.188, refl: 0.025, rate: 0.507, react: 1.377, toward: 0.254, away: 0.212, blink: 2.05, jump: 21.9, H: 0.172, R: 0.071, third: 0.028, low: 0.034,
    lzT: 2.6, lzR: 0.55, lzLine: 0.12 },   /* (a stream's: seconds held, the first foe's distance as a share of the reach, hits through two foes or more — my…) */
  /* how much of a player's own data counts as "enough" */
  k: { acc: 40, refl: 15, rate: 30, react: 6, comb: 30, min: 1, casts: 30, third: 20, range: 12, lz: 6, lzTk: 30 },
  /* measured on 216 rivals (Scholar, Sage, Archmage; tools/cal862.py) */
  aim: [0.259, 0.300, -0.0104], aimTop: 0.6, ward: [0.012, 0.065], pace: [0.185, 0.150], react: [1.225, 0.396], away: [0.043, 0.166], toward: [0.140, 0.160], rangeGain: 1 / 0.65,
  /* the range rivals hit from with each element's spells (median, at the old personalities' 1x) */
  rangeEl: { arcane: 23.1, earth: 22.5, fire: 19.6, frost: 20.3, light: 21.6, nature: 20.2, shadow: 20.0, storm: 19.4, water: 19.5, wind: 23.0 }
};
const DECK862 = { list: [], i: 0, sig: new Set(), my: null };

const shr862 = (n, d, p0, k) => (n + p0 * k) / (d + k);
/* the median of a player's hit distances (6 m bins), pulled toward what their elements' rivals fight at */
function range862(p) {
  let w = 0, e = 0; for (const el in p.el || {}) { if (CAL862.rangeEl[el]) { w += p.el[el]; e += p.el[el] * CAL862.rangeEl[el]; } }
  const exp = w > 0 ? e / w : 21, H = p.dist || [], tot = H.reduce((s, v) => s + v, 0);
  if (!tot) return { med: exp, exp };
  let acc = 0, med = exp; for (let i = 0; i < 10; i++) { if (acc + H[i] >= tot / 2) { med = (i + (tot / 2 - acc) / Math.max(1, H[i])) * REC862.bin; break; } acc += H[i]; }
  return { med: (med * tot + exp * CAL862.k.range) / (tot + CAL862.k.range), exp };
}
/* a player's numbers, each pulled toward the average rival's by how little data it has */
function stats862(p) {
  const P = CAL862.prior, K = CAL862.k, c = p.casts || {}, L = (c.L || 0) + (c.H || 0), all = L + (c.R || 0), mins = (p.comb || 0) / 60;
  return { acc: shr862(p.hits, p.shots, P.acc, K.acc), refl: shr862(p.refl, p.inc, P.refl, K.refl), rate: shr862(p.castsC, p.comb, P.rate, K.rate),
    react: shr862(p.reactS, p.reactN, P.react, K.react), toward: shr862(p.toward, p.comb, P.toward, K.comb), away: shr862(p.away, p.comb, P.away, K.comb),
    blink: shr862(p.blinks, mins, P.blink, K.min), jump: shr862(p.jumps, mins, P.jump, K.min), H: shr862(c.H || 0, L, P.H, K.casts), R: shr862(c.R || 0, all, P.R, K.casts),
    third: shr862(p.third, p.hitN, P.third, K.third), low: shr862(p.lowMana, p.comb, P.low, K.comb), range: range862(p),
    lzT: shr862(p.lzSec || 0, p.lzN || 0, P.lzT, K.lz), lzR: shr862(p.lzD || 0, p.lzDn || 0, P.lzR, K.lz), lzLine: shr862(p.lzTk2 || 0, p.lzTk || 0, P.lzLine, K.lzTk) };   /* (how they stream) */
}
/* the average rival, when there is no data (a test's match) */
function prior862() {
  const P = CAL862.prior, p = { id: 'prior-rival', name: 'Mage', src: 'starter', matches: 1, comb: 0, el: {}, look: { staff: 1 }, casts: {}, dist: new Array(10).fill(0), set: '' };
  for (const k of NUMS862) if (!(k in p)) p[k] = 0;
  return p;
}
/* ---------- the deal ---------- */
function deal862() {
  const P = roster89(typeof pdPlayers862 === 'function' ? pdPlayers862() : []);   /* (and the game's own roster — Lester) */
  const real = P.filter(p => p.src === 'player'), all = P.length ? P : [prior862()];
  DECK862.list = shuffle(real.slice()).concat(shuffle(all.slice())); DECK862.i = 0; DECK862.sig.clear();
  DECK862.my = typeof pdMe862 === 'function' ? pdMe862() : null;
}
function next862() {
  const D = DECK862; if (!D.list.length) deal862();
  if (D.i >= D.list.length) { D.list = shuffle(D.list.slice()); D.i = 0; }
  return D.list[D.i++];
}
hook83('match.start', deal862);
/* the rival's element and weapon */
function pickEl862(p, sig) {
  if (!sig && Math.random() < 0.65) return pick(ON14);   /* keep fresh lobbies diverse across all 10 elements while preserving signature rivals */
  const E = Object.entries(p.el || {}).filter(e => ON14.includes(e[0]) && e[1] > 0); if (!E.length) return pick(ON14);
  const cap = sig ? 1e9 : 4;
  let tot = E.reduce((s, e) => s + Math.min(cap, e[1]), 0), r = Math.random() * tot; for (const [k, v] of E) { if ((r -= Math.min(cap, v)) < 0) return k; } return E[E.length - 1][0];
}
function look862(m) {
  const p = m.ai && m.ai.prof862, L = p && Object.entries(p.look || {}).filter(e => LOOKS862.includes(e[0]) && e[1] > 0); if (!L || !L.length) return 'staff';
  const tot = L.reduce((s, e) => s + e[1], 0); let r = hash56(m.id, 3, 1.7) * tot; for (const [k, v] of L) { if ((r -= v) < 0) return k; } return L[L.length - 1][0];
}
/* ---------- a rival plays a player ---------- */
/* the range a player's rivals keep from you: your own recorded one when there is enough of it */
function myRange862() { const p = DECK862.my; return p && p.hitN >= 10 ? stats862(p).range.med : 15; }


/* ---------- moment to moment: punish the gap after a reflect, dodge a charged shot, patience, mana kept, pressing in ---------- */
function botTactics862(b, dt) {
  const ai = b.ai; if (!ai || !ai.M862 || b.state !== 'alive') return;
  const M = ai.M862, t = ai.target, ex = ai.ex41, k = Math.pow(0.5, dt / 5);
  ex.d *= k; ex.t *= k;
  if (!t || t.state !== 'alive' || ai.state !== 'fight') return;
  if ((t.chg || 0) > 0.6 && !ai.dodge41) {   /* a glowing charge is about to be released: sidestep */
    ai.dodge41 = true;
    if (Math.random() < M.predict * 0.544) { ai.strafe = -ai.strafe; ai.strafeT = 0.7; if (b.onGround && Math.random() < 0.35) b.in.jump = true; }
  } else if (!((t.chg || 0) > 0.6)) ai.dodge41 = false;
  if (ai.stalk41 === t) ai.castWait = Math.max(ai.castWait, 0.3);   /* waiting for two others to wear each other down */
  else if (b.mana < ai.P.conserve && b.hurtT > 1 && eff(t) > 0.4 * (t.maxHp + t.shieldMax)) ai.castWait = Math.max(ai.castWait, 0.35);   /* mana kept for a blink or a reflect */
  if (ai.P.tac === 'press' && canDash99(b, STAM.cost - 0.1) && Math.random() < M.predict * 0.6 * dt) {   /* pressing in: blink the gap shut */
    const dx = t.pos.x - b.pos.x, dz = t.pos.z - b.pos.z; if (hyp(dx, dz) > ai.prefR + 10 && ai.los && dashOk22(b, dx, dz)) blinkMage(b, dx, dz);   /* (v2.22: at a foe it sees, and never out into the storm) */
  }
}
/* the trade a rival is winning or losing (damage, step 5): what its retreat reads */
function trade862(t, src, amt) {
  if (!src || src === t) return;
  if (src.ai && src.ai.ex41) src.ai.ex41.d += amt;
  if (t.ai && t.ai.ex41) t.ai.ex41.t += amt;
}
/* a blink: Decay's blink damage, and the gameplay data */
//# sourceURL=game/8-bots/1680_v86_2_rivals.js

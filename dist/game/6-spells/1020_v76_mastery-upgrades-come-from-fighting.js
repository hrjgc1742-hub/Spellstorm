/* ===== 1020_v76_mastery-upgrades-come-from-fighting.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Mastery: upgrades come from fighting ===== */
const MX76 = { boostMax: 5 };   /* (mastery points are gone since v95.3; boostMax: the arrows a Gold frame shows, 2060) */
/* (gotPoint76, mxHit76, mxCast76 and tickMx76 — mastery from hits, casts and time — are gone) */

/* ---------- a line's numbers on a hit with that button's spell ---------- */
const LFX76 = { brk: 0, prc: 0, open: 0 };
function lineFx76(s, key) {
  if (arc27(s, key)) return null;   /* (Spell Break is flat +5 to barriers/shields in damage/applyHit) */
  if (!s || s.isMon || !s.load || !s.t67) return null;
  const k = key === s.load.basic ? 'l' : key === s.load.combo ? 'r' : null; if (!k) return null;
  const M = mode67(s, k); if (!M || !M.fx) return null;
  const ph = slotT67(s, k)[1], b = boostK9411(s, k); LFX76.brk = LFX76.prc = LFX76.open = 0;
  for (let p = 2; p <= ph; p++) { const f = M.fx[p]; if (f) { if (f.brk) LFX76.brk += f.brk * b; if (f.prc) LFX76.prc += f.prc * b; if (f.open) LFX76.open += f.open * b; } }
  LFX76.prc = Math.min(0.6, LFX76.prc);
  return LFX76.brk || LFX76.prc || LFX76.open ? LFX76 : null;
}
/* the line's number for one trick (e.g.) */
function lineNum76(m, k, q) {
  const M = mode67(m, k); if (!M || !M.fx) return 0;
  const ph = slotT67(m, k)[1]; let v = 0; for (let p = 2; p <= ph; p++) if (M.fx[p] && M.fx[p][q]) v += M.fx[p][q];
  return LNFIX991[q] ? v : v * boostK9411(m, k);
}
/* a trick that is a pace, a size */
const LNFIX991 = { now: 1, per: 1, fast: 1, hb: 1, more: 1, spot: 1, sw: 1, hell: 1, bloom: 1, spl78: 1, prs78: 1, roll78: 1, ash78: 1 };


let CURP76 = null;   /* the bolt or strike whose hit is being dealt (projHitMage; Shadow's Blood, the evolution and the data read it) */

/* ---------- the left click held ---------- */
function holdName76(p) { const H = typeof holdWords9413 === 'function' ? holdWords9413(bookOf38(p)) : null; return H ? H.n : laser85(p) ? lzK85(p).name : SP[p.load.basic].name; }   /* (the hold's name on the equipment page) */
/* a hold pays more at its stages — x1.5 from the third dot, x2 when full (on top of the charge's own growth) */
function holdMul76(c) { return c >= 1 - 1e-6 ? 2 : c >= 0.6 - 1e-6 ? 1.5 : 1; }

/* ---------- health that comes back (regen34) ---------- */
function hpRegen76(m) {
  const g = m.gear16, life = g && g.relic ? g.relic * ringLifeK95(g.rk) : 0;   /* (a Ring of Life whole, an Omni Ring 60%) */
  const instant = !m.isMon && (m.seedRegenT > G.time || faeOn88(m));
  return (instant || m.hurtT > 3 - 0.4 * life) ? (2.5 + 0.5 * life) * (!m.isMon && bookOf38(m) === 'light' ? PAS28.bless : 1) : 0;
}

/* ---------- the charge's five stages (a hold is full in 2 s): five dots under the crosshair, one every 0.4 s ---------- */
function chargePips76(cx, cy) {   /* sleek diamond charge pips below crosshair (no big outer circle) */
  const p = G.player, c = p && p.chg || 0; if (!(c > 0) || !G.hold) return;
  const lz = G.hold.slot === 'basic' && laser85(p), n = c * 5, full = c >= 1, mid = !lz && holdMul76(c) > 1, col = ELEM[bookOf38(p)].col;
  for (let i = 0; i < 5; i++) {
    const f = clamp(n - i, 0, 1), x = cx + (i - 2) * 11, y = cy + 25, R = (lz ? i === 4 : i === 2 || i === 4) ? 4.3 : 3.3, gold = full || (mid && i < 3);
    hx.fillStyle = 'rgba(6,8,18,0.68)'; dia13(x, y, R + 0.9);
    if (f > 0) { hx.fillStyle = gold ? `rgba(255,228,144,${full ? 0.82 + 0.18 * Math.sin(G.time * 12) : 0.92})` : cssCol(mixc(col, [1, 1, 1], 0.32), 0.45 + 0.55 * f); dia13(x, y, R * (0.45 + 0.55 * f)); }
  }
}
//# sourceURL=game/6-spells/1020_v76_mastery-upgrades-come-from-fighting.js

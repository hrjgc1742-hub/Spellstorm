/* ===== 2170_v95_3_gear-and-scrolls.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Gear and scrolls decide; no clash, no Reflect, no points ===== */
const DEF95 = [0, 0, 11, 25, 43, 67], WINDDEF95 = 20;
const SKY95 = { top: 70, over: 18, up: 8 };
const RUN95 = 0.03;
const HAT95 = { dmg: [0, 0.10, 0.125, 0.15, 0.175, 0.20], spd: [0, 0.10, 0.1125, 0.125, 0.1375, 0.15] };
const RING95 = { mana: [0, 0.15, 0.1875, 0.225, 0.2625, 0.30], omni: 0.6, col: { life: [0.45, 1, 0.55], mana: [0.5, 0.8, 1], omni: [0.45, 0.95, 0.85] } };
const MANAWAIT95 = 0.5;

/* ---------- the bubble: 100, and the cape's defense ---------- */
function capeDef95(t) { return DEF95[t | 0] || 0; }
function def95(m) { const g = m && m.gear16; return capeDef95(g ? g.cape : 0) + (m && m.load && windR88(m) ? WINDDEF95 : 0); }

/* ---------- boots: one sky, cheaper flight, a faster run ---------- */
FLY40.length = 0; [22, 18, 14.5, 11, 8, 6].forEach(c => FLY40.push({ cost: c, up: SKY95.up, top: SKY95.top }));
function bootRunPct95(t) { return Math.round(RUN95 * (t | 0) * 100); }
function runK95(m) { const g = m && m.gear16; return (1 + RUN95 * ((g && g.boots) | 0)) * itemRunK25(m); }   /* (a Swift Elixir; slower while you drink: 0395) */

/* ---------- rings ---------- */
function ringKind95() { const r = Math.random() * 100; return r < 40 ? 'life' : r < 80 ? 'mana' : 'omni'; }
function ringLifeK95(k) { return k === 'life' ? 1 : k === 'omni' ? RING95.omni : 0; }
function ringMana95(t, k) { const v = RING95.mana[t | 0] || 0; return k === 'mana' ? v : k === 'omni' ? v * RING95.omni : 0; }
function lifeT95(m) { const g = m && m.gear16; return g && g.relic ? g.relic * ringLifeK95(g.rk) : 0; }
function hpWait95(m) { return 3 - 0.4 * lifeT95(m); }
function hpBack95(m) { return 2.5 + 0.5 * lifeT95(m); }
function ringWhat95(t, k) {
  const L = ringLifeK95(k) * t, M = ringMana95(t, k), w = [];
  if (L) w.push(`health back ${+(2.5 + 0.5 * L).toFixed(2)} a second, ${+(3 - 0.4 * L).toFixed(1)} s after a hit`);
  if (M) w.push(`+${+(M * 100).toFixed(2)}% mana regen`);
  return w.join(' · ');
}
/* the ring on the ground: a gold band standing up */
/* (a ring does not glow at your chest as the Artifact did) */
/* its picture: a gold band, the gem in its kind's colour (the field guide, the equipment page, the HUD) */
function ringIcon95(c, S, rk) {
  const col = RING95.col[rk] || [1, 0.42, 0.54], x = S / 2, y = S * 0.56, R = S * 0.27;
  c.save(); c.lineWidth = S * 0.075; c.strokeStyle = '#e7c36a'; c.beginPath(); c.ellipse(x, y, R, R * 0.92, 0, 0, TAU); c.stroke();
  c.lineWidth = S * 0.025; c.strokeStyle = 'rgba(255,244,200,.8)'; c.beginPath(); c.ellipse(x, y, R, R * 0.92, 0, Math.PI * 1.1, Math.PI * 1.45); c.stroke();
  const gy = y - R * 0.92, g = S * 0.13; c.fillStyle = cssCol(col); c.beginPath(); c.moveTo(x, gy - g); c.lineTo(x + g * 0.9, gy); c.lineTo(x, gy + g * 0.8); c.lineTo(x - g * 0.9, gy); c.closePath(); c.fill();
  c.lineWidth = 1; c.strokeStyle = 'rgba(20,10,40,.8)'; c.stroke(); c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.arc(x - g * 0.25, gy - g * 0.3, g * 0.22, 0, TAU); c.fill();
  c.restore();
}

/* ---------- mana: it waits 0.5 s after you use it (the regen step, i_main updateStatus: edit953g.py) ---------- */
function manaWait95(m) {
  if (m.mana95 !== undefined && m.mana < m.mana95 - 1e-6) m.manaUse95 = G.time;   /* (less than the refill left it: used since) */
  return m.manaUse95 !== undefined && G.time - m.manaUse95 < MANAWAIT95;
}

/* ---------- the hat: damage (gearV16, damage() step 3) and the speed of what you cast ---------- */
HAT95.dmg.forEach((v, i) => { if (i && TIER16[i]) TIER16[i].v = v; });
function hatSpdPct95(t) { return +(HAT95.spd[t | 0] * 100).toFixed(2); }

/* ---------- scrolls: the rarity is your step and your boosts; no mastery, no points ---------- */
function scrollTree95(m) {
  if (!m || m.isMon || !m.t67) return;
  const st = 3;   /* no phases — every spell whole from the start (the scroll sets how strong: K99, v99/2220) */
  for (const k of PK67) { const s = m.t67[k] || [0, 1]; m.t67[k] = [Math.max(0, s[0] | 0), st]; }
  applyTree67(m);
  if (m.isPlayer && typeof SPM9414 === 'object') SPM9414.flash.l = SPM9414.flash.r = G.time;   /* (the buttons flash as their frames change) */
}
function scrollWords95(t) { t = t | 0; if (!t) return 'no scroll yet'; return `+${scrPct99(t)}% to all your spells${t >= ULTGOLD68 ? ' · your ultimate' : ''}`; }
function scrollTable95() { return '<span class="sct95">' + [1, 2, 3, 4, 5].map(t => `<span class="b96" style="color:${TIER16[t].css}">${TIER16[t].name}</span> +${scrPct99(t)}%${t >= ULTGOLD68 ? ' ★' : ''}`).join(' · ') + '</span>'; }
function scrollCss95(p) { const t = p && p.bookT | 0; return t ? TIER16[t].css : null; }

/* ---------- the spell's words: which scroll brings each step; the tip's boosts as a percent ---------- */

/* ---------- the equipment page's slot words ---------- */

/* ---------- How to play ---------- */
//# sourceURL=game/6-spells/2170_v95_3_gear-and-scrolls.js

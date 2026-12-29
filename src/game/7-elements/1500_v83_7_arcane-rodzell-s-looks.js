/* ===== 1500_v83_7_arcane-rodzell-s-looks.js · 7 Elements ===== */ 'use strict';
/* ===== Arcane, step by step ===== */
const ARC837 = { fast: 1.25 };   /* Pierce: the orb flies 25% faster (95 → 119 m/s at level 1); its reach stays the same */
/* how much faster than its table a left click flies: Pierce's orb (an Echo's repeat too — it is the same click again) */
/* the left click's look — k */
const ARC844 = { k: 0.78, r: 0.32, pulse: 0.22 };
function boltSpd837(m, id) { return id === 'arcaneBolt' && m && m.load && m.load.basic === id && m.t67 && line67(m, 'l') && slotT67(m, 'l')[1] >= 3 ? ARC837.fast : 1; }

/* ---------- magic script: a few runes of the elder futhark, as strokes in a box 1 wide and 2 tall (x -0.5..0.5, y -1..1, up) ---------- */
const RUNES837 = [
  [[0, -1, 0, 1], [0, 0.3, 0.5, 0.8], [0, -0.2, 0.5, 0.3]],                                        /* ᚠ fehu */
  [[0, -1, 0, 1], [0, 1, 0.45, 0.55], [0.45, 0.55, 0, 0.1], [0, 0.1, 0.5, -1]],                    /* ᚱ raido */
  [[0, -1, 0, 1], [0, 0.25, -0.5, 1], [0, 0.25, 0.5, 1]],                                          /* ᛉ algiz */
  [[0, -1, 0, 1], [0, 1, -0.5, 0.4], [0, 1, 0.5, 0.4]],                                            /* ᛏ tiwaz */
  [[0, 1, 0.45, 0.35], [0.45, 0.35, -0.5, -1], [0, 1, -0.45, 0.35], [-0.45, 0.35, 0.5, -1]],        /* ᛟ othala */
  [[0.4, 1, -0.3, 0], [-0.3, 0, 0.4, -1]],                                                         /* ᚲ kaunan */
  [[-0.4, -1, -0.4, 1], [0.4, -1, 0.4, 1], [-0.4, 1, 0.4, 0.3], [0.4, 1, -0.4, 0.3]]               /* ᛗ mannaz */
];
/* a rune on a canvas (an icon): h half its height, centred on (x, y) */
function runeI837(c, x, y, h, i, col) {
  c.lineWidth = h * 0.3; c.strokeStyle = col; c.lineCap = 'round'; c.beginPath();
  for (const L of RUNES837[i % RUNES837.length]) { c.moveTo(x + L[0] * h, y - L[1] * h); c.lineTo(x + L[2] * h, y - L[3] * h); }
  c.stroke();
}


/* ---------- firing a left click: your weapon's orb pulses ("remove the circle showing when firing a shot, just) ---------- */
const SHOT844 = new WeakMap();
function shot844(p) { if (p && p.owner && !p.owner.isMon) pulse949(p.owner, p.el79 || null); }
function pulse949(m, el, big) {   /* (a cast left m's weapon: el its element — the weapon's own if none is named; big: a held charge let go) */
  if (!m || m.isMon) return; const b = big || 1;
  SHOT844.set(m, { t: G.time, el: el || sigEl89(m), big: b }); m.relTap949 = G.time + (b > 1 ? 0.3 : 0.16);
  if ((el || sigEl89(m)) === 'earth') gather48(m, b);   /* (Earth tears its stone out of the ground: 0640) */
}
function shotPulse844(m) {
  const S = SHOT844.get(m); if (!S || !m.tip) return;
  const k = (G.time - S.t) / (ARC844.pulse * (S.big > 1 ? 1.8 : 1)); if (!(k >= 0 && k < 1)) return;
  const sw = Math.sin(Math.PI * k), a = 1 - k, p = m.tip, c = SHOTC949[S.el] || SHOTC949.arcane, b = S.big > 1 ? 1.35 : 1;
  const W = WAVE18[S.el]; if (W) ring79(p.x, p.y, p.z, fr79(Math.sin(m.yaw), m.aimDy15 || 0, Math.cos(m.yaw)), (0.2 + 0.32 * Math.sqrt(k)) * b, W[1], 0.85 * a, !!W[2], sh18(W[0], S.t % 1));   /* (its element's mark, square to the aim: WAVE18) */
  sprite0(p.x, p.y, p.z, (0.26 + 0.22 * sw) * b, c[0], c[1], c[2], 0.55 * a); sprite0(p.x, p.y, p.z, (0.1 + 0.07 * sw) * b, c[3], c[4], c[5], 0.8 * a);   /* (it swells a little and fades) */
}
const SHOTC949 = { arcane: [0.62, 0.42, 1, 1, 0.96, 1], fire: [1, 0.5, 0.12, 1, 0.92, 0.7], frost: [0.5, 0.8, 1, 0.94, 1, 1], storm: [0.55, 0.72, 1, 1, 1, 0.9],
  nature: [0.48, 0.92, 0.36, 0.94, 1, 0.8], shadow: [0.58, 0.28, 0.95, 0.92, 0.8, 1], light: [1, 0.8, 0.38, 1, 0.98, 0.88], wind: [0.55, 1, 0.82, 0.94, 1, 0.98],
  water: [0.32, 0.68, 1, 0.9, 0.97, 1], earth: [0.95, 0.6, 0.24, 1, 0.9, 0.7] };
DRAWM66.push(shotPulse844);

/* (Collapse's written runes went with the old ultimate — the black hole) */
//# sourceURL=game/7-elements/1500_v83_7_arcane-rodzell-s-looks.js

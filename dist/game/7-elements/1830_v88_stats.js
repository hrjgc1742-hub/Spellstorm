/* ===== 1830_v88_stats.js · 7 Elements ===== */ 'use strict';
/* ===== What each element is good at; a tome beside yours; a better scroll taken as you pass ===== */
const EAX88 = [
  { k: 'dmg', n: 'Damage', d: 'M21 3v3L11 16l-3-3L18 3zM5 13l6 6-1.5 1.5-2-2-3 3-2-2 3-3-2-2z' },
  { k: 'sur', n: 'Survival', d: 'M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z' },
  { k: 'ctl', n: 'Control', d: 'M2 12a5 5 0 0 1 5-5h4v3H7a2 2 0 0 0 0 4h4v3H7a5 5 0 0 1-5-5zM22 12a5 5 0 0 1-5 5h-4v-3h4a2 2 0 0 0 0-4h-4V7h4a5 5 0 0 1 5 5zM8 10.5h8v3H8z' },
  { k: 'mob', n: 'Mobility', d: 'M3 5l7 7-7 7h3l7-7-7-7zM11 5l7 7-7 7h3l7-7-7-7z' },
  { k: 'rng', n: 'Range', d: 'M12 2a10 10 0 1 1-.01 0zM12 5a7 7 0 1 0 .01 0zM12 9a3 3 0 1 1-.01 0z' },
  { k: 'sum', n: 'Summons', d: 'M8 4a3 3 0 1 1 0 6 3 3 0 1 1 0-6zM2 19c0-4 3-6 6-6s6 2 6 6zM16 6a2.5 2.5 0 1 1 0 5 2.5 2.5 0 1 1 0-5zM14.5 19c0-1.6-.4-3.2-1.6-4.6.9-.6 2-.9 3.1-.9 3 0 5 1.8 5 5.5z' }
];
/* the marks (1-5). dmg and sur */
const ESTAT88 = {
  arcane: { dmg: 4, sur: 2, ctl: 1, mob: 2, rng: 5, sum: 1 }, fire: { dmg: 5, sur: 2, ctl: 1, mob: 2, rng: 2, sum: 1 },
  frost: { dmg: 3, sur: 4, ctl: 5, mob: 1, rng: 3, sum: 1 }, storm: { dmg: 5, sur: 3, ctl: 2, mob: 4, rng: 3, sum: 1 },
  nature: { dmg: 2, sur: 4, ctl: 1, mob: 2, rng: 3, sum: 5 }, shadow: { dmg: 3, sur: 2, ctl: 3, mob: 2, rng: 3, sum: 5 },
  light: { dmg: 4, sur: 3, ctl: 3, mob: 2, rng: 5, sum: 1 }, wind: { dmg: 2, sur: 3, ctl: 4, mob: 5, rng: 3, sum: 1 },
  water: { dmg: 3, sur: 3, ctl: 4, mob: 2, rng: 3, sum: 3 }, earth: { dmg: 3, sur: 5, ctl: 4, mob: 1, rng: 2, sum: 3 }
};
/* the census (tools/census88.mjs, 27 Nov) */
const ESTATM88 = {
  arcane: { dpm: 63.6, place: 14.7 }, fire: { dpm: 39.2, place: 13.2 }, frost: { dpm: 62.8, place: 10.4 }, storm: { dpm: 54.4, place: 20.2 }, nature: { dpm: 22.7, place: 11.6 },
  shadow: { dpm: 14.1, place: 18.1 }, light: { dpm: 126.6, place: 20.1 }, wind: { dpm: 49.5, place: 16.4 }, water: { dpm: 33.9, place: 15.2 }, earth: { dpm: 22.6, place: 15.3 }
};
function estatMeasure88(M) {   /* damage a minute and average placing → 1-5 by rank */
  if (!M) return;
  for (const [ax, key, hiGood] of [['dmg', 'dpm', true], ['sur', 'place', false]]) {
    const els = Object.keys(ESTAT88).filter(el => M[el] && Number.isFinite(M[el][key])); if (els.length < 5) continue;
    els.sort((a, b) => hiGood ? M[a][key] - M[b][key] : M[b][key] - M[a][key]);   /* (worst first) */
    els.forEach((el, i) => { ESTAT88[el][ax] = clamp(1 + Math.floor(i * 5 / els.length), 1, 5); });
  }
}
estatMeasure88(ESTATM88);

/* ---------- a tome beside yours (the prompt, drawPrompts) ---------- */
const EAXP88 = {};
function eaxPath88(k) { return typeof Path2D !== 'function' ? null : EAXP88[k] || (EAXP88[k] = new Path2D(EAX88.find(a => a.k === k).d)); }
function marks88(x, y, el, col, s) {   /* six marks in a row: an icon and five pips each */
  const S = ESTAT88[el]; let cx = x;
  for (const A of EAX88) {
    const P = eaxPath88(A.k); if (P) { hx.save(); hx.translate(cx, y - 7 * s); hx.scale(s * 14 / 24, s * 14 / 24); hx.fillStyle = '#cfc6ee'; hx.fill(P, 'evenodd'); hx.restore(); }
    for (let i = 0; i < 5; i++) { hx.beginPath(); hx.arc(cx + 20 * s + i * 7 * s, y, 2.4 * s, 0, TAU); hx.fillStyle = i < S[A.k] ? cssCol(col) : 'rgba(255,255,255,.16)'; hx.fill(); }
    cx += 58 * s;
  }
}
function tomeCard88(L, p) {
  const cy = HH * 0.7, s = 1, w = 58 * 6 + 70, h = 96, x0 = HW / 2 - w / 2, mine = bookOf38(p);
  rr(x0, cy - h / 2, w, h, 14); hx.fillStyle = 'rgba(10,6,30,0.7)'; hx.fill(); hx.strokeStyle = cssCol(ELEM[L.el].col, 0.7); hx.lineWidth = 1.5; hx.stroke();
  txt(keyTxt(`Press E — ${tomeName66(L)}`), HW / 2, cy - 28, 18, '#fff', 'center', 800);
  for (const [el, y] of [[L.el, cy + 2], [mine, cy + 28]]) { hx.beginPath(); hx.arc(x0 + 26, y, 7, 0, TAU); hx.fillStyle = cssCol(ELEM[el].col); hx.fill(); if (el === mine) txt('you', x0 + 26, y + 15, 10, '#b9b0dd', 'center', 600); marks88(x0 + 48, y, el, ELEM[el].col, s); }
}

/* ---------- a better scroll, taken as you pass (pickup; canTake) ---------- */
function scrollBetter88(m, L) { return !!m && L.kind === 'book' && (L.tier || 4) > (m.bookT | 0); }
//# sourceURL=game/7-elements/1830_v88_stats.js

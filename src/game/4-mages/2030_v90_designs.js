/* ===== 2030_v90_designs.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Tailor editor disabled (slimmed: retains only shared cloak cut helper used by 2040_v90_cloth.js) ===== */
const CUT90 = { full: { a: 2.98, cols: 14 }, half: { a: 2.55, cols: 12 }, quarter: { a: 2.2, cols: 11, back: true }, rect: { a: 1.5, cols: 8, back: true } };
function span97(q) { const C = CUT90[q.cut] || CUT90.half; return Math.min(2.98, C.a * (q.cols - 1) / (C.cols - 1)); }
function designOf90() { return null; }
function wornSet90() { return null; }
function desPiece90(slot, id, d) { return d; }
function dressD90(c) { return c; }
function tlShow27() { return nav57(''); }   /* character creation disabled */
function tlClose27() {}
function tlCards27() {}
//# sourceURL=game/4-mages/2030_v90_designs.js

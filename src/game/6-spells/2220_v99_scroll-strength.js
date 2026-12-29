/* ===== 2220_v99_scroll-strength.js · 6 Spell Engine ===== */ 'use strict';
/* ===== No phases: the scroll is how strong the whole kit is ===== */
const SCR99 = { step: 0.064 };
function scrS99(t) { return 1 + SCR99.step * clamp(t | 0, 0, 5); }
function scrPct99(t) { return Math.round((scrS99(t) - 1) * 100); }
function scrK99(m) { return m && !m.isMon && m.t67 ? scrS99(m.bookT) : 1; }   /* (over no scroll: the cards' numbers) */
/* the strength of a mage's button k ('l' · 'r' · 'x'): over no scroll (an ultimate's: over Gold's) */
function K99(m, k) {
  if (!m) return 1;
  if (m.isMon || !m.t67) return 1;
  const s = scrS99(m.bookT);
  return k === 'x' ? s / scrS99(ULTGOLD68) : s;
}
/* damage()'s step 3 for the parts of the kit that are not the click's own hit */
const SRC99 = new Set(['tailcut88', 'lsword88', 'fae88', 'wave88', 'wdrg88', 'qsand88', 'sink88', 'worm88', 'bud76', 'p6orbit', 'fskin28', 'drain76', 'aval78', 'tree99']);   /* (scaled at their source: boostK9411, lineNum76; tree99 avoids double scroll-scaling) */
const KEYP99 = { burn: 0.51, curse76: 0.58, ash78: 1 };   /* (aftershock now scales cleanly once in damage()) */
const KEY99 = { arcMiss27: 'arcane_L', arcEcho27: 'arcane_L', fskin28: 'fire_R', iceSpike87: 'frost_L', spk87: 'frost_L', fpool949: 'fire_Q', snow949: 'frost_Q', tree99: 'nature_L' };
function keySlot99(key) { const id = (RC89.byKey && RC89.byKey[key]) || KEY99[key]; if (!id) return null; const i = id.indexOf('_'); return { el: id.slice(0, i), k: { L: 'l', C: 'l', R: 'r', Q: 'x' }[id.slice(i + 1)] || 'l' }; }
/* the chill: its slow with the chiller's scroll (CHILL76 is a Red chill) */
function chillMul99(m) { return 1 - (1 - CHILL76) * (m.chillK99 || 1); }
//# sourceURL=game/6-spells/2220_v99_scroll-strength.js

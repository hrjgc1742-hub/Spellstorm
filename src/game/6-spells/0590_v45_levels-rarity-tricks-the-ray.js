/* ===== 0590_v45_levels-rarity-tricks-the-ray.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Levels, rarity tricks, the ray only on a Wand ===== */

/* ---------- levels ---------- */
LV_DMG[1] = LV_DMG[2] = 1; LV_CD[1] = LV_CD[2] = 1;   /* (levels no longer add damage — the LV45 table is gone) */
function upT45(m) { const s = ownerOf(m); return s && s.path66 ? 1 : Math.min(4, (s && s.bookT) || 1); }   /* (a path's tiers are its nodes; a Classic kit keeps its tricks, up to gold) */
/* which version of each button's spell runs: the violet trick is the right click's upgraded form */
function syncLv45(m) { if (!m || !m.lv) return; if (m.t67 && tree67(bookOf38(m))) { treeLv67(m); return; } m.lv.basic = 1; m.lv.combo = upT45(m) >= 3 ? 3 : 1; }   /* (a tree's phases are the old spells' levels) */
//# sourceURL=game/6-spells/0590_v45_levels-rarity-tricks-the-ray.js

/* ===== 0830_v67_the-upgrade-tree-v76-two.js · 6 Spell Engine ===== */ 'use strict';
/* ===== The upgrade tree → two buttons and the ultimate, paid with mastery points ===== */

const PHD67 = [1, 1, 1.1, 1.2];
const SLOT67 = ['l', 'r', 'x'], PK67 = ['l', 'r'], SLOTN67 = { l: 'Left click', r: 'Right click', x: 'Ultimate' }, PHN67 = ['', 'I', 'II', 'III'];
const TREE67 = {};   /* el: { l: [paths], r: [paths], x: [3 ultimates] } */
/* every path in every tree must be a real spell or ultimate */
function checkTrees74() { for (const el in TREE67) for (const k of SLOT67) for (const q of TREE67[el][k] || []) if (!SP[q.id] && !ULT66[q.id]) console.error(`tree ${el}.${k}: no spell or ultimate '${q.id}'`); SPELL_RECIPES = null; check89(); }   /* (then the 40 recipes are read again and checked: 1970) */
function addTree67(el, T) { TREE67[el] = T; }
function tree67(el) { return TREE67[el] || null; }
function newTree67() { return { l: [0, 1], r: [0, 1], x: [-1, 0] }; }   /* (each button on its default path, Phase I) */
/* [path, phase] of a button ('l' or 'r') */
function slotT67(m, k) { const t = m && m.t67; if (!tree67(bookOf38(m)) || !t) return [-1, 0]; return t[k]; }
/* the path a mage is on for a button ('l' or 'r'): the default (path 0) until it picks another */
function mode67(m, k) { const T = tree67(bookOf38(m)); if (!T || k === 'x') return null; const c = slotT67(m, k)[0]; return c >= 0 ? T[k][Math.min(c, T[k].length - 1)] : null; }
/* a button whose element has one line (its steps are tricks of the same spell, not the old spell's Lv 2 and 3) */
function line67(m, k) { const T = tree67(bookOf38(m)); return !!(T && T[k] && T[k].length === 1); }
const SpellPhase94 = {
  phase(m, k, id) { if (!m || !m.load || !m.t67 || !line67(m, k)) return 0; const M = mode67(m, k), want = k === 'l' ? m.load.basic : m.load.combo; if (!M || M.id !== id || want !== id) return 0; return clamp(slotT67(m, k)[1] | 0, 1, 3); },
  ultimate(m, el) { if (!m || bookOf38(m) !== el) return 0; const n = m.u68 && Array.isArray(m.u68.own) ? m.u68.own.length : (typeof ults68 === 'function' ? ults68(m).length : 0); return clamp(n | 0, 1, 3); },
  validate() {
    for (const el in TREE67) for (const k of ['l', 'r']) { const L = TREE67[el][k] || []; if (L.length !== 1) continue; const M = L[0]; if (!M.st || M.st.length !== 2 || !M.ph || M.ph.length !== 2 || !M.fx || !M.fx[2] || !M.fx[3]) throw new Error(`spell line ${el}.${k} must define Phase II and III consistently`); }
  }
};
/* what a button's boosts multiply */
function boostK9411(m, k) { return !m || m.isMon || !m.t67 ? 1 : K99(m, k); }   /* (the scroll's strength) */
/* the damage a phase and the boosts add (, step 3) */
function phK67(s, key) {
  let r = 1;
  if (shot27(s, key)) r = boostK9411(s, 'l');   /* (a Mana Shot takes no step factor, only its boosts: 2120) */
  else if (s.t67 && s.load) { if (key === s.load.basic) r = PHD67[slotT67(s, 'l')[1]] * boostK9411(s, 'l'); else if (key === s.load.combo) r = PHD67[slotT67(s, 'r')[1]] * boostK9411(s, 'r'); }
  if (!s || s.isMon || !s.load || key === s.load.basic || key === s.load.combo || SRC99.has(key) || window.__noCentral99) return r;
  const S = keySlot99(key); if (!S || S.el !== bookOf38(s)) return r;   /* (its element's other spells, with the scroll: 2220) */
  const p = KEYP99[key]; return r * Math.pow(K99(s, S.k), p === undefined ? 1 : p);
}
/* a mage's buttons from its element and tree */
/* a button's spell level: a classic path's Lv 2 and 3 forms are its phases */
function treeLv67(m) {
  const ML = mode67(m, 'l'), MR = mode67(m, 'r');
  m.lv.basic = line67(m, 'l') && !(ML && ML.lv) ? 1 : Math.max(1, slotT67(m, 'l')[1]);
  m.lv.combo = line67(m, 'r') && !(MR && MR.lv) ? 1 : Math.max(1, slotT67(m, 'r')[1]);
}
function applyTree67(m) {
  const el = bookOf38(m), T = tree67(el), B = BOOK38[el] || BOOK38.arcane, t = m.t67 || (m.t67 = newTree67());
  for (const k of PK67) if (T && t[k][0] >= T[k].length) t[k][0] = T[k].length - 1;   /* (another element with fewer modes: the nearest column) */
  const ML = mode67(m, 'l'), MR = mode67(m, 'r'), L = ML ? ML.id : B.l, R = MR ? MR.id : B.r;
  if (m.load && (m.load.basic !== L || m.load.combo !== R)) stopHolds38(m);
  m.load = { basic: L, combo: R }; m.path66 = 'tree';   /* (a held left click charges — no charms or streams) */
  if (m.lv) treeLv67(m);
  if (m.col) m.col.orb = ELEM[el].col;
  prefR38(m); equipWeapon11(m);
}
/* the upgrades a mage has, for the HUD and the end screen: phases out of four, and its boosts */
function upLine76(m) { const t = m && m.bookT | 0; return t ? `${TIER16[t].name} scroll · +${scrPct99(t)}%` : 'no scroll yet'; }   /* (the scroll's strength) */
function picksUsed67(m) { if (!m.t67) return 0; let n = 0; for (const k of PK67) n += Math.max(0, slotT67(m, k)[1] - 1); return n; }


/* ---------- the start of a match ---------- */
function treeMage67(m) {
  m.t67 = newTree67();
  m.bookT = 0; m.u68 = null; m.bubOff76 = 0;   /* (no scroll yet — a Green one is 1) */
  m.wpn = null; m.look66 = m.isPlayer ? WARD56.pw || 'staff' : look862(m);   /* (a look, no weapon to pick: you the form you picked; a rival what the player it plays held) */
  applyTree67(m);
}
function startTree67() {
  for (const m of G.mages) if (!m.isMon && m.load) treeMage67(m);
  for (const m of G.mages) if (!m.isMon && m.load && m.t67) scrollTree95(m);   /* (no scroll: Step I, no boosts, 2170) */
}
/* every frame: the ultimates (no mastery over time, no points to spend, no cards — every spell is whole from the start) */
function tickPicks67(dt) { tickUlt68(dt); }

/* ---------- the HUD ---------- */
/* (the pips under the buttons and the line left of Blink are gone — a button's border shows its upgrade) */

/* ---------- Element Tomes (a fallen mage drops its own): another element, the same tree ---------- */
function spawnTome66(el, x, z, y) { const L = spawnLoot('tome', x, z, y); L.el = el; return L; }
function learnTome66(m, el) {
  if (bookOf38(m) === el) return false;
  m.book = el; applyTree67(m);
  if (m.isPlayer) G.offers = G.offers.filter(o => o.kind !== 'tree');   /* (cards still showing the old element's modes are dealt again) */
  for (const k in m.cd) m.cd[k] = Math.max(m.cd[k], 0.6);
  const col = ELEM[el].col;
  if (m.dist < 90 || m.isPlayer) { burst(m.pos.x, m.pos.y + 1.3, m.pos.z, col, 30, 5, 0.8, 0.24, -3); flash(m.pos.x, m.pos.y + 1.4, m.pos.z, 6, col, 1.2); }
  if (m.isPlayer) { sfx('spellPage'); banner(`${ELEM[el].name}`, '', col); }
  return true;
}
function tomeName66(L) { return `Element Tome · ${ELEM[L.el].name}`; }
//# sourceURL=game/6-spells/0830_v67_the-upgrade-tree-v76-two.js

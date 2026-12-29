/* ===== 0550_v38_spell-scrolls-and-found-weapons.js · 6 Spell Engine ===== */ 'use strict';
/* ===== v38 → Spell scrolls and found weapons ===== */

/* ---------- the books: one left click (damage) and one right click (support) per element ---------- */
const BOOK38 = {   /* (each element's tree defaults sets these from the trees again once they exist) */
  arcane: { l: 'arcaneBolt', r: 'p6echo' }, fire: { l: 'fireBolt', r: 'p6orbit' }, frost: { l: 'iceShard', r: 'p6frost' },
  storm: { l: 'spark', r: 'overcharge' }, nature: { l: 'thornDart', r: 'regrowth' }, shadow: { l: 'shadowBolt', r: 'p6dorb' },
  light: { l: 'lightBolt', r: 'holyShield' }, wind: { l: 'windBlade', r: 'tailwind' }, water: { l: 'waterJet', r: 'healingRain' },
  earth: { l: 'stoneBullet', r: 'stoneWall' }
};
BASICS.length = 0; COMBOS.length = 0;
for (const el of EL11) { BASICS.push(BOOK38[el].l); COMBOS.push(BOOK38[el].r); }
function bookLoad38(el) { const B = BOOK38[el] || BOOK38.arcane; return { basic: B.l, combo: B.r }; }
function bookOf38(m) { if (!m) return 'arcane'; if (m.book) return m.book; const s = m.load && SP[m.load.basic]; return (s && s.el) || 'arcane'; }
function tierOf39(m) { return (m && m.bookT) || 1; }
function isStart38(m, el, t) { return (t || 1) === 1 && el === ((m && m.book0) || 'arcane'); }   /* the green scroll it started with (it never drops) */
function startEl38() { const el = G.opts.startEl; return ON14.includes(el) ? el : 'fire'; }   /* the element picked in Magic Learning (remembered) */

const WCOL38 = [1, 0.84, 0.5];

/* (what a mage holds and how it moves: anim38 and the pose sets) */

/* ---------- a bot's range for its spell; dropping a hold ---------- */
function prefR38(b) { if (!b.ai) return; const r = SP[b.load.basic].range; b.ai.prefR = r < 6 ? rnd(2.4, 3.4) : r < 10 ? rnd(4.5, 7) : r < 13 ? rnd(6, 9.5) : r < 50 ? rnd(11, 22) : rnd(14, 28); }
function stopHolds38(m) {
  if (m.isPlayer && G.hold) cancelHold(m);
  m.chg = 0; m.hold15 = null; if (m.ai) m.ai.chg = null;
}
function cap38(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

/* ---------- scrolls and tomes lying in the world ---------- */
function fling38(L) { const a = rnd(0, TAU), v = rnd(1.6, 3); L.vx = Math.cos(a) * v; L.vz = Math.sin(a) * v; L.vy = rnd(4, 6); L.fall = true; L.delay = 0.6; }
function spawnBook38(el, x, z, y, fling, t) { const L = spawnLoot('book', x, z, y); L.el = el; L.tier = t || 1; if (fling) fling38(L); return L; }
function lootColor(L) { return L.kind === 'item' ? ITEM25[L.ik].col : L.kind === 'tome' ? ELEM[L.el].col : TIER16[L.tier || 1].col; }   /* (a scroll or gear: its rarity) */
/* you take a scroll or a tome with E (leaves them to you); a bot takes the scrolls it wants by walking over them */
function wants38(b, L) {
  if (!b.ai) return false;
  if (L.kind === 'book') return (L.tier || 4) > (b.bookT | 0);   /* a rarer scroll (the ultimate's key) */
  return false;   /* (element tomes are for the player) */
}

function scatterLoot() { G.loot = []; spawnChests16(); placeScrolls70(); }   /* chests, and Gold and Red scrolls at some landmarks */
/* a fallen mage drops its gear, its scroll and its Element Tome (yours to take with E) */
function dropLoot(m) {
  dropGear16(m); if (m && m.belt25) dropBelt25(m); if (!m || m.isMon || !m.load) return;
  if ((m.bookT | 0) >= 1) spawnScroll70(m.bookT, m.pos.x, m.pos.z, m.pos.y + 1.2, true);
  fling38(spawnTome66(bookOf38(m), m.pos.x, m.pos.z, m.pos.y + 1.2));
}

/* ---------- chests: armour goes on by itself (no scroll to choose — a chest is gear) ---------- */
/* (the upgrade cards, their keys 1 · 2 · 3 and G.offers' every-frame upkeep are gone — every spell is whole from the…) */

/* ---------- E: take what you stand by (an Element Tome) ---------- */
function nearItem38(p) {
  let best = null, bd = 2.7;
  for (const L of G.loot) { if (!L.alive || L.delay > 0 || (L.kind !== 'tome' && L.kind !== 'book' && !swap25(p, L))) continue;   /* (an item for a full belt, gear with another perk: 0395) */ const d = hyp(L.x - p.pos.x, L.z - p.pos.z); if (d < bd && Math.abs(L.y - p.pos.y) < 2.8) { bd = d; best = L; } }
  return best;
}
function use38(p) {
  const L = G.near38; if (!L) return;
  if (L.kind === 'item' || L.kind === 'gear') { doSwap25(p, L); return; }
  if (L.kind === 'book') { if ((L.tier || 4) <= (p.bookT | 0)) sfx('denied'); else collect(p, L); return; }   /* v70 */
  if (L.el === bookOf38(p)) { sfx('denied'); return; }
  collect(p, L);
}
function playerUse38(p, press) {
  G.near38 = p.state === 'alive' ? nearItem38(p) : null;
  if (press && p.state === 'alive') use38(p);
  forgeUse25(p, press && !G.near38);   /* by the smithy's anvil: E mends your gear (0395) */
  const L = G.near38; if (L && L.alive && L.kind === 'book' && p.state === 'alive' && scrollBetter88(p, L) && !(L.delay > 0)) collect(p, L);   /* (a better scroll is taken as you come near it: no E) */
}


/* ---------- bots: a favourite element and weapon; go for books and weapons like any loot ---------- */
function botPrefs38(b) { if (!b.ai) return; b.ai.favEl = b.ai.prof862 ? pickEl862(b.ai.prof862, b.ai.sig862) : pick(ON14); evoDraft89(b); }   /* (signature rival keeps profile bias; others spread across all 10 elements) */
/* a bot still on its starting scroll or without a weapon looks further for them (and for chests) early on */


/* ---------- a match starts: you with the element you picked, each rival with its favourite; nobody has a weapon ---------- */
function randomLoad() { return bookLoad38('fire'); }
function startBooks38() { for (const m of G.mages) if (!m.isMon && m.load) bookMage38(m); }
function bookMage38(m) {   /* one mage's element: yours as picked, a rival's favourite */
  botPrefs38(m);
  const el = m.isPlayer ? startEl38() : (m.ai && ON14.includes(m.ai.favEl) ? m.ai.favEl : 'fire');
  m.book = m.book0 = el; m.bookT = 1; m.wpn = null; m.load = bookLoad38(el); if (m.col) m.col.orb = ELEM[el].col;
  prefR38(m); equipWeapon11(m);
}


/* ---------- looks: scrolls, tomes and weapons lying about are drawn by drawLoot56 with a thin rim in their colour ---------- */

/* ---------- HUD: the prompt, the chest's cards, your book and weapon, the Tab panel ---------- */
function panel38(a, b, col) {
  a = keyTxt(a); b = keyTxt(b);   /* the keys you chose */
  const cy = HH * 0.7, w = Math.max(tw(a, 19, 800), b ? tw(b, 13, 600) : 0) + 50, h = b ? 62 : 42;
  hudTile(HW / 2 - w / 2, cy - h / 2, w, h, 6); hudEdge(HW / 2 - w / 2, cy - h / 2, w, h, 6);
  if (col) { rr(HW / 2 - w / 2, cy - h / 2, w, h, 6); hx.strokeStyle = cssCol(col, 0.6); hx.lineWidth = 1.2; hx.stroke(); }
  txt(a, HW / 2, b ? cy - 10 : cy, 19, '#fff', 'center', 800); if (b) txt(b, HW / 2, cy + 15, 13, '#d7cff7', 'center', 600);
}

/* (Tab opens the equipment page) */
//# sourceURL=game/6-spells/0550_v38_spell-scrolls-and-found-weapons.js

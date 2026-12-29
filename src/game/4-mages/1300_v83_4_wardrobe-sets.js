/* ===== 1300_v83_4_wardrobe-sets.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Wardrobe sets: whole outfits from real dress ===== */
const SETS84 = {}, SETL84 = [];
function set84(id, S) {
  if (id !== 'archmage') return null;   /* solo basic model mode: keep only the single clean base mage */
  S.id = id; if (!PAL56[S.el]) S.el = 'arcane'; SETS84[id] = S; if (!SETL84.includes(id)) SETL84.push(id);
  const R = S.robe;
  if (R && R.skirt) {   /* a new outfit kind: its skirt's outline, sleeves, stride and folds, and a moving skirt */
    const k = 'set_' + id; SKIRT58[k] = R.skirt; KIND58[k] = { sl: R.sl || 'bell', leg: R.leg === undefined ? 0.36 : R.leg, fold: R.fold === undefined ? 0.8 : R.fold, open: R.open };
    if (R.cloth !== false) CL65.kinds[k] = 1; R.kind = k;
  }
  if (S.cloak && S.cloak.pcs) CAPE74['set_' + id] = S.cloak;
  return S;
}
/* ---------- a piece of a set: solo basic model uses tier 2 ('robe', clean classic silhouette) ---------- */
const LOOK866 = 2;
const SDES84 = new Map();
function setDes84(slot, id, dye) {   /* (dye: an element to dye it in — a rival's own; else the set's) */
  const S = SETS84[id] || SETS84.archmage, el = dye && PAL56[dye] ? dye : S.el, t = LOOK866;
  const base = DES56[`${slot}:${el}:${t}`], keep = el !== S.el && slot === 'robe' ? { el: S.el } : null;   /* (a dyed robe keeps its set's own emblem: the same shape in every dye, measured once: 2010) */
  if (S.ladder && !keep) return base;
  const key = `${S.id}:${slot}:${t}` + (el !== S.el ? ':' + el : ''); let d = SDES84.get(key);
  if (!d) {
    const style = slot === 'robe' ? (S.robe && S.robe.kind) || base.style : slot === 'cloak' ? (S.cloak && S.cloak.pcs ? 'set_' + id : (S.cloak && S.cloak.kind) || base.style)
      : slot === 'hat' ? S.hatStyle || 'set' : 'set_' + id;
    d = S.ladder ? Object.assign({}, base, { id: base.id + ':' + el }, keep) : Object.assign({}, base, { id: 'set:' + key, set: id, style, name: (S.names && S.names[slot]) || base.name }, S.metal ? { gold: S.metal } : null, keep);
    SDES84.set(key, d);
  }
  return desPiece90(slot, id, d);   /* (one of your designs: its own colours, 2030) */
}
/* the metal the tiers' automatic trims turn to */
function gold84(d) { return (d && d.gold) || GOLD74; }
/* what you wear: the set you picked, in its own colours (a click wears it — no trying on first) */
function curSet84() { return 'archmage'; }   /* solo basic model */
/* dress a look (c) in a set: every piece in the set's one look (no tiers) */
function dressSet84(c, id, dye) {
  for (const s of SLOTS56) {
    const d = setDes84(s, id, dye); if (!d) continue;
    if (s === 'robe') { const k = robeCols56(d); c.robe = k.robe; c.trim = k.trim; c.inner = k.inner; c.mantle = k.mantle; c.robeD = d; }
    else if (s === 'hat') { c.hat = d.cloth; c.hatD = d; } else if (s === 'cloak') { c.cape = d.cloth; c.capeD = d; }
    else if (s === 'shoes') c.shoeD = d; else c.wpnD = d;
  }
  return dressD90(c);   /* (a design: its own look, 2030) */
}
/* ---------- the hooks: what the builders ask (hat56, shoe58, staff74, arm58, body58, skirtSpec65, capeLookOf74) ---------- */
function setHat84(H, d, rt) { const S = d && d.set && SETS84[d.set]; if (!S || !S.hat) return false; S.hat(H, d, rt); return true; }
function setShoes84(L, d, rt, c) { const S = d && d.set && SETS84[d.set]; if (!S || !S.shoes) return false; S.shoes(L, d, rt, c); return true; }
function setStaff84(b, d, ec) { const S = d && d.set && SETS84[d.set]; if (!S || !S.staff) return false; S.staff(b, d, ec); return true; }
function setArmOf84(c) { const d = c && c.robeD, S = d && d.set && SETS84[d.set]; return S && S.robe && S.robe.arm ? S : null; }   /* the set whose own sleeve this outfit wears, or null */
function setArm84(A, c) { const S = setArmOf84(c); if (!S) return false; S.robe.arm(A, c, c.robeD); return true; }
/* the set's own parts on the body: what hangs below the waist stays when a moving skirt replaces the stiff one (cut65) */
function setRobe84(B, c) {
  c.keep84 = null; if (c.style99) return;   /* (104 stylized characters already have tailored outfits — skip legacy set attachments & floating relic chains) */
  const d = c.robeD, S = d && d.set && SETS84[d.set];
  const k0 = B.n;
  if (S && S.robe && S.robe.x) S.robe.x(B, c, d);
  if (c.relicT && S && S.relic) S.relic(B, c, d); else if (c.relicT && !S) relicLadder84(B, c);
  if (B.n > k0) c.keep84 = [k0, B.n];
}
/* flat colour on the skirt (the stiff one: body58's colours; the moving one: skirtSpec65's paint) */
function paintCol84(p, c) { const v = p.col; return typeof v === 'function' ? v(c, c.robeD) : v === 'trim' ? c.trim : v === 'inner' ? (c.inner || c.trim) : v === 'mantle' ? (c.mantle || scl(c.robe, 0.68)) : v === 'dark' ? scl(c.robe, 0.55) : v; }
function paint84(c) {
  const d = c.robeD, S = d && d.set && SETS84[d.set], P = S && S.robe && S.robe.paint; if (!P || !P.length) return null;
  return (y, a) => {
    let off = a - FRONT58; off -= Math.round(off / TAU) * TAU;
    for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; let o = off - (p.a || 0); o -= Math.round(o / TAU) * TAU; if (Math.abs(o) <= p.w && y >= p.y0 && y <= p.y1) return paintCol84(p, c); }
    return null;
  };
}
function paintPats84(c, add) {
  const d = c.robeD, S = d && d.set && SETS84[d.set], P = S && S.robe && S.robe.paint; if (!P) return;
  for (const p of P) add(FRONT58 + (p.a || 0) - p.w, FRONT58 + (p.a || 0) + p.w, p.y0, p.y1, paintCol84(p, c), p.e || 0);
}
/* a set's own cloak lining (def.cloak.lining(d) -> colour, or null for the tier's): the Onmyoji's red */
function setLining84(D, L) { const S = D && D.set && SETS84[D.set], f = S && S.cloak && S.cloak.lining, v = f && f(D); if (v) L.lining = v; return L; }
function setCapeCol84(D) { const S = D && D.set && SETS84[D.set]; return S && S.cloak && S.cloak.col ? S.cloak.col : null; }
/* the Archmage's Artifact piece (the ladder has no set module): a jewel on a chain at the chest, gold from tier V */
function relicLadder84(B, c) {
  const d = c.robeD, t = d ? d.tier : 0, M = t >= 5 ? GOLD74 : (d ? d.pal.metal : [0.7, 0.66, 0.6]);
  const ch = []; for (let i = 0; i <= 10; i++) { const a = Math.PI * (0.15 + 0.7 * i / 10); ch.push([Math.cos(a) * 0.17, 1.33 - Math.sin(a) * 0.17, 0.205 - 0.03 * Math.sin(a), 0.006]); }
  B.tube(ch, M, { seg: 4 }); B.push().t(0, 1.14, 0.235).sphere(0.03 + 0.002 * t, c.orb, { e: 0.8, lat: 3, lon: 6 }).pop();
}
/* ---------- rivals: a set each (from their number, or the set of the player a rival plays), in its own colours ---------- */
/* at the match's start their look is set */
function botDress56() {
  for (const m of G.mages) {
    if (m.isPlayer || m.isMon || !m.col) continue;
    const sid = m.col.style99 && STYLES99[m.col.style99] ? m.col.style99 : STYLE_IDS99[(m.id || 0) % STYLE_IDS99.length];
    dressSet84(m.col, 'archmage', m.book0 || m.book);
    applyStyle99(m.col, sid);   /* keep the 5 clean curated stylized character designs on all rivals */
    m.dress84 = true;
  }
}
function dress84(m) {
  m.dress84 = false; if (!m.mesh) return;
  const all = buildMageMeshes(m.col); for (const k of ['body', 'head', 'arm', 'leg', 'shin', 'bodyC', 'headC']) { freeMesh(m.mesh[k]); m.mesh[k] = all[k]; } freeMesh(all.staff);
  m.wpnObj = null; equipWeapon11(m); off65(m);
}
/* ---------- a set complete: all four found pieces on (hat, cloak, shoes, the Artifact) — a burst in the element ---------- */
function full84(m) { const g = m.gear16 || {}; return g.hat > 0 && g.cape > 0 && g.boots > 0 && g.relic > 0; }
function flourish84(m) {
  if (!m || !m.pos || !(m.isPlayer || m.dist < 60)) return;
  const col = ELEM[m.book || 'arcane'] ? ELEM[m.book || 'arcane'].col : [1, 1, 1];
  burst(m.pos.x, m.pos.y + 1.1, m.pos.z, col, 26, 4.5, 0.7, 0.14); burst(m.pos.x, m.pos.y + 1.7, m.pos.z, [1, 0.95, 0.8], 12, 2.5, 0.5, 0.1);
}

/* ---------- the Wardrobe's pane (v84.6, the Academy's right side): the twenty sets ---------- */
const CARDS865 = { map: new Map(), max: 24, want: new Set() };
function cardKey865(id) { return id; }
/* a set as the Academy's mage wears it (demoStep17: a hat, a cloak and boots of tier III's band, the Artifact's piece) */
function cardLook865(id) {
  const S = SETS84[id] || SETS84.archmage, c = dressSet84(mageColors(0, true), id); c.hatT = 3; c.bootT = 3; c.relicT = 1; c.orb = ELEM[S.el].col;   /* (the crystal in the set's own colour: see above) */
  return { col: c, gear16: { cape: 3, hat: 3, boots: 3, relic: 1 }, wpn: null };   /* (no weapon on a card) */
}
/* the picture of a set (kept) — null until drawn */
function cardGet865(key) { const C = CARDS865.map, v = C.get(key); if (v) { C.delete(key); C.set(key, v); } return v || null; }
function cardDraw865(id) {
  const key = cardKey865(id); let cv = cardGet865(key); if (cv) return cv;
  const p = cardLook865(id); p.mesh = buildMageMeshes(p.col);
  cv = document.createElement('canvas'); cv.width = 120; cv.height = 168;
  try { doll58(cv.getContext('2d'), p, cv.width, cv.height); } finally { for (const n in p.mesh) if (p.mesh[n]) freeMesh(p.mesh[n]); }
  const C = CARDS865.map; C.set(key, cv); while (C.size > CARDS865.max) C.delete(C.keys().next().value);
  return cv;
}
function setPic84(cv, id) {   /* (a card's canvas shows the set's picture) */
  const src = cardDraw865(id), k = cv.getContext('2d'); k.clearRect(0, 0, cv.width, cv.height); k.drawImage(src, 0, 0, cv.width, cv.height); cv.dataset.drawn = 1;
}
/* each card shows its picture: at once when it is kept, else drawn in the frame's spare time — the cards in view first */
function wardSets84() {
  const g = $('wardGrid'); if (!g) return;
  if (!g.children.length) g.innerHTML = SETL84.map(id => `<button class="ui-card wsc" role="listitem" data-set="${id}" aria-label="${esc(SETS84[id].name)}"><canvas width="120" height="168"></canvas></button>`).join('');
  tlCards27(g);   /* (your designs, at the top: their pictures first) */
  const gr = g.getBoundingClientRect(), cards = [...g.querySelectorAll('.wsc')], seen = b => { const r = b.getBoundingClientRect(); return r.bottom > gr.top && r.top < gr.bottom; };
  cards.sort((a, b) => (seen(a) ? 0 : 1) - (seen(b) ? 0 : 1));
  for (const b of cards) {
    const cv = b.querySelector('canvas'), id = b.dataset.set, key = cardKey865(id);
    if (cv.dataset.k === key) continue;
    if (cardGet865(key)) { setPic84(cv, id); cv.dataset.k = key; continue; }
    if (CARDS865.want.has(b)) continue; CARDS865.want.add(b);
    job83(() => { CARDS865.want.delete(b); if (!cv.isConnected || !WARD56.open) return; const k2 = cardKey865(id); if (cv.dataset.k === k2) return; setPic84(cv, id); cv.dataset.k = k2; });
  }
  wardMarks84();
}
function wardMarks84() {   /* the costume you wear: a gold ring (no dot — nothing grows) */
  const worn = curSet84(), g = $('wardGrid'); if (!g) return;
  for (const b of g.querySelectorAll('.wsc')) { const on = b.dataset.set === worn; b.classList.toggle('eq', on); b.setAttribute('aria-current', on ? 'true' : 'false'); }
  for (const b of g.querySelectorAll('.tld')) { const on = b.dataset.d === WARD56.set; b.classList.toggle('eq', on); b.setAttribute('aria-current', on ? 'true' : 'false'); }   /* (your designs) */
}
/* a click on a set (or on one of your designs) wears it: your mage in the middle changes, and that is all */
function wardPick84(id) {
  const tl = wornSet90(id); if (!tl && !SETS84[id]) return;
  const was = tl ? WARD56.set : curSet84(); WARD56.set = id; save56(); wardMarks84();   /* (the icons of what you hold are the same for every set) */
  if (was !== id) { restyle56(); sfx('pick'); use862('wardrobe'); }   /* (a set worn, for the parts of the game you use) */
}
function setTip84(id) { if (typeof id === 'string' && id.startsWith('tl_')) { const D = designOf90(id.slice(3)); return D ? `<b>${esc(D.p.name)}</b>Your design: ✎ opens it in the Tailor` : ''; } const S = SETS84[id]; return S ? `<b>${esc(S.name)}</b>${esc(S.ref || '')}` : ''; }
/* the Archmage: the ladder of looks the Wardrobe always had (its tier picks the shape: LADDER74) */
set84('archmage', { el: 'arcane', name: 'Archmage', ladder: true, ref: 'A scholar mage from tunic to regalia: habit, houppelande, academic gown, Gandalf the Grey to the White',
  names: { relic: 'Chain Jewel' } });
//# sourceURL=game/4-mages/1300_v83_4_wardrobe-sets.js

/* ===== 1640_v85_5_garments.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Garments as blueprints (Rodzell's three stages, stage 2: the modular wardrobe) ===== */
const LAYER855 = ['body', 'legs', 'robe', 'over', 'cloak', 'head', 'hand'];
const GARB855 = new Map();
function garb855(id, g) { g.id = id; GARB855.set(id, g); return g; }
/* the robes: one per kind of dress (its skirt, sleeves and stride are its fit) */
function robes855() {
  for (const k of Object.keys(SKIRT58)) {
    const S = SKIRT58[k], K = KIND58[k] || {}, P = S.concat(TORSO58), hem = P[0][1], set = k.startsWith('set_') ? k.slice(4) : null, R = y => R58(P, y) * BODYK74;
    garb855('Robe_' + k, {
      kind: 'robe', layer: 2, set, label: set ? (SETS84[set] && SETS84[set].names && SETS84[set].names.robe) || set : (LADDER74.robe.find(q => q[0] === k) || [k, k])[1],
      rig: 'mage16', bones: ['body', 'armL', 'armR', 'foreL', 'foreR', 'skirtF', 'skirtL', 'skirtB', 'skirtR'],
      skin: 'torso on the body; below the belt between two of the skirt\'s four panels; the sleeve across the elbow',
      covers: ['torso', 'upperArms', 'forearms'].concat(hem < 0.75 ? ['hips'] : [], hem < 0.45 ? ['thighs'] : [], hem < 0.1 ? ['shins'] : []),
      fit: { hem: +hem.toFixed(2), open: K.open || 0, sleeve: K.sl || 'bell', stride: K.leg === undefined ? 0.36 : K.leg, waist: +R(0.84).toFixed(3), hip: +R(0.7).toFixed(3), hemR: +R(hem).toFixed(3) },
      proxies: ['outline (an ellipse every cm: BODY855)', 'skirt panels', 'leg capsules'],
      cloth: { near: CL65.kinds[k] ? 'moving skirt (v65): Verlet, leg capsules' : 'none (stiff)', far: 'stiff, its four panels pushed by the legs' },
      materials: set ? 'the set\'s own colours (v83.5)' : 'the element\'s dyes (v74)'
    });
  }
}
/* the cloaks: Verlet cloth pinned round the shoulders */
function cloaks855() {
  for (const k of Object.keys(CAPE74)) {
    const C = CAPE74[k], n = C.pcs.reduce((s, p) => s + p.n * p.m, 0);
    garb855('Cloak_' + k, {
      kind: 'cloak', layer: 4, set: k.startsWith('set_') ? k.slice(4) : null, rig: 'mage16', bones: ['body (pins)'], skin: 'none: simulated',
      covers: ['back'].concat(C.pcs.some(p => p.a1 - p.a0 > 4) ? ['shoulders', 'sides'] : [], k === 'mantle' ? ['chest'] : []),
      fit: { length: C.l, flare: C.fl, pieces: C.pcs.length, hood: !!C.hood },
      proxies: ['outline', 'arms (capsules)', 'legs (capsules, v85.5)', 'staff (capsule, v85.5)', 'ground'],
      cloth: { points: n, iterations: '4 near, 2 past 30 m (v85.5)', where: 'seen mages who wear one, within 90 m (DETAIL83)' },
      rules: C.hood ? ['its hood rests on the back'] : []
    });
  }
}
/* hats, shoes, weapons */
function others855() {
  const hats = ['hood', 'beret', 'pointed', 'traveler', 'circlet', 'crown', 'set'];
  for (const h of hats) garb855('Hat_' + h, { kind: 'hat', layer: 5, rig: 'mage16', bones: ['head'], skin: 'rigid on the head', covers: h === 'hood' ? ['crown', 'face'] : h === 'circlet' || h === 'crown' ? ['brow'] : ['crown', 'face'],
    fit: {}, proxies: ['head (sphere)'], cloth: { near: 'none' }, rules: h === 'hood' ? ['replaces the hood resting on a robe\'s back (v59)', 'shades the face it hides (v90)'] : ['shades the face it hides (v90)'] });
  for (const s of ['wraps', 'sandals', 'slippers', 'boots', 'riding', 'fur', 'set']) garb855('Shoes_' + s, { kind: 'shoes', layer: 1, rig: 'mage16', bones: ['shinL', 'shinR'], skin: 'rigid on the shin', covers: s === 'riding' || s === 'boots' || s === 'fur' ? ['feet', 'shins'] : ['feet'],
    fit: { width: s === 'sandals' || s === 'wraps' ? 0 : 0.012 }, proxies: ['foot (sphere): pushes the skirt'], cloth: { near: 'none' } });
  for (const w of ['staff', 'wand', 'orb']) garb855(WPN855[w].name, { kind: 'weapon', layer: 6, rig: 'mage16', bones: [w === 'wand' ? 'foreR' : 'staff'], skin: w === 'orb' ? 'floats on its own: circles you, before you when you attack (a spring)' : 'rigid in the hand',
    covers: [], fit: { grip: w === 'staff' ? 'right hand; two hands for a release, a right click, an ultimate, a block' : w === 'wand' ? 'right hand, along the forearm' : 'over the right palm; both hands in a charge' },
    proxies: [w === 'orb' ? 'sphere (its own size)' : 'its axis and its head\'s shape'], cloth: { near: 'none' }, moves: WPN855[w] });
}
robes855(); cloaks855(); others855();
/* what a mage wears: its garments by layer */
function worn855(c, wpn) {
  const L = [], k = kind58(c || {});
  L.push(GARB855.get('Robe_' + k));
  if (c && c.hatT) L.push(GARB855.get('Hat_' + (c.hatD && GARB855.has('Hat_' + c.hatD.style) ? c.hatD.style : c.hatD && c.hatD.set ? 'set' : 'pointed')));
  if (c && (c.bootT || c.shoeD)) L.push(GARB855.get('Shoes_' + (c.shoeD && GARB855.has('Shoes_' + c.shoeD.style) ? c.shoeD.style : c.shoeD && c.shoeD.set ? 'set' : 'boots')));
  if (c && c.capeD) L.push(GARB855.get('Cloak_' + capeStyle74(c)));
  if (wpn && WPN855[wpn]) L.push(GARB855.get(WPN855[wpn].name));
  return L.filter(Boolean).sort((a, b) => a.layer - b.layer);
}
/* the checks: what the worn garments do together */
function fitCheck855(c, wpn, sleeveR) {
  const out = [], W = worn855(c, wpn), has = k => W.some(g => g.kind === k), robe = W.find(g => g.kind === 'robe'), cloak = W.find(g => g.kind === 'cloak');
  const hood = !!(c && c.hatT && c.hatD && (c.hatD.style === 'hood' || (c.hatD.set && SETS84[c.hatD.set] && SETS84[c.hatD.set].hatStyle === 'hood')));
  if (!robe) out.push({ e: 1, t: 'no robe for kind ' + kind58(c || {}) });
  if (hood && cloak && cloak.fit.hood) out.push({ e: 0, t: 'the cloak\'s hood rests on the back under the hood worn up' });
  if (robe && robe.fit.open && cloak && cloak.covers.includes('chest')) out.push({ e: 0, t: 'a closed mantle over an open coat: the coat\'s front shows only below it' });
  if (sleeveR > 0.125) out.push({ e: 0, t: 'a sleeve ' + Math.round(sleeveR * 100) + ' cm wide hangs against the body (the arm is not flung out to clear it)' });
  /* gliding staff wing pin now offsets clear of the right-hand shaft (1010, 0320) */
  if (!has('robe') || W.some(g => !g.rig || g.rig !== 'mage16')) out.push({ e: 1, t: 'a garment for another rig' });
  return out;
}
/* each mage's outfit is checked when it is built (buildMageMeshes) — the F7 view shows it */
//# sourceURL=game/4-mages/1640_v85_5_garments.js

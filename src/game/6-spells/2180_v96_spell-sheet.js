/* ===== 2180_v96_spell-sheet.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Spells whole from the start; one stat sheet a spell, its numbers the game's ===== */

/* ---------- whole kits: every match starts at the full kit; a scroll is a boost (and the ultimate) ---------- */
PHD67[2] = PHD67[3] = 1;

/* ---------- the balance card's numbers ---------- */
const HIT96 = { frost: 20, water: 20, wind: 23, light: 14 };   /* a tap's hit, full kit, no gear */
const WAS96 = { frost: 15.6, water: 15.925, wind: 25.692, light: 15.667 };   /* (what it was without the old step factor: tests/num96.mjs) */
for (const el in HIT96) BAL79[el] *= HIT96[el] / WAS96[el];

/* ---------- (Spell Break, Arcane's passive: 2120) ---------- */

/* ---------- the sheets: {word} a key word (its colour), ^WORD the element, #n a number (NUM96), #n(b) a number and its share of ---------- */
const LIVE96 = {
  ward: (p) => fmt96(WARD9411.base * Math.pow(WARD9411.ph, 2) * (p ? boostK9411(p, 'r') : 1)),
  wardx: () => fmt96(WARD9411.base * Math.pow(WARD9411.ph, 2)),
  /* (black ice and its spike are read from the Icicle's own table: the test's dummy can't set them off) */
  slip: (p) => fmt96(ICE87.ice.dmg * gearK96(p, 1, 0)),
  spike: (p) => fmt96(ICE87.spk.dmg * gearK96(p, 1, 0))
};
const SHEET96 = {
  arcane: {
    l: { n: 'Arcane Bolt', d: 'Tap: shoots a bolt of pure ^ARCANE mana for #hit, one every #pace s. Passive (Spell Break): Arcane hits deal +3 bonus damage to barriers and {shields}.',
      h: { n: 'Arcane Beam', d: 'Hold 0.5 s: channels a 40 m beam while you hold — #lz every ½ s to the nearest foe (60% and 36% to the two behind), climbing to #lzEnd(lz) after 4 s. Enhanced by Mana Energy (R): 15% stronger (#lzE to #lzEndE). A foe\'s {mana shield} stops it; 12 {mana} a ½ s.' } },
    r: { n: 'Mana Energy', d: 'Creates 3 floating Mana Energy orbs that orbit you for 5 s. Enhanced tap: Arcane Bolt hits spawn a follow-up homing bolt for #echo (25% of tap damage). Enhanced hold: Arcane Beam deals 15% more damage (#lzE to #lzEndE). Ready 9 s after it ends.' },
    x: { n: 'Singularity', d: 'Creates a singularity where you aim that {pulls} everyone within 16.5 m toward its heart for 3 s, dealing #biteTot total (#bite every ½ s) over the duration. After 3 s it collapses, dealing #boom damage to everyone within 14 m. The rocks it tore up fall and stay.', t: 'Deals #utot total to a foe held inside for all 3 s.' } },
  fire: {
    l: { n: 'Fire Bolt', d: 'Tap: shoots a ^FIRE bolt for #hit, one every #pace s. Passive (Ignition): your Fire attacks leave foes {burning} for #burn every ½ s for 2 s (#burnT total, skipping the {bubble}).',
      h: { n: 'Flamethrower', d: 'Hold 0.5 s: pours a continuous AOE flamethrower up to 30 m, dealing #ft every ½ s to everyone in the cone. Nearer targets widen the cone and cost less {mana} (6 per ½ s); farther targets narrow it into a thin jet and cost more {mana} (up to 14 per ½ s).' } },
    r: { n: 'Fireskin', d: 'Engulfs you in flame for 6 s: damage received is reduced by 15%, and 4% of incoming damage rebounds back to the attacker.' },
    x: { n: 'Meteor', d: 'Turns the sky red as seven fast mini meteors plunge from high overhead first (#mini each, 0.72 s fall, 3.2 m blast), followed by one giant slow meteor (#met core across 10.5 m plus a #wave shockwave across 18 m, 2.6 s fall). No lingering fire cloud.', t: '#utot from the giant meteor + shockwave alone (plus #mini per mini meteor and #burnT {burn}).' } },
  frost: {
    l: { n: 'Icicle', d: 'Tap: hurls ^ICE ice for #hit, one every #pace s. Passive (Chill): Ice attacks {slow} foes by 20% for 2 s, even through a {bubble}. Where one lands: {black ice} for 5 s ($slip every ½ s) and an ice spike ($spike and a toss).',
      h: { n: 'Giant Ice Block', d: 'Hold up to 0.5 s: conjures a giant block of ice overhead and hurls it at your aim (#crys at full), shattering into a {snow} zone (5.2 m at full) that {slows} foes by 20% for 5 s.' } },
    r: { n: 'Snowflake Shield', d: 'Passive: 5 snowflakes circle you, reducing damage received by 5%; each {soaks} up to $ward and 1 regenerates every 8 s. Tap: instantly regenerate all 5 snowflakes (30 s cooldown).' },
    x: { n: 'Snow Field', d: 'Creates a 12 m {snow} field that follows you for 10 s (#wave opening wave, #snow every ½ s = 4/s, 20% {slow}). Tap Q again while active to launch ice spike attacks at all nearby foes (#tap each, 5 s cooldown per tap) until the field ends.', t: 'Up to #utot on a foe hit by the wave, full field DOT, and two re-tap bursts.' } },
  storm: {
    l: { n: 'Thunder Strike', d: 'Tap: shoots ^LIGHTNING Thunder Strike for #hit, one every #pace s. Passive (Shock): attacks stack {Static} up to 5 (+2% damage per stack, up to +10%). If enemies are near (6 m), damage is shared equally across them.',
      h: { n: 'Lightning Call', d: 'Hold up to 0.5 s: calls down a lightning bolt straight from above onto the enemy or ground location (#bolt at full).' } },
    r: { n: 'Energize', d: 'For 6 s: increases {mana} regen by 50% and movement speed by 10%. 15 s cooldown.' },
    x: { n: 'Thunderstorm', d: 'Starts a 18 m thunderstorm following you for 10 s that attacks enemies inside (#strike a strike), plus Zeus bolts every 2 s (explodes 1 s later for #zeus).', t: 'About #utot on a foe staying inside for all 10 s.' } },
  nature: {
    l: { n: 'Leaf Blade', d: 'Tap: attacks with a ^NATURE Leaf Blade for #hit, one every #pace s. Passive ({Blossom}): attacks stack {Buds} on an enemy; on the 3rd stack it {blossoms}, dealing 20% of the total of those 3 attacks and {healing} you 10% of that blossom damage.',
      h: { n: 'Tree Summon', d: 'Hold 0.5 s aimed at the ground: grows a #treeHp HP Treant ally that fires leaf bolts (#treeDmg each). Costs 20% of full {mana}; temporarily reduces your max {mana} by 20% per living summon until killed (max 3).' } },
    r: { n: 'Seed', d: '{Heals} 50% of your missing health immediately and starts regular health regeneration right away (no 3 s non-combat wait).' },
    x: { n: 'Druid Spirits', d: 'Summons 3 {Druid} spirits for 10 s: Regen (+6% max health/s & instant regen), Attack (fires bolts for #spirit each), and Defense (-15% damage taken & reflects enemy projectiles 50% harder). Enhances all your abilities by 25% for 10 s.', t: 'About #utot from Attack spirit bolts alone over 10 s (plus Blossom, Leaf Blade, Tree, and Seed empowerment).' } },
  shadow: {
    l: { n: 'Shadow Bolt', d: 'Shoots a bolt of ^DARKNESS: #hit, one every #pace s. A hit {curses} the foe: damage that skips the {bubble}, #cur0 a tick, deepening to #cur1 while you keep hitting; a foe that dashes takes the rest at once, ×1.5.',
      h: { n: '', d: 'Hold up to 0.5 s: a bigger Shadow Bolt — #hold at full.' } },
    r: { n: 'Soul Orbs', d: 'Three void orbs circle you for 8 s; your next 3 left clicks hit for #rlhit(hit). Costs 5% of your max {health} (never below 20); each orb hit {heals} you what it dealt, and the orbs {drain} foes within 8 m (#drain every ¼ s) or wither nearby grass and trees.' },
    x: { n: 'Dead of Night', d: 'A wave of darkness becomes a pool that follows you for 15 s: foes in it take damage that deepens, up to #dome a tick. Up to 6 undead rise to fight for you (#claw a claw) and the Void Lich King with them (#lich a bolt): your undead are 50% tougher and hit 50% harder.', t: 'About #utot in all on a foe that stays in it and never fights back.' } },
  light: {
    l: { n: 'Smite', d: 'A bolt of ^LIGHT flies almost at once from what you hold: #hit, one every #pace s, through the first foe to a second. Each hit {fractures} the foe for 4 s, up to 5 cracks: each shreds 8 of their {bubble}\'s defense, and while cracked their {bubble} mends only to 70%. At 5 cracks: {blinds} them for 1.5 s (8 s CD) and reveals them through walls and on the map for 5 s.',
      h: { n: 'Sunbeam', d: 'Hold up to 0.5 s: a pillar of light falls where you aim, 3 m round, for up to 3 s — #sb every ¼ s (#sbT on a foe that stays in it).' } },
    r: { n: 'Radiance', d: 'For 6 s a golden halo {soaks} up to $ward of incoming hits, and 45% of your Smite hits call down a sword of light: #sword, through the {bubble}.' },
    x: { n: 'Judgement', d: 'Call Judgement for 3 s — a {shield} of 110 rises while you call; then a pillar of light hits the 6 nearest foes within 180 m (#judge) and a sword falls on each (#jsword). Struck foes are skipped by other Judgements for 30 s.' } },
  wind: {
    l: { n: 'Wind Blade', d: 'Quick ^WIND blades that cut every foe in a line: #hit each, one every #pace s. Every 4th hit on a foe within 3 s blows it back.',
      h: { n: 'Mini-Tornado', d: 'Hold 0.3 s+ (0.5 s full): launches a mini-tornado 29 m along the ground that throws foes up (#hold at full).' } },
    r: { n: 'Wind Barrier', d: 'Always on: a soft wind round you gives your {bubble} +20 defense. Right click dashes you 13 m, cutting foes you pass; two dashes in store, each back in 15 s — every hit you land takes 0.5 s off.' },
    x: { n: 'Tornado', d: 'A tornado 12 m wide chases the nearest foe for 12 s — #tor every ½ s — throwing up whoever reaches its heart; it flings gale debris onto nearby foes (#rock each), and foes near it are 30% {slower}.', t: 'About #utot in all on a foe that stays near it.' } },
  water: {
    l: { n: 'Water Jet', d: 'Jets of ^WATER that {soak} foes: #hit, one every #pace s. Within 8 m it sprays five droplets, #near each; beyond 25 m a thin jet under pressure, #far, through two foes.',
      h: { n: 'Torrent', d: 'Hold 0.5 s: a jet of water streams 25 m to the first foe while you hold — #tor every ½ s, shoving them back and {soaking} them.' } },
    r: { n: 'Healing Rain', d: 'A rain cloud where you aim for 12 s, 24 m round: under it you hit 15% harder and {heal} (#rainheal while it lasts); foes are {soaked}.' },
    x: { n: 'Tidal Wave', d: 'A wall of water rolls 36 m the way you aim, sweeping up every foe (#wave, or #waveF when fed by lakes, rivers or the sea). A water dragon bursts up beside you and fights for 15 s (#drg a breath tick).', t: 'About #utot in all on a foe in its way.' } },
  earth: {
    l: { n: 'Stone Bullet', d: 'A heavy ^STONE that drops over distance: #hit, one every #pace s. A hit cracks the ground; 0.8 s later it bursts — #ash(hit) within 2.5 m. A stone that lands rolls on about 10 m and hits the first foe for 60% — jump it.',
      h: { n: '', d: 'Hold up to 0.5 s: a bigger, faster stone — #hold at full (its crack bursts for #hash).' } },
    r: { n: 'Stone Skin', d: 'Three plates cover you for 6 s (hold for five); each {soaks} up to $ward of a hit, then falls. While you wear a plate your stones hit 20% harder. Right click again, or let it run out: the plates fly off as stones, #aval each.' },
    x: { n: 'Quicksand', d: 'Turns a 12 m ground zone to quicksand for 8 s: foes sink, are {slowed} and hurt (#qs a tick); stay in it and it {holds} you. Its heart caves in, pulling foes to the hole (#sink). A sandworm fights for you for 12 s (#worm a bite).', t: 'About #utot in all on a foe that stays in it.' } }
};
/* which hits are "your last hit" with each button (the rest are the left click's key, SP's) */
const LASTK96 = {
  arcane: { x: ['u66skycannon'] }, fire: { r: ['p6orbit'], x: ['u66meteor'] }, frost: { x: ['u66icefield'] },
  storm: { x: ['u66thunderstorm', 'zeus88'] }, nature: { l: ['thornDart', 'tree99', 'bud76'], x: ['fae88'] },
  shadow: { r: ['drain76'], x: ['dome76', 'undead76', 'lich88'] }, light: { r: ['lsword88'], x: ['judge88', 'jsword89'] },
  wind: { r: ['tailcut88'], x: ['tornado78', 'debris78'] }, water: { x: ['wave88', 'wdrg88'] }, earth: { r: ['aval78'], x: ['qsand88', 'sink88', 'worm88'] } };

function fmt96(v) { if (v == null || !Number.isFinite(v)) return '—'; const r = Math.round(v * 100) / 100; return Math.abs(r - Math.round(r)) < 0.005 ? String(Math.round(r)) : r.toFixed(2); }
/* the player whose gear the sheet shows: you, in a match, when the sheet is your element's */
function liveP96(el) { const p = G.player; return p && G.state === 'play' && p.load && bookOf38(p) === el ? p : null; }
/* what your gear does to a number: h of your hat's %, b of your scroll's boost % (measured: tests/num96.mjs) */
function gearK96(p, h, b) {   /* (b — the scroll's strength over no scroll; 'x': the ultimate's, over Gold's: 2302) */
  if (!p) return 1;
  const r = 1 + (h || 0) * (p.gear16 ? gearV16(p, 'hat') : 0);
  if (b === 'x') return r * (p.t67 && (p.bookT | 0) >= ULTGOLD68 ? K99(p, 'x') : 1);
  return r * (b ? scrK99(p) : 1);
}
function num96(el, n, p) { const E = typeof NUM96 === 'object' && NUM96[el], e = E && E[n]; if (!e || e[0] == null) return null; return e[0] * gearK96(p, e[1], e[2]); }
/* a line as HTML: the element's colour on its damage */
function line96(el, s, p) {
  const c = ELEM[el] ? ELEM[el].col : [1, 1, 1], C = cssCol(c), Cf = cssCol(c, 0.62);
  const re = /\{([^}]+)\}|\^([A-Z]+)|#(\w+)(?:\((\w+)\))?|\$(\w+)|([+−-]?\d+(?:\.\d+)?%)/g; let i = 0, m, h = '';
  while ((m = re.exec(s))) {
    h += esc(s.slice(i, m.index));
    if (m[1]) { const w = esc(m[1]), g = gloss99(w); h += `<span class="kw9412" style="--k:${kwCol9412(m[1])}"${g ? ` title="${esc(g)}"` : ''}>${w}</span>`; }   /* (its meaning on hover: GLOSS99) */
    else if (m[2]) h += `<span class="el96" style="color:${C}">${esc(m[2])}</span>`;
    else if (m[3] === 'pace') { const v = num96(el, 'pace', null); h += `<span class="nm96">${v ? fmt96(v) : '—'}</span>`; }
    else if (m[3]) {
      const v = num96(el, m[3], p); h += `<span class="nm96" style="color:${C}">${fmt96(v)}</span>`;
      if (m[4]) { const b = num96(el, m[4], p); if (v != null && b) h += ` <span class="pc96" style="color:${Cf}">(${Math.round(v / b * 100)}%)</span>`; }
    }
    else if (m[5]) { const f = LIVE96[m[5]]; h += `<span class="nm96" style="color:${C}">${esc(f ? f(p) : '—')}</span>`; }
    else h += `<span class="pct96">${esc(m[6])}</span>`;
    i = re.lastIndex;
  }
  return h + esc(s.slice(i));
}
function plain96(el, s) { return String(s).replace(/\{([^}]+)\}/g, '$1').replace(/\^([A-Z]+)/g, (a, w) => w.toLowerCase()).replace(/#(\w+)(?:\((\w+)\))?/g, (a, n) => n === 'pace' ? fmt96(num96(el, 'pace', null)) : fmt96(num96(el, n, null))).replace(/\$(\w+)/g, (a, n) => LIVE96[n] ? LIVE96[n](null) : ''); }
/* your last hit with button k: the amount the damage step dealt (rec862Hit, before the foe's bubble and wards) */
function lastHit96(p, el, k) {
  if (!p || !p.lh96) return null;
  const keys = k === 'l' ? [p.load.basic] : (LASTK96[el] && LASTK96[el][k]) || (k === 'r' ? [p.load.combo] : []);
  let best = null; for (const key of keys) { const e = p.lh96[key]; if (e && (!best || e.t > best.t)) best = e; }
  return best;
}
/* the whole sheet of el's button k */
function sheet96(el, k, o) {
  const s99 = short99(el, k, o); if (s99 !== null) return s99;   /* the short card (2240), where there is one */
  const S = SHEET96[el] && SHEET96[el][k]; if (!S) return '';
  const p = o && 'p' in o ? o.p : liveP96(el);
  let h = `<span class="sw9412 sw96">`;
  if (o && o.name) h += `<span class="sn9412">${esc(S.n)}${S.pas ? '<span class="tag">passive</span>' : ''}</span>`;
  h += `<span class="sd9412">${line96(el, S.d, p)}</span>`;
  if (S.h) h += `<span class="sh96"><span class="hn96">${esc(S.h.n || 'Hold')}</span> · ${line96(el, S.h.d, p)}</span>`;
  if (S.t) h += `<span class="st96">${line96(el, S.t, p)}</span>`;
  if (p) {
    const g = []; const ht = p.gear16 ? gearTier16(p, 'hat') : 0, bt = p.bookT | 0;
    if (ht) g.push(`<span class="b96" style="color:${TIER16[ht].css}">${TIER16[ht].name} hat</span> +${Math.round(gearV16(p, 'hat') * 100)}%`);
    if (bt) g.push(`<span class="b96" style="color:${TIER16[bt].css}">${TIER16[bt].name} scroll</span> +${scrPct99(bt)}%`);
    if (g.length) h += `<span class="gk96">With your ${g.join(' · ')} — the numbers above include it</span>`;
    const L = lastHit96(p, el, k); if (L) h += `<span class="lh96">Your last hit: <span class="b96">${fmt96(L.v)}</span></span>`;
  }
  return h + `</span>`;
}
/* ---------- your last hit, from the damage step itself (rec862Hit) ---------- */
function hitRec96(t, s, amt, key, foe) {
  if (s && s === G.player && foe && t !== s && amt > 0) {
    /* Arcane Spell Break: flat +3 against barriers/shields */
    let v = amt; const F = typeof lineFx76 === 'function' ? lineFx76(s, key) : null;
    if (F && (F.brk || F.open)) v *= (t.shield > 0 || t.jdShield94 > 0) && !skipBub88(s, key) ? 1 + (F.brk || 0) : 1 + (F.open || 0);
    if (typeof arc27 === 'function' && arc27(s, key) && !dot76(key) && ((t.barrier > 0) || ((t.shield > 0 || t.jdShield94 > 0) && !skipBub88(s, key)))) v += ARC27.shFlat;
    const L = s.lh96 || (s.lh96 = {}); L[key] = { v, t: G.time };
  }
}

/* ---------- every place that showed the old words shows the sheet ---------- */

/* ---------- the scroll's words: a boost and the ultimate, no steps ---------- */

/* ---------- the short words everything else reads (SP's, ULT66's): from the sheet ---------- */
for (const el in SHEET96) {
  const W = SHEET96[el], T = tree67(el); if (!T) continue;
  for (const k of PK67) { const id = T[k][0] && T[k][0].id; if (id && SP[id]) { SP[id].name = W[k].n; SP[id].desc = plain96(el, W[k].d); } }
  T.x.forEach(M => { const U = ULT66[M.id]; if (U) { U.name = W.x.n; U.desc = plain96(el, W.x.d); } });
}
//# sourceURL=game/6-spells/2180_v96_spell-sheet.js

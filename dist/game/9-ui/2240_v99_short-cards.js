/* ===== 2240_v99_short-cards.js · 9 UI, Screens & Sound ===== */ 'use strict';
/* ===== Short spell cards ===== */
const SHORT99 = {
  arcane: {
    l: { hook: 'Tap: Arcane Bolt. Hold 0.5 s: Arcane Beam.', b: ['#hit a bolt, one every #pace s.', 'Passive: +3 bonus damage to barriers and {shields}.'],
      h: { n: 'Arcane Beam', b: ['Hold 0.5 s: a 40 m beam growing from #lz to #lzEnd every ½ s (12 {mana}/½ s).', 'Enhanced by R: 15% stronger (#lzE to #lzEndE). A {mana shield} stops it.'] } },
    r: { hook: '3 orbiting Mana Energy orbs for 5 s.', b: ['Enhanced tap: hits spawn a homing bolt for #echo (25% of tap).', 'Enhanced hold: Arcane Beam is 15% stronger (#lzE to #lzEndE).'] },
    x: { hook: 'Pulls everyone near for 3 s, then collapses.', b: ['{Pulls} everyone within 16.5 m for 3 s (#biteTot total: #bite every ½ s).', 'Collapses after 3 s for #boom damage within 14 m.'] } },
  fire: {
    l: { hook: 'Tap: Fire Bolt. Hold 0.5 s: AOE Flamethrower.', b: ['#hit a bolt, one every #pace s.', 'Passive: {burning} for #burn every ½ s for 2 s (#burnT total).'],
      h: { n: 'Flamethrower', b: ['Hold 0.5 s: AOE cone up to 30 m (#ft every ½ s to all inside).', 'Near: wider cone, less {mana} (6/½ s). Far: thinner jet, more {mana} (14/½ s).'] } },
    r: { hook: 'Flame cloak: -15% damage taken, 4% rebound.', b: ['Burns around you for 6 s, reducing damage received by 15%.', 'Rebounds 4% of incoming damage back to attackers.'] },
    x: { hook: 'Red sky: fast mini meteors, then giant meteor.', b: ['7 fast mini meteors fall first from the sky (#mini each, 0.72 s).', 'Giant slow meteor follows (#met core + #wave shockwave, 2.6 s). No lingering cloud.'] } },
  frost: {
    l: { hook: 'Tap: hurl ice. Hold 0.5 s: Giant Ice Block.', b: ['#hit a hit, one every #pace s. Passive: {chill} $chill {slower} for 2 s.', 'Where one lands: {black ice} ($slip every ½ s) and a spike ($spike).'],
      h: { n: 'Giant Ice Block', b: ['Hold up to 0.5 s: hurls a giant block of ice (#crys at full) leaving a 5.2 m {snow} area that {slows} foes 20% for 5 s.'] } },
    r: { hook: 'P: 5 snowflakes (-5% DR, 1/8 s). Tap: instant regen (30 s).', b: ['Passive: 5 snowflakes (-5% damage taken, soak $ward each), 1 regenerates every 8 s.', 'Tap R: instantly regenerate all 5 snowflakes (30 s cooldown).'] },
    x: { hook: 'Snow field + re-tap Q ice attacks (5 s CD).', b: ['12 m {snow} field for 10 s: 20% {slow}, #wave wave, #snow every ½ s (4/s).', 'Tap Q again to strike all nearby foes (#tap each, 5 s CD per tap) until duration ends.'] } },
  storm: {
    l: { hook: 'Tap: Thunder Strike. Hold 0.5 s: sky lightning.', b: ['#hit a hit, one every #pace s.', 'Passive (Shock): stacks {Static} up to 5 (+2% dmg/stack); nearby foes share dmg equally.'],
      h: { n: 'Lightning Call', b: ['Hold up to 0.5 s: calls down lightning from above on the enemy location (#bolt at full).'] } },
    r: { hook: '+50% mana regen & +10% move speed (15 s CD).', b: ['For 6 s: {mana} regen +50% and movement speed +10%.', '15 s cooldown.'] },
    x: { hook: '10 s thunderstorm attacking foes in range.', b: ['Follows you for 10 s attacking foes within 18 m (#strike a strike).', 'Zeus bolts every 2 s explode for #zeus.'] } },
  nature: {
    l: { hook: 'Tap: Leaf Blade. Hold 0.5 s: Tree Summon.', b: ['#hit a blade, one every #pace s.', 'Passive ({Blossom}): 3rd {Bud} stack deals 20% of the 3-attack sum & {heals} 10% of that damage.'],
      h: { n: 'Tree Summon', b: ['Hold 0.5 s on ground: grows a #treeHp HP Treant (#treeDmg/bolt).', 'Costs 20% full {mana}; reduces max {mana} per summon until killed (max 3).'] } },
    r: { hook: '50% missing HP + instant regular regen.', b: ['{Heals} 50% of missing health instantly.', 'Starts regular regen right away — no 3 s non-combat wait.'] },
    x: { hook: '3 Druid Spirits + enhance all abilities (10 s).', b: ['Regen (+6% max HP/s), Attack (#spirit/bolt), Defense (-15% DR & reflects spells).', 'Enhances all player abilities by 25% for 10 s.'] } },
  shadow: {
    l: { hook: 'Shadow bolts that curse through bubbles.', b: ['#hit a hit, one every #pace s.', 'A hit {curses}: #cur0 a tick through the {bubble}, deepening to #cur1; dashes trigger ×1.5 left.'],
      h: { n: '', b: ['Hold up to 0.5 s: a bigger Shadow Bolt — #hold at full.'] } },
    r: { hook: 'Void orbs that sacrifice HP to drain and heal.', b: ['Costs 5% max {health} (floor 20); next 3 left clicks hit for #rlhit.', 'For 8 s orbs {drain} foes within 8 m (#drain every ¼ s) or wither grass/trees.'] },
    x: { hook: 'Darkness pool, 6 undead, and Void Lich King.', b: ['Follows you for 15 s: deepening damage up to #dome a tick.', 'Up to 6 undead (#claw/hit) and Void Lich King (#lich/bolt) fight for you.'] } },
  light: {
    l: { hook: 'Instant piercing bolts that Fracture and blind.', b: ['#hit a hit, one every #pace s, piercing to a second foe.', 'Each hit {cracks} defenses for 4 s (up to 5: -8 def/crack, 70% mend cap).', 'At 5 cracks: {blinded} 1.5 s and seen through walls for 5 s.'],
      h: { n: 'Sunbeam', b: ['Hold up to 0.5 s: a 3 m pillar where you aim — #sb every ¼ s (#sbT total).'] } },
    r: { hook: 'Golden halo + 45% sword strikes.', b: ['For 6 s a golden halo {soaks} up to $ward of incoming hits.', '45% of Smite hits call down a sword of light: #sword, skipping the {bubble}.'] },
    x: { hook: '3 s Judgement on up to 6 foes.', b: ['Call for 3 s (you gain a {shield} of 110 while calling).', 'Pillars hit 6 nearest foes within 180 m (#judge) + falling swords (#jsword).'] } },
  wind: {
    l: { hook: 'Quick blades that cut every foe in a line.', b: ['#hit each, one every #pace s.', 'Every 4th hit on a foe within 3 s blows it back.'],
      h: { n: 'Mini-Tornado', b: ['Hold 0.3 s+ (0.5 s full): a mini-tornado travels 29 m and lifts foes (#hold at full).'] } },
    r: { hook: 'A wind that guards you and dashes.', b: ['Always on: your {bubble} has +20 defense.', 'Right click: dash 13 m, cutting foes you pass; two dashes, each back in 15 s.'] },
    x: { hook: 'A tornado that hunts the nearest foe.', b: ['For 12 s a 12 m tornado chases foes — #tor every ½ s — lifting at its heart.', 'Flings gale debris (#rock each); foes near it are 30% {slower}.'] } },
  water: {
    l: { hook: 'Water jets that soak and push.', b: ['#hit a hit, one every #pace s, and the foe is {soaked}.', 'Within 8 m: five droplets, #near each. Beyond 25 m: a thin jet, #far, through two foes.'],
      h: { n: 'Torrent', b: ['Hold 0.5 s: a jet streams 25 m to the first foe — #tor every ½ s, shoving and {soaking} them.'] } },
    r: { hook: 'A rain cloud that heals you and powers your hits.', b: ['For 12 s, 24 m round: under it you hit 15% harder and {heal} (#rainheal while it lasts).', 'Foes under it are {soaked}.'] },
    x: { hook: 'A wall of water and a dragon.', b: ['A wave rolls 36 m and sweeps up foes (#wave, or #waveF fed by water).', 'A water dragon fights beside you for 15 s (#drg a breath tick).'] } },
  earth: {
    l: { hook: 'Heavy stones that crack the ground.', b: ['#hit a hit, one every #pace s; it drops over distance.', 'The ground cracks: 0.8 s later it bursts — #ash within 2.5 m.', 'A stone that lands rolls on and hits the first foe for 60%.'],
      h: { n: '', b: ['Hold up to 0.5 s: a bigger, faster stone — #hold at full (its crack bursts for #hash).'] } },
    r: { hook: 'Stone plates that guard you, then fly.', b: ['Three plates for 6 s (hold for five); each {soaks} up to $ward of a hit, and your stones hit $heavy harder.', 'Right click again, or let it end: the plates fly off as stones, #aval each.'] },
    x: { hook: '12 m quicksand (8 s), cave-in & sandworm.', b: ['Foes sink, are {slowed}, take #qs/tick; stay and it {holds} you.', 'Heart caves in (#sink, pulls inward); a sandworm fights 12 s (#worm/bite).'] } }
};
/* what a coloured word means (the mouse on it) */
const GLOSS99 = [[/^bubble/i, 'Bubble: your mana shield — it takes hits before your health, and mends a moment after.'], [/^(burn|burning)/i, 'Burn: 2 damage/s (1 every ½ s) for 2 s (4 total); skips the bubble.'],
  [/^(chill|chills)/i, 'Chill: 20% slower for 2 s (even through bubbles).'], [/^black ice/i, 'Black ice: icy ground — foes on it slip and slow, and take damage.'], [/^(curse|curses)/i, 'Curse: damage every tick that skips the bubble.'],
  [/^(crack|cracks|fracture)/i, 'Crack: each one lowers the bubble\'s defense; a cracked bubble mends only to 70%.'], [/^(soak|soaks|soaked|soaking)/i, 'Soak: takes the hit in your place. Soaked (water): 18% slower, and storm and frost hit 20% harder.'],
  [/^echo/i, 'Mana Energy: 3 orbiting orbs for 5 s — tap hits fire a 25% homing bolt; hold beam +15%.'], [/^(root|roots)/i, 'Root: held in place.'], [/^(blind|blinded)/i, 'Blind: light floods the screen; only its middle stays clear.'],
  [/^(slow|slows|slowed|slower)/i, 'Slow: moves more slowly.'], [/^(heal|heals)/i, 'Heal: health back.'], [/^arcana/i, 'Arcane: pure mana hits deal +5 bonus damage to barriers and shields.'],
  [/^(pull|pulls|pulled)/i, 'Pull: drawn toward its heart.'], [/^(explode|explodes)/i, 'Explodes: a burst that throws foes out.'], [/^(bud|buds)/i, 'Bud: stacks up to 3 on an enemy; 3rd stack blossoms for 20% of those 3 attacks and heals you 10% of that blossom damage.'], [/^blossom/i, 'Blossom: triggers on the 3rd Bud stack (20% sum damage, 10% of blossom healed).'], [/^druid/i, 'Druid Spirits: 3 orbiting spirits (Regen, Attack, Defense) enhancing all abilities by 25% for 10 s.'], [/^(drain)/i, 'Drain: damage that heals the caster.'],
  [/^snow/i, 'Snow: ground that slows.'], [/^energiz/i, 'Energize: +50% mana regen and +10% move speed for 6 s (15 s CD).'], [/^static/i, 'Static: stacks up to 5 on a foe (+2% damage per stack from non-DOT Storm hits).'], [/^mana/i, 'Mana: what spells cost.'], [/^shields?/i, 'Shield / barrier: takes hits before your health. Arcane hits deal +3 bonus damage to them.'], [/^holds/i, 'Holds: held in place.']];
function gloss99(w) { for (const [r, t] of GLOSS99) if (r.test(w)) return t; return ''; }
/* the card: name · what it is for · what it does (one to three lines) · (in a match) your gear and your last hit */
function short99(el, k, o) {
  const S = SHORT99[el] && SHORT99[el][k], W = SHEET96[el] && SHEET96[el][k]; if (!S || !W) return null;
  const p = o && 'p' in o ? o.p : liveP96(el);
  let h = `<span class="sw9412 sw96 sh99">`;
  if (o && o.name) h += `<span class="sn9412">${esc(W.n)}${W.pas ? '<span class="tag">passive</span>' : ''}</span>`;
  h += `<span class="hk99">${esc(S.hook)}</span>`;
  h += `<span class="bl99">${S.b.map(b => `<span>${line96(el, b, p)}</span>`).join('')}</span>`;
  if (S.h) h += `<span class="sh96 bl99"><span class="hn96">${esc(S.h.n || 'Hold')}</span>${S.h.b.map(b => `<span>${line96(el, b, p)}</span>`).join('')}</span>`;
  if (p) {
    const g = []; const ht = p.gear16 ? gearTier16(p, 'hat') : 0, bt = p.bookT | 0;
    if (ht) g.push(`<span class="b96" style="color:${TIER16[ht].css}">${TIER16[ht].name} hat</span> +${Math.round(gearV16(p, 'hat') * 100)}%`);
    if (bt) g.push(`<span class="b96" style="color:${TIER16[bt].css}">${TIER16[bt].name} scroll</span> +${scrPct99(bt)}%`);
    if (g.length) h += `<span class="gk96">With your ${g.join(' · ')}</span>`;
    const L = lastHit96(p, el, k); if (L) h += `<span class="lh96">Your last hit: <span class="b96">${fmt96(L.v)}</span></span>`;
  }
  return h + `</span>`;
}
/* the short words other places read (SP's, ULT66's): the hook */
for (const el in SHORT99) {
  const S = SHORT99[el], T = tree67(el); if (!T) continue;
  for (const k of PK67) { const id = T[k][0] && T[k][0].id; if (id && SP[id]) SP[id].desc = S[k].hook.replace(/\.$/, ''); }
  T.x.forEach(M => { const U = ULT66[M.id]; if (U) U.desc = S.x.hook.replace(/\.$/, ''); });
}
const HOLDHOOK99 = { arcane: 'Channels a 40 m Arcane Beam (+15% stronger while Mana Energy is active).', fire: 'AOE flamethrower: wider & cheaper near, thinner & costlier far.', frost: 'Hurls a giant block of ice that creates a slowing snow area.',
  storm: 'Calls down lightning from above on the enemy location.', nature: 'Grows a 50 HP Treant ally (20% full mana, reduces max mana while alive, max 3).', shadow: 'A bigger Shadow Bolt.', light: 'A pillar of light where you aim.',
  wind: 'Sends a mini-tornado that lifts foes.', water: 'A jet that streams, shoves and soaks.', earth: 'A bigger, faster stone.' };   /* (a hold's one line, like the buttons') */
//# sourceURL=game/9-ui/2240_v99_short-cards.js

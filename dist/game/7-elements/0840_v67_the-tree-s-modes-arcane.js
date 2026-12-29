/* ===== 0840_v67_the-tree-s-modes-arcane.js · 7 Elements ===== */ 'use strict';
/* ===== The tree's modes: Arcane, Fire, Frost, Storm, Nature, Shadow, Light, Wind and Water ===== */

const mode67d = (id, k, ph) => ({ id, k, ph, get n() { return SP[id] ? SP[id].name : ULT66[id].name; }, get d() { return SP[id] ? SP[id].desc : ULT66[id].desc; } });   /* (names read late: the v68 ultimates load after this file) */

/* ---------- the trees: each button DEFAULT · OPTION · OPTION (the game rule) ---------- */
/* a LINE — one path whose steps are tricks of the same spell (no new spell); fx: its numbers at each phase */
const line76 = (id, st, ph, fx, o) => Object.assign({ id, st, ph, fx, get k() { return SP[id].name; }, get n() { return SP[id].name; }, get d() { return SP[id].desc; } }, o);   /* (o.lv: its steps also bring the spell's own Lv 2 and Lv 3 forms) */
addTree67('arcane', {
  l: [line76('arcaneBolt', ['Arcane Bolt', 'Arcane Beam'], ['Tap fires a bolt of pure mana', 'Hold 0.5 s to channel a piercing Arcane Beam'], { 2: { arcTap: 1 }, 3: { arcBeam: 1 } })],
  r: [line76('p6echo', ['Mana Energy', 'Arcane Surge'], ['Creates 3 orbiting Mana Energy orbs for 5 s', 'Enhanced taps fire a 25% homing bolt; enhanced beam is +20% stronger'], { 2: { echoOrb: 3 }, 3: { beamBoost: 0.2 } })],
  x: [mode67d('u8sky', 'Singularity', []), mode67d('u8hole', 'Event Horizon', []), mode67d('u8boom', 'Collapse', [])]
});
addTree67('fire', {   /* Reworked Fire kit: Fire Bolt / distance-adaptive Flamethrower, Fireskin, Sky Meteor */
  l: [line76('fireBolt', ['Fire Bolt', 'Flamethrower'], ['Tap fires a bolt; hits burn for 2/s for 2 s', 'Hold 0.5 s: wide cheap cone near, thin high-mana jet far'], { 2: { ember: 1 }, 3: {} })],
  r: [line76('p6orbit', ['Fireskin', 'Rebound'], ['Wraps you in flame for 6 s, reducing damage received by 15%', 'Rebounds 4% of attacker damage back to the attacker'], { 2: { fskin: 1 }, 3: { rebound: 1 } })],
  x: [mode67d('u9meteor', 'Meteor', []), mode67d('u9wave', 'Meteor Shower', []), mode67d('u9shower', 'Skyfall', [])]
});

addTree67('frost', {   /* Reworked Ice kit: 20% slow, Giant Ice Block, 5-flake DR + instant-regen tap, Snow Field + re-tap burst */
  l: [line76('iceShard', ['Black Ice', 'Ice Spikes'], ['Where an Icicle lands the ground is iced for 5 s: foes slip, are slowed 20% and take 2 every ½ s', 'The ice raises a spike: 8 and a toss; one in three flies at the nearest foe'], { 2: { ice: 1 }, 3: { spk: 1 } })],
  r: [line76('p6frost', ['Snowflake Shield', 'Instant Reform'], ['5 snowflakes (-5% damage taken); 1 regenerates every 8 s', 'Tap R to instantly restore all 5 snowflakes (30 s CD)'], { 2: { cr: 0 }, 3: { cr: 0 } })],
  x: [mode67d('u10iceage', 'Snow Field', []), mode67d('u10winter', 'Frost Burst', []), mode67d('u10yeti', 'Permafrost', [])]
});

addTree67('storm', {   /* Reworked Electric kit: Shock passive, Thunder Strike / Sky Lightning, Energize (15 s CD), 10 s Thunderstorm */
  l: [line76('spark', ['Thunder Strike', 'Sky Bolt'], ['Shoots Thunder Strike (+30% damage, bigger hitbox, 30% faster)', 'Hold 0.5 s: calls down lightning from above on the target'], { 2: { big: 0.3, hb: 0.1 }, 3: { fast: 0.3 } })],
  r: [line76('overcharge', ['Energize', 'Overdrive'], ['+50% mana regen for 6 s (15 s CD)', '+10% movement speed for 6 s'], { 2: { hyp: 0 }, 3: { ovl: 0 } })],
  x: [mode67d('u11storm', 'Thunderstorm', []), mode67d('u11cell', 'Zeus Bolt', []), mode67d('u11roam', 'Storm Wrath', [])]
});
addTree67('nature', {   /* Reworked Grass kit: Leaf Blade / Tree Summon, Blossom passive, instant-regen Seed, 10 s Druid Spirits */
  l: [line76('thornDart', ['Leaf Blade', 'Tree Summon'], ['Tap fires Leaf Blade; Grass attacks stack Buds (3rd stack blossoms for 20% sum, heals 10% of blossom)', 'Hold 0.5 s on ground: grows a 50 HP Treant (20% full mana, reduces max mana while alive, max 3)'], { 2: {}, 3: {} })],
  r: [line76('regrowth', ['Seed', 'Instant Regen'], ['Heals 50% of missing HP immediately', 'Immediately starts regular HP regeneration without the 3 s non-combat wait'], { 2: {}, 3: {} })],
  x: [mode67d('u12fairy', 'Druid Spirits', []), mode67d('u12guard', 'Spirit Ward', []), mode67d('u12wtree', 'Druid Empowerment', [])]
});
addTree67('shadow', {   /* Shadow: Shadow Bolt / Curse & Decay, Soul Orbs (10% HP sacrifice), Dead of Night & Void Lich King */
  l: [line76('shadowBolt', ['Curse', 'Decay'], ['A hit curses the foe: damage that skips the bubble, 1/s deepening to 3/s', 'The curse deepens to 5/s; a foe who dashes while cursed takes the rest at once (×1.5)'], { 2: { curse: 3, grow: 0.25 }, 3: { decay: 2, grow: 0.25 } })],
  r: [line76('p6dorb', ['Sacrifice', 'Drain'], ['Casting costs 5% of your max HP (never below 20); each orb hit heals you what the orb dealt', 'Orbs drain foes within 8 m (or wither nearby grass and trees) to heal you'], { 2: { sac: 1 }, 3: { drain: 2 } })],
  x: [mode67d('u13dark', 'Darkness', []), mode67d('u13summon', 'Legion', []), mode67d('u13raise', 'Lich King', [])]
});
addTree67('light', {   /* Light: Smite / Fracture & Spotlight, Radiance, 3 s Judgement */
  l: [line76('lightBolt', ['Fracture', 'Spotlight'], ['Each hit fractures the foe for 4 s (up to 5 cracks): -8 bubble defense per crack, mending only to 70%', 'At 5 cracks: blinds for 1.5 s (8 s CD) and reveals them through walls and on the map for 5 s'], { 2: { focus: 0.08 }, 3: { spot: 5 } })],
  r: [line76('holyShield', ['Sword Rain', 'Piercing Light'], ['45% of Smite hits call down a sword of light (12 dmg)', 'The swords skip the bubble'], { 2: { sw: 0.2 }, 3: { pierce: 1 } })],
  x: [mode67d('u14holy', 'Judgement', []), mode67d('u14wings', 'Sword of Light', []), mode67d('u14angel', 'Aegis', [])]
});
addTree67('wind', {   /* Wind: Wind Blade / Gale & Gust, Wind Barrier + Twin Gale, Tornado */
  l: [line76('windBlade', ['Gale', 'Gust'], ['Razor blades cut every foe in a line', 'Blades 50% stronger and 40% faster; every 4th hit on the same foe within 3 s blows it back (4 s CD)'], { 2: { gale: 1 }, 3: { gust: 1 } })],
  r: [line76('tailwind', ['Tailwind', 'Twin Gale'], ['Right click dashes you 13 m the way you move; the wind cuts foes you pass (10 each)', 'Two dashes in store, each back in 15 s; every hit you land takes 0.5 s off'], { 2: { dash: 1 }, 3: { twin: 1 } })],
  x: [mode67d('u15tornado', 'Tornado', []), mode67d('u15debris', 'Debris', []), mode67d('u15hunter', 'Eye of the Storm', [])]
});
addTree67('water', {   /* Rodzell, 18 Nov: Water Jet → Splash → Pressure */
  l: [line76('waterJet', ['Splash', 'Pressure'], ['Up close (within 8 m) the jet becomes a spray of five droplets', 'Far off (beyond 25 m) it becomes a thin jet under pressure: 40% harder, through two foes'], { 2: { spl78: 1 }, 3: { prs78: 1 } })],
  r: [line76('healingRain', ['Downpour', 'Monsoon'], ['The rain falls 18 m round', 'The rain falls 24 m round'], { 2: { wr88: 1 }, 3: { wr88: 1 } })],   /* (Rodzell's — was Bubble → Cleanse) */
  x: [mode67d('u16wave', 'Tidal Wave', []), mode67d('u16pool', 'Riptide', []), mode67d('u16levi', 'Water Dragon', [])]
});
addTree67('earth', {   /* Rodzell, 18 Nov: Stone Bullet → Roll → Aftershock */
  l: [line76('stoneBullet', ['Roll', 'Aftershock'], ['A stone that lands on the ground rolls on, about 10 m, and hits the first foe in its way for 60%; jump it', 'A stone that hits cracks the ground under the foe; 0.8 s later it bursts: 50% of the hit to foes within 2.5 m'], { 2: { roll78: 0.6 }, 3: { ash78: 0.5 } })],
  r: [line76('stoneWall', ['Heavy Hands', 'Avalanche'], ['While you wear a plate your stones hit 20% harder', 'Right click again while you wear plates, or let the skin run out: they fly off as stones, 8 each'], { 2: { heavy78: 0.2 }, 3: { aval78: 8 } })],
  x: [mode67d('u17quake', 'Quicksand', []), mode67d('u17rift', 'Sinkhole', []), mode67d('u17golem', 'Sandworm', [])]
});

/* ---------- casting the new spells (a step of castP66): null when it isn't one of them ---------- */
function castP67(m, id, o, dx, dy, dz, ax, ay, az, M, c) {
  if (TPL68[id]) return castT68(m, id, o, dx, dy, dz, ax, ay, az, M, c);   /* (v68's spells from templates) */
  switch (id) {
    case 'p6orbit': return orbit76(m, M);   /* Fire's Flame Orbit */
    case 'p6frost': return iceTap87(m);   /* Ice's Snowflake Shield: a passive, nothing to cast (v87) */
    case 'p6dorb': return orbsCast76(m);   /* Shadow's Orb */
  }
  return null;
}
//# sourceURL=game/7-elements/0840_v67_the-tree-s-modes-arcane.js

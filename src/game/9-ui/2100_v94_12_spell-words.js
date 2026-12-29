/* ===== 2100_v94_12_spell-words.js · 9 UI, Screens & Sound ===== */ 'use strict';
/* ===== One name a spell, one description ===== */
const WORDS9412 = {
  arcane: {
    l: { n: 'Arcane Bolt', d: 'Tap: shoots a bolt of pure {mana} (18.19). Hold 0.5 s: shoots an Arcane Beam', s: ['Tap fires a bolt of pure mana', 'Hold 0.5 s to channel an Arcane Beam'],
      h: { n: 'Arcane Beam', d: 'Hold 0.5 s: channels a 40 m beam while you hold — up to three foes every ½ s (12 mana per ½ s; +15% stronger while Mana Energy is active)' } },
    r: { n: 'Mana Energy', d: 'Creates 3 orbiting Mana Energy orbs for 5 s. Enhanced tap hits fire a homing bolt (25% of tap damage); enhanced hold beam is 15% stronger', s: ['3 orbiting Mana Energy orbs for 5 s', 'Enhanced taps fire a 25% homing bolt; hold beam +15%'] },
    x: { n: 'Singularity', d: 'Creates a singularity that {pulls} everyone near for 3 s (30 damage over the duration), then collapses for 90 damage', s: ['Pulls everyone within 16.5 m for 3 s, dealing 30 damage total', 'Collapses after 3 s for 90 damage to everyone within 14 m'] } },
  fire: {
    l: { n: 'Fire Bolt', d: 'Tap: shoots a Fire Bolt. Passive: Fire attacks burn foes for 2/s for 2 s (4 total, skipping bubbles). Hold 0.5 s: distance-adaptive AOE flamethrower',
      s: ['Hits on a bubble still burn for 2/s for 2 s', 'Hold 0.5 s: wide cheap cone near, thin high-mana jet far'],
      h: { n: 'Flamethrower', d: 'Hold 0.5 s: pours a continuous AOE flamethrower up to 30 m — wider cone and less {mana} (6 per ½ s) when close, thinner jet and more {mana} (up to 14 per ½ s) when far' } },
    r: { n: 'Fireskin', d: 'Wraps you in flame for 6 s: take 15% less damage and rebound 4% of incoming damage to the attacker', s: ['15% damage reduction for 6 s', 'Rebounds 4% damage back to attackers'] },
    x: { n: 'Meteor', d: 'The sky turns red as seven fast mini meteors fall first (16 each, 0.72 s fall), followed by one giant slow meteor (110 + 18 shockwave, 2.6 s fall) from high in the sky — no lingering cloud', s: ['Mini meteors fall first (faster, 16 each)', 'Giant meteor falls second (slow, huge, 110 core + 18 shockwave)'] } },
  frost: {
    l: { n: 'Icicle', d: 'Tap: hurls ice that {chills} foes (20% {slower} for 2 s, even through a {bubble}). Hold 0.5 s: giant block of ice creating a {snow} area that {slows}',
      s: ['Where it lands: {black ice} for 5 s (foes {slip}, {slowed} 20%, 2 every ½ s)', 'Raises an ice spike (8 and a toss; 1/3 flies at nearest foe)'],
      h: { n: 'Giant Ice Block', d: 'Hold up to 0.5 s: grows a giant block of ice overhead and hurls it at your aim, shattering into a wide {snow} area (5.2 m at full) that {slows} foes by 20% for 5 s' } },
    r: { n: 'Snowflake Shield', d: 'Passive: 5 snowflakes circle you (-5% damage taken, 1 regenerates every 8 s). Tap: instantly regenerate all 5 (30 s CD)', s: ['5 snowflakes (-5% damage received, 1 every 8 s)', 'Tap R to instantly restore all 5 snowflakes (30 s CD)'] },
    x: { n: 'Snow Field', d: 'Creates a 12 m {snow} field for 10 s (30 wave, 4/s, 20% {slow}). Tap Q again to strike all nearby foes with ice spikes (28 each, 5 s CD per tap)', s: ['Re-tap Q strikes every nearby foe with ice spikes (5 s CD)', 'Repeat until the 10 s snow field ends'] } },
  storm: {
    l: { n: 'Thunder Strike', d: 'Tap: shoots Thunder Strike. Passive (Shock): attacks stack {Static} up to 5 (+2% damage/stack); nearby foes (6 m) share damage equally',
      s: ['+30% damage, bigger hitbox, 30% faster', 'Hold 0.5 s: calls down lightning from above on the enemy location'],
      h: { n: 'Lightning Call', d: 'Hold up to 0.5 s: calls down a lightning bolt straight from above onto the enemy or ground location' } },
    r: { n: 'Energize', d: 'Increases {mana} regen by 50% and movement speed by 10% for 6 s (15 s CD)', s: ['+50% mana regen', '+10% movement speed'] },
    x: { n: 'Thunderstorm', d: 'Starts a thunderstorm around you for 10 s attacking enemies inside (18 m)', s: ['Aimed lightning strikes & Zeus bolts every 2 s', 'All strikes build Static and share damage equally'] } },
  nature: {
    l: { n: 'Leaf Blade', d: 'Tap: shoots a Leaf Blade. Passive ({Blossom}): attacks stack {Buds}; on the 3rd stack it {blossoms} for 20% of the total of those 3 attacks and {heals} you 10% of that blossom damage', s: ['Leaf Blade stacks Buds on hit', 'Hold 0.5 s on ground: grows a 50 HP Tree Summon (20% full mana, reduces max mana while alive, max 3)'],
      h: { n: 'Tree Summon', d: 'Hold 0.5 s on the ground: grows a 50 HP Treant (costs 20% full mana, temporarily reduces max mana per active summon, max 3)' } },
    r: { n: 'Seed', d: '{Heals} 50% of missing health instantly and immediately starts regular health regeneration without waiting 3 s out of combat', s: ['50% missing health healed at once', 'Instant regular regen (no 3 s wait)'] },
    x: { n: 'Druid Spirits', d: 'Summons 3 {Druid} spirits (Regen, Attack, Defense) for 10 s and enhances all abilities by 25%', s: ['Defense spirit: -15% damage taken & reflects projectiles', 'Enhances Leaf Blade, Blossom, Tree Summons, and Seed for 10 s'] } },
  shadow: {
    l: { n: 'Shadow Bolt', d: 'Shoots a bolt of darkness. Hold up to 0.5 s: a bigger bolt', s: ['A hit {curses} the foe: damage that skips the {bubble}, 1/s deepening to 3/s while you keep hitting', 'The {curse} deepens to 5/s; a foe that dashes takes the rest at once (×1.5)'],
      h: { n: '', d: 'Hold up to 0.5 s: a bigger Shadow Bolt — full, about 2× a tap' } },
    r: { n: 'Soul Orbs', d: 'Three void orbs circle you for 8 s; your next 3 left clicks hit 8 harder', s: ['Costs 5% of your max {health} (never below 20); each orb hit {heals} you what it dealt', 'The orbs {drain} foes within 8 m (or wither nearby grass and trees) and {heal} you'] },
    x: { n: 'Dead of Night', d: 'Darkness follows you for 15 s: deepening damage, up to 6 undead rising to fight for you, and the Void Lich King', s: ['Up to 6 undead; darkness lasts 15 s', 'The Void Lich King rises: your undead are 50% tougher and hit 50% harder'] } },
  light: {
    l: { n: 'Smite', d: 'Instant piercing bolts of light. Hold 0.5 s: a Sunbeam where you aim', s: ['Each hit {fractures} the foe for 4 s, up to 5: their {bubble} loses 8 defense a crack and mends only to 70%', 'At 5 a hit {blinds} them for 1.5 s and lights them for 5 s: seen through walls and on the map'],
      h: { n: 'Sunbeam', d: 'Hold up to 0.5 s: a pillar of light falls where you aim, up to 3 m round for up to 3 s, hurting foes every ¼ s' } },
    r: { n: 'Radiance', d: 'For 6 s a golden halo soaks hits and 45% of Smite hits call down a sword of light (12, skips {bubble})', s: ['Swords on 45% of hits', 'The swords skip the {bubble}'] },
    x: { n: 'Judgement', d: 'Call Judgement for 3 s — a {shield} of 110 rises while you call; then pillars hit the 6 nearest foes within 180 m (40) plus falling swords (40)', s: ['5 foes and falling swords: 40 more; 80 shield', '6 foes; 110 shield while calling (3 s)'] } },
  wind: {
    l: { n: 'Wind Blade', d: 'Quick blades that cut every foe in a line. Hold up to 0.5 s: a mini-tornado', s: ['Razor blades cut every foe in a line', 'Blades 50% stronger and 40% faster; every 4th hit on a foe within 3 s blows it back'],
      h: { n: 'Mini-Tornado', d: 'Hold 0.3 s+ (0.5 s full): sends a mini-tornado 29 m along the ground that throws foes up' } },
    r: { n: 'Wind Barrier', d: 'Always on: a soft wind round you; your {bubble} gains +20 defense', s: ['Right click dashes you 13 m; the wind cuts foes you pass: 10', 'Two dashes in store, each back in 15 s; every hit you land takes 0.5 s off'] },
    x: { n: 'Tornado', d: 'A tornado chases the nearest foe for 12 s: 4/s within 12 m; throws up foes at its heart and flings gale debris (9 each)', s: ['9 m wide for 10 s; flings gale debris onto nearby foes (9 each)', '12 m for 12 s; foes near it are 30% {slower}'] } },
  water: {
    l: { n: 'Water Jet', d: 'Jets of water that {soak} foes. Hold 0.5 s: a Torrent that shoves them back', s: ['Within 8 m it sprays five droplets', 'Beyond 25 m a thin jet under pressure: 25% harder, through two foes'],
      h: { n: 'Torrent', d: 'Hold 0.5 s: a jet of water streams 25 m to the first foe for as long as you hold — every ½ s it hits, shoves them back and {soaks} them' } },
    r: { n: 'Healing Rain', d: 'A rain cloud where you aim for 12 s, 12 m round: under it you hit 15% harder and {heal}; foes are {soaked}', s: ['It falls 18 m round', 'It falls 24 m round'] },
    x: { n: 'Tidal Wave', d: 'A wall of water rolls 36 m the way you aim, sweeping up every foe (40, or 60 fed by water)', s: ['Stronger and wider; lakes, rivers and the sea join it', 'A water dragon bursts up beside you and fights for 15 s'] } },
  earth: {
    l: { n: 'Stone Bullet', d: 'A heavy stone that drops over distance. Hold up to 0.5 s: a bigger, faster stone', s: ['A stone that lands rolls on about 10 m and hits the first foe for 60% — jump it', 'A hit cracks the ground; 0.8 s later it bursts: 50% of the hit within 2.5 m'],
      h: { n: '', d: 'Hold up to 0.5 s: a bigger, faster stone — full, about 2× a tap' } },
    r: { n: 'Stone Skin', d: 'Three plates cover you for 6 s (hold for five); each {soaks} incoming hits, then falls', s: ['While you wear a plate your stones hit 20% harder', 'Right click again, or let it run out: the plates fly off as stones, 8 each'] },
    x: { n: 'Quicksand', d: 'The ground where you aim turns to quicksand for 8 s: foes sink, are {slowed} and hurt; stay in it and it {holds} you', s: ['Wider and longer; its heart caves in, pulling foes to the hole', 'A sandworm bursts out and fights for you for 12 s'] } }
};
/* the key words' colours (the first that matches a {word}); a percentage is bold white */
const KW9412 = [
  [/^bubbles?$/i, '#5fdcff'], [/^(burn|burns|burning|flamethrower)$/i, '#ff9a4d'], [/^(chill|chills|slow|slower|slowed|snow|black ice|slip)$/i, '#aee3ff'],
  [/^(root|holds|bud|buds|treant)$/i, '#b8e86a'], [/^(blossom|blossoms)$/i, '#ff9bd0'], [/^(druid|spirits?)$/i, '#7dff9a'], [/^(heal|heals|healing)$/i, '#6ff0a8'], [/^health$/i, '#7ee08a'], [/^mana$/i, '#9fa8ff'], [/^(soak|soaks|soaked|shields?)$/i, '#ffd36e'],
  [/^(curse|curses|drain)$/i, '#c99bff'], [/^(gravity well|explodes)$/i, '#d6b4ff'], [/^(energize|energetic|static)$/i, '#ffe36e'],
  [/^(fracture|fractures|fractured|cracks?|blind|blinds|blinded)$/i, '#ffe9a0'], [/^(black hole|pulls|pulled|blink|fly|flies|arcana|echo|echoes|mana missile|mana beam)$/i, '#d6b4ff']   
];
function kwCol9412(w) { for (const [r, c] of KW9412) if (r.test(w)) return c; return '#ffffff'; }
/* a line cut into runs: { t: text, c: colour or null, b: bold, v: [values], } — {word}, [a|b|c], a percentage */
function runs9412(s) {
  const out = [], re = /\{([^}]+)\}|\[([^\]]+)\]|([+−-]?\d+(?:\.\d+)?%)/g; let i = 0, m;
  while ((m = re.exec(s))) {
    if (m.index > i) out.push({ t: s.slice(i, m.index) });
    if (m[1]) out.push({ t: m[1], c: kwCol9412(m[1]), b: 1 }); else if (m[2]) out.push({ v: m[2].split('|') }); else out.push({ t: m[3], c: '#ffffff', b: 1 });
    i = re.lastIndex;
  }
  if (i < s.length) out.push({ t: s.slice(i) });
  return out;
}
/* the words of el's button k ('l', 'r', 'x'): its name, its line, its steps */
function words9412(el, k) { const W = WORDS9412[el]; return W ? W[k] : null; }
function spellName9412(el, k) { const W = words9412(el, k); return W ? W.n : ''; }
/* a line as HTML at step ph (1-3: the step you have — what lies beyond it is grey) */
function lineHtml9412(s, ph) {
  return runs9412(s).map(r => r.v ? pvHtml9412(r.v, ph)
    : r.c ? `<span class="kw9412" style="--k:${r.c}">${esc(r.t)}</span>` : esc(r.t)).join('');
}
/* a number that grows by step: the one at your step white, those you passed plain, those to come grey */
function pvHtml9412(V, ph) { return V.map((v, i) => `<span class="pv9412${i + 1 === ph ? ' now' : i + 1 < ph ? ' had' : ''}">${esc(v)}</span>`).join('<span class="pvs9412">/</span>'); }
/* a line as plain words at step ph (a number that grows by step: the one at ph) */
function plain9412(s, ph) { return runs9412(s).map(r => r.v ? r.v[clamp((ph | 0) || 1, 1, r.v.length) - 1] : r.t).join(''); }
/* the whole description as HTML */
function spellHtml9412(el, k, ph, o) { return SHEET96[el] && SHEET96[el][k] ? sheet96(el, k, o) : ''; }   /* a spell's words: its sheet (2180) */
/* what step ph (2 or 3) adds */
/* m's step on its button k: 1-3 (an ultimate: its parts, 0 while locked) */
function step9412(m, k) { return k === 'x' ? (ultOwned68(m) ? m.u68.own.length : 0) : clamp(slotT67(m, k)[1] | 0, 1, 3); }
/* the names and the short words every other place reads (SP's, ULT66's): set once, at start-up, from the table above */
for (const el in WORDS9412) {
  const W = WORDS9412[el], T = tree67(el); if (!T) continue;
  for (const k of PK67) { const id = T[k][0] && T[k][0].id; if (id && SP[id]) { SP[id].name = W[k].n; SP[id].desc = plain9412(W[k].d, 1); } }
  T.x.forEach((M, i) => { const U = ULT66[M.id]; if (U) { U.name = W.x.n; U.desc = plain9412(i ? W.x.s[i - 1] : W.x.d, i + 1); } });
}

/* ---------- each left click's hold (h) — its name and its line ---------- */
/* el's hold: { n: its name (the spell's own when it is the same bolt held), d: its line } */
function holdWords9413(el) { const S = SHEET96[el] && SHEET96[el].l; if (!S) return null; const h = S.h || { n: '', d: '' }; return { n: h.n || S.n, d: plain96(el, h.d), own: !!h.n }; }
/* ---------- the kill feed names the spell (its one name), not a step or a part — a creature keeps its own (a Bear, the Lich) ---------- */
const KILL9413 = { fpool949: ['fire', 'x'], slip87: ['frost', 'l'], iceSpike87: ['frost', 'l'], snow949: ['frost', 'x'], zeus88: ['storm', 'x'],
  bud76: ['nature', 'l'], tree99: ['nature', 'l'], curse76: ['shadow', 'l'], decay76: ['shadow', 'l'], drain76: ['shadow', 'r'], dome76: ['shadow', 'x'],
  lsword88: ['light', 'r'], sunfire88: ['light', 'x'], gsword88: ['light', 'x'], jsword89: ['light', 'x'],
  debris78: ['wind', 'x'], eye88: ['wind', 'x'], tailcut88: ['wind', 'r'], sink88: ['earth', 'x'] };
for (const key in KILL9413) { const [el, k] = KILL9413[key]; if (WULT_NAME[key] !== undefined) WULT_NAME[key] = spellName9412(el, k); }
//# sourceURL=game/9-ui/2100_v94_12_spell-words.js

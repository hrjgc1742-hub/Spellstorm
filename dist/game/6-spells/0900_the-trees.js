/* ===== 0900_the-trees.js · 6 Spell Engine ===== */ 'use strict';
/* ===== the trees ===== */
/* (the draft trees' weapon-form ultimates, fu68 and ux76, went with Earth's draft — every element has its own ultimate…) */
/* each button: the element's classic spell (the default) and two options (the game rule) */
/* ONE LINE a button for every element */
/* (Wind is Rodzell's own line now; Gale, Updraft, Long Stride, Slipstream and the Gale Tunnel, Tornado and Roaming…) */
/* (Water is Rodzell's own line now; Drench, Tidecall, the old Cleanse and Downpour and the Torrent Jet, Tide Moon and…) */
/* (Earth is Rodzell's pick now; Sunder, Shrapnel, Rampart, Rockburst and the Fault Ray, Earthquake and Earthfall…) */
/* the default of each button is the first path of its row: the spells a match starts with, the Academy's first column */
for (const el of EL11) { const T = TREE67[el]; BOOK38[el].l = T.l[0].id; BOOK38[el].r = T.r[0].id; }
BASICS.length = 0; COMBOS.length = 0; for (const el of EL11) { BASICS.push(BOOK38[el].l); COMBOS.push(BOOK38[el].r); }

/* ---------- bots: when to use Echo ---------- */
//# sourceURL=game/6-spells/0900_the-trees.js

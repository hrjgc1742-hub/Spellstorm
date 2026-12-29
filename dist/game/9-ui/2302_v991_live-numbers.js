/* ===== 2302_v991_live-numbers.js · 9 UI, Screens & Sound ===== */ 'use strict';
/* ===== Every number on a card is the one you deal ===== */
function fx991(el, k, q) { const L = TREE67[el] && TREE67[el][k] && TREE67[el][k][0], F = L && L.fx; let v = 0; if (F) for (const ph in F) if (F[ph] && F[ph][q]) v += F[ph][q]; return v; }   /* (a line's trick at its top: the whole kit) */
const kp991 = (p, k) => p ? K99(p, k) : 1;
Object.assign(LIVE96, {
  chill: p => Math.round((1 - CHILL76) * 100 * kp991(p, 'l')) + '%',
  enRun: p => Math.round((EN88.run + fx991('storm', 'r', 'hyp')) * 100 * kp991(p, 'r')) + '%',
  enDmg: p => Math.round(EN88.dmg * 100 * kp991(p, 'r')) + '%',
  heavy: p => Math.round(fx991('earth', 'r', 'heavy78') * 100 * kp991(p, 'r')) + '%',
  slip: p => fmt96(ICE87.ice.dmg * gearK96(p, 1, 1)),
  spike: p => fmt96(ICE87.spk.dmg * gearK96(p, 1, 1)),
  wardx: p => fmt96(WARD9411.base * Math.pow(WARD9411.ph, 2) * (p && ultOwned68(p) ? K99(p, 'x') : 1))
});
NUM96.light.sb[2] = NUM96.light.sbT[2] = 1; NUM96.water.rainheal[2] = 1;
const ULTKEYS991 = { arcane: ['bite', 'biteTot', 'ray', 'boom', 'boomE', 'utot'], fire: ['mini', 'met', 'wave', 'utot'], frost: ['wave', 'snow', 'tap', 'utot'], storm: ['strike', 'zeus', 'utot'],
  nature: ['spirit', 'utot'], shadow: ['dome', 'claw', 'lich', 'utot'], light: ['judge', 'jsword'], wind: ['tor', 'rock', 'utot'], water: ['wave', 'waveF', 'drg', 'utot'],
  earth: ['qs', 'sink', 'worm', 'utot'] };
for (const el in ULTKEYS991) for (const k of ULTKEYS991[el]) if (NUM96[el] && NUM96[el][k]) NUM96[el][k][2] = 'x';
//# sourceURL=game/9-ui/2302_v991_live-numbers.js

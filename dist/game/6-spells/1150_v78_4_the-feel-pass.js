/* ===== 1150_v78_4_the-feel-pass.js · 6 Spell Engine ===== */ 'use strict';
/* ===== the feel pass ===== */

/* ---------- the left click's pace ---------- */
const LC78 = [0.5, 0.4, 0.3], LCK78 = {};
for (const el in BOOK38) { const id = BOOK38[el].l, s = SP[id]; if (!s || !(s.cd > 0) || LCK78[id]) continue; LCK78[id] = LC78[0] / (s.cd * 0.6); s.cost *= LCK78[id]; }
function lcK78(m) { return (m && m.load && LCK78[m.load.basic]) || 0; }
function lcCd78(m) { const st = slotT67(m, 'l')[1] | 0; return LC78[clamp(st || 1, 1, 3) - 1]; }
/* after a tap (castSlotRun) */
function lcPace78(m) {
  const s = SP[m.load.basic], lv = (m.lv && m.lv.basic) || 1;
  if (s && m.cd.basic > 0) m.cd.basic *= lcCd78(m) / (s.cd * (LV_CD[lv - 1] || 1) * 0.6);
}

/* ---------- a button that isn't ready shakes (a UI clock: pauses and new matches don't touch it) ---------- */
const SHK78 = {};
const uiNow78 = () => performance.now() / 1000;
function shake78(k) { SHK78[k] = uiNow78(); }
function shk78(k) { const t = uiNow78() - (SHK78[k] === undefined ? -9 : SHK78[k]); return t >= 0 && t < 0.34 ? Math.sin(t * 58) * 4.5 * (1 - t / 0.34) : 0; }
const MANAF78 = { t: -9 };   /* the mana bar flashes when a cast is short of mana */

/* ---------- how far a button is upgraded, as its border ---------- */
const LVC78 = ['#f1eeff', '#62dc62', '#56a0ff', '#b878ff', '#ffc640'];   /* white I · green II · blue III · violet boosted · gold full */
function ultIdx78(p) { return ultOwned68(p) ? 4 : -1; }   /* (owned is all three parts: gold) */

/* ---------- the layout of the bottom of the screen (drawBottom) ---------- */
const HL78 = { S: 54, R: 27, RQ: 27, g: 14 };   /* (v2.14: four boxes, one size — R and RQ half of it, the Dash's and the ultimate's) */
function hudL78() {
  const L = HL78, S = L.S, R = L.R, RQ = L.RQ, g = L.g, W = 2 * R + 2 * S + 2 * RQ + 3 * g, x = Math.round((HW - W) / 2);
  L.sy = HH - S - 30; L.cy = L.sy + S / 2;
  L.bx = x + R; L.wx = L.bx; L.lx = L.bx + R + g;   /* (the Reflect button is gone — Blink, left click, right click, Q) */ L.rx = L.lx + S + g; L.qx = L.rx + S + g + RQ;
  return L;
}

/* ---------- buffs and debuffs above health ---------- */
/* each: what it is (an icon key: a spell's id draws its own HUD icon, 'g:...' a small glyph) */
const ST78 = [
  { k: 'p6echo', t: p => p.echo27 > G.time ? p.echo27 - G.time : 0 },                                /* Echo (Arcane) */
  { k: 'p6orbit', t: p => p.fskinT > G.time ? p.fskinT - G.time : 0 },                               /* Fireskin (Fire) */
  { k: 'p6frost', t: p => p.ice87 && p.ice87.c.some(q => q.up) ? 1 : 0, n: p => p.ice87 ? p.ice87.c.filter(q => q.up).length : 0 },   /* Snowflake Shield (Frost) */
  { k: 'holyShield', t: p => p.rad88 > G.time ? p.rad88 - G.time : 0 },                              /* Radiance (Light) */
  { k: 'overcharge', t: p => p.overT },                                                          /* Energize (Storm) */
  { k: 'regrowth', t: p => p.seedRegenT > G.time ? p.seedRegenT - G.time : 0 },   /* Seed instant regen */
  { k: 'u12wtree', t: p => faeOn88(p) ? p.fae9411.dur - p.fae9411.t : 0 },   /* Druid Spirits */
  { k: 'p6dorb', t: p => { const O = p.dorb76; return O && !O.done && O.t < O.life ? O.life - O.t : 0; }, n: p => p.dorb76 ? p.dorb76.F.filter(f => f.st === 0).length : 0 },
  { k: 'g:heal25', t: p => p.hot25 > 0 ? p.hot25 / (IT25.heal[0] / IT25.heal[1]) : 0 },     /* a Healing Draught at work (0395) */
  { k: 'g:haste', t: p => (elx25(p, 'swift') ? p.elxT25 - G.time : 0) },                     /* elixirs */
  { k: 'g:fury25', t: p => (elx25(p, 'fury') ? p.elxT25 - G.time : 0) },
  { k: 'g:stone25', t: p => (elx25(p, 'stone') ? p.elxT25 - G.time : 0) },
  { k: 'g:shield', t: p => p.barrier > 0.5 ? p.barrierT : 0 },                                   /* a barrier (Holy Shield, ...) */
  { k: 'stoneWall', t: p => p.skin78 ? p.skin78.end - G.time : 0, n: p => p.skin78 ? p.skin78.n : 0 },   /* Stone Skin: plates */
  { k: 'fireBolt', bad: 1, t: p => p.burnT },                                                    /* burning */
  { k: 'iceShard', bad: 1, t: p => p.chillT76 },                                                    /* chilled (Frostbite's stacks went with it) */
  { k: 'g:slow', bad: 1, t: p => p.chillT76 > 0 ? 0 : p.slowT },                                /* slowed (not by frost: that is the frost icon) */
  { k: 'g:root', bad: 1, t: p => p.rootT },
  { k: 'g:nocast', bad: 1, t: p => p.disarm21 - G.time },
  { k: 'thornDart', bad: 1, t: p => { let b = 0; if (p.buds76) for (const E of p.buds76.values()) if (!E.done) b = Math.max(b, NAT76.budDur - E.t); return b; }, n: p => { let n = 0; if (p.buds76) for (const E of p.buds76.values()) if (!E.done) n += E.n; return n; } },
  { k: 'shadowBolt', bad: 1, t: p => p.curse76 && !p.curse76.done ? p.curse76.left : 0 },   /* cursed */
  { k: 'lightBolt', bad: 1, t: p => p.spot77 - G.time },                                         /* in the Spotlight: seen through walls */
  { k: 'g:frac', bad: 1, t: p => fracLeft98(p), n: p => fracN98(p) },                            /* Fracture — your bubble's cracks (a number: how many) */
  { k: 'g:blind', bad: 1, t: p => blind98(p) ? p.blind98 - G.time : 0 },                          /* blinded */
  { k: 'windBlade', bad: 1, t: p => Math.max(p.wsw78 - G.time || 0, p.lift78 && !p.onGround && G.time - p.lift78.t < WND78.air ? WND78.air - (G.time - p.lift78.t) : 0) },   /* windswept, thrown up */
  { k: 'waterJet', bad: 1, t: p => p.bub21 ? p.bub21.dur - p.bub21.t : p.soakT },               /* soaked; in a bubble */
];
const STM78 = new Map();   /* the longest each one has had since it began: its timer bar */
function statusList78(p) {
  const out = [];
  for (const S of ST78) {
    let t = 0; try { t = +S.t(p) || 0; } catch (e) { t = 0; }
    if (!(t > 0.02)) { STM78.delete(S); continue; }
    const mx = Math.max(STM78.get(S) || 0, t); STM78.set(S, mx);
    out.push({ S, f: clamp(t / mx, 0, 1), n: S.n ? S.n(p) | 0 : 0 });
  }
  out.sort((a, b) => (a.S.bad | 0) - (b.S.bad | 0));   /* yours first, then what is on you */
  return out;
}
function drawStatus78(p, x, y) {
  const L = statusList78(p), I = 22, gap = 4; let px = x, prevBad = 0;
  for (const it of L.slice(0, 14)) {
    if (it.S.bad && !prevBad && px > x) px += 6; prevBad = it.S.bad | 0;
    const rim = it.S.bad ? '#ff6b6b' : '#7dea8a';
    box14(hx, px, y, I, { line: it.S.bad ? 'rgba(255,107,107,0.45)' : 'rgba(125,234,138,0.45)' });   /* (a box since v2.14; the line along its foot is its time left) */
    if (it.S.k.startsWith('g:')) glyph78(it.S.k.slice(2), px + I / 2, y + I / 2, I * 0.36); else hudIcon18(it.S.k, px + I / 2, y + I / 2, I * 0.3);
    hx.fillStyle = rim; hx.fillRect(px + 2, y + I - 3, (I - 4) * clamp(it.f, 0, 1), 2);   /* the time left */
    if (it.n > 0) { const s = String(it.n); txt(s, px + I - 1, y + 4, 10, '#fff', 'right', 900); }
    px += I + gap;
  }
}
/* the small glyphs (drawn on the HUD, radius s) */
function glyph78(k, x, y, s) {
  const c = hx; c.save(); c.translate(x, y); c.lineCap = 'round'; c.lineJoin = 'round'; c.lineWidth = Math.max(1.6, s * 0.22);
  switch (k) {
    case 'abs': c.strokeStyle = '#b48cff'; for (const r of [1, 0.55]) { c.beginPath(); c.arc(0, 0, s * r, 0, TAU); c.stroke(); } c.fillStyle = '#e4d6ff'; c.beginPath(); c.arc(0, 0, s * 0.2, 0, TAU); c.fill(); break;
    case 'shield': c.fillStyle = '#ffe9a8'; c.beginPath(); c.moveTo(0, -s); c.lineTo(s * 0.85, -s * 0.6); c.lineTo(s * 0.7, s * 0.3); c.lineTo(0, s); c.lineTo(-s * 0.7, s * 0.3); c.lineTo(-s * 0.85, -s * 0.6); c.closePath(); c.fill(); break;
    case 'wing': c.fillStyle = '#fff3c4'; for (const d of [-1, 1]) { c.beginPath(); c.moveTo(0, s * 0.3); c.quadraticCurveTo(d * s * 1.1, -s * 0.2, d * s * 1.05, -s * 0.95); c.quadraticCurveTo(d * s * 0.7, -s * 0.2, 0, s * 0.3); c.fill(); } break;
    case 'haste': c.strokeStyle = '#9ff2b0'; for (const o of [-0.45, 0.25]) { c.beginPath(); c.moveTo(o * s - s * 0.3, -s * 0.7); c.lineTo(o * s + s * 0.35, 0); c.lineTo(o * s - s * 0.3, s * 0.7); c.stroke(); } break;
    case 'ward': c.strokeStyle = '#ffe2a0'; c.beginPath(); c.arc(0, s * 0.1, s * 0.75, Math.PI * 1.15, Math.PI * 2.1); c.stroke(); c.fillStyle = '#ffe2a0'; c.beginPath(); c.moveTo(-s * 0.7, -s * 0.6); c.lineTo(-s * 0.75, s * 0.15); c.lineTo(-s * 0.1, -s * 0.2); c.closePath(); c.fill(); break;
    case 'slow': c.strokeStyle = '#9fd8ff'; for (const o of [-0.4, 0.25]) { c.beginPath(); c.moveTo(-s * 0.7, o * s - s * 0.3); c.lineTo(0, o * s + s * 0.35); c.lineTo(s * 0.7, o * s - s * 0.3); c.stroke(); } break;
    case 'frozen': c.fillStyle = 'rgba(190,235,255,0.85)'; c.strokeStyle = '#ffffff'; c.lineWidth = 1.2; c.beginPath(); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + Math.PI / 6; c.lineTo(Math.cos(a) * s, Math.sin(a) * s); } c.closePath(); c.fill(); c.stroke(); break;
    case 'root': c.strokeStyle = '#b6f59a'; for (const d of [-0.5, 0, 0.5]) { c.beginPath(); c.moveTo(d * s, -s); c.quadraticCurveTo(d * s + s * 0.35, 0, d * s, s); c.stroke(); } c.beginPath(); c.moveTo(-s, s * 0.15); c.lineTo(s, s * 0.15); c.stroke(); break;
    case 'stun': c.fillStyle = '#ffe27a'; starPath(c, 0, 0, s, 5, 0.45); c.fill(); break;
    case 'heal25': c.strokeStyle = '#ff7a82'; c.lineWidth = Math.max(2, s * 0.36); c.beginPath(); c.moveTo(-s * 0.7, 0); c.lineTo(s * 0.7, 0); c.moveTo(0, -s * 0.7); c.lineTo(0, s * 0.7); c.stroke(); break;
    case 'fury25': c.fillStyle = '#ff9a3a'; c.beginPath(); c.moveTo(0, -s); c.quadraticCurveTo(s * 0.9, -s * 0.1, s * 0.45, s * 0.8); c.lineTo(-s * 0.45, s * 0.8); c.quadraticCurveTo(-s * 0.9, -s * 0.1, 0, -s); c.fill(); break;
    case 'stone25': c.fillStyle = '#d2b48a'; c.beginPath(); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU - Math.PI / 2; c.lineTo(Math.cos(a) * s * 0.9, Math.sin(a) * s * 0.9); } c.closePath(); c.fill(); break;
    case 'nocast': c.strokeStyle = '#ff9a7a'; c.beginPath(); c.arc(0, 0, s * 0.85, 0, TAU); c.stroke(); c.beginPath(); c.moveTo(-s * 0.6, s * 0.6); c.lineTo(s * 0.6, -s * 0.6); c.stroke(); break;
    case 'frac': c.strokeStyle = '#ffe28a'; c.beginPath(); c.arc(0, 0, s * 0.85, 0, TAU); c.stroke(); c.lineWidth = Math.max(1.2, s * 0.16); c.beginPath(); c.moveTo(-s * 0.15, -s * 0.85); c.lineTo(s * 0.12, -s * 0.25); c.lineTo(-s * 0.2, s * 0.15); c.lineTo(s * 0.1, s * 0.85); c.moveTo(s * 0.12, -s * 0.25); c.lineTo(s * 0.6, -s * 0.1); c.stroke(); break;   /* (a cracked bubble) */
    case 'blind': c.strokeStyle = '#fff3c4'; c.beginPath(); c.moveTo(-s, 0); c.quadraticCurveTo(0, -s * 0.9, s, 0); c.quadraticCurveTo(0, s * 0.9, -s, 0); c.stroke(); c.beginPath(); c.moveTo(-s * 0.8, s * 0.8); c.lineTo(s * 0.8, -s * 0.8); c.stroke(); break;
  }
  c.restore();
}

/* ---------- (Blossom replaced flat bud override in 1090) ---------- */

/* ---------- the skyship's camera (: boarding, lookInput) ---------- */
const SHIPCAM78 = { p0: -1.0, lo: -1.3, hi: -0.7 };

/* ---------- boarding: your mage shrinks into the light (teleTick71; after computePose) ---------- */
/* the boarding's glows (built with the frame's effects — buildFX — as sprites only live for the frame they are built in) */
//# sourceURL=game/6-spells/1150_v78_4_the-feel-pass.js

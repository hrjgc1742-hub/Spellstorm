/* ===== 0395_belt-items.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Items you carry (v2.25): a belt of four — draughts, elixirs and tools — and gear with a perk and a wear that fades it ===== */

/* ---------- what there is (w: how often it is found) ---------- */
const ITEM25 = {
  heal: { cat: 'draught', name: 'Healing Draught', col: [0.95, 0.22, 0.26], max: 3, use: 0.8, w: 22, what: 'heals 60 health over 4 s' },
  mana: { cat: 'draught', name: 'Mana Draught', col: [0.3, 0.52, 1], max: 3, use: 0.4, w: 18, what: 'all your mana back at once' },
  bub: { cat: 'draught', name: 'Bubble Draught', col: [0.5, 0.92, 1], max: 2, use: 0.8, w: 10, what: 'your bubble whole again, even a broken one (you need a cape)' },
  swift: { cat: 'elixir', name: 'Swift Elixir', col: [0.42, 1, 0.5], max: 2, use: 0.5, w: 7, what: 'you run 30% faster for 12 s' },
  fury: { cat: 'elixir', name: 'Fury Elixir', col: [1, 0.46, 0.12], max: 2, use: 0.5, w: 7, what: 'your spells deal 20% more for 12 s' },
  stone: { cat: 'elixir', name: 'Stoneskin Elixir', col: [0.78, 0.66, 0.46], max: 2, use: 0.5, w: 6, what: 'you take 25% less damage and half the knockback for 12 s' },
  blink: { cat: 'tool', name: 'Blink Stone', col: [0.72, 0.46, 1], max: 2, toss: 1, w: 6, what: 'throw it — you appear where it lands' },
  smoke: { cat: 'tool', name: 'Smoke Vial', col: [0.62, 0.64, 0.7], max: 2, toss: 1, w: 6, what: 'a cloud for 9 s that rivals cannot see into or through' },
  ward: { cat: 'tool', name: 'Ward Totem', col: [1, 0.84, 0.4], max: 1, toss: 1, w: 4, what: 'a dome for 6 s — spells from outside cannot get in' },
  rope: { cat: 'tool', name: 'Grapple Rope', col: [0.82, 0.66, 0.42], max: 3, w: 6, what: 'aim at a wall, a cliff or a roof within 30 m — it pulls you there' },
  kit: { cat: 'tool', name: 'Mending Kit', col: [0.85, 0.66, 0.38], max: 2, use: 1.4, w: 8, what: 'mends all your gear by 60%' }
};
const ITK25 = Object.keys(ITEM25), ITW25 = ITK25.reduce((a, k) => a + ITEM25[k].w, 0);
const IT25 = { slow: 0.6, heal: [60, 4], elix: 12, swift: 1.3, fury: 1.2, stone: 0.75, knock: 0.5, kit: 60,
  toss: { far: 32, g: 22, v: 16 }, smoke: { r: 6.5, life: 9 }, ward: { r: 4.5, life: 6 }, rope: { far: 30, v: 24, life: 1.6 }, forge: 3,
  find: { ground: 90, poi: 0.6, chest: [[1, 1], [1, 2], [2, 3]] } };
const BELTKEY25 = ['item1', 'item2', 'item3', 'item4'];
const BELT25 = { press: -1, aim: -1 };   /* the player's keys: a press waiting, the slot being aimed */

/* ---------- gear: a perk (Blue and up may have one, Gold and Red always), and a wear (100 → 0) ---------- */
const PERK25 = {
  cape: { ember: ['Emberweave', 'burns on you last half as long'], storm: ['Stormproof', 'the storm hurts you 40% less'], mend: ['Quickmend', 'a broken bubble is back in 8.25 s'] },
  hat: { sage: ['Sage\'s', 'spells recharge 15% faster'], thrift: ['Thrifty', 'spells cost 15% less mana'], seer: ['Seer\'s', 'rivals within 30 m show on your map'] },
  relic: { echo: ['Echoing', 'a kill fills your mana at once'], leech: ['Leeching', '8% of the damage you deal heals you'] },
  boots: { blink: ['Blinkstep', 'your dash is back in 4.15 s'], feather: ['Featherstep', 'you jump 35% higher'], anchor: ['Anchored', 'knockback on you is halved'] }
};
const PK25 = { odds: [0, 0, 0.4, 0.75, 1, 1], ember: 0.5, storm: 0.6, mend: 0.55, sage: 1.15, thrift: 0.85, seer: 30, leech: 0.08, dash: 0.7, jump: 1.35, anchor: 0.5 };
/* what wears a piece: the cape the hits its bubble soaks, the hat the damage it adds to, the boots flight and dashes, the ring the time it gives back */
const WEAR25 = { cape: 1 / 8, hat: 1 / 10, fly: 1, dash: 2, ring: 0.35, warn: 25 };

function rollPerk25(slot, tier) { const P = PERK25[slot]; if (!P || Math.random() >= (PK25.odds[tier | 0] || 0)) return null; const k = Object.keys(P); return k[Math.floor(Math.random() * k.length)]; }
function perk25(m, slot) { const g = m && m.gear16; return g && g[slot] && g.pk ? g.pk[slot] || null : null; }
function hasPerk25(m, slot, id) { return perk25(m, slot) === id; }
function durOf25(m, slot) { const g = m && m.gear16, d = g && g.dur && g.dur[slot]; return d === undefined ? 100 : d; }
function gearLabel25(slot, rk, pk) { const P = pk && PERK25[slot] && PERK25[slot][pk], n = gearName16(slot, rk); return P ? `${P[0]} ${slot === 'cape' ? 'Cape' : n}` : n; }
function gearWhat25(slot, t, rk, pk) { const P = pk && PERK25[slot] && PERK25[slot][pk], w = GEAR16[slot].what(TIER16[t].v, t, rk); return P ? `${w} · ${P[1]}` : w; }
function wear25(m, slot, a) {
  const g = m && m.gear16; if (!g || !g[slot] || !g.dur || !(a > 0) || m.isMon) return;
  const d0 = durOf25(m, slot), d = d0 - a; g.dur[slot] = d;
  /* low durability shows on the left HUD wear bar */
  if (d > 0) return;
  const was = gearLabel25(slot, g.rk, g.pk[slot]), t = g[slot] - 1;   /* worn out: its magic fades a rarity and it is whole again; a Green piece falls apart */
  g.dur[slot] = 100;
  if (t < 1) { g[slot] = 0; g.pk[slot] = null; if (slot === 'relic') g.rk = null; if (slot === 'cape') m.shieldMax = m.shield = 0; }
  else { g[slot] = t; if ((PK25.odds[t] || 0) <= 0) g.pk[slot] = null; }   /* (the bubble is 100 on every cape: only its defense fades) */
  regear39(m);
  if (m.isPlayer) { sfx('shieldBreak', m.pos); toast(t < 1 ? `<span style="color:#ff8a7a">Your ${was} fell apart</span>` : `Your ${was} faded to <span style="color:${TIER16[t].css}">${TIER16[t].name}</span>`); }
}
/* does m take this piece by walking over it? a better one, unless it would cost a perk or change your kind of ring (then E: swap25) */
function gearUp25(m, L) {
  const g = m.gear16 || {}, t = g[L.slot] | 0, pk = perk25(m, L.slot);
  if (!t) return true;
  if (L.slot === 'relic' && L.rk !== g.rk && (m.isPlayer || L.tier <= t)) return false;
  if (L.tier !== t) return L.tier > t && (!m.isPlayer || !pk || !!L.pk);
  return L.pk ? !pk : !pk && (L.dur || 100) >= durOf25(m, L.slot) + 25;
}
function mend25(m, a) { const g = m && m.gear16; let n = 0; if (g && g.dur) for (const s of GSLOTS16) if (g[s] && durOf25(m, s) < 100) { g.dur[s] = Math.min(100, durOf25(m, s) + a); n++; } return n; }
function worn25(m) { let w = 1; const g = m && m.gear16; if (g) for (const s of GSLOTS16) if (g[s]) w = Math.min(w, durOf25(m, s) / 100); return w; }

/* ---------- the belt: four slots, keys 1 to 4; one kind a slot, a few of it ---------- */
function beltNew25(m) { m.belt25 = [null, null, null, null]; m.belt25.sel = 0; m.use25 = null; m.elxK25 = null; m.elxT25 = 0; m.hot25 = 0; m.rope25 = null; }
function beltRoom25(m, k) { const B = m.belt25; if (!B || !ITEM25[k]) return -1; let free = -1; for (let i = 0; i < B.length; i++) { const s = B[i]; if (s && s.k === k && s.n < ITEM25[k].max) return i; if (!s && free < 0) free = i; } return free; }
function beltAdd25(m, k, n) { while (n > 0) { const i = beltRoom25(m, k); if (i < 0) break; const B = m.belt25; if (!B[i]) B[i] = { k, n: 0 }; const a = Math.min(n, ITEM25[k].max - B[i].n); B[i].n += a; n -= a; } return n; }
function beltFind25(m, k) { const B = m.belt25; if (B) for (let i = 0; i < B.length; i++) if (B[i] && B[i].k === k) return i; return -1; }
function beltTake25(m, i) { const s = m.belt25 && m.belt25[i]; if (s && --s.n <= 0) m.belt25[i] = null; }
function css25(k) { return cssCol(mixc(ITEM25[k].col, [1, 1, 1], 0.25)); }

/* items lying about, in chests, on the fallen */
function rollItem25() { let r = Math.random() * ITW25; for (const k of ITK25) { r -= ITEM25[k].w; if (r <= 0) return k; } return 'heal'; }
function spawnItem25(k, x, z, y, n, fling) { const L = spawnLoot('item', x, z, y); L.ik = k; L.n = n || 1; if (fling) fling38(L); return L; }
function chestItems25(c) { const R = IT25.find.chest[Math.min(2, (c.tier | 0) - 1)] || [1, 1], n = R[0] + (Math.random() < 0.5 ? R[1] - R[0] : 0); for (let i = 0; i < n; i++) spawnItem25(rollItem25(), c.x, c.z, c.y + 1, 1, true); }
function scatterItems25() {
  const L = WORLD.HALF - 90; let n = 0;
  for (let t = 0; t < 1200 && n < IT25.find.ground; t++) { const x = rnd(-L, L), z = rnd(-L, L), h = terrainH(x, z); if (h < 1 || h > 45 || pointBlocked(x, h + 0.6, z)) continue; spawnItem25(rollItem25(), x, z); n++; }
  for (const p of WORLD.pois) if (p.kind !== 'sky' && Math.random() < IT25.find.poi) for (let k = 0; k < 16; k++) { const a = rnd(0, TAU), d = p.r * rnd(0.15, 0.6), x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d, h = terrainH(x, z); if (h < 0.6 || pointBlocked(x, h + 0.6, z)) continue; spawnItem25(rollItem25(), x, z); break; }
}
function takeItem25(m, L) {
  const n0 = L.n || 1, left = beltAdd25(m, L.ik, n0), got = n0 - left;
  if (left > 0) { L.n = left; L.alive = true; }
  if (got > 0 && m.isPlayer) sfx('pick', m.pos);
  return got;
}
function dropBelt25(m) {
  const B = m.belt25; if (!B) return;
  for (let i = 0; i < B.length; i++) { if (B[i]) spawnItem25(B[i].k, m.pos.x, m.pos.z, m.pos.y + 1.2, B[i].n, true); B[i] = null; }
  m.use25 = null; m.hot25 = 0; m.elxK25 = null; m.rope25 = null;
}
/* E: what it does with a piece you stand by and do not take by walking over it — a full belt swaps the slot you last used; a piece of gear with another perk (or another ring) swaps with yours */
function swap25(p, L) {
  if (!L || !L.alive || L.delay > 0 || !p.belt25) return false;
  if (L.kind === 'item') return L.mine54 !== p && beltRoom25(p, L.ik) < 0;
  if (L.kind !== 'gear' || L.mine54 === p || canTake(p, L)) return false;
  const g = p.gear16 || {}, t = g[L.slot] | 0;
  if (!t) return false;
  return L.tier > t || (L.tier >= t - 1 && ((L.pk && L.pk !== perk25(p, L.slot)) || (L.slot === 'relic' && L.rk !== g.rk)));
}
function doSwap25(p, L) {
  if (L.kind === 'item') {
    const B = p.belt25, i = B.sel | 0, s = B[i];
    if (s) { const D = spawnItem25(s.k, p.pos.x, p.pos.z, p.pos.y + 1.2, s.n, true); D.mine54 = p; DROP54.push(D); }
    B[i] = null; L.alive = false; takeItem25(p, L);
    return;
  }
  L.alive = false; takeGear16(p, L);   /* (your piece drops where you stand: takeGear16) */
}
function swapWords25(p, L) {
  if (L.kind === 'item') { const s = p.belt25[p.belt25.sel | 0]; return [`Press E — take the ${ITEM25[L.ik].name}`, s ? `drops your ${ITEM25[s.k].name}${s.n > 1 ? ' ×' + s.n : ''} (slot ${(p.belt25.sel | 0) + 1}, the last you used)` : '']; }
  const g = p.gear16, t = g[L.slot], T = TIER16[L.tier], P = L.pk && PERK25[L.slot][L.pk];
  return [`Press E — swap for ${T.name} ${gearLabel25(L.slot, L.rk, L.pk)}${(L.dur || 100) < 100 ? ` (${Math.round(L.dur)}%)` : ''}`,
    `${P ? cap38(P[1]) + ' · ' : ''}yours: ${TIER16[t].name} ${gearLabel25(L.slot, g.rk, g.pk[L.slot])}, ${Math.round(durOf25(p, L.slot))}%`];
}

/* ---------- using one: draughts, elixirs and the kit take a moment (you walk slower; casting stops it, the item kept) ---------- */
function beltUse25(m, i, x, y, z) {   /* (x, y, z): where a throw goes, or what the rope hooks */
  const B = m.belt25, s = B && B[i]; if (!s || m.state !== 'alive' || m.use25 || m.rope25) return false;
  const I = ITEM25[s.k]; B.sel = i;
  const no = w => { if (m.isPlayer) { toast(w); sfx('denied'); } return false; };
  if (s.k === 'bub' && !(m.shieldMax > 0)) return no('No cape — no bubble to fill');
  if (s.k === 'kit' && worn25(m) >= 1) return no('Your gear is whole');
  if (I.toss) { toss25(m, s.k, x, y, z); beltTake25(m, i); return true; }
  if (s.k === 'rope') { if (!rope25(m, x, y, z)) return no('Nothing to hook within 30 m'); beltTake25(m, i); return true; }
  m.use25 = { i, k: s.k, t: 0, dur: I.use }; act15(m, 'drink', 0.8 / I.use);   /* (the pose's 0.8 s fitted to the item's time) */
  if (m.isPlayer || m.dist < 50) sfx('pick', m.pos);
  return true;
}
function useDone25(m, k) {
  if (k === 'heal') m.hot25 += IT25.heal[0];
  else if (k === 'mana') m.mana = m.mana95 = m.maxMana;
  else if (k === 'bub') { m.bubOff76 = 0; m.shield = m.shieldMax * fracCap98(m); bub76(m).formT = G.time; }
  else if (k === 'kit') mend25(m, IT25.kit);
  else { m.elxK25 = k; m.elxT25 = G.time + IT25.elix; }
  if (m.isPlayer || m.dist < 60) { burst(m.pos.x, m.pos.y + 1.1, m.pos.z, ITEM25[k].col, 16, 2.5, 0.6, 0.16, -2); sfx(k === 'kit' ? 'upgrade' : k === 'bub' ? 'ward' : 'heal', m.pos); }
  /* gear wear bar refills visually */
}
/* every frame, each mage (updateStatus) */
function beltTick25(m, dt) {
  const U = m.use25;
  if (U) { U.t += dt; if (U.t >= U.dur) { m.use25 = null; const s = m.belt25 && m.belt25[U.i]; if (s && s.k === U.k) { beltTake25(m, U.i); useDone25(m, U.k); } } }
  if (m.hot25 > 0) { const h = Math.min(m.hot25, IT25.heal[0] / IT25.heal[1] * dt); m.hot25 -= h; if (m.hp < m.maxHp) m.hp = Math.min(m.maxHp, m.hp + h); }
  if (m.elxK25 && G.time > m.elxT25) m.elxK25 = null;
}
function elx25(m, k) { return m.elxK25 === k && m.elxT25 > G.time; }
function itemRunK25(m) { return (elx25(m, 'swift') ? IT25.swift : 1) * (m.use25 ? IT25.slow : 1); }
function cdK25(m) { return hasPerk25(m, 'hat', 'sage') ? PK25.sage : 1; }
function costK25(m) { return hasPerk25(m, 'hat', 'thrift') ? PK25.thrift : 1; }
function knockK25(m) { return (elx25(m, 'stone') ? IT25.knock : 1) * (hasPerk25(m, 'boots', 'anchor') ? PK25.anchor : 1); }

/* ---------- throws: a stone, a vial, a totem — they fly as loot falls (fly56) and work where they land ---------- */
const TOSS25 = [], SMOKE25 = [], DOME25 = [];
function items25Reset() { TOSS25.length = SMOKE25.length = DOME25.length = 0; BELT25.press = BELT25.aim = -1; for (const m of G.mages) if (!m.isMon) beltNew25(m); }
function tossFrom25(m) { return { x: m.pos.x, y: m.pos.y + 1.7, z: m.pos.z }; }
/* the throw that lands on (x, y, z), out to 32 m; out: vx, vy, vz */
function tossVel25(o, x, y, z, out) {
  let dx = x - o.x, dy = y - o.y, dz = z - o.z; const d = hyp(dx, dz), F = IT25.toss.far;
  if (d > F) { const k = F / d; dx *= k; dz *= k; dy *= k; }
  const T = clamp(Math.min(d, F) / IT25.toss.v, 0.3, 1.5), g = IT25.toss.g;
  out.vx = dx / T; out.vz = dz / T; out.vy = dy / T + 0.5 * g * T; return out;
}
function toss25(m, k, x, y, z) {
  const o = tossFrom25(m), L = { kind: 'toss', k, by: m, x: o.x, y: o.y, z: o.z, vx: 0, vy: 0, vz: 0, fall: true, t: 0, ph: FXR18() * TAU };
  tossVel25(o, x, y, z, L); TOSS25.push(L); act15(m, 'toss');
  if (m.isPlayer || m.dist < 60) sfx('swing', m.pos);
}
function tickItems25(dt) {
  for (let i = TOSS25.length - 1; i >= 0; i--) {
    const L = TOSS25[i]; L.t += dt; const hit = fly56(L, dt);
    if ((hit && !(L.k === 'ward' && hit === 2)) || L.t > 4 || L.y < -30) { TOSS25.splice(i, 1); land25(L); }   /* (a totem bounces off a wall; the rest work where they strike) */
  }
  for (let i = SMOKE25.length - 1; i >= 0; i--) { const S = SMOKE25[i]; S.t += dt; if (S.t > S.life) SMOKE25.splice(i, 1); }
  for (let i = DOME25.length - 1; i >= 0; i--) { const D = DOME25[i]; D.t += dt; D.fl = Math.max(0, D.fl - dt * 3); if (D.t > D.life) DOME25.splice(i, 1); }
}
function land25(L) {
  const m = L.by, near = see66(L.x, L.z, 160);
  if (L.k === 'blink') { if (m && m.state === 'alive') blinkTo25(m, L.x, L.y, L.z); return; }
  if (L.k === 'smoke') { SMOKE25.push({ x: L.x, y: L.y + 1.2, z: L.z, t: 0, r: IT25.smoke.r, life: IT25.smoke.life, sd: FXR18() * 100 }); if (near) { burst(L.x, L.y + 0.5, L.z, [0.7, 0.72, 0.78], 22, 5, 0.9, 0.5, -1); sfx('steam', L); } return; }
  if (L.k === 'ward') { DOME25.push({ x: L.x, y: L.y, z: L.z, r: IT25.ward.r, t: 0, life: IT25.ward.life, by: m, seed: FXR18(), fl: 1, hitT: -9, hx: 0, hy: 1, hz: 0, cr: 1, cg: 0.84, cb: 0.45, ab: 0.6 }); if (near) { flash(L.x, L.y + 1, L.z, 7, [1, 0.85, 0.45], 1.6); sfx('ward', L); } }
}
function blinkTo25(m, x, y, z) {
  const ox = m.pos.x, oy = m.pos.y, oz = m.pos.z, c = ITEM25.blink.col;
  let bx = x, bz = z, by = Math.max(y, groundAt(bx, bz, y + 1)) + 0.05;
  if (pointBlocked(bx, by + 0.8, bz)) {
    for (let k = 0.85; k >= 0.1; k -= 0.15) {
      const tx = lerp(ox, x, k), tz = lerp(oz, z, k), ty = Math.max(y, groundAt(tx, tz, y + 1)) + 0.05;
      if (!pointBlocked(tx, ty + 0.8, tz)) { bx = tx; bz = tz; by = ty; break; }
    }
  }
  m.pos.x = bx; m.pos.z = bz; m.pos.y = by; keepOnMap(m); collideMage(m); m.vel.x = m.vel.z = 0; if (m.vel.y < 0) m.vel.y = 0; m.onGround = false; m.dash14 = 0;
  if (m.cape) m.cape.init = false;   /* (the cloak is laid out afresh where you are) */
  if (m.isPlayer || see66(ox, oz, 120)) { flash(ox, oy + 1, oz, 5, c, 1.4); burst(ox, oy + 1, oz, c, 20, 4, 0.5, 0.2, 0); }
  if (m.isPlayer || see66(m.pos.x, m.pos.z, 120)) { flash(m.pos.x, m.pos.y + 1, m.pos.z, 6, c, 1.8); burst(m.pos.x, m.pos.y + 1, m.pos.z, c, 26, 5, 0.6, 0.22, 0); sfx('blink', m.pos); }
}
/* smoke: rivals cannot see a mage inside it (closer than 4 m they still can), nor through it */
function smokeR25(S) { return S.r * clamp(S.t / 0.5, 0, 1) * clamp((S.life - S.t) / 1.2, 0, 1); }
function inSmoke25(m) { for (const S of SMOKE25) { const R = smokeR25(S); if (R > 0.5 && hyp3(m.pos.x - S.x, m.pos.y + 1 - S.y, m.pos.z - S.z) < R) return true; } return false; }
function smokeCut25(x0, y0, z0, x1, y1, z1) {
  for (const S of SMOKE25) {
    const R = smokeR25(S) * 0.85; if (R < 0.5) continue;
    const dx = x1 - x0, dy = y1 - y0, dz = z1 - z0, L2 = dx * dx + dy * dy + dz * dz || 1, t = clamp(((S.x - x0) * dx + (S.y - y0) * dy + (S.z - z0) * dz) / L2, 0, 1);
    if (hyp3(x0 + dx * t - S.x, y0 + dy * t - S.y, z0 + dz * t - S.z) < R) return true;
  }
  return false;
}
function hidden25(b, o) {   /* can b not see o for the smoke? */
  if (!SMOKE25.length || hyp(o.pos.x - b.pos.x, o.pos.z - b.pos.z) < 4) return false;
  return inSmoke25(o) || inSmoke25(b) || smokeCut25(b.pos.x, b.pos.y + 1.6, b.pos.z, o.pos.x, o.pos.y + 1.3, o.pos.z);
}
/* the ward's dome: a spell from outside stops at it (updateProj), and does nothing to anyone inside (damage) */
function inDome25(D, x, y, z) { return hyp3(x - D.x, y - D.y, z - D.z) < D.r; }
function outDome25(D, q) { return !(q && q.pos && inDome25(D, q.pos.x, q.pos.y + 1, q.pos.z)); }
function domeMark25(D, x, y, z) { const dx = x - D.x, dy = y - D.y, dz = z - D.z, l = hyp3(dx, dy, dz) || 1; D.hx = dx / l; D.hy = dy / l; D.hz = dz / l; D.hitT = G.time; D.fl = 1; }
function domeStop25(x, y, z, owner) { for (const D of DOME25) if (inDome25(D, x, y, z) && outDome25(D, owner)) { domeMark25(D, x, y, z); return true; } return false; }
function domeBlock25(t, s) {
  for (const D of DOME25) if (inDome25(D, t.pos.x, t.pos.y + 1, t.pos.z) && outDome25(D, s)) { if (s && s.pos) domeMark25(D, s.pos.x, s.pos.y + 1, s.pos.z); return true; }
  return false;
}

/* ---------- the rope: it hooks where you aim and pulls you there (moveMage carries you, as a dash does) ---------- */
function rope25(m, x, y, z) {
  const d = hyp3(x - m.pos.x, y - m.pos.y - 1, z - m.pos.z); if (!(d > 2 && d <= IT25.rope.far)) return false;
  m.rope25 = { x, y, z, t: 0, last: d }; m.onGround = false; m.dash14 = 0; act15(m, 'toss');
  if (m.isPlayer || m.dist < 60) sfx('swing', m.pos);
  return true;
}
function ropePull25(m, dt) {
  const R = m.rope25; R.t += dt;
  const dx = R.x - m.pos.x, dy = R.y + 0.4 - m.pos.y, dz = R.z - m.pos.z, d = hyp3(dx, dy, dz) || 1;
  const stuck = R.t > 0.3 && R.last - d < IT25.rope.v * dt * 0.15;   /* (a wall in the way: you are as close as you will get) */
  if (d < 1.3 || stuck || R.t > IT25.rope.life || m.state !== 'alive') { m.rope25 = null; m.vel.x = dx / d * 3; m.vel.z = dz / d * 3; m.vel.y = Math.max(m.vel.y * 0.3, 6.5); return; }   /* (a hop over the edge at the end) */
  R.last = d; const v = IT25.rope.v; m.vel.x = dx / d * v; m.vel.y = dy / d * v + 0.4; m.vel.z = dz / d * v; m.onGround = false;
}

/* ---------- the forge (the castle smithy's anvil): E mends all your gear ---------- */
function nearForge25(m) { for (const F of WORLD.forges || []) if (hyp(F.x - m.pos.x, F.z - m.pos.z) < IT25.forge && Math.abs(F.y - m.pos.y) < 2.5) return F; return null; }
function forgeMend25(m, F) {
  if (!mend25(m, 100)) return false;
  if (m.state === 'alive' && typeof act15 === 'function') act15(m, 'mend');
  if (m.isPlayer || see66(F.x, F.z, 100)) { burst(F.x, F.y + 0.95, F.z, [1, 0.68, 0.22], 30, 5, 0.55, 0.12, 8); flash(F.x, F.y + 1.0, F.z, 5, [1, 0.58, 0.16], 1.1); sfx('bash', F); }
  /* anvil mend shows visually on wear bars */
  return true;
}

/* ---------- the player: keys 1 to 4 — a press drinks or uses; a throw is aimed while you hold it and flies as you let go ---------- */
function beltKey25(c) { const i = BELTKEY25.findIndex(a => BIND[a] === c); if (i >= 0) BELT25.press = i; }
function beltPlayer25(p) {
  const B = p.belt25, i = BELT25.press; BELT25.press = -1;
  if (!B || p.state !== 'alive') { BELT25.aim = -1; return; }
  if (i >= 0) {
    const s = B[i];
    if (!s) { shake78('item' + i); sfx('denied'); }
    else if (ITEM25[s.k].toss) { BELT25.aim = i; B.sel = i; }
    else beltUse25(p, i, AIM.x, AIM.y, AIM.z);
  }
  if (BELT25.aim >= 0 && !isHeld(BELTKEY25[BELT25.aim])) { const a = BELT25.aim; BELT25.aim = -1; if (B[a] && ITEM25[B[a].k].toss) beltUse25(p, a, AIM.x, AIM.y, AIM.z); }   /* (a quick tap throws at once, where you aim) */
}
function forgeUse25(p, press) {
  const F = p.state === 'alive' && worn25(p) < 1 ? nearForge25(p) : null; G.forge25 = F;
  if (F && press) forgeMend25(p, F);
}

/* ---------- the rivals: when to drink, what to throw (their genes set how careful they are: 1980) ---------- */
function botBelt25(b, ai) {
  if (!b.belt25 || b.use25 || b.rope25 || b.state !== 'alive' || G.time < (ai.belt25 || 0)) return;
  const g = ai.g89, gene = i => (g ? g[i] : 0.5), t = ai.target && ai.target.state === 'alive' ? ai.target : null, S = G.storm;
  const d = t ? hyp(t.pos.x - b.pos.x, t.pos.z - b.pos.z) : 1e9, fight = ai.state === 'fight', flee = ai.state === 'flee', zone = ai.state === 'zone', calm = !fight && !flee && b.hurtT > 2;
  const losing = !!t && (fight || flee) && d < 30 && b.hp < 0.45 * b.maxHp && eff(t) > eff(b);
  const run = zone && S.guess ? hyp(b.pos.x - S.guess.x, b.pos.z - S.guess.z) - Math.max(4, S.guess.r - 12) : 0;   /* the way still to go into the coming circle (botThink's run) */
  const go = (k, x, y, z) => { const i = beltFind25(b, k); if (i < 0 || !beltUse25(b, i, x, y, z)) return false; ai.belt25 = G.time + 1 + Math.random(); return true; };
  const toward = (x, z, r) => { const a = Math.atan2(x - b.pos.x, z - b.pos.z); return [b.pos.x + Math.sin(a) * r, b.pos.y + 1, b.pos.z + Math.cos(a) * r]; };
  /* draughts: health when it can (backs-off-early genes drink sooner), the bubble in a fight, mana before it runs dry */
  if (b.hp < (0.36 + 0.3 * gene(8)) * b.maxHp && !(b.hot25 > 0) && (calm || flee || ai.cov28 || b.hurtT > 1.2) && go('heal')) return;
  if (b.shieldMax > 0 && (bubDown76(b) || b.shield < 0.3 * b.shieldMax) && (fight || flee) && b.hurtT > 0.8 && go('bub')) return;
  if (b.mana < 0.22 * b.maxMana && (fight || zone) && go('mana')) return;
  /* a losing fight: smoke to break its sight (then it drinks behind it), a stone away when it is nearly down */
  if (losing && ai.los && Math.random() < 0.3 + 0.6 * gene(7) && go('smoke', b.pos.x, b.pos.y, b.pos.z)) return;
  if (losing && b.hp < 0.3 * b.maxHp) { const P = toward(2 * b.pos.x - t.pos.x, 2 * b.pos.z - t.pos.z, 28); if (go('blink', P[0], P[1], P[2])) return; }
  /* the storm: a stone toward the coming circle when it is caught out, or the run is long */
  if (zone && (ai.outside || run > 40) && S.guess) { const P = toward(S.guess.x, S.guess.z, 30); if (go('blink', P[0], P[1], P[2])) return; }
  /* elixirs: Fury (pushers) or Stoneskin (one already hurt) as a fight begins; Swiftness for a long run, a flight or a chase */
  if (fight && t && ai.los && d < 30 && !b.elxK25 && Math.random() < 0.35 + 0.5 * gene(3)) { if (b.hp < 0.6 * b.maxHp ? go('stone') || go('fury') : go('fury') || go('stone')) return; }
  if (!b.elxK25 && ((zone && run > 25) || flee || (fight && t && d > 14 && fleeing97(b, t))) && go('swift')) return;
  /* a ward to hold a losing spot; grapple rope for vertical escapes or steep storm climbs; the kit when it is quiet; the forge when it passes one */
  if (fight && t && d < 28 && b.hp < 0.55 * b.maxHp && go('ward', b.pos.x + Math.sin(b.yaw) * 1.5, b.pos.y, b.pos.z + Math.cos(b.yaw) * 1.5)) return;
  if ((zone && run > 14 && (ai.stk14 || 0) >= 1) || (flee && b.hp < 0.45 * b.maxHp && d < 18)) {
    const gx = flee && t ? 2 * b.pos.x - t.pos.x : S.guess ? S.guess.x : b.pos.x + Math.sin(b.yaw) * 20;
    const gz = flee && t ? 2 * b.pos.z - t.pos.z : S.guess ? S.guess.z : b.pos.z + Math.cos(b.yaw) * 20;
    const ang = Math.atan2(gx - b.pos.x, gz - b.pos.z), tx = b.pos.x + Math.sin(ang) * 22, tz = b.pos.z + Math.cos(ang) * 22, ty = terrainH(tx, tz) + 2.5;
    if ((pointBlocked(tx, ty - 1.5, tz) || terrainH(tx, tz) - b.pos.y > 3.5) && go('rope', tx, ty, tz)) return;
  }
  if (calm && worn25(b) < 0.45 && go('kit')) return;
  if (worn25(b) < 1) { const F = nearForge25(b); if (F) forgeMend25(b, F); }
}

/* ---------- looks: the items as meshes (on the ground, in the air, in your hand) ---------- */
function itemMesh25(k) {
  const I = ITEM25[k], b = new MB(() => 0.5), c = I.col, glass = mixc(c, [1, 1, 1], 0.45), cork = [0.58, 0.4, 0.22], gold = [0.95, 0.78, 0.35], iron = [0.4, 0.41, 0.46], wood = [0.46, 0.3, 0.16];
  const glint = (x, y, z, r) => b.push().t(x, y, z).sphere(r, [1, 1, 1], { e: 0.9, lat: 3, lon: 5 }).pop();
  switch (I.cat === 'draught' ? 'flask' : I.cat === 'elixir' ? 'vial' : k) {
    case 'flask':   /* a round flask, the draught glowing in it; a neck, a band, a cork */
      b.push().t(0, 0.15, 0).sphere(0.15, c, { e: 0.5, lat: 6, lon: 12 }).pop();
      b.push().t(0, 0.27, 0).cyl(8, 0.05, 0.042, 0.1, glass, { e: 0.2 }).pop();
      b.push().t(0, 0.3, 0).cyl(8, 0.055, 0.055, 0.022, gold).pop();
      b.push().t(0, 0.37, 0).cyl(8, 0.048, 0.042, 0.055, cork, { cap1: 1 }).pop();
      glint(-0.06, 0.2, 0.1, 0.026); break;
    case 'vial':   /* a tall vial in gold: an elixir */
      b.push().t(0, 0.03, 0).cyl(8, 0.07, 0.07, 0.24, c, { e: 0.55 }).pop();
      b.push().cyl(8, 0.085, 0.085, 0.035, gold, { cap1: 1 }).pop(); b.push().t(0, 0.26, 0).cyl(8, 0.085, 0.055, 0.045, gold).pop();
      for (const a of [0, 1, 2]) b.push().ry(a * TAU / 3).t(0.08, 0.03, 0).cyl(4, 0.01, 0.01, 0.24, gold).pop();   /* (the cage) */
      b.push().t(0, 0.3, 0).cyl(6, 0.035, 0, 0.1, gold).pop(); glint(-0.04, 0.19, 0.06, 0.02); break;
    case 'blink':   /* a cut violet stone, a gold wire round it */
      b.push().t(0, 0.2, 0).sphere(0.14, c, { e: 0.6, lat: 2, lon: 6, sy: 1.45 }).pop();
      b.tube(Array.from({ length: 13 }, (_, i) => { const a = i / 12 * TAU; return [Math.cos(a) * 0.135, 0.2, Math.sin(a) * 0.135, 0.012]; }), gold, { seg: 5 });
      glint(-0.04, 0.27, 0.07, 0.02); break;
    case 'smoke':   /* a squat grey bottle, a rag in its neck */
      b.push().t(0, 0.12, 0).sphere(0.13, c, { sy: 0.85, lat: 5, lon: 10 }).pop();
      b.push().t(0, 0.21, 0).cyl(8, 0.045, 0.04, 0.08, mixc(c, [0, 0, 0], 0.2)).pop();
      b.push().t(0, 0.3, 0).rz(0.3).box(0.06, 0.12, 0.05, [0.86, 0.82, 0.7]).pop();
      b.tube([[0.13, 0.12, 0, 0.01], [0.135, 0.16, 0.03, 0.01], [0.1, 0.2, 0.06, 0.01]], [0.4, 0.3, 0.2], { seg: 4 }); break;
    case 'ward':   /* a carved post with gold rings and a glowing stone on top */
      b.push().cyl(8, 0.11, 0.1, 0.03, wood, { cap1: 1 }).pop(); b.push().t(0, 0.03, 0).cyl(6, 0.055, 0.045, 0.36, wood).pop();
      for (const y of [0.1, 0.26]) b.push().t(0, y, 0).cyl(8, 0.062, 0.062, 0.03, gold).pop();
      b.push().t(0, 0.45, 0).sphere(0.065, c, { e: 0.85, lat: 2, lon: 6, sy: 1.5 }).pop(); break;
    case 'rope': {   /* a coil of rope and its iron hook */
      const P = []; for (let i = 0; i <= 48; i++) { const a = i / 16 * TAU; P.push([Math.cos(a) * 0.13, 0.03 + i * 0.0035, Math.sin(a) * 0.13, 0.024]); }
      b.tube(P, c, { seg: 5 });
      b.tube([[0.13, 0.2, 0, 0.014], [0.13, 0.3, 0, 0.014], [0.07, 0.36, 0, 0.014], [0.01, 0.31, 0, 0.014], [0.03, 0.26, 0, 0.014]], iron, { seg: 5 }); break;
    }
    default:   /* the mending kit: a small chest of tools, a hammer on its lid */
      b.box(0.3, 0.15, 0.2, wood, { vary: 0.05 }); b.push().t(0, 0.15, 0).box(0.31, 0.025, 0.21, mixc(wood, [0, 0, 0], 0.25)).pop();
      b.push().t(0, 0.06, 0.101).box(0.05, 0.05, 0.01, gold).pop();
      b.push().t(-0.02, 0.185, 0).rz(Math.PI / 2).cyl(6, 0.016, 0.016, 0.24, [0.6, 0.42, 0.24]).pop();
      b.push().t(-0.15, 0.185, 0).box(0.05, 0.05, 0.1, iron).pop();
  }
  return b;
}
/* draw a belt item at (x, y, z), turned r, scale s (the mesh pass: drawLoot56) */
function drawItem25(u, k, x, y, z, r, s) { const M = lootMesh56({ kind: 'item', ik: k }); drawPiece56(u, M, x, y, z, r, s * M.k, null); }
function drawItems25(u) {
  for (const L of TOSS25) drawItem25(u, L.k, L.x, L.y + 0.15, L.z, L.ph + L.t * 11, 0.85);
  for (const D of DOME25) drawItem25(u, 'ward', D.x, D.y + 0.3, D.z, 0, 1.2);
  for (const m of G.mages) {   /* in the hand: a draught at the lips, a throw held back */
    if (m.state !== 'alive' || m.isMon || !(m.isPlayer || m.dist < 40)) continue;
    const k = m.use25 ? m.use25.k : m.isPlayer && BELT25.aim >= 0 && m.belt25 && m.belt25[BELT25.aim] ? m.belt25[BELT25.aim].k : null;
    if (k) drawItem25(u, k, m.handL.x, m.handL.y - 0.08, m.handL.z, m.yaw, 0.6);
  }
}

/* the FX pass: the throw's arc as you aim, smoke clouds, ropes */
const ARC25 = { vx: 0, vy: 0, vz: 0 };
function fxItems25() {
  const p = G.player;
  if (p && p.state === 'alive' && BELT25.aim >= 0 && p.belt25) {   /* dots along the throw, a glow where it lands */
    const s = p.belt25[BELT25.aim], o = tossFrom25(p), V = tossVel25(o, AIM.x, AIM.y, AIM.z, ARC25), c = ITEM25[s ? s.k : 'blink'].col, g = IT25.toss.g;
    let x = o.x, y = o.y, z = o.z, vy = V.vy;
    for (let i = 0; i < 90; i++) {
      const dt = 1 / 30; x += V.vx * dt; vy -= g * dt; y += vy * dt; z += V.vz * dt;
      const gy = groundAt(x, z, y + 0.5);
      if (y < gy || pointBlocked(x, y + 0.2, z)) { sprite(x, Math.max(y, gy) + 0.15, z, 1.1, c[0], c[1], c[2], 0.9); break; }
      if (i % 2 === 0 && i > 2) sprite(x, y, z, 0.16, c[0], c[1], c[2], 0.85);
    }
  }
  for (const S of SMOKE25) {   /* a cloud of grey billows, slowly turning and rising */
    if (!see66(S.x, S.z, 140)) continue; const R = smokeR25(S); if (R < 0.2) continue;
    for (let i = 0; i < 26; i++) {
      const a = S.sd + i * 2.39996 + S.t * 0.12, u = ((i * 0.618) % 1) * 2 - 1, q = Math.sqrt(1 - u * u) * R * 0.72, sh = 7.04 + ((i + (S.sd | 0)) % 23) * 0.039, v = 0.42 + 0.12 * ((i * 0.37) % 1);
      sprite(S.x + Math.cos(a) * q, S.y + u * R * 0.55 + S.t * 0.08, S.z + Math.sin(a) * q, R * (0.75 + 0.25 * ((i * 0.53) % 1)), v, v, v + 0.03, 0.55, true, sh);
    }
  }
  for (const m of G.mages) {   /* a rope from the hand to its hook */
    const R = m.rope25; if (!R || !(m.isPlayer || m.dist < 80)) continue;
    beam(m.handL.x, m.handL.y, m.handL.z, R.x, R.y, R.z, 0.05, 0.62, 0.48, 0.3, 0.95, 0, 1, true);
    sprite(R.x, R.y, R.z, 0.35, 0.8, 0.8, 0.85, 0.8);
  }
}

/* the minimap (its world frame): a Seer's hat shows the rivals within 30 m as red marks */
function seerMap25(m, sc) {
  if (!m || !hasPerk25(m, 'hat', 'seer')) return;
  hx.fillStyle = '#ff5a5a'; hx.strokeStyle = 'rgba(20,0,0,0.85)'; hx.lineWidth = 1 / sc;
  for (const o of G.mages) { if (o === m || o.isMon || o.state !== 'alive' || hyp(o.pos.x - m.pos.x, o.pos.z - m.pos.z) > PK25.seer) continue; hx.beginPath(); hx.arc(o.pos.x, o.pos.z, 3.2 / sc, 0, TAU); hx.fill(); hx.stroke(); }
}

/* ---------- the HUD: vertical belt items stacked neatly beneath gear in one left column (transparent background) ---------- */
const ICO25 = new Map();
function itemIco25(k, S) { const key = k + '|' + S + '|' + HDPR; let cv = ICO25.get(key); if (!cv) { cv = document.createElement('canvas'); cv.width = cv.height = Math.ceil(S * HDPR); itemIcon25(cv.getContext('2d'), k, cv.width); ICO25.set(key, cv); } return cv; }
function beltHud25(p, x0, bottomY) {
  const B = p.belt25; if (!B) return;
  const S = 40, gap = 5, n = B.length, y0 = Math.round(bottomY - n * S - (n - 1) * gap), full = !B.includes(null);
  for (let i = 0; i < n; i++) {
    const s = B[i], x = Math.round(x0 + shk78('item' + i)), y = y0 + i * (S + gap), I = s && ITEM25[s.k];
    box14(hx, x, y, S, { line: I ? cssCol(I.col, 0.85) : 'rgba(240,200,110,0.38)', dim: !s, on: BELT25.aim === i });
    if (s) { hx.drawImage(itemIco25(s.k, S - 8), x + 4, y + 4, S - 8, S - 8); if (s.n > 1) txt(String(s.n), x + S - 5, y + S - 7, 12, '#fff', 'right', 900); }
    const U = p.use25; if (U && U.i === i) boxCd14(x, y, S, 1 - U.t / U.dur);
    if (full && i === (B.sel | 0)) { hx.fillStyle = '#f0c86e'; dia13(x - 6, y + S / 2, 3.2); }   /* (a full belt: the slot E would swap) */
    txt(kn(BELTKEY25[i]), x + S + 11, y + S / 2 + 1, 11.5, s ? '#f3d58e' : 'rgba(243,213,142,0.62)', 'center', 800);
  }
}
/* an item's picture (S px square) */
function itemIcon25(c, k, S) {
  const I = ITEM25[k], col = cssCol(I.col), lite = cssCol(mixc(I.col, [1, 1, 1], 0.45)), dark = 'rgba(12,8,24,0.9)', gold = '#e7c36a', x = S / 2;
  c.save(); c.lineJoin = 'round'; c.lineCap = 'round'; c.lineWidth = Math.max(1, S * 0.045);
  const glint = (gx, gy, r) => { c.fillStyle = 'rgba(255,255,255,0.85)'; c.beginPath(); c.arc(gx, gy, r, 0, TAU); c.fill(); };
  if (I.cat === 'draught') {   /* a round flask */
    const cy = S * 0.62, R = S * 0.27, g = c.createRadialGradient(x - R * 0.3, cy - R * 0.3, R * 0.1, x, cy, R); g.addColorStop(0, lite); g.addColorStop(1, col);
    c.fillStyle = 'rgba(220,235,255,0.55)'; c.strokeStyle = dark; c.fillRect(x - S * 0.07, S * 0.2, S * 0.14, S * 0.17); c.strokeRect(x - S * 0.07, S * 0.2, S * 0.14, S * 0.17);
    c.fillStyle = g; c.beginPath(); c.arc(x, cy, R, 0, TAU); c.fill(); c.stroke();
    c.fillStyle = '#9a6a3a'; c.fillRect(x - S * 0.085, S * 0.11, S * 0.17, S * 0.1); c.strokeRect(x - S * 0.085, S * 0.11, S * 0.17, S * 0.1);
    glint(x - R * 0.38, cy - R * 0.38, S * 0.05);
  } else if (I.cat === 'elixir') {   /* a tall vial, gold ends */
    c.fillStyle = col; rrPath9410(c, x - S * 0.13, S * 0.24, S * 0.26, S * 0.58, S * 0.08); c.fill(); c.strokeStyle = dark; c.stroke();
    c.fillStyle = gold; c.fillRect(x - S * 0.16, S * 0.78, S * 0.32, S * 0.08); c.fillRect(x - S * 0.15, S * 0.17, S * 0.3, S * 0.08);
    c.beginPath(); c.moveTo(x - S * 0.06, S * 0.17); c.lineTo(x, S * 0.06); c.lineTo(x + S * 0.06, S * 0.17); c.fill();
    glint(x - S * 0.06, S * 0.36, S * 0.04);
  } else if (k === 'blink') {   /* a cut stone and a spark */
    c.fillStyle = col; c.beginPath(); c.moveTo(x, S * 0.12); c.lineTo(x + S * 0.24, S * 0.48); c.lineTo(x, S * 0.88); c.lineTo(x - S * 0.24, S * 0.48); c.closePath(); c.fill(); c.strokeStyle = dark; c.stroke();
    c.fillStyle = lite; c.beginPath(); c.moveTo(x, S * 0.12); c.lineTo(x + S * 0.24, S * 0.48); c.lineTo(x, S * 0.5); c.closePath(); c.fill();
    c.strokeStyle = gold; c.beginPath(); c.moveTo(x - S * 0.24, S * 0.48); c.lineTo(x + S * 0.24, S * 0.48); c.stroke();
    c.fillStyle = '#fff'; starPath(c, x + S * 0.3, S * 0.2, S * 0.1, 4, 0.35); c.fill();
  } else if (k === 'smoke') {   /* a squat bottle under a puff */
    c.fillStyle = 'rgba(200,205,215,0.85)'; for (const [px, py, r] of [[0.36, 0.24, 0.13], [0.55, 0.18, 0.15], [0.68, 0.3, 0.11]]) { c.beginPath(); c.arc(S * px, S * py, S * r, 0, TAU); c.fill(); }
    c.fillStyle = col; c.strokeStyle = dark; c.fillRect(x - S * 0.06, S * 0.4, S * 0.12, S * 0.12); c.strokeRect(x - S * 0.06, S * 0.4, S * 0.12, S * 0.12);
    c.beginPath(); c.ellipse(x, S * 0.68, S * 0.24, S * 0.2, 0, 0, TAU); c.fill(); c.stroke();
  } else if (k === 'ward') {   /* a post under a dome */
    c.strokeStyle = 'rgba(150,215,255,0.95)'; c.lineWidth = S * 0.06; c.beginPath(); c.arc(x, S * 0.82, S * 0.38, Math.PI, TAU); c.stroke();
    c.lineWidth = Math.max(1, S * 0.045); c.fillStyle = '#7a5230'; c.fillRect(x - S * 0.06, S * 0.4, S * 0.12, S * 0.44); c.strokeStyle = dark; c.strokeRect(x - S * 0.06, S * 0.4, S * 0.12, S * 0.44);
    c.fillStyle = gold; c.fillRect(x - S * 0.08, S * 0.52, S * 0.16, S * 0.05); c.fillStyle = col; c.beginPath(); c.arc(x, S * 0.34, S * 0.08, 0, TAU); c.fill();
  } else if (k === 'rope') {   /* a coil and its hook */
    c.strokeStyle = col; c.lineWidth = S * 0.08; for (const r of [0.3, 0.2, 0.1]) { c.beginPath(); c.ellipse(x - S * 0.06, S * 0.6, S * r, S * r * 0.75, 0, 0, TAU); c.stroke(); }
    c.strokeStyle = '#9aa0ae'; c.lineWidth = S * 0.06; c.beginPath(); c.moveTo(x + S * 0.24, S * 0.5); c.lineTo(x + S * 0.24, S * 0.2); c.arc(x + S * 0.14, S * 0.2, S * 0.1, 0, Math.PI, true); c.stroke();
  } else {   /* the mending kit: a box and a hammer across it */
    c.fillStyle = '#8a5a30'; c.strokeStyle = dark; c.fillRect(S * 0.18, S * 0.5, S * 0.64, S * 0.32); c.strokeRect(S * 0.18, S * 0.5, S * 0.64, S * 0.32);
    c.fillStyle = gold; c.fillRect(x - S * 0.05, S * 0.58, S * 0.1, S * 0.08);
    c.strokeStyle = '#c99a62'; c.lineWidth = S * 0.07; c.beginPath(); c.moveTo(S * 0.3, S * 0.42); c.lineTo(S * 0.72, S * 0.16); c.stroke();
    c.fillStyle = '#9aa0ae'; c.save(); c.translate(S * 0.3, S * 0.42); c.rotate(-0.55); c.fillRect(-S * 0.08, -S * 0.1, S * 0.16, S * 0.2); c.restore();
  }
  c.restore();
}
/* the equipment page: the belt's four slots, and a piece's wear as a bar */
function durHtml25(d) { d = clamp(Math.round(d), 0, 100); return `<em class="dur25" title="${d}%"><i style="width:${d}%;background:${d > 50 ? '#7dea8a' : d > WEAR25.warn ? '#ffcf6b' : '#ff6b6b'}"></i></em>`; }
function beltPage25(p) {
  const B = p.belt25 || [];
  return `<div class="eqbelt25">${[0, 1, 2, 3].map(i => { const s = B[i], I = s && ITEM25[s.k]; return `<div class="ui-card bslot${s ? '' : ' empty'}" style="--c:${s ? css25(s.k) : '#7d7499'}"><kbd>${esc(keyName53(BIND[BELTKEY25[i]]))}</kbd>${s ? `<canvas data-ic="i:${s.k}" width="64" height="64"></canvas><b>${esc(I.name)}${s.n > 1 ? ' ×' + s.n : ''}</b>` : `<b>Empty</b>`}</div>`; }).join('')}</div>`;
}
function beltSig25(p) { const B = p.belt25 || [], g = p.gear16 || {}; return B.map(s => (s ? s.k + s.n : '-')).join() + '|' + (g.pk ? GSLOTS16.map(s => (g.pk[s] || '') + Math.round(durOf25(p, s) / 5)).join() : ''); }
//# sourceURL=game/6-spells/0395_belt-items.js

/* ===== 0610_v46_hit-feel-the-final-duel.js · 9 UI, Screens & Sound ===== */ 'use strict';
/* ===== Hit feel, the final duel, quality of life ===== */

/* ---------- hit feel ---------- */
const NUM46 = [];
let stopCd46 = 0;
/* a hit you land (damage, step 8): one merged number per foe, and a tiny freeze on a big hit */
function hitFeel46(t, src, pre, hp0) {
  if (!src || t === src) return;
  const got = pre - (t.hp + (t.shield || 0) + (t.jdShield94 || 0) + (t.barrier || 0));
  if (src.isPlayer && got > 0.4 && G.opts.nums46 !== 0) {
    const n = NUM46.find(q => q.t === t && G.time - q.t0 < 0.35);
    const sh = hp0 - t.hp < 0.2;
    if (n) { n.v += got; n.t0 = G.time; n.big = n.big || got >= 16; n.sh = n.sh && sh; }
    else NUM46.push({ t, v: got, t0: G.time, born: G.time, big: got >= 16, sh, dx: rnd(-0.5, 0.5) });
    if (NUM46.length > 30) NUM46.shift();
    if (got >= 12 && G.time > stopCd46 && !G.slow17) {   /* (was 16 — a Step I tap, 15, never got it) */ stopCd46 = G.time + 0.35; G.slow17 = { t: 0, dur: 0.1, k: 0.08 }; G.shake = Math.max(G.shake || 0, 0.18); cam.fov -= 0.02; }   /* (not in the Academy — each hit of the duel punched the zoom, flying in too; the clash's punch never did: z17) */
  }
  if (t.isPlayer && got >= 14) G.shake = Math.max(G.shake || 0, 0.22);
}
function drawNums46() {
  for (let i = NUM46.length - 1; i >= 0; i--) {
    const N = NUM46[i], age = G.time - N.born, idle = G.time - N.t0;
    if (idle > 0.9 || age > 3) { NUM46.splice(i, 1); continue; }
    const q = N.t, k = idle / 0.9;
    if (!toScreen(q.pos.x, q.pos.y + 3.45 + 0.9 * k, q.pos.z)) continue;   /* (starts above the name plate, 2.75) */
    const pop = Math.max(0, 1 - (G.time - N.t0) / 0.12), sz = (N.big ? 21 : 16) * (1 + 0.35 * pop);
    const col = N.sh ? `rgba(140,225,255,${1 - k})` : N.big ? `rgba(255,214,110,${1 - k})` : `rgba(255,255,255,${1 - k})`;
    txt(String(Math.round(N.v)), SCR.x + N.dx * 30, SCR.y, sz, col, 'center', 900);   /* zero-blur crisp shadow already drawn by txt() */
  }
}

function drawHUD(dt) { drawHUDBase(dt); if (inGame() && G.state !== 'dead' && G.state !== 'won') drawNums46(); if (G.opts.fps && G.state !== 'boot') drawFps63(); hudCheck854(); hudChars855(); }

/* ---------- the final duel ---------- */
function finale46(m, src) {
  const P = G.player;
  if (G.alive === 2 && !G.duel46) {
    G.duel46 = true;
    if (P && P.state === 'alive') banner('FINAL DUEL', 'Two mages left — one leaves', [1, 0.78, 0.4]);
    sfx('discover');
  }
  if (G.alive <= 1 && (m === P || src === P)) G.slow17 = m === P ? { t: 0, dur: 0.9, k: 0.28 } : { t: 0, dur: 2.4, k: 0.12 };
}

/* ---------- where you are ---------- */
function checkDiscovery() {
  const f = focusMage(); if (!f) { G.lastLoc = null; return; }
  let found = null, label = null, best = 1e9;
  for (const q of WORLD.pois) {
    const d = hyp(f.pos.x - q.x, f.pos.z - q.z);
    if (d < q.r && !found) found = q;
    const k = d / (q.r * 1.3); if (k < 1 && k < best) { best = k; label = q; }
  }
  if (found && f.isPlayer && f.state !== 'dead' && !found.found) { found.found = true; G.discovered++; }
  G.lastLoc = label;
  G.biomeName = BIOME_NAMES[biomeAt(f.pos.x, f.pos.z, terrainH(f.pos.x, f.pos.z))];
}
//# sourceURL=game/9-ui/0610_v46_hit-feel-the-final-duel.js

/* ===== 2090_v94_11_ult-turn.js · 6 Spell Engine ===== */ 'use strict';
/* ===== The ultimate's turn: a cooldown, not a meter ===== */
const ULTCD9411 = { cd: 60, wait: 45, look: 0.25 };
/* run fn as m's ultimate: what it makes carries m (its turn waits for it) */
function ultTag9411(m, fn) {
  const was = RUN9411, n0 = G.p66 ? G.p66.length : 0, g0 = G.mages.length; RUN9411 = m;
  try { return fn(); } finally { RUN9411 = was; ultMark9411(m, n0, g0); }
}
/* what was added to the effects and the mages since n0, g0 that belongs to m carries m */
function ultMark9411(m, n0, g0) {
  const P = G.p66; if (P) for (let i = n0; i < P.length; i++) { const E = P[i]; if (E && !E.u9411 && (E.m === m || E.owner === m)) E.u9411 = m; }
  for (let i = g0; i < G.mages.length; i++) { const q = G.mages[i]; if (q && q.isMon && q.owner === m && !q.u9411) q.u9411 = m; }
}
/* m's ultimate still running */
function ultRun9411(m) {
  if (!m || !m.urun9411) return false;
  if (G.time - (m.ultAt9411 || -1e9) >= ULTCD9411.wait) { m.urun9411 = false; return false; }
  if (G.time < (m.ulook9411 || 0)) return true;
  m.ulook9411 = G.time + ULTCD9411.look;
  if (G.p66) for (const E of G.p66) if (E.u9411 === m) return true;
  for (const q of G.mages) if (q.u9411 === m && q.state === 'alive') return true;
  for (const L of G.later) if (L.u9411 === m) return true;
  m.urun9411 = false; return false;
}
/* released: its turn starts (castUltPath66) */
function ultGo9411(m) { m.ult = 0; m.urun9411 = true; m.ultAt9411 = G.time; m.ulook9411 = G.time + ULTCD9411.look; }
/* every frame (updateUlts): once it has run its course, it comes back over 60 s */
function ultTurn9411(m, dt) {
  const was = m.ult || 0; if (was >= ULT_MAX || ultRun9411(m)) return;
  m.ult = Math.min(ULT_MAX, was + ULT_MAX / ULTCD9411.cd * dt);
  if (m.isPlayer && m.ult >= ULT_MAX) ultReadyMsg(m);
}
/* the seconds until it is back (0: ready; while it runs, its 60 s are all still to come) */
function ultLeft9411(m) { return Math.max(0, (1 - clamp((m.ult || 0) / ULT_MAX, 0, 1)) * ULTCD9411.cd); }
//# sourceURL=game/6-spells/2090_v94_11_ult-turn.js

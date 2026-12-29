/* ===== 1960_v88_3_bots.js · 8 Bots & Monsters ===== */ 'use strict';
/* ===== Rivals that use the chaos; Lester among them ===== */
const ROSTER89 = [{"id":"d4cc3be300b9935e","name":"Lester","src":"player","v":"v86.2","made":"2026-11-26T05:00:36.029Z","seen":"2026-11-27T08:53:39.722Z","matches":35,"wins":21,"top5":24,"kills":634,"falls":14,"secs":14144.128,"comb":3536.878,"castsC":4059,"shots":3277,"hits":1324,"inc":2339,"refl":216,"reactS":122.084,"reactN":101,"toward":1722.975,"away":651.845,"blinks":51,"jumps":257,"lowMana":226.804,"third":126,"hitN":3385,"dmg":98198.529,"taken":13420.228,"casts":{"L":6152,"H":12,"R":160,"U":101},"dist":[101,253,592,630,509,319,277,178,132,394],"el":{"fire":3,"frost":2,"storm":3,"nature":1,"shadow":1,"light":17,"wind":4,"water":2,"earth":2},"look":{"staff":34,"orb":1},"set":"necromancer","roster89":true}];
function roster89(P) {   /* the papers' players and the game's own, each once (a newer import of the same player wins) */
  const ids = new Set(P.map(p => p.id)), out = P.slice();
  for (const r of ROSTER89) { if (!ids.has(r.id)) out.push(r); else { const p = out.find(q => q.id === r.id); if (p && /^Mage(-[0-9A-F]{4})?$/i.test(p.name || '')) p.name = r.name; } }
  return out;
}
function fileName89(n) { const m = /^\s*([A-Za-z][A-Za-z'.-]{1,17})[\s_-]+spellstorm-data/i.exec(String(n || '')); return m ? m[1].charAt(0).toUpperCase() + m[1].slice(1).toLowerCase() : ''; }
/* ---------- what a rival sees (botThink, rival-mage-ai.js) ---------- */
function bossSc89(b, o) {   /* + counts further: a boss is worth it nearly dead, or with no mage about */
  if (!o.isBoss) return 0;
  return o.hp < 0.3 * (o.maxHp || 1) ? -30 : (b.ai && b.ai.mages89 > 0 ? 22 : -10);
}
function busy89(b, o) {   /* counts nearer: a mage busy with someone else, the more hurt the nearer */
  if (o.isMon || !(o.hurtT < 2.2) || !o.lastHit || o.lastHit === b || ownerOf(o.lastHit) === b) return 0;
  const s = b.ai && b.ai.P ? b.ai.P.stalk : 1, low = 1 - clamp(eff(o) / ((o.maxHp + o.shieldMax) || 1), 0, 1);
  return (o.lastHit.isMon ? 16 : 10) * Math.min(2, 0.6 + 0.4 * s) * (0.6 + 0.8 * low);
}
//# sourceURL=game/8-bots/1960_v88_3_bots.js

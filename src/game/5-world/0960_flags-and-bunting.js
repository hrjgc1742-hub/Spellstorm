/* ===== 0960_flags-and-bunting.js · 5 World ===== */ 'use strict';
/* ===== FLAGS ===== */
/* the bunting and its ropes are gone with the markets */
const FW69 = 6, FH69 = 4;
function breeze69() { return Math.atan2(G.wind.x || 0.6, G.wind.z || 0.8); }   /* (the way flags stream: the wind, or a light breeze up high on a still day) */
function flagInit69(F) {
  F.p = new Float32Array(FW69 * FH69 * 3); F.o = new Float32Array(FW69 * FH69 * 3);
  const a = breeze69(), dx = Math.sin(a), dz = Math.cos(a);
  for (let j = 0; j < FH69; j++) for (let i = 0; i < FW69; i++) { const k = (j * FW69 + i) * 3, u = i / (FW69 - 1); F.p[k] = F.o[k] = F.x + dx * F.L * u * 0.94; F.p[k + 1] = F.o[k + 1] = F.y + F.h - F.H * j / (FH69 - 1) - 0.18 * F.H * u * u; F.p[k + 2] = F.o[k + 2] = F.z + dz * F.L * u * 0.94; }
}
function flagStep69(F, dt, t) {
  if (!F.p) flagInit69(F);
  const p = F.p, o = F.o, rx = F.L / (FW69 - 1), ry = F.H / (FH69 - 1), rd = hyp(rx, ry);
  const bw = 3.5 + hyp(G.wind.x, G.wind.z), wa = breeze69();
  for (let j = 0; j < FH69; j++) for (let i = 1; i < FW69; i++) {
    const k = (j * FW69 + i) * 3, vx = (p[k] - o[k]) * 0.96, vy = (p[k + 1] - o[k + 1]) * 0.96, vz = (p[k + 2] - o[k + 2]) * 0.96, fl = 1 + 0.45 * Math.sin(t * 7 + i * 1.3 + j * 0.7 + F.ph);
    o[k] = p[k]; o[k + 1] = p[k + 1]; o[k + 2] = p[k + 2];
    p[k] += vx + Math.sin(wa) * bw * fl * dt * dt * 3; p[k + 1] += vy - 9 * dt * dt + Math.sin(t * 5 + i + F.ph) * 0.4 * dt * dt; p[k + 2] += vz + Math.cos(wa) * bw * fl * dt * dt * 3;
  }
  for (let j = 0; j < FH69; j++) { const k = j * FW69 * 3; p[k] = o[k] = F.x; p[k + 1] = o[k + 1] = F.y + F.h - F.H * j / (FH69 - 1); p[k + 2] = o[k + 2] = F.z; }   /* the hoist, on the pole */
  for (let it = 0; it < 3; it++) for (let j = 0; j < FH69; j++) for (let i = 0; i < FW69; i++) {
    const a = j * FW69 + i, w = i ? 0.5 : 0, w2 = i ? 0.5 : 1;
    if (i + 1 < FW69) link69(p, a, a + 1, rx, w, w2);
    if (j + 1 < FH69) link69(p, a, a + FW69, ry, w, w);
    if (i + 1 < FW69 && j + 1 < FH69) { link69(p, a, a + FW69 + 1, rd, w, w2); link69(p, a + 1, a + FW69, rd, 0.5, w); }
  }
}
/* f: flags that move (the nearest 20 in the fixed profile) · sf: flags held still, further out */
const ACT69 = { f: [], sf: [] };
function stepWorld69(dt) {
  const F = WORLD.flags69; ACT69.f.length = 0; ACT69.sf.length = 0; if (!F) return;
  const near = 150, far = VISUAL_PROFILE.fog, max = VISUAL_PROFILE.flagMax;
  for (const f of F) { f.d = hyp(f.x - cam.x, f.z - cam.z); if (f.d < near) ACT69.f.push(f); else if (f.d < far) ACT69.sf.push(f); }
  if (ACT69.f.length > max) { ACT69.f.sort((a, b) => a.d - b.d); for (let i = max; i < ACT69.f.length; i++) ACT69.sf.push(ACT69.f[i]); ACT69.f.length = max; }
  for (const f of ACT69.f) flagStep69(f, dt, G.time);
  for (const f of ACT69.sf) if (!f.p) flagInit69(f);
}
function flag69(F) {
  if (F.pole) post69(F.x, F.y, F.z, F.h + 0.25, 0.06, [0.42, 0.3, 0.2]);
  const p = F.p, c = mixc(F.col, [0.07, 0.06, 0.06], 0.3), ph = Math.abs(F.ph), keep = Math.floor(ph * 7) % (FH69 - 1), bite = ph % 1 < 0.5;
  for (let j = 0; j < FH69 - 1; j++) for (let i = 0; i < FW69 - 1; i++) {
    const fly = i === FW69 - 2, mid = i === FW69 - 3, edge = (fly && j === keep) || (mid && j === (keep + 2) % (FH69 - 1));
    if ((fly && j !== keep) || (mid && bite && j === (keep + 1) % (FH69 - 1))) continue;   /* (torn away) */
    const a = (j * FW69 + i) * 3, b = a + 3, d = a + FW69 * 3, e = d + 3, cc = (i + j) % 2 ? c : scl(c, 0.9), tr = i >= FW69 - 3 ? mixc(cc, [0.1, 0.08, 0.07], 0.35) : cc;
    tri69(p[a], p[a + 1], p[a + 2], p[b], p[b + 1], p[b + 2], p[e], p[e + 1], p[e + 2], tr, F.e * 0.5); if (!edge) tri69(p[a], p[a + 1], p[a + 2], p[e], p[e + 1], p[e + 2], p[d], p[d + 1], p[d + 2], tr, F.e * 0.5);   /* (a ragged edge: half a cell) */
  }
}
function buildWorld69() {
  for (const F of ACT69.f) if (F.p) flag69(F);
  for (const F of ACT69.sf) if (F.p) flag69(F);
}
/* the world's flags are registered while it is built */
function addFlag69(x, y, z, h, L, H, col, e, pole) { (WORLD.flags69 = WORLD.flags69 || []).push({ x, y, z, h, L, H, col, e: e || 0, pole: !!pole, ph: (x * 0.37 + z * 0.13) % 6.28, p: null, o: null, d: 0 }); }
//# sourceURL=game/5-world/0960_flags-and-bunting.js

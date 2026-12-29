/* ===== 0940_strands-ponytail-side-locks-beard.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== STRANDS: ponytail, side locks, beard tip (the sash tails: gone in v78.4) ===== */
const S84 = 0.84;   /* (the head is built at 0.84 scale) */
function strandSpec69(c) {   /* per-style live Verlet chevron ribbons (12 heroines & heroes!) */
  if (!c || hood59(c)) return [];
  const col = c.hair || [0.8, 0.88, 0.98], tip = c.hairTip || mixc(col, [0.88, 0.72, 0.9], 0.48);
  const iv = c.inner || [0.94, 0.96, 1.0], sid = c.style99 || 'starlight', hs = c.hStyle99 || '';
  /* --- Explicit ribbon mode for the 84 expanded roster archetypes --- */
  if (c.ribbon99) {
    const rb = c.ribbon99, cp = c.cape || col, gd = c.trim || iv;
    if (rb === 'none') return [];
    if (rb === 'scarf') {
      const sc1 = c.scarfCol99 || cp, sc2 = c.scarfAlt99 || gd;
      return [
        { bone: 'body', ribbon: true, r0: 0.068, r1: 0.048, pull: 0.12, col: sc1, col2: sc2, rest: [[0.03, 1.38, -0.14], [0.045, 1.2, -0.19], [0.06, 1.0, -0.22], [0.07, 0.82, -0.24]] },
        { bone: 'body', ribbon: true, r0: 0.052, r1: 0.038, pull: 0.13, col: sc2, col2: sc1, rest: [[-0.025, 1.38, -0.14], [-0.035, 1.2, -0.18], [-0.042, 1.02, -0.2], [-0.048, 0.88, -0.21]] }
      ];
    }
    if (rb === 'capetwin') {
      return [
        { bone: 'body', ribbon: true, r0: 0.11, r1: 0.065, pull: 0.13, col: cp, col2: gd, rest: [[-0.13, 1.34, -0.17], [-0.17, 1.02, -0.22], [-0.2, 0.68, -0.26], [-0.22, 0.36, -0.29]] },
        { bone: 'body', ribbon: true, r0: 0.11, r1: 0.065, pull: 0.13, col: cp, col2: gd, rest: [[0.13, 1.34, -0.17], [0.17, 1.02, -0.22], [0.2, 0.68, -0.26], [0.22, 0.36, -0.29]] }
      ];
    }
    if (rb === 'ponytail') {
      return [{ bone: 'head', ribbon: true, r0: 0.088, r1: 0.028, pull: 0.12, col, col2: tip, rest: [[0, 0.06 * S84, -0.22 * S84], [0, -0.12 * S84, -0.25 * S84], [0, -0.32 * S84, -0.25 * S84], [0, -0.52 * S84, -0.23 * S84]] }];
    }
    if (rb === 'headtie') {
      const hb = c.mantle || cp;
      return [
        { bone: 'head', ribbon: true, r0: 0.032, r1: 0.015, pull: 0.1, col: hb, col2: gd, rest: [[-0.02, 0.25 * S84, -0.2 * S84], [-0.05, 0.13 * S84, -0.26 * S84], [-0.08, -0.02, -0.3 * S84]] },
        { bone: 'head', ribbon: true, r0: 0.032, r1: 0.015, pull: 0.1, col: hb, col2: gd, rest: [[0.02, 0.25 * S84, -0.2 * S84], [0.05, 0.12 * S84, -0.25 * S84], [0.08, -0.03, -0.29 * S84]] }
      ];
    }
    if (rb === 'twintail') {
      return [
        { bone: 'head', ribbon: true, r0: 0.08, r1: 0.026, pull: 0.11, col, col2: tip, rest: [[-0.172 * S84, 0.2 * S84, -0.145 * S84], [-0.215 * S84, 0.02 * S84, -0.165 * S84], [-0.24 * S84, -0.18 * S84, -0.175 * S84], [-0.25 * S84, -0.4 * S84, -0.17 * S84]] },
        { bone: 'head', ribbon: true, r0: 0.08, r1: 0.026, pull: 0.11, col, col2: tip, rest: [[0.172 * S84, 0.2 * S84, -0.145 * S84], [0.215 * S84, 0.02 * S84, -0.165 * S84], [0.24 * S84, -0.18 * S84, -0.175 * S84], [0.25 * S84, -0.4 * S84, -0.17 * S84]] }
      ];
    }
    if (rb === 'longhair') {
      return [{ bone: 'head', ribbon: true, r0: 0.12, r1: 0.044, pull: 0.13, col, col2: tip, rest: [[0, -0.02 * S84, -0.22 * S84], [0, -0.22 * S84, -0.24 * S84], [0, -0.44 * S84, -0.24 * S84], [0, -0.64 * S84, -0.21 * S84]] }];
    }
  }
  /* --- Male heroes (zero waist bows — bespoke scarves, ponytails, headband ties & mystic cape ribbons!) --- */
  if (c.male99) {
    if (hs === 'potter') {
      const sc1 = c.scarfCol99 || [0.68, 0.11, 0.16], sc2 = c.scarfAlt99 || [0.94, 0.74, 0.22];
      return [
        { bone: 'body', ribbon: true, r0: 0.072, r1: 0.056, pull: 0.12, col: sc1, col2: sc2, rest: [[0.03, 1.38, -0.14], [0.045, 1.2, -0.19], [0.058, 1.02, -0.22], [0.068, 0.84, -0.235], [0.072, 0.68, -0.24]] },
        { bone: 'body', ribbon: true, r0: 0.058, r1: 0.044, pull: 0.13, col: sc2, col2: sc1, rest: [[-0.025, 1.38, -0.14], [-0.035, 1.22, -0.18], [-0.04, 1.06, -0.2], [-0.045, 0.92, -0.21]] }
      ];
    }
    if (hs === 'witcher') {
      return [
        { bone: 'head', ribbon: true, r0: 0.09, r1: 0.032, pull: 0.12, col, col2: tip, rest: [[0, 0.08 * S84, -0.22 * S84], [0, -0.08 * S84, -0.25 * S84], [0, -0.26 * S84, -0.25 * S84], [0, -0.44 * S84, -0.23 * S84], [0, -0.6 * S84, -0.21 * S84]] }
      ];
    }
    if (hs === 'wizard') {
      return [
        { bone: 'head', ribbon: true, r0: 0.125, r1: 0.05, pull: 0.13, col, col2: tip, rest: [[0, -0.02 * S84, -0.22 * S84], [0, -0.22 * S84, -0.24 * S84], [0, -0.42 * S84, -0.24 * S84], [0, -0.62 * S84, -0.22 * S84], [0, -0.78 * S84, -0.2 * S84]] }
      ];
    }
    if (hs === 'kakashi') {
      const hb = c.mantle || [0.14, 0.18, 0.3];
      return [
        { bone: 'head', ribbon: true, r0: 0.03, r1: 0.014, pull: 0.1, col: hb, col2: mixc(hb, [0.4, 0.5, 0.7], 0.3), rest: [[-0.02, 0.25 * S84, -0.2 * S84], [-0.05, 0.14 * S84, -0.26 * S84], [-0.08, 0.0, -0.3 * S84], [-0.1, -0.14 * S84, -0.32 * S84]] },
        { bone: 'head', ribbon: true, r0: 0.03, r1: 0.014, pull: 0.1, col: hb, col2: mixc(hb, [0.4, 0.5, 0.7], 0.3), rest: [[0.02, 0.25 * S84, -0.2 * S84], [0.05, 0.13 * S84, -0.25 * S84], [0.075, -0.02, -0.29 * S84], [0.09, -0.16 * S84, -0.31 * S84]] }
      ];
    }
    if (hs === 'strange') {
      const cp = c.cape || [0.68, 0.1, 0.14], gd = c.trim || [0.94, 0.74, 0.28];
      return [
        { bone: 'body', ribbon: true, r0: 0.08, r1: 0.036, pull: 0.12, col: cp, col2: gd, rest: [[-0.14, 1.32, -0.17], [-0.17, 1.06, -0.22], [-0.19, 0.78, -0.26], [-0.21, 0.52, -0.29]] },
        { bone: 'body', ribbon: true, r0: 0.08, r1: 0.036, pull: 0.12, col: cp, col2: gd, rest: [[0.14, 1.32, -0.17], [0.17, 1.06, -0.22], [0.19, 0.78, -0.26], [0.21, 0.52, -0.29]] }
      ];
    }
    if (hs === 'alch') {
      return [
        { bone: 'head', ribbon: true, r0: 0.068, r1: 0.022, pull: 0.12, col, col2: tip, rest: [[0, 0.02 * S84, -0.21 * S84], [0, -0.16 * S84, -0.24 * S84], [0, -0.34 * S84, -0.24 * S84], [0, -0.52 * S84, -0.22 * S84]] }
      ];
    }
    if (hs === 'helm') {
      const dk = [0.06, 0.06, 0.09], rd = [0.24, 0.04, 0.06];
      return [
        { bone: 'body', ribbon: true, r0: 0.12, r1: 0.08, pull: 0.14, col: dk, col2: rd, rest: [[-0.12, 1.34, -0.17], [-0.16, 1.02, -0.22], [-0.19, 0.68, -0.26], [-0.22, 0.36, -0.29]] },
        { bone: 'body', ribbon: true, r0: 0.12, r1: 0.08, pull: 0.14, col: dk, col2: rd, rest: [[0.12, 1.34, -0.17], [0.16, 1.02, -0.22], [0.19, 0.68, -0.26], [0.22, 0.36, -0.29]] }
      ];
    }
    return [];   /* Blindfold, Windhero, Thunder: crisp clean silhouettes */
  }
  /* --- 10 Heroines --- */
  const bowCol = sid === 'lunar' || sid === 'elfsage' || sid === 'sunpriest' ? (c.trim || iv) : sid === 'crimson' || sid === 'scarlet' ? (c.robe || iv) : sid === 'shadowcat' ? (c.trim || iv) : iv;
  const sash = [
    { bone: 'body', ribbon: true, r0: 0.044, r1: 0.016, pull: 0.1, col: bowCol, col2: mixc(bowCol, c.robe || col, 0.25), rest: [[-0.022, 0.965, -0.11], [-0.046, 0.84, -0.14], [-0.068, 0.7, -0.18], [-0.088, 0.56, -0.21], [-0.095, 0.46, -0.225]] },
    { bone: 'body', ribbon: true, r0: 0.044, r1: 0.016, pull: 0.1, col: bowCol, col2: mixc(bowCol, c.robe || col, 0.25), rest: [[0.022, 0.965, -0.11], [0.046, 0.84, -0.14], [0.068, 0.7, -0.18], [0.088, 0.56, -0.21], [0.095, 0.46, -0.225]] }
  ];
  if (hs === 'icebraid') {
    return [
      { bone: 'head', ribbon: true, r0: 0.09, r1: 0.028, pull: 0.12, col, col2: tip, rest: [[0.14 * S84, 0.08 * S84, -0.16 * S84], [0.16 * S84, -0.14 * S84, -0.18 * S84], [0.15 * S84, -0.36 * S84, -0.18 * S84], [0.13 * S84, -0.58 * S84, -0.17 * S84], [0.11 * S84, -0.78 * S84, -0.15 * S84]] },
      { bone: 'body', ribbon: true, r0: 0.095, r1: 0.055, pull: 0.13, col: c.cape || col, col2: c.trim || iv, rest: [[0, 1.32, -0.16], [0, 1.04, -0.22], [0, 0.72, -0.26], [0, 0.4, -0.29]] }
    ];
  }
  if (hs === 'twintail' || hs === 'elfsage' || hs === 'catears') {
    const ry0 = hs === 'elfsage' ? 0.14 : 0.21, rw0 = hs === 'elfsage' ? 0.074 : 0.082;
    return [
      { bone: 'head', ribbon: true, r0: rw0, r1: 0.024, pull: 0.11, col, col2: tip, rest: [[-0.172 * S84, ry0 * S84, -0.145 * S84], [-0.215 * S84, (ry0 - 0.17) * S84, -0.165 * S84], [-0.24 * S84, (ry0 - 0.35) * S84, -0.175 * S84], [-0.255 * S84, (ry0 - 0.55) * S84, -0.175 * S84], [-0.25 * S84, (ry0 - 0.75) * S84, -0.165 * S84], [-0.23 * S84, (ry0 - 0.91) * S84, -0.15 * S84]] },
      { bone: 'head', ribbon: true, r0: rw0, r1: 0.024, pull: 0.11, col, col2: tip, rest: [[0.172 * S84, ry0 * S84, -0.145 * S84], [0.215 * S84, (ry0 - 0.17) * S84, -0.165 * S84], [0.24 * S84, (ry0 - 0.35) * S84, -0.175 * S84], [0.255 * S84, (ry0 - 0.55) * S84, -0.175 * S84], [0.25 * S84, (ry0 - 0.75) * S84, -0.165 * S84], [0.23 * S84, (ry0 - 0.91) * S84, -0.15 * S84]] },
      ...sash
    ];
  }
  const tailC1 = sid === 'verdant' ? (c.robe || col) : tip;
  const tailC2 = sid === 'verdant' ? (c.trim || iv) : mixc(tip, col, 0.25);
  return [
    { bone: 'head', ribbon: true, r0: sid === 'verdant' ? 0.07 : 0.11, r1: 0.03, pull: 0.14, col: tailC1, col2: tailC2, rest: [[0, -0.05 * S84, -0.21 * S84], [0, -0.2 * S84, -0.22 * S84], [0, -0.35 * S84, -0.22 * S84], [0, -0.5 * S84, -0.205 * S84], [0, -0.62 * S84, -0.195 * S84]] },
    ...sash
  ];
}
const _a69 = { x: 0, y: 0, z: 0 }, _b69 = { x: 0, y: 0, z: 0 };
function strands69(m) {
  const c = m.col || {}, key = `${c.style99 || ''}|${c.hStyle99 || ''}|${c.ribbon99 || ''}|${c.hairS | 0}|${c.hatT ? 1 : 0}|${c.beard ? 1 : 0}|${c.hatD ? c.hatD.id : ''}`;
  if (!m.st69 || m.st69.key !== key) {
    const S = strandSpec69(c);
    m.st69 = { key, init: false, y: 0, S: S.map(s => ({ s, n: s.rest.length, rl: Float32Array.from(s.rest.flat()), p: new Float32Array(s.rest.length * 3), o: new Float32Array(s.rest.length * 3), len: s.rest.slice(1).map((q, i) => hyp3(q[0] - s.rest[i][0], q[1] - s.rest[i][1], q[2] - s.rest[i][2])) })) };
  }
  return m.st69;
}
/* the skirt's cone round the legs (strands stay outside it): [radius at the belt, growth per metre down] */
function stepStrands69(m, dt) {
  const T = strands69(m), P = m.P; if (!P || !P.head) return;
  if (T.init && T.lx !== undefined && hyp(m.pos.x - T.lx, m.pos.z - T.lz) > 1.2) T.init = false;   /* (a blink, dash or step: start the strands again where the body is, as the cape and skirt do) */
  T.lx = m.pos.x; T.lz = m.pos.z;
  const wx = G.wind.x * 0.8, wz = G.wind.z * 0.8;
  if (!T.init) { for (const S of T.S) { const B = P[S.s.bone]; for (let i = 0; i < S.n; i++) { xf(B, S.rl[i * 3], S.rl[i * 3 + 1], S.rl[i * 3 + 2], _a69); S.p[i * 3] = S.o[i * 3] = _a69.x; S.p[i * 3 + 1] = S.o[i * 3 + 1] = _a69.y; S.p[i * 3 + 2] = S.o[i * 3 + 2] = _a69.z; } } T.init = true; T.y = m.pos.y; }
  const rise = (m.pos.y - T.y) * 0.85; T.y = m.pos.y;   /* (ride the body's rise and fall, like the cape) */
  xf(P.head, 0, 0.215 * S84, 0, _a69); const hx = _a69.x, hy = _a69.y, hz = _a69.z;
  xf(P.body, 0, 1.0, -0.03, _a69); xf(P.body, 0, 1.45, -0.03, _b69);
  const bx0 = _a69.x, by0 = _a69.y, bz0 = _a69.z, bx1 = _b69.x, by1 = _b69.y, bz1 = _b69.z;
  for (const S of T.S) {
    const Bn = P[S.s.bone], p = S.p, o = S.o, n = S.n;
    if (rise) for (let i = 1; i < n; i++) { p[i * 3 + 1] += rise; o[i * 3 + 1] += rise; }
    integrate69(p, o, 1, n, dt, 0.95, 14, wx, wz);
    for (let i = 1; i < n; i++) {   /* a light pull back toward its own shape, weaker toward the tip */
      xf(Bn, S.rl[i * 3], S.rl[i * 3 + 1], S.rl[i * 3 + 2], _a69); const k = S.s.pull * (1 - 0.6 * i / n), q = i * 3;
      p[q] += (_a69.x - p[q]) * k; p[q + 1] += (_a69.y - p[q + 1]) * k; p[q + 2] += (_a69.z - p[q + 2]) * k;
    }
    xf(Bn, S.rl[0], S.rl[1], S.rl[2], _a69); p[0] = o[0] = _a69.x; p[1] = o[1] = _a69.y; p[2] = o[2] = _a69.z;   /* pinned */
    for (let it = 0; it < 3; it++) {
      for (let i = 0; i < n - 1; i++) link69(p, i, i + 1, S.len[i], i ? 0.5 : 0, i ? 0.5 : 1);
      for (let i = 1; i < n; i++) {
        const q = i * 3;
        sphere69(p, q, hx, hy, hz, 0.195 * S84);
        if (S.s.bone === 'head') capsule69(p, q, bx0, by0, bz0, bx1, by1, bz1, 0.18);
        else capsule69(p, q, bx0, by0 - 0.35, bz0 + 0.03, bx1, by1 - 0.25, bz1 + 0.03, 0.16);
      }
    }
  }
}
/* who wears moving strands this frame: the nearest mages up close, whatever they wear (8 in the fixed profile) */
const ST69 = { list: [] };   /* (who and how many: DETAIL83) */
function pick69() {
  const L = ST69.list, max = clothMax83(); L.length = 0;
  for (const m of G.mages) {
    const ok = !m.isMon && !m.dummy && m.mesh && m.P && m.P.head && m.P.body && (m.state === 'alive' || m.state === 'drop' || m.fall60) && m.vis83 && m.dist < (m.st69on ? DETAIL83.far : DETAIL83.near) ;
    if (ok) L.push(m); else if (m.st69on) off69(m);
  }
  if (L.length > max) { L.sort((a, b) => a.dist - b.dist); for (let i = max; i < L.length; i++) if (L[i].st69on) off69(L[i]); L.length = max; }
  for (const m of L) m.st69on = true;
}
function buildMages69() {
  for (const m of ST69.list) {
    if (!m.st69on || !m.st69 || !m.st69.init || (m.isPlayer && cam.curDist < 0.55 && G.state === 'play')) continue;
    const t = tint65(m);
    for (const S of m.st69.S) {
      const c = [S.s.col[0] * t[0], S.s.col[1] * t[1], S.s.col[2] * t[2]];
      const c2 = S.s.col2 ? [S.s.col2[0] * t[0], S.s.col2[1] * t[1], S.s.col2[2] * t[2]] : c;
      if (S.s.ribbon) { const B = m.P[S.s.bone] || m.P.body; ribbon69(S.p, S.n, S.s.r0, S.s.r1, c, c2, [B[0], B[1], B[2]]); }
      else tube69(S.p, S.n, S.s.r0, S.s.r1, c, c2);
    }
  }
}
//# sourceURL=game/4-mages/0940_strands-ponytail-side-locks-beard.js

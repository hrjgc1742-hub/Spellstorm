/* ===== 0320_v15_casting-poses.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== v15 → Casting poses (elbows, one move set per thing you hold) ===== */
const NP15 = 14, ELB15 = 0.31, WSC15 = 0.78;   /* (... and the wand drawn at 78% — it read as a spear) */   /* (pose length; shoulder to elbow — the arm mesh is cut there) */
const KM15 = { le: 0, tw: 1, cr: 2, lx: 3, ly: 4, lz: 5, rx: 6, ry: 7, rz: 8, wx: 9, wy: 10, wz: 11, el: 12, er: 13 };
function P15(o) { const v = [0, 0, 0, 0, 0, 0.12, 0, 0, -0.12, 0, 0, 0, 0.25, 0.25]; for (const k in o) v[KM15[k]] = o[k]; return v; }
function K15(base, o) { const v = base.slice(); for (const k in o) v[KM15[k]] = o[k]; return v; }
/* att: how the weapon is held */
const AN15 = {};
(function () {
  const I = P15({ lx: -0.08, lz: 0.13, el: 0.32, rx: -0.22, rz: -0.13, er: 0.95 });   /* relaxed; the casting forearm carried forward */
  const k = o => K15(I, o);
  /* the moves every hold shares (what the arms and body do); each hold below adds how its weapon sits */
  const moves = {
    cast: k({ rx: -1.42, ry: 0.06, er: 0.1, lx: -0.55, lz: 0.3, el: 1.0, tw: -0.06 }),
    hold: {
      stream: k({ rx: -1.45, ry: 0.14, rz: -0.06, er: 0.12, lx: -1.35, ly: -0.16, lz: 0.08, el: 0.22, le: 0.05 }),
      charm: k({ rx: -0.75, ry: 0.5, rz: -0.25, er: 1.75, lx: -1.0, lz: 0.45, el: 0.35, tw: 0.22 })
    },
    acts: {
      flick: { dur: 0.24, keys: [[0, k({ rx: -1.0, er: 1.55, ry: 0.2, tw: 0.16 })], [0.38, k({ rx: -1.55, er: 0.02, ry: -0.04, tw: -0.1, le: 0.06, lx: -0.5, el: 1.0 })], [1, null]] },
      burst: { dur: 0.75, keys: [[0, k({ rx: -1.0, er: 1.5, tw: 0.15 })], [0.2, k({ rx: -1.55, er: 0.05, tw: -0.12, lx: -0.9, el: 1.4 })], [0.38, k({ rx: -0.9, er: 1.5, lx: -1.55, el: 0.05, tw: 0.12 })],
        [0.56, k({ rx: -1.55, er: 0.05, lx: -0.9, el: 1.4, tw: -0.12 })], [0.74, k({ rx: -1.0, er: 1.5, lx: -1.5, el: 0.1 })], [0.88, k({ rx: -1.55, er: 0.05, le: 0.06 })], [1, null]] },
      thrust: { dur: 0.34, keys: [[0, k({ rx: -0.85, ry: 0.4, er: 1.7, tw: 0.22, le: -0.04 })], [0.38, k({ rx: -1.52, ry: -0.05, er: 0.0, tw: -0.16, le: 0.14, cr: 0.06 })], [1, null]] },
      low: { dur: 0.48, keys: [[0, k({ rx: -2.0, ry: 0.3, er: 1.1 })], [0.42, k({ rx: -0.7, ry: 0.15, er: 0.05, le: 0.24, cr: 0.18, lx: -0.4, el: 0.8 })], [1, null]] },
      sweep: { dur: 0.42, keys: [[0, k({ rx: -1.45, ry: 1.05, er: 0.7, tw: 0.42 })], [0.55, k({ rx: -1.45, ry: -1.0, er: 0.08, tw: -0.42 })], [1, null]] },
      raise: { dur: 0.62, keys: [[0, k({ rx: -1.2, er: 1.2 })], [0.4, k({ rx: -2.95, rz: -0.12, er: 0.08, le: -0.12 })], [0.75, k({ rx: -2.9, rz: -0.1, er: 0.12, le: -0.1 })], [1, null]] },
      lift: { dur: 0.7, keys: [[0, k({ rx: -0.6, er: 0.4, lx: -0.4, el: 0.4, cr: 0.14 })], [0.45, k({ rx: -2.7, er: 0.15, lx: -2.5, el: 0.2, le: -0.1 })], [0.62, k({ rx: -1.45, er: 0.05, le: 0.15 })], [1, null]] },
      guard: { dur: 0.7, keys: [[0, k({ rx: -1.35, ry: 0.55, er: 1.55, lx: -1.35, ly: -0.55, el: 1.55, tw: 0.15 })], [0.4, k({ rx: -1.45, ry: 0.45, er: 1.45, lx: -1.45, ly: -0.45, el: 1.45, tw: -0.12 })], [0.75, k({ rx: -1.35, ry: 0.5, er: 1.5, lx: -1.35, ly: -0.5, el: 1.5 })], [1, null]] },
      parry: { dur: 0.22, keys: [[0, k({ rx: -1.9, ry: 0.55, er: 1.0 })], [0.5, k({ rx: -1.5, ry: -0.55, er: 0.2 })], [1, null]] },
      slam: { dur: 0.6, keys: [[0, k({ rx: -2.8, er: 0.5, lx: -2.7, el: 0.5, le: -0.12 })], [0.42, k({ rx: -0.75, er: 0.05, lx: -0.75, el: 0.05, le: 0.32, cr: 0.24 })], [0.7, k({ rx: -0.8, er: 0.1, lx: -0.8, el: 0.1, le: 0.25, cr: 0.18 })], [1, null]] },
      push: { dur: 0.42, keys: [[0, k({ rx: -1.1, er: 1.6, ry: 0.3, lx: -1.1, el: 1.6, ly: -0.3, le: -0.06 })], [0.35, k({ rx: -1.55, er: 0.0, ry: 0.12, lx: -1.55, el: 0.0, ly: -0.12, le: 0.16 })], [1, null]] },
      point: { dur: 0.32, keys: [[0, k({ rx: -1.2, er: 0.9 })], [0.35, k({ rx: -1.62, er: 0.0, lx: -0.4, el: 0.9 })], [1, null]] },
      meteor: { dur: 0.95, keys: [[0, k({ rx: -1.4, er: 0.9, lx: -1.4, el: 0.9 })], [0.32, k({ rx: -3.0, er: 0.15, rz: -0.25, lx: -3.0, el: 0.15, lz: 0.25, le: -0.16 })], [0.55, k({ rx: -3.05, er: 0.1, rz: -0.3, lx: -3.05, el: 0.1, lz: 0.3, le: -0.18 })],
        [0.75, k({ rx: -1.1, er: 0.0, lx: -1.0, el: 0.1, le: 0.26, cr: 0.12 })], [1, null]] },
      sing: { dur: 1.0, keys: [[0, k({ rx: -1.0, rz: -0.9, er: 0.6, lx: -1.0, lz: 0.9, el: 0.6 })], [0.45, k({ rx: -2.3, rz: -0.65, er: 0.25, lx: -2.3, lz: 0.65, el: 0.25, le: -0.12 })], [0.8, k({ rx: -2.4, rz: -0.6, er: 0.2, lx: -2.4, lz: 0.6, el: 0.2, le: -0.1 })], [1, null]] },
      /* v2.19, each element its own (a key's third part sets the weapon's own angle: wx its pitch, wy its turn — a staff spun, driven upright into the ground) */
      dig: { dur: 0.5, fw: 55, keys: [[0, k({ rx: 0.45, ry: 0.3, er: 0.35, le: 0.34, cr: 0.28, tw: 0.45, lx: -0.6, el: 0.9 }), { wx: -2.3 }], [0.22, k({ rx: -1.5, ry: -0.05, er: 0.04, le: 0.14, cr: 0.06, tw: -0.22, lx: -0.45, el: 0.9 }), { wx: -4.6 }],
        [0.6, k({ rx: -1.35, er: 0.1, tw: -0.1, le: 0.06 }), { wx: -4.75 }], [1, k({}), { wx: -6.18 }]] },   /* Earth's tap: the staff's head dug into the ground behind you, then scooped under and round at the foe — the stone flung out (dig19) */
      stomp: { dur: 0.9, keys: [[0, k({ rx: -1.2, er: 0.9, lx: -1.2, el: 0.9 }), { wx: -0.1 }], [0.32, k({ rx: -2.75, er: 0.35, lx: -2.75, el: 0.35, le: -0.16, cr: -0.04 }), { wx: 0.1 }], [0.5, k({ rx: -2.85, er: 0.3, lx: -2.85, el: 0.3, le: -0.2 }), { wx: 0.12 }],
        [0.6, k({ rx: -0.85, er: 0.5, lx: -0.85, el: 0.5, le: 0.25, cr: 0.3 }), { wx: -0.15 }], [0.84, k({ rx: -0.88, er: 0.5, lx: -0.88, el: 0.5, le: 0.22, cr: 0.26 }), { wx: -0.13 }], [1, null]] },   /* Earth's ultimate: raised high in both hands, then driven upright down onto the ground (its foot just meets it): the earth shakes (stomp19) */
      twirl: { dur: 1.0, keys: [[0, k({ rx: -2.3, ry: 0.8, rz: -0.2, er: 0.35, tw: 0.25 })], [0.18, k({ rx: -2.8, ry: -0.1, er: 0.15, tw: 0.05, le: -0.08 })], [0.36, k({ rx: -2.3, ry: -0.9, rz: 0.2, er: 0.35, tw: -0.2 })], [0.54, k({ rx: -2.8, ry: 0.1, er: 0.15, tw: 0.05 })],
        [0.7, k({ rx: -2.3, ry: 0.85, rz: -0.2, er: 0.35, tw: 0.25 })], [0.86, k({ rx: -3.0, ry: 0, er: 0.05, le: -0.14, lx: -2.7, el: 0.25 })], [1, null]] },   /* Wind's ultimate: the fan whirled round overhead, twice, then both arms up at the sky */
      drink: { dur: 0.8, keys: [[0, k({ lx: -0.9, lz: 0.12, el: 1.5 })], [0.28, k({ lx: -1.38, ly: 0.32, lz: -0.12, el: 2.35, le: -0.05 })], [0.82, k({ lx: -1.4, ly: 0.3, lz: -0.1, el: 2.3, le: -0.07 })], [1, null]] },   /* a draught to the lips (0395) */
      toss: { dur: 0.42, keys: [[0, k({ lx: -2.55, lz: 0.28, el: 1.25, tw: 0.22 })], [0.42, k({ lx: -1.3, lz: 0.08, el: 0.05, tw: -0.2, le: 0.08 })], [1, null]] },   /* the free arm back, then over: a throw (0395) */
      flow: { dur: 0.48, keys: [[0, k({ rx: -1.15, ry: 0.65, rz: -0.25, er: 0.85, tw: 0.28 })], [0.3, k({ rx: -1.6, ry: -0.35, rz: 0.12, er: 0.5, tw: -0.16 })], [0.55, k({ rx: -1.45, ry: 0.08, er: 0.05, le: 0.12, lx: -1.0, el: 0.6 })], [1, null]] },   /* Water's tap: a swirl one way and back, then poured out at the foe */
      open: { dur: 0.52, keys: [[0, k({ le: 0.28, cr: 0.18, lx: -1.25, el: 0.45 })], [0.55, k({ le: 0.22, cr: 0.14, lx: -1.5, ly: -0.12, el: 0.25, tw: 0.08 })], [1, null]] },   /* crouch & reach: chest/loot interaction */
      mend: { dur: 0.68, keys: [[0, k({ rx: -2.2, er: 0.6, le: -0.08, tw: 0.16 })], [0.28, k({ rx: -0.95, er: 0.12, le: 0.2, cr: 0.1, tw: -0.14 })], [0.56, k({ rx: -2.15, er: 0.55, le: -0.06, tw: 0.14 })], [0.8, k({ rx: -0.9, er: 0.1, le: 0.22, cr: 0.12, tw: -0.14 })], [1, null]] },   /* double anvil hammer tap */
      cheer: { dur: 1.05, keys: [[0, k({ rx: -1.2, er: 1.0, lx: -1.0, el: 0.9 })], [0.28, k({ rx: -3.02, rz: -0.22, er: 0.08, lx: -2.75, lz: 0.35, el: 0.18, le: -0.15, tw: 0.22 })], [0.52, k({ rx: -2.85, rz: -0.35, er: 0.22, lx: -2.55, lz: 0.45, el: 0.28, le: -0.12, tw: -0.2 })], [0.78, k({ rx: -3.02, rz: -0.22, er: 0.08, lx: -2.75, lz: 0.35, el: 0.18, le: -0.14, tw: 0.1 })], [1, null]] },   /* triumph / boss-kill celebration */
      wave: { dur: 1.05, keys: [[0, k({ lx: -2.5, lz: 0.35, el: 0.65 })], [0.25, k({ lx: -2.65, lz: 0.68, el: 0.4, tw: 0.08 })], [0.5, k({ lx: -2.6, lz: 0.15, el: 0.55, tw: -0.05 })], [0.75, k({ lx: -2.65, lz: 0.68, el: 0.4, tw: 0.08 })], [1, null]] },   /* friendly emote wave */
      bow: { dur: 0.95, keys: [[0, k({ le: 0.05, lx: -0.5, lz: 0.18, el: 1.3 })], [0.35, k({ le: 0.58, cr: 0.08, lx: -0.65, ly: -0.4, el: 1.65, rx: -0.15, er: 0.5 })], [0.72, k({ le: 0.55, cr: 0.08, lx: -0.65, ly: -0.4, el: 1.65 })], [1, null]] }   /* respectful duel bow */
    }
  };
  /* one hold: the shared moves, with how this weapon sits (wf(v): the grip from the arm pose) */
  function set(att, tip, wf, extra) {
    const f = v => (v ? wf(v.slice()) : v), S = Object.assign({ att, tip, idle: f(I), aim: 1, freeL: 1, cast: f(moves.cast), hold: {}, acts: {} }, extra || {});
    for (const h in moves.hold) S.hold[h] = f(moves.hold[h]);
    for (const a in moves.acts) S.acts[a] = { dur: moves.acts[a].dur, fw: moves.acts[a].fw, keys: moves.acts[a].keys.map(K => { const v = f(K[1] || (K[2] ? I : null)); if (v && K[2]) for (const q in K[2]) v[KM15[q]] = K[2][q]; return [K[0], v]; }) };   /* (K[2]: the weapon's own angle, over the grip's) */
    return S;
  }
  const fwd = v => clamp((-v[6] - 0.3) / 1.2, 0, 1);
  AN15.hands = set('floatR', 0, v => v);
  AN15.orb = set('floatR', 0, v => v);
  /* the wand points down and forward at rest */
  AN15.wand = set('arm', 0.92, v => { v[9] = 2.0 + 0.9 * fwd(v) - 0.5 * clamp(v[13] - 0.9, 0, 1); v[10] = 0; v[11] = 0; return v; });
  /* the staff stands in the hand; its head tips forward as the arm reaches, back when it is raised overhead */
  AN15.staff = set('hand', 1.0, v => { const up = clamp((-v[6] - 1.9) / 1.0, 0, 1); v[9] = 0.1 + 0.62 * fwd(v) * (1 - up) - 0.25 * up; v[10] = 0; v[11] = 0; if (v[3] > -0.5) { v[3] = Math.min(v[3], -0.35 - 0.4 * fwd(v)); v[12] = Math.max(v[12], 0.9); v[4] = -0.35; } return v; });
  AN15.staff.idle[3] = -0.08; AN15.staff.idle[12] = 0.32; AN15.staff.idle[4] = 0;   /* (standing, the free hand rests) */
})();
/* start a move on a mage (and forget it after it ends) */
function act15(m, name, speed) {
  if (name === 'flick') { const k = (m._chg || 0) > 0 ? 'release' : 'quick'; if (busy855(m, k) || act855(m, k)) return; }   /* (castSlotRun's left click, 'flick': the quick action, 1630 — busy: the bolt flies, the arm keeps the higher move) */
  const A = anim38(m); if (!A || !A.acts[name]) return; m.act15 = { a: name, t: 0, dur: A.acts[name].dur / (speed || 1) }; }
const _pv15 = new Array(NP15).fill(0), _pa15 = new Array(NP15).fill(0);
function lerpv15(a, b, k, out) { for (let i = 0; i < NP15; i++) out[i] = a[i] + (b[i] - a[i]) * k; return out; }
function animate15(m, dt, A) {
  chgEv855(m);   /* (1630) */
  if (!m.pose15 || m.pose15.length !== NP15) m.pose15 = A.idle.slice();
  const tgt = _pv15;
  for (let i = 0; i < NP15; i++) tgt[i] = A.idle[i];
  const H = m.hold15 && A.hold[m.hold15] ? A.hold[m.hold15] : (m.castT > 0 && !m.act15 ? A.cast : null);
  /* the body — steps, lean, bob, breathing, the air, a stagger — and the free arms' swing */
  const st = !!m.st843 || stanceOn843(m);   /* (the laser's stance) */
  motion60(m, dt, A, tgt, !!(H || m.act15 || st));
  carry855(m, A, tgt, dt, !!(H || m.act15 || st));   /* (how the weapon is carried — the staff planted, tilted when running; the free hand's grip) */
  /* held moves (stream, charm) and the generic casting pose */
  if (H) for (let i = 0; i < NP15; i++) tgt[i] = H[i];
  /* keyframed moves */
  let fast = false;
  const C = m.act15;
  if (C) {
    C.t += dt; const def = A.acts[C.a];
    if (!def || C.t >= C.dur) { m.act15 = null; if (m.pose15[1] > Math.PI) m.pose15[1] -= TAU; for (const j of [9, 10]) m.pose15[j] = angWrap(m.pose15[j]); }   /* (a staff spun round ends where it began) */
    else {
      const k = C.t / C.dur, K = def.keys; let i = 0; while (i < K.length - 2 && k > K[i + 1][0]) i++;
      const a0 = K[i][1] || tgt, a1 = K[i + 1][1] || tgt, s = clamp((k - K[i][0]) / Math.max(1e-4, K[i + 1][0] - K[i][0]), 0, 1), e = s * s * (3 - 2 * s);
      lerpv15(a0, a1, e, _pa15); for (let j = 0; j < NP15; j++) tgt[j] = _pa15[j]; fast = true;
    }
  }
  /* aim pitch: the casting arm follows where you aim up or down */
  if (A.aim && (H || C) && Number.isFinite(m.aimDy15)) tgt[6] -= Math.asin(clamp(m.aimDy15, -0.9, 0.9));
  if (A.att === 'hand') twist855(m, tgt);   /* (two hands on the staff square the body to it) */
  /* Arcane's held left click takes its stance — the staff a spear, the wand a duel, the orb before you */
  if (st && stance843(m, A, tgt, dt)) fast = true;
  /* the joints move like limbs, not dials: each follows its target on a critically damped spring (fast during a move) */
  const P = m.pose15, V = m.poseV61 || (m.poseV61 = new Array(NP15).fill(0)), w = C && C.fw && C.t < C.fwT ? C.fw : fast ? 32 : 15, h = Math.min(dt, 0.05), d = 1 + 2 * w * h + w * w * h * h;   /* (a release springs faster: act855) */
  for (let i = 0; i < NP15; i++) { V[i] = (V[i] + w * w * (tgt[i] - P[i]) * h) / d; P[i] += V[i] * h; }   /* (implicit: stable at any frame time) */
}
/* the forearm: the upper arm's matrix, bent at the elbow */
function fore15(F, arm, e) { M4.copy(F, arm); M4.translate(F, 0, -ELB15, 0); M4.rotX(F, -e); M4.translate(F, 0, ELB15, 0); }
function pose15(m, A) {
  const P = m.P, v = m.pose15, M = mo60(m);
  /* the body leans, banks, twists and squashes; the head looks (motion60) */
  const ry0 = m.bob - v[2] * 0.6 - M.sq + M.cr, tw = v[1] + M.tw + M.tw2, lean = v[0] + M.lean + M.sq * 1.1 + M.fp, roll = M.roll + M.fr;
  const ry = ry0 + reach60(m, ry0, tw, lean, roll);   /* (the hips sink so the planted feet reach the ground) */
  M4.ident(P.root); M4.translate(P.root, m.pos.x, m.pos.y + ry, m.pos.z); M4.rotY(P.root, m.yaw);
  M4.copy(P.body, P.root); M4.rotY(P.body, tw); M4.rotX(P.body, lean); if (roll) M4.rotZ(P.body, roll);
  /* in the laser's stance the hands go onto the weapon (arms843) and the head stays on the foe as the body turns side-on */
  const Z = m.st843, a = Z ? arms843(m, A, v, P.body) : v;
  M4.copy(P.head, P.body); M4.translate(P.head, 0, 1.45, 0); M4.rotY(P.head, M.hy - (Z ? Z.w * v[1] : 0)); M4.rotX(P.head, M.hp + (m.sty89 ? m.sty89.head : 0)); if (M.hr) M4.rotZ(P.head, M.hr);   /* (the element's & model's carriage and tilt of the head) */
  m.lean = lean; m.ry60 = ry;   /* (the cloak's collision reads the body: capeStep) */
  legs60(m, ry); skirt855(m);   /* feet planted by IK */
  M4.copy(P.armL, P.body); M4.translate(P.armL, SHO74, 1.36, 0); M4.rotY(P.armL, a[4]); M4.rotZ(P.armL, a[5]); M4.rotX(P.armL, a[3]);
  M4.copy(P.armR, P.body); M4.translate(P.armR, -SHO74, 1.36, 0); M4.rotY(P.armR, a[7]); M4.rotZ(P.armR, a[8]); M4.rotX(P.armR, a[6]);
  if (!P.foreL) { P.foreL = M4.create(); P.foreR = M4.create(); }
  fore15(P.foreL, P.armL, a[12]); fore15(P.foreR, P.armR, a[13]);
  xf(P.foreL, 0, -0.66, 0.02, m.handL); xf(P.foreR, 0, -0.66, 0.02, m.handR);
  armsFit855(m, A, a);   /* (a hand or forearm inside the outfit is solved out of it) */
  if (A.att === 'hand') { plantArm855(m, a); twoHandR855(m, a); }   /* (standing still, the hand up the planted staff; two hands on it, the right comes in) */
  const S = P.staff;
  switch (A.att) {
    case 'arm': M4.copy(S, P.foreR); M4.translate(S, 0, -0.66, 0.02); M4.rotX(S, v[9]); M4.rotY(S, v[10]); M4.rotZ(S, v[11]); M4.scale(S, WSC15, WSC15, WSC15);
      if (Z) wand843(S, m.handR, Z.wdw, Z.w); break;   /* (the wand from the hand along the beam) */
    case 'hand': {   /* the staff stands in the hand and swings a little with the body's motion (it has weight); gliding, angled clear of the cloak wing */
      const h = m.handR; let yw = m.yaw + v[1] + v[10], pt = v[9] + 0.6 * lean + clamp(-M.af * 0.012, -0.25, 0.25), rl = v[11] + 0.5 * roll + clamp(M.al * 0.01, -0.2, 0.2);
      if (m.gliding) { pt += 0.45; rl -= 0.28; }
      if (Z) { const d = Z.wdw, k = Z.w; yw += angWrap(Math.atan2(d.x, d.z) - yw) * k; pt += (Math.acos(clamp(d.y, -1, 1)) - pt) * k; rl *= 1 - k; }   /* (levelled along the beam, a spear) */
      M4.ident(S); M4.translate(S, h.x, h.y, h.z); M4.rotY(S, yw); M4.rotX(S, pt); M4.rotZ(S, rl); if (Z) M4.translate(S, 0, ST843.slide * Z.w, 0);
      plantStaff855(m, S); staffFit855(m, S); offHand855(m, A, a, S); break;   /* (planted when you stand; its shaft kept out of the body, the head, the legs and the ground; the free hand onto it) */
    }
    case 'floatR': orb61(m, S, v, M); break;
    default: M4.copy(S, P.head);
  }
  xf(S, 0, A.att === 'floatR' ? 0 : A.tip, 0, m.tip);
}
/* the Astral Orb floats on its own (v2.11): it circles you, and while you attack (a cast in the last 0.9 s, a charge, a stream) it waits
   before you, where the spells leave from (orbFront61) — on a spring, so it glides. Bare hands' magic floats over the casting palm */
const ORB61 = { R: 0.85, y: 1.5, spin: 1.7, keep: 0.9 }, _of61 = { x: 0, y: 0, z: 0 };   /* (0.85 m out at 1.5 m, a turn every 3.7 s) */
function orbFront61(m, o) { const c = Math.cos(m.yaw), s = Math.sin(m.yaw); o.x = m.pos.x + s * 0.7 - c * 0.32; o.y = m.pos.y + 1.6; o.z = m.pos.z + c * 0.7 + s * 0.32; return o; }   /* (before you, a little to the right, at the shoulder) */
function orb61(m, S, v, M) {
  const h = m.handR, Z = m.st843; let tx, ty, tz;
  if (hold89(m) === 'orb') {
    if (m.lz85 || m.chg > 0 || G.time - m.atk21 < ORB61.keep) { orbFront61(m, _of61); tx = _of61.x; ty = _of61.y + 0.04 * Math.sin(G.time * 5.2 + (m.id | 0)); tz = _of61.z; }
    else {
      const hs = M.sp || 0, runK = clamp(hs / 6, 0, 1), spn = ORB61.spin * (1 + 0.85 * runK), a = G.time * spn + (m.id | 0) * 1.3;
      const rad = ORB61.R * (1 - 0.14 * runK) + 0.08 * runK * Math.sin(a * 2);
      tx = m.pos.x + Math.sin(a) * rad;
      ty = m.pos.y + ORB61.y + (0.14 + 0.08 * runK) * Math.sin(a + (m.id | 0) * 0.7);
      tz = m.pos.z + Math.cos(a) * rad;
    }
  } else { const a = m.yaw + v[1], reach = clamp((-v[6] - 0.9) / 0.6, 0, 1) * clamp(1 - v[13] / 0.8, 0, 1), f = 0.16 + 0.3 * reach;
    tx = h.x + Math.sin(a) * f; ty = h.y + 0.2 - 0.08 * reach + Math.sin(G.time * 3 + m.id) * 0.04; tz = h.z + Math.cos(a) * f; }
  if (Z && Z.ow) { const o = Z.ow, k = Z.w; tx += (o.x - tx) * k; ty += (o.y - ty) * k; tz += (o.z - tz) * k; }   /* (the laser's stance — before your chest, between your hands) */
  let O = m.orb61; const dt = Math.min(M.dt || 0, 0.05);
  if (!O || Math.abs(O.x - tx) + Math.abs(O.y - ty) + Math.abs(O.z - tz) > 3) O = m.orb61 = { x: tx, y: ty, z: tz, vx: 0, vy: 0, vz: 0 };
  else if (dt > 0) { const k = 260, c = 22; O.vx += (k * (tx - O.x) - c * O.vx) * dt; O.vy += (k * (ty - O.y) - c * O.vy) * dt; O.vz += (k * (tz - O.z) - c * O.vz) * dt; O.x += O.vx * dt; O.y += O.vy * dt; O.z += O.vz * dt; }
  orbFit855(m, O);   /* (never into the body or the head) */
  M4.ident(S); M4.translate(S, O.x, O.y, O.z); M4.rotY(S, G.time * (m.chg > 0 || m.lz85 ? 4.2 : 1.8)); M4.rotX(S, 0.22 * Math.sin(G.time * 1.4 + (m.id | 0))); M4.rotZ(S, 0.16 * Math.cos(G.time * 1.1 + (m.id | 0)));
  if (m.hold15 === 'charm' || m.hold15 === 'charge' || Z) { const s = 1 + Math.min(1, m.chg || 0) * (Z ? lerp(0.6, ORB843, Z.w) : 0.6); M4.scale(S, s, s, s); }
}
/* every cast moves the body */
const COMBO_ACT15 = { overcharge: 'raise', regrowth: 'raise', holyShield: 'raise', tailwind: 'sweep', healingRain: 'raise', stoneWall: 'slam' };
const AURA15 = { overcharge: 1, regrowth: 1, holyShield: 1, tailwind: 1, healingRain: 1 };
function animateMage(m, dt) {
  const A = anim38(m);   /* the pose set for what the mage holds */
  if (!A) { m.act15 = null; return; }   /* (a mage always has its spells, so it always has a pose set) */
  if (m.gliding || m.state === 'drop') m.act15 = null;   /* (gliding and the skydive pose through motion60 too) */
  m.hideWpn15 = m.wpnOut15 > G.time;
  animate15(m, dt, A);
}
function computePose(m) {
  const A = anim38(m);
  if (!A || !m.pose15) return computePoseBase(m);
  pose15(m, A);
}
//# sourceURL=game/4-mages/0320_v15_casting-poses.js

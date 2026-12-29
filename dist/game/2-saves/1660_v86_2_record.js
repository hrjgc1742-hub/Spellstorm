/* ===== 1660_v86_2_record.js · 2 Saves & Papers ===== */ 'use strict';
/* ===== Gameplay data (1 of 4): what a mage does in a match ===== */

const REC862 = { all: false, recs: new Map(), on: false, t: 0, fps: [], bin: 6 };
const RECF862 = ['comb', 'castsC', 'shots', 'hits', 'inc', 'refl', 'reactS', 'reactN', 'toward', 'away', 'blinks', 'jumps', 'lowMana', 'third', 'hitN', 'dmg', 'taken', 'kills', 'secs', 'lzN', 'lzSec', 'lzD', 'lzDn', 'lzTk', 'lzTk2'];
function freshRec862() {
  const r = { casts: { L: 0, H: 0, R: 0, U: 0 }, dist: new Array(10).fill(0), seen: 0, foe: null, ck: 0, combat: false, grd: true, quiet: -9, pend: -1, wardT: -9, lastCast: -9, fell: null, place: 0 };
  for (const k of RECF862) r[k] = 0;
  return r;
}
/* the record of a mage this match: you always; every mage when a test asks (REC862.all) */
function rec862(m) { return m && REC862.on ? REC862.recs.get(m) || null : null; }
function startRec862() {
  REC862.recs.clear(); REC862.on = true; REC862.t = 0; REC862.fps = [];
  for (const m of G.mages) if (!m.isMon && (m.isPlayer || REC862.all)) REC862.recs.set(m, freshRec862());
  const p = G.player, r = rec862(p);
  if (r) { r.el = typeof startEl38 === 'function' ? startEl38() : (p.book || ''); r.look = p.look66 || 'staff'; r.set = typeof curSet84 === 'function' ? curSet84() : ''; }
  REC862.seen = new WeakSet();
  fieldStart863();   /* every mage's result */
}
/* a bolt is "at" m: inside R metres and closing fast (the reflect's window) */
function boltAt862(m, q, R) {
  const rx = m.pos.x - q.x, ry = m.pos.y + 1.1 - q.y, rz = m.pos.z - q.z, d = hyp3(rx, ry, rz); if (d > R || d < 1e-3) return false;
  const sp = hyp3(q.vx, q.vy, q.vz) || 1; return (q.vx * rx + q.vy * ry + q.vz * rz) / d > sp * 0.8;
}
function foe862(m, o) { return o !== m && !o.isMon && o.state === 'alive' && !ally(o, m); }
/* every frame of a match */
function tickRec862(dt) {
  if (!REC862.on) return;
  const watch = G.landed || REC862.all;   /* (your numbers start when you land; every mage's shots from the start: the field, v86.3) */
  if (watch) REC862.t += dt;
  /* the bolts: new ones (shots), the ones flying at someone we watch (incoming; return fire starts) */
  const seen = REC862.seen;
  for (const q of G.proj) {
    if (!seen.has(q)) {
      seen.add(q); fieldShot863(q);
      const r = watch && q.owner && !q.defl ? rec862(q.owner) : null; if (r && q.owner.state === 'alive') { r.shots++; q.rec862 = q.owner; }   /* (the bolt remembers whose: after a reflect it is no one's hit) */
    }
    if (!watch || !q.owner || q.defl) continue;
    for (const [m, r] of REC862.recs) {
      if (m === q.owner || m.state !== 'alive' || ally(q.owner, m) || (q.inc862 && q.inc862.includes(m)) || !boltAt862(m, q, 12)) continue;
      (q.inc862 || (q.inc862 = [])).push(m); r.inc++;
      if (r.pend < 0 && G.mt - r.lastCast > 3) r.pend = G.mt;   /* the first bolt after a quiet spell: how long until you answer */
    }
  }
  if (!watch) return;
  for (const [m, r] of REC862.recs) {
    if (m.state !== 'alive') continue;
    if (!m.isBot && !G.landed) continue;
    r.secs += dt;
    if (r.pend >= 0 && G.mt - r.pend > 4) r.pend = -1;
    /* combat: the nearest living rival inside 45 m that m can see (looked again every quarter second) */
    if ((r.ck -= dt) <= 0) {
      r.ck = 0.25; let best = null, bd = 45;
      for (const o of G.mages) { if (!foe862(m, o)) continue; const d = hyp3(o.pos.x - m.pos.x, o.pos.y - m.pos.y, o.pos.z - m.pos.z); if (d < bd) { bd = d; best = o; } }
      r.foe = best; r.combat = !!best && hasLOS(m.pos.x, m.pos.y + 1.6, m.pos.z, best.pos.x, best.pos.y + 1.3, best.pos.z);
    }
    const g = !!m.onGround;
    if (r.combat && r.foe && r.foe.state === 'alive') {
      r.comb += dt;
      const dx = r.foe.pos.x - m.pos.x, dz = r.foe.pos.z - m.pos.z, d = hyp(dx, dz) || 1, v = (m.vel.x * dx + m.vel.z * dz) / d;
      if (v > 1.5) r.toward += dt; else if (v < -1.5) r.away += dt;
      if (m.mana < 25) r.lowMana += dt;
      if (r.grd && !g && m.vel.y > 2.5) r.jumps++;
    }
    r.grd = g;
  }
  /* the frame rate you played at (the counter the Settings show: frames in the last second) */
  if (typeof FPS63 === 'object' && FPS63.fps && (REC862.fpsT = (REC862.fpsT || 0) + dt) >= 1) { REC862.fpsT = 0; if (REC862.fps.length < 3600) REC862.fps.push(FPS63.fps); }
}
/* a cast (castSlot, castUlt, the laser): which kind, and in combat or not; it answers a bolt that came at you */
function rec862Cast(m, kind) {
  if (m && m.isPlayer) crumb863('cast ' + kind);   /* the trail */
  const r = rec862(m); if (!r) return;
  r.casts[kind] = (r.casts[kind] || 0) + 1;
  if (r.combat) r.castsC++;
  if (r.pend >= 0) { const k = G.mt - r.pend; if (k >= 0 && k < 4) { r.reactS += k; r.reactN++; } r.pend = -1; }
  r.lastCast = G.mt;
}
/* a stream (the laser, the flamethrower) — started, each hit (how many foes it went through), ended (how long it ran) */
function recStream9410(m, what, L, n) {
  const r = rec862(m); if (!r || !L) return;
  if (what === 'start') { r.lzN++; return; }
  if (what === 'end') { r.lzSec += L.t || 0; return; }
  r.lzTk++; if (n >= 2) r.lzTk2++;
  if (n >= 1 && !L.rec9410) { L.rec9410 = true; r.lzDn++; r.lzD += clamp((L.d9410 || 0) / (lzK85(m).range || 1), 0, 1); }   /* (where its first foe stood: once a stream) */
}
function rec862Blink(m) { if (m && m.isPlayer) crumb863('blink'); const r = rec862(m); if (r && r.combat) r.blinks++; if (m && m === G.player && EVO89.on) answer89(); }
/* a hit (damage, step 5 — before the hit says who hit whom): damage dealt and taken; a mage hit by a spell, not a burn */
function rec862Hit(t, s, amt, key, foe, harm) {
  hitRec96(t, s, amt, key, foe);   /* (your last hit, for the spell sheet: 2180) */
  if (!REC862.on || !foe || t.isMon) return;
  if (harm && s && !s.isMon) fieldHit863(s, key);   /* every mage's hits (the field) */
  const rt = rec862(t); if (rt && s) rt.taken += amt;
  const r = rec862(s); if (!r || !harm || s.isMon) return;
  r.dmg += amt;
  if (dot76(key)) return;
  const P = typeof CURP76 !== 'undefined' ? CURP76 : null;
  if (P && P.rec862 === s) { P.rec862 = 2; r.hits++; }   /* (a bolt hits once, however many it passes through; a bolt reflected back is no one's hit) */
  if (G.mt - (r.hitT || -9) < 0.15 && r.hitK === t) return;            /* (one spell's several pulses on one mage: one hit) */
  r.hitT = G.mt; r.hitK = t; r.hitN++;
  r.dist[Math.min(9, Math.floor(hyp(t.pos.x - s.pos.x, t.pos.z - s.pos.z) / REC862.bin))]++;
  if (t.hitBy38 && t.hitBy38 !== s && G.time - (t.hitT38 || -9) < 1.5) r.third++;
}
/* a mage falls: whose elimination, and what took a watched mage out */
function rec862Fall(m, src, key) {
  if (!REC862.on || m.isMon) return;
  const s = ownerOf(src), rs = rec862(s); if (rs && s !== m) rs.kills++;
  fieldFall863(m, s, key);   /* who took whom out (the field) */
  if (m === G.player) crumb863('fell ' + (key === 'storm' ? 'storm' : !s || s === m ? 'fall' : s.isMon ? 'monster' : 'to a mage')); else if (s && s === G.player) crumb863('took out a mage');
  const r = rec862(m); if (!r) return;
  r.place = m.place || 0;
  r.fell = key === 'storm' ? 'storm' : !s || s === m ? 'fall' : s.isMon ? 'monster' : (s.load && SP[s.load.basic] ? SP[s.load.basic].el : 'spell');
}
/* the match ends (cleared): your record becomes a match in your data (v86.2 data, PD862) */
function endRec862() {
  evoEnd89();   /* the rivals' evolution sums up the match first (1980) */
  if (!REC862.on) return; REC862.on = false;
  const p = G.player, r = p && REC862.recs.get(p);
  if (r && G.landed && r.secs >= 20 && typeof pdRecord862 === 'function') {
    if (!r.place) r.place = p.state === 'alive' ? (G.winner === p ? 1 : G.alive) : (p.place || G.alive);
    r.won = G.winner === p; r.of = G.mages.filter(m => !m.isMon).length; r.bots = G.opts.bots | 0;
    pdRecord862(r, REC862.fps.slice(), fieldRows863());   /* (with every mage's row) */
  }
}

/* ---------- usage: the game as you use it (kept with your data; nothing leaves this computer unless you export it) ---------- */
const USE862 = { sess: false, t0: 0 };
function use862(what) { crumb863(what); if (typeof pdUse862 === 'function') { const U = pdUse862(); if (U) { U.used[what] = Math.min(1e6, (U.used[what] || 0) + 1); pdDirty862(); } } }
/* an error the game caught: its message and where (line:column in the game's file — the path before it is cut) */
let _errT862 = 0, _errM862 = '';
function useErr862(e) {
  if (typeof pdUse862 !== 'function') return; const U = pdUse862(); if (!U) return;
  const msg = pathless862(String(e && e.message || e)).replace(/[<>]/g, '').slice(0, 160), now = performance.now();
  if (msg === _errM862 && now - _errT862 < 250) return;
  _errM862 = msg; _errT862 = now;
  const at = frames863(e && e.stack);   /* (cut as a file's are, so the same error after a reload is the same entry; 4 calls deep, any browser) */
  let E = U.errors.find(x => x.m === msg && x.at === at);
  if (!E) { if (U.errors.length >= 30) return; E = { m: msg, at, n: 0, v: ver862(), cx: [] }; U.errors.push(E); }
  E.n = Math.min(1e6, E.n + 1); errCx863(E); pdDirty862();   /* (where the game was, and what happened before) */
}
addEventListener('error', ev => { try { useErr862(ev.error || ev.message); } catch (x) { /* never throw from the error hook */ } });
addEventListener('unhandledrejection', ev => { try { useErr862(ev.reason); if (typeof errNote59 === 'function' && G && G.state !== 'boot') { errCount++; errNote59(ev.reason); } } catch (x) { /* never throw from the error hook */ } });
/* a file's path can hold your user name (C:/Users/you/...): only the line and column are kept */
function pathless862(s) { return String(s).replace(/(?:file|https?|blob):\/\/[^\s)]*?(:\d+:\d+)(?=[\s)]|$)/g, '$1').replace(/(?:file|https?|blob):\/\/[^\s)]*/g, '').replace(/[A-Za-z]:[\\/][^\s)]*/g, ''); }
function ver862() { return typeof NOTES53 === 'object' && NOTES53[0] ? ver53(NOTES53[0]) : 'v?'; }
//# sourceURL=game/2-saves/1660_v86_2_record.js

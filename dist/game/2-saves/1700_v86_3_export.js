/* ===== 1700_v86_3_export.js · 2 Saves & Papers ===== */ 'use strict';
/* ===== Gameplay data (5 of 5): what an export tells ===== */

const FIELD863 = ['el', 'look', 'place', 'kills', 'dmg', 't', 'by', 'shots', 'hits', 'ults', 'skill', 'plays'];
const BY863 = ['storm', 'fall', 'monster'];

/* ---------- 1 · the field: every mage's result ---------- */
/* the match starts (startRec862): every mage's element, its counts from zero */
function fieldStart863() {
  const F = REC862.fld = new Map();
  for (const m of G.mages) if (!m.isMon) F.set(m, { e0: bookOf38(m), shots: 0, hits: 0, kills: 0, by: '' });
}
/* a bolt is seen for the first time */
function fieldShot863(q) {
  const o = q.owner, f = o && !q.defl && o.state === 'alive' && REC862.fld ? REC862.fld.get(o) : null;
  if (f) { f.shots++; q.f863 = o; }
}
/* a mage is hit (rec862Hit, damage step 5): a hit for the mage whose bolt it still is — once a bolt */
function fieldHit863(s, key) {
  const P = typeof CURP76 !== 'undefined' ? CURP76 : null;
  if (!P || P.f863 !== s || dot76(key)) return;
  P.f863 = null; const f = REC862.fld && REC862.fld.get(s); if (f) f.hits++;
}
/* a mage falls (rec862Fall): who took it out, and that one's kill */
function fieldFall863(m, s, key) {
  const F = REC862.fld, f = F && F.get(m); if (!f) return;
  f.by = key === 'storm' ? 'storm' : !s || s === m ? 'fall' : s.isMon ? 'monster' : s;
  const k = s && s !== m && !s.isMon ? F.get(s) : null; if (k) k.kills++;
}
/* your record closes (endRec862): one row a mage, in the match's order */
function fieldRows863() {
  const L = G.mages.filter(m => !m.isMon), row = new Map(L.map((m, i) => [m, i])), F = REC862.fld || new Map(), plays = [], pi = new Map();
  const field = L.map(m => {
    const f = F.get(m) || { e0: '', shots: 0, hits: 0, kills: 0, by: '' }, e1 = bookOf38(m), dead = m.state === 'dead';
    const by = !dead ? '' : f.by && typeof f.by === 'object' ? (row.has(f.by) ? row.get(f.by) : '') : f.by || '';
    const p = !m.isPlayer && m.ai && m.ai.prof862; let k = -1;
    if (p) { k = pi.get(p.id); if (k === undefined) { k = plays.length; plays.push(p.id); pi.set(p.id, k); } }
    return [f.e0 && f.e0 !== e1 ? f.e0 + '>' + e1 : e1, LOOKS862.indexOf(m.look66), dead ? m.place | 0 : G.over && G.winner === m ? 1 : 0, f.kills,
      Math.round(m.dmgDealt || 0), Math.round((dead ? m.diedAt || 0 : G.mt) * 10) / 10, by, f.shots, Math.min(f.hits, f.shots), m.ults || 0,
      m.isPlayer ? -1 : Math.round(((m.ai && m.ai.skill) || 0) * 100), k];
  });
  return { field, plays, left: G.alive | 0, over: !!G.over };
}
/* a field read from a file (cleanMatch862) */
function cleanField863(o, of) {
  const R = o.field; if (!Array.isArray(R) || !R.length || R.length > 100 || R.length !== of) return null;
  const plays = Array.isArray(o.plays) ? o.plays.slice(0, 100).map(v => idOk862(v) ? v : '') : [], n = R.length, field = [];
  const iv = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi ? v : lo;
  for (let i = 0; i < n; i++) {
    const r = R[i]; if (!Array.isArray(r) || r.length !== FIELD863.length) return null;
    const shots = int862(r[7], 1e6), by = typeof r[6] === 'number' ? (Number.isInteger(r[6]) && r[6] >= 0 && r[6] < n && r[6] !== i ? r[6] : '') : BY863.includes(r[6]) ? r[6] : '';
    field.push([elPair863(r[0]), iv(r[1], -1, LOOKS862.length - 1), iv(r[2], 0, n), iv(r[3], 0, n), int862(r[4], 1e7), Math.round(num862(r[5], 86400) * 10) / 10, by,
      shots, Math.min(int862(r[8], 1e6), shots), iv(r[9], 0, 999), iv(r[10], -1, 200), iv(r[11], -1, Math.max(-1, plays.length - 1))]);
  }
  return { field, plays, left: iv(o.left, 0, n), over: o.over === true };
}
function elPair863(v) {   /* (one part not an element: the other is kept) */
  if (typeof v !== 'string') return '';
  const [a, b] = v.split('>'), A = EL11.includes(a) ? a : '', B = EL11.includes(b) ? b : '';
  return A && B ? A + '>' + B : B || A;
}
/* the rows kept: the newest matches' first, up to PD862.MAXF mages (capMatches862) */
function capFields863(db) {
  let n = 0;
  for (const m of [...db.matches.values()].filter(x => x.field).sort((a, b) => a.d < b.d ? 1 : -1)) { n += m.field.length; if (n > PD862.MAXF) dropField863(m); }
}
function dropField863(m) { delete m.field; delete m.plays; delete m.left; delete m.over; }
/* the browser's storage is full (pdSave862): the oldest half of the rows goes; false when there are none left to drop */
function shedFields863(db) {
  const L = [...db.matches.values()].filter(x => x.field).sort((a, b) => a.d < b.d ? -1 : 1); if (!L.length) return false;
  for (const m of L.slice(0, Math.ceil(L.length / 2))) dropField863(m);
  return true;
}
function quota863(e) { return !!e && (e.name === 'QuotaExceededError' || e.name === 'NS_ERROR_DOM_QUOTA_REACHED' || e.code === 22 || e.code === 1014); }
const STORE863 = { set: (k, v) => localStorage.setItem(k, v) };   /* (where the data is written: a test can stand in for a full storage) */

/* ---------- 2 · the trail: what happened before an error ---------- */
const CR863 = { trail: [], s: '', el: '', pv: '' };
function crumb863(w) {   /* (the same characters a file's trail is cleaned to: what is kept is what is exported) */
  const T = CR863.trail, s = String(w).replace(/[^A-Za-z0-9 .:+-]/g, '').slice(0, 40), L = T[T.length - 1], now = performance.now() / 1000;
  if (L && L[1] === s) { L[0] = now; L[2] = (L[2] || 1) + 1; return; }   /* (the same again: one line, "x3" — an error every frame does not fill the trail) */
  T.push([now, s]); if (T.length > 16) T.shift();
}
/* every frame (frame, before the scene's steps): a new state, a pause, the landing; a new element — nothing else is read */
function trail863() {
  const p = G.player, inG = inGame(), s = G.state + (G.paused ? ' paused' : '') + (inG && G.landed ? ' landed' : '');
  if (s !== CR863.s) { CR863.s = s; crumb863(s); }
  const el = inG && p ? bookOf38(p) : '';
  if (el && el !== CR863.el) { CR863.el = el; crumb863('element ' + el); }
}
/* where the game was when an error came */
function cx863() {
  try {
    const now = performance.now() / 1000, inG = inGame(), p = G.player;
    return { s: G.state + (G.paused ? ' paused' : ''), map: WORLD.seed | 0, t: inG ? Math.round(G.mt) : 0, el: inG && p ? bookOf38(p) : startEl38(),
      look: (inG && p ? p.look66 : WARD56.pw) || 'staff', alive: inG ? G.alive | 0 : 0, bots: G.opts.bots | 0, fps: FPS63.fps | 0,
      ago: CR863.trail.map(c => (c[0] - now).toFixed(1) + ' ' + c[1] + (c[2] > 1 ? ' x' + Math.min(c[2], 999) : '')) };
  } catch (e) { return { s: 'unknown', ago: [] }; }   /* (an error early in loading: the game is not all there yet) */
}
/* an error's place: up to 4 calls deep */
function frames863(st) {
  const L = String(st || '').split('\n').map(s => s.trim()).filter(s => /:\d+:\d+\)?$/.test(s)).slice(0, 4);
  return pathless862(L.map(s => s.replace(/^at /, '')).join(' | ')).replace(/[<>]/g, '').slice(0, 240);
}
/* an error caught (useErr862): where — the first two times and the latest — then it joins the trail itself */
function errCx863(E) {
  const X = Array.isArray(E.cx) ? E.cx : (E.cx = []);
  if (X.length < 2) X.push(cx863()); else X[2] = cx863();
  crumb863('error ' + E.m.slice(0, 30));
}
/* a context read from a file (cleanUse862) */
function cleanCx863(X) {
  if (!Array.isArray(X)) return [];
  return X.slice(0, 50).filter(c => c && typeof c === 'object' && !Array.isArray(c)).slice(0, 3).map(c => ({
    s: typeof c.s === 'string' ? c.s.replace(/[^a-z ]/gi, '').slice(0, 24) : '', map: int862(c.map, 1e6), t: int862(c.t, 86400), el: EL11.includes(c.el) ? c.el : '',
    look: typeof c.look === 'string' && /^[a-z0-9]{1,12}$/.test(c.look) ? c.look : '', alive: int862(c.alive, 100), bots: int862(c.bots, 99), gfx: int862(c.gfx, 3), fps: int862(c.fps, 1000),
    ago: Array.isArray(c.ago) ? c.ago.slice(0, 16).filter(a => typeof a === 'string').map(a => a.replace(/[^A-Za-z0-9 .:+-]/g, '').slice(0, 56)) : [] }));
}
//# sourceURL=game/2-saves/1700_v86_3_export.js

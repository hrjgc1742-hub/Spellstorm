/* ===== 1670_v86_2_data.js · 2 Saves & Papers ===== */ 'use strict';
/* ===== Gameplay data (2 of 4): one file — the template, your data, everyone's ===== */

const PD862 = { KEY: 'spellstorm_data862', FMT: 'spellstorm-gameplay', V: 1, db: null, dirty: false, t0: 0, MAXP: 500, MAXM: 5000, MAXMP: 200, MAXFILE: 8e6, MAXF: 24000 };   /* (v86.3 MAXF: mage rows kept, the newest matches') */
const LOOKS862 = ['staff', 'wand', 'orb'];
const NUMS862 = ['matches', 'wins', 'top5', 'kills', 'falls', 'secs', 'comb', 'castsC', 'shots', 'hits', 'inc', 'refl', 'reactS', 'reactN', 'toward', 'away', 'blinks', 'jumps', 'lowMana', 'third', 'hitN', 'dmg', 'taken', 'lzN', 'lzSec', 'lzD', 'lzDn', 'lzTk', 'lzTk2'];   /* (the streams' — older files have none: 0) */
const OPTS862 = ['fps', 'sens', 'aim', 'bots', 'wx', 'bag', 'gearHud'];
const USED862 = ['academy', 'wardrobe', 'settings', 'f7', 'import', 'export', 'match', 'again', 'spectate', 'admit'];   /* (admit — the admission form opened) */

/* ---------- small, strict readers ---------- */
function hex862(n) {
  const a = new Uint8Array(n);
  if (typeof crypto === 'object' && crypto && crypto.getRandomValues) crypto.getRandomValues(a);
  else { let s = Date.now() * 1000 + Math.floor(performance.now() * 1000); for (let i = 0; i < n; i++) { s = (s * 1103515245 + 12345) % 2147483648; a[i] = s & 255; } }   /* (never the match's dice: Math.random) */
  return Array.from(a, b => b.toString(16).padStart(2, '0')).join('');
}
const num862 = (v, max) => { v = Number(v); return Number.isFinite(v) && v > 0 ? Math.min(v, max || 1e12) : 0; };
const int862 = (v, max) => Math.round(num862(v, max));
const r3_862 = v => Math.round(v * 1000) / 1000;
const RES_ID862 = new Set(['constructor', 'prototype', 'tostring', 'valueof', 'hasownproperty', 'isprototypeof', 'propertyisenumerable', 'tolocalestring']);
function idOk862(v) { return typeof v === 'string' && /^[a-z0-9][a-z0-9-]{5,47}$/.test(v) && !RES_ID862.has(v); }
function name862(v) { const s = typeof v === 'string' ? v.replace(/[^A-Za-z0-9 _.'-]/g, '').replace(/\s+/g, ' ').trim().slice(0, 18) : ''; return s || 'Mage'; }
function date862(v) { if (typeof v !== 'string' || v.length > 40) return ''; const t = Date.parse(v); return Number.isFinite(t) && t > 1.5e12 && t < 4.2e12 ? new Date(t).toISOString() : ''; }
function verOk862(v) { return typeof v === 'string' && /^v\d{1,3}(\.\d{1,2})?$/.test(v) ? v : ''; }
function word862(v, n) { return typeof v === 'string' ? v.replace(/[^a-z0-9 ]/gi, '').slice(0, n || 24) : ''; }
/* a map of counts with only the keys the game knows (never the file's own keys: no __proto__ or anything else) */
function counts862(o, keys) { const r = {}; if (o && typeof o === 'object') for (const k of keys) { const v = int862(Object.prototype.hasOwnProperty.call(o, k) ? o[k] : 0, 1e9); if (v) r[k] = v; } return r; }
function nowIso862() { return new Date().toISOString(); }

/* ---------- a player: every number checked, and checked against the others ---------- */
function cleanPlayer862(o) {
  if (!o || typeof o !== 'object' || !idOk862(o.id)) return null;
  const p = { id: o.id, name: name862(o.name), src: o.src === 'starter' ? 'starter' : 'player', v: verOk862(o.v), made: date862(o.made), seen: date862(o.seen) };
  for (const k of NUMS862) p[k] = k === 'reactS' || k === 'secs' || k === 'comb' || k === 'toward' || k === 'away' || k === 'lowMana' || k === 'dmg' || k === 'taken' || k === 'lzSec' || k === 'lzD' ? r3_862(num862(o[k], 1e9)) : int862(o[k], 1e9);
  p.casts = counts862(o.casts, ['L', 'H', 'R', 'U']);
  p.dist = Array.from({ length: 10 }, (_, i) => int862(Array.isArray(o.dist) ? o.dist[i] : 0, 1e9));
  p.el = counts862(o.el, EL11); p.look = counts862(o.look, LOOKS862);
  p.set = typeof o.set === 'string' && Object.prototype.hasOwnProperty.call(SETS84, o.set) ? o.set : '';
  /* what can't be: more hits than bolts, more reflects than bolts at you, more wins than matches ... */
  p.hits = Math.min(p.hits, p.shots); p.refl = Math.min(p.refl, p.inc); p.wins = Math.min(p.wins, p.matches); p.top5 = Math.min(p.top5, p.matches);
  p.falls = Math.min(p.falls, p.matches); p.third = Math.min(p.third, p.hitN); p.reactN = Math.min(p.reactN, p.inc); p.reactS = Math.min(p.reactS, p.reactN * 4);
  p.comb = Math.min(p.comb, p.secs); p.toward = Math.min(p.toward, p.comb); p.away = Math.min(p.away, p.comb - p.toward); p.lowMana = Math.min(p.lowMana, p.comb);
  p.lzSec = Math.min(p.lzSec, p.secs); p.lzDn = Math.min(p.lzDn, p.lzN); p.lzD = Math.min(p.lzD, p.lzDn); p.lzTk2 = Math.min(p.lzTk2, p.lzTk);   /* (a stream's) */
  const nd = p.dist.reduce((s, v) => s + v, 0); if (nd > p.hitN) p.hitN = nd;
  const nc = (p.casts.L || 0) + (p.casts.H || 0) + (p.casts.R || 0) + (p.casts.U || 0); p.castsC = Math.min(p.castsC, nc);
  if (idOk862(o.dev)) p.dev = o.dev;   /* (the computer these matches were played on) */
  if (o.devs && typeof o.devs === 'object') { const D = {}; for (const k of Object.keys(o.devs).slice(0, 8)) { const q = idOk862(k) && cleanPlayer862(Object.assign({}, o.devs[k], { id: p.id, dev: null, devs: null })); if (q) D[k] = q; } if (Object.keys(D).length) { p.devs = D; delete p.dev; } }   /* (one player on several computers: each one's share) */
  if (!p.matches) return null;   /* (a player with no match has nothing a rival could play like) */
  return p;
}
function blank862(id, now) { const p = { id, name: myName862(), src: 'player', v: ver862(), made: now, seen: now, casts: {}, dist: new Array(10).fill(0), el: {}, look: {}, set: '' }; for (const k of NUMS862) p[k] = 0; return p; }
/* one player on two computers: each computer's share, the newest copy of each, added up (two computers' matches, none twice) */
function devMerge862(o, p) {
  const sh = q => q.devs || (q.dev ? { [q.dev]: q } : null), A = sh(o), B = sh(p); if (!A || !B) return null;
  const U = Object.create(null); for (const k of Object.keys(A)) U[k] = A[k]; let add = false;
  for (const k of Object.keys(B)) if (!U[k] || B[k].matches > U[k].matches || (B[k].matches === U[k].matches && B[k].seen > U[k].seen)) { U[k] = B[k]; add = true; }
  const L = Object.values(U); if (!add || L.length < 2) return null;
  const top = L.reduce((a, b) => b.seen > a.seen ? b : a), n = { id: o.id, name: top.name, src: top.src, v: top.v, made: L.map(q => q.made).filter(Boolean).sort()[0] || '', seen: top.seen, casts: {}, dist: new Array(10).fill(0), el: {}, look: {}, set: top.set, devs: U };
  for (const k of NUMS862) n[k] = r3_862(L.reduce((t, q) => t + (q[k] || 0), 0));
  for (const q of L) { for (const c in q.casts) n.casts[c] = (n.casts[c] || 0) + q.casts[c]; for (let i = 0; i < 10; i++) n.dist[i] += q.dist[i] || 0; for (const e in q.el) n.el[e] = (n.el[e] || 0) + q.el[e]; for (const e in q.look) n.look[e] = (n.look[e] || 0) + q.look[e]; }
  return cleanPlayer862(n);
}
function cleanMatch862(o) {
  if (!o || typeof o !== 'object' || typeof o.id !== 'string' || !/^m-[a-z0-9]{8,32}$/.test(o.id) || !idOk862(o.p)) return null;
  const m = { id: o.id, p: o.p, v: verOk862(o.v), d: date862(o.d), map: int862(o.map, 1e6), bots: int862(o.bots, 99), el: EL11.includes(o.el) ? o.el : '', look: LOOKS862.includes(o.look) ? o.look : '',
    set: typeof o.set === 'string' && Object.prototype.hasOwnProperty.call(SETS84, o.set) ? o.set : '', place: Math.max(1, int862(o.place, 100)), of: Math.max(1, int862(o.of, 100)), won: o.won === true, quit: o.quit === true,
    kills: int862(o.kills, 99), dmg: r3_862(num862(o.dmg, 1e7)), taken: r3_862(num862(o.taken, 1e7)), secs: r3_862(num862(o.secs, 86400)), comb: r3_862(num862(o.comb, 86400)),
    shots: int862(o.shots, 1e6), hits: int862(o.hits, 1e6), by: word862(o.by, 16), fps: Array.isArray(o.fps) ? [int862(o.fps[0], 1000), int862(o.fps[1], 1000)] : [0, 0], gfx: int862(o.gfx, 3) };
  m.place = Math.min(m.place, m.of); m.hits = Math.min(m.hits, m.shots); m.comb = Math.min(m.comb, m.secs);
  const F = cleanField863(o, m.of); if (F) Object.assign(m, F);   /* every mage's row */
  return m;
}
function cleanUse862(o) {
  if (!o || typeof o !== 'object' || !idOk862(o.p)) return null;
  const u = { p: o.p, v: verOk862(o.v), sessions: int862(o.sessions, 1e6), mins: r3_862(num862(o.mins, 1e7)), first: date862(o.first), last: date862(o.last), opts: {}, used: counts862(o.used, USED862), errors: [] };
  if (o.opts && typeof o.opts === 'object') for (const k of OPTS862) { const v = Number(o.opts[k]); if (Number.isFinite(v) && v >= 0 && v <= 999) u.opts[k] = r3_862(v); }
  if (Array.isArray(o.errors)) for (const e of o.errors.slice(0, 30)) if (e && typeof e === 'object' && typeof e.m === 'string')
    u.errors.push({ m: pathless862(e.m).replace(/[<>]/g, '').slice(0, 160), at: typeof e.at === 'string' ? pathless862(e.at).replace(/[<>]/g, '').slice(0, 240) : '', n: Math.max(1, int862(e.n, 1e6)), v: verOk862(e.v), cx: cleanCx863(e.cx) });   /* (4 calls deep; where it was: cx) */
  return u;
}
/* a whole file: its format first, then each part (what does not pass is left out and counted) */
function pdClean862(o) {
  if (!o || typeof o !== 'object' || Array.isArray(o)) return { err: 'not Spellstorm data' };
  if (o.format !== PD862.FMT) return { err: 'not Spellstorm data' };
  if (!(o.version >= 1)) return { err: 'not Spellstorm data' };
  if (o.version > PD862.V) return { err: 'made by a newer game' };
  const c = { players: [], matches: [], usage: [], dropped: 0 };
  const take = (arr, f, out, max) => { if (!Array.isArray(arr)) return; for (const x of arr.slice(0, max)) { const v = f(x); if (v) out.push(v); else c.dropped++; } if (arr.length > max) c.dropped += arr.length - max; };
  take(o.players, cleanPlayer862, c.players, PD862.MAXP * 2); take(o.matches, cleanMatch862, c.matches, PD862.MAXM * 2); take(o.usage, cleanUse862, c.usage, PD862.MAXP * 2);
  if (!c.players.length && !c.matches.length && !c.usage.length) return { err: 'no players in it' };
  return c;
}

/* ---------- the store: your id, everyone's players, matches and usage ---------- */
function freshDb862() { return { me: hex862(8), dev: hex862(8), name: '', players: new Map(), matches: new Map(), usage: new Map() }; }
function pdDb862() {
  if (PD862.db) return PD862.db;
  const db = freshDb862(); PD862.db = db; PD862.t0 = performance.now();
  let o = null; try { o = JSON.parse(localStorage.getItem(PD862.KEY) || 'null'); } catch (e) { o = null; }
  if (o && typeof o === 'object') {
    if (idOk862(o.me)) db.me = o.me;
    if (idOk862(o.dev)) db.dev = o.dev;   /* (this computer, for a player's shares: v99.7) */
    db.name = typeof o.name === 'string' && o.name ? name862(o.name) : '';
    const c = pdClean862(Object.assign({}, o, { format: PD862.FMT, version: 1 }));
    if (!c.err) pdMerge862(c, null);
  }
  return db;
}
function pdDirty862() { PD862.dirty = true; }
/* the minutes since the last save are added to your usage when it is written (no timer writes anything) */
function pdSave862() {
  const db = pdDb862(), U = pdUse862(), now = performance.now();
  if (U) { U.mins = r3_862(U.mins + Math.max(0, now - PD862.t0) / 60000); U.last = nowIso862(); U.v = ver862(); for (const k of OPTS862) if (Number.isFinite(G.opts[k])) U.opts[k] = r3_862(G.opts[k]); }
  PD862.t0 = now;
  if (typeof dataSync862 === 'function') try { dataSync862(); } catch (e) { /* the menu may not exist yet */ }   /* (the Rivals row, the skyship's button) */
  for (let i = 0; i < 8; i++) {
    try { STORE863.set(PD862.KEY, JSON.stringify(Object.assign({ me: db.me, name: db.name, dev: db.dev }, pdObj862()))); PD862.dirty = false; return true; }
    catch (e) { if (!quota863(e) || !shedFields863(db)) break; }   /* (storage full — the oldest mage rows go first, then try again) */
  }
  (typeof toastLong862 === 'function' ? toastLong862 : toast)('Your gameplay data could not be saved: the browser\'s storage is full or off'); return false;
}
hook83('page.hide', () => { if (PD862.dirty && PD862.db) pdSave862(); });   /* (SAVE83: only when something changed) */
/* merge a cleaned file into the store; rep (optional) counts what was new, updated, already here, or left out */
function pdMerge862(c, rep) {
  const db = pdDb862(), R = rep || {};
  for (const p of c.players) {
    const o = db.players.get(p.id);
    if (!o) { if (db.players.size >= PD862.MAXP && p.id !== db.me) { R.full = (R.full || 0) + 1; continue; } db.players.set(p.id, p); R.pNew = (R.pNew || 0) + 1; }
    else { const n = devMerge862(o, p); if (n || p.matches > o.matches || (p.matches === o.matches && p.seen > o.seen)) { db.players.set(p.id, n || p); R.pUpd = (R.pUpd || 0) + 1; } else R.pSame = (R.pSame || 0) + 1; }
  }
  for (const m of c.matches) { if (db.matches.has(m.id)) { R.mSame = (R.mSame || 0) + 1; continue; } db.matches.set(m.id, m); R.mNew = (R.mNew || 0) + 1; }
  for (const u of c.usage) { const o = db.usage.get(u.p); if (!o || u.last > o.last || (u.last === o.last && u.sessions > o.sessions)) db.usage.set(u.p, u); }
  if (c.dropped) R.dropped = (R.dropped || 0) + c.dropped;
  capMatches862();
}
/* at most MAXMP matches a player and MAXM in all: the oldest go first */
function capMatches862() {
  const db = PD862.db; if (!db) return;
  const by = new Map(); for (const m of db.matches.values()) { const L = by.get(m.p) || []; L.push(m); by.set(m.p, L); }
  for (const L of by.values()) if (L.length > PD862.MAXMP) { L.sort((a, b) => a.d < b.d ? -1 : 1); for (const m of L.slice(0, L.length - PD862.MAXMP)) db.matches.delete(m.id); }
  if (db.matches.size > PD862.MAXM) { const L = [...db.matches.values()].sort((a, b) => a.d < b.d ? -1 : 1); for (const m of L.slice(0, db.matches.size - PD862.MAXM)) db.matches.delete(m.id); }
  capFields863(db);   /* every mage's rows, for the newest matches */
}
/* your player (made at your first recorded match) and your game's usage */
function pdMe862() { const db = pdDb862(); return db.players.get(db.me) || null; }
function pdUse862() {
  const db = pdDb862(); let U = db.usage.get(db.me);
  if (!U) { U = { p: db.me, v: ver862(), sessions: 0, mins: 0, first: nowIso862(), last: nowIso862(), opts: {}, used: {}, errors: [] }; db.usage.set(db.me, U); }
  if (!USE862.sess) { USE862.sess = true; U.sessions++; }
  return U;
}
function myName862() { const db = pdDb862(); return db.name || 'Mage-' + db.me.slice(0, 4).toUpperCase(); }
/* a match you played becomes part of your player, and one line in the matches */
function pdRecord862(r, fps, fld) {
  if (G.admin99 || ADM99.used) return null;   /* (a match with Admin's tools or tuning is not recorded: 2230) */
  const db = pdDb862(), now = nowIso862();
  let p = db.players.get(db.me);
  if (!p) { p = blank862(db.me, now); p.dev = db.dev; db.players.set(db.me, p); }
  if (!p.devs && p.dev !== db.dev) { if (p.matches > 0) { const c = JSON.parse(JSON.stringify(p)); delete c.dev; p.devs = { [p.dev || 'legacy0']: c }; delete p.dev; } else p.dev = db.dev; }   /* (papers from another computer, or kept before v99.7: their matches so far are one share; this computer's begin) */
  const shares = [p]; if (p.devs) shares.push(p.devs[db.dev] || (p.devs[db.dev] = blank862(db.me, now)));
  for (const q of shares) {
    q.matches++; if (r.won) q.wins++; if (r.place && r.place <= 5) q.top5++; if (r.fell) q.falls++;
    for (const k of RECF862) if (k in q) q[k] = r3_862(q[k] + (r[k] || 0));
    for (const k of ['L', 'H', 'R', 'U']) if (r.casts[k]) q.casts[k] = (q.casts[k] || 0) + r.casts[k];
    for (let i = 0; i < 10; i++) q.dist[i] += r.dist[i] || 0;
    if (EL11.includes(r.el)) q.el[r.el] = (q.el[r.el] || 0) + 1;
    if (LOOKS862.includes(r.look)) q.look[r.look] = (q.look[r.look] || 0) + 1;
    if (r.set && SETS84[r.set]) q.set = r.set;
    q.name = myName862(); q.v = ver862(); q.seen = now;
  }
  db.players.set(db.me, cleanPlayer862(p) || p);   /* (the same checks and the same shape as a player read from a file) */
  const f = fps.slice().sort((a, b) => a - b), fq = q => f.length ? f[Math.min(f.length - 1, Math.floor(f.length * q))] : 0;
  const m = { id: 'm-' + hex862(8), p: db.me, v: ver862(), d: now, map: WORLD.seed | 0, bots: r.bots, el: r.el || '', look: r.look || '', set: r.set || '', place: r.place || r.of, of: r.of, won: !!r.won,
    quit: G.player && G.player.state === 'alive' && !G.over, kills: r.kills, dmg: r3_862(r.dmg), taken: r3_862(r.taken), secs: r3_862(r.secs), comb: r3_862(r.comb), shots: r.shots, hits: r.hits,
    by: r.fell || '', fps: [fq(0.5), fq(0.05)] };
  if (fld && fld.field && fld.field.length === r.of) Object.assign(m, fld);   /* every mage's row */
  db.matches.set(m.id, m); capMatches862();
  use862('match');
  pdSave862();
  if (m) { PAP89.n = Math.min(1e6, PAP89.n + 1); papSave89(); papSync89(); }   /* (a match more since your papers were saved: 1975) */
  return m;
}
/* the file: the same shape for your export and a compilation (players first: it is what the rivals play like) */
function pdObj862() {
  const db = pdDb862();
  return { format: PD862.FMT, version: PD862.V, game: ver862(), exported: nowIso862(), by: db.me,
    about: 'Spellstorm gameplay data: players (how each plays), matches (your result and every mage\'s: the field, columns in fieldCols), usage (sessions, settings, frame rate, the parts of the game used, errors with where the game was and what happened before). It is admission papers too: choose it in the admission form (Royale, the first time) or Settings › Admission › Papers - several files at once are fine; a player or a match that is already there (same id) is kept once.',
    fieldCols: FIELD863, looks: LOOKS862,
    players: [...db.players.values()], matches: [...db.matches.values()].sort((a, b) => a.d < b.d ? -1 : 1), usage: [...db.usage.values()], evolution: evoOut89() };
}
/* one line per player, match and usage: a file you can read, and small */
function pdText862() {
  const o = pdObj862(), head = {}; for (const k of ['format', 'version', 'game', 'exported', 'by', 'about', 'fieldCols', 'looks']) head[k] = o[k];
  const list = k => o[k].length ? '[\n' + o[k].map(x => ' ' + JSON.stringify(x)).join(',\n') + '\n]' : '[]';
  return JSON.stringify(head).slice(0, -1) + ',\n"players": ' + list('players') + ',\n"matches": ' + list('matches') + ',\n"usage": ' + list('usage') + ',\n"evolution": ' + JSON.stringify(evoOut89()) + '\n}\n';
}
/* import: the files' texts — each checked, merged; what came in is counted */
function pdImport862(files) {
  const rep = { files: 0, bad: [], pNew: 0, pUpd: 0, pSame: 0, mNew: 0, mSame: 0, full: 0, dropped: 0 }, got = [];
  for (const f of files || []) {
    if (!f || typeof f.text !== 'string') continue;
    if (f.text.length > PD862.MAXFILE) { rep.bad.push([f.name, 'too big']); continue; }
    let o = null; try { o = JSON.parse(f.text); } catch (e) { rep.bad.push([f.name, 'not Spellstorm data']); continue; }
    if (o && o.format === PD862.FMT && typeof o.by === 'string' && idOk862(o.by) && o.evolution) { const ec = clean89(o.evolution); if (ec) got.push([o.by, ec]); }
    const nm = fileName89(f.name);   /* (a player still called Mage takes the file's name, as in Lester-spellstorm-data.json: 1960) */
    if (nm && o && Array.isArray(o.players)) { for (const p of o.players) if (p && p.src === 'player' && p.id === o.by && /^Mage(-[0-9A-F]{4})?$/i.test(String(p.name || ''))) p.name = nm; }
    const c = pdClean862(o); if (c.err) { rep.bad.push([f.name, c.err]); continue; }
    rep.files++; pdMerge862(c, rep);
  }
  if (rep.files) { use862('import'); pdSave862(); }
  try { if (rep.files && Array.isArray(files)) papOwners89(files, rep); } catch (e) { console.error(e); }   /* (whose papers they are: 1975) */
  for (const [by, c] of got) { const o = EVO89.inc.get(by); if (!o || c.generation >= o.generation) EVO89.inc.set(by, c); }
  if (got.length && evoAdopt89()) rep.evo89 = true;
  return rep;
}
function pdDownload862() {
  use862('export'); pdSave862();
  const txt = pdText862(), a = document.createElement('a'), url = URL.createObjectURL(new Blob([txt], { type: 'application/json' }));
  a.href = url; a.download = `spellstorm-data-${nowIso862().slice(0, 10)}.json`; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 2000);
  papSaved89();   /* (your papers saved: 1975) */
  return txt.length;
}
/* a player has enough to be played: some time in combat */
function pdUsable862(p) { return !!p && p.matches > 0 && p.comb >= 10; }
function pdPlayers862() { return [...pdDb862().players.values()].filter(pdUsable862); }
/* the Royale needs data: no player to play like, no match */
function pdLocked862() { return !pdPlayers862().length; }
function pdCounts862() {
  const db = pdDb862(), P = [...db.players.values()], me = db.players.get(db.me);
  return { players: P.filter(p => p.src === 'player').length, starters: P.filter(p => p.src === 'starter').length, usable: P.filter(pdUsable862).length, matches: db.matches.size, mine: me ? me.matches : 0 };
}
//# sourceURL=game/2-saves/1670_v86_2_data.js

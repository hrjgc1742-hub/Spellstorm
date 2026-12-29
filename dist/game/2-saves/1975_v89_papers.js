/* ===== 1975_v89_papers.js · 2 Saves & Papers ===== */ 'use strict';
/* ===== Papers that survive a locked-down computer (spec §2.4) ===== */

const PAP89 = { KEY: 'spellstorm_papers89', CAP: 25000, n: 0, at: '', warn: true, zip: null, open: false, mode: 'copy', from: '', all: false, tk: 0, text: null, early: null, owner: null, done: false, auto: false, gpu: '' };
const ICO89 = {
  copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="8.5" width="11" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path fill="none" stroke="currentColor" stroke-width="2" d="M15.5 5.5V5A1.5 1.5 0 0 0 14 3.5H6A1.5 1.5 0 0 0 4.5 5v9A1.5 1.5 0 0 0 6 15.5h.5"/></svg>',
  paste: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M9 4.5H6.5A1.5 1.5 0 0 0 5 6v13.5A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H15"/><rect x="8.5" y="2.5" width="7" height="4" rx="1.2" fill="currentColor"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M8.5 11h7M8.5 14.5h7M8.5 18h4"/></svg>',
  ok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
};

/* ---------- the count: kept apart from the papers (a reload keeps it; the papers' format is unchanged) ---------- */
function papLoad89() {
  let o = null; try { o = JSON.parse(localStorage.getItem(PAP89.KEY) || 'null'); } catch (e) { o = null; }
  if (o && typeof o === 'object') { PAP89.n = Math.min(1e6, Math.max(0, Math.floor(+o.n) || 0)); PAP89.at = date862(o.at); PAP89.warn = o.warn !== false; }
}
function papSave89() { try { localStorage.setItem(PAP89.KEY, JSON.stringify({ n: PAP89.n, at: PAP89.at, warn: PAP89.warn })); } catch (e) { /* storage off: this visit keeps it */ } }
papLoad89();
/* the match on the end screen that is not in the papers yet */
function papPending89() {
  if (!REC862.on || !G.endShown) return false;
  const p = G.player, r = p && REC862.recs.get(p);
  return !!(r && G.landed && r.secs >= 20);
}
function papUnsaved89() { return PAP89.n + (papPending89() ? 1 : 0); }
/* the match just played joins the papers now */
function papRecord89() {
  if (!papPending89()) return false;
  const p = G.player, r = REC862.recs.get(p);
  endRec862();
  if (!REC862.on) PAP89.early = { p, r };
  return true;
}
function papSaved89() { PAP89.n = 0; PAP89.at = nowIso862(); PAP89.done = true; papSave89(); papSync89(); }
hook83('match.start', () => { PAP89.done = false; PAP89.early = null; });
function papSync89() {
  const u = papUnsaved89(), C = $('papChip89');
  if (C) {
    C.classList.toggle('hidden', !(G.endShown && (u > 0 || PAP89.done))); C.classList.toggle('ok', !u);
    const T = $('papChipT89'); if (T) T.textContent = u ? `Unsaved · ${u} match${u === 1 ? '' : 'es'}` : 'Saved';
  }
  const o = $('dataOut'); if (o) o.classList.toggle('pap89u', u > 0);
}
function papAgo89() {
  const t = Date.parse(PAP89.at); if (!Number.isFinite(t)) return 'Never saved here';
  const m = Math.max(0, (Date.now() - t) / 60000);
  return 'Last saved ' + (m < 2 ? 'just now' : m < 120 ? Math.round(m) + ' min ago' : m < 2880 ? Math.round(m / 60) + ' h ago' : Math.round(m / 1440) + ' days ago');
}
/* closing the game with unsaved matches: the browser asks (its own words) */
addEventListener('beforeunload', e => {
  if (G.test89 === true || !PAP89.warn || papUnsaved89() <= 0) return;
  e.preventDefault(); try { e.returnValue = 'unsaved'; } catch (x) { /* a read-only returnValue: preventDefault is enough */ }
});

/* ---------- papers as text ---------- */
const B64U89 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
function papJson89(o) { return JSON.stringify(o, (k, v) => typeof v === 'number' && Number.isFinite(v) && !Number.isInteger(v) ? Math.round(v * 1000) / 1000 : v); }
function papB64e89(u) {
  const A = B64U89, out = []; let s = '';
  for (let i = 0; i < u.length; i += 3) {
    const n = u[i] << 16 | (i + 1 < u.length ? u[i + 1] << 8 : 0) | (i + 2 < u.length ? u[i + 2] : 0);
    s += A[n >> 18 & 63] + A[n >> 12 & 63] + (i + 1 < u.length ? A[n >> 6 & 63] : '') + (i + 2 < u.length ? A[n & 63] : '');
    if (s.length >= 8192) { out.push(s); s = ''; }
  }
  out.push(s); return out.join('');
}
function papB64d89(s) {   /* (base64url; '+' '/' and '=' as a mail program may have turned them are read too) */
  const L = papB64d89.L || (papB64d89.L = (() => { const t = new Int16Array(128).fill(-1); for (let i = 0; i < 64; i++) t[B64U89.charCodeAt(i)] = i; t[43] = 62; t[47] = 63; return t; })());
  s = s.replace(/=+$/, ''); if (s.length % 4 === 1) return null;
  const u = new Uint8Array(Math.floor(s.length * 3 / 4)); let o = 0;
  for (let i = 0; i < s.length; i += 4) {
    let n = 0, k = 0;
    for (; k < 4 && i + k < s.length; k++) { const c = s.charCodeAt(i + k), v = c < 128 ? L[c] : -1; if (v < 0) return null; n |= v << (18 - 6 * k); }
    u[o++] = n >> 16 & 255; if (k > 2) u[o++] = n >> 8 & 255; if (k > 3) u[o++] = n & 255;
  }
  return u;
}
function papZipOk89() {
  if (PAP89.zip === false) return false;
  try { if (typeof CompressionStream !== 'function' || typeof DecompressionStream !== 'function') return false; new CompressionStream('deflate-raw'); return true; } catch (e) { return false; }
}
/* bytes through a (De)CompressionStream; max: stop past that many (a text that would unfold into too much) */
async function papPipe89(u8, T, max) {
  const w = T.writable.getWriter(); w.write(u8).catch(() => {}); w.close().catch(() => {});   /* (a broken text rejects these too: said by the reader below, never as an error the game records) */
  const r = T.readable.getReader(), parts = []; let n = 0;
  for (;;) {
    const c = await r.read(); if (c.done) break;
    parts.push(c.value); n += c.value.length;
    if (max && n > max) { r.cancel().catch(() => {}); throw new Error('too big'); }
  }
  const out = new Uint8Array(n); let o = 0; for (const p of parts) { out.set(p, o); o += p.length; }
  return out;
}
async function papBytes89(o) {
  const j = new TextEncoder().encode(papJson89(o));
  if (papZipOk89()) try { return { v: 1, b: await papPipe89(j, new CompressionStream('deflate-raw')) }; } catch (e) { /* then the JSON's own bytes */ }
  return { v: 0, b: j };
}
const papLen89 = n => 5 + Math.floor(n / 3) * 4 + (n % 3 ? n % 3 + 1 : 0);   /* (the text's length for n bytes: "SSPn." and base64url, unpadded) */
/* your papers as text, at most PAP89.CAP characters: the newest matches that fit (the fewest oldest left out) */
async function papText89() {
  use862('export'); pdSave862();   /* (as the file: pdDownload862) */
  const o = pdObj862(), M = o.matches, all = M.length, part = k => Object.assign({}, o, { matches: M.slice(all - k) });
  let B = await papBytes89(o), keep = all;
  if (papLen89(B.b.length) > PAP89.CAP && all) {
    let lo = 0, hi = all - 1, best = await papBytes89(part(0));
    if (papLen89(best.b.length) <= PAP89.CAP) while (lo < hi) { const mid = (lo + hi + 1) >> 1, b = await papBytes89(part(mid)); if (papLen89(b.b.length) <= PAP89.CAP) { lo = mid; best = b; } else hi = mid - 1; }
    B = best; keep = lo;
  }
  const text = `SSP${B.v}.` + papB64e89(B.b);
  return (PAP89.text = { text, matches: keep, of: all, over: text.length > PAP89.CAP });
}
/* text → the JSON it holds ({ json }), or what is wrong with it ({ err }) */
async function papDec89(t) {
  t = String(t == null ? '' : t).replace(/^\uFEFF/, ''); const s = t.replace(/\s+/g, '');
  if (!s) return { err: 'empty' };
  if (s[0] === '{') return { json: t.trim() };   /* (the file itself, pasted: the import reads it as it reads a file) */
  const m = /^SSP([01])\.(.*)$/i.exec(s); if (!m) return { err: 'not' };
  if (m[2].length > PD862.MAXFILE * 1.4) return { err: 'big' };
  const b = papB64d89(m[2]); if (!b || !b.length) return { err: 'damaged' };
  let u = b;
  if (m[1] === '1') {
    if (typeof DecompressionStream !== 'function') return { err: 'old' };
    try { u = await papPipe89(b, new DecompressionStream('deflate-raw'), PD862.MAXFILE); } catch (e) { return { err: /too big/.test(e && e.message) ? 'big' : 'damaged' }; }
  }
  let j = ''; try { j = new TextDecoder('utf-8', { fatal: true }).decode(u); JSON.parse(j); } catch (e) { return { err: 'damaged' }; }
  return j[0] === '{' ? { json: j } : { err: 'damaged' };
}
const SAY89 = { empty: 'Paste the papers text first', not: 'Not papers text (it starts with SSP1.)', damaged: 'Damaged or cut short: copy it again', big: 'Too big', old: 'This browser cannot open SSP1 text: update it, or bring the file',
  'not Spellstorm data': 'Not papers', 'made by a newer game': 'Made by a newer game: update this one', 'no players in it': 'No players in it', 'too big': 'Too big' };
/* text brought back: decoded, then the file's own import (the same checks, merge and report); { rep } or { err } */
async function papBring89(t) {
  const d = await papDec89(t);
  if (d.err) return { err: SAY89[d.err] || d.err };
  const rep = await importFiles862([{ name: 'Papers text', size: d.json.length, text: () => Promise.resolve(d.json) }]);
  if (!rep.files) { const b = rep.bad[0]; return { err: b ? SAY89[b[1]] || b[1] : 'Nothing in it', rep }; }
  return { rep };
}

/* ---------- your own papers on a new computer: you continue as their owner ---------- */
function papMine89() { const db = pdDb862(), me = db.players.get(db.me); if (me && me.matches > 0) return true; for (const m of db.matches.values()) if (m.p === db.me) return true; return false; }
const papKey89 = s => String(s || '').replace(/\s+/g, ' ').trim().toLowerCase();
function papName89() { return nameOk865(pdDb862().name); }
/* w: { id } — the owner of papers just imported (its player is in the data now) */
function papAdopt89(w) {
  const db = pdDb862(); if (!w || !idOk862(w.id) || w.id === db.me || papMine89()) return false;
  const P = db.players.get(w.id); if (!P || P.src !== 'player') return false;
  const typed = papName89(); if (!typed || papKey89(typed) !== papKey89(P.name)) return false;
  const was = db.me, U0 = db.usage.get(was), U1 = db.usage.get(w.id);
  db.me = w.id;
  if (U0) { db.usage.delete(was); if (!U1) { U0.p = w.id; db.usage.set(w.id, U0); } else papUseJoin89(U1, U0); }   /* (this computer's visit joins the player's usage) */
  if (!nameOk865(db.name)) db.name = P.name;
  PAP89.owner = null;
  if (typeof evoAdopt89 === 'function') try { evoAdopt89(w.id, was); } catch (e) { console.error(e); }
  pdSave862();
  toastLong862(`<b>Welcome back, ${esc(P.name)}</b> · your matches go on here`);
  return true;
}
function papUseJoin89(U, V) {
  U.sessions = Math.min(1e6, U.sessions + V.sessions); U.mins = r3_862(U.mins + V.mins);
  if (V.first && (!U.first || V.first < U.first)) U.first = V.first; if (V.last > U.last) U.last = V.last;
  for (const k in V.used) U.used[k] = Math.min(1e6, (U.used[k] || 0) + V.used[k]);
  for (const e of V.errors) if (U.errors.length < 30 && !U.errors.some(x => x.m === e.m && x.at === e.at)) U.errors.push(e);
}
/* after an import: each file's owner */
function papOwners89(files, rep) {
  if (papMine89()) return;
  for (const f of files) {
    if (!f || typeof f.text !== 'string' || f.text.length > PD862.MAXFILE) continue;
    let o = null; try { o = JSON.parse(f.text); } catch (e) { continue; }
    const id = o && typeof o === 'object' && !Array.isArray(o) && o.format === PD862.FMT ? o.by : null, P = idOk862(id) ? pdDb862().players.get(id) : null;
    if (!P || P.src !== 'player') continue;
    PAP89.owner = { id };   /* (the door asks again when ENTER THE ACADEMY is pressed: the name may be typed after the papers) */
    if (papAdopt89(PAP89.owner)) {
      rep.adopted = P.name;
      /* (the evolution keeps the papers' own block once this import has returned through its wrapper — 1980 wraps pdImport862…) */
      Promise.resolve().then(() => { try { if (typeof evoAdopt89 === 'function') evoAdopt89(id); pdSave862(); } catch (e) { console.error(e); } });
      return;
    }
  }
}

/* ---------- the panel: Copy · Paste ---------- */
const papKb89 = n => (n / 1024).toFixed(1) + ' KB';
function papSize89(T) {
  if (!T) return '';
  const m = !T.of ? 'players, no matches yet' : T.matches === T.of ? `${T.of} match${T.of === 1 ? '' : 'es'}` : `newest ${T.matches} of ${T.of} matches`;
  return `${papKb89(T.text.length)} · ${m}` + (T.over ? ' · too long for text: save the file' : '');
}
function papInfo89(t, k) { const I = $('papInfo89'); if (!I) return; I.textContent = t || ''; I.className = 'pinfo89' + (k ? ' ' + k : ''); }
function papOpen89(mode, from) {
  const P = $('papText89'); if (!P) return;
  if (!PAP89.open) focusSave83('pap89');
  PAP89.open = true; PAP89.from = from || ''; P.classList.remove('hidden'); uiTipHide();
  papMode89(mode === 'paste' ? 'paste' : 'copy');
}
function papMode89(mode) {
  PAP89.mode = mode; const A = $('papArea89'), go = $('papGo89'), tk = ++PAP89.tk;
  uiTabOn($('papTabs89'), mode); $('papPaste89').classList.toggle('hidden', mode !== 'paste'); papInfo89('');
  if (mode === 'copy') {
    A.readOnly = true; A.value = ''; A.placeholder = ''; go.innerHTML = ICO89.copy + 'Copy'; go.disabled = true; papInfo89('…');
    papRecord89();
    papText89().then(T => {
      if (tk !== PAP89.tk || !PAP89.open) return;
      A.value = T.text; go.disabled = false; papInfo89(papSize89(T), T.over ? 'bad' : '');
      try { A.focus(); A.select(); } catch (e) { /* not focusable now */ }
      if (PAP89.auto) { PAP89.auto = false; papCopy89(); }
    }).catch(e => { console.error(e); if (tk === PAP89.tk) papInfo89('The text could not be written', 'bad'); });
  } else {
    PAP89.auto = false; A.readOnly = false; A.value = ''; A.placeholder = 'SSP1.…'; go.innerHTML = ICO862.in + 'Bring back'; go.disabled = false;
    try { A.focus(); } catch (e) { /* not focusable now */ }
  }
}
function papClose89() {
  const P = $('papText89'); PAP89.open = false; PAP89.auto = false; PAP89.tk++;
  if (P) P.classList.add('hidden');
  const A = $('papArea89'); if (A) A.value = '';
  uiTipHide(); papSync89(); focusBack83('pap89');
}
/* Copy: Clipboard API; falls back cleanly to manual Ctrl+C selection without deprecated execCommand */
async function papCopy89() {
  const A = $('papArea89'), t = A && A.value; if (!t || PAP89.mode !== 'copy') return false;
  let ok = false;
  try { if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(t); ok = true; } } catch (e) { ok = false; }
  if (!PAP89.open) return ok;
  if (ok) { papSaved89(); papInfo89('Copied · ' + papSize89(PAP89.text), 'ok'); $('papGo89').innerHTML = ICO89.ok + 'Copied'; }
  else { try { A.focus(); A.select(); } catch (e) { /* not focusable now */ } papInfo89('Selected: press Ctrl+C', 'bad'); }
  return ok;
}
/* Paste: the clipboard where the browser lets the game read it (else Ctrl+V), then Bring back */
async function papPasteClip89() {
  const A = $('papArea89'); let t = '';
  try { if (navigator.clipboard && navigator.clipboard.readText) t = await navigator.clipboard.readText(); } catch (e) { t = ''; }
  if (!PAP89.open || PAP89.mode !== 'paste') return;
  if (t) { A.value = t; return papGo89(); }
  try { A.focus(); } catch (e) { /* not focusable now */ } papInfo89('Press Ctrl+V');
}
async function papGo89() {
  if (PAP89.mode === 'copy') return papCopy89();
  const A = $('papArea89'), go = $('papGo89'), tk = ++PAP89.tk;
  go.disabled = true; papInfo89('…');
  const r = await papBring89(A.value);
  if (tk !== PAP89.tk || !PAP89.open) return r;
  go.disabled = false;
  if (r.err) { papInfo89(r.err, 'bad'); return r; }
  papClose89();   /* (the import says what came in: importSay862's report) */
  return r;
}
SCREENS83.unshift('papers89');
screen83('papers89', () => PAP89.open, e => {
  if (e.code === 'Escape') { e.preventDefault(); papClose89(); }
  else if ((e.code === 'Enter' || e.code === 'NumpadEnter') && PAP89.mode === 'paste' && !e.shiftKey) { e.preventDefault(); papGo89(); }
});

/* ---------- wiring (the papers' own: at wireData862's end, setupMenu53) ---------- */
function papWire89() {
  const on = (id, fn, tip) => { const b = $(id); if (!b) return null; b.addEventListener('click', fn); if (tip) uiTip(b, () => tip); return b; };
  const ico = (id, svg) => { const b = $(id); if (b) b.innerHTML = svg; };
  ico('papSave89', ICO862.out); ico('papCopy89', ICO89.copy); ico('papTextOut89', ICO89.copy); ico('papTextIn89', ICO89.paste); ico('admitPaste89', ICO89.paste); ico('papPaste89', ICO89.paste);
  const tc = $('papTabC89'), tp = $('papTabP89'); if (tc) tc.innerHTML = ICO89.copy + 'Copy'; if (tp) tp.innerHTML = ICO89.paste + 'Paste';
  /* the end screen's chip */
  on('papSave89', () => { papRecord89(); exportNow862(); }, '<b>Save</b>Your papers as a file');
  on('papCopy89', () => { PAP89.auto = true; papOpen89('copy', 'end'); }, '<b>Copy as text</b>For a computer that keeps no files: paste it in Settings, under Papers');
  const T = $('papChipT89'); if (T) uiTip(T, () => `<b>Unsaved papers</b>Matches not in a saved file or copied text yet: this browser may forget them.<small>${papAgo89()}</small>`);
  /* Settings › Admission, the admission door */
  on('papTextOut89', () => papOpen89('copy', 'settings'), '<b>Copy as text</b>Your papers as one line of text');
  on('papTextIn89', () => papOpen89('paste', 'settings'), '<b>Paste papers</b>Papers copied as text (SSP1.…)');
  const ap = on('admitPaste89', () => papOpen89('paste', 'admit'), '<b>Paste papers</b>Papers copied as text (SSP1.…)');
  if (ap) ap.addEventListener('keydown', e => { if (e.code === 'Enter' || e.code === 'NumpadEnter' || e.code === 'Space') e.stopPropagation(); });   /* (its own click, not the door's Enter) */
  uiSel('selPapWarn', 'papWarn89', [[0, 'Off', 'Close the game without a question'], [1, 'On', 'Closing the game with unsaved matches asks first']], () => PAP89.warn ? 1 : 0, v => { PAP89.warn = !!v; papSave89(); });
  const o = $('dataOut'); if (o && o.uiTipFn) { const f0 = o.uiTipFn; uiTip(o, () => f0() + (papUnsaved89() ? `<small>Unsaved: ${papUnsaved89()} match${papUnsaved89() === 1 ? '' : 'es'}</small>` : '')); }
  /* the panel */
  const P = $('papText89'), A = $('papArea89');
  if (P) {
    uiTabs($('papTabs89'), t => { if (t !== PAP89.mode) papMode89(t); });
    on('papX89', papClose89);
    on('papGo89', () => { papGo89(); });
    on('papPaste89', () => { papPasteClip89(); }, '<b>Paste</b>From the clipboard');
    P.addEventListener('mousedown', e => { if (e.target === P) papClose89(); });   /* (a click on the veil outside the panel) */
    P.addEventListener('keydown', e => {   /* (keys typed here are the panel's: the game under it hears none) */
      e.stopPropagation();
      if (e.code === 'Escape') { e.preventDefault(); papClose89(); }
      else if (e.code === 'Tab') trapTab83(e);
      else if ((e.code === 'Enter' || e.code === 'NumpadEnter') && PAP89.mode === 'paste' && !e.shiftKey) { e.preventDefault(); papGo89(); }
    });
    A.addEventListener('copy', () => { if (PAP89.mode === 'copy' && A.value && A.selectionStart === 0 && A.selectionEnd === A.value.length) papSaved89(); });   /* (Ctrl+C on the whole text) */
    A.addEventListener('paste', () => { if (PAP89.mode === 'paste') setTimeout(() => { if (PAP89.open && PAP89.mode === 'paste' && /^\s*(SSP[01]\.|\{)/i.test(A.value)) papGo89(); }, 0); });
  }
  papSync89();
}

/* ---------- lite: the loading screen's twinkle stops on a software GPU or with reduced motion ---------- */
function papLite89() {
  let soft = false, calm = false;
  try {
    const X = typeof gl === 'object' && gl && gl.three && typeof gl.three.getContext === 'function' ? gl.three.getContext() : null;
    if (X) {
      let s = String(X.getParameter(X.RENDERER) || '');
      if (!s || /^webkit webgl$/i.test(s)) { const ext = X.getExtension('WEBGL_debug_renderer_info'); if (ext) s = String(X.getParameter(ext.UNMASKED_RENDERER_WEBGL) || s); }   /* (Firefox names it in RENDERER) */
      PAP89.gpu = s.slice(0, 160); soft = /swiftshader|llvmpipe|basic render/i.test(s);
    }
  } catch (e) { /* no name: not lite */ }
  try { calm = typeof matchMedia === 'function' && !!matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { /* no media queries */ }
  if (soft || calm) document.documentElement.classList.add('lite');
  return soft || calm;
}
papLite89();
//# sourceURL=game/2-saves/1975_v89_papers.js

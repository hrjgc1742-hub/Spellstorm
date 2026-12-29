/* ===== 1690_v86_2_data-ui.js · 2 Saves & Papers ===== */ 'use strict';
/* ===== Gameplay data (4 of 4): import, export ===== */
/* a name: letters, digits and . _ ' - (18 at most), with two letters at least ('' when it is not one) */
function nameOk865(v) { const s = typeof v === 'string' ? v.replace(/[^A-Za-z0-9 _.'-]/g, '').replace(/\s+/g, ' ').trim().slice(0, 18) : ''; return s.replace(/[^A-Za-z]/g, '').length >= 2 ? s : ''; }

const DUI862 = { input: null, last: null };   /* (v86.5 last: the last import's report — the admission form says what was wrong) */
const ICO862 = {
  in: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M11 3h2v9.2l3.3-3.3 1.4 1.4L12 16 6.3 10.3l1.4-1.4L11 12.2V3zM4 15h2v4h12v-4h2v6H4v-6z"/></svg>',
  out: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M11 16V6.8L7.7 10.1 6.3 8.7 12 3l5.7 5.7-1.4 1.4L13 6.8V16h-2zM4 15h2v4h12v-4h2v6H4v-6z"/></svg>'
};
/* the Rivals row and the Settings rows say what the data holds */
function dataSync862() {
  const C = pdCounts862(), locked = pdLocked862(), info = $('dataInfo');
  if (info) info.textContent = locked ? 'none yet' : `${C.usable} mage${C.usable === 1 ? '' : 's'} · ${C.matches} match${C.matches === 1 ? '' : 'es'}`;
  const nm = $('dataName');
  if (nm && document.activeElement !== nm) { nm.value = pdDb862().name; nm.placeholder = 'Your name'; }
  papSync89();   /* (and the papers' chip: 1975) */
}
/* a data report stays 8 s, reusing the single unified toast layer (z-index 32 above menus) */
function toastLong862(html) { toast(html, { dur: 8000, cls: 'long', force: true }); }
/* the file picker (several files at once) */
function importPick862() {
  let I = DUI862.input;
  if (!I) { I = DUI862.input = document.createElement('input'); I.type = 'file'; I.multiple = true; I.accept = '.json,application/json'; I.style.display = 'none'; I.addEventListener('change', () => { importFiles862([...I.files]); I.value = ''; }); document.body.appendChild(I); }
  I.click();
}
/* files in: read them all, merge, say what came in */
async function importFiles862(files) {
  const list = [];
  for (const f of files.slice(0, 64)) {
    if (f.size > PD862.MAXFILE) { list.push({ name: f.name, text: 'x'.repeat(0), big: true }); continue; }
    try { list.push({ name: f.name, text: await f.text() }); } catch (e) { list.push({ name: f.name, text: '' }); }
  }
  const rep = pdImport862(list.filter(f => !f.big));
  for (const f of list) if (f.big) rep.bad.push([f.name, 'too big']);
  DUI862.last = rep; importSay862(rep); dataSync862();
  return rep;
}
function importSay862(rep) {
  const parts = [];
  if (rep.files) {
    parts.push(`+${rep.pNew} mage${rep.pNew === 1 ? '' : 's'}` + (rep.pUpd ? `, ${rep.pUpd} updated` : ''));
    parts.push(`+${rep.mNew} match${rep.mNew === 1 ? '' : 'es'}`);
    const same = (rep.pSame || 0) + (rep.mSame || 0); if (same) parts.push(`${same} already here`);
    if (rep.full) parts.push(`${rep.full} left out: the data is full`);
  }
  for (const b of rep.bad.slice(0, 3)) parts.push(`<i>${esc(String(b[0]).slice(0, 40))}</i>: ${esc(b[1])}`);
  if (rep.bad.length > 3) parts.push(`${rep.bad.length - 3} more files skipped`);
  toastLong862(`<b>Papers</b> · ${parts.join(' · ').replace(/not Spellstorm data/g, 'not papers') || 'nothing in them'}`);
}
function exportNow862() {
  const n = pdDownload862(), C = pdCounts862();
  toastLong862(`<b>Gameplay data saved</b> · ${C.players + C.starters} players · ${C.matches} matches · ${Math.max(1, Math.round(n / 1024))} KB`);
}
/* wiring (setupMenu53) */
function wireData862() {
  pdUse862();   /* (this visit counts as a session) */
  try { localStorage.removeItem('spellstorm_mind41'); } catch (e) { /* storage unavailable */ }   /* (the Mage Mind's notes are gone) */
  const i = $('dataIn'), o = $('dataOut');
  if (i) { i.innerHTML = ICO862.in; i.addEventListener('click', importPick862); uiTip(i, () => '<b>Import papers</b>More gameplay files: several at once — or drop them on the menu. A player or a match already here is kept once.'); }
  if (o) { o.innerHTML = ICO862.out; o.addEventListener('click', exportNow862); uiTip(o, () => '<b>Export gameplay data</b>Everyone\'s players, matches — with every mage\'s result — and usage, with any error and what led up to it, as one file: the one to send for review.'); }
  const nm = $('dataName');
  if (nm) nm.addEventListener('change', () => { const db = pdDb862(), v = nameOk865(nm.value); if (v) { db.name = name862(v); const me = pdMe862(); if (me) me.name = myName862(); pdSave862(); } nm.value = db.name; });   /* (a name can be changed, not emptied: under two letters, the old one stays) */
  /* files dropped on the menu or the Academy */
  addEventListener('dragover', e => { if (dropOk862(e)) { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; } });
  addEventListener('drop', e => { if (!dropOk862(e)) return; e.preventDefault(); importFiles862([...e.dataTransfer.files]); });
  dataSync862();
  try { papWire89(); } catch (e) { console.error(e); }   /* (the papers' own buttons: 1975) */
}
function dropOk862(e) { return G.state === 'menu' && e.dataTransfer && [...(e.dataTransfer.types || [])].includes('Files'); }
//# sourceURL=game/2-saves/1690_v86_2_data-ui.js

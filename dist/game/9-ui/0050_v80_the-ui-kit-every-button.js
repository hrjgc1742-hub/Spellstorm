/* ===== 0050_v80_the-ui-kit-every-button.js · 9 UI, Screens & Sound ===== */ 'use strict';
/* ===== The UI kit: every button, panel, tab, setting and tooltip, defined once ===== */

const THEME = {   /* v2.13: night glass, gold hairlines, cream words; the element's colour is the one accent */
  text: '#efe8da', soft: '#d8d1c3', dim: '#8f89a6', faint: '#a7a1b8',
  gold: '#f0c86e', goldHi: '#ffe3a3', goldLo: '#d9a24a', goldInk: '#1d1406', violet: '#b49cff',
  panel: 'rgba(10,12,27,.86)', field: 'rgba(255,255,255,.03)', btn: 'rgba(255,255,255,.025)', btnHi: 'rgba(240,200,110,.08)', on: 'rgba(240,200,110,.1)', onLine: '#f0c86e',
  line: 'rgba(240,200,110,.2)', ctl: 'rgba(240,200,110,.3)', ctlHi: '#f0c86e', edge: 'rgba(240,200,110,.12)', edgeHi: 'rgba(240,200,110,.5)',
  font: '"Spellstorm Sans",Optima,Candara,"Segoe UI",sans-serif',   /* (one font for everything — the page, the HUD, the cards; carried in the file, so it looks the same everywhere: v2.13) */
  r: { xs: 2, s: 2, m: 2, card: 3, l: 3 }   /* (fine corners: the frame's diamonds sit in them) */
};
const HOVER_MS = 1000;   /* a rest-the-pointer tip waits this long where a click is the main thing (the Academy's tiles) */

/* ---------- UI kit styles now live in src/styles/main.css (single unified stylesheet, no runtime <style id="ui80"> injection) ---------- */

/* ---------- a button, as HTML (screens building their lists in script use this; static ones carry the classes) ---------- */
function uiBtn(label, o) {
  o = o || {}; const at = o.attrs ? ' ' + o.attrs : '';
  return `<button class="ui-btn${o.k ? ' ' + o.k : ''}"${o.id ? ` id="${o.id}"` : ''}${o.off ? ' disabled' : ''}${at}>${label}</button>`;
}
/* tabs: the buttons of a ui-tabs box carry data-tab; one is 'on'; pick(tab) when one is clicked */
function uiTabs(box, pick) { for (const b of box.children) b.addEventListener('click', () => pick(b.dataset.tab)); }
function uiTabOn(box, tab) { for (const b of box.children) b.classList.toggle('on', b.dataset.tab === tab); }

/* ---------- ‹ value ›: every option of the game (v53's control, moved here) ---------- */
const UISEL = {};   /* option key -> the controls bound to it */
function uiSel(id, key, opts, get, set, icon) {   /* icon(canvas, value): a picture beside the value (the Academy's Element row) */
  const el = $(id); if (!el) return;
  el.classList.add('ui-sel'); el.tabIndex = 0;
  el.innerHTML = `<button class="ui-sel-a" data-d="-1" aria-label="Previous" tabindex="-1">‹</button><div class="ui-sel-v"><span class="ui-sel-i">${icon ? '<canvas width="56" height="56"></canvas>' : ''}<b></b></span><i class="ui-sel-d">${opts.map(() => '<u></u>').join('')}</i></div><button class="ui-sel-a" data-d="1" aria-label="Next" tabindex="-1">›</button>`;
  const S = { el, opts, icon, get: get || (() => G.opts[key]), set: set || (v => { G.opts[key] = v; saveOpts(); }) };
  (UISEL[key] = UISEL[key] || []).push(S);
  const go = n => { if (n < 0 || n >= opts.length || n === uiSelIdx(S)) return; S.set(opts[n][0]); uiSelSync(key); };
  for (const b of el.querySelectorAll('.ui-sel-a')) b.addEventListener('click', () => go(uiSelIdx(S) + +b.dataset.d));
  el.querySelector('.ui-sel-v').addEventListener('click', () => go((uiSelIdx(S) + 1) % opts.length));
  el.addEventListener('keydown', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { go(uiSelIdx(S) + (e.key === 'ArrowLeft' ? -1 : 1)); e.preventDefault(); } });
  uiSelSync(key);
}
/* a ‹ value › row's tip: the setting, the value it has, what that does */
function selTip80(S, row) { const o = S.opts[uiSelIdx(S)], n = row.querySelector('.ui-row-l b'); return o && o[2] ? `<i>${n ? esc(n.textContent) : ''}</i><b>${esc(o[1])}</b>${esc(o[2])}` : ''; }
function uiSelIdx(S) { const v = S.get(), i = S.opts.findIndex(o => o[0] === v); return i < 0 ? 0 : i; }
function uiSelSync(key) {
  for (const S of UISEL[key] || []) {
    const i = uiSelIdx(S), o = S.opts[i];
    S.el.querySelector('.ui-sel-v b').textContent = o[1];
    S.el.querySelectorAll('.ui-sel-d u').forEach((u, k) => u.classList.toggle('on', k === i));
    S.el.querySelector('[data-d="-1"]').disabled = i === 0;
    S.el.querySelector('[data-d="1"]').disabled = i === S.opts.length - 1;
    const row = S.el.closest('.ui-row'); if (row) { uiTip(row, () => selTip80(S, row), { delay: HOVER_MS }); if (TIP80.src === row) uiTipRefresh(); }   /* (the words show on hover, not under the name) */
    if (S.icon) { const cv = S.el.querySelector('canvas'); S.icon(cv, o[0]); S.el.style.setProperty('--c', cssCol(ELEM[o[0]] ? ELEM[o[0]].col : [0.66, 0.55, 1], 0.6)); }
  }
}

/* ---------- the tooltip: one for the whole game ---------- */
const TIP80 = { src: null, fn: null, at: 'below', t: 0, mx: 0, my: 0 };
function uiTipEl() {
  let T = document.getElementById('uiTip');
  if (!T) { T = document.createElement('div'); T.id = 'uiTip'; T.className = 'ui-tip hidden'; T.setAttribute('role', 'tooltip'); document.body.appendChild(T); }
  return T;
}
function uiTipShow(src, fn, at) {
  const html = src && src.isConnected && fn ? fn(src) : ''; if (!html) { uiTipHide(); return; }
  const T = uiTipEl(); T.classList.remove('sp9414'); T.innerHTML = keyTxt(html); T.classList.remove('hidden'); TIP80.src = src; TIP80.fn = fn; TIP80.at = at || 'below'; uiTipPlace();
}
function uiTipPlace() {
  const T = uiTipEl(); if (T.classList.contains('hidden')) return;
  const w = T.offsetWidth, h = T.offsetHeight, s = TIP80.src; let x, y;
  if (TIP80.at === 'mouse' || !s || !s.isConnected) { x = TIP80.mx + 18 + w > innerWidth - 8 ? TIP80.mx - w - 14 : TIP80.mx + 18; y = TIP80.my + 16; }
  else {
    const r = s.getBoundingClientRect();
    if (TIP80.at === 'left' || TIP80.at === 'right') {   /* (an item in a panel gets its tip beside the panel, not over its neighbours) */
      const P = s.closest && s.closest('.fpan'), q = P ? P.getBoundingClientRect() : r;
      if (TIP80.at === 'left') { x = q.left - w - 10; if (x < 6) x = q.right + 10; } else { x = q.right + 10; if (x + w > innerWidth - 6) x = q.left - w - 10; }
      y = r.top + r.height / 2 - h / 2;
    }
    else { x = r.left + r.width / 2 - w / 2; y = r.bottom + 8; if (y + h > innerHeight - 6) y = r.top - h - 8; }
  }
  T.style.left = clamp(x, 6, innerWidth - w - 6) + 'px'; T.style.top = clamp(y, 6, innerHeight - h - 6) + 'px';
}
function uiTipHide(src) { if (src && src !== TIP80.src) return; clearTimeout(TIP80.t); TIP80.src = null; TIP80.fn = null; const T = uiTipEl(); T.classList.add('hidden'); T.classList.remove('sp9414'); }
/* the words may have changed (the Academy's example moved on, the Tab page was redrawn): rewrite the tip that shows */
function uiTipRefresh() {
  let s = TIP80.src; if (!s) return;
  if (!s.isConnected && s.dataset && s.dataset.tip) s = document.querySelector(`[data-tip="${CSS.escape(s.dataset.tip)}"]`);   /* (its list was rebuilt) */
  if (s) uiTipShow(s, TIP80.fn, TIP80.at); else uiTipHide();
}
function uiTipLater(src, fn, o) { clearTimeout(TIP80.t); if (o && o.delay) TIP80.t = setTimeout(() => uiTipShow(src, fn, o.at), o.delay); else uiTipShow(src, fn, o && o.at); }
function uiTip(el, fn, o) {
  el.uiTipFn = fn; el.uiTipO = o || {}; if (el.uiTipOn) return; el.uiTipOn = true;
  el.addEventListener('mouseenter', () => uiTipLater(el, el.uiTipFn, el.uiTipO));
  el.addEventListener('mouseleave', () => { clearTimeout(TIP80.t); uiTipHide(el); });
  el.addEventListener('mousedown', () => { clearTimeout(TIP80.t); uiTipHide(el); });
}
function uiTipOn(box, sel, fn, o) {
  o = o || {};
  box.addEventListener('mouseover', e => { const t = e.target.closest && e.target.closest(sel); if (!t || !box.contains(t) || t === TIP80.src) return; uiTipLater(t, fn, o); });
  box.addEventListener('mouseout', e => { const t = e.target.closest && e.target.closest(sel); if (t && !t.contains(e.relatedTarget)) { clearTimeout(TIP80.t); uiTipHide(t); } });
  box.addEventListener('mousedown', () => { clearTimeout(TIP80.t); uiTipHide(); });
}
addEventListener('mousemove', e => { TIP80.mx = e.clientX; TIP80.my = e.clientY; if (TIP80.src && TIP80.at === 'mouse') uiTipPlace(); }, { passive: true });
//# sourceURL=game/9-ui/0050_v80_the-ui-kit-every-button.js

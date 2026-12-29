/* ===== 1160_loading-screen.js · 9 UI, Screens & Sound ===== */ 'use strict';
/* The loading screen: the menu's own panel, the whole width — the title and a thin bar (shell.html #nav.load); it narrows into the menu. */
const LD78 = { k: 0.85, warm: '' };   /* k: the share of the bar the build fills; warm: 'menu' while frames are drawn under it */
function showLoading78() { $('nav').classList.remove('out'); $('nav').classList.add('load'); }
function hideLoading78() { $('nav').classList.remove('load'); }
/* run fn once the loading screen has been drawn (two frames), or after 400 ms at the latest (a hidden tab draws no frames) */
function afterPaint78(fn) { let done = false; const go = () => { if (!done) { done = true; fn(); } }; requestAnimationFrame(() => requestAnimationFrame(go)); setTimeout(go, 400); }
function ldBar78(k) {
  const f = clamp(k, 0, 1), b = $('ldBar99'), t = $('ldTxt99');
  if (b) b.style.width = (f * 100).toFixed(1) + '%';
  if (t) t.textContent = f < 0.3 ? 'Weaving the realm…' : f < 0.65 ? 'Raising ruins & forests…' : f < 0.88 ? 'Summoning 100 mages…' : 'Opening the Spellstorm…';
}
function ldProg78(k) { ldBar78(k * LD78.k); }
/* steps behind the loading screen, one a frame, then done() (the frame loop draws nothing meanwhile: G.building78) */
function loadSteps78(S, done) {
  const W = S.reduce((a, s) => a + s.w, 0); let i = 0, w = 0;
  G.building78 = true; showLoading78(); ldProg78(0);
  const next = () => {
    if (i >= S.length) { G.building78 = false; ldProg78(1); done(); return; }
    const st = S[i++]; ldProg78(w / W);
    afterPaint78(() => {
      try { st.run(); } catch (e) { G.building78 = false; console.error(e); fatal('Something went wrong while building the island:\n' + (e && e.message)); return; }
      w += st.w; next();
    });
  };
  next();
}
/* frames drawn under the loading screen until 3 in a row take under 50 ms */
function warm78(kind, o, done) {
  LD78.warm = kind; const t0 = performance.now(); let last = 0, n = 0, calm = 0, over = false, warmTO = 0;
  const end = () => { if (over) return; over = true; clearTimeout(warmTO); LD78.warm = ''; o.ms = Math.round(performance.now() - t0); o.frames = n; done(); };
  const tick = t => {
    if (over) return;
    if (last) { n++; calm = t - last < 50 ? calm + 1 : 0; }
    last = t;
    for (const tj = performance.now(); JOBS83.length && performance.now() - tj < o.jobMs;) { const fj = JOBS83.shift(); try { fj(); } catch (e) { console.error(e); } }
    const tm = performance.now() - t0; if (o.bar) o.bar(n, tm);
    if ((n >= o.min && calm >= 3 && !(o.jobs && JOBS83.length)) || tm > o.max || !o.still()) {
      if (o.more && o.more()) { calm = 0; requestAnimationFrame(tick); return; }
      end(); return;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  warmTO = setTimeout(() => { if (!over && o.more) { try { o.more(); } catch (e) { console.error(e); } } end(); }, o.max + 1500);   /* (a hidden tab draws no frames) */
}
/* (no keys reach the game while the loading screen covers it) */
addEventListener('keydown', e => { if (LD78.warm) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);

/* ---------- an island rises behind the loading screen; then the skyship waits over it, its first frames drawn under it ---------- */
const MWARM99 = { min: 5, max: 5000, jobMs: 30, still: () => G.state === 'menu', bar: (n, tm) => ldBar78(LD78.k + (1 - LD78.k) * Math.min(1, Math.max(n / MWARM99.min, tm / MWARM99.max))) };
function islandLoading78(seed, done) {
  const S = worldSteps(seed); run83('island.steps', S);
  loadSteps78(S, window.__noWarm99 || typeof done !== 'function' ? done : () => warmMatch99(done));
}
function warmMatch99(done) {
  const h = hideLoading78; hideLoading78 = () => {}; let ok = false;
  try { done(); ok = true; } finally { hideLoading78 = h; if (!ok) hideLoading78(); }   /* (v2.15: if done() throws, the screen still lifts — the error shows, not a covered game) */
  if (G.state !== 'menu') { hideLoading78(); return; }
  warm78('menu', MWARM99, hideLoading78);
}
//# sourceURL=game/9-ui/1160_loading-screen.js

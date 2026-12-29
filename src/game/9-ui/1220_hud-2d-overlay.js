/* ===== 1220_hud-2d-overlay.js · 9 UI, Screens & Sound ===== */ 'use strict';
/* ===== HUD: 2D overlay ===== */
const hud = document.getElementById('hud'), hx = hud.getContext('2d');
let HW = 1, HH = 1, HDPR = 1, IC = null;
const $banner = document.getElementById('banner'), $toasts = document.getElementById('toasts');
function hudResize() { if (typeof ICONC18 !== 'undefined') ICONC18.clear();   /* (the icons drawn at the old size go — each resize used to add a set) */
  const dCap = (typeof VISUAL_PROFILE !== 'undefined' && VISUAL_PROFILE.hudDpr) || 1.5;
  HDPR = Math.min(window.devicePixelRatio || 1, dCap); HW = Math.max(1, window.innerWidth); HH = Math.max(1, window.innerHeight); hud.width = Math.round(HW * HDPR); hud.height = Math.round(HH * HDPR); }
const SCR = { x: 0, y: 0, w: 1 };
function toScreen(x, y, z) {
  const v = VPM, w = v[3] * x + v[7] * y + v[11] * z + v[15]; if (w < 0.2) return false;
  SCR.x = ((v[0] * x + v[4] * y + v[8] * z + v[12]) / w * 0.5 + 0.5) * HW; SCR.y = (0.5 - (v[1] * x + v[5] * y + v[9] * z + v[13]) / w * 0.5) * HH; SCR.w = w; return true;
}
function cssCol(c, a) { return `rgba(${Math.round(clamp(c[0], 0, 1) * 255)},${Math.round(clamp(c[1], 0, 1) * 255)},${Math.round(clamp(c[2], 0, 1) * 255)},${a === undefined ? 1 : a})`; }
function esc(s) { return String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); }
function rr(x, y, w, h, r) { r = Math.max(0, Math.min(r, w / 2, h / 2)); hx.beginPath(); hx.moveTo(x + r, y); hx.arcTo(x + w, y, x + w, y + h, r); hx.arcTo(x + w, y + h, x, y + h, r); hx.arcTo(x, y + h, x, y, r); hx.arcTo(x, y, x + w, y, r); hx.closePath(); }
function setFont(size, weight) { hx.font = `${weight || 600} ${size}px ${THEME.font}`; }   /* (the UI kit's font) */
function txt(s, x, y, size, col, align, weight, shadow) {
  setFont(size, weight); hx.textAlign = align || 'left'; hx.textBaseline = 'middle';
  if (shadow !== false) { hx.fillStyle = 'rgba(0,0,0,0.6)'; hx.fillText(s, x + 1, y + 1.5); }
  hx.fillStyle = col || '#fff'; hx.fillText(s, x, y);
}
function tw(s, size, weight) { setFont(size, weight); return hx.measureText(s).width; }
/* a button's key under it, on a small pill centred at (cx, cy) — a picture, never letters (v2.14): a mouse with its button lit, Shift's arrow;
   any other key shows nothing. On the HUD, or on the canvas c (the menu's slots) */
function keyCap(code, cx, cy, col, c) {
  const m = /^Mouse([0-2])$/.exec(code || ''), isQ = code === 'KeyQ';
  if (!m && !/^Shift/.test(code || '') && !isQ) return;
  c = c || hx; c.save(); rrPath9410(c, cx - 9, cy - 8, 18, 16, 8); c.fillStyle = 'rgba(6,7,16,0.88)'; c.fill(); c.lineWidth = 1; c.strokeStyle = 'rgba(240,200,110,0.48)'; c.stroke();
  col = col || '#f3d58e'; c.strokeStyle = c.fillStyle = col; c.lineWidth = 1.1; c.lineJoin = 'round';
  if (isQ) { c.font = `800 10px ${THEME.font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Q', cx, cy + 0.5); }
  else if (!m) { c.beginPath(); c.moveTo(cx, cy - 5.5); c.lineTo(cx + 5, cy - 0.5); c.lineTo(cx + 2.2, cy - 0.5); c.lineTo(cx + 2.2, cy + 5); c.lineTo(cx - 2.2, cy + 5); c.lineTo(cx - 2.2, cy - 0.5); c.lineTo(cx - 5, cy - 0.5); c.closePath(); c.stroke(); }
  else { rrPath9410(c, cx - 4, cy - 5.5, 8, 11, 4); c.stroke(); c.clip(); const b = +m[1]; if (b === 1) c.fillRect(cx - 0.8, cy - 4, 1.6, 3); else c.fillRect(b ? cx : cx - 4, cy - 5.5, 4, 4.8); c.beginPath(); c.moveTo(cx, cy - 5.5); c.lineTo(cx, cy - 0.7); c.stroke(); }
  c.restore();
}
/* a small diamond (the frames' corners) and a ring's four ticks (the rune ring: the ultimate, the minimap) */
function dia13(x, y, s) { hx.beginPath(); hx.moveTo(x, y - s); hx.lineTo(x + s, y); hx.lineTo(x, y + s); hx.lineTo(x - s, y); hx.closePath(); hx.fill(); }
function ticks13(cx, cy, r, col) { hx.strokeStyle = col || 'rgba(240,200,110,0.9)'; hx.lineWidth = 2.6; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; hx.beginPath(); hx.arc(cx, cy, r, a - 0.07, a + 0.07); hx.stroke(); } }
function toast(html, o) {
  if ((G.state === 'prev' || G.paused) && !(o && o.force)) return;
  const dur = (o && o.dur) || 3500, el = document.createElement('div');
  if (o && o.cls) el.className = o.cls;
  if (dur !== 3500) el.style.animationDuration = (dur / 1000).toFixed(2) + 's';
  el.innerHTML = keyTxt(html);
  for (const c of $toasts.children) if (c.innerHTML === el.innerHTML) return;
  $toasts.appendChild(el);
  setTimeout(() => el.remove(), dur + 100);
  while ($toasts.children.length > 4) $toasts.firstChild.remove();
}
let bannerTO = 0;
function banner(t, s, col) {
  if (G.state === 'menu' || G.state === 'prev') return;   /* (the waiting match and the spell preview are quiet: sail57 says it) */
  $banner.innerHTML = '';
  const d = document.createElement('div'); d.className = 'in';
  const c = col || [0.75, 0.6, 1];
  d.innerHTML = `<div class="t" style="text-shadow:0 3px 20px ${cssCol(c, 0.9)},0 0 3px #000">${esc(t)}</div><div class="s">${esc(keyTxt(s || ''))}</div>`;
  $banner.appendChild(d); clearTimeout(bannerTO); bannerTO = setTimeout(() => d.remove(), 3900);
}
const fmtT = t => { t = Math.max(0, Math.ceil(t)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };

/* (spell icons extracted to 9-ui/1225_spell-icons.js) */

/* ---------- main HUD ---------- */
function focusMage() { return (G.state === 'dead' && G.spec) ? G.spec : G.player; }
/* the HUD's every-frame counts and lists without a new array a frame */
function magesLeft97() { let n = 0; for (const m of G.mages) if (m.state !== 'dead' && !m.isMon) n++; return n; }
function keep97(L, f) { let j = 0; for (let i = 0; i < L.length; i++) if (f(L[i])) L[j++] = L[i]; L.length = j; return L; }
const GRAD99 = new Map(), COMPASS_BINS99 = new Float32Array(36);
function grad99(key, make) { let g = GRAD99.get(key); if (!g) { if (GRAD99.size > 64) GRAD99.clear(); g = make(); GRAD99.set(key, g); } return g; }
function hudFlashK99() { const o = G.opts || {}; return clamp(o.flash !== undefined ? o.flash : 1, 0, 1) * (o.rm ? 0.55 : 1); }
function vignette(col, a, inner) {
  const f = hudFlashK99(); a *= f; if (a < 0.004) return;
  const inn = inner || 0.3, k = `v|${HW}|${HH}|${inn}|${col[0].toFixed(2)},${col[1].toFixed(2)},${col[2].toFixed(2)}`;
  const g = grad99(k, () => { const r = hx.createRadialGradient(HW / 2, HH / 2, Math.min(HW, HH) * inn, HW / 2, HH / 2, Math.max(HW, HH) * 0.72); r.addColorStop(0, cssCol(col, 0)); r.addColorStop(1, cssCol(col, 1)); return r; });
  hx.save(); hx.globalAlpha = clamp(a, 0, 1); hx.fillStyle = g; hx.fillRect(0, 0, HW, HH); hx.restore();
}
/* the HUD moving in when the skyship sails (v2.9): k of each part, 0 (off screen) to 1 (in place) */
const HUDIN27 = { t: -9 };
function hudIn27(delay, dur, pop) {
  const u = clamp((G.time - HUDIN27.t - delay) / dur, 0, 1), v = 1 - u;
  return pop ? 1 + 2.7 * Math.pow(u - 1, 3) + 1.7 * Math.pow(u - 1, 2) : 1 - v * v * v;   /* (pop: a little past its place, then back) */
}
function drawHUDBase(dt) {
  hx.setTransform(HDPR, 0, 0, HDPR, 0, 0); hx.clearRect(0, 0, HW, HH);
  if (G.state === 'prev') { drawDmgNums(dt); return; }   /* (the spell preview: its numbers only) */
  if (G.state === 'menu' || G.state === 'boot' || !G.player) return;
  const p = G.player;
  if (p.state === 'alive' && outsideZone(p)) vignette([0.47, 0.16, 0.78], 0.6, 0.22);
  if (G.hurt > 0.01) vignette([0.86, 0.08, 0.12], G.hurt * 0.55);
  if (G.shieldFx > 0.01) vignette([0.4, 0.8, 1.0], G.shieldFx * 0.42, 0.38);
  if (G.bubBreakFx99 > 0 && G.time - G.bubBreakFx99 < 0.55) {   /* frosty cracked-edge glint when cape bubble shatters */
    const ba = 1 - (G.time - G.bubBreakFx99) / 0.55;
    vignette([0.48, 0.86, 1.0], ba * 0.52, 0.45);
    hx.save(); hx.strokeStyle = `rgba(180,242,255,${(ba * 0.68).toFixed(3)})`; hx.lineWidth = 2;
    hx.beginPath(); hx.moveTo(0, 0); hx.lineTo(68, 48); hx.lineTo(104, 24); hx.moveTo(HW, 0); hx.lineTo(HW - 72, 52); hx.lineTo(HW - 110, 26); hx.moveTo(0, HH); hx.lineTo(62, HH - 54); hx.moveTo(HW, HH); hx.lineTo(HW - 66, HH - 46); hx.stroke(); hx.restore();
  }
  if (G.bubFormFx99 > 0 && G.time - G.bubFormFx99 < 0.5) {   /* soft shimmering ring when bubble reforms */
    const fa = 1 - (G.time - G.bubFormFx99) / 0.5;
    hx.save(); hx.strokeStyle = `rgba(155,235,255,${(fa * 0.55).toFixed(3)})`; hx.lineWidth = 3 * fa;
    hx.beginPath(); hx.arc(HW / 2, HH / 2, Math.min(HW, HH) * (0.14 + (1 - fa) * 0.24), 0, TAU); hx.stroke(); hx.restore();
  }
  if (p.state === 'alive' && p.hp < 0.4 * p.maxHp) nearDeath(p.hp / (0.4 * p.maxHp));   /* (your health: these corners only) */
  drawNameplates(); drawDmgNums(dt);
  if (p.state === 'alive') drawCrosshair();
  if (G.hurtDirs.length) G.hurtDirs.length = 0;   /* directional hurt circle arcs removed — read hits via environment, audio & knockback */
  const kt = hudIn27(0.15, 0.55), km = hudIn27(0.3, 0.6, true), kb = hudIn27(0, 0.6);
  const hs = clamp((G.opts && Number.isFinite(G.opts.hudSc) ? G.opts.hudSc : 1), 0.75, 1.35);
  hx.save(); hx.translate(0, -(1 - kt) * 80);
  if (Math.abs(hs - 1) > 0.01) { hx.save(); hx.translate(14, 14); hx.scale(hs, hs); hx.translate(-14, -14); drawStatus(); hx.restore(); hx.save(); hx.translate(HW / 2, 10); hx.scale(hs, hs); hx.translate(-HW / 2, -10); drawCompass(); drawStormTimer(); hx.restore(); }
  else { drawStatus(); drawCompass(); drawStormTimer(); }
  hx.restore(); drawBossBar(); drawMagePulse(); judgeHud88();   /* (Judgement's warning) */
  if (Math.abs(hs - 1) > 0.01) { hx.save(); hx.translate(HW - 14, 14); hx.scale(hs, hs); hx.translate(-(HW - 14), -14); drawMinimap(HW - 204 + (1 - km) * 240, 14, 190); hx.restore(); }
  else drawMinimap(HW - 204 + (1 - km) * 240, 14, 190);
  blindGlare98(p);   /* blinded by Light's Fracture — over the world, the plates and the map; your own bars stay readable */
  if (p.state !== 'dead') {
    hx.save(); hx.translate(0, (1 - kb) * 170);
    if (Math.abs(hs - 1) > 0.01) { hx.save(); hx.translate(HW / 2, HH - 14); hx.scale(hs, hs); hx.translate(-HW / 2, -(HH - 14)); drawBottom(p); hx.restore(); }
    else drawBottom(p);
    try { spellHud9414(p); } catch (e) { if (errCount++ < 3) console.error(e); errNote59(e); useErr862(e); }
    manaBar(p, dt);
    const bottomY = HH - 16;
    if (Math.abs(hs - 1) > 0.01) { hx.save(); hx.translate(14, bottomY); hx.scale(hs, hs); hx.translate(-14, -bottomY); beltHud25(p, 14, bottomY); gearHud54(p, 14, bottomY - 187); hx.restore(); }
    else { beltHud25(p, 14, bottomY); gearHud54(p, 14, bottomY - 187); }
    hx.restore();
  }
  else if (typeof tipHide9414 === 'function') tipHide9414();
  drawPrompts();
  if (isHeld('map')) drawBigMap();
  eqFrame54(p);   /* the equipment page is a page of its own */
}
/* the HUD's panel: night glass, a gold hairline (the prompts; every button is a box: box14) */
function hudTile(x, y, w, h, r) {
  const cx = w / 2, cy = h / 2, g = grad99(`ht|${w}|${h}`, () => { const rg = hx.createRadialGradient(cx, h * 0.35, 0, cx, cy, Math.max(w, h) * 0.66); rg.addColorStop(0, 'rgba(24,27,54,0.76)'); rg.addColorStop(1, 'rgba(6,7,17,0.86)'); return rg; });
  hx.save(); hx.translate(x, y); rr(0, 0, w, h, r);
  hx.fillStyle = g; hx.fill(); hx.lineWidth = 1; hx.strokeStyle = 'rgba(240,200,110,0.42)'; hx.stroke(); hx.restore();
}
/* v2.14: the one button, a box — night glass, a gold hairline, its corners a little rounded. The match's dash, spells and ultimate, your gear and
   what is on you; in the menu your element and your four spells (drawn into their own canvases). o.on: lit gold (ready, yours, open); o.line:
   its edge's colour (a rarity); o.dim: quieter */
function box14(c, x, y, s, o) {
  o = o || {}; const r = Math.max(2, s * 0.09);
  const g = c === hx ? grad99(`bx|${s}|${o.dim ? 1 : 0}`, () => { const lg = c.createLinearGradient(0, 0, 0, s); lg.addColorStop(0, o.dim ? 'rgba(12,14,28,0.56)' : 'rgba(22,26,52,0.86)'); lg.addColorStop(0.55, o.dim ? 'rgba(8,10,22,0.62)' : 'rgba(12,15,32,0.88)'); lg.addColorStop(1, o.dim ? 'rgba(5,6,14,0.68)' : 'rgba(6,7,16,0.92)'); return lg; }) : (() => { const lg = c.createLinearGradient(0, 0, 0, s); lg.addColorStop(0, o.dim ? 'rgba(12,14,28,0.56)' : 'rgba(22,26,52,0.86)'); lg.addColorStop(0.55, o.dim ? 'rgba(8,10,22,0.62)' : 'rgba(12,15,32,0.88)'); lg.addColorStop(1, o.dim ? 'rgba(5,6,14,0.68)' : 'rgba(6,7,16,0.92)'); return lg; })();
  c.save(); c.translate(x, y);
  rrPath9410(c, 0, 0, s, s, r); c.fillStyle = g; c.fill();
  rrPath9410(c, 1, 1, s - 2, s - 2, Math.max(1, r - 1)); c.strokeStyle = 'rgba(255,255,255,0.08)'; c.lineWidth = 1; c.stroke();
  if (o.on) { rrPath9410(c, -1.5, -1.5, s + 3, s + 3, r + 1.5); c.lineWidth = 3.5; c.strokeStyle = 'rgba(240,200,110,0.28)'; c.stroke(); }   /* zero-blur halo (avoids per-frame shadowBlur CPU pass) */
  rrPath9410(c, 0, 0, s, s, r); c.lineWidth = o.on ? 1.9 : o.line ? 1.6 : 1.1; c.strokeStyle = o.on ? '#f6d27a' : o.line || 'rgba(240,200,110,0.46)'; c.stroke();
  c.restore();
}
/* a box's recharge on the HUD: a veil over it (its number reads on any icon), and a dark sweep over the share f still to come, from the top, clockwise */
function boxCd14(x, y, s, f) {
  if (!(f > 0.005)) return;
  hx.save(); rrPath9410(hx, x, y, s, s, Math.max(2, s * 0.09)); hx.clip(); hx.fillStyle = 'rgba(0,0,0,0.38)'; hx.fillRect(x, y, s, s); hx.fillStyle = 'rgba(0,0,0,0.5)';
  hx.beginPath(); hx.moveTo(x + s / 2, y + s / 2); hx.arc(x + s / 2, y + s / 2, s, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(f, 0, 1)); hx.closePath(); hx.fill(); hx.restore();
}
/* a HUD panel's edge (the windows' frame, drawn): a gold hairline, a small diamond at each corner */
function hudEdge(x, y, w, h, r) {
  rr(x, y, w, h, r); hx.lineWidth = 1; hx.strokeStyle = 'rgba(240,200,110,0.36)'; hx.stroke();
  hx.fillStyle = '#f0c86e'; for (const [px, py] of [[x, y], [x + w, y], [x, y + h], [x + w, y + h]]) dia13(px, py, 3.2);
}
function drawStatus() {   /* compact top-left kills badge only (mages left pulses onto the screen on drops; storm timer sits beneath the compass) */
  const ks = String(G.player.kills), x = 14, y = 14, w = Math.max(98, Math.round(64 + tw(ks, 25, 800))), h = 44;
  hx.fillStyle = grad99(`stbg|${x}|${w}`, () => { const g = hx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, 'rgba(8,10,22,0.82)'); g.addColorStop(0.75, 'rgba(14,17,36,0.56)'); g.addColorStop(1, 'rgba(8,10,22,0)'); return g; }); hx.fillRect(x, y, w, h);
  hx.fillStyle = 'rgba(240,200,110,0.72)'; hx.fillRect(x, y, 2, h);
  const hb = grad99(`sthb|${x}|${w}`, () => { const g = hx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, 'rgba(240,200,110,0.62)'); g.addColorStop(0.72, 'rgba(240,200,110,0.18)'); g.addColorStop(1, 'rgba(240,200,110,0)'); return g; });
  hx.fillStyle = hb; hx.fillRect(x, y, w, 1); hx.fillRect(x, y + h - 1, w, 1);
  hx.fillStyle = '#f0c86e'; dia13(x + 1, y, 2.8); dia13(x + 1, y + h, 2.8);
  icoElim79(x + 25, y + h / 2 + 1, '#ffe08a'); txt(ks, x + 42, y + h / 2 + 1, 25, '#ffe08a', 'left', 800);
}
function drawStormTimer() {   /* sleek compact storm countdown centered under the compass */
  const S = G.storm; if (!S) return;
  const sh = S.state === 'shrink', fin = S.state !== 'wait' && !sh, frac = fin ? 1 : 1 - S.t / S.dur;
  const tt = fin ? '—' : fmtT(S.t), cx = HW / 2, y = 55, bw = 82, x0 = Math.round(cx - (bw + 54) / 2);
  icoStorm79(x0 + 6, y, sh || fin, sh ? '#f0b8ff' : '#cbbfff');
  txt(tt, x0 + 18, y + 0.5, 12, sh ? '#f0b8ff' : '#f2ecff', 'left', 700);
  const bx = x0 + 54;
  hx.fillStyle = 'rgba(0,0,0,0.45)'; hx.fillRect(bx, y - 1.5, bw, 3);
  if (frac > 0.01) { const fw = bw * clamp(frac, 0, 1); hx.fillStyle = sh ? '#d27bff' : '#f0c86e'; hx.fillRect(bx, y - 1.5, fw, 3); hx.fillStyle = '#fff8dc'; hx.fillRect(bx + fw - 1.5, y - 2.5, 2, 5); }
}
const MAGEP99 = { last: -1, mt: -1, label: '', kind: 'mage', t: -9, dur: 2.8, done: new Set(), miles: [75, 50, 25, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1] };
function drawMagePulse() {   /* pulses remaining-mage milestones only: match start ("The storm begins"), 75, 50, 25, and 10 down to 1 */
  const left = magesLeft97();
  if (MAGEP99.last < 0 || left > MAGEP99.last + 2 || G.mt < MAGEP99.mt - 0.1) {
    MAGEP99.last = left; MAGEP99.mt = G.mt; MAGEP99.done.clear();
    MAGEP99.label = 'THE STORM BEGINS'; MAGEP99.kind = 'storm'; MAGEP99.t = G.time;
  } else if (left < MAGEP99.last) {
    const prev = MAGEP99.last; MAGEP99.last = left; MAGEP99.mt = G.mt;
    let hit = 0;
    for (const m of MAGEP99.miles) if (prev > m && left <= m && !MAGEP99.done.has(m)) hit = m;
    if (hit) {
      for (const m of MAGEP99.miles) if (m >= hit) MAGEP99.done.add(m);
      MAGEP99.label = hit === 1 ? 'LAST MAGE' : hit === 75 ? '75 MAGES LEFT' : `${hit} MAGES LEFT`;
      MAGEP99.kind = 'mage'; MAGEP99.t = G.time;
    }
  } else MAGEP99.mt = G.mt;
  const age = G.time - MAGEP99.t;
  if (!MAGEP99.label || age < 0 || age > MAGEP99.dur || G.paused || G.state === 'dead' || G.state === 'won') return;
  const rm = G.opts && G.opts.rm, dur = MAGEP99.dur;
  const fadeIn = clamp(age / 0.18, 0, 1), fadeOut = clamp((dur - age) / 0.6, 0, 1), a = Math.min(fadeIn, fadeOut);
  const pop = rm ? 1 : 1 + 0.2 * Math.pow(1 - clamp(age / 0.28, 0, 1), 2);
  const y = $banner.children.length ? Math.max(204, HH * 0.28) : Math.max(114, HH * 0.16);
  hx.save(); hx.globalAlpha = a; hx.translate(HW / 2, y); hx.scale(pop, pop);
  const isStorm = MAGEP99.kind === 'storm', col = isStorm ? '#e8d0ff' : '#ffe08a', sz = 28, tw0 = tw(MAGEP99.label, sz, 800);
  if (isStorm) icoStorm79(-tw0 / 2 - 16, 1, true, col); else icoMage79(-tw0 / 2 - 14, 1, col);
  txt(MAGEP99.label, 6, 1, sz, col, 'center', 800);
  hx.restore();
}
/* the panel's little pictures */
function icoMage79(x, y, col) {   /* a wizard: a pointed hat over a head */
  hx.fillStyle = col; hx.beginPath(); hx.moveTo(x - 7, y - 1); hx.lineTo(x + 7, y - 1); hx.lineTo(x + 1, y - 13); hx.closePath(); hx.fill();
  hx.beginPath(); hx.arc(x, y + 4, 4.2, 0, TAU); hx.fill();
}
function icoElim79(x, y, col) {   /* two crossed swords */
  hx.strokeStyle = col; hx.lineWidth = 2.4; hx.lineCap = 'round';
  hx.beginPath(); hx.moveTo(x - 7, y - 8); hx.lineTo(x + 7, y + 6); hx.moveTo(x + 7, y - 8); hx.lineTo(x - 7, y + 6); hx.stroke();
  hx.lineWidth = 2; hx.beginPath(); hx.moveTo(x + 2, y + 5); hx.lineTo(x + 6, y + 1); hx.moveTo(x - 2, y + 5); hx.lineTo(x - 6, y + 1); hx.stroke(); hx.lineCap = 'butt';
}
function icoStorm79(x, y, bolt, col) {   /* the storm: a ring closing in, or a bolt while it surges */
  hx.fillStyle = col; hx.strokeStyle = col;
  if (bolt) { hx.beginPath(); hx.moveTo(x + 2, y - 8); hx.lineTo(x - 4, y + 1); hx.lineTo(x, y + 1); hx.lineTo(x - 2, y + 8); hx.lineTo(x + 5, y - 2); hx.lineTo(x + 1, y - 2); hx.closePath(); hx.fill(); return; }
  hx.lineWidth = 1.8; hx.beginPath(); hx.arc(x, y, 6.5, 0, TAU); hx.stroke(); hx.beginPath(); hx.arc(x, y, 2.5, 0, TAU); hx.fill();
}
const NOISE97 = [];
function pushNoise97(x, z, amp, src) {
  if (!inGame() || !G.player) return;
  const f = focusMage(); if (!f || src === f) return;
  const d = hyp(x - f.pos.x, z - f.pos.z); if (d > 280) return;
  const k = clamp(amp * (1 - d / 295), 0.08, 2.0), t = G.time;
  for (const n of NOISE97) if (t - n.t < 0.35 && hyp(n.x - x, n.z - z) < 16) { n.amp = Math.max(n.amp, k); n.t = t; n.x = x; n.z = z; n.dur = clamp(2.1 + n.amp * 1.1, 2.2, 4.0); return; }
  if (NOISE97.length >= 48) NOISE97.shift();
  NOISE97.push({ x, z, amp: k, t, dur: clamp(2.1 + k * 1.1, 2.2, 4.0) });
}
function drawCompass() {
  const cx = HW / 2, W = Math.min(420, HW * 0.36), y = 23, duel = inGame() && G.alive === 2 && G.player && G.player.state === 'alive';
  if (duel) {   /* Final Duel: subtle pulsing gold twin-sigil aura around the compass */
    const pa = 0.28 + 0.22 * (G.opts && G.opts.rm ? 0.5 : Math.sin(G.time * 4));
    hx.save(); hx.strokeStyle = `rgba(255,214,110,${pa.toFixed(3)})`; hx.lineWidth = 1.5;
    hx.beginPath(); hx.moveTo(cx - W / 2 - 14, 24); hx.lineTo(cx - W / 2 - 4, 24); hx.moveTo(cx + W / 2 + 4, 24); hx.lineTo(cx + W / 2 + 14, 24); hx.stroke();
    hx.fillStyle = `rgba(255,226,140,${(pa + 0.28).toFixed(3)})`; dia13(cx - W / 2 - 16, 24, 3.6); dia13(cx + W / 2 + 16, 24, 3.6); hx.restore();
  }
  for (const [y0, h, a] of [[10, 27, 0.56], [37, 1, 0.75]]) { const g = grad99(`cp|${cx}|${W}|${y0}`, () => { const lg = hx.createLinearGradient(cx - W / 2, 0, cx + W / 2, 0), c = y0 > 10 ? '240,200,110' : '6,7,16'; lg.addColorStop(0, `rgba(${c},0)`); lg.addColorStop(0.2, `rgba(${c},${a})`); lg.addColorStop(0.8, `rgba(${c},${a})`); lg.addColorStop(1, `rgba(${c},0)`); return lg; }); hx.fillStyle = g; hx.fillRect(cx - W / 2, y0, W, h); }   /* (a shaded band over a gold line: v2.13) */
  const bearing = Math.atan2(cam.fx, -cam.fz), span = 1.25, X = d => cx + d / span * (W / 2);
  const f = focusMage(), S = G.storm;
  /* prune expired combat-noise pings */
  if (NOISE97.length) {
    const now = G.time;
    for (let i = NOISE97.length - 1; i >= 0; i--) if (now - NOISE97[i].t > NOISE97[i].dur) NOISE97.splice(i, 1);
  }
  hx.save(); rr(cx - W / 2, 10, W, 27, 4); hx.clip();
  /* acoustic fighting-noise ripple bars binned across bearing (no landmark or boss markers) */
  if (f && NOISE97.length) {
    const NB = COMPASS_BINS99.length, bins = COMPASS_BINS99, bw = W / NB, now = G.time; bins.fill(0);
    let edgeL = 0, edgeR = 0;
    for (const n of NOISE97) {
      const age = clamp((now - n.t) / n.dur, 0, 1), decay = (1 - age) * (1 - age);
      const pulse = 0.76 + 0.24 * Math.sin((now - n.t) * (10 + n.amp * 7) + n.x * 0.13);
      const d = angWrap(Math.atan2(n.x - f.pos.x, -(n.z - f.pos.z)) - bearing);
      const str = n.amp * decay * pulse;
      if (d < -span * 0.88) edgeL = Math.max(edgeL, str);
      else if (d > span * 0.88) edgeR = Math.max(edgeR, str);
      if (Math.abs(d) > span + 0.26) continue;
      for (let i = 0; i < NB; i++) {
        const bd = -span + (i + 0.5) / NB * span * 2, df = Math.abs(d - bd);
        if (df > 0.34) continue;
        bins[i] += str * Math.exp(-df * df / 0.018);
      }
    }
    for (let i = 0; i < NB; i++) {
      const v = clamp(bins[i], 0, 1.35); if (v < 0.03) continue;
      const t = clamp(v / 1.15, 0, 1), bh = Math.max(2, Math.min(22, 3 + t * 19));
      const bx = cx - W / 2 + i * bw + 1, col = t > 0.68 ? [255, 118, 62] : t > 0.36 ? [255, 174, 72] : [255, 212, 128];
      hx.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${0.28 + t * 0.64})`;
      hx.fillRect(bx, 36 - bh, Math.max(2, bw - 2), bh);
      if (t > 0.52) { hx.fillStyle = `rgba(255,244,210,${(t - 0.5) * 0.95})`; hx.fillRect(bx, 36 - bh, Math.max(2, bw - 2), 2); }
    }
    /* off-angle sound flare hints when nearest fighting is behind or to the side */
    for (const [val, dir] of [[edgeL, -1], [edgeR, 1]]) {
      if (val < 0.14) continue;
      const a = clamp(val * 0.85, 0.18, 0.92), ex = cx + dir * (W / 2 - 4);
      const gg = grad99(`cf|${ex}|${dir}`, () => { const lg = hx.createLinearGradient(ex, 0, ex - dir * 32, 0); lg.addColorStop(0, 'rgba(255,112,56,1)'); lg.addColorStop(1, 'rgba(255,160,70,0)'); return lg; });
      hx.save(); hx.globalAlpha = a; hx.fillStyle = gg; hx.fillRect(dir < 0 ? ex - 4 : ex - 28, 10, 32, 27); hx.restore();
    }
  }
  hx.strokeStyle = 'rgba(255,255,255,0.28)'; hx.lineWidth = 1;
  for (let i = 0; i < 24; i++) { const d = angWrap(i / 24 * TAU - bearing); if (Math.abs(d) > span) continue; hx.beginPath(); hx.moveTo(X(d), 32); hx.lineTo(X(d), 36); hx.stroke(); }
  for (const [l, a] of [['N', 0], ['NE', 0.785], ['E', 1.571], ['SE', 2.356], ['S', 3.1416], ['SW', -2.356], ['W', -1.571], ['NW', -0.785]]) { const d = angWrap(a - bearing); if (Math.abs(d) < span) txt(l, X(d), y - 2, l.length === 1 ? 13 : 10, l === 'N' ? '#ffcf6b' : 'rgba(255,255,255,0.9)', 'center', 800); }
  if (f && S && outsideZone(f)) { const d = angWrap(Math.atan2(S.cur.x - f.pos.x, -(S.cur.z - f.pos.z)) - bearing); const px = X(clamp(d, -span * 0.95, span * 0.95)); hx.strokeStyle = '#d898ff'; hx.lineWidth = 2; hx.beginPath(); hx.moveTo(px - 4, 15); hx.lineTo(px, 11); hx.lineTo(px + 4, 15); hx.stroke(); }
  hx.restore();
  hx.fillStyle = '#f0c86e'; dia13(cx, 39, 4);
}
function ensureMapStatic99() {   /* bake static roads & buildings once per realm so minimap/Scrying Glass don't redraw thousands of shapes every frame */
  if (!WORLD.map) return null;
  const sz = (typeof VISUAL_PROFILE !== 'undefined' && VISUAL_PROFILE.mapSz) || 1024;
  if (WORLD.mapStatic99 && WORLD.mapStaticSrc99 === WORLD.map && WORLD.mapStaticSz99 === sz && !WORLD.mapStaticDirty99) return WORLD.mapStatic99;
  const c = WORLD.mapStatic99 || document.createElement('canvas'), H = WORLD.HALF, sc = sz / (2 * H);
  if (c.width !== sz || c.height !== sz) { c.width = sz; c.height = sz; }
  const g = c.getContext('2d'); if (!g) return null;
  g.clearRect(0, 0, sz, sz);
  g.save(); g.scale(sc, sc); g.translate(H, H);
  for (const q of ROADPTS48) {   /* crisp three-tier realm road network: imperial highways, spur trails & broken ruin roads */
    const x = q[0], z = q[1], tier = q[2] || 1;
    if (tier === 1) { g.fillStyle = 'rgba(232,208,162,0.88)'; g.fillRect(x - 2.1, z - 2.1, 4.2, 4.2); }
    else if (tier === 3) { g.fillStyle = 'rgba(156,144,132,0.62)'; g.fillRect(x - 1.5, z - 1.5, 3.0, 3.0); }
    else { g.fillStyle = 'rgba(196,178,140,0.68)'; g.fillRect(x - 1.3, z - 1.3, 2.6, 2.6); }
  }
  g.lineWidth = Math.max(0.8, 0.9 / sc); g.strokeStyle = 'rgba(28,20,34,0.85)';
  for (const U of WORLD.blds) {
    g.save(); g.translate(U.o.x, U.o.z); g.rotate(-U.o.a);
    for (const P of U.solids) {
      const B = P.b || P.g; g.fillStyle = P.g ? '#b8714f' : '#d8ccb2';
      if (B) { g.fillRect(B[0], B[4], B[1] - B[0], B[5] - B[4]); g.strokeRect(B[0], B[4], B[1] - B[0], B[5] - B[4]); }
      else { g.beginPath(); g.arc(0, 0, (P.c || P.k)[0], 0, TAU); g.fill(); g.stroke(); }
    }
    g.restore();
  }
  g.restore();
  WORLD.mapStatic99 = c; WORLD.mapStaticSrc99 = WORLD.map; WORLD.mapStaticSz99 = sz; WORLD.mapStaticDirty99 = false;
  return c;
}
function drawMapLayer(sc, showNames, view) {
  const S = G.storm, far = mapFar83(view), H = WORLD.HALF;   /* (the minimap draws only what lies in its square) */
  const st = ensureMapStatic99();
  if (st) {
    hx.drawImage(st, -H, -H, H * 2, H * 2);
  } else {
    for (const q of ROADPTS48) {
      const x = q[0], z = q[1], tier = q[2] || 1; if (far(x, z, 4)) continue;
      if (tier === 1) { hx.fillStyle = 'rgba(232,208,162,0.88)'; hx.fillRect(x - 2.1, z - 2.1, 4.2, 4.2); }
      else if (tier === 3) { hx.fillStyle = 'rgba(156,144,132,0.62)'; hx.fillRect(x - 1.5, z - 1.5, 3.0, 3.0); }
      else { hx.fillStyle = 'rgba(196,178,140,0.68)'; hx.fillRect(x - 1.3, z - 1.3, 2.6, 2.6); }
    }
    hx.lineWidth = 0.9 / sc; hx.strokeStyle = 'rgba(28,20,34,0.85)';
    for (const U of WORLD.blds) {
      if (far(U.o.x, U.o.z, U.r)) continue;
      hx.save(); hx.translate(U.o.x, U.o.z); hx.rotate(-U.o.a);
      for (const P of U.solids) {
        const B = P.b || P.g; hx.fillStyle = P.g ? '#b8714f' : '#d8ccb2';
        if (B) { hx.fillRect(B[0], B[4], B[1] - B[0], B[5] - B[4]); hx.strokeRect(B[0], B[4], B[1] - B[0], B[5] - B[4]); }
        else { hx.beginPath(); hx.arc(0, 0, (P.c || P.k)[0], 0, TAU); hx.fill(); hx.stroke(); }
      }
      hx.restore();
    }
  }
  for (const s of WORLD.springs) { if (far(s.x, s.z, 3 / sc)) continue; hx.fillStyle = s.kind === 'life' ? 'rgba(110,255,140,0.95)' : 'rgba(110,200,255,0.95)'; hx.beginPath(); hx.arc(s.x, s.z, 2.6 / sc, 0, TAU); hx.fill(); }
  hx.lineWidth = 2 / sc; hx.strokeStyle = 'rgba(210,140,255,0.95)';
  hx.beginPath(); hx.arc(S.cur.x, S.cur.z, Math.max(0.1, S.cur.r), 0, TAU); hx.stroke();
  if (S.shown) {   /* the storm's heart, for the first minute only (v2.14: the next circle is never shown) */
    const A = S.heart; hx.beginPath(); hx.arc(A.x, A.z, Math.max(0.1, A.r), 0, TAU); hx.fillStyle = 'rgba(236,220,255,0.25)'; hx.fill(); hx.strokeStyle = '#fff'; hx.lineWidth = 2.6 / sc; hx.stroke();
    hx.beginPath(); hx.arc(A.x, A.z, A.r + 6 / sc, 0, TAU); hx.strokeStyle = 'rgba(214,170,255,0.6)'; hx.lineWidth = 1.2 / sc; hx.stroke();
    if (showNames) { hx.save(); hx.translate(A.x, A.z - A.r - 14 / sc); hx.scale(1 / sc, 1 / sc); txt('THE STORM ENDS HERE', 0, 0, 11, '#f4ecff', 'center', 800); hx.restore(); }
  }
  drawMonMap(sc);
  for (const u of WORLD.ups) { if (far(u.x, u.z, 6 / sc)) continue; hx.fillStyle = '#7ff0ff'; hx.beginPath(); hx.moveTo(u.x, u.z - 5 / sc); hx.lineTo(u.x + 4 / sc, u.z + 3 / sc); hx.lineTo(u.x - 4 / sc, u.z + 3 / sc); hx.closePath(); hx.fill(); }
  if (showNames) {   /* de-overlapped realm labels: reserve storm banner rect first so POIs steer clear of it */
    const prio = q => q.kind === 'castle' ? 4 : q.kind === 'ruincity99' || q.kind === 'spire' || q.kind === 'peak' ? 3 : q.kind === 'town' || q.kind === 'market39' || q.kind === 'harbor' ? 2 : q.kind === 'vault16' || q.kind === 'cave47' || q.kind === 'camp16' ? 1 : 0;
    const colOf = q => q.kind === 'vault16' ? '#ffe08a' : q.kind === 'cave47' ? '#e5b8ff' : q.kind === 'ruincity99' ? '#ffd0a6' : q.kind === 'peak' ? '#b8f0ff' : '#f2ead8';
    const put = [];
    if (S.shown) {
      setFont(11, 800);
      const sw = (hx.measureText('THE STORM ENDS HERE').width + 12) / sc, sh = 18 / sc, sy = S.heart.z - S.heart.r - 14 / sc;
      put.push([S.heart.x - sw / 2, sy - sh / 2, S.heart.x + sw / 2, sy + sh / 2]);
    }
    setFont(11, 800);
    for (const q of WORLD.pois.slice().sort((a, b) => prio(b) - prio(a) || b.r - a.r)) {
      const fz = prio(q) >= 2 ? 11.5 : 9.8; setFont(fz, prio(q) >= 2 ? 800 : 700);
      const pw = hx.measureText(q.name).width + 8, w = pw / sc, h = (fz + 5) / sc;
      const offs = [q.r * 0.55 + 10 / sc, -(q.r * 0.55 + 10 / sc), 0, q.r * 0.8 + 20 / sc, -(q.r * 0.8 + 20 / sc)];
      let placed = null;
      for (const oy of offs) {
        const y = q.z + oy, x0 = q.x - w / 2, y0 = y - h / 2;
        if (!put.some(B => x0 < B[2] + 2 / sc && x0 + w + 2 / sc > B[0] && y0 < B[3] + 1 / sc && y0 + h + 1 / sc > B[1])) { placed = [x0, y0, x0 + w, y0 + h, y]; break; }
      }
      if (!placed) continue;
      put.push(placed);
      hx.save(); hx.translate(q.x, placed[4]); hx.scale(1 / sc, 1 / sc);
      hx.fillStyle = 'rgba(10,8,20,0.62)'; rr(-pw / 2, -(fz + 3) / 2, pw, fz + 3, 4); hx.fill();
      txt(q.name, 0, 0.5, fz, colOf(q), 'center', prio(q) >= 2 ? 800 : 700); hx.restore();
    }
  }
  bridgeMap82(sc);
  for (const p of WORLD.pois) {
    const C = p.cave47; if (!C || far(C.x, C.z, 8 / sc)) continue;
    hx.save(); hx.translate(C.x, C.z); hx.scale(1 / sc, 1 / sc); hx.fillStyle = '#3a2d24'; hx.strokeStyle = '#e8d2b0'; hx.lineWidth = 1.4;
    hx.beginPath(); hx.moveTo(-6, 4); hx.lineTo(-6, -1); hx.arc(0, -1, 6, Math.PI, 0); hx.lineTo(6, 4); hx.closePath(); hx.fill(); hx.stroke();
    hx.fillStyle = '#0c0806'; hx.beginPath(); hx.moveTo(-2.4, 4); hx.lineTo(-2.4, 0.5); hx.arc(0, 0.5, 2.4, Math.PI, 0); hx.lineTo(2.4, 4); hx.closePath(); hx.fill(); hx.restore();
  }
  mapSuns77(sc);   /* a lit foe's sun on the maps (Light) */
}
function drawArrow(x, z, ang, sc, col) {
  hx.save(); hx.translate(x, z); hx.rotate(ang); hx.scale(1 / sc, 1 / sc);
  hx.fillStyle = col; hx.strokeStyle = '#000'; hx.lineWidth = 1.5;
  hx.beginPath(); hx.moveTo(0, -9); hx.lineTo(6.5, 7); hx.lineTo(0, 3.5); hx.lineTo(-6.5, 7); hx.closePath(); hx.fill(); hx.stroke(); hx.restore();
}
function drawMinimap(x0, y0, S) {
  const range = 210, f = focusMage().pos, sc = S / range, St = G.storm;
  const R = S / 2, cx = x0 + R, cy = y0 + R;
  hx.save();
  hx.beginPath(); hx.arc(cx, cy, R, 0, TAU); hx.fillStyle = '#123a52'; hx.fill(); hx.clip();   /* (round since v2.13) */
  hx.translate(cx, cy); hx.scale(sc, sc); hx.translate(-f.x, -f.z);
  hx.drawImage(WORLD.map, -WORLD.HALF, -WORLD.HALF, WORLD.HALF * 2, WORLD.HALF * 2);
  hx.beginPath(); hx.rect(f.x - range, f.z - range, range * 2, range * 2); hx.arc(St.cur.x, St.cur.z, Math.max(0.1, St.cur.r), 0, TAU); hx.fillStyle = 'rgba(120,35,190,0.45)'; hx.fill('evenodd');
  drawMapLayer(sc, false, { x: f.x, z: f.z, r: range * 1.05 });
  seerMap25(focusMage(), sc);   /* a Seer's hat: rivals near you (0395) */
  drawArrow(f.x, f.z, Math.atan2(cam.fx, -cam.fz), sc, '#ffe08a');
  hx.restore();
  ring13(cx, cy, R);
  hx.fillStyle = 'rgba(6,7,16,0.9)'; hx.beginPath(); hx.arc(cx, cy - R - 3, 8, 0, TAU); hx.fill(); txt('N', cx, cy - R - 2.5, 10, '#ffcf6b', 'center', 700, false);
}
/* a round map's edge: a dark band, a gold hairline outside it, the four ticks */
function ring13(cx, cy, R) {
  hx.lineWidth = 3; hx.strokeStyle = 'rgba(6,7,16,0.75)'; hx.beginPath(); hx.arc(cx, cy, R + 1.5, 0, TAU); hx.stroke();
  hx.lineWidth = 1; hx.strokeStyle = 'rgba(240,200,110,0.75)'; hx.beginPath(); hx.arc(cx, cy, R + 3.5, 0, TAU); hx.stroke(); ticks13(cx, cy, R + 3.5);
}
function drawBigMap() {
  const S = Math.min(HW, HH) * 0.82, x0 = (HW - S) / 2, y0 = (HH - S) / 2 + 8, cx = x0 + S / 2, cy = y0 + S / 2, R = S / 2, H = WORLD.HALF, sc = S / (2 * H), St = G.storm;
  hx.fillStyle = 'rgba(3,4,12,0.82)'; hx.fillRect(0, 0, HW, HH);
  /* Scrying Glass outer astral rings & degree ticks */
  hx.save(); hx.strokeStyle = 'rgba(186,162,255,0.22)'; hx.lineWidth = 1; hx.setLineDash([4, 8]);
  hx.beginPath(); hx.arc(cx, cy, R + 16, 0, TAU); hx.stroke(); hx.setLineDash([]);
  hx.strokeStyle = 'rgba(240,200,110,0.4)'; hx.lineWidth = 1.2; hx.beginPath();
  for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, len = i % 6 === 0 ? 11 : i % 3 === 0 ? 7 : 4; hx.moveTo(cx + Math.cos(a) * (R + 4), cy + Math.sin(a) * (R + 4)); hx.lineTo(cx + Math.cos(a) * (R + 4 + len), cy + Math.sin(a) * (R + 4 + len)); }
  hx.stroke(); hx.restore();
  hx.save(); hx.beginPath(); hx.arc(cx, cy, R, 0, TAU); hx.fillStyle = '#0d2a40'; hx.fill(); hx.clip();   /* (round since v2.13: the island in its sea) */
  hx.translate(x0, y0); hx.scale(sc, sc); hx.translate(H, H);
  hx.drawImage(WORLD.map, -H, -H, 2 * H, 2 * H);
  hx.beginPath(); hx.rect(-H, -H, 2 * H, 2 * H); hx.arc(St.cur.x, St.cur.z, Math.max(0.1, St.cur.r), 0, TAU); hx.fillStyle = 'rgba(120,35,190,0.4)'; hx.fill('evenodd');
  drawMapLayer(sc, true);
  const f = focusMage();
  if (f) drawArrow(f.pos.x, f.pos.z, Math.atan2(cam.fx, -cam.fz), sc, '#ffe08a');
  hx.restore();
  ring13(cx, cy, R);
  txt('SCRYING GLASS', HW / 2, y0 - 24, 15, '#ffe3a3', 'center', 700);
  const left = magesLeft97();
  txt(left === 1 ? 'last mage stands' : `${left} mages remain`, HW / 2, y0 + S + 34, 12, '#e6d8ff', 'center', 700);
}
function drawCrosshair() {
  const cx = HW / 2, cy = HH / 2, col = G.aimEnemy ? '#ff6464' : 'rgba(255,255,255,0.95)', gap = G.hitT > 0 ? 7 : 6;
  const mft = typeof MANAF78 !== 'undefined' ? uiNow78() - MANAF78.t : -1;
  if (mft >= 0 && mft < 0.42) {   /* brief violet dry-mana pulse ring on empty-mana cast attempt */
    const ma = 1 - mft / 0.42;
    hx.save(); hx.strokeStyle = `rgba(176,122,255,${(ma * 0.85).toFixed(3)})`; hx.lineWidth = 2;
    hx.beginPath(); hx.arc(cx, cy, 15 + (1 - ma) * 5, 0, TAU); hx.stroke(); hx.restore();
  }
  hx.strokeStyle = 'rgba(0,0,0,0.55)'; hx.lineWidth = 3.6; hx.beginPath();
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { hx.moveTo(cx + dx * gap, cy + dy * gap); hx.lineTo(cx + dx * (gap + 6), cy + dy * (gap + 6)); }
  hx.stroke();
  hx.strokeStyle = col; hx.lineWidth = 1.8; hx.beginPath();
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { hx.moveTo(cx + dx * gap, cy + dy * gap); hx.lineTo(cx + dx * (gap + 6), cy + dy * (gap + 6)); }
  hx.stroke();
  hx.fillStyle = G.breakT > 0 ? '#9be8ff' : col; dia13(cx, cy, G.breakT > 0 ? 2.6 : 1.7);
  if (G.hitT > 0) {
    const a = clamp(G.hitT / 0.14, 0, 1);
    hx.strokeStyle = G.hitShield ? `rgba(140,225,255,${a})` : `rgba(255,234,160,${a})`; hx.lineWidth = 2.4; hx.beginPath();
    for (const [dx, dy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { hx.moveTo(cx + dx * 6.5, cy + dy * 6.5); hx.lineTo(cx + dx * 13.5, cy + dy * 13.5); }
    hx.stroke();
  }
}
function drawNameplates() {
  for (const m of G.mages) {
    if (m.isMon) { if (m.state === 'alive' && (m.tree99 || !ally(m, G.player)) && !m.noPlate76) drawMonPlate(m); continue; } /* no plates over your own wraiths, nor over anyone's undead (Treants show their green HP bar) */
    if (m.isPlayer || m.state !== 'alive') continue;
    const shown = (G.shownT[m.id] || 0) > 0, maxD = shown ? 95 : 40;
    if (m.dist > maxD || (!shown && !G.los[m.id])) continue;
    if (!toScreen(m.pos.x, m.pos.y + 2.75, m.pos.z)) continue;
    const w = 66, x = SCR.x - w / 2, y = SCR.y;
    hx.globalAlpha = clamp((maxD - m.dist) / 8, 0, 1);
    txt(m.name, SCR.x, y - 13, 12, '#fff', 'center', 700);
    rr(x, y - 2, w, 6, 3); hx.fillStyle = 'rgba(0,0,0,0.55)'; hx.fill();
    const hf = clamp(m.hp / m.maxHp, 0, 1); if (hf > 0.02) { rr(x, y - 2, w * hf, 6, 3); hx.fillStyle = m.hp < 0.3 * m.maxHp ? '#ff5b5b' : '#ffa94d'; hx.fill(); }
    if (m.shieldMax > 0) { rr(x, y - 7, w * m.shieldMax / SHIELD_CAP, 3.5, 1.75); hx.fillStyle = 'rgba(0,0,0,0.5)'; hx.fill(); if (m.shield > 0.5) { rr(x, y - 7, w * m.shield / SHIELD_CAP, 3.5, 1.75); hx.fillStyle = '#8fe3ff'; hx.fill(); } }
    hx.globalAlpha = 1;
  }
  litMarks77();   /* a lit foe's gold mark, seen through walls (Light) */
}
function drawDmgNums(dt) {
  for (const d of G.dnums) {
    d.t += dt; const life = d.rx ? 1.3 : 0.9, a = 1 - d.t / life; if (a <= 0) continue;
    if (!toScreen(d.x, d.y + d.t * (d.rx ? 0.8 : 1.6), d.z)) continue;
    hx.globalAlpha = a; txt(String(d.v), SCR.x, SCR.y, d.rx ? 19 : 15 + Math.min(10, d.v / 5), d.col, 'center', 900); /* rx: a reaction's name */
  }
  hx.globalAlpha = 1; keep97(G.dnums, d => d.t < (d.rx ? 1.3 : 0.9));
}
/* near death: the screen's corners pulse red — see-through, and fast enough to notice (k: 1 at 40% health, 0 at none) */
function nearDeath(k) {
  const pulse = G.opts && G.opts.rm ? 0.72 : (0.6 + 0.4 * Math.sin(G.time * 13));
  const a = (0.3 + 0.2 * (1 - k)) * pulse * hudFlashK99(), R = Math.min(HW, HH) * 0.6;
  if (a < 0.005) return;
  hx.save(); hx.globalAlpha = clamp(a, 0, 1);
  for (const [x, y] of [[0, 0], [HW, 0], [0, HH], [HW, HH]]) {
    const g = grad99(`nd|${x}|${y}|${R}`, () => { const rg = hx.createRadialGradient(x, y, 0, x, y, R); rg.addColorStop(0, 'rgba(230,20,40,1)'); rg.addColorStop(1, 'rgba(230,20,40,0)'); return rg; });
    hx.fillStyle = g; hx.fillRect(x ? x - R : 0, y ? y - R : 0, R, R);
  }
  hx.restore();
}
/* Left-of-player semicircle Health, Mana, and Stamina bars — pure smooth rounded-cap arcs, hidden when full */
const MANA2 = { p: null, hpA: 0, hpT: -9, hpV: 1, hpD: 1, hpL: 1, hpW: 0, mA: 0, mT: -9, mV: 1, mD: 1, mL: 1, mW: 0, mRate: 0, mFlow: 0, mFlash: 0, sA: 0, sT: -9, sV: 1, sD: 1, sL: 1, sW: 0, sRate: 0, sFlow: 0 };
function manaBar(p, dt) {
  const S = MANA2, t = G.time, safeDt = Math.max(0.001, Math.min(0.1, dt || 0.016));
  const hf = clamp(p.hp / Math.max(1, p.maxHp), 0, 1);
  const mf = p.mana >= p.maxMana - 0.01 ? 1 : clamp(p.mana / Math.max(1, p.maxMana), 0, 1);
  const maxSt = p.maxStam || STAM.max, sf = p.stamina === undefined ? 1 : (p.stamina >= maxSt - 0.01 ? 1 : clamp(p.stamina / maxSt, 0, 1));
  const ft = uiNow78() - MANAF78.t, short = ft >= 0 && ft < 0.45;
  if (S.p !== p) { S.p = p; S.hpV = S.hpD = S.hpL = hf; S.mV = S.mD = S.mL = mf; S.sV = S.sD = S.sL = sf; S.hpW = S.mW = S.sW = 0; S.hpT = S.mT = S.sT = -9; S.mRate = S.sRate = 0; S.mFlow = S.sFlow = 0; S.mFlash = 0; S.hpA = S.mA = S.sA = 0; }
  const ease = (cur, tgt, sp) => cur + (tgt - cur) * (1 - Math.exp(-sp * safeDt));
  const mRaw = (mf - S.mV) / safeDt, sRaw = (sf - S.sV) / safeDt;
  S.mRate += (mRaw - S.mRate) * (1 - Math.exp(-9 * safeDt));
  S.sRate += (sRaw - S.sRate) * (1 - Math.exp(-9 * safeDt));
  if (Math.abs(hf - S.hpV) > 0.0005) { if (hf < S.hpV - 0.015) S.hpW = 0.2; S.hpV = hf; S.hpT = t; }
  if (Math.abs(mf - S.mV) > 0.0005) { if (mf < S.mV - 0.025) { S.mW = 0.16; S.mFlash = Math.min(1, S.mFlash + (S.mV - mf) * 5.5); } S.mV = mf; S.mT = t; }
  if (Math.abs(sf - S.sV) > 0.0005) { if (sf < S.sV - 0.04) S.sW = 0.16; S.sV = sf; S.sT = t; }
  S.hpD = ease(S.hpD, hf, hf < S.hpD ? 18 : 11);
  S.mD = ease(S.mD, mf, mf < S.mD ? 16 : 12);
  S.sD = ease(S.sD, sf, sf < S.sD ? 20 : 12);
  if (hf >= S.hpL) { S.hpL = ease(S.hpL, hf, 14); S.hpW = 0; } else if (S.hpW > 0) S.hpW -= safeDt; else S.hpL = ease(S.hpL, hf, 5.5);
  if (mf >= S.mL) { S.mL = ease(S.mL, mf, 14); S.mW = 0; } else if (S.mW > 0) S.mW -= safeDt; else S.mL = ease(S.mL, mf, 6.2);
  if (sf >= S.sL) { S.sL = ease(S.sL, sf, 14); S.sW = 0; } else if (S.sW > 0) S.sW -= safeDt; else S.sL = ease(S.sL, sf, 6.5);
  S.mFlash = Math.max(0, S.mFlash - safeDt * 3.2);
  const mAbs = Math.min(1.6, Math.abs(S.mRate)), sAbs = Math.min(1.6, Math.abs(S.sRate));
  if (Math.abs(S.mRate) > 0.015) S.mFlow = (S.mFlow + (S.mRate > 0 ? 1 : -1) * (0.7 + mAbs * 2.5) * safeDt) % 1;
  if (Math.abs(S.sRate) > 0.015) S.sFlow = (S.sFlow + (S.sRate > 0 ? 1 : -1) * (0.7 + sAbs * 2.2) * safeDt) % 1;
  /* auto-hide each bar once full (after a brief 0.75 s settle) */
  const unlockGlow = p.stamUnlockT > -1 && t - p.stamUnlockT < 0.38 ? 1 - (t - p.stamUnlockT) / 0.38 : 0;
  const hpWant = hf < 0.999 || S.hpD < 0.997 || S.hpL < 0.997 || t - S.hpT < 0.75 ? 1 : 0;
  const mWant = mf < 0.999 || S.mD < 0.997 || S.mL < 0.997 || short || t - S.mT < 0.75 ? 1 : 0;
  const sWant = sf < 0.999 || S.sD < 0.997 || S.sL < 0.997 || p.stamLock || unlockGlow > 0 || t - S.sT < 0.75 ? 1 : 0;
  S.hpA = ease(S.hpA, hpWant, 10);
  S.mA = ease(S.mA, mWant, 10);
  S.sA = ease(S.sA, sWant, 10);
  if (S.hpA < 0.02 && S.mA < 0.02 && S.sA < 0.02) return;
  /* follow player screen position, curving cleanly along the player's LEFT side */
  let cx = HW / 2, cy = HH / 2, dx = 46;
  if (cam.curDist > 0.55 && toScreen(p.pos.x + CR[0] * 0.55, p.pos.y + 1.05 + CR[1] * 0.55, p.pos.z + CR[2] * 0.55)) {
    const rx = SCR.x;
    if (toScreen(p.pos.x, p.pos.y + 1.05, p.pos.z)) { dx = clamp(rx - SCR.x, 26, 86); cx = SCR.x - clamp(dx * 0.22, 8, 16); cy = SCR.y; }
  }
  const rBase = clamp(dx * 1.22, 54, 92), a0 = Math.PI * 0.69, a1 = Math.PI * 1.31, span = a1 - a0;
  const arcBar = (alpha, R, w, val, lag, colA, colB, lagCol, flow, rate, glow) => {
    if (alpha < 0.02) return;
    hx.globalAlpha = alpha;
    hx.lineCap = 'round';
    /* pure flat translucent track — zero outer border lines, zero tick marks */
    hx.beginPath(); hx.arc(cx, cy, R, a0, a1, false);
    hx.lineWidth = w; hx.strokeStyle = 'rgba(8,6,20,0.44)'; hx.stroke();
    /* trailing ghost deduction bar */
    if (lag > val + 0.004) {
      const aL = a0 + span * clamp(lag, 0, 1);
      hx.beginPath(); hx.arc(cx, cy, R, a0, aL, false);
      hx.lineWidth = w; hx.strokeStyle = lagCol; hx.stroke();
    }
    /* smooth main filled arc */
    if (val > 0.006) {
      const aV = a0 + span * clamp(val, 0, 1);
      const g = grad99(`mb|${cx | 0}|${cy | 0}|${R}|${colA}|${colB}`, () => { const lg = hx.createLinearGradient(cx, cy + R, cx, cy - R); lg.addColorStop(0, colA); lg.addColorStop(1, colB); return lg; });
      hx.beginPath(); hx.arc(cx, cy, R, a0, aV, false);
      hx.lineWidth = w; hx.strokeStyle = g; hx.stroke();
      /* rate-scaled traveling shimmer bead along arc showing drain vs regen speed */
      if (Math.abs(rate) > 0.025) {
        const up = rate > 0, seg = Math.min(0.2, val * 0.45);
        for (let i = 0; i < 2; i++) {
          const u = ((flow + i * 0.5) % 1 + 1) % 1 * clamp(val, 0.05, 1);
          const sa = a0 + span * u, ea = a0 + span * clamp(u - seg * (up ? 1 : -1), 0, val);
          hx.beginPath(); hx.arc(cx, cy, R, Math.min(sa, ea), Math.max(sa, ea), false);
          hx.lineWidth = w * 0.72;
          const ba = clamp(0.2 + Math.min(1, Math.abs(rate)) * 0.34, 0.2, 0.52);
          hx.strokeStyle = up ? `rgba(215,255,255,${ba.toFixed(3)})` : `rgba(255,245,255,${ba.toFixed(3)})`;
          hx.stroke();
        }
      }
      if (glow > 0.01) {
        hx.beginPath(); hx.arc(cx, cy, R, a0, aV, false);
        hx.lineWidth = w + 4 * glow; hx.strokeStyle = `rgba(255,255,255,${(0.28 * glow).toFixed(3)})`; hx.stroke();
      }
    }
  };
  hx.save();
  /* outer semicircle: Health (shown only when not full) */
  const lowHp = hf < 0.35 ? 0.5 + 0.5 * Math.sin(t * 10) : 0;
  if (S.hpA >= 0.02 && p.shieldMax > 0 && p.shield > 0.5) {
    const shF = clamp(p.shield / p.shieldMax, 0, 1);
    hx.globalAlpha = S.hpA; hx.lineCap = 'round';
    hx.beginPath(); hx.arc(cx, cy, rBase + 31, a0, a0 + span * shF, false);
    hx.lineWidth = 3.5; hx.strokeStyle = 'rgba(104,216,255,0.88)'; hx.stroke();
  }
  arcBar(S.hpA, rBase + 22, 7.5, S.hpD, S.hpL, '#cf2e48', '#ff6d80', 'rgba(255,222,216,0.68)', 0, 0, lowHp * 0.65);
  /* middle semicircle: Mana (shown only when not full; rate-aware drain/regen shimmer) */
  const mDr = S.mRate < -0.025, mGn = S.mRate > 0.025;
  arcBar(S.mA, rBase + 11, 6.5, S.mD, S.mL,
    mDr ? '#4c2eff' : mGn ? '#3c66ff' : '#5640ff',
    mDr ? '#c4e0ff' : mGn ? '#a8ffff' : '#7cf0ff',
    `rgba(220,242,255,${(0.55 + 0.3 * S.mFlash).toFixed(3)})`,
    S.mFlow, S.mRate, short ? (1 - ft / 0.45) : S.mFlash * 0.6);
  /* inner semicircle: Stamina (shown only when not full or locked) */
  const sColA = p.stamLock ? '#6d6250' : sf < 0.499 ? '#cc661f' : '#d48f1e';
  const sColB = p.stamLock ? '#a9997b' : sf < 0.499 ? '#ffb74d' : '#ffe37a';
  arcBar(S.sA, rBase, 5.5, S.sD, S.sL, sColA, sColB, 'rgba(255,244,195,0.62)', S.sFlow, S.sRate, unlockGlow);
  hx.restore();
}
function drawBottom(p) {
  const L = hudL78(), S = L.S, sy = L.sy, cy = L.cy;
  drawStatus78(p, L.bx - L.R, sy - 34);
  [['basic', 'l', 'attack', L.lx], ['combo', 'r', 'support', L.rx]].forEach(([slot, k, act, bx0]) => {
    const id = p.load[slot], sp = SP[id], x = bx0 + shk78(slot), cd = p.cd[slot];
    box14(hx, x, sy, S);
    if (!(slot === 'combo' && iceTile87(p, x, sy, S))) hudIcon18(id, x + S / 2, sy + S / 2, S * 0.34);   /* (Ice's passive shows its crystals) */
    if (cd > 0.005 && !(slot === 'combo' && rRing844(p, x, sy, S))) {   /* (while the right click's spell runs, its box is lit and a line drains) */
      boxCd14(x, sy, S, cd / Math.max(cd, (p.cdMx78 && p.cdMx78[slot]) || sp.cd));
      txt(cd.toFixed(2), x + S / 2, sy + S / 2, cd >= 10 ? 14 : 16, '#fff', 'center', 800);
    }
    if (p.mana < sp.cost) { rrPath9410(hx, x, sy, S, S, S * 0.09); hx.fillStyle = 'rgba(30,60,170,0.45)'; hx.fill(); }
    if (p.bookT | 0) frame9410(hx, x, sy, S, S, Math.min(4, p.bookT | 0), { col: scrollCss95(p), r: S * 0.09 });   /* (the scroll's rarity — no phases, no boosts) */
    keyCap(BIND[act], x + S / 2, sy + S + 1);
    if (slot === 'basic') treePips99(p, x, sy, S);
    if (slot === 'combo') rPips88(p, x, sy, S);   /* (Twin Gale's dashes in store) */
  });
  drawUltButton(p, L.qx + shk78('ult'), cy);
  /* the Dash (Shift): stamina-based (2 dashes at full; partial dash locks until full stamina) */
  const R = L.R, bx = L.bx + shk78('blink'), maxSt = p.maxStam || STAM.max, st = p.stamina === undefined ? maxSt : p.stamina;
  const stF = clamp(st / maxSt, 0, 1), locked = !!p.stamLock, partial = !locked && st < STAM.cost - 0.01;
  box14(hx, bx - R, cy - R, 2 * R, { line: locked ? 'rgba(170,152,122,0.5)' : partial ? 'rgba(255,172,72,0.75)' : undefined });
  hx.strokeStyle = locked ? 'rgba(180,165,138,0.5)' : partial ? '#ffc266' : '#f3dca0'; hx.lineWidth = 2.4; hx.beginPath(); hx.moveTo(bx - 8, cy - 7); hx.lineTo(bx - 1, cy); hx.lineTo(bx - 8, cy + 7); hx.moveTo(bx + 1, cy - 7); hx.lineTo(bx + 8, cy); hx.lineTo(bx + 1, cy + 7); hx.stroke();
  if (locked) { boxCd14(bx - R, cy - R, 2 * R, 1 - stF); const wt = Math.max(0, (maxSt - st) / stamRate99(p)); txt(wt.toFixed(1), bx, cy, 13, '#ffe2b0', 'center', 800); }
  keyCap(BIND.blink, bx, cy + R + 1);
}
function pinGlyph81(x, y, s, col) {   /* a map pin, its point at (x, y) — kept for the storm heart indicator */
  hx.beginPath(); hx.moveTo(x, y); hx.arc(x, y - s * 1.7, s, Math.PI * 0.82, Math.PI * 0.18); hx.closePath();
  hx.fillStyle = col || '#ffd98a'; hx.fill(); hx.strokeStyle = 'rgba(20,10,40,0.9)'; hx.lineWidth = 1.3; hx.stroke();
  hx.fillStyle = 'rgba(20,10,40,0.85)'; hx.beginPath(); hx.arc(x, y - s * 1.7, s * 0.38, 0, TAU); hx.fill();
}
function pinAt81(x0, z0, up, col) {
  if (!toScreen(x0, Math.max(terrainH(x0, z0), 0) + up, z0)) return;
  let x = clamp(SCR.x, 28, HW - 28), y = clamp(SCR.y, 64, HH - 32);
  if (x < 126 && y < 78) y = 84;   /* stay clear of top-left kills badge */
  if (x > HW - 224 && y < 224) x = HW - 228;   /* stay clear of round minimap */
  const off = x !== SCR.x || y !== SCR.y;
  hx.globalAlpha = off ? 0.72 : 1; pinGlyph81(x, y, 8, col); hx.globalAlpha = 1;
}
function drawPrompts() {
  const p = G.player, L = G.near38;
  if (G.storm && G.storm.shown && p && p.state !== 'dead') pinAt81(G.storm.heart.x, G.storm.heart.z, 14, '#eee0ff');   /* the storm's heart, its first minute (v2.14: fog hides its pillar from afar) */
  if (p && p.state === 'alive' && L && L.alive && !G.offers.length && L.kind === 'tome' && L.el !== bookOf38(p) && ESTAT88[L.el]) { drawScrolls70(); tomeCard88(L, p); return; }   /* (another element's tome: its card, 1830) */
  drawScrolls70();   /* scrolls float open on the island */
  if (p && p.state === 'alive' && L && L.alive && !G.offers.length && L.kind === 'book') { const t = L.tier || 4, same = t <= (p.bookT | 0); panel38(same ? `${TIER16[t].name} scroll · yours is as good` : `Press E — ${TIER16[t].name} scroll`, '', TIER16[t].col); return; }   /* (one short line) */
  if (p && p.state === 'alive' && L && L.alive && (L.kind === 'item' || L.kind === 'gear')) { const W = swapWords25(p, L); panel38(W[0], W[1], L.kind === 'item' ? ITEM25[L.ik].col : TIER16[L.tier].col); return; }   /* E swaps (0395) */
  if (p && p.state === 'alive' && !L && G.forge25) { panel38('Press E — mend your gear at the anvil', 'the smithy mends every piece you wear', [1, 0.62, 0.2]); return; }
  if (p && p.state === 'alive' && L && L.alive && !G.offers.length) {
    const same = L.el === bookOf38(p);
    panel38(same ? `${tomeName66(L)} · yours` : `Press E — ${tomeName66(L)}`, '', ELEM[L.el].col); return;
  }
  if (G.state === 'dead' && G.endHidden) {
    const sy = HH - 86, nm = G.spec ? G.spec.name : '…', a = `ASTRAL SIGHT · ${nm}`, b = 'SPACE: next mage · ENTER: results';
    const w = Math.max(tw(a, 16, 800), tw(b, 11.5, 600)) + 68, h = 54, sx = HW / 2 - w / 2, top = sy - h / 2;
    hx.save(); rr(sx, top, w, h, 4); hx.fillStyle = 'rgba(9,11,24,0.9)'; hx.fill(); hx.lineWidth = 1; hx.strokeStyle = 'rgba(196,172,255,0.48)'; hx.stroke();
    hx.strokeStyle = '#d4bcff'; hx.lineWidth = 1.6; hx.beginPath(); hx.moveTo(sx + 18, sy - 6); hx.quadraticCurveTo(sx + 27, sy - 13, sx + 36, sy - 6); hx.quadraticCurveTo(sx + 27, sy + 1, sx + 18, sy - 6); hx.stroke();
    hx.fillStyle = '#efe2ff'; hx.beginPath(); hx.arc(sx + 27, sy - 6, 2.4, 0, TAU); hx.fill(); hx.restore();
    txt(a, HW / 2 + 10, sy - 9, 16, '#efe6ff', 'center', 800); txt(b, HW / 2 + 10, sy + 12, 11.5, '#c4b8e6', 'center', 600);
  }   /* the updraft and glide how-tos moved to How to play */
}
//# sourceURL=game/9-ui/1220_hud-2d-overlay.js

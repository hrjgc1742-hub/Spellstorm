/* ===== 2060_v94_10_frames.js · 9 UI, Screens & Sound ===== */ 'use strict';
/* ===== One picture a spell, its step in the frame ===== */

const ICONL9410 = new Map();
/* the picture a spell id is drawn with: its own; an ultimate's part, its line's last part's */
function iconId9410(id) {
  if (!ICONL9410.size) for (const el in TREE67) { const X = TREE67[el].x || []; for (const M of X) ICONL9410.set(M.id, X[X.length - 1].id); }
  return ICONL9410.get(id) || id;
}
/* a mage's ultimate, as a picture (the Q button): its element's last part */
function ultIcon9410(m) { const T = tree67(bookOf38(m)); return T && T.x && T.x.length ? T.x[T.x.length - 1].id : null; }

/* ---------- the frame ---------- */
const FR9410 = { lw: [1.4, 2, 2.4, 2.4, 2.4], corner: 0.13, bracket: 3.2, gem: 4.4, stud: 2.7, pip: 2, pipGap: 6.5, glow: 7, chev: 2.9, chevGap: 3.9 };
function rrPath9410(c, x, y, w, h, r) {
  r = Math.max(0, Math.min(r, w / 2, h / 2)); c.beginPath(); c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
/* the frame of a spell's button over */
function frame9410(c, x, y, w, h, tier, o) {
  o = o || {}; tier = clamp(tier | 0, 0, 4);
  const F = FR9410, col = o.col || LVC78[tier], lw = F.lw[tier], cx = x + w / 2, cy = y + h / 2, R0 = Math.min(w, h) / 2, r = o.r || 10;
  const shape = (k) => { if (o.round) { c.beginPath(); c.arc(cx, cy, Math.max(1, R0 - k), 0, TAU); } else rrPath9410(c, x + k, y + k, w - 2 * k, h - 2 * k, Math.max(1, r - k)); };
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = col; c.fillStyle = col;
  if (tier === 4) { const a = c.globalAlpha; c.globalAlpha = a * 0.28; c.lineWidth = lw + 5; shape(lw / 2); c.stroke(); c.globalAlpha = a; }   /* zero-blur soft halo */
  c.lineWidth = lw; shape(lw / 2); c.stroke();   /* the line (full: with its thin glow) */
  if (tier === 4) { const a = c.globalAlpha; c.globalAlpha = a * 0.6; c.lineWidth = 1; shape(lw + 2.4); c.stroke(); c.globalAlpha = a; }   /* (full: a second line inside) */
  const ty = o.round ? cy - R0 + lw / 2 : y + lw / 2;   /* (the top of the frame: where the gem sits) */
  if (o.round) {   /* an ultimate's: studs on the ring */
    const Rs = R0 - lw / 2, A = tier >= 4 ? [-Math.PI / 2, 0, Math.PI / 2, Math.PI] : tier >= 1 ? [0, Math.PI] : [];
    for (const a of A) { c.beginPath(); c.arc(cx + Math.cos(a) * Rs, cy + Math.sin(a) * Rs, F.stud, 0, TAU); c.fill(); }
  } else if (tier >= 1) {   /* the corners set: II the two at the top, III and over all four */
    const t = F.bracket, i = t / 2, L = Math.max(4, Math.min(w, h) * F.corner) + r, k = Math.max(1, r - i);
    const brk = (ax, ay, qx, qy, bx, by) => { c.beginPath(); c.moveTo(ax, ay); c.arcTo(qx, qy, bx, by, k); c.lineTo(bx, by); c.stroke(); };
    c.lineWidth = t;
    brk(x + i + L, y + i, x + i, y + i, x + i, y + i + L);
    brk(x + w - i - L, y + i, x + w - i, y + i, x + w - i, y + i + L);
    if (tier >= 2) { brk(x + i, y + h - i - L, x + i, y + h - i, x + i + L, y + h - i); brk(x + w - i, y + h - i - L, x + w - i, y + h - i, x + w - i - L, y + h - i); }
  }
  const nb = !o.round && !o.ult ? (tier === 4 ? MX76.boostMax : clamp(o.boost | 0, 0, MX76.boostMax)) : 0;   /* (the boosts, as arrows) */
  const gem = tier >= (o.round ? 3 : 2);
  if (gem || nb) {   /* the gem at the top (v94.14, from Phase III — "the diamond on top on full phase") */
    const g = F.gem;
    if (nb) { const half = g * 0.8 + 3 + (nb - 1) * F.chevGap + F.chev + 1.5; c.fillStyle = 'rgba(14,10,34,.92)'; rrPath9410(c, cx - half, ty - g - 1, 2 * half, 2 * g + 2, g); c.fill(); c.fillStyle = col; }   /* (a dark pill under the gem and its arrows: they read over the line) */
    if (gem) {   /* (the diamond: Step III) */
    c.beginPath(); c.moveTo(cx, ty - g); c.lineTo(cx + g * 0.8, ty); c.lineTo(cx, ty + g); c.lineTo(cx - g * 0.8, ty); c.closePath();
    c.fill(); c.lineWidth = 1; c.strokeStyle = 'rgba(20,10,40,.85)'; c.stroke();
    c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.arc(cx - g * 0.18, ty - g * 0.3, g * 0.22, 0, TAU); c.fill(); c.fillStyle = col; }
    if (nb) {   /* each boost an arrow on both sides of it — <<<<<◆>>>>> with all five (the pips are gone) */
      const a = F.chev, x0 = g * 0.8 + 3; c.strokeStyle = col; c.lineWidth = 1.7;
      for (let j = 0; j < nb; j++) { const d = x0 + j * F.chevGap;
        c.beginPath(); c.moveTo(cx - d, ty - a); c.lineTo(cx - d - a, ty); c.lineTo(cx - d, ty + a); c.stroke();   /* < */
        c.beginPath(); c.moveTo(cx + d, ty - a); c.lineTo(cx + d + a, ty); c.lineTo(cx + d, ty + a); c.stroke(); }   /* > */
    }
  }
  c.restore();
}

/* ---------- the Academy's tiles: the frame on a canvas over each tile, 6 px past its edge for the gem and the glow (its own) ---------- */
const TFR9410 = typeof ResizeObserver === 'function' ? new ResizeObserver(E => { for (const e of E) { const b = e.target; if (b.dataset.tier !== undefined) tileFrame9410(b, +b.dataset.tier, b.dataset.ult === '1'); } }) : null;
const TFM9410 = 6;
function tileFrame9410(b, tier, ult) {
  if (!b) return;
  let cv = b.querySelector('canvas.fr9410');
  if (!cv) { cv = document.createElement('canvas'); cv.className = 'fr9410'; b.appendChild(cv); if (TFR9410) TFR9410.observe(b); }
  b.dataset.tier = String(tier); b.dataset.ult = ult ? '1' : '0';
  const M = TFM9410, w = b.offsetWidth, h = b.offsetHeight; if (!(w > 0 && h > 0)) return;   /* (not on screen yet: drawn when it is — the observer) */
  const d = Math.min(2, (typeof devicePixelRatio === 'number' && devicePixelRatio) || 1), W = Math.round((w + 2 * M) * d), H = Math.round((h + 2 * M) * d);
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const c = cv.getContext('2d'); if (!c) return;
  c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w + 2 * M, h + 2 * M);
  frame9410(c, M, M, w, h, tier, { r: 11, ult });   /* (the ultimate's tile is square too: gold when whole, no pips) */
}
//# sourceURL=game/9-ui/2060_v94_10_frames.js

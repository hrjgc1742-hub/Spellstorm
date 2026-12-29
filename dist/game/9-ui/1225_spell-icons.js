/* ===== 1225_spell-icons.js · 9 UI, Screens & Sound ===== */ 'use strict';
/* ===== Unified Spell Icons (30 minimalist zero-blur vector silhouettes + cached stamps) ===== */
const ICONC18 = new Map();
function hudIcon18(id, x, y, s) {
  const R = Math.ceil(s * 1.2), key = `${id}|${R}|${HDPR}`; let cv = ICONC18.get(key);
  if (!cv && ICONC18.size > 400) ICONC18.clear();
  if (!cv) { cv = document.createElement('canvas'); cv.width = cv.height = Math.ceil(R * 2 * HDPR); const c = cv.getContext('2d'); c.scale(HDPR, HDPR); IC = c; drawIcon(id, R, R, s); IC = null; ICONC18.set(key, cv); }
  hx.drawImage(cv, x - R, y - R, R * 2, R * 2);
}
function drawIconTo(cv, k) { const c = cv.getContext('2d'); c.clearRect(0, 0, cv.width, cv.height); IC = c; drawIcon(k, cv.width / 2, cv.height / 2, cv.width * 0.4); IC = null; }
function leaf(c, x, y, L, a) { c.save(); c.translate(x, y); c.rotate(a); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(L * 0.5, -L * 0.45, L, 0); c.quadraticCurveTo(L * 0.5, L * 0.45, 0, 0); c.fill(); c.restore(); }
function flame(c, s, sc) { c.save(); c.scale(sc, sc); c.beginPath(); c.moveTo(s * 0.05, -s * 0.75); c.bezierCurveTo(s * 0.6, -s * 0.2, s * 0.6, s * 0.6, 0, s * 0.62); c.bezierCurveTo(-s * 0.6, s * 0.6, -s * 0.55, -s * 0.05, -s * 0.15, -s * 0.3); c.quadraticCurveTo(-s * 0.05, -s * 0.05, s * 0.05, -s * 0.75); c.fill(); c.restore(); }
function bolt(c, s, sc) { const P = [[0.18, -0.75], [-0.38, 0.08], [-0.02, 0.08], [-0.22, 0.75], [0.4, -0.12], [0.05, -0.12], [0.28, -0.75]]; c.beginPath(); P.forEach((q, i) => i ? c.lineTo(q[0] * s * sc, q[1] * s * sc) : c.moveTo(q[0] * s * sc, q[1] * s * sc)); c.closePath(); c.fill(); }
function starPath(c, x, y, r, n, inner) { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2, q = i % 2 ? r * inner : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); }
function flake(c, s) { c.lineWidth = s * 0.12; for (let i = 0; i < 6; i++) { const an = i * Math.PI / 3, ex = Math.cos(an) * s * 0.7, ey = Math.sin(an) * s * 0.7, mx = ex * 0.55, my = ey * 0.55, L = s * 0.22; c.beginPath(); c.moveTo(0, 0); c.lineTo(ex, ey); c.moveTo(mx + Math.cos(an + 0.8) * L, my + Math.sin(an + 0.8) * L); c.lineTo(mx, my); c.lineTo(mx + Math.cos(an - 0.8) * L, my + Math.sin(an - 0.8) * L); c.stroke(); } }

const SIMPLE_ICON99 = {
  /* 10 left-click attacks */
  arcaneBolt(c, s) {
    c.strokeStyle = 'rgba(186,148,255,0.65)'; c.lineWidth = s * 0.22;
    c.beginPath(); c.moveTo(-s * 0.68, s * 0.64); c.lineTo(s * 0.24, -s * 0.24); c.stroke();
    c.fillStyle = '#a878ff'; starPath(c, s * 0.28, -s * 0.28, s * 0.52, 4, 0.34); c.fill();
    c.fillStyle = '#f6eeff'; starPath(c, s * 0.28, -s * 0.28, s * 0.28, 4, 0.38); c.fill();
  },
  fireBolt(c, s) {
    c.fillStyle = '#ff541f';
    c.beginPath(); c.moveTo(0, -s * 0.84); c.bezierCurveTo(s * 0.72, -s * 0.2, s * 0.64, s * 0.74, 0, s * 0.78); c.bezierCurveTo(-s * 0.64, s * 0.74, -s * 0.72, -s * 0.2, 0, -s * 0.84); c.fill();
    c.fillStyle = '#ffd068';
    c.beginPath(); c.moveTo(0, -s * 0.34); c.bezierCurveTo(s * 0.34, s * 0.08, s * 0.32, s * 0.56, 0, s * 0.62); c.bezierCurveTo(-s * 0.32, s * 0.56, -s * 0.34, s * 0.08, 0, -s * 0.34); c.fill();
  },
  iceShard(c, s) {
    c.fillStyle = '#6ec8ff';
    c.beginPath(); c.moveTo(0, -s * 0.86); c.lineTo(s * 0.44, -s * 0.08); c.lineTo(0, s * 0.84); c.lineTo(-s * 0.44, -s * 0.08); c.closePath(); c.fill();
    c.fillStyle = '#e0f7ff';
    c.beginPath(); c.moveTo(0, -s * 0.86); c.lineTo(s * 0.44, -s * 0.08); c.lineTo(0, s * 0.1); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(255,255,255,0.65)'; c.lineWidth = s * 0.07; c.beginPath(); c.moveTo(0, -s * 0.8); c.lineTo(0, s * 0.78); c.stroke();
  },
  thornDart(c, s) {
    c.save(); c.rotate(-0.78);
    c.fillStyle = '#62d95e';
    c.beginPath(); c.moveTo(s * 0.88, 0); c.quadraticCurveTo(s * 0.1, -s * 0.56, -s * 0.72, 0); c.quadraticCurveTo(s * 0.1, s * 0.56, s * 0.88, 0); c.fill();
    c.strokeStyle = '#e2ffbf'; c.lineWidth = s * 0.1; c.beginPath(); c.moveTo(-s * 0.52, 0); c.lineTo(s * 0.66, 0); c.stroke();
    c.restore();
  },
  shadowBolt(c, s) {
    c.fillStyle = '#9c5cff';
    c.beginPath(); c.arc(0, 0, s * 0.72, 0.35, TAU - 0.35); c.quadraticCurveTo(-s * 0.14, 0, Math.cos(0.35) * s * 0.72, Math.sin(0.35) * s * 0.72); c.closePath(); c.fill();
    c.fillStyle = '#d8ff9a'; c.beginPath(); c.arc(s * 0.34, -s * 0.04, s * 0.16, 0, TAU); c.fill();
  },
  lightBolt(c, s) {
    c.fillStyle = '#ffcb47'; starPath(c, 0, 0, s * 0.82, 4, 0.28); c.fill();
    c.fillStyle = '#fff9dc'; c.beginPath(); c.arc(0, 0, s * 0.26, 0, TAU); c.fill();
  },
  waterJet(c, s) {
    c.fillStyle = '#38a8ff';
    c.beginPath(); c.moveTo(0, -s * 0.84); c.bezierCurveTo(s * 0.62, s * 0.02, s * 0.6, s * 0.76, 0, s * 0.78); c.bezierCurveTo(-s * 0.6, s * 0.76, -s * 0.62, s * 0.02, 0, -s * 0.84); c.fill();
    c.fillStyle = '#d8f4ff'; c.beginPath(); c.ellipse(-s * 0.18, s * 0.24, s * 0.1, s * 0.24, -0.35, 0, TAU); c.fill();
  },
  stoneBullet(c, s) {
    c.fillStyle = '#a68868';
    c.beginPath(); c.moveTo(0, -s * 0.74); c.lineTo(s * 0.66, -s * 0.32); c.lineTo(s * 0.56, s * 0.52); c.lineTo(-s * 0.1, s * 0.76); c.lineTo(-s * 0.68, s * 0.3); c.lineTo(-s * 0.52, -s * 0.48); c.closePath(); c.fill();
    c.fillStyle = '#d6bc98';
    c.beginPath(); c.moveTo(0, -s * 0.74); c.lineTo(s * 0.66, -s * 0.32); c.lineTo(s * 0.08, s * 0.06); c.lineTo(-s * 0.52, -s * 0.48); c.closePath(); c.fill();
    c.strokeStyle = '#ff9a2e'; c.lineWidth = s * 0.09; c.beginPath(); c.moveTo(-s * 0.18, -s * 0.26); c.lineTo(s * 0.08, s * 0.06); c.lineTo(-s * 0.08, s * 0.42); c.stroke();
  },
  spark(c, s) {
    c.fillStyle = '#ffe14d';
    c.beginPath(); c.moveTo(s * 0.16, -s * 0.86); c.lineTo(-s * 0.48, s * 0.08); c.lineTo(-s * 0.04, s * 0.08); c.lineTo(-s * 0.22, s * 0.86); c.lineTo(s * 0.48, -s * 0.12); c.lineTo(s * 0.06, -s * 0.12); c.closePath(); c.fill();
  },
  windBlade(c, s) {
    c.strokeStyle = '#d8f6ef'; c.lineWidth = s * 0.22;
    c.beginPath(); c.arc(-s * 0.12, 0, s * 0.68, -1.15, 1.15); c.stroke();
    c.strokeStyle = 'rgba(136,232,216,0.75)'; c.lineWidth = s * 0.12;
    c.beginPath(); c.arc(-s * 0.42, 0, s * 0.48, -0.95, 0.95); c.stroke();
  },
  /* 10 right-click supports */
  p6echo(c, s) {
    for (const [ox, r, a] of [[-0.5, 0.16, 0.48], [0, 0.24, 0.76], [0.46, 0.34, 1]]) {
      c.globalAlpha = a; c.fillStyle = '#b48bff'; c.beginPath(); c.arc(ox * s, 0, r * s, 0, TAU); c.fill();
    }
    c.globalAlpha = 1; c.fillStyle = '#f6eeff'; c.beginPath(); c.arc(s * 0.46, 0, s * 0.15, 0, TAU); c.fill();
  },
  p6orbit(c, s) {
    c.strokeStyle = '#ff9838'; c.lineWidth = s * 0.14; c.beginPath(); c.arc(0, s * 0.04, s * 0.64, 0, TAU); c.stroke();
    c.fillStyle = '#ff541f';
    c.beginPath(); c.moveTo(0, -s * 0.52); c.bezierCurveTo(s * 0.42, -s * 0.05, s * 0.38, s * 0.48, 0, s * 0.52); c.bezierCurveTo(-s * 0.38, s * 0.48, -s * 0.42, -s * 0.05, 0, -s * 0.52); c.fill();
    c.fillStyle = '#ffe082'; c.beginPath(); c.arc(0, s * 0.18, s * 0.16, 0, TAU); c.fill();
  },
  p6frost(c, s) {
    c.strokeStyle = 'rgba(140,220,255,0.65)'; c.lineWidth = s * 0.1; c.beginPath(); c.arc(0, 0, s * 0.72, 0, TAU); c.stroke();
    c.strokeStyle = '#e0f7ff'; flake(c, s * 0.8);
  },
  p6dorb(c, s) {
    c.strokeStyle = '#b87aff'; c.lineWidth = s * 0.1; c.beginPath(); c.ellipse(0, 0, s * 0.76, s * 0.34, -0.35, 0, TAU); c.stroke();
    c.fillStyle = '#180826'; c.beginPath(); c.arc(0, 0, s * 0.38, 0, TAU); c.fill();
    c.strokeStyle = '#d4a6ff'; c.lineWidth = s * 0.08; c.stroke();
    c.fillStyle = '#d4a6ff'; c.beginPath(); c.arc(s * 0.62, -s * 0.22, s * 0.14, 0, TAU); c.arc(-s * 0.58, s * 0.24, s * 0.11, 0, TAU); c.fill();
  },
  stoneWall(c, s) {
    c.fillStyle = '#b89f7c';
    c.beginPath(); c.moveTo(0, -s * 0.78); c.lineTo(s * 0.68, -s * 0.44); c.lineTo(s * 0.56, s * 0.34); c.lineTo(0, s * 0.82); c.lineTo(-s * 0.56, s * 0.34); c.lineTo(-s * 0.68, -s * 0.44); c.closePath(); c.fill();
    c.fillStyle = '#e0c9a6'; c.beginPath(); c.moveTo(0, -s * 0.78); c.lineTo(s * 0.68, -s * 0.44); c.lineTo(0, s * 0.82); c.closePath(); c.fill();
    c.strokeStyle = '#4a3826'; c.lineWidth = s * 0.09; c.beginPath(); c.moveTo(0, -s * 0.58); c.lineTo(0, s * 0.6); c.stroke();
  },
  overcharge(c, s) {
    c.strokeStyle = '#62b8ff'; c.lineWidth = s * 0.13; c.beginPath(); c.arc(0, 0, s * 0.72, -Math.PI * 0.8, Math.PI * 0.8); c.stroke();
    c.fillStyle = '#ffe552';
    c.beginPath(); c.moveTo(s * 0.1, -s * 0.54); c.lineTo(-s * 0.3, s * 0.06); c.lineTo(-s * 0.02, s * 0.06); c.lineTo(-s * 0.14, s * 0.54); c.lineTo(s * 0.32, -s * 0.08); c.lineTo(s * 0.04, -s * 0.08); c.closePath(); c.fill();
  },
  tailwind(c, s) {
    c.strokeStyle = '#a8f2e4'; c.lineWidth = s * 0.16;
    for (const [oy, len] of [[-0.36, 0.7], [0, 0.82], [0.36, 0.58]]) {
      c.beginPath(); c.moveTo(-s * len, oy * s); c.quadraticCurveTo(0, (oy - 0.18) * s, s * len, oy * s); c.stroke();
    }
  },
  holyShield(c, s) {
    c.strokeStyle = '#ffe899'; c.lineWidth = s * 0.11; c.beginPath(); c.arc(0, 0, s * 0.68, 0, TAU); c.stroke();
    c.fillStyle = '#fff5c4'; c.fillRect(-s * 0.11, -s * 0.62, s * 0.22, s * 1.24); c.fillRect(-s * 0.44, -s * 0.18, s * 0.88, s * 0.2);
  },
  regrowth(c, s) {
    c.strokeStyle = '#7dff8e'; c.lineWidth = s * 0.12; c.beginPath(); c.moveTo(0, s * 0.72); c.lineTo(0, -s * 0.18); c.stroke();
    c.fillStyle = '#6ce86a'; leaf(c, 0, s * 0.06, s * 0.76, -0.68);
    c.fillStyle = '#b4ff9c'; leaf(c, 0, s * 0.12, s * 0.66, -2.42);
    c.strokeStyle = 'rgba(180,255,156,0.7)'; c.lineWidth = s * 0.1; c.beginPath(); c.arc(0, s * 0.76, s * 0.4, Math.PI, 0); c.stroke();
  },
  healingRain(c, s) {
    c.fillStyle = '#d4eeff';
    c.beginPath(); c.arc(-s * 0.34, -s * 0.14, s * 0.28, 0, TAU); c.arc(s * 0.04, -s * 0.28, s * 0.34, 0, TAU); c.arc(s * 0.38, -s * 0.12, s * 0.24, 0, TAU); c.fill();
    c.fillRect(-s * 0.34, -s * 0.14, s * 0.72, s * 0.28);
    c.strokeStyle = '#52b8ff'; c.lineWidth = s * 0.12;
    for (const ox of [-0.32, 0, 0.32]) { c.beginPath(); c.moveTo((ox + 0.06) * s, s * 0.3); c.lineTo((ox - 0.1) * s, s * 0.7); c.stroke(); }
  },
  /* 10 ultimates */
  u8boom(c, s) {
    c.strokeStyle = '#c49aff'; c.lineWidth = s * 0.1; c.setLineDash([s * 0.24, s * 0.14]); c.beginPath(); c.arc(0, 0, s * 0.72, 0, TAU); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#120624'; c.beginPath(); c.arc(0, 0, s * 0.42, 0, TAU); c.fill();
    c.strokeStyle = '#f2e6ff'; c.lineWidth = s * 0.1; c.stroke();
  },
  u9shower(c, s) {
    c.strokeStyle = '#ff6a24'; c.lineWidth = s * 0.16;
    for (const [dx, dy, L] of [[-0.2, -0.2, 0.44], [0.1, -0.1, 0.56], [0.3, 0.18, 0.38]]) {
      c.beginPath(); c.moveTo((dx + L) * s, (dy - L) * s); c.lineTo(dx * s, dy * s); c.stroke();
    }
    c.fillStyle = '#ffae42'; c.beginPath(); c.arc(-s * 0.22, s * 0.22, s * 0.42, 0, TAU); c.fill();
    c.fillStyle = '#402016'; c.beginPath(); c.arc(-s * 0.24, s * 0.24, s * 0.28, 0, TAU); c.fill();
  },
  u10yeti(c, s) {
    c.fillStyle = '#6cc6ff';
    c.beginPath(); c.moveTo(-s * 0.46, s * 0.04); c.lineTo(-s * 0.22, s * 0.74); c.lineTo(-s * 0.72, s * 0.74); c.closePath();
    c.moveTo(s * 0.46, s * 0.04); c.lineTo(s * 0.72, s * 0.74); c.lineTo(s * 0.22, s * 0.74); c.closePath(); c.fill();
    c.fillStyle = '#dcf6ff';
    c.beginPath(); c.moveTo(0, -s * 0.86); c.lineTo(s * 0.34, s * 0.74); c.lineTo(-s * 0.34, s * 0.74); c.closePath(); c.fill();
  },
  u11roam(c, s) {
    c.fillStyle = '#b4d8ff';
    c.beginPath(); c.arc(-s * 0.3, -s * 0.36, s * 0.24, 0, TAU); c.arc(s * 0.04, -s * 0.46, s * 0.3, 0, TAU); c.arc(s * 0.36, -s * 0.34, s * 0.22, 0, TAU); c.fill();
    c.fillStyle = '#ffe14d';
    c.beginPath(); c.moveTo(s * 0.08, -s * 0.16); c.lineTo(-s * 0.32, s * 0.32); c.lineTo(0, s * 0.32); c.lineTo(-s * 0.16, s * 0.84); c.lineTo(s * 0.34, s * 0.18); c.lineTo(s * 0.02, s * 0.18); c.closePath(); c.fill();
  },
  u12wtree(c, s) {
    c.fillStyle = '#8f623c'; c.fillRect(-s * 0.14, s * 0.14, s * 0.28, s * 0.62);
    c.fillStyle = '#52d66a'; c.beginPath(); c.arc(0, -s * 0.2, s * 0.56, 0, TAU); c.fill();
    c.fillStyle = '#d4ff9c'; c.beginPath(); c.arc(-s * 0.22, -s * 0.36, s * 0.14, 0, TAU); c.arc(s * 0.28, -s * 0.1, s * 0.11, 0, TAU); c.fill();
  },
  u13raise(c, s) {
    c.fillStyle = '#ffd264';
    c.beginPath(); c.moveTo(-s * 0.44, -s * 0.36); c.lineTo(-s * 0.44, -s * 0.78); c.lineTo(-s * 0.16, -s * 0.56); c.lineTo(0, -s * 0.86); c.lineTo(s * 0.16, -s * 0.56); c.lineTo(s * 0.44, -s * 0.78); c.lineTo(s * 0.44, -s * 0.36); c.closePath(); c.fill();
    c.fillStyle = '#dfd8ec'; c.beginPath(); c.arc(0, s * 0.04, s * 0.48, 0, TAU); c.fill(); c.fillRect(-s * 0.26, s * 0.36, s * 0.52, s * 0.32);
    c.fillStyle = '#7dff8e'; c.beginPath(); c.arc(-s * 0.18, s * 0.08, s * 0.12, 0, TAU); c.arc(s * 0.18, s * 0.08, s * 0.12, 0, TAU); c.fill();
  },
  u14angel(c, s) {
    c.fillStyle = '#ffe99e';
    for (const d of [-1, 1]) { c.beginPath(); c.moveTo(0, s * 0.1); c.quadraticCurveTo(d * s * 0.46, -s * 0.72, d * s * 0.86, -s * 0.32); c.quadraticCurveTo(d * s * 0.56, s * 0.14, 0, s * 0.34); c.closePath(); c.fill(); }
    c.fillStyle = '#fffdf0'; c.fillRect(-s * 0.09, -s * 0.74, s * 0.18, s * 1.48);
    c.strokeStyle = '#ffcf54'; c.lineWidth = s * 0.09; c.beginPath(); c.ellipse(0, -s * 0.46, s * 0.28, s * 0.1, 0, 0, TAU); c.stroke();
  },
  u15hunter(c, s) {
    c.strokeStyle = '#c4f5ec'; c.lineWidth = s * 0.13;
    for (const [y, w] of [[-0.56, 0.7], [-0.2, 0.5], [0.16, 0.32], [0.5, 0.16]]) {
      c.beginPath(); c.ellipse(0, y * s, w * s, s * 0.13, 0, 0, TAU); c.stroke();
    }
  },
  u16levi(c, s) {
    c.fillStyle = '#2fa8ff';
    c.beginPath(); c.moveTo(-s * 0.78, s * 0.54); c.bezierCurveTo(-s * 0.62, -s * 0.76, s * 0.68, -s * 0.84, s * 0.58, -s * 0.14); c.bezierCurveTo(s * 0.18, -s * 0.42, -s * 0.08, s * 0.04, s * 0.78, s * 0.54); c.closePath(); c.fill();
    c.strokeStyle = '#dcf6ff'; c.lineWidth = s * 0.1;
    c.beginPath(); c.moveTo(-s * 0.62, s * 0.12); c.quadraticCurveTo(s * 0.02, -s * 0.74, s * 0.52, -s * 0.28); c.stroke();
  },
  u17golem(c, s) {
    c.fillStyle = '#d8a65c'; c.beginPath(); c.arc(0, s * 0.66, s * 0.68, Math.PI, 0); c.fill();
    c.fillStyle = '#754e2e';
    for (const [dx, dy] of [[-0.52, -0.34], [0, -0.8], [0.52, -0.34]]) { c.beginPath(); c.moveTo(0, s * 0.36); c.lineTo((dx - 0.16) * s, (dy + 0.38) * s); c.lineTo(dx * s, dy * s); c.lineTo((dx + 0.16) * s, (dy + 0.38) * s); c.closePath(); c.fill(); }
    c.fillStyle = '#381e10'; c.beginPath(); c.arc(0, s * 0.24, s * 0.24, 0, TAU); c.fill();
  }
};
function drawIcon(k, x, y, s, a) {
  const id = iconId9410(k), f = SIMPLE_ICON99[id];
  const c = IC || hx; c.save(); c.translate(x, y); c.globalAlpha = a === undefined ? 1 : a;
  if (f) { c.lineCap = 'round'; c.lineJoin = 'round'; f(c, s); }
  else { const cs = SP[k] ? spCols(k) : [[0.6, 0.58, 0.72]]; c.fillStyle = cssCol(cs[0]); c.beginPath(); c.arc(0, 0, s * 0.6, 0, TAU); c.fill(); }
  c.restore();
}
//# sourceURL=game/9-ui/1225_spell-icons.js

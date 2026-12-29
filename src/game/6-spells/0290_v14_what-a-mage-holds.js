/* ===== 0290_v14_what-a-mage-holds.js · 6 Spell Engine ===== */ 'use strict';
/* ===== v14 → What a mage holds ===== */
function weaponOf(m) { if (!m || !m.load || m.isMon) return null; const s = SP[m.load.basic]; return s && s.wpn ? s.wpn : 'wand'; }

/* ---------- weapon ultimates: weapon x your MAIN element (cast in) ---------- */
const WULT_NAME = {};

/* ---------- icons ---------- */
/* ---------- weapon icons: the weapon itself (wood, steel, gold) with its magic in your element's colour ---------- */
const WOOD11 = ['#4e2c13', '#b57a45', '#5c3417'], GOLD11 = ['#8f5f12', '#ffe28c', '#a86f17'];
function wpnGlyph11(c, s, w, col, col2) {
  c.save(); c.scale(s, s); c.lineCap = 'round'; c.lineJoin = 'round';
  const clear = /^rgba\(/.test(col2) ? col2.replace(/,[^,]*\)$/, ',0)') : 'rgba(0,0,0,0)';
  const across = (x0, x1, M) => { const g = c.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, M[0]); g.addColorStop(0.45, M[1]); g.addColorStop(1, M[2]); return g; };
  const rod = (y0, y1, w0, w1, M) => { const h = Math.max(w0, w1) / 2; c.fillStyle = across(-h, h, M); c.beginPath(); c.moveTo(-w0 / 2, y0); c.lineTo(-w1 / 2, y1); c.lineTo(w1 / 2, y1); c.lineTo(w0 / 2, y0); c.closePath(); c.fill(); };
  const glow = (x, y, r, a) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(0.3, col2); g.addColorStop(1, clear); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
  const star = (x, y, r) => { c.fillStyle = col; starPath(c, x, y, r, 4, 0.3); c.fill(); };
  switch (w) {
    case 'wand':   /* a slim wand, gold bands on the grip, light at the tip */
      c.rotate(0.75); glow(0, -0.66, 0.36, 0.9); rod(0.88, -0.6, 0.16, 0.07, WOOD11);
      c.fillStyle = across(-0.09, 0.09, GOLD11); c.fillRect(-0.085, 0.3, 0.17, 0.06); c.fillRect(-0.08, 0.47, 0.16, 0.05); star(0, -0.66, 0.2); break;
    case 'staff':   /* a long staff, its crook cradling a crystal */
      c.rotate(0.52); rod(1.0, -0.5, 0.12, 0.1, WOOD11); glow(0, -0.74, 0.42, 0.85);
      c.strokeStyle = across(-0.3, 0.3, WOOD11); c.lineWidth = 0.09; c.beginPath(); c.arc(0, -0.74, 0.25, Math.PI * 0.62, Math.PI * 2.38); c.stroke();
      c.fillStyle = col2; c.beginPath(); c.moveTo(0, -1.0); c.lineTo(0.13, -0.74); c.lineTo(0, -0.5); c.lineTo(-0.13, -0.74); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.moveTo(0, -0.97); c.lineTo(0.05, -0.76); c.lineTo(-0.04, -0.62); c.lineTo(-0.1, -0.74); c.closePath(); c.fill(); break;
    case 'orb': {   /* a glass orb on a gold claw */
      glow(0, -0.12, 0.95, 0.35);
      c.fillStyle = across(-0.3, 0.3, GOLD11); c.beginPath(); c.ellipse(0, 0.82, 0.3, 0.09, 0, 0, TAU); c.fill(); c.fillRect(-0.06, 0.45, 0.12, 0.38);
      c.strokeStyle = across(-0.5, 0.5, GOLD11); c.lineWidth = 0.07; for (const d of [-1, 1]) { c.beginPath(); c.moveTo(0, 0.5); c.quadraticCurveTo(d * 0.45, 0.45, d * 0.42, 0.12); c.stroke(); }
      const g = c.createRadialGradient(-0.2, -0.36, 0.04, 0, -0.12, 0.58); g.addColorStop(0, '#ffffff'); g.addColorStop(0.3, col2); g.addColorStop(1, 'rgba(20,10,40,.95)');
      c.fillStyle = g; c.beginPath(); c.arc(0, -0.12, 0.55, 0, TAU); c.fill(); c.fillStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.ellipse(-0.2, -0.38, 0.14, 0.07, -0.6, 0, TAU); c.fill(); break; }
    case 'hands': {   /* an open hand, raw magic glowing over the palm */
      glow(0, -0.42, 0.62, 0.9); c.fillStyle = '#f2c9a8'; c.strokeStyle = 'rgba(90,50,30,.55)'; c.lineWidth = 0.045;
      c.beginPath(); c.moveTo(-0.42, 0.95); c.lineTo(-0.44, 0.3); c.quadraticCurveTo(-0.62, 0.05, -0.66, -0.2); c.quadraticCurveTo(-0.6, -0.3, -0.5, -0.2); c.lineTo(-0.36, 0.02);
      c.lineTo(-0.34, -0.5); c.quadraticCurveTo(-0.26, -0.6, -0.18, -0.5); c.lineTo(-0.16, -0.1); c.lineTo(-0.12, -0.62); c.quadraticCurveTo(-0.04, -0.72, 0.04, -0.62); c.lineTo(0.06, -0.1);
      c.lineTo(0.12, -0.56); c.quadraticCurveTo(0.2, -0.65, 0.28, -0.55); c.lineTo(0.27, -0.06); c.lineTo(0.36, -0.38); c.quadraticCurveTo(0.44, -0.44, 0.5, -0.34); c.lineTo(0.44, 0.3); c.quadraticCurveTo(0.42, 0.6, 0.36, 0.95); c.closePath(); c.fill(); c.stroke();
      star(0, -0.42, 0.24); break; }
    case 'book': {   /* an open spell book, its pages lit in your element (the scroll on chest cards) */
      glow(0, -0.1, 0.8, 0.35); c.rotate(-0.12);
      for (const d of [-1, 1]) { c.fillStyle = across(-0.8, 0.8, ['#3b2410', '#7a4a22', '#3b2410']); c.beginPath(); c.moveTo(0, 0.42); c.quadraticCurveTo(d * 0.45, 0.28, d * 0.86, 0.4); c.lineTo(d * 0.8, -0.36); c.quadraticCurveTo(d * 0.42, -0.48, 0, -0.34); c.closePath(); c.fill();
        c.fillStyle = '#f4ead2'; c.beginPath(); c.moveTo(0, 0.34); c.quadraticCurveTo(d * 0.42, 0.2, d * 0.76, 0.3); c.lineTo(d * 0.71, -0.3); c.quadraticCurveTo(d * 0.4, -0.4, 0, -0.27); c.closePath(); c.fill();
        c.strokeStyle = col2; c.lineWidth = 0.05; for (let i = 0; i < 3; i++) { const y = -0.16 + i * 0.15; c.beginPath(); c.moveTo(d * 0.14, y); c.lineTo(d * 0.6, y + 0.03); c.stroke(); } }
      break; }
    
  }
  c.restore();
}

/* the Forge screen (weapon cards, element chips, spell cards, your kit) lives in */
//# sourceURL=game/6-spells/0290_v14_what-a-mage-holds.js

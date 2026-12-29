/* ===== 2130_v94_14_spell-buttons.js · 9 UI, Screens & Sound ===== */ 'use strict';
/* ===== The spell buttons' words under Alt ===== */
const SPM9414 = { on: false, cx: 0, cy: 0, k: null, flash: { l: -9, r: -9, x: -9 }, tip: null, tipK: '' };

/* ---------- where things are on the HUD ---------- */
function spellRect9414(k) {   /* a button's screen-space box, matching hudSc scaling around (HW/2, HH-14) */
  const L = hudL78(), S = L.S;
  const bx = k === 'l' ? L.lx : k === 'r' ? L.rx : L.qx - L.RQ;
  const by = k === 'x' ? L.cy - L.RQ : L.sy;
  const bw = k === 'x' ? 2 * L.RQ : S, bh = k === 'x' ? 2 * L.RQ : S;
  const hs = clamp((G.opts && Number.isFinite(G.opts.hudSc) ? G.opts.hudSc : 1), 0.75, 1.35);
  if (Math.abs(hs - 1) <= 0.01) return { x: bx, y: by, w: bw, h: bh };
  const ax = HW / 2, ay = HH - 14;
  return { x: ax + (bx - ax) * hs, y: ay + (by - ay) * hs, w: bw * hs, h: bh * hs };
}
function spellAt9414(x, y) {   /* the button under (x, y) */
  for (const k of ['l', 'r', 'x']) { const B = spellRect9414(k); if (x >= B.x && x <= B.x + B.w && y >= B.y && y <= B.y + B.h && (k !== 'x' || ultOwned68(G.player))) return { k }; }
  return null;
}

/* ---------- Alt: the mouse reads the buttons (playerControl asks spellCtl9414: true there, the camera holds still) ---------- */
function spellCtl9414() {
  const p = G.player, on = !!p && p.state === 'alive' && G.state === 'play' && !G.paused && !G.endShown && !(typeof EQ54 !== 'undefined' && EQ54.open) && isHeld('spells');
  if (on && !SPM9414.on) {   /* (it starts just over the buttons; a charge in hand is let go, not cast) */
    const BL = spellRect9414('l'), BR = spellRect9414('r'); SPM9414.cx = (BL.x + BR.x + BR.w) / 2; SPM9414.cy = BL.y - 46;
    if (p.chg > 0 || p.hold15) cancelHold(p); mouse.l = mouse.r = false;
  }
  SPM9414.on = on;
  if (!on) { SPM9414.k = null; return false; }
  if (document.pointerLockElement === glc) { SPM9414.cx = clamp(SPM9414.cx + mouse.dx, 2, HW - 2); SPM9414.cy = clamp(SPM9414.cy + mouse.dy, 2, HH - 2); }
  else { SPM9414.cx = mouse.x; SPM9414.cy = mouse.y; }
  mouse.dx = mouse.dy = 0;
  const at = spellAt9414(SPM9414.cx, SPM9414.cy); SPM9414.k = at ? at.k : null;
  mouse.lPress = mouse.rPress = false; mouse.l = mouse.r = false;
  return true;
}
/* Alt never reaches the browser while you play (its menu bar) */
addEventListener('keyup', e => { if (inGame() && normKey53(e.code) === BIND.spells) e.preventDefault(); });

/* ---------- drawn over the buttons (drawBottom) ---------- */
function spellHud9414(p) {
  if (!p || p.state !== 'alive') { tipHide9414(); return; }
  for (const k of ['l', 'r', 'x']) {
    const B = spellRect9414(k), fl = G.time - SPM9414.flash[k];
    if (fl >= 0 && fl < 0.6) {   /* the button that just took a step flashes (zero-blur double ring) */
      const a = 1 - fl / 0.6, d = 2 + 6 * (1 - a); hx.save();
      hx.lineWidth = 6; hx.strokeStyle = `rgba(255,220,140,${0.28 * a})`; rr(B.x - d, B.y - d, B.w + 2 * d, B.h + 2 * d, 8); hx.stroke();
      hx.lineWidth = 2.4; hx.strokeStyle = `rgba(255,244,204,${0.92 * a})`; rr(B.x - d, B.y - d, B.w + 2 * d, B.h + 2 * d, 8); hx.stroke();
      hx.restore();
    }
    if (SPM9414.on && SPM9414.k === k) {   /* the button under the cursor */
      hx.save(); hx.lineWidth = 2; hx.strokeStyle = 'rgba(255,255,255,0.9)';
      rr(B.x - 3, B.y - 3, B.w + 6, B.h + 6, 8); hx.stroke();
      hx.restore();
    }
  }
  if (SPM9414.on) {
    if (document.pointerLockElement === glc) cursor9414(SPM9414.cx, SPM9414.cy);   /* (the mouse is held by the game: a cursor of its own) */
    if (SPM9414.k) tipShow9414(p, SPM9414.k); else tipHide9414();
  } else tipHide9414();
}
function cursor9414(x, y) {   /* an arrow, white on dark */
  hx.save(); hx.beginPath(); hx.moveTo(x, y); hx.lineTo(x, y + 17); hx.lineTo(x + 4.6, y + 13); hx.lineTo(x + 8, y + 20); hx.lineTo(x + 10.6, y + 18.8); hx.lineTo(x + 7.4, y + 12); hx.lineTo(x + 12.6, y + 12); hx.closePath();
  hx.fillStyle = '#ffffff'; hx.fill(); hx.lineWidth = 1.5; hx.strokeStyle = 'rgba(10,6,24,0.95)'; hx.stroke(); hx.restore();
}

/* ---------- the words: the Academy's tip for that spell, at your step ---------- */
function tipHtml9414(p, k) {   /* a spell button's tip: its sheet, and your scroll under it */
    const el = bookOf38(p), S = SHEET96[el]; if (!S || !S[k]) return '';
  const kind = k === 'x' ? (ultOwned68(p) ? 'Ultimate' : 'Ultimate · a Gold or Red scroll unlocks it') : SLOTN67[k], t = p.bookT | 0;
  return tipText16(kind, esc(S[k].n) + (S[k].pas ? '<span class="tag9412">passive</span>' : ''), sheet96(el, k, { p }))
    + (k === 'x' ? '' : `<small class="sc95">${t ? `<span class="b96" style="color:${TIER16[t].css}">${TIER16[t].name} scroll</span> · ${esc(scrollWords95(t))}` : `No scroll yet — ${scrollTable95()}`}</small>`);
}
function tipShow9414(p, k) {
  const L = lastHit96(p, bookOf38(p), k), sig = (L ? L.t : 0) + '|' + (p.gear16 ? p.gear16.hat : 0) + '|' + (p.bookT | 0);   /* (redrawn when your last hit, your hat or your scroll changes) */
  if (SPM9414.sig96 !== sig) { SPM9414.sig96 = sig; SPM9414.tipK = ''; }
  const T = uiTipEl(), key = k + '|' + step9412(p, k);
  if (!T.classList.contains('sp9414') || SPM9414.tipK !== key || T.classList.contains('hidden')) {
    T.classList.add('sp9414'); T.innerHTML = keyTxt(tipHtml9414(p, k)); SPM9414.tipK = key; T.classList.remove('hidden');
  }
  const B = spellRect9414(k), cx = B.x + B.w / 2, top = B.y, w = T.offsetWidth, h = T.offsetHeight;
  T.style.left = clamp(cx - w / 2, 6, innerWidth - w - 6) + 'px'; T.style.top = clamp(top - h - 16, 6, innerHeight - h - 6) + 'px';
}
function tipHide9414() { const T = $('uiTip'); if (T && T.classList.contains('sp9414')) { T.classList.add('hidden'); T.classList.remove('sp9414'); } SPM9414.tipK = ''; }
//# sourceURL=game/9-ui/2130_v94_14_spell-buttons.js

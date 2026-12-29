/* ===== 0710_v53_the-main-menu-settings-how.js · 9 UI, Screens & Sound ===== */ 'use strict';
/* ===== The main menu, settings, How to Play, Controls ===== */


/* ---------- what's new: the patch notes (newest first) ---------- */
/* one entry a day — the day's version */
const NOTES53 = [
  ['v2', 'Current', 99, [
    ['new', 'play', '<b>104 curated characters</b>: pick from 52 Heroines and 52 Heroes in the transparent scrollable picker on the right, with group tabs and instant search.'],
    ['new', 'spell', '<b>All 10 elements &amp; sharper VFX</b>: enhanced impacts, expanding 3D shockwave rings, burning meteor craters, wet wakes, and distinct element feel.'],
    ['changed', 'play', '<b>Ground-forming boss rifts</b>: sky portals are gone; world bosses now tear open a dimensional rift slowly on the ground before stepping out.'],
    ['changed', 'qol', '<b>Environment rework</b>: curved arching grass tufts, grounded multi-faceted ice and mana crystals, cradled landmark crystals, richer shrubs/flowers/mushrooms/rune stones, and grounded basalt spires at The Rift.'],
    ['changed', 'qol', '<b>Unified UI &amp; lighter glass</b>: one stylesheet, merged toast and tooltip systems, reduced GPU blur, better contrast and keyboard focus outlines, and cleaner menu hierarchy.']
  ]]
];
const TAG53 = { new: ['NEW', '#7dffb0'], changed: ['CHANGED', '#9fc8ff'], fixed: ['FIXED', '#ffd27a'] };
const PART75 = ['spell', 'play', 'qol'];   /* the order of the parts within NEW · CHANGED · FIXED */
/* each part's icon, in front of its notes (instead of a heading): a spark · crossed swords · sliders */
const PARTIC80 = {
  spell: '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.4 6.6 6.6 2.4-6.6 2.4L12 20.5l-2.4-6.6L3 11.5l6.6-2.4z"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 4l11 11M12.5 17.5l5-5M16 16l4 4M20 4L9 15M6.5 12.5l5 5M8 16l-4 4"/></svg>',
  qol: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h8.5M17.5 7H20M4 17h2.5M11.5 17H20"/><circle cx="15" cy="7" r="2.5"/><circle cx="9" cy="17" r="2.5"/></svg>'
};
/* a note's one line: its own short line, else its first clause cut to ~44 letters */
const plain80 = h => h.replace(/<[^>]+>/g, '');
function short80(e) {
  if (e[3]) return e[3];
  const c = plain80(e[2]).split(/(?<=[.;:!?])\s|\s\(/)[0].replace(/[.;:]$/, '');
  return c.length <= 46 ? c : c.slice(0, 44).replace(/\s+\S*$/, '') + '…';
}
/* closed unless there is an update you haven't seen; then it opens once, on the newest notes (older days behind a button) */
const ver53 = n => n[2] ? `${n[0]}.${n[2]}` : n[0];   /* the latest revision of a day, e.g */
/* one day as NEW · CHANGED · FIXED, each split by part */
function notesList75(list) {
  let h = '';
  for (const t of ['new', 'changed', 'fixed']) {
    const L = list.filter(e => e[0] === t); if (!L.length) continue;
    h += `<div class="pnk" style="--t:${TAG53[t][1]}"><span class="ui-badge" style="--c:${TAG53[t][1]}">${TAG53[t][0]}</span><ul>`;
    for (const p of PART75) for (const e of L.filter(e => e[1] === p)) {
      const sh = short80(e), more = plain80(e[2]) !== sh, ic = `<i class="pnic">${PARTIC80[p]}</i><span>${sh}</span>`;
      h += more ? `<li class="pnl"><button type="button" class="pnline" aria-expanded="false">${ic}</button><div class="pnfull">${e[2]}</div></li>` : `<li class="pnl"><span class="pnline">${ic}</span></li>`;
    }
    h += '</ul></div>';
  }
  return h;
}
function buildNotes53() {
  const V = ver53(NOTES53[0]);
  const sec = (n, i) => `<section${i ? ' class="old"' : ' id="pnNew"'}><h4>${n[0]}<span>${n[1]}${n[2] > 1 ? ` · ${n[0].slice(1)}.1–${n[0].slice(1)}.${n[2]}` : n[2] ? ` · ${n[0].slice(1)}.1` : ''}</span></h4>${notesList75(n[3])}</section>`;
  $('pnBody').innerHTML = sec(NOTES53[0], 0) + (NOTES53.length > 1 ? `<button class="ui-btn sm ghost pnold" id="pnOld">Earlier updates</button><div class="hidden" id="pnOlder">${NOTES53.slice(1).map((n, i) => sec(n, i + 1)).join('')}</div>` : '');   /* (older days: PATCH-NOTES-OLD.md) */
  if (NOTES53.length > 1) $('pnOld').addEventListener('click', () => { $('pnOlder').classList.remove('hidden'); $('pnOld').classList.add('hidden'); });
  $('pnBody').onclick = e => { const b = e.target.closest('button.pnline'); if (!b) return; const o = b.parentElement.classList.toggle('open'); b.setAttribute('aria-expanded', o); };
  let seen = ''; try { seen = localStorage.getItem('spellstorm_notes') || ''; } catch (e) { /* storage unavailable */ }
  $('verBtn').textContent = V; $('verBtn').classList.toggle('fresh', seen !== V);   /* (a dot until the notes are opened) */
}
function notes53() {   /* the patch notes (the version at the panel's foot opens them in the pane): read once opened */
  $('verBtn').classList.remove('fresh'); try { localStorage.setItem('spellstorm_notes', $('verBtn').textContent); } catch (e) { /* storage unavailable */ }
}

/* ---------- Settings: one window, three tabs (Game · Controls · How to play) — from the menu and the pause screen ---------- */
let MODAL53 = null, SETTAB53 = 'game';
function openModal53(tab) {
  if (MODAL53 !== 'settings') { focusSave83('settings'); use862('settings'); }   /* the parts of the game you use (gameplay data) */
  MODAL53 = 'settings'; $('settings').classList.remove('hidden'); $('settings').classList.toggle('dock', G.state === 'menu');   /* (in the menu it slides out of the panel) */
  setTab53(tab || SETTAB53);
  const f = $('settings').querySelector('button[data-close], .ui-tabs .on'); if (f) try { f.focus(); } catch (x) { /* not focusable */ }
}
function setTab53(t) {
  capEnd53(); SETTAB53 = t;
  uiTabOn($('setTabs'), t);
  $('setGame').classList.toggle('hidden', t !== 'game'); $('setCtrl').classList.toggle('hidden', t !== 'ctrl'); $('ctrlFoot').classList.toggle('hidden', t !== 'ctrl'); $('setHow').classList.toggle('hidden', t !== 'how');
  if (t === 'ctrl') { buildCtrls53(); $('ctrlHint').textContent = 'Click an action, then press a key or a mouse button.'; }
  if (t === 'how') howTab53(HOWTAB53);
}
function closeModal53() {
  let shut = true; if (PAP89.open) { papClose89(); shut = PAP89.from !== 'settings' || PAP89.all; }   /* the papers' window closes first (1975) */
  if (shut && MODAL53) { capEnd53(); $('settings').classList.add('hidden'); MODAL53 = null; if (MENU57.p === 'set') nav57(''); focusBack83('settings'); }
}

/* ---------- How to play ---------- */
let HOWTAB53 = 'basics';
function k53(a) { return `<kbd>${keyHtml53(a)}</kbd>`; }
function howBasics53() {
  const card = (t, h) => `<div class="ui-card flat hcard"><h4>${t}</h4><p>${h}</p></div>`, sc = t => `<b style="color:${TIER16[t].css}">${TIER16[t].name}</b>`;
  return `<div class="hgrid">` +
    card('1 · Begin on land', `You spawn on an open island clearing ready to fight. Hold ${k53('map')} for the Island Map, and hold ${k53('jump')} in the air to fly or glide; hold ${k53('blink')} to dive.`) +
    card('2 · Your spells', `${k53('attack')} attacks (hold it for the big one), ${k53('support')} is your support spell, ${k53('ult')} your ultimate. Hold ${k53('spells')} over a spell to read it.`) +
    card('3 · Spell scrolls', `A scroll makes all your spells stronger: ${sc(1)} +${scrPct99(1)}% up to ${sc(5)} +${scrPct99(5)}%. Walk over a rarer one to take it.`) +
    card('4 · Your ultimate', `Locked at first. A ${sc(4)} or ${sc(5)} scroll unlocks it.`) +
    card('5 · The Spellstorm', 'It closes every 3 minutes toward its heart, shown for the first minute only. Stay ahead of it.') +
    card('6 · Move like a mage', `Double-tap ${k53('fwd')} to sprint. ${k53('blink')} dashes on stamina (2 full dashes; a short partial dash locks until full). Hold ${k53('jump')} in the air to fly on mana.`) +
    card('7 · Win', 'Be the last mage standing. Spells crack and topple walls, break rocks, knock down or burn trees and blow up mana barrels. Stand still casting Earth to dig up cover.') +
    card('8 · Your equipment', `Tap ${k53('bag')} to open your gear; hold it for a quick look.`) +
    card('9 · Chests and the fallen', `${k53('use')} opens chests and takes tomes. A fallen mage drops its gear, scroll and Element Tome.`) +
    card('10 · Belt items', `Keys ${k53('item1')} ${k53('item2')} ${k53('item3')} ${k53('item4')} use draughts, elixirs and tools. Hold a throw to aim, let go to toss; ${k53('use')} swaps when full.`) +
    card('11 · Gear perks & wear', 'Blue gear may carry a perk; Gold and Red always do. Gear wears as you use it and fades a rarity at 0%. Mend it with a Mending Kit or the castle smithy\'s anvil.') +
    card('12 · Conditions', '<b>Frozen</b>: no moving or casting. <b>Rooted</b>: no moving. Your cape\'s <b>bubble</b> soaks hits and is back 15 s after it breaks (8 s with Quickmend). Health returns after 3 s unhurt.') +
    `</div>`;
}
/* the field guide: [icon, name, what it does] */
function guide53() {
  return [
    ['scroll', 'Element Tome', `A fallen mage drops it. ${k53('use')} takes its element.`],
    ['chest', 'Chests', 'Gear, belt items and draughts. Rare chests and Vaults hold more.'],
    ['cape', 'Magic Cape', 'A bubble that soaks hits; back 15 s after it breaks (8 s with Quickmend).'],
    ['hat', 'Hat', 'Stronger and faster spells; perks can lower costs, speed cooldowns or reveal nearby rivals.'],
    ['relic', 'Ring', 'Health or mana back faster; perks can refill mana on a kill or leech damage.'],
    ['boots', 'Boots', 'Run faster and fly cheaper; perks can speed up stamina recovery, boost jump or cut knockback.'],
    ['scroll', 'Spell scroll', 'All your spells stronger. Gold and Red unlock your ultimate.'],
    ['spring', 'Springs', 'Green heals; blue speeds up mana.'],
    ['boss', 'Bosses', 'First dimensional rift forms on the ground at 1:00, then every 5 minutes; it tears open 2 minutes later and the boss emerges.'],
    ['barrel', 'Mana barrel', 'Explodes when a spell hits it.']
  ].concat(typeof event25 === 'function' && event25() ? [['boss', 'Yule Thief (seasonal)', '1 Dec to 6 Jan: drops from a sleigh at 3:20 to rob chests. Defeat him to spill his sack.']] : []);
}
function howItems53() {
  return `<div class="ggrid">${guide53().map(([k, n, t]) => `<div class="ui-card flat gi"><canvas width="96" height="96" data-ic="${k}"></canvas><div><b>${n}</b><span>${t}</span></div></div>`).join('')}</div>`;
}
function howTab53(t) {
  HOWTAB53 = t;   /* (the two inner tabs of Settings · How to play) */
  uiTabOn($('howTabs'), t);
  $('howBody').innerHTML = t === 'items' ? howItems53() : howBasics53();
  for (const cv of $('howBody').querySelectorAll('canvas[data-ic]')) itemIcon53(cv, cv.dataset.ic);
}

/* ---------- item icons ---------- */
function itemIcon53(cv, k) {
  if (k === 'relic') { const c = cv.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.width); ringIcon95(c, cv.width, null); return; }   /* a ring (2170) */
  const c = cv.getContext('2d'), S = cv.width; c.clearRect(0, 0, S, S); c.save(); c.translate(S / 2, S / 2);
  const s = S * 0.4, glow = (col, r, a) => { const g = c.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, cssCol(col, a)); g.addColorStop(1, cssCol(col, 0)); c.fillStyle = g; c.fillRect(-r, -r, 2 * r, 2 * r); };
  const lin = (y0, y1, a, b) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
  c.lineJoin = 'round'; c.lineCap = 'round';
  switch (k) {
    case 'scroll': {   /* a scroll between two rods, the five rarities as dots */
      glow([0.6, 0.9, 0.6], s * 1.15, 0.35);
      c.fillStyle = lin(-s * 0.6, s * 0.6, '#fff3d0', '#d9b77a'); c.fillRect(-s * 0.55, -s * 0.62, s * 1.1, s * 1.24);
      c.fillStyle = '#7a4a22'; for (const y of [-0.68, 0.68]) { c.beginPath(); c.roundRect(-s * 0.72, s * y - s * 0.09, s * 1.44, s * 0.18, s * 0.09); c.fill(); }
      ['#62dc62', '#56a0ff', '#b878ff', '#ffc640', '#ff4a6b'].forEach((col, i) => { c.fillStyle = col; c.beginPath(); c.arc(-s * 0.38 + i * s * 0.19, s * 0.28, s * 0.075, 0, TAU); c.fill(); });
      c.strokeStyle = '#8a6a3a'; c.lineWidth = s * 0.06; c.beginPath(); c.moveTo(-s * 0.35, -s * 0.3); c.lineTo(s * 0.35, -s * 0.3); c.moveTo(-s * 0.35, -s * 0.08); c.lineTo(s * 0.2, -s * 0.08); c.stroke(); break;
    }
    case 'wand': case 'staff': case 'orb': glow(WCOL38, s * 1.1, 0.3); wpnGlyph11(c, s * 0.95, k, '#fff4d6', 'rgba(255,214,128,.95)'); break;
    case 'chest': {
      glow([1, 0.8, 0.3], s * 1.15, 0.3);
      c.fillStyle = lin(-s * 0.1, s * 0.6, '#9a6a3a', '#5b3a1c'); c.fillRect(-s * 0.72, -s * 0.05, s * 1.44, s * 0.66);
      c.fillStyle = lin(-s * 0.62, -s * 0.05, '#b07a42', '#7a4f26'); c.beginPath(); c.moveTo(-s * 0.72, -s * 0.05); c.quadraticCurveTo(-s * 0.72, -s * 0.62, 0, -s * 0.62); c.quadraticCurveTo(s * 0.72, -s * 0.62, s * 0.72, -s * 0.05); c.closePath(); c.fill();
      c.fillStyle = '#ffd46b'; for (const x of [-0.5, 0.42]) c.fillRect(s * x, -s * 0.6, s * 0.1, s * 1.2); c.fillRect(-s * 0.72, -s * 0.09, s * 1.44, s * 0.09);
      c.fillStyle = '#fff1b0'; c.beginPath(); c.roundRect(-s * 0.12, -s * 0.12, s * 0.24, s * 0.28, s * 0.05); c.fill(); break;
    }
    case 'crystal': {   /* a cut crystal (the weapon's icon on the equipment page, u54) */
      glow(MANA_COL, s * 1.1, 0.5);
      const L = cssCol(mixc(MANA_COL, [1, 1, 1], 0.55)), D = cssCol(mixc(MANA_COL, [0, 0, 0], 0.35)), C = cssCol(MANA_COL), w = 0.48;
      c.fillStyle = C; c.beginPath(); c.moveTo(0, -s * 0.85); c.lineTo(s * w, -s * 0.15); c.lineTo(0, s * 0.85); c.lineTo(-s * w, -s * 0.15); c.closePath(); c.fill();
      c.fillStyle = L; c.beginPath(); c.moveTo(0, -s * 0.85); c.lineTo(-s * w, -s * 0.15); c.lineTo(0, -s * 0.05); c.closePath(); c.fill();
      c.fillStyle = D; c.beginPath(); c.moveTo(0, s * 0.85); c.lineTo(s * w, -s * 0.15); c.lineTo(0, -s * 0.05); c.closePath(); c.fill(); break;
    }
    case 'cape': {
      glow([0.72, 0.45, 1], s * 1.1, 0.35); c.fillStyle = lin(-s * 0.7, s * 0.8, '#b98cff', '#5a2aa8');
      c.beginPath(); c.moveTo(-s * 0.28, -s * 0.72); c.lineTo(s * 0.28, -s * 0.72); c.quadraticCurveTo(s * 0.5, s * 0.1, s * 0.66, s * 0.78); c.quadraticCurveTo(0, s * 0.6, -s * 0.66, s * 0.78); c.quadraticCurveTo(-s * 0.5, s * 0.1, -s * 0.28, -s * 0.72); c.fill();
      c.fillStyle = '#ffd46b'; c.beginPath(); c.arc(0, -s * 0.66, s * 0.12, 0, TAU); c.fill(); break;
    }
    case 'hat': {
      glow([0.7, 0.55, 1], s * 1.1, 0.3); c.fillStyle = lin(-s * 0.9, s * 0.5, '#8d6bff', '#3d2690');
      c.beginPath(); c.ellipse(0, s * 0.52, s * 0.86, s * 0.2, 0, 0, TAU); c.fill();
      c.beginPath(); c.moveTo(-s * 0.42, s * 0.5); c.quadraticCurveTo(-s * 0.2, -s * 0.2, s * 0.1, -s * 0.62); c.quadraticCurveTo(s * 0.32, -s * 0.9, s * 0.62, -s * 0.72); c.quadraticCurveTo(s * 0.3, -s * 0.5, s * 0.42, s * 0.5); c.closePath(); c.fill();
      c.fillStyle = '#ffc640'; c.fillRect(-s * 0.4, s * 0.3, s * 0.82, s * 0.13); break;
    }
    case 'boots': {
      glow([0.6, 0.85, 1], s * 1.1, 0.3); c.fillStyle = lin(-s * 0.7, s * 0.7, '#a0763f', '#5a3a1a');
      c.beginPath(); c.moveTo(-s * 0.35, -s * 0.75); c.lineTo(s * 0.12, -s * 0.75); c.lineTo(s * 0.14, s * 0.15); c.quadraticCurveTo(s * 0.78, s * 0.2, s * 0.78, s * 0.62); c.lineTo(-s * 0.38, s * 0.62); c.closePath(); c.fill();
      c.strokeStyle = '#9fe0ff'; c.lineWidth = s * 0.08; c.beginPath(); c.moveTo(-s * 0.75, -s * 0.2); c.quadraticCurveTo(-s * 0.55, -s * 0.45, -s * 0.42, -s * 0.2); c.moveTo(-s * 0.82, s * 0.12); c.quadraticCurveTo(-s * 0.62, -s * 0.12, -s * 0.46, s * 0.12); c.stroke(); break;
    }
    case 'spring': {
      for (const [x, col] of [[-0.36, LIFE_COL34], [0.36, MANA_COL]]) { c.save(); c.translate(s * x, 0); glow(col, s * 0.7, 0.45); c.fillStyle = cssCol(col); c.beginPath(); c.moveTo(0, -s * 0.6); c.bezierCurveTo(s * 0.15, -s * 0.3, s * 0.36, -s * 0.05, s * 0.36, s * 0.15); c.arc(0, s * 0.15, s * 0.36, 0, Math.PI); c.bezierCurveTo(-s * 0.36, -s * 0.05, -s * 0.15, -s * 0.3, 0, -s * 0.6); c.fill(); c.restore(); }
      c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = s * 0.05; c.beginPath(); c.ellipse(0, s * 0.68, s * 0.8, s * 0.13, 0, 0, TAU); c.stroke(); break;
    }
    case 'surge': { glow(RUNE_COL, s * 1.15, 0.5); c.strokeStyle = '#ffcf4d'; c.lineWidth = s * 0.08; c.beginPath(); c.arc(0, 0, s * 0.72, 0, TAU); c.stroke(); c.fillStyle = '#fff2b0'; bolt(c, s, 0.95); break; }
    case 'boss': {   /* a horned head */
      glow([1, 0.3, 0.22], s * 1.15, 0.45); c.fillStyle = lin(-s * 0.6, s * 0.7, '#ff7a5a', '#8a1a12');
      c.beginPath(); c.moveTo(-s * 0.5, -s * 0.2); c.quadraticCurveTo(-s * 0.95, -s * 0.75, -s * 0.78, -s * 0.95); c.quadraticCurveTo(-s * 0.55, -s * 0.55, -s * 0.25, -s * 0.42); c.lineTo(s * 0.25, -s * 0.42); c.quadraticCurveTo(s * 0.55, -s * 0.55, s * 0.78, -s * 0.95); c.quadraticCurveTo(s * 0.95, -s * 0.75, s * 0.5, -s * 0.2);
      c.quadraticCurveTo(s * 0.62, s * 0.5, 0, s * 0.82); c.quadraticCurveTo(-s * 0.62, s * 0.5, -s * 0.5, -s * 0.2); c.fill();
      c.fillStyle = '#ffe14d'; for (const x of [-0.24, 0.24]) { c.beginPath(); c.ellipse(s * x, s * 0.05, s * 0.13, s * 0.07, x > 0 ? -0.4 : 0.4, 0, TAU); c.fill(); } break;
    }
    case 'barrel': {
      glow(MANA_COL, s * 1.1, 0.4); c.fillStyle = lin(-s * 0.7, s * 0.7, '#9a6a3a', '#5b3a1c'); c.beginPath(); c.ellipse(0, 0, s * 0.55, s * 0.75, 0, 0, TAU); c.fill();
      c.fillStyle = '#3a4a6a'; for (const y of [-0.42, 0.42]) c.fillRect(-s * 0.5, s * y - s * 0.05, s * 1.0, s * 0.1);
      c.fillStyle = cssCol(MANA_COL); c.beginPath(); c.arc(0, 0, s * 0.2, 0, TAU); c.fill(); break;
    }
  }
  c.restore();
}

/* ---------- Controls: click an action, press a key ---------- */
let CAP53 = null;   /* the action waiting for a key */
function buildCtrls53() {
  const row = (a, n, t) => `<div class="ui-row kr"><span class="ui-row-l"><b>${n}</b>${t ? `<small>${t}</small>` : ''}</span>${uiBtn(`<kbd>${keyHtml53(a)}</kbd>`, { k: 'sm kb', attrs: `data-act="${a}"` })}</div>`;
  const fixed = (n, k) => `<div class="ui-row kr fixed"><span class="ui-row-l"><b>${n}</b></span><span class="ui-btn sm kb"><kbd>${k}</kbd></span></div>`;
  const fpsRow = `<div class="kg cdisp99"><h4 class="ui-h">Display</h4><div class="ui-row kr fps99"><span class="ui-row-l"><b>Show FPS</b><small>always shown in the bottom-right corner</small></span><div id="selFps"></div></div></div>`;
  $('ctrlBody').innerHTML = BIND_UI53.map(([g, L], i) => `<div class="kg"><h4 class="ui-h">${g}</h4>${L.map(([a, n, t]) => row(a, n, t)).join('')}${i === 3 ? fixed('Look and aim', 'Mouse') + fixed('Turn the camera', '← → ↑ ↓') + fixed('Pause', 'Esc') : ''}</div>`).join('') + fpsRow;
  for (const b of $('ctrlBody').querySelectorAll('.kb[data-act]')) b.addEventListener('click', e => { e.stopPropagation(); capStart53(b.dataset.act); });
  UISEL.fps = [];
  uiSel('selFps', 'fps', [[0, 'Off', 'Hide the bottom-right FPS counter'], [1, 'On', 'Show FPS counter in the bottom-right corner']], () => G.opts.fps | 0);
}
function capStart53(a) {
  capEnd53(); CAP53 = a;
  const b = $('ctrlBody').querySelector(`.kb[data-act="${a}"]`); if (b) { b.classList.add('cap'); b.innerHTML = '<kbd>press a key…</kbd>'; }
  $('ctrlHint').textContent = 'Press a key or a mouse button · Esc cancels · Backspace clears';
}
function capEnd53() { if (!CAP53) return; CAP53 = null; if (MODAL53 && SETTAB53 === 'ctrl') buildCtrls53(); $('ctrlHint').textContent = 'Click an action, then press a key or a mouse button.'; }
function capTake53(code) {
  const a = CAP53; if (!a) return;
  CAP53 = null;
  const other = bindKey53(a, code);
  buildCtrls53(); refreshKeys53();
  $('ctrlHint').innerHTML = other ? `${esc(actName53(a))} is now <kbd>${esc(kn(a))}</kbd> · ${esc(actName53(other))} took <kbd>${esc(kn(other))}</kbd>` : `${esc(actName53(a))} is now <kbd>${esc(kn(a))}</kbd>`;
  const flash = x => { const b = $('ctrlBody').querySelector(`.kb[data-act="${x}"]`); if (b) b.classList.add('flash'); };
  flash(a); if (other) flash(other);
}
function actName53(a) { for (const [, L] of BIND_UI53) for (const r of L) if (r[0] === a) return r[1]; return a; }
/* the words that show a key in the menus (the Forge's tiles); the HUD reads kn() every frame */
function refreshKeys53() {
  for (const kb of document.querySelectorAll('#tree67 kbd')) kb.textContent = kn(kb.dataset.key);   /* (the Academy's rows) */
}
/* the keyboard and the mouse while the Controls screen waits for a key (before the game's own handlers) */
addEventListener('keydown', e => {
  if (CAP53) {
    e.preventDefault(); e.stopImmediatePropagation();
    if (e.code === 'Escape') { capEnd53(); return; }
    if (e.code === 'Backspace' || e.code === 'Delete') { capTake53(''); return; }
    const c = normKey53(e.code); if (!c || NOBIND53.test(c)) return;
    capTake53(c); return;
  }
  if (MODAL53 && e.code === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); closeModal53(); }
}, true);
screen83('window', () => !!MODAL53, () => {});   /* (KEYS83 — an open window keeps keys from the screens under it; its Escape is taken above, before anything) */
addEventListener('mousedown', e => {
  if (!CAP53) return;
  if (e.target.closest && e.target.closest('.ui-head, #ctrlFoot')) return;           /* the window's tabs, ✕ and Reset */
  const t = e.target.closest ? e.target.closest('.kb[data-act]') : null;
  if (t && t.dataset.act !== CAP53 && e.button === 0) return;                    /* another action: its click starts a new wait */
  e.preventDefault(); e.stopImmediatePropagation(); capTake53('Mouse' + e.button);
}, true);
addEventListener('mouseup', e => { if (e.button === 3 || e.button === 4) e.preventDefault(); }, true);   /* the side buttons never page the browser back or forward */
addEventListener('contextmenu', e => { if (MODAL53 && SETTAB53 === 'ctrl') e.preventDefault(); }, true);

/* ---------- the menu: wiring ---------- */
function setupMenu53() {
  buildNotes53();
  /* Settings · Game (Weather is driven dynamically by spells; Show FPS toggle lives in Controls) */
  const tierLbl99 = () => {
    const el = $('tierSpec99'); if (!el || typeof HW99 === 'undefined' || typeof TIERS99 === 'undefined') return;
    const T = TIERS99[HW99.active] || TIERS99.rec, gpuK = HW99.dedicated ? 'Dedicated GPU' : 'Any/iGPU';
    el.textContent = `${T.label} · PC: ${HW99.cores}c${HW99.mem ? '/' + HW99.mem + 'GB' : ''} · ${gpuK}`;
  };
  UISEL.tier = [];
  uiSel('selTier', 'tier', [
    ['auto', 'Auto', 'Automatically pick Minimum (2c/4GB), Recommended (4c/8GB + GPU), or Max (8c/16GB + GPU)'],
    ['min', 'Min', 'Minimum · 2 cores · 4 GB RAM · Any GPU (shadows 1024, post off, lighter grass/FX)'],
    ['rec', 'Rec', 'Recommended · 4 cores · 8 GB RAM · Dedicated GPU (shadows 2048, glow, crisp sharpening)'],
    ['max', 'Max', 'Max / Ultra · 8 cores · 16 GB RAM · Dedicated GPU (shadows 4096, lush grass, full sharpening & 4x MSAA)']
  ], () => G.opts.tier || 'auto', v => { G.opts.tier = v; if (typeof applyTier99 === 'function') applyTier99(v); tierLbl99(); saveOpts(); });
  tierLbl99();
  uiSel('selAim', 'aim', [[0, 'Off', 'Your aim is all yours'], [1, 'Light', 'A gentle pull toward the mage you aim at; your spells lead it when it runs'], [2, 'Strong', 'A firm pull toward the mage you aim at; your spells meet it where it runs']]);
  uiSel('selSnd', 'sound', [[false, 'Off', 'Silent'], [true, 'On', 'Music and effects']], () => SFX.on, v => { SFX.init(); SFX.setOn(v); saveOpts(); });
  const sl = $('optSens'); sl.value = G.opts.sens;
  sl.addEventListener('input', () => { G.opts.sens = +sl.value; sensLbl53(); saveOpts(); });
  sensLbl53();
  const sSfx = $('optSfx'), sAmb = $('optAmb');
  const volLbl = () => { $('sfxVal').textContent = Math.round(SFX.vol * 100) + '%'; $('ambVal').textContent = Math.round(SFX.ambVol * 100) + '%'; };
  sSfx.value = SFX.vol; sAmb.value = SFX.ambVol; volLbl();
  sSfx.addEventListener('input', () => { SFX.setVol(+sSfx.value); G.opts.sfxVol = SFX.vol; volLbl(); saveOpts(); });
  sAmb.addEventListener('input', () => { SFX.setAmbVol(+sAmb.value); G.opts.ambVol = SFX.ambVol; volLbl(); saveOpts(); });
  /* Accessibility & HUD scaling */
  uiSel('selRm', 'rm', [[0, 'Off', 'Full animations and motion'], [1, 'On', 'Calms UI motion, screen shake and heavy flashes']], () => G.opts.rm | 0, v => { G.opts.rm = v; applyAccess99(); saveOpts(); });
  uiSel('selCvd', 'cvd', [[0, 'Off', 'Default palette'], [1, 'Protanopia', 'Red-weak vision filter'], [2, 'Deuteranopia', 'Green-weak vision filter'], [3, 'Tritanopia', 'Blue-yellow-weak vision filter']], () => G.opts.cvd | 0, v => { G.opts.cvd = v; applyAccess99(); saveOpts(); });
  const wirePct = (id, outId, key, fmt) => {
    const el = $(id), out = $(outId); if (!el || !out) return;
    const sync = () => { el.value = G.opts[key]; out.textContent = fmt(G.opts[key]); };
    sync(); el.addEventListener('input', () => { G.opts[key] = optVal83(key, +el.value); out.textContent = fmt(G.opts[key]); applyAccess99(); saveOpts(); });
  };
  wirePct('optShake', 'shakeVal', 'shake', v => Math.round(v * 100) + '%');
  wirePct('optFlash', 'flashVal', 'flash', v => Math.round(v * 100) + '%');
  wirePct('optCvdStr', 'cvdStrVal', 'cvdStr', v => Math.round(v * 100) + '%');
  wirePct('optHudSc', 'hudScVal', 'hudSc', v => Math.round(v * 100) + '%');
  const fsB = $('btnFs'); if (fsB) fsB.addEventListener('click', () => { try { if (!document.fullscreenElement) { const r = document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); if (r && r.catch) r.catch(() => toast('Fullscreen blocked by browser')); } else if (document.exitFullscreen) { const r = document.exitFullscreen(); if (r && r.catch) r.catch(() => {}); } } catch (e) { toast('Fullscreen unavailable'); } });
  applyAccess99();
  /* the Settings window (the pause screen's; the menu's is its panel's Settings) */
  $('setBtn2').addEventListener('click', () => openModal53('game'));
  uiTabs($('setTabs'), setTab53); uiTabs($('howTabs'), howTab53);
  for (const b of document.querySelectorAll('[data-close]')) b.addEventListener('click', closeModal53);
  $('settings').addEventListener('mousedown', e => { if (e.target.id === 'settings' && !CAP53) closeModal53(); });   /* a click outside the window closes it */
  $('ctrlReset').addEventListener('click', () => { Object.assign(BIND, BIND_DEF); saveKeys53(); capEnd53(); buildCtrls53(); refreshKeys53(); $('ctrlHint').textContent = 'Back to the default keys.'; });
  wireData862();   /* (gameplay data — import, export, Settings) */
  refreshKeys53();
}
function sensLbl53() { $('sensVal').textContent = (+G.opts.sens).toFixed(2).replace(/0$/, '') + '×'; }

/* (v80-the menu flew low over the island past a dozen landmarks — flyCam53) */
//# sourceURL=game/9-ui/0710_v53_the-main-menu-settings-how.js

/* ===== 0460_v38_magic-learning-v68-the-academy.js · 9 UI, Screens & Sound ===== */ 'use strict';
/* ===== Your element and spells (v2): picked on the open island clearing — all ten elements (click one) and four slots ===== */
function tipText16(kind, name, ...lines) { return `<i>${kind}</i><b>${name}</b>` + lines.filter(Boolean).join('<br>'); }
const ARC38 = [['arcane', 'fire', 'frost', 'storm', 'nature'], ['shadow', 'light', 'wind', 'water', 'earth']];
const ON14 = EL11.slice();   /* all ten elements in play (yours, the rivals', the tomes) */
/* the passives: a right click that is one, or one of its own (v2.10: every element has one; their rules: PAS28, 6-spells/0690) */
const PAS99 = {
  arcane: [{ n: 'Spell Break', d: 'Pure mana: your Arcane hits deal +5 bonus damage to barriers and shields.' }],
  frost: [{ n: 'Chill', d: 'Your Ice attacks slow enemies by 20% for 2 s, even through bubbles.' }, { n: 'Snowflake Shield', d: 'Five snowflakes circle you (-5% damage taken); 1 regenerates every 8 s. Tap R to restore all 5 (30 s CD).', k: 'r' }],
  wind: [{ n: 'Wind Barrier', d: 'Always on: a soft wind round you gives your bubble +30 defense.', k: 'r' }],
  fire: [{ n: 'Ignition', d: 'Your Fire attacks burn foes for 2 damage/s for 2 s (4 total, skipping bubbles).' }],
  storm: [{ n: 'Shock', d: 'Attacks stack Static up to 5 (+2% damage per stack). If enemies are near (6 m), damage is shared equally.' }],
  nature: [{ n: 'Blossom', d: 'Attacks stack Buds on an enemy. On the 3rd stack it blossoms: deals 20% of the total of those 3 attacks and heals you 10% of that blossom damage.' }],
  shadow: [{ n: 'Soul Harvest', d: 'Each foe you finish yourself gives you 28 health back (not your summons\' kills).' }],
  light: [{ n: 'Blessed', d: 'Once you are 3 s unhurt, your health comes back 2.2× faster.' }],
  water: [{ n: 'Undertow', d: 'Soaked foes move 26% slower total (10% base + 18% Undertow) and take 20% more Storm & Frost damage.' }],
  earth: [{ n: 'Bedrock', d: 'On the ground you take 12% less damage.' }]
};
const RNAME99 = { wind: ['Tailwind', 'Dash 13 m, cutting foes you pass; two dashes, each back in 15 s.'] };   /* (a right click with a name and a line of its own) */

const PREP = { card: '' };   /* the slot whose card is open ('' none) */
/* Play: the circles and the slots, made once */
function prepShow() {
  const E = $('els');
  if (!E.children.length) {
    for (const el of ON14) {
      const b = document.createElement('button'); b.className = 'ec'; b.dataset.el = el; b.setAttribute('aria-label', ELEM[el].name); b.style.setProperty('--c', cssCol(ELEM[el].col));
      b.innerHTML = '<canvas width="96" height="96"></canvas>';
      b.addEventListener('click', () => pickEl(el)); E.appendChild(b);
    }
    $('slots').innerHTML = ['pas', 'l', 'r', 'q'].map(k => `<button class="sl ${k}" data-k="${k}" aria-label="${{ pas: 'Passive', l: 'Left click', r: 'Right click', q: 'Ultimate' }[k]}"><canvas width="108" height="140"></canvas></button>`).join('');
    $('slots').addEventListener('click', e => { const b = e.target.closest('.sl'); if (b) { slotCard(b.dataset.k === PREP.card ? '' : b.dataset.k); prev57(PREP.card); sfx('pick'); } });   /* (its card, and your mage shows it: 0720) */
  }
  prepFill();
  styleShow99();
}
function pickStyle99(id) {
  if (!STYLES99[id]) return;
  G.opts.style99 = id; saveOpts();
  const P = G.player;
  if (P && P.col) {
    applyStyle99(P.col, id);
    if (P.mesh) freeMage(P);
    P.mesh = buildMageMeshes(P.col); P.st69 = null; P.wpnObj = null; P.wpnEl = '';
    if (typeof equipWeapon11 === 'function') equipWeapon11(P);
    if (typeof off65 === 'function') off65(P);
    if (typeof off69 === 'function') off69(P);
  }
  sfx('pick'); styleFill99();
}
const STYLE_UI99 = { grp: 'all', q: '' };
function styleShow99() {
  const S = $('styles99'); if (!S) return;
  if (!S.children.length) {
    const head = document.createElement('div'); head.className = 'sthead99'; head.textContent = `Characters · ${STYLE_IDS99.length}`; S.appendChild(head);
    const tabs = document.createElement('div'); tabs.className = 'sttabs99';
    for (const [k, l] of [['all', 'All'], ['f', 'Heroines'], ['m', 'Heroes']]) {
      const tb = document.createElement('button'); tb.type = 'button'; tb.className = 'sttab99'; tb.dataset.g = k; tb.textContent = l;
      tb.addEventListener('click', () => { STYLE_UI99.grp = k; styleFilter99(); }); tabs.appendChild(tb);
    }
    S.appendChild(tabs);
    const srch = document.createElement('input'); srch.type = 'search'; srch.className = 'stsrch99'; srch.placeholder = 'Search 104…'; srch.setAttribute('aria-label', 'Search characters');
    srch.addEventListener('keydown', e => e.stopPropagation());
    srch.addEventListener('input', () => { STYLE_UI99.q = (srch.value || '').trim().toLowerCase(); styleFilter99(); });
    S.appendChild(srch);
    const list = document.createElement('div'); list.className = 'stlist99';
    for (const [grp, lbl] of [['f', 'Heroines'], ['m', 'Heroes']]) {
      const row = document.createElement('div'); row.className = 'strow99'; row.dataset.grp = grp;
      const tag = document.createElement('div'); tag.className = 'stlbl99'; tag.textContent = `${lbl} · ${STYLE_IDS99.filter(id => (STYLES99[id].group || 'f') === grp).length}`; row.appendChild(tag);
      for (const id of STYLE_IDS99) {
        const d = STYLES99[id]; if ((d.group || 'f') !== grp) continue;
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'st99'; b.dataset.st = id; b.dataset.g = grp; b.dataset.q = `${d.name} ${d.hStyle || ''} ${d.bodyCut || ''}`.toLowerCase();
        b.style.setProperty('--sc', d.dot);
        b.innerHTML = `<i></i>${esc(d.name)}`;
        b.addEventListener('click', () => pickStyle99(id));
        row.appendChild(b);
      }
      list.appendChild(row);
    }
    S.appendChild(list);
  }
  styleFilter99();
  styleFill99();
}
function styleFilter99() {
  const S = $('styles99'); if (!S || !S.querySelectorAll) return;
  const g = STYLE_UI99.grp, q = STYLE_UI99.q;
  for (const tb of S.querySelectorAll('.sttab99')) tb.classList.toggle('on', tb.dataset.g === g);
  for (const row of S.querySelectorAll('.strow99')) {
    const grpOk = g === 'all' || row.dataset.grp === g;
    let vis = 0;
    for (const b of row.querySelectorAll('.st99')) {
      const show = grpOk && (!q || (b.dataset.q || '').includes(q));
      b.style.display = show ? '' : 'none';
      if (show) vis++;
    }
    row.style.display = grpOk && vis > 0 ? '' : 'none';
  }
}
function styleFill99() {
  const S = $('styles99'); if (!S) return;
  const cur = curStyleId99();
  const btns = S.querySelectorAll ? S.querySelectorAll('.st99') : S.children;
  for (const b of btns) { const on = b.dataset.st === cur; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }
}
/* a circle clicked: your element */
function pickEl(el) {
  if (el === startEl38()) return;
  G.opts.startEl = el; saveOpts();
  sfx('pick'); myEl(); prepFill();
  if (G.state === 'prev') prev57(PREP.card);   /* (the preview plays on with your new picks) */
}
function prepFill() {
  const b = startEl38();
  for (const c of $('els').children) { const on = c.dataset.el === b; c.classList.toggle('on', on); c.setAttribute('aria-pressed', on ? 'true' : 'false'); }
  $('elName').textContent = ELEM[b].name; document.documentElement.style.setProperty('--el', cssCol(ELEM[b].col));
  slotCard(PREP.card);
}
/* the menu's boxes are the HUD's own (box14, at 2x): yours lit; the slot whose card is open lit; a mouse under the two clicks (v2.14) */
function prepDraw14() {
  const b = startEl38(), T = tree67(b), id = { l: BOOK38[b].l, r: BOOK38[b].r, q: T && T.x[0] ? T.x[0].id : '' };
  for (const e of $('els').children) { const on = e.dataset.el === b, c = e.firstChild.getContext('2d'); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, 48, 48); box14(c, 1, 1, 46, { on, line: on ? cssCol(ELEM[b].col, 0.92) : undefined }); c.translate(24, 24); elIcon18(c, 15, e.dataset.el); }
  for (const s of $('slots').children) {
    const k = s.dataset.k, on = k === PREP.card, c = s.firstChild.getContext('2d'), code = k === 'l' ? BIND.attack : k === 'r' ? BIND.support : k === 'q' ? BIND.ult : '';
    c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, 54, 70); box14(c, 1, 1, 52, { on, line: on ? cssCol(ELEM[b].col, 0.92) : undefined });
    if (k === 'pas') { c.save(); c.translate(27, 27); elIcon18(c, 18, b); c.restore(); c.save(); rrPath9410(c, 18, 54, 18, 16, 8); c.fillStyle = 'rgba(6,7,16,0.88)'; c.fill(); c.lineWidth = 1; c.strokeStyle = 'rgba(240,200,110,0.48)'; c.stroke(); c.fillStyle = '#f3d58e'; c.font = `800 9.5px ${THEME.font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('P', 27, 62.5); c.restore(); } else { IC = c; drawIcon(id[k], 27, 27, 18); IC = null; keyCap(code, 27, 62, null, c); }
  }
}
/* a slot clicked: its card — the name and one line (the hold too, for a left click) */
function slotCard(k) {
  PREP.card = k; const C = $('card');
  for (const s of $('slots').children) s.classList.toggle('on', s.dataset.k === k);
  prepDraw14();
  if (!k) { C.classList.add('hidden'); return; }
  const b = startEl38(), W = SHEET96[b], S = SHORT99[b]; let h;
  if (k === 'pas') { const L = PAS99[b] || []; h = L.length ? L.map(q => `<b>${esc(q.n)}</b>${esc(q.d)}`).join('') : '<b>No passive</b>'; }
  else {
    const x = k === 'q' ? 'x' : k, own = k === 'r' && RNAME99[b];
    h = `<b>${esc(own ? own[0] : W[x].n)}</b>${esc(own ? own[1] : S[x].hook)}`;
    if (k === 'l' && S.l.h) h += `<br>Hold: ${esc(HOLDHOOK99[b] || S.l.h.n)}`;
  }
  C.innerHTML = h; C.classList.remove('hidden');
}
/* your picks, on your mage aboard the waiting skyship: as the match's start sets them */
function myEl() {
  const P = G.player; if (!P || G.state !== 'menu') return;
  kit38(P); const r = rec862(P); if (r) r.el = startEl38();
}
/* your picks on a mage: element, spells, look (its orb in the element's colour) — the deck's mage, the preview's */
function kit38(m) { bookMage38(m); treeMage67(m); scrollTree95(m); restyle56(m); }
/* ---------- element icons: what each element looks like at a glance ---------- */
function elIcon18(c, s, el) {
  const k = ELEM[el].col, C = cssCol(k), L = cssCol(mixc(k, [1, 1, 1], 0.6)), D = cssCol(mixc(k, [0, 0, 0], 0.5));
  c.save(); c.scale(s, s); c.lineCap = 'round'; c.lineJoin = 'round';
  const halo = c.createRadialGradient(0, 0, 0, 0, 0, 1); halo.addColorStop(0, cssCol(k, 0.3)); halo.addColorStop(1, cssCol(k, 0)); c.fillStyle = halo; c.fillRect(-1, -1, 2, 2);
  const vg = (y0, y1, a, b) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
  const star = (x, y, r, n, inner) => { starPath(c, x, y, r, n, inner); c.fill(); };
  switch (el) {
    case 'arcane':   /* a four-point star and two small ones */
      c.fillStyle = vg(-0.85, 0.85, L, D); star(0, 0, 0.88, 4, 0.27); c.fillStyle = L; star(0.58, -0.52, 0.2, 4, 0.3); star(-0.56, 0.5, 0.15, 4, 0.3);
      c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 0.13, 0, TAU); c.fill(); break;
    case 'fire':   /* a flame with a hot core */
      c.fillStyle = vg(-0.85, 0.7, '#ff5a1f', '#ffd75a'); flame(c, 1.15, 1); c.save(); c.translate(0, 0.25); c.fillStyle = vg(-0.2, 0.35, '#ffb347', '#fff6c2'); flame(c, 0.55, 1); c.restore(); break;
    case 'frost':   /* a snowflake */
      c.shadowColor = C; c.shadowBlur = s * 0.25; c.strokeStyle = L; flake(c, 1.25); break;
    case 'storm':   /* a lightning bolt */
      c.shadowColor = C; c.shadowBlur = s * 0.3; c.fillStyle = vg(-0.85, 0.85, '#fffbd0', C); bolt(c, 1, 1.15); c.shadowBlur = 0; c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 0.04; c.stroke(); break;
    case 'nature':   /* two leaves on a stem */
      c.strokeStyle = D; c.lineWidth = 0.07; c.beginPath(); c.moveTo(-0.1, 0.85); c.quadraticCurveTo(-0.05, 0.2, 0.15, -0.2); c.stroke();
      c.fillStyle = vg(-0.85, 0.4, L, C); leaf(c, 0.12, -0.15, 0.8, -1.1); c.fillStyle = vg(-0.3, 0.6, C, D); leaf(c, -0.05, 0.3, 0.62, -2.4);
      c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 0.03; c.beginPath(); c.moveTo(0.12, -0.15); c.lineTo(0.12 + Math.cos(-1.1) * 0.7, -0.15 + Math.sin(-1.1) * 0.7); c.moveTo(-0.05, 0.3); c.lineTo(-0.05 + Math.cos(-2.4) * 0.52, 0.3 + Math.sin(-2.4) * 0.52); c.stroke(); break;
    case 'shadow':   /* a crescent moon, two stars in its dark */
      c.save(); c.beginPath(); c.rect(-1.3, -1.3, 2.6, 2.6); c.arc(0.34, -0.22, 0.6, 0, TAU, true); c.clip(); c.fillStyle = vg(-0.8, 0.8, L, D); c.beginPath(); c.arc(0, 0, 0.8, 0, TAU); c.fill(); c.restore();
      c.fillStyle = L; star(0.46, 0.12, 0.14, 4, 0.3); star(0.64, -0.42, 0.09, 4, 0.3); break;
    case 'light': {   /* a sun */
      c.fillStyle = cssCol(mixc(k, [1, 1, 1], 0.3)); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, r1 = i % 2 ? 0.68 : 0.92; c.beginPath(); c.moveTo(Math.cos(a - 0.13) * 0.42, Math.sin(a - 0.13) * 0.42); c.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); c.lineTo(Math.cos(a + 0.13) * 0.42, Math.sin(a + 0.13) * 0.42); c.closePath(); c.fill(); }
      const g = c.createRadialGradient(-0.1, -0.1, 0.02, 0, 0, 0.42); g.addColorStop(0, '#ffffff'); g.addColorStop(1, C); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 0.4, 0, TAU); c.fill(); break; }
    case 'wind': {   /* three gusts curling up */
      c.strokeStyle = L; c.lineWidth = 0.1; const gust = (y, x0, x1, r) => { c.beginPath(); c.moveTo(x0, y); c.lineTo(x1 - r, y); c.arc(x1 - r, y - r, r, Math.PI / 2, -Math.PI * 0.6, true); c.stroke(); };
      gust(-0.36, -0.85, 0.6, 0.22); gust(0.08, -0.6, 0.88, 0.25); gust(0.52, -0.9, 0.36, 0.18); break; }
    case 'water':   /* a drop */
      c.fillStyle = vg(-0.85, 0.85, L, D); c.beginPath(); c.moveTo(0, -0.88); c.bezierCurveTo(0.2, -0.5, 0.62, -0.1, 0.62, 0.22); c.arc(0, 0.22, 0.62, 0, Math.PI); c.bezierCurveTo(-0.62, -0.1, -0.2, -0.5, 0, -0.88); c.fill();
      c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 0.07; c.beginPath(); c.arc(0, 0.22, 0.42, Math.PI * 0.62, Math.PI * 0.95); c.stroke(); break;
    case 'earth':   /* a cracked boulder */
      c.fillStyle = vg(-0.55, 0.65, L, D); c.beginPath(); c.moveTo(-0.85, 0.62); c.lineTo(-0.6, -0.05); c.lineTo(-0.22, -0.52); c.lineTo(0.3, -0.42); c.lineTo(0.62, -0.02); c.lineTo(0.85, 0.62); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.moveTo(-0.22, -0.52); c.lineTo(0.3, -0.42); c.lineTo(0.05, 0.05); c.closePath(); c.fill();
      c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.moveTo(0.62, -0.02); c.lineTo(0.85, 0.62); c.lineTo(0.2, 0.62); c.lineTo(0.05, 0.05); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(40,20,5,.55)'; c.lineWidth = 0.035; c.beginPath(); c.moveTo(0.05, 0.05); c.lineTo(-0.15, 0.35); c.lineTo(-0.05, 0.62); c.stroke(); break;
  }
  c.restore();
}
//# sourceURL=game/9-ui/0460_v38_magic-learning-v68-the-academy.js

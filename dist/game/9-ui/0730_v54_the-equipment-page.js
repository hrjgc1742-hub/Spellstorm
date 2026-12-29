/* ===== 0730_v54_the-equipment-page.js · 9 UI, Screens & Sound ===== */ 'use strict';
/* ===== The equipment page (Tab) ===== */

/* ---------- opening and closing ---------- */
const EQ54 = { open: false, pin: false, down: 0, skipUp: false, sig: '', arm: null, armT: 0, tipKey: null, mx: 0, my: 0 };
const EQ_TAP54 = 280;   /* ms: a press shorter than this is a tap */
function eqCan54() { const p = G.player; return inGame() && !G.paused && !G.endShown && !!p && !!p.load && p.state !== 'dead' && G.state !== 'dead' && G.state !== 'won'; }
function bagDown54() {
  if (EQ54.pin) { eqClose54(true); EQ54.skipUp = true; return; }   /* the key again: close */
  EQ54.skipUp = false;
  if (!eqCan54()) return;
  if ((G.opts.bag | 0) === 2) eqPin54(); else eqShow54();
  EQ54.down = performance.now();   /* timed after the page is drawn (drawing the 3D mage must not turn a tap into a hold) */
}
function bagUp54() {
  if (EQ54.skipUp) { EQ54.skipUp = false; return; }
  if (!EQ54.open || EQ54.pin) return;
  if ((G.opts.bag | 0) === 0 && performance.now() - EQ54.down < EQ_TAP54) eqPin54(); else eqClose54(false);
}
function eqShow54() {
  EQ54.open = true; $('equip').classList.remove('hidden');
  const p = G.player, s = eqSig54(p); if (s !== EQ54.sig) { EQ54.sig = s; eqRender54(p); }
}
function eqPin54() {
  EQ54.pin = true; eqShow54(); $('equip').classList.add('pin');
  mouse.l = mouse.r = false; keys[BIND.attack] = keys[BIND.support] = false;   /* (a held click doesn't keep casting) */
  if (document.pointerLockElement) document.exitPointerLock();                /* (pointerlockchange leaves the game running) */
  EQ54.sig = ''; eqFrame54(G.player);   /* (the pinned page has Drop buttons) */
}
function eqClose54(relock) {
  const was = EQ54.pin;
  if (!EQ54.open && !was) return;
  EQ54.open = EQ54.pin = false; EQ54.arm = null; uiTipHide();
  const el = $('equip'); el.classList.add('hidden'); el.classList.remove('pin');
  if (was && relock && eqCan54() && !G.noLock) requestLock();
}
/* every frame (drawHUD): close it when it can't stay open; redraw it when something you carry changed */
function eqFrame54(p) {
  if (!EQ54.open) return;
  if (!eqCan54()) { eqClose54(false); return; }
  if (!EQ54.pin && !isHeld('bag')) { eqClose54(false); return; }   /* (a key let go while the window was away) */
  if (EQ54.arm && performance.now() > EQ54.armT) EQ54.arm = null;
  const s = eqSig54(p); if (s !== EQ54.sig) { EQ54.sig = s; eqRender54(p); }
}
function eqSig54(p) {
  const g = p.gear16 || {};
  return [bookOf38(p), picksUsed67(p), bubDown76(p) ? 1 : 0, p.t67 ? SLOT67.map(k => p.t67[k].join()).join() : '', g.cape | 0, g.hat | 0, g.relic | 0, g.rk || '', g.boots | 0, p.bookT | 0, p.u68 ? p.u68.own.join() : '-', p.kills | 0,
    p.load.basic, p.load.combo, p.maxHp, p.maxMana, EQ54.pin ? 1 : 0, EQ54.arm || '',
    kn('attack'), kn('support'), kn('ult'), kn('use'), kn('bag'), beltSig25(p)].join('|');
}

/* ---------- the numbers (each line says where the game keeps it) ---------- */
function dmgParts54(p) {   /* the caster's multipliers, in the order damage() applies them (, step 3) */
  const L = [], g = p.gear16 || {};
  if (g.hat) L.push(['Hat', 1 + TIER16[g.hat].v]);
  if (p.bookT) L.push(['Spell scroll', scrS99(p.bookT)]);   /* (the scroll is your strongest multiplier since v99) */
  return L;   /* (each mode's phase adds its own damage — the tree rows say how much) */
}
const x54 = k => '×' + (Math.round(k * 100) / 100).toFixed(2).replace(/0$/, '').replace(/\.0$/, '');
function manaRate54(p) { const g = p.gear16 || {}; return MANA_RATE * (1 + (g.relic ? ringMana95(g.relic, g.rk) : 0)); }   /* (i_main updateStatus · g16 regen34) */
const ICONS54 = { cape: 'cape', hat: 'hat', relic: 'relic', boots: 'boots', ultscroll: 'scroll' };
const SLOTTXT54 = {
  cape: ['Magic Cape', 'a bubble of 100', `Your bubble: 100 on every cape, soaking the hits on you until it breaks (back 15 s later). Its rarity is its defense — Green 0 · Blue 11 · Violet 25 · Gold 43 · Red 67: a hit drains it by 100 / (100 + defense) of itself, so it soaks 100 · 111 · 125 · 143 · 167.`],
  hat: ['Hat', 'more damage, faster spells', 'Your spells deal more damage and fly faster: Green +10% / +10% · Blue +12.5% / +11.25% · Violet +15% / +12.5% · Gold +17.5% / +13.75% · Red +20% / +15%. Beams and spells on the ground get the damage.'],
  relic: ['Ring', 'health or mana back', 'Ring of Life: health back 3 to 5 a second, 2.6 to 1 s after a hit. Ring of Mana: +15% to +30% mana regen. Omni Ring: 60% of both. Green to Red.'],
  boots: ['Boots', 'a faster run, cheaper flight', 'You run 3 · 6 · 9 · 12 · 15% faster, and flying costs 18 · 14.5 · 11 · 8 · 6 mana a second (22 without). Everyone flies as high as their mana lasts, up to the sky (70 m).']
};
const FIND54 = 'Found in chests, dropped by monsters and fallen mages, and lying round the island (a beam of light marks each one). A better piece goes on by itself; your old one drops.';

/* ---------- the page ---------- */
function eqRender54(p) {
  if (!p || !p.load) return;
  const el = bookOf38(p), g = p.gear16 || newGear16();
  /* compact horizontal gear icon strip (hover any tile for full stats & perk details) */
  const slot = (k, cls, rar, col, name, extra, drop) => `<div class="ui-card slot${cls || ' on'}" data-tip="${k}" style="--c:${col}"><canvas data-ic="${k}" width="92" height="92"></canvas><i>${rar}</i><b>${name}</b>${extra || ''}${drop && EQ54.pin ? uiBtn(EQ54.arm === k ? '?' : 'Drop', { k: 'xs danger drop' + (EQ54.arm === k ? ' on' : ''), attrs: `data-drop="${k}" aria-label="${EQ54.arm === k ? 'Confirm drop' : 'Drop ' + name}"` }) : ''}</div>`;
  const gearSlot = k => {
    const tt = g[k] || 0, S = SLOTTXT54[k];
    if (!tt) return slot(k, ' empty', 'Empty', '#7d7499', S[0], '', false);
    const R = TIER16[tt], pk = perk25(p, k);
    return slot(k, '', R.name, R.css, S[0], durHtml25(durOf25(p, k)) + (pk ? '<u class="pk99" title="Has perk"></u>' : ''), true);
  };
  const bt = p.bookT | 0, sWpn = bt >= 1 ? slot('ultscroll', '', TIER16[bt].name, TIER16[bt].css, 'Scroll', '', false) : slot('ultscroll', ' empty', 'None', '#7d7499', 'Scroll', '', false);
  /* clean 2x2 spell summary */
  const sp = SP[p.load.basic], sc = SP[p.load.combo], HW = holdWords9413(el), H = { n: HW ? HW.n : holdName76(p), s: HW ? lineHtml9412(HW.d, step9412(p, 'l')) : esc(cap38(laser85(p) ? lzK85(p).line : 'hold to charge')) }, U = ultOwned68(p) ? ultOf(p) : { name: 'Locked', desc: 'Gold or Red scroll unlocks' };
  const row = (k, key, ic, name, sub, line) => `<div class="ui-card krow ${k}" data-tip="${k}"><canvas data-ic="${ic}" width="76" height="76"></canvas><div><b><kbd>${key}</kbd>${esc(name)}<small>${sub}</small></b><span>${line}</span></div></div>`;
  const W9 = WORDS9412[el] || null, wl = k => W9 ? lineHtml9412(W9[k].d, step9412(p, k)) : '';
  const kit = row('tap', keyHtml53('attack'), 'k:' + p.load.basic, sp.name, 'tap', W9 ? wl('l') : esc(sp.desc)) +
    row('hold', keyHtml53('attack'), 'hold', H.n, 'hold', H.s) +
    row('combo', keyHtml53('support'), 'k:' + p.load.combo, sc.name, 'support', W9 ? wl('r') : esc(sc.desc)) +
    row('ult', keyHtml53('ult'), 'ult', U.name, 'ult', W9 && ultOwned68(p) ? wl('x') : esc(U.desc || ''));
  /* five crisp stat tiles */
  const dk = dmgParts54(p).reduce((a, q) => a * q[1], 1), tile = (k, h, big) => `<div class="ui-card flat st" data-tip="${k}"><i>${h}</i><b>${big}</b></div>`;
  const sum = tile('t:dmg', 'Damage', dk > 1.0001 ? `+${Math.round((dk - 1) * 100)}%` : '+0%') + tile('t:hp', 'Health', `${p.maxHp}`) + tile('t:shield', 'Bubble', p.shieldMax > 0 ? `${p.shieldMax}` : '—') + tile('t:mana', 'Mana', `${p.maxMana}`) + tile('t:fly', 'Flight', `${FLY40[g.boots | 0].cost}/s`);
  $('eqBody').innerHTML =
    `<section><h3 class="ui-h">Gear<small>hover for details</small></h3><div class="eqgear">${gearSlot('hat')}${gearSlot('cape')}${gearSlot('relic')}${gearSlot('boots')}${sWpn}</div></section>` +
    `<section><h3 class="ui-h th">Spells</h3><div class="eqkit">${kit}</div></section>` +
    `<section><h3 class="ui-h th">Belt</h3>${beltPage25(p)}</section>` +
    `<section><h3 class="ui-h th">Stats</h3><div class="eqsum">${sum}</div></section>`;
  for (const cv of $('equip').querySelectorAll('canvas[data-ic]')) icon54(cv, cv.dataset.ic, p);
  uiTipRefresh();
  try {
    const S = el && SHORT99[el];
    if (S) {
      const set = (k, html, name) => {
        const R = document.querySelector(`.krow.${k}`); if (!R) return;
        const sp2 = R.querySelector('div > span'); if (sp2) sp2.innerHTML = html;
        if (name) { const b = R.querySelector('div > b'); const tn = b && [...b.childNodes].find(n => n.nodeType === 3); if (tn) tn.nodeValue = name; }
      };
      set('tap', esc(S.l.hook));
      if (S.l.h) set('hold', esc(HOLDHOOK99[el] || S.l.hook), S.l.h.n);
      const RN = RNAME99[el]; set('combo', esc(RN ? RN[1] : S.r.hook), RN ? RN[0] : null);
      if (ultOwned68(p)) set('ult', esc(S.x.hook));
    }
  } catch (e) { console.error(e); }
}

/* ---------- icons ---------- */
function icon54(cv, k, p) {
  if (k === 'relic') { const c = cv.getContext('2d'), g = (p && p.gear16) || {}; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.width); ringIcon95(c, cv.width, g.relic ? g.rk : null); return; }   /* a ring (2170) */
  const c = cv.getContext('2d'), S = cv.width; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, S, S);
  if (k.startsWith('k:')) { drawIconTo(cv, k.slice(2)); return; }
  if (k.startsWith('i:')) { itemIcon25(c, k.slice(2), S); return; }   /* a belt item (0395) */
  const g = p.gear16 || {};
  switch (k) {
    case 'wpn': itemIcon53(cv, 'crystal'); return;
    case 'relic': {   /* the star of the field guide, its heart in Life green or Mana blue */
      itemIcon53(cv, 'relic'); if (!g.relic) return;
      const col = g.rk === 'life' ? LIFE_COL34 : MANA_COL, s = S * 0.4, gr = c.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, s * 0.5);
      gr.addColorStop(0, '#fff'); gr.addColorStop(0.45, cssCol(col)); gr.addColorStop(1, cssCol(col, 0.9)); c.fillStyle = gr; c.beginPath(); c.arc(S / 2, S / 2, s * 0.27, 0, TAU); c.fill(); return;
    }
    case 'hold': {   /* the tap's icon inside a ring that fills: "hold it" */
      drawIconTo(cv, p.load.basic); const r = S * 0.44; c.lineCap = 'round';
      c.lineWidth = S * 0.06; c.strokeStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.arc(S / 2, S / 2, r, 0, TAU); c.stroke();
      c.strokeStyle = cssCol(mixc(ELEM[charmEl21(p)].col, [1, 1, 1], 0.35)); c.beginPath(); c.arc(S / 2, S / 2, r, -Math.PI / 2, Math.PI * 0.9); c.stroke(); return;
    }
    case 'block': {   /* the HUD's block button: a curved arrow turning back */
      const x = S / 2, y = S / 2, k2 = S / 44; c.strokeStyle = '#ffe2a0'; c.lineWidth = 2.6 * k2; c.lineCap = 'round';
      c.beginPath(); c.arc(x, y + k2, 11 * k2, Math.PI * 1.15, Math.PI * 2.1); c.stroke();
      c.fillStyle = '#ffe2a0'; c.beginPath(); c.moveTo(x - 10 * k2, y - 8 * k2); c.lineTo(x - 10.5 * k2, y + 1.6 * k2); c.lineTo(x - 1.6 * k2, y - 2.4 * k2); c.closePath(); c.fill(); return;
    }
    case 'ult': {
      const col = ELEM[ultElem(p)].col, gr = c.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S * 0.5); gr.addColorStop(0, cssCol(col, 0.55)); gr.addColorStop(1, cssCol(col, 0));
      c.fillStyle = gr; c.fillRect(0, 0, S, S); c.fillStyle = cssCol(mixc(col, [1, 1, 1], 0.25)); starPath(c, S / 2, S / 2, S * 0.36, 5, 5 / 12); c.fill(); return;
    }
    default: itemIcon53(cv, ICONS54[k] || k);
  }
}

/* the recharge a cast really sets */
function realCd77(m, slot) {
  const id = m.load && m.load[slot], s = SP[id]; if (!s) return 0;
  const lv = (m.lv && m.lv[slot]) || 1, w = isP66(id) ? null : weaponOf(m);
  if (slot === 'basic' && w === 'wand' && LCK78[id]) return lcCd78(m) * (typeof lcd88 === 'function' ? lcd88(m, id) : 1);   /* the left click's own pace */
  return s.cd * (LV_CD[lv - 1] || 1) * (w === 'wand' ? (slot === 'basic' ? 0.6 : slot === 'combo' ? 0.8 : 0.9) : 1);
}

/* ---------- the long story of whatever you point at ---------- */
/* a tip's text: the spell sheet's cards over the texts (tap, right click, hold, ultimate and the Tab page's rows: 2180; the hold's own lines: 2240) */
function tipTxt54(k) {
  let h = tipBase54(k);
  const p = G.player, el = p && bookOf38(p);
  { const S = el && SHEET96[el];
    const sk = { tap: 'l', combo: 'r', ult: 'x', hold: 'h' }[k];
    if (S && sk && h) {
      const foot = (String(h).match(/<small>([\s\S]*)<\/small>$/) || [])[1] || '';
      const card = (kind, title, body, ft) => `<i>${kind}</i><b>${title}</b>${body}${ft ? `<small>${ft}</small>` : ''}`;
      if (sk === 'h') { const H = S.l.h || { n: '', d: '' }; h = card(`Hold ${esc(kn('attack'))}`, esc(H.n || S.l.n), `<span class="sw9412 sw96"><span class="sd9412">${line96(el, H.d, liveP96(el))}</span></span>`, foot); }
      else if (sk === 'x' && !ultOwned68(p)) h = card(`${esc(kn('ult'))} · ultimate`, esc(S.x.n), sheet96(el, 'x', { p: null }), 'Locked — a Gold or Red spell scroll (chests, vaults, landmarks, fallen mages) unlocks the whole of it.');
      else {
        const kind = sk === 'l' ? `${esc(kn('attack'))} · attack` : sk === 'r' ? `${esc(kn('support'))} · support` : `${esc(kn('ult'))} · ultimate`;
        h = card(kind, esc(S[sk].n) + (S[sk].pas ? '<span class="tag9412">passive</span>' : ''), sheet96(el, sk), foot);
      }
    }
  }
  { const S = el && SHORT99[el];
    if (k === 'hold' && S && S.l.h && h) {
      const W = SHEET96[el].l, nm = S.l.h.n || W.n, pp = liveP96(el);
      h = `<i>Hold ${esc(kn('attack'))}</i><b>${esc(nm)}</b><span class="sw9412 sw96 sh99"><span class="bl99">${S.l.h.b.map(b => `<span>${line96(el, b, pp)}</span>`).join('')}</span></span>`;
    }
  }
  return h;
}
function tipBase54(k) {   /* (the texts under the spell sheet's cards: tipTxt54) */
  const p = G.player; if (!p || !p.load) return '';
  const g = p.gear16 || newGear16(), el = bookOf38(p);
  const card = (kind, title, body, foot) => `<i>${kind}</i><b>${title}</b>${body}${foot ? `<small>${foot}</small>` : ''}`;
  const sec = v => (Math.round(v * 10) / 10) + ' s';
  if (k === 'ultscroll') { const bt = p.bookT | 0; return card('Spell scroll', bt ? `${TIER16[bt].name} scroll` : 'None yet', (bt ? `${scrollWords95(bt)}. ` : 'Each rarity adds to both your spells. ') + scrollTable95(), 'Chests, vaults, bosses, landmarks and fallen mages; walk over a rarer one and it is yours (yours drops).'); }
  if (SLOTTXT54[k]) {
    const S = SLOTTXT54[k], tt = g[k] || 0;
    if (!tt) return card('Empty slot', S[0], S[2], FIND54);
    const R = TIER16[tt]; return card(`${S[0]} · ${R.name}`, `${R.name} ${gearName16(k, g.rk)}`, `${cap38(GEAR16[k].what(R.v, tt, g.rk))}. ${S[2]}`, `A better one goes on by itself; this one drops.${EQ54.pin ? ' Drop leaves it at your feet: it stays there until you have walked away from it once.' : ''}`);
  }
  if (k === 'tap' || k === 'combo') {
    const slot = k === 'tap' ? 'basic' : 'combo', s = SP[p.load[slot]], cost = s.cost, cd = realCd77(p, slot);   /* (the recharge a cast really sets, not the bare spell number) */
    const sk = k === 'tap' ? 'l' : 'r', body = WORDS9412[el] ? spellHtml9412(el, sk, step9412(p, sk)) : esc(s.desc) + '.';   /* (its one description — II and III grey until you have them) */
    return card(k === 'tap' ? `${esc(kn('attack'))} · tap` : `${esc(kn('support'))} · support`, esc(s.name) + (WORDS9412[el] && WORDS9412[el][sk].pas ? '<span class="tag9412">passive</span>' : ''), body, k === 'combo' ? rCard844(p) : `${Math.round(cost)} mana · ${cd < 1 ? sec(cd) + ' between casts' : 'ready every ' + sec(cd)}`);   /* (the right click costs no mana; its cooldown starts when it ends) */
  }
  if (k === 'hold' && p.path66 && holdWords9413(el)) { const HW = holdWords9413(el); return card(`Hold ${esc(kn('attack'))}`, esc(HW.n), `<span class="sw9412"><span class="sd9412">${lineHtml9412(HW.d, step9412(p, 'l'))}</span></span>`, laser85(p) ? esc(lzK85(p).cost) : `Charging costs ${Math.round(chargeCostBase(p, 'basic'))} to ${Math.round(chargeCostBase(p, 'basic') * (1 + CHG_COST.basic))} mana and slows you a little.`); }   /* (its own line) */
  if (k === 'hold' && p.path66 && laser85(p)) return card(`Hold ${esc(kn('attack'))}`, esc(holdName76(p)), esc(lzK85(p).card), esc(lzK85(p).cost));   /* (Arcane's hold is the laser) */
  if (k === 'hold' && p.path66) return card(`Hold ${esc(kn('attack'))}`, esc(holdName76(p)), 'Hold to charge your left click: the longer you hold (up to 0.5 s, in five stages), the bigger it gets — at full about as hard as a tap.', `Charging costs ${Math.round(chargeCostBase(p, 'basic'))} to ${Math.round(chargeCostBase(p, 'basic') * (1 + CHG_COST.basic))} mana and slows you a little.`);   /* (a hold kept its numbers when the tap became slower and harder) */
  if (k === 'ult') { if (!ultOwned68(p)) return card(`${esc(kn('ult'))} · ultimate`, 'Locked', 'Pick up a Gold or Red spell scroll (chests, vaults, landmarks, fallen mages) to choose one of your element\'s three ultimates.', 'The others merge into it later: 5 eliminations, then 10.'); const U = ultOf(p), d = U.desc || ''; return card(`${esc(kn('ult'))} · ultimate · ${PHN67[step9412(p, 'x')]}`, esc(U.name), WORDS9412[el] ? spellHtml9412(el, 'x', step9412(p, 'x')) : esc(d && !/[.!]$/.test(d) ? d + '.' : d), `Back 60 s after it has run its course: the ring round ${esc(kn('ult'))} fills as it comes back.`); }
  if (k === 't:dmg') { const P = dmgParts54(p), dk = P.reduce((a, q) => a * q[1], 1); return card('What it adds up to', 'Damage', P.length ? `Every hit you land is multiplied: ${P.map(q => `${q[0].toLowerCase()} ${x54(q[1])}`).join(', ')} — <u>${x54(dk)}</u> in all.` : 'Nothing adds to your damage yet.', `A Hat ×${(1 + HAT95.dmg[1]).toFixed(2)}–${(1 + HAT95.dmg[5]).toFixed(2)}; a spell scroll ×${scrS99(1).toFixed(2)}–${scrS99(5).toFixed(2)} on your left and right click (your ultimate from Gold).`); }   /* (the hat's numbers since v95.3, the scroll's since no phases) */
  if (k === 't:shield') return card('What it adds up to', 'Bubble', p.shieldMax > 0 ? `100 from your Magic Cape; its defense ${def95(p)} makes it soak ${100 + def95(p)}. Each hit cracks it; drained, it shatters and is back whole 15 s later. Cracked, it mends 4 a second (14 while your mana is full) once you stop taking hits.` : 'You have no bubble: a Magic Cape gives one — 100, with defense by its rarity.', `Defense: ${DEF95.slice(1).join(' · ')} (Green to Red). The storm ignores it. Arcane hits deal +5 bonus damage to barriers and shields.`);
  if (k === 't:hp') return card('What it adds up to', 'Health', `${p.maxHp} health. It comes back ${+hpBack95(p).toFixed(2)} a second once you have gone ${+hpWait95(p).toFixed(1)} s without being hurt${g.relic && g.rk !== 'mana' ? ` (your ${esc(relicName16(g.rk))})` : ''}.`, 'A Life Spring heals 6 a second while you stand in it.');
  if (k === 't:mana') return card('What it adds up to', 'Mana', `${p.maxMana} mana, refilling ${+manaRate54(p).toFixed(1)} a second, 0.5 s after you last used it${g.relic && g.rk !== 'life' ? ` (your ${esc(relicName16(g.rk))} adds ${Math.round(ringMana95(g.relic, g.rk) * 100)}%)` : ''}. ${p.shieldMax > 0 ? 'While your bubble is full, mana refills 4 a second faster.' : ''}`, 'No mana comes back while you fly. A Mana Spring doubles the refill.');
  if (k === 't:fly') { const F = fly40(p); return card('What it adds up to', 'Flight', `Flying costs ${F.cost} mana a second${(g.boots | 0) ? ` (${Math.round((1 - F.cost / FLY40[0].cost) * 100)}% less than without boots)` : ''}; you climb until your mana runs out or you reach the sky (${SKY95.top} m).`, SLOTTXT54.boots[2]); }
  return '';
}

/* ---------- dropping ---------- */
const DROP54 = [];   /* gear you dropped: it waits until you have walked away from it once */
function dropSlot54(m, k) {
  if (!m || m.state !== 'alive') return false;
  const g = m.gear16, t = g && g[k]; if (!t || !GEAR16[k]) return false;
  const L = spawnGear16(k, t, m.pos.x, m.pos.z, m.pos.y + 1.2, true, g.rk, perk25(m, k), durOf25(m, k)); L.mine54 = m; DROP54.push(L);
  g[k] = 0; g.pk[k] = null; g.dur[k] = 100; if (k === 'relic') g.rk = null;
  if (k === 'cape') m.shieldMax = m.shield = 0;
  regear39(m);   /* the hat and boots come off the model; the cape stops drawing (y39) */
  if (m.isPlayer) sfx('denied');
  return true;
}
function tickDrop54() {
  for (let i = DROP54.length - 1; i >= 0; i--) {
    const L = DROP54[i], m = L.mine54;
    if (!L.alive || !m || m.state !== 'alive' || hyp(L.x - m.pos.x, L.z - m.pos.z) > 3.2) { L.mine54 = null; DROP54.splice(i, 1); }
  }
}

/* ---------- your gear on the HUD (Options · Gear on screen) ---------- */
const GHUD54 = new Map();
function ghudIcon54(slot, rk, S) {
  const key = `${slot}|${rk || ''}|${S}|${HDPR}`; let cv = GHUD54.get(key);
  if (!cv) { cv = document.createElement('canvas'); cv.width = cv.height = Math.ceil(S * HDPR); icon54(cv, slot, { gear16: { relic: slot === 'relic' && rk ? 1 : 0, rk } }); GHUD54.set(key, cv); }
  return cv;
}
function gearHud54(p, x0, bottomY) {
  /* single vertical column of larger rarity-framed gear icons only (no backing strip) */
  const g = p.gear16 || newGear16(), S = 40, gap = 5, slots = g.relic ? ['staff', 'hat', 'boots', 'cape', 'relic'] : ['staff', 'hat', 'boots', 'cape'];
  const y0 = Math.round(bottomY - slots.length * S - (slots.length - 1) * gap);
  slots.forEach((k, i) => {
    const wpn = k === 'staff', t = wpn ? 1 : g[k] || 0, bx = Math.round(x0), y = y0 + i * (S + gap);
    box14(hx, bx, y, S, { line: t ? (wpn ? 'rgba(240,200,110,0.88)' : TIER16[t].css) : 'rgba(240,200,110,0.38)', dim: !t });
    hx.globalAlpha = t ? 1 : 0.34; hx.drawImage(ghudIcon54(k, k === 'relic' && t ? g.rk : null, S - 8), bx + 4, y + 4, S - 8, S - 8); hx.globalAlpha = 1;
    if (t && !wpn) {
      const d = durOf25(p, k);
      if (d < 100) { hx.fillStyle = 'rgba(0,0,0,0.72)'; hx.fillRect(bx + 4, y + S - 6, S - 8, 3); hx.fillStyle = d > 50 ? '#7dea8a' : d > WEAR25.warn ? '#ffcf6b' : '#ff6b6b'; hx.fillRect(bx + 4, y + S - 6, (S - 8) * d / 100, 3); }
      if (perk25(p, k)) { hx.fillStyle = '#fff3c4'; dia13(bx + S - 6, y + 6, 3); }
    }
  });
}

/* ---------- wiring (once, from setupMenu53) ---------- */
function setupEquip54() {
  const bag = [[0, 'Tap or hold', 'Tap: it stays open and the mouse is yours · hold: a quick look'], [1, 'Hold', 'It shows only while you hold the key'], [2, 'Toggle', 'Press to open it, press again to close it']];
  uiSel('selBag', 'bag', bag, () => G.opts.bag | 0);   /* in Settings only */
  const E = $('equip');
  const eqAct99 = (target) => {
    if (!EQ54.pin) return;
    if (target.id === 'eqX') { eqClose54(true); return; }
    const d = target.closest && target.closest('[data-drop]');
    if (d) {
      const k = d.dataset.drop;
      if (EQ54.arm === k && performance.now() <= EQ54.armT) { EQ54.arm = null; dropSlot54(G.player, k); }
      else { EQ54.arm = k; EQ54.armT = performance.now() + 3000; }
      EQ54.sig = ''; eqFrame54(G.player);
    }
  };
  E.addEventListener('mousedown', e => {
    if (!EQ54.pin) return;
    if (e.target === E) { e.preventDefault(); eqClose54(true); return; }
    if (e.button === 0 && (e.target.id === 'eqX' || (e.target.closest && e.target.closest('[data-drop]')))) { e.preventDefault(); eqAct99(e.target); }
  });
  E.addEventListener('click', e => {
    if (!EQ54.pin || e.detail > 0) return;   /* keyboard Enter/Space activation (mouse handled on mousedown) */
    eqAct99(e.target);
  });
  uiTipOn(E, '[data-tip]', t => EQ54.pin ? tipTxt54(t.dataset.tip) : '', { at: 'mouse' });   /* (the pinned page's tips follow the mouse) */
  E.addEventListener('contextmenu', e => e.preventDefault());
}
//# sourceURL=game/9-ui/0730_v54_the-equipment-page.js

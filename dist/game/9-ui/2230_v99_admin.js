/* ===== 2230_v99_admin.js · 9 UI, Screens & Sound ===== */ 'use strict';
/* ===== Admin mode ===== */
const ADM99 = { on: false, tab: 'dmg', who: 'me', agg: new Map(), log: [], last: null, used: false, god: false, freeze: false, slow: 1, infMana: false, el: 'arcane', t: 0 };
const LABEL99 = { gburn28: 'Burning ground', gzap28: 'Charged ground', grot28: 'Rot', wire28: 'Shock', thorn28: 'Thornskin', burn: 'Burn', slip87: 'Black ice', iceSpike87: 'Ice spike', bud76: 'Blossom', tree99: 'Tree Summon', curse76: 'Curse', decay76: 'Decay', ash78: 'Aftershock', roll78: 'Rolling stone', arcMiss27: 'Mana missile', arcEcho27: 'Echo',
  p6orbit: 'Fireskin', fskin28: 'Fireskin rebound', drain76: 'Drain', tailcut88: 'Dash cut', lsword88: 'Sword of light', fae88: 'Druid Spirit', wave88: 'Tidal wave',
  wdrg88: 'Water dragon', qsand88: 'Quicksand', sink88: 'Cave-in', worm88: 'Sandworm', judge88: 'Judgement pillar', jsword89: 'Judgement sword', gsword88: 'Great sword', sunfire88: 'Sunfire', dome76: 'Darkness', undead76: 'Undead',
  lich88: 'Lich King', tornado78: 'Tornado', debris78: 'Flung rocks', lift78: 'Tornado lift', blow88: 'Tornado blow', zeus88: 'Zeus bolt', fpool949: 'Burning ground', snow949: 'Snow', sunbeam88: 'Sunbeam', tspear88: 'Thunder spear',
  arcZap: 'Resonance zap', resonance: 'Resonance', aval78: 'Avalanche', rock78: 'Stone plate', storm: 'The storm', wildfire: 'Wildfire', dash88: 'Dash', sunburst77: 'Sunburst',
  yuleSwipe: 'Yule Thief swipe', yuleSnatch: 'Yule Thief hook', yuleCoal: 'Hot coal', yuleGift: 'Gift bomb' };
function label99(key) { if (LABEL99[key]) return LABEL99[key]; const s = SP[key]; if (s && s.name) return s.name; const u = /^u66/.test(key) && ULT66[key.slice(3)] ? ULT66[key.slice(3)] : null; if (u && u.name) return u.name + (u.id ? ' · ' + u.id : ''); return (typeof WULT_NAME === 'object' && WULT_NAME[key]) || key; }
function slot99(key) { const S = typeof keySlot99 === 'function' ? keySlot99(key) : null; return S ? { l: 'L', r: 'R', x: 'Q' }[S.k] : '·'; }
/* ---------- noting the hits (damage calls note99 after each one) ---------- */
function agg99(m) { let A = ADM99.agg.get(m); if (!A) ADM99.agg.set(m, A = { keys: {}, taken: {}, t0: G.time }); return A; }
function note99(s, t, key, raw, mod, bub, bar, hp) {
  const A = agg99(s), K = A.keys[key] || (A.keys[key] = { n: 0, sum: 0, max: 0, bub: 0, hp: 0, t0: G.time, t1: G.time });
  const dealt = bub + bar + hp; K.n++; K.sum += dealt; K.max = Math.max(K.max, dealt); K.bub += bub + bar; K.hp += hp; K.t1 = G.time;
  const B = agg99(t), tk = (s.isMon ? (s.name || s.kind) : s.name) + ' · ' + label99(key); B.taken[tk] = (B.taken[tk] || 0) + dealt;
  const w = watch99(); if (w && s === w) {
    const sk = typeof phK67 === 'function' && !s.isMon && s.t67 ? phK67(s, key) : 1, hk = s.gear16 ? 1 + gearV16(s, 'hat') : 1, ok = raw > 0 ? mod / (raw * sk * hk) : 1;
    ADM99.log.unshift({ t: G.time, key, to: t.name || t.kind, raw, sk, hk, ok, mod, bub: bub + bar, hp, def: mod > 0 && bub > 0 ? bub / Math.max(1e-6, mod - hp) : 0 });
    if (ADM99.log.length > 20) ADM99.log.length = 20;
  }
}
function watch99() {
  const p = G.player; if (ADM99.who === 'me' || !p) return p;
  if (ADM99.who === 'aim') { let best = null, bd = 6; for (const m of G.mages) { if (m === p || m.state !== 'alive') continue; const d = hyp3(m.pos.x - AIM.x, m.pos.y + 1 - AIM.y, m.pos.z - AIM.z); if (d < bd) { bd = d; best = m; } } return best || ADM99.aimLast || null; }
  return null;
}
function used99() { ADM99.used = true; G.admin99 = true; }
/* ---------- the panel ---------- */
function adm99El() {
  let P = $('adm99'); if (P) return P;
  P = document.createElement('div'); P.id = 'adm99'; P.className = 'ui-panel hidden';
  P.innerHTML = `<div class="ui-head ah"><b>ADMIN</b><div class="ui-tabs"><button class="ui-btn sm" data-tab="dmg">Damage</button><button class="ui-btn sm" data-tab="tools">Tools</button><button class="ui-btn sm" data-tab="tune">Tuning</button></div><button class="ui-btn icon sm sp" data-x="1" aria-label="Close">✕</button></div><div class="ui-body ab" id="adm99b"></div>`;
  document.body.appendChild(P);
  P.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.x) { adm99(false); return; } if (b.dataset.tab) { ADM99.tab = b.dataset.tab; adm99Draw(true); return; } act99(b.dataset); });
  P.addEventListener('pointerdown', () => { ADM99.down = true; }); addEventListener('pointerup', () => { ADM99.down = false; }, true);   /* (no redraw under a pressed button) */
  P.addEventListener('change', e => { const i = e.target; if (i.dataset.knob) { if (i.value.trim() !== '') setKnob99(i.dataset.knob, +i.value); adm99Draw(true); } else if (i.dataset.sel) act99({ a: i.dataset.sel, v: i.value }); else if (i.id === 'imp99' && i.files && i.files[0]) importTune99(i.files[0]); });
  P.addEventListener('keydown', e => e.stopPropagation());   /* (typing a number does not cast) */
  const T = document.createElement('div'); T.id = 'tuned99'; T.className = 'hidden'; T.textContent = 'TUNED'; document.body.appendChild(T);
  return P;
}
function adm99(on) {
  ADM99.on = on === undefined ? !ADM99.on : !!on;
  const P = adm99El(); P.classList.toggle('hidden', !ADM99.on);
  if (ADM99.on) {
    if (document.pointerLockElement) document.exitPointerLock();
    if (!ADM99.tmr) ADM99.tmr = setInterval(() => { if (document.visibilityState !== 'hidden' && ADM99.on && ADM99.tab === 'dmg' && !ADM99.down) adm99Draw(false); }, 500);
    adm99Draw(true);
  } else if (ADM99.tmr) {
    clearInterval(ADM99.tmr); ADM99.tmr = 0;
  }
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && ADM99.tmr) { clearInterval(ADM99.tmr); ADM99.tmr = 0; } else if (document.visibilityState === 'visible' && ADM99.on && !ADM99.tmr) { ADM99.tmr = setInterval(() => { if (document.visibilityState !== 'hidden' && ADM99.on && ADM99.tab === 'dmg' && !ADM99.down) adm99Draw(false); }, 500); } });
addEventListener('keydown', e => {
  const allowAdm = typeof location !== 'undefined' && /[?&](admin|tune)=1\b/.test(location.search || '');
  const tg = e.target; if (!allowAdm || (tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA' || tg.tagName === 'SELECT' || tg.isContentEditable))) return;
  if (e.code === 'KeyA' && e.ctrlKey && e.shiftKey) { e.preventDefault(); e.stopImmediatePropagation(); adm99(); }
}, true);
const f1_99 = v => (Math.round(v * 10) / 10).toFixed(1), f2_99 = v => (Math.round(v * 100) / 100).toFixed(2);
function adm99Draw(full) {
  const B = $('adm99b'); if (!B) return;
  for (const b of $('adm99').querySelectorAll('.ah button[data-tab]')) b.classList.toggle('on', b.dataset.tab === ADM99.tab);
  if (ADM99.tab === 'dmg') B.innerHTML = dmgHtml99(); else if (full) B.innerHTML = ADM99.tab === 'tools' ? toolsHtml99() : tuneHtml99();
}
function dmgHtml99() {
  const gpuInfo = (typeof gl !== 'undefined' && gl && gl.three && gl.three.info) ? `<div class="note">GPU: ${gl.three.info.render.calls} draws · ${gl.three.info.memory.geometries} geos · ${gl.three.info.memory.textures} tex</div>` : '';
  const who = gpuInfo + `<div class="row">Watch <button data-a="who" data-v="me" class="${ADM99.who === 'me' ? 'on' : ''}">You</button><button data-a="who" data-v="aim" class="${ADM99.who === 'aim' ? 'on' : ''}">Who you aim at</button><button data-a="who" data-v="all" class="${ADM99.who === 'all' ? 'on' : ''}">Every element</button><button data-a="export">Export</button><button data-a="clear">Clear</button></div>`;
  if (!inGame()) return who + '<div class="note">Start a match: every hit is noted while this panel is open.</div>';
  if (ADM99.who === 'all') {
    const by = {}; for (const [m, A] of ADM99.agg) { if (m.isMon || !m.load) continue; const el = bookOf38(m), o = by[el] || (by[el] = { n: 0, sum: 0, bub: 0, hp: 0, mages: new Set(), t: 0 }); o.mages.add(m); for (const k in A.keys) { const K = A.keys[k]; o.n += K.n; o.sum += K.sum; o.bub += K.bub; o.hp += K.hp; } o.t = Math.max(o.t, G.time - A.t0); }
    const tot = Object.values(by).reduce((a, o) => a + o.sum, 0) || 1;
    return who + `<table><tr><th>Element</th><th>Mages</th><th>Hits</th><th>Total</th><th>Share</th><th>Per mage /s</th><th>Bubble</th><th>Health</th></tr>` + Object.entries(by).sort((a, b) => b[1].sum - a[1].sum).map(([el, o]) =>
      `<tr><td style="color:${cssCol(ELEM[el].col)}">${ELEM[el].name}</td><td>${o.mages.size}</td><td>${o.n}</td><td>${Math.round(o.sum)}</td><td>${Math.round(o.sum / tot * 100)}%</td><td>${f1_99(o.sum / Math.max(1, o.t) / o.mages.size)}</td><td>${Math.round(o.bub)}</td><td>${Math.round(o.hp)}</td></tr>`).join('') + '</table>';
  }
  const m = watch99(); if (ADM99.who === 'aim' && m) ADM99.aimLast = m;
  if (!m) return who + '<div class="note">Aim at a mage to watch it.</div>';
  const A = ADM99.agg.get(m), keys = A ? Object.entries(A.keys).sort((a, b) => b[1].sum - a[1].sum) : [], tot = keys.reduce((a, [, K]) => a + K.sum, 0) || 1;
  let h = who + `<div class="note"><b>${esc(m.name || '')}</b> · ${m.load ? ELEM[bookOf38(m)].name : ''} · scroll ${m.bookT ? TIER16[m.bookT].name : 'none'}${m.gear16 && m.gear16.hat ? ' · hat ' + TIER16[m.gear16.hat].name : ''}</div>`;
  h += `<table><tr><th>Part</th><th></th><th>Hits</th><th>Total</th><th>Avg</th><th>Max</th><th>Share</th><th>/s</th><th>Bubble</th><th>Health</th></tr>` + (keys.length ? keys.map(([k, K]) =>
    `<tr><td>${esc(label99(k))}</td><td>${slot99(k)}</td><td>${K.n}</td><td>${Math.round(K.sum)}</td><td>${f1_99(K.sum / K.n)}</td><td>${f1_99(K.max)}</td><td>${Math.round(K.sum / tot * 100)}%</td><td>${f1_99(K.sum / Math.max(1, K.t1 - K.t0 + 1))}</td><td>${Math.round(K.bub)}</td><td>${Math.round(K.hp)}</td></tr>`).join('') : '<tr><td colspan="10">No hits yet.</td></tr>') + '</table>';
  if (m === watch99()) { h += '<h4>LAST HITS — AS CAST × SCROLL × HAT × THE REST = REACHED → BUBBLE · HEALTH</h4>' + (ADM99.log.length ? ADM99.log.map(L => `<div class="log">${esc(label99(L.key))} → ${esc(L.to)}: ${f1_99(L.raw)} × ${f2_99(L.sk)} × ${f2_99(L.hk)} × ${f2_99(L.ok)} = ${f1_99(L.mod)} → ${f1_99(L.bub)} · ${f1_99(L.hp)}</div>`).join('') : '<div class="note">No hits yet.</div>'); }
  const tk = A ? Object.entries(A.taken).sort((a, b) => b[1] - a[1]).slice(0, 12) : [];
  if (tk.length) h += '<h4>WHAT HIT ' + (m === G.player ? 'YOU' : 'IT') + '</h4><table>' + tk.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${Math.round(v)}</td></tr>`).join('') + '</table>';
  return h;
}
function toolsHtml99() {
  const p = G.player, inM = inGame() && p;
  const sel = (a, opts, v) => `<select data-sel="${a}">${opts.map(([k, n]) => `<option value="${k}"${+k === +v ? ' selected' : ''}>${n}</option>`).join('')}</select>`;
  const selS = (a, opts, v) => `<select data-sel="${a}">${opts.map(([k, n]) => `<option value="${esc(k)}"${String(k) === String(v) ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select>`;
  const tiers = [[0, 'None']].concat([1, 2, 3, 4, 5].map(t => [t, TIER16[t].name]));
  const evRow = `<div class="row">Yulefrost ${[['', 'Auto'], ['on', 'On'], ['off', 'Off']].map(([v, n]) => `<button data-a="ev" data-v="${v}" class="${(EVENT25.force || '') === v ? 'on' : ''}">${n}</button>`).join('')}${inM ? `<button data-a="sleigh">Call sleigh</button>` : ''}</div>`;
  return (ADM99.used || G.admin99 ? '<div class="note warn">This match is marked: it will not be kept in your records or papers.</div>' : '<div class="note">Using a tool marks this match: it is kept out of your records and papers.</div>') +
    (inM ? `<div class="row">Scroll ${sel('scroll', tiers, p.bookT | 0)} Hat ${sel('hat', tiers, p.gear16 ? p.gear16.hat | 0 : 0)}</div>
    <div class="row">Belt ${selS('item', ITK25.map(k => [k, ITEM25[k].name]), ADM99.give || 'heal')}<button data-a="give">+1</button><button data-a="mend">Mend gear</button></div>
    <div class="row"><button data-a="mana">Full mana</button><button data-a="infMana" class="${ADM99.infMana ? 'on' : ''}">Endless mana</button><button data-a="ult">Full ultimate</button><button data-a="god" class="${ADM99.god ? 'on' : ''}">Take no damage</button></div>
    <div class="row"><button data-a="dummy">Spawn a dummy</button><button data-a="boss" data-v="beast">Spawn the Behemoth</button><button data-a="boss" data-v="demon">Spawn the Demon King</button><button data-a="boss" data-v="dragon">Spawn the Elder Dragon</button><button data-a="boss" data-v="yule">Spawn the Yule Thief</button><button data-a="mob" data-v="golem">Spawn a Golem</button></div>
    <div class="row"><button data-a="freeze" class="${ADM99.freeze ? 'on' : ''}">Freeze the rivals</button>Speed ${sel('slow', [[1, '×1'], [0.5, '×½'], [0.25, '×¼']], ADM99.slow)}</div>` + evRow : '<div class="note">The match tools work in a match.</div>' + evRow);
}
function act99(d) {
  const p = G.player, a = d.a;
  if (a === 'who') { ADM99.who = d.v; adm99Draw(true); return; }
  if (a === 'clear') { ADM99.agg.clear(); ADM99.log.length = 0; adm99Draw(true); return; }
  if (a === 'export') { exportDmg99(); return; }
  if (a === 'kreset') { resetKnobs99(d.v); adm99Draw(true); return; }
  if (a === 'kel') { ADM99.el = d.v; adm99Draw(true); return; }
  if (a === 'kone') { setKnob99(d.v, TUN99.def[d.v]); adm99Draw(true); return; }
  if (a === 'texp') { exportTune99(); return; }
  if (a === 'timp') { const i = $('imp99'); if (i) i.click(); return; }
  if (a === 'item') { ADM99.give = d.v; return; }
  if (a === 'ev') { EVENT25.force = d.v || null; adm99Draw(true); return; }
  if (!inGame() || !p) return;
  used99();
  if (a === 'scroll') { p.bookT = +d.v; scrollTree95(p); if (p.bookT >= ULTGOLD68 && !p.u68) unlockUlt76(p); }
  else if (a === 'hat') { p.gear16 = Object.assign(newGear16(), p.gear16 || {}, { hat: +d.v }); regear39(p); }
  else if (a === 'give') { const k = ADM99.give || 'heal'; if (p.belt25 && beltAdd25(p, k, 1)) toast('Belt is full'); }
  else if (a === 'mend') { mend25(p, 100); }
  else if (a === 'sleigh') { if (!G.sleigh25 && G.storm) sleighCall25(); }
  else if (a === 'mana') p.mana = p.mana95 = p.maxMana;
  else if (a === 'infMana') ADM99.infMana = !ADM99.infMana;
  else if (a === 'ult') { if (!p.u68) unlockUlt76(p); p.ult = ULT_MAX; }
  else if (a === 'god') ADM99.god = !ADM99.god;
  else if (a === 'freeze') ADM99.freeze = !ADM99.freeze;
  else if (a === 'slow') ADM99.slow = +d.v || 1;
  else if (a === 'dummy') {
    let best = null, bd = 1e9; for (const m of G.mages) { if (m === p || m.isMon || m.state !== 'alive') continue; const dd = hyp(m.pos.x - p.pos.x, m.pos.z - p.pos.z); if (dd < bd) { bd = dd; best = m; } }
    if (best) { const x = p.pos.x + Math.sin(p.yaw) * 8, z = p.pos.z + Math.cos(p.yaw) * 8; best.pos.x = x; best.pos.z = z; best.pos.y = groundAt(x, z, p.pos.y + 3); best.vel.x = best.vel.y = best.vel.z = 0; best.isBot = false; best.hp = best.maxHp = 10000; best.dummy99 = true; if (best.in) best.in.x = best.in.z = 0; }
  }
  else if (a === 'boss') { const x = p.pos.x + Math.sin(p.yaw) * 32, z = p.pos.z + Math.cos(p.yaw) * 32; try { const b = makeMonster(d.v, x, z, { x, z }); if (b) { b.fac62 = 1; if (d.v === 'dragon') b.yaw = p.yaw + Math.PI; } } catch (e) { console.error(e); } }
  else if (a === 'mob') { const x = p.pos.x + Math.sin(p.yaw) * 14, z = p.pos.z + Math.cos(p.yaw) * 14; try { makeMonster(d.v, x, z, { x, z }); } catch (e) { console.error(e); } }
  adm99Draw(true);
}
function download99(name, text) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); }
function exportDmg99() {
  const rows = []; for (const [m, A] of ADM99.agg) for (const k in A.keys) { const K = A.keys[k]; rows.push({ mage: m.name || m.kind, element: m.load ? bookOf38(m) : null, scroll: m.bookT | 0, part: label99(k), key: k, button: slot99(k), hits: K.n, total: Math.round(K.sum * 10) / 10, max: Math.round(K.max * 10) / 10, bubble: Math.round(K.bub), health: Math.round(K.hp) }); }
  download99(`spellstorm-damage-${ver862()}-${Date.now()}.json`, JSON.stringify({ version: ver862(), time: Math.round(G.mt || G.time), tuned: tuned99() ? tuneDiff99() : null, rows }, null, 1));
}
/* ---------- tuning ---------- */
/* each knob: [element or '', button, label, path, min, max, step] */
const KNOB99 = [
  ['', '·', 'Scroll strength, each rarity (+)', 'SCR99.step', 0, 0.2, 0.004], ['', '·', 'Ward store (a shield piece)', 'WARD9411.base', 2, 40, 1],
  ['arcane', 'L', 'Left click damage ×', 'BAL:arcane', 0.25, 4, 0.01], ['arcane', 'L', 'Arcane Beam: a hit, × tapping a ½ s', 'LZ85.k', 0.1, 3, 0.01], ['arcane', 'L', 'Arcane Beam: growth by 4 s', 'LZC27.top', 0, 1.5, 0.01], ['arcane', 'L', 'Spell Break: bonus vs barriers/shields', 'ARC27.shFlat', 0, 25, 0.5],
  ['arcane', 'R', 'Mana Energy: homing follow-up × tap', 'ARC27.echo', 0, 1, 0.05], ['arcane', 'R', 'Mana Energy: beam bonus (+)', 'ARC27.beamBoost', 0, 1, 0.05], ['arcane', 'R', 'Mana Energy: seconds', 'ARC27.dur', 1, 15, 0.5], ['arcane', 'Q', 'Singularity: radius (m)', 'BH97.R', 6, 30, 0.5], ['arcane', 'Q', 'Singularity: pull at edge (m/s)', 'BH97.vOut', 0, 30, 0.2], ['arcane', 'Q', 'Singularity: pull near heart (m/s)', 'BH97.vIn', 0, 40, 0.2], ['arcane', 'Q', 'Singularity: pull on fliers (×)', 'BH97.fly', 0, 1, 0.01], ['arcane', 'Q', 'Singularity: tick (×6 over 3 s)', 'BH97.bite', 0, 30, 0.5], ['arcane', 'Q', 'Singularity: collapse damage', 'BH97.boom', 0, 300, 1], ['arcane', 'Q', 'Singularity: collapse edge', 'BH97.boomEdge', 0, 200, 1],
  ['fire', 'L', 'Left click damage ×', 'BAL:fire', 0.25, 4, 0.01], ['fire', 'L', 'Burn: per second', 'FB76.rate', 0, 8, 0.1], ['fire', 'L', 'Burn: seconds', 'FB76.dur', 0, 15, 0.5], ['fire', 'L', 'Flamethrower: a hit, × a bolt', 'FT87.k', 0.1, 3, 0.01], ['fire', 'L', 'Flamethrower: near mana/½s', 'FT87.manaMin', 1, 20, 0.5], ['fire', 'L', 'Flamethrower: far mana/½s', 'FT87.manaMax', 2, 30, 0.5], ['fire', 'R', 'Fireskin: duration (s)', 'FSKIN76.dur', 1, 15, 0.5], ['fire', 'R', 'Fireskin: DR fraction', 'FSKIN76.dr', 0, 0.6, 0.01], ['fire', 'R', 'Fireskin: rebound fraction', 'FSKIN76.rebound', 0, 0.3, 0.005], ['fire', 'Q', 'Giant meteor: core dmg', 'FULT76.hit1', 0, 250, 1], ['fire', 'Q', 'Giant meteor: shockwave dmg', 'FULT76.wHit1', 0, 100, 1], ['fire', 'Q', 'Mini meteor: dmg', 'FULT76.sHit', 0, 60, 0.5], ['fire', 'Q', 'Giant meteor: fall (s)', 'FULT76.warn', 0.8, 6, 0.1], ['fire', 'Q', 'Mini meteor: fall (s)', 'FULT76.fall', 0.3, 3, 0.05],
  ['frost', 'L', 'Left click damage ×', 'BAL:frost', 0.25, 4, 0.01], ['frost', 'L', 'Chill: seconds', 'FR76.chill', 0, 6, 0.1], ['frost', 'L', 'Black ice: a tick', 'ICE87.ice.dmg', 0, 12, 0.5], ['frost', 'L', 'Black ice: seconds', 'ICE87.ice.life', 0, 15, 0.5], ['frost', 'L', 'Spike: hit', 'ICE87.spk.dmg', 0, 40, 0.5], ['frost', 'L', 'Spike: flying hit', 'ICE87.spk.fdmg', 0, 40, 0.5], ['frost', 'R', 'Snowflakes', 'ICE87.cr.n.2', 1, 10, 1], ['frost', 'R', 'Snowflake regen (s)', 'ICE87.cr.regen.2', 1, 20, 0.5], ['frost', 'R', 'Snowflake DR fraction', 'ICE87.cr.dr', 0, 0.4, 0.01], ['frost', 'Q', 'Snow field: tick dmg', 'ICE87.ult.dmg', 0, 20, 0.5], ['frost', 'Q', 'Snow field: re-tap dmg', 'ICE87.ult.tapDmg', 0, 100, 1], ['frost', 'Q', 'Snow field: re-tap CD (s)', 'ICE87.ult.tapCd', 1, 15, 0.5],
  ['storm', 'L', 'Left click damage ×', 'BAL:storm', 0.25, 4, 0.01], ['storm', 'L', 'Shock: max stacks', 'SHOCK99.max', 1, 10, 1], ['storm', 'L', 'Shock: dmg per stack', 'SHOCK99.perStack', 0, 0.1, 0.005], ['storm', 'L', 'Shock: share radius (m)', 'SHOCK99.shareR', 1, 15, 0.5], ['storm', 'R', 'Energize: seconds', 'EN88.dur', 1, 15, 0.5], ['storm', 'R', 'Energize: mana regen (+)', 'EN88.mana', 0, 1.5, 0.05], ['storm', 'R', 'Energize: move speed (+)', 'EN88.run', 0, 0.5, 0.01], ['storm', 'Q', 'Thunderstorm: seconds', 'TS88.dur', 3, 25, 0.5], ['storm', 'Q', 'Thunderstorm: reach (m)', 'TS88.R', 4, 30, 0.5], ['storm', 'Q', 'Thunderstorm: a strike', 'TS88.hit', 0, 40, 0.5], ['storm', 'Q', 'Zeus bolt', 'TS88.zHit', 0, 120, 1],
  ['nature', 'L', 'Left click damage ×', 'BAL:nature', 0.25, 4, 0.01], ['nature', 'L', 'Blossom: sum share', 'NAT76.blossomDmg', 0.05, 0.8, 0.05], ['nature', 'L', 'Blossom: heal of blossom', 'NAT76.blossomHeal', 0, 1, 0.05], ['nature', 'L', 'Treant: HP', 'NAT76.treeHp', 15, 150, 5], ['nature', 'L', 'Treant: max summons', 'NAT76.treeMax', 1, 5, 1], ['nature', 'L', 'Treant: bolt dmg', 'NAT76.treeDmg', 2, 25, 0.5], ['nature', 'R', 'Seed: instant missing-HP heal', 'NAT76.now', 0, 1, 0.05], ['nature', 'Q', 'Druid: health/s share', 'NAT88.fae.regen', 0, 0.5, 0.01], ['nature', 'Q', 'Druid: attack bolt dmg', 'NAT88.fae.atkDmg', 2, 30, 0.5], ['nature', 'Q', 'Druid: defense DR', 'NAT88.fae.dr', 0, 0.6, 0.02], ['nature', 'Q', 'Druid: ability enhance ×', 'NAT88.fae.enh', 1, 2, 0.05], ['nature', 'Q', 'Druid: duration (s)', 'NAT88.fae.life', 2, 25, 0.5],
  ['shadow', 'L', 'Left click damage ×', 'BAL:shadow', 0.25, 4, 0.01], ['shadow', 'L', 'Curse: seconds', 'SHD76.cur.dur', 0, 10, 0.5], ['shadow', 'R', 'Soul Orbs: next hit adds', 'SHD76.orb.add', 0, 40, 0.5], ['shadow', 'R', 'Soul Orbs: drain reach (m)', 'SHD76.drn.R', 2, 20, 0.5], ['shadow', 'Q', 'Darkness: deepest tick', 'SHD76.dome.max', 0, 30, 0.5], ['shadow', 'Q', 'Undead: claw', 'SHD76.und.claw', 0, 20, 0.5], ['shadow', 'Q', 'Lich King: bolt', 'LCH88.bolt', 0, 40, 0.5],
  ['light', 'L', 'Left click damage ×', 'BAL:light', 0.25, 4, 0.01], ['light', 'L', 'Fracture: defense a crack', 'FRAC98.shred', 0, 30, 0.5], ['light', 'L', 'Fracture: cracks', 'FRAC98.max', 1, 10, 1], ['light', 'L', 'Fracture: mends to (×)', 'FRAC98.cap', 0.2, 1, 0.01], ['light', 'L', 'Blind: seconds', 'FRAC98.blind', 0, 5, 0.1], ['light', 'L', 'Blind: again after (s)', 'FRAC98.immune', 0, 30, 0.5], ['light', 'R', 'Radiance: sword hit', 'LG88.rad.dmg', 0, 40, 0.5], ['light', 'R', 'Radiance: sword chance', 'LG88.rad.p', 0, 1, 0.01],
  ['wind', 'L', 'Left click damage ×', 'BAL:wind', 0.25, 4, 0.01], ['wind', 'R', 'Dash: cut', 'WND78.dmg', 0, 40, 0.5], ['wind', 'R', 'Dashes in store', 'WND78.ch.n', 1, 5, 1], ['wind', 'R', 'Dash: back after (s)', 'WND78.ch.cd', 1, 40, 0.5],
  ['water', 'L', 'Left click damage ×', 'BAL:water', 0.25, 4, 0.01], ['water', 'L', 'Torrent: a hit, × a jet', 'WTR88.jet.k', 0.1, 3, 0.01], ['water', 'R', 'Healing Rain: heal', 'WTR88.rain.heal', 0, 40, 0.5], ['water', 'R', 'Healing Rain: harder hits (×)', 'WTR88.rain.dmg', 1, 2, 0.01], ['water', 'R', 'Healing Rain: seconds', 'WTR88.rain.life', 2, 30, 0.5], ['water', 'Q', 'Tidal Wave: hit', 'WTR88.wave.dmg.2', 0, 120, 1],
  ['earth', 'L', 'Left click damage ×', 'BAL:earth', 0.25, 4, 0.01], ['earth', 'L', 'Aftershock: reach (m)', 'ERT78.ash.R', 0.5, 6, 0.1], ['earth', 'L', 'Rolling stone: speed', 'ERT78.roll.v', 0, 40, 0.5], ['earth', 'R', 'Stone Skin: plates', 'ERT78.skin.n', 1, 8, 1], ['earth', 'Q', 'Quicksand: a tick', 'ERT88.qs.dmg', 0, 20, 0.5], ['earth', 'Q', 'Cave-in', 'ERT88.sink.dmg', 0, 120, 1], ['earth', 'Q', 'Sandworm: bite', 'ERT88.worm.bite.dmg', 0, 80, 1], ['earth', 'Q', 'Sandworm: health', 'ERT88.worm.hp', 50, 1200, 10]
];
const OBJ99 = { SCR99, WARD9411, LZ85, LZC27, ARC27, BH97, FB76, FT87, ORB76, FSKIN76, FULT76, FST949, FR76, ICE87, SHOCK99, EN88, TS88, NAT76, NAT88, SHD76, LCH88, FRAC98, LG88, WND78, WTR88, ERT78, ERT88 };
const TUN99 = { def: {}, base: {}, key: 'spellstorm_tune99' };
function knobRef99(path) {
  if (path.startsWith('BAL:')) return null;
  const P = path.split('.'); let o = OBJ99[P[0]]; for (let i = 1; i < P.length - 1 && o; i++) o = o[P[i]];
  return o && typeof o[P[P.length - 1]] === 'number' ? { o, k: P[P.length - 1] } : null;
}
function getKnob99(path) { if (path.startsWith('BAL:')) { const el = path.slice(4); return TUN99.base[path] ? BAL79[el] / TUN99.base[path] : 1; } const R = knobRef99(path); return R ? R.o[R.k] : null; }
function setKnob99(path, v, quiet) {
  const K = KNOB99.find(q => q[3] === path); if (!K || !Number.isFinite(v)) return;
  v = clamp(v, K[4], K[5]);
  if (path.startsWith('BAL:')) { const el = path.slice(4); BAL79[el] = TUN99.base[path] * v; }
  else { const R = knobRef99(path); if (!R) return; R.o[R.k] = v; }
  if (!quiet) saveTune99();
  tunedBadge99();
}
function tuned99() { return KNOB99.some(K => { const v = getKnob99(K[3]); return v !== null && Math.abs(v - TUN99.def[K[3]]) > 1e-9; }); }
function tuneDiff99() { return KNOB99.filter(K => { const v = getKnob99(K[3]); return v !== null && Math.abs(v - TUN99.def[K[3]]) > 1e-9; }).map(K => ({ element: K[0] || 'all', button: K[1], knob: K[2], path: K[3], from: TUN99.def[K[3]], to: getKnob99(K[3]) })); }
function saveTune99() { try { const o = {}; for (const d of tuneDiff99()) o[d.path] = d.to; if (Object.keys(o).length) localStorage.setItem(TUN99.key, JSON.stringify(o)); else localStorage.removeItem(TUN99.key); } catch (e) { /* storage unavailable */ } }
function tunedBadge99() { const on = tuned99(), T = $('tuned99') || (on ? (adm99El(), $('tuned99')) : null); if (T) T.classList.toggle('hidden', !on); if (inGame() && on) G.admin99 = true; }
function resetKnobs99(el) { for (const K of KNOB99) if (!el || el === 'all' || K[0] === el) setKnob99(K[3], TUN99.def[K[3]], true); saveTune99(); tunedBadge99(); }
function tuneHtml99() {
  const els = [''].concat(EL11), el = ADM99.el;
  let h = `<div class="note">Changes hold from the next cast (a few from the next match), for every mage — rivals too. A tuned match is kept out of your records.</div>
  <div class="row"><button data-a="texp">Export tuning</button><button data-a="timp">Import tuning</button><button data-a="kreset" data-v="all">Reset all</button><input type="file" id="imp99" accept=".json,application/json" style="display:none"></div>
  <div class="row">${els.map(e => `<button data-a="kel" data-v="${e}" class="${e === el ? 'on' : ''}">${e ? ELEM[e].name : 'All'}</button>`).join('')}</div>`;
  for (const b of ['·', 'L', 'R', 'Q']) {
    const ks = KNOB99.filter(K => K[0] === el && K[1] === b); if (!ks.length) continue;
    h += `<h4>${b === '·' ? 'EVERY SPELL' : b === 'L' ? 'LEFT CLICK' : b === 'R' ? 'RIGHT CLICK' : 'ULTIMATE'}</h4>` + ks.map(K => { const v = getKnob99(K[3]), d = TUN99.def[K[3]], ch = Math.abs(v - d) > 1e-9;
      return `<div class="kn${ch ? ' ch' : ''}"><span>${esc(K[2])}</span><input type="number" data-knob="${K[3]}" min="${K[4]}" max="${K[5]}" step="${K[6]}" value="${+v.toFixed(4)}"><span class="d">was ${+d.toFixed(4)}</span><button data-a="kone" data-v="${K[3]}" title="Back to the game's own" ${ch ? '' : 'disabled'}>↺</button></div>`; }).join('');
  }
  return h + (el && !KNOB99.some(K => K[0] === el) ? '<div class="note">No knobs for this element yet.</div>' : '');
}
function exportTune99() {
  const D = tuneDiff99();
  const lines = D.map(d => `${d.element} · ${d.button} · ${d.knob}: ${d.from} → ${d.to}`);
  download99(`spellstorm-tuning-${ver862()}-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify({ kind: 'spellstorm-tuning', version: ver862(), made: new Date().toISOString(), changes: D, readable: lines }, null, 1));
}
function importTune99(file) {
  const rd = new FileReader();
  rd.onload = () => { try { const o = JSON.parse(rd.result); if (!o || o.kind !== 'spellstorm-tuning' || !Array.isArray(o.changes)) { toast('Not a Spellstorm tuning file'); return; } resetKnobs99('all'); let n = 0; for (const c of o.changes) { if (KNOB99.some(K => K[3] === c.path)) { setKnob99(c.path, +c.to, true); n++; } } saveTune99(); tunedBadge99(); adm99Draw(true); toast(`Tuning loaded: ${n} change${n === 1 ? '' : 's'}${o.version && o.version !== ver862() ? ' (made in ' + esc(o.version) + ')' : ''}`); } catch (e) { toast('That file could not be read'); } };
  rd.readAsText(file);
}
/* the game's own numbers, then any saved tuning (once everything is defined: at boot) */
function tuneInit99() {
  for (const K of KNOB99) { if (K[3].startsWith('BAL:')) { TUN99.base[K[3]] = BAL79[K[3].slice(4)]; TUN99.def[K[3]] = 1; } else { const v = getKnob99(K[3]); TUN99.def[K[3]] = v === null ? NaN : v; } }
  const allowTune = typeof location !== 'undefined' && /[?&](admin|tune)=1\b/.test(location.search || '');
  if (allowTune) try { const o = JSON.parse(localStorage.getItem(TUN99.key) || 'null'); if (o && typeof o === 'object') for (const p in o) setKnob99(p, +o[p], true); } catch (e) { /* storage unavailable or a broken save */ }
  tunedBadge99();
}
try { tuneInit99(); } catch (e) { console.error(e); }   /* (load saved balance tuning once tables are defined) */
//# sourceURL=game/9-ui/2230_v99_admin.js

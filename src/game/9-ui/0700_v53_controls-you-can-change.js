/* ===== 0700_v53_controls-you-can-change.js · 9 UI, Screens & Sound ===== */ 'use strict';
/* ===== Controls you can change ===== */
const BIND_DEF = {
  fwd: 'KeyW', back: 'KeyS', left: 'KeyA', right: 'KeyD', jump: 'Space', sprint: '', blink: 'ShiftLeft',   /* (v2.14: Shift dashes; double-tap Forward sprints) */
  attack: 'Mouse0', support: 'Mouse2', ult: 'KeyQ',   /* (the ultimate on Q) */
  use: 'KeyE', bag: 'Tab', map: 'KeyM', mute: 'KeyN', emote: 'KeyG',
  item1: 'Digit1', item2: 'Digit2', item3: 'Digit3', item4: 'Digit4',   /* the belt (0395) */
  spells: 'AltLeft'   /* (hold — the cursor shows; rest it on a spell to read it) */
};
const BIND = Object.assign({}, BIND_DEF);
const KEYS_STORE53 = 'spellstorm_keys';
/* the Controls screen: [group, [[action, name, what it does]]] */
const BIND_UI53 = [
  ['Move', [['fwd', 'Forward', 'double-tap: sprint'], ['back', 'Back'], ['left', 'Left'], ['right', 'Right'], ['jump', 'Jump · fly', 'hold in the air to fly up, then glide'], ['sprint', 'Sprint', 'hold (double-tap Forward always works)'], ['blink', 'Dash', 'uses stamina (2 full dashes; partial locks until full); hold in the air: dive']]],
  ['Fight', [['attack', 'Attack', 'tap, or hold for the big spell'], ['support', 'Support', 'your element\'s right-click spell'], ['ult', 'Ultimate', 'when the meter is full'], ['spells', 'Spells', 'hold: rest the cursor on a spell to read it']]],
  ['Belt', [['item1', 'Belt slot 1', 'a press drinks or uses it; a throw: hold to aim, let go to throw'], ['item2', 'Belt slot 2'], ['item3', 'Belt slot 3'], ['item4', 'Belt slot 4']]],
  ['Items & screens', [['use', 'Take · use', 'scrolls, tomes, chests'], ['emote', 'Emote', 'cycle wave, cheer, bow'], ['bag', 'Equipment', 'tap: keep it open · hold: a quick look'], ['map', 'Island map', 'hold'], ['mute', 'Sound on / off']]]
];
/* the right-hand modifiers count as the left ones; the number pad's digits as the top row's */
function normKey53(c) { return c.replace(/^(Shift|Control|Alt|Meta)Right$/, '$1Left').replace(/^Numpad([0-9])$/, 'Digit$1'); }
function isHeld(a) { const c = BIND[a]; return !!(c && keys[c]); }
function actOf53(c) { for (const a in BIND) if (BIND[a] === c) return a; return null; }
const KEYNAME53 = { Space: 'Space', ShiftLeft: 'Shift', ControlLeft: 'Ctrl', AltLeft: 'Alt', Tab: 'Tab', Enter: 'Enter', Backquote: '`', Minus: '-', Equal: '=', BracketLeft: '[', BracketRight: ']', Backslash: '\\', Semicolon: ';', Quote: '\'', Comma: ',', Period: '.', Slash: '/', CapsLock: 'Caps', ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', Mouse0: 'LMB', Mouse1: 'MMB', Mouse2: 'RMB', Mouse3: 'Mouse 4', Mouse4: 'Mouse 5', Insert: 'Ins', Delete: 'Del', Home: 'Home', End: 'End', PageUp: 'PgUp', PageDown: 'PgDn', NumpadAdd: 'Num +', NumpadSubtract: 'Num -', NumpadMultiply: 'Num *', NumpadDivide: 'Num /', NumpadEnter: 'Num Enter', NumpadDecimal: 'Num .' };
function keyName53(c) { if (!c) return '—'; if (KEYNAME53[c]) return KEYNAME53[c]; const m = /^(Key|Digit)(.)$/.exec(c); if (m) return m[2]; return c.replace(/^Numpad/, 'Num '); }
function kn(a) { return keyName53(BIND[a]); }
/* a key as HTML (v2.13): a mouse button as a small mouse with that button lit, any other key as its name */
const MOUSE53 = { Mouse0: 'M6 1.3A4.7 4.7 0 0 0 1.3 6v.7H6z', Mouse2: 'M6 1.3A4.7 4.7 0 0 1 10.7 6v.7H6z', Mouse1: 'M5.2 3h1.6v3.4H5.2z' };
function keyHtml53(a) { const c = BIND[a], d = MOUSE53[c]; return d ? `<svg class="ms53" viewBox="0 0 12 16" role="img" aria-label="${keyName53(c)}"><rect x=".65" y=".65" width="10.7" height="14.7" rx="5.35"/><path d="M6 .7v6"/><path class="f" d="${d}"/></svg>` : esc(keyName53(c)); }
function blinkName53() { return kn('blink'); }
/* words on screen name the keys the player chose: a text written for the default keys is re-keyed here */
function keyTxt(s) {
  if (typeof s !== 'string' || !s) return s;
  const k = a => esc(kn(a));
  return s.replace(/\b(press|Press) E\b/g, (m, w) => `${w} ${k('use')}`)
    .replace(/<b>E<\/b>/g, `<b>${k('use')}</b>`)
    .replace(/\b(press|Press) X\b/g, (m, w) => `${w} ${k('ult')}`)
    .replace(/<b>X<\/b>/g, `<b>${k('ult')}</b>`).replace(/<b>Tab<\/b>/g, `<b>${k('bag')}</b>`)
    .replace(/\bPress SPACE\b/g, `Press ${esc(kn('jump').toUpperCase())}`).replace(/\bhold Space\b/g, `hold ${k('jump')}`).replace(/\bhold M\b/g, `hold ${k('map')}`)
    .replace(/\bW W\b/g, esc(blinkName53()))
    .replace(/\bLMB\b/g, k('attack')).replace(/\bRMB\b/g, k('support'));
}
const KEY_CODE_OK53 = /^(?:|[A-Za-z][A-Za-z0-9]{0,23})$/;
function loadKeys53() {
  try { const o = JSON.parse(localStorage.getItem(KEYS_STORE53) || '{}'); for (const a in BIND_DEF) if (typeof o[a] === 'string' && KEY_CODE_OK53.test(o[a])) BIND[a] = o[a]; if (!o.v71) { if (BIND.ult === 'KeyX' && !actOf53('KeyQ')) BIND.ult = 'KeyQ'; saveKeys53(); } if (!o.v214 && !BIND.blink) { if (BIND.sprint === 'ShiftLeft') BIND.sprint = ''; if (!actOf53('ShiftLeft')) BIND.blink = 'ShiftLeft'; saveKeys53(); } }   /* (X moved to Q once; v2.14: Shift became the dash once) */ catch (e) { /* storage unavailable */ }
}
function saveKeys53() { try { localStorage.setItem(KEYS_STORE53, JSON.stringify(Object.assign({ v71: 1, v214: 1 }, BIND))); } catch (e) { /* storage unavailable */ } }
/* give action a the code c; whatever had c takes a's old key */
function bindKey53(a, c) {
  const was = BIND[a], other = c ? actOf53(c) : null;
  if (other && other !== a) BIND[other] = was;
  BIND[a] = c; saveKeys53();
  return other && other !== a ? other : null;
}
const NOBIND53 = /^(Escape|F[0-9]+|MetaLeft|ContextMenu|PrintScreen|ScrollLock|Pause|Arrow(Up|Down|Left|Right))$/;   /* (the arrows always turn the camera) */
loadKeys53();
//# sourceURL=game/9-ui/0700_v53_controls-you-can-change.js

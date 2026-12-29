/* ===== 1560_v85_4_materials.js · 5 World ===== */ 'use strict';
/* ===== Blueprints (1 of 6): material presets and the maps' themes ===== */
const MAT854 = {
  /* stone */
  Ashlar_Pale: [0.74, 0.71, 0.66], Ashlar_Grey: [0.62, 0.62, 0.62], Ashlar_Warm: [0.78, 0.68, 0.55], Basalt_Dark: [0.3, 0.29, 0.31],
  Tower_Stone: [0.6, 0.58, 0.62], Tower_Stone_Dark: [0.47, 0.45, 0.5], Tower_Basalt: [0.36, 0.34, 0.37], Tower_Granite: [0.66, 0.64, 0.6], Tower_Sandstone: [0.72, 0.62, 0.5],
  /* timber frames */
  Timber_Black: [0.17, 0.15, 0.14], Timber_Brown: [0.33, 0.23, 0.16], Timber_OxBlood: [0.4, 0.2, 0.17], Timber_DarkOak: [0.25, 0.19, 0.15], Timber_Silver: [0.42, 0.4, 0.37],
  /* infill (the plaster between the timbers) */
  Infill_Limewash: [0.93, 0.9, 0.85], Infill_GreyLime: [0.86, 0.85, 0.82], Infill_Ochre: [0.9, 0.82, 0.62], Infill_Cream: [0.92, 0.87, 0.78],
  Infill_BlueWash: [0.72, 0.82, 0.92], Infill_Pink: [0.94, 0.8, 0.78], Infill_Sand: [0.86, 0.76, 0.6],
  /* shutters */
  Shutter_Green: [0.24, 0.38, 0.3], Shutter_Blue: [0.3, 0.36, 0.48], Shutter_Red: [0.5, 0.22, 0.18], Shutter_Brown: [0.38, 0.28, 0.18], Shutter_Teal: [0.18, 0.46, 0.5], Shutter_Black: [0.14, 0.13, 0.14],
  /* roofs (a roof's TYPE — thatch, tile, slate — is its component; this is its colour) */
  Roof_Tile_Red: [0.6, 0.3, 0.22], Roof_Tile_Brown: [0.5, 0.32, 0.24], Roof_Slate_Dark: [0.33, 0.35, 0.41], Roof_Slate_Blue: [0.3, 0.37, 0.46], Roof_Slate_Black: [0.2, 0.2, 0.23],
  Roof_Thatch_Straw: [0.64, 0.52, 0.33], Roof_Thatch_Grey: [0.55, 0.5, 0.42],
  /* wood */
  Oak_Wood: [0.45, 0.3, 0.18], Oak_Dark: [0.32, 0.21, 0.13], Pine_Floor: [0.55, 0.42, 0.28], Wood_Grey: [0.4, 0.38, 0.35]
};
/* what each slot of a structure picks from, by map (each list is drawn from with one die) */
const THEME854 = {
  mixed: {   /* an island from a seed: the palettes the buildings had before v85.4 */
    stone: ['Ashlar_Pale'], tower: ['Tower_Stone'], towerBase: ['Tower_Stone_Dark'], timber: ['Timber_Black', 'Timber_Brown', 'Timber_OxBlood', 'Timber_DarkOak'],
    infill: ['Infill_Limewash', 'Infill_GreyLime', 'Infill_Ochre', 'Infill_Cream'], shutter: ['Shutter_Green', 'Shutter_Blue', 'Shutter_Red', 'Shutter_Brown'],
    roofTile: ['Roof_Tile_Red'], roofSlate: ['Roof_Slate_Dark'], roofThatch: ['Roof_Thatch_Straw'], floor: ['Oak_Wood'], door: ['Oak_Dark'], thatch: 0.55, tile: 0.7
  },
  'Crescent Bay': {   /* a fishing coast: whitewash, blue and teal shutters, silvered timber, blue slate and thatch */
    stone: ['Ashlar_Grey'], tower: ['Tower_Granite'], towerBase: ['Tower_Stone_Dark'], timber: ['Timber_Silver', 'Timber_Silver', 'Timber_DarkOak', 'Timber_Black'],
    infill: ['Infill_Limewash', 'Infill_Limewash', 'Infill_BlueWash', 'Infill_GreyLime'], shutter: ['Shutter_Blue', 'Shutter_Teal', 'Shutter_Teal', 'Shutter_Green'],
    roofTile: ['Roof_Tile_Brown'], roofSlate: ['Roof_Slate_Blue'], roofThatch: ['Roof_Thatch_Grey'], floor: ['Wood_Grey'], door: ['Oak_Dark'], thatch: 0.6, tile: 0.35
  },
  'Crater Lake': {   /* volcanic: black stone plinths and towers, ox-blood frames, ochre and sand washes, dark slate */
    stone: ['Basalt_Dark'], tower: ['Tower_Basalt'], towerBase: ['Basalt_Dark'], timber: ['Timber_OxBlood', 'Timber_OxBlood', 'Timber_Black', 'Timber_Brown'],
    infill: ['Infill_Ochre', 'Infill_Sand', 'Infill_Cream', 'Infill_Ochre'], shutter: ['Shutter_Black', 'Shutter_Red', 'Shutter_Brown', 'Shutter_Black'],
    roofTile: ['Roof_Tile_Brown'], roofSlate: ['Roof_Slate_Black'], roofThatch: ['Roof_Thatch_Straw'], floor: ['Oak_Dark'], door: ['Oak_Dark'], thatch: 0.2, tile: 0.3
  },
  'Highmoor': {   /* upland: black-and-white timber, limewash and pink washes, green shutters, red tile and thatch */
    stone: ['Ashlar_Warm'], tower: ['Tower_Sandstone'], towerBase: ['Tower_Stone_Dark'], timber: ['Timber_Black', 'Timber_Black', 'Timber_DarkOak', 'Timber_Brown'],
    infill: ['Infill_Limewash', 'Infill_Pink', 'Infill_Cream', 'Infill_Limewash'], shutter: ['Shutter_Green', 'Shutter_Green', 'Shutter_Red', 'Shutter_Brown'],
    roofTile: ['Roof_Tile_Red'], roofSlate: ['Roof_Slate_Dark'], roofThatch: ['Roof_Thatch_Straw'], floor: ['Oak_Wood'], door: ['Oak_Dark'], thatch: 0.5, tile: 0.85
  }
};
let MATCUR854 = null;   /* the materials of the structure being built (null: none — the old constants) */
function mapName854() { return 'Highmoor'; }
function theme854() { return THEME854.Highmoor; }
/* a preset's colour (an unknown id is a missing asset: the validation reports it; the colour falls back to grey) */
function matCol854(id) { const c = MAT854[id]; if (!c) { (G.matMissing854 || (G.matMissing854 = new Set())).add(id); return [0.5, 0.5, 0.5]; } return c; }
/* one pick for a slot: always one die, so a forced preset (a renovation) leaves every later die where it was */
function pick854(T, slot, R, force) { const L = T[slot] || THEME854.mixed[slot], i = Math.floor(R() * L.length); return force && force[slot] ? force[slot] : L[Math.min(L.length - 1, i)]; }
/* the slot's colour now: the structure's own, else the old constant */
function slot854(slot, dflt) { return MATCUR854 && MATCUR854[slot] ? matCol854(MATCUR854[slot]) : dflt; }
//# sourceURL=game/5-world/1560_v85_4_materials.js

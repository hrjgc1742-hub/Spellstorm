/* ===== 0090_mages-model-animation-cape-cloth.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Mages: model, animation, cape cloth, movement ===== */
const ROBES = [[0.62, 0.12, 0.16], [0.12, 0.48, 0.3], [0.42, 0.18, 0.62], [0.1, 0.44, 0.5], [0.75, 0.5, 0.12], [0.16, 0.16, 0.2], [0.85, 0.85, 0.88], [0.45, 0.3, 0.18], [0.8, 0.35, 0.55], [0.3, 0.36, 0.42], [0.55, 0.62, 0.18], [0.25, 0.25, 0.6]];
const CAPES = [[0.1, 0.12, 0.35], [0.85, 0.7, 0.2], [0.08, 0.3, 0.15], [0.5, 0.1, 0.5], [0.15, 0.15, 0.18], [0.9, 0.9, 0.92], [0.2, 0.5, 0.75], [0.6, 0.3, 0.1], [0.7, 0.1, 0.12], [0.3, 0.6, 0.55]];
const TRIMS = [[0.95, 0.78, 0.3], [0.85, 0.85, 0.9], [0.3, 0.9, 0.8], [0.95, 0.5, 0.2], [0.7, 0.5, 1.0]];
const SKINS = [[0.96, 0.8, 0.68], [0.87, 0.67, 0.52], [0.7, 0.5, 0.36], [0.52, 0.36, 0.25], [0.98, 0.86, 0.76]];
const ORBS = [[1.0, 0.5, 0.25], [0.6, 1.0, 0.5], [1.0, 0.45, 0.8], [0.85, 0.6, 1.0], [1.0, 0.9, 0.4], [0.4, 1.0, 0.9], [1.0, 0.35, 0.35]];
const BOT_NAMES = ['Morgana', 'Alder', 'Zephyrine', 'Thorne', 'Elowen', 'Grimwald', 'Isolde', 'Fenwick', 'Seraphine', 'Balthazar', 'Nyx', 'Corvin', 'Lyra', 'Magnus', 'Rowena', 'Tobias', 'Wren', 'Ignatius', 'Ophelia', 'Quill', 'Sable', 'Ulric', 'Vesper', 'Yara', 'Kael', 'Mirabel', 'Orrin', 'Pip', 'Hestia', 'Dorian', 'Esme', 'Caspian', 'Juniper', 'Lucan', 'Briar', 'Aurelia', 'Bram', 'Cassia', 'Darius', 'Ember', 'Faelan', 'Gwendolyn', 'Hollis', 'Ivor', 'Jessamy', 'Kestrel', 'Lorcan', 'Maelis', 'Niamh', 'Oberon', 'Perrin', 'Rhosyn', 'Soren', 'Tamsin', 'Ulla', 'Valen', 'Willa', 'Xander', 'Yseult', 'Zarek', 'Anwen', 'Beric', 'Celyn', 'Drystan', 'Eira', 'Fintan', 'Gideon', 'Halcyon', 'Ilsa', 'Jorah', 'Linnea', 'Mordecai', 'Nerys', 'Osric', 'Primrose', 'Rook', 'Saffron', 'Talon', 'Verity', 'Wystan'];

/* ---------- 104 Curated Stylized Characters (52 Heroines + 52 Heroes — 20 Flagships + 84 Roster Archetypes) ---------- */
const _SKIN99 = [
  [0.98, 0.89, 0.84], [0.98, 0.86, 0.79], [0.94, 0.79, 0.68],
  [0.86, 0.67, 0.52], [0.71, 0.51, 0.36], [0.5, 0.34, 0.23]
];
const _EXTRA99 = [
  /* [id, name, g, dot, hStyle, bodyCut, sk, robe, man, trim, hair, tip, eye, orb, alt(skirt/pants), acc, rib] */
  /* --- 42 Additional Heroines (total 52) --- */
  ['celestia',  'Celestia',  'f', '#fff0b3', 'halo',      'dress',      0, [0.94,0.95,0.99], [0.22,0.34,0.62], [0.98,0.84,0.4],  [0.95,0.94,0.92], [0.8,0.88,1.0],   [0.34,0.66,0.98], [1.0,0.92,0.52],  [0.86,0.92,1.0],  'none',    'capetwin'],
  ['valkyrie',  'Valkyrie',  'f', '#ffd26b', 'wings',     'tunic',      1, [0.92,0.92,0.96], [0.68,0.14,0.18], [0.96,0.78,0.28], [0.92,0.78,0.38], [0.98,0.92,0.64], [0.28,0.58,0.96], [1.0,0.84,0.36],  [0.64,0.12,0.16], 'none',    'capetwin'],
  ['empress',   'Empress',   'f', '#c92a4b', 'crown',     'longgown',   1, [0.56,0.09,0.18], [0.18,0.09,0.12], [0.96,0.78,0.32], [0.14,0.11,0.14], [0.36,0.16,0.22], [0.94,0.66,0.2],  [1.0,0.38,0.42],  [0.34,0.06,0.12], 'earring', 'longhair'],
  ['kitsune',   'Kitsune',   'f', '#ff7a33', 'foxears',   'dress',      0, [0.95,0.94,0.92], [0.82,0.22,0.12], [0.96,0.76,0.28], [0.92,0.46,0.16], [0.98,0.82,0.44], [0.96,0.68,0.16], [1.0,0.58,0.2],   [0.78,0.18,0.12], 'none',    'twintail'],
  ['succubus',  'Succubus',  'f', '#d948b8', 'horns',     'shortdress', 1, [0.14,0.1,0.18],  [0.42,0.1,0.34],  [0.92,0.34,0.68], [0.24,0.12,0.34], [0.84,0.24,0.62], [1.0,0.28,0.64],  [1.0,0.28,0.72],  [0.26,0.08,0.22], 'none',    'twintail'],
  ['cleopatra', 'Cleopatra', 'f', '#38bdf8', 'pharaoh',   'longgown',   3, [0.95,0.92,0.84], [0.12,0.32,0.68], [0.96,0.78,0.24], [0.09,0.09,0.12], [0.2,0.2,0.28],   [0.18,0.74,0.52], [0.32,0.88,0.98], [0.12,0.3,0.64],  'earring', 'longhair'],
  ['corsair',   'Corsair',   'f', '#d64545', 'pirate',    'tunic',      2, [0.68,0.14,0.18], [0.13,0.16,0.26], [0.94,0.78,0.34], [0.42,0.22,0.14], [0.68,0.34,0.2],  [0.86,0.58,0.2],  [1.0,0.74,0.3],   [0.13,0.16,0.26], 'eyepatch','scarf'],
  ['musketeer', 'Musketeer', 'f', '#3b82f6', 'beret',     'tunic',      1, [0.18,0.34,0.72], [0.12,0.18,0.34], [0.94,0.82,0.46], [0.62,0.26,0.16], [0.82,0.44,0.26], [0.42,0.68,0.42], [0.62,0.86,1.0],  [0.92,0.9,0.86],  'none',    'scarf'],
  ['nightveil', 'Nightveil', 'f', '#818cf8', 'hood',      'longgown',   0, [0.15,0.17,0.34], [0.09,0.11,0.22], [0.78,0.84,0.96], [0.84,0.88,0.96], [0.56,0.68,0.94], [0.38,0.86,0.98], [0.52,0.86,1.0],  [0.11,0.12,0.24], 'mask',    'capetwin'],
  ['sakura',    'Sakura',    'f', '#f9a8d4', 'shrine',    'dress',      0, [0.98,0.84,0.9],  [0.78,0.24,0.38], [0.98,0.86,0.54], [0.98,0.72,0.82], [1.0,0.9,0.94],   [0.86,0.26,0.42], [1.0,0.66,0.84],  [0.84,0.28,0.46], 'none',    'longhair'],
  ['athena',    'Athena',    'f', '#cbd5e1', 'wings',     'longgown',   2, [0.94,0.93,0.88], [0.22,0.46,0.52], [0.94,0.78,0.3],  [0.34,0.22,0.16], [0.56,0.38,0.26], [0.54,0.72,0.84], [0.98,0.86,0.44], [0.86,0.84,0.76], 'none',    'longhair'],
  ['morgana',   'Morgana',   'f', '#10b981', 'horns',     'longgown',   1, [0.22,0.12,0.32], [0.09,0.24,0.18], [0.34,0.88,0.64], [0.11,0.1,0.14],  [0.18,0.52,0.4],  [0.2,0.92,0.58],  [0.26,0.96,0.66], [0.12,0.08,0.2],  'earring', 'capetwin'],
  ['artemis',   'Artemis',   'f', '#6ee7b7', 'tiara',     'tunic',      0, [0.24,0.46,0.38], [0.14,0.24,0.22], [0.84,0.9,0.96],  [0.88,0.92,0.96], [0.64,0.84,0.88], [0.3,0.82,0.74],  [0.72,0.98,0.9],  [0.18,0.3,0.26],  'none',    'ponytail'],
  ['aurora',    'Aurora',    'f', '#67e8f9', 'halo',      'longgown',   0, [0.68,0.88,0.98], [0.46,0.38,0.82], [0.98,0.88,0.56], [0.96,0.8,0.74],  [0.7,0.88,1.0],   [0.64,0.44,0.98], [0.58,0.98,0.92], [0.54,0.62,0.92], 'none',    'longhair'],
  ['geisha',    'Geisha',    'f', '#34d399', 'shrine',    'longgown',   0, [0.14,0.5,0.42],  [0.76,0.16,0.22], [0.96,0.8,0.32],  [0.09,0.09,0.12], [0.24,0.14,0.2],  [0.92,0.64,0.18], [0.4,0.96,0.72],  [0.72,0.14,0.2],  'none',    'sash'],
  ['astrea',    'Astrea',    'f', '#60a5fa', 'crown',     'dress',      1, [0.16,0.28,0.68], [0.1,0.14,0.36],  [0.86,0.9,0.98],  [0.94,0.93,0.9],  [0.66,0.78,0.98], [0.24,0.5,0.98],  [0.68,0.84,1.0],  [0.1,0.18,0.48],  'earring', 'longhair'],
  ['briar',     'Briar',     'f', '#d97706', 'bob',       'tunic',      2, [0.34,0.44,0.22], [0.36,0.22,0.12], [0.88,0.68,0.28], [0.78,0.3,0.16],  [0.94,0.56,0.24], [0.28,0.76,0.38], [0.96,0.66,0.22], [0.26,0.18,0.12], 'none',    'scarf'],
  ['seraphina', 'Seraphina', 'f', '#93c5fd', 'wings',     'dress',      0, [0.94,0.96,0.99], [0.36,0.62,0.94], [0.98,0.84,0.4],  [0.94,0.8,0.48],  [1.0,0.94,0.78],  [0.34,0.7,0.98],  [0.72,0.92,1.0],  [0.5,0.74,0.98],  'none',    'capetwin'],
  ['medea',     'Medea',     'f', '#14b8a6', 'hood',      'longgown',   3, [0.18,0.18,0.22], [0.14,0.38,0.34], [0.92,0.74,0.32], [0.24,0.16,0.12], [0.16,0.52,0.46], [0.96,0.72,0.2],  [0.24,0.96,0.82], [0.12,0.24,0.22], 'earring', 'longhair'],
  ['freya',     'Freya',     'f', '#f59e0b', 'crown',     'tunic',      1, [0.9,0.86,0.78],  [0.64,0.14,0.16], [0.96,0.76,0.24], [0.92,0.74,0.3],  [1.0,0.9,0.56],   [0.22,0.52,0.92], [1.0,0.78,0.28],  [0.56,0.12,0.14], 'none',    'capetwin'],
  ['nyx',       'Nyx',       'f', '#38bdf8', 'catears',   'shortdress', 1, [0.1,0.11,0.18],  [0.14,0.18,0.42], [0.36,0.84,0.98], [0.14,0.2,0.42],  [0.38,0.76,0.98], [0.76,0.9,1.0],   [0.34,0.86,1.0],  [0.16,0.14,0.3],  'none',    'twintail'],
  ['ruby',      'Ruby',      'f', '#ef4444', 'witch',     'dress',      1, [0.78,0.12,0.16], [0.14,0.08,0.1],  [0.98,0.78,0.3],  [0.36,0.14,0.12], [0.9,0.22,0.2],   [0.98,0.26,0.26], [1.0,0.36,0.28],  [0.24,0.06,0.08], 'none',    'sash'],
  ['topaz',     'Topaz',     'f', '#fbbf24', 'beret',     'dress',      3, [0.9,0.62,0.18],  [0.3,0.18,0.1],   [0.98,0.86,0.48], [0.46,0.26,0.14], [0.78,0.48,0.22], [0.94,0.68,0.2],  [1.0,0.84,0.3],   [0.38,0.22,0.12], 'none',    'scarf'],
  ['jade',      'Jade',      'f', '#10b981', 'hime',      'longgown',   1, [0.14,0.56,0.38], [0.08,0.28,0.2],  [0.94,0.8,0.36],  [0.1,0.11,0.13],  [0.22,0.66,0.46], [0.18,0.78,0.52], [0.38,0.98,0.66], [0.92,0.94,0.88], 'none',    'longhair'],
  ['amethyst',  'Amethyst',  'f', '#a78bfa', 'tiara',     'dress',      2, [0.46,0.24,0.72], [0.22,0.1,0.38],  [0.88,0.86,0.98], [0.76,0.62,0.94], [0.94,0.82,1.0],  [0.68,0.36,0.98], [0.84,0.54,1.0],  [0.28,0.14,0.48], 'earring', 'longhair'],
  ['opal',      'Opal',      'f', '#f472b6', 'waterfall', 'dress',      0, [0.92,0.9,0.96],  [0.44,0.76,0.74], [0.98,0.78,0.88], [0.68,0.92,0.92], [0.98,0.76,0.88], [0.98,0.52,0.72], [0.78,0.98,0.92], [0.72,0.88,0.94], 'none',    'longhair'],
  ['siren',     'Siren',     'f', '#2dd4bf', 'icebraid',  'longgown',   1, [0.1,0.44,0.5],   [0.08,0.22,0.3],  [0.74,0.96,0.96], [0.48,0.86,0.84], [0.18,0.56,0.7],  [0.14,0.86,0.68], [0.32,0.98,0.9],  [0.22,0.64,0.7],  'earring', 'ponytail'],
  ['tempest',   'Tempest',   'f', '#38bdf8', 'twintail',  'shortdress', 1, [0.24,0.34,0.56], [0.12,0.18,0.32], [0.96,0.82,0.34], [0.74,0.84,0.96], [0.36,0.76,0.98], [0.98,0.84,0.24], [0.44,0.86,1.0],  [0.16,0.24,0.42], 'none',    'twintail'],
  ['solstice',  'Solstice',  'f', '#fb923c', 'pharaoh',   'dress',      3, [0.96,0.84,0.42], [0.82,0.42,0.14], [1.0,0.94,0.72],  [0.94,0.76,0.28], [1.0,0.92,0.62],  [0.96,0.58,0.16], [1.0,0.78,0.26],  [0.96,0.92,0.82], 'bindi',   'sash'],
  ['carmilla',  'Carmilla',  'f', '#9f1239', 'horns',     'longgown',   0, [0.46,0.06,0.14], [0.09,0.06,0.08], [0.86,0.84,0.9],  [0.9,0.9,0.94],   [0.64,0.14,0.22], [0.98,0.18,0.26], [1.0,0.2,0.3],    [0.12,0.05,0.08], 'none',    'capetwin'],
  ['tamsin',    'Tamsin',    'f', '#14b8a6', 'pirate',    'shortdress', 2, [0.12,0.46,0.48], [0.34,0.2,0.12],  [0.94,0.78,0.34], [0.64,0.24,0.14], [0.86,0.38,0.2],  [0.2,0.78,0.46],  [0.4,0.96,0.84],  [0.22,0.14,0.1],  'none',    'scarf'],
  ['isolde',    'Isolde',    'f', '#c4b5fd', 'elfsage',   'longgown',   0, [0.92,0.92,0.98], [0.18,0.22,0.44], [0.84,0.88,0.98], [0.84,0.8,0.94],  [0.64,0.76,0.96], [0.24,0.72,0.76], [0.68,0.88,1.0],  [0.22,0.26,0.5],  'earring', 'twintail'],
  ['mirelle',   'Mirelle',   'f', '#f43f5e', 'beret',     'shortdress', 1, [0.48,0.12,0.22], [0.92,0.88,0.82], [0.96,0.78,0.38], [0.24,0.14,0.11], [0.52,0.26,0.2],  [0.92,0.36,0.52], [1.0,0.6,0.72],   [0.18,0.1,0.14],  'none',    'sash'],
  ['hestia',    'Hestia',    'f', '#fb7185', 'shrine',    'dress',      2, [0.9,0.42,0.34],  [0.94,0.9,0.82],  [0.96,0.8,0.36],  [0.42,0.22,0.14], [0.74,0.38,0.2],  [0.96,0.68,0.2],  [1.0,0.62,0.32],  [0.95,0.92,0.84], 'none',    'sash'],
  ['vesper',    'Vesper',    'f', '#6366f1', 'hood',      'shortdress', 1, [0.14,0.18,0.38], [0.28,0.16,0.46], [0.82,0.84,0.96], [0.4,0.48,0.68],  [0.66,0.56,0.96], [0.68,0.46,0.98], [0.62,0.52,1.0],  [0.1,0.1,0.22],   'none',    'capetwin'],
  ['eira',      'Eira',      'f', '#bae6fd', 'icebraid',  'dress',      0, [0.9,0.95,1.0],   [0.16,0.26,0.48], [0.82,0.92,1.0],  [0.95,0.97,1.0],  [0.72,0.88,1.0],  [0.18,0.46,0.92], [0.68,0.92,1.0],  [0.18,0.28,0.5],  'none',    'ponytail'],
  ['saffron',   'Saffron',   'f', '#f59e0b', 'foxears',   'tunic',      3, [0.84,0.46,0.12], [0.62,0.14,0.12], [0.96,0.9,0.78],  [0.66,0.26,0.12], [0.96,0.58,0.18], [0.98,0.68,0.18], [1.0,0.64,0.2],   [0.54,0.12,0.12], 'none',    'twintail'],
  ['coral',     'Coral',     'f', '#fb7185', 'bob',       'shortdress', 2, [0.92,0.44,0.44], [0.16,0.54,0.56], [0.96,0.94,0.9],  [0.92,0.58,0.44], [1.0,0.8,0.68],   [0.2,0.82,0.8],   [1.0,0.58,0.62],  [0.18,0.58,0.6],  'none',    'sash'],
  ['onyx',      'Onyx',      'f', '#94a3b8', 'twintail',  'shortdress', 1, [0.12,0.12,0.15], [0.58,0.1,0.16],  [0.82,0.84,0.9],  [0.09,0.09,0.12], [0.46,0.12,0.18], [0.96,0.68,0.2],  [1.0,0.28,0.34],  [0.16,0.06,0.1],  'none',    'twintail'],
  ['lyra',      'Lyra',      'f', '#fde047', 'halo',      'dress',      1, [0.94,0.9,0.8],   [0.24,0.52,0.86], [0.96,0.82,0.3],  [0.94,0.84,0.58], [1.0,0.94,0.78],  [0.96,0.74,0.2],  [1.0,0.88,0.4],   [0.24,0.5,0.84],  'none',    'longhair'],
  ['zara',      'Zara',      'f', '#22d3ee', 'pharaoh',   'tunic',      5, [0.14,0.36,0.72], [0.12,0.56,0.44], [0.96,0.8,0.26],  [0.09,0.08,0.1],  [0.16,0.42,0.48], [0.98,0.76,0.22], [0.26,0.94,0.96], [0.94,0.88,0.74], 'earring', 'sash'],
  ['ravenna',   'Ravenna',   'f', '#a855f7', 'witch',     'longgown',   1, [0.12,0.1,0.2],   [0.34,0.12,0.52], [0.82,0.84,0.94], [0.09,0.08,0.13], [0.44,0.2,0.68],  [0.78,0.42,1.0],  [0.78,0.46,1.0],  [0.18,0.1,0.28],  'none',    'capetwin'],
  /* --- 42 Additional Heroes (total 52) --- */
  ['sunwukong', 'Sunwukong', 'm', '#f97316', 'crown',     'armor',      2, [0.76,0.16,0.12], [0.94,0.72,0.2],  [0.98,0.82,0.28], [0.64,0.24,0.12], [0.96,0.56,0.18], [0.98,0.72,0.16], [1.0,0.64,0.18],  [0.22,0.14,0.1],  'none',    'headtie'],
  ['shogun',    'Shogun',    'm', '#dc2626', 'samurai',   'armor',      2, [0.58,0.1,0.12],  [0.1,0.1,0.13],   [0.94,0.76,0.26], [0.1,0.1,0.13],   [0.26,0.2,0.24],  [0.94,0.62,0.18], [1.0,0.28,0.24],  [0.12,0.11,0.14], 'goatee',  'capetwin'],
  ['ronin',     'Ronin',     'm', '#64748b', 'samurai',   'longcoat',   2, [0.18,0.24,0.38], [0.34,0.36,0.4],  [0.78,0.66,0.42], [0.16,0.17,0.22], [0.3,0.32,0.38],  [0.24,0.28,0.34], [0.7,0.84,1.0],   [0.14,0.16,0.22], 'scar',    'ponytail'],
  ['blackbeard','Blackbeard','m', '#b91c1c', 'pirate',    'longcoat',   3, [0.14,0.14,0.17], [0.52,0.1,0.12],  [0.92,0.74,0.28], [0.1,0.1,0.12],   [0.22,0.2,0.24],  [0.9,0.6,0.2],    [1.0,0.52,0.18],  [0.12,0.12,0.14], 'beard',   'capetwin'],
  ['corsairk',  'Admiral',   'm', '#3b82f6', 'pirate',    'jacket',     2, [0.12,0.2,0.42],  [0.92,0.9,0.84],  [0.96,0.78,0.28], [0.36,0.22,0.14], [0.56,0.36,0.22], [0.24,0.58,0.9],  [0.52,0.84,1.0],  [0.14,0.18,0.28], 'eyepatch','none'],
  ['pharaoh',   'Pharaoh',   'm', '#eab308', 'pharaoh',   'longcoat',   4, [0.92,0.88,0.76], [0.12,0.32,0.68], [0.98,0.78,0.2],  [0.1,0.1,0.13],   [0.18,0.24,0.38], [0.18,0.8,0.58],  [1.0,0.82,0.24],  [0.14,0.26,0.52], 'goatee',  'none'],
  ['illusion',  'Illusion',  'm', '#e11d48', 'tophat',    'longcoat',   1, [0.1,0.1,0.14],   [0.58,0.08,0.18], [0.94,0.9,0.82],  [0.12,0.1,0.14],  [0.26,0.18,0.28], [0.68,0.32,0.94], [0.98,0.34,0.56], [0.1,0.1,0.14],   'glasses', 'capetwin'],
  ['gentleman', 'Phantom',   'm', '#cbd5e1', 'tophat',    'jacket',     0, [0.16,0.18,0.28], [0.09,0.1,0.16],  [0.94,0.78,0.34], [0.84,0.86,0.9],  [0.64,0.68,0.78], [0.36,0.68,0.96], [0.76,0.88,1.0],  [0.12,0.13,0.2],  'goatee',  'scarf'],
  ['aragorn',   'Strider',   'm', '#4d7c0f', 'witcher',   'armor',      2, [0.22,0.3,0.2],   [0.28,0.19,0.12], [0.74,0.74,0.78], [0.24,0.17,0.13], [0.38,0.28,0.22], [0.46,0.54,0.42], [0.62,0.9,0.58],  [0.16,0.14,0.12], 'beard',   'ponytail'],
  ['paladin',   'Paladin',   'm', '#60a5fa', 'crown',     'armor',      1, [0.9,0.92,0.96],  [0.16,0.34,0.72], [0.96,0.78,0.26], [0.9,0.74,0.34],  [1.0,0.9,0.58],   [0.22,0.56,0.98], [1.0,0.88,0.42],  [0.26,0.34,0.52], 'none',    'capetwin'],
  ['archangel', 'Archangel', 'm', '#fef08a', 'halo',      'longcoat',   0, [0.95,0.96,0.99], [0.28,0.54,0.88], [0.98,0.84,0.38], [0.96,0.96,0.98], [0.76,0.88,1.0],  [0.38,0.78,1.0],  [1.0,0.92,0.5],   [0.86,0.9,0.98],  'none',    'capetwin'],
  ['inferno',   'Inferno',   'm', '#ef4444', 'horns',     'armor',      3, [0.12,0.09,0.11], [0.66,0.12,0.08], [0.96,0.56,0.14], [0.92,0.92,0.96], [1.0,0.42,0.14],  [1.0,0.2,0.16],   [1.0,0.36,0.12],  [0.1,0.08,0.1],   'scar',    'capetwin'],
  ['shaolin',   'Shaolin',   'm', '#f97316', 'monk',      'tunic',      3, [0.84,0.42,0.1],  [0.64,0.12,0.1],  [0.96,0.78,0.26], [0.2,0.16,0.14],  [0.2,0.16,0.14],  [0.28,0.22,0.16], [1.0,0.76,0.26],  [0.54,0.24,0.08], 'bindi',   'none'],
  ['airbender', 'Nomad',     'm', '#38bdf8', 'monk',      'jacket',     1, [0.94,0.68,0.18], [0.76,0.24,0.12], [0.96,0.92,0.82], [0.26,0.2,0.16],  [0.26,0.2,0.16],  [0.26,0.68,0.92], [0.46,0.88,1.0],  [0.44,0.28,0.16], 'bindi',   'scarf'],
  ['kenshin',   'Kenshin',   'm', '#e11d48', 'alch',      'longcoat',   1, [0.72,0.14,0.2],  [0.94,0.92,0.88], [0.86,0.78,0.64], [0.74,0.18,0.14], [0.9,0.32,0.2],   [0.92,0.64,0.16], [1.0,0.52,0.3],   [0.16,0.18,0.26], 'scar',    'ponytail'],
  ['hoodass',   'Ezio',      'm', '#dc2626', 'hood',      'longcoat',   2, [0.92,0.91,0.88], [0.64,0.1,0.14],  [0.82,0.7,0.44],  [0.14,0.12,0.11], [0.26,0.2,0.18],  [0.56,0.4,0.24],  [1.0,0.36,0.32],  [0.16,0.16,0.2],  'mask',    'capetwin'],
  ['reaper',    'Reaper',    'm', '#2dd4bf', 'hood',      'longcoat',   0, [0.1,0.11,0.14],  [0.08,0.26,0.26], [0.46,0.92,0.86], [0.14,0.16,0.2],  [0.28,0.8,0.76],  [0.28,0.98,0.9],  [0.24,0.96,0.88], [0.08,0.09,0.12], 'mask',    'capetwin'],
  ['arthur',    'Arthur',    'm', '#2563eb', 'crown',     'longcoat',   1, [0.14,0.28,0.68], [0.92,0.92,0.96], [0.96,0.78,0.24], [0.88,0.72,0.36], [0.98,0.88,0.6],  [0.24,0.6,0.96],  [1.0,0.86,0.36],  [0.14,0.18,0.28], 'none',    'capetwin'],
  ['merlin',    'Merlin',    'm', '#60a5fa', 'wizard',    'longcoat',   2, [0.14,0.22,0.52], [0.09,0.12,0.32], [0.96,0.8,0.28],  [0.92,0.94,0.98], [0.72,0.8,0.96],  [0.44,0.76,1.0],  [0.64,0.86,1.0],  [0.12,0.16,0.36], 'beard',   'longhair'],
  ['headmaster','Albus',     'm', '#a855f7', 'wizard',    'longcoat',   1, [0.44,0.18,0.58], [0.22,0.1,0.32],  [0.96,0.8,0.28],  [0.94,0.94,0.96], [0.8,0.8,0.88],   [0.36,0.68,0.98], [0.96,0.84,0.44], [0.22,0.12,0.3],  'glasses', 'longhair'],
  ['frostking', 'Frostking', 'm', '#38bdf8', 'crown',     'armor',      0, [0.18,0.44,0.68], [0.1,0.22,0.38],  [0.82,0.95,1.0],  [0.92,0.96,1.0],  [0.52,0.86,1.0],  [0.32,0.9,1.0],   [0.46,0.94,1.0],  [0.12,0.24,0.42], 'beard',   'capetwin'],
  ['necro',     'Necrolord', 'm', '#4ade80', 'helm',      'longcoat',   0, [0.1,0.12,0.11],  [0.08,0.24,0.14], [0.74,0.78,0.72], [0.1,0.12,0.11],  [0.16,0.24,0.18], [0.34,0.98,0.46], [0.3,1.0,0.46],   [0.08,0.09,0.09], 'none',    'capetwin'],
  ['valkyrion', 'Dragoon',   'm', '#fbbf24', 'wings',     'armor',      2, [0.28,0.32,0.42], [0.16,0.18,0.26], [0.96,0.78,0.26], [0.84,0.86,0.9],  [0.64,0.68,0.78], [0.28,0.8,0.98],  [0.52,0.9,1.0],   [0.16,0.18,0.24], 'none',    'capetwin'],
  ['kitsunem',  'Kitsunor',  'm', '#f43f5e', 'foxears',   'longcoat',   0, [0.94,0.92,0.9],  [0.74,0.14,0.18], [0.96,0.78,0.28], [0.9,0.92,0.96],  [0.88,0.26,0.28], [0.96,0.68,0.18], [1.0,0.42,0.32],  [0.68,0.12,0.16], 'none',    'longhair'],
  ['dante',     'Dante',     'm', '#ef4444', 'alch',      'longcoat',   1, [0.68,0.1,0.14],  [0.1,0.1,0.13],   [0.84,0.86,0.9],  [0.9,0.91,0.94],  [0.74,0.76,0.84], [0.3,0.74,0.98],  [1.0,0.28,0.28],  [0.12,0.11,0.14], 'none',    'none'],
  ['alucard',   'Alucard',   'm', '#dc2626', 'tophat',    'longcoat',   0, [0.62,0.06,0.1],  [0.08,0.07,0.09], [0.94,0.76,0.28], [0.09,0.09,0.12], [0.22,0.08,0.12], [0.98,0.16,0.22], [1.0,0.2,0.26],   [0.08,0.08,0.1],  'glasses', 'longhair'],
  ['scorpion',  'Scorpion',  'm', '#f59e0b', 'helm',      'jacket',     3, [0.1,0.1,0.12],   [0.88,0.62,0.12], [0.98,0.76,0.2],  [0.1,0.1,0.12],   [0.24,0.18,0.1],  [1.0,0.72,0.16],  [1.0,0.62,0.14],  [0.09,0.09,0.11], 'none',    'scarf'],
  ['subzero',   'Subzero',   'm', '#0ea5e9', 'kakashi',   'jacket',     2, [0.14,0.34,0.68], [0.08,0.1,0.14],  [0.72,0.9,1.0],   [0.12,0.14,0.18], [0.32,0.68,0.94], [0.34,0.92,1.0],  [0.36,0.9,1.0],   [0.09,0.11,0.16], 'mask',    'headtie'],
  ['inuyasha',  'Inukami',   'm', '#f87171', 'foxears',   'longcoat',   0, [0.76,0.14,0.16], [0.94,0.92,0.88], [0.9,0.76,0.36],  [0.92,0.93,0.96], [0.78,0.8,0.88],  [0.96,0.72,0.18], [1.0,0.38,0.34],  [0.7,0.12,0.14],  'none',    'longhair'],
  ['tanjiro',   'Slayer',    'm', '#10b981', 'alch',      'jacket',     1, [0.16,0.52,0.34], [0.1,0.1,0.12],   [0.9,0.28,0.28],  [0.44,0.14,0.16], [0.72,0.22,0.2],  [0.78,0.2,0.2],   [0.36,0.86,0.98], [0.1,0.1,0.13],   'scar',    'earring'],
  ['musashi',   'Musashi',   'm', '#a16207', 'samurai',   'longcoat',   3, [0.34,0.24,0.16], [0.12,0.12,0.14], [0.88,0.72,0.38], [0.12,0.1,0.1],   [0.24,0.2,0.18],  [0.3,0.24,0.18],  [0.96,0.76,0.3],  [0.14,0.12,0.12], 'scar',    'scarf'],
  ['bard',      'Bard',      'm', '#2dd4bf', 'beret',     'jacket',     2, [0.14,0.48,0.44], [0.9,0.86,0.74],  [0.96,0.78,0.28], [0.46,0.28,0.16], [0.7,0.46,0.24],  [0.22,0.76,0.48], [0.4,0.96,0.8],   [0.28,0.2,0.14],  'none',    'scarf'],
  ['loki',      'Loki',      'm', '#16a34a', 'horns',     'longcoat',   1, [0.12,0.36,0.2],  [0.09,0.1,0.12],  [0.96,0.78,0.24], [0.1,0.1,0.12],   [0.18,0.36,0.22], [0.24,0.82,0.46], [0.36,0.96,0.52], [0.1,0.14,0.12],  'none',    'capetwin'],
  ['thor',      'Thorn',     'm', '#38bdf8', 'wings',     'armor',      1, [0.28,0.3,0.36],  [0.72,0.12,0.14], [0.96,0.8,0.3],   [0.92,0.76,0.34], [1.0,0.9,0.6],    [0.28,0.78,1.0],  [0.48,0.88,1.0],  [0.16,0.16,0.2],  'beard',   'capetwin'],
  ['zeus',      'Skyfather', 'm', '#7dd3fc', 'halo',      'longcoat',   2, [0.94,0.94,0.98], [0.16,0.36,0.72], [0.98,0.82,0.26], [0.94,0.95,0.98], [0.76,0.84,0.96], [0.44,0.88,1.0],  [0.64,0.92,1.0],  [0.2,0.34,0.62],  'beard',   'capetwin'],
  ['anubis',    'Anubis',    'm', '#facc15', 'pharaoh',   'armor',      5, [0.1,0.1,0.14],   [0.12,0.42,0.48], [0.96,0.78,0.2],  [0.1,0.1,0.13],   [0.92,0.72,0.2],  [0.98,0.82,0.18], [1.0,0.84,0.22],  [0.09,0.09,0.12], 'none',    'none'],
  ['dracula',   'Count',     'm', '#be123c', 'strange',   'longcoat',   0, [0.12,0.1,0.14],  [0.66,0.06,0.12], [0.84,0.86,0.92], [0.09,0.09,0.12], [0.68,0.72,0.78], [0.96,0.18,0.22], [1.0,0.22,0.28],  [0.1,0.08,0.12],  'goatee',  'capetwin'],
  ['balthazar', 'Balthazar', 'm', '#10b981', 'wizard',    'longcoat',   4, [0.14,0.38,0.28], [0.38,0.24,0.12], [0.94,0.74,0.26], [0.14,0.12,0.12], [0.32,0.24,0.2],  [0.94,0.7,0.2],   [0.44,0.96,0.62], [0.16,0.24,0.2],  'beard',   'longhair'],
  ['corvin',    'Tideblade', 'm', '#0ea5e9', 'pirate',    'jacket',     5, [0.22,0.26,0.34], [0.66,0.12,0.16], [0.86,0.88,0.92], [0.11,0.1,0.12],  [0.24,0.22,0.26], [0.96,0.68,0.2],  [0.36,0.86,1.0],  [0.12,0.14,0.18], 'scar',    'scarf'],
  ['caspian',   'Caspian',   'm', '#60a5fa', 'crown',     'armor',      3, [0.16,0.34,0.68], [0.62,0.12,0.16], [0.88,0.9,0.96],  [0.16,0.13,0.12], [0.32,0.24,0.2],  [0.46,0.32,0.18], [0.58,0.84,1.0],  [0.14,0.18,0.28], 'none',    'capetwin'],
  ['kael',      'Jadeeye',   'm', '#34d399', 'gojo',      'jacket',     4, [0.13,0.14,0.16], [0.09,0.3,0.22],  [0.92,0.76,0.3],  [0.16,0.22,0.18], [0.28,0.78,0.52], [0.28,0.96,0.6],  [0.32,0.98,0.62], [0.1,0.12,0.12],  'none',    'none'],
  ['zarek',     'Forge',     'm', '#f97316', 'horns',     'armor',      5, [0.16,0.15,0.18], [0.76,0.3,0.08],  [0.96,0.72,0.22], [0.12,0.1,0.12],  [0.94,0.4,0.1],   [1.0,0.48,0.12],  [1.0,0.48,0.12],  [0.1,0.1,0.12],   'beard',   'capetwin']
];
const STYLES99 = {
  /* --- 10 Flagship Heroines --- */
  starlight: { name: 'Starlight', dot: '#4f8ae8', group: 'f', male: false, hStyle: 'waterfall', robe: [0.25, 0.49, 0.86], inner: [0.93, 0.96, 1.0], mantle: [0.16, 0.25, 0.46], trim: [0.95, 0.82, 0.46], orb: [0.55, 0.88, 1.0], cape: [0.2, 0.36, 0.68], hair: [0.8, 0.88, 0.98], hairTip: [0.88, 0.72, 0.9], skin: [0.98, 0.86, 0.79], eye: [0.34, 0.56, 0.96], bootCol: [0.16, 0.24, 0.44], bootCuff: [0.93, 0.96, 1.0] },
  crimson:   { name: 'Crimson',   dot: '#c9303b', group: 'f', male: false, hStyle: 'witch',     robe: [0.72, 0.14, 0.2],  inner: [0.96, 0.9, 0.82],  mantle: [0.14, 0.12, 0.16], trim: [0.96, 0.76, 0.34], orb: [1.0, 0.52, 0.16],  cape: [0.46, 0.1, 0.14],  hair: [0.32, 0.17, 0.14], hairTip: [0.88, 0.36, 0.18], skin: [0.98, 0.86, 0.79], eye: [0.96, 0.58, 0.2],  bootCol: [0.14, 0.12, 0.16], bootCuff: [0.78, 0.18, 0.22] },
  lunar:     { name: 'Lunar',     dot: '#84b8f2', group: 'f', male: false, hStyle: 'hime',      robe: [0.93, 0.95, 0.99], skirtCol: [0.18, 0.22, 0.48], inner: [0.94, 0.96, 1.0], mantle: [0.14, 0.17, 0.38], trim: [0.96, 0.88, 0.62], orb: [0.76, 0.92, 1.0], cape: [0.16, 0.2, 0.44], hair: [0.16, 0.2, 0.42], hairTip: [0.58, 0.82, 0.98], skin: [0.98, 0.88, 0.82], eye: [0.56, 0.62, 0.98], bootCol: [0.16, 0.2, 0.44], bootCuff: [0.96, 0.88, 0.62] },
  verdant:   { name: 'Verdant',   dot: '#3ca36a', group: 'f', male: false, hStyle: 'bob',       robe: [0.17, 0.48, 0.32], inner: [0.93, 0.94, 0.86], mantle: [0.4, 0.26, 0.17],  trim: [0.9, 0.74, 0.36],  orb: [0.42, 0.94, 0.58], cape: [0.16, 0.42, 0.28], hair: [0.88, 0.73, 0.42], hairTip: [0.98, 0.91, 0.7],  skin: [0.97, 0.84, 0.75], eye: [0.24, 0.72, 0.46], bootCol: [0.34, 0.21, 0.13], bootCuff: [0.92, 0.94, 0.86] },
  violet:    { name: 'Violet',    dot: '#9b64e0', group: 'f', male: false, hStyle: 'twintail',  robe: [0.42, 0.22, 0.66], inner: [0.93, 0.9, 0.99],  mantle: [0.16, 0.12, 0.22], trim: [0.84, 0.86, 0.96], orb: [0.78, 0.48, 1.0],  cape: [0.28, 0.14, 0.46], hair: [0.7, 0.58, 0.88],  hairTip: [0.96, 0.86, 0.96], skin: [0.98, 0.86, 0.8],  eye: [0.74, 0.46, 0.98], bootCol: [0.16, 0.12, 0.22], bootCuff: [0.78, 0.62, 0.96] },
  elfsage:   { name: 'Elfsage',   dot: '#dce6f2', group: 'f', male: false, hStyle: 'elfsage',   robe: [0.94, 0.94, 0.97], inner: [0.98, 0.97, 0.95], mantle: [0.22, 0.2, 0.28],  trim: [0.92, 0.74, 0.34], orb: [0.35, 0.86, 0.92], cape: [0.74, 0.18, 0.24], hair: [0.9, 0.92, 0.96],  hairTip: [0.76, 0.8, 0.88],  skin: [0.98, 0.89, 0.84], eye: [0.24, 0.68, 0.64], bootCol: [0.3, 0.2, 0.16],   bootCuff: [0.92, 0.74, 0.34], scarfCol: [0.95, 0.95, 0.98], scarfAlt: [0.78, 0.18, 0.22] },
  scarlet:   { name: 'Scarlet',   dot: '#d92842', group: 'f', male: false, hStyle: 'tiara',     robe: [0.64, 0.09, 0.16], skirtCol: [0.28, 0.06, 0.11], inner: [0.84, 0.16, 0.24], mantle: [0.42, 0.06, 0.12], trim: [0.92, 0.26, 0.34], orb: [1.0, 0.22, 0.36],  cape: [0.56, 0.07, 0.14], hair: [0.54, 0.22, 0.16], hairTip: [0.76, 0.32, 0.18], skin: [0.97, 0.84, 0.77], eye: [0.96, 0.24, 0.34], bootCol: [0.16, 0.08, 0.1],  bootCuff: [0.74, 0.14, 0.22] },
  icequeen:  { name: 'Icequeen',  dot: '#78d8ff', group: 'f', male: false, hStyle: 'icebraid',  robe: [0.34, 0.74, 0.92], skirtCol: [0.66, 0.9, 0.99],  inner: [0.92, 0.98, 1.0],  mantle: [0.18, 0.44, 0.68], trim: [0.86, 0.97, 1.0],  orb: [0.62, 0.94, 1.0],  cape: [0.62, 0.9, 1.0],   hair: [0.95, 0.93, 0.82], hairTip: [0.82, 0.92, 0.98], skin: [0.98, 0.89, 0.84], eye: [0.26, 0.72, 0.98], bootCol: [0.26, 0.56, 0.82], bootCuff: [0.9, 0.97, 1.0] },
  sunpriest: { name: 'Sunpriest', dot: '#e8483c', group: 'f', male: false, hStyle: 'shrine',    robe: [0.96, 0.95, 0.94], skirtCol: [0.78, 0.14, 0.16], inner: [0.98, 0.97, 0.95], mantle: [0.78, 0.14, 0.16], trim: [0.96, 0.8, 0.32],  orb: [1.0, 0.82, 0.32],  cape: [0.82, 0.16, 0.18], hair: [0.11, 0.11, 0.15], hairTip: [0.24, 0.2, 0.32],  skin: [0.98, 0.87, 0.8],  eye: [0.78, 0.2, 0.22],  bootCol: [0.26, 0.14, 0.12], bootCuff: [0.96, 0.94, 0.92] },
  shadowcat: { name: 'Shadowcat', dot: '#f06498', group: 'f', male: false, hStyle: 'catears',   robe: [0.13, 0.12, 0.17], skirtCol: [0.22, 0.08, 0.14], inner: [0.95, 0.92, 0.94], mantle: [0.1, 0.09, 0.14],  trim: [0.9, 0.26, 0.42],  orb: [1.0, 0.3, 0.52],   cape: [0.16, 0.09, 0.14], hair: [0.84, 0.78, 0.86], hairTip: [0.95, 0.62, 0.78], skin: [0.98, 0.88, 0.84], eye: [0.98, 0.26, 0.42], bootCol: [0.1, 0.09, 0.13],  bootCuff: [0.86, 0.24, 0.4] },
  /* --- 10 Flagship Heroes --- */
  greybeard: { name: 'Greybeard', dot: '#8c96a4', group: 'm', male: true,  bodyCut: 'longcoat', hStyle: 'wizard',  robe: [0.46, 0.49, 0.54], inner: [0.34, 0.36, 0.41], mantle: [0.28, 0.31, 0.36], trim: [0.76, 0.72, 0.6],  orb: [0.98, 0.95, 0.82], cape: [0.34, 0.37, 0.42], hair: [0.84, 0.85, 0.88], hairTip: [0.68, 0.7, 0.75],  skin: [0.9, 0.74, 0.62],  eye: [0.38, 0.56, 0.72], pantsCol: [0.22, 0.23, 0.27], cuffCol: [0.34, 0.36, 0.41], bootCol: [0.2, 0.14, 0.1],   bootCuff: [0.32, 0.23, 0.16] },
  academy:   { name: 'Academy',   dot: '#a8282f', group: 'm', male: true,  bodyCut: 'longcoat', hStyle: 'potter',  robe: [0.14, 0.14, 0.17], inner: [0.92, 0.92, 0.94], mantle: [0.28, 0.29, 0.33], trim: [0.92, 0.72, 0.26], orb: [1.0, 0.76, 0.34],  cape: [0.14, 0.14, 0.18], hair: [0.1, 0.1, 0.13],   hairTip: [0.16, 0.16, 0.2],  skin: [0.96, 0.82, 0.72], eye: [0.24, 0.62, 0.34], pantsCol: [0.18, 0.19, 0.23], cuffCol: [0.18, 0.18, 0.22], bootCol: [0.1, 0.1, 0.12],   bootCuff: [0.18, 0.18, 0.2],  scarfCol: [0.68, 0.11, 0.16], scarfAlt: [0.94, 0.74, 0.22] },
  blindfold: { name: 'Blindfold', dot: '#6ab4ff', group: 'm', male: true,  bodyCut: 'jacket',   hStyle: 'gojo',    robe: [0.11, 0.13, 0.21], inner: [0.14, 0.16, 0.26], mantle: [0.08, 0.09, 0.14], trim: [0.76, 0.66, 0.38], orb: [0.46, 0.82, 1.0],  cape: [0.1, 0.12, 0.2],   hair: [0.93, 0.95, 0.99], hairTip: [0.8, 0.86, 0.96],  skin: [0.97, 0.85, 0.78], eye: [0.35, 0.8, 1.0],   pantsCol: [0.1, 0.12, 0.19],  cuffCol: [0.14, 0.16, 0.25], bootCol: [0.09, 0.09, 0.11], bootCuff: [0.14, 0.14, 0.17] },
  whitewolf: { name: 'Whitewolf', dot: '#b7c0cc', group: 'm', male: true,  bodyCut: 'armor',    hStyle: 'witcher', robe: [0.19, 0.19, 0.22], inner: [0.3, 0.29, 0.27],  mantle: [0.13, 0.12, 0.14], trim: [0.78, 0.8, 0.86],  orb: [1.0, 0.74, 0.24],  cape: [0.18, 0.18, 0.2],  hair: [0.9, 0.91, 0.93],  hairTip: [0.72, 0.74, 0.79], skin: [0.93, 0.8, 0.71],  eye: [0.96, 0.72, 0.16], pantsCol: [0.14, 0.13, 0.15], cuffCol: [0.24, 0.19, 0.15], bootCol: [0.14, 0.11, 0.09], bootCuff: [0.28, 0.22, 0.17] },
  shinobi:   { name: 'Shinobi',   dot: '#4d6b52', group: 'm', male: true,  bodyCut: 'jacket',   hStyle: 'kakashi', robe: [0.29, 0.39, 0.28], inner: [0.12, 0.16, 0.28], mantle: [0.14, 0.18, 0.3],  trim: [0.74, 0.78, 0.84], orb: [0.46, 0.78, 1.0],  cape: [0.16, 0.2, 0.32],  hair: [0.82, 0.84, 0.88], hairTip: [0.64, 0.67, 0.74], skin: [0.95, 0.81, 0.7],  eye: [0.18, 0.2, 0.26],  pantsCol: [0.12, 0.16, 0.27], cuffCol: [0.16, 0.2, 0.34],  bootCol: [0.12, 0.15, 0.26], bootCuff: [0.22, 0.26, 0.36] },
  sorcerer:  { name: 'Sorcerer',  dot: '#b82430', group: 'm', male: true,  bodyCut: 'longcoat', hStyle: 'strange', robe: [0.14, 0.26, 0.48], inner: [0.11, 0.18, 0.34], mantle: [0.68, 0.1, 0.14],  trim: [0.94, 0.74, 0.28], orb: [0.32, 0.94, 0.48], cape: [0.68, 0.1, 0.14],  hair: [0.12, 0.11, 0.14], hairTip: [0.66, 0.69, 0.74], skin: [0.94, 0.79, 0.68], eye: [0.34, 0.56, 0.68], pantsCol: [0.12, 0.15, 0.24], cuffCol: [0.3, 0.2, 0.12],   bootCol: [0.18, 0.13, 0.1],  bootCuff: [0.34, 0.24, 0.14] },
  windhero:  { name: 'Windhero',  dot: '#3aa856', group: 'm', male: true,  bodyCut: 'armor',    hStyle: 'linkcap', robe: [0.16, 0.49, 0.26], inner: [0.92, 0.89, 0.8],  mantle: [0.14, 0.42, 0.22], trim: [0.9, 0.74, 0.3],   orb: [0.38, 0.94, 0.54], cape: [0.16, 0.46, 0.24], hair: [0.9, 0.74, 0.34],  hairTip: [0.76, 0.58, 0.24], skin: [0.96, 0.83, 0.73], eye: [0.22, 0.56, 0.9],  pantsCol: [0.84, 0.8, 0.7],   cuffCol: [0.36, 0.23, 0.13], bootCol: [0.32, 0.2, 0.11],  bootCuff: [0.44, 0.29, 0.16] },
  thunder:   { name: 'Thunder',   dot: '#ffcf38', group: 'm', male: true,  bodyCut: 'longcoat', hStyle: 'flash',   robe: [0.95, 0.95, 0.97], inner: [0.13, 0.17, 0.26], mantle: [0.86, 0.22, 0.12], trim: [0.96, 0.62, 0.14], orb: [0.46, 0.84, 1.0],  cape: [0.94, 0.94, 0.97], hair: [0.97, 0.82, 0.24], hairTip: [0.92, 0.66, 0.12], skin: [0.97, 0.84, 0.74], eye: [0.24, 0.62, 0.98], pantsCol: [0.12, 0.16, 0.26], cuffCol: [0.16, 0.2, 0.3],   bootCol: [0.12, 0.14, 0.22], bootCuff: [0.24, 0.28, 0.36] },
  flamealch: { name: 'Flamealch', dot: '#d92f2b', group: 'm', male: true,  bodyCut: 'longcoat', hStyle: 'alch',    robe: [0.76, 0.12, 0.14], inner: [0.11, 0.11, 0.14], mantle: [0.58, 0.08, 0.1],  trim: [0.92, 0.78, 0.38], orb: [1.0, 0.56, 0.18],  cape: [0.72, 0.1, 0.12],  hair: [0.94, 0.78, 0.26], hairTip: [0.8, 0.62, 0.16],  skin: [0.97, 0.84, 0.75], eye: [0.92, 0.64, 0.16], pantsCol: [0.12, 0.12, 0.14], cuffCol: [0.24, 0.25, 0.3],  bootCol: [0.12, 0.11, 0.12], bootCuff: [0.22, 0.2, 0.22] },
  darklord:  { name: 'Darklord',  dot: '#e03131', group: 'm', male: true,  bodyCut: 'armor',    hStyle: 'helm',    robe: [0.09, 0.09, 0.12], inner: [0.13, 0.13, 0.16], mantle: [0.06, 0.06, 0.09], trim: [0.52, 0.54, 0.6],  orb: [1.0, 0.18, 0.2],   cape: [0.07, 0.07, 0.1],  hair: [0.08, 0.08, 0.11], hairTip: [0.14, 0.14, 0.18], skin: [0.12, 0.12, 0.15], eye: [1.0, 0.18, 0.2],   pantsCol: [0.08, 0.08, 0.11], cuffCol: [0.14, 0.14, 0.18], bootCol: [0.07, 0.07, 0.09], bootCuff: [0.18, 0.18, 0.22] }
};
const STYLE_IDS99 = Object.keys(STYLES99);
for (const [id, name, g, dot, hStyle, bodyCut, sk, robe, man, trim, hair, hairTip, eye, orb, alt, acc, rib] of _EXTRA99) {
  const isM = g === 'm';
  STYLES99[id] = {
    name, dot, group: g, male: isM, hStyle, bodyCut,
    robe, inner: isM ? man : [0.95, 0.94, 0.93], mantle: man, trim, orb, cape: man,
    hair, hairTip, skin: _SKIN99[sk] || _SKIN99[1], eye,
    skirtCol: isM ? null : alt, pantsCol: isM ? alt : null, cuffCol: isM ? man : null,
    bootCol: isM ? [0.14, 0.12, 0.12] : man, bootCuff: trim,
    scarfCol: man, scarfAlt: trim, acc: acc || 'none', ribbon: rib || 'sash'
  };
  STYLE_IDS99.push(id);
}
function curStyleId99() {
  const k = typeof G !== 'undefined' && G.opts && G.opts.style99;
  return STYLES99[k] ? k : 'starlight';
}
function applyStyle99(c, id) {
  const S = STYLES99[id] || STYLES99.starlight;
  c.style99 = STYLES99[id] ? id : 'starlight';
  c.hStyle99 = S.hStyle;
  c.male99 = !!S.male;
  c.bodyCut99 = S.bodyCut || 'dress';
  c.robe = S.robe.slice(); c.skirtCol99 = S.skirtCol ? S.skirtCol.slice() : null;
  c.inner = S.inner.slice(); c.mantle = S.mantle.slice(); c.trim = S.trim.slice();
  c.hat = S.mantle.slice(); c.cape = S.cape.slice(); c.orb = S.orb.slice();
  c.hair = S.hair.slice(); c.hairTip = S.hairTip.slice(); c.skin = S.skin.slice(); c.eye = S.eye.slice();
  c.bootCol99 = S.bootCol.slice(); c.bootCuff99 = S.bootCuff.slice();
  c.pantsCol99 = S.pantsCol ? S.pantsCol.slice() : null;
  c.cuffCol99 = S.cuffCol ? S.cuffCol.slice() : null;
  c.scarfCol99 = S.scarfCol ? S.scarfCol.slice() : null;
  c.scarfAlt99 = S.scarfAlt ? S.scarfAlt.slice() : null;
  c.acc99 = S.acc || 'none';
  c.ribbon99 = S.ribbon || '';
  c.kind58 = 'robe'; c.beard = null; c.hairS = 0;
  return c;
}
function mageColors(i, isPlayer) {
  if (isPlayer) {
    const c = dress56({ robe: [0.25, 0.49, 0.86], hat: [0.2, 0.36, 0.68], cape: [0.2, 0.36, 0.68], trim: [0.95, 0.82, 0.46], inner: [0.93, 0.96, 1.0], mantle: [0.16, 0.25, 0.46], skin: [0.98, 0.86, 0.79], orb: [0.55, 0.88, 1.0], beard: null, hair: [0.8, 0.88, 0.98], hairTip: [0.88, 0.72, 0.9], hairS: 0, eye: [0.34, 0.56, 0.96], kind58: 'robe', player59: true });
    return applyStyle99(c, curStyleId99());
  }
  const sid = STYLE_IDS99[Math.abs(i | 0) % STYLE_IDS99.length];
  return applyStyle99({ kind58: 'robe' }, sid);
}
/* ---------- the mage model (the figure, the outfit kinds and the legs) ---------- */
function fold53(a) { return Math.sin(8 * a + 0.4) * 0.65 + Math.sin(13 * a + 1.7) * 0.35; }
function buildMageMeshes(c) {
  const m0 = MB89.mat, a0 = MB89.auto, k0 = MB89.crisp; MB89.mat = MAT89.cloth; MB89.auto = c || null; MB89.crisp = true;   /* (crisp: a pattern's edge is a cut — MB.grid, v2.24) */   /* (cloth's own material, and the look's own rule: 1900) */
  try {
    const body = new MB(), head = new MB(), arm = new MB(), leg = new MB();
    body.push().s(BODYK74, 1, BODYK74);                                              /* (the slimmer figure) */
    body58(body, c);                                                                  /* the outfit's kind — skirt, collar, belt */
    if (c.robeD) robe56(body, c);                                                     /* the robe's design — bands, emblem, glow */
    setRobe84(body, c);                                                               /* a set's own parts, and its Artifact piece */
    body.pop();
    head.s(0.84);                                                                     /* a smaller head */
    const face90 = headT90(head, c), hairCut = null;                                  /* sculpted face, eyes, brows, hair & beard */
    head.mat = MAT89.cloth; const hat893 = head.n; if (c.hatT) { if (c.hatD) hat56(head, fit59(c.hatD, c), c.hatT); else hatDef56(head, c.hat, c.hatT); }   /* (in the outfit's colours: fit59) */   /* a found hat: its rarity in the band (in your colour, or your design) */
    else cowlT90(head, c);                                                            /* not found yet — a plain hood of the robe's cloth */
    shadeT90(head, face90, hat893, c);                                                /* the hat's shadow where a face would be */
    arm.push().s(LIMBK74, 1, LIMBK74); arm58(arm, c); arm.pop(); flatTop892(arm);    /* the sleeve of the outfit's kind, and a hand (thin) */
    const shin = new MB(); leg.push().s(LIMBK74, 1, LIMBK74); leg58(leg, c); leg.pop(); shin.push().s(LIMBK74, 1, LIMBK74); shin59(shin, c); shin.pop();                             /* trousers and shoes (a thigh and a shin — the knee bends) */
    hoodFit893(body, head, arm, c, hat893);   /* what of the hat falls onto the shoulders lies on them, over the cloak */
    const M = clothMeshes65({ body: body.build(1), head: head.build(1), arm: arm.build(1), leg: leg.build(1), shin: shin.build(1), staff: buildStaff53(c), bodyC: undefined, headC: undefined }, c, hairCut);   /* the cloth variants */
    if (c) c.fit855 = fitCheck855(c, null, M.arm ? (sleeve855(M.arm) || [0, 0])[1] : 0);   /* (how the robe fits the sleeve: 1640) */
    return M;
  } finally { MB89.mat = m0; MB89.auto = a0; MB89.crisp = k0; }
}
function buildStaff53(c) {
  const st = new MB(mulberry32(53)), wood = [0.4, 0.25, 0.13], woodD = [0.26, 0.16, 0.09], trim = c.trim || [0.95, 0.8, 0.4], orb = c.orb || [0.5, 0.9, 1];   /* isolated RNG: visual craftsmanship never shifts match dice */
  st.lathe([[0.012, -0.82], [0.036, -0.74], [0.044, -0.68], [0.037, -0.2], [0.036, 0.3], [0.034, 0.62], [0.048, 0.72], [0.036, 0.8]], (i) => scl(wood, 0.76 + 0.24 * i / 7), { seg: 8, rf: (a, y) => 1 + 0.09 * Math.sin(y * 10 + a * 2) });
  st.lathe([[0.042, -0.76], [0.046, -0.69]], trim, { seg: 8, e: 0.12 });   /* bronze butt ferrule */
  st.lathe([[0.046, -0.09], [0.049, 0.14]], woodD, { seg: 8 });   /* leather grip wrap */
  for (const gy of [-0.095, 0.145, 0.56, 0.77]) st.lathe([[0.052, gy], [0.054, gy + 0.038]], trim, { seg: 8, e: 0.18 });   /* brass ferrule rings */
  /* ornate twisted outer crook + counter-prong gilded cradle embracing the floating arcane crystal */
  st.tube([[0, 0.8, 0, 0.034], [0.04, 0.89, 0, 0.031], [0.11, 0.98, 0, 0.027], [0.125, 1.09, 0, 0.023], [0.075, 1.18, 0, 0.019], [0, 1.21, 0, 0.016], [-0.08, 1.16, 0, 0.013], [-0.11, 1.05, 0, 0.01], [-0.06, 0.94, 0, 0.008]], (i) => mixc(wood, trim, i / 9 * 0.55), { seg: 7 });
  for (const sd of [-1, 1]) st.tube([[sd * 0.032, 0.79, 0, 0.02], [sd * 0.088, 0.9, 0.02 * sd, 0.016], [sd * 0.095, 1.02, 0, 0.011], [sd * 0.045, 1.1, -0.015 * sd, 0.006]], trim, { seg: 6 });
  /* subtle halo ring around core crystal + radiant faceted crystal + orbiting micro-shards */
  const halo = []; for (let i = 0; i <= 14; i++) { const a = i / 14 * TAU; halo.push([Math.cos(a) * 0.095, 0.99, Math.sin(a) * 0.095, 0.008]); }
  st.tube(halo, trim, { seg: 4, e: 0.28 });
  st.push().t(0, 0.99, 0).crystal(6, 0.058, 0.19, orb, { e: 0.95, hb: 0.06 }).pop();
  st.push().t(0, 0.99, 0).rx(Math.PI).crystal(6, 0.052, 0.12, orb, { e: 0.9, hb: 0.04 }).pop();
  return st.build(1);
}
function freeMage(m) { if (m._sk15 && m._sk15.mesh) { freeMesh(m._sk15.mesh); m._sk15 = null; } if (m._sk15c && m._sk15c.mesh) { freeMesh(m._sk15c.mesh); m._sk15c = null; } for (const k in m.mesh) if (m.mesh[k]) freeMesh(m.mesh[k]); }

let MAGE_ID = 0;
function makeMage(name, isPlayer, col) {
  return shape63({
    id: MAGE_ID++, name, isPlayer, isBot: !isPlayer, col,
    pos: { x: 0, y: 0, z: 0 }, vel: { x: 0, y: 0, z: 0 }, yaw: 0, groundY: 0,
    state: 'ship', onGround: false, gliding: false, updraftT: 0,
    hp: 120, maxHp: 120, mana: 100, maxMana: 100, shield: 0, shieldMax: 0, shieldDelay: 0, flow: null,
    load: null, cd: { basic: 0, combo: 0 }, lv: { basic: 1, combo: 1 }, surges: 0, blinkCd: 0, stamina: 100, maxStam: 100, stamLock: false, stamDelay: 0, stamUnlockT: -9, blinks: 0, flying: false, wardT: 0, wardCd: 0, wardHit: 0, reflects: 0, hist: [], histT: 0,
    unboundT: 0,
    slowT: 0, burnT: 0, burnDps: 0, burnBy: null, burnAcc: 0, fskinT: 0, staticN: 0, staticT: 0, flash: 0, hurtT: 9, inUp: false,
    kills: 0, dmgDealt: 0, deflected: 0, place: 0, lastHit: null, lastHitKey: '', diedAt: 0,
    castT: 0, walkPh: 0, bob: 0, lean: 0, armLx: 0, armLz: 0.12, armRx: 0, armRz: -0.12, staffX: 0.18,
    in: { x: 0, z: 0, jump: false, glide: false, sprint: false, dive: false },
    mesh: buildMageMeshes(col), cape: makeCape(),
    P: { root: M4.create(), body: M4.create(), head: M4.create(), armL: M4.create(), armR: M4.create(), staff: M4.create(), legL: M4.create(), legR: M4.create(), shinL: M4.create(), shinR: M4.create(), foreL: M4.create(), foreR: M4.create(), skirtF: M4.create(), skirtL: M4.create(), skirtB: M4.create(), skirtR: M4.create() },
    tip: { x: 0, y: 0, z: 0 }, handL: { x: 0, y: 0, z: 0 }, handR: { x: 0, y: 0, z: 0 },
    ai: null, dist: 0
  });
}
/* every field a mage picks up during a match is declared when it is made, always in the same order. */
function shape63(m) {
  m.ry60 = NaN; m.aimDy15 = NaN; m.tw60 = NaN; m.ult = NaN; m.chg = NaN; m.coy39 = NaN; m.sprT34 = NaN; m.atk21 = NaN;
  m._castTok = NaN; m._dm15 = NaN; m._bal23 = NaN; m.flyT40 = NaN; m.hitT38 = NaN; m._chg = NaN;
  m.ccT9 = NaN; m.kbT60 = NaN; m.regenT = NaN; m.barrier = NaN;
  m.barrierMax = NaN; m.barrierT = NaN; m.blocks17 = NaN; m.wardMax17 = NaN; m.wards = NaN; m.overT = NaN;
  m.soakT = 0;
  m.belt25 = null; m.use25 = null; m.elxK25 = null; m.elxT25 = 0; m.hot25 = 0; m.rope25 = null;   /* the belt and what it is doing (0395) */
  m.dashT = NaN; m.dashX = NaN; m.dashZ = NaN; m.dashM = NaN; m.monKills = NaN; m.drR35N = NaN; m.drR35T = NaN; m.rootT = NaN;
  m.ults = NaN; m.ultHitS = NaN; m.ultHitT = NaN;
  m.cl65 = undefined; m.cl65on = false; m._sk15 = undefined; m._sk15c = undefined;
  m.path66 = undefined; m.look66 = undefined; m.jet66 = NaN; m.flyLock66 = NaN;
  m.gear16 = undefined; m.wpnObj = undefined; m.wpnKind = undefined; m.wpnEl = undefined; m.wpnDk = undefined; m.book0 = undefined;
  m.book = undefined; m.bookT = undefined; m.wpn = undefined; m.turn60 = undefined; m.act15 = undefined; m.hideWpn15 = undefined;
  m.pose15 = undefined; m.mo60 = undefined; m.poseV61 = undefined; m.orb61 = undefined; m.rise39 = undefined;
  m.spring34 = undefined; m.heldPrev = undefined; m.hold15 = undefined; m.chgSlot = undefined;
  m.hitBy38 = undefined; m.barrierBy = undefined;
  m.barrierBoom = undefined; m._echo = undefined; m.fall60 = undefined;
  m.dashHit = undefined; m.rootKind = undefined; m.rootBy = undefined;
  m.ultBy = undefined; m.sep60 = undefined;
  m._cf59 = undefined;
  m.an855 = undefined; m.act855 = undefined; m.ev855 = undefined; m.sk855 = undefined; m.fix855 = undefined;   /* (the clothes' and weapons' drawing state) */
  m.orb9411 = undefined; m.fae9411 = undefined; m.u9411 = undefined; m.urun9411 = false; m.ultAt9411 = NaN; m.ulook9411 = NaN;   /* (a shield's pieces, an ultimate's turn) */
  return m;
}

/* ---------- animation & pose ---------- */
function computePoseBase(m) {
  const P = m.P;
  M4.ident(P.root); M4.translate(P.root, m.pos.x, m.pos.y + m.bob, m.pos.z); M4.rotY(P.root, m.yaw);
  M4.copy(P.body, P.root); M4.rotX(P.body, m.lean);
  M4.copy(P.head, P.body); M4.translate(P.head, 0, 1.45, 0);
  M4.copy(P.armL, P.body); M4.translate(P.armL, SHO74, 1.36, 0); M4.rotZ(P.armL, m.armLz); M4.rotX(P.armL, m.armLx);
  M4.copy(P.armR, P.body); M4.translate(P.armR, -SHO74, 1.36, 0); M4.rotZ(P.armR, m.armRz); M4.rotX(P.armR, m.armRx);
  xf(P.armL, 0, -0.66, 0.02, m.handL); xf(P.armR, 0, -0.66, 0.02, m.handR); M4.copy(P.foreL, P.armL); M4.copy(P.foreR, P.armR);
  M4.ident(P.staff); M4.translate(P.staff, m.handR.x, m.handR.y, m.handR.z); M4.rotY(P.staff, m.yaw); M4.rotX(P.staff, m.staffX + m.lean * 0.5);
  xf(P.staff, 0, 1.0, 0, m.tip);
  legs58(m, m.lean);   /* v58 */
  skirt855(m);   /* (every pose ends with the skirt's fit pass: 1620) */
}

/* a mage never leaves the map: pulled back inside a circle 25 m from the edge */
function keepOnMap(m) { const r = hyp(m.pos.x, m.pos.z), LIM = WORLD.HALF - 25; if (r > LIM) { m.pos.x *= LIM / r; m.pos.z *= LIM / r; } }
function drawMage(m, u) {
  if (m.isMon) { drawMonster(m, u); return; }
  if (m.dummy) { drawDummy57(m, u); return; }   /* (the preview's target dummy: 0720) */
  if (m.slowT > 0 || m.chillT76 > 0) gl.uniform3f(u.uTint, 0.75, 0.9, 1.3); else if (m.berserkT > 0) gl.uniform3f(u.uTint, 1.35, 0.8, 0.7); else gl.uniform3f(u.uTint, 1, 1, 1);
  const f = Math.max(0, m.flash) / 0.12, c = f > 0 ? flashCol18(m) : W18, e = f * f * 0.35; gl.uniform3f(u.uEmit, c[0] * e, c[1] * e, c[2] * e);   /* (the hit flash: flashCol18) */
  const S = skinOf15(m); /* every part in ONE draw call */
  if (S) { const P = m.P; BONES15.set(P.body, 0); BONES15.set(P.head, 16); BONES15.set(P.armL, 32); BONES15.set(P.armR, 48); BONES15.set(m.hideWpn15 ? ZERO15 : (P.staff || IDM), 64); BONES15.set(P.off || P.staff || IDM, 80); BONES15.set(P.legL || IDM, 96); BONES15.set(P.legR || IDM, 112); BONES15.set(P.shinL || IDM, 128); BONES15.set(P.shinR || IDM, 144); BONES15.set(P.foreL || P.armL, 160); BONES15.set(P.foreR || P.armR, 176); BONES15.set(P.skirtF || P.body, 192); BONES15.set(P.skirtL || P.body, 208); BONES15.set(P.skirtB || P.body, 224); BONES15.set(P.skirtR || P.body, 240); sockets892(P); BONES15.set(SOCK892[0], 256); BONES15.set(SOCK892[1], 272); arms893(P); BONES15.set(ARM893[0], 288); BONES15.set(ARM893[1], 304); headB893(P); BONES15.set(HEADB893, 320); cuffs21(m); BONES15.set(CUFFB21[0], 336); BONES15.set(CUFFB21[1], 352); BONES15.set(P.skirtF2 || P.skirtF || P.body, 368); BONES15.set(P.skirtL2 || P.skirtL || P.body, 384); BONES15.set(P.skirtB2 || P.skirtB || P.body, 400); BONES15.set(P.skirtR2 || P.skirtR || P.body, 416); gl.uniformMatrix4fv(u['uBones[0]'], false, BONES15); drawMesh(S); if (m.gh19) snapGh19(m, S); return; }
  gl.uniformMatrix4fv(u.uModel, false, m.P.body); drawMesh(m.mesh.body);
  gl.uniformMatrix4fv(u.uModel, false, m.P.head); drawMesh(m.mesh.head);
  gl.uniformMatrix4fv(u.uModel, false, m.P.armL); drawMesh(m.mesh.arm);
  gl.uniformMatrix4fv(u.uModel, false, m.P.armR); drawMesh(m.mesh.arm);
  if (m.mesh.leg && m.P.legL) { gl.uniformMatrix4fv(u.uModel, false, m.P.legL); drawMesh(m.mesh.leg); gl.uniformMatrix4fv(u.uModel, false, m.P.legR); drawMesh(m.mesh.leg); }
  if (m.mesh.shin && m.P.shinL) { gl.uniformMatrix4fv(u.uModel, false, m.P.shinL); drawMesh(m.mesh.shin); gl.uniformMatrix4fv(u.uModel, false, m.P.shinR); drawMesh(m.mesh.shin); }
  if (m.mesh.staff) { gl.uniformMatrix4fv(u.uModel, false, m.P.staff); drawMesh(m.mesh.staff); }
  if (m.mesh.off && m.P.off) { gl.uniformMatrix4fv(u.uModel, false, m.P.off); drawMesh(m.mesh.off); }
}

/* ---------- movement & collision ---------- */
const GRAV = 24, JUMP_V = 10.2;
/* v40 flight: no double jump. */
const FLY40 = [{ cost: 22, up: 6.5, top: 18 }, { cost: 18, up: 7.2, top: 22 }, { cost: 14.5, up: 8, top: 27 }, { cost: 11, up: 8.8, top: 32 }, { cost: 8, up: 9.6, top: 38 }];
function fly40(m) { const F = FLY40[(m.gear16 && m.gear16.boots) || 0]; return { cost: F.cost, up: F.up, top: Math.max(SKY95.over, SKY95.top - (m.groundY || 0)) }; }   /* (one sky: the flight asks "over the top?" from the ground under you, 2170) */
function collideMage(m) {
  const x0 = m.pos.x, z0 = m.pos.z;
  /* (the grid walk of forCols written out here — the callback was a new closure on every call, for every mage, every frame) */
  colStamp++;
  const GS = WORLD.GS, H = WORLD.HALF, GN = WORLD.GN, r = 1.0;
  const i0 = Math.max(0, Math.floor((x0 - r + H) / GS)), i1 = Math.min(GN - 1, Math.floor((x0 + r + H) / GS));
  const j0 = Math.max(0, Math.floor((z0 - r + H) / GS)), j1 = Math.min(GN - 1, Math.floor((z0 + r + H) / GS));
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    const cell = WORLD.grid[j * GN + i];
    for (let k = 0; k < cell.length; k++) {
      const c = cell[k]; if (c.s === colStamp) continue; c.s = colStamp;
      if (c.top <= m.pos.y + STEP || c.bot > m.pos.y + 1.9) continue;
      /* a slab over your shoulders is a ceiling */
      if (!m.onGround && c.bot >= m.pos.y + 1.35 && insideCol(c, m.pos.x, m.pos.z, 0.28)) { m.pos.y = c.bot - 1.9; if (m.vel.y > 0) m.vel.y = 0; continue; }
      const dx = m.pos.x - c.x, dz = m.pos.z - c.z;
      if (c.t === 0) { const R = c.r + 0.42, d2 = dx * dx + dz * dz; if (d2 < R * R) { const d = Math.sqrt(d2) || 1e-4; m.pos.x = c.x + dx / d * R; m.pos.z = c.z + dz / d * R; } }
      else {
        let lx = c.cs * dx - c.sn * dz, lz = c.sn * dx + c.cs * dz; const hw = c.hw + 0.42, hd = c.hd + 0.42;
        if (Math.abs(lx) < hw && Math.abs(lz) < hd) {
          if (hw - Math.abs(lx) < hd - Math.abs(lz)) lx = (lx < 0 ? -1 : 1) * hw; else lz = (lz < 0 ? -1 : 1) * hd;
          m.pos.x = c.x + c.cs * lx + c.sn * lz; m.pos.z = c.z - c.sn * lx + c.cs * lz;
        }
      }
    }
  }
  const px = m.pos.x - x0, pz = m.pos.z - z0, pl = hyp(px, pz);
  if (pl > 1e-5) { const nx = px / pl, nz = pz / pl, vn = m.vel.x * nx + m.vel.z * nz; if (vn < 0) { m.vel.x -= vn * nx; m.vel.z -= vn * nz; } }
}
function moveMage(m, dt) {
  const I = m.in;
  let speed = (I.sprint ? 10.2 : 6.8) * runK95(m);   /* (boots — up to 15% faster) */
  if (m.soakT > 0) speed *= 0.9 * PAS28.undertow; /* soaked by water magic (and Water's Undertow, a further 15%: 0690) */
  if (m.gs28 > G.time) speed *= m.gk28;   /* (the ground under you: 1990) */
  if (m.slowT > 0) speed *= 0.65; else if (m.chillT76 > 0) speed *= chillMul99(m);   /* (Frost's chill, 20%) */
  if (m.overT > 0 && m.hyp76 > 0) speed *= 1 + m.hyp76;   /* (Storm's Hyper) */
  if (m.wsw78 > G.time) speed *= WND78.tor.slowK;   /* (windswept in Wind's hunting tornado) */
  if (m.chg > 0) speed *= 0.75; /* charging a spell slows you a little */
  if (m.onGround && m.pos.y < -0.55) speed *= 0.6;
  const hold = m.rootT > 0; let wx = hold ? 0 : I.x, wz = hold ? 0 : I.z; const wl = hyp(wx, wz); if (wl > 1) { wx /= wl; wz /= wl; }
  /* a push staggers you for a moment (knock60): your feet lose their grip, so it carries you */
  const st = m.kbT60 > 0; if (st) m.kbT60 = Math.max(0, m.kbT60 - dt);
  /* v39 jump: a little higher and snappier */
  if (m.onGround) m.coy39 = 0.12; else if (m.coy39 > 0) m.coy39 -= dt;
  const jumpNow = I.jump && !hold && (m.onGround || m.coy39 > 0);
  if (jumpNow) { m.vel.y = JUMP_V * (m.pos.y < -0.8 ? 0.82 : 1) * (hasPerk25(m, 'boots', 'feather') ? PK25.jump : 1); jump60(m); m.onGround = false;   /* (lower out of deep water) */ m.coy39 = 0; m.rise39 = true; m.vel.x += wx * 1.6; m.vel.z += wz * 1.6; if (m.dist < 40 || m.isPlayer) burst(m.pos.x, m.pos.y + 0.05, m.pos.z, [0.75, 0.7, 0.62], 6, 2, 0.3, 0.12, 2); }
  if (m.vel.y <= 0) m.rise39 = false;
  if (m.onGround && !jumpNow) {
    const S = slope60(m, wx, wz);   /* slower uphill, quicker downhill; on cliffs the feet slip */
    if (S.sx || S.sz) { m.vel.x += S.sx * dt; m.vel.z += S.sz * dt; }
    const a = 1 - Math.exp(-(st ? KB60.ground : 14 * S.grip * (m.slip87 > G.time ? ICE87.ice.grip : 1)) * dt);   /* (on black ice the feet keep 40% of their grip) */
    m.vel.x += (wx * speed * S.f - m.vel.x) * a; m.vel.z += (wz * speed * S.f - m.vel.z) * a;
  } else {
    /* holding Space in the air flies you up while your mana lasts (boots: cheaper, faster, higher) */
    m.flying = false;
    if (I.fly && !hold && !m.inUp && m.state === 'alive' && !(m.flyLock66 > G.time)) {   /* (a Gravity Well holds fliers down) */
      const F = fly40(m), h = m.pos.y - m.groundY, top = h > F.top, cost = F.cost * (top ? 0.45 : 1) * (m.jet66 > G.time ? 0.4 : 1) * dt;   /* (Thermal Jet: 60% cheaper) */
      if (m.mana > cost) {
        m.mana -= cost; m.flying = true; m.rise39 = false; m.flyT40 = (m.flyT40 || 0) + dt; wear25(m, 'boots', WEAR25.fly * dt);
        const want = top ? 0 : F.up; m.vel.y += (want - m.vel.y) * (1 - Math.exp(-5 * dt)) + GRAV * dt;   /* (cancels gravity below) */
        if ((m.dist < 80 || m.isPlayer) && FXR18() < dt * 30) part(m.pos.x + fxr83(-0.3, 0.3), m.pos.y + fxr83(-0.1, 0.3), m.pos.z + fxr83(-0.3, 0.3), fxr83(-0.6, 0.6), fxr83(-3, -1.5), fxr83(-0.6, 0.6), 0.45, 0.16, 0.03, 0.55, 0.78, 1, 0.8, 0, 0);
      } else if (m.isPlayer) { MANAF78.t = uiNow78(); }
    }
    m.vel.y -= GRAV * dt * (m.rise39 && I.jumpHeld === false ? 2.3 : m.vel.y < 0 && !m.flying && !I.glide && !m.inUp ? 1.35 : 1);
    if (m.inUp) {
      m.vel.y += (24 - m.vel.y) * (1 - Math.exp(-5 * dt));
      const a = 1 - Math.exp(-4 * dt);
      m.vel.x += (wx * 3.5 - m.vel.x) * a; m.vel.z += (wz * 3.5 - m.vel.z) * a;
      m.gliding = true;
    }
    const glide = !m.inUp && !m.flying && I.glide && m.vel.y < 0 && (m.pos.y - m.groundY) > 0.9 && !(m.flyLock66 > G.time);
    if (!m.inUp) m.gliding = glide;
    if (m.inUp) { /* lifted by the column */ } else if (glide) {
      if (m.vel.y < -3) m.vel.y += (-3 - m.vel.y) * (1 - Math.exp(-8 * dt));
      let gx = wx, gz = wz; if (wl < 0.1) { gx = Math.sin(m.yaw); gz = Math.cos(m.yaw); }
      /* a glide keeps its speed and turns in an arc — it can't stop dead or back up in mid-air */
      const gs = hyp(m.vel.x, m.vel.z), want = Math.atan2(gx, gz), hd = approachAng(gs > 1 ? Math.atan2(m.vel.x, m.vel.z) : want, want, (st ? KB60.turn : 2.4) * dt);
      const ns = gs + (13.5 - gs) * (1 - Math.exp(-(st ? 0.6 : 2.2) * dt));
      m.vel.x = Math.sin(hd) * ns; m.vel.z = Math.cos(hd) * ns;
    } else if (wl > 0.1) {
      const a = 1 - Math.exp(-(st ? KB60.air : 5.5) * dt);   /* steadier steering in the air (unless a push staggers you) */
      m.vel.x += (wx * speed - m.vel.x) * a; m.vel.z += (wz * speed - m.vel.z) * a;
    }
    if (m.flying) { const F = fly40(m), a = 1 - Math.exp(-(st ? KB60.fly : 4) * dt); m.vel.x += (wx * Math.max(speed, 7 + F.up * 0.3) - m.vel.x) * a; m.vel.z += (wz * Math.max(speed, 7 + F.up * 0.3) - m.vel.z) * a; }
  }
  if (m.rope25) ropePull25(m, dt);   /* a Grapple Rope pulls you to its hook (0395) */
  else if (m.dash14 > G.time && !(m.rootT > 0)) {   /* the dash carries you: straight on at its speed, falling slower (blinkMage) */
    m.vel.x = m.dsx14 * DASH14.v; m.vel.z = m.dsz14 * DASH14.v; if (m.vel.y < 0) m.vel.y *= 0.5;
  } else if (m.dash14) { m.dash14 = 0; m.vel.x = m.dsx14 * 10.2; m.vel.z = m.dsz14 * 10.2; if (m.dist < 100 || m.isPlayer) dashFx19(m, m.dsx14, m.dsz14, 1); }   /* (it ends at a run, as the blink did; a puff where you stop) */
  I.fly = false;
  if (m.vel.y < -42) m.vel.y = -42;
  /* a fast push or a slow frame moves in steps of at most 0.45 m */
  const stepL = hyp3(m.vel.x, m.vel.y, m.vel.z) * dt, nSub = stepL > 0.45 ? Math.min(8, Math.ceil(stepL / 0.45)) : 1, sdt = dt / nSub;
  for (let i = 0; i < nSub; i++) {
    m.pos.x += m.vel.x * sdt; m.pos.y += m.vel.y * sdt; m.pos.z += m.vel.z * sdt;
    collideMage(m);
    if (nSub > 1 && m.vel.y < 0) { const g = groundAt(m.pos.x, m.pos.z, m.pos.y); if (m.pos.y < g) m.pos.y = g; }
  }
  keepOnMap(m);
  const g = groundAt(m.pos.x, m.pos.z, m.pos.y); m.groundY = g;
  if (m.pos.y <= g) {
    if (!m.onGround) { if (m.vel.y < -7) landFx(m); land60(m, -m.vel.y); }   /* (the landing squash, the camera's dip, a splash) */
    m.pos.y = g; if (m.vel.y < 0) m.vel.y = 0; m.onGround = true; m.gliding = false; m.flying = false;
  } else if (m.onGround) {
    if (m.pos.y - g < 0.7 && m.vel.y <= 0.01) m.pos.y = g; else m.onGround = false;
  }
}
function updateDrop(m, dt) {
  const I = m.in, dive = I.dive;
  m.vel.y += ((dive ? -30 : -9) - m.vel.y) * (1 - Math.exp(-2.2 * dt));
  const sp = dive ? 12 : 19;
  let wx = I.x, wz = I.z; const wl = hyp(wx, wz); if (wl > 1) { wx /= wl; wz /= wl; }
  const a = 1 - Math.exp(-1.8 * dt);
  m.vel.x += (wx * sp - m.vel.x) * a; m.vel.z += (wz * sp - m.vel.z) * a;
  m.pos.x += m.vel.x * dt; m.pos.y += m.vel.y * dt; m.pos.z += m.vel.z * dt;
  keepOnMap(m);
  m.gliding = true;
  const g = groundAt(m.pos.x, m.pos.z, m.pos.y);
  if (m.pos.y - g < 8 && m.vel.y < -4) m.vel.y += (-4 - m.vel.y) * (1 - Math.exp(-6 * dt));
  if (m.pos.y <= g + 0.05) {
    land60(m, -m.vel.y);   
    m.pos.y = g; m.vel.y = 0; m.state = 'alive'; m.onGround = true; m.gliding = false; m.groundY = g;
    collideMage(m); landFx(m);
    if (m.isPlayer) onPlayerLand();
  }
}
function landFx(m) { EnvironmentFX18.land(m); }
//# sourceURL=game/4-mages/0090_mages-model-animation-cape-cloth.js

/* ============================ SPELLSTORM BATTLE ROYALE · THE GAME SCRIPT · TABLE OF CONTENTS ============================
   210 modules (src/game) in nine sections (src/sections.json). The number is the line of the module's banner in this
   page (its code starts on the next line). The sections only map the code: the modules run in name order, as listed in src/game.
   Each module runs as its own script, named game/<section>/<module>.js (build.py; section folders 1-core, 2-saves, 3-graphics,
   4-mages, 5-world, 6-spells, 7-elements, 8-bots, 9-ui; one digit first: the error note reads it) — an error names its piece
   and the line in it (line 1: its banner), and so does the game's error note. game/prelude.js holds the page's input until
   the last piece, game/start.js, boots the game.
   1 · Core
       constants and helpers, the system layer (hooks, scenes, jobs, look dice, every shader's source), the game flow
       (startMatch and update as lists of steps), game state, input, player control, the camera, the error note
       1112  0010_start.js
       1725  0030_spellstorm-battle-royale-a-single.js
       1804  0040_v83_the-game-as-one-system.js
      10512  0670_v52_the-game-s-flow-in.js
      22016  1240_game-state-input-loop-rendering.js
      37273  2280_v992_error-note.js
   2 · Saves & Papers
       gameplay data (record, import/export), admission, papers as files and as text
      27996  1660_v86_2_record.js
      28144  1670_v86_2_data.js
      28472  1690_v86_2_data-ui.js
      28544  1700_v86_3_export.js
      33011  1975_v89_papers.js
   3 · Graphics & Effects
       the three.js bridge, detail and performance budgets, effects (billboards, particles, solid effects), glow /
       colour grade / shadows / spell lights, far detail, the storybook look; at the end of 1250: the frame loop, boot,
       switching screens, saved options
       1356  0020_v72_three-js-draws-the-game.js
       2630  0045_v83_3_one-detail-system.js
       4666  0100_fx-billboards-beams-particles.js
       6395  0300_v15_performance.js
       6444  0310_v15_solid-effects.js
       7432  0360_v15_effect-budgets-and-see-through.js
      22527  1250_graphics-glow-colour-grade-sun.js
      26589  1550_v85_3_far-detail.js
   4 · Mages & Costumes
       the mage body and skinning, animation and casting poses, cloth / strands / ragdolls, weapons, costume builders,
       the 20 wardrobe sets, robe and Tailor cut, designs worn in the game
       4240  0090_mages-model-animation-cape-cloth.js
       6614  0320_v15_casting-poses.js
      11801  0740_v56_the-wardrobe-500-looks-each.js
      12182  0760_v58_a-new-mage-and-outfits.js
      12885  0770_v59_pieces-that-fit-together.js
      12935  0780_v60_movement-animation-and-physics.js
      14954  0800_v65_cloth-that-moves-the-skirt.js
      15989  0930_v69_verlet-everywhere-it-fits.js
      16088  0940_strands-ponytail-side-locks-beard.js
      16271  0950_ragdolls.js
      16408  0970_the-per-frame-step.js
      16423  0980_blasts-an-explosion-kicks-everything.js
      17396  1010_v74_cloaks-of-five-kinds-an.js
      23580  1300_v83_4_wardrobe-sets.js
      23740  1310_v83_4_set-druid.js
      23812  1320_v83_4_set-warlock.js
      23957  1330_v83_4_set-darkmage.js
      24092  1340_v83_4_set-necromancer.js
      24219  1350_v83_4_set-shaman.js
      24401  1360_v83_4_set-witch.js
      24527  1370_v83_4_set-battlemage.js
      24671  1380_v83_4_set-sage.js
      24818  1390_v83_4_set-alchemist.js
      24949  1400_v83_4_set-plague.js
      25058  1410_v83_4_set-onmyoji.js
      25175  1420_v83_4_set-seeress.js
      25323  1430_v83_4_set-oracle.js
      25435  1440_v83_4_set-astrologer.js
      25555  1450_v83_4_set-ranger.js
      25682  1460_v83_4_set-nomad.js
      25812  1470_v83_4_set-bard.js
      25928  1480_v83_4_set-corsair.js
      26054  1490_v83_4_set-sunpriest.js
      27444  1620_v85_5_body.js
      27675  1630_v85_5_weapons.js
      27869  1640_v85_5_garments.js
      31930  1900_v88_3_char.js
      32124  1920_v88_3_weapons.js
      32424  1930_v88_3_motion.js
      32586  1940_v88_3_summons.js
      34017  2000_v89_2_robe.js
      34310  2010_v89_3_tailor.js
      34819  2020_v90_head.js
      35692  2030_v90_designs.js
      35705  2040_v90_cloth.js
   5 · World
       terrain and biomes, props and landmarks, buildings and blueprints, maps, the Academy, the skyship and the drop,
       the storm zone, loot on the ground, lairs, Frostfang, sky storms, WorldFX
       2801  0060_world-terrain-biomes-collision-decals.js
       3403  0070_props-landmarks-sky-isles-mana.js
       4046  0080_sites-watchtowers-you-can-enter.js
       5266  0180_loot-gear-lying-about.js
       5327  0190_the-spellstorm.js
       6834  0340_v15_a-bigger-world-you-can.js
       7357  0350_v16_a-bigger-island-with-more.js
       9666  0560_v39_a-kingdom-to-explore-bare.js
      10047  0630_the-island-caves-farmland-a.js
      10127  0640_v48_the-world-keeps-its-scars.js
      16353  0960_flags-and-bunting.js
      16439  0990_v72_buildings-modelled-with-three-js.js
      17299  1000_v74_buildings-see-through-them-from.js
      17995  1040_v76_2_breaches-spells-knock-holes-in.js
      20780  1210_v82_section-7-the-island.js
      26866  1560_v85_4_materials.js
      26919  1570_v85_4_components.js
      27087  1580_v85_4_blueprints.js
      27194  1590_v85_4_placement.js
      27356  1600_v85_4_validation.js
      30324  1850_v88_rails.js
      30461  1860_v88_world.js
      31063  1870_v88_lair.js
      31444  1880_v88_frostfang.js
      31845  1890_v88_2_sky-storms.js
      33690  1990_v89_worldfx.js
   6 · Spell Engine
       casting, charge, damage, statuses, shields and the bubble, gear and chests, scrolls, the upgrade tree, ultimates
       (shared rules), balance passes and spell numbers, recipes
       4895  0110_spells-basics-and-combos-v32.js
       5065  0150_blink-a-short-teleport-then.js
       5210  0170_damage-the-mana-shield-health.js
       5379  0200_v7_spell-kinds-and-statuses.js
       5457  0210_v8_spell-mods-v76-arcing-echoes.js
       5473  0220_v9_timers-falling-fire-a-bolt.js
       5998  0240_v11_hold-to-charge.js
       6096  0260_v12_ultimates-aim-assist.js
       6343  0290_v14_what-a-mage-holds.js
       6800  0330_v15_where-a-spell-leaves-from.js
       7488  0370_v16_part.js
       7512  0390_v16_tiered-gear-and-chests-v34.js
       7729  0395_belt-items.js
       8179  0400_v17_charging.js
       8225  0450_v18_spell-effects-shape-element-and.js
       9337  0490_v20_calmer-more-physical-effects.js
       9379  0500_v21_the-wand-its-guard-and.js
       9460  0510_v34_the-left-click-s-hold.js
       9470  0520_charms.js
       9496  0530_v23_balance-pass-tap-charge-level.js
       9515  0540_v35_spell-costs-and-damage-right.js
       9563  0550_v38_spell-scrolls-and-found-weapons.js
       9957  0570_v30_auto-block-like-aim-assist.js
       9964  0590_v45_levels-rarity-tricks-the-ray.js
       9974  0600_v46_the-kits-earth-s-right.js
      10502  0660_v51_spell-damage-pass.js
      10692  0680_v53_the-last-chains.js
      10762  0690_v52_damage-in-one-place.js
      15330  0810_v66_paths-v67-the-frame-the.js
      15488  0830_v67_the-upgrade-tree-v76-two.js
      15650  0850_v68_spells-made-from-templates.js
      15661  0870_casting.js
      15666  0890_the-new-spells.js
      15675  0900_the-trees.js
      15690  0910_v68_the-ultimate-unlocked-by-a.js
      15942  0920_v70_gold-and-red-scrolls-the.js
      17825  1020_v76_mastery-upgrades-come-from-fighting.js
      17878  1030_v76_the-mana-shield-as-a.js
      20128  1150_v78_4_the-feel-pass.js
      20311  1170_v79_2_balance-by-measurement.js
      26544  1530_v84_4_the-right-click-s-turn.js
      30318  1840_v88_balance.js
      32860  1970_v89_recipes.js
      36030  2080_v94_11_wards.js
      36125  2090_v94_11_ult-turn.js
      36272  2110_v94_14_spell-looks.js
      36656  2170_v95_3_gear-and-scrolls.js
      36728  2175_v96_spell-numbers.js
      36744  2180_v96_spell-sheet.js
      36904  2210_v99_bubble-absorb.js
      36941  2220_v99_scroll-strength.js
      36963  2225_v991_balance.js
   7 · Elements
       each element's own spells and looks: Arcane, Fire, Frost/Ice, Storm/Electric, Nature, Shadow/Dark, Light, Wind,
       Water, Earth; the reworked ultimates; element stats
       5051  0130_traps-spikes-and-strikes-fire.js
       5185  0160_nature-spells.js
       6074  0250_v12_shadow-the-element-its-colours.js
       6180  0270_v13_light-wind-the-elements-their.js
       6260  0280_v14_water-earth-the-elements-their.js
      10497  0650_v51_fire-rmb-flame-ward.js
      15466  0820_v66_the-arcane-and-fire-spells.js
      15577  0840_v67_the-tree-s-modes-arcane.js
      18281  1050_v76_4_the-other-elements-lines.js
      18329  1060_v76_7_fire-rodzell-s-line.js
      18591  1070_v76_9_frost-rodzell-s-line.js
      18803  1080_v76_10_storm-rodzell-s-line.js
      18989  1090_v76_11_nature-rodzell-s-line.js
      19239  1100_v76_12_shadow-rodzell-s-line.js
      19635  1110_v77_light-rodzell-s-pick.js
      19703  1120_v78_wind-rodzell-s-design.js
      19919  1130_v78_2_water-rodzell-s-pick.js
      19972  1140_v78_3_earth-rodzell-s-picks.js
      20322  1180_v79_new-looks-for-the-ten.js
      26180  1500_v83_7_arcane-rodzell-s-looks.js
      26229  1510_v84_2_the-arcane-laser.js
      26437  1520_v84_3_the-laser-stance.js
      28664  1730_v87_fire.js
      28766  1750_v87_ice.js
      28914  1760_v87_3_electric.js
      28963  1770_v87_3_wind.js
      29269  1780_v88_lich.js
      29394  1790_v88_light.js
      29616  1800_v88_nature.js
      29712  1810_v88_water.js
      30013  1820_v88_earth.js
      30263  1830_v88_stats.js
      32605  1950_v88_3_ults.js
      36326  2120_v94_14_arcane-numbers.js
      36533  2160_v95_2_smite-scrolls-balance.js
   8 · Bots & Monsters
       rival mage AI, steering, monsters and world bosses, rivals from gameplay data, evolution, the beam mind
       5523  0230_v10_monsters-bosses.js
       8884  0470_rival-mage-ai.js
       9259  0480_shared-by-the-royale-and.js
      13354  0790_v62_world-bosses-portals-in-the.js
      14480  0795_yule-thief-holiday-event.js
      28378  1680_v86_2_rivals.js
      32839  1960_v88_3_bots.js
      33319  1980_v89_evolution.js
      35895  2070_v94_10_beam-mind.js
   9 · UI, Screens & Sound
       the UI kit, menus and settings, the Academy screens, equipment page, HUD, cards and spell buttons, the Tailor,
       Admin, the opening, the gate, boarding, the loading screen, F7 view, sound
       2699  0050_v80_the-ui-kit-every-button.js
       8690  0460_v38_magic-learning-v68-the-academy.js
       9987  0610_v46_hit-feel-the-final-duel.js
      10871  0700_v53_controls-you-can-change.js
      10928  0710_v53_the-main-menu-settings-how.js
      11226  0720_v57_game-modes.js
      11519  0730_v54_the-equipment-page.js
      12074  0750_v56_items-on-the-ground-and.js
      20248  1160_loading-screen.js
      20969  1220_hud-2d-overlay.js
      21628  1225_spell-icons.js
      21832  1230_procedural-audio.js
      27941  1650_v85_5_debug.js
      35820  2060_v94_10_frames.js
      36161  2100_v94_12_spell-words.js
      36447  2130_v94_14_spell-buttons.js
      36975  2230_v99_admin.js
      37181  2240_v99_short-cards.js
      37282  2302_v991_live-numbers.js
   ======================================================================================================================== */
/* ===== 0010_start.js · 1 Config & Constants ===== */

'use strict';
//# sourceURL=game/1-core/0010_start.js

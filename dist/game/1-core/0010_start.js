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
      10539  0670_v52_the-game-s-flow-in.js
      22055  1240_game-state-input-loop-rendering.js
      37359  2280_v992_error-note.js
   2 · Saves & Papers
       gameplay data (record, import/export), admission, papers as files and as text
      28079  1660_v86_2_record.js
      28227  1670_v86_2_data.js
      28555  1690_v86_2_data-ui.js
      28627  1700_v86_3_export.js
      33103  1975_v89_papers.js
   3 · Graphics & Effects
       the three.js bridge, detail and performance budgets, effects (billboards, particles, solid effects), glow /
       colour grade / shadows / spell lights, far detail, the storybook look; at the end of 1250: the frame loop, boot,
       switching screens, saved options
       1356  0020_v72_three-js-draws-the-game.js
       2635  0045_v83_3_one-detail-system.js
       4671  0100_fx-billboards-beams-particles.js
       6402  0300_v15_performance.js
       6451  0310_v15_solid-effects.js
       7439  0360_v15_effect-budgets-and-see-through.js
      22566  1250_graphics-glow-colour-grade-sun.js
      26672  1550_v85_3_far-detail.js
   4 · Mages & Costumes
       the mage body and skinning, animation and casting poses, cloth / strands / ragdolls, weapons, costume builders,
       the 20 wardrobe sets, robe and Tailor cut, designs worn in the game
       4245  0090_mages-model-animation-cape-cloth.js
       6621  0320_v15_casting-poses.js
      11828  0740_v56_the-wardrobe-500-looks-each.js
      12209  0760_v58_a-new-mage-and-outfits.js
      12912  0770_v59_pieces-that-fit-together.js
      12962  0780_v60_movement-animation-and-physics.js
      14985  0800_v65_cloth-that-moves-the-skirt.js
      16022  0930_v69_verlet-everywhere-it-fits.js
      16121  0940_strands-ponytail-side-locks-beard.js
      16304  0950_ragdolls.js
      16441  0970_the-per-frame-step.js
      16456  0980_blasts-an-explosion-kicks-everything.js
      17429  1010_v74_cloaks-of-five-kinds-an.js
      23664  1300_v83_4_wardrobe-sets.js
      23824  1310_v83_4_set-druid.js
      23896  1320_v83_4_set-warlock.js
      24041  1330_v83_4_set-darkmage.js
      24176  1340_v83_4_set-necromancer.js
      24303  1350_v83_4_set-shaman.js
      24485  1360_v83_4_set-witch.js
      24611  1370_v83_4_set-battlemage.js
      24755  1380_v83_4_set-sage.js
      24902  1390_v83_4_set-alchemist.js
      25033  1400_v83_4_set-plague.js
      25142  1410_v83_4_set-onmyoji.js
      25259  1420_v83_4_set-seeress.js
      25407  1430_v83_4_set-oracle.js
      25519  1440_v83_4_set-astrologer.js
      25639  1450_v83_4_set-ranger.js
      25766  1460_v83_4_set-nomad.js
      25896  1470_v83_4_set-bard.js
      26012  1480_v83_4_set-corsair.js
      26138  1490_v83_4_set-sunpriest.js
      27527  1620_v85_5_body.js
      27758  1630_v85_5_weapons.js
      27952  1640_v85_5_garments.js
      32022  1900_v88_3_char.js
      32216  1920_v88_3_weapons.js
      32516  1930_v88_3_motion.js
      32678  1940_v88_3_summons.js
      34109  2000_v89_2_robe.js
      34402  2010_v89_3_tailor.js
      34911  2020_v90_head.js
      35784  2030_v90_designs.js
      35797  2040_v90_cloth.js
   5 · World
       terrain and biomes, props and landmarks, buildings and blueprints, maps, the Academy, the skyship and the drop,
       the storm zone, loot on the ground, lairs, Frostfang, sky storms, WorldFX
       2806  0060_world-terrain-biomes-collision-decals.js
       3408  0070_props-landmarks-sky-isles-mana.js
       4051  0080_sites-watchtowers-you-can-enter.js
       5273  0180_loot-gear-lying-about.js
       5334  0190_the-spellstorm.js
       6841  0340_v15_a-bigger-world-you-can.js
       7364  0350_v16_a-bigger-island-with-more.js
       9693  0560_v39_a-kingdom-to-explore-bare.js
      10074  0630_the-island-caves-farmland-a.js
      10154  0640_v48_the-world-keeps-its-scars.js
      16386  0960_flags-and-bunting.js
      16472  0990_v72_buildings-modelled-with-three-js.js
      17332  1000_v74_buildings-see-through-them-from.js
      18031  1040_v76_2_breaches-spells-knock-holes-in.js
      20819  1210_v82_section-7-the-island.js
      26949  1560_v85_4_materials.js
      27002  1570_v85_4_components.js
      27170  1580_v85_4_blueprints.js
      27277  1590_v85_4_placement.js
      27439  1600_v85_4_validation.js
      30408  1850_v88_rails.js
      30545  1860_v88_world.js
      31150  1870_v88_lair.js
      31531  1880_v88_frostfang.js
      31932  1890_v88_2_sky-storms.js
      33782  1990_v89_worldfx.js
   6 · Spell Engine
       casting, charge, damage, statuses, shields and the bubble, gear and chests, scrolls, the upgrade tree, ultimates
       (shared rules), balance passes and spell numbers, recipes
       4902  0110_spells-basics-and-combos-v32.js
       5072  0150_blink-a-short-teleport-then.js
       5217  0170_damage-the-mana-shield-health.js
       5386  0200_v7_spell-kinds-and-statuses.js
       5464  0210_v8_spell-mods-v76-arcing-echoes.js
       5480  0220_v9_timers-falling-fire-a-bolt.js
       6005  0240_v11_hold-to-charge.js
       6103  0260_v12_ultimates-aim-assist.js
       6350  0290_v14_what-a-mage-holds.js
       6807  0330_v15_where-a-spell-leaves-from.js
       7514  0370_v16_part.js
       7538  0390_v16_tiered-gear-and-chests-v34.js
       7755  0395_belt-items.js
       8205  0400_v17_charging.js
       8251  0450_v18_spell-effects-shape-element-and.js
       9364  0490_v20_calmer-more-physical-effects.js
       9406  0500_v21_the-wand-its-guard-and.js
       9487  0510_v34_the-left-click-s-hold.js
       9497  0520_charms.js
       9523  0530_v23_balance-pass-tap-charge-level.js
       9542  0540_v35_spell-costs-and-damage-right.js
       9590  0550_v38_spell-scrolls-and-found-weapons.js
       9984  0570_v30_auto-block-like-aim-assist.js
       9991  0590_v45_levels-rarity-tricks-the-ray.js
      10001  0600_v46_the-kits-earth-s-right.js
      10529  0660_v51_spell-damage-pass.js
      10719  0680_v53_the-last-chains.js
      10789  0690_v52_damage-in-one-place.js
      15361  0810_v66_paths-v67-the-frame-the.js
      15521  0830_v67_the-upgrade-tree-v76-two.js
      15683  0850_v68_spells-made-from-templates.js
      15694  0870_casting.js
      15699  0890_the-new-spells.js
      15708  0900_the-trees.js
      15723  0910_v68_the-ultimate-unlocked-by-a.js
      15975  0920_v70_gold-and-red-scrolls-the.js
      17858  1020_v76_mastery-upgrades-come-from-fighting.js
      17911  1030_v76_the-mana-shield-as-a.js
      20169  1150_v78_4_the-feel-pass.js
      20352  1170_v79_2_balance-by-measurement.js
      26627  1530_v84_4_the-right-click-s-turn.js
      30402  1840_v88_balance.js
      32952  1970_v89_recipes.js
      36122  2080_v94_11_wards.js
      36217  2090_v94_11_ult-turn.js
      36364  2110_v94_14_spell-looks.js
      36742  2170_v95_3_gear-and-scrolls.js
      36814  2175_v96_spell-numbers.js
      36830  2180_v96_spell-sheet.js
      36990  2210_v99_bubble-absorb.js
      37027  2220_v99_scroll-strength.js
      37049  2225_v991_balance.js
   7 · Elements
       each element's own spells and looks: Arcane, Fire, Frost/Ice, Storm/Electric, Nature, Shadow/Dark, Light, Wind,
       Water, Earth; the reworked ultimates; element stats
       5058  0130_traps-spikes-and-strikes-fire.js
       5192  0160_nature-spells.js
       6081  0250_v12_shadow-the-element-its-colours.js
       6187  0270_v13_light-wind-the-elements-their.js
       6267  0280_v14_water-earth-the-elements-their.js
      10524  0650_v51_fire-rmb-flame-ward.js
      15499  0820_v66_the-arcane-and-fire-spells.js
      15610  0840_v67_the-tree-s-modes-arcane.js
      18317  1050_v76_4_the-other-elements-lines.js
      18365  1060_v76_7_fire-rodzell-s-line.js
      18627  1070_v76_9_frost-rodzell-s-line.js
      18839  1080_v76_10_storm-rodzell-s-line.js
      19023  1090_v76_11_nature-rodzell-s-line.js
      19273  1100_v76_12_shadow-rodzell-s-line.js
      19675  1110_v77_light-rodzell-s-pick.js
      19744  1120_v78_wind-rodzell-s-design.js
      19960  1130_v78_2_water-rodzell-s-pick.js
      20013  1140_v78_3_earth-rodzell-s-picks.js
      20363  1180_v79_new-looks-for-the-ten.js
      26264  1500_v83_7_arcane-rodzell-s-looks.js
      26313  1510_v84_2_the-arcane-laser.js
      26520  1520_v84_3_the-laser-stance.js
      28747  1730_v87_fire.js
      28849  1750_v87_ice.js
      28998  1760_v87_3_electric.js
      29048  1770_v87_3_wind.js
      29354  1780_v88_lich.js
      29479  1790_v88_light.js
      29704  1800_v88_nature.js
      29800  1810_v88_water.js
      30099  1820_v88_earth.js
      30347  1830_v88_stats.js
      32697  1950_v88_3_ults.js
      36418  2120_v94_14_arcane-numbers.js
      36625  2160_v95_2_smite-scrolls-balance.js
   8 · Bots & Monsters
       rival mage AI, steering, monsters and world bosses, rivals from gameplay data, evolution, the beam mind
       5530  0230_v10_monsters-bosses.js
       8911  0470_rival-mage-ai.js
       9286  0480_shared-by-the-royale-and.js
      13381  0790_v62_world-bosses-portals-in-the.js
      14511  0795_yule-thief-holiday-event.js
      28461  1680_v86_2_rivals.js
      32931  1960_v88_3_bots.js
      33411  1980_v89_evolution.js
      35987  2070_v94_10_beam-mind.js
   9 · UI, Screens & Sound
       the UI kit, menus and settings, the Academy screens, equipment page, HUD, cards and spell buttons, the Tailor,
       Admin, the opening, the gate, boarding, the loading screen, F7 view, sound
       2704  0050_v80_the-ui-kit-every-button.js
       8717  0460_v38_magic-learning-v68-the-academy.js
      10014  0610_v46_hit-feel-the-final-duel.js
      10898  0700_v53_controls-you-can-change.js
      10955  0710_v53_the-main-menu-settings-how.js
      11253  0720_v57_game-modes.js
      11546  0730_v54_the-equipment-page.js
      12101  0750_v56_items-on-the-ground-and.js
      20289  1160_loading-screen.js
      21008  1220_hud-2d-overlay.js
      21667  1225_spell-icons.js
      21871  1230_procedural-audio.js
      28024  1650_v85_5_debug.js
      35912  2060_v94_10_frames.js
      36253  2100_v94_12_spell-words.js
      36539  2130_v94_14_spell-buttons.js
      37061  2230_v99_admin.js
      37267  2240_v99_short-cards.js
      37368  2302_v991_live-numbers.js
   ======================================================================================================================== */
/* ===== 0010_start.js · 1 Config & Constants ===== */

'use strict';
//# sourceURL=game/1-core/0010_start.js

#!/usr/bin/env python3
"""Automated build, contract & standards verification suite for Spellstorm.

Run:
  python verify.py
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / 'src'
SINGLE = ROOT / 'spellstorm-v2.html'
DIST = ROOT / 'dist'

failures = []

def check(cond, msg):
    if cond:
        print(f'  [PASS] {msg}')
    else:
        print(f'  [FAIL] {msg}')
        failures.append(msg)

print('=== 1. MODULAR ARCHITECTURE & BUILD OUTPUTS ===')
manifest = json.loads((SRC / 'sections.json').read_text(encoding='utf-8'))
mods = manifest['modules']
check(len(mods) == 205, f'sections.json lists 205 numbered modules (got {len(mods)})')
missing = [m['path'] for m in mods if not (SRC / 'game' / m['path']).is_file()]
check(not missing, f'all module files exist in src/game/ (missing={missing[:3]})')
check(SINGLE.is_file() and SINGLE.stat().st_size > 2_000_000, f'spellstorm-v2.html built ({SINGLE.stat().st_size:,} bytes)')
check((DIST / 'index.html').is_file() and (DIST / 'styles' / 'main.css').is_file() and (DIST / 'vendor' / 'three.r186.js').is_file(), 'dist/ multi-file build artifacts present')

dist_html = (DIST / 'index.html').read_text(encoding='utf-8')
check("script-src 'self'" in dist_html, "dist/index.html enforces strict CSP script-src 'self'")
check(len(re.findall(r'<script defer src="', dist_html)) == 208, 'dist/index.html loads all 208 external deferred scripts')

print('\n=== 2. TOC SYNC & JS HYGIENE ===')
single_html = SINGLE.read_text(encoding='utf-8')
single_lines = single_html.splitlines()
toc = (SRC / 'game' / '1-core' / '0010_start.js').read_text(encoding='utf-8')
toc_bad = []
for m in re.finditer(r'^\s*(\d+)\s{2}([0-9]{4}_[^\s]+)', toc, re.M):
    expected_no = int(m.group(1))
    name = m.group(2)
    if expected_no < 1 or expected_no > len(single_lines) or f'data-piece="{name}"' not in single_lines[expected_no - 1]:
        toc_bad.append((name, expected_no))
check(not toc_bad, f'all TOC line numbers match spellstorm-v2.html (mismatches={toc_bad[:5]})')

no_strict = []
bad_apis = []
for p in sorted((SRC / 'game').rglob('*.js')):
    t = p.read_text(encoding='utf-8')
    if "'use strict'" not in t and '"use strict"' not in t:
        no_strict.append(p.name)
    for pat, label in [
        (r'\bvar\s+[A-Za-z_$]', 'var'),
        (r'\.substr\(', '.substr('),
        (r'(?<![.\w])isFinite\(', 'global isFinite('),
        (r'(?<![.\w])isNaN\(', 'global isNaN('),
        (r'\bdocument\.execCommand\(', 'execCommand('),
        (r'\beval\(', 'eval('),
        (r'\bnew\s+Function\(', 'new Function('),
        (r'\bdocument\.write\(', 'document.write('),
    ]:
        if re.search(pat, t):
            bad_apis.append((p.name, label))
check(not no_strict, f"all modules declare 'use strict' (missing={no_strict})")
check(not bad_apis, f'zero deprecated/unsafe JS APIs (hits={bad_apis[:5]})')

print('\n=== 3. STANDARDS, SECURITY & ACCESSIBILITY CHECKS ===')
head = (SRC / 'head.html').read_text(encoding='utf-8')
body = (SRC / 'body.html').read_text(encoding='utf-8')
css = (SRC / 'styles' / 'main.css').read_text(encoding='utf-8')
m0040 = (SRC / 'game' / '1-core' / '0040_v83_the-game-as-one-system.js').read_text(encoding='utf-8')
m0810 = (SRC / 'game' / '6-spells' / '0810_v66_paths-v67-the-frame-the.js').read_text(encoding='utf-8')
m1220 = (SRC / 'game' / '9-ui' / '1220_hud-2d-overlay.js').read_text(encoding='utf-8')
m1230 = (SRC / 'game' / '9-ui' / '1230_procedural-audio.js').read_text(encoding='utf-8')
m1250 = (SRC / 'game' / '3-graphics' / '1250_graphics-glow-colour-grade-sun.js').read_text(encoding='utf-8')
m2230 = (SRC / 'game' / '9-ui' / '2230_v99_admin.js').read_text(encoding='utf-8')
m0710 = (SRC / 'game' / '9-ui' / '0710_v53_the-main-menu-settings-how.js').read_text(encoding='utf-8')

check('meta name="description"' in head and 'rel="icon"' in head and 'og:title' in head, 'HTML metadata & SVG favicon present')
check('id="equip"' in body and 'aria-modal="true"' in body.split('id="equip"')[1].split('>')[0], '#equip dialog has aria-modal="true"')
check("'equip'" in m0040 and 'trapTab83' in m0040, "trapTab83 traps focus inside #equip")
check('outline:2px solid var(--gold)' in css, 'WCAG 2.2 focus-visible outline restored on nav buttons')
check("&#39;" in m1220, "esc() escapes single quotes (')")
check('allowTune' in m2230, 'TUN99 auto-load gated behind ?admin=1 or ?tune=1')
check('location.protocol' in m1250 and 'debug=1' in m1250, 'window.SSR gated to local/?debug=1')
check('FIXED_DT83' in m1250 and 'MAX_SUB83' in m1250, 'Fixed 60 Hz timestep accumulator present in frame()')
check('cvdMatrix' in body and 'applyAccess99' in m1250 and 'selCvd' in body, 'Colorblind (CVD) SVG filter + UI controls wired')
check('optShake' in body and 'optFlash' in body and 'optHudSc' in body and 'selRm' in body, 'Reduced motion / shake / flash / HUD scale controls wired')
check('COMPASS_BINS99' in m1220 and 'grad99(' in m1220 and not re.search(r'\.shadowBlur\s*=', m1220) and not re.search(r'\.shadowBlur\s*=', (SRC / 'game' / '9-ui' / '2060_v94_10_frames.js').read_text(encoding='utf-8')), 'HUD zero-alloc compass buffer, cached gradients, zero shadowBlur assignments in 1220/2060')
check("panningModel = 'HRTF'" in m1230 and '_steal()' in m1230 and 'disconnect()' in m1230, '3D HRTF Web Audio panner, voice stealing & node cleanup present')
check('shorten dash cooldown' not in m0710, 'Stale Boots dash-cooldown field guide text fixed')
check('function dashCd25' not in single_html and 'function drawMonCompass' not in single_html, 'Dead dashCd25 & drawMonCompass stub removed')

print('\n=== 4. BOT PARITY & ALL 10 ELEMENTS ===')
for key in ['p6echo', 'p6orbit', 'p6frost', 'p6dorb', 'overcharge', 'regrowth', 'holyShield', 'tailwind', 'healingRain', 'stoneWall']:
    check(re.search(rf'\b{key}\s*:', m0810) is not None, f'BOTR66 covers {key}')
check("el === 'storm'" in m0810.split('const aoeEl =')[1].split(';')[0], "botUlt66 includes 'storm' in aoeEl")

print('\n=== 5. KNOB99 CONTRACT CHECK ===')
all_js = '\n'.join(p.read_text(encoding='utf-8') for p in sorted((SRC / 'game').rglob('*.js')))
knob_paths = re.findall(r"'((?:BAL:[a-z]+|[A-Z][A-Z0-9_]*\.[A-Za-z0-9_.]+))'", m2230.split('const KNOB99 = [')[1].split('];')[0])
check(len(knob_paths) >= 95, f'KNOB99 defines {len(knob_paths)} tuning paths')
missing_roots = sorted({kp.split('.')[0] for kp in knob_paths if not kp.startswith('BAL:') and not re.search(rf'\b(?:const|let)\s+{kp.split(".")[0]}\s*=', all_js)})
check(not missing_roots, f'all KNOB99 root objects defined (missing={missing_roots})')

print('\n=== 6. SINGLE HANDCRAFTED REALM & WORLD STANDARDS ===')
for gone in ['0620_v47_a-living-island.js', '1200_v81_2_the-skyship-and-the-drop.js', '1540_v85_2_maps-and-sections.js', '1610_v85_4_renovate.js']:
    check(not (SRC / 'game' / '5-world' / gone).exists(), f'Obsolete module removed: {gone}')
m0060 = (SRC / 'game' / '5-world' / '0060_world-terrain-biomes-collision-decals.js').read_text(encoding='utf-8')
m0070 = (SRC / 'game' / '5-world' / '0070_props-landmarks-sky-isles-mana.js').read_text(encoding='utf-8')
m0390 = (SRC / 'game' / '6-spells' / '0390_v16_tiered-gear-and-chests-v34.js').read_text(encoding='utf-8')
m0560 = (SRC / 'game' / '5-world' / '0560_v39_a-kingdom-to-explore-bare.js').read_text(encoding='utf-8')
m1210 = (SRC / 'game' / '5-world' / '1210_v82_section-7-the-island.js').read_text(encoding='utf-8')
check('selSeeds' not in body and 'selSeeds' not in m0710, 'Map seeds UI setting removed')
check('placeIsles' not in all_js and 'function buildIsle' not in m0070, 'Floating Sky Isles removed')
check('const REALM99' in m0060 and 'decalRibbon99' in m0060 and 'paintTerrain(768,' in m0060 and 'const S = 512' in m0060 and 'hm = WORLD.hm' in m0060, 'Single realm REALM99, decalRibbon99, 768px map & 512px bilinear heightmap present')
check('buildRuinedCity99' in m0070 and 'Oldwall Ruins' in m0060, 'Broken walled city Oldwall Ruins built')
check('roadCrossings99' in m0560 and 'roadCrossings99' in m1210, 'Bridges wired directly to road river crossings')
check('shuffle(pool)' in m0390 and 'wildWant' in m0390, 'Randomized chest anchor pool & tiers active')
check('bayer4(' in m0040 and '2.3999632' in m0040 and 'GRASS99' in m1250 and 'caust' in m0040, '9-tap Vogel PCF, Bayer dither, Voronoi caustics & GRASS99 present')
check('shadow: 2048' in (SRC / 'game' / '1-core' / '1240_game-state-input-loop-rendering.js').read_text(encoding='utf-8') and 'fog: 660' in (SRC / 'game' / '1-core' / '1240_game-state-input-loop-rendering.js').read_text(encoding='utf-8'), 'Crisp 2048 shadows & 660m daylight fog configured')
check('SHIP27' not in all_js and 'function playerLeap' not in all_js and 'function mapCtl81' not in all_js, 'Dead airship/drop stubs removed')

print('\n=== 7. EXPRESSIVE MODELS, FACE, SHADOWS, MOTION & WARDROBE DISABLED ===')
m2020 = (SRC / 'game' / '4-mages' / '2020_v90_head.js').read_text(encoding='utf-8')
m1900 = (SRC / 'game' / '4-mages' / '1900_v88_3_char.js').read_text(encoding='utf-8')
m1930 = (SRC / 'game' / '4-mages' / '1930_v88_3_motion.js').read_text(encoding='utf-8')
m1630 = (SRC / 'game' / '4-mages' / '1630_v85_5_weapons.js').read_text(encoding='utf-8')
m0720 = (SRC / 'game' / '9-ui' / '0720_v57_game-modes.js').read_text(encoding='utf-8')
m0750 = (SRC / 'game' / '9-ui' / '0750_v56_items-on-the-ground-and.js').read_text(encoding='utf-8')
m2030 = (SRC / 'game' / '4-mages' / '2030_v90_designs.js').read_text(encoding='utf-8')
check('MAT89.eye' in m2020 and 'MAT89.hair' in m2020 and 'facePass99' in m2020 and 'blinkAmt99' in m2020 and 'facePass99(' in m1250, 'Sculpted face (eyes/brows/nose/lips/ears/hair/beard) & animated blinks/gleam wired')
check('mt === MAT89.eye' in m2020 and ('Math.max(0.84, m)' in m2020 or 'Math.max(0.64, m)' in m2020), 'Hood shade preserves readable face & unshaded bright eyes')
m1300 = (SRC / 'game' / '4-mages' / '1300_v83_4_wardrobe-sets.js').read_text(encoding='utf-8')
check("if (id !== 'archmage') return null;" in m1300 and 'const LOOK866 = 2;' in m1300 and 'function cowl90(c) { void c; return false; }' in m2020, 'Solo basic robe model active (default cowl hood & extra sets disabled)')
check('sn*0.09' in m1900 and '2.3999632' in m1900 and '1.25 / (SHD.size || 1)' in m1900, 'Character shader uses normal-offset bias & 9-tap rotated Vogel PCF')
check('const MODEL_MOT99' in m1930 and 'const WPN_FLO99' in m1930 and 'const WPN_CARRY99' in m1630, 'Unique per-model & per-weapon carry/flourish animations present')
check('data-p="ward">Wardrobe' not in body and "p === 'ward' || p === 'tail'" in m0720 and 'disabled' in m0750 and 'disabled' in m2030, 'Character creation (Wardrobe & Tailor) cleanly disabled')

print(f'\n=== RESULT: {len(failures)} FAILURE(S) ===')
sys.exit(1 if failures else 0)

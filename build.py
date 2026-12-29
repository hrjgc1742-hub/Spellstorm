#!/usr/bin/env python3
"""Build Spellstorm from modular src/ into:
  1. spellstorm-v2.html  (portable single-file bundle, deterministic & TOC-synced)
  2. dist/               (multi-file web build with external scripts/CSS & strict script-src 'self' CSP)

Usage:
  python build.py                  # builds both single-file and dist/
  python build.py --single-only    # builds only spellstorm-v2.html (no CSP/TOC edits with --raw)
  python build.py --verify-sha <sha256>
  python build.py --sync-toc       # updates module line numbers in src/game/1-core/0010_start.js before building
"""
import argparse
import hashlib
import json
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / 'src'
OUT_SINGLE = ROOT / 'spellstorm-v2.html'
DIST = ROOT / 'dist'


def load_manifest():
    return json.loads((SRC / 'sections.json').read_text(encoding='utf-8'))


def read_utf8(path: Path) -> str:
    return path.read_bytes().decode('utf-8').replace('\r\n', '\n').replace('\r', '\n')


def compute_single_html(manifest):
    head = read_utf8(SRC / 'head.html')
    css = read_utf8(SRC / 'styles' / 'main.css')
    body = read_utf8(SRC / 'body.html')
    three = read_utf8(SRC / 'vendor' / 'three.r186.js')
    prelude = read_utf8(SRC / 'game' / manifest['prelude'])
    start = read_utf8(SRC / 'game' / manifest['start'])

    # Emit ordered chunks matching exact single-file layout
    parts = [
        head,
        '<style>',
        css,
        '</style>\n</head>\n',
        body,
        '<script id="lib-three">\n',
        three,
        '</script>\n',
        f'<script data-piece="prelude">{prelude}</script>\n',
    ]

    # Track starting line of every numbered module for accurate TOC sync
    line_cursor = ''.join(parts).count('\n') + 1
    line_map = {}
    ordered = sorted(manifest['modules'], key=lambda m: m['name'])
    for mod in ordered:
        code = read_utf8(SRC / 'game' / mod['path'])
        if '</script' in code.lower():
            raise ValueError(f'Unsafe literal </script found in {mod["path"]}')
        line_map[mod['name']] = line_cursor
        block = f'<script data-piece="{mod["name"]}">{code}</script>\n'
        parts.append(block)
        line_cursor += block.count('\n')

    parts.append(f'<script data-piece="start">{start}</script>\n')
    parts.append('</body>\n</html>\n')
    html = ''.join(parts)
    return html, line_map


def sync_toc_in_src(manifest, line_map):
    toc_path = SRC / 'game' / '1-core' / '0010_start.js'
    text = read_utf8(toc_path)
    lines = text.splitlines(keepends=True)
    updated = 0
    out = []
    for ln in lines:
        m = re.match(r'^(\s*)(\d+)(\s{2})([0-9]{4}_[^\s]+)(.*)$', ln, re.DOTALL)
        if m and m.group(4) in line_map:
            # Preserve exact column alignment (right-aligned in 10 chars total before 2 spaces)
            col = len(m.group(1)) + len(m.group(2))
            ln = f'{line_map[m.group(4)]:>{col}}{m.group(3)}{m.group(4)}{m.group(5)}'
            updated += 1
        out.append(ln)
    new_text = ''.join(out)
    if new_text != text:
        toc_path.write_bytes(new_text.encode('utf-8'))
    return updated


def build_dist(manifest):
    if DIST.exists():
        shutil.rmtree(DIST)
    (DIST / 'styles').mkdir(parents=True)
    (DIST / 'vendor').mkdir(parents=True)
    (DIST / 'game').mkdir(parents=True)

    shutil.copy2(SRC / 'styles' / 'main.css', DIST / 'styles' / 'main.css')
    shutil.copy2(SRC / 'vendor' / 'three.r186.js', DIST / 'vendor' / 'three.r186.js')
    shutil.copy2(SRC / 'game' / manifest['prelude'], DIST / 'game' / manifest['prelude'])
    shutil.copy2(SRC / 'game' / manifest['start'], DIST / 'game' / manifest['start'])

    ordered = sorted(manifest['modules'], key=lambda m: m['name'])
    for mod in ordered:
        dst = DIST / 'game' / mod['path']
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(SRC / 'game' / mod['path'], dst)

    head = read_utf8(SRC / 'head.html')
    body = read_utf8(SRC / 'body.html')

    # Inject strict script-src 'self' CSP for externalized multi-file web deployment
    csp = (
        '<meta http-equiv="Content-Security-Policy" '
        'content="default-src \'self\'; script-src \'self\'; style-src \'self\' \'unsafe-inline\'; '
        'img-src \'self\' data: blob:; font-src \'self\' data:; connect-src \'self\'; '
        'object-src \'none\'; base-uri \'self\';">\n'
    )
    if 'Content-Security-Policy' not in head:
        head = head.replace('<title>', csp + '<title>', 1)

    scripts = [
        '<script defer src="vendor/three.r186.js"></script>',
        f'<script defer src="game/{manifest["prelude"]}"></script>',
    ]
    for mod in ordered:
        scripts.append(f'<script defer src="game/{mod["path"]}"></script>')
    scripts.append(f'<script defer src="game/{manifest["start"]}"></script>')

    index_html = (
        head
        + '<link rel="stylesheet" href="styles/main.css">\n'
        + '</head>\n'
        + body
        + '\n'.join(scripts) + '\n'
        + '</body>\n</html>\n'
    )
    (DIST / 'index.html').write_bytes(index_html.encode('utf-8'))
    return len(ordered) + 3


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--single-only', action='store_true')
    ap.add_argument('--sync-toc', action='store_true')
    ap.add_argument('--verify-sha', default='')
    args = ap.parse_args()

    manifest = load_manifest()
    html, line_map = compute_single_html(manifest)

    if args.sync_toc:
        n = sync_toc_in_src(manifest, line_map)
        # Recompute once after TOC update (line counts unchanged, numbers updated)
        html, line_map = compute_single_html(manifest)
        print(f'TOC synced: {n} module entries')

    data = html.encode('utf-8')
    sha = hashlib.sha256(data).hexdigest()

    if args.verify_sha:
        if sha != args.verify_sha:
            print(f'FAIL: SHA mismatch!\n  got:      {sha}\n  expected: {args.verify_sha}', file=sys.stderr)
            sys.exit(1)
        print(f'PASS: Byte-for-byte identical round-trip! SHA-256 = {sha}')

    OUT_SINGLE.write_bytes(data)
    print(f'Built {OUT_SINGLE.name}: {len(html.splitlines()):,} lines | {len(data):,} bytes | sha256={sha[:16]}...')

    if not args.single_only:
        sc = build_dist(manifest)
        print(f'Built dist/: index.html + styles/main.css + {sc} external scripts (strict script-src \'self\' CSP)')


if __name__ == '__main__':
    main()

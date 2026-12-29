#!/usr/bin/env python3
"""Local dev server for the Spellstorm Visual Reviewer & House/World Editor.
Serves http://127.0.0.1:8765/tools/reviewer.html and lets the user edit MAT854,
THEME854.Highmoor, and PITCH74 directly inside src/, then rebuilds spellstorm-v2.html & dist/.
Zero external dependencies (Python 3 stdlib only).
"""
import hashlib
import json
import mimetypes
import re
import subprocess
import sys
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOOLS = ROOT / 'tools'
MAT_FILE = ROOT / 'src' / 'game' / '5-world' / '1560_v85_4_materials.js'
BLD_FILE = ROOT / 'src' / 'game' / '5-world' / '0990_v72_buildings-modelled-with-three-js.js'
WORLD_JSON = TOOLS / 'world_data.json'
SINGLE_HTML = ROOT / 'spellstorm-v2.html'
NODE_CANDIDATES = [
    'node',
    r'C:\Program Files\nodejs\node.exe',
]


def find_node():
    for cand in NODE_CANDIDATES:
        try:
            r = subprocess.run([cand, '-v'], capture_output=True, text=True, timeout=5)
            if r.returncode == 0:
                return cand
        except OSError:
            pass
    return None


def parse_materials():
    text = MAT_FILE.read_text(encoding='utf-8')
    mats = {}
    for m in re.finditer(r'([A-Za-z][A-Za-z0-9_]*)\s*:\s*\[\s*([0-9.]+)\s*,\s*([0-9.]+)\s*,\s*([0-9.]+)\s*\]', text):
        mats[m.group(1)] = [float(m.group(2)), float(m.group(3)), float(m.group(4))]
    hm = re.search(r"'Highmoor'\s*:\s*\{([\s\S]*?)\n\s*\}", text)
    theme = {}
    if hm:
        body = hm.group(1)
        for k in ['thatch', 'tile']:
            km = re.search(rf'\b{k}\s*:\s*([0-9.]+)', body)
            if km:
                theme[k] = float(km.group(1))
        for k in ['stone', 'tower', 'towerBase', 'timber', 'infill', 'shutter', 'roofTile', 'roofSlate', 'roofThatch', 'floor', 'door']:
            km = re.search(rf'\b{k}\s*:\s*\[([^\]]*)\]', body)
            if km:
                theme[k] = [s.strip().strip("'\"") for s in km.group(1).split(',') if s.strip()]
    bld = BLD_FILE.read_text(encoding='utf-8')
    pm = re.search(r'PITCH74\s*=\s*([0-9.]+)', bld)
    pitch = float(pm.group(1)) if pm else 1.07
    return mats, theme, pitch


def fmt_num(v):
    s = f'{max(0.0, min(1.0, float(v))):.3f}'.rstrip('0').rstrip('.')
    return s if s else '0'


def save_edits(payload):
    updated_files = []
    mats = payload.get('materials') or {}
    theme = payload.get('theme') or {}
    pitch = payload.get('pitch')

    # Update MAT854 & THEME854.Highmoor inside 1560_v85_4_materials.js
    mat_text = MAT_FILE.read_text(encoding='utf-8')
    orig_mat = mat_text
    for key, rgb in mats.items():
        if not re.fullmatch(r'[A-Za-z][A-Za-z0-9_]*', str(key)):
            raise ValueError(f'Invalid material key: {key}')
        if not isinstance(rgb, list) or len(rgb) != 3:
            raise ValueError(f'Invalid RGB array for {key}')
        r, g, b = fmt_num(rgb[0]), fmt_num(rgb[1]), fmt_num(rgb[2])
        pat = re.compile(rf'(\b{re.escape(key)}\s*:\s*\[)\s*[0-9.]+\s*,\s*[0-9.]+\s*,\s*[0-9.]+\s*(\])')
        if pat.search(mat_text):
            mat_text = pat.sub(rf'\g<1>{r}, {g}, {b}\g<2>', mat_text, count=1)

    if isinstance(theme, dict) and ('thatch' in theme or 'tile' in theme):
        hm_pat = re.compile(r"('Highmoor'\s*:\s*\{[\s\S]*?\n\s*\})")
        m = hm_pat.search(mat_text)
        if m:
            block = m.group(1)
            for k in ['thatch', 'tile']:
                if k in theme:
                    val = fmt_num(theme[k])
                    block = re.sub(rf'(\b{k}\s*:\s*)[0-9.]+', rf'\g<1>{val}', block, count=1)
            mat_text = mat_text[:m.start(1)] + block + mat_text[m.end(1):]

    if mat_text != orig_mat:
        MAT_FILE.write_text(mat_text, encoding='utf-8')
        updated_files.append(str(MAT_FILE.relative_to(ROOT)).replace('\\', '/'))

    # Update PITCH74 inside 0990_v72_buildings-modelled-with-three-js.js
    if pitch is not None:
        pv = max(0.55, min(1.55, float(pitch)))
        ps = f'{pv:.2f}'.rstrip('0').rstrip('.')
        bld_text = BLD_FILE.read_text(encoding='utf-8')
        new_bld = re.sub(r'(\bPITCH74\s*=\s*)[0-9.]+', rf'\g<1>{ps}', bld_text, count=1)
        if new_bld != bld_text:
            BLD_FILE.write_text(new_bld, encoding='utf-8')
            updated_files.append(str(BLD_FILE.relative_to(ROOT)).replace('\\', '/'))

    build_res = run_build_and_verify()
    return {'ok': build_res['ok'], 'updatedFiles': updated_files, **build_res}


def run_build_and_verify():
    b = subprocess.run([sys.executable, str(ROOT / 'build.py'), '--sync-toc'], cwd=ROOT, capture_output=True, text=True, timeout=60)
    v = subprocess.run([sys.executable, str(ROOT / 'verify.py')], cwd=ROOT, capture_output=True, text=True, timeout=60)
    sha = hashlib.sha256(SINGLE_HTML.read_bytes()).hexdigest()[:16] if SINGLE_HTML.exists() else ''
    size = SINGLE_HTML.stat().st_size if SINGLE_HTML.exists() else 0
    return {
        'ok': b.returncode == 0 and v.returncode == 0,
        'buildOut': (b.stdout + b.stderr).strip(),
        'verifyOut': (v.stdout + v.stderr).strip(),
        'verifyPass': v.returncode == 0,
        'sha256': sha,
        'bytes': size,
    }


def run_export_mages():
    node = find_node()
    if not node:
        return {'ok': False, 'error': 'Node.js not found'}
    r = subprocess.run([node, str(TOOLS / 'export_mages.js')], cwd=ROOT, capture_output=True, text=True, timeout=120)
    if r.returncode != 0:
        return {'ok': False, 'error': (r.stdout + r.stderr).strip()}
    return {'ok': True, 'summary': json.loads(r.stdout.strip())}


def run_audit():
    node = find_node()
    if not node:
        return {'ok': False, 'error': 'Node.js not found'}
    r = subprocess.run([node, str(TOOLS / 'audit_world.js')], cwd=ROOT, capture_output=True, text=True, timeout=120)
    if r.returncode != 0:
        return {'ok': False, 'error': (r.stdout + r.stderr).strip()}
    return {'ok': True, 'data': json.loads(WORLD_JSON.read_text(encoding='utf-8'))}


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def log_message(self, fmt, *args):
        pass

    def send_json(self, obj, code=200):
        raw = json.dumps(obj).encode('utf-8')
        self.send_response(code)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(raw)))
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(raw)

    def do_GET(self):
        if self.path == '/' or self.path == '':
            self.send_response(302)
            self.send_header('Location', '/tools/reviewer.html')
            self.end_headers()
            return
        if self.path.startswith('/api/state'):
            mats, theme, pitch = parse_materials()
            world = json.loads(WORLD_JSON.read_text(encoding='utf-8')) if WORLD_JSON.exists() else None
            sha = hashlib.sha256(SINGLE_HTML.read_bytes()).hexdigest()[:16] if SINGLE_HTML.exists() else ''
            size = SINGLE_HTML.stat().st_size if SINGLE_HTML.exists() else 0
            return self.send_json({'ok': True, 'materials': mats, 'theme': theme, 'pitch': pitch, 'world': world, 'build': {'sha256': sha, 'bytes': size}})
        return super().do_GET()

    def do_POST(self):
        origin = self.headers.get('Origin') or ''
        if origin and not re.match(r'^https?://(127\.0\.0\.1|localhost)(:\d+)?$', origin):
            return self.send_json({'ok': False, 'error': 'Forbidden origin'}, 403)
        ln = int(self.headers.get('Content-Length') or '0')
        if ln > 2_000_000:
            return self.send_json({'ok': False, 'error': 'Payload too large'}, 413)
        body = json.loads(self.rfile.read(ln).decode('utf-8')) if ln else {}
        try:
            if self.path == '/api/save':
                return self.send_json(save_edits(body))
            if self.path == '/api/rebuild':
                return self.send_json(run_build_and_verify())
            if self.path == '/api/audit':
                return self.send_json(run_audit())
            if self.path == '/api/export_mages':
                return self.send_json(run_export_mages())
            return self.send_json({'ok': False, 'error': 'Not found'}, 404)
        except Exception as e:
            return self.send_json({'ok': False, 'error': str(e)}, 500)


def main():
    port = 8765
    if not WORLD_JSON.exists():
        print('Generating initial world audit snapshot...')
        res = run_audit()
        if not res['ok']:
            print('Audit warning:', res.get('error'))
    srv = ThreadingHTTPServer(('127.0.0.1', port), Handler)
    url = f'http://127.0.0.1:{port}/tools/reviewer.html'
    print(f'Spellstorm Reviewer running at {url}')
    print('Press Ctrl+C to stop.')
    if '--no-open' not in sys.argv:
        try:
            webbrowser.open(url)
        except Exception:
            pass
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        print('\nReviewer stopped.')


if __name__ == '__main__':
    main()

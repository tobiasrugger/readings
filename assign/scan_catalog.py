#!/usr/bin/env python3
"""assign/scan_catalog.py — T-594 (Dec 11 2026). Writes assign/catalog/auto.js.

Finds every student page in the repo that is NOT already in a hand-written
Push catalog file (assign/catalog/<folder>.js or the frozen assign/catalog.js)
and lists it, so a new page shows up on the Push page by itself.
Runs automatically after every push (.github/workflows/auto-catalog.yml).
Hand-written entries always win: catalog/index.js loads auto.js FIRST and
merge.js keeps the last entry for a path.

Student page = an .html file that loads track.js or std.js, and is not a
dashboard, teacher page, print view, _phases copy, test fixture or redirect.
Run from the repo root:  python3 assign/scan_catalog.py
"""
import json, os, re, subprocess, datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'assign', 'catalog', 'auto.js')

SKIP_DIRS = {'.git', '.github', 'node_modules', '_phases', 'assign', 'dashboards', 'gradebook',
             'pulse', 'home', 'presence', 'shelves', 'atlas', 'audit', 'robot', 'year', 'pretranslate',
             'monitor', 'time', 'grades', 'push', 'desk', 'checks', 'reports', 'classroom', 'studentdata',
             'archive', 'print', 'test', 'tests', 'mock', 'mockups', 'old', 'backup', 'readings'}
SKIP_FILE = re.compile(r'(dashboard|teacher|print|admin|handout|answer|key|preview|mock|test-|_old|copy|backup)', re.I)
LOADS = re.compile(r'''src=["'][^"']*/(track|std)\.js''')
NEW_DAYS = 30


def hand_paths():
    """Every path already in a hand-written catalog file."""
    paths = set()
    cat = os.path.join(ROOT, 'assign', 'catalog')
    files = [os.path.join(ROOT, 'assign', 'catalog.js')]
    files += [os.path.join(cat, f) for f in os.listdir(cat)
              if f.endswith('.js') and f not in ('auto.js', 'index.js', 'merge.js')]
    for f in files:
        try:
            txt = open(f, encoding='utf-8').read()
        except OSError:
            continue
        for m in re.finditer(r'''["']?p["']?\s*:\s*["']([^"']+)["']''', txt):
            paths.add(norm(m.group(1)))
    return paths


def norm(p):
    p = p.split('?')[0].split('#')[0]
    p = re.sub(r'index\.html?$', '', p)
    if not p.startswith('/'):
        p = '/' + p
    return p


def first_seen(rel):
    try:
        out = subprocess.run(['git', 'log', '--diff-filter=A', '--follow', '--format=%cs', '--', rel],
                             cwd=ROOT, capture_output=True, text=True, timeout=60).stdout.split()
        if out:
            return out[-1]
    except Exception:
        pass
    return datetime.date.today().isoformat()


def meta(txt, rel):
    m = re.search(r'GAL_META\s*=\s*\{[^}]*?title\s*:\s*(["\'])(.*?)\1', txt, re.S)
    title = m.group(2) if m else ''
    if not title:
        t = re.search(r'<title>(.*?)</title>', txt, re.S | re.I)
        title = re.split(r'\s[—|·-]\s', (t.group(1) if t else '').strip())[0].strip()
    if not title:
        title = rel.rsplit('/', 2)[-2] if rel.endswith('index.html') else rel
    c = re.search(r'''course\s*:\s*["'](101|103|both)["']''', txt)
    return re.sub(r'\s+', ' ', title).strip(), (c.group(1) if c else '')


def main():
    have = hand_paths()
    today = datetime.date.today()
    rows = []
    for dirpath, dirs, files in os.walk(ROOT):
        relroot = os.path.relpath(dirpath, ROOT).replace(os.sep, '/')
        dirs[:] = sorted(d for d in dirs if d not in SKIP_DIRS and not d.startswith('.') and not d.startswith('_'))
        for f in sorted(files):
            if not f.endswith('.html') or SKIP_FILE.search(f):
                continue
            rel = f if relroot == '.' else relroot + '/' + f
            if SKIP_FILE.search(relroot) or rel == 'index.html':
                continue
            try:
                txt = open(os.path.join(dirpath, f), encoding='utf-8', errors='ignore').read()
            except OSError:
                continue
            if not LOADS.search(txt) or len(txt) < 1500:
                continue
            if 'data-teacher' in txt or re.search(r'PASS(WORD)?\s*=\s*["\']galileo2026', txt):
                continue
            path = norm('/readings/' + rel)
            if path in have:
                continue
            title, course = meta(txt, rel)
            added = first_seen(rel)
            try:
                new = (today - datetime.date.fromisoformat(added)).days <= NEW_DAYS
            except ValueError:
                new = False
            cls = {'101': 'ELD 101', '103': 'ELD 103', 'both': 'ELD 101 + 103'}.get(course, 'class not tagged')
            rows.append({
                'p': path, 't': title,
                'd': 'Found automatically. ' + cls + '. No description written yet.',
                'm': 'went live ' + added,
                'g': 'New on the site · found automatically' if new else 'Found automatically (older pages)',
                'o': -1000 if new else 900000,
                'added': added, 'auto': True,
            })
    rows.sort(key=lambda r: (r['o'], r['added']), reverse=False)
    rows.sort(key=lambda r: (r['o'], '' if r['o'] > 0 else r['added']), reverse=False)
    new_rows = sorted([r for r in rows if r['o'] < 0], key=lambda r: r['added'], reverse=True)
    old_rows = sorted([r for r in rows if r['o'] > 0], key=lambda r: r['p'])
    for i, r in enumerate(new_rows):
        r['o'] = -1000 + i
    body = ',\n'.join(json.dumps(r, ensure_ascii=False) for r in new_rows + old_rows)
    js = ('/* assign/catalog/auto.js — WRITTEN BY assign/scan_catalog.py (GitHub Action, after every push). Do not edit.\n'
          '   Student pages that no hand-written catalog file lists yet. A hand-written entry for the same path wins. */\n'
          '(window.CATALOG = window.CATALOG || []).push(\n' + body + '\n);\n')
    old = open(OUT, encoding='utf-8').read() if os.path.exists(OUT) else ''
    if old != js:
        open(OUT, 'w', encoding='utf-8').write(js)
    print('auto catalog:', len(new_rows), 'new,', len(old_rows), 'older,', 'changed' if old != js else 'unchanged')


if __name__ == '__main__':
    main()

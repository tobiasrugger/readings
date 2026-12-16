#!/usr/bin/env python3
"""scans/tools/build.py — turn Claude's grading into the two files Toby imports (T-605).

  python3 build.py grading.json out_dir/ [roster.json]   (roster optional — the dashboard matches names itself)

grading.json (written by Claude while reading the scans):
  {"batch": "2026-12-17a",
   "sources": {"A": "scan1.pdf", "B": "scan2.pdf"},          # paths of Toby's scanned PDFs
   "students": [{
      "username": "arios" | "",          # roster match, "" if none
      "name_read": "Ana Rios",           # as written on the paper
      "name_conf": "sure" | "guess",
      "name_box": {"page":0,"x":.05,"y":.02,"w":.4,"h":.05},   # where the name is (fractions)
      "period": "2", "period_guessed": false, "course": "101",
      "test_key": "reel1".."reel5" | "landlady" | "tym",
      "src": [["A", 3, 0], ["A", 4, 180]],   # [source, 1-based page, rotate degrees] in test order
      "items": [...], "notes": [...], "flags": [...]   # see README
   }]}
roster.json = the "Roster for Claude" file from the dashboard.

Writes out_dir/<batch>-sorted.pdf (course -> test -> period -> roster order) and
out_dir/<batch>-results.json (same students, "pages" = page numbers in the sorted PDF,
score/max filled in). Unmatched students go last.
"""
import json, sys, os
from pypdf import PdfReader, PdfWriter

ORDER = ['reel1', 'reel2', 'reel3', 'reel4', 'reel5', 'landlady', 'tym']

def main(gpath, out, rpath=None):
    g = json.load(open(gpath))
    roster = {s['username']: s for s in json.load(open(rpath))['students']} if rpath else {}
    readers = {k: PdfReader(v) for k, v in g['sources'].items()}
    studs = g['students']
    for s in studs:
        r = roster.get(s.get('username') or '')
        if r:
            s.setdefault('period', r['period']); s.setdefault('course', r.get('course') or '')
        s['score'] = round(sum(float(i.get('pts') or 0) for i in s.get('items', [])), 2)
        s['max'] = sum(float(i.get('max') or 0) for i in s.get('items', []))
        if s.get('period_guessed'):
            s.setdefault('flags', []).append('period guessed')
    def key(s):
        r = roster.get(s.get('username') or '')
        return (str(s.get('course', '')),
                ORDER.index(s['test_key']) if s['test_key'] in ORDER else 99,
                int(s.get('period') or 9) if str(s.get('period') or '').isdigit() else 9,
                (r or {}).get('roster_order') or 999, (s.get('name_read') or '').split()[-1:] , s.get('name_read') or '')
    studs.sort(key=key)
    w = PdfWriter(); n = 0
    for s in studs:
        s['pages'] = []
        for src, p, rot in s['src']:
            page = readers[src].pages[p - 1]
            if rot: page.rotate(rot)
            w.add_page(page); n += 1; s['pages'].append(n)
        del s['src']
    os.makedirs(out, exist_ok=True)
    pdf = os.path.join(out, g['batch'] + '-sorted.pdf')
    with open(pdf, 'wb') as f: w.write(f)
    res = {'batch': g['batch'], 'pdf_pages': n, 'students': studs}
    json.dump(res, open(os.path.join(out, g['batch'] + '-results.json'), 'w'), ensure_ascii=False, indent=1)
    used = set(p for s in studs for p in s['pages'])
    print('sorted pages:', n, '| students:', len(studs), '| unmatched:', sum(1 for s in studs if not s.get('username')))

if __name__ == '__main__':
    main(*sys.argv[1:4])

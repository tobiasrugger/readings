#!/usr/bin/env python3
"""scans/tools/import.py — what the dashboard's Import tab does, from Claude's workspace (T-605).
  python3 import.py results.json sorted.pdf [--shared] [--replace]
Renders each page, uploads it to bucket paper-scans (random names), matches names to the
students table, upserts paper_tests rows. Rows are NOT shown to students unless --shared."""
import json,sys,os,re,secrets,subprocess,tempfile,unicodedata,urllib.request
U='https://lhmwtfyceilgndpygivj.supabase.co'
K='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxobXd0ZnljZWlsZ25kcHlnaXZqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxMzk5MDIsImV4cCI6MjA5MTcxNTkwMn0.0uIXyctHMfTN4doWYn2JJ260swD5b-t0T-oDMSIPtBU'
H={'apikey':K,'Authorization':'Bearer '+K}
def req(path,method='GET',data=None,headers=None,raw=False):
    h=dict(H); h.update(headers or {})
    r=urllib.request.Request(U+path,data=data,method=method,headers=h)
    with urllib.request.urlopen(r) as f: b=f.read()
    return b if raw else (json.loads(b) if b else None)
def rid(n=16): return ''.join(secrets.choice('abcdefghijkmnpqrstuvwxyz23456789') for _ in range(n))
def fold(t): return re.sub(r'\s+',' ',re.sub(r'[^a-z ]',' ',unicodedata.normalize('NFD',(t or '').lower()).encode('ascii','ignore').decode())).strip()
def lev(a,b):
    p=list(range(len(b)+1))
    for i,ca in enumerate(a,1):
        c=[i]
        for j,cb in enumerate(b,1): c.append(min(p[j]+1,c[j-1]+1,p[j-1]+(ca!=cb)))
        p=c
    return p[-1]
def tok(t,w):
    if not t or not w: return 0
    if t==w: return 1
    if w.startswith(t) and len(t)>=3: return .8
    d=lev(t,w); return .75 if d<=1 and len(t)>3 else .55 if d<=2 and len(t)>5 else 0
def match(read,period,course,roster):
    toks=fold(read).split()
    if not toks: return None,False
    best=[];top=0
    for s in roster:
        if course and s['course'] and s['course']!=course: continue
        words=fold(s['first']+' '+s['last']).split()+[s['u']]
        sc=sum(max(tok(t,w) for w in words) for t in toks)/len(toks)
        if period and str(s['period'])==str(period): sc+=.15
        if sc>top+.001: top=sc;best=[s]
        elif abs(sc-top)<=.001: best.append(s)
    if top<.5 or len(best)!=1: return None,False
    return best[0],top>=.95
def main(rp,pdf,shared=False,replace=False):
    R=json.load(open(rp))
    roster=[]
    for s in req('/rest/v1/students?select=email,first_name,last_name,period,roster_order,course,kind'):
        if s.get('kind') and re.search('test|ta',s['kind'],re.I): continue
        u=s['email'].split('@')[0].lower()
        if any(x['u']==u for x in roster): continue
        roster.append({'u':u,'email':s['email'],'first':s.get('first_name') or '','last':s.get('last_name') or '','period':str(s.get('period') or ''),'course':str(s.get('course') or '')})
    alias={}
    for a in req('/rest/v1/student_aliases?select=alias_email,email'):
        ka,ke=a['alias_email'].split('@')[0].lower(),a['email'].split('@')[0].lower()
        if ka!=ke: alias[ka]=ke
    roster=[x for x in roster if x['u'] not in alias]   # one row per student: the canonical username
    have={r['id'] for r in req('/rest/v1/paper_tests?select=id')}
    tmp=tempfile.mkdtemp(); subprocess.run(['pdftoppm','-r','130','-jpeg','-jpegopt','quality=70',pdf,tmp+'/p'],check=True)
    files=sorted(os.listdir(tmp)); token=rid(20); paths={}
    rows=[]; report=[]
    for s in R['students']:
        sid=s.get('id') or f"{R['batch']}-{s['pages'][0]}"
        if sid in have and not replace: report.append(('skip',sid)); continue
        for p in s['pages']:
            if p not in paths:
                path=f"{token}/{rid()}.jpg"
                req(f'/storage/v1/object/paper-scans/{path}','POST',open(os.path.join(tmp,files[p-1]),'rb').read(),{'Content-Type':'image/jpeg'},raw=True)
                paths[p]=path
        ro=None;conf=s.get('name_conf','guess')
        byu=[x for x in roster if x['u']==(s.get('username') or '')]
        if byu: ro=byu[0]
        else:
            ro,sure=match(s.get('name_read'),s.get('period'),s.get('course'),roster)
            if not ro: conf='guess'
            elif not sure: conf='guess'
        course=s.get('course') or ''
        rows.append({'id':sid,'username':ro['u'] if ro else '','email':ro['email'] if ro else None,
          'name':(ro['first']+' '+ro['last']).strip() if ro else (s.get('name_read') or '(no name)'),
          'period':str((ro or {}).get('period') or s.get('period') or ''),'course':course,'test_key':s['test_key'],'batch':R['batch'],
          'pages':[{'path':paths[p],'pdf_page':p} for p in s['pages']],'items':s['items'],
          'notes':[dict(n,id=n.get('id') or rid(8)) for n in s.get('notes',[])],'score':s['score'],'max':s['max'],
          'name_read':s.get('name_read'),'name_conf':conf,'name_box':s.get('name_box'),'flags':s.get('flags',[]),'shared':bool(shared)})
        report.append(('ok' if ro else 'NO MATCH',sid,s.get('name_read'),rows[-1]['name'],rows[-1]['period'],conf))
    for i in range(0,len(rows),20):
        req('/rest/v1/paper_tests?on_conflict=id','POST',json.dumps(rows[i:i+20]).encode(),{'Content-Type':'application/json','Prefer':'resolution=merge-duplicates,return=minimal'},raw=True)
    for r in report: print(*r)
if __name__=='__main__':
    a=[x for x in sys.argv[1:] if not x.startswith('--')]
    main(a[0],a[1],'--shared' in sys.argv,'--replace' in sys.argv)

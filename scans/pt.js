/* scans/pt.js — shared code for scanned paper tests (T-605, Dec 16 2026).
 * One row per student per test in Supabase table paper_tests; page pictures in the
 * public bucket paper-scans under random names (never in the repo — the repo is public).
 *   row = {id, username, email, name, period, course, test_key, batch, pages:[{path}],
 *          items:[{id,label,max,pts,mark:'ok'|'half'|'no'|'flag', page, y, said,
 *                  checks:[{s:skill, ok:bool, ev:'student words', fix:'better'}], flag}],
 *          notes:[{id,page,x,y,text,by:'claude'|'toby'}], score, max,
 *          name_read, name_conf:'sure'|'guess'|'confirmed', flags:[], shared, updated_at}
 * Scale = the gradebook's 0–4.5 (T-302): 95+ 4.5 · 76+ 4 · 56+ 3 · 36+ 2 · 15+ 1 · else 0. */
(function(){
'use strict';
var PT=window.PT={};
PT.URL='https://lhmwtfyceilgndpygivj.supabase.co';
PT.KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxobXd0ZnljZWlsZ25kcHlnaXZqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxMzk5MDIsImV4cCI6MjA5MTcxNTkwMn0.0uIXyctHMfTN4doWYn2JJ260swD5b-t0T-oDMSIPtBU';
PT.BUCKET='paper-scans';
PT.H=function(x){var h={apikey:PT.KEY,Authorization:'Bearer '+PT.KEY,'Content-Type':'application/json'};if(x)for(var k in x)h[k]=x[k];return h;};
PT.get=function(path){var out=[],from=0,step=1000;
  function next(){return fetch(PT.URL+'/rest/v1/'+path,{headers:PT.H({Range:from+'-'+(from+step-1),'Range-Unit':'items'})})
    .then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json();})
    .then(function(rows){out=out.concat(rows);if(rows.length===step){from+=step;return next();}return out;});}
  return next();};
PT.upsert=function(table,rows,conflict){return fetch(PT.URL+'/rest/v1/'+table+'?on_conflict='+(conflict||'id'),{method:'POST',
  headers:PT.H({Prefer:'resolution=merge-duplicates,return=minimal'}),body:JSON.stringify(rows)}).then(function(r){if(!r.ok)return r.text().then(function(t){throw new Error(r.status+' '+t);});});};
PT.setting=function(key){return PT.get('gal_settings?key=eq.'+encodeURIComponent(key)+'&select=value').then(function(r){return r[0]?r[0].value:null;});};
PT.saveSetting=function(key,value){return PT.upsert('gal_settings',[{key:key,value:value}],'key');};
PT.img=function(path){return PT.URL+'/storage/v1/object/public/'+PT.BUCKET+'/'+path;};
PT.upload=function(path,blob){return fetch(PT.URL+'/storage/v1/object/'+PT.BUCKET+'/'+path,{method:'POST',
  headers:{apikey:PT.KEY,Authorization:'Bearer '+PT.KEY,'Content-Type':blob.type||'image/jpeg'},body:blob})
  .then(function(r){if(!r.ok)return r.text().then(function(t){throw new Error('upload '+r.status+' '+t);});});};
PT.key=function(e){return String(e||'').toLowerCase().trim().split('@')[0];};
PT.esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
PT.rid=function(n){var a='abcdefghijkmnpqrstuvwxyz23456789',s='',r=crypto.getRandomValues(new Uint8Array(n||16));for(var i=0;i<r.length;i++)s+=a[r[i]%a.length];return s;};

/* the tests, in Toby's order */
PT.TESTS=[
 {k:'reel1',course:'101',title:'Reel 1 test',col:'Final Test 1'},
 {k:'reel2',course:'101',title:'Reel 2 test',col:'Final Test 2'},
 {k:'reel3',course:'101',title:'Reel 3 test',col:'Final Test 3'},
 {k:'reel4',course:'101',title:'Reel 4 test',col:'Final Test 4'},
 {k:'reel5',course:'101',title:'Reel 5 test',col:'Final Test 5'},
 {k:'landlady',course:'103',title:'The Landlady test',col:'Final Test 1'},
 {k:'tym',course:'103',title:'Thank You, Ma\u2019am test',col:'Final Test 2'}];
PT.test=function(k){for(var i=0;i<PT.TESTS.length;i++)if(PT.TESTS[i].k===k)return PT.TESTS[i];return {k:k,course:'',title:k,col:''};};
PT.testOrder=function(k){for(var i=0;i<PT.TESTS.length;i++)if(PT.TESTS[i].k===k)return i;return 99;};

PT.BANDS=[[95,4.5],[76,4],[56,3],[36,2],[15,1],[0,0]];
PT.band=function(score,max){if(score==null||!max)return null;var p=100*score/max;for(var i=0;i<PT.BANDS.length;i++)if(p>=PT.BANDS[i][0])return PT.BANDS[i][1];return 0;};
PT.fmt=function(n){return n==null?'—':(Math.round(n*10)/10).toString();};

/* skills Toby named + the ones the tests show. tier 1 basics, 2 stretch, 3 connect */
PT.SKILLS=[
 {s:'cap',sh:'Capitals',t:1,name:'Capital letter at the start of a sentence'},
 {s:'period',sh:'Periods',t:1,name:'Period at the end of a sentence'},
 {s:'complete',sh:'Fragment',t:1,name:'Complete sentences (no fragments)'},
 {s:'past',sh:'Past tense',t:2,name:'Past tense'},
 {s:'hashave',sh:'has/have',t:2,name:'has / have'},
 {s:'agree',sh:'Verb agreement',t:2,name:'Verb agrees with the subject (he plays)'},
 {s:'detail',sh:'Detail',t:2,name:'Adjectives and details'},
 {s:'len7',sh:'7+ words',t:2,name:'Sentences with 7 or more words'},
 {s:'spell',sh:'Spelling',t:2,name:'Spelling'},
 {s:'ff',sh:'Wrong word',t:2,name:'The right word (false friends, mixed-up words)'},
 {s:'andbut',sh:'and/but',t:3,name:'Compare and contrast with and, but'},
 {s:'although',sh:'although/however',t:3,name:'Intermediate connectors (although, however, while, instead)'},
 {s:'because',sh:'because/so',t:3,name:'Reasons with because, so'},
 {s:'answer',sh:'Answers the question',t:3,name:'Answers the question that was asked'},
 {s:'text',sh:'Uses the text',t:3,name:'Uses the text (evidence, \u00b6 numbers)'}];
PT.skill=function(s){for(var i=0;i<PT.SKILLS.length;i++)if(PT.SKILLS[i].s===s)return PT.SKILLS[i];return {s:s,t:2,name:s,sh:s};};
PT.TIERS={1:{name:'Tier 1 \u00b7 Sentence basics',sub:'capitals, periods, complete sentences',color:'#b3261e',
  practice:'Fix the Sentence, Weekly Basics'},2:{name:'Tier 2 \u00b7 Stretch the sentence',sub:'past tense, details, 7+ words, spelling',color:'#d08a00',
  practice:'verb drills, WIT expand-a-sentence'},3:{name:'Tier 3 \u00b7 Connect ideas',sub:'and/but, although, because, evidence',color:'#1f7a4a',
  practice:'Writing Ladder, compare frames'}};
PT.CFG={pct:80,min:3};

/* every check on every item of the given rows -> per skill counts */
PT.tally=function(rows){var m={};rows.forEach(function(r){(r.items||[]).forEach(function(it){(it.checks||[]).forEach(function(c){
  var x=m[c.s]||(m[c.s]={s:c.s,ok:0,n:0,miss:[],good:[]});x.n++;if(c.ok){x.ok++;if(x.good.length<3&&c.ev)x.good.push(c.ev);}
  else x.miss.push({ev:c.ev,fix:c.fix,test:r.test_key,item:it.id,row:r.id,user:r.username});});});});return m;};
PT.summary=function(rows,cfg){cfg=cfg||PT.CFG;var t=PT.tally(rows),pro=[],need=[],thin=[];
  PT.SKILLS.forEach(function(sk){var x=t[sk.s];if(!x){thin.push({s:sk.s,n:0,ok:0,miss:[],good:[]});return;}
    var r=x.ok/x.n;if(x.n>=cfg.min&&r*100>=cfg.pct)pro.push(x);else if((x.n>=cfg.min&&r*100<cfg.pct)||(x.n-x.ok)>=2)need.push(x);else thin.push(x);});
  need.sort(function(a,b){var ta=PT.skill(a.s).t,tb=PT.skill(b.s).t;if(ta!==tb)return ta-tb;return (a.ok/a.n)-(b.ok/b.n);});
  return {pro:pro,need:need,thin:thin,top:need.slice(0,2),tier:need.length?PT.skill(need[0].s).t:3};};

/* where a student sits: course -> test -> period -> roster order -> name */
PT.sortRows=function(rows,roster){return rows.slice().sort(function(a,b){
  var c=String(a.course).localeCompare(String(b.course));if(c)return c;
  c=PT.testOrder(a.test_key)-PT.testOrder(b.test_key);if(c)return c;
  c=(+a.period||9)-(+b.period||9);if(c)return c;
  var ra=roster&&roster[a.username],rb=roster&&roster[b.username];
  c=((ra&&ra.roster_order)||999)-((rb&&rb.roster_order)||999);if(c)return c;
  return String(a.name).localeCompare(String(b.name));});};

/* one test drawn on its pages. mode: 'teacher' (edit), 'student', 'clean' */
PT.MARK={ok:'\u2713',half:'\u00bd',no:'\u2717',flag:'\u26a0'};
PT.pagesHTML=function(row,mode,o){o=o||{};var h='';(row.pages||[]).forEach(function(pg,pi){
  h+='<div class="ptpage" data-page="'+pi+'"><img src="'+PT.esc(PT.img(pg.path))+'" alt="Page '+(pi+1)+'" loading="lazy" draggable="false">';
  (row.items||[]).forEach(function(it,ii){if(it.page!==pi)return;var mk=it.mark||'flag';
    var cls='ptmark m-'+mk+(o.soft&&mk==='no'?' soft':'');
    h+='<button type="button" class="'+cls+'" data-item="'+ii+'" style="top:'+(100*(it.y||0))+'%;left:'+(100*(it.x!=null?it.x:0.01))+'%" title="'+PT.esc(it.label)+' \u00b7 '+PT.fmt(it.pts)+'/'+PT.fmt(it.max)+'">'
      +(o.soft&&mk==='no'?'\u270f\ufe0f':PT.MARK[mk])+'</button>';});
  if(mode!=='clean')(row.notes||[]).forEach(function(n,ni){if(n.page!==pi)return;
    h+='<div class="ptnote by-'+PT.esc(n.by||'toby')+'" data-note="'+ni+'" style="top:'+(100*n.y)+'%;left:'+(100*n.x)+'%">'
      +(mode==='teacher'?'<span class="ptgrip" title="Drag to move">\u2725</span><button type="button" class="ptdel" title="Delete this note">\u2715</button><div class="pttext" contenteditable="true" spellcheck="true">'+PT.esc(n.text)+'</div>'
        :'<div class="pttext">'+PT.esc(n.text)+'</div>'+(o.speak?'<span class="ptsay"><button type="button" class="ptspk" title="Listen">\ud83d\udd0a</button><button type="button" class="pttr" title="Translate">\ud83c\udf10</button></span><div class="pttrout"></div>':''))
      +'</div>';});
  if((mode==='clean'||o.total)&&pi===row.pages.length-1)h+='<div class="pttotal"><small>TOTAL</small><b>'+PT.fmt(PT.band(row.score,row.max))+' / 4.5</b><small>'+PT.fmt(row.score)+' of '+PT.fmt(row.max)+' points</small></div>';
  h+='</div>';});return h;};
PT.CSS='.ptpage{position:relative;margin:0 auto 18px;max-width:820px;border:1.5px solid #888;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.12);user-select:none}'
 +'.ptpage img{display:block;width:100%;height:auto}'
 +'.ptmark{position:absolute;transform:translate(0,-10%);font:900 26px/1 Nunito,sans-serif;background:rgba(255,255,255,.85);border:2px solid currentColor;border-radius:8px;padding:1px 6px;cursor:pointer;min-width:34px}'
 +'.ptmark.m-ok{color:#1f7a4a}.ptmark.m-no{color:#b3261e}.ptmark.m-half{color:#b06a00}.ptmark.m-flag{color:#8a6a00;background:#fff3c4}.ptmark.soft{color:#b06a00;font-size:20px}'
 +'.ptnote{position:absolute;width:28%;min-width:150px;background:#fff7cc;border:2px solid #8a6a00;border-radius:8px;padding:6px 22px 6px 9px;font:600 14px/1.35 Nunito,sans-serif;color:#1d2b24;box-shadow:0 2px 0 rgba(0,0,0,.15);z-index:2}'
 +'.ptnote.by-toby{background:#e6f0ff;border-color:#2c4f9e}'
 +'.ptnote .pttext{outline:none;min-height:1.2em;white-space:pre-wrap}.ptnote .ptdel{position:absolute;right:3px;top:2px;border:0;background:none;font-weight:900;color:#8a6a00;cursor:pointer}'
 +'.ptnote .ptgrip{position:absolute;left:-12px;top:-12px;background:#8a6a00;color:#fff;border-radius:999px;width:22px;height:22px;display:grid;place-items:center;font-size:12px;cursor:move}'
 +'.ptsay{display:inline-flex;gap:4px;margin-top:4px}.ptsay button{border:1.5px solid #1d2b24;border-radius:6px;background:#fff;cursor:pointer}.pttrout{font-size:13px;color:#2c4f9e;margin-top:3px}'
 +'.pttotal{position:absolute;right:3%;bottom:2%;background:#fff;border:3px solid #1d2b24;border-radius:10px;padding:6px 14px;text-align:center;font-family:Nunito,sans-serif;display:flex;flex-direction:column}'
 +'.pttotal b{font-size:28px;font-weight:900}.pttotal small{font-size:12px;font-weight:800}'
 +'@media print{.ptpage{page-break-after:always;box-shadow:none;border:0;margin:0;max-width:none}.noprint{display:none!important}}';
PT.injectCSS=function(){if(document.getElementById('ptcss'))return;var s=document.createElement('style');s.id='ptcss';s.textContent=PT.CSS;document.head.appendChild(s);};
})();

/* recordings/rec.js — T-579. One shared list of every student recording.
   Reads the storage buckets (file names only), matches each file to a student
   by GAL.key (email before @), and labels the activity from the folder name.
   Used by https://tobiasrugger.github.io/readings/recordings/ and the 🎤 box on
   https://tobiasrugger.github.io/readings/studentdata/ . Reads only; never deletes.
   Teacher-side only: the file list is cached in sessionStorage for 10 min (no student work is stored). */
(function(){
var SUPA_URL='https://lhmwtfyceilgndpygivj.supabase.co';
var SUPA_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxobXd0ZnljZWlsZ25kcHlnaXZqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxMzk5MDIsImV4cCI6MjA5MTcxNTkwMn0.0uIXyctHMfTN4doWYn2JJ260swD5b-t0T-oDMSIPtBU';
var BUCKETS=['fluency-recordings','recordings','vocab-recordings','assessment-recordings','maus-recordings','describe-recordings'];
var CACHE_KEY='galrec_cache_v1',TTL=10*60*1000;
function H(x){var h={apikey:SUPA_KEY,Authorization:'Bearer '+SUPA_KEY};for(var k in x||{})h[k]=x[k];return h;}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function key(e){return String(e||'').trim().toLowerCase().split('@')[0];}
function safe(s){return String(s||'').toLowerCase().replace(/[^a-z0-9]/g,'_');}
function get(p){return fetch(SUPA_URL+'/rest/v1/'+p,{headers:H()}).then(function(r){return r.ok?r.json():Promise.reject(new Error(p.split('?')[0]+' '+r.status));});}
function pretty(s){s=String(s||'').replace(/[-_]+/g,' ').trim();return s.charAt(0).toUpperCase()+s.slice(1);}

/* ---------- file list: rpc archive_files first, then the Storage list API ---------- */
function listRpc(b,onp){var out=[];
  function page(off){return fetch(SUPA_URL+'/rest/v1/rpc/archive_files?b='+encodeURIComponent(b)+'&offset='+off+'&limit=1000',{headers:H()})
    .then(function(r){if(!r.ok)throw new Error('rpc '+r.status);return r.json();})
    .then(function(rows){(rows||[]).forEach(function(o){out.push({b:b,name:o.name,size:+o.size||0,created:o.created_at||''});});if(onp)onp(out.length);
      if(rows&&rows.length===1000)return page(off+1000);});}
  return page(0).then(function(){return out;});}
function listApi(b,onp){var out=[];
  function folder(prefix){var all=[];
    function page(off){return fetch(SUPA_URL+'/storage/v1/object/list/'+encodeURIComponent(b),{method:'POST',headers:H({'Content-Type':'application/json'}),
      body:JSON.stringify({prefix:prefix,limit:1000,offset:off,sortBy:{column:'name',order:'asc'}})})
      .then(function(r){if(!r.ok)throw new Error('list '+r.status);return r.json();})
      .then(function(rows){all=all.concat(rows||[]);if(rows&&rows.length===1000)return page(off+1000);});}
    return page(0).then(function(){var subs=[];
      all.forEach(function(o){var p=(prefix?prefix+'/':'')+o.name;
        if(o.id==null&&!o.metadata)subs.push(p);
        else if(o.name!=='.emptyFolderPlaceholder')out.push({b:b,name:p,size:(o.metadata&&o.metadata.size)||0,created:o.created_at||''});});
      if(onp)onp(out.length);
      return subs.reduce(function(q,s){return q.then(function(){return folder(s);});},Promise.resolve());});}
  return folder('').then(function(){return out;});}
function listBucket(b,onp){return listRpc(b,onp).catch(function(){return listApi(b,onp);});}

var FILES=null,LOADING=null,STATUS={ok:[],failed:[]};
function loadFiles(onp,force){
  if(FILES&&!force)return Promise.resolve(FILES);
  if(LOADING&&!force)return LOADING;
  if(!force){try{var c=JSON.parse(sessionStorage.getItem(CACHE_KEY)||'null');if(c&&Date.now()-c.at<TTL){FILES=c.files;STATUS=c.status;return Promise.resolve(FILES);}}catch(e){}}
  var all=[],done=0;STATUS={ok:[],failed:[]};
  LOADING=BUCKETS.reduce(function(p,b){return p.then(function(){
    return listBucket(b,function(n){if(onp)onp(all.length+n,b);}).then(function(rows){all=all.concat(rows);STATUS.ok.push(b);},function(){STATUS.failed.push(b);});});},Promise.resolve())
  .then(function(){FILES=all.filter(function(f){return /\.(webm|ogg|mp3|m4a|wav|mp4)$/i.test(f.name);});LOADING=null;
    try{sessionStorage.setItem(CACHE_KEY,JSON.stringify({at:Date.now(),files:FILES,status:STATUS}));}catch(e){}
    return FILES;});
  return LOADING;}

/* ---------- roster (students + aliases) ---------- */
var ROSTER=null;
function loadRoster(){
  if(ROSTER)return Promise.resolve(ROSTER);
  return Promise.all([
    get('students?select=email,name,first_name,last_name,period,roster_order,course,kind&limit=3000').catch(function(){return get('students?select=email,name,first_name,last_name,period,roster_order&limit=3000').catch(function(){return [];});}),
    get('student_aliases?select=alias_email,email&limit=5000').catch(function(){return [];})
  ]).then(function(a){var by={};
    a[0].forEach(function(r){var k=key(r.email);if(!k)return;var o=by[k]||{k:k,alias:[]};
      ['email','name','first_name','last_name','period','roster_order','course','kind'].forEach(function(f){if(r[f]!=null&&r[f]!==''&&(o[f]==null||o[f]===''))o[f]=r[f];});by[k]=o;});
    a[1].forEach(function(r){var c=key(r.email),al=key(r.alias_email);if(c&&al&&c!==al&&by[c]&&by[c].alias.indexOf(al)<0)by[c].alias.push(al);});
    ROSTER=Object.keys(by).map(function(k){var s=by[k];s.nm=(((s.first_name||'')+' '+(s.last_name||'')).trim()||s.name||k);return s;});
    ROSTER.sort(function(x,y){var pa=+x.period||99,pb=+y.period||99;if(pa!==pb)return pa-pb;var ra=x.roster_order!=null?+x.roster_order:9999,rb=y.roster_order!=null?+y.roster_order:9999;return ra!==rb?ra-rb:x.nm.localeCompare(y.nm);});
    ROSTER.forEach(function(s,i){s.ord=i;});
    return ROSTER;});}

/* ---------- match + label ---------- */
var PREFIXES=null,BYK={},BYNAME={};
function buildIndex(){PREFIXES=[];BYK={};BYNAME={};
  ROSTER.forEach(function(s){BYK[s.k]=s;[s.k].concat(s.alias).forEach(function(k){PREFIXES.push({p:safe(k),s:s});});
    BYNAME[s.nm.toLowerCase().replace(/[^a-z0-9]+/g,'-')]=s;});
  PREFIXES.sort(function(a,b){return b.p.length-a.p.length;});}
function whoFromBase(base){for(var i=0;i<PREFIXES.length;i++){var p=PREFIXES[i].p;if(p&&(base===p||base.indexOf(p+'_')===0))return {s:PREFIXES[i].s,rest:base.slice(p.length)};}return null;}
function stripTail(rest){return String(rest||'').replace(/^_(s_)?sfusd_edu/,'').replace(/_?\d{13}/,'').replace(/^_+|_+$/g,'');}
function parse(f){
  var segs=f.name.split('/'),file=segs[segs.length-1],base=file.replace(/\.[a-z0-9]+$/i,''),dir=segs.slice(0,-1);
  var ts=(base.match(/(\d{13})/)||[])[1],at=ts?new Date(+ts).toISOString():(f.created||'');
  var r={b:f.b,path:f.name,size:f.size,at:at,act:'',label:'',part:'',s:null,raw:''};
  var w=null;
  if(f.b==='maus-recordings'){var m=base.match(/^(.*)-p(\d+)-\d{13}$/);if(m){r.s=BYNAME[m[1]]||null;r.raw=m[1];}r.act='maus';r.label='Maus oral history';return r;}
  if(dir[0]==='landlady-table'){var lpk=key(dir[2]||'');r.s=BYK[lpk]||null;if(!r.s){var hit=whoFromBase(safe(lpk));r.s=hit&&hit.s;}r.raw=lpk;
    r.act='landlady-table';r.label='Landlady table reader';var pm=base.match(/-p(\d+)-(\d+)$/);r.part=pm?'¶'+pm[1]+'–'+pm[2]:'';return r;}
  w=whoFromBase(base);
  if(w){r.s=w.s;r.part=stripTail(w.rest);}else{r.raw=base.replace(/_?\d{13}.*$/,'').replace(/_(s_)?sfusd_edu.*$/,'');}
  var top=dir[0]||'',sub=dir[1]||'';
  if(top==='passages'){var rt=sub.match(/^reel-test-(ep\d+)-(\w+)$/),sp=sub.match(/^skill-practice-(.+)$/);
    if(rt){r.act='reel-test/'+rt[1]+'/'+rt[2];r.label='Story Check '+rt[1].replace('ep','Ep ')+(rt[2]==='test'?' · test':' · practice');}
    else if(sp){r.act='skill-practice/'+sp[1];r.label='Skill practice: '+pretty(sp[1]);}
    else{r.act='passages/'+sub;r.label='Read-aloud: '+pretty(sub);}}
  else if(top==='news'){r.act='news/'+sub;r.label='News read-aloud: '+pretty(sub.replace(/^news-/,''));}
  else if(top==='reel'){r.act='reel/'+sub;r.label='Story Reel '+sub.replace('ep','Ep ');if(dir[2])r.part=dir[2]+(r.part?' '+r.part:'');}
  else if(top==='speaking'){r.act='speaking/'+sub;r.label='Speaking: '+pretty(sub);}
  else if(top==='vacation'){r.act='vacation/'+sub;r.label='Vacation: '+pretty(sub);}
  else if(top==='teachme'){r.act='teachme/'+sub;r.label='Teach Mr. Toby: '+pretty(sub);if(dir[2])r.part=dir[2]+(r.part?' '+r.part.replace(/_/g,' '):'');}
  else if(top==='respect'){r.act='respect';r.label='Respect';}
  else{r.act=f.b+(dir.length?'/'+dir.join('/'):'');r.label=pretty(dir.length?dir.join(' · '):f.b.replace(/-recordings$/,''))+(f.b!=='fluency-recordings'?' ('+f.b+')':'');}
  r.part=String(r.part||'').replace(/_/g,' ').trim();
  return r;}

var RECS=null;
function load(onp,force){return Promise.all([loadRoster(),loadFiles(onp,force)]).then(function(){buildIndex();RECS=FILES.map(parse);return RECS;});}
function url(r){return SUPA_URL+'/storage/v1/object/public/'+r.b+'/'+r.path.split('/').map(encodeURIComponent).join('/');}
/* if a bucket is ever made private, fall back to a 10-minute signed link */
function signed(r){return fetch(SUPA_URL+'/storage/v1/object/sign/'+r.b+'/'+r.path,{method:'POST',headers:H({'Content-Type':'application/json'}),body:JSON.stringify({expiresIn:600})})
  .then(function(x){return x.json();}).then(function(j){if(!j||!j.signedURL)throw new Error('no link');return SUPA_URL+'/storage/v1'+j.signedURL;});}
function when(iso){if(!iso)return '';var d=new Date(iso);if(isNaN(d))return '';return d.toLocaleDateString('en-US',{month:'short',day:'numeric'})+' '+d.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});}
function kb(n){return n?(n>1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB'):'';}

/* ---------- the 🎤 box on studentdata: any element <div class="galrec" data-k="username"> ---------- */
var BOXCSS='.galrec .gr-row{display:flex;gap:8px;align-items:center;padding:6px 4px;border-bottom:1px solid #d9d2c3;flex-wrap:wrap}'+
 '.galrec .gr-row:last-child{border-bottom:0}.galrec .gr-act{font-weight:800;min-width:200px}.galrec .gr-part{color:#555}.galrec .gr-when{color:#666;margin-left:auto;font-size:.9em}'+
 '.galrec audio{height:32px;width:260px;max-width:100%}.galrec .gr-top{display:flex;gap:10px;align-items:center;margin-bottom:6px;flex-wrap:wrap}'+
 '.galrec .gr-top a{font-weight:800}.galrec .gr-more{margin-top:6px;font:inherit;font-weight:800;border:2px solid #333;background:#fff;border-radius:8px;padding:4px 10px;cursor:pointer}';
function fillBox(el){var k=key(el.getAttribute('data-k'));el.setAttribute('data-done','1');
  if(!document.getElementById('galrec-css')){var st=document.createElement('style');st.id='galrec-css';st.textContent=BOXCSS;document.head.appendChild(st);}
  el.innerHTML='<span style="color:#666">Finding recordings… (the first time takes a few seconds)</span>';
  load(function(n){el.innerHTML='<span style="color:#666">Finding recordings… '+n+' files checked</span>';}).then(function(){
    var s=BYK[k],mine=RECS.filter(function(r){return r.s&&(r.s.k===k);}).sort(function(a,b){return String(b.at).localeCompare(String(a.at));});
    var link='https://tobiasrugger.github.io/readings/recordings/?u='+encodeURIComponent(k);
    if(!mine.length){el.innerHTML='<div class="gr-top">No recordings found for '+esc(s?s.nm:k)+'. <a href="'+link+'" target="_blank" rel="noopener">Open all recordings ↗</a></div>'+failNote();return;}
    var shown=20;
    function draw(){el.innerHTML='<div class="gr-top"><b>'+mine.length+'</b> recording'+(mine.length===1?'':'s')+', newest first. <a href="'+link+'" target="_blank" rel="noopener">Sort, filter and play them all ↗</a></div>'+
      mine.slice(0,shown).map(function(r,i){return '<div class="gr-row"><span class="gr-act">'+esc(r.label)+'</span>'+(r.part?'<span class="gr-part">'+esc(r.part)+'</span>':'')+
        '<audio controls preload="none" data-i="'+i+'" src="'+esc(url(r))+'"></audio><span class="gr-when">'+esc(when(r.at))+'</span></div>';}).join('')+
      (mine.length>shown?'<button class="gr-more">Show '+Math.min(20,mine.length-shown)+' more</button>':'')+failNote();
      var mb=el.querySelector('.gr-more');if(mb)mb.onclick=function(){shown+=20;draw();};
      Array.prototype.forEach.call(el.querySelectorAll('audio'),function(a){a.addEventListener('error',function(){var r=mine[+a.getAttribute('data-i')];if(a.getAttribute('data-signed'))return;a.setAttribute('data-signed','1');signed(r).then(function(u){a.src=u;}).catch(function(){});},{once:true});});}
    draw();
  }).catch(function(e){el.innerHTML='<span style="color:#b03a2e;font-weight:800">Could not load recordings ('+esc(e.message)+').</span>';});}
function failNote(){return STATUS.failed.indexOf('fluency-recordings')>=0?'<p style="color:#b03a2e;font-weight:700">The main recordings folder could not be listed. Open <a href="https://tobiasrugger.github.io/readings/recordings/" target="_blank">https://tobiasrugger.github.io/readings/recordings/</a> for the one-time fix.</p>':'';}
function scan(){Array.prototype.forEach.call(document.querySelectorAll('.galrec[data-k]:not([data-done])'),fillBox);}
if(typeof MutationObserver!=='undefined'){new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});}
document.addEventListener('DOMContentLoaded',scan);

window.GALREC={load:load,url:url,signed:signed,when:when,kb:kb,esc:esc,key:key,status:function(){return STATUS;},roster:function(){return ROSTER;},buckets:BUCKETS,fill:scan};
})();

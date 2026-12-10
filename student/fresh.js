/* student/fresh.js — T-577 (Dec 10): the Assignments page reloads itself when a newer version is live.
   Why: Yongyin's tab had been open since before an update, so she saw the old page (no red TEST box) and went elsewhere.
   How: every 3 minutes, and whenever the tab comes back on screen, fetch this page's own HTML with no cache and hash it.
   - The first check compares the server copy with the copy the browser loaded (from its cache); if they differ, the tab is old.
   - Later checks compare with the first server copy.
   A newer version reloads the page only when nothing is being saved and the student isn't typing; otherwise it waits.
   It never reloads twice for the same version within 10 minutes (GitHub Pages can lag), and never in teacher view. */
(function(){
  if(window.__galFresh)return; window.__galFresh=1;
  var SELF=location.pathname, base=null, pending=0, EVERY=3*60*1000;
  function h(s){ var x=5381; for(var i=0;i<s.length;i++){ x=((x<<5)+x+s.charCodeAt(i))|0; } return (x>>>0).toString(36)+'.'+s.length; }
  /* count writes still on their way (saves to the server) */
  var of=window.fetch;
  if(of) window.fetch=function(u,o){
    var m=((o&&o.method)||'GET').toUpperCase(), w=m!=='GET'&&m!=='HEAD';
    if(!w) return of.apply(this,arguments);
    pending++; var p=of.apply(this,arguments);
    p.then(function(){pending--;},function(){pending--;});
    return p;
  };
  function busy(){
    if(pending>0)return true;
    var a=document.activeElement;
    if(a&&(a.tagName==='TEXTAREA'||(a.tagName==='INPUT'&&/^(text|email|search|)$/i.test(a.type||''))||a.isContentEditable)&&String(a.value||a.textContent||'').trim())return true;
    return false;
  }
  function teacherView(){ return /[?&](email|view)=/.test(location.search); }
  function get(mode){ return of.call(window,mode==='no-store'?SELF+'?fresh='+Date.now():SELF+location.search,{cache:mode}).then(function(r){ if(!r.ok)throw 0; return r.text(); }); }
  function reload(ver){
    /* keep the student signed in: std.js forgets a sign-in older than 70 minutes on load (T-167), and this tab is in use right now */
    try{ if(typeof READ_ONLY!=='undefined'&&READ_ONLY)return;
      if(typeof ME!=='undefined'&&ME){ localStorage.setItem('gal_student_email',ME); localStorage.setItem('gal_student_at',String(Date.now())); } }catch(e){}
    try{ var k='gal_fresh_reload', last=JSON.parse(sessionStorage.getItem(k)||'{}');
      if(last.v===ver&&Date.now()-last.t<10*60*1000)return;          /* already reloaded for this version: wait for the CDN */
      sessionStorage.setItem(k,JSON.stringify({v:ver,t:Date.now()})); }catch(e){}
    var q=new URLSearchParams(location.search); q.set('v',ver.split('.')[0]);
    location.replace(location.pathname+'?'+q.toString()+location.hash);
  }
  function tryReload(ver,n){
    if(!busy())return reload(ver);
    if((n||0)<40) setTimeout(function(){ tryReload(ver,(n||0)+1); },15000);   /* wait for the save / typing, up to 10 minutes */
  }
  function check(){
    if(teacherView()||document.hidden)return;
    get('no-store').then(function(txt){
      var now=h(txt);
      if(base===null){
        base=now;
        /* first check: is the copy this tab loaded (browser cache) older than the server copy? */
        return get('force-cache').then(function(old){ if(h(old)!==now) tryReload(now); },function(){});
      }
      if(now!==base) tryReload(now);
    }).catch(function(){});
  }
  window.GAL_FRESH={check:check,busy:busy,pending:function(){return pending;}};
  setTimeout(check,4000);
  setInterval(check,EVERY);
  document.addEventListener('visibilitychange',function(){ if(!document.hidden)check(); });
  window.addEventListener('focus',check);
})();

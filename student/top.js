/* student/top.js — T-588 (Dec 10 2026): the Assignments page always OPENS AT THE TOP, where the red TEST box is.
   Why: students arrived partly scrolled down, under the red box, and did other activities instead of the test.
   Causes found: (1) coming back from an activity scrolled to the green "Do this next" band, which sits BELOW the
   red box; (2) the browser puts a reloaded page (fresh.js auto-reload, F5, Back) back where it was scrolled;
   (3) boxes that load late (red box, pushes, stories) grow the page after the first paint.
   What this does: turns off the browser's scroll memory for this page, and for the first 8 seconds after the page
   opens or after a student signs in, puts the page back at the top if anything moved it. It lets go the moment
   the student scrolls on purpose (wheel, finger, arrow / page keys), so it never fights a student.
   Load it FIRST in <head>:  <script src="/readings/student/top.js"></script>  */
(function(){
  if(window.__galTop)return; window.__galTop=1;
  try{ if('scrollRestoration' in history) history.scrollRestoration='manual'; }catch(e){}
  var moved=false, t0=Date.now(), who='';
  function mine(){ moved=true; }
  var opt={passive:true,capture:true};
  window.addEventListener('wheel',mine,opt);
  window.addEventListener('touchmove',mine,opt);
  window.addEventListener('keydown',function(e){
    var t=e.target, typing=t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.tagName==='SELECT'||t.isContentEditable);
    if(!typing&&/^(ArrowDown|ArrowUp|PageDown|PageUp|End|Home| |Spacebar)$/.test(e.key))moved=true;
  },true);
  function top(){ if(!moved&&(window.scrollY||document.documentElement.scrollTop)>0) window.scrollTo(0,0); }
  function start(){ moved=false; t0=Date.now(); top(); }
  document.addEventListener('DOMContentLoaded',top);
  window.addEventListener('load',top);
  window.addEventListener('pageshow',start);
  setInterval(function(){
    var m=''; try{ m=(typeof ME!=='undefined'&&ME)||''; }catch(e){}
    if(m&&m!==who){ who=m; start(); }          /* just signed in: the page fills up now, so hold the top again */
    if(Date.now()-t0<8000) top();
  },150);
  window.GAL_TOP=start;                         /* call to jump back to the top on purpose */
})();

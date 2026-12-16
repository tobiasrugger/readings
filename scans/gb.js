/* scans/gb.js — 📄 link in the gradebook's yellow columns (T-605, Dec 16 2026).
 * Loaded by gradebook/index.html. A cell whose mark carries pt (a paper_tests id, written by
 * https://tobiasrugger.github.io/readings/scans/dashboard.html "Send to gradebook") gets a 📄
 * that opens that student's marked pages in the scans review. Touches nothing else. */
(function(){
  'use strict';
  function deco(){
    var M=window.MYC; if(!M||!M.marks) return;
    var bs=document.querySelectorAll('button.mycg[data-mycg]');
    for(var i=0;i<bs.length;i++){ var b=bs[i], m=(M.marks[b.getAttribute('data-mycg')]||{})[b.getAttribute('data-u')];
      var nx=b.nextSibling, has=nx&&nx.className==='scanpt';
      if(m&&m.pt&&!has){ var a=document.createElement('a'); a.className='scanpt'; a.href='/readings/scans/dashboard.html#'+encodeURIComponent(m.pt); a.target='_blank';
        a.title='Open the marked test pages'; a.textContent='\ud83d\udcc4'; a.style.cssText='text-decoration:none;margin-left:3px;font-size:14px';
        b.parentNode.insertBefore(a,b.nextSibling); }
      else if(has&&!(m&&m.pt)) nx.remove(); }
  }
  var t=null; new MutationObserver(function(){ clearTimeout(t); t=setTimeout(deco,150); }).observe(document.documentElement,{childList:true,subtree:true});
})();

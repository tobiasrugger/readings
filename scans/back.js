/* scans/back.js — "Your test is back" card on Assignments (T-605, Dec 16 2026).
 * Loaded by student/index.html. Shows one card above Practice Next when the signed-in
 * student has a scanned paper test Mr. Toby shared. No score on the card (Toby, Dec 16);
 * the score is inside the test. Owner of this file: the scans/ chat. */
(function(){
  'use strict';
  var URL_='https://lhmwtfyceilgndpygivj.supabase.co', KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxobXd0ZnljZWlsZ25kcHlnaXZqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxMzk5MDIsImV4cCI6MjA5MTcxNTkwMn0.0uIXyctHMfTN4doWYn2JJ260swD5b-t0T-oDMSIPtBU';
  var TITLES={reel1:'Reel 1 test',reel2:'Reel 2 test',reel3:'Reel 3 test',reel4:'Reel 4 test',reel5:'Reel 5 test',landlady:'The Landlady test',tym:'Thank You, Ma\u2019am test'};
  var shownFor='';
  function who(){ var q=new URLSearchParams(location.search).get('email'); var e=q||''; if(!e){ try{ e=localStorage.getItem('gal_student_email')||''; }catch(x){} }
    return String(e).toLowerCase().split('@')[0].trim(); }
  function draw(u,rows){
    var old=document.getElementById('scansBack'); if(old) old.remove();
    if(!rows.length) return;
    var band=document.getElementById('nextBand'); if(!band||!band.parentNode) return;
    var q=new URLSearchParams(location.search).get('email');
    var href='/readings/scans/'+(rows.length===1?'?t='+encodeURIComponent(rows[0].test_key):'?')+(q?'&email='+encodeURIComponent(q):'');
    var names=rows.map(function(r){return TITLES[r.test_key]||r.test_key;});
    var d=document.createElement('div'); d.id='scansBack';
    d.style.cssText='border:2px solid #1d2b24;border-radius:12px;box-shadow:0 2px 0 rgba(0,0,0,.18);background:#fff;padding:10px 12px;margin:10px 0;display:flex;gap:12px;align-items:center;font-family:Nunito,sans-serif';
    d.innerHTML='<svg width="58" height="70" viewBox="0 0 64 78" aria-hidden="true"><rect x="4" y="4" width="52" height="68" rx="3" fill="#fff" stroke="#1d2b24" stroke-width="2.5"/><path d="M12 18h36M12 28h30M12 38h34M12 48h24" stroke="#9aa79f" stroke-width="3"/><path d="M38 54l6 6 13-15" stroke="#1f7a4a" stroke-width="5" fill="none" stroke-linecap="round"/></svg>'
      +'<div style="flex:1"><b style="font-size:17px">'+(rows.length===1?'Your '+names[0]+' is back \u270f\ufe0f':'Your tests are back \u270f\ufe0f')+'</b><div style="font-size:14px">Read Mr. Toby\u2019s notes on each question.'+(rows.length>1?' ('+names.join(', ')+')':'')+'</div></div>'
      +'<a href="'+href+'" style="background:#1f7a4a;color:#fff;border:2px solid #145233;border-radius:10px;padding:7px 14px;font-weight:900;text-decoration:none">Open my test'+(rows.length>1?'s':'')+'</a>';
    band.parentNode.insertBefore(d,band);
  }
  function check(){ var u=who(); if(!u||u===shownFor) return; shownFor=u;
    fetch(URL_+'/rest/v1/paper_tests?select=test_key&username=eq.'+encodeURIComponent(u)+'&shared=eq.true',{headers:{apikey:KEY,Authorization:'Bearer '+KEY}})
      .then(function(r){ return r.ok?r.json():[]; }).then(function(rows){ draw(u,rows||[]); }).catch(function(){}); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',check); else check();
  setInterval(check,3000);   // signs in later, or switches student
})();

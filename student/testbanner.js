/* student/testbanner.js — T-566 (Dec 8 2026). The red TEST banner at the top of every Assignments page:
   https://tobiasrugger.github.io/readings/student/  ·  /student/v2/  ·  /student/archive/v1/
   Loaded by all three with one <script> tag; it reads the page's own globals (ME, myPeriod, sb, MYLANG)
   and draws itself under the name/tiles strip once the student is signed in.

   WHAT IT SHOWS (Toby, Dec 8):
   - ELD 101 (periods 1, 4, 6): the two Story Reels on the test, each with Watch the story / Practice test / Test.
   - ELD 103 (periods 3, 5): The Landlady — Read the story / Practice test / Test, as in the mockup
     https://claude.ai/artifact/8WtTNoS1kAxRzVN5XenGEa. A green line always shows "Next story: Thank You, Ma'am"
     (T-590, Toby Dec 10); once the test is turned in it starts with "You finished the test!".
   - No dates or times (Toby: no final-exam date/time banner for now).
   A turned-in test (or practice test) gets ✓ Done next to its link.

   TO CHANGE THE TESTS: edit TB_ON below. Set a course to null to hide its banner.

   T-569 (Dec 9): ELD 101 also gets a personal "📬 For you" box (next step + how a test works) from
   /readings/autonote/autonote.js, worked out from the student's own reel_tests rows. Keep TB_ON['101'].eps
   in step with EPS in autonote.js (T-582: once autonote.js loads, its live list — 2, 3, 4, 5… — replaces eps here,
   and the green box's last step is the student's oldest unfinished push, read from this page's own list).
   Preview every student: https://tobiasrugger.github.io/readings/autonote/dashboard.html */
var TB_ON = {
  '101': { title: 'Story Reel 2, 3 and 4', eps: [2, 3, 4] },   /* Dec 9: Toby chose A — Story Check 2 first, then 3, then 4 */
  '103': { title: 'The Landlady' }
};
(function(){
  var COURSE = {'1':'101','4':'101','6':'101','3':'103','5':'103'};
  var W = {   /* fixed words, translated by hand (no translator quota) */
    TEST:{Spanish:'EXAMEN',Cantonese:'考試',Mandarin:'考试',Arabic:'اختبار',Darija:'امتحان',Vietnamese:'BÀI KIỂM TRA',Russian:'ТЕСТ',Urdu:'ٹیسٹ',Tagalog:'PAGSUSULIT',French:'EXAMEN',Korean:'시험',Hindi:'परीक्षा',Somali:'IMTIXAAN',Nepali:'परीक्षा',Thai:'แบบทดสอบ'},
    WATCH:{Spanish:'Ver el cuento',Cantonese:'睇故事',Mandarin:'看故事',Arabic:'شاهد القصة',Darija:'شوف القصة',Vietnamese:'Xem câu chuyện',Russian:'Смотреть историю',Urdu:'کہانی دیکھیں',Tagalog:'Panoorin ang kuwento',French:'Voir l’histoire',Korean:'이야기 보기',Hindi:'कहानी देखें',Somali:'Daawo sheekada',Nepali:'कथा हेर्नुहोस्',Thai:'ดูเรื่อง'},
    READ:{Spanish:'Leer el cuento',Cantonese:'讀故事',Mandarin:'读故事',Arabic:'اقرأ القصة',Darija:'قرا القصة',Vietnamese:'Đọc câu chuyện',Russian:'Читать рассказ',Urdu:'کہانی پڑھیں',Tagalog:'Basahin ang kuwento',French:'Lire l’histoire',Korean:'이야기 읽기',Hindi:'कहानी पढ़ें',Somali:'Akhri sheekada',Nepali:'कथा पढ्नुहोस्',Thai:'อ่านเรื่อง'},
    PRAC:{Spanish:'Examen de práctica',Cantonese:'練習考試',Mandarin:'练习考试',Arabic:'اختبار تدريبي',Darija:'امتحان ديال التمرين',Vietnamese:'Bài kiểm tra thử',Russian:'Пробный тест',Urdu:'مشقی ٹیسٹ',Tagalog:'Pagsasanay na pagsusulit',French:'Examen d’entraînement',Korean:'연습 시험',Hindi:'अभ्यास परीक्षा',Somali:'Imtixaan tababar',Nepali:'अभ्यास परीक्षा',Thai:'แบบทดสอบฝึก'},
    TST:{Spanish:'Examen',Cantonese:'考試',Mandarin:'考试',Arabic:'اختبار',Darija:'امتحان',Vietnamese:'Bài kiểm tra',Russian:'Тест',Urdu:'ٹیسٹ',Tagalog:'Pagsusulit',French:'Examen',Korean:'시험',Hindi:'परीक्षा',Somali:'Imtixaan',Nepali:'परीक्षा',Thai:'แบบทดสอบ'},
    DONE:{Spanish:'Hecho',Cantonese:'完成',Mandarin:'完成',Arabic:'تم',Darija:'سالا',Vietnamese:'Xong',Russian:'Готово',Urdu:'مکمل',Tagalog:'Tapos na',French:'Fini',Korean:'완료',Hindi:'पूरा',Somali:'Waa dhammaaday',Nepali:'सकियो',Thai:'เสร็จแล้ว'},
    NEXT2:{Spanish:'Siguiente cuento:',Cantonese:'下一個故事：',Mandarin:'下一个故事：',Arabic:'القصة التالية:',Darija:'القصة الجاية:',Vietnamese:'Câu chuyện tiếp theo:',Russian:'Следующий рассказ:',Urdu:'اگلی کہانی:',Tagalog:'Susunod na kuwento:',French:'Histoire suivante :',Korean:'다음 이야기:',Hindi:'अगली कहानी:',Somali:'Sheekada xigta:',Nepali:'अर्को कथा:',Thai:'เรื่องต่อไป:'},  /* T-590: shown before the test is turned in */
    NEXT:{Spanish:'¡Terminaste el examen! Siguiente cuento:',Cantonese:'你考完試喇！下一個故事：',Mandarin:'你考完了！下一个故事：',Arabic:'أنهيت الاختبار! القصة التالية:',Darija:'ساليتي الامتحان! القصة الجاية:',Vietnamese:'Em đã làm xong bài kiểm tra! Câu chuyện tiếp theo:',Russian:'Ты закончил тест! Следующий рассказ:',Urdu:'آپ نے ٹیسٹ مکمل کر لیا! اگلی کہانی:',Tagalog:'Natapos mo ang pagsusulit! Susunod na kuwento:',French:'Tu as fini l’examen ! Histoire suivante :',Korean:'시험을 다 봤어요! 다음 이야기:',Hindi:'आपने परीक्षा पूरी कर ली! अगली कहानी:',Somali:'Waad dhammaysay imtixaanka! Sheekada xigta:',Nepali:'तपाईंले परीक्षा सक्नुभयो! अर्को कथा:',Thai:'ทำแบบทดสอบเสร็จแล้ว! เรื่องต่อไป:'}
  };
  var RTL=/Arabic|Darija|Urdu/;
  function lang(){ try{ return (typeof MYLANG!=='undefined'&&MYLANG)||'none'; }catch(e){ return 'none'; } }
  function me(){ try{ return (typeof ME!=='undefined'&&ME)||''; }catch(e){ return ''; } }
  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
  function tr(k){ var l=lang(), t=(W[k]||{})[l]; return t?'<small'+(RTL.test(l)?' dir="rtl"':'')+'>'+esc(t)+'</small>':''; }

  var css=document.createElement('style');
  css.textContent=
    '#galTB{background:#b5304a;color:#fff;font-weight:900;border:4px solid #7a1f31;outline:3px solid #fff;outline-offset:-9px;border-radius:16px;padding:16px 18px;margin:14px 0;text-align:center;box-shadow:0 4px 0 #7a1f31;font-family:Nunito,system-ui,sans-serif;clear:both}'+
    '#galTB .tbt{font-size:1.6rem;line-height:1.2}#galTB .tbt small{display:block;font-size:1rem;color:#ffe3a8;margin-top:2px}'+
    '#galTB .tbrow{background:#fff;border:2px solid #7a1f31;border-radius:12px;margin:12px auto 0;padding:8px 14px;max-width:700px;display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:center;gap:10px 26px}'+
    '#galTB .tbname{color:#7a1f31;font-size:1rem;flex:1 1 100%}'+
    '#galTB .tbl{display:flex;flex-direction:column;align-items:center;line-height:1.2}'+
    '#galTB .tbl a{color:#1a0dab;text-decoration:underline;font-weight:800;font-size:1.1rem}'+
    '#galTB .tbl small{font-size:.8rem;color:#c45a00;font-weight:800;margin-top:2px}'+
    '#galTB .tbok{color:#1f7a4d;font-size:.85rem;font-weight:900}'+
    '#galTB .tbl.tbcur{background:#eadfff;border:3px solid #7b5cc4;border-radius:10px;padding:4px 8px;margin:-7px -11px;box-shadow:0 0 0 3px #f5f0ff}'+   /* T-570: same step as the green button */
    '#galTB .tbnext{background:#e0f2e8;border:3px solid #1f7a4d;border-radius:12px;margin:12px auto 0;padding:10px 14px;max-width:700px;color:#0f4d2f;font-size:1.1rem}'+
    '#galTB .tbnext a{color:#1a0dab;text-decoration:underline;font-weight:900}#galTB .tbnext small{display:block;font-size:.85rem;color:#c45a00;margin-top:2px}'+
    '@media (max-width:520px){#galTB .tbt{font-size:1.3rem}#galTB .tbrow{gap:10px 16px}}';
  document.head.appendChild(css);

  var DONE={}, ROWS=[], EXTRA=null, STATE={key:'',per:'',course:''}, BUSY=false;
  /* T-569: personal next-step box (ELD 101) */
  (function(){ if(window.GAL_AUTONOTE)return; var sc=document.createElement('script'); sc.src='/readings/autonote/autonote.js';
    sc.onload=function(){ try{ draw(); }catch(e){} }; document.head.appendChild(sc); })();
  /* T-582: episodes = autonote's live list once it's loaded (waits up to 4 s) */
  function epsReady(){ return new Promise(function(res){ var n=0; (function w(){ var A=window.GAL_AUTONOTE;
    if(A&&A.ready){ A.ready().then(function(e){ res(e); },function(){ res(A.EPS); }); return; }
    if(++n>40)return res(null); setTimeout(w,100); })(); }); }
  function andList(a){ a=a.slice(); var l=a.pop(); return a.length?a.join(', ')+' and '+l:String(l); }
  /* T-582: the student's oldest unfinished push, read from this page's own list (#pushBox). undefined = list not drawn yet. */
  function todoFromPage(){
    var box=document.getElementById('pushBox'); if(!box)return undefined;
    var rows=[].slice.call(box.querySelectorAll('.pushrow')).filter(function(r){ return !r.classList.contains('classrow'); });
    if(!rows.length){ try{ return (typeof DATA!=='undefined'&&DATA&&DATA.pushN===0)?null:undefined; }catch(e){ return undefined; } }
    var eps=(TB_ON['101'].eps||[]).map(function(n){ return 'ep'+(n<10?'0':'')+n; });
    var open=rows.filter(function(r){ if(r.querySelector('.pp.done'))return false;
      var sl=r.getAttribute('data-slug')||'', m=/^reel-(?:test|v2)\/(ep\d+)/.exec(sl); return !(m&&eps.indexOf(m[1])>-1); });
    if(!open.length)return null;
    open.sort(function(a,b){ return String(a.getAttribute('data-day')||'').localeCompare(String(b.getAttribute('data-day')||'')); });
    var r=open[0], a=r.querySelector('a.btn'), t=((r.querySelector('.pt')||{}).textContent||'').trim();
    if(!a||!t)return undefined;
    return {title:t,url:a.getAttribute('href')};
  }
  var TODO_SIG='';
  /* T-586: an unlocked Story Check goes on this student's own list (one-student push), so it counts in their grade.
     Only the student's own session writes it — never teacher view. Then the list reloads to show it. */
  function teacherView(){ try{ if(new URLSearchParams(location.search).get('view')==='teacher')return true; }catch(e){}
    try{ return (typeof READ_ONLY!=='undefined'&&READ_ONLY)||(typeof TV_EMAIL!=='undefined'&&!!TV_EMAIL); }catch(e){ return false; } }
  function autoPin(em){
    var A=window.GAL_AUTONOTE; if(!A||!A.pin||STATE.course!=='101'||!EXTRA||teacherView())return;
    var P=null; try{ P=A.plan(ROWS,EXTRA); }catch(e){ return; }
    A.pin(em,STATE.per,A.unlocked(P)).then(function(n){ if(n&&typeof loadPushed==='function'){ try{ loadPushed(em); }catch(e){} } });
  }
  function stuName(){ try{ return (typeof DATA!=='undefined'&&DATA&&DATA.student&&DATA.student.name)||''; }catch(e){ return ''; } }

  function link(href,en,k,done,cur){
    return '<span class="tbl'+(cur?' tbcur':'')+'"><a href="'+esc(href)+'">'+esc(en)+' &raquo;</a>'+tr(k)+(done?'<span class="tbok">&#10003; Done'+(lang()!=='none'&&W.DONE[lang()]?' · '+esc(W.DONE[lang()]):'')+'</span>':'')+'</span>';
  }
  function html(course){
    var c=TB_ON[course]; if(!c)return '';
    var h='<div class="tbt">&#128221; TEST: '+esc(c.title)+tr('TEST')+'</div>';
    if(course==='101'){
      /* T-570: one plan drives the green box, the ✓ Done ticks and the purple highlight; all done → no box at all */
      if(EXTRA)EXTRA.todo=todoFromPage();   /* T-582 */
      var P=null; if(window.GAL_AUTONOTE){ try{ P=window.GAL_AUTONOTE.plan(ROWS,EXTRA); }catch(e){} }
      if(P&&P.allDone) return '';
      if(P){ try{ h+=window.GAL_AUTONOTE.html(ROWS,lang(),stuName(),EXTRA); }catch(e){} }
      var sl=P&&P.step.slot;
      (c.eps||[]).forEach(function(n,i){
        var e='ep'+(n<10?'0':'')+n, x=P?P.eps[i]:null;
        var wDone=!!(x&&EXTRA&&x.watch==='done'), pDone=!!(DONE[e+'-practice']||x&&(x.prac.state==='full'||x.prac.state==='turned'));
        function on(kind){ return !!(sl&&sl.n===n&&sl.kind===kind); }
        h+='<div class="tbrow"><span class="tbname">Story Reel '+n+'</span>'+
          link('/readings/reel-v2/'+e+'/','Watch the story','WATCH',wDone,on('watch'))+
          link('/readings/reel-test/'+e+'/','Practice test','PRAC',pDone,on('prac'))+
          link('/readings/reel-test/'+e+'/?mode=test','Test','TST',DONE[e+'-test'],on('test'))+'</div>';
      });
    } else {
      h+='<div class="tbrow">'+
        link('/readings/landlady/','The Landlady story','READ',false)+
        link('/readings/landlady/test/?practice=1','Practice test','PRAC',DONE.landlady_test_practice)+
        link('/readings/landlady/test/','Test','TST',DONE.landlady_test)+'</div>';
      /* T-590 (Toby, Dec 10): the Thank You, Ma'am line is ALWAYS shown, test turned in or not. */
      var l=lang(), nx=((DONE.landlady_test?W.NEXT:W.NEXT2)[l]||'');
      h+='<div class="tbnext">'+(DONE.landlady_test?'&#10003; You finished the test! ':'')+'Next story: <a href="/readings/thank-you-maam/">Thank You, Ma’am &raquo;</a>'+
        (nx?'<small'+(RTL.test(l)?' dir="rtl"':'')+'>'+esc(nx)+' Thank You, Ma’am</small>':'')+'</div>';
    }
    return h;
  }
  function draw(){
    var old=document.getElementById('galTB');
    var body=STATE.course?html(STATE.course):'';
    if(!body){ if(old)old.remove(); return; }
    var el=old||document.createElement('div'); el.id='galTB'; el.setAttribute('role','region'); el.setAttribute('aria-label','Test');
    el.innerHTML=body;
    if(!old){
      var strip=document.querySelector('#page .topstrip'), page=document.getElementById('page');
      if(strip&&strip.parentNode) strip.parentNode.insertBefore(el,strip.nextSibling);
      else if(page) page.insertBefore(el,page.firstChild);
      else document.body.insertBefore(el,document.body.firstChild);
    }
  }
  async function load(email){
    DONE={}; ROWS=[]; EXTRA=null;
    var lp=String(email).toLowerCase().split('@')[0];
    var both='in.('+encodeURIComponent(lp+'@s.sfusd.edu')+','+encodeURIComponent(lp+'@sfusd.edu')+')';
    var per='';
    try{ per=(typeof myPeriod==='function')?String(await myPeriod(email)||''):''; }catch(e){}
    STATE.per=per; STATE.course=COURSE[per]||'';
    if(typeof sb!=='function'||!STATE.course)return;
    try{
      if(STATE.course==='101'&&TB_ON['101']){
        var live=await epsReady();   /* T-582: 2, 3, 4, 5… — every live Story Check */
        if(live&&live.length){ TB_ON['101'].eps=live.slice(); TB_ON['101'].title='Story Reel '+andList(live); }
        var keys=[]; (TB_ON['101'].eps||[]).forEach(function(n){ var e='ep'+(n<10?'0':'')+n; keys.push(e+'-test',e+'-practice'); });
        var r=await sb('reel_tests?email='+both+'&test_key=in.('+keys.join(',')+')&select=test_key,turned_in,scores,updated_at');
        ROWS=r||[];
        /* T-570: has the student watched each episode (reel_views)? T-582: the talk page is no longer a step */
        var eps3=(TB_ON['101'].eps||[]).map(function(n){ return 'ep'+(n<10?'0':'')+n; });
        var vw=await sb('reel_views?email='+both+'&episode=in.('+eps3.join(',')+')&select=episode,turned_in,scores,done:work->done,maxPos:work->maxPos,ask:work->watchAsk');
        EXTRA=(vw===null)?null:{views:vw||[]};
        (r||[]).forEach(function(x){ if(x.turned_in)DONE[x.test_key]=1; });
      }
      if(STATE.course==='103'&&TB_ON['103']){
        var r2=await sb('landlady_responses?email='+both+'&guide_key=in.(landlady_test,landlady_test_practice)&select=guide_key,submitted');
        (r2||[]).forEach(function(x){ if(x.submitted)DONE[x.guide_key]=1; });
      }
    }catch(e){}
  }
  /* T-566 fix (Dec 8): ME is set before DATA.student loads, so wait until DATA.student is THIS student's row
     (also catches teacher view switching students); an empty period is retried, up to 10 tries per student. */
  var TRIES={who:'',n:0};
  function lpOf(e){ return String(e||'').toLowerCase().split('@')[0]; }
  function stuReady(em){
    try{ var st=(typeof DATA!=='undefined'&&DATA)?DATA.student:null; return !!(st&&st.email&&lpOf(st.email)===lpOf(em)); }catch(e){ return false; }
  }
  async function tick(force){
    var em=me(), key=em+'|'+lang();
    if(!em){ STATE.key=''; STATE.course=''; draw(); return; }
    if(BUSY||(!force&&key===STATE.key))return;
    if(!stuReady(em)){ if(STATE.key&&STATE.key.split('|')[0]!==em){ STATE.key=''; STATE.course=''; draw(); } return; }   /* never show the last student's banner */
    if(TRIES.who!==em){ TRIES.who=em; TRIES.n=0; }
    BUSY=true;
    try{
      var fresh=force||em!==STATE.key.split('|')[0];
      if(fresh) await load(em);
      if(fresh) autoPin(em);   /* T-586 */
      if(fresh&&!STATE.per&&++TRIES.n<10){ STATE.key=''; draw(); return; }   /* no period yet: ask again next tick */
      STATE.key=key; draw();
    }
    finally{ BUSY=false; }
  }
  setInterval(function(){ tick(false);
    if(STATE.course==='101'&&EXTRA&&!BUSY){ var t=todoFromPage(), sg=JSON.stringify(t===undefined?'u':t); if(sg!==TODO_SIG){ TODO_SIG=sg; draw(); } }   /* T-582 */
  },1500);
  /* coming back from a test tab: re-check what's turned in */
  document.addEventListener('visibilitychange',function(){ if(!document.hidden&&me())tick(true); });
  window.addEventListener('pageshow',function(e){ if(e.persisted&&me())tick(true); });
  window.GAL_TB={refresh:function(){ return tick(true); }};
})();

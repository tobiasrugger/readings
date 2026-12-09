/* autonote/autonote.js — T-569 (Dec 9 2026). Personal "what to do next" message for every ELD 101 student,
   worked out LIVE from their own saved Story Checks (reel_tests), so nothing has to run before class.

   Used in two places, so Mr. Toby sees exactly what each student sees:
   - student/testbanner.js draws it inside the red TEST banner on https://tobiasrugger.github.io/readings/student/
   - https://tobiasrugger.github.io/readings/autonote/dashboard.html (pw galileo2026) lists every student's message.

   Order of work: Practice 3 → Test 3 → Practice 4 → Test 4 → bonus parts 🔓 → Story Reel 5 talk page.
   A test that is started counts as practice done (nobody is sent backwards).
   No grades are shown to students (Toby, Dec 2026: grades sometimes shut students down). Talking and translating
   during tests are NOT mentioned yet (Toby, Dec 9: this round is for learning the setup and having success).

   TO CHANGE THE EPISODES: edit EPS. Keep it in step with TB_ON['101'].eps in student/testbanner.js. */
(function(){
var EPS=[3,4];
var NEXT_URL='/readings/talk/?story=reel05', NEXT_NAME='Story Reel 5: get ready to talk';

/* Hand-translated (no translator quota). Priority languages this year; any other language shows English only. */
var T={
 START:{en:'Start here: the Story Reel {n} practice test.',Spanish:'Empieza aquí: el examen de práctica de Story Reel {n}.',Mandarin:'从这里开始：Story Reel {n} 练习考试。',Cantonese:'由呢度開始：Story Reel {n} 練習考試。',Arabic:'ابدأ هنا: الاختبار التدريبي لـ Story Reel {n}.',Vietnamese:'Bắt đầu ở đây: bài kiểm tra thử Story Reel {n}.',Thai:'เริ่มที่นี่: แบบทดสอบฝึก Story Reel {n}',Nepali:'यहाँबाट सुरु गर्नुहोस्: Story Reel {n} को अभ्यास परीक्षा।'},
 NEXTEP:{en:'Story Reel {p} test: done ✓. Next: the Story Reel {n} practice test.',Spanish:'Examen de Story Reel {p}: hecho ✓. Siguiente: el examen de práctica de Story Reel {n}.',Mandarin:'Story Reel {p} 考试：完成 ✓。下一步：Story Reel {n} 练习考试。',Cantonese:'Story Reel {p} 考試：完成 ✓。下一步：Story Reel {n} 練習考試。',Arabic:'اختبار Story Reel {p}: تم ✓. التالي: الاختبار التدريبي لـ Story Reel {n}.',Vietnamese:'Bài kiểm tra Story Reel {p}: xong ✓. Tiếp theo: bài kiểm tra thử Story Reel {n}.',Thai:'แบบทดสอบ Story Reel {p}: เสร็จแล้ว ✓ ต่อไป: แบบทดสอบฝึก Story Reel {n}',Nepali:'Story Reel {p} को परीक्षा: सकियो ✓। अर्को: Story Reel {n} को अभ्यास परीक्षा।'},
 PRAC:{en:'Finish your Story Reel {n} practice test. You did {d} of {t}.',Spanish:'Termina tu examen de práctica de Story Reel {n}. Hiciste {d} de {t}.',Mandarin:'完成你的 Story Reel {n} 练习考试。你做了 {t} 题中的 {d} 题。',Cantonese:'完成你嘅 Story Reel {n} 練習考試。你做咗 {t} 題入面嘅 {d} 題。',Arabic:'أكمل الاختبار التدريبي لـ Story Reel {n}. أنجزت {d} من {t}.',Vietnamese:'Làm xong bài kiểm tra thử Story Reel {n}. Em đã làm {d} trên {t}.',Thai:'ทำแบบทดสอบฝึก Story Reel {n} ให้เสร็จ คุณทำไปแล้ว {d} จาก {t}',Nepali:'Story Reel {n} को अभ्यास परीक्षा सक्नुहोस्। तपाईंले {t} मध्ये {d} गर्नुभयो।'},
 TEST:{en:'Practice done! Now take the Story Reel {n} test.',Spanish:'¡Práctica hecha! Ahora haz el examen de Story Reel {n}.',Mandarin:'练习完成了！现在做 Story Reel {n} 的考试。',Cantonese:'練習做完喇！而家做 Story Reel {n} 嘅考試。',Arabic:'انتهى التدريب! الآن قدّم اختبار Story Reel {n}.',Vietnamese:'Xong bài thử! Bây giờ làm bài kiểm tra Story Reel {n}.',Thai:'ฝึกเสร็จแล้ว! ตอนนี้ทำแบบทดสอบ Story Reel {n}',Nepali:'अभ्यास सकियो! अब Story Reel {n} को परीक्षा दिनुहोस्।'},
 TPART:{en:'Your Story Reel {n} test is not turned in yet. You did {d} of {t}. Finish it, then press Turn in.',Spanish:'Tu examen de Story Reel {n} todavía no está entregado. Hiciste {d} de {t}. Termínalo y luego presiona Turn in.',Mandarin:'你的 Story Reel {n} 考试还没有交。你做了 {t} 题中的 {d} 题。做完以后按 Turn in。',Cantonese:'你嘅 Story Reel {n} 考試仲未交。你做咗 {t} 題入面嘅 {d} 題。做完之後撳 Turn in。',Arabic:'اختبار Story Reel {n} لم يُسلَّم بعد. أنجزت {d} من {t}. أكمله ثم اضغط Turn in.',Vietnamese:'Bài kiểm tra Story Reel {n} chưa nộp. Em đã làm {d} trên {t}. Làm xong rồi bấm Turn in.',Thai:'แบบทดสอบ Story Reel {n} ยังไม่ได้ส่ง คุณทำไปแล้ว {d} จาก {t} ทำให้เสร็จแล้วกด Turn in',Nepali:'Story Reel {n} को परीक्षा अझै बुझाइएको छैन। तपाईंले {t} मध्ये {d} गर्नुभयो। सकेर Turn in थिच्नुहोस्।'},
 TURNIN:{en:'You answered every question on the Story Reel {n} test! Now press Turn in.',Spanish:'¡Contestaste todas las preguntas del examen de Story Reel {n}! Ahora presiona Turn in.',Mandarin:'你回答了 Story Reel {n} 考试的所有问题！现在按 Turn in。',Cantonese:'你答晒 Story Reel {n} 考試所有問題！而家撳 Turn in。',Arabic:'أجبت عن كل أسئلة اختبار Story Reel {n}! الآن اضغط Turn in.',Vietnamese:'Em đã trả lời hết các câu hỏi của bài kiểm tra Story Reel {n}! Bây giờ bấm Turn in.',Thai:'คุณตอบครบทุกข้อในแบบทดสอบ Story Reel {n} แล้ว! ตอนนี้กด Turn in',Nepali:'तपाईंले Story Reel {n} परीक्षाका सबै प्रश्नको उत्तर दिनुभयो! अब Turn in थिच्नुहोस्।'},
 ALL:{en:'You finished both tests! Great work. Next: the bonus parts 🔓 on the test page, then get ready to talk about Story Reel 5.',Spanish:'¡Terminaste los dos exámenes! Buen trabajo. Siguiente: las partes extra 🔓 en la página del examen, y luego prepárate para hablar de Story Reel 5.',Mandarin:'两个考试你都做完了！做得好。下一步：考试页面上的附加部分 🔓，然后准备谈 Story Reel 5。',Cantonese:'兩個考試你都做完喇！做得好。下一步：考試頁面上面嘅額外部分 🔓，然後準備講 Story Reel 5。',Arabic:'أنهيت الاختبارين! عمل رائع. التالي: الأجزاء الإضافية 🔓 في صفحة الاختبار، ثم استعد للتحدث عن Story Reel 5.',Vietnamese:'Em đã làm xong cả hai bài kiểm tra! Giỏi lắm. Tiếp theo: phần thêm 🔓 trên trang bài kiểm tra, rồi chuẩn bị nói về Story Reel 5.',Thai:'คุณทำแบบทดสอบเสร็จทั้งสองชุดแล้ว! เก่งมาก ต่อไป: ส่วนพิเศษ 🔓 ในหน้าแบบทดสอบ แล้วเตรียมพูดเรื่อง Story Reel 5',Nepali:'तपाईंले दुवै परीक्षा सक्नुभयो! राम्रो काम। अर्को: परीक्षा पेजमा थप भागहरू 🔓, त्यसपछि Story Reel 5 बारे बोल्न तयार हुनुहोस्।'},
 ALLX:{en:'You finished both tests and the bonus parts! Amazing. Next: get ready to talk about Story Reel 5.',Spanish:'¡Terminaste los dos exámenes y las partes extra! Increíble. Siguiente: prepárate para hablar de Story Reel 5.',Mandarin:'两个考试和附加部分你都做完了！太棒了。下一步：准备谈 Story Reel 5。',Cantonese:'兩個考試同額外部分你都做完喇！好犀利。下一步：準備講 Story Reel 5。',Arabic:'أنهيت الاختبارين والأجزاء الإضافية! رائع جداً. التالي: استعد للتحدث عن Story Reel 5.',Vietnamese:'Em đã làm xong cả hai bài kiểm tra và phần thêm! Tuyệt vời. Tiếp theo: chuẩn bị nói về Story Reel 5.',Thai:'คุณทำแบบทดสอบทั้งสองชุดและส่วนพิเศษเสร็จแล้ว! ยอดเยี่ยม ต่อไป: เตรียมพูดเรื่อง Story Reel 5',Nepali:'तपाईंले दुवै परीक्षा र थप भागहरू सक्नुभयो! अद्भुत। अर्को: Story Reel 5 बारे बोल्न तयार हुनुहोस्।'},
 HOW:{en:'How a test works',Spanish:'Cómo funciona un examen',Mandarin:'考试怎么做',Cantonese:'考試點樣做',Arabic:'كيف يعمل الاختبار',Vietnamese:'Bài kiểm tra làm thế nào',Thai:'แบบทดสอบทำอย่างไร',Nepali:'परीक्षा कसरी गर्ने'},
 H1:{en:'Practice test first. It gives hints, so you learn.',Spanish:'Primero el examen de práctica. Te da pistas para aprender.',Mandarin:'先做练习考试。它有提示，帮你学习。',Cantonese:'先做練習考試。佢有提示，幫你學。',Arabic:'أولاً الاختبار التدريبي. فيه تلميحات لتتعلم.',Vietnamese:'Làm bài kiểm tra thử trước. Có gợi ý để em học.',Thai:'ทำแบบทดสอบฝึกก่อน มีคำใบ้ช่วยให้เรียนรู้',Nepali:'पहिले अभ्यास परीक्षा। यसले सङ्केत दिन्छ, ताकि तपाईं सिक्नुहुन्छ।'},
 H2:{en:'Then the test. No hints. Answer every question.',Spanish:'Luego el examen. Sin pistas. Contesta todas las preguntas.',Mandarin:'然后做考试。没有提示。回答每一个问题。',Cantonese:'然後做考試。冇提示。答晒每一條問題。',Arabic:'ثم الاختبار. بدون تلميحات. أجب عن كل سؤال.',Vietnamese:'Sau đó làm bài kiểm tra. Không có gợi ý. Trả lời mọi câu hỏi.',Thai:'แล้วทำแบบทดสอบ ไม่มีคำใบ้ ตอบทุกข้อ',Nepali:'त्यसपछि परीक्षा। सङ्केत छैन। हरेक प्रश्नको उत्तर दिनुहोस्।'},
 H3:{en:'At the end, press Turn in.',Spanish:'Al final, presiona Turn in.',Mandarin:'最后按 Turn in。',Cantonese:'最後撳 Turn in。',Arabic:'في النهاية، اضغط Turn in.',Vietnamese:'Cuối cùng, bấm Turn in.',Thai:'ตอนจบ กด Turn in',Nepali:'अन्त्यमा Turn in थिच्नुहोस्।'},
 H4:{en:'After Turn in, the bonus parts open 🔓.',Spanish:'Después de entregar, se abren las partes extra 🔓.',Mandarin:'交了以后，附加部分会打开 🔓。',Cantonese:'交咗之後，額外部分會打開 🔓。',Arabic:'بعد التسليم، تُفتح الأجزاء الإضافية 🔓.',Vietnamese:'Sau khi nộp, phần thêm sẽ mở 🔓.',Thai:'หลังส่งแล้ว ส่วนพิเศษจะเปิด 🔓',Nepali:'Turn in पछि थप भागहरू खुल्छन् 🔓।'},
 GO:{en:'Your next step',Spanish:'Tu siguiente paso',Mandarin:'你的下一步',Cantonese:'你嘅下一步',Arabic:'خطوتك التالية',Vietnamese:'Bước tiếp theo của em',Thai:'ขั้นต่อไปของคุณ',Nepali:'तपाईंको अर्को कदम'}
};
var RTL=/Arabic|Darija|Urdu/;
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
function fill(s,v){ return String(s||'').replace(/\{(\w)\}/g,function(m,k){ return v[k]!=null?v[k]:m; }); }
function ep(n){ return 'ep'+(n<10?'0':'')+n; }

/* one row of reel_tests → {state, d, t, ext} ; state: none | open | part | full | turned */
function look(row){
  if(!row) return {state:'none',d:0,t:0,ext:0,pts:0,max:0};
  var sc=row.scores||{}, d=0, t=0;
  ['read','words','listen','story','fix','gram'].forEach(function(k){ var x=sc[k]; if(x&&typeof x==='object'){ d+=+x.done||0; t+=+x.total||0; } });
  var ext=sc.ext&&typeof sc.ext==='object'?Object.keys(sc.ext).length:0;
  var st=row.turned_in?'turned':(t&&d>=t)?'full':d>0?'part':'open';
  return {state:st,d:d,t:t,ext:ext,pts:+sc.total||0,max:+sc.max||0};
}

/* rows = this student's reel_tests rows (any test_key). Returns the plan for one student. */
function plan(rows){
  var by={}; (rows||[]).forEach(function(r){ if(r&&r.test_key){ var o=by[r.test_key]; if(!o||String(r.updated_at||'')>String(o.updated_at||''))by[r.test_key]=r; } });
  var eps=EPS.map(function(n){ return {n:n,e:ep(n),prac:look(by[ep(n)+'-practice']),test:look(by[ep(n)+'-test'])}; });
  var step=null, prev=null;
  for(var i=0;i<eps.length;i++){
    var x=eps[i], url='/readings/reel-test/'+x.e+'/', turl=url+'?mode=test';
    if(x.test.state==='turned'){ prev=x; continue; }
    if(x.test.state==='full'){ step={k:'TURNIN',n:x.n,url:turl,btn:'Story Reel '+x.n+' test: Turn in'}; break; }
    if(x.test.state==='part'){ step={k:'TPART',n:x.n,d:x.test.d,t:x.test.t,url:turl,btn:'Story Reel '+x.n+' test'}; break; }
    /* test opened but nothing answered yet counts as not started */
    var pdone=x.prac.state==='turned'||x.prac.state==='full';
    if(pdone){ step={k:'TEST',n:x.n,url:turl,btn:'Story Reel '+x.n+' test'}; break; }
    if(x.prac.state==='part'){ step={k:'PRAC',n:x.n,d:x.prac.d,t:x.prac.t,url:url,btn:'Story Reel '+x.n+' practice test'}; break; }
    step={k:prev?'NEXTEP':'START',n:x.n,p:prev?prev.n:'',url:url,btn:'Story Reel '+x.n+' practice test'}; break;
  }
  if(!step){
    var bonus=eps.filter(function(x){ return x.test.ext<6; })[0];
    step=bonus?{k:'ALL',url:'/readings/reel-test/'+bonus.e+'/?mode=test',btn:'Story Reel '+bonus.n+' test: bonus parts 🔓'}:{k:'ALLX',url:NEXT_URL,btn:NEXT_NAME};
  }
  step.en=fill(T[step.k].en,step);
  return {eps:eps,step:step};
}
function tr(k,lang,v){ var s=(T[k]||{})[lang]; return s?fill(s,v||{}):''; }

var CSS='#galAN{background:#fff;color:#1d2433;border:3px solid #1f7a4d;border-radius:14px;margin:12px auto 0;padding:12px 14px;max-width:700px;text-align:left;font-weight:700;box-shadow:0 3px 0 #0f4d2f}'+
 '#galAN .anh{font-size:.95rem;color:#0f4d2f;font-weight:900;text-transform:none;margin-bottom:4px}'+
 '#galAN .anmsg{font-size:1.25rem;line-height:1.35;font-weight:900;color:#1d2433}'+
 '#galAN .antr{display:block;font-size:1rem;color:#8a3b00;font-weight:800;margin-top:3px}'+
 '#galAN .angoRow{display:flex;align-items:center;gap:10px;margin-top:10px;flex-wrap:wrap}'+
 '#galAN .ango{display:inline-block;background:#1f7a4d;color:#fff!important;text-decoration:none!important;font-weight:900;font-size:1.1rem;padding:9px 16px;border-radius:12px;border:2px solid #0f4d2f}'+
 '#galAN .anarrow{width:40px;height:26px;animation:anBob 1.6s ease-in-out infinite}'+
 '@keyframes anBob{0%,100%{transform:translateX(0)}50%{transform:translateX(3px)}}'+
 '@media (prefers-reduced-motion:reduce){#galAN .anarrow{animation:none}}'+
 '#galAN .anhow{border:2px solid #1d2433;border-radius:10px;margin-top:12px;padding:8px 12px;background:#f7f9fc}'+
 '#galAN .anhow b{display:block;font-size:1rem;margin-bottom:4px}#galAN .anhow ol{margin:0;padding-left:22px}'+
 '#galAN .anhow li{margin:3px 0;font-size:.98rem}#galAN .anhow li small{display:block;color:#8a3b00;font-weight:800;font-size:.88rem}';

/* the box on the student page (inside the red banner) */
function html(rows,lang,name){
  var p=plan(rows), s=p.step, rtl=RTL.test(lang||'')?' dir="rtl"':'';
  var t=tr(s.k,lang,s), first=String(name||'').trim().split(/\s+/)[0];
  var how=['H1','H2','H3','H4'].map(function(k){ var x=tr(k,lang); return '<li>'+esc(T[k].en)+(x?'<small'+rtl+'>'+esc(x)+'</small>':'')+'</li>'; }).join('');
  var arrow='<svg class="anarrow" viewBox="0 0 40 26" aria-hidden="true"><path d="M2 13 H28" stroke="#1f7a4d" stroke-width="5" stroke-linecap="round"/><path d="M22 4 L36 13 L22 22" fill="none" stroke="#1f7a4d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var gt=tr('GO',lang);
  return '<style>'+CSS+'</style><div id="galAN" role="status">'+
    '<div class="anh">&#128236; '+(first?'For you, '+esc(first)+':':'For you:')+'</div>'+
    '<div class="anmsg">'+esc(s.en)+(t?'<span class="antr"'+rtl+'>'+esc(t)+'</span>':'')+'</div>'+
    '<div class="angoRow">'+arrow+'<a class="ango" href="'+esc(s.url)+'">'+esc(s.btn)+' &raquo;</a>'+(gt?'<small style="color:#8a3b00;font-weight:800"'+rtl+'>'+esc(gt)+'</small>':'')+'</div>'+
    '<div class="anhow"><b>&#129517; '+esc(T.HOW.en)+(tr('HOW',lang)?' · <span'+rtl+'>'+esc(tr('HOW',lang))+'</span>':'')+'</b><ol>'+how+'</ol></div>'+
  '</div>';
}
window.GAL_AUTONOTE={EPS:EPS,plan:plan,look:look,html:html,T:T,NEXT_URL:NEXT_URL};
})();

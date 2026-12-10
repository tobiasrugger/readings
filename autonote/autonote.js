/* autonote/autonote.js — T-569 (Dec 9 2026). Personal "what to do next" message for every ELD 101 student,
   worked out LIVE from their own saved Story Checks (reel_tests), so nothing has to run before class.

   Used in two places, so Mr. Toby sees exactly what each student sees:
   - student/testbanner.js draws it inside the red TEST banner on https://tobiasrugger.github.io/readings/student/
   - https://tobiasrugger.github.io/readings/autonote/dashboard.html (pw galileo2026) lists every student's message.

   Order of work (T-570, T-582): for each live episode, WATCH it (reel_views) → practice → test → Turn in. Then the
   oldest unfinished push on the Assignments page → bonus parts 🔓 as an extra challenge. A started practice or test
   counts as watched (nobody is sent backwards).
   plan(rows, extra): extra = {views:[reel_views rows: episode, turned_in, done, maxPos], todo:{title,url}|null|undefined}.
   If extra is missing (not loaded), the watch checks are skipped.
   No grades are shown to students (Toby, Dec 2026: grades sometimes shut students down). Talking and translating
   during tests are NOT mentioned yet (Toby, Dec 9: this round is for learning the setup and having success).

   T-582 (Dec 10, Toby GO): (1) every live Story Check joins the path by itself — EPS is the starting list and
   ready() finds /readings/reel-test/epNN/ folders after it (5, 6, …). (2) When the path runs out, the next step is the
   student's OLDEST unfinished push on their Assignments page (extra.todo, read from the page by testbanner.js).
   (3) Pages that need Mr. Toby (talk/, check-ins) are never assigned here; they appear only when he pushes them.
   The old fixed ending (watch Reel 5 → talk-reel05) is gone: Canfeng was sent to get ready to talk while Story Check 5 sat untouched.
   TO CHANGE THE STARTING EPISODE: edit EPS. Keep it in step with TB_ON['101'].eps in student/testbanner.js. */
(function(){
var EPS=[2,3,4];   /* Dec 9 10:20: Toby chose A (T-571 chat) — Story Check 2 first, then 3, then 4 */
var NEXT_URL='', NEXT_NAME='', NEXT_EP=0;   /* T-582: no fixed ending any more (kept so old callers don't break) */
/* T-582: find live Story Checks after EPS (HEAD /readings/reel-test/epNN/), once per tab per day */
var READY=null;
function ready(){ if(READY)return READY;
  var day=new Date().toISOString().slice(0,10), K='gal_an_eps_v1';
  try{ var c=JSON.parse(sessionStorage.getItem(K)||'null'); if(c&&c.d===day&&c.eps&&c.eps.length){ c.eps.forEach(function(n){ if(EPS.indexOf(n)<0)EPS.push(n); }); return READY=Promise.resolve(EPS); } }catch(e){}
  function probe(n){ if(n>30)return Promise.resolve();
    return fetch('/readings/reel-test/'+ep(n)+'/index.html',{method:'HEAD',cache:'no-store'}).then(function(r){ if(!r.ok)return; if(EPS.indexOf(n)<0)EPS.push(n); return probe(n+1); }).catch(function(){}); }
  READY=probe(Math.max.apply(null,EPS)+1).then(function(){ try{ sessionStorage.setItem(K,JSON.stringify({d:day,eps:EPS})); }catch(e){} return EPS; });
  return READY; }


/* Hand-translated (no translator quota). Priority languages this year; any other language shows English only. */
var T={
 START:{en:'Start here: the Story Reel {n} practice test.',Spanish:'Empieza aquí: el examen de práctica de Story Reel {n}.',Mandarin:'从这里开始：Story Reel {n} 练习考试。',Cantonese:'由呢度開始：Story Reel {n} 練習考試。',Arabic:'ابدأ هنا: الاختبار التدريبي لـ Story Reel {n}.',Vietnamese:'Bắt đầu ở đây: bài kiểm tra thử Story Reel {n}.',Thai:'เริ่มที่นี่: แบบทดสอบฝึก Story Reel {n}',Nepali:'यहाँबाट सुरु गर्नुहोस्: Story Reel {n} को अभ्यास परीक्षा।'},
 NEXTEP:{en:'Story Reel {p} test: done ✓. Next: the Story Reel {n} practice test.',Spanish:'Examen de Story Reel {p}: hecho ✓. Siguiente: el examen de práctica de Story Reel {n}.',Mandarin:'Story Reel {p} 考试：完成 ✓。下一步：Story Reel {n} 练习考试。',Cantonese:'Story Reel {p} 考試：完成 ✓。下一步：Story Reel {n} 練習考試。',Arabic:'اختبار Story Reel {p}: تم ✓. التالي: الاختبار التدريبي لـ Story Reel {n}.',Vietnamese:'Bài kiểm tra Story Reel {p}: xong ✓. Tiếp theo: bài kiểm tra thử Story Reel {n}.',Thai:'แบบทดสอบ Story Reel {p}: เสร็จแล้ว ✓ ต่อไป: แบบทดสอบฝึก Story Reel {n}',Nepali:'Story Reel {p} को परीक्षा: सकियो ✓। अर्को: Story Reel {n} को अभ्यास परीक्षा।'},
 PRAC:{en:'Finish your Story Reel {n} practice test. You did {d} of {t}.',Spanish:'Termina tu examen de práctica de Story Reel {n}. Hiciste {d} de {t}.',Mandarin:'完成你的 Story Reel {n} 练习考试。你做了 {t} 题中的 {d} 题。',Cantonese:'完成你嘅 Story Reel {n} 練習考試。你做咗 {t} 題入面嘅 {d} 題。',Arabic:'أكمل الاختبار التدريبي لـ Story Reel {n}. أنجزت {d} من {t}.',Vietnamese:'Làm xong bài kiểm tra thử Story Reel {n}. Em đã làm {d} trên {t}.',Thai:'ทำแบบทดสอบฝึก Story Reel {n} ให้เสร็จ คุณทำไปแล้ว {d} จาก {t}',Nepali:'Story Reel {n} को अभ्यास परीक्षा सक्नुहोस्। तपाईंले {t} मध्ये {d} गर्नुभयो।'},
 TEST:{en:'Practice done! Now take the Story Reel {n} test.',Spanish:'¡Práctica hecha! Ahora haz el examen de Story Reel {n}.',Mandarin:'练习完成了！现在做 Story Reel {n} 的考试。',Cantonese:'練習做完喇！而家做 Story Reel {n} 嘅考試。',Arabic:'انتهى التدريب! الآن قدّم اختبار Story Reel {n}.',Vietnamese:'Xong bài thử! Bây giờ làm bài kiểm tra Story Reel {n}.',Thai:'ฝึกเสร็จแล้ว! ตอนนี้ทำแบบทดสอบ Story Reel {n}',Nepali:'अभ्यास सकियो! अब Story Reel {n} को परीक्षा दिनुहोस्।'},
 TPART:{en:'Your Story Reel {n} test is not turned in yet. You did {d} of {t}. Finish it, then press Turn in.',Spanish:'Tu examen de Story Reel {n} todavía no está entregado. Hiciste {d} de {t}. Termínalo y luego presiona Turn in.',Mandarin:'你的 Story Reel {n} 考试还没有交。你做了 {t} 题中的 {d} 题。做完以后按 Turn in。',Cantonese:'你嘅 Story Reel {n} 考試仲未交。你做咗 {t} 題入面嘅 {d} 題。做完之後撳 Turn in。',Arabic:'اختبار Story Reel {n} لم يُسلَّم بعد. أنجزت {d} من {t}. أكمله ثم اضغط Turn in.',Vietnamese:'Bài kiểm tra Story Reel {n} chưa nộp. Em đã làm {d} trên {t}. Làm xong rồi bấm Turn in.',Thai:'แบบทดสอบ Story Reel {n} ยังไม่ได้ส่ง คุณทำไปแล้ว {d} จาก {t} ทำให้เสร็จแล้วกด Turn in',Nepali:'Story Reel {n} को परीक्षा अझै बुझाइएको छैन। तपाईंले {t} मध्ये {d} गर्नुभयो। सकेर Turn in थिच्नुहोस्।'},
 TURNIN:{en:'You answered every question on the Story Reel {n} test! Now press Turn in.',Spanish:'¡Contestaste todas las preguntas del examen de Story Reel {n}! Ahora presiona Turn in.',Mandarin:'你回答了 Story Reel {n} 考试的所有问题！现在按 Turn in。',Cantonese:'你答晒 Story Reel {n} 考試所有問題！而家撳 Turn in。',Arabic:'أجبت عن كل أسئلة اختبار Story Reel {n}! الآن اضغط Turn in.',Vietnamese:'Em đã trả lời hết các câu hỏi của bài kiểm tra Story Reel {n}! Bây giờ bấm Turn in.',Thai:'คุณตอบครบทุกข้อในแบบทดสอบ Story Reel {n} แล้ว! ตอนนี้กด Turn in',Nepali:'तपाईंले Story Reel {n} परीक्षाका सबै प्रश्नको उत्तर दिनुभयो! अब Turn in थिच्नुहोस्।'},
 WATCH:{en:'Before the practice test, watch Story Reel {n}.',Spanish:'Antes del examen de práctica, mira Story Reel {n}.',Mandarin:'做练习考试之前，先看 Story Reel {n}。',Cantonese:'做練習考試之前，先睇 Story Reel {n}。',Arabic:'قبل الاختبار التدريبي، شاهد Story Reel {n}.',Vietnamese:'Trước bài kiểm tra thử, hãy xem Story Reel {n}.',Thai:'ก่อนทำแบบทดสอบฝึก ดู Story Reel {n} ก่อน',Nepali:'अभ्यास परीक्षा अघि Story Reel {n} हेर्नुहोस्।'},
 WATCHP:{en:'Finish watching Story Reel {n}. Then do the practice test.',Spanish:'Termina de ver Story Reel {n}. Luego haz el examen de práctica.',Mandarin:'看完 Story Reel {n}。然后做练习考试。',Cantonese:'睇完 Story Reel {n}。然後做練習考試。',Arabic:'أكمل مشاهدة Story Reel {n}. ثم قدّم الاختبار التدريبي.',Vietnamese:'Xem hết Story Reel {n}. Sau đó làm bài kiểm tra thử.',Thai:'ดู Story Reel {n} ให้จบ แล้วทำแบบทดสอบฝึก',Nepali:'Story Reel {n} हेरेर सक्नुहोस्। त्यसपछि अभ्यास परीक्षा गर्नुहोस्।'},
 NEXTW:{en:'Story Reel {p} test: done ✓. Next: watch Story Reel {n}.',Spanish:'Examen de Story Reel {p}: hecho ✓. Siguiente: mira Story Reel {n}.',Mandarin:'Story Reel {p} 考试：完成 ✓。下一步：看 Story Reel {n}。',Cantonese:'Story Reel {p} 考試：完成 ✓。下一步：睇 Story Reel {n}。',Arabic:'اختبار Story Reel {p}: تم ✓. التالي: شاهد Story Reel {n}.',Vietnamese:'Bài kiểm tra Story Reel {p}: xong ✓. Tiếp theo: xem Story Reel {n}.',Thai:'แบบทดสอบ Story Reel {p}: เสร็จแล้ว ✓ ต่อไป: ดู Story Reel {n}',Nepali:'Story Reel {p} को परीक्षा: सकियो ✓। अर्को: Story Reel {n} हेर्नुहोस्।'},
 ALL:{en:'You finished all the tests! Great work. Next: watch Story Reel 5.',Spanish:'¡Terminaste todos los exámenes! Buen trabajo. Siguiente: mira Story Reel 5.',Mandarin:'所有考试你都做完了！做得好。下一步：看 Story Reel 5。',Cantonese:'所有考試你都做完喇！做得好。下一步：睇 Story Reel 5。',Arabic:'أنهيت كل الاختبارات! عمل رائع. التالي: شاهد Story Reel 5.',Vietnamese:'Em đã làm xong tất cả bài kiểm tra! Giỏi lắm. Tiếp theo: xem Story Reel 5.',Thai:'คุณทำแบบทดสอบเสร็จครบทุกชุดแล้ว! เก่งมาก ต่อไป: ดู Story Reel 5',Nepali:'तपाईंले सबै परीक्षा सक्नुभयो! राम्रो काम। अर्को: Story Reel 5 हेर्नुहोस्।'},
 WATCH5P:{en:'All tests done ✓. Finish watching Story Reel 5.',Spanish:'Todos los exámenes: hechos ✓. Termina de ver Story Reel 5.',Mandarin:'所有考试完成 ✓。看完 Story Reel 5。',Cantonese:'所有考試完成 ✓。睇完 Story Reel 5。',Arabic:'كل الاختبارات: تم ✓. أكمل مشاهدة Story Reel 5.',Vietnamese:'Tất cả bài kiểm tra: xong ✓. Xem hết Story Reel 5.',Thai:'แบบทดสอบทุกชุด: เสร็จแล้ว ✓ ดู Story Reel 5 ให้จบ',Nepali:'सबै परीक्षा सकियो ✓। Story Reel 5 हेरेर सक्नुहोस्।'},
 TALK:{en:'You watched Story Reel 5! Next: get ready to talk about it.',Spanish:'¡Viste Story Reel 5! Siguiente: prepárate para hablar de ella.',Mandarin:'你看完了 Story Reel 5！下一步：准备谈谈它。',Cantonese:'你睇完 Story Reel 5 喇！下一步：準備講吓佢。',Arabic:'شاهدت Story Reel 5! التالي: استعد للتحدث عنها.',Vietnamese:'Em đã xem Story Reel 5! Tiếp theo: chuẩn bị nói về nó.',Thai:'คุณดู Story Reel 5 แล้ว! ต่อไป: เตรียมพูดเรื่องนี้',Nepali:'तपाईंले Story Reel 5 हेर्नुभयो! अर्को: यसबारे बोल्न तयार हुनुहोस्।'},
 TALKP:{en:'Finish getting ready to talk about Story Reel 5.',Spanish:'Termina de prepararte para hablar de Story Reel 5.',Mandarin:'把谈 Story Reel 5 的准备做完。',Cantonese:'將講 Story Reel 5 嘅準備做完。',Arabic:'أكمل الاستعداد للتحدث عن Story Reel 5.',Vietnamese:'Chuẩn bị xong để nói về Story Reel 5.',Thai:'เตรียมพูดเรื่อง Story Reel 5 ให้เสร็จ',Nepali:'Story Reel 5 बारे बोल्ने तयारी सक्नुहोस्।'},
 BONUS:{en:'Great work today! Extra challenge: the bonus parts 🔓 on the Story Reel {n} test.',Spanish:'¡Buen trabajo hoy! Reto extra: las partes extra 🔓 del examen de Story Reel {n}.',Mandarin:'今天做得好！额外挑战：Story Reel {n} 考试的附加部分 🔓。',Cantonese:'今日做得好！額外挑戰：Story Reel {n} 考試嘅額外部分 🔓。',Arabic:'عمل رائع اليوم! تحدٍّ إضافي: الأجزاء الإضافية 🔓 في اختبار Story Reel {n}.',Vietnamese:'Hôm nay em làm tốt lắm! Thử thách thêm: phần thêm 🔓 của bài kiểm tra Story Reel {n}.',Thai:'วันนี้ทำได้ดีมาก! ความท้าทายพิเศษ: ส่วนพิเศษ 🔓 ในแบบทดสอบ Story Reel {n}',Nepali:'आज राम्रो काम! थप चुनौती: Story Reel {n} परीक्षाका थप भागहरू 🔓।'},
 ALLX:{en:'You finished everything in this box! Amazing work.',Spanish:'¡Terminaste todo en este cuadro! Trabajo increíble.',Mandarin:'这个框里的东西你全做完了！太棒了。',Cantonese:'呢個框入面嘅嘢你全部做完喇！好犀利。',Arabic:'أنهيت كل شيء في هذا المربع! عمل رائع جداً.',Vietnamese:'Em đã làm xong mọi thứ trong ô này! Tuyệt vời.',Thai:'คุณทำทุกอย่างในกล่องนี้เสร็จแล้ว! ยอดเยี่ยมมาก',Nepali:'तपाईंले यो बाकसका सबै काम सक्नुभयो! अद्भुत काम।'},
 HOW:{en:'How a test works',Spanish:'Cómo funciona un examen',Mandarin:'考试怎么做',Cantonese:'考試點樣做',Arabic:'كيف يعمل الاختبار',Vietnamese:'Bài kiểm tra làm thế nào',Thai:'แบบทดสอบทำอย่างไร',Nepali:'परीक्षा कसरी गर्ने'},
 H1:{en:'Practice test first. It gives hints, so you learn.',Spanish:'Primero el examen de práctica. Te da pistas para aprender.',Mandarin:'先做练习考试。它有提示，帮你学习。',Cantonese:'先做練習考試。佢有提示，幫你學。',Arabic:'أولاً الاختبار التدريبي. فيه تلميحات لتتعلم.',Vietnamese:'Làm bài kiểm tra thử trước. Có gợi ý để em học.',Thai:'ทำแบบทดสอบฝึกก่อน มีคำใบ้ช่วยให้เรียนรู้',Nepali:'पहिले अभ्यास परीक्षा। यसले सङ्केत दिन्छ, ताकि तपाईं सिक्नुहुन्छ।'},
 H2:{en:'Then the test. No hints. Answer every question.',Spanish:'Luego el examen. Sin pistas. Contesta todas las preguntas.',Mandarin:'然后做考试。没有提示。回答每一个问题。',Cantonese:'然後做考試。冇提示。答晒每一條問題。',Arabic:'ثم الاختبار. بدون تلميحات. أجب عن كل سؤال.',Vietnamese:'Sau đó làm bài kiểm tra. Không có gợi ý. Trả lời mọi câu hỏi.',Thai:'แล้วทำแบบทดสอบ ไม่มีคำใบ้ ตอบทุกข้อ',Nepali:'त्यसपछि परीक्षा। सङ्केत छैन। हरेक प्रश्नको उत्तर दिनुहोस्।'},
 H3:{en:'At the end, press Turn in.',Spanish:'Al final, presiona Turn in.',Mandarin:'最后按 Turn in。',Cantonese:'最後撳 Turn in。',Arabic:'في النهاية، اضغط Turn in.',Vietnamese:'Cuối cùng, bấm Turn in.',Thai:'ตอนจบ กด Turn in',Nepali:'अन्त्यमा Turn in थिच्नुहोस्।'},
 H4:{en:'After Turn in, the bonus parts open 🔓.',Spanish:'Después de entregar, se abren las partes extra 🔓.',Mandarin:'交了以后，附加部分会打开 🔓。',Cantonese:'交咗之後，額外部分會打開 🔓。',Arabic:'بعد التسليم، تُفتح الأجزاء الإضافية 🔓.',Vietnamese:'Sau khi nộp, phần thêm sẽ mở 🔓.',Thai:'หลังส่งแล้ว ส่วนพิเศษจะเปิด 🔓',Nepali:'Turn in पछि थप भागहरू खुल्छन् 🔓।'},
 PUSHN:{en:'All tests done ✓. Next: {x}.',Spanish:'Todos los exámenes: hechos ✓. Siguiente: {x}.',Mandarin:'所有考试完成 ✓。下一步：{x}。',Cantonese:'所有考試完成 ✓。下一步：{x}。',Arabic:'كل الاختبارات: تم ✓. التالي: {x}.',Vietnamese:'Tất cả bài kiểm tra: xong ✓. Tiếp theo: {x}.',Thai:'แบบทดสอบทุกชุด: เสร็จแล้ว ✓ ต่อไป: {x}',Nepali:'सबै परीक्षा सकियो ✓। अर्को: {x}।'},
 PUSHG:{en:'All tests done ✓. Next: the first unfinished work in your list below.',Spanish:'Todos los exámenes: hechos ✓. Siguiente: el primer trabajo sin terminar en tu lista de abajo.',Mandarin:'所有考试完成 ✓。下一步：下面清单里第一个还没做完的作业。',Cantonese:'所有考試完成 ✓。下一步：下面清單入面第一個未做完嘅功課。',Arabic:'كل الاختبارات: تم ✓. التالي: أول عمل غير مكتمل في قائمتك بالأسفل.',Vietnamese:'Tất cả bài kiểm tra: xong ✓. Tiếp theo: bài đầu tiên chưa làm xong trong danh sách bên dưới.',Thai:'แบบทดสอบทุกชุด: เสร็จแล้ว ✓ ต่อไป: งานแรกที่ยังไม่เสร็จในรายการด้านล่าง',Nepali:'सबै परीक्षा सकियो ✓। अर्को: तलको सूचीमा पहिलो नसकिएको काम।'},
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

/* reel_views row → none | part | done. T-572: same idea of "watched" as the player itself (rtWatched + watchCheck):
   reached the end (work.done), turned in, said "Yes, I finished watching" (work.watchAsk.ans), got to the last scene
   (maxPos >= watchAsk.of), or solved every story question (the story only moves on after a right answer). */
function seen(views,n){
  var e=ep(n), best='none';
  (views||[]).forEach(function(v){ if(!v||v.episode!==e)return;
    var ask=v.ask||{}, sc=v.scores||{}, mp=+v.maxPos||0;
    var full=v.turned_in||v.done===true||v.done==='true'||ask.ans==='yes'||(+ask.of>0&&mp>=+ask.of)||(+sc.checks_total>0&&+sc.checks_solved>=+sc.checks_total);
    if(full) best='done'; else if(best!=='done'&&mp>0) best='part'; });
  return best;
}
function talked(talk){
  var best='none';
  (talk||[]).forEach(function(r){ var m=+r.max_score||0, sc=+r.score||0;
    if(m&&sc/m>=0.9) best='done'; else if(best!=='done') best='part'; });
  return best;
}
/* rows = this student's reel_tests rows (any test_key); extra = {views, talk} (optional). */
function plan(rows,extra){
  var by={}; (rows||[]).forEach(function(r){ if(r&&r.test_key){ var o=by[r.test_key]; if(!o||String(r.updated_at||'')>String(o.updated_at||''))by[r.test_key]=r; } });
  var know=!!extra, views=extra&&extra.views, talk=extra&&extra.talk;
  var eps=EPS.map(function(n){ return {n:n,e:ep(n),prac:look(by[ep(n)+'-practice']),test:look(by[ep(n)+'-test']),watch:know?seen(views,n):'done'}; }).map(function(x){ if(x.watch!=='done'&&(x.prac.d>0||x.test.d>0||x.prac.state==='turned'||x.test.state==='turned'))x.watch='done'; return x; });
  var step=null, prev=null;
  for(var i=0;i<eps.length;i++){
    var x=eps[i], url='/readings/reel-test/'+x.e+'/', turl=url+'?mode=test', wurl='/readings/reel-v2/'+x.e+'/';
    if(x.test.state==='turned'){ prev=x; continue; }
    if(x.test.state==='full'){ step={k:'TURNIN',n:x.n,url:turl,btn:'Story Reel '+x.n+' test: Turn in'}; break; }
    if(x.test.state==='part'){ step={k:'TPART',n:x.n,d:x.test.d,t:x.test.t,url:turl,btn:'Story Reel '+x.n+' test'}; break; }
    var pdone=x.prac.state==='turned'||x.prac.state==='full';
    if(pdone){ step={k:'TEST',n:x.n,url:turl,btn:'Story Reel '+x.n+' test'}; break; }
    if(x.prac.state==='part'){ step={k:'PRAC',n:x.n,d:x.prac.d,t:x.prac.t,url:url,btn:'Story Reel '+x.n+' practice test'}; break; }
    /* nothing done on this episode's checks yet: watch it first */
    if(x.watch==='part'){ step={k:'WATCHP',n:x.n,url:wurl,btn:'Watch Story Reel '+x.n}; break; }
    if(x.watch==='none'){ step={k:prev?'NEXTW':'WATCH',n:x.n,p:prev?prev.n:'',url:wurl,btn:'Watch Story Reel '+x.n}; break; }
    step={k:prev?'NEXTEP':'START',n:x.n,p:prev?prev.n:'',url:url,btn:'Story Reel '+x.n+' practice test'}; break;
  }
  /* T-582: path finished → the oldest unfinished push (extra.todo: {title,url} found, null = none left, undefined = not read) */
  var todo=extra?extra.todo:undefined;
  if(!step&&todo) step={k:'PUSHN',x:todo.title,url:todo.url,btn:todo.title};
  if(!step&&todo===undefined) step={k:'PUSHG',url:'',btn:''};
  if(!step){
    var bonus=eps.filter(function(x){ return x.test.ext<6; })[0];
    step=bonus?{k:'BONUS',n:bonus.n,url:'/readings/reel-test/'+bonus.e+'/?mode=test',btn:'Story Reel '+bonus.n+' test: bonus parts 🔓'}:{k:'ALLX',url:'',btn:''};
  }
  /* T-570: which blue link in the banner matches the green button (it gets the purple highlight) */
  var SL={WATCH:'watch',WATCHP:'watch',NEXTW:'watch',START:'prac',NEXTEP:'prac',PRAC:'prac',TEST:'test',TPART:'test',TURNIN:'test',BONUS:'test'};
  if(SL[step.k]&&step.n) step.slot={n:step.n,kind:SL[step.k]};
  step.en=fill(T[step.k].en,step);
  return {eps:eps,step:step,allDone:step.k==='ALLX'};
}

/* T-586 (Dec 10, Toby): an unlocked Story Check goes on THAT student's Assignments list (and so into their grade), not
   the whole period's. Same row the Teacher's Desk writes for one student: class_assignments area 'site', period 'extra',
   email, kind 'extra'. Unlocked = the student has reached that episode on the path (or started its checks). Only episodes
   NEVER pushed to their period (or 'all'), even a cleared push, and not yet finished (test turned in) are pinned; practice and test are pinned as two assignments (T-520).
   Never called from teacher view of a student page. Nothing is ever removed here. */
var SB_URL='https://lhmwtfyceilgndpygivj.supabase.co', SB_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxobXd0ZnljZWlsZ25kcHlnaXZqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxMzk5MDIsImV4cCI6MjA5MTcxNTkwMn0.0uIXyctHMfTN4doWYn2JJ260swD5b-t0T-oDMSIPtBU';
function unlocked(p){
  var s=p&&p.step||{}, past=!s.n&&!!p, out=[];
  (p&&p.eps||[]).forEach(function(x){
    var on=past||x.prac.state!=='none'||x.test.state!=='none'||(s.n&&x.n<=s.n);
    if(on&&x.test.state!=='turned') out.push(x.n); });   /* finished ones never need a new row */
  return out;
}
function epKey(href){ var h=String(href||''), m=/\/readings\/reel-test\/(ep\d+)(?:-(practice|test))?\/?(?:index\.html)?(\?[^#]*)?/.exec(h);
  if(!m) return ''; return m[1]+'-'+(m[2]||(/[?&]mode=test\b/.test(m[3]||'')?'test':'practice')); }
var PINNED={};
function hdr(x){ var h={apikey:SB_KEY,Authorization:'Bearer '+SB_KEY}; for(var k in (x||{}))h[k]=x[k]; return h; }
/* email = the student's sign-in email; period = '1'..'7'; eps = episode numbers to pin. Resolves to the number added. */
function pin(email,period,eps){
  var lp=String(email||'').toLowerCase().split('@')[0]; if(!lp||!eps||!eps.length) return Promise.resolve(0);
  var want=[]; eps.forEach(function(n){ var e=ep(n);
    want.push({k:e+'-practice',href:'/readings/reel-test/'+e+'/',title:'TEST PRACTICE: Story Check '+n});
    want.push({k:e+'-test',href:'/readings/reel-test/'+e+'/?mode=test',title:'TEST: Story Check '+n}); });
  want=want.filter(function(w){ return !PINNED[lp+'|'+w.k]; });
  if(!want.length) return Promise.resolve(0);
  var now=encodeURIComponent(new Date().toISOString()), live='&or=(expires_at.is.null,expires_at.gt.'+now+')';
  var both=encodeURIComponent(lp+'@s.sfusd.edu')+','+encodeURIComponent(lp+'@sfusd.edu');
  var per=String(period||'').replace(/[^0-9]/g,'');
  return Promise.all([
    fetch(SB_URL+'/rest/v1/class_assignments?area=eq.site&period=in.(all'+(per?','+per:'')+')&select=href',{headers:hdr()})   /* ever pushed to the period (even cleared) = Toby's call, never re-added */.then(function(r){ return r.ok?r.json():null; }),
    fetch(SB_URL+'/rest/v1/class_assignments?area=eq.site&period=eq.extra&email=in.('+both+')'+live+'&select=href',{headers:hdr()}).then(function(r){ return r.ok?r.json():null; })
  ]).then(function(rs){
    if(rs[0]===null||rs[1]===null) return 0;   /* can't see what's there: add nothing */
    var have={}; rs[0].concat(rs[1]).forEach(function(r){ var k=epKey(r.href); if(k)have[k]=1; });
    var add=want.filter(function(w){ if(have[w.k]){ PINNED[lp+'|'+w.k]=1; return false; } return true; });
    if(!add.length) return 0;
    return fetch(SB_URL+'/rest/v1/class_assignments',{method:'POST',headers:hdr({'Content-Type':'application/json',Prefer:'return=minimal'}),
      body:JSON.stringify(add.map(function(w){ return {area:'site',period:'extra',email:lp+'@sfusd.edu',kind:'extra',href:w.href,title:w.title,
        note:'Unlocked: you finished the Story Check before this one.',expires_at:null}; }))})
      .then(function(r){ if(!r.ok) return 0; add.forEach(function(w){ PINNED[lp+'|'+w.k]=1; }); return add.length; });
  }).catch(function(){ return 0; });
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
function html(rows,lang,name,extra){
  var p=plan(rows,extra), s=p.step, rtl=RTL.test(lang||'')?' dir="rtl"':'';
  var t=tr(s.k,lang,s), first=String(name||'').trim().split(/\s+/)[0];
  var how=['H1','H2','H3','H4'].map(function(k){ var x=tr(k,lang); return '<li>'+esc(T[k].en)+(x?'<small'+rtl+'>'+esc(x)+'</small>':'')+'</li>'; }).join('');
  var arrow='<svg class="anarrow" viewBox="0 0 40 26" aria-hidden="true"><path d="M2 13 H28" stroke="#1f7a4d" stroke-width="5" stroke-linecap="round"/><path d="M22 4 L36 13 L22 22" fill="none" stroke="#1f7a4d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var gt=tr('GO',lang);
  return '<style>'+CSS+'</style><div id="galAN" role="status">'+
    '<div class="anh">&#128236; '+(first?'For you, '+esc(first)+':':'For you:')+'</div>'+
    '<div class="anmsg">'+esc(s.en)+(t?'<span class="antr"'+rtl+'>'+esc(t)+'</span>':'')+'</div>'+
    (s.url?'<div class="angoRow">'+arrow+'<a class="ango" href="'+esc(s.url)+'">'+esc(s.btn)+' &raquo;</a>'+(gt?'<small style="color:#8a3b00;font-weight:800"'+rtl+'>'+esc(gt)+'</small>':'')+'</div>':'')+
    (s.k==='ALLX'?'':'<div class="anhow"><b>&#129517; '+esc(T.HOW.en)+(tr('HOW',lang)?' · <span'+rtl+'>'+esc(tr('HOW',lang))+'</span>':'')+'</b><ol>'+how+'</ol></div>')+
  '</div>';
}
window.GAL_AUTONOTE={EPS:EPS,ready:ready,unlocked:unlocked,pin:pin,NEXT_EP:NEXT_EP,seen:seen,talked:talked,plan:plan,look:look,html:html,T:T,NEXT_URL:NEXT_URL};
})();

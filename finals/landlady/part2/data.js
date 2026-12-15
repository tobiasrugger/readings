/* finals/landlady/part2/data.js — T-603 Part 2 (extra credit): Thank You, Ma'am by Langston Hughes + compare with The Landlady.
   The story text is NOT stored here: it loads from song_lyrics slug 'tyma-story' (47 short paragraphs), joined here into longer
   reading paragraphs numbered ¶1, ¶2 … for the test. Find-it answers are key phrases found at load time;
   if a key isn't found, any sentence earns the "found it" point (the explanation still counts). Never renumber items. */
window.FINALTYMA = {
 id:'tyma', title:'Thank You, Ma’am', author:'Langston Hughes',
 sections:[{h:'Story Part 1 · The purse',from:1},{h:'Story Part 2 · Inside her room',from:23},{h:'Story Part 3 · Dinner and the door',from:39}],
 mem:[
  {q:'Story Part 1: What happens when Roger grabs the purse?', o:['The strap breaks and he falls down.','He runs away fast with the purse.','The woman gives him the purse.','A police officer catches him.']},
  {q:'Story Part 1: How does Mrs. Jones act at first?', o:['tough and in control','afraid of Roger','happy to see him','sad and tired']},
  {q:'Story Part 2: What did Roger want the money for?', o:['blue suede shoes','food for his family','a bus ticket','school books']},
  {q:'Story Part 2: Mrs. Jones leaves the door open and her purse nearby. Why?', o:['She gives Roger the choice to stay or run.','She forgot to close the door.','She wants him to steal the purse.','She is going to sleep.']},
  {q:'Story Part 3: What do they eat together?', o:['lima beans, ham and cake','rice and fish','pizza and soda','soup and bread']},
  {q:'Story Part 3: What does Mrs. Jones give Roger at the end?', o:['ten dollars','new shoes','a job in the beauty shop','a warm coat']},
  {q:'Langston Hughes is the author of the story. Why is it called “Thank You, Ma’am”?', o:['Roger can only say those words at the end, but they mean a lot.','Roger says it every time she talks.','It is the name of the beauty shop.','Mrs. Jones says it to the police.']}
 ],
 find:[
  {q:'What does Mrs. Jones tell Roger to do first in her home?', keys:['wash your face'], st:'She tells him to …'},
  {q:'Why did Roger try to steal the purse?', keys:['blue suede shoes'], st:'He wanted …'},
  {q:'What does Mrs. Jones say about when she was young?', keys:['I were young once','I have done things'], st:'She says that she …'},
  {q:'How do we know Roger never saw Mrs. Jones again?', keys:['never saw her again'], st:'The last paragraph says …'}
 ],
 order:['Roger tries to take the purse, and the strap breaks.','Mrs. Jones drags Roger to her home.','Roger washes his face at the sink.','They eat dinner together.','Mrs. Jones gives Roger ten dollars.'],
 cmp:{title:'Two stories, two homes', cols:['The Landlady','Thank You, Ma’am'],
  rows:[{n:'The young man',a:['Billy, seventeen','Roger, a teenager']},
        {n:'Why he goes to her house',a:['He needs a cheap room.','She catches him after he tries to steal her purse.']},
        {n:'How the woman seems at first',a:['kind and gentle','tough and angry']},
        {n:'What she really is',a:['dangerous','kind and generous']},
        {n:'What she gives him',a:['tea that tastes of bitter almonds','dinner and ten dollars']},
        {n:'How it ends for him',a:['He never leaves the house.','He leaves and never sees her again.']}],
  pre:[[0,0],[0,1]], me:false,
  frame:'In both stories, a woman ____. But in The Landlady ____, and in Thank You, Ma’am ____.'},
 write:[
  {t:'Two women, two homes', p:'Compare the landlady and Mrs. Jones. How are they alike? How are they different? Write a paragraph (5–7 sentences) with one example from each story (use ¶ numbers).', st:'Both women … However, the landlady … while Mrs. Jones … For example, in The Landlady ¶__, … In Thank You, Ma’am ¶__, …'},
  {t:'Looks can fool you', p:'Both stories show that people are not always what they seem. Explain this idea with one example from each story (use ¶ numbers). Write 5–7 sentences.', st:'In both stories, people are not what they seem. At first, … In reality, … In Thank You, Ma’am, … This teaches us …'}
 ],
 wpts:6, wmin:60, whalf:25
};
(function(){
  var SU='https://lhmwtfyceilgndpygivj.supabase.co', K='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxobXd0ZnljZWlsZ25kcHlnaXZqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxMzk5MDIsImV4cCI6MjA5MTcxNTkwMn0.0uIXyctHMfTN4doWYn2JJ260swD5b-t0T-oDMSIPtBU';
  var waiting=[]; window.whenReady=function(fn){ if(window.FINALS_READY) fn(); else waiting.push(fn); };
  function clean(t){ return String(t||'').replace(/\s+/g,' ').trim(); }
  function split(t){ var out=[]; clean(t).split(/(?<=[.!?…][”"’]?)\s+(?=[“"‘A-Z(])/).forEach(function(s){ if(s.trim()) out.push(s.trim()); }); return out; }
  function build(lines){
    var F=window.FINALTYMA, all=(lines||[]).map(clean).filter(Boolean), paras=[], pn=[], sec={};
    /* Join the story's short dialogue paragraphs into longer reading paragraphs (about 90+ words each, never across a
       story part), numbered ¶1, ¶2 … straight through, like the Story Reel finals. */
    var cur=null, words=0, cb=null, brk=[];
    function close(){ if(cur&&cur.length){ paras.push(cur); brk.push(cb); pn.push(paras.length); } cur=null; cb=null; words=0; }
    all.forEach(function(t,i){ var n=i+1, h='';
      F.sections.forEach(function(s){ if(s.from===n) h=s.h; });
      if(h){ close(); sec[paras.length]=h; }
      if(!cur){ cur=[]; cb=[]; } else cb.push(cur.length);
      cur.push.apply(cur,split(t)); words+=t.split(' ').length;
      if(words>=90) close();
    });
    close();
    /* a tiny last paragraph in a part joins the one before it */
    for(var q=paras.length-1;q>0;q--){ if(sec[q]===undefined && paras[q].join(' ').split(' ').length<35 && (q+1>=paras.length || sec[q+1]!==undefined)){ var off=paras[q-1].length; brk[q-1]=brk[q-1].concat([off],brk[q].map(function(x){return x+off;})); brk.splice(q,1); paras[q-1]=paras[q-1].concat(paras[q]); paras.splice(q,1); pn.pop(); var ns={}; Object.keys(sec).forEach(function(k){ k=+k; ns[k>q?k-1:k]=sec[k]; }); sec=ns; } }
    function at(keys){ var out=[]; paras.forEach(function(p,pi){ p.forEach(function(l,li){ if(keys.some(function(k){ return l.toLowerCase().indexOf(k.toLowerCase())>=0; })) out.push([pi,li]); }); }); return out; }
    window.FINALS={}; window.FINALS.tyma={ep:'tyma', num:'', title:F.title, label:'Thank You, Ma’am', author:F.author, paras:paras, pn:pn, sec:sec, brk:brk,
      mem:F.mem.map(function(m){ return {q:m.q,o:m.o,a:0}; }),
      find:F.find.map(function(f){ var a=at(f.keys); return {q:f.q,at:a[0]||[0,0],ok:a,any:!a.length,st:f.st}; }),
      order:F.order, cmp:(function(C){ C.opts=C.cols.map(function(_,ci){ return C.rows.map(function(r){return r.a[ci];}).slice().sort(); }); return C; })(F.cmp), write:F.write, wpts:F.wpts, wmin:F.wmin, whalf:F.whalf};
    window.FINALS_READY=!!paras.length; window.FINALS_ERR=paras.length?'':'The story text is empty.';
    waiting.splice(0).forEach(function(fn){ try{fn();}catch(e){} });
  }
  window.FINALS={};
  fetch(SU+'/rest/v1/song_lyrics?select=lines&slug=eq.tyma-story',{headers:{apikey:K,Authorization:'Bearer '+K}})
   .then(function(r){ return r.json(); }).then(function(j){ build(j&&j[0]&&j[0].lines); })
   .catch(function(e){ window.FINALS_ERR='Could not load the story ('+e.message+').'; build([]); });
})();

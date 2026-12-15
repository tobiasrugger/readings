/* finals/landlady/data.js — T-603 ELD 103 final (Version 2 style) on The Landlady by Roald Dahl.
   The paragraph TEXT is not stored here: the page loads it from /readings/landlady/table/story.js (¶1–¶52, the
   same numbers as the Table Reader and handout), so students see the story exactly as they read it.
   Find-it answers are short key phrases; the page finds the sentence that holds them. Never renumber items. */
window.FINAL103 = {
 id:'landlady', title:'The Landlady', author:'Roald Dahl',
 sections:[
  {h:'A · Arriving in Bath', ps:[5,7,9,10,13]},
  {h:'B · Meeting the landlady', ps:[15,17,19,22,27]},
  {h:'C · The guest book and the tea', ps:[28,32,41,46,48,52]}
 ],
 mem:[
  {q:'¶5: “He walked briskly down the street.” What does briskly mean?', o:['quickly, like a busy person','slowly and sadly','quietly, on his toes','in a lost, confused way']},
  {q:'¶13: “…held in the most peculiar manner.” What does peculiar mean?', o:['strange, not what you expect','happy and friendly','normal and boring','loud and angry']},
  {q:'¶15: “The compulsion to follow after her…” What is a compulsion?', o:['a strong pull you can’t control','a small fear','a polite question','a long walk']},
  {q:'¶46: “…perfectly preserved.” What does preserved mean?', o:['kept from rotting','broken into pieces','painted a new color','sleeping deeply']},
  {q:'¶13: “Each word was like a large black eye staring at him.” What is this?', o:['a simile','a fact from a newspaper','a question','a list of numbers']},
  {q:'¶46: “He put out a hand and ____ it gently.” Choose the past tense.', o:['touched','touch','touches','touching']}
 ],
 find:[
  {q:'What makes the room look warm and cozy from the street?', keys:['bright fire burning','vase of yellow chrysanthemums','plump armchairs'], st:'The room looks cozy because …'},
  {q:'What strange thing pulls Billy to the front door?', keys:['like a large black eye'], st:'Billy goes to the door because the sign …'},
  {q:'Why does Billy think the landlady is harmless?', keys:['kind and generous soul'], st:'He thinks she is harmless because …'},
  {q:'What does the landlady say that tells us the other guests never left?', keys:['he never left'], st:'This tells us the guests …'},
  {q:'What does Billy find out about the dog, Basil?', keys:['hard and cold','perfectly preserved','silent and motionless'], st:'Billy finds out that Basil …'}
 ],
 order:['Billy arrives in Bath on the train.','Billy sees the BED AND BREAKFAST sign and rings the bell.','Billy signs the guest book and sees only two other names.','Billy touches Basil and finds out the dog is stuffed.','Billy says the tea tastes of bitter almonds.'],
 cmp:{title:'Cozy or creepy?', cols:['Cozy or creepy?','Paragraph'],
  rows:[{n:'a bright fire in the hearth',a:['cozy','¶9']},{n:'a big sofa and plump armchairs',a:['cozy','¶10']},{n:'a parrot in a cage',a:['creepy','¶10']},{n:'a warm, welcoming smile',a:['cozy','¶15']},
        {n:'no hats or coats in the hall',a:['creepy','¶19']},{n:'only two other names in the guest book',a:['creepy','¶28']},{n:'the guests are “still here” on the third floor',a:['creepy','¶41']},{n:'the tea tastes of bitter almonds',a:['creepy','¶48']}],
  opts:[['cozy','creepy'],['¶9','¶10','¶15','¶19','¶28','¶41','¶48']], pre:[[0,0],[0,1]], me:false, open:[0],
  frame:'At first, the house seems ____ because ____. But later, it seems ____ because ____.'},
 write:[
  {t:'Was it Billy’s fault?', p:'Was Billy’s death his own fault, or was it all the landlady’s fault? Write a paragraph (5–7 sentences). Give your claim, two pieces of evidence with paragraph numbers (¶), and explain them.', st:'I think … In paragraph ¶__, … This shows that … Also, in ¶__, … Some people might say … but …'},
  {t:'How does Roald Dahl build suspense?', p:'Roald Dahl is the author of the story. How does he make readers feel that something is wrong? Write a paragraph (5–7 sentences) with two clues and their paragraph numbers (¶).', st:'Roald Dahl builds suspense by … For example, in ¶__, … This makes the reader feel … Another clue is …'}
 ],
 wpts:6, wmin:60, whalf:25
};
/* Build window.FINALS (the shape the final engine uses) from the story file + the questions above. */
(function(){
  var F=window.FINAL103, S=window.LL_STORY||[], by={};
  S.forEach(function(p){ (p.paras||[]).forEach(function(x){ by[x.n]=x.t; }); });
  function clean(t){ return String(t||'').replace(/[☀✦]/g,'').replace(/\s+/g,' ').trim(); }
  function split(t){ var out=[]; clean(t).split(' / ').forEach(function(seg){ seg.split(/(?<=[.!?…][”"’]?)\s+(?=[“"‘A-Z(])/).forEach(function(s){ if(s.trim()) out.push(s.trim()); }); }); return out; }
  var paras=[], pn=[], sec={};
  F.sections.forEach(function(s){ s.ps.forEach(function(n,i){ if(i===0) sec[paras.length]=s.h; paras.push(split(by[n])); pn.push(n); }); });
  function at(keys){ var out=[]; paras.forEach(function(p,pi){ p.forEach(function(l,li){ if(keys.some(function(k){ return l.indexOf(k)>=0; })) out.push([pi,li]); }); }); return out; }
  window.FINALS={}; window.FINALS[F.id]={ep:F.id, num:'', title:F.title, label:'The Landlady', author:F.author, paras:paras, pn:pn, sec:sec,
    mem:F.mem.map(function(m){ return {q:m.q,o:m.o,a:0}; }),
    find:F.find.map(function(f){ var a=at(f.keys); return {q:f.q,at:a[0]||[0,0],ok:a,st:f.st}; }),
    order:F.order, cmp:F.cmp, write:F.write, wpts:F.wpts, wmin:F.wmin, whalf:F.whalf};
})();

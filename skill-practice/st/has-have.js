/* skill-practice/st/has-have.js — Skill Practice station: has / have (T-574, Dec 2026).
   Same question types as the Story Checks (Grammar, Fix the sentence, Listen, Read aloud).
   Item ids are permanent: never reuse or renumber one (saved answers are keyed by id). */
function SC(bg,chars){ return {bg:bg,chars:chars.map(function(c){ return {id:c[0],x:c[1],face:c[2]||1,expr:c[3]||'smile',hold:c[4],pose:c[5]}; })}; }
var CFG={
 id:'has-have', title:'has and have', sort:700, skills:['has-have','grammar'],
 introText:'Learn the rule. Then do the four parts in order. Your work saves by itself.',
 intro:SC('classroom',[['linh',620,1,'happy','backpack'],['jun',980,-1,'smile','calculator']]),
 board:['Mateo','have','Mateo has'],
 rule:{title:'has or have?',
  rows:[
   {who:'I · you · we · they · Jun and Mateo',use:'have',ex:'Jun and Mateo have a ball.',mark:['have'],pic:SC('gym',[['jun',650,1,'happy','ball'],['mateo',950,-1,'happy']])},
   {who:'he · she · it · one name (Linh, Mr. Toby)',use:'has',ex:'Linh has a backpack.',mark:['has'],pic:SC('hallway',[['linh',800,1,'smile','backpack']])}
  ],
  tip:'After do, does or did, always use have: Does she have a pencil?'},
 art:{rulepic:function(){ return REEL.sceneSVG(SC('classroom',[['amira',620,1,'happy','sketchbook'],['paolo',980,-1,'smile','pencil']]),''); }}
};
var GRAM=[
 {id:'g1',q:'Linh ___ a backpack.',opts:['has','have','is','are'],a:0,hint:'Linh is one person: she ___.',pic:SC('hallway',[['linh',800,1,'smile','backpack']])},
 {id:'g2',q:'I ___ a pencil.',opts:['have','has','am','is'],a:0,hint:'After I, use have.',pic:SC('classroom',[['paolo',800,1,'happy','pencil']])},
 {id:'g3',q:'Jun and Mateo ___ a ball.',opts:['have','has','is','am'],a:0,hint:'Jun and Mateo are two people.',pic:SC('gym',[['jun',650,1,'happy','ball'],['mateo',950,-1,'happy']])},
 {id:'g4',q:'Amira ___ a sketchbook.',opts:['has','have','are','am'],a:0,hint:'Amira is one person: she ___.',pic:SC('art',[['amira',800,1,'happy','sketchbook']])},
 {id:'g5',q:'We ___ math on Monday.',opts:['have','has','is','am'],a:0,hint:'After we, use have.',pic:SC('classroom',[['linh',650,1,'smile','notebook'],['amira',950,-1,'smile','notebook']])},
 {id:'g6',q:'Do you ___ a calculator?',opts:['have','has','is','does'],a:0,hint:'After Do, use have.',pic:SC('classroom',[['mateo',650,1,'smile'],['jun',950,-1,'smile','calculator']])},
 {id:'g7',q:'Mateo ___ curly hair.',opts:['has','have','is','are'],a:0,hint:'For hair, use has or have. Mateo is one person.',pic:SC('hallway',[['mateo',800,1,'smile']])},
 {id:'g8',q:'They ___ lunch at 12:05.',opts:['have','has','is','am'],a:0,hint:'They means two or more people.',pic:SC('cafeteria',[['linh',650,1,'happy','tray'],['amira',950,-1,'happy','tray']])}
];
var FIX=[
 {id:'f1',s:'Mateo have curly hair.',errs:[[[1,['has']]]],hint:'Look at the verb. Mateo is one person.'},
 {id:'f2',s:'I has a notebook.',errs:[[[1,['have']]]],hint:'After I, use have.'},
 {id:'f3',s:'Linh and Amira has lunch at noon.',errs:[[[3,['have']]]],hint:'Linh and Amira are two people.'},
 {id:'f4',s:'Jun have glasses.',errs:[[[1,['has']]]],hint:'Jun is one person: he ___.'},
 {id:'f5',s:'Does she has a calculator?',errs:[[[2,['have']]]],hint:'After Does, use have.'},
 {id:'f6',s:'Amira have a sketchbook and they has pencils.',errs:[[[1,['has']]],[[6,['have']]]],hint:'Two mistakes. Amira is one person. They are two or more people.'}
];
var LISTEN=[
 {id:'h1',say:'Linh has a pencil. Jun has a calculator.',q:'Who has a calculator?',opts:['Jun','Linh','Mateo','Amira'],a:0,hint:'Listen to the second sentence.'},
 {id:'h2',say:'Mateo and Paolo have a ball.',q:'How many people have the ball?',opts:['Two','One','Three','Four'],a:0,hint:'Listen for the word “and.”'},
 {id:'h3',say:'Amira has a sketchbook.',q:'Which word did you hear?',opts:['has','have','is','had'],a:0,hint:'Amira is one person.'},
 {id:'h4',say:'They have lunch at twelve.',q:'Which word did you hear?',opts:['have','has','had','half'],a:0,hint:'They means two or more people.'},
 {id:'h5',say:'I have math in the morning. I have art in the afternoon.',q:'When do I have art?',opts:['In the afternoon','In the morning','At lunch','On Friday'],a:0,hint:'Listen for the word “art.”'}
];
var READ=[
 {id:'r1',t:'I have a backpack.',custom:SC('hallway',[['paolo',800,1,'happy','backpack']])},
 {id:'r2',t:'Linh has long, black hair.',custom:SC('classroom',[['linh',800,1,'smile']])},
 {id:'r3',t:'We have P.E. on Tuesday.',custom:SC('gym',[['mateo',650,1,'happy','ball'],['jun',950,-1,'happy']])},
 {id:'r4',t:'Jun has a calculator.',custom:SC('classroom',[['jun',800,1,'smile','calculator']])},
 {id:'r5',t:'Do you have a pencil?',custom:SC('classroom',[['amira',650,1,'smile'],['linh',950,-1,'smile','pencil']])}
];

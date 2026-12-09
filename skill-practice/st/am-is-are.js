/* skill-practice/st/am-is-are.js — Skill Practice station: am / is / are (T-574, Dec 2026).
   Same question types as the Story Checks. Item ids are permanent: never reuse or renumber one. */
function SC(bg,chars){ return {bg:bg,chars:chars.map(function(c){ return {id:c[0],x:c[1],face:c[2]||1,expr:c[3]||'smile',hold:c[4],pose:c[5]}; })}; }
var CFG={
 id:'am-is-are', title:'am, is and are', sort:702, skills:['to-be','grammar'],
 introText:'Learn the rule. Then do the four parts in order. Your work saves by itself.',
 intro:SC('classroom',[['linh',560,1,'shy'],['mateo',800,1,'happy'],['amira',1040,-1,'happy','sketchbook']]),
 board:['They','is','They are'],
 rule:{title:'am, is or are?',
  rows:[
   {who:'I',use:'am',ex:'I am new.',mark:['am'],pic:SC('classroom',[['linh',800,1,'shy','backpack']])},
   {who:'he · she · it · one name (Mateo)',use:'is',ex:'Mateo is tall.',mark:['is'],pic:SC('hallway',[['mateo',800,1,'happy']])},
   {who:'you · we · they · Linh and Amira',use:'are',ex:'Linh and Amira are friends.',mark:['are'],pic:SC('hallway',[['linh',650,1,'happy'],['amira',950,-1,'happy','sketchbook']])}
  ],
  tip:'Two or more people or things: use are. The lockers are purple.'},
 art:{rulepic:function(){ return REEL.sceneSVG(SC('corner',[['jun',650,1,'smile'],['paolo',950,-1,'happy','ball']]),''); }}
};
var GRAM=[
 {id:'g1',q:'I ___ new at Galileo.',opts:['am','is','are','has'],a:0,hint:'After I, use am.',pic:SC('classroom',[['linh',800,1,'shy','backpack']])},
 {id:'g2',q:'Mateo ___ tall.',opts:['is','are','am','have'],a:0,hint:'Mateo is one person.',pic:SC('hallway',[['mateo',800,1,'happy']])},
 {id:'g3',q:'Linh and Jun ___ friends.',opts:['are','is','am','has'],a:0,hint:'Linh and Jun are two people.',pic:SC('hallway',[['linh',650,1,'happy'],['jun',950,-1,'happy']])},
 {id:'g4',q:'The cafeteria ___ full.',opts:['is','are','am','have'],a:0,hint:'The cafeteria is one place: it ___.',pic:SC('cafeteria',[['linh',650,1,'surprised','tray'],['mateo',950,-1,'smile','tray']])},
 {id:'g5',q:'You ___ in Room 318.',opts:['are','is','am','has'],a:0,hint:'After you, use are.',pic:SC('rooms',[['amira',800,1,'happy']])},
 {id:'g6',q:'She ___ shy, but she is curious.',opts:['is','am','are','have'],a:0,hint:'After she, use is.',pic:SC('classroom',[['linh',800,1,'shy']])},
 {id:'g7',q:'We ___ in ELD class.',opts:['are','is','am','has'],a:0,hint:'After we, use are.',pic:SC('classroom',[['paolo',650,1,'happy','notebook'],['jun',950,-1,'smile','notebook']])},
 {id:'g8',q:'The lockers ___ purple.',opts:['are','is','am','has'],a:0,hint:'Lockers = more than one.',pic:'hallway'}
];
var FIX=[
 {id:'f1',s:'Linh are short.',errs:[[[1,['is']]]],hint:'Linh is one person: she ___.'},
 {id:'f2',s:'I is a student.',errs:[[[1,['am']]]],hint:'After I, use am.'},
 {id:'f3',s:'Jun and Paolo is in the gym.',errs:[[[3,['are']]]],hint:'Jun and Paolo are two people.'},
 {id:'f4',s:'The cafeteria are full.',errs:[[[2,['is']]]],hint:'The cafeteria is one place.'},
 {id:'f5',s:'They is my friends.',errs:[[[1,['are']]]],hint:'They means two or more people.'},
 {id:'f6',s:'Mateo are tall and I is short.',errs:[[[1,['is']]],[[5,['am']]]],hint:'Two mistakes. Mateo is one person. After I, use am.'}
];
var LISTEN=[
 {id:'h1',say:'Amira is in the art room.',q:'Where is Amira?',opts:['In the art room','In the gym','In the library','In the cafeteria'],a:0,hint:'Listen for the room.'},
 {id:'h2',say:'Mateo and Jun are in the gym.',q:'Who is in the gym?',opts:['Mateo and Jun','Linh and Amira','Only Mateo','Only Jun'],a:0,hint:'Listen for two names.'},
 {id:'h3',say:'I am nervous today.',q:'Which word did you hear?',opts:['am','is','are','an'],a:0,hint:'After I, you hear am.'},
 {id:'h4',say:'The tables are clean.',q:'Which word did you hear?',opts:['are','is','am','were'],a:0,hint:'Tables = more than one.'},
 {id:'h5',say:'Linh is happy today.',q:'How does Linh feel?',opts:['Happy','Sad','Nervous','Tired'],a:0,hint:'Listen for the feeling word.'}
];
var READ=[
 {id:'r1',t:'I am a student at Galileo.',custom:SC('hallway',[['paolo',800,1,'happy','backpack']])},
 {id:'r2',t:'Mateo is tall.',custom:SC('hallway',[['mateo',800,1,'happy']])},
 {id:'r3',t:'Linh and Amira are friends.',custom:SC('hallway',[['linh',650,1,'happy'],['amira',950,-1,'happy','sketchbook']])},
 {id:'r4',t:'The cafeteria is full.',custom:SC('cafeteria',[['linh',650,1,'surprised','tray'],['mateo',950,-1,'smile','tray']])},
 {id:'r5',t:'We are in Room 318.',custom:SC('rooms',[['jun',650,1,'happy'],['linh',950,-1,'happy']])}
];

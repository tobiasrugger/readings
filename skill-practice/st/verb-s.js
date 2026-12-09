/* skill-practice/st/verb-s.js — Skill Practice station: he / she + -s (Linh goes, Jun looks) (T-574, Dec 2026).
   Same question types as the Story Checks. Item ids are permanent: never reuse or renumber one. */
function SC(bg,chars){ return {bg:bg,chars:chars.map(function(c){ return {id:c[0],x:c[1],face:c[2]||1,expr:c[3]||'smile',hold:c[4],pose:c[5]}; })}; }
var CFG={
 id:'verb-s', title:'he and she + -s (goes, looks, eats)', sort:701, skills:['verb-s-ending','grammar'],
 introText:'Learn the rule. Then do the four parts in order. Your work saves by itself.',
 intro:SC('stairwell',[['linh',800,1,'happy','schedule']]),
 board:['Jun','look','Jun looks'],
 rule:{title:'look or looks?',
  rows:[
   {who:'I · you · we · they · Linh and Jun',use:'look',ex:'Linh and Jun look at the map.',mark:['look'],pic:SC('hallway',[['linh',650,1,'smile','schedule'],['jun',950,-1,'smile']])},
   {who:'he · she · it · one name (Jun, Amira)',use:'looks',ex:'Jun looks at the map.',mark:['looks'],pic:SC('hallway',[['jun',800,1,'surprised','schedule','read']])}
  ],
  tip:'One person: add -s (looks, eats). After o, ch or sh, add -es (goes, watches). Do becomes does. Have becomes has.'},
 art:{rulepic:function(){ return REEL.sceneSVG(SC('art',[['amira',800,1,'happy','sketchbook','write']]),''); }}
};
var GRAM=[
 {id:'g1',q:'Linh ___ upstairs.',opts:['goes','go','going','are go'],a:0,hint:'Linh is one person: she ___. Go becomes goes.',pic:SC('stairwell',[['linh',800,1,'smile','backpack']])},
 {id:'g2',q:'Jun ___ at the map.',opts:['looks','look','looking','are look'],a:0,hint:'Jun is one person: he ___.',pic:SC('hallway',[['jun',800,1,'surprised','schedule','read']])},
 {id:'g3',q:'I ___ rice for lunch.',opts:['eat','eats','eating','am eat'],a:0,hint:'After I, no -s.',pic:SC('cafeteria',[['linh',800,1,'happy','tray']])},
 {id:'g4',q:'Mateo ___ pizza every day.',opts:['chooses','choose','choosing','are choose'],a:0,hint:'Mateo is one person: he ___.',pic:SC('lunchline',[['mateo',800,1,'happy','tray']])},
 {id:'g5',q:'They ___ in line.',opts:['wait','waits','waiting','is wait'],a:0,hint:'They means two or more people. No -s.',pic:SC('lunchline',[['amira',650,1,'smile','tray'],['paolo',950,-1,'smile','tray']])},
 {id:'g6',q:'Amira ___ in her sketchbook.',opts:['draws','draw','drawing','are draw'],a:0,hint:'Amira is one person: she ___.',pic:SC('art',[['amira',800,1,'happy','sketchbook','write']])},
 {id:'g7',q:'The bell ___ at 12:05.',opts:['rings','ring','ringing','are ring'],a:0,hint:'The bell is one thing: it ___.',pic:'bell'},
 {id:'g8',q:'Paolo ___ his homework at night.',opts:['does','do','doing','are do'],a:0,hint:'One person: do becomes does.',pic:SC('classroom',[['paolo',800,1,'smile','notebook','write']])}
];
var FIX=[
 {id:'f1',s:'Linh go straight.',errs:[[[1,['goes']]]],hint:'Look at the verb. Linh is one person.'},
 {id:'f2',s:'Jun look at the map.',errs:[[[1,['looks']]]],hint:'Look at the verb. Jun is one person.'},
 {id:'f3',s:'Mateo choose pizza every day.',errs:[[[1,['chooses']]]],hint:'Mateo is one person: he ___.'},
 {id:'f4',s:'I eats lunch at school.',errs:[[[1,['eat']]]],hint:'After I, no -s.'},
 {id:'f5',s:'Amira and Linh walks to class.',errs:[[[3,['walk']]]],hint:'Amira and Linh are two people. No -s.'},
 {id:'f6',s:'Paolo play soccer and watch TV.',errs:[[[1,['plays']]],[[4,['watches']]]],hint:'Two mistakes. Paolo is one person. After ch, add -es.'}
];
var LISTEN=[
 {id:'h1',say:'Jun goes to the library after school.',q:'Where does Jun go?',opts:['To the library','To the gym','To the cafeteria','Home'],a:0,hint:'Listen for the place.'},
 {id:'h2',say:'Linh eats rice. Mateo eats pizza.',q:'What does Mateo eat?',opts:['Pizza','Rice','Salad','An apple'],a:0,hint:'Listen to the second sentence.'},
 {id:'h3',say:'Amira draws every day.',q:'Which word did you hear?',opts:['draws','draw','drawing','drew'],a:0,hint:'Amira is one person.'},
 {id:'h4',say:'They walk to class together.',q:'Which word did you hear?',opts:['walk','walks','walked','wake'],a:0,hint:'They means two or more people.'},
 {id:'h5',say:'Paolo watches a video.',q:'Which word did you hear?',opts:['watches','watch','washes','watched'],a:0,hint:'Listen to the end of the word: -es.'}
];
var READ=[
 {id:'r1',t:'Linh goes upstairs.',custom:SC('stairwell',[['linh',800,1,'smile','backpack']])},
 {id:'r2',t:'Jun looks at the map.',custom:SC('hallway',[['jun',800,1,'surprised','schedule','read']])},
 {id:'r3',t:'Mateo eats lunch with his friends.',custom:SC('cafeteria',[['mateo',650,1,'happy','tray'],['paolo',950,-1,'happy','tray']])},
 {id:'r4',t:'I walk to school.',custom:SC('hallway',[['amira',800,1,'happy','backpack']])},
 {id:'r5',t:'Amira draws a picture.',custom:SC('art',[['amira',800,1,'happy','sketchbook','write']])}
];
/* a school bell, for "The bell rings" */
CFG.art.bell=function(){ return '<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" role="img"><rect width="200" height="160" fill="#efe9dd"/><rect x="0" y="118" width="200" height="42" fill="#d6c7a6"/>'+
 '<rect x="20" y="20" width="160" height="10" fill="#cfd8e3"/><rect x="92" y="30" width="16" height="12" fill="#7a7f88"/>'+
 '<path d="M64,104 Q64,52 100,46 Q136,52 136,104 Z" fill="#e0a52c" stroke="#8a5d10" stroke-width="3"/><path d="M76,96 Q78,62 100,56" fill="none" stroke="#f8d27a" stroke-width="5" stroke-linecap="round"/>'+
 '<rect x="56" y="102" width="88" height="10" rx="5" fill="#c58a1d" stroke="#8a5d10" stroke-width="3"/><circle cx="100" cy="118" r="8" fill="#8a5d10"/>'+
 '<path d="M44,70 q-10,10 0,20 M34,62 q-18,18 0,36 M156,70 q10,10 0,20 M166,62 q18,18 0,36" fill="none" stroke="#2b2233" stroke-width="3" stroke-linecap="round"/>'+
 '<rect x="146" y="124" width="40" height="28" rx="4" fill="#fff" stroke="#2b2233" stroke-width="2"/><text x="166" y="143" text-anchor="middle" font-family="Nunito,Arial" font-weight="900" font-size="12" fill="#2b2233">12:05</text></svg>'; };

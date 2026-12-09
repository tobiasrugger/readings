/* skill-practice/st/a-an.js — Skill Practice station: a / an (T-574, Dec 2026).
   Same question types as the Story Checks. Item ids are permanent: never reuse or renumber one. */
function SC(bg,chars){ return {bg:bg,chars:chars.map(function(c){ return {id:c[0],x:c[1],face:c[2]||1,expr:c[3]||'smile',hold:c[4],pose:c[5]}; })}; }
/* drawn objects, 200x160, on a desk */
function OBJ(inner,label){ return '<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" role="img"><rect width="200" height="160" fill="#f3ecdf"/><rect x="0" y="112" width="200" height="48" fill="#c69a63"/><path d="M0,112 H200" stroke="#7a5530" stroke-width="3"/><path d="M0,128 H200 M0,146 H200" stroke="#b5884f" stroke-width="1.5"/><ellipse cx="100" cy="118" rx="52" ry="7" fill="#000" opacity=".15"/>'+inner+'</svg>'; }
var ART_AN={
 apple:function(){ return OBJ('<path d="M100,46 C70,30 46,52 50,80 C54,108 78,122 100,114 C122,122 146,108 150,80 C154,52 130,30 100,46Z" fill="#d6312b" stroke="#7d1512" stroke-width="3"/><path d="M68,62 C64,72 64,84 70,94" fill="none" stroke="#f08a80" stroke-width="6" stroke-linecap="round"/><path d="M100,46 Q98,30 106,20" fill="none" stroke="#5b3a1a" stroke-width="5" stroke-linecap="round"/><path d="M106,30 Q128,16 140,30 Q122,40 106,30Z" fill="#4a9a3a" stroke="#2c6122" stroke-width="2"/>'); },
 orange:function(){ var d=''; for(var i=0;i<26;i++){ var a=i*2.4, r=18+((i*13)%30); d+='<circle cx="'+(100+Math.cos(a)*r).toFixed(1)+'" cy="'+(80+Math.sin(a)*r).toFixed(1)+'" r="1.6" fill="#d9771c"/>'; }
   return OBJ('<circle cx="100" cy="80" r="38" fill="#f5951f" stroke="#a65a0b" stroke-width="3"/>'+d+'<path d="M76,64 Q80,56 90,52" fill="none" stroke="#ffd08a" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="43" r="4" fill="#6b4a1e"/><path d="M102,42 Q118,28 132,36 Q118,48 102,42Z" fill="#4a9a3a" stroke="#2c6122" stroke-width="2"/>'); },
 egg:function(){ return OBJ('<ellipse cx="100" cy="82" rx="30" ry="38" fill="#fbf4e6" stroke="#8a7a62" stroke-width="3"/><path d="M84,62 Q88,52 96,50" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="112" cy="96" r="2" fill="#d8c8a8"/><circle cx="90" cy="104" r="1.6" fill="#d8c8a8"/>'); },
 eraser:function(){ return OBJ('<g transform="rotate(-10 100 90)"><rect x="54" y="68" width="92" height="40" rx="8" fill="#f2a0b8" stroke="#8a3a55" stroke-width="3"/><rect x="92" y="68" width="54" height="40" rx="4" fill="#3d6fb6" stroke="#1d3f70" stroke-width="3"/><path d="M100,80 H138 M100,90 H132" stroke="#a9c6f0" stroke-width="3"/><path d="M58,100 Q66,96 74,102" fill="none" stroke="#c96a88" stroke-width="2"/></g><path d="M40,112 q4,-4 8,0 M150,114 q3,-3 6,0" stroke="#e8b6c6" stroke-width="3" fill="none"/>'); },
 calc:function(){ var k=''; for(var r=0;r<4;r++)for(var c=0;c<4;c++) k+='<rect x="'+(74+c*14)+'" y="'+(70+r*11)+'" width="11" height="8" rx="2" fill="'+(c===3?'#F8981F':'#fff')+'" stroke="#2b2233" stroke-width="1"/>';
   return OBJ('<rect x="66" y="30" width="68" height="88" rx="8" fill="#5a5f6b" stroke="#2b2233" stroke-width="3"/><rect x="74" y="38" width="52" height="24" rx="3" fill="#cde6c8" stroke="#2b2233" stroke-width="2"/><text x="121" y="56" text-anchor="end" font-family="Nunito,Arial" font-weight="900" font-size="15" fill="#2b2233">318</text>'+k); },
 notebook:function(){ var l=''; for(var i=0;i<6;i++) l+='<path d="M72,'+(52+i*10)+' H142" stroke="#9cc3e6" stroke-width="2"/>'; var sp=''; for(var j=0;j<7;j++) sp+='<circle cx="64" cy="'+(44+j*10)+'" r="3.5" fill="none" stroke="#6d6377" stroke-width="2"/>';
   return OBJ('<rect x="60" y="36" width="88" height="76" rx="4" fill="#864D9E" stroke="#4a2a5a" stroke-width="3"/><rect x="66" y="40" width="78" height="68" fill="#fffdf6"/>'+l+'<path d="M80,40 V108" stroke="#e88" stroke-width="2"/>'+sp); },
 umbrella:function(){ return OBJ('<path d="M44,74 Q100,10 156,74 Q142,64 128,74 Q114,64 100,74 Q86,64 72,74 Q58,64 44,74Z" fill="#2f6fbd" stroke="#1d4c86" stroke-width="3"/><path d="M100,24 L100,74 M72,74 Q86,36 100,24 Q114,36 128,74" fill="none" stroke="#1d4c86" stroke-width="2"/><path d="M100,74 V108 Q100,118 90,118 Q82,118 82,110" fill="none" stroke="#2b2233" stroke-width="5" stroke-linecap="round"/>'); }
};
var CFG={
 id:'a-an', title:'a and an', sort:703, skills:['a-an','grammar'],
 introText:'Learn the rule. Then do the four parts in order. Your work saves by itself.',
 intro:SC('lunchline',[['linh',650,1,'happy','tray'],['mateo',950,-1,'smile','tray']]),
 board:['a','apple','an apple'],
 rule:{title:'a or an? Listen to the first sound.',
  rows:[
   {who:'first sound is NOT a, e, i, o, u',use:'a',ex:'a pencil, a tray, a notebook',mark:['a'],pic:'notebook'},
   {who:'first sound is a, e, i, o, u',use:'an',ex:'an apple, an egg, an orange',mark:['an'],pic:'apple'}
  ],
  tip:'Only for one thing. Two or more: no a or an. Two apples, not two an apples.'},
 art:ART_AN
};
CFG.art.rulepic=function(){ return REEL.sceneSVG(SC('lunchline',[['linh',650,1,'happy','tray'],['amira',950,-1,'smile','tray']]),''); };
var GRAM=[
 {id:'g1',q:'Linh has ___ apple.',opts:['an','a','two','many'],a:0,hint:'Apple starts with a vowel sound: a.',pic:'apple'},
 {id:'g2',q:'Jun has ___ calculator.',opts:['a','an','two','many'],a:0,hint:'Calculator starts with a k sound.',pic:'calc'},
 {id:'g3',q:'First, take ___ tray.',opts:['a','an','two','many'],a:0,hint:'Tray starts with a t sound.',pic:SC('lunchline',[['mateo',800,1,'happy','tray']])},
 {id:'g4',q:'Amira eats ___ orange.',opts:['an','a','two','many'],a:0,hint:'Orange starts with a vowel sound: o.',pic:'orange'},
 {id:'g5',q:'I need ___ eraser.',opts:['an','a','two','many'],a:0,hint:'Eraser starts with a vowel sound: e.',pic:'eraser'},
 {id:'g6',q:'Mateo has ___ notebook.',opts:['a','an','two','many'],a:0,hint:'Notebook starts with an n sound.',pic:'notebook'},
 {id:'g7',q:'Paolo eats ___ egg for breakfast.',opts:['an','a','two','many'],a:0,hint:'Egg starts with a vowel sound: e.',pic:'egg'},
 {id:'g8',q:'Linh has ___ umbrella.',opts:['an','a','two','many'],a:0,hint:'Umbrella starts with a vowel sound: u.',pic:'umbrella'}
];
var FIX=[
 {id:'f1',s:'Take a napkin, a fork, and a apple.',errs:[[[6,['an']]]],hint:'Apple starts with a vowel sound: a, e, i, o, u.',ok:['^take a napkin a fork and (an|one) apple$']},
 {id:'f2',s:'Jun has an calculator.',errs:[[[2,['a']]]],hint:'Calculator starts with a k sound.'},
 {id:'f3',s:'I have a orange.',errs:[[[2,['an']]]],hint:'Orange starts with a vowel sound: o.'},
 {id:'f4',s:'Linh has an pencil.',errs:[[[2,['a']]]],hint:'Pencil starts with a p sound.'},
 {id:'f5',s:'Mateo eats a egg.',errs:[[[2,['an']]]],hint:'Egg starts with a vowel sound: e.'},
 {id:'f6',s:'Amira has a eraser and an sketchbook.',errs:[[[2,['an']]],[[5,['a']]]],hint:'Two mistakes. Eraser starts with e. Sketchbook starts with s.'}
];
var LISTEN=[
 {id:'h1',say:'Linh has an apple and a sandwich.',q:'What does Linh have?',opts:['An apple and a sandwich','An orange and a salad','Rice and beans','A pizza'],a:0,hint:'Listen for two foods.'},
 {id:'h2',say:'Jun has an orange.',q:'Which word did you hear before orange?',opts:['an','a','and','the'],a:0,hint:'Orange starts with a vowel sound.'},
 {id:'h3',say:'Take a tray.',q:'Which word did you hear before tray?',opts:['a','an','the','two'],a:0,hint:'Tray starts with a t sound.'},
 {id:'h4',say:'Mateo needs an eraser.',q:'What does Mateo need?',opts:['An eraser','A pencil','A tray','A ball'],a:0,hint:'Listen for the word after an.'},
 {id:'h5',say:'Amira has a sketchbook.',q:'Which word did you hear before sketchbook?',opts:['a','an','the','and'],a:0,hint:'Sketchbook starts with an s sound.'}
];
var READ=[
 {id:'r1',t:'I have an apple.',custom:SC('cafeteria',[['paolo',800,1,'happy','tray']])},
 {id:'r2',t:'Jun has a calculator.',custom:SC('classroom',[['jun',800,1,'smile','calculator']])},
 {id:'r3',t:'Take a tray and a napkin.',custom:SC('lunchline',[['linh',800,1,'smile','tray']])},
 {id:'r4',t:'Amira eats an orange.',custom:SC('cafeteria',[['amira',800,1,'happy','tray']])},
 {id:'r5',t:'Mateo needs an eraser.',custom:SC('classroom',[['mateo',800,1,'nervous','notebook']])}
];

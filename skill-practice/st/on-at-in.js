/* skill-practice/st/on-at-in.js — Skill Practice station: on / at / in, for time and place (T-574, Dec 2026).
   Same question types as the Story Checks. Item ids are permanent: never reuse or renumber one. */
function SC(bg,chars){ return {bg:bg,chars:chars.map(function(c){ return {id:c[0],x:c[1],face:c[2]||1,expr:c[3]||'smile',hold:c[4],pose:c[5]}; })}; }
function CLOCK(h,m){ var ha=((h%12)+m/60)*30-90, ma=m*6-90, r=Math.PI/180, t='';
  for(var i=0;i<12;i++){ var a=i*30*r; t+='<path d="M'+(100+Math.cos(a)*40).toFixed(1)+','+(74+Math.sin(a)*40).toFixed(1)+' L'+(100+Math.cos(a)*46).toFixed(1)+','+(74+Math.sin(a)*46).toFixed(1)+'" stroke="#2b2233" stroke-width="3"/>'; }
  return '<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" role="img"><rect width="200" height="160" fill="#efe9dd"/><circle cx="100" cy="74" r="54" fill="#864D9E" stroke="#2b2233" stroke-width="3"/><circle cx="100" cy="74" r="48" fill="#fffdf6" stroke="#2b2233" stroke-width="2"/>'+t+
   '<path d="M100,74 L'+(100+Math.cos(ha*r)*26).toFixed(1)+','+(74+Math.sin(ha*r)*26).toFixed(1)+'" stroke="#2b2233" stroke-width="6" stroke-linecap="round"/><path d="M100,74 L'+(100+Math.cos(ma*r)*40).toFixed(1)+','+(74+Math.sin(ma*r)*40).toFixed(1)+'" stroke="#2b2233" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="74" r="5" fill="#F8981F" stroke="#2b2233" stroke-width="2"/>'+
   '<rect x="64" y="134" width="72" height="22" rx="6" fill="#fff" stroke="#2b2233" stroke-width="2"/><text x="100" y="151" text-anchor="middle" font-family="Nunito,Arial" font-weight="900" font-size="15" fill="#2b2233">'+h+':'+(m<10?'0':'')+m+'</text></svg>'; }
function CAL(day){ var days=['Mon','Tue','Wed','Thu','Fri'], s='<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" role="img"><rect width="200" height="160" fill="#efe9dd"/><rect x="14" y="26" width="172" height="112" rx="8" fill="#fff" stroke="#2b2233" stroke-width="3"/><rect x="14" y="26" width="172" height="26" rx="8" fill="#c0392b" stroke="#2b2233" stroke-width="3"/><circle cx="50" cy="24" r="5" fill="#7a7f88"/><circle cx="150" cy="24" r="5" fill="#7a7f88"/>';
  days.forEach(function(d,i){ var x=22+i*33, on=d===day; s+='<rect x="'+x+'" y="60" width="29" height="68" rx="4" fill="'+(on?'#ffe28a':'#f5f0e6')+'" stroke="'+(on?'#2b2233':'#c9bfae')+'" stroke-width="'+(on?3:1.5)+'"/><text x="'+(x+14.5)+'" y="80" text-anchor="middle" font-family="Nunito,Arial" font-weight="900" font-size="11" fill="#2b2233">'+d+'</text>'+(on?'<path d="M'+(x+7)+',104 l6,7 l12,-16" fill="none" stroke="#1f8a5b" stroke-width="4" stroke-linecap="round"/>':''); });
  return s+'</svg>'; }
function SUN(morning){ return '<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" role="img"><rect width="200" height="160" fill="'+(morning?'#cfe8f7':'#f7d9a8')+'"/><circle cx="'+(morning?52:150)+'" cy="'+(morning?96:44)+'" r="22" fill="#f8c33a" stroke="#d98e0b" stroke-width="3"/>'+
  (morning?'<path d="M52,62 V54 M26,96 H18 M34,76 l-6,-6 M70,76 l6,-6" stroke="#d98e0b" stroke-width="3" stroke-linecap="round"/>':'<path d="M150,12 V4 M124,44 H116 M184,44 H176 M132,26 l-6,-6 M168,26 l6,-6" stroke="#d98e0b" stroke-width="3" stroke-linecap="round"/>')+
  '<rect x="0" y="118" width="200" height="42" fill="#8cbf6a"/><rect x="60" y="72" width="80" height="50" fill="#e3d5c0" stroke="#2b2233" stroke-width="2"/><path d="M54,74 L100,44 L146,74Z" fill="#864D9E" stroke="#2b2233" stroke-width="2"/><rect x="92" y="96" width="16" height="26" fill="#c69a63" stroke="#2b2233" stroke-width="2"/><rect x="68" y="82" width="16" height="12" fill="#bfe0f2" stroke="#2b2233" stroke-width="1.5"/><rect x="116" y="82" width="16" height="12" fill="#bfe0f2" stroke="#2b2233" stroke-width="1.5"/></svg>'; }
function FLOORS(n){ var s='<svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" role="img"><rect width="200" height="160" fill="#cfe8f7"/><rect x="0" y="140" width="200" height="20" fill="#8cbf6a"/><rect x="44" y="20" width="112" height="120" fill="#e3d5c0" stroke="#2b2233" stroke-width="3"/>';
  for(var f=1;f<=3;f++){ var y=140-f*40; s+='<path d="M44,'+y+' H156" stroke="#2b2233" stroke-width="2"/>'; for(var w=0;w<3;w++) s+='<rect x="'+(56+w*32)+'" y="'+(y+10)+'" width="22" height="18" fill="'+(f===n&&w===2?'#ffe28a':'#bfe0f2')+'" stroke="#2b2233" stroke-width="1.5"/>';
    s+='<text x="170" y="'+(y+26)+'" font-family="Nunito,Arial" font-weight="900" font-size="13" fill="#2b2233">'+f+'</text>'; }
  return s+'<path d="M150,'+(140-n*40+19)+' l14,-8 v16z" fill="#c0392b"/></svg>'; }
var CFG={
 id:'on-at-in', title:'on, at and in (time and place)', sort:704, skills:['prepositions-of-time','prepositions-of-place','grammar'],
 introText:'Learn the rule. Then do the four parts in order. Your work saves by itself.',
 intro:SC('stairwell',[['linh',800,1,'nervous','schedule']]),
 board:['in','Tuesday','on Tuesday'],
 rule:{title:'on, at or in?',
  rows:[
   {who:'a clock time · a place like school or home',use:'at',ex:'Lunch is at 12:05.',mark:['at'],pic:'clock1205'},
   {who:'a day · a floor',use:'on',ex:'I have math on Monday.',mark:['on'],pic:'calMon'},
   {who:'part of the day · a room · a line',use:'in',ex:'Jun has music in the afternoon.',mark:['in'],pic:'afternoon'}
  ],
  tip:'Room 318 is on the third floor. We wait in line. Linh is at home.'},
 art:{
  clock1205:function(){ return CLOCK(12,5); }, clock1015:function(){ return CLOCK(10,15); },
  calMon:function(){ return CAL('Mon'); }, calTue:function(){ return CAL('Tue'); }, calFri:function(){ return CAL('Fri'); },
  morning:function(){ return SUN(true); }, afternoon:function(){ return SUN(false); }, floor3:function(){ return FLOORS(3); },
  rulepic:function(){ return CLOCK(10,15); }
 }
};
var GRAM=[
 {id:'g1',q:'I have math ___ Tuesday.',opts:['on','at','in','to'],a:0,hint:'Days take on.',pic:'calTue'},
 {id:'g2',q:'The bell rings ___ 10:15.',opts:['at','on','in','to'],a:0,hint:'A clock time takes at.',pic:'clock1015'},
 {id:'g3',q:'Jun has music ___ the afternoon.',opts:['in','on','at','to'],a:0,hint:'In the morning, in the afternoon.',pic:'afternoon'},
 {id:'g4',q:'Room 318 is ___ the third floor.',opts:['on','in','at','to'],a:0,hint:'On the first floor, on the second floor.',pic:'floor3'},
 {id:'g5',q:'Mateo is ___ the gym.',opts:['in','on','at','to'],a:0,hint:'Inside a room: in.',pic:SC('gym',[['mateo',800,1,'happy','ball']])},
 {id:'g6',q:'First, wait ___ line.',opts:['in','on','at','to'],a:0,hint:'We wait in line.',pic:SC('lunchline',[['linh',650,1,'smile','tray'],['jun',950,1,'smile','tray']])},
 {id:'g7',q:'Lunch is ___ 12:05.',opts:['at','on','in','to'],a:0,hint:'A clock time takes at.',pic:'clock1205'},
 {id:'g8',q:'We have P.E. ___ Friday.',opts:['on','at','in','to'],a:0,hint:'Days take on.',pic:'calFri'}
];
var FIX=[
 {id:'f1',s:'I have math in Tuesday.',errs:[[[3,['on']]]],hint:'Days take on: on Monday, on Tuesday.'},
 {id:'f2',s:'The bell rings on 10:15.',errs:[[[3,['at']]]],hint:'A time takes at: at 10:15.'},
 {id:'f3',s:'Room 318 is in the third floor.',errs:[[[3,['on']]]],hint:'We say on the first floor, on the second floor.'},
 {id:'f4',s:'First, wait on line.',errs:[[[2,['in']]]],hint:'We wait in line.'},
 {id:'f5',s:'Jun has art at the morning.',errs:[[[3,['in']]]],hint:'In the morning, in the afternoon.'},
 {id:'f6',s:'Amira has P.E. at Monday in 9:00.',errs:[[[3,['on']]],[[5,['at']]]],hint:'Two mistakes. Days take on. A clock time takes at.'}
];
var LISTEN=[
 {id:'h1',say:'Jun has art on Wednesday at two o’clock.',q:'When does Jun have art?',opts:['On Wednesday at two','On Monday at two','On Wednesday at ten','In the morning'],a:0,hint:'Listen for the day and the time.'},
 {id:'h2',say:'Linh’s class is on the second floor.',q:'Where is Linh’s class?',opts:['On the second floor','On the third floor','In the gym','In the library'],a:0,hint:'Listen for the floor.'},
 {id:'h3',say:'Mateo eats lunch at 12:05.',q:'Which word did you hear before 12:05?',opts:['at','on','in','to'],a:0,hint:'A clock time takes at.'},
 {id:'h4',say:'We have P.E. in the morning.',q:'When do we have P.E.?',opts:['In the morning','In the afternoon','On Friday','At night'],a:0,hint:'Listen to the end of the sentence.'},
 {id:'h5',say:'Paolo waits in line.',q:'Which word did you hear before line?',opts:['in','on','at','and'],a:0,hint:'We wait in line.'}
];
var READ=[
 {id:'r1',t:'I have math on Monday.',custom:SC('classroom',[['paolo',800,1,'smile','notebook']])},
 {id:'r2',t:'Lunch is at 12:05.',custom:SC('cafeteria',[['linh',800,1,'happy','tray']])},
 {id:'r3',t:'Room 318 is on the third floor.',custom:SC('stairwell',[['linh',800,1,'smile','schedule']])},
 {id:'r4',t:'We wait in line.',custom:SC('lunchline',[['amira',650,1,'smile','tray'],['mateo',950,1,'smile','tray']])},
 {id:'r5',t:'Jun has music in the afternoon.',custom:SC('classroom',[['jun',800,1,'happy']])}
];

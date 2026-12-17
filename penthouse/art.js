/* penthouse/art.js — T-606 (Dec 16 2026): detailed people in the dog Do Now style (layered flat SVG, two tones per surface)
   + light by place: the elevator / Leo's floors are CREEPY (green bulb, long shadows, grain, dark corners, two red eyes);
   your apartment, the park and dinner stay WARM and normal. PH_ART.calm = true turns every creepy overlay off ("less scary").
   Old flat drawings live on at /readings/penthouse/_phases/v1-flat/ (T-600).
   PH_ART.scene(id, g) · PH_ART.face(who, g) · PH_ART.pick(g). g = 'm' | 'f' | 'n'. Dog drawing copied from donow/dog-01. */
(function(){
var SK={you:['#c08a62','#a06f4c'],leo:['#e2b48e','#c8936c'],alex:['#a8744f','#8e5f3f'],dee:['#7d5236','#63402a']};
function legs(p,s1,s2,shoe1,shoe2,stripe){return '<path d="M-15 -96 L-3 -96 L-5 -10 L-16 -10z" fill="'+s1+'"/><path d="M3 -96 L15 -96 L16 -10 L5 -10z" fill="'+s2+'"/>'+
 '<path d="M-23 0 q-1 -11 7 -11 h9 q4 1 4 7 v4z" fill="'+shoe1+'"/><path d="M23 0 q1 -11 -7 -11 h-9 q-4 1 -4 7 v4z" fill="'+(shoe2||shoe1)+'"/>'+(stripe?'<rect x="-23" y="-3" width="20" height="3" fill="'+stripe+'"/><rect x="3" y="-3" width="20" height="3" fill="'+stripe+'"/>':'');}
function head(sk,hair,face){return '<rect x="-5" y="-163" width="10" height="11" fill="'+sk[1]+'"/>'+
 '<path d="M-12 -176 q0 -16 12 -16 q12 0 12 16 q0 14 -12 16 q-12 -2 -12 -16z" fill="'+sk[0]+'"/><path d="M4 -191 q8 3 8 15 q0 13 -10 16 q6 -12 2 -31z" fill="'+sk[1]+'"/>'+hair+
 (face||'<path d="M-7 -175 h4 M3 -175 h4" stroke="#1d1410" stroke-width="2" stroke-linecap="round"/><path d="M1 -172 q2 3 0 5" stroke="'+sk[1]+'" stroke-width="1.3" fill="none"/><path d="M-3 -165 q3 1.5 6 0" stroke="#5a3522" stroke-width="1.4" fill="none" stroke-linecap="round"/>');}
function torso(c1,c2){return '<path d="M-24 -152 q24 -12 48 0 q4 30 3 58 q-27 8 -54 0 q-1 -28 3 -58z" fill="'+c1+'"/><path d="M8 -155 q10 2 16 3 q4 30 3 58 q-8 3 -16 3 q4 -30 -3 -64z" fill="'+c2+'"/>';}
function armsDown(c1,c2,sk){return '<path d="M-24 -150 q-12 22 -11 56 h10 q0 -30 7 -48z" fill="'+c1+'"/><circle cx="-30" cy="-91" r="5" fill="'+sk[0]+'"/><path d="M24 -150 q12 22 11 56 h-10 q0 -30 -7 -48z" fill="'+c2+'"/><circle cx="30" cy="-91" r="5" fill="'+sk[1]+'"/>';}
var SH='<ellipse cx="0" cy="2" rx="34" ry="5" fill="#000" opacity=".25"/>';
function you(x,y,s,o){o=o||{};var sk=SK.you,c1='#d9694a',c2='#b8533a';
 var phone=o.phone?'<path d="M24 -150 q14 14 4 40 l-14 -4 q8 -18 2 -32z" fill="'+c2+'"/><rect x="2" y="-124" width="13" height="22" rx="3" fill="#1e2433" stroke="#d8dde2" stroke-width="1.2"/><rect x="4" y="-121" width="9" height="15" rx="1" fill="#7fd3f5"/><circle cx="16" cy="-110" r="5" fill="'+sk[0]+'"/>':
  '<path d="M24 -150 q12 22 11 56 h-10 q0 -30 -7 -48z" fill="'+c2+'"/><circle cx="30" cy="-91" r="5" fill="'+sk[1]+'"/>';
 return '<g transform="translate('+x+','+y+') scale('+s+')">'+SH+legs(0,'#33507a','#26406a','#f1ede4','#f1ede4','#c0392b')+
 (o.pack?'<path d="M-31 -150 q-9 0 -9 10 v40 q0 9 9 9 h8 v-59z" fill="#3f4a3a"/><path d="M-36 -128 h10 v12 h-10z" fill="#2e372b"/>':'')+
 torso(c1,c2)+'<path d="M-14 -114 h28 l4 15 h-36z" fill="'+c2+'"/>'+
 '<path d="M-24 -150 q-12 22 -11 56 h10 q0 -30 7 -48z" fill="'+c1+'"/><circle cx="-30" cy="-91" r="5" fill="'+sk[0]+'"/>'+phone+
 '<path d="M-16 -154 q16 12 32 0 q-4 -12 -16 -12 q-12 0 -16 12z" fill="'+c2+'"/><path d="M-5 -150 v16 M5 -150 v16" stroke="#f1ede4" stroke-width="1.6" stroke-linecap="round"/>'+
 head(sk,'<path d="M-13 -180 q-1 -16 13 -17 q14 1 13 15 q-6 -8 -13 -8 q-7 0 -13 10z" fill="#1d1410"/><path d="M-13 -180 q-2 8 0 12 l3 -9z" fill="#1d1410"/>')+'</g>';}
function leo(x,y,s,o){o=o||{};var sk=SK.leo;
 return '<g transform="translate('+x+','+y+') scale('+s+')">'+SH+legs(0,'#2a2e38','#1e2129','#3a2418','#2c1a10')+
 '<path d="M-26 -156 q26 -12 52 0 q6 34 5 66 q-31 9 -62 0 q-1 -32 5 -66z" fill="#3b7d72"/><path d="M8 -158 q12 2 18 2 q6 34 5 66 q-9 3 -18 3 q4 -34 -5 -71z" fill="#2e655c"/>'+
 '<path d="M0 -150 v60" stroke="#2a5a52" stroke-width="1.5"/><g fill="#d8c48a"><circle cx="3" cy="-136" r="1.6"/><circle cx="3" cy="-120" r="1.6"/><circle cx="3" cy="-104" r="1.6"/></g>'+
 (o.wave?'<path d="M-26 -152 q-16 -20 -14 -54" stroke="#3b7d72" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-42 -214 q-3 -5 2 -8 h8 q5 2 3 8 v12 h-13z" fill="'+sk[0]+'"/><rect x="-43" y="-212" width="15" height="8" rx="2" fill="#f4f1ea"/><path d="M-41 -209 h11" stroke="#c9c2b4" stroke-width="1"/><path d="M-38 -212 l1 8" stroke="#c98a80" stroke-width="1.2"/>'
  :'<path d="M-26 -152 q-12 22 -11 56 h10 q0 -30 7 -48z" fill="#3b7d72"/><rect x="-37" y="-97" width="13" height="9" rx="2" fill="#f4f1ea"/>')+
 '<path d="M26 -152 q12 22 11 56 h-10 q0 -30 -7 -48z" fill="#2e655c"/><circle cx="32" cy="-92" r="5" fill="'+sk[1]+'"/>'+
 '<path d="M30 -92 l4 -8 h20 l6 56 h-34z" fill="#8a5cc8"/><path d="M34 -100 h20 l2 6 h-22z" fill="#6e43a8"/><path d="M38 -100 q6 -14 12 0" stroke="#5b3592" stroke-width="2.5" fill="none"/>'+
 '<path d="M-20 -160 q20 14 40 0 l2 14 q-22 14 -44 0z" fill="#e0a73a"/><path d="M8 -150 l8 46 l-9 2 l-4 -44z" fill="#c98f2c"/><g stroke="#b07a22" stroke-width="1.5"><path d="M9 -104 v6 M12 -104 v6 M15 -105 v6"/></g>'+
 '<rect x="-5" y="-170" width="10" height="11" fill="'+sk[1]+'"/><path d="M-13 -184 q0 -17 13 -17 q13 0 13 17 q0 15 -13 17 q-13 -2 -13 -17z" fill="'+sk[0]+'"/><path d="M5 -200 q9 3 9 16 q0 14 -11 17 q7 -13 2 -33z" fill="'+sk[1]+'"/>'+
 '<path d="M-15 -186 q-2 -22 16 -21 q15 1 14 18 q-4 -10 -14 -12 q-4 8 -16 15z" fill="#7a4e26"/><path d="M-1 -206 q10 -2 14 6" stroke="#5e3a1a" stroke-width="2" fill="none"/>'+
 '<path d="M-8 -184 q2 -2 4 0 M3 -184 q2 -2 4 0" stroke="#2b1a10" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M1 -180 q2 3 0 5" stroke="'+sk[1]+'" stroke-width="1.3" fill="none"/><path d="M-5 -173 q5 4 10 0" stroke="#7a2e24" stroke-width="1.8" fill="none" stroke-linecap="round"/></g>';}
var HAIR={m:'<path d="M-13 -180 q-1 -18 13 -18 q14 0 13 16 q-5 -7 -13 -7 q-8 0 -13 9z" fill="#1a120d"/>',
 f:'<path d="M-14 -178 q-2 -21 14 -21 q16 0 14 21 l2 26 q-5 4 -8 0 l-1 -24 q-3 -9 -7 -10 q-4 1 -7 10 l-1 24 q-3 4 -8 0z" fill="#3b2314"/>',
 n:'<g fill="#5a3a8a"><circle cx="-10" cy="-188" r="6"/><circle cx="-3" cy="-194" r="6"/><circle cx="5" cy="-194" r="6"/><circle cx="11" cy="-188" r="6"/><circle cx="-12" cy="-180" r="5"/><circle cx="13" cy="-180" r="5"/></g><circle cx="12" cy="-170" r="2" fill="#f5b342"/>'};
function alex(g,x,y,s,o){o=o||{};var sk=SK.alex,c1='#3aa6a6',c2='#2e8c8c';
 return '<g transform="translate('+x+','+y+') scale('+s+')">'+SH+legs(0,c1,c2,'#f1ede4','#e0dbd0')+torso(c1,c2)+
 '<path d="M-10 -154 l10 14 l10 -14" fill="none" stroke="#1f7a7a" stroke-width="2.5"/><rect x="6" y="-138" width="12" height="9" rx="2" fill="#f4f1ea"/><path d="M8 -134 h8" stroke="#3aa6a6" stroke-width="1"/>'+
 '<path d="M-24 -150 q-12 22 -11 56 h10 q0 -30 7 -48z" fill="'+c1+'"/><circle cx="-30" cy="-91" r="5" fill="'+sk[0]+'"/>'+
 (o.bag?'<path d="M24 -150 q12 22 11 56 h-10 q0 -30 -7 -48z" fill="'+c2+'"/><circle cx="30" cy="-91" r="5" fill="'+sk[1]+'"/><path d="M18 -92 h30 l-3 44 h-24z" fill="#c9a06a"/><path d="M18 -92 h30 l-1 6 h-28z" fill="#a8824e"/><path d="M26 -92 l3 -14 M36 -92 l-1 -16 M42 -92 l4 -10" stroke="#4caf50" stroke-width="3"/><circle cx="30" cy="-104" r="4" fill="#e85d3c"/>'
  :'<path d="M24 -150 q12 22 11 56 h-10 q0 -30 -7 -48z" fill="'+c2+'"/><circle cx="30" cy="-91" r="5" fill="'+sk[1]+'"/>')+
 head(sk,HAIR[g||'n'])+'</g>';}
function dee(x,y,s){var sk=SK.dee;return '<g transform="translate('+x+','+y+') scale('+s+')">'+SH+legs(0,'#3b3b58','#2e2e48','#2f2f2f','#2f2f2f','#9b5de5')+
 torso('#9b5de5','#7d45c4')+'<path d="M-24 -150 q-12 22 -11 56 h10 q0 -30 7 -48z" fill="#9b5de5"/><circle cx="-30" cy="-91" r="5" fill="'+sk[0]+'"/>'+
 '<path d="M24 -150 q12 22 11 56 h-10 q0 -30 -7 -48z" fill="#7d45c4"/><circle cx="30" cy="-91" r="5" fill="'+sk[1]+'"/><path d="M-30 -91 q-60 34 -106 70" stroke="#c0392b" stroke-width="2.5" fill="none"/>'+
 '<path d="M-18 -128 h36 v6 h-36z" fill="#5a2fa0"/><rect x="-24" y="-118" width="8" height="10" rx="2" fill="#5a2fa0"/>'+
 head(sk,'<path d="M-13 -180 q-1 -17 13 -17 q14 0 13 17 q-6 -9 -13 -9 q-7 0 -13 9z" fill="#120b08"/><circle cx="0" cy="-201" r="8" fill="#120b08"/>')+'</g>';}
function dog(x,y,s,flip,o){o=o||{};var f=flip?-1:1,c='#7a4e33',cs='#5e3a25',cl='#d6b08a';
 var tongue=o.tongue?'<path d="M73 -48 q1 17 7 17 q6 0 5 -17z" fill="#d4537e"/><path d="M79 -46 v10" stroke="#a83a60" stroke-width="1"/>'+
  '<ellipse cx="82" cy="-28" rx="2.2" ry="3" fill="#7fc1e8"><animate attributeName="cy" values="-30;4" dur="1.1s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.1s" repeatCount="indefinite"/></ellipse>'+
  '<ellipse cx="76" cy="-28" rx="1.8" ry="2.6" fill="#7fc1e8"><animate attributeName="cy" values="-30;4" dur="1.1s" begin="0.5s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1.1s" begin="0.5s" repeatCount="indefinite"/></ellipse>':'';
 return '<g transform="translate('+x+','+y+') scale('+(s*f)+','+s+')">'+
 '<g><path d="M-42 -52 q-20 -8 -24 -34" stroke="'+c+'" stroke-width="8" fill="none" stroke-linecap="round"/>'+
 '<animateTransform attributeName="transform" type="rotate" values="-14 -42 -52;16 -42 -52;-14 -42 -52" dur="'+(o.wag||0.6)+'s" repeatCount="indefinite"/></g>'+
 '<path d="M-30 -34 q-10 18 -8 34 h10 q0 -14 8 -28z" fill="'+cs+'"/><path d="M14 -30 l-1 30 h9 l3 -30z" fill="'+cs+'"/>'+
 '<path d="M-44 -44 q-4 -24 26 -28 q40 -6 58 2 q10 6 6 24 q-6 14 -24 14 h-44 q-20 0 -22 -12z" fill="'+c+'"/>'+
 '<path d="M-38 -30 q-8 18 -6 30 h10 q0 -14 8 -26z" fill="'+c+'"/><path d="M26 -34 l-2 34 h10 l3 -34z" fill="'+c+'"/>'+
 '<path d="M14 -36 q14 12 26 0 q2 -12 -6 -18 q-12 4 -20 18z" fill="'+cl+'"/>'+
 '<path d="M28 -64 q4 -20 26 -18 q14 2 16 14 l14 4 q7 4 0 11 l-16 4 q-8 9 -24 6 q-18 -4 -16 -21z" fill="'+c+'"/>'+
 '<path d="M58 -52 l26 -2 q-4 8 -16 9 q-8 0 -10 -7z" fill="'+cl+'"/>'+
 '<circle cx="85" cy="-60" r="4" fill="#1b1411"/><circle cx="52" cy="-68" r="3" fill="#1b1411"/><circle cx="53" cy="-69" r="1" fill="#fff"/>'+
 '<path d="M34 -78 q-12 -2 -12 18 q9 2 15 -8z" fill="'+cs+'"/>'+
 '<path d="M30 -52 q10 8 22 6" stroke="#b3261e" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="44" cy="-44" r="3" fill="#e0b64a"/>'+tongue+'</g>';}
/* ---------- light ---------- */
var CREEPY_DEFS='<defs><radialGradient id="phBulb" cx=".5" cy=".03" r=".8"><stop offset="0" stop-color="#EFFAC0" stop-opacity=".75"/><stop offset=".45" stop-color="#B8D080" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="phVig" cx=".5" cy=".45" r=".68"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset=".85" stop-color="#000" stop-opacity=".6"/><stop offset="1" stop-color="#000" stop-opacity=".97"/></radialGradient>'+
 '<linearGradient id="phCorner" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".8"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>'+
 '<filter id="phGrain"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .2 0"/></filter>'+
 '<filter id="phSoft"><feGaussianBlur stdDeviation="5"/></filter></defs>';
function creepyOver(eyesX,eyesY){return '<rect width="680" height="340" fill="url(#phBulb)" pointer-events="none"/>'+
 '<rect width="680" height="340" fill="#4f8a2e" opacity=".42" style="mix-blend-mode:multiply" pointer-events="none"/><rect width="680" height="340" fill="#a6d46a" opacity=".12" style="mix-blend-mode:screen" pointer-events="none"/>'+
 '<rect x="0" y="0" width="140" height="340" fill="url(#phCorner)" pointer-events="none"/><rect x="0" y="0" width="140" height="340" fill="url(#phCorner)" transform="translate(680,0) scale(-1,1)" pointer-events="none"/>'+
 '<rect width="680" height="340" filter="url(#phGrain)" pointer-events="none"/><rect width="680" height="340" fill="url(#phVig)" pointer-events="none"/>'+
 '<g fill="#d22a1e" pointer-events="none"><circle cx="'+eyesX+'" cy="'+eyesY+'" r="1.8"><animate attributeName="opacity" values="1;1;0;1;1" keyTimes="0;.46;.5;.54;1" dur="5s" repeatCount="indefinite"/></circle><circle cx="'+(eyesX+9)+'" cy="'+eyesY+'" r="1.8"><animate attributeName="opacity" values="1;1;0;1;1" keyTimes="0;.46;.5;.54;1" dur="5s" repeatCount="indefinite"/></circle></g>'+
 '<rect width="680" height="340" fill="#000" opacity="0" pointer-events="none"><animate attributeName="opacity" values="0;0;.35;0;.2;0;0" keyTimes="0;.8;.82;.84;.86;.88;1" dur="7s" repeatCount="indefinite"/></rect>';}
function wrap(inner,label){return '<svg viewBox="0 0 680 340" role="img" aria-label="'+label+'" xmlns="http://www.w3.org/2000/svg">'+inner+'</svg>';}
/* ---------- scenes ---------- */
function elev(g){var calm=window.PH_ART.calm,seams='',tiles='';for(var x=60;x<640;x+=58)seams+='<path d="M'+x+' 24 V272" stroke="#9aa3ad" stroke-width="1.2" opacity=".7"/><path d="M'+(x+1)+' 24 V272" stroke="#eef1f4" stroke-width=".8" opacity=".5"/>';
 for(var t=20;t<700;t+=40)tiles+='<path d="M'+t+' 272 L'+(t-34)+' 340" stroke="#3b3f45" stroke-width="1"/>';
 var lamp=calm?'<rect x="120" y="6" width="440" height="12" rx="6" fill="#fff6d6"/>':'<rect x="320" y="4" width="40" height="8" fill="#9aa07a"/><path d="M330 12 h20 l-5 12 h-10z" fill="#E8F5B0"/>';
 var s=(calm?'':CREEPY_DEFS)+'<defs><linearGradient id="phSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d969f"/><stop offset=".35" stop-color="#c9d0d6"/><stop offset=".55" stop-color="#a7b0b8"/><stop offset="1" stop-color="#7d868f"/></linearGradient><linearGradient id="phFlr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#55595f"/><stop offset="1" stop-color="#2c2f33"/></linearGradient></defs>'+
 '<rect width="680" height="340" fill="#2a2d31"/><rect x="20" y="24" width="640" height="248" fill="url(#phSteel)"/>'+seams+'<rect x="20" y="0" width="640" height="24" fill="#3a3d42"/>'+lamp+
 '<rect x="20" y="190" width="640" height="7" rx="3" fill="#d8dde2"/><rect x="20" y="196" width="640" height="3" fill="#6d757d"/><g fill="#5d656d"><rect x="80" y="197" width="5" height="12"/><rect x="600" y="197" width="5" height="12"/></g>'+
 '<rect x="20" y="272" width="660" height="68" fill="url(#phFlr)"/>'+tiles+'<rect x="20" y="272" width="640" height="3" fill="#9aa3ad"/>'+
 '<rect x="60" y="40" width="96" height="30" rx="4" fill="#101214" stroke="#5d656d" stroke-width="2"/><text x="108" y="62" text-anchor="middle" font-family="monospace" font-weight="700" font-size="20" fill="#ff7a3c">▼ 2</text>'+
 '<g class="hs" data-hs="phbtn" tabindex="0" role="button" aria-label="The elevator buttons" transform="translate(588,86)"><rect x="-6" y="-6" width="64" height="130" fill="transparent"/><rect x="0" y="0" width="52" height="118" rx="5" fill="#b9c0c7" stroke="#6d757d" stroke-width="2"/>'+
 '<g fill="#6d757d"><circle cx="6" cy="6" r="1.6"/><circle cx="46" cy="6" r="1.6"/><circle cx="6" cy="112" r="1.6"/><circle cx="46" cy="112" r="1.6"/></g>'+
 '<g fill="#e7ebee" stroke="#7d868f" stroke-width="1.5"><circle cx="17" cy="24" r="7"/><circle cx="35" cy="24" r="7"/><circle cx="17" cy="44" r="7"/><circle cx="35" cy="44" r="7"/><circle cx="17" cy="64" r="7"/><circle cx="35" cy="64" r="7"/></g>'+
 '<text x="26" y="84" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="9" fill="#4a5158">PH</text><circle cx="26" cy="100" r="9" fill="#ffcf5c" stroke="#c99a26" stroke-width="1.5"/><text x="26" y="104" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="11" fill="#5a4a10">L</text><path d="M30 95 q3 1 2 4 q-2 1 -3 -1z" fill="#a3221a"/></g>'+
 (calm?'':'<ellipse cx="480" cy="210" rx="60" ry="150" fill="#000" opacity=".45" filter="url(#phSoft)" transform="skewX(-22)"/>')+
 you(230,292,1.12,{pack:true})+leo(410,292,1.2,{wave:true})+(calm?'':creepyOver(52,236));
 return wrap(s,'Inside an elevator going down. You stand on the left with a backpack. Your neighbor Leo, tall, with a yellow scarf and a purple bag, waves. His hand has a white bandage.'+(calm?'':' The light is dim and green.'));}
function apt(g){var s='<defs><linearGradient id="phSky1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd0ee"/><stop offset="1" stop-color="#e8f4fb"/></linearGradient></defs>'+
 '<rect width="680" height="340" fill="#f1dcb8"/><path d="M0 0 h680 v12 h-680z" fill="#e2c99f"/><rect x="0" y="262" width="680" height="78" fill="#b87a4b"/><g stroke="#a06a40" stroke-width="1.2">'+[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17].map(function(i){return '<path d="M'+(i*40)+' 262 V340"/>';}).join('')+'</g>'+
 '<rect x="440" y="40" width="190" height="140" fill="url(#phSky1)" stroke="#fff" stroke-width="8"/><path d="M440 150 q30 -18 60 -10 q30 -20 70 -6 q30 -10 60 4 V180 H440z" fill="#7aa87c"/><path d="M470 120 v40 M470 120 l60 30 M530 150 v10" stroke="#c0392b" stroke-width="4"/><path d="M535 40 V180" stroke="#fff" stroke-width="6"/>'+
 '<rect x="420" y="30" width="16" height="170" fill="#d8695a"/><rect x="634" y="30" width="16" height="170" fill="#d8695a"/>'+
 '<path d="M40 200 h260 q14 0 14 14 v52 h-288 v-52 q0 -14 14 -14z" fill="#4f6fa8"/><rect x="40" y="170" width="250" height="50" rx="14" fill="#6584bd"/><rect x="26" y="196" width="30" height="76" rx="10" fill="#4f6fa8"/><rect x="290" y="196" width="30" height="76" rx="10" fill="#4f6fa8"/>'+
 '<rect x="70" y="182" width="56" height="34" rx="8" fill="#f5b342"/><rect x="190" y="180" width="60" height="36" rx="8" fill="#e36f4c"/><rect x="40" y="266" width="12" height="10" fill="#3a2a1a"/><rect x="290" y="266" width="12" height="10" fill="#3a2a1a"/>'+
 '<ellipse cx="200" cy="304" rx="170" ry="20" fill="#c94f45" opacity=".85"/><ellipse cx="200" cy="304" rx="140" ry="13" fill="none" stroke="#f1dcb8" stroke-width="2"/>'+
 '<g transform="translate(360,200)"><rect x="-6" y="0" width="12" height="64" fill="#6b4a2a"/><path d="M0 0 q-30 -20 -24 -52 q20 14 24 40 q6 -40 30 -52 q4 34 -26 64z" fill="#3f8a4c"/><path d="M-22 64 h44 l-6 18 h-32z" fill="#b5523a"/></g>'+
 '<rect x="560" y="196" width="110" height="10" fill="#ede6da"/><rect x="566" y="206" width="98" height="60" fill="#a9653c"/><g fill="#9aa0ae"><rect x="580" y="176" width="30" height="20" rx="3"/><rect x="616" y="182" width="26" height="14" rx="3"/></g><g fill="#7d8496"><circle cx="595" cy="172" r="6"/></g>'+
 you(250,300,1.02,{phone:true});
 return wrap(s,'Your apartment in warm afternoon light. You stand by the blue sofa and look at your phone. Through the window you can see trees and the Golden Gate Bridge. Dirty dishes wait on the kitchen counter.');}
function park(g){var s='<defs><linearGradient id="phSky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ec9ec"/><stop offset="1" stop-color="#dff1fb"/></linearGradient></defs>'+
 '<rect width="680" height="340" fill="url(#phSky2)"/><circle cx="590" cy="60" r="28" fill="#ffe08a"/><g fill="#fff" opacity=".85"><ellipse cx="140" cy="60" rx="46" ry="14"/><ellipse cx="170" cy="52" rx="30" ry="12"/><ellipse cx="420" cy="80" rx="40" ry="11"/></g>'+
 '<g transform="translate(560,150)"><path d="M-14 70 l6 -60 h16 l6 60z" fill="#e9e1cf"/><path d="M-8 10 l8 -14 l8 14z" fill="#8b5a2b"/><g stroke="#6b4a2a" stroke-width="5"><line x1="0" y1="2" x2="-36" y2="-30"/><line x1="0" y1="2" x2="36" y2="-30"/><line x1="0" y1="2" x2="36" y2="34"/><line x1="0" y1="2" x2="-36" y2="34"/></g></g>'+
 '<path d="M0 214 Q170 180 340 206 Q510 176 680 210 V340 H0z" fill="#79b86d"/><path d="M0 240 Q340 210 680 246 V340 H0z" fill="#5fa357"/>'+
 '<path d="M0 290 Q340 262 680 300 V318 Q340 282 0 312z" fill="#e2d2b0"/>'+
 '<g><circle cx="80" cy="170" r="46" fill="#2f7a3e"/><circle cx="120" cy="150" r="40" fill="#3f8a4c"/><circle cx="50" cy="140" r="34" fill="#3f8a4c"/><rect x="88" y="184" width="14" height="70" fill="#5e3e22"/></g>'+
 '<g><circle cx="640" cy="200" r="36" fill="#2f7a3e"/><rect x="632" y="214" width="12" height="50" fill="#5e3e22"/></g>'+
 '<ellipse cx="300" cy="232" rx="70" ry="10" fill="#6fb8d8" opacity=".8"/>'+
 you(250,302,1.0)+dee(470,302,1.0)+dog(360,310,.62,true,{wag:.4,tongue:true});
 return wrap(s,'Golden Gate Park on a sunny day, with a windmill and trees. You stand on the path. Dee, in a purple jacket, holds a red leash. Her brown dog Biscuit runs to you.');}
function dinner(g){var s='<rect width="680" height="340" fill="#f3dcb4"/><rect x="0" y="0" width="680" height="10" fill="#e3c597"/>'+
 '<rect x="0" y="40" width="300" height="70" fill="#8b5a2b"/><g stroke="#6e4520" stroke-width="2"><path d="M100 40 V110 M200 40 V110"/></g><g fill="#d8c48a"><circle cx="90" cy="75" r="3"/><circle cx="110" cy="75" r="3"/><circle cx="190" cy="75" r="3"/><circle cx="210" cy="75" r="3"/></g>'+
 '<rect x="0" y="188" width="320" height="12" fill="#ede6da"/><rect x="0" y="200" width="320" height="80" fill="#a9653c"/><rect x="40" y="170" width="100" height="18" rx="3" fill="#3a3f4e"/>'+
 '<path d="M70 170 h40 v-16 h-40z" fill="#5b6070"/><g fill="none" stroke="#fff" stroke-width="3" opacity=".7"><path d="M80 150 q-6 -10 2 -20 q8 -10 0 -20"><animate attributeName="opacity" values=".7;.2;.7" dur="3s" repeatCount="indefinite"/></path><path d="M96 150 q6 -10 -2 -20 q-8 -10 2 -20"><animate attributeName="opacity" values=".2;.7;.2" dur="3s" repeatCount="indefinite"/></path></g>'+
 '<rect x="0" y="280" width="680" height="60" fill="#b87a4b"/>'+
 '<rect x="350" y="40" width="70" height="90" fill="#2b3a5a" stroke="#fff" stroke-width="6"/><circle cx="398" cy="66" r="10" fill="#f4f1d0"/><g fill="#ffd36e"><rect x="362" y="102" width="5" height="7"/><rect x="376" y="96" width="5" height="7"/><rect x="392" y="104" width="5" height="7"/></g>'+
 '<g class="hs" data-hs="door" tabindex="0" role="button" aria-label="The front door"><rect x="520" y="40" width="130" height="242" fill="#7a4e26" stroke="#4e3115" stroke-width="5"/><rect x="534" y="56" width="102" height="96" fill="#6b4420"/><rect x="534" y="164" width="102" height="100" fill="#6b4420"/><circle cx="630" cy="170" r="7" fill="#f5b342"/><rect x="584" y="70" width="6" height="6" rx="3" fill="#2a2a2a"/>'+
 '<g transform="translate(546,276) rotate(-6)"><rect x="0" y="0" width="72" height="42" fill="#fff6e0" stroke="#c9b48a" stroke-width="2"/><path d="M8 12 h48 M8 22 h38 M8 32 h44" stroke="#8a7a5a" stroke-width="2.5"/><circle cx="62" cy="34" r="5" fill="#9b1d16" opacity=".8"/></g></g>'+
 you(250,296,1.0)+alex(g,410,296,1.0,{bag:true});
 return wrap(s,'Your kitchen at seven o\'clock. A pot steams on the stove. Alex is home from work in hospital scrubs, holding a grocery bag. A paper is on the floor under the front door, with a small dark red spot on one corner.');}

function neighbor(x,y,s,o){var sk=o.sk,t=o.top;return '<g transform="translate('+x+','+y+') scale('+s+')">'+SH+legs(0,o.pants[0],o.pants[1],o.shoes,o.shoes)+torso(t[0],t[1])+armsDown(t[0],t[1],sk)+
 (o.letters?'<g transform="translate(-34,-96) rotate(-12)"><rect x="0" y="0" width="20" height="13" fill="#fff" stroke="#c9c2b4"/><path d="M0 0 l10 7 l10 -7" fill="none" stroke="#c9c2b4"/></g>':'')+
 (o.glasses?'':'')+head(sk,o.hair,o.glasses?'<g fill="none" stroke="#1d1410" stroke-width="1.6"><circle cx="-5" cy="-175" r="4"/><circle cx="6" cy="-175" r="4"/><path d="M-1 -175 h3"/></g><path d="M-3 -165 q3 1.5 6 0" stroke="#5a3522" stroke-width="1.4" fill="none" stroke-linecap="round"/>':null)+'</g>';}
function lobby(g){var mb='';for(var r=0;r<4;r++)for(var c2=0;c2<5;c2++){var mx=40+c2*34,my=70+r*40;mb+='<rect x="'+mx+'" y="'+my+'" width="30" height="34" rx="2" fill="#c9a96b" stroke="#8a6d3b" stroke-width="1.5"/><rect x="'+(mx+4)+'" y="'+(my+6)+'" width="22" height="5" fill="#8a6d3b"/><circle cx="'+(mx+24)+'" cy="'+(my+24)+'" r="2" fill="#5b4632"/><text x="'+(mx+6)+'" y="'+(my+29)+'" font-family="Nunito,sans-serif" font-size="7" font-weight="800" fill="#5b4632">'+(r+8)+String.fromCharCode(65+c2)+'</text>';}
 var s='<defs><linearGradient id="phDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3f2"/><stop offset="1" stop-color="#eef7fb"/></linearGradient></defs>'+
 '<rect width="680" height="340" fill="#eadcc0"/><rect x="0" y="0" width="680" height="16" fill="#d6c5a4"/><g stroke="#d9c9a8" stroke-width="2">'+[1,2,3,4,5,6].map(function(i){return '<path d="M'+(i*110)+' 16 V270"/>';}).join('')+'</g>'+
 '<rect x="26" y="50" width="196" height="186" rx="4" fill="#a8824e"/>'+mb+'<text x="124" y="42" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="12" fill="#5b4632">MAIL</text>'+
 '<rect x="520" y="40" width="130" height="232" fill="#5b4632"/><rect x="532" y="52" width="106" height="210" fill="url(#phDay)"/><path d="M532 230 h106 v32 h-106z" fill="#9fb59a"/><rect x="545" y="150" width="20" height="80" fill="#7a8a99" opacity=".6"/><path d="M585 52 V262" stroke="#5b4632" stroke-width="5"/><rect x="574" y="150" width="6" height="24" rx="3" fill="#c9a96b"/>'+
 
 '<rect x="0" y="270" width="680" height="70" fill="#7d5a3c"/><g stroke="#6a4b31" stroke-width="1.2">'+[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16].map(function(i){return '<path d="M'+(i*42)+' 270 L'+(i*42-20)+' 340"/>';}).join('')+'</g>'+
 '<g transform="translate(470,214)"><path d="M-18 40 h36 l-5 24 h-26z" fill="#8a5a3a"/><path d="M0 40 q-26 -24 -18 -60 q14 18 18 46 q6 -40 28 -50 q2 34 -26 64z" fill="#3f8a4c"/></g>'+'<rect x="400" y="160" width="60" height="26" rx="4" fill="#3b2a1d"/><text x="430" y="178" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="10" fill="#e9dcc0">LOBBY</text>'+
 neighbor(290,292,1.0,{sk:['#e0b48c','#c49470'],top:['#b5763c','#97602d'],pants:['#4a4f5c','#3a3f4b'],shoes:'#2c2c2c',letters:true,hair:'<path d="M-14 -178 q-2 -21 14 -21 q16 0 14 21 q-6 -8 -14 -9 q-8 1 -14 9z" fill="#9a9a9a"/><circle cx="0" cy="-200" r="7" fill="#9a9a9a"/>',glasses:true})+
 neighbor(370,292,1.04,{sk:['#8e5f3f','#744b30'],top:['#6c7a89','#566373'],pants:['#2c3e50','#22313f'],shoes:'#3a2418',hair:'<path d="M-13 -181 q0 -15 13 -15 q13 0 13 15 q-6 -6 -13 -6 q-7 0 -13 6z" fill="#1d1410"/><path d="M-14 -184 q14 -14 28 0 v4 h-28z" fill="#b03a2e"/>'})+
 '<g transform="translate(-60,-30)"><path d="M300 52 h82 q10 0 10 10 v30 q0 10 -10 10 h-44 l-14 14 v-14 h-24 q-10 0 -10 -10 v-30 q0 -10 10 -10z" fill="#fff" stroke="#4A5A80" stroke-width="2.5"/><g fill="#9FB0D6"><circle cx="325" cy="77" r="5"><animate attributeName="opacity" values=".3;1;.3" dur="1.2s" repeatCount="indefinite"/></circle><circle cx="341" cy="77" r="5"><animate attributeName="opacity" values=".3;1;.3" dur="1.2s" begin=".2s" repeatCount="indefinite"/></circle><circle cx="357" cy="77" r="5"><animate attributeName="opacity" values=".3;1;.3" dur="1.2s" begin=".4s" repeatCount="indefinite"/></circle></g></g>'+
 you(120,300,.92,{pack:true});
 return wrap(s,'The lobby of your building. Two neighbors stand by the mailboxes and talk: an older woman with gray hair and glasses, holding letters, and a man in a red cap. You walk past with your backpack.');}
var S={elev:elev,apt:apt,park:park,dinner:dinner,lobby:lobby};
window.PH_ART={calm:false,scene:function(id,g){return (S[id]||apt)(g);},
 face:function(who,g){var sk=SK[who==='alex'?'alex':who]||SK.you,bg=who==='leo'?'#3b7d72':who==='dee'?'#9b5de5':'#3aa6a6',hair;
  if(who==='leo')hair='<path d="M9 22 Q8 7 23 8 Q36 9 35 22 Q30 14 22 14 Q15 16 9 22 Z" fill="#7a4e26"/>';
  else if(who==='dee')hair='<path d="M9 22 Q10 9 22 9 Q34 9 35 22 Q30 15 22 15 Q14 15 9 22 Z" fill="#120b08"/><circle cx="22" cy="7" r="5" fill="#120b08"/>';
  else hair={m:'<path d="M9 21 Q9 8 22 8 Q35 8 35 21 Q30 14 22 14 Q14 14 9 21 Z" fill="#1a120d"/>',f:'<path d="M8 26 Q6 8 22 8 Q38 8 36 26 L38 36 Q32 30 32 22 Q28 14 22 14 Q16 14 12 22 Q12 30 6 36 Z" fill="#3b2314"/>',n:'<g fill="#5a3a8a"><circle cx="12" cy="14" r="6"/><circle cx="20" cy="9" r="6"/><circle cx="28" cy="10" r="6"/><circle cx="34" cy="16" r="6"/></g>'}[g||'n'];
  return '<svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true"><circle cx="22" cy="22" r="21" fill="'+bg+'"/><circle cx="22" cy="24" r="13" fill="'+sk[0]+'"/>'+hair+'<path d="M17 24 h3 M24 24 h3" stroke="#2b1a10" stroke-width="2" stroke-linecap="round"/><path d="M18 30 Q22 33 26 30" fill="none" stroke="#7a2e24" stroke-width="2" stroke-linecap="round"/></svg>';},
 pick:function(g){return '<svg viewBox="-60 -215 120 225" width="110" height="200" aria-hidden="true">'+alex(g,0,0,1)+'</svg>';}};
})();

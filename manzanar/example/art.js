/* Farewell to Manzanar, Ch. 1 — example page art. Original flat SVG, muted palette. */
(function(){
var A={};
function S(w,h,body,label){return '<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+(label||'')+'" xmlns="http://www.w3.org/2000/svg">'+body+'</svg>';}
/* small reusable people */
function person(x,y,o){o=o||{};var s=o.s||1,c=o.coat||'#3d5a80',sk=o.skin||'#d9a87c',h=o.hair||'#2b2118';
 var arm=o.wave?'<path d="M'+(x+7*s)+' '+(y-30*s)+' l'+(12*s)+' '+(-16*s)+'" stroke="'+c+'" stroke-width="'+(5*s)+'" stroke-linecap="round"/><circle cx="'+(x+20*s)+'" cy="'+(y-47*s)+'" r="'+(3*s)+'" fill="'+sk+'"/>':'<path d="M'+(x+7*s)+' '+(y-30*s)+' l'+(5*s)+' '+(16*s)+'" stroke="'+c+'" stroke-width="'+(5*s)+'" stroke-linecap="round"/>';
 return '<g>'+
 '<rect x="'+(x-5*s)+'" y="'+(y-14*s)+'" width="'+(4*s)+'" height="'+(14*s)+'" fill="'+(o.leg||'#2c2c34')+'"/><rect x="'+(x+1*s)+'" y="'+(y-14*s)+'" width="'+(4*s)+'" height="'+(14*s)+'" fill="'+(o.leg||'#2c2c34')+'"/>'+
 (o.dress?'<path d="M'+(x-9*s)+' '+(y-10*s)+' L'+(x-6*s)+' '+(y-36*s)+' L'+(x+6*s)+' '+(y-36*s)+' L'+(x+9*s)+' '+(y-10*s)+' Z" fill="'+c+'"/>':'<rect x="'+(x-7*s)+'" y="'+(y-36*s)+'" width="'+(14*s)+'" height="'+(23*s)+'" rx="'+(3*s)+'" fill="'+c+'"/>')+
 '<path d="M'+(x-7*s)+' '+(y-30*s)+' l'+(-5*s)+' '+(15*s)+'" stroke="'+c+'" stroke-width="'+(5*s)+'" stroke-linecap="round"/>'+arm+
 '<circle cx="'+x+'" cy="'+(y-43*s)+'" r="'+(7*s)+'" fill="'+sk+'"/>'+
 (o.hat?'<ellipse cx="'+x+'" cy="'+(y-48*s)+'" rx="'+(11*s)+'" ry="'+(2.5*s)+'" fill="#26262b"/><rect x="'+(x-7*s)+'" y="'+(y-57*s)+'" width="'+(14*s)+'" height="'+(9*s)+'" rx="'+(3*s)+'" fill="#26262b"/><rect x="'+(x-7*s)+'" y="'+(y-51*s)+'" width="'+(14*s)+'" height="'+(2*s)+'" fill="#5a4a3a"/>':'<path d="M'+(x-7*s)+' '+(y-44*s)+' q'+(7*s)+' '+(-12*s)+' '+(14*s)+' 0 q'+(-2*s)+' '+(-4*s)+' '+(-7*s)+' '+(-5*s)+' q'+(-5*s)+' '+(1*s)+' '+(-7*s)+' '+(5*s)+'Z" fill="'+h+'"/>')+
 '</g>';}
function sea(y,w,h){var s='<rect x="0" y="'+y+'" width="'+w+'" height="'+(h-y)+'" fill="#5f8fa3"/><rect x="0" y="'+y+'" width="'+w+'" height="6" fill="#7fa9bb"/>';
 for(var i=0;i<14;i++){var yy=y+14+(i%5)*((h-y-20)/5),xx=(i*97)%w;s+='<path d="M'+xx+' '+yy+' q10 -5 20 0 t20 0" stroke="#8fb8c9" stroke-width="2" fill="none" opacity=".8"/>';}return s;}
function gull(x,y,s){s=s||1;return '<path d="M'+x+' '+y+' q'+(5*s)+' '+(-6*s)+' '+(10*s)+' 0 q'+(5*s)+' '+(-6*s)+' '+(10*s)+' 0" stroke="#3a4650" stroke-width="'+(1.6*s)+'" fill="none"/>';}
function boat(x,y,s,o){o=o||{};s=s||1;return '<g>'+
 '<path d="M'+x+' '+y+' l'+(110*s)+' 0 l'+(-12*s)+' '+(18*s)+' l'+(-88*s)+' 0 Z" fill="#f6f3ea" stroke="#8a8170" stroke-width="'+(1.2*s)+'"/>'+
 '<rect x="'+(x+6*s)+'" y="'+(y+3*s)+'" width="'+(96*s)+'" height="'+(3*s)+'" fill="#b2442f"/>'+
 '<rect x="'+(x+48*s)+'" y="'+(y-22*s)+'" width="'+(34*s)+'" height="'+(22*s)+'" fill="#ece6d6" stroke="#8a8170" stroke-width="'+s+'"/>'+
 '<rect x="'+(x+53*s)+'" y="'+(y-17*s)+'" width="'+(9*s)+'" height="'+(7*s)+'" fill="#7fa9bb"/><rect x="'+(x+67*s)+'" y="'+(y-17*s)+'" width="'+(9*s)+'" height="'+(7*s)+'" fill="#7fa9bb"/>'+
 '<rect x="'+(x+30*s)+'" y="'+(y-52*s)+'" width="'+(2.5*s)+'" height="'+(52*s)+'" fill="#6b5a45"/>'+
 '<path d="M'+(x+31*s)+' '+(y-48*s)+' L'+(x+8*s)+' '+(y-4*s)+'" stroke="#6b5a45" stroke-width="'+s+'"/>'+
 '<path d="M'+(x+31*s)+' '+(y-48*s)+' L'+(x+100*s)+' '+(y-4*s)+'" stroke="#6b5a45" stroke-width="'+s+'"/>'+
 (o.net?'<path d="M'+(x+10*s)+' '+(y-1*s)+' q'+(10*s)+' '+(-12*s)+' '+(22*s)+' 0" fill="#9a8a5c"/><path d="M'+(x+12*s)+' '+(y-3*s)+' l'+(18*s)+' 0 M'+(x+15*s)+' '+(y-7*s)+' l'+(12*s)+' 0" stroke="#6d6040" stroke-width="'+(.8*s)+'"/>':'')+
 (o.name?'<text x="'+(x+14*s)+'" y="'+(y+14*s)+'" font-size="'+(7*s)+'" font-family="Georgia,serif" fill="#3a4650">'+o.name+'</text>':'')+
 '</g>';}
function lion(x,y){return '<g class="lion" data-lion="1" style="cursor:pointer"><circle cx="'+x+'" cy="'+y+'" r="9" fill="#c98a2e"/><circle cx="'+x+'" cy="'+y+'" r="5.5" fill="#f0c36a"/><circle cx="'+(x-2)+'" cy="'+(y-1)+'" r=".9" fill="#222"/><circle cx="'+(x+2)+'" cy="'+(y-1)+'" r=".9" fill="#222"/><path d="M'+(x-1.5)+' '+(y+2)+' q1.5 1.2 3 0" stroke="#222" stroke-width=".7" fill="none"/></g>';}

/* ---------- section scenes 600x250 ---------- */
A.p1=S(600,250,
 '<defs><linearGradient id="sk1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9cfe0"/><stop offset="1" stop-color="#e5f0ec"/></linearGradient></defs>'+
 '<rect width="600" height="250" fill="url(#sk1)"/><circle cx="510" cy="48" r="24" fill="#f6dc8a"/><circle cx="510" cy="48" r="32" fill="#f6dc8a" opacity=".25"/>'+
 '<path d="M0 120 q60 -28 130 -6 q70 -26 150 2 l0 10 l-280 0Z" fill="#9bb2a2"/><path d="M380 124 q70 -20 220 -8 l0 10 l-220 0Z" fill="#a9bdae"/>'+
 sea(124,600,250)+
 boat(380,123,.35)+boat(440,121,.28)+boat(330,125,.3)+
 '<rect x="0" y="178" width="250" height="14" fill="#8a6a48"/><rect x="0" y="176" width="250" height="4" fill="#a8845c"/>'+
 [12,62,112,162,212].map(function(x){return '<rect x="'+x+'" y="190" width="9" height="60" fill="#6e5236"/>';}).join('')+
 '<rect x="30" y="160" width="22" height="16" fill="#7a6a50"/><rect x="34" y="150" width="14" height="10" fill="#7a6a50"/>'+
 boat(250,186,1.45,{net:1,name:'Nereid'})+
 person(316,184,{s:.85,coat:'#8f2f2a',leg:'#2a2a2a',hat:0})+
 person(286,184,{s:.7,coat:'#5f6f78'})+person(375,184,{s:.7,coat:'#7a6a4a'})+
 gull(120,60)+gull(150,44,.8)+gull(420,80,.7)+gull(250,30,.9)+lion(578,236),
 'Papa\'s white fishing boat leaves the harbor on a clear Sunday');

A.p2=S(600,250,
 '<rect width="600" height="250" fill="#dbe9ee"/><circle cx="90" cy="52" r="20" fill="#f6dc8a"/>'+
 sea(110,600,190)+
 [150,185,220,255,290,325,360,395].map(function(x,i){return boat(x,108-(i%2),.12);}).join('')+
 '<path d="M0 180 q150 -14 300 0 t300 0 l0 70 l-600 0Z" fill="#e8d7b0"/><path d="M0 196 q150 -8 300 0 t300 0" stroke="#d3bd8f" stroke-width="3" fill="none"/>'+
 '<rect x="470" y="128" width="110" height="58" fill="#b9a48a"/><rect x="470" y="120" width="110" height="10" fill="#8e7458"/><rect x="490" y="146" width="18" height="40" fill="#6e5236"/><rect x="520" y="142" width="44" height="14" fill="#efe3c8"/><text x="524" y="152" font-size="8" font-family="Arial" fill="#6e5236">FISH CO.</text>'+
 person(110,232,{dress:1,coat:'#7b5ea7',wave:1})+person(150,232,{dress:1,coat:'#2f6f6a',wave:1})+person(190,232,{dress:1,coat:'#b65a3c'})+person(230,232,{s:.7,dress:1,coat:'#d89a3a',wave:1})+person(70,232,{dress:1,coat:'#556b8f'})+
 '<g>'+person(440,226,{coat:'#55606e',wave:1})+'<path d="M452 214 l14 -2 M452 222 l12 2" stroke="#55606e" stroke-width="2"/></g>'+
 '<path d="M418 170 q6 -10 14 -2" stroke="#7a6a50" stroke-width="2" fill="none" stroke-dasharray="3 3"/>'+gull(300,60)+gull(330,72,.7),
 'Women on the shore watch a line of white boats on the horizon; a man runs from the fish factory');

A.p3=S(600,250,
 '<rect width="600" height="250" fill="#2b2f3a"/><rect y="200" width="600" height="50" fill="#4a3a2c"/>'+
 [0,60,120,180,240,300,360,420,480,540].map(function(x){return '<rect x="'+x+'" y="200" width="58" height="50" fill="none" stroke="#3a2c20" stroke-width="2"/>';}).join('')+
 '<rect x="430" y="40" width="110" height="90" fill="#1c2233" stroke="#6b5a45" stroke-width="6"/><path d="M485 40 v90 M430 85 h110" stroke="#6b5a45" stroke-width="4"/><circle cx="510" cy="62" r="11" fill="#e9e3c5"/><circle cx="515" cy="59" r="10" fill="#1c2233"/>'+
 [455,470,500,525].map(function(x,i){return '<circle cx="'+x+'" cy="'+(100+i*6%17)+'" r="1.2" fill="#e9e3c5"/>';}).join('')+
 '<rect x="120" y="90" width="150" height="112" rx="6" fill="#3a3a3f"/><rect x="132" y="108" width="126" height="70" rx="4" fill="#1a1a1d"/><rect x="180" y="40" width="26" height="52" fill="#3a3a3f"/>'+
 '<path d="M150 178 q10 -40 25 -20 q8 -38 22 -8 q12 -34 22 0 q14 -28 22 28Z" fill="#e8742a"/><path d="M165 178 q8 -24 18 -10 q8 -26 16 0 q10 -20 16 10Z" fill="#f6c24a"/>'+
 '<g transform="rotate(-18 300 150)"><rect x="262" y="120" width="70" height="46" fill="#f4f1ea" stroke="#999" stroke-width="1"/><circle cx="297" cy="143" r="12" fill="#c8312c"/><path d="M262 166 l-6 0" stroke="#999"/></g>'+
 '<path d="M256 162 q-10 6 -22 4" stroke="#e8742a" stroke-width="3" fill="none"/>'+
 '<g transform="rotate(14 228 150)"><rect x="210" y="128" width="36" height="46" fill="#efe6cf"/><path d="M215 138h26M215 146h24M215 154h22M215 162h18" stroke="#9a8a6a" stroke-width="1.5"/></g>'+
 '<path d="M220 176 q4 -14 10 -6 q4 -12 10 4" fill="#f6c24a"/>'+
 '<path d="M370 202 l0 -70 q0 -24 24 -26 l0 0 q20 2 22 26 l0 70Z" fill="#8f2f2a"/><circle cx="392" cy="92" r="17" fill="#d9a87c"/><path d="M376 86 q16 -16 32 0 q-4 -10 -16 -10 q-12 0 -16 10Z" fill="#2b2118"/><path d="M384 98 q8 4 16 0" stroke="#2b2118" stroke-width="2.5" fill="none"/>'+
 '<path d="M372 140 q-40 0 -66 0" stroke="#8f2f2a" stroke-width="11" stroke-linecap="round"/><circle cx="302" cy="140" r="6" fill="#d9a87c"/>'+
 '<path d="M0 0h600v250H0z" fill="#f6a648" opacity=".06"/>',
 'At night Papa holds a flag over the fire in the stove; papers burn');

A.p4=S(600,250,
 '<rect width="600" height="250" fill="#cfd9df"/><rect y="200" width="600" height="50" fill="#9aa48e"/>'+
 '<rect x="60" y="100" width="220" height="100" fill="#e9dfc9"/><path d="M48 104 L170 40 L292 104Z" fill="#8a5a44"/><rect x="150" y="140" width="34" height="60" fill="#6e5236"/><rect x="85" y="125" width="40" height="34" fill="#9cc0cf" stroke="#6e5236" stroke-width="4"/><rect x="210" y="125" width="40" height="34" fill="#9cc0cf" stroke="#6e5236" stroke-width="4"/>'+
 '<path d="M230 60 L240 4 L250 60 M234 40 L246 40 M232 50 L248 50 M236 28 L244 28" stroke="#4a4a52" stroke-width="2.5" fill="none"/><path d="M240 4 l-20 -2 M240 4 l20 -2" stroke="#4a4a52" stroke-width="1.5"/>'+
 '<path d="M240 16 q14 -6 22 0 M240 16 q20 -12 34 0" stroke="#4a6b8a" stroke-width="1.5" fill="none" opacity=".7"/>'+
 '<rect x="300" y="160" width="40" height="30" fill="#b48a5a"/><rect x="345" y="170" width="30" height="20" fill="#a07a4a"/><path d="M300 160 l10 -10 l30 0 l0 10" fill="#c79c6a"/>'+
 '<path d="M310 196 l14 -6 l10 8 M352 198 l16 -4 M290 194 l12 2" stroke="#efe6cf" stroke-width="4"/>'+
 person(420,212,{s:1.25,coat:'#4b4f56',hat:1,leg:'#2b2d31'})+person(480,212,{s:1.25,coat:'#5a5e63',hat:1,leg:'#2b2d31'})+
 '<rect x="434" y="164" width="34" height="22" rx="3" fill="#6b4a30"/><circle cx="444" cy="175" r="5" fill="#d9c9a0"/><rect x="452" y="170" width="12" height="3" fill="#d9c9a0"/><rect x="452" y="176" width="12" height="3" fill="#d9c9a0"/>'+
 person(560,212,{s:.9,dress:1,coat:'#7b5ea7'})+person(585,212,{s:.6,coat:'#2f6f6a'}),
 'Two FBI men in hats and long coats carry a radio out of a house with a tall antenna; boxes and papers on the ground');

A.p5=S(600,250,
 '<rect width="600" height="250" fill="#d8cdb8"/><rect y="205" width="600" height="45" fill="#8a7458"/>'+
 '<rect x="40" y="30" width="150" height="176" fill="#6e5236"/><rect x="52" y="42" width="126" height="164" fill="#f1e8d2"/><rect x="190" y="30" width="18" height="176" fill="#5a4230"/>'+
 person(115,205,{s:.9,dress:1,coat:'#7b5ea7'})+person(150,205,{s:.6,dress:1,coat:'#d89a3a'})+person(80,205,{s:.8,coat:'#556b8f'})+
 '<g>'+person(300,212,{s:1.75,coat:'#8f2f2a',leg:'#2a2a2a'})+'</g>'+
 person(410,212,{s:1.35,coat:'#4b4f56',hat:1})+person(470,212,{s:1.35,coat:'#5a5e63',hat:1})+
 '<path d="M318 110 l40 0" stroke="#3a4650" stroke-width="3" stroke-dasharray="6 5"/><path d="M356 104 l8 6 l-8 6" stroke="#3a4650" stroke-width="3" fill="none"/>'+
 '<rect x="520" y="40" width="60" height="80" fill="#9cc0cf" stroke="#6e5236" stroke-width="6"/>',
 'Papa, tall, walks out first; two FBI men in hats walk behind him');

A.p6=S(600,250,
 '<rect width="600" height="250" fill="#c9c3b6"/><rect y="200" width="600" height="50" fill="#7c6a54"/>'+
 '<rect x="440" y="36" width="110" height="96" fill="#8aa0ad" stroke="#6e5236" stroke-width="6"/><path d="M495 36v96M440 84h110" stroke="#6e5236" stroke-width="4"/>'+
 [455,470,490,510,530,540,465,520].map(function(x,i){return '<path d="M'+x+' '+(44+i*11%80)+' l-3 9" stroke="#d6e4ea" stroke-width="1.5"/>';}).join('')+
 '<rect x="300" y="150" width="120" height="10" fill="#6e5236"/><rect x="310" y="160" width="8" height="42" fill="#6e5236"/><rect x="402" y="160" width="8" height="42" fill="#6e5236"/>'+
 '<g transform="rotate(-6 360 140)"><rect x="326" y="124" width="70" height="26" fill="#efe9da" stroke="#999"/><rect x="332" y="128" width="58" height="5" fill="#3a3a3a"/><path d="M332 138h50M332 143h56" stroke="#888" stroke-width="1.5"/></g>'+
 '<rect x="140" y="120" width="70" height="10" fill="#6e5236"/><rect x="146" y="130" width="7" height="72" fill="#6e5236"/><rect x="198" y="130" width="7" height="72" fill="#6e5236"/><rect x="140" y="64" width="10" height="66" fill="#6e5236"/>'+
 '<path d="M152 122 q22 -56 44 0Z" fill="#3a6b5e"/><circle cx="174" cy="72" r="16" fill="#d9a87c"/><path d="M158 68 q16 -18 32 0 q-4 -12 -16 -12 q-12 0 -16 12Z" fill="#2b2118"/>'+
 '<path d="M164 84 q10 -8 20 0" stroke="#d9a87c" stroke-width="7" stroke-linecap="round"/><path d="M162 78 l2 10 M188 78 l-1 10" stroke="#7fb4d2" stroke-width="2.5" stroke-linecap="round"/>'+
 '<path d="M160 120 l0 40 l30 0 l0 -40" fill="#3a6b5e"/>'+
 person(222,200,{s:.85,dress:1,coat:'#d89a3a'})+'<path d="M214 172 l-20 -4" stroke="#d89a3a" stroke-width="4" stroke-linecap="round"/>',
 'Mama sits and cries; a little girl holds her legs; a newspaper lies on the table');

A.before=S(600,250,
 '<rect width="600" height="250" fill="#b9d3df"/>'+
 '<path d="M600 0 L470 0 Q440 30 452 70 Q438 110 470 150 Q480 200 520 250 L600 250Z" fill="#cdbf95"/>'+
 '<path d="M470 0 Q440 30 452 70 Q438 110 470 150 Q480 200 520 250" stroke="#a8946a" stroke-width="3" fill="none"/>'+
 '<circle cx="478" cy="178" r="7" fill="#c8312c"/><text x="490" y="182" font-size="15" font-family="Nunito,Arial" font-weight="800" fill="#22301f">Long Beach</text><text x="500" y="122" font-size="13" font-family="Nunito,Arial" fill="#3a4a3a">CALIFORNIA</text>'+
 '<path d="M40 190 l10 -4 l8 6 l14 2 l6 8 l-12 4 l-14 -4Z" fill="#cdbf95"/><path d="M22 176 l8 -3 l5 5 l-6 4Z" fill="#cdbf95"/>'+
 '<circle cx="48" cy="186" r="6" fill="#1f4d38"/><text x="20" y="222" font-size="15" font-family="Nunito,Arial" font-weight="800" fill="#22301f">Pearl Harbor, Hawaii</text>'+
 '<path d="M64 180 Q260 90 468 174" stroke="#22301f" stroke-width="2.5" fill="none" stroke-dasharray="8 7"/><text x="220" y="112" font-size="14" font-family="Nunito,Arial" fill="#22301f">about 4,000 km</text>'+
 '<text x="200" y="40" font-size="20" font-family="Nunito,Arial" font-weight="800" fill="#2c5468" letter-spacing="4">PACIFIC OCEAN</text>'+
 [80,140,300,360,250,410].map(function(x,i){return '<path d="M'+x+' '+(70+i*23%90)+' q8 -4 16 0 t16 0" stroke="#e4f0f4" stroke-width="2" fill="none"/>';}).join(''),
 'Map: Pearl Harbor in Hawaii and Long Beach in California, across the Pacific Ocean');

/* ---------- word pictures 200x160 ---------- */
var W={};
W.harbor=S(200,160,'<rect width="200" height="160" fill="#cfe3ea"/>'+sea(80,200,160)+'<path d="M0 60 Q40 40 70 80 L0 80Z M200 60 Q160 40 130 80 L200 80Z" fill="#9bb2a2"/><rect x="88" y="88" width="34" height="8" fill="#8a6a48"/>'+boat(60,110,.55)+boat(110,128,.4)+'<rect x="150" y="30" width="10" height="50" fill="#efe9da"/><rect x="147" y="26" width="16" height="8" fill="#c8312c"/>','harbor');
W.horizon=S(200,160,'<rect width="200" height="160" fill="#f3e3c4"/><circle cx="100" cy="84" r="26" fill="#f2b45a"/><rect y="84" width="200" height="76" fill="#5f8fa3"/><path d="M0 84 H200" stroke="#c8312c" stroke-width="2.5" stroke-dasharray="7 5"/>'+gull(40,50)+boat(140,82,.12)+'<path d="M20 110 q10 -5 20 0 t20 0 M120 130 q10 -5 20 0 t20 0" stroke="#8fb8c9" stroke-width="2" fill="none"/>','horizon');
W.crew=S(200,160,'<rect width="200" height="160" fill="#cfe3ea"/>'+sea(110,200,160)+boat(20,118,1.5)+person(70,116,{s:.6,coat:'#8f2f2a'})+person(95,116,{s:.55,coat:'#5f6f78'})+person(120,116,{s:.55,coat:'#7a6a4a'})+person(145,116,{s:.55,coat:'#3d5a80'}),'crew');
W.citizen=S(200,160,'<rect width="200" height="160" fill="#eef1e6"/><rect x="40" y="34" width="70" height="96" rx="6" fill="#1f3c6b"/><rect x="48" y="42" width="54" height="80" rx="3" fill="none" stroke="#d6b45a" stroke-width="2"/><circle cx="75" cy="70" r="13" fill="none" stroke="#d6b45a" stroke-width="2"/><text x="56" y="108" font-size="9" font-family="Arial" fill="#d6b45a">PASSPORT</text>'+person(150,140,{s:1.2,coat:'#2f6f6a',wave:1}),'citizen');
W.contract=S(200,160,'<rect width="200" height="160" fill="#efe6cf"/><rect x="50" y="16" width="100" height="128" fill="#fffdf6" stroke="#8a8170" stroke-width="2"/><text x="70" y="34" font-size="11" font-family="Georgia,serif" font-weight="700" fill="#3a3a3a">CONTRACT</text><path d="M60 46h80M60 56h76M60 66h80M60 76h70M60 86h78" stroke="#a89f88" stroke-width="2"/><path d="M60 118 q8 -10 14 0 t14 -2" stroke="#1f3c6b" stroke-width="2" fill="none"/><path d="M104 118 q6 -12 12 0 q6 8 14 -4" stroke="#8f2f2a" stroke-width="2" fill="none"/><path d="M58 124h36M102 124h38" stroke="#3a3a3a"/><rect x="132" y="96" width="44" height="6" rx="2" transform="rotate(-35 150 100)" fill="#d4a12a"/>','contract');
W.suspicious=S(200,160,'<rect width="200" height="160" fill="#e3e6ea"/>'+person(70,150,{s:2,coat:'#4b4f56',hat:1})+'<path d="M58 60 l10 2 M74 62 l10 -2" stroke="#222" stroke-width="2"/><circle cx="140" cy="70" r="22" fill="#cfe3ea" opacity=".7" stroke="#6b5a45" stroke-width="6"/><rect x="152" y="86" width="8" height="34" rx="3" transform="rotate(-35 156 103)" fill="#6b5a45"/><text x="132" y="78" font-size="22" font-family="Arial" font-weight="800" fill="#4b4f56">?</text>','suspicious');
W.arrest=S(200,160,'<rect width="200" height="160" fill="#e3e6ea"/>'+person(70,150,{s:1.9,coat:'#8f2f2a'})+person(140,150,{s:1.9,coat:'#4b4f56',hat:1})+'<circle cx="104" cy="104" r="8" fill="none" stroke="#9aa0a6" stroke-width="3"/><circle cx="120" cy="104" r="8" fill="none" stroke="#9aa0a6" stroke-width="3"/>','arrest');
W.dignity=S(200,160,'<rect width="200" height="160" fill="#eef1e6"/><line x1="100" y1="10" x2="100" y2="150" stroke="#ccc" stroke-width="2"/>'+person(50,150,{s:2.1,coat:'#8f2f2a'})+'<g transform="rotate(25 150 150)">'+person(150,160,{s:1.6,coat:'#8a8a8a'})+'</g><path d="M128 20 l44 44 M172 20 l-44 44" stroke="#c0392b" stroke-width="6" stroke-linecap="round"/><path d="M30 24 l8 8 l14 -16" stroke="#1c7a3e" stroke-width="5" fill="none" stroke-linecap="round"/>','dignity: standing tall and calm vs giving up');
A.word=W;
A.lion=lion;
window.MZ_ART=A;
})();

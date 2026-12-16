/* penthouse/art.js — T-600 (Dec 2026). Flat SVG drawings for The Penthouse. No emoji as pictures.
   PH_ART.scene(id, g) → big scene; PH_ART.face(who, g) → round head for meters; PH_ART.alex(g, x, y, s) → Alex figure. g = 'm' | 'f' | 'n'. */
(function(){
var SK={you:'#C98E62',leo:'#E8B48C',alex:'#B9825C',dee:'#8D5A3B'};
function you(x,y,s){s=s||1;return '<g transform="translate('+x+','+y+') scale('+s+')">'+
 '<ellipse cx="0" cy="250" rx="62" ry="9" fill="#000" opacity=".22"/>'+
 '<rect x="-36" y="110" width="30" height="140" rx="10" fill="#2F4A7A"/><rect x="4" y="110" width="30" height="140" rx="10" fill="#2F4A7A"/>'+
 '<path d="M-48 -8 Q0 -36 48 -8 L56 128 L-56 128 Z" fill="#E36F4C"/><path d="M-26 -8 L0 30 L26 -8" fill="none" stroke="#B5523A" stroke-width="4"/>'+
 '<rect x="-11" y="-46" width="22" height="30" fill="'+SK.you+'"/><circle cx="0" cy="-76" r="42" fill="'+SK.you+'"/>'+
 '<path d="M-43 -82 Q-39 -128 1 -126 Q43 -124 43 -86 Q21 -102 1 -100 Q-23 -102 -43 -82 Z" fill="#2A1C16"/>'+
 '<circle cx="-15" cy="-72" r="4" fill="#1B1210"/><circle cx="15" cy="-72" r="4" fill="#1B1210"/><path d="M-11 -54 Q0 -48 11 -54" fill="none" stroke="#7A4A30" stroke-width="3" stroke-linecap="round"/></g>';}
function leo(x,y,s,wave){s=s||1;return '<g transform="translate('+x+','+y+') scale('+s+')">'+
 '<ellipse cx="0" cy="250" rx="70" ry="10" fill="#000" opacity=".22"/>'+
 '<rect x="-40" y="90" width="34" height="160" rx="10" fill="#1F2533"/><rect x="4" y="90" width="34" height="160" rx="10" fill="#1F2533"/>'+
 '<path d="M-60 -40 Q0 -74 60 -40 L68 110 L-68 110 Z" fill="#3F7F78"/>'+
 '<path d="M-40 -48 Q0 -10 40 -48 L44 -20 Q0 20 -44 -20 Z" fill="#F5B342"/><path d="M34 -24 L50 50" stroke="#F5B342" stroke-width="16" stroke-linecap="round"/>'+
 '<rect x="-12" y="-88" width="24" height="34" fill="'+SK.leo+'"/><circle cx="0" cy="-122" r="46" fill="'+SK.leo+'"/>'+
 '<path d="M-48 -128 Q-48 -180 2 -178 Q50 -176 48 -132 Q34 -150 14 -152 L-10 -142 Q-32 -150 -48 -128 Z" fill="#8A5A2B"/>'+
 '<path d="M-18 -120 Q-13 -126 -8 -120" fill="none" stroke="#2B1A10" stroke-width="3.5" stroke-linecap="round"/><path d="M10 -120 Q15 -126 20 -120" fill="none" stroke="#2B1A10" stroke-width="3.5" stroke-linecap="round"/>'+
 '<path d="M-18 -100 Q1 -84 20 -100" fill="#7A2E24"/>'+
 (wave?'<path d="M-60 -20 Q-94 -80 -84 -132" fill="none" stroke="#3F7F78" stroke-width="26" stroke-linecap="round"/><circle cx="-84" cy="-142" r="16" fill="'+SK.leo+'"/>'+
  '<rect x="-98" y="-150" width="28" height="14" rx="5" fill="#F4F1EA" stroke="#C9C2B4" stroke-width="2"/><line x1="-94" y1="-143" x2="-74" y2="-143" stroke="#C9C2B4" stroke-width="1.5"/>'
  :'<path d="M-60 -20 Q-74 30 -66 80" fill="none" stroke="#3F7F78" stroke-width="26" stroke-linecap="round"/><circle cx="-66" cy="90" r="16" fill="'+SK.leo+'"/><rect x="-80" y="82" width="28" height="14" rx="5" fill="#F4F1EA"/>')+
 '<path d="M68 50 L100 50 L108 140 L62 140 Z" fill="#9B5DE5"/><path d="M74 50 Q85 26 96 50" fill="none" stroke="#6E3FB0" stroke-width="4"/></g>';}
function alex(g,x,y,s,arm){s=s||1;var hair={m:'<path d="M-44 -128 Q-44 -176 2 -176 Q46 -174 44 -128 Q30 -146 2 -146 Q-26 -146 -44 -128 Z" fill="#1F1712"/>',
 f:'<path d="M-46 -120 Q-50 -178 2 -178 Q52 -176 48 -120 L54 -40 Q40 -50 36 -90 Q20 -150 0 -150 Q-20 -150 -36 -90 Q-40 -50 -54 -40 Z" fill="#3B2314"/>',
 n:'<path d="M-46 -118 Q-52 -170 0 -176 Q50 -172 46 -118 Q44 -96 40 -88 Q34 -140 0 -142 Q-34 -140 -40 -88 Q-44 -96 -46 -118 Z" fill="#5A3A8A"/><g fill="#5A3A8A"><circle cx="-36" cy="-150" r="14"/><circle cx="-12" cy="-168" r="14"/><circle cx="14" cy="-168" r="14"/><circle cx="36" cy="-150" r="14"/></g><circle cx="44" cy="-108" r="4" fill="#F5B342"/>'}[g||'n'];
 return '<g transform="translate('+x+','+y+') scale('+s+')">'+
 '<ellipse cx="0" cy="250" rx="62" ry="9" fill="#000" opacity=".22"/>'+
 '<rect x="-36" y="110" width="30" height="140" rx="10" fill="#2E8C8C"/><rect x="4" y="110" width="30" height="140" rx="10" fill="#2E8C8C"/>'+
 '<path d="M-52 -40 Q0 -70 52 -40 L58 128 L-58 128 Z" fill="#3AA6A6"/><path d="M-16 -44 L0 -14 L16 -44" fill="none" stroke="#1F7A7A" stroke-width="4"/><rect x="18" y="0" width="22" height="16" rx="3" fill="#F4F1EA"/>'+
 '<rect x="-11" y="-80" width="22" height="30" fill="'+SK.alex+'"/><circle cx="0" cy="-112" r="42" fill="'+SK.alex+'"/>'+hair+
 '<circle cx="-15" cy="-108" r="4" fill="#1B1210"/><circle cx="15" cy="-108" r="4" fill="#1B1210"/><path d="M-12 -90 Q0 -80 12 -90" fill="none" stroke="#6B3A24" stroke-width="3" stroke-linecap="round"/>'+
 (arm==='bag'?'<path d="M52 -20 Q78 30 70 70" fill="none" stroke="#3AA6A6" stroke-width="22" stroke-linecap="round"/><rect x="56" y="60" width="44" height="54" rx="6" fill="#C9A06A" stroke="#8B6B3E" stroke-width="2"/><path d="M66 64 L70 50 M86 64 L84 48" stroke="#4CAF50" stroke-width="4"/>':'')+
 '</g>';}
function dee(x,y,s){s=s||1;return '<g transform="translate('+x+','+y+') scale('+s+')">'+
 '<ellipse cx="0" cy="250" rx="62" ry="9" fill="#000" opacity=".22"/>'+
 '<rect x="-36" y="110" width="30" height="140" rx="10" fill="#3B3B58"/><rect x="4" y="110" width="30" height="140" rx="10" fill="#3B3B58"/>'+
 '<path d="M-52 -40 Q0 -70 52 -40 L58 128 L-58 128 Z" fill="#9B5DE5"/><rect x="-11" y="-80" width="22" height="30" fill="'+SK.dee+'"/><circle cx="0" cy="-112" r="42" fill="'+SK.dee+'"/>'+
 '<path d="M-44 -118 Q-44 -168 0 -166 Q44 -168 44 -118 Q30 -138 0 -140 Q-30 -138 -44 -118 Z" fill="#1F1712"/><circle cx="0" cy="-172" r="20" fill="#1F1712"/>'+
 '<circle cx="-15" cy="-108" r="4" fill="#120B08"/><circle cx="15" cy="-108" r="4" fill="#120B08"/><path d="M-12 -92 Q0 -82 12 -92" fill="none" stroke="#3E1E10" stroke-width="3" stroke-linecap="round"/>'+
 '<path d="M52 -10 Q90 40 120 70" fill="none" stroke="#C0392B" stroke-width="4"/></g>';}
function dog(x,y){return '<g transform="translate('+x+','+y+')"><ellipse cx="0" cy="40" rx="50" ry="6" fill="#000" opacity=".2"/><ellipse cx="0" cy="10" rx="40" ry="20" fill="#D9A066"/><circle cx="38" cy="-8" r="18" fill="#D9A066"/><path d="M28 -20 Q22 -36 34 -30 Z M44 -22 Q52 -38 54 -22 Z" fill="#A8743E"/><circle cx="44" cy="-10" r="3" fill="#2B1A10"/><circle cx="54" cy="-4" r="4" fill="#2B1A10"/><rect x="-30" y="22" width="10" height="20" fill="#C98E52"/><rect x="18" y="22" width="10" height="20" fill="#C98E52"/><path d="M-40 4 Q-60 -10 -56 -22" fill="none" stroke="#D9A066" stroke-width="7" stroke-linecap="round"/><rect x="24" y="2" width="22" height="5" rx="2" fill="#C0392B"/></g>';}
function wrap(inner,bg,label){return '<svg viewBox="0 0 800 460" role="img" aria-label="'+label+'" xmlns="http://www.w3.org/2000/svg"><rect width="800" height="460" fill="'+bg+'"/>'+inner+'</svg>';}
var S={
 elev:function(g){return wrap('<rect x="40" y="20" width="720" height="440" fill="#4B5068"/><g stroke="#5D6380" stroke-width="2"><line x1="40" y1="120" x2="760" y2="120"/><line x1="40" y1="220" x2="760" y2="220"/><line x1="40" y1="320" x2="760" y2="320"/></g><rect x="40" y="380" width="720" height="80" fill="#2D3142"/>'+
  '<rect x="80" y="32" width="160" height="44" rx="8" fill="#1B1E2A"/><text x="160" y="63" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="24" fill="#FF8F5A">▼ 2</text>'+
  '<g class="hs" data-hs="phbtn" tabindex="0" role="button" aria-label="The elevator buttons"><rect x="650" y="110" width="76" height="186" rx="10" fill="#2A2E3E" stroke="#8890AE" stroke-width="2"/><g fill="#C9CEE0"><circle cx="674" cy="142" r="10"/><circle cx="702" cy="142" r="10"/><circle cx="674" cy="172" r="10"/><circle cx="702" cy="172" r="10"/></g><text x="688" y="236" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="16" fill="#C9CEE0">PH</text><circle cx="688" cy="262" r="14" fill="#F5B342"/><text x="688" y="268" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="16" fill="#2A2E3E">L</text><circle cx="695" cy="255" r="3.5" fill="#B3261E" opacity=".85"/></g>'+
  you(250,210,.9)+leo(500,200,.92,true),'#3A3F52','Inside an elevator. You stand on the left. The elevator is going down. Your neighbor Leo, with a yellow scarf and a purple bag, waves. His hand has a white bandage.');},
 apt:function(g){return wrap('<rect width="800" height="300" fill="#F3D9B1"/><rect x="0" y="300" width="800" height="160" fill="#C77B4A"/><rect x="520" y="40" width="200" height="150" fill="#BFE3F2" stroke="#fff" stroke-width="8"/><line x1="620" y1="40" x2="620" y2="190" stroke="#fff" stroke-width="6"/><path d="M520 160 Q570 140 620 160 Q670 138 720 158 L720 190 L520 190 Z" fill="#7FB77E"/>'+
  '<rect x="60" y="250" width="380" height="90" rx="20" fill="#5B6FA8"/><rect x="60" y="210" width="380" height="60" rx="20" fill="#6F84BE"/><rect x="40" y="230" width="40" height="110" rx="14" fill="#5B6FA8"/><rect x="420" y="230" width="40" height="110" rx="14" fill="#5B6FA8"/>'+
  you(250,150,.78)+'<g transform="translate(300,150)"><rect x="-14" y="-30" width="34" height="58" rx="6" fill="#1E2433" stroke="#F5B342" stroke-width="3"/><rect x="-9" y="-22" width="24" height="38" rx="3" fill="#7FD3F5"/></g>'+
  '<rect x="560" y="280" width="200" height="16" fill="#EDE6DA"/><rect x="570" y="296" width="180" height="120" fill="#A9653C"/><g fill="#9AA0AE"><rect x="600" y="248" width="40" height="32" rx="4"/><rect x="646" y="254" width="36" height="26" rx="4"/></g>','#F3D9B1','Your apartment. You sit on a blue sofa with your phone. The kitchen behind you has dirty dishes.');},
 park:function(g){return wrap('<rect width="800" height="260" fill="#BFE3F2"/><circle cx="680" cy="70" r="36" fill="#FFD866"/><path d="M0 250 Q200 200 400 240 Q600 200 800 240 L800 460 L0 460 Z" fill="#6DBB6A"/><path d="M0 330 Q400 290 800 340 L800 380 Q400 330 0 370 Z" fill="#E8D8B8"/>'+
  '<g fill="#2F7A3E"><circle cx="90" cy="180" r="56"/><circle cx="150" cy="150" r="48"/><circle cx="720" cy="170" r="60"/></g><g fill="#6B4A2A"><rect x="110" y="200" width="16" height="70"/><rect x="714" y="200" width="16" height="70"/></g>'+
  '<g transform="translate(560,120)"><rect x="-10" y="20" width="20" height="100" fill="#8B5A2B"/><g stroke="#6B4A2A" stroke-width="6"><line x1="0" y1="20" x2="-40" y2="-20"/><line x1="0" y1="20" x2="40" y2="-20"/><line x1="0" y1="20" x2="40" y2="60"/><line x1="0" y1="20" x2="-40" y2="60"/></g></g>'+
  you(280,170,.78)+dee(500,180,.74)+dog(380,390),'#BFE3F2','Golden Gate Park on a sunny day. You stand on the path. A woman with a purple shirt holds a red leash. Her small brown dog runs to you.');},
 dinner:function(g){return wrap('<rect width="800" height="300" fill="#F3D9B1"/><rect x="0" y="300" width="800" height="160" fill="#C77B4A"/><rect x="0" y="292" width="460" height="16" fill="#EDE6DA"/><rect x="40" y="252" width="150" height="40" rx="4" fill="#3A3F4E"/><g fill="#E8603C"><circle cx="80" cy="272" r="10"/><circle cx="150" cy="272" r="10"/></g>'+
  '<g class="hs" data-hs="door" tabindex="0" role="button" aria-label="The front door"><rect x="560" y="60" width="160" height="300" fill="#8B5A2B" stroke="#5E3A18" stroke-width="5"/><circle cx="700" cy="220" r="8" fill="#F5B342"/>'+
  '<g transform="translate(600,352) rotate(-6)"><rect x="0" y="0" width="90" height="56" fill="#FFF6E0" stroke="#C9B48A" stroke-width="2"/><line x1="10" y1="16" x2="70" y2="16" stroke="#8A7A5A" stroke-width="3"/><line x1="10" y1="28" x2="60" y2="28" stroke="#8A7A5A" stroke-width="3"/><circle cx="78" cy="44" r="6" fill="#B3261E" opacity=".75"/></g></g>'+
  you(260,190,.82)+alex(g,430,190,.82,'bag'),'#F3D9B1','Your kitchen at seven o\'clock. Alex is home from work with a grocery bag. A piece of paper is on the floor under the front door, with a small red spot on one corner.');}
};
window.PH_ART={scene:function(id,g){return (S[id]||S.apt)(g);},alex:alex,
 face:function(who,g){var inner;
  if(who==='leo')inner='<circle cx="22" cy="24" r="13" fill="'+SK.leo+'"/><path d="M9 22 Q9 8 23 8 Q36 9 35 22 Q31 15 24 15 Q16 16 9 22 Z" fill="#8A5A2B"/>';
  else if(who==='dee')inner='<circle cx="22" cy="24" r="13" fill="'+SK.dee+'"/><path d="M9 22 Q10 9 22 9 Q34 9 35 22 Q30 15 22 15 Q14 15 9 22 Z" fill="#1F1712"/><circle cx="22" cy="7" r="6" fill="#1F1712"/>';
  else inner='<circle cx="22" cy="24" r="13" fill="'+SK.alex+'"/>'+({m:'<path d="M9 21 Q9 8 22 8 Q35 8 35 21 Q30 14 22 14 Q14 14 9 21 Z" fill="#1F1712"/>',f:'<path d="M8 26 Q6 8 22 8 Q38 8 36 26 L38 36 Q32 30 32 22 Q28 14 22 14 Q16 14 12 22 Q12 30 6 36 Z" fill="#3B2314"/>',n:'<g fill="#5A3A8A"><circle cx="12" cy="14" r="6"/><circle cx="20" cy="9" r="6"/><circle cx="28" cy="10" r="6"/><circle cx="34" cy="16" r="6"/></g>'})[g||'n'];
  return '<svg viewBox="0 0 44 44" width="44" height="44" aria-hidden="true"><circle cx="22" cy="22" r="21" fill="'+(who==='leo'?'#3F7F78':who==='dee'?'#9B5DE5':'#3AA6A6')+'"/>'+inner+'<circle cx="18" cy="25" r="1.6" fill="#2B1A10"/><circle cx="26" cy="25" r="1.6" fill="#2B1A10"/><path d="M17 30 Q22 34 27 30" fill="none" stroke="#7A2E24" stroke-width="2" stroke-linecap="round"/></svg>';},
 pick:function(g){return '<svg viewBox="-80 -200 160 460" width="110" height="170" aria-hidden="true">'+alex(g,0,0,.9)+'</svg>';}};
})();

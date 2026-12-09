/* readings/advice-101/art.js — T-509 (Nov 30 2026). Drawings for Dear Lion (ELD 101). Flat layered SVG, 2–3 tones per
   surface, muted palette. Word pictures 200×160, scenes 640×260. window.DL_ART[key]() returns an <svg> string.
   The person figure is the Dear Lion (ELD 103) figure from readings/advice/index.html, so both series look alike. */
(function () {
  var INK = '#221a33';
  function svg(vb, body, label) { return '<svg viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + (label || '') + '">' + body + '</svg>'; }
  var SK = { a: '#b07a52', b: '#8a5a3b', c: '#e2b48c', d: '#6b4430', e: '#d49a6a', f: '#f0c9a4' };
  /* Wen: long black ponytail, red hair tie, teal cardigan over a yellow shirt */
  var WEN = { skin: SK.f, hair: '#17110e', hairStyle: 'pony', tie: '#c0392b', shirt: '#2f7d7a', pants: '#3a3f5c' };
  function W(o) { var r = {}; for (var k in WEN) r[k] = WEN[k]; for (k in o) r[k] = o[k]; return r; }

  /* ---- one person, feet at (x,y); ~84 tall at s=1 ---- */
  function P(o) {
    var s = o.s || 1, sk = o.skin || SK.a, hr = o.hair || '#2b1d16', sh = o.shirt || '#6a4fa3', pa = o.pants || '#33415c', lx = o.look == 'l' ? -2 : o.look == 'r' ? 2 : 0, m = o.mood || 'happy', h = '';
    var arms = o.arms || 'down', A;
    if (arms == 'down') A = [[-15, -31], [15, -31]]; else if (arms == 'up') A = [[-21, -77], [21, -77]]; else if (arms == 'hold') A = [[-5, -40], [7, -40]];
    else if (arms == 'outR') A = [[-15, -31], [26, -50]]; else if (arms == 'outL') A = [[-26, -50], [15, -31]]; else if (arms == 'face') A = [[-6, -66], [6, -66]]; else A = arms;
    if (!o.sit) h += '<ellipse cx="0" cy="1" rx="15" ry="3.5" fill="rgba(0,0,0,.16)"/>';
    if (o.hairStyle == 'long') h += '<path d="M-12,-73 Q-15,-55 -11,-50 L11,-50 Q15,-55 12,-73Z" fill="' + hr + '"/>';
    if (o.hairStyle == 'hijab') h += '<path d="M-15,-70 Q-15,-88 0,-87 Q15,-88 15,-70 L17,-50 Q0,-44 -17,-50Z" fill="' + (o.scarf || '#2f6f6a') + '"/>';
    if (o.sit) { h += '<rect x="-9" y="-31" width="20" height="7.5" rx="3" fill="' + pa + '"/><rect x="5" y="-31" width="7.5" height="28" rx="3" fill="' + pa + '"/><ellipse cx="11" cy="-2" rx="6" ry="3" fill="#2a2430"/>'; }
    else {
      h += '<rect x="-9" y="-31" width="7.5" height="30" rx="3" fill="' + pa + '"/><rect x="1.5" y="-31" width="7.5" height="30" rx="3" fill="' + pa + '"/>';
      h += '<rect x="1.5" y="-31" width="3" height="30" fill="rgba(0,0,0,.12)"/>';
      h += '<ellipse cx="-6" cy="-1.5" rx="6" ry="3.2" fill="#2a2430"/><ellipse cx="6" cy="-1.5" rx="6" ry="3.2" fill="#2a2430"/>';
    }
    h += '<rect x="-12.5" y="-59" width="25" height="33" rx="8" fill="' + sh + '"/><rect x="4" y="-59" width="8.5" height="33" rx="6" fill="rgba(0,0,0,.12)"/>';
    if (o.under) h += '<path d="M-5,-59 L0,-50 L5,-59Z" fill="' + o.under + '"/><rect x="-1" y="-50" width="2" height="22" fill="' + o.under + '"/>';
    else h += '<path d="M-4,-59 L0,-54 L4,-59" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="1.4"/>';
    if (o.sweater) h += '<path d="M-12,-34 L12,-34 M-12,-30 L12,-30" stroke="rgba(255,255,255,.35)" stroke-width="2"/>';
    if (o.apron) h += '<path d="M-9,-52 L9,-52 L11,-24 L-11,-24Z" fill="#f4f1ea" stroke="#cfc7b8" stroke-width="1"/>';
    h += arm(-11, -54, A[0][0], A[0][1]) + arm(11, -54, A[1][0], A[1][1]);
    h += '<rect x="-3.2" y="-63" width="6.4" height="6" fill="' + sk + '"/>';
    if (o.hairStyle != 'hijab') h += '<circle cx="-11" cy="-70" r="2.6" fill="' + sk + '"/><circle cx="11" cy="-70" r="2.6" fill="' + sk + '"/>';
    h += '<circle cx="0" cy="-70" r="11" fill="' + sk + '"/><path d="M4,-80 A11,11 0 0 1 4,-60 A12,12 0 0 0 4,-80Z" fill="rgba(0,0,0,.08)"/>';
    var top = '<path d="M-11.5,-71 Q-12,-85 0,-84 Q12,-85 11.5,-71 Q9,-79 1,-78 Q-6,-80 -11.5,-71Z" fill="' + hr + '"/>';
    if (o.hairStyle == 'pony') h += '<ellipse cx="12" cy="-64" rx="4" ry="10" fill="' + hr + '" transform="rotate(-18 12 -64)"/><circle cx="10.5" cy="-75" r="2" fill="' + (o.tie || '#e0701f') + '"/>' + top + '<path d="M-11.5,-71 Q-12,-66 -10,-62" stroke="' + hr + '" stroke-width="3" fill="none"/>';
    else if (o.hairStyle == 'bun') h += '<circle cx="0" cy="-85" r="5.5" fill="' + hr + '"/>' + top;
    else if (o.hairStyle == 'hijab') h += '<path d="M-12,-72 Q-12,-86 0,-85.5 Q12,-86 12,-72 Q8,-80 0,-80 Q-8,-80 -12,-72Z" fill="' + (o.scarf || '#2f6f6a') + '"/>';
    else if (o.hairStyle == 'curly') h += '<g fill="' + hr + '"><circle cx="-8" cy="-79" r="5"/><circle cx="0" cy="-82" r="5.5"/><circle cx="8" cy="-79" r="5"/><circle cx="-11" cy="-73" r="3.5"/><circle cx="11" cy="-73" r="3.5"/></g>';
    else if (o.hairStyle == 'grey') h += '<path d="M-11.5,-70 Q-13,-86 0,-85 Q13,-86 11.5,-70 Q10,-78 0,-78 Q-10,-78 -11.5,-70Z" fill="' + hr + '"/><circle cx="0" cy="-86" r="5" fill="' + hr + '"/>';
    else h += top;
    h += face(m, lx);
    if (o.glasses) h += '<g fill="none" stroke="' + INK + '" stroke-width="1.1"><circle cx="' + (-4 + lx) + '" cy="-71" r="3.3"/><circle cx="' + (4 + lx) + '" cy="-71" r="3.3"/><path d="M' + (-0.7 + lx) + ',-71 L' + (0.7 + lx) + ',-71"/></g>';
    return '<g transform="translate(' + o.x + ' ' + o.y + ') scale(' + (o.flip ? -s : s) + ' ' + s + ')">' + h + '</g>';
    function arm(x1, y1, x2, y2) { return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" stroke="' + sh + '" stroke-width="6.5" stroke-linecap="round"/><circle cx="' + x2 + '" cy="' + y2 + '" r="3.2" fill="' + sk + '"/>'; }
  }
  function face(m, lx) {
    var e = '<circle cx="' + (-4 + lx) + '" cy="-71" r="1.5" fill="#1d1620"/><circle cx="' + (4 + lx) + '" cy="-71" r="1.5" fill="#1d1620"/>', st = ' fill="none" stroke="#3b1e1e" stroke-width="1.5" stroke-linecap="round"';
    var blush = '<circle cx="-7" cy="-66.5" r="2" fill="#e9877a" opacity=".55"/><circle cx="7" cy="-66.5" r="2" fill="#e9877a" opacity=".55"/>';
    if (m == 'happy') return e + '<path d="M-4.2,-65.5 Q0,-61.5 4.2,-65.5"' + st + '/>' + blush;
    if (m == 'laugh') return '<path d="M-6,-71 q2,-2 4,0 M2,-71 q2,-2 4,0"' + st + '/><path d="M-4.5,-66 Q0,-60 4.5,-66Z" fill="#7a2a2a"/>' + blush;
    if (m == 'sad') return e + '<path d="M-4,-63.5 Q0,-67 4,-63.5"' + st + '/><path d="M-7,-75 L-2.5,-76.5 M7,-75 L2.5,-76.5"' + st + '/>';
    if (m == 'cry') return e + '<path d="M-4,-63.5 Q0,-67 4,-63.5"' + st + '/><path d="M-7,-75 L-2.5,-76.5 M7,-75 L2.5,-76.5"' + st + '/><path d="M-5,-68 q-1.6,3.5 0,4.5 q1.6,-1 0,-4.5Z M5,-68 q-1.6,3.5 0,4.5 q1.6,-1 0,-4.5Z" fill="#6fb6e8"/>';
    if (m == 'worried') return e + '<path d="M-4.5,-64.5 q2.2,-2 4.5,0 q2.2,2 4.5,0"' + st + '/><path d="M-7.5,-76.5 L-2.5,-75 M7.5,-76.5 L2.5,-75"' + st + '/>';
    if (m == 'shy') return '<path d="M-6,-70 q2,1.5 4,0 M2,-70 q2,1.5 4,0"' + st + '/><path d="M-2.5,-65 Q0,-63.5 2.5,-65"' + st + '/><circle cx="-7" cy="-66.5" r="2.8" fill="#e9877a" opacity=".8"/><circle cx="7" cy="-66.5" r="2.8" fill="#e9877a" opacity=".8"/>';
    if (m == 'confused') return e + '<path d="M-3.5,-64.5 L3.5,-65.5"' + st + '/><path d="M-7,-76 L-2,-77 M2.5,-75 L7,-75"' + st + '/>';
    if (m == 'proud') return e + '<path d="M-4.6,-65.8 Q0,-60.5 4.6,-65.8"' + st + ' stroke-width="1.8"/><path d="M-7.5,-77 L-2.5,-78 M7.5,-77 L2.5,-78"' + st + '/>' + blush;
    return e + '<path d="M-3,-64.5 L3,-64.5"' + st + '/>';
  }
  function bubble(x, y, w, h, tail, body, fill) { return '<g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + (fill || '#fff') + '" stroke="' + INK + '" stroke-width="2"/><path d="M' + tail[0] + ',' + (y + h - 1) + ' L' + tail[1] + ',' + tail[2] + ' L' + (tail[0] + 12) + ',' + (y + h - 1) + 'Z" fill="' + (fill || '#fff') + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/><rect x="' + (tail[0] + 1) + '" y="' + (y + h - 3) + '" width="10" height="4" fill="' + (fill || '#fff') + '"/>' + body + '</g>'; }
  function tray(x, y, s) { s = s || 1; return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-26" y="-4" width="52" height="10" rx="3" fill="#c7a46a" stroke="#8a6a3a"/><ellipse cx="-12" cy="-3" rx="9" ry="4" fill="#fff" stroke="#bbb"/><ellipse cx="-12" cy="-5" rx="6" ry="2.6" fill="#e8b04a"/><rect x="4" y="-12" width="9" height="12" rx="2" fill="#f5f5f5" stroke="#9aa"/><rect x="4" y="-12" width="9" height="4" fill="#3a7ac0"/><circle cx="20" cy="-5" r="4.5" fill="#d33b2c"/><path d="M20,-9.5 l1,-2.5" stroke="#5a3" stroke-width="1.4"/></g>'; }
  function phone(x, y, s, screen) { s = s || 1; return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-6" y="-11" width="12" height="20" rx="2.5" fill="#1d1d26"/><rect x="-4.6" y="-9" width="9.2" height="15" rx="1" fill="' + (screen || '#8fd3ff') + '"/></g>'; }
  function floor(y, c1, c2, w) { var g = '<rect y="' + y + '" width="' + (w || 640) + '" height="300" fill="' + c1 + '"/>'; for (var x = 0; x < (w || 640); x += 40) g += '<path d="M' + x + ',' + y + ' L' + (x - 30) + ',' + (y + 120) + '" stroke="' + c2 + '" stroke-width="2"/>'; return g; }
  function win(x, y, w, h, sky) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="' + (sky || '#bfe3f6') + '" stroke="#6b5a48" stroke-width="5"/><rect x="' + (x + w / 2 - 2) + '" y="' + y + '" width="4" height="' + h + '" fill="#6b5a48"/><path d="M' + (x + 8) + ',' + (y + h - 6) + ' q15,-18 30,-6 q12,-14 26,0" fill="#9ccf8a" opacity=".8"/>'; }
  var X = '<g stroke="#c0221a" stroke-width="6.5" stroke-linecap="round" opacity=".62"><line x1="113" y1="18" x2="187" y2="142"/><line x1="187" y1="18" x2="113" y2="142"/></g>';
  var DIV = '<rect x="98.5" y="0" width="3" height="160" fill="' + INK + '"/>';

  /* ========================== the Lion (columnist) ========================== */
  function lionHead() {
    var mane = ''; for (var i = 0; i < 14; i++) { var a = i * Math.PI * 2 / 14, x = 50 + Math.cos(a) * 30, y = 52 + Math.sin(a) * 30; mane += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="13" fill="' + (i % 2 ? '#d9631c' : '#ea8a2c') + '"/>'; }
    return mane + '<circle cx="50" cy="52" r="27" fill="#c9561a"/><circle cx="50" cy="54" r="22" fill="#f2c063"/>' +
      '<circle cx="31" cy="34" r="7" fill="#f2c063"/><circle cx="31" cy="34" r="3.5" fill="#e59b4e"/><circle cx="69" cy="34" r="7" fill="#f2c063"/><circle cx="69" cy="34" r="3.5" fill="#e59b4e"/>' +
      '<ellipse cx="50" cy="63" rx="12" ry="9" fill="#fbe3b0"/><path d="M45,57 L55,57 L50,62Z" fill="#5a2d1a"/><path d="M50,62 L50,66 M50,66 Q46,70 43,67 M50,66 Q54,70 57,67" fill="none" stroke="#5a2d1a" stroke-width="1.8" stroke-linecap="round"/>' +
      '<ellipse cx="41" cy="49" rx="3.2" ry="3.8" fill="#2a1a12"/><ellipse cx="59" cy="49" rx="3.2" ry="3.8" fill="#2a1a12"/><circle cx="42" cy="48" r="1.1" fill="#fff"/><circle cx="60" cy="48" r="1.1" fill="#fff"/>' +
      '<path d="M36,43 Q41,40 46,43 M54,43 Q59,40 64,43" fill="none" stroke="#8a3b12" stroke-width="2" stroke-linecap="round"/>' +
      '<g stroke="#8a5a2b" stroke-width=".9"><line x1="40" y1="64" x2="30" y2="62"/><line x1="40" y1="66" x2="31" y2="67"/><line x1="60" y1="64" x2="70" y2="62"/><line x1="60" y1="66" x2="69" y2="67"/></g>';
  }
  var A = {};
  A.lionSmall = function () { return svg('0 0 100 100', lionHead(), 'The Lion'); };

  /* ========================== SCENES (640×260) ========================== */
  /* Look: the lunchroom — Wen alone with her tray and phone; a laughing table behind her */
  A.lunchroom = function () {
    var wall = '<rect width="640" height="260" fill="#f1e6cf"/><rect y="0" width="640" height="16" fill="#e1d2b2"/>';
    var tiles = ''; for (var x = 0; x < 640; x += 32) tiles += '<rect x="' + x + '" y="120" width="31" height="16" fill="' + ((x / 32) % 2 ? '#d7c7a6' : '#cdbb97') + '"/>';
    var banner = '<g transform="translate(220 22)"><rect width="200" height="38" rx="6" fill="#4a2a7a" stroke="' + INK + '" stroke-width="2"/><text x="100" y="26" text-anchor="middle" font-family="Nunito,Arial" font-weight="900" font-size="20" fill="#f2c063">GALILEO LIONS</text></g>';
    var menu = '<g transform="translate(470 30)"><rect width="120" height="70" fill="#fff" stroke="' + INK + '" stroke-width="2"/><rect width="120" height="16" fill="#c0392b"/><text x="60" y="12" text-anchor="middle" font-family="Nunito,Arial" font-weight="900" font-size="11" fill="#fff">LUNCH</text><path d="M12,30 L100,30 M12,42 L90,42 M12,54 L104,54" stroke="#9a8f80" stroke-width="3"/></g>';
    var clock = '<circle cx="60" cy="56" r="20" fill="#fff" stroke="' + INK + '" stroke-width="3"/><line x1="60" y1="56" x2="60" y2="42" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round"/><line x1="60" y1="56" x2="70" y2="58" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round"/>';
    var backTable = '<rect x="300" y="146" width="300" height="12" rx="4" fill="#9a6a43"/><rect x="310" y="158" width="8" height="30" fill="#6e4a2c"/><rect x="580" y="158" width="8" height="30" fill="#6e4a2c"/>';
    var kids = P({ x: 340, y: 190, s: .95, skin: SK.e, hair: '#1a1210', shirt: '#d9567f', mood: 'laugh', arms: 'up' }) + P({ x: 400, y: 190, s: .95, skin: SK.c, hair: '#24170f', hairStyle: 'bun', shirt: '#2f6fbd', mood: 'laugh', arms: [[-15, -31], [22, -48]] }) +
      P({ x: 460, y: 190, s: .95, skin: SK.f, hair: '#120c0a', shirt: '#e0a21f', mood: 'laugh', glasses: true }) + P({ x: 520, y: 190, s: .95, skin: SK.c, hair: '#1d1410', hairStyle: 'long', shirt: '#6aa84f', mood: 'laugh', arms: 'hold' }) +
      P({ x: 575, y: 190, s: .95, skin: SK.e, hair: '#2a1a12', shirt: '#8e44ad', mood: 'happy', look: 'l' });
    var bubbleTxt = bubble(380, 74, 150, 34, [430, 420, 128], '<text x="455" y="97" text-anchor="middle" font-family="Nunito,Arial" font-weight="900" font-size="17" fill="' + INK + '">哈哈哈! 好好笑!</text>');
    var front = '<rect x="30" y="196" width="230" height="14" rx="4" fill="#b07a4a" stroke="#6e4a2c"/><rect x="44" y="210" width="9" height="50" fill="#6e4a2c"/><rect x="238" y="210" width="9" height="50" fill="#6e4a2c"/><rect x="40" y="222" width="210" height="8" rx="3" fill="#8a5d3a"/>';
    var wen = P(W({ x: 140, y: 230, s: 1.25, mood: 'sad', arms: [[-6, -44], [6, -44]], look: 'l', under: '#f2d24b' }));
    var stuff = tray(110, 200, 1.1) + phone(158, 176, 1.1, '#bfe8ff') + '<g transform="translate(196 196) rotate(-8)"><rect x="-22" y="-10" width="44" height="12" fill="#fffbe8" stroke="' + INK + '"/><path d="M-16,-6 q6,-4 12,0 q6,4 12,0" stroke="#2f6f6a" stroke-width="1.5" fill="none"/></g>';
    return svg('0 0 640 260', wall + tiles + banner + menu + clock + floor(188, '#b9ad98', '#a99d88') + backTable + kids + bubbleTxt + front + wen + stuff, 'A girl eats lunch alone and looks at her phone. Behind her, a group of students laughs together.');
  };
  /* Part 1: the classroom — a teacher talking fast (words racing on the board), Wen small and lost */
  A.classroom = function () {
    var wall = '<rect width="640" height="260" fill="#e6eef0"/>' + win(500, 20, 110, 90, '#bfe3f6');
    var board = '<rect x="150" y="18" width="300" height="120" rx="4" fill="#2f4a3a" stroke="#7a5233" stroke-width="7"/><rect x="160" y="138" width="280" height="6" fill="#7a5233"/>' +
      '<g font-family="Nunito,Arial" font-weight="800" fill="#e9f2ea"><text x="172" y="50" font-size="18">photosynthesis</text><text x="300" y="74" font-size="15">chlorophyll → glucose</text><text x="176" y="102" font-size="16">6CO₂ + 6H₂O →</text><text x="330" y="124" font-size="14">mitochondria??</text></g>';
    var teacher = P({ x: 120, y: 214, s: 1.35, skin: SK.c, hair: '#6b4a2a', shirt: '#7a3a3a', mood: 'happy', arms: [[-15, -31], [30, -66]], look: 'r' });
    var speech = bubble(16, 26, 128, 60, [60, 110, 130], '<text x="80" y="50" text-anchor="middle" font-family="Nunito,Arial" font-weight="900" font-size="13" fill="' + INK + '">blah blah blah</text><text x="80" y="70" text-anchor="middle" font-family="Nunito,Arial" font-weight="900" font-size="13" fill="' + INK + '">BLAH blah blah!</text>') +
      '<g stroke="#c0392b" stroke-width="3" stroke-linecap="round"><path d="M148,40 L168,36 M148,52 L172,52 M148,64 L168,68"/></g>';
    var desks = ''; [[300, 214], [470, 214]].forEach(function (d) { desks += '<rect x="' + (d[0] - 46) + '" y="' + (d[1] - 50) + '" width="92" height="10" rx="3" fill="#c49a68" stroke="#7a5233"/><rect x="' + (d[0] - 40) + '" y="' + (d[1] - 40) + '" width="6" height="42" fill="#555"/><rect x="' + (d[0] + 34) + '" y="' + (d[1] - 40) + '" width="6" height="42" fill="#555"/>'; });
    var kid2 = P({ x: 470, y: 214, s: 1.1, skin: SK.a, hair: '#1a1210', shirt: '#2f6fbd', mood: 'happy', arms: 'hold', look: 'l' }) + '<rect x="444" y="160" width="40" height="5" fill="#fff" stroke="#999"/>';
    var wen = P(W({ x: 300, y: 214, s: 1.1, mood: 'confused', arms: 'hold', look: 'l', under: '#f2d24b' }));
    var paper = '<g transform="translate(300 160) rotate(-4)"><rect x="-22" y="-4" width="44" height="8" fill="#fff" stroke="#999"/><path d="M-16,-1 L16,-1" stroke="#9ab" stroke-width="1.2"/></g>';
    var q = '<g font-family="Fraunces,Georgia,serif" font-weight="800" fill="#4a2a7a"><text x="314" y="86" font-size="26">?</text><text x="330" y="72" font-size="18">?</text><text x="290" y="70" font-size="20">?</text></g>';
    var bell = '<g transform="translate(600 140)"><circle r="13" fill="#d4a017" stroke="' + INK + '" stroke-width="2"/><circle r="4" fill="#8a6a1a"/></g>';
    return svg('0 0 640 260', wall + board + floor(214, '#c2b8a6', '#b0a692') + desks + teacher + speech + kid2 + wen + paper + q + bell, 'A teacher talks very fast in front of a board. A girl at her desk does not understand.');
  };
  /* Part 2: home at night — Wen eats alone at a small table; a phone on a stand shows Grandma on video; Mom's empty chair */
  A.home = function () {
    var wall = '<rect width="640" height="260" fill="#3a3550"/><rect width="640" height="260" fill="#f3d99a" opacity=".14"/>';
    var winN = '<rect x="40" y="26" width="140" height="100" rx="3" fill="#1b2340" stroke="#5b4a3a" stroke-width="6"/><circle cx="150" cy="50" r="10" fill="#f3efd0"/><circle cx="146" cy="47" r="10" fill="#1b2340"/>';
    for (var i = 0; i < 5; i++) winN += '<rect x="' + (52 + i * 24) + '" y="' + (80 - (i % 3) * 12) + '" width="16" height="' + (46 + (i % 3) * 12) + '" fill="#26304f"/><rect x="' + (56 + i * 24) + '" y="' + (88 - (i % 3) * 12) + '" width="4" height="4" fill="#f2d27a"/>';
    winN += '<rect x="108" y="26" width="4" height="100" fill="#5b4a3a"/>';
    var lamp = '<path d="M330,0 L330,40" stroke="#222" stroke-width="2"/><path d="M306,40 L354,40 L340,24 L320,24Z" fill="#e0a21f"/><path d="M306,40 L230,200 L430,200 L354,40Z" fill="#fff3c4" opacity=".22"/>';
    var clock = '<circle cx="560" cy="50" r="22" fill="#fff" stroke="' + INK + '" stroke-width="3"/><line x1="560" y1="50" x2="560" y2="34" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round"/><line x1="560" y1="50" x2="570" y2="56" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round"/><text x="560" y="88" text-anchor="middle" font-family="Nunito,Arial" font-weight="900" font-size="13" fill="#f2d27a">8:00 p.m.</text>';
    var note = '<g transform="translate(470 86) rotate(4)"><rect width="66" height="54" fill="#fff59d" stroke="' + INK + '" stroke-width="1.5"/><text x="33" y="20" text-anchor="middle" font-family="Nunito,Arial" font-weight="900" font-size="11" fill="#444">妈妈</text><text x="33" y="36" text-anchor="middle" font-family="Nunito,Arial" font-weight="800" font-size="10" fill="#444">10:00 回家</text><text x="33" y="48" text-anchor="middle" font-size="10">♥</text></g>';
    var table = '<rect x="230" y="170" width="200" height="12" rx="4" fill="#9a6a43" stroke="#5e3c22"/><rect x="244" y="182" width="8" height="70" fill="#5e3c22"/><rect x="408" y="182" width="8" height="70" fill="#5e3c22"/>';
    var chair = '<rect x="408" y="120" width="8" height="86" fill="#7a5233"/><rect x="408" y="200" width="44" height="8" fill="#7a5233"/><rect x="446" y="200" width="6" height="52" fill="#7a5233"/>';
    var wen = P(W({ x: 300, y: 250, s: 1.25, mood: 'sad', arms: [[-2, -46], [8, -48]], look: 'r', sit: true, under: '#f2d24b' })) + '<rect x="262" y="222" width="50" height="6" fill="#7a5233"/><rect x="266" y="228" width="5" height="26" fill="#7a5233"/>';
    var bowl = '<ellipse cx="320" cy="168" rx="20" ry="6" fill="#fff" stroke="#9aa"/><path d="M300,166 Q320,182 340,166" fill="#fff" stroke="#9aa"/><path d="M306,166 q6,-4 12,0 q6,-4 12,0" stroke="#e8c26a" stroke-width="3" fill="none"/><path d="M332,150 L340,168 M336,150 L343,167" stroke="#7a5233" stroke-width="2"/>';
    var steam = '<path d="M312,156 q-4,-8 0,-16 M322,156 q-4,-8 0,-16" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>';
    /* phone on a little stand, grandmother on the screen */
    var gma = '<g transform="translate(380 128)"><rect x="-22" y="-36" width="44" height="74" rx="6" fill="#1d1d26"/><rect x="-18" y="-31" width="36" height="62" rx="2" fill="#fde7c7"/>' +
      '<g transform="translate(0 30) scale(.55)">' + P({ x: 0, y: 0, skin: SK.c, hair: '#c9c9c9', hairStyle: 'grey', shirt: '#b5523b', mood: 'happy', arms: [[-15, -31], [22, -74]] }) + '</g>' +
      '<rect x="-6" y="38" width="12" height="4" fill="#555"/><path d="M-14,42 L14,42" stroke="#555" stroke-width="3"/></g>';
    var hearts = '<g fill="#e57373"><path d="M405,94 c-3,-4 -9,-1 -6,4 l6,6 l6,-6 c3,-5 -3,-8 -6,-4Z"/><path d="M418,80 c-2,-3 -6,-1 -4,3 l4,4 l4,-4 c2,-4 -2,-6 -4,-3Z"/></g>';
    return svg('0 0 640 260', wall + winN + floor(252, '#5a4a3e', '#4d3f34') + lamp + clock + note + chair + table + wen + bowl + steam + gma + hearts, 'At night, a girl eats dinner alone at home. Her grandmother smiles from a video call on the phone. Her mother’s chair is empty.');
  };
  /* Part 3: the art club door — easels and paints inside, Wen outside holding her sketchbook */
  A.clubdoor = function () {
    var hall = '<rect width="640" height="260" fill="#e9e3f3"/>' + floor(210, '#c9bfdc', '#b9aecd');
    var lockers = ''; for (var i = 0; i < 4; i++) lockers += '<rect x="' + (10 + i * 40) + '" y="40" width="36" height="170" fill="#4f7fbf" stroke="#2f4f80" stroke-width="2"/><path d="M' + (18 + i * 40) + ',60 L' + (38 + i * 40) + ',60 M' + (18 + i * 40) + ',66 L' + (38 + i * 40) + ',66" stroke="#2f4f80" stroke-width="2"/><rect x="' + (38 + i * 40) + '" y="120" width="3" height="12" fill="#ddd"/>';
    var door = '<rect x="300" y="30" width="200" height="180" fill="#fff8e6" stroke="#6b4a2a" stroke-width="8"/>';
    var inside = '<rect x="304" y="34" width="192" height="172" fill="#fdf3dc"/>' +
      '<g><path d="M330,190 L350,90 L370,190 M350,90 L350,200" stroke="#8a5a36" stroke-width="4" fill="none"/><rect x="326" y="96" width="48" height="40" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/><circle cx="340" cy="112" r="8" fill="#f2b33d"/><path d="M328,132 L344,118 L356,126 L372,112 L372,134 L328,134Z" fill="#5aa469"/></g>' +
      '<g><path d="M430,190 L450,90 L470,190 M450,90 L450,200" stroke="#8a5a36" stroke-width="4" fill="none"/><rect x="426" y="96" width="48" height="40" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/><circle cx="450" cy="116" r="12" fill="#e57373"/><circle cx="446" cy="113" r="2" fill="#222"/><circle cx="454" cy="113" r="2" fill="#222"/></g>' +
      P({ x: 405, y: 200, s: .9, skin: SK.b, hair: '#1a1210', hairStyle: 'curly', shirt: '#e0a21f', mood: 'happy', arms: [[-15, -31], [22, -52]], look: 'r' }) +
      '<g transform="translate(386 168)"><ellipse rx="16" ry="9" fill="#c99a62" stroke="#7a5233"/><circle cx="-7" cy="-2" r="3" fill="#c0392b"/><circle cx="0" cy="-4" r="3" fill="#2f6fbd"/><circle cx="7" cy="-2" r="3" fill="#f2c063"/></g>';
    var sign = '<g transform="translate(330 -6)"><rect x="0" y="14" width="140" height="30" rx="5" fill="#d9567f" stroke="' + INK + '" stroke-width="2"/><text x="70" y="35" text-anchor="middle" font-family="Nunito,Arial" font-weight="900" font-size="16" fill="#fff">ART CLUB · TUE</text></g>';
    var flyer = '<g transform="translate(200 70) rotate(-5)"><rect width="76" height="96" fill="#fffbe8" stroke="' + INK + '" stroke-width="2"/><rect x="-4" y="-4" width="20" height="8" fill="#f2e3a1"/><text x="38" y="22" text-anchor="middle" font-family="Nunito,Arial" font-weight="900" font-size="11" fill="#d9567f">ART CLUB</text><text x="38" y="36" text-anchor="middle" font-family="Nunito,Arial" font-weight="800" font-size="9" fill="#444">Tuesdays 3:30</text><path d="M14,52 q12,-16 24,0 q12,16 24,0" stroke="#2f6fbd" stroke-width="3" fill="none"/><circle cx="24" cy="74" r="7" fill="#f2c063"/><rect x="42" y="68" width="18" height="14" fill="#5aa469"/></g>';
    var wen = P(W({ x: 250, y: 236, s: 1.45, mood: 'worried', arms: [[-6, -44], [8, -44]], look: 'r', under: '#f2d24b' }));
    var book = '<g transform="translate(252 172) rotate(-6)"><rect x="-17" y="-12" width="34" height="24" rx="2" fill="#c0392b" stroke="' + INK + '" stroke-width="1.5"/><rect x="-13" y="-8" width="26" height="16" fill="#fff"/><path d="M-10,4 L-4,-3 L1,2 L6,-5 L11,4Z" fill="#5aa469"/><circle cx="7" cy="-4" r="2" fill="#f2b33d"/></g>';
    var think = '<circle cx="282" cy="96" r="4" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/><circle cx="292" cy="82" r="6" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/>' +
      '<ellipse cx="250" cy="48" rx="46" ry="26" fill="#fff" stroke="' + INK + '" stroke-width="2"/><text x="250" y="58" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="800" font-size="30" fill="#4a2a7a">? ? ?</text>';
    return svg('0 0 640 260', hall + lockers + door + inside + sign + flyer + wen + book + think, 'A girl holds her sketchbook outside the door of the art club. Inside, a student paints. She looks worried.');
  };
  /* The Lion at his desk, writing back */
  A.lion = function () {
    var bg = '<rect width="640" height="260" fill="#ece6f4"/><rect y="0" width="640" height="10" fill="#4a2a7a"/>';
    var shelf = '<rect x="30" y="60" width="170" height="8" fill="#7a5233"/>'; var cols = ['#c0392b', '#2f6fbd', '#e0a21f', '#5aa469', '#8e44ad', '#d35400'];
    for (var i = 0; i < 9; i++) shelf += '<rect x="' + (36 + i * 17) + '" y="' + (22 + (i % 3) * 4) + '" width="14" height="' + (38 - (i % 3) * 4) + '" fill="' + cols[i % cols.length] + '" stroke="' + INK + '" stroke-width="1"/>';
    var letters = ''; for (var j = 0; j < 4; j++) letters += '<g transform="translate(' + (470 + j * 34) + ' ' + (40 + (j % 2) * 18) + ') rotate(' + ((j % 2) ? 8 : -6) + ')"><rect width="40" height="28" fill="#fdf6e3" stroke="' + INK + '" stroke-width="1.5"/><path d="M0,0 L20,15 L40,0" fill="none" stroke="' + INK + '" stroke-width="1.5"/><rect x="29" y="3" width="8" height="10" fill="#d9567f"/></g>';
    var lion = '<g transform="translate(250 40) scale(1.5)">' + lionHead() + '</g><path d="M220,240 Q224,166 325,162 Q426,166 430,240Z" fill="#4a2a7a"/><path d="M305,162 L325,184 L345,162" fill="#f2c063"/>' +
      '<g fill="none" stroke="' + INK + '" stroke-width="3"><circle cx="311" cy="114" r="11"/><circle cx="339" cy="114" r="11"/><path d="M322,114 L328,114"/></g>';
    var desk = '<rect x="0" y="214" width="640" height="46" fill="#8a5a36"/><path d="M0,214 L640,214" stroke="#5e3c22" stroke-width="3"/>';
    var paper = '<g transform="translate(332 224) rotate(-4)"><rect x="-60" y="-22" width="120" height="44" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/><text x="-50" y="-6" font-family="Fraunces,Georgia,serif" font-style="italic" font-weight="800" font-size="12" fill="#4a2a7a">Dear Lonely at Lunch,</text><path d="M-50,6 L44,6 M-50,15 L30,15" stroke="#9a8cb8" stroke-width="2"/></g>' +
      '<ellipse cx="270" cy="216" rx="20" ry="10" fill="#f2c063" stroke="#c98a3a"/><ellipse cx="392" cy="216" rx="20" ry="10" fill="#f2c063" stroke="#c98a3a"/>' +
      '<g transform="rotate(-40 392 204)"><rect x="372" y="200" width="44" height="7" rx="3" fill="#e0701f"/><path d="M416,200 L426,203.5 L416,207Z" fill="#f4d9b5"/></g>';
    var mug = '<rect x="520" y="182" width="30" height="32" rx="4" fill="#d9567f"/><path d="M550,190 q12,0 12,10 q0,10 -12,10" fill="none" stroke="#d9567f" stroke-width="5"/><text x="535" y="204" text-anchor="middle" font-size="14">🦁</text>';
    return svg('0 0 640 260', bg + shelf + letters + desk + lion + paper + mug, 'The Lion sits at a desk and writes an answer to the letter.');
  };

  /* ========================== WORD PICTURES (200×160) ========================== */
  /* lonely: contrast pair — friends together | one girl alone looking at a group far away */
  A.lonely = function () {
    var L = '<rect width="100" height="160" fill="#fdf3df"/>' + P({ x: 30, y: 140, s: .9, skin: SK.e, shirt: '#d9567f', mood: 'laugh' }) + P({ x: 70, y: 140, s: .9, skin: SK.c, hair: '#1a1210', hairStyle: 'long', shirt: '#2f6fbd', mood: 'laugh' }) + '<path d="M38,104 L62,104" stroke="#d9567f" stroke-width="5" stroke-linecap="round"/>';
    var R = '<rect x="100" width="100" height="160" fill="#dfe3ee"/><rect x="100" y="140" width="100" height="20" fill="#c6cbdb"/>' + P(W({ x: 150, y: 140, s: 1, mood: 'cry', arms: 'hold' })) +
      '<path d="M120,30 q10,-8 20,0" stroke="#8090a8" stroke-width="2" fill="none"/><path d="M172,26 q8,-6 16,0" stroke="#8090a8" stroke-width="2" fill="none"/>';
    var XL = '<g stroke="#c0221a" stroke-width="6.5" stroke-linecap="round" opacity=".62"><line x1="13" y1="18" x2="87" y2="142"/><line x1="87" y1="18" x2="13" y2="142"/></g>';
    return svg('0 0 200 160', '<rect width="200" height="160" fill="#fff"/>' + L + R + DIV + XL, 'Left (crossed out): friends together, happy. Right: a girl alone and sad. Lonely is the right side.');
  };
  /* shy: girl half behind a door, blushing, a hand raised but small */
  A.shy = function () {
    return svg('0 0 200 160', '<rect width="200" height="160" fill="#eef5ff"/><rect y="140" width="200" height="20" fill="#cfd9e8"/>' +
      P({ x: 150, y: 142, s: 1.1, skin: SK.a, hair: '#3a2416', shirt: '#e0a21f', mood: 'happy', arms: [[-15, -31], [-26, -52]], look: 'l' }) +
      bubble(118, 12, 70, 30, [140, 146, 52], '<text x="153" y="33" text-anchor="middle" font-family="Nunito,Arial" font-weight="900" font-size="15" fill="' + INK + '">Hi!</text>') +
      P(W({ x: 66, y: 142, s: 1.1, mood: 'shy', arms: 'face', look: 'r' })) +
      '<rect x="20" y="20" width="24" height="122" fill="#a06a3e" stroke="#6e4a2c" stroke-width="2"/><circle cx="40" cy="84" r="3" fill="#d4a017"/>' +
      '<text x="96" y="50" font-family="Nunito,Arial" font-weight="900" font-size="12" fill="#4a2a7a">...hi</text>', 'A shy girl covers her face. Another student says hi to her.');
  };
  /* understand: a boy explains, a lightbulb lights over the girl */
  A.understand = function () {
    var bulb = '<g transform="translate(70 30)"><circle r="16" fill="#ffe066" stroke="' + INK + '" stroke-width="2"/><rect x="-6" y="14" width="12" height="8" fill="#9aa"/><g stroke="#f2b33d" stroke-width="3" stroke-linecap="round"><line x1="-24" y1="0" x2="-30" y2="0"/><line x1="24" y1="0" x2="30" y2="0"/><line x1="0" y1="-24" x2="0" y2="-30"/><line x1="-17" y1="-17" x2="-22" y2="-22"/><line x1="17" y1="-17" x2="22" y2="-22"/></g><path d="M-5,4 q5,-10 10,0" stroke="#d4a017" stroke-width="2" fill="none"/></g>';
    return svg('0 0 200 160', '<rect width="200" height="160" fill="#fdf6e3"/><rect y="142" width="200" height="18" fill="#e6d8b8"/>' +
      '<rect x="110" y="44" width="80" height="54" rx="3" fill="#2f4a3a" stroke="#7a5233" stroke-width="4"/><text x="150" y="78" text-anchor="middle" font-family="Nunito,Arial" font-weight="900" font-size="20" fill="#e9f2ea">2+2=4</text>' +
      P(W({ x: 70, y: 144, s: 1.05, mood: 'proud', arms: [[-15, -31], [-20, -70]] })) + bulb + '<text x="94" y="82" font-family="Nunito,Arial" font-weight="900" font-size="15" fill="#2f7d4f">Oh! I see!</text>', 'A girl looks at the board. A light bulb shines over her head. Now she understands.');
  };
  /* fast: a speaking mouth with speed lines and words flying past a snail-slow listener */
  A.fast = function () {
    var words = ''; ['and then', 'so the', 'because', 'next we'].forEach(function (w, i) { words += '<text x="' + (88 + i * 4) + '" y="' + (40 + i * 22) + '" font-family="Nunito,Arial" font-weight="900" font-size="13" fill="#c0392b" transform="skewX(-14)">' + w + '</text>'; });
    var lines = ''; for (var i = 0; i < 5; i++) lines += '<path d="M' + (64 + i * 3) + ',' + (34 + i * 20) + ' L' + (84 + i * 3) + ',' + (34 + i * 20) + '" stroke="#e0701f" stroke-width="3" stroke-linecap="round"/>';
    return svg('0 0 200 160', '<rect width="200" height="160" fill="#fff5ec"/><rect y="142" width="200" height="18" fill="#f1dcc6"/>' +
      P({ x: 38, y: 144, s: 1.05, skin: SK.c, hair: '#6b4a2a', shirt: '#7a3a3a', mood: 'laugh', arms: [[-15, -31], [24, -60]], look: 'r' }) + lines + words +
      '<g transform="translate(176 132)"><path d="M-30,-2 q0,-16 14,-14 q14,2 12,14Z" fill="#e0a21f" stroke="' + INK + '"/><path d="M-20,-14 q-4,-8 0,-10 q4,2 2,10" fill="#e0a21f"/><path d="M-34,0 L4,0" stroke="#8a6a3a" stroke-width="5" stroke-linecap="round"/><path d="M-36,-4 l-6,-10 M-32,-4 l-2,-11" stroke="#8a6a3a" stroke-width="2"/></g>' +
      '<g transform="translate(150 20)"><circle r="12" fill="#fff" stroke="' + INK + '" stroke-width="2"/><path d="M0,0 L0,-8 M0,0 L7,3" stroke="' + INK + '" stroke-width="2"/><path d="M-16,-12 l-6,-4 M16,-12 l6,-4" stroke="#c0392b" stroke-width="2"/></g>', 'A teacher talks very fast; words fly out quickly. A slow snail cannot keep up.');
  };
  /* joke: one student tells a joke, two laugh holding their bellies */
  A.joke = function () {
    return svg('0 0 200 160', '<rect width="200" height="160" fill="#f3fbf1"/><rect y="142" width="200" height="18" fill="#d3e8cc"/>' +
      P({ x: 46, y: 144, s: 1, skin: SK.a, hair: '#1a1210', shirt: '#2f6fbd', mood: 'proud', arms: [[-15, -31], [24, -58]], look: 'r' }) +
      bubble(6, 8, 92, 34, [40, 46, 60], '<text x="52" y="30" text-anchor="middle" font-family="Nunito,Arial" font-weight="900" font-size="12" fill="' + INK + '">...and the cat said</text>') +
      P({ x: 118, y: 144, s: 1, skin: SK.e, hair: '#24170f', shirt: '#d9567f', mood: 'laugh', arms: [[-10, -40], [10, -40]] }) + P({ x: 166, y: 144, s: 1, skin: SK.c, hair: '#1d1410', hairStyle: 'bun', shirt: '#e0a21f', mood: 'laugh', arms: [[-10, -40], [10, -40]] }) +
      '<g font-family="Nunito,Arial" font-weight="900" fill="#c0392b" font-size="15"><text x="104" y="50">HA</text><text x="150" y="40">HA HA</text></g>', 'A boy tells a joke. Two students laugh a lot.');
  };
  /* miss: girl hugs a photo of her grandmother; a dotted line across the sea to a small house far away */
  A.miss = function () {
    var sea = '<rect x="0" y="104" width="200" height="56" fill="#7fb7d8"/><path d="M0,112 q10,-5 20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>';
    var house = '<g transform="translate(160 92)"><rect x="-14" y="-14" width="28" height="18" fill="#e57a52" stroke="' + INK + '"/><path d="M-18,-12 L0,-28 L18,-12Z" fill="#7a2e1a"/><rect x="-4" y="-6" width="8" height="10" fill="#5a3a22"/></g>';
    var path = '<path d="M70,60 Q115,20 150,72" stroke="#c0392b" stroke-width="2.5" stroke-dasharray="5 5" fill="none"/><path d="M118,34 c-3,-4 -9,-1 -6,4 l6,6 l6,-6 c3,-5 -3,-8 -6,-4Z" fill="#e57373"/>';
    var wen = P(W({ x: 50, y: 150, s: 1.05, mood: 'cry', arms: [[-6, -46], [6, -46]] }));
    var photo = '<g transform="translate(50 110)"><rect x="-13" y="-14" width="26" height="22" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/><circle cx="0" cy="-5" r="5" fill="' + SK.c + '"/><path d="M-5,-7 Q0,-14 5,-7" fill="#c9c9c9"/><rect x="-6" y="0" width="12" height="6" fill="#b5523b"/></g>';
    return svg('0 0 200 160', '<rect width="200" height="160" fill="#fbeedd"/>' + sea + '<rect x="0" y="130" width="96" height="30" fill="#d9c49c"/>' + house + path + wen + photo, 'A girl holds a photo of her grandmother. Grandmother’s house is far away across the sea. She misses her.');
  };
  /* video call: laptop/phone with grandmother on screen, girl waving */
  A.videocall = function () {
    return svg('0 0 200 160', '<rect width="200" height="160" fill="#eef5ff"/><rect y="132" width="200" height="28" fill="#9a6a43"/>' +
      '<rect x="96" y="40" width="96" height="70" rx="5" fill="#1d1d26"/><rect x="101" y="45" width="86" height="58" fill="#fde7c7"/>' +
      '<g transform="translate(144 102) scale(.62)">' + P({ x: 0, y: 0, skin: SK.c, hair: '#c9c9c9', hairStyle: 'grey', shirt: '#b5523b', mood: 'happy', arms: [[-15, -31], [22, -74]] }) + '</g>' +
      '<path d="M90,110 L198,110 L192,124 L96,124Z" fill="#555"/><circle cx="180" cy="52" r="3" fill="#e53935"/><rect x="104" y="48" width="20" height="14" fill="' + SK.f + '" stroke="#fff"/>' +
      P(W({ x: 50, y: 150, s: 1.05, mood: 'laugh', arms: [[-15, -31], [22, -74]], look: 'r' })), 'A girl waves at her grandmother on a video call. She can see her grandmother’s face on the screen.');
  };
  /* draw: girl sketching a cat in her sketchbook */
  A.draw = function () {
    return svg('0 0 200 160', '<rect width="200" height="160" fill="#fdf6e3"/><rect y="118" width="200" height="42" fill="#9a6a43"/>' +
      P(W({ x: 60, y: 150, s: 1.05, mood: 'happy', arms: [[-6, -44], [18, -42]], look: 'r', sit: true })) +
      '<g transform="translate(130 112) rotate(-6)"><rect x="-46" y="-30" width="92" height="56" fill="#fff" stroke="' + INK + '" stroke-width="2"/><path d="M0,-30 L0,26" stroke="#ccc"/>' +
      '<g fill="none" stroke="#444" stroke-width="2" stroke-linecap="round"><circle cx="22" cy="-4" r="11"/><path d="M14,-13 L13,-22 L19,-15 M30,-13 L31,-22 L25,-15"/><path d="M18,-2 l2,0 M25,-2 l2,0 M22,2 l0,2"/><path d="M12,4 L4,2 M12,6 L4,8 M32,4 L40,2 M32,6 L40,8"/><path d="M22,7 q-4,12 -2,16 M22,7 q4,12 2,16"/></g>' +
      '<path d="M-38,-20 L-8,-20 M-38,-10 L-12,-10 M-38,0 L-16,0" stroke="#ddd" stroke-width="2"/></g>' +
      '<g transform="translate(82 102) rotate(-35)"><rect x="0" y="-3" width="34" height="6" fill="#f2c063" stroke="' + INK + '" stroke-width="1"/><path d="M34,-3 L42,0 L34,3Z" fill="#f4d9b5"/><path d="M40,-1 L42,0 L40,1Z" fill="#333"/><rect x="0" y="-3" width="5" height="6" fill="#e57373"/></g>', 'A girl draws a picture of a cat in her sketchbook with a pencil.');
  };
  /* club: a group of students around a table under a "CLUB" banner */
  A.club = function () {
    var kids = P({ x: 30, y: 140, s: .85, skin: SK.e, shirt: '#d9567f', mood: 'happy', arms: 'hold', look: 'r' }) + P({ x: 70, y: 140, s: .85, skin: SK.c, hair: '#1a1210', hairStyle: 'long', shirt: '#2f6fbd', mood: 'laugh', arms: [[-15, -31], [20, -70]] }) +
      P({ x: 130, y: 140, s: .85, skin: SK.b, hair: '#120c0a', hairStyle: 'curly', shirt: '#e0a21f', mood: 'happy', arms: 'hold' }) + P({ x: 170, y: 140, s: .85, skin: SK.a, hair: '#1d1410', hairStyle: 'hijab', scarf: '#2f6f6a', shirt: '#8e44ad', mood: 'happy', arms: 'hold', look: 'l' });
    return svg('0 0 200 160', '<rect width="200" height="160" fill="#f3eefb"/><rect y="140" width="200" height="20" fill="#d8cdea"/>' +
      '<path d="M10,10 L190,10 L180,34 L20,34Z" fill="#4a2a7a"/><text x="100" y="28" text-anchor="middle" font-family="Nunito,Arial" font-weight="900" font-size="15" fill="#f2c063">ART CLUB</text>' +
      kids + '<rect x="40" y="100" width="120" height="10" rx="3" fill="#b07a4a" stroke="#6e4a2c"/><rect x="60" y="92" width="20" height="10" fill="#fff" stroke="#999"/><rect x="110" y="90" width="22" height="12" fill="#fff" stroke="#999"/><circle cx="121" cy="96" r="3" fill="#e57373"/>', 'A group of students meets after school in the art club. They draw together.');
  };
  /* brave: contrast — scared and running away | scared but walking through the door */
  A.brave = function () {
    var L = '<rect width="100" height="160" fill="#e6f4ea"/><rect y="140" width="100" height="20" fill="#c8e2cf"/><rect x="62" y="26" width="32" height="114" fill="#fff8e6" stroke="#6b4a2a" stroke-width="4"/><text x="78" y="22" text-anchor="middle" font-family="Nunito,Arial" font-weight="900" font-size="10" fill="#4a2a7a">CLUB</text>' +
      P(W({ x: 52, y: 142, s: .95, mood: 'worried', arms: [[-15, -31], [24, -52]], look: 'r' })) + '<path d="M18,60 l-6,-6 M20,72 l-8,-2" stroke="#2f7d4f" stroke-width="2"/><text x="10" y="44" font-family="Nunito,Arial" font-weight="900" font-size="12" fill="#2f7d4f">Hi!</text>';
    var R = '<rect x="100" width="100" height="160" fill="#f1e6e6"/><rect x="100" y="140" width="100" height="20" fill="#e0cccc"/><rect x="104" y="26" width="32" height="114" fill="#fff8e6" stroke="#6b4a2a" stroke-width="4"/>' +
      P(W({ x: 166, y: 142, s: .95, mood: 'cry', arms: 'up', look: 'r' })) + '<path d="M184,100 L198,100 M182,110 L198,110 M184,120 L198,120" stroke="#888" stroke-width="2"/>';
    return svg('0 0 200 160', L + R + DIV + X, 'Left: she is scared, but she opens the club door and says hi — brave. Right: she runs away — not brave.');
  };

  /* ========================== SMALL PICTURES for side panels (200×160) ========================== */
  A.sortClass = function () { return svg('0 0 200 160', '<rect width="200" height="160" fill="#e6eef0"/><rect x="40" y="16" width="120" height="60" rx="3" fill="#2f4a3a" stroke="#7a5233" stroke-width="5"/><text x="100" y="54" text-anchor="middle" font-family="Nunito,Arial" font-weight="900" font-size="18" fill="#e9f2ea">ABC</text><rect x="44" y="110" width="112" height="10" rx="3" fill="#c49a68"/><rect x="54" y="120" width="6" height="34" fill="#555"/><rect x="140" y="120" width="6" height="34" fill="#555"/><circle cx="100" cy="100" r="10" fill="' + SK.f + '"/><path d="M90,98 Q100,84 110,98" fill="#17110e"/>', 'a classroom'); };
  A.sortLunch = function () { return svg('0 0 200 160', '<rect width="200" height="160" fill="#f1e6cf"/><rect y="110" width="200" height="50" fill="#b9ad98"/><rect x="30" y="92" width="140" height="12" rx="4" fill="#b07a4a"/>' + tray(100, 88, 1.8) + '<text x="100" y="40" text-anchor="middle" font-family="Nunito,Arial" font-weight="900" font-size="22" fill="#c0392b">LUNCH</text>', 'a lunch tray in the lunchroom'); };
  A.sortHome = function () { return svg('0 0 200 160', '<rect width="200" height="160" fill="#3a3550"/><rect y="128" width="200" height="32" fill="#5a4a3e"/><path d="M40,128 L40,70 L100,30 L160,70 L160,128Z" fill="#f2d27a" stroke="' + INK + '" stroke-width="2"/><path d="M30,74 L100,24 L170,74" fill="none" stroke="#7a2e1a" stroke-width="6"/><rect x="88" y="90" width="24" height="38" fill="#7a5233"/><rect x="54" y="84" width="22" height="22" fill="#fff3c4" stroke="' + INK + '"/><rect x="124" y="84" width="22" height="22" fill="#fff3c4" stroke="' + INK + '"/><circle cx="170" cy="24" r="10" fill="#f3efd0"/>', 'a home at night'); };
  A.rule = function () { return svg('0 0 200 160', '<rect width="200" height="160" fill="#fff8dc"/><g font-family="Nunito,Arial" font-weight="900"><rect x="14" y="20" width="76" height="40" rx="8" fill="#2f7d4f"/><text x="52" y="46" text-anchor="middle" font-size="17" fill="#fff">should</text><text x="100" y="47" text-anchor="middle" font-size="22" fill="' + INK + '">+</text><rect x="112" y="20" width="74" height="40" rx="8" fill="#2f6fbd"/><text x="149" y="46" text-anchor="middle" font-size="17" fill="#fff">go</text>' +
    '<rect x="14" y="90" width="76" height="40" rx="8" fill="#2f7d4f"/><text x="52" y="116" text-anchor="middle" font-size="17" fill="#fff">should</text><text x="100" y="117" text-anchor="middle" font-size="22" fill="' + INK + '">+</text><rect x="112" y="90" width="74" height="40" rx="8" fill="#ddd" stroke="#c0392b" stroke-width="2"/><text x="149" y="116" text-anchor="middle" font-size="17" fill="#888">to go</text></g><g stroke="#c0221a" stroke-width="5" stroke-linecap="round" opacity=".7"><line x1="116" y1="88" x2="184" y2="134"/><line x1="184" y1="88" x2="116" y2="134"/></g>', 'should + go is right. should + to go is wrong.'); };
  A.write = function () { return svg('0 0 200 160', '<rect width="200" height="160" fill="#efe6d6"/><rect y="100" width="200" height="60" fill="#9a6a43"/><g transform="translate(38 18) scale(.9)">' + lionHead() + '</g><g transform="rotate(-5 120 120)"><rect x="70" y="96" width="110" height="56" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/><text x="80" y="114" font-family="Fraunces,Georgia,serif" font-style="italic" font-weight="800" font-size="12" fill="#4a2a7a">Dear Wen,</text><text x="80" y="132" font-family="Nunito,Arial" font-weight="800" font-size="11" fill="#444">You should...</text><path d="M80,142 L160,142" stroke="#bbb" stroke-width="2"/></g><g transform="rotate(30 170 90)"><rect x="150" y="86" width="40" height="7" rx="3" fill="#e0701f"/><path d="M190,86 L199,89.5 L190,93Z" fill="#f4d9b5"/></g>', 'You are the Lion: write your advice.'); };
  A.connect = function () {
    var notes = '<g fill="#4a2a7a"><path d="M36,30 L36,74" stroke="#4a2a7a" stroke-width="4"/><ellipse cx="30" cy="76" rx="8" ry="6"/><path d="M36,30 L58,24 L58,66" stroke="#4a2a7a" stroke-width="4" fill="none"/><ellipse cx="52" cy="68" rx="8" ry="6"/></g>';
    var phones = '<path d="M20,122 Q20,92 50,92 Q80,92 80,122" stroke="#222" stroke-width="5" fill="none"/><rect x="12" y="116" width="16" height="24" rx="5" fill="#d9567f"/><rect x="72" y="116" width="16" height="24" rx="5" fill="#d9567f"/>';
    var frame = '<rect x="108" y="22" width="80" height="64" fill="#c99a3a" stroke="' + INK + '" stroke-width="2"/><rect x="116" y="30" width="64" height="48" fill="#bfe3f6"/><circle cx="166" cy="42" r="7" fill="#f2b33d"/><path d="M116,78 L136,56 L150,66 L164,52 L180,70 L180,78Z" fill="#5aa469"/>';
    var easel = '<path d="M130,150 L148,96 L166,150 M148,96 L148,156" stroke="#8a5a36" stroke-width="4" fill="none"/><rect x="128" y="100" width="40" height="28" fill="#fff" stroke="' + INK + '" stroke-width="1.5"/><path d="M134,122 q6,-12 14,-4 q6,-10 14,0" stroke="#e57373" stroke-width="3" fill="none"/>';
    return svg('0 0 200 160', '<rect width="200" height="160" fill="#f3eefb"/>' + notes + phones + frame + easel + '<path d="M90,60 L104,60" stroke="#e0701f" stroke-width="4" stroke-linecap="round"/><path d="M98,52 L106,60 L98,68" stroke="#e0701f" stroke-width="4" fill="none" stroke-linecap="round"/>', 'Music and art: headphones, music notes, a painting and an easel.');
  };
  A.wall = function () { var notes = '', c = ['#fff59d', '#ffccbc', '#c8e6c9', '#bbdefb', '#e1bee7', '#ffe0b2']; for (var i = 0; i < 6; i++) notes += '<g transform="translate(' + (14 + (i % 3) * 62) + ' ' + (18 + Math.floor(i / 3) * 66) + ') rotate(' + ((i % 2) ? 4 : -4) + ')"><rect width="52" height="52" fill="' + c[i] + '" stroke="' + INK + '" stroke-width="1.2"/><path d="M8,16 L44,16 M8,26 L40,26 M8,36 L32,36" stroke="#8a7f70" stroke-width="2"/><circle cx="26" cy="4" r="3" fill="#c0392b"/></g>'; return svg('0 0 200 160', '<rect width="200" height="160" fill="#c49a68"/><rect x="6" y="6" width="188" height="148" fill="#d9b88a" stroke="#7a5233" stroke-width="4"/>' + notes, 'A class wall with many notes of advice.'); };
  A.done = function () { var conf = '', cl = ['#d4a017', '#2f7d4f', '#d9567f', '#2f6fbd', '#e0701f']; for (var i = 0; i < 22; i++) conf += '<rect x="' + ((i * 37) % 196) + '" y="' + ((i * 53) % 70) + '" width="6" height="10" fill="' + cl[i % 5] + '" transform="rotate(' + (i * 23 % 90) + ' ' + ((i * 37) % 196) + ' ' + ((i * 53) % 70) + ')"/>'; return svg('0 0 200 160', '<rect width="200" height="160" fill="#f3eefb"/>' + conf + '<g transform="translate(18 30) scale(1.05)">' + lionHead() + '</g>' + P(W({ x: 150, y: 152, s: 1.2, mood: 'laugh', arms: 'up' })), 'The Lion and Wen are happy. You finished!'); };

  /* ===== T-573 (Dec 9 2026): four "paintings" for step 10 — pick the lonely one. Painted look: canvas frame,
     soft brush texture, 200×160. pLonely is the answer; the others are warm and full of people or colour. ===== */
  function canvas(body, bg, label) {
    var tex = '<g opacity=".06" stroke="#fff" stroke-width="2">' + [12, 34, 58, 82, 108, 132].map(function (y, i) { return '<path d="M' + (8 + i * 7) + ',' + y + ' q40,-6 80,0 t80,0"/>'; }).join('') + '</g>';
    return svg('0 0 200 160', '<rect width="200" height="160" fill="#8a5a2e"/><rect x="4" y="4" width="192" height="152" fill="#c99a3a"/><rect x="8" y="8" width="184" height="144" fill="#6f4520"/>' +
      '<svg x="11" y="11" width="178" height="138" viewBox="0 0 200 160" preserveAspectRatio="none"><rect width="200" height="160" fill="' + bg + '"/>' + body + tex + '</svg>', label);
  }
  A.pLonely = function () {
    var win = '<rect x="0" y="0" width="200" height="92" fill="#0f1a2c"/><g fill="#f7e9a8" opacity=".9"><circle cx="30" cy="30" r="1.6"/><circle cx="64" cy="18" r="1.2"/><circle cx="150" cy="26" r="1.4"/><circle cx="178" cy="12" r="1"/></g>' +
      '<g fill="#e8c76a" opacity=".55">' + [20, 46, 72, 98, 124, 150, 176].map(function (x) { return '<rect x="' + (x - 6) + '" y="72" width="12" height="5" rx="2"/>'; }).join('') + '</g>' +
      '<path d="M0,0 L200,0 M0,46 L200,46 M100,0 L100,92" stroke="#3a2a1a" stroke-width="3"/>';
    var floor = '<rect y="92" width="200" height="68" fill="#5b3d2c"/><path d="M0,104 L200,104 M0,120 L200,120 M0,138 L200,138" stroke="#4a3024" stroke-width="2"/>';
    var lamp = '<path d="M100,0 L100,18" stroke="#222" stroke-width="2"/><path d="M88,18 L112,18 L106,28 L94,28Z" fill="#e0b24a"/><ellipse cx="100" cy="110" rx="70" ry="22" fill="#f3d98a" opacity=".18"/>';
    var empty = '<rect x="150" y="98" width="36" height="6" rx="2" fill="#a0683a"/><rect x="164" y="104" width="6" height="34" fill="#7a4a2a"/><rect x="176" y="82" width="5" height="40" fill="#6a3a22"/><rect x="176" y="112" width="18" height="5" fill="#6a3a22"/><rect x="190" y="116" width="4" height="24" fill="#6a3a22"/>';
    var table = '<rect x="44" y="104" width="76" height="7" rx="3" fill="#b07a46"/><rect x="78" y="111" width="7" height="36" fill="#7a4a2a"/><ellipse cx="82" cy="148" rx="18" ry="3" fill="#3a2418"/>' +
      '<ellipse cx="96" cy="102" rx="8" ry="2.5" fill="#fff"/><rect x="91" y="93" width="10" height="9" rx="2" fill="#f4f1ea" stroke="#999" stroke-width=".8"/><path d="M101,95 q5,2 0,6" stroke="#999" stroke-width="1.2" fill="none"/><path d="M94,90 q2,-4 0,-7 M98,89 q2,-4 0,-7" stroke="#ddd" stroke-width="1" fill="none" opacity=".7"/>' +
      '<ellipse cx="70" cy="102" rx="9" ry="2.2" fill="#e9e4d8"/>';
    var woman = P({ x: 52, y: 146, s: 1.05, sit: true, mood: 'sad', arms: [[-2, -46], [10, -48]], look: 'r', skin: SK.c, hair: '#3a2418', hairStyle: 'long', shirt: '#2a6a5a', pants: '#24314a' });
    return canvas(win + floor + lamp + empty + woman + table, '#0f1a2c', 'A painting: a person sits alone at a table at night with a cup of coffee. The other chair is empty.');
  };
  A.pFriends = function () {
    var sky = '<rect width="200" height="100" fill="#9fd4ef"/><circle cx="166" cy="26" r="15" fill="#ffd44d"/><g stroke="#ffd44d" stroke-width="3" stroke-linecap="round"><path d="M166,4 L166,8 M188,26 L184,26 M182,10 L179,13 M150,10 L153,13"/></g>' +
      '<path d="M0,70 Q40,52 80,66 Q120,48 160,64 Q184,56 200,62 L200,100 L0,100Z" fill="#7cbf6a"/>';
    var awning = '<g>' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return '<rect x="' + (i * 25) + '" y="0" width="25" height="16" fill="' + (i % 2 ? '#fff' : '#d9534f') + '"/>'; }).join('') + '</g>';
    var ground = '<rect y="100" width="200" height="60" fill="#e8d6b0"/>';
    var table = '<rect x="26" y="108" width="148" height="9" rx="3" fill="#fff" stroke="#c9b48a"/><rect x="40" y="117" width="5" height="34" fill="#8a6a3a"/><rect x="155" y="117" width="5" height="34" fill="#8a6a3a"/>' +
      '<ellipse cx="70" cy="106" rx="10" ry="3" fill="#f7f2e6"/><ellipse cx="70" cy="104" rx="6" ry="2" fill="#e57d3a"/><ellipse cx="128" cy="106" rx="10" ry="3" fill="#f7f2e6"/><ellipse cx="128" cy="104" rx="6" ry="2" fill="#7bbf5a"/>' +
      '<rect x="96" y="94" width="8" height="13" rx="2" fill="#f0c04a" opacity=".85"/><circle cx="100" cy="92" r="4" fill="#d9567f"/>';
    var ppl = P({ x: 46, y: 150, s: .95, sit: true, mood: 'laugh', arms: 'up', skin: SK.e, hair: '#2b1d16', shirt: '#e0701f' }) +
      P({ x: 86, y: 150, s: .95, sit: true, mood: 'laugh', arms: [[-10, -44], [14, -46]], skin: SK.f, hair: '#17110e', hairStyle: 'long', shirt: '#2f6fbd' }) +
      P({ x: 120, y: 150, s: .95, sit: true, mood: 'happy', arms: [[-14, -46], [8, -42]], look: 'l', skin: SK.b, hair: '#1a1210', shirt: '#7a4fa3' }) +
      P({ x: 156, y: 150, s: .95, sit: true, mood: 'laugh', arms: [[-16, -48], [10, -40]], look: 'l', skin: SK.c, hairStyle: 'hijab', scarf: '#c0392b', shirt: '#2f7d4f' });
    return canvas(sky + ground + ppl + table + awning, '#9fd4ef', 'A painting: four friends eat lunch together outside in the sun. They laugh.');
  };
  A.pDance = function () {
    var night = '<rect width="200" height="160" fill="#3b2a5a"/><path d="M0,30 Q50,50 100,30 Q150,50 200,30" stroke="#222" stroke-width="1.5" fill="none"/>' +
      [16, 40, 64, 88, 112, 136, 160, 184].map(function (x, i) { var y = 30 + 10 * Math.sin((x / 200) * Math.PI * 2 + 1.6) * -1 + (i % 2 ? 6 : 2); return '<circle cx="' + x + '" cy="' + y + '" r="6" fill="' + ['#f2b33d', '#e57373', '#7ec8e3', '#a5d66b'][i % 4] + '"/><circle cx="' + x + '" cy="' + y + '" r="11" fill="' + ['#f2b33d', '#e57373', '#7ec8e3', '#a5d66b'][i % 4] + '" opacity=".25"/>'; }).join('') +
      '<rect y="118" width="200" height="42" fill="#6a4a3a"/><ellipse cx="100" cy="132" rx="90" ry="14" fill="#8a6a4a"/>';
    var ppl = P({ x: 40, y: 140, s: 1, mood: 'laugh', arms: 'up', skin: SK.a, shirt: '#d9534f', pants: '#2a2f4a' }) +
      P({ x: 76, y: 136, s: 1.05, mood: 'laugh', arms: 'outR', skin: SK.f, hair: '#17110e', hairStyle: 'long', shirt: '#f2b33d', pants: '#5a3a7a' }) +
      P({ x: 112, y: 138, s: 1.05, mood: 'happy', arms: 'outL', look: 'l', skin: SK.d, hair: '#120c0a', shirt: '#2f7d4f' }) +
      P({ x: 150, y: 140, s: 1, mood: 'laugh', arms: 'up', look: 'l', skin: SK.c, hairStyle: 'hijab', scarf: '#2f6fbd', shirt: '#e0701f' });
    var notes = '<g fill="#fff" opacity=".85"><path d="M178,70 L178,92" stroke="#fff" stroke-width="2"/><ellipse cx="175" cy="93" rx="4" ry="3"/><path d="M20,66 L20,84 L28,82 L28,64Z" stroke="#fff" stroke-width="2" fill="none"/><ellipse cx="17" cy="85" rx="4" ry="3"/><ellipse cx="25" cy="83" rx="4" ry="3"/></g>';
    return canvas(night + notes + ppl, '#3b2a5a', 'A painting: people dance together under colourful lights at a party.');
  };
  A.pFlowers = function () {
    var wall = '<rect width="200" height="160" fill="#f4dc7a"/><rect y="118" width="200" height="42" fill="#c9883a"/><path d="M0,118 L200,118" stroke="#9a6224" stroke-width="3"/>';
    var vase = '<path d="M80,150 Q70,128 84,112 L116,112 Q130,128 120,150Z" fill="#3a7ac0" stroke="#24507f" stroke-width="2"/><path d="M86,120 Q100,126 114,120" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>';
    function sun(x, y, r) { var pet = ''; for (var i = 0; i < 14; i++) { var a = i * Math.PI * 2 / 14; pet += '<ellipse cx="' + (x + Math.cos(a) * r * 1.25).toFixed(1) + '" cy="' + (y + Math.sin(a) * r * 1.25).toFixed(1) + '" rx="' + (r * .55).toFixed(1) + '" ry="' + (r * .25).toFixed(1) + '" fill="' + (i % 2 ? '#f2a516' : '#ffc928') + '" transform="rotate(' + (a * 180 / Math.PI).toFixed(0) + ' ' + (x + Math.cos(a) * r * 1.25).toFixed(1) + ' ' + (y + Math.sin(a) * r * 1.25).toFixed(1) + ')"/>'; }
      return pet + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#6a3d1a"/><circle cx="' + x + '" cy="' + y + '" r="' + (r * .6) + '" fill="#4a2a12"/>'; }
    var stems = '<g stroke="#4f8a3a" stroke-width="3" fill="none"><path d="M100,114 Q96,80 70,58"/><path d="M100,114 Q104,70 102,40"/><path d="M100,114 Q110,82 136,62"/><path d="M100,114 Q90,96 52,92"/><path d="M100,114 Q116,98 150,96"/></g>' +
      '<g fill="#5fa04a"><ellipse cx="86" cy="86" rx="9" ry="4" transform="rotate(-30 86 86)"/><ellipse cx="116" cy="84" rx="9" ry="4" transform="rotate(30 116 84)"/></g>';
    return canvas(wall + stems + sun(70, 58, 12) + sun(102, 38, 14) + sun(136, 62, 12) + sun(52, 92, 10) + sun(150, 96, 10) + vase, '#f4dc7a', 'A painting: bright yellow sunflowers in a blue vase.');
  };

  /* the hidden lion easter egg (tap it for fireworks) */
  A.hiddenLion = function () { return '<svg id="lionB" class="lion" viewBox="0 0 100 100" width="34" height="34" role="img" aria-label="a tiny lion">' + lionHead() + '</svg>'; };

  window.DL_ART = A;
})();

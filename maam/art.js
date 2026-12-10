/* maam/art.js — T-589 (Dec 10 2026): drawings for the Ma'am and Sir page. MA_ART[name] = SVG string.
   Flat layered SVG, 2–3 tones per surface, muted palette. No emoji. Captions live in the page, never here. */
(function () {
  var A = window.MA_ART = {};
  function S(w, h, lab, body) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + lab + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>'; }
  /* a person: x = centre, y = feet, s = scale, o = options */
  function person(x, y, s, o) {
    o = o || {};
    var skin = o.skin || '#c68a5a', shirt = o.shirt || '#5a7fb5', shirt2 = o.shirt2 || '#45679a', pants = o.pants || '#2f3a4a', hair = o.hair || '#2b1d14';
    var g = '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">';
    g += '<ellipse cx="0" cy="0" rx="26" ry="5" fill="rgba(0,0,0,.15)"/>';
    if (o.dress) g += '<path d="M-22 -70 L22 -70 L30 -14 L-30 -14 Z" fill="' + shirt + '"/><path d="M0 -70 L22 -70 L30 -14 L4 -14 Z" fill="' + shirt2 + '"/><rect x="-14" y="-14" width="9" height="13" fill="' + skin + '"/><rect x="5" y="-14" width="9" height="13" fill="' + skin + '"/>';
    else g += '<rect x="-16" y="-50" width="14" height="48" rx="4" fill="' + pants + '"/><rect x="2" y="-50" width="14" height="48" rx="4" fill="' + pants + '"/>';
    g += '<rect x="-18" y="-4" width="16" height="6" rx="3" fill="#222"/><rect x="2" y="-4" width="16" height="6" rx="3" fill="#222"/>';
    if (!o.dress) g += '<rect x="-22" y="-98" width="44" height="54" rx="12" fill="' + shirt + '"/><rect x="0" y="-98" width="22" height="54" rx="10" fill="' + shirt2 + '"/>';
    else g += '<rect x="-20" y="-100" width="40" height="34" rx="12" fill="' + shirt + '"/><rect x="0" y="-100" width="20" height="34" rx="10" fill="' + shirt2 + '"/>';
    /* arms */
    var la = o.wave ? '<rect x="18" y="-132" width="11" height="40" rx="5" fill="' + shirt2 + '" transform="rotate(-18 23 -96)"/><circle cx="34" cy="-134" r="7" fill="' + skin + '"/>' : '<rect x="18" y="-94" width="11" height="42" rx="5" fill="' + shirt2 + '"/><circle cx="23" cy="-50" r="6" fill="' + skin + '"/>';
    g += '<rect x="-29" y="-94" width="11" height="42" rx="5" fill="' + shirt + '"/><circle cx="-23" cy="-50" r="6" fill="' + skin + '"/>' + la;
    if (o.tie) g += '<path d="M0 -98 L-5 -88 L0 -62 L5 -88 Z" fill="' + o.tie + '"/>';
    /* head */
    g += '<rect x="-6" y="-108" width="12" height="12" fill="' + skin + '"/>';
    if (o.long) g += '<path d="M-24 -126 C-28 -96 -26 -92 -20 -90 L20 -90 C26 -92 28 -96 24 -126 Z" fill="' + hair + '"/>';
    g += '<circle cx="0" cy="-128" r="20" fill="' + skin + '"/>';
    if (o.bun) g += '<circle cx="0" cy="-152" r="9" fill="' + hair + '"/>';
    g += '<path d="M-20 -130 C-20 -152 20 -152 20 -130 C14 -142 -14 -142 -20 -130 Z" fill="' + hair + '"/>';
    if (o.cap) g += '<path d="M-21 -134 C-20 -156 20 -156 21 -134 Z" fill="' + o.cap + '"/><rect x="-4" y="-138" width="30" height="5" rx="2" fill="' + o.cap + '"/><circle cx="0" cy="-146" r="3" fill="#e7c36a"/>';
    if (o.hairnet) g += '<path d="M-21 -132 C-20 -156 20 -156 21 -132 Z" fill="#e8eef2" opacity=".9"/><path d="M-16 -146 l32 0 M-18 -140 l36 0" stroke="#b9c6cf" stroke-width="1"/>';
    g += '<circle cx="-7" cy="-128" r="2.2" fill="#222"/><circle cx="7" cy="-128" r="2.2" fill="#222"/>';
    g += o.frown ? '<path d="M-6 -116 Q0 -120 6 -116" stroke="#5a2c1c" stroke-width="2" fill="none" stroke-linecap="round"/>' : '<path d="M-6 -119 Q0 -114 6 -119" stroke="#5a2c1c" stroke-width="2" fill="none" stroke-linecap="round"/>';
    if (o.glasses) g += '<circle cx="-7" cy="-128" r="6" fill="none" stroke="#333" stroke-width="1.6"/><circle cx="7" cy="-128" r="6" fill="none" stroke="#333" stroke-width="1.6"/><path d="M-1 -128h2" stroke="#333" stroke-width="1.6"/>';
    if (o.beard) g += '<path d="M-14 -122 C-12 -106 12 -106 14 -122 C8 -114 -8 -114 -14 -122 Z" fill="' + hair + '"/>';
    if (o.badge) g += '<path d="M-14 -88 l6 -2 l6 2 l-1 7 l-5 3 l-5 -3 Z" fill="#e7c36a" stroke="#8a6a1a" stroke-width="1"/>';
    return g + '</g>';
  }
  function bubble(x, y, w, txt, tail) {
    var h = 34, t = tail || 'left';
    var tp = t === 'left' ? 'M' + (x + 18) + ' ' + (y + h) + ' l-6 12 l16 -12 Z' : 'M' + (x + w - 18) + ' ' + (y + h) + ' l6 12 l-16 -12 Z';
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#fff" stroke="#1c2640" stroke-width="2"/><path d="' + tp + '" fill="#fff" stroke="#1c2640" stroke-width="2"/><rect x="' + (x + 8) + '" y="' + (y + h - 3) + '" width="' + (w - 16) + '" height="5" fill="#fff"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + 22) + '" text-anchor="middle" font-family="Nunito,sans-serif" font-size="15" font-weight="800" fill="#1c2640">' + txt + '</text>';
  }
  /* brick wall + door of an apartment stoop */
  function stoop() {
    var b = '<rect width="420" height="260" fill="#f3e4c9"/><rect y="0" width="420" height="200" fill="#b5654a"/>';
    for (var r = 0; r < 10; r++) for (var c = 0; c < 12; c++) b += '<rect x="' + (c * 38 - (r % 2) * 19) + '" y="' + (r * 20) + '" width="35" height="17" fill="' + (((r + c) % 3) ? '#a85a40' : '#bd6c4f') + '"/>';
    b += '<rect x="250" y="40" width="96" height="150" fill="#5c3a24"/><rect x="258" y="48" width="80" height="142" fill="#7a4e32"/><rect x="266" y="58" width="28" height="56" fill="#6a432b"/><rect x="302" y="58" width="28" height="56" fill="#6a432b"/><rect x="266" y="124" width="28" height="56" fill="#6a432b"/><rect x="302" y="124" width="28" height="56" fill="#6a432b"/><circle cx="330" cy="122" r="4" fill="#e7c36a"/>';
    b += '<rect x="240" y="30" width="116" height="12" fill="#8a8a8a"/><rect x="60" y="50" width="70" height="60" fill="#cfe2ee" stroke="#5c3a24" stroke-width="5"/><path d="M95 50v60M60 80h70" stroke="#5c3a24" stroke-width="3"/>';
    b += '<rect x="0" y="196" width="420" height="64" fill="#9a9a9a"/><rect x="230" y="186" width="136" height="12" fill="#b0b0b0"/><rect x="220" y="198" width="156" height="12" fill="#a4a4a4"/><rect x="210" y="210" width="176" height="12" fill="#989898"/>';
    return b;
  }
  A.hero = S(420, 260, 'A boy on the steps says thank you to a woman at her door', stoop() +
    person(300, 186, 1, { skin: '#7a4a2e', shirt: '#7b4fa0', shirt2: '#64408a', hair: '#1d140e', dress: true, long: true }) +
    person(140, 238, 0.95, { skin: '#9a6a45', shirt: '#d0533f', shirt2: '#b04332', pants: '#33415a', hair: '#151515' }) +
    bubble(30, 22, 186, 'Thank you, ma’am!', 'left'));
  A.word = S(260, 150, 'The word madam turns into ma’am', '<rect width="260" height="150" rx="10" fill="#fbf7ee"/>' +
    '<text x="130" y="56" text-anchor="middle" font-family="Nunito,sans-serif" font-size="40" font-weight="900" fill="#1c2640">ma<tspan fill="#c2410c">da</tspan>m</text>' +
    '<path d="M100 66 l20 -2 M140 66 l20 -2" stroke="#c2410c" stroke-width="3"/><path d="M130 74 v22 M122 88 l8 9 l8 -9" stroke="#1c2640" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    '<text x="130" y="134" text-anchor="middle" font-family="Nunito,sans-serif" font-size="40" font-weight="900" fill="#1b4332">ma<tspan fill="#c2410c">’</tspan>am</text>');
  A.woman = S(170, 200, 'A woman', '<rect width="170" height="200" rx="10" fill="#fdf0ee"/><rect y="170" width="170" height="30" fill="#ead6cf"/>' +
    person(85, 186, 0.95, { skin: '#c68a5a', shirt: '#7b4fa0', shirt2: '#64408a', hair: '#3a2418', dress: true, long: true }));
  A.man = S(170, 200, 'A man', '<rect width="170" height="200" rx="10" fill="#eef4fb"/><rect y="170" width="170" height="30" fill="#d6e2ef"/>' +
    person(85, 186, 0.95, { skin: '#e0b48c', shirt: '#3e6e9e', shirt2: '#335c86', hair: '#4a3a2a', tie: '#b23a3a', beard: true }));
  A.bus = S(300, 180, 'A bus with a driver at the wheel and a student getting on', '<rect width="300" height="180" fill="#dff0fb"/><rect y="150" width="300" height="30" fill="#8d8d8d"/><path d="M0 165h300" stroke="#e7e7e7" stroke-width="3" stroke-dasharray="18 14"/>' +
    '<rect x="14" y="36" width="272" height="112" rx="16" fill="#f2b632" stroke="#8a6410" stroke-width="3"/><rect x="14" y="120" width="272" height="10" fill="#d99a1c"/>' +
    '<rect x="34" y="52" width="76" height="46" rx="6" fill="#cfe8f7" stroke="#8a6410" stroke-width="2"/><rect x="200" y="52" width="70" height="46" rx="6" fill="#cfe8f7" stroke="#8a6410" stroke-width="2"/>' +
    '<g transform="translate(72,98) scale(.5)"><circle cx="0" cy="-40" r="20" fill="#a86f45"/><path d="M-21 -46 C-20 -68 20 -68 21 -46 Z" fill="#2f4f7f"/><rect x="-4" y="-50" width="30" height="5" rx="2" fill="#2f4f7f"/><circle cx="-7" cy="-40" r="2.4" fill="#222"/><circle cx="7" cy="-40" r="2.4" fill="#222"/><path d="M-6 -31 Q0 -26 6 -31" stroke="#5a2c1c" stroke-width="2.4" fill="none"/><path d="M-14 -34 C-12 -20 12 -20 14 -34 C8 -26 -8 -26 -14 -34 Z" fill="#2b1d14"/><rect x="-24" y="-18" width="48" height="20" rx="8" fill="#2f4f7f"/></g>' +
    '<circle cx="56" cy="88" r="13" fill="none" stroke="#333" stroke-width="4"/>' +
    '<rect x="126" y="52" width="58" height="96" fill="#e0e6ea" stroke="#8a6410" stroke-width="2"/><path d="M155 52v96" stroke="#8a6410" stroke-width="2"/>' +
    person(152, 146, 0.42, { skin: '#e8c09a', shirt: '#2d8a4e', shirt2: '#237040', hair: '#3a2418' }) +
    '<circle cx="64" cy="150" r="15" fill="#333"/><circle cx="64" cy="150" r="6" fill="#999"/><circle cx="240" cy="150" r="15" fill="#333"/><circle cx="240" cy="150" r="6" fill="#999"/><rect x="272" y="100" width="12" height="10" rx="3" fill="#fff3b0"/>');
  A.lunch = S(300, 180, 'A woman at the school cafeteria gives food to a student', '<rect width="300" height="180" fill="#f7efe3"/><rect y="0" width="300" height="70" fill="#e6dccb"/><path d="M0 70h300" stroke="#cbbca4" stroke-width="3"/>' +
    '<rect x="20" y="10" width="60" height="44" rx="4" fill="#fff" stroke="#b9a988" stroke-width="2"/><path d="M28 22h44M28 32h36M28 42h40" stroke="#c2410c" stroke-width="3"/>' +
    person(120, 110, 0.6, { skin: '#9a6a45', shirt: '#f4f4f4', shirt2: '#e2e2e2', hair: '#2b1d14', hairnet: true, long: false, dress: true }) +
    '<rect x="40" y="100" width="230" height="16" fill="#b9c3cb"/><rect x="40" y="116" width="230" height="64" fill="#8d99a4"/><path d="M40 116h230" stroke="#6f7b86" stroke-width="2"/>' +
    '<rect x="64" y="88" width="44" height="14" rx="3" fill="#d8dde2"/><ellipse cx="86" cy="88" rx="18" ry="5" fill="#e8b04a"/><rect x="124" y="88" width="44" height="14" rx="3" fill="#d8dde2"/><ellipse cx="146" cy="88" rx="18" ry="5" fill="#6aa84f"/>' +
    person(232, 178, 0.55, { skin: '#c68a5a', shirt: '#3e6e9e', shirt2: '#335c86', hair: '#151515' }) +
    '<rect x="186" y="90" width="44" height="8" rx="2" fill="#f0e6d4" stroke="#8a7a5a"/><circle cx="198" cy="88" r="5" fill="#e8b04a"/><circle cx="214" cy="88" r="5" fill="#6aa84f"/>');
  A.police = S(300, 180, 'A woman police officer helps a student cross the street', '<rect width="300" height="180" fill="#dbeaf3"/><rect x="0" y="40" width="70" height="90" fill="#c9b9a6"/><rect x="230" y="30" width="70" height="100" fill="#b7c3a8"/><rect x="10" y="54" width="18" height="20" fill="#eef5fa"/><rect x="40" y="54" width="18" height="20" fill="#eef5fa"/><rect x="244" y="48" width="18" height="20" fill="#eef5fa"/><rect x="272" y="48" width="18" height="20" fill="#eef5fa"/>' +
    '<rect y="130" width="300" height="50" fill="#6f6f6f"/><g fill="#f4f4f4">' + [0, 1, 2, 3, 4, 5, 6].map(function (i) { return '<rect x="' + (40 + i * 32) + '" y="134" width="18" height="42"/>'; }).join('') + '</g>' +
    '<rect x="274" y="60" width="6" height="74" fill="#444"/><rect x="266" y="44" width="22" height="34" rx="4" fill="#333"/><circle cx="277" cy="54" r="4" fill="#555"/><circle cx="277" cy="68" r="4" fill="#5ad16b"/>' +
    person(110, 172, 0.68, { skin: '#7a4a2e', shirt: '#22345a', shirt2: '#1a2a4a', pants: '#1a2a4a', hair: '#1d140e', cap: '#22345a', badge: true, wave: true, bun: true }) +
    person(176, 172, 0.55, { skin: '#e8c09a', shirt: '#d0533f', shirt2: '#b04332', hair: '#3a2418' }) +
    '<rect x="186" y="96" width="16" height="24" rx="4" fill="#2d8a4e"/>');
  A.wallet = S(300, 180, 'A man in a store drops his wallet and walks away', '<rect width="300" height="180" fill="#f2f4f6"/><rect y="0" width="300" height="20" fill="#2d8a4e"/>' +
    '<rect x="10" y="30" width="80" height="120" fill="#d9c7a7"/><rect x="10" y="60" width="80" height="4" fill="#a8916b"/><rect x="10" y="94" width="80" height="4" fill="#a8916b"/><rect x="10" y="128" width="80" height="4" fill="#a8916b"/>' +
    '<rect x="16" y="40" width="14" height="20" fill="#e85d5d"/><rect x="34" y="44" width="14" height="16" fill="#f2b632"/><rect x="52" y="40" width="14" height="20" fill="#5a7fb5"/><rect x="18" y="74" width="20" height="20" fill="#6aa84f"/><rect x="44" y="72" width="20" height="22" fill="#e8b04a"/><rect x="18" y="106" width="60" height="22" fill="#c9d3dc"/>' +
    '<rect y="150" width="300" height="30" fill="#c9cfd4"/>' +
    person(210, 168, 0.7, { skin: '#c68a5a', shirt: '#6b8e4e', shirt2: '#587a3e', hair: '#6a6a6a', glasses: true }) +
    '<path d="M244 120 q10 6 14 0" stroke="#999" stroke-width="2" fill="none"/>' +
    '<g transform="translate(150,160) rotate(-12)"><rect x="-14" y="-8" width="28" height="16" rx="3" fill="#6b3b20"/><rect x="-14" y="-8" width="28" height="6" rx="2" fill="#8a4e2c"/><rect x="-4" y="-4" width="10" height="3" fill="#e7c36a"/></g>' +
    '<path d="M150 136 v-10 M142 140 l-7 -7 M158 140 l7 -7" stroke="#c2410c" stroke-width="3" stroke-linecap="round"/>' +
    person(100, 168, 0.55, { skin: '#9a6a45', shirt: '#7b4fa0', shirt2: '#64408a', hair: '#151515', wave: true }));
  A.roger = S(420, 260, 'A teenage boy stands on the steps and looks back at a closed door', stoop() +
    '<rect x="250" y="40" width="96" height="150" fill="#3e2716"/>' +
    person(150, 236, 0.9, { skin: '#9a6a45', shirt: '#d0533f', shirt2: '#b04332', pants: '#33415a', hair: '#151515', frown: true }) );
})();

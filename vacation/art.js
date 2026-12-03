/* vacation/art.js — T-508 (Nov 30 2026). Drawings for "What did you do this vacation?" (ELD 101 + ELD 103).
   Flat layered SVG, two or three tones per surface, muted palette. window.VAC_ART[name]() -> svg string.
   Captions live in the page, never here, so no picture answers a question. */
(function () {
  var A = window.VAC_ART = {};
  function svg(w, h, body, label) {
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + (label || '') + '">' + body + '</svg>';
  }
  function snow(n, w, h, seed) {
    var s = '', x = seed || 7;
    for (var i = 0; i < n; i++) { x = (x * 9301 + 49297) % 233280; var a = x / 233280; x = (x * 9301 + 49297) % 233280; var b = x / 233280;
      s += '<circle cx="' + (a * w).toFixed(1) + '" cy="' + (b * h).toFixed(1) + '" r="' + (1.2 + (i % 3) * 0.7) + '" fill="#fff" opacity=".9"/>'; }
    return s;
  }
  function windows(x, y, cols, rows, dx, dy, w, h, lit) {
    var s = '';
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
      var on = lit && ((r * 7 + c * 3) % 5 !== 0);
      s += '<rect x="' + (x + c * dx) + '" y="' + (y + r * dy) + '" width="' + w + '" height="' + h + '" fill="' + (on ? '#f7d774' : '#5b6b86') + '" opacity="' + (on ? 1 : .55) + '"/>';
    }
    return s;
  }
  /* Mr. Toby: winter hat, scarf, long coat. x,y = feet center. s = scale */
  function toby(x, y, s, wave) {
    s = s || 1;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<rect x="-15" y="-34" width="11" height="34" rx="4" fill="#2b2f3a"/><rect x="4" y="-34" width="11" height="34" rx="4" fill="#2b2f3a"/>' +
      '<ellipse cx="-10" cy="-1" rx="10" ry="5" fill="#3a2a1e"/><ellipse cx="10" cy="-1" rx="10" ry="5" fill="#3a2a1e"/>' +
      '<path d="M-24 -100 Q0 -112 24 -100 L28 -30 Q0 -24 -28 -30 Z" fill="#2f5d7c"/>' +
      '<path d="M0 -104 L0 -30" stroke="#24485f" stroke-width="2"/>' +
      '<circle cx="4" cy="-86" r="2" fill="#1c3447"/><circle cx="4" cy="-70" r="2" fill="#1c3447"/><circle cx="4" cy="-54" r="2" fill="#1c3447"/>' +
      '<path d="M-24 -98 Q-36 -70 -30 -46" stroke="#2f5d7c" stroke-width="11" fill="none" stroke-linecap="round"/>' +
      (wave ? '<path d="M24 -98 Q42 -112 44 -134" stroke="#2f5d7c" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="44" cy="-138" r="7" fill="#d9a77c"/>'
            : '<path d="M24 -98 Q36 -70 30 -46" stroke="#2f5d7c" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="30" cy="-44" r="6.5" fill="#d9a77c"/>') +
      '<circle cx="-30" cy="-44" r="6.5" fill="#d9a77c"/>' +
      '<path d="M-17 -106 Q0 -98 17 -106 L15 -96 Q0 -90 -15 -96 Z" fill="#c0392b"/><rect x="6" y="-100" width="8" height="26" rx="3" fill="#c0392b"/>' +
      '<path d="M8 -80 l0 6 M11 -80 l0 6" stroke="#8e2a20" stroke-width="1.4"/>' +
      '<circle cx="0" cy="-124" r="17" fill="#d9a77c"/>' +
      '<path d="M-17 -128 Q0 -152 17 -128 Z" fill="#1f7a4d"/><rect x="-18" y="-131" width="36" height="7" rx="3" fill="#f2c230"/><circle cx="0" cy="-150" r="5" fill="#f2c230"/>' +
      '<circle cx="-6" cy="-122" r="2" fill="#2a1d14"/><circle cx="6" cy="-122" r="2" fill="#2a1d14"/>' +
      '<path d="M-6 -114 Q0 -109 6 -114" stroke="#7a3b26" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<path d="M-17 -124 Q-20 -112 -12 -106 M17 -124 Q20 -112 12 -106" stroke="#7b5a43" stroke-width="2" fill="none"/>' +
      '</g>';
  }
  /* his mother: gray bun, glasses, purple coat */
  function mom(x, y, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<rect x="-11" y="-28" width="8" height="28" rx="3" fill="#4a3b52"/><rect x="3" y="-28" width="8" height="28" rx="3" fill="#4a3b52"/>' +
      '<ellipse cx="-8" cy="-1" rx="8" ry="4" fill="#2a1d14"/><ellipse cx="8" cy="-1" rx="8" ry="4" fill="#2a1d14"/>' +
      '<path d="M-20 -86 Q0 -96 20 -86 L26 -24 Q0 -18 -26 -24 Z" fill="#7d4f9e"/>' +
      '<path d="M-20 -84 Q-30 -60 -22 -40" stroke="#7d4f9e" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="-22" cy="-38" r="5.5" fill="#e3b892"/>' +
      '<path d="M20 -84 Q30 -60 22 -40" stroke="#7d4f9e" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="22" cy="-38" r="5.5" fill="#e3b892"/>' +
      '<rect x="-10" y="-60" width="20" height="16" rx="3" fill="#a0522d"/><path d="M-6 -60 Q0 -70 6 -60" stroke="#6b3a1f" stroke-width="2" fill="none"/>' +
      '<circle cx="0" cy="-106" r="15" fill="#e3b892"/>' +
      '<path d="M-15 -106 Q-16 -124 0 -124 Q16 -124 15 -106 Q10 -116 0 -116 Q-10 -116 -15 -106 Z" fill="#c9c9cf"/><circle cx="0" cy="-126" r="8" fill="#c9c9cf"/>' +
      '<circle cx="-5" cy="-105" r="4.5" fill="none" stroke="#3b3b44" stroke-width="1.6"/><circle cx="5" cy="-105" r="4.5" fill="none" stroke="#3b3b44" stroke-width="1.6"/><path d="M-0.5 -105 h1" stroke="#3b3b44" stroke-width="1.6"/>' +
      '<circle cx="-5" cy="-105" r="1.5" fill="#2a1d14"/><circle cx="5" cy="-105" r="1.5" fill="#2a1d14"/>' +
      '<path d="M-5 -97 Q0 -93 5 -97" stroke="#8a4b3a" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
      '<circle cx="-9" cy="-99" r="2.5" fill="#f0a3a3" opacity=".6"/><circle cx="9" cy="-99" r="2.5" fill="#f0a3a3" opacity=".6"/>' +
      '</g>';
  }
  function taxi(x, y) {
    return '<g transform="translate(' + x + ',' + y + ')">' +
      '<path d="M0 -22 L14 -40 L70 -40 L86 -22 L100 -22 Q106 -22 106 -16 L106 -4 L-6 -4 L-6 -16 Q-6 -22 0 -22 Z" fill="#f2c230"/>' +
      '<path d="M18 -37 L30 -37 L30 -24 L10 -24 Z M34 -37 L66 -37 L80 -24 L34 -24 Z" fill="#bcd6ea"/>' +
      '<rect x="38" y="-48" width="22" height="8" rx="2" fill="#2b2f3a"/><text x="49" y="-42" font-size="6" font-family="Nunito,sans-serif" font-weight="900" fill="#f2c230" text-anchor="middle">TAXI</text>' +
      '<path d="M-6 -12 L106 -12" stroke="#1c2640" stroke-width="3" stroke-dasharray="6 4"/>' +
      '<circle cx="18" cy="-4" r="9" fill="#2b2f3a"/><circle cx="18" cy="-4" r="4" fill="#9aa3ad"/><circle cx="84" cy="-4" r="9" fill="#2b2f3a"/><circle cx="84" cy="-4" r="4" fill="#9aa3ad"/>' +
      '<rect x="100" y="-20" width="6" height="5" fill="#fff3b0"/></g>';
  }
  function lion(x, y, s) {   /* the hidden Galileo lion (tap = fireworks) */
    return '<g class="lion" id="lionB" transform="translate(' + x + ',' + y + ') scale(' + (s || 1) + ')">' +
      '<circle r="13" fill="#c8741e"/><circle r="9" fill="#f2b14a"/><circle cx="-3" cy="-2" r="1.3" fill="#2a1d14"/><circle cx="3" cy="-2" r="1.3" fill="#2a1d14"/>' +
      '<path d="M-2 2 L2 2 L0 4 Z" fill="#7a3b26"/><circle cx="-8" cy="-9" r="3" fill="#c8741e"/><circle cx="8" cy="-9" r="3" fill="#c8741e"/></g>';
  }

  /* 1. the opening scene: New York in the snow */
  A.nyc = function () {
    var b = '<defs><linearGradient id="vsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb4cc"/><stop offset="1" stop-color="#dfe6ee"/></linearGradient></defs>' +
      '<rect width="640" height="330" fill="url(#vsky)"/>' +
      /* far skyline */
      '<g fill="#8193ab"><rect x="0" y="120" width="50" height="160"/><rect x="48" y="90" width="40" height="190"/><rect x="560" y="100" width="44" height="180"/><rect x="600" y="130" width="40" height="150"/>' +
      '<rect x="380" y="110" width="36" height="170"/><rect x="470" y="140" width="40" height="140"/></g>' +
      /* the tall spire building */
      '<g><rect x="250" y="70" width="70" height="210" fill="#6b7d99"/><rect x="262" y="48" width="46" height="26" fill="#6b7d99"/><rect x="274" y="28" width="22" height="22" fill="#6b7d99"/>' +
      '<rect x="283" y="2" width="4" height="28" fill="#5a6b86"/>' + windows(258, 84, 6, 11, 10, 17, 5, 9, true) + '</g>' +
      '<g><rect x="96" y="60" width="80" height="220" fill="#56657d"/>' + windows(104, 70, 6, 12, 12, 17, 6, 10, true) + '<rect x="96" y="56" width="80" height="6" fill="#47546a"/></g>' +
      '<g><rect x="176" y="120" width="70" height="160" fill="#7a6a5b"/>' + windows(184, 130, 5, 8, 12, 18, 6, 10, false) + '<path d="M176 120 L211 96 L246 120 Z" fill="#6a5b4d"/></g>' +
      '<g><rect x="420" y="80" width="60" height="200" fill="#4d5a70"/>' + windows(427, 90, 4, 11, 13, 17, 7, 10, true) + '</g>' +
      '<g><rect x="490" y="150" width="70" height="130" fill="#8c5e4c"/>' + windows(498, 160, 5, 6, 12, 18, 6, 10, false) +
      '<path d="M500 170 l10 0 M500 206 l10 0" stroke="#3b2c25" stroke-width="2"/></g>' +
      /* street */
      '<rect y="270" width="640" height="60" fill="#c7ccd3"/><rect y="270" width="640" height="8" fill="#e8ecf0"/><rect y="300" width="640" height="30" fill="#5c6470"/>' +
      '<path d="M0 314 L640 314" stroke="#e6e9ec" stroke-width="3" stroke-dasharray="22 16"/>' +
      /* lamp post + snow piles */
      '<rect x="560" y="180" width="6" height="92" fill="#2b2f3a"/><path d="M553 182 Q563 168 573 182 Z" fill="#2b2f3a"/><circle cx="563" cy="186" r="5" fill="#f7d774"/>' +
      '<ellipse cx="40" cy="274" rx="46" ry="10" fill="#fff"/><ellipse cx="600" cy="274" rx="50" ry="10" fill="#fff"/>' +
      taxi(400, 318) +
      /* suitcase */
      '<g><rect x="120" y="236" width="40" height="34" rx="5" fill="#b5451b"/><rect x="132" y="228" width="16" height="9" rx="3" fill="none" stroke="#2b2f3a" stroke-width="3"/>' +
      '<path d="M128 236 v34 M152 236 v34" stroke="#8e3414" stroke-width="2"/><circle cx="126" cy="272" r="3" fill="#2b2f3a"/><circle cx="154" cy="272" r="3" fill="#2b2f3a"/></g>' +
      toby(205, 284, 1.15, true) + mom(285, 284, 1.05) +
      snow(70, 640, 270, 11) + lion(612, 260, .7);
    return svg(640, 330, b, 'A city street in the snow with two people and a taxi');
  };
  /* 2. the plane */
  A.plane = function () {
    var b = '<rect width="200" height="150" fill="#bfe0f5"/>' +
      '<ellipse cx="40" cy="120" rx="40" ry="14" fill="#fff"/><ellipse cx="70" cy="126" rx="34" ry="12" fill="#fff"/><ellipse cx="160" cy="30" rx="30" ry="10" fill="#fff"/><ellipse cx="180" cy="36" rx="22" ry="8" fill="#fff"/>' +
      '<g transform="translate(100,72) rotate(-8)">' +
      '<path d="M-70 0 Q-70 -14 -50 -14 L52 -14 Q78 -12 84 0 Q78 12 52 14 L-50 14 Q-70 14 -70 0 Z" fill="#f4f6f8" stroke="#8a96a3" stroke-width="1.5"/>' +
      '<path d="M-60 -12 L-74 -38 L-58 -38 L-40 -12 Z" fill="#1f7a4d"/>' +
      '<path d="M-6 6 L-36 44 L-20 44 L22 8 Z" fill="#d7dde3" stroke="#8a96a3" stroke-width="1.2"/><path d="M-6 -6 L-26 -30 L-14 -30 L14 -8 Z" fill="#c7ced5"/>' +
      '<rect x="-34" y="-6" width="80" height="3" fill="#1f7a4d"/>' + windows(-40, -3, 9, 1, 9, 0, 5, 5, false).replace(/#5b6b86/g, '#4b6a8c') +
      '<path d="M66 -8 Q76 -4 78 0 L66 0 Z" fill="#4b6a8c"/><ellipse cx="0" cy="16" rx="12" ry="5" fill="#9aa3ad"/></g>';
    return svg(200, 150, b, 'An airplane in the sky');
  };
  /* 3. the big coat in the cold */
  A.coat = function () {
    var b = '<rect width="200" height="150" fill="#d6e2ee"/><rect y="120" width="200" height="30" fill="#fff"/>' +
      '<path d="M0 120 Q50 112 100 120 T200 118 L200 124 L0 124 Z" fill="#eef3f7"/>' +
      '<g transform="translate(100,138) scale(.82)">' + toby(0, 0, 1, false) +
      '<path d="M-30 -96 Q-38 -60 -34 -28 L34 -28 Q38 -60 30 -96 Q0 -106 -30 -96 Z" fill="#3c6f94" opacity=".65"/>' +
      '<path d="M-31 -80 h62 M-33 -62 h66 M-34 -44 h68" stroke="#2e5978" stroke-width="2"/></g>' +
      '<g fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"><path d="M126 46 q8 -6 16 0 q8 6 16 0"/><path d="M130 56 q7 -5 14 0"/></g>' +
      '<g transform="translate(26,34)"><circle r="14" fill="none" stroke="#5c7a99" stroke-width="2"/><rect x="-3" y="-30" width="6" height="34" rx="3" fill="#fff" stroke="#5c7a99" stroke-width="2"/><circle r="9" fill="#2f6fbd"/><rect x="-1.5" y="-22" width="3" height="18" fill="#2f6fbd"/></g>' +
      snow(34, 200, 120, 5);
    return svg(200, 150, b, 'A man in a big coat in the snow');
  };
  /* 4. turkey dinner */
  A.turkey = function () {
    var b = '<rect width="200" height="150" fill="#f6e7cf"/>' +
      '<rect x="128" y="10" width="58" height="50" fill="#2d4b6b"/><rect x="128" y="10" width="58" height="50" fill="none" stroke="#7a5a3a" stroke-width="4"/><path d="M157 10 v50 M128 35 h58" stroke="#7a5a3a" stroke-width="3"/>' +
      snow(10, 58, 50, 3).replace(/<circle cx="([\d.]+)" cy="([\d.]+)"/g, function (m, x, y) { return '<circle cx="' + (128 + +x) + '" cy="' + (10 + +y) + '"'; }) +
      '<rect x="0" y="92" width="200" height="58" fill="#b5451b"/><rect x="0" y="92" width="200" height="8" fill="#d06a3a"/>' +
      '<path d="M0 100 L200 100" stroke="#fff" stroke-width="1" stroke-dasharray="4 4" opacity=".6"/>' +
      '<ellipse cx="100" cy="104" rx="58" ry="14" fill="#e9edf0"/><ellipse cx="100" cy="102" rx="50" ry="11" fill="#fff"/>' +
      '<path d="M64 98 Q66 64 100 62 Q136 64 138 98 Z" fill="#b8682b"/><path d="M72 90 Q80 72 100 70 Q120 72 128 90" fill="none" stroke="#d48a45" stroke-width="5"/>' +
      '<path d="M132 82 L150 74 L154 80 L136 90 Z" fill="#b8682b"/><circle cx="154" cy="76" r="5" fill="#fff"/><path d="M68 82 L50 74 L46 80 L64 90 Z" fill="#b8682b"/><circle cx="46" cy="76" r="5" fill="#fff"/>' +
      '<circle cx="80" cy="100" r="4" fill="#4a8f3a"/><circle cx="120" cy="100" r="4" fill="#4a8f3a"/><circle cx="92" cy="104" r="3" fill="#c0392b"/><circle cx="110" cy="104" r="3" fill="#c0392b"/>' +
      '<ellipse cx="22" cy="118" rx="18" ry="6" fill="#fff"/><ellipse cx="178" cy="118" rx="18" ry="6" fill="#fff"/>' +
      '<ellipse cx="22" cy="116" rx="9" ry="4" fill="#f0e3c0"/><ellipse cx="178" cy="116" rx="9" ry="4" fill="#f0e3c0"/>' +
      '<rect x="30" y="66" width="6" height="26" fill="#f4eedc"/><path d="M33 58 Q37 63 33 66 Q29 63 33 58" fill="#f2b14a"/>' +
      '<rect x="164" y="66" width="6" height="26" fill="#f4eedc"/><path d="M167 58 Q171 63 167 66 Q163 63 167 58" fill="#f2b14a"/>';
    return svg(200, 150, b, 'A turkey dinner on a table');
  };
  /* 5. Central Park */
  A.park = function () {
    function tree(x, y, s) { return '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')"><rect x="-3" y="-40" width="6" height="40" fill="#5a3e2b"/>' +
      '<path d="M0 -30 L-14 -48 M0 -24 L14 -44 M0 -38 L-6 -58 M0 -36 L8 -60" stroke="#5a3e2b" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="-12" cy="-50" r="6" fill="#d9822b" opacity=".85"/><circle cx="10" cy="-54" r="5" fill="#e3a33b" opacity=".85"/><circle cx="2" cy="-60" r="6" fill="#c0612b" opacity=".85"/></g>'; }
    var b = '<rect width="200" height="150" fill="#cfdbe6"/>' +
      '<g fill="#9aa9bb"><rect x="0" y="34" width="22" height="50"/><rect x="24" y="20" width="18" height="64"/><rect x="150" y="26" width="20" height="58"/><rect x="172" y="40" width="28" height="44"/><rect x="96" y="30" width="16" height="54"/></g>' +
      '<rect y="80" width="200" height="70" fill="#a9b98a"/><ellipse cx="120" cy="108" rx="64" ry="14" fill="#8fb3cf"/><path d="M80 106 q10 -3 20 0 M126 112 q10 -3 20 0" stroke="#fff" stroke-width="1.5" fill="none"/>' +
      '<path d="M0 140 Q60 120 100 132 T200 128 L200 150 L0 150 Z" fill="#d9cbb0"/>' +
      tree(24, 126, 1) + tree(184, 120, .9) + tree(60, 104, .7) +
      '<g transform="translate(140,140)"><rect x="-20" y="-14" width="40" height="4" fill="#7a5a3a"/><rect x="-20" y="-22" width="40" height="3" fill="#7a5a3a"/><rect x="-18" y="-10" width="3" height="10" fill="#2b2f3a"/><rect x="15" y="-10" width="3" height="10" fill="#2b2f3a"/></g>' +
      '<g transform="translate(92,142) scale(.42)">' + toby(-20, 0, 1, false) + mom(26, 0, 1) + '</g>';
    return svg(200, 150, b, 'A big park in the city with trees and a lake');
  };
  /* 6. pretzel cart (with a pigeon for ELD 103) */
  A.pretzel = function () {
    var b = '<rect width="200" height="150" fill="#dfe6ee"/><rect y="118" width="200" height="32" fill="#c7ccd3"/>' +
      '<path d="M40 30 Q100 6 160 30 Z" fill="#f2c230"/><path d="M40 30 Q100 6 160 30" fill="none" stroke="#c0392b" stroke-width="3" stroke-dasharray="10 10"/><rect x="98" y="30" width="4" height="34" fill="#6b7480"/>' +
      '<rect x="50" y="64" width="100" height="48" rx="4" fill="#9aa3ad"/><rect x="50" y="64" width="100" height="10" fill="#c0392b"/><rect x="58" y="80" width="84" height="24" fill="#cfd6dd"/>' +
      '<text x="100" y="72" font-size="8" font-family="Nunito,sans-serif" font-weight="900" fill="#fff" text-anchor="middle">HOT PRETZELS</text>' +
      '<circle cx="66" cy="116" r="8" fill="#2b2f3a"/><circle cx="134" cy="116" r="8" fill="#2b2f3a"/>' +
      '<g transform="translate(100,92)"><path d="M-22 4 Q-26 -16 -8 -14 Q4 -12 0 0 Q-4 12 8 14 Q26 16 22 -4 Q18 -18 4 -10 Q-8 -2 -12 10" fill="none" stroke="#8a4b1e" stroke-width="7" stroke-linecap="round"/>' +
      '<circle cx="-14" cy="-6" r="1.2" fill="#fff"/><circle cx="12" cy="6" r="1.2" fill="#fff"/><circle cx="2" cy="-4" r="1.2" fill="#fff"/></g>' +
      '<g transform="translate(176,126)"><ellipse rx="12" ry="8" fill="#7e8794"/><circle cx="-10" cy="-8" r="6" fill="#6b7480"/><path d="M-16 -8 l-5 2 l5 1 Z" fill="#e3a33b"/><circle cx="-11" cy="-9" r="1.2" fill="#c0392b"/>' +
      '<path d="M-6 -4 q4 -2 8 0" stroke="#5aa58b" stroke-width="2" fill="none"/><path d="M10 0 l8 -4 l-2 6 Z" fill="#5c6470"/><path d="M-2 8 v5 M4 8 v5" stroke="#e3a33b" stroke-width="1.5"/></g>';
    return svg(200, 150, b, 'A street cart that sells pretzels');
  };
  /* 7. the subway */
  A.subway = function () {
    var b = '<rect width="200" height="150" fill="#d8d2c4"/>' + '<rect y="0" width="200" height="16" fill="#3c3f46"/>' +
      '<rect x="58" y="22" width="84" height="16" rx="3" fill="#1c2640"/><text x="100" y="34" font-size="10" font-family="Nunito,sans-serif" font-weight="900" fill="#fff" text-anchor="middle">DOWNTOWN</text>' +
      '<g><rect x="0" y="46" width="200" height="72" rx="6" fill="#c9ced6"/><rect x="0" y="52" width="200" height="6" fill="#2f6fbd"/>' +
      '<rect x="16" y="64" width="34" height="26" rx="3" fill="#4b6a8c"/><rect x="150" y="64" width="34" height="26" rx="3" fill="#4b6a8c"/>' +
      '<rect x="72" y="62" width="26" height="54" fill="#8e98a4"/><rect x="102" y="62" width="26" height="54" fill="#8e98a4"/><rect x="76" y="66" width="18" height="24" fill="#4b6a8c"/><rect x="106" y="66" width="18" height="24" fill="#4b6a8c"/>' +
      '<circle cx="160" cy="58" r="0" fill="none"/><circle cx="186" cy="100" r="9" fill="#ee6c4d"/><text x="186" y="104" font-size="11" font-family="Nunito,sans-serif" font-weight="900" fill="#fff" text-anchor="middle">4</text></g>' +
      '<rect y="118" width="200" height="32" fill="#9d978a"/><rect y="118" width="200" height="5" fill="#f2c230"/>' +
      '<g transform="translate(40,146) scale(.33)">' + toby(0, 0, 1, false) + '</g>';
    return svg(200, 150, b, 'A subway train at a station');
  };
  /* 8. tall buildings, looking up at night */
  A.buildings = function () {
    var b = '<rect width="200" height="150" fill="#1d2a4a"/><circle cx="170" cy="24" r="10" fill="#f4efd0"/><circle cx="174" cy="21" r="9" fill="#1d2a4a"/>' +
      '<g><path d="M0 150 L30 20 L70 20 L60 150 Z" fill="#33415f"/>' + '<path d="M140 150 L130 10 L172 22 L200 150 Z" fill="#2b3754"/><path d="M72 150 L84 0 L118 0 L128 150 Z" fill="#3c4b6b"/></g>' +
      windows(88, 10, 3, 9, 10, 15, 5, 8, true) + windows(36, 34, 2, 7, 11, 16, 5, 8, true) + windows(142, 34, 3, 7, 11, 16, 5, 8, true) +
      '<circle cx="20" cy="18" r="1.3" fill="#fff"/><circle cx="56" cy="8" r="1" fill="#fff"/><circle cx="190" cy="60" r="1.2" fill="#fff"/><circle cx="124" cy="14" r="1" fill="#fff"/>';
    return svg(200, 150, b, 'Very tall buildings at night');
  };
  /* 9. missing his students: a classroom in a thought bubble */
  A.miss = function () {
    var b = '<rect width="200" height="150" fill="#f4efe4"/>' +
      '<g transform="translate(52,146) scale(.62)">' + toby(0, 0, 1, false) + '</g>' +
      '<circle cx="78" cy="58" r="4" fill="#fff" stroke="#1c2640" stroke-width="1.5"/><circle cx="88" cy="46" r="6" fill="#fff" stroke="#1c2640" stroke-width="1.5"/>' +
      '<path d="M96 8 Q150 -4 186 14 Q200 40 186 66 Q150 84 104 70 Q86 40 96 8 Z" fill="#fff" stroke="#1c2640" stroke-width="2"/>' +
      '<rect x="112" y="16" width="62" height="26" rx="2" fill="#1f5b3f"/><text x="143" y="33" font-size="9" font-family="Nunito,sans-serif" font-weight="900" fill="#fff" text-anchor="middle">ELD 101</text>' +
      '<g fill="#d6b48a"><rect x="110" y="52" width="16" height="8"/><rect x="134" y="52" width="16" height="8"/><rect x="158" y="52" width="16" height="8"/></g>' +
      '<circle cx="118" cy="48" r="5" fill="#7b4a2b"/><circle cx="142" cy="48" r="5" fill="#2a1d14"/><path d="M161 44 a5 5 0 0 1 10 0 v6 h-10 Z" fill="#2f6fbd"/>' +
      '<path d="M150 98 c-6 -10 -22 -6 -16 6 l16 16 l16 -16 c6 -12 -10 -16 -16 -6 Z" fill="#d9567f"/>';
    return svg(200, 150, b, 'A man thinking about a classroom');
  };
  /* 10. ELD 103: sleeping when the phone rang */
  A.phone = function () {
    var b = '<rect width="200" height="150" fill="#2b3557"/><rect x="18" y="16" width="44" height="40" fill="#1a2140" stroke="#8a7a5a" stroke-width="3"/><circle cx="48" cy="28" r="6" fill="#f4efd0"/>' +
      '<rect x="20" y="96" width="140" height="30" rx="4" fill="#8c5e4c"/><rect x="20" y="86" width="140" height="16" rx="6" fill="#dfe6ee"/><rect x="14" y="70" width="10" height="64" rx="3" fill="#6b4636"/>' +
      '<ellipse cx="40" cy="84" rx="18" ry="8" fill="#fff"/><circle cx="44" cy="78" r="10" fill="#d9a77c"/><path d="M40 78 q3 2 6 0" stroke="#2a1d14" stroke-width="1.5" fill="none"/>' +
      '<path d="M50 84 Q100 70 156 86 L156 98 L52 98 Z" fill="#5a8fc6"/>' +
      '<text x="70" y="62" font-size="14" font-family="Nunito,sans-serif" font-weight="900" fill="#c9d6ff">z z z</text>' +
      '<rect x="168" y="96" width="24" height="30" fill="#6b4636"/><g transform="translate(180,90) rotate(-12)"><rect x="-7" y="-12" width="14" height="24" rx="3" fill="#111"/><rect x="-5" y="-9" width="10" height="16" fill="#7fd1ff"/></g>' +
      '<g stroke="#f2c230" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M164 74 q-6 -8 0 -16"/><path d="M196 74 q6 -8 0 -16"/><path d="M158 78 q-10 -12 0 -24"/></g>';
    return svg(200, 150, b, 'A person sleeping and a phone ringing');
  };
  /* 11. ELD 103: by the time I woke up — empty breakfast plates and a clock */
  A.late = function () {
    var b = '<rect width="200" height="150" fill="#fbecd0"/><rect y="96" width="200" height="54" fill="#c7a27a"/>' +
      '<g transform="translate(150,40)"><circle r="26" fill="#fff" stroke="#1c2640" stroke-width="3"/><path d="M0 0 L0 -18 M0 0 L14 6" stroke="#1c2640" stroke-width="3" stroke-linecap="round"/><circle r="2.5" fill="#c0392b"/>' +
      '<g fill="#1c2640"><circle cx="0" cy="-22" r="1.6"/><circle cx="22" cy="0" r="1.6"/><circle cx="0" cy="22" r="1.6"/><circle cx="-22" cy="0" r="1.6"/></g></g>' +
      '<ellipse cx="50" cy="104" rx="26" ry="7" fill="#fff"/><ellipse cx="110" cy="108" rx="26" ry="7" fill="#fff"/><path d="M40 102 q6 -3 12 0" stroke="#e3a33b" stroke-width="2" fill="none"/>' +
      '<rect x="78" y="76" width="12" height="20" rx="2" fill="#dfe6ee" stroke="#9aa3ad"/><path d="M90 80 q8 2 0 10" stroke="#9aa3ad" stroke-width="2" fill="none"/>' +
      '<g transform="translate(36,90) scale(.5)">' + mom(0, 0, 1) + '</g>' +
      '<g transform="translate(184,144) scale(.4)"><circle cx="0" cy="-124" r="17" fill="#d9a77c"/><path d="M-14 -136 q14 -12 28 0" stroke="#2a1d14" stroke-width="6" fill="none"/><rect x="-22" y="-106" width="44" height="76" rx="12" fill="#7fb3d5"/><path d="M-6 -126 h4 M4 -126 h4" stroke="#2a1d14" stroke-width="2"/></g>';
    return svg(200, 150, b, 'Empty breakfast plates and a clock');
  };
  /* 12. ELD 103: used to ice-skate */
  A.skate = function () {
    var b = '<rect width="200" height="150" fill="#cfe3f2"/><rect y="70" width="200" height="80" fill="#e6f2fa"/><ellipse cx="100" cy="112" rx="96" ry="30" fill="#bfe0f5"/>' +
      '<path d="M30 112 q40 -14 80 0 t70 0" stroke="#fff" stroke-width="2" fill="none"/>' +
      '<g fill="#9aa9bb"><rect x="10" y="30" width="18" height="40"/><rect x="30" y="18" width="16" height="52"/><rect x="160" y="24" width="22" height="46"/></g>' +
      '<g transform="translate(96,118) rotate(-10)"><circle cx="0" cy="-62" r="9" fill="#d9a77c"/><path d="M-8 -68 q8 -10 16 0" fill="#1f7a4d"/><rect x="-9" y="-54" width="18" height="28" rx="6" fill="#c0392b"/>' +
      '<path d="M-9 -48 L-26 -38 M9 -48 L26 -58" stroke="#c0392b" stroke-width="6" stroke-linecap="round"/><path d="M-4 -26 L-10 -4 M4 -26 L16 -10" stroke="#2b2f3a" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M-16 -2 h12 M10 -8 l10 4" stroke="#9aa3ad" stroke-width="2.5" stroke-linecap="round"/></g>' +
      '<rect x="126" y="12" width="64" height="20" rx="4" fill="#fff" stroke="#1c2640" stroke-width="1.5"/><text x="158" y="26" font-size="10" font-family="Nunito,sans-serif" font-weight="900" fill="#1c2640" text-anchor="middle">1986</text>';
    return svg(200, 150, b, 'A boy ice skating on a frozen lake');
  };
  /* 13. the microphone (record step) */
  A.mic = function () {
    var b = '<rect width="200" height="150" fill="#f3eefb"/>' +
      '<g transform="translate(100,70)"><rect x="-20" y="-50" width="40" height="64" rx="20" fill="#3c3489"/><path d="M-20 -30 h40 M-20 -18 h40 M-20 -6 h40" stroke="#6c63c9" stroke-width="2"/>' +
      '<path d="M-32 0 Q-32 32 0 32 Q32 32 32 0" stroke="#1c2640" stroke-width="5" fill="none"/><rect x="-3" y="32" width="6" height="22" fill="#1c2640"/><rect x="-24" y="54" width="48" height="8" rx="4" fill="#1c2640"/>' +
      '<circle cx="48" cy="-40" r="7" fill="#dd3b33"/></g>' +
      '<g stroke="#6c63c9" stroke-width="3" fill="none" stroke-linecap="round"><path d="M48 40 q-10 30 0 60"/><path d="M34 30 q-16 40 0 80"/><path d="M152 40 q10 30 0 60"/><path d="M166 30 q16 40 0 80"/></g>';
    return svg(200, 150, b, 'A microphone');
  };
  /* 14. two truths and a lie */
  A.lie = function () {
    var b = '<rect width="200" height="150" fill="#fff8dc"/>' +
      '<g font-family="Nunito,sans-serif" font-weight="900" text-anchor="middle">' +
      '<g transform="translate(40,70)"><rect x="-30" y="-34" width="60" height="68" rx="8" fill="#e8f7ee" stroke="#2f7d4f" stroke-width="3"/><text y="12" font-size="34" fill="#2f7d4f">✓</text></g>' +
      '<g transform="translate(100,70)"><rect x="-30" y="-34" width="60" height="68" rx="8" fill="#e8f7ee" stroke="#2f7d4f" stroke-width="3"/><text y="12" font-size="34" fill="#2f7d4f">✓</text></g>' +
      '<g transform="translate(160,70) rotate(6)"><rect x="-30" y="-34" width="60" height="68" rx="8" fill="#fde6e2" stroke="#b5451b" stroke-width="3"/><text y="14" font-size="38" fill="#b5451b">?</text></g></g>' +
      '<text x="100" y="134" font-size="13" font-family="Nunito,sans-serif" font-weight="900" fill="#1c2640" text-anchor="middle">2 true + 1 not true</text>';
    return svg(200, 150, b, 'Two cards with checks and one card with a question mark');
  };
  /* 15. writing (your vacation) */
  A.write = function () {
    var b = '<rect width="200" height="150" fill="#eef5ff"/><g transform="translate(100,78) rotate(-4)"><rect x="-60" y="-56" width="120" height="112" rx="4" fill="#fff" stroke="#1c2640" stroke-width="2"/>' +
      '<path d="M-48 -34 h96 M-48 -16 h96 M-48 2 h96 M-48 20 h70 M-48 38 h86" stroke="#9fb4cc" stroke-width="2"/><text x="-48" y="-40" font-size="11" font-family="Nunito,sans-serif" font-weight="900" fill="#1f7a4d">My vacation</text></g>' +
      '<g transform="translate(150,104) rotate(35)"><rect x="-5" y="-44" width="10" height="56" fill="#f2c230"/><path d="M-5 12 L0 24 L5 12 Z" fill="#e3b892"/><path d="M-1.5 20 L0 24 L1.5 20 Z" fill="#2b2f3a"/><rect x="-5" y="-50" width="10" height="7" fill="#d9567f"/></g>' +
      '<g fill="#d9822b"><circle cx="26" cy="20" r="6"/><circle cx="176" cy="18" r="5"/></g><path d="M22 128 q10 -8 20 0" stroke="#2f7d4f" stroke-width="3" fill="none"/>';
    return svg(200, 150, b, 'A notebook page and a pencil');
  };
  A.lionSmall = function () { return lion(0, 0, 1); };
})();

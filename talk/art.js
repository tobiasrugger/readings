/* talk/art.js — T-545. Drawings for the step headings of "Get ready to talk with Mr. Toby".
   Flat layered SVG, two or three tones per surface, muted palette. Story pictures (sp0, sp1, …) are added at runtime by talk.js. */
(function () {
function svg(body, vb) { return '<svg viewBox="' + (vb || '0 0 200 160') + '" xmlns="http://www.w3.org/2000/svg" role="img">' + body + '</svg>'; }
/* a simple person: x,y = feet; c = shirt colour; skin; hair */
function person(x, y, c, skin, hair, s) {
  s = s || 1;
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
    '<rect x="-10" y="-22" width="8" height="22" rx="3" fill="#3b3f58"/><rect x="2" y="-22" width="8" height="22" rx="3" fill="#33374d"/>' +
    '<path d="M-16 -22 Q-17 -56 0 -58 Q17 -56 16 -22 Z" fill="' + c + '"/><path d="M0 -58 Q17 -56 16 -22 L6 -22 Q8 -48 0 -58Z" fill="rgba(0,0,0,.12)"/>' +
    '<rect x="-4" y="-64" width="8" height="8" fill="' + skin + '"/>' +
    '<circle cx="0" cy="-74" r="13" fill="' + skin + '"/>' +
    '<path d="M-13 -76 Q-12 -90 0 -89 Q13 -90 13 -76 Q8 -84 0 -83 Q-8 -84 -13 -76Z" fill="' + hair + '"/>' +
    '<circle cx="-4.5" cy="-74" r="1.6" fill="#222"/><circle cx="4.5" cy="-74" r="1.6" fill="#222"/>' +
    '<path d="M-4 -68 Q0 -65 4 -68" stroke="#7a3b2a" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>';
}
var A = {};
/* characters: three people standing together, name tags */
A.people = function () {
  return svg('<rect width="200" height="160" fill="#eaf2ec"/><rect y="118" width="200" height="42" fill="#cfe0d3"/>' +
    '<rect x="14" y="20" width="172" height="10" rx="5" fill="#fff" opacity=".7"/>' +
    person(52, 140, '#d9567f', '#c98d63', '#2b1d12', 1) + person(100, 142, '#2f6fbd', '#f0c9a0', '#6b4423', 1.08) + person(148, 140, '#2f7d4f', '#8d5a3b', '#151515', 1) +
    '<g font-family="Nunito,sans-serif" font-weight="900" font-size="10" text-anchor="middle">' +
    '<rect x="36" y="96" width="32" height="13" rx="3" fill="#fff" stroke="#1c2640"/><text x="52" y="106" fill="#1c2640">WHO?</text>' +
    '<rect x="132" y="96" width="32" height="13" rx="3" fill="#fff" stroke="#1c2640"/><text x="148" y="106" fill="#1c2640">WHO?</text></g>' +
    '<circle cx="100" cy="30" r="14" fill="#f4c542" stroke="#1c2640" stroke-width="2"/><text x="100" y="36" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="18" fill="#1c2640">?</text>');
};
/* setting: a city street at night with a clock and a building, a map pin */
A.place = function () {
  return svg('<rect width="200" height="160" fill="#2a3557"/><circle cx="160" cy="28" r="12" fill="#f7efc6"/><circle cx="155" cy="25" r="12" fill="#2a3557"/>' +
    '<g fill="#fff" opacity=".8"><circle cx="30" cy="20" r="1.4"/><circle cx="62" cy="34" r="1"/><circle cx="120" cy="16" r="1.2"/><circle cx="186" cy="56" r="1"/></g>' +
    '<rect x="10" y="50" width="56" height="88" fill="#5a4a6b"/><rect x="10" y="50" width="56" height="6" fill="#463a55"/>' +
    '<g fill="#f6d77a"><rect x="18" y="64" width="10" height="12"/><rect x="34" y="64" width="10" height="12" opacity=".4"/><rect x="50" y="64" width="10" height="12"/><rect x="18" y="86" width="10" height="12" opacity=".4"/><rect x="34" y="86" width="10" height="12"/><rect x="50" y="86" width="10" height="12"/></g>' +
    '<rect x="28" y="110" width="18" height="28" fill="#3a2f45"/>' +
    '<rect x="132" y="70" width="58" height="68" fill="#6b5a4a"/><g fill="#f6d77a"><rect x="140" y="80" width="12" height="14"/><rect x="168" y="80" width="12" height="14" opacity=".4"/><rect x="140" y="104" width="12" height="14" opacity=".4"/><rect x="168" y="104" width="12" height="14"/></g>' +
    '<rect y="138" width="200" height="22" fill="#4a4f5e"/><rect x="0" y="146" width="200" height="3" fill="#6d7385"/>' +
    '<rect x="96" y="80" width="4" height="60" fill="#2b2b2b"/><path d="M90 80 Q98 70 106 80Z" fill="#2b2b2b"/><ellipse cx="98" cy="84" rx="16" ry="10" fill="#f7e9a8" opacity=".35"/>' +
    '<circle cx="98" cy="40" r="15" fill="#fff" stroke="#1c2640" stroke-width="2"/><path d="M98 40 L98 30 M98 40 L105 44" stroke="#1c2640" stroke-width="2.4" stroke-linecap="round"/>' +
    '<path d="M76 108 Q76 96 86 96 Q96 96 96 108 Q96 116 86 128 Q76 116 76 108Z" fill="#e0533d" stroke="#fff" stroke-width="1.5"/><circle cx="86" cy="107" r="4" fill="#fff"/>');
};
/* events: a comic strip of three panels with arrows: 1 → 2 → 3 */
A.events = function () {
  function panel(x, n, inner) { return '<g transform="translate(' + x + ' 30)"><rect width="56" height="80" rx="6" fill="#fff" stroke="#1c2640" stroke-width="2.5"/>' + inner +
    '<circle cx="12" cy="12" r="9" fill="#2d6a4f"/><text x="12" y="16" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="11" fill="#fff">' + n + '</text></g>'; }
  return svg('<rect width="200" height="160" fill="#fdf3dd"/>' +
    panel(8, 1, '<rect x="6" y="50" width="44" height="24" fill="#e8dcc6"/><circle cx="20" cy="44" r="7" fill="#c98d63"/><rect x="15" y="51" width="10" height="16" fill="#d9567f"/><rect x="34" y="52" width="10" height="9" rx="2" fill="#6b3d2a"/>') +
    panel(72, 2, '<rect x="6" y="50" width="44" height="24" fill="#d6e6f2"/><rect x="10" y="30" width="20" height="16" fill="#f6d77a" stroke="#1c2640"/><circle cx="38" cy="44" r="7" fill="#8d5a3b"/><rect x="33" y="51" width="10" height="16" fill="#2f6fbd"/>') +
    panel(136, 3, '<rect x="6" y="50" width="44" height="24" fill="#dff2e6"/><path d="M16 36 l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1z" fill="#f4c542" stroke="#1c2640" stroke-width="1.2"/><circle cx="38" cy="44" r="7" fill="#f0c9a0"/><rect x="33" y="51" width="10" height="16" fill="#2f7d4f"/>') +
    '<g stroke="#1c2640" stroke-width="3" fill="none" stroke-linecap="round"><path d="M65 70 h6"/><path d="M129 70 h6"/></g><g fill="#1c2640"><path d="M70 65 l5 5 -5 5z"/><path d="M134 65 l5 5 -5 5z"/></g>' +
    '<text x="100" y="136" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="13" fill="#1c2640">first · then · at the end</text>');
};
/* the pictures: a framed picture and a magnifying glass */
A.pics = function () {
  return svg('<rect width="200" height="160" fill="#eef1f8"/><rect x="26" y="22" width="124" height="96" rx="6" fill="#8a6a46"/><rect x="34" y="30" width="108" height="80" fill="#cfe6f5"/>' +
    '<path d="M34 110 L70 70 L92 92 L112 74 L142 110Z" fill="#6fae7d"/><path d="M34 110 L70 70 L80 80 L52 110Z" fill="#5c9a6a"/><circle cx="118" cy="48" r="9" fill="#f4c542"/>' +
    '<circle cx="140" cy="104" r="26" fill="rgba(255,255,255,.35)" stroke="#1c2640" stroke-width="6"/><path d="M158 122 L182 146" stroke="#1c2640" stroke-width="10" stroke-linecap="round"/><path d="M158 122 L182 146" stroke="#8a6a46" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M126 92 Q132 84 142 86" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>');
};
/* one new word: a word card with a speech bubble */
A.word = function () {
  return svg('<rect width="200" height="160" fill="#f3eefa"/><rect x="20" y="40" width="104" height="70" rx="10" fill="#fff" stroke="#1c2640" stroke-width="3" transform="rotate(-6 72 75)"/>' +
    '<text x="70" y="84" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="22" fill="#7d4f9e" transform="rotate(-6 72 75)">word</text>' +
    '<path d="M40 98 h60" stroke="#c9b8de" stroke-width="3" transform="rotate(-6 72 75)"/>' +
    '<path d="M120 26 h64 a10 10 0 0 1 10 10 v30 a10 10 0 0 1 -10 10 h-36 l-14 14 v-14 h-14 a10 10 0 0 1 -10 -10 v-30 a10 10 0 0 1 10 -10z" fill="#ffe28a" stroke="#1c2640" stroke-width="2.5"/>' +
    '<text x="152" y="57" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="13" fill="#1c2640">It means…</text>' +
    person(160, 150, '#2f6fbd', '#c98d63', '#2b1d12', .7));
};
/* ready: a student and Mr. Toby talking at his desk */
A.ready = function () {
  return svg('<rect width="200" height="160" fill="#e9f6ee"/><rect y="124" width="200" height="36" fill="#cfe0d3"/>' +
    '<rect x="78" y="96" width="84" height="10" rx="2" fill="#8a6a46"/><rect x="84" y="106" width="6" height="30" fill="#6b5236"/><rect x="150" y="106" width="6" height="30" fill="#6b5236"/>' +
    '<rect x="104" y="80" width="30" height="18" rx="2" fill="#2b3440"/><rect x="107" y="83" width="24" height="12" fill="#9fd0e6"/>' +
    person(58, 140, '#d9567f', '#c98d63', '#2b1d12', 1) + person(176, 140, '#1b4332', '#f0c9a0', '#8a6a46', 1.05) +
    '<path d="M16 22 h70 a10 10 0 0 1 10 10 v20 a10 10 0 0 1 -10 10 h-46 l-12 12 v-12 h-12 a10 10 0 0 1 -10 -10 v-20 a10 10 0 0 1 10 -10z" fill="#fff" stroke="#1c2640" stroke-width="2.5"/>' +
    '<text x="51" y="46" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="11" fill="#1c2640">I am ready!</text>' +
    '<g transform="translate(150 40)"><path d="M-9 0 l6 6 12 -14" stroke="#2f7d4f" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>');
};
/* T-552: word cards for the "tap first" version (Story Reel 5 direction words). The arrow carries the meaning. */
function stairs(up) {
  var b = '<rect width="200" height="160" fill="#eef4f8"/><rect y="132" width="200" height="28" fill="#cfc4b0"/><path d="M0 132 H200" stroke="#a89b82" stroke-width="2"/>' +
    '<rect x="150" y="20" width="36" height="52" rx="3" fill="#fff" stroke="#8aa0b0" stroke-width="2"/><path d="M168 20 V72 M150 46 H186" stroke="#8aa0b0" stroke-width="2"/>';
  for (var i = 0; i < 5; i++) { var x = 20 + i * 24, y = 132 - (i + 1) * 20;
    b += '<rect x="' + x + '" y="' + y + '" width="' + (140 - i * 24) + '" height="20" fill="' + (i % 2 ? '#b08a5e' : '#c49a6a') + '"/><path d="M' + x + ' ' + y + ' h' + (140 - i * 24) + '" stroke="#7d5c38" stroke-width="2"/>'; }
  b += '<path d="M20 112 L116 28" stroke="#5c6b62" stroke-width="4" stroke-linecap="round"/><path d="M20 112 v-14 M116 28 v-14" stroke="#5c6b62" stroke-width="3"/>';
  b += up ? person(46, 92, '#d9567f', '#e9b98f', '#2a1d16') : person(98, 52, '#2f7d4f', '#d9a676', '#1b1b1b');
  b += up ? '<path d="M70 84 L112 46" stroke="#1f7a4d" stroke-width="9" stroke-linecap="round"/><path d="M96 44 L114 44 L114 62" fill="none" stroke="#1f7a4d" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>'
          : '<path d="M120 52 L80 90" stroke="#b5451b" stroke-width="9" stroke-linecap="round"/><path d="M78 72 L78 92 L98 92" fill="none" stroke="#b5451b" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>';
  return svg(b);
}
A.w_upstairs = function () { return stairs(true); };
A.w_downstairs = function () { return stairs(false); };
function hall(arrow) {
  var b = '<rect width="200" height="160" fill="#f3efe6"/><path d="M0 0 L70 50 H130 L200 0 Z" fill="#e6dccb"/><path d="M0 160 L70 110 H130 L200 160 Z" fill="#c9b99c"/>' +
    '<rect x="70" y="50" width="60" height="60" fill="#d9cdb6" stroke="#a89b82" stroke-width="2"/>' +
    '<path d="M0 0 L70 50 M200 0 L130 50 M0 160 L70 110 M200 160 L130 110" stroke="#a89b82" stroke-width="2"/>' +
    '<path d="M18 30 L48 50 V112 L18 132 Z" fill="#8fb3c9" stroke="#5c7d91" stroke-width="2"/><path d="M182 30 L152 50 V112 L182 132 Z" fill="#c98f8f" stroke="#916060" stroke-width="2"/>' +
    '<circle cx="42" cy="84" r="3" fill="#3b3f58"/><circle cx="158" cy="84" r="3" fill="#3b3f58"/>' + person(100, 150, '#2f6fbd', '#c68e5f', '#2a1d16', 0.75);
  return svg(b + arrow);
}
A.w_left = function () { return hall('<path d="M100 92 V70 H50" fill="none" stroke="#1f7a4d" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M64 56 L46 70 L64 84" fill="none" stroke="#1f7a4d" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>' +
  '<g transform="translate(14 14)"><rect width="46" height="30" rx="6" fill="#fff" stroke="#1c2640" stroke-width="2"/><text x="23" y="21" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="15" fill="#1c2640">L</text></g>'); };
A.w_right = function () { return hall('<path d="M100 92 V70 H150" fill="none" stroke="#1f7a4d" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M136 56 L154 70 L136 84" fill="none" stroke="#1f7a4d" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>' +
  '<g transform="translate(140 14)"><rect width="46" height="30" rx="6" fill="#fff" stroke="#1c2640" stroke-width="2"/><text x="23" y="21" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="15" fill="#1c2640">R</text></g>'); };
A.w_straight = function () { return hall('<path d="M100 104 V52" stroke="#1f7a4d" stroke-width="10" stroke-linecap="round"/><path d="M84 66 L100 48 L116 66" fill="none" stroke="#1f7a4d" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>'); };
A.w_map = function () {
  var b = '<rect width="200" height="160" fill="#e9e2cf"/><g transform="rotate(-4 100 80)"><rect x="22" y="18" width="156" height="124" fill="#fffdf3" stroke="#1c2640" stroke-width="3"/>' +
    '<path d="M74 18 V142 M126 18 V142" stroke="#d8cfa8" stroke-width="2" stroke-dasharray="4 3"/>' +
    '<rect x="34" y="30" width="40" height="28" fill="#cfe3f2" stroke="#5c7d91" stroke-width="2"/><rect x="84" y="30" width="40" height="28" fill="#f6d6c4" stroke="#916060" stroke-width="2"/><rect x="134" y="30" width="32" height="28" fill="#d8f0e2" stroke="#2d6a4f" stroke-width="2"/>' +
    '<rect x="34" y="96" width="56" height="34" fill="#efe1b0" stroke="#8a6a1a" stroke-width="2"/><rect x="112" y="96" width="54" height="34" fill="#cfe3f2" stroke="#5c7d91" stroke-width="2"/>' +
    '<path d="M34 76 H166" stroke="#9aa6b2" stroke-width="10"/>' +
    '<text x="54" y="48" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="10" fill="#1c2640">118</text><text x="104" y="48" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="10" fill="#1c2640">art</text><text x="150" y="48" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="10" fill="#1c2640">318</text>' +
    '<path d="M46 76 C 80 70, 110 84, 146 64" fill="none" stroke="#d9567f" stroke-width="3.5" stroke-dasharray="6 4"/><circle cx="46" cy="76" r="6" fill="#d9567f"/>' +
    '<path d="M172 28 l-6 -12 h12 Z" fill="#b5451b"/><circle cx="172" cy="14" r="6" fill="#b5451b"/><circle cx="172" cy="14" r="2.4" fill="#fff"/></g>';
  return svg(b);
};
window.RF_ART = A;
})();

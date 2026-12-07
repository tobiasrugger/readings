/* reflect/art.js — T-538 (Dec 7 2026). Drawings for the reflection pages. window.RF_ART[name]() -> SVG string.
   Scenes are 200×160, flat layered style (2–3 tones per surface), muted palette. Faces 1–4 for the scales, plants for growth,
   picture cards for goals and class words. The Galileo lion hides in the "cls" scene (tap = fireworks). */
(function () {
var INK = '#1c2640';
function svg(vb, body, label) { return '<svg viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + (label || '') + '">' + body + '</svg>'; }
/* a student: x,y = feet centre; s = scale; o = {skin, hair, shirt, pants, hijab, mood:'smile'|'flat'|'o'|'sad', armUp, look:'down'|'side'} */
function kid(x, y, s, o) {
  o = o || {}; var sk = o.skin || '#e7b48f', hr = o.hair || '#2b1d14', sh = o.shirt || '#2f6fbd', pt = o.pants || '#2e3a59';
  var g = '<g transform="translate(' + x + ',' + y + ') scale(' + (s || 1) + ')">';
  g += '<ellipse cx="0" cy="0" rx="16" ry="3" fill="rgba(0,0,0,.12)"/>';
  g += '<path d="M-9 -30 L-10 -2 L-3 -2 L-1 -22 L1 -22 L3 -2 L10 -2 L9 -30Z" fill="' + pt + '"/>';
  g += '<rect x="-11" y="-3" width="9" height="4" rx="2" fill="#3a2a22"/><rect x="2" y="-3" width="9" height="4" rx="2" fill="#3a2a22"/>';
  g += '<path d="M-12 -58 Q0 -63 12 -58 L11 -29 L-11 -29Z" fill="' + sh + '"/><path d="M-12 -58 Q0 -63 12 -58 L11 -52 L-11 -52Z" fill="rgba(255,255,255,.15)"/>';
  g += '<path d="M-3 -58 L0 -53 L3 -58" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="1.2"/>';
  if (o.armUp) g += '<path d="M10 -56 Q20 -70 17 -86" stroke="' + sh + '" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="17" cy="-88" r="4" fill="' + sk + '"/>';
  else g += '<path d="M11 -55 Q17 -44 15 -33" stroke="' + sh + '" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="15" cy="-31" r="3.6" fill="' + sk + '"/>';
  g += '<path d="M-11 -55 Q-17 -44 -15 -33" stroke="' + sh + '" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="-15" cy="-31" r="3.6" fill="' + sk + '"/>';
  g += '<rect x="-3" y="-64" width="6" height="7" fill="' + sk + '"/>';
  if (o.hijab) g += '<path d="M-14 -72 Q-15 -92 0 -93 Q15 -92 14 -72 Q14 -60 6 -58 L-6 -58 Q-14 -60 -14 -72Z" fill="' + o.hijab + '"/>';
  g += '<ellipse cx="0" cy="-74" rx="10.5" ry="11.5" fill="' + sk + '"/>';
  if (!o.hijab) g += '<path d="M-11 -76 Q-11 -88 0 -88 Q11 -88 11 -76 Q6 -82 0 -81 Q-6 -82 -11 -76Z" fill="' + hr + '"/>';
  else g += '<path d="M-11 -76 Q-10 -86 0 -86 Q10 -86 11 -76 Q6 -81 0 -80 Q-6 -81 -11 -76Z" fill="' + o.hijab + '"/>';
  var ey = o.look === 'down' ? -72 : -74;
  g += '<circle cx="-4" cy="' + ey + '" r="1.5" fill="' + INK + '"/><circle cx="4" cy="' + ey + '" r="1.5" fill="' + INK + '"/>';
  g += '<circle cx="-7" cy="-69" r="2" fill="rgba(217,86,127,.25)"/><circle cx="7" cy="-69" r="2" fill="rgba(217,86,127,.25)"/>';
  var m = o.mood || 'smile';
  g += m === 'smile' ? '<path d="M-4 -68 Q0 -64.5 4 -68" fill="none" stroke="' + INK + '" stroke-width="1.4" stroke-linecap="round"/>' :
    m === 'sad' ? '<path d="M-4 -66 Q0 -69 4 -66" fill="none" stroke="' + INK + '" stroke-width="1.4" stroke-linecap="round"/>' :
    m === 'o' ? '<ellipse cx="0" cy="-67" rx="2" ry="2.5" fill="' + INK + '"/>' : '<path d="M-3.5 -67 L3.5 -67" stroke="' + INK + '" stroke-width="1.4" stroke-linecap="round"/>';
  return g + '</g>';
}
function wall(c1, c2) { return '<rect width="200" height="160" fill="' + (c1 || '#f3ead8') + '"/><rect y="112" width="200" height="48" fill="' + (c2 || '#c9a77c') + '"/><path d="M0 112 H200" stroke="rgba(0,0,0,.15)" stroke-width="2"/>' +
  '<g stroke="rgba(0,0,0,.06)" stroke-width="1">' + [130, 146].map(function (y) { return '<path d="M0 ' + y + ' H200"/>'; }).join('') + [30, 80, 130, 180].map(function (x, i) { return '<path d="M' + x + ' 112 V130 M' + (x + 25) + ' 130 V146 M' + x + ' 146 V160"/>'; }).join('') + '</g>'; }
function desk(x, y, w) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="7" rx="2" fill="#9c6b3f"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="2.5" fill="#b78553"/><rect x="' + (x + 4) + '" y="' + (y + 7) + '" width="4" height="' + (118 - y) + '" fill="#7a5230"/><rect x="' + (x + w - 8) + '" y="' + (y + 7) + '" width="4" height="' + (118 - y) + '" fill="#7a5230"/>'; }
function lion(x, y, s) {
  return '<g class="lion" transform="translate(' + x + ',' + y + ') scale(' + (s || 1) + ')"><title>?</title>' +
    '<circle r="9" fill="#c8741e"/>' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<circle cx="' + (8 * Math.cos(a * Math.PI / 180)).toFixed(1) + '" cy="' + (8 * Math.sin(a * Math.PI / 180)).toFixed(1) + '" r="3.4" fill="#a85a12"/>'; }).join('') +
    '<circle r="6" fill="#f2c230"/><circle cx="-2.2" cy="-1" r=".9" fill="' + INK + '"/><circle cx="2.2" cy="-1" r=".9" fill="' + INK + '"/><path d="M-1.2 1.6 L1.2 1.6 L0 2.8Z" fill="' + INK + '"/><path d="M-2 3.6 Q0 5 2 3.6" fill="none" stroke="' + INK + '" stroke-width=".7"/></g>';
}

var A = {};
/* ---------- scenes ---------- */
A.focus = function () {
  return svg('0 0 200 160', wall('#e8f0f6', '#b8956a') +
    '<rect x="122" y="18" width="62" height="44" rx="3" fill="#2f4f3f" stroke="#7a5230" stroke-width="4"/><path d="M130 32 h30 M130 42 h40 M130 52 h22" stroke="#e8f0e9" stroke-width="2" stroke-linecap="round"/><text x="132" y="29" font-size="7" fill="#e8f0e9" font-family="Nunito,sans-serif" font-weight="800">Today:</text>' +
    '<rect x="20" y="14" width="34" height="40" rx="2" fill="#fff" stroke="#9aa6b2"/><path d="M24 22h26 M24 28h20 M24 34h24 M24 40h16" stroke="#c4ccd4" stroke-width="2"/>' +
    '<g transform="translate(66 56)"><rect x="0" y="0" width="4" height="22" fill="#6b7d8f"/><path d="M-10 -2 L14 -2 L8 -14 L-4 -14Z" fill="#f2c230"/><path d="M-10 -2 L14 -2 L22 40 L-18 40Z" fill="rgba(242,194,48,.12)"/></g>' +
    kid(92, 117, 1, { look: 'down', shirt: '#7d4f9e', skin: '#c98f68', mood: 'flat' }) +
    desk(52, 86, 96) +
    '<path d="M74 85 L92 80 L110 85 L110 87 L74 87Z" fill="#fff"/><path d="M92 80 V87" stroke="#9aa6b2"/><path d="M78 83 h10 M96 83 h10" stroke="#c4ccd4" stroke-width="1.2"/>' +
    '<rect x="116" y="80" width="18" height="3" rx="1" fill="#f2c230" transform="rotate(-18 116 80)"/>' +
    '<g opacity=".75"><path d="M88 46 q4 -6 8 0" fill="none" stroke="#2f6fbd" stroke-width="1.5"/><path d="M84 40 q8 -10 16 0" fill="none" stroke="#2f6fbd" stroke-width="1.5"/></g>' +
    '<g transform="translate(150 96)"><rect width="22" height="14" rx="2" fill="#5c6b78"/><rect x="2" y="2" width="18" height="10" rx="1" fill="#26313c"/><text x="11" y="10" font-size="6" text-anchor="middle" fill="#95d5b2" font-family="Nunito,sans-serif">zzz</text></g>', 'A student reading at a desk, eyes on the book');
};
A.behave = function () {
  return svg('0 0 200 160', wall('#f6ecdd', '#c9a77c') +
    '<rect x="14" y="14" width="70" height="34" rx="4" fill="#fffdf3" stroke="#c4a35a" stroke-width="2"/><text x="49" y="28" font-size="9" text-anchor="middle" font-weight="900" fill="#2d6a4f" font-family="Nunito,sans-serif">RESPECT</text><text x="49" y="40" font-size="6.5" text-anchor="middle" fill="#5c6b62" font-family="Nunito,sans-serif">listen · help · be kind</text>' +
    '<g transform="translate(150 30)"><circle r="14" fill="#fff" stroke="#5c6b78" stroke-width="2.5"/><path d="M0 0 V-9 M0 0 L6 4" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/></g>' +
    desk(20, 92, 160) +
    kid(64, 117, 1, { shirt: '#2f7d4f', skin: '#e7b48f' }) +
    kid(138, 117, 1, { shirt: '#c8741e', hijab: '#7d4f9e', skin: '#c98f68', mood: 'smile' }) +
    '<path d="M79 85 Q100 78 122 84" stroke="#2f7d4f" stroke-width="0" fill="none"/>' +
    '<g transform="translate(100 80) rotate(-12)"><rect x="-14" y="-2" width="28" height="4" rx="1.5" fill="#f2c230"/><path d="M14 -2 L19 0 L14 2Z" fill="#e7b48f"/><rect x="-16" y="-2" width="3" height="4" fill="#d9567f"/></g>' +
    '<g fill="#d9567f"><path d="M100 54 c-3 -5 -10 -2 -6 4 l6 6 l6 -6 c4 -6 -3 -9 -6 -4Z"/></g>' +
    '<g fill="#f2c230"><path d="M84 60 l2 4 4 1 -3 3 1 4 -4 -2 -4 2 1 -4 -3 -3 4 -1Z" transform="scale(.6) translate(56 40)"/></g>' +
    '<rect x="88" y="88" width="24" height="3" rx="1" fill="#fff"/>', 'One student hands a pencil to a classmate');
};
A.effort = function () {
  var steps = ''; for (var i = 0; i < 6; i++) steps += '<rect x="' + (30 + i * 24) + '" y="' + (124 - i * 14) + '" width="' + (170 - i * 24) + '" height="14" fill="' + (i % 2 ? '#a8b5a0' : '#b9c5b1') + '"/><rect x="' + (30 + i * 24) + '" y="' + (124 - i * 14) + '" width="' + (170 - i * 24) + '" height="3" fill="rgba(255,255,255,.35)"/>';
  return svg('0 0 200 160', '<rect width="200" height="160" fill="#dceaf5"/><circle cx="36" cy="30" r="14" fill="#f8d36b"/><circle cx="36" cy="30" r="20" fill="rgba(248,211,107,.25)"/>' +
    '<path d="M110 30 q8 -8 16 0 q6 -6 12 0 q6 0 6 6 h-40 q0 -6 6 -6Z" fill="#fff"/>' + steps +
    '<rect x="0" y="138" width="200" height="22" fill="#8fa38a"/>' +
    '<g transform="translate(176 40)"><rect x="-1" y="0" width="2.5" height="30" fill="#5c6b78"/><path d="M1.5 1 L18 6 L1.5 11Z" fill="#d9567f"/><text x="7" y="8.5" font-size="4.5" fill="#fff" font-family="Nunito,sans-serif" font-weight="900">GOAL</text></g>' +
    kid(92, 96, .95, { shirt: '#2f6fbd', skin: '#8d5a3b', mood: 'o', armUp: true }) +
    '<rect x="70" y="40" width="14" height="22" rx="4" fill="#c8741e" transform="rotate(-8 77 51)"/><path d="M72 44 h10" stroke="#a85a12" stroke-width="2" transform="rotate(-8 77 51)"/>' +
    '<g fill="#7fb3e0"><path d="M104 36 q2 4 0 6 q-2 -2 0 -6Z"/><path d="M110 42 q2 4 0 6 q-2 -2 0 -6Z"/></g>', 'A student with a backpack climbs stairs toward a goal flag');
};
A.cls = function () {
  var row = '', cols = ['#2f6fbd', '#d9567f', '#2f7d4f', '#c8741e', '#7d4f9e'], skins = ['#e7b48f', '#c98f68', '#8d5a3b', '#f0c9a8', '#b07a55'];
  return svg('0 0 200 160', wall('#eef3ea', '#c2a07a') +
    '<rect x="40" y="10" width="120" height="50" rx="3" fill="#fff" stroke="#9aa6b2" stroke-width="3"/><text x="100" y="30" text-anchor="middle" font-size="11" font-weight="900" fill="#2d6a4f" font-family="Nunito,sans-serif">Our class</text>' +
    '<path d="M56 42 h22 M84 42 h30 M120 42 h22 M64 50 h40 M110 50 h26" stroke="#c4ccd4" stroke-width="2.5" stroke-linecap="round"/>' +
    '<rect x="8" y="22" width="24" height="30" rx="2" fill="#f2c230"/><path d="M12 30 h16 M12 36 h12 M12 42 h14" stroke="#a5801a" stroke-width="1.5"/>' +
    kid(30, 120, .82, { shirt: cols[0], skin: skins[0] }) + kid(64, 116, .82, { shirt: cols[1], hijab: '#2d6a4f', skin: skins[1] }) + kid(100, 120, .82, { shirt: cols[2], skin: skins[2], armUp: true }) +
    kid(136, 116, .82, { shirt: cols[3], skin: skins[3] }) + kid(170, 120, .82, { shirt: cols[4], skin: skins[4] }) +
    '<rect x="10" y="98" width="180" height="6" rx="2" fill="#9c6b3f"/><rect x="10" y="98" width="180" height="2" fill="#b78553"/>' +
    '<g transform="translate(184 20)">' + '</g>' + lion(186, 70, .9), 'Five students in the classroom, one raising a hand');
};
A.learn = function () {
  return svg('0 0 200 160', '<rect width="200" height="160" fill="#f6efe2"/>' +
    '<g transform="translate(100 32)"><circle r="20" fill="rgba(242,194,48,.25)"/><path d="M-11 4 Q-14 -14 0 -16 Q14 -14 11 4 Q6 8 6 14 H-6 Q-6 8 -11 4Z" fill="#f8d36b" stroke="#c49a1c" stroke-width="1.5"/><rect x="-6" y="14" width="12" height="7" rx="2" fill="#9aa6b2"/><path d="M-4 0 L0 6 L4 0" fill="none" stroke="#c49a1c" stroke-width="1.4"/>' +
    [-60, -30, 0, 30, 60].map(function (a) { var r = a * Math.PI / 180; return '<path d="M' + (28 * Math.sin(r)).toFixed(1) + ' ' + (-28 * Math.cos(r)).toFixed(1) + ' L' + (36 * Math.sin(r)).toFixed(1) + ' ' + (-36 * Math.cos(r)).toFixed(1) + '" stroke="#f2c230" stroke-width="3" stroke-linecap="round"/>'; }).join('') + '</g>' +
    '<path d="M30 128 Q65 110 100 122 Q135 110 170 128 L170 82 Q135 66 100 78 Q65 66 30 82Z" fill="#fff" stroke="#9aa6b2" stroke-width="2"/><path d="M100 78 V122" stroke="#9aa6b2" stroke-width="2"/>' +
    '<path d="M30 128 Q65 112 100 124 Q135 112 170 128 L170 132 Q135 116 100 128 Q65 116 30 132Z" fill="#2f6fbd"/>' +
    [0, 1, 2, 3, 4].map(function (i) { return '<path d="M40 ' + (90 + i * 6) + ' Q65 ' + (82 + i * 6) + ' 92 ' + (88 + i * 6) + '" fill="none" stroke="#c4ccd4" stroke-width="1.6"/><path d="M108 ' + (88 + i * 6) + ' Q135 ' + (82 + i * 6) + ' 160 ' + (90 + i * 6) + '" fill="none" stroke="#c4ccd4" stroke-width="1.6"/>'; }).join('') +
    '<text x="58" y="94" font-size="9" font-weight="900" fill="#2d6a4f" font-family="Nunito,sans-serif">ABC</text><text x="122" y="94" font-size="9" font-weight="900" fill="#d9567f" font-family="Nunito,sans-serif">I can!</text>' +
    '<g fill="#2f7d4f"><circle cx="24" cy="50" r="3"/><circle cx="176" cy="58" r="3"/></g><g fill="#d9567f"><circle cx="40" cy="30" r="2"/><circle cx="162" cy="36" r="2"/></g>', 'An open book with a light bulb above it');
};
A.goal = function () {
  return svg('0 0 200 160', '<rect width="200" height="160" fill="#eaf2ec"/><rect y="124" width="200" height="36" fill="#a8c3a0"/>' +
    '<g transform="translate(120 72)"><rect x="-3" y="20" width="6" height="40" fill="#7a5230"/>' + [44, 34, 24, 14, 6].map(function (r, i) { return '<circle r="' + r + '" fill="' + (i % 2 ? '#fff' : '#d9567f') + '"/>'; }).join('') +
    '<g transform="rotate(-25)"><rect x="-70" y="-1.5" width="66" height="3" fill="#5c3b1e"/><path d="M-4 0 L-14 -5 L-14 5Z" fill="#5c6b78"/><path d="M-70 0 L-62 -7 L-58 -7 L-64 0 L-58 7 L-62 7Z" fill="#2f6fbd"/></g></g>' +
    kid(34, 140, .9, { shirt: '#c8741e', skin: '#e7b48f', mood: 'smile', armUp: true }) +
    '<g fill="#f2c230"><path d="M168 20 l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1Z"/></g>', 'An arrow in the centre of a target');
};
A.growth = function () {
  return svg('0 0 200 160', '<rect width="200" height="160" fill="#eef6f0"/><rect y="128" width="200" height="32" fill="#c9a77c"/>' +
    [40, 100, 160].map(function (x, i) { return '<g transform="translate(' + x + ' 128)">' + A.plant(i + 1, true) + '</g>'; }).join('') +
    '<path d="M60 70 Q80 58 84 70" fill="none" stroke="#2d6a4f" stroke-width="2.5" marker-end="url(#ah)"/><path d="M120 60 Q140 48 144 60" fill="none" stroke="#2d6a4f" stroke-width="2.5"/>' +
    '<path d="M80 66 l5 4 -6 2Z M140 56 l5 4 -6 2Z" fill="#2d6a4f"/>' +
    '<circle cx="176" cy="22" r="12" fill="#f8d36b"/>', 'A small plant grows bigger and bigger');
};
/* plant stage 1-3, drawn from the pot rim at 0,0 upward */
A.plant = function (n, inner) {
  var h = [22, 44, 70][n - 1], b = '<path d="M-16 0 L16 0 L12 24 L-12 24Z" fill="#c8741e" transform="translate(0 -24)"/><rect x="-18" y="-26" width="36" height="6" rx="2" fill="#a85a12"/>';
  b += '<path d="M0 -26 Q-2 ' + (-26 - h / 2) + ' 0 ' + (-26 - h) + '" stroke="#2f7d4f" stroke-width="3" fill="none"/>';
  var leaves = n === 1 ? [[-1, .7]] : n === 2 ? [[-1, .5], [1, .75], [-1, .95]] : [[-1, .3], [1, .45], [-1, .6], [1, .75], [-1, .88]];
  leaves.forEach(function (l) { var y = -26 - h * l[1]; b += '<path d="M0 ' + y + ' q' + (l[0] * 14) + ' -12 ' + (l[0] * 18) + ' -2 q' + (-l[0] * 10) + ' 6 ' + (-l[0] * 18) + ' 2Z" fill="' + (l[0] > 0 ? '#40916c' : '#52b788') + '"/>'; });
  if (n === 3) b += '<g transform="translate(0 ' + (-28 - h) + ')">' + [0, 72, 144, 216, 288].map(function (a) { return '<ellipse rx="4" ry="7" fill="#d9567f" transform="rotate(' + a + ') translate(0 -6)"/>'; }).join('') + '<circle r="4" fill="#f2c230"/></g>';
  if (inner) return b;
  return svg('-30 -110 60 114', b, ['Not yet', 'A little', 'Yes'][n - 1]);
};
A.proud = function () {
  return svg('0 0 200 160', wall('#fdf3e3', '#c9a77c') +
    '<g fill="#f2c230" opacity=".9">' + [[30, 30], [170, 26], [150, 70], [40, 80]].map(function (p) { return '<path transform="translate(' + p[0] + ' ' + p[1] + ') scale(.7)" d="M0 -10 l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1Z"/>'; }).join('') + '</g>' +
    kid(100, 132, 1.05, { shirt: '#2f7d4f', skin: '#c98f68', armUp: true, mood: 'smile' }) +
    '<g transform="translate(118 26) rotate(8)"><rect x="-18" y="-4" width="36" height="44" rx="2" fill="#fff" stroke="#9aa6b2" stroke-width="1.5"/><path d="M-12 8 h24 M-12 14 h20 M-12 20 h24 M-12 26 h16" stroke="#c4ccd4" stroke-width="1.5"/>' +
    '<g transform="translate(9 0)"><circle r="9" fill="#f2c230" stroke="#c49a1c"/><path d="M0 -5 l1.5 3 3.5 .5 -2.5 2.5 .6 3.5 -3.1 -1.6 -3.1 1.6 .6 -3.5 -2.5 -2.5 3.5 -.5Z" fill="#fff"/></g><text x="-10" y="4" font-size="6" font-weight="900" fill="#d9567f" font-family="Nunito,sans-serif">A+</text></g>', 'A student proudly holds up work with a gold star');
};
A.hard = function () {
  return svg('0 0 200 160', '<rect width="200" height="160" fill="#e3ecf4"/><path d="M0 150 L200 70 L200 160 L0 160Z" fill="#a8b5a0"/><path d="M0 150 L200 70" stroke="#8fa38a" stroke-width="3"/>' +
    '<circle cx="118" cy="86" r="26" fill="#8a8f98"/><path d="M100 76 q8 -6 14 2 M120 98 q8 0 10 -8" stroke="#6e737c" stroke-width="2.5" fill="none"/>' +
    '<g transform="rotate(-22 70 120)">' + kid(70, 128, .95, { shirt: '#d9567f', skin: '#e7b48f', mood: 'flat' }) + '</g>', 'A student pushes a big rock up a hill');
};
A.letter = function () {
  return svg('0 0 200 160', '<rect width="200" height="160" fill="#f3ecf8"/>' +
    '<rect x="40" y="70" width="120" height="76" rx="4" fill="#d8c3e6"/><path d="M40 70 L100 112 L160 70" fill="#c3a6d8"/>' +
    '<g transform="translate(100 64) rotate(-4)"><rect x="-44" y="-50" width="88" height="80" rx="3" fill="#fff" stroke="#9aa6b2" stroke-width="1.5"/><text x="-36" y="-36" font-size="8" font-weight="900" fill="#7d4f9e" font-family="Nunito,sans-serif">Dear future me,</text>' +
    '<path d="M-36 -24 h70 M-36 -15 h62 M-36 -6 h70 M-36 3 h50" stroke="#c4ccd4" stroke-width="2" stroke-linecap="round"/><path d="M16 14 c-3 -5 -10 -2 -6 4 l6 6 l6 -6 c4 -6 -3 -9 -6 -4Z" fill="#d9567f"/></g>' +
    '<path d="M40 146 L100 104 L160 146Z" fill="#cbb2df"/><path d="M40 70 V146 H160 V70" fill="none" stroke="#9b7bb5" stroke-width="2"/>' +
    '<g transform="translate(150 30)"><rect x="-12" y="-12" width="24" height="24" rx="3" fill="#fff" stroke="#7d4f9e" stroke-width="1.5"/><text y="-2" text-anchor="middle" font-size="6" font-weight="900" fill="#7d4f9e" font-family="Nunito,sans-serif">JUNE</text><text y="8" text-anchor="middle" font-size="9" font-weight="900" fill="' + INK + '" font-family="Nunito,sans-serif">2027</text></g>', 'A letter to your future self in an envelope');
};
A.calendar = function () {
  var m = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec'], c = ['#2f7d4f', '#c8741e', '#d9567f', '#7d4f9e', '#2f6fbd'];
  return svg('0 0 200 160', '<rect width="200" height="160" fill="#f4f1e8"/>' +
    '<path d="M14 128 Q60 140 90 110 T186 50" fill="none" stroke="#c9b99a" stroke-width="10" stroke-linecap="round" stroke-dasharray="1 14"/>' +
    m.map(function (t, i) { var x = 12 + i * 36, y = 118 - i * 18; return '<g transform="translate(' + x + ' ' + (y - 30) + ')"><rect width="30" height="30" rx="3" fill="#fff" stroke="' + c[i] + '" stroke-width="2"/><rect width="30" height="9" rx="3" fill="' + c[i] + '"/><text x="15" y="7" text-anchor="middle" font-size="6.5" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">' + t + '</text>' +
      '<g fill="' + c[i] + '" opacity=".5">' + [0, 1, 2, 3, 4, 5].map(function (k) { return '<rect x="' + (4 + (k % 3) * 8) + '" y="' + (13 + Math.floor(k / 3) * 7) + '" width="5" height="4" rx="1"/>'; }).join('') + '</g></g>'; }).join('') +
    '<g fill="#f2c230"><path transform="translate(150 18) scale(.6)" d="M0 -10 l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1Z"/></g>', 'A path of months from August to December');
};
A.think = function () {
  var f = function (n, x, y) { return '<g transform="translate(' + x + ' ' + y + ') scale(.42)">' + A.face(n).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '') + '</g>'; };
  return svg('0 0 200 160', wall('#efe9f6', '#c2a07a') +
    '<path d="M108 14 H186 a10 10 0 0 1 10 10 V58 a10 10 0 0 1 -10 10 H128 L116 80 L118 68 H108 a10 10 0 0 1 -10 -10 V24 a10 10 0 0 1 10 -10Z" fill="#fff" stroke="#7d4f9e" stroke-width="2.5"/>' +
    f(1, 116, 41) + f(2, 136, 41) + f(3, 156, 41) + f(4, 176, 41) +
    '<circle cx="96" cy="84" r="4" fill="#fff" stroke="#7d4f9e" stroke-width="2"/><circle cx="88" cy="94" r="2.5" fill="#fff" stroke="#7d4f9e" stroke-width="1.5"/>' +
    '<rect x="14" y="16" width="44" height="34" rx="3" fill="#fffdf3" stroke="#c4a35a" stroke-width="2"/><text x="36" y="30" text-anchor="middle" font-size="7" font-weight="900" fill="#2d6a4f" font-family="Nunito,sans-serif">How did</text><text x="36" y="40" text-anchor="middle" font-size="7" font-weight="900" fill="#2d6a4f" font-family="Nunito,sans-serif">I do?</text>' +
    kid(62, 128, 1, { shirt: '#2f6fbd', skin: '#c98f68', mood: 'flat' }) +
    '<path d="M50 70 Q58 60 66 66" stroke="#c98f68" stroke-width="6" stroke-linecap="round" fill="none"/>' +
    desk(20, 104, 90) + '<rect x="36" y="99" width="26" height="5" rx="1" fill="#fff" stroke="#9aa6b2"/><rect x="70" y="100" width="18" height="3" rx="1" fill="#f2c230" transform="rotate(-10 70 100)"/>', 'A student thinks about how the day went');
};
/* ---------- the 4 faces of the scales ---------- */
A.face = function (n, small) {
  var bg = ['#f6c7bd', '#f7e1a8', '#cfe8c0', '#a9dcbc'][n - 1], ring = ['#b5451b', '#b8860b', '#4b8a3b', '#1f7a4d'][n - 1];
  var mouth = ['<path d="M-9 11 Q0 3 9 11" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>',
    '<path d="M-8 8 L8 8" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>',
    '<path d="M-9 6 Q0 13 9 6" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>',
    '<path d="M-11 4 Q0 17 11 4 Z" fill="' + INK + '"/><path d="M-7 9 Q0 13 7 9" fill="#d9567f"/>'][n - 1];
  var brows = n === 1 ? '<path d="M-12 -10 L-5 -7 M12 -10 L5 -7" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/>' : '';
  var eyes = n === 4 ? '<path d="M-10 -3 Q-7 -7 -4 -3 M4 -3 Q7 -7 10 -3" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/>' : '<circle cx="-7" cy="-3" r="2.4" fill="' + INK + '"/><circle cx="7" cy="-3" r="2.4" fill="' + INK + '"/>';
  var extra = n === 4 ? '<g fill="#f2c230"><path transform="translate(17 -17) scale(.45)" d="M0 -10 l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1Z"/></g>' : n === 1 ? '<path d="M13 -2 q3 5 0 7 q-3 -2 0 -7Z" fill="#7fb3e0"/>' : '';
  var cheeks = n >= 3 ? '<circle cx="-11" cy="4" r="3" fill="rgba(217,86,127,.3)"/><circle cx="11" cy="4" r="3" fill="rgba(217,86,127,.3)"/>' : '';
  return svg('-24 -24 48 48', '<circle r="21" fill="' + bg + '" stroke="' + ring + '" stroke-width="2.5"/>' + brows + eyes + cheeks + mouth + extra, ['Not good', 'OK', 'Good', 'Great'][n - 1]);
};
/* ---------- picture cards (goals, class words) 80×64 ---------- */
function card(body, lab) { return svg('0 0 80 64', '<rect width="80" height="64" rx="6" fill="#f7f9fb"/>' + body, lab); }
A.gPhone = function () { return card('<rect x="22" y="22" width="36" height="30" rx="3" fill="#c8741e"/><rect x="22" y="22" width="36" height="7" fill="#a85a12"/><g transform="translate(40 18) rotate(-10)"><rect x="-8" y="-14" width="16" height="26" rx="3" fill="' + INK + '"/><rect x="-6" y="-11" width="12" height="18" fill="#7fb3e0"/></g><path d="M30 40 h20" stroke="#fff" stroke-width="2"/><text x="40" y="48" text-anchor="middle" font-size="6" font-weight="900" fill="#fff" font-family="Nunito,sans-serif">PHONES</text>', 'Phone in the box'); };
A.gHand = function () { return card('<path d="M34 58 V30 a3 3 0 0 1 6 0 V18 a3 3 0 0 1 6 0 V30 V22 a3 3 0 0 1 6 0 V34 V28 a3 3 0 0 1 6 0 V44 Q58 58 46 58Z" fill="#e7b48f" stroke="#b07a55" stroke-width="1.5"/><path d="M34 40 Q26 34 24 40 Q28 46 34 50" fill="#e7b48f" stroke="#b07a55" stroke-width="1.5"/><text x="64" y="20" font-size="16" font-weight="900" fill="#2f6fbd" font-family="Nunito,sans-serif">?</text>', 'Raised hand'); };
A.gSpeak = function () { return card('<circle cx="22" cy="38" r="11" fill="#c98f68"/><path d="M13 30 Q22 20 31 30Z" fill="#2b1d14"/><circle cx="25" cy="37" r="1.4" fill="' + INK + '"/><path d="M27 43 Q30 44 31 41" fill="none" stroke="' + INK + '" stroke-width="1.3"/><path d="M38 10 H74 a4 4 0 0 1 4 4 V32 a4 4 0 0 1 -4 4 H48 L40 44 L42 36 H38 a4 4 0 0 1 -4 -4 V14 a4 4 0 0 1 4 -4Z" fill="#fff" stroke="#2f7d4f" stroke-width="2"/><text x="56" y="27" text-anchor="middle" font-size="9" font-weight="900" fill="#2f7d4f" font-family="Nunito,sans-serif">Hello!</text>', 'Speaking English'); };
A.gHelp = function () { return card('<circle cx="22" cy="24" r="9" fill="#e7b48f"/><path d="M12 58 Q12 36 22 36 Q32 36 32 58Z" fill="#2f6fbd"/><circle cx="58" cy="24" r="9" fill="#8d5a3b"/><path d="M48 58 Q48 36 58 36 Q68 36 68 58Z" fill="#d9567f"/><path d="M30 44 Q40 38 50 44" stroke="#e7b48f" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M40 16 c-2 -4 -8 -2 -5 3 l5 5 l5 -5 c3 -5 -3 -7 -5 -3Z" fill="#d9567f"/>', 'Helping a classmate'); };
A.gFinish = function () { return card('<rect x="20" y="8" width="40" height="50" rx="3" fill="#fff" stroke="#9aa6b2" stroke-width="1.5"/>' + [0, 1, 2].map(function (i) { return '<rect x="25" y="' + (16 + i * 13) + '" width="8" height="8" rx="1.5" fill="#fff" stroke="#2f7d4f" stroke-width="1.5"/><path d="M26 ' + (20 + i * 13) + ' l2.5 3 l5 -6" stroke="#2f7d4f" stroke-width="2" fill="none"/><path d="M37 ' + (20 + i * 13) + ' h18" stroke="#c4ccd4" stroke-width="2"/>'; }).join(''), 'Checklist done'); };
A.gClock = function () { return card('<circle cx="40" cy="34" r="22" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + [0, 3, 6, 9].map(function (h) { var a = h * 30 * Math.PI / 180; return '<circle cx="' + (40 + 17 * Math.sin(a)).toFixed(1) + '" cy="' + (34 - 17 * Math.cos(a)).toFixed(1) + '" r="1.6" fill="' + INK + '"/>'; }).join('') + '<path d="M40 34 V20 M40 34 L50 38" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/><path d="M58 14 l4 -4 M22 14 l-4 -4" stroke="#d9567f" stroke-width="3" stroke-linecap="round"/>', 'Clock: on time'); };
A.gRead = function () { return card('<path d="M8 52 Q24 44 40 50 Q56 44 72 52 V18 Q56 10 40 16 Q24 10 8 18Z" fill="#fff" stroke="#9aa6b2" stroke-width="1.5"/><path d="M40 16 V50" stroke="#9aa6b2"/><path d="M14 24 Q26 19 36 23 M14 31 Q26 26 36 30 M14 38 Q26 33 36 37 M44 23 Q56 19 66 24 M44 30 Q56 26 66 31" stroke="#c4ccd4" stroke-width="1.6" fill="none"/><path d="M8 52 Q24 44 40 50 Q56 44 72 52 V56 Q56 48 40 54 Q24 48 8 56Z" fill="#2f7d4f"/>', 'Open book'); };
A.gListen = function () { return card('<path d="M30 14 Q52 10 54 30 Q55 42 46 46 Q42 48 42 54 Q40 60 33 58" fill="#e7b48f" stroke="#b07a55" stroke-width="2"/><path d="M36 26 Q44 24 45 32 Q45 38 40 38" fill="none" stroke="#b07a55" stroke-width="2"/><path d="M60 22 Q66 32 60 42 M66 16 Q75 32 66 48" stroke="#2f6fbd" stroke-width="2.5" fill="none" stroke-linecap="round"/>', 'Ear listening'); };
A.wQuiet = function () { return card('<circle cx="34" cy="34" r="15" fill="#f0c9a8"/><circle cx="29" cy="31" r="1.6" fill="' + INK + '"/><circle cx="39" cy="31" r="1.6" fill="' + INK + '"/><rect x="32" y="30" width="4" height="18" rx="2" fill="#e7b48f" stroke="#b07a55"/><text x="58" y="26" font-size="10" font-weight="900" fill="#7d4f9e" font-family="Nunito,sans-serif">shh</text>', 'quiet'); };
A.wNoisy = function () { return card('<path d="M14 26 H26 L38 16 V52 L26 42 H14Z" fill="#5c6b78"/><path d="M46 24 Q52 34 46 44 M54 18 Q64 34 54 50 M62 12 Q76 34 62 56" stroke="#d9567f" stroke-width="3" fill="none" stroke-linecap="round"/>', 'noisy'); };
A.wKind = function () { return card('<path d="M40 54 L20 34 a11 11 0 0 1 20 -14 a11 11 0 0 1 20 14Z" fill="#d9567f"/><path d="M30 26 q4 -4 8 0" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>', 'kind'); };
A.wFun = function () { return card('<circle cx="40" cy="34" r="18" fill="#f8d36b"/><path d="M30 28 q3 -4 6 0 M44 28 q3 -4 6 0" stroke="' + INK + '" stroke-width="2" fill="none"/><path d="M29 38 Q40 52 51 38Z" fill="' + INK + '"/><g fill="#2f6fbd"><rect x="8" y="10" width="5" height="5" transform="rotate(20 10 12)"/></g><g fill="#d9567f"><rect x="66" y="14" width="5" height="5" transform="rotate(-20 68 16)"/></g><g fill="#2f7d4f"><circle cx="12" cy="50" r="3"/><circle cx="70" cy="48" r="3"/></g>', 'fun'); };
A.wFocused = function () { return card('<circle cx="34" cy="32" r="13" fill="none" stroke="' + INK + '" stroke-width="4"/><path d="M44 42 L58 56" stroke="' + INK + '" stroke-width="6" stroke-linecap="round"/><circle cx="34" cy="32" r="9" fill="#e6f0fb"/><text x="34" y="36" text-anchor="middle" font-size="9" font-weight="900" fill="#2f6fbd" font-family="Nunito,sans-serif">A</text>', 'focused'); };
A.wDistracted = function () { return card('<circle cx="40" cy="36" r="15" fill="#f0c9a8"/><circle cx="34" cy="32" r="2" fill="' + INK + '"/><circle cx="48" cy="30" r="2" fill="' + INK + '"/><path d="M35 43 Q40 41 45 44" stroke="' + INK + '" stroke-width="1.8" fill="none"/><path d="M14 12 q6 -6 10 0 q-6 6 -10 0Z M60 10 q4 6 10 2" stroke="#c8741e" stroke-width="2" fill="none"/><rect x="60" y="40" width="10" height="16" rx="2" fill="' + INK + '"/><rect x="62" y="42" width="6" height="10" fill="#7fb3e0"/>', 'distracted'); };
A.wHelpful = function () { return card('<path d="M14 40 Q24 30 36 36 L48 36 Q54 36 54 42 L40 42" fill="#e7b48f" stroke="#b07a55" stroke-width="1.5"/><path d="M66 30 Q56 22 44 28 L36 28" fill="#8d5a3b" stroke="#5c3b1e" stroke-width="1.5"/><path d="M40 14 l2 4 4 .6 -3 3 .7 4 -3.7 -2 -3.7 2 .7 -4 -3 -3 4 -.6Z" fill="#f2c230"/>', 'helpful'); };
A.wTired = function () { return card('<circle cx="34" cy="38" r="15" fill="#f0c9a8"/><path d="M27 36 h6 M37 36 h6" stroke="' + INK + '" stroke-width="2" stroke-linecap="round"/><ellipse cx="35" cy="45" rx="3" ry="2" fill="' + INK + '"/><text x="52" y="22" font-size="9" font-weight="900" fill="#2f6fbd" font-family="Nunito,sans-serif">z</text><text x="60" y="14" font-size="11" font-weight="900" fill="#2f6fbd" font-family="Nunito,sans-serif">Z</text>', 'tired'); };
A.lion = function () { return svg('-12 -12 24 24', lion(0, 0, 1), 'lion'); };
window.RF_ART = A;
})();

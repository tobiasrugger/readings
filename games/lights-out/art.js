/* games/lights-out/art.js — T-523. Drawings for "Lights Out": layered flat SVG, night palette, quiet motion (rain, lantern glow).
   Scenes are 800×450 with tappable hotspots <g class="hs" data-h="id">; the kitchen's three drawers are <g class="fd" data-f="dA|dB|dC">.
   Word pictures are 200×160 (LO_ART.word(key)). Uncanny, never gory. */
(function () {
  var A = {};
  var NIGHT = '#1d2440', NIGHT2 = '#2a3358', NIGHT3 = '#3a4570', MOON = '#f3e9c6', PAPER = '#f2efe6', INK = '#141a30';
  function svg(vb, body, cls) { return '<svg viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg" class="' + (cls || '') + '" role="img">' + body + '</svg>'; }
  function hs(id, label, body) { return '<g class="hs" data-h="' + id + '" tabindex="0" role="button" aria-label="' + label + '">' + body + '</g>'; }
  var defs = '<defs>' +
    '<radialGradient id="loMoon" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff8dc"/><stop offset=".6" stop-color="#f3e9c6"/><stop offset="1" stop-color="#f3e9c6" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="loGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff3c4" stop-opacity=".9"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="loBeam" x1="0" x2="1"><stop offset="0" stop-color="#fff6cf" stop-opacity=".85"/><stop offset="1" stop-color="#fff6cf" stop-opacity="0"/></linearGradient>' +
    '<pattern id="loWood" width="40" height="12" patternUnits="userSpaceOnUse"><rect width="40" height="12" fill="#4a3b4f"/><path d="M0 11h40M14 0v11" stroke="#3a2d40" stroke-width="1.5"/></pattern>' +
    '<pattern id="loTile" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="#39446a"/><path d="M0 0h30v30" fill="none" stroke="#2c3556" stroke-width="2"/></pattern>' +
    '<pattern id="loPaperWall" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#2e3760"/><circle cx="6" cy="6" r="1.6" fill="#38427a"/><circle cx="18" cy="18" r="1.6" fill="#38427a"/></pattern>' +
    '</defs>';

  /* ---- Mochi the cat (grey, white chest, big eyes) ---- */
  function mochi(x, y, s, mood) {
    s = s || 1; var eye = mood === 'calm' ? '<path d="M-9 -4q4 -3 8 0M3 -4q4 -3 8 0" stroke="#1a1a1a" stroke-width="2" fill="none"/>' :
      '<circle cx="-5" cy="-4" r="4.2" fill="#f7e27a"/><circle cx="7" cy="-4" r="4.2" fill="#f7e27a"/><ellipse cx="-5" cy="-4" rx="1.4" ry="3.4" fill="#111"/><ellipse cx="7" cy="-4" rx="1.4" ry="3.4" fill="#111"/>';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<path d="M-22 30q-6 -26 8 -36q14 -8 28 0q14 10 8 36z" fill="#7b8294"/><path d="M-6 30q-2 -16 7 -20q9 4 7 20z" fill="#eef0f3"/>' +
      '<path d="M22 26q22 -4 18 -24" stroke="#7b8294" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="1" cy="-6" rx="17" ry="15" fill="#8a91a3"/><path d="M-15 -12l-3 -16l11 9zM17 -12l3 -16l-11 9z" fill="#8a91a3"/><path d="M-14 -14l-2 -9l6 5zM16 -14l2 -9l-6 5z" fill="#e8a7b4"/>' +
      eye + '<path d="M0 2l-2 -2h4z" fill="#e57d93"/><path d="M-1 3q-3 3 -6 1M1 3q3 3 6 1" stroke="#333" stroke-width="1.2" fill="none"/>' +
      '<path d="M-6 2h-14M-6 4l-13 4M8 2h14M8 4l13 4" stroke="#d9dde4" stroke-width="1"/></g>';
  }
  A.mochi = function (mood) { return svg('-45 -40 95 75', mochi(0, 0, 1, mood)); };
  /* tiny Galileo lion (easter egg) */
  function lion(x, y, s) {
    return '<g class="lion" transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')"><circle r="11" fill="#c8741e"/><g fill="#b25d12">' +
      [0, 40, 80, 120, 160, 200, 240, 280, 320].map(function (a) { return '<circle cx="' + (11 * Math.cos(a * Math.PI / 180)).toFixed(1) + '" cy="' + (11 * Math.sin(a * Math.PI / 180)).toFixed(1) + '" r="4"/>'; }).join('') +
      '</g><circle r="7.5" fill="#f2b65a"/><circle cx="-2.6" cy="-1.5" r="1.1" fill="#222"/><circle cx="2.6" cy="-1.5" r="1.1" fill="#222"/><path d="M-1.5 1.5h3l-1.5 1.6z" fill="#5a3010"/></g>';
  }
  A.lionSmall = function () { return svg('-14 -14 28 28', lion(0, 0, 1)); };

  /* ================= SCENES ================= */
  A.building = function () {
    var wins = '', r, c;
    for (r = 0; r < 4; r++) for (c = 0; c < 4; c++) {
      var lit = (r === 2 && c === 1);
      wins += '<rect x="' + (300 + c * 52) + '" y="' + (120 + r * 62) + '" width="34" height="40" rx="3" fill="' + (lit ? '#ffd877' : (r + c) % 3 === 0 ? '#2b3150' : '#252b47') + '" stroke="#1a1f36" stroke-width="3"/>' +
        (lit ? '<rect x="' + (300 + c * 52) + '" y="' + (120 + r * 62) + '" width="34" height="40" rx="3" fill="url(#loGlow)"><animate attributeName="opacity" values="1;0;0;1" keyTimes="0;.62;.66;1" dur="4s" begin="1s" fill="freeze"/></rect>' : '') +
        '<path d="M' + (317 + c * 52) + ' ' + (120 + r * 62) + 'v40" stroke="#1a1f36" stroke-width="2"/>';
    }
    return svg('0 0 800 450', defs +
      '<rect width="800" height="450" fill="' + NIGHT + '"/>' +
      [[60, 40], [140, 90], [700, 60], [620, 30], [520, 80], [250, 50], [40, 160], [760, 150]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.6" fill="#e9e3c9"><animate attributeName="opacity" values="1;.3;1" dur="' + (2 + p[0] % 3) + 's" repeatCount="indefinite"/></circle>'; }).join('') +
      '<circle cx="660" cy="95" r="70" fill="url(#loMoon)" opacity=".5"/><circle cx="660" cy="95" r="34" fill="' + MOON + '"/><circle cx="672" cy="86" r="30" fill="' + NIGHT + '"/>' +
      '<path d="M0 360q120 -40 220 -10t230 -20t350 10v110H0z" fill="#161c33"/>' +
      '<rect x="80" y="200" width="150" height="200" fill="#232a48"/><rect x="560" y="170" width="170" height="230" fill="#20263f"/>' +
      [0, 1, 2].map(function (i) { return '<rect x="' + (100 + i * 44) + '" y="230" width="26" height="30" fill="#2c3354"/><rect x="' + (580 + i * 50) + '" y="200" width="28" height="34" fill="#2a3150"/>'; }).join('') +
      '<rect x="280" y="90" width="240" height="320" fill="#30385e" stroke="#1a1f36" stroke-width="4"/><rect x="270" y="80" width="260" height="16" fill="#262d4c"/>' +
      wins +
      '<rect x="370" y="370" width="60" height="40" fill="#1a1f36"/><rect x="380" y="352" width="40" height="14" fill="#3e4874"/><text x="400" y="363" font-size="10" text-anchor="middle" fill="#c9cfe6" font-family="Nunito">1288</text>' +
      '<path d="M0 410h800v40H0z" fill="#12172b"/><path d="M0 425h800" stroke="#2a3152" stroke-width="3" stroke-dasharray="30 22"/>' +
      '<g transform="translate(160 340)"><rect x="-3" y="-90" width="6" height="90" fill="#141a30"/><path d="M-3 -90q20 -6 26 6" stroke="#141a30" stroke-width="5" fill="none"/><ellipse cx="24" cy="-80" rx="8" ry="5" fill="#2a2f45"/></g>' +
      '<g transform="translate(690 330)" opacity=".9"><rect x="-4" y="-60" width="8" height="70" fill="#0f1426"/><circle cy="-80" r="38" fill="#141a33"/><circle cx="-22" cy="-62" r="24" fill="#141a33"/><circle cx="24" cy="-60" r="26" fill="#141a33"/></g>' +
      '<g transform="translate(735 410)"><path d="M-6 0q-2 -60 6 -84q8 24 6 84z" fill="#0b0f1f"/><ellipse cy="-90" rx="9" ry="11" fill="#0b0f1f"/></g>');
  };

  A.bedroom = function () {
    return svg('0 0 800 450', defs +
      '<rect width="800" height="450" fill="url(#loPaperWall)"/><rect y="340" width="800" height="110" fill="url(#loWood)"/><rect y="336" width="800" height="8" fill="#232a4a"/>' +
      /* window */
      hs('window', 'window',
        '<rect x="520" y="60" width="190" height="170" fill="#141a33" stroke="#4a5384" stroke-width="10"/><path d="M615 60v170M520 145h190" stroke="#4a5384" stroke-width="7"/>' +
        '<circle cx="560" cy="95" r="16" fill="' + MOON + '" opacity=".85"/><rect x="530" y="180" width="70" height="44" fill="#1b2140"/>' +
        '<g transform="translate(655 214)"><rect x="-3" y="-40" width="6" height="40" fill="#0b0f1f"/><circle cy="-52" r="20" fill="#0f1428"/></g>' +
        '<g transform="translate(688 222)"><path d="M-4 0q-2 -46 4 -62q6 16 4 62z" fill="#05070f"/><ellipse cy="-66" rx="6" ry="7" fill="#05070f"/></g>' +
        '<path d="M505 52h220v14H505z" fill="#5a4b6b"/><path d="M512 66q8 90 -4 170h22q-8 -80 0 -170z" fill="#6b5a86"/><path d="M718 66q-8 90 4 170h-22q8 -80 0 -170z" fill="#6b5a86"/>') +
      /* clock */
      hs('clock', 'clock',
        '<circle cx="410" cy="95" r="40" fill="' + PAPER + '" stroke="#3b2f45" stroke-width="7"/>' +
        [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(function (a) { var r1 = 30, r2 = a % 90 ? 33 : 28; return '<path d="M' + (410 + r1 * Math.sin(a * Math.PI / 180)).toFixed(1) + ' ' + (95 - r1 * Math.cos(a * Math.PI / 180)).toFixed(1) + 'L' + (410 + r2 * Math.sin(a * Math.PI / 180)).toFixed(1) + ' ' + (95 - r2 * Math.cos(a * Math.PI / 180)).toFixed(1) + '" stroke="#3b2f45" stroke-width="2"/>'; }).join('') +
        '<path d="M410 95l-6 -20" stroke="#222" stroke-width="5" stroke-linecap="round"/><path d="M410 95l-6 -27" stroke="#222" stroke-width="3" stroke-linecap="round"/><circle cx="410" cy="95" r="3.5" fill="#b33"/>') +
      /* lamp on nightstand */
      '<rect x="40" y="250" width="110" height="95" fill="#5a4560" stroke="#2f2338" stroke-width="3"/><rect x="50" y="270" width="90" height="28" fill="#6a5272" stroke="#2f2338" stroke-width="2"/><circle cx="95" cy="284" r="3" fill="#d7c08a"/>' +
      hs('lamp', 'lamp', '<rect x="88" y="200" width="14" height="50" fill="#c9b27a"/><ellipse cx="95" cy="250" rx="26" ry="6" fill="#a8925f"/><path d="M60 200l18 -56h34l18 56z" fill="#e8d9b0" stroke="#8a7650" stroke-width="3"/><path d="M70 186h50" stroke="#c8b88f" stroke-width="2"/><path d="M118 210v14" stroke="#555" stroke-width="2"/><circle cx="118" cy="226" r="3" fill="#777"/>') +
      /* bed with Mochi */
      '<rect x="160" y="250" width="320" height="110" rx="8" fill="#4b5d93" stroke="#2a3359" stroke-width="4"/><rect x="160" y="196" width="22" height="160" fill="#5c4a63"/><rect x="458" y="226" width="22" height="130" fill="#5c4a63"/>' +
      '<rect x="190" y="230" width="90" height="40" rx="14" fill="#eef0f6" stroke="#b9bfd3" stroke-width="2"/>' +
      '<path d="M250 262q100 -30 210 6v72H250z" fill="#6f84c2"/><path d="M262 280q90 -20 190 4M268 304q90 -18 186 4M272 326q88 -14 180 2" stroke="#5a6eab" stroke-width="3" fill="none"/>' +
      '<g stroke="#fff" stroke-width="2" opacity=".35">' + [0, 1, 2, 3, 4].map(function (i) { return '<path d="M' + (290 + i * 34) + ' 290l6 6M' + (296 + i * 34) + ' 290l-6 6"/>'; }).join('') + '</g>' +
      hs('cat', 'Mochi the cat', '<path d="M330 268q30 -40 70 -6" fill="#6f84c2"/>' + mochi(365, 250, .9)) +
      /* desk + note + drawer */
      '<rect x="560" y="260" width="200" height="16" fill="#7a5d4a" stroke="#3d2c22" stroke-width="3"/><rect x="570" y="276" width="10" height="70" fill="#6a4e3e"/><rect x="740" y="276" width="10" height="70" fill="#6a4e3e"/>' +
      '<rect x="600" y="214" width="40" height="46" fill="#3e8f6a" stroke="#255b43" stroke-width="2"/><rect x="606" y="220" width="28" height="4" fill="#a6e0c4"/><rect x="644" y="222" width="12" height="38" fill="#c14f4f"/>' +
      hs('note', 'note', '<g transform="rotate(-6 700 250)"><rect x="672" y="232" width="64" height="26" fill="#fff6c9" stroke="#c9b35f" stroke-width="2"/><path d="M680 241h44M680 248h34" stroke="#7a6a2a" stroke-width="2"/><path d="M728 236l-6 -8" stroke="#d13a3a" stroke-width="3"/></g>') +
      hs('drawer', 'drawer', '<rect x="620" y="276" width="110" height="40" fill="#8a6a55" stroke="#3d2c22" stroke-width="3"/><rect x="660" y="290" width="30" height="8" rx="4" fill="#d6c191" stroke="#5a4630" stroke-width="2"/>') +
      /* rug, slippers, poster */
      '<ellipse cx="300" cy="400" rx="140" ry="26" fill="#7a4d6f" opacity=".85"/><ellipse cx="300" cy="400" rx="110" ry="18" fill="none" stroke="#a46b93" stroke-width="3" stroke-dasharray="8 6"/>' +
      '<g fill="#d98b8b" stroke="#8a4d4d" stroke-width="2"><ellipse cx="220" cy="388" rx="20" ry="9"/><ellipse cx="252" cy="394" rx="20" ry="9"/></g>' +
      '<rect x="205" y="70" width="110" height="80" fill="#e8e1cf" stroke="#3b2f45" stroke-width="4"/><path d="M215 140l25 -40l20 26l14 -16l30 30z" fill="#5d8f6e"/><circle cx="292" cy="90" r="9" fill="#e7b74a"/>' +
      /* dark veil — lights are out */
      '<rect width="800" height="450" fill="#0b0f22" opacity=".32" pointer-events="none"/>' +
      '<path d="M520 60h190v170H520z" fill="url(#loGlow)" opacity=".12" pointer-events="none"/>');
  };

  A.hallway = function () {
    return svg('0 0 800 450', defs +
      '<rect width="800" height="450" fill="#262e52"/>' +
      /* perspective walls */
      '<path d="M0 0L260 120V340L0 450z" fill="#2f3862"/><path d="M800 0L540 120V340L800 450z" fill="#2b335b"/>' +
      '<rect x="260" y="120" width="280" height="220" fill="#1e2545"/><path d="M0 450L260 340H540L800 450z" fill="url(#loWood)"/>' +
      '<path d="M0 0L260 120H540L800 0z" fill="#232a4d"/><circle cx="400" cy="60" r="16" fill="#3a4270"/><circle cx="400" cy="60" r="8" fill="#545d8e"/>' +
      /* end window with rain light */
      '<rect x="360" y="170" width="80" height="100" fill="#151b35" stroke="#4a5384" stroke-width="6"/><path d="M400 170v100M360 220h80" stroke="#4a5384" stroke-width="4"/>' +
      /* kitchen doorway glow at end-right */
      '<rect x="470" y="200" width="56" height="140" fill="#0e1328"/>' +
      hs('sound', 'kitchen door, sound', '<rect x="470" y="200" width="56" height="140" fill="#0e1328" stroke="#5a628f" stroke-width="3"/>' +
        '<g fill="#c9d1f2" font-family="Nunito" font-weight="900" font-size="16"><text x="498" y="190" text-anchor="middle">tap<animate attributeName="opacity" values="0;1;0" dur="1.6s" repeatCount="indefinite"/></text>' +
        '<text x="530" y="176" text-anchor="middle" font-size="13">tap<animate attributeName="opacity" values="0;1;0" dur="1.6s" begin=".5s" repeatCount="indefinite"/></text></g>') +
      /* bathroom door left */
      hs('bath', 'bathroom door', '<path d="M70 120L180 170V370L70 410z" fill="#0b0f20" stroke="#5a628f" stroke-width="4"/><path d="M180 170L210 182V362L180 370z" fill="#3c4573"/><circle cx="196" cy="270" r="4" fill="#c9b27a"/>') +
      /* family photo right wall */
      hs('photo', 'family photo', '<g transform="translate(640 150) skewY(-12)"><rect x="-55" y="-40" width="110" height="80" fill="#6a4e3e" stroke="#3d2c22" stroke-width="4"/><rect x="-46" y="-32" width="92" height="64" fill="#cfd8e8"/>' +
        '<rect x="-46" y="10" width="92" height="22" fill="#8fb38a"/>' +
        '<g><circle cx="-24" cy="-8" r="9" fill="#d9a77c"/><rect x="-33" y="1" width="18" height="24" rx="6" fill="#c0504d"/><path d="M-33 -12q9 -10 18 0" fill="#2a1d1a"/></g>' +
        '<g><circle cx="0" cy="-4" r="8" fill="#e0b48c"/><rect x="-8" y="4" width="16" height="22" rx="6" fill="#6a7fbd"/><path d="M-8 -8q8 -8 16 0" fill="#ddd"/></g>' +
        '<g><circle cx="22" cy="2" r="7" fill="#d9a77c"/><rect x="15" y="9" width="14" height="18" rx="5" fill="#e5b84a"/><path d="M15 -2q7 -8 14 0" fill="#2a1d1a"/></g></g>') +
      /* paper pieces */
      hs('paper', 'pieces of paper', '<g fill="' + PAPER + '" stroke="#b9b4a5" stroke-width="1.5">' +
        '<path d="M300 390l18 -6l6 14l-20 4z"/><path d="M360 372l14 2l-2 12l-15 -3z"/><path d="M430 410l20 -2l2 13l-22 2z"/><path d="M250 425l16 -8l7 12l-17 7z"/><path d="M470 380l12 -2l2 10l-13 2z"/></g>' +
        '<g fill="none" stroke="#9c97a8" stroke-width="1"><path d="M305 392l12 -3M364 377l8 1M435 414l12 -1"/></g>') +
      /* shadow on wall (uncanny) */
      '<g opacity=".55"><path d="M600 340q-10 -120 10 -170q24 -10 30 20q6 60 -6 150z" fill="#0b0f22"/><ellipse cx="622" cy="160" rx="22" ry="26" fill="#0b0f22"/></g>' +
      '<rect width="800" height="450" fill="#070a18" opacity=".3" pointer-events="none"/>');
  };

  A.kitchen = function (lit) {
    var drawerFronts = function (x, y, id, label) { return '<g class="fd" data-f="' + id + '" tabindex="0" role="button" aria-label="' + label + '"><rect x="' + x + '" y="' + y + '" width="80" height="34" fill="#8a6a55" stroke="#3d2c22" stroke-width="3"/><rect x="' + (x + 26) + '" y="' + (y + 13) + '" width="28" height="8" rx="4" fill="#d6c191" stroke="#5a4630" stroke-width="2"/></g>'; };
    return svg('0 0 800 450', defs +
      '<rect width="800" height="450" fill="url(#loTile)"/><rect y="330" width="800" height="120" fill="#2a2f4a"/><path d="M0 330h800" stroke="#151a30" stroke-width="4"/>' +
      '<g fill="#3d3550"><rect x="0" y="380" width="800" height="70" fill="#352f47"/></g>' +
      /* window with rain */
      hs('rain', 'kitchen window, rain', '<rect x="330" y="50" width="160" height="130" fill="#151b35" stroke="#4a5384" stroke-width="8"/><path d="M410 50v130M330 115h160" stroke="#4a5384" stroke-width="5"/>' +
        '<g stroke="#8fa0d6" stroke-width="2" opacity=".8">' + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { var x = 342 + i * 19; return '<path d="M' + x + ' 60l-5 16"><animateTransform attributeName="transform" type="translate" values="0 0;0 100" dur="' + (0.9 + (i % 3) * 0.2) + 's" repeatCount="indefinite"/></path>'; }).join('') + '</g>' +
        '<rect x="320" y="180" width="180" height="10" fill="#5a628f"/>') +
      /* counter left: fridge + drawer A, sink + drawer B */
      hs('fridge', 'fridge', '<rect x="40" y="110" width="120" height="270" rx="10" fill="#e9edf5" stroke="#8a93ad" stroke-width="4"/><path d="M40 200h120" stroke="#8a93ad" stroke-width="4"/><rect x="140" y="140" width="8" height="40" rx="3" fill="#a8b0c6"/><rect x="140" y="220" width="8" height="60" rx="3" fill="#a8b0c6"/>' +
        '<rect x="60" y="226" width="40" height="30" fill="#fff" stroke="#bbb" transform="rotate(-5 80 240)"/><path d="M66 236h26M66 244h20" stroke="#3a8" stroke-width="2" transform="rotate(-5 80 240)"/>') +
      lion(118, 160, .9) +
      '<rect x="160" y="250" width="420" height="20" fill="#6e7aa8" stroke="#3a4270" stroke-width="3"/><rect x="160" y="270" width="420" height="110" fill="#5a4a5e" stroke="#2f2338" stroke-width="3"/>' +
      /* sink */
      '<rect x="300" y="244" width="120" height="12" rx="4" fill="#b9c2d8"/><path d="M360 244v-34q0 -10 12 -10h14" stroke="#b9c2d8" stroke-width="6" fill="none"/>' +
      /* stove right (under window? no — the window is above the sink area) */
      '<rect x="600" y="230" width="150" height="150" fill="#3b3f52" stroke="#1d2030" stroke-width="4"/><rect x="600" y="220" width="150" height="14" fill="#2a2d3d"/><g fill="#1d2030"><circle cx="640" cy="227" r="10"/><circle cx="710" cy="227" r="10"/></g><rect x="616" y="262" width="118" height="80" rx="6" fill="#272a39" stroke="#555a73" stroke-width="3"/>' +
      drawerFronts(170, 280, 'dA', 'drawer next to the fridge') + drawerFronts(320, 280, 'dB', 'drawer under the sink') + drawerFronts(490, 280, 'dC', 'drawer next to the stove') +
      /* calendar next to window */
      hs('cal', 'calendar', '<rect x="530" y="60" width="92" height="104" fill="#fff" stroke="#555" stroke-width="3"/><rect x="530" y="60" width="92" height="24" fill="#c0504d"/><text x="576" y="77" font-size="13" font-weight="900" fill="#fff" text-anchor="middle" font-family="Nunito">DEC</text>' +
        '<g fill="#555">' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(function (i) { return '<rect x="' + (538 + (i % 5) * 16) + '" y="' + (92 + Math.floor(i / 5) * 22) + '" width="12" height="14" fill="' + (i === 1 ? '#ffd877' : '#e8ebf2') + '"/>'; }).join('') + '</g>' +
        '<circle cx="560" cy="99" r="11" fill="none" stroke="#d13a3a" stroke-width="3"/><path d="M576 56l-6 -10M576 56l6 -10" stroke="#888" stroke-width="2"/>') +
      /* table with cake box + phone */
      '<rect x="190" y="370" width="300" height="14" fill="#7a5d4a" stroke="#3d2c22" stroke-width="3"/><rect x="210" y="384" width="12" height="66" fill="#6a4e3e"/><rect x="460" y="384" width="12" height="66" fill="#6a4e3e"/>' +
      hs('box', 'box on the table', '<rect x="230" y="310" width="110" height="60" fill="#f4efe2" stroke="#9c8f6c" stroke-width="3"/><path d="M230 330h110" stroke="#d98bb0" stroke-width="6"/><path d="M285 310v60" stroke="#d98bb0" stroke-width="6"/><text x="285" y="358" font-size="11" font-weight="900" text-anchor="middle" fill="#9a2f2f" font-family="Nunito">DO NOT OPEN!</text>') +
      hs('phone', 'phone with a message', '<rect x="390" y="344" width="58" height="28" rx="5" fill="#222836" stroke="#000" stroke-width="2" transform="rotate(-8 419 358)"/><circle cx="436" cy="350" r="5" fill="#4ade80"><animate attributeName="opacity" values="1;.2;1" dur="1.2s" repeatCount="indefinite"/></circle>') +
      (lit ? '<path d="M120 450L380 300L420 330L240 450z" fill="url(#loBeam)" opacity=".55" pointer-events="none"/>' : '<rect width="800" height="450" fill="#070a18" opacity=".3" pointer-events="none"/>'));
  };

  A.door = function () {
    return svg('0 0 800 450', defs +
      '<rect width="800" height="450" fill="#29305a"/><rect y="360" width="800" height="90" fill="url(#loWood)"/>' +
      /* coat rack + shoes */
      '<g><rect x="96" y="120" width="8" height="240" fill="#4a3b4f"/><path d="M80 130h40" stroke="#4a3b4f" stroke-width="6"/><path d="M84 132q-14 60 4 110h28q14 -50 -2 -110z" fill="#6b4f3a"/><path d="M90 136q6 30 0 60" stroke="#4a3626" stroke-width="2" fill="none"/></g>' +
      '<g fill="#3a3f5c"><ellipse cx="160" cy="400" rx="24" ry="10"/><ellipse cx="200" cy="404" rx="24" ry="10"/></g>' +
      /* door */
      hs('knock', 'front door', '<rect x="290" y="60" width="220" height="310" fill="#7a4e3a" stroke="#3b2318" stroke-width="6"/><rect x="315" y="90" width="170" height="110" fill="none" stroke="#5c3828" stroke-width="5"/><rect x="315" y="220" width="170" height="120" fill="none" stroke="#5c3828" stroke-width="5"/>' +
        '<circle cx="480" cy="230" r="9" fill="#d6c191" stroke="#5a4630" stroke-width="2"/><rect x="470" y="246" width="20" height="8" rx="3" fill="#b9a271"/>' +
        '<g font-family="Nunito" font-weight="900" fill="#ffe08a" font-size="22"><text x="230" y="140">KNOCK<animate attributeName="opacity" values="0;1;0" dur="1.8s" repeatCount="indefinite"/></text><text x="520" y="190">KNOCK<animate attributeName="opacity" values="0;1;0" dur="1.8s" begin=".6s" repeatCount="indefinite"/></text></g>') +
      hs('peep', 'peephole', '<circle cx="400" cy="140" r="12" fill="#c9b27a" stroke="#5a4630" stroke-width="3"/><circle cx="400" cy="140" r="5" fill="#fff3c4"><animate attributeName="opacity" values=".4;1;.4" dur="2.4s" repeatCount="indefinite"/></circle>') +
      /* light under the door (lantern outside) */
      '<path d="M296 368h208l40 20H256z" fill="url(#loBeam)" opacity=".6"/>' +
      hs('slip', 'paper under the door', '<g transform="rotate(-4 400 380)"><rect x="360" y="368" width="80" height="22" fill="#fff6c9" stroke="#c9b35f" stroke-width="2"/><path d="M368 376h50M368 382h36" stroke="#7a6a2a" stroke-width="2"/></g>') +
      hs('mochi2', 'Mochi the cat', mochi(600, 340, 1.1, 'calm')) +
      /* peephole view bubble */
      '<g transform="translate(680 110)"><circle r="70" fill="#0e1328" stroke="#c9b27a" stroke-width="6"/><circle r="64" fill="#1a1f38"/>' +
      '<circle cy="-6" r="30" fill="#fff6dc"><animate attributeName="r" values="29;31;29" dur="3s" repeatCount="indefinite"/></circle><circle cy="-6" r="40" fill="url(#loGlow)" opacity=".7"/>' +
      '<path d="M-24 -6h48M-28 6h56M-22 -18h44" stroke="#e3d5b0" stroke-width="2"/><path d="M-30 30q30 30 60 0v40h-60z" fill="#3a3550"/>' +
      '<text y="-52" text-anchor="middle" font-size="11" font-weight="900" fill="#c9cfe6" font-family="Nunito">?</text></g>' +
      '<rect width="800" height="450" fill="#070a18" opacity=".22" pointer-events="none"/>');
  };

  A.reveal = function () {
    return svg('0 0 800 450', defs +
      '<rect width="800" height="450" fill="#2b335c"/><rect y="370" width="800" height="80" fill="url(#loWood)"/>' +
      '<rect x="230" y="40" width="340" height="340" fill="#3a3f63"/><path d="M230 40v340M570 40v340" stroke="#7a4e3a" stroke-width="14"/>' +
      /* Mrs. Chen with lantern */
      '<g transform="translate(400 210)">' +
      '<path d="M-60 170q0 -120 60 -130q60 10 60 130z" fill="#8a4f7d"/><path d="M-60 170q10 -60 30 -100" stroke="#6d3c62" stroke-width="3" fill="none"/>' +
      '<path d="M-10 40q10 14 20 0" stroke="#e8b8a0" stroke-width="12"/>' +
      '<circle cy="-20" r="34" fill="#e8c09a"/><path d="M-34 -24q0 -40 34 -40q34 0 34 40q-8 -20 -34 -22q-26 2 -34 22z" fill="#c8c8cc"/><circle cy="-62" r="14" fill="#c8c8cc"/>' +
      '<path d="M-14 -24q4 -4 8 0M6 -24q4 -4 8 0" stroke="#333" stroke-width="2.5" fill="none"/><path d="M-10 -6q10 8 20 0" stroke="#a5523e" stroke-width="3" fill="none"/>' +
      '<circle cx="-18" cy="-12" r="5" fill="#f2a6a0" opacity=".6"/><circle cx="18" cy="-12" r="5" fill="#f2a6a0" opacity=".6"/>' +
      '<g transform="translate(78 40)"><path d="M0 -70v18" stroke="#3b2318" stroke-width="3"/><circle r="56" fill="url(#loGlow)"/><ellipse rx="34" ry="38" fill="#fff6dc" stroke="#d9c28a" stroke-width="3"/>' +
      '<path d="M-34 -10h68M-33 8h66M-28 -26h56M-26 24h52" stroke="#e0cc9a" stroke-width="2"/><rect x="-12" y="-44" width="24" height="8" fill="#c0504d"/><rect x="-12" y="36" width="24" height="8" fill="#c0504d"/><path d="M0 44v16" stroke="#c0504d" stroke-width="3"/></g>' +
      '<path d="M30 40q40 4 50 16" stroke="#e8c09a" stroke-width="12" stroke-linecap="round" fill="none"/></g>' +
      mochi(620, 380, 1.2, 'calm') +
      '<g font-family="Nunito" font-size="26" fill="#ffd877">' + '<text x="610" y="320">♥</text>' + '</g>');
  };

  A.cake = function () {
    return svg('0 0 800 450', defs +
      '<rect width="800" height="450" fill="#3d3a63"/><rect y="320" width="800" height="130" fill="#6b4f3a"/><rect y="316" width="800" height="8" fill="#3d2c22"/>' +
      '<g transform="translate(400 300)"><ellipse cy="20" rx="170" ry="22" fill="#e9e3d0"/><rect x="-120" y="-80" width="240" height="96" rx="12" fill="#f6d1dc" stroke="#c77f98" stroke-width="4"/>' +
      '<path d="M-120 -50q30 20 60 0t60 0t60 0t60 0" stroke="#fff" stroke-width="10" fill="none"/>' +
      '<text y="-8" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="22" fill="#9a2f5f">Happy Birthday!</text>' +
      [-60, -20, 20, 60].map(function (x) { return '<rect x="' + (x - 4) + '" y="-118" width="8" height="38" fill="#7ab6e8"/><path d="M' + x + ' -122q-8 -12 0 -24q8 12 0 24z" fill="#ffc24a"><animate attributeName="d" values="M' + x + ' -122q-8 -12 0 -24q8 12 0 24z;M' + x + ' -122q-6 -14 2 -24q6 14 -2 24z;M' + x + ' -122q-8 -12 0 -24q8 12 0 24z" dur="1s" repeatCount="indefinite"/></path>'; }).join('') + '</g>' +
      /* Mom (left) and Mrs Chen (right) */
      '<g transform="translate(150 230)"><path d="M-50 100q0 -90 50 -96q50 6 50 96z" fill="#3e7c8a"/><circle cy="-30" r="30" fill="#c99470"/><path d="M-32 -30q0 -38 32 -38q32 0 32 38q-4 -24 -32 -26q-28 2 -32 26zM-32 -30q-6 30 0 50h8v-46z" fill="#2a1d1a"/>' +
      '<path d="M-12 -32q4 -4 8 0M6 -32q4 -4 8 0" stroke="#222" stroke-width="2.5" fill="none"/><path d="M-10 -16q10 8 20 0" stroke="#8a3a2e" stroke-width="3" fill="none"/></g>' +
      '<g transform="translate(660 236)"><path d="M-46 100q0 -88 46 -94q46 6 46 94z" fill="#8a4f7d"/><circle cy="-30" r="28" fill="#e8c09a"/><path d="M-28 -32q0 -32 28 -32q28 0 28 32q-6 -16 -28 -18q-22 2 -28 18z" fill="#c8c8cc"/><circle cy="-66" r="12" fill="#c8c8cc"/>' +
      '<path d="M-12 -32q4 -4 8 0M6 -32q4 -4 8 0" stroke="#333" stroke-width="2.5" fill="none"/><path d="M-8 -16q8 7 16 0" stroke="#a5523e" stroke-width="3" fill="none"/></g>' +
      mochi(400, 400, .8, 'calm') +
      '<g fill="#ffd877" font-size="18">' + [[90, 60], [720, 80], [300, 50], [520, 40]].map(function (p) { return '<text x="' + p[0] + '" y="' + p[1] + '">✦<animate attributeName="opacity" values="1;.2;1" dur="1.6s" repeatCount="indefinite"/></text>'; }).join('') + '</g>');
  };

  /* ================= WORD PICTURES (200×160) ================= */
  var W = {};
  function wp(body, bg) { return svg('0 0 200 160', '<rect width="200" height="160" rx="12" fill="' + (bg || '#eef1f8') + '"/>' + body); }
  W.lamp = function () { return wp('<rect x="40" y="128" width="120" height="14" rx="3" fill="#8a6a55"/><rect x="94" y="80" width="12" height="48" fill="#c9b27a"/><ellipse cx="100" cy="128" rx="24" ry="6" fill="#a8925f"/><path d="M62 82l18 -54h40l18 54z" fill="#ffe9a8" stroke="#a8925f" stroke-width="3"/><circle cx="100" cy="60" r="44" fill="#fff3c4" opacity=".35"/>'); };
  W.clock = function () { return wp('<circle cx="100" cy="80" r="56" fill="#fff" stroke="#3b2f45" stroke-width="7"/>' + [0, 90, 180, 270].map(function (a) { return '<circle cx="' + (100 + 44 * Math.sin(a * Math.PI / 180)).toFixed(0) + '" cy="' + (80 - 44 * Math.cos(a * Math.PI / 180)).toFixed(0) + '" r="4" fill="#3b2f45"/>'; }).join('') + '<path d="M100 80v-36M100 80l24 14" stroke="#222" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="80" r="5" fill="#b33"/>'); };
  W.midnight = function () { return wp('<rect width="200" height="160" rx="12" fill="' + NIGHT + '"/><circle cx="150" cy="40" r="22" fill="' + MOON + '"/><circle cx="160" cy="34" r="20" fill="' + NIGHT + '"/><circle cx="80" cy="88" r="46" fill="#fff" stroke="#8a93ad" stroke-width="5"/><path d="M80 88v-36" stroke="#222" stroke-width="5" stroke-linecap="round"/><path d="M80 88v-28" stroke="#c00" stroke-width="3" stroke-linecap="round"/><text x="80" y="58" font-size="12" font-weight="900" text-anchor="middle" font-family="Nunito">12</text><text x="80" y="152" font-size="15" font-weight="900" fill="#ffd877" text-anchor="middle" font-family="Nunito">12:00 at night</text>', NIGHT); };
  W.window = function () { return wp('<rect x="40" y="20" width="120" height="120" fill="#bfe0ff" stroke="#5a628f" stroke-width="8"/><path d="M100 20v120M40 80h120" stroke="#5a628f" stroke-width="6"/><circle cx="70" cy="50" r="12" fill="#ffd877"/><path d="M44 136q30 -30 56 -10t56 -16v26H44z" fill="#7fb07a"/><path d="M30 14h140v10H30z" fill="#6b5a86"/>'); };
  W.shadow = function () { return wp('<rect y="110" width="200" height="50" fill="#c9cfdf"/><circle cx="160" cy="30" r="16" fill="#ffd877"/><g transform="translate(70 110)"><path d="M-8 0q-4 -50 8 -66q12 16 8 66z" fill="#c0504d"/><circle cy="-74" r="10" fill="#d9a77c"/></g><path d="M62 110l110 30l10 -10l-110 -24z" fill="#3a3f5c" opacity=".7"/>'); };
  W.note = function () { return wp('<g transform="rotate(-5 100 80)"><rect x="40" y="30" width="120" height="100" fill="#fff6c9" stroke="#c9b35f" stroke-width="3"/><path d="M54 54h90M54 70h80M54 86h86M54 102h60" stroke="#7a6a2a" stroke-width="3"/><path d="M144 34l-10 -18" stroke="#d13a3a" stroke-width="5"/><text x="128" y="122" font-family="Nunito" font-size="14" font-weight="900" fill="#c0504d">♥</text></g>'); };
  W.drawer = function () { return wp('<rect x="30" y="40" width="140" height="100" fill="#7a5d4a" stroke="#3d2c22" stroke-width="4"/><rect x="40" y="56" width="120" height="30" fill="#8a6a55" stroke="#3d2c22" stroke-width="3"/><path d="M36 100h128l14 26H22z" fill="#a07e66" stroke="#3d2c22" stroke-width="3"/><rect x="84" y="108" width="32" height="8" rx="4" fill="#d6c191"/><rect x="84" y="66" width="32" height="8" rx="4" fill="#d6c191"/><path d="M60 100l10 -12h20l-6 12" fill="#e8d9b0"/>'); };
  W.flashlight = function () { return wp('<path d="M120 80l80 -50v100z" fill="#fff3a8" opacity=".75"/><rect x="30" y="66" width="70" height="28" rx="6" fill="#3a6fb0" stroke="#1d3a60" stroke-width="3"/><path d="M100 60h22v40h-22z" fill="#9aa3b5" stroke="#5a6070" stroke-width="3"/><rect x="58" y="72" width="14" height="8" rx="2" fill="#e05050"/>'); };
  W.batteries = function () { return wp([40, 90, 140].map(function (x, i) { return '<g transform="rotate(' + (i - 1) * 8 + ' ' + x + ' 80)"><rect x="' + (x - 16) + '" y="40" width="32" height="80" rx="5" fill="' + ['#e5a03a', '#3a8fd1', '#e5a03a'][i] + '" stroke="#222" stroke-width="3"/><rect x="' + (x - 16) + '" y="40" width="32" height="26" rx="5" fill="#2a2a2a"/><rect x="' + (x - 6) + '" y="32" width="12" height="8" fill="#999"/><text x="' + x + '" y="100" font-size="20" font-weight="900" text-anchor="middle" fill="#fff" font-family="Nunito">+</text></g>'; }).join('')); };
  W.hallway = function () { return wp('<path d="M0 0L70 50V120L0 160z" fill="#c9cfe0"/><path d="M200 0L130 50V120L200 160z" fill="#b8bfd6"/><rect x="70" y="50" width="60" height="70" fill="#8e97b8"/><path d="M0 160L70 120H130L200 160z" fill="#a07e66"/><path d="M20 40L50 54V120L20 136z" fill="#7a5d4a"/><path d="M180 40L150 54V120L180 136z" fill="#7a5d4a"/><rect x="90" y="70" width="20" height="50" fill="#5a628f"/>'); };
  W.fridge = function () { return wp('<rect x="60" y="14" width="80" height="136" rx="8" fill="#fff" stroke="#8a93ad" stroke-width="4"/><path d="M60 60h80" stroke="#8a93ad" stroke-width="4"/><rect x="124" y="28" width="6" height="22" rx="2" fill="#a8b0c6"/><rect x="124" y="74" width="6" height="40" rx="2" fill="#a8b0c6"/><text x="82" y="40" font-size="20">❄</text>'); };
  W.calendar = function () { return wp('<rect x="40" y="20" width="120" height="124" fill="#fff" stroke="#555" stroke-width="3"/><rect x="40" y="20" width="120" height="30" fill="#c0504d"/><text x="100" y="42" font-size="16" font-weight="900" fill="#fff" text-anchor="middle" font-family="Nunito">DECEMBER</text>' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19].map(function (i) { return '<rect x="' + (48 + (i % 5) * 22) + '" y="' + (58 + Math.floor(i / 5) * 21) + '" width="18" height="16" fill="' + (i === 1 ? '#ffd877' : '#e8ebf2') + '"/>'; }).join('') + '<text x="79" y="71" font-size="11" font-weight="900" text-anchor="middle" font-family="Nunito">2</text>'); };
  W.birthday = function () { return wp('<rect x="50" y="80" width="100" height="56" rx="8" fill="#f6d1dc" stroke="#c77f98" stroke-width="4"/><path d="M50 96q12 10 25 0t25 0t25 0t25 0" stroke="#fff" stroke-width="6" fill="none"/><ellipse cx="100" cy="140" rx="70" ry="10" fill="#ddd"/>' + [76, 100, 124].map(function (x) { return '<rect x="' + (x - 3) + '" y="52" width="6" height="28" fill="#7ab6e8"/><path d="M' + x + ' 50q-6 -10 0 -18q6 8 0 18z" fill="#ffc24a"/>'; }).join('')); };
  W.knock = function () { return wp('<rect x="20" y="10" width="100" height="150" fill="#7a4e3a" stroke="#3b2318" stroke-width="4"/><circle cx="104" cy="90" r="7" fill="#d6c191"/><g transform="translate(150 70) rotate(-20)"><rect x="-18" y="-16" width="36" height="34" rx="10" fill="#e0b48c" stroke="#8a5a3a" stroke-width="3"/><path d="M-18 -4h-10M-18 6h-10" stroke="#8a5a3a" stroke-width="3"/><rect x="-8" y="18" width="20" height="40" fill="#e0b48c"/></g><g font-family="Nunito" font-weight="900" fill="#c0504d" font-size="14"><text x="126" y="34">knock!</text><text x="132" y="140">knock!</text></g>'); };
  W.neighbor = function () { return wp('<rect x="10" y="40" width="80" height="110" fill="#c98a6a" stroke="#6a3e2a" stroke-width="3"/><rect x="110" y="40" width="80" height="110" fill="#8ab0c9" stroke="#3a5a6a" stroke-width="3"/><path d="M4 44l46 -34l46 34zM104 44l46 -34l46 34z" fill="#5a4a5e"/><g transform="translate(50 120)"><circle cy="-30" r="12" fill="#d9a77c"/><rect x="-10" y="-18" width="20" height="30" rx="6" fill="#3e7c8a"/><path d="M10 -10l22 -10" stroke="#d9a77c" stroke-width="5" stroke-linecap="round"/></g><g transform="translate(150 120)"><circle cy="-30" r="12" fill="#e8c09a"/><path d="M-12 -32q0 -14 12 -14q12 0 12 14z" fill="#c8c8cc"/><rect x="-10" y="-18" width="20" height="30" rx="6" fill="#8a4f7d"/><path d="M-10 -10l-22 -10" stroke="#e8c09a" stroke-width="5" stroke-linecap="round"/></g>'); };
  W.lantern = function () { return wp('<rect width="200" height="160" rx="12" fill="#2a3358"/><circle cx="100" cy="86" r="62" fill="url(#loGlow)"/><path d="M100 10v22" stroke="#7a4e3a" stroke-width="3"/><rect x="88" y="30" width="24" height="8" fill="#c0504d"/><ellipse cx="100" cy="86" rx="42" ry="48" fill="#fff6dc" stroke="#d9c28a" stroke-width="3"/><path d="M58 70h84M58 90h84M62 110h76M64 52h72" stroke="#e0cc9a" stroke-width="2"/><rect x="88" y="132" width="24" height="8" fill="#c0504d"/><path d="M100 140v14" stroke="#c0504d" stroke-width="3"/>' + defs, '#2a3358'); };
  W.scared = function () { return wp('<circle cx="100" cy="80" r="54" fill="#ffd877" stroke="#b8902a" stroke-width="4"/><ellipse cx="80" cy="70" rx="10" ry="14" fill="#fff" stroke="#333" stroke-width="2"/><ellipse cx="120" cy="70" rx="10" ry="14" fill="#fff" stroke="#333" stroke-width="2"/><circle cx="80" cy="72" r="4"/><circle cx="120" cy="72" r="4"/><ellipse cx="100" cy="108" rx="14" ry="16" fill="#5a2020"/><path d="M66 50l20 6M134 50l-20 6" stroke="#333" stroke-width="3"/><path d="M150 40q8 10 0 18" stroke="#6ab0e8" stroke-width="4" fill="none"/>'); };
  A.word = function (k) { return W[k] ? W[k]() : ''; };
  A.scene = function (k, opt) { return A[k] ? A[k](opt) : ''; };
  window.LO_ART = A;
})();

/* talk/talk.js — T-545 (Dec 2026). "Get ready to talk with Mr. Toby." Engine = a copy of reflect/reflect.js (T-538), adapted:
   one page for any story (?story=tyma | reel05, see talk/content.js). Students practise what Mr. Toby will ask at his desk:
   characters, setting, events, the story's own pictures, one new word.
   Saves to eld103_donow (no new table), unit talk-<story>, gradebook slug talk/<story>. Level comes from the story (101 or 103).
   Loads the student's saved row BEFORE any save; red bar + nothing saved if the server can't be reached.
   Saves ~0.7 s after every answer, every 20 s, and on leaving (keepalive, whole snapshot, never waits — T-455).
   Nothing is ever marked wrong. Every part done = 1 point; the optional question never counts.
   Mr. Toby's ✓/✗/note on written answers via /readings/marks.js. Teacher view: ?view=teacher&email=…&story=…
   Pictures: Thank You, Ma'am drawings are read from that page's drawing block; Story Reel scenes come from cast.js (R.sceneSVG).
   T-552: versions ?v=2 / ?v=3 (content.js) save to their own unit/slug (RF.SUFFIX). New item types: pick (picture cards; sayPre
   builds the sentence, meaning shows the word's meaning), order (tap stills into boxes 1-3; misses fade back; after 3 misses the
   order is shown and one tap finishes), say (record + play back in the browser only, NOT uploaded: the storage bucket is full;
   no microphone -> "I read them to a partner" counts). */
(function () {
var KIND = 'day', ART = window.RF_ART, STORY = RF.KEY, SDEF = RF.STORY;
var TABLE = RF.TABLE, SLUG = 'talk';
var SUPA_URL = 'https://lhmwtfyceilgndpygivj.supabase.co';
var SUPA_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxobXd0ZnljZWlsZ25kcHlnaXZqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxMzk5MDIsImV4cCI6MjA5MTcxNTkwMn0.0uIXyctHMfTN4doWYn2JJ260swD5b-t0T-oDMSIPtBU';
var PROXY = 'https://script.google.com/macros/s/AKfycbwbFr3oopIITlxKDhI5wGhEZdomWc3tmB5ZSK6NpBVisPAz-CMA4uKiruXDkCEU3T0Q/exec';
var QS = new URLSearchParams(location.search);
var TV = QS.get('view') === 'teacher' && !!QS.get('email'), TV_EMAIL = QS.get('email') || '';
var FIXLV = /^(101|103)$/.test(QS.get('level') || '') ? +QS.get('level') : SDEF.level;
var DATE = (/^\d{4}-\d{2}-\d{2}$/.test(QS.get('d') || '') && TV) ? QS.get('d') : RF.today();
var TERM = /^\d{4}-(fall|spring)$/.test(QS.get('term') || '') ? QS.get('term') : RF.term();
var UNIT = 'talk-' + STORY + (RF.SUFFIX || '');
var ST = { email: '', name: '', period: '' }, MARKS = {}, LOADED = false, ROW_EMAIL = '', dirty = false, pushing = false, saveT = null, pushSeq = 0;
var HIST = [], ACTS = [], LV = FIXLV || 101, C = null, STEPMAP = {};
var CAST = [['Linh', '#d9567f'], ['Mateo', '#2f6fbd'], ['Amira', '#7d4f9e'], ['Jun', '#2f7d4f'], ['Paolo', '#c8741e']];

function $(i) { return document.getElementById(i); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function q1(s) { return esc(s).replace(/'/g, "\\'"); }
function clean(s) { return String(s || '').trim().toLowerCase(); }
function localPart(e) { return clean(e).split('@')[0]; }
function both(e) { var lp = localPart(e); return [lp + '@s.sfusd.edu', lp + '@sfusd.edu']; }
function inList(e) { return 'in.(' + both(e).map(function (x) { return encodeURIComponent('"' + x + '"'); }).join(',') + ')'; }
function hdr(p) { var h = { 'apikey': SUPA_KEY, 'Authorization': 'Bearer ' + SUPA_KEY, 'Content-Type': 'application/json' }; if (p) h['Prefer'] = p; return h; }
function setLevel(lv) { LV = FIXLV || lv || 101; C = (KIND === 'sem' ? RF.SEM : RF.DAY)[LV]; STEPMAP = {}; C.steps.forEach(function (s, i) { s.n = i; STEPMAP[s.id] = s; }); document.body.classList.toggle('lv103', LV === 103); }

/* ===================== VOICE ===================== */
var VOICE = null;
function pv() { try { var vs = speechSynthesis.getVoices().filter(function (v) { return /^en[-_]US/i.test(v.lang); }); VOICE = vs.filter(function (v) { return /Google US English/.test(v.name); })[0] || vs.filter(function (v) { return /Samantha/.test(v.name); })[0] || vs[0] || null; } catch (e) {} }
if (window.speechSynthesis) { pv(); speechSynthesis.onvoiceschanged = pv; }
function sayable(t) { return String(t).replace(/_{2,}/g, ' blank ').replace(/\bI\b/g, 'eye').replace(/[\u{1F300}-\u{1FAFF}☀-➿]/gu, ''); }
function speak(t) { if (!window.speechSynthesis) return; try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(sayable(t)); u.lang = 'en-US'; if (VOICE) u.voice = VOICE; u.rate = .85; speechSynthesis.speak(u); } catch (e) {} }
function spk(t) { return '<button type="button" class="mini" onclick="RFX.tool(\'spk\');RFX.speak(\'' + q1(t) + '\')" aria-label="Listen">🔊</button>'; }

/* ===================== STATE ===================== */
function resetState() { ST.act = 'first'; ST.r = {}; ST.p = {}; ST.t = {}; ST.seen = {}; ST.tools = { spk: false, tap: false }; ST.lion = false; ST.finished = null; ST.browserTranslated = false; ST.lv = 0; MARKS = {}; }
resetState();
function off(m, k, a) { return !!(window.GALMARK && GALMARK.off(m, k, a)); }
function SC() { return RF.score(KIND, LV, ST, MARKS, off); }
function setGal() { var s = SC(); window.GAL_SCORE = s.score; window.GAL_MAX = s.max; return s; }

/* ===================== SAVE / LOAD (load first, then save) ===================== */
function dot(c) { var d = $('saveDot'); if (d) d.className = c; }
function srvBar(on) { $('srvBar').classList.toggle('show', !!on); }
function save() {
  dirty = true; var s = setGal();
  if (!ST.finished && LOADED && !TV && s.score >= s.max) ST.finished = new Date().toISOString();
  drawSteps(); updateNext();
  if (!LOADED || TV) return; clearTimeout(saveT); saveT = setTimeout(function () { push(false); }, 700);
}
function push(force) {
  if (TV || !ST.email || !LOADED) return; if (!dirty && !force) return;
  if (pushing && !force) { setTimeout(function () { push(false); }, 600); return; }
  setGal(); pushing = true; dot('busy'); var my = ++pushSeq; setTimeout(function () { if (pushing && my === pushSeq) { pushing = false; dirty = true; dot('err'); } }, 15000);
  dirty = false; ST.lv = LV;
  var snap = JSON.parse(JSON.stringify(ST)); delete snap.email; delete snap.name; delete snap.period;
  var body = [{ email: ROW_EMAIL || ST.email, name: ST.name, period: ST.period, unit: UNIT, slug: window.GAL_SLUG || ('talk/' + STORY + (RF.SUFFIX || '')), score: window.GAL_SCORE || 0, max_score: window.GAL_MAX || 1,
    turned_in: !!ST.finished, payload: snap, updated_at: new Date().toISOString() }];
  fetch(SUPA_URL + '/rest/v1/' + TABLE + '?on_conflict=email,unit', { method: 'POST', keepalive: true, headers: hdr('resolution=merge-duplicates,return=minimal'), body: JSON.stringify(body) })
    .then(function (r) { if (my === pushSeq) pushing = false; if (r.ok) { ROW_EMAIL = ROW_EMAIL || ST.email; dot(dirty ? 'busy' : 'on'); } else { dirty = true; dot('err'); } })
    .catch(function () { if (my === pushSeq) pushing = false; dirty = true; dot('err'); });
}
function getJSON(path) { return fetch(SUPA_URL + '/rest/v1/' + path, { headers: hdr() }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
function answered(p) { var n = 0; ['r', 'p', 't'].forEach(function (k) { n += Object.keys((p || {})[k] || {}).length; }); return n; }
function loadServer(email, then) {
  LOADED = false; ROW_EMAIL = ''; var gone = false, t = setTimeout(fail, 12000);
  function fail() { if (gone) return; gone = true; srvBar(true); dot('err'); }
  getJSON(TABLE + '?email=' + inList(email) + '&unit=eq.' + encodeURIComponent(UNIT) + '&select=email,payload,updated_at&order=updated_at.desc')
    .then(function (rows) {
      if (gone) return; clearTimeout(t); gone = true;
      var best = null; (rows || []).forEach(function (r) { if (r.payload && (!best || answered(r.payload) > answered(best.payload))) best = r; });
      var keep = { email: ST.email, name: ST.name, period: ST.period }; resetState(); ST.email = keep.email; ST.name = keep.name; ST.period = keep.period;
      if (best) { var p = best.payload; ROW_EMAIL = best.email; ['act', 'r', 'p', 't', 'seen', 'tools', 'lion', 'finished', 'browserTranslated', 'lv'].forEach(function (k) { if (p[k] != null) ST[k] = p[k]; }); }
      setLevel(ST.lv || RF.levelOf(ST.period)); if (!STEPMAP[ST.act]) ST.act = C.steps[0].id;
      LOADED = true; srvBar(false); dot('on'); setGal(); if (then) then(); refreshMarks(); loadHistory();
    }).catch(fail);
}
/* past reflections (day page: My growth) + on the semester page, activities finished this term */
function loadHistory() {
  return;   /* talk page: no history */
  if (!ST.email) return;
  getJSON(TABLE + '?email=' + inList(ST.email) + '&unit=like.reflect-day-*&select=unit,payload,updated_at&order=unit.asc').then(function (rows) {
    var by = {}; (rows || []).forEach(function (r) { var d = r.unit.slice(11); if (!by[d] || answered(r.payload) > answered(by[d].payload)) by[d] = r; });
    var from = KIND === 'sem' ? RF.termStart(TERM) : '0000';
    HIST = Object.keys(by).sort().filter(function (d) { return d >= from; }).map(function (d) { return { d: d, r: (by[d].payload || {}).r || {} }; });
    redrawLive();
  }).catch(function () {});
  if (KIND !== 'sem') return;
  getJSON('activity_attempts?email=' + inList(ST.email) + '&completed_at=gte.' + RF.termStart(TERM) + '&select=slug,score,max_score&limit=3000').then(function (rows) {
    var seen = {}, slugs = []; (rows || []).forEach(function (a) { if (!a.slug || /^reflect\//.test(a.slug) || seen[a.slug]) return; seen[a.slug] = 1; slugs.push(a.slug); });
    if (!slugs.length) { ACTS = []; redrawLive(); return; }
    return getJSON('activities?slug=in.(' + slugs.slice(0, 300).map(function (s) { return encodeURIComponent('"' + s + '"'); }).join(',') + ')&select=slug,title,unit').then(function (acts) {
      var t = {}; (acts || []).forEach(function (a) { t[a.slug] = a.title; });
      ACTS = slugs.map(function (s) { return t[s] || s; }); redrawLive();
    });
  }).catch(function () {});
}
function redrawLive() { var g = document.querySelectorAll('.liveHist'); g.forEach(function (el) { el.innerHTML = KIND === 'sem' && el.getAttribute('data-k') === 'look' ? lookHTML() : growthHTML(); }); document.querySelectorAll('.recentChips').forEach(function (el) { el.innerHTML = recentChips(el.getAttribute('data-k')); }); showDirections(); placeArrow(); }

/* ===================== MR. TOBY'S MARKS ===================== */
function refreshMarks() {
  if (!window.GALMARK || !ST.email) return;
  GALMARK.fetch(TABLE, 'unit=eq.' + UNIT, ST.email).then(function (m) { if (m == null) return; MARKS = m; setGal(); drawSteps(); paintMarks(); updateNext(); });
}
function paintMarks() {
  if (!window.GALMARK) return; var items = [];
  document.querySelectorAll('#s_main [data-mk]').forEach(function (f) { var b = f.closest('.wq'); if (b) items.push({ key: f.getAttribute('data-mk'), box: b, field: f }); });
  if (!items.length) return;
  if (LV === 101) { GALMARK.paint101(items, MARKS, { say: function (t) { speak(t); }, dir: function () { showDirections(); } });
    /* a sentence frame keeps "Today I ___" on one line: the mark box goes above it */
    document.querySelectorAll('#s_main .fill > .gmk, #s_main .fill > .gmok').forEach(function (m) { var f = m.parentNode; f.parentNode.insertBefore(m, f); }); return; }
  items.forEach(function (it) {
    it.box.querySelectorAll('.mk103').forEach(function (o) { o.remove(); });
    var mk = MARKS[it.key], st = GALMARK.state(mk, it.field.value), note = mk && GALMARK.norm(mk.note), d = document.createElement('div');
    if (st === 'x') { d.className = 'mk103 x'; d.innerHTML = '<b>✗ Mr. Toby:</b> ' + esc(note || 'Look at this again.') + ' — change your answer.'; }
    else if (st === 'ok') { d.className = 'mk103 ok'; d.textContent = '✓ Mr. Toby'; }
    else return;
    it.box.insertBefore(d, it.box.firstChild);
  });
}

/* ===================== TRANSLATION (directions on by default; std.js handles word taps) ===================== */
var tcache = {}, TRC = {}, TRL = {};
function lang() { return $('lang').value; }
function trLoad(lg, cb) {
  if (TRL[lg]) { if (TRL[lg] === true) cb(); else TRL[lg].push(cb); return; } TRL[lg] = [cb];
  fetch(SUPA_URL + '/rest/v1/song_tr?slug=eq.' + SLUG + '&lang=eq.' + encodeURIComponent(lg) + '&select=src,equiv,meaning', { headers: hdr() }).then(function (r) { return r.ok ? r.json() : []; })
    .then(function (rows) { (rows || []).forEach(function (x) { var t = x.equiv || x.meaning || ''; if (t) TRC[x.src + '|' + lg] = t; }); }).catch(function () {})
    .then(function () { var w = TRL[lg]; TRL[lg] = true; w.forEach(function (f) { f(); }); });
}
function tr(text, lg, cb) {
  if (!lg) { cb(''); return; } text = String(text || '').trim(); var k = text + '|' + lg; if (tcache[k] != null) { cb(tcache[k]); return; }
  trLoad(lg, function () {
    if (TRC[k]) { tcache[k] = TRC[k]; cb(TRC[k]); return; }
    fetch(PROXY + '?action=translate&mode=' + (text.split(/\s+/).length <= 3 ? 'word' : 'sentence') + '&idiom=' + encodeURIComponent(text) + '&meaning=&lang=' + encodeURIComponent(lg)).then(function (r) { return r.json(); })
      .then(function (d) {
        var t = d && d.translation ? (d.translation.equiv || d.translation.meaning || '') : '';
        if (t && clean(t) !== clean(text)) { tcache[k] = t; fetch(SUPA_URL + '/rest/v1/song_tr?on_conflict=slug,lang,src', { method: 'POST', headers: hdr('resolution=ignore-duplicates,return=minimal'), body: JSON.stringify([{ slug: SLUG, lang: lg, src: text, equiv: t, meaning: (d.translation.meaning || ''), note: '' }]) }).catch(function () {}); } else t = '';
        cb(t || '');
      }).catch(function () { cb(''); });
  });
}
function showDirections() {
  var lg = lang();
  document.querySelectorAll('[data-en]').forEach(function (p) {
    if (p.hasAttribute('data-nospk') === false && !p.querySelector('.mini') && p.classList.contains('dir')) { var b = document.createElement('span'); b.innerHTML = spk(p.getAttribute('data-en')); p.appendChild(b.firstChild); }
    var out = p.querySelector('.dirtr'); if (!out) { out = document.createElement('span'); out.className = 'dirtr'; out.setAttribute('translate', 'no'); p.appendChild(out); }
    if (!lg) { out.textContent = ''; return; } if (out.getAttribute('data-l') === lg && out.textContent) return; out.setAttribute('data-l', lg); out.textContent = '…';
    tr(p.getAttribute('data-en'), lg, function (t) { if (lang() !== lg) return; out.textContent = t; });
  });
}
function setLang(v) { try { localStorage.setItem('vocab_lang', v); } catch (e) {} document.querySelectorAll('.dirtr').forEach(function (o) { o.removeAttribute('data-l'); }); showDirections(); NX_EN = ''; updateNext(); }
function savedLang() { try { return localStorage.getItem('vocab_lang') || ''; } catch (e) { return ''; } }
function tool(t) { if (!ST.tools || ST.tools[t]) return; ST.tools[t] = true; drawTools(); if (LOADED) save(); }
function drawTools() { var s = ST.tools || {}, a = $('tkSpk'), b = $('tkTap'); if (!a) return; a.className = 'tk' + (s.spk ? ' done' : ' shim'); b.className = 'tk' + (s.tap ? ' done' : (s.spk ? ' shim' : '')); a.firstChild.textContent = s.spk ? '✓ ' : '🔊 '; b.firstChild.textContent = s.tap ? '✓ ' : '👆 '; }
document.addEventListener('click', function (e) { var t = e.target; if (!t || !t.closest || t.closest('button,input,textarea,select,a,label')) return; if (t.closest('.dir,.qt,.bw,.hint')) setTimeout(function () { tool('tap'); }, 50); }, true);

/* ===================== FUN ===================== */
function burst(el, n) {
  try { var r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, cols = ['#d4a017', '#2f7d4f', '#d9567f', '#2f6fbd', '#F8981F'];
    for (var i = 0; i < n; i++) { var d = document.createElement('div'); d.className = 'fw'; d.style.left = cx + 'px'; d.style.top = cy + 'px'; d.style.background = cols[i % cols.length]; var a = Math.random() * Math.PI * 2, s = 40 + Math.random() * 90;
      d.style.setProperty('--dx', Math.cos(a) * s + 'px'); d.style.setProperty('--dy', Math.sin(a) * s + 'px'); document.body.appendChild(d); setTimeout(function (x) { return function () { x.remove(); }; }(d), 1200); } } catch (e) {}
}
document.addEventListener('click', function (e) { var l = e.target.closest && e.target.closest('.lion'); if (!l) return; e.stopPropagation(); burst(l, 40); setTimeout(function () { burst(l, 30); }, 300); speak('Go Lions!'); if (!ST.lion && !TV && LOADED) { ST.lion = true; save(); } }, true);
function side(pic) { return pic && ART[pic] ? '<div class="side">' + ART[pic]() + '</div>' : ''; }
/* a story picture: big, full width, filled in when the pictures arrive */
function spic(pic) { return '<div class="spic" data-pic="' + pic + '">' + (ART[pic] ? ART[pic]() : '<span class="muted">Loading the picture\u2026</span>') + '</div>'; }
function fillPics() { document.querySelectorAll('.spic[data-pic],.cpic[data-pic]').forEach(function (el) { var k = el.getAttribute('data-pic'); if (ART[k]) el.innerHTML = ART[k](); }); placeArrow(); }
function grabObj(src, marker) {
  var i = src.indexOf(marker); if (i < 0) return null;
  var s = src.indexOf('{', i), d = 0, q = null, k;
  for (k = s; k < src.length; k++) { var c = src[k];
    if (q) { if (c === '\\') { k++; continue; } if (c === q) q = null; continue; }
    if (c === '/' && src[k + 1] === '*') { k = src.indexOf('*/', k + 2) + 1; continue; }
    if (c === '/' && src[k + 1] === '/') { k = src.indexOf('\n', k); continue; }
    if (c === '"' || c === "'" || c === '`') { q = c; continue; }
    if (c === '{') d++; else if (c === '}') { d--; if (!d) break; } }
  try { return (new Function('return ' + src.slice(s, k + 1)))(); } catch (e) { return null; }
}
function loadScript(src) { return new Promise(function (ok, no) { var t = document.createElement('script'); t.src = src; t.onload = ok; t.onerror = no; document.head.appendChild(t); }); }
function loadPics() {
  var P = SDEF.pics || {}; if (!P.page) return;
  fetch(P.page, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (html) {
    if (P.kind === 'tyma') {
      /* the story page's own drawing block: <script>/* T-389 drawings … var ART = (function(){…})(); … </script> */
      var a = html.indexOf('var ART = (function'), b = html.indexOf('</script>', a); if (a < 0 || b < 0) return;
      var SA = (new Function(html.slice(a, b) + ';return ART;'))();
      (P.keys || []).forEach(function (k, i) { var svg = SA && SA.P && SA.P[k]; if (svg) ART['sp' + i] = function () { return svg; }; });
      fillPics();
    } else if (P.kind === 'reel') {
      var EP = grabObj(html, 'window.EP = {'); if (!EP || !EP.scenes) return;
      (window.REEL && window.REEL.sceneSVG ? Promise.resolve() : loadScript('/readings/reel-v2/cast.js')).then(function () {
        var RR = window.REEL || {}; if (!RR.sceneSVG) return;
        (P.scenes || []).forEach(function (n, i) { var sc = EP.scenes[n]; if (!sc) return; try { var svg = RR.sceneSVG(sc); if (svg) ART['sp' + i] = function () { return svg; }; } catch (e) {} });
        /* T-552: head-and-shoulders portraits of the cast for the "Who" cards */
        ((SDEF.v3 || {}).cast || []).forEach(function (id) { try { var g = RR.drawChar(id, { expr: 'smile' }); if (g) ART['cast_' + id] = function () { return '<svg viewBox="-105 -545 210 250" xmlns="http://www.w3.org/2000/svg" role="img"><rect x="-105" y="-545" width="210" height="250" fill="#eef6f1"/>' + g + '</svg>'; }; } catch (e) {} });
        fillPics();
      }).catch(function () {});
    }
  }).catch(function () {});
}
var THINK_LOW = ['What made it hard today? What could help next time?', 'Tomorrow is a new day. What is one small thing you can change?', 'Who could help you with this?'];
var THINK_HI = ['What helped you today? Can you do it again next time?', 'How did that feel?', 'What would make it even better?'];
function thinkLine(k, v) { var c = CAST[(k.length + v) % CAST.length], L = v <= 2 ? THINK_LOW : THINK_HI, q = L[(k.length + v) % L.length];
  return '<div class="good"><b>✓ Thanks for being honest!</b> <span class="who" style="color:' + c[1] + '">' + c[0] + ':</span> <span class="dir" data-en="' + esc(q) + '">' + esc(q) + '</span></div>'; }

/* ===================== STEPS MENU ===================== */
function drawSteps() {
  if (!C) return; var s = SC(), nxt = firstOpen();
  $('steps').innerHTML = C.steps.map(function (st) {
    var p = s.parts[st.id] || [0, 0], full = st.type !== 'done' && p[1] && p[0] >= p[1];
    return '<button type="button" class="stepb' + (st.id === ST.act ? ' cur' : '') + (full ? ' ok' : '') + (nxt && nxt.id === st.id && st.id !== ST.act ? ' next' : '') + '" onclick="RFX.go(\'' + st.id + '\')">' +
      (full ? '✓ ' : '') + esc(st.label) + (st.type !== 'done' && p[1] ? ' <small>' + p[0] + '/' + p[1] + '</small>' : '') + '</button>';
  }).join('');
  var pct = s.max ? Math.round(100 * Math.min(s.score, s.max) / s.max) : 0; $('progI').style.width = pct + '%';
}
function firstOpen() { var s = SC(); for (var i = 0; i < C.steps.length; i++) { var st = C.steps[i]; if (st.type === 'done') continue; var p = s.parts[st.id]; if (p[0] < p[1]) return st; } return null; }
function go(id) {
  if (!STEPMAP[id]) return; ST.act = id; if (window.speechSynthesis) speechSynthesis.cancel();
  document.querySelectorAll('section.act').forEach(function (s) { s.classList.remove('show'); s.innerHTML = ''; });
  var sec = $('s_main'); sec.classList.add('show'); sec.innerHTML = renderStep(STEPMAP[id]);
  showDirections(); drawSteps(); paintMarks(); updateNext(); drawTools();
  window.scrollTo({ top: 0, behavior: 'auto' }); if (LOADED && !TV) save();
}

/* ===================== RENDER ===================== */
function renderStep(st) {
  var dup = st.items.some(function (it) { return it.pic === st.pic; });
  var h = '<div class="box head">' + (dup ? '' : side(st.pic)) + '<h2>' + esc(st.label) + '</h2><p class="dir" data-en="' + esc(st.dir) + '" translate="no">' + esc(st.dir) + '</p>';
  if (st.n === 0) h += '<div class="tools"><div class="tl">Try the tools</div><button type="button" id="tkSpk" class="tk shim" onclick="RFX.tool(\'spk\');RFX.speak(\'' + q1(st.dir) + '\')"><b>🔊 </b>Tap to listen</button> <span id="tkTap" class="tk"><b>👆 </b>Tap a word to see it in your language</span></div>';
  h += '</div>';
  if (st.type === 'done') return h.replace('<div class="box head">', '<div class="box head donehead">') + doneHTML(st);
  var num = 0;
  st.items.forEach(function (it) { if (it.type !== 'look') num++; h += itemHTML(it, it.type === 'look' ? 0 : num); });
  var n = C.steps[st.n + 1];
  if (n) h += '<div class="nextrow"><button type="button" class="btn" id="nextBtn" onclick="RFX.go(\'' + n.id + '\')">' + (n.type === 'done' ? 'Finish →' : 'Next: ' + esc(n.label) + ' →') + '</button></div>';
  return h;
}
function qline(num, q, extra) { return '<div class="qline">' + (num ? '<span class="qn">' + num + '</span>' : '') + '<span class="qt dir" data-en="' + esc(q) + '" translate="no" data-nospk>' + esc(q) + '</span>' + spk(q) + (extra || '') + '</div>'; }
function need(it) { if (it.opt || RF.itemDone(it, ST)) return ''; var t = it.type === 'order' ? ((ST.r || {})[it.k + '_shown'] ? 'Read the order. Then tap ✓ I read it.' : 'Put the pictures in order: 1, 2, 3.') : it.type === 'say' ? 'Tap 🎤 and read your sentences out loud.' : it.type === 'pick' && it.meaning ? 'Tap a word card.' : it.type === 'pick' && it.need > 1 ? 'Tap ' + it.need + '.' : it.type === 'scale' || it.type === 'grow' ? 'Choose one.' : it.type === 'pick' ? (it.need > 1 ? 'Choose ' + it.need + '.' : 'Choose one.') : it.type === 'free' ? 'Write at least ' + it.min + ' words.' : 'Finish the sentence.';
  return ' data-need="' + esc(t) + '"'; }
function itemHTML(it, num) {
  var ro = TV ? ' disabled' : '';
  if (it.type === 'look') return '<div class="box"><div class="liveHist" data-k="look">' + lookHTML() + '</div></div>';
  if (it.type === 'scale') {
    var v = (ST.r || {})[it.k] || 0, lab = RF.FACES[LV];
    return '<div class="box wq" id="w_' + it.k + '"' + need(it) + '>' + side(it.pic) + qline(num, it.q) + (it.hint ? '<p class="hint dir" data-en="' + esc(it.hint) + '" translate="no" data-nospk>' + esc(it.hint) + '</p>' : '') +
      '<div class="faces">' + [1, 2, 3, 4].map(function (n) { return '<button type="button" class="facebtn' + (v === n ? ' on' : '') + (v && v !== n ? ' dim' : '') + '"' + ro + ' onclick="RFX.rate(\'' + it.k + '\',' + n + ')" aria-pressed="' + (v === n) + '">' + ART.face(n) + '<span class="fl" data-en="' + esc(lab[n - 1]) + '" translate="no">' + esc(lab[n - 1]) + '</span></button>'; }).join('') + '</div>' +
      (v ? thinkLine(it.k, v) : '') + '</div>';
  }
  if (it.type === 'grow') {
    var g = (ST.r || {})[it.k] || 0;
    return '<div class="box wq' + (it.cando ? ' cando' : '') + '" id="w_' + it.k + '"' + need(it) + '>' + qline(num, it.q) +
      '<div class="grows">' + [1, 2, 3].map(function (n) { return '<button type="button" class="growbtn' + (g === n ? ' on' : '') + (g && g !== n ? ' dim' : '') + '"' + ro + ' onclick="RFX.rate(\'' + it.k + '\',' + n + ')">' + ART.plant(n) + '<span class="fl" data-en="' + esc(it.labels[n - 1]) + '" translate="no">' + esc(it.labels[n - 1]) + '</span></button>'; }).join('') + '</div></div>';
  }
  if (it.type === 'pick') {
    var sel = (ST.p || {})[it.k] || [];
    return '<div class="box wq" id="w_' + it.k + '"' + need(it) + '>' + qline(num, it.q) + '<div class="cards c' + (it.cols || 4) + '">' + it.choices.map(function (c, i) {
      var on = sel.indexOf(c.t) > -1; return '<button type="button" class="pcard' + (on ? ' on' : '') + '"' + ro + ' onclick="RFX.pick(\'' + it.k + '\',' + i + ')" aria-pressed="' + on + '">' + (c.pic ? '<span class="cpic" data-pic="' + c.pic + '">' + (ART[c.pic] ? ART[c.pic]() : '') + '</span>' : '') + '<span class="fl" data-en="' + esc(c.t) + '" translate="no">' + (on ? '✓ ' : '') + esc(c.t) + '</span></button>'; }).join('') + '</div>' +
      pickGood(it, sel) + '</div>';
  }
  if (it.type === 'order') return orderHTML(it, num);
  if (it.type === 'say') return sayHTML(it, num);
  if (it.type === 'frame') {
    var val = (ST.t || {})[it.k] || '', h = '<div class="box wq' + (it.opt ? ' optbox' : '') + '" id="w_' + it.k + '"' + need(it) + '>' + (it.pic ? spic(it.pic) : '') + qline(num, it.q);
    var chipList = typeof it.chips === 'function' ? it.chips(ST) : it.chips;
    if (LV === 101 && chipList) h += '<div class="chips">' + chipList.map(function (c) { return '<button type="button" class="chip' + (clean(val) === clean(c) ? ' on' : '') + '"' + ro + ' onclick="RFX.chip(\'' + it.k + '\',\'' + q1(c) + '\')"><span data-en="' + esc(c) + '" translate="no">' + esc(c) + '</span></button>'; }).join('') +
      (it.recent ? '<span class="recentChips" data-k="' + it.k + '">' + recentChips(it.k) + '</span>' : '') + '</div>';
    if (it.bank) h += bankHTML(it.bank);
    h += '<div class="fill"><b class="pre">' + esc(it.pre) + '</b><input data-mk="' + it.k + '" id="in_' + it.k + '" value="' + esc(val) + '" maxlength="220" autocomplete="off" oninput="RFX.type(\'' + it.k + '\',this.value)"' + (TV ? ' readonly' : '') + ' placeholder="' + (LV === 101 ? 'tap an idea or type' : 'type here') + '" translate="no"><b class="post">' + esc(it.post || '') + '</b></div>' +
      '<div class="wc" id="wc_' + it.k + '">' + wcText(it) + '</div></div>';
    return h;
  }
  if (it.type === 'free') {
    var fv = (ST.t || {})[it.k] || '';
    return '<div class="box wq' + (it.private ? ' private' : '') + '" id="w_' + it.k + '"' + need(it) + '>' + (it.private ? '<div class="lock">🔒 Private</div>' : '') + qline(num, it.q) +
      (it.recent && KIND === 'sem' ? '<div class="recentChips" data-k="' + it.k + '">' + recentChips(it.k) + '</div>' : '') +
      (it.example ? '<details class="st"><summary>💡 See an example</summary><div class="frame" translate="no">' + esc(it.example) + ' ' + spk(it.example) + '</div></details>' : '') +
      '<textarea ' + (it.private ? '' : 'data-mk="' + it.k + '" ') + 'id="in_' + it.k + '" class="' + (it.big ? 'big' : '') + '" oninput="RFX.type(\'' + it.k + '\',this.value)"' + (TV ? ' readonly' : '') + ' translate="no">' + esc(fv) + '</textarea>' +
      (it.private ? '' : '<div class="wc" id="wc_' + it.k + '">' + wcText(it) + '</div>') + '</div>';
  }
  return '';
}
/* T-552: what a pick says back: the sentence it makes, or the word's meaning */
function nameList(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; }
function pickGood(it, sel) {
  if (sel.length < (it.need || 1)) return sel.length && it.need > 1 ? '<p class="hint dir" data-en="Tap one more." translate="no" data-nospk>Tap one more.</p>' : '';
  if (it.meaning) return '<div class="good">' + sel.map(function (t) { var c = it.choices.filter(function (x) { return x.t === t; })[0] || {}, line = t + ' means ' + (c.m || '') + '.';
    return '<div><b>✓ ' + esc(t) + '</b> = <span class="dir" data-en="' + esc(c.m || '') + '" translate="no" data-nospk>' + esc(c.m || '') + '</span> ' + spk(line) + '</div>'; }).join('') + '</div>';
  if (it.sayPre) { var line = it.sayPre + ' ' + nameList(sel) + '.'; return '<div class="good"><b>✓</b> <span class="said2">' + esc(line) + '</span> ' + spk(line) + '</div>'; }
  return '<div class="good"><b>✓ Good choice!</b></div>';
}
/* T-552: order. Tap a still and it drops into the next numbered box. */
var BUDDY = [['Jun', '#2f7d4f', 'Look again! What happens first?'], ['Amira', '#7d4f9e', 'Almost! Where is Linh at the start?'], ['Paolo', '#c8741e', 'Not yet. Where does Linh go next?']];
function ordShuffle(it) {
  var k = it.k + '_o', o = (ST.p || {})[k];
  if (!o || o.length !== it.cards.length) { do { o = it.cards.map(function (x, i) { return i; }).sort(function () { return Math.random() - .5; }); } while (o.every(function (v, i) { return v === i; })); ST.p[k] = o; }
  return o;
}
function ocard(it, ci, extra) { var c = it.cards[ci]; return '<span class="cpic" data-pic="' + c.pic + '">' + (ART[c.pic] ? ART[c.pic]() : '') + '</span><span class="fl" data-en="' + esc(c.t) + '" translate="no">' + esc(c.t) + '</span>'; }
function orderHTML(it, num) {
  var placed = (ST.p || {})[it.k] || [], solved = !!(ST.r || {})[it.k], shown = !!(ST.r || {})[it.k + '_shown'], miss = (ST.r || {})[it.k + '_m'] || 0, ro = TV ? ' disabled' : '';
  var o = ordShuffle(it), h = '<div class="box wq" id="w_' + it.k + '"' + need(it) + '>' + qline(num, it.q) + '<ol class="slots">';
  it.cards.forEach(function (x, i) { var ci = placed[i];
    h += '<li class="slot' + (ci != null ? ' full' : '') + '"><div class="slh"><span class="sn">' + (i + 1) + '</span><span class="sl" data-en="' + esc(it.labels[i]) + '" translate="no">' + esc(it.labels[i]) + '</span></div>' +
      (ci != null ? '<button type="button" class="ocard in"' + ro + (solved || shown ? ' disabled' : '') + ' onclick="RFX.unplace(\'' + it.k + '\',' + i + ')">' + ocard(it, ci) + '</button>'
         : '<span class="empty">?</span>') + '</li>'; });
  h += '</ol>';
  var left = o.filter(function (ci) { return placed.indexOf(ci) < 0; });
  if (left.length) h += '<div class="pool">' + left.map(function (ci) { return '<button type="button" class="ocard"' + ro + ' onclick="RFX.place(\'' + it.k + '\',' + ci + ')">' + ocard(it, ci) + '</button>'; }).join('') + '</div>';
  if (solved) { var story = it.cards.map(function (c, i) { return it.labels[i] + ': ' + c.t; }).join(' '); h += '<div class="good"><b>✓ Great! That is the story.</b> ' + spk(story) + '</div>'; }
  else if (shown) h += '<div class="good"><b>Here is the order.</b> Read it, then tap: <button type="button" class="btn" id="gotBtn" style="margin:6px 0 0" onclick="RFX.gotIt(\'' + it.k + '\')">✓ I read it</button></div>';
  else if (miss && placed.length < it.cards.length) { var b = BUDDY[(miss - 1) % BUDDY.length]; h += '<div class="good" style="background:#fffbea;border-color:#b8860b"><span class="who" style="color:' + b[1] + '">' + b[0] + ':</span> <span class="dir" data-en="' + esc(b[2]) + '" translate="no">' + esc(b[2]) + '</span></div>'; }
  return h + '</div>';
}
function place(k, ci) {
  if (TV || !LOADED) return; var it = itemOf(k), pl = (ST.p[k] || []).slice(); if (ST.r[k] || ST.r[k + '_shown'] || pl.indexOf(ci) > -1) return;
  pl.push(ci); speak(it.cards[ci].t);
  if (pl.length === it.cards.length) {
    if (pl.every(function (v, i) { return v === i; })) { ST.r[k] = 1; setTimeout(function () { speak(it.cards.map(function (c, i) { return it.labels[i] + ', ' + c.t; }).join(' ')); }, 900); }
    else { ST.r[k + '_m'] = (ST.r[k + '_m'] || 0) + 1; var keep = []; for (var i = 0; i < pl.length && pl[i] === i; i++) keep.push(i); pl = keep;
      if (ST.r[k + '_m'] >= 3) { ST.r[k + '_shown'] = 1; pl = it.cards.map(function (x, i) { return i; }); } }
  }
  ST.p[k] = pl; rerender(k); save();
}
function unplace(k, i) { if (TV || !LOADED || ST.r[k] || ST.r[k + '_shown']) return; var pl = (ST.p[k] || []).slice(); pl.splice(i, 1); ST.p[k] = pl; rerender(k); save(); }
function gotIt(k) { if (TV || !LOADED) return; ST.r[k] = 1; rerender(k); save(); }
/* T-552: say. Record yourself reading your sentences (kept in this browser only, never uploaded). */
var REC = { mr: null, chunks: [], url: '', t0: 0, on: false, err: '' };
function sayHTML(it, num) {
  var done = !!(ST.r || {})[it.k], ro = TV ? ' disabled' : '';
  var h = '<div class="box wq" id="w_' + it.k + '"' + need(it) + '>' + qline(num, it.q) + '<div class="saylist">' + mySentences() + '</div><div class="recrow">';
  if (REC.on) h += '<button type="button" class="btn rec on" id="recBtn" onclick="RFX.recStop()">■ Stop</button><span class="recdot">● Recording…</span>';
  else h += '<button type="button" class="btn rec" id="recBtn"' + ro + ' onclick="RFX.recStart()">🎤 ' + (REC.url || done ? 'Record again' : 'Record') + '</button>';
  if (REC.url) h += '<audio controls src="' + REC.url + '"></audio>';
  h += '</div>';
  if (REC.err) h += '<p class="hint dir" data-en="' + esc(REC.err) + '" translate="no" data-nospk>' + esc(REC.err) + '</p>';
  h += '<button type="button" class="linkish"' + ro + ' onclick="RFX.saidAlt()">No microphone? Read them to a partner, then tap here.</button>';
  if (done) h += '<div class="good"><b>✓ Great!</b> ' + ((ST.r || {})[it.k + '_alt'] && !REC.url ? 'You read them to a partner.' : 'Listen to yourself. You can say it again.') + '</div>';
  return h + '</div>';
}
function recStart() {
  if (TV || !LOADED) return; REC.err = '';
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) { REC.err = 'This computer can not record. Read your sentences to a partner, then tap the link below.'; rerender('say'); return; }
  navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
    REC.chunks = []; try { REC.mr = new MediaRecorder(stream); } catch (e) { REC.err = 'The microphone did not start.'; rerender('say'); return; }
    REC.mr.ondataavailable = function (e) { if (e.data && e.data.size) REC.chunks.push(e.data); };
    REC.mr.onstop = function () { stream.getTracks().forEach(function (t) { t.stop(); }); var secs = Math.round((Date.now() - REC.t0) / 1000);
      if (REC.url) try { URL.revokeObjectURL(REC.url); } catch (e) {}
      REC.url = REC.chunks.length ? URL.createObjectURL(new Blob(REC.chunks, { type: REC.mr.mimeType || 'audio/webm' })) : ''; REC.on = false;
      if (secs >= 2) { ST.r.say = 1; ST.r.say_s = secs; ST.r.say_n = (ST.r.say_n || 0) + 1; } else REC.err = 'That was very short. Try again and read all your sentences.';
      rerender('say'); save(); };
    REC.t0 = Date.now(); REC.on = true; REC.mr.start(); rerender('say');
  }).catch(function () { REC.err = 'The microphone is blocked. Read your sentences to a partner, then tap the link below.'; rerender('say'); });
}
function recStop() { try { if (REC.mr && REC.mr.state !== 'inactive') REC.mr.stop(); } catch (e) {} }
function saidAlt() { if (TV || !LOADED) return; ST.r.say = 1; ST.r.say_alt = 1; rerender('say'); save(); }
function bankHTML(b) { return '<div class="bank"><b>Word bank</b>' + Object.keys(b).map(function (g) { return '<div class="bg"><span class="bgt">' + esc(g) + '</span>' + b[g].map(function (w) { return '<span class="bw">' + esc(w) + '</span>'; }).join('<span class="sep"> · </span>') + '</div>'; }).join('') + '</div>'; }
function wcText(it) { var n = RF.words((ST.t || {})[it.k]).length, ok = n >= (it.min || 1); return ok ? '<span class="okc">✓ ' + n + ' word' + (n === 1 ? '' : 's') + '</span>' : n + ' / ' + it.min + ' words'; }
/* the student's own activities, as idea chips for "proud" (semester page) */
function recentChips(k) {
  if (KIND !== 'sem' || !ACTS.length) return '';
  var picks = ACTS.filter(function (t) { return !/^[a-z0-9\-\/]+$/.test(t); }).slice(-6);
  if (LV === 103) return '<div class="bank"><b>Your work this semester</b><div class="bg">' + picks.map(function (t) { return '<span class="bw">' + esc(t) + '</span>'; }).join('<span class="sep"> · </span>') + '</div></div>';
  return picks.map(function (t) { var c = 'my work on ' + t; return '<button type="button" class="chip mine" onclick="RFX.chip(\'' + k + '\',\'' + q1(c) + '\')">⭐ ' + esc(t) + '</button>'; }).join('');
}
/* My growth: past reflections as rows of faces (one column per day) */
function growthHTML() {
  var days = HIST.slice(); var todayIn = days.some(function (h) { return h.d === DATE; });
  if (KIND === 'day') { days = days.filter(function (h) { return h.d !== DATE; }); days.push({ d: DATE, r: ST.r || {} }); }
  days = days.slice(KIND === 'day' ? -8 : -20);
  if (days.length < 2 && KIND === 'day') return '<p class="muted">This is your first reflection. Next time you will see your faces here, day by day! 🌱</p>';
  if (!days.length) return '<p class="muted">No quick reflections yet this semester.</p>';
  var h = '<div class="gwrap"><table class="grid"><tr><th></th>' + days.map(function (x) { var p = x.d.split('-'); return '<th>' + (x.d === DATE && KIND === 'day' ? 'Today' : (+p[1]) + '/' + (+p[2])) + '</th>'; }).join('') + '</tr>';
  RF.SCALES.forEach(function (s) { h += '<tr><th class="rl">' + s[1] + '</th>' + days.map(function (x) { var v = x.r[s[0]]; return '<td>' + (v ? '<span class="gf">' + ART.face(v) + '</span>' : '<span class="muted">·</span>') + '</td>'; }).join('') + '</tr>'; });
  return h + '</table></div>';
}
function avg(k) { var a = HIST.map(function (h) { return h.r[k]; }).filter(Boolean); return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : 0; }
function lookHTML() {
  var h = '<h3>📅 My reflections this semester</h3>';
  if (HIST.length) {
    h += '<p class="dir" data-en="You reflected on ' + HIST.length + ' days. Here are your faces." translate="no">You reflected on <b>' + HIST.length + '</b> days. Here are your faces.</p>' + growthHTML();
    h += '<div class="avgs">' + RF.SCALES.map(function (s) { var a = avg(s[0]); return a ? '<span class="avg">' + s[1] + ': <span class="gf">' + ART.face(Math.round(a)) + '</span></span>' : ''; }).join('') + '</div>';
  } else h += '<p class="muted">No quick reflections yet this semester. That is OK!</p>';
  h += '<h3>✅ Work I finished</h3>';
  if (ACTS.length) h += '<p class="dir" data-en="You did ' + ACTS.length + ' activities this semester!" translate="no">You did <b>' + ACTS.length + '</b> activities this semester! 🎉</p><div class="actlist">' + ACTS.slice(-24).map(function (t) { return '<span class="act1">' + esc(t) + '</span>'; }).join('') + '</div>';
  else h += '<p class="muted">Loading your work…</p>';
  return h;
}
function doneHTML(st) {
  var s = SC(), left = C.steps.filter(function (x) { return x.type !== 'done' && s.parts[x.id][0] < s.parts[x.id][1]; });
  var h = '<div class="box">' + (left.length ? '<h2>Almost done!</h2><p class="dir" data-en="Finish these parts:" translate="no">Finish these parts:</p><div class="left">' + left.map(function (x) { return '<button type="button" class="btn ghost" onclick="RFX.go(\'' + x.id + '\')">' + esc(x.label) + ' (' + s.parts[x.id][0] + '/' + s.parts[x.id][1] + ')</button>'; }).join('') + '</div>'
    : '<h2>You finished! 🎉</h2><p class="said">' + s.score + ' / ' + s.max + '</p>') + '</div>';
  h += '<div class="box">' + side('ready') + '<h2>🗣️ My sentences</h2><p class="dir" data-en="Read your sentences out loud. These are your answers for Mr. Toby." translate="no">Read your sentences out loud. These are your answers for Mr. Toby.</p>' + mySentences() + '</div>';
  st.items.forEach(function (it) { h += itemHTML(it, 0); });
  h += '<a class="gobig back" href="' + esc(SDEF.href) + '">📖 Look at the story again<small>' + esc(SDEF.title) + '</small></a>';
  h += '<a class="gobig" href="/readings/student/">← Assignments<small>Choose your next activity</small></a>';
  return h;
}
function mySentences() {
  var out = RF.written('day', LV, ST).filter(function (w) { return w.key !== 'q'; }).map(function (w) { return '<p class="sumline">' + esc(w.a) + ' ' + spk(w.a) + '</p>'; });
  return out.join('') || '<p class="muted">Your sentences will show here.</p>';
}
function semSummary() {
  var out = [];
  RF.written('sem', LV, ST).forEach(function (w) { out.push('<p class="sumline">' + esc(w.a) + '</p>'); });
  var g = (ST.p || {}).goals; if (g && g.length) out.push('<p class="sumline">Next semester I will ' + esc(g.join(' and ')) + '.</p>');
  return out.join('') || '<p class="muted">Your sentences will show here.</p>';
}

/* ===================== ANSWERS ===================== */
function itemOf(k) { var f = null; C.steps.forEach(function (st) { st.items.forEach(function (it) { if (it.k === k) f = it; }); }); return f; }
function rerender(k) { var it = itemOf(k), box = $('w_' + k); if (!it || !box) return; var num = box.querySelector('.qn'); var tmp = document.createElement('div'); tmp.innerHTML = itemHTML(it, num ? +num.textContent : 0); box.replaceWith(tmp.firstChild); showDirections(); paintMarks(); fillPics(); updateNext(); }
function rate(k, n) { if (TV || !LOADED) return; ST.r[k] = n; speak(((itemOf(k) || {}).labels || RF.FACES[LV])[n - 1]); rerender(k); save(); }
function pick(k, i) {
  if (TV || !LOADED) return; var it = itemOf(k), c = it.choices[i].t, sel = (ST.p[k] || []).slice(), at = sel.indexOf(c);
  if (at > -1) sel.splice(at, 1); else { if (sel.length >= (it.max || 1)) sel.shift(); sel.push(c);
    speak(it.meaning ? c + '. ' + (it.choices[i].m || '') : sel.length >= (it.need || 1) && it.sayPre ? it.sayPre + ' ' + nameList(sel) : c); }
  ST.p[k] = sel; rerender(k); save();
}
function chip(k, c) { if (TV || !LOADED) return; ST.t[k] = c; var it = itemOf(k); speak(it.pre + ' ' + c + (it.post || '')); rerender(k); save(); var f = $('in_' + k); if (f) { f.focus(); f.setSelectionRange(f.value.length, f.value.length); } }
var typeT = null;
function typeIn(k, v) {
  if (TV) return; ST.t[k] = v; dirty = true; var it = itemOf(k), w = $('wc_' + k); if (w) w.innerHTML = wcText(it);
  var box = $('w_' + k); if (box) { if (RF.itemDone(it, ST) || it.opt) box.removeAttribute('data-need'); else if (!box.hasAttribute('data-need')) box.setAttribute('data-need', it.type === 'free' ? 'Write at least ' + it.min + ' words.' : 'Finish the sentence.'); }
  clearTimeout(typeT); typeT = setTimeout(function () { paintMarks(); save(); }, 500); updateNext();
}

/* ===================== WHAT'S NEXT: one line + one bobbing arrow ===================== */
var NX = null, NX_EN = '';
function nextTarget() {
  var st = STEPMAP[ST.act], sec = $('s_main'); if (!sec || !st) return { t: '', el: null };
  if (TV) return { t: 'Teacher view — read only.', el: null };
  if (document.body.classList.contains('gm-fixing')) return { t: 'Mr. Toby wants you to look again. Fix your answer.', el: null };
  if (st.type === 'done') { return firstOpen() ? { t: 'Almost done! Finish the parts with no ✓.', el: sec.querySelector('.left .btn') } : { t: 'You finished this part. Great work!', el: null }; }
  if (st.n === 0 && !ST.tools.spk) return { t: 'Start here — tap 🔊 to listen.', el: $('tkSpk') };
  var nd = sec.querySelector('[data-need]');
  if (nd) return { t: nd.getAttribute('data-need'), el: nd.querySelector('#gotBtn') || nd.querySelector('#recBtn') || nd.querySelector('.qn') || nd.querySelector('.qt') || nd };
  var n = C.steps[st.n + 1]; return { t: n && n.type === 'done' ? 'You finished this part. Tap Finish.' : 'You finished this part. Next: ' + (n ? n.label : ''), el: $('nextBtn') };
}
function updateNext() {
  if (!$('nxLine') || !C) return; NX = nextTarget(); var t = NX.t; $('nxText').textContent = t; $('nxLine').style.display = t ? 'flex' : 'none';
  if (t !== NX_EN) { NX_EN = t; var out = $('nxTr'), lg = lang(); out.textContent = ''; if (lg && t) tr(t, lg, function (x) { if (NX_EN === t && lang() === lg) out.textContent = x; }); }
  placeArrow();
}
function placeArrow() {
  var ar = $('nxArrow'); if (!ar) return; if (!NX || !NX.el || !NX.el.offsetParent) { ar.style.display = 'none'; return; }
  var r = NX.el.getBoundingClientRect(), sx = window.scrollX, sy = window.scrollY, W = ar.offsetWidth || 44, H = W, left = r.left - W - 2, top = r.top + r.height / 2 - H / 2, mode = 'left';
  if (left < 4) { left = Math.max(4, r.left + Math.min(r.width / 2, 80) - W / 2); top = r.top - H - 2; mode = 'up'; if (top < 60) { top = r.bottom + 2; mode = 'down'; } }
  ar.style.display = 'block'; ar.className = 'nx ' + mode; ar.style.left = Math.round(left + sx) + 'px'; ar.style.top = Math.round(top + sy) + 'px';
}
window.addEventListener('resize', placeArrow); window.addEventListener('scroll', placeArrow, { passive: true }); setInterval(placeArrow, 700);

/* ===================== SIGN IN ===================== */
var rosterLoaded = false, ROSTER = [];
function lastOf(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
function resumeLogin() { try { var at = +(lastOf('gal_student_at') || 0), e = lastOf('gal_student_email'); if (!e || !at || Date.now() - at > 70 * 60 * 1000) return false; ST.email = e; ST.name = lastOf('gal_student_name'); ST.period = lastOf('gal_student_period'); return true; } catch (x) { return false; } }
function showWhoBar() { var el = $('whobar'); if (!ST.email || TV) { el.innerHTML = ''; return; } var first = (ST.name || '').split(' ')[0] || 'you'; el.innerHTML = 'Signed in as <b>' + esc(ST.name) + '</b>' + (ST.period ? ' · Period ' + esc(ST.period) : '') + ' — <button type="button" class="notme" onclick="RFX.askName()">Not ' + esc(first) + '? Tap here</button>'; }
function askName() {
  if (TV) return; var li = $('langIn'); if (li.options.length < 2) { Array.prototype.slice.call($('lang').options, 1).forEach(function (o) { li.appendChild(o.cloneNode(true)); }); }
  var nm = (ST.name || lastOf('gal_student_name')).split(' '); $('fnIn').value = nm.shift() || ''; $('lnIn').value = nm.join(' '); $('emailIn').value = ST.email || lastOf('gal_student_email');
  $('periodIn').value = ST.period || lastOf('gal_student_period'); li.value = lang() || savedLang() || ''; $('nameErr').textContent = ''; $('namewrap').classList.add('show'); loadRoster();
}
function loadRoster() { if (rosterLoaded) return; rosterLoaded = true;
  fetch(SUPA_URL + '/rest/v1/students?select=email,first_name,last_name&order=last_name.asc', { headers: hdr() }).then(function (r) { return r.ok ? r.json() : []; }).then(function (list) { ROSTER = list || []; }).catch(function () {}); }
function canonEmail(raw) { var lp = localPart(raw); for (var i = 0; i < ROSTER.length; i++) { if (localPart(ROSTER[i].email) === lp) return clean(ROSTER[i].email); } return clean(raw) || lp + '@s.sfusd.edu'; }
function recordAlias(a, c) { if (!a || a === c) return; fetch(SUPA_URL + '/rest/v1/student_aliases?on_conflict=alias_email', { method: 'POST', headers: hdr('resolution=ignore-duplicates,return=minimal'), body: JSON.stringify([{ alias_email: a, email: c }]) }).catch(function () {}); }
function seedRoster(email, first, last, period) { fetch(SUPA_URL + '/rest/v1/students?on_conflict=email', { method: 'POST', headers: hdr('resolution=ignore-duplicates,return=minimal'), body: JSON.stringify([{ email: email, first_name: first, last_name: last, period: period }]) }).catch(function () {}); }
function saveName() {
  var err = $('nameErr'), f = $('fnIn').value.trim(), l = $('lnIn').value.trim(), e = clean($('emailIn').value), pd = $('periodIn').value, lg = $('langIn').value;
  if (!f || !l) { err.textContent = 'Please type your first name AND your last name.'; return; }
  if (!/^[^@\s]+@(s\.)?sfusd\.edu$/.test(e)) { err.textContent = 'Please use your school email. It ends with @s.sfusd.edu'; return; }
  if (!pd) { err.textContent = 'Please choose your class period.'; return; } if (!lg) { err.textContent = 'Please choose your language.'; return; }
  $('lang').value = lg; setLang(lg); var canon = canonEmail(e), switched = !ST.email || localPart(ST.email) !== localPart(canon); recordAlias(e, canon);
  ST.name = f + ' ' + l; ST.email = canon; ST.period = pd; $('namewrap').classList.remove('show');
  try { localStorage.setItem('gal_student_email', canon); localStorage.setItem('gal_student_name', ST.name); localStorage.setItem('gal_student_period', pd); localStorage.setItem('gal_student_at', String(Date.now())); } catch (x) {}
  showWhoBar(); seedRoster(canon, f, l, pd);
  if (switched || !LOADED) loadServer(canon, function () { go(ST.act); }); else { dirty = true; push(true); }
}

/* ===================== CANARY (Chrome translate) ===================== */
var SENT_T = '';
function checkCanary() {
  var c = $('canary'), got = c ? (c.textContent || '').trim().toLowerCase() : '', cls = document.documentElement.className || '', drift = (c && got !== 'the quick brown fox jumps over the lazy dog') ? got : '';
  if (!drift && !/translated/.test(cls)) return; if (!ST.browserTranslated && LOADED) { ST.browserTranslated = true; save(); }
  if (!ST.email || TV) return; var sig = drift + '|' + (document.documentElement.lang || ''); if (sig === SENT_T) return; SENT_T = sig;
  fetch(SUPA_URL + '/rest/v1/page_translation?on_conflict=email,set_slug', { method: 'POST', headers: hdr('resolution=merge-duplicates,return=minimal'), body: JSON.stringify([{ email: ST.email, set_slug: UNIT, translated: true, observed: drift, html_lang: document.documentElement.lang || '', html_class: cls, updated_at: new Date().toISOString() }]) }).catch(function () {});
}

/* ===================== BOOT ===================== */
function boot() {
  setLevel(FIXLV || RF.levelOf(lastOf('gal_student_period')));
  var d = DATE.split('-'), dn = new Date(+d[0], +d[1] - 1, +d[2]);
  $('brandT').textContent = C.title; $('brandS').textContent = C.sub; loadPics();
  setGal(); var L = savedLang(); if (L) $('lang').value = L;
  if (TV) { ST.email = TV_EMAIL; $('tvBar').innerHTML = '👀 Teacher view: ' + esc(TV_EMAIL) + ' — read only, nothing saves.'; $('tvBar').classList.add('show'); loadServer(TV_EMAIL, function () { go(ST.act); }); return; }
  go(C.steps[0].id);
  resumeLogin(); showWhoBar();
  if (!ST.email || !L) askName(); else loadServer(ST.email, function () { go(ST.act); });
  setTimeout(checkCanary, 2500); setInterval(checkCanary, 20000); setInterval(function () { push(false); }, 20000);
  function leaveSave() { clearTimeout(saveT); clearTimeout(typeT); if (!LOADED || TV) return; setGal(); if (dirty) push(true); }
  document.addEventListener('visibilitychange', function () { if (document.hidden) leaveSave(); else refreshMarks(); });
  window.addEventListener('pagehide', leaveSave);
}
window.RFX = { place: place, unplace: unplace, gotIt: gotIt, recStart: recStart, recStop: recStop, saidAlt: saidAlt, go: go, speak: speak, tool: tool, rate: rate, pick: pick, chip: chip, type: typeIn, askName: askName, saveName: saveName, setLang: setLang,
  state: function () { return ST; }, score: SC, push: push, level: function () { return LV; }, unit: UNIT };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

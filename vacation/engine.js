/* vacation/engine.js — T-508 (Nov 30 2026). Engine for "What did you do this vacation?" (ELD 101 + ELD 103).
   Each level page loads its own content file (window.VAC), art.js (VAC_ART), score.js (VAC_SCORE), then this.
   Saves to eld103_donow (unit vacation-101 / vacation-103; upsert on email,unit; no new table).
   Loads the student's saved work BEFORE any save; red bar + no saving if the server can't be reached.
   Saves ~0.7 s after every answer, every 20 s, and on leaving (keepalive, whole snapshot, never waits).
   Recordings: fluency-recordings bucket, path vacation/<unit>/<username>_<time>.webm at 24 kbps (small files).
   Formative: misses 1–2 = hint, 3rd miss = answer shown, tap/type it once to finish (full point, shown:true for the dashboard).
   ELD 101: nothing red (wrong choice fades, a cast line). ELD 103: a red ✗ stays beside the fixed answer.
   Teacher view: ?view=teacher&email=<email> (read only). Mr. Toby's ✓/✗/note via /readings/marks.js. */
(function () {
var V = window.VAC, ART = window.VAC_ART, L101 = V.LEVEL === 101;
var TABLE = V.TABLE, UNIT = V.UNIT, SLUG = V.SLUG;
var SUPA_URL = 'https://lhmwtfyceilgndpygivj.supabase.co';
var SUPA_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxobXd0ZnljZWlsZ25kcHlnaXZqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxMzk5MDIsImV4cCI6MjA5MTcxNTkwMn0.0uIXyctHMfTN4doWYn2JJ260swD5b-t0T-oDMSIPtBU';
var PROXY = 'https://script.google.com/macros/s/AKfycbwbFr3oopIITlxKDhI5wGhEZdomWc3tmB5ZSK6NpBVisPAz-CMA4uKiruXDkCEU3T0Q/exec';
var BUCKET = 'fluency-recordings';
var QS = new URLSearchParams(location.search);
var TV = QS.get('view') === 'teacher' && !!QS.get('email'), TV_EMAIL = QS.get('email') || '';
var ST = { email: '', name: '', period: '' }, MARKS = {}, LOADED = false, ROW_EMAIL = '', dirty = false, pushing = false, saveT = null, pushSeq = 0;
var CAST = [['Linh', '#d9567f'], ['Mateo', '#2f6fbd'], ['Amira', '#7d4f9e'], ['Jun', '#2f7d4f'], ['Paolo', '#c8741e']];
var QUIPS = ['Almost! Try one more.', 'Hmm, not that one. Look again.', 'Good try! Read it one more time.', 'Close! You can do it.', 'Not yet. Listen again 🔊'];
var STEPMAP = {}; V.STEPS.forEach(function (s, i) { s.n = i; STEPMAP[s.id] = s; });

function $(i) { return document.getElementById(i); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function q1(s) { return esc(s).replace(/'/g, "\\'"); }
function clean(s) { return String(s || '').trim().toLowerCase(); }
function localPart(e) { return clean(e).split('@')[0]; }
function both(e) { var lp = localPart(e); return [lp + '@s.sfusd.edu', lp + '@sfusd.edu']; }
function inList(e) { return 'in.(' + both(e).map(function (x) { return encodeURIComponent('"' + x + '"'); }).join(',') + ')'; }
function hdr(p) { var h = { 'apikey': SUPA_KEY, 'Authorization': 'Bearer ' + SUPA_KEY, 'Content-Type': 'application/json' }; if (p) h['Prefer'] = p; return h; }
function words(s) { return VAC_TXT.words(s); }

/* ===================== VOICE ===================== */
var VOICE = null;
function pv() { try { var vs = speechSynthesis.getVoices().filter(function (v) { return /^en[-_]US/i.test(v.lang); }); VOICE = vs.filter(function (v) { return /Google US English/.test(v.name); })[0] || vs.filter(function (v) { return /Samantha/.test(v.name); })[0] || vs[0] || null; } catch (e) {} }
if (window.speechSynthesis) { pv(); speechSynthesis.onvoiceschanged = pv; }
function sayable(t) { return String(t).replace(/_{2,}(ing)?/g, function (m, ing) { return ing ? ' blank ing ' : ' blank '; }).replace(/\bI\b/g, 'eye').replace(/[\u{1F300}-\u{1FAFF}☀-➿]/gu, ''); }
function speak(t, rate) { if (!window.speechSynthesis) return; try { stopRead(); speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(sayable(t)); u.lang = 'en-US'; if (VOICE) u.voice = VOICE; u.rate = rate || .85; speechSynthesis.speak(u); } catch (e) {} }
function spk(t, cls) { return '<button type="button" class="' + (cls || 'mini') + '" onclick="VACX.toolUsed(\'spk\');VACX.speak(\'' + q1(t) + '\')" aria-label="Listen">🔊</button>'; }
var RD = 0;
function stopRead() { RD++; document.querySelectorAll('.sn.say').forEach(function (e) { e.classList.remove('say'); }); }
function readAll(sel) {
  if (!window.speechSynthesis) return; toolUsed('spk'); stopRead(); speechSynthesis.cancel();
  var my = RD, els = document.querySelectorAll(sel), i = 0;
  function next() {
    document.querySelectorAll('.sn.say').forEach(function (e) { e.classList.remove('say'); });
    if (my !== RD || i >= els.length) return; var el = els[i++]; el.classList.add('say');
    var u = new SpeechSynthesisUtterance(sayable(el.getAttribute('data-s'))); u.lang = 'en-US'; if (VOICE) u.voice = VOICE; u.rate = .85;
    u.onend = function () { setTimeout(next, 250); }; u.onerror = function () { setTimeout(next, 250); }; speechSynthesis.speak(u);
  }
  next();
}

/* ===================== STATE ===================== */
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function resetState() { ST.act = V.STEPS[0].id; ST.R = {}; ST.txt = {}; ST.look = {}; ST.rec = {}; ST.lie = { s: ['', '', ''], which: null }; ST.tools = { spk: false, tap: false }; ST.lion = false; ST.finished = null; ST.ord = {}; ST.browserTranslated = false; ST.readSeen = {}; MARKS = {}; }
resetState();
function rOf(id) { return ST.R[id] || (ST.R[id] = { tries: 0, first: null, done: false, shown: false, gone: [] }); }
/* answer positions: shuffled per student, saved; never the same slot more than 3 times in a row */
function ensureOrders() {
  var last = -1, run = 0;
  V.STEPS.forEach(function (st) {
    var list = st.type === 'read' ? st.mc : (st.type === 'verbs' || st.type === 'mc') ? st.items : null; if (!list) return;
    list.forEach(function (it, i) {
      var id = st.id + '.' + i; if (ST.ord[id] && ST.ord[id].length === it.o.length) { var p0 = ST.ord[id].indexOf(0); run = p0 === last ? run + 1 : 1; last = p0; return; }
      var o, pos, g = 0; do { o = shuffle(it.o.map(function (_, x) { return x; })); pos = o.indexOf(0); g++; } while (pos === last && run >= 3 && g < 40);
      run = pos === last ? run + 1 : 1; last = pos; ST.ord[id] = o;
    });
  });
}
function SC() { return VAC_SCORE(ST, MARKS, offK); }
function offK(m, k, a) { return !!(window.GALMARK && GALMARK.off(m, k, a)); }
function setGal() { var s = SC(); window.GAL_SCORE = s.score; window.GAL_MAX = s.max; return s; }

/* ===================== SAVE / LOAD (load first, then save) ===================== */
function dot(c) { var d = $('saveDot'); if (d) d.className = c; }
function srvBar(on) { $('srvBar').classList.toggle('show', !!on); }
function save() {
  dirty = true; var s = setGal();
  if (!ST.finished && LOADED && !TV && s.core >= s.max) ST.finished = new Date().toISOString();
  drawSteps(); updateNext();
  if (!LOADED || TV) return; clearTimeout(saveT); saveT = setTimeout(function () { push(false); }, 700);
}
function push(force) {
  if (TV || !ST.email || !LOADED) return; if (!dirty && !force) return;
  if (pushing && !force) { setTimeout(function () { push(false); }, 600); return; }
  setGal(); pushing = true; dot('busy'); var my = ++pushSeq; setTimeout(function () { if (pushing && my === pushSeq) { pushing = false; dirty = true; dot('err'); } }, 15000);
  dirty = false;
  var snap = JSON.parse(JSON.stringify(ST)); delete snap.email; delete snap.name; delete snap.period;
  var body = [{ email: ROW_EMAIL || ST.email, name: ST.name, period: ST.period, unit: UNIT, slug: SLUG, score: window.GAL_SCORE || 0, max_score: window.GAL_MAX || 33,
    turned_in: !!ST.finished, payload: snap, updated_at: new Date().toISOString() }];
  fetch(SUPA_URL + '/rest/v1/' + TABLE + '?on_conflict=email,unit', { method: 'POST', keepalive: true, headers: hdr('resolution=merge-duplicates,return=minimal'), body: JSON.stringify(body) })
    .then(function (r) { if (my === pushSeq) pushing = false; if (r.ok) { ROW_EMAIL = ROW_EMAIL || ST.email; dot(dirty ? 'busy' : 'on'); } else { dirty = true; dot('err'); } })
    .catch(function () { if (my === pushSeq) pushing = false; dirty = true; dot('err'); });
}
function getJSON(path) { return fetch(SUPA_URL + '/rest/v1/' + path, { headers: hdr() }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
function loadServer(email, then) {
  LOADED = false; ROW_EMAIL = ''; var gone = false, t = setTimeout(fail, 12000);
  function fail() { if (gone) return; gone = true; srvBar(true); dot('err'); }
  getJSON(TABLE + '?email=' + inList(email) + '&unit=eq.' + encodeURIComponent(UNIT) + '&select=email,payload,updated_at&order=updated_at.desc')
    .then(function (rows) {
      if (gone) return; clearTimeout(t); gone = true;
      var best = null; (rows || []).forEach(function (r) { if (r.payload && (!best || VAC_SCORE(r.payload, {}, null).core > VAC_SCORE(best.payload, {}, null).core)) best = r; });
      var keep = { email: ST.email, name: ST.name, period: ST.period }; resetState(); ST.email = keep.email; ST.name = keep.name; ST.period = keep.period;
      if (best) { var p = best.payload; ROW_EMAIL = best.email; ['act', 'R', 'txt', 'look', 'rec', 'lie', 'tools', 'lion', 'finished', 'ord', 'browserTranslated', 'readSeen'].forEach(function (k) { if (p[k] != null) ST[k] = p[k]; }); }
      if (!STEPMAP[ST.act]) ST.act = V.STEPS[0].id;
      ensureOrders(); LOADED = true; srvBar(false); dot('on'); setGal(); if (then) then(); refreshMarks();
    }).catch(fail);
}

/* ===================== MR. TOBY'S MARKS ===================== */
function refreshMarks() {
  if (!window.GALMARK || !ST.email) return;
  GALMARK.fetch(TABLE, 'unit=eq.' + UNIT, ST.email).then(function (m) { if (m == null) return; MARKS = m; setGal(); drawSteps(); paintMarks(); updateNext(); });
}
function paintMarks() {
  if (!window.GALMARK) return; var items = [];
  document.querySelectorAll('#s_' + ST.act + ' [data-mk]').forEach(function (f) { var b = f.closest('.wq'); if (b) items.push({ key: f.getAttribute('data-mk'), box: b, field: f }); });
  if (!items.length) return;
  GALMARK.paint101(items, MARKS, { say: function (t) { speak(t); }, dir: function () { showDirections(); } });
}

/* ===================== TRANSLATION (directions on by default, tap words via std.js) ===================== */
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
        if (t) { tcache[k] = t; fetch(SUPA_URL + '/rest/v1/song_tr?on_conflict=slug,lang,src', { method: 'POST', headers: hdr('resolution=ignore-duplicates,return=minimal'), body: JSON.stringify([{ slug: SLUG, lang: lg, src: text, equiv: t, meaning: (d.translation.meaning || ''), note: '' }]) }).catch(function () {}); }
        cb(t || '');
      }).catch(function () { cb(''); });
  });
}
function dirHTML(t) { return '<p class="dir" data-en="' + esc(t) + '" translate="no">' + esc(t) + '</p>'; }
function showDirections() {
  var lg = lang();
  document.querySelectorAll('[data-en]').forEach(function (p) {
    if (!p.querySelector('.mini')) { var b = document.createElement('span'); b.innerHTML = spk(p.getAttribute('data-en')); p.appendChild(b.firstChild); }
    var out = p.querySelector('.dirtr'); if (!out) { out = document.createElement('span'); out.className = 'dirtr'; out.setAttribute('translate', 'no'); p.appendChild(out); }
    if (!lg) { out.textContent = ''; return; } if (out.getAttribute('data-l') === lg && out.textContent) return; out.setAttribute('data-l', lg); out.textContent = '…';
    tr(p.getAttribute('data-en'), lg, function (t) { if (lang() !== lg) return; out.textContent = t; });
  });
}
function setLang(v) { try { localStorage.setItem('vocab_lang', v); } catch (e) {} document.querySelectorAll('.dirtr').forEach(function (o) { o.removeAttribute('data-l'); }); showDirections(); NX_EN = ''; updateNext(); }
function savedLang() { try { return localStorage.getItem('vocab_lang') || ''; } catch (e) { return ''; } }
function toolUsed(t) { if (!ST.tools || ST.tools[t]) return; ST.tools[t] = true; drawTools(); if (LOADED) save(); }
function drawTools() { var s = ST.tools || {}, a = $('tkSpk'), b = $('tkTap'); if (!a) return; a.className = 'tk' + (s.spk ? ' done' : ' shim'); b.className = 'tk' + (s.tap ? ' done' : (s.spk ? ' shim' : '')); a.firstChild.textContent = s.spk ? '✓ ' : '🔊 '; b.firstChild.textContent = s.tap ? '✓ ' : '👆 '; }
/* std.js opens its own word card on a tap; we only note that the student tried it */
document.addEventListener('click', function (e) { var t = e.target; if (!t || !t.closest || t.closest('button,input,textarea,select,a,label')) return; if (t.closest('.para,.dir,.qt,.vline')) setTimeout(function () { toolUsed('tap'); }, 50); }, true);

/* ===================== FEEDBACK HELPERS ===================== */
function quip(n) { var c = CAST[(n + SC().core) % CAST.length]; return '<span class="quip" style="--qc:' + c[1] + '"><b style="color:' + c[1] + '">' + c[0] + ':</b> ' + QUIPS[(n * 3 + SC().core) % QUIPS.length] + '</span>'; }
function burst(el, n) {
  try { var r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, cols = ['#d4a017', '#2f7d4f', '#d9567f', '#2f6fbd', '#F8981F'];
    for (var i = 0; i < n; i++) { var d = document.createElement('div'); d.className = 'fw'; d.style.left = cx + 'px'; d.style.top = cy + 'px'; d.style.background = cols[i % cols.length]; var a = Math.random() * Math.PI * 2, s = 40 + Math.random() * 90;
      d.style.setProperty('--dx', Math.cos(a) * s + 'px'); d.style.setProperty('--dy', Math.sin(a) * s + 'px'); document.body.appendChild(d); setTimeout(function (x) { return function () { x.remove(); }; }(d), 1200); } } catch (e) {}
}
document.addEventListener('click', function (e) { var l = e.target.closest && e.target.closest('.lion'); if (!l) return; e.stopPropagation(); burst(l, 40); setTimeout(function () { burst(l, 30); }, 300); speak('Go Lions!'); if (!ST.lion && !TV && LOADED) { ST.lion = true; save(); } }, true);
function side(pic) { return ART[pic] ? '<div class="side">' + ART[pic]() + '</div>' : ''; }
function blankLetters(w) { return w.split('').map(function () { return '_'; }).join(' '); }

/* ===================== STEPS MENU ===================== */
function drawSteps() {
  var s = SC(), nxt = firstOpen();
  $('steps').innerHTML = V.STEPS.map(function (st) {
    var p = s.parts[st.id] || [0, 0], full = st.type !== 'done' && p[1] && p[0] >= p[1];
    return '<button type="button" class="stepb' + (st.id === ST.act ? ' cur' : '') + (full ? ' ok' : '') + (nxt && nxt.id === st.id && st.id !== ST.act ? ' next' : '') + '" onclick="VACX.go(\'' + st.id + '\')">' +
      (full ? '✓ ' : '') + esc(st.label) + (st.type !== 'done' && p[1] ? ' <small>' + p[0] + '/' + p[1] + '</small>' : '') + (st.extra ? ' ⭐' : '') + '</button>';
  }).join('');
  var pct = s.max ? Math.round(100 * Math.min(s.score, s.max) / s.max) : 0; $('progI').style.width = pct + '%';
}
function firstOpen() { var s = SC(); for (var i = 0; i < V.STEPS.length; i++) { var st = V.STEPS[i]; if (st.type === 'done' || st.extra) continue; var p = s.parts[st.id]; if (p[0] < p[1]) return st; } return null; }
function go(id) {
  if (!STEPMAP[id]) return; ST.act = id; stopRead(); if (window.speechSynthesis) speechSynthesis.cancel();
  document.querySelectorAll('section.act').forEach(function (s) { s.classList.remove('show'); });
  var sec = $('s_' + id); sec.innerHTML = ''; sec.classList.add('show'); RENDER[STEPMAP[id].type](STEPMAP[id], sec);
  sec.insertAdjacentHTML('beforeend', footer(STEPMAP[id]));
  showDirections(); drawSteps(); paintMarks(); updateNext(); drawTools();
  window.scrollTo({ top: 0, behavior: 'auto' }); if (LOADED && !TV) save();
}
function footer(st) {
  if (st.type === 'done') return '';
  var n = V.STEPS[st.n + 1]; if (!n) return '';
  return '<div class="nextrow"><button type="button" class="btn" id="nextBtn" onclick="VACX.go(\'' + n.id + '\')">' + (n.type === 'done' ? 'Finish →' : 'Next: ' + esc(n.label) + ' →') + '</button></div>';
}

/* ===================== WHAT'S NEXT: one line + one bobbing arrow ===================== */
var NX = null, NX_EN = '';
function stepDone(st) { var p = SC().parts[st.id]; return p && p[0] >= p[1]; }
function nextTarget() {
  var st = STEPMAP[ST.act], sec = $('s_' + ST.act); if (!sec) return { t: '', el: null };
  if (TV) return { t: 'Teacher view — read only.', el: null };
  if (document.body.classList.contains('gm-fixing')) return { t: 'Mr. Toby wants you to look again. Fix your answer.', el: null };
  if (st.type === 'done') { return firstOpen() ? { t: 'Almost done! Finish the parts with no ✓.', el: sec.querySelector('.left .btn') } : { t: 'You finished! Great work.', el: null }; }
  if (st.type === 'look' && !ST.tools.spk) return { t: 'Start here — tap 🔊 to listen.', el: sec.querySelector('.dir .mini') };
  var need = sec.querySelector('[data-need]');
  if (need) { var tgt = need.querySelector('.qn,.pnum') || need; return { t: need.getAttribute('data-need'), el: tgt }; }
  if (stepDone(st) || st.extra) { var nb = $('nextBtn'); var n = V.STEPS[st.n + 1]; return { t: n && n.type === 'done' ? 'You finished this part. Tap Finish.' : 'You finished this part. Next: ' + (n ? n.label : ''), el: nb }; }
  return { t: '', el: null };
}
function updateNext() {
  if (!$('nxLine')) return; NX = nextTarget(); var t = NX.t; $('nxText').textContent = t; $('nxLine').style.display = t ? 'flex' : 'none';
  if (t !== NX_EN) { NX_EN = t; var out = $('nxTr'), lg = lang(); out.textContent = ''; if (lg && t) tr(t, lg, function (x) { if (NX_EN === t && lang() === lg) out.textContent = x; }); }
  placeArrow();
}
function placeArrow() {
  var ar = $('nxArrow'); if (!NX || !NX.el || !NX.el.offsetParent) { ar.style.display = 'none'; return; }
  var r = NX.el.getBoundingClientRect(), sx = window.scrollX, sy = window.scrollY, W = ar.offsetWidth || 48, H = W, left = r.left - W - 2, top = r.top + r.height / 2 - H / 2, mode = 'left';
  if (left < 4) { left = Math.max(4, r.left + Math.min(r.width / 2, 80) - W / 2); top = r.top - H - 2; mode = 'up'; if (top < 60) { top = r.bottom + 2; mode = 'down'; } }
  ar.style.display = 'block'; ar.className = 'nx ' + mode; ar.style.left = Math.round(left + sx) + 'px'; ar.style.top = Math.round(top + sy) + 'px';
}
window.addEventListener('resize', placeArrow); window.addEventListener('scroll', placeArrow, { passive: true }); setInterval(placeArrow, 700);

/* ===================== MULTIPLE CHOICE (shared by verbs, read, mc) ===================== */
function mcHTML(id, it, num, opts) {
  opts = opts || {}; var r = rOf(id), ord = ST.ord[id] || it.o.map(function (_, i) { return i; });
  var qtext = opts.qtext || it.q;
  var h = '<div class="mcq' + (r.done ? ' done' : '') + '" id="mq_' + id.replace('.', '_') + '"' + (r.done ? '' : ' data-need="' + esc(opts.need || 'Answer the question.') + '"') + '>';
  if (!opts.noQ) h += '<div class="qline"><span class="qn">' + num + '</span><span class="qt" translate="no">' + esc(qtext) + '</span>' + spk(qtext) + '</div>';
  h += '<div class="opts ' + (opts.cls || 'one') + '">' + ord.map(function (k) {
    var gone = r.gone.indexOf(k) >= 0, right = r.done && k === 0, point = !r.done && r.shown && k === 0;
    return '<button type="button" class="opt long' + (gone ? ' gone' + (L101 ? '' : ' m103') : '') + (right ? ' right' : '') + (point ? ' point' : '') + '"' + (r.done || TV ? ' disabled' : '') +
      ' onclick="VACX.pick(\'' + id + '\',' + k + ',this)" translate="no">' + (gone && !L101 ? '<span class="xx">✗</span> ' : '') + (right ? '✓ ' : '') + esc(it.o[k]) + '</button>';
  }).join('') + '</div><div class="fb" id="fb_' + id.replace('.', '_') + '">' + (r.done && it.why ? '<div class="why"><b>Why:</b> ' + esc(it.why) + '</div>' : '') + '</div></div>';
  return h;
}
function itemOf(id) { var a = id.split('.'), st = STEPMAP[a[0]], i = +a[1]; return st.type === 'read' ? st.mc[i] : st.items[i]; }
function pick(id, k, btn) {
  if (TV || !LOADED) return; var r = rOf(id), it = itemOf(id), fb = $('fb_' + id.replace('.', '_'));
  if (r.done || r.gone.indexOf(k) >= 0) return;
  if (STEPMAP[id.split('.')[0]].type === 'read') readSeen(id.split('.')[0]);
  if (k === 0) {
    r.done = true; if (r.first == null) r.first = r.tries === 0; burst(btn, 14);
    var st = STEPMAP[id.split('.')[0]];
    if (st.type === 'verbs') speak(verbSent(it, it.o[0])); else if (/___/.test(it.q)) speak(it.q.replace(/_{2,}/, it.o[0])); else speak(it.o[0]);
    rerenderItem(id); save(); return;
  }
  r.tries++; if (r.first == null) r.first = false; r.gone.push(k);
  var left = it.o.length - r.gone.length;
  if (r.tries >= 3 || left <= 1) r.shown = true;
  rerenderItem(id);
  fb = $('fb_' + id.replace('.', '_'));
  if (fb) fb.innerHTML = r.shown ? '<div class="hint">The answer is <b>' + esc(it.o[0]) + '</b> ' + spk(it.o[0]) + ' — tap it.</div>' : quip(r.tries) + (it.why && r.tries >= 2 ? '<div class="hint">Hint: ' + esc(it.why) + '</div>' : '');
  save();
}
function rerenderItem(id) {
  var st = STEPMAP[id.split('.')[0]], i = +id.split('.')[1], host = $('mq_' + id.replace('.', '_'));
  if (!host) return; var tmp = document.createElement('div');
  if (st.type === 'verbs') tmp.innerHTML = verbRow(st, i); else if (st.type === 'read') tmp.innerHTML = mcHTML(id, st.mc[i], i + 1); else tmp.innerHTML = mcHTML(id, st.items[i], i + 1, { need: 'Choose the right words.' });
  host.replaceWith(tmp.firstChild); var ck = $('chk_' + st.id); if (ck) ck.textContent = SC().parts[st.id][0]; updateNext();
}

/* ===================== RENDERERS ===================== */
var RENDER = {};
function boxOpen(st, h2, extraCls) { return '<div class="box' + (extraCls ? ' ' + extraCls : '') + '">' + side(st.pic) + '<h2>' + esc(h2) + (st.extra ? ' <span class="extra">⭐ extra</span>' : '') + '</h2>' + dirHTML(st.dir); }

RENDER.look = function (st, sec) {
  var L = ST.look || {};
  sec.innerHTML = '<div class="box tools" id="tools" translate="no"><span class="tk" id="tkSpk"><span>🔊 </span>Tap a speaker to listen.</span> <span class="tk" id="tkTap"><span>👆 </span>Tap a word to see it in your language.</span></div>' +
    '<div class="box scene">' + ART.nyc() + '<div class="cap">' + dirHTML(st.dir) +
    '<div class="q"' + (L.see ? '' : ' data-need="Tap what you see."') + '><div class="qline"><span class="qn">1</span><span class="qt" translate="no">I see ' + (L.see ? '<b class="said">' + esc(L.see) + '</b>' : '___') + '.</span>' + spk('I see ' + (L.see || '___') + '.') + '</div>' +
    '<div class="chips">' + st.see.map(function (w) { return '<button type="button" class="chip' + (L.see === w ? ' on' : '') + '" onclick="VACX.look(\'see\',\'' + q1(w) + '\')"' + (TV ? ' disabled' : '') + '>' + esc(w) + '</button>'; }).join('') + '</div></div>' +
    '<div class="q"' + (L.won ? '' : (L.see ? ' data-need="Now tap what you wonder."' : '')) + '><div class="qline"><span class="qn">2</span><span class="qt" translate="no">I wonder ' + (L.won ? '<b class="said">' + esc(L.won) + '</b>' : '___') + '</span>' + spk('I wonder ' + (L.won || '___')) + '</div>' +
    '<div class="chips">' + st.won.map(function (w) { return '<button type="button" class="chip' + (L.won === w ? ' on' : '') + '" onclick="VACX.look(\'won\',\'' + q1(w) + '\')"' + (TV ? ' disabled' : '') + '>' + esc(w) + '</button>'; }).join('') + '</div></div>' +
    (L.see && L.won ? '<div class="good"><b class="g">Good guess! ✓</b> There is no wrong answer here. Think: <i>What do you do when it is cold?</i> ' + spk('Good guess! What do you do when it is cold?') + '</div>' : '') +
    '</div></div>';
};
function look(part, w) { if (TV || !LOADED) return; ST.look[part] = w; speak(part === 'see' ? 'I see ' + w + '.' : 'I wonder ' + w); go(ST.act); }

RENDER.look103 = function (st, sec) {
  var L = ST.look || {}, seeOk = words(L.see).length >= 1, wonOk = words(L.won).length >= 3;
  sec.innerHTML = '<div class="box tools" id="tools" translate="no"><span class="tk" id="tkSpk"><span>🔊 </span>Tap a speaker to listen.</span> <span class="tk" id="tkTap"><span>👆 </span>Tap a word to see it in your language.</span></div>' +
    '<div class="box scene">' + ART.nyc() + '<div class="cap">' + dirHTML(st.dir) +
    '<div class="bank"><b>Word bank</b>' + st.bank.map(function (g) { return '<div class="bg"><span class="bgt">' + esc(g[0]) + '</span><span class="para bw" translate="no">' + g[1].map(esc).join(' · ') + '</span></div>'; }).join('') + '</div>' +
    '<div class="q wq"' + (seeOk ? '' : ' data-need="Type what you see."') + '><div class="qline"><span class="qn">1</span><span class="qt" translate="no">I see ____.</span></div>' +
    '<div class="fill">I see <input id="lkSee" maxlength="80" value="' + esc(L.see || '') + '" oninput="VACX.lookType(\'see\',this.value)"' + (TV ? ' readonly' : '') + ' translate="no">.</div></div>' +
    '<div class="q wq"' + (wonOk ? '' : (seeOk ? ' data-need="Type what you wonder (3+ words)."' : '')) + '><div class="qline"><span class="qn">2</span><span class="qt" translate="no">I wonder why ____.</span></div>' +
    '<div class="fill">I wonder why <input id="lkWon" maxlength="120" value="' + esc(L.won || '') + '" oninput="VACX.lookType(\'won\',this.value)"' + (TV ? ' readonly' : '') + ' translate="no">.</div></div>' +
    '<div id="lkGood">' + (seeOk && wonOk ? goodQ() : '') + '</div></div></div>';
};
function goodQ() { return '<div class="good"><b class="g">Good question! ✓</b> Think: <i>When was the last time you traveled to see family? What happened?</i></div>'; }
var lookT = null;
function lookType(part, v) { if (TV) return; ST.look[part] = v; dirty = true; clearTimeout(lookT); lookT = setTimeout(function () {
  var L = ST.look, ok = words(L.see).length >= 1 && words(L.won).length >= 3; $('lkGood').innerHTML = ok ? goodQ() : '';
  var qs = document.querySelectorAll('#s_look .q.wq'); if (qs[0]) { if (words(L.see).length >= 1) qs[0].removeAttribute('data-need'); else qs[0].setAttribute('data-need', 'Type what you see.'); }
  if (qs[1]) { if (words(L.won).length >= 3) qs[1].removeAttribute('data-need'); else if (words(L.see).length >= 1) qs[1].setAttribute('data-need', 'Type what you wonder (3+ words).'); }
  save(); }, 400); }

function verbSent(it, past) { var sj = it.subj || 'I'; return 'Yesterday ' + (sj === 'I' ? 'I' : sj.toLowerCase()) + ' ' + past + (it.tail ? ' ' + it.tail : '') + '.'; }
function verbRow(st, i) {
  var it = st.items[i], id = st.id + '.' + i, r = rOf(id), sj = it.subj || 'I', now = it.subj ? it.now : it.now;
  var nowS = 'Today ' + (sj === 'I' ? 'I' : sj.toLowerCase()) + ' ' + (sj === 'I' ? now : (now === 'is' ? 'is' : now + 's')) + (it.tail ? ' ' + it.tail : '') + '.';
  var past = r.done ? '<b class="said">' + esc(it.o[0]) + '</b>' : '___';
  return '<div class="vrow mcq' + (r.done ? ' done' : '') + '" id="mq_' + id.replace('.', '_') + '"' + (r.done ? '' : ' data-need="Listen. Tap the word for yesterday."') + '>' +
    '<div class="vpic">' + (ART[it.pic] ? ART[it.pic]() : '') + '</div><div class="vtx">' +
    '<div class="vline" translate="no"><span class="qn">' + (i + 1) + '</span> <span class="tag now">Today</span> ' + esc(nowS.replace(/^Today /, '')) + spk(nowS) + '</div>' +
    '<div class="vline" translate="no"><span class="tag past">Yesterday</span> ' + esc(sj === 'I' ? 'I' : sj.toLowerCase()) + ' ' + past + (it.tail ? ' ' + esc(it.tail) : '') + '.' + spk(verbSent(it, r.done ? it.o[0] : '___')) + '</div>' +
    '<div class="opts three">' + (ST.ord[id] || [0, 1, 2]).map(function (k) {
      var gone = r.gone.indexOf(k) >= 0, right = r.done && k === 0, point = !r.done && r.shown && k === 0;
      return '<button type="button" class="opt' + (gone ? ' gone' : '') + (right ? ' right' : '') + (point ? ' point' : '') + '"' + (r.done || TV ? ' disabled' : '') + ' onclick="VACX.pick(\'' + id + '\',' + k + ',this)" translate="no">' + esc(it.o[k]) + '</button>';
    }).join('') + '</div><div class="fb" id="fb_' + id.replace('.', '_') + '"></div></div></div>';
}
var TAILS = { go: 'to New York', fly: 'on a plane', wear: 'a big coat', cook: 'a turkey', eat: 'dinner', talk: 'with my mom', walk: 'in the park', buy: 'a pretzel', take: 'the subway', see: 'tall buildings', is: 'happy', miss: 'my students' };
RENDER.verbs = function (st, sec) {
  st.items.forEach(function (it) { if (it.tail == null) it.tail = TAILS[it.now] || ''; });
  sec.innerHTML = boxOpen(st, 'Today and yesterday') + '<div class="rule">' + esc(st.rule) + '</div></div>' +
    '<div class="box">' + st.items.map(function (_, i) { return verbRow(st, i); }).join('') + '</div>';
};

RENDER.read = function (st, sec) {
  var h = boxOpen(st, st.title) + '<button type="button" class="pbtn" onclick="VACX.readAll(\'#s_' + st.id + ' .story .sn\')">🔊 Listen to the whole story</button></div>';
  var seen = (ST.readSeen || {})[st.id] || st.mc.some(function (_, i) { var r = ST.R[st.id + '.' + i]; return r && (r.done || r.tries); });
  h += '<div class="box story"' + (seen || TV ? '' : ' data-need="Read the story. Then answer the questions below."') + '>' + st.paras.map(function (p, pi) {
    return '<div class="pchunk">' + side(p.pic) + '<p class="para" translate="no"><b class="pnum">' + (pi + 1) + '</b> ' + p.s.map(function (s) { return '<span class="sn" data-s="' + esc(s) + '">' + esc(s) + spk(s) + '</span>'; }).join(' ') + '</p></div>';
  }).join('') + '</div>';
  h += '<div class="box"><h2>Check: <span id="chk_' + st.id + '">' + (SC().parts[st.id][0]) + '</span> / ' + st.mc.length + '</h2>' + dirHTML(st.mcDir) + st.mc.map(function (it, i) { return mcHTML(st.id + '.' + i, it, i + 1); }).join('') + '</div>';
  sec.innerHTML = h;
  if (!seen && !TV && window.IntersectionObserver) {
    var last = sec.querySelector('.story .pchunk:last-child'), io = new IntersectionObserver(function (es) {
      if (!es.some(function (e) { return e.isIntersecting; })) return; io.disconnect(); readSeen(st.id); });
    if (last) io.observe(last);
  }
};
function readSeen(id) { ST.readSeen = ST.readSeen || {}; if (ST.readSeen[id]) return; ST.readSeen[id] = true; var b = document.querySelector('#s_' + id + ' .story'); if (b) b.removeAttribute('data-need'); if (LOADED) save(); else updateNext(); }

/* fix it: tap the wrong word, then type the right one */
function fixState(id) { var r = rOf(id); if (!r.tap) r.tap = { tries: 0, ok: false, shown: false }; if (!r.typ) r.typ = { tries: 0, shown: false, v: '' }; return r; }
function fixRow(st, i) {
  var it = st.items[i], id = st.id + '.' + i, r = fixState(id), toks = it.s.split(' ');
  var fixed = it.s.replace(new RegExp('\\b' + it.bad + '\\b'), it.fix);
  var h = '<div class="fixq mcq' + (r.done ? ' done' : '') + '" id="mq_' + id.replace('.', '_') + '"' + (r.done ? '' : ' data-need="' + (r.tap.ok ? 'Type the right word.' : 'Tap the WRONG word.') + '"') + '>';
  h += '<div class="qline"><span class="qn">' + (i + 1) + '</span>';
  if (r.done) h += '<span class="qt" translate="no">' + esc(fixed).replace(new RegExp('\\b' + it.fix + '\\b'), '<b class="said">' + it.fix + '</b>') + '</span>' + spk(fixed) + ' <span class="ok">✓</span>' + (r.tap.tries + r.typ.tries && !L101 ? ' <span class="xx" title="misses">✗' + (r.tap.tries + r.typ.tries) + '</span>' : '');
  else h += '<span class="fws" translate="no">' + toks.map(function (w, wi) {
    var bare = w.replace(/[^\w’']/g, ''), isBad = bare === it.bad;
    var cls = 'fxw' + (r.tap.ok && isBad ? ' bad' : '') + (!r.tap.ok && r.tap.shown && isBad ? ' point' : '') + ((r.tap.gone || []).indexOf(wi) >= 0 ? ' gone' : '');
    return '<button type="button" class="' + cls + '"' + (r.tap.ok || TV ? ' disabled' : '') + ' onclick="VACX.fixTap(\'' + id + '\',' + wi + ',this)">' + esc(w) + '</button>';
  }).join(' ') + '</span>' + spk(it.s);
  h += '</div>';
  if (!r.done && r.tap.ok) {
    h += '<div class="fixin"><span class="said">' + esc(it.bad) + '</span> → <input id="fx_' + id.replace('.', '_') + '" maxlength="20" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + blankLetters(it.fix) + '" value="' + esc(r.typ.v || '') + '" onkeydown="if(event.key===\'Enter\')VACX.fixCheck(\'' + id + '\')"' + (TV ? ' readonly' : '') + '>' +
      ' <button type="button" class="btn" onclick="VACX.fixCheck(\'' + id + '\')">Check</button>' +
      '<div class="blank" translate="no">' + blankLetters(it.fix) + ' (' + it.fix.length + ' letters)</div></div>';
  }
  h += '<div class="fb" id="fb_' + id.replace('.', '_') + '"></div></div>';
  return h;
}
RENDER.fix = function (st, sec) {
  sec.innerHTML = boxOpen(st, 'Fix the mistakes') + '</div><div class="box">' + st.items.map(function (_, i) { return fixRow(st, i); }).join('') + '</div>';
};
function refix(id, msg) { var st = STEPMAP[id.split('.')[0]], host = $('mq_' + id.replace('.', '_')), tmp = document.createElement('div'); tmp.innerHTML = fixRow(st, +id.split('.')[1]); host.replaceWith(tmp.firstChild); if (msg) $('fb_' + id.replace('.', '_')).innerHTML = msg; var inp = $('fx_' + id.replace('.', '_')); if (inp && !TV) inp.focus(); updateNext(); }
function fixTap(id, wi, btn) {
  if (TV || !LOADED) return; var st = STEPMAP[id.split('.')[0]], it = st.items[+id.split('.')[1]], r = fixState(id), w = it.s.split(' ')[wi].replace(/[^\w’']/g, '');
  if (r.tap.ok) return;
  if (w === it.bad) { r.tap.ok = true; burst(btn, 10); refix(id, '<span class="ok">Yes! “' + esc(it.bad) + '” is wrong.</span> Now type the right word.'); save(); return; }
  r.tap.tries++; if (r.first == null) r.first = false; r.tap.gone = r.tap.gone || []; r.tap.gone.push(wi); if (r.tap.tries >= 3) r.tap.shown = true;
  refix(id, r.tap.shown ? '<div class="hint">The wrong word is glowing. Tap it.</div>' : quip(r.tap.tries) + (r.tap.tries >= 2 ? '<div class="hint">Hint: look for the word that is not in the past.</div>' : ''));
  save();
}
function fixCheck(id) {
  if (TV || !LOADED) return; var st = STEPMAP[id.split('.')[0]], it = st.items[+id.split('.')[1]], r = fixState(id), inp = $('fx_' + id.replace('.', '_')), v = clean(inp.value).replace(/[.!?]$/, '');
  r.typ.v = inp.value;
  if (v === it.fix.toLowerCase()) { r.done = true; if (r.first == null) r.first = r.tap.tries === 0 && r.typ.tries === 0; burst(inp, 14); speak(st.items[+id.split('.')[1]].s.replace(new RegExp('\\b' + it.bad + '\\b'), it.fix)); refix(id, ''); save(); return; }
  if (!v) { inp.focus(); return; }
  r.typ.tries++; if (r.first == null) r.first = false; if (r.typ.tries >= 3) r.typ.shown = true;
  var near = v.length === it.fix.length ? ' It has the right number of letters — check the spelling.' : '';
  refix(id, r.typ.shown ? '<div class="hint">The right word is <b>' + esc(it.fix) + '</b> ' + spk(it.fix) + ' — type it.</div>' : quip(r.typ.tries) + '<div class="hint">Hint: ' + it.fix.length + ' letters, starts with “' + esc(it.fix.charAt(0)) + '”.' + near + '</div>');
  save();
}

/* written answers (write / mc write / ask) */
function wqHTML(it, num, opts) {
  opts = opts || {}; var a = ST.txt[it.k], ok = VAC_TXT.ok(opts.okit || it, a), shown = a != null ? a : it.st;
  return '<div class="wq bq"' + (ok ? '' : ' data-need="' + esc(opts.need || 'Write your sentence. Change the ___.') + '"') + '>' +
    (it.q ? '<div class="qline"><span class="qn">' + num + '</span><span class="qt" translate="no">' + esc(it.q) + '</span>' + spk(it.q) + '</div>' : '<div class="qline"><span class="qn">' + num + '</span></div>') +
    '<textarea data-mk="' + it.k + '" id="ta_' + it.k + '" translate="no" maxlength="300" oninput="VACX.typeT(\'' + it.k + '\',this.value)"' + (TV ? ' readonly' : '') + '>' + esc(shown) + '</textarea>' +
    '<div class="bst" id="bs_' + it.k + '">' + wStatus(it, a, opts.okit) + '</div>' + (it.also ? '<div class="muted small" translate="no">' + esc(it.also) + '</div>' : '') +
    (it.ex ? '<div class="muted small" translate="no">Example: ' + esc(it.ex) + '</div>' : '') + '</div>';
}
function wStatus(it, a, okit) {
  var o = okit || it; if (VAC_TXT.ok(o, a)) return '<span class="ok">✓ Done</span>';
  a = String(a || ''); if (!a.trim() || a.replace(/\s+/g, ' ') === String(it.st).replace(/\s+/g, ' ')) return 'Change the ___ to your words.';
  if (/_{2,}/.test(a)) return 'Change the ___ to your words.';
  var n = words(a).length; if (n < (o.min || 3)) return 'Write a little more (' + n + ' / ' + (o.min || 3) + ' words).';
  if (o.need && !o.need.test(a)) return esc(o.needTip || 'Check the grammar.');
  return '';
}
var qT = null;
function findW(k) { var f = null; V.STEPS.forEach(function (st) { (st.items || []).concat(st.write || []).forEach(function (it) { if (it.k === k) f = { it: it, st: st }; }); }); return f; }
function typeT(k, v) {
  if (TV) return; ST.txt[k] = v; dirty = true; var f = findW(k), okit = f && f.st.type === 'ask' ? { st: f.it.st, min: 3 } : null;
  if (f) { $('bs_' + k).innerHTML = wStatus(f.it, v, okit); var box = $('ta_' + k).closest('.wq'); if (VAC_TXT.ok(okit || f.it, v)) box.removeAttribute('data-need'); else box.setAttribute('data-need', 'Write your sentence. Change the ___.'); updateNext(); }
  clearTimeout(qT); qT = setTimeout(function () { save(); paintMarks(); }, 500);
}
function bankHTML(b) { return '<div class="bank"><b>' + esc(b.title) + '</b>' + b.groups.map(function (g) { return '<div class="bg"><span class="bgt">' + esc(g[0]) + '</span><span class="para bw" translate="no">' + g[1].map(esc).join(' · ') + '</span></div>'; }).join('') + '</div>'; }
RENDER.write = function (st, sec) {
  sec.innerHTML = boxOpen(st, 'Your vacation') + bankHTML(st.bank) + '</div><div class="box">' + st.items.map(function (it, i) { return wqHTML(it, i + 1); }).join('') + '</div>';
};
RENDER.mc = function (st, sec) {
  var h = boxOpen(st, st.label) + '<div class="rule">' + st.rule + '</div></div>';
  h += '<div class="box"><h2>Choose</h2>' + st.items.map(function (it, i) { return mcHTML(st.id + '.' + i, it, i + 1, { need: 'Choose the right words.' }); }).join('') + '</div>';
  if (st.write) h += '<div class="box"><h2>Now you</h2>' + st.write.map(function (it, i) { return wqHTML(it, st.items.length + i + 1, { need: 'Write about you. ' + (it.needTip || '') }); }).join('') + '</div>';
  sec.innerHTML = h;
};
RENDER.ask = function (st, sec) {
  sec.innerHTML = boxOpen(st, st.label) + '</div><div class="box">' + st.items.map(function (it, i) { return wqHTML(it, i + 1, { okit: { st: it.st, min: 3 }, need: 'Ask a question.' }); }).join('') + '</div>';
};
RENDER.para = function (st, sec) {
  var a = ST.txt[st.k] || '';
  sec.innerHTML = boxOpen(st, 'My vacation') + '<details class="st"><summary>💡 Need help starting? Sentence starters</summary><div class="frame" translate="no">' + st.help.map(esc).join('<br>') + '</div></details></div>' +
    '<div class="box"><div class="wq"' + (words(a).length >= st.min ? '' : ' data-need="Write your paragraph (' + st.min + '+ words)."') + '><div class="qline"><span class="qn">1</span><span class="qt" translate="no">My vacation</span></div>' +
    '<textarea class="big" data-mk="' + st.k + '" id="ta_' + st.k + '" translate="no" maxlength="2000" oninput="VACX.typeP(this.value)"' + (TV ? ' readonly' : '') + '>' + esc(a) + '</textarea>' +
    '<div class="bst" id="pcount"></div><div id="pchecks" class="checks"></div></div></div>';
  paraStatus();
};
function paraStatus() {
  var st = STEPMAP.para, a = ST.txt[st.k] || '', n = words(a).length;
  $('pcount').innerHTML = n >= st.min ? '<span class="ok">✓ ' + n + ' words</span>' : n + ' / ' + st.min + ' words';
  $('pchecks').innerHTML = st.checks.map(function (c) { var on = c.re.test(a); return '<div class="ck' + (on ? ' on' : '') + '" translate="no">' + (on ? '✅' : '⬜') + ' ' + esc(c.t) + '</div>'; }).join('');
}
function typeP(v) { if (TV) return; var st = STEPMAP.para; ST.txt[st.k] = v; dirty = true; paraStatus(); var box = $('ta_' + st.k).closest('.wq'); if (words(v).length >= st.min) box.removeAttribute('data-need'); else box.setAttribute('data-need', 'Write your paragraph (' + st.min + '+ words).'); updateNext(); clearTimeout(qT); qT = setTimeout(function () { save(); paintMarks(); }, 500); }

/* ===================== RECORDING ===================== */
var REC = { mr: null, stream: null, chunks: [], t0: 0, tick: null, step: null, url: '' };
function recBox(st, textHTML, ready) {
  var R0 = (ST.rec || {})[st.id], url = R0 && R0.path ? SUPA_URL + '/storage/v1/object/public/' + BUCKET + '/' + R0.path : '';
  return '<div class="box recbox wq"' + (R0 && R0.path ? '' : (ready ? ' data-need="Tap the red button. Read out loud."' : '')) + '>' + side('mic') + '<h2>🎤 Record</h2>' +
    '<div class="readme" translate="no">' + textHTML + '</div>' +
    '<div class="recrow"><button type="button" class="recbtn qn" id="recBtn" onclick="VACX.rec(\'' + st.id + '\')"' + (ready && !TV ? '' : ' disabled') + ' aria-label="Record">●</button>' +
    '<div><div id="recMsg" class="recmsg">' + (ready ? (R0 && R0.path ? '<span class="ok">✓ Saved (' + Math.round(R0.secs || 0) + ' seconds).</span> Listen below. Want to try again? Tap the red button.' : 'Tap the red button and read out loud. Tap it again to stop.') : 'First finish the writing part.') + '</div>' +
    '<div id="recT" class="rect"></div></div></div>' +
    '<div id="recPlay">' + (url ? '<audio controls preload="none" src="' + esc(url) + '"></audio>' : '') + '</div></div>';
}
function startRec(stepId) {
  if (TV || !LOADED) return;
  if (REC.mr && REC.mr.state === 'recording') { REC.mr.stop(); return; }
  if (!navigator.mediaDevices || !window.MediaRecorder) { $('recMsg').innerHTML = '<div class="hint">This computer can’t record. Tell Mr. Toby.</div>'; return; }
  if (window.speechSynthesis) speechSynthesis.cancel();
  navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
    REC.stream = stream; REC.chunks = []; REC.step = stepId;
    var opt = { audioBitsPerSecond: 24000 }; try { if (MediaRecorder.isTypeSupported('audio/webm;codecs=opus')) opt.mimeType = 'audio/webm;codecs=opus'; } catch (e) {}
    try { REC.mr = new MediaRecorder(stream, opt); } catch (e) { REC.mr = new MediaRecorder(stream); }
    REC.mr.ondataavailable = function (e) { if (e.data && e.data.size) REC.chunks.push(e.data); };
    REC.mr.onstop = function () { clearInterval(REC.tick); try { stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {} var secs = (Date.now() - REC.t0) / 1000; $('recBtn').classList.remove('live'); finishRec(stepId, new Blob(REC.chunks, { type: (REC.mr.mimeType || 'audio/webm').split(';')[0] }), secs); };
    REC.mr.start(); REC.t0 = Date.now(); $('recBtn').classList.add('live'); $('recMsg').innerHTML = '<b>Recording…</b> Read out loud. Tap the button again to stop.';
    var max = STEPMAP[stepId].max || 90;
    REC.tick = setInterval(function () { var s = Math.floor((Date.now() - REC.t0) / 1000); $('recT').textContent = '⏺ ' + s + ' s / ' + max + ' s'; if (s >= max && REC.mr.state === 'recording') REC.mr.stop(); }, 250);
  }).catch(function () { $('recMsg').innerHTML = '<div class="hint">The microphone is blocked. Click the 🎤 or 🔒 in the address bar and choose Allow. Then try again.</div>'; });
}
function finishRec(stepId, blob, secs) {
  if (REC.url) try { URL.revokeObjectURL(REC.url); } catch (e) {}
  REC.url = URL.createObjectURL(blob); $('recT').textContent = '';
  $('recPlay').innerHTML = '<audio controls src="' + REC.url + '"></audio>';
  if (secs < 2 || blob.size < 1500) { $('recMsg').innerHTML = '<div class="hint">That was very short. Tap the red button and read all your sentences.</div>'; return; }
  $('recMsg').innerHTML = 'Saving your recording…';
  var path = 'vacation/' + UNIT + '/' + localPart(ST.email).replace(/[^a-z0-9]/g, '_') + '_' + Date.now() + '.webm';
  fetch(SUPA_URL + '/storage/v1/object/' + BUCKET + '/' + path, { method: 'POST', headers: { 'apikey': SUPA_KEY, 'Authorization': 'Bearer ' + SUPA_KEY, 'Content-Type': blob.type || 'audio/webm' }, body: blob })
    .then(function (r) {
      if (!r.ok) throw new Error(r.status);
      ST.rec = ST.rec || {}; ST.rec[stepId] = { path: path, secs: Math.round(secs), at: new Date().toISOString(), text: STEPMAP[stepId].type === 'lie' ? VAC_TXT.lieText(ST) : myParagraph() };
      $('recMsg').innerHTML = '<span class="ok">✓ Saved! (' + Math.round(secs) + ' seconds)</span> Listen to yourself. Want to try again? Tap the red button.';
      var box = $('recBtn').closest('.wq'); if (box) box.removeAttribute('data-need'); burst($('recBtn'), 24); save(); push(true);
    }).catch(function () { $('recMsg').innerHTML = '<div class="hint">Your recording did not save. Check the internet and record again.</div>'; });
}
function myParagraph() { var w = STEPMAP.write; if (!w) return ''; return w.items.map(function (it) { return String(ST.txt[it.k] || '').trim(); }).filter(function (x) { return x && !/_{2,}/.test(x); }).join(' '); }
RENDER.record = function (st, sec) {
  var w = STEPMAP[st.from], done = SC().parts[st.from], p = myParagraph(), ready = done[0] >= 3;
  sec.innerHTML = boxOpen(st, 'Record yourself') + '</div>' +
    recBox(st, ready ? '<b>My vacation</b><p class="para">' + esc(p) + '</p>' : '<p>Write at least 3 sentences first.</p><button type="button" class="btn" onclick="VACX.go(\'' + w.id + '\')">← ' + esc(w.label) + '</button>', ready);
};
RENDER.lie = function (st, sec) {
  var Lg = ST.lie || { s: ['', '', ''] }, ok = VAC_TXT.lieOk(ST, st);
  var h = boxOpen(st, st.label) + '<details class="st"><summary>💡 See an example</summary><div class="frame" translate="no">' + st.ex.map(function (x, i) { return (i + 1) + '. ' + esc(x); }).join('<br>') + '<br><i>(The lie is number 1. No chicken!)</i></div></details></div>';
  h += '<div class="box"><div class="wq"' + (ok ? '' : ' data-need="Write three sentences. Choose the lie."') + '><div class="qline"><span class="qn">1</span><span class="qt" translate="no">My three sentences</span></div>' +
    [0, 1, 2].map(function (i) { return '<div class="lierow"><b>' + (i + 1) + '.</b> <input id="lie_' + i + '" maxlength="140" value="' + esc(Lg.s[i] || '') + '" oninput="VACX.lieType(' + i + ',this.value)"' + (TV ? ' readonly' : '') + ' translate="no">' +
      '<label class="liepick"><input type="radio" name="liew" value="' + i + '"' + (String(Lg.which) === String(i) ? ' checked' : '') + (TV ? ' disabled' : '') + ' onchange="VACX.lieWhich(' + i + ')"> not true</label></div>'; }).join('') +
    '<textarea data-mk="' + st.k + '" id="ta_' + st.k + '" style="display:none" readonly>' + esc(VAC_TXT.lieText(ST)) + '</textarea>' +
    '<div class="bst" id="lieSt">' + lieStatus(st) + '</div><div class="muted small">Only Mr. Toby sees which one you chose. Keep it secret!</div></div></div>';
  h += recBox(st, ok ? '<ol class="para">' + Lg.s.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' : '<p>Write your three sentences first.</p>', ok);
  sec.innerHTML = h;
};
function lieStatus(st) { var Lg = ST.lie || {}, n = 0; for (var i = 0; i < 3; i++) if (words((Lg.s || [])[i]).length >= st.min) n++; if (VAC_TXT.lieOk(ST, st)) return '<span class="ok">✓ Done</span>'; return n < 3 ? 'Write 3 sentences (' + n + ' / 3, ' + st.min + '+ words each).' : 'Choose which one is not true.'; }
var lieT = null;
function lieType(i, v) { if (TV) return; ST.lie = ST.lie || { s: ['', '', ''], which: null }; ST.lie.s[i] = v; dirty = true; $('lieSt').innerHTML = lieStatus(STEPMAP.lie); clearTimeout(lieT); lieT = setTimeout(function () { $('ta_lie').value = VAC_TXT.lieText(ST); lieReady(); save(); }, 500); }
function lieWhich(i) { if (TV) return; ST.lie.which = i; $('lieSt').innerHTML = lieStatus(STEPMAP.lie); lieReady(); save(); }
function lieReady() { var ok = VAC_TXT.lieOk(ST, STEPMAP.lie), b = $('recBtn'), had = b && !b.disabled; if (ok !== had) go('lie'); else { var w = document.querySelector('#s_lie .box .wq'); if (w) { if (ok) w.removeAttribute('data-need'); else w.setAttribute('data-need', 'Write three sentences. Choose the lie.'); } updateNext(); } }
RENDER.done = function (st, sec) {
  var s = SC(), left = V.STEPS.filter(function (x) { return x.type !== 'done' && !x.extra && s.parts[x.id][0] < s.parts[x.id][1]; });
  sec.innerHTML = '<div class="box">' + side('nyc') + '<h2>' + (left.length ? 'Almost done!' : 'Great work! 🎉') + '</h2>' +
    '<p class="said" translate="no">' + s.score + ' / ' + s.max + '</p>' +
    (left.length ? '<p>Finish these parts:</p><div class="left">' + left.map(function (x) { return '<button type="button" class="btn ghost" onclick="VACX.go(\'' + x.id + '\')">' + esc(x.label) + ' (' + s.parts[x.id][0] + '/' + s.parts[x.id][1] + ')</button>'; }).join('') + '</div>'
      : '<p>You finished! Mr. Toby will listen to your recording.</p>') +
    '<a class="gobig" href="/readings/student/">← Assignments<small>Choose your next activity</small></a></div>';
};

/* ===================== SIGN IN ===================== */
var rosterLoaded = false, ROSTER = [];
function lastOf(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
function resumeLogin() { try { var at = +(lastOf('gal_student_at') || 0), e = lastOf('gal_student_email'); if (!e || !at || Date.now() - at > 70 * 60 * 1000) return false; ST.email = e; ST.name = lastOf('gal_student_name'); ST.period = lastOf('gal_student_period'); return true; } catch (x) { return false; } }
function showWhoBar() { var el = $('whobar'); if (!ST.email || TV) { el.innerHTML = ''; return; } var first = (ST.name || '').split(' ')[0] || 'you'; el.innerHTML = 'Signed in as <b>' + esc(ST.name) + '</b>' + (ST.period ? ' · Period ' + esc(ST.period) : '') + ' — <button type="button" class="notme" onclick="VACX.askName()">Not ' + esc(first) + '? Tap here</button>'; }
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
  fetch(SUPA_URL + '/rest/v1/page_translation?on_conflict=email,set_slug', { method: 'POST', headers: hdr('resolution=merge-duplicates,return=minimal'), body: JSON.stringify([{ email: ST.email, set_slug: SLUG, translated: true, observed: drift, html_lang: document.documentElement.lang || '', html_class: cls, updated_at: new Date().toISOString() }]) }).catch(function () {});
}

/* ===================== BOOT ===================== */
function boot() {
  document.querySelectorAll('section.act').forEach(function (s) { s.remove(); });
  V.STEPS.forEach(function (st) { var s = document.createElement('section'); s.className = 'act'; s.id = 's_' + st.id; $('main').appendChild(s); });
  $('brandT').textContent = V.TITLE; $('brandS').textContent = V.SUB;
  ensureOrders(); setGal();
  var L = savedLang(); if (L) $('lang').value = L;
  if (TV) { ST.email = TV_EMAIL; $('tvBar').innerHTML = '👀 Teacher view: ' + esc(TV_EMAIL) + ' — read only, nothing saves.'; $('tvBar').classList.add('show'); loadServer(TV_EMAIL, function () { go(ST.act); }); return; }
  go(V.STEPS[0].id);
  resumeLogin(); showWhoBar();
  if (!ST.email || !L) askName(); else loadServer(ST.email, function () { go(ST.act); });
  setTimeout(checkCanary, 2500); setInterval(checkCanary, 20000); setInterval(function () { push(false); }, 20000);
  /* leaving sends the whole snapshot NOW with keepalive, even if an earlier save is still on its way (T-455) */
  function leaveSave() { clearTimeout(saveT); clearTimeout(qT); clearTimeout(lookT); clearTimeout(lieT); if (!LOADED || TV) return; setGal(); if (dirty) push(true); }
  document.addEventListener('visibilitychange', function () { if (document.hidden) leaveSave(); else refreshMarks(); });
  window.addEventListener('pagehide', leaveSave);
}
window.VACX = { go: go, speak: speak, toolUsed: toolUsed, readAll: readAll, pick: pick, look: look, lookType: lookType, fixTap: fixTap, fixCheck: fixCheck, typeT: typeT, typeP: typeP,
  rec: startRec, lieType: lieType, lieWhich: lieWhich, askName: askName, saveName: saveName, setLang: setLang, state: function () { return ST; }, score: SC, push: push };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
